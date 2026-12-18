// The Ossuary Catacombs, LARGE C: the rack of named skulls, the shoring frame, the spoil cart (roster in _large_a.mjs).
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, shade, step, tufa, lump, spoil, knob, boneGrid, boneCourses, skull, skullCourse, longBone, boneCurve, vertebra,
  stone, moulding, post, beam, strut, bar, rivet, ring, rust, chain, chainS, lamp, pan, bell, wicker, drape, crack, soot,
  H, cl, idx, TF, BN, DS, PL, CY, FR, OC, VG, LF, DP, WD, BK, I, BZ, FL, DT, RU, CP, E, Z, Img, SKULLS, KNOB, ivorySkull, IV } from './_large_kit.mjs';

// ---------------------------------------------------------------- the rack of named skulls
// The sexton's charnel rack: an oak frame of two posts, a back of upright boards, three shelves with a lipped front board and a pent
// board over the top on two brackets; on each shelf a row of skulls, painted as the custom is (a wreath of green leaves round the crown,
// red roses, a cross, a name across the brow in worn brown strokes no one can read now); in the foot long bones stacked crosswise, their
// knuckle ends to the front in courses.
// The rack's skulls: ivorySkull() in the kit (9 px, ivory, sockets, nasal notch, cheekbones, teeth, five turns, a painted brow on some).
const rackSkull = ivorySkull, SKR = IV;
const skullRack = () => mk(100, 86, (img) => {
  const yb = 85, x0 = 4, x1 = 95;
  // the back: upright boards behind the shelves, dark in the rack's own shadow
  for (let x = x0 + 5; x < x1 - 5; x++) for (let y = 14; y < yb - 2; y++) { const p = (x - x0 - 5) % 11; img.px(x, y, p === 0 ? WD[0] : p === 10 ? WD[2] : WD[1]); }
  // the posts, the pent board on its brackets, a moulded cap
  post(img, x0, 12, 6, yb - 12 + 1, WD, 2, { seed: 3 }); post(img, x1 - 6, 12, 6, yb - 12 + 1, WD, 3, { seed: 4 });
  beam(img, x0 - 3, 6, x1 - x0 + 7, 5, WD, 3, { seed: 5 }); hl(img, x0 - 3, 6, x1 - x0 + 7, WD[4]); beam(img, x0 - 1, 11, x1 - x0 + 3, 3, WD, 2, { seed: 6 });
  for (const x of [x0 + 2, x1 - 4]) { strut(img, x, 18, x + (x < 50 ? 5 : -5), 13, 2, WD, 2); }
  // three shelves, each a board with a lit front lip and a row of skulls on it: seven places a shelf, each skull its own turn, age and paint,
  // set a pixel apart or touching, one place empty (a ring in the dust where its skull was taken down), one skull sunk a pixel where the
  // board has warped
  const plan = [
    [[0, 0, 'wreath'], [2, -1, ''], [3, 0, 'name'], [1, 0, 'band'], [4, -1, ''], [0, 0, 'cross'], [2, 0, 'name']],
    [[3, 0, 'name'], [1, -1, ''], [0, 0, 'band'], null, [2, 0, 'wreath'], [4, 0, ''], [3, -1, 'name']],
    [[1, 0, ''], [0, -1, 'name'], [2, 0, 'cross'], [3, 0, 'wreath'], [0, -1, 'band'], [1, 0, 'name'], [4, -1, '']],
  ];
  [[30, 1], [48, 2], [66, 3]].forEach(([sy, seed], r) => {
    let xx = x0 + 8 + (r === 1 ? 1 : r === 2 ? -1 : 0);
    plan[r].forEach((p, k) => { const gap = H(k, r, 6) > 0.55 ? 2 : 1;
      if (!p) { for (let i = 1; i < 8; i++) img.px(xx + i, sy - 1, i === 1 || i === 7 ? WD[2] : DT[2]); xx += 9 + gap; return; }
      const [v, d, paint] = p, sink = r === 2 && k === 3 ? 1 : 0; rackSkull(img, xx, sy - 9 + sink, v, d, paint, k + r * 3); xx += 9 + gap; });
    beam(img, x0 + 5, sy, x1 - x0 - 10, 3, WD, 3, { seed: sy, hi: 2 }); hl(img, x0 + 5, sy + 3, x1 - x0 - 10, WD[0]); });
  // the foot: long bones stacked crosswise, knuckles out, in courses under the bottom shelf: the same old ivory as the skulls, a step down in
  // the rack's shadow, the knuckle kinds mixed (paired condyles, ball heads, broken shafts), plum gaps, a dark bed under each course
  { const fx = x0 + 6, fw = x1 - x0 - 12; rc(img, fx, 70, fw, 14, DT[1]);
    for (let r = 0, yy = 70; yy < 84; r++, yy += 5) { let xx = fx - Math.floor(H(r, 9, 3) * 4) - (r % 2) * 3, k = 0;
      while (xx < fx + fw) { const q = H(k, r, 19), kind = q < 0.4 ? 1 : q < 0.62 ? 0 : q < 0.78 ? 4 : q < 0.9 ? 2 : 3, g = KNOB[kind], kw = g[0].length, t = new Img(kw, g.length);
        boneGrid(t, g, 0, 0, { R: SKR, d: r === 0 ? -1 : -2, dim: H(k, r, 23) > 0.2, flip: kind === 1 && H(k, r, 29) > 0.5 });
        for (let j = 0; j < g.length; j++) for (let i = 0; i < kw; i++) { const X = xx + i, Y = yy + j; if (X >= fx && X < fx + fw && Y < 84 && t.a(i, j)) img.px(X, Y, t.get(i, j)); }
        xx += kw + (H(k, r, 31) > 0.7 ? 1 : 0); k++; }
      if (yy + 4 < 84) hl(img, fx, yy + 4, fw, DT[0]); } }
  beam(img, x0 + 5, yb - 1, x1 - x0 - 10, 2, WD, 1, { seed: 2, hi: 1 });
  // the rack's shadow under the pent board, a split in the left post, a nail and a scrap of tied cord on it
  shade(img, x0 + 6, 14, x1 - x0 - 12, 3, -1);
  for (let y = 40; y < 52; y++) img.px(x0 + 2, y, WD[0]);
  img.px(x1 - 4, 36, I[4]); img.px(x1 - 3, 36, I[3]); for (let y = 37; y < 42; y++) img.px(x1 - 4 + (y > 39 ? 1 : 0), y, Z.ragB[2]);
});

// ---------------------------------------------------------------- the shoring frame
// A gallery's tufa reinforcing arch, segmental, on two rock-cut piers with impost blocks; its key has dropped and a crack runs through the
// crown. Under it an oak frame keeps it up: a sole plate between the piers, two props, a head-tree under the crown packed with folding
// wedges, raking struts from the props' feet into the haunches, a waling piece across with iron dogs. An oil lamp hangs on a spike off the
// right prop (its lowest edge 88 over the floor); old soot on the soffit over it. Fallen tufa at the foot.
const shoring = () => mk(122, 150, (img) => {
  const yb = 149, cx = 61, spring = 50, span = 82, rise = 24, R = (span * span / 4 + rise * rise) / (2 * rise), ccy = spring - rise + R, ring2 = 11, xl = cx - span / 2, xr = cx + span / 2;
  const intra = (x) => ccy - Math.sqrt(Math.max(0, R * R - (x + 0.5 - cx) ** 2));
  // the piers (rock-cut, pick-banded) and their impost blocks
  tufa(img, 3, spring + 5, xl - 3, yb - spring - 4, { seed: 3, b: 4, band: 10, round: 1 }); tufa(img, xr, spring + 5, 121 - xr, yb - spring - 4, { seed: 4, b: 5, band: 10, round: 1, wide: true });
  for (const [x, w] of [[1, xl + 2], [xr - 2, 123 - xr]]) { tufa(img, x, spring, w, 5, { seed: x, b: 5, band: 5, round: 1, strokes: false }); hl(img, x, spring + 4, w, TF[2]); }
  // the arch ring: voussoirs between radial joints, each cut level and plumb at the extrados (stepped into the walling)
  const a0 = Math.atan2(spring - ccy, xl - cx), a1 = Math.atan2(spring - ccy, xr - cx), N = 13;
  for (let k = 0; k < N; k++) { const aa = a0 + (a1 - a0) * k / N, ab = a0 + (a1 - a0) * (k + 1) / N, am = (aa + ab) / 2, key = k === (N >> 1), drop = key ? 3 : 0;
    const topY = Math.round(ccy + Math.sin(am) * (R + ring2)), outX0 = Math.min(cx + Math.cos(aa) * (R + ring2), cx + Math.cos(ab) * (R + ring2)), outX1 = Math.max(cx + Math.cos(aa) * (R + ring2), cx + Math.cos(ab) * (R + ring2));
    for (let y = topY - 2; y < spring + 2; y++) for (let x = Math.floor(xl - ring2 - 2); x < Math.ceil(xr + ring2 + 2); x++) { const px = x + 0.5 - cx, py = y + 0.5 - ccy, d = Math.hypot(px, py), a = Math.atan2(py, px);
      if (a < Math.min(aa, ab) || a > Math.max(aa, ab) || d < R || y + 0.5 > spring) continue;
      if (y < topY) continue;
      const u = (a - Math.min(aa, ab)) / Math.abs(ab - aa); let t = 5 + (y === topY ? 2 : y === topY + 1 ? 1 : 0) + (u > 0.82 ? 1 : u < 0.12 ? -1 : 0) - (d < R + 1.2 ? 1 : 0) + (H(k, 3, 7) > 0.66 ? -1 : 0);
      img.px(x, y + drop, idx(TF, t)); }
    if (key) for (let y = topY; y < topY + 3; y++) for (let x = Math.round(outX0); x <= Math.round(outX1); x++) if (!img.a(x, y)) img.px(x, y, 0); }
  // the joints: a dark radial line between voussoirs
  for (let k = 1; k < N; k++) { const a = a0 + (a1 - a0) * k / N; for (let s = R; s < R + ring2 + 3; s += 0.5) { const X = Math.round(cx + Math.cos(a) * s), Y = Math.round(ccy + Math.sin(a) * s); if (img.a(X, Y)) img.px(X, Y, TF[1]); } }
  // the crack: from the dropped key down the soffit and up through the next joint
  crack(img, cx + 4, Math.round(intra(cx + 4)) - 1, 9, 0.5, -1, { seed: 4 }); crack(img, cx - 9, Math.round(intra(cx - 9)) - 1, 7, -0.3, -1, { seed: 6 });
  // soot on the soffit over where the lamp hangs
  for (let x = cx + 18; x < cx + 30; x++) { const y0 = Math.round(intra(x)); for (let j = 0; j < 3 - Math.abs(x - cx - 24) / 5; j++) on(img, x, y0 + j - 1, step(img.get(x, y0 + j - 1) || TF[3], -2)); }
  // the shoring: the sole plate, the props, the head-tree, its packing and folding wedges up to the soffit
  beam(img, xl + 2, yb - 5, span - 4, 5, WD, 2, { seed: 11 });
  const pl = cx - 22, pr = cx + 17;
  post(img, pl, 43, 6, yb - 5 - 43, WD, 2, { seed: 12, checks: 2 }); post(img, pr, 43, 6, yb - 5 - 43, WD, 3, { seed: 13, checks: 2 });
  beam(img, pl - 6, 36, pr - pl + 18, 7, WD, 3, { seed: 14 });
  for (const wx of [pl - 4, cx - 3, pr + 4]) { const top = Math.ceil(intra(wx + 3)) + (wx === cx - 3 ? 3 : 0), h = 36 - top; if (h <= 0) continue;
    for (let j = 0; j < h; j++) for (let i = 0; i < 7; i++) { const lower = j >= h / 2, slope = lower ? (j - h / 2) / (h / 2) : j / (h / 2); img.px(wx + i, top + j, idx(WD, (lower ? i < 7 - slope * 3 : i > slope * 3) ? 4 : 2) ); } hl(img, wx, top + (h >> 1), 7, WD[1]); }
  // the raking struts, the props' feet into the haunches; the waling piece with its iron dogs
  strut(img, pl + 1, yb - 7, xl + 5, Math.round(intra(xl + 5)) + 2, 4, WD, 2, { seed: 15 });
  strut(img, pr + 5, yb - 7, xr - 5, Math.round(intra(xr - 5)) + 2, 4, WD, 3, { seed: 16 });
  beam(img, pl - 2, 92, pr - pl + 10, 5, WD, 2, { seed: 17 });
  for (const [x, y] of [[pl + 1, 90], [pr + 1, 90], [pl + 1, 41], [pr + 1, 41]]) { hl(img, x, y, 4, I[3]); img.px(x, y + 1, I[2]); img.px(x + 3, y + 1, I[2]); }
  // the lamp: a spike driven into the right prop, three short chains down to a clay lamp (lowest edge 88 over the floor)
  const lx = pr + 11, ly = yb - 89; hl(img, pr + 6, 50, 5, I[3]); img.px(pr + 10, 50, I[4]); img.px(pr + 10, 51, I[2]);
  chainS(img, pr + 10, 52, lx - 2, ly - 5, I, 0); chainS(img, pr + 10, 52, lx + 5, ly - 5, I, 0);
  const fl = lamp(img, lx - 3, ly, { dir: 1, s: 1 });
  // fallen tufa at the foot of the left pier and under the crown
  spoil(img, 2, yb + 1, 26, 8, { seed: 5, b: 4 }); lump(img, cx - 6, yb - 4, 7, 4, { seed: 2 }); lump(img, cx + 30, yb + 1, 6, 3, { seed: 7, b: 4 });
  return [fl]; });

// ---------------------------------------------------------------- the spoil cart
// rasterise a board given in the cart's own frame (u along the box from the tail, v up from its bottom) at the tipped angle: each pixel is
// mapped back into the frame (never a turned bitmap), so the grain runs along the board
function frame(tx, ty, th) { const c = Math.cos(th), s = Math.sin(th);
  const to = (u, v) => [tx - u * c + v * s, ty - u * s - v * c];
  const back = (x, y) => { const dx = x - tx, dy = y - ty; return [-(dx * c + dy * s), (dx * s - dy * c)]; };
  return { to, back }; }
function board(img, F, u0, u1, v0, v1, R, b, o = {}) { const P = [F.to(u0, v0), F.to(u1, v0), F.to(u1, v1), F.to(u0, v1)], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), seed = o.seed ?? 2;
  for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) { const [u, v] = F.back(x + 0.5, y + 0.5); if (u < u0 || u > u1 || v < v0 || v > v1) continue;
    let t = b; if (v > v1 - 1) t += o.hi ?? 2; else if (v < v0 + 1) t -= 1; if (o.grain !== false && v > v0 + 1 && v < v1 - 1 && H(Math.floor(u / 5), Math.floor(v), seed) > 0.68) t -= 1; if (o.fn) t += o.fn(u, v) || 0; img.px(x, y, idx(R, t)); } }
const spoilCart = () => mk(124, 84, (img) => {
  const yb = 83, ax = 82, ay = yb - 14, wr = 14;
  // the cart's frame: the tail corner on the ground at (104, yb - 1), the box tipped back 38 degrees about the axle
  const th = 38 * Math.PI / 180, F = frame(104, yb - 1, th);
  // the far shaft (a step darker), drawn first
  board(img, F, 46, 108, 1.5, 4.5, WD, 1, { seed: 8 });
  // the spoil heap at the tail, spilt out of the open end, and lumps tumbling out of the box
  spoil(img, 88, yb + 1, 36, 15, { seed: 3, b: 4, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.95), 0.8) });
  // the box: three side boards, its floor's edge, iron corner plates and a mid strap with rivets
  for (let k = 0; k < 3; k++) board(img, F, 0, 50, k * 6, k * 6 + 6, WD, 3 - (k === 0 ? 1 : 0), { seed: 10 + k, hi: k === 2 ? 0 : 1 });
  for (const [u0, u1] of [[0, 4], [46, 50], [24, 27]]) board(img, F, u0, u1, -0.5, 18, I, 2, { grain: false, hi: 1, fn: (u) => (u > u1 - 1 ? 1 : 0) });
  for (const [u, v] of [[2, 3], [2, 14], [48, 3], [48, 14], [25.5, 9]]) { const [x, y] = F.to(u, v); rivet(img, Math.round(x), Math.round(y)); }
  // the rim: the top edge of the near side board as one clean lit line (a pixel a column); nothing of the box left above it
  const [rx0, ry0] = F.to(0, 18), [rx1, ry1] = F.to(50, 18), rim = new Map(), X0 = Math.round(rx0), X1 = Math.round(rx1), nr = X0 - X1;
  for (let i = 0; i <= nr; i++) rim.set(X0 - i, Math.round(ry0 + (ry1 - ry0) * i / nr));
  for (const [x, y] of rim) for (let yy = y - 4; yy < y; yy++) img.px(x, yy, 0);
  // the spoil heaped in the box over the rim: lumps in cells, dark joints, lit crests, the heap highest over the middle of the box
  const heap = (x, y) => { if (!rim.has(x) || y >= rim.get(x)) return false; const [u, v] = F.back(x + 0.5, y + 0.5); if (u < 0.5 || u > 49.5) return false;
    const hh = 1.5 + 5 * Math.pow(Math.sin(Math.PI * (u - 0.5) / 49), 0.8) + (H(Math.floor(u / 5), 3, 7) - 0.5) * 2.2; return v < 18 + hh; };
  for (let y = 20; y < yb; y++) for (let x = 60; x < 124; x++) { if (!heap(x, y)) continue; const cy0 = Math.floor(y / 3), cx0 = Math.floor((x + (cy0 % 2) * 2) / 4), h = H(cx0, cy0, 31);
    let t = 4 + (h > 0.7 ? 1 : h < 0.25 ? -1 : 0); if ((x + (cy0 % 2) * 2) % 4 === 0) t -= 1; if (!heap(x, y - 1)) t = 6; else if (!heap(x + 1, y)) t += 1; img.px(x, y, idx(TF, t)); }
  for (const [x, y] of rim) img.px(x, y, WD[5]);
  // the bearer under the box over the axle, the near shaft running on from the box to a turned grip
  board(img, F, 20, 30, -4, 0, WD, 2, { seed: 4 });
  board(img, F, 44, 112, 1, 4.5, WD, 3, { seed: 9 }); board(img, F, 106, 113, 1.5, 4, WD, 4, { grain: false });
  // the wheel: a solid wheel of three planks with two battens across, an iron tyre with its nails, a nave and its linchpin
  for (let y = ay - wr; y <= ay + wr; y++) for (let x = ax - wr; x <= ax + wr; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - ay); if (d > wr) continue; const l = (x + 0.5 - ax) * 0.6 - (y + 0.5 - ay) * 0.8;
    if (d > wr - 2) { img.px(x, y, I[cl(2 + (l > 5 ? 2 : l > 0 ? 1 : l < -6 ? -1 : 0) - (d < wr - 1 ? 1 : 0), 0, 5)]); continue; }
    const plank = Math.floor((x - (ax - wr + 2)) / 8.7), px = (x - (ax - wr + 2)) % 8.7; let t = 3 + (l > 4 ? 1 : l < -5 ? -1 : 0); if (px < 1) t = 1; if (H(plank, y >> 2, 5) > 0.7) t -= 1; img.px(x, y, idx(WD, t)); }
  for (const dy of [-6, 5]) for (let x = ax - wr + 3; x <= ax + wr - 3; x++) { const y = ay + dy + Math.round((x - ax) * 0.08); img.px(x, y, WD[4]); img.px(x, y + 1, WD[2]); img.px(x, y + 2, WD[1]); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, X = Math.round(ax + Math.cos(a) * (wr - 1)), Y = Math.round(ay + Math.sin(a) * (wr - 1)); img.px(X, Y, I[4]); }
  for (let y = ay - 3; y <= ay + 3; y++) for (let x = ax - 3; x <= ax + 3; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - ay); if (d > 3.3) continue; img.px(x, y, d < 1.4 ? I[x >= ax ? 4 : 2] : idx(WD, 2 + (x > ax ? 2 : 0))); }
  img.px(ax, ay - 4, I[3]); img.px(ax, ay - 5, I[4]);
  // the fossor's pick, its head on the ground (a point to the left, a narrow blade to the right) and its ash haft leant up against the tyre
  shape(img, (sh) => { sh.poly([[40, yb - 1], [48, yb - 3], [53, yb - 3], [61, yb - 2], [62, yb + 1], [40, yb + 1]], 1); sh.rect(49, yb - 5, 4, 5, 2); }, { 1: bx(I, 2, { hi: 2 }), 2: bx(I, 3, { hi: 1 }) });
  strut(img, 51, yb - 4, 69, yb - 24, 2, WD, 3, { seed: 3 });
  // a wicker basket of spoil on the ground at the left: withies over stakes, a rim, a rope handle, spoil heaped in it
  const bx0 = 10, bw = 24, bh = 14;
  for (let j = 0; j < 4; j++) lump(img, bx0 + 4 + j * 5, yb - bh + 2, 7, 4, { seed: 20 + j, b: 5 });
  wicker(img, bx0, yb - bh, bw, bh, { R: WD, b: 2, pitch: 4 }); for (let j = 0; j < bh; j++) { img.px(bx0 - 1 + (j < 3 ? 0 : 0), yb - bh + j, 0); }
  for (let i = 0; i < bw; i++) { img.px(bx0 + i, yb - bh, WD[4]); img.px(bx0 + i, yb - bh + 1, WD[2]); }
  for (let k = 0; k <= 10; k++) { const t = k / 10, x = Math.round(bx0 + 3 + t * (bw - 6)), y = Math.round(yb - bh - Math.sin(t * Math.PI) * 6); img.px(x, y, Z.ragB[2]); img.px(x, y + 1, Z.ragB[1]); }
  // crumbs of tufa under the box mouth and along the ground
  for (const [x, w, h, s] of [[34, 5, 2, 1], [62, 4, 2, 2], [0, 6, 2, 3]]) lump(img, x + (w >> 1), yb + 1, w, h, { seed: s, b: 4 });
});

export const ITEMS = [
  lg('lg_skull_rack', 'The charnel rack of named skulls: an oak frame of two posts with upright back boards, three lipped shelves of skulls painted as the custom is (a wreath of green earth round the crown, red roses, a cross, a name and a date across the brow in worn strokes no one can read), a pent board on brackets, long bones stacked crosswise in its foot with their knuckles out', 'floor', skullRack),
  lg('lg_shoring_frame', 'A cracked tufa reinforcing arch (voussoirs stepped at the extrados, impost blocks, a dropped key) on rock-cut piers, held up by an oak shoring frame: sole plate, two props, a head-tree packed with folding wedges to the soffit, raking struts into the haunches, a waling piece with iron dogs; a clay oil lamp hung on three chains from a spike in a prop (lowest edge 88, flames) under old soot; fallen tufa', 'floor', shoring),
  lg('lg_spoil_cart', 'The diggers\' tipping hand-cart parked tipped back (shafts up to 76): a box of three side boards with iron corner plates and strap on a bearer over a solid wheel of three planks (two battens, an iron tyre, a nave and linchpin), the tufa spoil spilt from its open tail into a heap, a fossor\'s pick with its head on the ground and its haft leant on the wheel, a wicker basket of spoil with a rope handle', 'floor', spoilCart),
];
