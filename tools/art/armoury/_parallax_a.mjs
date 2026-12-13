import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant } from './_parallax_kit.mjs';

export const cornice = (T, y, R, b) => { for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, [b + 1.6, b + 0.6, b - 0.4, b - 1, b - 1.6, b - 1.2, b - 2, b - 2.4][j] + (j === 3 && (x >> 2) % 2 ? -0.6 : 0))); };

// 1. a blind arcade of arms-hall bays, the racks far back in the dark
export function armsBays() { const T = new Tx(224); bricks(T, 0, 0, W, 224, Dp, 3, { bw: 32, bh: 10, seed: 2 });
  for (let b = 0; b < 8; b++) { const cx = b * 64 + 32;
    arch(T, cx, 84, 22, 198, (x, y) => at(Dp, 0.5 + (y > 160 ? 0.5 : 0)), { rise: 22, t: 6, R: St, base: 2.6, n: 7 }); const v = b % 4;
    beam(T, cx - 21, 118, cx + 21, 3, Wd, 1.6); beam(T, cx - 21, 166, cx + 21, 3, Wd, 1.5);
    if (v === 0) for (let i = 0; i < 5; i++) spear(T, cx - 16 + i * 7, 62 + (i % 2) * 8 + (i === 2 ? -6 : 0), 170, { hs: 8, b: 1.4, hb: 1.5, thin: i % 2 === 1 });
    if (v === 1) for (let i = 0; i < 4; i++) { sword(T, cx - 14 + i * 9, 92, 36, { b: 1.4, w: 2 }); sword(T, cx - 14 + i * 9, 134, 30, { b: 1.2, w: 2 }); }
    if (v === 2) { for (let i = 0; i < 3; i++) halberd(T, cx - 14 + i * 12, 64 + i % 2 * 8, 168, { b: 1.4, hb: 1.4 }); axe(T, cx + 12, 90, 160, { hb: 1.4 }); }
    if (v === 3) { for (let r = 0; r < 2; r++) for (let i = 0; i < 2; i++) shieldRound(T, cx - 10 + i * 20, 100 + r * 30, 8, at(CP, 1.2), at(Gd, 1.2), { rim: Ir, boss: Ir, split: i ? 'v' : 'q' }); bow(T, cx - 20, 124, 42, { b: 1.4 }); bow(T, cx + 20, 130, 36, { b: 1.2 }); }
    post(T, cx + 29, 56, 198, 6, St, 3.3); }
  cornice(T, 0, St, 3.2); for (let y = 198; y < 224; y++) for (let x = 0; x < W; x++) { const r = ((y - 198) / 7) | 0; T.px(x, y, at(St, (y - 198) % 7 === 0 ? 3 : (x + r * 24) % 48 === 0 ? 1 : 2 + (hash((x + r * 24) / 48, r, 5) < 0.3 ? -0.8 : 0))); }
  for (const b of [1, 4, 6]) pool(T, b * 64 + 32, 140, 34, 70, 2, { under: true }); sink(T, 198, 224, 2, false); return T; }

// 2. timber hammer-beam trusses on a warm hall wall
export function hammerTrusses() { const T = new Tx(208); bricks(T, 0, 0, W, 208, Hl, 1.6, { bw: 32, bh: 12, seed: 4, vary: 1 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64, arcL = [], arcR = [];
    for (let t = 0; t <= 1; t += 0.012) { const a = t * Math.PI / 2; arcL.push([x0 + 9 + 55 * (1 - Math.cos(a)) * 0.95 + 0, 112 - 82 * Math.sin(a)]); arcR.push([x0 + 119 - 55 * (1 - Math.cos(a)) * 0.95, 112 - 82 * Math.sin(a)]); }
    stroke(T, arcL, 6, Wd, 3.2); stroke(T, arcR, 6, Wd, 3.2);
    const cy = [56, 46, 62, 52][k]; beam(T, x0 + 24, cy, x0 + 104, 5, Wd, 3.2); if (k !== 2) post(T, cx - 2, 28, cy, 4, Wd, 3); if (k === 3) { beam(T, x0 + 36, 84, x0 + 92, 4, Wd, 3); }                    // collar and king-post
    post(T, x0, 14, 208, 10, Wd, 3.4); for (let y = 20; y < 200; y += 38) { T.rect(x0 + 2, y, 2, 2, at(Ir, 3.5)); T.rect(x0 + 7, y + 19, 2, 2, at(Ir, 3)); }
    beam(T, x0 + 9, 112, x0 + 40, 7, Wd, 3.2); post(T, x0 + 12, 119, 138, 5, Wd, 2.6);                  // the hammer beam and its pendant
    beam(T, x0 + 88, 112, x0 + 119, 7, Wd, 3.2); post(T, x0 + 109, 119, 138, 5, Wd, 2.6);
    if (k % 2 === 0) lamp(T, cx, 98, { len: 40 }); else banner(T, cx - 11, cy + 6, 22, 64 + k * 8, CP, 1.6, { fold: true, trim: true, bell: true, bd: -0.6 }); pool(T, cx, 100, 56, 78, 3, { under: true }); }
  beam(T, 0, 6, W, 12, Wd, 3.1); beam(T, 0, 196, W, 12, Wd, 2.4); sink(T, 0, 40, 2); return T; }

// 3. an arrow-slit curtain wall, cold, the dawn showing in the slits
export function slitCurtain() { const T = new Tx(192); bricks(T, 0, 0, W, 192, St, 2.6, { bw: 32, bh: 14, seed: 5, vary: 1 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) { const cx = k * 64 + 16 + r * 32 + (r ? 0 : 0), y0 = 36 + r * 62, h = 40;
    for (let j = 0; j < h; j++) { const sp = j < 5 ? 1 : 0, w = 3 + (j > h * 0.7 ? 1 : 0); for (let i = -w - 2; i <= w + 2; i++) { const ins = Math.abs(i) <= (j < 3 ? 1 : 1) + (j > h - 8 ? 2 : 0); T.px(cx + i, y0 + j, ins ? ((hash(k, r, 8) < 0.5 && i > -1 && j > 4 && j < h - 6) ? at(Gl, 2.8 + (i > 0 ? 0.6 : 0)) : at(Dp, 0.4)) : Math.abs(i) <= 3 ? at(St, i > 0 ? 4 : 1.2) : at(St, i > 0 ? 2.5 : 1.4)); } }
    for (let i = -4; i <= 4; i++) T.px(cx + i, y0 + 16, at(Ir, 2.4)); T.rect(cx - 5, y0 - 1, 11, 1, at(St, 4)); }
  for (let k = 0; k < 16; k++) { const x0 = k * 32 + 6; for (let j = 0; j < 12; j++) { const w = 20 - Math.floor(j / 3) * 3; for (let i = 0; i < w; i++) T.px(x0 + i + Math.floor(j / 3) * 1.5, j, at(St, 3 + (i > w * 0.6 ? 0.8 : -0.3) - (j % 3 === 2 ? 0.8 : 0))); } }
  for (let y = 0; y < 12; y++) for (let x = 0; x < W; x++) if (!T.get(x, y)) T.px(x, y, at(Dp, 0.2)); cornice(T, 12, St, 3.5); sink(T, 160, 192, 2, false); pool(T, 112, 80, 70, 70, 2); pool(T, 368, 80, 70, 70, 2); return T; }

// 4. a gallery of hung banners: oxblood, gold, night-blue, each its own length and cut
export function bannerGallery() { const T = new Tx(256); bricks(T, 0, 0, W, 256, Hl, 1.4, { bw: 32, bh: 16, seed: 8 });
  beam(T, 0, 12, W, 8, Wd, 2.8); for (let k = 0; k < 8; k++) T.rect(k * 64 + 2, 20, 3, 5, at(Ir, 2.6));
  const cols = [[CP, 2.6, 'a'], [Gd, 2, 'b'], [CP, 1.8, 'a'], [Gl, 1.8, 'c'], [CP, 2.4, 'a'], [Gd, 1.8, 'b'], [Gl, 2.2, 'c'], [CP, 2.8, 'a']];
  cols.forEach(([R, b, kind], k) => { const cx = k * 64 + 32, w = [30, 26, 34, 24, 28, 32, 26, 30][k], h = [150, 100, 176, 128, 120, 160, 96, 140][k], x0 = cx - Math.floor(w / 2);
    banner(T, x0, 22, w, h, R, b, { fold: true, trim: kind === 'a', rod: true, bell: kind !== 'c', bd: R === Gd ? -1.2 : 0, tail: kind === 'b' ? 0 : undefined, swallow: kind !== 'b', stripe: kind === 'c' ? 4 : 0 });
    if (R === Gd) bell(T, cx, 22 + 14, CP, 0.8); });
  shade(T, 0, 22, W, 216, 1); for (let k = 0; k < 8; k += 2) { lamp(T, k * 64 + 64, 70 + (k % 4) * 6, { len: 24 }); pool(T, k * 64 + 64, 80 + (k % 4) * 6, 40, 60, 3); }
  for (let y = 218; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 222 ? 3.4 : y < 244 ? ((x % 64) < 4 ? 1.4 : 2.4) : 1.6));
  sink(T, 218, 256, 2, false); return T; }

// 5. a forge row: four different working bays, the fire doing the lighting
export function forgeRow() { const T = new Tx(224); bricks(T, 0, 0, W, 224, Hl, 1.2, { bw: 16, bh: 8, seed: 9, vary: 1 });
  const coals = (x0, x1, y0, y1, cx) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const d = Math.hypot((x - cx) / ((x1 - x0) / 2), (y - y1) / ((y1 - y0) * 0.9)); T.px(x, y, at(Fl, cl(4.2 - d * 4.4 + (hash(x >> 2, y >> 2, 3) - 0.5) * 0.5, 0, 4.6))); } };
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64;
    if (k === 0 || k === 2) { // copper hood and flue over a hearth
      T.poly([[cx - 10, 0], [cx + 10, 0], [cx + 10, 40], [cx + 46, 90], [cx - 46, 90], [cx - 10, 40]], (x, y) => at(Bz, 2.2 - (y > 80 ? 0.8 : 0) + (x > cx ? 0.8 : -0.2) + (x > cx + 4 && x < cx + 7 && y > 45 ? 0.8 : 0) + (hash(x >> 2, y >> 2, 1) < 0.12 ? -0.6 : 0)));
      strap(T, cx - 46, 88, cx + 46, 92, Ir, 2.4); for (let x = cx - 40; x < cx + 42; x += 14) T.rect(x, 89, 2, 2, at(Ir, 4));
      T.rect(cx - 38, 92, 76, 56, at(Dp, 0.3)); coals(cx - 36, cx + 36, 110, 148, cx); T.rect(cx - 42, 148, 84, 18, at(Hl, 1.2 + (k ? 0.4 : 0))); strap(T, cx - 42, 148, cx + 42, 151, Ir, 3); for (let x = cx - 40; x < cx + 40; x += 8) T.rect(x, 152, 7, 1, at(Hl, 0.4)); }
    else if (k === 1) { // bellows, a quench tub and hung tools
      T.poly([[cx - 20, 118], [cx + 28, 100], [cx + 28, 138], [cx - 20, 142]], (x, y) => at(Lt, 2 + (x > cx + 10 ? 0.8 : 0) - ((x + y) % 7 === 0 ? 0.8 : 0))); T.poly([[cx - 20, 122], [cx - 46, 128], [cx - 46, 134], [cx - 20, 138]], at(Wd, 3)); strap(T, cx - 20, 114, cx + 28, 117, Ir, 2.6);
      cask(T, cx + 10, 190, 52, 40, Wd, 2.6); T.ellipse(cx + 10, 152, 24, 4, (x, y, u, v) => (v > 0.4 ? at(Gl, 1) : at(Gl, 1.8 + (u > 0.3 ? 0.8 : 0) + ((x >> 2) % 3 === 0 && v > -0.2 ? 0.6 : 0)))); for (let i = 0; i < 6; i++) { T.rect(cx - 50 + i * 4, 40, 2, 20 + (i % 3) * 6, at(Ir, 2 + (i % 2))); } T.rect(cx - 56, 36, 28, 3, at(Wd, 2.6)); }
    else { // a brick kiln with a round mouth, rivetted door
      T.poly([[cx - 40, 190], [cx - 40, 60], [cx - 18, 24], [cx + 18, 24], [cx + 40, 60], [cx + 40, 190]], (x, y) => at(Hl, 1 + (x > cx + 20 ? 0.8 : 0) + ((((y + (x > cx ? 3 : 0)) % 9) === 0 || (x + (((y / 9) | 0) & 1) * 8) % 16 === 0) ? -1.2 : 0) + (y === 25 ? 1.6 : 0)));
      arch(T, cx, 138, 15, 170, (x, y) => at(Fl, cl(4.4 - Math.hypot((x - cx) / 14, (y - 164) / 26) * 4.6 + (hash(x >> 1, y >> 1, 4) - 0.5), 0, 4.6)), { rise: 14, t: 5, R: Ir, base: 3.2, n: 6 }); }
    pool(T, cx, 125, 82, 90, 4, { under: true }); }
  for (let x = 0; x < W; x++) for (let y = 180; y < 224; y++) T.px(x, y, at(St, y < 182 ? 3 : 1.4 + ((x + ((y / 8) | 0) * 16) % 32 === 0 ? -1 : 0)));
  for (let k = 0; k < 4; k++) pool(T, k * 128 + 64, 160, 70, 40, 2); sink(T, 182, 224, 2, false); return T; }

// 6. shield boards: rows of round shields on oak rails, strapped with iron
export function shieldBoards() { const T = new Tx(192); planks(T, 0, 0, W, 192, Wd, 2, { pw: 16, seed: 6 });
  for (let k = 0; k < 4; k++) { strap(T, k * 128 + 2, 0, k * 128 + 12, 192, Ir, 2.4); for (let y = 8; y < 192; y += 24) T.rect(k * 128 + 6, y, 2, 2, at(Ir, 4)); }
  const faces = [[CP, 1.8, Gd, 2.2, 'v'], [Gd, 1.4, CP, 1.8, 'q'], [Gl, 1.6, Gd, 1.8, 'v'], [Wd, 2.6, Ir, 2.4, 'v'], [CP, 1.4, Bn, 1.2, 'q']];
  for (let r = 0; r < 3; r++) { const y = 44 + r * 52; for (let i = 0; i < 16; i++) { const cx = i * 32 + 16 + (r % 2) * 16, f = faces[Math.floor(hash(i, r, 12) * 5)];
      if (hash(i, r, 13) < 0.16) { sword(T, cx - 1, y - 20, 36, { b: 2.6 }); continue; }
      shieldRound(T, cx, y, 12, at(f[0], f[1]), at(f[2], f[3]), { split: f[4], rim: Ir, boss: Ste }); }
    beam(T, 0, y + 14, W, 6, Wd, 3.4); for (let i = 0; i < 16; i++) T.rect(i * 32 + 14, y + 20, 4, 4, at(Ir, 2.6)); }
  shade(T, 0, 0, W, 192, 1); sink(T, 0, 30, 2); sink(T, 150, 192, 2, false); for (let k = 0; k < 4; k++) pool(T, k * 128 + 64, 90, 56, 80, 2); return T; }

// 7. armour stands in lit niches, the suits turned out differently
export function armourNiches() { const T = new Tx(224); bricks(T, 0, 0, W, 224, St, 2, { bw: 32, bh: 12, seed: 11 });
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, lt = k % 2 === 0;
    arch(T, cx, 62, 19, 192, (x, y) => at(Dp, 0.4 + (lt ? 0.6 : 0) + (Math.abs(x - cx) > 14 ? -0.4 : 0)), { rise: 19, t: 5, R: St, base: 3, n: 6 });
    armourStand(T, cx, 190, { R: Pl, b: (k % 3 === 1 ? 1.3 : 0.9) + (lt ? 0.4 : 0), plume: k % 4 === 0 ? CP : k % 4 === 2 ? Gd : undefined, open: k % 3 === 2, spear: k % 4 === 3 });
    for (let i = -25; i <= 25; i++) T.px(cx + i, 192, at(St, i > 0 ? 4.4 : 3.4)); for (let i = -25; i <= 25; i++) { T.px(cx + i, 193, at(St, 2.6)); T.px(cx + i, 194, at(St, 1.6)); }
    if (lt) pool(T, cx, 120, 26, 70, 2); }
  cornice(T, 0, St, 3.4); for (let y = 200; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 203 ? 3 : 1.6 + ((x % 32) < 2 ? -0.8 : 0))); sink(T, 196, 224, 2, false); return T; }
