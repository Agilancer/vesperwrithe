// The Red Halberdier, remade (painted by tools/art/foes/redo/soldiery/redhalberd.mjs). The slow one, and the longest arm.
//   attack  the halberd over his shoulder, held; the great chop. reap: laid out level behind him, and round. rising: its head
//           dragged up off the ground behind him. impale: the spike, levelled from the cheek. check: the butt of it
// and two things of his own:
//   hook    he stands the haft up with its beak on the flags before his toes; then it skates out for your ankle and is snatched
//           home. It fetches you a step nearer, no more, and it lets go of you at a brink. Jump it, or be further off
//   guard   swung at, he may put the haft across him. It takes one light blow, and then he is open
import { soldier, rest, swungAt } from './_soldiery.js';
export default soldier('redhalberd', {
  poise: 0.2, heavy: true, cd: [70, 100], forms: ['attack', 'reap', 'rising', 'impale'], own: 'hook', ownCd: [300, 460], guard: [40, 56], gcd: [220, 340], dmg: { hook: 0.7 },
  raise: (e, F) => swungAt(e, F, 0.45, 92),
  turned(e) { e.gu = Math.min(e.gu, e.t + 9); },   // one, and it is down
  caught(e) { if (e.anim === 'hook') e.haul = 20; },
  // a short jerk: twenty pixels at the most, never in under his own feet, never over an edge
  hook(e, F) {
    const p = F.p;
    if (e.haul < 0) { e.haul = 0; if (p.state === 'flinch') p.vx = 0; }
    if (e.haul > 0) { const s = -e.face; if (p.dead || p.state !== 'flinch' || !p.onGround || Math.abs(F.dx(e)) < 30 || F.floorAt(p.x + 10 * s, p.y - 20, p.y + 24) === null) { e.haul = 0; if (p.state === 'flinch') p.vx = 0; } else { const v = Math.min(3.4, e.haul); p.vx = s * v; e.haul -= v; if (e.haul <= 0) e.haul = -1; } }
    if (F.done(e)) { e.haul = 0; rest(e, F); }
  },
  ev(e, F, v, x, y) { if (v === 'chop') { if (F.seen(e, 20)) { F.shake(2); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; } if (v !== 'jerk') return false; F.sfx('clank'); return true; },
});
