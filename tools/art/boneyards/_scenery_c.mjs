// The Bone Yards scenery, FLOOR builder, part c: the gravediggers' and Ashwardens' work gear (roster in _scenery_a.mjs).
import { mk, item, shape, bx, cy, cH, post, beam, boards, pole, cord, strap, nail, rust, stone, flint, mound, clod, heap, sack, on, run,
  H, idx, cl, DP, EA, GR, BK, WD, I, LM, HL, BN, DT, RU, RB, RG, ST, GB } from './_scenery_kit.mjs';

// a split log lying along the picture: bark on its round back, the split face lighter, short checks in the split
function log(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, split = o.split ?? 'top';
  for (let i = 0; i < w; i++) { const end = i < 1 || i > w - 2; for (let j = 0; j < h; j++) { const v = j / (h - 1); let c;
      const sp = split === 'top' ? j < 2 : split === 'bot' ? j > h - 3 : false;
      if (sp) c = WD[j === 0 ? 3 : 2] ;
      else { let t = 2 + (v < 0.3 ? 1 : v > 0.75 ? -1 : 0); if (H(Math.floor((i + seed * 7) / 4), j, seed) > 0.8) t -= 1; c = BK[cl(t, 0, 4)]; }
      if (end) c = i < 1 ? (sp ? WD[1] : BK[1]) : (sp ? WD[3] : BK[3]); img.px(x + i, y + j, c); } }
  if (split !== 'none') for (let i = 3; i < w - 3; i += 6 + Math.floor(H(i, seed, 2) * 5)) { const yy = split === 'top' ? y : y + h - 2; img.px(x + i, yy, WD[1]); img.px(x + i + 1, yy, WD[1]); } }

// 18 pyre wood: a rick of split cordwood between two stakes, and brushwood faggots tied with withy leant on its end
const pyreFaggots = () => mk(58, 40, (img) => {
  const yb = 39;
  // two stakes holding the rick's ends
  for (const x of [3, 37]) post(img, x, 8, 3, yb - 8 + 1, BK, 2, { seed: x });
  // courses of split logs lying along the picture, each course offset, splits up and down at random
  const courses = [[yb - 5, 5, [[1, 15], [16, 20]]], [yb - 10, 5, [[1, 20], [21, 16]]], [yb - 15, 5, [[2, 13], [15, 21]]], [yb - 20, 5, [[1, 18], [19, 18]]], [yb - 25, 5, [[4, 31]]]];
  courses.forEach(([y, h, ls], r) => ls.forEach(([x, w], k) => log(img, 3 + x, y, w, h, { seed: r * 3 + k, split: H(r, k, 4) > 0.5 ? 'top' : 'bot' })));
  for (const x of [3, 37]) post(img, x, 8, 3, yb - 8 + 1, BK, 2, { seed: x });
  // a withy binding between the stake tops over the rick
  cord(img, 4, 12, 38, 12, RB, 2, 1);
  // the faggots: bundles of thin sticks, a withy band near each end, leant on the rick's end
  for (const [bx0, by0, bx1, by1, sd] of [[42, yb, 33, 6, 1], [51, yb, 43, 9, 2], [56, yb, 52, 16, 3]]) {
    for (let k = -2; k <= 2; k++) { const len = Math.hypot(bx1 - bx0, by1 - by0), nx = -(by1 - by0) / len, ny = (bx1 - bx0) / len, o = k * 1.1;
      const ext = H(k, sd, 3) * 3; pole(img, Math.round(bx0 + nx * o), Math.round(by0 + ny * o), Math.round(bx1 + nx * o - (bx1 - bx0) / len * ext), Math.round(by1 + ny * o - (by1 - by0) / len * ext), k > 0 ? RB : WD, k > 0 ? 2 : 2, 1); }
    for (const t of [0.22, 0.72]) { const x = Math.round(bx0 + (bx1 - bx0) * t), y = Math.round(by0 + (by1 - by0) * t); for (let k = -3; k <= 3; k++) on(img, x + k, y + Math.round(k * (bx1 - bx0) / (by0 - by1) * -1), k > 0 ? RB[3] : RB[1]); } }
  return []; });

// 19 the gravedigger's tools: a long-handled spade, a mattock and a half-moon turf iron stood against a short post, blades clay-dirty
const digTools = () => mk(36, 50, (img) => {
  const yb = 49;
  post(img, 14, 18, 6, yb - 18 + 1, WD, 2, { seed: 3 }); for (let i = 13; i < 21; i++) img.px(i, 17, WD[i > 17 ? 4 : 3]);
  // an empty iron hook on the post
  img.px(19, 22, I[3]); img.px(20, 22, I[4]); img.px(21, 23, I[3]); img.px(21, 24, I[3]); img.px(20, 25, I[2]);
  // the mattock: haft leant on the post's left, the head on the ground (adze blade and pick)
  pole(img, 6, yb - 3, 15, 15, WD, 3, 2);
  shape(img, (s) => s.poly([[1, yb - 5], [6, yb - 7], [12, yb - 3], [12, yb - 1], [6, yb - 3], [2, yb - 2]], 1), { 1: bx(I, 2, { hi: 1 }) });
  for (let x = 2; x < 7; x++) on(img, x, yb - 3, DT[2]);
  // the spade: a long straight ash shaft with a T-grip, a narrow grafting blade with a tread, leant on the post's right; clay on the blade
  pole(img, 28, yb - 13, 17, 5, WD, 3, 2); for (let i = 0; i < 6; i++) img.px(14 + i, 5 - Math.round(i * 0.2), WD[i > 2 ? 4 : 3]);
  shape(img, (s) => s.poly([[26, yb - 14], [31, yb - 13], [32, yb - 4], [30, yb], [28, yb - 4]], 1), { 1: bx(I, 3, { hi: 1, rt: 1 }) });
  for (const [x, y] of [[28, yb - 6], [29, yb - 5], [30, yb - 3], [29, yb - 3], [30, yb - 2], [31, yb - 7]]) on(img, x, y, DT[2]); on(img, 30, yb - 10, DT[3]); on(img, 31, yb - 10, DT[3]);
  for (let i = 25; i < 32; i++) img.px(i, yb - 14, I[4]);
  // the turf iron: a half-moon blade on a short neck and a T-handle, leant in front
  pole(img, 21, yb - 6, 24, 16, WD, 2, 2); for (let i = 0; i < 6; i++) img.px(21 + i, 15, WD[i > 2 ? 4 : 3]);
  for (let i = 0; i < 9; i++) { const d = Math.abs(i - 4), y = yb - 1 - Math.round(Math.sqrt(Math.max(0, 16 - d * d)) * 0.9); for (let yy = y; yy <= yb - 3 + (d > 3 ? -1 : 0); yy++) img.px(17 + i, yy, I[yy === y ? 4 : i > 4 ? 3 : 2]); }
  for (let i = 18; i < 25; i++) on(img, i, yb - 1, DT[2]);
  return []; });

// 20 cut turves stacked on a board to be laid back over a grave: two piles, sods grass-down and grass-up in turn, a turf lifter leant on
const turfStack = () => mk(44, 32, (img) => {
  const yb = 31;
  beam(img, 1, yb - 2, 42, 3, WD, 1, { seed: 3 });
  const sod = (x, y, w, grassUp, seed) => { for (let i = 0; i < w; i++) { const sag = (i < 2 || i > w - 3) ? 1 : 0; for (let j = sag; j < 4; j++) { let c;
      if (grassUp ? j < 2 : j > 1) c = GR[cl(2 + (j === (grassUp ? 0 : 3) ? (grassUp ? 1 : -1) : 0) + (i > w * 0.6 ? 1 : 0) - (H(i >> 1, j, seed) > 0.8 ? 1 : 0), 1, 4)];
      else c = DT[cl(2 + (j === 0 ? 1 : 0) + (i > w * 0.6 ? 1 : 0) - (H(i >> 1, j, seed + 1) > 0.75 ? 1 : 0), 0, 4)]; img.px(x + i, y + j, c); } }
    if (grassUp) for (let i = 2; i < w - 2; i += 3) if (H(i, seed, 5) > 0.5) { img.px(x + i, y - 1, GR[3]); img.px(x + i + 1, y - 1, GR[2]); } };
  // the left pile, six sods, and the right, four with the top one cut in half
  for (let k = 0; k < 6; k++) sod(3 + (k % 2), yb - 6 - k * 4, 18, k % 2 === 1, k + 1);
  for (let k = 0; k < 4; k++) sod(23 + (k % 2 ? 1 : 0), yb - 6 - k * 4, k === 3 ? 10 : 17, k % 2 === 0, k + 9);
  // the turf lifter: a flat heart-shaped blade on a cranked neck, its long handle leant on the left pile
  pole(img, 40, yb - 3, 30, 3, WD, 3, 2); for (let i = 0; i < 6; i++) img.px(27 + i, 3 - Math.round(i * 0.3), WD[i > 2 ? 4 : 3]);
  shape(img, (s) => s.poly([[37, yb - 6], [43, yb - 5], [42, yb - 1], [38, yb]], 1), { 1: bx(I, 3, { hi: 1 }) }); for (const [x, y] of [[39, yb - 2], [40, yb - 2], [40, yb - 1]]) on(img, x, y, DT[2]);
  return []; });

// 21 an earth screen: a framed wire screen propped facing us on two legs, riddled earth heaped behind it, stones rolled down in front
const screenSieve = () => mk(52, 44, (img) => {
  const yb = 43, x0 = 10, x1 = 41, y0 = 5, y1 = yb - 4;
  // the fine riddled earth heaped behind (seen through the mesh and past the sides)
  heap(img, 4, yb, 44, 26, DT, 2, { cs: 3, seed: 3, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.7) });
  // the legs behind, splayed to the ground, a cross rail
  pole(img, x0 + 2, y0 + 3, 5, yb, WD, 1, 2); pole(img, x1 - 3, y0 + 3, 47, yb, WD, 1, 2);
  // the mesh: an open square lattice of 1 px wire on a 4 px pitch, the uprights lit, the cross wires dark; earth shows through the holes
  for (let y = y0 + 3; y < y1 - 2; y++) for (let x = x0 + 3; x < x1 - 3; x++) { const vx = (x - x0) % 4 === 0, hy = (y - y0) % 4 === 0;
    if (vx) img.px(x, y, I[3]); else if (hy) img.px(x, y, I[1]); else if (!img.a(x, y)) img.px(x, y, DP[1]); }
  // the frame: two stiles and two rails of deal, nailed at the corners
  for (const x of [x0, x1 - 3]) post(img, x, y0, 3, y1 - y0, WD, 2, { seed: x });
  beam(img, x0, y0, x1 - x0, 3, WD, 2, { seed: 4 }); beam(img, x0, y1 - 3, x1 - x0, 3, WD, 2, { seed: 5 });
  for (const [x, y] of [[x0 + 1, y0 + 1], [x1 - 2, y0 + 1], [x0 + 1, y1 - 2], [x1 - 2, y1 - 2]]) img.px(x, y, I[3]);
  // stones and a split flint rolled down in front of the screen
  for (const [x, y, w, h] of [[12, yb - 3, 4, 3], [19, yb - 2, 3, 2], [33, yb - 3, 4, 3], [40, yb - 2, 3, 2]]) clod(img, x, y, w, h, LM, 1);
  flint(img, 27, yb - 2, 3, 2, { seed: 4, rind: [0, 1, 2], gleam: false });
  for (let x = 6; x < 46; x++) if (!img.a(x, yb)) img.px(x, yb, DT[1]);
  return []; });

// 22 lime sacks for the graves: two sacks stood up, one slumped, one slit and spilling quicklime, a wooden scoop in the spill
const limeSacks = () => mk(48, 26, (img) => {
  const yb = 25;
  sack(img, 9, yb + 1, 14, 21, RB, 2, { neck: 4 });
  sack(img, 22, yb + 1, 15, 17, RB, 1, { neck: 3 });
  // the slit sack lying on its side: a long bag shape, the slit at its right end, lime spilt from it in a low heap
  shape(img, (s) => s.poly([[25, yb - 10], [38, yb - 11], [42, yb - 7], [41, yb], [25, yb]], 1), { 1: { R: RB, b: 2, mode: 'cylH', side: 1 } });
  for (let x = 28; x < 40; x += 4) for (let j = 0; j < 4; j++) on(img, x + (j > 1 ? 1 : 0), yb - 8 + j, RB[1]);
  heap(img, 35, yb + 1, 12, 7, LM, 2, { cs: 3, seed: 6, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.2) * Math.PI), 0.6), softTop: true });
  for (let j = yb - 9; j < yb - 4; j++) { on(img, 41, j, LM[1]); on(img, 40, j, RB[0]); }
  // lime dust on the sacks where they were humped, in patches; a merchant's mark painted on the tall one
  for (const [x, y, w] of [[5, yb - 12, 4], [10, yb - 8, 3], [18, yb - 6, 4], [29, yb - 9, 3], [7, yb - 3, 5]]) for (let i = 0; i < w; i++) on(img, x + i, y, LM[1]);
  for (const [x, y] of [[8, yb - 15], [9, yb - 15], [10, yb - 15], [9, yb - 16], [9, yb - 14], [9, yb - 13]]) on(img, x, y, BK[1]);
  // the scoop: a wooden hand-scoop bedded in the lime, its handle up
  shape(img, (s) => s.poly([[36, yb - 6], [42, yb - 7], [42, yb - 4], [37, yb - 3]], 1), { 1: bx(WD, 3, { hi: 1 }) }); pole(img, 42, yb - 6, 46, yb - 11, WD, 3, 2);
  return []; });

// 23 a barrow of grave clay: a navvy's deep plank barrow on a solid plank wheel, heaped with spade-cut clay, a clod fallen off
const clayBarrow = () => mk(64, 32, (img) => {
  const yb = 31;
  // the handles and legs (left), the tray, the wheel (right)
  pole(img, 1, yb - 15, 22, yb - 13, WD, 2, 2); for (let i = 0; i < 4; i++) img.px(1 + i, yb - 15, WD[4]);
  for (const x of [17]) { pole(img, x, yb - 12, x - 2, yb, WD, 1, 2); }
  shape(img, (s) => s.poly([[18, yb - 20], [47, yb - 20], [52, yb - 13], [48, yb - 8], [20, yb - 8]], 1), { 1: bx(WD, 2, { hi: 1 }) });
  for (const y of [yb - 16, yb - 12]) for (let x = 19; x < 50; x++) if (img.a(x, y) && img.get(x, y) !== 0) img.px(x, y, WD[0]);
  for (const x of [24, 45]) { strap(img, x, yb - 19, 2, 11, 2); nail(img, x, yb - 18, I, 2); }
  // the clay: spade-cut blocks with flat lit facets and dark cut faces, heaped over the tray's rim
  for (const [x, y, w, h, sd] of [[19, yb - 25, 9, 6, 1], [27, yb - 28, 10, 9, 2], [36, yb - 26, 9, 7, 3], [44, yb - 23, 6, 4, 4], [23, yb - 23, 7, 4, 5]]) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cut = i > w * 0.55 && j < h - 1; img.px(x + i, y + j, DT[cl((cut ? 4 : 2) + (j === 0 ? 1 : 0) - (i === 0 ? 1 : 0) - (H(i >> 1, j >> 1, sd) > 0.8 ? 1 : 0), 0, 4)]); }
    for (let j = 1; j < h; j++) img.px(x + Math.ceil(w * 0.55), y + j, DT[1]); }
  // the wheel: solid plank disc in an iron tyre on an iron axle in the tray's cheeks
  const wx = 51, wy = yb - 9, r = 9;
  for (let y = wy - r; y <= wy + r; y++) for (let x = wx - r; x <= wx + r; x++) { const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy); if (d > r) continue; const l = (x + 0.5 - wx) * 0.6 - (y + 0.5 - wy) * 0.8;
    if (d > r - 1.5) img.px(x, y, I[l > 2 ? 4 : l > -2 ? 3 : 1]); else { const pl = Math.floor((y - (wy - r)) / 6); img.px(x, y, (y - (wy - r)) % 6 === 0 ? WD[0] : WD[cl(2 + (l > 3 ? 1 : l < -3 ? -1 : 0) - (pl === 1 ? 0 : 0), 0, 5)]); } }
  for (const [x, y, c] of [[wx, wy, I[4]], [wx + 1, wy, I[3]], [wx, wy + 1, I[2]], [wx + 1, wy + 1, I[1]]]) img.px(x, y, c);
  // a clod fallen off under the tray, clay smeared on the tyre
  clod(img, 30, yb - 3, 5, 4, DT, 2); clod(img, 36, yb - 2, 3, 3, DT, 3); for (const [x, y] of [[44, yb - 5], [45, yb - 4], [56, yb - 12]]) on(img, x, y, DT[3]);
  return []; });

// 24 shoring and a ladder: grave-shoring planks stood on end with two struts, iron dogs on a nail; a gravedigger's ladder leant over them
const shoringLadder = () => mk(44, 70, (img) => {
  const yb = 69;
  // the shoring planks, stood on end against the wall, each a different height, clay up to the dig line
  for (const [x, h, sd] of [[3, 52, 1], [10, 58, 2], [17, 49, 3], [24, 55, 4]]) { post(img, x, yb - h + 1, 7, h, WD, 2, { seed: sd }); for (let i = 0; i < 7; i++) img.px(x + i, yb - h + 1, WD[i > 3 ? 4 : 3]);
    for (let j = 0; j < 14; j++) for (let i = 1; i < 6; i++) if (H(i >> 1, j >> 1, sd + 5) > 0.35 - j * 0.02) img.px(x + i, yb - j, DT[j < 3 ? 1 : 2]); }
  // the iron dogs hung on a nail: two big staples
  nail(img, 13, 20, I, 2); for (const dx of [0, 3]) { for (let j = 0; j < 7; j++) img.px(12 + dx, 22 + j, I[3]); img.px(13 + dx, 22, I[4]); img.px(13 + dx, 28, I[2]); }
  // two struts lying at the foot
  beam(img, 1, yb - 4, 30, 3, WD, 1, { seed: 7 }); beam(img, 5, yb - 7, 24, 3, WD, 2, { seed: 8 });
  // the ladder leant over them, two rails and round rungs, a step taller than a man
  const lx0 = 24, lx1 = 38; for (const [xa, xb] of [[lx0, lx0 + 4], [lx1, lx1 + 5]]) pole(img, xb, yb, xa, 1, WD, 3, 2);
  for (let y = 6; y < yb - 2; y += 7) { const t = y / yb, xa = Math.round(lx0 + 2 + t * 4), xb = Math.round(lx1 + t * 5); for (let x = xa; x < xb; x++) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[2]); } }
  return []; });

// 25 a flint knapper's pile: raw nodules heaped, squared knapped flints stacked like bricks, a knapping hammer on a block, flakes about
const knappingPile = () => mk(54, 30, (img) => {
  const yb = 29;
  // raw nodules, knobbly in their white crust, one cracked open
  for (const [x, y, rx, ry, sd, kn] of [[6, yb - 9, 4, 3.5, 1, false], [13, yb - 12, 4.2, 3.6, 2, false], [9, yb - 4, 5, 3.6, 3, false], [17, yb - 4, 4.4, 3.4, 4, true], [3, yb - 3, 2.6, 2.6, 5, false]])
    flint(img, x, y, rx, ry, { seed: sd, knap: kn, irr: 1.8, cb: 1, ctop: 2, rind: [0, 1, 2] });
  // the squared flints: dressed to oblong faces, glassy dark, a thin rind at some edges, stacked in three courses like bricks
  const sq = (x, y, w, h, sd) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const rim = (j === 0 && H(i, sd, 2) > 0.5) || (i === w - 1 && H(j, sd, 3) > 0.6);
      let c = rim ? BN[1] : (j === 0 ? ST[3] : i === w - 1 ? ST[2] : j === h - 1 ? DP[1] : i === 0 ? DP[2] : ((i + j * 2 + sd) % 5 === 0 ? ST[1] : DP[3])); img.px(x + i, y + j, c); }
    if (H(sd, 1, 4) > 0.4) { img.px(x + w - 3, y + 1, ST[5]); img.px(x + w - 2, y + 1, ST[4]); } };
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - (r === 2 ? 1 : 0); k++) sq(22 + k * 7 + (r % 2) * 3, yb - 5 - r * 5, 6, 4, r * 3 + k);
  for (let r = 0; r < 3; r++) for (let x = 22 + (r % 2) * 3; x < 43; x++) if (!img.a(x, yb - 1 - r * 5)) img.px(x, yb - 1 - r * 5, LM[0]);
  // the knapping block: a sawn elm stump, a leather pad on it, the hammer laid across
  post(img, 44, yb - 10, 9, 11, BK, 3, { seed: 5 }); for (let i = 44; i < 53; i++) img.px(i, yb - 10, BK[4]);
  for (let i = 45; i < 51; i++) img.px(i, yb - 11, RB[i > 48 ? 3 : 2]);
  pole(img, 42, yb - 13, 50, yb - 14, WD, 3, 2); shape(img, (s) => s.rect(49, yb - 17, 4, 5, 1), { 1: bx(I, 2, { hi: 2 }) });
  // flakes and chips scattered at the foot: little glassy slivers in twos
  for (const [x, y] of [[21, yb], [34, yb], [40, yb], [27, yb]]) { img.px(x, y, ST[3]); img.px(x + 1, y, DP[2]); }
  return []; });

export const ITEMS = [
  item('sf_pyre_faggots', "The Ashwardens' pyre wood, cold: a rick (top 31) of split logs laid along the picture in five courses, bark backs and split faces, between two stakes with a withy band over; three brushwood faggots tied with withy leant on its end", pyreFaggots),
  item('sf_dig_tools', "The gravedigger's tools against a short oak post with an empty lantern hook: a long-shafted grafting spade with a T-grip (44), a mattock with its head on the ground, a half-moon turf iron, the blades clay-dirty", digTools),
  item('sf_turf_stack', 'Cut turves (sods 4 thick) stacked on a board in two piles, grass-down and grass-up in turn, to be laid back over a filled grave; a turf lifter with a flat heart blade leant on them', turfStack),
  item('sf_screen_sieve', 'An earth screen (38): a deal frame of square wire mesh (an open lattice on a 4 px pitch) propped facing us on two splayed legs, the fine riddled earth heaped behind it, stones and a split flint rolled down in front', screenSieve),
  item('sf_lime_sacks', 'Sacks of quicklime for the graves (21): one stood with a painted cross mark, one slumped, one lying slit at the end with the lime spilt in a white heap and a wooden scoop bedded in it; lime dust on the sacking', limeSacks),
  item('sf_clay_barrow', "A navvy's deep plank barrow (tray top 23) on a solid plank wheel with an iron tyre, heaped with spade-cut blocks of grave clay, long handles and a leg; a clod fallen under it", clayBarrow),
  item('sf_shoring_ladder', "Grave shoring: four planks stood on end (49..58), clay to the dig line, two struts at their foot, iron dogs hung on a nail; a gravedigger's ladder (68) leant over them", shoringLadder),
  item('sf_knapping_pile', "A flint knapper's pile: raw nodules heaped in their white crust (one cracked open), squared knapped flints stacked like bricks in three courses, an elm knapping block with a leather pad and a hammer, glassy flakes at the foot", knappingPile),
];
