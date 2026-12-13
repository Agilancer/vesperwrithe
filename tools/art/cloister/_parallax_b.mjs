// Cloister parallax part B (11 to 16): the tomb street, the rill court, the terrace, the fresco walk, the belfry gables, the chapter-house front.
import { Mo, bell, quarry, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Cl, Wt, Wx, lancet, roundArch, ring, shaft, cornice, flame, chainV, lit, pool, shade, marble, veins, foilP, crown, cypress, hedge, ivy, balusters, moon, figure, paste, garden, brighten, bellBig, lily, ashlar } from './_parallax_kit.mjs';
const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, fn(x, y)); };
const bandRow = (T, y, x0, x1, tones) => { for (let x = x0; x < x1; x++) tones.forEach((t, j) => T.px(x, y + j, at(Mb, typeof t === 'function' ? t(x) : t))); };
// a marble box lit on the right: lit top row, dark foot, a joint every course
function slab(T, x, y, w, h, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (o.c && j % o.c === o.c - 1) t = b - 0.9; T.px(x + i, y + j, at(Mb, t)); } }
// a triangular pediment: apex (cx, y0), eaves at y1, half-width hw, lit on its right slope; a raking cornice line
function pediment(T, cx, y0, y1, hw, b) { T.poly([[cx - hw, y1], [cx, y0], [cx + hw, y1]], (x, y) => at(Mb, b + (x > cx ? 0.5 : -0.3))); for (let i = 0; i <= hw; i++) { const yy = Math.round(y0 + i * (y1 - y0) / hw); T.px(cx + i, yy, at(Mb, b + 2)); T.px(cx - i, yy, at(Mb, b + 1.2)); T.px(cx + i, yy + 1, at(Mb, b + 1)); T.px(cx - i, yy + 1, at(Mb, b - 1)); } }
function tombDoor(T, cx, y0, y1, hw, kind) { const open = kind === 'round' ? roundArch(cx, y0 + hw, hw) : kind === 'pointed' ? lancet(cx, y0 + hw * 1.7, hw) : (x, y) => Math.abs(x + 0.5 - cx) < hw && y >= y0;
  fillP(T, open, cx - hw - 1, y0 - 2, cx + hw + 2, y1, (x, y) => { const lf = x < cx; const q = (x - cx + hw) % 6; let t = 1.6 + (lf ? 0 : 0.5) - (y > y1 - 4 ? 0.8 : 0); if (q === 0) t -= 1; if (Math.abs(x - cx) < 1) t = 0.8; if (hash(x >> 2, y >> 2, 3) > 0.62) return at(Vd, 0.8 + ((x + y) % 5 === 0 ? 1 : 0) + (lf ? 0 : 0.6)); return at(Bz, t); });
  for (let y = y0 + 12; y < y1 - 8; y += 12) for (const s of [-1, 1]) T.rect(cx + s * (hw - 5), y, 2, 2, at(Bz, 5)); T.rect(cx - 2, (y0 + y1) >> 1, 2, 3, at(Bz, 5)); T.rect(cx + 1, (y0 + y1) >> 1, 2, 3, at(Bz, 5)); }

// 11. the tomb street: four family tombs, each its own architecture, cypress in the gaps
export function mausoleumRow() { const H = 232, T = new Tx(H), PY = 218;
  const col = (x, y0, y1, w, b) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const u = i / w; T.px(x + i, y, at(Mb, b + (u < 0.2 ? -1 : u < 0.5 ? 0 : u < 0.8 ? 1 : 0.3))); } T.rect(x - 1, y0 - 2, w + 2, 2, at(Mb, b + 1.4)); T.rect(x - 1, y1, w + 2, 2, at(Mb, b - 0.6)); };
  for (const [x, h, w] of [[116, 92, 12], [240, 112, 13], [372, 96, 12], [496, 104, 12]]) cypress(T, x, PY - 4, h, w, Lf, 1.8, { seed: x });
  // a. the classical front: steps, two columns, a pediment, an acroterion urn, bronze doors
  { const cx = 64; for (let i = 0; i < 3; i++) slab(T, cx - 50 - i * 3, PY - 4 - i * 4 - 4 + 4, 100 + i * 6, 4, 3.6 - i * 0.2); slab(T, cx - 44, 86, 88, 124 - 0, 3.6, { c: 8 }); for (let y = 86; y < 210; y++) T.px(cx + 43, y, at(Mb, 4.4));
    tombDoor(T, cx, 148, 206, 14, 'flat'); for (const dx of [-36, 24]) col(T, cx + dx, 96, 206, 12, 3.8); for (let x = cx - 50; x < cx + 50; x++) for (let j = 0; j < 10; j++) T.px(x, 84 + j - 4, at(Mb, [5, 4, 3, 2.4, 2.2, 2, 3, 3, 3, 3][j] || 3));
    pediment(T, cx, 46, 80, 46, 3.4); T.ellipse(cx, 60, 6, 6, (x, y, u, v) => at(Mb, 2.2 + (u * 0.5 - v * 0.7 > 0.4 ? 1.4 : 0))); T.rect(cx - 1, 38, 3, 8, at(Mb, 4)); T.rect(cx - 3, 36, 7, 3, at(Mb, 4.6)); T.rect(cx - 2, 30, 5, 7, at(Mb, 4.4)); }
  // b. the gothic tomb: a steep gable, a trefoil, a pointed bronze door, pinnacles
  { const cx = 188; slab(T, cx - 38, 110, 76, 108, 3.4, { c: 8 }); T.poly([[cx - 40, 110], [cx, 42], [cx + 40, 110]], (x, y) => at(Mb, 3.6 + (x > cx ? 0.6 : -0.2) + (y % 8 === 7 ? -0.8 : 0))); for (let i = 0; i <= 40; i++) { T.px(cx + i, Math.round(110 - i * 68 / 40), at(Mb, 5.4)); T.px(cx - i, Math.round(110 - i * 68 / 40), at(Mb, 4.4)); } carve(T, foilP(cx, 92, 11, 3), cx - 13, 78, cx + 14, 106, 3.4);
    tombDoor(T, cx, 148, 216, 15, 'pointed'); ring(T, 'lancet', cx, 148 + 15 * 1.7, 15, 5, 216, Mb, 4.4, { seed: 5, n: 5 }); for (const dx of [-38, 36]) { slab(T, cx + dx - 3, 96, 7, 122, 3.6); T.poly([[cx + dx - 4, 96], [cx + dx + 5, 96], [cx + dx, 78]], (x) => at(Mb, 4.6 + (x > cx + dx ? 0.6 : 0))); T.rect(cx + dx - 1, 72, 3, 6, at(Mb, 5)); } }
  // c. the rotunda: a drum, a ribbed dome, a lantern, a round-headed bronze door
  { const cx = 316, ys = 130; slab(T, cx - 40, ys, 80, 218 - ys, 3.4, { c: 8 }); T.ellipse(cx, ys - 2, 40, 30, (x, y, u, v) => (y > ys ? 0 : at(Mb, 3.6 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0) + (Math.abs(((x - cx + 80) % 10) - 5) < 0.6 ? -0.8 : 0)))); for (let x = cx - 42; x < cx + 42; x++) { T.px(x, ys, at(Mb, 5)); T.px(x, ys + 1, at(Mb, 2)); } slab(T, cx - 6, 84, 12, 14, 3.6); T.poly([[cx - 8, 84], [cx + 8, 84], [cx, 66]], (x) => at(Mb, 4.4 + (x > cx ? 0.6 : 0))); T.rect(cx - 1, 56, 3, 10, at(Bz, 4)); T.rect(cx - 4, 62, 9, 2, at(Bz, 3));
    tombDoor(T, cx, 160, 216, 13, 'round'); ring(T, 'round', cx, 173, 13, 5, 216, Mb, 4.2, { seed: 9, n: 5 }); for (let i = 0; i < 3; i++) slab(T, cx - 46 - i * 3, 210 + i * 3, 92 + i * 6, 3, 3.6 - i * 0.3); }
  // d. a canopy tomb: four columns holding a flat roof, a chest and a recumbent figure beneath, a balustrade round the top
  { const cx = 440, x0 = cx - 44; fillP(T, (x, y) => true, x0, 128, x0 + 89, 214, (x, y) => at(Dp, 0.8 + (y < 150 ? 0.4 : 0)));
    slab(T, x0 + 8, 178, 72, 30, 3.8, { c: 10 }); for (let i = 0; i < 60; i++) { const hh = i < 6 ? 6 : i > 52 ? 5 : 8 + Math.round(Math.sin(i / 60 * Math.PI) * 2); T.rect(x0 + 14 + i, 178 - hh + 2, 1, hh - 2, at(Mb, 4.6 + (i % 14 < 3 ? -0.6 : 0.4))); } T.ellipse(x0 + 18, 170, 4, 4, (x, y, u, v) => at(Mb, 5)); for (let i = 0; i < 10; i++) T.rect(x0 + 32 + i * 4, 168 - (i % 2), 2, 3, at(Mb, 4.4));
    for (const dx of [0, 24, 55, 79]) col(T, x0 + dx + 1, 132, 212, 8, 3.8); for (let x = x0 - 6; x < x0 + 96; x++) for (let j = 0; j < 12; j++) T.px(x, 118 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6][j])); balusters(T, x0 - 4, x0 + 94, 100, 18, Mb, 3.8, { p: 6, rh: 3, bh: 3 }); for (let i = 0; i < 3; i++) slab(T, x0 - 8 - i * 3, 210 + i * 3, 104 + i * 6, 3, 3.6 - i * 0.3); }
  for (let y = PY; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(E.earth, y === PY ? 3.2 : 2.2 - (hash(x >> 3, y, 4) > 0.8 ? 0.6 : 0)));
  ivy(T, 218, 110, 262, 200, { seed: 7, dens: 0.4 }); brighten(T, 0); return T; }
function carve(T, pred, x0, y0, x1, y1, base) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!pred(x, y)) continue; let t = base - 1.2; if (!pred(x, y - 1) || !pred(x + 1, y)) t = base - 2.4; else if (!pred(x - 1, y) || !pred(x, y + 1)) t = base + 0.6; T.px(x, y, at(Mb, t)); } }

// 12. the rill court at night: an arcade of round arches along a quay, its reflection broken in still water
export function reflectingRill() { const H = 224, T = new Tx(H), QY = 148, G = new Tx(H);
  const bay = 64, hw = 25, ys = 96;
  marble(T, 0, 40, W, QY, 3.4, { seed: 160 }); cornice(T, 34, Mb, 3.6); for (let x = 0; x < W; x++) for (let y = 12; y < 34; y++) T.px(x, y, at(Mb, y < 14 ? 5 : y > 30 ? 2 : 3 + (x % 16 < 8 ? 0.2 : -0.2)));
  balusters(T, 0, W, 8, 26, Mb, 3.6, { p: 8 });
  for (let k = 0; k < 8; k++) { const cx = 32 + bay * k, open = roundArch(cx, ys, hw); garden(G, cx - hw - 1, 60, cx + hw + 2, QY, { hz: 128, seed: 50 + k, v: [3, 0, 4, 2, 3, 5, 0, 1][k] }); paste(T, G, open, cx - hw - 1, 60, cx + hw + 2, QY); ring(T, 'round', cx, ys, hw, 6, QY, Mb, 4.4, { seed: 170 + k, n: 6 }); }
  for (let k = 0; k < 8; k++) { const px = bay * k; shaft(T, px, ys - 2, QY, 9, Mb, 3.8, { cap: 7, base: 6 }); }
  for (let x = 0; x < W; x++) { T.px(x, QY, at(Mb, 5.2)); T.px(x, QY + 1, at(Mb, 4)); T.px(x, QY + 2, at(Mb, 1.8)); }
  // the water: still, banded, the piers reflected as dark bars, each opening a pale band with the moon's glitter; ripples are long dashes
  for (let y = QY + 3; y < 196; y++) for (let x = 0; x < W; x++) { const t = (y - QY) / 48; T.px(x, y, at(Wt, 0.8 + t * 1.8)); }
  for (let k = 0; k < 8; k++) { const cx = 32 + bay * k; for (let y = QY + 3; y < 196; y++) { const t = (y - QY) / 48, hw2 = Math.round(hw * (1 - t * 0.05)); for (let x = cx - hw2; x < cx + hw2; x++) { const rip = (y + k * 3 + (x >> 4)) % 5 === 0 && hash(x >> 3, y, 9) > 0.4; T.px(x, y, at(Sk, 2.2 - t * 1.2 + (rip ? 1 : 0) + (x > cx + 4 ? 0.3 : 0))); } const px = bay * k; for (let x = px - 5; x < px + 5; x++) if (y < 190 - (k % 3) * 2) T.px(x, y, at(Wt, 0.4)); }
    if (k === 3) { for (let y = QY + 6; y < 192; y += 5) T.rect(cx + 14 + (y % 10 < 5 ? 0 : 2), y, 5 - ((y - QY) >> 5), 2, at(Mo, 1.6)); } }
  for (let y = QY + 4; y < 196; y += 4) for (let x = (y * 7) % 23; x < W; x += 41 + (y % 3) * 13) T.rect(x, y, 7 + (y % 3) * 3, 1, at(Wt, 3.2));
  // the kerb: a coping course, then path flags
  for (let x = 0; x < W; x++) for (let y = 196; y < H; y++) { const j = y - 196; T.px(x, y, at(Mb, j === 0 ? 5.2 : j === 1 ? 4.2 : j === 2 ? 1.6 : j < 12 ? 3 + (x % 48 === 0 ? -1 : 0) : y === 208 ? 2 : 2.8 + (((x + (y > 208 ? 16 : 0)) % 32 === 0) ? -1.2 : 0))); }
  ivy(T, 0, 40, 40, 120, { seed: 41, dens: 0.5 }); ivy(T, 300, 40, 350, 120, { seed: 42, dens: 0.6 }); brighten(T, 0); return T; }

// 13. the terrace: a rusticated retaining wall, a balustrade with urned piers above, a flight of steps between cheek walls
export function terraceBalusters() { const H = 224, T = new Tx(H), WY = 78;
  for (const [x, h, w] of [[20, 70, 14], [74, 46, 10], [150, 82, 15], [330, 60, 12], [410, 76, 14], [480, 44, 10]]) cypress(T, x, WY + 20, h, w, Lf, 1.8, { seed: x });
  for (let x = 0; x < W; x++) for (let y = WY; y < H; y++) { const r = Math.floor((y - WY) / 12), ry = (y - WY) % 12, off = r % 2 ? 24 : 0, q = (x + off) % 48, hv = hash(Math.floor((x + off) / 48), r, 5); let t = 3.3 + (hv > 0.8 ? 0.8 : hv < 0.2 ? -0.7 : 0); if (ry === 0) t += 1.2; else if (ry === 11) t -= 1.6; else if (q === 0) t -= 1.4; else if (ry < 4 && q < 46) t += 0.2; T.px(x, y, at(Mb, t)); }
  veins(T, 0, WY, W, H, { seed: 18, n: 30 });
  // the flight: cheek walls, then steps 7 px high rising to the terrace, a landing
  const fx0 = 200, fx1 = 312; for (let y = WY + 8; y < H; y++) for (let x = fx0; x < fx1; x++) { const k = Math.floor((y - WY - 8) / 7), ry = (y - WY - 8) % 7; T.px(x, y, at(Mb, ry === 0 ? 5.4 : ry === 1 ? 4.4 : ry === 6 ? 2 : 3.4 + (k % 2 ? 0.2 : 0))); }
  for (const [x0, x1] of [[fx0 - 14, fx0], [fx1, fx1 + 14]]) { for (let y = WY - 24; y < H; y++) for (let x = x0; x < x1; x++) { const u = (x - x0) / 14; T.px(x, y, at(Mb, 3.8 + (u < 0.12 ? -1.1 : u > 0.8 ? 0.8 : 0) + ((y - WY) % 12 === 11 ? -1.2 : 0))); } for (let x = x0 - 2; x < x1 + 2; x++) { T.px(x, WY - 28, at(Mb, 5.2)); T.px(x, WY - 27, at(Mb, 4.2)); T.px(x, WY - 26, at(Mb, 3)); T.px(x, WY - 25, at(Mb, 1.8)); } }
  // balustrade runs between piers; urns on the piers (a bowl, a lidded urn, a pine-cone, a sphere)
  const piers = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 64 * k + 32).filter((x) => x < fx0 - 20 || x > fx1 + 20);
  balusters(T, 0, fx0 - 14, WY - 24, 24, Mb, 3.9, { p: 8, rh: 4, bh: 3 }); balusters(T, fx1 + 14, W, WY - 24, 24, Mb, 3.9, { p: 8, rh: 4, bh: 3 });
  piers.forEach((px, i) => { for (let y = WY - 38; y < WY; y++) for (let x = px - 6; x < px + 6; x++) { const u = (x - px + 6) / 12; T.px(x, y, at(Mb, 3.8 + (u < 0.15 ? -1 : u > 0.75 ? 0.9 : 0.1) + (y === WY - 38 ? 1.4 : 0))); } for (let x = px - 8; x < px + 8; x++) for (let j = 0; j < 3; j++) T.px(x, WY - 41 + j, at(Mb, [5.2, 4, 2.4][j])); const type = (i * 3 + 1) % 4, by = WY - 42;
    if (type === 0) { for (let j = 0; j < 12; j++) { const hw = j < 4 ? 3 + j : 7 - (j - 4) * 0.5; for (let x = -Math.round(hw); x <= Math.round(hw); x++) T.px(px + x, by - j, at(Mb, 3.8 + (x > hw * 0.3 ? 1 : -0.6))); } for (let q = 0; q < 5; q++) T.rect(px - 5 + q * 2, by - 16 + (q % 2), 2, 5, at(Lf, 2.6)); }
    else if (type === 1) { for (let j = 0; j < 16; j++) { const hw = Math.round([3, 4, 5, 6, 6, 5, 4, 3, 3, 4, 4, 3, 2, 2, 1, 1][j]); for (let x = -hw; x <= hw; x++) T.px(px + x, by - j, at(Mb, 4 + (x > hw * 0.3 ? 1 : x < -hw * 0.4 ? -0.9 : 0))); } }
    else if (type === 2) { for (let j = 0; j < 14; j++) { const hw = Math.round(5 * Math.sin((j + 2) / 16 * Math.PI)); for (let x = -hw; x <= hw; x++) T.px(px + x, by - j, at(Mb, 4 + (x > 0 ? 1 : -0.6) + ((x + j) % 4 === 0 ? -0.6 : 0))); } }
    else T.ellipse(px, by - 7, 7, 7, (x, y, u, v) => at(Mb, 4.2 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0))); });
  for (let y = H - 4; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y === H - 4 ? 4 : 2.6));
  ivy(T, 30, WY - 20, 120, WY + 60, { seed: 61, dens: 0.6 }); ivy(T, 380, WY - 20, 470, WY + 80, { seed: 62, dens: 0.7 }); brighten(T, 0); return T; }

// 14. the fresco walk: a vaulted walk, ribs coming down to clustered shafts, four faded lunette paintings over a stone bench, damp at the foot
export function lunetteFrescoes() { const H = 224, T = new Tx(H), PY = 200;
  marble(T, 0, 0, W, H, 3.1, { seed: 180 });
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, hw = 54, ys = 94, open = (x, y) => y < ys && Math.hypot(x + 0.5 - cx, y + 0.5 - ys) < hw;
    fillP(T, open, cx - hw, ys - hw, cx + hw + 1, ys, (x, y) => at(Wx, 0.9 + (hash(x >> 4, y >> 4, k) > 0.75 ? 0.3 : 0)));
    const paint = (pred, f) => fillP(T, (x, y) => open(x, y) && pred(x, y), cx - hw, ys - hw, cx + hw + 1, ys, f);
    paint((x, y) => y < 80, (x, y) => at(Cl, 3 + (y - 40) / 40 + (hash(x >> 3, y >> 3, k + 3) > 0.9 ? 0.4 : 0))); paint((x, y) => y >= 66 && y < 82 + Math.round(Math.sin(x / 9 + k) * 4), (x, y) => at(Vd, 1.6 + Math.sin(x / 13 + k) * 0.4)); paint((x, y) => y >= 78 + Math.round(Math.sin(x / 9 + k) * 4), (x, y) => at(Wx, 0.6 + (y > 88 ? 0.4 : 0)));
    const fig = (fx, rob, b, ht, halo) => { const fy = ys - 2; T.poly([[fx - 2, fy - ht + 8], [fx + 3, fy - ht + 8], [fx + 6, fy], [fx - 5, fy]], (x) => at(rob, b + (x > fx ? 0.6 : -0.3))); T.ellipse(fx, fy - ht + 4, 3, 3.6, (x, y, u) => at(Wx, 1.6 + (u > 0.3 ? 0.4 : 0))); if (halo) T.ellipse(fx, fy - ht + 4, 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.74 ? at(Gd, 2) : 0)); };
    if (k === 0) { for (const [dx, rob, b, ht] of [[-28, PO, 2.2, 36], [-9, Vd, 2.4, 42], [10, E.carpet, 1.8, 40], [28, PO, 2, 34]]) fig(cx + dx, rob, b, ht, dx === -9); }
    if (k === 1) { cypress(T, cx - 30, ys - 2, 52, 10, Lf, 1.8); cypress(T, cx + 32, ys - 2, 44, 9, Lf, 2); fig(cx, PO, 2.4, 52, true); for (const s of [-1, 1]) T.rect(cx + s * 13 - 1, 52, 3, 40, at(Wx, 1.6)); T.poly([[cx - 18, 58], [cx - 13, 48], [cx - 8, 58]], at(Wx, 2)); }
    if (k === 2) { T.rect(cx - 22, 54, 44, 38, at(Wx, 2)); T.poly([[cx - 26, 54], [cx, 34], [cx + 26, 54]], at(E.carpet, 1.4)); T.rect(cx - 6, 68, 12, 24, at(Dp, 1.4)); fig(cx + 34, Vd, 2, 38, false); bell(T, cx, 44, Gd, -1.5); }
    if (k === 3) { for (let i = 0; i < 5; i++) { const lx = cx - 36 + i * 17; T.rect(lx, 74, 2, 18, at(Lf, 2)); crown(T, lx + 1, 68, 7, 7, Gs, 2, { seed: i }); } fig(cx - 4, E.carpet, 1.8, 48, true); T.rect(cx - 12, 46, 2, 40, at(Wx, 2.4)); }
    // a few small flakes of lost paint and a little damp creeping up the foot of the field
    for (let p = 0; p < 4; p++) { const px = cx - 40 + Math.floor(hash(k, p, 12) * 80), py = 54 + Math.floor(hash(k, p + 7, 12) * 36), pw = 3 + Math.floor(hash(p, k, 13) * 4), ph = 2 + Math.floor(hash(p, k, 14) * 3); fillP(T, (x, y) => open(x, y) && Math.hypot((x - px) / pw, (y - py) / ph) < 1 + 0.3 * Math.sin(x * 1.3), px - pw, py - ph, px + pw + 1, py + ph + 1, (x, y) => at(Wx, 0.4)); }
    fillP(T, (x, y) => open(x, y) && y > ys - 7 && hash(x >> 2, y >> 1, 21 + k) > 0.55, cx - hw, ys - 8, cx + hw + 1, ys, (x, y) => at(Vd, 0.8));
    // a painted frame: a gold fillet inside the stone ring
    for (let a = 0; a < 3000; a++) { const an = Math.PI * (a / 3000), fx = Math.round(cx - Math.cos(an) * (hw - 2)), fy = Math.round(ys - Math.sin(an) * (hw - 2)); T.px(fx, fy, at(Gd, 1.6)); }
    ring(T, 'round', cx, ys, hw, 6, ys + 6, Mb, 4.3, { seed: 190 + k, n: 10 });
    for (let x = cx - hw - 6; x < cx + hw + 6; x++) { T.px(x, ys + 6, at(Mb, 5)); T.px(x, ys + 7, at(Mb, 2)); } }
  for (let k = 0; k < 4; k++) { const px = 128 * k; for (let y = 28; y < PY; y++) for (let x = px - 8; x < px + 8; x++) { const u = (x - px + 8) / 16; T.px(x, y, at(Mb, 3.8 + (u < 0.12 ? -1.1 : u > 0.82 ? 0.6 : u > 0.5 ? 0.9 : 0.1))); }
    shaft(T, px, 80, PY, 10, Mb, 3.8, { cap: 8, base: 8 }); for (let x = px - 9; x < px + 9; x++) for (let j = 0; j < 4; j++) T.px(x, 24 + j, at(Mb, [5, 3.4, 2.2, 3][j])); }
  // a stone bench along the wall: a long seat on a stout moulded rail, solid ends every 64
  for (let x = 0; x < W; x++) { for (let j = 0; j < 4; j++) T.px(x, PY - 22 + j, at(Mb, [5.4, 4.6, 3.4, 1.6][j])); } for (let x = 8; x < W; x += 64) for (let y = PY - 18; y < PY; y++) for (let i = 0; i < 10; i++) T.px(x + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 7 ? 0.8 : 0.2) + (y > PY - 4 ? -0.6 : 0)));
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j < 3 ? 2 : y > H - 4 ? 2.2 : 3.2 + (x % 32 === 0 ? -1 : 0))); }
  shade(T, 0, 0, W, 24, 1); brighten(T, 0); return T; }

// 15. belfry gables: a three-arched gable, a stair turret, a two-arched bellcote gable; real bells hung from headstocks; a rope with its sally
export function bellGable() { const H = 240, T = new Tx(H), PY = 224;
  const gable = (x0, x1, apex, steps, arches, bells, seed) => { const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
    // wall with corbie steps: the top edge climbs in steps of 8 to the apex
    for (let x = x0; x < x1; x++) { const f = Math.abs(x - cx) / hw, topY = Math.floor((apex + (1 - Math.pow(1 - f, 1)) * 0) / 8) * 8 + Math.floor(f * steps) * 8; for (let y = topY; y < PY; y++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, seed); let t = 3.4 + (hv > 0.8 ? 0.7 : hv < 0.2 ? -0.6 : 0); if (ry === 0) t += 1.2; else if (ry === 7) t -= 1.6; else if ((x + (r % 2) * 12) % 24 === 0) t -= 1.2; if (y === topY) t = 5.4; T.px(x, y, at(Mb, t)); } }
    arches.forEach(([ax, hw2, ys, bellH], i) => { const open = (x, y) => (y >= ys ? Math.abs(x + 0.5 - ax) < hw2 : Math.hypot(x + 0.5 - ax, y + 0.5 - ys) < hw2); fillP(T, (x, y) => open(x, y) && y < ys + 64, ax - hw2, ys - hw2, ax + hw2 + 1, ys + 64, (x, y) => at(Dp, 0.6 + (x > ax + hw2 * 0.4 ? 0.5 : 0) + (y < ys - hw2 + 4 ? -0.3 : 0))); ring(T, 'round', ax, ys, hw2, 5, ys + 64, Mb, 4.4, { seed: seed + i, n: 5 });
      for (let x = ax - hw2 - 6; x < ax + hw2 + 6; x++) { T.px(x, ys + 64, at(Mb, 5)); T.px(x, ys + 65, at(Mb, 2)); }
      if (bellH) { const hy = ys - hw2 + 8; for (let x = ax - hw2; x <= ax + hw2; x++) { T.px(x, hy, at(Wd, 3.6)); T.px(x, hy + 1, at(Wd, 3)); T.px(x, hy + 2, at(Wd, 1.8)); T.px(x, hy + 3, at(Wd, 1.2)); } T.rect(ax - 2, hy + 4, 5, 4, at(Ir, 3)); bellBig(T, ax, hy + 7, bellH, Bz, 3.2, { verd: true }); } }); };
  gable(20, 236, 24, 5, [[78, 24, 92, 46], [128, 28, 82, 62], [178, 24, 92, 46]], 3, 200);
  gable(276, 492, 44, 4, [[330, 22, 100, 40], [438, 22, 100, 36]], 2, 210);
  // the stair turret between the gables: tiled cone, slit lights
  { const cx = 256, hw = 20; for (let y = 90; y < PY; y++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - cx + hw) / (hw * 2), r = Math.floor(y / 8), hv = hash(r, Math.floor(u * 4), 8); T.px(x, y, at(Mb, 3.2 + (u < 0.12 ? -1.2 : u > 0.78 ? 0.9 : 0.3) + (y % 8 === 7 ? -1.2 : 0) + (hv > 0.85 ? 0.5 : 0))); }
    for (let j = 0; j < 40; j++) { const hw2 = Math.round(hw + 3 - j * (hw + 3) / 40); for (let x = -hw2; x <= hw2; x++) T.px(cx + x, 90 - j + 0, at(Vd, 1.4 + (x > hw2 * 0.3 ? 0.9 : x < -hw2 * 0.4 ? -0.8 : 0) + (j % 4 === 0 ? -0.5 : 0))); } T.rect(cx - 1, 40, 3, 10, at(Bz, 3)); T.ellipse(cx, 38, 3, 3, (x, y, u, v) => at(Bz, 4.6)); for (const y of [110, 150, 190]) { T.rect(cx - 1, y, 3, 14, at(Dp, 0)); } }
  // a bell-rope out of a hole in the left gable, its sally (a woollen grip) near hand height
  { const rx = 186; T.rect(rx - 1, 150, 4, 4, at(Dp, 0)); for (let y = 152; y < 196; y++) T.px(rx + Math.round(Math.sin(y / 9) * 0.8), y, at(Wd, 3.2)); for (let j = 0; j < 10; j++) T.rect(rx - 1, 196 + j, 3, 1, at(j % 4 < 2 ? E.carpet : Wx, j % 4 < 2 ? 2.4 : 1.6)); }
  for (let y = PY; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y === PY ? 5 : y === PY + 1 ? 3.6 : 2.4));
  ivy(T, 150, 100, 232, 220, { seed: 71, dens: 0.8 }); ivy(T, 280, 120, 330, 218, { seed: 72, dens: 0.5 }); ivy(T, 462, 110, 492, 218, { seed: 73, dens: 0.7 }); brighten(T, 0); return T; }

// 16. the chapter-house front: a deep moulded portal with shafts, a traceried tympanum, paired lights each side, buttresses, a saint in a niche over the door
export function chapterFront() { const H = 232, T = new Tx(H), PY = 212;
  marble(T, 0, 0, W, H, 3.4, { seed: 200 });
  const cx = 256;
  // paired lights on either side, each pair with an oculus
  for (const wx of [100, 412]) for (const s of [-1, 1]) { const lx = wx + s * 15, lw = lancet(lx, 118, 11); fillP(T, lw, lx - 12, 80, lx + 13, 176, (x, y) => at(E.glass, 1.4 + (x > lx + 3 ? 0.8 : 0) + (hash(x >> 2, y >> 2, 4) > 0.7 ? 0.4 : 0))); quarry(T, lw, lx - 12, 80, lx + 13, 176, E.glass, 1.6, { seed: 8 + s, p: 6, light: (x) => (x > lx + 3 ? 1 : 0) }); ring(T, 'lancet', lx, 118, 11, 4, 176, Mb, 4.4, { seed: 220 + wx + s, n: 5 }); }
  for (const wx of [100, 412]) { const ob = foilP(wx, 78, 10, wx < 200 ? 4 : 6, wx < 200 ? Math.PI / 4 : -Math.PI / 2); quarry(T, ob, wx - 12, 64, wx + 13, 92, E.glass, 1.8, { seed: 14, p: 6 }); const rr = foilP(wx, 78, 14, wx < 200 ? 4 : 6, wx < 200 ? Math.PI / 4 : -Math.PI / 2); fillP(T, (x, y) => rr(x, y) && !ob(x, y), wx - 16, 60, wx + 17, 96, (x, y) => at(Mb, 4.2 + (x > wx ? 0.5 : -0.3))); }
  for (const wx of [100, 412]) for (let x = wx - 32; x <= wx + 32; x++) { T.px(x, 176, at(Mb, 5)); T.px(x, 177, at(Mb, 2)); }
  // the portal: four orders, each a pointed ring on a shaft; the dark doorway with a warm light inside
  const orders = [[26, 6], [32, 6], [38, 5], [43, 5]];
  for (let i = orders.length - 1; i >= 0; i--) { const [hw, t] = orders[i]; ring(T, 'lancet', cx, 118, hw, t, PY, Mb, 4 + (i % 2) * 0.3, { seed: 230 + i, n: 9 }); }
  const door = lancet(cx, 118, 21); fillP(T, door, cx - 22, 60, cx + 23, PY, (x, y) => at(Dp, 0.4 + (y > 190 ? 0.5 : 0))); fillP(T, lancet(cx, 118, 21), cx - 22, 190, cx + 23, PY, (x, y) => (y > 202 + Math.abs(x - cx) * 0.25 ? at(E.hall, 1.6 + (y < 206 ? 0.8 : 0)) : at(Dp, 0.8))); pool(T, cx, 205, 24, 26, 1, { dither: 0 });
  for (const [dx, hw] of [[-1, 24], [1, 24]]) for (let i = 0; i < 4; i++) { const sx = cx + dx * (hw + 3 + i * 5 - 0); shaft(T, sx, 110, PY, 4, Mb, 4, { cap: 4, base: 4 }); }
  // the tympanum over the door: a quatrefoil in the head, glazed
  { const q = foilP(cx, 84, 15, 4, Math.PI / 4); quarry(T, q, cx - 18, 66, cx + 19, 102, E.glass, 1.6, { seed: 5, p: 6 }); fillP(T, foilP(cx, 84, 19, 4, Math.PI / 4), cx - 22, 60, cx + 23, 106, (x, y) => (q(x, y) ? null : at(Mb, 4.3 + (x > cx ? 0.5 : -0.3)))); }
  // a saint in a niche above the portal with a cusped canopy, standing on a corbel
  { const ny = 18; T.rect(cx - 12, ny + 26, 25, 4, at(Mb, 2.8)); for (let y = ny; y < ny + 26; y++) for (let x = cx - 10; x < cx + 11; x++) T.px(x, y, at(Dp, 1)); T.poly([[cx - 12, ny], [cx + 12, ny], [cx, ny - 12]], (x) => at(Mb, 4.4 + (x > cx ? 0.6 : -0.2))); figure(T, cx, ny + 26, 28, { pose: 'robed', b: 4.8 }); }
  // buttresses at the ends (the strip wraps: they meet) and a plinth course
  for (const bx of [0, 512]) for (let y = 40; y < PY; y++) for (let x = bx - 12; x < bx + 12; x++) { const w = y < 120 ? 8 : y < 170 ? 10 : 12; if (Math.abs(x - bx) >= w) continue; const u = (x - bx + w) / (2 * w); T.px(x, y, at(Mb, 3.6 + (u < 0.14 ? -1.2 : u > 0.85 ? 0.8 : 0.2) + (y % 8 === 7 ? -1 : 0))); }
  for (const [y0, w] of [[40, 8], [120, 10], [170, 12]]) for (let x = -w; x < w; x++) { T.px(x, y0, at(Mb, 5)); T.px(x, y0 + 1, at(Mb, 2)); }
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j < 3 ? 2 : y > H - 3 ? 2.2 : 3.2 + (x % 32 === 0 ? -1 : 0))); }
  cornice(T, 0, Mb, 3.8); ivy(T, 330, 50, 392, 200, { seed: 81, dens: 0.7 }); ivy(T, 20, 60, 60, 190, { seed: 82, dens: 0.5 }); brighten(T, 0); return T; }
