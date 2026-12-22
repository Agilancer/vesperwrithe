// The Capstan Bull, boss of the Barbican (src/bosses/barbican.js): the hell-ox the gate-wardens broke to the drawbridge
// capstan. Black hide gone plum in the shadows, a spined hump over the withers, a deep keel of a brisket, narrow bony
// quarters; horns swept forward, the near one shod with an iron spike, the far one broken short and capped. The great
// oak yoke is still bolted over its neck, bound in black iron; a spiked collar, a studded breast-band and girth, a
// crupper along the spine, shackles with broken links on the forelegs, a ring through the nose. The wardens' brand (a
// capstan wheel) is burnt into the flank, tallies on the shoulder, a ward on the haunch; bone-white paint down the
// hump and the forelegs. An iron mask is riveted over the face (its own layer, mask_<anim>: struck off at half its
// life, it is simply no longer drawn), and when it is off the brands and the eyes burn (the layer fury_<anim>).
// Nothing is turned or scaled as a bitmap: every frame is posed as a skeleton (two masses on a spine that flexes, a
// neck, a head, four legs) and painted again in flat planes of hard bands. The chains are the game's (links at
// sixteen angles, hung from the anchors each frame carries: yoke, collar, ring, shk).
import { C, clamp, lerp, Img, frame, finish, ribbon, glow, link, ikp, add, rot, perp, keyed, Pack, HERO, ZOMBIE, ENV, PAL, bayer, hash } from './_phobos.mjs';

import { packNew } from './barbican_new.mjs';


const HIDE = [...PAL.PHOBOS.black, PAL.BOSSES_4.blackPlate[6]], HORN = PAL.FOES_DEAD.boneOld, HOOF = PAL.FOES_DEAD.ebony;
const IRON = [...ENV.iron, HERO.steel[3]], WOOD = ENV.wood, LEATHER = PAL.PHOBOS.leather, BONE = PAL.PHOBOS.bone, BLOOD = PAL.PHOBOS.blood;
const FL = ENV.flame, GUT = ZOMBIE.gut, STONE = ENV.stone, INK0 = C('#140d1f');
const W = 320, H = 220, OX = 150, OY = 196;
const LT = [0.5, -0.86];   // the light, upper front, on the picture plane

// ---------------------------------------------------------------- a material: a silhouette of ramp steps
// Shapes set a step; later shapes shift it (planes of light and shadow); edge() bands the rim toward and away from the
// light; bake() writes the ramp. Hard bands only.
class Mat {
  constructor(w = W, h = H) { this.w = w; this.h = h; this.i = new Int8Array(w * h).fill(-100); this.s = new Img(w, h); }
  has(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h && this.i[y * this.w + x] > -100; }
  _p(pts, f) { this.s.poly(pts, (x, y) => { f(x, y, y * this.w + x); return 0; }); }
  _e(c, rx, ry, f) { this.s.ellipse(c[0], c[1], rx, ry, (x, y) => { if (x >= 0 && y >= 0 && x < this.w && y < this.h) f(x, y, y * this.w + x); return 0; }); }
  _r(pts, ws, f, o) { ribbon(this.s, pts, ws, (s, u, x, y, nx, ny) => { if (x >= 0 && y >= 0 && x < this.w && y < this.h) f(x, y, y * this.w + x, s, u, nx, ny); return 0; }, o); }
  poly(pts, v) { this._p(pts, (x, y, k) => { this.i[k] = v; }); return this; }
  ell(c, rx, ry, v) { this._e(c, rx, ry, (x, y, k) => { this.i[k] = v; }); return this; }
  rib(pts, ws, v, o) { this._r(pts, ws, (x, y, k) => { this.i[k] = v; }, o); return this; }
  // a strip lit across its width: the side that faces the light a step up, the other a step down
  cyl(pts, ws, v, o = {}) { this._r(pts, ws, (x, y, k, s, u, nx, ny) => { const d = nx * LT[0] + ny * LT[1], q = Math.abs(d) < 0.1 ? 0 : s * Math.sign(d); this.i[k] = v + (q > (o.hi ?? 0.3) ? 1 : q < -(o.lo ?? 0.25) ? -1 : 0); }, o); return this; }
  tPoly(pts, d) { this._p(pts, (x, y, k) => { if (this.i[k] > -100) this.i[k] += d; }); return this; }
  tEll(c, rx, ry, d) { this._e(c, rx, ry, (x, y, k) => { if (this.i[k] > -100) this.i[k] += d; }); return this; }
  tRib(pts, ws, d, o) { this._r(pts, ws, (x, y, k) => { if (this.i[k] > -100) this.i[k] += d; }, o); return this; }
  cut(pts) { this._p(pts, (x, y, k) => { this.i[k] = -100; }); return this; }
  // rim bands: lit = [[depth, +d], ...] nearest first, toward the light; shade the same away from it
  edge(lit, shade, L = LT) {
    const w = this.w, h = this.h, src = this.i, out = new Int8Array(src), ml = lit.length ? lit[lit.length - 1][0] : 0, ms = shade.length ? shade[shade.length - 1][0] : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = y * w + x; if (src[k] <= -100) continue; let dl = 99, ds = 99;
      for (let j = 1; j <= ml; j++) { if (!this.has(Math.round(x + L[0] * j), Math.round(y + L[1] * j))) { dl = j; break; } }
      for (let j = 1; j <= ms; j++) { if (!this.has(Math.round(x - L[0] * j), Math.round(y - L[1] * j))) { ds = j; break; } }
      for (const [d, v] of lit) if (dl <= d) { out[k] += v; break; }
      for (const [d, v] of shade) if (ds <= d) { out[k] += v; break; }
    }
    this.i = out; return this;
  }
  bake(L, R, off = 0) { const w = this.w; for (let k = 0; k < this.i.length; k++) if (this.i[k] > -100) L.px(k % w, (k / w) | 0, R[clamp(this.i[k] + off, 0, R.length - 1)]); return this; }
  // marks in another ramp laid on this surface, a step up or down with the plane under them
  ink(L, R, base, shape, ref = 2) { const f = (x, y, k) => { if (this.i[k] > -100) L.px(x, y, R[clamp(base + Math.sign(this.i[k] - ref), 0, R.length - 1)]); }; shape(f); return this; }
}
const spline = (pts, n = 5) => { const out = [], N = pts.length; for (let i = 0; i < N; i++) { const a = pts[(i - 1 + N) % N], b = pts[i], c = pts[(i + 1) % N], d = pts[(i + 2) % N]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3), 0.5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]); } } return out; };
const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const R2 = (p) => [Math.round(p[0]), Math.round(p[1])];

// ---------------------------------------------------------------- the skeleton
// b: the middle of the barrel; pitch (deg, + = forehand down); flex (+ = gathered, the back arched; - = stretched)
// nk, hd: where the neck and the head point (deg below level); jaw (deg open); feet [x, lift, toe droop]; tail [swing, lift]
const BASE = { b: [-8, -52], pitch: 0, flex: 0, nk: 16, hd: 34, jaw: 0, ear: 0, fN: [27, 0, 0], fF: [37, 0, 0], bN: [-53, 0, 0], bF: [-43, 0, 0], tail: [0, 0], breath: 0, blink: 0 };
const P = (o) => ({ ...BASE, ...o });
const FQ0 = [24, -52], HQ0 = [-40, -52], HS = 1.16;
function solve(p) {
  const fq = add(p.b, rot([32 - 3 * p.flex, 0], p.pitch)), hq = add(p.b, rot([-32 + 3 * p.flex, 0], p.pitch)), fa = p.pitch + 9 * p.flex, ha = p.pitch - 12 * p.flex;
  const fT = (v) => add(fq, rot([v[0] - FQ0[0], v[1] - FQ0[1]], fa)), hT = (v) => add(hq, rot([v[0] - HQ0[0], v[1] - HQ0[1]], ha));
  // a point given where it is on the standing beast, w: 1 = carried by the forequarters, 0 = by the hindquarters
  const X = (v, w = 1) => { if (w >= 1) return fT(v); if (w <= 0) return hT(v); const a = fT(v), b = hT(v); return [lerp(b[0], a[0], w), lerp(b[1], a[1], w)]; };
  const root = X([42, -62]), un = rot([1, 0], p.nk), nn = perp(un), Hd = add(root, un, 19), uh = rot([1, 0], p.hd), nh = perp(uh);
  const hp = (a, b) => [Hd[0] + (uh[0] * a + nh[0] * b) * HS, Hd[1] + (uh[1] * a + nh[1] * b) * HS];   // a point of the head (along the face, toward the jaw)
  const fet = (f) => [f[0], -f[1] - 6];
  const elN = X([26, -33]), elF = X([35, -34]), stN = X([-35, -38], 0), stF = X([-25, -39], 0);
  const lfN = ikp(elN, fet(p.fN), 16.5, 13, -1), lfF = ikp(elF, fet(p.fF), 16.5, 13, -1), lbN = ikp(stN, fet(p.bN), 22, 19.5, 1), lbF = ikp(stF, fet(p.bF), 22, 19.5, 1);
  return { p, fq, hq, fa, ha, X, root, un, nn, Hd, uh, nh, hp, elN, elF, stN, stF, lfN, lfF, lbN, lbF };
}

// ---------------------------------------------------------------- legs
function hoof(L, Q, f, droop, far) {
  const a = Q(f), m = new Mat(), r = (x, y) => add(a, rot([x, y], droop));
  m.poly([r(-4, -0.4), r(4.4, -0.4), r(9, 6.6), r(-5, 6.6)], 2).edge([[1, 1]], [[1, -1]]); m.bake(L, HOOF, far ? -1 : 0);
  const c0 = r(2, 1.5), c1 = r(3.4, 6); L.line(c0[0], c0[1], c1[0], c1[1], HOOF[0]);   // cloven
}
// a foreleg: the forearm out of the shoulder, the knotted knee, the cannon, the shag at the fetlock, the shackle
function foreleg(L, Q, S, top, el, ik, foot, far) {
  const m = new Mat(), t = Q(top), e = Q(el), k = Q(ik.mid), f = Q(ik.end), b = far ? 1 : 2;
  m.cyl([t, e, k], [far ? 17 : 22, far ? 15 : 18, 9.4], b); m.poly([[e[0] - 9, e[1] - 4], [e[0] - 4, e[1] + 6], [e[0] + 2, e[1] - 2]], b); m.cyl([k, f], [9, 7.6], b); m.ell([k[0] + 0.5, k[1]], 5.4, 5, b);
  m.poly([[f[0] - 5, f[1] - 3], [f[0] + 4, f[1] - 2], [f[0] + 3.6, f[1] + 2], [f[0] - 8, f[1] + 3.4]], b - 1);   // fetlock shag, swept back
  m.edge([[2, 1]], far ? [[2, -1]] : [[1, 1], [3, -1]]);
  m.tEll([k[0] + 1, k[1] - 1], 3, 2.6, 1);
  m.bake(L, HIDE, far ? -2 : 0);
  if (!far) {   // bars of bone-white paint round the forearm
    const a = mid(e, k, 0.3), c = mid(e, k, 0.62), ax = perp([(k[0] - e[0]) / 17, (k[1] - e[1]) / 17]);
    for (const q of [a, c]) m.ink(L, BONE, 2, (fn) => m._r([add(q, ax, -9), add(q, ax, 9)], [2.2, 2.2], fn));
  }
  // the shackle: an iron cuff over the cannon, a staple at its back for the broken links
  const c = mid(k, f, 0.55), sh = new Mat(), ux = [(f[0] - k[0]) / 13.5, (f[1] - k[1]) / 13.5];
  sh.cyl([add(c, ux, -2.6), add(c, ux, 2.6)], [11.4, 11.4], 3, { flat: true }).edge([[1, 1]], [[1, -1]]); sh.bake(L, IRON, far ? -2 : 0);
  if (!far) { const r = R2(add(c, perp(ux), -4)); L.rect(r[0], r[1] - 1, 2, 2, IRON[6]); }
  hoof(L, Q, ik.end, foot[2] || 0, far);
  return add(ik.mid, [0, 0], 1);
}
// a hind leg: the thigh from the hip, the gaskin back to the hock, the cannon forward again to the hoof
function hindleg(L, Q, S, hip, st, ik, foot, far) {
  const m = new Mat(), h = Q(hip), s = Q(st), k = Q(ik.mid), f = Q(ik.end), b = far ? 1 : 2;
  m.cyl([h, s], [far ? 22 : 30, far ? 17 : 23], b, { hi: 0.5, lo: 0.3 }); m.cyl([s, k], [far ? 16 : 20, 9.4], b, { hi: 0.4 }); m.cyl([k, f], [9, 7.6], b);
  m.poly([[k[0] - 5.4, k[1] - 3], [k[0] - 1, k[1] - 5], [k[0] + 2, k[1] + 3], [k[0] - 3, k[1] + 4]], b);   // the point of the hock
  m.poly([[f[0] - 5, f[1] - 3], [f[0] + 4, f[1] - 2], [f[0] + 3.6, f[1] + 2], [f[0] - 8, f[1] + 3.4]], b - 1);
  m.edge([[2, 1]], far ? [[2, -1]] : [[1, 1], [3, -1]]);
  m.bake(L, HIDE, far ? -2 : 0);
  if (!far) {   // the ward burnt into the haunch: a triangle and its eye
    const c = mid(h, s, 0.5); m.ink(L, BLOOD, 3, (fn) => wardShape(m, c, fn));
  }
  hoof(L, Q, ik.end, foot[2] || 0, far);
}

const wardShape = (m, c, fn) => { m._r([[c[0], c[1] - 6], [c[0] + 5.4, c[1] + 3.6], [c[0] - 5.4, c[1] + 3.6], [c[0], c[1] - 6]], [1.6, 1.6, 1.6, 1.6], fn); m._e([c[0], c[1] + 0.6], 1.4, 1.4, fn); };
// ---------------------------------------------------------------- the trunk: quarters, barrel, hump, neck
function trunkShape(S) {
  const X = S.X, p = S.p, br = p.breath;
  const pollT = add(add(S.Hd, S.nn, -10.5), S.un, -3), throat = add(add(S.Hd, S.nn, 11), S.un, -4), T8 = X([39, -77]), U2 = X([43, -34]);
  const crest = add(mid(T8, pollT, 0.5), S.nn, -2.6), dew = add(mid(throat, U2, 0.5), [4, 4]);
  return { pollT, throat, pts: [
    X([-66, -58], 0), X([-61, -66], 0), X([-47, -70.5], 0), X([-22, -65 - br * 0.6], 0.45), X([-4, -69 - br * 0.5], 0.85), X([5, -79]), X([17, -89]), X([30, -86]), T8,
    crest, pollT, add(S.Hd, S.un, 4), throat, dew, U2,
    X([31, -24.4]), X([15, -27.6 + br * 0.4]), X([-8, -29.4 + br * 1.4], 0.5), X([-28, -37 + br * 0.9], 0.1), X([-38, -40], 0), X([-57, -42], 0), X([-67, -50], 0)] };
}
function trunk(L, Q, S, o = {}) {
  const X = (v, w) => Q(S.X(v, w)), p = S.p, m = new Mat(), T = trunkShape(S), br = p.breath;
  m.poly(spline(T.pts.map(Q), 6), 2);
  // the spines of the hump: coarse mane standing in hooks, each leaning back
  for (const [x, y, hgt] of [[-6, -69, 4], [0, -74, 5], [6, -81, 6], [12, -86.5, 7], [19, -88.8, 7], [26, -87, 6], [32, -84, 5]]) { const a = X([x, y]), b = X([x + 6, y - 0.5]), c = X([x - 2.5, y - hgt - 2]); m.poly([a, b, c], 2); }
  // planes: the top of the back and the hump toward the light, the underside away from it
  m.tPoly([X([-70, -64], 0), X([-48, -76], 0), X([-22, -70], 0.45), X([0, -78], 0.85), X([20, -100]), X([44, -86]), add(Q(S.Hd), [6, -16]), add(Q(S.Hd), [2, 2]), X([40, -52]), X([10, -50]), X([-20, -52], 0.5), X([-44, -56], 0), X([-70, -52], 0)], 1);   // all that looks up
  m.edge([[2, 2], [6, 1]], [[1, 0], [3, -2], [9, -1]]);   // a cold rim along the belly
  // the shoulder: one great slab of muscle, lit, with the hollow behind it
  m.tPoly(spline([X([14, -68]), X([27, -72]), X([37, -60]), X([37, -42]), X([28, -32]), X([18, -40]), X([13, -54])], 4), 1);
  m.tRib([X([10, -68]), X([8, -54]), X([12, -42]), X([18, -32])], [2, 4, 4, 2], -1);
  m.tRib([X([2, -78]), X([-2, -70]), X([2, -64])], [2, 3, 2], -1);   // the back of the hump, where it falls to the spine
  m.tRib([X([36, -72]), X([42, -58]), X([44, -46])], [2, 3, 2], -1);   // the crease where the neck meets the shoulder
  m.tRib([mid(T.pollT, T.throat, 0.45), mid(Q(S.root), Q(S.Hd), 0.4)], [2, 2], -1);   // a fold of the neck behind the jaw
  // the ribs showing behind the girth, and the hunger hollow before the hip
  for (let k = 0; k < 4; k++) { const x = -22 + k * 6.6, w = 0.25 + k * 0.12; m.tRib([X([x + 2, -60 + k * 0.6], w), X([x - 1, -50], w), X([x - 1, -41 - br], w)], [2.2, 3, 2], 1); }
  m.tEll(X([-30, -52], 0.1), 4.5, 9, -1);
  m.tEll(X([-46, -66.6], 0), 6, 2.4, 1);   // the hook of the hip, bone under the hide
  m.tRib([X([-63, -62], 0), X([-58, -52], 0)], [3, 3], -1);
  m.bake(L, HIDE);
  if (o.plain) return m;
  // ---- old whip scars: pale welts in threes with a dark lip under each
  for (const [x, y, w, n, len] of [[-52, -63, 0, 3, 9], [-12, -62, 0.55, 3, 8], [-40, -47, 0, 2, 7]]) for (let k = 0; k < n; k++) {
    const a = X([x + k * 3.4, y + k * 1.2], w), b = X([x + k * 3.4 + len, y + k * 1.2 + len * 0.45], w);
    m.ink(L, HIDE, 4, (fn) => m._r([a, b], [1.4, 1.4], fn), 3); m.ink(L, HIDE, 0, (fn) => m._r([[a[0], a[1] + 1.4], [b[0], b[1] + 1.4]], [1, 1], fn), 9);
  }
  // ---- war paint in bone white: a chevron for every spine down the side of the hump, a hand laid on the rump
  for (const [x, y] of [[-3, -68], [4, -74], [11, -79], [18, -81], [25, -79]]) { const a = X([x, y]), b = X([x + 3, y + 5.4]), c = X([x + 6, y + 0.6]); m.ink(L, BONE, 3, (fn) => m._r([a, b, c], [2, 2.2, 2], fn)); }
  brands(L, m, S, Q, BLOOD, 3, false);
  return m;
}
// the brands. The wardens' capstan wheel on the flank (his mark), tallies on the shoulder, a ward on the haunch.
function brandShapes(S, Q, fn, m) {
  const X = (v, w) => Q(S.X(v, w));
  { const c = [-9, -51], w = 0.5, r = 6.2; for (let a = 0; a < 360; a += 12) { const q = rot([r, 0], a), q2 = rot([r, 0], a + 12); m._r([X([c[0] + q[0], c[1] + q[1]], w), X([c[0] + q2[0], c[1] + q2[1]], w)], [2.2, 2.2], fn); }
    for (let a = 0; a < 180; a += 45) { const q = rot([9.6, 0], a + 22); m._r([X([c[0] - q[0], c[1] - q[1]], w), X([c[0] + q[0], c[1] + q[1]], w)], [1.6, 1.6], fn); } }
  for (let k = 0; k < 4; k++) m._r([X([18 + k * 3.4, -60]), X([17.4 + k * 3.4, -51.6])], [1.6, 1.6], fn);
  m._r([X([15.6, -53.4]), X([31, -58])], [1.6, 1.6], fn);
}
function brands(L, m, S, Q, R, base, hot) {
  if (!hot) { m.ink(L, R, base, (fn) => brandShapes(S, Q, fn, m)); return; }
  brandShapes(S, Q, (x, y, k) => { if (m.i[k] > -100) L.px(x, y, FL[3]); }, m);
}

// ---------------------------------------------------------------- harness on the trunk
function harness(L, Q, S) {
  const X = (v, w) => Q(S.X(v, w));
  // the girth behind the shoulder and the breast-band across the chest: black leather, studded
  const strap = (pts, w, studs) => { const m = new Mat(); m.cyl(pts, pts.map(() => w), 2, { hi: 0.4, lo: 0.4, flat: true }); m.bake(L, LEATHER);
    for (const t of studs) { const i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1))), q = R2(mid(pts[i], pts[i + 1], t * (pts.length - 1) - i)); L.rect(q[0] - 1, q[1] - 1, 2, 2, IRON[4]); L.px(q[0], q[1] + 1, IRON[0]); } };
  strap([X([3, -76]), X([2.5, -60]), X([5, -42]), X([10, -27.6])], 5.4, [0.2, 0.46, 0.72, 0.94]);
  strap([X([39, -58]), X([35, -44]), X([29, -31]), X([21, -26.4])], 4.6, [0.25, 0.6]);
  // the crupper: a strap down the spine to the tail, a ring standing on it over the loin and one at the croup
  { const m = new Mat(), pts = [X([-3, -69.4], 0.85), X([-22, -65.4 - S.p.breath * 0.6], 0.45), X([-46, -70], 0), X([-61, -65.6], 0)]; m.cyl(pts, [3, 3, 3, 3], 2, { flat: true }); m.bake(L, LEATHER);
    for (const [q, r] of [[X([-26, -68 - S.p.breath * 0.6], 0.4), 2.6]]) ring(L, q, r, r, IRON, 3); }
  // the buckle of the girth
  { const q = R2(X([3.4, -50])); L.rect(q[0] - 2, q[1] - 3, 5, 6, IRON[3]); L.rect(q[0] - 1, q[1] - 2, 3, 4, LEATHER[1]); L.rect(q[0] - 2, q[1] - 3, 5, 1, IRON[5]); }
}
function ring(L, c, rx, ry, R, i, t = 1.5) {
  for (let a = 0; a < 360; a += 8) { const r = (a * Math.PI) / 180, x = c[0] + Math.cos(r) * rx, y = c[1] + Math.sin(r) * ry, v = Math.cos(r) * LT[0] + Math.sin(r) * LT[1]; L.rect(Math.round(x - t / 2), Math.round(y - t / 2), Math.max(1, Math.round(t)), Math.max(1, Math.round(t)), R[clamp(i + (v > 0.35 ? 1 : v < -0.35 ? -1 : 0), 0, R.length - 1)]); }
}
// the yoke: the beam lies across the withers in front of the hump (we see its near end, squared and iron-shod, and
// the far end past the neck), its bow comes down round the neck; spikes stand on it; the capstan's chain hangs
// from the staple in its end
function yoke(L, Q, S, part) {
  const X = (v, w) => Q(S.X(v, w)), fa = S.fa, c = [31, -80], B = (x, y) => add(X(c), rot([x, y], fa));
  if (part === 'far') {   // the far end of the beam, past the neck, and the beam's top between the two
    const m = new Mat(); m.poly([B(-6, -8), B(6, -15), B(17, -13), B(9, 2), B(-2, 4)], 2); m.ell(B(11, -8), 7, 7, 1).edge([[1, 1]], []); m.bake(L, WOOD);
    const i = new Mat(); i.poly([B(9, -14), B(12, -25), B(15, -14)], 3); i.bake(L, IRON); ring(L, B(11, -8), 7, 7, IRON, 2, 2); return;
  }
  // the bow round the root of the neck
  { const m = new Mat(), pts = [X([35, -82]), X([40, -64]), X([41, -46]), X([37, -31])]; m.cyl(pts, [6, 7, 6.4, 5], 3, { hi: 0.35, lo: 0.3 }); m.edge([], [[1, -1]]); m.bake(L, WOOD);
    const i = new Mat(); for (const [a, b] of [[[36.4, -60], [44.6, -61]], [[36, -40], [43.6, -38.6]]]) i.cyl([X(a), X(b)], [3.4, 3.4], 3, { flat: true }); i.bake(L, IRON);
    for (const q of [[41, -60.6], [40.4, -39.4]]) { const r = R2(X(q)); L.rect(r[0], r[1] - 1, 2, 2, IRON[6]); } }
  // the near end of the beam: a squared log end on, its grain in rings, hooped in black iron, spikes on the hoop
  const m = new Mat();
  m.ell(B(0, 0), 10, 10, 3); m.tEll(B(0, 0), 7, 7, -1); m.tEll(B(0, 0), 4, 4, 1); m.tEll(B(0.4, 0.4), 1.6, 1.6, -2);
  m.tRib([B(-6, -1), B(-2, -1)], [1.2, 1.2], -1); m.tRib([B(3, 3), B(6, 5)], [1.2, 1.2], -1);   // checks in the end grain
  m.bake(L, WOOD);
  const i = new Mat(); for (const a of [-140, -90, -40]) { const u = rot([1, 0], a); i.poly([B(u[0] * 9 - u[1] * 2.6, u[1] * 9 + u[0] * 2.6), B(u[0] * 17, u[1] * 17), B(u[0] * 9 + u[1] * 2.6, u[1] * 9 - u[0] * 2.6)], 4); }
  i.bake(L, IRON); ring(L, B(0, 0), 10, 10, IRON, 3, 2.4);
  for (const a of [20, 110, 200, 290]) { const u = rot([10, 0], a), r = R2(B(u[0], u[1])); L.rect(r[0] - 1, r[1] - 1, 2, 2, IRON[6]); }
  // the staple and its ring, where the capstan's chain hangs
  L.rect(...R2(B(-2, 9)), 4, 3, IRON[2]); ring(L, B(0, 14), 3, 3.4, IRON, 4);
}
// the collar: an iron band round the narrow of the neck behind the jaw, spikes standing on it, a ring under the throat
function collar(L, Q, S) {
  const c = add(S.Hd, S.un, -6), a = Q(add(c, S.nn, -11.4)), b = Q(add(c, S.nn, 12)), m = new Mat();
  m.cyl([a, b], [5.4, 5.4], 3, { flat: true, hi: 0.3, lo: 0.3 });
  for (const t of [0.04, 0.3, 0.56]) { const q = mid(a, b, t), u = [S.un[0], S.un[1]]; m.poly([add(q, S.nn, -2.2), add(add(q, S.un, -7), S.nn, 0), add(q, S.nn, 2.2)].map((v) => v), 4); }
  m.bake(L, IRON);
  for (const t of [0.17, 0.43, 0.7]) { const q = R2(mid(a, b, t)); L.rect(q[0], q[1], 2, 2, IRON[6]); }
  ring(L, [b[0] - 1, b[1] + 3], 2.6, 3, IRON, 4);
}
function tail(L, Q, S) {
  const p = S.p, r = Q(S.X([-65, -64], 0)), sw = p.tail[0], lf = p.tail[1], m = new Mat();
  const pts = [r, [r[0] - 6 - lf * 3, r[1] + 7 - lf * 6], [r[0] - 8 + sw * 3 - lf * 8, r[1] + 22 - lf * 16], [r[0] - 7 + sw * 8 - lf * 14, r[1] + 37 - lf * 26]], e = pts[3], d = [e[0] - pts[2][0], e[1] - pts[2][1]], l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = perp(u);
  m.cyl(pts, [6, 4.4, 3.4, 3], 2);
  // the switch: a barbed tuft
  m.poly([add(e, n, -3), add(add(e, u, 5), n, -5.4), add(add(e, u, 7), n, -1.4), add(e, u, 13), add(add(e, u, 7), n, 2), add(add(e, u, 5), n, 5.4), add(e, n, 3)], 1);
  m.edge([[1, 1]], []); m.bake(L, HIDE);
  const q = R2(mid(pts[2], e, 0.8)); L.rect(q[0] - 2, q[1] - 1, 4, 2, IRON[4]);   // an iron band where the hair is bound
}

// ---------------------------------------------------------------- the head
// Points of the head are (along the face from the poll, toward the jaw). bare: the face under the mask.
function head(L, Q, S, o = {}) {
  const p = S.p, hp = (a, b) => Q(S.hp(a, b)), m = new Mat(), jw = p.jaw;
  const hinge = [3, 7], jp = (a, b) => { const v = rot([a - hinge[0], b - hinge[1]], jw); return hp(hinge[0] + v[0], hinge[1] + v[1]); };
  // the lower jaw first (it drops behind the lips), the mouth dark inside it
  const j = new Mat(); j.poly([jp(0, 6), jp(12, 7.4), jp(30, 7.6), jp(34, 9.6), jp(30, 13), jp(15, 13.6), jp(5, 15), jp(-3, 12)], 1).edge([], [[1, -1]]);
  if (jw > 4) { const g = new Mat(); g.poly([hp(8, 7), hp(34, 7), jp(33, 9), jp(10, 8)], 1); g.bake(L, GUT, -1); const t = new Mat(); t.poly([hp(14, 8), hp(30, 8), jp(27, 8.6), jp(14, 9)], 2); if (jw > 10) t.bake(L, GUT); }
  j.bake(L, HIDE);
  if (jw > 4) {   // teeth: a row along the lower jaw, and one tusk at its front
    for (let x = 15; x <= 27; x += 4) { const q = R2(jp(x, 6.4)); L.rect(q[0], q[1], 2, 2, BONE[4]); }
    const a = jp(29, 8), b = jp(30.5, 3.4); L.line(a[0], a[1], b[0], b[1], BONE[5]); L.line(a[0] + 1, a[1], b[0] + 1, b[1] + 1, BONE[3]);
  }
  // the skull: a long wedge, the brow a shelf of bone, the muzzle square
  m.poly([hp(-6, -7), hp(3, -10.4), hp(12, -9.6), hp(20, -6.4), hp(31, -3.6), hp(36.4, -0.6), hp(37.4, 5), hp(34, 8.6), hp(22, 8), hp(10, 8.4), hp(3, 12.4), hp(-6, 9)], 2);
  m.edge([[2, 1]], [[2, -1]]);
  m.tPoly([hp(5, -10), hp(15, -9.4), hp(19, -5.4), hp(8, -4.4)], 1);                          // the brow
  m.tPoly([hp(8, -4.4), hp(18, -5), hp(19, -1), hp(10, 0)], -2);                               // the socket under it
  m.tEll(hp(3, 5), 6, 5, 1); m.tRib([hp(9, 1), hp(8, 8)], [2, 2], -1);                          // the cheek, the hollow before it
  m.tPoly([hp(20, -2), hp(31, 0), hp(31, 2.4), hp(20, 1)], 1);                                 // the bone of the nose
  m.bake(L, HIDE);
  // the face the mask hid: the muzzle rubbed raw, the brow torn, the lip drawn off the teeth
  if (o.bare) { m.ink(L, BLOOD, 2, (fn) => m._p([hp(19, -5.6), hp(31, -3), hp(31, 3), hp(20, 2.4)], fn)); m.ink(L, GUT, 1, (fn) => m._p([hp(7, -9.6), hp(11, -9.4), hp(10, -5)], fn), 9); for (let x = 15; x <= 31; x += 4) { const q = R2(hp(x, 7)); L.rect(q[0], q[1], 2, 2, BONE[4]); L.px(q[0], q[1] + 2, GUT[0]); } }
  // scars across the face (what the mask hid): three raw welts
  if (o.bare) for (let k = 0; k < 3; k++) { const a = hp(17 + k * 3.6, -4.6), b = hp(21 + k * 3.6, 4); L.line(a[0], a[1], b[0], b[1], GUT[1]); L.line(a[0] + 1, a[1], b[0] + 1, b[1], BLOOD[1]); }
  // the wet pad of the muzzle and the nostril; the ring through the septum
  const mz = new Mat(); mz.poly([hp(31, -3), hp(36.6, -0.6), hp(37.6, 5), hp(34, 8), hp(30.4, 3)], 3).edge([[1, 1]], [[1, -1]]); mz.bake(L, HOOF);
  { const q = R2(hp(35, 2)); L.rect(q[0] - 1, q[1] - 1, 3, 2, HOOF[0]); }
  ring(L, hp(35.4, 10.4), 3.4, 3.8, IRON, 4);
  // the eye: a coal in the socket
  { const q = R2(hp(13.4, -2.6)); L.rect(q[0] - 1, q[1] - 1, 4, 3, INK0); L.rect(q[0], q[1] - 1, 2, 2, p.blink ? HIDE[1] : FL[2]); if (!p.blink) L.px(q[0] + 1, q[1] - 1, FL[3]); }
  // the ear, laid back
  { const e = new Mat(); e.poly([hp(-3, -4.4), hp(-13, -8.4 - p.ear), hp(-11, -2.4 - p.ear * 0.5), hp(-4, 0)], 1).edge([[1, 1]], []); e.bake(L, HIDE); }
}
// the horns. near: long, swept forward, shod with an iron spike. far: broken short, capped with a riveted stub.
const HN = [[2, -8.6], [-1, -16], [5, -22.6], [18, -24.6], [31, -26.6], [42, -32]];
function horn(L, Q, S, far) {
  const hp = (a, b) => Q(S.hp(a, b)), m = new Mat();
  if (far) {
    const pts = [hp(9, -9.6), hp(8, -17), hp(13, -22)]; m.cyl(pts, [9, 8, 7.4], 2); m.edge([[1, 1]], []); m.bake(L, HORN, -1);
    const i = new Mat(); i.cyl([hp(11, -20), hp(15, -24)], [9.4, 8.4], 2, { flat: true }); i.poly([hp(12, -24.6), hp(25, -33), hp(18.4, -21.6)], 3); i.bake(L, IRON); return;
  }
  const pts = HN.map((q) => hp(q[0], q[1]));
  m.cyl(pts.slice(0, 5), [11, 10, 8.6, 7, 5], 3, { hi: 0.25, lo: 0.3 });
  m.tRib([pts[0], pts[1], pts[2]], [12, 11, 9], -1); m.tRib([mid(pts[3], pts[4], 0.3), pts[4]], [3, 2], 1);   // dark and ringed at the root, paling to the point
  m.bake(L, HORN);
  for (const [i, t] of [[0, 0.5], [1, 0.1], [1, 0.7]]) { const a = mid(pts[i], pts[i + 1], t), d = [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]], l = Math.hypot(d[0], d[1]), n = [-d[1] / l, d[0] / l]; L.line(a[0] - n[0] * 4.4, a[1] - n[1] * 4.4, a[0] + n[0] * 4.4, a[1] + n[1] * 4.4, HORN[0]); }
  const i = new Mat(); i.cyl([mid(pts[3], pts[4], 0.6), pts[4]], [7.6, 6.6], 3, { flat: true }); i.cyl([pts[4], pts[5]], [5.6, 1], 4, { hi: 0.2 }); i.bake(L, IRON);
  { const q = R2(mid(pts[3], pts[4], 0.8)); L.rect(q[0], q[1], 2, 2, IRON[6]); }
}
// the iron mask: a brow plate and a nose plate riveted edge to edge, a cheek plate under them, a toothed crest down
// the middle, a slanted slit for the eye with a dull coal behind it
function maskPlates(L, Q, S, o = {}) {
  const hp = o.at || ((a, b) => Q(S.hp(a, b))), m = new Mat(L.w, L.h);
  m.poly([hp(-5, 1), hp(8, 2.4), hp(16, 5), hp(13, 10.4), hp(4, 13), hp(-6, 9.6)], 2);                                  // cheek
  m.poly([hp(-6, -8), hp(3, -11.6), hp(13, -11), hp(20, -8), hp(28, -5.6), hp(30.6, -3), hp(29, 2.6), hp(19, 3.6), hp(8, 2), hp(-6, 0.6)], 3);   // brow and nose, one forging
  m.edge([[2, 1]], [[1, -1]]);
  m.tPoly([hp(4, -11.4), hp(15, -10.4), hp(20, -5.4), hp(7, -6.6)], 1);                                               // the shelf of the brow, standing out over the eye
  m.tRib([hp(-5, 0.8), hp(8, 2.2), hp(16, 4.8)], [1.2, 1.2, 1.2], -2); m.tRib([hp(20, -7), hp(20, 3)], [1.2, 1.2], -1);   // the seams
  // the crest: a keel down the brow with three teeth
  m.poly([hp(-3, -11), hp(22, -8.4), hp(22, -6.4), hp(-3, -8.6)], 4);
  for (const x of [0, 8, 16]) m.poly([hp(x - 1, -10.4), hp(x + 0.4, -18), hp(x + 6, -9.6)], 4);
  m.bake(L, IRON);
  // the eye slit: a slanted wedge, and the coal behind it
  m.ink(L, IRON, 0, (fn) => m._p([hp(7.6, -6.4), hp(18.6, -2.4), hp(18, 0.4), hp(9, -3)], fn), 99);
  if (!o.dead) { const q = R2(hp(13.6, -2.8)); L.rect(q[0] - 1, q[1], 3, 2, FL[1]); L.rect(q[0], q[1], 2, 1, FL[2]); }
  for (const x of [23, 26]) { const a = hp(x, -3), b = hp(x + 0.6, 1); L.line(a[0], a[1], b[0], b[1], IRON[0]); }     // breathing slots
  for (const [a, b] of [[-3.4, -4], [4, -8.6], [17, -8], [27, -1], [-3, 5], [11.6, 7]]) { const q = R2(hp(a, b)); L.rect(q[0], q[1], 2, 2, IRON[6]); L.px(q[0], q[1] + 2, IRON[1]); L.px(q[0] + 1, q[1] + 2, IRON[1]); }
  // a slash of old blood paint down the brow plate
  m.ink(L, BLOOD, 2, (fn) => m._r([hp(0, -8), hp(3.6, 0.6)], [2.2, 1.6], fn), 3);
}

// ---------------------------------------------------------------- a frame of the beast, and its layers
function body(p) {
  const F = frame(W, H, OX, OY), S = solve(p), Q = (q) => F.P(q);
  F.part((L) => horn(L, Q, S, true), {});
  F.part((L) => yoke(L, Q, S, 'far'), { sep: INK0 });
  F.part((L) => foreleg(L, Q, S, S.X([37, -47]), S.elF, S.lfF, p.fF, true), {});
  F.part((L) => hindleg(L, Q, S, S.X([-38, -55], 0), S.stF, S.lbF, p.bF, true), {});
  F.part((L) => tail(L, Q, S), { sep: HIDE[0] });
  F.part((L) => trunk(L, Q, S), { sep: INK0 });
  F.part((L) => harness(L, Q, S), {});
  F.part((L) => hindleg(L, Q, S, S.X([-48, -55], 0), S.stN, S.lbN, p.bN, false), { sep: HIDE[0] });
  F.part((L) => foreleg(L, Q, S, S.X([27, -48]), S.elN, S.lfN, p.fN, false), { sep: HIDE[0] });
  F.part((L) => collar(L, Q, S), { sep: HIDE[0] });
  F.part((L) => head(L, Q, S, { bare: true }), { sep: HIDE[0] });
  F.part((L) => yoke(L, Q, S, 'near'), { sep: INK0 });
  F.part((L) => horn(L, Q, S, false), { sep: INK0 });
  finish(F);
  const c = mid(S.lfN.mid, S.lfN.end, 0.55);
  return { F, S, snout: S.hp(39, 3), mouth: S.hp(30, 9), horn: S.hp(42, -32), head: S.hp(16, 0), eye: S.hp(13, -2), ring: S.hp(35.4, 14), collar: add(add(add(S.Hd, S.un, -6), S.nn, 15.5), [-1, 3]),
    yoke: add(S.X([31, -80]), rot([0, 17], S.fa)), yokeF: add(S.X([31, -80]), rot([12, 0], S.fa)), shk: add(c, [-5, 1]), hump: S.X([19, -85]), hoofF: [p.fN[0] + 2, -p.fN[1]], hoofB: [p.bN[0] + 2, -p.bN[1]], rump: S.X([-64, -60], 0) };
}
function mask(p) {
  const F = frame(W, H, OX, OY), S = solve(p), Q = (q) => F.P(q);
  F.part((L) => maskPlates(L, Q, S), {});
  finish(F);
  // the near horn stands in front of the mask: take its pixels out again
  const hm = new Img(W, H); horn(hm, Q, S, false); hm.outline(INK0); for (let k = 0; k < hm.d.length; k++) if (hm.d[k] >>> 24) F.img.d[k] = 0;
  return F;
}
// what burns once the mask is off: the eyes, the nostrils, the brands lit from within
function fury(p, lvl = 1) {
  const F = frame(W, H, OX, OY), S = solve(p), Q = (q) => F.P(q), L = F.img;
  const m = trunk(new Img(W, H), Q, S, { plain: true });
  brandShapes(S, Q, (x, y, k) => { if (m.i[k] > -100) L.px(x, y, FL[2]); }, m);
  { const c = mid(Q(S.X([-48, -55], 0)), Q(S.stN), 0.5); wardShape(m, c, (x, y, k) => { L.px(x, y, FL[2]); }); }
  // a hot core down the middle of every stroke: the pixels with brand on both sides
  const src = Img.from(L); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (src.a(x, y) && src.a(x - 1, y) && src.a(x + 1, y) && src.a(x, y - 1) && src.a(x, y + 1)) L.px(x, y, FL[4]);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (!src.a(x, y) && m.has(x, y) && (src.a(x - 1, y) || src.a(x + 1, y) || src.a(x, y - 1) || src.a(x, y + 1)) && ((x + y) & 1)) L.px(x, y, FL[0]);
  const e = R2(Q(S.hp(13.4, -2.6))); L.rect(e[0] - 1, e[1] - 1, 4, 3, FL[3]); L.rect(e[0], e[1] - 1, 2, 2, FL[5]); L.px(e[0] - 2, e[1], FL[1]); L.px(e[0] + 3, e[1] - 1, FL[1]);
  const n = R2(Q(S.hp(35, 2))); L.rect(n[0] - 1, n[1] - 1, 3, 2, FL[2]); L.px(n[0], n[1] - 1, FL[4]);
  return F;
}

// ---------------------------------------------------------------- poses
const breathe = (k, n) => Math.sin((k / n) * Math.PI * 2);
const IDLE = Array.from({ length: 6 }, (_, k) => { const s = breathe(k, 6), c = breathe(k + 1.5, 6); return P({ breath: 1 + s, b: [-8, -52 - (s > 0.5 ? 1 : 0)], nk: 22 - c * 1.5, hd: 44 + c * 2, tail: [c * 0.6, 0], ear: k === 4 ? 2 : 0, blink: k === 5 ? 1 : 0 }); });


// the walk: four beats, eight frames; a planted foot slides back 5 px a frame (the game moves him 5 px a frame)
function walkPose(i) {
  const leg = (ph, x0) => { const k = ((i + ph) % 8 + 8) % 8; return k < 5 ? [x0 + 10 - k * 5, 0, 0] : [x0 - 10 + (k - 4) * 5, [0, 7, 9, 5][k - 4], [0, 22, 8, -10][k - 4]]; };
  const s = Math.sin((i / 8) * Math.PI * 2), c = Math.cos((i / 8) * Math.PI * 4);
  return P({ b: [-8, -52 + (c > 0 ? 1 : 0)], pitch: s * 1.2, bN: leg(0, -53), fN: leg(6, 27), bF: leg(4, -43), fF: leg(2, 37), nk: 16 + c * 2.5, hd: 34 + c * 3, tail: [s * 1.2, 0], breath: 1 });
}
// the paw: weight back, head down, the near forefoot rakes the flags twice, a snort, then he sets himself
const PAW = [
  P({ b: [-11, -51], nk: 26, hd: 48, flex: 0.2, ear: 2, tail: [1, 0.2] }),
  P({ b: [-13, -50], pitch: 3, nk: 34, hd: 58, flex: 0.3, fN: [40, 9, -24], ear: 3, tail: [-1, 0.4] }),
  P({ b: [-13, -50], pitch: 3, nk: 36, hd: 60, flex: 0.3, fN: [17, 1, 18], ear: 3, jaw: 6, tail: [1.4, 0.5] }),
  P({ b: [-14, -50], pitch: 4, nk: 36, hd: 60, flex: 0.35, fN: [41, 10, -24], ear: 3, tail: [-1.4, 0.6] }),
  P({ b: [-14, -50], pitch: 4, nk: 38, hd: 62, flex: 0.35, fN: [16, 1, 18], ear: 3, jaw: 8, tail: [1.6, 0.6] }),
  P({ b: [-17, -48], pitch: 6, nk: 40, hd: 66, flex: 0.55, fN: [29, 0, 0], bN: [-48, 0, 0], bF: [-38, 0, 0], ear: 4, tail: [0, 0.9] }),   // set: horns level at him
];
// the gallop: gathered in the air, the hind feet strike, the reach, the forefeet strike, the fold
const GAL = [
  { b: [-8, -57], pitch: -2, flex: 1, fN: [14, 15, 30], fF: [22, 18, 30], bN: [-30, 9, -20], bF: [-22, 12, -20] },
  { b: [-8, -55], pitch: -4, flex: 0.8, fN: [22, 16, 10], fF: [32, 17, 0], bN: [-34, 2, -10], bF: [-25, 0, 0] },
  { b: [-7, -53], pitch: -5, flex: 0.2, fN: [42, 14, -30], fF: [52, 16, -34], bN: [-47, 0, 0], bF: [-38, 0, 0] },
  { b: [-6, -51], pitch: -1, flex: -0.8, fN: [54, 7, -30], fF: [62, 4, -24], bN: [-66, 0, 16], bF: [-57, 0, 10] },
  { b: [-6, -50], pitch: 3, flex: -1, fN: [56, 2, -12], fF: [62, 0, 0], bN: [-78, 10, 40], bF: [-70, 8, 36] },
  { b: [-7, -50], pitch: 6, flex: -0.5, fN: [46, 0, 0], fF: [54, 0, 0], bN: [-74, 17, 50], bF: [-66, 16, 46] },
  { b: [-8, -51], pitch: 7, flex: 0.1, fN: [30, 0, 0], fF: [40, 0, 0], bN: [-58, 18, 30], bF: [-50, 19, 26] },
  { b: [-8, -54], pitch: 3, flex: 0.7, fN: [14, 2, 24], fF: [24, 0, 12], bN: [-40, 15, 0], bF: [-32, 16, -6] },
].map((o, i) => P({ ...o, nk: 38 + Math.sin((i / 8) * Math.PI * 2) * 4, hd: 62 + Math.cos((i / 8) * Math.PI * 2) * 5, tail: [-2, 1.1 + (i & 1) * 0.15], ear: 4, breath: 1 }));
// he missed and brakes: hind feet under him, forefeet braced out
const SKID = [P({ b: [-12, -49], pitch: -5, flex: 0.7, fN: [40, 0, -10], fF: [50, 0, -10], bN: [-40, 0, 0], bF: [-30, 0, 0], nk: 8, hd: 26, tail: [2, 0.8], ear: 4 }),
  P({ b: [-12, -50], pitch: -3, flex: 0.5, fN: [38, 0, 0], fF: [48, 0, 0], bN: [-42, 0, 0], bF: [-32, 0, 0], nk: 12, hd: 30, tail: [1, 0.4], ear: 2 })];
// the wall: the head goes in, the body piles up behind it, he rocks back off it and stands with the head hanging
const CRASH = [
  P({ b: [2, -50], pitch: 9, flex: 1, nk: 30, hd: 80, fN: [36, 0, 0], fF: [46, 0, 0], bN: [-36, 8, 10], bF: [-28, 10, 10], tail: [-2, 1.2], ear: 5, jaw: 6 }),
  P({ b: [-4, -47], pitch: 4, flex: 0.6, nk: 6, hd: 20, fN: [34, 0, 0], fF: [44, 0, 0], bN: [-46, 0, 0], bF: [-36, 0, 0], tail: [2, 0.5], ear: 5, jaw: 10 }),
  P({ b: [-14, -49], pitch: -4, flex: 0.2, nk: -8, hd: 4, fN: [22, 0, 0], fF: [34, 4, 10], bN: [-58, 0, 0], bF: [-46, 0, 0], tail: [1, 0], ear: 3, jaw: 12 }),
  P({ b: [-12, -50], pitch: 1, nk: 20, hd: 52, fN: [24, 0, 0], fF: [36, 0, 0], bN: [-56, 0, 0], bF: [-45, 0, 0], jaw: 6 }),
];
const DAZE = [0, 1, 2, 3].map((k) => { const s = [0, 1, 0, -1][k]; return P({ b: [-11 + s, -49 + (k & 1)], pitch: 3, nk: 34 + s * 3, hd: 70 + s * 9, fN: [25 + s * 2, 0, 0], fF: [38, 0, 0], bN: [-55, 0, 0], bF: [-44, 0, 0], jaw: 8 - s * 3, tail: [-s, 0], blink: k === 1 ? 1 : 0, breath: 1 + s }); });
// the toss: head right down between the knees, then the horns up through everything in front, held high, and down
const TOSS = keyed([
  [8, P({}), 'io'],
  [18, P({ b: [-12, -48], pitch: 7, flex: 0.5, nk: 52, hd: 96, fN: [30, 0, 0], ear: 4, tail: [1, 0.6] }), 'out'],
  [5, P({ b: [0, -56], pitch: -9, flex: -0.5, nk: -34, hd: -40, fN: [33, 0, 0], fF: [44, 5, -20], ear: 2, jaw: 8, tail: [-1, 0.2] }), 'in'],
  [14, P({ b: [1, -57], pitch: -11, flex: -0.6, nk: -40, hd: -52, fN: [33, 0, 0], fF: [44, 3, -10], jaw: 12, tail: [-1.4, 0] }), 'io'],
  [14, P({}), 'io'],
]);
// the rear: up on the hocks, the forefeet folded high, a long held moment, and down with all his weight
const REAR = keyed([
  [8, P({ b: [-12, -50], flex: 0.5, pitch: 3, nk: 30, hd: 56 }), 'io'],
  [14, P({ b: [-27, -70], pitch: -44, flex: 0.2, nk: -30, hd: 4, fN: [22, 62, 60], fF: [32, 72, 50], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [1, 0.3], ear: 3, jaw: 8 }), 'out'],
  [20, P({ b: [-30, -73], pitch: -50, flex: 0.1, nk: -36, hd: -6, fN: [16, 70, 70], fF: [27, 82, 56], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [1.6, 0.2], ear: 4, jaw: 14 }), 'io'],
  [5, P({ b: [-2, -46], pitch: 10, flex: 0.4, nk: 30, hd: 62, fN: [40, 0, 0], fF: [50, 0, 0], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [-2, 1], ear: 5 }), 'in'],
  [16, P({ b: [-3, -44], pitch: 12, flex: 0.5, nk: 34, hd: 66, fN: [40, 0, 0], fF: [50, 0, 0], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [0, 0.4], ear: 3 }), 'io'],
  [14, P({}), 'io'],
]);
// the kick: he looks back along his flank, the quarters gather, both hind hooves go out behind, and he lands
const KICK = keyed([
  [8, P({ nk: 2, hd: 4, b: [-4, -52], pitch: 2, tail: [2, 0.6], ear: 3 }), 'io'],
  [12, P({ b: [2, -50], pitch: 7, flex: 0.9, nk: 18, hd: 40, bN: [-40, 4, 0], bF: [-30, 6, 0], tail: [1, 1], ear: 4 }), 'out'],
  [4, P({ b: [6, -53], pitch: 16, flex: -0.9, nk: 30, hd: 56, bN: [-86, 34, 80], bF: [-78, 40, 76], fN: [29, 0, 0], tail: [-2, 1.3], ear: 4, jaw: 6 }), 'in'],
  [8, P({ b: [6, -53], pitch: 15, flex: -0.8, nk: 30, hd: 56, bN: [-84, 30, 76], bF: [-76, 36, 70], fN: [29, 0, 0], tail: [-2, 1.2], jaw: 6 }), 'io'],
  [12, P({ b: [-6, -50], pitch: 2, flex: 0.3, bN: [-50, 0, 0], bF: [-40, 0, 0], tail: [1, 0.2] }), 'io'],
  [8, P({}), 'io'],
]);
// the turn: the forehand comes up off the flags, he swings round on his hocks (the game turns him at the top), and down
const TURN = [
  P({ b: [-14, -51], flex: 0.5, pitch: -4, nk: 4, hd: 16, fN: [26, 2, 0], tail: [1.4, 0.4], ear: 3 }),
  P({ b: [-22, -60], pitch: -24, flex: 0.5, nk: -8, hd: 12, fN: [22, 26, 50], fF: [32, 32, 40], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [2, 0.6], ear: 4 }),
  P({ b: [-30, -64], pitch: -36, flex: 0.6, nk: -14, hd: 10, fN: [10, 38, 60], fF: [20, 46, 50], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [2, 0.8], ear: 4, jaw: 5 }),
  P({ b: [-22, -60], pitch: -22, flex: 0.5, nk: 0, hd: 22, fN: [24, 20, 30], fF: [34, 26, 20], bN: [-48, 0, 0], bF: [-38, 0, 0], tail: [-1, 0.6], ear: 3 }),
  P({ b: [-9, -49], pitch: 4, flex: 0.2, nk: 24, hd: 46, fN: [29, 0, 0], fF: [39, 0, 0], tail: [-1, 0.2] }),
];
// the lash: he hauls the long chain round behind him (head away, low or high: that is the tell), then throws his
// forehand across and the chain goes out in front; then he drags it home
const lash = (hi) => [
  P({ b: [-12, -51], pitch: hi ? -4 : 3, flex: 0.3, nk: hi ? -8 : 30, hd: hi ? 6 : 52, tail: [1, 0.4], ear: 3 }),
  P({ b: [-17, -52], pitch: hi ? -10 : 6, flex: 0.6, nk: hi ? -24 : 44, hd: hi ? -16 : 74, fN: [22, 0, 0], tail: [2, 0.8], ear: 4, jaw: 6 }),
  P({ b: [-18, -52], pitch: hi ? -12 : 7, flex: 0.7, nk: hi ? -28 : 48, hd: hi ? -22 : 80, fN: [22, 0, 0], tail: [2.4, 0.9], ear: 4, jaw: 10 }),
  P({ b: [2, -50], pitch: hi ? -2 : 6, flex: -0.6, nk: hi ? 4 : 26, hd: hi ? 24 : 44, fN: [38, 0, 0], fF: [48, 0, 0], tail: [-2, 1.1], ear: 5, jaw: 14 }),
  P({ b: [0, -50], pitch: hi ? 0 : 5, flex: -0.4, nk: hi ? 8 : 26, hd: hi ? 28 : 46, fN: [38, 0, 0], fF: [48, 0, 0], tail: [-1, 0.6], ear: 4, jaw: 10 }),
  P({ b: [-6, -51], pitch: 1, nk: 18, hd: 38, fN: [31, 0, 0], fF: [41, 0, 0], tail: [0, 0.2] }),
];
// the fire: the head goes up and back as he draws breath, the flanks swell, then down, jaws wide, and it pours out low
const FIRE = [
  P({ b: [-12, -49], pitch: 1, nk: 6, hd: 10, breath: 2.4, flex: -0.2, fN: [33, 0, 0], fF: [44, 0, 0], bN: [-58, 0, 0], bF: [-47, 0, 0], ear: 3, jaw: 20 }),
  P({ b: [-16, -48], pitch: 2, nk: 2, hd: 6, breath: 3.6, flex: -0.3, fN: [33, 0, 0], fF: [44, 0, 0], bN: [-58, 0, 0], bF: [-47, 0, 0], ear: 4, jaw: 28, tail: [1, 0.9] }),
  P({ b: [-4, -49], pitch: 6, nk: 34, hd: 50, breath: 1, flex: -0.2, fN: [32, 0, 0], ear: 5, jaw: 22, tail: [-1, 0.8] }),
  P({ b: [-3, -48], pitch: 7, nk: 36, hd: 54, breath: 0, flex: -0.3, fN: [32, 0, 0], ear: 5, jaw: 26, tail: [-1.4, 0.9] }),
  P({ b: [-7, -50], pitch: 2, nk: 24, hd: 44, breath: 0.4, ear: 2, jaw: 8 }),
];
// the mask comes off: he reels from the blow, drives the mask at the flags twice, throws his head up as it tears
// away (the game stops drawing the mask at frame 5), and bellows
const BREAK = [
  P({ b: [-14, -51], pitch: -5, nk: -4, hd: 10, fN: [22, 0, 0], ear: 5, jaw: 6, tail: [2, 0.5] }),
  P({ b: [-6, -47], pitch: 9, flex: 0.4, nk: 50, hd: 100, fN: [31, 0, 0], ear: 5, tail: [-1, 0.9] }),
  P({ b: [-10, -52], pitch: -2, nk: 10, hd: 30, ear: 4, jaw: 5, tail: [1, 0.4] }),
  P({ b: [-5, -46], pitch: 11, flex: 0.5, nk: 54, hd: 106, fN: [32, 0, 0], ear: 5, tail: [-2, 1] }),
  P({ b: [-8, -50], pitch: 2, nk: 30, hd: 60, ear: 5, jaw: 4, tail: [0, 0.6] }),
  P({ b: [-2, -57], pitch: -12, flex: -0.5, nk: -42, hd: -58, fF: [44, 6, -20], ear: 2, jaw: 10, tail: [-2, 0.3] }),
  P({ b: [-6, -54], pitch: -6, flex: -0.2, nk: -26, hd: -22, ear: 3, jaw: 22, breath: 3, tail: [1, 0.8] }),
  P({ b: [-5, -53], pitch: -5, flex: -0.2, nk: -24, hd: -16, ear: 4, jaw: 26, breath: 2, tail: [-1, 1] }),
  P({ b: [-9, -51], pitch: 2, nk: 22, hd: 44, ear: 3, jaw: 6, tail: [0, 0.4] }),
];
// death: he reels, the knees go, he ploughs on his chest, the quarters stand a moment and then fall over, the head
// comes up once for a last breath and goes down on the flags
const DEATH = [
  P({ b: [-14, -53], pitch: -7, nk: -16, hd: -10, fN: [20, 0, 0], fF: [34, 6, 0], ear: 5, jaw: 14, tail: [2, 0.6] }),
  P({ b: [-10, -50], pitch: 2, nk: 20, hd: 50, fN: [24, 0, 0], fF: [38, 0, 0], ear: 4, jaw: 8, tail: [0, 0.3] }),
  P({ b: [-2, -40], pitch: 15, flex: 0.2, nk: 26, hd: 48, fN: [34, 0, 40], fF: [44, 0, 40], ear: 4, jaw: 6, tail: [-1, 0.6] }),            // the knees go
  P({ b: [8, -33], pitch: 22, flex: 0.2, nk: 20, hd: 30, fN: [36, 0, 70], fF: [48, 0, 70], bN: [-50, 0, 0], bF: [-40, 0, 0], jaw: 4, tail: [-2, 0.9] }),   // ploughing on his chest
  P({ b: [12, -31], pitch: 23, flex: 0.1, nk: 16, hd: 22, fN: [40, 0, 80], fF: [52, 0, 80], bN: [-48, 0, 0], bF: [-38, 0, 0], jaw: 2, tail: [-1, 0.5] }),
  P({ b: [10, -25], pitch: 6, flex: -0.2, nk: 10, hd: 18, fN: [44, 0, 85], fF: [56, 0, 85], bN: [-64, 0, 70], bF: [-52, 0, 60], jaw: 2, tail: [1, 0.2] }),   // the quarters fall
  P({ b: [9, -23], pitch: 3, flex: -0.3, nk: -14, hd: -8, fN: [44, 0, 85], fF: [56, 0, 85], bN: [-72, 0, 85], bF: [-58, 0, 80], jaw: 16, breath: 3, tail: [0, 0] }),   // the last breath
  P({ b: [9, -22], pitch: 3, flex: -0.3, nk: 24, hd: 30, fN: [44, 0, 85], fF: [56, 0, 85], bN: [-73, 0, 88], bF: [-59, 0, 82], jaw: 8, breath: 1, tail: [0, -0.1] }),
  P({ b: [9, -21], pitch: 3, flex: -0.3, nk: 38, hd: 40, fN: [44, 0, 85], fF: [56, 0, 85], bN: [-73, 0, 88], bF: [-59, 0, 82], jaw: 12, breath: 0, tail: [0, -0.2], blink: 1 }),
];

// ---------------------------------------------------------------- the things round it
function props(pk) {
  // chain links at sixteen angles over a half turn, face on (a ring) and edge on (a bar): the heavy chain and the light
  for (const [nm, sz, o] of [['lk', 9, { t: 2.4, w: 6.4 }], ['ls', 6, { t: 1.6, w: 4.4 }]]) for (const face of [0, 1]) for (let k = 0; k < 16; k++) {
    const img = new Img(20, 20), u = rot([1, 0], k * 11.25); link(img, 10, 10, u, sz, IRON.slice(0, 6), face, o); img.outline(INK0); pk.put(`${nm}${face}_${k}`, img, 10, 10, k % 4 === 0 ? 'links' : null);
  }
  // the mask struck off, turning in the air (painted again at each of eight angles), and lying on the flags
  const mk = (a, dead) => { const img = new Img(72, 72), at = (x, y) => { const v = rot([(x - 12) * HS, (y + 1) * HS], a); return [36 + v[0], 36 + v[1]]; }; maskPlates(img, null, null, { at, dead }); img.outline(INK0); return img; };
  for (let k = 0; k < 8; k++) pk.put('maskfly' + k, mk(k * 45, true), 36, 36, 'mask');
  { const img = mk(168, true); for (let y = 50; y < 72; y++) for (let x = 0; x < 72; x++) img.d[y * 72 + x] = 0; pk.put('masklie', img, 36, 50, 'mask'); }
  // dust: a puff from a hoof (4 frames), the wall of it that runs along the floor from a stomp (4)
  const blob = (img, list, R, i0) => { const m = new Mat(img.w, img.h); for (const [x, y, rx, ry] of list) m.ell([x, y], rx, ry, i0); m.edge([[2, 1]], [[2, -1]]); m.bake(img, R); };
  for (let k = 0; k < 4; k++) { const img = new Img(40, 28), n = 4 - (k > 2 ? 2 : 0); blob(img, Array.from({ length: n }, (_, j) => [10 + j * (5 + k * 1.6), 22 - k * 3 - (j & 1) * (2 + k), 5 + k - (k > 2 ? 3 : 0), 4 + k * 0.6 - (k > 2 ? 2 : 0)]), STONE, 5 - (k > 1 ? 1 : 0)); pk.put('puff' + k, img, 8, 26, 'fx'); }
  for (let k = 0; k < 4; k++) { const img = new Img(56, 40); blob(img, [[14, 34 - (k & 1), 9, 6], [22, 26 - (k & 1) * 2, 10, 9], [34, 22 + (k & 1) * 2, 10, 10 + (k >> 1)], [42, 31, 8, 8], [30, 33, 12, 6]], STONE, 5); glow(img, 12, 28, 12, [STONE[4], STONE[5]], { ry: 9 }); pk.put('dust' + k, img, 28, 38, 'fx'); }
  // breath: steam from the nostrils; and the gout of fire (a head and a body that repeats), the patch it leaves burning
  for (let k = 0; k < 4; k++) { const img = new Img(34, 22); blob(img, [[6 + k * 2, 12, 3 + k, 3 + k * 0.6], [13 + k * 4, 10 - k, 4 + k, 3 + k * 0.6], [20 + k * 3, 13 - k * 1.6, 3 + k * 0.6, 3]].slice(0, k === 3 ? 2 : 3), BONE, 3 - (k > 1 ? 1 : 0)); pk.put('steam' + k, img, 2, 12, 'fx'); }
  const fire = (img, tongues, base) => { const m = new Mat(img.w, img.h); for (const [x, w, h, lean] of tongues) m.poly(spline([[x - w, base], [x - w * 0.7, base - h * 0.5], [x + lean, base - h], [x + w * 0.6, base - h * 0.45], [x + w, base]], 4), 1);
    const m2 = new Mat(img.w, img.h); for (const [x, w, h, lean] of tongues) m2.poly(spline([[x - w * 0.6, base], [x - w * 0.4, base - h * 0.35], [x + lean * 0.6, base - h * 0.66], [x + w * 0.4, base - h * 0.3], [x + w * 0.6, base]], 4), 3);
    const m3 = new Mat(img.w, img.h); for (const [x, w, h] of tongues) m3.ell([x, base - 1], w * 0.36, h * 0.2, 4);
    m.bake(img, FL); m2.bake(img, FL); m3.bake(img, FL); };
  for (let k = 0; k < 4; k++) { const img = new Img(48, 34); fire(img, [[8, 8, 14 + (k & 1) * 4, 5], [22, 9, 20 - (k & 1) * 5, 7], [36, 8, 15 + ((k >> 1) & 1) * 5, 6], [15 + k * 5, 5, 26, 9]], 33); pk.put('gout' + k, img, 0, 33, 'flames'); }
  for (let k = 0; k < 4; k++) { const img = new Img(34, 30); fire(img, [[8, 6, 12 + (k & 1) * 5, -2], [17, 7, 20 - (k & 1) * 6 + (k >> 1) * 3, 2 - k], [26, 6, 11 + ((k + 1) & 1) * 6, 2]], 29); pk.put('burn' + k, img, 17, 29, 'flames'); }
  for (let k = 0; k < 3; k++) { const img = new Img(24, 14); fire(img, [[6 + k * 5, 6, 9 - k * 2, 5], [14 + k * 3, 5, 6 - k, 4]].slice(0, k === 2 ? 1 : 2), 11); pk.put('snort' + k, img, 2, 9, 'flames'); }
  // stones of the vault: three shapes, faceted; the crack that opens where one will fall (4 frames); its mark on the floor
  for (let k = 0; k < 3; k++) { const img = new Img(34, 30), m = new Mat(34, 30); m.poly([[4 + k, 9], [13, 3 + k], [27, 5], [30 - k, 19], [17, 26 - k], [5, 20]], 4).edge([[2, 1], [5, 0]], [[3, -1]]); m.tPoly([[13, 3 + k], [27, 5], [22, 12], [12, 11]], 1); m.tPoly([[5, 20], [12, 11], [17, 26 - k]], -1); m.bake(img, STONE); img.outline(INK0); pk.put('stone' + k, img, 17, 15, 'fx'); }
  for (let k = 0; k < 4; k++) { const img = new Img(44, 16), c = STONE[0]; const z = (x0, y0, x1, y1) => { img.line(x0, y0, x1, y1, c); img.line(x0, y0 + 1, x1, y1 + 1, c); };
    z(22, 0, 20, 4 + k); if (k > 0) { z(20, 4 + k, 12 - k * 2, 6 + k * 2); z(22, 2, 28 + k * 2, 5 + k * 2); } if (k > 1) { z(28 + k * 2, 5 + k * 2, 34 + k * 2, 4 + k); z(12 - k * 2, 6 + k * 2, 8 - k, 3 + k * 2); } if (k > 2) { img.rect(19, 5, 5, 4, c); z(24, 8, 26, 13); }
    pk.put('crack' + k, img, 22, 0, 'fx'); }
  { const img = new Img(40, 8); for (let x = 0; x < 40; x++) for (let y = 0; y < 7; y++) { const d = Math.abs(x - 19.5) / 20; if (d < 1 - (6 - y) * 0.13 && bayer(x, y) < 0.95 - d * 0.6 - (6 - y) * 0.08) img.px(x, y, FL[y > 4 ? 2 : y > 2 ? 1 : 0]); } pk.put('fglow', img, 0, 7, 'fx'); }
  { const img = new Img(40, 6); for (let x = 0; x < 40; x++) for (let y = 0; y < 5; y++) { const d = Math.abs(x - 19.5) / 20; if (d < 1 - y * 0.16 && bayer(x, y) < 0.9 - d * 0.7) img.px(x, y + 1, BLOOD[y < 2 ? 4 : 3]); } pk.put('mark', img, 20, 5, 'fx'); }
  // the capstan: an oak drum hooped in iron, its head squared for the bars, the pawl ring at its foot; its bars
  // through it, the near one snapped where he broke loose; the hawser chain goes up from the drum into the vault
  { const img = new Img(170, 76), cx = 85, m = new Mat(170, 76);
    m.poly([[cx - 22, 20], [cx + 22, 20], [cx + 26, 66], [cx - 26, 66]], 3); m.poly([[cx - 26, 8], [cx + 26, 8], [cx + 26, 20], [cx - 26, 20]], 4); m.poly([[cx - 32, 64], [cx + 32, 64], [cx + 34, 75], [cx - 34, 75]], 2);
    for (let x = cx - 16; x <= cx + 16; x += 8) m.tRib([[x, 21], [x + (x - cx) * 0.14, 64]], [1.4, 1.4], -1);
    m.tPoly([[cx + 8, 20], [cx + 22, 20], [cx + 26, 66], [cx + 12, 66]], 1); m.tPoly([[cx - 22, 20], [cx - 12, 20], [cx - 16, 66], [cx - 26, 66]], -1);
    m.cyl([[cx - 84, 15], [cx - 26, 14]], [6, 7], 3); m.cyl([[cx + 26, 14], [cx + 58, 15]], [7, 6], 3); m.poly([[cx + 58, 12], [cx + 66, 10], [cx + 62, 14], [cx + 68, 17], [cx + 58, 18]], 3);
    m.edge([[1, 1]], [[1, -1]]); m.bake(img, WOOD);
    const i = new Mat(170, 76); for (const y of [26, 56]) i.poly([[cx - 24 - (y > 40 ? 2 : 0), y], [cx + 24 + (y > 40 ? 2 : 0), y], [cx + 24 + (y > 40 ? 2 : 0), y + 4], [cx - 24 - (y > 40 ? 2 : 0), y + 4]], 3);
    i.poly([[cx - 27, 6], [cx + 27, 6], [cx + 27, 9], [cx - 27, 9]], 4); for (let x = cx - 30; x < cx + 30; x += 10) i.poly([[x, 64], [x + 6, 60], [x + 8, 64]], 3);
    i.edge([[1, 1]], []); i.bake(img, IRON); for (const x of [cx - 18, cx, cx + 18]) for (const y of [27, 57]) img.rect(x, y, 2, 2, IRON[6]);
    img.outline(INK0); pk.put('capstan', img, 85, 75, 'set'); }
  { const img = new Img(12, 32); for (let y = 2; y < 32; y += 7) { link(img, 6, y + 1, [0, 1], 8, IRON.slice(0, 5), 1, { t: 2, w: 5.4 }); link(img, 6, y + 5, [0, 1], 6, IRON.slice(0, 5), 0, { t: 2 }); } pk.put('hawser', img, 6, 0, 'set'); }
  // a gallery beam: oak, flush with the arena's ledges (64 px; tiled), and the iron bracket that carries it, let into the wall
  { const img = new Img(66, 26), m = new Mat(66, 26); m.poly([[0, 1], [64, 1], [64, 8], [0, 8]], 3); m.tPoly([[0, 1], [64, 1], [64, 3], [0, 3]], 1); m.tPoly([[0, 6], [64, 6], [64, 8], [0, 8]], -1); for (const x of [21, 43]) m.tRib([[x, 1], [x, 8]], [1, 1], -2); m.bake(img, WOOD);
    for (const x of [9, 51]) img.rect(x + 1, 3, 2, 2, IRON[5]); img.outline(INK0); pk.put('beam', img, 1, 1, 'set');
    const br = new Img(20, 26), i = new Mat(20, 26); i.poly([[2, 8], [6, 8], [6, 24], [2, 24]], 2); i.poly([[6, 9], [17, 9], [6, 21]], 3); i.tPoly([[7, 10], [13, 10], [7, 17]], -2); i.edge([[1, 1]], []); i.bake(br, IRON); br.outline(INK0); pk.put('bracket', br.crop(0, 9, 20, 17), 2, -8, 'set'); }
}

export function pack() {
  const pk = new Pack('barbican'), keys = ['snout', 'mouth', 'horn', 'head', 'eye', 'ring', 'collar', 'yoke', 'yokeF', 'shk', 'hump', 'hoofF', 'hoofB', 'rump'];
  const put = (name, poses, durs, loop = false) => {
    const bodies = poses.map((p, i) => ({ ...body(p), dur: Array.isArray(durs) ? durs[i] : durs })), ms = poses.map((p, i) => ({ F: mask(p), dur: bodies[i].dur })), fs = poses.map((p, i) => ({ F: fury(p), dur: bodies[i].dur }));
    pk.anim(name, bodies, loop, keys, { noSheet: true }); pk.anim('mask_' + name, ms, loop, [], { noSheet: true }); pk.anim('fury_' + name, fs, loop, [], { noSheet: true });
    bodies.forEach((f, i) => { const c = new Img(W, H); c.blit(f.F.img, 0, 0); c.blit(ms[i].F.img, 0, 0); pk.row(name).items.push({ img: c, ox: OX, oy: OY, name: i + ':' + f.dur }); });
    bodies.forEach((f, i) => { const c = new Img(W, H); c.blit(f.F.img, 0, 0); c.blit(fs[i].F.img, 0, 0); pk.row(name + ' (mask off)').items.push({ img: c, ox: OX, oy: OY, name: i + ':' + f.dur }); });
  };
  put('idle', IDLE, [14, 12, 12, 14, 12, 12], true);
  put('walk', Array.from({ length: 8 }, (_, i) => walkPose(i)), 7, true);
  put('paw', PAW, [12, 10, 10, 10, 10, 18]);
  put('charge', GAL, 3, true);
  put('skid', SKID, [14, 12]);
  put('crash', CRASH, [7, 8, 12, 12]);
  put('daze', DAZE, 11, true);
  put('toss', [0, 8, 17, 26, 29, 31, 38, 45, 52].map((t) => TOSS.at(t)), [8, 11, 11, 2, 3, 14, 7, 7, 6]);
  put('rear', [0, 8, 15, 22, 34, 42, 45, 47, 56, 63, 70].map((t) => REAR.at(t)), [8, 7, 7, 12, 8, 2, 3, 12, 7, 7, 6]);
  put('kick', [0, 8, 14, 20, 22, 24, 32, 38, 44].map((t) => KICK.at(t)), [9, 9, 8, 2, 2, 8, 7, 7, 6]);
  put('turn', TURN, [8, 7, 8, 7, 8]);
  put('lashlo', lash(false), [10, 12, 10, 4, 14, 12]);
  put('lashhi', lash(true), [10, 12, 10, 4, 14, 12]);
  put('fire', FIRE, [16, 24, 6, 8, 12]);
  put('break', BREAK, [14, 9, 10, 9, 10, 8, 14, 14, 16]);
  put('death', DEATH, [16, 14, 10, 12, 16, 16, 30, 16, 60]);
  props(pk);
  return pk;
}
// he has been painted again (21 December 2026): what the game reads is barbican_new.mjs's sheet, with this file's props
// (dust, breath, fire, stones, the gallery beams). OLDBULL=1 bakes the figure above instead.
export const packNow = () => packNew(Pack, props);
export const bake = () => { const r = (process.env.OLDBULL ? pack() : packNow()).bake(); return { ...r, atlas: close(r.atlas) }; };
// his sheet, packed close (shelves run past 2048 px): each picture into the free oblong it fits best, the largest first
function close(A) {
  return { items: A.items, build() {
    const W = 2048, at = new Map(); let free = [[0, 0, W, 2000]], H = 0;
    for (const it of [...A.items].sort((a, b) => b.img.w * b.img.h - a.img.w * a.img.h)) {
      const w = it.img.w + 1, h = it.img.h + 1; let b = null, s = 1e9, l = 1e9; for (const r of free) if (r[2] >= w && r[3] >= h) { const p = Math.min(r[2] - w, r[3] - h), q = Math.max(r[2] - w, r[3] - h); if (p < s || p === s && q < l) { s = p; l = q; b = r; } }
      if (!b) throw new Error('the Bull no longer fits one sheet of 2048 px: fewer keys, or split him'); const [x, y] = b, cut = []; at.set(it, [x, y]); H = Math.max(H, y + it.img.h);
      for (const r of free) { const [a, c, d, e] = r; if (x >= a + d || x + w <= a || y >= c + e || y + h <= c) { cut.push(r); continue; } if (x > a) cut.push([a, c, x - a, e]); if (x + w < a + d) cut.push([x + w, c, a + d - x - w, e]); if (y > c) cut.push([a, c, d, y - c]); if (y + h < c + e) cut.push([a, y + h, d, c + e - y - h]); }
      const holds = (o, r) => r[0] >= o[0] && r[1] >= o[1] && r[0] + r[2] <= o[0] + o[2] && r[1] + r[3] <= o[1] + o[3]; free = cut.filter((r, i) => !cut.some((o, j) => i !== j && holds(o, r) && (j < i || !holds(r, o))));
    }
    const img = new Img(W, H), frames = {}; for (const it of A.items) { const [x, y] = at.get(it), m = { ...it.meta }; delete m.ox; delete m.oy; img.blit(it.img, x, y); frames[it.name] = { x, y, w: it.img.w, h: it.img.h, ox: it.ox, oy: it.oy, ...m }; }
    return { img, frames };
  } };
}
export { body, mask, fury, P, solve };
