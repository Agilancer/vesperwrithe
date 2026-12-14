// Bellmourn parallax, part D: the twelve silhouettes (alpha strips in the darkest ramps, a one-step lighter rim on the upper right).
import * as Q from './_parallax_kit.mjs';
const { Tx, K, P, at, hash, lit, vn, W, Cd, St, Dp, Fl, Wd, dk, fillR, rim, silGable, silChim, Dk } = Q;
const thick = (T, x0, y0, x1, y1, w, t) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2 + 1; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) T.px(Math.round(x) + a - (w >> 1), Math.round(y) + b - (w >> 1), dk(t)); } };
const disc = (T, cx, cy, r, t) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) T.px(Math.round(cx + x), Math.round(cy + y), dk(t)); };
const ell = (T, cx, cy, rx, ry, t) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) T.px(Math.round(cx + x), Math.round(cy + y), dk(t)); };
const out = (T, d = 2) => { rim(T, d); return T; };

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
// 32 a crooked half-timber row
export function silCrookedRow() { const T = new Tx(208), H = 208; for (let k = 0; k < 5; k++) { const x0 = k * 102 - 8, w = 100, lean = (k % 2 ? 1 : -1) * 5, h1 = 74, h2 = 66, t = 1.2 + (k % 3) * 0.4;
  T.poly([[x0 + 4, H], [x0 + 4 + lean * 0.5, H - h1], [x0 - 6, H - h1], [x0 - 6 + lean, H - h1 - h2], [x0 + w + 6 + lean, H - h1 - h2], [x0 + w + 6, H - h1], [x0 + w - 4, H - h1], [x0 + w - 4, H]], () => dk(t));
  T.poly([[x0 - 12 + lean, H - h1 - h2], [x0 + w / 2 + lean + 6, H - h1 - h2 - 38 - (k % 3) * 6], [x0 + w + 12 + lean, H - h1 - h2]], () => dk(t + 0.3)); silChim(T, x0 + 20 + lean, H - h1 - h2 - 6, 9, 22, 1, t + 0.3);
  for (let q = 0; q < 3; q++) for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) if (hash(k, q, 8) > 0.35) T.px(x0 + 14 + q * 30 + i + lean, H - h1 - h2 + 18 + j, at(Fl, 2.2)); }
  return out(T); }
// 33 tree crowns over a wall
export function silTreeCrowns() { const T = new Tx(208), H = 208; fillR(T, 0, H - 44, W, H, 1.5); for (let x = 0; x < W; x++) { T.px(x, H - 45, dk(2.2)); T.px(x, H - 46, dk(2.2)); }
  for (let k = 0; k < 7; k++) { const cx = 36 + k * 73, r = 34 + Math.floor(hash(k, 1, 3) * 18), ty = H - 44 - 40 - Math.floor(hash(k, 2, 3) * 30); fillR(T, cx - 3, ty, cx + 3, H - 44, 1.2); for (const [dx, dy, rr] of [[-r * 0.5, 0, r * 0.62], [r * 0.5, 2, r * 0.6], [0, -r * 0.35, r * 0.7], [-r * 0.2, r * 0.3, r * 0.55], [r * 0.25, r * 0.28, r * 0.5]]) disc(T, cx + dx, ty - r * 0.2 + dy, Math.round(rr), 1 + ((cx + dx) % 3) * 0.15); }
  return out(T); }
// 34 a cart and horse far down the road
export function silCartHorse() { const T = new Tx(168), H = 168; for (let x = 0; x < W; x++) fillR(T, x, H - 10 - Math.round(3 * Math.sin(x / 70)), x + 1, H, 1.2);
  for (let k = 0; k < 6; k++) silGable(T, 40 + k * 90, H - 8, 40, 36 + (k * 11 % 20), 18, 1.3);
  const bx = 120, gy = H - 12; // cart
  fillR(T, bx, gy - 30, bx + 46, gy - 22, 2); fillR(T, bx - 4, gy - 30, bx + 50, gy - 28, 2.2); for (let k = 0; k < 4; k++) fillR(T, bx + 2 + k * 12, gy - 46, bx + 8 + k * 12, gy - 30, 1.8); for (const wx of [bx + 10, bx + 38]) { disc(T, wx, gy - 12, 12, 1.6); disc(T, wx, gy - 12, 8, 0.4); for (let a = 0; a < 6; a++) thick(T, wx, gy - 12, wx + Math.cos(a * 1.047) * 11, gy - 12 + Math.sin(a * 1.047) * 11, 1, 1.8); }
  thick(T, bx + 50, gy - 26, bx + 84, gy - 24, 2, 2);
  // horse: barrel, neck, head, legs, tail, with a driver on the cart
  const hx = bx + 100; ell(T, hx, gy - 36, 18, 9, 1.8); T.poly([[hx + 12, gy - 40], [hx + 22, gy - 62], [hx + 30, gy - 60], [hx + 20, gy - 36]], () => dk(1.9)); T.poly([[hx + 22, gy - 62], [hx + 38, gy - 54], [hx + 36, gy - 50], [hx + 24, gy - 54]], () => dk(1.9)); T.poly([[hx + 24, gy - 62], [hx + 27, gy - 69], [hx + 29, gy - 62]], () => dk(2));
  for (const lx of [-12, -6, 8, 14]) thick(T, hx + lx, gy - 30, hx + lx + (lx < 0 ? -1 : 1), gy - 2, 3, 1.5); thick(T, hx - 17, gy - 40, hx - 22, gy - 18, 2, 1.8);
  disc(T, bx + 14, gy - 52, 4, 2); fillR(T, bx + 10, gy - 48, bx + 19, gy - 36, 2); return out(T); }
// 35 lamp posts in a row
export function silLamps() { const T = new Tx(176), H = 176; fillR(T, 0, H - 22, W, H, 1.3); for (let x = 0; x < W; x += 64) { fillR(T, x + 8, H - 34, x + 36, H - 22, 1.5); }
  for (let k = 0; k < 8; k++) { const x = 20 + k * 64, h = 92; fillR(T, x, H - 22 - h, x + 4, H - 22, 1.6); fillR(T, x - 3, H - 30, x + 7, H - 22, 1.6); fillR(T, x - 2, H - 22 - h + 18, x + 6, H - 22 - h + 20, 1.8); thick(T, x + 2, H - 22 - h, x + 2, H - 22 - h - 6, 3, 1.8); fillR(T, x - 5, H - 22 - h - 8, x + 9, H - 22 - h - 6, 1.8);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) T.px(x - 4 + i, H - 22 - h - 8 + 2 + j - 14 + 12 - 12 + 14 - 14 + 0, dk(1.8)); }
  const out2 = out(T); for (let k = 0; k < 8; k++) { const x = 20 + k * 64, h = 92, y0 = H - 22 - h - 22; for (let j = 0; j < 14; j++) for (let i = 0; i < 10; i++) { const edge = i === 0 || i === 9 || j === 0 || j === 13; T.px(x - 3 + i, y0 + j, edge ? dk(1.8) : at(Fl, 2.2 + (1 - Math.max(Math.abs(i - 4.5) / 4.5, Math.abs(j - 6.5) / 6.5)) * 2)); } fillR(T, x - 5, y0 - 3, x + 9, y0, 1.9); }
  return out2; }
// 36 storks on a roof
export function silStorks() { const T = new Tx(176), H = 176; for (let k = 0; k < 4; k++) { const xc = 64 + k * 128, h = 56 + (k % 2) * 14; silGable(T, xc, H, 110, h, 46, 1.4); silChim(T, xc + 22, H - h - 30, 16, 40 + (k % 2) * 4, 2, 1.8);
    if (k % 2 === 0) { const cx = xc + 30, ty = H - h - 30 - 40 - 2; for (let a = -12; a <= 12; a++) { for (let j = 0; j < 6 - Math.abs(a) / 4; j++) T.px(cx + a, ty - j, dk(1.2 + hash(a, j, 3) * 0.6)); } thick(T, cx - 14, ty - 2, cx + 14, ty - 3, 1, 2.2); thick(T, cx - 10, ty - 4, cx - 18, ty - 1, 1, 2.2);
      ell(T, cx, ty - 14, 8, 5, 1.8); thick(T, cx + 6, ty - 16, cx + 12, ty - 26, 2, 1.8); disc(T, cx + 13, ty - 27, 2, 1.8); thick(T, cx + 14, ty - 27, cx + 24, ty - 25, 1, 2.4); thick(T, cx - 8, ty - 15, cx - 15, ty - 12, 2, 1.8); thick(T, cx - 1, ty - 9, cx - 1, ty - 4, 1, 2.2); thick(T, cx + 3, ty - 9, cx + 3, ty - 4, 1, 2.2); }
    else { const cx = xc - 20, ty = H - h - 26; ell(T, cx, ty - 9, 7, 4, 1.8); thick(T, cx + 6, ty - 10, cx + 8, ty - 18, 2, 1.8); disc(T, cx + 9, ty - 19, 2, 1.8); thick(T, cx + 10, ty - 19, cx + 18, ty - 17, 1, 2.4); thick(T, cx - 1, ty - 5, cx - 1, ty + 2, 1, 2.2); thick(T, cx - 6, ty - 10, cx - 13, ty - 8, 2, 1.8); } }
  return out(T); }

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
