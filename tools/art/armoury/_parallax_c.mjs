import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, Wx, Mi, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief, bricks8, oak, plinth8, mace, rail, footBoard } from './_parallax_kit.mjs';
import { cornice } from './_parallax_a.mjs';
const col = (T, cx, y0, y1, w, R, b) => { for (let x = 0; x < w; x++) { const u = (x + 0.5 - w / 2) / (w / 2); for (let y = y0; y < y1; y++) T.px(cx - Math.floor(w / 2) + x, y, at(R, b + (u > 0.55 ? 1.8 : u > 0.1 ? 0.8 : u > -0.35 ? -0.1 : u > -0.7 ? -0.9 : -1.6) + ((x === Math.floor(w * 0.3) || x === Math.floor(w * 0.7)) && (y % 24 > 3) ? -0.4 : 0))); } };
const hilt = (T, x, y) => { T.rect(x - 3, y, 7, 2, at(Gd, 2.6)); T.px(x + 3, y, at(Gd, 3.6)); T.rect(x - 1, y + 2, 3, 6, at(Lt, 2)); T.rect(x - 1, y + 8, 3, 2, at(Gd, 2.8)); };

// 15. a far colonnade: a low blue arcade in the distance behind big round piers and arches
export function farColonnade() { const T = new Tx(256); bricks(T, 0, 0, W, 256, Sk, 1.6, { bw: 16, bh: 8, seed: 24, vary: 1 });
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; arch(T, cx, 120, 22, 206, (x, y) => at(Sk, 0.4 + (y > 170 ? 0.5 : 0)), { rise: 26, t: 5, R: Sk, base: 3.2, n: 6 }); col(T, k * 64, 120, 206, 8, Sk, 3.2); for (let i = 0; i < 8; i++) T.px(k * 64 - 4 + i, 120 + (i < 1 || i > 6 ? 1 : 0), at(Sk, 4)); }
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64; arch(T, cx, 70, 49, 210, (x, y) => T.get(x, y), { rise: 42, t: 10, R: St, base: 2.4, n: 10 }); }
  for (let k = 0; k < 4; k++) { const cx = k * 128; col(T, cx, 0, 224, 22, St, 3); for (let j = 0; j < 14; j++) for (let x = -17 + Math.floor(j / 4); x <= 17 - Math.floor(j / 4); x++) T.px(cx + x, 22 + j, at(St, 3 + (x > 4 ? 1.4 : x < -8 ? -1 : 0.2) + (j === 0 ? 1.2 : j > 11 ? -1.6 : 0))); for (let j = 0; j < 14; j++) for (let x = -14; x <= 14; x++) T.px(cx + x, 210 - j, at(St, 2.8 + (x > 4 ? 1.2 : x < -8 ? -1 : 0) + (j === 13 ? 1.2 : j < 3 ? -1.4 : 0))); }
  for (let y = 224; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 227 ? 2.8 : 1 + ((x + (((y - 224) / 8) | 0) * 24) % 48 < 2 ? -0.6 : 0) + (hash(x >> 3, y >> 2, 2) < 0.2 ? -0.4 : 0)));
  for (const k of [0, 2]) pool(T, k * 128 + 64, 150, 50, 90, 2); sink(T, 224, 256, 2, false); sink(T, 0, 40, 2); return T; }

// 16. a trophy wall: oak panelling (the grain runs with every board) with crossed arms behind a heater shield (34 px), a round shield (34 px) before spears, helm and halberds, a captured standard
export function trophyWall() { const T = new Tx(224); oak(T, 0, 0, W, 224, Wd, 1.3, { pw: 16, seed: 26, len: 112, knotP: 0.3 }); shade(T, 0, 17, W, 160, 1);
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64;
    oak(T, x0, 0, x0 + 10, 224, Wd, 2.8, { pw: 10, seed: 70 + k, knots: false }); T.rect(x0 + 10, 14, 108, 3, at(Wd, 3.4)); T.rect(x0 + 10, 14, 108, 1, at(Wd, 4.4)); T.rect(x0 + 10, 160, 108, 4, at(Wd, 3.2)); T.rect(x0 + 10, 160, 108, 1, at(Wd, 4.4));
    for (let i = 0; i < 2; i++) { const px = x0 + 14 + i * 54; oak(T, px, 168, px + 48, 216, Wd, 1.4, { pw: 12, seed: 3 + k + i, knots: false }); T.rect(px, 168, 48, 1, at(Wd, 3.6)); T.rect(px, 168, 1, 48, at(Wd, 3)); T.rect(px, 215, 48, 1, at(Wd, 0.6)); T.rect(px + 47, 168, 1, 48, at(Wd, 0.6)); }
    if (k === 0) { rod(T, cx - 16, 100, cx + 16, 52, Ste, 2.4, 2); rod(T, cx + 16, 100, cx - 16, 52, Ste, 2.4, 2); hilt(T, cx - 16, 98); hilt(T, cx + 16, 98); shieldKite(T, cx, 76, 24, 34, at(CP, 1.8), at(CP, 2.8), { rim: Gd, bell: true, bellR: Gd }); }
    if (k === 1) { for (const a of [-1, 0, 1]) spear(T, cx + a * 24 - 1, 44 + (a ? 10 : 0), 150, { hs: 9, b: 4.4, hb: 2.4 }); shieldRound(T, cx, 98, 17, at(Gd, 1.6), at(CP, 1.8), { split: 'q', rim: Ir, boss: Ste }); }
    if (k === 2) { halberd(T, cx - 28, 54, 150, { b: 4.4, hb: 2.4 }); halberd(T, cx + 26, 54, 150, { b: 4.4, hb: 2.4 }); oak(T, cx - 14, 82, cx + 14, 106, Wd, 2.6, { pw: 14, seed: 9, knots: false }); T.rect(cx - 14, 82, 28, 1, at(Wd, 4.2)); T.rect(cx - 14, 105, 28, 1, at(Wd, 1.6)); T.rect(cx - 14, 82, 1, 24, at(Wd, 3.6)); helm(T, cx, 88, { R: Ste, b: 1.4, plume: CP }); pennant(T, cx - 26, 64, 20, 8, CP, 2.4, -1); pennant(T, cx + 28, 68, 20, 8, Gd, 1.8, 1); }
    if (k === 3) { post(T, cx - 1, 26, 150, 3, Wd, 4.2); T.rect(cx - 14, 26, 29, 2, at(Wd, 4)); const L = [26, 40, 30, 52, 22, 46, 34, 24]; for (let i = 0; i < 28; i++) { const len = L[(i >> 1) % 8] + (i % 2 ? 4 : 0), fx = (i % 8); for (let j = 0; j < len; j++) T.px(cx - 14 + i, 28 + j, at(Rg, 1.9 + (fx < 3 ? -0.6 : fx > 5 ? 0.8 : 0) + (j > len - 3 ? 0.6 : 0))); } for (let i = 0; i < 6; i++) { T.rect(cx - 10 + (i % 3) * 8, 40 + (i >> 1) * 10, 3, 3, at(Gd, 1.6)); } sword(T, cx + 26, 96, 42, { b: 2.8 }); helm(T, cx - 28, 116, { R: Pl, b: 1.8 }); }
    pool(T, cx, 90, 50, 90, 2, { dither: 0.2 }); }
  beam(T, 0, 0, W, 10, Wd, 2.6); sink(T, 190, 224, 2, false); return T; }

// 17. the smithy's tool wall: hammers, tongs, files, saws and chisels on pegged rails (a different tool in a different place along each rail), anvils on stumps and a grindstone on the floor
export function smithyPegboard() { const T = new Tx(192); bricks8(T, 0, 0, W, 192, Hl, 1, { bw: 16, seed: 28 });
  for (let y = 170; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 172 ? 2.6 : 1));
  for (const y of [42, 96]) beam(T, 0, y, W, 6, Wd, 2.8);
  for (const x of [32, 160, 288, 416]) pool(T, x, 100, 70, 90, 2, { dither: 0.25 });                                   // the light first, so the steel is never lit to white
  sink(T, 160, 192, 2, false);
  const tool = (x, y, k) => { T.rect(x - 1, y - 2, 3, 4, at(Ir, 2.6));                                                    // the peg, then the tool hung from it
    if (k === 0) { for (let j = 0; j < 22; j++) { T.px(x - 1, y + 6 + j, at(Wd, 2.6)); T.px(x, y + 6 + j, at(Wd, 3.2)); T.px(x + 1, y + 6 + j, at(Wd, 4)); } T.rect(x - 6, y + 4, 12, 7, at(Ir, 2.8)); T.rect(x - 6, y + 4, 12, 2, at(Ir, 4.2)); T.rect(x - 6, y + 9, 12, 2, at(Ir, 1.4)); T.rect(x + 4, y + 5, 3, 4, at(Ir, 3.2)); }
    if (k === 1) { rod(T, x - 1, y + 4, x - 5, y + 32, Ir, 2.8, 2); rod(T, x + 2, y + 4, x + 6, y + 32, Ir, 3.4, 2); T.rect(x - 1, y + 9, 4, 3, at(Ir, 4.2)); T.rect(x - 8, y + 30, 5, 4, at(Ir, 2.6)); T.rect(x + 5, y + 30, 5, 4, at(Ir, 3.2)); }
    if (k === 2) { T.rect(x - 2, y + 4, 5, 19, at(Ste, 0.6)); T.rect(x + 1, y + 4, 2, 19, at(Ste, 1.4)); for (let j = 6; j < 22; j += 3) T.rect(x - 2, y + j, 5, 1, at(Ste, 0)); T.rect(x - 1, y + 23, 3, 3, at(Ste, 0.4)); T.rect(x - 2, y + 26, 5, 8, at(Wd, 3)); T.rect(x + 1, y + 26, 2, 8, at(Wd, 4)); }
    if (k === 3) { T.rect(x - 4, y + 3, 8, 9, at(Wd, 3)); T.rect(x - 2, y + 5, 4, 3, at(Dp, 0.3)); T.rect(x + 1, y + 3, 3, 9, at(Wd, 4)); T.poly([[x - 5, y + 12], [x + 5, y + 12], [x + 3, y + 34], [x - 3, y + 34]], (px, py) => at(Ste, 1.0 + (px > x ? 0.7 : 0) - (py > y + 30 ? 0.4 : 0))); for (let j = 13; j < 33; j += 3) { T.rect(x + 4 - (j > 20 ? 1 : 0), y + j, 2, 1, at(Ste, 0.4)); } }
    if (k === 4) { for (const [dx, len] of [[-4, 22], [2, 16]]) { T.rect(x + dx, y + 4, 2, len, at(Ste, 1.2)); T.rect(x + dx + 1, y + 4, 1, len, at(Ste, 2)); T.rect(x + dx - 1, y + 4 + len, 4, 6, at(Wd, 3.2)); } } };
  for (let r = 0; r < 2; r++) { const yr = [42, 96][r] + 6, seq = [0, 1, 2, 3, 4, 0, 2, 1, 4, 3, 0, 1]; let x = 10 + r * 9; for (let n = 0; x < W - 6; n++) { const kd = seq[Math.floor(hash(n, r, 33) * 12)] , gap = 22 + Math.floor(hash(n, r, 34) * 20); if (hash(n, r, 35) > 0.12) tool(x, yr, kd); x += gap; } }
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; if (k % 4 === 3) { T.ellipse(cx, 160, 13, 13, (x, y, u, v) => at(St, 2.6 + (u + v < -0.3 ? 1.6 : v > 0.5 ? -1 : 0) - (Math.hypot(u, v) < 0.25 ? 3 : 0))); T.rect(cx - 15, 174, 30, 2, at(Wd, 2)); T.rect(cx - 12, 148, 24, 2, at(Wd, 1.4)); rod(T, cx - 13, 150, cx - 15, 172, Wd, 2.2, 2); rod(T, cx + 13, 150, cx + 14, 172, Wd, 2.6, 2); continue; }
    for (let j = 146; j < 172; j++) { T.px(cx - 8, j, at(Wd, 0.8)); for (let i = -7; i <= 8; i++) T.px(cx + i, j, at(Wd, 1.6 + (i > 4 ? 0.9 : 0) - ((j - 146) % 6 === 5 ? 0.8 : 0))); } T.rect(cx - 8, 146, 17, 1, at(Wd, 3));            // the stump
    T.poly([[cx - 12, 138], [cx + 12, 138], [cx + 10, 142], [cx + 6, 146], [cx - 6, 146], [cx - 9, 142]], (x, y) => at(Ir, 2.4 + (y < 140 ? 2 : 0) + (x > cx ? 0.6 : 0))); T.poly([[cx - 12, 138], [cx - 22, 140], [cx - 12, 142]], at(Ir, 3)); T.rect(cx + 12, 138, 3, 3, at(Ir, 3.4)); }
  return T; }

// 18. the bowyer's wall: longbows (60 px), quivers (36 px), crossbows (30 px stocks) and arrow sheaves (28 px) on boards whose grain runs up the plank
export function bowRacks() { const T = new Tx(160); oak(T, 0, 0, W, 160, Wd, 0.9, { pw: 16, seed: 36, len: 80, knotP: 0.25 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64; oak(T, x0, 0, x0 + 8, 160, Wd, 2.8, { pw: 8, seed: 80 + k, knots: false }); beam(T, x0 + 8, 34, x0 + 128, 5, Wd, 3.2); beam(T, x0 + 8, 100, x0 + 128, 5, Wd, 3.2);
    if (k === 0) for (let i = 0; i < 6; i++) { const bx = x0 + 22 + i * 17; bow(T, bx, 38 + (i % 2) * 2, 62 - (i % 2) * 2, { bend: 4 + (i % 3), b: 5 }); T.rect(bx - 1, 36, 3, 4, at(Ir, 3)); T.rect(bx - 1, 98, 3, 4, at(Ir, 2.6)); }
    if (k === 1) for (let i = 0; i < 4; i++) { const qx = x0 + 24 + i * 26;                                                            // quivers on a strap from the rail: 36 px of leather, arrows over the mouth
      rod(T, qx, 39, qx, 58, Lt, 1.6, 1); T.poly([[qx - 4, 58], [qx + 4, 58], [qx + 3, 94], [qx - 3, 94]], (x, y) => at(Lt, 2.4 + (x > qx + 1 ? 1 : x < qx - 2 ? -0.8 : 0) + (y % 12 < 1 ? 0.8 : 0))); strap(T, qx - 4, 68, qx + 5, 70, Gd, 1.4); strap(T, qx - 4, 84, qx + 5, 86, Ir, 2.6);
      for (let a = 0; a < 5; a++) { rod(T, qx - 3 + a * 2, 58, qx - 3 + a * 2 + (a - 2), 46 - (a % 2) * 3, Wd, 4, 1); T.rect(qx - 4 + a * 2 + (a - 2), 46 - (a % 2) * 3, 2, 4, at(a % 2 ? CP : Bn, 2.4)); } }
    if (k === 2) for (let i = 0; i < 3; i++) { const x = cx - 34 + i * 34, y = 46 + (i === 1 ? 3 : 0);                              // crossbows hung by their stirrups: a steel prod across the top, a string to the nut, a 30 px tiller
      T.rect(x - 2, 40 + (i === 1 ? 3 : 0), 4, 1, at(Ir, 3)); T.rect(x - 2, 41 + (i === 1 ? 3 : 0), 1, 4, at(Ir, 2.4)); T.rect(x + 1, 41 + (i === 1 ? 3 : 0), 1, 4, at(Ir, 3.4));
      for (let dx = -13; dx <= 13; dx++) { const yy = y + Math.round(4 * Math.pow(Math.abs(dx) / 13, 2)); for (let t = 0; t < 3; t++) T.px(x + dx, yy + t, at(Ste, 1.6 + (t === 0 ? 1 : t === 2 ? -0.6 : 0.2))); }
      for (let t = 0; t <= 14; t++) { T.px(x - 13 + Math.round(t * 13 / 14), y + 6 + Math.round(t * 0.7 * 8 / 8) + t - Math.round(t * 0.4), at(Rg, 2.6)); T.px(x + 13 - Math.round(t * 13 / 14), y + 6 + Math.round(t * 0.7) + t - Math.round(t * 0.4), at(Rg, 2.6)); }
      for (let j2 = 0; j2 < 32; j2++) { T.px(x - 1, y + 1 + j2, at(Wd, 3.2)); T.px(x, y + 1 + j2, at(Wd, 4)); T.px(x + 1, y + 1 + j2, at(Wd, 4.8)); } T.rect(x - 2, y + 28, 5, 5, at(Wd, 3.4)); T.rect(x - 1, y + 13, 3, 3, at(Ir, 3.4)); }
    if (k === 3) for (let i = 0; i < 4; i++) { const sx = x0 + 22 + i * 26;                                                           // a sheaf of arrows, 28 px, tied twice, hung from a cord
      rod(T, sx, 39, sx, 56, Rg, 2.2, 1); for (let a = 0; a < 8; a++) { T.rect(sx - 4 + a, 56, 1, 30, at(Wd, a % 3 === 0 ? 4.4 : a % 3 === 1 ? 3.4 : 2.6)); } for (let a = 0; a < 4; a++) T.rect(sx - 4 + a * 2, 54, 2, 5, at(a % 2 ? Bn : CP, 2.4)); strap(T, sx - 5, 66, sx + 5, 68, Lt, 2.8); strap(T, sx - 5, 78, sx + 5, 80, Lt, 2.4); }
    pool(T, x0 + 64, 80, 54, 60, 2, { dither: 0.2 }); }
  for (let k = 0; k < 4; k++) lamp(T, k * 128 + 64, 4, { len: 2 });
  for (let y = 132; y < 160; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 134 ? 3 : y < 139 ? 1.6 : 0.8 + ((x % 32) < 2 ? -0.4 : 0)));
  shade(T, 0, 0, W, 160, 0); sink(T, 0, 24, 2); sink(T, 130, 160, 2, false); return T; }

// 19. hung tapestries: four different hangings (a gold diaper of lozenges and bells on oxblood, a great bell and bars on night blue, a quartered field with a bend, a striped one),
//     different widths and lengths, each on a rod carried by two wall brackets
export function tapestries() { const T = new Tx(192); bricks8(T, 0, 0, W, 192, St, 1.8, { bw: 16, seed: 38 });
  const bigBell = (cx, y, h, A) => { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = Math.round((3 + h * 0.15 * Math.sin(Math.min(t / 0.3, 1) * Math.PI / 2)) * (1 - 0.22 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.3) / 0.45)))) + (t > 0.74 ? Math.pow((t - 0.74) / 0.26, 1.6) * h * 0.16 : 0)); for (let i = -hw; i <= hw; i++) { const u = i / hw; let c = at(Gd, 2 + (u > 0.35 ? 1.4 : u > -0.1 ? 0.6 : u < -0.6 ? -1 : 0)); if (j === h - 1 || (j === h - 4 && t > 0.8)) c = at(Gd, 3.6); if (i === -hw) c = at(Gd, 0.8); T.px(cx + i, y + j, c); } }
    T.rect(cx - 2, y - 4, 4, 4, at(Gd, 2)); T.rect(cx - 1, y - 6, 2, 3, at(Gd, 3)); T.rect(cx - 2, y + h, 4, 3, at(A, 0.6)); };                   // a great bell: loop, crown, waist, flared lip, clapper
  const DEF = [{ x0: 10, w: 108, len: 164, k: 'diaper', R: CP, b: 0.6 }, { x0: 138, w: 92, len: 150, k: 'bell', R: Gl, b: 0.4 }, { x0: 262, w: 108, len: 172, k: 'quarter', R: CP, b: 0.6 }, { x0: 392, w: 100, len: 158, k: 'stripe', R: Gl, b: 0.5 }];
  DEF.forEach(({ x0, w, len, k, R, b }, n) => { const y1 = 8 + len;
    for (let x = 0; x < w; x++) { const fp = (x + 5 + n * 7) % 18, f = fp < 5 ? -0.8 : fp > 12 ? 0.8 : 0;
      for (let y = 8; y < y1; y++) { let c = at(R, b + f);
        if (k === 'diaper') { const u = (x % 36) - 18, v = ((y - 8) % 36) - 18, d = Math.abs(u) + Math.abs(v); if (d === 17 || (d === 16 && (x + y) % 2 === 0)) c = at(Gd, 1.6 + f * 0.8); else if (d < 3 && (u || v)) c = at(Gd, 2 + f * 0.6); else if (d < 8 && d > 5) c = at(R, b + f - 0.6); }
        if (k === 'bell') { if (y > y1 - 46 && y < y1 - 42 + 0) c = at(Gd, 1.6 + f * 0.8); else if (y > y1 - 38 && y < y1 - 35) c = at(Gd, 1.6 + f * 0.8); else if (y > y1 - 30 && y < y1 - 27) c = at(Gd, 1.6 + f * 0.8); else if (x > 8 && x < w - 9 && (y - 8) % 14 === 0 && y < y1 - 56) c = at(Gd, 1.2 + f * 0.6); }
        if (k === 'quarter') { const left = x < w / 2, top = y < 8 + len / 2; const A = left === top; c = at(A ? CP : Gl, (A ? 0.6 : 0.5) + f); const dd = (x - w / 2) - (y - (8 + len / 2)) * (w / len); if (Math.abs(dd) < 4) c = at(Gd, 1.8 + f * 0.7 + (dd > 0 ? 0.5 : 0)); }
        if (k === 'stripe') { const s = Math.floor(x / 12) % 4; c = at(s === 0 ? Gd : s === 2 ? CP : Gl, s === 0 ? 1.2 + f * 0.8 : 0.6 + f); if (s === 1 || s === 3) c = at(Gl, 0.4 + f); }
        T.px(x0 + x, y, c); } }
    if (k === 'bell') bigBell(x0 + Math.floor(w / 2), 34, 44, Gd);
    if (k === 'diaper') for (let c = 0; c < 3; c++) for (let rr = 0; rr < 4; rr++) bell(T, x0 + 18 + c * 36, 10 + rr * 36 + 14, Gd, -0.6);
    if (k === 'stripe') for (let y = 22; y < y1 - 14; y += 34) for (const bx of [x0 + 6, x0 + 30, x0 + 54, x0 + 78]) if (bx > x0) bell(T, bx, y, Gd, -0.8);
    if (k === 'quarter') { T.ellipse(x0 + w / 2, 8 + len / 2, 11, 11, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Gd, 1.6 + (u > 0 ? 0.8 : 0)) : at(Gd, 2.4 + (u + v < -0.2 ? 0.8 : 0)))); bell(T, x0 + w / 2, 8 + len / 2 - 4, CP, 0.5); }
    for (let y = 8; y < y1; y++) { T.px(x0, y, at(Gd, 1.4)); T.px(x0 + 1, y, at(Gd, 2.4)); T.px(x0 + w - 1, y, at(Gd, 1.4)); T.px(x0 + w - 2, y, at(Gd, 2.4)); }
    for (let x = 0; x < w; x += 4) { T.rect(x0 + x, y1, 2, 7, at(Gd, 1.8 + (x % 8 ? 0.6 : 0))); T.rect(x0 + x, y1 + 7, 2, 1, at(Gd, 3)); }
    T.rect(x0 - 4, 3, w + 8, 5, at(Wd, 2.6)); T.rect(x0 - 4, 3, w + 8, 1, at(Wd, 4)); T.rect(x0 - 6, 2, 3, 7, at(Gd, 2.8)); T.rect(x0 + w + 3, 2, 3, 7, at(Gd, 2.8));
    for (const bx of [x0 - 3, x0 + w + 1]) { T.rect(bx, 8, 2, 6, at(Ir, 2.6)); T.rect(bx - 1, 12, 4, 2, at(Ir, 3)); }
    pool(T, x0 + w / 2, 80, 60, 70, 2, { dither: 0.25 }); });
  for (let y = 172; y < 192; y++) for (let x = 0; x < W; x++) if (!T.get(x, y) || T.get(x, y) === at(St, 1.8)) T.px(x, y, at(St, y < 174 ? 2.6 : 1.2));
  shade(T, 0, 0, W, 192, 0); sink(T, 150, 192, 2, false); return T; }

// 20. tall lancet windows with stained glass, the moon laying pale light on the wall beside them
export function lancets() { const T = new Tx(256); bricks8(T, 0, 0, W, 256, St, 2.2, { bw: 16, seed: 40 });
  const glass = [E.glass, E.glass, E.glassR, E.glass, E.glassG];
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64; for (let j = 0; j < 2; j++) post(T, cx - 40 + j * 74, 0, 256, 6, St, 3.4);
    arch(T, cx, 100, 26, 214, (x, y, dx, dy) => { const lx = Math.floor((x - cx + 80) / 8), ly = Math.floor((y + (x - cx + 80) % 8) / 8) ; const ln = (x - cx + 200) % 9 === 0 || (y + (x - cx)) % 12 === 0 || (y - (x - cx)) % 12 === 0; const g = glass[Math.floor(hash(lx >> 1, ly >> 1, 7 + k) * 5)]; return ln ? at(Dp, 0.6) : at(g, 0.6 + (y < 80 ? 0.8 : 0) + (dx > 0 ? 0.6 : 0) + (hash(lx, ly, 2) < 0.2 ? 0.8 : 0)); }, { rise: 70, t: 9, R: St, base: 3.4, n: 8 });
    for (let x = cx - 26; x <= cx + 26; x++) { T.px(x, 214, at(St, x > cx ? 4.4 : 3.4)); T.px(x, 215, at(St, 2.6)); T.px(x, 216, at(St, 1.4)); }
    for (let y = 70; y < 214; y++) { T.px(cx, y, at(St, 3)); T.px(cx + 1, y, at(St, 1.8)); } for (let x = cx - 26; x < cx + 26; x++) T.px(x, 150, at(St, 2.8));
    pool(T, cx + 40, 150, 28, 80, 3, { up: 1 }); pool(T, cx - 4, 190, 38, 30, 2); }
  for (let y = 226; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 229 ? 3 : 1 + ((x % 32) < 2 ? -0.6 : 0)));
  cornice(T, 0, St, 3.4); sink(T, 226, 256, 2, false); return T; }
