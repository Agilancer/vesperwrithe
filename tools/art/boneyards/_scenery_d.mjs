// The Bone Yards scenery, FLOOR builder, part d: the dead-house, the mourners, the Watch's small things and the yew (roster in _scenery_a.mjs).
import { mk, item, shape, bx, cy, cH, post, beam, boards, pole, cord, strap, nail, rust, stone, flint, mound, clod, heap, on, run,
  H, idx, cl, DP, EA, GR, LF, BK, WD, I, LM, HL, BZ, VG, BN, DT, RU, RB, RG, ST, GB, CRM, CP, CPP } from './_scenery_kit.mjs';

// a coffin lying, seen along its side: a deal box with a moulded lid lip, the side kerfed where it was bent at the shoulder, lid screws,
// iron drop grips at shoulder, waist and foot
function coffinSide(img, x, y, w, h, R, b, o = {}) { const sh = Math.round(w * 0.27);
  boards(img, x, y + 2, w, h - 2, R, b, h - 2, { seed: o.seed ?? 3, vary: false });
  for (let i = 1; i < w - 1; i++) img.px(x + i, y + 2, idx(R, b));
  for (let i = -1; i <= w; i++) { img.px(x + i, y, idx(R, b + 1)); img.px(x + i, y + 1, idx(R, b - 1)); }          // the lid's lip
  for (let k = 0; k < 3; k++) for (let j = 4; j < h - 2; j++) img.px(x + sh - 2 + k * 2, y + j, idx(R, b - 1));                       // the shoulder kerfs
  for (let i = 4; i < w - 3; i += 8) { img.px(x + i, y, I[3]); img.px(x + i + 1, y, I[2]); }                                        // lid screws
  // swing-bar grips, three a side: two lug plates screwed under the lid, a long bar hanging from them, its shadow on the board
  for (const t of (w < 45 ? [0.28, 0.72] : [0.2, 0.5, 0.8])) { const gx = x + Math.round(w * t) - 3;
    for (const lx of [gx, gx + 5]) { img.px(lx, y + 4, I[2]); img.px(lx + 1, y + 4, I[3]); img.px(lx, y + 5, I[1]); img.px(lx + 1, y + 5, I[2]); }
    img.px(gx, y + 6, I[1]); img.px(gx + 6, y + 6, I[2]);
    for (let i = 0; i < 7; i++) { img.px(gx + i, y + 7, I[i > 3 ? 3 : 2]); img.px(gx + i, y + 8, idx(R, b - 1)); } }
  return sh; }

// 26 new coffins at the dead-house: a man's lying on two skids with a shorter one on it, raw deal gone grey-brown, kerfed at the shoulder,
//   iron grips, chalked numbers; a child's coffin lid leant at the end shows the six-sided shape
const coffinStack = () => mk(70, 33, (img) => {
  const yb = 32;
  beam(img, 4, yb - 3, 8, 4, WD, 1, { seed: 2 }); beam(img, 44, yb - 3, 8, 4, WD, 1, { seed: 3 });
  coffinSide(img, 2, yb - 16, 54, 13, CRM, 1, { seed: 4 });
  coffinSide(img, 5, yb - 29, 40, 12, CRM, 1, { seed: 5 });
  // chalked numbers and a tally on the sides
  for (const [x, y] of [[36, yb - 7], [37, yb - 7], [36, yb - 5], [38, yb - 6], [28, yb - 20], [29, yb - 20], [30, yb - 19], [28, yb - 18], [29, yb - 18]]) img.px(x, y, LM[2]);
  // a small coffin lid leant at the end: six-sided, a moulded border, screw holes
  const a = 0.13, ox = 61, oy = yb, ca = Math.cos(a), sa = Math.sin(a), T = (x, y) => [ox + x * ca - y * sa, oy + x * sa + y * ca];
  shape(img, (s) => s.poly([[-4, -31], [4, -31], [7.5, -21], [5, 0], [-5, 0], [-7.5, -21]].map(([x, y]) => T(x, y)), 1), { 1: bx(HL, 2, { hi: 1, rt: 1 }) });
  shape(img, (s) => s.poly([[-2.5, -29], [2.5, -29], [5.5, -21], [3.5, -2], [-3.5, -2], [-5.5, -21]].map(([x, y]) => T(x, y)), 1), { 1: bx(HL, 3, { hi: 1, rt: 1, lo: 1, lf: 1 }) });
  for (const [x, y] of [[-1, -26], [-1, -8], [-4, -20], [3, -20]]) { const [X, Y] = T(x, y); img.px(Math.round(X), Math.round(Y), I[2]); img.px(Math.round(X) + 1, Math.round(Y), I[3]); }
  // sawdust from the yard on the skids and the floor
  for (const x of [3, 8, 13, 45, 50]) { img.px(x, yb, CRM[2]); img.px(x + 1, yb, CRM[1]); }
  return []; });

// 27 a coffin stood on end: stained elm, face-on so its six sides show, a raised lid with a moulded border, a breastplate, iron grips
//   at its sides, screw rosettes round the lid
const coffinUpright = () => mk(34, 73, (img) => {
  const cx = 16, yt = 1, yb = 72, P = [[cx - 6, yt], [cx + 6, yt], [cx + 12, yt + 18], [cx + 8, yb], [cx - 8, yb], [cx - 12, yt + 18]];
  shape(img, (s) => s.poly(P, 1), { 1: bx(HL, 2, { hi: 1, rt: 1 }) });
  // the lid stands proud of the box by its moulding: an inset hexagon a step lighter, its lower-right edges lit and upper-left dark
  const Q = [[cx - 4, yt + 3], [cx + 4, yt + 3], [cx + 9, yt + 18], [cx + 6, yb - 3], [cx - 6, yb - 3], [cx - 9, yt + 18]];
  shape(img, (s) => s.poly(Q, 1), { 1: { R: HL, b: 3, mode: 'box', hi: 1, rt: 1, lo: 1, lf: 1, tone: (x, y) => (H(x >> 1, y >> 3, 6) > 0.82 ? -1 : 0) } });
  // the elm's grain along the lid: long dark runs
  for (let i = -6; i <= 6; i += 3) { let j = yt + 6 + Math.floor(H(i, 1, 3) * 8); while (j < yb - 6) { const len = 6 + Math.floor(H(i, j, 4) * 8); for (let k = 0; k < len; k++) on(img, cx + i, j + k, HL[2]); j += len + 6; } }
  // the breastplate: a small dull plate with a lettered line, at the chest
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) img.px(cx - 4 + i, yt + 22 + j, j === 0 ? BZ[2] : i === 8 ? BZ[2] : j === 5 ? BZ[0] : BZ[1]);
  for (let i = 1; i < 8; i++) if (i % 3) img.px(cx - 4 + i, yt + 24, BZ[0]);
  // screw rosettes round the lid's border
  for (const [x, y] of [[cx - 3, yt + 5], [cx + 2, yt + 5], [cx - 7, yt + 17], [cx + 6, yt + 17], [cx - 6, yt + 40], [cx + 5, yt + 40], [cx - 5, yb - 6], [cx + 4, yb - 6]]) nail(img, x, y, I, 2);
  // iron grips: drop handles on the sides, three a side
  for (const y of [yt + 24, yt + 42, yt + 58]) { const lx = Math.round(cx - 12 + (y - yt - 18) * 4 / (yb - yt - 18)) - 1, rx = Math.round(cx + 12 - (y - yt - 18) * 4 / (yb - yt - 18));
    for (const [p, q] of [[0, 0], [-1, 1], [-1, 2], [-1, 3], [0, 4]]) img.px(lx + p, y + q, I[2]); for (const [p, q] of [[0, 0], [1, 1], [1, 2], [1, 3], [0, 4]]) img.px(rx + p, y + q, I[4]); }
  // dust settled on the shoulders
  for (const x of [cx - 10, cx - 9, cx + 9, cx + 10]) on(img, x, yt + 17, HL[5]);
  return []; });

// 28 a pair of oak coffin stools at the knee (seat 16): the lowering webs laid over one, a folded pall of the Watch's cloth on the other
const coffinStools = () => mk(50, 21, (img) => {
  const yb = 20, st = yb - 16;
  const stool = (x) => { for (const [l0, l1] of [[x + 2, x], [x + 14, x + 16]]) pole(img, l0, st + 2, l1, yb, WD, 2, 2); beam(img, x + 1, yb - 6, 15, 2, WD, 1, { end: false }); beam(img, x, st, 17, 3, WD, 2, { seed: x }); };
  stool(3); stool(29);
  // the lowering webs: a canvas strap laid along the seat, a second slung over it in a loop whose belly hangs below the seat, its ends
  //   doubled over the seat's edge
  for (let i = 4; i < 19; i++) img.px(i, st - 1, GB[i > 13 ? 2 : 1]);
  for (let i = 0; i < 11; i++) { const u = (i - 5) / 5.5, y = Math.round(st + 3 + 7 * (1 - u * u)); img.px(6 + i, y, GB[i > 5 ? 2 : 1]); img.px(6 + i, y + 1, GB[0]); if (Math.abs(u) > 0.75) for (let yy = st + 2; yy < y; yy++) img.px(6 + i, yy, GB[i > 5 ? 2 : 1]); }
  for (const x of [5, 6, 16, 17]) img.px(x, st + 2, GB[x > 10 ? 2 : 1]);
  // the pall: folded twice on the seat (each fold a hard band, its edge lit), its end hanging over the near side in three folds
  for (let f = 0; f < 2; f++) { const y = st - 3 + f * 2 - 1; for (let i = 0; i < 16 - f * 2; i++) { const x = 30 + f + i; img.px(x, y, CPP[3]); img.px(x, y + 1, CPP[2]); } img.px(30 + f, y, CPP[2]); img.px(30 + f, y + 1, CPP[1]); }
  for (let i = 0; i < 17; i++) img.px(30 + i, st - 1, CPP[1]);
  const hang = [1, 2, 2, 3, 1, 2];                                                                                     // the hanging end's folds, left to right
  for (let j = 0; j < 9; j++) for (let i = 0; i < hang.length; i++) { if (j > 6 && (i === 0 || i === 5)) continue; img.px(27 + i, st - 1 + j, CPP[j === 0 ? Math.min(3, hang[i] + 1) : hang[i]]); }
  for (let i = 0; i < 4; i++) img.px(28 + i, st + 8, CPP[1]);
  // a pale cross sewn on the hanging end
  for (const [x, y] of [[30, st + 2], [30, st + 3], [30, st + 4], [29, st + 3], [31, st + 3]]) img.px(x, y, GB[2]);
  return []; });

// 29 a mourners' bench: a heavy oak seat (17) on slab ends cut with arches at the foot, the ends rising as posts (34) that carry an open
//   back: a top rail with a lettered strip and a lower rail, the wall seen between; the seat's front edge worn pale where hands rest
const mourningBench = () => mk(58, 36, (img) => {
  const yb = 35, sy = yb - 17;
  // the back posts behind the ends, rising to the top rail
  for (const x of [6, 48]) post(img, x, 2, 4, sy - 1, WD, 1, { seed: x });
  // the open back: a top rail (a lettered strip let into it), a lower rail, three plain splats between
  beam(img, 4, 2, 50, 4, WD, 2, { seed: 6 }); for (let i = 16; i < 42; i++) if (H(i, 2, 7) > 0.3 && i % 6) img.px(i, 4, WD[0]);
  beam(img, 8, 11, 42, 2, WD, 1, { seed: 7 });
  for (const x of [19, 28, 37]) post(img, x, 6, 2, 5, WD, 1, { seed: x, top: false });
  for (const x of [6, 48]) { img.px(x + 1, 3, WD[4]); img.px(x + 2, 3, WD[4]); }
  // the slab ends: thick boards with a pointed arch cut out at the foot, tenons through the seat
  for (const x of [5, 46]) { shape(img, (s) => { s.rect(x, sy + 2, 7, yb - sy - 1, 1); }, { 1: bx(WD, 2, { hi: 1 }) });
    for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { const hw = j < 3 ? 1.5 - (3 - j) * 0.4 : 1.5; if (Math.abs(i - 1) <= hw) img.px(x + 2 + i, yb - 6 + j, 0); } }
  beam(img, 2, sy, 54, 4, WD, 3, { seed: 3 });
  for (let i = 10; i < 48; i++) if (H(i >> 2, 1, 5) > 0.45) img.px(i, sy, WD[5]);                                    // the front edge worn pale by hands
  for (const x of [7, 49]) { img.px(x, sy + 1, WD[1]); img.px(x + 1, sy + 1, WD[2]); }                               // the tenons' ends through the seat
  beam(img, 11, yb - 8, 36, 2, WD, 1, { end: false });
  return []; });

// 30 a coffin bell: a little bronze bell in an iron crook on a post at the head of a fresh grave, its cord run down a pipe into the earth
const coffinBell = () => mk(26, 55, (img) => {
  const yb = 54;
  post(img, 6, 6, 4, yb - 6 + 1, WD, 1, { seed: 4 }); for (let i = 5; i < 11; i++) img.px(i, 5, WD[i > 8 ? 3 : 2]);
  // the iron crook out from the post top, a ring at its end
  pole(img, 9, 8, 18, 8, I, 3, 2); for (const [x, y] of [[18, 10], [18, 11]]) img.px(x, y, I[3]);
  strap(img, 9, 12, 5, 2, 2); pole(img, 12, 13, 17, 9, I, 2, 1);
  // the bell: a small bronze bell, waisted and flared, dull, its lip lit
  shape(img, (s) => s.turn(18, [[12, 1.5], [13, 2.5], [15, 3], [17, 3.2], [18, 4.2], [19, 4.5]], 1), { 1: cy(BZ, 1) });
  for (let x = 14; x < 23; x++) on(img, x, 19, BZ[2]); img.px(18, 20, BZ[0]); for (const [x, y] of [[15, 16], [16, 17], [20, 15]]) on(img, x, y, VG[1]);
  // its cord, from the clapper down beside the post to a pipe let into the grave
  cord(img, 18, 21, 13, 44, RB, 1, 0);
  for (let j = 0; j < 9; j++) { img.px(12, yb - 13 + j, I[2]); img.px(13, yb - 13 + j, I[3]); img.px(14, yb - 13 + j, I[1]); } img.px(12, yb - 14, I[4]); img.px(13, yb - 14, I[4]); img.px(14, yb - 14, I[3]);
  // the fresh grave: raw clay heaped, no turf yet, clods on it
  heap(img, 1, yb + 1, 25, 8, DT, 2, { cs: 4, seed: 9, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.5) });
  clod(img, 18, yb - 8, 3, 2, DT, 3); clod(img, 3, yb - 4, 3, 2, DT, 3);
  return []; });

// 31 a grave lantern: a small cast-iron house-lantern on a stone foot, unlit: two dark panes with a cold glint, a gabled cap with a ring
const graveLantern = () => mk(18, 25, (img) => {
  const yb = 24, cx = 9;
  // the foot: a squared block of knapped flint, its glassy face dark in a thin white rind, a gleam to the upper right
  for (let j = 0; j < 5; j++) for (let i = 0; i < 14; i++) { const rim = j === 0 || i === 13; img.px(2 + i, yb - 4 + j, rim ? (j === 0 ? BN[i > 8 ? 2 : 1] : BN[1]) : i === 0 || j === 4 ? DP[1] : ((i + j) % 6 === 0 ? ST[1] : DP[3])); }
  img.px(11, yb - 3, ST[5]); img.px(12, yb - 3, ST[4]);
  // the body: a base plate, three iron bars, two panes of dark glass
  for (let x = 4; x < 15; x++) { img.px(x, yb - 5, I[x > cx ? 4 : 3]); img.px(x, yb - 6, I[2]); }
  for (let y = yb - 15; y < yb - 6; y++) { img.px(4, y, I[2]); img.px(cx, y, I[3]); img.px(14, y, I[4]); for (const [a, b2] of [[5, cx], [cx + 1, 14]]) for (let x = a; x < b2; x++) img.px(x, y, y < yb - 13 ? DP[2] : DP[1]); }
  for (const [x, y] of [[11, yb - 14], [12, yb - 14], [12, yb - 13], [6, yb - 13]]) img.px(x, y, ST[x > 10 ? 5 : 3]);
  // the gabled cap and a ring on its ridge
  for (let j = 0; j < 4; j++) for (let x = 3 + j; x < 16 - j; x++) img.px(x, yb - 16 - j, I[j === 0 ? 2 : x > cx ? 4 : 3]);
  for (const [x, y, c] of [[cx - 1, yb - 21, I[3]], [cx, yb - 22, I[4]], [cx + 1, yb - 21, I[4]], [cx, yb - 20, I[2]]]) img.px(x, y, c);
  rust(img, 5, yb - 5, 3);
  return []; });

// 32 a sawn yew stump: an ancient fluted bole cut off, red-brown bark in plates, a low limb out to the right propped on a forked crutch post,
//   sprays of new needles sprouting from the bole
const yewStump = () => mk(54, 46, (img) => {
  const yb = 45, x0 = 4, x1 = 26;
  // the bole, flaring into roots at its foot, its sawn top a little lower to the right; flutes running up it
  const half = (y) => { const v = (yb - y) / 30; return 11 + (v < 0.25 ? (0.25 - v) * 22 : 0); };
  for (let y = 14; y <= yb; y++) { const hw = half(y), cxb = 15 + (yb - y) * 0.04; for (let x = Math.round(cxb - hw); x < Math.round(cxb + hw); x++) { const u = (x + 0.5 - (cxb - hw)) / (2 * hw), fl = (x + Math.round(Math.sin(y / 5) * 1.5) + 40) % 5;
      let t = 1 + (fl === 0 ? -1 : fl === 2 ? 1 : 0) + (u > 0.7 ? 1 : u < 0.25 ? -1 : 0) - (y > yb - 3 ? 1 : 0); if (H(x >> 2, y >> 3, 7) > 0.84 && fl !== 0) t = 0; img.px(x, y, t >= 2 ? RU[2] : t === 1 ? WD[2] : t === 0 ? RU[1] : RU[0]); } }
  // bark plates flaked off: purple-grey patches on the bole
  for (const [x, y, w, h] of [[9, 22, 3, 4], [19, 30, 3, 5], [12, 36, 2, 3]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) on(img, x + i, y + j, HL[i === w - 1 ? 4 : 3]);
  // the sawn top: a lit edge, the cut stepped where the saw broke off
  for (let x = 4; x < 27; x++) { const y = x < 17 ? 14 : 15; img.px(x, y, x > 17 ? WD[3] : WD[2]); img.px(x, y + 1, RU[1]); if (x >= 17) img.px(x, 14, 0); }
  // the limb out to the right, sawn short, resting in the fork of a crutch post
  for (let x = 24; x < 46; x++) { const yc = 25 + (x - 24) * 0.2, th = 5 - (x - 24) * 0.06; for (let y = Math.round(yc - th); y < Math.round(yc + th); y++) { const v = (y - (yc - th)) / (2 * th); img.px(x, y, v < 0.3 ? RU[2] : v < 0.7 ? WD[2] : RU[0]); } }
  for (let y = 21; y < 30; y++) { img.px(46, y, WD[3]); img.px(47, y, WD[2]); }
  post(img, 41, 33, 3, yb - 33 + 1, WD, 2, { seed: 7 }); pole(img, 41, 33, 38, 26, WD, 2, 2); pole(img, 43, 33, 46, 28, WD, 3, 2);
  // new needle sprays sprouting from the bole and the limb: dark flat sprays, a lit upper edge, never single specks
  const spray = (x, y, len, dir) => { for (let k = 0; k < len; k++) { const X = x + k * dir, Y = y - Math.round(k * 0.45); img.px(X, Y, LF[2]); img.px(X, Y - 1, GR[k % 2 ? 2 : 1]); if (k % 2 === 0) { img.px(X, Y + 1, LF[1]); img.px(X + dir, Y - 2, GR[2]); } } };
  spray(5, 20, 6, -1); spray(25, 20, 6, 1); spray(32, 23, 5, 1); spray(4, 33, 4, -1); spray(36, 24, 5, 1);
  // roots into the turf
  mound(img, 0, yb + 1, 54, 3, { seed: 4, prof: (u) => 0.5 + 0.5 * Math.sin(u * 7) });
  return []; });

// 33 a dried wreath on a stake: a ring of yew and bay gone dry, wired to a stake, a faded oxblood ribbon with one tail, a little tin card
const wreathStake = () => mk(24, 44, (img) => {
  const yb = 43, cx = 12, cy0 = 13;
  pole(img, cx - 1, 2, cx - 1, yb, WD, 2, 2); img.px(cx - 1, 1, WD[3]); img.px(cx, 1, WD[3]);
  // the wreath: a ring of leaf clusters, yew sprigs dark and bay leaves dull olive, lit on the upper right
  for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2, r = 6.2, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy0 + Math.sin(a) * r), l = Math.cos(a) * 0.6 - Math.sin(a) * 0.8, bay = k % 3 === 0;
    const R = bay ? RB : k % 2 ? RG : GR, b = bay ? 2 : k % 2 ? 2 : 1, t = b + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0);
    for (const [p, q] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]]) { const X = x + p, Y = y + q, d = Math.hypot(X + 0.5 - cx, Y + 0.5 - cy0); if (d < 4.2 || d > 8.6) continue; img.px(X, Y, (p === 1 && q === 0) || (p === 0 && q === -1) ? idx(R, t + 1) : idx(R, t)); } }
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.4, x = Math.round(cx + Math.cos(a) * 7.6), y = Math.round(cy0 + Math.sin(a) * 7.6); img.px(x, y, RB[1]); img.px(x + 1, y, RB[1]); }
  // the ribbon: a bow of the Watch's dull violet crape at the wreath's top where it is wired to the stake, a single tail falling over
  //   the ring's left side and ending well up (never toward the floor)
  for (const [x, y, c] of [[cx - 3, cy0 - 7, CPP[2]], [cx - 2, cy0 - 8, CPP[3]], [cx - 1, cy0 - 7, CPP[1]], [cx, cy0 - 7, CPP[2]], [cx + 1, cy0 - 8, CPP[3]], [cx + 2, cy0 - 7, CPP[2]],
    [cx - 3, cy0 - 6, CPP[1]], [cx - 2, cy0 - 6, CPP[2]], [cx + 1, cy0 - 6, CPP[2]], [cx + 2, cy0 - 6, CPP[1]], [cx - 1, cy0 - 6, CPP[1]], [cx, cy0 - 6, CPP[1]]]) img.px(x, y, c);
  for (let j = 0; j < 7; j++) { const x = cx - 3 - (j > 2 ? 1 : 0) - (j > 5 ? 1 : 0); img.px(x, cy0 - 5 + j, CPP[j === 0 ? 2 : j % 3 === 2 ? 1 : 2]); if (j < 4) img.px(x + 1, cy0 - 5 + j, CPP[1]); }
  // the tin card wired on, a line of letters
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) img.px(cx + 4 + i, cy0 + 2 + j, I[j === 0 ? 4 : i === 4 ? 4 : 3]); img.px(cx + 5, cy0 + 4, I[1]); img.px(cx + 6, cy0 + 4, I[1]); img.px(cx + 7, cy0 + 4, I[2]);
  // the earth it is driven into
  heap(img, cx - 7, yb + 1, 14, 3, DT, 2, { cs: 3, seed: 2 });
  return []; });

export const ITEMS = [
  item('sf_coffin_stack', "New coffins at the dead-house: a man's (54 long, 13 deep) and a shorter one stacked on two skids, raw deal with a moulded lid lip and lid screws, the sides kerfed where they bend at the shoulder, chalked numbers and a tally, sawdust", coffinStack),
  item('sf_coffin_upright', 'A stained elm coffin (72, a two-metre box) stood on end against the wall, face-on so its six sides show: a raised lid with a moulded border, a dull breastplate, screw rosettes, iron drop grips at its sides, dust on its shoulders', coffinUpright),
  item('sf_coffin_stools', 'A pair of oak coffin stools at knee height (seat 16): two canvas lowering webs laid over one and hanging down its front, one pooled on the floor; on the other a dull violet pall folded twice, its end hanging over the side in hard folds with a pale sewn cross', coffinStools),
  item('sf_mourning_bench', "A heavy oak mourners' bench: the seat at 17 on slab ends cut with arches at the foot, a stretcher, the ends rising as posts to an open back (34): a lettered top rail, three splats and a lower rail; the seat's front edge worn pale where hands rest", mourningBench),
  item('sf_coffin_bell', 'A coffin bell (the safety bell): a little bronze bell (bottom 35) hung from an iron crook on a post at the head of a fresh clay grave, its cord run from the clapper down to an iron pipe let into the earth', coffinBell),
  item('sf_grave_lantern', 'A small cast-iron grave lantern (24) on a squared block of knapped flint, unlit: two panes of dark glass with a cold glint, a base plate, a gabled cap with a ring on its ridge', graveLantern),
  item('sf_yew_stump', 'An ancient yew bole sawn off at 31: fluted red-brown bark with flaked purple-grey plates, a stepped saw cut, a low limb sawn short and resting in the fork of a crutch post, flat sprays of new needles sprouting, roots into the turf', yewStump),
  item('sf_wreath_stake', 'A dried wreath of yew and bay wired to a stake (42): gone brown, the yew dark and the bay olive, a bow of dull violet crape at its top with one short tail over the ring, a little lettered tin card', wreathStake),
];
