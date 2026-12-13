// parallax round-2 rebuilds: broken cloud banks, plate sundials, slab-covered columbarium, dimmer lantern walk
import { Tx, W, at, hash, E, Mb, Dp, Lf, Bz, Gd, Vd, lit, pool, marble, ivy, flame, shade, moon, cornice, shaft, brighten, veins } from './_parallax_kit.mjs';
import { flame as fl2 } from './_parallax_kit.mjs';
const base = (T, PY, H) => { for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j < 3 ? 2 : y > H - 4 ? 2.2 : 3.2 + (x % 32 === 0 ? -1 : 0))); } };

export function moonClouds() { const H = 176, T = new Tx(H);
  for (let y = 0; y < H; y++) { const t = y / (H - 1) * 5.2, k = Math.floor(t), fr = t - k; for (let x = 0; x < W; x++) T.px(x, y, at(E.sky, 1 + k + (fr > 0.72 && ((x + y * 3) % 4 < 2 + Math.floor((fr - 0.72) * 14)) ? 1 : 0))); }
  const mx = 372, my = 66; moon(T, mx, my, 16, 3);
  // banks: heaps of overlapping flat-bottomed puffs with a hard lit crown and a dark belly, gaps of sky between; each placed three times so it wraps
  const bank = (x0, y0, w, h, sd) => { for (let wrap = -1; wrap <= 1; wrap++) { const n = Math.max(3, Math.round(w / 16)); for (let k = 0; k < n; k++) { const bx = x0 + wrap * W + (k + 0.5) * w / n + (hash(k, 1, sd) - 0.5) * 8, rr = h * (0.5 + hash(k, 2, sd) * 0.6) * (1 - Math.abs(k / (n - 1) - 0.5) * 0.9), by = y0 - rr * 0.2;
      T.ellipse(bx, by, rr * 1.35, rr, (x, y, u, v) => { if (y > y0) return 0; const s = u * 0.5 - v * 0.8; let t = 2.2 + (s > 0.5 ? 1.8 : s > 0.1 ? 0.9 : s < -0.5 ? -0.8 : 0); if (v > 0.3) t -= 0.7; const c = T.get(x, y); return at(E.cloud, t); }); } } };
  bank(40, 118, 150, 26, 1); bank(250, 134, 190, 30, 2); bank(60, 74, 90, 14, 3); bank(420, 112, 110, 20, 4); bank(180, 44, 70, 10, 5); bank(0, 150, 60, 14, 6);
  for (let k = 0; k < 18; k++) { const sx = Math.floor(hash(k, 1, 9) * W), sy = 4 + Math.floor(hash(k, 2, 9) * 40); if (Math.abs(sx - mx) < 30) continue; T.px(sx, sy, at(E.moon, 1.2)); if (k % 4 === 0) { T.px(sx - 1, sy, at(E.sky, 6)); T.px(sx + 1, sy, at(E.sky, 6)); T.px(sx, sy - 1, at(E.sky, 6)); T.px(sx, sy + 1, at(E.sky, 6)); } }
  return T; }

export function sundialWall() { const H = 224, T = new Tx(H), PY = 200;
  marble(T, 0, 0, W, H, 3.5, { seed: 320 });
  // a plate on a wall: hour lines fanning from the gnomon's root, one bronze rod, one dark shadow along the hour; no hands, no ticks
  const dial = (cx, cy, w, h, ang, sd) => { for (let y = cy - h / 2; y < cy + h / 2; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { const e = Math.min(x - (cx - w / 2), cx + w / 2 - 1 - x, y - (cy - h / 2), cy + h / 2 - 1 - y); T.px(x, y, at(Mb, e === 0 ? (y === cy - h / 2 || x === cx + w / 2 - 1 ? 5 : 1.8) : e < 3 ? 4.6 : 4 + (x > cx + w / 4 ? 0.5 : 0))); }
    const rx = cx, ry = cy - h / 2 + 8; for (let i = -5; i <= 5; i++) { const a = i * 0.26; for (let t = 4; t < h * 1.2; t++) { const x = Math.round(rx + Math.sin(a) * t), y = Math.round(ry + Math.cos(a) * t); if (Math.abs(x - cx) < w / 2 - 3 && y < cy + h / 2 - 3) T.px(x, y, at(Mb, i === 0 ? 1.2 : 2.2)); } }
    for (let t = 4; t < h * 1.1; t++) { const x = Math.round(rx + Math.sin(ang) * t) + 2, y = Math.round(ry + Math.cos(ang) * t); if (Math.abs(x - cx) < w / 2 - 3 && y < cy + h / 2 - 3) T.px(x, y, at(Dp, 0.8)); }
    for (let i = -5; i <= 5; i++) { const a = i * 0.26, n = (i + 6), x = Math.round(rx + Math.sin(a) * (h * 0.86)), y = Math.round(ry + Math.cos(a) * (h * 0.86)); if (Math.abs(x - cx) < w / 2 - 5 && y < cy + h / 2 - 6) for (let q = 0; q < (n % 3) + 1; q++) T.rect(x - 2 + q * 2, y, 1, 4, at(Mb, 1.4)); }
    T.rect(cx - 1, ry - 4, 3, 5, at(Bz, 4)); for (let t = 0; t < 10; t++) T.px(cx + 1 + (t >> 2), ry - 4 + (t >> 1), at(Bz, 4.4)); };
  dial(80, 98, 74, 88, 0.54, 1); dial(256, 90, 60, 72, -0.4, 2); dial(430, 100, 80, 92, 0.8, 3);
  for (const [cx, w] of [[80, 74], [256, 60], [430, 80]]) { for (let x = cx - w / 2 - 4; x < cx + w / 2 + 4; x++) for (let j = 0; j < 4; j++) T.px(x, 150 + j + (cx === 256 ? -16 : 0) + (cx === 430 ? 4 : 0), at(Mb, [5, 3.4, 2, 3][j])); }
  for (let k = 0; k < 4; k++) { const px = 128 * k; for (let y = 8; y < PY; y++) for (let x = px - 7; x < px + 7; x++) { const u = (x - px + 7) / 14; T.px(x, y, at(Mb, 3.7 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2))); } shaft(T, px, 8, 40, 10, Mb, 3.8, { cap: 8, base: 0 }); }
  cornice(T, 0, Mb, 3.8); base(T, PY, H); ivy(T, 180, 20, 230, 150, { seed: 7, dens: 0.6 }); brighten(T, 0); return T; }

export function columbarium() { const H = 224, T = new Tx(H), PY = 204;
  marble(T, 0, 0, W, H, 3.3, { seed: 310 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 20; c++) { const x0 = 6 + c * 25, y0 = 30 + r * 40, w = 20, h = 28, kd = hash(c, r, 4);
    for (let y = y0 - 2; y < y0 + h + 2; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { const e = x < x0 || x >= x0 + w || y < y0 || y >= y0 + h; if (e) T.px(x, y, at(Mb, (y < y0 || x >= x0 + w) ? 5 : 1.6)); }
    if (kd < 0.14) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Dp, 0.5)); const ux = x0 + 10; for (let j = 0; j < 12; j++) { const hw = [3, 4, 5, 5, 4, 3, 3, 3, 4, 4, 3, 2][j]; for (let i = -hw; i <= hw; i++) T.px(ux + i, y0 + h - 1 - j, at(Mb, 3.6 + (i > 0 ? 1 : -0.6))); } }
    else { // a marble cover slab set in the opening: a chamfered edge, two rows of lettering, a small cross or leaf mark
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const e = Math.min(x - x0, x0 + w - 1 - x, y - y0, y0 + h - 1 - y); T.px(x, y, at(Mb, e === 0 ? (x === x0 + w - 1 || y === y0 ? 4.6 : 2.2) : 3.6 + (x > x0 + 12 ? 0.4 : 0) + (kd > 0.6 ? 0.4 : 0))); }
      for (let l = 0; l < 3; l++) { const lw = 6 + Math.floor(hash(c, r + l, 7) * 8); T.rect(x0 + ((w - lw) >> 1), y0 + 14 + l * 4, lw, 1, at(Mb, 2.2)); } T.rect(x0 + 9, y0 + 4, 2, 6, at(Mb, 2.4)); T.rect(x0 + 7, y0 + 6, 6, 2, at(Mb, 2.4)); if (kd > 0.92) T.rect(x0 + w - 5, y0 + h - 6, 4, 5, at(Mb, 1.8)); } }
  for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y < 3 ? 4.8 : y > 22 ? 2 : 3 + (((x >> 3) + (y >> 3)) % 2 ? 0.2 : 0)));
  for (const x of [60, 262, 410]) { T.rect(x - 4, PY - 24, 9, 2, at(Bz, 3)); T.rect(x - 1, PY - 22, 3, 22, at(Bz, 2.4)); T.rect(x - 2, PY - 36, 5, 12, at(E.wax, 1.4)); flame(T, x, PY - 36, 4, 1); pool(T, x, PY - 38, 26, 26, 1); }
  base(T, PY, H); brighten(T, 0); return T; }

export function lanternWalk() { const H = 192, T = new Tx(H), WY = 140;
  for (const [x, h, w] of [[22, 100, 14], [96, 70, 11], [168, 112, 15], [260, 84, 12], [336, 108, 14], [420, 66, 10], [480, 92, 13]]) cypress(T, x, WY + 4, h, w, Lf, 1.7, { seed: x });
  for (let x = 0; x < W; x++) for (let y = WY; y < H; y++) { const j = y - WY, r = Math.floor(j / 12), ry = j % 12; T.px(x, y, at(Mb, 3.2 + (ry === 0 ? 1.4 : ry === 11 ? -1.4 : 0) + ((x + (r % 2) * 24) % 48 === 0 ? -1.2 : 0) + (j < 3 ? 0.8 : 0))); }
  for (let x = 0; x < W; x++) { T.px(x, WY, at(Mb, 5.4)); T.px(x, WY + 1, at(Mb, 4.4)); T.px(x, WY + 2, at(Mb, 2)); }
  veins(T, 0, WY, W, H, { seed: 31, n: 14 });
  const post = (x, kind, ytop) => { for (let y = ytop; y < WY; y++) for (let i = -1; i <= 1; i++) T.px(x + i, y, at(E.iron, 2 + (i > 0 ? 1.2 : i < 0 ? -0.6 : 0.4)));
    for (let i = -4; i <= 4; i++) T.px(x + i, WY - 1, at(Mb, 4.6 + (i > 0 ? 0.4 : -0.6))); T.rect(x - 3, WY - 8, 7, 7, at(E.iron, 2.4)); T.rect(x - 2, WY - 8, 5, 1, at(E.iron, 3.8));
    const box = (lx, ly, hw2, hh) => { for (let j = 0; j < hh; j++) for (let i = -hw2; i <= hw2; i++) { const edge = Math.abs(i) === hw2 || j === 0 || j === hh - 1; T.px(lx + i, ly + j, edge ? at(E.iron, 2.4 + (i > 0 ? 1 : 0)) : at(E.wax, 0.6 + (j > hh / 2 ? 0.5 : 0))); } T.rect(lx, ly + hh - 5, 1, 3, at(E.wax, 1.6)); flame(T, lx, ly + hh - 5, 3, 1); pool(T, lx, ly + hh - 4, 22, 20, 1); };
    if (kind === 0) { const ly = ytop - 14; box(x, ly, 4, 12); T.poly([[x - 5, ly], [x + 5, ly], [x, ly - 6]], (xx) => at(E.iron, 2.6 + (xx > x ? 0.8 : 0))); }
    else if (kind === 1) { const ly = ytop - 4; for (let i = -9; i <= 9; i++) { T.px(x + i, ly, at(E.iron, 3.4)); if (Math.abs(i) > 6) T.px(x + i, ly + Math.abs(i) - 6, at(E.iron, 3)); } for (const s of [-1, 1]) box(x + s * 8, ly + 4, 3, 11); }
    else { const ly = ytop - 6; for (let j = 0; j < 12; j++) { const hw = 5 - Math.round(Math.abs(j - 5) * 0.35); for (let i = -hw; i <= hw; i++) T.px(x + i, ly + j, Math.abs(i) >= hw ? at(Bz, 3 + (i > 0 ? 1 : -0.6)) : at(E.wax, 0.8)); } T.rect(x - 4, ly - 2, 9, 2, at(Bz, 4)); T.rect(x, ly + 7, 1, 3, at(E.wax, 1.6)); flame(T, x, ly + 7, 3, 1); pool(T, x, ly + 7, 22, 22, 1); } };
  post(64, 0, 78); post(204, 1, 70); post(364, 2, 76); post(468, 0, 84);
  for (let i = 0; i < 40; i++) for (let j = 0; j < 4; j++) T.px(266 + i, WY - 18 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const x of [268, 300]) for (let y = WY - 14; y < WY; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, at(Mb, 3.4 + (i < 1 ? -1 : i > 3 ? 0.8 : 0.2)));
  ivy(T, 120, WY - 4, 170, H, { seed: 61, dens: 0.5 }); brighten(T, 0); return T; }
import { cypress } from './_parallax_kit.mjs';
