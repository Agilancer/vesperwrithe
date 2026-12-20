// Barbican parallax, part B: the tower stack, the moat wall over dark water, the inner wall with braziers, the winch-house gable, the far arcade of guard posts,
// stairs climbing a far wall, the moon over the battlement shadow, gate-passage mouths in a long wall.
import { ENV as E } from '../palette.mjs';
import { Tx, W, sky, moon, stars, cloudBand, farWall, farMerlons, slab, farSlit, drum, farPennant, pane, mist, foot, water, glint, slitRows, tn, fb, St, Dp, Ir, Wd, Ea, Fl, Gd, Cp, Sk, Cl, Mo, at, lit, hash, bayer, corbels, farColor, haze, ragMerlons } from './_parallax_kit.mjs';
const dusk = (T, H, o = {}) => { sky(T, H, { top: o.top ?? 0.8, bot: o.bot ?? 6.0, pow: o.pow ?? 1.0, y1: o.y1 ?? H * 0.6 }); if (o.cloud) cloudBand(T, o.cloud, 22, { seed: o.cs ?? 3, base: 2 }); };
const walkLine = (T, y, R = Dp, b = 3.6) => { for (let x = 0; x < W; x++) { T.px(x, y, at(R, b + 1.3)); T.px(x, y + 1, at(R, b + 0.4)); T.px(x, y + 2, at(R, b - 1.4)); } };
// an arched opening, w wide, h tall (round head), dark inside with a lit voussoir ring; fill(x, y) can override the interior
const archOpen = (T, cx, yb, w, h, o = {}) => { const hw = w / 2, spring = yb - h + hw; for (let y = yb - h - 7; y < yb; y++) for (let x = Math.floor(cx - hw - 7); x < cx + hw + 7; x++) { const dx = x + 0.5 - cx, dy = spring - (y + 0.5), r = dy > 0 ? Math.hypot(dx, dy) : Math.abs(dx);
    if (r <= hw) { T.px(x, y, o.fill ? o.fill(x, y) : at(Dp, 0.4 + (yb - y) / h * 0.7 + (x > cx + hw - 4 ? 0.4 : 0))); } else if (r <= hw + 7 && (dy > 0 || y < yb - 0)) { if (dy <= 0 && y >= spring) { T.px(x, y, at(Dp, 3.4 + (dx > 0 ? 0.8 : -0.4))); continue; } const ang = Math.atan2(Math.max(dy, 0), dx), seam = Math.abs(ang * 9 / Math.PI - Math.round(ang * 9 / Math.PI)) < 0.07; T.px(x, y, at(Dp, 3.7 + (seam ? -1.6 : 0) + (r < hw + 1.5 ? -1 : 0) + (dx > 0 ? 0.5 : 0))); } } };

// 9: a tower stack with arrow slits in rows: a back rank of paler towers behind a front rank, uneven heights, a lit pane in one
export const towerStack = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 44, cs: 14, y1: H * 0.5 });
  const back = [[10, 50, 190], [96, 44, 214], [200, 54, 176], [300, 46, 206], [398, 52, 188], [466, 38, 168]], front = [[56, 58, 150], [160, 52, 164], [264, 60, 144], [358, 50, 170], [436, 56, 152]];
  for (const [x, w, h] of back) { slab(T, x, x + w, H - h, H, { R: Dp, base: 4.0, mw: 12, cw: 8, mh: 10 }); for (let r = 0; r < 4; r++) for (const sx of [x + w * 0.3, x + w * 0.7]) { const sy = H - h + 36 + r * 38; if (sy < H - 20) farSlit(T, Math.round(sx), sy, 20, {}); } }
  mist(T, H - 130, H - 40, { k: 1.4, seed: 5 });
  for (const [x, w, h] of front) { slab(T, x, x + w, H - h, H, { R: Dp, base: 2.8, mw: 13, cw: 9, mh: 11 }); for (let r = 0; r < 3; r++) for (const sx of [x + w * 0.28, x + w * 0.72]) { const sy = H - h + 34 + r * 36; if (sy < H - 24) farSlit(T, Math.round(sx), sy, 22, { }); } }
  pane(T, 274, H - 102, 6, 11, { t: 2.8 }); pane(T, 74, H - 100, 6, 11, { t: 2.2 });
  mist(T, H - 40, H, { k: 1.3 }); foot(T, 8); return T; };

// 10: the moat wall seen across a dark water band: a retaining wall with lamp panes on its coping, their glints laid on the water below
export const moatWall = () => { const H = 208, T = new Tx(H); dusk(T, H, { cloud: 60, cs: 16, y1: H * 0.55 }); const wy0 = H - 94, wy1 = H - 50;
  farWall(T, 0, W, H - 140, wy1, { R: Dp, base: 3.3, seed: 31, ch: 12, bw: 26 }); farMerlons(T, 0, W, H - 141, { base: 3.4, mw: 22, cw: 12, mh: 12 }); walkLine(T, H - 137, Dp, 3.2);
  farWall(T, 0, W, wy0, wy1, { R: Dp, base: 2.9, seed: 33, ch: 11, bw: 32, line: 1.0 }); for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) T.px(x, wy0 + j, at(Dp, j === 0 ? 4.3 : j === 1 ? 3.6 : 2.4));
  for (let k = 0; k < 6; k++) { const x = 30 + k * 85; for (let y = wy0 - 16; y < wy0 + 1; y++) T.px(x, y, at(Ir, 1.6)); pane(T, x - 3, wy0 - 24, 7, 8, { t: 2.8 }); }
  water(T, wy1, H, { R: Dp, base: 1.4, glint: 1.2 }); for (let k = 0; k < 6; k++) glint(T, 30 + k * 85, wy1 + 3, 5, Gd);
  for (let x = 0; x < W; x++) T.px(x, wy1, at(Dp, 0.3)); mist(T, wy1 - 12, wy1 + 8, { k: 1.4 }); foot(T, 4); return T; };

// 11: the inner wall of the yard seen across it, against the room's own night (no sky in the strip): the wall-walk's merlons with a few
// gone, a square turret under a pyramid of slates with a lit window, the taller crenellated stair tower, a bartizan corbelled out at the
// corner; three iron braziers burning low behind the merlons at uneven steps, the merlons beside them catching it. Flat bands, no dither.
export const innerBraziers = () => { const H = 224, T = new Tx(H), y0 = H - 118;
  const tower = (x0, x1, top, b, o = {}) => { farWall(T, x0, x1, top, H, { R: Dp, base: b, seed: o.seed ?? 44, ch: 12, bw: 22, vary: 0.5 });
    for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 4; j++) T.px(x, top + j, at(Dp, b + (j === 0 ? 1.3 : j === 3 ? -1.6 : 0.2) + (x >= x1 ? 0.8 : 0))); };
  // the square turret and its slate pyramid, a lit window under the eave
  tower(148, 194, 54, 3, { seed: 45 });
  for (let y = 22; y < 54; y++) { const q = (y - 22) / 32, hw = Math.round(27 * q); for (let x = 171 - hw; x < 171 + hw; x++) { const lt = x >= 171 + Math.round(hw * 0.2); let t = (lt ? 3.6 : 2.2) + ((54 - y) % 4 === 0 ? -0.9 : 0); if (x === 171 + hw - 1) t = 4.7; T.px(x, y, at(Dp, t)); } }
  // the finial, seated on the apex in a collar
  for (let j = 0; j < 7; j++) T.px(171, 22 - j, at(Ir, j > 4 ? 3 : 2)); for (let i = -1; i <= 1; i++) T.px(171 + i, 22, at(Ir, i > 0 ? 2.6 : 1.6));
  for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) T.px(176 + i, 66 + j, at(Gd, j < 3 ? 2.6 : i > 3 ? 1.4 : 2));
  for (let j = 0; j < 10; j++) T.px(178, 66 + j, at(Dp, 1));
  // the stair tower, taller, crenellated, two slits stepping up it
  tower(332, 390, 36, 3.2, { seed: 46 });
  for (let x = 331; x < 391; x += 9) for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) T.px(x + i, 28 + j, at(Dp, 3.2 + (j === 0 ? 1.2 : 0) + (i === 5 ? 1 : i === 0 ? -0.8 : 0)));
  for (const [x, y] of [[346, 60], [372, 88], [352, 118]]) for (let j = 0; j < 13; j++) { T.px(x, y + j, at(Dp, 0)); T.px(x + 1, y + j, at(Dp, 0.8)); }
  // the wall, its walk and string course, merlons with gaps
  farWall(T, 0, W, y0, H, { R: Dp, base: 2.9, seed: 41, ch: 12, bw: 32, vary: 0.5 });
  for (let x = 0; x < W; x++) { T.px(x, y0, at(Dp, 4)); T.px(x, y0 + 4, at(Dp, 3.8)); T.px(x, y0 + 5, at(Dp, 1.6)); }
  // (their faces a half step over the wall's: they stand up into the light off the sky)
  ragMerlons(T, 0, 146, y0, { b: 3.6, seed: 71, loss: 0.1 }); ragMerlons(T, 196, 330, y0, { b: 3.6, seed: 72, loss: 0.16 }); ragMerlons(T, 392, W, y0, { b: 3.6, seed: 73, loss: 0.1 });
  // the bartizan at the corner: a round turret corbelled out of the wall-head, a cone over it
  { const cx = 470, r = 13, top = y0 - 26;
    // the corbel under it: a solid cone of four courses stepping in to a point on the wall, lit on its east side
    for (let n = 0; n < 5; n++) { const hw = r - n * 3; for (let x = cx - hw; x < cx + hw; x++) for (let j = 0; j < 3; j++) T.px(x, y0 + 2 + n * 3 + j, at(Dp, j === 2 ? 1.4 : x > cx + hw - 4 ? 3.6 : x < cx - hw + 3 ? 1.8 : 2.6)); }
    for (let y = top; y < y0 + 2; y++) for (let x = cx - r; x < cx + r; x++) { const u = (x + 0.5 - cx) / r; T.px(x, y, at(Dp, (u < -0.4 ? 2.2 : u > 0.5 ? 3.9 : 3) + ((y0 - y) % 10 === 0 ? -0.8 : 0))); }
    for (let y = top - 20; y < top; y++) { const hw = Math.max(1, Math.round((r + 2) * (y - (top - 20)) / 20)); for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(Dp, x >= cx + Math.round(hw * 0.2) ? (x === cx + hw - 1 ? 4.7 : 3.6) : 2.2)); }
    for (let j = 0; j < 4; j++) T.px(cx, top - 20 - j, at(Ir, j === 3 ? 3 : 2));
    for (let j = 0; j < 8; j++) T.px(cx + 3, top + 6 + j, at(Dp, 0)); }
  // three braziers burning behind the merlons, each a basket on its post: a white-hot core in the coals (it has to carry through the
  // room's dimming of this layer), and the faces of the merlons either side that look toward it warmed
  const LS = E.lampstone;
  for (const [bx, s] of [[64, 1], [262, 2], [432, 3]]) {
    for (const [dx, dir] of [[-1, -1], [1, 1]]) for (let k = 2; k < 16; k++) { const x = bx + dir * k, c = T.get(x, y0 - 3), n = T.get(x + dir, y0 - 3);
      if (!(c >>> 24) || (n >>> 24 && dir < 0)) continue;
      // a warm patch on the face that looks toward the fire, 2-3 px into it and short of its top and foot (a 1 px line read as a seam)
      for (let j = 2; j < 7; j++) if (T.get(x, y0 - j) >>> 24 && !(T.get(x - dir, y0 - j) >>> 24)) for (let i = 0; i < (k < 9 && j > 2 && j < 6 ? 3 : 2); i++)
        if (T.get(x + dir * i, y0 - j) >>> 24) T.px(x + dir * i, y0 - j, at(LS, (k < 9 ? 4 : 3) - (i > 1 ? 1 : 0))); }
    // and a patch of it on the walk round the brazier's foot
    for (let i = -7; i <= 7; i++) for (let j = 0; j < 2; j++) if (T.get(bx + i, y0 + j) >>> 24 && (j === 0 || Math.abs(i) < 5)) T.px(bx + i, y0 + j, at(LS, (Math.abs(i) < 4 ? 3.4 : 2.6) - j));
    for (let y = y0 - 14; y < y0; y++) T.px(bx, y, at(Ir, 1.4)), T.px(bx + 1, y, at(Ir, 2.4));   // the post stands on the walk
    for (let j = 0; j < 5; j++) for (let i = -5 + j; i <= 5 - j + 1; i++) T.px(bx + i, y0 - 19 + j, at(Ir, j === 0 ? 3.4 : 1.6 + (i > 1 ? 0.8 : 0)));
    for (let j = 0; j < 4 + (s & 1); j++) { const hw = Math.max(0, 3 - j); for (let i = -hw; i <= hw; i++) T.px(bx + i, y0 - 20 - j, at(Fl, j < 1 ? 2.4 : j < 3 ? 3 : 2.2)); }
    for (let i = -1; i <= 1; i++) { T.px(bx + i, y0 - 21, Fl[5]); T.px(bx + i, y0 - 22, Fl[4]); } T.px(bx, y0 - 23, Fl[4]); }
  // arrow slits in one row along the wall, at uneven steps
  for (const x of [26, 112, 222, 300, 412, 494]) for (let j = 0; j < 16; j++) { T.px(x, y0 + 50 + j, at(Dp, 0)); T.px(x + 1, y0 + 50 + j, at(Dp, 0.8)); }
  haze(T, H - 40, H, { k: 1.4, seed: 12 }); foot(T, 6); return T; };

// 12: the winch-house gable: a gable wall 150 wide with the great round-headed drum window (52 wide, 70 tall) lit warm, the drum's spokes in it; a doorway 68 tall under it
export const winchGable = () => { const H = 256, T = new Tx(H); dusk(T, H, { cloud: 50, cs: 20, y1: H * 0.5 }); const cx = 256, y0 = H - 96;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.6, seed: 51, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 3.7 }); walkLine(T, y0 + 3, Dp, 3.4);
  const gx0 = cx - 80, gx1 = cx + 80, eave = H - 140, rise = 60; farWall(T, gx0, gx1, eave, H, { R: Dp, base: 3.0, seed: 52, ch: 12, bw: 32 });
  T.poly([[gx0 - 3, eave], [cx, eave - rise], [gx1 + 3, eave]], (x, y) => farColor(x, y, eave, { R: Dp, base: 3.0, seed: 52, bw: 32 })); for (let k = 0; k <= rise; k++) { const xl = Math.round(gx0 - 3 + (cx - gx0 + 3) * k / rise), xr = Math.round(gx1 + 3 - (gx1 + 3 - cx) * k / rise); T.px(xl, eave - k, at(Dp, 4)); T.px(xr, eave - k, at(Dp, 4.8)); T.px(xr - 1, eave - k, at(Dp, 4)); }
  farWall(T, gx0 - 6, gx1 + 6, eave, eave + 5, { R: Dp, base: 3.8 });
  const wy1 = H - 96, ww = 52, wh = 70; archOpen(T, cx, wy1, ww, wh, { fill: (x, y) => { const q = (y - (wy1 - wh)) / wh, dx = x + 0.5 - cx; let t = 0.3 + q * 1.4; const dyc = y - (wy1 - 30), d = Math.hypot(dx, dyc); if (Math.abs(d - 20) < 1.1 || (d < 22 && (Math.floor((Math.atan2(dyc, dx) + 3.1416) / 0.785) & 1) && Math.abs(dyc) + Math.abs(dx) > 5 && d > 5 && false)) return at(Ir, 2.4); if (d < 5) return at(Ir, 2.8 + (dx > 0 ? 0.8 : 0)); for (let a = 0; a < 6; a++) { const ang = a * Math.PI / 6 + 0.25, ex = Math.cos(ang), ey = Math.sin(ang), t2 = Math.abs(dx * ey - dyc * ex); if (t2 < 1.1 && d < 20) return at(Ir, 2 + (ex * dx + ey * dyc > 0 ? 0.6 : 0)); } return at(Gd, t * 0.9 + 0.2); } });
  archOpen(T, cx, H - 1, 42, 68, {}); for (let x = cx - 30; x < cx + 30; x++) T.px(x, H - 74, at(Dp, 4.3)); slitRows(T, [gx0 + 18, gx1 - 18], [H - 60], 22, {});
  mist(T, y0 - 10, y0 + 18, { k: 1.2 }); foot(T, 6); return T; };

// 13: the yard's far arcade of guard posts: eight round arches 48 wide x 72 tall on 16 piers, a bench in each bay, one bay lit, a flat parapet over
export const guardArcadeFar = () => { const H = 196, T = new Tx(H); dusk(T, H, { cloud: 36, cs: 22, y1: H * 0.5 }); const top = H - 112;
  farWall(T, 0, W, top, H, { R: Dp, base: 3.4, seed: 61, ch: 12, bw: 32 }); for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) T.px(x, top + j, at(Dp, j === 0 ? 4.7 : j === 4 ? 1.9 : 3.8)); farMerlons(T, 0, W, top - 1, { base: 3.4, mw: 24, cw: 12, mh: 10 });
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archOpen(T, cx, H - 8, 40, 72, { fill: (x, y) => { const q = (y - (H - 80)) / 72; if (k === 3) return at(Gd, 0.8 + q * 1.3 - (Math.abs(x - cx) > 15 ? 0.6 : 0)); return at(Dp, 0.4 + q * 0.5); } });
    for (let i = -14; i < 14; i++) for (let j = 0; j < 3; j++) T.px(cx + i, H - 28 + j, at(k === 3 ? Dp : Dp, j === 0 ? 3.6 : 1.4)); for (const lx of [cx - 11, cx + 9]) for (let y = H - 25; y < H - 8; y++) T.px(lx, y, at(Dp, 1.6)); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) T.px(x, H - 8 + j, at(Dp, j === 0 ? 4 : 2.6 - j * 0.1)); mist(T, top - 8, top + 18, { k: 1.2 }); foot(T, 6); return T; };

// 14: stairs and wall-walk steps climbing a far wall: the wall walks at 94, a flight of 4 treads (16 x 16) goes up to 158, runs level, and a flight comes down again
export const stairWall = () => { const H = 256, T = new Tx(H), lo = 94, hi = 158;
  dusk(T, H, { cloud: 80, cs: 24, y1: H * 0.55 });
  const prof = (x) => { const m = ((x % W) + W) % W; if (m < 96) return lo; if (m < 160) return lo + Math.floor((m - 96) / 16 + 1) * 16; if (m < 352) return hi; if (m < 416) return hi - Math.floor((m - 352) / 16 + 1) * 16; return lo; };
  for (let x = 0; x < W; x++) { const h = Math.min(prof(x), 160), top = H - h; for (let y = top; y < H; y++) T.px(x, y, farColor(x, y, H, { R: Dp, base: 3.2 + (h > 120 ? -0.3 : 0.2), seed: 71, ch: 12, bw: 32 })); }
  for (let x = 0; x < W; x++) { const top = H - prof(x); T.px(x, top, at(Dp, 5)); T.px(x, top + 1, at(Dp, 4)); }
  farMerlons(T, 0, 96, H - lo - 2, { base: 3.4, off: 4 }); farMerlons(T, 160, 352, H - hi - 2, { base: 3.0, off: 6 }); farMerlons(T, 416, W, H - lo - 2, { base: 3.4, off: 2 });
  for (const [x0, up] of [[96, 1], [352, -1]]) for (let k = 0; k < 4; k++) { const xx = x0 + k * 16, h = (up > 0 ? lo + (k + 1) * 16 : hi - (k + 1) * 16); for (let i = 0; i < 16; i++) for (let j = 0; j < 14; j++) T.px(xx + i, H - h - 14 + j, at(Dp, 3.2 + (j === 0 ? 1.5 : j > 11 ? -1 : 0) + (i === 15 ? 0.6 : 0))); }
  for (let x = 100; x < 160; x++) {} archOpen(T, 40, H - 2, 38, 70, {}); archOpen(T, 448 + 0, H - 2, 38, 70, {}); slitRows(T, [220, 280], [H - 86], 22, {});
  mist(T, H - 190, H - 140, { k: 1.4 }); mist(T, H - 40, H, { k: 1.2 }); foot(T, 6); return T; };

// 15: the moon over a battlement shadow: a big moon (r 24) with halo and drifting cloud, stars, the far wall faint, the near battlement a dark band with merlons
export const moonBattlement = () => { const H = 200, T = new Tx(H); sky(T, H, { top: 0.6, bot: 5.4, pow: 1.1, y1: H * 0.72 }); stars(T, 6, 100, 46, 5); moon(T, 340, 66, 24, { halo: 70 }); cloudBand(T, 96, 20, { seed: 26, base: 1.8 }); cloudBand(T, 52, 12, { seed: 29, base: 1.6 });
  farWall(T, 0, W, H - 74, H, { R: Dp, base: 3.6, seed: 81, ch: 12, bw: 32 }); farMerlons(T, 0, W, H - 75, { base: 3.7, mw: 20, cw: 12 }); mist(T, H - 90, H - 56, { k: 1.5 });
  for (let x = 0; x < W; x++) for (let y = H - 44; y < H; y++) T.px(x, y, at(Dp, 0.8 + (y - H + 44) * 0.01)); for (let x = 0; x < W; x += 56) for (let i = 0; i < 34; i++) for (let j = 0; j < 14; j++) T.px(x + 8 + i, H - 56 + j, at(Dp, 0.8 + (j === 0 ? 3.2 : 0) + (i >= 32 ? 1 : 0)));
  for (let x = 0; x < W; x++) T.px(x, H - 44, at(Dp, 3.4)); foot(T, 4); return T; };

// 16: dark gate-passage mouths in a long wall: three arches 56 wide x 82 tall, two black and one lit warm from within, wall-walk and merlons over
export const gateMouths = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 48, cs: 28, y1: H * 0.5 }); const y0 = H - 138;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.3, seed: 91, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 3.4, mw: 20, cw: 12 }); walkLine(T, y0 + 3, Dp, 3.2); 
  [60, 256, 452].forEach((cx, i) => { 
    archOpen(T, cx, H - 1, 79, 108, { fill: (x, y) => { const q = (y - (H - 108)) / 108, dx = Math.abs(x - cx); if (i === 1) { return at(Gd, 0.5 + q * 1.2 - (dx > 22 ? 0.7 : 0)); } return at(Dp, 0.2 + q * 0.6); } });
  });
  mist(T, y0 - 8, y0 + 18, { k: 1.2 }); foot(T, 6); return T; };

export const B = [
  { k: 'par_tower_stack', title: 'Tower stack with arrow slits in rows, two ranks', paint: towerStack },
  { k: 'par_moat_wall', title: 'The moat wall across a dark water band with lamp glints', paint: moatWall },
  { k: 'par_inner_braziers', title: 'The inner wall at dusk with a few dim brazier embers', paint: innerBraziers },
  { k: 'par_winch_gable', title: 'A winch-house gable with its great drum window', paint: winchGable },
  { k: 'par_guard_arcade', title: "The yard's far arcade of guard posts", paint: guardArcadeFar },
  { k: 'par_stair_wall', title: 'Stair-and-wall-walk steps climbing a far wall', paint: stairWall },
  { k: 'par_moon_battlement', title: 'A battlement shadow band with the moon above', paint: moonBattlement },
  { k: 'par_gate_mouths', title: 'Dark gate-passage mouths in a long wall, one lit', paint: gateMouths },
];
