// The Janus Mask, remade (painted by tools/art/foes/redo/heads/janus.mjs). As it did, it hangs before him, and whichever of its faces he is before breathes on him: the hot one three balls of fire in a
// fan, the cold one four splinters of ice he can strike down; then it turns about, and the other has its say. (e.face is always the way the HOT face looks.) New:
//   whirl   it winds itself up the wrong way round, both mouths alight, and goes across him spinning, fire out of the one and frost out of the other, at the height of his head: duck. It is giddy after
//   guard   when it is the hot face he strikes at, the cold one holds a plate of ice before it: one light blow breaks on that
import { own, play, rest, begin, set, hover, slow, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const FIRE = set('janus', 'fire', 32), ICE = set('janus', 'shard', 16), hot = (e, F) => sgn(F.dx(e)) === e.face;
const way = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16;
const J = own('janus', {
  ring: 'glint', fell: 'clang', lands: 'slam', wide: 18, guard: { odds: 0.3, r: 58 }, may: hot, low: (e) => e.state === 'spent',
  each(e) { e.liveCycle = true; e.harmless = /^(wind|whirl|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    const a0 = Math.atan2(F.p.y - 28 - y, F.p.x - x), atk = F.st(e).atk;
    if (v === 'fire') for (const d of [-0.2, 0, 0.2]) { const vx = Math.cos(a0 + d) * 2.6, vy = Math.sin(a0 + d) * 2.6, k = way(vx, vy); F.shoot(e, { x, y, vx, vy, r: 5, life: 120, frames: [FIRE[k * 2], FIRE[k * 2 + 1]], dur: 5, token: true, dmg: atk }); }
    if (v === 'ice') for (const d of [-0.3, -0.1, 0.1, 0.3]) { const vx = Math.cos(a0 + d) * 3.4, vy = Math.sin(a0 + d) * 3.4; F.shoot(e, { x, y, vx, vy, r: 3, life: 110, frames: [ICE[way(vx, vy)]], dur: 99, parry: true, token: true, dmg: Math.ceil(atk * 0.7) }); }
  },
  breathf(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'turn'); },
  breathi(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'turn'); },
  turn(e, F) { slow(e, F); if (F.done(e)) { e.about = 1; rest(e, F, F.irnd(50, 90)); } },
  // it comes down to the height of his head while it winds, and stays off to the side it is on
  wind(e, F) { const p = F.p, s = sgn(e.x - p.x), f = F.floorAt(p.x, p.y - 4, p.y + 60) ?? p.y; F.fly(e, p.x + s * 92, f - 38, 0.12, 2); if (F.done(e)) { play(e, F, 'whirl'); e.dir = -s; e.fy0 = f - 38; e.vx = 0; e.x0 = e.x; F.sfx('swingHeavy'); F.trail(e, 30); } },
  whirl(e, F) {
    e.vx = e.dir * Math.min(3, 0.6 + e.tm * 0.14); e.vy = F.clamp((e.fy0 - e.y) * 0.2, -1.4, 1.4); const x = e.x; F.move(e); if (e.tm % 24 === 0) { e.hd = false; F.sfx('swing'); }
    if (Math.abs(e.x - e.x0) > 190 || e.tm > 90 || (e.tm > 6 && Math.abs(e.x - x) < 0.3)) play(e, F, 'spent');
  },
  spent(e, F) { const f = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y; e.vx *= 0.92; e.vy = F.clamp((f - 12 - e.y) * 0.05, -0.6, 1.2); F.move(e); if (e.tm > 66) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    hover(e, F, 120, 14, 0.04, 1, false); const d = Math.abs(F.dx(e)); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d < 150 && begin(e, F, 'wind', 'melee', 260, F.irnd(420, 640))) return;
    if (d < 210) begin(e, F, hot(e, F) ? 'breathf' : 'breathi', 'ranged', 160);
  },
}, { turns: false });
const think = J.think;   // it looks both ways at once: nothing turns it but its own turning
J.think = (e, F) => { const f = e.face; think(e, F); e.face = e.about ? -f : f; e.about = 0; };
export default J;
