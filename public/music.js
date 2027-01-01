// Background music: Spotify's official embedded player, behind the capsule in the header.
// Nothing is loaded from Spotify until the capsule is pressed, and it never starts playing by itself.
// Closing the player only hides it: the music keeps playing.
(() => {
  const PLAYLIST = '4WCIVZPfuJ6rQuVQbf4gFd';   // GlitchxCity playlist (Pokémon lo-fi)
  const PREVIEW = 30500;                       // ms: a "track" this short is a preview
  const dock  = document.getElementById('music-dock');
  const btn   = document.getElementById('music-btn');
  const note  = document.getElementById('music-note');
  const tip   = document.getElementById('music-login-line');
  document.getElementById('music-login').href =
    'https://accounts.spotify.com/login?continue=' + encodeURIComponent('https://open.spotify.com/playlist/' + PLAYLIST);
  let loading = false;

  // Show the cookie steps for this browser only
  const ua = navigator.userAgent;
  const browser = navigator.brave || /Firefox|OPR\/|SamsungBrowser|CriOS|FxiOS|EdgiOS|EdgA/.test(ua) ? 'other'
    : /Edg\//.test(ua) ? 'edge'
    : /Chrome\//.test(ua) ? (/Android/.test(ua) ? 'chrome-android' : 'chrome')
    : /Safari\//.test(ua) ? (/iPhone|iPad/.test(ua) || navigator.maxTouchPoints > 1 ? 'safari-ios' : 'safari')
    : 'other';
  tip.querySelector(`[data-browser="${browser}"]`).hidden = false;
  tip.querySelectorAll('.music-site').forEach(b => { b.textContent = location.hostname; });

  function load() {
    loading = true;
    note.hidden = true;
    window.onSpotifyIframeApiReady = api => {
      api.createController(document.getElementById('music-player'), {
        uri: `spotify:playlist:${PLAYLIST}`, width: '100%', height: 152
      }, c => c.addListener('playback_update', heard));
    };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.onerror = () => { s.remove(); loading = false; note.hidden = false; };   // pressing again retries
    document.head.append(s);
  }

  // Spotify does not say who is logged in. The length of the track gives it away.
  function heard({ data }) {
    btn.classList.toggle('playing', !data.isPaused && !data.isBuffering);
    if (data.duration > 0) tip.hidden = data.duration > PREVIEW;
  }

  const isOpen = () => !dock.inert;
  function show(open) {
    // Just under the capsule, or under the header when the capsule sits inside it
    if (open) dock.style.top = 8 + Math.max(...[btn.firstElementChild, btn.closest('header')].map(e => e.getBoundingClientRect().bottom)) + 'px';
    dock.inert = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open && !loading) load();
  }

  btn.addEventListener('click', () => show(!isOpen()));
  document.addEventListener('pointerdown', e => {
    if (isOpen() && !dock.contains(e.target) && !btn.contains(e.target)) show(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { show(false); btn.focus(); }
  });
  try { localStorage.removeItem('lockebook-music'); } catch { /* storage blocked */ }   // kept by the old player
})();
