// Second check of the Sacred Gold / Storm Silver blocks. Loads the site files as the browser does and looks every
// entry up in the sources again. Shares no code with sg_build.py.
//   node tools/bosses/sg_verify.js <documentation folder> <sgss.js>
// Sources: see sg_build.py. Both are read as text and never run.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [DOCS, CALC] = process.argv.slice(2);
if (!CALC) { console.error('Usage: node tools/bosses/sg_verify.js <documentation folder> <sgss.js>'); process.exit(2); }

const page = vm.createContext({});
vm.runInContext('var GAME_DATA = {}, GYM_DATA = {};\n' + ['gamedata-romhacks.js', 'gymdata-romhacks.js', 'typedata.js']
  .map(f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8').replace(/^const /gm, 'var ')).join('\n;\n'), page);

const read = f => fs.readFileSync(path.join(DOCS, f), 'utf8').replace(/\r/g, '').replace(/’/g, "'");
const key = s => String(s || '').toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const GAMES = ['Sacred Gold', 'Storm Silver'], fails = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);

// ─── Wild areas ───
// The document's sections: a title line followed by its "Wild Levels" line. Every Pokemon name found anywhere
// in a section belongs to that area, whatever its method.
const lines = read('Pokemon Locations.txt').split('\n').map(l => l.trim());
const sections = [];
for (let i = lines.indexOf('Encounters') + 2; i < lines.length; i++) {
  if (/Wild Levels:/.test(lines[i + 1] || '') && lines[i] && !/Wild Levels/.test(lines[i])) sections.push({ title: lines[i], body: [] });
  else if (sections.length) sections[sections.length - 1].body.push(lines[i]);
}
const areaOf = title => {
  if (/^Bell Tower/.test(title)) return 'Bell Tower';
  if (/^Mt\. Silver/.test(title)) return /Outside/.test(title) ? 'Mt. Silver' : 'Mt. Silver Cave';
  const base = title.replace(/ *\[.*/, ''), route = /^Route (\d+)$/.exec(base);
  const kanto = route ? route[1] <= 28 : /^(Mt\. Moon|Rock Tunnel|Seafoam Islands|Victory Road|Cerulean Cave|Viridian Forest|Diglett's Cave)$/.test(base);
  return base + (kanto ? ' (Kanto)' : '');
};
const species = Object.keys(page.POKEMON_TYPES);
const pattern = name => new RegExp(`(?<![A-Za-z0-9-])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9-])`);
const NAMES = species.map(s => [s, pattern(s.replace('♀', ' F').replace('♂', ' M'))]);
const doc = {};
for (const s of sections) {
  const a = doc[areaOf(s.title)] ||= { names: new Set(), marked: { SG: new Set(), SS: new Set() }, plain: new Set(), levels: {} };
  const text = s.body.filter(l => !/Wild Levels|Bug Catching|Bell Tower|Waterfall/.test(l)).join(' ');
  for (const [name, re] of NAMES) if (re.test(text)) a.names.add(name);
  // "X [SG], Y [SS]", "X (SG), Y (SS), Z (SG/SS)" and "A, B (SG) / C, D (SS)". A name is kept out of the other
  // version only if the document never gives it without a mark.
  const rest = text.replace(/((?:[A-Z][A-Za-z]+, )*)([A-Z][A-Za-z]+) [[(](SG|SS)[\])]/g, (all, before, last, mark) => {
    [...before.split(', ').filter(Boolean), last].forEach(n => a.marked[mark].add(n));
    return '';
  });
  for (const [name, re] of NAMES) if (re.test(rest)) a.plain.add(name);
}
// levels: every "Wild Levels" line, which sits right under its title
for (let i = 0; i < lines.length; i++) {
  const r = /^(Sacred Gold |Storm Silver )?Wild Levels: (\d+) *[-–] *(\d+)/.exec(lines[i]);
  if (!r) continue;
  let t = i - 1;
  while (/Wild Levels/.test(lines[t])) t--;
  for (const g of GAMES) if (!r[1] || r[1].trim() === g) (doc[areaOf(lines[t])].levels[g] ||= []).push(+r[2], +r[3]);
}
for (const r of ['Route 40', 'Route 41']) doc[r].names.add('Phione');   // "Special Events": 2% on their water

let areas = 0, entries = 0;
GAMES.forEach((game, g) => {
  const routes = page.GAME_DATA[game].routes;
  const names = routes.map(r => r.name);
  if (new Set(names).size !== names.length) fail(game, 'two areas share a name');
  routes.flatMap(r => r.encounters).forEach(s => { if (!page.POKEMON_TYPES[s]) fail(game, `unknown species ${s}`); });
  for (const name of Object.keys(doc)) if (!names.includes(name)) fail(game, `area missing: ${name}`);
  for (const r of routes) {
    if (/ — /.test(r.name)) continue;
    const d = doc[r.name];
    if (!d) { fail(game, `area not in the document: ${r.name}`); continue; }
    areas++;
    entries += r.encounters.length;
    const other = d.marked[g ? 'SG' : 'SS'], mine = d.marked[g ? 'SS' : 'SG'];
    const want = [...d.names].filter(n => !other.has(n) || mine.has(n) || d.plain.has(n));
    for (const s of want) if (!r.encounters.includes(s)) fail(`${game}, ${r.name}`, `missing ${s}`);
    for (const s of r.encounters) if (!want.includes(s)) fail(`${game}, ${r.name}`, `${s} is not in the document`);
    const lv = d.levels[game], range = lv && `${Math.min(...lv)}-${Math.max(...lv)}`;
    if (r.levels !== range) fail(`${game}, ${r.name}`, `levels ${r.levels}, document ${range}`);
  }
});

// ─── Gifts, statics, legendaries: every level must be one the events document gives for that Pokemon ───
const events = read('Special Events.txt').replace(/\s+/g, ' ');
// Levels the document leaves to the base game: the Johto starters, and the beasts ("exactly the same")
const FROM_BASE = ['Chikorita', 'Cyndaquil', 'Totodile', 'Raikou', 'Entei', 'Suicune'];
let gifts = 0;
for (const game of GAMES) {
  for (const r of page.GAME_DATA[game].routes.filter(r => / — /.test(r.name))) {
    gifts++;
    if (!r.levels || r.encounters.every(s => FROM_BASE.includes(s))) continue;
    for (const s of r.encounters) {
      const at = [...events.matchAll(new RegExp(s, 'gi'))].map(m => m.index);
      const near = at.some(i => new RegExp(`Level ${r.levels}\\b`).test(events.slice(Math.max(0, i - 700), i + 900)));
      if (!near) fail(`${game}, ${r.name}`, `level ${r.levels} is not near ${s} in the events document`);
    }
  }
}

// ─── Bosses ───
const text = fs.readFileSync(CALC, 'utf8');
const trainers = {};
for (const [name, sets] of Object.entries(JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)).formatted_sets))
  for (const [title, s] of Object.entries(sets)) (trainers[s.tr_id] ||= { title, team: [] }).team.push({ ...s, species: name });
const teamKey = t => t.map(m => `${key(m.species)} ${m.level}`).sort().join();

// Does this site Pokemon agree with this game Pokemon, apart from what its note says is unconfirmed?
function agrees(m, g) {
  const moves = g.moves.filter(x => x.replace(/-/g, '')).map(key), mine = m.moves.map(key), note = m.note || '';
  if (key(m.species) !== key(g.species) || m.level !== g.level) return false;
  if (mine.some(x => !moves.includes(x))) return false;
  if (mine.length !== moves.length && !/Move unconfirmed/.test(note)) return false;
  if (g.ability && g.ability !== '-' && (m.ability ? m.ability !== g.ability : !/Ability unconfirmed/.test(note))) return false;
  const item = g.item && g.item !== 'None' ? g.item : '—';
  if (m.held === undefined ? !/Item unconfirmed/.test(note) : key(m.held) !== key(item)) return false;
  return !m.nature || m.nature === g.nature;
}

let mons = 0;
const used = new Set();
const bosses = page.GYM_DATA['Sacred Gold'];
if (page.GYM_DATA['Storm Silver'] !== bosses) fail('Storm Silver', 'its bosses are not the shared list');
const seen = new Set();
for (const boss of bosses) {
  const id = `${boss.name}|${boss.title}|${boss.location}`;
  if (seen.has(id)) fail('bosses', `listed twice: ${id}`);
  seen.add(id);
  for (const t of boss.teams) {
    mons += t.team.length;
    t.team.forEach(m => { if (!page.POKEMON_TYPES[m.species]) fail(id, `unknown species ${m.species}`); });
    // one trainer, or (the Kimono Girls) several trainers of one Pokemon each
    const left = [...t.team];
    const take = (tid, tr) => {
      const pool = [...left];
      const found = tr.team.every(g => { const i = pool.findIndex(m => agrees(m, g)); return i >= 0 && pool.splice(i, 1); });
      if (found) { left.length = 0; left.push(...pool); used.add(+tid); }
      return found;
    };
    const whole = Object.entries(trainers).find(([, tr]) => teamKey(tr.team) === teamKey(t.team) && take(0, { team: tr.team }));
    if (whole) { used.add(+whole[0]); left.length = 0; }
    else if (boss.name === 'Kimono Girls') Object.entries(trainers).filter(([, tr]) => /Kimono/.test(tr.title)).forEach(([tid, tr]) => take(tid, tr));
    if (left.length) fail(id, `no trainer in the game file has: ${left.map(m => `${m.species} ${m.level}`)}`);
  }
}
// Every named trainer of the game file is on the site. 265 is a second copy of the first rival fight (495 to 497).
const NAMED = /Leader|Elite Four|Champion|Rival|Executive|Rocket Boss|Pkmn Trainer (Red|Lyra|Ethan)|Mystery Man|Kimono/;
for (const [tid, tr] of Object.entries(trainers))
  if (NAMED.test(tr.title) && tr.team.some(m => m.level > 1) && !used.has(+tid) && +tid !== 265 && tr.team.length)
    fail('bosses', `not on the site: trainer ${tid} ${tr.title} (${tr.team.map(m => `${m.species} ${m.level}`)})`);

if (fails.length) { console.error(`${fails.length} failed:\n  ${fails.slice(0, 60).join('\n  ')}`); process.exit(1); }
console.log(`OK: ${areas} wild areas with ${entries} species entries and ${gifts} gift/static lines (both versions together); ${bosses.length} bosses with ${mons} Pokemon.`);
