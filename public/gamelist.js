// gamelist.js: the "New run" box. Vanilla, ROM hack or fan game, then the generation, then the game.
// A new built-in game needs a line in GAME_TREE (tools/check-games.js fails without one).
// Hacks: the generation is that of the game they are built on. Any game not listed here is one you added yourself.
const GAME_TREE = {
  vanilla: {
    1: ['Pokémon Red', 'Pokémon Blue', 'Pokémon Yellow'],
    2: ['Pokémon Gold', 'Pokémon Silver', 'Pokémon Crystal'],
    3: ['Pokémon Ruby', 'Pokémon Sapphire', 'Pokémon Emerald', 'Pokémon FireRed', 'Pokémon LeafGreen'],
    4: ['Pokémon Diamond', 'Pokémon Pearl', 'Pokémon Platinum', 'Pokémon HeartGold', 'Pokémon SoulSilver'],
    5: ['Pokémon Black', 'Pokémon White', 'Pokémon Black 2', 'Pokémon White 2'],
    6: ['Pokémon X', 'Pokémon Y', 'Pokémon Omega Ruby', 'Pokémon Alpha Sapphire'],
    7: ['Pokémon Sun', 'Pokémon Moon', 'Pokémon Ultra Sun', 'Pokémon Ultra Moon'],
    8: ['Pokémon Sword', 'Pokémon Shield'],
    9: ['Pokémon Scarlet', 'Pokémon Violet'],
  },
  // [game, the game it is built on]
  hack: {
    3: [['Emerald Kaizo', 'Emerald'], ['Radical Red', 'FireRed'], ['Pokémon Unbound', 'FireRed']],
    4: [['Renegade Platinum', 'Platinum'], ['Sacred Gold', 'HeartGold'], ['Storm Silver', 'SoulSilver']],
    5: [['Blaze Black', 'Black'], ['Volt White', 'White'], ['Blaze Black 2 Redux', 'Black 2'], ['Volt White 2 Redux', 'White 2']],
  },
  // Made from scratch for PC, so there is no generation to pick
  fan: { pc: ['Pokémon Insurgence'] },
};
const GEN_STARTERS = {
  1: ['Bulbasaur', 'Charmander', 'Squirtle'], 2: ['Chikorita', 'Cyndaquil', 'Totodile'], 3: ['Treecko', 'Torchic', 'Mudkip'],
  4: ['Turtwig', 'Chimchar', 'Piplup'], 5: ['Snivy', 'Tepig', 'Oshawott'], 6: ['Chespin', 'Fennekin', 'Froakie'],
  7: ['Rowlet', 'Litten', 'Popplio'], 8: ['Grookey', 'Scorbunny', 'Sobble'], 9: ['Sprigatito', 'Fuecoco', 'Quaxly'],
};
const gameOf   = entry => Array.isArray(entry) ? entry[0] : entry;
const inTree   = new Set(Object.values(GAME_TREE).flatMap(gens => Object.values(gens).flat().map(gameOf)));
const ownGames = () => getAllGames().filter(name => !inTree.has(name));

// path: [] (the kinds), ['vanilla'] (its generations), ['vanilla', '3'] (its games), ['own'] (games you added)
function pickerView(path) {
  const [kind, gen] = path;
  const count = n => `${n} game${n === 1 ? '' : 's'}`;
  const row = (attrs, title, small, art = '') => `<button type="button" class="pick-row" ${attrs}><span><b>${escapeHtml(title)}</b><small>${escapeHtml(small)}</small></span>${art}</button>`;
  const games = list => list.map(e => row(`data-game="${escapeHtml(gameOf(e))}"`, gameOf(e), Array.isArray(e) ? `Built on ${e[1]}` : 'Start a run')).join('');
  const total = k => Object.values(GAME_TREE[k]).flat().length;
  const cover = mon => `<span class="pick-art" aria-hidden="true">${spriteImg(mon, 'pick-cover')}</span>`;   // from the box of Red, and of Renegade Platinum
  if (!kind) {
    return { title: 'New run', rows:
      row('data-go="vanilla"', 'Vanilla', `${total('vanilla')} official games`, cover('Charizard')) +
      row('data-go="hack"', 'ROM hack', `${total('hack')} fan-made versions`, cover('Giratina-Origin')) +
      row('data-go="fan"', 'Fan game', `${count(total('fan'))} made from scratch for PC`, cover('Mewtwo')) +
      (ownGames().length ? row('data-go="own"', 'Your games', `${count(ownGames().length)} added by you`) : '') };
  }
  const name = { vanilla: 'Vanilla', hack: 'ROM hack', fan: 'Fan game', own: 'Your games' }[kind];
  if (kind === 'fan') return { title: name, rows: games(GAME_TREE.fan.pc) };
  if (kind === 'own') return { title: name, rows: games(ownGames()) };
  const note = kind === 'hack' ? 'Hacks are sorted by the game they are built on, not by the Pokémon in them. Radical Red is built on FireRed, so it is in Gen 3.' : '';
  if (!gen) {
    return { title: `${name}: pick a generation`, note, rows: Object.entries(GAME_TREE[kind]).map(([g, list]) =>
      row(`data-go="${g}"`, `Gen ${g}`, count(list.length), `<span class="pick-art" aria-hidden="true">${GEN_STARTERS[g].map(s => spriteImg(s, 'pick-sprite')).join('')}</span>`)).join('') };
  }
  return { title: `${name}, Gen ${gen}`, note, rows: games(GAME_TREE[kind][gen]) };
}

let pickerPath = [];
function drawPicker(path, focusOn) {
  const box = document.getElementById('pick'), view = pickerView(pickerPath = path);
  box.querySelector('#pick-title').textContent = view.title;
  box.querySelector('#pick-list').innerHTML = view.rows;
  box.querySelector('#pick-list').classList.toggle('pick-kinds', !path.length);
  box.querySelector('#pick-list').scrollTop = 0;
  box.querySelector('#pick-note').textContent = view.note || '';
  box.querySelector('#pick-note').hidden = !view.note;
  box.querySelector('#pick-error').hidden = true;
  box.querySelector('#pick-back').hidden = !path.length;
  (box.querySelector(`[data-go="${focusOn}"]`) || box.querySelector('.pick-row')).focus();
}

function startNewRun() {
  document.getElementById('pick').showModal();
  drawPicker([]);
}

document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('pick'), error = box.querySelector('#pick-error');
  let saving = false;
  box.addEventListener('click', async e => {
    if (saving) return;
    if (e.target === box || e.target.closest('#pick-cancel')) { box.close(); return; }
    if (e.target.closest('#pick-back')) { drawPicker(pickerPath.slice(0, -1), pickerPath.at(-1)); return; }
    const row = e.target.closest('.pick-row');
    if (!row) return;
    if (row.dataset.go) { drawPicker([...pickerPath, row.dataset.go]); return; }
    saving = true;                                    // a second tap must not start a second run
    error.hidden = true;
    row.setAttribute('aria-busy', 'true');
    row.querySelector('small').textContent = 'Starting…';
    try { await createRun(row.dataset.game); box.close(); }
    catch (err) {
      if (!err.shown) console.error(err);
      drawPicker(pickerPath);
      error.textContent = `The run was not started. ${err.message} Tap the game to try again.`;
      error.hidden = false;
    } finally { saving = false; }
  });
  box.addEventListener('cancel', e => { if (saving) e.preventDefault(); });
});
