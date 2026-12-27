// The Calamari Regent, remade (painted by tools/art/foes/redo/portent3/squidcrown.mjs). As he did, he goes to and fro before a man, much put out, and coughs up three gobs of ink, spread; the third time he
// lobs two, one to either side: stand still. New:
//   clap     he comes right over a man's head and lets down his two long arms, one on this side of him and one on that; and claps them together at the floor. Jump as they come, or walk out from between them
//            while they are still being let down. He has them in a knot then, and tugs at it
//   guard    every arm he has over his face, and two to hold his crown on: one light blow is wasted on them
import { portent, play, rest, begin, slow, off, floorBy } from './_portents.js';
const UP = 44;   // his feet over the floor while he claps: his arms are painted to come down to it
export default portent('squidcrown', { frames: 'ink', n: 2, spread: [-0.18, 0, 0.18], trick: 'lob', speed: 2.2, sound: 'squelch' }, {
  ring: 'knock', fell: 'squelch', lands: 'squelch', wide: 17,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 200 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 320, F.irnd(420, 620))) return false; e.state = 'over'; return true; },
  over(e, F) {
    const p = F.p, f = floorBy(F, p.x) ?? p.y; F.fly(e, p.x, f - UP, 0.22, 2.9); if (Math.abs(F.dx(e)) > 10) F.face(e);
    if (Math.abs(F.dx(e)) < 9 && Math.abs(e.y - f + UP) < 7) { e.spot = floorBy(F, e.x) ?? f; e.vx = e.vy = 0; play(e, F, 'lower'); F.rune(e.x, e.spot, 54, { w: 46 }); } else if (e.tm > 130) rest(e, F, 40);
  },
  lower(e, F) { e.vx = e.vy = 0; e.spot ??= floorBy(F, e.x) ?? F.p.y; e.y += (e.spot - UP - e.y) * 0.3; if (F.done(e)) play(e, F, 'clap'); },
  clap(e, F) { e.vx = 0; if (e.tm === 3) { F.shake(3); const f = e.spot ?? e.y + UP; F.spawnFx('dust', e.x - 9, f); F.spawnFx('dust', e.x + 9, f); } if (e.tm > 14) { e.vy = 1.2; F.move(e); } else e.vy = 0; if (F.done(e)) { play(e, F, 'tied', 'spent'); F.releaseToken(e); } },
  spent(e, F) { const f = e.spot ?? floorBy(F, e.x) ?? F.p.y; e.vx = e.vx * 0.8 + off(e, F, 42, 1.3) * 0.2; e.vy = F.clamp((f - 7 - e.y) * 0.08, -1, 1.9); F.move(e); if (e.tm > 80) play(e, F, 'loose'); },
  loose(e, F) { e.vx = 0; e.vy = -1.2; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
void slow;
