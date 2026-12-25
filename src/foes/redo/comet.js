// The Comet Head, remade (painted by tools/art/foes/redo/frost/comet.mjs). As it did, it comes across the room at his height in long waves, one after another, and never turns; and some of them, come within a stone's
// throw, stand in the air and burn white with their road drawn before them, and then they are down that road. New:
//   furl, lash   over his head it winds itself up in its own mane, tighter and brighter, and lets it all go: once round at the height of his own head. Down, or away
//   guard        the mane wrapped over its face and gone hard: one light blow gets no further
import { own, play, rest, begin, FREE } from './_own.js';
const BITS = ['#425878', '#9cb6cc', '#f6fcfc', '#d8d4f4'];
export default own('comet', {
  ring: 'glint', knell: 'candle', fell: 'glint', lands: 'knock', wide: 8, guard: { odds: 0.16, r: 60 },
  init(e, F) { e.face = F.p.x > e.x ? 1 : -1; e.y0 = e.y; e.ph = 0; },
  // the long wave goes on whether or not he is near (free() is not asked once he is far off), and out of the room it is gone
  each(e, F) { e.harmless = /^(bright|furl|spent)$/.test(e.state); if (e.x < -40 || e.x > F.G.rw + 40) { F.releaseToken(e); F.gone(e); return; } if (!FREE[e.state] || e.dying) return; e.ph += 0.05; e.x += e.face * 1.5; e.y = e.y0 + Math.sin(e.ph) * 22; if (e.anim !== 'idle') F.anim(e, 'idle'); },
  ev() {},
  // back into its long wave from wherever it has got to
  bright(e, F) { if (e.tm === 1) { const p = F.p, dx = p.x - e.x, dy = p.y - 22 - e.y, d = Math.hypot(dx, dy) || 1; e.rx = dx / d; e.ry = dy / d; e.face = Math.sign(e.rx) || e.face; F.rune(e.x, e.y - 8, 34, { to: [e.x + e.rx * 200, e.y - 8 + e.ry * 200] }); } if (F.done(e)) { const a = Math.atan2(e.ry, Math.abs(e.rx)) * 57.3; play(e, F, a > 54 ? 'falldown' : a > 22 ? 'falllow' : 'fall', 'fall'); F.sfx('dash'); F.trail(e, 60); } },
  fall(e, F) { e.x += e.rx * 5.2; e.y += e.ry * 5.2; if (F.solid(e.x, e.y - 4)) { F.shake(2); F.sfx('stab'); F.debris(e.x, e.y - 8, 7, BITS); F.releaseToken(e); F.gone(e); return; } if (e.tm > 60) tired(e, F); },
  furl(e, F) { const p = F.p; if (F.frame(e) < 3) { e.x += F.clamp((p.x - e.x) * 0.06, -1.6, 1.6); e.y += F.clamp((p.y - 36 - e.y) * 0.12, -2.4, 2.4); } if (F.done(e)) play(e, F, 'lash'); },
  lash(e, F) { if (F.done(e)) tired(e, F); },
  spent(e, F) { e.x += e.face * 0.3; if (e.tm > 34) wave(e, F); },
  free(e, F) {
    if (!e.sent && Math.abs(F.dx(e)) < 150 && Math.sign(F.dx(e)) === e.face && F.seen(e, -8)) { e.sent = 1; const r = F.rnd(); if (r < 0.4 && begin(e, F, 'bright', 'melee', 200)) return; if (r > 0.72) e.sent = 2; }
    if (e.sent === 2 && Math.abs(F.dx(e)) < 34 && Math.abs(F.p.y - 36 - e.y) < 60 && begin(e, F, 'furl', 'melee', 160)) { e.sent = 3; return; }
  },
});
const tired = (e, F) => { F.releaseToken(e); play(e, F, 'dim', 'spent'); };
const wave = (e, F) => { e.y0 = e.y; e.ph = 0; rest(e, F, 40); };
