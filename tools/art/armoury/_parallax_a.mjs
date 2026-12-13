import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief, rimLight, Wx, Mi, bricks8, oak, plinth8, mace, rail, footBoard } from './_parallax_kit.mjs';

export const cornice = (T, y, R, b) => { for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, [b + 1.6, b + 0.6, b - 0.4, b - 1, b - 1.6, b - 1.2, b - 2, b - 2.4][j] + (j === 3 && (x >> 2) % 2 ? -0.6 : 0))); };

// 1. a blind arcade of arms-hall bays, the racks far back in the dark: eight bays and no two alike (pikes, swords, halberds, shields and bows,
//    lances with pennons, maces, kite shields over helms, bows and quivers)
export function armsBays() { const T = new Tx(224); bricks8(T, 0, 0, W, 224, Dp, 3, { bw: 16, seed: 2 });
  const crown = (cx, x) => 84 - 22 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 22) ** 2));    // the underside of the arch over x
  const clip = (cx, x, y) => Math.max(y, Math.ceil(crown(cx, x)) + 5);
  for (let b = 0; b < 8; b++) { const cx = b * 64 + 32;
    arch(T, cx, 84, 22, 198, (x, y) => at(Dp, 0.5 + (y > 160 ? 0.5 : 0)), { rise: 22, t: 6, R: St, base: 2.6, n: 7 });
    footBoard(T, cx - 21, cx + 22, 186, 198, 0.9);
    if (b === 0) { rail(T, cx - 21, cx + 22, 122, 3, 1.6);                                                   // pikes in a clamp rail
      [82, 68, 62, 70, 86].forEach((y, i) => { const x = cx - 16 + i * 8; spear(T, x, clip(cx, x, y), 186, { hs: 8, b: 1.4, hb: 1.5, thin: i % 2 === 1 }); }); for (let i = 0; i < 5; i++) T.rect(cx - 17 + i * 8, 121, 3, 5, at(Ir, 2)); }
    if (b === 1) { rail(T, cx - 21, cx + 22, 118, 3, 1.6); rail(T, cx - 21, cx + 22, 166, 3, 1.5); for (let i = 0; i < 4; i++) { sword(T, cx - 14 + i * 9, 92, 36, { b: 1.4, w: 2 }); sword(T, cx - 14 + i * 9, 134, 30, { b: 1.2, w: 2 }); } }
    if (b === 2) { rail(T, cx - 21, cx + 22, 124, 3, 1.5); [70, 78, 66].forEach((y, i) => { const x = cx - 14 + i * 12; halberd(T, x, clip(cx, x, y), 186, { b: 1.4, hb: 1.4 }); }); axe(T, cx + 14, 110, 184, { hb: 1.4 }); }
    if (b === 3) { oak(T, cx - 19, 86, cx + 20, 146, Wd, 0.7, { pw: 13, seed: 4, knots: false }); rail(T, cx - 19, cx + 20, 84, 3, 1.8); for (let r = 0; r < 2; r++) for (let i = 0; i < 2; i++) shieldRound(T, cx - 10 + i * 20, 100 + r * 30, 8, at(CP, 1.2), at(Gd, 1.2), { rim: Ir, boss: Ir, split: i ? 'v' : 'q' }); bow(T, cx - 20, 118, 58, { b: 1.4 }); bow(T, cx + 20, 126, 52, { b: 1.2 }); }
    if (b === 4) { rail(T, cx - 21, cx + 22, 120, 3, 1.5);                                                   // lances with their pennons
      [[cx - 13, 78, CP], [cx, 68, Gd], [cx + 13, 80, CP]].forEach(([x, y, c], i) => { spear(T, x, clip(cx, x, y), 186, { hs: 7, b: 1.4, hb: 1.5, thin: true }); pennant(T, x + 1, clip(cx, x, y) + 10, 13, 6, c, c === Gd ? 0.6 : 1.4, 1); }); }
    if (b === 5) { for (const [ry, y0] of [[124, 98], [168, 140]]) { rail(T, cx - 21, cx + 22, ry, 3, 1.6); for (let i = 0; i < 5; i++) mace(T, cx - 17 + i * 8, y0 + (i % 2) * 5 + (i === 2 ? -3 : 0), ry + 5, { b: 1.4, I: Ir, v: (i + (ry > 130 ? 1 : 0)) % 2 }); } }
    if (b === 6) { for (let i = -1; i <= 1; i++) helm(T, cx + i * 14, 108, { R: Pl, b: 1.2 + (i === 0 ? 0.3 : 0) }); T.rect(cx - 20, 117, 41, 3, at(Wd, 1.6)); T.rect(cx - 20, 117, 41, 1, at(Wd, 2.8));
      shieldKite(T, cx - 11, 128, 20, 28, at(CP, 1.2), at(CP, 2.2), { rim: Ir }); shieldKite(T, cx + 11, 128, 20, 28, at(Gl, 1.3), at(Gl, 2.2), { rim: Ir, split: 'h' }); for (const x of [cx - 8, cx + 8, cx - 14, cx + 14]) T.rect(x, 160, 2, 2, at(Ir, 2)); shieldRound(T, cx - 10, 174, 6, at(Wd, 2), at(Ir, 2), { rim: Ir, boss: Ir }); shieldRound(T, cx + 10, 174, 6, at(Gd, 1.2), at(CP, 1.2), { rim: Ir, boss: Ir, split: 'q' }); }
    if (b === 7) { rail(T, cx - 21, cx + 22, 104, 3, 1.6); for (let i = 0; i < 3; i++) bow(T, cx - 16 + i * 8, 108, 58 - (i === 1 ? 6 : 0), { bend: 3 + (i % 2), b: 1.4 });
      for (let q = 0; q < 2; q++) { const qx = cx + 12 + q * 8; T.poly([[qx - 4, 128], [qx + 4, 128], [qx + 3, 164], [qx - 3, 164]], (x, y) => at(Lt, 1.4 + (x > qx + 1 ? 0.8 : x < qx - 2 ? -0.6 : 0) + (y > 140 && y < 143 ? 0.6 : 0))); for (let a = 0; a < 4; a++) { rod(T, qx - 3 + a * 2, 128, qx - 3 + a * 2 + (a - 1.5 | 0), 119 - (a % 2) * 2, Wd, 1.4, 1); T.rect(qx - 4 + a * 2 + (a - 1.5 | 0), 117 - (a % 2) * 2, 2, 3, at(a % 2 ? CP : Bn, 1.4)); } } }
    post(T, cx + 29, 56, 198, 6, St, 3.3); }
  plinth8(T, 0, St, 3.2); for (let y = 198; y < 224; y++) for (let x = 0; x < W; x++) { const r = ((y - 198) / 8) | 0; T.px(x, y, at(St, (y - 198) % 8 === 0 ? 3 : (x + r * 24) % 48 === 0 ? 1 : 2 + (hash((x + r * 24) / 48, r, 5) < 0.3 ? -0.8 : 0))); }
  for (const b of [1, 3, 6]) pool(T, b * 64 + 32, 140, 34, 70, 2, { under: true, dither: 0.6 }); sink(T, 198, 224, 2, false); return T; }

// 2. timber hammer-beam trusses on a warm hall wall
export function hammerTrusses() { const T = new Tx(208); bricks8(T, 0, 0, W, 208, Hl, 1.6, { bw: 16, seed: 4 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64, arcL = [], arcR = [];
    for (let t = 0; t <= 1; t += 0.012) { const a = t * Math.PI / 2; arcL.push([x0 + 9 + 55 * (1 - Math.cos(a)) * 0.95 + 0, 112 - 82 * Math.sin(a)]); arcR.push([x0 + 119 - 55 * (1 - Math.cos(a)) * 0.95, 112 - 82 * Math.sin(a)]); }
    stroke(T, arcL, 6, Wd, 3.2); stroke(T, arcR, 6, Wd, 3.2);
    const cy = [56, 46, 62, 52][k]; beam(T, x0 + 24, cy, x0 + 104, 5, Wd, 3.2); if (k !== 2) post(T, cx - 2, 28, cy, 4, Wd, 3); if (k === 3) { beam(T, x0 + 36, 84, x0 + 92, 4, Wd, 3); }                    // collar and king-post
    post(T, x0, 14, 208, 10, Wd, 3.4); for (let y = 20; y < 200; y += 38) { T.rect(x0 + 2, y, 2, 2, at(Ir, 3.5)); T.rect(x0 + 7, y + 19, 2, 2, at(Ir, 3)); }
    beam(T, x0 + 9, 112, x0 + 40, 7, Wd, 3.2); post(T, x0 + 12, 119, 138, 5, Wd, 2.6);                  // the hammer beam and its pendant
    beam(T, x0 + 88, 112, x0 + 119, 7, Wd, 3.2); post(T, x0 + 109, 119, 138, 5, Wd, 2.6);
    if (k % 2 === 0) lamp(T, cx, 98, { len: 40 }); else banner(T, cx - 11, cy + 6, 22, 64 + k * 8, CP, 1.6, { fold: true, trim: true, bell: true, bd: -0.6 }); pool(T, cx, 100, 56, 78, 3, { under: true }); }
  beam(T, 0, 6, W, 12, Wd, 3.1); beam(T, 0, 196, W, 12, Wd, 2.4); sink(T, 0, 40, 2); return T; }

// 3. an arrow-slit curtain wall, cold, the dawn showing in the slits: ashlar in 8 px courses, cross-loops with dressed jambs
export function slitCurtain() { const T = new Tx(192); bricks8(T, 0, 20, W, 192, St, 2.6, { bw: 32, seed: 5, chip: 0.1 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) { const cx = k * 64 + 16 + r * 32, y0 = 36 + r * 64, h = 40, glow = hash(k, r, 8) < 0.5;
    shade(T, cx - 2, y0 + h + 2, cx + 2, y0 + h + 18, 1);                                  // the rain stain under the sill
    for (let j = 0; j < h; j++) { const cross = j >= 13 && j <= 15, foot = j > h - 7; for (let i = -5; i <= 5; i++) { const a = Math.abs(i), slot = a <= 1 || (cross && a <= 3) || (foot && a <= 2);
      let c; if (slot) c = (glow && i >= 0 && i <= 1 && !cross && j > 3 && j < h - 6) ? at(Gl, i ? 2.4 : 3.2) : at(Dp, 0.3); else if (a <= 3) c = at(St, i > 0 ? 4.2 : 1.2); else c = at(St, i > 0 ? 3 : 1.6);
      T.px(cx + i, y0 + j, c); } }
    T.rect(cx - 5, y0 - 2, 11, 2, at(St, 3.6)); T.rect(cx - 5, y0 - 2, 11, 1, at(St, 4.6)); T.rect(cx - 6, y0 + h, 13, 2, at(St, 4)); T.rect(cx - 6, y0 + h, 13, 1, at(St, 4.8)); T.rect(cx - 6, y0 + h + 2, 13, 1, at(St, 1.2)); }
  for (let y = 0; y < 20; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 0.2));
  for (let k = 0; k < 16; k++) { const x0 = k * 32 + 4; for (let j = 0; j < 8; j++) for (let i = 0; i < 20; i++) T.px(x0 + i, 4 + j, at(St, j === 0 ? 4.4 : i > 15 ? 3.6 : i < 1 ? 1.6 : 3 - (j > 6 ? 0.8 : 0))); }        // merlons, 20 x 8
  plinth8(T, 12, St, 3.5); sink(T, 160, 192, 2, false); return T; }

// 4. a gallery of hung banners: oxblood, gold, night-blue, each its own length and cut
export function bannerGallery() { const T = new Tx(256); bricks8(T, 0, 0, W, 256, Hl, 1.4, { bw: 16, seed: 8 });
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
export function shieldBoards() { const T = new Tx(192); oak(T, 0, 0, W, 192, Wd, 2, { pw: 16, seed: 6, len: 96, knotP: 0.3 });
  for (let k = 0; k < 4; k++) { strap(T, k * 128 + 2, 0, k * 128 + 12, 192, Ir, 2.4); for (let y = 8; y < 192; y += 24) T.rect(k * 128 + 6, y, 2, 2, at(Ir, 4)); }
  const faces = [[CP, 1.8, Gd, 2.2, 'v'], [Gd, 1.4, CP, 1.8, 'q'], [Gl, 1.6, Gd, 1.8, 'v'], [Wd, 2.6, Ir, 2.4, 'v'], [CP, 1.4, Bn, 1.2, 'q']];
  for (let r = 0; r < 3; r++) { const y = 44 + r * 52; for (let i = 0; i < 16; i++) { const cx = i * 32 + 16 + (r % 2) * 16, f = faces[Math.floor(hash(i, r, 12) * 5)];
      if (hash(i, r, 13) < 0.16) { sword(T, cx - 1, y - 20, 36, { b: 2.6 }); continue; }
      shieldRound(T, cx, y, 12, at(f[0], f[1]), at(f[2], f[3]), { split: f[4], rim: Ir, boss: Ste }); }
    beam(T, 0, y + 14, W, 6, Wd, 3.4); for (let i = 0; i < 16; i++) T.rect(i * 32 + 14, y + 20, 4, 4, at(Ir, 2.6)); }
  shade(T, 0, 0, W, 192, 1); sink(T, 0, 30, 2); sink(T, 150, 192, 2, false); for (let k = 0; k < 4; k++) pool(T, k * 128 + 64, 90, 56, 80, 2, { dither: 0.2 }); return T; }

// 7. armour stands in lit niches: eight niches, eight different suits and kit (finish, plume, visor, what he holds, what hangs over his head)
export function armourNiches() { const T = new Tx(224); bricks8(T, 0, 0, W, 224, St, 2, { bw: 16, seed: 11 });
  const SET = [
    { b: 1.3, plume: CP, hold: 'spear', up: 'shield' }, { b: 0.8, open: true, hold: 'axe', up: 'swords' }, { b: 1.1, plume: Gd, hold: 'halberd', up: 'pennon' }, { b: 1.5, hold: null, up: 'helms' },
    { b: 0.7, plume: CP, hold: 'spear', up: null }, { b: 1.0, open: true, hold: 'halberd', up: 'kite' }, { b: 1.3, plume: Bn, hold: null, up: 'swords' }, { b: 0.9, open: true, hold: 'axe', up: 'pennon' }];
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, lt = k % 3 !== 1, s = SET[k], yb = 190;
    arch(T, cx, 62, 19, 192, (x, y) => at(Dp, 0.4 + (lt ? 0.6 : 0) + (Math.abs(x - cx) > 14 ? -0.4 : 0)), { rise: 19, t: 5, R: St, base: 3, n: 6 });
    armourStand(T, cx, yb, { R: Pl, b: s.b + (lt ? 0.4 : 0), plume: s.plume, open: s.open });
    if (s.hold === 'spear') spear(T, cx + 14, yb - 76, yb - 2, { hs: 8, thin: true, b: 2.4, hb: s.b });
    if (s.hold === 'halberd') halberd(T, cx + 14, yb - 98, yb - 2, { b: 2.2, hb: s.b });
    if (s.hold === 'axe') axe(T, cx + 13, yb - 74, yb - 2, { hb: s.b });
    if (s.up === 'shield') shieldRound(T, cx, 96, 10, at(CP, 1.4), at(Gd, 1.4), { rim: Ir, boss: Ir, split: 'q' });
    if (s.up === 'kite') shieldKite(T, cx, 82, 16, 24, at(Gl, 1.4), at(Gl, 2.4), { rim: Ir, split: 'h' });
    if (s.up === 'swords') { rod(T, cx - 11, 84, cx + 11, 112, Ste, 1.2, 2); rod(T, cx + 11, 84, cx - 11, 112, Ste, 1.4, 2); for (const sg of [-1, 1]) T.rect(cx + sg * 11 - 3, 112, 6, 2, at(Gd, 1.6)); T.rect(cx - 2, 96, 5, 5, at(Ir, 2.2)); }
    if (s.up === 'pennon') { T.rect(cx - 11, 80, 23, 2, at(Wd, 1.8)); T.rect(cx - 11, 80, 23, 1, at(Wd, 2.8)); banner(T, cx - 7, 82, 14, 30, k === 7 ? Gd : CP, k === 7 ? 0.6 : 1.2, { fold: true, tail: 6 }); }
    if (s.up === 'helms') { T.rect(cx - 16, 108, 32, 3, at(Wd, 1.8)); T.rect(cx - 16, 108, 32, 1, at(Wd, 2.8)); for (const x of [cx - 16, cx + 14]) T.rect(x, 111, 2, 8, at(Wd, 1.4)); helm(T, cx - 8, 98, { R: Pl, b: 1.1 }); helm(T, cx + 8, 98, { R: Pl, b: 1.4, open: true }); }
    for (let i = -25; i <= 25; i++) T.px(cx + i, 192, at(St, i > 0 ? 4.4 : 3.4)); for (let i = -25; i <= 25; i++) { T.px(cx + i, 193, at(St, 2.6)); T.px(cx + i, 194, at(St, 1.6)); }
    if (lt) pool(T, cx, 120, 26, 70, 2, { dither: 0.6 }); }
  plinth8(T, 0, St, 3.4); for (let y = 200; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 203 ? 3 : 1.6 + ((x % 32) < 2 ? -0.8 : 0))); sink(T, 196, 224, 2, false); return T; }
