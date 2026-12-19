// Bellmourn parallax, part D: the twelve silhouettes (alpha strips in the darkest ramps, a one-step lighter rim on the upper right).
import * as Q from './_parallax_kit.mjs';
const { Tx, K, P, at, hash, lit, vn, W, Cd, St, Dp, Fl, Wd, dk, fillR, rim, silGable, silChim, Dk } = Q;
const thick = (T, x0, y0, x1, y1, w, t) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2 + 1; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) T.px(Math.round(x) + a - (w >> 1), Math.round(y) + b - (w >> 1), dk(t)); } };
const disc = (T, cx, cy, r, t) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) T.px(Math.round(cx + x), Math.round(cy + y), dk(t)); };
const ell = (T, cx, cy, rx, ry, t) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) T.px(Math.round(cx + x), Math.round(cy + y), dk(t)); };
const out = (T, d = 2) => { rim(T, d); return T; };

// ---- the three nearer silhouettes (crooked row, cart and horse, storks): a cool night-slate ramp one step above the others so they
// read against the #0d0b18 sky, moonlight from the upper left (a one-step rim on the edges with sky above or to the left)
const SL = [Dp[2], Dp[3], St[2], St[3], St[4], St[5]];
const sl = (i) => SL[Math.max(0, Math.min(SL.length - 1, Math.round(i)))];
const sFill = (T, x0, y0, x1, y1, i) => { for (let y = Math.round(y0); y < Math.round(y1); y++) for (let x = Math.round(x0); x < Math.round(x1); x++) T.px(x, y, sl(i)); };
const sPoly = (T, pts, i) => T.poly(pts, () => sl(i));
const sLine = (T, x0, y0, x1, y1, w, i) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2 + 1; for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n; for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) T.px(Math.round(x) + a - (w >> 1), Math.round(y) + b - (w >> 1), sl(i)); } };
const sEll = (T, cx, cy, rx, ry, i) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1.05) T.px(Math.round(cx + x), Math.round(cy + y), sl(i)); };
function rimUL(T, d = 1) { const src = new Uint32Array(T.d), Hh = T.h, A = (x, y) => y >= 0 && y < Hh && (src[y * W + (((x % W) + W) % W)] >>> 24); for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x]; if (!(c >>> 24) || !SL.includes(c)) continue; if (!A(x, y - 1) || !A(x - 1, y)) T.d[y * W + x] = lit(c, d); } return T; }
// a lit (or dark) leaded window: a 2-pane cluster with a mullion, never a lone pixel
const sWin = (T, x, y, w, h, lit_) => { sFill(T, x - 1, y - 1, x + w + 1, y + h + 1, 0); if (!lit_) return; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (i !== (w >> 1) && j !== (h >> 1)) T.px(x + i, y + j, at(Fl, j < h >> 1 ? 3 : 2)); };
// a gable house for the far row: block, pitched roof with its left slope moonlit, chimney with pots, a window or two
function sHouse(T, xc, yb, w, h, rise, o = {}) { const b = o.b ?? 1, x0 = Math.round(xc - w / 2), x1 = x0 + w, yt = yb - h;
  sFill(T, x0, yt, x1, yb, b); sPoly(T, [[x0 - 3, yt], [xc, yt - rise], [xc, yt]], b); sPoly(T, [[xc, yt - rise], [x1 + 3, yt], [xc, yt]], b - 1);
  sFill(T, x0, yt, x1, yt + 2, 0);                                                                   // the eave's shadow on the wall
  if (o.chim) { const cx = Math.round(xc + o.chim * w / 2), ch = o.ch ?? 16, top = yt - Math.round(rise * (1 - Math.abs(cx - xc) / (w / 2 + 3))) - ch; sFill(T, cx, top, cx + 7, yt - 2, b); sFill(T, cx - 1, top - 2, cx + 8, top, b + 1); sFill(T, cx + 1, top - 6, cx + 3, top - 2, b); sFill(T, cx + 4, top - 5, cx + 6, top - 2, b); }
  for (const [dx, dy, lt] of o.wins || []) sWin(T, Math.round(xc + dx), yt + dy, 4, 6, lt); }

// 25 gable and chimney line
export function silGables() { const T = new Tx(192), H = 192; for (let k = 0; k < 7; k++) { const xc = Math.round(36 + k * 73.14), w = 50 + Math.floor(hash(k, 1, 3) * 20), h = 56 + Math.floor(hash(k, 2, 3) * 36), rise = 30 + Math.floor(hash(k, 3, 3) * 18), t = 1.2 + (k % 3) * 0.5;
  silGable(T, xc, H, w, h, rise, t); silChim(T, xc + Math.round(w * 0.2), H - h - Math.round(rise * 0.55), 9, 22 + (k % 2) * 8, k % 2 + 1, t + 0.3); for (let i = 0; i < 2; i++) for (let j = 0; j < 12; j++) for (let q = 0; q < 8; q++) if (hash(k, i * 7 + j, 4) > 0.5 && j % 4 < 2) T.px(xc - w / 2 + 8 + i * 22 + q, H - h + 14 + j, at(Fl, 2.2)); }
  return out(T); }
// 26 spires and weather vanes
export function silSpires() { const T = new Tx(224), H = 224; fillR(T, 0, H - 40, W, H, 1.4);
  for (const [xc, th, sh, bw] of [[70, 80, 90, 26], [200, 60, 60, 20], [330, 90, 100, 28], [450, 50, 46, 18]]) { fillR(T, xc - bw / 2, H - 40 - th, xc + bw / 2, H - 40, 1.8); fillR(T, xc - bw / 2 - 2, H - 42 - th, xc + bw / 2 + 2, H - 38 - th, 2.1); T.poly([[xc - bw / 2 - 1, H - 42 - th], [xc, H - 42 - th - sh], [xc + bw / 2 + 1, H - 42 - th]], () => dk(2));
    const ty = H - 42 - th - sh; thick(T, xc, ty, xc, ty - 14, 1, 2.2); thick(T, xc, ty - 12, xc + 9, ty - 12, 1, 2.2); disc(T, xc - 3, ty - 12, 2, 2.2); thick(T, xc - 5, ty - 12, xc + 4, ty - 12, 1, 2.2); for (const dy of [0, 10]) fillR(T, xc - 2, H - 40 - th + 12 + dy, xc + 2, H - 40 - th + 20 + dy, 0.6); }
  for (let k = 0; k < 8; k++) { const xc = 20 + k * 64; silGable(T, xc, H - 4, 40, 40, 20, 1.4); }
  return out(T); }
// 27 chimney pots and smoke
export function silPotsSmoke() { const T = new Tx(208), H = 208; fillR(T, 0, H - 30, W, H, 1.4);
  for (let k = 0; k < 7; k++) { const x = 18 + k * 73, w = 16 + (k % 3) * 4, h = 30 + (k * 13 % 28), pots = 1 + k % 3; silChim(T, x, H - 30, w, h, pots, 1.8 + (k % 2) * 0.3);
    const sy = H - 30 - h - 12, sx = x + w / 2; for (let j = 0; j < 90; j += 3) { const r = 2 + j / 90 * 7, cx = sx + j * (0.25 + (k % 2) * 0.1) + Math.sin(j * 0.12 + k) * 3, cy = sy - j; for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) if (xx * xx + yy * yy <= r * r) T.px(Math.round(cx + xx), Math.round(cy + yy), at(Cd, 1.6 - j / 90 * 0.9 + (xx > r * 0.3 ? 0.5 : 0))); } }
  return out(T); }
// 28 wall merlons and a banner
export function silMerlons() { const T = new Tx(176), H = 176; fillR(T, 0, H - 70, W, H, 1.8); for (let x = 0; x < W; x += 20) fillR(T, x, H - 70 - 16, x + 12, H - 70, 1.8); for (let x = 0; x < W; x += 64) fillR(T, x + 30, H - 52, x + 33, H - 36, 0.6);
  for (const tx of [100, 360]) { fillR(T, tx, H - 140, tx + 44, H - 70, 2); fillR(T, tx - 3, H - 144, tx + 47, H - 138, 2.2); for (let x = tx - 3; x < tx + 47; x += 12) fillR(T, x, H - 158, x + 8, H - 144, 2); thick(T, tx + 22, H - 158, tx + 22, H - 190 + 30, 2, 2); T.poly([[tx + 24, H - 170], [tx + 52, H - 166], [tx + 46, H - 160], [tx + 52, H - 154], [tx + 24, H - 152]], () => dk(2.6)); }
  return out(T); }
// 29 windmill
export function silWindmill() { const T = new Tx(224), H = 224; for (let x = 0; x < W; x++) fillR(T, x, H - 20 - Math.round(10 * Math.sin(x / W * Math.PI * 4)), x + 1, H, 1.2);
  const cx = 256, yb = H - 24; T.poly([[cx - 30, yb], [cx + 30, yb], [cx + 18, yb - 100], [cx - 18, yb - 100]], () => dk(1.8)); ell(T, cx, yb - 102, 22, 12, 2.2); fillR(T, cx - 22, yb - 102, cx + 22, yb - 96, 2.2);
  const hx = cx, hy = yb - 104; for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), px = -s, py = c; thick(T, hx, hy, hx + c * 88, hy + s * 88, 3, 1.6); T.poly([[hx + c * 22 + px * 3, hy + s * 22 + py * 3], [hx + c * 86 + px * 3, hy + s * 86 + py * 3], [hx + c * 86 + px * 20, hy + s * 86 + py * 20], [hx + c * 22 + px * 20, hy + s * 22 + py * 20]], () => dk(1.4)); for (let r = 28; r < 84; r += 9) thick(T, hx + c * r + px * 3, hy + s * r + py * 3, hx + c * r + px * 20, hy + s * r + py * 20, 1, 2.2); }
  silGable(T, 60, H - 12, 46, 34, 20, 1.5); silGable(T, 440, H - 12, 52, 38, 22, 1.5); return out(T); }
// 30 rooftop washing lines
export function silWashing() { const T = new Tx(192), H = 192; for (let k = 0; k < 6; k++) { const xc = 40 + k * 85, h = 60 + (k * 29 % 40); silGable(T, xc, H, 62, h, 26, 1.4 + (k % 2) * 0.4); }
  for (const [xa, xb, y] of [[10, 170, 70], [170, 340, 60], [340, 520, 74]]) { thick(T, xa, y - 6, xa, y + 40, 2, 1.2); for (let i = 0; i <= xb - xa; i++) { const yy = y + Math.round(Math.sin(Math.PI * i / (xb - xa)) * 8); T.px((xa + i) % W, yy, dk(2.6)); } for (let q = 0; q < (xb - xa) / 14; q++) { const x = xa + 8 + q * 14, yy = y + Math.round(Math.sin(Math.PI * (x - xa) / (xb - xa)) * 8) + 1, w = 6 + q % 3 * 2, h = 10 + (q % 4) * 3; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!(q % 3 === 0 && j < 4 && i > 1 && i < w - 2)) T.px((x + i) % W, yy + j, dk(2.2 - j / h * 0.4)); } }
  return out(T); }
// 31 the bell tower against the moon
export function silBellMoon() { const T = new Tx(240), H = 240, cx = 256; for (let k = 0; k < 7; k++) silGable(T, Math.round(36 + k * 73.14), H, 52, 40 + (k * 17 % 30), 22, 1.2);
  fillR(T, cx - 36, H - 190, cx + 36, H, 1.6); fillR(T, cx - 40, H - 194, cx + 40, H - 186, 2); for (let x = cx - 40; x < cx + 40; x += 16) fillR(T, x, H - 206, x + 10, H - 194, 1.8);
  for (const dx of [-20, 20]) for (let y = H - 176; y < H - 120; y++) for (let x = cx + dx - 11; x < cx + dx + 11; x++) if (K.inShape(x, y, cx + dx - 11, H - 176, 22, 56, 'pointed')) T.px(x, y, dk(0.2));
  fillR(T, cx - 34, H - 156, cx + 34, H - 151, 2.2); disc(T, cx - 20, H - 144, 8, 2.6); fillR(T, cx - 28, H - 152, cx - 12, H - 148, 2.4); T.poly([[cx - 44, H - 206], [cx, H - 250 + 20], [cx + 44, H - 206]], () => dk(1.8)); fillR(T, cx - 1, H - 244, cx + 1, H - 224, 2.2);
  return out(T); }
// 32 a crooked half-timber row: five houses shoulder to shoulder, each jettied storey and roof leaning its own way over a standing
// ground floor, the bressummer's shadow under the jetty, studs and a brace in the plaster, lit leaded windows, chimneys with pots
export function silCrookedRow() { const T = new Tx(208), H = 208, ws = [100, 108, 96, 104, 104]; let x0 = 0;
  ws.forEach((w, k) => { const h1 = 54 + (k * 7) % 14, h2 = 48 + (k * 11) % 14, rise = 34 + (k * 5) % 16, lean = [3, -4, 5, -3, 4][k], b = k % 2 ? 2 : 1, jet = 4,
      top1 = H - h1, top2 = top1 - h2, sh = (y) => Math.round(lean * (top1 - y) / (h2 + rise)), x1 = x0 + w;
    sFill(T, x0, top1, x1, H, b);                                                                           // ground storey stands plumb
    for (let y = top2; y < top1; y++) for (let x = x0 - jet; x < x1 + jet; x++) T.px(x + sh(y), y, sl(b));  // the jetty leans
    sFill(T, x0, top1, x1, top1 + 3, 0);                                                                    // shadow under the jetty
    for (let x = x0 - jet; x < x1 + jet; x++) T.px(x + sh(top1 - 1), top1 - 1, sl(b + 1));                    // the bressummer's lit face
    // studs, a rail and a brace in the dark of the timber, leaning with the storey
    for (let sx = x0 + 6; sx < x1 - 4; sx += 22) for (let y = top2 + 4; y < top1 - 2; y++) { T.px(sx + sh(y), y, sl(b - 1)); T.px(sx + 1 + sh(y), y, sl(b - 1)); }
    for (let x = x0 - jet + 2; x < x1 + jet - 2; x++) { const y = top2 + (h2 >> 1); T.px(x + sh(y), y, sl(b - 1)); }
    for (let i = 0; i < 18; i++) { const y = top1 - 4 - i; T.px(x0 + 30 + i + sh(y), y, sl(b - 1)); T.px(x0 + 31 + i + sh(y), y, sl(b - 1)); }
    // upper windows between the studs (two lit), the roof and a chimney, all leaning
    for (const [dx, lt] of [[12, (k + 1) % 3 !== 0], [56, k % 2 === 0], [78, true]]) if (dx + 6 < w) { const y = top2 + 8; sWin(T, x0 + dx + sh(y), y, 5, 8, lt); }
    const ax = Math.round((x0 + x1) / 2) + sh(top2 - rise), lx = x0 - jet - 3 + sh(top2), rx = x1 + jet + 3 + sh(top2);
    sPoly(T, [[lx, top2], [ax, top2 - rise], [ax, top2]], b); sPoly(T, [[ax, top2 - rise], [rx, top2], [ax, top2]], b - 1);
    for (let x = lx + 2; x < rx - 2; x++) T.px(x, top2, sl(0));
    const cx = x0 + 18 + (k % 2) * 52, cy = top2 - Math.round(rise * Math.max(0, 1 - Math.abs(cx + sh(top2) - ax) / ((rx - lx) / 2))); sFill(T, cx + sh(cy - 14), cy - 16, cx + 8 + sh(cy - 14), cy + 2, b); sFill(T, cx - 1 + sh(cy - 16), cy - 18, cx + 9 + sh(cy - 16), cy - 16, b + 1); for (const px of [1, 5]) sFill(T, cx + px + sh(cy - 20), cy - 22, cx + px + 2 + sh(cy - 20), cy - 18, b);
    // ground floor: a dark door with a lit fanlight, a shop window
    const dx = x0 + (k % 2 ? w - 26 : 12); sFill(T, dx, H - 26, dx + 12, H, 0); sFill(T, dx + 3, H - 24, dx + 9, H - 22, k % 3 ? 0 : 1); sWin(T, x0 + (k % 2 ? 14 : w - 40), H - 34, 18, 10, k !== 2);
    x0 = x1; });
  return rimUL(T); }
// 33 tree crowns over a wall
export function silTreeCrowns() { const T = new Tx(208), H = 208; fillR(T, 0, H - 44, W, H, 1.5); for (let x = 0; x < W; x++) { T.px(x, H - 45, dk(2.2)); T.px(x, H - 46, dk(2.2)); }
  for (let k = 0; k < 7; k++) { const cx = 36 + k * 73, r = 34 + Math.floor(hash(k, 1, 3) * 18), ty = H - 44 - 40 - Math.floor(hash(k, 2, 3) * 30); fillR(T, cx - 3, ty, cx + 3, H - 44, 1.2); for (const [dx, dy, rr] of [[-r * 0.5, 0, r * 0.62], [r * 0.5, 2, r * 0.6], [0, -r * 0.35, r * 0.7], [-r * 0.2, r * 0.3, r * 0.55], [r * 0.25, r * 0.28, r * 0.5]]) disc(T, cx + dx, ty - r * 0.2 + dy, Math.round(rr), 1 + ((cx + dx) % 3) * 0.15); }
  return out(T); }
// 34 a cart and horse far down the road: a laden two-wheeled cart with its carter on the shaft, a walking draught horse, and the
// road's houses behind (gables, chimneys, a pollard tree, a paling fence)
export function silCartHorse() { const T = new Tx(168), H = 168, gy = H - 12; for (let x = 0; x < W; x++) sFill(T, x, H - 10 - Math.round(2 * Math.sin(x / W * Math.PI * 4)), x + 1, H, 1);
  for (const [xc, w, h, r, ch, wins] of [[40, 44, 34, 20, 0.5, [[-12, 10, 1]]], [318, 52, 40, 24, -0.5, [[8, 12, 1]]], [380, 40, 30, 18, 0, []], [446, 56, 44, 26, 0.45, [[-14, 12, 1], [6, 12, 0]]]])
    sHouse(T, xc, H - 10, w, h, r, { b: 1, chim: ch || undefined, ch: 12, wins });
  // a pollard willow: a short trunk and a ragged knot of crown
  sFill(T, 92, H - 44, 98, H - 10, 1); for (const [dx, dy, rx, ry] of [[-10, -50, 12, 9], [8, -52, 13, 9], [-2, -60, 11, 8], [0, -46, 15, 7]]) sEll(T, 95 + dx, H + dy, rx, ry, 1);
  for (let a = 0; a < 9; a++) { const x = 80 + a * 4, y = H - 40 + (a % 3) * 2; sFill(T, x, y, x + 2, y + 8 + (a % 2) * 4, 1); }
  // paling fence along the road
  for (let x = 480; x < 512 + 20; x += 5) sFill(T, x, H - 22 + (x % 3 === 0 ? -2 : 0), x + 2, H - 10, 1); sFill(T, 480, H - 18, 532, H - 16, 1);
  // the cart: bed, side boards, a sack load mounded and roped, two wheels with rims, spokes and hubs (sky shows between the spokes)
  const bx = 120;
  sFill(T, bx - 2, gy - 30, bx + 50, gy - 25, 2); sLine(T, bx, gy - 26, bx - 6, gy - 2, 2, 1); sFill(T, bx, gy - 40, bx + 48, gy - 30, 2); for (let x = bx + 8; x < bx + 48; x += 12) sFill(T, x, gy - 40, x + 1, gy - 30, 1);
  for (const [dx, dy, rx, ry] of [[10, -44, 10, 6], [26, -46, 11, 7], [40, -43, 9, 5]]) sEll(T, bx + dx, gy + dy, rx, ry, 2);
  sLine(T, bx + 2, gy - 48, bx + 46, gy - 44, 1, 1);
  { const wx = bx + 24; for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) { const d = x * x + y * y; if (d <= 200 && d >= 132) T.px(wx + x, gy - 14 + y, sl(3)); }
    for (let a = 0; a < 8; a++) sLine(T, wx, gy - 14, wx + Math.cos(a * 0.785 + 0.2) * 12, gy - 14 + Math.sin(a * 0.785 + 0.2) * 12, 1, 2); sFill(T, wx - 2, gy - 16, wx + 3, gy - 11, 3); }
  sLine(T, bx + 48, gy - 28, bx + 88, gy - 30, 2, 2);                                               // the shafts run forward to the collar
  // the carter on the front of the cart: hunched, a broad hat, the reins
  sEll(T, bx + 48, gy - 48, 5, 7, 2); sFill(T, bx + 44, gy - 44, bx + 54, gy - 36, 2); sEll(T, bx + 49, gy - 58, 3, 3, 2); sFill(T, bx + 43, gy - 61, bx + 56, gy - 59, 3); sFill(T, bx + 46, gy - 64, bx + 53, gy - 61, 2);
  sLine(T, bx + 52, gy - 46, bx + 106, gy - 46, 1, 2);
  // the horse, walking right: quarters, barrel, chest, a crested neck, a long head bowed to the road, ears, a full tail; one fore and one hind leg lifted
  const hx = bx + 104;
  sEll(T, hx - 12, gy - 31, 9, 9, 2); sEll(T, hx, gy - 30, 16, 8, 2); sEll(T, hx + 12, gy - 32, 7, 9, 2);
  sPoly(T, [[hx + 9, gy - 38], [hx + 18, gy - 54], [hx + 25, gy - 55], [hx + 22, gy - 30]], 2);
  sPoly(T, [[hx + 18, gy - 55], [hx + 23, gy - 58], [hx + 36, gy - 44], [hx + 34, gy - 40], [hx + 30, gy - 40], [hx + 21, gy - 47]], 2);
  sPoly(T, [[hx + 19, gy - 56], [hx + 20, gy - 62], [hx + 23, gy - 57]], 2); sLine(T, hx + 10, gy - 39, hx + 18, gy - 55, 2, 1);   // ear, the mane in shade
  sLine(T, hx + 18, gy - 36, hx + 24, gy - 30, 2, 1);                                                // the collar
  for (const [x0, k0, x1, k1, x2] of [[hx + 13, hx + 15, gy - 13, hx + 14, gy - 1], [hx + 8, hx + 14, gy - 15, hx + 20, gy - 6], [hx - 12, hx - 15, gy - 13, hx - 13, gy - 1], [hx - 6, hx - 4, gy - 14, hx - 8, gy - 4]]) {
    sLine(T, x0, gy - 26, k0, x1, 3, 2); sLine(T, k0, x1, k1, x2, 2, 2); sFill(T, k1 - 1, x2 - 1, k1 + 3, x2 + 1, 1); }
  sLine(T, hx - 20, gy - 36, hx - 23, gy - 28, 3, 1); sLine(T, hx - 23, gy - 28, hx - 21, gy - 15, 2, 1);
  return rimUL(T); }
// 35 lamp posts in a row
export function silLamps() { const T = new Tx(176), H = 176; fillR(T, 0, H - 22, W, H, 1.3); for (let x = 0; x < W; x += 64) { fillR(T, x + 8, H - 34, x + 36, H - 22, 1.5); }
  for (let k = 0; k < 8; k++) { const x = 20 + k * 64, h = 92; fillR(T, x, H - 22 - h, x + 4, H - 22, 1.6); fillR(T, x - 3, H - 30, x + 7, H - 22, 1.6); fillR(T, x - 2, H - 22 - h + 18, x + 6, H - 22 - h + 20, 1.8); thick(T, x + 2, H - 22 - h, x + 2, H - 22 - h - 6, 3, 1.8); fillR(T, x - 5, H - 22 - h - 8, x + 9, H - 22 - h - 6, 1.8);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) T.px(x - 4 + i, H - 22 - h - 8 + 2 + j - 14 + 12 - 12 + 14 - 14 + 0, dk(1.8)); }
  const out2 = out(T); for (let k = 0; k < 8; k++) { const x = 20 + k * 64, h = 92, y0 = H - 22 - h - 22; for (let j = 0; j < 14; j++) for (let i = 0; i < 10; i++) { const edge = i === 0 || i === 9 || j === 0 || j === 13; T.px(x - 3 + i, y0 + j, edge ? dk(1.8) : at(Fl, 2.2 + (1 - Math.max(Math.abs(i - 4.5) / 4.5, Math.abs(j - 6.5) / 6.5)) * 2)); } fillR(T, x - 5, y0 - 3, x + 9, y0, 1.9); }
  return out2; }
// 36 storks on a roof: four steep gables with chimneys, a stick nest on two of them, a stork standing on one leg in each nest,
// one more on a ridge clattering its beak, one gliding in with its legs trailing
const stork = (T, cx, ty, f = 1) => {                                     // standing: feet at (cx, ty), facing f
  sEll(T, cx, ty - 16, 7, 4, 3); sPoly(T, [[cx - 6 * f, ty - 18], [cx - 10 * f, ty - 16], [cx - 9 * f, ty - 13], [cx - 5 * f, ty - 13]], 1);        // body, the black tail and wing tips
  sFill(T, Math.min(cx - 6 * f, cx), ty - 14, Math.max(cx - 6 * f, cx) + 1, ty - 12, 1);
  sLine(T, cx + 5 * f, ty - 18, cx + 7 * f, ty - 24, 2, 3); sLine(T, cx + 7 * f, ty - 24, cx + 6 * f, ty - 29, 2, 3); sEll(T, cx + 7 * f, ty - 30, 2, 2, 3);
  sLine(T, cx + 9 * f, ty - 30, cx + 17 * f, ty - 27, 1, 4); sLine(T, cx + 9 * f, ty - 31, cx + 13 * f, ty - 29, 1, 4);         // the long beak
  sLine(T, cx, ty - 12, cx, ty, 1, 2); sLine(T, cx, ty - 9, cx - 3 * f, ty - 7, 1, 2); sLine(T, cx - 3 * f, ty - 7, cx - 1 * f, ty - 5, 1, 2); };   // one leg, the other tucked
const nest = (T, cx, ty) => { for (let a = -13; a <= 13; a++) { const h = 6 - Math.floor(Math.abs(a) / 3); sFill(T, cx + a, ty - h, cx + a + 1, ty + 1, (a & 2) ? 1 : 2); }
  for (const [x0, y0, x1, y1] of [[-16, -2, -6, -4], [6, -5, 17, -1], [-12, -6, -3, -7], [4, -7, 12, -8]]) sLine(T, cx + x0, ty + y0, cx + x1, ty + y1, 1, 2); };
export function silStorks() { const T = new Tx(176), H = 176;
  const hs = [[60, 104, 54, 48, 0.3], [186, 92, 70, 40, -0.35], [318, 112, 58, 50, 0.25], [446, 96, 66, 42, -0.3]];
  hs.forEach(([xc, w, h, rise, ch], k) => { sHouse(T, xc, H, w, h, rise, { b: k % 2 ? 2 : 1, wins: [[-w / 4, 14, k !== 1], [w / 4 - 4, 14, k === 1 || k === 2], [-w / 4, 34, false], [w / 4 - 4, 34, k % 2 === 0]] });
    const cx = Math.round(xc + ch * w / 2), top = H - h - Math.round(rise * (1 - Math.abs(cx - xc) / (w / 2 + 3))) - 28, b = k % 2 ? 2 : 1;
    sFill(T, cx - 7, top, cx + 7, H - h - 2, b); sFill(T, cx - 8, top - 3, cx + 8, top, b + 1); if (k % 2) for (const px of [-5, 1]) sFill(T, cx + px, top - 9, cx + px + 3, top - 3, b);
    if (k % 2 === 0) { nest(T, cx, top - 3); stork(T, cx + (k ? -2 : 2), top - 4, k ? -1 : 1); } });
  stork(T, 186 + 4, H - 70 - 40 + 1, -1);                                                         // on the ridge of the second house
  // one gliding in from the right: wings spread and fingered at the tips, neck out, legs trailing
  const gx = 250, gyy = 36; sEll(T, gx, gyy, 7, 3, 3); sLine(T, gx - 6, gyy, gx - 14, gyy - 1, 2, 3); sEll(T, gx - 15, gyy - 1, 2, 2, 3); sLine(T, gx - 17, gyy - 1, gx - 26, gyy + 1, 1, 4);
  sLine(T, gx + 6, gyy + 1, gx + 20, gyy + 2, 1, 2);
  // the wings on the upstroke, the far one a step darker behind the near, black flight feathers fingered at the tips
  for (const [dx, b] of [[3, 1], [0, 3]]) { sPoly(T, [[gx - 5 + dx, gyy - 1], [gx + 4 + dx, gyy - 1], [gx + 12 + dx, gyy - 15], [gx + 4 + dx, gyy - 19]], b);
    for (let i = 0; i < 4; i++) sLine(T, gx + 5 + dx + i * 2, gyy - 17 + i, gx + 8 + dx + i * 3, gyy - 23 + i, 1, b === 3 ? 1 : 0); }
  return rimUL(T); }

export const D = [
  { k: 'sil_gables', title: 'Silhouette: gable and chimney line with a few lit windows', paint: silGables },
  { k: 'sil_spires', title: 'Silhouette: spires and weather vanes over low roofs', paint: silSpires },
  { k: 'sil_pots_smoke', title: 'Silhouette: chimney stacks and pots with smoke columns', paint: silPotsSmoke },
  { k: 'sil_merlons', title: 'Silhouette: wall merlons, two towers and a banner', paint: silMerlons },
  { k: 'sil_windmill', title: 'Silhouette: a tower windmill with its sails over low roofs', paint: silWindmill },
  { k: 'sil_washing', title: 'Silhouette: gables with washing lines and hung cloth', paint: silWashing },
  { k: 'sil_bell_moon', title: 'Silhouette: bell tower with the bell in its belfry', paint: silBellMoon },
  { k: 'sil_crooked_row', title: 'Silhouette: crooked half-timber row, jettied', paint: silCrookedRow },
  { k: 'sil_tree_crowns', title: 'Silhouette: tree crowns over a garden wall', paint: silTreeCrowns },
  { k: 'sil_cart_horse', title: 'Silhouette: a cart and horse far down the road', paint: silCartHorse },
  { k: 'sil_lamps', title: 'Silhouette: lamp posts in a row, lanterns lit', paint: silLamps },
  { k: 'sil_storks', title: 'Silhouette: storks on a roof and a nest on a chimney', paint: silStorks },
];
