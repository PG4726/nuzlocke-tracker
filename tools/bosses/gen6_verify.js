// Checks gamedata-gen6.js and gymdata-gen6.js (X, Y, Omega Ruby, Alpha Sapphire).
//   node tools/bosses/gen6_verify.js <folder of PokeAPI CSVs> <nuzlocke.data> <Pokearth folder>
// CSVs: data/v2/csv in github.com/PokeAPI/pokeapi: encounters, encounter_slots, encounter_methods, location_areas,
// location_names, pokemon, pokemon_species, moves, abilities, pokemon_abilities.
// nuzlocke.data: a copy of github.com/domtronn/nuzlocke.data (leagues/xy.txt, leagues/oras.txt are read).
// Pokearth folder: kalos/*.html and hoenn/*.html saved from serebii.net/pokearth (file names as on the site).
// Everything is read as text and never run. PokeAPI has all of X and Y but only part of Omega Ruby and Alpha
// Sapphire, so for the remakes most walking and surfing rests on Serebii alone. What only Serebii gives is listed below.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [CSV, NZ, DEX] = process.argv.slice(2);
if (!DEX) { console.error('Usage: node tools/bosses/gen6_verify.js <csv folder> <nuzlocke.data> <pokearth folder>'); process.exit(2); }

const pub = path.join(__dirname, '../../public');
const page = vm.createContext({});
vm.runInContext('var GAME_DATA = {}, GYM_DATA = {};\n' + ['typedata.js', 'dexdata.js', 'gamedata-gen6.js', 'gymdata-gen6.js']
  .map(f => fs.readFileSync(path.join(pub, f), 'utf8').replace(/^(const|let) /gm, 'var ')).join('\n;\n'), page);

const key = s => s.toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/é/g, 'e').replace(/[^a-z0-9]/g, '');
const fails = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);
const counts = { wildAreas: 0, levelsChecked: 0, serebiiSpecies: 0, pokeapiSpecies: 0, singles: 0, singlesPokeapi: 0, bossMons: 0 };

const GAMES = [
  { name: 'Pokémon X',              version: '23', tag: 'X',              region: 'kalos', league: 'xy' },
  { name: 'Pokémon Y',              version: '24', tag: 'Y',              region: 'kalos', league: 'xy' },
  { name: 'Pokémon Omega Ruby',     version: '25', tag: 'Omega Ruby',     region: 'hoenn', league: 'oras' },
  { name: 'Pokémon Alpha Sapphire', version: '26', tag: 'Alpha Sapphire', region: 'hoenn', league: 'oras' },
];

// ─── PokeAPI ───
const table = name => {
  const [head, ...rows] = fs.readFileSync(path.join(CSV, name + '.csv'), 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const byId = rows => Object.fromEntries(rows.map(r => [r.id, r]));
const pokemon = byId(table('pokemon')), species = byId(table('pokemon_species')), areas = byId(table('location_areas'));
const slots = byId(table('encounter_slots')), methods = byId(table('encounter_methods'));
const places = Object.fromEntries(table('location_names').filter(r => r.local_language_id === '9').map(r => [r.location_id, r.name]));
const speciesKey = id => key(species[pokemon[id].species_id].identifier);
const SINGLE = ['gift', 'gift-egg', 'static', 'devon-scope', 'npc-trade'];
const encounters = table('encounters').filter(e => ['23', '24', '25', '26'].includes(e.version_id)).map(e => {
  const location = areas[e.location_area_id].location_id;
  return { version: e.version_id, place: places[location] || (location === '1121' ? 'Route 7' : location),   // 1121: Kalos berry fields
    sp: speciesKey(e.pokemon_id), method: methods[slots[e.encounter_slot_id].encounter_method_id].identifier, level: +e.min_level, top: +e.max_level };
});

// ─── Serebii's Pokéarth tables ───
// Page → the site's area names. Only pages listed here hold wild Pokémon of these games.
const routes = (a, b) => Object.fromEntries(Array.from({ length: b - a + 1 }, (_, i) => [`route${a + i}`, `Route ${a + i}`]));
const PAGES = {
  kalos: { ...routes(2, 22), aquacordetown: 'Aquacorde Town', santaluneforest: 'Santalune Forest', parfumpalace: 'Parfum Palace',
    connectingcave: 'Connecting Cave', ambrettetown: 'Ambrette Town', glitteringcave: 'Glittering Cave', cyllagecity: 'Cyllage City',
    reflectioncave: 'Reflection Cave', shalourcity: 'Shalour City', azurebay: 'Azure Bay', laverrecity: 'Laverre City',
    losthotel: 'Lost Hotel', frostcavern: 'Frost Cavern', couriwaytown: 'Couriway Town', pokemonvillage: 'Pokémon Village',
    victoryroad: 'Victory Road (X/Y)', terminuscave: 'Terminus Cave' },
  hoenn: { ...routes(101, 134), petalburgcity: 'Petalburg City', petalburgwoods: 'Petalburg Woods', rusturftunnel: 'Rusturf Tunnel',
    granitecave: 'Granite Cave', slateportcity: 'Slateport City', fierypath: 'Fiery Path', meteorfalls: 'Meteor Falls',
    jaggedpass: 'Jagged Pass', safarizone: 'Safari Zone (OR/AS)', 'mt.pyre': 'Mt. Pyre', lilycovecity: 'Lilycove City',
    magmahideout: 'Team Magma Hideout', aquahideout: 'Team Aqua Hideout', mossdeepcity: 'Mossdeep City', shoalcave: 'Shoal Cave',
    seafloorcavern: 'Seafloor Cavern', caveoforigin: 'Cave of Origin', sootopoliscity: 'Sootopolis City',
    pacifidlogtown: 'Pacifidlog Town', sealedchamber: 'Sealed Chamber', newmauville: 'New Mauville', seamauville: 'Sea Mauville',
    scorchedslab: 'Scorched Slab', evergrandecity: 'Ever Grande City', victoryroad: 'Victory Road (OR/AS)',
    skypillar: 'Sky Pillar', battleresort: 'Battle Resort', mirageforest: 'Mirage Forest', miragecave: 'Mirage Cave',
    mirageisland: 'Mirage Island', miragemountain: 'Mirage Mountain', soaringinthesky: 'Soaring in the Sky' },
};
// Areas the site splits in two: page → [heading on the page, area]
const SPLIT = {
  route104: [['South', 'Route 104 (South)'], ['North', 'Route 104 (North)']],
  route111: [['Main Area', 'Route 111'], ['Desert', 'Route 111 (Desert)']],
};
const wildTables = tag => {
  const region = tag.length > 1 ? 'hoenn' : 'kalos', out = {};
  for (const [file, area] of Object.entries(PAGES[region])) {
    const html = fs.readFileSync(path.join(DEX, region, file + '.html'), 'latin1');
    let part = '', version = '', method = '';
    const re = /<a name="[^"]*"><font size="4"><b><u>([^<]+)<|<table class="extradextable"[\s\S]*?<\/table>/g;
    for (let m; (m = re.exec(html));) {
      if (m[1]) { part = m[1].trim(); version = ''; method = ''; continue; }
      const cells = /<td[^>]*?(?:colspan="\d+" class="([a-z]+)"[^>]*|class="(name)"[^>]*)>([\s\S]*?)<\/td>/g;
      for (let c; (c = cells.exec(m[0]));) {
        const text = c[3].replace(/<[^>]+>/g, '').replace(/&eacute;/g, 'é').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();
        if (c[2]) {
          if (version !== tag || /^(Gift|Interactable)/.test(method)) continue;
          const split = SPLIT[file];
          const where = split ? (split.find(([p]) => part === p) || split[0])[1] : area;
          (out[where] ||= new Set()).add(key(text));
        } else if (/^Pok.mon (X|Y|Omega Ruby|Alpha Sapphire)$/.test(text)) version = text.slice(8);
        else if (text) { method = text; version = ''; }
      }
    }
  }
  return out;
};

// ─── Areas ───
const AREA_OF = { 'Victory Road': g => `Victory Road (${g.region === 'kalos' ? 'X/Y' : 'OR/AS'})`, 'Safari Zone': () => 'Safari Zone (OR/AS)',
  'Soaring in the sky': () => 'Soaring in the Sky' };
const SKIP_PLACES = ['Friend Safari'];             // the site does not list it
const TOGETHER = { 'Route 104': ['Route 104 (South)', 'Route 104 (North)'], 'Route 111': ['Route 111', 'Route 111 (Desert)'] };

// One-off entries that only serebii.net gives (xy/ and omegarubyalphasapphire/ pages, and Pokearth)
const SEREBII_ONLY = {
  kalos: { Fossil: ['Lileep', 'Anorith', 'Omanyte', 'Kabuto', 'Aerodactyl', 'Cranidos', 'Shieldon', 'Tirtouga', 'Archen'],
    Trade: ["Farfetch'd", 'Steelix', 'Magikarp', 'Eevee', 'Bisharp', 'Ralts', 'Chespin', 'Fennekin', 'Froakie'] },
  hoenn: { Fossil: ['Lileep', 'Anorith', 'Omanyte', 'Kabuto', 'Aerodactyl', 'Cranidos', 'Shieldon', 'Tirtouga', 'Archen', 'Tyrunt', 'Amaura'],
    Trade: ['Makuhita', 'Skitty', 'Corsola'] },
};
const KIND_METHODS = { Gift: ['gift', 'gift-egg'], Fossil: ['gift'], Static: ['static', 'devon-scope'], Trade: ['npc-trade'] };

for (const game of GAMES) {
  const list = page.GAME_DATA[game.name].routes, byName = Object.fromEntries(list.map(r => [r.name, r]));
  if (Object.keys(byName).length !== list.length) fail(game.name, 'two areas share a name');
  for (const r of list) for (const sp of r.encounters) if (!page.POKEMON_TYPES[sp]) fail(`${game.name}, ${r.name}`, `unknown species ${sp}`);
  const serebii = wildTables(game.tag), mine = encounters.filter(e => e.version === game.version);
  const single = /^(Gift|Static|Fossil|Trade) — (.+?) \((.+)\)$/;

  // wild areas: exactly what Serebii's tables give
  const wildList = list.filter(r => !single.test(r.name));
  for (const r of wildList) {
    counts.wildAreas++;
    const where = `${game.name}, ${r.name}`, got = new Set(r.encounters.map(key)), want = serebii[r.name];
    if (!want) { fail(where, 'no wild table on Pokearth'); continue; }
    for (const sp of want) if (!got.has(sp)) fail(where, `missing ${sp} (Serebii)`);
    for (const sp of got) if (!want.has(sp)) fail(where, `${sp} is not in Serebii's tables`);
    counts.serebiiSpecies += want.size;
  }
  for (const area of Object.keys(serebii)) if (!byName[area]) fail(game.name, `Serebii has wild Pokémon at ${area}, the site has no such area`);

  // and everything PokeAPI has in the wild is there
  const seen = new Set();
  for (const e of mine.filter(e => !SINGLE.includes(e.method) && !SKIP_PLACES.includes(e.place))) {
    const area = AREA_OF[e.place] ? AREA_OF[e.place](game) : e.place;
    const names = TOGETHER[area] || [area], id = `${area}/${e.sp}`;
    if (seen.has(id)) continue;
    seen.add(id); counts.pokeapiSpecies++;
    if (!names.some(n => byName[n] && byName[n].encounters.some(s => key(s) === e.sp))) fail(`${game.name}, ${area}`, `missing ${e.sp} (PokeAPI ${e.method})`);
  }

  // "levels" is the walking range wherever PokeAPI has one
  const walk = {};
  for (const e of mine.filter(e => e.method === 'walk' && !SKIP_PLACES.includes(e.place)))
    (walk[AREA_OF[e.place] ? AREA_OF[e.place](game) : e.place] ||= []).push(e.level, e.top);
  for (const [area, found] of Object.entries(walk)) {
    if (!byName[area] || TOGETHER[area]) continue;
    const lo = Math.min(...found), hi = Math.max(...found), range = lo === hi ? `${lo}` : `${lo}-${hi}`;
    counts.levelsChecked++;
    if (byName[area].levels !== range) fail(`${game.name}, ${area}`, `levels ${byName[area].levels}, PokeAPI walking ${range}`);
  }

  // gifts, fossils, statics and trades
  for (const r of list) {
    const one = single.exec(r.name);
    if (!one) continue;
    const [, kind, sp] = one;
    counts.singles++;
    if (r.encounters.join() !== sp) fail(`${game.name}, ${r.name}`, `lists ${r.encounters}`);
    if (mine.some(e => KIND_METHODS[kind].includes(e.method) && e.sp === key(sp) && String(e.level) === r.levels)) counts.singlesPokeapi++;
    else if (!(SEREBII_ONLY[game.region][kind] || []).includes(sp)) fail(`${game.name}, ${r.name}`, `no ${kind.toLowerCase()} at level ${r.levels} in PokeAPI`);
  }
  for (const e of mine.filter(e => SINGLE.includes(e.method))) {
    if (!list.some(r => single.test(r.name) && r.encounters.some(s => key(s) === e.sp))) fail(game.name, `PokeAPI ${e.method} ${e.sp} at ${e.place} has no entry`);
  }
}

// ─── Bosses ───
// Where serebii.net and nuzlocke.data disagree (see the header of gymdata-gen6.js)
const KEPT = { 'Korrina/Mienfoo': { ability: 'Inner Focus' }, 'Diantha/Gardevoir': { ability: 'Pixilate' },
  'Ramos/Jumpluff': { moves: ['Acrobatics', 'Leech Seed'] }, 'Drasna/Noivern': { moves: ['Flamethrower', 'Boomburst', 'Air Slash', 'Dragon Pulse'] } };
const league = file => {
  const out = {};
  let team = null;
  for (const line of fs.readFileSync(path.join(NZ, 'leagues', file + '.txt'), 'utf8').split('\n').map(l => l.trim())) {
    const f = line.split('|');
    if (line.startsWith('--')) team = /^--(\d|e\d|c1?$)/.test(f[0]) ? (out[f[1]] = []) : null;
    else if (!line) team = null;
    else if (team && f.length > 3) team.push({ sp: key(f[0].replace(/-(female|shield|large)$/, '')), level: parseInt(f[1], 10),
      moves: f[2].split(','), ability: f[3], held: f[4] || '' });
  }
  return out;
};
const moveId = m => key(m.replace('Doubleslap', 'Double Slap'));
const moveNames = new Set(table('moves').map(r => key(r.identifier)));
const abilityName = byId(table('abilities'));
const abilities = {};
for (const r of table('pokemon_abilities')) {
  const id = speciesKey(r.pokemon_id);
  (abilities[id] ||= new Set()).add(key(abilityName[r.ability_id].identifier));
}
const LEADERS = 8, TOTAL = 13;

for (const game of GAMES) {
  const bosses = page.GYM_DATA[game.name], want = league(game.league);
  if (bosses.length !== TOTAL) fail(game.name, `${bosses.length} bosses`);
  if (new Set(bosses.map(b => b.name)).size !== bosses.length) fail(game.name, 'two bosses share a name');
  bosses.forEach((boss, i) => {
    const where = `${game.name}, ${boss.name}`, theirs = [...(want[boss.name] || [])];
    if (i >= LEADERS && !boss.location.startsWith('Pokémon League')) fail(where, 'location must start with Pokémon League');
    if (!theirs.length) return fail(where, 'not in nuzlocke.data');
    const team = boss.teams[0].team;
    if (team.length !== theirs.length) fail(where, `${team.length} Pokémon, nuzlocke.data has ${theirs.length}`);
    for (const mon of team) {
      counts.bossMons++;
      const kept = KEPT[`${boss.name}/${mon.species}`] || {}, moves = mon.moves.map(moveId);
      const fits = theirs.filter(t => t.sp === key(mon.species) && t.level === mon.level);
      const best = fits.sort((a, b) => b.moves.filter(m => moves.includes(key(m))).length - a.moves.filter(m => moves.includes(key(m))).length)[0];
      if (!best) { fail(where, `no ${mon.species} at ${mon.level}`); continue; }
      theirs.splice(theirs.indexOf(best), 1);
      const expect = (kept.moves || best.moves).map(moveId).sort().join();
      if ([...moves].sort().join() !== expect) fail(where, `${mon.species} moves ${mon.moves}; nuzlocke.data ${best.moves}`);
      if (key(mon.ability) !== key(kept.ability || best.ability)) fail(where, `${mon.species} ability ${mon.ability}; nuzlocke.data ${best.ability}`);
      if (key(mon.held === '—' ? '' : mon.held) !== key(best.held)) fail(where, `${mon.species} holds ${mon.held}; nuzlocke.data "${best.held}"`);
      for (const m of mon.moves) if (!moveNames.has(moveId(m))) fail(where, `unknown move ${m}`);
      // a Mega Evolution's ability is not one of the base Pokémon's
      if (!mon.held.endsWith('ite') && !(abilities[key(mon.species)] || new Set()).has(key(mon.ability)))
        fail(where, `${mon.species} cannot have ${mon.ability}`);
    }
  });
}

console.log(JSON.stringify(counts));
if (fails.length) { console.error(`${fails.length} problems:\n  ` + fails.join('\n  ')); process.exit(1); }
console.log('Gen 6 data matches the sources.');
