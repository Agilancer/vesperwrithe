// Aqueduct parallax, part C: tide-marked brick, lock gates, a reed-lined cut, waterwheels, the three-thread arch, an inlet grille.
import { clone, quay, coping, cylV, cylH, slab, lineT, ringT, Tx, at, lit, pool, shade, hash, W, bayer, E, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, Sk, Cl, vn, ashlar, tide, moss, lime, weep, archHole, water, reflect, thread, shaft, reed, reedClump, band, timber, bolt, rust, walk, fillAll, gradient, cresset } from './_parallax_kit.mjs';

// 13: a tide-marked brick wall: three flood lines, one above another, a gauge post and iron rungs
export function tideBrick() {
  const H = 192, T = new Tx(H), wl = 166, marks = [52, 96, 138];
  ashlar(T, 0, 0, W, wl, 3.3, { bw: 16, bh: 8, seed: 41 });
  for (let i = 0; i < marks.length; i++) { const y = marks[i]; T.map(0, y, W, wl, (c, x, yy) => lit(c, -1)); }
  for (const y of marks) { for (let x = 0; x < W; x++) { const dy = Math.round(vn(x, 2, 12, y) * 3); T.px(x, y + dy, at(Wx, 0.3)); T.px(x, y + dy + 1, at(Wx, hash(x >> 2, y, 3) < 0.5 ? 1 : 0.5)); T.px(x, y + dy - 1, at(St, 2)); }
    for (let x = 0; x < W; x++) if (vn(x, 9, 20, y) > 0.55) { const L = 4 + Math.round(vn(x, 5, 6, y) * 12); for (let j = 0; j < L; j++) T.px(x, y + 4 + j, at(Gr, 1.2 + (x % 3 === 2 ? 0.8 : 0) - j * 0.05)); } }
  moss(T, 0, 120, W, wl, { th: 0.62, seed: 2, min: 1 }); lime(T, 0, 0, W, 50, { th: 0.82 });
  // gauge posts: oak, with lime-white marks every 12 px, numbers as short bars; iron rungs beside
  for (const gx of [70, 326]) { timber(T, gx, 8, gx + 12, wl, 2.4); for (let y = 14; y < wl - 6; y += 12) { T.rect(gx + 2, y, (y / 12) % 2 ? 8 : 5, 2, at(Wx, 1.2)); } for (let y = 14; y < wl; y += 36) T.rect(gx + 2, y + 4, 8, 4, at(Wx, 1.8)); }
  for (const rx of [200, 450]) { for (let y = 20; y < wl - 6; y += 12) { T.rect(rx, y, 16, 3, at(Ir, 3)); T.rect(rx, y, 16, 1, at(Ir, 4.4)); T.rect(rx, y + 2, 16, 1, at(Ir, 1.4)); } rust(T, rx, 20, rx + 16, wl, 0.74, rx); for (const sx of [rx - 1, rx + 16]) T.rect(sx, 14, 1, wl - 20, at(Ir, 2)); }
  water(T, wl - 6, wl, { seed: 4 }); quay(T, wl, H - wl); coping(T, 0, 6); return T; }

// 14: a lock chamber: two pairs of plank gates with walkways and balance beams; the water stands higher on the left of each gate
export function lockChamber() {
  const H = 224, T = new Tx(H), wl = 186;
  ashlar(T, 0, 0, W, wl, 2.5, { bw: 32, bh: 12, seed: 51 }); moss(T, 0, 40, W, wl, { th: 0.76, seed: 6, min: 2 });
  for (let k = 0; k < 2; k++) { const gx = 100 + k * 256, gw = 88, top = 78, hi = 108, lo = 160;
    // gate leaf: horizontal black oak planks, iron straps, a paddle slot with its rack
    for (let y = top; y < wl; y++) for (let x = gx; x < gx + gw; x++) { const r = (y - top) % 11; T.px(x, y, at(Wd, r === 0 ? 3.6 : r === 10 ? 0.8 : 2.2 + (hash(Math.floor(x / 14), Math.floor((y - top) / 11), 4) < 0.18 ? -0.6 : 0))); }
    for (const sx of [gx + 8, gx + gw / 2 - 2, gx + gw - 14]) { band(T, sx, top, sx + 6, wl, Ir, 2.4); for (let y = top + 6; y < wl; y += 22) { bolt(T, sx + 2, y); } } rust(T, gx, top, gx + gw, wl, 0.74, k + 9);
    slab(T, gx + 30, top + 18, gx + 50, top + 40, 1.4, Dp);                                  // the paddle opening
    for (let y = top - 14; y < top + 18; y++) { T.px(gx + 38, y, at(Ir, 3.2)); T.px(gx + 39, y, at(Ir, 4.4)); if (y % 4 === 0) T.px(gx + 37, y, at(Ir, 3.8)); }
    // quoin posts either side, a walkway and a rope rail on top
    timber(T, gx - 14, top - 8, gx, wl, 2.2); timber(T, gx + gw, top - 8, gx + gw + 14, wl, 2.8);
    timber(T, gx - 14, top - 10, gx + gw + 14, top - 2, 2.8, true); for (const px of [gx - 8, gx + gw / 2, gx + gw + 6]) timber(T, px, top - 40, px + 3, top - 10, 2.4);
    for (const y of [top - 34, top - 22]) for (let x = gx - 8; x < gx + gw + 9; x++) { T.px(x, y + Math.round(Math.sin(x * 0.2) * 0.8), at(E.bark, 3.4)); }
    // balance beam: one long timber from the hinge-side post, out over the quay
    timber(T, gx + gw, top - 20, gx + gw + 70, top - 12, 2.6, true); for (let x = gx + gw + 10; x < gx + gw + 70; x += 22) bolt(T, x, top - 17);
    lineT(T, gx + gw + 70, top - 12, gx + gw + 70, top + 26, 2, E.bark, 3.4); // its hanging rope
    // water: high on the left of the gate (a sheet standing against it), low on the right
    for (let y = hi; y < wl; y++) for (let x = gx - 90; x < gx - 14; x++) T.px(x, y, at(Ic, 2.2 - (y - hi) * 0.012 + ((y - hi) % 6 < 2 ? 0.8 : 0)));
    for (let x = gx - 90; x < gx - 14; x++) { T.px(x, hi, at(Ic, 5.2)); if (hash(x >> 3, k, 2) < 0.4) T.px(x, hi + 1, at(Ic, 4)); } tide(T, gx - 90, gx - 14, hi - 14, hi);
    for (let y = lo; y < wl; y++) for (let x = gx + gw + 14; x < gx + gw + 90; x++) T.px(x, y, at(Ic, 2 - (y - lo) * 0.02 + ((y - lo) % 5 < 2 ? 0.7 : 0)));
    for (let x = gx + gw + 14; x < gx + gw + 90; x++) { T.px(x, lo, at(Ic, 5)); } tide(T, gx + gw + 14, gx + gw + 90, lo - 16, lo);
    // the leak at the gate's foot
    thread(T, gx + 30, top + 40, lo, { w: 2, foam: 3, foot: false, seed: k }); }
  quay(T, wl, H - wl); coping(T, 0, 8); pool(T, 20, 60, 50, 50, 2); return T; }

// 15: a reed-lined cut at night: a punt tied among the reeds, a moon on the water, willow trunks on the far bank
export function reedCut() {
  const H = 192, T = new Tx(H), bank = 100, wl = 164;
  gradient(T, 0, bank, E.sky, 1.4, 5.2, 9);
  for (let k = 0; k < 5; k++) { const cx = Math.floor(hash(k, 4, 2) * W), y = 20 + (k * 17) % 40; for (let j = 0; j < 5; j++) for (let i = 0; i < 40 - j * 7; i++) T.px(cx + i + j * 3, y + j, at(Cl, 1.4 + (j < 2 ? 1 : 0.2))); }
  for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) if (Math.hypot(x - 6.5, y - 6.5) < 6.5) T.px(x + 392, y + 22, at(Mo, x > 6 && y < 8 ? 3 : y > 9 ? 1 : 2));
  // far bank: dark low land with a row of pollard willows and reeds
  for (let x = 0; x < W; x++) { const h = 6 + Math.round(vn(x, 1, 24, 3) * 8); for (let y = bank - h; y < wl; y++) T.px(x, y, at(Lf, y < bank - h + 3 ? 1 : 0.2)); }
  for (let k = 0; k < 7; k++) { const cx = 20 + k * 73; for (let y = bank - 34; y < bank; y++) for (let i = 0; i < 4; i++) T.px(cx + i, y, at(Bk, 1 + i * 0.5)); for (let j = 0; j < 14; j++) for (let i = -12 + j % 3; i < 14 - j % 3; i++) if (hash(cx + i, j, 5) < 0.6) T.px(cx + i + 2, bank - 40 + j, at(Lf, 0.8 + (i > 3 ? 1 : 0))); for (let i = -8; i < 12; i += 4) for (let j = 0; j < 12; j++) T.px(cx + 2 + i, bank - 26 + j, at(Lf, 1 + (j > 8 ? -0.5 : 0.6))); }
  // water: bands and the moon's broken path under x = 399
  water(T, bank + 4, wl, { seed: 21, tone: 0.3 });
  for (let y = bank + 8; y < wl; y += 4) { const w = 6 + (y - bank) * 0.35; for (let x = 399 - w; x < 399 + w; x++) if (hash(x >> 1, y, 4) < 0.7 && (y - bank) % 8 < 4) T.px(x, y, at(Mo, 1 + (x > 399 ? 0.8 : 0))); }
  // the punt: a flat-bottomed hull with raked ends, three thwarts and a pole standing in the mud
  const px = 150, py = wl - 14; for (let i = 0; i < 90; i++) { const e = Math.min(i, 89 - i), up = e < 8 ? Math.round((8 - e) * 0.9) : 0; for (let j = 0; j < 12; j++) { if (j < up) continue; T.px(px + i, py + j - 0 + (i < 8 || i > 81 ? 0 : 0), at(Wd, j === up ? 3.6 : j > 9 ? 0.8 : 1.8 + (i > 55 ? 0.5 : 0) + (hash(Math.floor(i / 12), j >> 2, 3) < 0.15 ? -0.5 : 0))); } }
  for (let i = 8; i < 82; i += 24) T.rect(px + i, py - 3, 5, 3, at(Wd, 2.4)); lineT(T, px + 78, py - 50, px + 84, py + 20, 2, Wd, 2.8); for (let i = 0; i < 36; i++) T.px(px + 10 + i + (i > 30 ? 0 : 0), py + 12, at(Ic, 5));
  // reflection of the hull
  for (let y = py + 13; y < wl; y += 2) for (let i = 4; i < 86; i++) if ((y - py) % 4 < 2 && hash(i >> 2, y, 6) < 0.7) T.px(px + i, y, at(Ic, 0.6));
  // reeds along the near bank, thick and uneven, heads on a few
  quay(T, wl, 10); for (let x = 0; x < W; x += 3) { const n = vn(x, 6, 26, 5); if (n < 0.38) continue; reed(T, x, wl + 1, Math.round(30 + n * 44 + hash(x, 3, 2) * 10), { lean: (hash(x, 8, 2) - 0.5) * 8, head: hash(x, 9, 4) > 0.84, b: 1 + Math.floor(hash(x, 7, 2) * 2.4) }); }
  for (let y = wl + 10; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2 + (y - wl - 10) * -0.1));
  return T; }

// a waterwheel drawn side-on: iron-shod rim, twelve spokes, paddles round the felloe, hub and axle; dipping in the race
function wheelT(T, cx, cy, r, sd = 1) {
  const n = 12, ph = 0.2 + sd * 0.15;
  for (let i = 0; i < n; i++) { const a = ph + (i * Math.PI * 2) / n; lineT(T, cx, cy, cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4), 3, Wd, 2.2, { grain: 1 }); }
  ringT(T, cx, cy, r - 8, r - 4, Wd, 2.6, { grain: 1 }); ringT(T, cx, cy, r - 4, r - 1, Wd, 2.4);
  for (let i = 0; i < 24; i++) { const a = ph + (i * Math.PI * 2) / 24, c = Math.cos(a), s = Math.sin(a); lineT(T, cx + c * (r - 5), cy + s * (r - 5), cx + c * (r + 4), cy + s * (r + 4), 3, Wd, 2.6); }
  ringT(T, cx, cy, r - 1, r + 1, Ir, 3.2); ringT(T, cx, cy, 0, 7, Wd, 3); ringT(T, cx, cy, 5, 8, Ir, 3.2); ringT(T, cx, cy, 0, 3, Ir, 4); }
// 16: a wheel-house wall: two great wooden wheels seen in their stone slots, the race running under them
export function wheelHouse() {
  const H = 224, T = new Tx(H), wl = 188;
  ashlar(T, 0, 0, W, wl, 2.8, { bw: 32, bh: 12, seed: 61 });
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256, hw = 82, top = 36;
    // the slot in the wall: dark, with the wheel standing in it
    for (let y = top; y < wl; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(St, 0.4 + (y - top) * 0.002));
    wheelT(T, cx, 112, 62, k);
    // race water: bands under the wheel, a lip where the flume drops its thread onto the top of the wheel
    for (let y = 152; y < wl; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(Ic, 2.4 - (y - 152) * 0.02 + ((y - 152) % 6 < 2 ? 0.8 : 0)));
    for (let x = cx - hw; x < cx + hw; x++) T.px(x, 152, at(Ic, 5.2));
    for (let y = 22; y < 40; y++) for (let x = cx - 10; x < cx + 40; x++) T.px(x, y, at(Wd, y === 22 ? 3.8 : y > 36 ? 0.8 : 2.2)); thread(T, cx + 22, 38, 56, { w: 3, foam: 0, foot: false, seed: k }); // the flume
    // stone jambs and lintel round the slot
    for (let y = top - 14; y < wl; y++) for (const [a, d] of [[cx - hw - 12, 12], [cx + hw, 12]]) for (let i = 0; i < d; i++) { const r = (y - top) % 12; T.px(a + i, y, at(St, r === 11 ? 1.6 : r === 0 ? 4.8 : 3.6 + (a < cx ? -0.4 : 0.4))); }
    for (let y = top - 14; y < top; y++) for (let x = cx - hw - 12; x < cx + hw + 12; x++) T.px(x, y, at(St, y === top - 14 ? 5 : y > top - 4 ? 1.8 : 3.8));
    shade(T, cx - hw, top, cx + hw, top + 4, 2); }
  moss(T, 0, 0, W, wl, { th: 0.76, seed: 7 }); lime(T, 0, 0, W, wl, { th: 0.84 }); tide(T, 0, W, wl - 10, wl);
  quay(T, wl, H - wl); pool(T, 70, 60, 50, 50, 2); return T; }

// 17: the signature arch: three clean threads of water drop from lead spouts under the keystone, the fourth gap clear; ripple bands under each
export function threeThreads() {
  const H = 224, T = new Tx(H), wl = 168, yb = 100;
  water(T, 128, wl, { seed: 31 });
  for (let y = 0; y < 128; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 0.3 + y * 0.004));
  const bg = clone(T);
  ashlar(T, 0, 0, W, wl, 2.8, { bw: 32, bh: 12, seed: 71 });
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256;
    archHole(T, cx, yb, 58, wl, (x, y) => bg.get(x, y), { t: 12, b: 3.6, n: 13, key: true });
    // lead spouts on three jets under the keystone, three threads, one clear gap
    const xs = [cx - 34, cx - 10, cx + 30];
    for (const x of xs) { for (let j = 0; j < 7; j++) for (let i = -4; i <= 4; i++) { const e = Math.abs(i); if (e <= 4 - j * 0.0 && (j < 3 || e <= 3)) T.px(x + i, 50 + j, at(Ir, j === 0 ? 4.6 : j > 4 ? 1.8 : 3 + (i > 1 ? 0.8 : 0))); } }
    for (let i = 0; i < xs.length; i++) { const x = xs[i]; thread(T, x - 1, 58, 128, { w: 3, foam: 5, foot: true, seed: i + k * 3 });
      // the reflection of the thread: short stacked bands under the foot, narrowing with depth
      for (let q = 0; q < 6; q++) { const y = 136 + q * 5, w = 6 - Math.floor(q / 2); for (let j = 0; j < 2; j++) for (let u = -w; u <= w; u++) if (!(q % 2 && Math.abs(u) > w - 2)) T.px(x + 1 + u, y + j, at(Ic, q < 2 ? 5 : q < 4 ? 4 : 3.2)); } }
    // a lit sill, and the arch's cold underside reflected as ripple bands on the soffit
    for (let q = 0; q < 4; q++) for (let x = cx - 56; x < cx + 56; x++) { const y = yb - 40 + q * 6; if (hash(x >> 2, q, 9) < 0.35) T.px(x, y, lit(T.get(x, y), 1)); } }
  moss(T, 0, 0, W, wl, { th: 0.72, seed: 3 }); lime(T, 0, 0, W, 90, { th: 0.84 });
  for (let k = 0; k < 2; k++) for (let x = 0; x < W; x++) {}
  tide(T, 0, W, wl - 16, wl); quay(T, wl, H - wl); return T; }

// 18: an inlet grille wall: four stone-framed openings shut by barred iron, the river showing behind, a snag of flood-wrack on two
export function inletGrille() {
  const H = 208, T = new Tx(H), wl = 172;
  ashlar(T, 0, 0, W, wl, 2.8, { bw: 32, bh: 12, seed: 81 }); moss(T, 0, 0, W, wl, { th: 0.76, seed: 5 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, x0 = cx - 46, x1 = cx + 46, y0 = 44, y1 = wl - 10;
    // behind the bars: dim river with bands, a far light low down
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const t = (y - y0) / (y1 - y0); T.px(x, y, t < 0.45 ? at(St, 0.5) : at(Ic, 0.8 + (t - 0.45) * 3.4 + ((y >> 1) % 3 === 0 ? 0.8 : 0))); }
    for (let x = x0; x < x1; x++) for (let y = y0 + 64; y < y0 + 66; y++) T.px(x, y, at(Ic, 5));
    // frame
    for (let y = y0 - 12; y < wl; y++) for (let x = x0 - 12; x < x1 + 12; x++) { if (y >= y0 && y < y1 && x >= x0 && x < x1) continue; if (y >= y1 && y < wl && x >= x0 && x < x1) { T.px(x, y, at(St, 3.6 + ((y - y1) === 0 ? 1.4 : 0))); continue; } const lx = x < x0 ? x0 - x : x - x1 + 1, r = y < y0 ? 0 : (y - y0) % 12;
      T.px(x, y, at(St, y < y0 ? (y === y0 - 12 ? 5.2 : y > y0 - 4 ? 1.8 : 3.8) : r === 11 ? 1.6 : r === 0 ? 4.8 : 3.4 + (x > cx ? 0.5 : -0.3))); }
    shade(T, x0, y0, x1, y0 + 3, 2);
    // bars: 6 px apart, three rails, spear tips above the top rail
    for (let x = x0 + 3; x < x1 - 2; x += 6) for (let y = y0 - 2; y < y1; y++) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 4)); }
    for (let x = x0 + 3; x < x1 - 2; x += 6) { T.px(x, y0 - 4, at(Ir, 3)); T.px(x + 1, y0 - 4, at(Ir, 4.6)); T.px(x + 1, y0 - 5, at(Ir, 5)); }
    for (const y of [y0 + 10, y0 + 56, y1 - 14]) band(T, x0, y, x1, y + 4, Ir, 2.6);
    rust(T, x0, y0, x1, y1, 0.72, k + 4);
    // flood wrack caught on the bars: a branch and a rag of weed on bays 1 and 3
    if (k % 2 === 1) { lineT(T, x0 + 2, y1 - 24, x1 - 8, y1 - 40, 3, E.bark, 3, { grain: 1 }); lineT(T, x0 + 30, y1 - 31, x0 + 46, y1 - 52, 2, E.bark, 3.4); for (let j = 0; j < 22; j++) for (let i = 0; i < 12 - (j > 14 ? j - 14 : 0); i++) if (hash(i, j, k + 3) < 0.7) T.px(x0 + 44 + i, y1 - 44 + j, at(Lf, 0.8 + (i > 6 ? 1.2 : 0.3))); }
    // water over the sill: the river pours through the lowest gap as a thread each side
    thread(T, x0 + 12, y1 - 2, wl - 2, { w: 2, foam: 3, foot: false, seed: k }); thread(T, x1 - 16, y1 - 2, wl - 2, { w: 2, foam: 3, foot: false, seed: k + 5 }); }
  tide(T, 0, W, wl - 14, wl); water(T, wl - 5, wl, { seed: 8 }); quay(T, wl, H - wl); coping(T, 0, 8); return T; }
