// The Gallows Ibis, remade (painted by tools/art/foes/redo/portent5/gallowibis.mjs). As it did, it comes stalking up, and that long bill comes down at the end of that long neck. New:
//   noose   it takes the red cord from about its neck and turns it over its head, round and round; and the noose goes out at the height of a man's collar. Duck. Whoever it takes is plucked a step
//           nearer. Then it has the cord to draw in again, a pull at a time, and does nothing else till it has it
//   guard   it folds its wings about it, draws up one leg and lets its head fall: something hanged. One light blow only makes it swing
import { wader, play, rest, set } from './_waders.js';
const NOOSE = set('gallowibis', 'noose', 3), SHUT = set('gallowibis', 'shut', 1), CORD = set('gallowibis', 'strand', 2), OUT = 64;
// where the end of its bill is, by the clip and the key of it
const BILL = { noose: [[53, 49], [52, 44]], haul: [[37, 34], [34, 40], [37, 34], [34, 40], [37, 34], [34, 40]] };
const bill = (e, F) => { const b = BILL[e.anim]; if (!b) return [44, 40]; const i = F.frame(e) - (e.anim === 'noose' ? 7 : 0); return b[Math.max(0, Math.min(b.length - 1, i))]; };
function cord(ctx, s, sx, sy, F) {
  const e = s.from; if (e.dead || e.dying) return; const b = bill(e, F), ax = sx + e.x + e.face * b[0] - s.x, ay = sy + e.y - b[1] - s.y, bx = sx - e.face * 7, n = Math.max(1, Math.round(Math.hypot(bx - ax, sy - ay) / 3)), sag = s.back ? 5 : 1;
  for (let i = 0; i <= n; i++) { const t = i / n; F.drawFrame(ctx, s, CORD[i & 1], Math.round(ax + (bx - ax) * t), Math.round(ay + (sy - ay) * t + Math.sin(t * Math.PI) * sag), false, null); }
  F.drawFrame(ctx, s, s.back ? SHUT[0] : NOOSE[(s.t >> 2) % 3], sx, sy, e.face < 0, null);
}
function out(s, F) { if (s.from.dead || s.from.dying || s.from.state !== 'noose' && s.from.state !== 'dazed') s.dead = true; else if (Math.abs(s.x - s.x0) > OUT) { s.spent = 1; s.dead = true; } void F; }
function back(s, F) { const e = s.from; if (e.dead || e.dying || e.state !== 'noose' && e.state !== 'dazed') { s.dead = true; return; } const b = bill(e, F), d = e.x + e.face * b[0] - s.x, pull = F.frame(e) & 1 || e.anim === 'noose' ? 1.9 : 0.7; s.vx = Math.sign(d) * pull; s.vy = (e.y - b[1] + 3 - s.y) * 0.1; if (Math.abs(d) < 8 || d * e.face > 0) s.dead = true; }
// at the end of its throw, on a neck or cut at, it draws shut, and is hauled home
function ends(s, F) {
  const e = s.from; e.cord = null; if (e.dead || e.dying || e.state !== 'noose' && e.state !== 'dazed') return;
  if (!s.spent && /hurt|flinch/.test(F.p.state || '')) { F.p.vx = -e.face * 1.3; F.sfx('swing'); }
  e.cord = F.shoot(e, { x: s.x, y: s.y, vx: 0, vy: 0, r: -99, dmg: 0, ghost: true, pierce: true, back: 1, life: 200, draw: cord, think: back, onEnd: (q) => { if (e.cord === q) e.cord = null; } });
}
export default wader('gallowibis', { peck: 74, gap: 50, lag: [74, 108], move: 'noose', from: 74, to: 124, kind: 'ranged', lap: [430, 640] }, {
  wide: 15,
  ev(e, F, v, x) { e.cord = F.shoot(e, { x, y: e.y - 44, x0: x, vx: e.face * 3.4, vy: 0, r: 5, life: 60, parry: true, token: true, draw: cord, think: out, onEnd: ends }); },
  noose(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'haul', 'dazed'); } },
  dazed(e, F) { if (e.anim === 'don') { if (F.done(e)) rest(e, F, F.irnd(44, 80)); } else if ((e.tm > 40 && !e.cord) || e.tm > 200) { e.cord = null; play(e, F, 'don', 'dazed'); } },
});
