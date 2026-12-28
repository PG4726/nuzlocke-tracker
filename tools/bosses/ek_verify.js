// Reads the two documents and the game file again, in a different way from ek_build.py, and compares them with the site.
//   node ek_verify.js <mastersheet.txt> <encounters.txt> <ek2.js>
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, '../../public');
const files = ['gamedata.js', 'gymdata.js', 'gymdata-ek.js', 'gamedata-ek.js', 'typedata.js', 'dexdata.js'];
const S = new Function(files.map(f => fs.readFileSync(path.join(pub, f), 'utf8')).join('\n') + '\nreturn { GYM_DATA, GAME_DATA, POKEMON_TYPES };')();
const [ms, lhb, raw] = process.argv.slice(2).map(f => fs.readFileSync(f, 'utf8').replace(/\\/g, ''));
let bad = 0; const fail = m => { bad++; console.log('  WRONG', m); };
const k = s => String(s || '').toLowerCase().replace(/♂/g, 'm').replace(/♀/g, 'f').replace(/[^a-z0-9]/g, '');
const same = { hijumpkick: 'highjumpkick', faintattack: 'feintattack', xscissors: 'xscissor', girafirig: 'girafarig' };
const n = s => { s = k(s); return same[s] || s.replace(/^hp(?=[a-z])/, 'hiddenpower').replace('hiddenpowerfight', 'hiddenpowerfighting').replace('fightinging', 'fighting'); };

// Bosses: the exact line must be in the Mastersheet, and without a note it must also match the game file.
const lines = new Set(ms.split('\n').map(l => {
  const m = /^(.+?)(?:\([mf]\))? ?Lv\. ?(\d+)(?:\([mf]\))?[:;]? *(?:@([^:;]+)[:;])?[: ]*(.*)$/.exec(l.trim());
  if (!m) return '';
  const nature = (/\[[^\]]*?([A-Z][a-z]+)\]/.exec(m[4]) || [])[1] || '';
  return [n(m[1]), m[2], n(m[3]), nature, m[4].replace(/\[.*$| \+\d+$/g, '').split(',').map(n).filter(Boolean).sort()].join('|');
}));
const sets = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)).formatted_sets;
let mons = 0, noted = 0, gameOnly = 0;
S.GYM_DATA['Emerald Kaizo'].forEach(b => b.teams.forEach(t => t.team.forEach(m => {
  mons++;
  const own = [n(m.species), m.level, n(m.held), m.nature || '', m.moves.map(n).sort()].join('|');
  if ((t.notes || []).some(x => x.startsWith('From the game file only'))) gameOnly++;
  else if (!lines.has(own) && !lines.has(own.replace('deoxysattack', 'deoxysf'))) fail(`${b.name}: ${own} is not a line in the Mastersheet`);
  if (m.note) { noted++; return; }
  if ((t.notes || []).some(x => x.startsWith('Not in the game file'))) return;
  const hit = Object.entries(sets).filter(([s]) => n(s) === n(m.species) || s.split('-')[0] === m.species).flatMap(([, v]) => Object.values(v)).some(g =>
    g.level === m.level && n(g.item) === n(m.held) && (!m.nature || g.nature === m.nature) && g.ability === m.ability && g.moves.filter(x => x && x !== '(No Move)').map(n).sort().join() === m.moves.map(n).sort().join());
  if (!hit) fail(`${b.name}: ${own} is not in the game file`);
  if (!S.POKEMON_TYPES[m.species]) fail('no types for ' + m.species);
})));
console.log(`${mons} boss Pokémon: ${gameOnly} from the game file only, ${noted} with a difference noted`);

// Wild: every "20% Name" or "Name 20%" anywhere in either document has to be on the site, and nothing else.
const grab = (text, re) => new Set([...text.matchAll(re)].map(m => n(m[1])));
const want = new Set([...grab(ms, /\d+% ?([A-Za-z0-9.'’ ]+?(?:\([mf]\))?)(?=,|$|\s*\d+%| *\n)/gm), ...grab(lhb, /([A-Z][A-Za-z0-9.'’ -]*?(?: ?\([mf]\))?) \d+%/g)]);
const R = S.GAME_DATA['Emerald Kaizo'].routes;
const have = new Set(R.flatMap(r => r.encounters).map(n));
want.forEach(s => { if (!have.has(s)) fail(`wild ${s} is missing`); });
have.forEach(s => { if (!want.has(s) && !['treecko', 'torchic', 'mudkip', 'wynaut', 'castform'].includes(s)) fail(`wild ${s} is in neither document`); });
R.forEach(r => { if (new Set(r.encounters).size !== r.encounters.length) fail('twice in ' + r.name); r.encounters.forEach(e => { if (!S.POKEMON_TYPES[e]) fail('no types for ' + e); }); });
if (new Set(R.map(r => r.name)).size !== R.length) fail('an area is listed twice');
// Area by area against the Mastersheet
let area = '', pairs = 0;
const L = ms.split('\n').map(x => x.trim()).filter(Boolean);
L.forEach((l, i) => {
  if (/^-{5,}$/.test(L[i - 1]) && /^-{5,}$/.test(L[i + 1]) && !l.includes('%')) area = l.replace(/ \(.*/, '');
  if (!/\(\d+(-\d+)?\) ?:.*%/.test(l)) return;
  const here = R.filter(r => r.name === area || r.name === 'Team ' + area || r.name.startsWith(area + ','));
  if (!here.length) return fail('no area ' + area);
  [...l.matchAll(/\d+% ?([A-Za-z0-9.'’ ]+?(?:\([mf]\))?)(?=,|$)/g)].forEach(m => { pairs++; if (!here.some(r => r.encounters.some(e => n(e) === n(m[1])))) fail(`${area}: ${m[1]}`); });
});
console.log(`${pairs} slots in the Mastersheet's tables checked area by area, ${have.size} species`);
console.log(bad ? `${bad} problems` : 'All good'); process.exitCode = bad ? 1 : 0;
