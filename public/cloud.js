// cloud.js: where runs are kept, and signing in.
// On your own computer (localhost) every request goes to server.js, and there is no account.
// On the website the same requests are answered by Supabase, for whoever is signed in.
// The rest of the tracker only ever calls request() and does not know the difference.

const cloud = CLOUD && window.supabase.createClient(CLOUD.url, CLOUD.key);

// request() resolves to { ok, data, error }. It never throws.
async function request(url, method = 'GET', body) {
  if (cloud) return cloudRequest(url, method, body);
  let res;
  try {
    res = await fetch(url, body === undefined ? { method } : { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  } catch (e) {
    return { ok: false, error: 'The tracker\'s server is not answering. Start it with "node server.js", then try again.' };
  }
  const data = await res.json().catch(() => null);
  return res.ok ? { ok: true, data } : { ok: false, error: data && data.error ? `The server said: ${data.error}.` : `The server answered with error ${res.status}.` };
}

// ─────────────────────────────────────────────
//  SUPABASE
// ─────────────────────────────────────────────
let letIn;
const signedIn = new Promise(resolve => { letIn = resolve; });   // nothing is asked for until someone has signed in

const RUN_FIELDS = ['game', 'status', 'badges', 'notes', 'skipped_routes', 'beaten', 'guide', 'rules'];
const MON_FIELDS = ['species', 'nickname', 'level', 'location', 'status', 'cause_of_death', 'badges_at_death'];
const only = (fields, body) => Object.fromEntries(fields.filter(f => body[f] !== undefined).map(f => [f, body[f]]));

// The same shape server.js sends: no empty fields, no owner, dates the way JavaScript writes them
function tidy(row) {
  const { user_id, ...out } = row;
  Object.keys(out).forEach(k => { if (out[k] === null) delete out[k]; });
  ['created_at', 'caught_at'].forEach(k => { if (out[k]) out[k] = new Date(out[k]).toISOString(); });
  return out;
}

class Refused extends Error {}
const refuse = text => { throw new Refused(text); };

async function run_(query) {
  const { data, error } = await query;
  if (!error) return data;
  if (/fetch|network/i.test(error.message)) refuse('The website could not be reached. Check your connection, then try again.');
  if (/^PGRST30[123]$/.test(error.code || '') || /JWT/i.test(error.message)) refuse('You were signed out. Refresh the page and sign in again.');
  refuse(error.message.startsWith('Your account is full') ? `${error.message}.` : `The database said: ${error.message}.`);
}
const one = rows => (rows && rows[0] ? tidy(rows[0]) : refuse('That no longer exists. Refresh the page.'));

async function customGames() {
  const rows = await run_(cloud.from('custom_games').select('name, badge_count, routes').order('name'));
  return Object.fromEntries(rows.map(g => [g.name, { badgeCount: g.badge_count, routes: g.routes }]));
}

async function changeRoutes(name, change) {
  const game = (await customGames())[name] || refuse('Game not found');
  const routes = change(game.routes);
  await run_(cloud.from('custom_games').update({ routes }).eq('name', name).select('name'));
  return { success: true };
}

// One entry per address in server.js
const CLOUD_ROUTES = [
  ['GET', /^\/api\/runs$/, async () => (await run_(cloud.from('runs').select('*').order('created_at', { ascending: false }))).map(tidy)],
  ['POST', /^\/api\/runs$/, async (_, b) => one(await run_(cloud.from('runs').insert({ game: b.game }).select()))],
  ['GET', /^\/api\/runs\/(\d+)$/, async ([id]) => one(await run_(cloud.from('runs').select('*').eq('id', id)))],
  ['PATCH', /^\/api\/runs\/(\d+)$/, async ([id], b) => one(await run_(cloud.from('runs').update(only(RUN_FIELDS, b)).eq('id', id).select()))],
  ['DELETE', /^\/api\/runs\/(\d+)$/, async ([id]) => { one(await run_(cloud.from('runs').delete().eq('id', id).select())); return { success: true }; }],
  ['GET', /^\/api\/runs\/(\d+)\/pokemon$/, async ([id]) => (await run_(cloud.from('pokemon').select('*').eq('run_id', id).order('id'))).map(tidy)],
  ['POST', /^\/api\/runs\/(\d+)\/pokemon$/, async ([id], b) => one(await run_(cloud.from('pokemon').insert({ ...only(MON_FIELDS, b), run_id: Number(id) }).select()))],
  // One insert, so either all of them are saved or none
  ['POST', /^\/api\/runs\/(\d+)\/pokemon\/many$/, async ([id], b) => (await run_(cloud.from('pokemon')
    .insert(shape.pokemon(b.pokemon).map(m => ({ badges_at_death: null, ...m, run_id: Number(id) }))).select())).map(tidy)],
  ['PATCH', /^\/api\/pokemon\/(\d+)$/, async ([id], b) => one(await run_(cloud.from('pokemon').update(only(MON_FIELDS, b)).eq('id', id).select()))],
  ['DELETE', /^\/api\/pokemon\/(\d+)$/, async ([id]) => { one(await run_(cloud.from('pokemon').delete().eq('id', id).select())); return { success: true }; }],

  ['POST', /^\/api\/import$/, async (_, b) => {
    if (!shape.usable(b.runs)) refuse('No runs found in that file');
    const added = [];
    try {
      for (const r of b.runs) {
        const run = one(await run_(cloud.from('runs').insert(shape.run(r)).select()));
        added.push(run);
        // Rows sent together must all have the same fields
        const mons = shape.pokemon(r.pokemon).map(m => ({ badges_at_death: null, ...m, run_id: run.id }));
        for (let i = 0; i < mons.length; i += 500) await run_(cloud.from('pokemon').insert(mons.slice(i, i + 500)));
      }
    } catch (e) {
      // All or nothing: half an import would be mistaken for a whole one
      if (added.length) await cloud.from('runs').delete().in('id', added.map(r => r.id));
      throw e;
    }
    return added;
  }],

  ['GET', /^\/api\/gamedata$/, customGames],
  ['POST', /^\/api\/admin\/games$/, async (_, b) => {
    if ((await customGames())[b.name]) refuse('Game already exists');
    await run_(cloud.from('custom_games').insert({ name: b.name, badge_count: b.badgeCount || 8 }));
    return { success: true, game: b.name };
  }],
  ['DELETE', /^\/api\/admin\/games\/([^/]+)$/, async ([name]) => { await run_(cloud.from('custom_games').delete().eq('name', name)); return { success: true }; }],
  ['POST', /^\/api\/admin\/games\/([^/]+)\/routes$/, async ([name], b) => changeRoutes(name, routes => {
    if (routes.some(r => r.name === b.routeName)) refuse('Route already exists');
    return [...routes, { name: b.routeName, encounters: b.encounters || [] }];
  })],
  ['PATCH', /^\/api\/admin\/games\/([^/]+)\/routes\/([^/]+)$/, async ([name, route], b) =>
    changeRoutes(name, routes => routes.map(r => (r.name === route ? { ...r, encounters: b.encounters || [] } : r)))],
  ['DELETE', /^\/api\/admin\/games\/([^/]+)\/routes\/([^/]+)$/, async ([name, route]) =>
    changeRoutes(name, routes => routes.filter(r => r.name !== route))],
];

async function cloudRequest(url, method, body) {
  await signedIn;
  for (const [verb, path, answer] of CLOUD_ROUTES) {
    const found = verb === method && path.exec(url);
    if (!found) continue;
    try {
      return { ok: true, data: await answer(found.slice(1).map(decodeURIComponent), body || {}) };
    } catch (e) {
      if (!(e instanceof Refused)) console.error(e);
      return { ok: false, error: e instanceof Refused ? e.message : 'Something went wrong. Refresh the page and try again.' };
    }
  }
  return { ok: false, error: `Nothing answers ${method} ${url}` };
}

// ─────────────────────────────────────────────
//  SIGNING IN
// ─────────────────────────────────────────────
const GATE = {
  in:    { title: 'Sign in', text: 'Lockebook keeps track of your Nuzlocke runs. They are saved to your account, so they follow you to any device.', go: 'Sign in', pass: 'current-password' },
  up:    { title: 'Create an account', text: 'An email and a password is all it takes. Other players cannot see your runs. The site owner sees your game data, but not your notes. <a href="/terms.html">Terms and privacy</a>', go: 'Create account', pass: 'new-password' },
  reset: { title: 'Reset your password', text: 'We will email you a link to choose a new one.', go: 'Send the link' },
  fresh: { title: 'Choose a new password', text: 'You will use it the next time you sign in.', go: 'Save password', pass: 'new-password' },
};

// The Google button shows by itself once Google is switched on in Supabase (Authentication, Sign In / Providers)
const googleReady = cloud ? fetch(`${CLOUD.url}/auth/v1/settings`, { headers: { apikey: CLOUD.key } })
  .then(r => r.json()).then(s => !!(s.external && s.external.google)).catch(() => false) : Promise.resolve(false);

function showGate(mode, message = '', good = false, email = '') {
  const g = GATE[mode];
  let gate = document.getElementById('gate');
  if (!gate) {
    gate = Object.assign(document.createElement('div'), { id: 'gate', className: 'gate' });
    document.body.append(gate);
  }
  document.body.classList.add('gated');
  gate.innerHTML = `<main class="admin-gate"><form novalidate>
    <h2>${g.title}</h2><p>${g.text}</p>
    ${mode === 'fresh' ? '' : '<label class="field"><span>Email</span><input class="input" type="email" name="email" autocomplete="email" required /></label>'}
    ${g.pass ? `<label class="field"><span>Password${mode === 'in' ? '' : ' (8 characters or more)'}</span><input class="input" type="password" name="password" autocomplete="${g.pass}" required /></label>` : ''}
    <p class="gate-msg${good ? ' good' : ''}" role="alert"></p>
    <button class="btn btn-primary">${g.go}</button>
    ${mode === 'in' || mode === 'up' ? '<button type="button" class="btn hidden" id="google">Continue with Google</button>' : ''}
    ${mode === 'fresh' ? '' : `<div class="gate-links">
      <button type="button" class="link-btn" data-to="${mode === 'in' ? 'up' : 'in'}">${mode === 'in' ? 'Create an account' : 'I already have an account'}</button>
      ${mode === 'in' ? '<button type="button" class="link-btn" data-to="reset">Forgot password</button>' : ''}</div>`}
  </form></main>`;
  const form = gate.querySelector('form'), box = gate.querySelector('.gate-msg');
  box.textContent = message;
  if (form.email) form.email.value = email;
  const google = gate.querySelector('#google');
  if (google) {
    googleReady.then(on => { google.classList.toggle('hidden', !on); });
    google.onclick = async () => {
      const { error } = await cloud.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/`, queryParams: { prompt: 'select_account' } } });
      if (error) { box.className = 'gate-msg'; box.textContent = gateError(error); }
    };
  }
  gate.querySelectorAll('[data-to]').forEach(b => { b.onclick = () => showGate(b.dataset.to, '', false, form.email.value); });
  form.onsubmit = async e => {
    e.preventDefault();
    const say = text => { box.className = 'gate-msg'; box.textContent = text; };
    const mail = form.email ? form.email.value.trim() : '', pass = form.password ? form.password.value : '';
    if (form.email && !/^\S+@\S+\.\S+$/.test(mail)) { say('Type your email address.'); form.email.focus(); return; }
    if (g.pass === 'new-password' && pass.length < 8) { say('Use at least 8 characters.'); form.password.focus(); return; }
    if (g.pass && !pass) { say('Type your password.'); form.password.focus(); return; }
    const btn = form.querySelector('.btn-primary');
    btn.disabled = true; say('');
    try { await submitGate(mode, mail, pass); } catch (err) { say(gateError(err)); } finally { btn.disabled = false; }
  };
  (form.email && !email ? form.email : form.password || form.email).focus();
}

function gateError(err) {
  const m = String(err && err.message);
  if (/invalid login/i.test(m)) return 'That email and password do not match.';
  if (/not confirmed/i.test(m)) return 'Open the link in the email we sent you first, then sign in.';
  if (/rate limit|too many|security purposes/i.test(m)) return 'Too many emails were sent just now. Wait an hour, then try again.';
  if (/fetch|network/i.test(m)) return 'The website could not be reached. Check your connection, then try again.';
  return `${m}${/[.!?]$/.test(m) ? '' : '.'}`;
}

const orThrow = ({ data, error }) => { if (error) throw error; return data; };
async function submitGate(mode, email, password) {
  const back = { emailRedirectTo: `${location.origin}/`, redirectTo: `${location.origin}/` };
  if (mode === 'in') orThrow(await cloud.auth.signInWithPassword({ email, password }));
  if (mode === 'up') {
    const { session } = orThrow(await cloud.auth.signUp({ email, password, options: back }));
    if (!session) showGate('in', `We sent a link to ${email}. Open it, then sign in here.`, true, email);
  }
  if (mode === 'reset') {
    orThrow(await cloud.auth.resetPasswordForEmail(email, back));
    showGate('in', `If ${email} has an account, a link is on its way.`, true, email);
  }
  if (mode === 'fresh') { orThrow(await cloud.auth.updateUser({ password })); recovering = false; enter((await cloud.auth.getSession()).data.session); }
}

let recovering = false, checked = false;
// Supabase must not be called from inside its own sign-in callback, so this waits a moment
function enter(session) { setTimeout(() => meetTerms(session), 0); }

// Once per account: what the site owner can see. Runs stay out of the owner's page until this is answered.
async function meetTerms(session) {
  if (checked) return;
  checked = true;
  const { data, error } = await cloud.from('terms_seen').select('user_id').eq('user_id', session.user.id);
  if (error || data.length) { letThrough(session); return; }      // could not be checked: ask next time
  let gate = document.getElementById('gate');
  if (!gate) {
    gate = Object.assign(document.createElement('div'), { id: 'gate', className: 'gate' });
    document.body.append(gate);
  }
  document.body.classList.add('gated');
  gate.innerHTML = `<main class="admin-gate"><form>
    <h2>What the site owner sees</h2>
    <p>Whoever runs Lockebook can see the game data in your runs: the game, badges, and each Pokémon's species, level, place, and how it died. It is used for statistics.</p>
    <p>Your notes, nicknames and email are left out of that. Other players see nothing. <a href="/terms.html">Terms and privacy</a></p>
    <p class="gate-msg" role="alert"></p>
    <button class="btn btn-primary">Got it, continue</button>
    <button type="button" class="link-btn" id="terms-no">Sign out instead</button>
  </form></main>`;
  gate.querySelector('#terms-no').onclick = leave;
  gate.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const btn = gate.querySelector('.btn-primary');
    btn.disabled = true;
    const { error } = await cloud.from('terms_seen').insert({ user_id: session.user.id });
    btn.disabled = false;
    if (error && error.code !== '23505') { gate.querySelector('.gate-msg').textContent = gateError(error); return; }
    letThrough(session);
  };
  gate.querySelector('.btn-primary').focus();
}

async function leave() { await cloud.auth.signOut({ scope: 'local' }); location.assign('/'); }

function letThrough(session) {
  document.getElementById('gate')?.remove();
  document.body.classList.remove('gated');
  if (!document.getElementById('sign-out')) {
    // At the end of the page: the bar at the top has no room for it on a phone
    const line = Object.assign(document.createElement('p'), { className: 'account-line', textContent: `Signed in as ${session.user.email}` });
    const btn = Object.assign(document.createElement('button'), { id: 'sign-out', type: 'button', className: 'link-btn', textContent: 'Sign out' });
    btn.onclick = leave;
    line.append(btn, Object.assign(document.createElement('a'), { href: '/terms.html', textContent: 'Terms and privacy' }));
    cloud.rpc('is_owner').then(({ data }) => { if (data) line.append(Object.assign(document.createElement('a'), { href: '/owner.html', textContent: 'Owner page' })); });
    document.querySelector('main').append(line);
  }
  letIn();
  maybeIntro();
}

if (cloud) document.addEventListener('DOMContentLoaded', () => {
  const problem = new URLSearchParams(location.hash.slice(1)).get('error_description');
  cloud.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') { recovering = true; showGate('fresh'); return; }
    if (recovering) return;
    if (session) enter(session);
    else if (event === 'INITIAL_SESSION') showGate('in', problem ? `${problem}.` : '');
    else if (event === 'SIGNED_OUT') location.reload();
  });
});
