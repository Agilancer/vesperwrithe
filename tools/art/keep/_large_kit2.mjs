// The Keep's second large-piece kit (the top-up showpieces of _large_b.mjs, and the extras): carving, plate, cloth leaves.
// Light from the upper right: tops +2, east faces +1, west faces and feet -1; a SUNK carving is the reverse (its sill and west
// cheek catch the light, its head and east cheek are in shadow). Master ramps only. Re-exports the Keep's scenery kit.
import { Img, Shape, render, outline, stamp, chainV, chainS, cord, bellG, flame, idx, hash, block, cylTone, E, Z, HP, Wd, I, St, S, CP, G, Lt, W, FL, DP, BR, HL, BN,
  done, bx, cy, cH, ba, fl, postV, beamH, oak, ashlar, strap, rivets, rod, bellS, tassel, nail, hoop, ringF, shp, paint, turned, woven, bandAt, peg, OL } from './_scenery_kit.mjs';
export { Img, Shape, render, outline, stamp, chainV, chainS, cord, bellG, flame, idx, hash, block, cylTone, E, Z, HP, Wd, I, St, S, CP, G, Lt, W, FL, DP, BR, HL, BN,
  done, bx, cy, cH, ba, fl, postV, beamH, oak, ashlar, strap, rivets, rod, bellS, tassel, nail, hoop, ringF, shp, paint, turned, woven, bandAt, peg, OL };

// pewter / silver plate: dull grey-blue, never a white blaze; dull gilt: the top step of the gold ramp only as a glint
export const PEW = [E.iron[1], E.iron[2], E.iron[3], E.iron[4], HP.steel[2], HP.steel[3]];
export const GD = [G[0], G[1], G[2], G[3], G[3], G[4]];
export const MB = E.marble, GR = E.grass, CPo = E.carpetPool, LM = E.limeH;
export const fold = (u, n, ph = 0) => Math.sin(u * n * Math.PI * 2 + ph);
export const tone = (f) => (f > 0.55 ? 1 : f < -0.45 ? -1 : 0);
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };

// a mask from character rows: any char in `on` is inside. Returns hit(x, y) in image space (flip mirrors the rows about the box).
export function gridHit(rows, x0, y0, on = 'x', flip = false) { const w = Math.max(...rows.map((r) => r.length));
  return (x, y) => { const j = y - y0, i = flip ? w - 1 - (x - x0) : x - x0; if (j < 0 || j >= rows.length || i < 0 || i >= w) return false; return on.includes(rows[j][i] || '.'); }; }
// a sunk carving in ramp R: the sill and west cheek lit, the head and east cheek shaded
export function sunk(img, hit, x0, y0, x1, y1, R = Wd, base = 1) {
  const m = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && hit(x, y), want = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (m(x, y)) want.push([x, y]);
  for (const [x, y] of want) { let t = base; if (!m(x, y - 1)) t = base - 1; else if (!m(x, y + 1)) t = base + 3; else if (!m(x - 1, y)) t = base + 2; else if (!m(x + 1, y)) t = base - 1; img.px(x, y, idx(R, t)); } }
// a raised carving (relief) in ramp R: top and east lit, foot and west shaded; tn(x, y) adds to the tone
export function relief(img, hit, x0, y0, x1, y1, R = Wd, base = 3, tn) {
  const m = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && hit(x, y), want = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (m(x, y)) want.push([x, y]);
  for (const [x, y] of want) { let t = base; if (!m(x, y - 1)) t += 2; else if (!m(x + 1, y)) t += 1; if (!m(x, y + 1)) t -= 1; else if (!m(x - 1, y)) t -= 1; if (tn) t += tn(x, y) || 0; img.px(x, y, idx(R, t)); } }

// a linenfold panel: a moulded frame, the field carved as linen in vertical folds whose ends are turned over at head and foot
export function linenfold(img, x, y, w, h, R = Wd, b = 3, p = 6) {
  block(img, x, y, w, h, R, b + 1, { hi: 1 });
  const fx = x + 2, fy = y + 2, fw = w - 4, fh = h - 4, n = Math.floor((fw - 2) / p), ox = fx + 1 + Math.floor((fw - 2 - n * p) / 2);
  rc(img, fx, fy, fw, fh, idx(R, b - 2)); hl(img, fx, fy + fh - 1, fw, idx(R, b));            // the sunk ground; its sill catches the light
  // one fold, 6 across: the crease at its west edge, the lit ridge east of the middle; its two ends turned over as a curled lip
  // (the head lip catches the light on its top, the foot is rounded off into shadow). Rows: '.' ground, d b-1, m b, l b+1, L b+2.
  const HEAD = ['.LLL..', 'dmlLl.', 'dmllLd'], BODY = 'dmmllm', FOOT = ['dmllmd', '.dmmd.'], T = { '.': -2, d: -1, m: 0, l: 1, L: 2 };
  for (let k = 0; k < n; k++) for (let yy = fy + 1; yy < fy + fh - 1; yy++) { const r = yy - fy - 1, last = fy + fh - 2 - yy, row = r < 3 ? HEAD[r] : last < 2 ? FOOT[1 - last] : BODY;
    for (let u = 0; u < p; u++) img.px(ox + k * p + u, yy, idx(R, b + T[row[Math.min(5, Math.round(u * 5 / (p - 1)))]])); }
}

// a charger or basin face-on (it stands on its edge): a rim lit on its upper right, a well with its own shaded lip, a boss
export function charger(img, cx, cy0, r, R = PEW, b = 2, o = {}) { const rim = o.rim ?? Math.max(2, Math.round(r * 0.3));
  for (let y = Math.floor(cy0 - r - 1); y <= Math.ceil(cy0 + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy0, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx - dy) / (d * 1.41 + 0.01); let t;
    if (d > r - 1.1) t = b + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0);
    else if (d > r - rim) { t = b + 1 + (l > 0.45 ? 1 : l < -0.5 ? -1 : 0); if (o.gad) { const a = Math.atan2(dy, dx), k = Math.floor((a + Math.PI) / (Math.PI * 2) * o.gad); if (k % 2) t -= 1; } }
    else if (d > r - rim - 1.2) t = b + (l > 0.2 ? -1 : l < -0.3 ? 1 : 0);
    else { t = b; if (d < (o.boss ?? 1.6)) t = b + 1; }
    img.px(x, y, idx(R, t)); }
  // a glint on the rim at the upper right, a soft one on the far lip of the well
  const gx = Math.round(cx + (r - rim / 2 - 0.5) * 0.7), gy = Math.round(cy0 - (r - rim / 2 - 0.5) * 0.7); img.px(gx, gy, idx(R, b + 3)); img.px(gx - 1, gy, idx(R, b + 2));
}
// a covered standing cup: foot, stem with a knop, a deep bowl, a domed cover and its finial (h about 12 to 16)
export function standingCup(img, cx, yb, h = 14, R = GD, b = 2) { const T = (f) => Math.round(yb - h * f);
  turned(img, cx, [[T(1), 0.5], [T(0.94), 1], [T(0.9), 1.5], [T(0.86), 2.5], [T(0.8), 3.5], [T(0.74), 4], [T(0.7), 4], [T(0.6), 3.5], [T(0.5), 2], [T(0.46), 1], [T(0.36), 1], [T(0.32), 2], [T(0.27), 1], [T(0.12), 1], [T(0.08), 2.5], [yb - 1, 4], [yb, 4]], R, b);
  bandAt(img, T(0.7), cx - 4, cx + 3, R, b + 1); bandAt(img, T(0.46), cx - 2, cx + 1, R, b - 1); }
// an ewer: a pear body on a foot, a long spout to the east, a scrolled handle to the west
export function ewer(img, cx, yb, h = 14, R = PEW, b = 2) { const T = (f) => Math.round(yb - h * f);
  turned(img, cx, [[T(1), 1.5], [T(0.9), 1.5], [T(0.8), 2], [T(0.62), 3.5], [T(0.42), 4.5], [T(0.24), 4], [T(0.14), 2], [T(0.08), 2], [yb - 1, 3.5], [yb, 3.5]], R, b);
  for (let k = 0; k < 6; k++) { const x = cx + 4 + k, y = T(0.42) - Math.round(k * 0.9); img.px(x, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 1)); } img.px(cx + 10, T(0.42) - 6, idx(R, b + 2));
  for (const [dx, f] of [[-3, 0.95], [-5, 0.88], [-6, 0.78], [-6, 0.68], [-6, 0.58], [-5, 0.48], [-4, 0.4]]) img.px(cx + dx, T(f), idx(R, b - (f < 0.6 ? 1 : 0)));
  img.px(cx - 2, T(1), idx(R, b + 2)); img.px(cx + 1, T(1) - 1, idx(R, b + 1)); }
// a lidded flagon: a tapering drum, a domed lid with a thumbpiece, a strap handle to the west
export function flagon(img, cx, yb, h = 14, R = PEW, b = 2) { const T = (f) => Math.round(yb - h * f);
  turned(img, cx, [[T(1), 1], [T(0.94), 2.5], [T(0.88), 3.5], [T(0.84), 3], [T(0.12), 4], [T(0.06), 4.5], [yb, 4.5]], R, b);
  bandAt(img, T(0.84), cx - 3, cx + 2, R, b + 2); bandAt(img, T(0.3), cx - 4, cx + 3, R, b - 1); bandAt(img, T(0.06), cx - 5, cx + 4, R, b + 1);
  img.px(cx - 3, T(1) - 1, idx(R, b + 1)); img.px(cx - 4, T(1), idx(R, b));
  for (let j = 0; j < Math.round(h * 0.6); j++) { const y = T(0.82) + j, bow = j < 2 || j > h * 0.6 - 3 ? 5 : 7; img.px(cx - bow, y, idx(R, b - (j > 2 ? 1 : 0))); } }

// a cloth leaf of mantling: a pointed lobe along a curve p0 -> p1 -> p2 whose width swells to wmax; the upper-right side turns
// over to show its gilt lining, the lower-left is in shadow. Rasterised along the curve (never a rotated bitmap).
export function leaf(img, p0, p1, p2, wmax, o = {}) { const N = 60, Rc = o.R || CP, Rl = o.L || G, b = o.b ?? 2, lining = o.lining ?? 0.5, prof = o.prof || ((t) => Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), 0.75));
  for (let i = 0; i <= N; i++) { const t = i / N, x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
    const tx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), ty = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), L = Math.hypot(tx, ty) || 1; let nx = -ty / L, ny = tx / L; if (nx - ny < 0) { nx = -nx; ny = -ny; }
    const hw = wmax * prof(t) / 2; for (let s = -hw; s <= hw; s += 0.5) { const u = hw ? s / hw : 0; let c;
      if (u > 1 - lining * 0.9 && hw > 1) c = idx(Rl, (o.lb ?? 2) + (u > 0.85 ? 1 : 0)); else if (u < -0.55) c = idx(Rc, b - 1); else c = idx(Rc, b + (u > 0.1 ? 1 : 0));
      img.px(Math.round(x + nx * s), Math.round(y + ny * s), c); } } }

// a small carved hound's head in profile (about 11 x 9), facing east (dir 1) or west (-1), in ramp R; a sunk eye and a drooping ear
const HOUND = ['....xx.....', '...xxxx....', '..xxxxxxx..', '.xxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxx..xx.', 'xxxxx......', '.xxxx......', '..xxx......'];
export function houndHead(img, x, y, dir = 1, R = Wd, b = 3) { const hit = gridHit(HOUND, x, y, 'x', dir < 0); relief(img, hit, x, y, x + 10, y + 8, R, b);
  const ex = dir > 0 ? x + 6 : x + 4, nx = dir > 0 ? x + 10 : x; img.px(ex, y + 3, idx(R, b - 2)); img.px(nx, y + 3, idx(R, b - 2));
  for (const [i, j] of [[3, 2], [3, 3], [2, 4], [2, 5]]) img.px(dir > 0 ? x + i : x + 10 - i, y + j, idx(R, b - 1)); }

// a heater shield: per pale of two tinctures (or one), a gilt edge, slight convexity (the east half a step lighter)
export function heater(img, x, y, w, h, A, a, B = null, bb = 0, edge = GD) { const cx = x + w / 2;
  const inside = (i, j) => { const v = j / h; if (v < 0.42) return true; const k = (v - 0.42) / 0.58, half = (w / 2) * Math.sqrt(Math.max(0, 1 - k * k * 0.98)); return Math.abs(i + 0.5 - w / 2) <= half; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const edgeP = !inside(i - 1, j) || !inside(i + 1, j) || j === 0 || !inside(i, j + 1) || !inside(i - 1, j + 1) && i < w / 2 || !inside(i + 1, j + 1) && i >= w / 2;
    const east = i >= w / 2, R = B && east ? B : A, base = B && east ? bb : a; let t = base + (i > w * 0.72 ? 1 : i < w * 0.18 ? -1 : 0) + (j < 2 ? 1 : 0);
    img.px(x + i, y + j, edgeP ? idx(edge, j === 0 || i >= w / 2 ? 3 : 2) : idx(R, t)); }
  return cx; }
// the castle's bell drawn large (h rows tall), lit east, a lip, a crown loop and a clapper
export function bellBig(img, cx, y, h, R = GD, b = 2) { const w0 = h * 0.28, w1 = h * 0.56;
  for (let j = 0; j < h; j++) { const v = j / (h - 1); let hw = v < 0.12 ? w0 * (0.6 + v * 3) : w0 + (w1 - w0) * Math.pow((v - 0.12) / 0.88, 1.8); if (j === h - 1) hw += 1;
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + cylTone(u); if (j === h - 2 || j === h - 1) t += j === h - 1 ? -1 : 1; if (j === 0) t += 1; img.px(x, y + j, idx(R, t)); } }
  img.px(Math.round(cx) - 1, y - 1, idx(R, b)); img.px(Math.round(cx), y - 1, idx(R, b + 1)); img.px(Math.round(cx) - 1, y + h, idx(R, b - 1)); img.px(Math.round(cx), y + h, idx(R, b)); img.px(Math.round(cx), y + h + 1, idx(R, b - 1)); }
