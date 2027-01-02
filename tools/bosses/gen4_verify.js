// Checks the Diamond, Pearl, Platinum, HeartGold and SoulSilver entries of gamedata-gen4.js and gymdata-gen4.js
// against the games' decompilations.
//   node tools/bosses/gen4_verify.js <folder holding pokediamond, pokeplatinum, pokeheartgold>
// Decompilations: github.com/pret, whole repositories (the Diamond encounter tables and scripts are .bin files in
// them). Everything is read as data and never run. Checked on 2 Jan with pokediamond b623abe, pokeplatinum
// 4b7d66e, pokeheartgold 8b64f1e.
// Checked: every wild area's species and level range; every boss Pokemon's level, moves, item and ability; gift
// and static levels wherever a script or table names the species outright; the shapes the save import relies on.
// Not checked here: trades, fossils, Game Corner and other gifts whose species or level a script holds in a
// variable, and the Rocket trap species. Moves fail nowhere for being unknown to the site: status moves are not
// in typedata.js.
const fs = require('fs'), path = require('path'), vm = require('vm');
const PRET = process.argv[2];
if (!PRET) { console.error('Usage: node tools/bosses/gen4_verify.js <pret folder>'); process.exit(2); }

const PUB = path.join(__dirname, '../../public');
const pub = f => fs.readFileSync(path.join(PUB, f), 'utf8');
const page = vm.createContext({});
vm.runInContext(['gamedata.js', 'typedata.js', 'dexdata.js', 'gamedata-gen4.js', 'gymdata.js', 'gymdata-gen2.js',
  'gymdata-gen4.js', 'savedata.js'].map(f => pub(f).replace(/^(?:const|let) /gm, 'var ')).join('\n;\n'), page);
const savefile = pub('savefile.js'), runtools = pub('runtools.js');
vm.runInContext([runtools.match(/^const familyOf .*$/m)[0], savefile.match(/^const ROUTE_STARTERS .*$/m)[0],
  savefile.match(/^const ROOM_OF = \{[\s\S]*?\};/m)[0], savefile.match(/^function placeInRun\([\s\S]*?\n\}/m)[0]]
  .join('\n').replace(/^const /gm, 'var '), page);
const PLACES = page.SAVE_PLACES4;

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const fails = [], counts = {};
const fail = (where, what) => fails.push(`${where}: ${what}`);
const count = what => { counts[what] = (counts[what] || 0) + 1; };
const SPECIES = Object.fromEntries(Object.keys(page.POKEMON_TYPES).map(s => [key(s), s]));

const cache = {};
const read = p => cache[p] ??= fs.readFileSync(path.join(PRET, p), 'utf8').replace(/\r/g, '');
const json = p => JSON.parse(read(p));
const bytes = p => fs.readFileSync(path.join(PRET, p));
const dirs = p => fs.readdirSync(path.join(PRET, p)).filter(d => fs.statSync(path.join(PRET, p, d)).isDirectory());
const defines = p => Object.fromEntries([...read(p).matchAll(/^#define\s+(\w+)\s+(\d+)\b/gm)].map(m => [m[1], +m[2]]));

const DP_NUM = defines('pokediamond/include/constants/species.h');
const BY_NUM = Object.fromEntries(Object.entries(DP_NUM).filter(([n]) => n.startsWith('SPECIES_')).map(([n, v]) => [v, n]));
const name = c => {
  const s = SPECIES[key((typeof c === 'number' ? BY_NUM[c] : c).replace('SPECIES_', ''))];
  if (!s) throw new Error(`unknown species ${c}`);
  return s;
};

// ─── Wild areas: game -> place -> { species:Set, base:{ kind: [levels] } } ───
const places = () => {
  const out = {};
  out.add = (place, kind, species, ...levels) => {
    if (!species || species === 'SPECIES_NONE') return;
    const p = out[place] ??= { species: new Set(), base: {} };
    p.species.add(name(species));
    (p.base[kind] ??= []).push(...levels.filter(Boolean));
  };
  return out;
};

const PT = 'pokeplatinum/res/field/maps';
const ptLocations = json('pokeplatinum/res/text/location_names.json').messages.map(m => m.id);
const ptPlace = map => PLACES[ptLocations.indexOf(json(`${PT}/${map}/header.json`).locationName)];
const list = (file, table) => [...read(file).match(new RegExp(table + '\\[[^\\]]*\\] = \\{([\\s\\S]*?)\\};'))[1]
  .matchAll(/MAP_HEADER_(\w+)/g)].map(m => m[1].toLowerCase());
const honeyMaps = list('pokeplatinum/src/overlay005/honey_tree.c', 'sHoneyTreeMapHeaderIDs');
const radarPlaces = new Set(['Lake Acuity']);

function platinum() {
  const out = places(), swarm = new Set(list('pokeplatinum/src/overlay006/swarm.c', 'sSwarmMapIdTable'));
  for (const map of dirs(PT)) {
    if (!fs.existsSync(path.join(PRET, PT, map, 'encounters.json'))) continue;
    const e = json(`${PT}/${map}/encounters.json`), h = json(`${PT}/${map}/header.json`), at = ptPlace(map);
    const marsh = map.startsWith('great_marsh');
    if (e.land_rate) {
      e.land_encounters.forEach(x => out.add(at, 'land', x.species, x.level));
      [...e.day, ...e.night].forEach(s => out.add(at, 'other', s));
      if (swarm.has(map)) e.swarms.forEach(s => out.add(at, 'other', s));
      if (!marsh) {
        if (h.mapType === 'MAP_TYPE_OUTDOORS' || h.battleBackground === 'BACKGROUND_FOREST') {
          radarPlaces.add(at);
          e.radar.forEach(s => out.add(at, 'other', s));
        }
        ['ruby', 'sapphire', 'emerald', 'firered', 'leafgreen'].forEach(k => e[k].forEach(s => out.add(at, 'other', s)));
      }
    }
    if (e.surf_rate) e.surf_encounters.forEach(x => out.add(at, 'surf', x.species, x.level_min, x.level_max));
    for (const rod of ['old', 'good', 'super'])
      if (e[rod + '_rod_rate']) e[rod + '_rod_encounters'].forEach(x => out.add(at, 'rest', x.species, x.level_min, x.level_max));
    if ('elusive_rod_encounter' in e) out.add(at, 'rest', 'SPECIES_FEEBAS');
    if (e.daily_encounters) Object.values(e.daily_encounters).flat().forEach(x => out.add(at, 'other', x.species || x));
  }
  const trees = json(`${PT}/encounters_honey_tree.json`);
  for (const map of honeyMaps) for (const k of ['common', 'uncommon', 'rare']) trees[k].forEach(s => out.add(ptPlace(map), 'rest', s, 5, 15));
  Object.values(json(`${PT}/encounters_great_marsh_lookout.json`)).flat()
    .filter(s => typeof s === 'string').forEach(s => out.add('Great Marsh', 'other', s));
  return { 'Pokémon Platinum': out };
}

function diamondPearl() {
  const sections = defines('pokediamond/include/constants/map_sections.h');
  const mapId = defines('pokediamond/include/constants/maps.h');
  const rows = [...read('pokediamond/arm9/src/map_header.c').matchAll(/^\s*\{(.*)\},?\s*\/\/\s*(MAP_\w+)/gm)];
  const table = read('pokediamond/arm9/overlays/06/asm/overlay_06.s').match(/^ov06_02251340:.*\n((?:\s+\.byte.*\n)+)/m)[1];
  const raw = Buffer.from([...table.matchAll(/0x([0-9A-F]{2})/g)].map(m => parseInt(m[1], 16)));
  const swarm = new Set(Array.from({ length: raw.length / 4 }, (_, i) => raw.readUInt32LE(4 * i)));
  const words = b => Array.from({ length: b.length / 4 }, (_, i) => b.readUInt32LE(4 * i));
  const pad = n => String(n).padStart(4, '0');
  const ex = i => words(bytes(`pokediamond/files/arc/encdata_ex/narc_${pad(i)}.bin`));
  const result = {};
  for (const [game, letter, which, trees] of [['Pokémon Diamond', 'd', 0, [2, 3, 4]], ['Pokémon Pearl', 'p', 1, [5, 6, 7]]]) {
    const out = places();
    for (const [, body, map] of rows) {
      const enc = body.match(/ENCDATA\(NARC_d_enc_data_narc_(\d+)_bin,\s*NARC_p_enc_data_narc_(\d+)_bin\)/);
      if (!enc) continue;
      const section = body.match(/MAPSEC_\w+/)[0], at = PLACES[sections[section]];
      const b = bytes(`pokediamond/files/fielddata/encountdata/${letter}_enc_data/narc_${pad(enc[which + 1])}.bin`);
      const word = i => b.readUInt32LE(i), four = (o, n) => Array.from({ length: n }, (_, i) => word(o + 4 * i));
      if (word(0)) {
        for (let i = 0; i < 12; i++) out.add(at, 'land', word(8 + 8 * i), b[4 + 8 * i]);
        four(108, 4).forEach(s => out.add(at, 'other', s));
        if (swarm.has(mapId[map])) four(100, 2).forEach(s => out.add(at, 'other', s));
        if (!section.includes('GREAT_MARSH')) {
          if (radarPlaces.has(at)) four(124, 4).forEach(s => out.add(at, 'other', s));
          four(164, 10).forEach(s => out.add(at, 'other', s));
        }
      }
      for (const [rate, o, kind] of [[204, 208, 'surf'], [292, 296, 'rest'], [336, 340, 'rest'], [380, 384, 'rest']])
        if (word(rate)) for (let i = 0; i < 5; i++) out.add(at, kind, word(o + 8 * i + 4), b[o + 8 * i + 1], b[o + 8 * i]);
    }
    for (const map of honeyMaps) for (const t of trees) ex(t).forEach(s => out.add(ptPlace(map), 'rest', s, 5, 15));
    out.add('Mt. Coronet', 'rest', ex(0)[0]);
    ex(8).forEach(s => out.add('Trophy Garden', 'other', s));
    [...ex(9), ...ex(10)].forEach(s => out.add('Great Marsh', 'other', s));
    result[game] = out;
  }
  return result;
}

const HG = 'pokeheartgold';
function heartGold() {
  const sections = defines(`${HG}/include/constants/map_sections.h`);
  const mapId = defines(`${HG}/include/constants/maps.h`);
  const byId = Object.fromEntries(Object.entries(mapId).map(([n, v]) => [v, n]));
  const maps = Object.fromEntries([...read(`${HG}/src/data/map_headers.h`).matchAll(/\[(MAP_\w+)\]\s*=\s*\{([\s\S]*?)\n\s*\}/g)]
    .map(([, n, body]) => [n, Object.fromEntries([...body.matchAll(/\.(\w+)\s*=\s*(\w+)/g)].map(m => [m[1], m[2]]))]));
  const place = m => PLACES[sections[maps[m].mapsec]];
  const tables = Object.fromEntries(json(`${HG}/files/fielddata/encountdata/gs_enc_data.json`).encounters.map(e => [e.map, e]));
  const swarm = new Set([...read(`${HG}/src/unk_02097F6C.c`).matchAll(/\{\s*(MAP_\w+),\s*(\d)\s*\}/g)].map(m => `${m[1]} ${m[2]}`));
  const result = {};
  for (const [game, V, v] of [['Pokémon HeartGold', 'HEARTGOLD', 'gold'], ['Pokémon SoulSilver', 'SOULSILVER', 'silver']]) {
    const pick = x => (x && typeof x === 'object' && (V in x || v in x) ? x[V] ?? x[v] : x);
    const out = places(), times = x => { const t = pick(x); return t && typeof t === 'object' && 'morn' in t ? ['morn', 'day', 'nite'].map(k => pick(t[k])) : [t]; };
    for (const [m, f] of Object.entries(maps)) {
      const e = tables[(f.wildEncounterBank || '').replace('ENCDATA_', '')];
      if (!e || place(m) === PLACES[202]) continue;        // the Safari Zone is read from its own file below
      const at = place(m);
      if (e.land.rate) {
        for (const x of e.land.mons) times(x.species).forEach(s => out.add(at, 'land', s, pick(x.level)));
        if (swarm.has(`${m} 0`)) out.add(at, 'other', pick(e.landSwarm));
        if (f.radioSignal === 'TRUE') [...e.hoenn, ...e.sinnoh].forEach(s => out.add(at, 'other', pick(s)));
      }
      const water = (t, kind) => t.rate && t.mons.forEach(x => {
        const l = x.level.min === undefined ? pick(x.level) : x.level;
        out.add(at, kind, pick(x.species), pick(l.min), pick(l.max));
      });
      water(e.surf, 'surf');
      water(e.rock_smash, 'rest');
      if (e.surf.rate && swarm.has(`${m} 1`)) out.add(at, 'other', pick(e.surfSwarm));
      if (e.fishing) {
        for (const rod of ['old', 'good', 'super']) water(e.fishing[rod + '_rod'], 'rest');
        if (e.fishing.good_rod.rate || e.fishing.super_rod.rate) out.add(at, 'other', pick(e.nightFish));
        if (swarm.has(`${m} 2`) && e.fishing.old_rod.rate) out.add(at, 'other', pick(e.fishSwarm));
      }
    }
    json(`${HG}/files/arc/headbutt.json`).tables.forEach((t, i) => {
      const kinds = [...(t.Trees && (!Array.isArray(t.Trees) || t.Trees.length) ? ['CommonMons', 'RareMons'] : []),
        ...(t.SecretTrees && (!Array.isArray(t.SecretTrees) || t.SecretTrees.length) ? ['SecretMons'] : [])];
      for (const k of kinds) for (const x of t[k]) out.add(place(byId[i]), 'rest', pick(x.species), pick(x.minLevel), pick(x.maxLevel));
    });
    for (const area of json(`${HG}/files/arc/safari_enc.json`).encounters)
      for (const k of ['land', 'surf', 'oldrod', 'goodrod', 'superrod']) {
        const t = area[k];
        if (!t) continue;
        const groups = [...(t.mons ? ['morn', 'day', 'nite'].map(n => t.mons[n]) : []),
          ...(t.bonus_mons || []).map(b => ['morn', 'day', 'nite'].map(n => pick(b[n])))];
        for (const g of groups) for (const slot of g) {
          const x = pick(slot);
          out.add(PLACES[202], k === 'land' ? 'safari' : 'rest', pick(x.species), pick(x.level));
        }
      }
    for (const row of read(`${HG}/files/data/mushi/mushi_encount.csv`).trim().split('\n').slice(1)) {
      const [s, lo, hi] = row.split(',');
      out.add(PLACES[207], 'rest', s, +lo, +hi);
    }
    // the floor traps of the Rocket hideout, from its script
    [['SPECIES_GEODUDE', 21], ['SPECIES_KOFFING', 21], ['SPECIES_VOLTORB', 23]].forEach(([s, l]) => out.add(PLACES[213], 'rest', s, l));
    result[game] = out;
  }
  return result;
}

const wild = { ...platinum() };
Object.assign(wild, diamondPearl(), heartGold());

const NOT_WILD = /^(Gift|Static|Fossil|Trade) — /;
for (const [game, out] of Object.entries(wild)) {
  const routes = page.GAME_DATA[game].routes, seen = new Set();
  for (const r of routes.filter(r => !NOT_WILD.test(r.name))) {
    const at = r.name.replace(' (Kanto)', ''), want = out[at];
    seen.add(at);
    if (!want) { fail(`${game} ${r.name}`, 'the decompilation has no wild Pokemon there'); continue; }
    const missing = [...want.species].filter(s => !r.encounters.includes(s)), extra = r.encounters.filter(s => !want.species.has(s));
    if (missing.length || extra.length) fail(`${game} ${r.name}`, `missing [${missing}] extra [${extra}]`);
    const levels = ['land', 'safari', 'surf', 'rest'].map(k => want.base[k]).find(l => l && l.length);
    const lo = Math.min(...levels), hi = Math.max(...levels), range = lo === hi ? `${lo}` : `${lo}-${hi}`;
    if (r.levels !== range) fail(`${game} ${r.name}`, `levels ${r.levels}, decompilation ${range}`);
    count('wild areas');
  }
  for (const at of Object.keys(out).filter(k => k !== 'add')) if (!seen.has(at)) fail(`${game} ${at}`, 'area is not on the site');
}

// ─── Gift and static levels ───
const evidence = { pt: {}, hg: {}, 'Pokémon Diamond': {} };
const note = (set, species, level) => (set[name(species)] ??= new Set()).add(+level);
for (const map of dirs(PT)) {
  if (!fs.existsSync(path.join(PRET, PT, map, 'scripts.s'))) continue;
  const text = read(`${PT}/${map}/scripts.s`);
  for (const [, s, l] of text.matchAll(/^\s*(?:GivePokemon|StartWildBattle|StartLegendaryBattle|StartGiratinaOriginBattle|StartFatefulEncounter)\s+(SPECIES_\w+),\s*(\d+)/gm)) note(evidence.pt, s, l);
  for (const [, s] of text.matchAll(/^\s*GiveEgg\s+(SPECIES_\w+)/gm)) note(evidence.pt, s, 1);
}
for (const [, s, l] of read('pokeplatinum/src/roaming_pokemon.c').matchAll(/species = (SPECIES_\w+);\s*level = (\d+);/g)) note(evidence.pt, s, l);
// Game Corner prizes: the species number is put in a variable, then given at level 15
const corner = {}, CORNER = { T07R0501: 'Celadon City', T25R1101: 'Goldenrod City', T25SP0101: 'Goldenrod City' };
for (const file of fs.readdirSync(path.join(PRET, HG, 'files/fielddata/script/scr_seq')).filter(f => f.endsWith('.s'))) {
  const text = read(`${HG}/files/fielddata/script/scr_seq/${file}`);
  const at = CORNER[file.replace(/^scr_seq_\d+_|\.s$/g, '')];
  if (at && /GiveMon VAR_TEMP_x4002, 15\b/.test(text))
    for (const [, n] of text.matchAll(/SetOrCopyVar VAR_TEMP_x4002,\s*(\d+)/g)) (corner[at] ??= new Set()).add(name(+n));
  for (const [, s, l] of text.matchAll(/^\s*(?:GiveMon|WildBattle)\s+(SPECIES_\w+),\s*(\d+)/gm)) note(evidence.hg, s, l);
  for (const [, s] of text.matchAll(/^\s*GiveEgg\s+(SPECIES_\w+)/gm)) note(evidence.hg, s, 1);
  for (const [, n, l] of text.matchAll(/^\s*GiveLoanMon\s+(\d+),\s*(\d+)/gm)) note(evidence.hg, n === '6' ? 'SPECIES_SHUCKLE' : 'SPECIES_SPEAROW', l);
}
for (const [, s, l] of read(`${HG}/src/field_roamer.c`).matchAll(/case ROAMER_(\w+):[^\n]*\n\s*level = (\d+);/g)) note(evidence.hg, 'SPECIES_' + s, l);
// Diamond and Pearl scripts are compiled: command 0x2bd starts a legendary battle, 0x124 a wild one, 0x96 gives a
// Pokemon, each followed by the species number and level
const DPS = 'pokediamond/files/fielddata/script/scr_seq_release';
for (const file of fs.readdirSync(path.join(PRET, DPS)).filter(f => f.endsWith('.bin'))) {
  const b = bytes(`${DPS}/${file}`);
  for (let i = 0; i + 6 <= b.length; i++) {
    const op = b.readUInt16LE(i), s = b.readUInt16LE(i + 2), l = b.readUInt16LE(i + 4);
    if ((op === 0x2bd || op === 0x124 || op === 0x96) && s >= 1 && s <= 493 && l >= 1 && l <= 100) note(evidence['Pokémon Diamond'], s, l);
  }
}
const evidenceFor = game => /Platinum/.test(game) ? evidence.pt : /Gold|Silver/.test(game) ? evidence.hg : evidence['Pokémon Diamond'];

for (const game of Object.keys(wild)) {
  for (const r of page.GAME_DATA[game].routes.filter(r => NOT_WILD.test(r.name) && !r.name.startsWith('Trade'))) {
    const prize = /Gold|Silver/.test(game) && Object.keys(corner).some(at => r.name.endsWith(`(${at})`) && corner[at].has(r.encounters[0]));
    const seen = prize ? new Set([15]) : evidenceFor(game)[r.encounters[0]];
    if (!seen || r.name.startsWith('Fossil')) { count('gifts and statics with no script value'); continue; }
    if (!seen.has(+r.levels)) fail(`${game} ${r.name}`, `level ${r.levels}, scripts ${[...seen]}`);
    count('gift and static levels checked');
  }
}

// ─── Bosses ───
const ITEM = c => (!c || c === 'ITEM_NONE' ? '—' : key(c.replace('ITEM_', '')));
const moveKey = m => key(m).replace('faintattack', 'feintattack').replace('highjumpkick', 'hijumpkick');
const ability = c => key(c.replace('ABILITY_', ''));
const party = (mons, abilityOf) => mons.map((m, i) => ({
  species: name(m.species), level: m.level, held: ITEM(m.item), ability: ability(abilityOf(m, i)),
  moves: m.moves.filter(x => x !== 'MOVE_NONE').map(x => moveKey(x.replace('MOVE_', ''))),
}));

const ptData = (dir, n) => json(`pokeplatinum/res/${dir}/${n}.json`);
const ptParty = file => party(ptData('trainers/data', file).party,
  m => ptData('pokemon', m.species.replace('SPECIES_', '').toLowerCase() + '/data').abilities[0]);

const stats = p => Object.fromEntries(json(p).baseStats.map(s => [key(s.species), s.abilities]));
const dpStats = stats('pokediamond/files/poketool/personal/personal.json');
const dpTrainers = json('pokediamond/files/poketool/trainer/trdata.json').trdata;
const dpParty = cls => party(dpTrainers.find(t => t.class === cls).party, m => dpStats[key(m.species.replace('SPECIES_', ''))][0]);

const hgStats = stats(`${HG}/files/poketool/personal/personal.json`);
const hgTrainers = json(`${HG}/files/poketool/trainer/trainers.json`).trainers;
const female = new Set([...read(`${HG}/src/trainer_data.c`).matchAll(/TRAINER_FEMALE,\s*\/\/ (TRAINERCLASS_\w+)/g)].map(m => m[1]));
function hgParty(cls, trainer) {
  // the first trainer of a class and name is the first battle
  const t = hgTrainers.find(x => x.class === cls && x.name.endsWith(trainer));
  let bit = 0;          // the personality's ability bit: even to start with, and kept from one Pokemon to the next
  return party(t.party, m => {
    if (m.abilityOverride.endsWith('_FIRST')) bit = 0;
    if (m.abilityOverride.endsWith('_SECOND')) bit = 1;
    const [a, b] = hgStats[key(m.species.replace('SPECIES_', ''))];
    return bit && b !== 'ABILITY_NONE' ? b : a;
  });
}

const SINNOH = { Aaron: 'Bug', Bertha: 'Ground', Flint: 'Fire', Lucian: 'Psychic' };
const bossParty = {
  'Pokémon Diamond': b => dpParty(/^Gym/.test(b.title) ? `TRAINER_CLASS_LEADER_${b.name.toUpperCase()}`
    : SINNOH[b.name] ? `TRAINER_CLASS_ELITE_FOUR_${b.name === 'Lucian' ? 'LUCIEN' : b.name.toUpperCase()}` : 'TRAINER_CLASS_CHAMPION'),
  'Pokémon Platinum': b => ptParty(`${/^Gym/.test(b.title) ? 'leader' : SINNOH[b.name] ? 'elite_four' : 'champion'}_${b.name.toLowerCase()}`),
  'Pokémon HeartGold': b => {
    const cls = b.name === 'Red' ? 'PKMN_TRAINER_RED' : b.title === 'Champion' ? 'CHAMPION'
      : `${/^Gym/.test(b.title) ? 'LEADER' : 'ELITE_FOUR'}_${b.name.toUpperCase().replace('. ', '_')}`;
    return hgParty(`TRAINERCLASS_${cls}`, b.name);
  },
};
const EXPECTED = { 'Pokémon Diamond': 13, 'Pokémon Platinum': 13, 'Pokémon HeartGold': 22 };
for (const [game, trainer] of Object.entries(bossParty)) {
  const bosses = page.GYM_DATA[game];
  if (bosses.length !== EXPECTED[game]) fail(game, `${bosses.length} bosses, expected ${EXPECTED[game]}`);
  if (new Set(bosses.map(b => b.name)).size !== bosses.length) fail(game, 'the same boss twice');
  for (const b of bosses) {
    const have = b.teams[0].team.map(m => ({ species: m.species, level: m.level, held: m.held === '—' ? '—' : key(m.held),
      ability: key(m.ability), moves: m.moves.map(moveKey) }));
    const want = trainer(b);
    if (JSON.stringify(have) !== JSON.stringify(want)) fail(`${game} ${b.name}`, `team differs:\n    site ${JSON.stringify(have)}\n    game ${JSON.stringify(want)}`);
    count('boss teams');
  }
}
for (const [copy, of] of [['Pokémon Pearl', 'Pokémon Diamond'], ['Pokémon SoulSilver', 'Pokémon HeartGold']])
  if (page.GYM_DATA[copy] !== page.GYM_DATA[of]) fail(copy, `bosses are not those of ${of}`);

// ─── What the save import and the run rules rely on ───
const known = new Set(Object.values(PLACES));
for (const game of Object.keys(wild)) {
  const routes = page.GAME_DATA[game].routes, names = routes.map(r => r.name);
  names.filter((n, i) => names.indexOf(n) !== i).forEach(n => fail(game, `area twice: ${n}`));
  for (const r of routes) {
    r.encounters.filter(s => !page.POKEMON_TYPES[s]).forEach(s => fail(`${game} ${r.name}`, `unknown species ${s}`));
    const m = r.name.match(NOT_WILD);
    const place = m ? r.name.slice(r.name.lastIndexOf('(') + 1, -1).replace(' — Roaming', '') : r.name.replace(' (Kanto)', '');
    if (!known.has(place) && !/^Roaming /.test(place)) fail(`${game} ${r.name}`, `"${place}" is not a place the save import names`);
  }
  const start = /Gold|Silver/.test(game) ? ['New Bark Town'] : ['Route 201', 'Lake Verity'];
  for (const starter of page.ROUTE_STARTERS) {
    const own = routes.filter(r => r.name.startsWith('Gift — ') && r.encounters.some(s => page.familyOf(s) === page.familyOf(starter)));
    if (own.length > 1) fail(game, `${own.length} Gift entries for the ${starter} line`);
  }
  const [own, home] = /Gold|Silver/.test(game) ? [['Chikorita', 'Cyndaquil', 'Totodile'], 'New Bark Town']
    : [['Turtwig', 'Chimchar', 'Piplup'], /Platinum/.test(game) ? 'Route 201' : 'Lake Verity'];
  own.filter(s => !names.includes(`Gift — ${s} (${home})`)).forEach(s => fail(game, `no "Gift — ${s} (${home})"`));
  for (const r of routes.filter(r => r.name.startsWith('Gift — ') && start.some(p => r.name.endsWith(`(${p})`))))
    for (const p of start) {
      const got = page.placeInRun(routes, p, r.encounters[0]);
      if (got !== r.name) fail(`${game} ${r.name}`, `a starter met at ${p} lands in "${got}"`);
      count('starter placements');
    }
}

console.log(Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', '));
if (fails.length) { console.error(`${fails.length} problems:\n  ${fails.slice(0, 60).join('\n  ')}`); process.exit(1); }
console.log('OK');
