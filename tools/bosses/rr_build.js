// Writes public/gamedata-rr.js, public/gymdata-rr.js and public/typedata-rr.js (Radical Red 4.1).
// Source: the JSON in github.com/idoggiebites-oss/radical-red-tracker, which imports the official 4.1
// Locations and Bosses spreadsheets.   npm install --no-save @pkmn/dex && node tools/bosses/rr_build.js <src/data>
const fs = require('fs'), path = require('path');
const { Dex } = require('@pkmn/dex');
const src = process.argv[2], pub = path.join(__dirname, '../../public');
const read = f => JSON.parse(fs.readFileSync(path.join(src, f), 'utf8'));
const enc = read('encounters.json'), bosses = read('bosses.json');

const REGION = { Alola: 'Alolan', Galar: 'Galarian', Hisui: 'Hisuian', Paldea: 'Paldean' };
const SHORT = { 'Deoxys-A': 'Deoxys-Attack', 'Deoxys-D': 'Deoxys-Defense', 'Deoxys-S': 'Deoxys-Speed', 'Kyogre-P': 'Kyogre-Primal',
  'Groudon-P': 'Groudon-Primal', 'Charizard-MegaX': 'Charizard-Mega-X', 'Charizard-MegaY': 'Charizard-Mega-Y', 'Mewtwo-MegaX': 'Mewtwo-Mega-X',
  'Mewtwo-MegaY': 'Mewtwo-Mega-Y', 'Eternatus-Max': 'Eternatus-Eternamax', 'Ursaluna-BM': 'Ursaluna-Bloodmoon',
  'Pumpkaboo-Sm': 'Pumpkaboo-Small', 'Pumpkaboo-La': 'Pumpkaboo-Large', 'Pumpkaboo-Su': 'Pumpkaboo-Super',
  'Tauros-Combat': 'Tauros-Paldea-Combat', 'Tauros-Blaze': 'Tauros-Paldea-Blaze', 'Tauros-Aqua': 'Tauros-Paldea-Aqua' };
const types = {}, forms = {}, unknown = new Set();
// Radical Red's own forms are not in the Pokédex: their types come from the Radical Red calculator's
// species list (read as text, never run)
const calc = fs.readFileSync(path.join(src, '../../vendor/rrcalc/data/species.js'), 'utf8');
function custom(raw) {
  const m = new RegExp(`\n    '${raw.replace(/[^A-Za-z-]/g, '')}': \\{\\s*types: \\[([^\\]]+)\\]`).exec(calc);
  if (!m) return null;
  const [base, form] = raw.split('-');
  const out = form === 'Sevii' ? `Sevii ${base}` : raw;
  types[out] = m[1].match(/[A-Za-z]+/g);
  forms[out.toLowerCase()] = Dex.species.get(base).id;   // no sprite of its own: show the ordinary one
  return out;
}
function name(raw) {
  if (/-Sevii$|^Toxtricity-Mega$|^Dialga-Primal$/.test(raw)) return custom(raw) || (unknown.add(raw), raw);
  const wanted = SHORT[raw.trim()] || raw.trim();
  const s = Dex.species.get(wanted);
  if (!s.exists) { unknown.add(raw); return raw; }
  const region = REGION[s.forme];   // Paldean Tauros breeds keep their breed in the name
  const out = region ? `${region} ${s.baseSpecies}` : s.name;
  types[out] = s.types;
  if (!region && s.forme && s.name !== s.baseSpecies) forms[out.toLowerCase()] = `${Dex.species.get(s.baseSpecies).id}-${s.forme.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  return out;
}
const title = t => t.toLowerCase().replace(/(^|[\s(\-.\/])([a-z])/g, (_, a, b) => a + b.toUpperCase())
  .replace(/'S\b/g, "'s").replace(/Pokemon|Pokémon/g, 'Pokémon').replace(/\bPkmn\b/g, 'Pokémon').replace(/\b(\d+)F\b/gi, '$1F').replace(/\bS\.s\./g, 'S.S.');

// The sheets shorten long names to fit ("Behem. Bash"). Each shortened word is matched against the full list.
const TYPOS = { 'Eathquake': 'Earthquake', 'Pow-Up Punch': 'Power-Up Punch', 'HeavyD. Boots': 'Heavy-Duty Boots', 'Clang. Soul': 'Clangorous Soul', 'No Item': '—' };
function full(list, raw) {
  if (!raw || raw === '—') return raw;
  if (TYPOS[raw]) return TYPOS[raw];
  if (list.get(raw).exists) return list.get(raw).name;
  const parts = raw.split(/[\s.]+/).filter(Boolean).map(w => w.toLowerCase());
  const hits = list.all().filter(x => {
    const words = x.name.toLowerCase().split(' ');
    return words.length === parts.length && words.every((w, i) => w.startsWith(parts[i]));
  });
  return hits.length === 1 ? hits[0].name : raw;
}

// ── Areas ──
const range = slots => {
  const n = slots.flatMap(s => (s.levels.match(/\d+/g) || []).map(Number));
  return n.length ? `${Math.min(...n)}-${Math.max(...n)}` : '';
};
const routes = enc.locations.map(l => {
  const m = l.methods, grass = Object.keys(m).filter(k => /grass|cave|walk/.test(k)).flatMap(k => m[k]);
  return { name: title(l.name), levels: range(grass.length ? grass : m.surfing || Object.values(m).flat()),
    encounters: [...new Set(Object.values(m).flat().map(s => name(s.species)))] };
}).filter(r => r.encounters.length);
for (const g of enc.gifts) routes.push({ name: `Gift: ${g.species} (${title(g.location)})`, encounters: [name(g.species)] });
for (const t of enc.trades.filter(t => t.receive !== '?')) routes.push({ name: `Trade: ${t.receive} (${title(t.location)})`, encounters: [name(t.receive)] });

// ── Bosses, in the order the documents give ──
// [name, card title, type, badge, place, category, heading in the sheet, name in the trainer order]
const G = 'Kanto Leaders', J = 'Johto Leaders', R = 'Rivals', T = 'Team Rocket', L = 'Indigo League', M = 'Kanto Rematch';
const gym = (n, who, type, badge, place) => [title(who), `Gym Leader ${n}`, type, badge, place, G, `GYM LEADER · ${who}`, who, 'CITY'];
const rival = (who, head, place) => [who, 'Rival', 'Mixed', '', place, R, head, who === 'Brendan' || who === 'May' ? who.toUpperCase() : 'RIVAL'];
const rocket = (who, head, place, order) => [who, 'Team Rocket', 'Mixed', '', place, T, head, order];
const johto = (who, type, head, place) => [title(who), 'Johto Leader', type, '', place, J, head, who];
const rematch = (who, type, place) => [title(who), 'Rematch', type, '', place, M, `GYM LEADER · ${who}`, `${who} (REMATCH)`];
const league = (n, who, type) => [title(who), `Elite Four ${n}`, type, '', 'Pokémon League', L, `ELITE FOUR · ${who}`, who];
const LIST = [
  rival('Rival', 'ROUTE 22 #1 · RIVAL', 'Route 22'), rival('Brendan', 'VIRID. FOREST · BRENDAN', 'Viridian Forest'),
  johto('FALKNER', 'Flying', 'PEWTER MUSEUM · LEADER · FALKNER', 'Pewter City'), gym(1, 'BROCK', 'Rock', 'Boulder Badge', 'Pewter City'),
  rocket('Archer', 'MT. MOON · ARCHER', 'Mt. Moon', 'ARCHER'), rival('Rival', 'CERULEAN CITY · RIVAL', 'Cerulean City'),
  johto('BUGSY', 'Bug', 'ROUTE 25 · LEADER · BUGSY', 'Route 25'), gym(2, 'MISTY', 'Water', 'Cascade Badge', 'Cerulean City'),
  rival('Brendan', 'S.S. ANNE · BRENDAN', 'S.S. Anne'), johto('WHITNEY', 'Normal', 'ROUTE 11 · LEADER · WHITNEY', 'Route 11'),
  gym(3, 'LT. SURGE', 'Electric', 'Thunder Badge', 'Vermilion City'), johto('MORTY', 'Ghost', 'LAVENDER TOWN · LEADER · MORTY', 'Lavender Town'),
  gym(4, 'ERIKA', 'Grass', 'Rainbow Badge', 'Celadon City'), rocket('Giovanni', 'ROCKET HIDE. · GIOVANNI', 'Rocket Hideout', 'GIOVANNI'),
  rival('Rival', 'SILPH CO. · RIVAL', 'Silph Co.'), rocket('Ariana & Archer', 'SILPH CO. · ARIANA · & · ARCHER', 'Silph Co.', 'ARIANA & ARCHER'),
  rocket('Giovanni', 'SILPH CO. · GIOVANNI', 'Silph Co.', 'GIOVANNI'), johto('CHUCK', 'Fighting', 'SAFFRON DOJO · LEADER · CHUCK', 'Saffron City'),
  gym(5, 'SABRINA', 'Psychic', 'Marsh Badge', 'Saffron City'), rival('Brendan', 'FUCHSIA CITY · BRENDAN', 'Fuchsia City'),
  rematch('BROCK', 'Rock', 'Pewter City'), rematch('MISTY', 'Water', 'Cerulean City'), rematch('LT. SURGE', 'Electric', 'Vermilion City'), rematch('ERIKA', 'Grass', 'Celadon City'),
  gym(6, 'KOGA', 'Poison', 'Soul Badge', 'Fuchsia City'), johto('PRYCE', 'Ice', 'SEAFOAM ISL. · LEADER · PRYCE', 'Seafoam Islands'),
  rival('May', 'CINNABAR ISL. · MAY', 'Cinnabar Island'), johto('JASMINE', 'Steel', 'CINNABAR LAB · LEADER · JASMINE', 'Cinnabar Lab'),
  gym(7, 'BLAINE', 'Fire', 'Volcano Badge', 'Cinnabar Island'), rocket('Archer', 'CERULEA. CAVE · ARCHER', 'Cerulean Cave', 'ARCHER'),
  rocket('Ariana', 'CERULEA. CAVE · ARIANA', 'Cerulean Cave', 'ARIANA'), rocket('Giovanni', 'CERULEA. CAVE · GIOVANNI', 'Cerulean Cave', 'GIOVANNI'),
  gym(8, 'CLAIR', 'Dragon', 'Earth Badge', 'Viridian City'), rival('Rival', 'ROUTE 22 #2 · RIVAL', 'Route 22'), rival('Brendan', 'ROUTE 23 · BRENDAN', 'Route 23'),
  league(1, 'LORELEI', 'Ice'), league(2, 'BRUNO', 'Fighting'), league(3, 'AGATHA', 'Ghost'), league(4, 'LANCE', 'Dragon'),
  ['Rival', 'Champion', 'Mixed', '', 'Pokémon League', L, 'CHAMPION · RIVAL', 'RIVAL'],
];
const sentence = s => s ? (s[0] + s.slice(1).toLowerCase()).replace(/\b(squirtle|charmander|bulbasaur|brendan|mewtwo|mew|brock|misty|lt\. surge|erika|koga|sabrina|blaine|clair|falkner|bugsy|whitney|morty|chuck|pryce|jasmine|giovanni|lorelei|bruno|agatha|lance)\b/g, w => title(w.toUpperCase())) : '';
const placeKey = p => p.toUpperCase().replace('VERMILION', 'VERMILLION').replace('CINNABAR LAB', 'CINNABAR ISLAND LAB').replace('FUCHSIA CITY', 'SAFARI ZONE').replace('POKÉMON LEAGUE', 'ELITE FOUR');
function capFor(mode, row) {
  const [, card, , , place, , head, who] = row;
  const order = bosses[mode].trainerOrder;
  const spot = card === 'Champion' ? 'CHAMPION' : placeKey(place);
  const here = order.filter(o => o.name === who && o.location.startsWith(spot));
  // the two Route 22 fights share a name and place: "#2" is the later one
  const hit = (head.includes('#2') ? here[here.length - 1] : here[0])
    || order.find(o => o.name === who && order.filter(x => x.name === who).length === 1);
  // a blank cap (Ariana in Cerulean Cave) means the one before it still applies
  const cap = hit && parseInt(order.slice(0, order.indexOf(hit) + 1).reverse().find(o => o.levelCap).levelCap, 10);
  if (!cap) throw new Error(`no level cap for ${mode}: ${head} (${who} at ${spot})`);
  return { cap, optional: hit.optional };
}
const out = LIST.map(row => {
  const [who, card, type, badge, place, cat, head] = row;
  const teams = []; let optional;
  for (const [mode, key] of [['normal', 'default'], ['hardcore', 'hardcore']]) {
    const found = bosses[key].categories.find(c => c.name === cat).bosses.filter(b => b.title === head);
    if (!found.length) throw new Error(`no team for ${mode}: ${head}`);
    const at = capFor(key, row);
    if (mode === 'normal') optional = at.optional;
    for (const b of found) {
      let scaled = false;
      const team = b.pokemon.map(p => {
        let level = Number(p.level);
        if (!level) {
          const m = /^(?:Highest Lv(?: ([+-]\d+))?|Player Max Level)$/.exec(p.level.trim());
          if (!m) throw new Error('unreadable level ' + p.level);
          level = at.cap + Number(m[1] || 0); scaled = true;
        }
        return { species: name(p.species), level, ability: full(Dex.abilities, p.ability), held: full(Dex.items, p.item) || '—', nature: p.nature,
          moves: p.moves.map(m => full(Dex.moves, m)) };
      });
      const notes = [b.battleEffect && sentence(b.battleEffect.replace(/^DOUBLES( \+ )?/, '')), b.notes,
        scaled && 'Scales with your highest level. Shown for a party at the cap.'].filter(n => n && !/^with partner/i.test(n));
      const partner = /DOUBLES WITH PARTNER (\w+)/.exec(b.battleEffect);
      if (partner) notes.unshift(`Partner: ${title(partner[1])}`);
      teams.push({ modes: [mode], cap: at.cap, ...(found.length > 1 ? { label: sentence(b.subtitle) || `Team ${found.indexOf(b) + 1}` } : {}),
        ...(/^DOUBLES/.test(b.battleEffect) ? { format: 'Double' } : {}), notes, team });
    }
  }
  return { name: who, title: card, badge, location: place, type, ...(optional ? { optional: true } : {}), teams };
});
if (unknown.size) throw new Error('unknown species: ' + [...unknown].join(', '));

// Species whose type Radical Red changes: the calculator's RR list, where it differs from the normal one
const changes = {};
const patch = calc.slice(calc.indexOf('var RR_PATCH = {'), calc.indexOf('var SV = ('));
for (const [, raw, list] of patch.matchAll(/\n    '?([A-Za-z0-9\-'.: ]+?)'?: \{\s*types: \[([^\]]+)\]/g)) {
  const s = Dex.species.get(raw);
  const now = list.match(/[A-Za-z]+/g);
  if (!s.exists || s.name !== raw || now.join() === s.types.join()) continue;
  changes[REGION[s.forme] ? `${REGION[s.forme]} ${s.baseSpecies}` : s.name] = now;
}

const head = f => `// ${f}: Radical Red 4.1\n// GENERATED by tools/bosses/rr_build.js from the official 4.1 documents. Do not edit by hand.\n\n`;
const put = (f, body) => fs.writeFileSync(path.join(pub, f), head(f) + body + '\n');
put('gamedata-rr.js', `Object.assign(GAME_DATA, {\n"Radical Red": {\n  badgeCount: 8,\n  routes: [\n${routes.map(r => '    ' + JSON.stringify(r)).join(',\n')}\n  ]\n}\n});`);
put('gymdata-rr.js', `Object.assign(GYM_DATA, {\n"Radical Red": [\n${out.map(b => '  ' + JSON.stringify(b)).join(',\n')}\n]\n});`);
put('typedata-rr.js', `// Species and forms Radical Red uses that the shared lists did not have, and their sprite file names\nfor (const [n, t] of Object.entries(${JSON.stringify(types)})) if (!POKEMON_TYPES[n]) POKEMON_TYPES[n] = t;\nconst EXTRA_SPRITE_IDS = ${JSON.stringify(forms)};\nTYPE_CHANGES["Radical Red"] = ${JSON.stringify(changes)};`);
console.log(Object.keys(changes).length, 'type changes;', routes.length, 'areas,', out.length, 'bosses,', Object.keys(types).length, 'species');
