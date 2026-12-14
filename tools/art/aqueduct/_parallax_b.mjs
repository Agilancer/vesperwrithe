// Aqueduct parallax, part B: tunnel mouths, skylights, bridge piers, a drowned gallery, a lime vault, a mossy ashlar wall.
import { clone, quay, coping, cylV, cylH, slab, voidFill, Tx, at, lit, pool, shade, hash, W, bayer, E, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, Sk, Cl, vn, ashlar, tide, moss, lime, weep, archHole, water, reflect, thread, shaft, reed, reedClump, band, timber, bolt, rust, walk, fillAll, gradient, cresset } from './_parallax_kit.mjs';

// an arch predicate (round arch, half width hw, springing yb, floor fl) scaled by s about (cx, fl)
const inArch = (cx, yb, hw, fl, s) => (x, y) => { const px = (x + 0.5 - cx) / s, py = fl - (fl - (y + 0.5)) / s; if (Math.abs(px) >= hw) return false; if (py >= yb) return true; return Math.hypot(px, py - yb) < hw; };

// 7: tunnel mouths: the channel runs into the dark between nested arch rings and a pin of far light
export function tunnelMouth() {
  const H = 208, T = new Tx(H), wl = 176;
  ashlar(T, 0, 0, W, wl, 2.9, { bw: 32, bh: 12, seed: 14 });
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256, hw = 66, yb = 84;
    const rings = [1, 0.8, 0.62, 0.46, 0.32].map((s) => inArch(cx, yb, hw, wl, s)), lightA = inArch(cx, yb, hw, wl, 0.16);
    archHole(T, cx, yb, hw, wl, (x, y) => { if (lightA(x, y) && y < wl - 20) return at(E.sky, 5.4 - Math.max(0, (y - 90) * 0.02) + (x > cx ? 0.6 : 0)); let n = 0; for (let i = 0; i < rings.length; i++) if (rings[i](x, y)) n = i; const e = y > wl - 30 ? 0 : 1; return at(St, 0.2 + 0.5 * (4 - n) * 0.5 + (n === 4 ? 1.2 : 0) + (x > cx + 10 && n < 3 ? 0.4 : 0) + 0 * e); }, { t: 12, b: 3.6, n: 13, key: true });
    // the channel flows out: banded water inside the mouth, narrowing toward the light
    for (let y = wl - 28; y < wl; y++) for (let x = cx - hw; x < cx + hw; x++) { const t = (y - (wl - 28)) / 28, hwT = 14 + t * (hw - 14); if (Math.abs(x + 0.5 - cx) > hwT) continue; const bd = Math.floor((y - (wl - 28)) / 3); T.px(x, y, at(Ic, 1.4 + t * 1.6 + (hash(bd, Math.floor(x / 14), 5) < 0.3 ? 0.9 : 0) - (bd % 2 ? 0.3 : 0))); } }
  moss(T, 0, 0, W, wl, { th: 0.7, seed: 6 }); lime(T, 0, 0, W, wl, { th: 0.84, s: 9 }); for (let k = 0; k < 8; k++) weep(T, k * 64 + 40, 20, 80);
  coping(T, 0, 8); tide(T, 0, W, wl - 16, wl);
  quay(T, wl, H - wl); shaft(T, 260, 8, wl, 16, -50, 1, { spread: 0.5 }); return T; }

// 8: grated skylight shafts: iron-barred openings in the roof throw banded moonlight down a damp wall on to the water
export function skylightShafts() {
  const H = 224, T = new Tx(H), wl = 184;
  ashlar(T, 0, 0, W, wl, 2.4, { bw: 32, bh: 12, seed: 17 }); moss(T, 0, 60, W, wl, { th: 0.76, seed: 9, min: 2 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, x0 = cx - 26, x1 = cx + 26;
    // the roof opening: a recess in the vault, sky behind iron bars
    for (let y = 0; y < 36; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Sk, 4 + (y > 28 ? -1.2 : 0) + (Math.hypot(x - cx - 12, y - 10) < 8 ? 2 : 0)));
    for (let x = x0; x < x1; x += 8) for (let y = 0; y < 36; y++) { T.px(x, y, at(Ir, 3.2)); T.px(x + 1, y, at(Ir, 4.4)); } for (const y of [10, 24]) band(T, x0, y, x1, y + 3, Ir, 2.6);
    for (let y = 34; y < 42; y++) for (let x = x0 - 8; x < x1 + 8; x++) T.px(x, y, at(St, y === 34 ? 1.2 : y < 38 ? 2.4 : 3.6)); for (let y = 0; y < 34; y++) for (let i = 0; i < 6; i++) { T.px(x0 - 6 + i, y, at(St, 2 + i * 0.3)); T.px(x1 + i, y, at(St, 3.2 + i * 0.3)); }
    shaft(T, x0 + 2, 40, wl, 40, -70, 2, { spread: 0.2 }); }
  tide(T, 0, W, wl - 20, wl); water(T, wl - 4, wl + 0, { seed: 8 });
  quay(T, wl, H - wl); for (let k = 0; k < 4; k++) { const cx = 64 + k * 128 - 70; for (let i = 0; i < 40; i++) { const x = cx + 6 + i; if (hash(i, k, 2) < 0.7) T.px(x, wl + 3, at(St, 6)); } }
  return T; }

// 9: an aqueduct bridge seen from inside its trough: a far two-storey arcade stands against the night, the near piers carry the span
export function bridgePiers() {
  const H = 224, T = new Tx(H), wl = 178;
  gradient(T, 0, 150, E.sky, 1.6, 5, 9);
  for (let k = 0; k < 9; k++) { const cx = Math.floor(hash(k, 2, 5) * W), y = 16 + (k * 11) % 40; for (let j = 0; j < 4; j++) for (let i = 0; i < 26 - j * 5; i++) T.px(cx + i + j * 2, y + j, at(Cl, 1.2 + (j === 0 ? 1.2 : 0))); }
  for (let i = 0; i < 22; i++) { const x = (i * 97) % W, y = 8 + (i * 53) % 60; T.px(x, y, at(Mo, 0.3)); T.px(x + 1, y, at(Mo, 0.3)); }
  for (let x = 0; x < 30; x++) for (let y = 0; y < 3; y++) { const mx = 420 + x, my = 22 + y; } // (no moon disc: the shafts carry it)
  // far arcade: lower storey of tall arches, upper storey of small ones, pale cloud-grey
  ashlar(T, 0, 62, W, 150, 1.8, { bw: 32, bh: 10, seed: 3, R: Cl });
  for (let k = 0; k < 8; k++) { archHole(T, 32 + k * 64, 126, 20, 150, (x, y) => at(E.sky, 2.6 + (y - 100) * 0.03), { t: 5, b: 2.2, n: 7, R: Cl }); archHole(T, 32 + k * 64, 88, 12, 106, (x, y) => at(E.sky, 3), { t: 4, b: 2.2, n: 5, R: Cl }); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) T.px(x, 62 + j, at(Cl, j === 0 ? 3.4 : 2));
  for (let x = 0; x < W; x++) for (let y = 150; y < wl; y++) T.px(x, y, at(E.sky, 1));
  water(T, 150, wl, { seed: 12, tone: 0.4 }); reflect(T, 150, wl, { dark: 1.5 });
  const bg = clone(T);
  // near span: tall lancet arches on stout piers, each pier with a pointed cutwater buttress rising from the water to the springing
  ashlar(T, 0, 0, W, wl, 3.0, { bw: 32, bh: 12, seed: 21 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 126, 40, wl, (x, y) => bg.get(x, y), { t: 11, b: 3.7, n: 13, key: true, pointed: true, rise: 100 }); }
  coping(T, 0, 10); moss(T, 0, 10, W, wl, { th: 0.74, seed: 5 }); lime(T, 0, 20, W, wl, { th: 0.86 }); 
  // cutwaters: a two-faced prism on the pier centre line (dark west face, lit east face), capped by a sloped roof of ashlar
  for (let k = 0; k < 4; k++) { const px = k * 128 + 132; for (let y = 84; y < wl; y++) { const top = y < 108, hw = top ? Math.round((y - 84) / 24 * 8) : 8; for (let x = px - hw; x < px + hw; x++) T.px(x, y, at(St, 3.4 + (x >= px ? 1.5 : -1.1) + ((y - 84) % 12 === 11 ? -1.2 : 0) + (x === px ? 0.5 : 0))); } for (let x = px - 8; x < px + 8; x++) T.px(x, 108, at(St, 5)); }
  tide(T, 0, W, wl - 14, wl);
  quay(T, wl, H - wl); pool(T, 420, 90, 70, 60, 2); return T; }

// 10: a drowned gallery: the water is up past the springers, the piers go on under it into weed and silt
export function drownedGallery() {
  const H = 224, T = new Tx(H), wl = 116, bed = 204;
  gradient(T, 0, wl, St, 0.3, 1.2, 5);
  for (let k = 0; k < 8; k++) archHole(T, 32 + k * 64, 80, 20, wl, (x, y) => at(St, 0.4), { t: 5, b: 2.2, n: 7 });
  // below the waterline: open water, banded, getting darker to the bed
  for (let y = wl; y < bed; y++) for (let x = 0; x < W; x++) { const t = (y - wl) / (bed - wl), bd = Math.floor((y - wl) / 4); T.px(x, y, at(Ic, 3 - t * 2.4 + (hash(bd, Math.floor(x / 24), 4) < 0.25 ? 0.7 : 0) - (bd % 2) * 0.35)); }
  const bg = clone(T);
  ashlar(T, 0, 0, W, bed, 3.0, { bw: 32, bh: 12, seed: 23 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 104, 46, bed, (x, y) => bg.get(x, y), { t: 10, b: 3.6, n: 11, key: true }); }
  moss(T, 0, 0, W, wl - 4, { th: 0.7, seed: 7 });
  // under the line the stone is cold, green and dim
  T.map(0, wl, W, bed, (c, x, y) => (St.includes(c) ? lit(c, -2 - Math.floor((y - wl) / 30)) : c));
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; for (let i = 0; i < 24; i++) { const x = cx + 58 + i; if (vn(x, 5, 7, 3) > 0.5) for (let y = bed - 40; y < bed; y++) if (vn(x, y, 6, 9) > 0.55) T.px(x, y, at(Gr, 0.6 + (y - bed + 40) * 0.01)); } }
  // the water surface: a crisp row and glints across the openings
  for (let x = 0; x < W; x++) { T.px(x, wl, at(Ic, 6)); if (hash(x >> 3, 1, 5) < 0.4) T.px(x, wl + 1, at(Ic, 5)); }
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; for (let x = cx - 46; x < cx + 46; x++) { T.px(x, wl - 1, at(Ic, hash(x >> 2, 2, 4) < 0.5 ? 4 : 2)); } }
  tide(T, 0, W, wl - 12, wl - 1, { weed: false });
  // silt bed with pebbles and weed fronds
  for (let y = bed; y < H; y++) for (let x = 0; x < W; x++) { const r = y - bed; T.px(x, y, at(Ea, 1.8 + (r === 0 ? 1.2 : 0) + (hash(x >> 2, r >> 1, 3) < 0.18 ? 0.8 : 0) - r * 0.05)); }
  for (let k = 0; k < 30; k++) { const x = Math.floor(hash(k, 1, 8) * W), h = 12 + Math.floor(hash(k, 2, 8) * 26); for (let j = 0; j < h; j++) { const sw = Math.round(Math.sin(j * 0.35 + k) * 2); T.px(x + sw, bed - j, at(Lf, 0.5 + (j / h) * 2.2)); T.px(x + sw + 1, bed - j, at(Gr, 0.8 + (j / h) * 1.2)); } }
  pool(T, 360, 60, 70, 40, 1); return T; }

// 11: a lime-crusted vault: ribs across a dripping roof, stalactites of travertine, flowstone curtains down the piers
export function limeVault() {
  const H = 216, T = new Tx(H), wl = 184;
  fillAll(T, 0, wl, (x, y) => at(St, 0.5 + y * 0.01 + (vn(x, y, 12, 4) > 0.62 ? 0.7 : 0)));
  lime(T, 0, 0, W, 100, { th: 0.8, s: 12, seed: 5, min: 0 });
  ashlar(T, 0, 104, W, wl, 1.8, { bw: 32, bh: 12, seed: 8 });
  // ribs and piers
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx + 64 - 0, 98, 56, 96, (x, y) => T.get(x, y), { t: 8, b: 3.4, n: 9, rise: 62 }); }
  for (let k = 0; k < 4; k++) { const px = k * 128 + 54; for (let y = 96; y < wl; y++) for (let x = px; x < px + 22; x++) { const u = (x - px) / 22; T.px(x, y, at(St, 2.6 + (u < 0.15 ? -1 : u > 0.7 ? 1 : 0))); }
    for (let y = 92; y < 100; y++) for (let x = px - 4; x < px + 26; x++) T.px(x, y, at(St, y === 92 ? 5 : y < 97 ? 3.6 : 1.8)); }
  // flowstone curtains: pale folded bands down each pier, tipped with drips
  for (let k = 0; k < 4; k++) { const px = k * 128 + 56; for (let y = 100; y < wl - 6; y++) for (let x = px; x < px + 18; x++) { const w = 6 + Math.round(vn(y, 3, 9, k) * 8), c = Math.floor((x - px) / 3); if (x - px > w + (y - 100) * 0.04) continue; if (y > wl - 14 - hash(c, k, 2) * 30) continue; T.px(x, y, at(Wx, ((x - px) % 3 === 2 ? 1.5 : (x - px) % 3 === 0 ? 0.3 : 1) + (y % 17 < 2 ? 0.5 : 0))); } }
  // stalactites hanging from the vault: cones, light on the right edge
  for (let k = 0; k < 36; k++) { const x = Math.floor(hash(k, 3, 6) * W), L = 8 + Math.floor(hash(k, 4, 6) * 40), w0 = 3 + Math.floor(L / 10);
    for (let j = 0; j < L; j++) { const hw = Math.max(0, Math.round(w0 * (1 - j / L))); for (let i = -hw; i <= hw; i++) { const e = i === hw ? 1.5 : i === -hw ? -0.5 : 0.6; T.px(x + i, 14 + j + (x % 5), at(Wx, 0.5 + e * 0.5 + (j / L) * 0.8)); } } }
  // a drip thread or two
  for (const x of [88, 300, 430]) thread(T, x, 70, wl - 2, { w: 2, foam: 3, seed: x });
  water(T, wl - 4, wl, { seed: 3 }); tide(T, 0, W, wl - 24, wl - 4, { weed: false });
  quay(T, wl, H - wl); return T; }

// 12: a mossy ashlar wall: big blocks, moss on every top face, weep lines from the joints, spouts and rusted mooring rings
export function mossyAshlar() {
  const H = 192, T = new Tx(H), wl = 164;
  ashlar(T, 0, 0, W, wl, 3.0, { bw: 64, bh: 16, seed: 31, vary: 1 }); ashlar(T, 0, 0, W, 0, 3);
  moss(T, 0, 0, W, wl, { th: 0.7, seed: 3, s: 9, bias: (x, y) => ((y % 16) < 4 ? 0.22 : -0.08) });
  for (let k = 0; k < 16; k++) { const x = 6 + k * 32 + Math.floor(hash(k, 1, 7) * 14); weep(T, x, 16 * Math.floor(hash(k, 2, 5) * 4), 30 + 16 * Math.floor(hash(k, 3, 5) * 8)); weep(T, x + 1, 20 + 16 * Math.floor(hash(k, 2, 5) * 4), 60 + 16 * Math.floor(hash(k, 3, 5) * 6)); }
  // lead spouts with a short thread and the green streak below
  for (const cx of [96, 352]) { for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) T.px(cx + i, 62 + j, at(Ir, j === 0 ? 4.6 : j > 5 ? 1.8 : 3 + (i > 8 ? 0.8 : 0))); T.rect(cx - 6, 64, 6, 4, at(Ir, 3)); thread(T, cx - 5, 68, 130, { w: 2, foam: 3, foot: false, seed: cx }); for (let y = 70; y < 140; y++) for (let i = -3; i < 6; i++) if (vn(cx + i, y, 5, 4) > 0.45) T.px(cx - 6 + i, y, at(Gr, 0.8 + (y % 3 === 0 ? 0.5 : 0))); }
  // mooring rings low down
  for (const cx of [32, 160, 224, 288, 416, 480]) { for (let y = 120; y < 134; y++) for (let x = cx - 6; x < cx + 6; x++) { const d = Math.hypot(x - cx + 0.5, (y - 127) * 0.85); if (d > 4.6 && d < 6.4) T.px(x, y, at(Ir, 2.6 + (x > cx ? 1 : 0) + (y < 124 ? 0.8 : 0))); } T.rect(cx - 3, 118, 6, 3, at(Ir, 3.2)); }
  tide(T, 0, W, wl - 22, wl); quay(T, wl, H - wl); return T; }
