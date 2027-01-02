// Checks the Pokémon Black 2 / White 2 entries of gamedata-gen5.js and gymdata-gen5.js against data read from the games.
//   node tools/bosses/b2w2_verify.js <folder of PokeAPI CSVs> <bw2.js>
// CSVs: data/v2/csv in github.com/PokeAPI/pokeapi: encounters, encounter_slots, encounter_methods, location_areas,
// locations, location_names, pokemon, encounter_condition_values, encounter_condition_value_map.
// bw2.js: backups/bw2.js in github.com/hzla/Dynamic-Calc-decomps (branch decomp). Both are read as text and never run.
// Swarms, which PokeAPI lacks, are from serebii.net (pokearth/unova) and listed below. Its wild species agreed with
// PokeAPI in every area on 2 Jan 2027.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [CSV, TRAINERS] = process.argv.slice(2);
if (!TRAINERS) { console.error('Usage: node tools/bosses/b2w2_verify.js <csv folder> <bw2.js>'); process.exit(2); }

const page = vm.createContext({});
vm.runInContext('var GAME_DATA = {}, GYM_DATA = {};\n' + ['gamedata-gen5.js', 'gymdata-gen5.js']
  .map(f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8')).join('\n;\n'), page);

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const fails = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);
const GAMES = [['Pokémon Black 2', '21'], ['Pokémon White 2', '22']];

// ─── Wild areas, gifts, fossils, trades, statics ───
const table = name => {
  const [head, ...rows] = fs.readFileSync(path.join(CSV, name + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const byId = rows => Object.fromEntries(rows.map(r => [r.id, r]));
const pokemon = byId(table('pokemon')), areas = byId(table('location_areas')), slots = byId(table('encounter_slots'));
const methods = byId(table('encounter_methods')), conditionNames = byId(table('encounter_condition_values'));
const conditions = {};
for (const r of table('encounter_condition_value_map'))
  (conditions[r.encounter_id] ||= []).push(conditionNames[r.encounter_condition_value_id].identifier);
const names = Object.fromEntries(table('location_names').filter(r => r.local_language_id === '9').map(r => [r.location_id, r.name]));

// PokeAPI's rooms, and the two names the site writes differently
const PART_OF = { 'Guidance Chamber': 'Mistralton Cave', 'Glacier Room': 'Underground Ruins', 'Iron Room': 'Underground Ruins',
  'Rocky Mountain Room': 'Underground Ruins', 'Nature Sanctuary': 'Nature Preserve', 'Route 20': 'Route 20 (Unova)' };
const WILD = ['walk', 'dark-grass', 'grass-spots', 'cave-spots', 'bridge-spots', 'surf', 'surf-spots', 'super-rod', 'super-rod-spots', 'hidden-grotto'];
const LAND = ['walk', 'grass-spots', 'cave-spots', 'bridge-spots'];

// serebii.net only
const SWARMS = {
  'Abundant Shrine': 'Slowpoke', 'Desert Resort': 'Hippowdon', 'Dreamyard': 'Hypno', 'Reversal Mountain': 'Cacturne',
  'Route 1': "Farfetch'd", 'Route 5': 'Natu', 'Route 7': 'Furret', 'Route 8': 'Quagsire', 'Route 9': 'Swalot', 'Route 11': 'Masquerain',
  'Route 12': 'Doduo', 'Route 13': 'Swellow', 'Route 15': 'Fearow', 'Route 16': 'Pineco', 'Route 18': 'Hoppip',
};
const SWARMS_BY_VERSION = {
  'Pokémon Black 2': { 'Route 3': 'Volbeat', 'Route 6': 'Plusle', 'Route 20 (Unova)': 'Sudowoodo', 'Route 22': 'Ariados' },
  'Pokémon White 2': { 'Route 3': 'Illumise', 'Route 6': 'Minun', 'Route 20 (Unova)': 'Mr. Mime', 'Route 22': 'Ledian' },
};
// These need a key sent from the other version. PokeAPI lists them in both; serebii.net only in the one that earns the key.
const OTHER_KEY = { 'Pokémon Black 2': 'item-ice-key', 'Pokémon White 2': 'item-iron-key' };

for (const [game, version] of GAMES) {
  const wild = {}, single = [];
  for (const e of table('encounters')) {
    if (e.version_id !== version) continue;
    const area = areas[e.location_area_id], method = methods[slots[e.encounter_slot_id].encounter_method_id].identifier;
    const name = names[area.location_id], place = PART_OF[name] || name;
    const sp = key(pokemon[e.pokemon_id].identifier.replace(/-(male|incarnate|standard|red-striped|blue-striped|ordinary)$/, ''));
    const row = { place, method, sp, lo: +e.min_level, hi: +e.max_level, cond: conditions[e.id] || [] };
    if (WILD.includes(method)) (wild[place] ||= []).push(row);
    else single.push(row);
  }
  const routes = page.GAME_DATA[game].routes, seen = new Set();
  if (new Set(routes.map(r => r.name)).size !== routes.length) fail(game, 'two areas share a name');
  const listed = new Set();
  for (const r of routes) {
    const where = `${game}, ${r.name}`, [lo, hi = lo] = r.levels.split('-').map(Number), got = r.encounters.map(key);
    const one = /^(Gift|Static|Fossil|Trade) — (.+?)(?: Egg)? \((.+)\)$/.exec(r.name);
    if (one) {
      const [, kind, species, place] = one;
      if (got.join() !== key(species)) fail(where, `lists ${r.encounters}`);
      const wanted = { Gift: ['gift', 'gift-egg'], Fossil: ['gift'], Static: ['static'], Trade: ['npc-trade'] }[kind];
      const found = single.find(e => wanted.includes(e.method) && e.sp === key(species) && e.place === place && e.lo === lo);
      if (!found) fail(where, `no ${kind.toLowerCase()} at level ${r.levels} in PokeAPI`);
      else if (found.cond.includes(OTHER_KEY[game])) fail(where, 'needs the other version\'s key');
      listed.add(`${place}|${key(species)}`);
      continue;
    }
    seen.add(r.name);
    const data = wild[r.name] || [];
    if (!data.length) { fail(where, 'PokeAPI has no wild Pokémon here'); continue; }
    const swarm = SWARMS_BY_VERSION[game][r.name] || SWARMS[r.name];
    const want = new Set(data.map(e => e.sp).concat(swarm ? key(swarm) : []));
    for (const sp of want) if (!got.includes(sp)) fail(where, `missing ${sp}`);
    for (const sp of got) if (!want.has(sp)) fail(where, `${sp} is in neither source`);
    if (new Set(got).size !== got.length) fail(where, 'a species is listed twice');
    // The level range must cover what is met on foot, or by surfing where nothing is met on foot
    const on = list => data.filter(e => list.includes(e.method));
    const main = on(LAND).length ? on(LAND) : on(['surf']);
    const min = Math.min(...main.map(e => e.lo)), max = Math.max(...main.map(e => e.hi));
    if (lo > min || hi < max) fail(where, `levels ${r.levels}, but PokeAPI has ${min}-${max}`);
  }
  for (const place of Object.keys(wild)) if (!seen.has(place)) fail(game, `area missing: ${place}`);
  for (const e of single)
    if (!e.cond.includes(OTHER_KEY[game]) && !listed.has(`${e.place}|${e.sp}`)) fail(game, `${e.method} missing: ${e.sp} (${e.place})`);
}

// ─── Bosses ───
const text = fs.readFileSync(TRAINERS, 'utf8');
const sets = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)).formatted_sets;
const trainers = {};
for (const [species, named] of Object.entries(sets))
  for (const s of Object.values(named)) (trainers[s.tr_id] ||= []).push({ ...s, species });
const ORDER = ['Cheren', 'Roxie', 'Burgh', 'Elesa', 'Clay', 'Skyla', 'Drayden', 'Marlon', 'Shauntal', 'Grimsley', 'Caitlin', 'Marshal', 'Iris'];
let mons = 0;
for (const [game] of GAMES) {
  const bosses = page.GYM_DATA[game];
  if (bosses.map(b => b.name).join() !== ORDER.join()) fail(game, `bosses are ${bosses.map(b => b.name)}`);
  for (const boss of bosses) {
    for (const team of boss.teams) {
      const where = `${game}, ${boss.name} (${team.modes})`;
      // The file has no trainer for Challenge Mode's level rise, so levels must all sit the same step above it
      const ids = Object.keys(trainers).filter(id => {
        const t = trainers[id];
        if (t.length !== team.team.length) return false;
        const left = [...t], steps = new Set();
        return team.team.every(m => {
          const i = left.findIndex(s => s.species === m.species && m.moves.map(key).join() === s.moves.map(key).filter(x => x).join()
            && (!s.ability.trim() || s.ability === '-' || key(s.ability) === key(m.ability))
            && key(m.held.replace('—', '')) === key(s.item.replace(/^(None|-)$/, '')));
          if (i < 0) return false;
          steps.add(m.level - left.splice(i, 1)[0].level);
          return true;
        }) && steps.size === 1 && (team.modes.includes('challenge') ? [...steps][0] > 0 : [...steps][0] === 0);
      });
      if (!ids.length) fail(where, 'no trainer in the file has this team');
      mons += team.team.length;
    }
  }
}

if (fails.length) { console.error(`${fails.length} failed:\n  ${fails.join('\n  ')}`); process.exit(1); }
const count = g => page.GAME_DATA[g].routes;
console.log('OK:', GAMES.map(([g]) => `${g}: ${count(g).length} areas, ${count(g).reduce((n, r) => n + r.encounters.length, 0)} encounters, ` +
  `${page.GYM_DATA[g].length} bosses`).join('; ') + `; ${mons} boss Pokémon checked.`);
