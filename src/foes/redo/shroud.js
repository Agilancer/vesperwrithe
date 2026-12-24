// The Winding Sheet, remade (painted by tools/art/foes/redo/spectres/shroud.mjs). As it did, it hangs flat under the vault till he walks
// below, drops on him slack, drifts after him and wraps. New:
//   snare   it sinks and lies along the flags like a dropped cloth, and creeps till he stands on it; then its hems lift all round him, and
//           after a while the whole sheet shuts over his head like a sack. Step off it while the hems are up
//   guard   it winds itself tight round nothing: one light blow slides off the folds
import { own, play, rest, begin, slow } from './_own.js';
export default own('shroud', {
  ring: 'swing', fell: 'groan', lands: 'land', wide: 14, guard: { odds: 0.28, r: 56 },
  low: (e) => /^(sink|creep|snare)$/.test(e.state),
  init(e, F) { if (e.spawned === 'ceiling') e.y += 14; if (F.floorAt(e.x, e.y, e.y + 50) === null) play(e, F, 'hang'); },
  each(e) { e.harmless = /^(hang|drop|lie|sink|creep|snare)$/.test(e.state); },
  ev() {},
  hang(e, F) { slow(e, F, 0); const dy = F.p.y - e.y; if (!F.p.dead && Math.abs(F.dx(e)) < 40 && dy > 0 && dy < 320) { play(e, F, 'drop'); e.y1 = e.y; e.vx = 0; e.vy = 0.4; } },
  drop(e, F) { e.vy = Math.min(3, e.vy + 0.15); e.y += e.vy; if (e.y >= F.p.y - 4 || e.y - e.y1 > 220) { e.vy = 0; rest(e, F, 20); } },
  wrap(e, F) { slow(e, F, 0.85); F.move(e); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  // down to the floor he stands on, and it lies there
  lie(e, F) { const f = F.floorAt(e.x, F.p.y - 8, F.p.y + 8); if (f === null || e.tm > 70) { rest(e, F, 40); return; } F.fly(e, e.x, f, 0.2, 2); if (Math.abs(e.y - f) < 3) { e.y = f; e.y0 = f; slow(e, F, 0); play(e, F, 'sink'); } },
  sink(e, F) { if (F.done(e)) play(e, F, 'creep'); },
  creep(e, F) {
    const d = F.dx(e); F.face(e); if (Math.abs(d) < 7 && F.p.onGround && Math.abs(F.p.y - e.y0) < 6) { play(e, F, 'snare'); return; }
    const x = e.x + Math.sign(d) * 1.5; if (e.tm > 130 || F.floorAt(x + Math.sign(d) * 8, e.y0 - 4, e.y0 + 4) === null || F.solid(x + Math.sign(d) * 10, e.y0 - 10)) { e.vy = -1.4; rest(e, F, F.irnd(40, 70)); return; } e.x = x;
  },
  snare(e, F) { if (F.done(e)) { e.vy = -1.4; rest(e, F, F.irnd(90, 130)); } },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 10, p.y, 0.05, 1.1); F.face(e); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w && e.t % 8 === 0) F.anim(e, w);
    if (e.cd > 0) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e));
    if (d < 30 && dy < 30) { begin(e, F, 'wrap'); return; }
    if (e.ncd <= 0 && F.seen(e) && d > 34 && d < 120 && dy < 40 && p.onGround && F.floorAt(e.x, p.y - 8, p.y + 8) !== null && begin(e, F, 'walk', 'melee', 320, F.irnd(520, 760))) e.state = 'lie';
  },
});
