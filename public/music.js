// Background music: YouTube's official embedded player, docked in a corner.
// YouTube's rules shape this: the player is always shown while it plays (closing
// the dock pauses), nothing is drawn over it, and it is at least 200 × 200 px.
// Nothing is loaded from YouTube until the button is pressed, or the dock was
// left open on the last visit. It never starts playing by itself.
(() => {
  const PLAYLIST = 'PLtykicwI128zRoJQ1MKGb8c1N_UyvcU-f';   // Pokemon Black and White OST, by APhoenix18
  const dock = document.getElementById('music-dock');
  const btn  = document.getElementById('music-btn');
  const note = document.getElementById('music-note');
  const narrow  = window.matchMedia('(max-width: 899px)');
  const popups  = ['calc-overlay', 'dex-overlay'].map(id => document.getElementById(id));
  const KEY = 'lockebook-music';
  let player, wanted = false, resume = false, skips = 0;

  function load() {
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('music-player', {
        width: '100%', height: '200',
        playerVars: { listType: 'playlist', list: PLAYLIST, loop: 1, playsinline: 1 },
        events: {
          onStateChange: e => { if (e.data === YT.PlayerState.PLAYING) { skips = 0; note.hidden = true; } },
          // A removed or non-embeddable video: move on, but give up if they all fail
          onError: () => { if (++skips <= 10) player.nextVideo(); else fail(); }
        }
      });
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { s.remove(); player = undefined; fail(); };
    document.head.append(s);
    player = null;   // asked for, not ready yet
  }

  function fail() { note.hidden = false; }

  // Shows or hides the dock. On a phone there is no room beside Calc or the
  // Pokédex, so the dock is put away and paused until that window closes.
  function update() {
    const popup = popups.some(p => !p.classList.contains('hidden'));
    const show = wanted && !(popup && narrow.matches);
    if (!show && player?.getPlayerState) {
      const state = player.getPlayerState();
      if (wanted && (state === 1 || state === 3)) resume = true;
      player.pauseVideo();
    }
    dock.classList.toggle('hidden', !show);
    document.body.classList.toggle('music-open', show);
    btn.classList.toggle('active', wanted);
    btn.setAttribute('aria-pressed', String(wanted));
    if (show && resume) { player.playVideo(); resume = false; }
  }

  function toggle() {
    wanted = !wanted;
    if (!wanted) resume = false;
    try { localStorage.setItem(KEY, wanted ? '1' : '0'); } catch { /* not remembered */ }
    open();
  }

  function open() {
    update();
    if (wanted && player === undefined) { note.hidden = true; load(); }
  }

  btn.addEventListener('click', toggle);
  document.getElementById('music-close').addEventListener('click', toggle);
  popups.forEach(p => new MutationObserver(update).observe(p, { attributes: true, attributeFilter: ['class'] }));
  narrow.addEventListener('change', update);

  try { wanted = localStorage.getItem(KEY) === '1'; } catch { /* storage blocked */ }
  if (wanted) open();
})();
