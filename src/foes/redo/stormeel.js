// The Storm Eel, remade (painted by tools/art/foes/redo/deep/stormeel.mjs). As it did, it swims the damp air from wall to wall in long
// waves, and when he is near lets a charge go all round itself. New:
//   orb     it comes down level with his belt, bends itself into a bow, and the charge runs along it to the mouth; then a slow ball of it
//           goes along the room. Jump it, or cut it out of the air
//   guard   it winds itself in a knot, the sparks running round it: one light blow is thrown off
import { own, play, rest, begin, set, slow, glow } from './_own.js';
const ORB = set('stormeel', 'orb', 4), LOW = 8;
export default own('stormeel', {
  ring: 'tick', fell: 'squeal', lands: 'squelch', wide: 18, guard: { odds: 0.28, r: 60 },
  init(e, F) { e.y0 = e.y; e.dir = F.p.x > e.x ? 1 : -1; e.face = e.dir; },
  each(e, F) { const a = e.state === 'attack' && F.frame(e) < 3, c = e.state === 'charge' || (e.state === 'orb' && F.frame(e) < 5); glow(e, F, e.x, e.y - 12, a || c, a); e.harmless = e.state === 'level'; },
  ev(e, F, v, x, y) { if (v === 'ball') F.shoot(e, { x, y, vx: e.face * 2, vy: 0, r: 6, life: 160, parry: true, frames: ORB, dur: 4 }); },
  charge(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'attack'); },
  attack(e, F) { slow(e, F); if (F.done(e)) rest(e, F, 150); },
  // down to the height of his belt, a good way off, before it bends its bow
  level(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 124, p.y - LOW, 0.12, 2.2); F.face(e); if (Math.abs(e.y - p.y + LOW) < 5 && Math.abs(F.dx(e)) > 84) play(e, F, 'orb'); else if (e.tm > 100) rest(e, F, 40); },
  orb(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(90, 130)); },
  free(e, F) {
    e.face = e.dir; e.vx = e.dir * 1.1; e.vy = F.clamp((e.y0 + Math.sin(e.t * 0.045) * 22 - e.y) * 0.08, -1.6, 1.6); F.move(e); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (F.wallAt(e.x + e.dir * 14, e.y, 6, 10)) e.dir = -e.dir;
    if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (F.dist(e) < 60) { begin(e, F, 'charge', 'melee', 90); return; }
    if (e.ncd <= 0 && d > 84 && d < 210 && F.p.onGround && Math.abs(F.dy(e)) < 90 && begin(e, F, 'walk', 'ranged', 220, F.irnd(460, 700))) e.state = 'level';
  },
});
