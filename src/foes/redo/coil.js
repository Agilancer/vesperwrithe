// The Spark Coil, remade (painted by tools/art/foes/redo/constructs/coil.mjs). As it did, it stalks to within a hundred px on its four legs
// and sends a knot of current running along the floor at him. New:
//   surge   close to it, it draws itself down and hums; then it stands up straight and the current comes down all round it, like the ribs of
//           an umbrella. Get out from under it before it stands; spent, it hangs its head
//   guard   it sits down on the floor, its legs folded up about it and the drum down in its neck: one light blow rings on the iron
import { own, play, rest, begin, set, glow } from './_own.js';
const SPARK = set('coil', 'spark', 4);
function along(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f; }
export default own('coil', {
  ring: 'clang', fell: 'slam', lands: 'slam', wide: 20, guard: { odds: 0.26, r: 66 },
  each(e, F) { const i = F.frame(e), a = e.state === 'attack' && i > 1 && i < 6, b = e.state === 'surge' && i > 1 && i < 9; glow(e, F, e.x, e.y - 52, a || b, b && i > 5); },
  steady: (e, a) => a.cls !== 'heavy' && (e.state === 'attack' || e.state === 'surge'),   // while the current is in it only a heavy blow shakes it
  ev(e, F, v, x) { if (v !== 'zap') return; const f = F.floorAt(x, e.y - 30, e.y + 30) ?? e.y; F.shoot(e, { x, y: f, vx: e.face * 3.4, r: 7, ghost: true, frames: SPARK, dur: 3, life: 70, think: along }); F.sfx('cast'); F.spawnFx('spark', x, f - 4); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  surge(e, F) { const i = F.frame(e); if (i >= 6 && i <= 8 && !e.hd && F.strike(e, [-44, -30, 88, 30])) e.hd = true; if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  die(e, F) { F.spawnFx('burst_big', e.x, e.y - 52); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e); if ((e.t & 31) === 0 && F.seen(e, 0)) F.sfx('tick');
    if (e.cd <= 0 && e.ncd <= 0 && d < 46 && Math.abs(dy) < 24 && F.p.onGround && begin(e, F, 'surge', 'melee', 190, F.irnd(460, 680))) return;
    if (e.cd <= 0 && d < 160 && dy > -50 && dy < 30 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return;
    if (d > 100 && F.walk(e, 0.357)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
