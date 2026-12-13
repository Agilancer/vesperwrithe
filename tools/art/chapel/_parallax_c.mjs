// Chapel parallax, part C: doom, bell loft, crypt, organ loft, sacristy, ravens.
import { Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, Sk, Mo, lit, pool, shade, ashlar, ring, plinth, shaft, lancet, roundArch, paste, bellBig, chainV, skyBands, moon,
  Glass, lancetGlass, glassPaint, GPAL, leafCap, pier, corbel, pinnacle, oak, raven, fleur, glassLight, fillP, rectP, ogee, spr, ivy } from './_parallax_kit.mjs';
import { stringCourse, glazed } from './_parallax_a.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV, Pl = E.pool, Hl = E.hall, Gl = E.glass;
const bar = (T, x0, y0, x1, y1, w, fn) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fn); };

// ---------------------------------------------------------------- 11 doom wall
// a small painted soul: cream, arms up or down, h tall
function soul(T, x, yb, h, o = {}) { const c = o.c || Wx, hr = Math.max(2, Math.round(h * 0.14)), hy = yb - h + hr;
  T.ellipse(x, hy, hr, hr, (X, Y, u, v) => at(c, 1.6 + (u > 0.3 ? 0.6 : 0)));
  const sy = hy + hr, hip = yb - Math.round(h * 0.4); for (let y = sy; y < hip; y++) T.rect(x - 1, y, 3, 1, at(c, 1.4 + (y === sy ? 0.4 : 0)));
  const up = o.arms === 'down' ? -1 : 1; for (const s of [-1, 1]) { for (let i = 1; i < Math.round(h * 0.34); i++) T.px(x + s * (1 + i * 0.6), sy + 2 - up * Math.round(i * 0.7) * (o.arms === 'down' ? -1 : 1), at(c, 1.2)); }
  for (const s of [-1, 1]) for (let y = hip; y < yb; y++) T.px(x + s * (1 + Math.round((y - hip) * 0.35)), y, at(c, y > yb - 2 ? 0.6 : 1.2)); }
export function doomWall() { const H = 240, T = new Tx(H), FL = 216, stone = new Tx(H); ashlar(stone, 0, 0, W, FL, Hl, 2.6, { seed: 111, ws: [16, 24, 32] });
  const flake = (x, y) => { const a = x * Math.PI * 2 / W; return Math.sin(a * 4 + y * 0.05 + 2) + Math.sin(a * 7 - y * 0.06 + 1) + 0.5 * Math.sin(a * 11 + y * 0.1) > 1.95; };
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Hl, 4.3 + (hash(x >> 4, y >> 4, 6) > 0.8 ? 0.4 : hash(x >> 4, y >> 4, 7) < 0.15 ? -0.4 : 0) + (y < 90 ? 0.3 : 0)));
  const red = (t) => at(CP, t), ocher = (t) => at(Gd, t), blu = (t) => at(Pl, t);
  // borders: a red-and-ochre scroll above, graves and grass below
  for (let x = 0; x < W; x++) { for (let j = 0; j < 12; j++) T.px(x, j, j === 0 || j === 11 ? red(1.4) : j === 1 || j === 10 ? ocher(2) : at(Hl, 4.2 + (((x + (j > 5 ? 8 : 0)) % 16) < 8 ? 0.8 : 0))); const sw = Math.round(Math.sin(x / 16 * Math.PI * 2) * 2); T.px(x, 6 + sw, red(1.6)); T.px(x, 7 + sw, red(1.2)); }
  // CHRIST in a mandorla on a rainbow, Mary and John kneeling, angels with trumpets
  const mx = 262, my0 = 22, my1 = 128, mw = 38; const alm = (x, y) => { const t = (y - my0) / (my1 - my0), hw = Math.sin(t * Math.PI) * mw * (1 - 0.1 * Math.abs(t - 0.5)); return Math.abs(x + 0.5 - mx) < hw; };
  fillP(T, alm, mx - mw - 1, my0, mx + mw + 2, my1, (x, y) => { const edge = !alm(x - 3, y) || !alm(x + 3, y) || !alm(x, y - 3) || !alm(x, y + 3); return edge ? ocher(2.4) : blu(4.4 + (x > mx + 6 ? 0.6 : -0.2)); });
  T.ellipse(mx, 48, 9, 9, (x, y, u, v) => at(Gd, 2.6 + (u * 0.5 - v * 0.7 > 0.2 ? 0.8 : 0))); T.ellipse(mx, 48, 6.4, 6.4, (x, y) => at(Hl, 6)); T.ellipse(mx, 49, 4.4, 5.2, (x, y, u) => at(Wx, 1.6 + (u > 0.2 ? 0.6 : 0)));
  for (let j = -9; j <= 9; j++) { T.px(mx + j, 48, at(CP, 1.6)); T.px(mx, 48 + j, at(CP, 1.6)); }
  for (const dx of [-1, 1]) T.px(mx + dx * 2, 49, at(Ir, 1.4)); T.px(mx, 52, at(CP, 2.4)); T.rect(mx - 1, 54, 3, 3, at(Wx, 1.2));
  T.poly([[mx - 6, 57], [mx + 6, 57], [mx + 14, 70], [mx + 16, 100], [mx - 16, 100], [mx - 14, 70]], (x, y) => at(CP, 2.4 + (((x - mx + 20) % 7) < 2 ? -0.8 : 0.3)));
  for (const s of [-1, 1]) { bar(T, mx + s * 8, 62, mx + s * 30, 44, 4, (x, y) => at(CP, 2.2)); T.ellipse(mx + s * 31, 42, 2.4, 2.4, (x, y) => at(Wx, 1.4)); T.px(mx + s * 31, 43, at(CP, 3.4)); }
  T.poly([[mx - 18, 100], [mx + 18, 100], [mx + 22, 118], [mx - 22, 118]], (x, y) => at(Pl, 3 + (x > mx ? 0.4 : 0)));
  for (let i = 0; i < 3; i++) for (let x = mx - 52 + i * 3; x < mx + 52 - i * 3; x++) { const y = 132 + i * 3 + Math.round(Math.abs(x - mx) * 0.12), c = [CP, Gd, Gl][i]; T.px(x, y, at(c, 2 + (i === 1 ? 0.4 : 0))); T.px(x, y + 1, at(c, 1.6)); }
  const kneel = (x, face, R, b) => { for (let y = 60; y < 128; y++) { const t = (y - 60) / 68; for (let i = -Math.round(5 + t * 8); i <= Math.round(5 + t * 8); i++) if (!(i * face > 5 && y > 100)) T.px(x + i, y, at(R, b + (i * face > 1 ? 0.7 : i * face < -4 ? -0.8 : 0) - (((i + 20) % 6) < 1 ? 0.8 : 0))); }
    T.ellipse(x + face * 4, 52, 5, 5, (X, Y, u) => at(Gd, 2.2 + (u > 0.2 ? 0.8 : 0))); T.ellipse(x + face * 4, 53, 3.4, 4, (X, Y, u) => at(Wx, 1.6 + (u > 0.2 ? 0.6 : 0))); T.px(x + face * 6, 53, at(CP, 3)); T.rect(x + face * 7 - 1, 76, 4, 3, at(Wx, 1.8)); for (let q = 0; q < 8; q++) T.px(x + face * (7 + q) + 0, 76 - q, at(R, b + 1)); };
  kneel(mx - 78, 1, CP, 2.2); kneel(mx + 78, -1, Gl, 2.4);
  for (const s of [-1, 1]) { const ax = mx + s * 112, ay = 46; T.ellipse(ax, ay, 4, 4, (x, y, u) => at(Wx, 1.6 + (u > 0.2 ? 0.6 : 0))); T.poly([[ax - 4, ay + 4], [ax + 4, ay + 4], [ax + 6, ay + 30], [ax - 6, ay + 30]], (x, y) => at(Gl, 2.6 + (x > ax ? 0.6 : -0.4))); for (const w of [-1, 1]) T.poly([[ax + w * 4, ay + 6], [ax + w * 18, ay - 2], [ax + w * 16, ay + 22], [ax + w * 4, ay + 20]], (x, y) => at(w > 0 ? Wx : Pl, w > 0 ? 1 : 3.4)); bar(T, ax + s * 4, ay + 10, ax + s * 38, ay - 2, 2, (x, y) => at(Gd, 3)); T.ellipse(ax + s * 39, ay - 3, 4, 4, (x, y) => at(Gd, 2.4)); }
  // ST MICHAEL with the scales: wings, a staff, two pans and the souls in them
  const my = 196, bx = mx; T.poly([[bx - 7, my - 40], [bx + 7, my - 40], [bx + 9, my], [bx - 9, my]], (x, y) => at(Wx, 1.8 + (x > bx ? 0.6 : -0.4))); T.ellipse(bx, my - 46, 5, 5, (x, y, u) => at(Wx, 1.6 + (u > 0.3 ? 0.6 : 0)));
  for (const s of [-1, 1]) T.poly([[bx + s * 7, my - 36], [bx + s * 26, my - 54], [bx + s * 24, my - 14], [bx + s * 8, my - 18]], (x, y) => at(s > 0 ? Gd : Pl, s > 0 ? 2 : 4));
  T.rect(bx - 30, my - 58, 61, 2, at(Ir, 3)); T.rect(bx - 1, my - 60, 3, 26, at(Ir, 3)); for (const s of [-1, 1]) { const px = bx + s * 28; T.rect(px, my - 56, 1, 14 + (s > 0 ? 5 : 0), at(Ir, 3)); T.poly([[px - 10, my - 42 + (s > 0 ? 5 : 0)], [px + 11, my - 42 + (s > 0 ? 5 : 0)], [px + 7, my - 36 + (s > 0 ? 5 : 0)], [px - 6, my - 36 + (s > 0 ? 5 : 0)]], (x, y) => at(Gd, 2.2)); soul(T, px + (s > 0 ? 0 : 1), my - 42 + (s > 0 ? 5 : 0), s > 0 ? 18 : 22, { c: Wx }); }
  // HEAVEN on the left: a gate in a wall with towers, St Peter with a key, the saved in a file
  const gx = 78; T.rect(gx - 38, 70, 76, 118, at(Hl, 6.2)); for (let y = 70; y < 188; y++) for (let x = gx - 38; x < gx + 38; x++) { if ((x - gx + 38 + (((y - 70) >> 3) & 1) * 8) % 16 === 0 || (y - 70) % 8 === 7) T.px(x, y, at(Hl, 4.6)); }
  for (const s of [-1, 1]) { T.rect(gx + s * 30 - 5, 40, 11, 40, at(Hl, 6.8)); T.poly([[gx + s * 30 - 7, 40], [gx + s * 30, 28], [gx + s * 30 + 8, 40]], (x, y) => at(CP, 2 + (x > gx + s * 30 ? 0.6 : 0))); }
  const gate = roundArch(gx, 120, 14); fillP(T, (x, y) => gate(x, y) && y < 188, gx - 15, 104, gx + 16, 188, (x, y) => at(Gd, 2 + (x > gx ? 0.6 : 0))); for (let y = 108; y < 188; y += 4) T.rect(gx - 14, y, 29, 1, at(Gd, 1)); T.rect(gx - 1, 105, 3, 82, at(Gd, 1.4));
  soul(T, gx - 46, 188, 34); soul(T, gx - 62, 188, 30); soul(T, gx + 42, 188, 32, {}); T.rect(gx + 38, 168, 5, 1, at(Gd, 3)); T.rect(gx + 40, 164, 1, 5, at(Gd, 3));
  // HELL on the right: a great beast's head open in profile, teeth, fire, devils driving the damned
  const hx = 400, hy = 120; T.poly([[hx + 88, hy - 56], [hx + 10, hy - 46], [hx - 30, hy - 10], [hx - 44, hy + 8], [hx - 8, hy - 2], [hx + 88, hy + 4]], (x, y) => at(Vd, 1.4 + (y < hy - 30 ? 0.8 : 0.2) + (((x + y) % 11) < 2 ? -0.4 : 0)));
  T.poly([[hx - 44, hy + 22], [hx + 88, hy + 14], [hx + 88, hy + 62], [hx + 20, hy + 70], [hx - 30, hy + 44]], (x, y) => at(Vd, 1.0 + (((x - y) % 11) < 2 ? -0.4 : 0.2)));
  T.poly([[hx - 20, hy + 2], [hx + 88, hy + 4], [hx + 88, hy + 14], [hx - 36, hy + 22], [hx - 40, hy + 10]], (x, y) => at(CP, 1.2 + (((x * 3 + y) % 7) < 2 ? 0.8 : 0)));
  for (let q = 0; q < 8; q++) { const tx = hx - 10 + q * 12; T.poly([[tx, hy + 3], [tx + 6, hy + 3], [tx + 3, hy + 12 - (q % 2) * 2]], (x, y) => at(Wx, 1.8 + (x > tx + 3 ? 0.4 : 0))); const ux = hx - 14 + q * 12; T.poly([[ux, hy + 20], [ux + 6, hy + 19], [ux + 3, hy + 12 + (q % 2) * 2]], (x, y) => at(Wx, 1.4)); }
  T.ellipse(hx + 14, hy - 30, 6, 4, (x, y, u) => at(Gd, 2.4 + (u > 0.2 ? 1 : 0))); T.ellipse(hx + 14, hy - 30, 2, 2.4, (x, y) => at(Ir, 0.6));
  soul(T, hx + 20, hy + 20, 26, { c: Pl }); soul(T, hx + 44, hy + 22, 24, { c: Wx, arms: 'down' });
  for (let k = 0; k < 6; k++) { const fx = hx - 30 + k * 22; for (let j = 0; j < 22; j++) { const w2 = Math.round((22 - j) * 0.22 + Math.sin(k + j * 0.4) * 1.2); for (let i = -w2; i <= w2; i++) T.px(fx + i, 188 - j, at(CP, 1.4 + (j < 7 ? 1 : 0) + (Math.abs(i) < 2 ? 0.8 : 0))); } }
  // a devil with a fork, plum-black and horned
  const dx = hx - 40, dy = 190; T.poly([[dx - 7, dy - 36], [dx + 7, dy - 36], [dx + 9, dy], [dx - 9, dy]], (x, y) => at(GV, 1.4 + (x > dx ? 0.6 : -0.2))); T.ellipse(dx, dy - 42, 5, 5, (x, y, u) => at(GV, 1.8 + (u > 0.3 ? 0.8 : 0))); T.px(dx - 5, dy - 49, at(Wx, 1.4)); T.px(dx + 5, dy - 49, at(Wx, 1.4)); T.px(dx - 5, dy - 48, at(Wx, 1)); T.px(dx + 5, dy - 48, at(Wx, 1)); bar(T, dx + 10, dy - 60, dx + 14, dy, 2, (x, y) => at(Ir, 4)); for (const o of [-3, 0, 3]) T.rect(dx + 12 + o, dy - 66, 1, 7, at(Ir, 4.6));
  // the dead rising from tombs along the foot
  for (let k = 0; k < 9; k++) { const x = 150 + k * 18 + (k % 2) * 3; T.rect(x - 8, 204, 17, 6, at(St, 4)); T.rect(x - 8, 204, 17, 1, at(St, 5.4)); soul(T, x + 2, 204, 18 + (k % 3) * 3, { c: Wx }); }
  // the paint has flaked: lime patches to bare stone, ragged rims
  for (let y = 12; y < FL; y++) for (let x = 0; x < W; x++) if (flake(x, y)) { const edge = !flake(x - 1, y) || !flake(x, y + 1); T.px(x, y, edge ? at(Hl, 4) : stone.get(x, y)); }
  plinth(T, FL, H, St, 4.4, { slab: 32 }); T.map(0, FL + 3, W, H, (c, x, y) => (hash(x >> 3, y >> 3, 9) > 0.92 ? lit(c, -1) : c)); return T; }

// ---------------------------------------------------------------- 12 bell loft
export function wheelBell(T, cx, hubY, h, sd, o = {}) { const R = Math.round(h * 0.52);
  // frame: two uprights, a top rail, diagonal braces, sole plates
  const fx = Math.round(h * 0.78), FL = o.FL, topY = hubY - Math.round(R * 1.0) - 6;
  for (const s of [-1, 1]) { for (let y = topY; y < FL; y++) for (let i = 0; i < 10; i++) T.px(cx + s * fx + i - 5, y, at(Wd, 3 + (i < 2 ? -1.2 : i > 6 ? 1 : 0) + (y % 24 === 0 ? -0.6 : 0))); for (let q = 0; q < 2; q++) { const by = hubY - 4 + q * 40; T.rect(cx + s * fx - 6, by, 12, 3, at(Ir, 3)); T.px(cx + s * fx - 4, by + 1, at(Ir, 5)); T.px(cx + s * fx + 4, by + 1, at(Ir, 5)); } T.rect(cx + s * fx - 7, hubY - 7, 14, 14, at(Ir, 2.6)); T.rect(cx + s * fx - 7, hubY - 7, 14, 1, at(Ir, 4.6)); T.rect(cx + s * fx - 3, hubY - 3, 6, 6, at(Ir, 1)); }
  for (let y = topY; y < topY + 10; y++) for (let x = cx - fx - 8; x < cx + fx + 9; x++) T.px(x, y, at(Wd, 3.2 + (y === topY ? 1.4 : y > topY + 7 ? -1.4 : 0) + (x % 16 === 0 ? -0.5 : 0)));
  bar(T, cx - fx, FL, cx - 6, topY + 10, 6, (x, y) => at(Wd, 2.4 + (x > cx - fx + 3 ? 0.6 : -0.4))); bar(T, cx + fx, FL, cx + 6, topY + 10, 6, (x, y) => at(Wd, 2.4 + (x > cx + 4 ? 0.8 : 0)));
  for (let y = FL - 8; y < FL; y++) for (let x = cx - fx - 12; x < cx + fx + 13; x++) T.px(x, y, at(Wd, 3.4 + (y === FL - 8 ? 1.2 : y === FL - 1 ? -1.4 : 0)));
  // the bell, mouth down, hung from the headstock; the wheel in front of it with spokes, a rope in the rim
  bellBig(T, cx, hubY, h, Bz, 3.4, { verd: sd % 2 === 0 });
  T.rect(cx - fx + 3, hubY - 2, 2 * fx - 5, 5, at(Wd, 2.6)); T.rect(cx - fx + 3, hubY - 2, 2 * fx - 5, 1, at(Wd, 4));
  for (let a = 0; a < 360; a += 1) { const t = a * Math.PI / 180; for (let r2 = R - 3; r2 <= R; r2++) { const px = Math.round(cx + Math.cos(t) * r2), py = Math.round(hubY + Math.sin(t) * r2); T.px(px, py, at(Wd, 3.2 + (r2 === R ? -1.4 : r2 === R - 3 ? 0.6 : 0) + (Math.cos(t) * 0.5 - Math.sin(t) * 0.7 > 0.3 ? 0.8 : 0))); } }
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; bar(T, cx, hubY, cx + Math.cos(a) * (R - 2), hubY + Math.sin(a) * (R - 2), 3, (x, y) => at(Wd, 3.0 + (x > cx ? 0.6 : -0.3))); }
  T.ellipse(cx, hubY, 5, 5, (x, y, u, v) => at(Ir, 3 + (u * 0.5 - v * 0.7 > 0.2 ? 1.4 : -0.4))); T.px(cx, hubY, at(Ir, 1));
  // the rope in the groove, falling from the rim to a hole in the floor; a woollen sally
  const rx = cx + R - 1; for (let y = hubY; y < FL - 8; y++) { T.px(rx, y, at(Wx, 1.4 + (y % 4 < 2 ? 0.5 : 0))); T.px(rx + 1, y, at(Wx, 0.4)); } const sy = hubY + Math.round(R * 1.7); for (let y = sy; y < sy + 18; y++) { T.rect(rx - 1, y, 4, 1, at(y % 4 < 2 ? CP : Wx, y % 4 < 2 ? 2.2 : 1.4)); } }
export function bellLoft() { const H = 240, T = new Tx(H), FL = 214; ashlar(T, 0, 0, W, FL, St, 2.6, { seed: 121, ws: [16, 24] });
  // louvred lancets in the wall behind, the night through the slats, three of them
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, L = lancet(cx, 96, 24); const S = new Tx(H); skyBands(S, 20, 170, 1, 6); moon(S, cx + 40, 60, 0, 0);
    fillP(T, (x, y) => L(x, y) && y < 170, cx - 24, 40, cx + 25, 170, (x, y) => { const s = (y - 40) % 10; if (s < 4) return at(Wd, 1.8 + (s === 0 ? 1.2 : 0) + (x > cx ? 0.4 : 0)); return S.get(x, y); });
    ring(T, 'lancet', cx, 96, 24, 7, 170, Mb, 3.9, { seed: k, n: 7 }); for (let x = cx - 31; x <= cx + 31; x++) { T.px(x, 170, at(Mb, 5)); T.px(x, 171, at(Mb, 4)); T.px(x, 172, at(Mb, 2)); } }
  // the frames
  wheelBell(T, 70, 100, 64, 0, { FL }); wheelBell(T, 256, 108, 48, 1, { FL }); wheelBell(T, 430, 112, 38, 2, { FL });
  // the roof boards and a trap with a ladder
  for (let y = 0; y < 18; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, 1.4 + (y === 17 ? -1 : y === 16 ? 0.6 : 0) + (x % 16 === 0 ? -0.6 : 0)));
  const lx = 160; T.rect(lx - 12, 12, 26, 6, at(E.deep, 0.4)); for (const s of [-1, 1]) for (let y = 14; y < FL - 8; y++) { T.px(lx + s * 8, y, at(Wd, 3.4)); T.px(lx + s * 8 + 1, y, at(Wd, 2)); } for (let y = 22; y < FL - 10; y += 9) T.rect(lx - 8, y, 18, 2, at(Wd, 4));
  for (let y = FL - 8; y < FL; y++) for (let x = 0; x < W; x++) if (!(y === FL - 8)) {} ; plinth(T, FL, H, Wd, 3.0); for (let y = FL + 4; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, 2 + (((x + 8) % 32) < 1 ? -1 : 0) + (y === FL + 4 ? 0.6 : 0) + (y % 8 === 0 ? -0.5 : 0)));
  // trap holes where the ropes go down
  for (const rx of [70 + 33, 256 + 25, 430 + 20]) { T.rect(rx - 5, FL - 2, 12, 5, at(E.deep, 0.2)); T.rect(rx - 1, FL - 14, 4, 14, at(Wx, 1.2)); } raven(T, 70 - 50, 62 - 0, 2, 1); return T; }

// ---------------------------------------------------------------- 13 crypt
export function cryptArches() { const H = 192, T = new Tx(H), FL = 168; ashlar(T, 0, 0, W, FL, E.deep, 3.4, { seed: 131, ws: [16, 24, 32], bh: 8 });
  for (let k = 0; k < 4; k++) { const px = k * 128, cx = px + 64, hw = 46, ys = 100, P = roundArch(cx, ys, hw);
    const I = new Tx(H); ashlar(I, cx - 50, 40, cx + 50, FL, E.deep, 1.2, { seed: k, ws: [16, 24] }); paste(T, I, P, cx - hw - 1, 40, cx + hw + 1, FL);
    if (k === 0) { for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) { const lx = cx - 38 + q * 20, ly = 108 + r * 14; T.rect(lx, ly, 18, 11, at(E.deep, 0.2)); T.rect(lx, ly + 10, 18, 1, at(St, 3.4)); if ((q + r) % 3 === 0) T.rect(lx + 2, ly + 2, 14, 8, at(St, 3.2 + (q % 2) * 0.4)); if ((q * 2 + r) % 5 === 1) { T.ellipse(lx + 9, ly + 6, 3, 3, (x, y, u) => at(E.bone || Wx, 1.4)); } } }
    if (k === 1) { for (let y = 104; y < FL; y += 4) T.rect(cx - 36, y, 73, 1, at(Ir, 2)); for (let x = cx - 36; x <= cx + 36; x += 8) T.rect(x, 90, 2, FL - 90, at(Ir, 3 + (x > cx ? 0.8 : 0))); T.rect(cx - 36, 130, 73, 3, at(Ir, 3.6)); T.rect(cx - 5, 134, 11, 10, at(Ir, 1.6)); T.rect(cx - 5, 134, 11, 1, at(Ir, 3)); T.rect(cx - 1, 137, 3, 4, at(Bz, 3)); }
    if (k === 2) { for (let q = 0; q < 6; q++) { const sx = cx + 24 - q * 10, sy = FL - 8 - q * 8; T.rect(sx - 10, sy, 28, 8, at(St, 3.2 + q * 0.25)); T.rect(sx - 10, sy, 28, 1, at(St, 5)); } }
    if (k === 3) { for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const lx = cx - 33 + q * 24, ly = 112 + r * 16; T.rect(lx, ly, 22, 13, at(E.deep, 0.1)); T.rect(lx, ly + 12, 22, 1, at(St, 3)); if (!((q + r) & 1)) { for (let b2 = 0; b2 < 5; b2++) T.rect(lx + 2 + b2 * 4, ly + 6 + (b2 & 1), 3, 6, at(Wx, 0.8 + (b2 % 3) * 0.3)); T.ellipse(lx + 8 + (r * 3 % 6), ly + 6, 3.2, 3.2, (x, y, u, v) => at(Wx, 1.4 + (u > 0.3 ? 0.6 : 0))); T.px(lx + 7 + (r * 3 % 6), ly + 6, at(Ir, 0.4)); T.px(lx + 9 + (r * 3 % 6), ly + 6, at(Ir, 0.4)); } else T.rect(lx + 2, ly + 2, 18, 10, at(St, 2.6)); } }
    ring(T, 'round', cx, ys, hw, 8, ys, St, 4.0, { seed: k, n: 8 }); ring(T, 'round', cx, ys, hw + 8, 4, ys, St, 3.6, { seed: k + 8, n: 10 }); }
  for (let k = 0; k < 4; k++) { const px = k * 128; for (let y = 96; y < FL; y++) for (let i = 0; i < 26; i++) T.px(px - 13 + i, y, at(St, 4 + (i < 4 ? -1.6 : i < 9 ? -0.4 : i > 20 ? 1.4 : i > 15 ? 0.6 : 0))); for (let q = 0; q < 6; q++) T.rect(px - 13, 96 + q * 12 + 11, 26, 1, at(St, 2.2));
    // the cushion capital: a block with rounded under-corners, scalloped on its faces, and a square abacus
    T.rect(px - 17, 88, 34, 5, at(St, 4.6)); T.rect(px - 17, 88, 34, 1, at(St, 6)); T.rect(px - 17, 92, 34, 1, at(St, 2.4)); for (let j = 0; j < 8; j++) { const hw = 17 - Math.max(0, j - 3) * 2; for (let i = -hw; i <= hw; i++) T.px(px + i, 93 + j, at(St, 4 + (i > hw * 0.3 ? 0.8 : -0.4) - (j > 5 ? 0.6 : 0) - (Math.abs(i) % 7 === 3 && j > 1 ? 0.8 : 0))); }
    T.rect(px - 16, FL - 6, 32, 6, at(St, 3.6)); T.rect(px - 16, FL - 6, 32, 1, at(St, 5.2)); }
  // a wall lamp with a small flame on the third pier
  T.rect(256 + 9, 120, 2, 14, at(Ir, 3)); T.rect(256 + 8, 134, 6, 2, at(Ir, 3.6)); T.rect(256 + 10, 128, 2, 6, at(Wx, 1.4)); T.px(256 + 11, 126, at(Fl, 3)); T.px(256 + 11, 127, at(Fl, 2)); pool(T, 256 + 12, 130, 24, 20, 3, { dither: 0.6 });
  plinth(T, FL, H, St, 3.8, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 14 organ loft
export function pipes(T, x0, n, pitch, yb, len, R, b, o = {}) { for (let k = 0; k < n; k++) { const L = len(k, n), x = x0 + k * pitch, w = pitch - 1, top = yb - L; for (let y = top; y < yb; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = b + (u < 0.25 ? -1 : u < 0.55 ? 0.6 : u < 0.8 ? 1.6 : 0.4); if (y === top) t += 1.2; T.px(x + i, y, at(R, t)); }
  const my = yb - Math.round(L * 0.22) - 4; for (let i = 1; i < w - 1; i++) { T.px(x + i, my, at(Dp, 1)); T.px(x + i, my + 1, at(Dp, 0.6)); if (w > 4) T.px(x + i, my + 2, at(Dp, 0.8)); } T.rect(x + 1, my - 1, Math.max(1, w - 2), 1, at(R, b + 2));
  if (o.foot) for (let j = 0; j < 4; j++) T.rect(x + Math.floor(j / 2), yb + j, w - Math.floor(j / 2) * 2, 1, at(R, b - 0.4)); } }
export function organLoft() { const H = 240, T = new Tx(H), FL = 216; ashlar(T, 0, 0, W, FL, St, 2.6, { seed: 141, ws: [24, 32] });
  const GY = 138;   // gallery floor
  // under the gallery: a stone arcade on stout piers, dark behind, a lamp
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, P = roundArch(cx, 168, 46); fillP(T, (x, y) => P(x, y) && y < FL, cx - 47, 120, cx + 48, FL, (x, y) => at(E.deep, 0.6 + (hash(x >> 3, y >> 3, k) > 0.9 ? 0.5 : 0))); ring(T, 'round', cx, 168, 46, 7, 168, Mb, 4.0, { seed: k + 5, n: 8 }); }
  for (let k = 0; k < 4; k++) { const px = k * 128; shaft(T, px, 160, FL, 14, Mb, 4.0, { cap: 10, base: 10 }); }
  // the loft floor beam and parapet: oak panels of ogee heads, carved bosses, gilded
  for (let y = GY; y < GY + 22; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < GY + 2 ? 4.4 : y > GY + 18 ? 1.2 : 2.6));
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) T.px(x, GY - 8 + j, at(Wd, [4.8, 3.8, 3.2, 2.6, 3, 2.2, 1.6, 0.8][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)));
  for (let k = 0; k < 32; k++) { const cx = 16 * k + 8, O = ogee(cx, GY + 20, 7, 12); fillP(T, (x, y) => O(x, y) && y < GY + 20, cx - 7, GY + 6, cx + 8, GY + 20, (x, y) => at(Wd, !O(x - 1, y) || !O(x, y - 1) ? 0.8 : 1.6 + (x > cx ? 0.4 : 0))); }
  for (let k = 0; k < 8; k++) { const cx = 64 * k; T.rect(cx - 3, GY - 8, 7, 30, at(Wd, 3.6)); T.rect(cx - 3, GY - 8, 1, 30, at(Wd, 2.4)); T.rect(cx + 3, GY - 8, 1, 30, at(Wd, 4.6)); T.ellipse(cx, GY + 12, 3, 3, (x, y, u) => at(Gd, 2.8 + (u > 0.2 ? 1 : 0))); }
  // the great case: flats and towers of gilt-and-tin pipes, a crested cornice, pinnacles
  const caseW = (x0, x1, top, sd) => { for (let y = top; y < GY - 8; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(E.deep, 0.6 + (x > x0 + 4 ? 0 : -0.4)));
    for (const x of [x0, x1 - 6]) for (let y = top - 4; y < GY - 8; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, at(Wd, 2.8 + (i < 1 ? -1 : i > 3 ? 1.2 : 0)));
    for (let x = x0; x < x1; x++) for (let j = 0; j < 7; j++) T.px(x, top - 10 + j, at(Wd, [4.8, 3.8, 3.2, 2.6, 2.2, 1.6, 0.8][j] + (j > 1 && j < 5 && (x % 6) < 2 ? 0.8 : 0))); };
  caseW(24, 232, 22, 1); caseW(280, 492, 40, 2);
  // flats: pipes long in the middle, short at the ends
  pipes(T, 36, 16, 6, GY - 10, (k, n) => 70 - Math.abs(k - 7.5) * 7, E.iron, 4.0, { foot: true });
  pipes(T, 292, 16, 6, GY - 10, (k, n) => 52 + (k % 2 ? 8 : 0) - Math.abs(k - 7.5) * 3, Gd, 2.2, { foot: true });
  // three round towers of gilded pipes, the centre one tallest, with a crown
  const tower = (cx, top, np, base) => { const w = np * 6; for (let k = 0; k < np; k++) { const dx = (k - (np - 1) / 2), L = base - Math.round(Math.abs(dx) * 5); pipes(T, cx - w / 2 + k * 6, 1, 6, GY - 10, () => L, Gd, 2.6 + (Math.abs(dx) < 1.5 ? 0.6 : -0.2), { foot: true }); } for (let x = cx - w / 2 - 2; x < cx + w / 2 + 2; x++) { T.px(x, GY - 11, at(Wd, 3)); T.px(x, GY - 10 + 0, at(Wd, 1.6)); } for (let x = cx - w / 2 - 2; x < cx + w / 2 + 2; x++) for (let j = 0; j < 3; j++) T.px(x, GY - 10 - base - 5 + j, at(Wd, 4 - j)); fleur(T, cx, GY - 10 - base - 14, Gd, 3); };
  tower(100, 0, 5, 82); tower(386, 0, 5, 70); tower(180, 0, 3, 52); tower(444, 0, 3, 60);
  for (const px of [24, 232, 280, 492]) pinnacle(T, px + 3, 30, 22, 5, Wd, 3.8);
  plinth(T, FL, H, St, 4.4, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 15 sacristy
export function sacristyPresses() { const H = 208, T = new Tx(H), FL = 184; ashlar(T, 0, 0, W, FL, Hl, 2.4, { seed: 151, ws: [16, 24, 32] });
  const plankDoor = (x0, y0, w, h, sd, o = {}) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (x - x0) % 8, edge = x === x0 || x === x0 + w - 1 || y === y0 || y === y0 + h - 1; T.px(x, y, at(Wd, 2.4 + (q === 0 ? -1 : q > 5 ? 0.6 : 0) + (edge ? (x > x0 + w / 2 || y === y0 ? 1.2 : -1) : 0) + (hash(x >> 3, y >> 2, sd) > 0.85 ? -0.5 : 0))); }
    for (const fy of [y0 + 10, y0 + h - 16]) { T.rect(x0, fy, w, 3, at(Ir, 2.6)); T.rect(x0, fy, w, 1, at(Ir, 4.4)); for (let rx = x0 + 3; rx < x0 + w - 2; rx += 10) T.px(rx, fy + 1, at(Ir, 5)); T.ellipse(x0 + 4, fy + 1, 4, 4, (x, y) => at(Ir, 3.2)); } };
  // A: a tall closed press with a pedimented top and a keyhole plate
  { const x0 = 8, w = 84, h = 120, y0 = FL - h; T.rect(x0 - 3, y0 - 6, w + 6, 6, at(Wd, 4)); T.rect(x0 - 3, y0 - 6, w + 6, 1, at(Wd, 5.4)); plankDoor(x0, y0, w / 2 - 1, h, 1); plankDoor(x0 + w / 2 + 1, y0, w / 2 - 1, h, 2); T.rect(x0 + w / 2 - 1, y0, 2, h, at(Wd, 1)); T.rect(x0 + w / 2 - 6, y0 + 56, 4, 8, at(Ir, 3.6)); T.rect(x0 + w / 2 - 5, y0 + 58, 2, 3, at(E.deep, 0.5)); T.rect(x0 + w / 2 + 2, y0 + 56, 4, 8, at(Ir, 3)); T.rect(x0 - 2, FL - 6, w + 4, 6, at(Wd, 2)); }
  // B: lavabo niche: an arched recess with a basin, a drain bowl, a towel rail and towel
  { const cx = 138, L = lancet(cx, 96, 22); fillP(T, (x, y) => L(x, y) && y < 130, cx - 22, 54, cx + 23, 130, (x, y) => at(E.deep, !L(x - 1, y) || !L(x, y - 1) ? 0.6 : 1.4 + (x > cx ? 0.2 : 0))); ring(T, 'lancet', cx, 96, 22, 6, 130, Mb, 4.2, { seed: 5, n: 6 });
    T.rect(cx - 14, 106, 29, 4, at(Mb, 5)); T.rect(cx - 12, 110, 25, 6, at(Mb, 3.4)); T.rect(cx - 8, 116, 17, 8, at(Mb, 3)); T.rect(cx - 5, 124, 11, 4, at(Mb, 2.2)); for (let i = -6; i <= 6; i++) T.px(cx + i, 107, at(E.water, 2.6));
    T.rect(cx + 30, 70, 20, 2, at(Wd, 4)); T.rect(cx + 29, 70, 2, 4, at(Ir, 3.4)); T.rect(cx + 48, 70, 2, 4, at(Ir, 3.4)); for (let y = 72; y < 100; y++) for (let x = cx + 32; x < cx + 47; x++) T.px(x, y, at(Wx, 1.2 + (((x + 20) % 5) < 1 ? -0.6 : ((x + 20) % 5) > 3 ? 0.5 : 0) - (y > 96 ? 0.4 : 0))); for (let x = cx + 32; x < cx + 47; x++) { T.px(x, 96, at(CP, 2)); T.px(x, 97, at(CP, 1.4)); } }
  // C: a second press open: both doors swung back, vestments hanging on a rail, a shelf of folded cloth
  { const x0 = 200, w = 108, h = 118, y0 = FL - h; T.rect(x0 - 3, y0 - 6, w + 6, 6, at(Wd, 4)); T.rect(x0 - 3, y0 - 6, w + 6, 1, at(Wd, 5.4)); for (let y = y0; y < FL; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Wd, 0.6 + (x < x0 + 3 ? -0.2 : 0) + (x > x0 + w - 4 ? 0.8 : 0)));
    T.rect(x0 + 3, y0 + 8, w - 6, 3, at(Ir, 3)); for (let k = 0; k < 4; k++) { const hx = x0 + 14 + k * 24, c = [CP, E.glass, Wx, Vd][k]; T.rect(hx - 1, y0 + 11, 2, 3, at(Ir, 3.6)); T.poly([[hx - 12, y0 + 14], [hx + 12, y0 + 14], [hx + 14, y0 + 82], [hx + 6, y0 + 88 + (k % 2) * 4], [hx - 6, y0 + 88 + (k % 2) * 4], [hx - 14, y0 + 82]], (x, y) => { const q = (x - hx + 40) % 6; return at(c, (k === 2 ? 1.4 : 2) + (q < 1.4 ? -1 : q > 4 ? 0.7 : 0) - (y > y0 + 80 ? 0.5 : 0)); }); T.rect(hx - 1, y0 + 20, 3, 56, at(Gd, 2.6)); T.rect(hx - 9, y0 + 30, 19, 2, at(Gd, 2.6)); }
    for (let x = x0 + 3; x < x0 + w - 3; x++) { T.px(x, FL - 34, at(Wd, 3.4)); T.px(x, FL - 33, at(Wd, 2)); } for (let q = 0; q < 5; q++) T.rect(x0 + 8 + q * 19, FL - 44 + (q % 2) * 2, 16, 10 - (q % 2) * 2, at([Wx, CP, E.glass, Gd, Wx][q], 1.6 + (q % 2 ? 0.4 : 0)));
    for (const s of [-1, 1]) { const dx = s < 0 ? x0 - 4 : x0 + w + 3; T.rect(dx - (s < 0 ? 6 : 0), y0, 7, h, at(Wd, 2.6 + (s < 0 ? -0.5 : 0.5))); T.rect(dx - (s < 0 ? 6 : 0), y0 + 12, 7, 3, at(Ir, 3)); T.rect(dx - (s < 0 ? 6 : 0), y0 + h - 18, 7, 3, at(Ir, 3)); } }
  // D: an iron-bound chest, and a peg rail with a chasuble and a stole
  { const cx = 360, y0 = FL - 36; T.rect(cx - 30, y0, 60, 36, at(Wd, 2.6)); T.rect(cx - 30, y0, 60, 8, at(Wd, 3.6)); T.rect(cx - 30, y0, 60, 1, at(Wd, 5)); for (const s of [-1, 1]) T.rect(cx + s * 20 - 2, y0, 5, 36, at(Ir, 2.6)); T.rect(cx - 30, y0 + 20, 60, 3, at(Ir, 2.6)); T.rect(cx - 3, y0 + 14, 7, 9, at(Ir, 3.4)); T.rect(cx - 1, y0 + 17, 3, 3, at(E.deep, 0.5)); for (let q = 0; q < 6; q++) T.px(cx - 27 + q * 10, y0 + 21, at(Ir, 5)); T.rect(cx - 31, FL - 3, 62, 3, at(Wd, 1.4));
    T.rect(cx - 26, 68, 52, 4, at(Wd, 4)); for (let q = 0; q < 4; q++) T.rect(cx - 20 + q * 14, 64, 3, 6, at(Wd, 3.2)); T.poly([[cx - 20, 74], [cx - 4, 74], [cx - 6, 94], [cx - 14, 100], [cx - 20, 94], [cx - 24, 120], [cx - 6, 126], [cx - 8, 140], [cx - 24, 140], [cx - 30, 120]], (x, y) => 0);
    // the chasuble hung on a peg: a bell-shaped cloth of oxblood with a gold Y-cross orphrey
    T.rect(cx + 2, 66, 3, 5, at(Ir, 4)); T.poly([[cx - 12, 72], [cx + 20, 72], [cx + 26, 96], [cx + 30, 124], [cx + 20, 134], [cx - 2, 136], [cx - 16, 134], [cx - 24, 124], [cx - 18, 96]], (x, y) => { const q = (x - cx + 40) % 8; return at(CP, 2 + (q < 1.6 ? -1 : q > 5.4 ? 0.8 : 0) - (y > 128 ? 0.6 : 0)); });
    for (let j = 0; j < 58; j++) { T.px(cx + 4, 78 + j, at(Gd, 3)); T.px(cx + 5, 78 + j, at(Gd, 2.2)); } for (let j = 0; j < 22; j++) { T.px(cx + 4 - Math.round(j * 0.6), 80 + j, at(Gd, 3)); T.px(cx + 5 + Math.round(j * 0.6), 80 + j, at(Gd, 2.4)); } T.rect(cx - 2, 70, 10, 3, at(Gd, 2.6)); }
  // E: a plan chest of shallow drawers with brass pulls, a candle bracket above
  { const x0 = 412, w = 92, h = 74, y0 = FL - h; T.rect(x0 - 2, y0 - 4, w + 4, 4, at(Wd, 4.6)); T.rect(x0 - 2, y0 - 4, w + 4, 1, at(Wd, 5.4)); for (let r = 0; r < 4; r++) { T.rect(x0, y0 + r * 17 + 1, w, 15, at(Wd, 2.6 + (r % 2) * 0.2)); T.rect(x0, y0 + r * 17 + 1, w, 1, at(Wd, 4.2)); T.rect(x0, y0 + r * 17 + 15, w, 1, at(Wd, 1)); for (const px of [x0 + 18, x0 + w - 24]) { T.rect(px, y0 + r * 17 + 6, 6, 3, at(Bz, 4.4)); T.rect(px, y0 + r * 17 + 6, 6, 1, at(Bz, 5.6)); } } T.rect(x0 - 2, FL - 4, w + 4, 4, at(Wd, 1.4));
    T.rect(x0 + 40, 76, 3, 18, at(Ir, 3)); T.rect(x0 + 34, 92, 15, 2, at(Ir, 3.6)); T.rect(x0 + 40, 84, 3, 8, at(Wx, 1.6)); T.px(x0 + 41, 82, at(Fl, 3)); T.px(x0 + 41, 83, at(Fl, 2)); pool(T, x0 + 42, 90, 26, 22, 3, { dither: 0.6 }); }
  plinth(T, FL, H, Hl, 3.0, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, 1.6 + (((x + 4) % 32) < 1 ? -1 : 0) + (y % 8 === 0 ? -0.5 : 0))); return T; }

// ---------------------------------------------------------------- 16 raven clerestory
export function ravenClerestory() { const H = 224, T = new Tx(H), FL = 200; ashlar(T, 0, 0, W, FL, Mb, 3.4, { seed: 161, ws: [16, 24, 32], v: 0.7 });
  for (let k = 0; k < 4; k++) { const cx = 96 + 128 * k, hw = 24, ys = 112, y1 = 176, L = lancet(cx, ys, hw);
    const S = new Tx(H); skyBands(S, 40, 200, 1, 6); if (k === 1) moon(S, cx + 6, 84, 9, 3);
    fillP(T, (x, y) => L(x, y) && y < y1, cx - hw, 40, cx + hw + 1, y1, (x, y) => S.get(x, y));
    // glass left in the head and in a few scattered cells; the rest knocked out
    const keep = (x, y, ca, cb) => (hash(Math.floor((x - cx + 60) / 12), Math.floor(y / 12), k + 7) < 0.34 || y < 70 && hash(Math.floor((x - cx + 60) / 10), 3, k) < 0.8);
    const pnt = (g) => { glassPaint(['saint', 'diaper', 'medal', 'bands'][k], k)(g); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.get(x, y) && !keep(x + cx - hw, y + 40, 0, 0)) g.set(x, y, 0); };
    lancetGlass(T, cx, ys, hw, y1, { paint: pnt, seed: k, dim: -0.9 });
    // a mullion and transom of stone: bars across the opening
    for (let y = 40; y < y1; y++) for (let i = -2; i <= 2; i++) if (L(cx + i, y)) T.px(cx + i, y, at(Mb, 4 + (i > 0 ? 0.8 : -0.8))); for (let x = cx - hw; x <= cx + hw; x++) if (L(x, 130)) { T.px(x, 130, at(Mb, 5)); T.px(x, 131, at(Mb, 3)); }
    ring(T, 'lancet', cx, ys, hw, 8, y1, Mb, 4.4, { seed: k + 30, n: 8 }); for (let x = cx - hw - 12; x <= cx + hw + 12; x++) { T.px(x, y1, at(Mb, 5.4)); T.px(x, y1 + 1, at(Mb, 4)); T.px(x, y1 + 2, at(Mb, 2)); }
    // ravens on the sill, the mullion top (inside), and a few shed feathers
    if (k !== 3) raven(T, cx - 14, y1 - 2, 2, 1); if (k === 0 || k === 2) raven(T, cx + 12, y1 - 2, 2, -1); if (k === 1) raven(T, cx + 22, y1 - 2, 1, -1); if (k === 3) raven(T, cx + 3, 130 - 3, 2, 1);
    for (let q = 0; q < 3; q++) { const fx = cx - 16 + q * 14 + k * 2, fy = y1 + 5; for (let i = 0; i < 4; i++) T.px(fx + i, fy + (i >> 1), at(Ir, 1.4 + (i === 0 ? 0 : 0.6))); } }
  for (let k = 0; k < 4; k++) { const px = k * 128 + 32; shaft(T, px, 24, FL, 7, Mb, 4.1, { cap: 8, base: 8 }); }
  stringCourse(T, 188, Mb, 4.4, 3); plinth(T, FL + 6, H, Mb, 3.6, { slab: 32 }); for (let y = FL; y < FL + 6; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y === FL ? 5 : 2.6)); return T; }
