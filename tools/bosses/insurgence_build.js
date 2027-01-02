// Writes public/gamedata-insurgence.js, public/gymdata-insurgence.js and public/typedata-insurgence.js
// (Pokémon Insurgence, the Pokémon Essentials / RPG Maker fan game by thesuzerain; versions 1.2.7 and 2.0.x).
//
//   npm install --no-save @pkmn/dex
//   node tools/bosses/insurgence_build.js --fetch <new folder>    # download the sources (text only, nothing is run)
//   node tools/bosses/insurgence_build.js <folder>                # write the site files
//
// Sources, as saved in the folder:
//   wiki.json       every article of the official wiki, wiki.p-insurgence.com (CC BY-NC-SA 3.0), through its
//                   MediaWiki API, 40 pages a request. Areas, gifts, trades, statics and boss teams come from here.
//   species.txt, moves.txt
//                   gen_resources/pokemon_data.txt and move_data.txt in github.com/hebopaul/pok-insurgence-save-editor,
//                   generated from the game's own files. Types of the Delta species and of the custom moves.
//   order.json      location_order.json in github.com/stevenmed26/InsurgenceNT: only the order the areas are listed in.
//   routes.txt      routes/insurgence.txt in github.com/domtronn/nuzlocke.data: confirms the species list where a
//                   place's own table leaves something out.
//   builds.txt, leagues.txt   used by insurgence_verify.js only.
const fs = require('fs'), path = require('path');
const GAME = 'Pokémon Insurgence';
const pub = path.join(__dirname, '../../public');

const SAVE_EDITOR = 'https://raw.githubusercontent.com/hebopaul/pok-insurgence-save-editor/4282be84b045b540e3f2f2906f8e6435d70b95e2/gen_resources/';
const NUZDATA = 'https://raw.githubusercontent.com/domtronn/nuzlocke.data/baf5df5a00b5f0772a9e5c9867ec9fe6b2891278/';
const FILES = {
  'species.txt': SAVE_EDITOR + 'pokemon_data.txt',
  'moves.txt': SAVE_EDITOR + 'move_data.txt',
  'builds.txt': SAVE_EDITOR + 'pokemon_builds.txt',
  'order.json': 'https://raw.githubusercontent.com/stevenmed26/InsurgenceNT/f97b9e4a2a00fdd4302412dd07976f14005274e7/app/insurgenceNT/src/data/location_order.json',
  'routes.txt': NUZDATA + 'routes/insurgence.txt',
  'leagues.txt': NUZDATA + 'leagues/insurgence.txt',
};

// ── Download ──
async function fetchSources(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const get = async url => {
    const r = await fetch(url, { headers: { 'User-Agent': 'game-data-build (user-directed reference fetch)' } });
    if (!r.ok) throw new Error(`${r.status} ${url}`);     // a refusal is not worked around
    await new Promise(done => setTimeout(done, 1500));
    return r.text();
  };
  const api = async q => JSON.parse(await get('https://wiki.p-insurgence.com/api.php?' + new URLSearchParams({ ...q, action: 'query', format: 'json', formatversion: '2' })));
  const titles = [];
  for (let cont = {}; cont;) {
    const d = await api({ list: 'allpages', aplimit: '500', apfilterredir: 'nonredirects', ...cont });
    titles.push(...d.query.allpages.map(p => p.title));
    cont = d.continue;
  }
  const pages = {};
  for (let i = 0; i < titles.length; i += 40) {
    const d = await api({ prop: 'revisions', rvprop: 'content|timestamp|ids', rvslots: 'main', titles: titles.slice(i, i + 40).join('|') });
    for (const p of d.query.pages) if (p.revisions)
      pages[p.title] = { text: p.revisions[0].slots.main.content, rev: p.revisions[0].revid, at: p.revisions[0].timestamp };
  }
  fs.writeFileSync(path.join(dir, 'wiki.json'), JSON.stringify(pages));
  for (const [file, url] of Object.entries(FILES)) fs.writeFileSync(path.join(dir, file), await get(url));
  console.log(Object.keys(pages).length, 'wiki pages and', Object.keys(FILES).length, 'files saved in', dir);
}

// ── Wikitext ──
const clean = text => text.replace(/<!--[\s\S]*?-->/g, '');
// Every {{template}}, in the order they start
function templates(text) {
  const open = [], out = [];
  for (let i = 0; i < text.length - 1; i++) {
    if (text[i] === '{' && text[i + 1] === '{') { open.push(i); i++; }
    else if (text[i] === '}' && text[i + 1] === '}' && open.length) {
      const start = open.pop(), parts = [''];
      for (let j = start + 2, depth = 0; j < i; j++) {
        const two = text.slice(j, j + 2);
        if (two === '{{' || two === '[[') { depth++; parts[parts.length - 1] += two; j++; }
        else if (two === '}}' || two === ']]') { depth--; parts[parts.length - 1] += two; j++; }
        else if (text[j] === '|' && !depth) parts.push('');
        else parts[parts.length - 1] += text[j];
      }
      const name = parts.shift().trim(), pos = [], named = {};
      for (const p of parts) {
        const m = /^\s*([A-Za-z0-9_ ]+?)\s*=([\s\S]*)$/.exec(p);
        if (m) named[m[1].toLowerCase()] = m[2].trim(); else pos.push(p.trim());
      }
      out.push({ start, end: i + 2, name, pos, named });
      i++;
    }
  }
  return out.sort((a, b) => a.start - b.start);
}
function headingPath(text) {
  const heads = [...text.matchAll(/^(={2,6})\s*(.*?)\s*\1\s*$/gm)];
  return at => {
    const stack = [];
    for (const h of heads) {
      if (h.index > at) break;
      stack.length = h[1].length; stack[h[1].length - 1] = h[2];
    }
    return stack.filter(Boolean);
  };
}
const plain = s => String(s || '').replace(/\{\{tt\|([^|}]*)\|[^}]*\}\}/g, '$1').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
  .replace(/\{\{[^{}|]*\|([^{}|]*)[^{}]*\}\}/g, '$1').replace(/&mdash;/g, '—').replace(/\s+/g, ' ').trim();

module.exports = { templates, headingPath, clean, plain, GAME };
if (require.main !== module) return;

const [arg, dirArg] = process.argv.slice(2);
if (arg === '--fetch') { fetchSources(dirArg).catch(e => { console.error(e.message); process.exit(1); }); return; }
const dir = arg;

const { Dex } = require(process.env.PKMN_DEX || '@pkmn/dex');
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const wiki = JSON.parse(read('wiki.json'));
const page = t => { if (!wiki[t]) throw new Error('wiki page missing: ' + t); return clean(wiki[t].text); };
const key = s => String(s || '').toLowerCase().replace(/[^a-z0-9♀♂]/g, '');
const rows = f => read(f).split('\n').filter(l => /^\d+ \|/.test(l)).map(l => l.split('|').map(x => x.trim()));

// ── Species ──
const siteTypes = new Function(fs.readFileSync(path.join(pub, 'typedata.js'), 'utf8') + '\nreturn POKEMON_TYPES;')();
const siteName = Object.fromEntries(Object.keys(siteTypes).map(n => [key(n), n]));
const gameSpecies = rows('species.txt').map(r => ({ id: Number(r[0]), name: r[1], types: [r[2], r[3]].filter(Boolean) }));
const byId = new Map(gameSpecies.map(s => [s.id, s]));
// Delta species share a name with their base Pokémon in the game's data, so the wiki's names are matched by number
const VARIANT = { 866: 'Spider', 865: 'Spider', 867: 'Spider', 868: 'Ruin', 869: 'Ruin', 870: 'Ruin', 880: 'Water', 881: 'Water',
  882: 'Fairy', 883: 'Fairy', 890: 'Berry', 891: 'Berry', 892: 'Cake', 893: 'Cake' };
const deltaName = s => `Delta ${s.name}${VARIANT[s.id] ? ` (${VARIANT[s.id]})` : ''}`;
const DELTAS = new Map(gameSpecies.filter(s => s.id >= 727 && s.id <= 924).map(s => [deltaName(s), s.types]));
const FAKE = { 'Shadow Mewtwo': ['Psychic', 'Dark'], 'UFI': byId.get(925).types, 'MissingNo.': byId.get(722).types };
// The wiki marks a form by a suffix on the sprite number, e.g. 646_2
const FORMS = { '382_1': 'Kyogre-Primal', '383_1': 'Groudon-Primal', '386_1': 'Deoxys-Attack', '386_2': 'Deoxys-Defense', '479_2': 'Rotom-Wash',
  '479_3': 'Rotom-Frost', '492_1': 'Shaymin-Sky', '646_1': 'Kyurem-White', '646_2': 'Kyurem-Black' };
function species(raw, ndex = '') {
  const n = plain(raw);
  if (ndex === '150_4') return 'Shadow Mewtwo';
  if (FORMS[ndex]) return FORMS[ndex];
  if (/^Delta /.test(n)) { if (!DELTAS.has(n)) throw new Error(`unknown Delta species ${n} (${ndex})`); return n; }
  if (n === 'UFI') return 'UFI';
  if (/^missingno/i.test(n)) return 'MissingNo.';
  const s = Dex.species.get(n);
  if (!s.exists) throw new Error('unknown species ' + n);
  return siteName[key(s.name)] || siteName[key(n)] || s.name;
}
const levels = list => list.length ? (Math.min(...list) === Math.max(...list) ? String(list[0]) : `${Math.min(...list)}-${Math.max(...list)}`) : '';
const numbers = s => /^[\d\s,+-]+$/.test(s) ? s.match(/\d+/g).map(Number) : [];

// ── Areas, gifts, statics and trades: the {{Catch/entry6|number|name|y|y|method|levels|all=}} tables ──
const NOT_PLACES = new Set(['HM Replacements', 'Dive Locations', 'Hidden Grotto', 'Pokémon Locations']);
const WILD = new Set(['Grass', 'Cave', 'Surf', 'Fish Old', 'Fish Good', 'Fish Super', 'Seaweed', 'Sand', 'Rock Smash', 'Grotto', 'Scientist Mission 1']);
const placeName = t => t.replace(/ \(Location\)$/, '');
const areas = new Map(), extras = new Map();
const area = p => areas.get(p) || areas.set(p, { species: new Set(), grass: [], surf: [], fish: [], other: [] }).get(p);
function extra(kind, sp, place, lv, label = sp) {
  const name = `${kind} — ${label} (${place})`;
  const e = extras.get(name) || extras.set(name, { place, species: new Set(), levels: [] }).get(name);
  e.species.add(sp);
  e.levels.push(...lv);
}
const methods = new Set();
function wildEntry(place, pos, named) {
  const [ndex, raw, , , method, lvRaw = ''] = pos;
  const sp = species(raw, ndex), lv = numbers(lvRaw), all = plain(named.all || '');
  methods.add(method);
  const once = /^One/i.test(all);
  if (WILD.has(method) || (method === 'Interact' && !once)) {
    const a = area(place);
    a.species.add(sp);
    const bucket = /^(Grass|Cave|Sand)$/.test(method) ? a.grass : /^(Surf|Seaweed)$/.test(method) ? a.surf
      : /^(Interact|Grotto)$/.test(method) ? a.other : a.fish;
    bucket.push(...lv);
  } else if (method === 'Gift' || method === 'Starter') {
    extra('Gift', sp, place, lv, /_/.test(ndex) && /^(068|282|448)/.test(ndex) ? `Pokkén ${sp}` : sp);
  } else if (method === 'Egg') extra('Gift', sp, place, lv, `${sp} Egg`);
  else if (method === 'Trade') extra('Trade', sp, place, lv);
  else if (method === 'Special' || method === 'Interact' || /^Broadcast Mission/.test(method)) extra('Static', sp, place, lv);
  else throw new Error(`unknown method ${method} at ${place}`);
}
for (const title of Object.keys(wiki)) {
  if (NOT_PLACES.has(title) || / \(Pokémon\)$| \(move\)$/.test(title)) continue;
  for (const t of templates(page(title))) if (/^catch\/entry6$/i.test(t.name)) wildEntry(placeName(title), t.pos, t.named);
}
// The Hidden Grotto page lists each grotto under its place; add anything the place's own page left out
const grotto = page('Hidden Grotto'), grottoAt = headingPath(grotto), grottoAdded = [];
for (const t of templates(grotto)) if (/^catch\/entry6$/i.test(t.name)) {
  // the place heading is "[[Route 3]]"; Mount Rose is further split by floor
  const place = plain(grottoAt(t.start).find(h => h.startsWith('[['))), sp = species(t.pos[1], t.pos[0]);
  if (!areas.has(place)) grottoAdded.push(`${sp}: no area called ${place}`);
  else if (!areas.get(place).species.has(sp)) { areas.get(place).species.add(sp); grottoAdded.push(`${sp} to ${place}`); }
}

// The species list page adds what has no encounter table: fossils and roamers
const listRows = templates(page('Pokémon Locations')).filter(t => t.name === 'rdex').map(t => ({ where: plain(t.pos[0]), species: t.pos[2] }));
if (!/A fossil reviver NPC can be found here/.test(page('Miara Town'))) throw new Error('Miara Town no longer names a fossil reviver');
for (const r of listRows) {
  if (/Fossil|Old Amber/.test(r.where)) extra('Fossil', species(r.species), 'Miara Town', []);
  if (/^Roaming/.test(r.where)) extra('Static', species(r.species), 'Roaming', []);
}
// Some places' own tables leave out species that the species list gives them (mostly fishing). Added where
// nuzlocke.data lists the species there too, for places the site already has as an area.
const routeList = new Map(read('routes.txt').split('\n').filter(l => l.includes('|')).map(l => { const [p, s] = l.trim().split('|'); return [key(p), s.split(',').map(key)]; }));
const listAdded = [];
for (const r of listRows) for (const place of r.where.split(',').map(x => x.trim())) {
  const a = areas.get(place), name = plain(r.species);
  if (!a || /^Delta /.test(name) || !(routeList.get(key(place)) || []).includes(key(name))) continue;
  const sp = species(name);
  if (a.species.has(sp) || [...extras.values()].some(e => e.place === place && e.species.has(sp))) continue;
  a.species.add(sp);
  listAdded.push(`${sp} to ${place}`);
}
// Game Corner prizes
const prizes = templates(page('Torren Game Corner')).filter(t => /^shopmon$/i.test(t.name));
for (const t of prizes) extra('Gift', species(t.pos[0], t.pos[1]), 'Roggan Town', [Number(t.named.lv)], 'Game Corner prize');

const order = JSON.parse(read('order.json'));
const rank = p => { const i = order.indexOf(p); return i < 0 ? order.length : i; };
const routes = [...areas].sort((a, b) => rank(a[0]) - rank(b[0])).map(([name, a]) => {
  // the usual grass or cave range; where there is neither, surfing, then fishing and the rest
  const lv = [a.grass, a.surf, a.fish, a.other].find(l => l.length) || [];
  return { name, ...(lv.length ? { levels: levels(lv) } : {}), encounters: [...a.species] };
});
const wildCount = routes.length;
routes.push(...[...extras].sort((a, b) => rank(a[1].place) - rank(b[1].place)).map(([name, e]) =>
  ({ name, ...(e.levels.length ? { levels: levels(e.levels) } : {}), encounters: [...e.species] })));

// ── Boss teams ──
const gameMoves = new Map(rows('moves.txt').map(r => [key(r[1]), r[1]]));
const TYPOS = { 'Vice Grip': 'Vise Grip' };
const missingMoves = [];
function move(raw) {
  const n = TYPOS[plain(raw)] || plain(raw), m = Dex.moves.get(n);
  // Showdown also answers to nicknames ("Wildfire" is G-Max Wildfire to it), so only an exact name counts
  if (m.exists && key(m.name) === key(n)) return m.name;
  if (gameMoves.has(key(n))) return gameMoves.get(key(n));
  missingMoves.push(n);
  return n;
}
const known = (list, raw) => { const t = plain(raw), x = list.get(t); return x.exists ? x.name : t; };

function mon(named) {
  const where = `${named.pokemon} ${named.level}`;
  const level = Number((/\d+/.exec(plain(named.level)) || [])[0]);
  if (!level) throw new Error('no level: ' + where);
  const held = plain(named.held), moves = [], notes = [];
  for (let i = 1; i <= 4; i++) {
    const m = plain(named['move' + i]);
    if (!m || /^(none|—|-)$/i.test(m)) continue;
    moves.push(move(m));
    if (moves[moves.length - 1] === 'Hidden Power' && plain(named[`move${i}type`])) notes.push(`Hidden Power is ${plain(named[`move${i}type`])} type`);
  }
  const abilities = [named.ability, named.ability2].map(a => a && known(Dex.abilities, a)).filter(Boolean);
  return { species: species(named.pokemon, (named.ndex || '').trim()), level, ...(abilities.length ? { ability: abilities.join(' or ') } : {}),
    held: !held || /^none$/i.test(held) ? '—' : known(Dex.items, held), moves, ...(notes.length ? { note: notes.join('; ') } : {}) };
}
const MODE = { easy: 'easy', normal: 'normal', hard: 'hard' };
// Every team on a wiki page: its heading path, difficulty, the starter it answers to and its Pokémon
function parties(title) {
  const text = page(title), at = headingPath(text), out = [];
  let current = null, last = 0;
  for (const t of templates(text)) {
    if (/^Party\/(Single|Tag)$/i.test(t.name)) {
      const heads = at(t.start), before = text.slice(Math.max(last, t.start - 400), t.start);
      const diff = heads.map(h => /On (Easy|Normal|Hard) difficulty/i.exec(h)).filter(Boolean).pop();
      const starter = [...before.matchAll(/If the player chose (?:\{\{p\||\[\[)([^}\]|]+)/g)].pop();
      const hair = [...before.matchAll(/'''((?:Purple|Brown)[^']*hair)'''/g)].pop();
      current = { heads, loc: plain(t.named.location), mode: diff ? MODE[diff[1].toLowerCase()] : null, starter: starter && starter[1].trim(),
        label: hair && hair[1], mons: [] };
      out.push(current);
      last = t.end;
    } else if (/^Pok[eé]mon\/6$/i.test(t.name) && current) { current.mons.push(mon(t.named)); last = t.end; }
  }
  return out;
}

// One fight: name, title, location, [wiki page, heading of the battle], Hard level cap, and extras.
// Story order and Hard level caps: "List of major trainer battles" on the wiki's Difficulty page.
const F = (name, title, location, from, cap, more = {}) => ({ name, title, location, from, cap, ...more });
const damian = h => ['Damian/Pokémon', h], nora = h => ['Nora', h];
const cult = (name, title, location, heading, cap, more) => F(name, title, location, [name, heading], cap, more);
const gym = (n, name, type, badge, location, cap) => F(name, `Gym Leader ${n}`, location, [name, /Gym battle/], cap, { type, badge: `${badge} Badge` });
const elite = (n, name, type, room) => F(name, `Elite Four ${n}`, 'Pokémon League', ['Pokémon League', new RegExp(`${room}'s room > First battle`)], 98,
  { type, scales: true });
const post = { postgame: true };
const FIGHTS = [
  F('Damian', 'Rival', 'Telnor Town', damian(/First battle/), null),
  F('Damian', 'Rival', 'Midna Town', damian(/Second battle/), 17),
  F('Nora', 'Rival', 'Midna Town', nora(/> First battle/), 17),
  F('Abyssal Cultist', 'Abyssal Cult', 'Ancient Ruins', null, 19, { cultist: true }),
  gym(1, 'Orion', 'Fire', 'Thermal', 'Suntouched City', 25),
  F('Nora', 'Rival', 'Metchi Town', nora(/> Second battle/), 30),
  gym(2, 'Xavier', 'Bug', 'Stinger', 'Vipik City', 35),
  F('Damian', 'Rival', 'Rezzai Cavern', damian(/Third battle/), 45),
  cult('Taen', 'Perfection', 'Perfection Base', /> First battle/, 45),
  gym(3, 'East', 'Flying', 'Summit', 'Jade Tower', 49),
  cult('Jaern', 'Sky Cult', 'Jade Tower', /First battle/, 49),
  F('Nora or Damian', 'Rival', 'Utira Town', null, 53, { either: [['Damian', damian(/Fourth battle/)], ['Nora', nora(/Third Battle/)]] }),
  F('Ancient Oracle', 'Damned Cult', 'Utira Library', ['Utira Library', /./], 53),
  cult('Audrey', 'Abyssal Cult', 'Whirl Islands', /> First battle/, 55),
  gym(4, 'Harmony', 'Fairy', 'Paragon', 'Sonata City', 55),
  cult('Audrey', 'Abyssal Cult', 'Abyssal Base', /Second battle/, 59),
  gym(5, 'Anastasia', 'Steel', 'Circuit', 'Kepler City', 60),
  cult('Taen', 'Perfection', 'Kepler City', /> Second battle/, 62),
  cult('Zenith', 'Infernal Cult', 'Fiery Caverns', /> First battle/, 65),
  cult('Persephone', 'Cult of Darkrai', 'Selene City', /> First battle/, 68),
  gym(6, 'Diana', 'Psychic', 'Dreamland', 'Selene City', 68),
  cult('Taen', 'Perfection', 'Dragon Ruins', /> Third battle/, 70, { format: 'Multi', notes: ['Partner: Nora'] }),
  F('A. Williams', 'Medium', 'Oranos Town', ['Oranos Town', /Trainers/], 79),
  gym(7, 'Calreath', 'Water', 'Rainstorm', 'Amphitrite City', 79),
  cult('Taen', 'Perfection', 'Perfection Base', /> Fourth battle/, 83),
  cult('Zenith', 'Infernal Cult', 'Infernal Base', /Second battle/, 83),
  cult('Persephone', 'Cult of Darkrai', 'Prion Town', /> Second battle/, 85),
  F('Damian', 'Rival', 'Cortisol Road', damian(/Fifth Battle/), 85, { notes: ['At night Shaymin is in its Land Forme.'] }),
  gym(8, 'Adam', 'Dark', 'Tartarus', 'Erebus City', 87),
  cult('Jaern', 'Sky Cult', 'Crystal Caves', /Second battle/, 98),
  cult('Nyx', 'Damned Cult', 'Throne of the Hegemon', /First battle/, 98, { notes: ['Inverse Battle: type matchups are reversed.'] }),
  elite(1, 'Kayla', 'Psychic', 'Kayla'), elite(2, 'Eduard', 'Ground', 'Eduard'), elite(3, 'Yuki', 'Ice', 'Yuki'), elite(4, 'London', 'Dragon', 'London'),
  F('Reukra', 'Champion', 'Pokémon League', ['Pokémon League', /Champion's room > First battle/], 98, { type: 'Dark', scales: true }),
  // After the League
  F('Nora', 'Rival', 'Holon Pyramid', nora(/Fourth Battle/), null, post),
  F('Nora', 'Rival', 'Holon Mountain', nora(/Fifth Battle/), null, post),
  cult('Taen', 'Perfection', 'Alpha Temple', /Fifth Battle/, null, post),
  cult('Taen', 'Perfection', 'Dragon Ruins', /Sixth Battle/, null, { ...post, format: 'Multi', notes: ['Partner: Gail'] }),
  cult('Persephone', 'Cult of Darkrai', 'Rem Village', /Third battle/, null, post),
  cult('Reukra', 'Perfection', 'Throne of the Hegemon', /Second Battle/, null, post),
];

const ALL = ['easy', 'normal', 'hard'];
// Teams of one fight page section, one per difficulty (and starter or hair colour)
function teamsFrom([title, heading], f, rival) {
  const found = parties(title).filter(p => heading.test(p.heads.join(' > ')) && p.mons.length);
  if (!found.length) throw new Error(`no team: ${f.name} ${f.location} (${title} ${heading})`);
  // the same team under both hair colours is one team
  const seen = new Map();
  for (const p of found) {
    const id = [p.mode, p.starter, JSON.stringify(p.mons.map(m => JSON.stringify(m)).sort())].join('|');
    if (p.label && seen.has(id)) { seen.get(id).label = null; continue; }
    seen.set(p.label ? id : `${seen.size}`, p);
  }
  return [...seen.values()].map(p => {
    const modes = p.mode ? [p.mode] : ALL;
    return { modes, ...(p.mode === 'hard' && f.cap ? { cap: f.cap } : {}), ...(rival ? { rival } : {}), ...(p.starter ? { starter: p.starter } : {}),
      ...(p.label ? { label: p.label } : {}), ...(f.format ? { format: f.format } : {}),
      notes: [...(f.notes || []), f.scales && 'Levels are the minimum: they rise to your highest Pokémon\'s level.'].filter(Boolean), team: p.mons };
  });
}
// The Ancient Ruins cultist: Easy and Normal are only a trainer list (species and level), Hard has a full team
function cultistTeams(f) {
  const text = page('Ancient Ruins'), at = headingPath(text), out = [];
  for (const t of templates(text)) {
    if (t.name !== 'Trainerentry' || t.pos[1] !== 'Abyssal Cultist') continue;
    const mode = /On (Easy|Normal|Hard) difficulty/i.exec(at(t.start).join(' '))[1].toLowerCase();
    const team = [];
    for (let i = 5; i + 4 < t.pos.length; i += 5) team.push({ species: species(t.pos[i + 1], t.pos[i]), level: Number(t.pos[i + 3]) });
    out.push({ modes: [mode], notes: ['The wiki lists only species and levels for this difficulty.'], team });
  }
  const hard = teamsFrom(['Ancient Ruins', /On Hard difficulty/], f);
  return [...out.filter(t => !hard.some(h => h.modes[0] === t.modes[0])), ...hard];
}
const bosses = FIGHTS.map(f => {
  const teams = f.cultist ? cultistTeams(f) : f.either ? f.either.flatMap(([who, from]) => teamsFrom(from, f, who)) : teamsFrom(f.from, f);
  for (const mode of ALL) if (!teams.some(t => t.modes.includes(mode))) throw new Error(`no ${mode} team: ${f.name} ${f.location}`);
  return { name: f.name, title: f.title, badge: f.badge || '', location: f.location, type: f.type || 'Mixed', ...(f.postgame ? { postgame: true } : {}), teams };
});
if (missingMoves.length) throw new Error('unknown moves: ' + [...new Set(missingMoves)].join(', '));

// ── Types and sprites ──
const types = {}, sprites = {};
const used = new Set([...routes.flatMap(r => r.encounters), ...bosses.flatMap(b => b.teams.flatMap(t => t.team.map(m => m.species)))]);
for (const n of used) if (!siteTypes[n] && !DELTAS.has(n)) {
  types[n] = FAKE[n] || Dex.species.get(n).types;
  const s = Dex.species.get(n);
  if (!FAKE[n] && s.forme) sprites[n.toLowerCase()] = `${Dex.species.get(s.baseSpecies).id}-${s.forme.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
}
// Every Delta species, so that one bred or evolved also has types. Showdown has no Delta art: the base Pokémon's picture is used.
for (const [n, t] of DELTAS) {
  types[n] = t;
  sprites[n.toLowerCase()] = Dex.species.get(n.replace(/^Delta | \(.*\)$/g, '')).id;
}
sprites['shadow mewtwo'] = 'mewtwo';
sprites['missingno.'] = 'missingno';

// Custom Megas are not species the tracker stores (a boss holds the stone), so they are only recorded, with their types
const megaPage = page('Mega Evolution'), megas = [];
for (const row of megaPage.slice(megaPage.indexOf('===Unofficial==='), megaPage.indexOf('==Trivia==')).split(/^\|-.*$/m)) {
  const name = /link=([^\]|]+)\]\]/.exec(row), colours = row.split('\n').filter(l => /\{\{typecolor\|/.test(l));
  if (name && colours.length) megas.push(`${plain(name[1])} ${[...colours[colours.length - 1].matchAll(/\{\{typecolor\|([^}]*)\}\}/g)].map(m => m[1]).join('/')}`);
}
const comment = list => list.reduce((lines, x) => {
  if ((lines[lines.length - 1] + x).length > 150) lines.push('//  ');
  lines[lines.length - 1] += ` ${x};`;
  return lines;
}, ['//  ']).join('\n');

const top = f => `// ${f}: ${GAME}\n// GENERATED by tools/bosses/insurgence_build.js. Do not edit by hand.\n\n`;
const put = (f, body) => fs.writeFileSync(path.join(pub, f), top(f) + body + '\n');
put('gamedata-insurgence.js', `Object.assign(GAME_DATA, {\n${JSON.stringify(GAME)}: {\n  badgeCount: 8,\n  routes: [\n${routes.map(r => '    ' + JSON.stringify(r)).join(',\n')}\n  ]\n}\n});`);
put('gymdata-insurgence.js', `Object.assign(GYM_DATA, {\n${JSON.stringify(GAME)}: [\n${bosses.map(b => '  ' + JSON.stringify(b)).join(',\n')}\n]\n});`);
put('typedata-insurgence.js', `// Custom Megas and their types (wiki, "Mega Evolution"), for reference only:\n${comment(megas)}\n\n// Delta species and forms the shared lists lack, and the sprite each one borrows.\n// Load after typedata.js and typedata-rr.js (which declares EXTRA_SPRITE_IDS), before dexdata.js.\nfor (const [n, t] of Object.entries(${JSON.stringify(types)})) if (!POKEMON_TYPES[n]) POKEMON_TYPES[n] = t;\nObject.assign(EXTRA_SPRITE_IDS, ${JSON.stringify(sprites)});`);

const mons = bosses.flatMap(b => b.teams.flatMap(t => t.team));
console.log(wildCount, 'areas,', routes.length - wildCount, 'gifts/trades/statics/fossils,', bosses.length, 'fights,', bosses.reduce((n, b) => n + b.teams.length, 0), 'teams,', mons.length, 'team Pokémon');
console.log('methods:', [...methods].join(', '));
console.log('added from the Hidden Grotto page:', grottoAdded.join('; ') || 'nothing');
console.log('added from the species list page:', listAdded.join('; ') || 'nothing');
console.log('areas without an order entry:', [...areas.keys()].filter(p => !order.includes(p)).join(', ') || 'none');
console.log('custom Megas recorded:', megas.length);
console.log('types added:', Object.keys(types).filter(n => !DELTAS.has(n)).join(', '), '+', DELTAS.size, 'Delta');
