import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, Wx, Mi, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief } from './_parallax_kit.mjs';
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

// 16. a trophy wall: oak panelling with crossed arms, a great shield, pennons and a captured standard
export function trophyWall() { const T = new Tx(224); planks(T, 0, 0, W, 224, Wd, 1.6, { pw: 32, seed: 26 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64;
    post(T, x0, 0, 224, 10, Wd, 2.8); T.rect(x0 + 10, 14, 108, 3, at(Wd, 3.4)); T.rect(x0 + 10, 14, 108, 1, at(Wd, 4.4)); T.rect(x0 + 10, 160, 108, 4, at(Wd, 3.2)); T.rect(x0 + 10, 160, 108, 1, at(Wd, 4.4));
    for (let i = 0; i < 2; i++) { const px = x0 + 14 + i * 54; for (let y = 168; y < 216; y++) for (let x = px; x < px + 48; x++) { const e = x === px || y === 168, f = x === px + 47 || y === 215; T.px(x, y, at(Wd, e ? 3.6 : f ? 0.6 : 1.4 + (hash(x >> 2, y >> 3, 3 + k) < 0.1 ? -0.5 : 0))); } }
    if (k === 0) { rod(T, cx - 28, 140, cx + 26, 30, Ste, 1.6, 2); rod(T, cx + 28, 140, cx - 26, 30, Ste, 1.6, 2); hilt(T, cx - 28, 140); hilt(T, cx + 28, 140); shieldKite(T, cx, 56, 40, 60, at(CP, 1.8), at(CP, 2.8), { rim: Gd, bell: true, bellR: Gd }); }
    if (k === 1) { for (const a of [-1, 0, 1]) spear(T, cx + a * 22 - 1 + (a ? 0 : 0), 24 + Math.abs(a) * 8, 150, { hs: 9, b: 2.6, hb: 1.8 }); shieldRound(T, cx, 92, 28, at(Gd, 1.6), at(CP, 1.8), { split: 'q', rim: Ir, boss: Ste }); }
    if (k === 2) { halberd(T, cx - 24, 28, 150, { b: 2.6, hb: 1.8 }); halberd(T, cx + 22, 28, 150, { b: 2.6, hb: 1.8 }); T.rect(cx - 22, 80, 44, 24, at(Wd, 3)); T.rect(cx - 22, 80, 44, 1, at(Wd, 4.2)); T.rect(cx - 22, 103, 44, 1, at(Wd, 1.6)); helm(T, cx, 86, { R: Ste, b: 1.4, plume: CP }); pennant(T, cx - 22, 40, 20, 8, CP, 2.4, -1); pennant(T, cx + 22, 44, 20, 8, Gd, 1.8, 1); }
    if (k === 3) { post(T, cx - 1, 22, 150, 3, Wd, 2.6); T.rect(cx - 12, 22, 25, 2, at(Wd, 3)); const L = [26, 40, 30, 52, 22, 46, 34, 24]; for (let i = 0; i < 24; i++) { const len = L[(i >> 1) % 8] + (i % 2 ? 4 : 0); for (let j = 0; j < len; j++) T.px(cx - 12 + i, 24 + j, at(Rg, 1.2 + (i % 8 < 3 ? -0.6 : i % 8 > 5 ? 0.8 : 0) + (j > len - 3 ? 0.6 : 0))); } for (let i = 0; i < 20; i++) T.px(cx - 8 + (i % 4) * 5, 40 + (i >> 2) * 6, at(Gd, 1.6)); sword(T, cx + 24, 60, 70, { b: 2.2 }); helm(T, cx - 24, 116, { R: Pl, b: 1.8 }); }
    pool(T, cx, 90, 50, 90, 2); }
  shade(T, 0, 0, W, 224, 1); beam(T, 0, 0, W, 10, Wd, 2.2); sink(T, 150, 224, 2, false); return T; }

// 17. the smithy's tool wall: hammers, tongs, files and saws on pegged rails, anvils and a grindstone on the floor
export function smithyPegboard() { const T = new Tx(192); bricks(T, 0, 0, W, 192, Hl, 1, { bw: 16, bh: 8, seed: 28 }); shade(T, 0, 0, W, 192, 0);
  for (const y of [34, 80, 126]) { beam(T, 0, y, W, 6, Wd, 2.8); for (let x = 4; x < W; x += 16) T.rect(x, y + 6, 2, 2, at(Ir, 3)); }
  const tool = (x, y, k) => { if (k === 0) { T.rect(x, y + 6, 2, 22, at(Wd, 2.6)); T.rect(x - 3, y + 6, 8, 5, at(Ir, 3)); T.rect(x - 3, y + 6, 8, 1, at(Ir, 4.4)); T.rect(x + 4, y + 7, 2, 3, at(Ir, 2)); }
    if (k === 1) { rod(T, x, y + 6, x - 5, y + 36, Ir, 2.6, 2); rod(T, x + 2, y + 6, x + 6, y + 36, Ir, 2.2, 2); T.rect(x - 1, y + 6, 5, 2, at(Ir, 4)); T.rect(x - 6, y + 34, 4, 3, at(Ir, 3)); T.rect(x + 5, y + 34, 4, 3, at(Ir, 3)); }
    if (k === 2) { T.rect(x, y + 6, 3, 26, at(Ir, 3)); T.rect(x, y + 6, 1, 26, at(Ir, 4)); for (let j = 0; j < 20; j += 2) T.px(x + 2, y + 8 + j, at(Ir, 1.6)); T.rect(x, y + 30, 3, 8, at(Wd, 2.4)); }
    if (k === 3) { T.rect(x, y + 6, 14, 3, at(Ir, 3.4)); for (let i = 0; i < 14; i += 2) T.px(x + i, y + 9, at(Ir, 4)); T.rect(x + 12, y + 9, 2, 8, at(Wd, 2.4)); T.rect(x, y + 6, 2, 4, at(Wd, 2.4)); T.rect(x - 1, y + 6, 1, 14, at(Wd, 2)); }
    if (k === 4) { T.rect(x - 2, y + 6, 6, 4, at(Lt, 2.4)); T.rect(x - 2, y + 10, 6, 20, at(Lt, 2.2)); T.rect(x + 2, y + 10, 2, 20, at(Lt, 3.2)); T.rect(x - 3, y + 14, 8, 2, at(Ir, 2.6)); T.rect(x - 3, y + 24, 8, 2, at(Ir, 2.6)); } };
  for (let r = 0; r < 3; r++) for (let i = 0; i < 32; i++) { if (hash(i, r, 33) < 0.22) continue; tool(i * 16 + 8, [34, 80, 126][r] + 6, Math.floor(hash(i, r, 31) * 5)); }
  for (let y = 170; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 172 ? 2.6 : 1));
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; if (k % 4 === 3) { T.ellipse(cx, 160, 13, 13, (x, y, u, v) => at(St, 2.6 + (u + v < -0.3 ? 1.6 : v > 0.5 ? -1 : 0) - (Math.hypot(u, v) < 0.25 ? 3 : 0))); T.rect(cx - 15, 174, 30, 2, at(Wd, 2)); T.rect(cx - 12, 148, 24, 2, at(Wd, 1.4)); rod(T, cx - 13, 150, cx - 15, 172, Wd, 2.2, 2); rod(T, cx + 13, 150, cx + 14, 172, Wd, 2.6, 2); continue; }
    T.rect(cx - 8, 154, 17, 20, at(Wd, 1.6)); T.rect(cx - 8, 154, 17, 20, at(Wd, 1.6)); for (let j = 154; j < 174; j += 5) T.rect(cx - 8, j, 17, 1, at(Wd, 0.8)); T.rect(cx + 5, 154, 4, 20, at(Wd, 2.4));
    T.poly([[cx - 22, 144], [cx + 20, 144], [cx + 12, 150], [cx + 8, 154], [cx - 8, 154], [cx - 12, 150]], (x, y) => at(Ir, 2.4 + (y < 146 ? 2 : 0) + (x > cx ? 0.6 : 0))); T.poly([[cx - 22, 144], [cx - 32, 146], [cx - 22, 148]], at(Ir, 3)); }
  for (const x of [32, 160, 288, 416]) pool(T, x, 100, 70, 90, 3); sink(T, 160, 192, 2, false); return T; }

// 18. the bowyer's wall: longbows, quivers, crossbows and arrow sheaves on slatted boards
export function bowRacks() { const T = new Tx(160); planks(T, 0, 0, W, 160, Wd, 1.8, { pw: 8, seed: 36 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128; post(T, x0, 0, 160, 8, Wd, 2.8); beam(T, x0, 24, x0 + 128, 5, Wd, 3.2); beam(T, x0, 120, x0 + 128, 5, Wd, 3.2);
    if (k === 0) for (let i = 0; i < 6; i++) bow(T, x0 + 22 + i * 17, 30 + (i % 2) * 4, 88 - (i % 2) * 4, { bend: 3 + (i % 3), b: 3.2 });
    if (k === 1) for (let i = 0; i < 4; i++) { const cx = x0 + 22 + i * 28; T.poly([[cx - 5, 40], [cx + 5, 40], [cx + 4, 112], [cx - 4, 112]], (x, y) => at(Lt, 2.4 + (x > cx + 1 ? 1 : x < cx - 2 ? -0.8 : 0) + (y % 12 < 1 ? 0.8 : 0))); strap(T, cx - 5, 54, cx + 6, 56, Gd, 1.4); strap(T, cx - 5, 94, cx + 6, 96, Ir, 2.6); for (let a = 0; a < 5; a++) { rod(T, cx - 3 + a * 2, 40, cx - 3 + a * 2 + (a - 2), 28 - (a % 2) * 3, Wd, 2, 1); T.rect(cx - 4 + a * 2 + (a - 2), 28 - (a % 2) * 3, 2, 4, at(a % 2 ? CP : Bn, 2.4)); } }
    if (k === 2) for (let i = 0; i < 3; i++) { const y = 34 + i * 28, cx = x0 + 64; T.rect(cx - 30, y + 4, 52, 4, at(Wd, 2.8)); T.rect(cx - 30, y + 4, 52, 1, at(Wd, 4)); rod(T, cx + 22, y - 4, cx + 26, y + 14, Ir, 2.6, 2); rod(T, cx - 10, y + 2, cx - 10, y + 10, Ir, 3, 2); for (let j = 0; j < 16; j++) T.px(cx + 24, y - 4 + j, at(Rg, 2.2)); T.rect(cx - 36, y + 5, 7, 2, at(Ir, 3)); T.rect(cx - 2, y + 2, 14, 1, at(Ste, 1.6)); }
    if (k === 3) for (let i = 0; i < 4; i++) { const cx = x0 + 26 + i * 26; for (let a = 0; a < 10; a++) { T.px(cx - 4 + a, 36, at(Rg, 3)); T.rect(cx - 4 + a, 38, 1, 78, at(Wd, 2.6 - (a % 2) * 1.2)); } for (let a = 0; a < 5; a++) { T.rect(cx - 4 + a * 2, 36, 2, 6, at(a % 2 ? Bn : CP, 2.4)); } strap(T, cx - 5, 96, cx + 6, 99, Lt, 2.8); T.rect(cx - 5, 120, 11, 1, at(Ir, 2)); }
    pool(T, x0 + 64, 80, 54, 60, 2); }
  for (let k = 0; k < 4; k++) { lamp(T, k * 128 + 64, 4, { len: 2 }); } shade(T, 0, 0, W, 160, 0); sink(T, 0, 24, 2); sink(T, 130, 160, 2, false); return T; }

// 19. hung tapestries: heraldic diaper of gold lozenges and bells on oxblood and night blue, tasselled
export function tapestries() { const T = new Tx(192); bricks(T, 0, 0, W, 192, St, 1.8, { bw: 32, bh: 16, seed: 38 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 10, w = 108, red = k % 2 === 0, R = red ? CP : Gl, b = red ? 1.8 : 1.6;
    for (let x = 0; x < w; x++) { const fp = (x + 5) % 18, f = fp < 5 ? -0.8 : fp > 12 ? 0.8 : 0; for (let y = 8; y < 172; y++) { const u = (x % 36) - 18, v = ((y - 8) % 36) - 18, d = Math.abs(u) + Math.abs(v); let t = b + f;
        if (d === 17 || d === 16 && (x + y) % 2 === 0) t = 99; else if (d < 3 && (u || v)) t = 98; else if (d < 8 && d > 5) t = b + f - 0.6;
        T.px(x0 + x, y, t === 99 ? at(Gd, 1.6 + f * 0.8) : t === 98 ? at(Gd, 2 + f * 0.6) : at(R, t)); } }
    for (let y = 8; y < 172; y++) { T.px(x0, y, at(Gd, 1.4)); T.px(x0 + 1, y, at(Gd, 2.4)); T.px(x0 + w - 1, y, at(Gd, 1.4)); T.px(x0 + w - 2, y, at(Gd, 2.4)); }
    for (let x = 0; x < w; x += 4) { T.rect(x0 + x, 172, 2, 7, at(Gd, 1.8 + (x % 8 ? 0.6 : 0))); T.rect(x0 + x, 179, 2, 1, at(Gd, 3)); }
    for (let c = 0; c < 3; c++) for (let rr = 0; rr < 4; rr++) bell(T, x0 + 18 + c * 36, 10 + rr * 36 + 14, Gd, -0.6);
    T.rect(x0 - 4, 3, w + 8, 5, at(Wd, 2.6)); T.rect(x0 - 4, 3, w + 8, 1, at(Wd, 4)); T.rect(x0 - 6, 2, 3, 7, at(Gd, 2.8)); T.rect(x0 + w + 3, 2, 3, 7, at(Gd, 2.8)); pool(T, x0 + w / 2, 80, 60, 70, 2); }
  for (let y = 172; y < 192; y++) for (let x = 0; x < W; x++) if (!T.get(x, y) || T.get(x, y) === at(St, 1.8)) T.px(x, y, at(St, y < 174 ? 2.6 : 1.2));
  shade(T, 0, 0, W, 192, 0); sink(T, 150, 192, 2, false); return T; }

// 20. tall lancet windows with stained glass, the moon laying pale light on the wall beside them
export function lancets() { const T = new Tx(256); bricks(T, 0, 0, W, 256, St, 2.2, { bw: 32, bh: 16, seed: 40 });
  const glass = [E.glass, E.glass, E.glassR, E.glass, E.glassG];
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64; for (let j = 0; j < 2; j++) post(T, cx - 40 + j * 74, 0, 256, 6, St, 3.4);
    arch(T, cx, 100, 26, 214, (x, y, dx, dy) => { const lx = Math.floor((x - cx + 80) / 8), ly = Math.floor((y + (x - cx + 80) % 8) / 8) ; const ln = (x - cx + 200) % 9 === 0 || (y + (x - cx)) % 12 === 0 || (y - (x - cx)) % 12 === 0; const g = glass[Math.floor(hash(lx >> 1, ly >> 1, 7 + k) * 5)]; return ln ? at(Dp, 0.6) : at(g, 1.6 + (y < 80 ? 0.8 : 0) + (dx > 0 ? 0.6 : 0) + (hash(lx, ly, 2) < 0.2 ? 0.8 : 0)); }, { rise: 70, t: 9, R: St, base: 3.4, n: 8 });
    for (let x = cx - 26; x <= cx + 26; x++) { T.px(x, 214, at(St, x > cx ? 4.4 : 3.4)); T.px(x, 215, at(St, 2.6)); T.px(x, 216, at(St, 1.4)); }
    for (let y = 70; y < 214; y++) { T.px(cx, y, at(St, 3)); T.px(cx + 1, y, at(St, 1.8)); } for (let x = cx - 26; x < cx + 26; x++) T.px(x, 150, at(St, 2.8));
    pool(T, cx + 40, 150, 28, 80, 3, { up: 1 }); pool(T, cx - 4, 190, 38, 30, 2); }
  for (let y = 226; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 229 ? 3 : 1 + ((x % 32) < 2 ? -0.6 : 0)));
  cornice(T, 0, St, 3.4); sink(T, 226, 256, 2, false); return T; }
