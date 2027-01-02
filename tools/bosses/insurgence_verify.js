// Second check of the Pokémon Insurgence data against what insurgence_build.js did not build it from.
//
//   node tools/bosses/insurgence_verify.js <source folder made by insurgence_build.js --fetch>
//
//   builds.txt    trainer Pokémon read out of the game's trainers.dat (pok-insurgence-save-editor)
//   leagues.txt, routes.txt
//                 domtronn/nuzlocke.data, typed up from the wiki earlier (not independent of the wiki, only of this parser)
//   wiki.json     the wiki's own species list page and move pages
// Exit code 1: a broken file (unknown name, duplicate, missing picture). Differences between sources are only listed.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { templates, clean, plain, GAME } = require('./insurgence_build.js');
const { Dex } = require(process.env.PKMN_DEX || '@pkmn/dex');
const dir = process.argv[2];
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const pub = path.join(__dirname, '../../public');
const wiki = JSON.parse(read('wiki.json'));

// ── The site files as the page would load them ──
const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="\/?([^"?]+\.js)[^"]*"/g)].map(m => m[1]).filter(f => /^(gamedata|gymdata|badgedata|typedata|typechanges)/.test(f));
for (const [after, f] of [['gymdata-ub.js', 'gymdata-insurgence.js'], ['gamedata-ub.js', 'gamedata-insurgence.js'], ['typedata-ub.js', 'typedata-insurgence.js']])
  if (!files.includes(f)) files.splice(files.indexOf(after) + 1, 0, f);
const site = {};
vm.createContext(site);
vm.runInContext(files.map(f => fs.readFileSync(path.join(pub, f), 'utf8')).join('\n;\n') + '\n;this.X = { GAME_DATA, GYM_DATA, POKEMON_TYPES, EXTRA_SPRITE_IDS };', site);
const { GAME_DATA, GYM_DATA, POKEMON_TYPES, EXTRA_SPRITE_IDS } = site.X;
const game = GAME_DATA[GAME], bosses = GYM_DATA[GAME];

let bad = 0;
const check = (label, list) => { bad += list.length; console.log(list.length ? 'FAIL' : 'ok  ', label, list.length ? `(${list.length}): ${list.slice(0, 8).join('; ')}` : ''); };
const dup = list => list.filter((x, i) => list.indexOf(x) !== i);
const mons = bosses.flatMap(b => b.teams.flatMap(t => t.team.map(m => ({ ...m, boss: b, t }))));
const species = [...new Set([...game.routes.flatMap(r => r.encounters), ...mons.map(m => m.species)])];
const gameMoves = new Set(read('moves.txt').split('\n').map(l => l.split('|')[1]).filter(Boolean).map(s => s.trim()));
console.log(`${game.routes.length} entries, ${species.length} species, ${bosses.length} fights, ${mons.length} team Pokémon`);
check('duplicate area names', dup(game.routes.map(r => r.name)));
check('a species twice in one area', game.routes.filter(r => dup(r.encounters).length).map(r => r.name));
// Taen is fought twice at the Perfection Base, so a repeat is a fight with the same teams too
check('duplicate fights', dup(bosses.map(b => `${b.name}@${b.location} ${JSON.stringify(b.teams)}`)).map(s => s.slice(0, 40)));
check('species without types', species.filter(s => !POKEMON_TYPES[s]));
check('species without a picture (UFI has none anywhere)', species.filter(s => s !== 'UFI' && !EXTRA_SPRITE_IDS[s.toLowerCase()] && !Dex.species.get(s).exists));
check('unknown moves', [...new Set(mons.flatMap(m => m.moves || []))].filter(m => !official(m) && !gameMoves.has(m)));
check('team sizes and levels', mons.filter(m => m.t.team.length > 6 || !(m.level >= 1 && m.level <= 120)).map(m => `${m.boss.name} ${m.species} ${m.level}`));
check('gym numbers', bosses.filter(b => /^Gym/.test(b.title)).map(b => b.title).join() === [1, 2, 3, 4, 5, 6, 7, 8].map(n => `Gym Leader ${n}`).join() ? [] : ['not 1-8 in order']);

// (Showdown answers to nicknames too: "Wildfire" is G-Max Wildfire to it)
function official(m) { const x = Dex.moves.get(m); return x.exists && x.name === m; }

// ── Names compared loosely: "delta-metagross" and "Delta Metagross (Ruin)" are one ──
const key = s => String(s).toLowerCase().replace(/\(.*?\)/g, '').replace(/♀/g, 'f').replace(/♂/g, 'm').replace(/é/g, 'e').replace(/[^a-z0-9]/g, '');
const loose = s => { const d = /^delta /i.test(s), x = Dex.species.get(s.replace(/^delta[ -]/i, '')); return (d ? 'delta' : '') + key(x.exists ? x.baseSpecies : s.replace(/^delta[ -]/i, '')); };

// ── 1. The wiki's list of where every species is found ──
const ALIAS = { 'holonundercave': 'holonlake', 'mountainouscave': 'holonmountain', 'mountroseint': 'mountrose', 'outercore': 'uppermantle',
  'torrengamecorner': 'roggantown', 'pokemonleaguepokkenforme': 'pokemonleague', 'sciencemission1': 'scientistsclub', 'starterpokemon': 'telnortown' };
const placeKey = s => { const k = key(plain(s).replace(/ Fossil$|Old Amber.*/, '')); return ALIAS[k] || k; };
const at = {};
for (const r of game.routes) {
  const m = / \(([^()]*(?:\([^()]*\))?)\)$/.exec(r.name);
  const place = placeKey(/ — /.test(r.name) ? m[1] : r.name);
  for (const s of r.encounters) (at[place] = at[place] || new Set()).add(loose(s));
}
const anywhere = new Set(species.map(loose));
const absent = [], elsewhere = [];
let listed = 0;
for (const t of templates(clean(wiki['Pokémon Locations'].text))) {
  if (t.name !== 'rdex') continue;
  const s = plain(t.pos[2]);
  // "Evolve only" and "Breeding only" are not places
  for (const where of plain(t.pos[0]).split(/,(?![^()]*\))/).map(x => x.trim())) {
    if (/Fossil|Old Amber|^Roaming|^Evolve|^Breeding/i.test(where) || !where) continue;
    listed++;
    if (!anywhere.has(loose(s))) absent.push(`${s} (${where})`);
    else if (!(at[placeKey(where)] || new Set()).has(loose(s))) elsewhere.push(`${s} (${where})`);
  }
}
console.log(`\nPokémon Locations page: ${listed} species-and-place pairs; ${absent.length} of a species found nowhere on the site, ${elsewhere.length} of a species the site has, but not at that place`);
console.log('  nowhere:', absent.join('; ') || 'none');
const byPlace = {};
for (const e of elsewhere) { const m = /^(.*?) \((.*)\)$/.exec(e); (byPlace[m[2]] = byPlace[m[2]] || []).push(m[1]); }
for (const [place, list] of Object.entries(byPlace)) console.log(`  not at ${place}: ${list.join(', ')}`);

// ── 2. nuzlocke.data areas ──
// It writes a Delta species under the base name ("beldum-ruin"), so the comparison ignores "Delta" and the variant
const bare = s => loose(s.replace(/^delta[ -]/i, '').replace(/[ -](ruin|spider|berry|cake|fairy|water|ground)$/i, '')).replace(/^delta/, '');
let same = 0; const diffs = [], unmatched = [];
const routeLines = read('routes.txt').split('\n').filter(l => /\|./.test(l) && !/^(#|--|Starter\|)/.test(l));
const plainAt = {};
for (const r of game.routes) {
  const m = / \(([^()]*(?:\([^()]*\))?)\)$/.exec(r.name);
  const place = placeKey(/ — /.test(r.name) ? m[1] : r.name);
  for (const s of r.encounters) (plainAt[place] = plainAt[place] || new Set()).add(bare(s));
}
for (const line of routeLines) {
  const [name, list] = line.trim().split('|');
  const ours = plainAt[placeKey(name)];
  if (!ours) { unmatched.push(name); continue; }
  const miss = [...new Set(list.split(',').filter(Boolean))].filter(s => !ours.has(bare(s)));
  if (miss.length) diffs.push(`${name}: ${miss.join(', ')}`); else same++;
}
console.log(`\nnuzlocke.data areas: ${routeLines.length} listed, ${same} fully covered, ${diffs.length} with a species the site lacks there, ${unmatched.length} with no entry for that place`);
for (const d of diffs) console.log('  ', d);
console.log('  no entry:', unmatched.join('; ') || 'none');

// ── 3. Teams against the game's trainers.dat ──
const NAMES = new Set(bosses.flatMap(b => b.name.split(' or ')));
const moveKey = list => list.map(key).sort().join(',');
const itemKey = s => key(s === '—' ? '' : s || '');
let seen = 0, exact = 0; const noMon = [], partly = [];
for (const block of read('builds.txt').split(/^---\s*$/m)) {
  const f = n => ((new RegExp(`^${n}: *(.*)$`, 'm').exec(block) || [])[1] || '').trim();
  const who = f('Trainer');
  if (!NAMES.has(who)) continue;
  seen++;
  const moves = [...block.matchAll(/^- (.*)$/gm)].map(m => m[1].trim());
  const cand = mons.filter(m => (m.boss.name === who || m.t.rival === who) && loose(m.species).replace('delta', '') === loose(f('Species')).replace('delta', '') && m.level === Number(f('Level')));
  if (!cand.length) { noMon.push(`${who} ${f('Species')} ${f('Level')}`); continue; }
  const diff = m => [moveKey(m.moves || []) !== moveKey(moves) && 'moves', f('Ability') && !key(m.ability || '').includes(key(f('Ability'))) && 'ability', itemKey(m.held) !== itemKey(f('Item')) && 'item'].filter(Boolean);
  const best = cand.map(diff).sort((a, b) => a.length - b.length)[0];
  if (!best.length) exact++; else partly.push(`${who} ${f('Species')} ${f('Level')}: ${best.join('+')}`);
}
console.log(`\ntrainers.dat builds for these trainers: ${seen}; identical moves, ability and item: ${exact}; differing: ${partly.length}; no team Pokémon at that level: ${noMon.length}`);
for (const d of partly) console.log('  differs', d);
console.log('  not found:', noMon.join('; ') || 'none');

// ── 4. nuzlocke.data teams ──
// It writes one team per difficulty with every starter's alternative in it, so it is held against
// all the site's teams for that trainer, difficulty and place in the story taken together.
const theirTeams = read('leagues.txt').split(/\n(?=--)/).filter(b => b.startsWith('--')).map(b => {
  const lines = b.split('\n').map(l => l.trim()).filter(Boolean);
  const id = lines[0].split('|')[0].slice(2);
  return { id, name: lines[0].split('|')[1], mode: { e: 'easy', n: 'normal', h: 'hard' }[(/_(e|n|h)[a-z]?$/.exec(id) || [])[1]],
    team: lines.slice(1).filter(l => /^[a-z0-9-]+\|\d+\|/.test(l)).map(l => { const [sp, lv, mv] = l.split('|'); return { s: bare(sp), level: Number(lv), moves: mv.split(',').filter(Boolean) }; }) };
}).filter(t => t.team.length && NAMES.has(t.name));
let whole = 0; const off = [];
for (const their of theirTeams) {
  let best = null;
  for (const b of bosses.filter(x => x.name.split(' or ').includes(their.name))) {
    const ours = b.teams.filter(t => (!their.mode || t.modes.includes(their.mode)) && (!t.rival || t.rival === their.name))
      .flatMap(t => t.team.map(m => ({ s: bare(m.species), level: m.level, moves: m.moves || [] })));
    const gone = their.team.map(m => {
      const c = ours.filter(o => o.s === m.s && o.level === m.level);
      if (!c.length) return `${m.s} ${m.level}`;
      return !m.moves.length || c.some(o => moveKey(o.moves) === moveKey(m.moves)) ? null : `${m.s} ${m.level} moves`;
    }).filter(Boolean);
    if (!best || gone.length < best.gone.length) best = { gone, b };
  }
  if (!best || best.gone.length === their.team.length) off.push(`${their.id} ${their.name}: no such fight on the site`);
  else if (best.gone.length) off.push(`${their.id} ${their.name} (${best.b.location}): ${best.gone.join(', ')}`);
  else whole++;
}
console.log(`\nnuzlocke.data teams of these trainers: ${theirTeams.length}; every Pokémon, level and move found: ${whole}; not: ${off.length}`);
for (const d of off) console.log('  ', d);

// ── 5. Types of the Delta species and of the custom moves, against the wiki ──
const typeSeen = {}, moveSeen = {};
const note = (map, name, value) => { (map[name] = map[name] || new Set()).add(value); };
const cap = s => s[0].toUpperCase() + s.slice(1).toLowerCase();
for (const { text } of Object.values(wiki)) for (const t of templates(clean(text))) {
  const catchRow = /^catch\/entry6$/i.test(t.name), monRow = /^Pok[eé]mon\/6$/i.test(t.name);
  if (!catchRow && !monRow) continue;
  const name = plain(catchRow ? t.pos[1] : t.named.pokemon);
  if (/^Delta /.test(name) && t.named.type1) note(typeSeen, name, [t.named.type1, t.named.type2].filter(Boolean).map(s => cap(plain(s))).sort().join('/'));
  if (monRow) for (let i = 1; i <= 4; i++) {
    const m = plain(t.named['move' + i]), ty = t.named[`move${i}type`];
    if (gameMoves.has(m) && !official(m) && ty) note(moveSeen, m, cap(plain(ty)));
  }
}
const typeDiff = Object.entries(typeSeen).filter(([n, v]) => POKEMON_TYPES[n] && !(v.size === 1 && v.has([...POKEMON_TYPES[n]].sort().join('/'))))
  .map(([n, v]) => `${n}: game ${POKEMON_TYPES[n].join('/')}, wiki ${[...v].join(' or ')}`);
console.log(`\nDelta types: ${Object.keys(typeSeen).length} species have types on the wiki, ${typeDiff.length} disagree with the game file`);
for (const d of typeDiff) console.log('  ', d);
const used = [...new Set(mons.flatMap(m => m.moves || []))].filter(m => !official(m));
const gameType = Object.fromEntries(read('moves.txt').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r.length > 3).map(r => [r[1], [r[2], r[3]]]));
console.log('\ncustom moves in the teams (game file type and category, wiki types):');
for (const m of used) console.log('  ', m, gameType[m].join(' '), '| wiki', [...(moveSeen[m] || [])].join(', ') || '-');

console.log(bad ? `\n${bad} PROBLEMS` : '\nfiles are consistent');
process.exitCode = bad ? 1 : 0;
