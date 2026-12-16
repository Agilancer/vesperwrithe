// The Bone Yards scenery, FLOOR builder, part b: memorial stone, the cairn, urns and ash (roster in _scenery_a.mjs).
import { mk, item, shape, bx, cy, cH, post, beam, pole, strap, nail, rust, streak, stone, letters, flint, mound, clod, heap, on, run,
  H, idx, cl, DP, EA, GR, BK, WD, I, LM, HL, LS, BZ, VG, BN, DT, AS, RU, RB, ST, CRM } from './_scenery_kit.mjs';

// 10 a draped urn on a pedestal: stepped base, a dado with a sunk lettered panel, a cornice, a lidded urn half under a carved pall
const urnPedestal = () => mk(26, 59, (img) => {
  const cx = 13, yb = 58;
  stone(img, 1, yb - 6, 24, 7, LM, 0, { seed: 2, hi: 1, chips: [[0, 0], [21, 5]] });
  stone(img, 3, yb - 10, 20, 4, LM, 0, { tool: false, hi: 1 });
  stone(img, 5, 30, 16, 18, LM, 0, { seed: 5, tool: false });
  // the sunk panel: its top and right walls in shade, its foot and left wall catching the moon; a lettered field
  for (let y = 33; y < 45; y++) for (let x = 7; x < 19; x++) img.px(x, y, y === 33 || x === 18 ? EA[2] : y === 44 || x === 7 ? LM[1] : LM[0]);
  letters(img, 9, 36, 8, [7, 5, 8, 4], EA, 4, { lh: 2, seed: 3, lip: false });
  // the cornice: a lit top, a hollow under it, a dark drip line
  for (let x = 3; x < 23; x++) { img.px(x, 26, LM[x > 15 ? 2 : 1]); img.px(x, 27, LM[1]); img.px(x, 28, LM[0]); } for (let x = 4; x < 22; x++) img.px(x, 29, EA[2]);
  // the urn on its socle: a turned body, a neck, a lid and its knob; two loop handles; a carved festoon swagged across its belly
  shape(img, (s) => { s.turn(cx, [[22, 2], [24, 2], [25, 4]], 1); s.turn(cx, [[9, 3], [10, 5], [12, 6.5], [15, 7], [18, 6.5], [20, 5], [21, 3], [22, 2]], 2); s.turn(cx, [[6, 3], [8, 3.5], [9, 3]], 3); s.ell(cx, 4.5, 1.6, 1.6, 3); },
    { 1: cy(LM, 0), 2: cy(LM, 0), 3: cy(LM, 0) });
  for (const [hx, sg] of [[cx - 7, -1], [cx + 6, 1]]) { for (const [p, q] of [[0, 0], [sg, 1], [sg, 2], [sg, 3], [0, 4]]) img.px(hx + p, 10 + q, LM[sg > 0 ? 1 : 0]); }
  for (let i = -5; i <= 5; i++) { const y = 13 + Math.round(Math.cos((i / 5) * Math.PI / 2) * 3); img.px(cx + i, y, LM[i > 0 ? 2 : 1]); img.px(cx + i, y + 1, EA[2]); }
  for (const x of [cx - 6, cx + 5]) { img.px(x, 12, LM[1]); img.px(x + 1, 12, LM[1]); img.px(x, 13, EA[2]); }
  for (let x = cx - 6; x < cx + 7; x++) on(img, x, 9, EA[2]);
  // weather: dirt run down off the cornice and the dado's left, damp at the foot
  for (const [x, n] of [[8, 9], [14, 6], [19, 12]]) for (let j = 0; j < n; j++) on(img, x + (j > n * 0.6 ? 1 : 0), 30 + j, j % 4 === 3 ? LM[0] : EA[3]);
  for (let x = 1; x < 25; x++) for (let y = yb - 1; y <= yb; y++) if (y === yb || H(x >> 2, 1, 4) > 0.4) on(img, x, y, EA[3]);
  return []; });

// 11 a fallen angel's wing: a broken stone wing propped on a toppled block. A rolled leading edge over three tiers of carved feathers:
//   small scalloped coverts, longer scalloped greater coverts, then the long flight feathers slanting back to round tips that scallop
//   the trailing edge; each feather's hem casts a hard dark arc on the one below, its belly catches the moon. The break at the root
//   shows fresh stone and the rusted iron dowel that held it to the figure
const angelWing = () => mk(44, 25, (img) => {
  const yb = 24;
  // the toppled plinth block, tilted onto its corner, a moulding cut along its top
  shape(img, (s) => s.poly([[2, 13], [13, 11], [15, 24], [4, 24]], 1), { 1: bx(LM, 0, { hi: 1 }) });
  for (let i = 0; i < 10; i++) img.px(3 + i, Math.round(15 - i * 0.2), EA[3]);
  // the wing's outline, then its carving pixel by pixel in bands that follow the leading edge
  const lead = (x) => (x < 19 ? 3 + (19 - x) * 0.75 : 3 + (x - 19) * 0.78), bot = 21;
  shape(img, (s) => s.poly([[11, 9], [14, 5], [19, 3], [24, 5], [43, 22], [12, 21]], 1), { 1: bx(LM, 0, { hi: 0 }) });
  const tiers = [[0.3, 1.5, 1], [0.58, 2.5, 2]];                                     // [band foot (share of the depth), scallop half-width, sag]
  const edge = (k, x, yt, hh) => { const [v, hw, sag] = tiers[k], w = hw * 2, ph = k * 1.3, q = (((x + ph) % w) + w) % w / w * 2 - 1; return yt + 2 + v * (hh - 2) - sag + sag * (1 - q * q); };
  for (let x = 12; x < 44; x++) { const yt = lead(x), hh = bot - yt; if (hh < 2) continue;
    for (let y = Math.ceil(yt); y <= bot + 1; y++) { if (!img.a(x, y)) continue; const d = y - yt;
      if (d < 1.2) { img.px(x, y, LM[x > 15 && x < 32 ? 2 : 1]); continue; }                                   // the rolled leading edge, lit
      if (d < 2.2) { img.px(x, y, LM[0]); continue; }
      let k = 0; while (k < tiers.length && y > edge(k, x, yt, hh)) k++;
      if (k < tiers.length) { const e = edge(k, x, yt, hh), hw = tiers[k][1], q = (((x + k * 1.3) % (hw * 2)) + hw * 2) % (hw * 2);
        if (y > e - 1) img.px(x, y, EA[2]);                                                                         // the hem's shadow
        else if (y > e - 2 && q >= hw * 0.6) img.px(x, y, LM[1]);                                                    // the belly lit on its right
        else if (q < 0.9 && y > e - 2.5) img.px(x, y, EA[3]);                                                        // the notch between two
        else img.px(x, y, LM[0]); continue; }
      // the flight feathers: long blades slanting back toward the tip, a dark split and a lit vane edge to each, round-ended
      const x0 = x - (y - yt) * 0.55, f = ((x0 % 4) + 4) % 4;
      img.px(x, y, f < 1 ? EA[2] : f >= 3 ? LM[1] : LM[0]); } }
  // the trailing edge scalloped: a notch cut up between each pair of feather tips
  for (let x = 13; x < 42; x++) { const yt = lead(x), x0 = x - (bot - yt) * 0.55, f = ((x0 % 4) + 4) % 4; if (f < 1 && bot - yt > 6) { img.px(x, bot, 0); img.px(x, bot + 1, 0); if (img.a(x, bot - 1)) img.px(x, bot - 1, EA[2]); } }
  // the break at the root: rough, fresh stone, and the rusted iron dowel that held it to the figure
  for (let y = 9; y <= 20; y++) { img.px(11, y, LM[(y >> 1) % 2 ? 1 : 2]); if (y % 3 === 0) img.px(12, y, LM[0]); } img.px(10, 12, LM[1]); img.px(10, 13, LM[2]); img.px(10, 16, LM[1]);
  for (let i = 0; i < 4; i++) { img.px(7 + i, 13, RU[i === 0 ? 2 : 1]); img.px(7 + i, 14, RU[0]); }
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
  for (const row of rows) for (const [x, y, rx, ry, sd, kn] of row) flint(img, x, y, rx, ry, { seed: sd, knap: kn, irr: 1.6, rind: [0, 1, 1], rindLess: 0.5, cb: 1, ctop: 2, gleam: sd % 3 === 0 });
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
  for (let y = yb - 11; y < yb - 1; y += 3) for (let x = x0 + 3 + (y % 2) * 3; x < x1 - 4; x += 7) if (H(x, y, 3) > 0.4) { on(img, x, y, BN[0]); on(img, x + 1, y, BN[0]); on(img, x + 2, y + 1, BN[0]); }
  for (let x = x0 + 1; x < x1; x++) for (let y = yb - 3; y < yb; y++) if (H(x >> 1, y, 8) > 0.55) on(img, x, y, BN[0]);
  for (let j = 0; j < 9; j++) on(img, 31 + (j % 3 === 2 ? 1 : 0), yb - 12 + j, EA[0]); strap(img, 29, yb - 9, 6, 2, 2); nail(img, 29, yb - 9, I, 2); nail(img, 33, yb - 9, I, 2); rust(img, 30, yb - 7, 4);
  // the foot half of the lid lying along the top, its broken end ragged
  shape(img, (s) => s.poly([[x0 - 1, yb - 20], [31, yb - 19], [33, yb - 17], [30, yb - 15], [x0 - 1, yb - 15]], 1), { 1: bx(BN, 1, { hi: 1 }) });
  for (let x = x0; x < 30; x++) img.px(x, yb - 15, BN[0]);
  // the head half leant on the foot end: a slab, a cross carved in relief on it (a ring head on a stem), seen face-on and tipped back
  const a = 0.38, ox = 58, oy = yb, ca = Math.cos(a), sa = Math.sin(a), T = (x, y) => [ox + x * ca - y * sa, oy + x * sa + y * ca];
  shape(img, (s) => s.poly([[-6, 0], [-5, -22], [5, -23], [6, 0]].map(([x, y]) => T(x, y)), 1), { 1: bx(BN, 1, { hi: 2, rt: 1 }) });
  const P = (x, y, c) => { const [X, Y] = T(x, y); img.px(Math.round(X), Math.round(Y), c); };
  for (let y = -15; y <= -2; y++) { P(-1, y, BN[0]); P(0, y, BN[2]); P(1, y, BN[2]); P(2, y, BN[0]); }
  for (let k = 0; k < 32; k++) { const t = (k / 32) * Math.PI * 2; P(Math.round(Math.cos(t) * 3.6), Math.round(-18 + Math.sin(t) * 3.6), Math.sin(t) > 0.3 || Math.cos(t) < -0.3 ? BN[0] : BN[2]); }
  for (let x = -3; x <= 3; x++) { P(x, -18, BN[2]); P(x, -17, BN[0]); } for (let y = -21; y <= -15; y++) { P(0, y, BN[2]); P(1, y, BN[0]); }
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
  shape(img, (s) => { s.turn(19, [[py - 9, 3], [py - 8, 5], [py - 5, 5.5], [py - 2, 4.5], [py, 3]], 1); s.rect(17, py - 10, 4, 1, 1); }, { 1: cy(BZ, 1) });
  for (const hx of [13, 24]) { img.px(hx, py - 7, BZ[3]); img.px(hx + 1, py - 8, BZ[2]); img.px(hx, py - 6, BZ[1]); img.px(hx + 1, py - 5, BZ[1]); }
  for (let x = 15; x < 24; x++) for (let y = py - 4; y < py; y++) if (H(x >> 1, y >> 1, 2) > 0.35) on(img, x, y, VG[y === py - 4 ? 2 : 1]); for (const x of [17, 18, 21]) { on(img, x, py - 6, VG[1]); on(img, x, py - 5, VG[0]); }
  // a lead canister urn: a soldered drum with a domed lid and a knob, two raised bands, dull blue-grey
  shape(img, (s) => { s.turn(30.5, [[py - 9, 3.5], [py - 8, 4.5], [py, 4.5]], 1); s.turn(30.5, [[py - 12, 1.5], [py - 11, 3], [py - 10, 4], [py - 9, 4.5]], 2); s.rect(30, py - 14, 2, 2, 2); }, { 1: cy(I, 2), 2: cy(ST, 3) });
  for (const y of [py - 7, py - 3]) for (let x = 26; x < 35; x++) on(img, x, y, x > 31 ? I[4] : I[3]);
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
  heap(img, 0, yb + 1, 34, 12, DT, 2, { cs: 4, seed: 21, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.45) });
  for (const [x, y] of [[2, 19], [29, 20]]) clod(img, x, y, 3, 2, DT, 3);
  for (const [x, y] of [[7, 16], [25, 15]]) { img.px(x, y, GR[2]); img.px(x + 1, y, GR[3]); img.px(x + 1, y - 1, GR[2]); }
  return []; });

// 17 a bone-pale ash heap: two barrow-loads of pyre ash dumped one against the other, soft (no lumps), its foot darkened by the damp,
//   clinkered clumps and charcoal ends in it (never burning), an ash rake stood head-up in it
const ashHeap = () => mk(62, 36, (img) => {
  const yb = 35, W = 60;
  const loads = [[34, 22, 15], [12, 13, 8], [50, 9, 5]];                                   // centre, half-width, height
  const T = []; for (let i = 0; i < W; i++) { let t = 0; for (const [c, hw, h] of loads) { const u = (i + 0.5 - c) / hw; if (Math.abs(u) < 1) t = Math.max(t, h * Math.pow(Math.cos(u * Math.PI / 2), 0.8)); } T.push(Math.round(t)); }
  for (let i = 0; i < W; i++) { const t = T[i], sl = (T[Math.min(W - 1, i + 2)] - T[Math.max(0, i - 2)]) / 4;
    for (let j = 0; j < t; j++) { let tn = 2 + (sl < -0.35 ? 1 : sl > 0.6 ? -1 : 0) + (j === 0 ? 1 : 0); if (j >= t - 2 && t > 3) tn -= 1; if (j === t - 1 && H(i >> 2, 1, 5) > 0.4) tn -= 1;
      img.px(1 + i, yb - t + j, AS[cl(tn, 0, 3)]); } }
  // where one load slid onto the other: a shaded fold line
  for (let j = 0; j < 5; j++) on(img, 1 + 20 + (j > 2 ? 1 : 0), yb - 8 + j, AS[1]);
  // clinkered clumps (fused ash, a step darker, lit tops) and charcoal ends
  for (const [x, y, w] of [[27, yb - 11, 3], [42, yb - 9, 4], [15, yb - 5, 3], [36, yb - 4, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, y, AS[i === w - 1 ? 3 : 2]); img.px(x + i, y + 1, AS[0]); }
  for (const [x, y, w] of [[30, yb - 6, 5], [48, yb - 3, 4], [7, yb - 2, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, y, BK[i === w - 1 ? 3 : 2]); img.px(x + i, y + 1, BK[0]); }
  // the rake stood head-up, its butt bedded in the ash at the crest: an ash shaft, an iron head across the top, six short tines under it
  pole(img, 38, yb - 14, 47, 4, WD, 3, 2);
  for (let i = -6; i <= 5; i++) { img.px(47 + i, 3, I[i > 0 ? 4 : 3]); img.px(47 + i, 4, I[1]); }
  for (let i = -5; i <= 5; i += 2) { img.px(47 + i, 5, I[2]); img.px(47 + i, 6, I[1]); }
  return []; });

export const ITEMS = [
  item('sf_urn_pedestal', 'A freestone memorial (57): a stepped base, a dado with a sunk lettered panel, a moulded cornice, and on it a lidded urn on a socle, two loop handles and a carved festoon swagged across its belly; dirt run down from the cornice', urnPedestal),
  item('sf_angel_wing', "A broken angel's wing of dull freestone, three ranks of feathers to scalloped primaries, its rough break and a rusted iron dowel at the root, propped on a toppled plinth block in the grass", angelWing),
  item('sf_flint_cairn', 'A marker cairn (31) of flint nodules in four courses, split faces glassy blue-black inside a white rind and whole knobbly ones among them, a holed hag-stone flint on top, earth packed at its foot', flintCairn),
  item('sf_stone_coffin', 'A medieval stone coffin dug up and left in the grass: a hewn trough tapering to its foot, tooled, cracked and stapled with an iron cramp, the foot half of its lid along the top and the head half, carved with a ringed cross, leant against its end', stoneCoffin),
  item('sf_lamp_niche', 'A lantern of the dead (45): a slim chamfered freestone shaft on two steps, a lamp head with a pointed niche, a gabled cap and a ball finial; a cold clay oil lamp in the niche, soot licked up over the arch', lampNiche),
  item('sf_ash_urns', "The Ashwardens' cinerary urns waiting on a plank on two bricks: a lidded ovoid crock of red ware, a squat bronze urn with ring handles gone green at the foot, a lead canister urn with a domed lid and two raised bands, a strapped salt-glazed jar with a tin tag; chalk tallies on the plank", ashUrns),
  item('sf_burial_jar', 'A big coarse earthenware burial jar set to its shoulder in grave clay, cord-marked round the shoulder, cracked and stapled with a leaded iron cramp, a slate laid over its mouth', burialJar),
  item('sf_ash_heap', 'A heap of pyre ash, bone-pale with a violet cast and soft, two barrow-loads dumped one against the other, the foot darkened by damp, fused clumps and charcoal ends in it (never burning), an ash rake stood head-up in its crest', ashHeap),
];
