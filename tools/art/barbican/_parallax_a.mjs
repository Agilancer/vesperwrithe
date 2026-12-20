// Barbican parallax, part A: far curtain walls, tower rows, the gatehouse across the yard, roofline, raised grids, machicolated parapet, pennant row.
import { Tx, W, sky, moon, stars, cloudBand, farWall, farMerlons, slab, farSlit, drum, farPennant, pane, mist, foot, slitRows, tn, fb, St, Dp, Ir, Wd, Ea, Gd, Cp, Sk, Cl, at, lit, hash, corbels, string, farColor, haze, farDrum, ragMerlons } from './_parallax_kit.mjs';
// turn a wrapping strip round by dx px: the same picture, its wrap off the edge of a building (the seam check reads a
// building's edge at x 0 as a seam)
const rolled = (f, dx) => () => { const T = f(), W0 = T.w, d = T.d.slice(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W0; x++) T.d[y * W0 + x] = d[y * W0 + (((x - dx) % W0) + W0) % W0]; return T; };
const dusk = (T, H, o = {}) => { sky(T, H, { top: o.top ?? 0.8, bot: o.bot ?? 6.0, pow: o.pow ?? 1.0, y1: o.y1 ?? H * 0.6 }); if (o.cloud) cloudBand(T, o.cloud, 22, { seed: o.cs ?? 3, base: 2 }); };
// the walk-gutter line under the merlons and a lit string course
const walkLine = (T, y, R = Dp, b = 3.6) => { for (let x = 0; x < W; x++) { T.px(x, y, at(R, b + 1.3)); T.px(x, y + 1, at(R, b + 0.4)); T.px(x, y + 2, at(R, b - 1.4)); } };
const archOpen = (T, cx, yb, w, h, o = {}) => { const hw = w / 2, spring = yb - h + hw; for (let y = yb - h - 7; y < yb; y++) for (let x = Math.floor(cx - hw - 7); x < cx + hw + 7; x++) { const dx = x + 0.5 - cx, dy = spring - (y + 0.5), r = dy > 0 ? Math.hypot(dx, dy) : Math.abs(dx);
    if (r <= hw) T.px(x, y, o.fill(x, y)); else if (r <= hw + 7) { if (dy <= 0) { T.px(x, y, at(Dp, 3.4 + (dx > 0 ? 0.8 : -0.4))); continue; } const ang = Math.atan2(dy, dx), seam = Math.abs(ang * 9 / Math.PI - Math.round(ang * 9 / Math.PI)) < 0.07; T.px(x, y, at(Dp, 3.7 + (seam ? -1.6 : 0) + (r < hw + 1.5 ? -1 : 0) + (dx > 0 ? 0.5 : 0))); } } };
const buttress = (T, x, w, y0, yb, R = Dp, b = 3.9) => { farWall(T, x, x + w, y0, yb, { R, base: b, seed: 9 }); };

// 1: the far curtain wall, a continuous wall-walk with merlons under dusk haze
export const curtainWalk = () => { const H = 192, T = new Tx(H); dusk(T, H, { cloud: 70 }); const y0 = H - 112;
  farWall(T, 0, W, y0, H, { R: Dp, base: 4.1, seed: 2, ch: 12, bw: 26, line: 0.7 }); farMerlons(T, 0, W, y0 - 1, { base: 4.2 }); walkLine(T, y0 + 3, Dp, 3.9); walkLine(T, y0 + 26, Dp, 3.7);
  for (let x = 16; x < W; x += 64) buttress(T, x, 8, y0 + 4, H); slitRows(T, [x => x].length ? [40, 104, 168, 232, 296, 360, 424, 488] : [], [y0 + 62], 20, {});
  mist(T, y0 - 10, y0 + 40, { k: 2, seed: 3 }); mist(T, H - 40, H, { k: 1.4 }); foot(T, 6); return T; };

// 2: a wall with square towers every 160 (171, 170, 171 round the wrap), two rows of slits and a lit pane in one
export const squareTowers = () => { const H = 224, T = new Tx(H); dusk(T, H, { cloud: 60, cs: 5 }); const y0 = H - 100;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.5, seed: 4, ch: 12, bw: 24, line: 0.7 }); farMerlons(T, 0, W, y0 - 1, { base: 3.6 }); walkLine(T, y0 + 3, Dp, 3.3);
  [20, 191, 362].forEach((x, i) => { slab(T, x, x + 48, H - 172, H, { R: Dp, base: 3.0, slits: [[x + 14, H - 128, 22], [x + 34, H - 128, 22], [x + 24, H - 74, 22]] }); if (i === 1) pane(T, x + 18, H - 158, 6, 10, { t: 2.8 }); farPennant(T, x + 36, H - 172 - 38, 12, 6, { ph: i }); });
  mist(T, y0 - 8, y0 + 26, { k: 1.6 }); mist(T, H - 34, H, { k: 1.2 }); foot(T, 6); return T; };

// 3: the twelve-sided wall's drum towers marching off behind the yard, against the room's own night (no sky in the strip): five drums of
// different girth and height at irregular steps, two under cones of slate, one broken off; the curtain between them with merlons gone here
// and there; the roofs of the city and a church tower's spire showing over it. Flat value bands, the moon on their east faces, no dither.
export const drumMarch = () => { const H = 224, T = new Tx(H), yW = H - 86;
  // the city behind the wall: roofs and a spire, a touch nearer the sky's tone than the wall
  const roof = (x0, x1, peak, foot, lt = 0.55) => { const mid = (x0 + x1) / 2; for (let y = peak; y < foot; y++) { const q = (y - peak) / (foot - peak), hw = (x1 - x0) / 2 * q; for (let x = Math.round(mid - hw); x < Math.round(mid + hw); x++) { const e = x >= Math.round(mid + hw) - 1; T.px(x, y, at(Dp, e ? 4.6 : x > mid - hw * (1 - lt) * 2 + hw ? 3.9 : 3.3)); } } for (let y = foot; y < yW + 4; y++) for (let x = Math.round(mid - (x1 - x0) / 2) + 3; x < Math.round(mid + (x1 - x0) / 2) - 3; x++) T.px(x, y, at(Dp, x > mid + (x1 - x0) / 2 - 7 ? 3.9 : 3.3)); };
  roof(150, 206, 98, 124); roof(268, 300, 112, 128); roof(462, 506, 104, 126);
  { const x0 = 360, x1 = 378; for (let y = 70; y < yW + 4; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Dp, x === x1 - 1 ? 4.6 : x > x1 - 6 ? 3.9 : 3.3)); for (let j = 0; j < 4; j++) for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, 70 + j, at(Dp, j === 0 ? 4.4 : 3.6));
    for (let y = 30; y < 70; y++) { const hw = Math.round((y - 30) / 40 * 10); for (let x = 369 - hw; x < 369 + hw; x++) T.px(x, y, at(Dp, x >= 369 ? (x === 369 + hw - 1 ? 4.6 : 3.9) : 3.2)); } for (let j = 0; j < 5; j++) T.px(369, 25 + j, at(Ir, 2.4));
    for (let j = 0; j < 9; j++) { T.px(367, 86 + j, at(Dp, 0)); T.px(368, 86 + j, at(Dp, 1)); T.px(372, 86 + j, at(Dp, 0)); T.px(373, 86 + j, at(Dp, 1)); } }
  // the curtain, coursed, its top lit, a string course under the walk, merlons with gaps
  farWall(T, 0, W, yW, H, { R: Dp, base: 3.1, seed: 6, ch: 12, bw: 26, line: 0.7, vary: 0.5 });
  for (let x = 0; x < W; x++) { T.px(x, yW + 5, at(Dp, 4.1)); T.px(x, yW + 6, at(Dp, 2)); }
  ragMerlons(T, 2, W - 8, yW, { b: 3.3, seed: 61, loss: 0.14 });
  // the drums, each its own: girth, height, crown, slits
  farDrum(T, 34, 22, 70, H, { b: 3, cap: 'cone', rh: 26, seed: 2, slits: [[-9, 98, 9], [6, 124, 9]] });
  farDrum(T, 128, 17, 98, H, { b: 2.9, cap: 'crenel', seed: 3, slits: [[-4, 116, 8]] });
  farDrum(T, 228, 27, 58, H, { b: 3.1, cap: 'crenel', seed: 4, pane: [6, 84], slits: [[-13, 102, 9], [9, 130, 9], [-3, 150, 8]] });
  farDrum(T, 322, 15, 108, H, { b: 2.8, cap: 'broken', seed: 5, slits: [[-2, 126, 8]] });
  farDrum(T, 422, 24, 76, H, { b: 3, cap: 'cone', rh: 34, seed: 6, slits: [[-7, 104, 9], [8, 132, 8]] });
  haze(T, H - 44, H, { k: 1.6, seed: 9 }); foot(T, 6); return T; };

// 4: the gatehouse across the yard: twin slab towers with twin lit slits at their heads, a passage mouth 68 wide x 82 tall under a flat head, wall running off both sides
export const gatehouseFar = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 54, cs: 2 }); const y0 = H - 96, cx = 256;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.8, seed: 7, ch: 12, bw: 26 }); farMerlons(T, 0, W, y0 - 1, { base: 3.9 }); walkLine(T, y0 + 3, Dp, 3.6); mist(T, y0 - 10, y0 + 20, { k: 1.4 });
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - 118 : cx + 58; slab(T, x0, x0 + 60, H - 206, H, { R: Dp, base: 3.0, slits: [[x0 + 16, H - 140, 24], [x0 + 44, H - 140, 24], [x0 + 30, H - 80, 24]] });
    farSlit(T, x0 + 18, H - 178, 20, { lit: true }); farSlit(T, x0 + 42, H - 178, 20, { lit: true }); }
  farWall(T, cx - 60, cx + 60, H - 160, H, { R: Dp, base: 3.2, seed: 11 }); for (let x = cx - 62; x < cx + 62; x++) for (let j = 0; j < 4; j++) T.px(x, H - 162 + j, at(Dp, j === 0 ? 4.6 : j === 3 ? 2 : 3.4)); farMerlons(T, cx - 61, cx + 61, H - 161, { base: 3.2, mw: 14, cw: 9, mh: 10, off: 3 });
  archOpen(T, cx, H - 1, 79, 108, { fill: (x, y) => at(Dp, 0.4 + (H - y) / 108 * 0.6 + (x > cx + 34 ? 0.5 : 0)) });
  foot(T, 8); return T; };

// 5: the far barbican roofline: hip and flat roofs, chimneys, one lit pane, nothing taller than the guard towers
export const roofline = () => { const H = 200, T = new Tx(H); dusk(T, H, { cloud: 64, cs: 11 });
  const blocks = [[0, 70, 98, 'hip'], [70, 52, 84, 'flat'], [122, 84, 110, 'hip'], [206, 40, 92, 'gable'], [246, 76, 80, 'flat'], [322, 60, 104, 'hip'], [382, 52, 88, 'gable'], [434, 78, 100, 'hip']];
  blocks.forEach(([x0, w, h, kind], i) => { const top = H - h, x1 = x0 + w; farWall(T, x0, x1, top + 20, H, { R: Dp, base: 3.2 - (i % 2) * 0.5, seed: 20 + i, ch: 11, bw: 20 });
    if (kind === 'hip') { T.poly([[x0 - 3, top + 20], [x0 + 12, top], [x1 - 12, top], [x1 + 3, top + 20]], (x, y) => at(Dp, 2 + (x > x1 - 14 ? 0.8 : x < x0 + 8 ? -0.4 : 0.1) + (y === top ? 1.4 : 0) + (((H - y) % 5 === 0) ? -0.5 : 0))); }
    else if (kind === 'gable') { T.poly([[x0 - 3, top + 24], [(x0 + x1) / 2, top - 8], [x1 + 3, top + 24]], (x, y) => at(Dp, 2.1 + (x > (x0 + x1) / 2 ? 0.7 : -0.2) + (((H - y) % 5 === 0) ? -0.5 : 0))); }
    else { for (let x = x0 - 1; x < x1 + 1; x++) for (let j = 0; j < 4; j++) T.px(x, top + 16 + j, at(Dp, j === 0 ? 4.4 : j === 3 ? 2 : 3.2)); farMerlons(T, x0, x1, top + 17, { base: 3.2, mw: 12, cw: 8, mh: 9 }); }
    if (i % 2 === 0) for (let k = 0; k < 2; k++) { const cx = x0 + 8 + k * (w - 24); for (let y = top - 10; y < top + 18; y++) for (let j = 0; j < 7; j++) T.px(cx + j, y, at(Dp, 3 + (j > 4 ? 1 : j < 1 ? -1 : 0))); for (let j = -1; j < 8; j++) T.px(cx + j, top - 11, at(Dp, 4.6)); }
    for (const wx of [x0 + 12, x0 + w - 22]) { for (let y = H - 62; y < H - 40; y++) for (let x = wx; x < wx + 9; x++) T.px(x, y, at(Dp, 0.8)); for (let x = wx - 1; x < wx + 10; x++) T.px(x, H - 63, at(Dp, 4.2)); } });
  pane(T, 134, H - 60, 9, 20, { t: 3 }); pane(T, 352, H - 36 - 22, 9, 18, { t: 2.2 }); mist(T, H - 60, H, { k: 1.5 }); foot(T, 6); return T; };

// 6: raised portcullis grids standing in a row of four gate pylons: each a gate passage 79 x 108 below and a tall slot above holding the raised grid's bars and teeth
export const slotRow = () => { const H = 256, T = new Tx(H); dusk(T, H, { cloud: 40, cs: 4 }); const y0 = H - 86;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.7, seed: 9, ch: 12, bw: 26 }); farMerlons(T, 0, W, y0 - 1, { base: 3.8 }); walkLine(T, y0 + 3, Dp, 3.5);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, x0 = cx - 54, x1 = cx + 54, top = H - 206;
    farWall(T, x0, x1, top, H, { R: Dp, base: 3.1, seed: 30 + k, ch: 12, bw: 22 }); for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 5; j++) T.px(x, top + j, at(Dp, j === 0 ? 4.4 : j === 4 ? 1.8 : 3.2 + (x > x1 - 3 ? 0.6 : 0)));
    farMerlons(T, x0 - 1, x1 + 1, top, { base: 3.2, mw: 14, cw: 9, mh: 10, off: 2 });
    archOpen(T, cx, H - 1, 79, 108, { fill: (x, y) => at(Dp, 0.4 + (H - y) / 108 * 0.7 + (x > cx + 34 ? 0.4 : 0)) });
    const sy0 = H - 190, sy1 = H - 130; for (let y = sy0; y < sy1; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, at(Dp, 0.3));
    for (const bx of [cx - 4, cx - 1, cx + 2]) for (let y = sy0 + 2; y < sy1 + 6; y++) T.px(bx, y, at(Ir, y > sy1 ? 2.8 - (y - sy1) * 0.2 : 2 + (bx > cx ? 0.8 : 0)));
    for (let y = sy0 + 10; y < sy1; y += 14) for (let x = cx - 5; x < cx + 5; x++) T.px(x, y, at(Ir, 2.6)); for (let x = cx - 7; x < cx + 7; x++) T.px(x, sy0 - 1, at(Dp, 4.6));
    farPennant(T, x1 - 12, top - 30, 12, 6, { ph: k, R: k % 2 ? Sk : Cp, base: k % 2 ? 3.4 : 1.8 }); }
  mist(T, y0 - 10, y0 + 20, { k: 1.4 }); foot(T, 8); return T; };

// 7: a machicolated parapet: the corbel course across the strip, a lamp pane under every fourth corbel gap, merlons above, the wall in shadow below
export const machParapet = () => { const H = 208, T = new Tx(H); dusk(T, H, { cloud: 50, cs: 6 }); const yc = H - 112;
  farWall(T, 0, W, yc + 9, H, { R: Dp, base: 3.2, seed: 13, ch: 12, bw: 26, line: 0.8 }); corbels(T, 0, W, yc, { R: Dp, base: 4.3, infill: true, pitch: 32, cw: 10, off: 4 });
  for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) T.px(x, yc - 3 + j, at(Dp, j === 0 ? 4.6 : j === 3 ? 1.6 : 3.6)); for (let x = 0; x < W; x++) for (let y = yc - 17; y < yc - 3; y++) T.px(x, y, at(Dp, 3.5 + (y % 6 === 0 ? -0.7 : 0) + (x % 32 === 0 ? -0.5 : 0)));
  farMerlons(T, 0, W, yc - 17, { base: 3.6, mw: 20, cw: 12, mh: 14, off: 6 });
  for (let x = 20; x < W; x += 64) { for (let y = yc + 24; y < yc + 30; y++) for (let i = 0; i < 3; i++) T.px(x + i, y, at(Ir, 2)); pane(T, x - 2, yc + 30, 7, 9, { t: 2.4 }); for (let j = 0; j < 40; j++) { const c = T.get(x + 1, yc + 40 + j); if (c >>> 24) T.px(x + 1, yc + 40 + j, lit(c, -0.6)); } }
  slitRows(T, [], [], 0); mist(T, yc - 30, yc + 10, { k: 1.6 }); foot(T, 6); return T; };

// 8: a pennant row on poles at dusk: poles 60 to 96 above a dark parapet, cloth red or slate blue, a long cloud band behind
export const pennantRow = () => { const H = 224, T = new Tx(H); dusk(T, H, { cloud: 120, cs: 7, bot: 5.6 }); cloudBand(T, 70, 30, { seed: 12, base: 1.6 }); const y0 = H - 84;
  farWall(T, 0, W, y0, H, { R: Dp, base: 2.6, seed: 15, ch: 12, bw: 26 }); farMerlons(T, 0, W, y0 - 1, { base: 2.7 }); walkLine(T, y0 + 3, Dp, 2.6);
  for (let k = 0; k < 8; k++) { const x = 20 + k * 64, h = 62 + (k * 37 % 5) * 9; for (let y = y0 - 14 - h; y < y0 - 12; y++) {} for (let y = y0 - 14 - h; y < y0 - 12 + 0; y++) T.px(x, y, at(Wd, 1.6)); for (let y = y0 - 12 - h; y < y0 - 1; y++) { T.px(x, y, at(Wd, 1.6)); T.px(x + 1, y, at(Wd, 2.4)); }
    T.px(x, y0 - 14 - h - 1, at(Ir, 3)); T.px(x + 1, y0 - 14 - h - 1, at(Ir, 3)); const blue = k % 3 === 1;
    for (let i = 1; i <= 30; i++) { const wv = Math.round(Math.sin(i * 0.3 + k) * 2.2 * i / 30), hh = Math.round(10 * (1 - i / 30 * 0.45)), tail = i > 24 ? i - 24 : 0; for (let j = tail; j < hh - tail; j++) T.px(x - i, y0 - 12 - h + wv + j, at(blue ? Sk : Cp, blue ? 3.4 + (j === tail ? 0.8 : 0) : 1.9 + (j === tail ? 0.8 : j > hh - 3 ? -0.7 : 0))); } }
  mist(T, y0 - 6, y0 + 20, { k: 1.4 }); foot(T, 6); return T; };

export const A = [
  { k: 'par_curtain_walk', title: 'Far curtain wall with a continuous wall-walk and merlons under haze', paint: curtainWalk },
  { k: 'par_square_towers', title: 'Curtain wall with square towers every 160', paint: squareTowers },
  { k: 'par_drum_march', title: 'The twelve-sided wall: drum towers marching off, value-banded', paint: drumMarch },
  { k: 'par_gatehouse_far', title: 'Gatehouse across the yard, twin lit slits, passage mouth 68 wide', paint: gatehouseFar },
  { k: 'par_roofline', title: 'Far barbican roofline of hip, gable and flat roofs, chimneys, a lit pane', paint: rolled(roofline, 9) },
  { k: 'par_slot_grids', title: 'Portcullis grids raised in a row of gate pylons', paint: slotRow },
  { k: 'par_mach_parapet', title: 'Machicolated parapet with lamp panes under it', paint: machParapet },
  { k: 'par_pennant_row', title: 'A pennant row on poles at dusk', paint: pennantRow },
];
