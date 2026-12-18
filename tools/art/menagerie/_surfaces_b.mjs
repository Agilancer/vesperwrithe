// The Menagerie's surfaces, part B: three walls (roster in _surfaces_a.mjs).
//  mn_wall_aviary_net    128  aviary netting on an iron frame: a KNOTTED net of uneven 5..8 px meshes (2 px knots), sagging between
//                             the stanchions, torn open in one place with the cut cords hanging, a cut ash perch lashed across
//  mn_wall_stockade      128  a strapped stockade of weathered brown baulks: squared, set tight, the east arris lit, adze dishes,
//                             checks, two flat iron straps with a square bolt through every baulk, gnawed scallops low down
//  mn_wall_ring_tiers    128  the ring's tiers, 16 px each: a lit seat board over its dark lip, the shadow under it with the legs,
//                             a painted riser worn to the wood where boots kicked; a missing seat and a stove-in riser
import { Tx, Fig, masonry, gritFaces, mottle, claws, knotNet, pnoise, pfbm, walk, wd, hash, rng, lerp, GR, LS, DP, IR, WD, OC, GB, FC, CP, GD, GL, ST, DT, BK, RG, BU, LT, BN,
  LM, rivet, rustRun, strawMat, stalk } from './_surfaces_kit.mjs';

const S = 128, md = (a, n) => ((a % n) + n) % n;
const keyOf = (x, y) => md(Math.round(x), S) + ',' + md(Math.round(y), S);
// the shadow a thing hung on a wall throws down and to the west, one pixel off its edge (onto what is not the thing)
function castShadow(T, set, d = -1) { for (const k of set) { const [x, y] = k.split(',').map(Number); if (!set.has(keyOf(x - 1, y + 1))) T.add(x - 1, y + 1, d); } }
// lay a figure and remember its pixels for the shadow
function layFig(T, F, set, contour) { F.lay(T, { contour }); for (const k of F.m.keys()) { const [x, y] = k.split(',').map(Number); set.add(keyOf(x, y)); } }
// a strap 2 px wide along points (thickened across its run), its east or upper pixel a step lighter
function strap2(F, pts, R, t) { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 1.5)), steep = Math.abs(by - ay) >= Math.abs(bx - ax);
  for (let k = 0; k <= n; k++) { const x = Math.round(lerp(ax, bx, k / n)), y = Math.round(lerp(ay, by, k / n)); if (steep) { F.put(x, y, R, t); F.put(x + 1, y, R, t + 0.6); } else { F.put(x, y, R, t + 0.6); F.put(x, y + 1, R, t); } } } }
// a horn along points: w0 at the base tapering to a point, banded by growth rings, the side to the light a step up
function horn(F, pts, w0, R, t, ring = 4) { const L = []; for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)); for (let k = 0; k < n; k++) L.push([lerp(ax, bx, k / n), lerp(ay, by, k / n)]); }
  L.push(pts[pts.length - 1]); let s = 0;
  L.forEach(([x, y], i) => { if (i) s += Math.hypot(x - L[i - 1][0], y - L[i - 1][1]); const u = i / (L.length - 1), w = 1 + (w0 - 1) * (1 - u) ** 0.6, r = (w - 1) / 2;
    const [px, py] = i + 1 < L.length ? [L[i + 1][0] - x, L[i + 1][1] - y] : [x - L[i - 1][0], y - L[i - 1][1]], n = Math.hypot(px, py) || 1, nx = -py / n, ny = px / n, lit = nx - ny > 0 ? 1 : -1;
    const band = u < 0.8 && Math.floor(s / ring) % 2 === 1 ? -0.6 : 0, tip = u > 0.82 ? 1 : 0;
    for (let d = -Math.ceil(r); d <= Math.ceil(r); d++) { if (Math.abs(d) > r + 0.25) continue; F.put(x + nx * d, y + ny * d, R, t + band + tip + (d * lit >= r - 0.5 && r >= 1 ? 1 : d * lit <= -r + 0.5 && r >= 1 ? -0.6 : 0)); } }); }
// gritstone behind the hung walls: long rough-pitched blocks on 8 px courses, now and then a stone of the browner bed
function gritBack(seed, tone = 2.4, R0 = GR, y0 = 3, amp = 0.7, mortar = null) {
  const T = new Tx(S), M = masonry(S, seed, { len: [22, 50], rough: 1, y0, dbl: (c, x0) => hash(c * 131 + x0, 3, seed) < 0.07 });
  gritFaces(T, M, seed + 1, { base: (b) => { const g = hash(b.id, 5, seed + 2); return g < 0.08 ? [R0 === GR ? LS : GR, tone - 0.4] : [R0, g > 0.85 ? tone - 0.6 : tone]; }, chip: 0.35, grain: 52, mac: amp ? mottle(seed + 3, amp, 6) : null, mortar });
  return { T, M };
}

export const ITEMS = [
  // ---- AVIARY NETTING
  { k: 'mn_wall_aviary_net', title: 'aviary netting: knotted cord net sagging between iron stanchions, torn open, a lashed ash perch', kind: 'wall', paint() {
    const T = new Tx(S);
    // beyond: the aviary's dark, a little light lost in it upper right, a far stanchion and a far perch as shapes
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const m = pfbm(x, y, 2, 2, 5102, S); T.set(x, y, DP, m > 0.62 ? 1.4 : m < 0.3 ? 0.4 : 1); }
    for (let y = 0; y < S; y++) { T.set(44, y, DP, 2); T.set(45, y, DP, 2.6); T.set(46, y, DP, 1.6); }
    for (let x = 52; x < 122; x++) { const y = 58 + Math.round(2 * Math.sin(x * 0.07)); T.set(x, y, DP, 2.6); T.set(x, y + 1, DP, 2); T.set(x, y + 2, DP, 1.4); }
    // the frame: two T-section stanchions at uneven centres and a flat rail
    const stan = [10, 77], rail = 30;
    // the net: knotted cord, meshes of their own sizes, hanging from the rail and sagging between the stanchions; torn open low
    // between them, the broken cords hanging from the knots round the hole
    const sag = (x, y) => { let nd = 99; for (const sx of stan) nd = Math.min(nd, Math.abs(wd(x, sx + 3, S)) - 3); return Math.round(6 * Math.sin((Math.PI * Math.min(1, Math.max(0, nd) / 28)) / 2)); };
    knotNet(T, { seed: 5105, sag, wrapY: true, b: 1.6, hole: (x, y) => ((wd(x, 58, S) / 10) ** 2 + ((y - 62) / 8) ** 2) < 1 });
    for (const sx of stan) { for (let y = 0; y < S; y++) { [1, 2, 3, 3, 4].forEach((t, i) => T.set(sx + i, y, IR, t)); T.set(sx + 5, y, IR, 1.4); T.set(sx - 1, y, DP, 0);
        if (md(y + sx, 6) < 2) { T.set(sx - 1, y, OC, md(y + sx, 6) ? 1 : 2); T.set(sx + 5, y + 1, OC, 2); T.set(sx + 6, y + 1, OC, 1); } }
      for (let y = 6 + (sx % 9); y < S; y += 26 + (sx % 7)) rivet(T, sx + 2, y, IR, 3); }
    for (let x = 0; x < S; x++) { [4, 3, 3, 1].forEach((t, j) => T.set(x, rail + j, IR, t - (j === 2 && hash(x >> 3, rail, 5104) < 0.3 ? 1 : 0))); T.set(x, rail + 4, DP, 0); if (md(x, 5) < 2) T.set(x, rail + 4, OC, md(x, 5) ? 1 : 2); }
    for (const sx of stan) for (let j = -1; j < 5; j++) for (let i = -2; i < 8; i++) T.set(sx + i, rail + j, IR, j === -1 ? 4 : j === 4 ? 1 : i === 7 ? 4 : i === -2 ? 1 : 3);
    rustRun(T, stan[0] + 6, rail + 5, 10, 1); rustRun(T, stan[1] - 1, rail + 5, 7, 2); rustRun(T, 40, rail + 4, 6, 3);
    // the perch: a cut ash branch, thick and thin along it, its bark lit along the top, a knot, a lopped side shoot, lashed at each stanchion
    const py = (x) => 92 + Math.round(1.6 * Math.sin((6.2832 * x) / S) + 0.7 * Math.sin((6.2832 * 3 * x) / S + 1));
    const th = (x) => 4 + (Math.cos((6.2832 * (x - 30)) / S) > 0.3 ? 1 : 0);
    for (let x = 0; x < S; x++) { const y0 = py(x), n = th(x); T.set(x, y0 - 1, DP, 0.6);
      for (let j = 0; j < n; j++) T.set(x, y0 + j, WD, j === 0 ? 4 : j === 1 ? 3.2 : j === n - 1 ? 1 : 2.4 - (hash(x >> 2, j, 5103) < 0.3 ? 0.8 : 0));
      if (md(x * 7 + 3, 23) < 3) T.set(x, y0 + 1, BK, 2); T.set(x, y0 + n, DP, 0); }
    for (const kx of [36, 101]) { const y0 = py(kx); T.set(kx, y0 + 1, WD, 0.6); T.set(kx + 1, y0 + 1, WD, 0.6); T.set(kx + 1, y0 + 2, WD, 1); T.set(kx + 2, y0 + 1, WD, 4); }
    { const x = 118, y0 = py(x); for (let j = 1; j <= 5; j++) { T.set(x + j, y0 - j, WD, 2.4); T.set(x + j + 1, y0 - j, WD, 3.4); T.set(x + j - 1, y0 - j, DP, 0.6); } T.set(x + 6, y0 - 6, WD, 5); T.set(x + 7, y0 - 6, WD, 4); T.set(x + 7, y0 - 5, WD, 3); }
    for (const sx of stan) { const y0 = py(sx); for (let k = 0; k < 4; k++) walk(sx - 2 + k * 2, y0 - 2, sx + k * 2, y0 + 5, (x, y) => T.set(x, y, OC, y < y0 ? 3 : 2)); T.set(sx + 7, y0 + 6, OC, 2); T.set(sx + 7, y0 + 7, OC, 1); T.set(sx + 8, y0 + 8, OC, 1); }
    // droppings dried down the frame under the perch, and feathers caught in the mesh (shaft lit, vane a step down, curling)
    for (const [x, n] of [[stan[1] + 2, 7], [62, 4]]) { const y0 = py(x) + th(x) + 1; for (let j = 0; j < n; j++) { T.set(x, y0 + j, LM, j < 2 ? 1 : 0); if (j < n - 3) T.set(x + 1, y0 + j, LM, 0); } }
    for (const [x, y, d] of [[29, 14, 1], [97, 57, 1], [58, 116, -1], [119, 10, -1]]) { for (let i = 0; i < 5; i++) { T.set(x + i * d, y - (i >> 1), BN, i === 0 ? 0 : 1.4); if (i > 0 && i < 4) T.set(x + i * d, y + 1 - (i >> 1), BN, 0.6); } }
    return T.img(); } },

  // ---- STRAPPED STOCKADE: squared baulks set tight, each face hewn flat (adze dishes, a check or two), its west arris in shade and
  // its east arris lit, two flat iron straps bolted through every baulk, gnawed at the arrises only where a beast can reach (20..40 px
  // above the floor at row 127)
  { k: 'mn_wall_stockade', title: 'strapped stockade: squared baulks set tight, adze dishes, flat iron straps bolted through, gnawing low', kind: 'wall', paint() {
    const T = new Tx(S), widths = [15, 13, 18, 16, 14, 19, 16, 17], straps = [20, 74];
    let x0 = 4; widths.forEach((w, k) => { const sd = 5200 + k * 13, base = [1.4, 1, 1.4, 1.4, 1, 1.4, 1, 1.4][k];
      for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) T.set(x0 + i, y, RG, i === 0 ? 0 : i === 1 ? base - 1 : i === w - 1 ? base + 1.4 : i === w - 2 ? base + 0.6 : base, k + 1);
      for (let c = 3; c < w - 3; c += 3 + Math.floor(hash(c, k, sd) * 4)) { let y = Math.floor(hash(c, 1, sd) * 20); while (y < S) { const run = 5 + Math.floor(hash(c, y, sd + 2) * 12); for (let j = 0; j < run; j++) if (T.ramp(x0 + c, y + j) === RG) T.set(x0 + c, y + j, BU, 0); y += run + 9 + Math.floor(hash(y, c, sd + 3) * 18); } }
      // adze dishes: shallow scoops across the face at uneven steps, the upper lip shaded, the lower lip catching the light
      let ay = Math.floor(hash(k, 3, sd) * 11); while (ay < S) { const ax = x0 + 2 + Math.floor(hash(k, ay, sd + 4) * Math.max(1, w - 10)), aw = 5 + Math.floor(hash(ay, k, sd + 5) * 4);
        for (let i = 1; i < aw - 1; i++) if (T.ramp(ax + i, ay + 1) === RG) { T.set(ax + i, ay + 1, BU, 0); if (i > 1 && i < aw - 2) T.set(ax + i, ay, RG, 0.4); } ay += 12 + Math.floor(hash(ay, k, sd + 6) * 16); }
      if (k % 3 !== 1) { const cx = x0 + 4 + Math.floor(hash(k, 9, sd) * (w - 8)), c0 = Math.floor(hash(k, 10, sd) * S), n = 14 + Math.floor(hash(k, 11, sd) * 22);
        for (let j = 0; j < n; j++) { const xx = cx + (j > n * 0.5 ? 1 : 0); T.add(xx, c0 + j, j < 2 || j > n - 3 ? -1 : -1.6); T.add(xx + 1, c0 + j, 0.6); } }
      // gnawing: scallops bitten out of an arris, low on the wall, the bite dark at its back, the fresh wood pale on its rim
      if (k % 3 !== 2) { const by = 90 + Math.floor(hash(k, 99, sd) * 15), east = k % 2 === 0, rr = 2 + (k % 3), dir = east ? -1 : 1, ex = east ? x0 + w - 1 : x0 + 1;
        for (const off of [0, 2 * rr + 1]) for (let j = -rr; j <= rr; j++) { const dd = Math.round(Math.sqrt(rr * rr - j * j) * 1.1); for (let i = 0; i < dd; i++) T.set(ex + dir * i, by + off + j, i === dd - 1 ? RG : DP, i === dd - 1 ? 3.4 : j < 0 ? 0 : 1); } }
      x0 += w; });
    // the straps: flat iron, a lit top edge and a dark foot, a square bolt head with its washer through every baulk, rust bled from some
    for (const sy of straps) { for (let x = 0; x < S; x++) [3, 2, 2, 2, 1].forEach((t, j) => T.set(x, sy + j, IR, t)); for (let x = 0; x < S; x++) T.add(x, sy + 5, -1);
      let xx = 4; widths.forEach((w, k) => { const cx = xx + (w >> 1) - 1 + (k % 2 ? 1 : -1);
        for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) T.set(cx - 1 + i, sy + 1 + j, IR, i === 3 || j === 0 ? 3 : 1.6); T.set(cx, sy + 2, IR, 4); T.set(cx + 1, sy + 2, IR, 3.4);
        if (hash(k, sy, 5214) < 0.6) rustRun(T, cx + (k % 2), sy + 5, 3 + Math.floor(hash(k, sy, 5215) * 8), k + sy); xx += w; }); }
    return T.img(); } },

  // ---- RING TIERS: 16 px tiers seen from the ring, each a seat board (a lit 2 px top, a dark lip), the dark of 6 rows under it with
  // the bench legs standing in it, and the riser: a painted band of 4 rows over a kicked board of 3. Joints, legs, paint and damage at
  // each tier's own places: a run of seat gone, a riser stove in, the paint kicked off, straw dropped on the seats.
  { k: 'mn_wall_ring_tiers', title: 'ring tiers: 16 px benches, lit seat, dark under it with the legs, painted riser, damage', kind: 'wall', paint() {
    const T = new Tx(S), hue = [[OC, 1.6], [CP, 1], [OC, 1.6], [ST, 2], [CP, 1], [OC, 1.6], [ST, 2], [CP, 1]];
    for (let tier = 0; tier < 8; tier++) { const y0 = tier * 16 + 2, sd = 5300 + tier * 17, r = rng(sd), [PR, pt] = hue[tier];
      const joints = []; let jx = Math.floor(r() * 30); while (jx < S + 30) { joints.push(md(jx, S)); jx += 30 + Math.floor(r() * 50); }
      const miss = tier === 3 ? [66, 92] : null, stove = tier === 6 ? 24 + Math.floor(r() * 60) : -99;
      for (let x = 0; x < S; x++) { const gone = miss && x >= miss[0] && x < miss[1];
        if (gone) { for (let j = 0; j < 3; j++) T.set(x, y0 + j, DP, 0); } else { T.set(x, y0, WD, 4); T.set(x, y0 + 1, WD, 3); T.set(x, y0 + 2, WD, 1); }
        for (let j = 3; j < 9; j++) T.set(x, y0 + j, BK, j < 5 ? 0 : 0.6 + (j === 8 ? 0.4 : 0));
        for (let j = 9; j < 13; j++) T.set(x, y0 + j, PR, pt + (j === 9 ? 0.6 : j === 12 ? -0.6 : 0));
        for (let j = 13; j < 16; j++) T.set(x, y0 + j, WD, j === 13 ? 2 : 1.4 - (j === 15 ? 0.6 : 0)); }
      for (const j of joints) if (!(miss && j >= miss[0] && j < miss[1])) for (let k = 0; k < 3; k++) { T.set(j, y0 + k, WD, 0.6); T.add(j + 1, y0 + k, 0.6); }
      // the legs: posts standing in the dark under the seat, lit on their east side, at the tier's own spacing
      let bx = 3 + Math.floor(r() * 20); while (bx < S - 3) { for (let j = 3; j < 9; j++) { T.set(bx, y0 + j, WD, 0.6); T.set(bx + 1, y0 + j, WD, 1.6); T.set(bx + 2, y0 + j, WD, j === 3 ? 0.6 : 2.4); } bx += 18 + Math.floor(r() * 26); }
      // the paint kicked off the riser's top in places, down to the wood; the riser's joints
      for (let x = 0; x < S; x++) { if (hash(x >> 2, tier, sd + 1) < 0.22) { T.set(x, y0 + 9, WD, 2); if (hash(x >> 1, tier, sd + 2) < 0.5) T.set(x, y0 + 10, WD, 1.6); } }
      for (const j of joints) for (let k = 9; k < 16; k++) T.set(md(j + 9, S), y0 + k, WD, 0.6);
      if (stove > 0) for (let j = 9; j < 16; j++) for (let i = 0; i < 9; i++) { const e = Math.abs(i - 4) * 0.7 + Math.abs(j - 12) * 1.05 + hash(i, j, sd + 3) * 0.9; if (e < 3.2) T.set(stove + i, y0 + j, DP, 0.4); else if (e < 4) T.set(stove + i, y0 + j, WD, i > 4 ? 3.4 : 1); }
      for (let k = 0; k < 3; k++) stalk(T, Math.floor(r() * S), y0 - 1 + (k % 2), 3 + Math.floor(r() * 3), 0, OC, 2.6, { node: false });
      if (miss) for (let x = miss[0]; x < miss[1]; x++) if (md(x - miss[0], 13) < 2) for (let j = 0; j < 3; j++) T.set(x, y0 + j, WD, md(x - miss[0], 13) ? 1.6 : 0.6); }
    return T.img(); } },
];
