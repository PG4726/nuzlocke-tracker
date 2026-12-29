// savefile.js: reads the party and boxes out of a Black, White, Black 2 or White 2 save, in the browser.
// Nothing is uploaded: only the Pokémon you tick are added to the run.
// Every part that is read carries a checksum. If one does not match, the whole file is refused.
// Layout from PKHeX's SaveBlockAccessor5BW, SaveBlockAccessor5B2W2 and PK5. Names are in savedata.js.

// table: where the list of checksums sits. misc: the part that holds the badges. games: the version number in the save, and the runs it fits.
const SAVE_KINDS = [
  { table: 0x23F00, tableSize: 0x8C, trainerSize: 0x68, misc: [52, 0x21200, 0xEC], games: { 21: ['Pokémon Black', 'Blaze Black'], 20: ['Pokémon White', 'Volt White'] } },
  { table: 0x25F00, tableSize: 0x94, trainerSize: 0xB0, misc: [52, 0x21100, 0xF0], games: { 23: ['Pokémon Black 2', 'Blaze Black 2 Redux'], 22: ['Pokémon White 2', 'Volt White 2 Redux'] } },
];
const canReadSave = game => SAVE_KINDS.some(k => Object.values(k.games).flat().includes(game));

const SAVE_SIZE = 0x80000, BOXES = 24, BOX_SLOTS = 30;
const FOOTER_END = '|-DESMUME SAVE-|', FOOTER_SIZE = 122;
const saveProblem = text => Object.assign(new Error(text), { save: true });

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

// null for an empty slot
function readMon(raw, where) {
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
  if (number > 649) throw saveProblem(`${where} holds a Pokémon this game does not have (number ${number}). Nothing was read from the file.`);

  const base = SAVE_SPECIES[number], flags = b.getUint32(16, true);
  const form = (SAVE_FORMS[base] || [])[b.getUint8(24) >> 3];
  let nickname = '';
  for (let i = 0; i < 11 && ![0, 0xFFFF].includes(c.getUint16(i * 2, true)); i++) nickname += String.fromCharCode(c.getUint16(i * 2, true));
  const levels   = SAVE_EXP[SAVE_GROWTH[number]], exp = a.getUint32(8, true);
  const expLevel = levels.filter(needed => needed <= exp).length;
  let level = expLevel;
  if (bytes.length > 136) {                       // party members also store their level
    unscramble(view, 136, bytes.length, pid);
    level = view.getUint8(140);
  }
  if (level < 1 || level > 100) throw saveProblem(`The Pokémon in ${where} has an impossible level. Nothing was read from the file.`);
  return {
    species: form ? `${base}-${form}` : base, level, expLevel, egg: !!(flags & 0x40000000),
    nickname: flags & 0x80000000 ? nickname.trim() : '', placeId: d.getUint16(24, true),
  };
}

// Returns { games, badges, mons, eggs, levelsDiffer }, or throws an error that says what is wrong with the file
function readSave(buffer) {
  let bytes = new Uint8Array(buffer);
  if (bytes.length === SAVE_SIZE + FOOTER_SIZE && String.fromCharCode(...bytes.slice(-FOOTER_END.length)) === FOOTER_END) bytes = bytes.slice(0, SAVE_SIZE);
  if (bytes.length !== SAVE_SIZE) throw saveProblem('This is not a DS save. Pick the .dsv or .sav file from your emulator, not a save state and not the game itself.');
  const noSave = 'This file has no in-game save in it. Save states are kept somewhere else. Load your state, save from the in-game menu, close the emulator, then pick the file again.';
  if (bytes.subarray(0, 0x26000).every(b => b === 0xFF || b === 0)) throw saveProblem(noSave);

  const view = new DataView(bytes.buffer, bytes.byteOffset);
  const kind = SAVE_KINDS.find(k => crc16(bytes.subarray(k.table, k.table + k.tableSize)) === view.getUint16(k.table + k.tableSize + 14, true));
  if (!kind) throw saveProblem('This is not a Black, White, Black 2 or White 2 save, or the file is damaged. Other games cannot be read yet.');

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
  if (!found.length) throw saveProblem(noSave);

  let badges = 0;                                 // one bit for each badge
  for (let bits = bytes[kind.misc[1] + 4]; bits; bits >>= 1) badges += bits & 1;
  return {
    games, badges, mons: found.filter(m => !m.egg), eggs: found.filter(m => m.egg).length,
    // Boxed Pokémon store experience, not a level. If the party's two disagree, this hack changed how fast they level.
    levelsDiffer: found.some(m => m.level !== m.expLevel),
  };
}

// ─────────────────────────────────────────────
//  INTO THE RUN
// ─────────────────────────────────────────────
// The place a Pokémon was met, under the name this game's route list uses.
// When the list splits a place in two, the save cannot say which half, so the plain name is kept.
function placeInRun(routes, place, species) {
  if (!place) return '';
  const hasLine = r => r.encounters.some(e => familyOf(e) === familyOf(species));
  const exact   = routes.find(r => r.name === place);
  if (exact && hasLine(exact)) return exact.name;
  const gift = routes.filter(r => /^(Gift|Static|Fossil) — /.test(r.name) && r.name.endsWith(`(${place})`) && hasLine(r));
  if (gift.length === 1) return gift[0].name;
  if (exact) return exact.name;
  const parts = name => { const [first, ...rest] = name.split(' / '); return [first, ...rest.map(p => (/^\d+$/.test(p) ? `Route ${p}` : p))]; };
  const near  = routes.filter(r => parts(r.name).includes(place) || r.name.startsWith(`${place} (`));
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
  if (!canReadSave(currentGameName())) { ask({ title: 'Not for this game yet', text: `Saves can be read for ${SAVE_KINDS.flatMap(k => Object.values(k.games).flat()).join(', ')}. The open run is ${currentGameName()}.` }); return; }
  await addSave(files[0]);
});
