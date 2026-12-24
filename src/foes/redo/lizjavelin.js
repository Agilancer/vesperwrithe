// The Lizard Javelineer, remade (painted by tools/art/foes/redo/drakes/lizjavelin.mjs). As it did, it keeps a long throw away from him, gives
// ground when he comes on, and lets fly at his breast with a spear that stands where it lands. New:
//   tailkick   too near, it sits back on its own tail and draws up both its feet; and there they both are, at the height of his breast. Duck
//              it, or step back out of its length; it lands on its rump and sits there
//   guard      the shaft held upright in both fists: one light blow rings on it
import { own, rest, begin, set } from './_own.js';
const JAV = set('lizjavelin', 'javelin', 16), dir = (vx, vy) => [JAV[((Math.round((Math.atan2(vy, vx) / Math.PI) * 8) % 16) + 16) % 16]];
export default own('lizjavelin', {
  poise: 0.15, ring: 'knock', fell: 'hurt', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 60 },
  ev(e, F, v, x, y) {
    if (v !== 'javelin') return; const p = F.p, vx = e.face * 3.8, t = Math.max(8, Math.abs(p.x - x) / 3.8), vy = F.clamp((p.y - 28 - y - 0.045 * t * t) / t, -4, 2);
    F.shoot(e, { x, y, vx, vy, g: 0.09, r: 4, stick: 60, parry: true, token: true, life: 200, frames: dir(vx, vy), dur: 9, think(s) { if (s.vx || s.vy) s.frames = dir(s.vx, s.vy); } });
  },
  attack(e, F) { if (F.done(e)) rest(e, F, 80); },
  tailkick(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 20 && e.ncd <= 0 && d < 46 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'tailkick', 'melee', 170, F.irnd(420, 640))) { e.gb = 0; return; }
    if (d < 70 && e.cd < 50 && !(e.gb > 0) && !(e.gw > 0)) e.gb = 40;
    if (e.gw > 0) e.gw--;
    if (e.gb > 0) { e.gb--; if (F.step(e, -e.face)) e.gb = 0; if (!e.gb) e.gw = 24; if (e.anim !== 'walk') F.anim(e, 'walk'); return; }   // too near: it gives ground, facing him
    if (e.cd <= 0 && d < 240 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return;
    if (d > 130 && F.walk(e, 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
