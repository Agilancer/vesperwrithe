// The Corpse Candle, remade (painted by tools/art/foes/redo/spectres/corpsecandle.mjs). As it did, it wavers about over his head, swells, and throws
// itself at him; if it is into him it is spent and gone out, and if it goes by it gathers itself and comes back once. New:
//   creep   it sinks to the flags and draws in to a point; then it runs along them at his ankles, and low flames stand a moment where it went, but never under his own feet.
//           Leap straight up over it, and mind where you walk after. Past him it hangs there burnt low
//   guard   its flame drawn down round it: one light blow goes through fire and does nothing
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const LICK = set('corpsecandle', 'lick', 4), GREEN = ['#12485a', '#228480', '#56c8ac', '#b6f8e0'];
const floorOf = (e, F) => F.floorAt(e.x, e.y - 14, e.y + 200);
export default own('corpsecandle', {
  ring: 'candle', fell: 'candle', lands: 'knock', wide: 9, guard: { odds: 0.3, r: 58, cd: [240, 340] },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  flare(e, F) { slow(e, F, 0.8); F.face(e); if (F.done(e)) { const p = F.p, a = Math.atan2(p.y - 28 - (e.y - 10), p.x - e.x); play(e, F, 'dive'); e.vx = Math.cos(a) * 3.2; e.vy = Math.sin(a) * 3.2; F.sfx('dash'); } },
  dive(e, F) {
    F.move(e); if (e.hd) { e.hp = 0; F.scatter(e); burst(e, F); return; }
    if (e.tm > 38 && !e.back) { e.back = 1; F.face(e); play(e, F, 'flare'); } else if (e.tm > 70) { e.back = 0; rest(e, F, F.irnd(80, 120)); }
  },
  // down to the flags on his own floor, a little way off, and then along them
  stoop(e, F) { const f = floorOf(e, F), p = F.p, s = Math.sign(e.x - p.x) || 1; if (f === null || e.tm > 110) { rest(e, F, 40); return; } F.fly(e, p.x + s * 78, f - 2, 0.12, 2.2); F.face(e); if (Math.abs(e.y - f + 2) < 5 && Math.abs(e.x - p.x) > 56) { slow(e, F, 0.2); play(e, F, 'sink'); } },
  sink(e, F) { slow(e, F, 0.6); if (F.frame(e) < 3) F.face(e); if (F.done(e)) { play(e, F, 'creep'); e.x0 = e.x; e.lit = 0; F.sfx('dash'); } },
  creep(e, F) {
    e.vx = e.face * 3.4; const f = floorOf(e, F); e.vy = f === null ? 0 : Math.max(-2, Math.min(2, f - 1 - e.y)); const x = e.x; F.move(e); const gone = (e.x - e.x0) * e.face;
    if (f !== null && e.lit < 3 && gone > 28 + e.lit * 34) { e.lit++; if (Math.abs(e.x - e.face * 8 - F.p.x) > 26) F.shoot(e, { x: e.x - e.face * 8, y: f, vx: 0, vy: 0, r: 5, ghost: true, pierce: true, token: true, frames: LICK, dur: 5, life: 60, dmg: Math.ceil(F.st(e).atk * 0.5) }); F.sfx('candle'); }
    if (gone > 142 || Math.abs(e.x - x) < 0.5 || e.tm > 60) { F.releaseToken(e); play(e, F, 'gutter'); }
  },
  gutter(e, F) { slow(e, F, 0.8); if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { slow(e, F, 0.85); if (e.tm > 60) { e.back = 0; rest(e, F, F.irnd(50, 80)); } },
  each(e) { e.harmless = true; if (e.state === 'idle') e.back = 0; },
  free(e, F) {
    const p = F.p; F.fly(e, p.x + Math.sin(e.t * 0.05) * 50, p.y - 40 + Math.cos(e.t * 0.07) * 20, 0.06, 1.3); if (e.anim !== 'walk') F.anim(e, 'walk'); F.face(e);
    if (e.cd > 0 || F.dist(e) > 100) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 320, F.irnd(460, 680))) { e.state = 'stoop'; e.vy = Math.max(0, e.vy); return; }
    e.back = 0; begin(e, F, 'flare');
  },
});
// into him it is gone, and leaves nothing: he has not killed it (as before)
function burst(e, F) { e.dying = true; e.state = 'death'; e.harmless = true; e.vx = e.vy = 0; F.releaseToken(e); play(e, F, 'death'); F.sfx('candle'); F.debris(e.x, e.y - 10, 6, GREEN); }
