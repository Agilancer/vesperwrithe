// Cloister parallax part D (31 to 36, opaque): a quatrefoil screen, a columbarium of bronze doors, a sundial wall, an ivy-eaten arcade, wall fountains, an apse.
import { Mo, bell, quarry, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Wt, Wx, lancet, roundArch, ring, shaft, cornice, flame, lit, pool, shade, marble, veins, foilP, crown, ivy, balusters, paste, garden, brighten, bellBig, lily } from './_parallax_kit.mjs';
const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, fn(x, y)); };
const base = (T, PY, H) => { for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j < 3 ? 2 : y > H - 4 ? 2.2 : 3.2 + (x % 32 === 0 ? -1 : 0))); } };

// 31. a pierced screen: marble slabs cut with quatrefoils and roundels, the moonlit garden showing through, a plain rail above
export function quatrefoilScreen() { const H = 216, T = new Tx(H), PY = 196, G = new Tx(H);
  garden(G, 0, 30, W, PY, { hz: 150, seed: 3, v: 0 }); for (let k = 0; k < 4; k++) garden(G, 128 * k + 20, 30, 128 * k + 108, PY, { hz: 150, seed: 5 + k, v: [3, 1, 4, 2][k] });
  marble(T, 0, 30, W, PY, 3.5, { seed: 300 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 16; c++) { const cx = 16 + c * 32, cy = 62 + r * 40, n = [4, 4, 6][(c + r) % 3], pr = foilP(cx, cy, 14, n, n === 4 ? Math.PI / 4 : -Math.PI / 2); paste(T, G, pr, cx - 16, cy - 16, cx + 17, cy + 17); }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 16; c++) { const cx = 16 + c * 32, cy = 62 + r * 40, n = [4, 4, 6][(c + r) % 3], pr = foilP(cx, cy, 14, n, n === 4 ? Math.PI / 4 : -Math.PI / 2); for (let y = cy - 16; y < cy + 17; y++) for (let x = cx - 16; x < cx + 17; x++) if (pr(x, y) && (!pr(x + 1, y) || !pr(x, y - 1))) T.px(x, y, at(Mb, 5)); else if (pr(x, y) && (!pr(x - 1, y) || !pr(x, y + 1))) T.px(x, y, at(Mb, 1.6)); }
  for (let x = 0; x < W; x++) for (let y = 12; y < 30; y++) T.px(x, y, at(Mb, y < 14 ? 5 : y > 26 ? 2 : 3.6 + (x % 64 === 0 ? -1 : 0)));
  for (let k = 0; k < 8; k++) { const px = 64 * k; for (let y = 12; y < PY; y++) for (let x = px - 5; x < px + 5; x++) T.px(x, y, at(Mb, 3.8 + (x < px - 3 ? -1 : x > px + 2 ? 0.8 : 0.1))); }
  base(T, PY, H); ivy(T, 200, 20, 280, 160, { seed: 5, dens: 0.8 }); brighten(T, 0); return T; }

// 32. a columbarium wall: rows of niches, each shut by a small bronze door with a name tablet, the odd one open on its urn, a candle in a holder on the ledge
export function columbarium() { const H = 224, T = new Tx(H), PY = 204;
  marble(T, 0, 0, W, H, 3.3, { seed: 310 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 20; c++) { const x0 = 6 + c * 25 + (r % 2 ? 0 : 0), y0 = 30 + r * 40, w = 20, h = 28, kind = hash(c, r, 4);
    for (let y = y0 - 2; y < y0 + h + 2; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { const e = x < x0 || x >= x0 + w || y < y0 || y >= y0 + h; if (e) T.px(x, y, at(Mb, (y < y0 || x >= x0 + w) ? 5 : 1.8)); }
    if (kind < 0.16) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Dp, 0.6)); const ux = x0 + 10; for (let j = 0; j < 14; j++) { const hw = Math.round([3, 4, 5, 5, 4, 3, 3, 3, 4, 4, 3, 2, 2, 2][j]); for (let i = -hw; i <= hw; i++) T.px(ux + i, y0 + h - 1 - j, at(Mb, 3.6 + (i > 0 ? 1 : -0.6))); } }
    else { const tone = kind < 0.5 ? 1.5 : 1.1; for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (x - x0) % 10; T.px(x, y, at(hash(c, r, 9) > 0.7 ? Vd : Bz, (hash(c, r, 9) > 0.7 ? 0.5 : tone) + (x > x0 + 12 ? 0.5 : 0) + (q === 0 ? -0.8 : 0))); } T.rect(x0 + 9, y0 + 12, 2, 3, at(Bz, 5)); T.rect(x0 + 3, y0 + 3, w - 6, 5, at(Mb, 4)); T.rect(x0 + 5, y0 + 5, w - 10, 1, at(Mb, 2)); } }
  for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y < 3 ? 4.8 : y > 22 ? 2 : 3 + (((x >> 3) + (y >> 3)) % 2 ? 0.2 : 0)));
  for (const x of [60, 262, 410]) { T.rect(x - 4, PY - 24, 9, 2, at(Bz, 4)); T.rect(x - 1, PY - 22, 3, 22, at(Bz, 3)); T.rect(x - 2, PY - 38, 5, 14, at(E.wax, 1.6)); flame(T, x, PY - 38, 6, 1); pool(T, x, PY - 40, 40, 40, 2); }
  base(T, PY, H); brighten(T, 0); return T; }

// 33. the sundial wall: three great wall dials of different make between pilasters, the gnomon's shadow falling by the moon
export function sundialWall() { const H = 224, T = new Tx(H), PY = 200;
  marble(T, 0, 0, W, H, 3.5, { seed: 320 });
  const dial = (cx, cy, r, kind, sd) => { T.ellipse(cx, cy, r + 5, r + 5, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.9 ? 5 : 2.6 + (u * 0.5 - v * 0.7 > 0.4 ? 0.6 : 0)));
    T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Mb, 4 + (u * 0.5 - v * 0.7 > 0.4 ? 0.6 : 0)));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; for (let t = r * 0.72; t < r * 0.94; t++) T.px(Math.round(cx + Math.cos(a) * t), Math.round(cy + Math.sin(a) * t), at(Mb, 1.4)); }
    for (let a = 0; a < 6.3; a += 0.05) T.px(Math.round(cx + Math.cos(a) * r * 0.7), Math.round(cy + Math.sin(a) * r * 0.7), at(Mb, 2));
    if (kind === 0) { for (let t = 0; t < r * 0.8; t++) { T.px(cx + Math.round(t * 0.5), cy - Math.round(t * 0.9), at(Bz, 4)); T.px(cx + Math.round(t * 0.5) + 1, cy - Math.round(t * 0.9), at(Bz, 2.6)); } for (let t = 0; t < r * 0.5; t++) T.px(cx - Math.round(t * 0.7), cy - Math.round(t * 0.7) + 2, at(Dp, 0.8)); }
    else if (kind === 1) { T.rect(cx - 1, cy - r + 6, 3, r - 4, at(Bz, 4)); T.poly([[cx - 1, cy], [cx + 2, cy], [cx + 2, cy + r * 0.6]], at(Dp, 0.8)); T.ellipse(cx, cy - 2, 3, 3, (x, y, u, v) => at(Bz, 5)); }
    else { for (let a = 0; a < 6.3; a += 0.4) { const x1 = Math.round(cx + Math.cos(a) * r * 0.3), y1 = Math.round(cy + Math.sin(a) * r * 0.3); T.px(x1, y1, at(Gd, 2)); } T.rect(cx - 1, cy - r * 0.7, 3, r * 0.7, at(Bz, 4)); for (let t = 0; t < r * 0.7; t++) T.px(cx + 2 + Math.round(t * 0.4), cy + t - 1, at(Dp, 0.8)); }
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.78; T.rect(Math.round(cx + Math.cos(a) * (r + 3)) - 1, Math.round(cy + Math.sin(a) * (r + 3)) - 1, 3, 3, at(Bz, 4)); } };
  dial(80, 100, 44, 0, 1); dial(256, 90, 34, 1, 2); dial(430, 104, 48, 2, 3);
  for (const [cx, w] of [[80, 70], [256, 60], [430, 74]]) { for (let x = cx - w / 2; x < cx + w / 2; x++) for (let j = 0; j < 4; j++) T.px(x, 166 + j, at(Mb, [5, 3.4, 2, 3][j])); for (let l = 0; l < 3; l++) T.rect(cx - 16 + l * 4, 174 + l * 6, 32 - l * 8, 2, at(Mb, 4.6)); }
  for (let k = 0; k < 4; k++) { const px = 128 * k + 0; for (let y = 8; y < PY; y++) for (let x = px - 7; x < px + 7; x++) { const u = (x - px + 7) / 14; T.px(x, y, at(Mb, 3.7 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2))); } shaft(T, px, 8, 40, 10, Mb, 3.8, { cap: 8, base: 0 }); }
  cornice(T, 0, Mb, 3.8); base(T, PY, H); ivy(T, 180, 20, 230, 150, { seed: 7, dens: 0.6 }); brighten(T, 0); return T; }

// 34. the ivy-eaten arcade: round arches nearly drowned in ivy, the carved stone showing only at the capitals and the keystones
export function ivyArcade() { const H = 232, T = new Tx(H), PY = 210, G = new Tx(H);
  marble(T, 0, 0, W, H, 3.2, { seed: 330 });
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, hw = 44, ys = 110, open = roundArch(cx, ys, hw); garden(G, cx - hw - 1, 66, cx + hw + 2, PY, { hz: 168, seed: 70 + k, v: [5, 6, 0, 3][k] }); paste(T, G, open, cx - hw - 1, 66, cx + hw + 2, PY); ring(T, 'round', cx, ys, hw, 8, PY, Mb, 4.2, { seed: 340 + k, n: 8 }); }
  for (let k = 0; k < 4; k++) { const px = 128 * k; shaft(T, px, 104, PY, 14, Mb, 3.8, { cap: 10, base: 8 }); }
  cornice(T, 20, Mb, 3.8);
  for (let i = 0; i < 4; i++) ivy(T, 10 + i * 120, 14, 150 + i * 120, 190, { seed: 50 + i, dens: 1.4 });
  for (let k = 0; k < 90; k++) { const x = Math.floor(hash(k, 1, 6) * W), y = 24 + Math.floor(hash(k, 2, 6) * 150); crown(T, x, y, 5 + (k % 4), 3 + (k % 3), k % 3 ? Lf : Gs, 2.2 + (k % 2) * 0.6, { seed: k, sc: 0.15 }); }
  base(T, PY, H); brighten(T, 0); return T; }

// 35. wall fountains: three shell basins under lion-mask spouts, each with its own stream, in a wall of arched recesses
export function wallFountains() { const H = 224, T = new Tx(H), PY = 200;
  marble(T, 0, 0, W, H, 3.4, { seed: 350 });
  [[64, 0], [192, 1], [320, 2], [448, 0]].forEach(([cx, kind], i) => { const hw = 34, ys = 80, open = roundArch(cx, ys, hw);
    fillP(T, open, cx - hw, 40, cx + hw + 1, PY - 40, (x, y) => at(Mb, 2 + (x > cx + 14 ? 0.7 : 0) - (y < 60 ? 0.4 : 0))); ring(T, 'round', cx, ys, hw, 6, PY - 40, Mb, 4.4, { seed: 360 + i, n: 7 });
    // the mask (a bronze lion's face) and its stream falling into a shell basin
    T.ellipse(cx, 96, 10, 11, (x, y, u, v) => at(Bz, 3 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : -0.4))); T.rect(cx - 6, 92, 3, 2, at(Dp, 0.6)); T.rect(cx + 3, 92, 3, 2, at(Dp, 0.6)); T.rect(cx - 3, 99, 7, 5, at(Dp, 0.4)); for (const s of [-1, 1]) for (let j = 0; j < 6; j++) T.rect(cx + s * (10 + j), 84 + j, 2, 3, at(Bz, 3.4));
    const sy = 134; for (let y = 104; y < sy; y++) { const w = kind === 1 ? 5 : 3; for (let x = -((w - 1) >> 1); x <= (w >> 1); x++) T.px(cx + x, y, at(E.glass, 3 + (x > 0 ? 0.8 : 0) + ((y + i) % 5 === 0 ? 1 : 0))); }
    for (let j = 0; j < 14; j++) { const hw2 = 22 - Math.round(Math.pow(1 - j / 13, 2) * 6) * 0 + (j < 6 ? -6 + j : 0); for (let x = -Math.abs(hw2); x <= Math.abs(hw2); x++) { T.px(cx + x, sy + j, at(Mb, 4 + (j === 0 ? 1.2 : 0) + (x > 8 ? 0.8 : x < -10 ? -0.8 : 0) - (j > 11 ? 1 : 0) + ((Math.abs(x) % 6 === 0 && j > 2) ? -0.8 : 0))); } } T.rect(cx - 18, sy, 37, 2, at(E.water, 3.4));
    for (let x = cx - 16; x < cx + 17; x += 6) T.rect(x, sy + 1, 3, 1, at(E.glass, 4)); for (let y = sy + 14; y < PY - 40; y++) for (let x = cx - 4; x < cx + 5; x++) T.px(x, y, at(Mb, 3.4 + (x > cx ? 0.8 : -0.8))); });
  // a long trough at the foot catching it all
  for (let x = 0; x < W; x++) for (let y = PY - 40; y < PY; y++) { const j = y - PY + 40; T.px(x, y, at(Mb, j === 0 ? 5.4 : j < 4 ? 4.2 : j < 12 ? 2.6 : j === 39 ? 2 : 3.4 + (x % 64 === 0 ? -1 : 0))); } for (let x = 0; x < W; x++) for (let y = PY - 34; y < PY - 28; y++) T.px(x, y, at(Wt, 1.6 + (y - PY + 34) * 0.2 + ((x + y * 3) % 13 === 0 ? 1.4 : 0)));
  base(T, PY, H); ivy(T, 100, 20, 150, 160, { seed: 8, dens: 0.6 }); brighten(T, 0); return T; }

// 36. the apse: a half-round arcade of seven bays in perspective-free elevation, tall lit lights, a dim vault, the chapel altar's glow beyond
export function apseArcade() { const H = 232, T = new Tx(H), PY = 210;
  marble(T, 0, 0, W, H, 2.8, { seed: 370 });
  const nb = 8, bw = 64;
  for (let k = 0; k < nb; k++) { const cx = 32 + bw * k, hw = 18, ys = 108 + (k % 2 ? 0 : 0), open = lancet(cx, ys, hw), near = Math.abs(((cx + 224) % 512) - 256) < 100;
    fillP(T, open, cx - hw, 40, cx + hw + 1, PY - 28, (x, y) => at(E.glass, 1.2 + (hash(x >> 2, y >> 2, k) > 0.7 ? 0.5 : 0) + (x > cx + 3 ? 0.5 : 0)));
    quarry(T, open, cx - hw, 40, cx + hw + 1, PY - 28, E.glass, 1.4 + (k % 3 === 1 ? 0.7 : 0), { seed: k + 4, p: 6, light: (x) => (x > cx + 3 ? 1 : 0), pick: (x, y) => (k === 3 && y > 150 && y < 170 ? E.glassG : k === 6 && y > 130 && y < 150 ? E.glassR : null) });
    for (let y = 70; y < PY - 28; y++) T.px(cx, y, at(Mb, 3.2)); ring(T, 'lancet', cx, ys, hw, 5, PY - 28, Mb, 4.2, { seed: 380 + k, n: 6 });
    for (let x = cx - hw - 5; x <= cx + hw + 5; x++) { T.px(x, PY - 28, at(Mb, 5)); T.px(x, PY - 27, at(Mb, 2)); } }
  for (let k = 0; k < nb; k++) { const px = bw * k; for (let y = 24; y < PY; y++) for (let x = px - 7; x < px + 7; x++) { const u = (x - px + 7) / 14; T.px(x, y, at(Mb, 3.5 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2))); } shaft(T, px, 80, PY, 10, Mb, 3.9, { cap: 8, base: 8 }); for (let x = px - 9; x < px + 9; x++) for (let j = 0; j < 3; j++) T.px(x, 24 + j, at(Mb, [5, 3, 2][j])); }
  cornice(T, 6, Mb, 3.8); for (let x = 0; x < W; x++) for (let y = 0; y < 6; y++) T.px(x, y, at(Mb, y < 2 ? 4.4 : 2.6));
  // the sanctuary glow: a candle at the foot of three lights only
  for (const k of [1, 4]) { const cx = 32 + bw * k; T.rect(cx - 1, PY - 14, 3, 10, at(E.wax, 1.6)); flame(T, cx, PY - 14, 5, 1); pool(T, cx, PY - 16, 30, 40, 2); }
  base(T, PY, H); brighten(T, 0); return T; }
