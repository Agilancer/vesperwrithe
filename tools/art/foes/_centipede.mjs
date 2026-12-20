// The Barrow Centipede's links, second pass (set 3 of the beasts, oozes and haunted things, 20 December 2026), drawn
// with the craft (_craft.mjs) for insects.mjs. Skipped by tools/bake_packs.mjs (the leading underscore).
//
// The game strings it from links five pixels apart, each drawn at one of sixteen headings (src/foes/insects.js): a
// head, nine body links whose two leg phases alternate down its length, and a tail. Each link is rasterised at its
// heading from points in its own space (a along the heading, b toward its back), never turned as a bitmap:
//   a body link   one arched tergite of dark red chitin lit along its back, overlapping the link behind it, the pale
//                 soft underside in its shade, and its pair of amber legs: the near one stepping forward or back by
//                 its phase, the far one a step darker on the other beat
//   the head      a rounder, redder head shield with its cluster of eyes, two long many-jointed antennae swept forward
//                 and up, and the forcipules (the poison claws) folded under the chin or thrown wide
//   the tail      the last small tergite and the two long anal legs trailing behind it
// Its belly is the side toward the floor. At the two upright headings (rearing straight up, striking straight down)
// that side could be either, so there a link is seen from its back: the plate full width, a leg to each side.
// The kind's own frames (never drawn in play: the game draws the links) show the whole animal strung as the game
// strings it, so every sheet and roster shows the centipede and not its head alone.
import { C, clamp, dv, perp } from './_wild.mjs';
import { FOES_BEASTS as P } from '../palette.mjs';
import { model, shape, taper, trace, stamp, despeckle } from './_craft.mjs';

const CE = P.centi, LG = P.scorp, VOID = C('#0e0814'), EYE = P.ember[4];
const HEAD = [CE[1], CE[2], CE[3], CE[4], CE[5], LG[5]];   // the head shield runs a step redder and brighter
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
// a link's axes about c at heading i: Q(a, b). top: seen from its back (an upright heading), b then runs to its side
function axes(c, i, inv = false) {
  const f = dv(90 - i * 22.5), n = perp(f), top = Math.abs(n[1]) < 1e-6, up0 = top ? n : n[1] > 0 ? [-n[0], -n[1]] : n, up = inv ? [-up0[0], -up0[1]] : up0;
  const Q = (a, b) => [c[0] + f[0] * a + up[0] * b, c[1] + f[1] * a + up[1] * b]; Q.top = top; return Q;
}
// a leg: two joints from under the plate's edge to the floor, sw its swing along the body (-1 back .. 1 forward)
function leg(L, Q, a0, sw, far, side = -1, ln = 1) {
  const R = far ? [LG[1], LG[2]] : [LG[3], LG[5]];
  const hip = Q(a0, side * 0.7), knee = Q(a0 + sw * 2.6 * ln, side * 2.5 * ln), foot = Q(a0 + sw * 5.2 * ln, side * (Q.top ? 4.6 : 4.4) * ln);
  const m = shape(L, taper([[...hip, 0.85], [...knee, 0.7], [...foot, 0.45]], 3), false);
  for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, R[m.a(x, y - 1) && !far ? 0 : 1]);
}
const PLATE = [[-3.3, 0.1], [-2.9, 2.3], [-0.6, 3.2], [2.0, 3.0], [3.3, 1.8], [3.5, 0.2], [2.7, -1.0], [-2.7, -1.0]];
const PLATE_TOP = [[-3.3, -2.3], [-3.3, 2.3], [-0.4, 2.9], [3.0, 2.5], [3.5, 0], [3.0, -2.5], [-0.4, -2.9]];
function plate(L, Q, pts, R, o = {}) {
  const m = shape(L, pts.map(([a, b]) => Q(a * (o.k || 1), b * (o.k || 1))));
  model(L, m, R, { depth: 0.9, lo: 1, hi: 4, gamma: 0.9, blur: 0, rim: 1, amb: 0.3 });
  return m;
}
// ---- a body link: ph 0 | 1, which way its near leg is stepping
export function centiLink(L, c, i, ph, inv = false) {
  const Q = axes(c, i, inv), s = ph ? 1 : -1;
  L.ellipse(Q(0, 0.6)[0], Q(0, 0.6)[1], 2.5, 2.5, (x, y, u, v) => CE[v < -0.2 ? 2 : 1]);   // the soft body under the plates: it shows where the animal bends
  if (Q.top) { leg(L, Q, 0.4, s, false, -1); leg(L, Q, 0.4, -s, false, 1); const m = plate(L, Q, PLATE_TOP, CE); trace(L, [Q(-1.6, 0), Q(2, 0)], CE[5], { only: (x, y) => m.a(x, y) }); return; }
  leg(L, Q, -0.4, -s, true);
  { const u = shape(L, [Q(-2.5, -0.8), Q(2.7, -0.8), Q(2.4, -1.9), Q(-2.2, -1.9)], false); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (u.a(x, y)) L.px(x, y, CE[1]); }
  leg(L, Q, 0.1, s, false);
  const m = plate(L, Q, PLATE, CE);
  trace(L, [Q(-1.2, 2.3), Q(1.8, 2.2)], CE[5], { only: (x, y) => m.a(x, y) });   // the light along its back
}
// ---- the head: jaw 0 the forcipules folded, 1 thrown wide
export function centiHead(L, c, i, jaw, inv = false) {
  const Q = axes(c, i, inv);
  const feeler = (pts, R) => trace(L, pts.map(([a, b]) => Q(a, b)), (x, y, t) => R[t < 0.5 ? 1 : 0]);
  const claw = (side, far) => {
    const sp = jaw ? [[1.4, side * 0.9, 1.1], [4.4, side * 2.2, 0.9], [7.6, side * 2, 0.4]] : [[1.4, side * 0.9, 1.1], [4, side * 2, 0.9], [5.4, side * 0.9, 0.4]];
    const m = shape(L, taper(sp.map(([a, b, w]) => [...Q(a, b), w]), 4), false), R = far ? [LG[1], LG[2]] : [LG[3], LG[5]];
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, R[m.a(x, y - 1) && !far ? 0 : 1]);
    const tip = R0(Q(sp[2][0], sp[2][1])); L.px(tip[0], tip[1], CE[0]);
  };
  if (Q.top) {
    for (const sd of [-1, 1]) { feeler([[3.6, sd * 1.6], [5.6, sd * 3.4], [7.4, sd * 4], [8.4, sd * 3]], [LG[3], LG[5]]); claw(sd, false); leg(L, Q, -3, -0.4, false, sd, 0.6); }
    const m = plate(L, Q, PLATE_TOP, HEAD, { k: 1.06 }); for (const sd of [-1, 1]) { const e = R0(Q(2.2, sd * 1.4)); L.px(e[0], e[1], VOID); }
    trace(L, [Q(-1.4, 0), Q(1.6, 0)], HEAD[5], { only: (x, y) => m.a(x, y) }); return;
  }
  feeler([[3.2, 2.6], [4.6, 4.6], [6.2, 5.8], [8, 5.8]], [LG[2], LG[3]]);
  claw(-1, true); leg(L, Q, -3.4, -0.4, true, -1, 0.5);
  leg(L, Q, -3, 0.5, false, -1, 0.5);
  plate(L, Q, [[-6, 0], [-5.6, 2.2], [-3.6, 2.9], [-1.6, 2.6], [-1.4, -0.9], [-5.4, -0.9]], CE);   // the collar behind the head, where the poison claws root
  { const sp = jaw ? [[1.6, -0.8, 1.2], [4.6, -2.2, 1.0], [7.8, -2, 0.45]] : [[1.6, -0.8, 1.2], [4.2, -2, 1.0], [5.6, -0.9, 0.45]];
    const m = shape(L, taper(sp.map(([a, b, w]) => [...Q(a, b), w]), 4), false);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, m.a(x, y - 1) ? LG[3] : LG[5]);
    const tip = R0(Q(sp[2][0], sp[2][1])); L.px(tip[0], tip[1], CE[0]); }
  const m = plate(L, Q, [[-3.2, 0.1], [-2.8, 2.6], [0, 3.5], [2.9, 2.9], [4.7, 1.3], [4.9, -0.2], [3.7, -1.2], [-2.7, -1.2]], HEAD);
  trace(L, [Q(-0.8, 2.6), Q(2.2, 2.4)], HEAD[5], { only: (x, y) => m.a(x, y) });
  stamp(L, ['ke'], { k: VOID, e: EYE }, R0(Q(2.6, 1.2)), [0, 0], { only: (x, y) => m.a(x, y) });
  feeler([[3.8, 2.2], [5.6, 3.8], [7.4, 4.2], [8.4, 3.2]], [LG[4], LG[5]]);
}
// ---- the tail: the last tergite and the two anal legs trailing behind
export function centiTail(L, c, i, inv = false) {
  const Q = axes(c, i, inv), drag = (pts, R) => { const m = shape(L, taper(pts.map(([a, b, w]) => [...Q(a, b), w]), 4), false); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, R[m.a(x, y - 1) ? 0 : 1]); };
  if (Q.top) { for (const sd of [-1, 1]) drag([[-0.6, sd * 1, 1], [-3.6, sd * 2.4, 0.8], [-6, sd * 2.6, 0.6], [-7.8, sd * 1.8, 0.4]], [LG[3], LG[5]]); plate(L, Q, PLATE_TOP.map(([a, b]) => [a + 1.6, b]), CE, { k: 0.84 }); return; }
  drag([[-0.4, 1.2, 1], [-3.4, 2.4, 0.8], [-5.8, 2.8, 0.6], [-7.6, 2.2, 0.4]], [LG[1], LG[2]]);
  leg(L, Q, 1.6, -0.5, true, -1, 0.5);
  drag([[-0.6, 0.4, 1.05], [-3.6, 1.2, 0.85], [-6, 0.8, 0.6], [-8, -0.4, 0.4]], [LG[3], LG[5]]);
  const m = plate(L, Q, PLATE.map(([a, b]) => [a + 1.9, b]), CE, { k: 0.84 }); trace(L, [Q(0.8, 1.9), Q(3, 1.8)], CE[5], { only: (x, y) => m.a(x, y) });
}

// ------------------------------------------------------------------------------------------------ the whole animal
// strung as body() in src/foes/insects.js strings it: 11 links 5 px apart trail the head (hx, hy from its feet), the
// links toward the tail keep to the floor. Pose: head [x, y], jaw, tick (the legs' beat), settle (ticks the head has
// been there: few for a strike, many for a held pose), dead (curled on its back)
const idx16 = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / 16)) % 16) + 16) % 16;
export function centiWhole(F, p) {
  const n = 11, gap = 5, fy = -4, seg = [], H = p.head || [0, -4];
  for (let i = 0; i < n; i++) seg.push([-i * gap, fy]);
  const pull = (to, N) => { const h0 = [...seg[0]]; for (let it = 0; it < N; it++) {
    const k = Math.min(1, (it + 1) / Math.max(1, N * 0.6)); seg[0] = [h0[0] + (to[0] - h0[0]) * k, h0[1] + (to[1] - h0[1]) * k];
    for (let i = 1; i < n; i++) { const a = seg[i - 1], b = seg[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; b[0] = a[0] + (dx / d) * gap; b[1] = a[1] + (dy / d) * gap; if (i > 2) b[1] += (fy - b[1]) * (i > 5 ? 0.5 : 0.18); b[1] = Math.min(b[1], fy); }
  } };
  if (p.from) pull(p.from, 60);
  pull(H, p.settle ?? 60);
  if (p.dead) {   // on its back in a loose curl, its legs in the air
    for (let i = 0; i < n; i++) { const a = -0.5 + i * 0.36; seg[i] = [-12 + Math.cos(a) * (15 - i * 0.7) + i * 0.4, -3.4 - Math.max(0, Math.sin(a)) * (7 - i * 0.5)]; }
  }
  const tick = p.tick || 0, sh = p.at || 12;
  for (let i = n - 1; i >= 0; i--) {
    const a = seg[Math.max(0, i - 1)], b = seg[i]; let d = i === 0 ? idx16(seg[0][0] - seg[1][0], seg[0][1] - seg[1][1]) : idx16(a[0] - b[0], a[1] - b[1]);
    const c = F.P([b[0] + sh, b[1]]);
    F.part((L) => { if (i === 0) centiHead(L, c, d, p.jaw ? 1 : 0, !!p.dead); else if (i === n - 1) centiTail(L, c, d, !!p.dead); else centiLink(L, c, d, ((tick >> 3) + i) & 1, !!p.dead); }, { sep: VOID, sepAll: true });
  }
}

// ------------------------------------------------------------------------------------------------ the links' boxes
// The links are missiles in the atlas's shots table, and tools/check_enemy_art.mjs holds a repainted missile to its old
// frame: the same size about the same origin. Each link is painted to fill the box its old drawing filled ([w, h, ox,
// oy] for every heading, as baked before this pass), then held to it: what falls outside is cut, and where a leg or a
// feeler stops a pixel or two short of a side it is carried on to it.
export const LINKBOX = {cseg0:[[14,10,7,4],[14,11,7,5],[12,12,6,6],[10,14,5,7],[10,14,4,7],[10,14,5,7],[12,12,6,6],[14,11,7,5],[14,10,7,4],[14,10,7,5],[12,12,6,6],[11,14,6,7],[10,14,6,7],[11,14,5,7],[12,12,6,6],[14,10,7,5]],cseg1:[[14,10,7,4],[14,12,7,5],[14,13,8,6],[12,14,7,7],[10,14,4,7],[12,14,5,7],[14,13,6,6],[14,12,7,5],[14,10,7,4],[14,12,7,5],[13,14,7,6],[12,14,7,7],[10,14,6,7],[12,14,5,7],[13,14,6,6],[14,12,7,5]],chead0:[[17,11,7,7],[18,10,7,5],[16,14,6,6],[15,17,5,7],[12,17,4,7],[14,17,9,7],[15,14,9,6],[17,10,10,5],[17,11,10,7],[17,14,10,9],[14,15,8,9],[10,17,5,10],[12,17,4,10],[10,17,5,10],[14,15,6,9],[17,14,7,9]],chead1:[[17,11,7,7],[18,11,7,5],[16,14,6,6],[15,16,5,7],[12,17,4,7],[14,16,9,7],[15,14,9,6],[17,11,10,5],[16,11,9,7],[16,14,9,9],[14,15,8,9],[11,17,6,10],[12,16,4,9],[11,17,5,10],[14,15,6,9],[16,14,7,9]],ctail:[[16,8,9,4],[16,11,9,6],[14,14,8,8],[11,16,6,9],[8,16,4,9],[12,16,5,9],[15,14,6,8],[17,11,7,6],[17,8,7,4],[17,12,7,5],[15,15,6,6],[12,17,5,7],[8,17,4,7],[11,17,6,7],[14,15,8,6],[16,12,9,5]]};

export function fitBox(F, box) {
  const img = F.img, [w, h, ox, oy] = box, x0 = F.ox - ox, y0 = F.oy - oy, x1 = x0 + w - 1, y1 = y0 + h - 1; let worst = 0;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (x < x0 || x > x1 || y < y0 || y > y1) img.px(x, y, 0);
  for (let it = 0; it < 8; it++) {
    const b = img.bounds(); if (!b) break; let moved = false;
    const col = (x) => { const o = []; for (let y = 0; y < img.h; y++) o.push(img.get(x, y)); return o; }, row = (y) => { const o = []; for (let x = 0; x < img.w; x++) o.push(img.get(x, y)); return o; };
    if (b.x > x0) { const e = col(b.x), i = col(b.x + 1); for (let y = 0; y < img.h; y++) if (e[y] >>> 24) { img.px(b.x - 1, y, e[y]); img.px(b.x, y, i[y] >>> 24 ? i[y] : e[y]); } moved = true; }
    if (b.x + b.w - 1 < x1) { const X = b.x + b.w - 1, e = col(X), i = col(X - 1); for (let y = 0; y < img.h; y++) if (e[y] >>> 24) { img.px(X + 1, y, e[y]); img.px(X, y, i[y] >>> 24 ? i[y] : e[y]); } moved = true; }
    if (b.y > y0) { const e = row(b.y), i = row(b.y + 1); for (let x = 0; x < img.w; x++) if (e[x] >>> 24) { img.px(x, b.y - 1, e[x]); img.px(x, b.y, i[x] >>> 24 ? i[x] : e[x]); } moved = true; }
    if (b.y + b.h - 1 < y1) { const Y = b.y + b.h - 1, e = row(Y), i = row(Y - 1); for (let x = 0; x < img.w; x++) if (e[x] >>> 24) { img.px(x, Y + 1, e[x]); img.px(x, Y, i[x] >>> 24 ? i[x] : e[x]); } moved = true; }
    if (!moved) break; worst = it + 1;
  }
  return worst;
}
