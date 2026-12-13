import { Tx, W, at, hash, E, lit, pool, shade, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, mod, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, girder, skirting, panels, fillBox, globe, turned, dusk, BK } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';

// a map on a rod: parchment with ink coasts, a graticule and a compass star; hangs from cords to a picture rail at yr
function map(T, x, y, w, h, sd, yr) { const sea = at(Wx, 0.35 + (hash(sd, 1, 2) > 0.5 ? 0.3 : 0));
  for (const cx of [x + 5, x + w - 6]) for (let yy = yr; yy < y - 3; yy++) T.px(cx, yy, at(Wd, 0.7 + (yy & 1)));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (j === 0 || i === 0) ? -0.35 : (i === w - 1 || j === h - 1) ? -0.2 : 0; T.px(x + i, y + j, at(Wx, 0.5 + e + (i > w * 0.6 && j < h * 0.4 ? 0.3 : 0))); }
  const land = (i, j) => { const u = i / w * 4.5 + sd * 3, v = j / h * 3.6 + sd; return K.fbm(u, v, sd, 4) > 0.53; };
  for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) { if (land(i, j)) { const edge = !land(i + 1, j) || !land(i, j + 1) || !land(i - 1, j) || !land(i, j - 1); T.px(x + i, y + j, at(E.bronze, edge ? 1.6 : 2.8 + (!land(i, j - 1) || !land(i + 1, j) ? 0.6 : 0))); } else if (i % 12 === 6 || j % 12 === 6) T.px(x + i, y + j, at(Wx, 0.1)); }
  T.rect(x + 2, y + 2, w - 4, 1, at(E.carpet, 2)); T.rect(x + 2, y + h - 3, w - 4, 1, at(E.carpet, 2)); T.rect(x + 2, y + 2, 1, h - 4, at(E.carpet, 2)); T.rect(x + w - 3, y + 2, 1, h - 4, at(E.carpet, 2));
  for (const yy of [y - 3, y + h]) { for (let i = -2; i < w + 2; i++) { T.px(x + i, yy, at(Wd, 3.6)); T.px(x + i, yy + 1, at(Wd, 2)); T.px(x + i, yy + 2, at(Wd, 1)); } T.rect(x - 4, yy - 0, 2, 3, at(Bz, 3.6)); T.rect(x + w + 2, yy - 0, 2, 3, at(Bz, 3.6)); }
  const cx = x + w - 14, cy = y + h - 14; for (let k = -5; k <= 5; k++) { T.px(cx + k, cy, at(Dp, 1)); T.px(cx, cy + k, at(Dp, 1)); } T.px(cx, cy, at(E.carpet, 2)); }
export function mapWall() { const H = 224, T = new Tx(H);
  panels(T, 0, 0, W, H, 1.7, 32);
  for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4.2 : y < 5 ? 3.2 : y < 26 ? 2 + (((x >> 3) % 6 === 0) ? -0.4 : 0) : y < 28 ? 3.6 : y < 31 ? 2.6 : 1.2));
  for (let x = 0; x < W; x++) { T.px(x, 40, at(Bz, 3.4)); T.px(x, 41, at(Bz, 1.8)); }       // a brass picture rail the cords hang from
  const ms = [[10, 56, 96, 84], [124, 62, 66, 60], [208, 52, 80, 92], [304, 60, 100, 70], [420, 50, 80, 100]];
  ms.forEach(([x, y, w, h], i) => map(T, x, y, w, h, 3 + i * 5, 41));
  for (const [x, w] of [[10, 96], [208, 80], [420, 80]]) { const cx = x + (w >> 1); for (let i = 0; i < 14; i++) T.px(cx + 4 + i, 46, at(Bz, 3)); }
  // below: map chests of flat drawers 36 high, brass pulls, on a plinth
  for (const [x0, w] of [[8, 120], [150, 100], [276, 120], [420, 84]]) { const yt = 176;
    for (let y = yt; y < 212; y++) for (let x = x0; x < x0 + w; x++) { const j = y - yt; const dr = (j - 3) % 9; T.px(x, y, at(Wd, j < 3 ? 4 : dr === 8 ? 1 : x === x0 ? 2 : x === x0 + w - 1 ? 3.6 : 3 + (hash(x >> 5, j, 7) > 0.8 ? -0.4 : 0))); }
    for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor(w / 40); c++) { const px = x0 + 20 + c * 40 - 8; T.rect(px, yt + 3 + r * 9 + 3, 7, 1, at(Bz, 3.6)); T.px(px, yt + 3 + r * 9 + 3, at(Bz, 2)); } }
  skirting(T, 212, 12); return T; }

export function leatherPanels() { const H = 192, T = new Tx(H);
  const cols = [[E.carpet, 1.6], [Gs, 1.7], [E.earth, 2.8], [E.glass, 1.4], [E.hall, 2.2], [Lt, 2.2], [E.carpet, 1.3], [Gs, 1.5]];
  fillBox(T, 0, 0, W, H, () => at(Wd, 1.4));
  for (let k = 0; k < 8; k++) { const x0 = k * 64 + 4, w = 56, [R, b] = cols[k], y0 = 46, y1 = 172;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x0 + w; x++) { const u = x - x0, v = y - y0; let t = b;
      if (u < 2 || v < 2) t -= 0.8; else if (u >= w - 2 || v >= y1 - y0 - 2) t += 0.8;
      if (u === 5 || u === w - 6 || v === 5 || v === y1 - y0 - 6) t = Math.max(t, 0) + 0; let c = at(R, t);
      if ((u === 5 || u === w - 6) && v >= 5 && v <= y1 - y0 - 6) c = at(Gd, u === 5 ? 1 : 2.2); if ((v === 5 || v === y1 - y0 - 6) && u >= 5 && u <= w - 6) c = at(Gd, v === 5 ? 2.2 : 1);
      // a diaper of lozenges inside the border, a dot of gilt at each crossing
      if (u > 8 && u < w - 9 && v > 8 && v < y1 - y0 - 9) { const a = (u + v) % 14, d = ((u - v) % 14 + 14) % 14; if (a === 0 || d === 0) c = at(R, b - 0.8); if (a === 0 && d === 0) c = at(Gd, 1.8); if ((u - 8) % 14 === 7 && (v - 8) % 14 === 7 && 0) c = at(Gd, 2); }
      T.px(x, y, c); }
    // a central medallion: a gilt ring with a book in it
    const cx = x0 + (w >> 1), cy = (y0 + y1) >> 1; T.ellipse(cx, cy, 11, 11, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.82 ? at(Gd, u * 0.5 - v * 0.6 > 0.2 ? 2.6 : 1.4) : at(R, b - 0.6 + (u * 0.4 - v * 0.5 > 0.4 ? 0.5 : 0)); });
    K.bell(T, cx, cy - 4, Gd, -1); }
  for (let k = 0; k <= 8; k++) for (let y = 0; y < H - 8; y++) for (let i = -2; i < 3; i++) if (!(k === 8 && i > 0)) T.px(k * 64 + i, y, at(Wd, y < 30 ? 3 : 3 + (i < 0 ? -1 : i > 0 ? 1 : 0)));
  // a frieze of dummy book-backs above the panels, a dado of oak panels below
  for (let x = 4; x < W - 2;) { const k = Math.floor(x / 3), w = 4 + Math.floor(hash(k, 1, 9) * 3), h = 20 + Math.floor(hash(k, 2, 9) * 4), set = BK[Math.floor(hash(k, 3, 9) * BK.length)]; book(T, x, 30, w, h, [set[0], set[1] - 0.4], 9, 0); x += w; if (x > W - 6) break; }
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 6 ? 3 : 1.6));
  for (let y = 30; y < 34; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, [3.8, 3, 2.2, 1][y - 30]));
  for (let y = 172; y < 184; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 174 ? 4 : y < 176 ? 3 : 2.2 + (x % 64 === 6 || x % 64 === 58 ? -0.8 : 0)));
  panels(T, 0, 176, W, 184, 2, 32);
  for (const cx of [32, 160, 288, 416]) { for (let i = 0; i < 8; i++) T.px(cx + i, 100, at(Bz, 3)); lampG(T, cx + 12, 97, { s: 0.7 }); }
  skirting(T, 184, 8); dusk(T, 1); return T; }

// a reading chair seen from the front: a slatted back, a seat, turned front legs
function chair(T, cx, yf) { const R = Wd;
  for (let j = 0; j < 26; j++) for (const s of [-6, 5]) { T.px(cx + s, yf - 42 + j, at(R, 2.4)); T.px(cx + s + 1, yf - 42 + j, at(R, 3.6)); }
  for (let i = -6; i <= 6; i++) { T.px(cx + i, yf - 42, at(R, 4)); T.px(cx + i, yf - 41, at(R, 2.4)); }
  for (const yy of [-36, -31, -26]) for (let i = -5; i <= 5; i++) T.px(cx + i, yf + yy, at(R, 1.6 + (i > 2 ? 0.8 : 0)));
  for (let j = 0; j < 3; j++) for (let i = -8; i <= 8; i++) T.px(cx + i, yf - 18 + j, at(R, [4, 3, 1.6][j]));
  for (const s of [-7, 6]) turned(T, cx + s, yf - 15, yf, 4, 3); }
export function carrels() { const H = 224, T = new Tx(H), FL = 216;
  for (let k = 0; k < 4; k++) bookcase(T, k * 128 + 2, 8, k * 128 + 126, 184, { seed: 130 + k, dim: 0.4 });
  fillBox(T, 0, 184, W, FL, () => at(Wd, 0.6));
  for (let k = 0; k < 4; k++) { const x0 = k * 128;
    // the carrel: two oak partitions with a rounded top, a desk with a sloped book rest
    for (const px of [x0 + 2, x0 + 120]) for (let y = 96; y < FL; y++) for (let i = 0; i < 6; i++) { const top = 96 + Math.round(3 - 3 * Math.cos(Math.min(1, (i + 0.5) / 6 * Math.PI))); if (y < top) continue; T.px(px + i, y, at(Wd, 3 + (i === 0 ? -1.2 : i === 5 ? 1.2 : 0.2))); }
    for (let j = 0; j < 5; j++) for (let x = x0 + 8; x < x0 + 120; x++) T.px(x, FL - 40 + j, at(Wd, [4.6, 4, 3, 2, 1][j]));
    for (let y = FL - 35; y < FL; y++) for (const lx of [x0 + 12, x0 + 108]) for (let i = 0; i < 5; i++) T.px(lx + i, y, at(Wd, 2.6 + (i === 0 ? -1 : i === 4 ? 1 : 0)));
    for (let y = FL - 35; y < FL - 28; y++) for (let x = x0 + 17; x < x0 + 108; x++) T.px(x, y, at(Wd, y === FL - 35 ? 2.6 : 1.8));
    const bx = x0 + 34 + (k * 17) % 20; for (let j = 0; j < 3; j++) { for (let i = 0; i < 22; i++) T.px(bx + i, FL - 43 + j, at(Wx, i === 10 || i === 11 ? 0 : 0.5 + (j === 0 ? 0.8 : 0) + (i > 11 ? 0.2 : 0))); T.px(bx - 1, FL - 43 + j, at(E.carpet, 1.6)); T.px(bx + 22, FL - 43 + j, at(E.carpet, 1.6)); }
    lampG(T, x0 + 94, FL - 40, { s: 1 }); pool(T, x0 + 80, FL - 50, 42, 40, 3, { under: true });
    chair(T, x0 + 60, FL - 2); }
  skirting(T, FL, 8); return T; }

export function clerestory() { const H = 224, T = new Tx(H);
  K.ashlar(T, 0, 0, W, 100, E.stone, 2.3, { seed: 9, ws: [16, 24, 24, 32] });
  for (let k = 0; k < 8; k++) bookcase(T, k * 64 + 2, 100, k * 64 + 62, 216, { seed: 150 + k, up: 3, top: 3, plinth: 4 });
  for (let k = 0; k <= 8; k++) for (let y = 100; y < 218; y++) for (let i = -2; i < 3; i++) T.px(k * 64 + i, y, at(Wd, 3 + (i < 0 ? -1 : i > 0 ? 1 : 0.2)));
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, hw = 9, ys = 36;
    K.inside(T, K.lancet(cx, ys, hw), cx - hw, 4, cx + hw, 90, () => 0);
    K.quarry(T, K.lancet(cx, ys, hw), cx - hw, 0, cx + hw, 90, E.glass, 1.4 + (hash(k, 1, 2) > 0.6 ? 0.8 : 0), { p: 6, seed: k + 1 });
    K.ring(T, 'lancet', cx, ys, hw, 5, 90, E.stone, 3.6, { seed: k });
    for (let x = cx - hw - 5; x < cx + hw + 6; x++) for (let j = 0; j < 3; j++) T.px(x, 90 + j, at(E.stone, [4.6, 3, 1.6][j]));
    // moonlight lying across the cases: a slanted band, hard-edged, a tone lighter, the dither only on its edge
    const slope = 0.55; T.map(cx - hw - 20, 100, cx + hw + 22, 216, (c, x, y) => { const xl = cx - hw - (y - 92) * slope, xr = cx + hw - (y - 92) * slope, e = Math.min(x - xl, xr - x); if (e < 0) return c; return e < 2 && ((x + y) & 1) ? c : lit(c, 1); }); }
  K.cornice(T, 94, Wd, 3); // an oak string course between stone and cases
  for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) T.px(x, 94 + j, at(Wd, [4.4, 3.6, 2.6, 2, 1.4, 0.8][j]));
  skirting(T, 216, 8); dusk(T, 1); return T; }
