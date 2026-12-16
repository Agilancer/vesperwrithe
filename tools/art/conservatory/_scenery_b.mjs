// Thorn Conservatory, FLOOR scenery part b: the thorn (nettle, bramble, briar crown, a jar and a run of staging taken by briar) and the
// potting shed's terracotta (long toms, the rhubarb forcer, crocks, canes in a drainpipe). Roster in _scenery_a.mjs.
import { E as EE, Z as ZZ } from '../deco/_brush.mjs';
import { CRM } from './_scenery_kit.mjs';
import { mk, item, Shape, render, idx, H, lerp, on, spline, stroke, ribbon, blade, pot, shard, tiles, beam, post, rod, cane, briarLeaf, loam,
  GN, DK, NT, BC, TC, TO, RU, RB, RG, FB, BN, DT, EA, BK, WD, I, SO, DL, BMB, BZ, GR, LF, RT, LEAFW } from './_scenery_kit.mjs';

// nettle leaf: ovate with a pointed tip, its edge cut into teeth
const toothed = (t) => LEAFW.ovate(t) * (t > 0.15 && t < 0.92 ? 0.8 + 0.2 * ((t * 9) % 1 < 0.5 ? 1 : 0) : 1);
// hips: a little dull oval with a dark calyx tuft, lit on its upper right
function hip(img, x, y) { const R = [RT[0], RT[1], RT[2], ZZ.tabard[2]]; for (const [i, j, t] of [[0, 0, 2], [1, 0, 3], [-1, 1, 1], [0, 1, 2], [1, 1, 2], [0, 2, 1], [-1, 2, 0], [1, 2, 1]]) img.px(x + i, y + j, R[t]); img.px(x, y - 1, BK[1]); }

// ---------------------------------------------------------------- nettles up through the tiles
const nettleClump = () => mk(36, 40, (img) => {
  const yb = 39;
  // the stems: square-sided, upright; leaves in opposite pairs at each node hanging out and down (big below, small above), each next pair
  // turned a quarter (one leaf of it hangs down in front of the stem); green catkins hanging from the upper axils; a tuft at the tip
  const stems = [[17, 37, 1], [22, 32, 4], [12, 29, -4], [27, 22, 5], [7, 18, -5]];
  stems.forEach(([x0, h, lean], k) => { const top = [x0 + lean, yb - h], pts = [[x0, yb], [x0 + lean * 0.35, yb - h * 0.5], top];
    stroke(img, pts, (t) => idx(NT, 2 - (t < 0.12 ? 1 : 0)));
    const S = spline(pts, 0.25); let node = 0; void k;
    for (let d = 5 + (k % 2) * 2; d < h - 3; d += 6, node++) { const s = S.find((q) => q.s >= d); if (!s) break; const big = Math.max(0, 1 - d / h), L = 3 + big * 3.4, W = 2 + big * 1.4, drop = 0.4 + big * 0.4;
      if (node % 2 === 0) for (const sd of [-1, 1]) blade(img, [[s.x + sd * 0.6, s.y], [s.x + sd * L * 0.55, s.y + L * drop * 0.3], [s.x + sd * L, s.y + L * drop]], W, NT, 1, { shape: toothed, rib: false, edge: 1 });
      else { const sd = (k + node) % 2 ? 1 : -1; blade(img, [[s.x + sd * 0.6, s.y], [s.x + sd * L * 0.5, s.y + L * 0.35], [s.x + sd * L * 0.75, s.y + L * 0.9]], W, NT, 1, { shape: toothed, rib: false, edge: 1 });
        blade(img, [[s.x, s.y + 0.5], [s.x - sd * 0.8, s.y + L * 0.45], [s.x - sd * 0.6, s.y + L * 0.85]], W * 0.9, NT, 1, { shape: toothed, rib: false }); }
      if (node >= 1 && d > h * 0.45) for (const sd of [-1, 1]) { if ((k + node + (sd > 0 ? 1 : 0)) % 2) continue; const cx2 = Math.floor(s.x + sd * 1.5); for (let j = 1; j < 6; j++) img.px(cx2 + (j > 3 ? sd : 0), Math.floor(s.y) + j, NT[j % 2 ? 2 : 3]); } }
    for (const sd of [-1, 1]) blade(img, [[top[0], top[1] + 1.5], [top[0] + sd * 1.5, top[1] - 0.5], [top[0] + sd * 2.5, top[1] - 1.5]], 1.8, NT, 3, { shape: 'ovate', rib: false });
    img.px(Math.floor(top[0]), Math.floor(top[1]) - 1, NT[3]); });
  // the quarry tiles heaved up round the root
  tiles(img, yb + 1, [[1, 6, 0, 0], [7, 6, 1, -0.25], [23, 6, 1, 0.3], [29, 6, 0, 0]], { R: TO, b: 2 });
  for (let x = 13; x < 23; x++) img.px(x, yb, SO[x % 3 === 0 ? 1 : 2]);
});

// ---------------------------------------------------------------- bramble loops
const brambleClump = () => mk(62, 38, (img) => {
  const yb = 37;
  // canes: up from the crown, over in an arch, down to root at the tip (a little tuft of roots where each touches the floor)
  const C = [[[26, yb], [20, 16], [10, 14], [3, yb]], [[29, yb], [34, 10], [48, 12], [58, yb]], [[27, yb], [26, 6], [18, 4], [13, 20]], [[30, yb], [40, 20], [50, 24], [53, yb]], [[28, yb], [30, 14], [38, 6], [42, 12]], [[25, yb], [16, 26], [9, 28], [8, yb]]];
  const S = C.map((pts, k) => cane(img, pts, 2.6 - (k % 2) * 0.4, 1.2, { gap: 4, seed: k + 1, side: k % 2 ? 1 : -1 }));
  // leaves: five leaflets on the old canes, three on the young; a few turned wine-dark
  S.forEach((ss, k) => { let next = 6 + k; for (const s of ss) { if (s.s < next || s.t > 0.9 || s.y > yb - 5) continue; next = s.s + 10 + (k % 3); const sd = Math.floor(s.s / 7) % 2 ? 1 : -1, a = Math.atan2(s.ty, s.tx) + sd * 1.25 - 0.25;
    briarLeaf(img, s.x, s.y, a, 0.95, { n: k < 3 ? 5 : 3, palm: true, R: H(k, Math.floor(s.s), 4) > 0.93 ? [BK[0], RT[0], RT[1], RT[2], ZZ.tabard[2]] : DK, b: 2 }); } });
  for (const [x, y] of [[3, yb], [58, yb], [53, yb], [8, yb]]) { img.px(x - 1, y, DT[1]); img.px(x + 1, y, DT[1]); img.px(x, y, DT[2]); }
  // fruit: a few dull black berries and a hard red one, well up the canes
  for (const [x, y, r] of [[17, 8, 0], [38, 9, 0], [44, 13, 1], [12, 16, 0]]) { const R = r ? [RT[0], RT[1], RT[2]] : [EE.deep[0], ZZ.hair[0], ZZ.hair[1]]; for (const [i, j, t] of [[0, 0, 2], [1, 0, 2], [0, 1, 1], [1, 1, 1], [-1, 1, 1], [0, 2, 0]]) img.px(x + i, y + j, R[t]); img.px(x + 1, y, r ? RT[2] : ZZ.hair[2]); }
});

// ---------------------------------------------------------------- an old briar crown heaving the tiles
const briarStump = () => mk(48, 66, (img) => {
  const yb = 65, cx = 24, WOOD = [BK[0], BK[1], BK[2], RT[0], BK[3], BK[4]];
  // the whips: up from the crown, arching over at the top, hooked thorns hooking back down each cane
  const W = [[[20, 56], [17, 36], [12, 16], [6, 10], [3, 15]], [[24, 55], [25, 30], [27, 10], [33, 3], [38, 8]], [[28, 56], [33, 38], [40, 22], [45, 24]], [[22, 56], [21, 40], [23, 26], [19, 20]], [[26, 56], [30, 44], [37, 38], [42, 44]]];
  const S = W.map((pts, k) => cane(img, pts, 2.8 - (k % 3) * 0.3, 1.1, { gap: 5, seed: k + 3, side: k % 2 ? 1 : -1 }));
  S.forEach((ss, k) => { let next = 14 + k * 3; for (const s of ss) { if (s.s < next || s.t > 0.94) continue; next = s.s + 11; const sd = Math.floor(s.s / 11) % 2 ? 1 : -1; briarLeaf(img, s.x, s.y, Math.atan2(s.ty, s.tx) + sd * 1.3, 0.9, { n: 5, R: DK, b: 2 }); } });
  hip(img, 37, 9); hip(img, 40, 11); hip(img, 35, 12);
  // two pruned stubs, cut square, the cut face showing pale wood
  for (const [x, top] of [[17, 49], [30, 51]]) { ribbon(img, [[x + 1, 57], [x, top]], 3, (t, u, lit) => idx(BC, 2 + (lit > 0.2 ? 1 : -1))); img.px(x - 1, top, WD[3]); img.px(x, top, WD[4]); img.px(x + 1, top, WD[3]); }
  // the crown: a gnarled knot of old wood, bulging, its bark cracked, roots gripping down between the tiles
  for (let y = 54; y <= yb; y++) { const v = (y - 54) / 11, hw = 7 + Math.sin(v * Math.PI * 0.8) * 2 + (y > 62 ? 2 : 0);
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), q = H(x >> 1, y >> 1, 9), lump = Math.sin(x * 0.9 + y * 0.4) > 0.5;
      let t = 2 + (u > 0.6 ? 1 : u < 0.22 ? -1 : 0) + (lump ? 1 : 0) - (q > 0.82 ? 1 : 0); if (y === 54 && u > 0.2) t += 1; img.px(x, y, idx(WOOD, t)); } }
  for (const [x, y] of [[20, 57], [21, 58], [27, 59], [28, 60], [23, 62]]) img.px(x, y, BK[0]);
  // the quarry tiles round it, tipped up by the swelling root
  tiles(img, yb + 1, [[0, 7, 0, 0], [7, 7, 1, -0.3], [33, 7, 2, 0.35], [40, 7, 0, 0]], { R: TO, b: 2 });
  // a cut cane lying on the tiles at the right
  cane(img, [[30, 63], [38, 62], [46, 63]], 1.6, 1.2, { gap: 4, seed: 9, noUp: true });
});

// ---------------------------------------------------------------- a big oil jar burst by the briar
const briarJar = () => mk(48, 52, (img) => {
  const cx = 22, yb = 51, top = 17;
  // canes behind the jar first: up out of the mouth and over
  const back = [[[21, top + 2], [16, 6], [8, 3], [3, 10]], [[24, top + 2], [30, 4], [38, 2], [42, 8]]];
  const SB = back.map((p, k) => cane(img, p, 2.2, 1.1, { gap: 5, seed: 20 + k, side: k ? 1 : -1 }));
  SB.forEach((ss, k) => { let next = 8; for (const s of ss) { if (s.s < next || s.t > 0.92) continue; next = s.s + 10; briarLeaf(img, s.x, s.y, Math.atan2(s.ty, s.tx) + (k ? 1.3 : -1.3), 0.9, { n: 5, R: DK, b: 2 }); } });
  hip(img, 41, 9);
  // the jar: a narrow foot, a full belly, a short neck under a thick rolled lip, two raised rope bands round the shoulder and belly
  const sh = new Shape(48, 52); sh.turn(cx, [[top + 3, 6], [top + 5, 8], [top + 9, 12], [top + 16, 14], [top + 24, 13], [top + 30, 10], [yb, 8]], 2); sh.rect(cx - 8, top, 16, 3, 1);
  render(img, sh, { 1: { R: TO, b: 2, mode: 'box', hi: 1 }, 2: { R: TO, b: 2, mode: 'cyl', hi: 0, lo: 1 } });
  for (const by of [top + 8, top + 19]) for (let x = 0; x < 48; x++) { if (sh.get(x, by) !== 2) continue; const k = (x + by) % 3; img.px(x, by, idx(TO, 2 + (k === 0 ? 1 : 0) + (x > cx + 3 ? 1 : 0))); img.px(x, by + 1, idx(TO, 1 + (k === 1 ? 1 : 0) + (x > cx + 3 ? 1 : 0))); }
  for (let x = 0; x < 48; x++) if (sh.get(x, top + 3) === 2) img.px(x, top + 3, idx(TO, 1));
  // salt bloom down from the shoulder band, green at the shaded foot
  for (const [x, y, n] of [[cx - 9, top + 11, 3], [cx + 4, top + 22, 2], [cx - 6, top + 25, 2]]) for (let i = 0; i < n; i++) on(img, x + i, y, FB[1]);
  for (let x = cx - 9; x < cx - 2; x++) for (let j = 0; j < 1 + ((x * 7) % 3); j++) on(img, x, yb - j, GR[1 + (j === 0 ? 0 : 1)]);
  // the split: a crack down from the lip; a shard has fallen out of the lower belly and lies at the foot; roots show in the hole
  let X = cx + 2; for (let y = top + 1; y < top + 24; y++) { if (H(y, 3, 7) > 0.6) X += H(y, 4, 7) > 0.45 ? 1 : -1; on(img, X, y, EA[0]); on(img, X + 1, y, idx(TO, 3)); }
  const hole = [[cx + 3, top + 21], [cx + 11, top + 19], [cx + 12, top + 27], [cx + 6, top + 30], [cx + 2, top + 26]];
  const hs = new Shape(48, 52); hs.poly(hole, 1); for (let y = 0; y < 52; y++) for (let x = 0; x < 48; x++) if (hs.get(x, y)) img.px(x, y, (x + y) % 4 === 0 ? RT[1] : (x * 3 + y) % 5 === 0 ? BK[2] : EA[1]);
  for (let i = 0; i < 6; i++) { stroke(img, [[cx + 4 + i, top + 22 + (i % 3)], [cx + 6 + i * 0.6, top + 25], [cx + 5 + i, top + 29]], i % 2 ? RT[1] : BK[1]); }
  for (let x = 0; x < 48; x++) for (let y = 0; y < 52; y++) if (hs.get(x, y) && !hs.get(x - 1, y)) on(img, x - 1, y, idx(TO, 0));
  shard(img, 33, yb - 2, 9, { R: TO, b: 2, bow: 1, inside: true });
  // canes in front: out over the lip and down the jar's sides to the floor
  const front = [[[20, top + 1], [12, top - 2], [6, top + 10], [4, yb - 1]], [[25, top + 1], [34, top - 1], [40, top + 12], [44, yb]], [[23, top + 24], [30, top + 32], [37, yb]]];
  const SF = front.map((p, k) => cane(img, p, k === 2 ? 1.6 : 2.4, 1.1, { gap: 5, seed: 30 + k, side: k ? -1 : 1 }));
  SF.forEach((ss, k) => { let next = 9; for (const s of ss) { if (s.s < next || s.t > 0.85 || s.y > yb - 6) continue; next = s.s + 12; briarLeaf(img, s.x, s.y, Math.atan2(s.ty, s.tx) + (k ? -1.3 : 1.3), 0.85, { n: 3, R: DK, b: 2 }); } });
});

// ---------------------------------------------------------------- a run of staging fallen to the briar
const briarStaging = () => mk(68, 42, (img) => {
  const yb = 41;
  // briar behind: up from the floor through the slats and over
  const back = [[[30, yb], [27, 20], [22, 8], [14, 6], [10, 12]], [[44, yb], [47, 18], [52, 4], [58, 2], [63, 8]]];
  const SB = back.map((p, k) => cane(img, p, 2.4, 1.1, { gap: 5, seed: 40 + k, side: k ? 1 : -1 }));
  SB.forEach((ss, k) => { let next = 14; for (const s of ss) { if (s.s < next || s.t > 0.94) continue; next = s.s + 11; briarLeaf(img, s.x, s.y, Math.atan2(s.ty, s.tx) + (Math.floor(s.s / 11) % 2 ? 1.3 : -1.3), 0.9, { n: 5, R: DK, b: 2 }); } });
  hip(img, 60, 5);
  // the staging: the right-hand trestle still stands (top at 34 over the floor), the left legs gave way and the top slopes to the floor
  const A = [3, yb - 3], B = [64, yb - 34];
  post(img, 60, B[1] + 3, 3, yb - B[1] - 3, DL, 2, { seed: 3 }); post(img, 37, yb - 21, 3, 21, DL, 2, { seed: 4 });
  rod(img, 38, yb - 6, 60, yb - 14, DL, 2, 2);                                                      // a brace between the standing legs
  // the slatted top: the ends of the slats along its front edge (lit tops, dark gaps), the front rail under them; laid along the slope
  ribbon(img, [A, B], 2, (t, u, lit, s) => (s.s % 3.2 < 2.2 ? idx(DL, u < 0 ? 4 : 3) : idx(DL, 0)));
  ribbon(img, [[A[0], A[1] + 2.5], [B[0], B[1] + 2.5]], 3, (t, u, lit, s) => idx(DL, 2 + (u < -0.4 ? 1 : u > 0.5 ? -1 : 0) - (Math.floor(s.s / 5) % 4 === 1 && Math.abs(u) < 0.5 ? 1 : 0)));
  // the broken leg lying under the fallen end, split at its foot
  rod(img, 8, yb - 1, 22, yb - 4, DL, 2, 2); for (const [x, y] of [[22, yb - 5], [23, yb - 6]]) img.px(x, y, DL[4]);
  // the pots: two still standing at the high end, one slid and tipped, one fallen and broken on the floor with its soil spilt
  pot(img, 56, B[1] + 2, 8, 7, { R: TO, b: 2, rh: 2, taper: 1, seed: 2 }); pot(img, 47, yb - 30, 8, 7, { R: TC, b: 2, rh: 2, taper: 1, seed: 3 });
  const tilt = new Shape(68, 42); tilt.poly([[25, yb - 19], [32, yb - 23], [35, yb - 16], [29, yb - 13]], 1); tilt.poly([[24, yb - 20], [32, yb - 24.5], [33, yb - 23], [25, yb - 18.5]], 2);
  render(img, tilt, { 1: { R: TO, b: 2, mode: 'box', hi: 1 }, 2: { R: TO, b: 3, mode: 'box', hi: 1 } });
  loam(img, 40, yb + 1, 14, 3, { seed: 5 }); shard(img, 42, yb - 3, 6, { R: TC, b: 2, bow: 1, inside: true }); shard(img, 49, yb - 2, 5, { R: TC, b: 2, bow: -1 }); shard(img, 54, yb - 1, 4, { R: TC, b: 3, bow: 0 });
  // briar in front: a cane up round the standing leg and over the rail
  const front = [[[58, yb], [62, 26], [58, 14], [50, 10], [46, 14]], [[12, yb], [16, yb - 10], [20, yb - 14], [26, yb - 12]]];
  const SF = front.map((p, k) => cane(img, p, 2, 1.1, { gap: 5, seed: 50 + k, side: k ? 1 : -1 }));
  SF.forEach((ss, k) => { let next = 9; for (const s of ss) { if (s.s < next || s.t > 0.9 || s.y > yb - 6) continue; next = s.s + 12; briarLeaf(img, s.x, s.y, Math.atan2(s.ty, s.tx) + (k ? -1.3 : 1.3), 0.85, { n: 3, R: DK, b: 2 }); } });
});

// ---------------------------------------------------------------- long toms
const longToms = () => mk(48, 26, (img) => {
  const yb = 25;
  pot(img, 8, yb, 12, 23, { R: TO, b: 2, rh: 2, taper: 2.4, bloom: 3, algae: 0.4, seed: 11 });
  pot(img, 20, yb, 11, 19, { R: TC, b: 2, rh: 2, taper: 2.2, bloom: 2, seed: 12, crack: 6, crackLen: 9 });
  for (let x = 15; x < 25; x++) { if (img.a(x, yb - 11)) img.px(x, yb - 11, idx(I, x > 21 ? 3 : 2)); } img.px(24, yb - 12, I[4]); img.px(25, yb - 12, I[3]);   // wire bound round the crack
  pot(img, 30, yb, 9, 15, { R: TO, b: 2, rh: 2, taper: 1.8, bloom: 2, algae: 0.5, seed: 13, chip: [5] });
  // one lying on its side, its mouth to the right: banded top to bottom, the rim seen edge-on as a lit collar
  for (let x = 35; x <= 46; x++) { const u = (x - 35) / 11, hh = lerp(3, 4.6, u), cy0 = yb - 5;
    for (let y = Math.round(cy0 - hh); y <= Math.round(cy0 + hh); y++) { const v = (y - (cy0 - hh)) / (2 * hh); let t = 2 + (v < 0.18 ? 2 : v < 0.4 ? 1 : v < 0.72 ? 0 : -1); if (x >= 44) t += 1; if (x === 46) t = 2 + (v < 0.3 ? 2 : 1); img.px(x, y, idx(TC, t)); } }
  for (let y = yb - 9; y <= yb - 1; y++) img.px(43, y, TC[1]);
  for (const [x, y] of [[36, yb - 8], [37, yb - 8], [39, yb - 2]]) on(img, x, y, FB[1]);
});

// ---------------------------------------------------------------- a rhubarb forcer (the castle's bell, gently)
const rhubarbForcer = () => mk(34, 34, (img) => {
  const cx = 14, yb = 33;
  // forced leaves crumpled up out of its mouth, pale yellow for want of light, on pink stalks
  const PY = [RB[1], RB[2], RB[3], CRM[1], CRM[2]];
  for (const [x0, x1, y] of [[cx - 1, cx - 4, 4], [cx + 1, cx + 4, 3], [cx, cx, 2]]) stroke(img, [[x0, 9], [x1, y + 2]], ZZ.tabard[x0 === cx ? 3 : 2]);
  const lf = new Shape(34, 34); lf.ell(cx - 4, 4.5, 3, 2.2, 1); lf.ell(cx + 4, 3.5, 3.2, 2.2, 2); lf.ell(cx, 2.5, 2.2, 1.8, 2);
  render(img, lf, { 1: { R: PY, b: 2, mode: 'ball' }, 2: { R: PY, b: 2, mode: 'ball' } });
  for (const [x, y] of [[cx - 5, 4], [cx - 4, 5], [cx + 3, 3], [cx + 4, 4], [cx - 1, 2]]) img.px(x, y, RB[1]);
  // the forcer: a tall clay bell, the mouth at its crown open (its lid is off), a flared lip at its foot
  const sh = new Shape(34, 34); sh.turn(cx, [[8, 4], [9, 5], [11, 6.5], [13, 7.6], [16, 8.2], [22, 8.6], [27, 9.4], [30, 10.6], [31, 11.4], [yb, 11.6]], 1);
  render(img, sh, { 1: { R: TO, b: 2, mode: 'cyl', hi: 1, lo: 1 } });
  for (let x = cx - 4; x < cx + 4; x++) { img.px(x, 8, idx(TO, x > cx ? 4 : 3)); }
  for (const [y, d] of [[13, 1], [27, 1], [30, 0]]) for (let x = 0; x < 34; x++) if (sh.get(x, y)) img.px(x, y, idx(TO, 2 + (x > cx + 3 ? 1 : 0) + d));
  for (let x = 0; x < 34; x++) if (sh.get(x, 14)) img.px(x, 14, idx(TO, 1));
  for (const [x, y, n] of [[cx - 7, 18, 3], [cx + 2, 23, 2], [cx - 5, 29, 3]]) for (let i = 0; i < n; i++) on(img, x + i, y, FB[1]);
  for (let x = cx - 11; x < cx - 4; x++) for (let j = 0; j < 1 + ((x * 5) % 3); j++) on(img, x, yb - j, GR[1 + (j ? 1 : 0)]);
  // its lid on the floor beside it: a flat clay disc with a knob in the middle, side-on
  for (let x = 23; x <= 33; x++) for (let j = 0; j < 2; j++) img.px(x, yb - j, idx(TO, 2 + (j === 1 ? 1 : -1) + (x > 30 ? 1 : 0) - (x === 23 ? 1 : 0)));
  for (const [x, y, t] of [[27, yb - 2, 2], [28, yb - 2, 3], [29, yb - 2, 3], [27, yb - 3, 3], [28, yb - 3, 4], [29, yb - 3, 4]]) img.px(x, y, TO[t]);
  // straw tucked round its foot
  for (const [x, y, d] of [[cx - 13, yb, 1], [cx - 12, yb - 1, 1], [cx + 11, yb, -1], [cx + 9, yb - 1, 1]]) { img.px(x, y, RB[3]); img.px(x + d, y, RB[2]); img.px(x + 2 * d, y - (d > 0 ? 0 : 1), RB[3]); }
});

// ---------------------------------------------------------------- a heap of crocks
const crockHeap = () => mk(42, 18, (img) => {
  const yb = 17;
  // the bottom half of a broken pot stood on the left, its jagged edge
  pot(img, 7, yb, 11, 9, { R: TO, b: 2, rh: 0.01, taper: 1.2, algae: 0.5, seed: 21 });
  for (let x = 2; x < 13; x++) { const cut = [0, 1, 1, 0, 2, 2, 1, 0, 0, 1, 2][x - 2]; for (let j = 0; j < cut; j++) img.px(x, yb - 8 + j, 0); }
  for (let x = 3; x < 12; x++) on(img, x, yb - 7 + ([0, 1, 1, 0, 2, 2, 1, 0, 0, 1, 2][x - 2] || 0), TO[1]);
  // the heap: curved shards piled up, rims and walls, lit on their top edges, the hollows between dark
  const prof = (u) => Math.pow(Math.sin(u * Math.PI), 0.8);
  for (let i = 0; i < 30; i++) { const u = (i + 0.5) / 30, h = Math.round(9 * prof(u)); for (let j = 0; j < h; j++) img.px(11 + i, yb - j, EA[j < h - 2 ? 1 : 2]); }
  const list = [[12, 15, 6, 1, 2, TO], [18, 16, 7, -1, 2, TC], [26, 16, 6, 1, 2, TO], [33, 16, 6, 0, 2, TC], [15, 12, 7, 1, 2, TC], [22, 13, 8, -1, 3, TO], [30, 12, 7, 1, 2, TC], [36, 13, 4, 1, 2, TO], [19, 10, 6, 1, 2, TO], [26, 9, 7, -1, 2, TC], [33, 9, 5, 1, 2, TO], [22, 7, 6, 0, 2, TC]];
  for (const [x, y, len, bow, b, R] of list) shard(img, x, y, len, { R, b, bow, inside: bow > 0 });
  // a rim piece standing up out of the heap, and a whole saucer on top
  for (let j = 0; j < 4; j++) { img.px(29, 5 + j, TO[2]); img.px(30, 5 + j, TO[3]); } img.px(29, 4, TO[3]); img.px(30, 4, TO[4]); img.px(31, 4, TO[3]);
  for (let x = 20; x <= 28; x++) { img.px(x, 6, TC[x > 25 ? 4 : 3]); if (x > 20 && x < 28) img.px(x, 7, TC[1]); }
});

// ---------------------------------------------------------------- bamboo canes in a stood drainpipe
const canePipe = () => mk(24, 84, (img) => {
  const yb = 83, cx = 12;
  // the canes: a bundle fanning a little out of the socket, nodes every 9..11 px, a ball of tarred twine on one
  const C = [[-4, 12, 1], [-2, 3, 2], [0, 8, 1], [2, 1, 2], [4, 14, 1], [-1, 20, 1], [3, 6, 1], [1, 17, 1], [-3, 24, 1]];
  C.forEach(([dx, top, w], k) => { const x0 = cx + dx * 0.4, x1 = cx + dx * 1.6; for (let y = top; y <= 58; y++) { const x = Math.round(lerp(x1, x0, (y - top) / (58 - top))), node = (y + k * 3) % 10 === 0;
      for (let i = 0; i < w; i++) img.px(x + i, y, idx(BMB, node ? 1 : 2 + (i === w - 1 && w > 1 ? 1 : 0) + (k % 3 === 0 ? -1 : 0))); if (node) img.px(x + w, y, BMB[3]); } });
  for (const [x, y, t] of [[cx - 2, 30, 1], [cx - 1, 30, 2], [cx, 30, 1], [cx - 3, 31, 1], [cx - 2, 31, 2], [cx - 1, 31, 3], [cx, 31, 2], [cx - 3, 32, 0], [cx - 2, 32, 1], [cx - 1, 32, 2], [cx, 32, 1], [cx - 2, 33, 0], [cx - 1, 33, 1]]) img.px(x, y, DT[t]);
  stroke(img, [[cx - 1, 34], [cx - 2, 40], [cx - 1, 44]], DT[2]);
  // two canes leant against the pipe outside it
  for (const [x0, x1, top] of [[2, 6, 22], [21, 18, 30]]) for (let y = top; y <= yb; y++) { const x = Math.round(lerp(x1, x0, (y - top) / (yb - top))); img.px(x, y, (y + 4) % 11 === 0 ? BMB[1] : BMB[x0 < 10 ? 2 : 3]); }
  // the pipe: salt-glazed stoneware, stood socket up; a gloss streak on the lit side, glaze runs, a chip off the socket
  const sh = new Shape(24, 84); sh.rect(cx - 5, 63, 11, yb - 62, 1); sh.rect(cx - 7, 56, 15, 7, 2); sh.rect(cx - 6, 62, 13, 2, 3);
  render(img, sh, { 1: { R: BZ, b: 2, mode: 'cyl', hi: 1, lo: 1 }, 2: { R: BZ, b: 2, mode: 'cyl', hi: 1, lo: 0 }, 3: { R: BZ, b: 1, mode: 'cyl', hi: 0 } });
  for (let y = 58; y < 62; y++) img.px(cx + 5, y, BZ[5]); for (let y = 66; y < 78; y++) if (y % 6 !== 0) img.px(cx + 3, y, BZ[4]);
  for (const [x, y0, n] of [[cx - 3, 64, 4], [cx + 1, 70, 3]]) for (let j = 0; j < n; j++) img.px(x, y0 + j, BZ[1]);
  img.px(cx - 7, 56, 0); img.px(cx - 6, 56, 0); img.px(cx - 7, 57, BZ[1]);
});

export const ITEMS = [
  item('sf_nettle_clump', 'A clump of stinging nettles up through the quarry tiles (90 cm): square stems, opposite pairs of toothed leaves large below and small above, green catkins hanging from the upper axils, the tiles heaved round the root', nettleClump),
  item('sf_bramble_clump', 'Bramble loops: black-red canes arching up and over to root again at their tips, small hooked thorns along them, five-leaflet dark leaves (a few turned wine-dark), a few dull black berries and one hard red one high on the canes', brambleClump),
  item('sf_briar_stump', 'An old briar crown heaving the quarry tiles: a gnarled knot of black-red wood gripping between the tiles, whips rising to 1.7 m and nodding over with hooked thorns and dark leaves, a cluster of dull hips at the top, two pruned stubs and a cut cane lying on the tiles', briarStump),
  item('sf_briar_jar', 'A big rope-banded terracotta oil jar burst by briar: canes out of its mouth arching over and down its sides to the floor, a crack from the lip, a shard fallen out of the belly showing the root mass and lying at its foot', briarJar),
  item('sf_briar_staging', 'A run of slatted deal staging fallen to the briar: the right trestle still stands with its top at 34, the left legs gave way so the top slopes to the floor, the broken leg under it; pots standing, slid and smashed with their soil spilt; briar canes up through the slats and round the leg', briarStaging),
  item('sf_long_toms', 'Long toms: three tall narrow pots of graded size (23, 19, 15), one cracked and bound with wire, one chipped, salt-bloomed and green at the foot; a fourth lying on its side with its rim to the right', longToms),
  item('sf_rhubarb_forcer', 'A rhubarb forcer, the castle bell gently: a tall clay forcing bell (26) with a flared foot and its lid off, lying beside it; pale forced leaves crumpled up out of its mouth on pink stalks, straw at its foot', rhubarbForcer),
  item('sf_crock_heap', 'A heap of crocks kept for drainage: curved shards of broken pots and rims piled against the bottom half of a pot, a rim piece standing out of the heap and a whole saucer on top', crockHeap),
  item('sf_cane_pipe', 'Bamboo canes in a stood drainpipe: a salt-glazed socket pipe on end holding a bundle of canes (to 2.2 m) with their nodes, a ball of tarred twine pushed on one, two more canes leant against the pipe', canePipe),
];
