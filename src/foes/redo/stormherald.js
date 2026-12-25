// The Storm Herald, remade (painted by tools/art/foes/redo/sky/stormherald.mjs). As he did, he keeps his distance; he puts the iron fork up over his head, the vane spins on his hat, and three
// places on the floor are marked in a line through the one where he saw his man; and the lightning comes down on them one after another, from him outward. There is room for a man between two. New:
//   fork     close to, he brings the iron down level and draws it back; the fire runs to and fro between its tines, and leaps off them straight ahead at the height of a man's breast. Down.
//            It has gone out of the iron then, and of him: he hangs on it
//   guard    the iron slantwise before him: one light blow rings on it, and the static bites
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const STRIKE = set('stormherald', 'strike', 6), LANCE = set('stormherald', 'lance', 3), GAP = 56;
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
// a stroke: it strikes only while it stands whole, and only by the floor
function stroke(e, F, x, y) {
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, token: true, life: 29, r: 12, frames: STRIKE, dur: 5, gx: x, gy: y });
  s.think = (q) => { const f = Math.floor(q.t / 5); q.x = q.gx; q.y = f >= 1 && f <= 4 ? q.gy - 20 : -150; };
  s.draw = (ctx, q, sx, sy, FF) => FF.drawFrame(ctx, q, STRIKE[Math.min(5, Math.floor(q.t / 5))], q.gx - (q.x - sx), q.gy - (q.y - sy), false, null);
}
const place = (e, F, k) => { const x = e.tx + e.td * (k - 1) * GAP, y = F.floorAt(x, F.p.y - 40, F.p.y + 80); return y === null ? null : [x, y]; };
export default own('stormherald', {
  ring: 'clang', fell: 'groan', lands: 'thud', wide: 16, guard: { odds: 0.28, r: 70 }, steady: (e) => e.state === 'spent',
  each(e) { e.liveCycle = true; e.harmless = /^(attack|fork|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'fork') { F.shoot(e, { x, y, r: -99, dmg: 0, ghost: true, pierce: true, token: true, frames: LANCE, dur: 3, life: 10, flip: e.face < 0 }); F.shake(3); return; }
    const k = e.bolts++, q = k < 3 && place(e, F, k); if (q) { stroke(e, F, q[0], q[1]); F.shake(2); }
  },
  attack(e, F) { if (e.tm === 1) { e.bolts = 0; e.tx = F.p.x; e.td = e.face; for (let k = 0; k < 3; k++) { const q = place(e, F, k); if (q) F.rune(q[0], q[1], 38 + k * 14, { w: 24 }); } } if (F.done(e)) rest(e, F, F.irnd(90, 130)); },
  fork(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 50) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d > 30 && d < 124 && dy < 16 && F.seen(e) && begin(e, F, 'fork', 'melee', 200, F.irnd(420, 640))) return;
      if (d < 260 && F.seen(e) && begin(e, F, 'attack', 'ranged', 160)) return;
    }
    if (d < 80 && e.cd < 90 && !(e.wall > 0)) { if (F.step(e, -e.face * 0.7) !== 0) e.wall = 90; clip(e, F, 'walk'); return; } if (e.wall > 0) e.wall--;
    clip(e, F, d > 150 && F.walk(e, F.st(e).speed || 0.5) ? 'walk' : 'idle');
  },
});
