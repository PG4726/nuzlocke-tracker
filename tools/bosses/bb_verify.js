// Second check of the Blaze Black / Volt White blocks. Loads the site files as the browser does and looks every
// entry up in the sources again. Shares no code with bb_build.py.
//   node tools/bosses/bb_verify.js <documentation folder> <bb.js>
// Sources: see bb_build.py. Both are read as text and never run.
const fs = require('fs'), path = require('path'), vm = require('vm');
const [DOCS, CALC] = process.argv.slice(2);
if (!CALC) { console.error('Usage: node tools/bosses/bb_verify.js <documentation folder> <bb.js>'); process.exit(2); }

const page = vm.createContext({});
vm.runInContext('var GAME_DATA = {}, GYM_DATA = {};\n' + ['gamedata-romhacks.js', 'gymdata-romhacks.js', 'typedata.js']
  .map(f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8').replace(/^const /gm, 'var ')).join('\n;\n'), page);

const key = s => String(s || '').toLowerCase().replace('♀', 'f').replace('♂', 'm').replace(/[^a-z0-9]/g, '');
const GAMES = ['Blaze Black', 'Volt White'], fails = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);

// ─── Wild areas and standing legendaries ───
const doc = fs.readFileSync(path.join(DOCS, 'Wild Pokemon.txt'), 'utf8').replace(/\r/g, '').replace(/’/g, "'");
const named = s => key(s.trim().replace(/^Nidoran M$/, 'Nidoran♂').replace(/^Nidoran F$/, 'Nidoran♀'));
const wild = {}, legends = [];
let area = null;
const lines = doc.split('\n').map(l => l.trim());
lines.forEach((l, i) => {
  if (/^=+$/.test(l)) { area = null; return; }
  if (!area && l && lines.slice(0, i).some(x => /^=+$/.test(x))) area = l;
  const legend = /^(.+), Level (\d+)$/.exec(l);
  if (legend) {
    const where = lines[i + 1], share = /, 1%\.?$/.test(lines[i + 2] || '');
    const version = GAMES.find(g => where.includes(g));
    if (share) (wild[where.split(',')[0].replace(/\.$/, '')] ||= []).push([named(legend[1]), version]);
    else legends.push([legend[1], legend[2], version]);
    return;
  }
  if (area && !l.startsWith('*')) for (const m of l.matchAll(/(?:^|[:,]\s*)([^,:()]+) \(\d+%\)/g)) (wild[area] ||= []).push([named(m[1])]);
});

let areas = 0, entries = 0;
for (const game of GAMES) {
  const routes = page.GAME_DATA[game].routes;
  if (new Set(routes.map(r => r.name)).size !== routes.length) fail(game, 'two areas share a name');
  routes.flatMap(r => r.encounters).forEach(s => { if (!page.POKEMON_TYPES[s]) fail(game, `unknown species ${s}`); });
  const seen = new Set();
  for (const r of routes) {
    if (/ — /.test(r.name) || r.name === 'White Forest') continue;
    seen.add(r.name); areas++;
    const want = new Set((wild[r.name] || []).filter(([, v]) => !v || v === game).map(([s]) => s));
    const got = r.encounters.map(key);
    entries += got.length;
    for (const s of want) if (!got.includes(s)) fail(`${game}, ${r.name}`, `missing ${s}`);
    for (const s of got) if (!want.has(s)) fail(`${game}, ${r.name}`, `${s} is not in the document`);
  }
  for (const name of Object.keys(wild)) if (!seen.has(name) && wild[name].some(([, v]) => !v || v === game)) fail(game, `area missing: ${name}`);
  for (const [species, level, version] of legends) {
    if (version && version !== game) continue;
    if (!routes.some(r => r.name.startsWith(`Static — ${species} (`) && r.levels === level)) fail(game, `no static ${species} at level ${level}`);
  }
}

// ─── Bosses ───
const text = fs.readFileSync(CALC, 'utf8');
const trainers = {};
for (const [species, sets] of Object.entries(JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)).formatted_sets))
  for (const s of Object.values(sets)) (trainers[s.tr_id] ||= []).push({ ...s, species });
const teamKey = t => t.map(m => `${key(m.species)} ${m.level}`).sort().join();
const byTeam = {};
Object.values(trainers).forEach(t => (byTeam[teamKey(t)] ||= []).push(t));

// Does this site Pokemon agree with this game Pokemon, apart from what its note says is unconfirmed?
function agrees(m, g) {
  const moves = g.moves.filter(x => x.replace(/-/g, '')).map(key), mine = m.moves.map(key), note = m.note || '';
  if (key(m.species) !== key(g.species) || m.level !== g.level) return false;
  if (mine.some(x => !moves.includes(x))) return false;
  if (mine.length !== moves.length && !/Move unconfirmed/.test(note)) return false;
  if (m.ability && g.ability && key(m.ability) !== key(g.ability) && !/Froslass|Eelektross/.test(m.species)) return false;
  const item = g.item && g.item !== 'None' ? g.item.replace('�', "'") : '—';
  if (m.held === undefined ? !/Item unconfirmed/.test(note) : key(m.held) !== key(item)) return false;
  return true;
}

let mons = 0;
for (const game of GAMES) {
  const seen = new Set();
  for (const boss of page.GYM_DATA[game]) {
    const id = `${boss.name}|${boss.title}|${boss.location}`;
    if (seen.has(id)) fail(game, `boss listed twice: ${id}`);
    seen.add(id);
    for (const t of boss.teams) {
      const where = `${game}, ${boss.name}, ${boss.location}`;
      mons += t.team.length;
      const ok = (byTeam[teamKey(t.team)] || []).some(g => {
        const left = [...g];
        return t.team.every(m => { const i = left.findIndex(s => agrees(m, s)); return i >= 0 && left.splice(i, 1); });
      });
      if (!ok) fail(where, `no trainer in the game file has this team: ${t.team.map(m => m.species)}`);
      t.team.forEach(m => { if (!page.POKEMON_TYPES[m.species]) fail(where, `unknown species ${m.species}`); });
    }
  }
}

if (fails.length) { console.error(`${fails.length} failed:\n  ${fails.slice(0, 60).join('\n  ')}`); process.exit(1); }
console.log(`OK: ${areas} wild areas with ${entries} species entries and ${mons} boss Pokemon match (both versions together).`);
