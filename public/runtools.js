// runtools.js: level cap, dupes clause, party against a boss, backup and import.
// Loaded before app.js; uses its helpers (api, escapeHtml, allPokemon, ...) once the page is running.

let currentRun = null;                         // the open run, kept in step with the server

const DEFAULT_RULES = { cap: 'gym', dupes: true };
const runRules = () => ({ ...DEFAULT_RULES, ...((currentRun && currentRun.rules) || {}) });

async function patchRun(fields) {
  const id = currentRunId;
  const updated = await api.patch(`/api/runs/${id}`, fields);
  if (id === currentRunId) { currentRun = updated; updateActiveRunDisplay(updated); }
  return updated;
}

async function setRule(key, value) {
  // Redraw even when the save failed, so the control shows what is really set
  try { await patchRun({ rules: { ...runRules(), [key]: value } }); }
  finally { document.getElementById('dupes-rule').checked = runRules().dupes; refreshRunTools(); renderRoutes(); }
}

// Everything on the page that depends on the party, the badges or the rules
function refreshRunTools() {
  renderCap();
  renderParty();
  markDupeOptions();
  checkDupe();
  drawGuide();
}

// ─────────────────────────────────────────────
//  LEVEL CAP
// ─────────────────────────────────────────────
// Progress is the position of the last beaten fight in the guide's list. It comes from the badge
// count, or from "Mark as beaten" on a guide card (run.beaten), whichever is further along.

// Back-to-back fights with the same person share a name and place, so repeats get a number
function bossKey(bosses, index) {
  const id = b => `${b.name}|${b.title}|${b.location}`;
  const n  = bosses.slice(0, index).filter(b => id(b) === id(bosses[index])).length;
  return id(bosses[index]) + (n ? `|${n + 1}` : '');
}
function beatenIndex(bosses) {
  const mark = currentRun && currentRun.beaten;
  if (!mark) return -1;
  const exact = bosses.findIndex((b, i) => bossKey(bosses, i) === mark);
  if (exact >= 0) return exact;
  // Older marks: the fight's place, or who holds the post, has since been corrected in the game data
  const [name, title] = mark.split('|');
  const same = bosses.findIndex(b => b.name === name && b.title === title);
  if (same >= 0 || !/^(Gym Leader \d+|Elite Four \d+|Champion)$/.test(title)) return same;
  return bosses.findIndex(b => b.title === title && !b.postgame);
}
const gymNo    = b => { const m = /^Gym Leader (\d+)$/.exec(b.title); return m && !b.postgame ? Number(m[1]) : 0; };
// Elite Four members also turn up elsewhere in Renegade Platinum (Aaron and Flint), so the place has to match too
const isLeague = b => /^(Elite Four( \d+)?|Champion)$/.test(b.title) && !b.postgame && (!b.teams || b.location.startsWith('Pokémon League'));
const isMajor  = b => gymNo(b) > 0 || b.major || isLeague(b) || /^(Trial Captain|Island Kahuna|Top Champion)/.test(b.title);

function progressIndex(bosses) {
  if (!currentRun) return -1;
  let last = beatenIndex(bosses);
  bosses.forEach((b, i) => { if (gymNo(b) && gymNo(b) <= (currentRun.badges || 0)) last = Math.max(last, i); });
  return last;
}

// Radical Red's documents give each fight's cap outright; elsewhere it is the boss's highest level
const topLevel = boss => Math.max(...visibleTeams(boss).flatMap(t => t.cap ? [t.cap] : t.team.map(m => monLevel(m, t))));

// The fight the cap comes from: { name, where, level, index, unchecked } or null when nothing is left
function nextCap() {
  const { cap } = runRules();
  const bosses = getBosses(currentGameName());
  if (cap === 'off' || !bosses.length || !currentRun || currentRun.status === 'won') return null;
  const wanted = b => (cap === 'gym' ? isMajor(b) : !b.optional && !b.postgame && !b.nocap) && visibleTeams(b).length;
  const done   = progressIndex(bosses);
  const index  = bosses.findIndex((b, i) => i > done && wanted(b));
  if (index < 0) return null;
  const boss = bosses[index], unchecked = !boss.teams;
  if (isLeague(boss)) {        // no healing at a Center between them, so the League counts as one fight
    const rest = bosses.filter((b, i) => i >= index && isLeague(b) && visibleTeams(b).length);
    return { name: 'Pokémon League', where: rest.map(b => b.name).join(', '), level: Math.max(...rest.map(topLevel)), index, unchecked };
  }
  // Some rivals are weaker than the gym before them. The cap never drops below a fight already won.
  const level = Math.max(topLevel(boss), ...bosses.slice(0, done + 1).filter(wanted).map(topLevel));
  return { name: boss.name, where: `${boss.title}, ${boss.location}`, level, index, unchecked };
}

const overCap = mon => { const c = nextCap(); return c && mon.status === 'party' && mon.level > c.level ? c : null; };

function renderCap() {
  const box = document.getElementById('cap-row');
  if (!box) return;
  const bosses = getBosses(currentGameName());
  if (!bosses.length) { box.innerHTML = ''; return; }
  const rule = runRules().cap, cap = nextCap();
  const over = cap ? allPokemon.filter(m => m.status === 'party' && m.level > cap.level) : [];
  const text = cap
    ? `<span class="cap-label">Level cap</span> <b class="cap-level">Lv.${cap.level}</b>
       <button class="cap-who" onclick="showBoss(${cap.index})" title="Open in the guide">${escapeHtml(cap.name)}</button>
       <span class="cap-where">${escapeHtml(cap.where)}${cap.unchecked ? '. This game\'s boss levels are not checked yet' : ''}</span>`
    : `<span class="cap-label">${rule === 'off' ? 'Level cap is off' : 'No level cap left'}</span>`;
  const label = m => `${m.nickname || m.species} Lv.${m.level}`;
  box.innerHTML = `
    <div class="cap-text">${text}</div>
    <label class="cap-rule"><span>Cap follows</span>
      <select class="input input-sm" onchange="setRule('cap', this.value)">
        ${[['gym', 'Next gym or League'], ['fight', 'Every required fight'], ['off', 'No cap']].map(([v, t]) => `<option value="${v}"${v === rule ? ' selected' : ''}>${t}</option>`).join('')}
      </select></label>
    ${over.length ? `<div class="cap-over" role="status"><b>Over the cap:</b> ${over.map(m => escapeHtml(label(m))).join(', ')}</div>` : ''}`;
}

function showBoss(index) {
  if (guideOpen) guideOpen.add(index);
  switchTab('guide');
  drawGuide();
  document.getElementById(`guide-boss-${index}`)?.scrollIntoView({ block: 'center' });
}

// Beating a fight also counts everything before it. For a gym leader the badge count follows.
async function setProgress(index) {
  const bosses = getBosses(currentGameName());
  const was    = currentRun.badges || 0;
  const badges = Math.min(getBadgeCount(currentGameName()), bosses.slice(0, index + 1).reduce((n, b) => Math.max(n, gymNo(b)), 0));
  await patchRun({ beaten: index >= 0 ? bossKey(bosses, index) : '', badges });
  if (badges !== was) showBadges(was, badges);
  const next = nextCap();
  if (guideOpen) { guideOpen.delete(index); if (next) guideOpen.add(next.index); }
  refreshRunTools();
  await loadRuns();
}

// ─────────────────────────────────────────────
//  DUPES CLAUSE
// ─────────────────────────────────────────────
const familyOf = species => (typeof FAMILY !== 'undefined' && FAMILY[species]) || species;

// The Pokémon in this run, alive or dead, that already uses up this evolution line
function dupeOf(species, exceptId) {
  if (!species || !runRules().dupes) return null;
  return allPokemon.find(m => m.id !== exceptId && familyOf(m.species) === familyOf(species)) || null;
}

function checkDupe() {
  const box = document.getElementById('dupe-alert');
  const species = document.getElementById('add-species')?.value;
  const had = dupeOf(species);
  box.classList.toggle('hidden', !had);
  if (!had) { box.textContent = ''; return; }
  const nick  = had.nickname && had.nickname !== had.species ? ` (${had.nickname})` : '';
  const line  = had.species === species ? '' : ' from the same line';
  const where = had.location ? `, caught at ${had.location}` : '';
  box.innerHTML = `<b>Dupes clause:</b> you already have ${escapeHtml(had.species + nick + line + where)}. You can still add it.`;
}

function markDupeOptions() {
  document.querySelectorAll('#add-species option').forEach(o => {
    if (o.value) o.textContent = dupeOf(o.value) ? `${o.value} (dupe)` : o.value;
  });
}

// ─────────────────────────────────────────────
//  YOUR PARTY AGAINST A BOSS TEAM
// ─────────────────────────────────────────────
// Danger comes from the moves the boss really has. Your own side goes by your types,
// because the tracker does not know your moves, abilities or items.

const MOVE_TYPE = {};
Object.entries(typeof MOVES_BY_TYPE !== 'undefined' ? MOVES_BY_TYPE : {}).forEach(([t, list]) => list.forEach(m => { MOVE_TYPE[m] = t; }));
const moveType = move => MOVE_TYPE[move] && (((typeof MOVE_TYPE_CHANGES !== 'undefined' && MOVE_TYPE_CHANGES[currentGameName()]) || {})[move] || (GEN_MOVE_TYPES[typeGen(currentGameName())] || {})[move] || MOVE_TYPE[move]);

const TAKES_NOTHING = {
  'Levitate': 'Ground', 'Water Absorb': 'Water', 'Dry Skin': 'Water', 'Storm Drain': 'Water', 'Volt Absorb': 'Electric',
  'Lightning Rod': 'Electric', 'Motor Drive': 'Electric', 'Flash Fire': 'Fire', 'Sap Sipper': 'Grass',
};

function typeMultiplier(attack, defenders, ability) {
  if (TAKES_NOTHING[ability] === attack) return 0;
  const row = typeChart()[attack] || {};
  let m = defenders.reduce((n, d) => n * (row[d] ?? 1), 1);
  if (ability === 'Thick Fat' && (attack === 'Fire' || attack === 'Ice')) m /= 2;
  if (ability === 'Dry Skin' && attack === 'Fire') m *= 1.25;
  if (ability === 'Wonder Guard' && m < 2) m = 0;
  return m;
}

function matchup(mon, team) {
  const mine = getPokemonTypes(mon.species);
  const hits = [], risks = [];
  team.team.forEach(foe => {
    const theirs  = getPokemonTypes(foe.species);
    const ability = (foe.ability || '').replace('*', '');
    if (theirs.length && Math.max(0, ...mine.map(t => typeMultiplier(t, theirs, ability))) >= 2) hits.push(foe.species);
    const attacks = (foe.moves || []).map(m => ({ move: m, type: moveType(m) })).filter(a => a.type);
    const pool    = foe.moves ? attacks : theirs.map(t => ({ move: `${t} moves`, type: t }));
    const worst   = pool.map(a => ({ ...a, x: typeMultiplier(a.type, mine) })).sort((a, b) => b.x - a.x)[0];
    if (mine.length && worst && worst.x >= 2) risks.push({ foe: foe.species, ...worst });
  });
  return { mon, hits: [...new Set(hits)], risks: risks.sort((a, b) => b.x - a.x) };
}

function matchupHTML(team) {
  const party = allPokemon.filter(m => m.status === 'party');
  if (!party.length) return '';
  const rows = party.map(m => matchup(m, team)).sort((a, b) => (b.hits.length - b.risks.length) - (a.hits.length - a.risks.length));
  return `<section class="match">
    <h4>Your party against this team</h4>
    ${rows.map(({ mon, hits, risks }) => `<div class="match-row">
      ${spriteImg(mon.species, 'match-sprite')}
      <div class="match-name"><b>${escapeHtml(mon.nickname || mon.species)}</b> Lv.${Number(mon.level)}</div>
      <div class="match-good"><span>Strong against</span> ${hits.length ? escapeHtml(hits.join(', ')) : 'nobody by type'}</div>
      <div class="match-bad"><span>Watch out for</span> ${risks.length
        ? risks.map(r => `${escapeHtml(r.foe)}'s ${escapeHtml(r.move)}${r.x >= 4 ? ' <b>(x4)</b>' : ''}`).join(', ') : 'no super effective moves'}</div>
    </div>`).join('')}
    <p>Danger uses the boss's real moves. Your side goes by type only: the tracker does not know your moves, abilities or items.</p>
  </section>`;
}

// ─────────────────────────────────────────────
//  BACKUP AND IMPORT
// ─────────────────────────────────────────────
function saveFile(name, data) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function packRuns(runs) {
  const packed = [];
  for (const { id, ...run } of runs) {
    const mons = await api.get(`/api/runs/${id}/pokemon`);
    packed.push({ ...run, pokemon: mons.map(({ id: _, run_id, ...m }) => m) });
  }
  // The site's old name stays in here, so backups made before the rename still import
  return { app: 'nuzlocke-tracker', format: 1, exported_at: new Date().toISOString(), runs: packed };
}

const today = () => new Date().toLocaleDateString('en-CA');   // 2026-12-24

async function exportRun() {
  const run  = await api.get(`/api/runs/${currentRunId}`);
  const slug = run.game.normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-').toLowerCase();
  saveFile(`${slug}-${today()}.json`, await packRuns([run]));
}

async function backUpAll() {
  const runs = await api.get('/api/runs');
  if (!runs.length) { ask({ title: 'Nothing to back up', text: 'You have no runs yet.' }); return; }
  saveFile(`lockebook-backup-${today()}.json`, await packRuns(runs));
}

async function importFile(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  let data;
  try { data = JSON.parse(await file.text()); } catch (e) { data = null; }
  // The database file itself (nuzlocke.db.json) works too, so an older copy of the tracker can be moved over
  if (data && !data.app && Array.isArray(data.runs) && Array.isArray(data.pokemon)) {
    data = { app: 'nuzlocke-tracker', runs: data.runs.map(r => ({ ...r, pokemon: data.pokemon.filter(p => p.run_id === r.id) })) };
  }
  if (!data || data.app !== 'nuzlocke-tracker' || !Array.isArray(data.runs) || !data.runs.length) {
    ask({ title: 'That file did not work', text: 'It was not exported from this tracker. Pick a .json file made with "Export run" or "Back up all", or your nuzlocke.db.json.' });
    return;
  }
  const here  = await api.get('/api/runs');
  const twice = data.runs.filter(r => here.some(h => h.game === r.game && h.created_at === r.created_at)).length;
  const mons  = data.runs.reduce((n, r) => n + (Array.isArray(r.pokemon) ? r.pokemon.length : 0), 0);
  const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  if (!await ask({
    title: `Add ${count(data.runs.length, 'run')}?`,
    text:  `${mons} Pokémon come with ${data.runs.length === 1 ? 'it' : 'them'}. Nothing you have now is changed.` +
      (twice ? ` You already have ${twice === data.runs.length && twice === 1 ? 'this run, so it becomes' : `${twice} of these, so ${twice === 1 ? 'it becomes' : 'they become'}`} a second copy.` : ''),
    yes: 'Add', no: 'Cancel',
  })) return;
  const added = await api.post('/api/import', { runs: data.runs });
  await loadRuns();
  await selectRun(added[0].id);
}
