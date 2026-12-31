// Writes public/gamedata-ub.js, public/gymdata-ub.js and public/typedata-ub.js (Pokémon Unbound 2.1.1.1).
//   npm install --no-save @pkmn/dex
//   node tools/bosses/ub_build.js unbound.js encounters.json sheets/
// unbound.js: backups/ in github.com/hzla/Dynamic-Calc-decomps (read as text, never run).
// encounters.json: src/locations/ in github.com/ydarissep/Unbound-Pokedex.
// sheets/: difficult.json, expert.json, insane.json, loc.json, each {tab name: rows of cell text}, saved from
// the trainer sheets and the location guide listed in README.md.
const fs = require('fs'), path = require('path');
const { Dex } = require('@pkmn/dex');
const [calcFile, encFile, sheetDir] = process.argv.slice(2);
const pub = path.join(__dirname, '../../public');
const MODES = ['difficult', 'expert', 'insane'];
const calcText = fs.readFileSync(calcFile, 'utf8');
const sheet = m => JSON.parse(fs.readFileSync(path.join(sheetDir, m + '.json'), 'utf8'));
const key = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

// The calculator file holds one JSON object after each `formatted_sets["mode"] =`
function calcSets(mode) {
  const at = new RegExp(`formatted_sets\\["${mode}"\\]\\s*=\\s*`).exec(calcText);
  let i = at.index + at[0].length, depth = 0, quoted = false, start = i;
  for (; i < calcText.length; i++) {
    const c = calcText[i];
    if (quoted) { if (c === '\\') i++; else if (c === '"') quoted = false; continue; }
    if (c === '"') quoted = true; else if (c === '{') depth++; else if (c === '}' && !--depth) break;
  }
  const out = [];
  for (const [species, sets] of Object.entries(JSON.parse(calcText.slice(start, i + 1))))
    for (const [title, set] of Object.entries(sets)) out.push({ species, trainer: key(title.replace(/^Lvl \S+ /, '')), ...set });
  return out;
}

// ── Species names ──
const REGION = { Alola: 'Alolan', Galar: 'Galarian', Hisui: 'Hisuian', Paldea: 'Paldean' };
const types = {}, forms = {}, unknown = new Set();
function named(s) {
  const region = REGION[s.forme];
  const out = region ? `${region} ${s.baseSpecies}` : s.name;
  types[out] = s.types;
  if (!region && s.forme && s.name !== s.baseSpecies)
    forms[out.toLowerCase()] = `${Dex.species.get(s.baseSpecies).id}-${s.forme.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  return out;
}
function name(raw) {
  let n = raw.replace(/\[.*?\]|\(.*?\)/g, '').trim();
  let m = /^Mega (.+?)( [XY])?$/.exec(n);
  if (m) n = `${m[1]}-Mega${m[2] ? '-' + m[2].trim() : ''}`;
  m = /^Primal (.+)$/.exec(n); if (m) n = m[1] + '-Primal';
  m = /^(Alolan|Galarian) (.+)$/.exec(n); if (m) n = `${m[2]}-${m[1] === 'Alolan' ? 'Alola' : 'Galar'}`;
  n = n.replace(/^(.+) (Therian|Wash|Fan|Mow|Heat|Frost|Unbound)$/, '$1-$2').replace(/^Meowstic M$/, 'Meowstic').replace(/^Meowstic F$/, 'Meowstic-F')
    .replace(/^Flying Pikachu$/, 'Pikachu').replace(/^Spiky-Eared Pichu$/, 'Pichu').replace(/-Both$/, '').replace(/^Amoongus$/, 'Amoonguss');
  const s = Dex.species.get(n);
  if (!s.exists) { unknown.add(raw); return raw; }
  return named(s);
}
// SPECIES_ORICORIO_P, SPECIES_GRAVELER_A: the game's own ids
const SUFFIX = { A: 'Alola', G: 'Galar', ORICORIO_Y: 'Pom-Pom', ORICORIO_P: "Pa'u", ORICORIO_S: 'Sensu', NIDORAN_M: 'M', NIDORAN_F: 'F' };
function constant(id) {
  const raw = id.replace(/^SPECIES_/, ''), parts = raw.split('_');
  const last = parts[parts.length - 1], base = parts.slice(0, -1).join('');
  const form = SUFFIX[raw] || SUFFIX[last];
  if (base && form) { const s = Dex.species.get(`${base}-${form}`); if (s.exists) return named(s); }
  let s = Dex.species.get(parts.join(''));
  // colour, sea and season forms that only look different: the plain species
  for (let k = parts.length - 1; !s.exists && k > 0; k--) s = Dex.species.get(parts.slice(0, k).join(''));
  if (!s.exists) { unknown.add(id); return id; }
  return named(s.isCosmeticForme ? Dex.species.get(s.baseSpecies) : s);   // Flabébé colours are one Pokémon
}
const TYPOS = { Houndoomite: 'Houndoominite', Kangaskhite: 'Kangaskhanite' };
const known = (list, raw) => { const t = String(raw || '').trim(), x = list.get(TYPOS[t] || t); return x.exists ? x.name : t; };

// ── Sheet blocks: each "Pokemon Names" row and the rows under it, one Pokémon per column ──
function columns(rows, at) {
  const body = { moves: [] };
  let last = '';
  for (let j = at + 1; j < rows.length; j++) {
    const r = rows[j] || [], k = (r[0] || '').trim();
    if (k === 'Moves' || (!k && last === 'Moves' && r.some(Boolean))) { body.moves.push(r); last = 'Moves'; continue; }
    if (/^(Level|Minimum Level)/.test(k)) body.level = r; else if (k) body[k] = r;
    last = k;
    if (k === 'Speed EVs') break;
  }
  const cell = (r, c) => ((r && r[c]) || '').trim();
  const out = [];
  rows[at].forEach((sp, c) => {
    if (!c || !sp.trim()) return;
    const mon = { col: c, raw: sp.trim(), level: Number(cell(body.level, c)) || 0, ability: cell(body.Ability, c), item: cell(body['Held Item'], c),
      nature: cell(body.Nature, c), moves: body.moves.map(r => cell(r, c)).filter(x => x && x !== 'default moveset') };
    if (mon.level || mon.moves.length) out.push(mon);   // a few sheets keep an empty leftover column
  });
  return out;
}

// ── The story fights, in the order the 2.1.1 walkthrough plays them ──
// cap: the level cap in force when the fight happens. sheet: [tab, which block on it, columns]
const S = 'Team Shadow Bosses', L = 'Team Light Of Ruin Bosses';
const rival = (n, cap, place, block) => ({ name: 'Rival', title: 'Rival', location: place, cap, tab: 'Rival', block, starters: true,
  calc: n > 2 ? st => [`Rival ${n} Player Chose ${st}`] : null });
const gym = (n, who, type, badge, place, cap, block, calc) => ({ name: who, title: n ? `Gym Leader ${n}` : 'Successor', type, badge, location: place,
  cap, tab: 'Gym Leaders', block, calc: () => [].concat(calc || `Leader ${who}`) });
const league = (n, who, block) => ({ name: who, title: `Elite Four ${n}`, location: 'Pokémon League', cap: 75, tab: 'Pokemon League', block,
  calc: () => [`Elite Four ${who}`] });
const boss = (who, title, place, cap, tab, block, cols, calc, extra = {}) => ({ name: who, title, location: place, cap, tab, block, cols, calc: () => calc, ...extra });
const FIGHTS = [
  rival(1, 20, 'Frozen Heights', 0), rival(2, 20, 'Icicle Cave', 1),
  gym(1, 'Mirskle', 'Grass', 'Leaf Badge', 'Dresco Town', 20, 0),
  boss('Marlon', 'Team Shadow', 'Cinder Volcano', 26, S, 0, [1, 7], ['Shadow Admin Marlon1', 'Shadow Grunt w/ Marlon1'], { double: true, partner: 'Jax' }),
  gym(2, 'Véga', 'Dark', 'Vision Badge', 'Crater Town', 26, 1, 'Leader Vega'),
  boss('Ivory', 'Team Shadow', 'Cinder Volcano', 32, S, 1, [1, 7], ['Shadow Admin Ivory1']),
  boss('Zeph', 'Team Shadow', 'Cinder Volcano', 32, S, 2, [1, 7], ['Boss Zeph1']),
  rival(3, 32, 'Frost Mountain', 2),
  gym(3, 'Alice', 'Flying', 'Wings Badge', 'Blizzard City', 32, 2),
  boss('Ivory', 'Team Shadow', 'Route 9', 36, S, 3, [1, 7], ['Shadow Admin Ivory2', 'Shadow Grunt w/ Ivory2'], { double: true, partner: 'Jax' }),
  gym(4, 'Mel', 'Normal', 'Fall Badge', 'Fallshore City', 36, 3),
  boss('Marlon', 'Team Shadow', 'Thundercap Mt.', 40, S, 4, [1, 7], ['Shadow Admin Marlon2']),
  { ...gym(0, 'Maxima', 'Fairy', '', 'Tarmigan Town', 40, 4, ['Successor Maxima', 'Sucessor Maxima']), major: true },
  rival(4, 45, 'Route 12', 3),
  boss('Véga', 'Light of Ruin', 'Cinder Volcano', 45, L, 0, [1, 7], ['Light of Ruin Vega', 'Light of Ruin Grunt w/ Vega'], { partner: 'Marlon' }),
  boss('Zeph', 'Team Shadow', 'Shadow Base', 45, S, 5, [1, 7], ['Boss Zeph2']),
  gym(5, 'Galavan', 'Electric', 'Battery Badge', 'Dehara City', 45, 5),
  boss('Aklove', 'Light of Ruin', 'Vivill Warehouse', 52, L, 1, [1, 7], ['Light of Ruin Aklove1']),
  gym(6, 'Big Mo', 'Fighting', 'Ring Badge', 'Antisis City', 52, 6),
  gym(7, 'Tessy', 'Water', 'Swamp Badge', 'Polder Town', 57, 7),
  rival(5, 61, 'Crystal Peak entrance (Cootes Bog)', 4),
  boss('Ivory', 'Light of Ruin', 'Crystal Peak', 61, L, 2, [1, 7], ['Light of Ruin Admin Ivory3']),
  boss('Aklove', 'Light of Ruin', 'Crystal Peak', 61, L, 3, [1, 7], ['Light of Ruin Aklove2']),
  boss('Marlon', 'Ex Team Shadow', 'Crystal Peak', 61, S, 6, [1, 7], ['Shadow Admin Marlon3']),
  gym(8, 'Benjamin', 'Bug', 'Time Badge', 'Redwood Village', 61, 8),
  league(1, 'Moleman', 0), league(2, 'Elias', 1), league(3, 'Arabella', 2), league(4, 'Penny', 3),
  { name: 'Jax', title: 'Champion', location: 'Pokémon League', cap: 75, tab: 'Pokemon League', block: 4, calc: () => ['Champion Jax'] },
];

const GEMS = s => String(s || '').replace(/^None$/i, '').trim();
const report = { sheetOnly: [], calcOnly: [], differs: 0, mons: 0 };
function mon(sheetMon, set, mode, where) {
  const notes = [];
  report.mons++;
  if (!set) {
    report.sheetOnly.push(`${mode}: ${where}: ${sheetMon.raw}`);
    return { species: name(sheetMon.raw), level: sheetMon.level, ability: known(Dex.abilities, sheetMon.ability), held: known(Dex.items, sheetMon.item) || '—',
      nature: sheetMon.nature, moves: sheetMon.moves.map(x => known(Dex.moves, x)) };
  }
  const item = GEMS(set.item), ability = set.ability || sheetMon.ability.split(/[→/]/).pop();
  if (sheetMon.level && sheetMon.level !== set.level) notes.push(`Lv.${sheetMon.level}`);
  if (sheetMon.nature && key(sheetMon.nature) !== key(set.nature) && Dex.natures.get(sheetMon.nature).exists) notes.push(`${sheetMon.nature} nature`);
  if (sheetMon.ability && !sheetMon.ability.split(/[→/]/).some(a => key(a) === key(ability))) notes.push(`ability ${sheetMon.ability}`);
  if (sheetMon.item && key(known(Dex.items, sheetMon.item)) !== key(known(Dex.items, item))) notes.push(sheetMon.item);
  if (sheetMon.moves.length) {
    const have = set.moves.map(x => key(known(Dex.moves, x))), extra = sheetMon.moves.filter(x => !have.includes(key(known(Dex.moves, x))));
    if (extra.length) notes.push(`move ${extra.join(', ')}`);
  }
  if (notes.length) report.differs++;
  return { species: name(sheetMon.raw), level: set.level, ability: known(Dex.abilities, ability), held: known(Dex.items, item) || '—', nature: set.nature,
    moves: set.moves.filter(x => x !== '(No Move)').map(x => known(Dex.moves, x)), ...(notes.length ? { note: `Sheet has ${notes.join('; ')}` } : {}) };
}

const out = FIGHTS.map(f => ({ name: f.name, title: f.title, badge: f.badge || '', location: f.location, type: f.type || 'Mixed',
  ...(f.major ? { major: true } : {}), teams: [] }));
for (const mode of MODES) {
  const sets = calcSets(mode), tabs = sheet(mode);
  FIGHTS.forEach((f, i) => {
    const rows = tabs[f.tab];
    const at = rows.map((r, n) => (r[0] === 'Pokemon Names' ? n : -1)).filter(n => n >= 0)[f.block];
    const all = columns(rows, at);
    let gimmick = '';
    for (let j = at; j > at - 5 && j >= 0; j--) if (rows[j][0] === 'Fight Gimmicks') gimmick = (rows[j][1] || '').trim();
    // Rival blocks hold one team per starter side by side, seven columns each
    const groups = f.starters ? ['Gible', 'Beldum', 'Larvitar'].map((st, g) => ({ st, mons: all.filter(m => m.col > g * 7 && m.col <= g * 7 + 7) }))
      : [{ mons: f.cols ? all.filter(m => m.col >= f.cols[0] && m.col < f.cols[1]) : all }];
    for (const { st, mons } of groups) {
      const trainers = (f.calc ? f.calc(st) : []).map(key);
      const pool = sets.filter(s => trainers.includes(s.trainer));
      const where = `${f.name} (${f.location}${st ? ', ' + st : ''})`;
      const team = mons.map(m => {
        const species = key(name(m.raw));
        const score = s => m.moves.filter(x => s.moves.map(key).includes(key(x))).length * 2 + (s.level === m.level) + (key(s.item) === key(m.item));
        const same = pool.filter(s => s.species.startsWith('[') ? score(s) >= 6 : [key(name(s.species)), key(s.species)].includes(species));
        // a few calculator entries name the plain or the Mega form where the sheet names the other
        const near = same.length ? same : pool.filter(s => !s.species.startsWith('[') && Dex.species.get(s.species).baseSpecies === Dex.species.get(name(m.raw)).baseSpecies && !/^(Alolan|Galarian)/.test(name(m.raw)));
        const best = near.sort((a, b) => score(b) - score(a))[0];
        if (best) pool.splice(pool.indexOf(best), 1);
        const built = mon(m, best, mode, where);
        const grunt = best && best.trainer.includes('grunt');
        if (trainers.length > 1 && best) built.side = grunt ? 'Grunt' : f.name;
        if (!built.level) throw new Error(`no level: ${mode} ${where} ${m.raw}`);
        return built;
      });
      // a Pokémon the two sources disagree on: say what the other one has
      if (f.calc && pool.length === 1) {
        const lone = team.find(t => report.sheetOnly.includes(`${mode}: ${where}: ${mons[team.indexOf(t)].raw}`));
        if (lone) lone.note = `The calculator data has ${name(pool[0].species)} in this slot`;
      }
      team.forEach((t, n) => { if (!mons[n].moves.length && !t.moves.length) t.note = 'The sheet gives no moves: default moveset'; });
      if (!team.length) throw new Error(`empty team: ${mode} ${where}`);
      if (f.calc) for (const s of pool) report.calcOnly.push(`${mode}: ${where}: ${s.species} Lv.${s.level}`);
      const double = f.double || /Double|Tag/i.test(gimmick) || team.some(t => t.side === 'Grunt') && f.name !== 'Jax';
      const notes = [f.partner && `Partner: ${f.partner}`, gimmick && gimmick.replace(/,? ?\b(Double|Tag) Battle( with Jax)?\b,? ?/i, ''),
        !f.calc && 'From the trainer sheet only: the calculator data has no team for this fight.',
        f.name === 'Benjamin' && report.calcOnly.some(x => x.startsWith(`${mode}: Benjamin`)) &&
          'The calculator also lists earlier stages of these Pokémon (Butterfree metagame); the sheet\'s six are shown.',
        team.some(t => t.level > f.cap) && 'Some levels are above the cap.'].filter(Boolean);
      out[i].teams.push({ modes: [mode], cap: f.cap, ...(st ? { starter: st } : {}), ...(double ? { format: 'Double' } : {}), notes, team });
    }
  });
}

// ── Areas ──
const enc = JSON.parse(fs.readFileSync(encFile, 'utf8'));
const WORDS = { Mt: 'Mt.', Rov: 'Ruins of Void', Kbt: 'KBT' };
function areaName(map) {
  let n = map.replace(/^ROV_.*/, 'RUINS_OF_VOID').replace(/^UNDERWATER_/, '').replace(/^CINDER_VOLCANO.*/, 'CINDER_VOLCANO')
    .replace(/^CRYSTAL_PEAK.*/, 'CRYSTAL_PEAK').replace(/^VICTORY_ROAD.*/, 'VICTORY_ROAD').replace(/^VIVILL_WAREHOUSE.*/, 'VIVILL_WAREHOUSE')
    .replace(/^ANTISIS_SEWERS.*/, 'ANTISIS_SEWERS').replace(/^DISTORTION_WORLD.*/, 'DISTORTION_WORLD').replace(/^TOMB_OF_BORRIUS.*/, 'TOMB_OF_BORRIUS')
    .replace(/_(B?\d+F|F\d+)(_.*)?$/, '').replace(/_(A|B|C|D|EXT|EAST|WEST)$/, '');
  return n.toLowerCase().split('_').map((w, i) => { const c = w[0].toUpperCase() + w.slice(1); return WORDS[c] || (i && w === 'of' ? w : c); }).join(' ');
}
const areas = new Map();
// Maps the file does not name, told apart by matching their Pokémon to the location guide's lists
const UNNAMED = m => m.mapGroup === 46 ? 'KBT Expressway' : m.mapGroup === 32 ? { 0: 'Route 14', 1: 'Route 14', 2: 'Ruins of Void', 5: 'Route 16' }[m.mapNum] : null;
for (const map of enc) {
  const n = map.mapName === 'Unknown' ? UNNAMED(map) : areaName(map.mapName);
  if (!n) continue;
  const area = areas.get(n) || areas.set(n, { species: new Set(), grass: [], other: [] }).get(n);
  for (const [method, { slots }] of Object.entries(map.encounters)) for (const s of slots) {
    area.species.add(constant(s.species));
    area[method.startsWith('grass') ? 'grass' : 'other'].push(s.minLevel, s.maxLevel);
  }
}
const routes = [...areas].map(([n, a]) => {
  const lv = a.grass.length ? a.grass : a.other;
  return { name: n, ...(Math.max(...lv) ? { levels: `${Math.min(...lv)}-${Math.max(...lv)}` } : {}), encounters: [...a.species] };
});

// Gifts, statics, trades and legendaries from the location guide
const loc = sheet('loc');
// The Safari Zone is not in encounters.json: its Pokémon come from the guide, which gives no levels
const wild = loc['Grass & Cave Encounters'], safariAt = wild[0].indexOf('Safari Zone');
const safari = new Set(wild.slice(1, 56).map(r => (r[safariAt] || '').trim()).filter(x => x && !/^(Easy|Medium|Hard|Insane|Alolan Exeggcute)$/.test(x)).map(name));
routes.push({ name: 'Safari Zone', encounters: [...safari] });
const SETS = { Unova: ['Snivy', 'Tepig', 'Oshawott'], Sinnoh: ['Turtwig', 'Chimchar', 'Piplup'], Alola: ['Rowlet', 'Litten', 'Popplio'],
  Kanto: ['Bulbasaur', 'Charmander', 'Squirtle'], Borrius: ['Larvitar', 'Gible', 'Beldum'] };
const extras = [];
const add = (label, list) => { if (list.length) extras.push({ name: label.replace(/ Post-game\)/, ', post-game)').replace('Mision', 'Mission'), encounters: list }); };
const tidy = s => s.replace(/\s+/g, ' ').trim();
for (const r of loc['Gift & Static Encounters']) {
  const method = tidy(r[0] || ''), place = tidy(r[2] || ''), text = tidy(r.slice(3, 7).find(Boolean) || '');
  if (!/^(Gift|Static|Mission Reward|Random Egg)$/.test(method) || !place) continue;
  const starters = /(\w+) Starters$/.exec(text);
  if (/^(Random|Wild Encounters)$/.test(text)) continue;
  if (starters) { if (!SETS[starters[1]]) throw new Error('starter set ' + text); add(`${method}: ${starters[1]} starter (${place})`, SETS[starters[1]]); continue; }
  const species = text.replace(/\(.*?\)|\b(Egg|Shiny|Gigantamax)\b/g, '').split('/').map(x => x.trim()).filter(Boolean);
  add(`${method === 'Mission Reward' ? 'Mission' : method}: ${species.join(' / ')} (${place})`, species.map(name));
}
const trade = loc['In-game trades & Game Corner'];
const head = trade.findIndex(r => r[0] === 'Send');
trade[head].forEach((cell, c) => {
  if (cell !== 'Get') return;
  const town = tidy(trade[head - 1][c - 2] || ''), got = tidy(trade[head + 1][c] || '');
  if (town && got) add(`Trade: ${name(got)} (${town})`, [name(got)]);
});
const corner = [];
for (let j = trade.findIndex(r => r[0] === 'Coins') + 1; j < trade.length && !/Magnolia/.test(trade[j][0] || ''); j++)
  for (const cell of trade[j]) if (cell && Dex.species.get(cell.trim()).exists) corner.push(name(cell.trim()));
add('Gift: Game Corner prize (Dehara City)', corner);
const legends = loc['Legend/Mythical & Ultra Beasts'];
legends.forEach((r, j) => {
  if ((legends[j + 1] || [])[0] !== 'Requires') return;
  r.forEach((title, c) => {
    if (!title) return;
    const place = [2, 3, 4].map(k => tidy((legends[j + k] || [])[c + 1] || '')).find(Boolean);
    if (title === 'Phione') return;   // only from breeding Manaphy
    const list = (title === 'Swords of Justice' ? ['Cobalion', 'Terrakion', 'Virizion'] : title.split(/[+,/]/).map(x => x.trim())).filter(x => Dex.species.get(x).exists);
    if (place && list.length) add(`Static: ${list.join(' / ')} (${place})`, list.map(name));
    else unknown.add('legend without a place: ' + title);
  });
});
const names = new Set();
for (const r of extras) { while (names.has(r.name)) r.name += ' #2'; names.add(r.name); }
routes.push(...extras);

if (unknown.size) console.log('NOT PLACED:', [...unknown].join(' | '));
const bad = out.flatMap(b => b.teams.flatMap(t => t.team)).filter(m => !Dex.species.get(m.species.replace(/^(Alolan|Galarian) (.+)$/, '$2')).exists);
if (bad.length) throw new Error('unknown species in teams: ' + bad.map(m => m.species));

const top = f => `// ${f}: Pokémon Unbound 2.1.1.1\n// GENERATED by tools/bosses/ub_build.js. Do not edit by hand.\n\n`;
const put = (f, body) => fs.writeFileSync(path.join(pub, f), top(f) + body + '\n');
put('gamedata-ub.js', `Object.assign(GAME_DATA, {\n"Pokémon Unbound": {\n  badgeCount: 8,\n  routes: [\n${routes.map(r => '    ' + JSON.stringify(r)).join(',\n')}\n  ]\n}\n});`);
put('gymdata-ub.js', `Object.assign(GYM_DATA, {\n"Pokémon Unbound": [\n${out.map(b => '  ' + JSON.stringify(b)).join(',\n')}\n]\n});`);
put('typedata-ub.js', `// Species and forms Unbound uses that the shared lists may lack, and their sprite file names\nfor (const [n, t] of Object.entries(${JSON.stringify(types)})) if (!POKEMON_TYPES[n]) POKEMON_TYPES[n] = t;\nObject.assign(EXTRA_SPRITE_IDS, ${JSON.stringify(forms)});`);
console.log(routes.length - extras.length, 'wild areas,', extras.length, 'gifts/trades/statics,', out.length, 'fights');
console.log(report.mons, 'team slots;', report.differs, 'differ from the sheet;', report.sheetOnly.length, 'sheet only;', report.calcOnly.length, 'calculator only');
console.log('SHEET ONLY\n ' + report.sheetOnly.join('\n '));
console.log('CALCULATOR ONLY\n ' + report.calcOnly.join('\n '));
