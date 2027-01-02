// Checks the Red, Blue, Yellow, Gold, Silver and Crystal entries of gamedata-gen1/2.js and gymdata-gen1/2.js
// against the games' decompilations and PokeAPI.
//   node tools/bosses/gen12_verify.js <folder of PokeAPI CSVs> <folder holding pokered, pokeyellow, pokegold, pokecrystal>
// CSVs: data/v2/csv in github.com/PokeAPI/pokeapi: encounters, encounter_slots, encounter_methods, location_areas,
// locations, location_names, pokemon. Decompilations: github.com/pret (constants/, data/, engine/, maps/, scripts/).
// Everything is read as text and never run. Checked on 2 Jan with pokered 7677f26, pokeyellow 042e28a,
// pokegold ddf9f33, pokecrystal cd787f9.
// Wild areas are compared with PokeAPI; where PokeAPI and the game differ, the site follows the game and the
// difference is listed below. Gifts, statics, trades, prizes and boss teams are compared with the decompilations.
// Boss teams rest on the decompilations alone. Move types for new boss moves need tools/dex/build.js.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [CSV, PRET] = process.argv.slice(2);
if (!PRET) { console.error('Usage: node tools/bosses/gen12_verify.js <csv folder> <pret folder>'); process.exit(2); }

const PUB = path.join(__dirname, '../../public');
const page = vm.createContext({});
vm.runInContext(['gamedata.js', 'typedata.js', 'gamedata-gen1.js', 'gamedata-gen2.js', 'gymdata.js', 'gymdata-gen1.js', 'gymdata-gen2.js']
  .map(f => fs.readFileSync(path.join(PUB, f), 'utf8').replace(/^(?:const|let) /gm, 'var ')).join('\n;\n'), page);

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace('psychic_m', 'psychic').replace(/[^a-z0-9]/g, '');
const GAMES = { 'Pokémon Red': ['pokered', '_RED', '1'], 'Pokémon Blue': ['pokered', '_BLUE', '2'], 'Pokémon Yellow': ['pokeyellow', '_YELLOW', '3'],
  'Pokémon Gold': ['pokegold', '_GOLD', '4'], 'Pokémon Silver': ['pokegold', '_SILVER', '5'], 'Pokémon Crystal': ['pokecrystal', '_CRYSTAL', '6'] };
const SPECIES = new Set(Object.keys(page.POKEMON_TYPES).map(key));
const fails = [];
let checks = 0;
const check = (ok, where, what) => { checks++; if (!ok) fails.push(`${where}: ${what}`); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sorted = a => [...a].sort();

// Source of one file with comments removed and IF DEF blocks resolved for the version
function code(repo, file, ver) {
  const out = [], stack = [];
  for (const raw of fs.readFileSync(path.join(PRET, repo, file), 'utf8').split(/\r?\n/)) {
    const s = raw.split(';')[0].trim();
    let m;
    if ((m = /^IF DEF\((\w+)\)/i.exec(s))) stack.push({ on: m[1] === ver, done: m[1] === ver });
    else if (/^IF /i.test(s)) stack.push({ on: true, done: true });   // other conditions (macro arguments)
    else if ((m = /^ELIF DEF\((\w+)\)/i.exec(s))) { const t = stack[stack.length - 1]; t.on = !t.done && m[1] === ver; t.done = t.done || t.on; }
    else if (/^ELSE$/i.test(s)) { const t = stack[stack.length - 1]; t.on = !t.done; t.done = true; }
    else if (/^ENDC$/i.test(s)) stack.pop();
    else if (s && stack.every(t => t.on)) out.push(s);
  }
  return out.join('\n');
}
const all = (text, re) => [...text.matchAll(re)].map(m => m.slice(1));

// ─── Wild areas against PokeAPI ───
const csv = name => {
  const [head, ...rows] = fs.readFileSync(path.join(CSV, name + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const byId = rows => Object.fromEntries(rows.map(r => [r.id, r]));
const pokemon = byId(csv('pokemon')), areas = byId(csv('location_areas')), slots = byId(csv('encounter_slots'));
const methods = byId(csv('encounter_methods')), locations = byId(csv('locations'));
const names = Object.fromEntries(csv('location_names').filter(r => r.local_language_id === '9').map(r => [r.location_id, r.name]));
const encounters = csv('encounters');
const WILD = /^(walk|surf|old-rod|good-rod|super-rod|rock-smash|headbutt-\w+)$/;

function placeName(location, gen) {
  let n = (names[location] || locations[location].identifier).replace(/^Sea (Route)/, '$1').replace(/^(Kanto|Johto) (?=Route|Victory|Safari|Power)/, '');
  if (gen === 1) return n;
  const m = /^Route (\d+)$/.exec(n);
  if (m) return Number(m[1]) >= 29 ? n : `${n} (Kanto)`;
  return { 'Mt. Moon': 'Mt. Moon (Kanto)', 'Rock Tunnel': 'Rock Tunnel (Kanto)', 'Victory Road': 'Victory Road (Kanto)',
    'Mt. Silver Cave': 'Mt. Silver', 'Silver Cave': 'Mt. Silver', 'Bell Tower': 'Tin Tower', 'Lighthouse': 'Olivine Lighthouse' }[n] || n;
}

// In the game's tables but not in PokeAPI. Olivine City covers Olivine Port ("ocean" fish group; Serebii lists it too).
// Route 14 can be fished from (17,33) to (17,35), walking in from Route 15; Serebii lists no fishing there.
const SHORE_RODS = ['Magikarp', 'Krabby', 'Corsola', 'Staryu', 'Kingler'], PORT_RODS = ['Chinchou', 'Shellder', 'Lanturn'];
const EVERY2 = { 'Viridian City': ['Magikarp'], 'Olivine City': PORT_RODS, 'Route 14 (Kanto)': SHORE_RODS };
// The Cerulean Gym pool fishes with the "shore" group (data/maps/maps.asm, data/wild/fish.asm)
const GS_CERULEAN = { 'Cerulean City': ['Corsola', 'Kingler', 'Krabby', 'Staryu'] };
const EXTRA = {
  'Pokémon Gold': { ...EVERY2, ...GS_CERULEAN },
  'Pokémon Silver': { ...EVERY2, ...GS_CERULEAN },
  'Pokémon Crystal': { ...EVERY2, 'Ice Path': ['Zubat'], 'Route 3 (Kanto)': ['Sandshrew'], 'Route 4 (Kanto)': ['Sandshrew'],
    'Route 37': ['Ledian'], 'Route 43': ['Noctowl'] },
};
// In PokeAPI but not in the game: nothing in the wild tables, no Headbutt trees on Routes 45 and 46,
// and Crystal's Cerulean City has fish group NONE
const ABSENT = {
  'Pokémon Gold': { 'Route 8 (Kanto)': ['Rattata'], 'Route 18 (Kanto)': ['Murkrow'], 'Route 45': ['Aipom', 'Heracross', 'Spearow'], 'Route 46': ['Aipom', 'Heracross'] },
  'Pokémon Silver': { 'Route 8 (Kanto)': ['Rattata'], 'Route 18 (Kanto)': ['Murkrow'], 'Route 38': ['Rattata'], 'Route 39': ['Rattata'],
    'Route 45': ['Aipom', 'Heracross', 'Spearow'], 'Route 46': ['Aipom', 'Heracross'] },
  'Pokémon Crystal': { 'Cerulean City': ['Magikarp'], 'Mt. Silver': ['Quagsire'], 'Route 35': ['Meowth', 'Nidoran♀', 'Nidoran♂'],
    'Route 45': ['Aipom', 'Heracross', 'Spearow'], 'Route 46': ['Aipom', 'Heracross'] },
};

const ONE = /^(Gift|Static|Fossil|Trade) — (.+?)( Egg)? \((.+)\)$/;
for (const [game, [repo, ver, version]] of Object.entries(GAMES)) {
  const gen = Number(version) > 3 ? 2 : 1, api = {};
  for (const e of encounters) {
    if (e.version_id !== version || !WILD.test(methods[slots[e.encounter_slot_id].encounter_method_id].identifier)) continue;
    const name = placeName(areas[e.location_area_id].location_id, gen);
    (api[name] ||= new Set()).add(key(pokemon[e.pokemon_id].identifier.replace(/^unown-\w+/, 'unown')));
  }
  for (const [name, list] of Object.entries(EXTRA[game] || {})) list.forEach(s => (api[name] ||= new Set()).add(key(s)));
  for (const [name, list] of Object.entries(ABSENT[game] || {})) list.forEach(s => api[name]?.delete(key(s)));
  if (gen === 2) {
    // PokeAPI has no Bug-Catching Contest, and lists Rocket HQ's floor traps as statics
    const contest = all(code(repo, 'data/wild/bug_contest_mons.asm', ver), /^db\s+(\d+), (\w+),/gm).map(m => key(m[1]));
    contest.forEach(s => api['National Park'].add(s));
    api['Team Rocket HQ'] = new Set(all(code(repo, 'maps/TeamRocketBaseB1F.asm', ver), /loadwildmon (\w+),/g).map(m => key(m[0])));
  }
  const routes = page.GAME_DATA[game].routes, wild = routes.filter(r => !ONE.test(r.name));
  check(new Set(routes.map(r => r.name)).size === routes.length, game, 'a place is listed twice');
  routes.forEach(r => {
    check(new Set(r.encounters).size === r.encounters.length, game, `${r.name} lists a species twice`);
    r.encounters.forEach(s => check(SPECIES.has(key(s)), game, `${r.name}: unknown species ${s}`));
  });
  check(same(sorted(wild.map(r => r.name)), sorted(Object.keys(api).filter(n => api[n].size))), game,
    `areas differ: site only ${wild.map(r => r.name).filter(n => !api[n])}; source only ${Object.keys(api).filter(n => !wild.some(r => r.name === n))}`);
  for (const r of wild) {
    if (!api[r.name]) continue;
    const site = new Set(r.encounters.map(key));
    const extra = [...site].filter(s => !api[r.name].has(s)), missing = [...api[r.name]].filter(s => !site.has(s));
    check(!extra.length && !missing.length, game, `${r.name}: site only [${extra}], source only [${missing}]`);
  }

  // ─── Gifts, statics, fossils and trades against the decompilation ───
  const got = {};   // species key → set of levels the game gives it at, outside the wild tables
  const give = (s, l) => (got[key(s)] ||= new Set()).add(String(l));
  const trades = new Set();
  if (gen === 1) {
    for (const f of fs.readdirSync(path.join(PRET, repo, 'scripts'))) {
      const text = code(repo, 'scripts/' + f, ver);
      if (text.includes('GivePokemon')) all(text, /lb bc, ([A-Z_]+), (\d+)\s*\n\s*call GivePokemon/g).forEach(([s, l]) => give(s, l));
    }
    const dojo = code(repo, 'scripts/FightingDojo.asm', ver).match(/ld c, (\d+)\s*\n\s*call GivePokemon/)[1];
    ['HITMONLEE', 'HITMONCHAN'].forEach(s => give(s, dojo));
    const lab = code(repo, 'scripts/CinnabarLabFossilRoom.asm', ver).match(/ld c, (\d+)\s*\n\s*call GivePokemon/)[1];
    ['OMANYTE', 'KABUTO', 'AERODACTYL'].forEach(s => give(s, lab));
    const oak = code(repo, 'scripts/OaksLab.asm', ver).match(/ld a, (\d+)\s*\n\s*ld \[wCurEnemyLevel\]/)[1];
    (repo === 'pokeyellow' ? ['PIKACHU'] : ['BULBASAUR', 'CHARMANDER', 'SQUIRTLE']).forEach(s => give(s, oak));
    const prizes = code(repo, 'data/events/prizes.asm', ver), sold = all(prizes, /^db ([A-Z_]+)$/gm).map(m => m[0]).filter(s => !s.startsWith('TM_'));
    all(code(repo, 'data/events/prize_mon_levels.asm', ver), /^db (\w+),\s*(\d+)/gm).forEach(([s, l]) => { if (sold.includes(s)) give(s, l); });
    for (const f of fs.readdirSync(path.join(PRET, repo, 'data/maps/objects')))
      all(code(repo, 'data/maps/objects/' + f, ver), /^object_event .*TEXT_\w+, ([A-Z]+), (\d+)$/gm).forEach(([s, l]) => { if (!s.startsWith('OPP')) give(s, l); });
    give('SNORLAX', code(repo, 'scripts/Route12.asm', ver).match(/ld a, SNORLAX[\s\S]*?ld a, (\d+)\s*\n\s*ld \[wCurEnemyLevel\]/)[1]);
    const table = all(code(repo, 'data/events/trades.asm', ver), /^npctrade \w+,\s*(\w+),/gm).map(m => m[0]);
    const ids = [...code(repo, 'constants/script_constants.asm', ver).matchAll(/const (TRADE_FOR_\w+)/g)].map(m => m[1]);
    for (const f of fs.readdirSync(path.join(PRET, repo, 'scripts')))
      all(code(repo, 'scripts/' + f, ver), /(?:ld a, (TRADE_FOR_\w+)|xor a)\s*\n\s*ld \[wWhichTrade\]/g)
        .forEach(([id]) => trades.add(key(table[id ? ids.indexOf(id) : 0])));
  } else {
    const used = new Set();
    for (const f of fs.readdirSync(path.join(PRET, repo, 'maps')).filter(f => f.endsWith('.asm'))) {
      const text = code(repo, 'maps/' + f, ver);
      if (f !== 'Route29.asm' && !/^Unused/m.test(text)) all(text, /^(?:loadwildmon|givepoke) (\w+), (\d+)/gm).forEach(([s, l]) => give(s, l));
      if (/^Unused/m.test(text)) all(text.replace(/^Unused[\s\S]*?^end$/gm, ''), /^(?:loadwildmon|givepoke) (\w+), (\d+)/gm).forEach(([s, l]) => give(s, l));
      all(text, /^trade (NPC_TRADE_\w+)/gm).forEach(([id]) => used.add(id));
    }
    give('TOGEPI', code(repo, 'constants/battle_constants.asm', ver).match(/EGG_LEVEL EQU (\d+)/)[1]);
    give('SHUCKLE', code(repo, 'engine/events/shuckle.asm', ver).match(/ld a, (\d+)\s*\n\s*ld \[wCurPartyLevel\]/)[1]);
    const roam = code(repo, 'engine/overworld/wildmons.asm', ver).match(/^InitRoamMons:[\s\S]*?^ret$/m)[0];
    const level = roam.match(/ld a, (\d+)/)[1];
    all(roam, /ld a, (RAIKOU|ENTEI|SUICUNE)\b/g).forEach(([s]) => give(s, level));
    if (repo === 'pokecrystal') {
      const eggs = all(code(repo, 'data/events/odd_eggs.asm', ver), /^db (\w+)\ndb NO_ITEM\n[\s\S]*?^db 0, 0, 0\ndb (\d+)$/gm);
      check(eggs.length === 14, game, `read ${eggs.length} Odd Eggs, expected 14`);
      eggs.forEach(([s, l]) => give(s, l));
    }
    // Gold and Silver share the map scripts and pick a branch with checkver
    if (repo === 'pokegold') {
      const pick = (file, label) => code(repo, 'maps/' + file, ver).split(new RegExp(`^${label}`, 'm'));
      const [gold, silver] = pick('TinTowerRoof.asm', '\\.Silver:'), [gl, sl] = pick('WhirlIslandLugiaChamber.asm', '\\.Silver:');
      const mine = ver === '_GOLD' ? [gold, gl] : [silver, sl];
      delete got.hooh; delete got.lugia;
      give('HO_OH', mine[0].match(/loadwildmon HO_OH, (\d+)/)[1]);
      give('LUGIA', mine[1].match(/loadwildmon LUGIA, (\d+)/)[1]);
      const [, sil] = pick('GoldenrodGameCorner.asm', '\\.Silver_Loop:\\n');
      delete got[ver === '_GOLD' ? 'sandshrew' : 'ekans'];
      if (ver === '_SILVER') check(sil.includes('givepoke SANDSHREW'), game, 'Silver prize branch not found');
    }
    const table = all(code(repo, 'data/events/npc_trades.asm', ver), /^npctrade \w+,\s*\w+,\s*(\w+),/gm).map(m => m[0]);
    const ids = [...code(repo, 'constants/npc_trade_constants.asm', ver).matchAll(/const (NPC_TRADE_\w+)/g)].map(m => m[1]);
    used.forEach(id => trades.add(key(table[ids.indexOf(id)])));
  }
  const ones = routes.filter(r => ONE.test(r.name));
  for (const r of ones) {
    const [, kind, what] = ONE.exec(r.name);
    if (kind === 'Trade') {
      check(trades.has(key(r.encounters[0])) && !r.levels, game, `${r.name}: not a trade of this game, or has a level`);
    } else {
      r.encounters.forEach(s => check(got[key(s)]?.has(r.levels), game, `${r.name}: ${s} at ${r.levels}, game has ${[...got[key(s)] || []]}`));
    }
  }
  trades.forEach(s => check(ones.some(r => r.name.startsWith('Trade — ') && key(r.encounters[0]) === s), game, `trade for ${s} is missing`));
  const listed = new Set(ones.filter(r => !r.name.startsWith('Trade — ')).flatMap(r => r.encounters.map(key)));
  // Wild traps and the Kenya/Dratini prize names are covered above
  Object.keys(got).filter(s => !listed.has(s) && !(gen === 2 && ['voltorb', 'geodude', 'koffing', 'rattata'].includes(s)))
    .forEach(s => check(false, game, `the game gives ${s} but no gift or static lists it`));
}

// ─── Boss teams ───
const LEADERS1 = { Brock: ['Brock', 'BROCK', 1], Misty: ['Misty', 'MISTY', 2], 'Lt. Surge': ['LtSurge', 'LT_SURGE', 3], Erika: ['Erika', 'ERIKA', 4],
  Koga: ['Koga', 'KOGA', 5], Sabrina: ['Sabrina', 'SABRINA', 6], Blaine: ['Blaine', 'BLAINE', 7], Giovanni: ['Giovanni', 'GIOVANNI', 8],
  Lorelei: ['Lorelei', 'LORELEI'], Bruno: ['Bruno', 'BRUNO'], Agatha: ['Agatha', 'AGATHA'], Lance: ['Lance', 'LANCE'], Blue: ['Rival3', 'RIVAL3'] };

function learnsets(repo, ver) {
  const out = {};
  if (repo.match(/red|yellow/)) {
    const moves = code(repo, 'data/pokemon/evos_moves.asm', ver);
    for (const f of fs.readdirSync(path.join(PRET, repo, 'data/pokemon/base_stats'))) {
      const text = code(repo, 'data/pokemon/base_stats/' + f, ver), dex = text.match(/db DEX_(\w+)/)[1];
      const start = text.match(/db (\w+), (\w+), (\w+), (\w+)\s*\ndb GROWTH/).slice(1).filter(m => m !== 'NO_MOVE');
      const label = new RegExp(`^${dex.replace(/_/g, '')}EvosMoves:\\n([\\s\\S]*?)(?=^\\w+EvosMoves:|(?![\\s\\S]))`, 'im').exec(moves)[1];
      out[key(dex)] = { start, list: all(label.split(/^db 0$/m)[1], /^db (\d+), (\w+)$/gm) };
    }
  }
  return out;
}

const parties1 = repo => Object.fromEntries(all(code(repo, 'data/trainers/parties.asm', ''), /^(\w+)Data:\n((?:db .*\n?)+)/gm).map(([name, body]) =>
  [name, all(body, /^db \$FF, (.*), 0$/gm).map(([list]) => { const p = list.split(', '); return Array.from({ length: p.length / 2 }, (_, i) => [Number(p[i * 2]), p[i * 2 + 1]]); })]));

function team1(repo, ver, name, which) {
  const [label, cls, no] = LEADERS1[name], L = learnsets(repo, ver), parties = parties1(repo)[label];
  const idx = name === 'Giovanni' ? parties.length - 1 : which;
  const mons = parties[idx].map(([level, species]) => {
    const { start, list } = L[key(species)], moves = [...start];
    for (const [l, m] of list) if (Number(l) <= level && !moves.includes(m)) { moves.push(m); if (moves.length > 4) moves.shift(); }
    return { species: key(species), level, moves };
  });
  if (repo === 'pokered') {
    const special = code(repo, 'data/trainers/special_moves.asm', ver).split('TeamMoves:');
    const lone = all(special[0], /^db (\d+), (\w+)$/gm), team = Object.fromEntries(all(special[1], /^db (\w+),\s*(\w+)$/gm));
    if (no) mons[Number(lone[no - 1][0])].moves[2] = lone[no - 1][1];
    else if (team[cls]) mons[4].moves[2] = team[cls];
    else if (cls === 'RIVAL3') { mons[0].moves[2] = 'SKY_ATTACK'; mons[5].moves[2] = { blastoise: 'BLIZZARD', venusaur: 'MEGA_DRAIN', charizard: 'FIRE_BLAST' }[mons[5].species]; }
  } else {
    const id = name === 'Giovanni' ? 3 : which + 1;
    const block = new RegExp(`^db ${cls}, ${id}\\n([\\s\\S]*?)^db 0$`, 'm').exec(code(repo, 'data/trainers/special_moves.asm', ver));
    all(block ? block[1] : '', /^db (\d+), (\d+), (\w+)$/gm).forEach(([p, s, m]) => { mons[p - 1].moves[s - 1] = m; });
  }
  return mons.map(m => ({ ...m, moves: m.moves.filter(Boolean).map(key) }));
}

function team2(repo, ver, name) {
  const group = { 'Lt. Surge': 'LtSurge', Lance: 'Champion' }[name] || name;
  const body = new RegExp(`^${group}Group:\\n([\\s\\S]*?)^db -1`, 'm').exec(code(repo, 'data/trainers/parties.asm', ver))[1];
  check(body.includes('TRAINERTYPE_MOVES'), name, 'trainer type is not "moves only"');
  return all(body, /^db\s+(\d+), (\w+),\s*(.*)$/gm).map(([level, species, moves]) =>
    ({ species: key(species), level: Number(level), moves: moves.split(/,\s*/).filter(m => m !== 'NO_MOVE').map(key) }));
}

// Names and titles saved runs are matched on
const KANTO_FIGHTS = ['Brock|Gym Leader 1', 'Misty|Gym Leader 2', 'Lt. Surge|Gym Leader 3', 'Erika|Gym Leader 4', 'Koga|Gym Leader 5', 'Sabrina|Gym Leader 6',
  'Blaine|Gym Leader 7', 'Giovanni|Gym Leader 8', 'Lorelei|Elite Four 1', 'Bruno|Elite Four 2', 'Agatha|Elite Four 3', 'Lance|Elite Four 4', 'Blue|Champion'];
const JOHTO_FIGHTS = ['Falkner|Gym Leader 1', 'Bugsy|Gym Leader 2', 'Whitney|Gym Leader 3', 'Morty|Gym Leader 4', 'Chuck|Gym Leader 5', 'Jasmine|Gym Leader 6',
  'Pryce|Gym Leader 7', 'Clair|Gym Leader 8', 'Will|Elite Four 1', 'Koga|Elite Four 2', 'Bruno|Elite Four 3', 'Karen|Elite Four 4', 'Lance|Champion',
  'Brock|Gym Leader 9', 'Misty|Gym Leader 10', 'Lt. Surge|Gym Leader 11', 'Erika|Gym Leader 12', 'Janine|Gym Leader 13', 'Sabrina|Gym Leader 14',
  'Blaine|Gym Leader 15', 'Blue|Gym Leader 16', 'Red|Final battle'];

for (const [game, [repo, ver, version]] of Object.entries(GAMES)) {
  const gen1 = Number(version) <= 3, bosses = page.GYM_DATA[game];
  check(same(bosses.map(b => `${b.name}|${b.title}`), gen1 ? KANTO_FIGHTS : JOHTO_FIGHTS), game, 'boss names, titles or order changed');
  for (const b of bosses) {
    const where = `${game} ${b.name}`;
    if (/^(Elite Four|Champion)/.test(b.title)) check(b.location.startsWith('Pokémon League'), where, 'League location');
    // Red's champion teams are picked by the player's starter: the rival's last Pokémon names it
    const LAST = { Bulbasaur: 'charizard', Charmander: 'blastoise', Squirtle: 'venusaur' };
    b.teams.forEach((t, i) => {
      let want;
      if (!gen1) want = team2(repo, ver, b.name);
      else if (b.name !== 'Blue') want = team1(repo, ver, b.name, 0);
      else {
        const which = repo === 'pokeyellow' ? ['Rival has Jolteon', 'Rival has Flareon', 'Rival has Vaporeon'].indexOf(t.label)
          : parties1(repo).Rival3.findIndex(p => key(p[5][1]) === LAST[t.starter]);
        check(which >= 0, where, 'champion team has no condition');
        want = team1(repo, ver, b.name, which);
      }
      const have = t.team.map(m => ({ species: key(m.species), level: m.level, moves: m.moves.map(key) }));
      check(same(have, want), where, `team ${i + 1} differs:\n    site ${JSON.stringify(have)}\n    game ${JSON.stringify(want)}`);
      t.team.forEach(m => check(!('ability' in m) && !('held' in m) && SPECIES.has(key(m.species)), where, `${m.species}: ability, item or unknown species`));
    });
  }
}
vm.runInContext(fs.readFileSync(path.join(PUB, 'gymdata-gen3.js'), 'utf8'), page);
const gen1Text = fs.readFileSync(path.join(PUB, 'gymdata-gen1.js'), 'utf8');
check(!/GYM_DATA\["Pokémon (FireRed|LeafGreen)"\]|^"Pokémon (FireRed|LeafGreen)"/m.test(gen1Text), 'gymdata-gen1.js', 'still has FireRed or LeafGreen');
for (const g of ['Pokémon FireRed', 'Pokémon LeafGreen']) check(page.GYM_DATA[g]?.length >= 13, g, 'not provided by gymdata-gen3.js');

console.log(`${checks} checks, ${fails.length} failures`);
if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
