// What moves in the Gallowswood's air (src/woods.js), each stretch its own:
//   1 the road     grass seed on the wind, a few leaves, a firefly or two, moths about the lamps
//   2 the oakwood  leaves coming down: they swing, settle on the ground and lie there, or land on the river and go with it
//   3 the river    fireflies over the banks, each in the water too; rings on the surface, and now and then a fish
//   4 Gallows Hill leaves, moths, crows in the hanging tree that go up when he comes near
//   5 Sallowfen    corpse-lights that draw off from him and go out if he comes close; birch leaves; the crypt: dust, drips
//   6 the burning  ash coming down, embers going up, and both kicked out of the ground where he lands
// Fires throw sparks and smoke. The wind goes east, as the smoke and the mists do. All of it is behind everyone in the room
// but two or three leaves (or embers) that pass near the eye. Master ramps only (assets/art.json); a speck is a shape,
// never one pixel; what fades goes down its ramp. What falls or is kicked is kept in one small pool, stepped by the
// simulation clock; the rest is read straight off the clock. Nothing here is felt by the fight, and nothing is drawn when
// the system asks for less motion.
import { G } from './state.js';
import { T, TILE } from './rooms.js';
import { tile, floorAt } from './world.js';
import { ART } from './assets.js';

const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, abs, max, min, floor, round, PI, hypot, sign } = Math, TAU = PI * 2, clamp = (v, a, b) => max(a, min(b, v));
const FLAME = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'], CREAM = ['#7d6b4d', '#aa9670', '#d1c19b', '#f1e7c9'], MOON = ['#8f93a8', '#c9cbc4', '#ecebd2'];
const ICE = ['#5296b4', '#8cc4d2', '#cceeee'], ASH = ['#2a2630', '#423c46', '#5e5660', '#7e7680', '#a8a0a4'], WATER = ['#234474', '#3d6cc0', '#74a8e8'], GOLD = ['#4c4a24', '#908642', '#b8aa5c', '#fff3a8'];
// a leaf's lit side and its dark one, by stretch
const LEAF = { 1: [['#62984a', '#1f523a'], ['#b8aa5c', '#6c6630']], 2: [['#dcb67c', '#986c46'], ['#b8aa5c', '#6c6630'], ['#ba8e5c', '#765036'], ['#62984a', '#1f523a']], 3: [['#7c8a3a', '#425424'], ['#62984a', '#1f523a']], 4: [['#ba8e5c', '#765036'], ['#986c46', '#56382a'], ['#7c8a3a', '#425424']], 5: [['#b8aa5c', '#6c6630'], ['#908642', '#4c4a24']] };
// how many of each are kept in the air over one view
const AIR = { 1: { seed: 10, leaf: 5 }, 2: { leaf: 17 }, 3: { leaf: 6, seed: 5 }, 4: { leaf: 9 }, 5: { leaf: 10 }, 6: { ash: 18, ember: 22 }, c: { mote: 14 } };
const FLIES = { 1: 8, 2: 9, 3: 3, 4: 12 };   // a firefly every so many columns
const EDGE = 40, KICKED = 18, LEAFY = /^(crown|cn|hazel|oak|alder|willow|pollard|thorn|birch)/;

let s = 0x2f6e2b1; const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }, ri = (a, b) => a + rnd() * (b - a), pick = (L) => L[floor(rnd() * L.length)];
const frac = (v) => v - floor(v), hash = (a, b) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const air = { room: null, t: 0, P: [], flies: [], wisps: [], drips: [], crows: [], fires: [], trees: [], ground: true, vy: 0 };
export const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const waterAt = (x, y) => G.room.liquids?.find((l) => l.kind !== 'lava' && x >= l.x0 * TILE && x < (l.x1 + 1) * TILE && y >= l.y0 * TILE && y < (l.y1 + 1) * TILE);
const groundOf = (r, tx) => { const l = r.liquids?.find((q) => tx >= q.x0 && tx <= q.x1); return (l ? l.y0 : r.surf?.[tx] ?? r.h - 3) * TILE; };

// ---------------------------------------------------------------- the pool: what falls, rises, or is kicked up
function speck(k, x, y, o) { return { k, x, y, vx: 0, vy: 0, t: 0, life: 9999, ph: rnd() * TAU, w: ri(0.035, 0.055), i: floor(rnd() * 64), ...o }; }
function born(k, cx, cy, anywhere) {
  const x = cx + ri(-EDGE, G.ww + EDGE), st = G.room.st;
  if (k === 'ember') { const y = groundOf(G.room, clamp(floor(x / TILE), 0, G.room.w - 1)) - 2, p = speck(k, x, y, { vy: -ri(0.28, 0.62), life: ri(170, 330) }); if (anywhere) { p.t = rnd() * p.life; p.y += p.vy * p.t; } return p; }
  if (k === 'mote') return speck(k, x, cy + rnd() * G.wh, { vx: 0.08, vy: 0.03, life: ri(260, 420), t: anywhere ? ri(0, 200) : 0 });
  if (k === 'leaf' && !air.trees.length && G.tick - air.asked > 40) findTrees(G.room);
  if (k === 'leaf' && st !== 2) {   // (out of the oakwood a leaf comes off a tree that is there, never out of the bare sky)
    const near = air.trees.filter((f) => f.x1 > cx - EDGE && f.x0 < cx + G.ww + EDGE); if (!near.length) return null; const f = pick(near), y = ri(f.y0, f.y1) + (anywhere ? rnd() * 120 : 0);
    return y < cy - 80 || y > cy + G.wh ? null : speck(k, ri(f.x0, f.x1), y, { vx: 0.16, vy: ri(0.3, 0.44), spin: rnd() < 0.3, c: pick(LEAF[st] || LEAF[2]) }); }
  const y = anywhere ? cy + rnd() * G.wh * 0.9 : k === 'leaf' ? cy + ri(-10, G.wh * 0.36) : cy - ri(6, 30);
  if (k === 'seed') return speck(k, anywhere ? x : rnd() < 0.6 ? cx - ri(6, EDGE) : x, anywhere || rnd() < 0.4 ? y : cy + rnd() * G.wh * 0.7, { vx: ri(0.24, 0.42), vy: ri(0.03, 0.09) });
  if (k === 'ash') return speck(k, x, y, { vx: 0.12, vy: ri(0.2, 0.36) });
  return speck(k, x, y, { vx: 0.16, vy: ri(0.3, 0.44), spin: rnd() < 0.3, c: pick(LEAF[st] || LEAF[2]) });
}
function step(p) {
  p.t++;
  if (p.rest) return;
  if (p.k === 'leaf') for (const f of air.fires) if (f.big && abs(p.x - f.x) < 26 && abs(p.y - f.y + 12) < 40) { p.life = min(p.life, p.t + 8); return; }   // (what comes over the fire is gone up it)
  if (p.float) { p.x += 0.32; p.y = p.float.y0 * TILE; if (p.x > (p.float.x1 + 1) * TILE - 3) p.t = p.life; return; }
  p.ph += p.spin ? p.w * 2.6 : p.w;
  let vx = p.vx, vy = p.vy;
  if (p.k === 'leaf') { vx += cos(p.ph) * (p.spin ? 0.3 : 0.95); vy *= p.spin ? 1.5 : 1.55 * cos(p.ph) ** 2 - 0.12 + 0.34; }   // it slides down each swing and hangs at the end of it
  else if (p.k === 'seed') { vx += sin(p.ph * 0.6) * 0.14; vy += sin(p.ph) * 0.16; }
  else if (p.k === 'ember') vx += sin(p.ph * 1.7) * 0.34 + 0.16;
  else vx += sin(p.ph) * 0.2;
  if (p.kx || p.ky) { vx += p.kx; vy += p.ky; p.kx *= 0.9; p.ky = abs(p.ky) < 0.05 ? 0 : p.ky * 0.9; }   // (thrown up: the throw dies away and it falls as it would)
  const nx = p.x + vx, ny = p.y + vy;
  if (vy > 0 && p.k !== 'mote') {
    const l = waterAt(nx, ny); if (l) { if (p.k === 'leaf') { p.float = l; p.t = 0; p.life = 420; } else p.t = p.life; return; }
    const f = floorAt(nx, p.y - 1, ny + 1, G.room.st !== 4);   // (on Gallows Hill it falls past the hanging tree's limbs)
    if (f !== null) { if (p.k === 'seed') { p.t = p.life; return; } p.x = nx; p.y = f; p.rest = true; p.t = 0; p.life = p.k === 'leaf' ? 260 : 90; return; }
  }
  if (tile(nx, ny) === T.SOLID) { if (p.k === 'ember' || p.k === 'mote') p.t = p.life; else p.x -= vx; return; }
  p.x = nx; p.y = ny;
}
// he comes down on it, or runs through it: what lies there is thrown up behind him
function kick(n, x, y, dir, pow) {
  const st = G.room.st; if (!st || waterAt(x, y + 2)) return; let have = 0; for (const p of air.P) if (p.kicked) have++;
  for (let i = 0; i < n && have < KICKED; i++, have++) {
    const k = st === 6 ? (i % 3 ? 'ash' : 'ember') : 'leaf', p = speck(k, x + ri(-9, 9), y - ri(2, 5), { vx: 0.1, vy: k === 'ember' ? -0.3 : ri(0.26, 0.4), life: k === 'ember' ? ri(50, 90) : 9999, spin: rnd() < 0.5, c: pick(LEAF[st] || LEAF[2]) });
    p.kicked = true; p.kx = dir * ri(0.1, 0.7) + ri(-1, 1) * pow; p.ky = -ri(1.1, 2.3) * pow; air.P.push(p); }
}

// ---------------------------------------------------------------- a room come into: where its lights, drips and birds are
function enter(r, cx, cy) {
  air.room = r; air.t = G.tick; air.P = []; air.flies = []; air.wisps = []; air.drips = []; air.crows = []; air.ground = true;
  const cave = r.theme === 'woodsc', set = AIR[cave ? 'c' : r.st] || {};
  findTrees(r);
  for (const k in set) for (let i = 0; i < set[k]; i++) { const p = born(k, cx, cy, true); if (p && tile(p.x, p.y) !== T.SOLID && !waterAt(p.x, p.y)) air.P.push(p); }
  air.fires = (r.feats || []).filter((f) => f.flame).map((f) => ({ x: f.x + f.flame[0][0], y: f.y + f.flame[0][1], big: /firering|burnhut/.test(f.k) }));
  if (cave) { for (let tx = 2, n = 0; tx < r.w - 2 && n < 14; tx += 3 + floor(hash(tx, 3) * 5)) for (let ty = 1; ty < r.h - 6; ty++) if (r.at(tx, ty) === T.SOLID && r.at(tx, ty + 1) === T.AIR && r.at(tx, ty + 5) === T.AIR) { const y = (ty + 1) * TILE, f = floorAt(tx * TILE + 8, y + 40, r.h * TILE); if (f !== null) { air.drips.push({ x: tx * TILE + 8, y, f, i: n++ }); } break; } return; }
  const every = FLIES[r.st]; if (every) for (let tx = 3, i = 0; tx < r.w - 3; tx += every - 1 + floor(hash(tx, 5) * 3), i++) { const y = groundOf(r, tx) - 34 - hash(i, 9) * (r.st === 3 ? 58 : 48); if (r.at(tx, floor(y / TILE)) !== T.SOLID && !air.fires.some((f) => abs(f.x - tx * TILE) < 64 && abs(f.y - y) < 70)) air.flies.push({ x: tx * TILE + 8, y, i }); }
  if (r.st === 5 || r.id === 'woods_7') for (let tx = r.id === 'woods_7' ? 6 : 12, i = 0; tx < r.w - 4; tx += 21 + floor(hash(i, 4) * 6), i++) air.wisps.push({ x: tx * TILE + 8, y: groundOf(r, tx) - 34 - hash(i, 2) * 16, i, off: 0, on: 1 });
  for (const f of r.feats || []) if (f.k === 'hangTree') for (const [c, row] of [[13, 13], [15, 13], [18, 13], [22, 10], [24, 10]]) air.crows.push({ x: c * TILE + 4 + (c % 3) * 3, y: row * TILE, t: -1, wait: 0, d: c % 2 ? 1 : -1 });
}

// ---------------------------------------------------------------- the pictures, each a few rectangles
const BIG = { flat: [[-1, -1, 3, 1, 0], [-3, 0, 6, 1, 0], [-2, 1, 4, 1, 1], [3, -1, 1, 1, 1], [-4, 1, 1, 1, 1]], right: [[-3, -2, 2, 1, 0], [-2, -1, 4, 1, 0], [-1, 0, 4, 1, 1], [2, 1, 1, 1, 1], [3, 2, 1, 1, 1]], left: [[2, -2, 2, 1, 0], [-1, -1, 4, 1, 0], [-2, 0, 4, 1, 1], [-2, 1, 1, 1, 1], [-3, 2, 1, 1, 1]], edge: [[0, -3, 1, 6, 1], [1, -2, 1, 3, 0], [-1, 2, 1, 2, 1]] };
const POSE = { flat: [[-2, 0, 5, 1, 0], [-1, 1, 3, 1, 1]], right: [[-2, -1, 3, 1, 0], [0, 0, 3, 1, 0], [1, 1, 2, 1, 1]], left: [[0, -1, 3, 1, 0], [-2, 0, 3, 1, 0], [-2, 1, 2, 1, 1]], edge: [[0, -2, 1, 4, 1], [1, -1, 1, 2, 0]] };
export { POSE, FLAME, CREAM, MOON, ASH };
export const poseOf = (p) => { if (p.rest || p.float) return 'flat'; if (p.spin) return ['flat', 'right', 'edge', 'left'][floor(p.ph / (PI / 2)) & 3]; return abs(cos(p.ph)) > 0.55 ? 'flat' : sin(p.ph) > 0 ? 'left' : 'right'; };
function drawSpeck(g, p, cx, cy) {
  const x = round(p.x - cx), y = round(p.y - cy); if (x < -8 || y < -8 || x > G.ww + 8 || y > G.wh + 8) return;
  const left = p.life - p.t, a = p.k === 'ember' ? 1 : min(1, p.kicked ? 1 : p.rest || p.float ? 1 : p.t / 14, left / 40); if (a <= 0) return; g.globalAlpha = a;
  if (p.k === 'leaf') { const dy = p.rest ? -2 : p.float ? -1 : 0; for (const [X, Y, w, h, c] of (p.i % 3 ? BIG : POSE)[poseOf(p)]) box(g, p.c[c], x + X, y + Y + dy, w, h); }
  else if (p.k === 'seed') { box(g, MOON[1], x - 1, y, 3, 1); box(g, MOON[2], x, y - 1, 1, 1); box(g, MOON[0], x, y + 1, 1, 2); }
  else if (p.k === 'ash') { const c = ASH[3 + (p.i & 1)], dy = p.rest ? -2 : 0; box(g, c, x - (p.i & 1), y + dy, 3, 1); box(g, ASH[2], x + 1 - (p.i & 1) * 2, y + 1 + dy, 2, 1); }
  else if (p.k === 'ember') { const u = p.t / p.life, h = clamp(4 - floor(u * 4.4) - (((p.t + p.i) >> 3) % 5 === 0 ? 1 : 0), 0, 3), big = p.i % 5 < 3; if (big && h > 1) halo(g, FLAME[1], x, y, 4, 0.2);
    if (big) { box(g, FLAME[h], x, y, 2, 2); if (h > 0) { box(g, FLAME[h - 1], x + (cos(p.ph) > 0 ? -1 : 1), y + 2, 2, 1); box(g, FLAME[max(0, h - 2)], x + (cos(p.ph) > 0 ? -1 : 2), y + 3, 1, 1); } } else { box(g, FLAME[h], x, y, 1, 2); box(g, FLAME[max(0, h - 1)], x - (sign(cos(p.ph)) || 1), y + 1, 1, 1); } }
  else { g.globalAlpha = 0.75 * sin(PI * clamp(p.t / p.life, 0, 1)); box(g, CREAM[2 + (p.i & 1)], x, y, 2, 1); box(g, CREAM[1], x + 1, y + 1, 2, 1); }
  g.globalAlpha = 1;
}
// clear of the ground, slopes and all (nothing that flies crosses its cut face)
const overGround = (x, y) => { const k = tile(x, y); if (k === T.SOLID) return false; const u = ((x % TILE) + TILE) % TILE, v = ((y % TILE) + TILE) % TILE; return !(k === T.UP && v > TILE - u - 3) && !(k === T.DOWN && v > u - 3); };
// a light in the air: flat discs, one in the other, so its edge is a step and not a blur (each cut once, then laid whole)
const DISC = new Map(), disc = (c, r) => { const k = c + r; let d = DISC.get(k); if (!d) { d = document.createElement('canvas'); d.width = d.height = r * 2 + 1; const q = d.getContext('2d'); q.fillStyle = c; for (let y = -r; y <= r; y++) { const h = floor(Math.sqrt((r + 0.4) ** 2 - y * y)); q.fillRect(r - h, r + y, h * 2 + 1, 1); } DISC.set(k, d); } return d; };
export const halo = (g, c, x, y, r, a) => { g.globalAlpha = a; g.drawImage(disc(c, r), x - r, y - r); g.globalAlpha = 1; };
const shine = (g, c, x, y, cx, cy, reach) => { const wx = x + cx, wy = y + cy, l = G.room.liquids?.find((q) => wx >= q.x0 * TILE && wx < (q.x1 + 1) * TILE && q.y0 * TILE - wy > 0 && q.y0 * TILE - wy < reach); if (!l) return; const s0 = l.y0 * TILE - cy, d = min((l.y1 + 1 - l.y0) * TILE - 6, (s0 - y) * 0.6 + 3), k = round(sin(G.tick * 0.09 + wx)); box(g, c, x - 1 + k, round(s0 + d), 4, 1); box(g, WATER[2], x - 2 - k, round(s0 + d) + 2, 5, 1); box(g, WATER[1], x - 1 + k, round(s0 + d) + 4, 3, 1); };   // (and the same light on the water under it)
export function firefly(g, f, t, cx, cy) {
  let x = f.x + 26 * sin(t * 0.013 + f.i) + 9 * sin(t * 0.031 + f.i * 2.3) - cx, y = f.y + 13 * sin(t * 0.019 + f.i * 3) + 3 * sin(t * 0.05 + f.i) - cy; if (!overGround(x + cx, y + cy)) return;
  if (x < -30 || x > G.ww + 30 || y < -20 || y > G.wh + 20) return;
  const p = G.player, dx = x - (p.x - cx), dy = y - (p.y - 30 - cy), d = hypot(dx, dy) || 1; if (d < 44) { x += dx / d * (44 - d) * 0.8; y += dy / d * (44 - d) * 0.8; }   // it gives him room
  const T0 = 190 + (f.i * 37) % 90, u = frac(t / T0 + hash(f.i, 1)), lv = u < 0.05 || u > 0.62 && u < 0.68 ? 1 : u < 0.1 || u > 0.55 && u < 0.63 ? 2 : u < 0.6 ? 3 : 0; if (!lv) return; x = round(x); y = round(y);
  if (lv === 1) { box(g, GOLD[1], x, y, 2, 1); box(g, GOLD[0], x, y + 1, 2, 1); return; }
  if (lv === 3) { halo(g, GOLD[2], x, y, 9, 0.1); halo(g, GOLD[2], x, y, 5, 0.22); box(g, GOLD[2], x - 2, y, 5, 1); box(g, GOLD[2], x, y - 2, 1, 5); box(g, GOLD[3], x - 1, y - 1, 3, 3); }
  else { box(g, GOLD[1], x - 1, y, 3, 1); box(g, GOLD[1], x, y - 1, 1, 3); }
  shine(g, GOLD[lv - 1], x, y, cx, cy, 72);
}
// a flame of its own, cold: its edge, its body and its heart, the tip leaning about
const WISP = ['....0....', '....0....', '...00....', '...010...', '..00100..', '..01110..', '.0012100.', '.0112210.', '.0122210.', '.0012100.', '..00100..', '...000...'];
const rowOf = (g, q, R, x, y) => { for (let i = 0; i < q.length;) { const c = q[i]; let n = 1; while (q[i + n] === c) n++; if (c !== '.') box(g, R[c], x + i, y, n, 1); i += n; } };
export function wisp(g, w, t, cx, cy) {
  const p = G.player, bx = w.x + 14 * sin(t * 0.008 + w.i * 2), by = w.y + 6 * sin(t * 0.021 + w.i), dx = bx - p.x, near = abs(dx) < 150 && abs(by - p.y) < 120;
  if (G.tick !== w.at) { w.at = G.tick; w.off += clamp((near ? (sign(dx) || 1) * (150 - abs(dx)) * 0.7 : 0) - w.off, -0.9, 0.9); w.on = clamp(w.on + (hypot(bx + w.off - p.x, by - p.y + 30) < 46 ? -0.05 : 0.012), 0, 1); }   // it leads him on, and goes out if he comes up with it
  const x = round(bx + w.off - cx), y = round(by - cy); if (w.on < 0.15 || x < -20 || x > G.ww + 20 || tile(x + cx, y + cy) === T.SOLID) return;
  if (w.on < 0.45) { box(g, ICE[0], x - 1, y, 3, 2); box(g, ICE[1], x, y - 1, 1, 2); return; }
  const f = ((t >> 3) + w.i) & 3, tip = [0, 1, 0, -1][f]; halo(g, ICE[0], x, y, 15 + (f & 1), 0.08); halo(g, ICE[0], x, y, 9, 0.14);
  WISP.forEach((q, j) => rowOf(g, q, ICE, x - 4 + tip * (j < 2 ? 2 : j < 5 ? 1 : 0), y - 8 + j)); shine(g, ICE[1], x, y, cx, cy, 90);
}
function fire(g, f, n, t, cx, cy) {
  const x0 = f.x - cx, y0 = f.y - cy; if (x0 < -60 || x0 > G.ww + 60 || y0 < -20 || y0 > G.wh + 120) return;
  if (!f.big) { if (G.room.st === 6) return; for (let i = 0; i < 2; i++) { const a = t * (0.05 + i * 0.017) + i * 2.6 + n, x = round(x0 + cos(a) * (9 + 4 * sin(t * 0.023 + i))), y = round(y0 - 2 + sin(a * 1.7) * 7);   // moths about a lamp
    if ((t >> 2) + i & 1) { box(g, CREAM[2], x - 2, y - 1, 2, 1); box(g, CREAM[2], x + 1, y - 1, 2, 1); box(g, CREAM[0], x, y, 1, 2); } else { box(g, CREAM[1], x - 1, y - 2, 1, 2); box(g, CREAM[1], x + 1, y - 2, 1, 2); box(g, CREAM[0], x, y, 1, 2); } } return; }
  // its smoke: two thin strands that turn about each other as they climb, lean off with the wind, and part into wisps at the head
  for (const [ph, thick, top] of [[2.3, 0, 84], [0, 1, 112]]) for (let j = 0; j < top; j += 2) { const u = j / top, k = j * 0.075 - t * 0.034 + ph, x = x0 + sin(k) * (1 + u * 7.5) + sin(k * 0.43 + 1) * u * 6 + u * u * 26; if (u > 0.55 && sin(j * 0.21 - t * 0.05 + ph) < (u - 0.55) * 3.2 - 0.9) continue;
    const w = thick && u > 0.1 && u < 0.85 ? 2 : 1, c = u < 0.2 ? 1 : u < 0.7 ? 2 : 1; box(g, ASH[c], round(x), round(y0 - 22 - j), w, 2); if (w > 1 && cos(k) > 0) box(g, ASH[c + 1], round(x) + 1, round(y0 - 22 - j), 1, 2); }
  for (let i = 0; i < 16; i++) { const L = 58 + (i * 29) % 56, m = floor(t / L + i * 0.37), u = frac(t / L + i * 0.37), k = hash(i, m), x = round(x0 + (k - 0.5) * 16 + sin(u * 7 + k * 9) * 6 + u * u * 26), y = round(y0 - 4 - u * (40 + k * 84)), h = clamp(4 - floor(u * 4.6), 0, 4), b = i % 3 === 0 && u < 0.5; box(g, FLAME[h], x, y, b ? 2 : 1, 2); box(g, FLAME[max(0, h - 1)], x + (i & 1 ? 1 : -1), y + 1, 1, b ? 2 : 1); }
}
// a fish, its back dark, its belly pale; its tail (t, u) flicks. Going up, level, going down
const FISH = [['.......kk', '....kkkbk', 't.kkkkbww', 'ukkkbbw..', 'uukww....', 'tt.......'], ['.........', '..kkkkk..', 'tkkkkkkbk', 'u.bbbbww.', 't..www...'], ['tt.......', 'uukkk....', 'ukkkkkk..', 't.wbbkkk.', '....wwbbk', '......wwb']];
// the river: rings where something touches it from beneath, and a fish clear of the water
function river(g, t, cx, cy) {
  for (const l of G.room.liquids || []) { if (l.look !== 'woods') continue; const x0 = l.x0 * TILE - cx, w = (l.x1 - l.x0 + 1) * TILE, y = l.y0 * TILE - cy; if (x0 > G.ww || x0 + w < 0 || y > G.wh + 20 || w < 48) continue;
    for (let i = 0; i < min(5, floor(w / 90)); i++) { const L = 230 + i * 31, m = floor(t / L + i * 0.41), a = frac(t / L + i * 0.41) * L; if (a > 54) continue; const x = round(x0 + 24 + hash(i + l.x0, m) * (w - 48)), r = 2 + round(a * 0.24), n = max(2, 5 - (a >> 4)), c = a < 18 ? MOON[1] : a < 36 ? WATER[2] : WATER[1]; box(g, c, x - r - n, y, n, 1); box(g, c, x + r, y, n, 1); if (a > 14) { const q = round((a - 14) * 0.2); box(g, WATER[1], x - q - 2, y + 1, 2, 1); box(g, WATER[1], x + q, y + 1, 2, 1); } }
    if (l.wade || w < 160) continue;
    const L = 960, m = floor(t / L + 0.3), a = floor(frac(t / L + 0.3) * L); if (a > 74) continue; const d = hash(m, l.x0) < 0.5 ? 1 : -1, bx = round(x0 + 50 + hash(m, 7) * (w - 100)), up = 44;
    if (a <= up) { const u = a / up, x = round(bx + d * u * 30), h = round(18 * 4 * u * (1 - u)); if (h > 1) { const q = u < 0.36 ? -1 : u > 0.64 ? 1 : 0; const P = FISH[q + 1], tail = (a >> 2) & 1; for (let j = 0; j < P.length; j++) for (let i = 0; i < 9; i++) { const c = P[j][i]; if (c === '.' || c === 't' && tail || c === 'u' && !tail) continue; box(g, c === 'w' ? MOON[1] : c === 'b' ? WATER[2] : WATER[0], d > 0 ? x - 4 + i : x + 4 - i, y - h - 2 + j, 1, 1); } } }
    for (const [from, at] of [[0, bx], [up, bx + d * 30]]) { const v = a - from; if (v < 0 || v > 24) continue; for (let j = 0; j < 5; j++) { const X = round(at + (j - 2) * v * 0.32), Y = round(y - (1.5 + (j % 2) * 0.5 + (j === 2 ? 0.5 : 0)) * v + 0.085 * v * v); if (Y < y) box(g, v < 9 ? MOON[1] : WATER[2], X, Y, 1, 2); } } }
}
function drip(g, d, t, cx, cy) {
  const x = d.x - cx; if (x < -8 || x > G.ww + 8) return; const L = 210 + (d.i * 53) % 170, a = floor(frac(t / L + hash(d.i, 6)) * L), H = d.f - d.y, fall = floor(Math.sqrt(H / 0.09));
  if (a < 46) { box(g, WATER[1], x, d.y - cy, 1, 1 + (a >> 4)); box(g, WATER[2], x, d.y - cy + 1 + (a >> 4), 1, 1); return; }
  const b = a - 46; if (b < fall) { box(g, WATER[1], x, round(d.y - cy + 0.09 * b * b) - 2, 1, 2); box(g, WATER[2], x, round(d.y - cy + 0.09 * b * b), 1, 2); return; }
  const v = b - fall; if (v > 14) return; for (const e of [-1, 1]) box(g, v < 7 ? WATER[2] : WATER[1], x + round(e * (1 + v * 0.45)), round(d.f - cy - 2 - 1.1 * v + 0.09 * v * v), 1, 2); if (v < 5) box(g, MOON[1], x - 2, d.f - cy - 1, 5, 1);
}
// the crows, in the dark they are painted in (k), their moonlit edge (m) and a pale eye
const CROW = { sit: ['.....kk..', '....kmmkk', '...kkmk..', '..kkkk...', '.kkkkm...', 'kkkkm....', 'kk.k.....'], up: ['..k....k..', '..kk..kk..', '...kkkm...', '.kkkkkmkk.', 'kk.kkk....'], mid: ['..........', '..........', 'kkkkkmmkkk', '.kkkkkmkk.', 'kk.kkk....'], down: ['..........', '..........', '...kkkmkk.', 'kkkkkkkm..', '..kk..kk..', '..k....k..'] };
const crowPic = (g, k, x, y, d) => { const P = CROW[k], w = P[0].length; for (let j = 0; j < P.length; j++) for (let i = 0; i < w;) { const c = P[j][i]; let n = 1; while (P[j][i + n] === c) n++; if (c !== '.') box(g, c === 'k' ? '#07050a' : '#8f93a8', d > 0 ? x - (w >> 1) + i : x + (w >> 1) - i - n, y - P.length + j, n, 1); i += n; } };
export function crow(g, c, t, cx, cy) {
  const p = G.player; if (c.t < 0 && abs(p.x - c.x) < 118 && abs(p.y - c.y) < 200 && t >= (G.graceT || 0)) { c.t = t + 2 + floor(hash(c.x, 1) * 26); c.go = c.x > p.x ? 1 : -1; }
  if (c.t < 0 || t < c.t) { if (c.x < cx - 12 || c.x > cx + G.ww + 12) return; crowPic(g, 'sit', round(c.x - cx), round(c.y - cy), c.d); return; }
  const a = t - c.t, x = round(c.x + c.go * (a * 0.5 + a * a * 0.012) - cx), y = round(c.y - a * 0.9 - a * a * 0.008 + 3 * sin(a * 0.3) - cy); if (y < -20 || a > 240 || x < -12 || x > G.ww + 12) return; crowPic(g, ['up', 'mid', 'down', 'mid'][(a >> 2) & 3], x, y, c.go);
}

// ---------------------------------------------------------------- drawn: behind everyone, and the few that pass near the eye
const here = () => { const r = G.room; return r && (r.theme === 'woods' || r.theme === 'woodsc') && !motion?.matches ? r : null; };
// the crowns a leaf may come off: read when the room is entered, and again until the trees' pictures are in
function findTrees(r) { air.asked = G.tick; air.trees = (r.feats || []).filter((f) => LEAFY.test(f.k)).flatMap((f) => { const q = ART.atlases[f.atlas]?.frames[f.k]; return q ? [{ x0: f.x - q.ox + q.w * 0.15, x1: f.x - q.ox + q.w * 0.85, y0: f.y - q.oy + q.h * 0.2, y1: f.y - q.oy + min(q.h * 0.55, 150) }] : []; }); }
// the browser blanked its canvases (src/main.js): the glows are cut again
export const dropGlows = () => DISC.clear();
export function drawWoodAir(g, cx, cy) {
  const r = here(); if (!r) { air.room = null; return; } if (air.room !== r) enter(r, cx, cy);
  const p = G.player, cave = r.theme === 'woodsc', set = AIR[cave ? 'c' : r.st] || {};
  for (let n = min(4, G.tick - air.t); n > 0; n--) for (const q of air.P) step(q);
  if (G.tick !== air.t) {
    if (!cave && p.onGround && !air.ground && air.vy > 2.4) kick(air.vy > 5 ? 8 : 5, p.x, p.y, 0, 1); else if (!cave && p.onGround && abs(p.vx) > 1.2 && G.tick % (r.st === 2 ? 11 : 17) === 0) kick(1, p.x - sign(p.vx) * 5, p.y, sign(p.vx), 0.6);
    air.ground = p.onGround; air.vy = p.onGround ? 0 : p.vy;
    air.P = air.P.filter((q) => q.t < q.life && q.x > cx - 90 && q.x < cx + G.ww + 90 && q.y > cy - 90 && q.y < cy + G.wh + 60);
    for (const k in set) { let n = 0; for (const q of air.P) if (q.k === k && !q.kicked && !q.rest && !q.float) n++; if (n < set[k] && rnd() < 0.12) { const q = born(k, cx, cy, false); if (q && tile(q.x, q.y) !== T.SOLID && !(k === 'ember' && air.P.some((o) => o.k === k && o.t < 40 && abs(o.x - q.x) < 48))) air.P.push(q); } }
    air.t = G.tick;
  }
  const t = G.tick; g.save();
  if (!cave) river(g, t, cx, cy);
  for (const d of air.drips) drip(g, d, t, cx, cy);
  for (let i = 0; i < air.fires.length; i++) fire(g, air.fires[i], i, t, cx, cy);
  for (const w of air.wisps) wisp(g, w, t, cx, cy);
  for (const f of air.flies) firefly(g, f, t, cx, cy);
  for (const c of air.crows) crow(g, c, t, cx, cy);
  for (const q of air.P) drawSpeck(g, q, cx, cy);
  g.restore();
}
const DUSK = { 2: '#382420', 4: '#382420', 5: '#30301a' };   // (near the eye a leaf is against the light: its dark side, and a darker)
const NEAR = { flat: [[-2, -2, 5, 1, 0], [-4, -1, 9, 1, 0], [-5, 0, 11, 1, 0], [-4, 1, 8, 1, 1], [-2, 2, 4, 1, 1], [-8, 1, 3, 1, 1]], tilt: [[-5, -4, 3, 1, 0], [-4, -3, 5, 1, 0], [-3, -2, 6, 1, 0], [-2, -1, 6, 1, 1], [0, 0, 5, 1, 1], [3, 1, 2, 1, 1], [5, 2, 1, 2, 1]], edge: [[0, -5, 1, 3, 1], [-1, -3, 2, 6, 1], [1, -3, 1, 5, 0], [0, 3, 1, 3, 1]] };
export function drawWoodNear(g, cx, cy) {
  const r = here(), st = r && r.theme === 'woods' && r.st; if (!st || st === 1 || st === 3) return; g.save();
  for (let i = 0; i < 3; i++) { const L = 400 + i * 90, m = floor(G.tick / L + i * 0.37), u = frac(G.tick / L + i * 0.37), W = G.ww + 80, x = round((((hash(i, m) * 4096 + u * 210 + sin(u * 22 + i) * 20 - cx * 1.3) % W) + W) % W) - 40;
    if (st === 6) { const y = round(G.wh + 10 - u * (G.wh * 0.9)), h = clamp(3 - floor(u * 3.6), 0, 3); if (tile(x + cx, y + cy) === T.SOLID) continue; box(g, FLAME[h], x, y, 2, 3); box(g, FLAME[max(0, h - 1)], x - 1, y + 1, 4, 1); continue; }
    const y = round(-12 + u * (G.wh + 24)), c = LEAF[st][i % LEAF[st].length], k = floor(u * 26 + i) & 3; if (tile(x + cx, y + cy) === T.SOLID || air.fires.some((f) => f.big && abs(f.x - cx - x) < 40 && abs(f.y - cy - y) < 60)) continue;   // (never across the cut face of the ground, nor over a fire)
    const M = k === 0 || k === 2 ? NEAR.flat : k === 1 ? NEAR.tilt : NEAR.edge; for (const [X, Y, w, h, q] of M) box(g, q ? DUSK[st] : c[1], x + (k === 2 ? -X - w : X), y + Y, w, h); }
  g.restore();
}
