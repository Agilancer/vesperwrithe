// The Foundry scenery: CEILING pieces, hung from their top row (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Everything hangs from a plate, an eye, a hook or a stirrup bolted to the vault at row 0; hung tackle is drawn at
// rest, plumb; nothing hung ends in a figure-like bundle (a rope's end is a single whipped tail).
import { mk, item, over, block, bar, bolt, nut, nail, rustRun, ring, link, chain, chainPath, ceilEye, hook, rope, twine, pole, board, solid, segD, circD,
  ellD, boxD, polyD, turned, bell, clapper, flameStub, soot, shade, clump, step, H, idx, cl, OL, FB, LO, SA, BZ, VG, I, WD, DP, FL, HM, LT, ST, CW, TN, CK, LS } from './_scenery_kit2.mjs';
import * as K from './_large_kit.mjs';

// a vault plate with a forged hook under it (opening to the east); returns the y of the hook's bowl
const vaultHook = (img, x, w = 9) => { block(img, x - (w >> 1), 0, w, 3, I, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, I, 3); bolt(img, x + (w >> 1) - 2, 0, I, 3); hook(img, x, 3, 3); return 8; };
// a forged C-hook (the crane's): its eye at (x, y), the shank down, the bowl swinging round to the east and up to a blunt bill; s scales it
const craneHook = (img, x, y, s = 1, R = I) => solid(img, (X, Y) => { const ex = x + 0.5, by = y + 10 * s, r = 4.2 * s;
  const eye = Math.max(circD(X, Y, ex, y + 1.5 * s, 2.4 * s), -circD(X, Y, ex, y + 1.5 * s, 1.0 * s)), shank = segD(X, Y, ex, y + 3 * s, ex - 0.6 * s, by) - 1.6 * s;
  const bowl = Math.max(Math.abs(circD(X, Y, ex + r - 1.2 * s, by, r)) - 1.5 * s * (Y > by ? 1.15 : 0.9), -(Y - by + 0.2 * s) - (X > ex + r ? 99 : 0)), bill = segD(X, Y, ex + 2 * r - 1.2 * s, by, ex + 2 * r - 1.6 * s, by - 3 * s) - 1.1 * s;
  return Math.min(eye, shank, bowl, bill); }, R, 3, { box: [x - 4 * s - 2, y - 2, x + 11 * s + 2, y + 17 * s], hw: 1.3 * s, crown: 0.72 });

// ------------------------------------------------------------ sc_crane_ball
// The crane's falling chain from an eye-plate in the vault: a heavy iron overhaul ball threaded on it (its weight keeps the chain running down when
// the hook is empty), a swivel under the ball, and the forged hook; a hemp grommet sling hangs in its bowl, ready.
const craneBall = () => mk(26, 92, (img) => { const cx = 11;
  ceilEye(img, cx, 11); chain(img, cx, 10, 50, { s: 6, b: 3 });
  // the overhaul ball, banded round its waist, the chain's hole through its crown
  solid(img, (X, Y) => circD(X, Y, cx + 0.5, 56.5, 6), I, 2, { box: [cx - 7, 49, cx + 8, 64], hw: 3.4, crown: 0.8 });
  for (let x = cx - 5; x <= cx + 6; x++) over(img, x, 56, step(img.get(x, 56), 1)); for (let x = cx - 5; x <= cx + 6; x++) over(img, x, 57, step(img.get(x, 57), -1));
  img.px(cx, 50, DP[0]); img.px(cx + 1, 50, I[1]);
  // the swivel: a short barrel with its collar, then the hook
  for (let y = 63; y <= 67; y++) for (let x = cx - 1; x <= cx + 2; x++) img.px(x, y, I[x === cx + 2 ? 4 : x === cx - 1 ? 2 : 3]); for (let x = cx - 2; x <= cx + 3; x++) img.px(x, 65, I[x > cx ? 4 : 3]);
  craneHook(img, cx, 68, 1.15);
  // the grommet sling in the bowl: a hemp loop hanging from the bowl's bottom, a whipping where its splice is
  rope(img, [[cx + 3.5, 80.5], [cx + 1.5, 84], [cx + 2.5, 89], [cx + 5, 90.5], [cx + 7.5, 89], [cx + 8.5, 84], [cx + 6.5, 80.5]], { w: 2, R: HM, b: 2, lay: 3 });
  for (const [x, y] of [[cx + 2, 86], [cx + 3, 86]]) img.px(x, y, HM[3]);
  return []; });

// ------------------------------------------------------------ sc_spreader
// The lifting beam that takes a cope off its mould square: an oak beam bound with iron straps at its ends and middle, hung from a vault plate by a
// bridle of two chains from one master ring, and from its ends two short chains down to forged sling hooks, both opening outward.
const spreader = () => mk(62, 66, (img) => { const cx = 31, by = 34;
  ceilEye(img, cx, 11); ring(img, cx + 0.5, 13.5, 1.6, 3.4, I, 3);
  chainPath(img, [[cx - 1, 16], [cx - 13, 25], [cx - 24, by - 2]], { s: 5, b: 3 }); chainPath(img, [[cx + 2, 16], [cx + 14, 25], [cx + 25, by - 2]], { s: 5, b: 3, ph: 1 });
  // the beam: oak, its grain along it, iron straps round its ends and middle with an eye on top of each end strap
  board(img, 3, by, 56, 6, WD, 3, { seed: 12 }); for (let j = 0; j < 6; j++) { img.px(3, by + j, WD[1]); img.px(58, by + j, WD[j === 0 ? 4 : 3]); }
  for (const sx of [5, 29, 53]) { for (let y = by - 1; y <= by + 6; y++) for (let i = 0; i < 4; i++) img.px(sx + i, y, I[y === by - 1 ? 4 : i === 3 ? 4 : i === 0 ? 2 : 3]); bolt(img, sx + 1, by + 2, I, 3); }
  for (const sx of [6, 54]) ring(img, sx + 1.5, by - 2.5, 0.6, 1.9, I, 3);
  // the drops: chains from under the end straps to the sling hooks, each hook's bill out
  for (const [sx, f] of [[7, -1], [55, 1]]) { chain(img, sx, by + 6, by + 18, { s: 5, b: 3, ph: sx > 30 ? 1 : 0 });
    solid(img, (X, Y) => { const hx = sx + 0.5, hy = by + 23, a = Math.min(segD(X, Y, hx, by + 18, hx, hy) - 1.2, Math.max(Math.abs(circD(X, Y, hx + f * 2.6, hy, 2.8)) - 1.2, f * (hx - X) > 0 ? -99 : (Y < hy ? 99 : -99)), segD(X, Y, hx + f * 5.4, hy, hx + f * 5.2, hy - 2.5) - 1.0);
      return a; }, I, 3, { box: [sx - 7, by + 17, sx + 8, by + 28], hw: 1.1, crown: 0.75 }); }
  return []; });

// ------------------------------------------------------------ sc_tackle
// A tackle of oak blocks rigged from a vault hook: the double block hung by its iron strop, two sheaves in its shell; the rope reeved down and up three
// times to a single block below with a becket and a hook; the hauling part comes off the upper block and hangs beside, ending in a whipped tail.
const tackle = () => mk(28, 86, (img) => { const cx = 13;
  vaultHook(img, cx);
  // a block: an oak shell (rounded), its iron strop round it with a thimble on top, the sheaves' dark slots
  const blk = (y, h, w, n) => { solid(img, (X, Y) => boxD(X, Y, cx + 0.5 - w / 2 + 1.5, y + 1.5, cx + 0.5 + w / 2 - 1.5, y + h - 1.5) - 1.6, WD, 3, { box: [cx - w / 2 - 1, y - 1, cx + w / 2 + 1, y + h + 1], hw: 1.6, crown: 0.75 });
    for (let j = 1; j < h - 1; j++) { img.px(Math.round(cx - w / 2), y + j, I[2]); img.px(Math.round(cx + w / 2) - 1, y + j, I[4]); }
    const slots = n === 2 ? [cx - 2, cx + 2] : [cx]; for (const sx of slots) for (let j = 3; j < h - 3; j++) { img.px(sx, y + j, DP[0]); img.px(sx + 1, y + j, j < 5 ? I[3] : DP[1]); }
    img.px(cx, y + Math.floor(h / 2), I[4]); img.px(cx + 1, y + Math.floor(h / 2), I[3]); };
  // the upper block's strop up to the hook
  for (let y = 9; y <= 13; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[4]); } ring(img, cx + 0.5, 10.5, 0.5, 1.8, I, 3);
  blk(13, 16, 11, 2);
  // the falls: three parts from the upper block down to the lower
  for (const [x, b] of [[cx - 3, 2], [cx, 3], [cx + 3, 2]]) rope(img, [[x + 0.5, 29], [x + 0.5, 45], [x + 0.5, 60]], { w: 2, R: HM, b });
  blk(60, 12, 9, 1);
  // the becket and the hook under the lower block
  ring(img, cx + 0.5, 73.5, 0.6, 1.8, I, 3); for (let y = 75; y <= 76; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[4]); } hook(img, cx, 76, 2);
  // the hauling part: off the upper block's west sheave and down beside the falls to its whipped tail
  rope(img, [[cx - 6, 20], [cx - 8, 28], [cx - 8.5, 50], [cx - 8, 70], [cx - 8.5, 80]], { w: 2, R: HM, b: 2 });
  for (const [x, y] of [[cx - 9, 77], [cx - 8, 77], [cx - 9, 78], [cx - 8, 78]]) img.px(x, y, HM[3]);
  img.px(cx - 9, 82, HM[1]); img.px(cx - 8, 82, HM[2]);
  return []; });

// ------------------------------------------------------------ sc_smoke_hood
// The sheet-iron hood let down over a crucible hearth, built of RIVETED SHEET LAPS: four courses of plate, each wider than the one over it,
// the upper course lapped OVER the lower (its edge casting a dark line on the plate below), rivets along each lap at their own spacing,
// each sheet its own temper (one newer, one burnt dark); a rolled bead at the skirt and the sooted inside past it. It hangs from the vault
// on two flat hanger straps bolted to its shoulders, and its square flue rises to a flanged collar. Soot and rust where heat and wet work
const smokeHood = () => K.mk(60, 62, (img) => { const cx = 30, fy = 20, R = K.I;
  // the hangers: flat straps from vault plates down to the shoulder, a bolt at each end
  for (const hx of [cx - 21, cx + 20]) { K.box(img, hx - 2, 0, 6, 2, R, 2, { hi: 1 }); K.rc(img, hx, 2, 2, fy + 16, R[2]); for (let y = 2; y < fy + 18; y++) img.px(hx + 1, y, R[3]); K.nut(img, hx - 1, fy + 15, R, 3); }
  // the flue: a square sheet trunk with a lap halfway, a flanged collar at the vault
  K.box(img, cx - 10, 0, 21, 3, R, 2, { hi: 1 }); K.rc(img, cx - 7, 3, 15, fy - 2, R[1]); for (let y = 3; y < fy + 1; y++) { img.px(cx + 7, y, R[3]); img.px(cx + 6, y, R[2]); img.px(cx - 7, y, R[0]); } for (const dx of [-5, 3]) K.rivet(img, cx + dx, 8, R, 2);
  // the courses: [top y, height, half-width at top, half-width at foot, tone, rivet xs]
  const C = [[fy, 8, 8, 13, 1, [-8, 3, 9]], [fy + 7, 9, 12, 19, 1, [-15, -6, 2, 13]], [fy + 15, 9, 19, 26, 1, [-22, -11, 5, 17, 23]], [fy + 23, 9, 26, 28, 1, [-24, -9, 0, 14, 25]]];
  for (const [ty, hh, w0, w1, b, rv] of [...C].reverse()) { for (let j = 0; j < hh; j++) { const hw = w0 + (w1 - w0) * (j / (hh - 1)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); let t = b + (u > 0.68 ? 1 : u < 0.15 ? -1 : 0) + (j === 0 ? 1 : 0); const sootq = K.vn(x * 0.22, (ty + j) * 0.3, b * 7); if (sootq > (ty > fy + 20 ? 0.32 : 0.5) && j > 0) { img.px(x, ty + j, K.E.bark[K.clamp(t + 1 - (sootq > 0.7 ? 1 : 0), 1, 4)]); continue; } img.px(x, ty + j, R[K.clamp(t, 0, 4)]); } }
    // the lap: this course's lower edge proud of the next, a dark line under it, rivets along it
    const ly = ty + hh - 1, hw = w1; for (let x = Math.round(cx - hw); x < cx + hw; x++) { img.px(x, ly, R[(x - cx) / hw > 0.4 ? 4 : 3]); if (img.a(x, ly + 1)) img.px(x, ly + 1, R[0]); }
    for (const dx of rv) { K.rivet(img, cx + dx, ly - 2, R, 2); } }
  // the skirt's rolled bead and the sooted inside seen past it
  const sk = fy + 32; for (let x = cx - 28; x < cx + 28; x++) { const u = (x - cx + 28) / 56; img.px(x, sk, R[u > 0.6 ? 4 : 2]); const d = Math.round(2.4 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2))); for (let j = 1; j <= d; j++) img.px(x, sk + j, j === d ? R[1] : DP[0]); }
  // the burnt sheet: one plate of the third course darkened from below; rust from two laps
  for (let y = fy + 16; y < fy + 23; y++) for (let x = cx - 18; x < cx - 6; x++) K.sh1(img, x, y, -1);
  for (const [x, y, l] of [[cx + 9, fy + 16, 4], [cx - 13, fy + 24, 3]]) for (let k = 0; k < l; k++) img.px(x, y + k, K.Z.rust[k < 2 ? 1 : 0]);
});

// ------------------------------------------------------------ sc_test_bell
// A new-cast bell hung for proving: its canons bolted up to an oak headstock with two iron straps, the stock's gudgeons resting in two iron stirrups
// bolted to the vault. The bell's skin is still the dull cast brown, its lettering band in worn strokes; the band the tuner has cut at the lip
// shows bright; the clapper hangs inside with its ball just under the lip.
const testBell = () => mk(46, 56, (img) => { const cx = 23;
  // the stirrups from the vault: a bolted plate, two straps down to a bearing that cups the gudgeon
  for (const sx of [5, 41]) { block(img, sx - 3, 0, 7, 3, I, 2, { hi: 1 }); bolt(img, sx - 2, 0, I, 3); for (let y = 3; y <= 12; y++) { img.px(sx - 2, y, I[2]); img.px(sx + 2, y, I[4]); }
    for (let x = sx - 2; x <= sx + 2; x++) { img.px(x, 13, I[x > sx ? 4 : 3]); img.px(x, 14, I[1]); } }
  // the headstock: oak, the grain along it, chamfered ends; the gudgeons (iron pins) out of its ends into the stirrups
  board(img, 8, 9, 31, 6, WD, 3, { seed: 14 }); for (let j = 0; j < 6; j++) { img.px(8, 9 + j, WD[j < 1 ? 3 : 1]); img.px(38, 9 + j, WD[j < 1 ? 5 : 3]); }
  for (const gx of [4, 39]) { for (let x = gx; x < gx + 4; x++) { img.px(x, 11, I[4]); img.px(x, 12, I[2]); } }
  // the bell, its canons up against the stock
  const g = bell(img, cx, 20, 27, 15, { b: 2, turned: true, seed: 3, canons: true });
  // the canon straps: iron straps over the stock down to the crown, with their nuts
  for (const sx of [cx - 7, cx + 6]) { for (let y = 8; y <= 19; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[4]); } nut(img, sx - 1, 15, I, 3); }
  for (let x = cx - 7; x <= cx + 7; x++) { img.px(x, 8, I[x > cx + 2 ? 5 : 4]); }
  clapper(img, cx, g.lip, 2.2);
  return []; });

// ------------------------------------------------------------ sc_core_shelf
// A plank shelf slung from two vault hooks on hemp (each end's rope through a hole in the plank and knotted under it), where small work is set to dry
// out of harm: the loam cores of three handbells (each a little loam bell-shape on its board, the spindle's hole in its crown, one with its loam
// cracked), a coil of hay rope, and a pair of leather gauntlets thrown over the lip.
const coreShelf = () => mk(58, 44, (img) => { const sy = 30;
  for (const hx of [6, 50]) { vaultHook(img, hx); rope(img, [[hx + 3.5, 7], [hx + 3.5, 20], [hx + 3.5, sy + 4]], { w: 2, R: HM, b: 2 }); img.px(hx + 3, sy + 4, HM[3]); img.px(hx + 4, sy + 4, HM[2]); img.px(hx + 3, sy + 5, HM[1]); img.px(hx + 4, sy + 5, HM[2]); }
  board(img, 2, sy, 54, 4, WD, 3, { seed: 15 });
  // a loam core on its little board: a squat bell-shape of grey-brown loam (dried paler on its crown), the dark spindle hole in its top
  const core = (x, w, h, crack) => { for (let i = -w - 1; i <= w + 1; i++) { img.px(x + i, sy - 1, WD[i > w - 1 ? 4 : 2]); }
    turned(img, x, [[sy - 1 - h, w * 0.5], [sy - h + 1, w * 0.62], [sy - 1 - Math.round(h * 0.4), w * 0.72], [sy - 2, w]], LO, 3, { tone: (X, Y, t) => (Y < sy - h + 1 ? t + 1 : t) });
    img.px(x - 1, sy - 1 - h, DP[0]); img.px(x, sy - 1 - h, DP[0]);
    if (crack) for (const [dx, dy] of [[1, 3], [2, 4], [2, 5], [3, 6]]) over(img, x + dx, sy - 1 - h + dy, LO[1]); };
  core(10, 4.5, 9, false); core(21, 3.6, 7, true); core(31, 5.2, 11, false);
  // the coil of hay rope: twisted straw bands, loops lying on the plank
  for (const [ox, oy, b] of [[0, 0, 2], [1, -1, 3]]) rope(img, [[39 + ox, sy - 1 + oy], [38.5 + ox, sy - 4 + oy], [42 + ox, sy - 6 + oy], [46 + ox, sy - 4 + oy], [45.5 + ox, sy - 1 + oy]], { w: 2, R: ST, b, lay: 2 });
  // the gauntlets over the lip: one lying on the plank, its cuff hanging down the front edge
  solid(img, (X, Y) => Math.min(boxD(X, Y, 48, sy - 2.5, 54, sy - 0.5) - 0.5, boxD(X, Y, 50, sy, 54, sy + 8) - 0.6), LT, 2, { box: [46, sy - 4, 56, sy + 10], hw: 1.2, crown: 0.8 });
  for (let y = sy + 1; y <= sy + 8; y++) if (y % 3 === 0) img.px(52, y, LT[1]);
  return []; });

// ------------------------------------------------------------ sc_crane_ladle
// A crane ladle at rest on the crane's hook: an eye in the vault, the chain, the hook through the eye of the bail's CROSSHEAD (a straight
// forged bail: a crossbar and two straight arms down to the TRUNNIONS at the bowl's middle, not a kettle's bow). The bowl is riveted
// plate, wide at the top and rounded under, lined with refractory that shows as a thick BUFF rim and runs out into the pouring LIP on the
// east; on the west trunnion the TILT gear: a worm box and the hand wheel that tips it. A crust of dull bronze in the lip's throat
const craneLadle = () => K.mk(50, 82, (img) => { const cx = 25, ty = 62, rim = 52, bot = 76, R = K.I, BF = [K.E.lampstone[2], K.E.lampstone[3], K.E.lampstone[4], K.E.lampstone[5]];
  ceilEye(img, cx); chain(img, cx, 10, 29, { s: 6, b: 3 });
  // the hook through the crosshead's eye
  K.hook(img, cx, 29, 4, { t: 2, len: 4 });
  // the crosshead: a bar across, its eye in the middle, and the two straight arms down to the trunnions
  K.box(img, cx - 20, 40, 41, 4, R, 2, { hi: 2 }); for (let j = -3; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j + 0.5); if (d > 2.6) continue; img.px(cx + i, 38 + j, d < 1.2 ? DP[0] : R[i > 0 ? 4 : 2]); }
  for (const sx of [cx - 20, cx + 18]) { K.box(img, sx, 44, 3, ty - 44, R, 2, { hi: 0, lo: 0 }); K.rivet(img, sx, 44, R, 3); }
  // the bowl: rows from the rim down, wide at the top and rounded under, banded across (lit east), a lap seam round it and down the west
  for (let y = rim; y <= bot; y++) { const v = (y - rim) / (bot - rim), hw = 16 - v * 3 - (v > 0.75 ? ((v - 0.75) / 0.25) ** 2 * 7 : 0), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (x1 - x0); img.px(x, y, R[K.clamp(3 + K.metalTone(u) - (y === bot ? 1 : 0), 0, 4)]); } }
  for (let x = cx - 14; x < cx + 14; x++) img.px(x, rim + 9, R[x > cx + 6 ? 4 : 1]); for (const dx of [-11, -3, 8]) K.rivet(img, cx + dx, rim + 7, R, 2);
  for (let y = rim + 3; y < bot - 3; y++) img.px(cx - 8, y, R[1]);
  // the refractory rim: a thick buff band over the shell's top, the lining's dark inside beyond it
  for (let j = 1; j <= 4; j++) for (let x = cx - 17; x <= cx + 16; x++) img.px(x, rim - j, BF[K.clamp((x > cx + 6 ? 2 : 1) + (j >= 3 ? 1 : 0) - (j === 1 ? 1 : 0) + (x < cx - 13 ? -1 : 0), 0, 3)]);
  for (let x = cx - 12; x <= cx + 11; x++) img.px(x, rim - 5, x > cx + 7 ? BF[1] : DP[0]); for (let x = cx - 9; x <= cx + 8; x++) img.px(x, rim - 6, BF[0]);
  // the pouring lip: a lined beak out of the east rim, its throat crusted with dull bronze
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9 - j; i++) img.px(cx + 16 + i, rim - 5 - Math.round(i * 0.5) + j, j === 0 ? BF[3] : j === 1 ? BF[1] : R[i > 4 - j ? 4 : 2]);
  for (const [x, y] of [[cx + 15, rim - 6], [cx + 17, rim - 6], [cx + 19, rim - 7], [cx + 20, rim - 7]]) img.px(x, y, BZ[2]);
  // the trunnions: bosses on both sides, pins through the arms
  for (const sx of [cx - 19, cx + 19]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(sx + i, ty + j, R[(i - j) > 2 ? 4 : (i - j) < -2 ? 1 : i * i + j * j < 2 ? 1 : 3]);
  // the tilt gear on the west: a worm box bolted to the arm and its hand wheel, face-on, four spokes, a grip on its rim
  K.box(img, cx - 27, ty - 4, 6, 9, R, 2, { hi: 1 }); K.nut(img, cx - 26, ty - 2, R, 3);
  K.bar(img, cx - 25, ty + 4, cx - 30, ty + 11, 2, R, 3); K.wheel(img, cx - 31, ty + 12, 6.5, { R, b: 3, rw: 2, spokes: 4, sw: 1, hub: 1.5 }); K.rc(img, cx - 38, ty + 11, 2, 3, WD[4]);
  // rust run from the lap, burnt sand on the bottom
  for (let k = 0; k < 4; k++) img.px(cx + 4, rim + 10 + k, K.Z.rust[k < 2 ? 1 : 0]); for (let x = cx - 9; x < cx + 9; x++) if (H(x >> 1, 7, 3) > 0.5) over(img, x, bot - 1, SA[1]);
});

export const ITEMS = [
  item('sc_crane_ball', 'Crane hook and ball', 'ceil', craneBall),
  item('sc_spreader', 'Lifting beam', 'ceil', spreader),
  item('sc_tackle', 'Tackle of oak blocks', 'ceil', tackle),
  item('sc_smoke_hood', 'Smoke hood over a hearth', 'ceil', smokeHood),
  item('sc_test_bell', 'Test bell on its headstock', 'ceil', testBell),
  item('sc_core_shelf', 'Drying shelf on ropes', 'ceil', coreShelf),
  item('sc_crane_ladle', 'Crane ladle on its bail', 'ceil', craneLadle),
];
