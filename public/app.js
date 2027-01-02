// ─────────────────────────────────────────────
//  POKÉDEX PANEL
// ─────────────────────────────────────────────
let dexOpen = false;
let dexLoaded = false;



// ─────────────────────────────────────────────
//  DAMAGE CALCULATOR (KinglerCalc embed)
// ─────────────────────────────────────────────
let calcOpen   = false;
let calcLoaded = false;
const CALC_URL = 'https://www.kinglercalc.com/';

function toggleCalc() {
  calcOpen = !calcOpen;
  const overlay = document.getElementById('calc-overlay');
  const btn     = document.getElementById('calc-btn');
  const iframe  = document.getElementById('calc-iframe');

  overlay.classList.toggle('hidden', !calcOpen);
  btn.classList.toggle('active', calcOpen);

  if (calcOpen && !calcLoaded) {
    iframe.src = CALC_URL;
    calcLoaded = true;
  }
}

function calcOpenTab() {
  window.open(CALC_URL, '_blank');
}

function calcIframeLoaded(iframe) {
  if (iframe.src && iframe.src !== 'about:blank') iframe.classList.add('ready');
  if (iframe.src && iframe.src !== 'about:blank') {
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc || !doc.body || doc.body.innerHTML.trim() === '') {
        document.getElementById('calc-blocked-banner')?.classList.remove('hidden');
      }
    } catch(e) {
      // Cross-origin — loaded fine
      document.getElementById('calc-blocked-banner')?.classList.add('hidden');
    }
  }
}


// Flips the colours of the embedded site (it can't follow our own theme)
function toggleInvert(kind) {
  const on = document.getElementById(`${kind}-iframe`).classList.toggle('inverted');
  const btn = document.getElementById(`${kind}-theme-btn`);
  btn.classList.toggle('active', on);
  btn.setAttribute('aria-pressed', String(on));
}

let dexCurrentUrl = 'https://dex.pokemonshowdown.com/';

function toggleDex() {
  dexOpen = !dexOpen;
  const overlay = document.getElementById('dex-overlay');
  const btn     = document.getElementById('dex-btn');
  const iframe  = document.getElementById('dex-iframe');

  overlay.classList.toggle('hidden', !dexOpen);
  btn.classList.toggle('active', dexOpen);

  if (dexOpen && !dexLoaded) {
    iframe.src = dexCurrentUrl;
    dexLoaded = true;
  }
  if (dexOpen) {
    setTimeout(() => document.getElementById('dex-search-input')?.focus(), 120);
  }
}

function openDexFor(species) {
  const slug = spriteId(species).replace('-', '');   // Showdown's own id, e.g. farfetchdgalar
  dexCurrentUrl = `https://dex.pokemonshowdown.com/pokemon/${slug}`;
  const iframe  = document.getElementById('dex-iframe');
  if (iframe) iframe.src = dexCurrentUrl;
  dexLoaded = true;
  dexOpen   = true;
  document.getElementById('dex-overlay').classList.remove('hidden');
  document.getElementById('dex-btn').classList.add('active');
  document.getElementById('dex-blocked-banner')?.classList.add('hidden');
  const input = document.getElementById('dex-search-input');
  if (input) input.value = species;
}

function dexSearch(e) {
  e.preventDefault();
  const val = document.getElementById('dex-search-input')?.value.trim();
  if (!val) return;
  openDexFor(val);
}

function dexOpenTab() {
  window.open(dexCurrentUrl, '_blank');
}

function dexIframeLoaded(iframe) {
  if (iframe.src && iframe.src !== 'about:blank') iframe.classList.add('ready');
  // If Showdown sends X-Frame-Options: DENY/SAMEORIGIN, the iframe stays blank
  // We can't read cross-origin contentDocument, so detect via a short timeout:
  // if the iframe src is not blank but appears empty after load, show the banner
  if (iframe.src && iframe.src !== 'about:blank') {
    try {
      // Will throw if cross-origin blocked
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc || !doc.body || doc.body.innerHTML.trim() === '') {
        document.getElementById('dex-blocked-banner')?.classList.remove('hidden');
      }
    } catch(e) {
      // Cross-origin — iframe loaded but we can't inspect it — that's fine, Showdown is showing
      document.getElementById('dex-blocked-banner')?.classList.add('hidden');
    }
  }
}

// ─────────────────────────────────────────────
//  SIDEBAR TOGGLE (Notion-style)
// ─────────────────────────────────────────────
let sidebarOpen = true;

function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  const sidebar = document.getElementById('sidebar');
  const toggle  = document.getElementById('sidebar-toggle');
  const layout  = document.querySelector('.layout');

  sidebar.classList.toggle('hidden', !sidebarOpen);
  toggle.classList.toggle('collapsed', !sidebarOpen);
  toggle.textContent = sidebarOpen ? '◀' : window.innerWidth < 900 ? 'Runs' : '▶';
  layout.classList.toggle('sidebar-hidden', !sidebarOpen);
}

// Phones/small tablets: start with the sidebar tucked away so the run gets the full width.
(function () {
  const init = () => { if (window.innerWidth < 900 && sidebarOpen) toggleSidebar(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


// ─────────────────────────────────────────────
//  SIDEBAR — active run display + drawer
// ─────────────────────────────────────────────
function toggleRunsDrawer() {
  const drawer  = document.getElementById('runs-drawer');
  const toggle  = document.getElementById('runs-drawer-toggle');
  const isOpen  = drawer.classList.contains('open');
  drawer.classList.toggle('open', !isOpen);
  toggle.classList.toggle('open', !isOpen);
}

function updateActiveRunDisplay(run) {
  const el = document.getElementById('active-run-display');
  if (!el) return;
  if (!run) {
    el.innerHTML = '<div class="no-active-run">No run selected yet</div>';
    return;
  }
  const statusColor = run.status === 'won'  ? 'var(--gold)'
                    : run.status === 'lost' ? 'var(--red)'
                    : 'var(--teal)';
  const maxB = getBadgeCount(run.game);
  el.innerHTML = `
    <div class="active-run-card">
      <div class="arc-label">Now playing</div>
      <div class="arc-name">${escapeHtml(run.game)}</div>
      <div class="arc-meta" style="color:${statusColor}">
        ${run.status.charAt(0).toUpperCase() + run.status.slice(1)}<span style="color:var(--text-dim)">, ${run.badges} of ${maxB} badges</span>
      </div>
    </div>`;
}

// app.js — Frontend Logic
//
// This file runs IN the browser (not on the server).
// It handles:
//   - Button clicks, form submissions
//   - Talking to the backend via "fetch()" — sending/receiving data over HTTP
//   - Updating the page HTML dynamically without reloading
//
// KEY CONCEPT: fetch() sends requests to the server.
//   const response = await fetch('/api/runs');     ← Ask server for data
//   const data = await response.json();            ← Parse the JSON response
//
// "await" means: wait for this to finish before moving on.
// Functions that use "await" must be marked "async".


// ─────────────────────────────────────────────
//  STATE — what the app currently "knows"
// ─────────────────────────────────────────────
let currentRunId = null;   // Which run is open
let allPokemon   = [];     // All Pokémon for the current run
let editingMonId = null;   // Which Pokémon is in the edit modal

// ─────────────────────────────────────────────
//  ZOOM CONTROLS
// ─────────────────────────────────────────────
let currentZoom = parseFloat(localStorage.getItem('nz-zoom') || '1');

function applyZoom(z) {
  currentZoom = Math.min(1.5, Math.max(0.6, z));
  // Drive zoom purely via font-size on :root — everything in rem/em scales with it.
  // Layout stays fluid, no clipping, no scrollbars.
  document.documentElement.style.fontSize = (currentZoom * 16) + 'px';
  const display = document.getElementById('zoom-level-display');
  if (display) display.textContent = Math.round(currentZoom * 100) + '%';
  localStorage.setItem('nz-zoom', currentZoom);
}

function initZoom() {
  applyZoom(currentZoom);
  document.getElementById('zoom-in-btn')?.addEventListener('click',  () => applyZoom(currentZoom + 0.1));
  document.getElementById('zoom-out-btn')?.addEventListener('click', () => applyZoom(currentZoom - 0.1));
  document.getElementById('zoom-reset-btn')?.addEventListener('click',() => applyZoom(1));
}


// ─────────────────────────────────────────────
//  REPEL MANIPULATION STRATEGIES
// ─────────────────────────────────────────────
// Full table: game / route / repel type / target species / level trick / step count
const REPEL_STRATS = [
  // ── GEN 1 ──
  { game:"Gen 1 (RBY)",   route:"Safari Zone",           repel:"Super Repel", target:"Scyther / Pinsir",   trick:"Lead lv.22-23 to block Nidoran, expose Scyther slot", steps:"500 steps (full Safari)" },
  { game:"Gen 1 (RBY)",   route:"Seafoam Islands B3F",   repel:"Max Repel",   target:"Articuno",            trick:"Lead lv.49 — repels all wild encounters on the floor", steps:"No step limit in dungeon" },

  // ── GEN 2 ──
  { game:"Gen 2 (GSC)",   route:"Mt. Silver",            repel:"Max Repel",   target:"Larvitar",            trick:"Lead lv.27 forces Larvitar (lv.20-25) slot to appear",  steps:"250 steps" },
  { game:"Gen 2 (GSC)",   route:"Ice Path B2F",          repel:"Super Repel", target:"Delibird",            trick:"Lead lv.29-33, repels Jynx & Swinub, exposes Delibird", steps:"150 steps" },
  { game:"Gen 2 (GSC)",   route:"National Park",         repel:"Repel",       target:"Scyther / Pinsir",    trick:"Lead lv.12, repels Caterpie/Metapod, exposes lv.13 slot",steps:"Contest area only" },

  // ── GEN 3 ──
  { game:"Gen 3 (RSE)",   route:"Safari Zone (Emerald)",  repel:"Super Repel", target:"Heracross",          trick:"Lead lv.27, repels Natu/Girafarig, exposes Heracross slot",steps:"500 steps" },
  { game:"Gen 3 (RSE)",   route:"Fiery Path",             repel:"Repel",       target:"Torkoal",            trick:"Lead lv.19 blocks Machop, exposes Torkoal (lv.18-20)",    steps:"100 steps" },
  { game:"Gen 3 (RSE)",   route:"Meteor Falls B1F-2",    repel:"Max Repel",   target:"Bagon",              trick:"Lead lv.44, repels all common mons, forces Bagon slot",   steps:"300 steps" },
  { game:"Gen 3 (FRLG)",  route:"Cerulean Cave 1F",      repel:"Max Repel",   target:"Chansey",            trick:"Lead lv.52, repels Ditto/Wobbuffet, exposes Chansey",     steps:"200 steps" },

  // ── GEN 4 ──
  { game:"Gen 4 (DPPt)",  route:"Route 225",             repel:"Max Repel",   target:"Ditto",              trick:"Lead lv.47 blocks Fearow/Raticate, exposes Ditto (lv.48-50)",steps:"200 steps" },
  { game:"Gen 4 (DPPt)",  route:"Mt. Coronet 4F",       repel:"Super Repel", target:"Clefairy",           trick:"Lead lv.28 blocks Zubat/Geodude, forces Clefairy slot",   steps:"150 steps" },
  { game:"Gen 4 (DPPt)",  route:"Victory Road (Pt)",    repel:"Max Repel",   target:"Gabite",             trick:"Lead lv.41 repels Steelix/Graveler, exposes Gabite",      steps:"300 steps" },
  { game:"Gen 4 (HGSS)",  route:"Safari Zone (custom)", repel:"Max Repel",   target:"Kangaskhan",         trick:"Lead lv.23-25, repels common slots, exposes Kangaskhan",  steps:"500 steps" },
  { game:"Gen 4 (HGSS)",  route:"Mt. Silver (floor 1)", repel:"Max Repel",   target:"Larvitar",           trick:"Lead lv.30, repels Ursaring/Donphan, forces Larvitar",    steps:"200 steps" },

  // ── GEN 5 ──
  { game:"Gen 5 (BW)",    route:"Route 13",              repel:"Super Repel", target:"Larvesta",           trick:"Lead lv.67+ repels everything else; Larvesta at lv.70",  steps:"250 steps" },
  { game:"Gen 5 (BW)",    route:"Route 8 (surf)",        repel:"Repel",       target:"Stunfisk",           trick:"Lead lv.24, repels Frillish, exposes Stunfisk (lv.25-27)",steps:"100 steps (surfing)" },
  { game:"Gen 5 (B2W2)",  route:"Reversal Mountain",    repel:"Super Repel", target:"Heatran (post-game)",trick:"Lead lv.65, repels Numel/Buneary, forces Heatran encounter",steps:"300 steps" },
  { game:"Gen 5 (B2W2)",  route:"Floccesy Ranch",       repel:"Repel",       target:"Mareep",             trick:"Lead lv.3 — Repel blocks nothing but forces you into only lv.4 slot",steps:"50 steps" },

  // ── BLAZE BLACK / VOLT WHITE ──
  { game:"Blaze Black/VW", route:"Relic Castle B1F",    repel:"Max Repel",   target:"Beldum",             trick:"Lead lv.10-11 repels common sand mons; Beldum appears at lv.12",steps:"200 steps" },
  { game:"Blaze Black/VW", route:"Relic Castle B1F",    repel:"Max Repel",   target:"Larvitar",           trick:"Lead lv.10-11; Larvitar at lv.12 in sand — same floor as Beldum",steps:"200 steps" },
  { game:"Blaze Black/VW", route:"Chargestone Cave B2F",repel:"Super Repel", target:"Rotom",              trick:"Lead lv.35 repels Joltik/Klink; Rotom appears at lv.36-38",steps:"200 steps" },
  { game:"Blaze Black/VW", route:"Lostlorn Forest",     repel:"Max Repel",   target:"Zorua / Eevee",      trick:"Lead lv.22+ repels Karrablast/Shelmet; Zorua/Eevee appear at lv.23",steps:"150 steps" },
  { game:"Blaze Black/VW", route:"Route 9 (shaking)",   repel:"Max Repel",   target:"Raikou / Entei",     trick:"Lead lv.48, repels Audino; legendaries in shaking grass at lv.50",steps:"Use shaking grass only" },
  { game:"Blaze Black/VW", route:"Route 10 (shaking)",  repel:"Super Repel", target:"Thundurus / Tornadus",trick:"Lead lv.37; legendary in shaking grass at lv.40 — won't run (unique to BB/VW!)",steps:"Shaking grass only" },

  // ── GEN 6 ──
  { game:"Gen 6 (XY)",    route:"Friend Safari",         repel:"N/A",         target:"Any Safari species", trick:"Friend Safari species are fixed per friend — no level trick needed, encounters always lv.30",steps:"No steps needed" },
  { game:"Gen 6 (XY)",    route:"Route 21",              repel:"Super Repel", target:"Hawlucha",           trick:"Lead lv.30, repels Noctowl/Altaria, forces Hawlucha at lv.31-32",steps:"200 steps" },
  { game:"Gen 6 (ORAS)",  route:"Route 113",             repel:"Repel",       target:"Skarmory",           trick:"Lead lv.26 repels Spinda/Seviper, exposes Skarmory (lv.27-28)",steps:"150 steps" },

  // ── GEN 7 ──
  { game:"Gen 7 (SM)",    route:"Wela Volcano Park",     repel:"Super Repel", target:"Kangaskhan",         trick:"Lead lv.18 repels Cubone, forces Kangaskhan (lv.19-22) slot",steps:"100 steps" },
  { game:"Gen 7 (SM)",    route:"Lush Jungle",           repel:"Max Repel",   target:"Jangmo-o",           trick:"Lead lv.24 repels Fomantis/Comfey, exposes Jangmo-o at lv.25-27",steps:"200 steps" },
  { game:"Gen 7 (USUM)",  route:"Poni Plains",           repel:"Max Repel",   target:"Kommo-o",            trick:"Lead lv.55, repels everything below, forces Kommo-o (lv.57-59)",steps:"300 steps" },

  // ── GEN 8 ──
  { game:"Gen 8 (SwSh)",  route:"Wild Area: Lake of Outrage",repel:"N/A",    target:"Version-exclusive dens",trick:"Weather-locked dens don't use repels — use Max Lure instead for overworld",steps:"Overworld, no steps" },
  { game:"Gen 8 (SwSh)",  route:"Route 7 (grass)",       repel:"Max Lure",    target:"Jangmo-o",           trick:"Max Lure repels mons below lv.35; lead lv.35 exposes Jangmo-o slot",steps:"250 steps" },

  // ── GEN 9 ──
  { game:"Gen 9 (SV)",    route:"Glaseado Mountain",     repel:"N/A (no repels in SV)",target:"Frigibax",  trick:"In SV, use Let's Go to auto-battle and avoid encounters. Frigibax spawns near the summit.",steps:"Overworld spawn — no repel needed" },
  { game:"Gen 9 (SV)",    route:"Area Zero",             repel:"N/A",         target:"Paradox mons",       trick:"Paradox Pokémon have fixed overworld spawns in Area Zero. Walk directly to spawn locations.", steps:"Fixed positions, no steps" },

  // ── GENERAL MECHANICS ──
  { game:"All gens",      route:"Any route",             repel:"Repel / Super / Max",target:"Any target above your lead",trick:"Repels block encounters where wild lv. ≤ lead lv. Your lead must be at or below the target level for it to work.",steps:"Repel: 100 steps / Super: 200 / Max: 250" },
];

function renderRepelStrats() {
  const container = document.getElementById('repel-strats-body');
  if (!container) return;
  const games = [...new Set(REPEL_STRATS.map(r => r.game))];
  container.innerHTML = games.map(game => {
    const rows = REPEL_STRATS.filter(r => r.game === game);
    const rowsHtml = rows.map(r => `
      <tr class="repel-row">
        <td class="repel-td repel-route">${r.route}</td>
        <td class="repel-td repel-repel">${r.repel}</td>
        <td class="repel-td repel-target">${r.target}</td>
        <td class="repel-td repel-trick">${r.trick}</td>
      </tr>`).join('');
    return `
      <div class="repel-game-group">
        <div class="repel-game-label">${game}</div>
        <table class="repel-table">
          <thead><tr>
            <th class="repel-th">Route</th>
            <th class="repel-th">Repel</th>
            <th class="repel-th">Target</th>
            <th class="repel-th">Trick</th>
          </tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }).join('');
}

function toggleRepelStrats() {
  const body   = document.getElementById('repel-strats-body');
  const toggle = document.getElementById('repel-toggle-btn');
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  toggle.textContent = isOpen ? 'Show' : 'Hide';
  if (!isOpen) renderRepelStrats();
}

// ─────────────────────────────────────────────
//  FUN FACTS — Nuzlocke tips + Pokédex trivia
// ─────────────────────────────────────────────
const FACTS = [
  // ── EXISTING: NUZLOCKE STRATEGY ──
  { cat:"NUZLOCKE",  text:"The single most common Nuzlocke-ending battle across all gens is Cynthia's Garchomp. Its Speed tier and Earthquake/Dragon Rush coverage has killed more runs than any single Pokémon in history." },
  { cat:"NUZLOCKE",  text:"Status moves win Nuzlockes. A paralysed or sleeping enemy takes exponentially less damage per turn — your team survives longer on fewer heals." },
  { cat:"NUZLOCKE",  text:"Never enter a rival battle on the route before a gym without a full heal. Rival fights have no forced save point before them and their teams are deceptively strong mid-game." },
  { cat:"NUZLOCKE",  text:"Keep a dedicated HM Slave in your PC. One death to Surf or Fly means losing a core team member permanently." },
  { cat:"NUZLOCKE",  text:"Type coverage beats raw power. A team with overlapping weaknesses will eventually run into a trainer who hard counters four of your six in one fight." },
  { cat:"NUZLOCKE",  text:"The mid-game is statistically the most dangerous part of a Nuzlocke — not the Elite Four. Trainer density spikes before Gym 5-6 while your team is still mid-evolution." },
  { cat:"ITEMS",     text:"Held items matter more in Nuzlockes than in normal runs. Leftovers on a tanky Pokémon can turn a 2HKO into a 3HKO and save your entire run." },
  { cat:"STATUS",    text:"Paralysis halves Speed and gives a 25% chance to fully lose a turn. Against fast sweepers, a well-timed Thunder Wave is worth more than an extra attacker." },
  { cat:"SPEED",     text:"Speed ties are resolved randomly. If you're relying on outspeeding an enemy by exactly 1 stat point, verify with a calculator — don't assume." },
  { cat:"NUZLOCKE",  text:"The Rival fight before the E4 in Gen 1 is a trap. Many players have entered that room healed for the E4 and got swept by a full-restore Blastoise they forgot was level 65." },
  { cat:"NUZLOCKE",  text:"In Gen 5, N's final battle has a fully healed Reshiram or Zekrom immediately followed by Ghetsis. Many Nuzlockes die to not saving a Full Restore for the transition." },
  { cat:"LEAD",      text:"Whitney's Miltank has Attract + Rollout + Milk Drink. The Attract strategy requires you to have a female Pokémon or one immune to Attract. Plan around this — don't walk in blind." },
  { cat:"GRINDING",  text:"Don't evolve just because you can. Charmeleon learns Slash at level 33. Charizard doesn't learn it at all — missing it means losing your best physical STAB for the entire mid-game." },
  { cat:"NUZLOCKE",  text:"Identify the three trainer battles in your game with the highest historical Nuzlocke kill rates. For Gen 4: Cyrus 2, Cynthia, and the Rival before Snowpoint City." },
  { cat:"ITEMS",     text:"In Gen 4 and later, Quick Balls have a 4× catch rate on turn 1. Throw one at every wild encounter before doing anything else. You will save Poké Balls and preserve HP." },

  // ── SPEED TIERS & PRIORITY ──
  { cat:"SPEED",     text:"Priority moves bypass Speed entirely. Aqua Jet, Bullet Punch, Mach Punch, Quick Attack, Sucker Punch, and Ice Shard all go first at +1 priority. Keep one on your team to revenge-kill threats that outspeed you." },
  { cat:"SPEED",     text:"Scarf items don't exist in the main story, but stat-lowering moves do. Growl stacks multiplicatively. Two Growls plus a burn can turn a 2HKO into a 5HKO on a physical attacker." },
  { cat:"SPEED",     text:"Tailwind doubles your entire team's Speed for 4 turns. One Tailwind user can let your whole team outspeed threats they normally couldn't. Noctowl, Pelipper, and Jumpluff all learn it early." },
  { cat:"SPEED",     text:"Paralysis reduces Speed to 50% in Gen 6+, and to 25% in Gen 1-5. A paralysed Starmie drops from 115 Speed to 57 — suddenly your Kadabra outspeeds it. Stun Spore is underrated insurance." },
  { cat:"SPEED",     text:"Trick Room reverses the Speed order for 5 turns. If a boss fight has a slow but powerful lead (like Cynthia's Spiritomb), your own Trick Room user can let a slow, powerful mon sweep first." },
  { cat:"SPEED",     text:"Nature affects base stats by 10%. A Modest nature raises SpAtk but lowers Attack. For Nuzlockes, check your caught Pokémon's nature — a Timid Jolteon may already outspeed threats a Quirky one wouldn't." },
  { cat:"SPEED",     text:"Agility doubles Speed. One use on a Charizard or Dodrio puts them above virtually every enemy in the game. It's a free sweep setup against any non-priority user." },
  { cat:"SPEED",     text:"Extreme Speed (priority +2) and Fake Out (priority +3, first turn only) beat nearly every other move. Arcanine and Ambipom are underused Nuzlocke weapons because of these moves." },

  // ── STATUS ABUSE ──
  { cat:"STATUS",    text:"Sleep is the strongest status in early gens. In Gen 1-4, sleep damage still happens while asleep. In Gen 5+, the target doesn't lose its sleep turn on wake. Always know which gen you're in before committing to a sleep strategy." },
  { cat:"STATUS",    text:"Spore from Parasect and Breloom has 100% accuracy for sleep. No other sleep move comes close. If you catch one, put them in your roster specifically for boss fights." },
  { cat:"STATUS",    text:"Toxic poison deals escalating damage each turn: 1/16, 2/16, 3/16... a Pokémon hit by Toxic is dead within 6-8 turns if not healed. Use it on tanky gym leaders with Milk Drink or Softboiled." },
  { cat:"STATUS",    text:"Freeze is random to inflict (Ice moves have 10% freeze chance) but lasts indefinitely until thawed. A frozen Pokémon is effectively removed from the fight. Blizzard in Hail is the most reliable freezer." },
  { cat:"STATUS",    text:"Burn halves physical Attack and deals 1/16 HP per turn (1/8 in Gen 6+). Will-O-Wisp any physical attacker you can't outspeed. Rotom, Mismagius, and Dusclops all learn it and can survive long enough to use it." },
  { cat:"STATUS",    text:"Yawn forces sleep next turn — not this turn. Use it when an enemy switches in, then swap to your damage dealer as they fall asleep. It bypasses Safeguard if the Yawn was used before the protect." },
  { cat:"STATUS",    text:"Confuse Ray + Paralysis (ConfuseParalysis) is a Gen 1-era strategy that reduces enemy action to around 37.5% chance of doing anything. Still viable against single dangerous threats in any gen." },
  { cat:"STATUS",    text:"Leech Seed siphons 1/8 HP per turn and transfers it to you. Against tanky Grass-weak opponents, Leech Seed + toxic is a passive kill that requires no direct damage and can win fights your team would normally lose." },

  // ── CLUTCH ITEM ROUTING ──
  { cat:"ITEMS",     text:"Never use your Revive mid-battle unless it's your last Pokémon. Revives in Nuzlockes raise a dead Pokémon, but that Pokémon is still dead by the rules. They're legitimately useless as combat items — save them to sell." },
  { cat:"ITEMS",     text:"X Speed + X Special in Gen 1 can turn any Pokémon into an unstoppable sweeper. X items stack multiplicatively and last the entire battle. Using two X Specials on your starter before the Elite Four is not cheese — it's resource management." },
  { cat:"ITEMS",     text:"Full Restores are worth hoarding for three specific moments: Cynthia (Gen 4), Steven/Wallace (Gen 3), and any double battle forced fight. Don't use them to recover from sloppy play earlier in a run." },
  { cat:"ITEMS",     text:"Lum Berry cures any status immediately when held. Against Morty, Clair, and other poison/sleep abusers, one Lum Berry on your lead avoids a run-ending status on turn 1." },
  { cat:"ITEMS",     text:"Sitrus Berry restores 25% HP when held. It's strictly better than Oran Berry mid-game. Any time you find one, put it on your most important team member before the next boss fight." },
  { cat:"ITEMS",     text:"The Amulet Coin doubles prize money. In a Nuzlocke you need heals. Money = heals. Equip it early and never take it off until you're flush with Full Restores." },
  { cat:"ITEMS",     text:"Scope Lens raises critical hit ratio. On high-crit moves like Slash, Night Slash, and Razor Leaf, it pushes crit rate to around 25%. On a Slash user, roughly 1 in 4 hits will do double damage." },
  { cat:"ITEMS",     text:"Shell Bell restores HP equal to 1/8 of damage dealt. On a high-damage sweeper, it can outpace chip damage from status or sand and effectively give you extra turns against stall teams." },
  { cat:"ITEMS",     text:"Escape Rope is one of the most undervalued items in Nuzlockes. One bad wild encounter deep in a cave with a weak lead can spiral. Keep two at all times. Never forget you have them." },

  // ── LEAD OPTIMIZATION ──
  { cat:"LEAD",      text:"Your lead in a boss fight should always be able to take at least one hit from the opponent's lead. A one-shot lead means you're immediately at a numbers disadvantage before you've even seen their team." },
  { cat:"LEAD",      text:"Roar and Whirlwind force switches on the enemy — they bypass Substitute, ignore accuracy checks, and cannot miss in Gen 3+. Use them to cycle through enemy AI teams before a boss and map their movesets." },
  { cat:"LEAD",      text:"False Swipe keeps wild Pokémon at 1 HP and never faints them. If you're trying to catch something specific, keeping a False Swipe user in your party removes the 'I accidentally fainted it' death spiral." },
  { cat:"LEAD",      text:"Taunt prevents status and support moves for 3 turns. Against Whitney (Attract + Rollout) or Clair (Safeguard + Thunder Wave), one Taunt user negates their entire strategy." },
  { cat:"LEAD",      text:"For Brock in Gen 1/3, any Pokémon with a Normal move is technically viable since his Pokémon can only use Rock and Normal types — the weakness system doesn't affect Normal attacks. The 'need Water/Grass' assumption is only true if you want a fast clear." },
  { cat:"LEAD",      text:"Intimidate activates on switch-in and lowers the enemy's Attack by one stage. Leading with an Intimidate user against physical sweepers — Luxray, Staraptor, Arcanine — buys you an extra hit before they KO you." },
  { cat:"LEAD",      text:"Sticky Web and Stealth Rock don't exist in early gens, but Thunder Wave on your lead effectively does the same job: neutering the enemy's Speed advantage before your slower team has to fight." },

  // ── SACRIFICE PLAYS & PIVOTS ──
  { cat:"SACRIFICE",  text:"A sacrifice play isn't a mistake — it's a resource trade. If your weakest Pokémon forces an enemy to burn a Full Restore, you traded a dead weight for an item. Calculate the trade before you write it off as a loss." },
  { cat:"SACRIFICE",  text:"U-turn and Volt Switch deal damage AND switch you out. They're the cleanest pivot tools in Nuzlockes — hit the enemy, bring in a safe switch, take no retaliation damage. Keep one on a fast Pokémon at all times." },
  { cat:"SACRIFICE",  text:"Memento drops the user's own stats to 0 and faints them, but halves the enemy's Attack and SpAtk. If a Pokémon is already doomed, Memento it first — that set-up win can let a sweeper solo what comes next." },
  { cat:"SACRIFICE",  text:"Destiny Bond faints both Pokémon when the user is KO'd. If you know you're going to lose a Pokémon anyway, Destiny Bond first. One for one against a trainer's ace is a massive value trade in a Nuzlocke." },
  { cat:"SACRIFICE",  text:"Healing Wish and Lunar Dance faint the user but fully restore the next Pokémon's HP and status. Latias, Lopunny, and Clefable all learn Healing Wish. Use a Pokémon you're about to box anyway." },
  { cat:"SACRIFICE",  text:"Pain Split averages both Pokémon's HP. Against a low-HP enemy, it drains you. Against a full-HP bulky enemy, it refills you to near-full. The best defensive pivot move against tanky boss Pokémon." },
  { cat:"SACRIFICE",  text:"Baton Pass transfers stat boosts to the next Pokémon. One Swords Dance or Calm Mind on a setup user, then Baton Pass out — your fragile sweeper comes in at +2 without having to set up themselves." },

  // ── GRINDING & LEVEL THRESHOLDS ──
  { cat:"GRINDING",  text:"Never be more than 5 levels below the gym leader's ace. At -5 levels, you're taking roughly 25-30% more damage per hit. At -8 levels, a two-hit KO becomes a one-hit KO on most matchups." },
  { cat:"GRINDING",  text:"The exp share in Gen 6+ splits exp across the entire party. Turn it off for boss fights — having an underlevelled Pokémon soak exp during a dangerous fight is worse than the gain. Level-gate your backliners deliberately." },
  { cat:"GRINDING",  text:"In Gen 2, the Day Care raises Pokémon by 1 level per step taken. You can passively grind while running errands. 1000 steps is roughly a level — deposit weak backliners and forget about them between major fights." },
  { cat:"GRINDING",  text:"The Vs. Seeker in Gen 3-4 lets you rematch trainers infinitely. The two trainers on the long route north of Pallet Town (FireRed) are the best early grind in the game — high levels, accessible early, no HMs needed." },
  { cat:"GRINDING",  text:"Lucky Egg gives 1.5× EXP to the holder. In Gen 5+, it's farmable from wild Chansey in the post-game. In Gen 4, Blissey can hold them. Even mid-run, a Lucky Egg holder can close a 10-level gap in one dungeon." },
  { cat:"GRINDING",  text:"Know your evolution level breakpoints. Haunter evolves by trade — if you can't trade, it stays Haunter forever. Plan your final team around evolutions that are achievable without external resources." },
  { cat:"GRINDING",  text:"The E4 rematch in Gen 4+ has significantly higher levels than the first clear. If you're grinding for the post-game champion rematch, expect levels 10-15 higher than your original clear fight." },
  { cat:"GRINDING",  text:"In Gen 5, Audino gives the most base EXP of any common wild Pokémon. Rustling grass always contains either an Audino or a rare Pokémon. In a Nuzlocke, rustle-spot encounters are your best grind spots from the beginning." },

  // ── DEEP POKÉDEX LORE ──
  { cat:"LORE",      text:"Gengar is canonically the shadow of a Clefable. They share identical base stat totals (600), near-identical weight, and have mirror-image body silhouettes." },
  { cat:"LORE",      text:"Spiritomb was imprisoned inside an Odd Keystone as punishment for 108 misdeeds. The number 108 appears in Buddhism as the number of earthly temptations — it is not a coincidence." },
  { cat:"LORE",      text:"Shedinja doesn't evolve from Nincada — it IS the shed exoskeleton. When Nincada evolves, the hollow shell becomes Shedinja if you have an empty party slot and a Poké Ball." },
  { cat:"LORE",      text:"Volcarona is described in the Pokédex as a substitute sun. Ancient people worshipped it during volcanic winters when ash blocked sunlight for years at a time." },
  { cat:"LORE",      text:"Alakazam's Pokédex entry claims an IQ exceeding 5,000 and perfect recall of every experience since birth. It cannot use its body freely because its muscles atrophied from pure brain growth." },
  { cat:"LORE",      text:"Hydreigon has three heads but only the central one has a brain. The arm-heads operate on pure instinct and cannot be controlled — which is why Hydreigon has no friends." },
  { cat:"LORE",      text:"Aegislash can take control of the weak-willed, and Pokédex entries across games describe it having guided entire kingdoms from behind the throne without a single king knowing." },
  { cat:"LORE",      text:"Cubone wears the skull of its deceased mother. The cries it makes at night, mistaken for its mother's voice, are actually the echoes bouncing inside the skull it wears." },
  { cat:"LORE",      text:"Gardevoir will create a micro black hole to protect its trainer. The entry says it warps space itself — which would technically destroy everything within several kilometers." },
  { cat:"LORE",      text:"Darkrai doesn't cause nightmares intentionally. It gives them involuntarily just by being nearby, which is why it lives alone on a tiny island to avoid hurting people." },
  { cat:"LORE",      text:"Tyranitar's body is stated to be so powerful that mountains crumble wherever it walks. Its presence shifts entire ecosystems — maps have to be redrawn after it migrates." },

  // ── GLITCHES AND TECH ──
  { cat:"TECH",      text:"The Missingno. encounter in Gen 1 is caused by the game reading your name as a species ID when it shouldn't. The letters of your name map to character codes that trigger wild encounters in undefined memory." },
  { cat:"TECH",      text:"In Gen 1, the Special stat controls both Special Attack and Special Defense. This means a Pokémon like Alakazam that sweeps also has a legitimately hard-to-break special defense — by design." },
  { cat:"TECH",      text:"Wrapping moves in Gen 1 don't just deal chip damage — they prevent the opponent from attacking for their duration. This was considered a top-tier competitive strategy and was later nerfed hard." },
  { cat:"TECH",      text:"In Gen 4, you can get a Pokémon with any moveset using the Cloning Glitch in the GTS. The glitch overwrites cartridge save data temporarily and can corrupt saves — it was patched but not before being widely exploited." },
  { cat:"TECH",      text:"HeartGold and SoulSilver secretly run two separate processors simultaneously — one for the Pokéwalker communication protocol and one for the main game. This is why the cartridges run slightly hotter than other DS games." },

  // ── CONSPIRACY TIER ──
  { cat:"LORE",      text:"Lavender Town's original BGM in the Japanese release had a higher-pitched, dissonant version. The Lavender Town Syndrome creepypasta claims it caused headaches in children — fabricated, but the music WAS changed between versions and the original IS measurably more abrasive." },
  { cat:"LORE",      text:"AZ's Floette in X/Y cannot be obtained legitimately. The data exists in the game with unique stats, but no event was ever distributed. Game Freak cited 'not wanting to make AZ's story feel less special' — the only time narrative reasons were given for withholding a Pokémon." },
  { cat:"LORE",      text:"In Scarlet and Violet, the professor who sends you emails is dead before the game begins. This is not ambiguous — the timeline makes it impossible for them to have survived. Every piece of dialogue takes on a different tone once you realise." },

  // ── BLAZE BLACK / VOLT WHITE SPECIFIC ──
  { cat:"TECH",      text:"In Blaze Black / Volt White, Thundurus (BB) and Tornadus (VW) don't roam — they wait stationary in shaking grass on Route 10. Use a Max Repel with a lv.37 lead to force the encounter. This is unique among all roaming legends." },
  { cat:"TECH",      text:"BB/VW gives you every starter from Gen 1–4 in the wild by Gym 3. Dreamyard has Jirachi at 1% in shaking grass. Lostlorn Forest has both Mew AND Celebi in doubles grass. Route 3 has starter Pokémon as normal encounters — you are spoilt for choice early." },
  { cat:"NUZLOCKE",  text:"In Blaze Black / Volt White, Burgh's gym is a Double Battle with 6 Pokémon. Leavanny uses Swords Dance — if it moves first it can two-shot most of your team. Lead with Fire moves and prioritise it immediately." },
  { cat:"NUZLOCKE",  text:"Drayden in BB/VW is a Rotation Battle with 6 Dragon types including Charizard and Salamence. Both have Fire coverage that walls Ice users. Bring a Dragon move user AND a backup Ice Beam attacker." },
  { cat:"NUZLOCKE",  text:"The E4 in BB/VW Round 1 are all Double Battles. Bring Pokémon that can handle doubles pressure — spread moves like Earthquake hit your own partner. Fainting a partner in doubles counts as a death in Nuzlocke." },
  { cat:"ITEMS",     text:"In BB/VW, Gliscor on Skyla's team holds a Toxic Orb for Poison Heal. Electric and Ice moves still KO it, but don't try to stall it out — it heals more than it takes each turn from status." },
  { cat:"SPEED",     text:"In BB/VW, Clay's Excadrill has Sand Rush but there's no permanent sandstorm. If Clay uses a sandstorm move mid-fight, Excadrill's Speed doubles — be ready to revenge kill with priority." },
  { cat:"GRINDING",  text:"BB/VW has an Audino rework: shaking grass appears everywhere. Audino grinding is extremely fast — you can over-level quickly. If you're using level caps for Nuzlocke, be strict about not grinding past the next gym leader's ace." },
];

let lastFactIndex = -1;
let activeFacCat = null;


function filterFact(cat, btn) {
  activeFacCat = cat;
  document.querySelectorAll('.fact-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  showFact(cat);
}

function showFact(forceCat) {
  const pool = forceCat
    ? FACTS.filter(f => f.cat === forceCat)
    : FACTS;
  if (!pool.length) return;
  let idx;
  do { idx = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && pool[idx] === FACTS[lastFactIndex]);
  const fact = pool[idx];
  lastFactIndex = FACTS.indexOf(fact);
  const el = document.getElementById('fact-text');
  const catEl = document.getElementById('fact-cat-label');
  if (catEl) catEl.textContent = fact.cat.charAt(0) + fact.cat.slice(1).toLowerCase();
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = fact.text;
      el.style.opacity = '1';
    }, 200);
  }
}

// ─────────────────────────────────────────────
//  API HELPERS — wrappers around fetch()
// ─────────────────────────────────────────────

// These are small helper functions so we don't repeat ourselves.
// Instead of writing fetch(...) everywhere, we call api.get(), api.post(), etc.

// `api` lives in feedback.js, which also shows the bar when a request fails.


// ─────────────────────────────────────────────
//  RUNS
// ─────────────────────────────────────────────

async function loadRuns() {
  const runs = await api.get('/api/runs');
  renderRunList(runs);
}

function renderRunList(runs) {
  const container = document.getElementById('run-list');
  if (!runs.length) {
    container.innerHTML = '<div class="empty-state">No runs yet. Press New run to start one.</div>';
    return;
  }

  // Group runs by game name
  const groups = {};
  runs.forEach(run => {
    if (!groups[run.game]) groups[run.game] = [];
    groups[run.game].push(run);
  });

  // Build one collapsible group per game
  let html = '';
  for (const [game, gameRuns] of Object.entries(groups)) {
    const hasActive = gameRuns.some(r => r.id === currentRunId);
    const runCount  = gameRuns.length;

    const runsHtml = gameRuns.map((run, idx) => {
      const statusColor = run.status === 'won'  ? 'var(--gold)'
                        : run.status === 'lost' ? 'var(--red)'
                        : 'var(--teal)';
      return `<div class="run-item ${run.id === currentRunId ? 'active' : ''}" role="button" tabindex="0" data-id="${run.id}">
        <div class="run-item-name">${escapeHtml(run.game)} <span class="run-number">#${idx + 1}</span></div>
        <div class="run-item-meta" style="color:${statusColor}">${run.status.charAt(0).toUpperCase() + run.status.slice(1)}, ${run.badges} of ${getBadgeCount(run.game)} badges</div>
      </div>`;
    }).join('');

    html += `<div class="run-group">
      <div class="run-group-header${hasActive ? ' has-active' : ''}" role="button" tabindex="0" aria-expanded="${hasActive}" onclick="toggleGroup(this)">
        <span class="run-group-name">${escapeHtml(game)}</span>
        <div class="run-group-right">
          <span class="run-group-count">${runCount} run${runCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
      <div class="run-group-body${hasActive ? ' open' : ''}">${runsHtml}</div>
    </div>`;
  }

  container.innerHTML = html;
  container.querySelectorAll('.run-item').forEach(el => {
    el.addEventListener('click', () => {
      if (window.innerWidth < 900 && sidebarOpen) toggleSidebar();
      selectRun(Number(el.dataset.id));
    });
  });
}

function toggleGroup(header) {
  header.setAttribute('aria-expanded', header.nextElementSibling.classList.toggle('open'));
}

async function createRun(game) {
  const run = await api.post('/api/runs', { game });
  if (window.innerWidth < 900 && sidebarOpen) toggleSidebar();
  switchTab('party');
  await selectRun(run.id);
}

async function selectRun(id) {
  await saveNotesIfChanged();          // never drop what was typed in the run being left
  await closeFaintBar();
  const ticket = selectRun.last = {};  // if another run is picked while this one loads, that one wins
  const [run, mons] = await Promise.all([api.get(`/api/runs/${id}`), api.get(`/api/runs/${id}/pokemon`)]);
  if (ticket !== selectRun.last) return;
  await saveNotesIfChanged();          // or typed while the next run was loading
  if (ticket !== selectRun.last) return;
  currentRunId = id;
  currentRun   = run;
  allPokemon   = mons;
  try { localStorage.setItem('nz-last-run', id); } catch (e) { /* the home screen just won't offer it */ }

  document.getElementById('no-run-msg').classList.add('hidden');
  document.getElementById('run-detail').classList.remove('hidden');
  document.getElementById('hof-section').classList.add('hidden');

  updateActiveRunDisplay(run);
  document.getElementById('run-title-display').textContent    = run.game;
  document.getElementById('run-title-display').dataset.game   = run.game;
  document.getElementById('run-date-display').textContent  =
    'Started ' + niceDate(run.created_at);
  document.getElementById('run-status-select').value = run.status;
  document.getElementById('notes-textarea').value    = run.notes || '';
  markNotes();
  updateStatusBadge(run.status);
  const maxB = getBadgeCount(run.game);
  document.getElementById('badge-count').textContent = run.badges;
  document.querySelector('.badge-label').textContent  = `of ${maxB} badges`;
  // Call after a microtask so run-detail is fully painted before pips inject
  requestAnimationFrame(() => updateBadgePips(run.badges, maxB));

  // Populate the location dropdown for this game
  populateLocationDropdown(run.game);
  const nick = document.getElementById('add-nickname');   // half-typed for the run being left
  nick.value = nick.dataset.userEdited = '';
  document.getElementById('save-import').classList.toggle('hidden', !canReadSave(run.game));

  initTeamBuilderFromParty();
  renderTeamBuilder();
  renderParty();
  renderBox();
  renderGraveyard();
  renderLog();
  renderRoutes();
  renderStats();
  await renderGuide();       // sets the difficulty and starter, which the cap depends on
  refreshRunTools();
  await loadRuns();
}

async function deleteRun() {
  if (!currentRunId) return;
  const n = allPokemon.length;
  if (!await ask({
    title: `Delete this ${currentRun.game} run?`,
    text:  `Started ${niceDate(currentRun.created_at)}, with ${n} Pokémon. The run, its notes and everything in it go for good. Export it first if you might want it back.`,
    yes: 'Delete run', no: 'Keep it', danger: true,
  })) return;
  await api.delete(`/api/runs/${currentRunId}`);
  await goHome();
}

// Back to the home screen, with no run open
async function goHome() {
  await closeFaintBar(false);
  currentRunId = currentRun = null;
  allPokemon   = [];
  updateActiveRunDisplay(null);
  document.getElementById('run-detail').classList.add('hidden');
  document.getElementById('hof-section').classList.add('hidden');
  document.getElementById('no-run-msg').classList.remove('hidden');
  await loadRuns();
  await showLastRun();
}

// The home screen leads with the run you had open last, or the newest one still going
async function showLastRun() {
  const runs = await api.get('/api/runs');
  let last;
  try { last = Number(localStorage.getItem('nz-last-run')); } catch (e) { /* storage blocked */ }
  const run = runs.find(r => r.id === last)
    || [...runs].sort((a, b) => (a.status !== 'active') - (b.status !== 'active') || new Date(b.created_at) - new Date(a.created_at))[0];
  const hero = document.getElementById('home-hero');
  if (!run) {
    hero.innerHTML = `<h2>Start your first run</h2>
      <p>Pick the game you are playing. The tracker brings its routes, encounters and bosses.</p>
      <button class="btn btn-primary" onclick="startNewRun()">Choose a game</button>`;
    return;
  }
  const mons  = await api.get(`/api/runs/${run.id}/pokemon`);
  const team  = mons.filter(m => m.status === 'party').slice(0, 6);
  const count = mons.filter(m => m.status === 'dead').length;
  hero.innerHTML = `<h2>${escapeHtml(run.game)}</h2>
    <p>${run.badges} of ${getBadgeCount(run.game)} badges, ${mons.length} caught, ${count} fallen</p>
    ${team.length ? `<div class="home-team">${team.map(m => `<div class="home-mon">${spriteImg(m.species, 'home-sprite')}<span>${escapeHtml(m.nickname || m.species)}</span></div>`).join('')}</div>` : ''}
    <div class="home-actions">
      <button class="btn btn-primary" onclick="selectRun(${run.id})">${run.status === 'active' ? 'Continue' : 'Open'} this run</button>
      <button class="btn" onclick="startNewRun()">Start a new run</button>
    </div>`;
}

// From an empty party, box or log straight to the form that fills it
function startAdding(status = 'party') {
  switchTab('party');
  document.getElementById('add-status').value = status;
  document.getElementById('add-location').focus();
}

async function updateRunStatus() {
  const select = document.getElementById('run-status-select');
  const status = select.value, was = currentRun.status;
  try { await patchRun({ status }); }
  catch (e) { select.value = was; throw e; }   // show what is really saved
  updateStatusBadge(status);
  refreshRunTools();
  await loadRuns();
  if (status === 'won' && was !== 'won') await celebrateWin(currentRun, allPokemon);
}

function updateStatusBadge(status) {
  const badge = document.getElementById('run-status-badge');
  badge.textContent = status.charAt(0).toUpperCase() + status.slice(1);
  badge.className   = `status-badge status-${status}`;
}

// ─────────────────────────────────────────────
//  DROPDOWN CASCADE — Location → Species
// ─────────────────────────────────────────────

// Fill the location dropdown with routes from the current game.
// Called when a run is selected.
function populateLocationDropdown(gameName) {
  const routes = getRoutes(gameName);
  const locSel = addField('add-location', routes.length ? 'select' : 'input', 'Type the route or location');
  addField('add-species', routes.length ? 'select' : 'input', 'Type the species');
  if (routes.length) {
    locSel.innerHTML = '<option value="">Route or location</option>';
    routes.forEach(r => locSel.add(new Option(r.name, r.name)));
    markUsedLocations();
  }
  populateSpeciesDropdown(gameName, '');
  updateLevelInput(gameName, '');
}

// A game with no routes in the data gets boxes to type in. The next game with routes gets its lists back.
function addField(id, tag, hint) {
  const old = document.getElementById(id);
  if (old.tagName.toLowerCase() === tag) { if (tag === 'input') old.value = ''; return old; }
  const field = Object.assign(document.createElement(tag), { id, className: 'input' });
  field.setAttribute('aria-label', id === 'add-location' ? 'Route or location' : 'Species');
  if (tag === 'input') field.placeholder = hint;
  old.replaceWith(field);
  return field;
}

// Ticks off the places already used. What is picked or typed in the form stays as it is.
function markUsedLocations() {
  const used = new Set(allPokemon.map(m => m.location).filter(Boolean));
  document.querySelectorAll('#add-location option').forEach(o => {
    if (!o.value) return;
    o.disabled    = used.has(o.value);
    o.textContent = o.disabled ? `✓ ${o.value}` : o.value;
    o.style.color = o.disabled ? 'var(--text-dim)' : '';
  });
}

// Swap the level input between a <select> (when route has levels) and <input> (fallback)
function updateLevelInput(gameName, routeName) {
  const wrap  = document.getElementById('level-input-wrap');
  const levels = routeName ? getRouteLevels(gameName, routeName) : null;

  if (levels) {
    // Parse "12-18" or "5" into min/max
    const parts = levels.split('-').map(Number);
    const min   = parts[0];
    const max   = parts.length > 1 ? parts[1] : parts[0];

    let opts = '<option value="">Lv.</option>';
    for (let i = min; i <= max; i++) {
      opts += `<option value="${i}">${i}</option>`;
    }
    // An area's range is its usual one. Surfing, fishing and swarms can fall outside it.
    opts += '<optgroup label="Other levels">';
    for (let i = 1; i <= 100; i++) if (i < min || i > max) opts += `<option value="${i}">${i}</option>`;
    opts += '</optgroup>';
    wrap.innerHTML = `<select class="input input-sm" id="add-level">${opts}</select>`;
  } else {
    wrap.innerHTML = '<input class="input input-sm" placeholder="Lv." id="add-level" type="number" min="1" max="100" />';
  }
}

// Fill the species dropdown.
// If a route is selected, show only that route's encounters.
// Otherwise show all unique Pokémon available in the game.
function populateSpeciesDropdown(gameName, routeName) {
  const specSel = document.getElementById('add-species');
  if (specSel.tagName !== 'SELECT') { checkDupe(); return; }   // typed by hand
  specSel.innerHTML = '<option value="">Species</option>';

  let list = [];
  if (routeName) {
    list = getEncounters(gameName, routeName);
  } else {
    // Flatten all encounters across all routes, deduplicate
    const all = getRoutes(gameName).flatMap(r => r.encounters);
    list = [...new Set(all)].sort();
  }

  list.forEach(name => {
    const opt = document.createElement('option');
    opt.value = opt.textContent = name;
    specSel.appendChild(opt);
  });
  markDupeOptions();
  checkDupe();
}


// ─────────────────────────────────────────────
//  BADGES
// ─────────────────────────────────────────────

async function changeBadges(delta) {
  const was      = currentRun.badges || 0;
  const newCount = Math.max(0, Math.min(getBadgeCount(currentGameName()), was + delta));
  // Taking a badge back also takes back any "beaten" mark at or after that leader
  const bosses   = getBosses(currentGameName());
  const leader   = bosses.findIndex(b => gymNo(b) === newCount + 1);
  const undo     = delta < 0 && leader >= 0 && beatenIndex(bosses) >= leader;
  const updated  = await patchRun({ badges: newCount, ...(undo && { beaten: '' }) });
  showBadges(was, updated.badges);
  refreshRunTools();
  await loadRuns();
}

function showBadges(from, to) {
  const maxBadge = getBadgeCount(currentGameName());
  rollNumber(document.getElementById('badge-count'), from, to);
  document.querySelector('.badge-label').textContent  = `of ${maxBadge} badges`;
  updateBadgePips(to, maxBadge, from);
}

// Each digit that changed rolls into place. Up when the number grows, down when it drops.
function rollNumber(el, from, to) {
  el.textContent = to;
  if (from === to || lessMotion()) return;
  const now = String(to), was = String(from).padStart(now.length, ' ').slice(-now.length);
  el.innerHTML = [...now].map((d, i) => d === was[i] ? d
    : `<span class="roll ${to > from ? '' : 'roll-down'}"><span class="roll-was" aria-hidden="true">${was[i]}</span><span class="roll-now">${d}</span></span>`
  ).join('');
  clearTimeout(rollNumber.timer);
  rollNumber.timer = setTimeout(() => { el.textContent = to; }, 350);
}

// "from" is the count before a change: plates won since then fill up, plates lost since then empty again
function updateBadgePips(count, maxBadges, from = count) {
  const total = maxBadges || getBadgeCount(currentGameName()) || 8;
  const pips  = document.getElementById('badge-pips');
  if (!pips) return;
  pips.innerHTML = Array.from({ length: total }, (_, i) =>
    `<div class="badge-pip ${i < count ? 'earned' : ''} ${i >= from && i < count ? 'just-earned' : i >= count && i < from ? 'just-lost' : ''}"></div>`
  ).join('');
}


// ─────────────────────────────────────────────
//  POKÉMON — ADD / RENDER
// ─────────────────────────────────────────────

// Helper: get the actual game name for the current run
// We store it in a data attribute on the run title element
function currentGameName() {
  return document.getElementById('run-title-display').dataset.game || '';
}

async function addPokemon() {
  const species  = document.getElementById('add-species').value.trim();
  const nickname = document.getElementById('add-nickname').value.trim();
  const levelEl  = document.getElementById('add-level');
  const level    = Number(levelEl.value);
  const location = document.getElementById('add-location').value.trim();
  const status   = document.getElementById('add-status').value;

  if (!species) { fieldError(document.getElementById('add-species'), 'Pick a species first.'); return; }
  if (!(level >= 1 && level <= 100)) { fieldError(levelEl, `Give ${species} a level from 1 to 100. The level cap needs it.`); return; }

  const newMon = await api.post(`/api/runs/${currentRunId}/pokemon`, {
    species, nickname, level, location, status
  });

  allPokemon.push(newMon);
  initTeamBuilderFromParty();
  renderTeamBuilder();
  renderParty();
  renderBox();
  renderLog();
  renderRoutes();
  renderStats();

  // Refresh location dropdown to mark the just-used route as taken
  populateLocationDropdown(currentGameName());

  // Reset only nickname + level — keep route/species for quick re-entry on same route
  const nicknameEl = document.getElementById('add-nickname');
  nicknameEl.dataset.userEdited = '';
  document.getElementById('add-level').value = '';
  // Re-autofill nickname with current species so next add is still pre-filled
  const currentSpecies = document.getElementById('add-species').value;
  nicknameEl.value = currentSpecies || '';
  refreshRunTools();
}

// Filter allPokemon by status and render cards
function renderParty() {
  const party = allPokemon.filter(m => m.status === 'party');
  document.getElementById('party-list').innerHTML =
    party.length
      ? party.map(pokemonCardHTML).join('')
      : `<div class="empty-state"><p>Nobody in your party yet. Fill in the row above and your first catch shows up here.</p></div>`;
  attachCardListeners('party-list');
}

function renderBox() {
  const box = allPokemon.filter(m => m.status === 'box');
  document.getElementById('box-list').innerHTML =
    box.length
      ? box.map(pokemonCardHTML).join('')
      : `<div class="empty-state"><p>Your PC box is empty. Pokémon you are not using wait here.</p><button class="btn" onclick="startAdding('box')">Add one to the box</button></div>`;
  attachCardListeners('box-list');
}

function renderGraveyard() {
  const dead = allPokemon.filter(m => m.status === 'dead');
  document.getElementById('graveyard-list').innerHTML =
    dead.length
      ? dead.map(pokemonCardHTML).join('')
      : '<div class="empty-state">Nobody has fallen yet. Keep it that way.</div>';
  attachCardListeners('graveyard-list');
}

function renderLog() {
  const tbody = document.getElementById('log-tbody');
  if (!allPokemon.length) {
    tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state"><p>Nothing caught yet. Every encounter you add is listed here.</p><button class="btn" onclick="startAdding()">Add a Pokémon</button></div></td></tr>`;
    return;
  }

  tbody.innerHTML = allPokemon.map(m => `
    <tr>
      <td>${escapeHtml(m.species)}</td>
      <td>${m.nickname && m.nickname !== m.species ? escapeHtml(m.nickname) : ''}</td>
      <td>${escapeHtml(m.location || '—')}</td>
      <td>Lv.${m.level}</td>
      <td><span class="log-status ${m.status}">${m.status.charAt(0).toUpperCase() + m.status.slice(1)}</span></td>
    </tr>
  `).join('');
}

// ─────────────────────────────────────────────
//  LEAVING A LIST
// ─────────────────────────────────────────────
// Call before re-rendering. It remembers where the cards are, and returns a function to call
// after the re-render that plays the change:
//   'fell'    the card drains to grey, folds away, and the others close the gap
//   'deleted' the same fold, tinted red
//   'moved'   party ⇄ box happens all the time, so the others just close the gap
// The list itself is already up to date by then, so nothing waits for the animation.
function watchCardLeave(monId, how) {
  const card = [...document.querySelectorAll(`.pokemon-card[data-id="${monId}"]`)].find(c => c.offsetParent);
  if (!card || lessMotion()) return () => {};
  const grid   = card.parentElement;
  const spots  = new Map([...grid.children].map(c => [c.dataset.id, { x: c.offsetLeft, y: c.offsetTop }]));
  const height = grid.offsetHeight;
  const box    = { left: card.offsetLeft, top: card.offsetTop, width: card.offsetWidth, height: card.offsetHeight };

  return () => {
    const fold = how === 'moved' ? 0 : how === 'fell' ? 700 : 350;
    if (fold) {
      const ghost = card.cloneNode(true);
      ghost.removeAttribute('data-id');
      ghost.setAttribute('aria-hidden', 'true');
      ghost.inert = true;
      ghost.classList.add('leaving', how);
      for (const k in box) ghost.style[k] = box[k] + 'px';
      grid.append(ghost);
      setTimeout(() => ghost.remove(), fold);
    }
    const wait = Math.max(0, fold - 100);
    const glide = { duration: 250, delay: wait, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'backwards' };
    grid.querySelectorAll('.pokemon-card[data-id]').forEach(c => {
      const was = spots.get(c.dataset.id);
      const dx = was ? was.x - c.offsetLeft : 0, dy = was ? was.y - c.offsetTop : 0;
      if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], glide);
    });
    const newHeight = grid.offsetHeight;
    if (newHeight < height) grid.animate([{ minHeight: height + 'px' }, { minHeight: newHeight + 'px' }], glide);
  };
}

// Build the HTML string for one Pokémon card
function pokemonCardHTML(mon) {
  const cap = overCap(mon);
  // Hide the nickname line when it is just the species name repeated
  const hasNick = mon.nickname && mon.nickname.trim().toLowerCase() !== (mon.species || '').trim().toLowerCase();
  const nickname = hasNick
    ? `<div class="nickname">${escapeHtml(mon.nickname)}</div>`
    : '';
  const cause = mon.cause_of_death && mon.status === 'dead'
    ? `<div class="cause-of-death">${escapeHtml(mon.cause_of_death)}</div>`
    : '';

  const sprite = `<div class="sprite-wrap">${spriteImg(mon.species, 'sprite')}</div>`;

  // Type pills
  const types = (typeof getPokemonTypes !== 'undefined') ? getPokemonTypes(mon.species) : [];
  const typePills = types.map(t =>
    `<span class="type-pill" style="${typeStyle(t)}">${t}</span>`
  ).join('');
  const typeLine = types.length ? `<div class="type-pills">${typePills}</div>` : '';

  return `
    <div class="pokemon-card ${mon.status === 'dead' ? 'dead' : ''}" data-id="${mon.id}" tabindex="0" role="group" aria-label="${escapeHtml(mon.nickname || mon.species)}, level ${mon.level}. Press Enter to edit">
      <div class="card-inner">
        ${sprite}
        <span class="card-level${cap ? ' over' : ''}">Lv.${mon.level}</span>
        <button class="species dex-link" data-species="${escapeHtml(mon.species)}" title="Open in Pokédex">${escapeHtml(mon.species)}</button>
        ${typeLine}
        ${cap ? `<div class="card-over">Over the Lv.${cap.level} cap</div>` : ''}
        ${nickname}
        <div class="card-meta">${escapeHtml(mon.location || 'Unknown')}</div>
        ${cause}
      </div>
      ${mon.status === 'dead' ? '' : `<button class="btn-faint" aria-label="${escapeHtml(mon.nickname || mon.species)} fainted">Fainted</button>`}
    </div>
  `;
}

function attachCardListeners(containerId) {
  document.getElementById(containerId).querySelectorAll('.pokemon-card').forEach(card => {
    card.addEventListener('click', () => openEditModal(Number(card.dataset.id)));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === card) { e.preventDefault(); card.click(); } });
    card.querySelector('.btn-faint')?.addEventListener('click', e => { e.stopPropagation(); whileBusy(() => faintMon(Number(card.dataset.id)))(e); });
    card.querySelector('.dex-link').addEventListener('click', e => {
      e.stopPropagation();
      openDexFor(e.currentTarget.dataset.species);
    });
  });
}


// ─────────────────────────────────────────────
//  FAINTED
// ─────────────────────────────────────────────
// One press sends it to the graveyard. Then a bar offers a cause of death, and Undo.
let fallen = null;   // the Pokémon as it was before it fell

async function faintMon(id) {
  const before = allPokemon.find(m => m.id === id);
  if (!before || before.status === 'dead') return;
  await closeFaintBar();
  const dead = await api.patch(`/api/pokemon/${id}`, { status: 'dead', badges_at_death: currentRun.badges || 0, cause_of_death: '' });
  if (!putPokemon(dead)) return;
  const playLeave = watchCardLeave(id, 'fell');
  fallen = before;
  redrawPokemon();
  playLeave();
  document.getElementById('faint-text').textContent = `${before.nickname || before.species} fainted.`;
  document.getElementById('faint-cause').value = '';
  document.getElementById('faint-bar').classList.remove('hidden');
  document.getElementById('faint-cause').focus({ preventScroll: true });
}

// Swaps in the saved copy. False if that run is no longer the open one.
function putPokemon(mon) {
  const at = allPokemon.findIndex(m => m.id === mon.id);
  if (at !== -1) allPokemon[at] = mon;
  return at !== -1;
}

async function undoFaint() {
  if (!fallen) return;
  const { id, status, cause_of_death = '', badges_at_death = null } = fallen;
  const back = await api.patch(`/api/pokemon/${id}`, { status, cause_of_death, badges_at_death });
  await closeFaintBar(false);
  if (putPokemon(back)) redrawPokemon();
  document.querySelector(`.tab-content.active .pokemon-card[data-id="${id}"]`)?.focus({ preventScroll: true });
}

// A cause typed but not yet saved is kept, unless the fall was undone or edited elsewhere
async function closeFaintBar(keepCause = true) {
  if (!fallen) return;
  const { id } = fallen, cause = document.getElementById('faint-cause').value.trim();
  if (keepCause && cause) {
    const mon = await api.patch(`/api/pokemon/${id}`, { cause_of_death: cause });
    if (putPokemon(mon)) { renderGraveyard(); renderStats(); }
  }
  fallen = null;
  document.getElementById('faint-bar').classList.add('hidden');
}

// ─────────────────────────────────────────────
//  EDIT MODAL
// ─────────────────────────────────────────────

function openEditModal(monId) {
  const mon = allPokemon.find(m => m.id === monId);
  if (!mon) return;

  editingMonId = monId;

  document.getElementById('edit-species').value  = mon.species;
  document.getElementById('edit-nickname').value = mon.nickname || '';
  document.getElementById('edit-level').value    = mon.level;
  document.getElementById('edit-location').value = mon.location || '';
  document.getElementById('edit-status').value   = mon.status;
  document.getElementById('edit-cause').value    = mon.cause_of_death || '';
  document.getElementById('edit-death-badges').value = mon.status === 'dead' ? mon.badges_at_death ?? '' : currentRun.badges || 0;

  syncCauseField();
  holdPage(true);
  document.getElementById('edit-modal').classList.remove('hidden');
  document.getElementById('edit-nickname').focus();
}

function syncCauseField() {
  const alive = document.getElementById('edit-status').value !== 'dead';
  ['edit-cause-field', 'edit-death-badges-field'].forEach(id => document.getElementById(id).classList.toggle('hidden', alive));
}

function closeEditModal() {
  editingMonId = null;
  document.getElementById('edit-modal').classList.add('hidden');
  holdPage(false);
}

// Everything that shows Pokémon, after one is edited, removed or has fallen
function redrawPokemon() {
  initTeamBuilderFromParty();
  renderTeamBuilder();
  renderParty();
  renderBox();
  renderGraveyard();
  renderLog();
  renderRoutes();
  renderStats();
  renderCap();
  markDupeOptions();
  checkDupe();
  drawGuide();
  markUsedLocations();
}

async function saveEdit() {
  if (!editingMonId) return;

  const newStatus = document.getElementById('edit-status').value;
  // How many badges you had when it died. Starts at today's count, and later edits leave it alone.
  const deathBadges = document.getElementById('edit-death-badges').value;

  const revived   = newStatus !== 'dead' && allPokemon.find(m => m.id === editingMonId)?.status === 'dead';
  const updated = await api.patch(`/api/pokemon/${editingMonId}`, {
    species:         document.getElementById('edit-species').value.trim(),
    nickname:        document.getElementById('edit-nickname').value.trim(),
    level:           Number(document.getElementById('edit-level').value) || 1,
    location:        document.getElementById('edit-location').value.trim(),
    status:          newStatus,
    cause_of_death:  document.getElementById('edit-cause').value.trim(),
    ...(newStatus === 'dead' && deathBadges !== '' && { badges_at_death: Math.min(getBadgeCount(currentGameName()), Math.max(0, Number(deathBadges) || 0)) }),
    ...(revived && { badges_at_death: null }),
  });
  if (fallen?.id === updated.id) closeFaintBar(false);

  // Replace the old entry in our local array
  const idx = allPokemon.findIndex(m => m.id === editingMonId);
  const before = idx !== -1 ? allPokemon[idx].status : newStatus;
  if (idx !== -1) allPokemon[idx] = updated;

  const playLeave = before === newStatus ? () => {} : watchCardLeave(updated.id, newStatus === 'dead' ? 'fell' : 'moved');
  closeEditModal();
  redrawPokemon();
  playLeave();
  // The cards were redrawn, so give the keyboard its place back
  document.querySelector(`.tab-content.active .pokemon-card[data-id="${updated.id}"]`)?.focus({ preventScroll: true });
}

async function deleteMonFromModal() {
  if (!editingMonId) return;
  const mon  = allPokemon.find(m => m.id === editingMonId);
  if (!await ask({
    title: `Remove ${mon.nickname || mon.species}?`,
    text:  'This is for mistakes. If it died, set "Where it is now" to Dead instead, so it stays in your graveyard.',
    yes: 'Remove', no: 'Keep it', danger: true,
  })) return;

  await api.delete(`/api/pokemon/${editingMonId}`);
  allPokemon = allPokemon.filter(m => m.id !== editingMonId);
  if (fallen?.id === editingMonId) closeFaintBar(false);

  const playLeave = watchCardLeave(editingMonId, 'deleted');
  closeEditModal();
  redrawPokemon();
  playLeave();
}
// ─────────────────────────────────────────────

async function renderRoutes() {
  const wrap     = document.getElementById('route-table-wrap');
  const gameName = currentGameName();
  const routes   = getRoutes(gameName);

  if (!routes.length) {
    wrap.innerHTML = '<div class="empty-state">No route data for this game yet.</div>';
    return;
  }

  // Load skipped routes from the run object (stored as JSON array in skipped_routes field)
  const run = await api.get(`/api/runs/${currentRunId}`);
  const skipped = new Set(run.skipped_routes || []);

  // Build a map: location name → pokemon caught there
  const caughtMap = {};
  allPokemon.forEach(m => {
    if (m.location && !caughtMap[m.location]) {
      caughtMap[m.location] = m;
    }
  });

  const rows = routes.map(route => {
    const caught   = caughtMap[route.name];
    const isSkipped = skipped.has(route.name);
    const rowClass = caught ? 'route-row-caught' : isSkipped ? 'route-row-skipped' : 'route-row-open';

    // Highlight the caught species in the encounters list
    const encList = route.encounters.map(e =>
      caught && e === caught.species
        ? `<span class="enc-highlight">${escapeHtml(e)}</span>`
        : !caught && !isSkipped && dupeOf(e)
          ? `<s class="enc-dupe">${escapeHtml(e)}</s>`
          : escapeHtml(e)
    ).join(', ');

    const levelStr = route.levels
      ? `<span class="route-levels">${escapeHtml(route.levels)}</span>`
      : `<span style="color:var(--text-dim);">—</span>`;

    const caughtCell = caught
      ? `<span class="route-caught-info">${escapeHtml(caught.species)}</span>
         ${caught.nickname && caught.nickname !== caught.species ? `<br/><span class="route-caught-nick">${escapeHtml(caught.nickname)}</span>` : ''}`
      : isSkipped
        ? `<span style="color:var(--gold);font-weight:700">Skipped</span>`
        : `<span style="color:var(--text-dim)">—</span>`;

    const skipBtn = caught ? '' : isSkipped
      ? `<button class="btn-unskip" onclick="toggleSkipRoute('${escapeHtml(route.name).replace(/'/g,"\\'")}', false)">Undo</button>`
      : `<button class="btn-skip"   onclick="toggleSkipRoute('${escapeHtml(route.name).replace(/'/g,"\\'")}', true)">Skip</button>`;

    return `
      <tr class="${rowClass}">
        <td class="route-name">${escapeHtml(route.name)}</td>
        <td class="route-level-cell">${levelStr}</td>
        <td>${caughtCell}</td>
        <td class="route-encounters">${encList}</td>
        <td>${skipBtn}</td>
      </tr>`;
  }).join('');

  document.getElementById('dupes-rule').checked = runRules().dupes;
  wrap.innerHTML = `
    <table class="route-table">
      <thead>
        <tr>
          <th>Route</th>
          <th>Level</th>
          <th>Caught</th>
          <th>Encounters</th>
          <th></th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

async function toggleSkipRoute(routeName, skip) {
  const run      = await api.get(`/api/runs/${currentRunId}`);
  const skipped  = new Set(run.skipped_routes || []);
  skip ? skipped.add(routeName) : skipped.delete(routeName);
  await patchRun({ skipped_routes: [...skipped] });
  renderRoutes();
}




// ─────────────────────────────────────────────
//  GYM GUIDE TAB
// ─────────────────────────────────────────────

// What the player picked at the top of the guide. Saved on the run (run.guide), so it is remembered per run.
let guidePicks = { mode: 'normal', starter: '', rival: '' };
let guideOpen  = null;          // indexes of the open cards; null = not decided yet for this run
let guideTabs  = {};            // boss index → which of its teams is showing
let guideRunId = null;

const GUIDE_MODES = [['easy', 'Easy'], ['normal', 'Normal'], ['challenge', 'Challenge'], ['hard', 'Hard'], ['hardcore', 'Hardcore'],
  ['difficult', 'Difficult'], ['expert', 'Expert'], ['insane', 'Insane']];
// The difficulties a game's own data has, so each game offers exactly those
const gameModes = bosses => GUIDE_MODES.filter(([m]) => bosses.some(b => (b.teams || []).some(t => (t.modes || []).includes(m))));

// Older games keep one flat team per boss; newer data has several teams with conditions.
const bossTeams = boss => boss.teams || [{ team: boss.team }];

const monLevel = (mon, team) => mon.level + ((team.shift || {})[guidePicks.mode] || 0);

function visibleTeams(boss) {
  return bossTeams(boss).filter(t =>
    (!t.modes   || t.modes.includes(guidePicks.mode)) &&
    (!t.starter || !guidePicks.starter || t.starter === guidePicks.starter) &&
    (!t.rival   || !guidePicks.rival   || t.rival   === guidePicks.rival));
}

function teamLabel(t) {
  if (t.label && !t.starter) return t.label;
  if (!t.rival) return `You chose ${t.starter}`;
  return t.starter ? `${t.rival}, you chose ${t.starter}` : t.rival;
}

async function setGuidePick(key, value) {
  guidePicks = { ...guidePicks, [key]: value };
  guideTabs = {};
  drawGuide();
  await patchRun({ guide: guidePicks });
  refreshRunTools();
}

function setGuideTab(bossIndex, teamIndex) {
  guideTabs[bossIndex] = teamIndex;
  drawGuide();
  document.querySelector(`#guide-boss-${bossIndex} .guide-tabs button[aria-pressed="true"]`)?.focus();
}

function toggleGuideCard(bossIndex, el) {
  if (guideOpen) el.open ? guideOpen.add(bossIndex) : guideOpen.delete(bossIndex);
  // The party comparison is only worked out for cards that are open
  const slot = el.querySelector('.guide-match');
  if (el.open && slot && !slot.innerHTML) slot.innerHTML = matchupHTML(shownTeam(getBosses(currentGameName())[bossIndex], bossIndex));
}

function shownTeam(boss, i) {
  const teams = visibleTeams(boss);
  return teams[Math.min(guideTabs[i] || 0, teams.length - 1)];
}

async function renderGuide() {
  if (guideRunId !== currentRunId) {
    const id  = currentRunId;
    const run = await api.get(`/api/runs/${id}`);
    if (id !== currentRunId) return;           // the player switched runs while we waited
    guideRunId = id;
    guidePicks = { mode: 'normal', starter: '', rival: '', ...(run.guide || {}) };
    // Unbound has no Normal in its data: start on the first difficulty the game does have
    const modes = gameModes(getBosses(currentGameName())).map(([m]) => m);
    if (modes.length && !modes.includes(guidePicks.mode)) guidePicks.mode = modes[0];
    guideTabs  = {};
    guideOpen  = null;
    // Start with the fight that sets the cap open
    const next = nextCap();
    guideOpen = new Set(next ? [next.index] : []);
  }
  drawGuide();
}

function guideMonRow(mon, team) {
  const tPills = getPokemonTypes(mon.species).map(t => `<span class="type-pill" style="${typeStyle(t)}">${t}</span>`).join('');
  const held = mon.held && mon.held !== '—' ? mon.held : '';
  const details = [['Ability', mon.ability], ['Holding', held], ['Nature', mon.nature]].filter(d => d[1])
    .map(([k, v]) => `<span>${k} <span class="guide-detail-val">${escapeHtml(v)}</span></span>`).join('');
  return `
        <div class="guide-mon-row">
          <div class="guide-mon-sprite-wrap">
            ${spriteImg(mon.species, 'guide-mon-sprite')}
          </div>
          <div class="guide-mon-info">
            <div class="guide-mon-top">
              <span class="guide-mon-name">${escapeHtml(mon.species)}</span>
              <span class="guide-mon-level">Lv.${monLevel(mon, team)}</span>
              ${tPills}
            </div>
            ${details ? `<div class="guide-mon-details">${details}</div>` : ''}
            ${mon.moves ? `<div class="guide-moves">
              ${mon.moves.map(m => `<span class="guide-move">${escapeHtml(m)}</span>`).join('')}
            </div>` : ''}
            ${mon.note ? `<div class="guide-mon-note">${escapeHtml(mon.note)}</div>` : ''}
          </div>
        </div>`;
}

function guidePicker(key, label, options) {
  return `<label class="field"><span>${label}</span>
      <select class="input input-sm" onchange="setGuidePick('${key}', this.value)">
        ${options.map(([v, t]) => `<option value="${v}"${guidePicks[key] === v ? ' selected' : ''}>${t}</option>`).join('')}
      </select></label>`;
}

function drawGuide() {
  const container = document.getElementById('tab-guide-content');
  if (!container) return;

  const gameName = currentGameName();
  const bosses   = (typeof GYM_DATA !== 'undefined') ? getBosses(gameName) : [];

  if (!bosses.length) {
    container.innerHTML = `<div class="panel"><div class="empty-state">No guide data for this game yet.</div></div>`;
    return;
  }

  // Only offer the choices this game's data actually depends on
  const every    = bosses.flatMap(bossTeams);
  const distinct = key => [...new Set(every.map(t => t[key]).filter(Boolean))];
  const pickers  = [
    every.some(t => t.modes) ? guidePicker('mode', 'Difficulty', gameModes(bosses)) : '',
    distinct('starter').length ? guidePicker('starter', 'Your starter', [['', 'Show all'], ...distinct('starter').map(s => [s, s])]) : '',
    distinct('rival').length ? guidePicker('rival', 'You battle', [['', 'Show both'], ...distinct('rival').map(s => [s, s])]) : '',
  ].join('');

  const done = progressIndex(bosses);
  let hidden = 0;
  const cards = bosses.map((boss, i) => {
    const teams = visibleTeams(boss);
    if (!teams.length) { hidden++; return ''; }
    const team  = shownTeam(boss, i);
    const shown = teams.indexOf(team);
    const typeColor = (typeof TYPE_COLORS !== 'undefined' && TYPE_COLORS[boss.type])
      ? TYPE_COLORS[boss.type] : '#6a7090';

    const recPills = (boss.recommend || [])
      .filter(r => typesIn(gameName).includes(r) && (typeChart(gameName)[r] || {})[boss.type] !== 0).map(r => {
      return `<span class="guide-type-pill" style="${typeStyle(r)}">${r}</span>`;
    }).join('');

    const tabs = teams.length < 2 ? '' : `<div class="guide-tabs">${teams.map((t, n) =>
      `<button type="button" aria-pressed="${n === shown}" onclick="setGuideTab(${i}, ${n})">${escapeHtml(teamLabel(t))}</button>`).join('')}</div>`;

    let side;
    const teamRows = team.team.map(mon => {
      const heading = mon.side && mon.side !== side ? `<div class="guide-side">${escapeHtml(mon.side)}</div>` : '';
      side = mon.side;
      return heading + guideMonRow(mon, team);
    }).join('');

    const facts = [
      team.format && team.format !== 'Single' ? `${team.format} battle` : '',
      team.reward ? `Reward: ${team.reward}` : '',
      ...(team.notes || []),
    ].filter(Boolean).map(f => `<div>${escapeHtml(f)}</div>`).join('');

    const badgeLabel = boss.badge && boss.badge !== '—'
      ? `<span class="guide-badge-label">${escapeHtml(boss.badge)}</span>` : '';
    const top    = Math.max(...team.team.map(m => monLevel(m, team)));
    const isOpen = guideOpen && guideOpen.has(i);
    const who    = team.label && team.starter === undefined && team.label.startsWith('and ') ? `${boss.name} ${team.label}` : boss.name;

    return `
      <details class="guide-boss-card${i <= done ? ' beaten' : ''}" id="guide-boss-${i}"${isOpen ? ' open' : ''} ontoggle="toggleGuideCard(${i}, this)">
        <summary class="guide-boss-header" style="border-left-color:${typeColor}">
          <div class="guide-boss-left">
            <div class="guide-boss-name">${escapeHtml(who)}</div>
            <div class="guide-boss-meta">${escapeHtml(boss.title)}, ${escapeHtml(boss.location)}${boss.optional ? ' (optional)' : ''}</div>
          </div>
          <div class="guide-boss-right">
            ${badgeLabel}
            ${recPills ? `<div class="guide-recommend">
              <span class="guide-rec-label">Best types</span>
              ${recPills}
            </div>` : ''}
            <span class="guide-cap">${i <= done ? 'Beaten, highest' : 'Highest'} <b>Lv.${top}</b></span>
          </div>
        </summary>
        ${tabs}
        ${facts ? `<div class="guide-facts">${facts}</div>` : ''}
        <div class="guide-match">${isOpen ? matchupHTML(team) : ''}</div>
        <div class="guide-team">${teamRows}</div>
        <div class="guide-foot"><button class="btn" onclick="setProgress(${i <= done ? i - 1 : i})">${i <= done ? 'Not beaten yet' : 'Mark as beaten'}</button></div>
      </details>`;
  }).join('');

  const hiddenNote = hidden
    ? `<p class="guide-hidden">${hidden} more ${hidden === 1 ? 'fight' : 'fights'} on other difficulties.</p>` : '';

  container.innerHTML = `<div class="panel">
    <div class="panel-title">Gym and boss guide: ${escapeHtml(gameName)}</div>
    ${pickers ? `<div class="guide-picks">${pickers}</div>` : ''}
    <div class="guide-boss-list">${cards}</div>
    ${hiddenNote}
  </div>`;
}


// ─────────────────────────────────────────────
//  STATS TAB
// ─────────────────────────────────────────────

function renderStats() {
  const container = document.getElementById('tab-stats-content');
  if (!container) return;

  const dead    = allPokemon.filter(m => m.status === 'dead');
  const alive   = allPokemon.filter(m => m.status !== 'dead');
  const total   = allPokemon.length;
  const maxB    = getBadgeCount(currentGameName());

  if (!total) {
    container.innerHTML = `<div class="panel"><div class="panel-title">Run statistics</div>
      <div class="empty-state"><p>Survival rate, deaths and your fallen roster show up here after your first catch.</p><button class="btn" onclick="startAdding()">Add a Pokémon</button></div></div>`;
    return;
  }

  // ── Summary bar ──
  const survivalRate = total > 0 ? Math.round((alive.length / total) * 100) : 0;
  const summaryHtml = `
    <div class="stats-summary">
      <div class="stat-box">
        <div class="stat-val">${total}</div>
        <div class="stat-lbl">Total caught</div>
      </div>
      <div class="stat-box">
        <div class="stat-val" style="color:var(--teal)">${alive.length}</div>
        <div class="stat-lbl">Surviving</div>
      </div>
      <div class="stat-box">
        <div class="stat-val" style="color:var(--red)">${dead.length}</div>
        <div class="stat-lbl">Fallen</div>
      </div>
      <div class="stat-box">
        <div class="stat-val" style="color:${survivalRate >= 70 ? 'var(--teal)' : survivalRate >= 40 ? 'var(--gold)' : 'var(--red)'}">${survivalRate}%</div>
        <div class="stat-lbl">Survival rate</div>
      </div>
    </div>`;

  // ── Death bars ──
  // X axis: badge counts 0..maxB  Y axis: deaths at that badge
  const deathsByBadge = Array.from({ length: maxB + 1 }, () => []);
  dead.forEach(m => {
    const b = (m.badges_at_death !== undefined && m.badges_at_death !== null)
      ? Math.min(Math.max(0, Number(m.badges_at_death)), maxB)
      : 0;
    deathsByBadge[b].push(m);
  });

  const counts    = deathsByBadge.map(g => g.length);
  const maxDeaths = Math.max(1, ...counts);
  const timelineHtml = dead.length === 0 ? '' : `
    <div class="stats-chart-wrap">
      <div class="stats-chart-label">Deaths by badge count</div>
      <div class="death-bars">
        ${counts.map((c, i) => `
          <div class="death-col" title="${c} lost with ${i} badge${i === 1 ? '' : 's'}">
            ${c ? `<div class="death-num">${c}</div><div class="death-bar" style="height:${(c / maxDeaths * 82).toFixed(1)}%"></div>` : ''}
          </div>`).join('')}
      </div>
      <div class="death-axis">${counts.map((_, i) => `<span>${i}</span>`).join('')}</div>
    </div>`;

  // ── Fallen roster ──
  const fallenHtml = dead.length === 0 ? '' : `
    <div class="stats-section-title">Fallen roster</div>
    <div class="stats-fallen-list">
      ${dead.map(m => `
        <div class="stats-fallen-row">
          ${spriteImg(m.species, 'stats-fallen-sprite')}
          <div class="stats-fallen-info">
            <span class="stats-fallen-name">${escapeHtml(m.nickname || m.species)}</span>
            ${m.nickname && m.nickname !== m.species ? `<span class="stats-fallen-species">${escapeHtml(m.species)}</span>` : ''}
          </div>
          <div class="stats-fallen-where">
            ${m.cause_of_death ? `<span class="stats-fallen-cause">${escapeHtml(m.cause_of_death)}</span>` : ''}
            <span class="stats-fallen-loc">${escapeHtml(m.location || '?')}</span>
          </div>
          <div class="stats-fallen-badge">
            ${m.badges_at_death !== undefined && m.badges_at_death !== null
              ? `<span style="color:var(--gold)">${m.badges_at_death} badges</span>`
              : ''}
          </div>
        </div>`).join('')}
    </div>`;

  container.innerHTML = `
    <div class="panel">
      <div class="panel-title">Run statistics</div>
      ${summaryHtml}
      ${timelineHtml}
      ${fallenHtml}
    </div>`;
}


async function showHallOfFame() {
  await saveNotesIfChanged();
  if (window.innerWidth < 900 && sidebarOpen) toggleSidebar();
  // Hide run detail + home screen, show HOF
  document.getElementById('no-run-msg').classList.add('hidden');
  document.getElementById('run-detail').classList.add('hidden');
  document.getElementById('hof-section').classList.remove('hidden');
  currentRunId = currentRun = null;
  updateActiveRunDisplay(null);
  // Deselect any active run in sidebar
  document.querySelectorAll('.run-item').forEach(el => el.classList.remove('active'));
  renderHallOfFame();
}

async function renderHallOfFame() {
  const container = document.getElementById('hof-list');

  const allRuns = await api.get('/api/runs');
  const wonRuns = allRuns.filter(r => r.status === 'won');

  if (!wonRuns.length) {
    container.innerHTML = `<div class="hof-empty"><p>Nobody here yet. Set a run to Won and its team is remembered here.</p><button class="btn" onclick="goHome()">Back to your runs</button></div>`;
    return;
  }

  // Fetch pokemon for each won run in parallel
  const runData = await Promise.all(
    wonRuns.map(async run => {
      const pokemon = await api.get(`/api/runs/${run.id}/pokemon`);
      return { run, pokemon };
    })
  );

  // Count how many times each game appears (for run numbering)
  const gameCount = {};

  container.innerHTML = runData.map(({ run, pokemon }) => {
    gameCount[run.game] = (gameCount[run.game] || 0) + 1;
    const runNum     = gameCount[run.game];
    const party      = pokemon.filter(m => m.status === 'party' || m.status === 'box');
    const deathCount = pokemon.filter(m => m.status === 'dead').length;
    const date       = niceDate(run.created_at);
    const notesSnip  = (run.notes || '').trim();

    const sprites = party.slice(0, 6).map(mon => `
      <div class="hof-sprite">
        <div class="hof-sprite-wrap">${spriteImg(mon.species, '')}</div>
        <div class="hof-sprite-name">${escapeHtml(mon.nickname || mon.species)}</div>
      </div>`).join('');


    return `
      <div class="hof-card">
        <div class="hof-card-top">
          <div>
            <div class="hof-game">${escapeHtml(run.game)} <span class="hof-run-num">#${runNum}</span></div>
            <div class="hof-meta">Started ${date}</div>
          </div>
          <span class="hof-won-badge">Won</span>
        </div>
        <div class="hof-sprites">${sprites || '<span style="color:var(--text-dim);">No party data</span>'}</div>
        <div class="hof-stats">
          <span>Badges <span class="hof-stat-val">${run.badges}</span></span>
          <span>Deaths <span class="hof-stat-val" style="color:var(--red)">${deathCount}</span></span>
          <span>Caught <span class="hof-stat-val">${pokemon.length}</span></span>
        </div>
        ${notesSnip ? `<div class="hof-notes">${escapeHtml(notesSnip)}</div>` : ''}
      </div>`;
  }).join('');
}




const notesChanged = () => !!currentRun && document.getElementById('notes-textarea').value !== (currentRun.notes || '');

const notesState = text => { document.getElementById('notes-state').textContent = text; };
function markNotes() { notesState(notesChanged() ? 'Not saved yet' : ''); }

// Saves a moment after the typing stops. Saves go one after another, so an older one can never land last.
let notesQueue = Promise.resolve();
function saveNotesIfChanged() {
  clearTimeout(saveNotesIfChanged.timer);
  return notesQueue = notesQueue.catch(() => {}).then(async () => {
    if (!notesChanged()) return;
    notesState('Saving…');
    try { await patchRun({ notes: document.getElementById('notes-textarea').value }); }   // the run they were typed in
    catch (e) { notesState('Not saved'); throw e; }
    notesState(notesChanged() ? 'Not saved yet' : 'Saved');
  });
}
function notesTyped() {
  markNotes();
  clearTimeout(saveNotesIfChanged.timer);
  saveNotesIfChanged.timer = setTimeout(saveNotesIfChanged, 1000);
}

async function saveNotes() {
  await saveNotesIfChanged();
  notesState('');

  // The button itself says it worked, then goes back to being a button
  const btn = document.getElementById('save-notes-btn');
  const msg = document.getElementById('notes-saved-msg');
  btn.classList.add('done');
  msg.textContent = 'Notes saved';
  clearTimeout(saveNotes.timer);
  saveNotes.timer = setTimeout(() => { btn.classList.remove('done'); msg.textContent = ''; }, 2000);
}


// ─────────────────────────────────────────────
//  TABS
// ─────────────────────────────────────────────

function switchTab(tabName) {
  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
    if (btn.dataset.tab === tabName) btn.scrollIntoView({ inline: 'center', block: 'nearest' });
  });
  document.querySelectorAll('.tab-content').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
  });
  // Re-render stats whenever the tab is opened so it's always current
  if (tabName === 'stats' && currentRunId) renderStats();
  if (tabName === 'party') renderTeamBuilder();
  if (tabName === 'guide' && currentRunId) renderGuide();
}


// ─────────────────────────────────────────────
//  SECURITY HELPER — prevents XSS
// ─────────────────────────────────────────────
// Never inject user text directly into innerHTML without escaping!
// This replaces special characters like < > & with safe versions.
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


// ─────────────────────────────────────────────
//  EVENT LISTENERS — wire everything up
// ─────────────────────────────────────────────

// ══════════════════════════════════════════════
//  TEAM BUILDER — inline in party tab
//  - 6 slots defaulting to current party
//  - Click slot → floating box picker panel
//  - Type coverage + weakness summary
// ══════════════════════════════════════════════

// Full Gen 1-9 type chart (attacker type → { defender type → multiplier })
const TYPE_CHART = {
  Normal:   { Rock:0.5, Ghost:0, Steel:0.5 },
  Fire:     { Fire:0.5, Water:0.5, Rock:0.5, Dragon:0.5, Grass:2, Ice:2, Bug:2, Steel:2 },
  Water:    { Water:0.5, Grass:0.5, Dragon:0.5, Fire:2, Ground:2, Rock:2 },
  Electric: { Electric:0.5, Grass:0.5, Dragon:0.5, Ground:0, Flying:2, Water:2 },
  Grass:    { Fire:0.5, Grass:0.5, Poison:0.5, Flying:0.5, Bug:0.5, Dragon:0.5, Steel:0.5, Water:2, Ground:2, Rock:2 },
  Ice:      { Water:0.5, Ice:0.5, Steel:0.5, Fire:0.5, Grass:2, Ground:2, Flying:2, Dragon:2 },
  Fighting: { Poison:0.5, Bug:0.5, Psychic:0.5, Flying:0.5, Fairy:0.5, Ghost:0, Normal:2, Ice:2, Rock:2, Dark:2, Steel:2 },
  Poison:   { Poison:0.5, Ground:0.5, Rock:0.5, Ghost:0.5, Steel:0, Grass:2, Fairy:2 },
  Ground:   { Grass:0.5, Bug:0.5, Flying:0, Electric:2, Fire:2, Poison:2, Rock:2, Steel:2 },
  Flying:   { Electric:0.5, Rock:0.5, Steel:0.5, Grass:2, Fighting:2, Bug:2 },
  Psychic:  { Psychic:0.5, Steel:0.5, Dark:0, Fighting:2, Poison:2 },
  Bug:      { Fire:0.5, Fighting:0.5, Poison:0.5, Flying:0.5, Ghost:0.5, Steel:0.5, Fairy:0.5, Grass:2, Psychic:2, Dark:2 },
  Rock:     { Fighting:0.5, Ground:0.5, Steel:0.5, Fire:2, Ice:2, Flying:2, Bug:2 },
  Ghost:    { Normal:0, Dark:0.5, Ghost:2, Psychic:2 },
  Dragon:   { Steel:0.5, Dragon:2, Fairy:0 },
  Dark:     { Fighting:0.5, Dark:0.5, Fairy:0.5, Ghost:2, Psychic:2 },
  Steel:    { Fire:0.5, Water:0.5, Electric:0.5, Steel:0.5, Ice:2, Rock:2, Fairy:2 },
  Fairy:    { Fire:0.5, Poison:0.5, Steel:0.5, Fighting:2, Dragon:2, Dark:2 },
};

// Older games judged a few matchups differently. Redux uses the current chart (Drayano's notes say so).
const chartWith  = changes => Object.fromEntries(Object.entries(TYPE_CHART).map(([t, row]) => [t, { ...row, ...changes[t] }]));
const CHART_GEN1 = chartWith({ Bug: { Poison: 2 }, Poison: { Bug: 2 }, Ghost: { Psychic: 0 }, Ice: { Fire: 1 } });
const CHART_GEN2 = chartWith({ Ghost: { Steel: 0.5 }, Dark: { Steel: 0.5 } });

function typeChart(game = currentGameName()) {
  const gen = typeGen(game);
  return gen === 1 ? CHART_GEN1 : gen < 6 ? CHART_GEN2 : TYPE_CHART;
}

// teamSlots[0..5] = species string or null
let teamSlots = [null,null,null,null,null,null];
let activeSlotIndex = -1;

function initTeamBuilderFromParty() {
  const party = allPokemon.filter(m => m.status === 'party').slice(0, 6);
  teamSlots = Array.from({ length: 6 }, (_, i) => party[i]?.species || null);
}

// ── Defensive coverage: for each of the 18 types, how many of our team are weak/resist/immune ──
function calcTeamDefense(slots) {
  const filled = slots.filter(Boolean);
  if (!filled.length) return {};
  const result = {};
  typesIn(currentGameName()).forEach(atkType => {
    let totalMult = 0;
    filled.forEach(species => {
      const types = getPokemonTypes(species);
      let mult = 1;
      types.forEach(defType => {
        const row = typeChart()[atkType] || {};
        if (row[defType] !== undefined) mult *= row[defType];
      });
      totalMult += mult;
    });
    result[atkType] = +(totalMult / filled.length).toFixed(2);
  });
  return result;
}

// ── Offensive coverage: unique types the team can hit super-effectively ──
function calcTeamOffense(slots) {
  const filled = slots.filter(Boolean);
  if (!filled.length) return { covered: [], uncovered: [] };
  const covered = new Set();
  filled.forEach(species => {
    const types = getPokemonTypes(species);
    types.forEach(atkType => {
      const row = typeChart()[atkType] || {};
      Object.entries(row).forEach(([defType, mult]) => {
        if (mult === 2) covered.add(defType);
      });
    });
  });
  const uncovered = typesIn(currentGameName()).filter(t => !covered.has(t));
  return { covered: [...covered], uncovered };
}

function renderTeamBuilder() {
  const container = document.getElementById('team-builder-panel');
  if (!container) return;

  const defense = calcTeamDefense(teamSlots);
  const { covered, uncovered } = calcTeamOffense(teamSlots);

  // ── 6 team slots ──
  const slotsHtml = teamSlots.map((species, i) => {
    const types = species ? getPokemonTypes(species) : [];
    const typePills = types.map(t =>
      `<span class="type-pill" style="${typeStyle(t)}">${t}</span>`
    ).join('');
    return `
      <div class="tb-slot ${activeSlotIndex === i ? 'tb-slot-active' : ''} ${!species ? 'tb-slot-empty' : ''}"
           onclick="openBoxPicker(${i})" title="Click to change">
        <div class="tb-slot-num">${i + 1}</div>
        ${species
          ? `${spriteImg(species, 'tb-sprite')}
             <div class="tb-slot-name">${escapeHtml(species)}</div>
             <div class="tb-slot-types">${typePills}</div>
             <button class="tb-clear" onclick="event.stopPropagation();clearSlot(${i})" aria-label="Remove">✕</button>`
          : `<div class="tb-slot-hint">Pick</div>`
        }
      </div>`;
  }).join('');

  // ── Defensive weaknesses summary ──
  const defRows = typesIn(currentGameName()).map(t => {
    const avg = defense[t] ?? 1;
    const c = avg < 1 ? 'tb-safe' : avg === 1 ? 'tb-even' : avg < 2 ? 'tb-weak' : 'tb-bad';
    const label = avg === 0 ? '×0' : avg < 1 ? `×${avg}` : avg === 1 ? '×1' : `×${avg}`;
    return `<div class="tb-def-row">
      <span class="tb-def-type" style="${typeStyle(t)}">${t}</span>
      <span class="tb-def-val ${c}">${label}</span>
    </div>`;
  }).join('');

  // ── Types you cannot hit hard ──
  const gapPills = uncovered.length === 0
    ? `<span>Your team hits every type for super effective damage.</span>`
    : uncovered.map(t =>
        `<span class="tb-gap-pill" style="${typeStyle(t)}">${t}</span>`
      ).join('');

  container.innerHTML = `
    <div class="panel">
      <div class="panel-title">Team builder</div>
      <div class="tb-slots">${slotsHtml}</div>
      ${!teamSlots.some(Boolean) ? '<div class="empty-state">Pick at least one Pokémon to see what your team can and cannot handle.</div>' : `<div class="tb-analysis">
        <div class="tb-section">
          <div class="tb-section-title">Types you cannot hit hard</div>
          <div class="tb-gaps">${gapPills}</div>
        </div>
        <div class="tb-section">
          <div class="tb-section-title">Average damage taken, by attacking type</div>
          <div class="tb-def-grid">${defRows}</div>
        </div>
      </div>`}
    </div>`;
}

function clearSlot(i) {
  teamSlots[i] = null;
  renderTeamBuilder();
}

function openBoxPicker(slotIndex) {
  activeSlotIndex = slotIndex;
  renderTeamBuilder(); // highlight active slot

  const allAvailable = allPokemon.filter(m => m.status !== 'dead');
  const overlay = document.getElementById('box-picker-overlay');
  const list    = document.getElementById('box-picker-list');

  list.innerHTML = allAvailable.length === 0
    ? '<div class="empty-state" style="padding:1rem">Nobody to pick yet. Add a Pokémon to your party or box first.</div>'
    : allAvailable.map(mon => {
        const types = getPokemonTypes(mon.species);
        const pills = types.map(t =>
          `<span class="type-pill" style="${typeStyle(t)}">${t}</span>`
        ).join('');
        return `
          <div class="bp-mon-row" role="button" tabindex="0" onclick="assignSlot(${slotIndex},'${escapeHtml(mon.species).replace(/'/g,"\\'")}')">
            ${spriteImg(mon.species, 'bp-sprite')}
            <div class="bp-mon-info">
              <div class="bp-mon-name">${escapeHtml(mon.nickname || mon.species)}</div>
              <div class="bp-mon-sub">${mon.nickname && mon.nickname !== mon.species ? escapeHtml(mon.species) + ', ' : ''}Lv.${mon.level}, ${mon.status.charAt(0).toUpperCase() + mon.status.slice(1)}</div>
              <div class="bp-mon-types">${pills}</div>
            </div>
          </div>`;
      }).join('');

  overlay.classList.remove('hidden');
}

function assignSlot(i, species) {
  teamSlots[i] = species;
  activeSlotIndex = -1;
  closeBoxPicker();
  renderTeamBuilder();
}

function closeBoxPicker() {
  document.getElementById('box-picker-overlay')?.classList.add('hidden');
  activeSlotIndex = -1;
  renderTeamBuilder();
}

document.addEventListener('DOMContentLoaded', async () => {

  // Show a fun fact on load and wire up the refresh button
  showFact();
  initZoom();
  // Open runs drawer by default so runs are visible on load
  const initDrawer = document.getElementById('runs-drawer');
  const initToggle = document.getElementById('runs-drawer-toggle');
  if (initDrawer) { initDrawer.classList.add('open'); initToggle.classList.add('open'); }
  document.getElementById('fact-refresh').addEventListener('click', () => showFact(activeFacCat));

  // Fetch any custom games from the admin portal and merge into GAME_DATA
  // so admin-added games appear in the New run box
  try {
    const custom = await request('/api/gamedata');
    if (custom.ok) Object.assign(GAME_DATA, custom.data); else console.warn(custom.error);
  } catch (e) {
    console.warn('Could not load custom game data:', e);
  }

  // Hall of Fame
  document.getElementById('hof-btn').addEventListener('click', showHallOfFame);

  // Runs
  document.getElementById('create-run-btn').addEventListener('click', startNewRun);
  document.getElementById('delete-run-btn').addEventListener('click', deleteRun);
  document.getElementById('run-status-select').addEventListener('change', updateRunStatus);

  // Badges
  document.getElementById('badge-minus').addEventListener('click', () => changeBadges(-1));
  document.getElementById('badge-plus').addEventListener('click',  () => changeBadges(+1));

  // Location dropdown → auto-fill species dropdown
  // When user picks a route, species narrows to that route's encounters
  // Listened for on the form, because the fields themselves can be swapped (addField)
  const addForm = document.getElementById('party-add-form');
  const onAddChange = (id, work) => addForm.addEventListener('change', e => { if (e.target.id === id) work(); });
  onAddChange('add-location', () => {
    const gameName  = currentGameName();
    const routeName = document.getElementById('add-location').value;
    populateSpeciesDropdown(gameName, routeName);
    // Clear autofill when route changes
    const nicknameEl = document.getElementById('add-nickname');
    if (!nicknameEl.dataset.userEdited) nicknameEl.value = '';
    // Swap level input for dropdown if route has level data
    updateLevelInput(gameName, routeName);
  });

  // Species dropdown → autofill nickname with species name
  onAddChange('add-species', () => {
    checkDupe();
    const nicknameEl = document.getElementById('add-nickname');
    const species    = document.getElementById('add-species').value;
    if (!nicknameEl.dataset.userEdited) {
      nicknameEl.value = species;
    }
  });

  // Mark nickname as user-edited if they type manually; clear flag if they empty it
  document.getElementById('add-nickname').addEventListener('input', function() {
    this.dataset.userEdited = this.value ? '1' : '';
  });

  // Optional tips for the owner (config.js)
  if (COFFEE_URL) Object.assign(document.getElementById('coffee-link'), { href: COFFEE_URL, hidden: false });

  // Fainted
  document.getElementById('faint-undo').addEventListener('click', whileBusy(undoFaint));
  document.getElementById('faint-done').addEventListener('click', whileBusy(() => closeFaintBar()));
  document.getElementById('faint-cause').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('faint-done').click(); });

  // Add Pokémon
  const add = whileBusy(addPokemon);
  document.getElementById('add-pokemon-btn').addEventListener('click', e => { if (e.detail < 2) add(e); });   // not the second half of a double-click

  // Notes
  document.getElementById('save-notes-btn').addEventListener('click', saveNotes);
  document.getElementById('notes-textarea').addEventListener('input', notesTyped);
  window.addEventListener('beforeunload', e => { if (notesChanged()) e.preventDefault(); });

  // Tabs
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Fade the tab strip on whichever side still has tabs to scroll to
  const strip = document.querySelector('.tab-nav');
  const markStrip = () => {
    strip.classList.toggle('more-left',  strip.scrollLeft > 4);
    strip.classList.toggle('more-right', strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 4);
  };
  strip.addEventListener('scroll', markStrip, { passive: true });
  new ResizeObserver(markStrip).observe(strip);

  // Edit Modal
  document.getElementById('edit-status').addEventListener('change', syncCauseField);
  document.getElementById('edit-save-btn').addEventListener('click', whileBusy(saveEdit));
  document.querySelector('#edit-modal .modal-body').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') document.getElementById('edit-save-btn').click();
  });
  document.getElementById('edit-delete-btn').addEventListener('click', deleteMonFromModal);
  document.getElementById('edit-cancel-btn').addEventListener('click', closeEditModal);
  document.getElementById('edit-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeEditModal();
  });

  // Box picker overlay — close on background click
  document.getElementById('box-picker-overlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeBoxPicker();
  });

  // Close dex on backdrop click
  document.getElementById('dex-overlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) toggleDex();
  });

  document.getElementById('calc-overlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) toggleCalc();
  });

  // Rows that act as buttons answer Enter and Space like buttons
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) { e.preventDefault(); e.target.click(); }
  });

  // Escape closes whichever window is on top
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (editingMonId) closeEditModal();
    else if (!document.getElementById('box-picker-overlay').classList.contains('hidden')) closeBoxPicker();
    else if (dexOpen) toggleDex();
    else if (calcOpen) toggleCalc();
  });

  loadRuns();
  showLastRun();
});