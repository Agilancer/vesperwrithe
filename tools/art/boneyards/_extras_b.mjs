// The Bone Yards extras B: trims (roster in _extras_a.mjs). Openings are measured inside the jambs: a doorway 42 x 72, never a leaf.
import { ex, hl, vl, rc, on, box, shape, bx, cy, ba, post, beam, pole, rivet, ring, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate, turf, sod,
  H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, BN, DT, RU, GB, RB } from './_extras_kit.mjs';

// ---- the doorway: freestone jambs in long and short blocks with an inner chamfer, a four-centred arch of voussoirs over a 42 x 72 opening,
// knapped-flint spandrels, a square label (hood-mould) over the head with its stops; plinth blocks at the feet. Frame only: the opening is empty.
const doorFrame = (img) => {
  const W = 64, yb = 87, ox = 11, ow = 42, cx = ox + ow / 2, spring = yb - 62;            // jambs 62 straight, the arch rises 10 to its apex at 72
  const archY = (x) => { const d = Math.abs(x + 0.5 - cx); if (d > 21) return spring; if (d > 13) { const u = (d - 13) / 8; return spring - Math.round(8 * Math.sqrt(Math.max(0, 1 - u * u))); } return spring - 8 - Math.round((13 - d) / 13 * 2); };
  // spandrels of flint between the label and the arch ring, then the label
  flintWall(img, 3, 7, 58, 20, { ch: 5, seed: 8, nw: 3, nwr: 3, mortar: 1 });
  // the jambs: long and short blocks alternating into the wall, a chamfer line inside each
  for (const side of [0, 1]) { const x0 = side ? ox + ow : 3; for (let k = 0, y = spring; y < yb - 6; k++, y += 8) { const long = k % 2 === 0, w = long ? 8 : 6, xx = side ? x0 : x0 + (8 - w), hh = Math.min(8, yb - 6 - y); ashlar(img, xx, y, w, hh, { b: 2, seed: k + side * 7 }); hl(img, xx, y + hh - 1, w, LM[0]); }
    vl(img, side ? ox + ow : ox - 1, spring, yb - 6 - spring, side ? LM[3] : LM[1]); vl(img, side ? ox + ow + 1 : ox - 2, spring, yb - 6 - spring, LM[2]);
    ashlar(img, side ? ox + ow - 1 : 2, yb - 6, 11, 6, { b: 1, seed: 30 + side }); }
  // the arch ring: voussoirs following the curve, 6 thick, joints radiating; clear the opening under it
  for (let x = 3; x < 61; x++) { const ay = archY(Math.max(ox, Math.min(ox + ow - 1, x))); for (let y = ay - 7; y < ay; y++) { if (y < 7 || (x < ox - 8 || x > ox + ow + 7)) continue; const a = Math.atan2(x + 0.5 - cx, spring + 14 - y), k = Math.floor(a / 0.16), seam = ((a / 0.16) % 1 + 1) % 1 < 0.12;
      img.px(x, y, seam ? LM[0] : LM[cl(2 + (y === ay - 7 ? 1 : 0) + (x > cx + 6 ? 1 : 0) - (y === ay - 1 ? 1 : 0) + (H(k, 2, 3) > 0.7 ? -1 : 0), 0, 4)]); } }
  for (let x = ox; x < ox + ow; x++) for (let y = archY(x); y < yb; y++) img.px(x, y, 0);
  for (let x = ox; x < ox + ow; x++) img.px(x, archY(x), LM[x > cx ? 3 : 1]);
  // the label: a square hood-mould over the head, returned down at each end to a block stop
  ashlar(img, 1, 3, 62, 4, { b: 2, hi: 2, tool: false }); hl(img, 2, 6, 60, LM[0]);
  for (const x of [1, 59]) { rc(img, x, 7, 4, 10, LM[x > 30 ? 3 : 1]); vl(img, x + (x > 30 ? 3 : 0), 7, 10, LM[x > 30 ? 4 : 0]); box(img, x - 1, 17, 6, 4, LM, 2, { hi: 1 }); }
  // weather: lime washed down from the label, a dark drip line under it
  for (const [x, l] of [[14, 6], [46, 8]]) limeRun(img, x, 8, l, LM[2]); };

// ---- a chapel string course: a moulded freestone band in lengths, a weathered top, a hollow and a drip groove under it, a carved four-petal
// fleuron on every other block, rain marks under the joints
const stringCourse = (img) => {
  for (let x = 0; x < 72; x++) { img.px(x, 0, LM[x > 8 ? 4 : 3]); img.px(x, 1, LM[3]); img.px(x, 2, LM[2]); img.px(x, 3, LM[2]); img.px(x, 4, LM[1]); img.px(x, 5, LM[0]); img.px(x, 6, LM[1]); img.px(x, 7, LM[0]); }
  for (const x of [0, 24, 48]) { vl(img, x, 1, 7, LM[0]); }
  for (const fx of [12, 60]) { img.px(fx, 2, LM[4]); img.px(fx + 1, 2, LM[3]); img.px(fx - 1, 3, LM[3]); img.px(fx + 2, 3, LM[4]); img.px(fx, 4, LM[1]); img.px(fx + 1, 4, LM[2]); img.px(fx, 3, LM[0]); img.px(fx + 1, 3, LM[1]); }
  for (const [x, l] of [[24, 5], [48, 3], [31, 2]]) for (let j = 0; j < l; j++) img.px(x, 8 + j, LM[0]); };

// ---- the end of a wall's coping against a gate pier: the coping run (a weathered top, a drip), the pier's cap stone and a ball finial on a neck
const copingBall = (img) => {
  ashlar(img, 0, 24, 20, 5, { b: 2, hi: 2, tool: false }); hl(img, 0, 28, 20, LM[0]); for (let x = 0; x < 20; x++) img.px(x, 29, LM[1]); vl(img, 10, 25, 3, LM[0]);
  flintWall(img, 0, 30, 20, 6, { ch: 6, seed: 4, nw: 4, nwr: 3 });
  ashlar(img, 18, 30, 16, 6, { b: 2, seed: 2 }); ashlar(img, 16, 23, 20, 7, { b: 2, hi: 2, seed: 3 }); hl(img, 17, 29, 18, LM[0]); rc(img, 18, 21, 16, 2, LM[2]); hl(img, 18, 21, 16, LM[3]);
  shape(img, (s) => { s.rect(21, 18, 10, 3, 1); s.turn(26, [[14, 2], [17, 3]], 2); s.ell(26, 8, 6, 6, 3); }, { 1: bx(LM, 2, { hi: 1 }), 2: cy(LM, 2), 3: { R: LM, b: 2, mode: 'ball' } });
  for (const [x, y] of [[22, 6], [23, 5]]) img.px(x, y, LM[1]); };

// ---- a lych-gate bargeboard: two carved oak boards meeting at the gable apex, a wavy lower edge pierced with quatrefoils, a king-post finial
// above the apex and a turned knob under it; the grain runs along each board
const bargeboard = (img) => {
  const cx = 46, top = 8, slope = 0.5, bw = 7;
  for (let x = 1; x < 91; x++) { const d = Math.abs(x + 0.5 - cx), yTop = Math.round(top + d * slope), wav = Math.round(1.2 * Math.sin(d * 0.42)), under = yTop + bw + wav;
    for (let y = yTop; y <= under; y++) { const j = y - yTop, lit = x > cx; let t = j === 0 ? 4 : j === 1 ? 3 : y === under ? 1 : 2; if (lit && j === 0) t = 5; if (H(Math.floor((x + (lit ? -y : y) * 2) / 6), j, 4) > 0.86 && j > 1 && y < under) t -= 1; img.px(x, y, WD[t]); } }
  for (const d of [12, 24, 36]) for (const s of [-1, 1]) { const qx = Math.round(cx + s * d), qy = Math.round(top + d * slope) + 4; for (const [i, j] of [[0, -1], [-1, 0], [1, 0], [0, 1], [0, 0]]) img.px(qx + i, qy + j, j === 0 && i === 0 ? WD[1] : DP[1]); }
  post(img, cx - 2, 0, 5, 12, WD, 3, { seed: 3 }); for (const [i, j] of [[-1, 0], [0, -1], [1, -1], [2, -1], [3, 0]]) img.px(cx - 1 + i, j + 1, WD[4]);
  shape(img, (s) => s.turn(cx + 0.5, [[16, 2.5], [18, 3], [20, 2], [21, 1.5], [23, 2.5], [25, 2.5], [26, 1]], 1), { 1: cy(WD, 3) });
  for (const x of [10, 82]) rivet(img, x, Math.round(top + Math.abs(x - cx) * slope) + 2, I, 2); };

// ---- a grave-kerb corner: the end of a freestone kerb run with a moulded top, met by a corner block with a pyramid cap; an iron cramp across
// the joint, rust from it, moss in the angle
const kerbCorner = (img) => {
  ashlar(img, 1, 6, 22, 6, { b: 2, hi: 2, seed: 5 }); hl(img, 1, 8, 22, LM[1]); letters(img, 3, 9, 16, [12], LM, 2, { lh: 2, seed: 9 });
  ashlar(img, 22, 4, 9, 8, { b: 2, seed: 7 }); for (let j = 0; j < 3; j++) hl(img, 23 + j, 3 - j, 7 - j * 2, LM[j === 2 ? 4 : 3]);
  rc(img, 19, 6, 6, 1, I[3]); img.px(19, 7, I[2]); img.px(24, 7, I[3]); rust(img, 20, 7, 4); rust(img, 23, 8, 3);
  for (const [x, y] of [[20, 10], [21, 9]]) { img.px(x, y, GR[2]); img.px(x + 1, y, GR[1]); } hl(img, 0, 11, 32, GR[1]); };

// ---- a lettered lintel: a long freestone block with eared ends, a sunk panel of two incised lines and a date, a carved hourglass at its heart
const letteredLintel = (img) => {
  ashlar(img, 1, 2, 70, 12, { b: 2, hi: 2, seed: 4 }); for (const x of [1, 63]) { ashlar(img, x, 0, 8, 2, { b: 2, hi: 1, tool: false }); }
  rc(img, 9, 4, 54, 8, LM[1]); hl(img, 9, 4, 54, LM[0]); vl(img, 9, 4, 8, LM[0]); hl(img, 9, 11, 54, LM[3]); vl(img, 62, 5, 7, LM[3]);
  letters(img, 11, 6, 20, [20, 14], LM, 2, { lh: 3, seed: 3 }); letters(img, 41, 6, 20, [18, 16], LM, 2, { lh: 3, seed: 8 });
  for (let j = 0; j < 7; j++) { const hw = Math.abs(j - 3) < 1 ? 0 : Math.abs(j - 3) - 1; for (let i = -hw; i <= hw; i++) img.px(36 + i, 5 + j, LM[i === hw ? 3 : 2]); } hl(img, 33, 4, 7, LM[3]); hl(img, 33, 12, 7, LM[2]);
  for (const [x, l] of [[18, 3], [52, 4]]) for (let j = 0; j < l; j++) on(img, x, 13 - j + l, LM[0]); };

export const ITEMS = [
  ex('ex_door_frame_flint', 'A doorway frame of freestone and knapped flint: long-and-short jambs with an inner chamfer, a four-centred arch of voussoirs (opening 42 x 72 inside, frame only), flint spandrels under a square label with block stops; plinth blocks at the feet', 'floor', 64, 88, doorFrame),
  ex('ex_string_course', 'A chapel string course: a moulded freestone band in 24 px lengths, weathered top, hollow and drip groove, a four-petal fleuron carved on every other block, rain marks under the joints', 'wall', 72, 12, stringCourse),
  ex('ex_coping_ball', 'The end of a wall\'s coping against a gate pier: the coping run over a course of flint, the pier\'s cap stone and a ball finial on a turned neck', 'wall', 36, 36, copingBall),
  ex('ex_lych_bargeboard', 'A lych-gate bargeboard: two carved oak boards meeting at the gable, a wavy lower edge pierced with quatrefoils, grain along each board, a king-post finial above and a turned knob under the apex', 'wall', 92, 30, bargeboard),
  ex('ex_kerb_corner', 'A grave-kerb corner: a lettered freestone kerb run met by a corner block with a pyramid cap, an iron cramp across the joint with its rust, moss in the angle', 'floor', 32, 12, kerbCorner),
  ex('ex_lettered_lintel', 'A lettered freestone lintel with eared ends: a sunk panel of two incised lines either side of a carved hourglass', 'wall', 72, 16, letteredLintel),
];
