// The Menagerie EXTRAS ROSTER (23; the LARGE builder's). Canvas sizes w x h px. Decals carry no outline and are laid by a room at irregular
// intervals over its walls and floors, each where its cause is; trims, columns and lights carry the ENV.hall[0] selective outline.
// decals, 10 (_extras_a):
//   ex_claw_rake      wall  30x44  a big cat reared against the wall: four long furrows raked down through the gritstone, fresh and pale in
//                                  their lit walls, chips spalled out where the claws went in, grit fallen at their tails
//   ex_claw_gouge     wall  26x24  a bear's swipe: three short deep gouges slanting down, wide dark cores, the stone burst at their heads
//   ex_scratch_old    wall  44x18  a dog's old scratching beside a kennel door: sets of shallow strokes (each one pass of the paws,
//                                  its own slant and height, one crossing another), grimed dark in their cores, the lips worn dull
//   ex_gnaw_marks     wall  16x26  gnawing at a post's east arris: four pairs of incisor grooves, each pair a crescent bowed in from the
//                                  edge (2 px dark, a 1 px pale lip), the raw pale wood bared to the edge; no drips (posts, logs, boards)
//   ex_dung_heap      floor 36x9   a dropped heap of dung boluses with straw pressed in them, the wet stain spreading under them
//   ex_straw_drift    floor 58x11  straw blown into a wedge against a wall foot, deepest at its east end, stalks lying across it
//   ex_paw_prints     wall  32x30  mud from a lion's forepaws where it reared at the wall: one print whole (four toes over the lobed
//                                  pad), the other slid down the stone in tails, splashes
//   ex_feathers       wall  30x28  feathers and down caught on the rough stone under an aviary perch: three feathers of different
//                                  birds (a hen's curled, a hawk's barred, a pigeon's), tufts of down, a few droppings' smears
//   ex_tether_ring    wall  20x30  an iron tether ring hung open through an eye in a joint, a bitten hank of rope knotted on it, the
//                                  stone rubbed smooth below where it knocks, rust bled down from the eye and the ring's seat
//   ex_limewash_peel  wall  46x34  a kennel's limewash peeling off the gritstone: a ragged sheet of wash, flakes lifting (lit edge, shadow
//                                  under), holes to the stone, the damp tide line along its foot
// trims, 6 (_extras_b): ex_cage_house_door (a gritstone arch round a 42 x 72 opening, frame only: quoined jambs, moulded imposts, radial
//   voussoirs, a keystone with the bell in relief, the cage door's pintles left in the jamb), ex_kerb_end (the ring kerb's painted end and
//   its bollard, sand banked at its foot), ex_wagon_border (a carved and painted scroll border from a show wagon's panels), ex_stockade_cap
//   (a stockade log's top under its iron cap and band), ex_pit_coping_end (the bullnosed end of a bear-pit coping on its bed course, an iron
//   cramp in its joint, claw-scored), ex_fresco_border (a painted guilloche border from the beast fresco, flaking to the plaster)
// columns, 5 (_extras_c, at floor, 120..130): ex_king_pole (a big-top king pole in a stone socket with bale rings and lashings, a cleat
//   with its fall coiled), ex_grit_pier (a gritstone pier in 8 px courses, chamfered base and impost, clawed at a beast's reach),
//   ex_cage_post (a cast-iron cage post with bar sockets, collars and a base flange on a stone), ex_shed_post (a painted wagon-shed post with
//   curved knees, hub scuffs at wheel height, an iron shoe on a padstone), ex_stockade_post (a squared log, iron straps, a tether ring,
//   gnawed, packed in at the foot with stones)
// lights, 2 (_extras_d): ex_keeper_lantern (a horn lantern hung from a forged scroll bracket, flame 80), ex_ring_cresset (an iron cresset
//   of pitch-soaked rag on a pole's bracket by the ring, flame 112)
import { Img, ex, furrow, blob, crumbs, hl, vl, rc, on, line, poly, ring, rustRun, straw, strew, step, H, cl, idx, lerp,
  GS, WD, I, RU, ST, RP, OC, LT, DG, WS, SD, DP, E, Z } from './_extras_kit.mjs';

// ---- claw rake: four long furrows down the stone, fanned a little, each with its own length and curve; a spall at each head
const clawRake = (img) => {
  for (let k = 0; k < 4; k++) { const x0 = 6 + k * 5 + (k === 3 ? 1 : 0), y0 = 3 + [3, 0, 1, 5][k], L = [30, 36, 35, 27][k], bend = [-1.5, -0.5, 0.5, 1.2][k];
    const pts = [[x0, y0], [x0 - 2 + bend * 0.5, y0 + L * 0.45], [x0 - 3 + bend, y0 + L]];
    furrow(img, pts, { w2: true });
    img.px(x0, y0 - 1, DP[1]); img.px(x0 + 1, y0 - 1, GS[2]); img.px(x0 - 1, y0, GS[2]); img.px(x0 + 1, y0, GS[6]);      // the spall where it went in
    crumbs(img, x0 - 3 + bend, y0 + L + 2, 2, 11 + k); }
};
// ---- claw gouge: three short, wide gouges, the stone burst out at their heads in a crater
const clawGouge = (img) => {
  for (let k = 0; k < 3; k++) { const x0 = 5 + k * 6, y0 = 3 + [2, 0, 3][k], L = [15, 18, 14][k];
    furrow(img, [[x0, y0], [x0 + L * 0.42, y0 + L * 0.8], [x0 + L * 0.5, y0 + L]], { w2: true, lip: GS[5] });
    furrow(img, [[x0 + 1, y0], [x0 + 1 + L * 0.42, y0 + L * 0.8]], { w2: false, core: DP[1], lip: GS[6], edge: GS[2] });
    blob(img, x0 + 1, y0, 2.4, 1.8, 30 + k, (x, y, d) => img.px(x, y, d < 0.5 ? DP[0] : y < y0 ? GS[2] : GS[6]), 0.25); }
  crumbs(img, 17, 21, 3, 33);
};
// ---- old scratching: a dog's, at the wall beside a kennel door, done over months: sets of three or four strokes (one pass of the paws,
// each set its own slant, length and height, a later one crossing an older), shallow, their cores gone dark with grime and their lit lips worn
// dull; the oldest set barely there
const scratchOld = (img) => {
  const sets = [[4, 1, 3, 0.32, 13, 5], [19, 3, 4, -0.28, 12, 4], [31, 0, 3, 0.4, 14, 5], [23, 9, 3, 0.75, 7, 4]];  // x, top, strokes, slant, length, lip
  for (const [si, [x0, t0, n, a, L0, lp]] of sets.entries()) for (let k = 0; k < n; k++) { const x = x0 + k * 3 + (H(si, k, 46) > 0.6 ? 1 : 0), y = t0 + Math.round(H(si, k, 44) * 2) + (a > 0 ? k : 0), L = L0 - Math.round(H(si, k, 45) * 3) - (k === 0 ? 2 : 0), b = a + (k - n / 2) * 0.06;
    furrow(img, [[x, y], [x - Math.sin(b) * L * 0.55, y + L * 0.6], [x - Math.sin(b) * L * 1.05, y + L]], { w2: false, core: GS[1], lip: GS[lp], edge: GS[2] }); }
};
// ---- gnawing: down a post's face, bite under bite: the weathered skin chewed off to the raw pale wood, the margin a run of scallops of
// their own sizes (the top and right walls of each bite in shadow, the lower left lit), incisor grooves in pairs pulled down the grain,
// fibres lifted and hanging off the lowest bite
const gnawMarks = (img) => {
  // four bites down the east arris (x 15), each a pair of incisor grooves in a crescent bowed in from the edge: 2 px dark (the near
  // wall darkest), a 1 px pale lip on the far wall where the light falls in, the raw pale wood bared between them and the edge
  for (const [cy, h, w] of [[4.5, 5, 3.4], [9.2, 4.6, 4.2], [13.8, 5, 3], [18.6, 4.4, 3.8]]) for (let y = Math.round(cy - h / 2); y < Math.round(cy + h / 2); y++) {
    const t = (y + 0.5 - cy) / (h / 2), xo = Math.round(11 - w * (1 - t * t));
    for (let x = xo + 5; x < 16; x++) img.px(x, y, WD[3]);
    [[-1, WD[4]], [0, WD[1]], [1, WD[2]], [2, WD[4]], [3, WD[1]], [4, WD[2]]].forEach(([dx, c]) => { if (xo + dx < 16) img.px(xo + dx, y, c); }); }
};
// ---- dung: boluses heaped and fallen, straw pressed into them, the wet stain spreading under
const dungHeap = (img) => {
  const yb = img.h - 1;
  for (let x = 1; x < img.w - 1; x++) { img.px(x, yb, DG[0]); if (x > 4 && x < img.w - 6 && H(x >> 2, 3, 61) > 0.3) img.px(x, yb - 1, DG[1]); }
  for (const [cx, cy, r] of [[9, yb - 3, 3.4], [15, yb - 3.5, 3.8], [21, yb - 2.5, 3], [13, yb - 6.5, 3], [19, yb - 6, 2.6], [27, yb - 2, 2.4]])
    for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy) / r; if (d > 1 || y > yb) continue; const l = (dx * 0.6 - dy * 0.8) / r; img.px(x, y, idx(DG, 2 + (l > 0.35 ? 1 : l < -0.3 ? -1 : 0) + (d > 0.85 && l < 0 ? -1 : 0))); }
  for (const [x, y, L, d] of [[7, yb - 4, 4, 1], [16, yb - 8, 5, -1], [22, yb - 5, 4, 1], [12, yb - 2, 3, 1]]) for (let s = 0; s < L; s++) img.px(x + s, y + Math.round(s * d * 0.3), ST[s === 0 ? 2 : 3]);
};
// ---- straw drift against a wall foot: a wedge rising east, its stalks laid along the drift
const strawDrift = (img) => { straw(img, 1, img.w - 2, img.h - 1, 9, { seed: 71, prof: (u) => Math.pow(cl(u * 1.15, 0, 1), 1.3) * (u > 0.9 ? 1 - (u - 0.9) * 4 : 1) + 0.12, proud: 6, spread: 0.8, b: 1 }); };
// ---- paw prints: a lion reared at the wall with muddy forepaws: the first print whole (four toes over the lobed pad, the dried mud lit on
// its upper right), the second slid down the stone so every part of it drags a tail; splashes thrown off as it came down
const PAW = ['...##.##...', '##.##.##.##', '##.......##', '...#####...', '..#######..', '..#######..', '...##.##...'];
function paw(img, x0, y0, slide, seed) {
  for (let j = 0; j < PAW.length; j++) for (let i = 0; i < PAW[j].length; i++) { if (PAW[j][i] !== '#') continue;
    const lit = PAW[j][i + 1] !== '#' && (j === 0 || PAW[j - 1][i] !== '#'), sh = (j === PAW.length - 1 || PAW[j + 1][i] !== '#') || PAW[j][i - 1] !== '#';
    img.px(x0 + i, y0 + j, lit ? DG[4] : sh ? DG[2] : DG[3]);
    if (slide && (j === PAW.length - 1 || PAW[j + 1][i] !== '#')) { const L = Math.round(slide * (0.5 + H(i, seed, 1) * 0.7)); for (let s = 1; s <= L; s++) if (!img.a(x0 + i, y0 + j + s)) img.px(x0 + i, y0 + j + s, s < L * 0.5 ? DG[2] : DG[1]); } } }
const pawPrints = (img) => { paw(img, 3, 2, 0, 81); paw(img, 17, 13, 7, 82);
  for (const [x, y] of [[15, 6], [28, 9], [6, 14], [13, 26]]) { img.px(x, y, DG[3]); img.px(x + 1, y, DG[2]); img.px(x, y + 1, DG[2]); } };
// ---- feathers and down: four feathers (a shaft, the vane lit on one side), one barred; down in soft tufts; droppings in short smears
function feather(img, x0, y0, a, L, R, barred = false, bend = 0.012) {
  // R: [the vane's shaded side, the vane, the vane's lit side, the shaft]; a bare quill, the vane widening to its middle and tapering to a
  // rounded tip, the whole bent a little; the side toward the light lit
  for (let s = 0; s < L; s++) { const t = s / L, aa = a + bend * s, ux = Math.cos(aa), uy = Math.sin(aa), nx = -uy, ny = ux, x = x0 + Math.cos(a) * s - Math.sin(a) * bend * s * s * 0.5, y = y0 + Math.sin(a) * s + Math.cos(a) * bend * s * s * 0.5;
    const w = t < 0.18 ? 0 : t < 0.5 ? 1 + (t - 0.18) / 0.32 * 1.6 : 2.6 * Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.52) ** 2)), up = (nx * 0.6 - ny * 0.8) > 0 ? 1 : -1;
    const split = Math.round(L * 0.62);
    for (let k = 1; k <= Math.round(w); k++) { const bar = barred && Math.floor(s / 2) % 2 === 1;
      if (!(s === split && k > 1)) img.px(Math.round(x + nx * k * up), Math.round(y + ny * k * up), bar ? R[0] : k === Math.round(w) ? R[2] : R[1]);
      if (!(s === split - 3 && k > 0)) img.px(Math.round(x - nx * k * up), Math.round(y - ny * k * up), R[0]); }
    img.px(Math.round(x), Math.round(y), R[3]); } }
const feathers = (img) => {
  const B = Z.bone;
  feather(img, 2, 4, 0.3, 14, [ST[1], ST[2], ST[3], Z.bone[1]], false, 0.02);                  // a hen's, buff, curled
  feather(img, 25, 3, 1.72, 13, [ST[0], ST[1], ST[2], Z.bone[1]], true, -0.012);                 // a hawk's, barred
  feather(img, 5, 20, -0.3, 10, [I[1], I[2], I[3], I[5]], false, 0.02);                       // a pigeon's, slate
  for (const [cx, cy] of [[16, 23], [22, 21]]) blob(img, cx, cy, 1.9, 1.5, cx * 7 + cy, (x, y, d) => img.px(x, y, d < 0.45 ? B[1] : B[0]), 0.4);
  for (const [x, y] of [[26, 25], [10, 26]]) { img.px(x, y, E.limeH[1]); img.px(x + 1, y, E.limeH[2]); img.px(x, y + 1, E.hall[2]); }
};
// ---- tether ring: an iron ring hung through an eye driven into a joint, open (the stone shows through it); a hank of rope still knotted
// on it, frayed where the beast bit through; the stone rubbed smooth in a crescent below where the ring knocks, rust bled from the eye and the
// ring's seat
const tetherRing = (img) => {
  const cx = 9.5, ey = 2, cy = 12.5, r = 6.6;
  for (let a = Math.PI * 0.28; a < Math.PI * 0.74; a += 0.03) for (let rr = r + 1.5; rr < r + 2.6 - Math.abs(a - Math.PI / 2) * 1.2; rr += 0.5) { const x = Math.round(cx + Math.cos(a) * rr - 0.5), y = Math.round(cy + Math.sin(a) * rr - 0.5); img.px(x, y, GS[4]); }
  for (const [x, y, len] of [[9, ey + 4, 4], [10, Math.round(cy + r + 1), 8], [12, Math.round(cy + r), 5]]) for (let j = 0; j < len; j++) img.px(x, y + j, RU[j < 2 ? 2 : j < len * 0.6 ? 1 : 0]);
  ring(img, cx, cy, r, I, 3, 2);
  rc(img, 8, ey, 3, 5, I[2]); vl(img, 10, ey, 5, I[4]); vl(img, 9, ey, 5, I[3]); hl(img, 8, ey, 3, I[4]); img.px(8, ey + 4, I[1]);   // the eye, edge on, over the ring
  hl(img, 7, ey + 5, 5, I[1]);                                                                                                // its shadow on the ring's crown
  const kx = 4, ky = 15; rc(img, kx, ky, 3, 3, ST[3]); img.px(kx + 2, ky, ST[5]); img.px(kx, ky + 2, ST[2]); img.px(kx + 1, ky + 1, ST[4]);   // the knot
  for (const [x, L, d] of [[kx, 7, -1], [kx + 2, 5, 0]]) for (let j = 1; j <= L; j++) img.px(x + (j > L - 2 ? d : 0), ky + 2 + j, ST[j > L - 2 ? 4 : j % 3 === 0 ? 2 : 3]);
};
// ---- limewash peeling: a ragged sheet of wash, flakes lifting at its edges, holes to the stone, a damp tide line along its foot
const limewashPeel = (img) => {
  const W = img.w, Hh = img.h;
  blob(img, W / 2, Hh / 2 - 1, W / 2 - 2, Hh / 2 - 3, 101, (x, y, d) => { const v = y / Hh; let c = v > 0.8 ? WS[1] : d > 0.72 || v > 0.6 ? WS[1] : WS[2]; if (v > 0.74 && v < 0.82) c = E.hall[3]; img.px(x, y, c); }, 0.32);
  // where flakes have fallen: bites out of the sheet's own edge (never holes inside it, which would make a face), each its own size
  for (const [cx, cy, rx, ry, s] of [[3, 13, 5, 4, 1], [37, 3, 6, 3.5, 2], [34, 29, 7, 3.5, 3], [20, 2, 3.5, 2.5, 4]]) blob(img, cx, cy, rx, ry, 110 + s, (x, y, d) => img.px(x, y, 0), 0.35);
  // the flakes' lifted edges: lit on their upper rims, a shadow cast under them onto the stone
  for (let y = 1; y < Hh - 1; y++) for (let x = 1; x < W - 1; x++) { if (img.a(x, y) && !img.a(x, y - 1) && img.get(x, y) === WS[2] && H(x >> 1, y, 120) > 0.3) img.px(x, y, WS[3]);
    if (!img.a(x, y) && img.a(x, y - 1) && img.get(x, y - 1) !== E.hall[3]) { img.px(x, y, GS[2]); if (H(x, y, 121) > 0.5) img.px(x, y + 1, GS[3]); } }
  // one crack running in from the west bite, branching once
  for (const [x, y] of [[8, 14], [9, 14], [10, 15], [11, 15], [12, 16], [13, 17], [14, 17], [15, 18], [12, 15], [13, 14], [14, 13]]) if (img.a(x, y)) img.px(x, y, WS[1]);
};

export const ITEMS = [
  ex('ex_claw_rake', 'A big cat reared at the wall: four long claw furrows raked down the gritstone, pale in their lit walls, chips spalled at their heads, grit at their tails', 'wall', 30, 44, clawRake, { ol: false }),
  ex('ex_claw_gouge', 'A bear\'s swipe: three short deep gouges slanting down the stone, burst out in craters at their heads', 'wall', 26, 24, clawGouge, { ol: false }),
  ex('ex_scratch_old', 'A dog\'s old scratching at the wall beside a kennel door: sets of shallow strokes, each its own slant, crossing, grimed dark, their lips worn dull', 'wall', 44, 18, scratchOld, { ol: false }),
  ex('ex_gnaw_marks', 'Gnawing at a post\'s arris: four crescent bites down the edge, each with a pair of incisor grooves along its curve in the raw pale wood', 'wall', 16, 26, gnawMarks, { ol: false }),
  ex('ex_dung_heap', 'A dropped heap of dung boluses with straw pressed into them, the wet stain spreading under them', 'floor', 36, 9, dungHeap, { ol: false }),
  ex('ex_straw_drift', 'Straw blown into a wedge against a wall foot, deepest at its east end', 'floor', 58, 11, strawDrift, { ol: false }),
  ex('ex_paw_prints', 'Mud from a lion\'s forepaws where it reared at the wall: one print whole, toes over the lobed pad, the other slid down the stone in tails', 'wall', 32, 30, pawPrints, { ol: false }),
  ex('ex_feathers', 'Feathers and down caught on the rough stone under an aviary perch: three feathers of different birds (a hen\'s curled, a hawk\'s barred, a pigeon\'s), tufts of down', 'wall', 30, 28, feathers, { ol: false }),
  ex('ex_tether_ring', 'An iron tether ring hung through an eye in a joint, a bitten hank of rope still knotted on it, the stone rubbed pale below where it knocks, rust bled down', 'wall', 20, 30, tetherRing, { ol: false }),
  ex('ex_limewash_peel', 'A kennel\'s limewash peeling off the gritstone in a ragged sheet, flakes lifting, holes to the stone, a damp tide line along its foot', 'wall', 46, 34, limewashPeel, { ol: false }),
];
