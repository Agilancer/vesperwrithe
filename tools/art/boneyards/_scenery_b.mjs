// The Bone Yards scenery, FLOOR builder, part b: memorial stone, the cairn, urns and ash (roster in _scenery_a.mjs).
import { mk, item, shape, bx, cy, cH, post, beam, pole, strap, nail, rust, streak, stone, letters, flint, mound, clod, heap, on, run,
  H, idx, cl, DP, EA, GR, BK, WD, I, LM, HL, LS, BZ, VG, BN, DT, AS, RU, RB, ST, CRM } from './_scenery_kit.mjs';

// 10 a draped urn on a pedestal: stepped base, a dado with a sunk lettered panel, a cornice, a lidded urn half under a carved pall
const urnPedestal = () => mk(26, 59, (img) => {
  const cx = 13, yb = 58;
  stone(img, 1, yb - 6, 24, 7, LM, 1, { seed: 2, chips: [[0, 0], [21, 5]] });
  stone(img, 3, yb - 10, 20, 4, LM, 1, { tool: false });
  stone(img, 5, 30, 16, 18, LM, 1, { seed: 5 });
  // the sunk panel: its top and right walls in shade, its foot and left wall catching the moon; a lettered field
  for (let y = 33; y < 45; y++) for (let x = 7; x < 19; x++) img.px(x, y, y === 33 || x === 18 ? LM[0] : y === 44 || x === 7 ? LM[2] : LM[1]);
  letters(img, 9, 36, 8, [7, 5, 8, 4], LM, 2, { lh: 2, seed: 3, lip: false });
  // the cornice: a lit top, a hollow under it, a dark drip line
  for (let x = 3; x < 23; x++) { img.px(x, 26, LM[x > 15 ? 3 : 2]); img.px(x, 27, LM[2]); img.px(x, 28, LM[1]); } for (let x = 4; x < 22; x++) img.px(x, 29, LM[0]);
  // the urn on its socle: a turned body, a neck, a lid and its knob
  shape(img, (s) => { s.turn(cx, [[22, 2], [24, 2], [25, 4]], 1); s.turn(cx, [[8, 3], [9, 5], [11, 6.5], [14, 7], [17, 6.5], [19, 5], [21, 3], [22, 2]], 2); s.turn(cx, [[5, 3], [7, 3.5], [8, 3]], 3); s.ell(cx, 3.5, 1.8, 1.8, 3); },
    { 1: cy(LM, 1), 2: cy(LM, 1), 3: cy(LM, 2) });
  for (let x = cx - 6; x < cx + 7; x++) on(img, x, 14, LM[0]);                                                   // a fillet round the belly
  // the pall carved over the lid and falling down the left of the urn in three folds, its hem scalloped
  shape(img, (s) => s.poly([[cx + 3, 6], [cx + 5, 9], [cx + 1, 11], [cx - 3, 13], [cx - 5, 17], [cx - 5, 22], [cx - 7, 24], [cx - 9, 21], [cx - 8, 14], [cx - 6, 10], [cx - 2, 7]], 1),
    { 1: { R: LM, b: 2, mode: 'box', hi: 1, tone: (x, y) => ((x - cx + 20) % 4 === 0 && y > 10 ? -1 : (x - cx + 20) % 4 === 2 && y > 10 ? 1 : 0) } });
  // weather: dirt run down off the cornice and the dado's left, a lime bloom low on the right, damp at the foot
  for (const [x, n] of [[8, 9], [14, 6], [19, 12]]) for (let j = 0; j < n; j++) on(img, x + (j > n * 0.6 ? 1 : 0), 30 + j, j % 4 === 3 ? LM[1] : LM[0]);
  for (let x = 1; x < 25; x++) for (let y = yb - 3; y <= yb; y++) if (H(x >> 1, y, 4) > 0.5) on(img, x, y, LM[0]);
  return []; });

// 11 a fallen angel's wing: a broken stone wing (three ranks of feathers, the break showing a rusted iron dowel) propped on a toppled block
const angelWing = () => mk(44, 25, (img) => {
  const yb = 24;
  // the toppled plinth block, tilted onto its corner
  shape(img, (s) => s.poly([[2, 13], [13, 11], [15, 24], [4, 24]], 1), { 1: bx(LM, 1, { hi: 2 }) });
  for (const [x, y] of [[6, 18], [7, 18], [11, 21], [12, 21]]) img.px(x, y, LM[0]);
  // the wing: thick at the broken root on the block, sweeping down to its tip on the ground; feathers by rank along it
  const top = (x) => (x < 22 ? 8 - Math.sin(((x - 10) / 12) * Math.PI / 2) * 3 : 5 + ((x - 22) / 19) * 15), bot = (x) => 19 + ((x - 10) / 31) * 3.5;
  for (let x = 10; x <= 41; x++) { const t0 = Math.round(top(x)), b0 = Math.round(Math.max(top(x) + 2, bot(x))), u = (x - 10) / 31;
    for (let y = t0; y <= b0; y++) { const v = (y - top(x)) / Math.max(1, bot(x) - top(x)), rank = v < 0.3 ? 0 : v < 0.62 ? 1 : 2;
      const fw = [3, 4, 5][rank], ph = (x + rank * 2 + Math.floor(v * 3)) % fw, feather = Math.floor((x + rank * 2) / fw);
      let t = 2 + (rank === 0 ? 0 : rank === 1 ? 0 : -1) + (y === t0 ? 1 : 0) - (ph === 0 ? 1 : 0) + (H(feather, rank, 7) > 0.7 ? 0 : 0) - (u > 0.8 ? 0 : 0);
      if (rank === 2 && y === b0 && ph < fw - 2) continue;                                                       // scalloped primaries
      img.px(x, y, LM[cl(t, 0, 3)]); }
    for (const v of [0.3, 0.62]) { const y = Math.round(top(x) + v * (bot(x) - top(x))); if (y > t0 && y < b0) img.px(x, y, LM[0]); } }
  // the leading edge catches the moon in a run, the break at the root is rough and fresh, the dowel sticks out of it
  for (let x = 12; x < 30; x++) img.px(x, Math.round(top(x)), LM[3]);
  for (let y = 8; y <= 19; y++) { img.px(10, y, LM[(y >> 1) % 2 ? 2 : 3]); if (y % 3 === 0) img.px(11, y, LM[1]); } img.px(9, 11, LM[2]); img.px(9, 12, LM[3]); img.px(9, 15, LM[2]);
  for (let i = 0; i < 4; i++) { img.px(6 + i, 13, RU[i === 0 ? 2 : 1]); img.px(6 + i, 14, RU[0]); }
  // dirt in the feather grooves on the shadow side, turf at its foot
  for (const [x, y] of [[26, 17], [27, 17], [33, 19], [34, 19], [18, 16]]) on(img, x, y, LM[0]);
  mound(img, 0, yb + 1, 44, 2, { seed: 5, prof: () => 1 });
  return []; });

// 12 a flint cairn: knapped and whole nodules stacked in courses, a holed flint (a hag-stone) crowning it
const flintCairn = () => mk(34, 33, (img) => {
  const yb = 32;
  const rows = [
    [[17, 6, 4.5, 4, 1, true]],
    [[11, 12.5, 4.5, 3.6, 3, true], [21.5, 12, 4.2, 3.8, 4, false]],
    [[7, 19.5, 4.2, 3.6, 5, false], [16.5, 19, 4.8, 3.8, 6, true], [26, 19.5, 4.4, 3.6, 7, true]],
    [[4.5, 27, 4.2, 4, 8, true], [13, 27, 4.6, 4.2, 9, false], [21.5, 27, 4.5, 4.2, 10, true], [29.5, 27.5, 3.8, 3.8, 11, false]],
  ];
  for (const row of rows) for (const [x, y, rx, ry, sd, kn] of row) flint(img, x, y, rx, ry, { seed: sd, knap: kn });
  // the hag-stone's hole, a dark eye with a lit lower lip
  for (const [p, q, c] of [[16, 5, DP[0]], [17, 5, DP[0]], [16, 6, DP[0]], [17, 6, DP[1]], [16, 7, ST[3]], [17, 7, ST[4]], [15, 6, DP[1]]]) img.px(p, q, c);
  // earth packed into the foot, a tuft of grass in a gap
  for (let x = 1; x < 33; x++) { img.px(x, yb, DT[x > 20 ? 3 : 2]); if (H(x >> 1, 1, 3) > 0.5) img.px(x, yb - 1, DT[2]); }
  for (const [x, y] of [[9, 23], [26, 23]]) { img.px(x, y, GR[2]); img.px(x + 1, y - 1, GR[3]); img.px(x + 1, y, GR[2]); }
  return []; });

// 13 a stone coffin: a medieval hewn trough lying in the grass, tapering to the foot, one half of its broken lid on it and the cross-
//   carved head half leant against its foot end
const stoneCoffin = () => mk(68, 25, (img) => {
  const yb = 24, x0 = 2, x1 = 50;
  // the trough: taller at the head (left), tooled in diagonal strokes, a crack with an iron cramp
  shape(img, (s) => s.poly([[x0, yb - 15], [x1, yb - 13], [x1, yb + 1], [x0, yb + 1]], 1), { 1: bx(BN, 1, { hi: 1 }) });
  for (let y = yb - 12; y < yb; y += 3) for (let x = x0 + 2; x < x1 - 2; x += 5) if (H(x, y, 3) > 0.45) { on(img, x, y, BN[0]); on(img, x + 1, y + 1, BN[0]); }
  for (let j = 0; j < 9; j++) on(img, 31 + (j % 3 === 2 ? 1 : 0), yb - 12 + j, EA[0]); strap(img, 29, yb - 9, 6, 2, 2); nail(img, 29, yb - 9, I, 2); nail(img, 33, yb - 9, I, 2); rust(img, 30, yb - 7, 4);
  // the foot half of the lid lying along the top, its broken end ragged
  shape(img, (s) => s.poly([[x0 - 1, yb - 20], [31, yb - 19], [33, yb - 17], [30, yb - 15], [x0 - 1, yb - 15]], 1), { 1: bx(BN, 1, { hi: 2 }) });
  for (let x = x0; x < 30; x++) img.px(x, yb - 15, BN[0]);
  // the head half leant on the foot end: a slab, a cross carved in relief on it (a ring head on a stem), seen face-on and tipped back
  const a = 0.38, ox = 58, oy = yb, ca = Math.cos(a), sa = Math.sin(a), T = (x, y) => [ox + x * ca - y * sa, oy + x * sa + y * ca];
  shape(img, (s) => s.poly([[-6, 0], [-5, -22], [5, -23], [6, 0]].map(([x, y]) => T(x, y)), 1), { 1: bx(BN, 1, { hi: 2, rt: 1 }) });
  const P = (x, y, c) => { const [X, Y] = T(x, y); img.px(Math.round(X), Math.round(Y), c); };
  for (let y = -16; y <= -2; y++) { P(0, y, BN[2]); P(1, y, BN[0]); }
  for (let k = 0; k < 24; k++) { const t = (k / 24) * Math.PI * 2; P(Math.round(Math.cos(t) * 3.2), Math.round(-18 + Math.sin(t) * 3.2), Math.sin(t) > 0.3 || Math.cos(t) < -0.3 ? BN[0] : BN[2]); }
  for (let x = -3; x <= 3; x++) P(x, -18, BN[2]); for (let y = -21; y <= -15; y++) P(0, y, BN[2]);
  // turf about its foot
  mound(img, 0, yb + 1, 68, 2, { seed: 8, prof: (u) => 0.6 + 0.4 * Math.sin(u * 9) });
  return []; });

// 14 a lantern of the dead: a slim freestone shaft on a stepped base, a gabled lamp head with a niche, a cold clay lamp, soot over it
const lampNiche = () => mk(20, 47, (img) => {
  const cx = 10, yb = 46;
  stone(img, 1, yb - 4, 18, 5, LM, 1, { tool: false, chips: [[0, 0]] }); stone(img, 3, yb - 8, 14, 4, LM, 1, { tool: false });
  stone(img, 6, 20, 8, yb - 28, LM, 1, { seed: 6 });
  for (let j = 20; j < yb - 8; j++) img.px(7, j, LM[0]);                                                           // a chamfer down the shaft's left arris
  // the lamp head: a block wider than the shaft, a gabled cap with a ball finial, a dark niche with a pointed head
  for (let x = 4; x < 16; x++) img.px(x, 20, LM[0]);
  stone(img, 4, 8, 12, 12, LM, 1, { tool: false });
  for (let j = 0; j < 5; j++) for (let x = 3 + j; x < 17 - j; x++) img.px(x, 7 - j, LM[j === 4 || x - 3 - j === 0 ? 2 : x > cx ? 3 : 2]);
  for (let x = 3; x < 17; x++) img.px(x, 8, LM[0]);
  img.px(cx - 1, 1, LM[2]); img.px(cx, 1, LM[3]); img.px(cx - 1, 2, LM[1]); img.px(cx, 2, LM[2]);
  for (let y = 10; y < 19; y++) for (let x = 7; x < 13; x++) { const arch = y < 13 && Math.abs(x - 9.5) > (y - 9.5) * 1.1; if (!arch) img.px(x, y, y === 18 ? LM[2] : x === 12 ? DP[1] : DP[0]); }
  // a little clay lamp in the niche, cold: a boat-shaped body with a nozzle and a handle
  for (const [x, y, c] of [[8, 17, HL[3]], [9, 17, HL[4]], [10, 17, HL[4]], [11, 17, HL[3]], [8, 16, HL[2]], [9, 16, HL[3]], [10, 16, HL[2]], [11, 16, HL[2]], [7, 16, HL[1]]]) img.px(x, y, c);
  // soot licked up out of the niche over the arch, and a lime streak down the shaft
  for (const [x, y] of [[9, 7], [10, 7], [9, 6], [10, 9], [11, 9], [8, 9]]) on(img, x, y, BK[1]);
  streak(img, 12, 21, 9, LM[3]); streak(img, 13, 30, 6, LM[0]);
  return []; });

// 15 the Ashwardens' urns waiting on a plank: a lidded ovoid crock, a squat bronze with ring handles, a lead hut-urn, a strapped
//   stoneware jar with a tin tag
const ashUrns = () => mk(46, 24, (img) => {
  const yb = 23, py = yb - 5;
  // the plank on two bricks
  stone(img, 4, yb - 3, 6, 4, HL, 2, { tool: false }); stone(img, 36, yb - 3, 6, 4, HL, 2, { tool: false });
  beam(img, 1, py, 44, 3, WD, 2, { seed: 4 });
  // a lidded ovoid crock of coarse red ware
  shape(img, (s) => { s.turn(8, [[py - 13, 3], [py - 11, 5], [py - 7, 5.5], [py - 3, 4.5], [py, 3]], 1); s.turn(8, [[py - 15, 3.5], [py - 13, 4]], 2); s.rect(7, py - 17, 2, 2, 2); }, { 1: cy(HL, 2), 2: cy(HL, 3) });
  for (let x = 4; x < 13; x++) on(img, x, py - 8, HL[1]);
  // a squat bronze urn with two ring handles, its belly gone green at the foot
  shape(img, (s) => { s.turn(19, [[py - 9, 3], [py - 8, 5], [py - 5, 5.5], [py - 2, 4.5], [py, 3]], 1); s.rect(17, py - 10, 4, 1, 1); }, { 1: cy(BZ, 3) });
  for (const hx of [13, 24]) { img.px(hx, py - 7, BZ[4]); img.px(hx + 1, py - 8, BZ[3]); img.px(hx, py - 6, BZ[2]); img.px(hx + 1, py - 5, BZ[2]); }
  for (let x = 15; x < 24; x++) if (H(x >> 1, 3, 2) > 0.4) on(img, x, py - 2, VG[1]); on(img, 20, py - 3, VG[2]); on(img, 21, py - 3, VG[1]);
  // a lead hut-urn: a little house of lead with a gable lid, a hasp; the lead dull blue-grey
  shape(img, (s) => { s.rect(26, py - 8, 9, 8, 1); s.poly([[25, py - 8], [30.5, py - 13], [36, py - 8]], 2); }, { 1: bx(I, 2, { hi: 1 }), 2: bx(ST, 3, { hi: 2 }) });
  for (let y = py - 7; y < py; y++) img.px(30, y, I[1]); img.px(30, py - 5, I[4]); img.px(31, py - 5, I[3]);
  // a strapped salt-glazed jar with a tin tag on a cord
  shape(img, (s) => s.turn(40, [[py - 19, 2.5], [py - 18, 3], [py - 16, 3.2], [py - 13, 4.5], [py - 6, 4.8], [py - 2, 4], [py, 3.5]], 1), { 1: cy(LS, 3) });
  for (let x = 36; x < 45; x++) { on(img, x, py - 10, I[2]); on(img, x, py - 4, I[2]); }
  for (let x = 37; x < 44; x++) if (H(x, 5, 3) > 0.55) on(img, x, py - 14, LS[5]);
  img.px(42, py - 16, RB[2]); img.px(43, py - 15, RB[2]); for (const [x, y, c] of [[43, py - 14, I[3]], [44, py - 14, I[4]], [43, py - 13, I[2]], [44, py - 13, I[3]]]) img.px(x, y, c);
  // chalked numbers on the plank under each
  for (const x of [6, 18, 29, 39]) { img.px(x, py + 1, LM[2]); img.px(x + 1, py + 1, LM[2]); }
  return []; });

// 16 a sunken burial jar: a big coarse jar set to its shoulder in clay, cracked and stapled with an iron cramp, a slate on its mouth
const burialJar = () => mk(34, 25, (img) => {
  const cx = 17, yb = 24;
  shape(img, (s) => s.turn(cx, [[6, 5], [7, 5.5], [9, 6], [10, 9], [13, 11.5], [17, 13], [22, 13.5], [25, 13.5]], 1), { 1: cy(HL, 3) });
  // the rim's lip, a dark mouth under the slate, a band of cord-pressed marks round the shoulder
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 6, HL[x > cx + 1 ? 5 : 4]); img.px(x, 9, HL[1]); }
  for (let x = cx - 11; x < cx + 11; x += 2) { on(img, x, 13, HL[2]); on(img, x + 1, 14, HL[2]); }
  // the slate lid laid over the mouth, overhanging, one corner chipped
  stone(img, cx - 8, 3, 15, 3, I, 2, { tool: false, hi: 2 }); img.px(cx + 6, 3, 0);
  // the crack down the belly, an iron cramp leaded across it
  for (let j = 0; j < 9; j++) on(img, cx + 4 + (j > 3 ? 1 : 0) + (j > 6 ? 1 : 0), 10 + j, EA[0]);
  strap(img, cx + 2, 13, 7, 2, 2); img.px(cx + 2, 15, I[1]); img.px(cx + 8, 15, I[1]); rust(img, cx + 4, 15, 4);
  // the clay it is set in, mounded round it and pressed up its belly
  mound(img, 0, yb + 1, 34, 9, { seed: 21, turf: false, R: DT, b: 2, prof: (u) => 0.55 + 0.45 * Math.pow(Math.abs(u - 0.5) * 2, 0.8) });
  for (const [x, y] of [[3, 15], [28, 16]]) clod(img, x, y, 3, 2, DT, 3);
  for (const [x, w] of [[5, 3], [24, 4]]) for (let i = 0; i < w; i++) img.px(x + i, yb - 8, GR[2]);
  return []; });

// 17 a bone-pale ash heap: raked pyre ash with a violet cast, charcoal ends in it, an ash rake left standing in it
const ashHeap = () => mk(62, 26, (img) => {
  const yb = 25, x0 = 2, w = 58, h = 17, prof = (u) => Math.pow(Math.sin(Math.min(1, u * 1.08) * Math.PI), 0.7) * (u > 0.92 ? 0.8 : 1);
  // the heap: banded by slope, the lit right flank a step up, rake furrows down the left flank, fine and soft (no lumps)
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * prof(u))), slope = h * (prof(Math.min(1, u + 0.02)) - prof(Math.max(0, u - 0.02)));
    for (let j = 0; j < t; j++) { let tn = 2 + (slope < -0.25 ? 1 : slope > 0.4 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > t - 3 ? 1 : 0);
      if (u < 0.45 && j > 1 && ((i + j * 2) % 7 === 0)) tn -= 1;                                                 // the rake's furrows
      img.px(x0 + i, yb - t + j, AS[cl(tn, 0, 3)]); } }
  // charcoal ends and half-burnt sticks poking out of the ash
  for (const [x, y, wd] of [[14, yb - 6, 4], [33, yb - 12, 3], [44, yb - 7, 5], [24, yb - 3, 3], [51, yb - 3, 3]]) { for (let i = 0; i < wd; i++) { img.px(x + i, y, BK[i === wd - 1 ? 3 : 1]); img.px(x + i, y + 1, BK[0]); } }
  pole(img, 6, yb - 2, 12, yb - 4, BK, 1, 2);
  // the ash rake: an ash-wood handle leant across the heap, its iron head and tines bedded in the ash
  pole(img, 58, 1, 38, yb - 12, WD, 3, 2);
  for (let i = 0; i < 9; i++) { img.px(33 + i, yb - 13 + (i > 5 ? 0 : 0), I[3]); img.px(33 + i, yb - 12, I[1]); }
  for (let i = 0; i < 9; i += 2) { img.px(33 + i, yb - 11, I[2]); }
  return []; });

export const ITEMS = [
  item('sf_urn_pedestal', 'A freestone memorial (57): a stepped base, a dado with a sunk lettered panel, a moulded cornice, and on it a lidded urn on a socle, half under a carved pall falling in folds down its left; dirt run down from the cornice', urnPedestal),
  item('sf_angel_wing', "A broken angel's wing of dull freestone, three ranks of feathers to scalloped primaries, its rough break and a rusted iron dowel at the root, propped on a toppled plinth block in the grass", angelWing),
  item('sf_flint_cairn', 'A marker cairn (31) of flint nodules in four courses, split faces glassy blue-black inside a white rind and whole knobbly ones among them, a holed hag-stone flint on top, earth packed at its foot', flintCairn),
  item('sf_stone_coffin', 'A medieval stone coffin dug up and left in the grass: a hewn trough tapering to its foot, tooled, cracked and stapled with an iron cramp, the foot half of its lid along the top and the head half, carved with a ringed cross, leant against its end', stoneCoffin),
  item('sf_lamp_niche', 'A lantern of the dead (45): a slim chamfered freestone shaft on two steps, a lamp head with a pointed niche, a gabled cap and a ball finial; a cold clay oil lamp in the niche, soot licked up over the arch', lampNiche),
  item('sf_ash_urns', "The Ashwardens' cinerary urns waiting on a plank on two bricks: a lidded ovoid crock of red ware, a squat bronze urn with ring handles gone green at the foot, a lead hut-urn with a gable lid, a strapped salt-glazed jar with a tin tag; chalk tallies on the plank", ashUrns),
  item('sf_burial_jar', 'A big coarse earthenware burial jar set to its shoulder in grave clay, cord-marked round the shoulder, cracked and stapled with a leaded iron cramp, a slate laid over its mouth', burialJar),
  item('sf_ash_heap', 'A heap of raked pyre ash, bone-pale with a violet cast and soft (no lumps), rake furrows down its shaded flank, charcoal ends in it, an ash rake leant across it with its tines bedded in the ash', ashHeap),
];
