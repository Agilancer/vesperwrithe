// The Crow Flock, remade (painted by tools/art/foes/redo/sky/carrioncrow.mjs). As they did, they come across the battlements at his height one after another, rising and falling, and never turn. New:
//   attack  one at a time, one of them drops out of the line before it has come to him: it stands on its tail in the air, cawing, and stoops down the line of its bill at the place he stands. Walk
//           out from under it; it labours up again, and goes on its way
//   guard   it shuts its wings and drops like a glove: one light blow goes over it
import { own, play, rest, begin, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('carrioncrow', {
  ring: 'caw', fell: 'caw', lands: 'thud', wide: 8, guard: { odds: 0.2, r: 48 },
  init(e, F) { e.face = F.p.x > e.x ? 1 : -1; e.y0 = e.y; e.ph = F.rnd(0, 6.28); e.ncd = F.irnd(0, 160); },
  each(e, F) {
    e.liveCycle = true; e.harmless = e.state === 'attack'; if (e.x < -40 || e.x > F.G.rw + 40) { F.releaseToken(e); F.gone(e); return; }
    if (!FREE[e.state] || e.dying) return; e.x += e.face * 1.8; e.y += F.clamp(e.y0 + Math.sin(e.t * 0.07 + e.ph) * 16 - e.y, -2.4, 2.4); if (e.anim !== 'walk') F.anim(e, 'walk');
  },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { e.y += F.clamp(F.p.y - 62 - e.y, -0.9, 0.9); if (F.done(e)) { const dx = F.p.x - e.x, dy = F.p.y - 30 - (e.y - 8), d = Math.hypot(dx, dy) || 1; if (dx * e.face < 12) { play(e, F, 'climb'); return; } play(e, F, 'stoop'); e.vx = (dx / d) * 4.2; e.vy = (dy / d) * 4.2; e.run = d / 4.2 + 8; F.sfx('dash'); F.trail(e, 16); } },
  stoop(e, F) { e.x += e.vx; e.y += e.vy; const f = F.floorAt(e.x, e.y - 6, e.y + 6); if (f !== null) { e.y = Math.min(e.y, f - 4); e.vy = 0; } if (e.tm > e.run) play(e, F, 'climb'); },
  climb(e, F) { e.x += e.face * 1.8; e.y += F.clamp(e.y0 - e.y, -1.7, 1.7); if (Math.abs(e.y - e.y0) < 3 || e.tm > 60) rest(e, F, 60); },
  guard(e, F) { e.x += e.face; if (e.tm < 14) e.y += 1.7; if (F.done(e)) rest(e, F, 30); },
  free(e, F) { const d = F.dx(e) * e.face; if (e.ncd <= 0 && d > 74 && d < 130 && F.seen(e, 0) && begin(e, F, 'attack', 'melee', 160, 9999)) e.vx = e.vy = 0; },
});
