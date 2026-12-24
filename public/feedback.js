// feedback.js: talking to the server, saying when that fails, questions, and the win screen.
// Loaded before runtools.js and app.js.

// ─────────────────────────────────────────────
//  API
// ─────────────────────────────────────────────
// Every request goes through call(). If it fails, a bar at the top says so and call() throws, so the
// code after it never runs as if the save had worked. What was typed stays on the page.
async function call(url, method = 'GET', body) {
  let res;
  try {
    res = await fetch(url, body === undefined ? { method } : {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
  } catch (e) {
    throw failed(method, 'The tracker\'s server is not answering. Start it with "node server.js", then try again.');
  }
  if (!res.ok) {
    const why = (await res.json().catch(() => ({}))).error;
    throw failed(method, why ? `The server said: ${why}.` : `The server answered with error ${res.status}.`);
  }
  document.getElementById('fail-bar').classList.add('hidden');
  return res.json();
}

const api = {
  get:    url         => call(url),
  post:   (url, body) => call(url, 'POST', body),
  patch:  (url, body) => call(url, 'PATCH', body),
  delete: url         => call(url, 'DELETE'),
};

function failed(method, why) {
  const bar = document.getElementById('fail-bar');
  bar.innerHTML = '<b></b> <span></span>';
  bar.firstChild.textContent = method === 'GET' ? 'Not loaded.' : 'Not saved.';
  bar.lastChild.textContent  = why + (method === 'GET' ? '' : ' Nothing you typed is lost.');
  bar.classList.remove('hidden');
  return Object.assign(new Error(why), { shown: true });
}

// The bar has already told the person, so these are not surprises for the console
window.addEventListener('unhandledrejection', e => { if (e.reason && e.reason.shown) e.preventDefault(); });

// Holds a button down while its work runs, so a double press cannot save twice
const whileBusy = work => async e => {
  const btn = e.currentTarget;
  if (btn.disabled) return;
  btn.disabled = true;
  try { await work(); } finally { btn.disabled = false; }
};

// Says what is wrong next to the field, and clears itself once the field changes
function fieldError(field, text) {
  const box = document.getElementById('add-error');
  box.textContent = text;
  box.classList.remove('hidden');
  field.setAttribute('aria-invalid', 'true');
  field.focus();
  const clear = () => { box.classList.add('hidden'); field.removeAttribute('aria-invalid'); };
  field.addEventListener('input',  clear, { once: true });
  field.addEventListener('change', clear, { once: true });
}

// ─────────────────────────────────────────────
//  DIALOGS
// ─────────────────────────────────────────────
// While a dialog is open the page behind it cannot be reached with Tab. Focus goes back afterwards.
let cameFrom = null;
function holdPage(on) {
  if (on) cameFrom = document.activeElement;
  document.querySelectorAll('.site-header, .layout').forEach(el => { el.inert = on; });
  if (!on && cameFrom && cameFrom.isConnected) cameFrom.focus({ preventScroll: true });
}

// ask({ title, text, yes, no, danger }) resolves to true or false. Leave out `no` for a plain message.
function ask({ title, text, yes = 'OK', no, danger = false, html = '' }) {
  const box = document.getElementById('ask-modal');
  box.innerHTML = `
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="ask-title" aria-describedby="ask-text">
      <div class="modal-title" id="ask-title"></div>
      <div class="ask-body">${html}<p id="ask-text"></p></div>
      <div class="modal-actions">
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-yes></button>
        ${no ? '<button class="btn" data-no></button>' : ''}
      </div>
    </div>`;
  box.querySelector('#ask-title').textContent = title;
  box.querySelector('#ask-text').textContent  = text;
  const yesBtn = box.querySelector('[data-yes]'), noBtn = box.querySelector('[data-no]');
  yesBtn.textContent = yes;
  if (noBtn) noBtn.textContent = no;

  const nested = !document.getElementById('edit-modal').classList.contains('hidden');   // asked from inside the edit dialog
  const under  = document.getElementById('edit-modal');
  const back   = document.activeElement;
  if (nested) under.inert = true; else holdPage(true);
  box.classList.remove('hidden');
  (danger && noBtn ? noBtn : yesBtn).focus();

  return new Promise(resolve => {
    const done = answer => {
      box.classList.add('hidden');
      document.removeEventListener('keydown', onKey, true);
      if (nested) { under.inert = false; back.focus(); } else holdPage(false);
      resolve(answer);
    };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); done(false); } };
    document.addEventListener('keydown', onKey, true);
    yesBtn.onclick = () => done(true);
    if (noBtn) noBtn.onclick = () => done(false);
    box.onclick = e => { if (e.target === box) done(false); };
  });
}

// ─────────────────────────────────────────────
//  WINNING A RUN
// ─────────────────────────────────────────────
// The rarest moment in the tracker: the team that made it walks on, one after another.
async function celebrateWin(run, pokemon) {
  const party  = pokemon.filter(m => m.status === 'party');
  const team   = (party.length ? party : pokemon.filter(m => m.status !== 'dead')).slice(0, 6);
  const fallen = pokemon.filter(m => m.status === 'dead').length;
  const seeIt  = await ask({
    title: `You beat ${run.game}`,
    text:  fallen ? `${fallen} Pokémon fell on the way. This run is now in your Hall of Fame.`
                  : 'Nobody fell. This run is now in your Hall of Fame.',
    yes: 'See the Hall of Fame', no: 'Stay here',
    html: team.length ? `<div class="win-stage">${team.map((m, i) => `
      <div class="win-mon" style="--i:${i}">${spriteImg(m.species, 'win-sprite')}<span>${escapeHtml(m.nickname || m.species)}</span></div>`).join('')}</div>` : '',
  });
  if (seeIt) showHallOfFame();
}

// 24 Dec 2026, the same everywhere, because 4/7/2026 can be read two ways
const niceDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
