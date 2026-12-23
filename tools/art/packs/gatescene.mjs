// The Gate of Phobos, its drawbridge and the sending over the moat (src/gatescene.js): the pack `gatescene`, lazy.
//   leaf_<k>   the oak leaf of the drawbridge at 3 degrees a step, k = 0 (let down) to 30 (stood on end), each painted
//              at its own angle: a sloped beam is drawn a column (or, past 45 degrees, a row) at a time, so its long
//              lines step cleanly and its thickness never wavers. Origin: the trunnion it turns on.
//   cheek      the iron cheek on the pier's nose that the trunnion sits in, drawn over the leaf's heel.
//   v_back, v_jaw, v_top, v_eye_<mood>   Lord Velscour's head as his sending shows it: a cameo three times a man's
//              height, turned west toward whoever stands on the bank, in one red ramp. In parts, so it speaks (the jaw
//              drops under the cheek) and its eye and brow change with his temper.
import { Atlas, Img, hash, clamp } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { GATE } from '../../../src/phobos.js';

const W = E.wood, I = E.iron;
// ---------------------------------------------------------------- the leaf
// u: px from the trunnion toward the tip (the heel is 6 px behind it); v: px from the leaf's middle, -8 the deck he
// walks on, +8 its underside. du: how much of u one drawn pixel spans at this angle (a joint is never skipped).
const STRAPS = [22, 86, 150, 214];
function leafAt(u, v, du) {
  const { L } = GATE.leaf, a = u + 6, k = Math.floor(a / 16), m = a - k * 16;
  if (u < -6 || u >= L - 6 || v < -8 || v >= 8) return 0;
  // the iron: the shoe on its nose, the heel strap round the trunnion, four straps that bind planks to stringer
  if (u >= L - 13) return v < -6 ? I[5] : u >= L - 7.5 ? I[1] : v > 6 ? I[0] : Math.abs(v + 2) < 1.2 && u < L - 9 && u >= L - 11.5 ? I[5] : I[3];
  if (u < -1) return v < -6 ? W[4] : v > 6 ? I[0] : I[2];
  for (const s of STRAPS) if (u >= s - 3 && u < s + 3) { if (v < -6) break;
    if (v > 6.5) return I[0]; if (u < s - 3 + du) return I[4]; if (u >= s + 3 - du) return I[1];
    return (Math.abs(v + 3) < 1.1 || Math.abs(v - 4) < 1.1) && Math.abs(u - s + 0.5) < 1.1 ? I[5] : I[3]; }
  // the ring plate the chain is made fast to, on the stringer near the nose
  { const ru = L - 34, d = Math.hypot(u - ru, v - 2); if (Math.abs(u - ru) < 6 && v > -5 && v < 7.5) { if (d > 2.2 && d < 4.2) return u < ru ? I[5] : I[4]; if (Math.abs(u - ru) >= 5 || v < -4 || v > 6.5) return I[1]; return I[2]; } }
  // the deck: the worn tops of the planks, lit; then their ends, each its own oak, a dark joint between
  if (v < -6) return m < du ? W[3] : v < -7 ? W[5] : W[4];
  if (v < 0) { const t = hash(k, 3, 41) < 0.4 ? 3 : 2;
    if (m < du) return W[0]; if (v >= -1) return W[1]; if (m < 2 * du + 0.5) return W[t + 1];
    if (hash(k, 5, 41) < 0.45 && Math.abs(m - 8) < 2.2 && Math.abs(v + 3.5) < 1.2) return W[1];   // the heart of the end grain
    return W[t]; }
  // the stringer under them: one long timber, a lit arris, its belly in shadow, long checks along the grain
  if (v > 6.5) return W[0]; if (v < 1.2) return W[3];
  { const g = Math.floor(u / 44), g0 = g * 44 + 6 + hash(g, 1, 43) * 12, gl = 14 + hash(g, 2, 43) * 20, gv = 2.6 + (g % 2) * 1.6; if (u > g0 && u < g0 + gl && Math.abs(v - gv) < 0.6) return W[1]; }
  return W[2];
}
// the leaf raised by `deg` about its trunnion (the image's origin); the deck turns to face the gate, the belly the bank
export function leafFrame(deg) {
  const { L, T } = GATE.leaf, th = (deg * Math.PI) / 180, c = Math.cos(th), s = Math.sin(th), R = L + 12, img = new Img(2 * R, 2 * R), O = R;
  if (deg <= 45) { const Tv = Math.round(T / c), du = 1 / c;
    for (let i = Math.round(-6 * c); i < Math.round((L - 6) * c); i++) { const yc = -Math.round(i * s / c), u = i / c;
      for (let j = 0; j < Tv; j++) { const col = leafAt(u, -8 + ((j + 0.5) * T) / Tv, du); if (col) img.px(O - 1 - i, O + yc - (Tv >> 1) + j, col); } } }
  else { const Th = Math.round(T / s), du = 1 / s;
    for (let i = Math.round(-6 * s); i < Math.round((L - 6) * s); i++) { const xc = -Math.round(i * c / s), u = i / s;
      for (let j = 0; j < Th; j++) { const col = leafAt(u, -8 + ((j + 0.5) * T) / Th, du); if (col) img.px(O + xc + (Th >> 1) - 1 - j, O - 1 - i, col); } } }
  return { img, ox: O, oy: O };
}
// the cheek: a gusset of black iron bolted to the pier's nose under the deck line, the trunnion's boss in it
function cheek() {
  const img = new Img(40, 40), O = 16;
  img.poly([[O - 9, O - 5], [O + 11, O - 5], [O + 11, O + 17], [O + 5, O + 17], [O - 9, O + 3]], I[2]);
  for (let x = O - 9; x <= O + 11; x++) img.px(x, O - 6, I[4]);
  for (let y = O - 5; y <= O + 17; y++) img.px(O + 11, y, I[3]);
  for (let k = 0; k <= 14; k++) img.px(O - 9 + k, O + 3 + k, I[0]);
  for (const [x, y] of [[O + 8, O - 2], [O + 8, O + 13], [O - 5, O - 2]]) { img.px(x, y, I[5]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[3]); img.px(x + 1, y + 1, I[1]); }
  img.ellipse(O, O + 1, 6.5, 6.5, (u, v) => { const d = Math.hypot(u, v); return d > 0.82 ? I[0] : u - v > 0.55 ? I[5] : u - v > 0 ? I[4] : I[3]; });
  img.rect(O - 1, O, 3, 3, I[1]); img.px(O, O, I[0]); img.px(O + 1, O + 1, I[0]);
  return { img, ox: O, oy: O };
}

// ---------------------------------------------------------------- the sending
// One ramp, the dark end thin as smoke: what it is made of is light, and the night shows through it.
const C = E.carpet, HOT = [E.flame[3], E.flame[4]], HW = 184, HH = 270;
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const fillPoly = (img, pts, fn) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) if (inPoly(pts, x + 0.5, y + 0.5)) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) img.px(x, y, c); } };
// a hot rim where a piece's edge meets the night: the west and upper edges brightest (the side toward the bank)
function rim(img, hot = C[5], cool = C[4]) {
  const o = new Uint32Array(img.d);
  const a = (x, y) => (x < 0 || y < 0 || x >= img.w || y >= img.h ? 0 : o[y * img.w + x] >>> 24);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (a(x, y)) { if (!a(x - 1, y) || !a(x, y - 1)) img.px(x, y, hot); else if (!a(x + 1, y) || !a(x, y + 1)) img.px(x, y, cool); }
  return img;
}
// a horn: a tapering crescent along a spine, ringed, its outer curve lit
function horn(img, sp, base, lit, ring, edge) {
  const N = 220;
  const at = (t) => { const f = t * (sp.length - 1), i = Math.min(sp.length - 2, Math.floor(f)), k = f - i, p0 = sp[Math.max(0, i - 1)], p1 = sp[i], p2 = sp[i + 1], p3 = sp[Math.min(sp.length - 1, i + 2)];
    const cr = (a, b, c2, d) => 0.5 * (2 * b + (c2 - a) * k + (2 * a - 5 * b + 4 * c2 - d) * k * k + (3 * b - a - 3 * c2 + d) * k * k * k);
    return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1]), cr(p0[2], p1[2], p2[2], p3[2])]; };
  let len = 0, prev = at(0); const L = [0]; for (let n = 1; n <= N; n++) { const p = at(n / N); len += Math.hypot(p[0] - prev[0], p[1] - prev[1]); L.push(len); prev = p; }
  for (let n = 0; n < N; n++) { const [x, y, hw] = at(n / N), [x2, y2] = at((n + 1) / N), dx = x2 - x, dy = y2 - y, dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
    const band = Math.floor(L[n] / 9), inRing = L[n] - band * 9 < 1.6;
    for (let q = -hw; q <= hw; q += 0.5) { const px = Math.round(x + nx * q), py = Math.round(y + ny * q), e = q / hw;
      img.px(px, py, Math.abs(e) > 0.86 ? edge : inRing ? ring : e > 0.35 ? lit : e < -0.5 ? ring : base); } }
}
function head() {
  const back = new Img(HW, HH), jaw = new Img(HW, HH), top = new Img(HW, HH);
  // ---- back: the far horn, the fall of his hair, the neck, the gorget's points; and the dark of his mouth
  horn(back, [[92, 110, 11], [112, 96, 10], [124, 72, 8.5], [118, 46, 6.5], [100, 28, 4], [80, 22, 1.5]], C[1], C[2], C[0], C[2]);
  // the hair: straight, heavy, to the shoulder; strands in long runs, never a pixel alone
  fillPoly(back, [[92, 104], [128, 102], [140, 118], [146, 150], [150, 200], [156, 262], [84, 262], [88, 220], [96, 180], [100, 140]], (x, y) => {
    const st = Math.floor((x + Math.sin(y / 37) * 3) / 3), v = hash(st, 0, 71), run = hash(st, Math.floor((y + st * 17) / 44), 72); return v < 0.34 ? C[1] : run > 0.8 ? C[3] : v > 0.86 ? C[0] : C[2]; });
  // the neck, under the jaw's shadow; the cords of it
  fillPoly(back, [[60, 222], [58, 238], [61, 250], [60, 262], [118, 262], [112, 214], [80, 210]], (x, y) => (y < 232 + (x - 60) * 0.12 ? C[1] : x < 63 ? C[3] : (x === 74 || x === 75) && y > 236 ? C[1] : C[2]));
  // the gorget: two points of the collar standing up before the throat and behind the hair
  fillPoly(back, [[36, 262], [50, 236], [58, 248], [66, 262]], (x, y) => (x - y * 0.5 < -84 ? C[3] : C[2]));
  fillPoly(back, [[128, 262], [150, 224], [166, 244], [172, 262]], (x, y) => (x + y * 0.4 > 258 ? C[1] : C[2]));
  rim(back, C[4], C[2]);
  // his mouth: the dark of it, and the upper teeth that show when the jaw drops (drawn on the back, behind the jaw)
  fillPoly(back, [[46, 195], [68, 193], [72, 204], [66, 214], [48, 214]], C[0]);
  for (let x = 47; x < 62; x++) { back.px(x, 196, x % 4 === 3 ? C[2] : C[5]); back.px(x, 197, x % 4 === 3 ? C[2] : C[4]); }

  // ---- the flesh: a gaunt face in a few big planes, so that it is a face from across a room: the front of it (brow, the ridge
  // of the nose, lip and chin) in the light, the cheekbone one lit bar running back, and under and behind it all one shadow, the
  // hollow of the cheek and the temple, that runs into his hair. Nothing lies on it by itself: a patch alone reads as a bruise.
  const LIT = [[[60, 112], [84, 112], [80, 124], [70, 131], [54, 136], [46, 133], [52, 120]], [[50, 138], [57, 145], [57, 154], [51, 165], [47, 174], [40, 180], [27, 182], [39, 168], [45, 158], [50, 151]],
    [[57, 161], [70, 157], [84, 151], [95, 148], [95, 153], [80, 162], [66, 168], [58, 168]], [[42, 188], [49, 187], [53, 194], [43, 195]], [[42, 214], [54, 212], [59, 219], [55, 228], [45, 230]], [[62, 219], [82, 213], [98, 204], [101, 208], [86, 217], [64, 224]]];
  const DIM = [[[88, 110], [114, 110], [114, 150], [96, 146], [80, 143], [83, 128]], [[70, 171], [84, 163], [114, 152], [114, 204], [98, 203], [82, 210], [74, 203], [69, 190]], [[36, 184], [44, 181], [48, 186], [44, 189], [38, 188]], [[46, 204], [60, 203], [58, 210], [47, 211]], [[56, 146], [80, 146], [76, 154], [60, 155]]];
  const tone = (x, y) => { const X = x + 0.5 + Math.sin(y / 6.5) * 1.1, Y = y + 0.5 + Math.sin(x / 8 + 1) * 1.1, on = (L) => L.some((q) => inPoly(q, X, Y)); return on(DIM) ? C[2] : on(LIT) ? C[4] : C[3]; };
  // ---- the jaw: lower lip, chin, the long bone back to its angle. It slides down under the cheek when he speaks.
  const JAW = [[46, 196], [43, 199], [44, 204], [48, 208], [46, 213], [43, 221], [45, 229], [53, 234], [70, 230], [90, 223], [102, 214], [106, 196], [104, 182], [70, 184], [66, 195]];
  fillPoly(jaw, JAW, (x, y) => {
    const under = y > 224 + (54 - Math.min(x, 54)) * 0.3 - (x - 54) * 0.16;       // the jaw's underside, in its own shadow
    if (under) return C[1];
    if (y < 198 && x < 64) return C[4];                                           // the lower lip
    return tone(x, y); });
  rim(jaw, C[5], C[2]);

  // ---- top: the skull and face down to the upper lip and the cheek, the crown, the near horn, the lock by the ear
  const FACE = [[60, 112], [54, 122], [49, 132], [48, 137], [52, 141], [56, 147], [51, 153], [46, 160], [40, 170], [29, 181], [30, 185], [36, 186], [43, 184], [47, 187], [43, 192], [45, 196], [66, 196],
    [72, 204], [86, 211], [100, 207], [108, 196], [112, 176], [112, 112]];
  fillPoly(top, FACE, (x, y) => {
    if (Math.hypot(x - 67, (y - 144) * 1.4) < 6.5) return C[1];                                           // the pit the eye sits in
    if (Math.hypot(x - 38, (y - 181) * 1.5) < 2.4) return C[1];                                           // the nostril
    if ((y === 119 || y === 125) && x > 60 + (y - 119) * 0.3 && x < 84 - (y - 119)) return C[2];          // the lines of his brow
    if (y >= 156 && y <= 157 && x >= 60 && x <= 73) return C[2];                                          // the bag under the eye
    return tone(x, y); });
  // the line of the mouth
  for (let x = 46; x <= 66; x++) top.px(x, x > 60 ? 196 : 195, C[1]);
  // the crown of his head above the circlet: hair drawn back
  fillPoly(top, [[62, 101], [70, 90], [86, 84], [104, 86], [118, 94], [124, 104], [62, 104]], (x, y) => { const st = Math.floor((x - y * 0.6) / 4); return hash(st, 1, 73) < 0.35 ? C[1] : hash(st, 2, 73) > 0.7 ? C[3] : C[2]; });
  // the near horn, from behind the circlet, back and up and over
  horn(top, [[108, 108, 12.5], [130, 94, 11.5], [144, 68, 10], [140, 40, 8], [122, 18, 5.5], [98, 8, 3], [80, 8, 1.2]], C[2], C[3], C[1], C[4]);
  // the circlet: a band with four points and a stone at the brow
  fillPoly(top, [[57, 100], [126, 103], [126, 114], [57, 112]], (x, y) => (y < 102 + (x - 57) * 0.04 ? C[5] : y > 110 + (x - 57) * 0.03 ? C[2] : (x - 57) % 12 === 11 ? C[3] : C[4]));
  for (const [px, h] of [[63, 20], [82, 13], [100, 19], [118, 12]]) fillPoly(top, [[px - 5, 101], [px, 101 - h], [px + 5, 101]], (x, y) => (x < px ? C[5] : y < 101 - h + 5 ? C[5] : C[3]));
  fillPoly(top, [[60, 102], [64, 106], [60, 110], [56, 106]], HOT[0]); top.px(60, 105, HOT[1]); top.px(60, 106, HOT[1]);
  // the lock that falls before his ear, over the hinge of the jaw: a wavy edge, strands of four values in long runs
  for (let y = 112; y < 252; y++) { const wv = Math.sin(y / 23) * 2 + Math.sin(y / 9 + 1) * 0.8, x0 = Math.round(97 + (y - 112) * 0.05 + wv), x1 = Math.round(112 + (y - 112) * 0.07 + wv * 0.6);
    for (let x = x0; x <= x1; x++) { const st = Math.floor((x - wv) / 3), v = hash(st, 0, 75), run = hash(st, Math.floor((y + st * 13) / 38), 76); top.px(x, y, v < 0.3 ? C[1] : run > 0.74 ? C[4] : v > 0.62 ? C[3] : C[2]); } }
  rim(top, C[5], C[3]);
  // (after the rim, which is only for the night's side of him) the furrow from the nostril's wing down past the corner of the mouth, and the cheek's
  // fold over the jaw: one soft line each, unbroken, a step under the flesh
  for (let t = 0; t <= 1; t += 0.01) top.px(Math.round(47 + 18 * t + 3 * Math.sin(t * 3)), Math.round(181 + 14 * t * t), C[2]);
  for (let x = 63; x < 112; x++) for (let y = 214; y > 186; y--) if (top.get(x, y)) { if (!top.get(x, y + 1) || jaw.get(x, y + 1)) top.px(x, y, top.get(x, y + 1) ? top.get(x, y) : C[2]); break; }
  // the stone and the circlet's points keep their own heat through the rim
  top.px(60, 105, HOT[1]); top.px(60, 106, HOT[1]); top.px(59, 106, HOT[0]); top.px(61, 106, HOT[0]);

  // ---- the eye and its brow, by his temper (laid over the socket)
  const eye = (mood) => { const im = new Img(HW, HH), ex = 62, ey = 143;
    const brow = { calm: [[56, 137], [76, 135]], hard: [[55, 139], [76, 133]], rage: [[54, 141], [76, 131]], wide: [[56, 134], [76, 133]], shut: [[56, 138], [76, 136]] }[mood];
    const open = { calm: 3, hard: 3, rage: 4, wide: 5, shut: 0 }[mood], len = { calm: 10, hard: 10, rage: 11, wide: 11, shut: 10 }[mood];
    for (let t = 0; t <= 1; t += 0.02) { const x = Math.round(brow[0][0] + (brow[1][0] - brow[0][0]) * t), y = Math.round(brow[0][1] + (brow[1][1] - brow[0][1]) * t); im.px(x, y, C[0]); im.px(x, y + 1, C[0]); im.px(x, y - 1, mood === 'rage' ? C[5] : C[4]); }
    if (!open) { for (let i = 0; i < len; i++) { im.px(ex + i, ey + 1, C[0]); } return im; }
    for (let j = 0; j < open; j++) for (let i = 0; i < len; i++) { const edge = i === 0 || i === len - 1 || (mood === 'hard' && j === 0 && i > len - 4) || (mood === 'rage' && j === 0 && i > len - 5);
      if ((mood === 'hard' || mood === 'rage') && j === 0 && i > len - 3) continue;   // the lid drawn down toward the nose's far side
      im.px(ex + i, ey - (open >> 1) + j + 1, edge ? C[5] : i < 4 ? HOT[1] : HOT[0]); }
    // its glare on the socket's edge
    for (let i = -2; i < len + 2; i++) { im.px(ex + i, ey - (open >> 1), im.get(ex + i, ey - (open >> 1)) || C[3]); im.px(ex + i, ey - (open >> 1) + open + 1, im.get(ex + i, ey - (open >> 1) + open + 1) || C[3]); }
    return im; };
  return { back, jaw, top, eyes: Object.fromEntries(['calm', 'hard', 'rage', 'wide', 'shut'].map((m) => [m, eye(m)])) };
}
// the foot of the sending thins away to nothing: an ordered screen, denser toward the hem
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function hem(img, y0 = 226, y1 = HH) { for (let y = y0; y < y1; y++) for (let x = 0; x < img.w; x++) if (BAY[((y & 3) << 2) | (x & 3)] < ((y - y0) / (y1 - y0)) * 17) img.d[y * img.w + x] = 0; return img; }

export function gateParts() {
  const leaves = []; for (let k = 0; k <= 30; k++) leaves.push(leafFrame(k * 3));
  return { leaves, cheek: cheek(), head: head() };
}
export function bakePack() {
  const a = new Atlas(1024), P = gateParts();
  P.leaves.forEach((f, k) => a.add('leaf_' + k, f.img, { ox: f.ox, oy: f.oy }));
  a.add('cheek', P.cheek.img, { ox: P.cheek.ox, oy: P.cheek.oy });
  const H = P.head; a.add('v_back', hem(H.back), { ox: 0, oy: 0 }); a.add('v_jaw', H.jaw, { ox: 0, oy: 0 }); a.add('v_top', hem(H.top), { ox: 0, oy: 0 });
  for (const [m, im] of Object.entries(H.eyes)) a.add('v_eye_' + m, im, { ox: 0, oy: 0 });
  return [{ name: 'gatescene', atlas: a, meta: { head: [HW, HH] } }];
}
