// The Foundry scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// (The FLOOR builder's pieces are _scenery_a.._d with their own kit.)
// ROSTER (key, title, size w x h px as baked, what it is). Wall pieces hang on the back wall at the default mount (48 px up) and show how they are
// fixed; the one wall light puts its flame 70..90 over the floor; nothing over 72 on a side. Parts: W (wall 1-7), X (wall 8-13), Y (ceil), Z (front).
// wall (sw_)
//  sw_strickle      Strickle boards              55x61  two oak boards cut to a bell's half-profile (fillet notches, scribed thickness, loam crust),
//                                                       each under an iron sweep arm with a square spindle socket, hung on J wall hooks
//  sw_crusie        Crusie on a wall crane       36x47  a double crusie (open iron pans, the wick in the upper's spout) on a little swinging wall crane;
//                                                       flame ~83 over the floor (lift 48). An open pan, not a lantern: no case, no panes
//  sw_signal_bell   Crane signal bell            33x51  an old bronze bell (verdigris in its fillets) in a scrolled wall bracket, a cord and toggle
//  sw_call_rope     The call-bell rope           22x70  a bell rope out of a bronze bush in the wall, a striped sally, belayed on an oak horn cleat
//  sw_riddles       Riddles on the wall          45x43  two bentwood foundry riddles hung flat on nails, open mesh, sand caked in the low meshes
//  sw_sling_hook    Chain sling on a ram's horn  29x67  a forged ram's-horn hook on a bolted plate, a sling chain in a swag, its tail to a sling hook
//  sw_hand_ladles   Hand ladles on a rail        51x57  an iron rail on standoffs: two clay-washed hand ladles by their hooked handles, a pierced skimmer
//  sw_calipers      Calipers and gauges          58x49  an oak batten on pegs: outside and inside calipers, a founder's square, a notched diameter rod
//  sw_fire_buckets  Leather fire buckets         46x28  three stitched leather buckets with the dull painted bell, on an oak rail on iron brackets
//  sw_wall_jib      Wall jib                     63x65  an oak jib on iron pintles: post, arm, strut, a sheave, the rope to a hook, the fall belayed
//  sw_moulder_tools Moulder's tools              40x23  an oak board with a leather strap: leaf and square trowels, a spoon slick, a sleeker, a lifter
//  sw_vent_grate    Vent grate                   30x30  a cast-iron grate in the wall: upright bars over dark slots, a boss with a pierced bell, soot, rust
//  sw_bellows       Hand bellows on a hook       18x35  a pear-shaped elm bellows hung by its handle's hole, pleated leather, brass nails, iron nozzle
// ceil (sc_, hung from the top row by a plate, eye, hook or stirrup that reaches the vault; the engine keeps 96 px clear under it)
//  sc_crane_ball    Crane hook and ball          19x92  the crane's chain from a vault eye: an overhaul ball, a swivel, a forged hook, a hemp grommet
//  sc_spreader      Lifting beam                 62x62  a chain bridle to an iron-strapped oak beam, drop chains to two sling hooks (lifts a cope)
//  sc_tackle        Tackle of oak blocks         17x84  a double oak block on a vault hook, three falls to a single block and hook, a whipped tail
//  sc_smoke_hood    Smoke hood over a hearth     58x60  a riveted sheet-iron hood, its flue to a flanged collar on the vault, a damper handle, two stay
//                                                       chains, the sooted inside under its rim
//  sc_test_bell     Test bell on its headstock   45x52  a new-cast bell (dull cast brown) on an oak headstock, the gudgeons in two vault stirrups
//  sc_core_shelf    Drying shelf on ropes        56x40  a plank slung on two hemp ropes from vault hooks: three loam handbell cores, a hay-rope coil, gloves
//  sc_crane_ladle   Crane ladle on its bail      44x72  a riveted ladle shell on a bail from the crane's chain, the fireclay lining at the rim, a pouring
//                                                       lip crusted with dull bronze, the tipping lever pinned up
// front (sx_, layer 'front', on the walking line, under 20 tall; nothing bright, nothing like a pickup or lava)
//  sx_runners       Runner and gate offcuts      53x13  a runner with two gate stubs sawn at a slant, a pouring cup on its side, a riser stump; sand-burnt
//  sx_straw_truss   A truss of straw             52x13  straw for the loam: a sheaf bound with two hay-rope bands, butt cut square, ears splayed
//  sx_charcoal      Charcoal sweepings           50x11  split sticks of wood charcoal (grain checks, cut ends) on a drift of black dust
//  sx_firebrick     Firebrick rubble             47x11  bricks and a half-bat, one canted with its hot face glazed and a drip, fragments, a mortar lump
//  sx_sand_spill    Knock-out sand               49x10  burnt moulding sand in a low drift, caked mould-face lumps, a black crust
//  sx_crucible_broken A spent crucible, broken   43x16  a grey clay crucible on its side, base broken off (thick wall, dark inside), cracks, flux on the lip
//  sx_wedges        Mould wedges and a maul      42x12  an elm maul with two iron hoops lying by three tapered iron mould wedges
import { mk, item, lift, over, block, bar, bolt, nut, nail, rustRun, ring, link, chain, chainPath, hook, path, rope, twine, pole, board, solid, segD, circD, ellD,
  boxD, polyD, turned, bell, clapper, flameStub, soot, shade, clump, step, H, idx, cl, OL, FB, LO, SA, BZ, VG, I, WD, DP, FL, HM, RG, LT, ST, CW, TN, CU, CK, CP, SN, BK } from './_scenery_kit2.mjs';
import { ZOMBIE } from '../palette.mjs';
const TB = ZOMBIE.tabard;

// the bell's outer half-profile (as the kit's bell): half-width as a fraction of the mouth's at t (0 crown .. 1 lip)
const PROF = [[0, 0.44], [0.03, 0.5], [0.08, 0.53], [0.3, 0.55], [0.5, 0.58], [0.62, 0.62], [0.72, 0.69], [0.8, 0.79], [0.87, 0.9], [0.93, 0.98], [0.97, 1.0], [1.0, 0.97]];
const prof = (t) => { for (let i = 0; i + 1 < PROF.length; i++) if (t <= PROF[i + 1][0]) { const [ta, wa] = PROF[i], [tb, wb] = PROF[i + 1]; return wa + (wb - wa) * (t - ta) / (tb - ta); } return PROF[PROF.length - 1][1]; };
// a wall pin: a forged square head driven into the wall (3 x 3, lit on its upper right)
const pin = (img, x, y) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x + i, y + j, I[j === 0 ? (i === 2 ? 5 : 4) : i === 2 ? 3 : j === 2 ? 1 : 2]); };

// ------------------------------------------------------------ sw_strickle
// The founder sweeps a bell's loam mould with a strickle: a board cut to the bell's half-profile, clamped under an iron arm whose collar turns on the
// spindle. Two hang here, their arms laid across forged wall hooks: the great bell's (its working edge the half-profile from the crown's rounded
// shoulder down the waist to the flare and the lip, the notches for the fillets cut in it, the wall's thickness scribed on the face, old loam crusted
// along the edge, a check in its foot) and a little one for a handbell. Grain runs down the boards; the bevelled working edge catches the light.
const strickle = () => mk(56, 64, (img) => {
  // the boards are deal, sawn new for this bell and paler than the oak of the shop's frames (the wood ramp a step up)
  const DL = [WD[1], WD[2], WD[3], WD[4], WD[5], ZOMBIE.gambeson[2]];
  // a slender, long-waisted tower bell's half-profile (a narrow crown, a waist nearly straight down two-thirds of its height, then a quick
  // flare to the sound bow): its own, not the broad ring bell's core swept in lg_strickle_core
  const SP = [[0, 0.2], [0.015, 0.3], [0.04, 0.36], [0.09, 0.4], [0.55, 0.44], [0.7, 0.5], [0.8, 0.6], [0.88, 0.76], [0.94, 0.92], [0.975, 1.0], [1.0, 0.95]];
  const sp = (t) => { for (let i = 0; i + 1 < SP.length; i++) if (t <= SP[i + 1][0]) { const [ta, wa] = SP[i], [tb, wb] = SP[i + 1]; return wa + (wb - wa) * (t - ta) / (tb - ta); } return 0.95; };
  // one strickle: (ax) the axis, (y0) the crown line, hh the bell's height, W its mouth's half-width; the arm 6 px over the crown, the collar a
  // square socket for the spindle at the axis end; the board hangs from the arm on two straps
  const strk = (ax, y0, hh, W, seed, armEnd, hooks, straps) => { const bx = ax + 2, xr = (y) => ax + sp((y + 0.5 - y0) / hh) * W, lip = y0 + hh - 1, ay = y0 - 6;
    for (let y = y0; y <= lip; y++) { const r = Math.round(xr(y)); for (let x = bx; x < r; x++) { const edge = x === r - 1, bev = x === r - 2;
      let t = 3; if (edge) t = 4; else if (bev) t = 3; else if (x === bx) t = 2; else { const seg = Math.floor((y + H(x, 7, seed) * 11) / (4 + Math.floor(H(x, 3, seed) * 5))); const g = H(seg, x, seed + 11); if (g > 0.82) t = 2; else if (g < 0.08) t = 4; }
      if (y === y0) t = x === bx ? 3 : 5; else if (y === y0 + 1 && !edge) t = Math.min(t, 3);
      if (y === lip) t = edge ? 3 : 2; if (edge && xr(y + 1) - xr(y - 1) > 1.2) t = 5; img.px(x, y, DL[t]); } }
    // the fillet notches cut into the working edge, the bell's thickness scribed on the face, loam crusted along the edge, a check in the foot
    for (const f of [0.1, 0.2, 0.34, 0.76]) { const y = Math.round(y0 + f * hh), r = Math.round(xr(y)); img.px(r - 1, y, DL[1]); img.px(r - 2, y, DL[2]); img.px(r - 1, y + 1, DL[5]); }
    for (let y = y0 + 2; y < lip - 1; y++) { const t = (y + 0.5 - y0) / hh, th = 1.6 + t * t * W * 0.13, x = Math.round(xr(y) - th - 1.4); if (x > bx + 1 && (y + seed) % 9 !== 0) img.px(x, y, DL[2]); }
    for (let x = bx + 2; x < xr(y0) - 2; x++) if ((x + seed) % 7 !== 0) img.px(x, y0 + 2, DL[2]);
    for (let y = y0 + 4; y < lip; y += 3 + Math.floor(H(y, 5, seed) * 4)) { const r = Math.round(xr(y)), n = 1 + Math.floor(H(y, 9, seed) * 3); for (let j = 0; j < n; j++) { img.px(r - 1, y + j, LO[H(y + j, 2, seed) > 0.5 ? 3 : 2]); if (j < 2) img.px(r, y + j, LO[2]); } }
    for (let j = 0; j < Math.round(hh * 0.15); j++) img.px(bx + 4 + (j > 4 ? 1 : 0), lip - j, DL[1]);
    // the arm, its far end turned down into a handle; the square socket at the axis end, dark in its square hole
    for (let x = ax + 3; x <= armEnd; x++) { img.px(x, ay, I[x > armEnd - 6 ? 5 : 4]); img.px(x, ay + 1, I[3]); img.px(x, ay + 2, I[1]); }
    for (let y = ay; y <= ay + 5; y++) { img.px(armEnd, y, I[3]); img.px(armEnd + 1, y, I[4]); }
    block(img, ax - 2, ay - 2, 6, 6, I, 3, { hi: 1 }); img.px(ax, ay, DP[0]); img.px(ax + 1, ay, DP[0]); img.px(ax, ay + 1, DP[0]); img.px(ax + 1, ay + 1, I[1]);
    // the straps: flat iron from the arm down onto the board's face, a bolt through each
    for (const cx of straps) { for (let y = ay + 3; y <= y0 + 3; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[3]); img.px(cx + 2, y, I[4]); } bolt(img, cx, y0 + 1, I, 3); }
    // the wall hooks the arm lies in: a forged J driven into the wall under the arm, its end curled up round the arm's front
    for (const hx of hooks) { img.px(hx, ay + 3, I[2]); img.px(hx + 1, ay + 3, I[3]); img.px(hx, ay + 4, I[1]); img.px(hx + 1, ay + 4, I[2]); img.px(hx + 2, ay + 3, I[3]);
      for (let y = ay - 2; y <= ay + 2; y++) img.px(hx + 2, y, I[y === ay - 2 ? 5 : 4]); img.px(hx + 3, ay - 2, I[3]); }
    return { lip, xr }; };
  strk(4, 10, 50, 30, 3, 36, [29], [8, 17]);
  strk(41, 36, 24, 12.5, 8, 54, [49], [44]);
  // a chalked cross on the little board (the founder's mark that it was trued)
  for (const [x, y] of [[45, 49], [46, 50], [47, 51], [47, 49], [45, 51]]) img.px(x, y, CK[1]);
  return []; });

// ------------------------------------------------------------ sw_crusie
// A double crusie: two iron pans, side-on shallow boats with a spout rising at the west end; the upper holds the oil and the rush wick lying out in its
// spout, the lower catches what drips. The upper pan hangs by its own hook from a ratchet of three teeth on the lower's hanger (it is tilted forward a
// tooth as the oil goes down). The whole hangs from the tip of a little swinging crane: an upright turning in two staples driven into the wall, an
// arm out from its head, a short raking brace with a curl. The arm is sooted over the flame; a bead of old oil hangs under the lower spout.
const crusie = () => mk(38, 50, (img) => {
  // the upright turning in its two staples, the arm and its knob, the curved brace
  for (let y = 3; y <= 46; y++) { img.px(4, y, I[2]); img.px(5, y, I[4]); } img.px(4, 2, I[3]); img.px(5, 2, I[5]);
  for (const sy of [6, 41]) { for (let x = 1; x <= 8; x++) { img.px(x, sy, I[x >= 7 ? 4 : 3]); img.px(x, sy + 2, I[1]); } img.px(1, sy + 1, I[2]); img.px(8, sy + 1, I[3]); }
  for (let x = 6; x <= 32; x++) { img.px(x, 4, I[x > 26 ? 5 : 4]); img.px(x, 5, I[3]); img.px(x, 6, I[1]); } ring(img, 33.5, 4.5, 0, 1.9, I, 3);
  rope(img, [[5.5, 22], [7, 15], [10.5, 10], [16, 7]], { w: 2, R: I, b: 2, lay: 99 });
  // the hanger: a hook over the arm, a flat bar down with three ratchet teeth on its west side, curving at its foot back to the lower pan's back
  const hx = 27; img.px(hx - 1, 3, I[3]); img.px(hx, 2, I[4]); img.px(hx + 1, 2, I[4]); img.px(hx + 2, 3, I[3]); img.px(hx + 2, 4, I[3]);
  rope(img, [[hx + 0.5, 7], [hx + 0.5, 14], [hx + 2, 19], [hx + 4.5, 22], [hx + 5, 25]], { w: 2, R: I, b: 3, lay: 99 });
  for (const ty of [9, 11, 13]) { img.px(hx - 1, ty, I[4]); }
  // the upper pan's own hanger, hooked on the middle tooth and arching back to the upper pan's back end
  rope(img, [[hx - 1, 11], [hx - 2, 13], [hx - 1, 16], [hx + 1, 18]], { w: 1, R: I, b: 4, lay: 99 });
  // a pan: lit rim, a shallow rounded belly, the spout rising to the west, the oil a dark level just under the rim
  const pan = (x0, x1, y, d, sp) => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), dd = Math.max(1, Math.round(d * Math.min(1, Math.sin(Math.PI * (0.08 + u * 0.88)) * 1.5)));
      for (let j = 0; j <= dd; j++) img.px(x, y + j, I[j === 0 ? 4 : j === dd ? 2 : u > 0.55 ? 4 : 3]); if (x > x0 && x < x1) img.px(x, y + 1, dd > 1 ? I[1] : I[2]); }
    for (let k = 1; k <= sp; k++) { const yy = y - Math.round(k * 0.7); img.px(x0 - k, yy, I[4]); img.px(x0 - k, yy + 1, I[2]); } };
  pan(17, hx + 2, 18, 3, 4);
  pan(14, hx + 6, 25, 4, 5);
  // the rush wick lying out along the upper spout, its end over the tip
  for (const [x, y] of [[13, 14], [14, 15], [15, 16], [16, 17]]) img.px(x, y, ST[x < 15 ? 3 : 2]);
  // a bead of old oil under the lower spout; soot on the arm over the flame
  img.px(9, 22, DP[1]); img.px(9, 23, DP[0]);
  for (let x = 10; x <= 16; x++) { over(img, x, 4, I[2]); over(img, x, 5, I[1]); over(img, x, 6, DP[0]); }
  return [[13, 12]]; }, (img) => { flameStub(img, 13, 12); });

// ------------------------------------------------------------ sw_signal_bell
// The crane driver's signal: an old bronze bell (verdigris in its fillets, a dull skin) hung by its crown staple from a wrought-iron wall bracket: a
// back strap held by two rag bolts, an arm out from its head, a scrolled brace under the arm; the clapper's ball under the lip and a pull cord from it
// to a turned oak toggle.
const signalBell = () => mk(38, 52, (img) => {
  // the back strap and its rag bolts, the arm, the scrolled brace (a C under the arm that curls back on itself)
  for (let y = 2; y <= 34; y++) { img.px(2, y, I[2]); img.px(3, y, I[3]); img.px(4, y, I[4]); }
  bolt(img, 2, 4, I, 3); bolt(img, 2, 30, I, 3); rustRun(img, 2, 32, 3, 1);
  rope(img, [[4, 6], [14, 6], [24, 6], [29, 6]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[29, 6], [31.5, 4.5], [31, 2], [29, 2.2], [28.6, 4]], { w: 1, R: I, b: 3, lay: 99 });
  rope(img, [[4, 28], [8, 24], [10, 17], [14, 11], [19, 8.5]], { w: 2, R: I, b: 2, lay: 99 });
  rope(img, [[4, 28], [7.5, 31], [11, 29], [11, 25.5], [8.5, 24.5], [7.5, 27]], { w: 1, R: I, b: 3, lay: 99 });
  rope(img, [[14, 11], [16, 13.5], [18.5, 12.5], [18, 10.2]], { w: 1, R: I, b: 3, lay: 99 });
  // the staple under the arm's head and the bell hung in it
  const cx = 24; for (let y = 8; y <= 11; y++) { img.px(cx - 2, y, I[2]); img.px(cx + 2, y, I[4]); } img.px(cx - 1, 11, I[2]); img.px(cx, 11, I[3]); img.px(cx + 1, 11, I[3]);
  const g = bell(img, cx, 15, 19, 9, { b: 3, verd: true, seed: 7 });
  // a dull patina over the bell's skin: darker clusters where the weather has run down it
  for (const [x, y] of [[cx - 5, 24], [cx - 5, 25], [cx - 4, 26], [cx - 2, 29], [cx - 2, 30], [cx + 2, 22], [cx + 2, 23]]) over(img, x, y, step(img.get(x, y), -1));
  clapper(img, cx, g.lip + 1, 1.6);
  // the pull cord from the clapper's eye down to the toggle
  twine(img, [[cx + 0.5, g.lip + 5], [cx + 0.5, g.lip + 12]], HM, 2);
  for (let y = g.lip + 13; y <= g.lip + 18; y++) { const w = y === g.lip + 13 || y === g.lip + 18 ? 1 : 2; for (let x = cx - w + 1; x <= cx + w - 1 + 1; x++) img.px(x, y, WD[x > cx ? 4 : x === cx ? 3 : 2]); }
  return []; });

// ------------------------------------------------------------ sw_call_rope
// The call bell rings in the crane loft beyond the wall; its rope comes through the wall by a bronze bush (worn bright on the lip the rope rubs), falls
// taut to an oak horn cleat bolted to the brick and is made fast on it (a round turn, a figure-of-eight over the horns, a locking hitch); its tail is
// coiled and hung on the east horn. On the rope at the reach of a raised hand, the woollen sally in dull madder, grey and blue stripes.
const callRope = () => mk(34, 72, (img) => { const rx = 10, kx = 21, cy = 52;
  // the bush in the wall: a cast flange round the dark hole, two pins through the flange
  ring(img, rx + 0.5, 6.5, 2.2, 4.8, BZ, 2); solid(img, (X, Y) => circD(X, Y, rx + 0.5, 6.5, 2.2), DP, 0, { box: [rx - 3, 3, rx + 4, 10], hw: 1, low: false, crown: 2 });
  bolt(img, rx - 4, 2, BZ, 3); bolt(img, rx + 4, 10, BZ, 3);
  // the taut rope: out of the hole, straight down past the sally, then led aside to the cleat
  rope(img, [[rx + 0.5, 6], [rx + 0.5, 30], [rx + 0.5, 40], [rx + 4, 47], [kx + 0.5, cy - 1]], { w: 2, R: HM, b: 2 });
  img.px(rx, 8, BZ[4]); img.px(rx + 1, 9, BZ[5]);
  // the sally: a woollen grip, thicker than the rope, its stripes running round it at a slant, tapered at both ends
  for (let y = 19; y <= 37; y++) { const taper = y < 21 || y > 35, x0 = rx - (taper ? 1 : 2), x1 = rx + (taper ? 2 : 3);
    for (let x = x0; x <= x1; x++) { const band = Math.floor((y + (x - rx) * 0.7 + 40) / 3) % 3, R = band === 0 ? TB : band === 1 ? CK : SN, base = band === 0 ? 2 : band === 1 ? 0 : 2, u = (x - x0) / Math.max(1, x1 - x0);
      img.px(x, y, idx(R, base + (u > 0.66 ? 1 : u < 0.2 ? -1 : 0))); } }
  // the cleat, bolted to the brick east of the rope's line (the rope is led aside to it: a cleat square under the sally made a sword's hilt): oak, two horns tapering out from a waisted body that stands off the wall on two feet, a bolt through each foot
  const C0 = kx - 9, C1 = kx + 10;
  for (let x = C0; x <= C1; x++) { const d = Math.abs(x + 0.5 - (kx + 0.5)), th = d < 3.5 ? 4 : d < 7 ? 3 : 2, y0 = cy + 1 - (d > 7.5 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x, y0 + j, WD[j === 0 ? (x > kx ? 5 : 4) : j === th - 1 ? 2 : 3]); }
  for (const fx of [kx - 4, kx + 4]) { for (let j = 5; j <= 7; j++) { img.px(fx, cy + j, WD[2]); img.px(fx + 1, cy + j, WD[3]); } } bolt(img, kx - 4, cy + 6, I, 3); bolt(img, kx + 4, cy + 6, I, 3);
  // the turns: down the west of the body, a diagonal over it, round under the east horn, back over it crossing, and the hitch on top
  rope(img, [[kx + 0.5, cy - 1], [kx - 2, cy + 1.5], [kx - 1, cy + 5]], { w: 2, R: HM, b: 2, lay: 99 });
  rope(img, [[kx - 6, cy + 0.5], [kx, cy + 2.5], [kx + 7, cy + 4.5]], { w: 2, R: HM, b: 3, lay: 99 });
  rope(img, [[kx + 7, cy + 0.5], [kx, cy + 2.5], [kx - 6, cy + 4.5]], { w: 2, R: HM, b: 2, lay: 99 });
  rope(img, [[kx - 2, cy + 0.5], [kx + 1, cy - 0.5], [kx + 4, cy + 0.5]], { w: 2, R: HM, b: 3, lay: 99 });
  // the tail falls from the hitch past the east horn, whipped with twine near its end, the last of it frayed
  rope(img, [[kx + 4, cy + 1], [kx + 7.5, cy + 4], [kx + 8, cy + 10], [kx + 8, cy + 17]], { w: 2, R: HM, b: 2, lay: 99, tone: (s2, k, t) => (s2 > 9 && s2 < 11.5 ? 3 : t) });
  for (const [x, y] of [[kx + 7, cy + 18], [kx + 9, cy + 18], [kx + 8, cy + 19]]) img.px(x, y, HM[1]);
  return []; });

// ------------------------------------------------------------ sw_riddles
// Two foundry riddles hung flat on the wall by their rims on nails: deep bentwood hoops (the inside face of the band shows as a darker inner rim, its
// lower west part catching the light), lapped and tacked with copper; the iron wire woven in a square mesh, coarse in the big one and finer in the
// small one, open so the wall shows through; moulding sand caked in the lowest meshes of the big one.
const riddles = () => { const A = [17, 21, 16.5, 13.2, 4], B = [33, 33, 11.5, 8.6, 3];
  return mk(50, 48, (img) => {
    for (const [cx, cy, r1, r0] of [A, B]) { ring(img, cx, cy, r0 + 1.6, r1, WD, 2);
      // the inside face of the band: dark where it faces down-west, lit where it faces up to the light (its lower west arc)
      for (let y = Math.floor(cy - r0 - 2); y <= cy + r0 + 2; y++) for (let x = Math.floor(cx - r0 - 2); x <= cx + r0 + 2; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d >= r0 + 1.6) continue; const f = (-dx * 0.6 + dy * 0.8) / d; img.px(x, y, WD[f > 0.45 ? 3 : f > -0.2 ? 1 : 0]); } }
    for (const [cx, cy, r1, r0, , a] of [[...A, 1.95], [...B, 2.4]]) { for (let k = -3; k <= 3; k++) { const aa = a + k * 0.06, x = Math.round(cx + Math.cos(aa) * (r1 - 0.8)), y = Math.round(cy + Math.sin(aa) * (r1 - 0.8)); img.px(x, y, WD[k === 3 ? 1 : 3]); }
      for (const k of [-1, 1]) { const aa = a + k * 0.1, x = Math.round(cx + Math.cos(aa) * (r1 - 2)), y = Math.round(cy + Math.sin(aa) * (r1 - 2)); img.px(x, y, CU[3]); } }
    nail(img, 16, 3); nail(img, 32, 20);
    return []; }, (img) => {
    const inB = (x, y) => Math.hypot(x + 0.5 - B[0], y + 0.5 - B[1]) < B[2] + 1;
    for (const [cx, cy, , r0, p] of [A, B]) { const inside = (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r0 - 0.4, ox = Math.round(cx) % p, oy = Math.round(cy) % p;
      for (let y = Math.floor(cy - r0); y <= cy + r0; y++) for (let x = Math.floor(cx - r0); x <= cx + r0; x++) { if (!inside(x, y)) continue; if (cx === A[0] && inB(x, y)) continue;
        const hx = ((x - ox) % p + p) % p === 0, hy = ((y - oy) % p + p) % p === 0; if (!hx && !hy) continue;
        const i = Math.floor((x - ox) / p), j = Math.floor((y - oy) / p), up = (i + j) % 2 === 0; let c;
        if (hx && hy) c = up ? I[4] : I[2]; else if (hy) c = up ? I[3] : I[2]; else c = up ? I[2] : I[3];
        img.px(x, y, c); } }
    // sand caked in the big riddle's lowest meshes: a drift filling whole cells along the bottom of the hoop, lit on top
    const [cx, cy, , r0] = A; for (let y = Math.floor(cy + r0 * 0.45); y <= cy + r0; y++) for (let x = Math.floor(cx - r0); x <= cx + r0; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d >= r0 - 0.4 || inB(x, y)) continue;
      const lvl = cy + r0 * 0.55 + Math.sin(x * 0.5) * 1.2 + (x > cx ? 2 : 0); if (y < lvl) continue; const top = y < lvl + 1; img.px(x, y, SA[top ? 4 : H(x >> 1, y >> 1, 6) > 0.7 ? 2 : 3]); }
  }); };

// ------------------------------------------------------------ sw_sling_hook
// A forged ram's-horn hook on a plate held by four bolts; over its horns a crane sling is hung up out of the way: its master ring over the west horn,
// the chain in a swag under the hook and up over the east horn, the tail hanging down to its forged sling hook.
const slingHook = () => mk(36, 68, (img) => { const cx = 15;
  block(img, cx - 5, 1, 11, 10, I, 2, { hi: 1 }); for (const [x, y] of [[cx - 4, 2], [cx + 3, 2], [cx - 4, 7], [cx + 3, 7]]) bolt(img, x, y, I, 3); rustRun(img, cx - 3, 10, 4, 1);
  // the master ring hung over the west horn (behind it)
  ring(img, cx - 8.5, 17.5, 2.4, 4.0, I, 2);
  // the hook: a short shank, the two horns curling out and up to blunt tips
  solid(img, (X, Y) => Math.min(segD(X, Y, cx + 0.5, 10, cx + 0.5, 15) - 1.6,
    segD(X, Y, cx + 0.5, 15.5, cx - 5, 17.5) - 1.5, segD(X, Y, cx - 5, 17.5, cx - 9, 15) - 1.3, segD(X, Y, cx - 9, 15, cx - 9.5, 11.5) - 1.1,
    segD(X, Y, cx + 0.5, 15.5, cx + 6, 17.5) - 1.5, segD(X, Y, cx + 6, 17.5, cx + 10, 15) - 1.3, segD(X, Y, cx + 10, 15, cx + 10.5, 11.5) - 1.1), I, 3, { box: [cx - 12, 9, cx + 13, 20], hw: 1.4, crown: 0.75 });
  // the swag: from the ring under the hook and up over the east horn, then the tail down to the sling hook
  chainPath(img, [[cx - 8.5, 21.5], [cx - 7, 31], [cx, 37], [cx + 7, 31], [cx + 10, 18.5]], { s: 5, b: 3 });
  chainPath(img, [[cx + 11, 18], [cx + 11.5, 34], [cx + 11.5, 53]], { s: 5, b: 3, ph: 1 });
  ring(img, cx + 11.5, 55, 0.8, 2.2, I, 3);
  solid(img, (X, Y) => { const a = Math.min(segD(X, Y, cx + 11.5, 57, cx + 11.5, 61) - 1.3, Math.max(circD(X, Y, cx + 9, 62, 3.6), -circD(X, Y, cx + 9, 62, 1.5))); const cut = X < cx + 9 && Y < 62; return cut ? Math.max(a, (cx + 9) - X - 2.6) : a; }, I, 3, { box: [cx + 4, 56, cx + 15, 67], hw: 1.2, crown: 0.75 });
  return []; });

// ------------------------------------------------------------ sw_hand_ladles
// An iron rail held off the wall on two forged standoffs; hung on it by the hooked ends of their handles: a deep pouring ladle and a small one, seen into
// their bowls (the inside clay-washed grey, a dull skull of bronze set in the bottom, the lip notched to pour), and a pierced skimmer.
const handLadles = () => mk(52, 60, (img) => {
  // the standoffs and the rail
  for (const sx of [3, 45]) { block(img, sx, 2, 4, 11, I, 2, { hi: 1 }); bolt(img, sx + 1, 3, I, 3); bolt(img, sx + 1, 9, I, 3); }
  for (let x = 2; x <= 49; x++) { img.px(x, 6, I[x > 40 ? 5 : 4]); img.px(x, 7, I[3]); img.px(x, 8, I[1]); }
  // a handle: a hook over the rail, the rod down to its bowl, a riveted strap where it meets the rim
  const handle = (x, y1) => { rope(img, [[x + 3, 9], [x + 3.5, 5.5], [x + 1.5, 3.6], [x, 5], [x, 9], [x, y1]], { w: 2, R: I, b: 2, lay: 99 }); };
  // a bowl seen into: the rim ring, the clay-washed inside (shadowed under the rim at the top), the skull of bronze in the bottom, the pouring lip
  const bowl = (cx, cy, r, lip) => { solid(img, (X, Y) => circD(X, Y, cx + 0.5, cy + 0.5, r), CW, 2, { box: [cx - r - 1, cy - r - 1, cx + r + 2, cy + r + 2], hw: 1.4, crown: 2, low: false,
      tone: (x, y, t, l, e) => { if (e > 0.55) return l > 0.3 ? 2 : 1; const dy = y + 0.5 - cy; return dy < -r * 0.3 ? 0 : dy > r * 0.35 ? 2 : 1; } });
    ring(img, cx + 0.5, cy + 0.5, r - 0.2, r + 1.4, I, 3);
    solid(img, (X, Y) => ellD(X, Y, cx + 0.5, cy + r * 0.5, r * 0.55, r * 0.28), BZ, 2, { box: [cx - r, cy, cx + r + 1, cy + r], hw: 0.8, crown: 0.9, low: false });
    if (lip) { img.px(cx - r - 2, cy, I[3]); img.px(cx - r - 2, cy + 1, I[2]); img.px(cx - r - 3, cy, I[4]); img.px(cx - r - 1, cy - 1, I[4]); } };
  handle(11, 42); bowl(11, 49, 6.2, true); for (let y = 40; y <= 43; y++) { img.px(10, y, I[3]); img.px(12, y, I[4]); } bolt(img, 10, 41, I, 3);
  handle(26, 35); bowl(26, 40, 4.2, true); bolt(img, 25, 34, I, 3);
  // the skimmer: a flat disc pierced with holes, hung face to the wall-side, on its handle
  handle(39, 38); solid(img, (X, Y) => circD(X, Y, 39.5, 45.5, 5.4), I, 2, { box: [33, 39, 46, 52], hw: 1.6, crown: 0.7 });
  for (const [x, y] of [[37, 43], [40, 43], [36, 46], [39, 46], [42, 46], [37, 49], [40, 49]]) { img.px(x, y, I[0]); img.px(x + 1, y, I[1]); }
  // drips of dull bronze dried down the big bowl's outside under the lip
  for (const [x, y] of [[4, 51], [4, 52], [5, 53]]) img.px(x, y, BZ[2]);
  return []; });

export const ITEMS = [
  item('sw_strickle', 'Strickle boards', 'wall', strickle),
  lift(item('sw_crusie', 'Crusie on a wall crane', 'wall', crusie), 48),
  item('sw_signal_bell', 'Crane signal bell', 'wall', signalBell),
  item('sw_call_rope', 'The call-bell rope', 'wall', callRope),
  item('sw_riddles', 'Riddles on the wall', 'wall', riddles),
  item('sw_sling_hook', "Chain sling on a ram's horn", 'wall', slingHook),
  item('sw_hand_ladles', 'Hand ladles on a rail', 'wall', handLadles),
];
