// The Slagmane, remade (painted by tools/art/foes/redo/razorbacks/slagmane.mjs): a dark red ape out of the slag pits, its mane alight (the fire is
// painted: it has no `flame` of the core's). Its old fight (_razorback.js), and two things of its own:
//   flare   it beats its breast, twice with either fist, the mane standing up higher at every blow; both arms flung wide, held; then both fists to the
//           floor, and a low fire runs out before them, sixty pixels and no more. Jump it, or be further off than that. There is no fire
//           behind it: tried, one from its heels took away stepping in and past it (from 58 px, 2 timings in 13 for 8)
//   guard   the plated shoulder turned to him, and one step taken in behind it: a light blow from in front is turned; a heavy one, or one from behind, is not
import { razorback } from './_razorback.js';
const RUN = Array.from({ length: 6 }, (_, i) => 'rd_slagmane_s_run_' + i);
// a run of fire: along the floor, no higher than his shins, over solid ground only; it hurts once
function run(s, F) {
  if (!s.ended && (F.solid(s.x + Math.sign(s.vx) * 6, s.y - 8) || F.floorAt(s.x + Math.sign(s.vx) * 4, s.y - 6, s.y + 8) === null)) { s.ended = true; s.vx = 0; s.life = Math.min(s.life, s.t + 6); }
  const p = F.p; if (!s.hd && !p.dead && s.t < 20 && Math.abs(p.x - s.x) < 14 && p.y > s.y - 13 && p.y < s.y + 12) { F.hurt(s.dmg2, s.x); s.hd = true; }
}
const drawRun = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.t > 20 ? RUN[5] : s.t > 17 ? RUN[4] : s.t < 3 ? RUN[0] : RUN[1 + (s.t >> 2) % 3], sx, sy, s.dir < 0, null);
export default razorback('slagmane', {
  first: 2, own: { name: 'flare', near: 40, far: 96, rest: [520, 700], tell: 41 }, guard: { name: 'guard', rest: [260, 400] },
  ev(e, F, n, x, y) {
    if (n === 'beat') F.sfx('thud'); else if (n === 'flare') { F.sfx('fire'); F.shake(2); }
    else if (n === 'run') {
      F.shake(4); F.sfx('slam'); F.spawnFx('dust', x, y); F.debris(x, y - 2, 4, ['#ffd84a', '#f07818', '#a83010']);
      F.shoot(e, { x: x + e.face * 4, y: e.y, vx: e.face * 2.8, vy: 0, g: 0, r: -999, ghost: true, life: 23, dmg: 0, dmg2: Math.ceil(F.st(e).atk * 0.8), set: RUN, dir: e.face, think: run, draw: drawRun });
    }
  },
  rang(e, F) { F.sfx('tick'); F.debris(e.x + e.face * 30, e.y - 54, 2, ['#ffd84a', '#e4bc5e']); },
});
