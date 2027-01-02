// Checks the Ruby, Sapphire, Emerald, FireRed and LeafGreen entries of gamedata-gen3.js and gymdata-gen3.js
// against the games' decompilations and PokeAPI.
//   node tools/bosses/gen3_verify.js <folder of PokeAPI CSVs> <folder holding pokeruby, pokeemerald, pokefirered>
// CSVs: data/v2/csv in github.com/PokeAPI/pokeapi: encounters, encounter_slots, encounter_methods, location_areas,
// locations, location_names, pokemon. Decompilations: github.com/pret (src/, data/, include/). Everything is read
// as text and never run. Checked on 2 Jan with pokeruby 5784633, pokeemerald d2e25d2, pokefirered ce6406d.
// Boss species and levels, and Ruby/Sapphire/Emerald moves and held items, were also compared once with
// serebii.net. serebii.net does not give FireRed/LeafGreen moves or items, so those rest on the decompilation,
// as do all abilities. Moves fail here until tools/dex/build.js has been run after a change to a boss team.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [CSV, PRET] = process.argv.slice(2);
if (!PRET) { console.error('Usage: node tools/bosses/gen3_verify.js <csv folder> <pret folder>'); process.exit(2); }

const PUB = path.join(__dirname, '../../public');
const pub = f => fs.readFileSync(path.join(PUB, f), 'utf8');
const page = vm.createContext({});
vm.runInContext(['gamedata.js', 'typedata.js', 'dexdata.js', 'gamedata-gen3.js', 'gymdata.js', 'gymdata-gen1.js', 'gymdata-gen3.js']
  .map(f => pub(f).replace(/^(?:const|let) /gm, 'var ')).join('\n;\n'), page);
const save = pub('savedata.js').match(/const SAVE_PLACES3 = (\{.*?\});/s)[1];
const PLACES = JSON.parse(save);
const savefile = pub('savefile.js'), runtools = pub('runtools.js');
vm.runInContext([runtools.match(/^const familyOf .*$/m)[0], savefile.match(/^const ROUTE_STARTERS .*$/m)[0],
  savefile.match(/^const ROOM_OF = \{[\s\S]*?\};/m)[0], savefile.match(/^function placeInRun\([\s\S]*?\n\}/m)[0]]
  .join('\n').replace(/^const /gm, 'var '), page);

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const fails = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);
const SPECIES = Object.fromEntries(Object.keys(page.POKEMON_TYPES).map(s => [key(s), s]));
const sp = c => key(c.replace('SPECIES_', ''));
const GAMES = { 'Pokémon Ruby': ['pokeruby', 'Ruby', '7'], 'Pokémon Sapphire': ['pokeruby', 'Sapphire', '8'],
  'Pokémon Emerald': ['pokeemerald', 'Emerald', '9'], 'Pokémon FireRed': ['pokefirered', 'FireRed', '10'],
  'Pokémon LeafGreen': ['pokefirered', 'LeafGreen', '11'] };

const cache = {};
const read = p => cache[p] ??= fs.readFileSync(path.join(PRET, p), 'utf8').replace(/\r/g, '');
const has = p => fs.existsSync(path.join(PRET, p));
const code = p => read(p).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '')
  .replace(/#if(?:def)? ENGLISH\n([\s\S]*?)(?:#el(?:if|se)[\s\S]*?)?#endif/g, '$1');

// Map folder, map constant and the place name the save would give, per repository
const MAPS = {};
function maps(repo) {
  if (MAPS[repo]) return MAPS[repo];
  const order = JSON.parse(read(`${repo}/src/data/region_map/region_map_sections.json`)).map_sections.map(s => s.id);
  const out = { byId: {}, byDir: {}, json: {} };
  for (const dir of fs.readdirSync(path.join(PRET, repo, 'data/maps'))) {
    if (!has(`${repo}/data/maps/${dir}/map.json`)) continue;
    const text = read(`${repo}/data/maps/${dir}/map.json`), m = JSON.parse(text);
    const sec = m.region_map_section.replace('METEOR_FALLS2', 'METEOR_FALLS');
    out.byId[m.id] = out.byDir[dir] = PLACES[order.indexOf(sec)] || sec;
    out.json[dir] = text;
  }
  return MAPS[repo] = out;
}

// ─── Wild areas ───
const csv = name => {
  const [head, ...rows] = fs.readFileSync(path.join(CSV, name + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const byId = rows => Object.fromEntries(rows.map(r => [r.id, r]));
const pokemon = byId(csv('pokemon')), areas = byId(csv('location_areas')), slots = byId(csv('encounter_slots'));
const methods = byId(csv('encounter_methods')), locations = byId(csv('locations'));
const names = Object.fromEntries(csv('location_names').filter(r => r.local_language_id === '9').map(r => [r.location_id, r.name]));
const encounters = csv('encounters');
const RENAMED = { 'Kanto Power Plant': 'Power Plant', 'Sea Route 19': 'Route 19', 'Sea Route 20': 'Route 20', 'Sea Route 21': 'Route 21',
  'Trainer Tower': 'Trainer Tower (exterior)', 'Viapos Chamber': 'Viapois Chamber' };
const WILD = ['walk', 'surf', 'old-rod', 'good-rod', 'super-rod', 'rock-smash', 'seaweed', 'feebas-tile-fishing'];
// The names the site already used for these Sevii places: savefile.js matches both halves
const placeOf = area => (/^(?:One|Two|Three|Four|Five|Six|Seven) Island \((.+)\)$/.exec(area) || [, area])[1];
const ONE = /^(Gift|Static|Fossil|Trade) — (.+?)( Egg)? \((.+)\)$/;

function outbreaks(repo) {
  const text = code(`${repo}/src/tv.c`);
  const list = text.match(/(?:gPokeOutbreakSpeciesList\[5\]|sPokeOutbreakSpeciesList\[\]) =\s*\{([\s\S]*?)\n\};/)[1];
  return [...list.matchAll(/\.species = (SPECIES_\w+),[\s\S]*?\.location = (?:MAPSEC_ROUTE_(\d+)|MAP_NUM\(MAP_ROUTE(\d+)\))/g)]
    .map(m => [`Route ${m[2] || m[3]}`, sp(m[1])]);
}

for (const [game, [repo, version, vid]] of Object.entries(GAMES)) {
  const routes = page.GAME_DATA[game].routes, m = maps(repo);
  if (new Set(routes.map(r => r.name)).size !== routes.length) fail(game, 'two areas share a name');
  for (const r of routes) for (const s of r.encounters) if (!(s in page.POKEMON_TYPES)) fail(`${game}, ${r.name}`, `unknown species ${s}`);

  // The decompilation's own tables
  const want = {};
  const add = (place, s) => (want[place] ||= new Set()).add(s);
  let altering = false;
  for (const e of JSON.parse(read(`${repo}/src/data/wild_encounters.json`)).wild_encounter_groups[0].encounters) {
    if (version !== 'Emerald' && !e.base_label.endsWith('_' + version)) continue;
    if (/AlteringCave/.test(e.base_label)) { if (altering) continue; altering = true; }    // the other eight need events
    for (const kind of ['land_mons', 'water_mons', 'rock_smash_mons', 'fishing_mons'])
      for (const mon of e[kind]?.mons || []) add(m.byId[e.map], sp(mon.species));
  }
  if (repo !== 'pokefirered') {
    if (!/SPECIES_FEEBAS/.test(read(`${repo}/src/wild_encounter.c`))) fail(game, 'no Feebas in wild_encounter.c');
    add('Route 119', 'feebas');
    for (const [place, s] of outbreaks(repo)) add(place, s);
  }

  // PokeAPI
  const api = {};
  for (const e of encounters) {
    if (e.version_id !== vid) continue;
    const area = areas[e.location_area_id], method = methods[slots[e.encounter_slot_id].encounter_method_id].identifier;
    if (!WILD.includes(method)) continue;
    let place = names[area.location_id] || locations[area.location_id].identifier;
    place = place === 'mirage-island' ? 'Route 130' : RENAMED[place] || place;
    // PokeAPI keeps what is found by diving under the route itself
    if (method === 'seaweed') place = `Underwater (${place})`;
    (api[place] ||= []).push({ method, s: key(pokemon[e.pokemon_id].identifier.replace(/-normal$/, '')), lo: +e.min_level, hi: +e.max_level });
  }

  const seen = new Set();
  for (const r of routes) {
    if (ONE.test(r.name)) continue;
    const where = `${game}, ${r.name}`, place = placeOf(r.name), got = r.encounters.map(key);
    seen.add(place);
    if (!want[place]) { fail(where, 'no wild Pokémon here in the decompilation'); continue; }
    for (const s of want[place]) if (!got.includes(s)) fail(where, `missing ${s}`);
    for (const s of got) if (!want[place].has(s)) fail(where, `${s} is not found here`);

    // Second source. PokeAPI has no mass outbreaks, and lists every Altering Cave table.
    const other = new Set((api[place] || []).map(e => e.s));
    const extra = new Set(outbreaksFor(repo, place));
    for (const s of got) if (!other.has(s) && !extra.has(s)) fail(where, `${s} is not in PokeAPI`);
    if (place !== 'Altering Cave') for (const s of other) if (!got.includes(s)) fail(where, `PokeAPI also has ${s}`);

    const [lo, hi = lo] = (r.levels || '').split('-').map(Number);
    const on = method => (api[place] || []).filter(e => e.method === method && (place !== 'Altering Cave' || got.includes(e.s)));
    // Grass on Route 130 is there only when Mirage Island is, so the surfing range is shown
    const main = place !== 'Route 130' && on('walk').length ? on('walk') : on('surf').length ? on('surf') : on('seaweed');
    if (main.length) {
      const min = Math.min(...main.map(e => e.lo)), max = Math.max(...main.map(e => e.hi));
      if (lo !== min || hi !== max) fail(where, `levels ${r.levels}, but PokeAPI has ${min}-${max}`);
    }
  }
  for (const place of Object.keys(want)) if (!seen.has(place)) fail(game, `area missing: ${place}`);

  // What the save import does with a Pokémon met in each place
  for (const r of routes) {
    if (ONE.test(r.name)) continue;
    for (const s of r.encounters) {
      const to = page.placeInRun(routes, placeOf(r.name), s);
      if (to !== r.name) fail(`${game}, ${r.name}`, `a ${s} met here would be imported as ${to}`);
    }
  }
}
function outbreaksFor(repo, place) {
  return repo === 'pokefirered' ? [] : outbreaks(repo).filter(o => o[0] === place).map(o => o[1]);
}

// ─── Gifts, fossils, statics, trades ───
// Left out on purpose: these need an event ticket or another program (Pokémon Box), or cannot be caught
const EVENT = ['deoxys', 'mew', 'lugia', 'hooh', 'pichu'];
const EVENT_MAPS = /^SouthernIsland/;

function given(repo, version) {
  const m = maps(repo), out = [];
  const put = (species, level, place) => out.push({ species, level, place });
  const dirs = Object.keys(m.byDir);
  const files = dirs.map(d => [`${repo}/data/maps/${d}/scripts.inc`, d]).filter(([f]) => has(f))
    .concat(fs.readdirSync(path.join(PRET, repo, 'data/scripts')).filter(f => !/debug/.test(f)).map(f => [`${repo}/data/scripts/${f}`, null]));
  for (const [file, dir] of files) {
    let label = '';
    for (const line of read(file).split('\n')) {
      label = /^(\w+)::/.exec(line)?.[1] || label;
      const hit = /^\s*(givemon|giveegg|setwildbattle|seteventmon)\s+SPECIES_(\w+)(?:,\s*(\d+))?/.exec(line);
      if (!hit || (dir && EVENT_MAPS.test(dir))) continue;
      const species = key(hit[2]), level = hit[1] === 'giveegg' ? 5 : +hit[3];      // EGG_HATCH_LEVEL
      // A shared script belongs to the maps whose objects run it
      let on = dir ? [dir] : dirs.filter(d => m.json[d].includes(`"${label}"`));
      // The Kecleon battle is a shared step of the numbered Kecleon scripts. Fortree's runs away.
      if (species === 'kecleon' && !dir) {
        const ids = [...read(file).matchAll(/^(\w+_EventScript_Kecleon\d+)::/gm)].map(x => x[1]);
        on = dirs.filter(d => ids.some(id => m.json[d].includes(`"${id}"`)));
      }
      if (!on.length) put(species, level, null);
      for (const d of on) put(species, level, m.byDir[d]);
    }
  }
  // Species held in a variable
  if (repo === 'pokefirered') {
    const corner = read(`${repo}/data/maps/CeladonCity_GameCorner_PrizeRoom/scripts.inc`);
    const menu = new RegExp(`sMultichoiceList_GameCornerPokemonPrizes\\[\\] = \\{[\\s\\S]*?defined\\(${version.toUpperCase()}\\)([\\s\\S]*?)#`)
      .exec(read(`${repo}/src/script_menu.c`))[1];
    for (const [, name, body] of corner.matchAll(/_Give(\w+)::\n([\s\S]*?)\tgoto /g)) {
      if (!menu.includes(`gText_${name}_`)) continue;
      const pick = new RegExp(`\\.ifdef ${version.toUpperCase()}\\s+givemon VAR_TEMP_1, (\\d+)`).exec(body)
        || /^\s*givemon VAR_TEMP_1, (\d+)/.exec(body);
      put(key(name), +pick[1], 'Celadon City');
    }
    const dojo = read(`${repo}/data/maps/SaffronCity_Dojo/scripts.inc`);
    const level = +/givemon VAR_TEMP_1, (\d+)/.exec(dojo)[1];
    for (const [, s] of new Set([...dojo.matchAll(/SPECIES_(HITMON\w+)/g)].map(x => [x[0], x[1]]))) put(key(s), level, 'Saffron City');
    const starter = +/givemon PLAYER_STARTER_SPECIES, (\d+)/.exec(read(`${repo}/data/maps/PalletTown_ProfessorOaksLab/scripts.inc`))[1];
    for (const s of ['bulbasaur', 'charmander', 'squirtle']) put(s, starter, 'Pallet Town');
    const roam = code(`${repo}/src/roamer.c`), rl = +/CreateMon\(mon, species, (\d+)/.exec(roam)[1];
    for (const [, s] of roam.matchAll(/a = SPECIES_(\w+);/g)) put(key(s), rl, 'Roaming Kanto');
  } else {
    const lab = repo === 'pokeemerald' ? 'src/battle_setup.c' : 'src/starter_choose.c';
    const src = has(`${repo}/${lab}`) ? code(`${repo}/${lab}`) : '';
    const level = +(/ScriptGiveMon\(\w+, (\d+)/.exec(src) || /ScriptGiveMon\(\w+, (\d+)/.exec(code(`${repo}/src/battle_setup.c`)))[1];
    for (const s of ['treecko', 'torchic', 'mudkip']) put(s, level, 'Littleroot Town');
    const roam = code(`${repo}/src/roamer.c`);
    const rl = +/CreateMon\(&gEnemyParty\[0\], [\w>-]+, (\d+)/.exec(roam)[1];
    for (const s of repo === 'pokeemerald' ? ['latias', 'latios'] : [version === 'Ruby' ? 'latios' : 'latias']) put(s, rl, 'Roaming Hoenn');
  }
  return out;
}

// In-game trades: the species of each entry of the trade table, and the map whose script starts it
function trades(repo, version) {
  const m = maps(repo), out = [];
  const where = {};
  for (const d of Object.keys(m.byDir)) {
    const f = `${repo}/data/maps/${d}/scripts.inc`;
    if (!has(f)) continue;
    for (const [, id] of read(f).matchAll(/setvar VAR_0x8008, (INGAME_TRADE_\w+|\d+)\n/g))
      if (/InGameTrade|IngameTrade|TradeSpecies/i.test(read(f))) where[id] = m.byDir[d];
  }
  if (repo === 'pokeruby') {
    const table = code(`${repo}/src/trade.c`).match(/gIngameTrades\[\] = \{([\s\S]*?)\n\};/)[1];
    [...table.matchAll(/_\("\w+"\),\s*SPECIES_(\w+)/g)].slice(0, 3).forEach(([, s], i) => out.push({ species: key(s), place: where[i] }));
  } else {
    for (const id in where) where[id] = where[id].replace(/ \(Routes [\d-]+\)$/, '');
    let table = read(repo === 'pokeemerald' ? `${repo}/src/data/trade.h` : `${repo}/src/data/ingame_trades.h`);
    table = table.replace(/#if defined\((\w+)\)\n([\s\S]*?)#elif defined\((\w+)\)\n([\s\S]*?)#endif/g,
      (_, a, x, b, y) => (a === version.toUpperCase() ? x : y));
    for (const [, id, s] of table.matchAll(/\[(INGAME_TRADE_\w+)\][\s\S]*?\.species = SPECIES_(\w+)/g))
      out.push({ species: key(s), place: where[id] });
  }
  return out;
}

const STARTERS = { Ruby: 'Treecko Torchic Mudkip', Sapphire: 'Treecko Torchic Mudkip', Emerald: 'Treecko Torchic Mudkip Chikorita Cyndaquil Totodile',
  FireRed: 'Bulbasaur Charmander Squirtle', LeafGreen: 'Bulbasaur Charmander Squirtle' };
for (const [game, [repo, version]] of Object.entries(GAMES)) {
  const routes = page.GAME_DATA[game].routes, records = given(repo, version), traded = trades(repo, version);
  const singles = routes.filter(r => ONE.test(r.name)).map(r => {
    const [, kind, species, egg, place] = ONE.exec(r.name);
    return { r, kind, species, egg, place };
  });
  for (const e of singles) {
    const where = `${game}, ${e.r.name}`, s = key(e.species);
    // Ruby and Sapphire share one Cave of Origin script, checked on its own below
    if (repo === 'pokeruby' && e.place === 'Cave of Origin') continue;
    if (e.r.encounters.join() !== e.species) fail(where, `lists ${e.r.encounters}`);
    if (e.kind === 'Trade') {
      if (!traded.some(t => t.species === s && t.place === e.place)) fail(where, 'no such in-game trade');
      if (e.r.levels) fail(where, 'a trade takes the level of the Pokémon given, so it has none');
    } else if (!records.some(x => x.species === s && x.level === +e.r.levels && x.place === e.place)) {
      fail(where, `no level ${e.r.levels} gift or battle there in the scripts (found ${
        records.filter(x => x.species === s).map(x => `${x.level} at ${x.place}`).join(', ') || 'none'})`);
    }
  }
  const listed = (s, place) => singles.some(e => key(e.species) === s && (!place || e.place === place));
  for (const x of records) {
    if (EVENT.includes(x.species) || x.species === 'marowak' || x.species === 'groudonorkyogre') continue;
    if (!listed(x.species, x.place)) fail(game, `not listed: ${x.species}, level ${x.level}, ${x.place}`);
  }
  for (const t of traded) if (!listed(t.species, t.place)) fail(game, `trade not listed: ${t.species} (${t.place})`);
  // Ruby and Sapphire: one script, the legend depends on the version
  if (repo === 'pokeruby') {
    const legend = version === 'Ruby' ? 'Groudon' : 'Kyogre';
    const level = /setwildbattle SPECIES_GROUDON_OR_KYOGRE, (\d+)/.exec(read(`${repo}/data/maps/CaveOfOrigin_B4F/scripts.inc`))[1];
    if (!routes.some(r => r.name === `Static — ${legend} (Cave of Origin)` && r.levels === level)) fail(game, `${legend} entry`);
  }
  for (const s of STARTERS[version].split(' ')) {
    const own = routes.filter(r => r.name.startsWith(`Gift — ${s} (`));
    if (own.length !== 1) fail(game, `${own.length} gift entries for ${s}`);
  }
  for (const s of STARTERS[version].split(' ').slice(0, 3)) {
    const met = repo === 'pokefirered' ? 'Pallet Town' : 'Route 101';
    if (!page.placeInRun(routes, met, s).startsWith(`Gift — ${s} (`)) fail(game, `an imported ${s} does not land on its gift entry`);
  }
}

// ─── Bosses ───
const HOENN = ['ROXANNE', 'BRAWLY', 'WATTSON', 'FLANNERY', 'NORMAN', 'WINONA', 'TATE_AND_LIZA'];
const E4 = ['SIDNEY', 'PHOEBE', 'GLACIA', 'DRAKE'];
const ORDER = {
  pokeruby: [...HOENN, 'WALLACE', ...E4, 'STEVEN'],
  pokeemerald: [...HOENN.map(n => n + '_1'), 'JUAN_1', ...E4, 'WALLACE'],
  pokefirered: ['LEADER_BROCK', 'LEADER_MISTY', 'LEADER_LT_SURGE', 'LEADER_ERIKA', 'LEADER_KOGA', 'LEADER_SABRINA', 'LEADER_BLAINE',
    'LEADER_GIOVANNI', 'ELITE_FOUR_LORELEI', 'ELITE_FOUR_BRUNO', 'ELITE_FOUR_AGATHA', 'ELITE_FOUR_LANCE', 'CHAMPION_FIRST_'],
};
// The champion carries the starter that beats yours
const CHAMPION = { Bulbasaur: 'SQUIRTLE', Charmander: 'BULBASAUR', Squirtle: 'CHARMANDER' };

const first = (repo, files) => files.find(f => has(`${repo}/${f}`));
const struct = (text, name) => (new RegExp(`\\[${name}\\]\\s*=\\s*\\{([\\s\\S]*?)\\n    \\}`).exec(text) || [])[1];
function party(repo, id) {
  const head = struct(code(`${repo}/${first(repo, ['src/data/trainers.h', 'src/data/trainers_en.h'])}`), 'TRAINER_' + id);
  const array = /\.party = (?:\{\.\w+ = |\w+\()(\w+)/.exec(head)[1];
  const body = new RegExp(`\\b${array}\\[\\] = \\{([\\s\\S]*?)\\n\\};`).exec(code(`${repo}/src/data/trainer_parties.h`))[1];
  return {
    double: /\.doubleBattle = TRUE/.test(head),
    mons: body.split(/\.iv = /).slice(1).map(b => ({
      species: /\.species = (SPECIES_\w+)/.exec(b)[1],
      level: +/\.(?:lvl|level) = (\d+)/.exec(b)[1],
      held: (/\.heldItem = (ITEM_\w+)/.exec(b) || [, 'ITEM_NONE'])[1],
      moves: (/\.moves = \{?([^}\n]+)/.exec(b) || [, ''])[1].split(',').map(x => x.trim()).filter(x => x && x !== 'MOVE_NONE'),
    })),
  };
}
const tail = c => key(c.replace(/^[A-Z]+_/, ''));

for (const repo of ['pokeruby', 'pokeemerald', 'pokefirered']) {
  // Every trainer personality starts even, and only whole bytes are added above it: ability slot 0
  const battle = code(`${repo}/${first(repo, ['src/battle/battle_2.c', 'src/battle_main.c'])}`);
  const starts = [...battle.matchAll(/personalityValue = (0x\w+);/g)].map(x => Number(x[1]));
  if (!starts.length || starts.some(v => v % 2) || !/personalityValue \+= nameHash << 8/.test(battle)) fail(repo, 'trainer personality rule changed');
}

for (const [game, [repo]] of Object.entries(GAMES)) {
  const bosses = page.GYM_DATA[game] || [];
  if (bosses.length !== 13) fail(game, `${bosses.length} bosses`);
  if (new Set(bosses.map(b => `${b.name}|${b.title}`)).size !== bosses.length) fail(game, 'two bosses share a name and title');
  const stats = code(`${repo}/${first(repo, ['src/data/pokemon/species_info.h', 'src/data/pokemon/base_stats.h'])}`);
  const power = code(`${repo}/${first(repo, ['src/data/battle_moves.h', 'src/data/battle_moves.c'])}`);
  const damaging = new Set(Object.values(page.MOVES_BY_TYPE).flat().map(key));
  bosses.forEach((boss, i) => {
    const order = ORDER[repo][i];
    for (const team of boss.teams || []) {
      const id = order === 'CHAMPION_FIRST_' ? order + CHAMPION[team.starter] : order;
      const theirs = party(repo, id), where = `${game}, ${boss.name}${team.starter ? ` (${team.starter})` : ''}`;
      if ((team.format === 'Double') !== theirs.double) fail(where, 'single or double battle');
      if (team.team.length !== theirs.mons.length) { fail(where, `${team.team.length} Pokémon, the game has ${theirs.mons.length}`); continue; }
      team.team.forEach((mon, n) => {
        const g = theirs.mons[n], at = `${where} ${mon.species}`;
        if (key(mon.species) !== sp(g.species) || !SPECIES[key(mon.species)]) fail(at, `game has ${g.species}`);
        if (mon.level !== g.level) fail(at, `level ${mon.level}, game ${g.level}`);
        if (!g.moves.length) fail(at, 'no custom moves in the game: work them out from level-up moves');
        if (mon.moves.map(key).join() !== g.moves.map(tail).join()) fail(at, `moves ${mon.moves}, game ${g.moves}`);
        if ((mon.held === '—' ? 'none' : key(mon.held)) !== tail(g.held)) fail(at, `item ${mon.held}, game ${g.held}`);
        const a = struct(stats, g.species);
        const ability = (/\.abilities = \{(ABILITY_\w+)/.exec(a) || /\.ability1 = (ABILITY_\w+)/.exec(a))[1];
        if (key(mon.ability) !== tail(ability)) fail(at, `ability ${mon.ability}, game ${ability}`);
        g.moves.forEach((mv, k) => {
          const hit = struct(power, mv) ?? new RegExp(`\\[${mv}\\][\\s\\S]*?\\.power = (\\d+)`).exec(power)?.[0];
          if (+/\.power = (\d+)/.exec(hit || '')?.[1] > 1 && !damaging.has(key(mon.moves[k]))) fail(at, `${mon.moves[k]} is not in MOVES_BY_TYPE`);
        });
      });
    }
    if (!boss.teams?.length) fail(`${game}, ${boss.name}`, 'no teams');
  });
}

if (fails.length) { console.error(`${fails.length} failed:\n  ${fails.join('\n  ')}`); process.exit(1); }
console.log('OK:', Object.keys(GAMES).map(g => {
  const r = page.GAME_DATA[g].routes, b = page.GYM_DATA[g];
  return `${g}: ${r.length} areas, ${r.reduce((n, x) => n + x.encounters.length, 0)} encounters, ${b.length} bosses, ` +
    `${b.reduce((n, x) => n + x.teams.reduce((k, t) => k + t.team.length, 0), 0)} boss Pokémon`;
}).join('; '));
