// The Bone Yards extras B: trims (roster in _extras_a.mjs). Openings are measured inside the jambs: a doorway 42 x 72, never a leaf.
import { ex, hl, vl, rc, on, box, shape, bx, cy, ba, post, beam, pole, rivet, ring, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate, turf, sod,
  H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, LD, BN, DT, RU, GB, RB } from './_extras_kit.mjs';

// ---- the doorway: freestone jambs in long and short blocks with an inner chamfer, a four-centred arch of voussoirs over a 42 x 72 clear
// opening (cut 44 wide: the outline takes a pixel each side), springing at 72 and rising to a crown at 80; knapped-flint spandrels, a square label
// (hood-mould) over the head with block stops, plinth blocks at the feet standing outside the opening. Frame only: the opening is empty.
const doorFrame = (img) => {
  const yb = 97, ox = 11, ow = 44, cx = ox + ow / 2, spring = yb - 72, ring = 7;
  const archY = (x) => { const d = Math.abs(x + 0.5 - cx); if (d > 22) return spring; if (d > 13) { const u = (d - 13) / 9; return spring - 5 * Math.sqrt(Math.max(0, 1 - u * u)); } return spring - 5 - (13 - d) / 13 * 3; };
  const curve = []; for (let k = 0; k <= 240; k++) { const x = ox + ow * k / 240; curve.push([x, archY(x - 0.5)]); }
  const len = [0]; for (let k = 1; k < curve.length; k++) len.push(len[k - 1] + Math.hypot(curve[k][0] - curve[k - 1][0], curve[k][1] - curve[k - 1][1]));
  // spandrels of flint under the label, then the arch ring laid over them
  flintWall(img, 3, 7, 60, spring - 5, { ch: 5, seed: 8, nw: 3, nwr: 3, mortar: 1 });
  for (let y = 7; y <= spring + 1; y++) for (let x = 3; x < 63; x++) { let best = 99, bk = 0; for (let k = 0; k < curve.length; k += 2) { const d = Math.hypot(x + 0.5 - curve[k][0], y + 0.5 - curve[k][1]); if (d < best) { best = d; bk = k; } }
    const inside = x >= ox && x < ox + ow && y + 0.5 >= archY(x); if (inside || best > ring) continue; if (y > spring && (x >= ox - 1 && x <= ox + ow)) continue;
    const sv = len[bk] / 5.6, joint = (sv % 1) < 0.18 && best > 1.2, vk = Math.floor(sv), lit = x > cx + 4 ? 1 : x < cx - 10 ? -1 : 0;
    img.px(x, y, joint ? LD[0] : LD[cl(2 + (best > ring - 1.2 ? 1 : 0) + lit + (H(vk, 3, 5) > 0.75 ? -1 : 0), 0, 4)]); }
  // the jambs: long and short blocks alternating into the wall, the chamfer line inside each
  for (const side of [0, 1]) { const x0 = side ? ox + ow : 3; for (let k = 0, y = spring; y < yb - 6; k++, y += 8) { const long = k % 2 === 0, w = long ? 8 : 6, xx = side ? x0 : x0 + (8 - w), hh = Math.min(8, yb - 6 - y); ashlar(img, xx, y, w, hh, { R: LD, b: 2, seed: k + side * 7 }); hl(img, xx, y + hh - 1, w, LD[0]); }
    vl(img, side ? ox + ow : ox - 1, spring, yb - 6 - spring, side ? LD[3] : LD[1]);
    ashlar(img, side ? ox + ow : 1, yb - 6, 10, 7, { R: LD, b: 1, seed: 30 + side }); }
  for (let x = ox; x < ox + ow; x++) for (let y = Math.ceil(archY(x) - 0.5); y <= yb; y++) img.px(x, y, 0);
  for (let x = ox; x < ox + ow; x++) { const y = Math.ceil(archY(x) - 0.5) - 1; img.px(x, y, LD[x > cx ? 3 : 1]); }
  // the label over the head, returned down at each end to a block stop
  ashlar(img, 1, 3, 64, 4, { R: LD, b: 2, hi: 2, tool: false }); hl(img, 2, 6, 62, LD[0]);
  for (const x of [1, 61]) { rc(img, x, 7, 4, 10, LD[x > 30 ? 3 : 1]); vl(img, x + (x > 30 ? 3 : 0), 7, 10, LD[x > 30 ? 4 : 0]); box(img, x - 1, 17, 6, 4, LD, 2, { hi: 1 }); }
  for (const [x, l] of [[8, 5], [52, 7]]) limeRun(img, x, 8, l, LD[2]); };

// ---- a chapel string course: a moulded freestone band in 24 px lengths: a weathered top, a roll, a flat face, a hollow and a drip lip;
// a four-petal fleuron carved on every other block
const stringCourse = (img) => {
  const prof = [[0, 3], [1, 3], [2, 2], [3, 3], [4, 1], [5, 2], [6, 2], [7, 2], [8, 0], [9, 1]];
  for (let x = 0; x < 72; x++) for (const [y, t] of prof) img.px(x, y, LD[cl(t + (y === 0 && x % 24 > 6 ? 1 : 0) + (y === 3 && x % 24 > 16 ? 1 : 0), 0, 4)]);
  for (const x of [0, 24, 48]) { vl(img, x, 1, 8, LD[0]); }
  for (const fx of [11, 59]) { for (const [i, j, t] of [[0, -2, 3], [1, -2, 4], [-2, 0, 2], [-1, 0, 3], [2, 0, 4], [3, 0, 3], [0, 2, 1], [1, 2, 2], [0, 0, 0], [1, 0, 1], [0, -1, 2], [1, -1, 3], [0, 1, 1], [1, 1, 1]]) img.px(fx + i, 5 + j, LD[t]); }
  };

// ---- the end of a wall's coping: a moulded freestone coping run (lit weathered top, face, throated drip) laid on the wall's top, stopped by a
// raised end block with a projecting cap stone and a ball finial on a turned neck. It sits on whatever wall the room has: no wall of its own
const copingBall = (img) => {
  for (let x = 0; x < 22; x++) { const lit = x > 12; img.px(x, 22, LD[lit ? 4 : 3]); for (let y = 23; y < 26; y++) img.px(x, y, LD[2]); img.px(x, 26, LD[1]); img.px(x, 27, LD[3]); img.px(x, 28, LD[2]); img.px(x, 29, LD[0]); }
  for (const x of [9]) { vl(img, x, 23, 3, LD[0]); vl(img, x, 28, 1, LD[0]); }
  for (const [x, l] of [[4, 3], [15, 2]]) for (let j = 0; j < l; j++) img.px(x, 23 + j, LD[1]);
  ashlar(img, 20, 16, 17, 14, { R: LD, b: 2, seed: 7 }); hl(img, 20, 29, 17, LD[0]); vl(img, 20, 16, 14, LD[1]);
  ashlar(img, 18, 12, 21, 4, { R: LD, b: 2, hi: 2, tool: false }); hl(img, 19, 15, 19, LD[0]);
  shape(img, (s) => { s.turn(28.5, [[9, 2], [11, 3]], 2); s.ell(28.5, 5, 4.5, 4.5, 3); }, { 2: cy(LM, 1), 3: { R: LM, b: 2, mode: 'ball' } });
  for (const [x, l] of [[23, 4], [33, 6]]) limeRun(img, x, 17, l, LD[1]); };

// ---- a lych-gate bargeboard: two carved oak boards meeting at a steep gable, a lower edge cut in rounded scallops and pierced with
// quatrefoils, grain along each board, a king-post finial above the apex and a turned knob under it
const bargeboard = (img) => {
  const cx = 46, top = 9, slope = 0.72, bw = 8;
  for (let x = 1; x < 91; x++) { const d = Math.abs(x + 0.5 - cx), yTop = Math.round(top + d * slope), ph = ((d + 2) % 9) / 9, scal = Math.round(2.2 * Math.sin(ph * Math.PI)), under = yTop + bw + scal;
    for (let y = yTop; y <= under; y++) { const j = y - yTop, lit = x > cx; let t = j === 0 ? 4 : j === 1 ? 3 : y === under ? 1 : 2; if (lit && j < 2) t += 1; if (j === bw - 2) t = 1;
      if (H(Math.floor((x + (lit ? -y : y) * 1.4) / 7), j, 4) > 0.84 && j > 1 && j < bw - 2) t -= 1; img.px(x, y, WD[t]); } }
  for (const d of [9, 18, 27, 36]) for (const sgn of [-1, 1]) { const qx = Math.round(cx + sgn * d), qy = Math.round(top + d * slope) + 4; for (const [i, j] of [[0, -2], [-2, 0], [2, 0], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0], [0, -1], [-1, 0], [1, 0], [0, 1]]) img.px(qx + i, qy + j, (i === 0 && j === 0) ? WD[2] : DP[1]); }
  post(img, cx - 2, 0, 5, 13, WD, 3, { seed: 3 }); hl(img, cx - 3, 0, 7, WD[4]); img.px(cx, 0, WD[5]);
  shape(img, (s) => s.turn(cx + 0.5, [[18, 2.5], [20, 3], [22, 2], [23, 1.5], [25, 2.5], [27, 2.5], [28, 1]], 1), { 1: cy(WD, 3) });
  for (const x of [8, 84]) rivet(img, x, Math.round(top + Math.abs(x - cx) * slope) + 2, I, 2); };

// ---- a grave-kerb corner: the end of a freestone kerb run with a moulded top, met by a corner block with a pyramid cap; an iron cramp across
// the joint, rust from it, moss in the angle
const kerbCorner = (img) => {
  ashlar(img, 1, 6, 22, 6, { R: LD, b: 2, hi: 2, seed: 5 }); hl(img, 1, 8, 22, LD[1]); letters(img, 3, 9, 16, [12], LD, 2, { lh: 2, seed: 9 });
  ashlar(img, 22, 4, 9, 8, { R: LD, b: 2, seed: 7 }); for (let j = 0; j < 3; j++) hl(img, 23 + j, 3 - j, 7 - j * 2, LD[j === 2 ? 4 : 3]);
  hl(img, 19, 5, 5, I[2]); img.px(19, 6, I[1]); img.px(23, 6, I[2]); rust(img, 21, 6, 3);
  for (const [x, y] of [[20, 10], [21, 9]]) { img.px(x, y, GR[2]); img.px(x + 1, y, GR[1]); } hl(img, 0, 11, 32, GR[1]); };

// ---- a lettered lintel: a long freestone block with eared ends, a sunk panel of two incised lines and a date, a carved hourglass at its heart
const letteredLintel = (img) => {
  ashlar(img, 1, 2, 70, 12, { R: LD, b: 2, hi: 2, seed: 4 }); for (const x of [1, 63]) { ashlar(img, x, 0, 8, 2, { R: LD, b: 2, hi: 1, tool: false }); }
  rc(img, 9, 4, 54, 8, LD[1]); hl(img, 9, 4, 54, LD[0]); vl(img, 9, 4, 8, LD[0]); hl(img, 9, 11, 54, LD[3]); vl(img, 62, 5, 7, LD[3]);
  letters(img, 11, 6, 20, [20, 14], LD, 2, { lh: 3, seed: 3 }); letters(img, 41, 6, 20, [18, 16], LD, 2, { lh: 3, seed: 8 });
  for (let j = 0; j < 7; j++) { const hw = Math.abs(j - 3) < 1 ? 0 : Math.abs(j - 3) - 1; for (let i = -hw; i <= hw; i++) img.px(36 + i, 5 + j, LD[i === hw ? 3 : 2]); } hl(img, 33, 4, 7, LD[3]); hl(img, 33, 12, 7, LD[2]);
  for (const [x, l] of [[18, 3], [52, 4]]) for (let j = 0; j < l; j++) on(img, x, 13 - j + l, LD[0]); };

export const ITEMS = [
  ex('ex_door_frame_flint', 'A doorway frame of freestone and knapped flint: long-and-short jambs with an inner chamfer, a four-centred arch of voussoirs springing at 72 with its crown at 80 (42 clear inside, frame only), flint spandrels under a square label with block stops; plinth blocks at the feet', 'floor', 66, 98, doorFrame),
  ex('ex_string_course', 'A chapel string course: a moulded freestone band in 24 px lengths (weathered top, roll, face, hollow, drip lip), a four-petal fleuron carved on every other block', 'wall', 72, 13, stringCourse),
  ex('ex_coping_ball', 'The end of a wall\'s coping: a moulded freestone coping run (weathered top, throated drip) stopped by a raised end block with a projecting cap stone and a ball finial on a turned neck (laid on the room\'s own wall top)', 'wall', 40, 30, copingBall),
  ex('ex_lych_bargeboard', 'A lych-gate bargeboard: two carved oak boards meeting at a steep gable, a lower edge cut in rounded scallops and pierced with quatrefoils, grain along each board, a king-post finial above and a turned knob under the apex', 'wall', 92, 48, bargeboard),
  ex('ex_kerb_corner', 'A grave-kerb corner: a lettered freestone kerb run met by a corner block with a pyramid cap, an iron cramp across the joint with its rust, moss in the angle', 'floor', 32, 12, kerbCorner),
  ex('ex_lettered_lintel', 'A lettered freestone lintel with eared ends: a sunk panel of two incised lines either side of a carved hourglass', 'wall', 72, 16, letteredLintel),
];
