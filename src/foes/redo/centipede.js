// The Barrow Centipede, remade (painted by tools/art/foes/redo/insects/centipede.mjs). As it did, it runs along the floor to him on all its
// legs, rears up swaying with its jaws wide, and strikes down. New:
//   wind    a way off it winds itself up like a watch spring, creaking, its head low at the outside of the wheel; then it is let go, and
//           goes straight along the floor through whatever stands there. Jump it; its length run, it lies slack
//   guard   it lies rolled in a long low ring, its head shut in and its plates outward: one light blow skids off them
import { own, play, rest, begin } from './_own.js';
export default own('centipede', {
  ring: 'knock', fell: 'squelch', wide: 18, guard: { odds: 0.28, r: 60 },
  size: (e) => (e.state === 'shoot' ? [14, 12] : [10, 14]),
  steady: (e, a) => a.cls !== 'heavy' && e.state !== 'idle' && e.state !== 'walk' && e.state !== 'slack' && !(a.el === 'fire'),   // once it has begun, only a heavy blow or fire turns it
  each(e) { e.straight = e.state === 'shoot'; e.harmless = e.state === 'shoot'; },
  turn(e, F) { if (F.frame(e) >= 1 && !e.hd) { e.hd = true; e.face = -e.face; } if (F.done(e)) rest(e, F, e.cd); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  wind(e, F) { if (F.done(e)) { play(e, F, 'shoot'); e.run = 0; F.sfx('dash'); } },
  shoot(e, F) { const was = e.x, stop = F.step(e, e.face * 3.6); e.run += 3.6; if (e.tm % 5 === 0) F.spawnFx('dust', e.x - e.face * 16, e.y); if (stop || Math.abs(e.x - was) < 1 || e.run > 130 || !e.ground) { if (stop) F.sfx('knock'); play(e, F, 'slack'); } },
  slack(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const dx = F.dx(e), d = Math.abs(dx), dy = Math.abs(F.dy(e)); if (!e.ground) return;
    if (d > 12 && Math.sign(dx) !== e.face) { play(e, F, 'turn'); return; }
    if (e.cd <= 0 && e.ncd <= 0 && d > 44 && d < 112 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'wind', 'melee', 200, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 60 && dy < 50 && begin(e, F, 'attack')) { F.sfx('tick'); return; }
    if (d > 30 && F.walk(e, 1.1)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
