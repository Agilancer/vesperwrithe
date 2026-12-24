// The Keening Widow, remade (painted by tools/art/foes/redo/spectres/banshee.mjs). As she did, she keeps off from him at his height, covers her face,
// and then keens: three rings of it go out fanned; and every other time two of them low, at his shins, one after the other. New:
//   bow     she lines herself up with his face, draws back like a bow with her nails behind her head, and goes through him. Duck, or be elsewhere;
//           past him she hangs with her face in her hands
//   guard   her veil drawn close about her: one light blow is lost in it
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const RING = set('banshee', 'wail', 4);
const ring = (e, F, x, y, a, s) => F.shoot(e, { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 5, ghost: true, life: 150, frames: RING, dur: 5, flip: Math.cos(a) < 0 });
export default own('banshee', {
  ring: 'step', fell: 'squeal', lands: 'step', wide: 14, guard: { odds: 0.32, r: 62 },
  each(e) { e.harmless = /^(pass|brake|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    const p = F.p; if (v === 'keen') { const a = Math.atan2(p.y - 30 - y, p.x - x); for (const d of [-0.32, 0, 0.32]) ring(e, F, x, y, a + d, 2.2); F.shake(2); }
    else if (v === 'keenLow') { const a = Math.atan2(p.y - 9 - y, p.x - x); for (const s of [2.9, 1.8]) ring(e, F, x, y, a, s); F.shake(2); }
  },
  wail(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  low(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  // to the height of his face, a little way off; then drawn, and through
  line(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1, tx = p.x + s * 104; F.fly(e, tx, p.y - 1, 0.1, 2); F.face(e); if (Math.abs(e.y - p.y + 1) < 5 && Math.abs(e.x - tx) < 34) { slow(e, F, 0.3); play(e, F, 'bow'); } else if (e.tm > 120) rest(e, F, 40); },
  bow(e, F) { slow(e, F, 0.8); if (F.frame(e) < 3) F.face(e); if (F.done(e)) { play(e, F, 'pass'); e.x0 = F.p.x; F.sfx('swingHeavy'); F.trail(e, 34); } },
  pass(e, F) { e.vx = e.face * 5; e.vy = 0; F.move(e); if ((e.x - e.x0) * e.face > 84 || e.tm > 64) { F.releaseToken(e); play(e, F, 'brake'); } },
  brake(e, F) { slow(e, F, 0.8); if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { slow(e, F, 0.88); if (e.tm > 56) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 120, p.y - 6 + Math.sin(e.t * 0.05) * 3, 0.05, 1); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || Math.abs(F.dx(e)) > 200 || !F.seen(e, 4)) return;
    if (e.ncd <= 0 && begin(e, F, 'walk', 'melee', 320, F.irnd(480, 700))) { e.state = 'line'; return; }
    if (!begin(e, F, e.low ? 'low' : 'wail', 'ranged')) return; if (e.low) F.rune(p.x, F.floorAt(p.x, p.y - 10, p.y + 90) ?? p.y, 24, { w: 24 }); e.low = !e.low;   // (the low one is marked at his feet)
  },
});
