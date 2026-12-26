// The Ink Ray, remade (painted by tools/art/foes/redo/portent1/inkray.mjs). As it did, it swims to and fro before him and lets go two gobs of ink with a gap between them; the third time one, quick and
// straight, for whoever stands in the gap. New:
//   flourish   it comes close, stands up on the air with its pale side out and its tail drawn under it; and goes over backward, and the nib comes round below and up before it. Stand off, or be behind it.
//              It hangs limp after, dripping
//   dive       as it did between shots: it stops over him, nose down, and drops on him, and lies there a moment
//   guard      it winds both fins round itself like a scroll: one light blow slides off the roll
import { portent, play, rest, begin, slow, sgn, floorBy } from './_portents.js';
export default portent('inkray', { frames: 'blot', n: 2, spread: [-0.14, 0.14], trick: 'true', speed: 2.45, sound: 'squelch' }, {
  ring: 'slip', lands: 'squelch', wide: 20,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 200 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 280, F.irnd(400, 600))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) { e.side ||= sgn(e.x - F.p.x); const x = F.p.x + e.side * 36, y = (floorBy(F, F.p.x) ?? F.p.y) - 14; F.face(e); F.fly(e, x, y, 0.16, 2.6); if (Math.abs(e.y - y) < 7 && Math.abs(e.x - x) < 10) play(e, F, 'flourish'); else if (e.tm > 120) rest(e, F, 40); },
  flourish(e, F) { const i = F.frame(e); if (i > 1 && i < 6) { e.vx = e.face * 1.3; e.vy = 0; F.move(e); } else slow(e, F); if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { const f = floorBy(F, e.x) ?? F.p.y; e.vx *= 0.9; e.vy = F.clamp((f - 13 - e.y) * 0.05, -0.8, 1); F.move(e); if (e.tm > 72) rest(e, F, F.irnd(50, 90)); },
}, { turns: { air: ['swoop'] } });
