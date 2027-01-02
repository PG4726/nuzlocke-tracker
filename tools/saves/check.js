// node tools/saves/check.js              synthetic saves for every game family
// node tools/saves/check.js <a save>     also reads a real save, then damages copies of it
//
// The synthetic saves are put together here, with their own checksum, shuffle, letter and offset code, so a slip
// in the reader does not repeat itself in the test. Both still come from the same written layouts: a pass does
// NOT show that a real save from a real game can be read. Only a real save shows that.
const fs = require('fs'), path = require('path'), vm = require('vm');
const pub = f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8');

// ─── the reader, with just enough of a page around it ───
const page = { asked: [], posted: [], game: '', badges: 0 };
const element = () => ({ classList: { add() {}, remove() {}, contains: () => true, toggle() {} }, firstChild: {}, checked: false });
const box = vm.createContext({
  console, FAMILY: {}, familyOf: s => s, allPokemon: [], currentRunId: 1,
  document: { createElement: element, body: { append() {}, classList: { contains: () => false } }, addEventListener() {}, getElementById: element },
  currentGameName: () => page.game, currentRun: { badges: 0 }, getRoutes: () => [],
  ask: async q => { page.asked.push(q); return false; },
  api: { post: async (...a) => page.posted.push(a), patch: async (...a) => page.posted.push(a) },
  escapeHtml: s => s, spriteImg: () => '',
});
vm.runInContext(pub('savedata.js') + pub('savedata-unbound.js') + pub('savefile.js') +
  '\nObject.assign(this, { readSave, canReadSave, placeInRun, addSave, crc16, SAVE_GAMES });', box);

const read = bytes => {
  try { return JSON.parse(JSON.stringify(box.readSave(new Uint8Array(bytes).buffer))); }
  catch (e) { if (!e.save) throw e; return e.message; }
};

let passed = 0, failed = 0;
const check = (name, ok, got) => {
  if (ok) { passed++; return; }
  failed++;
  console.log('BAD ', name, got === undefined ? '' : JSON.stringify(got).slice(0, 400));
};
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), got);
const refused = (name, bytes, words) => { const r = read(bytes); check(name, typeof r === 'string' && (!words || r.includes(words)), r); };

// ─── building blocks ───
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n << 8;
  for (let i = 0; i < 8; i++) c = ((c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xFFFF);
  return c;
});
const crc = bytes => bytes.reduce((c, b) => ((c << 8) ^ CRC_TABLE[(c >>> 8) ^ b]) & 0xFFFF, 0xFFFF);
const view = b => new DataView(b.buffer, b.byteOffset, b.byteLength);
const set16 = (b, at, v) => view(b).setUint16(at, v, true);
const set32 = (b, at, v) => view(b).setUint32(at, v >>> 0, true);
const sum16 = b => { let s = 0; for (let i = 0; i < b.length; i += 2) s = (s + view(b).getUint16(i, true)) & 0xFFFF; return s; };

// Where each of the four parts (growth, attacks, effort, other) is stored, for each of the 24 values.
// Typed from the SUBSTRUCT_CASE list in pret/pokeemerald's pokemon.c. DS games use the same 24.
const PLACES_OF_PARTS = ('0123 0132 0213 0312 0231 0321 1023 1032 2013 3012 2031 3021 ' +
  '1203 1302 2103 3102 2301 3201 1230 1320 2130 3120 2310 3210').split(' ').map(s => [...s].map(Number));
const shuffled = (parts, order, size) => {
  const out = new Uint8Array(4 * size);
  parts.forEach((part, i) => out.set(part, PLACES_OF_PARTS[order][i] * size));
  return out;
};

// ─── letters, from the charmaps of pret/pokeemerald and pret/pokeplatinum ───
const letters = (upper, lower, zero, extra) => text => [...text].map(c =>
  c >= 'A' && c <= 'Z' ? upper + c.charCodeAt(0) - 65 : c >= 'a' && c <= 'z' ? lower + c.charCodeAt(0) - 97 :
    c >= '0' && c <= '9' ? zero + Number(c) : extra[c]);
const text3 = letters(0xBB, 0xD5, 0xA1, { ' ': 0, 'é': 0x1B, '♂': 0xB5, '♀': 0xB6, '’': 0xB4, '!': 0xAB, '.': 0xAD, '-': 0xAE });
const text4 = letters(0x12B, 0x145, 0x121, { ' ': 0x1DE, 'é': 0x188, '♂': 0x1BB, '♀': 0x1BC, '’': 0x1B3, '!': 0x1AB, '.': 0x1AE, '-': 0x1BE });

// Experience that puts a Medium Slow species exactly on a level (Bulbapedia, "Experience"), and one point less
const mediumSlow = n => Math.floor(6 * n ** 3 / 5) - 15 * n ** 2 + 100 * n - 140;

// ─── Gen 3 ───
const NAT3 = { Treecko: 277, Torchic: 280, Bulbasaur: 1, Chimecho: 411, Deoxys: 410 };   // game's own numbers
function mon3(m, party) {
  const b = new Uint8Array(party ? 100 : 80);
  const pid = m.pid ?? 0x1234ABCD, ot = m.ot ?? 0;
  set32(b, 0, pid); set32(b, 4, ot);
  const name = text3(m.nickname ?? (m.defaultName || m.species.toUpperCase()));
  b.fill(0xFF, 8, 18); b.set(name, 8);
  b[0x12] = m.language ?? 2; b[0x13] = m.egg ? 6 : 2;
  const growth = new Uint8Array(12), attacks = new Uint8Array(12), effort = new Uint8Array(12), other = new Uint8Array(12);
  set16(growth, 0, m.id ?? NAT3[m.species]); set32(growth, 4, m.exp ?? mediumSlow(m.level));
  attacks.fill(7); effort.fill(9);
  other[1] = m.met ?? 16;
  set16(other, 2, (m.metLevel ?? 5) | ((m.origin ?? 3) << 7) | (4 << 11));
  set32(other, 4, (m.egg ? 0x40000000 : 0) | 12345);
  const data = shuffled([growth, attacks, effort, other], pid % 24, 12);
  set16(b, 0x1C, sum16(data));
  for (let i = 0; i < 48; i += 4) set32(data, i, view(data).getUint32(i, true) ^ pid ^ ot);
  b.set(data, 0x20);
  if (party) b[0x54] = m.level;
  return b;
}

// SaveBlock2, SaveBlock1 and box sizes are those of pret's structs. The checksum covers only that much.
const FAMILY3 = {
  RS:   { small: 0x890, large: 0x3AC0, party: 0x234, flags: 0x1220, badge: 0x807 },
  E:    { small: 0xF2C, large: 0x3D88, party: 0x234, flags: 0x1270, badge: 0x867 },
  FRLG: { small: 0xF24, large: 0x3D68, party: 0x34,  flags: 0x0EE0, badge: 0x820 },
};
const STORAGE_SIZE = 0x83D0;
function copy3(save, half, count, spec) {
  const f = FAMILY3[spec.family];
  const small = new Uint8Array(0xF80), large = new Uint8Array(4 * 0xF80), storage = new Uint8Array(9 * 0xF80);
  small.fill(0xFF, 0, 8); small.set(text3('ASH'), 0);
  set32(small, 0x0A, spec.trainer);
  if (spec.family === 'FRLG') set32(small, 0xAC, 1);
  if (spec.family === 'E') { set32(small, 0xAC, 0x5A3C9E17); small[0x900] = 1; }
  if (spec.family === 'RS') set32(small, 0xAC, spec.tower ?? 0);
  large[f.party] = spec.party.length;
  spec.party.forEach((m, i) => large.set(mon3(m, true), f.party + 4 + i * 100));
  for (let i = 0; i < spec.badges; i++) large[f.flags + ((f.badge + i) >> 3)] |= 1 << ((f.badge + i) & 7);
  for (const [b, slot, m] of spec.boxes) storage.set(mon3(m), 4 + (b * 30 + slot) * 80);
  for (let id = 0; id < 14; id++) {
    const source = id === 0 ? small : id < 5 ? large : storage, first = id === 0 ? 0 : id < 5 ? 1 : 5;
    const whole = id === 0 ? f.small : id < 5 ? f.large : STORAGE_SIZE;
    const size = Math.min(0xF80, whole - (id - first) * 0xF80);
    const at = (half * 14 + (id + count) % 14) * 0x1000;     // the game turns the order on every save
    save.fill(0, at, at + 0x1000);
    save.set(source.subarray((id - first) * 0xF80, (id - first) * 0xF80 + size), at);
    let sum = 0;
    for (let i = 0; i < size; i += 4) sum = (sum + view(save).getUint32(at + i, true)) >>> 0;
    set16(save, at + 0xFF4, id);
    set16(save, at + 0xFF6, (sum >>> 16) + (sum & 0xFFFF));
    set32(save, at + 0xFF8, 0x08012025);
    set32(save, at + 0xFFC, count);
  }
}
const blank = size => new Uint8Array(size).fill(0xFF);
function save3(spec, copies = [[1, 1, spec]]) {
  const save = blank(0x20000);
  for (const [half, count, s] of copies) copy3(save, half, count, s);
  return save;
}

// ─── Gen 4 and 5 Pokémon ───
const scramble = (b, from, to, seed) => {
  let x = BigInt(seed);
  for (let i = from; i < to; i += 2) {
    x = (x * 0x41C64E6Dn + 0x6073n) & 0xFFFFFFFFn;
    set16(b, i, view(b).getUint16(i, true) ^ Number(x >> 16n));
  }
};
function monDS(m, partySize, gen) {
  const b = new Uint8Array(partySize || 136);
  const pid = m.pid ?? 0x0BADF00D;
  set32(b, 0, pid);
  const [a, bb, c, d] = [0, 1, 2, 3].map(() => new Uint8Array(32));
  set16(a, 0, m.number); set32(a, 4, m.ot ?? 0); set32(a, 8, m.exp ?? mediumSlow(m.level ?? 2));
  set32(bb, 16, (m.egg ? 0x40000000 : 0) + (m.nickname ? 0x80000000 : 0) + 999);
  bb[24] = (m.form ?? 0) << 3;
  set16(bb, 30, m.metNew ?? 0);
  const name = m.nickname ?? (m.defaultName || 'SPECIES');
  (gen === 4 ? [...text4(name), 0xFFFF] : [...name].map(ch => ch.charCodeAt(0)).concat(0xFFFF))
    .forEach((code, i) => set16(c, i * 2, code));
  c[23] = m.origin ?? 12;
  set16(d, 24, m.met ?? 16);
  const data = shuffled([a, bb, c, d], ((pid >>> 13) & 31) % 24, 32);
  const sum = sum16(data);
  set16(b, 6, sum);
  b.set(data, 8);
  scramble(b, 8, 136, sum);
  if (partySize) { b[140] = m.level; scramble(b, 136, partySize, pid); }
  return b;
}
const emptyDS = () => monDS({ pid: 0, number: 0, exp: 0, met: 0, origin: 0, nickname: '', defaultName: '' }, 0, 5);

// ─── Gen 4 ───
const FAMILY4 = {
  DP:   { size: 0xC100, boxAt: 0xC100, boxSize: 0x121E0, footer: 0x14, party: 0x98, id: 0x74, badges: 0x7E, box: (b, i) => 4 + (b * 30 + i) * 136 },
  Pt:   { size: 0xCF2C, boxAt: 0xCF2C, boxSize: 0x121E4, footer: 0x14, party: 0xA0, id: 0x78, badges: 0x82, box: (b, i) => 4 + (b * 30 + i) * 136 },
  HGSS: { size: 0xF628, boxAt: 0xF700, boxSize: 0x12310, footer: 0x10, party: 0x98, id: 0x74, badges: 0x7E, box: (b, i) => b * 0x1000 + i * 136 },
};
function seal4(save, f, at, size, count, sub, id) {
  const end = at + size;
  set32(save, end - f.footer, count);
  if (f.footer === 0x14) set32(save, end - 16, sub);
  set32(save, end - 12, size);
  set32(save, end - 8, 0x20060623);
  set16(save, end - 4, id);
  set16(save, end - 2, crc(save.subarray(at, end - f.footer)));
}
function general4(save, half, count, sub, spec) {
  const f = FAMILY4[spec.family], at = half * 0x40000;
  save.fill(0, at, at + f.size);
  set32(save, at + f.id, spec.trainer);
  save[at + f.badges] = (1 << Math.min(spec.badges, 8)) - 1;
  if (spec.family === 'HGSS') { save[at + 0x80] = spec.version; save[at + 0x83] = (1 << Math.max(spec.badges - 8, 0)) - 1; }
  save[at + f.party - 4] = spec.party.length;
  spec.party.forEach((m, i) => save.set(monDS(m, 236, 4), at + f.party + i * 236));
  seal4(save, f, at, f.size, count, sub, 0);
}
function boxes4(save, half, count, sub, spec) {
  const f = FAMILY4[spec.family], at = half * 0x40000 + f.boxAt;
  save.fill(0, at, at + f.boxSize);
  for (let b = 0; b < 18; b++) for (let i = 0; i < 30; i++) if ((b + i) % 3) save.set(emptyDS(), at + f.box(b, i));
  for (const [b, i, m] of spec.boxes) save.set(monDS(m, 0, 4), at + f.box(b, i));
  seal4(save, f, at, f.boxSize, count, sub, 1);
}
// A game's first save goes to the second half of the file
function save4(spec, write = save => { general4(save, 1, 1, 1, spec); boxes4(save, 1, 1, 1, spec); }) {
  const save = blank(0x80000);
  write(save);
  return save;
}

// ─── Gen 5 ───
const FAMILY5 = {
  BW:   { table: 0x23F00, tableSize: 0x8C, trainerSize: 0x68, misc: [52, 0x21200, 0xEC] },
  B2W2: { table: 0x25F00, tableSize: 0x94, trainerSize: 0xB0, misc: [52, 0x21100, 0xF0] },
};
function seal5(save) {
  const f = save.family, part = (index, at, size) => {
    const c = crc(save.subarray(at, at + size));
    set16(save, at + size + 2, c); set16(save, f.table + index * 2, c);
  };
  for (let i = 0; i < 24; i++) part(1 + i, 0x400 + i * 0x1000, 0xFF0);
  part(26, 0x18E00, 0x534); part(27, 0x19400, f.trainerSize); part(...f.misc);
  set16(save, f.table + f.tableSize + 14, crc(save.subarray(f.table, f.table + f.tableSize)));
  return save;
}
function save5(spec) {
  const save = new Uint8Array(0x80000), f = FAMILY5[spec.family];
  save.family = f;
  save[0x1941F] = spec.version;
  set32(save, 0x18E04, spec.party.length);
  spec.party.forEach((m, i) => save.set(monDS(m, 220, 5), 0x18E08 + i * 220));
  for (const [b, i, m] of spec.boxes) save.set(monDS(m, 0, 5), 0x400 + b * 0x1000 + i * 136);
  save[f.misc[1] + 4] = (1 << spec.badges) - 1;
  return seal5(save);
}

// ─── containers ───
const dsv = raw => {
  const out = new Uint8Array(raw.length + 122);
  out.set(raw);
  out.set(Buffer.from('|-DESMUME SAVE-|'), out.length - 16);
  return out;
};
const longer = (raw, extra) => { const out = new Uint8Array(raw.length + extra); out.set(raw); return out; };
const flipped = (raw, at) => { const c = raw.slice(); c[at] ^= 1; return c; };
let seed = 1;
const random = n => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) % n;

// What every family's save holds, and what must come out of it
const TRAINER = 0x7A3B19C5;
const row = (species, nickname, level, place, status) => ({ species, nickname, level, place, status });
const shown = r => r.mons.map(m => row(m.species, m.nickname, m.level, m.place, m.status));
const GEN3 = {
  party: [{ species: 'Treecko', nickname: 'Zé ♂♀’1!', level: 14, met: 16 }, { species: 'Torchic', level: 12, met: 2 }],
  boxes: [[0, 0, { species: 'Bulbasaur', exp: mediumSlow(20) - 1, level: 19, met: 101 }],
    [0, 7, { species: 'Chimecho', egg: true, exp: 0, level: 5 }],
    [13, 29, { species: 'Deoxys', nickname: 'Last', exp: 1250 * 8, level: 20, met: 88 }]],
};
const EXPECT3 = [
  row('Treecko', 'Zé ♂♀’1!', 14, 'Route 101', 'party'), row('Torchic', '', 12, 'Dewford Town', 'party'),
  row('Bulbasaur', '', 19, 'Route 1', 'box'), row('Deoxys', 'Last', 20, 'Pallet Town', 'box'),
];
const GEN4 = {
  party: [{ number: 387, nickname: 'Zé ♂♀’1!', level: 14, met: 16 }, { number: 393, level: 12, met: 3002, metNew: 63 }],
  boxes: [[0, 0, { number: 1, exp: mediumSlow(20) - 1, met: 17 }], [0, 7, { number: 175, egg: true, exp: 0 }],
    [17, 29, { number: 4, nickname: 'Last', exp: mediumSlow(30), met: 129 }]],
};
const EXPECT4 = [
  row('Turtwig', 'Zé ♂♀’1!', 14, 'Route 201', 'party'), row('Piplup', '', 12, 'Flower Paradise', 'party'),
  row('Bulbasaur', '', 19, 'Route 202', 'box'), row('Charmander', 'Last', 30, 'Azalea Town', 'box'),
];
const GEN5 = {
  party: [{ number: 495, nickname: 'Zé ♂♀’1!', level: 14, met: 14 }, { number: 501, level: 12, met: 15 }],
  boxes: [[0, 0, { number: 1, exp: mediumSlow(20) - 1, met: 14 }], [0, 7, { number: 175, egg: true, exp: 0 }],
    [23, 29, { number: 4, nickname: 'Last', exp: mediumSlow(30), met: 15 }]],
};
const own = (set, origin, ot = TRAINER) => ({
  party: set.party.map(m => ({ ...m, origin, ot })), boxes: set.boxes.map(([b, i, m]) => [b, i, { ...m, origin, ot }]),
});
const higher = spec => ({ ...spec, party: spec.party.map((m, i) => (i ? m : { ...m, level: m.level + 1 })) });

// ─── Gen 3 ───
const FAMILIES3 = [
  ['Ruby', 'RS', 2, ['Pokémon Ruby']], ['Sapphire', 'RS', 1, ['Pokémon Sapphire']],
  ['Emerald', 'E', 3, ['Pokémon Emerald', 'Emerald Kaizo']],
  ['FireRed', 'FRLG', 4, ['Pokémon FireRed']], ['LeafGreen', 'FRLG', 5, ['Pokémon LeafGreen']],
];
for (const [name, family, origin, games] of FAMILIES3) {
  const spec = { family, trainer: TRAINER, badges: 5, ...own(GEN3, origin) }, good = save3(spec);
  const r = read(good);
  check(`${name}: is read`, typeof r !== 'string', r);
  if (typeof r === 'string') continue;
  same(`${name}: Pokémon`, shown(r), EXPECT3);
  same(`${name}: games, badges, eggs, flags`, [r.games, r.badges, r.eggs, r.levelsDiffer, r.olderCopy, r.unsure ?? null],
    [games, 5, 1, false, false, null]);

  for (const extra of [7, 12, 16, 48]) check(`${name}: ${extra} bytes of clock`, typeof read(longer(good, extra)) !== 'string');
  for (const extra of [1, 10, 13, 50, 122]) refused(`${name}: ${extra} bytes too long`, longer(good, extra), 'not a save');
  refused(`${name}: cut short`, good.slice(0, 0x1FFFF), 'not a save');
  refused(`${name}: half size`, good.slice(0, 0x10000), 'not a save');
  refused(`${name}: empty file`, new Uint8Array(0), 'not a save');
  refused(`${name}: never saved (FF)`, blank(0x20000), 'no in-game save');
  refused(`${name}: never saved (00)`, new Uint8Array(0x20000), 'no in-game save');
  refused(`${name}: noise`, new Uint8Array(0x20000).map((_, i) => (i * 7919 >> 3) & 255));

  // two saves in the file: the one with the higher count, wherever it sits
  for (const [oldHalf, count] of [[0, 7], [1, 8], [0, 0xFFFFFFFF]]) {
    const two = save3(spec, [[oldHalf, count, spec], [1 - oldHalf, (count + 1) >>> 0, higher(spec)]]);
    const newest = read(two);
    same(`${name}: newest of two, old in half ${oldHalf}, count ${count}`, [newest.mons?.[0].level, newest.olderCopy], [15, false]);
    const newAt = (1 - oldHalf) * 0xE000;
    const fallen = read(flipped(two, newAt + 5));
    same(`${name}: newest damaged, old in half ${oldHalf}`, [fallen.mons?.[0].level, fallen.olderCopy], [14, true]);
    refused(`${name}: both damaged`, flipped(flipped(two, newAt + 5), oldHalf * 0xE000 + 5), 'No copy');
  }
  // a save cut off part way: some sectors of the newer count, the rest still from two saves ago
  const cut = save3(spec, [[0, 8, spec], [1, 7, spec]]), fresh = save3(spec, [[1, 9, higher(spec)]]);
  cut.set(fresh.subarray(0xE000, 0xE000 + 5 * 0x1000), 0xE000);
  const half = read(cut);
  same(`${name}: unfinished save`, [half.mons?.[0].level, half.olderCopy], [14, true]);

  refused(`${name}: bit in the only copy`, flipped(good, 0xE000 + 5), 'No copy');
  const spoilt = save3({ ...spec, party: [] }, [[1, 1, { ...spec, boxes: [[0, 0, spec.party[0]]], party: [] }]]);
  check(`${name}: box only`, read(spoilt).mons?.length === 1);
  // a Pokémon whose own checksum is wrong, inside a sector whose checksum is right
  const broken = save3(spec);
  for (let s = 14; s < 28; s++) {
    const at = s * 0x1000;
    if (view(broken).getUint16(at + 0xFF4, true) !== 1) continue;
    const where = at + FAMILY3[family].party + 4 + 0x24;
    broken[where] ^= 1;
    const size = 0xF80;
    let sum = 0;
    for (let i = 0; i < size; i += 4) sum = (sum + view(broken).getUint32(at + i, true)) >>> 0;
    set16(broken, at + 0xFF6, (sum >>> 16) + (sum & 0xFFFF));
  }
  refused(`${name}: a Pokémon fails its own checksum`, broken, 'Pokémon in Party');
  refused(`${name}: seven in the party`, save3({ ...spec, party: Array(7).fill(spec.party[0]) }), 'party');
  refused(`${name}: unknown species number`, save3({ ...spec, party: [{ ...spec.party[0], id: 260 }] }), 'does not have');

  let wrong = 0;
  for (let i = 0; i < 150; i++) {
    const got = read(flipped(good, 0xE000 + random(0xE000)));
    if (typeof got !== 'string' && JSON.stringify(got.mons) !== JSON.stringify(r.mons)) wrong++;
  }
  check(`${name}: 150 random bits never give other data`, !wrong, wrong);
}

// which of two games, by your own Pokémon
for (const [family, label, versions] of [['RS', 'Ruby or Sapphire', [2, 1]], ['FRLG', 'FireRed or LeafGreen', [4, 5]]]) {
  const traded = read(save3({ family, trainer: TRAINER, badges: 0, ...own(GEN3, versions[0], 0x11112222) }));
  same(`${family}: only traded Pokémon, so unsure`, [traded.games.length, traded.unsure], [2, (family === 'RS' ? ['Sapphire', 'Ruby'] : label.split(' or ')).map(v => 'Pokémon ' + v).join(' or ')]);
  const mixed = { family, trainer: TRAINER, badges: 0, party: [{ ...GEN3.party[0], origin: versions[0], ot: TRAINER }],
    boxes: [[0, 0, { ...GEN3.party[1], origin: versions[1], ot: 0x11112222 }]] };
  same(`${family}: a traded one does not decide`, read(save3(mixed)).games.length, 1);
}
const rs = { family: 'RS', trainer: TRAINER, badges: 2, ...own(GEN3, 2) };
same('Ruby with Battle Tower data is not taken for Emerald', read(save3({ ...rs, tower: 55 })).games, ['Pokémon Ruby']);
refused('Emerald Pokémon of your own in a Ruby-shaped save', save3({ ...rs, ...own(GEN3, 3) }), 'could not be told');
const japanese = save3(rs);
for (let s = 14; s < 28; s++) if (view(japanese).getUint16(s * 0x1000 + 0xFF4, true) === 0) {
  const at = s * 0x1000, old = (japanese[at + 6] + japanese[at + 7]);
  japanese[at + 6] = japanese[at + 7] = 0;
  set16(japanese, at + 0xFF6, (view(japanese).getUint16(at + 0xFF6, true) - (old ? 0xFFFF : 0)) & 0xFFFF);
}
refused('Japanese Gen 3 save', japanese, 'Japanese');
const names = read(save3({ family: 'E', trainer: TRAINER, badges: 0, boxes: [], party: [
  { species: 'Bulbasaur', language: 3, defaultName: 'Bulbizarre'.toUpperCase().replace(/[^A-Z]/g, ''), level: 5 },
  { species: 'Bulbasaur', language: 1, defaultName: 'A', level: 5 },
  { species: 'Bulbasaur', language: 2, nickname: 'Bulbasaur', level: 5 },
] }));
same('French, Japanese and mixed-case names', names.mons?.map(m => m.nickname), ['', '', '']);
const orders3 = read(save3({ family: 'E', trainer: TRAINER, badges: 0, party: [],
  boxes: Array.from({ length: 24 }, (_, n) => [1, n, { species: 'Torchic', pid: 240000 + n, level: 10 + n, exp: mediumSlow(10 + n), met: 16 }]) }));
same('Gen 3: all 24 part orders', orders3.mons?.map(m => [m.species, m.level, m.place]),
  Array.from({ length: 24 }, (_, n) => ['Torchic', 10 + n, 'Route 101']));

// ─── Gen 4 ───
const FAMILIES4 = [
  ['Diamond', 'DP', 10, ['Pokémon Diamond']], ['Pearl', 'DP', 11, ['Pokémon Pearl']],
  ['Platinum', 'Pt', 12, ['Pokémon Platinum', 'Renegade Platinum']],
  ['HeartGold', 'HGSS', 7, ['Pokémon HeartGold', 'Sacred Gold']], ['SoulSilver', 'HGSS', 8, ['Pokémon SoulSilver', 'Storm Silver']],
];
for (const [name, family, version, games] of FAMILIES4) {
  const badges = family === 'HGSS' ? 11 : 5, f = FAMILY4[family];
  const spec = { family, version, trainer: TRAINER, badges, ...own(GEN4, version) }, good = save4(spec);
  const r = read(good);
  check(`${name}: is read`, typeof r !== 'string', r);
  if (typeof r === 'string') continue;
  same(`${name}: Pokémon`, shown(r), EXPECT4);
  same(`${name}: games, badges, eggs, flags`, [r.games, r.badges, r.eggs, r.levelsDiffer, r.olderCopy, r.unsure ?? null],
    [games, badges, 1, false, false, null]);
  same(`${name}: .dsv footer`, shown(read(dsv(good))), EXPECT4);

  for (const extra of [1, 121, 123]) refused(`${name}: ${extra} bytes too long`, longer(good, extra), 'not a save');
  refused(`${name}: 122 extra bytes without the DeSmuME mark`, longer(good, 122), 'not a save');
  refused(`${name}: cut short`, good.slice(0, 300000), 'not a save');
  refused(`${name}: never saved`, blank(0x80000), 'no in-game save');

  // each half holds a save: the newer one is read
  for (const [oldHalf, count] of [[0, 4], [1, 4], [0, 0xFFFFFFFF]]) {
    const two = save4(spec, save => {
      general4(save, oldHalf, count, count, spec); boxes4(save, oldHalf, count, count, spec);
      const next = (count + 1) >>> 0;
      general4(save, 1 - oldHalf, next, next, higher(spec)); boxes4(save, 1 - oldHalf, next, next, higher(spec));
    });
    const newest = read(two);
    same(`${name}: newest of two, old in half ${oldHalf}, count ${count}`, [newest.mons?.[0].level, newest.olderCopy], [15, false]);
    const newAt = (1 - oldHalf) * 0x40000, oldAt = oldHalf * 0x40000;
    for (const [what, at] of [['general', 20], ['box', f.boxAt + 20]]) {
      const fallen = read(flipped(two, newAt + at));
      same(`${name}: newest ${what} block damaged, old in half ${oldHalf}`, [fallen.mons?.[0].level, fallen.olderCopy], [14, true]);
    }
    refused(`${name}: both copies damaged`, flipped(flipped(two, newAt + 20), oldAt + 20), 'No copy');
  }
  // only the general block saved again: D, P and Pt pair it with the other half's boxes, HeartGold and SoulSilver do not
  const quick = read(save4(spec, save => {
    general4(save, 0, 3, 4, higher(spec)); boxes4(save, 1, 3, 3, spec); general4(save, 1, 3, 3, spec);
  }));
  if (family === 'HGSS') same(`${name}: blocks must share a half`, quick.mons?.[0].level, 14);
  else same(`${name}: newest general block with the older half's boxes`, [quick.mons?.[0].level, quick.mons?.length], [15, 4]);

  refused(`${name}: bit in the general block`, flipped(good, 0x40000 + 30), 'No copy');
  refused(`${name}: bit in the box block`, flipped(good, 0x40000 + f.boxAt + 30), 'No copy');
  const broken = good.slice(), at = 0x40000 + f.party + 40;
  broken[at] ^= 1;
  set16(broken, 0x40000 + f.size - 2, crc(broken.subarray(0x40000, 0x40000 + f.size - f.footer)));
  refused(`${name}: a Pokémon fails its own checksum`, broken, 'Pokémon in Party');
  refused(`${name}: a Gen 5 species number`, save4({ ...spec, party: [{ ...spec.party[0], number: 494 }] }), 'does not have');

  let wrong = 0;
  for (let i = 0; i < 100; i++) {
    const got = read(flipped(good, 0x40000 + random(f.boxAt + f.boxSize)));
    if (typeof got !== 'string' && JSON.stringify(got.mons) !== JSON.stringify(r.mons)) wrong++;
  }
  check(`${name}: 100 random bits never give other data`, !wrong, wrong);
}
const dp = read(save4({ family: 'DP', trainer: TRAINER, badges: 0, ...own(GEN4, 10, 0x11112222) }));
same('Diamond/Pearl with only traded Pokémon is unsure', [dp.games, dp.unsure], [['Pokémon Diamond', 'Pokémon Pearl'], 'Pokémon Diamond or Pokémon Pearl']);
refused('HeartGold/SoulSilver with an unknown version number', save4({ family: 'HGSS', version: 0, trainer: TRAINER, badges: 0, ...own(GEN4, 7) }), 'which version');
const orders4 = read(save4({ family: 'Pt', trainer: TRAINER, badges: 0, party: [],
  boxes: Array.from({ length: 24 }, (_, n) => [1, n, { number: 4, pid: (n << 13) + 5, exp: mediumSlow(10 + n), met: 16, nickname: 'Mon' }]) }));
same('Gen 4: all 24 part orders', orders4.mons?.map(m => [m.species, m.level, m.nickname, m.place]),
  Array.from({ length: 24 }, (_, n) => ['Charmander', 10 + n, 'Mon', 'Route 201']));

// ─── Gen 5 (the reader for it did not change) ───
for (const [name, family, version, games] of [['Black', 'BW', 21, ['Pokémon Black', 'Blaze Black']], ['White 2', 'B2W2', 22, ['Pokémon White 2', 'Volt White 2 Redux']]]) {
  const good = save5({ family, version, badges: 3, ...GEN5 }), r = read(good);
  check(`${name}: is read`, typeof r !== 'string', r);
  if (typeof r === 'string') continue;
  same(`${name}: Pokémon`, shown(r).map(m => [m.species, m.nickname, m.level, m.status]),
    [['Snivy', 'Zé ♂♀’1!', 14, 'party'], ['Oshawott', '', 12, 'party'], ['Bulbasaur', '', 19, 'box'], ['Charmander', 'Last', 30, 'box']]);
  same(`${name}: games, badges, eggs`, [r.games, r.badges, r.eggs], [games, 3, 1]);
  same(`${name}: .dsv footer`, shown(read(dsv(good))), shown(r));
  refused(`${name}: bit in the party`, flipped(good, 0x18E50), 'checksum');
  refused(`${name}: bit in box 24`, flipped(good, 0x17500), 'checksum');
}

// ─── into the run ───
const routes = ['Route 1', 'One Island (Kindle Road)', 'Victory Road (Kanto)'].map(n => ({ name: n, encounters: ['Ponyta'] }));
same('Sevii Island place', box.placeInRun(routes, 'Kindle Road', 'Ponyta'), 'One Island (Kindle Road)');
const hoenn = [{ name: 'Route 101', encounters: ['Zigzagoon'] }, { name: 'Gift — Treecko (Littleroot Town)', encounters: ['Treecko'] }];
same('a starter does not use up Route 101', box.placeInRun(hoenn, 'Route 101', 'Treecko'), 'Gift — Treecko (Littleroot Town)');
same('a room inside a listed place', box.placeInRun([{ name: 'Victory Road', encounters: ['Deino'] }, { name: 'Static — Terrakion (Victory Road)', encounters: ['Terrakion'] }], 'Trial Chamber', 'Terrakion'), 'Static — Terrakion (Victory Road)');
same('a wild catch stays on Route 101', box.placeInRun(hoenn, 'Route 101', 'Zigzagoon'), 'Route 101');
same('Kanto place in HeartGold', box.placeInRun(routes, 'Victory Road', 'Ponyta'), 'Victory Road (Kanto)');
const listed = JSON.parse(fs.readFileSync(path.join(__dirname, '../games.json'), 'utf8'));
same('every game a save can be read for is on the site', box.SAVE_GAMES.filter(g => !listed[g]), []);
same('how many games', box.SAVE_GAMES.length, 23);
same('expanded-engine hacks stay off', ['Radical Red'].filter(box.canReadSave), []);

(async () => {
  const platinum = save4({ family: 'Pt', trainer: TRAINER, badges: 1, ...own(GEN4, 12) });
  const pearlLess = save4({ family: 'DP', trainer: TRAINER, badges: 1, ...own(GEN4, 10, 5) });
  const add = async (game, bytes) => {
    page.game = game; page.asked = [];
    await box.addSave({ arrayBuffer: async () => new Uint8Array(bytes).buffer });
    return page.asked[0];
  };
  same('wrong game is refused', (await add('Pokémon Black', platinum)).title, 'That save is from another game');
  same('right game is offered', (await add('Renegade Platinum', platinum)).title, '4 Pokémon in this save');
  check('unsure save says so', (await add('Pokémon Pearl', pearlLess)).text.includes('Pokémon Diamond or Pokémon Pearl'));
  const older = save3(rs, [[0, 1, rs], [1, 2, rs]]);
  check('falling back says so', (await add('Pokémon Ruby', flipped(older, 0xE000 + 5))).text.includes('older one was read'));
  same('nothing was added without a yes', page.posted, []);

  console.log(`synthetic saves: ${passed} passed, ${failed} failed`);
  console.log('Synthetic saves only follow the written layouts. They do not prove that real saves can be read.');
  if (process.argv[2]) realSave(new Uint8Array(fs.readFileSync(process.argv[2])));
  process.exit(failed ? 1 : 0);
})();

// ─── a real save ───
function realSave(good) {
  console.log('\n' + process.argv[2]);
  const save = read(good);
  if (typeof save === 'string') { failed++; console.log('Refused:', save); return; }
  save.mons.forEach(m => console.log(' ', m.where, m.species, m.nickname, m.level, m.place));
  console.log(save.games.join(' or '), '| badges', save.badges, '| eggs', save.eggs, '| levels differ', save.levelsDiffer,
    '| older copy', !!save.olderCopy, '| unsure', save.unsure || 'no');

  const before = failed;
  refused('real: cut short', good.slice(0, good.length - 5000));
  refused('real: empty file', new Uint8Array(0));
  refused('real: never saved', blank(good.length === 0x80000 + 122 ? 0x80000 : good.length));
  // A changed bit must be refused, change nothing that is shown, or be owned up to as an older copy
  let other = 0;
  for (let i = 0; i < 600; i++) {
    const got = read(flipped(good, random(good.length)));
    if (typeof got !== 'string' && !got.olderCopy && JSON.stringify(got.mons) !== JSON.stringify(save.mons)) other++;
  }
  check('real: 600 random bits never give other data unannounced', !other, other);
  console.log(failed === before ? 'damaged copies: all handled' : 'damaged copies: PROBLEMS above');
}
