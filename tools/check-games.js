const fs = require('fs');
const path = require('path');
const vm = require('vm');

const publicDir = path.resolve('public');

// 1. Load cover scripts into a real JS context so GAME_DATA / GYM_DATA become plain objects.
const coverScripts = fs.readdirSync(publicDir)
  .filter(f => /^gamedata-.*\.js$/.test(f) || /^gymdata-.*\.js$/.test(f))
  .map(f => path.join(publicDir, f))
  .sort();

const ctx = vm.createContext({
  GAME_DATA: {},
  GYM_DATA: {},
  console,
  Array,
  Object,
  String,
  Error,
  document: {},
  window: {},
  exports: {},
  module: { exports: {} },
});
coverScripts.forEach(file => {
  try {
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
  } catch (e) {
    throw new Error(`Failed to load ${path.basename(file)}: ${e.message}`);
  }
});

// 2. Find the GAME_TREE object literal in gamelist.js by brace matching.
const gamelistSrc = fs.readFileSync(path.join(publicDir, 'gamelist.js'), 'utf8');
const startMatch = gamelistSrc.match(/const\s+GAME_TREE\s*=\s*\{/);
if (!startMatch) throw new Error('gamelist.js: GAME_TREE constant assignment not found');
const openIndex = startMatch.index + startMatch[0].length - 1;
let depth = 0;
let quote = null;
let closeIndex = -1;
for (let i = openIndex; i < gamelistSrc.length; i++) {
  const ch = gamelistSrc[i];
  if (quote) {
    if (ch === '\\') { i++; continue; }
    if (ch === quote) quote = null;
    continue;
  }
  if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
  if (ch === '{') depth++;
  else if (ch === '}') {
    depth--;
    if (depth === 0) { closeIndex = i; break; }
  }
}
if (closeIndex === -1) throw new Error('gamelist.js: GAME_TREE braces did not balance');
const rawTree = gamelistSrc.slice(openIndex, closeIndex + 1);

let GAME_TREE;
try {
  GAME_TREE = vm.runInNewContext('(' + rawTree + ')', {});
} catch (e) {
  throw new Error('gamelist.js: GAME_TREE could not be evaluated: ' + e.message);
}

const gameOf = entry => (Array.isArray(entry) ? entry[0] : entry);
function collectNames(node, out) {
  if (Array.isArray(node)) {
    for (const entry of node) {
      const name = gameOf(entry);
      if (typeof name === 'string') out.add(name);
    }
  } else if (node && typeof node === 'object') {
    for (const value of Object.values(node)) collectNames(value, out);
  }
  return out;
}
const inTree = collectNames(GAME_TREE, new Set());

const lost = [];
for (const [name] of Object.entries(ctx.GAME_DATA)) {
  if (!inTree.has(name)) lost.push(`"${name}" not in tree`);
}
for (const [name] of Object.entries(ctx.GYM_DATA)) {
  if (!inTree.has(name)) lost.push(`${name} in GYM_DATA but not in tree`);
}
for (const name of inTree) {
  if (!ctx.GAME_DATA[name] && !ctx.GYM_DATA[name]) {
    lost.push(`${name} in tree but has no data`);
  }
}

if (lost.length) {
  console.error('Game data was lost:\n' + lost.join('\n'));
  process.exit(1);
}

const stats = {};
for (const name of inTree) {
  const game = ctx.GAME_DATA[name], gym = ctx.GYM_DATA[name];
  if (!game && !gym) continue;
  stats[name] = {
    areas: game ? (game.routes?.length ?? 0) : 0,
    encounters: game ? (game.routes?.reduce((n, r) => n + (r.encounters?.length ?? 0), 0) ?? 0) : 0,
    bosses: gym ? gym.length : 0,
    bossMons: gym ? gym.reduce((n, b) => n + (b.teams || []).reduce((m, t) => m + ((t.team || []).length), 0), 0) : 0,
  };
}

const target = path.join('tools', 'games.json');
fs.writeFileSync(target, JSON.stringify(stats, null, 2));
console.log(`Saved ${Object.keys(stats).length} games to ${target}`);
console.log(`OK: ${Object.keys(stats).length} games, nothing lost`);
