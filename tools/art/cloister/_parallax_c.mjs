// Cloister parallax part C (17 to 30): the far and mid silhouette bands (alpha above), the sky band, the railings, the chapel flank, the lantern walk.
import { Mo, bell, quarry, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Cl, Mi, Wt, Wx, lancet, roundArch, ring, shaft, cornice, flame, chainV, lit, pool, shade, marble, veins, foilP, crown, cypress, hedge, ivy, balusters, moon, figure, paste, garden, brighten, bellBig, lily, rimLight, water } from './_parallax_kit.mjs';
const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, fn(x, y)); };
const rectS = (T, x, y, w, h, R, b) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(R, b + (i < 1 ? -0.4 : 0))); };
const dome = (T, cx, yb, rx, ry, R, b, ribs = 0) => T.ellipse(cx, yb, rx, ry, (x, y, u, v) => (y > yb ? 0 : at(R, b + (u * 0.5 - v * 0.7 > 0.35 ? 0.9 : u * 0.5 - v * 0.7 < -0.4 ? -0.7 : 0) + (ribs && Math.abs(((x - cx) * ribs / rx) % 2) < 0.2 ? 0.5 : 0))));
const mass = (T, x0, x1, y0, y1, R, b) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, b + (x === x0 ? -0.5 : 0))); };
const spire = (T, cx, y0, y1, hw, R, b) => T.poly([[cx - hw, y1], [cx, y0], [cx + hw, y1]], (x) => at(R, b + (x > cx ? 0.5 : -0.3)));
const dark = (T, x, y, w, h, c = at(Sk, 0.8)) => T.rect(x, y, w, h, c);

// 17. cypress and yew: a far row in the sky's own blue, a nearer row in green-black, a marble pinnacle or two among them
export function cypressYews() { const H = 176, T = new Tx(H), FL = 176;
  let x = 6; for (let i = 0; i < 26; i++) { const h = 70 + Math.floor(hash(i, 1, 4) * 70), w = 9 + Math.floor(hash(i, 2, 4) * 8); if (hash(i, 3, 4) > 0.78) { T.ellipse(x, FL - 38, 20, 28, (xx, y, u, v) => at(Sk, 3.4 + (u * 0.5 - v * 0.7 > 0.3 ? 0.8 : -0.2))); mass(T, x - 2, x + 3, FL - 24, FL, Bk, 1); } else cypress(T, x, FL, h, w, Sk, 3.6, { seed: i }); x += 14 + Math.floor(hash(i, 5, 4) * 26); if (x > 500) break; }
  rimLight(T, 1);
  const T2 = new Tx(H); let x2 = 20; for (let i = 0; i < 18; i++) { const h = 44 + Math.floor(hash(i, 7, 5) * 64), w = 11 + Math.floor(hash(i, 8, 5) * 8); if (hash(i, 9, 5) > 0.7) { crown(T2, x2, FL - 24, 16 + Math.floor(hash(i, 4, 5) * 8), 20, Lf, 1.8, { seed: i }); } else cypress(T2, x2, FL, h, w, Lf, 1.8, { seed: i + 20 }); x2 += 22 + Math.floor(hash(i, 6, 5) * 34); if (x2 > 500) break; }
  T.lay(T2, { d: 0 }); hedge(T, 0, W, FL - 16, FL, Lf, 1.2, { seed: 3, dome: 3 }); return T; }

// 18. campanile and roofs: a tall belfry tower of five storeys with a pyramid cap and a gilded bell finial, a dome-capped lesser tower, lead roofs and chimneys
export function campanileSky() { const H = 256, T = new Tx(H), FL = 256, b = 3.5;
  // the roof ranges first, long lean-to slopes with ridge caps and chimneys, a gable with a rose
  const roof = (x0, x1, ye, yr, bb = b - 0.2) => { for (let x = x0; x < x1; x++) { const t = (x - x0) / (x1 - x0), y0 = Math.round(ye + (yr - ye) * (t < 0.5 ? t * 2 : 1)); for (let y = y0; y < FL; y++) T.px(x, y, at(Sk, bb + (y === y0 ? 0.8 : 0) + (((y - y0) >> 2) % 2 ? 0 : -0.2))); } };
  roof(0, 120, 186, 170); mass(T, 120, 150, 176, FL, Sk, b - 0.5); roof(150, 232, 200, 176); spire(T, 330, 152, 190, 30, Sk, b - 0.4); mass(T, 300, 360, 190, FL, Sk, b - 0.3); roof(360, 512, 206, 180);
  for (const [cx, y] of [[44, 170], [188, 190], [420, 186]]) { mass(T, cx - 4, cx + 4, y - 20, y + 4, Sk, b + 0.3); mass(T, cx - 5, cx + 5, y - 22, y - 19, Sk, b + 0.8); }
  // the lesser tower: a drum and a ribbed dome with a lantern, a gilded ball
  mass(T, 68, 108, 122, FL, Sk, b - 0.1); for (const x of [78, 92]) dark(T, x, 138, 6, 20); T.ellipse(88, 122, 24, 22, (x, y, u, v) => (y > 122 ? 0 : at(Sk, b + 0.2 + (u * 0.5 - v * 0.7 > 0.35 ? 0.8 : -0.2)))); mass(T, 85, 91, 90, 102, Sk, b); spire(T, 88, 76, 90, 5, Sk, b + 0.3); T.rect(87, 72, 3, 3, at(Gd, 2.4));
  // the campanile: x 232..288 wide (56), five storeys; arcading in the lower three, a belfry of triple arches, a pyramid cap
  const cx = 258, tw = 60, x0 = cx - tw / 2, topY = 66; mass(T, x0, x0 + tw, topY, FL, Sk, b + 0.1); for (let y = topY; y < FL; y += 8) for (let x = x0; x < x0 + tw; x++) if (hash(x >> 3, y >> 3, 3) > 0.7) T.px(x, y, at(Sk, b + 0.4)); for (let x = x0 - 2; x < x0 + tw + 2; x++) for (const y of [96, 140, 186]) { T.px(x, y, at(Sk, b + 1)); T.px(x, y + 1, at(Sk, b - 0.8)); }
  for (const y of [144, 190]) for (let i = 0; i < 3; i++) { const ax = x0 + 10 + i * 20; fillP(T, roundArch(ax, y + 14, 6), ax - 7, y + 6, ax + 8, y + 40, () => at(Sk, 0.7)); }
  for (const y of [100]) for (let i = 0; i < 2; i++) { const ax = x0 + 18 + i * 24; fillP(T, lancet(ax, y + 14, 5), ax - 6, y + 4, ax + 7, y + 30, () => at(Sk, 0.7)); }
  { const by = 70; for (let i = 0; i < 3; i++) { const ax = x0 + 10 + i * 20, op = roundArch(ax, by + 14, 8); fillP(T, op, ax - 9, by + 4, ax + 10, by + 24, () => at(Sk, 0.5)); bellBig(T, ax, by + 8, 14 - (i === 1 ? 0 : 3), Bz, 2.2); } }
  for (let j = 0; j < 38; j++) { const hw = Math.round(tw / 2 + 3 - j * (tw / 2 + 3) / 38); for (let x = -hw; x <= hw; x++) T.px(cx + x, topY - 1 - j, at(Sk, b + 0.6 + (x > hw * 0.3 ? 0.7 : x < -hw * 0.4 ? -0.6 : 0) + (j % 5 === 4 ? -0.4 : 0))); }
  T.rect(cx - 1, topY - 46, 3, 8, at(Sk, b)); T.ellipse(cx, topY - 48, 3, 3, (x, y, u, v) => at(Gd, 3 + (u * 0.5 - v * 0.7 > 0.3 ? 0.8 : 0)));
  // a lit window or two: a little candle in the dark roofs
  for (const [x, y] of [[40, 200], [200, 218], [388, 222], [466, 214]]) { T.rect(x, y, 3, 5, at(Fl, 1.6)); }
  rimLight(T, 1); return T; }

// 19. broken arches: a half-fallen arcade, a lone column with its entablature stub, a gable with an empty rose frame, a fallen ring on the ground
export function brokenArches() { const H = 224, T = new Tx(H), FL = 224, b = 3.6;
  const arch = (cx, ys, hw, t, y1, from = -9, to = 9) => { const o = roundArch(cx, ys, hw), oo = roundArch(cx, ys, hw, t); for (let y = ys - hw - t; y < y1; y++) for (let x = cx - hw - t; x <= cx + hw + t; x++) if (oo(x, y) && !o(x, y)) { const a = Math.atan2(ys - y - 0.5, x + 0.5 - cx); if (y < ys && (a < (from / 9) * Math.PI || a > (to / 9 + 0) * Math.PI) && to < 9) continue; T.px(x, y, at(Sk, b + 0.2 + (x > cx + hw * 0.5 ? 0.7 : 0) - (Math.hypot(x - cx, y - ys) % 8 < 1 ? 0.7 : 0))); } };
  // a. the arcade: four piers, three arches (the right one broken at the crown), an entablature stump
  { const px = [14, 76, 138, 200], ys = 108; for (const x of px) mass(T, x - 6, x + 6, ys - 10, FL, Sk, b); for (const x of px) { mass(T, x - 8, x + 8, ys - 14, ys - 9, Sk, b + 0.5); }
    arch(45, ys - 8, 25, 8, ys + 2); arch(107, ys - 8, 25, 8, ys + 2); arch(169, ys - 8, 25, 8, ys + 2, 0, 5); mass(T, 192, 214, 24, ys - 14, Sk, b - 0.2); for (let x = 188; x < 216; x++) T.px(x, 24, at(Sk, b + 1)); mass(T, 6, 190, 88, 96, Sk, b - 0.1); fillP(T, (x, y) => y < 92 && x > 150 && x < 190, 150, 70, 190, 96, () => 0); }
  // b. a lone column and its entablature stub, a stump beside it
  { const cx = 274; for (let y = 62; y < FL; y++) { const t = (y - 62) / (FL - 62), hw = 7 + t * 0.4 - Math.sin(t * Math.PI) * -1.4; for (let x = -Math.round(hw); x <= Math.round(hw); x++) T.px(cx + x, y, at(Sk, b + (x > hw * 0.3 ? 0.8 : x < -hw * 0.4 ? -0.8 : 0))); } mass(T, cx - 12, cx + 13, 52, 62, Sk, b + 0.4); mass(T, cx - 9, cx + 10, 46, 52, Sk, b); mass(T, cx - 22, cx + 14, 38, 46, Sk, b - 0.3); mass(T, cx - 10, cx + 12, FL - 6, FL, Sk, b); mass(T, cx - 40, cx - 24, 170, FL, Sk, b - 0.2); mass(T, cx - 42, cx - 22, 166, 170, Sk, b + 0.3); }
  // c. a gable end with an empty rose frame and a broken top
  { const x0 = 340, x1 = 440, cx = 390; for (let y = 66; y < FL; y++) for (let x = x0; x < x1; x++) { const top = y < 120 ? 66 + Math.abs(x - cx) * 0.7 + (x > cx + 22 ? 14 : 0) : 0; if (y >= top) T.px(x, y, at(Sk, b - 0.1 + (x > x1 - 6 ? 0.6 : 0))); } for (let y = 0; y < 12; y++) for (let x = cx + 12; x < cx + 28; x++) if (y < 10 - (x - cx - 12) * 0.5) T.px(x, 66 + y, 0);
    fillP(T, (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - 118) < 18, cx - 19, 98, cx + 19, 138, () => 0); for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; for (let r = 0; r < 18; r++) if (a % 2 === 0 || r > 8) T.px(Math.round(cx + Math.cos(an) * r), Math.round(118 + Math.sin(an) * r), at(Sk, b + 0.2)); } for (let an = 0; an < 6.3; an += 0.03) { T.px(Math.round(cx + Math.cos(an) * 19), Math.round(118 + Math.sin(an) * 19), at(Sk, b + 0.8)); T.px(Math.round(cx + Math.cos(an) * 20), Math.round(118 + Math.sin(an) * 20), at(Sk, b + 0.4)); }
    fillP(T, lancet(cx - 20, 194, 9), cx - 30, 170, cx - 10, FL - 10, () => 0); fillP(T, lancet(cx + 22, 194, 9), cx + 12, 170, cx + 32, FL - 10, () => 0); }
  // d. two more piers with a spring of arch each side, and a fallen ring on the ground
  { for (const x of [470, 500]) mass(T, x - 6, x + 6, 130, FL, Sk, b); arch(485, 130, 9, 5, 140, -9, 4); for (let a = 0; a < 20; a++) { const an = Math.PI * (a / 20); T.rect(Math.round(436 - Math.cos(an) * 12), FL - 8 - Math.round(Math.sin(an) * 10), 4, 4, at(Sk, b + (a % 2 ? 0.5 : 0))); } }
  rimLight(T, 1); hedge(T, 0, W, FL - 5, FL, Lf, 1.2, { seed: 8 }); ivy(T, 14, 96, 40, 150, { seed: 3, dens: 0.4 }); return T; }

// 20. far domes: a mausoleum cupola on a drum, a ribbed chapel dome, an octagonal lantern turret, a slim spire carrying a gilded bell
export function cupolaDomes() { const H = 208, T = new Tx(H), FL = 208, b = 3.5;
  const hall = (x0, x1, y0, bb = b - 0.3) => { mass(T, x0, x1, y0, FL, Sk, bb); for (let x = x0; x < x1; x++) { T.px(x, y0, at(Sk, bb + 1)); T.px(x, y0 + 1, at(Sk, bb - 0.7)); } };
  // a. mausoleum: a square block, a drum with slit windows, a dome, a lantern, a ball
  hall(14, 100, 150); mass(T, 36, 78, 106, 150, Sk, b); for (const x of [44, 53, 62, 70]) dark(T, x, 120, 3, 14); for (let x = 32; x < 82; x++) { T.px(x, 106, at(Sk, b + 1)); } T.ellipse(57, 106, 25, 28, (x, y, u, v) => (y > 106 ? 0 : at(Sk, b + 0.1 + (u * 0.5 - v * 0.7 > 0.35 ? 0.9 : u * 0.5 - v * 0.7 < -0.4 ? -0.7 : 0) + (Math.abs((x - 57) % 6) < 1 ? 0.5 : 0)))); mass(T, 52, 62, 70, 82, Sk, b + 0.2); spire(T, 57, 56, 70, 7, Sk, b + 0.3); T.rect(56, 52, 3, 4, at(Gd, 2.2)); for (const x of [16, 90]) { mass(T, x, x + 8, 130, 150, Sk, b + 0.3); T.ellipse(x + 4, 128, 4, 4, (xx, y, u, v) => at(Sk, b + 0.6)); }
  for (let y = 154; y < 180; y++) if (y % 8 === 0) T.rect(16, y, 82, 1, at(Sk, b - 0.9));
  // b. a chapel: an octagonal tower under a ribbed onion dome with a cross
  mass(T, 150, 214, 100, FL, Sk, b - 0.1); for (const x of [162, 178, 194]) fillP(T, lancet(x + 4, 140, 5), x - 2, 118, x + 11, 170, () => at(Sk, 0.7)); T.ellipse(182, 100, 32, 34, (x, y, u, v) => (y > 100 ? 0 : at(Sk, b + 0.2 + (u * 0.5 - v * 0.7 > 0.35 ? 0.9 : -0.2) + (Math.abs(((x - 182) / 4) % 2) < 0.5 ? 0.5 : 0)))); mass(T, 178, 186, 62, 72, Sk, b + 0.3); for (let j = 0; j < 16; j++) T.rect(182 - Math.round(3 - j * 0.15), 46 + j, 3, 1, at(Sk, b + 0.4)); T.rect(179, 52, 9, 2, at(Sk, b + 0.8)); T.rect(182, 40, 2, 16, at(Sk, b + 0.8));
  // c. a lantern turret on a square tower, tiled cone
  mass(T, 250, 300, 96, FL, Sk, b - 0.2); for (let y = 96; y < FL; y += 8) T.rect(250, y, 50, 1, at(Sk, b - 0.9)); for (const x of [262, 280]) fillP(T, roundArch(x + 3, 130, 5), x - 3, 124, x + 10, 160, () => at(Sk, 0.7)); mass(T, 256, 294, 76, 96, Sk, b + 0.3); for (let x = 254; x < 296; x++) T.px(x, 76, at(Sk, b + 1.2)); for (const x of [262, 272, 282]) dark(T, x, 80, 4, 12); spire(T, 275, 38, 76, 22, Sk, b + 0.3); mass(T, 273, 278, 28, 40, Sk, b + 0.4);
  // d. a slim spire with a gilded bell, on a tall plain shaft
  mass(T, 340, 372, 74, FL, Sk, b - 0.4); for (let y = 74; y < FL; y += 8) T.rect(340, y, 32, 1, at(Sk, b - 1.2)); fillP(T, lancet(356, 118, 7), 348, 100, 365, 150, () => at(Sk, 0.7)); fillP(T, lancet(356, 180, 7), 348, 160, 365, 200, () => at(Sk, 0.7)); spire(T, 356, 14, 74, 20, Sk, b + 0.1); for (let y = 30; y < 70; y += 9) { T.rect(352, y, 9, 1, at(Sk, b + 0.9)); } bellBig(T, 356, 4, 10, Gd, 3, {});
  // e. low roofs between them: a long ridge, a ventilator
  for (let x = 380; x < 512; x++) { const y0 = 164 - Math.round(Math.min(18, (x - 380) * 0.6, (512 - x) * 0.6)); for (let y = y0; y < FL; y++) T.px(x, y, at(Sk, b - 0.5 + (y === y0 ? 1 : 0))); } mass(T, 430, 450, 118, 160, Sk, b); spire(T, 440, 100, 118, 12, Sk, b + 0.2); for (let x = 112; x < 150; x++) { const y0 = 172 - Math.round(Math.min(10, (x - 112) * 0.5, (150 - x) * 0.5)); for (let y = y0; y < FL; y++) T.px(x, y, at(Sk, b - 0.5 + (y === y0 ? 1 : 0))); }
  for (let x = 0; x < W; x++) for (let y = FL - 22; y < FL; y++) if (!(T.get(x, y) >>> 24)) T.px(x, y, at(Sk, b - 0.6 + (y === FL - 22 ? 0.8 : 0)));
  rimLight(T, 1); return T; }

// 21. parapet statues: statues, urns and obelisks on a long balustraded parapet against the sky (dark, rim-lit)
export function parapetStatues() { const H = 208, T = new Tx(H), PY = 160, R = Dp, b = 2.6;
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(R, j === 0 ? 4.4 : j === 1 ? 3.4 : j < 4 ? 2 : 2.4 + (x % 32 === 0 ? -0.6 : 0) + (((y - PY) % 12 === 11) ? -0.6 : 0))); }
  balusters(T, 0, W, PY - 20, 20, R, 2.6, { p: 8, rh: 4, bh: 3 });
  const poses = ['robed', 'urn', 'spear', 'orant', 'book', 'mourn', 'sword', 'angel'];
  for (let k = 0; k < 8; k++) { const px = 32 + 64 * k; for (let y = PY - 36; y < PY - 18; y++) for (let x = px - 10; x < px + 10; x++) T.px(x, y, at(R, 2.8 + (y === PY - 36 ? 1.2 : 0) + (x > px + 5 ? 0.6 : x < px - 6 ? -0.5 : 0)));
    const kind = [0, 1, 2, 0, 3, 0, 1, 0][k], ybase = PY - 36;
    if (kind === 0) { const h = 44 + (k * 7) % 14; figure(T, px, ybase, h, { R, b, pose: poses[k], seed: k }); }
    else if (kind === 1) { for (let j = 0; j < 30; j++) { const hw = Math.round([3, 5, 7, 8, 8, 7, 6, 5, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 2, 2, 3, 4, 4, 3, 2, 2, 1, 1, 1][j]); for (let x = -hw; x <= hw; x++) T.px(px + x, ybase - 1 - j, at(R, 2.4 + (x > hw * 0.3 ? 0.8 : x < -hw * 0.4 ? -0.8 : 0))); } }
    else if (kind === 2) { for (let j = 0; j < 62; j++) { const hw = Math.max(1, Math.round(5 - j * 0.07)); for (let x = -hw; x <= hw; x++) T.px(px + x, ybase - 1 - j, at(R, 2.4 + (x > 0 ? 0.8 : -0.6))); } T.poly([[px - 2, ybase - 63], [px + 3, ybase - 63], [px, ybase - 70]], at(R, 3)); }
    else { T.ellipse(px, ybase - 10, 9, 9, (x, y, u, v) => at(R, 2.6 + (u * 0.5 - v * 0.7 > 0.3 ? 0.9 : -0.3))); for (const s of [-1, 1]) for (let j = 0; j < 20; j++) T.px(px + s * (9 + (j >> 2)), ybase - 20 + j, at(R, 2.4)); } }
  rimLight(T, 1); return T; }

// 22. obelisks and topiary: a lawn terrace in the dark: cones, a spiral, balls on stems, a peacock, obelisks
export function obeliskTopiary() { const H = 192, T = new Tx(H), FL = 192, R = Lf, b = 1.8;
  for (let x = 0; x < W; x++) for (let y = FL - 14; y < FL; y++) T.px(x, y, at(Gs, 0.6 + (y < FL - 11 ? 0.6 : 0) + (hash(x >> 3, y, 7) > 0.8 ? 0.4 : 0)));
  const items = [[28, 'cone'], [76, 'ball'], [120, 'obelisk'], [178, 'spiral'], [232, 'peacock'], [296, 'cone'], [340, 'obelisk'], [390, 'ball'], [436, 'spiral'], [486, 'cone']];
  for (const [x, kind] of items) { const yb = FL - 12;
    if (kind === 'cone') { for (let j = 0; j < 70; j++) { const hw = Math.round(2 + j * 0.2); for (let i = -hw; i <= hw; i++) T.px(x + i, yb - 70 + j, at(R, b + (i > hw * 0.35 ? 0.9 : i < -hw * 0.4 ? -0.6 : 0.1) + (hash(i >> 2, j >> 2, x) > 0.8 ? 0.4 : 0))); } }
    else if (kind === 'ball') { T.rect(x - 1, yb - 40, 3, 40, at(Bk, 1.6)); crown(T, x, yb - 56, 17, 17, R, b + 0.2, { seed: x, sc: 0.03 }); T.rect(x - 8, yb - 4, 17, 4, at(Mb, 1.6)); }
    else if (kind === 'obelisk') { for (let j = 0; j < 96; j++) { const hw = Math.max(2, Math.round(8 - j * 0.06)); for (let i = -hw; i <= hw; i++) T.px(x + i, yb - 14 - j, at(Dp, 2.8 + (i > 0 ? 0.9 : -0.5) + (j % 8 === 7 ? -0.6 : 0))); } T.poly([[x - 3, yb - 110], [x + 3, yb - 110], [x, yb - 118]], (xx) => at(Dp, 3.6)); T.rect(x - 11, yb - 14, 23, 14, at(Dp, 2.8)); T.rect(x - 11, yb - 14, 23, 2, at(Dp, 3.8)); }
    else if (kind === 'spiral') { for (let j = 0; j < 82; j++) { const hw = Math.round(2 + j * 0.2 + Math.sin(j / 4) * 1.5); for (let i = -hw; i <= hw; i++) { const band = (j + Math.round(i * 0.6)) % 10 < 3; T.px(x + i, yb - 82 + j, at(R, b + (i > hw * 0.35 ? 0.9 : i < -hw * 0.4 ? -0.6 : 0.1) + (band ? 0.9 : -0.2))); } } }
    else { // a peacock: a clipped body, a neck, a small head, a fan tail rising behind
      for (let j = 0; j < 10; j++) for (let i = -9 + j; i < 9; i++) T.px(x - 8 + i + 0, yb - 30 + j, at(R, b + 0.2));
      T.ellipse(x, yb - 20, 12, 10, (xx, y, u, v) => at(R, b + (u * 0.5 - v * 0.7 > 0.35 ? 0.9 : -0.3))); for (let j = 0; j < 22; j++) T.rect(x + 8 + (j > 14 ? 1 : 0), yb - 24 - j, 5 - (j > 16 ? 1 : 0), 1, at(R, b + 0.4)); T.ellipse(x + 11, yb - 48, 4, 4, (xx, y, u, v) => at(R, b + 0.6)); T.poly([[x + 14, yb - 48], [x + 20, yb - 46], [x + 14, yb - 44]], at(R, b)); 
      for (let a = -70; a <= 70; a += 10) { const an = (a - 90) * Math.PI / 180; for (let r = 8; r < 40; r++) T.px(Math.round(x - 6 + Math.cos(an) * r), Math.round(yb - 22 + Math.sin(an) * r * 0.95), at(R, b - 0.2 + (a > 0 ? 0.6 : 0) + (r % 7 === 0 ? 0.5 : 0))); } for (let a = -70; a <= 70; a += 10) { const an = (a - 90) * Math.PI / 180; T.rect(Math.round(x - 6 + Math.cos(an) * 38) - 1, Math.round(yb - 22 + Math.sin(an) * 38 * 0.95) - 1, 3, 3, at(R, b + 1)); }
      T.rect(x - 4, yb - 8, 3, 8, at(Bk, 1.4)); T.rect(x + 2, yb - 8, 3, 8, at(Bk, 1.6)); } }
  rimLight(T, 1); return T; }

// 23. a far colonnade: columns of unlike heights, an architrave that survives over a few, a leaning fallen beam
export function farColonnade() { const H = 208, T = new Tx(H), FL = 208, b = 3.6;
  const xs = [8, 54, 100, 146, 194, 240, 286, 332, 378, 424, 470], hts = [150, 150, 150, 92, 150, 40, 150, 150, 66, 150, 150];
  mass(T, 0, W, FL - 12, FL, Sk, b - 0.5); for (let x = 0; x < W; x++) { T.px(x, FL - 12, at(Sk, b + 0.8)); T.px(x, FL - 9, at(Sk, b + 0.2)); }
  xs.forEach((x, i) => { const h = hts[i], top = FL - 12 - h; for (let y = top; y < FL - 12; y++) { const t = (y - top) / h, hw = Math.round(5.5 + Math.sin(t * Math.PI) * 0.8); for (let i2 = -hw; i2 <= hw; i2++) T.px(x + i2, y, at(Sk, b + (i2 > hw * 0.3 ? 0.9 : i2 < -hw * 0.4 ? -0.8 : 0) + (y % 12 === 0 ? -0.6 : 0))); } for (let i2 = -9; i2 <= 9; i2++) T.px(x + i2, FL - 14, at(Sk, b)); if (h === 150) { for (let j = 0; j < 7; j++) { const hw = 6 + (j < 2 ? 0 : j * 0.9); for (let i2 = -Math.round(hw); i2 <= Math.round(hw); i2++) T.px(x + i2, top - 1 - j, at(Sk, b + (i2 > hw * 0.3 ? 0.8 : -0.4) + (j === 6 ? 0.8 : 0))); } T.rect(x - 11, top - 12, 23, 3, at(Sk, b + 0.6)); } else { for (let i2 = -5; i2 <= 5; i2++) if ((i2 * 3 + i) % 4 !== 0) T.px(x + i2, top - ((i2 + i) % 3 === 0 ? 2 : 1) + 0, at(Sk, b + 0.4)); } });
  for (const [x0, x1] of [[8, 146], [194, 240], [286, 378]]) { const ty = FL - 12 - 150 - 22; for (let x = x0 - 12; x <= x1 + 12; x++) for (let j = 0; j < 12; j++) { if (x > 240 && x < 286) continue; T.px(x, ty + j, at(Sk, b + (j < 2 ? 1 : j > 8 ? -0.8 : 0) + (x > x1 ? 0 : 0))); } }
  // the fallen beam, leaning from a stump to the ground, an ivy tuft
  for (let i = 0; i < 70; i++) { const x = 372 + i, y = FL - 14 - Math.round(i * 0.52); for (let j = 0; j < 8; j++) T.px(x, y - j, at(Sk, b + 0.2 + (j < 2 ? 0.8 : j > 6 ? -0.7 : 0))); }
  rimLight(T, 1); ivy(T, 140, 60, 170, 150, { seed: 5, dens: 0.4, free: true }); return T; }

// 24. willows and a footbridge: drooping curtains over a stream, a hump-backed bridge of marble
export function willowRow() { const H = 224, T = new Tx(H), FL = 224;
  const willow = (x, top, w, drop, sd) => { crown(T, x, top, w, 14, Lf, 1.6, { seed: sd }); for (let i = -w; i <= w; i++) { const L = Math.round(drop * (0.55 + 0.45 * Math.cos((i / w) * Math.PI * 0.5)) * (0.6 + hash(i + x, 1, sd) * 0.6)); if (hash(i, 2, sd + 3) > 0.45) continue; for (let j = 0; j < L; j++) T.px(x + i, top + 6 + j, at(Lf, 1.2 + (i > 0 ? 0.6 : 0) + (j > L - 4 ? -0.4 : 0) + (hash(i, j >> 3, sd) > 0.7 ? 0.6 : 0))); } for (let y = top + 8; y < FL - 22; y++) { const hw = Math.round(3 + (y - top) * 0.03 + (y > FL - 36 ? 2 : 0)); for (let i = -hw; i <= hw; i++) T.px(x + i + Math.round(Math.sin(y / 14 + sd) * 2), y, at(Bk, 1.4 + (i > 0 ? 1 : 0))); } };
  willow(60, 70, 36, 90, 1); willow(180, 90, 30, 74, 2); willow(420, 62, 42, 100, 3); willow(490, 110, 22, 56, 4);
  // the stream and its bridge: a single arch with parapets, marble, dark against the water
  for (let y = FL - 22; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wt, 0.8 + (y - FL + 22) / 22 * 1.8 + (hash(x >> 3, y, 5) > 0.88 ? 1.2 : 0)));
  { const cx = 300, ys = FL - 22; for (let x = cx - 62; x <= cx + 62; x++) { const u = (x - cx) / 62, deck = ys - 34 + Math.round(Math.pow(Math.abs(u), 2) * 14); for (let y = deck; y < ys; y++) { const dx = x - cx, inArch = Math.hypot(dx / 38, (y - ys) / 24) < 1 && y <= ys; if (!inArch) T.px(x, y, at(Mb, 2.6 + (y === deck ? 1.8 : y < deck + 3 ? 0.8 : 0) + (u > 0.3 ? 0.4 : 0) + ((x + y) % 12 === 0 ? -0.6 : 0))); } for (let j = 1; j < 9; j++) if (x % 6 < 3 || j < 3 || j > 7) T.px(x, deck - j, at(Mb, 2.6 + (j === 8 ? 1.4 : j > 6 ? 0.6 : 0) + (u > 0.3 ? 0.5 : 0))); } }
  for (let y = FL - 22; y < FL - 8; y += 5) for (let x = (y * 3) % 17; x < W; x += 37) T.rect(x, y, 9, 1, at(Wt, 3.2));
  rimLight(T, 1); return T; }

// 25. garden terraces: three tiers of retaining wall, hedges, flights of steps, cypress on the top tier
export function terraceSteps() { const H = 208, T = new Tx(H), FL = 208;
  const tiers = [[96, 132, Sk, 3.4], [132, 168, Sk, 2.8], [168, 208, Sk, 2.2]];
  for (const [x, h] of [[36, 54], [112, 40], [200, 60], [300, 46], [390, 58], [470, 44]]) cypress(T, x, 100, h, 11, Sk, 3.8, { seed: x });
  tiers.forEach(([y0, y1, R, bb], i) => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const r = Math.floor((y - y0) / 8), ry = (y - y0) % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r + i * 9, 3); let t = bb + (hv > 0.8 ? 0.5 : hv < 0.2 ? -0.5 : 0); if (ry === 0) t += 0.8; else if (ry === 7) t -= 1; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.7; T.px(x, y, at(R, t)); }
    for (let x = 0; x < W; x++) { T.px(x, y0 - 1, at(R, bb + 1.4)); } hedge(T, 0, W, y0 - 14 - i * 2, y0 - 1, Lf, 1.6 + i * 0.1, { seed: 20 + i, dome: 0 });
    // steps: a flight between this tier and the next, at its own place, cheek walls either side
    const fx = [70, 270, 410][i] + i * 7; for (let y = y0 - 14; y < y1; y++) for (let x = fx; x < fx + 44; x++) { const k = Math.floor((y - y0) / 6), ry = (y - y0) % 6; T.px(x, y, at(Sk, bb + 0.6 + (y < y0 ? -1.4 : 0) + (ry === 0 ? 0.9 : ry === 5 ? -0.8 : 0))); } for (const x of [fx - 6, fx + 44]) for (let y = y0 - 14; y < y1; y++) for (let i2 = 0; i2 < 6; i2++) T.px(x + i2, y, at(Sk, bb + 0.5 + (i2 === 0 ? -0.6 : i2 > 3 ? 0.7 : 0))); });
  for (const x of [20, 150, 330, 470]) { mass(T, x - 4, x + 5, 78, 96, Sk, 3.8); T.ellipse(x, 74, 6, 7, (xx, y, u, v) => at(Sk, 4 + (u * 0.5 - v * 0.7 > 0.3 ? 0.7 : -0.3))); }
  rimLight(T, 1); return T; }

// 26. clipped hedges: tall hedges with arched gaps, the peacock, balls on stems, a clipped arch
export function clippedHedges() { const H = 176, T = new Tx(H), FL = 176, R = Lf, b = 1.8;
  let x = 0; const spans = [[0, 90, 100], [90, 150, 72], [150, 256, 112], [256, 312, 80], [312, 430, 96], [430, 512, 100]];
  for (const [x0, x1, top] of spans) hedge(T, x0, x1, top, FL, R, b, { seed: x0, dome: 0, flat: true });
  // arched gaps cut through two of the hedges, a lit far lawn beyond (transparent)
  for (const cx of [200, 372]) { const op = roundArch(cx, 120, 17); for (let y = 100; y < FL - 16; y++) for (let xx = cx - 18; xx <= cx + 18; xx++) if (op(xx, y)) T.px(xx, y, 0); }
  // topiary riding the tops: a ball on a stem, a cone, a tiered cake, the peacock
  for (const [px, kind] of [[24, 'ball'], [116, 'cone'], [190, 'cake'], [286, 'ball'], [350, 'cone'], [400, 'cake'], [470, 'ball']]) { const yb = (spans.find(([a, c]) => px >= a && px < c) || spans[0])[2]; if (kind === 'ball') { T.rect(px - 1, yb - 12, 3, 12, at(Bk, 1.4)); crown(T, px, yb - 22, 10, 10, R, b + 0.2, { seed: px, sc: 0.03 }); } else if (kind === 'cone') { for (let j = 0; j < 30; j++) { const hw = Math.round(1 + j * 0.28); for (let i = -hw; i <= hw; i++) T.px(px + i, yb - 30 + j, at(R, b + (i > hw * 0.35 ? 0.9 : i < -hw * 0.4 ? -0.6 : 0.1))); } } else { for (let t = 0; t < 3; t++) { const w = 12 - t * 3; for (let j = 0; j < 8; j++) for (let i = -w; i <= w; i++) T.px(px + i, yb - 8 - t * 8 + j, at(R, b + (j === 0 ? 0.8 : 0) + (i > w * 0.4 ? 0.8 : i < -w * 0.5 ? -0.6 : 0))); } } }
  hedge(T, 0, W, FL - 16, FL, R, 1.2, { seed: 9 }); rimLight(T, 1); return T; }

// 27. the moon band: banded night sky, high thin cloud lit from beneath the moon, a few stars of two sizes
export function moonClouds() { const H = 176, T = new Tx(H);
  for (let y = 0; y < H; y++) { const t = y / (H - 1) * 5.2, k = Math.floor(t), fr = t - k; for (let x = 0; x < W; x++) T.px(x, y, at(E.sky, 1 + k + (fr > 0.72 && ((x + y * 3) % 4 < 2 + Math.floor((fr - 0.72) * 14)) ? 1 : 0))); }
  const cloud = (cy, amp, k0, b, th) => { for (let x = 0; x < W; x++) { const y = cy + Math.round(Math.sin(x * k0 * 2 * Math.PI / W) * amp + Math.sin(x * (k0 * 3 + 1) * 2 * Math.PI / W) * amp * 0.4); for (let j = 0; j < th; j++) { const e = j === 0 ? 0.6 : j === th - 1 ? -0.6 : 0; T.px(x, y + j, at(Cl, b + e + (Math.sin(x * 2 * Math.PI * 6 / W + cy) > 0.5 ? 0.6 : 0))); } } };
  cloud(46, 4, 2, 1.8, 6); cloud(82, 5, 3, 2.4, 8); cloud(118, 3, 2, 2.9, 5); cloud(146, 4, 4, 3.2, 7);
  const mx = 372, my = 66; moon(T, mx, my, 16, 3); for (let y = my + 18; y < my + 60; y += 4) for (let x = mx - 30; x < mx + 31; x++) { const d = Math.abs(x - mx); if (d < 28 - (y - my - 18) * 0.35 && T.get(x, y) >>> 24 && hash(x >> 2, y, 3) > 0.3) T.px(x, y, lit(T.get(x, y), 1)); }
  for (let k = 0; k < 18; k++) { const sx = Math.floor(hash(k, 1, 9) * W), sy = 4 + Math.floor(hash(k, 2, 9) * 56); if (Math.abs(sx - mx) < 30) continue; T.px(sx, sy, at(E.moon, 1.2)); if (k % 4 === 0) { T.px(sx - 1, sy, at(E.sky, 6)); T.px(sx + 1, sy, at(E.sky, 6)); T.px(sx, sy - 1, at(E.sky, 6)); T.px(sx, sy + 1, at(E.sky, 6)); } }
  return T; }

// 28. wrought railings: lily-finialled pickets between marble piers, scrolled panels, a gate with a bell overthrow, a dark hedge behind
export function ironRailings() { const H = 192, T = new Tx(H), FL = 192, TY = 96, BY = 172;
  hedge(T, 0, W, 78, FL, Lf, 1.2, { seed: 4 }); for (let y = 84; y < FL; y++) for (let x = 0; x < W; x += 1) if (hash(x >> 2, y >> 2, 6) > 0.86) T.px(x, y, at(Gs, 1.2));
  for (let x = 0; x < W; x++) for (let y = BY; y < FL; y++) T.px(x, y, at(Mb, y === BY ? 4.6 : y === BY + 1 ? 3.6 : y < BY + 4 ? 2 : 2.8 + (x % 32 === 0 ? -1 : 0)));
  const ir = (x, y, t = 3) => T.px(x, y, at(Ir, t));
  for (let k = 0; k < 4; k++) { const x0 = 128 * k + 10, x1 = 128 * (k + 1) - 10, gate = k === 2;
    for (let x = x0; x < x1; x++) for (const [y, t] of [[TY + 4, 4], [TY + 5, 3], [BY - 3, 4], [BY - 2, 3], [TY + 26, 3.4]]) ir(x, y, t);
    for (let x = x0 + 3; x < x1 - 2; x += 8) { for (let y = TY + 4; y < BY - 1; y++) { ir(x, y, 2.6); ir(x + 1, y, 3.6); } if (!gate || (x < x0 + 24 || x > x1 - 24 || true)) { for (let j = 0; j < 10; j++) { const hw = j < 3 ? 1 : j < 6 ? 3 - (j - 3) : 0; const hh = j < 4 ? Math.round(2.5 * Math.sin(j / 4 * Math.PI)) : 0; for (let i = -Math.max(hh, j === 9 ? 0 : 0); i <= Math.max(hh, 0) + 1; i++) ir(x + i, TY - 6 + j, 3.8 + (i > 0 ? 0.6 : 0)); } ir(x, TY - 8, 4.6); ir(x + 1, TY - 8, 4.6); ir(x, TY - 9, 4.8); T.rect(x - 2, TY - 3, 6, 2, at(Ir, 3.6)); } }
    if (!gate) { for (let cx = x0 + 18; cx < x1 - 14; cx += 28) { for (let a = 0; a < 6.3; a += 0.12) { ir(Math.round(cx + Math.cos(a) * 7), Math.round(TY + 40 + Math.sin(a) * 7), 3.4 + Math.cos(a) * 0.8); } for (let a = 0; a < 6.3; a += 0.12) { ir(Math.round(cx + 14 + Math.cos(a) * 5), Math.round(TY + 40 + Math.sin(a) * 5), 3.4 + Math.cos(a) * 0.8); } T.rect(cx + 6, TY + 38, 4, 2, at(Ir, 3.8)); } }
    else { for (let x = x0 + 6; x < x1 - 4; x += 8) { } const gx0 = x0 + 8, gx1 = x1 - 8; for (let x = gx0; x <= gx1; x++) { const u = (x - (gx0 + gx1) / 2) / ((gx1 - gx0) / 2), y = TY - 18 - Math.round((1 - u * u) * 14); ir(x, y, 4); ir(x, y + 1, 3); } T.rect(Math.round((gx0 + gx1) / 2) - 1, TY - 30, 3, 14, at(Ir, 3)); bell(T, Math.round((gx0 + gx1) / 2), TY - 16, Bz, 1); T.rect(Math.round((gx0 + gx1) / 2) - 1, TY - 18, 3, 3, at(Ir, 3.4)); } }
  for (let k = 0; k < 4; k++) { const px = 128 * k; for (let y = TY - 20; y < FL; y++) for (let x = px - 9; x < px + 9; x++) { const u = (x - px + 9) / 18; T.px(x, y, at(Mb, 3.6 + (u < 0.14 ? -1.1 : u > 0.82 ? 0.7 : u > 0.5 ? 0.3 : 0) + (y > BY ? 0 : 0))); if ((y - (TY - 20)) % 8 === 7) T.px(x, y, at(Mb, 2.4)); } for (let x = px - 11; x < px + 11; x++) for (let j = 0; j < 4; j++) T.px(x, TY - 24 + j, at(Mb, [5.2, 4, 2.4, 3][j])); T.ellipse(px, TY - 32, 7, 7, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0))); }
  ivy(T, 100, TY - 10, 160, BY, { seed: 51, dens: 0.6 }); return T; }

// 29. the chapel flank: buttresses with pinnacles, flying arches to the nave wall, tall lit lights, a roof ridge with crockets (alpha above)
export function chapelButtress() { const H = 256, T = new Tx(H), FL = 256, b = 3.0;
  // the nave wall and its steep roof (a ridge with a row of crockets)
  for (let y = 70; y < FL; y++) for (let x = 0; x < W; x++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 15); let t = b + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0); if (ry === 0) t += 0.9; else if (ry === 7) t -= 1.1; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.8; T.px(x, y, at(Mb, t)); }
  for (let x = 0; x < W; x++) { for (let j = 0; j < 10; j++) T.px(x, 56 + j, at(Mb, [5, 3.8, 3, 2.4, 2.4, 2.2, 2.4, 2.4, 2, 1.4][j])); for (let y = 44; y < 56; y++) T.px(x, y, at(E.verdigris, 0.8 + ((x >> 3) % 2 ? 0.4 : 0) + (y === 44 ? 1 : 0))); }
  for (let x = 6; x < W; x += 16) { T.poly([[x - 3, 44], [x + 3, 44], [x, 34]], at(Mb, 4.4 + (x % 32 ? 0.4 : 0))); T.rect(x - 1, 32, 3, 3, at(Mb, 4.6)); }
  // clerestory lights between the buttresses, each its own tracery, glass lit faintly from inside
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, lw = lancet(cx, 128, 18); fillP(T, lw, cx - 19, 82, cx + 20, 196, (x, y) => at(E.glass, 1.2 + (y < 100 ? 0.6 : 0)));
    quarry(T, lw, cx - 19, 82, cx + 20, 196, E.glass, 1.5 + (k === 1 ? 0.8 : 0), { seed: 5 + k, p: 6, light: (x) => (x > cx + 4 ? 1 : 0), pick: k === 2 ? (x, y) => (y > 170 && y < 190 ? E.glassG : null) : null }); for (let y = 98; y < 196; y++) T.px(cx, y, at(Mb, 3.4)); if (k % 2 === 0) for (let y = 98; y < 196; y++) { T.px(cx - 9, y, at(Mb, 3.4)); T.px(cx + 9, y, at(Mb, 3.4)); } for (let y = 150; y < 154; y++) for (let x = cx - 19; x < cx + 20; x++) if (lw(x, y)) T.px(x, y, at(Mb, 3.4));
    ring(T, 'lancet', cx, 128, 18, 6, 196, Mb, 4.2, { seed: 240 + k, n: 7 }); for (let x = cx - 26; x <= cx + 26; x++) { T.px(x, 196, at(Mb, 5)); T.px(x, 197, at(Mb, 2)); } }
  // buttresses (stepped) with pinnacles, and flying arches springing from their heads to the nave wall under the eaves
  for (let k = 0; k < 4; k++) { const bx = 128 * k, tiers = [[14, 90, 146], [20, 146, 200], [26, 200, FL]]; for (const [w, y0, y1] of tiers) for (let y = y0; y < y1; y++) for (let x = bx - w / 2; x < bx + w / 2; x++) { const u = (x - bx + w / 2) / w; T.px(x, y, at(Mb, 3.4 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.1) + (y === y0 ? 1.8 : y === y0 + 1 ? -1 : 0))); }
    for (let y = 40; y < 90; y++) for (let x = bx - 5; x < bx + 5; x++) { const u = (x - bx + 5) / 10; T.px(x, y, at(Mb, 3.6 + (u < 0.15 ? -1 : u > 0.8 ? 0.9 : 0.1))); } T.poly([[bx - 6, 40], [bx + 6, 40], [bx, 14]], (x) => at(Mb, 4.4 + (x > bx ? 0.6 : -0.3))); T.rect(bx - 2, 8, 5, 6, at(Mb, 4.6)); for (let j = 0; j < 4; j++) { T.rect(bx - 8 + j * 0, 52 + j * 8, 2, 3, at(Mb, 4)); T.rect(bx + 7 + 0, 52 + j * 8, 2, 3, at(Mb, 4.6)); } }
  for (let k = 0; k < 4; k++) { const bx = 128 * k + 64, sx = bx - 56; for (let a = 0; a <= 1; a += 0.01) { const x = sx + a * 100, y = 80 - Math.round(Math.sin(a * Math.PI * 0.5) * 18) + Math.round((1 - a) * 6); for (let j = 0; j < 6; j++) T.px(Math.round(x), y + j, at(Mb, 3.4 + (j < 2 ? 1.3 : j > 4 ? -1 : 0))); } }
  for (let y = FL - 8; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y === FL - 8 ? 4.4 : 2.6));
  ivy(T, 20, 90, 110, 240, { seed: 91, dens: 0.8 }); ivy(T, 290, 90, 372, 240, { seed: 92, dens: 0.7 }); brighten(T, 0); return T; }

// 30. the lantern walk: a low marble wall, lantern posts of three designs with a candle each, cypress behind, pools of warm light
export function lanternWalk() { const H = 192, T = new Tx(H), WY = 140;
  for (const [x, h, w] of [[22, 100, 14], [96, 70, 11], [168, 112, 15], [260, 84, 12], [336, 108, 14], [420, 66, 10], [480, 92, 13]]) cypress(T, x, WY + 4, h, w, Lf, 1.7, { seed: x });
  for (let x = 0; x < W; x++) for (let y = WY; y < H; y++) { const j = y - WY, r = Math.floor(j / 12), ry = j % 12; T.px(x, y, at(Mb, 3.2 + (ry === 0 ? 1.4 : ry === 11 ? -1.4 : 0) + ((x + (r % 2) * 24) % 48 === 0 ? -1.2 : 0) + (j < 3 ? 0.8 : 0))); }
  for (let x = 0; x < W; x++) { T.px(x, WY, at(Mb, 5.4)); T.px(x, WY + 1, at(Mb, 4.4)); T.px(x, WY + 2, at(Mb, 2)); }
  veins(T, 0, WY, W, H, { seed: 31, n: 14 });
  const post = (x, kind, ytop) => { // a cast-iron post on a marble foot, a lantern of a different make each
    for (let y = ytop; y < WY; y++) for (let i = -1; i <= 1; i++) T.px(x + i, y, at(Ir, 2 + (i > 0 ? 1.2 : i < 0 ? -0.6 : 0.4)));
    for (let i = -4; i <= 4; i++) T.px(x + i, WY - 1, at(Mb, 4.6 + (i > 0 ? 0.4 : -0.6))); T.rect(x - 3, WY - 8, 7, 7, at(Ir, 2.4)); T.rect(x - 2, WY - 8, 5, 1, at(Ir, 3.8));
    if (kind === 0) { const ly = ytop - 16; for (let j = 0; j < 14; j++) for (let i = -4; i <= 4; i++) { const edge = Math.abs(i) === 4 || j === 0 || j === 13; T.px(x + i, ly + j, edge ? at(Ir, 2.4 + (i > 0 ? 1 : 0)) : at(E.wax, 1 + (j > 4 ? 0.6 : 0))); } T.poly([[x - 5, ly], [x + 5, ly], [x, ly - 6]], (xx) => at(Ir, 2.6 + (xx > x ? 0.8 : 0))); T.px(x, ly - 7, at(Ir, 4)); T.rect(x, ly + 6, 1, 5, at(E.wax, 2.4)); flame(T, x, ly + 6, 5, 1); pool(T, x, ly + 8, 40, 36, 2); }
    else if (kind === 1) { const ly = ytop - 4; for (let i = -9; i <= 9; i++) { T.px(x + i, ly, at(Ir, 3.4)); if (Math.abs(i) > 6) T.px(x + i, ly + Math.abs(i) - 6, at(Ir, 3)); } for (const s of [-1, 1]) { const lx = x + s * 8; for (let j = 0; j < 11; j++) for (let i = -3; i <= 3; i++) { const edge = Math.abs(i) === 3 || j === 0 || j === 10; T.px(lx + i, ly + 4 + j, edge ? at(Ir, 2.4 + (i > 0 ? 1 : 0)) : at(E.wax, 1.2)); } T.rect(lx, ly + 10, 1, 4, at(E.wax, 2.4)); flame(T, lx, ly + 10, 4, 1); pool(T, lx, ly + 10, 30, 28, 1); } }
    else { const ly = ytop - 6; for (let j = 0; j < 12; j++) { const hw = 5 - Math.round(Math.abs(j - 5) * 0.35); for (let i = -hw; i <= hw; i++) T.px(x + i, ly + j, Math.abs(i) >= hw ? at(Bz, 3 + (i > 0 ? 1 : -0.6)) : at(E.wax, 1.2 + (j > 5 ? 0.5 : 0))); } T.rect(x - 4, ly - 2, 9, 2, at(Bz, 4)); T.ellipse(x, ly - 4, 3, 3, (xx, y, u, v) => at(Bz, 4.4)); T.rect(x, ly + 6, 1, 4, at(E.wax, 2.4)); flame(T, x, ly + 6, 4, 1); pool(T, x, ly + 6, 30, 30, 2); } };
  post(64, 0, 78); post(204, 1, 70); post(364, 2, 76); post(468, 0, 84);
  // a stone bench against the wall at one place, with its own shadow
  for (let i = 0; i < 40; i++) for (let j = 0; j < 4; j++) T.px(266 + i, WY - 18 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const x of [268, 300]) for (let y = WY - 14; y < WY; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, at(Mb, 3.4 + (i < 1 ? -1 : i > 3 ? 0.8 : 0.2)));
  ivy(T, 120, WY - 4, 170, H, { seed: 61, dens: 0.5 }); brighten(T, 0); return T; }
