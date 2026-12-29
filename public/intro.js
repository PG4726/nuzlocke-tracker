// intro.js: the feature list a new player sees once, and can open again from the sidebar.
const INTRO_KEY = 'nz-intro';

function showIntro() {
  const box = document.getElementById('intro');
  if (box.open) return;
  box.showModal();
  box.querySelector('.intro-list').scrollTop = 0;
}

function maybeIntro() {
  try { if (localStorage.getItem(INTRO_KEY)) return; } catch (e) { /* storage blocked: show it each visit */ }
  showIntro();
}

document.addEventListener('DOMContentLoaded', () => {
  // However it is closed (the button or Escape), it does not come back by itself
  document.getElementById('intro').addEventListener('close', () => {
    try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) { /* fine */ }
  });
  // On the website, cloud.js calls maybeIntro once someone is signed in
  if (!cloud) maybeIntro();
});
