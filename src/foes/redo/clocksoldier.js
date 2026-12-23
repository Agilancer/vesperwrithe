// The Clockwork Soldier, remade (painted by tools/art/foes/redo/constructs/clocksoldier.mjs). As it did, it keeps its distance, levels its
// musket, fires a ball straight across, and then has to wind itself up again by its own key. New:
//   charge  bayonet: it draws the musket back to its hip and sinks on its knees, the key racing; then the whole of it goes in behind the
//           point. Step back out of its length; run down, it hangs there on its own bayonet arm
//   guard   sunk behind the musket, held slantwise out in both fists: one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
const BALL = set('clocksoldier', 'ball', 2), BRASS = ['#6d3b37', '#c18b4a', '#ffe49a'];
export default own('clocksoldier', {
  ring: 'clang', fell: 'clang', lands: 'clang', wide: 22, guard: { odds: 0.3, r: 62 },
  each(e, F) { e.straight = e.state === 'charge' && F.frame(e) > 5; },
  init(e) { e.cd2 = 0; },
  ev(e, F, v, x, y) {
    if (v === 'fire') { F.shoot(e, { x, y, vx: e.face * 7, vy: 0, r: 3, frames: BALL, dur: 3, flip: e.face < 0, life: 90 }); F.sfx('shot'); F.spawnFx('spark', x, y); }
    else if (v === 'spring') F.debris(x, y, 6, BRASS);
  },
  aim(e, F) { if (F.done(e)) play(e, F, 'wind'); },
  wind(e, F) { if (F.done(e)) rest(e, F, F.irnd(4, 18)); },   // the winding is its rest
  charge(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  flee(e, F) { e.at += 0.47; if (F.step(e, e.face * 1.1) || e.tm > 30) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24; if (!e.ground) return; if (e.cd2 > 0) e.cd2--;
    if (e.cd <= 0 && e.ncd <= 0 && d > 40 && d < 80 && Math.abs(dy) < 20 && F.p.onGround && F.seen(e) && begin(e, F, 'charge', 'melee', 190, F.irnd(480, 680))) return;
    if (d < 70 && e.cd2 <= 0) { e.face = -(Math.sign(F.dx(e)) || 1); play(e, F, 'walk', 'flee'); e.cd2 = 150; return; }
    F.face(e); if (e.cd <= 0 && d < 260 && level && F.seen(e) && begin(e, F, 'aim', 'ranged')) return;
    if (d > 240 && F.walk(e, 0.75)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
