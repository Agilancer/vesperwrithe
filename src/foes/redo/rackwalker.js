// The Rackwalker, remade (painted by tools/art/foes/redo/wake4/rackwalker.mjs): master of the rack, his head in a cage, two flesher's hooks on chain for hands, and he walks on them. As he did, he takes one of them up and back and brings the whole of his length after it. New:
//   rack    he looses both irons: one falls before the man, one goes over his head and falls behind him (their places are marked), and the far one is hauled home along the floor, on its side, till it rings on the near. Leap it as it comes, or be in close. Then he has all that chain to wind in, and nothing on his wrists
//   guard   down on one knee under the two blades crossed: one light blow rings on them
import { hand, set } from './_hands.js';
import { links } from './_links.js';
const IRON = set('rackwalker', 'iron', 9), OPEN = 46, FLY = 20, HAUL = 36, V = 2.9, OVER = 92, CHIP = ['#56668a', '#8094b2', '#b6c8dc'], LEAN = [-58, -34, -10, 14, 38, 62];
// where each picture of an iron has its handle, and where his wrists are (near, far), key by key: the painter's own HOLDS and WRISTS
const HOLD = [[-6, -41], [-28, 7], [-28, 6], [-19, 18], [-25, 8], [-26, -3], [-23, -13], [-15, -21], [-5, -26]];
const WRIST = { rack: [[[23, 46], [39, 60]], [[-14, 96], [5, 102]], [[45, 64], [55, 68]], [[37, 65], [48, 69]], [[21, 57], [33, 59]], [[-17, 54], [1, 56]], [[-21, 54], [-3, 55]]], spent: [[[18, 45], [31, 53]], [[29, 48], [26, 48]], [[18, 52], [31, 44]], [[7, 49], [36, 49]], [[18, 45], [31, 53]], [[29, 48], [26, 48]], [[18, 52], [31, 44]], [[41, 45], [60, 47]], [[24, 50], [47, 48]]] };
function draw(ctx, s, sx, sy, F) {
  const e = s.from, T = WRIST[e.state] || WRIST.spent, q = (T[F.frame(e)] || T[T.length - 1])[s.far ? 1 : 0], h = HOLD[s.pic], ax = e.x + e.face * q[0] - s.x + sx, ay = e.y - q[1] - s.y + sy, bx = sx + e.face * h[0], by = sy + h[1], d = Math.hypot(bx - ax, by - ay), sag = s.t > HAUL && s.t < s.end ? 0 : Math.min(12, d * 0.1), P = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; P.push([ax + (bx - ax) * t, Math.min(sy + 6, ay + (by - ay) * t + sag * 4 * t * (1 - t))]); } links(ctx, P, false);
  F.drawFrame(ctx, s, IRON[s.pic], sx, sy, e.face < 0, null);
}
function go(s, F) {
  const e = s.from; if (!e || e.dead || e.dying || (e.state !== 'rack' && e.state !== 'spent')) { s.dead = true; return; }
  if (s.t < FLY) { const a = Math.atan2(s.vy, s.vx * e.face) * 57.3; let b = 0; for (let i = 1; i < 6; i++) if (Math.abs(LEAN[i] - a) < Math.abs(LEAN[b] - a)) b = i; s.pic = 3 + b; }
  if (s.t === FLY - 3) s.r = 7; else if (s.t === FLY + 3) s.r = -99;   // over a man's head it touches nobody; where it falls, it does
  if (s.t === FLY) { s.vx = s.vy = s.g = 0; s.x = s.tx; s.y = s.fy; s.pic = 0; F.sfx('clang'); F.shake(1); F.spawnFx('dust', s.x, s.fy + 9); }
  else if (s.t > FLY && s.t < HAUL) s.y = s.fy;
  if (s.t === HAUL && s.far) { s.r = 10; F.sfx('chainrun'); }
  if (s.far && s.t >= HAUL && s.t < s.end) { s.x -= e.face * V; s.pic = 1 + ((s.t >> 2) & 1); if (s.t % 4 === 0) F.spawnFx('dust', s.x, s.fy + 8); }
  if (s.t === s.end) { s.r = -99; if (s.far) { F.sfx('clang'); F.shake(3); F.debris(s.x, s.y, 6, CHIP); } }
  if (s.t > s.end + 6 && e.state === 'spent') { s.pic = 1 + ((e.tm >> 3) & 1); s.x += (e.x + e.face * (s.far ? 66 : 38) - s.x) / Math.max(1, 62 - e.tm); if (F.frame(e) > 6) s.dead = true; }
}
export default hand('rackwalker', { peck: 104, gap: 58, lag: [44, 72], move: 'rack', kind: 'ranged', from: 66, to: 176, lap: [360, 540], road: 90, tired: 80 }, {
  ring: 'clang', lands: 'thud', tick(e, F) { if (e.state === 'rack' && F.frame(e) > 1) e.harmless = true; },   // his arms are empty
  rack(e, F) { const i = F.frame(e); if (i < 1) { F.face(e); e.mk = 0; } else if (!e.mk) { e.mk = e.x + e.face * F.clamp(Math.abs(F.dx(e)), 78, 176); for (const s of [-1, 1]) F.rune(e.mk + s * OPEN, F.floorAt(e.mk + s * OPEN, e.y - 20, e.y + 40) ?? e.y, 26 + FLY, { w: 20 }); } if (F.done(e)) { F.releaseToken(e); F.anim(e, 'spent', true); e.state = 'spent'; e.fi = -1; e.tm = 0; } },
  // both go up in a bow; the far one's is high enough to be over a man's head where he stands
  ev(e, F, v, x, y) { for (const s of [-1, 1]) { const tx = e.mk + s * OPEN, fy = (F.floorAt(tx, e.y - 20, e.y + 40) ?? e.y) - 9, far = s === e.face, f = F.clamp((e.mk - x) / (tx - x), 0.2, 0.8), A = far ? Math.max(30, (OVER - (e.y - y) * (1 - f) - 9 * f) / (4 * f * (1 - f))) : 22, g = 8 * A / (FLY * FLY); F.shoot(e, { x, y, vx: (tx - x) / FLY, vy: (fy - y) / FLY - 0.5 * g * FLY, g, r: -99, pic: 5, frames: IRON, life: 260, ghost: true, pierce: true, own: 1, far, tx, fy, end: HAUL + Math.round((2 * OPEN - 26) / V), think: go, draw }); } },
}, { turns: { near: ['low', 'twice'] } });
