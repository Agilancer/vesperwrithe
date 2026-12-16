// Drowned Wharf extras, part b: trims (roster in _extras_a.mjs). Built of what a wharf has to hand: a doorway framed with ship's knees under a
// salvaged yard, a bull rail on chocks, the bullnosed end of a quay coping, a stern taffrail set up as a balustrade, a ship's wale spiked to a wall.
import { D, H, cl, idx, cylTone, fender, crampJoints, BN, LF, FS, WT, TAR, BLE, CL, IR, RU, RB, RG, ST, BZ, E, hl, vl, rc, over, timber, spar, strap, bolt, weep, quay, cramp,
  weed, barnacles, tideGreen } from './_extras_kit.mjs';
const LM = E.limeH;

// a grown ship's knee: the vertical arm against a jamb's outer face, the horizontal arm under the lintel, the throat a quarter ellipse.
// jx: the column next to the jamb; side -1 the arm runs west, +1 east; hb..ht its heights (y = Y(h)); grain follows the curve.
function knee(img, Y, jx, side, hb, ht, seed) { const L = 17, aw = 7, ah = 7, R = 8;
  const inside = (x, h) => { const ax = (x - jx) * side, ad = ht - h; if (ax < 0 || ax >= L || h < hb || h > ht) return false;
    const awE = aw - Math.max(0, (hb + 5 - h)) * 0.6, ahE = ah - Math.max(0, ax - (L - 6)) * 0.6;            // the arms' ends taper
    if (ax < awE || ad < ahE) return true; const cx = aw + R, cd = ah + R; return ax < cx && ad < cd && Math.hypot(ax - cx, ad - cd) > R; };
  const dist = (x, h) => { const ax = (x - jx) * side, ad = ht - h; return Math.hypot(ax - (aw + R), ad - (ah + R)); };
  for (let h = hb; h <= ht; h++) for (let k = 0; k < L; k++) { const x = jx + side * k; if (!inside(x, h)) continue;
    const ax = k, ad = ht - h, gd = Math.min(Math.hypot(ax - (aw + R), ad - (ah + R)) - R, ax < aw + R ? 99 : 99), along = ax < aw && ad > ah + R ? aw - ax : ad < ah && ax > aw + R ? ah - ad : (dist(x, h) - R);
    let t = 3; const g = Math.floor(along * 1.2 + H(Math.floor((ax + ad) / 7), seed, 2) * 1.4); if (g % 4 === 1 && H(g, seed, 7) > 0.3) t = 2;
    // the throat face: normal toward the hollow; lit where it turns to the east, in shadow where it looks down
    const edge = !inside(x + side, h) || !inside(x, h - 1);
    if (edge) { const nx = side * (ax - (aw + R) > -R ? 1 : 0.2), cx0 = aw + R, cd0 = ah + R, vx = (cx0 - ax) * side, vd = -(cd0 - ad), n = Math.hypot(vx, vd) || 1, dot = (vx * 0.6 + vd * 0.8) / n; t = 3 + (dot > 0.3 ? 2 : dot > 0 ? 1 : dot < -0.45 ? -2 : -1); void nx; }
    if (k === 0) t = Math.min(t, 1);                                      // the joint against the jamb
    if (h === ht) t = 0;                                                  // the lintel's shadow
    img.px(x, Y(h), idx(TAR, t)); }
  // a through-bolt in each arm (nut), a pale oak peg where an old treenail was cut flush
  bolt(img, jx + side * 3 - (side > 0 ? 2 : 0), Y(hb + 9), { nut: true }); bolt(img, jx + side * 12 - (side > 0 ? 2 : 0), Y(ht - 3), { nut: true });
  const pg = jx + side * 4; if (inside(pg, ht - 14)) { img.px(pg, Y(ht - 14), RB[1]); img.px(pg + 1, Y(ht - 14), RB[2]); } }

// ---- the knee door frame: two tarred jambs on padstones, a salvaged yard laid across as the lintel, a grown knee under each end of it outside
// the jambs (the opening stays 42 x 72 clear). The tide has had the foot of it.
const kneeFrame = (img) => { const W = 92, HH = 84, Y = (h) => HH - 1 - h;
  // padstones
  quay(img, 13, Y(3), 12, 4, { ch: 4, bw: 12, seed: 3 }); quay(img, 67, Y(3), 12, 4, { ch: 4, bw: 12, seed: 5 });
  // jambs
  timber(img, 17, Y(71), 8, 68, TAR, 3, { seed: 11, checks: 4 }); timber(img, 67, Y(71), 8, 68, TAR, 3, { seed: 12, checks: 5 });
  // knees outside the jambs
  knee(img, Y, 16, -1, 38, 71, 3); knee(img, Y, 75, 1, 40, 71, 8);
  // the lintel: a yard, round, iron-banded over each knee; its old sheave slot with the dead sheave still in it
  spar(img, 0, Y(83), W, 12, TAR, 2, { seed: 4 }); for (let x = 0; x < W; x++) { const r = H(x >> 2, 9, 5); img.px(x, Y(83), r < 0.2 ? TAR[4] : r > 0.75 ? TAR[6] : TAR[5]); }
  vl(img, 0, Y(82), 10, TAR[1]); vl(img, W - 1, Y(82), 10, TAR[3]);
  for (const bx of [5, 84]) { strap(img, bx, Y(83), 3, 12, { b: 2 }); img.px(bx + 1, Y(78), IR[5]); }
  for (let y = Y(81); y <= Y(74); y++) for (let x = 37; x <= 54; x++) { const cy = (Y(81) + Y(74) + 1) / 2, dy = y + 0.5 - cy, dx = Math.max(0, Math.abs(x + 0.5 - 46) - 5); if (Math.hypot(dx, dy) < 4.1) img.px(x, y, TAR[0]); }
  for (let y = Y(81); y <= Y(74); y++) for (let x = 41; x <= 51; x++) { const dx = x + 0.5 - 46, dy = y + 0.5 - (Y(81) + Y(74) + 1) / 2, r = Math.hypot(dx, dy); if (r < 3.6) img.px(x, y, r < 1.1 ? IR[2] : r > 2.7 ? (dx - dy > 1 ? BZ[3] : dx - dy > -1.5 ? BZ[2] : BZ[0]) : BZ[1]); }
  img.px(46, Y(78), IR[4]); for (let x = 39; x <= 52; x++) if (img.get(x, Y(82)) !== TAR[0]) img.px(x, Y(82), TAR[2]);
  for (const x of [22, 30, 61, 69]) { img.px(x, Y(78), TAR[0]); img.px(x + 1, Y(78), TAR[0]); img.px(x + 1, Y(79), TAR[3]); }
  // the lintel's shadow on the jambs' heads
  for (const x0 of [17, 67]) hl(img, x0, Y(71), 8, TAR[0]);
  // a catch tally chalked on the east jamb, a rope-burn groove worn into the west one at the height of a warp
  for (let k = 0; k < 4; k++) vl(img, 69 + k, Y(48), 5, LM[k % 2 ? 1 : 2]); for (let k = 0; k < 5; k++) img.px(68 + k, Y(45) - (k >> 1), LM[2]);
  for (let k = 0; k < 3; k++) vl(img, 69 + k, Y(40), 5, LM[1]);
  for (let i = 0; i < 8; i++) { img.px(17 + i, Y(33), TAR[0]); img.px(17 + i, Y(32), i > 4 ? TAR[5] : TAR[4]); }
  // iron bands on the jambs where the knees' bolts come through
  strap(img, 17, Y(56), 8, 3, { b: 2 }); strap(img, 67, Y(58), 8, 3, { b: 2, rust: [[2, 3, 5]] });
  // the tide's line on the jambs and pads: green below, weed at the line, barnacles dim and few
  tideGreen(img, 0, Y(14), W, 15); weed(img, 17, 25, Y(14), 4, { seed: 3, gap: 0.3 }); weed(img, 67, 75, Y(14), 5, { seed: 8, gap: 0.3 });
  barnacles(img, 17, Y(10), 8, 7, { seed: 2, n: 2, dim: true }); barnacles(img, 67, Y(9), 8, 6, { seed: 6, n: 2, dim: true });
  for (const x0 of [17, 67]) for (let i = 0; i < 8; i++) img.px(x0 + i, Y(15), BN[1]); };

// ---- a bull rail: a tarred baulk laid on oak chocks along the quay lip (gaps between for the water), bolted down; warps have chafed its top
// pale in one run and worn grooves; a woven rope fender hangs over it on a lanyard.
const bullRail = (img) => { const W = 64, HH = 16, Y = (h) => HH - 1 - h;
  for (const cx of [2, 20, 38, 56]) { timber(img, cx, Y(4), 7, 5, TAR, 2, { seed: cx, top: false, checks: 0 }); hl(img, cx, Y(4), 7, TAR[0]); }
  timber(img, 0, Y(13), W, 9, TAR, 3, { seed: 6, checks: 4 });
  for (let x = 13; x < 35; x++) { const e = Math.min(x - 13, 34 - x); img.px(x, Y(13), e < 3 ? TAR[4] : RB[2]); if (e > 2) img.px(x, Y(12), e < 6 ? TAR[3] : RB[0]); }
  for (const gx of [20, 27]) { img.px(gx, Y(13), TAR[1]); img.px(gx + 1, Y(13), TAR[2]); img.px(gx, Y(12), TAR[0]); }
  for (const cx of [2, 20, 38]) { bolt(img, cx + 2, Y(9), { nut: true }); weep(img, cx + 3, Y(6), 4); }
  // the fender: a woven pudding of old rope, rounded, on a lanyard over the rail
  const fx = 45, fw = 11; for (let h = 2; h <= 11; h++) { const v = (h - 2) / 9, inset = v < 0.15 || v > 0.9 ? 1 : 0; for (let i = inset; i < fw - inset; i++) { const u = (i + 0.5) / fw, x = fx + i, wv = ((x + h) >> 1) % 2 === 0 ? 0 : -1;
    img.px(x, Y(h), idx(RG, 2 + cylTone(u) + wv + (h === 11 ? 1 : 0))); } }
  for (let i = 1; i < fw - 1; i++) { img.px(fx + i, Y(7), RG[1]); }
  for (const lx of [fx + 3, fx + 7]) { vl(img, lx, Y(15), 4, RG[3]); img.px(lx + 1, Y(15), RG[4]); }
  hl(img, fx + 3, Y(15), 5, RG[3]); hl(img, fx + 4, Y(15), 3, RG[4]); };

// ---- the bullnosed end of a quay coping: a long granite coping stone over a course of ashlar stepped back under it; the nose rounded in plan,
// so its last span turns to the moon; two grooves worn into the arris by warps; tide-green low down, a cramp over the coping joint.
const copingEnd = (img) => { const W = 34, HH = 18, Y = (h) => HH - 1 - h;
  const cj = quay(img, 0, Y(9), 31, 10, { ch: 10, bw: 17, seed: 7 });
  for (let h = 10; h <= 17; h++) for (let x = 0; x < W; x++) { const u = x - (W - 9); let t = 3; if (u > 0) t += u > 6 ? 2 : u > 3 ? 1 : 0; if (x === W - 1) t = 2;
    if (h === 17) t += 2; else if (h === 16) t += 1; else if (h === 10) t -= 1; if (x === 14 && h < 17) t = 1; if (H(x >> 2, h >> 1, 3) > 0.88 && h < 16 && u < 1) t -= 1; img.px(x, Y(h), idx(ST, t)); }
  hl(img, 0, Y(9), 31, ST[0]); img.px(W - 1, Y(17), ST[3]);
  for (const gx of [23, 28]) { img.px(gx, Y(17), ST[0]); img.px(gx + 1, Y(17), ST[0]); img.px(gx, Y(16), ST[1]); img.px(gx + 1, Y(16), ST[3]); }
  cramp(img, 11, Y(17), 7);
  // an oak fender block bolted to the course under the nose, a cramp across the course's joint
  fender(img, 22, Y(8), 5, 8, { seed: 3, straps: [Y(7)], chafe: [Y(6), Y(1)] }); for (const j of cj) if (j[0] < 20) cramp(img, j[0] - 3, j[1] + 3, 6); };

// ---- a stern taffrail set up as a balustrade: a tarred moulded cap and foot rail, bleached turned balusters (one gone, one snapped off), a
// carved scallop shell in a panel at the middle, where the ship's name once was.
function baluster(img, cx, y0, y1, o = {}) { const h = y1 - y0 + 1, top = o.snap ?? 1;
  const prof = (v) => v < 0.1 ? 2.6 : v < 0.16 ? 2.1 : v < 0.22 ? 1.6 : v < 0.52 ? 1.6 + Math.sin((v - 0.22) / 0.3 * Math.PI) * 1.1 : v < 0.66 ? 1.1 : v < 0.72 ? 2.1 : v < 0.88 ? 1.3 : 2.6;
  for (let j = 0; j < h; j++) { const v = 1 - (j + 0.5) / h; if (v > top) continue; const hw = prof(v); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 3 + cylTone(u);
    if (prof(v + 1 / h) < hw - 0.3) t += 1; if (prof(v - 1 / h) < hw - 0.3) t -= 1; img.px(x, y0 + j, idx(BLE, t)); } }
  if (top < 1) { const yj = y0 + Math.ceil((1 - top) * h); hl(img, cx - 1, yj, 2, BLE[1]); img.px(cx, yj, BLE[3]); img.px(cx - 1, yj - 1, BLE[2]); } }
const taffrail = (img) => { const W = 96, HH = 26, Y = (h) => HH - 1 - h;
  timber(img, 0, Y(3), W, 4, TAR, 3, { seed: 2, checks: 2 });
  for (let k = 0; k < 12; k++) { const cx = 4 + k * 8; if (k === 5 || k === 6 || k === 2) continue; baluster(img, cx, Y(19), Y(4), { snap: k === 9 ? 0.45 : 1 }); if (k === 9) { baluster(img, cx, Y(19), Y(16)); } }
  // the gap where one was: its mortises in both rails
  rc(img, 19, Y(4), 2, 1, TAR[0]); rc(img, 19, Y(20), 2, 1, TAR[0]);
  // the shell panel
  const px0 = 40, pw = 17; timber(img, px0, Y(19), pw, 16, TAR, 2, { seed: 9, checks: 0, top: false, vert: false });
  for (let y = Y(18); y <= Y(5); y++) for (let x = px0 + 1; x < px0 + pw - 1; x++) { const cx = px0 + pw / 2, by = Y(6) + 0.5, dx = x + 0.5 - cx, dy = by - (y + 0.5), r = Math.hypot(dx * 0.95, dy), a = Math.atan2(dx, dy);
    if (dy < -0.5 || r > 7.4) continue; const rib = Math.floor((a + Math.PI / 2) / Math.PI * 9), edge = Math.abs(((a + Math.PI / 2) / Math.PI * 9) - rib - 0.5) > 0.36; let t = 3 + (dx > 0 ? 1 : 0) + (r > 6.4 ? 1 : 0); if (edge) t -= 2; if (r < 1.6) t = 2; img.px(x, y, idx(BLE, t)); }
  for (let x = px0 + 4; x < px0 + pw - 4; x++) { img.px(x, Y(5), BLE[x > px0 + pw / 2 ? 2 : 1]); } rc(img, px0 + 6, Y(5) + 1, 5, 1, BLE[1]);
  // under-rail, the cap's bead and shadow, the cap rail (round, tar sheen)
  timber(img, 0, Y(20), W, 1, TAR, 2, { top: false, checks: 0 }); hl(img, 0, Y(21), W, TAR[0]);
  spar(img, 0, Y(25), W, 4, TAR, 2, { seed: 5 }); for (let x = 0; x < W; x++) { const r = H(x >> 2, 3, 5); img.px(x, Y(25), r < 0.2 ? TAR[4] : r > 0.7 ? TAR[6] : TAR[5]); }
  for (const x of [0]) { vl(img, x, Y(25), 4, TAR[1]); } for (const bx of [27, 75]) { bolt(img, bx, Y(2)); } };

// ---- a ship's wale spiked along a wall as a rubbing rail: a heavy tarred strake with a rounded top and a bead under it, square spike heads
// weeping rust, an iron chafe plate where the carts rub, a horn cleat with a rope's turns on it, and a mooring ring on its staple.
const waleStrake = (img) => { const W = 96;
  for (let y = 0; y < 10; y++) for (let x = 0; x < W; x++) { let t = y === 0 ? 5 : y === 1 ? 4 : y < 8 ? 3 : y === 8 ? 0 : 2; if (y > 1 && y < 8 && H(Math.floor((x + H(y, 2, 4) * 9) / 6), y, 4) < 0.16) t -= 1; if (x === W - 1 && y > 0) t = Math.max(t, 4); if (x === 0) t = Math.min(t, 2);
    img.px(x, y, y === 0 ? (H(x >> 2, 1, 7) > 0.72 ? TAR[6] : H(x >> 2, 2, 7) < 0.18 ? TAR[4] : TAR[5]) : idx(TAR, t)); }
  for (let x = 6; x < W; x += 12) { if (x > 30 && x < 48) continue; img.px(x, 4, IR[2]); img.px(x + 1, 4, IR[4]); img.px(x, 5, IR[1]); img.px(x + 1, 5, IR[2]); img.px(x, 6, RU[1]); img.px(x + 1, 6, RU[0]);
    const l = 2 + Math.floor(H(x, 3, 3) * 4); for (let j = 0; j < l; j++) img.px(x + (j > 2 ? 1 : 0), 10 + j, j < 2 ? RU[1] : RU[0]); }
  rc(img, 32, 1, 15, 7, IR[2]); hl(img, 32, 1, 15, IR[4]); vl(img, 46, 1, 7, IR[3]); hl(img, 32, 7, 15, IR[1]); for (const bx of [34, 43]) { img.px(bx, 3, IR[5]); img.px(bx, 4, IR[1]); img.px(bx, 6, IR[4]); }
  for (let x = 35; x < 42; x++) img.px(x, 5, x % 3 ? IR[3] : IR[1]); weep(img, 39, 8, 3);
  // horn cleat on the top: two horns on a waisted body, three turns of a rope and its tail hanging
  for (const [i, j, c] of [[0, 0, 3], [1, 0, 4], [2, 0, 5], [7, 0, 4], [8, 0, 5], [9, 0, 6], [10, 0, 5], [1, 1, 3], [2, 1, 4], [3, 1, 4], [4, 1, 4], [5, 1, 4], [6, 1, 4], [7, 1, 4], [8, 1, 5], [9, 1, 4],
    [3, 2, 2], [4, 2, 3], [5, 2, 3], [6, 2, 3], [7, 2, 3]]) img.px(12 + i, j, idx(TAR, c));
  for (const [x, c] of [[15, 3], [17, 4], [19, 3]]) { vl(img, x, 0, 3, RG[c]); img.px(x + 1, 0, RG[c + 1]); img.px(x + 1, 1, RG[c]); img.px(x + 1, 2, RG[c - 1]); }
  for (let j = 3; j < 16; j++) { const x = 21 + (j > 9 ? 1 : 0); img.px(x, j, RG[j % 3 === 0 ? 2 : 3]); img.px(x + 1, j, RG[j % 3 === 0 ? 3 : 4]); } img.px(21 + 1, 16, RG[2]);
  // the mooring ring on its staple
  rc(img, 70, 4, 4, 3, IR[2]); hl(img, 70, 4, 4, IR[4]); img.px(73, 5, IR[3]);
  for (let y = 7; y < 18; y++) for (let x = 66; x < 78; x++) { const dx = x + 0.5 - 72, dy = y + 0.5 - 12, r = Math.hypot(dx, dy); if (r >= 3.3 && r < 5.4) { const lit = dx - dy; img.px(x, y, r < 4.4 ? (lit > 2 ? IR[3] : lit > -2 ? IR[2] : IR[1]) : (lit > 3 ? IR[4] : lit > -1 ? IR[3] : IR[1])); } } };

export const ITEMS = [
  D('ex_knee_door_frame', 'A doorway framed with ship\'s knees: tarred jambs on padstones, a salvaged yard for the lintel with its dead sheave still in its slot, a grown knee under each end of it outside the jambs; 42 x 72 clear, tide-green at the foot', 'floor', 92, 84, kneeFrame),
  D('ex_bull_rail', 'A tarred bull rail on oak chocks along the quay lip, bolted down, its top chafed pale and grooved by warps, a woven fender over it', 'floor', 64, 16, bullRail),
  D('ex_coping_end', 'The bullnosed end of a granite quay coping over a stepped-back course of ashlar, warp grooves worn in its arris, a cramp over each joint, an oak fender block under the nose', 'floor', 34, 18, copingEnd),
  D('ex_taffrail_balustrade', 'A ship\'s stern taffrail set up as a balustrade: tarred cap and foot rails, bleached turned balusters (one gone, one snapped), a carved scallop in the name panel', 'floor', 96, 26, taffrail),
  D('ex_wale_strake', 'A ship\'s wale spiked along a wall as a rubbing rail: rounded top, a bead under it, rusting spike heads, an iron chafe plate, a horn cleat with a rope\'s turns, a mooring ring', 'wall', 96, 18, waleStrake),
];
