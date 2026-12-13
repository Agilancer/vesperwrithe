// The Castle Keep's large background objects, part B. ROSTER
//   corbel_arcade   330x150  a blind arcade of three round arches springing from four gargoyle corbels (hound, imp, bat, ram) under a cornice
//   state_stair     330x170  a staircase of state: six 16 px risers under an oxblood runner and gilt rods, a balustrade rising with it, newels with bell finials, a landing, an arch under
//   screens_gallery 380x225  the screens passage: oak screen with two doors and a hatch, a minstrels' gallery on its beam, a pierced front with shields
//   herald_stand    200x180  a stand holding three heralds' staves: a banner-lance (gules), a halberd (vert) and a pole bearing a clarion and its banner (sable)
//   bell_frame      170x190  the great bell in an oak A-frame: headstock, rope wheel, rope and sally, the bell in profile
//   trophy_wall     300x180  a panelled wall of six mounted heads on carved plaques: stag, boar, wolf, ram, bull, hound
//   war_map         300x210  a pinned map of the realm (coast, river, hills, castles, red threads and pins) over a trestle table with wooden markers
//   feast_table     340x120  a long hall table laid for a feast: cloth, roast, loaves, flagons, goblets, trenchers; a bench before it, chairs at the ends
//   black_door      150x150  the great black iron double door under a round head: strap hinges, studs, the bell on a boss, ring pulls, a stone surround
//   ledger_wall     280x190  the Seneschal's pigeonhole wall of charters and ledgers, a ladder on a rail, a lectern with the open ledger and the bell-topped rod of office
import { Tx, mk, puff, P, Ee, bar, disc, block, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Lt, Bn, Gl, GR, GG, Rg, Wx, Mb, HP, bayer, ashlar, bricks, boards, planksH, beam, post, strap, brace, stroke, lancet, roundArch, segArch, inside, ring, quarry, drape, bell, chainV, flame, torch, lamp, shaft, heater, plinth, cornice, pool, shade, sink, rect, spr, cornice as cn } from './_bgobj_kit.mjs';
import { gargFace } from './_parallax_a.mjs';
const Gn = E.grass;
const chain = (T, x0, y0, x1, y1, R = Ir, b = 3) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); if (i % 2) T.rect(x - 1, y, 3, 2, at(R, b + 1)); else T.rect(x, y - 1, 2, 3, at(R, b - 1)); } };

// 11. a gargoyle-corbelled arcade
export function corbelArcade() { return mk(160, (T, cx) => { const ys = 74, hw = 40, y1 = 152; ashlar(T, cx - 166, 10, cx + 166, y1, Hl, 3, { seed: 41, ws: [24, 16, 32] });
  for (let k = 0; k < 3; k++) { const ax = cx - 96 + k * 96, o = roundArch(ax, ys, hw); inside(T, o, ax - hw, 20, ax + hw, y1, (x, y) => at(Dp, 0.4 + (y > 120 ? 0.6 : 0))); ashlar(T, ax - hw, 96, ax + hw, y1, Dp, 1, { seed: 50 + k }); inside(T, (x, y) => !o(x, y), ax - hw, 96, ax + hw, y1, () => 0);
    inside(T, o, ax - hw, 96, ax + hw, y1, (x, y) => T.get(x, y)); for (let y = ys - hw; y < 96; y++) for (let x = ax - hw; x < ax + hw; x++) if (o(x, y)) T.px(x, y, at(Dp, 0.4)); ring(T, 'round', ax, ys, hw, 8, y1, Hl, 3.6, { seed: 60 + k }); if (k === 1) { torch(T, ax, 96, { h: 9 }); pool(T, ax, 104, 34, 34, 2); } }
  for (const [i, kind] of ['hound', 'imp', 'bat', 'ram'].entries()) { const hx = cx - 144 + i * 96; for (let j = 0; j < 18; j++) { const hw2 = 9 - Math.floor(j * 0.35); for (let x = -hw2; x <= hw2; x++) T.px(hx + x, 96 + j, at(Hl, 2.6 + (x > 2 ? 1 : 0) - (j > 12 ? 1 : 0))); } for (let x = -12; x <= 12; x++) { T.px(hx + x, 70, at(Hl, 5)); T.px(hx + x, 71, at(Hl, 4)); T.px(hx + x, 72, at(Hl, 3)); } gargFace(T, hx, 74, kind); }
  for (let j = 0; j < 10; j++) for (let x = cx - 166; x < cx + 166; x++) T.px(x, 10 + j - 10 + 0, 0);
  for (let j = 0; j < 10; j++) for (let x = cx - 170; x < cx + 170; x++) T.px(x, 0 + j, at(Hl, [6, 5, 4, 3.4, 3, 3, 2.4, 2, 1.6, 1][j])); for (let x = cx - 170; x < cx + 170; x += 8) T.rect(x + 2, 4, 4, 3, at(Hl, 2));
  for (let j = 0; j < 8; j++) for (let x = cx - 170; x < cx + 170; x++) T.px(x, 152 + j, at(Hl, [5, 4, 3, 2.4, 2, 1.6, 1.2, 1][j])); }); }

// 12. a staircase of state
export function stateStair() { return mk(180, (T, cx) => { const FL = 176, x0 = cx - 150, rise = 16, run = 22, n = 6, top = FL - rise * n;
  // masonry body under the flight with an arched passage at the foot
  for (let i = 0; i < n; i++) { const xa = x0 + i * run, ty = FL - rise * (i + 1); for (let y = ty; y < FL; y++) for (let x = xa; x < xa + run; x++) T.px(x, y, at(Hl, 3 + (y === ty ? 2 : 0) - ((y - ty) % 8 === 7 ? 2 : 0) + (x === xa ? -1 : 0))); }
  const lx0 = x0 + n * run; for (let y = top; y < FL; y++) for (let x = lx0; x < lx0 + 110; x++) T.px(x, y, at(Hl, 3 + (y === top ? 2 : 0) - ((y - top) % 8 === 7 ? 2 : 0) + ((x + (((y - top) >> 3) & 1) * 16) % 32 === 0 ? -1 : 0)));
  const o = roundArch(x0 + 38, FL - 28, 22); inside(T, o, x0 + 16, FL - 56, x0 + 60, FL, () => at(Dp, 0)); ring(T, 'round', x0 + 38, FL - 28, 22, 6, FL, Hl, 3.4, { seed: 5, n: 6 }); inside(T, rect(x0 + 16, FL - 28, x0 + 60, FL), x0 + 16, FL - 28, x0 + 60, FL, () => at(Dp, 0));
  // the oxblood runner and the gilt rods
  for (let i = 0; i < n; i++) { const xa = x0 + i * run, ty = FL - rise * (i + 1); for (let x = xa; x < xa + run; x++) { T.px(x, ty, at(CP, 4)); T.px(x, ty + 1, at(CP, 3)); T.px(x, ty + 2, at(CP, 2.4)); } for (let y = ty + 3; y < ty + rise; y++) T.px(xa + 1 - 0, y, at(CP, 1.6)); for (let y = ty + 3; y < ty + rise; y++) for (let x = xa; x < xa + 2; x++) T.px(x, y, at(CP, 1.6)); T.rect(xa + run - 4, ty + 2, 4, 1, at(Gd, 4)); T.rect(xa + run - 4, ty + 3, 4, 1, at(Gd, 2)); }
  for (let x = lx0; x < lx0 + 90; x++) { T.px(x, top, at(CP, 4)); T.px(x, top + 1, at(CP, 3)); }
  // balustrade rising with the flight: balusters, a sloped rail, newels with bell finials
  const nose = (x) => (x < lx0 ? FL - rise * (Math.floor((x - x0) / run) + 1) : top);
  for (let x = x0 + 6; x < lx0 + 100; x += 10) { const y0 = nose(x); const yr = x < lx0 ? FL - rise * n * (x - x0) / (n * run) - 6 - 34 : top - 38 + 0; const y1 = Math.round(x < lx0 ? FL - rise * (x - x0) / run - 36 : top - 38); T.rect(x, y1 + 4, 3, y0 - y1 - 4, at(Wd, 3)); T.rect(x + 2, y1 + 4, 1, y0 - y1 - 4, at(Wd, 4)); T.rect(x - 1, y0 - 12 > y1 ? Math.round((y1 + y0) / 2) - 4 : y1, 5, 6, at(Wd, 3)); T.rect(x + 3, Math.round((y1 + y0) / 2) - 4, 1, 6, at(Wd, 4)); }
  for (let x = x0; x < lx0 + 104; x++) { const y = Math.round(x < lx0 ? FL - rise * (x - x0) / run - 38 : top - 38); T.rect(x, y, 1, 4, at(Wd, 4)); T.px(x, y, at(Wd, 5)); T.px(x, y + 3, at(Wd, 2)); }
  for (const [px, py] of [[x0 - 2, FL - 20], [lx0 + 98, top]]) { post(T, px - 3, py - 56, py, 9, Wd, 3.4); T.rect(px - 5, py - 58, 13, 3, at(Wd, 4)); disc(T, px + 1, py - 62, 4, Gd, 3.4); }
  block(T, x0 - 12, FL - 10, 14, 10, Hl, 3.6); }); }

// 13. the screens passage and its gallery
export function screensGallery() { return mk(232, (T, cx) => { const FL = 228, x0 = cx - 190, w = 380, wall = 108;
  boards(T, x0, FL - wall, x0 + w, FL, Wd, 2, { pw: 8, seed: 6 });
  for (let x = x0; x < x0 + w; x += 36) { for (let y = 0; y < 52; y++) for (let i = 0; i < 32; i++) { const e = Math.min(i, y, 31 - i, 51 - y); if (e < 3) T.px(x + 2 + i, FL - 54 + y, at(Wd, e === 0 ? 0 : e === 1 ? (i > 15 || y < 2 ? 4 : 1) : 2)); else T.px(x + 2 + i, FL - 54 + y, at(Wd, 2 + (((i - 3) % 5) > 2 ? 1 : 0))); } }
  const door = (dx, k) => { const o = segArch(dx, FL - 72, 22, 12), oo = segArch(dx, FL - 72, 22, 12, 6); inside(T, oo, dx - 28, FL - 90, dx + 28, FL, (x, y) => (o(x, y) ? at(Wd, 2 + (((x - dx + 22) % 11 < 1) ? -1 : 0) + (x > dx + 10 ? 1 : 0)) : at(Wd, 4 - (x < dx - 20 ? 2 : 0)))); for (const y of [FL - 62, FL - 20]) strap(T, dx - 22, y, dx + 22, y + 4, Ir, 2.6); T.rect(dx + 12, FL - 36, 3, 3, at(Ir, 4)); if (k) for (let y = FL - 80; y < FL - 6; y += 12) for (const x of [dx - 14, dx + 6]) T.rect(x, y, 2, 2, at(Ir, 4)); };
  door(cx - 100, 0); door(cx + 112, 1);
  const hx = cx + 6; inside(T, rect(hx - 22, FL - 70, hx + 22, FL - 30), hx - 22, FL - 70, hx + 22, FL - 30, (x, y) => (x < hx - 18 || x >= hx + 18 || y < FL - 66 || y >= FL - 34 ? at(Wd, 4 - (x < hx - 18 ? 2 : 0)) : at(Dp, 0))); for (let j = 0; j < 4; j++) { chainV(T, hx - 12 + j * 8, FL - 66, FL - 54 - j * 2, Ir, 2.6); } for (let i = -5; i <= 5; i++) for (let j = 0; j < 6; j++) if (Math.hypot(i, j - 3) < 5) T.px(hx + 2 + i, FL - 54 + j, at(Bz, 3 + (i > 0 ? 1 : 0))); T.rect(hx - 24, FL - 30, 48, 4, at(Wd, 5)); T.rect(hx - 24, FL - 26, 48, 2, at(Wd, 1));
  for (const px of [x0 + 2, x0 + 130, x0 + 240, x0 + w - 12]) post(T, px, FL - wall, FL, 10, Wd, 3.4);
  // the gallery: a deep beam, the floor joist ends, the pierced front and the rail
  beam(T, x0 - 8, FL - wall - 14, x0 + w + 8, 14, Wd, 3.4); for (let x = x0 - 6; x < x0 + w + 6; x += 8) { T.rect(x + 1, FL - wall - 11, 6, 8, at(Wd, 2)); T.rect(x + 3, FL - wall - 10, 2, 5, at(Wd, 4)); }
  for (let x = x0 - 8; x < x0 + w + 8; x += 24) { }
  for (let k = 0; k < 6; k++) { const px = x0 - 4 + k * 64, y0 = FL - wall - 14 - 44; post(T, px, y0, FL - wall - 14, 8, Wd, 3.4); T.rect(px - 2, y0 - 2, 12, 3, at(Wd, 4)); disc(T, px + 4, y0 - 6, 3, Gd, 3.2);
    T.rect(px + 8, y0 + 6, 56, 38, at(Wd, 1.6)); T.rect(px + 8, y0 + 6, 56, 1, at(Wd, 0)); if (k % 2 === 0) heater(T, px + 36, y0 + 9, 22, 30, [CP, Ir, Gl][(k / 2) | 0], 2, { rim: Gd, f: (i, j) => ((k === 2 ? Math.abs(i) < 2 : k === 0 ? false : Math.abs(Math.abs(i) * 0.8 - (18 - j)) < 2) ? [Gd, 3] : null) }); else { const kind = (k - 1) / 2; for (let y = y0 + 10; y < y0 + 40; y++) for (let x = px + 12; x < px + 60; x++) { const u = x - (px + 36), v = y - (y0 + 25); let on = kind === 0 ? [[-9, 0], [9, 0], [0, -9], [0, 9]].some(([a, b]) => Math.hypot(u - a, v - b) < 6.5) || Math.hypot(u, v) < 7 : kind === 1 ? [[-14, 0], [0, 0], [14, 0]].some(([a]) => Math.abs(u - a) < 4 && v > -12 && v < 12) : Math.hypot(u, v) < 11 && Math.hypot(u, v) > 5 || Math.abs(u) < 2; if (on) T.px(x, y, at(Dp, 0)); } } }
  beam(T, x0 - 8, FL - wall - 14 - 50, x0 + w + 8, 6, Wd, 4); drape(T, x0 + 120, FL - wall - 14 - 44, 24, 80, CP, 2, { rod: true, trim: true, hem: 'swallow', tail: 8, seed: 5 }); bell(T, x0 + 132, FL - wall - 14 - 20, Gd, -0.2); }); }

// 14. the heralds' stand
export function heraldStand() { return mk(190, (T, cx) => { const FL = 186; block(T, cx - 94, FL - 14, 188, 14, Wd, 3.2); for (const x of [-60, 0, 60]) { T.rect(cx + x - 6, FL - 22, 12, 8, at(Ir, 3)); T.rect(cx + x - 6, FL - 22, 12, 1, at(Ir, 5)); T.rect(cx + x - 3, FL - 20, 6, 4, at(Dp, 0)); }
  const pole = (x, top, w = 4) => { puff(T, [bar(x, FL - 20, x, top, w)], Wd, 3.2, { r: 2 }); };
  // gules: a banner-lance, spearhead, a swallow-tailed banner hung from a cross-bar
  { const x = cx - 60, top = FL - 160; pole(x, top); puff(T, [P([[x - 4, top + 1], [x, top - 22], [x + 4, top + 1], [x + 2, top + 8], [x - 2, top + 8]])], Ste, 2.6, { r: 3 }); T.rect(x - 4, top + 6, 9, 3, at(Ir, 3.4)); beam(T, x - 1, top + 12, x + 30, 3, Wd, 3.4); drape(T, x + 0, top + 15, 28, 54, CP, 2, { hem: 'swallow', tail: 10, fw: 5, trim: true, seed: 2 }); bell(T, x + 14, top + 28, Gd, -0.2); }
  // vert: a halberd: a spike, an axe blade with a curved edge, a back-fluke, langets down the shaft, a green pennon tied to a crossbar
  { const x = cx, top = FL - 150; pole(x, top); puff(T, [P([[x - 2, top + 6], [x, top - 20], [x + 2, top + 6]])], Ir, 3.2, { r: 1.5 }); puff(T, [P([[x + 2, top + 6], [x + 10, top + 2], [x + 20, top + 4], [x + 24, top + 14], [x + 20, top + 25], [x + 10, top + 26], [x + 2, top + 22]])], Ir, 3.2, { r: 3 }); for (let j = 6; j < 24; j++) T.px(x + 21 + Math.round(Math.sin((j - 6) / 18 * Math.PI) * 3) - 1, top + j - 2, at(Ir, 5.6));
    puff(T, [P([[x - 2, top + 8], [x - 14, top + 6], [x - 16, top + 11], [x - 2, top + 16]])], Ir, 3.2, { r: 2 }); for (const dx of [-3, 3]) T.rect(x + dx - 1, top + 4, 1, 26, at(Ir, 2.4)); T.rect(x - 4, top + 26, 9, 3, at(Ir, 3.4));
    beam(T, x + 2, top + 32, x + 32, 3, Wd, 3.4); drape(T, x + 4, top + 35, 28, 20, Gn, 2.4, { hem: 'pennon', fw: 5, seed: 3 }); }
  // sable: a pole with a clarion slung from it on two cords and its square banner
  { const x = cx + 60, top = FL - 156; pole(x, top); puff(T, [Ee(x, top - 3, 4, 5)], Gd, 3.4, { r: 3 }); beam(T, x - 30, top + 16, x + 30, 3, Wd, 3.4); for (const dx of [-22, 22]) chainV(T, x + dx, top + 19, top + 29, Rg, 2.4);
    puff(T, [bar(x - 28, top + 32, x + 22, top + 32, 3)], Bz, 4, { r: 2 }); puff(T, [P([[x + 22, top + 28], [x + 38, top + 20], [x + 38, top + 44], [x + 22, top + 36]])], Bz, 4, { r: 3 }); T.rect(x - 31, top + 31, 4, 3, at(Bz, 3));
    drape(T, x - 24, top + 34, 38, 34, Ir, 1.6, { hem: 'straight', fw: 6, seed: 4, trim: true }); bell(T, x - 5, top + 46, Gd, 0); } }); }

// 15. the great bell in its frame, seen end-on: the bell in profile, the rope wheel in front
export function bellFrame() { return mk(200, (T, cx) => { const FL = 196, BY = 70, AX = BY - 4;
  // oak A-frame: two legs and a collar on a sill beam
  beam(T, cx - 78, FL - 12, cx + 78, 12, Wd, 3, { s: 2 }); puff(T, [bar(cx - 62, FL - 12, cx - 12, 28, 10), bar(cx + 62, FL - 12, cx + 12, 28, 10)], Wd, 3, { r: 4 }); T.rect(cx - 16, 20, 32, 14, at(Wd, 3)); T.rect(cx - 16, 20, 32, 1, at(Wd, 5)); puff(T, [bar(cx - 42, 118, cx + 42, 118, 8)], Wd, 3, { r: 3 }); for (const x of [cx - 40, cx + 40]) T.rect(x - 1, 114, 3, 3, at(Ir, 5));
  // the bell in profile: crown and canons, a rounded shoulder, a long waist, a flared sound-bow ending in a thick lip, the clapper hanging below
  const prof = [[-4, 5], [0, 6], [5, 9], [11, 15], [19, 19], [28, 21], [38, 20], [48, 21], [57, 25], [65, 30], [72, 35], [77, 39], [80, 41], [82, 42]];
  puff(T, [P([...prof.map(([d, w]) => [cx + w, BY + d]), [cx + 41, BY + 86], ...prof.slice().reverse().map(([d, w]) => [cx - w, BY + d]), [cx - 41, BY + 86]])], Bz, 3.6, { r: 7 });
  for (let x = -41; x <= 41; x++) { const u = x / 41; T.px(cx + x, BY + 80, at(Bz, 1.2)); T.px(cx + x, BY + 81, at(Bz, 4.4 + (u > 0.3 ? 0.8 : 0))); T.px(cx + x, BY + 82, at(Bz, 3.6)); T.px(cx + x, BY + 83, at(Bz, 3)); T.px(cx + x, BY + 84, at(Bz, 2)); T.px(cx + x, BY + 85, at(Bz, 1)); }
  for (const [y, hw] of [[BY + 30, 21], [BY + 36, 20], [BY + 60, 27]]) for (let x = -hw; x <= hw; x++) T.px(cx + x, y, at(Bz, x > hw * 0.3 ? 2.6 : 1.4));
  for (let x = -34; x <= 34; x++) T.px(cx + x, BY + 87, at(Dp, 0)); for (let x = -30; x <= 30; x++) T.px(cx + x, BY + 88, at(Dp, 0)); // the mouth, seen a little from below
  puff(T, [bar(cx, BY + 80, cx, BY + 90, 3)], Ir, 2.6, { r: 1 }); puff(T, [Ee(cx + 1, BY + 93, 5, 5)], Ir, 3.2, { r: 3 }); bell(T, cx, BY + 36, Hl, 4.6);
  // the headstock, the axle and the wheel (rim, six spokes, hub), rope round the rim and down
  puff(T, [bar(cx - 20, BY - 8, cx + 20, BY - 8, 8)], Wd, 2.6, { r: 3 }); const WR = 46, WX = cx + 0, WY = AX + 1;
  for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3 + 0.2; puff(T, [bar(WX, WY, WX + Math.cos(an) * (WR - 4), WY + Math.sin(an) * (WR - 4), 4)], Wd, 3, { r: 2 }); }
  for (let y = WY - WR - 2; y <= WY + WR + 2; y++) for (let x = WX - WR - 2; x <= WX + WR + 2; x++) { const d = Math.hypot(x + 0.5 - WX, y + 0.5 - WY); if (d >= WR - 4 && d < WR + 2) { const l = ((x - WX) * 0.5 - (y - WY) * 0.7) / d; T.px(x, y, d > WR - 0.5 ? at(Ir, 2.6 + (l > 0.3 ? 1.4 : 0)) : d > WR - 2.5 ? at(Wd, 2 + (l > 0.2 ? 1 : l < -0.4 ? -1 : 0)) : at(Rg, 2)); } }
  disc(T, WX, WY, 7, Ir, 3.2); disc(T, WX, WY, 3, Ir, 4.6);
  for (let j = 0; j < 90; j++) { const x = WX + WR - 1 + Math.round(Math.sin(j / 40) * 2); T.rect(x, WY + j, 2, 1, at(Rg, 2 + (j % 4 < 2 ? 1 : 0))); } T.rect(WX + WR - 2, WY + 90, 6, 14, at(Rg, 2.4)); T.rect(WX + WR - 2, WY + 90, 6, 3, at(CP, 2.4));
  }); }

// a mounted head on its plaque, facing dir: kind stag | boar | wolf | ram | bull | hound
function trophy(T, cx, cy, kind, dir, S = 1) { const pl = (pts) => P(pts.map(([x, y]) => [cx + x * dir * S, cy + y * S])), PW = [P([[cx - 30 * S, cy - 22 * S], [cx + 30 * S, cy - 22 * S], [cx + 30 * S, cy + 8 * S], [cx + 20 * S, cy + 28 * S], [cx, cy + 36 * S], [cx - 20 * S, cy + 28 * S], [cx - 30 * S, cy + 8 * S]])];
  puff(T, PW, Wd, 2.4, { r: 4 }); puff(T, [P([[cx - 24 * S, cy - 16 * S], [cx + 24 * S, cy - 16 * S], [cx + 24 * S, cy + 6 * S], [cx + 16 * S, cy + 22 * S], [cx, cy + 28 * S], [cx - 16 * S, cy + 22 * S], [cx - 24 * S, cy + 6 * S]])], Wd, 1.4, { r: 3 });
  const fur = [Ea, 4], horn = (pts, w) => { for (let i = 0; i + 1 < pts.length; i++) puff(T, [bar(cx + pts[i][0] * dir * S, cy + pts[i][1] * S, cx + pts[i + 1][0] * dir * S, cy + pts[i + 1][1] * S, w)], Bn, 3, { r: 1.6 }); };
  const head = { stag: [[-14, 6], [-4, -6], [8, -8], [20, 0], [24, 8], [18, 12], [8, 10], [-4, 18], [-12, 20]], boar: [[-14, 6], [-4, -6], [10, -4], [22, 6], [26, 12], [18, 14], [8, 12], [-2, 20], [-12, 20]], wolf: [[-14, 4], [-6, -8], [6, -6], [22, 4], [28, 8], [26, 12], [10, 14], [-2, 20], [-12, 20]], ram: [[-14, 4], [-6, -8], [8, -8], [18, -2], [22, 8], [18, 14], [6, 14], [-4, 20], [-12, 20]], bull: [[-14, 4], [-6, -8], [6, -8], [18, -2], [24, 6], [22, 14], [10, 16], [-2, 20], [-12, 20]], hound: [[-14, 4], [-6, -8], [8, -6], [20, 2], [28, 6], [26, 11], [12, 14], [0, 20], [-12, 20]] }[kind];
  puff(T, [pl(head)], kind === 'wolf' ? St : Ea, kind === 'wolf' ? 2.6 : 3.2, { r: 5 });
  // the muzzle, a different shape and tone for each beast, no tongue
  const mz = { stag: [[[10, 4], [24, 8], [27, 12], [22, 15], [10, 14]], Ea, 2.4], boar: [[[8, 4], [26, 8], [31, 12], [28, 17], [10, 15]], Ea, 5], wolf: [[[8, 3], [26, 7], [30, 10], [26, 13], [10, 14]], St, 3.6], ram: [[[10, 4], [20, 4], [24, 10], [22, 15], [10, 15]], Lt, 3.2], bull: [[[8, 2], [22, 2], [26, 8], [24, 16], [8, 16]], Ea, 5.6], hound: [[[10, 4], [24, 7], [28, 10], [26, 14], [10, 14]], Ea, 2] }[kind];
  puff(T, [pl(mz[0])], mz[1], mz[2], { r: 2.4 });
  if (kind === 'stag') { horn([[-2, -6], [-6, -22], [-2, -34], [4, -42]], 4); horn([[-6, -22], [-14, -26], [-18, -34]], 3); horn([[-2, -34], [-10, -38]], 3); horn([[4, -42], [10, -48]], 3); horn([[-2, -30], [8, -32], [12, -38]], 3); horn([[4, -8], [14, -24], [22, -32], [28, -42]], 4); horn([[14, -24], [22, -20]], 3); horn([[22, -32], [30, -30]], 3); }
  if (kind === 'stag') puff(T, [pl([[-4, -2], [-18, -8], [-16, 2], [-6, 6]])], Ea, 3, { r: 2 });
  if (kind === 'boar') { horn([[18, 12], [24, 18], [28, 12], [26, 6]], 3); puff(T, [pl([[4, -6], [8, -14], [14, -6]])], Ea, 3, { r: 2 }); }
  if (kind === 'wolf') { puff(T, [pl([[-4, -6], [-4, -18], [6, -8]])], St, 2.4, { r: 2 }); puff(T, [pl([[6, -8], [10, -18], [14, -6]])], St, 3, { r: 2 }); }
  if (kind === 'hound') puff(T, [pl([[-4, -6], [-14, 0], [-12, 14], [-2, 10]])], Ea, 1.8, { r: 2 });
  if (kind === 'bull') puff(T, [pl([[-8, -2], [-22, -6], [-20, 2], [-8, 4]])], Ea, 3, { r: 2 });
  if (kind === 'ram') puff(T, [pl([[-10, 2], [-18, 8], [-12, 14], [-6, 8]])], Lt, 3, { r: 2 });
  if (kind === 'ram') { for (let a = 0; a < 5.2; a += 0.3) { const r = 17 - a * 2.2, x = -4 + Math.cos(a - 1.2) * r * 0.9 - 4, y = -4 + Math.sin(a - 1.2) * r; puff(T, [Ee(cx + x * dir * S, cy + y * S + 2, 3.4, 3.4)], Bn, 3, { r: 2 }); } }
  if (kind === 'bull') { horn([[-4, -6], [-14, -14], [-18, -26], [-12, -34]], 4); horn([[8, -6], [18, -12], [24, -24], [20, -32]], 4); }
  T.px(cx + 11 * dir * S, cy + 1 * S, at(kind === 'hound' ? Fl : Mb, kind === 'hound' ? 1.6 : 7)); T.px(cx + 12 * dir * S, cy + 1 * S, at(Dp, 0)); T.rect(cx + 7 * dir * S, cy - 2 * S, 5, 1, at(Dp, 0)); const nx = { stag: 26, boar: 30, wolf: 29, ram: 23, bull: 25, hound: 27 }[kind], ny = { stag: 10, boar: 12, wolf: 8, ram: 9, bull: 12, hound: 9 }[kind]; T.rect(cx + nx * dir * S - 1, cy + ny * S, 2, 2, at(Dp, 0)); }
// 16. a trophy wall of things that were never deer
export function trophyWall() { return mk(190, (T, cx) => { const x0 = cx - 150, w = 300, FL = 186; boards(T, x0, 6, x0 + w, FL, Wd, 1.6, { pw: 10, seed: 3 }); beam(T, x0 - 4, 0, x0 + w + 4, 8, Wd, 4); beam(T, x0 - 4, FL - 6, x0 + w + 4, 8, Wd, 3);
  for (const px of [x0 - 2, x0 + 98, x0 + 198, x0 + w - 6]) post(T, px, 8, FL - 6, 8, Wd, 2.6);
  [[x0 + 50, 62, 'stag', 1, 1.0], [x0 + 150, 66, 'bull', -1, 1.0], [x0 + 250, 62, 'ram', 1, 1.0], [x0 + 50, 142, 'boar', -1, 0.9], [x0 + 150, 142, 'wolf', 1, 0.9], [x0 + 250, 142, 'hound', -1, 0.9]].forEach(([x, y, k, d, s]) => trophy(T, x, y, k, d, s));
  for (const x of [x0 + 100, x0 + 200]) { torch(T, x, 92, { h: 9 }); pool(T, x, 100, 38, 52, 2); } }); }

// 17. the war-room's wall map (150x90: about a man and a half wide) hung from a rail, and its table
export function warMap() { return mk(170, (T, cx) => { const FL = 166, mx = cx - 75, my = 24, mw = 150, mh = 92;
  // the rail: an oak picture-rail on iron wall plates; two chains drop to eyes on the board's top corners
  beam(T, cx - 96, 2, cx + 96, 6, Wd, 3.4); for (const x of [cx - 98, cx + 90]) { T.rect(x, 0, 8, 10, at(Ir, 3)); T.rect(x, 0, 8, 1, at(Ir, 5)); T.rect(x + 3, 3, 2, 2, at(Ir, 5)); }
  for (const x of [mx + 12, mx + mw - 12]) { T.rect(x - 2, 8, 5, 3, at(Ir, 4)); chain(T, x, 10, x, my); T.rect(x - 2, my - 3, 5, 4, at(Ir, 3.6)); }
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) { const e = Math.min(x, y, mw - 1 - x, mh - 1 - y); if (e < 4) { T.px(mx + x, my + y, at(Wd, e === 0 ? 1 : e < 3 ? 3 + (x > mw / 2 || y < 2 ? 1 : 0) : 1)); continue; }
    const cl_ = 42 + Math.sin(y / 9) * 8 + Math.sin(y / 3) * 2, sea = x < cl_; let c;
    if (sea) c = at(Gl, 1 + (((x + y * 2) % 10 < 1 || (x * 2 + y) % 14 < 1) ? 1 : 0)); else c = at(Wx, 1.4 + (((x * 3 + y * 5) % 37 < 3) ? -0.6 : 0) + (x > mw - 10 ? -0.8 : 0)); T.px(mx + x, my + y, c); }
  for (let i = 0; i < 60; i++) { const rx = 82 + Math.round(Math.sin(i / 7) * 5), ry = 5 + i * 1.4; if (ry > mh - 6) break; T.rect(mx + rx, my + Math.round(ry), 2, 2, at(Gl, 2)); }
  for (const [hx, hy] of [[96, 28], [108, 38], [120, 26], [66, 62], [76, 68], [122, 66], [132, 56]]) { for (let j = 0; j < 5; j++) for (let i = -j; i <= j; i++) T.px(mx + hx + i, my + hy + j, at(Ea, 3 + (i > 0 ? 1 : 0) + (j === 0 ? 1 : 0))); }
  const castles = [[58, 20], [98, 52], [122, 76], [50, 74], [138, 36]]; const pts = castles.map(([x, y]) => [mx + x, my + y]);
  for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; const n = Math.ceil(Math.hypot(c - a, d - b)); for (let q = 0; q < n; q++) { const t = q / n; T.px(Math.round(a + (c - a) * t), Math.round(b + (d - b) * t), at(CP, 3.4)); } }
  castles.forEach(([x, y], i) => { const X = mx + x, Y = my + y; T.rect(X - 4, Y - 2, 8, 6, at(St, 4)); T.rect(X - 4, Y - 2, 8, 1, at(St, 6)); for (const dx of [-4, 0, 3]) T.rect(X + dx, Y - 4, 2, 2, at(St, 4)); T.rect(X - 1, Y + 1, 2, 3, at(Dp, 0)); T.rect(X + 4, Y - 7, 1, 5, at(Wd, 3)); T.rect(X + 5, Y - 7, 3, 2, at(i % 2 ? CP : Gl, 3.4)); });
  for (const [px, py, c] of [[70, 40, Gd], [90, 14, CP], [110, 64, Gl], [38, 56, CP]]) { T.rect(mx + px, my + py, 1, 6, at(Wd, 3)); T.rect(mx + px + 1, my + py, 4, 3, at(c, 3)); }
  for (const [bx, by] of [[mx, my], [mx + mw - 5, my], [mx, my + mh - 5], [mx + mw - 5, my + mh - 5]]) { T.rect(bx, by, 5, 5, at(Ir, 3.4)); T.rect(bx + 1, by + 1, 2, 2, at(Ir, 5)); }
  // the trestle table with wooden markers
  const ty = FL - 38; T.rect(cx - 110, ty, 220, 7, at(Wd, 3.4)); T.rect(cx - 110, ty, 220, 1, at(Wd, 5)); T.rect(cx - 110, ty + 6, 220, 1, at(Wd, 1)); for (const s of [-1, 1]) { puff(T, [bar(cx + s * 84, ty + 7, cx + s * 92, FL - 1, 6), bar(cx + s * 100, ty + 7, cx + s * 92, FL - 1, 6)], Wd, 2.6, { r: 2 }); } T.rect(cx - 88, FL - 18, 176, 4, at(Wd, 2.4)); T.rect(cx - 88, FL - 18, 176, 1, at(Wd, 4));
  for (let i = 0; i < 9; i++) { const x = cx - 98 + i * 20 + (i % 3) * 3, h = 8 + (i % 4) * 2, c = [CP, Gl, Gd, Ir][i % 4]; T.rect(x, ty - h, 6, h, at(c, 2.6)); T.rect(x + 4, ty - h, 2, h, at(c, 3.6)); T.rect(x, ty - h - 1, 6, 1, at(c, 4.2)); }
  T.rect(cx + 70, ty - 6, 30, 6, at(Wx, 1.4)); T.rect(cx + 70, ty - 6, 30, 1, at(Wx, 2)); for (const x of [cx + 70, cx + 100]) disc(T, x, ty - 3, 3, Wx, 1.4); }); }

// 18. a long table laid for a feast
export function feastTable() { return mk(130, (T, cx) => { const FL = 126, TT = FL - 36; 
  // chairs at the ends, tall-backed
  for (const [x, d] of [[cx - 176, 1], [cx + 176, -1]]) { post(T, x - 12, FL - 100, FL, 5, Wd, 3.2); post(T, x + 10, FL - 100, FL, 5, Wd, 3.2); T.rect(x - 7, FL - 94, 17, 68, at(Wd, 2)); for (let i = 0; i < 3; i++) T.rect(x - 5 + i * 5, FL - 88, 3, 56, at(Wd, 3 + (i === 2 ? 1 : 0))); T.rect(x - 13, FL - 102, 27, 5, at(Wd, 4)); for (const q of [-10, 12]) { disc(T, x + q, FL - 106, 3, Gd, 3); } bell(T, x - 1, FL - 118, Gd, 0.4); T.rect(x - 7, FL - 94, 17, 8, at(Wd, 3.4)); T.rect(x - 14, FL - 24, 29, 5, at(CP, 2.4)); }
  drape(T, cx - 170, TT + 5, 340, 30, E.marble, 4.4, { hem: 'straight', fw: 8, seed: 3, trim: false }); T.rect(cx - 170, TT + 33, 340, 2, at(CP, 2.4)); T.rect(cx - 170, TT, 340, 5, at(Wd, 3.4)); T.rect(cx - 170, TT, 340, 1, at(Wd, 5));
  const gob = (x) => { T.rect(x - 3, TT - 7, 7, 3, at(Gd, 2.6)); T.rect(x + 1, TT - 7, 2, 3, at(Gd, 3.6)); T.rect(x - 3, TT - 8, 7, 1, at(Gd, 4)); T.rect(x, TT - 4, 1, 3, at(Gd, 2)); T.rect(x - 2, TT - 1, 5, 1, at(Gd, 3)); };
  const trench = (x, w) => { for (let i = -w; i <= w; i++) { T.px(x + i, TT - 2, at(Ste, i > 0 ? 4 : 2.4)); T.px(x + i, TT - 1, at(Ste, 1.6)); } };
  for (const x of [-140, -120, -60, -30, 20, 60, 100, 128, 150]) gob(cx + x); for (const x of [-130, -45, 40, 114]) trench(cx + x, 9);
  // a roast boar on a long platter: back, snout, ears, tusk, an apple in the mouth
  trench(cx - 4, 22); puff(T, [P([[cx - 20, TT - 3], [cx - 18, TT - 10], [cx - 8, TT - 15], [cx + 6, TT - 15], [cx + 16, TT - 11], [cx + 22, TT - 7], [cx + 20, TT - 3]])], Ea, 4.4, { r: 4 }); T.rect(cx + 18, TT - 9, 2, 2, at(Dp, 0)); T.rect(cx + 20, TT - 6, 3, 3, at(CP, 4)); for (const x of [-14, -4, 8]) T.rect(cx + x, TT - 13, 2, 1, at(Ea, 5.6));
  for (let i = 0; i < 4; i++) T.ellipse(cx - 100 + i * 7, TT - 5, 3.4, 2.4, (px, py, u, v) => at(Bz, 4 + (u > 0.3 ? 1 : 0) - (v > 0.4 ? 1 : 0))); for (let i = 0; i < 3; i++) T.ellipse(cx + 84 + i * 6, TT - 5, 3, 2.4, (px, py, u, v) => at(Bz, 4 + (u > 0.3 ? 1 : 0)));
  for (const x of [cx - 80, cx + 70]) { T.rect(x - 2, TT - 14, 6, 12, at(Ste, 2.6)); T.rect(x + 1, TT - 14, 3, 12, at(Ste, 3.6)); T.rect(x - 1, TT - 16, 4, 2, at(Ste, 2.6)); T.rect(x + 4, TT - 12, 2, 6, at(Ste, 3)); }
  T.ellipse(cx + 40, TT - 5, 9, 4, (px, py, u, v) => (v > 0 ? at(Wd, 2) : at(Ste, 2.6))); for (const [fx, c] of [[34, CP], [40, Gn], [45, Gd], [38, CP]]) T.rect(cx + fx, TT - 10, 4, 4, at(c, 3.4));
  // the bench before the table
  const by = FL - 22; T.rect(cx - 130, by, 260, 6, at(Wd, 3.4)); T.rect(cx - 130, by, 260, 1, at(Wd, 5)); T.rect(cx - 130, by + 5, 260, 1, at(Wd, 1)); for (const x of [-120, -40, 40, 120]) { puff(T, [bar(cx + x - 4, by + 6, cx + x - 7, FL - 1, 4), bar(cx + x + 4, by + 6, cx + x + 7, FL - 1, 4)], Wd, 2.6, { r: 2 }); } T.rect(cx - 112, FL - 8, 224, 3, at(Wd, 2.4)); }); }

// 19. the great black iron door
export function blackDoor() { return mk(160, (T, cx) => { const FL = 156, hw = 40, ys = FL - 78, o = roundArch(cx, ys, hw);
  ashlar(T, cx - 64, ys - hw - 20, cx + 64, FL, Hl, 3, { seed: 71, ws: [24, 16, 32] }); inside(T, o, cx - hw, ys - hw - 2, cx + hw, FL, (x, y) => at(Ir, 1 + (((x - cx + hw) % 9) < 1 ? -1 : (x - cx + hw) % 9 > 6 ? 0.6 : 0) + (x > cx + hw - 8 ? 0.6 : 0)));
  ring(T, 'round', cx, ys, hw, 12, FL, Hl, 3.6, { seed: 4, n: 10 });
  // iron: strap hinges with scrolled ends, studs, the meeting stile, a boss with the bell, ring pulls
  for (const [y, ln] of [[ys - 24, 36], [ys + 10, 38], [ys + 44, 38]]) for (const s of [-1, 1]) { for (let x = 0; x < ln; x++) { const xx = cx + s * (x + 2); if (o(xx, y)) { T.px(xx, y, at(Ir, 5)); T.px(xx, y + 1, at(Ir, 4)); T.px(xx, y + 2, at(Ir, 3)); T.px(xx, y + 3, at(Ir, 1.4)); } } const ex = cx + s * (ln + 2); for (let a = 0; a < 5; a++) { T.px(ex + s * 0, y - a + 0, at(Ir, 4)); } T.ellipse(cx + s * (ln - 2), y + 1.5, 3, 3, (x, yy, u, v) => (Math.hypot(u, v) > 0.5 ? at(Ir, 4.4) : 0)); }
  for (let y = ys - 40; y < FL - 4; y += 9) for (const x of [-34, -26, 26, 34, -18, 18]) if (o(cx + x, y)) { T.px(cx + x, y, at(Ir, 5)); T.px(cx + x + 1, y + 1, at(Ir, 2)); }
  for (let y = ys - hw + 6; y < FL; y++) { T.px(cx - 1, y, at(Dp, 0)); T.px(cx, y, at(Ir, 4)); T.px(cx + 1, y, at(Dp, 0)); }
  disc(T, cx, ys + 12, 17, Bz, 3); T.ellipse(cx, ys + 12, 14, 14, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Bz, 4.4 + (u > 0 ? 1 : 0)) : at(Bz, 2 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : 0)))); bell(T, cx, ys + 6, Bz, 3.2);
  for (const s of [-1, 1]) { T.rect(cx + s * 14 - 1, FL - 56, 3, 4, at(Ir, 5)); T.ellipse(cx + s * 14, FL - 48, 5, 5, (x, y, u, v) => (Math.hypot(u, v) > 0.55 ? at(Ir, 4 + (u > 0 ? 1 : 0)) : 0)); }
  block(T, cx - 72, FL - 6, 144, 6, Hl, 3.6); disc(T, cx, ys - hw - 8, 5, Gd, 3); }); }

// 20. the Seneschal's ledger wall and lectern
export function ledgerWall() { return mk(200, (T, cx) => { const FL = 196, x0 = cx - 140, cw = 168, ch = 168;
  T.rect(x0, FL - ch - 8, cw, ch + 8, at(Wd, 2)); T.rect(x0, FL - ch - 8, cw, 4, at(Wd, 4)); for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { const hx = x0 + 6 + c * 26, hy = FL - ch + 2 + r * 20; T.rect(hx, hy, 24, 18, at(Dp, 0)); T.rect(hx, hy, 24, 1, at(Wd, 1)); T.rect(hx + 23, hy, 1, 18, at(Wd, 3)); const f = (r * 5 + c * 3) % 6;
      if (f < 3) for (let q = 0; q <= f; q++) { disc(T, hx + 6 + q * 6, hy + 12, 3, Mb, 6 - (q % 2) * 0.6); T.px(hx + 6 + q * 6, hy + 12, at(CP, 3)); } else if (f === 3) { T.rect(hx + 2, hy + 6, 20, 12, at(Lt, 2)); T.rect(hx + 2, hy + 9, 20, 1, at(Gd, 3)); T.rect(hx + 2, hy + 15, 20, 1, at(Gd, 3)); } else if (f === 4) { T.rect(hx + 3, hy + 4, 5, 14, at(CP, 2)); T.rect(hx + 8, hy + 8, 5, 10, at(Gn, 2)); T.rect(hx + 13, hy + 5, 6, 13, at(Lt, 2)); } }
  for (let r = 0; r < 9; r++) T.rect(x0, FL - ch + r * 20 - 2, cw, 2, at(Wd, 3 + (r === 0 ? 1 : 0))); for (const x of [x0, x0 + cw - 3]) T.rect(x, FL - ch - 8, 3, ch + 8, at(Wd, 3)); block(T, x0 - 4, FL - 8, cw + 8, 8, Wd, 3.2);
  // the ladder on its rail
  T.rect(x0 - 2, FL - ch - 14, cw + 4, 5, at(Ir, 3)); T.rect(x0 - 2, FL - ch - 14, cw + 4, 1, at(Ir, 5)); const lx = x0 + 120; puff(T, [bar(lx, FL - ch - 10, lx - 12, FL - 6, 4), bar(lx + 14, FL - ch - 10, lx + 2, FL - 6, 4)], Wd, 3, { r: 2 }); for (let i = 0; i < 9; i++) { const y = FL - ch + 6 + i * 18, t = (y - (FL - ch - 10)) / (ch + 4); T.rect(Math.round(lx - 12 * t), y, 14, 3, at(Wd, 4)); }
  // the lectern: a stem on a foot, a sloped desk, the open ledger, ink and a quill; beside it the rod of office in a stand
  const lcx = cx + 90, dy = FL - 38; puff(T, [P([[lcx - 22, FL - 1], [lcx + 22, FL - 1], [lcx + 16, FL - 8], [lcx - 16, FL - 8]]), bar(lcx, FL - 8, lcx, dy + 8, 8)], Wd, 3, { r: 3 }); puff(T, [P([[lcx - 28, dy + 6], [lcx + 28, dy - 6], [lcx + 28, dy], [lcx - 28, dy + 12]])], Wd, 3.4, { r: 2 });
  for (let i = 0; i < 24; i++) { T.px(lcx - 24 + i * 2, Math.round(dy + 5 - i * 0.5 - 1), at(Wx, 2.4)); T.px(lcx - 24 + i * 2 + 1, Math.round(dy + 5 - i * 0.5 - 1), at(Wx, 1.6)); T.px(lcx - 24 + i * 2, Math.round(dy + 5 - i * 0.5 - 2), at(Wx, 2)); } T.rect(lcx - 24, dy + 6, 52, 2, at(Wd, 4)); T.rect(lcx + 20, dy - 14, 2, 8, at(Ir, 3)); T.rect(lcx - 14, dy - 10, 12, 2, at(Dp, 0)); T.line(lcx + 12, dy - 12, lcx + 22, dy - 24, at(Bn, 4));
  const rx = lcx - 52; T.rect(rx - 8, FL - 6, 16, 6, at(Wd, 3)); puff(T, [bar(rx, FL - 6, rx, FL - 98, 4)], Wd, 2.4, { r: 2 }); puff(T, [P([[rx - 6, FL - 98], [rx + 6, FL - 98], [rx + 9, FL - 110], [rx - 9, FL - 110]])], Gd, 3, { r: 3 }); T.rect(rx - 9, FL - 112, 19, 2, at(Gd, 4)); bell(T, rx, FL - 124, Gd, 0.6); }); }

export const B = [
  { k: 'corbel_arcade', title: 'Gargoyle-corbelled arcade', paint: corbelArcade },
  { k: 'state_stair', title: 'Staircase of state with balustrade', paint: stateStair },
  { k: 'screens_gallery', title: "Screens passage with minstrels' gallery", paint: screensGallery },
  { k: 'herald_stand', title: "Heralds' banner-lance, halberd and clarion", paint: heraldStand },
  { k: 'bell_frame', title: 'Great bell in its oak frame', paint: bellFrame },
  { k: 'trophy_wall', title: 'Trophy wall of mounted heads', paint: trophyWall },
  { k: 'war_map', title: 'War-room wall map and trestle table', paint: warMap },
  { k: 'feast_table', title: 'Long table laid for a feast', paint: feastTable },
  { k: 'black_door', title: 'Great black iron double door', paint: blackDoor },
  { k: 'ledger_wall', title: "Seneschal's ledger wall and lectern", paint: ledgerWall },
];
