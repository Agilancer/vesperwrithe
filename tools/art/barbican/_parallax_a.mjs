// Barbican parallax, part A: far curtain walls, tower rows, the gatehouse across the yard, roofline, raised grids, machicolated parapet, pennant row.
import { Tx, W, sky, moon, stars, cloudBand, farWall, farMerlons, slab, farSlit, drum, farPennant, pane, mist, foot, slitRows, tn, fb, St, Dp, Ir, Wd, Ea, Gd, Cp, Sk, Cl, at, lit, hash, corbels, string, farColor } from './_parallax_kit.mjs';
const dusk = (T, H, o = {}) => { sky(T, H, { top: o.top ?? 0.8, bot: o.bot ?? 6.0, pow: o.pow ?? 1.0, y1: o.y1 ?? H * 0.6 }); if (o.cloud) cloudBand(T, o.cloud, 22, { seed: o.cs ?? 3, base: 2 }); };
// the walk-gutter line under the merlons and a lit string course
const walkLine = (T, y, R = Dp, b = 3.6) => { for (let x = 0; x < W; x++) { T.px(x, y, at(R, b + 1.3)); T.px(x, y + 1, at(R, b + 0.4)); T.px(x, y + 2, at(R, b - 1.4)); } };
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

// 3: the twelve-sided wall's drum towers marching off: flat, value-banded, four to the strip, the curtain between
export const drumMarch = () => { const H = 224, T = new Tx(H); dusk(T, H, { cloud: 56, cs: 9, top: 0.5, bot: 5.4 }); const y0 = H - 92;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.8, seed: 6, ch: 12, bw: 26, line: 0.6 }); farMerlons(T, 0, W, y0 - 1, { base: 3.9 }); walkLine(T, y0 + 3, Dp, 3.6);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; drum(T, cx, 30, H - 160, H, { R: Dp, base: 3.1 }); farSlit(T, cx - 10, H - 104, 24, {}); farSlit(T, cx + 12, H - 130, 24, {}); if (k === 2) pane(T, cx - 3, H - 150, 5, 9, { t: 2.8 }); }
  mist(T, y0 - 8, y0 + 24, { k: 1.8, seed: 8 }); mist(T, H - 36, H, { k: 1.2 }); foot(T, 6); return T; };

// 4: the gatehouse across the yard: twin slab towers with twin lit slits at their heads, a passage mouth 68 wide x 82 tall under a flat head, wall running off both sides
export const gatehouseFar = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 54, cs: 2 }); const y0 = H - 96, cx = 256;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.8, seed: 7, ch: 12, bw: 26 }); farMerlons(T, 0, W, y0 - 1, { base: 3.9 }); walkLine(T, y0 + 3, Dp, 3.6); mist(T, y0 - 10, y0 + 20, { k: 1.4 });
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - 100 : cx + 40; slab(T, x0, x0 + 60, H - 200, H, { R: Dp, base: 3.0, slits: [[x0 + 16, H - 130, 24], [x0 + 44, H - 130, 24], [x0 + 30, H - 70, 24]] });
    farSlit(T, x0 + 18, H - 172, 20, { lit: true }); farSlit(T, x0 + 42, H - 172, 20, { lit: true }); }
  farWall(T, cx - 40, cx + 40, H - 150, H, { R: Dp, base: 3.2, seed: 11 }); for (let x = cx - 42; x < cx + 42; x++) for (let j = 0; j < 4; j++) T.px(x, H - 152 + j, at(Dp, j === 0 ? 4.6 : j === 3 ? 2 : 3.4)); farMerlons(T, cx - 41, cx + 41, H - 151, { base: 3.2, mw: 14, cw: 9, mh: 10, off: 3 });
  for (let y = H - 84; y < H; y++) for (let x = cx - 34; x < cx + 34; x++) T.px(x, y, at(Dp, 0.5 + (y - H + 84) / 84 * 0.4 + (x > cx + 30 ? 0.5 : 0)));
  for (let x = cx - 40; x < cx + 40; x++) for (let j = 0; j < 4; j++) T.px(x, H - 90 + j, at(Dp, j === 0 ? 4.6 : 2.0)); for (const bx of [cx - 40, cx + 34]) for (let y = H - 90; y < H; y++) for (let i = 0; i < 6; i++) T.px(bx + i, y, at(Dp, 3.2 + (i > 3 ? 0.9 : -0.2)));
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

// 6: raised portcullis grids standing in a row of four gate pylons: a tall slot with the grid's bars and teeth, an arch mouth 68 x 80 below
export const slotRow = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 40, cs: 4 }); const y0 = H - 86;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.7, seed: 9, ch: 12, bw: 26 }); farMerlons(T, 0, W, y0 - 1, { base: 3.8 }); walkLine(T, y0 + 3, Dp, 3.5);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, x0 = cx - 34, x1 = cx + 34;
    farWall(T, x0, x1, H - 190, H, { R: Dp, base: 3.1, seed: 30 + k, ch: 12, bw: 22 }); for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 5; j++) T.px(x, H - 190 + j, at(Dp, j === 0 ? 4.4 : j === 4 ? 1.8 : 3.2 + (x > x1 - 3 ? 0.6 : 0)));
    // the arch mouth 68 wide x 82 tall (round head), dark
    for (let y = H - 82; y < H; y++) for (let x = cx - 24; x < cx + 24; x++) { const dy = (H - 82 + 24) - y, dx = x + 0.5 - cx; if (dy > 0 && dx * dx + dy * dy > 24 * 24) continue; T.px(x, y, at(Dp, 0.4 + (H - y) / 82 * 0.6 + (x > cx + 20 ? 0.4 : 0))); }
    for (let a = 0; a <= 14; a++) { const th = Math.PI * a / 14; for (let r = 24; r < 30; r++) T.px(Math.round(cx + Math.cos(th) * r), Math.round(H - 82 + 24 - Math.sin(th) * r), at(Dp, 4 - (a === 7 ? 1.4 : 0) - (r === 24 ? 0.8 : 0))); }
    // the slot above, 12 wide, with the raised grid inside: vertical bars, cross-bars, teeth pointing down
    const sy0 = H - 176, sy1 = H - 116; for (let y = sy0; y < sy1; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, at(Dp, 0.3));
    for (const bx of [cx - 4, cx - 1, cx + 2]) for (let y = sy0 + 2; y < sy1 + 6; y++) T.px(bx, y, at(Ir, y > sy1 ? 2.8 - (y - sy1) * 0.2 : 2 + (bx > cx ? 0.8 : 0)));
    for (let y = sy0 + 10; y < sy1; y += 14) for (let x = cx - 5; x < cx + 5; x++) T.px(x, y, at(Ir, 2.6)); for (let x = cx - 7; x < cx + 7; x++) { T.px(x, sy0 - 1, at(Dp, 4.6)); }
    farPennant(T, cx + 20, H - 190 - 30, 12, 6, { ph: k, R: k % 2 ? Sk : Cp, base: k % 2 ? 3.4 : 1.8 }); }
  mist(T, y0 - 10, y0 + 20, { k: 1.4 }); foot(T, 8); return T; };

// 7: a machicolated parapet: the corbel course across the strip, a lamp pane under every fourth corbel gap, merlons above, the wall in shadow below
export const machParapet = () => { const H = 208, T = new Tx(H); dusk(T, H, { cloud: 50, cs: 6 }); const yc = H - 112;
  farWall(T, 0, W, yc + 9, H, { R: Dp, base: 3.2, seed: 13, ch: 12, bw: 26, line: 0.8 }); corbels(T, 0, W, yc, { R: Dp, base: 3.4, holes: true, pitch: 32, cw: 12, off: 4 });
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
  { k: 'par_roofline', title: 'Far barbican roofline of hip, gable and flat roofs, chimneys, a lit pane', paint: roofline },
  { k: 'par_slot_grids', title: 'Portcullis grids raised in a row of gate pylons', paint: slotRow },
  { k: 'par_mach_parapet', title: 'Machicolated parapet with lamp panes under it', paint: machParapet },
  { k: 'par_pennant_row', title: 'A pennant row on poles at dusk', paint: pennantRow },
];
