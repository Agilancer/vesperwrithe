// The Briar Hart, remade (painted by tools/art/foes/redo/portent4/briarhart.mjs). As it did, it comes up at a walk, puts its crown down and hooks. New:
//   rake    it paws, and drags its antlers back through the ground; and what it sowed there comes up: three clumps of briar, one behind another, each cracking the floor a moment before. Jump them as they
//           come, or be out of the row. It has given them all it had, and stands with its nose in the grass
//   guard   the whole crown of it down before it like a hedge, and every leaf on end: one light blow is caught in it
import { wader, set } from './_waders.js';
const B = set('briarhart', 'briar', 6), WAIT = 16, UP = 20;
// a clump: the floor cracks, it is up, and it draws in again. It hurts only while it is up
function grow(s, F) {
  const e = s.from; if (e.dead || e.dying) { if (s.t < s.w + WAIT + UP) s.t = s.w + WAIT + UP; } const t = s.t - s.w; if (t < 0) return; if (t === 1) F.debris(s.x, s.y + 8, 3, ['#4a3526', '#6b4c33', '#2e7a45']);
  s.frames = [B[t < WAIT ? (t < WAIT - 3 ? 0 : 1) : t < WAIT + UP ? (t < WAIT + 5 ? 2 : 3) : t < WAIT + UP + 5 ? 4 : 5]]; const r = t >= WAIT && t < WAIT + UP ? 10 : -99; if (r > 0 && s.r < 0) F.sfx('stab'); s.r = r; if (t > WAIT + UP + 10) s.dead = true;
}
export default wader('briarhart', { peck: 62, gap: 44, lag: [55, 88], move: 'rake', from: 54, to: 132, kind: 'ranged', lap: [400, 600] }, {
  wide: 22, fell: 'groan', lands: 'slam', ring: 'knock',
  ev(e, F) { for (let i = 0; i < 3; i++) { const x = e.x + e.face * (44 + i * 34), y = F.floorAt(x, e.y - 20, e.y + 20); if (y === null || F.solid(x, y - 8)) break; F.shoot(e, { x, y: y - 11, vx: 0, vy: 0, r: -99, w: i * 11, life: 160, ghost: true, pierce: true, frames: [B[0]], flip: i === 1, think: grow }); } },
});
