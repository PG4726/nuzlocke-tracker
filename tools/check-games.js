// Fails if a game disappears, or loses areas, encounters, bosses or boss Pokémon, compared with tools/games.json.
//   node tools/check-games.js            check
//   node tools/check-games.js --update   after a change that is meant: rewrite tools/games.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const pub = path.join(__dirname, '../public'), saved = path.join(__dirname, 'games.json');
const files = [...fs.readFileSync(path.join(pub, 'index.html'), 'utf8').matchAll(/<script src="\/?((?:gamedata|gymdata)[\w.-]*\.js)"/g)].map(m => m[1]);
const page = vm.createContext({});
vm.runInContext(files.map(f => fs.readFileSync(path.join(pub, f), 'utf8').replace(/^(?:const|let) (GAME_DATA|GYM_DATA)/gm, 'var $1')).join('\n;\n'), page);

const now = {};
for (const [name, game] of Object.entries(page.GAME_DATA)) {
  const routes = game.routes || [], bosses = page.GYM_DATA[name] || [];
  const mons = b => (b.teams ? b.teams.flatMap(t => t.team) : b.team || []).length;
  now[name] = {
    areas: routes.length,
    encounters: routes.reduce((n, r) => n + (r.encounters || []).length, 0),
    bosses: bosses.length,
    bossMons: bosses.reduce((n, b) => n + mons(b), 0),
  };
}

if (process.argv.includes('--update')) {
  fs.writeFileSync(saved, JSON.stringify(now, null, 1) + '\n');
  console.log('Saved', Object.keys(now).length, 'games');
} else {
  const before = JSON.parse(fs.readFileSync(saved, 'utf8'));
  const lost = [];
  for (const [name, was] of Object.entries(before)) {
    if (!now[name]) { lost.push(`${name}: the whole game is gone`); continue; }
    for (const key of Object.keys(was)) if (now[name][key] < was[key]) lost.push(`${name}: ${key} ${was[key]} -> ${now[name][key]}`);
  }
  // every built-in game has a place in the New run box
  const tree = vm.runInNewContext(fs.readFileSync(path.join(pub, 'gamelist.js'), 'utf8').match(/const GAME_TREE = (\{[\s\S]*?\n\});/)[0].replace('const GAME_TREE =', 'GAME_TREE ='));
  const listed = Object.values(tree).flatMap(gens => Object.values(gens).flat().map(e => Array.isArray(e) ? e[0] : e));
  for (const name of Object.keys(now)) if (!listed.includes(name)) lost.push(`${name}: not in GAME_TREE in gamelist.js`);
  for (const name of listed) if (!now[name]) lost.push(`${name}: in GAME_TREE but has no data`);
  if (lost.length) { console.error('Game data was lost:\n  ' + lost.join('\n  ')); process.exit(1); }
  console.log('OK:', Object.keys(now).length, 'games, nothing lost');
}
