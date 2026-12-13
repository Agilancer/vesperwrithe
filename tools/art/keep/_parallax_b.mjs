// The Castle Keep's parallax strips, part B: the household's rooms. ROSTER
//   tapestry_hunt   224 opaque  three hung tapestries of a hunt: a horn-blower with hounds, a horned white beast, an archer among trees
//   tapestry_court  224 opaque  three hung tapestries: a siege, a coronation under a canopy, a ranked array of pikes and standards
//   oven_arches     224 opaque  the kitchens' brick wall: a bread oven aglow, one shut under its iron door, a baker's open hearth; pans on a rail; peels
//   buttery_racks   224 opaque  the buttery: a diamond wine rack, casks on a cradle, shelves of jugs, hams hung from a beam
//   chandelier_row  240 opaque  three iron-hoop chandeliers of different size hung from a beam over a dark panelled wall (hoops edge-on)
//   clerestory_night 208 opaque a thick wall of tall windows opening on night, a moon, cloud bands, stone benches below
//   stair_turret    240 opaque  two round stair turrets on a curtain of ashlar: the slit lights climb in a spiral, corbelled tops, arched doors
//   office_corridor 224 opaque  the Seneschal's corridor: doors with brass plates, a pigeonhole cabinet, a shelf of ledgers, hung lamps
//   damask_hangings 224 opaque  oxblood damask hung between gilded pilasters, swagged and tasselled, a bell at each swag
//   chain_swags     224 opaque  an iron-bossed arcade wall with swags of heavy chain and bells hung at the dips
//   hound_kennels   224 opaque  four arched kennel bays, a chained mastiff in each (sitting, lying, standing, snarling), straw underfoot
//   rib_bays        256 opaque  vaulting responds, wall-ribs with gilded bosses, paired lancets with different glass, a stone bench
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Lt, Bn, Gl, GR, GG, Mi, Cl, Rg, Wx, Mb, HP, bayer, ashlar, bricks, boards, planksH, beam, post, strap, brace, stroke, lancet, roundArch, segArch, inside, ring, quarry, drape, bell, chainV, flame, torch, lamp, shaft, heater, plinth, cornice, pool, shade, sink, rect } from './_parallax_kit.mjs';
const Gn = E.grass;
// a scene painted onto a grid of [ramp, tone] then woven into hanging cloth
export class Sc { constructor(w, h) { this.w = w; this.h = h; this.g = new Array(w * h).fill(null); }
  p(x, y, R, b) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.g[y * this.w + x] = [R, b]; }
  rect(x, y, w, h, R, b) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, R, b); }
  poly(pts, R, b, lt = 1) { let y0 = 1e9, y1 = -1e9; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; if ((a[1] <= yc && c[1] > yc) || (c[1] <= yc && a[1] > yc)) xs.push(a[0] + (yc - a[1]) / (c[1] - a[1]) * (c[0] - a[0])); } xs.sort((m, n) => m - n); for (let k = 0; k + 1 < xs.length; k += 2) { const xa = Math.round(xs[k]), xb = Math.round(xs[k + 1]); for (let x = xa; x < xb; x++) this.p(x, y, R, b + (x >= xb - 1 && xb - xa > 2 ? lt : 0)); } } }
  ell(cx, cy, rx, ry, R, b) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.p(x, y, R, b + (u > 0.4 ? 1 : 0)); } }
  line(x0, y0, x1, y1, R, b, w = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2); for (let s = 0; s <= n; s++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n; for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) this.p(Math.floor(x + i - (w - 1) / 2), Math.floor(y + j - (w - 1) / 2), R, b); } } }
// a head with hair, brow, eyes, nose, mouth and (optionally) a beard: a person, not an egg
export function face(S, x, cy, u, o = {}) { const hc = o.hair || E.bark, hb = o.hb ?? 1.6, r = Math.round, bw = Math.max(2, r(1.5 * u));
  S.ell(x, cy - 0.5 * u, 3.3 * u, 3.6 * u, hc, hb); S.ell(x + 0.35 * u, cy + 0.6 * u, 2.8 * u, 3.0 * u, HP.skin, 2.4);
  if (o.beard) S.poly([[x - 2.4 * u, cy + 1.8 * u], [x + 3.2 * u, cy + 1.8 * u], [x + 2.6 * u, cy + 4.4 * u], [x + 0.6 * u, cy + 5.4 * u], [x - 1.6 * u, cy + 4.2 * u]], hc, hb + 0.4);
  S.rect(r(x - 1.7 * u), r(cy - 0.3 * u), bw, 1, hc, hb); S.rect(r(x + 0.7 * u), r(cy - 0.3 * u), bw, 1, hc, hb);
  S.p(r(x - 1.0 * u), r(cy + 0.5 * u), Dp, 0); S.p(r(x + 1.6 * u), r(cy + 0.5 * u), Dp, 0);
  S.p(r(x + 2.7 * u), r(cy + 1.4 * u), HP.skin, 3.6); S.p(r(x + 2.2 * u), r(cy + 2.0 * u), HP.skin, 0.8);
  S.rect(r(x + 0.2 * u), r(cy + 2.7 * u), Math.max(2, r(1.4 * u)), 1, o.beard ? Dp : HP.skin, o.beard ? 0 : 0.6); }
// scaled polygon: points in a unit drawn 24 long, facing right, feet at y 0
const SP = (S, pts, x, yb, s, R, b) => S.poly(pts.map(([a, c]) => [x + a * s, yb + c * s]), R, b);
const HOUND = [[[2, -10], [16, -11], [20, -8], [17, -4], [5, -4], [1, -7]], [[16, -11], [21, -15], [27, -14], [28, -12], [23, -10], [19, -8]], [[20, -15], [22, -19], [24, -15]], [[15, -5], [18, -5], [23, -1], [21, 0]], [[12, -5], [14, -5], [16, 0], [13, 0]], [[3, -5], [7, -5], [4, 0], [1, 0]], [[6, -5], [8, -5], [11, -1], [9, 0]], [[1, -9], [-4, -13], [-5, -12], [0, -7]]];
export const hound = (S, x, yb, s, R, b) => HOUND.forEach((p) => SP(S, p, x, yb, s, R, b));
// a stag in side view facing right, feet at (x, yb): a deer's long neck, deep chest, slim waist, haunch, hocked hind legs, a small head, antlers
const STAG = [[[-22, -32], [-14, -35], [-2, -34], [10, -34], [18, -32], [22, -26], [20, -19], [10, -16], [-1, -18], [-11, -16], [-19, -18], [-23, -24]],
  [[-23, -32], [-14, -37], [-5, -30], [-6, -17], [-15, -13], [-22, -20]],
  [[16, -33], [23, -46], [30, -52], [34, -47], [27, -31], [21, -22]],
  [[29, -52], [37, -56], [45, -49], [47, -45], [41, -44], [33, -43], [30, -47]], [[31, -53], [29, -60], [35, -55]], [[-23, -30], [-27, -33], [-26, -27]]];
const STAG_LEGS = [[[14, -20], [19, -20], [18, -10], [19, 0], [16, 0], [15, -10]], [[8, -19], [12, -19], [11, -9], [12, 0], [9, 0], [8, -9]],
  [[-20, -26], [-9, -22], [-10, -13], [-6, -7], [-5, 0], [-9, 0], [-12, -8], [-17, -15]], [[-12, -24], [-5, -22], [-6, -12], [-3, -6], [-2, 0], [-6, 0], [-9, -7], [-11, -14]]];
export function stag(S, x, yb, s, R, b) { STAG_LEGS.forEach((p, i) => SP(S, p, x, yb, s, R, b - (i % 2 ? 1 : 0.2))); STAG.forEach((p, i) => SP(S, p, x, yb, s, R, b + (i === 1 ? -0.4 : 0)));
  S.p(x + 46 * s, yb - 45 * s, Dp, 0); S.p(x + 36 * s, yb - 50 * s, Dp, 0);
  const line = (a, c, w = 1) => S.line(x + a[0] * s, yb + a[1] * s, x + c[0] * s, yb + c[1] * s, Bn, 3.2, w);
  const beam = [[34, -54], [31, -64], [30, -73], [33, -82]]; for (let i = 0; i + 1 < beam.length; i++) line(beam[i], beam[i + 1], 2); line([31, -64], [40, -69]); line([30, -73], [22, -78]); line([30, -73], [38, -80]); line([33, -82], [30, -90]); line([33, -82], [38, -88]); line([31, -58], [24, -64]); }
export function man(S, x, yb, h, coat, hat, o = {}) { const u = h / 30; S.poly([[x - 3 * u, yb - 14 * u], [x + 3 * u, yb - 14 * u], [x + 4 * u, yb], [x + 1 * u, yb], [x, yb - 7 * u], [x - 1 * u, yb], [x - 4 * u, yb]], coat, 1.2); S.poly([[x - 4 * u, yb - 24 * u], [x + 4 * u, yb - 24 * u], [x + 5 * u, yb - 12 * u], [x - 5 * u, yb - 12 * u]], coat, 2); face(S, x, yb - 27 * u, u * 0.95, o); if (hat) S.poly([[x - 3.6 * u, yb - 28 * u], [x, yb - 34 * u], [x + 3.6 * u, yb - 28 * u]], hat, 2.4);
  if (o.horn) { S.line(x + 3 * u, yb - 20 * u, x + 10 * u, yb - 26 * u, Gd, 3, 2); S.ell(x + 12 * u, yb - 28 * u, 3 * u, 2 * u, Gd, 3); } if (o.spear) S.line(x + 6 * u, yb - 2, x + 9 * u, yb - 44 * u, Wd, 3); if (o.bow) { for (let a = -1.2; a < 1.2; a += 0.1) S.p(x + 8 * u + Math.cos(a) * 9 * u - 7 * u, yb - 20 * u + Math.sin(a) * 12 * u, Wd, 3); S.line(x + 2 * u, yb - 32 * u, x + 2 * u, yb - 8 * u, Rg, 3); S.line(x + 2 * u, yb - 20 * u, x + 14 * u, yb - 20 * u, Wd, 2); } }
export function tap(T, x, y, w, h, paint, o = {}) { const S = new Sc(w, h); paint(S, w, h); const field = o.field || Gn;
  drape(T, x, y, w, h, field, 1.4, { rod: true, hem: 'straight', fw: 6, seed: o.seed || 3, sw: 34, dev: (i, j) => { const t = 5; if (i < 2 || i >= w - 2 || j < 2 || j >= h - 2) return [Gd, 1.6]; if (i < 4 || i >= w - 4 || j < 4 || j >= h - 4) return [CP, 1.6]; if (i < t + 4 || i >= w - t - 4 || j < t + 4 || j >= h - t - 4) return [Gd, 2.2 - ((i + j) % 6 < 2 ? 1 : 0)]; return S.g[j * w + i] || [field, 1.4]; } });
  for (const bx of [x + 6, x + w - 8]) for (let j = 0; j < 6; j++) T.px(bx, y - 1 - j + 0, at(Ir, 3)); }
export const tree = (S, x, yb, h, R, b) => { S.rect(x - 1, yb - h * 0.4, 3, h * 0.4, Wd, 2); S.ell(x, yb - h * 0.62, h * 0.26, h * 0.34, R, b); S.ell(x - 2, yb - h * 0.8, h * 0.18, h * 0.22, R, b + 1); };
// 11. a hunt in three tapestries
export function tapestryHunt() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 91 }); beam(T, 0, 6, W, 4, Ir, 2); const L = new Tx(224);
  tap(L, 6, 14, 150, 150, (S, w, h) => { S.rect(10, h - 30, w - 20, 22, Gn, 2.4); tree(S, 22, 120, 60, Gn, 2.6); tree(S, 128, 124, 70, Gn, 2.2); man(S, 66, 118, 52, CP, CP, { horn: 1 }); hound(S, 84, 120, 1.0, Ea, 4); hound(S, 30, 128, 0.8, Ea, 3.4); S.ell(34, 36, 5, 5, Gd, 3); for (let i = 0; i < 4; i++) S.line(26 + i * 6, 30 + (i & 1) * 2, 28 + i * 6, 26 + (i & 1) * 2, Gd, 3); }, { seed: 3 });
  tap(L, 178, 14, 150, 150, (S, w, h) => { S.rect(10, h - 30, w - 20, 22, Gn, 2.6); const x = 66, yb = 120;
      stag(S, x - 12, yb + 2, 1.0, Bn, 3);
      tree(S, 20, 124, 54, Gn, 3); hound(S, 110, 126, 0.8, Ea, 4); }, { seed: 5 });
  tap(L, 350, 14, 150, 150, (S, w, h) => { S.rect(10, h - 30, w - 20, 22, Gn, 2.2); tree(S, 24, 120, 76, Gn, 2.4); tree(S, 128, 122, 64, Gn, 2.8); tree(S, 100, 118, 50, Gn, 3); man(S, 60, 120, 56, Gn, null, { bow: 1 }); S.poly([[60, 112], [66, 108], [64, 116]], Gd, 3); for (let i = 0; i < 3; i++) { S.ell(106 + i * 7, 50 - i * 5, 2, 1.4, Bn, 3); S.line(102 + i * 7, 50 - i * 5, 98 + i * 7, 48 - i * 5, Bn, 2.4); } }, { seed: 7 });
  T.lay(L, { dx: -3, dy: 4, d: 2 }); for (const x of [166, 340, 6]) { torch(T, x + 2, 120, { h: 8 }); pool(T, x + 2, 128, 40, 60, 3); }
  plinth(T, 196, 224, Wd, 2); for (let x = 0; x < W; x += 32) linenfoldLite(T, x, 202, 32, 22); sink(T, 0, 20, 2); return T; }
function linenfoldLite(T, x0, y0, w, h) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(x, y, w - 1 - x, h - 1 - y); T.px(x0 + x, y0 + y, at(Wd, e === 0 ? 0 : e === 1 ? (x > w / 2 ? 2 : 0) : 1 + ((x - 3) % 5 > 2 ? 1 : 0))); } }
// 12. a siege, a coronation, a rank of standards
export function tapestryCourt() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 93 }); beam(T, 0, 6, W, 4, Ir, 2); const L = new Tx(224);
  tap(L, 6, 14, 150, 150, (S, w, h) => { S.rect(10, h - 28, w - 20, 20, Ea, 3); S.rect(40, 50, 70, 70, St, 3); for (const x of [34, 100]) { S.rect(x, 30, 18, 92, St, 3.6); for (let i = 0; i < 3; i++) S.rect(x + i * 7 - 1, 26, 4, 5, St, 3.6); S.rect(x + 6, 50, 3, 10, Dp, 0); S.poly([[x, 26], [x + 9, 8], [x + 18, 26]], CP, 2.4); }
    for (let i = 0; i < 5; i++) S.rect(46 + i * 14, 44, 8, 6, St, 3.6); S.poly([[62, 122], [62, 88], [70, 80], [78, 88], [78, 122]], Dp, 0); for (const lx of [24, 122]) { S.line(lx, 124, lx + 14, 56, Wd, 3, 2); S.line(lx + 4, 124, lx + 18, 56, Wd, 3, 2); for (let r = 0; r < 6; r++) S.line(lx + 1 + r * 2.4, 114 - r * 12, lx + 5 + r * 2.4, 114 - r * 12, Wd, 3, 1); } S.line(70, 20, 70, 10, Wd, 3); S.poly([[70, 8], [84, 11], [70, 15]], Gd, 3); }, { seed: 9, field: Sk });
  tap(L, 178, 14, 150, 150, (S, w, h) => { S.rect(10, 6, w - 20, 100, CP, 1); for (let i = 0; i < 6; i++) S.rect(18 + i * 22, 12, 8, 3, Gd, 2.6); S.poly([[36, 108], [36, 52], [60, 24], [90, 24], [114, 52], [114, 108], [104, 108], [104, 56], [86, 34], [64, 34], [46, 56], [46, 108]], Gd, 2.6);
    const x = 75; S.poly([[x - 10, 124], [x - 7, 62], [x + 7, 62], [x + 10, 124]], CP, 3); S.poly([[x - 16, 80], [x - 7, 62], [x - 7, 90]], CP, 2.4); S.poly([[x + 16, 80], [x + 7, 62], [x + 7, 90]], CP, 2.4); face(S, x, 52, 2.0, { hair: Ste, hb: 2.4, beard: 1 }); S.rect(x - 6, 40, 12, 4, Gd, 3); for (let i = 0; i < 4; i++) S.rect(x - 6 + i * 4, 36, 2, 4, Gd, 3.6); S.rect(x - 2, 66, 4, 30, Bn, 3.6);
    for (const [ax, c] of [[34, Ir], [116, Ir]]) { S.poly([[ax - 7, 124], [ax - 4, 70], [ax + 4, 70], [ax + 7, 124]], c, 2.4); face(S, ax, 62, 1.7, { hair: [E.bark, Rg][ax > 60 ? 0 : 1] === Rg ? Rg : E.bark, hb: 1.6, beard: ax > 60 }); } S.line(26, 70, 24, 40, Wd, 3, 2); S.poly([[24, 40], [24, 28], [32, 34]], Gd, 3); }, { seed: 11, field: CP });
  tap(L, 350, 14, 150, 150, (S, w, h) => { S.rect(10, h - 26, w - 20, 18, Ea, 3); for (let i = 0; i < 9; i++) { const x = 16 + i * 14, top = 30 + (i * 37 % 5) * 10; S.line(x, 128, x, top, Wd, 3, 1); S.poly([[x - 2, top + 8], [x, top], [x + 2, top + 8]], Ste, 3); if (i % 3 === 1) { S.poly([[x, top + 8], [x + 14, top + 12], [x, top + 26]], [CP, Gd, Gn][(i / 3) | 0], 2.4); } S.ell(x, 112, 4, 4.5, Ste, 2.4); S.rect(x - 4, 116, 9, 18, Rg, 2); } }, { seed: 13, field: Gn });
  T.lay(L, { dx: -3, dy: 4, d: 2 }); for (const x of [166, 340, 6]) { torch(T, x + 2, 120, { h: 8 }); pool(T, x + 2, 128, 40, 60, 3); }
  plinth(T, 196, 224, Wd, 2); for (let x = 0; x < W; x += 32) linenfoldLite(T, x, 202, 32, 22); sink(T, 0, 20, 2); return T; }

export const disc = (T, cx, cy, r, R, b, o = {}) => T.ellipse(cx, cy, r, r, (x, y, u, v) => at(R, b + (u * 0.5 - v * 0.7 > 0.35 ? 1 : u * 0.5 - v * 0.7 < -0.45 ? -1 : 0)));
// 13. the kitchens' brick wall: ovens
export function ovenArches() { const T = new Tx(224); bricks(T, 0, 0, W, 224, Hl, 1, { bw: 16, bh: 6, seed: 3 }); ashlar(T, 0, 0, W, 40, Hl, 1, { seed: 4 });
  const L = new Tx(224); beam(L, 0, 36, W, 5, Ir, 2);
  for (let k = 0; k < 3; k++) { const cx = 64 + k * 170 + (k === 2 ? 4 : 0), w = 64;
    // the oven's body: a heavy brick block on a stone plinth
    for (let y = 100; y < 212; y++) for (let x = cx - 70; x < cx + 70; x++) { const e = Math.min(x - (cx - 70), cx + 69 - x, y - 100); L.px(x, y, at(Ea, 4 + (x > cx + 50 ? 1 : 0) - (e < 1 ? 2 : 0) + (y === 100 ? 2 : 0) - ((y - 100) % 6 === 5 ? 1.4 : 0))); }
    const mouth = roundArch(cx, 158, 21), mo = roundArch(cx, 158, 21, 6); inside(L, mo, cx - 28, 126, cx + 28, 196, (x, y) => at(Ea, 3.4 - (x < cx - 20 ? 1 : 0)));
    if (k === 0) inside(L, mouth, cx - 22, 130, cx + 22, 196, (x, y) => { const d = Math.hypot((x - cx) / 22, (y - 196) / 40); return at(Fl, d < 0.5 ? 2.6 : d < 0.8 ? 1.6 : 0.4); });
    if (k === 1) { inside(L, mouth, cx - 22, 130, cx + 22, 196, (x, y) => at(Ir, 2 + (x > cx + 6 ? 1 : 0) - (y < 138 ? 1 : 0))); for (let y = 140; y < 196; y += 12) strap(L, cx - 22, y, cx + 22, y + 3, Ir, 3); L.rect(cx + 8, 164, 5, 5, at(Ir, 4)); }
    if (k === 2) { inside(L, mouth, cx - 22, 130, cx + 22, 196, (x, y) => at(Dp, 0)); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) disc(L, cx - 14 + i * 14, 186 - j * 0 - 0, 5, Wd, 2); flame(L, cx, 192, 20, 5); for (let i = 0; i < 3; i++) L.rect(cx - 16 + i * 14, 188, 12, 4, at(Wd, 2 + (i === 1 ? 1 : 0))); }
    L.rect(cx - 36, 121, 72, 7, at(Hl, 3.4)); L.rect(cx - 36, 121, 72, 1, at(Hl, 5)); L.rect(cx - 36, 127, 72, 1, at(Hl, 1)); L.rect(cx - 12, 199, 24, 9, at(Ir, 1.6)); L.rect(cx - 10, 200, 20, 7, at(Ir, 2.6)); L.rect(cx - 10, 200, 20, 1, at(Ir, 4)); L.rect(cx - 1, 202, 3, 3, at(Ir, 4.6));
    L.rect(cx - 74, 98, 148, 4, at(Hl, 5)); L.rect(cx - 74, 98, 148, 1, at(Hl, 6)); L.rect(cx - 74, 208, 148, 16, at(Hl, 3)); L.rect(cx - 74, 208, 148, 2, at(Hl, 5)); }
  // peels leaning on the wall, pans on the rail
  for (const [x, d] of [[132, 1], [304, -1]]) { for (let j = 0; j < 74; j++) { L.px(x + Math.round(j * 0.06 * d), 130 + j, at(Wd, 3)); L.px(x + 1 + Math.round(j * 0.06 * d), 130 + j, at(Wd, 4)); } for (let j = 0; j < 14; j++) L.rect(x - 7 + Math.round(4 * d), 118 + j, 16, 1, at(Wd, 3 + (j < 2 ? 1 : 0))); }
  for (let x = 20; x < W; x += 36) { const k = (x / 36) | 0, r = 6 + (k % 3); L.line(x, 41, x, 44, at(Ir, 3)); if (k % 4 === 3) { L.rect(x - 1, 41, 3, 22, at(Ir, 3)); L.rect(x - 4, 62, 9, 8, at(Ir, 2)); L.rect(x - 4, 62, 9, 1, at(Ir, 4)); } else { L.rect(x, 41, 2, 8, at(Ir, 3)); L.rect(x - 2, 47, 3, 2, at(Ir, 3)); L.rect(x + 1, 47, 3, 2, at(Ir, 4)); for (let q = -r + 2; q <= r - 2; q++) L.px(x + q, 50 + Math.round(Math.abs(q) * 0.4), at(Ir, 3)); L.rect(x - r - 1, 52, 2 * r + 3, 2, at(Bz, 4.4)); disc(L, x, 54 + r, r, Bz, 3.2); L.rect(x - r, 54 + r - 1, 2 * r, 1, at(Bz, 2)); } }
  T.lay(L, { dx: -3, dy: 3, d: 1 }); pool(T, 64, 160, 90, 70, 3); pool(T, 404, 190, 70, 40, 2); sink(T, 0, 30, 2); plinth(T, 216, 224, Hl, 1); return T; }
// 14. the buttery
export function butteryRacks() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 5 }); const L = new Tx(224);
  beam(L, 0, 14, W, 10, Wd, 3);
  // a: diamond wine rack of bottle ends
  { const x0 = 8, y0 = 36, w = 112, h = 148; L.rect(x0, y0, w, h, at(Wd, 1)); for (let y = 0; y < h; y += 14) for (let x = 0; x < w; x += 14) { const cx = x0 + x + 7 + ((y / 14) % 2 ? 7 : 0); if (cx > x0 + w - 6 || cx < x0 + 6) continue; disc(L, cx, y0 + y + 8, 5, (x + y) % 3 ? E.grass : Ea, (x + y) % 3 ? 1.6 : 2.4); if ((x + y / 14) % 4 < 1) L.px(cx + 1, y0 + y + 7, at(Mb, 6)); }
    for (let k = -h; k < w; k += 14) { L.line(x0 + Math.max(0, k), y0 + Math.max(0, -k), x0 + Math.min(w - 1, k + h), y0 + Math.min(h - 1, h - (k > 0 ? 0 : 0)), at(Wd, 3)); } L.rect(x0 - 3, y0 - 3, w + 6, 4, at(Wd, 4)); L.rect(x0 - 3, y0 + h - 1, w + 6, 4, at(Wd, 2)); L.rect(x0 - 3, y0, 3, h, at(Wd, 3)); L.rect(x0 + w, y0, 3, h, at(Wd, 4)); }
  // b: two casks on a cradle, a tap
  { const cx = 196; for (const [dy, w] of [[150, 64], [112, 56]]) { for (let y = 0; y < 38; y++) { const t = y / 37, bw = Math.round(w / 2 - 3 + Math.sin(t * Math.PI) * 3); for (let x = -bw; x <= bw; x++) { const u = x / bw; L.px(cx + x, dy + y - 0, at(Wd, 3 + (u > 0.45 ? 1 : u < -0.5 ? -1 : 0) - (y < 2 || y > 35 ? 1 : 0) - ((Math.abs(x) > bw - 2) ? 0 : 0))); } }
      for (const hy of [6, 17, 31]) for (let y = dy + hy - 0, x = -w / 2; x < w / 2; x++) { const t = (hy) / 37, bw = Math.round(w / 2 - 3 + Math.sin(t * Math.PI) * 3); if (Math.abs(x) <= bw) L.px(cx + x, dy + hy, at(Ir, 2 + (x > 0 ? 1.4 : 0))); } }
    L.rect(cx - 40, 188, 80, 8, at(Wd, 2)); L.rect(cx - 40, 188, 80, 1, at(Wd, 4)); for (const s of [-1, 1]) brace(L, cx + s * 34, 196, cx + s * 40, 222, 6, Wd, 2); L.rect(cx - 3, 168, 7, 3, at(Bz, 3)); L.rect(cx - 1, 171, 3, 6, at(Bz, 2)); L.rect(cx - 3, 176, 8, 2, at(Bz, 4)); }
  // c: shelves of jugs and tankards
  { const x0 = 262, w = 120; for (const sy of [78, 128, 178]) { L.rect(x0, sy, w, 5, at(Wd, 3)); L.rect(x0, sy, w, 1, at(Wd, 5)); for (let i = 0; i < 7; i++) { const jx = x0 + 6 + i * 16 + (sy === 128 ? 4 : 0), t = (i + sy) % 3; const R = [Ea, Bz, Wd][(i + sy / 50 | 0) % 3];
      if (t === 0) { L.poly([[jx - 4, sy], [jx - 5, sy - 8], [jx - 3, sy - 12], [jx - 2, sy - 16], [jx + 2, sy - 16], [jx + 3, sy - 12], [jx + 5, sy - 8], [jx + 4, sy]], (x) => at(R, 2 + (x > jx + 1 ? 1 : 0))); L.rect(jx + 5, sy - 11, 2, 7, at(R, 3)); }
      else if (t === 1) { L.rect(jx - 3, sy - 11, 7, 11, at(Ir, 2)); L.rect(jx + 1, sy - 11, 3, 11, at(Ir, 3)); L.rect(jx + 4, sy - 9, 2, 5, at(Ir, 3)); L.rect(jx - 3, sy - 11, 7, 1, at(Ir, 4)); }
      else { disc(L, jx, sy - 7, 7, R, 2.4); L.rect(jx - 2, sy - 17, 5, 4, at(R, 2)); } } }
    for (const x of [x0 - 3, x0 + w]) L.rect(x, 66, 3, 122, at(Wd, 2)); }
  // d: hams on a beam
  { const hx = [410, 434, 458, 482]; L.rect(398, 40, 104, 6, at(Wd, 3)); L.rect(398, 40, 104, 1, at(Wd, 5)); for (const x of [398, 496]) { L.rect(x, 40, 6, 24, at(Wd, 2)); } hx.forEach((x, i) => { const len = 16 + (i % 2) * 8; chainV(L, x, 46, 58, Rg, 2.4); L.line(x, 46, x, 58, at(Rg, 2)); L.poly([[x - 7, 58], [x + 7, 58], [x + 9, 58 + len * 0.5], [x + 4, 58 + len], [x - 3, 58 + len], [x - 8, 58 + len * 0.5]], (px, py) => at(CP, 1.4 + (px > x + 2 ? 1 : 0) + (py > 58 + len - 3 ? -1 : 0))); L.rect(x - 2, 58 + len, 5, 3, at(Bn, 2)); }); for (let i = 0; i < 5; i++) { L.rect(404 + i * 18, 118, 4, 38, at(Rg, 2)); L.rect(402 + i * 18, 156, 8, 10, at(Ea, 3)); } L.rect(398, 114, 104, 4, at(Wd, 3)); }
  T.lay(L, { dx: -3, dy: 3, d: 1 }); pool(T, 196, 140, 70, 70, 2); pool(T, 322, 100, 70, 70, 2); sink(T, 0, 30, 2); plinth(T, 216, 224, Hl, 1); return T; }
// 15. iron-hoop chandeliers, edge-on, hung by chains that meet at a ring on a beam
export function chandelierRow() { const T = new Tx(240); planksH(T, 0, 0, W, 240, Dp, 1, { ph: 8, seed: 3 }); for (let x = 0; x < W; x += 64) { T.rect(x + 2, 40, 2, 200, at(Dp, 0)); } ashlar(T, 0, 150, W, 240, Dp, 2, { seed: 8 }); const L = new Tx(240);
  beam(L, 0, 0, W, 16, Wd, 2, { s: 1 }); for (let x = 0; x < W; x += 64) { L.rect(x + 20, 16, 4, 6, at(Ir, 3)); }
  const ch = (cx, y, w, k) => { const hy = y + 40; L.rect(cx - 2, 16, 4, 5, at(Ir, 3)); L.ellipse(cx, 24, 4, 4, (x, yy, u, v) => (Math.hypot(u, v) > 0.45 ? at(Ir, 3 + (u > 0 ? 1 : 0)) : 0)); chainV(L, cx, 28, y, Ir, 3);
    for (let i = 0; i < 3; i++) L.ellipse(cx, y + 2, 4, 4, (x, yy, u, v) => (Math.hypot(u, v) > 0.5 ? at(Ir, 3) : 0));
    for (const s of [-1, 1]) { const n = Math.ceil(Math.hypot(w / 2, hy - y - 4)); for (let i = 0; i <= n; i++) { const x = cx + s * w / 2 * i / n, yy = y + 4 + (hy - y - 4) * i / n; L.rect(Math.round(x), Math.round(yy), 2, 2, at(Ir, i % 4 < 2 ? 2 : 4)); } }
    for (let x = -w / 2; x <= w / 2; x++) { L.px(cx + x, hy, at(Ir, 4)); L.px(cx + x, hy + 1, at(Ir, 3)); L.px(cx + x, hy + 2, at(Ir, 2)); L.px(cx + x, hy + 3, at(Ir, 1)); }
    const n = Math.round(w / 12); for (let i = 0; i <= n; i++) { const x = Math.round(cx - w / 2 + i * w / n); L.rect(x - 1, hy - 8, 3, 8, at(Ir, 3)); L.rect(x - 3, hy - 2, 7, 2, at(Ir, 4)); flame(L, x, hy - 8, 7, 2); }
    for (let i = 0; i < n; i++) { const x = Math.round(cx - w / 2 + (i + 0.5) * w / n); for (let j = 0; j < 8 + (i % 2) * 4; j++) L.px(x, hy + 4 + j, at(Ir, 3)); L.rect(x - 2, hy + 4 + 8 + (i % 2) * 4, 5, 3, at(Ir, 3)); }
    for (let j = 0; j < 18; j++) { L.px(cx, hy + 4 + j, at(Ir, 3)); L.px(cx + 1, hy + 4 + j, at(Ir, 2)); } disc(L, cx, hy + 24, 4, Gd, 3); };
  ch(70, 70, 92, 0); ch(232, 56, 64, 1); ch(398, 78, 110, 2);
  T.lay(L, { dx: -3, dy: 3, d: 1 }); for (const [x, y, rx] of [[70, 112, 70], [232, 96, 50], [398, 120, 80]]) pool(T, x, y, rx, 64, 3, { under: true });
  plinth(T, 228, 240, Dp, 3, { slab: 40 }); return T; }
// 16. clerestory over a night: moon and cloud bands through tall windows
export function clerestoryNight() { const T = new Tx(208); ashlar(T, 0, 0, W, 208, Hl, 2, { seed: 11 });
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, ys = 52, hw = 17, o = lancet(cx, ys, hw);
    inside(T, o, cx - hw, 0, cx + hw, 130, (x, y) => { const t = y / 130; let c = at(Sk, 2 + t * 3.4); if (k === 3) { if (Math.hypot(x - (cx + 8), y - 56) < 11) c = at(E.moon, 2.4 + (x > cx + 3 ? 0.8 : 0)); } const cb = (hash(k, 1, 4) * 40 | 0); if (y > 80 + (k % 3) * 8 && y < 90 + (k % 3) * 8) c = at(Cl, 2 + (x > cx ? 1 : 0)); if (y >= 90 + (k % 3) * 8 && y < 94 + (k % 3) * 8 && x < cx + 4 + k % 4) c = at(Cl, 1); return c; });
    for (const my of [78, 104]) for (let x = cx - hw; x < cx + hw; x++) if (o(x, my)) T.px(x, my, at(Ir, 1)); T.rect(cx, 30, 1, 100, at(Ir, 1)); T.px(cx - 1, 50, at(Ir, 1));
    ring(T, 'lancet', cx, ys, hw, 7, 132, Hl, 3, { seed: 12 + k }); for (let x = cx - hw - 7; x < cx + hw + 7; x++) { T.px(x, 130, at(Hl, 6)); T.px(x, 131, at(Hl, 5)); T.px(x, 132, at(Hl, 3)); T.px(x, 133, at(Hl, 1)); } }
  for (let x = 0; x < W; x += 32) { T.rect(x + 2, 150, 28, 8, at(Hl, 4)); T.rect(x + 2, 150, 28, 1, at(Hl, 6)); T.rect(x + 4, 158, 24, 50, at(Hl, 2)); }
  cornice(T, 0, Hl, 3); plinth(T, 196, 208, Hl, 2, { slab: 32 }); sink(T, 0, 30, 2); sink(T, 150, 208, 1, false); return T; }
// 17. two round stair turrets on a curtain of ashlar
export function stairTurret() { const T = new Tx(240); ashlar(T, 0, 0, W, 240, Hl, 1, { seed: 14 });
  const turret = (cx, w, k) => { const x0 = cx - w / 2; for (let y = 16; y < 240; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w, cu = Math.cos((u - 0.5) * Math.PI * 0.95); const band = u < 0.12 ? -1 : u < 0.3 ? 0 : u < 0.58 ? 1 : u < 0.84 ? 2 : u < 0.94 ? 1 : 0; const ry = (y - 16) % 8; T.px(x0 + x, y, at(Hl, 2 + band + (ry === 0 ? 0.8 : 0) - (ry === 7 ? 2 : 0) - ((x + ((y - 16) >> 3) * 5) % 14 === 0 ? 1 : 0))); }
    // the corbelled top: five stepped rings
    for (let j = 0; j < 5; j++) for (let x = -2 - (4 - j); x < w + 2 + (4 - j); x++) T.px(x0 + x, 16 - 4 + j - 0 + 0, 0);
    for (let j = 0; j < 12; j++) { const g = j < 6 ? j : 6, hw = w / 2 + 1 + 0; for (let x = -g; x < w + g; x++) T.px(x0 + x, 4 + j, at(Hl, 3 + (x > w * 0.6 ? 1 : x < w * 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 11 ? 2 : 0) + ((x + j * 3) % 6 === 0 ? -1 : 0))); }
    // slit lights climbing round the turret: centre to right, to left, in a spiral
    const n = 6; for (let i = 0; i < n; i++) { const y = 30 + i * 24, ph = (i / 3.5) * Math.PI, off = Math.sin(ph) * (w * 0.34), sx = Math.round(cx + off), sw = Math.abs(Math.cos(ph)) * 1.2 + 1; T.rect(sx - 1, y, Math.max(2, Math.round(sw + 1)), 14, at(Dp, 0)); T.rect(sx - 1, y - 1, Math.max(2, Math.round(sw + 1)), 1, at(Hl, 5)); if (i === 2 || i === 5) T.rect(sx - 1, y + 4, 2, 7, at(Fl, 1.2)); }
    // an arched door at the foot
    const o = roundArch(cx, 182, 14); inside(T, roundArch(cx, 182, 14, 5), cx - 20, 160, cx + 20, 240, (x, y) => (o(x, y) ? at(Wd, 2 + ((x - cx) % 6 === 0 ? -1 : 0) + (x > cx + 5 ? 1 : 0)) : at(Hl, 4 + (x < cx - 10 ? -1 : 0)))); for (const y of [182, 218]) strap(T, cx - 14, y, cx + 14, y + 3, Ir, 3); T.rect(cx + 7, 208, 3, 3, at(Ir, 4)); for (let j = 0; j < 4; j++) T.rect(cx - 21 - j, 232 + j * 2 - 0, 42 + j * 2, 2, at(Hl, 4 - j * 0.5)); };
  turret(96, 92, 0); turret(352, 68, 1);
  // between them, a stair window and a lit lancet
  quarry(T, lancet(230, 130, 7), 223, 90, 238, 150, Gl, 2, { seed: 4 }); ring(T, 'lancet', 230, 130, 7, 4, 152, Hl, 3, { seed: 3 }); quarry(T, lancet(470, 120, 6), 464, 90, 477, 150, GR, 2, { seed: 5 }); ring(T, 'lancet', 470, 120, 6, 4, 150, Hl, 3, { seed: 6 });
  torch(T, 162, 104, { h: 8 }); pool(T, 162, 112, 38, 50, 2); sink(T, 0, 24, 2); plinth(T, 230, 240, Hl, 2, { slab: 40 }); return T; }

// 18. the Seneschal's corridor
export function officeCorridor() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 21 }); for (let x = 0; x < W; x += 32) linenfoldLite(T, x, 160, 32, 56); beam(T, 0, 152, W, 8, Wd, 4); const L = new Tx(224);
  const door = (cx, k) => { const o = segArch(cx, 106, 22, 12); inside(L, segArch(cx, 106, 22, 12, 6), cx - 28, 88, cx + 28, 216, (x, y) => (o(x, y) ? at(Wd, 2 + (k ? ((x - cx + 22) % 11 < 1 ? -1 : 0) : ((y - 100) % 14 === 0 ? -1 : 0)) + (x > cx + 12 ? 1 : 0)) : at(Hl, 5 - (x < cx - 20 ? 2 : 0) - (y < 96 ? 1 : 0))));
    if (k) { for (let y = 112; y < 214; y += 10) for (const x of [cx - 16, cx + 14]) L.rect(x, y, 2, 2, at(Ir, 4)); strap(L, cx - 22, 120, cx + 22, 124, Ir, 3); strap(L, cx - 22, 192, cx + 22, 196, Ir, 3); } else { L.rect(cx - 16, 122, 32, 70, at(Wd, 1)); for (let i = 0; i < 2; i++) L.rect(cx - 12 + i * 14, 128, 10, 24, at(Wd, 2.6 + i * 0.4)); for (let i = 0; i < 2; i++) L.rect(cx - 12 + i * 14, 158, 10, 28, at(Wd, 2.6 + i * 0.4)); }
    L.rect(cx - 7, 90 + 0, 14, 8, at(Bz, 4)); L.rect(cx - 7, 90, 14, 1, at(Bz, 6)); L.rect(cx - 5, 93, 10, 2, at(Bz, 2)); L.rect(cx + 14, 150, 4, 4, at(Bz, 4)); for (let j = 0; j < 3; j++) L.rect(cx - 25 - j, 216 + j, 50 + j * 2, 1, at(Hl, 5 - j)); };
  door(52, 0); door(370, 1);
  // pigeonholes
  { const x0 = 130, y0 = 56, c = 8, r = 6; L.rect(x0, y0, c * 14 + 4, r * 20 + 4, at(Wd, 2)); L.rect(x0, y0, c * 14 + 4, 2, at(Wd, 4)); for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) { const hx = x0 + 2 + i * 14, hy = y0 + 2 + j * 20; L.rect(hx, hy, 12, 18, at(Dp, 0)); L.rect(hx, hy, 12, 1, at(Wd, 1)); const f = (i * 3 + j * 5) % 7; if (f < 4) { for (let q = 0; q <= (f % 3); q++) { L.rect(hx + 2 + q * 3, hy + 11, 3, 7, at(Mb, 5 + (q % 2) * 0.4)); L.px(hx + 3 + q * 3, hy + 13, at(CP, 3)); } } else if (f === 4) { L.rect(hx + 2, hy + 10, 8, 8, at(Lt, 2)); L.rect(hx + 3, hy + 12, 6, 1, at(Gd, 3)); } } L.rect(x0 - 3, y0 + r * 20 + 4, c * 14 + 10, 3, at(Wd, 3)); }
  // ledger shelf
  { const x0 = 272, w = 68; for (const sy of [90, 130, 170]) { L.rect(x0, sy, w, 4, at(Wd, 3)); L.rect(x0, sy, w, 1, at(Wd, 5)); let x = x0 + 3; let q = 0; while (x < x0 + w - 6) { const bw = 5 + (q % 3) * 2, bh = 22 + ((q * 7 + sy) % 4) * 4, R = [Ea, CP, Lt, Gn][(q + sy / 40) % 4 | 0]; L.rect(x, sy - bh, bw, bh, at(R, 2)); L.rect(x + bw - 2, sy - bh, 2, bh, at(R, 3)); L.rect(x, sy - bh + 3, bw, 1, at(Gd, 2.6)); L.rect(x, sy - 4, bw, 1, at(Gd, 2.6)); x += bw; q++; } } for (const x of [x0 - 3, x0 + w]) L.rect(x, 54, 3, 126, at(Wd, 2)); }
  // lamps on brackets
  for (const x of [112, 350, 452]) { for (let j = 0; j < 8; j++) L.px(x, 88 + j, at(Ir, 3)); for (let i = 0; i < 8; i++) L.px(x + i, 88, at(Ir, 3)); lamp(L, x + 8, 96, { len: 6 }); }
  drape(L, 452 - 10, 120, 20, 60, CP, 2, { rod: true, trim: true, hem: 'swallow', tail: 6, seed: 3 }); bell(L, 452, 142, Gd, -0.2);
  T.lay(L, { dx: -3, dy: 3, d: 1 }); for (const x of [120, 358, 460]) pool(T, x, 120, 36, 50, 3); sink(T, 0, 30, 2); plinth(T, 216, 224, Hl, 1); return T; }
// 19. oxblood damask between gilt pilasters
export function damaskHangings() { const T = new Tx(224); const L = new Tx(224);
  const bays = [40, 152, 292, 412], BW = [112, 140, 120, 140]; for (let k = 0; k < 4; k++) { const x0 = bays[k] + 12, w = BW[k] - 24;
    for (let y = 14; y < 196; y++) for (let x = 0; x < w; x++) { const i = x, j = y - 14, f = ((i + Math.round(Math.sin(j / 30 + k) * 1.4)) % 7 + 7) % 7; let t = 1.4 + (f < 2 ? -1 : f > 4 ? 1 : 0);
      const px = (i % 26) - 13, py = ((j + (Math.floor(i / 26) % 2 ? 26 : 0)) % 52) - 26, d = Math.abs(px) * 1.6 + Math.abs(py) * 0.8; if (d < 14 - (Math.abs(px) < 3 ? 0 : 3) && d > 8) t += 0.8; if (d < 5) t += 1; L.px(bays[k] + 12 + i, y, at(CP, t + (j < 3 ? -1 : 0))); }
    // the swag: scalloped valance with gold fringe and a bell at each dip
    for (let x = 0; x < w; x++) { const dip = Math.round(8 * Math.sin(((x + 0.5) / w) * Math.PI)); for (let y = 8; y < 14 + dip; y++) L.px(x0 + x, y, at(CP, 2 + ((x % 9) < 2 ? -1 : (x % 9) > 5 ? 1 : 0) + (y > 12 + dip - 3 ? -1 : 0))); L.px(x0 + x, 14 + dip, at(Gd, 3)); if (x % 3 === 0) { L.px(x0 + x, 15 + dip, at(Gd, 2)); L.px(x0 + x, 16 + dip, at(Gd, 2.6)); } }
    bell(L, x0 + w / 2, 18 + 5, Gd, 0);
    // the gilt pilaster each side: fluted, a capital, a plinth
    for (const px of [bays[k], bays[k] + BW[k] - 12]) { for (let y = 8; y < 204; y++) for (let x = 0; x < 12; x++) { const u = x / 12; L.px(px + x, y, at(Gd, 1.2 + (u < 0.15 ? -1 : u < 0.3 ? 0 : u < 0.6 ? 0.6 : u < 0.85 ? 1.2 : 0.5) + (x % 4 === 3 ? -0.8 : 0))); } L.rect(px - 2, 8, 16, 6, at(Gd, 2.4)); L.rect(px - 2, 8, 16, 1, at(Gd, 3.4)); L.rect(px - 2, 200, 16, 6, at(Gd, 1.8)); L.rect(px - 2, 200, 16, 1, at(Gd, 2.8)); } }
  // the swags hide the top; a dado of black marble and a tasselled cord
  fillT(T, 0, 0, W, 224, (x, y) => at(Dp, 1));
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (let y = 196; y < 224; y++) for (let x = 0; x < W; x++) { const e = y - 196; T.px(x, y, at(Mb, e === 0 ? 3 : e < 3 ? 2 : ((x + (e > 12 ? 16 : 0)) % 32 < 1 ? 0 : 1))); }
  for (const x of [72, 328]) pool(T, x, 100, 70, 80, 2); sink(T, 0, 20, 2); return T; }
const fillT = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!(T.get(x, y) >>> 24)) T.px(x, y, fn(x, y)); };
// 20. swags of heavy chain between iron bosses, a bell at each dip
export function chainSwags() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Dp, 3, { seed: 31 }); const L = new Tx(224);
  beam(L, 0, 18, W, 12, Ir, 2); for (let x = 0; x < W; x += 64) { disc(L, x + 32, 30, 7, Ir, 3.4); L.ellipse(x + 32, 30, 2, 2, at(Gd, 3)); }
  for (let k = 0; k < 8; k++) { const xa = k * 64 + 32, xb = xa + 64, dip = [44, 62, 38, 70, 52, 34, 66, 48][k]; const pts = []; for (let x = xa; x <= xb; x++) { const t = (x - xa) / 64; pts.push([x, 30 + dip * 4 * t * (1 - t)]); }
    pts.forEach(([x, y], i) => { const on = Math.floor(i / 3) % 2 === 0; if (on) { L.rect(x - 1, Math.round(y) - 1, 3, 3, at(Ir, 3.6)); L.px(x, Math.round(y) - 1, at(Ir, 5)); } else { L.rect(x - 1, Math.round(y), 3, 2, at(Ir, 1.4)); } });
    const mx = xa + 32, my = 30 + dip; for (let j = 0; j < 12 + (k % 3) * 6; j++) { const on = Math.floor(j / 3) % 2 === 0; L.rect(mx - 1, my + 2 + j, 2, 1, at(Ir, on ? 4 : 1.6)); } const by = my + 14 + (k % 3) * 6; if (k % 3 === 0) bell(L, mx, by, Bz, 1.4); else if (k % 3 === 1) { L.rect(mx - 6, by, 13, 3, at(Ir, 3)); for (let j = 0; j < 8; j++) L.rect(mx - 6 + j * 2, by + 3, 2, 4 + (j % 2) * 2, at(Ir, 2.6)); } else { disc(L, mx, by + 5, 5, Ir, 3); L.rect(mx - 1, by - 1, 2, 2, at(Ir, 3)); } }
  T.lay(L, { dx: -3, dy: 3, d: 1 }); for (const x of [72, 264, 424]) { torch(T, x, 150, { h: 8 }); pool(T, x, 160, 44, 64, 3); } plinth(T, 208, 224, Dp, 3, { slab: 32 }); sink(T, 0, 20, 2); return T; }

// a mastiff in side view, facing right, feet at (x, yb); pose sit | lie | stand | snarl; s scales (1 = about 36 long)
export function mastiff(T, x, yb, pose, s, R, b) { const P = (pts, t = b) => T.poly(pts.map(([a, c]) => [x + a * s, yb + c * s]), (px, py) => at(R, t + (px > x + 8 * s ? 0.6 : 0)));
  const head = (dx, dy, open) => { P([[dx, dy], [dx + 3, dy - 7], [dx + 9, dy - 8], [dx + 14, dy - 3], [dx + 15, dy], [dx + 9, dy + (open ? 0 : 3)], [dx + 3, dy + 4]]); P([[dx + 3, dy - 7], [dx + 2, dy - 12], [dx + 8, dy - 8]], b - 1);
    if (open) { P([[dx + 9, dy + 1], [dx + 15, dy + 1], [dx + 13, dy + 6], [dx + 8, dy + 5]], b - 1.4); for (let i = 0; i < 3; i++) T.px(x + (dx + 10 + i * 2) * s, yb + (dy + 2) * s, at(Bn, 3.4)); }
    T.px(x + (dx + 8) * s, yb + (dy - 4) * s, at(Fl, 1.6)); T.px(x + (dx + 9) * s, yb + (dy - 4) * s, at(Fl, 2.2)); };
  if (pose === 'sit') { P([[-6, 0], [-9, -8], [-5, -16], [3, -22], [10, -27], [14, -28], [18, -24], [18, 0]]); P([[14, -22], [20, -22], [20, 0], [14, 0]], b - 0.4); P([[10, -27], [14, -35], [20, -35], [20, -27]]); head(12, -33, false); P([[-8, -2], [-15, -4], [-15, -1], [-8, 0]], b - 1); }
  if (pose === 'lie') { P([[-10, 0], [-10, -8], [-2, -13], [14, -13], [19, -8], [19, 0]]); head(16, -11, false); P([[18, 0], [32, 0], [32, -4], [18, -4]], b - 0.4); P([[-10, -4], [-17, -2], [-17, 0], [-10, 0]], b - 1); }
  if (pose === 'stand' || pose === 'snarl') { const lo = pose === 'snarl'; P([[-9, -22], [0, -24], [12, -24], [19, -22], [21, -16], [18, -9], [12, -11], [5, -14], [-2, -14], [-9, -15]]); P([[-10, -21], [-3, -25], [3, -19], [2, -11], [-4, -7], [-10, -12]], b - 0.4);
    P([[-3, -10], [2, -10], [1, -5], [2, 0], [-2, 0], [-3, -5]], b - 0.8); P([[1, -10], [5, -10], [5, -5], [6, 0], [2, 0], [3, -5]], b - 0.4); P([[9, -12], [12, -12], [12, 0], [8, 0]], b - 0.8); P([[13, -13], [18, -13], [17, 0], [13, 0]], b - 0.2);
    P([[15, -24], [21, -25], [24, -19], [20, -13]]); head(19, lo ? -17 : -23, lo); P([[-9, -21], [-16, -25], [-17, -23], [-9, -18]], b - 1); } }
// 21. four kennel bays, a chained mastiff in each
export function houndKennels() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 41 }); const L = new Tx(224);
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 38, ys = 112, y1 = 214, o = roundArch(cx, ys, hw);
    inside(T, o, cx - hw, 60, cx + hw, y1, (x, y) => at(Dp, 0)); ashlar(T, cx - hw, 150, cx + hw, y1, Dp, 1, { seed: 51 + k }); inside(T, (x, y) => !o(x, y), cx - hw, 150, cx + hw, y1, () => 0);
    for (let y = 150; y < y1; y++) for (let x = cx - hw; x < cx + hw; x++) if (!o(x, y)) T.px(x, y, T.get(x, y)); }
  // re-cut: paint the aisle by hand again so the openings are dark behind the dogs
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 38, o = roundArch(cx, 112, hw); inside(T, o, cx - hw, 60, cx + hw, 214, (x, y) => (y > 150 ? at(Dp, 1 + ((y - 150) % 8 === 7 ? -1 : 0)) : at(Dp, 0)));
    inside(T, (x, y) => o(x, y) && y > 192, cx - hw, 192, cx + hw, 214, (x, y) => at(Rg, 1.4 + (hash(x >> 2, y >> 1, k) < 0.4 ? 0.8 : 0) + (y < 194 ? 0.6 : 0)));
    ring(T, 'round', cx, 112, hw, 8, 214, Hl, 3, { seed: 60 + k });
    const pose = ['sit', 'lie', 'stand', 'snarl'][k], s = [1.5, 1.4, 1.45, 1.4][k]; const dx = cx + [-10, -6, -14, -12][k], yb = 206;
    mastiff(L, dx, yb, pose, s, Ea, 3 + (k % 2 ? 0.4 : 0));
    // ring in the wall and the chain to his collar
    const rx = cx + 42, ry = 176; L.rect(rx - 3, ry - 6, 7, 3, at(Ir, 3)); L.rect(rx - 1, ry - 3, 3, 2, at(Ir, 2)); L.ellipse(rx, ry + 1, 4, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.45 ? at(Ir, 3.6) : 0)); const cxk = dx + (pose === 'lie' ? 22 : 12) * s, cyk = yb + (pose === 'sit' ? -27 : pose === 'lie' ? -12 : pose === 'stand' ? -17 : -12) * s;
    for (let i = 0; i <= 20; i++) { const t = i / 20, x = Math.round(rx + (cxk - rx) * t), y = Math.round(ry + (cyk - ry) * t + Math.sin(t * Math.PI) * 14); L.rect(x, y, 2, 2, at(Ir, Math.floor(i / 2) % 2 ? 4 : 2)); } }
  T.lay(L, { dx: -2, dy: 2, d: 0 });
  for (const x of [128, 384]) { for (let j = 0; j < 10; j++) T.px(x, 70 + j, at(Ir, 3)); torch(T, x, 52, { h: 8 }); pool(T, x, 70, 40, 52, 2); }
  plinth(T, 214, 224, Hl, 2, { slab: 40 }); sink(T, 0, 30, 2); return T; }
// 22. vaulting responds and wall-ribs: gilded bosses, paired lancets with different glass, a stone bench
export function ribBays() { const T = new Tx(256); ashlar(T, 0, 0, W, 256, Hl, 2, { seed: 71 }); const L = new Tx(256);
  const glass = [[Gl, GR], [GR, Gl], [GG, Gl], [Gl, GG]];
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, bx = k * 128;
    // the wall-rib: a pointed arch spanning the bay, springing from the responds
    const rib = lancet(cx, 70, 52), rib2 = lancet(cx, 70, 52, 7); inside(T, rib2, cx - 60, 0, cx + 60, 150, (x, y) => (rib(x, y) ? at(Hl, 1) : 0));
    inside(T, rib, cx - 52, 0, cx + 52, 150, (x, y) => at(Hl, 2 - (x < cx - 40 ? 0 : 0) + ((y % 8) === 7 ? -1 : 0))); ring(T, 'lancet', cx, 70, 52, 7, 150, Hl, 4, { seed: 80 + k });
    // paired lancets
    for (const s of [-1, 1]) { const lx = cx + s * 17, o = lancet(lx, 120, 11); inside(T, lancet(lx, 120, 11, 5), lx - 16, 70, lx + 16, 190, (x, y) => (o(x, y) ? 0 : at(Hl, 4 - (x < lx - 8 ? 1 : 0)))); quarry(T, o, lx - 11, 90, lx + 12, 190, glass[k][s > 0 ? 1 : 0], 2, { seed: 5 + k * 2 + (s > 0 ? 1 : 0) }); }
    disc(T, cx, 62, 9, Hl, 3); T.ellipse(cx, 62, 5, 5, at(Hl, 2)); bell(T, cx, 58, Gd, 0.2);
    // shafts of the respond, capital at the springing, a corbel under
    shaft(L, bx, 70, 200, 12, Hl, 3, { cap: 8, base: 0 }); L.rect(bx - 12, 200, 24, 6, at(Hl, 3)); L.rect(bx - 12, 200, 24, 1, at(Hl, 5)); for (let j = 0; j < 14; j++) L.rect(bx - 6 + (j > 6 ? 1 : 0), 206 + j, 12 - Math.floor(j / 2.3), 1, at(Hl, 3 - (j > 8 ? 1 : 0))); }
  for (let x = 0; x < W; x++) { T.px(x, 198, at(Hl, 6)); T.px(x, 199, at(Hl, 5)); for (let y = 200; y < 206; y++) T.px(x, y, at(Hl, 4 - (y > 203 ? 1 : 0))); }
  T.lay(L, { dx: -2, dy: 2, d: 1 }); ashlar(T, 0, 206, 0, 256, Hl, 2); for (let y = 218; y < 256; y++) for (let x = 0; x < W; x++) if (!(T.get(x, y) >>> 24) || y > 218) { } 
  plinth(T, 244, 256, Hl, 2, { slab: 48 }); for (const x of [64, 320]) { torch(T, x + 64, 120, { h: 8 }); pool(T, x + 64, 130, 44, 60, 2); } sink(T, 0, 40, 2); return T; }
