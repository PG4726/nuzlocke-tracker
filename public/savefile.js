// savefile.js: reads the party and boxes out of a Gen 3, 4 or 5 save, in the browser.
// Nothing is uploaded: only the Pokémon you tick are added to the run.
// Every part that is read carries a checksum. If one does not match, that part is not read.
// Names and character codes are in savedata.js.
// A hack is listed under the game it is built on only if hzla/pk-savereader (SUPPORTED_TITLES.md) reads it
// with that game's layout: Renegade Platinum, Sacred Gold, Storm Silver and Emerald Kaizo.

// Gen 5. Layout from PKHeX's SaveBlockAccessor5BW, SaveBlockAccessor5B2W2 and PK5.
// table: where the list of checksums sits. misc: the part that holds the badges. games: the version number in the save, and the runs it fits.
const SAVE_KINDS = [
  { table: 0x23F00, tableSize: 0x8C, trainerSize: 0x68, misc: [52, 0x21200, 0xEC], games: { 21: ['Pokémon Black', 'Blaze Black'], 20: ['Pokémon White', 'Volt White'] } },
  { table: 0x25F00, tableSize: 0x94, trainerSize: 0xB0, misc: [52, 0x21100, 0xF0], games: { 23: ['Pokémon Black 2', 'Blaze Black 2 Redux'], 22: ['Pokémon White 2', 'Volt White 2 Redux'] } },
];

// Gen 4. Layout from PKHeX's SAV4DP, SAV4Pt, SAV4HGSS and PK4, checked against pret/pokeplatinum (savedata.c)
// and pret/pokeheartgold (save.c). A save is a general block and a box block, each ending in a footer.
// size, boxSize: length of each, footer included. boxAt: where the box block starts. party, trainer: offsets in
// the general block. together: both blocks must come from the same half of the file (HeartGold, SoulSilver).
const SAVE_KINDS4 = [
  { size: 0xC100, footer: 0x14, boxAt: 0xC100, boxSize: 0x121E0, boxStart: 4, boxStep: 0xFF0, party: 0x98, trainer: 0x64,
    versions: { 10: ['Pokémon Diamond'], 11: ['Pokémon Pearl'] } },
  { size: 0xCF2C, footer: 0x14, boxAt: 0xCF2C, boxSize: 0x121E4, boxStart: 4, boxStep: 0xFF0, party: 0xA0, trainer: 0x68,
    versions: { 12: ['Pokémon Platinum', 'Renegade Platinum'] } },
  { size: 0xF628, footer: 0x10, boxAt: 0xF700, boxSize: 0x12310, boxStart: 0, boxStep: 0x1000, party: 0x98, trainer: 0x64,
    together: true, versionAt: 0x1C, kantoAt: 0x1F,
    versions: { 7: ['Pokémon HeartGold', 'Sacred Gold'], 8: ['Pokémon SoulSilver', 'Storm Silver'] } },
];

// Gen 3. Layout from PKHeX's SAV3, SAV3RS, SAV3E, SAV3FRLG and PK3, checked against pret/pokeruby, pokeemerald
// and pokefirered. party: where the party count sits in SaveBlock1, the party follows 4 bytes on.
// flags, badge: where the event flags start, and the number of the first badge's flag.
const SAVE_KINDS3 = {
  RS:   { party: 0x234, flags: 0x1220, badge: 0x807, versions: { 2: ['Pokémon Ruby'], 1: ['Pokémon Sapphire'] } },
  E:    { party: 0x234, flags: 0x1270, badge: 0x867, versions: { 3: ['Pokémon Emerald', 'Emerald Kaizo'] } },
  FRLG: { party: 0x34,  flags: 0x0EE0, badge: 0x820, versions: { 4: ['Pokémon FireRed'], 5: ['Pokémon LeafGreen'] } },
};

const UNBOUND_GAMES = ['Pokémon Unbound'];
const SAVE_GAMES = [
  ...SAVE_KINDS.flatMap(k => Object.values(k.games)),
  ...[...Object.values(SAVE_KINDS3), ...SAVE_KINDS4].flatMap(k => Object.values(k.versions)),
  ...UNBOUND_GAMES,
].flat();
const canReadSave = game => SAVE_GAMES.includes(game);

const SAVE_SIZE = 0x80000, BOXES = 24, BOX_SLOTS = 30;        // DS: size of the file. Boxes of Gen 5
const GBA_SIZE = 0x20000;
const FOOTER_END = '|-DESMUME SAVE-|', FOOTER_SIZE = 122;
const saveProblem = text => Object.assign(new Error(text), { save: true });
const NO_SAVE = 'This file has no in-game save in it. Save states are kept somewhere else. Load your state, save from the in-game menu, close the emulator, then pick the file again.';
const NO_GOOD_COPY = 'No copy of the save in this file matches its checksums, so the file is damaged. Nothing was read from it.';

// Above 0 when save number a is newer than b. The games count 0 as coming after 0xFFFFFFFF.
const compareCounts = (a, b) => a === b ? 0 : a === 0xFFFFFFFF && b === 0 ? -1 : a === 0 && b === 0xFFFFFFFF ? 1 : Math.sign(a - b);
const countBits = byte => { let n = 0; for (let bits = byte; bits; bits >>= 1) n += bits & 1; return n; };

// What every generation hands back
function saveResult(found, games, badges) {
  if (!found.length) throw saveProblem(NO_SAVE);
  return {
    games, badges, mons: found.filter(m => !m.egg), eggs: found.filter(m => m.egg).length,
    // Boxed Pokémon store experience, not a level. If the party's two disagree, this hack changed how fast they level.
    levelsDiffer: found.some(m => m.level !== m.expLevel),
  };
}

// Two games can share one kind of save. A Pokémon you caught yourself, under your own trainer number, says
// which game it is from. A traded one does not count, and with none of your own the save cannot say.
function gameFromOwn(found, trainer, versions) {
  const own = [...new Set(found.filter(m => !m.egg && m.ot === trainer && m.origin in versions).map(m => m.origin))];
  if (own.length === 1) return { games: versions[own[0]] };
  const all = Object.values(versions).flat();
  return { games: all, unsure: Object.keys(versions).length > 1 ? all.join(' or ') : undefined };
}

const levelFor = (number, exp) => SAVE_EXP[SAVE_GROWTH[number]].filter(needed => needed <= exp).length;

// A nickname from the game's own character codes. One unknown code and it is left out rather than guessed.
function decodeName(codes, chars, end) {
  let name = '';
  for (const code of codes) {
    if (code === end) break;
    if (!(code in chars)) return '';
    name += chars[code];
  }
  return name;
}

// CRC-16-CCITT, which guards each part of the save
function crc16(bytes) {
  let crc = 0xFFFF;
  for (const b of bytes) {
    crc ^= b << 8;
    for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xFFFF;
  }
  return crc;
}

// The game scrambles each Pokémon with a stream of numbers that starts from `seed`. Doing it again undoes it.
function unscramble(view, from, to, seed) {
  for (let at = from; at < to; at += 2) {
    seed = (Math.imul(seed, 0x41C64E6D) + 0x6073) >>> 0;
    view.setUint16(at, view.getUint16(at, true) ^ (seed >>> 16), true);
  }
}

// A Pokémon's four 32-byte parts are stored in one of 24 orders
const PART_ORDERS = ['ABCD', 'ABDC', 'ACBD', 'ACDB', 'ADBC', 'ADCB', 'BACD', 'BADC', 'BCAD', 'BCDA', 'BDAC', 'BDCA',
  'CABD', 'CADB', 'CBAD', 'CBDA', 'CDAB', 'CDBA', 'DABC', 'DACB', 'DBAC', 'DBCA', 'DCAB', 'DCBA'];

// Forms the tracker knows by name. Any other form is shown as its species.
const SAVE_FORMS = {
  Rotom: ['', 'Heat', 'Wash', 'Frost', 'Fan', 'Mow'], Kyurem: ['', 'White', 'Black'], Deoxys: ['', 'Attack'],
};

// A Gen 4 or 5 Pokémon, or null for an empty slot. The two are laid out alike: the nickname's character codes,
// where the met place is kept and the last species differ.
function readMon(raw, where, gen = 5) {
  const bytes = raw.slice(), view = new DataView(bytes.buffer);
  if (bytes.every(b => b === 0)) return null;
  const pid = view.getUint32(0, true), sum = view.getUint16(6, true);
  unscramble(view, 8, 136, sum);
  let total = 0;
  for (let at = 8; at < 136; at += 2) total = (total + view.getUint16(at, true)) & 0xFFFF;
  if (total !== sum) throw saveProblem(`The Pokémon in ${where} does not match its checksum, so the file is damaged. Nothing was read from it.`);

  const order = PART_ORDERS[((pid >>> 13) & 31) % 24];
  const part  = letter => new DataView(bytes.buffer, 8 + order.indexOf(letter) * 32, 32);
  const [a, b, c, d] = ['A', 'B', 'C', 'D'].map(part);
  const number = a.getUint16(0, true);
  if (!number) return null;
  if (number > (gen === 4 ? 493 : 649)) throw saveProblem(`${where} holds a Pokémon this game does not have (number ${number}). Nothing was read from the file.`);

  const base = SAVE_SPECIES[number], flags = b.getUint32(16, true);
  const form = (SAVE_FORMS[base] || [])[b.getUint8(24) >> 3];
  let nickname = '';
  if (gen === 4) nickname = decodeName(Array.from({ length: 11 }, (_, i) => c.getUint16(i * 2, true)), SAVE_CHARS4, 0xFFFF);
  else for (let i = 0; i < 11 && ![0, 0xFFFF].includes(c.getUint16(i * 2, true)); i++) nickname += String.fromCharCode(c.getUint16(i * 2, true));
  const expLevel = levelFor(number, a.getUint32(8, true));
  let level = expLevel;
  if (bytes.length > 136) {                       // party members also store their level
    unscramble(view, 136, bytes.length, pid);
    level = view.getUint8(140);
  }
  if (level < 1 || level > 100) throw saveProblem(`The Pokémon in ${where} has an impossible level. Nothing was read from the file.`);
  return {
    species: form ? `${base}-${form}` : base, level, expLevel, egg: !!(flags & 0x40000000),
    nickname: flags & 0x80000000 ? nickname.trim() : '',
    // Platinum, HeartGold and SoulSilver keep places Diamond and Pearl lack in a second field
    placeId: (gen === 4 && b.getUint16(30, true)) || d.getUint16(24, true),
    // trainer number and game of origin, to tell Diamond from Pearl
    ...(gen === 4 && { ot: a.getUint32(4, true), origin: c.getUint8(23) }),
  };
}

// ─────────────────────────────────────────────
//  GEN 3
// ─────────────────────────────────────────────
// A Gen 3 Pokémon: 80 bytes in a box, 100 in the party. null for an empty slot.
function readMon3(raw, where) {
  if (raw.every(b => b === 0)) return null;
  const bytes = raw.slice(), view = new DataView(bytes.buffer);
  const pid = view.getUint32(0, true), trainer = view.getUint32(4, true);
  for (let at = 0x20; at < 0x50; at += 4) view.setUint32(at, view.getUint32(at, true) ^ pid ^ trainer, true);
  let total = 0;
  for (let at = 0x20; at < 0x50; at += 2) total = (total + view.getUint16(at, true)) & 0xFFFF;
  if (total !== view.getUint16(0x1C, true)) throw saveProblem(`The Pokémon in ${where} does not match its checksum, so the file is damaged. Nothing was read from it.`);

  const order = PART_ORDERS[pid % 24];
  const part  = letter => new DataView(bytes.buffer, 0x20 + order.indexOf(letter) * 12, 12);
  const growth = part('A'), misc = part('D');
  const id = growth.getUint16(0, true);
  if (!id) return null;
  const number = id <= 251 ? id : SAVE_SPECIES3[id];
  if (!number) throw saveProblem(`${where} holds a Pokémon this game does not have (number ${id}). Nothing was read from the file.`);

  const species = SAVE_SPECIES[number], egg = !!(misc.getUint32(4, true) & 0x40000000);
  const expLevel = levelFor(number, growth.getUint32(4, true));
  const level = bytes.length > 80 ? bytes[0x54] : expLevel;     // party members also store their level
  if (level < 1 || level > 100) throw saveProblem(`The Pokémon in ${where} has an impossible level. Nothing was read from the file.`);

  // Gen 3 has no "nicknamed" mark: without one the name is the species name, in the language of the game
  // it came from. Japanese letters are not read.
  const language = bytes[0x12];
  const name = egg || language === 1 ? '' : decodeName(bytes.subarray(8, 18), SAVE_CHARS3, 0xFF);
  const plain = text => text.toUpperCase().replace(/’/g, "'");
  const standard = [species, SAVE_NAMES3[language]?.[number] || species].map(plain);
  const origins = misc.getUint16(2, true);
  return {
    species, level, expLevel, egg, nickname: standard.includes(plain(name)) ? '' : name.trim(),
    placeId: misc.getUint8(1), ot: trainer, origin: (origins >> 7) & 15,
  };
}

// The save is 14 sectors of 4 KB, written in turn to two halves of the file. Each sector ends with its
// number, a checksum, a fixed mark and the count of saves. null if the half was never written.
function gen3Copy(view, half) {
  const at = [], counts = [];
  for (let s = 0; s < 14; s++) {
    const from = (half * 14 + s) * 0x1000;
    if (view.getUint32(from + 0xFF8, true) !== 0x08012025) continue;
    counts.push(view.getUint32(from + 0xFFC, true));
    let sum = 0;
    for (let i = 0; i < 0xF80; i += 4) sum = (sum + view.getUint32(from + i, true)) >>> 0;
    const id = view.getUint16(from + 0xFF4, true);
    if (id < 14 && ((sum >>> 16) + sum & 0xFFFF) === view.getUint16(from + 0xFF6, true)) at[id] = from;
  }
  if (!counts.length) return null;
  const count = counts.reduce((a, b) => compareCounts(b, a) > 0 ? b : a);
  // all 14 sectors, all from the same save
  return { at, count, valid: Object.keys(at).length === 14 && counts.every(c => c === count) };
}

function readGen3(bytes) {
  if (bytes.subarray(0, 0x1C000).every(b => b === 0xFF || b === 0)) throw saveProblem(NO_SAVE);
  const view = new DataView(bytes.buffer);
  const copies = [0, 1].map(half => gen3Copy(view, half)).filter(Boolean);
  if (!copies.length) throw saveProblem('This is not a Ruby, Sapphire, Emerald, FireRed or LeafGreen save, or the file is damaged. Nothing was read from it.');
  const copy = copies.filter(c => c.valid).sort((a, b) => compareCounts(b.count, a.count))[0];
  if (!copy) throw saveProblem(NO_GOOD_COPY);

  // Put the sectors back together: sector 0 is SaveBlock2, 1 to 4 SaveBlock1, 5 to 13 the boxes
  const join = (first, last) => {
    const out = new Uint8Array((last - first + 1) * 0xF80);
    for (let id = first; id <= last; id++) out.set(bytes.subarray(copy.at[id], copy.at[id] + 0xF80), (id - first) * 0xF80);
    return out;
  };
  const small = join(0, 0), large = join(1, 4), storage = join(5, 13);
  // The Japanese games end the player's name earlier and leave these two bytes empty (PKHeX's SAV3)
  if (!small[6] && !small[7]) throw saveProblem('Japanese Gen 3 saves cannot be read. Nothing was read from the file.');

  // Which game, as PKHeX's SaveUtil tells them apart: FireRed and LeafGreen hold a 1 at 0xAC. Emerald
  // goes on using the block past where Ruby and Sapphire end.
  const smallView = new DataView(small.buffer), mark = smallView.getUint32(0xAC, true);
  const kind = mark === 1 ? SAVE_KINDS3.FRLG : mark && small.subarray(0x890, 0xF2C).some(b => b) ? SAVE_KINDS3.E : SAVE_KINDS3.RS;

  const found = [];
  const add = (block, start, size, where, status) => {
    const mon = readMon3(block.slice(start, start + size), where);
    if (mon) found.push({ ...mon, where, status, place: SAVE_PLACES3[mon.placeId] || '' });
  };
  const inParty = large[kind.party];
  if (inParty > 6) throw saveProblem('The party in this save makes no sense. Nothing was read from it.');
  for (let i = 0; i < inParty; i++) add(large, kind.party + 4 + i * 100, 100, 'Party', 'party');
  for (let b = 0; b < 14; b++) for (let i = 0; i < BOX_SLOTS; i++) add(storage, 4 + (b * BOX_SLOTS + i) * 80, 80, `Box ${b + 1}`, 'box');

  const trainer = smallView.getUint32(0x0A, true);
  // Your own Pokémon from another game of the three kinds would mean the kind was told wrong
  const own = found.filter(m => !m.egg && m.ot === trainer && m.origin >= 1 && m.origin <= 5);
  if (own.length && !own.some(m => m.origin in kind.versions)) throw saveProblem('It could not be told which Gen 3 game this save is from. Nothing was read from it.');

  let badges = 0;
  for (let i = 0; i < 8; i++) badges += (large[kind.flags + ((kind.badge + i) >> 3)] >> ((kind.badge + i) & 7)) & 1;
  const { games, unsure } = gameFromOwn(found, trainer, kind.versions);
  return { ...saveResult(found, games, badges), unsure, olderCopy: copies.some(c => compareCounts(c.count, copy.count) > 0) };
}

// ─────────────────────────────────────────────
//  POKÉMON UNBOUND (CFRU on Gen 3)
// ─────────────────────────────────────────────
// Unbound keeps FireRed's 128 KB sector envelope but stamps 0x01121999 as the sector signature.
// Party: section 1, count at 0x34, 100-byte mons from 0x38, plaintext fixed-order core.
// PC: 58-byte compact records across sections 5-12, then boxes in fixed places.
// Layout from PKForge's UnboundFormat/UnboundMon/UnboundEngineSession (MIT), from PUSE's maps.
const UNBOUND_SIG = 0x01121999, UNBOUND_SECTORS = 14;
const unboundChecksum = (view, start, length) => {
  let total = 0;
  for (let at = 0; at < length; at += 4) total = (total + view.getUint32(start + at, true)) >>> 0;
  return (total + (total >>> 16)) & 0xFFFF;
};
const isUnboundSave = bytes => {
  const view = new DataView(bytes.buffer, bytes.byteOffset);
  let stamps = 0;
  for (let s = 0; s < 32; s++) if (view.getUint32(s * 0x1000 + 0xFF8, true) === UNBOUND_SIG) stamps++;
  return stamps >= 8;
};

function readUnbound(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset);
  const at = new Array(UNBOUND_SECTORS).fill(-1), counts = new Array(UNBOUND_SECTORS).fill(-1);
  for (let s = 0; s < 32; s++) {
    const off = s * 0x1000;
    if (view.getUint32(off + 0xFF8, true) !== UNBOUND_SIG) continue;
    const id = view.getUint16(off + 0xFF4, true);
    if (id >= UNBOUND_SECTORS) continue;
    const count = view.getUint32(off + 0xFFC, true);
    if (at[id] < 0 || count >= counts[id]) { at[id] = off; counts[id] = count; }
  }
  if (at.some(o => o < 0)) throw saveProblem(NO_SAVE);
  const damaged = () => saveProblem('Part of this Unbound save does not match its checksum, so the file is damaged. Nothing was read from it.');
  const check = (id, length) => {
    if (unboundChecksum(view, at[id], length) !== view.getUint16(at[id] + 0xFF6, true)) throw damaged();
  };
  check(1, 0xFF4);
  if (![0xF24, 0xADC].some(len => unboundChecksum(view, at[0], len) === view.getUint16(at[0] + 0xFF6, true))) throw damaged();
  for (let id = 2; id <= 3; id++) check(id, 0xFF0);
  for (let id = 5; id <= 12; id++) check(id, 0xFF0);

  const found = [];
  const plain = text => text.toUpperCase().replace(/’/g, "'");
  const addMon = (source, offset, where, status, party) => {
    const dv = new DataView(source.buffer, source.byteOffset);
    const speciesId = dv.getUint16(offset + (party ? 0x20 : 0x1C), true);
    if (!speciesId) return;
    const info = UNBOUND_SPECIES[speciesId];
    if (!info) throw saveProblem(`${where} holds a Pokémon this site does not know (Unbound number ${speciesId}). Nothing was read from the file.`);
    const [species, growth] = info;
    const exp = dv.getUint32(offset + (party ? 0x24 : 0x20), true);
    const expLevel = SAVE_EXP[growth].filter(n => n <= exp).length;
    const level = party ? source[offset + 0x54] : expLevel;
    if (level < 1 || level > 100) throw saveProblem(`The Pokémon in ${where} has an impossible level. Nothing was read from the file.`);
    const ivWord = dv.getUint32(offset + (party ? 0x48 : 0x36), true);
    const rawName = decodeName(source.subarray(offset + 8, offset + 18), SAVE_CHARS3, 0xFF);
    found.push({
      species, level, expLevel, egg: !!(ivWord & 0x40000000),
      nickname: plain(rawName) === plain(species) ? '' : rawName.trim(),
      placeId: 0, place: '', where, status,
    });
  };

  const partyCount = view.getUint32(at[1] + 0x34, true);
  if (partyCount > 6) throw saveProblem('The party in this save makes no sense. Nothing was read from it.');
  for (let i = 0; i < partyCount; i++) addMon(bytes, at[1] + 0x38 + i * 100, 'Party', 'party', true);

  const stream = new Uint8Array(8 * 0xFF0);
  for (let id = 5; id <= 12; id++) stream.set(bytes.subarray(at[id], at[id] + 0xFF0), (id - 5) * 0xFF0);
  const scan = (source, base, slots, label, firstBox) => {
    for (let slot = 0; slot < slots; slot++) {
      const offset = base + slot * 58;
      if (offset + 58 > source.length) break;
      addMon(source, offset, `Box ${firstBox + 1}`, 'box', false);
    }
  };
  for (let box = 0; box < 19; box++) {
    for (let slot = 0; slot < 30; slot++) {
      const offset = 4 + (box * 30 + slot) * 58;
      if (offset + 58 > stream.length) break;
      addMon(stream, offset, `Box ${box + 1}`, 'box', false);
    }
  }
  [0x1EB0C, 0x1F1E8, 0x1F8B4].forEach((base, i) => scan(bytes, base, 30, '', 19 + i));
  const block = new Uint8Array(2 * 30 * 58);
  for (let done = 0; done < block.length;) {
    const blockOffset = 0x1F08 + done;
    const section = 1 + Math.floor(blockOffset / 0xFF0);
    const sectionOffset = blockOffset % 0xFF0;
    const length = Math.min(block.length - done, 0xFF0 - sectionOffset);
    block.set(bytes.subarray(at[section] + sectionOffset, at[section] + sectionOffset + length), done);
    done += length;
  }
  for (let box = 0; box < 2; box++) {
    for (let slot = 0; slot < 30; slot++) addMon(block, (box * 30 + slot) * 58, `Box ${23 + box}`, 'box', false);
  }
  scan(bytes, at[0] + 0xB0, 30, '', 24);
  return saveResult(found, UNBOUND_GAMES, 0);
}

// ─────────────────────────────────────────────
//  GEN 4
// ─────────────────────────────────────────────
// A block of a Gen 4 save, read from its footer. null if there is no such block there.
// Footer: save count, (D, P, Pt only: block count,) block size, a mark, block number, CRC.
function gen4Block(bytes, view, start, size, footer) {
  const end = start + size;
  // the mark is one number in Korean games and another in all others
  if (view.getUint32(end - 12, true) !== size || ![0x20060623, 0x20070903].includes(view.getUint32(end - 8, true))) return null;
  return {
    start, valid: crc16(bytes.subarray(start, end - footer)) === view.getUint16(end - 2, true),
    count: view.getUint32(end - footer, true), sub: footer === 0x14 ? view.getUint32(end - 16, true) : 0,
  };
}

// Which Gen 4 game the file is from, with the blocks in both halves of the file. null if none.
function findGen4(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset);
  for (const kind of SAVE_KINDS4) {
    const copies = (at, size) => [0, 1].map(half => {
      const block = gen4Block(bytes, view, half * 0x40000 + at, size, kind.footer);
      return block && { ...block, half };
    }).filter(Boolean);
    const general = copies(0, kind.size), boxes = copies(kind.boxAt, kind.boxSize);
    if (general.length || boxes.length) return { kind, general, boxes };
  }
  return null;
}

function readGen4(bytes, { kind, general, boxes }) {
  // The game saves the boxes only when they changed, so the newest of each block can be in different halves.
  // The two belong together when their save counts match.
  const newestFirst = (a, b) => compareCounts(b.count, a.count) || compareCounts(b.sub, a.sub);
  const good = list => list.filter(b => b.valid).sort(newestFirst);
  const pair = good(general).flatMap(g => good(boxes)
    .filter(b => b.count === g.count && (!kind.together || b.half === g.half)).map(b => [g, b]))[0];
  if (!pair) throw saveProblem(NO_GOOD_COPY);
  const [main, box] = pair;

  const view = new DataView(bytes.buffer, bytes.byteOffset);
  const found = [];
  const add = (start, size, where, status) => {
    const mon = readMon(bytes.slice(start, start + size), where, 4);
    if (mon) found.push({ ...mon, where, status, place: SAVE_PLACES4[mon.placeId] || '' });
  };
  const inParty = bytes[main.start + kind.party - 4];
  if (inParty > 6) throw saveProblem('The party in this save makes no sense. Nothing was read from it.');
  for (let i = 0; i < inParty; i++) add(main.start + kind.party + i * 236, 236, 'Party', 'party');
  for (let b = 0; b < 18; b++) for (let i = 0; i < BOX_SLOTS; i++) add(box.start + kind.boxStart + b * kind.boxStep + i * 136, 136, `Box ${b + 1}`, 'box');

  const trainer = main.start + kind.trainer;
  const badges = countBits(bytes[trainer + 0x1A]) + (kind.kantoAt ? countBits(bytes[trainer + kind.kantoAt]) : 0);
  // HeartGold and SoulSilver say which they are. Diamond and Pearl do not.
  const which = kind.versionAt
    ? { games: kind.versions[bytes[trainer + kind.versionAt]] }
    : gameFromOwn(found, view.getUint32(trainer + 0x10, true), kind.versions);
  if (!which.games) throw saveProblem('This save does not say which version it is from. Nothing was read from it.');
  return {
    ...saveResult(found, which.games, badges), unsure: which.unsure,
    olderCopy: general.some(b => newestFirst(b, main) < 0) || boxes.some(b => newestFirst(b, box) < 0),
  };
}

// ─────────────────────────────────────────────
//  READING A FILE
// ─────────────────────────────────────────────
// Returns { games, badges, mons, eggs, levelsDiffer }, or throws an error that says what is wrong with the file.
// Gen 3 and 4 add olderCopy (the newest copy in the file was unusable) and unsure (which two games it may be).
function readSave(buffer) {
  let bytes = new Uint8Array(buffer);
  // A GBA save, which some emulators follow with the clock. Trailer sizes from PKHeX's SaveHandlerFooterRTC.
  const clock = bytes.length - GBA_SIZE;
  if (clock === 0 || clock === 7 || (clock >= 12 && clock <= 48 && clock % 2 === 0)) {
    const gba = bytes.slice(0, GBA_SIZE);
    if (isUnboundSave(gba)) return readUnbound(gba);
    return readGen3(gba);
  }
  if (bytes.length === SAVE_SIZE + FOOTER_SIZE && String.fromCharCode(...bytes.slice(-FOOTER_END.length)) === FOOTER_END) bytes = bytes.slice(0, SAVE_SIZE);
  if (bytes.length !== SAVE_SIZE) throw saveProblem('This is not a save this site can read. Pick the .sav or .dsv file from your emulator, not a save state and not the game itself.');
  const gen4 = findGen4(bytes);
  if (gen4) return readGen4(bytes, gen4);
  if (bytes.subarray(0, 0x26000).every(b => b === 0xFF || b === 0)) throw saveProblem(NO_SAVE);

  const view = new DataView(bytes.buffer, bytes.byteOffset);
  const kind = SAVE_KINDS.find(k => crc16(bytes.subarray(k.table, k.table + k.tableSize)) === view.getUint16(k.table + k.tableSize + 14, true));
  if (!kind) throw saveProblem('This is not a save from a game this site can read, or the file is damaged. Nothing was read from it.');

  // Each part's checksum is stored twice: right after the part, and in the table
  const check = (index, start, size) => {
    const sum = crc16(bytes.subarray(start, start + size));
    if (sum !== view.getUint16(start + size + 2, true) || sum !== view.getUint16(kind.table + index * 2, true)) {
      throw saveProblem('Part of this save does not match its checksum, so the file is damaged. Nothing was read from it.');
    }
  };
  for (let i = 0; i < BOXES; i++) check(1 + i, 0x400 + i * 0x1000, 0xFF0);
  check(26, 0x18E00, 0x534);
  check(27, 0x19400, kind.trainerSize);
  check(...kind.misc);

  const games = kind.games[bytes[0x1941F]];
  if (!games) throw saveProblem('This save does not say which version it is from. Nothing was read from it.');

  const found = [];
  const add = (start, size, where, status) => {
    const mon = readMon(bytes.slice(start, start + size), where);
    if (mon) found.push({ ...mon, where, status, place: (kind.table === 0x25F00 && mon.placeId === 36 ? 'PWT' : SAVE_PLACES[mon.placeId]) || '' });
  };
  const inParty = view.getUint32(0x18E04, true);
  if (inParty > 6) throw saveProblem('The party in this save makes no sense. Nothing was read from it.');
  for (let i = 0; i < inParty; i++) add(0x18E08 + i * 220, 220, 'Party', 'party');
  for (let b = 0; b < BOXES; b++) for (let i = 0; i < BOX_SLOTS; i++) add(0x400 + b * 0x1000 + i * 136, 136, `Box ${b + 1}`, 'box');
  return saveResult(found, games, countBits(bytes[kind.misc[1] + 4]));   // one bit for each badge
}

// ─────────────────────────────────────────────
//  INTO THE RUN
// ─────────────────────────────────────────────
// The place a Pokémon was met, under the name this game's route list uses.
// When the list splits a place in two, the save cannot say which half, so the plain name is kept.
// A starter is stored with the route it was picked on, which the list may put in the town: without this it
// would use up that route's encounter. These lines are never wild where the list does not show them.
const ROUTE_STARTERS = ['Treecko', 'Torchic', 'Mudkip', 'Turtwig', 'Chimchar', 'Piplup'];
// Rooms the Gen 5 saves name, which the route list keeps under the place they are in
const ROOM_OF = { 'Rumination Field': 'Pinwheel Forest', 'Guidance Chamber': 'Mistralton Cave', 'Trial Chamber': 'Victory Road',
  'Rock Peak Chamber': 'Underground Ruins', 'Iceberg Chamber': 'Underground Ruins', 'Iron Chamber': 'Underground Ruins' };
function placeInRun(routes, place, species) {
  if (ROOM_OF[place] && !routes.some(r => r.name.includes(place))) place = ROOM_OF[place];
  if (!place) return '';
  const hasLine = r => r.encounters.some(e => familyOf(e) === familyOf(species));
  const exact   = routes.find(r => r.name === place);
  if (exact && hasLine(exact)) return exact.name;
  const gift = routes.filter(r => /^(Gift|Static|Fossil) — /.test(r.name) && r.name.endsWith(`(${place})`) && hasLine(r));
  if (gift.length === 1) return gift[0].name;
  if (['Route 101', 'Route 201', 'Lake Verity'].includes(place) && ROUTE_STARTERS.some(s => familyOf(s) === familyOf(species))) {
    const starter = routes.filter(r => r.name.startsWith('Gift — ') && hasLine(r));
    if (starter.length === 1) return starter[0].name;
  }
  if (exact) return exact.name;
  const parts = name => { const [first, ...rest] = name.split(' / '); return [first, ...rest.map(p => (/^\d+$/.test(p) ? `Route ${p}` : p))]; };
  // FireRed and LeafGreen also list each Sevii Island by one place on it: "One Island (Kindle Road)"
  const near  = routes.filter(r => parts(r.name).includes(place) || r.name.startsWith(`${place} (`) ||
    (/^(One|Two|Three|Four|Five|Six|Seven) Island \(/.test(r.name) && r.name.endsWith(`(${place})`)));
  return near.length === 1 ? near[0].name : place;
}

// Already typed in, or added from an earlier save: the same evolution line from the same place, or with the same nickname
const alreadyInRun = mon => allPokemon.some(m => familyOf(m.species) === familyOf(mon.species) &&
  (!m.location || m.location === mon.location || (mon.nickname && m.nickname === mon.nickname)));

function savePreviewHTML(mons) {
  const option = (value, label, now) => `<option value="${value}"${value === now ? ' selected' : ''}>${label}</option>`;
  return `<div class="save-list">${mons.map((m, i) => {
    const name = escapeHtml(m.nickname || m.species), had = alreadyInRun(m);
    return `<div class="save-row">
      <label><input type="checkbox" data-mon="${i}"${had ? '' : ' checked'} />
        ${spriteImg(m.species, 'match-sprite')}
        <span><b>${name}</b>${m.nickname ? ` ${escapeHtml(m.species)}` : ''} Lv.${m.level}
        <small>${escapeHtml(m.location || 'Place unknown')}${m.status === 'box' ? `. ${m.where}` : ''}${had ? '. <b>Already in this run</b>' : ''}</small></span></label>
      <select class="input input-sm" data-status="${i}" aria-label="Where ${name} goes">${option('party', 'Party', m.status)}${option('box', 'Box', m.status)}${option('dead', 'Dead', m.status)}</select>
    </div>`;
  }).join('')}</div>`;
}

async function importSave(input) {
  const file = input.files[0];
  input.value = '';
  if (file) await addSave(file);
}

async function addSave(file) {
  const game = currentGameName(), runId = currentRunId;
  let save;
  try { save = readSave(await file.arrayBuffer()); }
  catch (e) {
    if (!e.save) console.error(e);
    ask({ title: 'That save did not work', text: e.save ? e.message : 'The file could not be read. Nothing was added.' });
    return;
  }
  if (!save.games.includes(game)) {
    ask({ title: 'That save is from another game', text: `It fits a ${save.games.join(' or ')} run. The open run is ${game}. Nothing was added.` });
    return;
  }
  const mons = save.mons.map(m => ({ ...m, location: placeInRun(getRoutes(game), m.place, m.species) }));
  if (!mons.length) { ask({ title: 'Only eggs so far', text: 'Eggs are added once they hatch.' }); return; }
  const moreBadges = save.badges > (currentRun.badges || 0);
  const notes = [
    'Untick what you do not want. Set the ones that fell to Dead.',
    save.olderCopy ? 'The newest copy inside this file is damaged or unfinished, so an older one was read. Check that nothing recent is missing.' : '',
    save.unsure ? `The save does not say whether it is from ${save.unsure}, so check that this is the right file.` : '',
    moreBadges ? `The save has ${save.badges} badge${save.badges === 1 ? '' : 's'}, so the run is set to ${save.badges} too.` : '',
    save.eggs ? `${save.eggs === 1 ? 'One egg is' : `${save.eggs} eggs are`} left out until ${save.eggs === 1 ? 'it hatches' : 'they hatch'}.` : '',
    save.levelsDiffer ? 'This hack changes how fast Pokémon level up, so check the levels of the boxed ones.' : '',
  ].filter(Boolean).join(' ');
  if (!await ask({ title: `${mons.length} Pokémon in this save`, text: notes, html: savePreviewHTML(mons), yes: 'Add to this run', no: 'Cancel' })) return;

  const box = document.getElementById('ask-modal');
  const picked = mons.map((m, i) => ({
    on: box.querySelector(`[data-mon="${i}"]`).checked,
    species: m.species, nickname: m.nickname, level: m.level, location: m.location, status: box.querySelector(`[data-status="${i}"]`).value,
  })).filter(m => m.on).map(({ on, ...m }) => m);
  if (picked.length) await api.post(`/api/runs/${runId}/pokemon/many`, { pokemon: picked });
  if (moreBadges) await api.patch(`/api/runs/${runId}`, { badges: save.badges });
  if (runId === currentRunId) await selectRun(runId);
}

// ─────────────────────────────────────────────
//  DROPPING A FILE ON THE PAGE
// ─────────────────────────────────────────────
// A save goes into the open run. A .json goes where the Import button would take it.
const dropBox = Object.assign(document.createElement('div'), { className: 'drop-here hidden' });
dropBox.innerHTML = '<p></p>';
document.body.append(dropBox);

const holdsFile  = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
const dialogOpen = () => ['ask-modal', 'edit-modal'].some(id => !document.getElementById(id).classList.contains('hidden')) || document.body.classList.contains('gated') || document.getElementById('intro').open;
const runIsOpen  = () => !document.getElementById('run-detail').classList.contains('hidden');

document.addEventListener('dragover', e => {
  if (!holdsFile(e)) return;
  e.preventDefault();                             // or the browser would open the file and leave the page
  if (dialogOpen()) { e.dataTransfer.dropEffect = 'none'; return; }
  dropBox.firstChild.textContent = runIsOpen() && canReadSave(currentGameName()) ? `Drop your save to add it to ${currentGameName()}` : 'Drop a backup to import it';
  dropBox.classList.remove('hidden');
});
document.addEventListener('dragleave', e => { if (!e.relatedTarget) dropBox.classList.add('hidden'); });
document.addEventListener('drop', async e => {
  if (!holdsFile(e)) return;
  e.preventDefault();
  dropBox.classList.add('hidden');
  if (dialogOpen()) return;
  const files = [...e.dataTransfer.files];
  if (files.length !== 1) { ask({ title: 'One file at a time', text: 'Drop a single save or backup.' }); return; }
  if (/\.json$/i.test(files[0].name)) { await importFile({ files }); return; }
  if (!runIsOpen()) { ask({ title: 'Open a run first', text: 'A save is added to the run that is open. Open or start one, then drop the file again.' }); return; }
  if (!canReadSave(currentGameName())) { ask({ title: 'Not for this game yet', text: `Saves can be read for Gen 3, 4 and 5 games and some hacks of them. The open run is ${currentGameName()}.` }); return; }
  await addSave(files[0]);
});
