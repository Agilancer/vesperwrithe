// The Storm Eel, remade (painted by tools/art/foes/redo/deep/stormeel.mjs). As it did, it swims the damp air from wall to wall in long
// waves, and when he is near humps up its back and lets a charge go all round itself; from further off it folds itself like a spring
// along a line he is shown, and goes down that line as straight as a rod, and hangs there after with no light left in it. New:
//   orb     it comes down level with his belt, bends itself into a bow, and the charge runs along it to the mouth; then a slow ball of it
//           goes along the room. Jump it, or cut it out of the air
//   guard   it winds itself in a knot, the sparks running round it: one light blow is thrown off
import { own, play, rest, begin, set, slow, glow } from './_own.js';
import { pays, open } from '../_beats.js';
const ORB = set('stormeel', 'orb', 4), LOW = 8;
export default own('stormeel', {
  ring: 'tick', fell: 'squeal', lands: 'squelch', wide: 18, guard: { odds: 0.28, r: 60 },
  init(e, F) { e.y0 = e.y; e.dir = F.p.x > e.x ? 1 : -1; e.face = e.dir; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e, F) { const a = e.state === 'bolt' || (e.state === 'attack' && F.frame(e) < 3), c = e.state === 'charge' || e.state === 'hum' || (e.state === 'orb' && F.frame(e) < 5); glow(e, F, e.x, e.y - 12, a || c, a); e.harmless = e.state === 'level' || e.state === 'spent'; },
  ev(e, F, v, x, y) { if (v === 'ball') F.shoot(e, { x, y, vx: e.face * 2, vy: 0, r: 6, life: 160, parry: true, frames: ORB, dur: 4 }); },
  charge(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'attack'); },
  attack(e, F) { slow(e, F); if (F.done(e)) rest(e, F, 70); },
  hum(e, F) { e.vx = e.vy = 0; if (F.done(e)) { play(e, F, e.uy > 0.28 ? 'boltlow' : e.uy < -0.28 ? 'bolthigh' : 'bolt', 'bolt'); if (e.ux) e.face = Math.sign(e.ux); F.sfx('cast'); F.trail(e, 30); } },
  bolt(e, F) { e.vx = e.ux * 5; e.vy = e.uy * 5; F.move(e); if (e.tm > 38 || F.solid(e.x + e.ux * 12, e.y - 10 + e.uy * 12)) play(e, F, 'spent'); },
  spent(e, F) { e.vx *= 0.8; e.vy = 0.2; F.move(e); if (F.done(e)) { e.dir = e.face; rest(e, F, 80); } },
  // down to the height of his belt, a good way off, before it bends its bow
  level(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 124, p.y - LOW, 0.12, 2.2); F.face(e); if (Math.abs(e.y - p.y + LOW) < 5 && Math.abs(F.dx(e)) > 84) play(e, F, 'orb'); else if (e.tm > 100) rest(e, F, 40); },
  orb(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(90, 130)); },
  free(e, F) {
    e.face = e.dir; e.vx = e.dir * 1.1; e.vy = F.clamp((e.y0 + Math.sin(e.t * 0.045) * 22 - e.y) * 0.08, -1.6, 1.6); F.move(e); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (F.wallAt(e.x + e.dir * 14, e.y, 6, 10)) e.dir = -e.dir;
    if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (F.dist(e) < 54) { begin(e, F, 'charge', 'melee', 90); return; }
    if (e.ncd <= 0 && d > 84 && d < 210 && F.p.onGround && Math.abs(F.dy(e)) < 90 && begin(e, F, 'walk', 'ranged', 220, F.irnd(460, 700))) { e.state = 'level'; return; }
    if (F.dist(e) < 200 && begin(e, F, 'hum')) { const p = F.p, tx = p.x - e.x, ty = p.y - 24 - (e.y - 11), l = Math.hypot(tx, ty) || 1; e.ux = tx / l; e.uy = ty / l; e.y0 = F.clamp(e.y, p.y - 90, p.y - 20); F.rune(e.x, e.y - 11, 34, { to: [e.x + e.ux * 190, e.y - 11 + e.uy * 190] }); }
  },
});
