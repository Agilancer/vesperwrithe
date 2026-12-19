// The Gallowswood's trees, each species a designed shape (never one trunk repeated): the coppiced hazel and hedgerow of
// the wood's edge, the great oaks (buttressed, hollow, shelved with fungus), the alders and weeping willows of the
// river, the wind-bent thorn and the hanging tree of Gallows Hill, birch and yew among the barrows, the burnt pines
// before Phobos. Every picture is [img, ox, oy] with its foot on the ground line. They stand on a room's back layer
// (behind him), so a crown may come down as low as it likes; the moon is upper right.
import { Img, hash, rng, clamp, lerp, idx, cylTone, trunk, bark, knot, branch, roots, mass, lobe, leaves, fringe, hang, withies, outline, noose, crow,
  BK, LF, RT, MO, CL, FOL, OLV, BIR, YEW, CHAR, AUT, EA, GR, FUNG, CAP, EMB, ST, OL, LICH } from './woods_kit.mjs';

const HAZ = [OLV[0], OLV[1], OLV[2], OLV[3], OLV[4], OLV[5]];
const WIL = [MO[0], MO[1], MO[2], MO[3], MO[4], MO[5]];
const BIRL = [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]];
// bracket fungus on a bole: shelves stepping up its lit side
function shelves(img, x, y, n, s = 1) { for (let k = 0; k < n; k++) { const w = 9 - k * 2 + (k & 1) * 3, yy = y - k * 8, xx = x + s * (k & 1) * 2; for (let i = 0; i < w; i++) { const X = xx + s * i; img.px(X, yy, FUNG[i > w - 3 ? 4 : 3]); img.px(X, yy + 1, FUNG[2]); if (i < w - 2) img.px(X, yy + 2, FUNG[0]); } } }

// ---------------------------------------------------------------- climbing trunks (a tree he goes up by its boughs)
// the foot with its roots (anchor on the ground), and 32 px rounds stacked to the top of the room
export function trunkSet(style, o = {}) {
  const F = {}, w = o.w ?? 34, wb = o.wb ?? 50, vs = (w * 7 + wb) % 3;   // vs: which of its kind's looks this set takes (three oakwoods use the oak: no two alike)
  // tkB3: a foot that keeps its toes close (a trunk at the head of a slope: the room asks for it with v: 3)
  for (let v = 0; v < 4; v++) F['tkB' + v] = () => { const img = new Img(wb + 70, 48);
    trunk(img, img.w / 2, 0, 44, w, { wb, seed: 10 + v, style, b: o.b }); roots(img, img.w / 2, 44, wb, { seed: 10 + v + vs * 41 + w, R: o.R, b: o.b, n: style === 'birch' ? 1 : vs === 1 ? 3 : 2, rise: [22, 16, 27][vs], len: style === 'pine' || style === 'char' ? 14 : [24, 30, 19][vs], ...(v === 3 ? { ext: [wb / 2 + 12, wb / 2 + 12] } : {}) });
    if (style === 'oak') knot(img, img.w / 2 - 6 + v * 3, 16 + v * 4); outline(img, o.ol ?? OL); return [img, img.w >> 1, 44]; };
  for (let v = 0; v < 3; v++) F['tkM' + v] = () => { const img = new Img(w + 26, 32), cx = img.w >> 1; trunk(img, cx, 0, 32, w, { seed: 20 + v, style, b: o.b });
    if (v === 1 && style === 'oak') knot(img, cx - 4, 12);
    // stubs, by kind: the oak's one heavy limb sawn back; the alder's thin twigs, either side; the pine's in whorls, short
    // and level; the char's burnt to points; the yew none (its flutes run unbroken), the birch none
    const ST_ = { oak: [[[2, 1, 18, 8, 6, 6, 3]], [[0, -1, 12, 9, 5, 6, 3]], [[1, 1, 24, 6, 3, 5, 2], [2, -1, 9, 7, 6, 4, 2]]][vs], alder: [[1, -1, 10, 7, 4, 3, 2], [2, 1, 22, 6, 5, 3, 2]], pine: [[0, -1, 8, 8, 1, 3, 2], [0, 1, 9, 7, 1, 3, 2], [2, 1, 24, 6, 1, 3, 2]], char: [[0, -1, 20, 11, 4, 5, 2], [2, 1, 12, 7, 6, 4, 2]] }[style] || [];
    for (const [vv, sd_, y, L, rise, t0, t1] of ST_) if (v === vv) branch(img, [[cx + sd_ * (w / 2 - 2), y], [cx + sd_ * (w / 2 - 2 + L), y - rise]], t0, t1, { R: o.R || (style === 'char' ? CHAR : undefined), b: o.b ?? (style === 'char' ? 1 : undefined) });
    const x0 = cx - Math.round(w / 2) - 1, x1 = cx + Math.round(w / 2); for (let y = 0; y < 32; y++) { if (!img.a(x0, y)) img.px(x0, y, o.ol ?? OL); if (!img.a(x1, y)) img.px(x1, y, o.ol ?? OL); } return [img, cx, 32]; };
  // a broken top, for a dead trunk that ends in the room (its foot meets a tkM's head: phase keeps the bark in step)
  F.tkT = () => { const img = new Img(w + 26, 40), cx = img.w >> 1; trunk(img, cx, 14, 40, w, { seed: 33, style, b: o.b, phase: -8 }); const sp = ({ oak: [[[0.2, 9], [0.55, 14], [0.8, 6]], [[0.3, 16], [0.7, 8]], [[0.15, 6], [0.45, 10], [0.62, 5], [0.85, 12]]][vs], alder: [[0.78, 13], [0.35, 5]], pine: [[0.45, 19]], char: [[0.12, 7], [0.36, 11], [0.6, 6], [0.86, 12]], yew: [[0.3, 7], [0.7, 9]], birch: [[0.5, 5]] }[style] || [[0.5, 9]]).map(([f, h]) => [w * f, h]);   // splinters, by kind (the oak's crown of three, the alder's slant, the pine's one spear, the char's teeth), each tapering to its point, the break between them ragged
    for (let i = 0; i < w; i++) { let hh = 1 + Math.floor(hash(i, 3, 5) * 2); for (const [sx, sh] of sp) hh = Math.max(hh, Math.round(sh - Math.abs(i - sx) * (sh / (w * 0.16)) + (hash(i, 4, 5) - 0.5) * 2));
      for (let j = 0; j < hh; j++) img.px(cx - Math.round(w / 2) + i, 13 - j, idx(o.R || BK, (o.b ?? 2) + (i > w * 0.6 ? 1 : i < w * 0.25 ? -1 : 0) + (j === hh - 1 ? 1 : 0) - (hash(i, j >> 1, 6) > 0.8 ? 1 : 0))); }
    outline(img, o.ol ?? OL); return [img, cx, 40]; };
  // the limb that carries a bough: out of the bole and up to the bough's underside, 50 px out (the room lays it under a
  // bough that stands well clear of the ground, mirrored for a bough to the west: src/woods.js)
  F.br = () => { const img = new Img(56, 36); branch(img, [[2, 30], [22, 22], [38, 9], [51, 5]], 9, 5, { R: o.R, b: o.b }); outline(img, o.ol ?? OL); return [img, 0, 0]; };
  const BARKED = { oak: 1, alder: 1, char: 1 }, TR = o.R || (style === 'yew' ? RT : style === 'char' ? CHAR : BK), tb = o.b ?? (style === 'alder' || style === 'char' ? 1 : 2), RB = style === 'char' ? CHAR : BK, OLc = o.ol ?? OL, hw = Math.round(w / 2);
  // Where a limb leaves the bole (src/woods.js puts one at every bough's root, the bole having been drawn over the limb's
  // root first, r.reback, all but the limb's top two rows, which run on across the bole's face: what he stands on): the
  // limb swells as it meets the bark, its belly rounding down the bole's edge (convex, never a straight gusset), its top
  // on the walk line and no higher; in the limb's own bark, shaded round as the limb is, its furrows running on into it.
  // No two sides alike: one with the bark's ridge creased up the bole over it, one bellied deeper, moss on one, a knot
  // in one (a bough through a bole is two limbs, not a crossarm).
  const joint = (sides) => { const W = w + 40, H = 32, OX = W >> 1, OY = 8, img = new Img(W, H), P = (dx, dy, c) => img.px(OX + dx, OY + dy, c), x0 = -hw - 1, x1 = hw;
    const top = (dx, moss) => moss && o.LR ? MO[hash(dx >> 1, 3, w) > 0.4 ? 4 : 3] : moss ? MO[hash(dx >> 1, 3, w) > 0.5 ? 3 : 2] : style === 'char' ? CHAR[3 + (hash(dx >> 1, 3, w) > 0.6 ? 1 : 0)] : idx(RB, 5);
    for (const [s, B, ridge, moss, kn] of sides) { const e = s > 0 ? x1 : x0;
      for (let d = -2; d < 11; d++) { const dx = e + s * d, f = Math.cos(Math.min(1, Math.max(0, d) / 10) * Math.PI / 2), bot = 12 + Math.round(B * f);
        for (let y = 0; y < bot; y++) { const q = y / (bot - 1); P(dx, y, y === 0 ? top(dx, moss && d > 0 && d < 8) : idx(RB, 3 + (q < 0.2 ? 1 : q < 0.55 ? 0 : q < 0.8 ? -1 : -2) - (d < 0 && hash(dx, y, w) > 0.6 ? 1 : 0))); }
        P(dx, bot, OLc); if (d >= 0) P(dx, bot + 1, OLc);
        for (const fy of [2, 4, 7]) if (fy < bot - 2 && hash(dx >> 1, fy, w) > 0.25) { P(dx, fy + (d > 1 && d < 6 && fy === 4 ? 1 : 0), idx(RB, 1)); if (fy > 2) P(dx, fy - 1, idx(RB, 4)); } }   // the furrows
      if (ridge) for (let k = 1; k < 7; k++) { const dx = e - s * k, y = -1 - Math.round(k * 0.8 + (k > 3 ? (k - 3) * 0.5 : 0)); P(dx, y, idx(RB, 1)); P(dx, y - 1, idx(RB, s > 0 ? 4 : 3)); }   // the bark's ridge over the limb, up the bole
      if (kn) { const kx = e + s * 5; for (const [a, b, c] of [[-1, 0, 1], [0, 0, 0], [1, 0, 1], [0, 1, 1], [0, -1, 4], [1, -1, 4]]) P(kx + a, 6 + b, idx(RB, c)); } }   // a knot
    return [img, OX, OY]; };
  // [side, belly, ridge, moss, knot]
  F.bjX = () => joint([[-1, 4, true, false, false], [1, 7, false, true, true]]); F.bjE = () => joint([[1, 6, true, false, false]]); F.bjE1 = () => joint([[1, 5, false, true, true]]);
  F.bjW = () => joint([[-1, 6, true, true, false]]); F.bjW1 = () => joint([[-1, 4, false, false, true]]);
  // a limb off a bare length of bole, rising from behind its edge (src/woods.js gives one to a trunk that would stand a
  // bare pole between its boughs): no bough, it climbs too steep and thin to stand on, and ends in twigs (and in a leafy
  // stretch, o.LR, a spray of leaves). Its origin is its root; the room mirrors it for the west side.
  for (let v = 0; v < 2; v++) F['lb' + v] = () => { const img = new Img(66, 56), L = v ? 0.8 : 1, tip = [Math.round(58 * L), 8 + v * 8];
    branch(img, [[3, 52], [Math.round(20 * L), 41], [Math.round(40 * L), 24], tip], 8, 1.5, { R: TR, b: tb });
    branch(img, [[Math.round(24 * L), 38], [Math.round(30 * L), 27], [Math.round(31 * L), 17]], 3, 1, { R: TR, b: tb });   // a twig up off it
    branch(img, [[Math.round(44 * L), 21], [Math.round(53 * L), 24]], 2, 1, { R: TR, b: tb });
    if (o.LR) { lobe(img, tip[0] - 1, tip[1] + 1, 9, 6, 300 + v * 7 + w, { R: o.LR, b: 1, size: 4 }); lobe(img, Math.round(33 * L), 17, 6, 4, 320 + v * 7 + w, { R: o.LR, b: 1, size: 4 }); }
    outline(img, OLc); return [img, 3, 52]; };
  return F;
}
// a bole close to the eye, in front of him (14 px: narrower than a man, it never hides one), black against the wood, the moon down its
// east edge; its foot on the ground line, its head out of the top of the view. Only ever at the ends of a room.
// It keeps its limbs high, over the heads of everyone (two, one each way, climbing out of the view), so it is a tree
// and not a pole; they are black as it is, the moon along their upper edges.
export function foreBole(NT, rim, seed = 3) { const M = 52, W = 18 + M * 2, H = 344, img = new Img(W, H);
  const limb = (pts, w0, w1) => { let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); let acc = 0;
    for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L * 2);
      for (let k = 0; k <= n; k++) { const t = k / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, r = lerp(w0, w1, (acc + L * t) / tot) / 2;
        for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++) for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) { if (dx * dx + dy * dy > r * r + 0.3) continue; const X = Math.round(x) + dx, Y = Math.round(y) + dy;
          img.px(X, Y, dy < -r + 1.2 ? NT[1] : NT[0]); } }
      acc += L; }
    // the moon on its upper edge: the topmost pixel of each column it covers, where that column has sky over it
    for (let x = 0; x < W; x++) for (let y = 1; y < H; y++) if (img.a(x, y) && !img.a(x, y - 1) && (x < M || x >= M + 18)) { img.px(x, y, (x + y) % 5 ? rim : NT[1]); break; } };
  limb([[M + 4, H - 252], [M - 14, H - 270], [M - 34, H - 300], [M - 48, H - 330]], 7, 1.5); limb([[M - 16, H - 272], [M - 26, H - 274], [M - 38, H - 272]], 2.5, 1);
  limb([[M + 14, H - 214], [M + 30, H - 236], [M + 44, H - 262], [M + 50, H - 290]], 6, 1.5); limb([[M + 33, H - 240], [M + 44, H - 238]], 2, 1);
  for (let y = 0; y < H; y++) { const fl = y > H - 14 ? Math.round(((y - (H - 14)) / 14) ** 2 * 2) : 0, x0 = M + 2 - fl, x1 = M + 16 + fl;
    for (let x = x0; x < x1; x++) { const k = x - x0, col = k >> 1, run = hash(col, Math.floor((y + hash(col, 1, seed) * 30) / 12), seed); img.px(x, y, x === x1 - 1 ? rim : x >= x1 - 3 ? NT[1] : run < 0.2 && k > 3 ? NT[1] : NT[0]); } }
  return [img, M + 9, H - 1]; }
// a crown over a climbing trunk (hangs from y 0): three shapes
export function crownPic(shape, s, seed, R = FOL) {
  const W = Math.round(260 * s), H = Math.round(150 * s), img = new Img(W, H), cx = W / 2;
  const L = (x, y, rx, ry, k, b = 1) => lobe(img, x, y, rx * s, ry * s, seed + k, { b, R, size: 6 });
  // the limbs that carry it, seen between the masses
  branch(img, [[cx, H - 4], [cx - 40 * s, 70 * s], [cx - 80 * s, 50 * s]], 12, 4, {}); branch(img, [[cx, H - 4], [cx + 44 * s, 76 * s], [cx + 90 * s, 58 * s]], 12, 4, {}); branch(img, [[cx, H - 4], [cx + 6 * s, 40 * s]], 14, 5, {});
  if (shape === 0) { L(cx, 38 * s, 96, 32, 0); L(cx - 60 * s, 70 * s, 46, 24, 1); L(cx + 54 * s, 74 * s, 48, 22, 2); L(cx - 4 * s, 92 * s, 30, 14, 3, 0); }
  else if (shape === 1) { for (let k = 0; k < 3; k++) L(cx + (1 - k) * 8 * s, (30 + k * 28) * s, 56 + k * 32, 14 + k * 3, k, k === 2 ? 0 : 1); L(cx + 30 * s, 18 * s, 28, 11, 3); }
  else { L(cx + 30 * s, 36 * s, 72, 28, 0); L(cx - 66 * s, 62 * s, 48, 22, 1); L(cx + 82 * s, 76 * s, 34, 17, 2, 0); L(cx - 22 * s, 26 * s, 26, 13, 3); }
  hang(img, seed + 7, R, 0, Math.round(7 * s));
  return [img, Math.round(cx), 0];
}
// the canopy along the top of a room in the deep wood (hangs from y 0): masses of three widths with a limb through them
export function canopyPic(v, R = FOL) {
  const s = [0.8, 1, 1.25][v % 3], W = Math.round(190 * s), img = new Img(W, Math.round(104 * s)), cx = W / 2, sd = 100 + v * 9;
  branch(img, [[4, 30 * s], [cx, 44 * s + (v & 1) * 8], [W - 6, 26 * s]], 9, 6, { b: 1 });
  const L = (x, y, rx, ry, k, b) => lobe(img, x, y, rx, ry, sd + k, { b, R, top: false, size: 6 });
  L(cx, 24 * s, 88 * s, 28 * s, 0, 0);
  if (v < 3) { L(cx - 38 * s, 52 * s, 40 * s, 18 * s, 1, 1); L(cx + 42 * s, 48 * s, 36 * s, 20 * s, 2, 0); }
  else { L(cx + 18 * s, 54 * s, 54 * s, 18 * s, 1, 1); L(cx - 60 * s, 42 * s, 26 * s, 14 * s, 2, 0); }
  hang(img, sd + 5, R, 0, 7);
  return [img, Math.round(cx), 0];
}

// ---------------------------------------------------------------- the wood's edge
// a coppiced hazel: a stool of poles fanning from one root, a head of leaves in sprays (about 150 tall)
export function hazel(seed, sc = 1) { const W = Math.round(150 * sc), H = Math.round(160 * sc), img = new Img(W, H), r = rng(seed), cx = W / 2, n = 5 + (seed % 4);
  const tops = []; for (let k = 0; k < n; k++) { const a = (k - (n - 1) / 2) / n, h = (90 + r() * 50) * sc, tx = cx + a * 110 * sc + (r() - 0.5) * 10, ty = H - h; tops.push([tx, ty]);
    branch(img, [[cx + a * 22, H - 2], [cx + a * 60 * sc, H - h * 0.5], [tx, ty]], 5, 2, { b: 1 + (a > 0 ? 1 : 0) }); }
  tops.sort((p, q) => p[1] - q[1]); for (const [tx, ty] of tops) { lobe(img, tx, ty + 2, (15 + r() * 7) * sc, (10 + r() * 5) * sc, Math.floor(r() * 1e5), { R: HAZ, b: 1, size: 4 }); lobe(img, tx + (r() - 0.5) * 16, ty + 22, 11, 7, Math.floor(r() * 1e5), { R: HAZ, b: 1, size: 4 }); }
  img.ellipse(cx, H - 3, 15, 6, (x, y, u, v) => idx(BK, 2 + (u > 0.3 ? 1 : 0) - (v > 0.3 ? 1 : 0)));   // the stool
  outline(img, LF[0]); return [img, cx, H - 1]; }
// a length of hedgerow (96 wide): thorn laid and overgrown, a bank under it; v 1 has a stile in it
export function hedge(v) { const W = 96, H = 60, img = new Img(W, H);
  for (let x = 0; x < W; x++) for (let j = 0; j < 9; j++) img.px(x, H - 1 - j, idx(EA, j > 6 ? 3 : 2));
  for (let x = 4; x < W; x += 8) { if (v === 1 && x > 34 && x < 62) continue; lobe(img, x, H - 26 - hash(x, v) * 8, 10, 13 + hash(x, v + 1) * 5, x * 3 + v, { R: FOL, b: 1, size: 4 }); }
  if (v === 1) { for (const x of [38, 58]) for (let y = H - 38; y < H - 8; y++) { img.px(x, y, BK[3]); img.px(x + 1, y, BK[4]); img.px(x + 2, y, BK[2]); } for (const y of [H - 32, H - 22]) for (let x = 36; x < 63; x++) { img.px(x, y, BK[5]); img.px(x, y + 1, BK[3]); img.px(x, y + 2, BK[2]); } for (let x = 44; x < 56; x++) for (let j = 0; j < 3; j++) img.px(x, H - 14 + j, BK[j ? 3 : 5]); }
  if (v === 2) branch(img, [[40, H - 8], [44, H - 44], [58, H - 58]], 5, 2, {});   // a hedgerow sapling let grow
  return [img, W >> 1, H - 1]; }

// ---------------------------------------------------------------- the old oakwood
// A great oak whole (about 340 tall): a bole a man could hide behind, buttress roots, heavy limbs that leave it low and
// level before they climb, a crown in masses with sky between. o.hollow: a dark hollow at its foot; o.fungus: shelves.
// o.ext, o.fall (and o.deep, the rows the picture goes on under its foot): an oak at the brow of a bank (woods_kit roots).
export function oak(seed, o = {}) { const W = 420, H = o.h ?? 340, img = new Img(W, H + (o.deep ?? 0)), cx = W / 2, r = rng(seed), bw = o.bw ?? 58, fork = Math.round(H * 0.44);
  // limbs first (the bole and the crown go over their roots and ends)
  const limbs = [[-1, fork + 26, 120, 56], [1, fork + 14, 136, 70], [-1, fork - 6, 70, 96], [1, fork - 14, 60, 110]];
  for (const [s, y0, dx, up] of limbs) { const ex = cx + s * dx, ey = y0 - up; branch(img, [[cx + s * bw * 0.3, y0], [cx + s * dx * 0.5, y0 - up * 0.18], [cx + s * dx * 0.8, y0 - up * 0.55], [ex, ey]], 20 - Math.abs(dx) * 0.03, 6, { rim: s > 0 });
    branch(img, [[cx + s * dx * 0.5, y0 - up * 0.18], [cx + s * dx * 0.66, y0 - up * 0.6 - 18]], 8, 3, {}); }
  trunk(img, cx, fork - 30, H - 2, bw * 0.84, { wf: (v) => bw * (0.84 + 0.16 * v) + (v > 0.78 ? Math.pow((v - 0.78) / 0.22, 2) * bw * 0.5 : 0), seed, lean: (v) => Math.sin(v * 2 + seed) * 3 });
  roots(img, cx, H - 2, bw * 1.5, { seed, n: 3, len: 34, rise: 30, ext: o.ext, fall: o.fall });
  knot(img, cx - 12, fork + 40); knot(img, cx + 9, fork + 86);
  if (o.hollow) { img.ellipse(cx - 4, H - 30, 13, 26, (x, y, u, v) => (y > H - 8 ? 0 : Math.hypot(u, v) > 0.8 ? idx(BK, u > 0 ? 4 : 1) : EA[0])); for (let k = 0; k < 4; k++) img.px(cx - 14 + k * 2, H - 56 - (k & 1), BK[4]); }
  if (o.fungus) { shelves(img, cx + Math.round(bw * 0.36), H - 70, 3, 1); shelves(img, cx - Math.round(bw * 0.4) - 6, H - 120, 2, -1); }
  // the crown: big masses high, smaller ones out on the limbs, gaps left between them
  const L = (x, y, rx, ry, k, b = 1) => lobe(img, x, y, rx, ry, seed * 13 + k, { b, size: 7 });
  L(cx, fork - 34, 60, 26, 9, 0); L(cx - 20, 54, 120, 46, 0); L(cx + 96, 80, 86, 38, 1); L(cx - 122, 100, 70, 34, 2); L(cx + 30, 30, 70, 24, 3, 2);
  L(cx - 150, fork - 30, 44, 20, 4, 0); L(cx + 160, fork - 46, 46, 20, 5, 0); L(cx - 60, fork - 70, 40, 18, 6, 0);
  hang(img, seed + 7, FOL, 0, 7, H - 44);
  outline(img, OL); return [img, cx, H - 2]; }
// The fallen giant's root plate, at the brink of the bank it stood on (laid OVER the ground: the picture's column BX is
// the bank's edge, its row G the ground line; the room's trunk runs on east from it, 40 px deep under that line). The
// oak went over to the east and took its ground with it: a disc of earth and roots stood up on edge, taller than a man,
// its underside turned a little to the eye, the roots that held it torn off round its rim; the butt of the bole swells
// up into the back of it; and at its foot the hollow it came out of, one root still in the earth across it. The moon
// is behind it: the face is in shade, the rim and the old turf on its far edge take the light.
export function rootplate() { const K = 1.3, BX = 84, G = 96, W = 136, H = G + 42, img = new Img(W, H);
  // the design is laid out on a 64 x 72 sheet from the brink and the ground line, and rasterised K times that size
  const X = (x) => BX + (x - 64) * K, Y = (y) => G + (y - 72) * K, P = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  const cx = X(47), cy = Y(50), RX = 17 * K, RY = 44 * K;
  const under = (x, y) => y >= G && x < BX;   // the bank itself: nothing of the plate shows in it
  // the rim is broken ground, never a drawn curve: lumps and bites round it (by angle)
  const rim = (u, v) => { const a = Math.atan2(v, u); return 1 + 0.08 * Math.sin(a * 5 + 1) + 0.06 * Math.sin(a * 9 + 2.3) + 0.08 * (hash(Math.floor((a + 4) * 3), 3, 7) - 0.5); };
  const disc = (ox, fn) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (under(x, y)) continue; const u = (x + 0.5 - cx - ox) / RX, v = (y + 0.5 - cy) / RY, e = Math.hypot(u, v) / rim(u, v); if (e <= 1) { const c = fn(x, y, u, v, e); if (c) img.px(x, y, c); } } };
  // the butt of the bole: the trunk's own bark (woods_kit logSide), its top swept up into the back of the plate
  const top = (x) => { const t = clamp((x - BX + 2) / 38, 0, 1); return Math.round(G - 36 * Math.pow(1 - t, 2.2)); };
  for (let x = BX - 6; x < W; x++) { const y0 = top(x), y1 = G + 40; for (let y = y0; y < y1; y++) { if (under(x, y)) continue; const j = y - y0, v = (j + 0.5) / (y1 - y0); let t = 3 + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2);
      if (hash(Math.floor(x / 5), (y - G + 40) >> 1, 31) < 0.18 && v > 0.15 && v < 0.85) t -= 1;
      if (x < BX + 13 - j * 0.14) t = Math.min(t, 1);   // the plate's shadow on it
      let c = idx(BK, t); if (j === 0 && x > BX + 26 && hash(x >> 2, 1, 8) > 0.35) c = idx(MO, 4); img.px(x, y, c); } }
  // the plate's thickness on its near edge (east): torn earth, moonlit, the turf it carried still on it in lengths
  disc(6, (x, y, u, v, e) => (e > 0.86 && u > 0.2 && hash(y >> 4, 2, 19) > 0.4 ? idx(MO, v < -0.3 ? 4 : 3) : idx(EA, v < -0.45 ? 4 : v > 0.3 ? 2 : 3)));
  // what the turf still grows: a few blades, hanging over now
  for (const [yy, n] of [[19, 4], [41, 5]]) { const y = Math.round(Y(yy)); let x = W - 1; while (x > 0 && !img.a(x, y)) x--; if (x > BX + 16) continue; for (let i = 1; i <= n; i++) img.px(x + i, y + (i >> 1) + (i === n ? 1 : 0), MO[i < 3 ? 3 : 4]); }
  // the face: the underside of the ground, in shade; packed earth in clods, darker down toward the hollow
  disc(0, (x, y, u, v, e) => { const clod = hash(Math.floor((x + (y >> 3) * 3) / 7), Math.floor(y / 6), 91);
    let t = v < -0.55 ? 2 : v > 0.25 ? 1 : 1 + (clod > 0.55 ? 1 : 0); if (e > 0.86 && v < -0.1 && u > -0.75) t = 3 + (v < -0.6 && u > -0.2 ? 1 : 0); else if (v < -0.55 && clod > 0.7) t = 3; else if (v > 0.25 && clod < 0.3) t = 0;
    return idx(EA, t); });
  // clods standing off the face, and two stones it kept hold of
  for (const [x, y, rx, ry] of [[37, 27, 4, 4], [36, 47, 3, 4], [57, 44, 4, 5]]) img.ellipse(X(x), Y(y), rx * K, ry * K, (px, py, u, v) => (under(px, py) ? 0 : idx(EA, 2 + (v < -0.35 ? 1 : 0) - (v > 0.4 ? 1 : 0))));
  for (const [x, y, rx, ry] of [[53, 31, 3, 2], [55, 56, 2.4, 2]]) img.ellipse(X(x), Y(y), rx * K, ry * K, (px, py, u, v) => idx(ST, 2 + (v < -0.2 && u > -0.3 ? 1 : 0)));
  // the hollow at its foot (in the ground, west of it): a dark scoop under a torn edge, its far wall catching the moon
  const hx0 = Math.round(X(4)), hx1 = Math.round(X(40)), dep = (x) => { const t = (x - hx0) / (hx1 - hx0); return Math.round(3 + 19 * Math.sin(Math.PI * 0.76 * Math.pow(t, 1.2))); };
  for (let x = hx0; x <= hx1; x++) for (let j = 0; j < dep(x); j++) { const w = x - hx0 - j * 0.5; const t = (x - hx0) / (hx1 - hx0), fl = dep(x) - j; img.px(x, G + j, w < 3 ? EA[5] : w < 6 ? EA[4] : t < 0.62 && fl <= 2 ? EA[4] : t < 0.7 && fl <= 5 ? EA[fl <= 3 || hash(x >> 2, j >> 1, 44) > 0.5 ? 3 : 2] : fl <= 2 ? EA[1] : OL); }
  // The roots, each drawn where it lies (far ones first). They leave the middle of the face thick, wind out over the
  // earth and are torn off short past the rim, a pale broken end on the big ones; gravity has every end. One still
  // holds: it bridges the hollow to the ground it grew in. The upper ones stand in the moon, the rest in shade.
  const inHollow = (x, y) => x >= hx0 && x <= hx1 && y >= G && y < G + dep(x);
  const root = (pts, w0, w1, b = 1) => { const im = new Img(W, H); branch(im, P(pts), w0 * K, w1 * K, { R: RT, b }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = im.get(x, y); if (c >>> 24 && (!under(x, y) || inHollow(x, y))) img.px(x, y, c); } };
  const torn = (xx, yy) => { const x = Math.round(X(xx)), y = Math.round(Y(yy)); img.px(x, y - 1, RT[4]); img.px(x + 1, y - 1, RT[5]); img.px(x, y, RT[3]); img.px(x + 1, y, RT[4]); img.px(x, y + 1, RT[2]); img.px(x + 1, y + 1, RT[3]); };
  root([[36, 18], [33, 13], [29, 9], [26, 9]], 4, 2.4, 2); root([[32, 43], [27, 43], [24, 45], [22, 49]], 4, 2.4, 1); root([[22, 50], [21, 55], [21.5, 60]], 1.5, 0.9, 1);   // stubs at the rim, from the far side of it
  root([[50, 48], [52, 40], [56, 31], [57, 22], [61, 14], [66, 9]], 6, 2.8, 2); torn(66, 8.5);                        // up and over the near rim
  root([[47, 50], [44, 40], [45, 30], [43, 20], [43, 10], [40, 3]], 8, 3.2, 2); torn(39.5, 2.5);                      // up
  root([[45, 51], [40, 45], [36, 36], [30, 30], [26, 23], [20, 20], [17, 22]], 7, 2.8, 2); torn(16.5, 21.5); root([[18, 23], [17, 29], [17.5, 35]], 1.5, 0.9, 1);   // up to the west, a rootlet off its end
  root([[51, 55], [55, 60], [57, 66], [58, 72]], 5, 4, 1); root([[48, 57], [49, 62], [47, 67], [47, 72]], 8, 6, 1);   // down into the ground it stands in
  root([[46, 55], [42, 60], [40, 66], [37, 71], [35, 79]], 6, 2.8, 1); torn(34.5, 80);                               // down into the hollow, snapped there
  root([[46, 52], [40, 53], [34, 57], [27, 59], [20, 64], [13, 72], [8, 77]], 7.5, 3.4, 1);                          // the one that held
  root([[27, 60], [25, 65], [25.5, 69]], 1.5, 0.9, 1);
  // torn ends left in the hollow's far wall, and the earth heaved up at its lip
  root([[5, 76], [10, 78], [13, 81]], 2.6, 1.2, 2); root([[28, 86], [26, 83], [25, 79]], 2.2, 1, 1);
  img.ellipse(hx0 - 2, G, 6, 4, (x, y, u, v) => (y >= G + 1 ? 0 : idx(EA, v < -0.3 ? 4 : 3)));
  // its foot is bedded in the turf: the lip's own blades stand in front of its last rows
  for (let x = hx1 + 1; x < BX; x++) for (let y = G - 3; y < G; y++) if (hash(x >> 1, 9, 5) < (y - (G - 4)) * 0.22) img.px(x, y, 0);
  img.outline(OL, { only: (x, y) => !(y >= G - 1 && x < BX && !(x >= hx0 - 8 && x <= hx1 + 1)) && !(y === G - 1 && x <= hx1 + 1 && x > hx0) });
  return [img, BX, G]; }

// ---------------------------------------------------------------- the river
// an alder leaning out over the water (about 320 tall): a slim dark stem, mossed on the moon side, small tiers of leaf
export function alder(seed, o = {}) { const W = 200, H = 330, img = new Img(W, H + (o.deep ?? 0)), s = seed % 2 ? 1 : -1, cx = W / 2 - s * 30, lean = (v) => s * (1 - v) * (1 - v) * 56;
  trunk(img, cx, 30, H - 2, 12, { wb: 22, seed, style: 'alder', lean }); roots(img, cx, H - 2, 22, { seed, n: 2, len: 16, rise: 14, b: 1, ext: o.ext, fall: o.fall });
  for (let k = 0; k < 7; k++) { const v = 0.04 + k * 0.1, x = cx + lean(v), y = 30 + (H - 32) * v, sd = k % 2 ? 1 : -1, len = 44 - k * 3;
    branch(img, [[x, y], [x + sd * len * 0.6, y - 6], [x + sd * len, y - 2]], 4, 2, { b: 1 }); lobe(img, x + sd * len * 0.8, y - 8, 26 - k, 9, seed * 7 + k, { R: FOL, b: 1, size: 4 }); }
  lobe(img, cx + lean(0), 22, 28, 14, seed * 7 + 9, { R: FOL, b: 2, size: 4 });
  outline(img, LF[0]); return [img, cx, H - 2]; }
// a weeping willow (about 250 tall, 280 wide): a thick leaning bole, limbs arching out, the withies hung to the ground
export function willow(seed, o = {}) { const W = 290, H = 256, img = new Img(W, H), cx = 130, r = rng(seed), strands = [];
  const arcs = [[-1, 110, 70], [1, 130, 60], [-1, 60, 96], [1, 76, 100], [1, 30, 116]];
  for (const [s, dx, up] of arcs) branch(img, [[cx + 10, 120], [cx + 10 + s * dx * 0.45, 120 - up * 0.8], [cx + 10 + s * dx, 120 - up * 0.72]], 10, 3, { b: 2 });
  trunk(img, cx, 110, H - 2, 26, { wb: 40, seed, style: 'alder', lean: (v) => (1 - v) * 12 }); roots(img, cx, H - 2, 40, { seed, n: 2, len: 20, rise: 16 });
  knot(img, cx - 2, 180);
  const top = (x) => { const u = (x - 12) / (W - 24); return Math.round(26 + Math.pow(Math.abs(u - 0.5) * 2, 2) * 34 + Math.sin(x / 13) * 5); };
  if (!o.dead) { for (let x = 16; x < W - 16; x += 30) lobe(img, x + r() * 10, top(x) + 6, 24, 12, seed + x, { R: WIL, b: 2, size: 4 });
    withies(img, 14, W - 14, (x) => top(x) + 8, (x) => { const u = Math.abs((x - W / 2) / (W / 2)); return 120 + u * 70; }, seed, { R: WIL, b: 2, gap: 0.14 }); }
  else for (const [s, dx, up] of arcs) {   // dead: twigs weep off each limb's outer half, the dead withies hang from the limb in strands of their own lengths, swaying
    const P = [[cx + 10, 120], [cx + 10 + s * dx * 0.45, 120 - up * 0.8], [cx + 10 + s * dx, 120 - up * 0.72]], at = (t) => { const k = t < 0.5 ? 0 : 1, f = t < 0.5 ? t * 2 : t * 2 - 1; return [P[k][0] + (P[k + 1][0] - P[k][0]) * f, P[k][1] + (P[k + 1][1] - P[k][1]) * f]; };
    const [ex, ey] = P[2]; branch(img, [[ex, ey], [ex + s * dx * 0.12, ey + 4], [ex + s * dx * 0.2, ey + 16]], 3, 1, { b: 1 });   // the limb's end, bowed down
    for (let t = 0.45; t < 1; t += 0.11) { const [x, y] = at(t), L = 10 + r() * 14; branch(img, [[x, y], [x + s * L * 0.5, y - 4], [x + s * L * 0.8, y + L * 0.4]], 2, 1, { b: 1 }); }
    for (let t = 0.3; t <= 1; t += 0.035) { if (r() < 0.35) continue; const [x0, y0] = at(t); strands.push([x0, y0 + 1, 18 + r() * 60 * t, r() * 6, s]); } }
  outline(img, LF[0]);
  for (const [x0, y0, L, ph, s] of strands) for (let j = 0; j < L; j++) { const x = Math.round(x0 + Math.sin(j / 11 + ph) * 1.6 + s * j * 0.04), y = Math.round(y0 + j); if (y >= H) break;   // a strand one pixel wide, laid after the outline
    img.px(x, y, idx(BK, 1 + (j % 9 === 0 ? 1 : 0) + (j < L * 0.3 ? 1 : 0))); if (j % 13 === 5 && hash(x, y, 3) < 0.5) img.px(x + 1, y, BK[3]); }
  return [img, cx, H - 2]; }
// Two river willows. One leans over the ford, the other hooks back over the hollow.
// The width of each cross section follows the bends from the crown down to the roots.
export function pollard(seed) {
  const hollow = seed === 7, cx = hollow ? 60 : 54, img = new Img(114, 140), rand = rng(seed * 103);
  const bole = hollow
    ? [[24, 41, 2], [40, 49, 5], [56, 53, 6], [66, 64, 8], [73, 71, 10], [83, 69, 11],
       [95, 55, 12], [102, 51, 11], [115, 54, 12], [124, 60, 14], [131, 59, 17], [138, 58, 23]]
    : [[21, 76, 2], [39, 70, 4], [49, 57, 6], [59, 43, 8], [68, 38, 10], [76, 39, 10],
       [89, 51, 11], [97, 60, 11], [105, 62, 12], [116, 57, 11], [127, 52, 14], [138, 54, 24]];
  const limbs = hollow ? [
    [13, [68,84], [84,69], [89,54], [99,46]],
    [6, [84,68], [82,58], [74,48]], [10, [53,97], [38,84], [30,67], [16,59]],
    [5, [36,81], [37,69], [43,63]], [8, [56,58], [69,42], [65,27]],
    [6, [48,45], [32,39], [19,44]], [4, [67,36], [82,25], [92,27]]
  ] : [
    [13, [42,80], [28,66], [26,52], [11,39]], [6, [26,55], [35,39], [34,26]],
    [11, [56,96], [68,84], [77,67], [93,60], [104,49]],
    [5, [77,68], [73,59], [78,49]], [7, [46,58], [51,38], [46,29]],
    [5, [66,43], [84,39], [93,31]]
  ];
  for (const [w, ...path] of limbs) {
    branch(img, path, w, 1, { b: 2, rim: true });
    branch(img, path.map(([x,y]) => [x, y + 1]), w / 4, 1, { b: 1 });
  }
  // Long furrows turn with the grain. Leave a dark hollow under the crook and a narrow moonlit ridge.
  for (let i = 1; i < bole.length; i++) {
    const [a, ax, aw] = bole[i-1], [b, bx, bw] = bole[i];
    const [py, px] = bole[Math.max(i-2,0)], [ny, nx] = bole[Math.min(i+1,bole.length-1)];
    const m0 = (bx-px)/(b-py), m1 = (nx-ax)/(ny-a);
    for (let y = a; y < b; y++) {
      const t = (y-a)/(b-a), w = lerp(aw,bw,t), dy = y - (hollow ? 101 : 106);
      const centre = lerp(ax,bx,t*t*(3-2*t)) + t*(1-t)*(b-a)*((1-t)*m0-t*m1);
      for (let x = Math.round(centre-w); x <= Math.round(centre+w); x++) {
        const u = (x-centre)/w, dx = x-centre+2, eye = Math.hypot(dx / 5, dy / 10);
        const f = Math.round(u*12 + 1.3*Math.sin(y*.15+u*2) + (dx < 0 ? 1 : -1)*Math.max(0, 5-Math.abs(dy)*.36));
        const tone = u < -.65 ? 1 : u < -.2 ? 2 : u < .45 ? 3 : u < .89 ? 4 : 2;
        const grain = (f+40)%5;
        let shade = tone + (grain === 0 ? -2 : grain === 1 ? 1 : 0) - (y < 62 || y > 133 ? 1 : 0);
        if (eye < 1.32) shade = eye < .8 ? 0 : eye < 1 ? 1 : dx < 0 ? 4 : 2;
        img.px(x,y,idx(BK,shade));
      }
    }
  }
  for (const s of [-1,1]) {
    const x = cx + s*7;
    branch(img, [[x,118],[x+s*6,128],[x+s*15,132],[x+s*22,138]], 8, 2, { b: s > 0 ? 3 : 2 });
    branch(img, [[cx+s*3,123],[cx+s*2,131],[cx+s*9,138]], 5, 2, { b: 2, rim: true });
  }
  // Rounded brackets tucked into a crack in the bark.
  const brackets = hollow ? [[45,117,5],[43,110,7],[42,107,4]] : [[69,99,6],[72,103,9],[70,111,4]];
  for (const [x,y,w] of brackets) {
    const u = x + (hollow ? -1 : 1) * (w >> 1);
    img.ellipse(u,y+1,w*.63,3,BK[0]).ellipse(u,y,w*.62,2,RT[2]);
    img.ellipse(u,y-1,w*.60,1.6,RT[3]).hline(u-1,u+(w>>2),y-2,FUNG[2]);
  }
  // A spray bends at its tip. Paired lance-shaped leaves trail off the outside of the curve.
  const green = [LF[0], GR[1], GR[2], GR[3], LICH[3], MO[5], MO[6]];
  function spray(x, y, dx, length, light) {
    const at = t => Math.round(x + dx*(2*t-t*t) - t*t*3);
    for (let j = 0; j < length; j++) {
      const t = j/length, u = at(t), v = y+j;
      img.line(u,v,at((j+1)/length),v+1,green[Math.max(1,light-1)]);
      if (j % 3 || j+3 >= length) continue;
      const s = j%6 ? -1 : 1, run = 2 + Math.floor(rand()*3), drop = 4 + Math.floor(rand()*4);
      const c = idx(green,light + (s > 0 ? 1 : 0) - (t > .65 ? 1 : 0));
      img.poly([[u,v],[u+s*run,v+2],[u+s*(run+1),v+drop],[u+s,v+4]],c);
      img.line(u,v,u+s*(run-1),v+2,idx(green,light-1));
    }
  }
  // Moss gathers in the damp forks and follows one root down to the bank.
  const moss = hollow ? [[64,85,7],[77,71,4],[66,122,8]] : [[36,72,7],[61,91,6],[44,127,8]];
  for (const [x,y,w] of moss) {
    for (let i = -w; i <= w; i++) {
      const top = y - Math.round(i*.55 + Math.sin(i*1.2));
      if (!img.a(x+i,top)) continue;
      const len = 2 + Math.floor(hash(i>>1,y,seed)*6);
      img.vline(x+i,top,top+len,GR[1]).vline(x+i,top,top+Math.floor(len*.5),GR[2]);
      img.px(x+i,top,i>0 ? LICH[3] : GR[3]);
    }
  }
  // Separate crowns leave windows of sky between the forks.
  const crowns = hollow
    ? [[18,57,11,8,1],[87,30,13,8,2],[58,30,14,9,2],[36,20,18,12,3],[21,38,12,8,2],
       [56,15,14,8,3],[94,49,13,8,3],[30,64,12,7,2],[41,39,10,7,2]]
    : [[27,34,14,9,2],[60,33,13,9,2],[89,35,15,10,2],[73,18,18,11,3],[42,24,10,6,2],
       [16,46,9,8,2],[46,41,9,6,2],[93,53,12,7,3]];
  // A few outer sprays catch the light where the crown breaks against the sky.
  const crest = hollow ? 48 : 76;
  branch(img,[[crest-9,17],[crest-6,6],[crest+2,2]],3,1,{b:1});
  for (const [x,y,s] of [[crest,3,1],[crest-6,6,-1],[5,hollow ? 56 : 46,-1],[108,hollow ? 48 : 51,1]]) {
    img.poly([[x-6*s,y+8],[x-2*s,y+1],[x+4*s,y-2],[x+2*s,y+3]],green[3]);
    img.line(x-s,y+2,x+4*s,y-2,green[s>0?5:4]);
    img.line(x-2*s,y+3,x+2*s,y+3,green[2]);
  }
  for (const [x,y,w,h,b] of crowns) {
    for (let i = -w+4; i < w; i += 5+Math.floor(rand()*5)) {
      const d = i > 0 ? 1 : -1;
      spray(x+i,y,d*(3+rand()*6),Math.floor(h+8+rand()*19),b);
    }
    img.ellipse(x,y,w-1,h-1,green[1]);
    mass(img,x,y,w,h,Math.floor(rand()*10000),{ R:green, b, size:3, n:Math.round(w*h/10) });
    for (let i = -w+3; i < w; i+=5) {
      const v = y-Math.round(h*Math.sqrt(1-(i/w)**2));
      const s = i<0 ? -1 : 1;
      img.poly([[x+i-3*s,v+7],[x+i,v],[x+i+s*5,v-1],[x+i+s*2,v+4]],green[b+1]);
      img.line(x+i,v+1,x+i+s*4,v-1,green[b+(i>0 ? 2 : 1)]);
    }
  }
  const falls = hollow ? [[19,57,-6,41],[23,60,-3,31],[32,63,4,23],[100,45,5,30],[75,30,2,16]]
                       : [[16,45,-3,25],[89,52,-4,32],[95,51,1,43],[98,49,4,33],[32,35,-2,20]];
  for (const [x,y,dx,h] of falls) spray(x,y,dx,h,3);
  outline(img,LF[0]);
  return [img,cx,138];
}

// ---------------------------------------------------------------- Gallows Hill
// a thorn bent east by the wind (about 120 tall)
export function thorn(seed) { const W = 170, H = 130, img = new Img(W, H);
  branch(img, [[40, H - 2], [46, H - 40], [70, H - 76], [110, H - 92]], 12, 4, { b: 2 }); branch(img, [[62, H - 66], [96, H - 70], [140, H - 82]], 5, 2, {}); branch(img, [[52, H - 50], [34, H - 78]], 4, 2, {});
  lobe(img, 104, H - 100, 50, 15, seed, { b: 1, size: 4 }); lobe(img, 140, H - 86, 26, 9, seed + 1, { b: 1, size: 4 }); lobe(img, 60, H - 92, 26, 10, seed + 2, { b: 0, size: 4 });
  outline(img, OL); return [img, 42, H - 2]; }
// The hanging tree (about 340 tall): a dead oak, its crown long gone. Two heavy limbs are the pack's perches (the room
// lays its ledges on them: one west, 80 px up (clear of his head); one east, 128 px up), and a third, higher, is held out over the road
// with the ropes still on it.
export function hangTree() { const W = 400, H = 346, img = new Img(W, H), cx = 150, bw = 56, G = H - 2;
  branch(img, [[cx + 8, G - 196], [cx + 70, G - 214], [cx + 150, G - 206], [cx + 226, G - 214]], 20, 7, { rim: true });      // the gallows limb
  branch(img, [[cx + 150, G - 206], [cx + 176, G - 250], [cx + 168, G - 290]], 8, 2, {}); branch(img, [[cx + 84, G - 212], [cx + 100, G - 262], [cx + 126, G - 292]], 7, 2, {});
  branch(img, [[cx - 4, G - 240], [cx - 50, G - 270], [cx - 104, G - 280]], 15, 4, {}); branch(img, [[cx - 50, G - 270], [cx - 62, G - 312], [cx - 46, G - 338]], 7, 2, {}); branch(img, [[cx - 88, G - 278], [cx - 124, G - 304]], 5, 2, {});
  branch(img, [[cx, G - 250], [cx + 12, G - 300], [cx + 2, G - 340]], 18, 4, {}); branch(img, [[cx + 10, G - 296], [cx + 44, G - 326]], 6, 2, {}); branch(img, [[cx + 6, G - 280], [cx - 24, G - 322]], 6, 2, {});
  // the perches he walks (src/woods.js lays them as collision only, k.perch, rows 13 and 10 over the foot at row 18):
  // thick at the bole and thinning out, their tops on the walk lines, G - 82 west and G - 130 east, a twig up off each
  const WW = G - 82, WE = G - 130, along = (y0, pts) => pts.map(([x, r]) => [x, y0 + r]);
  branch(img, along(WW, [[cx - 6, 9], [cx - 40, 7.8], [cx - 90, 6], [cx - 132, 4.6]]), 18, 9, {}); branch(img, [[cx - 100, WW + 4], [cx - 122, WW - 26]], 5, 2, {});
  branch(img, along(WE, [[cx + 6, 9], [cx + 40, 7.6], [cx + 80, 6], [cx + 116, 4.6]]), 18, 9, {}); branch(img, [[cx + 90, WE + 4], [cx + 110, WE - 26]], 5, 2, {});
  trunk(img, cx, G - 256, G, bw * 0.78, { wf: (v) => bw * (0.78 + 0.22 * v) + (v > 0.82 ? Math.pow((v - 0.82) / 0.18, 2) * bw * 0.5 : 0), seed: 5, lean: (v) => Math.sin(v * 3) * 4 });
  roots(img, cx, G, bw * 1.4, { seed: 5, n: 3, len: 30, rise: 28 });
  img.ellipse(cx + 2, G - 150, 9, 15, (x, y, u, v) => (Math.hypot(u, v) > 0.76 ? idx(BK, u > 0 ? 4 : 1) : EA[0]));   // a hollow like a mouth
  knot(img, cx - 10, G - 60); knot(img, cx + 8, G - 210);
  // where the perches meet the bole, their tops run on across its face to the middle (his footing there), a lit row and
  // a shade row under it, broken where the bark's furrows cross
  for (const [y0, xa, xb] of [[WW, cx - 30, cx - 1], [WE, cx, cx + 30]]) for (let x = xa; x <= xb; x++) { if (!img.a(x, y0) && !img.a(x, y0 + 1)) continue; img.px(x, y0, idx(BK, 5 - (hash(x, 1, 7) > 0.85 ? 1 : 0))); img.px(x, y0 + 1, hash(x >> 1, 2, 7) > 0.8 ? BK[1] : BK[3]); }
  for (const [x, len] of [[cx + 110, 56], [cx + 160, 84], [cx + 206, 44]]) noose(img, x, G - 202, G - 202 + len);
  for (let y = G - 204; y < G - 180; y++) { img.px(cx + 62, y, RT[3]); img.px(cx + 63, y, RT[1]); }   // one rope cut short
  crow(img, cx + 190, G - 218, true); crow(img, cx - 80, G - 288);
  outline(img, OL); return [img, cx, G]; }

// ---------------------------------------------------------------- the barrows
// a birch (h tall): a white stem with its black marks, a dark foot, drooping sprays of yellowed leaf, sky through them
export function birch(seed, h = 300) { const W = 150, img = new Img(W, h), cx = W / 2, lean = (v) => Math.sin(seed + v * 1.6) * 10 * (1 - v);
  for (let k = 0; k < 9; k++) { const v = 0.03 + k * 0.075 + hash(seed, k) * 0.02, x = cx + lean(v), y = 16 + (h - 18) * v, s = k % 2 ? 1 : -1, len = 34 + hash(seed, k + 20) * 26 - k;
    branch(img, [[x, y], [x + s * len * 0.5, y - 12], [x + s * len, y + 2]], 3, 1, { R: BIR, b: 1 });
    for (let i = 0.3; i < 1.05; i += 0.18) { const X = Math.round(x + s * len * i), Y = Math.round(y - 12 + Math.abs(i - 0.5) * 22), L = 10 + Math.floor(hash(k, Math.round(i * 10), seed) * 22);
      for (let j = 0; j < L; j++) { if (j % 5 === 4) continue; img.px(X + (j >> 3) * s, Y + j, BIRL[j % 10 < 5 ? 3 : 2]); if (j % 5 < 2) img.px(X + (j >> 3) * s + 1, Y + j, BIRL[4]); if (j % 5 === 2) img.px(X + (j >> 3) * s - 1, Y + j, BIRL[2]); } } }
  trunk(img, cx, 10, h - 2, 9, { wb: 15, seed, style: 'birch', lean });
  roots(img, cx, h - 2, 15, { seed, n: 1, len: 10, rise: 9, R: BIR, b: 1 });
  outline(img, BIR[0]); return [img, cx, h - 2]; }
// a yew (about 230 tall, 320 wide): a short bole of many stems grown together, a black crown in flat-bottomed pads
export function yew(seed) { const W = 330, H = 236, img = new Img(W, H), cx = W / 2, Y = [YEW[0], YEW[1], YEW[2], YEW[3], YEW[4], YEW[5]];
  for (const [s, dx, y] of [[-1, 110, 96], [1, 120, 90], [-1, 60, 60], [1, 50, 56]]) branch(img, [[cx, 150], [cx + s * dx * 0.5, y + 26], [cx + s * dx, y]], 14, 5, { R: RT, b: 2 });
  trunk(img, cx, 110, H - 2, 44, { wf: (v) => 44 + v * v * 30, seed, style: 'yew' }); roots(img, cx, H - 2, 66, { seed, n: 3, len: 26, rise: 22, R: RT, b: 2 });
  img.ellipse(cx - 6, H - 40, 6, 13, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? RT[1] : EA[0]));
  const P = (x, y, rx, ry, k, b = 1) => { mass(img, x, y, rx, ry, seed * 9 + k, { R: Y, b, size: 4.5, flat: true }); fringe(img, x, y, rx, ry * 0.7, seed * 9 + k + 50, { R: Y, b, top: true, n: 8 }); };
  P(cx, 84, 120, 44, 8, 1); P(cx - 106, 108, 54, 20, 0); P(cx + 112, 100, 58, 22, 1); P(cx - 50, 70, 60, 22, 2, 2); P(cx + 46, 62, 62, 24, 3, 2); P(cx, 32, 70, 24, 4, 2); P(cx - 130, 140, 30, 12, 5, 0); P(cx + 140, 134, 28, 12, 6, 0); P(cx, 96, 40, 14, 7, 0);
  outline(img, YEW[0]); return [img, cx, H - 2]; }

// ---------------------------------------------------------------- the blighted wood
// a burnt pine (h tall): a black pole, plated, its limbs burnt back to stubs, the top snapped
export function burntPine(seed, h = 300, o = {}) { const W = 130, img = new Img(W, h), cx = W / 2, r = rng(seed), top = 20 + Math.floor(r() * 20);
  for (let k = 0; k < 7; k++) { const v = 0.12 + k * 0.1 + r() * 0.04, y = top + (h - top) * v, s = k % 2 ? 1 : -1, len = 16 + r() * 30; branch(img, [[cx, y], [cx + s * len * 0.6, y + 2], [cx + s * len, y + 8 + r() * 6]], 5, 2, { R: CHAR, b: 1 + (s > 0 ? 1 : 0) }); }
  trunk(img, cx, top, h - 2, 16, { wb: 26, seed, style: 'char', rim: o.rim });
  for (let i = -8; i < 8; i++) { const hh = Math.floor(hash(i >> 1, 2, seed) * 16); for (let j = 0; j < hh; j++) img.px(cx + i, top - j, CHAR[i > 3 ? 2 : 1]); }
  roots(img, cx, h - 2, 26, { seed, n: 1, len: 14, rise: 12, R: CHAR, b: 1 });
  // a seam still alight low on the bole: a cluster, never a spark
  if (o.ember) for (const [i, j, c] of [[0, 0, 1], [1, 0, 2], [0, 1, 2], [1, 1, 3], [0, 2, 1], [1, 2, 2], [1, 3, 1]]) img.px(cx - 3 + i, h - 60 + j, EMB[c]);
  outline(img, CHAR[0]); return [img, cx, h - 2]; }
// a stump, cut or burnt: v 0 sawn (rings), 1 broken and charred, 2 a wide old oak stump with a sprout
export function stump(v) { const W = 70, H = 46, img = new Img(W, H), cx = W / 2, st = v === 1 ? 'char' : 'oak', w = v === 2 ? 40 : 26, hh = v === 2 ? 22 : 28;
  trunk(img, cx, H - hh, H - 2, w, { wb: w + 10, seed: 9 + v, style: st }); roots(img, cx, H - 2, w + 10, { seed: v + 2, n: 1, len: 14, rise: 12, R: st === 'char' ? CHAR : BK, b: st === 'char' ? 1 : 2 });
  if (v === 1) for (let i = 0; i < w; i++) { const k = Math.floor(hash(i >> 1, 1, 3) * 12); for (let j = 0; j < k; j++) img.px(cx - w / 2 + i, H - hh - j, CHAR[i > w * 0.6 ? 2 : 1]); }
  else img.ellipse(cx, H - hh, w / 2, 4, (x, y, u, v2) => idx(RT, Math.hypot(u, v2) > 0.85 ? 2 : (Math.floor(Math.hypot(u, v2) * 5) % 2 ? 4 : 5)));
  if (v === 2) { branch(img, [[cx + 12, H - hh], [cx + 16, H - hh - 16]], 2, 1, {}); leaves(img, cx + 17, H - hh - 18, 6, 4, 3, { n: 4, size: 2.4 }); }
  outline(img, st === 'char' ? CHAR[0] : OL); return [img, cx, H - 2]; }
