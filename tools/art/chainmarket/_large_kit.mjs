// Kit for the Chainmarket's showpieces: limestone fronts with plinths, eaves and crow-stepped copings, door frames for a 72 x 42 opening with stoops
// outside the jambs, barred shutter walls, fascia boards, banners. Builds on the scenery kit.
export * from './_scenery_kit.mjs';
import { Img, device, mk, box, cylV, cylH, bar, rod, oak, boards, lime, rim, frame, mouth, slab, padlock, hasp, verd, rust, chalk, chainSag, chainDrop, chainPath, link, lamp, hooded, pan, weight, balance, canvas, blob, wheel, sackP, barrelP, crateP,
  H, idx, cl, ST, HL, DP, I, WD, BK, EA, GR, WX, BZ, VG, GO, SK, CP, LM, FL } from './_scenery_kit.mjs';
export const lg = (k, title, at, paint) => ({ k, title, at, paint });
// a limestone wall face with a plinth course (the lowest 8 px a step darker and lit on top) and a moon rim on its right edge and top
export function wall(img, x, y, w, h, o = {}) { lime(img, x, y, w, h - 8, { ch: o.ch ?? 12, b: o.b ?? 4, bw: o.bw ?? 24, seed: o.seed ?? 3, pins: o.pins });
  for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { let t = 3 + (j === 0 ? 2 : j === 7 ? -1 : 0) + (i % 30 === 29 ? -2 : 0); img.px(x + i, y + h - 8 + j, LM(t, 0)); }
  if (o.quoins !== false) for (let r = 0, yy = y; yy < y + h - 8; r++, yy += (o.ch ?? 12)) { const rh = Math.min(o.ch ?? 12, y + h - 8 - yy), qw = r % 2 ? 9 : 15; for (const [qx, side] of [[x, 0], [x + w - qw, 1]]) for (let j = 0; j < rh; j++) for (let i = 0; i < qw; i++) { let t = 5 + (j === 0 ? 1 : 0) - (j === rh - 1 ? 2 : 0) - (i === (side ? 0 : qw - 1) ? 2 : 0); img.px(qx + i, yy + j, ST[cl(t, 0, 7)]); } }
  if (o.rim !== false) { for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[5]); for (let i = 0; i < w; i++) { img.px(x + i, y, ST[6]); img.px(x + i, y + 1, ST[5]); } } }
// a door frame round an opening of w x h (default 42 x 72) whose foot is at yb; dressed jambs 7, lintel 12; stoop steps 10 wide x 8 high OUTSIDE the jambs
export function doorway(img, x, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, jw = o.jw ?? 7, lh = o.lh ?? 12, y = yb - h;
  frame(img, x, y, w, h, jw, lh, { dark: true });
  if (o.stoop !== false) for (const s of [-1, 1]) { const sx = s < 0 ? x - jw - 11 : x + w + jw; slab(img, sx, yb - 8, 11, 8, 4, 0); for (let i = 1; i < 10; i += 5) img.px(sx + i + 2, yb - 1, ST[2]); }
  if (o.keystone) { box(img, x + w / 2 - 4, y - lh, 8, lh, ST, 5, { hi: 2 }); }
  return { x, y, w, h }; }
// a flat eave / string course: a projecting limestone band w wide, h tall, shaded underside
export function eave(img, x, y, w, h = 10) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 4 + (j === 0 ? 2 : j === 1 ? 1 : j === h - 1 ? -2 : j === h - 2 ? -1 : 0); if (i % 26 === 25) t -= 1; img.px(x + i, y + j, LM(t, 0)); } for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[5]); for (let i = 0; i < w; i++) img.px(x + i, y + h, DP[1]); }
// a crow-stepped gable end (flat): base width w at yb, steps of 9 wide and 8 tall, a coping slab on every step
export function crowStep(img, x, yb, w, steps = 4, o = {}) { const sw = o.sw ?? 9, sh = o.sh ?? 8, mid = x + w / 2;
  for (let s = 0; s < steps; s++) { const hw = w / 2 - s * sw, y0 = yb - (s + 1) * sh; if (hw <= sw) break; lime(img, Math.round(mid - hw), y0, Math.round(hw * 2), sh, { ch: sh, b: 4, bw: 18, seed: 50 + s }); for (let i = 0; i < Math.round(hw * 2); i++) { img.px(Math.round(mid - hw) + i, y0, ST[6]); img.px(Math.round(mid - hw) + i, y0 + 1, ST[5]); } }
  const top = yb - steps * sh; return top; }
// a barred shutter wall: closed vertical-slatted leaves in n bays, iron straps at two heights across, a hasp and padlock in each bay's joint
export function shutterWall(img, x, y, w, h, n = 2, o = {}) { const bw = Math.floor(w / n);
  for (let k = 0; k < n; k++) { const bx = x + k * bw; oak(img, bx, y, bw - 1, h, 3, { vert: true, bw: 6, seed: 5 + k + (o.seed ?? 0) }); box(img, bx, y, bw - 1, 2, WD, 4, { hi: 1 }); box(img, bx + bw - 2, y, 1, h, WD, 2);
    for (const yy of [y + 10, y + h - 14]) { bar(img, bx, yy, bw - 1, 3, 3); for (let i = 4; i < bw - 3; i += 14) { img.px(bx + i, yy + 1, I[5]); img.px(bx + i + 1, yy + 1, I[4]); } }
    if (k % 2 === 0 || n === 1) { const hx = bx + bw - 12; hasp(img, hx, y + Math.round(h / 2) - 3, 12, 4); padlock(img, hx + 3, y + Math.round(h / 2) + 1, 6); } }
  box(img, x - 1, y + h, w + 2, 3, ST, 5, { hi: 2 }); }
// a fascia (name) board: a dull-dyed board with a painted rule and bars of writing, brass nail heads at the corners
export function fascia(img, x, y, w, h, R = GR, b = 3, o = {}) { box(img, x, y, w, h, WD, 3, { hi: 2 }); for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) img.px(x + i, y + j, idx(R, b + (j === 2 ? 1 : 0) + (i === w - 3 ? 1 : 0) - (j === h - 3 ? 1 : 0)));
  const L = Math.min(w - 16, o.len ?? w - 20), sx = x + Math.round((w - L) / 2); for (let i = 0; i < L; i++) if ((i + 3) % 7 < 5 || i % 11 === 0) { img.px(sx + i, y + Math.round(h / 2) - 1, WX[1]); img.px(sx + i, y + Math.round(h / 2), WX[1 - ((i >> 3) % 2)]); }
  for (const [px, py] of [[x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]]) img.px(px, py, BZ[5]); }
// a banner hung by a crossbar: dye ramp R base b, a stripe, swallow tail; x, y top-left, w wide, h long
export function banner(img, x, y, w, h, R, b, o = {}) { cylH(img, x - 3, y - 3, w + 6, 3, WD, 4); for (const px of [x - 3, x + w + 2]) { img.px(px, y - 3, BZ[5]); img.px(px, y - 2, BZ[3]); }
  for (let i = 0; i < w; i++) { const f = (i + (o.ph ?? 0)) % 9, ft = f < 2 ? 1 : f < 5 ? 0 : -1, tail = o.tail ? Math.round(o.tail * (1 - Math.abs(i - (w - 1) / 2) / ((w - 1) / 2))) : 0;
    for (let j = 0; j < h - (o.tail ? o.tail - tail : 0); j++) { let c = idx(R, b + ft + (j === 0 ? 1 : 0)); if (o.stripe && j >= o.stripe[0] && j < o.stripe[1]) c = idx(o.stripe[2], o.stripe[3] + ft); img.px(x + i, y + j, c); } } }
// a stack of canvas-wrapped bolts of cloth on a shelf: w wide at (x, yb)
export function bolts(img, x, yb, w, rows = 2, seed = 1) { const set = [[SK, 4], [GR, 3], [WX, 0], [BZ, 3], [CP, 1], [SK, 3], [GR, 4]]; for (let r = 0; r < rows; r++) { let xx = x + (r % 2) * 3; while (xx < x + w - 6) { const bw = 7 + Math.floor(H(xx, r, seed) * 5), [R, b] = set[Math.floor(H(xx, r, seed + 4) * set.length)];
    for (let j = 0; j < 7; j++) for (let i = 0; i < bw; i++) { if (xx + i >= x + w) continue; const t = b + (j === 0 ? 2 : j === 1 ? 1 : j === 6 ? -2 : j === 5 ? -1 : 0) + (i === bw - 1 ? 1 : 0); img.px(xx + i, yb - 7 * (r + 1) + j, idx(R, t)); } for (let j = 0; j < 7; j++) img.px(xx + 2, yb - 7 * (r + 1) + j, idx(R, b - 1)); xx += bw; } } }
// a brass ball (pawnbroker's sign) r radius, banded under the light
export function brassBall(img, cx, cy, r) {
  for (let y = Math.floor(cy - r) - 1; y <= Math.ceil(cy + r) + 1; y++) for (let x = Math.floor(cx - r) - 1; x <= Math.ceil(cx + r) + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r && d <= r + 1.2) img.px(x, y, BZ[1]); }
   for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue; const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.6 - v * 0.7 + nz * 0.35; img.px(x, y, BZ[cl(l > 0.6 ? 4 : l > 0.15 ? 3 : 2, 0, 6)]); } }
// a lit window pane in a dark recess (lamp-lit counting-house glass): a warm panel with a hard-banded glow; x, y, w, h
export function litPane(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = Math.hypot((i - w / 2) / (w / 2), (j - h / 2) / (h / 2)); img.px(x + i, y + j, d < 0.32 ? GO[2] : d < 0.7 ? GO[1] : d < 1.05 ? GO[0] : DP[1]); } }

// a covered stone well-house: limestone kerb 30 high, two stone pillars, a stone lintel and a flat crow-stepped limestone gable, an iron winch (drum, crank, ratchet) with a chain and an iron-banded bucket; x0 left, w wide, floor FY, lintel top ly
export function wellHouse(img, x0, w, FY, ly, o = {}) { const pw = o.pw ?? 12;
  lime(img, x0, FY - 30, w, 30, { ch: 10, b: 4, bw: 22, seed: 3 }); rim(img, x0, FY - 30, w, 30, true, true); box(img, x0, FY - 33, w, 4, ST, 5, { hi: 2 });
  for (const px of [x0 + 5, x0 + w - 5 - pw]) { lime(img, px, ly + 8, pw, FY - 33 - ly - 8, { ch: 14, b: 5, bw: pw, seed: px }); box(img, px - 1, FY - 38, pw + 2, 5, ST, 4, { hi: 1 }); for (let j = ly + 8; j < FY - 38; j++) img.px(px + pw - 1, j, ST[5]); }
  box(img, x0 + 1, ly, w - 2, 8, ST, 5, { hi: 2 }); for (let i = 3; i < w - 3; i += 20) img.px(x0 + i, ly + 7, ST[2]);
  crowStep(img, x0, ly, w, 3, { sw: Math.round(w / 8), sh: o.sh ?? 7 });
  const dy = ly + 16, a = x0 + 5 + pw, b = x0 + w - 5 - pw;                                      // the iron winch between the pillars
  cylH(img, a, dy, b - a, 8, I, 3); for (let x = a + 3; x < b - 3; x += 5) { img.px(x, dy + 2, I[5]); img.px(x, dy + 5, I[1]); }
  rod(img, b, dy + 3, b + 5, dy + 3, I, 3, 2); box(img, b + 4, dy + 3, 3, 12, I, 3, { hi: 1 }); box(img, b + 2, dy + 15, 7, 3, WD, 4, { hi: 1 });
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const d = Math.hypot(i - 3.5, j - 3.5); if (d < 3.8 && d > 1.2) img.px(a + 3 + i, dy + 8 + 0, I[3]); }
  const cx = Math.round((a + b) / 2); chainDrop(img, cx, dy + 7, dy + 30, { s: 6, sp: 4.5 });
  box(img, cx - 7, dy + 30, 14, 13, I, 3, { hi: 1 }); for (const y of [dy + 33, dy + 40]) box(img, cx - 7, y, 14, 2, I, 4, { hi: 1 }); rod(img, cx - 6, dy + 30, cx, dy + 25, I, 3, 1); rod(img, cx + 6, dy + 30, cx, dy + 25, I, 3, 1); rust(img, cx - 5, dy + 33, 6); }
