// Checks the Pokémon Black / White entries of gamedata-gen5.js and gymdata-gen5.js against data read from the games.
//   node tools/bosses/bw_verify.js <folder of PokeAPI CSVs> <bw.js>
// CSVs: data/v2/csv in github.com/PokeAPI/pokeapi: encounters, encounter_slots, encounter_methods, location_areas,
// locations, location_names, pokemon. bw.js: backups/bw.js in github.com/hzla/Dynamic-Calc-decomps (branch decomp).
// Both are read as text and never run. What PokeAPI or bw.js cannot settle was taken from serebii.net
// (pokearth/unova and blackwhite) and is listed below, so that every exception is in one place.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [CSV, TRAINERS] = process.argv.slice(2);
if (!TRAINERS) { console.error('Usage: node tools/bosses/bw_verify.js <csv folder> <bw.js>'); process.exit(2); }

const page = vm.createContext({});
vm.runInContext('var GAME_DATA = {}, GYM_DATA = {};\n' + ['gamedata-gen5.js', 'gymdata-gen5.js']
  .map(f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8')).join('\n;\n'), page);

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const fails = [], notes = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);
const GAMES = [['Pokémon Black', '17'], ['Pokémon White', '18']];

// ─── Wild areas, gifts, statics, trades ───
// No column here holds a quoted comma except names we do not read
const table = name => {
  const [head, ...rows] = fs.readFileSync(path.join(CSV, name + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const byId = rows => Object.fromEntries(rows.map(r => [r.id, r]));
const pokemon = byId(table('pokemon')), areas = byId(table('location_areas')), slots = byId(table('encounter_slots'));
const methods = byId(table('encounter_methods'));
const names = Object.fromEntries(table('location_names').filter(r => r.local_language_id === '9').map(r => [r.location_id, r.name]));
const PART_OF = { 'Guidance Chamber': 'Mistralton Cave', 'Trial Chamber': 'Victory Road' };
const WILD = ['walk', 'dark-grass', 'grass-spots', 'cave-spots', 'bridge-spots', 'surf', 'surf-spots', 'super-rod', 'super-rod-spots'];
const LAND = ['walk', 'grass-spots', 'cave-spots', 'bridge-spots'];

// serebii.net only: PokeAPI has no swarms and no White Forest, and lacks the Darmanitan statue
const SWARMS = {
  'Route 1': "Farfetch'd", 'Route 2': 'Wynaut', 'Route 4': 'Hippopotas', 'Route 5': 'Smeargle', 'Route 7': 'Sentret',
  'Route 8': 'Croagunk', 'Route 10': 'Tyrogue', 'Route 12': 'Doduo', 'Route 13': 'Shuppet', 'Route 14': 'Yanma',
  'Route 15': 'Mankey', 'Route 16': 'Pineco', 'Route 18': 'Exeggcute',
};
const SWARMS_BY_VERSION = {
  'Pokémon Black': { 'Route 3': 'Volbeat', 'Route 6': 'Plusle', 'Route 9': 'Houndour', 'Route 11': 'Shroomish' },
  'Pokémon White': { 'Route 3': 'Illumise', 'Route 6': 'Minun', 'Route 9': 'Poochyena', 'Route 11': 'Paras' },
};
const SEREBII_AREAS = { 'Pokémon White': ['White Forest'] };
const SEREBII_STATICS = ['Static — Darmanitan (Desert Resort)'];

for (const [game, version] of GAMES) {
  const wild = {}, single = [];
  for (const e of table('encounters')) {
    if (e.version_id !== version) continue;
    const area = areas[e.location_area_id], method = methods[slots[e.encounter_slot_id].encounter_method_id].identifier;
    const place = names[area.location_id];
    const sp = key(pokemon[e.pokemon_id].identifier.replace(/-(male|incarnate|standard|red-striped|blue-striped)$/, ''));
    const row = { place, method, sp, lo: +e.min_level, hi: +e.max_level };
    if (WILD.includes(method)) (wild[PART_OF[place] || place] ||= []).push(row);
    else single.push(row);
  }
  const routes = page.GAME_DATA[game].routes, seen = new Set();
  if (new Set(routes.map(r => r.name)).size !== routes.length) fail(game, 'two areas share a name');
  for (const r of routes) {
    const where = `${game}, ${r.name}`, [lo, hi = lo] = r.levels.split('-').map(Number), got = r.encounters.map(key);
    const one = /^(Gift|Static|Fossil|Trade) — (.+?)(?: Egg)? \((.+)\)$/.exec(r.name);
    if (one) {
      const [, kind, species, place] = one;
      if (got.join() !== key(species)) fail(where, `lists ${r.encounters}`);
      if (SEREBII_STATICS.includes(r.name) || place === 'Roaming Unova' && lo === 40) continue;
      const wanted = { Gift: ['gift', 'gift-egg'], Fossil: ['gift'], Static: ['static'], Trade: ['npc-trade'] }[kind];
      const found = single.find(e => wanted.includes(e.method) && e.sp === key(species) && e.place === place && e.lo === lo);
      if (!found) fail(where, `no ${kind.toLowerCase()} at level ${r.levels} in PokeAPI`);
      continue;
    }
    seen.add(r.name);
    const data = wild[r.name] || [];
    if (!data.length) {
      if (!(SEREBII_AREAS[game] || []).includes(r.name)) fail(where, 'PokeAPI has no wild Pokémon here');
      continue;
    }
    const swarm = (SWARMS_BY_VERSION[game] || {})[r.name] || SWARMS[r.name];
    const want = new Set(data.map(e => e.sp).concat(swarm ? key(swarm) : []));
    for (const sp of want) if (!got.includes(sp)) fail(where, `missing ${sp}`);
    for (const sp of got) if (!want.has(sp)) fail(where, `${sp} is in neither source`);
    // The level range must cover what is met on foot, or by surfing where nothing is met on foot
    const on = list => data.filter(e => list.includes(e.method));
    const main = on(LAND).length ? on(LAND) : on(['surf']);
    const min = Math.min(...main.map(e => e.lo)), max = Math.max(...main.map(e => e.hi));
    if (lo > min || hi < max) fail(where, `levels ${r.levels}, but PokeAPI has ${min}-${max}`);
  }
  for (const place of Object.keys(wild)) if (!seen.has(place)) fail(game, `area missing: ${place}`);
  for (const e of single) {
    const listed = routes.some(r => / — /.test(r.name) && r.encounters.map(key).includes(e.sp));
    if (!listed) fail(game, `${e.method} missing: ${e.sp} (${e.place})`);
  }
  const starters = { Snivy: 'Panpour', Tepig: 'Pansage', Oshawott: 'Pansear' };
  for (const monkey of Object.values(starters))
    if (!routes.some(r => r.name === `Gift — ${monkey} (Dreamyard)`)) fail(game, `no Dreamyard gift of ${monkey}`);
}

// ─── Bosses ───
const text = fs.readFileSync(TRAINERS, 'utf8');
const sets = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)).formatted_sets;
const trainers = {};
for (const [species, named] of Object.entries(sets))
  for (const s of Object.values(named)) (trainers[s.tr_id] ||= []).push({ ...s, species });
// The trainer number in the game's own list
const ID = { Chili: 11, Cilan: 12, Cress: 13, Lenora: 21, Burgh: 22, Elesa: 23, Clay: 24, Skyla: 25, Brycen: 131, Iris: 132,
  Drayden: 133, Shauntal: 228, Marshal: 229, Grimsley: 230, Caitlin: 231, Ghetsis: 232, Alder: 407,
  'N (Black)': 587, 'N (White)': 586 };
const STRIATON = { Snivy: 'Chili', Tepig: 'Cress', Oshawott: 'Cilan' };

// bw.js and serebii.net differ on these abilities. The site keeps what it had, or leaves the ability out.
const ABILITY_DISPUTED = new Set(['Chili Lillipup', 'Cilan Lillipup', 'Cress Lillipup', 'Burgh Whirlipede', 'Burgh Dwebble',
  'Clay Krokorok', 'Clay Palpitoad', 'Clay Excadrill', 'Skyla Swoobat', 'Skyla Swanna', 'Drayden Haxorus', 'Alder Accelgor',
  'Alder Escavalier', 'N (Black) Klinklang', 'N (White) Klinklang', 'Ghetsis Seismitoad', 'Ghetsis Bisharp']);

for (const [game] of GAMES) {
  const checked = new Set();
  for (const boss of page.GYM_DATA[game]) {
    for (const team of boss.teams) {
      const who = team.starter ? STRIATON[team.starter] : boss.name === 'N' ? `N (${game.split(' ')[1]})` : boss.name;
      const where = `${game}, ${who}`, left = [...(trainers[ID[who]] || [])];
      checked.add(who);
      if (left.length !== team.team.length) fail(where, `${team.team.length} Pokémon, the game has ${left.length}`);
      for (const m of team.team) {
        const i = left.findIndex(s => s.species === m.species);
        if (i < 0) { fail(where, `${m.species} is not in the game's team`); continue; }
        const [s] = left.splice(i, 1), at = `${where} ${m.species}`;
        if (s.level !== m.level) fail(at, `level ${m.level}, game ${s.level}`);
        const moves = s.moves.filter(x => x.replace(/-/g, ''));
        const extra = team.starter ? m.moves.filter(x => !moves.includes(x)) : [];
        // Striaton: bw.js has two moves a Pokémon, serebii.net four. The site has all four.
        if (extra.length) notes.push(`${at}: ${extra.join(', ')} from serebii.net only`);
        if (moves.some(x => !m.moves.map(key).includes(key(x))) || (!team.starter && moves.length !== m.moves.length))
          fail(at, `moves ${m.moves}, game ${moves}`);
        const theirs = s.ability && s.ability !== '-' ? s.ability : '';
        if (ABILITY_DISPUTED.has(`${who} ${m.species}`)) notes.push(`${at}: serebii.net and bw.js differ on the ability; site ${m.ability || "left out"}, bw.js ${theirs}`);
        else if (!theirs) notes.push(`${at}: ability ${m.ability} from serebii.net only`);
        else if (key(theirs) !== key(m.ability || '')) fail(at, `ability ${m.ability}, game ${theirs}`);
        if (m.held !== '—' || (s.item && !['-', 'None'].includes(s.item))) fail(at, `item ${m.held}, game ${s.item}`);
      }
    }
  }
  const other = game === 'Pokémon Black' ? ['Iris', 'N (White)'] : ['Drayden', 'N (Black)'];
  for (const who of Object.keys(ID)) if (!checked.has(who) && !other.includes(who)) fail(game, `no team for ${who}`);
}

if (process.argv.includes('--notes')) console.log(notes.join('\n'));
if (fails.length) { console.error(`${fails.length} failed:\n  ${fails.join('\n  ')}`); process.exit(1); }
const count = g => page.GAME_DATA[g].routes;
console.log('OK:', GAMES.map(([g]) => `${g}: ${count(g).length} areas, ${count(g).reduce((n, r) => n + r.encounters.length, 0)} encounters, ` +
  `${page.GYM_DATA[g].length} bosses, ${page.GYM_DATA[g].reduce((n, b) => n + b.teams.reduce((k, t) => k + t.team.length, 0), 0)} boss Pokémon`).join('; ') +
  `. ${notes.length} points rest on one source (--notes lists them).`);
