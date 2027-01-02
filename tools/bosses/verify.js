// Third check: load the finished site files exactly as the browser does, turn every entry back
// into the line it came from, and look that line up in Drayano's documents. Shares no code with build.py.
//   node verify.js <redux documentation folder> <renegade platinum documentation folder> <rp.js>
// rp.js (backups/ in github.com/hzla/Dynamic-Calc-decomps) is needed for the fights whose moves come from the game.
const fs = require('fs'), path = require('path');
const [rx, rp, calc] = process.argv.slice(2), pub = path.join(__dirname, '../../public');
const load = files => new Function(files.map(f => fs.readFileSync(path.join(pub, f), 'utf8')).join('\n') +
  '\nreturn { GYM_DATA, GAME_DATA, POKEMON_TYPES, TYPE_CHANGES };')();
const S = load(['gamedata.js', 'gymdata.js', 'gymdata-redux.js', 'gymdata-renplat.js', 'gamedata-romhacks.js', 'gamedata-renplat.js', 'typedata.js', 'typechanges.js']);
const read = (d, f) => fs.readFileSync(path.join(d, f), 'utf8').split('\n').map(l => l.trimEnd());
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };

// Redux: "Species [Ability], lv.N @Item: moves"
const doc = read(rx, 'Trainer Changes.txt'), count = new Map();
const from = doc.indexOf('Route 20'), to = doc.indexOf('The Postgame');
doc.slice(from, to).forEach(l => count.set(l, (count.get(l) || 0) + 1));
const used = new Map(); let n = 0; const corrected = [];
const bosses = S.GYM_DATA['Blaze Black 2 Redux'];
const white = S.GYM_DATA['Volt White 2 Redux'].filter(b => b.name === 'White Kyurem');
[...bosses, ...white].forEach(b => b.teams.forEach(t => t.team.forEach(m => {
  n++;
  const line = lv => `${m.species} [${m.ability}], lv.${lv}${m.held ? ' @' + m.held : ''}: ${m.moves.join(', ')}`;
  let l = line(m.level);
  if (!count.has(l)) {
    const lv = [...Array(100).keys()].find(x => count.has(line(x)));
    if (lv === undefined) return fail(`${b.name}: ${l}`);
    corrected.push(`${b.name}, ${b.location}: ${m.species} document ${lv}, site ${m.level}`); l = line(lv);
  }
  used.set(l, (used.get(l) || 0) + 1);
})));
// Every line under a crowned heading has to be on the site.
let on = false, partner = false, want = 0;
doc.slice(from, to).forEach(l => {
  if (/^[●○]/.test(l) || l.startsWith('Victini Guardian')) { on = /[♕♛]/.test(l) || l.startsWith('Victini'); partner = false; return; }
  if (/^Partner/.test(l)) partner = true;
  if (/^~|^\+\+\+/.test(l)) on = false;
  if (on && !partner && /\], lv\.\d+/.test(l)) { want++; if (!used.has(l)) fail('missing from site: ' + l); }
});
console.log(`Redux: ${n} Pokémon found in the document, ${want} crowned-boss lines all present`);
console.log(`  levels changed on purpose: ${corrected.length}\n   ` + corrected.join('\n    '));

// Redux: the document's own Challenge level-cap list against the levels the site shows.
const top = (b, mode) => Math.max(...b.teams.filter(t => t.modes.includes(mode)).flatMap(t => t.team.map(m => m.level + ((t.shift || {})[mode] || 0))));
const list = doc.slice(doc.findIndex(l => l.startsWith('● 11 Hugh')), doc.findIndex(l => l.startsWith('● 78 '))).map(l => l.match(/^[●○] (\d+) (\w+)/)).filter(Boolean);
const pool = bosses.map(b => [b.name, b.teams.some(t => t.modes.includes('challenge')) ? top(b, 'challenge') : 0]);
list.forEach(([, lv, who]) => {
  who = { Subway: 'Ingo', Brycen: 'Brycen' }[who] || who;
  const i = pool.findIndex(([nm, x]) => nm.startsWith(who) && x == lv);
  if (i >= 0) pool.splice(i, 1); else console.log(`  cap list says ${who} ${lv}; site has ${pool.filter(p => p[0].startsWith(who)).map(p => p[1])}`);
});

// Renegade Platinum bosses: "Species (Lv. N) @ Item / Nature / Ability / moves"
const tidy = l => l.replace(/\s*\(!\)/g, '').replace(/, 0 IV\)/, ')').replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim();
const td = read(rp, 'Trainer Pokemon.txt'), det = new Set(td.filter(l => / @ /.test(l)).map(tidy)), rows = td.map(l => l.replace(/\s+/g, ' '));
const seen = new Set(); let r = 0, short = 0, fromGame = 0;
// The game's trainers, each as a list of "Species level | ability | item | nature | moves"
const plain = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const monKey = (species, m, item) => [plain(species.replace(/^Rotom-.*/, 'Rotom')), m.level, plain(m.ability), plain(item === 'None' ? '' : item),
  m.nature, (m.moves || []).filter(x => x.replace(/-/g, '')).map(plain).sort()].join('|');
const text = fs.readFileSync(calc, 'utf8'), trainers = {};
for (const [species, named] of Object.entries(JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)).formatted_sets))
  for (const s of Object.values(named)) (trainers[s.tr_id] ||= []).push(monKey(species, s, s.item));
const teamsInGame = new Set(Object.values(trainers).map(t => t.sort().join(';')));
S.GYM_DATA['Renegade Platinum'].forEach(b => b.teams.forEach(t => {
  const row = t.team.map(m => `${m.species} Lv. ${m.level}`).join(', ');
  if (!rows.some(l => l.endsWith(' ' + row))) fail(`${b.name}, ${b.location}: no summary row "${row}"`);
  if ((t.notes || []).some(x => /from the game file/.test(x))) {
    fromGame += t.team.length;
    const key = t.team.map(m => monKey(m.species, m, m.held || '')).sort().join(';');
    if (!teamsInGame.has(key)) fail(`${b.name}, ${b.location}: the game file has no trainer with this team "${row}"`);
    return;
  }
  t.team.forEach(m => {
    if (!m.moves) { short++; return; }
    r++;
    const l = `${m.species} (Lv. ${m.level}) @ ${m.held || 'None'} / ${m.nature || '?'} / ${m.ability} / ${m.moves.join(', ')}`;
    if (det.has(l)) seen.add(l); else fail(`${b.name}, ${b.location}: ${l}`);
  });
}));
det.forEach(l => { if (!seen.has(l)) fail('missing from site: ' + l); });
console.log(`Renegade Platinum bosses: ${r} Pokémon with full details, ${fromGame} with details from the game file, ${short} with species and level only; all ${det.size} detail lines used`);

// Renegade Platinum areas: every "Name (N%)" in the document, area by area.
const wd = read(rp, 'Wild Pokemon.txt'); const want2 = {}; let area = null;
wd.forEach((l, i) => {
  if (/^(Wild )?Levels?:/.test(wd[i + 1] || '')) { area = l.split(' ~ ')[0].trim(); want2[area] ||= new Set(); return; }
  if (!area || !/%\)/.test(l)) return;
  for (const m of l.matchAll(/(?:^\S+(?: \S+)?\s{2,}|, )([^,(]+) \(\d+%\)/g)) want2[area].add(m[1]);
});
const routes = S.GAME_DATA['Renegade Platinum'].routes; let pairs = 0;
Object.entries(want2).forEach(([a, set]) => {
  const e = routes.find(x => x.name === a); if (!e) return fail('no area ' + a);
  if ([...set].sort().join() !== [...e.encounters].sort().join()) fail(`${a}: ${[...set]} / ${e.encounters}`);
  pairs += set.size;
});
console.log(`Renegade Platinum areas: ${Object.keys(want2).length} areas, ${pairs} species entries match`);
const names = routes.map(x => x.name); if (new Set(names).size !== names.length) fail('duplicate area names');

// Every species needs a type entry, or the guide would show it blank.

const all = new Set([...bosses, ...white, ...S.GYM_DATA['Renegade Platinum']].flatMap(b => b.teams.flatMap(t => t.team.map(m => m.species))).concat(routes.flatMap(x => x.encounters)));
all.forEach(s => { if (!S.POKEMON_TYPES[s]) fail('no types for ' + s); });
['Renegade Platinum', 'Blaze Black 2 Redux'].forEach(g => Object.keys(S.TYPE_CHANGES[g]).forEach(s => { if (!S.POKEMON_TYPES[s]) fail('type change for unknown ' + s); }));
console.log(bad ? `${bad} problems` : 'No problems'); process.exit(bad ? 1 : 0);
