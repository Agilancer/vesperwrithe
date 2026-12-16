// Dukes' Row extras B, trims (6): the opening is measured after the outline (doors 42 x 72 inside the jambs, frames only, never a leaf).
//   ex_door_pediment   floor  ~68x108  a honey stucco doorway: eared architrave round a dark 42 x 72 opening, a frieze with a keystone, a cornice
//                                       with a gilt fillet, a broken pediment whose two rakes stop short of a vase on a block
//   ex_gilt_string     wall   96x12    a stucco string course: lit fillet, a gilt bead-and-reel between fillets, the drip and its shadow
//   ex_balustrade_end  floor  ~48x60   the end of a terrace balustrade (rail at 36): three turned balusters, the end pier, a covered vase on it
//   ex_pineapple_cap   wall   ~28x40   a gate-pier cap: a moulded slab with a gilt fillet, a gadrooned cup, a carved stone pineapple and crown
//   ex_boiserie_dado   floor  96x34    grey-and-gold boiserie: skirting, fielded panels in gilt-beaded frames (a gilt shell on the middle one),
//                                       a dado rail with a gilt fillet; a scuff along the skirting
//   ex_coach_keystone  wall   ~84x34   the crown of a coach-house arch: radial voussoirs cut in steps at the extrados, the great scrolled
//                                       keystone with the duke's gilt key, the soffit's shadow
import { D, STONE, GILT_TOP, SETTLE_PEEL, Img, Shape, render, H, idx, lerp, cylTone, LS, CR, LM, GILT, GLINT, BOLE, LIV, IR, GR, LF, HL, DP, EA, FC, hl, vl, rc, over, line, blk, lathe, mould, vermic, bossage, giltStroke, cscroll, curlEnd, shell, chips, mossAt } from './_extras_kit.mjs';

// ---- the doorway with a broken pediment
const door = (img) => { const F = 121, ox = 13, ow = 42, oh = 72, jw = 8, oy = F - oh, R = LS, b = 4;
  // the opening (42 x 72 clear, the head at 80): dark within, a dim west reveal catching the moon, the head's shadow; no leaf
  for (let j = 0; j < oh; j++) for (let i = 0; i < ow; i++) img.px(ox + i, oy + j, j < 3 ? DP[0] : i < 2 ? R[2] : i < 4 ? R[1] : i >= ow - 2 ? DP[0] : DP[1]);
  // the jambs: an architrave of a fascia, a sunk line and a lit outer fillet; ears (crossettes) at the head
  for (const [x0, east] of [[ox - jw, false], [ox + ow, true]]) for (let j = oy - 8; j < F; j++) for (let i = 0; i < jw; i++) { const o = east ? i : jw - 1 - i; let t = b;
    if (o === 0) t = east ? b - 1 : b + 1; else if (o === 3) t = b - 2; else if (o === jw - 1) t = east ? b + 2 : b - 1; else if (o > 3) t = b + (east ? 1 : 0);
    img.px(x0 + i, j, idx(R, t)); }
  for (let j = 0; j < 8; j++) for (let i = -jw - 3; i < ow + jw + 3; i++) { const ear = i < -jw || i >= ow + jw; if (ear && j > 5) continue; let t = b; if (j === 0) t = b + 2; else if (j === 3) t = b - 2; else if (j === 7 || (ear && j === 5)) t = b - 1; if (i === ow + jw + 2) t += 1; img.px(ox + i, oy - 8 + j, idx(R, t)); }
  // the frieze with a keystone dropped through it, the cornice (a gilt fillet in it) over
  const fy = oy - 17; for (let j = 0; j < 9; j++) for (let i = -jw - 2; i < ow + jw + 2; i++) img.px(ox + i, fy + j, idx(R, b + (j === 8 ? -1 : 0) + (i === ow + jw + 1 ? 1 : 0)));
  for (let j = 0; j < 13; j++) { const hw = 4 + Math.floor(j / 5); for (let i = -hw; i < hw; i++) img.px(ox + ow / 2 + i, fy + j, idx(R, b + 1 + (i === hw - 1 ? 1 : i === -hw ? -2 : 0) + (j === 12 ? -2 : 0))); }
  for (let j = 1; j < 11; j++) { img.px(ox + ow / 2 - 2, fy + j, idx(R, b)); img.px(ox + ow / 2 + 1, fy + j, idx(R, b + 2)); }
  const cy = fy - 6; mould(img, ox - jw - 5, cy, ow + 2 * jw + 10, 'TFGdk', R, b);
  // the broken pediment: two raking cornices rising from the ends toward the middle, stopping short; a vase on a block in the gap
  const L = ox - jw - 5, Rx = ox + ow + jw + 5, gap = 9, mid = ox + ow / 2, rise = 0.5;
  for (const [xa, xb, s] of [[L, mid - gap, 1], [Rx, mid + gap, -1]]) for (let x = Math.min(xa, xb); x < Math.max(xa, xb); x++) { const d = Math.abs(x - xa), yb = cy - Math.round(d * rise);
    for (let j = 0; j < 5; j++) { let t = j === 0 ? b + 2 : j === 1 ? b : j === 2 ? b + 1 : j === 3 ? b - 1 : b - 2; if (s < 0 && j === 0) t = b + 2; img.px(x, yb - 5 + j, idx(R, t)); }
    for (let y = yb; y < cy; y++) img.px(x, y, idx(R, b - 1 + (y === yb ? -1 : 0))); }
  for (const xe of [mid - gap, mid + gap - 1]) { const d = Math.abs(xe - (xe < mid ? L : Rx)), yt = cy - Math.round(d * rise) - 5; for (let y = yt; y < cy; y++) img.px(xe, y, idx(R, xe < mid ? b + 1 : b - 1)); }
  const vb = cy - 1; mould(img, mid - 5, vb - 4, 10, 'TFFd', R, b);
  lathe(img, mid, [[vb - 17, 1], [vb - 16, 2], [vb - 15, 1.4], [vb - 14, 3.6], [vb - 12, 4.6], [vb - 9, 4.8], [vb - 7, 3.6], [vb - 6, 2], [vb - 5, 3]], R, b, { smooth: true });
  for (let i = -4; i <= 4; i++) img.px(mid + i, vb - 12, GILT[i > 1 ? 2 : 1]);
  // weather: a chip off the west ear, moss in the cornice's lee over the keystone, a stain under the east ear
  chips(img, [[ox - jw - 2, oy - 4, 2], [ox + 5, cy + 2, 3]], R, b); mossAt(img, mid + gap + 2, cy - 2, 4);
  for (let j = 0; j < 7; j++) { over(img, ox + ow + jw + 1, oy + j, R[3]); over(img, ox + ow + jw, oy + j, R[3]); } };

// ---- a gilt string course
const string = (img) => { mould(img, 0, 0, 96, 'TFFfGBgFFdk', LS, 4, { ph: 2 }); for (const x of [17, 18, 61]) { img.px(x, 4, BOLE[1]); img.px(x, 5, BOLE[0]); } mossAt(img, 40, 1, 5); };

// ---- the end of a terrace balustrade
const balEnd = (img) => { const F = 59, R = LS, b = 4;
  mould(img, 0, F - 6, 34, 'TFFFFd', R, b);
  for (const cx of [5, 14, 23]) lathe(img, cx + 0.5, [[F - 30, 2], [F - 29, 3], [F - 27, 2], [F - 25, 2.2], [F - 21, 3.2], [F - 16, 4.4], [F - 12, 4.6], [F - 9, 3.2], [F - 8, 2], [F - 7, 3]], R, b, { smooth: true });
  mould(img, 0, F - 36, 32, 'TtFfd', R, b);
  // the end pier: a bossaged die, a cap; a covered vase on a socle
  const px = 31; mould(img, px - 1, F - 5, 17, 'tFFFf', R, b); bossage(img, px, F - 37, 15, 32, R, b, { ch: 8, seed: 4 }); mould(img, px - 2, F - 41, 19, 'TFGd', R, b);
  lathe(img, px + 7.5, [[F - 59, 0.6], [F - 58, 1.4], [F - 57, 1], [F - 56, 3], [F - 55, 4], [F - 54, 3.4], [F - 53, 5], [F - 50, 5.6], [F - 47, 4.6], [F - 45, 2.4], [F - 44, 2], [F - 43, 3.6], [F - 42, 4]], R, b, { smooth: true, tone: (x, y) => (y >= F - 52 && y <= F - 47 && (x % 3 === 0) ? -1 : 0) });
  mossAt(img, 2, F - 36, 5); chips(img, [[18, F - 4, 3]], R, b); };

// ---- a pineapple pier cap
const pine = (img) => { const F = 39, R = LS, b = 4, cx = 14;
  mould(img, 0, F - 7, 28, 'TtFGdkk', R, b);
  mould(img, cx - 6, F - 10, 12, 'TFd', R, b);
  lathe(img, cx, [[F - 16, 5], [F - 15, 5.4], [F - 13, 4.4], [F - 12, 3], [F - 11, 2.4]], R, b, { tone: (x) => ((x - cx + 20) % 2 === 0 ? -1 : 0) });
  // the fruit: an egg of lozenge scales, each with a lit upper-right edge
  for (let y = F - 30; y < F - 16; y++) for (let x = cx - 6; x < cx + 6; x++) { const u = (x + 0.5 - cx) / 5.6, v = (y + 0.5 - (F - 23)) / 7.2; if (u * u + v * v > 1) continue; const a = ((x - cx) + (y - (F - 23)) * 1.0 + 40) % 4, c = ((x - cx) - (y - (F - 23)) * 1.0 + 40) % 4;
    let t = b + cylTone((u + 1) / 2) + (v < -0.5 ? 1 : 0); if (a < 0.9 || c < 0.9) t -= 1; else if (a < 1.9 && c > 2) t += 1; img.px(x, y, idx(R, t)); }
  // the crown: a tuft of stiff leaves, short and arching outward, the middle ones tallest
  for (const [dx, h, lean] of [[-4, 4, -1.0], [-2, 6, -0.45], [0, 7, -0.1], [1, 7, 0.15], [3, 6, 0.5], [5, 4, 1.0]]) for (let j = 0; j < h; j++) { const x = Math.round(cx + dx + lean * j * (j / h)), y = F - 30 - j; img.px(x, y, idx(R, b + (dx > 0 ? 2 : 0) - (j < 2 ? 1 : 0))); if (j < 2) img.px(x + (dx > 0 ? -1 : 1), y, idx(R, b)); }
  mossAt(img, 1, F - 7, 4); };

// ---- grey-and-gold boiserie dado: painted panels whose fields sit only a hair proud (one lit row, one lit column), gilt-beaded frames with
// rococo quarter curls in their corners, a gilt shell on the middle one, the dado rail over all
const dado = (img) => { const R = LIV, F = 33;
  mould(img, 0, F - 6, 96, 'TFFFfd', R, 3); for (const [x, w] of [[22, 9], [70, 6]]) hl(img, x, F - 3, w, R[2]);
  for (let j = F - 30; j < F - 6; j++) for (let i = 0; i < 96; i++) img.px(i, j, idx(R, 4 + (i === 95 ? 1 : 0)));
  for (const [x, w] of [[4, 25], [33, 30], [67, 25]]) { const y = F - 27, h = 18;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, j === 0 ? 5 : i === w - 1 ? 5 : j === h - 1 || i === 0 ? 3 : 4));
    for (let i = 3; i < w - 3; i++) { img.px(x + i, y + 1, GILT[i > w / 2 + 4 ? 2 : 1]); img.px(x + i, y + h - 2, GILT[1]); } for (let j = y + 4; j < y + h - 4; j++) { img.px(x + 1, j, GILT[1]); img.px(x + w - 2, j, GILT[2]); }
    for (const [qx, qy, sx, sy] of [[x + 1, y + 1, 1, 1], [x + w - 2, y + 1, -1, 1], [x + 1, y + h - 2, 1, -1], [x + w - 2, y + h - 2, -1, -1]]) { img.px(qx + sx, qy + sy, GILT[sx < 0 && sy > 0 ? 2 : 1]); img.px(qx + sx * 2, qy, GILT[1]); img.px(qx, qy + sy * 2, GILT[1]); img.px(qx + sx, qy + sy * 2, GILT[0]); } }
  shell(img, 48, F - 13, 11, 7, GILT, 1);
  for (const [x, y] of [[9, F - 26], [10, F - 26]]) img.px(x, y, BOLE[1]);
  mould(img, 0, F - 34, 96, 'TFGd', R, 4); };

// ---- the crown of a coach-house arch: voussoirs on radial joints (each stone 7 px at the soffit), their tops cut level with the wall's
// 6 px courses so they bond in (the extrados in steps), the soffit edge in shade; the great keystone wider at its head, dropped 4 below the
// soffit, scrolled at its sides, the duke's gilt key on its face
const keystone = (img) => { const W = 84, cx = 42, R = LS, b = 4, rad = 64, soff = 22, cyA = soff + rad, depth = 16, step = 9 / rad;
  for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - cx, dy = cyA - (y + 0.5), r = Math.hypot(dx, dy), a = Math.atan2(dx, dy); if (r < rad || Math.abs(dx) < 6) continue;
    const k = Math.round(a / step), ak = Math.abs(k), cut = ak <= 2 ? 4 : ak <= 3 ? 10 : 16; if (y < cut || r > rad + depth + 12) continue;
    const f = a / step - k; let t = b + (Math.abs(k) % 2 ? 0 : 1); if (Math.abs(f) > 0.4) t = b - 2; else if (y === cut) t = b + 2; else if (r < rad + 1.2) t = b - 1; else if (f > 0.25) t = b + 1;
    img.px(x, y, idx(R, t)); }
  for (let y = 0; y < soff + 4; y++) { const hw = 7 - Math.floor(y / 9); for (let i = -hw; i < hw; i++) { let t = b + 1; if (y === 0) t = b + 3; else if (i === hw - 1) t = b + 2; else if (i === -hw) t = b - 1; if (y >= soff + 2) t = b - 1; img.px(cx + i, y, idx(R, t)); } }
  for (const s of [-1, 1]) giltStroke(img, curlEnd([[cx + s * 5, 3], [cx + s * 6, 8], [cx + s * 5, 13], [cx + s * 4, 17]], 1.4, 0.9, 0.3), 1, R, b + 1);
  for (const [i, j] of [[0, 0], [1, 0], [-1, 1], [2, 1], [-1, 2], [2, 2], [0, 3], [1, 3]]) img.px(cx + i, 4 + j, GILT[j < 2 ? 3 : 1]);
  for (let j = 8; j < 18; j++) { img.px(cx, j, GILT[2]); img.px(cx + 1, j, GILT[1]); } for (const j of [14, 17]) { img.px(cx + 2, j, GILT[2]); img.px(cx + 3, j, GILT[1]); }
  chips(img, [[cx - 22, 20], [cx + 25, 14, 3]], R, b); };

export const ITEMS = [
  D('ex_door_pediment', 'stucco doorway with a broken pediment (frame only)', 'floor', 70, 122, door, { settle: STONE }),
  D('ex_gilt_string', 'stucco string course with a gilt bead', 'wall', 96, 11, string, { settle: [...STONE, ...GILT_TOP] }),
  D('ex_balustrade_end', 'balustrade end with a covered vase', 'floor', 48, 60, balEnd, { settle: STONE }),
  D('ex_pineapple_cap', 'pier cap with a carved pineapple', 'wall', 28, 40, pine, { settle: STONE }),
  D('ex_boiserie_dado', 'grey-and-gold boiserie dado', 'floor', 96, 34, dado),
  D('ex_coach_keystone', 'coach-house arch keystone with the gilt key', 'wall', 84, 34, keystone, { settle: STONE }),
];
