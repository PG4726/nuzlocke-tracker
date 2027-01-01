// Background music: Spotify's official embedded player, docked in a corner.
// Nothing is loaded from Spotify until the button is pressed, or the dock was
// left open on the last visit. It never starts playing by itself.
// Without a Spotify login in this browser, Spotify plays 30-second previews.
(() => {
  const PLAYLIST = '4WCIVZPfuJ6rQuVQbf4gFd';   // GlitchxCity playlist (Pokémon lo-fi)
  const dock = document.getElementById('music-dock');
  const btn  = document.getElementById('music-btn');
  const note = document.getElementById('music-note');
  const login = document.getElementById('music-login');
  login.href = 'https://accounts.spotify.com/login?continue=' + encodeURIComponent('https://open.spotify.com/playlist/' + PLAYLIST);
  const narrow  = window.matchMedia('(max-width: 899px)');
  const popups  = ['calc-overlay', 'dex-overlay'].map(id => document.getElementById(id));
  const KEY = 'lockebook-music';
  let controller, loading = false, wanted = false, resume = false;

  function load() {
    loading = true;
    window.onSpotifyIframeApiReady = api => {
      api.createController(document.getElementById('music-player'), {
        uri: `spotify:playlist:${PLAYLIST}`, width: '100%', height: 232
      }, c => { controller = c; update(); });
    };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.onerror = () => { s.remove(); note.hidden = false; };
    document.head.append(s);
  }

  // Shows or hides the dock. On a phone there is no room beside Calc or the
  // Pokédex, so the dock is put away and paused until that window closes.
  function update() {
    const popup = popups.some(p => !p.classList.contains('hidden'));
    const show = wanted && !(popup && narrow.matches);
    if (!show && controller) {
      if (wanted) resume = true;   // hidden, but still wanted: play again when shown
      controller.pause();
    }
    dock.classList.toggle('hidden', !show);
    document.body.classList.toggle('music-open', show);
    btn.classList.toggle('active', wanted);
    btn.setAttribute('aria-pressed', String(wanted));
    if (show && resume && controller) { controller.resume(); resume = false; }
  }

  function toggle() {
    wanted = !wanted;
    if (!wanted) resume = false;
    try { localStorage.setItem(KEY, wanted ? '1' : '0'); } catch { /* not remembered */ }
    open();
  }

  function open() {
    update();
    if (wanted && !loading) load();
  }

  btn.addEventListener('click', toggle);
  document.getElementById('music-close').addEventListener('click', toggle);
  popups.forEach(p => new MutationObserver(update).observe(p, { attributes: true, attributeFilter: ['class'] }));
  narrow.addEventListener('change', update);

  try { wanted = localStorage.getItem(KEY) === '1'; } catch { /* storage blocked */ }
  if (wanted) open();
})();
