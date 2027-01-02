// shape.js: forces imported runs into their proper shape. The file may have been edited by hand,
// so only known fields are kept. Used by db.js on your own computer and by cloud.js on the website.
(function (root) {
  const now    = () => new Date().toISOString();
  const text   = (v, max = 200) => (typeof v === 'string' ? v.slice(0, max) : '');
  const number = (v, lo, hi)    => Math.min(hi, Math.max(lo, Math.round(Number(v)) || lo));
  const oneOf  = (v, list)      => (list.includes(v) ? v : list[0]);
  const date   = v              => (isNaN(Date.parse(v)) ? now() : new Date(v).toISOString());

  function run(r) {
    const out = {
      game: text(r.game).trim(), status: oneOf(r.status, ['active', 'won', 'lost']), badges: number(r.badges, 0, 18),
      notes: text(r.notes, 100000), created_at: date(r.created_at),
    };
    if (Array.isArray(r.skipped_routes)) out.skipped_routes = r.skipped_routes.map(x => text(x)).filter(Boolean);
    if (typeof r.beaten === 'string') out.beaten = text(r.beaten, 400);
    if (r.guide) out.guide = { mode: oneOf(r.guide.mode, ['normal', 'easy', 'challenge', 'hard', 'hardcore', 'difficult', 'expert', 'insane']), starter: text(r.guide.starter), rival: text(r.guide.rival) };
    if (r.rules) out.rules = { cap: oneOf(r.rules.cap, ['gym', 'fight', 'off']), dupes: r.rules.dupes !== false };
    return out;
  }

  function pokemon(list) {
    return (Array.isArray(list) ? list : []).filter(p => p && text(p.species)).map(p => {
      const out = {
        species: text(p.species), nickname: text(p.nickname), level: number(p.level, 1, 100), location: text(p.location),
        status: oneOf(p.status, ['party', 'box', 'dead']), cause_of_death: text(p.cause_of_death, 1000), caught_at: date(p.caught_at),
      };
      if (p.badges_at_death !== undefined && p.badges_at_death !== null) out.badges_at_death = number(p.badges_at_death, 0, 18);
      return out;
    });
  }

  const usable = runs => Array.isArray(runs) && runs.length > 0 && runs.every(r => r && typeof r.game === 'string' && r.game.trim());

  const shape = { run, pokemon, usable };
  if (typeof module !== 'undefined') module.exports = shape; else root.shape = shape;
})(this);
