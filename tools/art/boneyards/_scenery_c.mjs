// The Bone Yards scenery, FLOOR builder, part c: the gravediggers' and Ashwardens' work gear (roster in _scenery_a.mjs).
import { mk, item, shape, bx, cy, cH, post, beam, boards, pole, cord, strap, nail, rust, stone, flint, mound, clod, heap, sack, sackUp, logL, on, run,
  H, idx, cl, DP, EA, GR, BK, WD, I, LM, HL, BN, DT, RU, RB, RG, ST, GB } from './_scenery_kit.mjs';

// a split log lying along the picture: bark on its round back, the split face lighter, short checks in the split
function log(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, split = o.split ?? 'top';
  for (let i = 0; i < w; i++) { const end = i < 1 || i > w - 2; for (let j = 0; j < h; j++) { const v = j / (h - 1); let c;
      const sp = split === 'top' ? j < 2 : split === 'bot' ? j > h - 3 : false;
      if (sp) c = WD[j === 0 ? 3 : 2] ;
      else { let t = 2 + (v < 0.3 ? 1 : v > 0.75 ? -1 : 0); if (H(Math.floor((i + seed * 7) / 4), j, seed) > 0.8) t -= 1; c = BK[cl(t, 0, 4)]; }
      if (end) c = i < 1 ? (sp ? WD[1] : BK[1]) : (sp ? WD[3] : BK[3]); img.px(x + i, y + j, c); } }
  if (split !== 'none') for (let i = 3; i < w - 3; i += 6 + Math.floor(H(i, seed, 2) * 5)) { const yy = split === 'top' ? y : y + h - 2; img.px(x + i, yy, WD[1]); img.px(x + i + 1, yy, WD[1]); } }

// 18 pyre wood: a rick of round and split logs laid along the picture between two stakes, and brushwood faggots tied with withy leant on its end
const pyreFaggots = () => mk(58, 42, (img) => {
  const yb = 41;
  // logs of different girth in courses, gaps between them, some split with the pale face up; the ends rounded, never a ringed end to us
  const L = [[yb - 6, 2, 17, 6, 1, 'r'], [yb - 6, 20, 17, 6, 2, 's'], [yb - 12, 4, 15, 6, 3, 'r'], [yb - 11, 20, 16, 5, 4, 'r'], [yb - 17, 2, 19, 5, 5, 's'], [yb - 17, 22, 13, 6, 6, 'r'], [yb - 23, 6, 15, 6, 7, 'r'], [yb - 22, 22, 12, 5, 8, 's'], [yb - 28, 9, 16, 5, 9, 'r']];
  for (const [y, x, w, h, sd, k] of L) { logL(img, 3 + x, y, w, h, sd % 3 === 0 ? RG : BK, sd % 3 === 0 ? 2 : 3, { seed: sd, knots: [3 + (sd * 5) % (w - 6)] });
    if (k === 's') { for (let i = 1; i < w - 1; i++) { img.px(3 + x + i, y, WD[i > w * 0.6 ? 3 : 2]); img.px(3 + x + i, y + 1, WD[1]); } } }
  // the stakes at the rick's ends, with a withy band slung between their tops over it
  for (const x of [2, 39]) post(img, x, 9, 3, yb - 9 + 1, BK, 1, { seed: x });
  cord(img, 3, 12, 40, 12, RB, 1, 2);
  // three faggots of thin brushwood: cut butts on the ground, the sticks splaying to twiggy tops, two withy bands each
  for (const [bx0, bx1, top, sd] of [[42, 36, 4, 1], [49, 45, 8, 2], [55, 53, 14, 3]]) {
    for (let k = -3; k <= 3; k++) { const xb = bx0 + k * 0.8, xt = bx1 + k * 1.6 + (H(k, sd, 2) - 0.5) * 2, yt = top + Math.abs(k) * 1.2 + H(k, sd, 3) * 2;
      pole(img, Math.round(xb), yb, Math.round(xt), Math.round(yt), k > 0 ? RG : BK, k > 0 ? 3 : (k < -1 ? 2 : 3), 1);
      img.px(Math.round(xt) + (k > 0 ? 1 : -1), Math.round(yt) - 1, RG[2]); }
    for (const t of [0.2, 0.62]) { const y = Math.round(yb - (yb - top) * t), x = Math.round(bx0 + (bx1 - bx0) * t); for (let i = -3; i <= 3; i++) img.px(x + i, y, i > 0 ? RB[3] : RB[2]); } }
  return []; });

// 19 the gravedigger's tools leant on a short oak post: a mattock head-up, a long-shafted grafting spade and an iron grave probe;
//   the blades clay-dirty
const digTools = () => mk(38, 50, (img) => {
  const yb = 49;
  post(img, 16, 18, 6, yb - 18 + 1, WD, 2, { seed: 3 }); for (let i = 15; i < 23; i++) img.px(i, 17, WD[i > 19 ? 4 : 3]);
  // the mattock on the left, leant head-up on the post: an ash haft, the head a curved pick to one side and an adze blade to the other
  pole(img, 4, yb, 13, 18, WD, 3, 2);
  { const cx = 13.5, cy0 = 16.5, px = 0.95, py = 0.3, P = [];
    for (let k = 0; k <= 10; k++) { const t = k / 10, hw = 2.2 - t * 1.8, bend = t * t * 2.2; P.push([cx - px * 11 * t - py * 0 + 0, cy0 - py * 11 * t + bend - hw]); }
    for (let k = 10; k >= 0; k--) { const t = k / 10, hw = 2.2 - t * 1.8, bend = t * t * 2.2; P.push([cx - px * 11 * t, cy0 - py * 11 * t + bend + hw]); }
    const A = [[cx + 1, cy0 - 2], [cx + px * 8, cy0 + py * 8 - 2.6], [cx + px * 8 + 0.4, cy0 + py * 8 + 2.4], [cx + 1, cy0 + 2]];
    shape(img, (s) => { s.poly(P, 1); s.poly(A, 1); s.rect(Math.round(cx) - 2, Math.round(cy0) - 3, 4, 6, 2); }, { 1: bx(I, 2, { hi: 2, rt: 1 }), 2: bx(I, 3, { hi: 1, rt: 1 }) });
    for (let j = -2; j <= 2; j++) img.px(Math.round(cx + px * 8), Math.round(cy0 + py * 8) + j, I[4]); }
  // the grave probe: a long iron rod with a ring head, leant on the post's right
  pole(img, 25, yb, 22, 7, I, 3, 1); for (const [x, y, c] of [[21, 5, I[3]], [22, 4, I[4]], [23, 5, I[4]], [21, 6, I[2]], [23, 6, I[3]], [22, 7, I[2]]]) img.px(x, y, c);
  // the spade: a straight ash shaft with a T-grip, iron straps up the shaft from the socket, a long narrow blade with a tread, clay on it
  pole(img, 31, yb - 14, 21, 6, WD, 3, 2); for (let i = 0; i < 6; i++) img.px(18 + i, 6 - Math.round(i * 0.2), WD[i > 2 ? 4 : 3]);
  for (let j = 0; j < 6; j++) { img.px(31 - Math.round(j * 0.55), yb - 15 - j, I[2]); img.px(32 - Math.round(j * 0.55), yb - 15 - j, I[3]); }
  shape(img, (s) => s.poly([[29, yb - 15], [34, yb - 15], [33.5, yb - 3], [32.5, yb], [30.5, yb], [29.5, yb - 3]], 1), { 1: { R: I, b: 3, mode: 'cyl' } });
  for (let i = 28; i < 35; i++) img.px(i, yb - 15, I[4]);
  for (const [x, y] of [[30, yb - 4], [31, yb - 3], [31, yb - 2], [32, yb - 4], [30, yb - 8], [31, yb - 8], [32, yb - 1]]) on(img, x, y, DT[2]);
  return []; });

// 20 cut turves stacked on a board to be laid back over a grave: two piles, sods grass-down and grass-up in turn, a turf lifter leant on
const turfStack = () => mk(44, 32, (img) => {
  const yb = 31;
  beam(img, 1, yb - 2, 42, 3, WD, 1, { seed: 3 });
  const sod = (x, y, w, grassUp, seed) => { const l0 = Math.floor(H(seed, 1, 7) * 2), r0 = Math.floor(H(seed, 2, 7) * 2); for (let i = -l0; i < w + r0; i++) { const sag = (i < 1 - l0 || i > w + r0 - 2) ? 1 : 0; for (let j = sag; j < 4; j++) { let c;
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
  for (let y = y0 + 3; y < y1 - 2; y++) for (let x = x0 + 3; x < x1 - 3; x++) { const vx = (x - x0) % 3 === 0, hy = (y - y0) % 3 === 0;
    if (vx && hy) img.px(x, y, I[4]); else if (hy) img.px(x, y, I[3]); else if (vx) img.px(x, y, I[2]); else if (!img.a(x, y)) img.px(x, y, DP[1]); }
  // the frame: two stiles and two rails of deal, nailed at the corners
  for (const x of [x0, x1 - 3]) post(img, x, y0, 3, y1 - y0, WD, 2, { seed: x });
  beam(img, x0, y0, x1 - x0, 3, WD, 2, { seed: 4 }); beam(img, x0, y1 - 3, x1 - x0, 3, WD, 2, { seed: 5 });
  for (const [x, y] of [[x0 + 1, y0 + 1], [x1 - 2, y0 + 1], [x0 + 1, y1 - 2], [x1 - 2, y1 - 2]]) img.px(x, y, I[3]);
  // stones and a split flint rolled down in front of the screen
  for (const [x, y, w, h] of [[12, yb - 3, 4, 3], [19, yb - 2, 3, 2], [33, yb - 3, 4, 3], [40, yb - 2, 3, 2]]) clod(img, x, y, w, h, LM, 1);
  flint(img, 27, yb - 2, 3, 2, { seed: 4, rind: [0, 1, 2], gleam: false });
  for (let x = 6; x < 46; x++) if (!img.a(x, yb)) img.px(x, yb, DT[1]);
  return []; });

// 22 lime sacks for the graves: two sacks stood up with tied necks, one lying slit at its end and spilling quicklime, a wooden scoop in it
const limeSacks = () => mk(50, 28, (img) => {
  const yb = 27;
  // the one lying slit: a long bag on its side, its tied end to the left, the slit mouth at the right with the lime run out of it
  shape(img, (s) => s.poly([[22, yb - 10], [37, yb - 11], [41, yb - 8], [41, yb], [22, yb]], 1), { 1: { R: RG, b: 2, mode: 'cylH', side: 1 } });
  for (let x = 25; x < 39; x += 4) for (let j = 0; j < 4; j++) on(img, x + (j > 1 ? 1 : 0), yb - 8 + j, RG[1]);
  heap(img, 36, yb + 1, 13, 7, LM, 2, { cs: 3, seed: 6, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.2) * Math.PI), 0.6), softTop: true });
  for (let j = yb - 8; j < yb - 3; j++) { on(img, 41, j, LM[1]); on(img, 40, j, RG[0]); }
  // the two stood up, tied, one slumping against the other
  sackUp(img, 9, yb, 14, 24, RG, 2, { tie: BK[1], tie2: RB[2] });
  sackUp(img, 20, yb, 13, 19, RG, 2, { slump: -2, tie: BK[1], tie2: RB[2] });
  // lime dust on the sacking where it was humped (patches), and a merchant's painted mark
  for (const [x, y, w] of [[5, yb - 12, 3], [11, yb - 7, 3], [18, yb - 5, 4], [28, yb - 9, 3], [6, yb - 2, 4]]) for (let i = 0; i < w; i++) on(img, x + i, y, LM[1]);
  for (const [x, y] of [[8, yb - 16], [9, yb - 16], [10, yb - 16], [9, yb - 17], [9, yb - 15], [9, yb - 14]]) on(img, x, y, BK[1]);
  // the scoop: a wooden hand-scoop bedded in the lime, its handle up
  shape(img, (s) => s.poly([[37, yb - 6], [43, yb - 7], [43, yb - 4], [38, yb - 3]], 1), { 1: bx(WD, 3, { hi: 1 }) }); pole(img, 43, yb - 6, 47, yb - 11, WD, 3, 2);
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
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cut = i > w * 0.55 && j < h - 1; img.px(x + i, y + j, EA[cl((cut ? 5 : 3) + (j === 0 ? 1 : 0) - (i === 0 ? 1 : 0) - (H(i >> 1, j >> 1, sd) > 0.8 ? 1 : 0), 1, 5)]); }
    for (let j = 1; j < h; j++) img.px(x + Math.ceil(w * 0.55), y + j, EA[2]); }
  // the wheel: solid plank disc in an iron tyre on an iron axle in the tray's cheeks
  const wx = 51, wy = yb - 9, r = 9;
  for (let y = wy - r; y <= wy + r; y++) for (let x = wx - r; x <= wx + r; x++) { const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy); if (d > r) continue; const l = (x + 0.5 - wx) * 0.6 - (y + 0.5 - wy) * 0.8;
    if (d > r - 1.5) img.px(x, y, I[l > 2 ? 4 : l > -2 ? 3 : 1]); else { const pl = Math.floor((y - (wy - r)) / 6); img.px(x, y, (y - (wy - r)) % 6 === 0 ? WD[0] : WD[cl(2 + (l > 3 ? 1 : l < -3 ? -1 : 0) - (pl === 1 ? 0 : 0), 0, 5)]); } }
  for (const [x, y, c] of [[wx, wy, I[4]], [wx + 1, wy, I[3]], [wx, wy + 1, I[2]], [wx + 1, wy + 1, I[1]]]) img.px(x, y, c);
  // a clod fallen off under the tray, clay smeared on the tyre
  clod(img, 30, yb - 3, 5, 4, EA, 3); clod(img, 36, yb - 2, 3, 3, EA, 4); for (const [x, y] of [[44, yb - 5], [45, yb - 4], [56, yb - 12]]) on(img, x, y, EA[4]);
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
    flint(img, x, y, rx, ry, { seed: sd, knap: kn, irr: 1.8, cb: 0, ctop: 1, rind: [0, 1, 1] });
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
  item('sf_dig_tools', "The gravedigger's tools leant on a short oak post: a mattock head-up (curved pick and adze blade on an ash haft), an iron grave probe with a ring head (44), a long-shafted grafting spade with a T-grip, strapped socket and a narrow blade (44), the blades clay-dirty", digTools),
  item('sf_turf_stack', 'Cut turves (sods 4 thick) stacked on a board in two piles, grass-down and grass-up in turn, to be laid back over a filled grave; a turf lifter with a flat heart blade leant on them', turfStack),
  item('sf_screen_sieve', 'An earth screen (38): a deal frame of square wire mesh (an open lattice of 1 px wire on a 3 px pitch, earth showing through) propped facing us on two splayed legs, the fine riddled earth heaped behind it, stones and a split flint rolled down in front', screenSieve),
  item('sf_lime_sacks', 'Sacks of quicklime for the graves (21): two stood up with tied necks and fanned ears (one with a painted cross mark, one slumping on it), one lying slit at the end with the lime spilt in a white heap and a wooden scoop bedded in it; lime dust on the sacking', limeSacks),
  item('sf_clay_barrow', "A navvy's deep plank barrow (tray top 23) on a solid plank wheel with an iron tyre, heaped with spade-cut blocks of purple-brown grave clay, long handles and a leg; a clod fallen under it", clayBarrow),
  item('sf_shoring_ladder', "Grave shoring: four planks stood on end (49..58), clay to the dig line, two struts at their foot, iron dogs hung on a nail; a gravedigger's ladder (68) leant over them", shoringLadder),
  item('sf_knapping_pile', "A flint knapper's pile: raw nodules heaped in their white crust (one cracked open), squared knapped flints stacked like bricks in three courses, an elm knapping block with a leather pad and a hammer, glassy flakes at the foot", knappingPile),
];
