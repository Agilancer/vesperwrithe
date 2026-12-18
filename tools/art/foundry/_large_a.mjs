// The Foundry LARGE ROSTER (9 showpieces; the LARGE builder's). Sizes are the canvas, w x h px; Straker is 64 tall, 1 m is about 37 px.
// Each is a working thing built as the real one is built, lit from the upper right in hard bands, with contact shadows, wear where use
// puts it and one story detail. Heat only where metal is molten or a fire burns, and every such flame is flagged.
// _large_a:
//   lg_cracked_bell     floor 128x108  an old great bell (92 wide at the lip, 80 crown to lip) set down on two oak cribs of crossed baulks
//                       and wedges: canons (one broken off), shoulder, inscription band, waist, sound bow; verdigris in streaks from the shoulder, pooled under the wires and in the crack;
//                       the crack up from a chipped lip through the sound bow. Story: a sledge leant on it and a chisel on the crib: it is
//                       going to the scrap heap to be broken up and recast.
//   lg_test_bell_frame  floor 152x130  a new bell hung for its ringing trial in a LOW A-trestle (raking oak legs on a sill, iron bearings
//                       on the apex), the headstock end-on with the canons strapped up, the bell wheel behind with its rope in the groove
//                       down to a ground pulley and coiled on the floor. Story: one spoke of the wheel new and pale.
//   lg_tuning_lathe     floor 188x112  a new bell MOUTH UP on a TREADLE lathe: cast-iron box bed, turntable and belt drum, a leather belt
//                       to an iron flywheel (A-standard, crank, pitman, a treadle worn bright), a cast gooseneck screwed down on the crown,
//                       the slide and cutter at the sound bow. Story: swarf on the table, an oil can on the bed. (fob_lathe_house is the
//                       hand wheel and bevel gears with a bell mouth up.)
//   lg_crucible_furnace floor 178x150  a firebrick crucible furnace bound by iron buckstays and tie-rods, its stack behind, the cover slid
//                       aside on the top and the crucible's melt glowing in the hole (flames); the great bellows on a trestle worked by a
//                       rocking lever on a post, a stone on its top board. Story: a spill of bronze frozen down the brick face under the hole.
// _large_b:
//   lg_crucible_ladle   ceil  112x150  a crane ladle: a chain from the trolley, the hook, the bail on trunnions, a riveted, lined bowl with its
//                       lip; the tilting gear (worm wheel and worm, a handwheel) and the steadying shank with its crutch; the melt in it (flames)
//   lg_strickle_core    floor 132x146  a loam core on its iron plate being swept: the spindle stepped in the floor and held at the top by an
//                       arm from an oak post; the strickle board cut to the bell's inside; the drying fire in the core's foot (flames).
//   lg_clapper_rack     floor 128x100  an oak rack of clappers of several sizes (crown staple, shank, ball worn bright where it struck,
//                       flight); one pin holds only its leather baldric: its clapper has gone to the new bell.
// _large_c:
//   lg_moulding_bench   floor 132x82   a moulder's oak bench: the drag rammed round a handbell pattern, the cope lifted and leant, rammers,
//                       a riddle, trowels, the sand bin under it.
//   lg_pouring_basin    floor 176x76   the top of a bell mould in the pit: the pit kerb, the rammed sand, the cope's crown with its pouring
//                       basin full and glowing, the risers, the cast-iron weights laid on to hold the cope down.
import { mk, lg, bell, oak, endGrain, strap, rivet, nut, box, bx, cy, shape, hl, vl, rc, on, contact, crack, bar, line, hook, bigChain, rope, sh1, shade, step,
  bricks, glaze, sootFan, wheel, gear, swarf, segArch, metalTone, vn, H, cl, idx, BZ, VG, I, WD, FB, GZ, FL, DP, SD, LM, CH, E, Z, HP, OL } from './_large_kit.mjs';

// ---------------------------------------------------------------- an oak crib: a long baulk on the floor with a cross baulk end-on on it
function crib(img, x, yb, w, o = {}) { const lo = 9, hi = o.hi ?? 11, seed = o.seed ?? 3, ew = o.ew ?? 12;
  oak(img, x, yb - lo + 1, w, lo, { b: 2, seed, knots: 1 }); contact(img, x, x + w - 1, yb + 1, { run: 3 });
  const ex = x + Math.round(w * (o.at ?? 0.32)); endGrain(img, ex, yb - lo - hi + 1, ew, hi, { b: 3 });
  contact(img, ex, ex + ew - 1, yb - lo + 1, { run: 2, over: true });
  return { top: yb - lo - hi + 1, ex, ew }; }
// an oak wedge driven under a lip: a thin tapered slip, its butt lit, hammer-bruised
function wedge(img, x, y, w, dir = 1) { for (let i = 0; i < w; i++) { const t = Math.round((i / w) * 3); for (let j = 0; j <= t; j++) img.px(dir > 0 ? x + i : x - i, y - j, idx(WD, j === t ? 4 : 3)); } }
// a sledge: an ash helve from (x0, y0) to (x1, y1) and the iron head at (x0, y0) square across it
function sledge(img, hx, hy, tx, ty) { bar(img, hx, hy - 3, tx, ty, 2, WD, 3); img.px(tx, ty, WD[4]); img.px(tx + 1, ty, WD[4]);
  box(img, hx - 5, hy - 7, 11, 7, I, 3, { hi: 2 }); hl(img, hx - 5, hy - 1, 11, I[1]); img.px(hx + 5, hy - 7, I[5]); img.px(hx - 5, hy - 7, I[2]); hl(img, hx - 4, hy - 5, 2, I[4]); }

// ---------------------------------------------------------------- lg_cracked_bell
const crackedBell = () => mk(128, 110, (img) => {
  const yb = 107, cx = 63;
  // the cribs first (the bell stands on them): crossed oak baulks, wedges under the lip
  const c1 = crib(img, 8, yb, 36, { seed: 3, at: 0.36 }), c2 = crib(img, 82, yb, 34, { seed: 7, at: 0.22 });
  const lipY = Math.min(c1.top, c2.top) - 1, h = 80, w = 94, top = lipY - h + 1;
  const B = bell(img, cx, top, w, h, { b: 3, max: 4, broken: 2, mouth: false });
  // verdigris where the tower's rain ran: a crust on the crown's top; streaks from the shoulder, each down a line of the bell's own curve
  // (its own width and length, thinning at its end); a pool along the underside of each pair of wires where the water stood, and fresh
  // streaks from those; bronze between them. Lit side greener-pale, shadow side dark
  const vg = (X, Y, u, d = 0) => { if (img.a(X, Y)) img.px(X, Y, VG[cl(1 + (u > 0.25 && u < 0.85 ? 1 : 0) - (u < -0.55 ? 1 : 0) + d, 0, 3)]); };
  const at = (u, v) => [Math.round(cx + u * B.hwAt(v)), top + Math.round(v * (h - 1))];
  for (let X = Math.round(cx - B.hwAt(0)); X < cx + B.hwAt(0); X++) for (let j = 0; j < 3; j++) if (vn(X * 0.35, j * 0.5, 51) > 0.42 - j * 0.08) vg(X, top + j, (X - cx) / B.hwAt(0), j === 0 ? 1 : 0);
  const streak = (u, v0, len, w) => { for (let v = v0; v < v0 + len; v += 0.5 / h) { const [X, Y] = at(u, v), f = (v - v0) / len, ww = f > 0.7 ? 1 : w; for (let i = 0; i < ww; i++) vg(X + i, Y, u, f < 0.12 ? 1 : f > 0.8 ? -1 : 0); } };
  for (const [u, L, w] of [[-0.84, 0.34, 2], [-0.6, 0.18, 1], [-0.37, 0.52, 3], [-0.14, 0.27, 2], [0.06, 0.6, 2], [0.24, 0.15, 1], [0.41, 0.44, 3], [0.6, 0.22, 2], [0.78, 0.5, 2]]) streak(u, 0.07, L, w);
  for (const [vw, list] of [[0.175, [[-0.72, 0.2, 2], [-0.25, 0.32, 2], [0.15, 0.1, 1], [0.52, 0.26, 2]]], [0.355, [[-0.5, 0.3, 2], [-0.04, 0.18, 2], [0.33, 0.4, 2], [0.68, 0.12, 1]]], [0.885, [[-0.46, 0.05, 2], [0.12, 0.07, 1], [0.5, 0.06, 2]]]]) {
    const Y = top + Math.round(vw * (h - 1)), r = B.hwAt(vw); for (let X = Math.round(cx - r) + 1; X < cx + r - 1; X++) { const u = (X - cx) / r, q = vn(X * 0.28, vw * 9, 52); if (q > 0.3) vg(X, Y, u, 0); if (q > 0.58) vg(X, Y + 1, u, -1); }
    for (const [u, L, w] of list) streak(u, vw + 0.01, L, w); }
  wedge(img, c1.ex + c1.ew, lipY + 1, 6, 1); wedge(img, c2.ex - 1, lipY + 1, 6, -1);
  // the dark of the mouth under the lip between the blocks
  for (let X = Math.round(cx - B.hwAt(1)) + 1; X < Math.round(cx + B.hwAt(1)) - 1; X++) if (!img.a(X, lipY + 1)) img.px(X, lipY + 1, DP[0]);
  // the crack: up from the lip right of centre through the sound bow into the waist, a chip out of the lip at its foot
  const kx = cx + 24; img.px(kx, lipY, 0); img.px(kx + 1, lipY, 0); img.px(kx + 2, lipY, 0); img.px(kx + 1, lipY - 1, 0); sh1(img, kx, lipY - 1, -2); sh1(img, kx + 2, lipY - 1, -1);
  crack(img, kx, lipY - 2, 42, -0.25, -1, { seed: 11, wide: 0.4, branch: 0.5 });
  // verdigris pooled along the crack's lips, where the wet has stood in it since it opened
  for (let Y = lipY - 46; Y < lipY - 1; Y++) for (let X = kx - 16; X < kx + 8; X++) if (img.get(X, Y) === OL && img.a(X - 1, Y) && img.get(X - 1, Y) !== OL && H(X, Y >> 1, 53) > 0.25) { img.px(X - 1, Y, VG[1]); if (H(X, Y, 54) > 0.6 && img.get(X - 2, Y) !== OL) img.px(X - 2, Y, VG[0]); }
  // the hammer's bruises on the sound bow where they tried its note: two bright dents in the patina
  for (const [x, y] of [[cx - 33, lipY - 9], [cx - 29, lipY - 6]]) { on(img, x, y, BZ[2]); on(img, x + 1, y, BZ[4]); on(img, x + 1, y + 1, BZ[3]); on(img, x, y + 1, BZ[1]); }
  // the story: a sledge leant on the bell's right flank, its head on the floor by the crib; a cold chisel left on the left crib
  sledge(img, 119, yb, 110, yb - 34); contact(img, 114, 124, yb + 1, { run: 2 });
  bar(img, 12, c1.top + 7, 24, c1.top + 7, 2, I, 3); rc(img, 10, c1.top + 6, 3, 3, I[4]); img.px(12, c1.top + 6, I[5]); img.px(25, c1.top + 7, I[2]);
}, {});

// ---------------------------------------------------------------- lg_test_bell_frame
// A new bell hung for its ringing trial in a LOW A-trestle (not the great test frame's posts and beam): its headstock (seen end-on, the
// canons strapped up to it) turns on gudgeons in iron bearings on the apex of two A-frames of raking oak legs on floor sills; the bell
// wheel on the headstock's end stands behind it, its rope running in the wheel's groove, off at the right, down to a ground pulley on the
// sill and along the floor to its coil. Story: one spoke of the wheel is new, pale oak among the old.
const testFrame = () => mk(152, 130, (img) => {
  const yb = 127, cx = 72, ay = yb - 90, wr = 34;
  // the wheel behind everything: an oak rim of felloes with its groove, spokes into a hub on the headstock's end; one spoke new and pale
  wheel(img, cx, ay, wr, { R: WD, b: 3, rw: 4, spokes: 8, sw: 2, a0: 0.2, hub: 5 });
  for (let a = 0; a < Math.PI * 2; a += 0.02) { const X = Math.round(cx + Math.cos(a) * (wr - 2)), Y = Math.round(ay + Math.sin(a) * (wr - 2)); if (img.a(X, Y)) img.px(X, Y, WD[1]); }
  { const a = 0.2 + (5 * Math.PI * 2) / 8; bar(img, cx + Math.cos(a) * 5, ay + Math.sin(a) * 5, cx + Math.cos(a) * (wr - 4), ay + Math.sin(a) * (wr - 4), 2, WD, 4); }
  // the rope in the groove round the wheel's lower right quarter, leaving it at the right and running down to the ground pulley
  const RP = Z.ragB; for (let a = -0.05; a < 1.75; a += 0.015) { const X = Math.round(cx + Math.cos(a) * (wr + 0.5)), Y = Math.round(ay + Math.sin(a) * (wr + 0.5)); img.px(X, Y, RP[(Math.round(a * 60) % 3) ? 2 : 1]); img.px(X + (Math.cos(a) > 0 ? 1 : 0), Y + (Math.sin(a) > 0.7 ? 1 : 0), RP[3]); }
  const rx = cx + wr; for (let y = ay; y < yb - 9; y++) { img.px(rx, y, RP[y % 3 ? 2 : 1]); img.px(rx + 1, y, RP[y % 3 ? 3 : 2]); }
  // the bell: mouth down, the headstock end-on over its crown, iron canon straps bolted up its sides
  const bw = 62, bh = 52, by = ay + 7, B = bell(img, cx, by, bw, bh, { b: 2, max: 5, canonScale: 1.1, prof: [[0, 0.5], [0.04, 0.58], [0.1, 0.61], [0.45, 0.65], [0.72, 0.74], [0.88, 0.88], [0.96, 0.98], [1, 1]] });
  // still in its casting skin (heard before it is chased): the burnt loam of the cope clings round the sound bow up to a ragged line,
  // thinning to flakes above it; the bronze is clean on the waist and shoulder where it has been brushed
  for (let y = by; y <= by + bh; y++) for (let x = cx - bw / 2; x <= cx + bw / 2; x++) { const c = img.get(x, y), k = BZ.indexOf(c); if (k < 1 || k > 4) continue; const v = (y - by) / bh, edge = 0.7 + (vn(x * 0.35, 3, 23) - 0.5) * 0.12;
    if (v > edge || (v > edge - 0.08 && H(x, y, 29) > 0.8)) img.px(x, y, SD[Math.min(5, k + 1)]); }
  endGrain(img, cx - 9, ay - 6, 18, 13, { b: 3 }); for (const sx of [cx - 10, cx + 8]) { box(img, sx, ay - 4, 3, by - ay + 6, I, 2, { hi: 1 }); nut(img, sx, ay - 2); rivet(img, sx, by - 1, I, 2); }
  // the sills on the floor and the two raking legs of the front A, landing in iron shoes; the bearing on the apex round the gudgeon
  oak(img, cx - 62, yb - 7, 124, 8, { b: 2, seed: 61, knots: 2, vert: false }); contact(img, cx - 62, cx + 62, yb + 1, { run: 4 });
  for (const f of [-1, 1]) { const fx = cx + f * 52; bar(img, cx + f * 4, ay + 3, fx, yb - 8, 6, WD, 3);
    box(img, fx - 5, yb - 13, 10, 6, I, 2, { hi: 2 }); nut(img, fx - 2, yb - 11); }
  box(img, cx - 7, ay - 2, 15, 8, I, 2, { hi: 2 }); box(img, cx - 5, ay - 5, 11, 3, I, 3, { hi: 1 }); nut(img, cx - 6, ay - 4); nut(img, cx + 4, ay - 4); rc(img, cx - 1, ay + 1, 3, 3, I[4]); img.px(cx + 1, ay + 1, I[5]); img.px(cx - 1, ay + 3, I[1]);
  // the ground pulley on the sill (a small sheave in an iron fork) and the rope's tail along the floor into its coil beyond the leg
  for (let y = yb - 12; y <= yb - 8; y++) for (let x = rx - 3; x <= rx + 3; x++) { const d = Math.hypot(x + 0.5 - rx - 0.5, y + 0.5 - (yb - 10)); if (d < 3.2) img.px(x, y, I[d < 1.2 ? 1 : x > rx ? 4 : 3]); }
  box(img, rx - 4, yb - 9, 2, 3, I, 2); box(img, rx + 3, yb - 9, 2, 3, I, 2);
  for (let x = rx + 2; x < rx + 20; x++) { const y = yb - 8 + (x > rx + 6 ? 0 : 0); img.px(x, y, RP[x % 3 ? 2 : 1]); img.px(x, y - 1, RP[x % 3 ? 3 : 2]); }
  for (const [k, r] of [[0, 9], [1, 6.5]]) for (let y = yb - 9 - 6; y <= yb; y++) for (let x = rx + 14; x <= rx + 36; x++) { const ex = (x + 0.5 - (rx + 25)) / r, ey = (y + 0.5 - (yb - 4 - k)) / (r * 0.42), d = Math.hypot(ex, ey); if (d > 1 || d < 0.62) continue; img.px(x, y, RP[cl(2 + (ex > 0.3 ? 1 : ex < -0.5 ? -1 : 0) - ((x + y + k) % 3 === 0 ? 1 : 0) - (ey > 0.4 ? 1 : 0), 0, 3)]); }
  contact(img, rx + 14, rx + 36, yb + 1, { run: 2 });
}, {});

// ---------------------------------------------------------------- lg_tuning_lathe
// A new bell on the tuning lathe, MOUTH UP on a turntable over a cast-iron box bed (cored windows, a flanged foot bolted down, a wedge
// under one end where the floor has sunk). The lathe is driven by TREADLE: an iron flywheel on an A-standard, its crank and oak pitman to
// a treadle board worn bright where the foot works it, and a leather belt from the flywheel to the drum under the turntable. A cast
// gooseneck rises from the bed's far end over the bell; a saddle on its arm lets the tool bar down into the mouth (feed screw and
// handwheel on top), its cutter turning the inside of the sound bow; the lip shows the turned band. Story: swarf curls on the table, and the oil can.
const tuningLathe = () => mk(188, 112, (img) => {
  const yb = 109, cx = 118, bedL = 78, bedR = 168, bedT = yb - 24, tabT = yb - 36, fx = 36, fy = yb - 38, fr = 23;
  // the belt (behind the bed): two runs from the flywheel to the drum under the turntable
  const BT = [E.wood[1], E.wood[2], E.wood[3]];
  for (const [x0, y0, x1, y1] of [[fx + 4, fy - fr + 1, cx - 15, tabT + 5], [fx + 8, fy + fr - 3, cx - 15, tabT + 11]]) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let k = 0; k <= n; k++) { const X = Math.round(x0 + (x1 - x0) * k / n), Y = Math.round(y0 + (y1 - y0) * k / n); img.px(X, Y, BT[2]); img.px(X, Y + 1, BT[0]); } }
  // the A-standard and the flywheel on it: a heavy rim, six curved-ish spokes, the crank on the axle end and its grip
  for (const f of [-1, 1]) bar(img, fx, fy, fx + f * 20, yb - 2, 4, I, 2); box(img, fx - 26, yb - 3, 52, 4, I, 2, { hi: 1 }); nut(img, fx - 22, yb - 3); nut(img, fx + 19, yb - 3);
  wheel(img, fx, fy, fr, { R: I, b: 2, rw: 4, spokes: 6, sw: 2, a0: 0.5, hub: 4 });
  const ca = 1.9, px1 = Math.round(fx + Math.cos(ca) * 9), py1 = Math.round(fy + Math.sin(ca) * 9); bar(img, fx, fy, px1, py1, 3, I, 3); rc(img, px1 - 1, py1 - 1, 3, 3, I[4]);
  // the treadle: an oak board pivoted on a floor pin at the left, its free end under the flywheel, the pitman up to the crank pin
  bar(img, 4, yb - 3, fx + 12, yb - 9, 4, WD, 3); box(img, 2, yb - 5, 5, 6, I, 2, { hi: 1 }); for (let x = fx - 6; x < fx + 6; x++) on(img, x, yb - 9 - Math.round((x - 4) * 0.0) + 0, WD[5]);
  for (let x = fx - 5; x < fx + 5; x++) { const y = Math.round(yb - 3 - ((x - 4) * 6) / (fx + 8)) - 3; on(img, x, y, WD[5]); }
  bar(img, px1, py1, fx + 4, yb - 9, 3, WD, 3); rivet(img, fx + 3, yb - 10, I, 3);
  // the box bed: a cast-iron box with a lit flange top, two arched cored windows dark inside, a flanged foot bolted to the floor
  box(img, bedL, bedT, bedR - bedL, yb - bedT - 2, I, 2, { hi: 2 }); box(img, bedL - 3, yb - 3, bedR - bedL + 6, 4, I, 2, { hi: 1 }); for (const x of [bedL - 2, bedR - 1]) nut(img, x, yb - 3);
  for (const [wx, ww] of [[bedL + 7, 26], [bedL + 46, 30]]) { for (let y = bedT + 5; y < yb - 6; y++) for (let x = wx; x < wx + ww; x++) { const ar = Math.hypot((x + 0.5 - wx - ww / 2) / (ww / 2), (y + 0.5 - bedT - 10) / 6); if (y < bedT + 10 && ar > 1) continue; img.px(x, y, x === wx + ww - 1 || y === yb - 7 ? I[3] : DP[0]); } }
  wedge(img, bedL - 3, yb, 8, 1);
  // the spindle housing, the belt drum and the turntable over it
  box(img, cx - 7, bedT - 6, 14, 6, I, 2, { hi: 1 });
  for (let y = tabT + 4; y < bedT - 5; y++) for (let x = cx - 16; x < cx + 16; x++) { const u = (x + 0.5 - (cx - 16)) / 32; img.px(x, y, idx(I, 2 + metalTone(u) + (y === tabT + 4 ? 1 : 0))); }
  box(img, cx - 34, tabT, 68, 4, I, 3, { hi: 2 });
  // the bell MOUTH UP on the table, its crown gripped by two dogs on the turntable; the lip turned bright where the cutter has been
  const bw = 58, bh = 48, by = tabT - bh, B = bell(img, cx, by, bw, bh, { b: 3, max: 4, cut: 3, inv: true });
  for (let y = tabT - 4; y < tabT; y++) for (let x = cx - 32; x < cx + 32; x++) if (img.get(x, y) === BZ[5]) img.px(x, y, BZ[4]);
  { const cr = Math.round(B.hwAt(0)); for (const s2 of [-1, 1]) box(img, s2 < 0 ? cx - cr - 5 : cx + cr + 1, tabT - 7, 4, 7, I, 3, { hi: 1 }); }
  // the open mouth seen a hair from above: the far lip, the dark inside, the near lip (the bell's own top row)
  { const r = Math.round(B.hwAt(1)); for (let x = cx - r + 4; x < cx + r - 4; x++) img.px(x, by - 2, BZ[x > cx + r * 0.3 ? 4 : 3]); for (let x = cx - r + 2; x < cx + r - 2; x++) img.px(x, by - 1, x < cx - r + 4 || x >= cx + r - 4 ? BZ[x > cx ? 4 : 2] : DP[0]); }
  // the gooseneck: an upright from the bed's far end and its arm out over the mouth; on the arm the saddle, its feed screw and handwheel, and the
  // tool bar let down through it INTO the mouth, the cutter at its foot turning the inside of the sound bow (a curl of swarf coming up over the lip)
  box(img, bedR - 14, 10, 11, bedT - 10, I, 2, { hi: 2 }); box(img, cx - 4, 8, bedR - cx - 6, 7, I, 2, { hi: 2 }); for (let k = 0; k < 6; k++) hl(img, bedR - 14 - k, 15 + k, k + 1, I[2]);
  const tx = cx + Math.round(B.hwAt(1)) - 6; box(img, tx - 4, 6, 10, 11, I, 3, { hi: 1 });
  for (let y = 17; y < by + 2; y++) { if (y >= by - 1 && y <= by) { img.px(tx, y, I[2]); img.px(tx + 1, y, I[3]); continue; } img.px(tx, y, I[2]); img.px(tx + 1, y, I[4]); }
  img.px(tx + 2, by - 1, I[5]); img.px(tx + 3, by - 1, I[4]);
  for (let y = 2; y < 6; y++) { img.px(tx, y, I[(y & 1) ? 4 : 2]); img.px(tx + 1, y, I[3]); } for (let x = tx - 6; x <= tx + 7; x++) { img.px(x, 1, I[x > tx ? 4 : 3]); img.px(x, 2, I[1]); } img.px(tx + 7, 0, I[4]); img.px(tx + 7, -1 + 1, I[4]);
  for (const [x, y, c] of [[tx + 3, by - 3, BZ[5]], [tx + 4, by - 4, BZ[4]], [tx + 3, by - 5, BZ[5]], [tx + 2, by - 5, BZ[4]], [tx + 2, by - 4, BZ[3]]]) img.px(x, y, c);
  // swarf on the table and spilt to the bed top
  swarf(img, cx - 33, tabT, 16, { seed: 4 }); swarf(img, cx + 20, tabT, 12, { seed: 7 }); swarf(img, bedL + 4, bedT, 10, { seed: 9 });
  // the oil can on the bed: a squat can, its long spout, a lit shoulder
  const ox = bedL + 20; for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) { if (j < 2 && Math.abs(i) > 1 + j) continue; img.px(ox + i, bedT - 7 + j, I[i > 1 ? 4 : i < -1 ? 1 : j < 2 ? 4 : 3]); }
  bar(img, ox + 1, bedT - 7, ox + 8, bedT - 12, 1, I, 3); contact(img, ox - 3, ox + 4, bedT, { run: 1, over: true });
  contact(img, bedL - 3, bedR + 3, yb + 1, { run: 4 }); contact(img, fx - 26, fx + 26, yb + 1, { run: 3 });
}, {});

// ---------------------------------------------------------------- lg_crucible_furnace
// the great bellows: two boards hinged at the nozzle with leather between them; the leather's back swells out past the boards in a round,
// its pleats fan from the hinge (a lit crest over a dark fold), the leather tacked to the boards' edges
function bellows(img, x0, x1, yBot, open) { const n = x1 - x0, L = E.bark, LH = [E.bark[1], E.bark[2], Z.boot[1], Z.boot[2], Z.boot[3]];
  const topAt = (i) => yBot - 4 - Math.round(open * (1 - i / n) + 2);
  // the leather between the boards: four pleats fanning from the hinge, each a lit crest over a dark fold; at the open back the pleats
  // stand out past the boards as a zigzag
  for (let i = -4; i <= n; i++) { const ii = Math.max(0, i), yT = topAt(ii) + 3, yB = yBot - 3, hgt = yB - yT;
    for (let y = yT - (i < 0 ? 0 : 0); y < yB; y++) { const f = (y - yT) / Math.max(1, hgt), p = (f * 4) % 1, out = i < 0 ? -i : 0;
      if (out && Math.abs(p - 0.5) * 2 > 1 - out / 4.5) continue;
      let t = 2 + (p < 0.2 ? -1 : p < 0.45 ? 1 : p < 0.6 ? 2 : p > 0.85 ? -1 : 0); if (i > n - 4) t -= 1; img.px(x0 + i, y, LH[cl(t, 0, 4)]); } }
  for (let i = 0; i <= n; i++) { const X = x0 + i, yT = topAt(i);
    for (let j = 0; j < 4; j++) img.px(X, yBot - 3 + j, idx(WD, 3 + (j === 0 ? 1 : j === 3 ? -1 : 0) + (i === n ? 1 : 0)));
    for (let j = 0; j < 3; j++) img.px(X, yT + j, idx(WD, 3 + (j === 0 ? 2 : j === 2 ? -1 : 0)));
    if (i % 6 === 3 && i < n - 2) { img.px(X, yT + 3, I[3]); img.px(X, yBot - 4, I[2]); } }
  return topAt; }
const crucibleFurnace = () => mk(178, 150, (img) => {
  const yb = 147, fx0 = 72, fx1 = 138, ft = 101;
  // the stack behind: firebrick, bound with iron bands, a soot-blackened mouth, glazed where the flue gas came through the joints
  bricks(img, 114, 6, 22, ft - 6, { seed: 21, b: 2.4 }); for (const y of [18, 44, 72]) strap(img, 113, y, 24, 3, { b: 2 });
  shade(img, 114, 6, 22, 9, -1); shade(img, 114, 6, 22, 4, -1); hl(img, 113, 6, 24, FB[4]);
  // the furnace body: firebrick courses, the coping of headers lit, an iron plate edge
  bricks(img, fx0, ft, fx1 - fx0, yb - ft + 1, { seed: 9, b: 2.6 }); box(img, fx0 - 1, ft - 2, fx1 - fx0 + 2, 3, I, 2, { hi: 2 });
  contact(img, fx0, fx1, yb + 1, { run: 5 });
  // the ash-pit door at the foot: a segmental firebrick arch over a dark opening, an iron sill
  const inside = segArch(img, 105, 133, 9, 4, 4, { seed: 5 }); for (let y = 124; y <= yb; y++) for (let x = 96; x <= 114; x++) if ((y > 133 && x > 96 && x < 114) || inside(x, y)) img.px(x, y, y > yb - 3 ? E.deep[1] : E.deep[0]);
  for (let x = 98; x < 113; x += 3) img.px(x, 141, I[1]); box(img, 95, yb - 1, 21, 2, I, 2, { hi: 1 });
  // the crucible hole on top: the cover slid aside on the coping (a firebrick tile in an iron frame with a ring), the crucible's rim and
  // the melt in it (the only heat here: flames)
  rc(img, 84, ft - 2, 20, 3, E.deep[0]); box(img, 86, ft - 4, 16, 4, Z.boot, 2, { hi: 1 }); hl(img, 88, ft - 3, 12, FL[2]); hl(img, 90, ft - 3, 7, FL[3]); img.px(94, ft - 3, FL[4]);
  box(img, 104, ft - 7, 26, 5, FB, 3); strap(img, 103, ft - 8, 28, 2, { b: 2 }); vl(img, 103, ft - 8, 6, I[2]); vl(img, 130, ft - 8, 6, I[3]); img.px(116, ft - 10, I[3]); img.px(117, ft - 10, I[4]); img.px(115, ft - 9, I[2]); img.px(118, ft - 9, I[4]);
  // heat glaze run down the face from the coping either side of the hole; soot on the stack's foot over it
  glaze(img, 76, ft + 1, 10, 16, { seed: 3, n: 2 }); glaze(img, 100, ft + 1, 12, 12, { seed: 8, n: 3 });
  // the story: bronze spilt over the hole's lip and frozen down the brick face, a dull run ending in a fat drop
  // (a tongue that spreads as it cooled: widest at its foot, ridged across where each pour ran over the last)
  for (let j = 0; j < 14; j++) { const hw = 1.1 + Math.max(0, Math.sin(j * 0.85 + 0.6)) * 1.1 + (j > 10 ? 0.7 : 0), cx2 = 90 + j * 0.28 + (j > 10 ? 0.4 : 0); if (j === 10) continue;
    for (let x = Math.round(cx2 - hw); x <= Math.round(cx2 + hw); x++) { const u = (x + 0.5 - (cx2 - hw)) / (2 * hw + 1); img.px(x, ft + 1 + j, BZ[cl(2 + (u > 0.6 ? 1 : 0) + (u > 0.6 && j % 5 === 1 ? 1 : 0) - (j === 13 ? 1 : 0) - (u < 0.2 ? 1 : 0), 1, 4)]); } }
  // buckstays: iron posts at the corners tied over the top by rods with nuts beyond, and a waist band
  for (const x of [fx0 - 4, fx1 + 1]) { box(img, x, ft - 6, 3, yb - ft + 7, I, 2, { hi: 2 }); nut(img, x, ft - 9); }
  hl(img, fx0 - 2, ft - 6, fx1 - fx0 + 4, I[3]); strap(img, fx0 - 1, 121, fx1 - fx0 + 2, 3, { b: 2, pitch: 11, first: 4 });
  // the tuyere: an iron nozzle seat in the left wall
  box(img, fx0 - 2, 112, 5, 7, I, 2);
  // the great bellows on its oak trestle, a stone on the top board; the rocking lever on its post, its long arm chained to the board
  const post = 30; oak(img, post, 58, 5, yb - 57, { b: 2, seed: 61, vert: true }); contact(img, post, post + 4, yb + 1, { run: 2 });
  for (const lx of [12, 54]) oak(img, lx, 124, 4, yb - 123, { b: 3, seed: lx, vert: true, top: false }); oak(img, 8, 120, 54, 5, { b: 3, seed: 62 });
  bar(img, 14, 140, 54, 140, 2, WD, 2); contact(img, 11, 58, yb + 1, { run: 3 });
  const tb = bellows(img, 10, 58, 119, 16);
  box(img, 58, 110, 6, 8, WD, 3); bar(img, 62, 114, fx0 - 1, 115, 3, I, 3);
  // the stone weight: a rough lump with a lit top, flat underside
  for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const X = 22 + i, yy = tb(12) - 7 + j; if ((j === 0 && (i < 2 || i > 9)) || (j === 1 && i === 0)) continue; img.px(X, yy, idx(E.stone, 3 + (j === 0 ? 2 : j === 1 ? 1 : 0) + (i === 11 ? 1 : 0) - (i === 0 || j === 6 ? 1 : 0) - (H(i >> 1, j >> 1, 7) > 0.8 ? 1 : 0))); }
  const pvx = post + 2, pvy = 60; bar(img, 6, 66, 52, 56, 3, WD, 3); rc(img, pvx - 1, pvy - 1, 3, 3, I[4]); img.px(pvx + 1, pvy - 1, I[5]);
  for (let y = 66; y < tb(4) - 1; y += 2) { img.px(9, y, I[y % 4 ? 2 : 4]); } box(img, 8, tb(2) - 2, 4, 2, I, 3);
  rope(img, 51, 58, 51, 96, { sag: 0 }); box(img, 50, 96, 3, 6, WD, 4);
  return [[94, ft - 4], [91, ft - 4]];
}, {});

export const ITEMS = [
  lg('lg_cracked_bell', 'A cracked old great bell set down on two oak cribs of crossed baulks with wedges under the lip: canons (one broken off), inscription band, waist and sound bow in bronze, verdigris run in streaks from the shoulder and pooled under each pair of wires and in the crack, bronze between; the crack climbs from a chipped lip through the sound bow; a sledge leant on it and a chisel on the crib (it goes to be broken up and recast)', 'floor', crackedBell),
  lg('lg_tuning_lathe', 'A new bell mouth up on a treadle tuning lathe: a cast-iron box bed with cored windows (a wedge under one end), the turntable and the belt drum under it, a leather belt up to an iron flywheel on an A-standard turned by crank, pitman and a treadle worn bright; a cast gooseneck over the mouth, its saddle letting the tool bar down inside to cut the sound bow (feed screw and handwheel), swarf, an oil can', 'floor', tuningLathe),
  lg('lg_crucible_furnace', 'A firebrick crucible furnace bound by iron buckstays and tie-rods, its stack behind; the cover slid aside on the coping and the melt glowing in the crucible (flames); glaze runs and soot; a spill of bronze frozen down the face; the great bellows on an oak trestle with a stone on its top board, worked by a rocking lever on a post', 'floor', crucibleFurnace),
  lg('lg_test_bell_frame', 'A new bell hung for its ringing trial in a low A-trestle: the headstock end-on with the canons strapped up to it, gudgeons in iron bearings on the apex of raking oak legs on a floor sill; the bell wheel behind it with the rope in its groove, off to a ground pulley and along the floor to its coil; one spoke of the wheel new and pale', 'floor', testFrame),
];
