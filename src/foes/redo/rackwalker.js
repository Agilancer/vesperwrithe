// The Rackwalker, remade (painted by tools/art/foes/redo/wake4/rackwalker.mjs): master of the rack, his head in a cage, two flesher's hooks on chain for hands, and he walks on them. As he did, he takes one of them up and back and brings the whole of his length after it. New:
//   rack    he looses both irons: one falls before the man, one behind him (their places are marked), and the far one is hauled along the floor till it rings on the near. Leap it as it comes, or be in close. Then he has all that chain to wind in, and nothing on his wrists
//   guard   down on one knee under the two blades crossed: one light blow rings on them
import { hand, set } from './_hands.js';
import { links } from './_links.js';
const IRON = set('rackwalker', 'iron', 2), OPEN = 46, FLY = 16, HAUL = 32, V = 2.9, CHIP = ['#56668a', '#8094b2', '#b6c8dc'];
const at = (e, F, far) => { const i = F.frame(e), q = e.state === 'rack' ? [0, 0, [52, 74], [50, 70], [42, 66], [18, 66], [16, 66]][i] || [40, 66] : [[26, 52], [34, 54], [26, 52], [18, 54]][i] || [26, 52]; return [e.x + e.face * (q[0] + (far ? 4 : 0)), e.y - q[1]]; };
function draw(ctx, s, sx, sy, F) {
  const e = s.from, [hx, hy] = at(e, F, s.far), ax = hx - s.x + sx, ay = hy - s.y + sy, bx = sx - e.face * 5, by = sy - 34, sag = s.t > HAUL && s.t < s.end ? 1 : 9, P = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; P.push([ax + (bx - ax) * t, Math.min(sy + 6, ay + (by - ay) * t + sag * 4 * t * (1 - t))]); } links(ctx, P, false);
  F.drawFrame(ctx, s, IRON[s.far && s.t > HAUL && s.t < s.end ? (s.t >> 1) & 1 : 0], sx, sy, e.face < 0, null);
}
function go(s, F) {
  const e = s.from; if (!e || e.dead || e.dying || (e.state !== 'rack' && e.state !== 'spent')) { s.dead = true; return; }
  if (s.t === FLY - 3) s.r = 7; else if (s.t === FLY + 3) s.r = -99;   // over a man's head it touches nobody; where it falls, it does
  if (s.t === FLY) { s.vx = s.vy = s.g = 0; s.x = s.tx; s.y = s.fy; F.sfx('clang'); F.shake(1); F.spawnFx('dust', s.x, s.fy + 9); }
  else if (s.t > FLY && s.t < HAUL) s.y = s.fy;
  if (s.t === HAUL && s.far) { s.r = 10; F.sfx('chainrun'); }
  if (s.far && s.t >= HAUL && s.t < s.end) { s.x -= e.face * V; if (s.t % 4 === 0) F.spawnFx('dust', s.x, s.fy + 8); }
  if (s.t === s.end) { s.r = -99; if (s.far) { F.sfx('clang'); F.shake(3); F.debris(s.x, s.y, 6, CHIP); } }
  if (s.t > s.end + 6 && e.state === 'spent') { const d = e.x + e.face * 30 - s.x; s.x += d / Math.max(1, 78 - e.tm); if (e.tm > 76) s.dead = true; }
}
export default hand('rackwalker', { peck: 104, gap: 58, lag: [44, 72], move: 'rack', kind: 'ranged', from: 66, to: 176, lap: [360, 540], road: 90, tired: 80 }, {
  ring: 'clang', lands: 'thud', tick(e, F) { if (e.state === 'rack' && F.frame(e) > 1) e.harmless = true; },   // his arms are empty
  rack(e, F) { const i = F.frame(e); if (i < 1) { F.face(e); e.mk = 0; } else if (!e.mk) { e.mk = e.x + e.face * F.clamp(Math.abs(F.dx(e)), 78, 176); for (const s of [-1, 1]) F.rune(e.mk + s * OPEN, F.floorAt(e.mk + s * OPEN, e.y - 20, e.y + 40) ?? e.y, 26 + FLY, { w: 20 }); } if (F.done(e)) { F.releaseToken(e); F.anim(e, 'spent', true); e.state = 'spent'; e.fi = -1; e.tm = 0; } },
  ev(e, F, v, x, y) { for (const s of [-1, 1]) { const tx = e.mk + s * OPEN, fy = (F.floorAt(tx, e.y - 20, e.y + 40) ?? e.y) - 9, g = 0.22; F.shoot(e, { x, y, vx: (tx - x) / FLY, vy: (fy - y) / FLY - 0.5 * g * FLY, g, r: -99, frames: IRON, life: 260, ghost: true, pierce: true, own: 1, far: s === e.face, tx, fy, end: HAUL + Math.round((2 * OPEN - 8) / V), think: go, draw }); } },
}, { turns: { near: ['low', 'twice'] } });
