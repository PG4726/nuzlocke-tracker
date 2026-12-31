// Second check on the built Unbound data, reading the sources a different way from ub_build.js.
//   node tools/bosses/ub_verify.js unbound.js encounters.json sheets/
// Teams: the calculator file is cut into raw text pieces at each "level": (no JSON parsing).
// Areas: compared with the location guide's own wild tabs, which ub_build.js never reads.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { Dex } = require('@pkmn/dex');
const [calcFile, encFile, sheetDir] = process.argv.slice(2);
const pub = path.join(__dirname, '../../public');
const key = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const read = f => fs.readFileSync(path.join(pub, f), 'utf8');
// our own built files are safe to run
const built = {};
vm.runInNewContext(`var GAME_DATA = {}, GYM_DATA = {};\n${read('gamedata-ub.js')}\n${read('gymdata-ub.js')}\nout.g = GAME_DATA; out.b = GYM_DATA;`, { out: built });
const areas = built.g['Pokémon Unbound'].routes, bosses = built.b['Pokémon Unbound'];
const problems = [];

// ── Teams against the calculator text ──
const MODES = ['difficult', 'expert', 'insane'];
const text = fs.readFileSync(calcFile, 'utf8');
const starts = MODES.map(m => [m, text.indexOf(`formatted_sets["${m}"]`)]);
const CAPS = [20, 26, 32, 36, 40, 45, 52, 57, 61, 75];
let checked = 0, fromSheet = 0;
for (const [mode, at] of starts) {
  if (at < 0) throw new Error('no section for ' + mode);
  const end = Math.min(text.length, ...starts.map(s => s[1]).filter(n => n > at));
  const pieces = text.slice(at, end).split('"level":').slice(1);
  const have = new Set(pieces.map(p => {
    const moves = /"moves":\[([^\]]*)\]/.exec(p);
    return moves && `${parseInt(p, 10)}|${moves[1].split(',').map(key).filter(x => x && x !== 'nomove').sort().join()}`;
  }));
  let cap = 0;
  for (const b of bosses) for (const t of b.teams.filter(t => t.modes[0] === mode)) {
    if (!CAPS.includes(t.cap)) problems.push(`${mode} ${b.name} (${b.location}): cap ${t.cap} is not in the list`);
    if (t.cap < cap) problems.push(`${mode} ${b.name} (${b.location}): cap goes down`);
    cap = t.cap;
    for (const m of t.team) {
      // item and move spellings the build corrects do not matter here: keys drop case and punctuation
      if (have.has(`${m.level}|${m.moves.map(key).sort().join()}`)) checked++;
      else { fromSheet++; console.log(`  not in calculator text: ${mode} ${b.name} (${b.location}) ${m.species} Lv.${m.level}`); }
    }
  }
}
console.log(`teams: ${checked} slots found in the calculator text, ${fromSheet} not (sheet only)`);

// ── Areas against the location guide's wild tabs ──
const loc = JSON.parse(fs.readFileSync(path.join(sheetDir, 'loc.json'), 'utf8'));
const species = raw => {
  let n = raw.replace(/\(.*?\)|\*/g, '').replace(/♂️?/, '-M').replace(/♀️?/, '-F').trim().replace(/^Nidoran-M$/, 'Nidoran-M').replace(/^(Alolan|Galarian|Hisuian) (.+)$/, (_, r, n) => `${n}-${r.replace(/n$/, '')}`);
  const s = Dex.species.get(n);
  return s.exists ? s.baseSpecies : null;
};
const guide = new Map();
for (const tab of ['Grass & Cave Encounters', 'Surfing, Fishing, Rock Smash']) {
  const rows = loc[tab], head = rows.findIndex(r => r[0] === 'Route 1' || r[0] === 'Route 2'), extra = [];
  const col = rows[head].map(v => (v || '').trim());   // area names sit in this one row; other labels are floors or methods
  for (const row of rows.slice(head + 1)) {
    if (/Location Guide/.test(row[0] || '')) break;
    row.forEach((cell, c) => {
      const v = (cell || '').trim();
      if (!v) return;
      if (/^(Swarm|Special Encounter)s?$/i.test(v)) { extra[c] = true; return; }
      const s = species(v);
      if (!s) { extra[c] = false; return; }
      if (extra[c] || !col[c]) return;
      (guide.get(col[c]) || guide.set(col[c], new Set()).get(col[c])).add(s);
    });
  }
}
const enc = fs.readFileSync(encFile, 'utf8');
const ours = new Map(areas.filter(a => !a.name.includes(':')).map(a => [key(a.name), new Set(a.encounters.map(x => species(x) || x))]));
const all = new Set([...ours.values()].flatMap(s => [...s]));
const missing = [], differ = [];
for (const [area, set] of guide) {
  const mine = ours.get(key(area));
  if (!mine) { missing.push(`${area}: ${[...set].join(', ')}`); continue; }
  const gone = [...set].filter(x => !mine.has(x));
  if (gone.length) differ.push(`${area}: ${gone.join(', ')}`);
}
console.log(`areas: ${guide.size} in the guide, ${ours.size} built, ${(enc.match(/"mapName": "Unknown"/g) || []).length} unnamed maps skipped`);
console.log(`GUIDE AREAS WITH NO BUILT AREA OF THAT NAME (${missing.length})\n ` + missing.join('\n '));
console.log(`GUIDE LISTS, BUILT AREA LACKS (${differ.length})\n ` + differ.join('\n '));
console.log(`BUILT AREAS THE GUIDE DOES NOT NAME\n ` + areas.filter(a => !a.name.includes(':') && ![...guide.keys()].some(g => key(g) === key(a.name))).map(a => a.name).join(', '));
if (problems.length) { console.log('PROBLEMS\n ' + problems.join('\n ')); process.exit(1); }
console.log(`all ${all.size} wild species read, caps in order`);
