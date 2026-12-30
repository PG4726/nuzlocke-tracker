// ui.js: things every page shares. Load in <head>, before the page paints.

// ─────────────────────────────────────────────
//  THEME: light or dark windows, remembered per browser
// ─────────────────────────────────────────────
(function () {
  let saved = null;
  try { saved = localStorage.getItem('nz-theme'); } catch (e) { /* storage blocked: stay on light */ }
  document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light';
})();

function syncThemeSwitch() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('.theme-switch').forEach(b => b.setAttribute('aria-checked', String(dark)));
}

const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function flipTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('nz-theme', next); } catch (e) { /* fine, it just won't be remembered */ }
  syncThemeSwitch();
}

// The new theme opens out of the switch as a slanted plate, the shape the rest of the page uses.
// Browsers without view transitions, and people who asked for less motion, get the plain switch.
function toggleTheme() {
  if (!document.startViewTransition || lessMotion()) { flipTheme(); return; }
  const btn = [...document.querySelectorAll('.theme-switch')].find(b => b.offsetParent) || document.body;
  const box = btn.getBoundingClientRect();
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const plate = (w, h) => {
    const lean = h * 0.53;   // same angle as the diagonal behind the page
    return `polygon(${x - w + lean}px ${y - h}px, ${x + w + lean}px ${y - h}px, ${x + w - lean}px ${y + h}px, ${x - w - lean}px ${y + h}px)`;
  };
  const h = Math.max(y, innerHeight - y);
  const w = Math.max(x, innerWidth - x) + h * 0.53;
  document.startViewTransition(flipTheme).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [plate(0, 0), plate(w, h)] },
      { duration: 450, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => { /* a second press cut this one short: the theme still changed */ });
}

document.addEventListener('DOMContentLoaded', syncThemeSwitch);

// ─────────────────────────────────────────────
//  SPRITES: Gen 5 art for every generation
// ─────────────────────────────────────────────
// Pokémon Showdown keeps two folders we want:
//   gen5ani/<id>.gif   the animated Black/White battle sprites (Gen 1 to 5)
//   gen5/<id>.png      still sprites; for Gen 6+ these are drawn in the B/W style
//                      by the Smogon Sprite Project (credited in the sidebar)
// We ask for the GIF first and fall back to the PNG.
//
// <id> is the name with everything except letters and digits removed, then the form:
//   Mr. Mime → mrmime   Ho-Oh → hooh   Nidoran♀ → nidoranf   Alolan Marowak → marowak-alola

const SPRITE_BASE = 'https://play.pokemonshowdown.com/sprites/';
const REGION_FORMS = { alolan: 'alola', galarian: 'galar', hisuian: 'hisui', paldean: 'paldea' };
// Forms whose file name keeps its hyphen, and Colress's Pokéstar machines in Redux
const FORM_IDS = {
  'rotom-heat': 'rotom-heat', 'rotom-wash': 'rotom-wash', 'rotom-frost': 'rotom-frost', 'rotom-fan': 'rotom-fan', 'rotom-mow': 'rotom-mow',
  'deoxys-attack': 'deoxys-attack', 'kyurem-black': 'kyurem-black', 'kyurem-white': 'kyurem-white', 'darmanitan-zen': 'darmanitan-zen',
  'f-00': 'pokestarf00', 'mt': 'pokestarmt', 'mt2': 'pokestarmt2', 'ufo': 'pokestarufo',
};
const noGif = new Set();   // ids already known to have no GIF, so we only miss once

function spriteId(species) {
  let s = String(species).toLowerCase()
    .replace(/♀/g, 'f').replace(/♂/g, 'm')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (FORM_IDS[s]) return FORM_IDS[s];
  if (typeof EXTRA_SPRITE_IDS !== 'undefined' && EXTRA_SPRITE_IDS[s]) return EXTRA_SPRITE_IDS[s];
  let form = '';
  const m = s.match(/^(alolan|galarian|hisuian|paldean)\s+/);
  if (m) { form = '-' + REGION_FORMS[m[1]]; s = s.slice(m[0].length); }
  return s.replace(/[^a-z0-9]/g, '') + form;
}

function spriteImg(species, className) {
  const id    = spriteId(species);
  const still = noGif.has(id) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src   = still ? `${SPRITE_BASE}gen5/${id}.png` : `${SPRITE_BASE}gen5ani/${id}.gif`;
  const alt   = String(species).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<img src="${src}" alt="${alt}" class="${className}" data-id="${id}" data-step="${still ? 1 : 0}" loading="lazy" onerror="nextSprite(this)"/>`;
}

// GIF missing → Gen 5 PNG → Showdown's Pokédex art → a plain "?"
function nextSprite(img) {
  const { id } = img.dataset;
  const step = Number(img.dataset.step) + 1;
  img.dataset.step = step;
  if (step === 1) { noGif.add(id); img.src = `${SPRITE_BASE}gen5/${id}.png`; }
  else if (step === 2) img.src = `${SPRITE_BASE}dex/${id}.png`;
  else {
    const q = document.createElement('div');
    q.className = 'sprite-unknown';
    q.textContent = '?';
    q.title = img.alt;
    img.replaceWith(q);
  }
}
