// THE MARBLE CLOISTER: bgobj roster (30; foot at bottom centre; sized for a court of 288 to 336: a doorway is 72, a basin 110)
//  1 rose_window        200x250  a great rose of twelve lights and trefoil cusps in a round-headed gable, a lily on the hub, a base of quatrefoil panels
//  2 weeping_muse       130x250  a veiled draped woman, 176 tall on a stepped plinth, hand to cheek, a lily held down at her side
//  3 ruined_arcade      400x200  five bays of a ruined arcade: three arches stand, one is half gone, a pier stump; ivy and a fig
//  4 tiered_fountain    150x210  a three-tier fountain: basin 110 wide, a stem, a tazza, a finial with jets and falling water
//  5 mausoleum_front    230x230  a pedimented temple front: two columns, bronze doors 72 tall, steps, urns on the angles
//  6 bell_tower         120x360  a campanile of five storeys, belfry with three hung bells, a pyramid cap and a weathered gilt bell
//  7 wall_dial          130x200  a vertical sundial in an aedicule with a motto band and a bronze gnomon
//  8 rose_arbour        190x230  a round-headed arbour of timber over marble piers, climbing roses red and white, a bench beneath
//  9 marble_stair       340x150  a broad flight of nine marble steps between cheek walls with urned newels, a balustrade above
// 10 chapter_portal     220x240  a Romanesque portal of five orders on shafts, a tympanum of the lilies and a bell, a bronze door pair
import { mk, puff, P, Ee, bar, fillP, slab, vase, pediment, steps, carve, col, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Cl, Wt, Wx, lancet, roundArch, ring, shaft, plinth, cornice, quarry, flame, lit, pool, shade, marble, veins, foilP, crown, ivy, balusters, figure, paste, garden, bellBig, lily, bell, raceme, sprig, water, brighten } from './_bgobj_kit.mjs';
const R_ = E.marble;

export function roseWindow() { return mk(256, (T, cx) => { const FL = 252, cy = 112, hw = 98;
  // the gable wall and its round-headed frame
  const open = roundArch(cx, cy + 6, hw); for (let y = cy - hw - 12; y < FL; y++) for (let x = cx - hw - 12; x <= cx + hw + 12; x++) if (roundArch(cx, cy + 6, hw, 12)(x, y) || (y >= cy + 6 && Math.abs(x - cx) < hw + 12)) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 4); let t = 3.4 + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > cx + 70 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; T.px(x, y, at(Mb, t)); }
  ring(T, 'round', cx, cy + 6, hw, 8, cy + 6, Mb, 4.4, { seed: 400, n: 12 });
  // the rose: stone ring, twelve wedge lights separated by spokes with trefoil heads, a lily on the hub
  const RR = 78; T.ellipse(cx, cy, RR + 5, RR + 5, (x, y, u, v) => at(Mb, 4.6 + (u * 0.5 - v * 0.7 > 0.4 ? 0.6 : -0.5)));
  const glass = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r > RR || r < 14) return null; const a = Math.atan2(dy, dx), k = Math.floor(((a + Math.PI) / (2 * Math.PI)) * 12), fr = (((a + Math.PI) / (2 * Math.PI)) * 12) % 1; if (fr < 0.07 || fr > 0.93 || r > RR - 3) return at(Mb, 4 + (x > cx ? 0.4 : -0.3)); if (r > 56 && r < 62) return at(Mb, 3.6); const q = (x + y) % 6 === 0 || ((x - y) % 6 + 6) % 6 === 0; if (q) return at(E.iron, 1); let t = 1.7 + (x > cx ? 0.7 : 0) + (hash(x >> 2, y >> 2, k) > 0.8 ? 0.5 : 0); const R2 = k % 6 === 1 ? E.glassG : k % 6 === 4 ? E.glassV : E.glass; return at(R2, k % 6 === 1 || k % 6 === 4 ? 1.4 + (x > cx ? 0.5 : 0) : t); };
  fillP(T, (x, y) => !!glass(x, y), cx - RR, cy - RR, cx + RR + 1, cy + RR + 1, glass);
  for (let k = 0; k < 12; k++) { const a = (k + 0.5) * Math.PI / 6 - Math.PI, fx = Math.round(cx + Math.cos(a) * 66), fy = Math.round(cy + Math.sin(a) * 66); fillP(T, foilP(fx, fy, 7, 3, a + Math.PI), fx - 9, fy - 9, fx + 10, fy + 10, (x, y) => at(Mb, 2.4 + (x > fx ? 0.4 : 0))); }
  T.ellipse(cx, cy, 16, 16, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 0.6 : -0.5))); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 - Math.PI / 2; for (let t = 2; t < 12; t++) { const w = Math.max(0, 3 - Math.floor(t / 4)); for (let q = -w; q <= w; q++) T.px(Math.round(cx + Math.cos(a) * t - Math.sin(a) * q), Math.round(cy + Math.sin(a) * t + Math.cos(a) * q), at(E.glassG, 1.4 + (q > 0 ? 0.8 : 0))); } }
  // the base: a sill and three quatrefoil panels
  for (let x = cx - hw - 12; x <= cx + hw + 12; x++) { T.px(x, cy + 90, at(Mb, 5.2)); T.px(x, cy + 91, at(Mb, 4)); T.px(x, cy + 92, at(Mb, 1.8)); }
  for (let k = 0; k < 3; k++) { const px = cx - 64 + k * 64; carve(T, foilP(px, cy + 118, 14, 4, Math.PI / 4), px - 16, cy + 100, px + 17, cy + 136, 3.4); }
  ivy(T, cx + 40, cy + 30, cx + 110, cy + 140, { seed: 5, dens: 0.8 }); brighten(T, 0); }); }

export function weepingMuse() { return mk(256, (T, cx) => { const FL = 252, PL = 66, y0 = FL - PL;
  // plinth: two steps, a die with a carved lily band, a cornice
  slab(T, cx - 56, FL - 10, 112, 10, 3.2, 10); slab(T, cx - 48, FL - 20, 96, 10, 3.5); slab(T, cx - 38, FL - 58, 76, 38, 3.7, 12); slab(T, cx - 44, FL - 66, 88, 8, 4);
  for (let i = -2; i <= 2; i++) lily(T, cx + i * 14, FL - 30, 14, i % 2 ? 1 : 0, Mb, 4.8, { seed: i }); for (let x = cx - 30; x < cx + 31; x++) T.px(x, FL - 46, at(Mb, 2.4));
  const R = Mb, B = 4.4, yb = y0;
  const fold = (X, Y) => { const q = ((X - cx + 80) % 11) / 11, s = Math.sin((Y + X * 0.2) / 14); return (q < 0.18 ? -1.4 : q > 0.7 ? 0.5 : 0) + (s > 0.8 ? -0.3 : 0); };
  // robe: hem on the plinth, a hip thrust to the left, the free knee pushing the cloth to the right
  puff(T, [P([[cx - 40, yb], [cx + 42, yb], [cx + 34, yb - 40], [cx + 28, yb - 86], [cx + 24, yb - 126], [cx - 22, yb - 126], [cx - 26, yb - 90], [cx - 34, yb - 44]])], R, B, { r: 7, tone: fold });
  puff(T, [P([[cx + 4, yb - 6], [cx + 40, yb - 12], [cx + 30, yb - 50], [cx + 10, yb - 60]])], R, B + 0.3, { r: 5, tone: (X, Y) => fold(X, Y) * 0.8 });
  // the mantle over the shoulders and across the chest; the near arm falls to the left holding the lily's stem
  puff(T, [P([[cx - 26, yb - 128], [cx + 26, yb - 128], [cx + 26, yb - 104], [cx + 8, yb - 78], [cx - 10, yb - 92], [cx - 30, yb - 98]])], R, B - 0.2, { r: 5, tone: (X, Y) => ((X - cx + Y) % 12 < 2 ? -1.2 : 0) });
  puff(T, [bar(cx - 24, yb - 124, cx - 36, yb - 96, 11), bar(cx - 36, yb - 96, cx - 34, yb - 68, 9)], R, B + 0.2, { r: 4 });
  puff(T, [Ee(cx - 34, yb - 63, 5, 6)], R, B + 0.4, { r: 3 });
  // the raised arm: elbow out, the hand laid against the bowed cheek
  puff(T, [bar(cx + 22, yb - 124, cx + 38, yb - 108, 10), bar(cx + 38, yb - 108, cx + 14, yb - 140, 9)], R, B + 0.2, { r: 4 }); puff(T, [Ee(cx + 12, yb - 143, 5, 5)], R, B + 0.5, { r: 3 });
  // the head: bowed to the right, veiled, the cowl falling to the shoulders
  puff(T, [Ee(cx + 2, yb - 150, 10, 12), P([[cx - 8, yb - 144], [cx + 12, yb - 144], [cx + 6, yb - 134], [cx - 2, yb - 134]])], R, B + 0.4, { r: 6 });
  puff(T, [P([[cx - 14, yb - 126], [cx - 11, yb - 152], [cx - 2, yb - 162], [cx + 10, yb - 160], [cx + 16, yb - 150], [cx + 22, yb - 126], [cx + 6, yb - 118]])], R, B - 0.6, { r: 5, tone: (X, Y) => (Y < yb - 130 && ((X - cx) % 9) < 2 ? -1 : 0) });
  T.rect(cx + 2, yb - 150, 7, 7, at(R, B + 0.6)); T.rect(cx + 4, yb - 150, 2, 1, at(R, B - 2)); T.rect(cx + 8, yb - 149, 2, 1, at(R, B - 2)); T.rect(cx + 5, yb - 145, 3, 1, at(R, B - 1.4));
  // the lily: a long stem from the hand to the plinth, the bloom nodding at the hand
  for (let y = yb - 62; y < yb - 2; y++) T.px(cx - 36 + Math.round(Math.sin(y / 20) * 1.2), y, at(Lf, 2.4)); lily(T, cx - 36, yb - 56, 10, 2, Mb, 4.8, {}); }); }

export function ruinedArcade() { return mk(210, (T, cx) => { const FL = 204, x0 = cx - 200, bay = 76, ys = FL - 112, hw = 30;
  for (let k = 0; k < 6; k++) { const px = x0 + 10 + bay * k, h = k === 5 ? 38 : k === 3 ? FL - ys + 20 : FL - ys + 12; for (let y = FL - h; y < FL; y++) for (let x = px - 9; x < px + 9; x++) { const u = (x - px + 9) / 18, r = Math.floor(y / 8), ry = y % 8; T.px(x, y, at(Mb, 3.6 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.1) + (ry === 7 ? -1.1 : ry === 0 ? 0.6 : 0))); } if (k < 5) { for (let x = px - 11; x < px + 11; x++) for (let j = 0; j < 4; j++) T.px(x, FL - h - j + (k === 5 ? 0 : 0), at(Mb, [5, 4, 2.4, 3][3 - j] + 0)); } }
  const arch = (k, from, to) => { const acx = x0 + 10 + bay * k + bay / 2, op = roundArch(acx, ys, hw), oo = roundArch(acx, ys, hw, 10); for (let y = ys - hw - 10; y < ys + 6; y++) for (let x = acx - hw - 10; x <= acx + hw + 10; x++) if (oo(x, y) && !op(x, y)) { const a = Math.atan2(ys - y - 0.5, x + 0.5 - acx) / Math.PI; if (y < ys && (a < from || a > to)) continue; const r = Math.hypot(x - acx, y - ys); T.px(x, y, at(Mb, 4 + (x > acx + 18 ? 0.5 : 0) - (Math.floor(Math.atan2(ys - y, x - acx) * 9) % 2 ? 0.6 : 0) - (!oo(x - 1, y) ? 0.8 : 0) + (r > hw + 8 ? 0.7 : 0))); } };
  arch(0, 0, 1); arch(1, 0, 1); arch(2, 0, 1); arch(3, 0, 0.42); arch(4, 0.55, 1);
  // a ragged wall-head over the standing bays, an entablature, ivy and a fig tree rooted in the fallen crown
  for (let x = x0 + 4; x < x0 + 10 + bay * 3 - 6; x++) for (let y = ys - hw - 28; y < ys - hw - 10; y++) { const t = (x - x0) / 230; if (y < ys - hw - 28 + Math.floor(hash(x >> 3, 5, 8) * 8) * (x > x0 + 150 ? 1 : 0)) continue; T.px(x, y, at(Mb, 3.4 + (y === ys - hw - 28 ? 1.4 : 0) + (y % 8 === 7 ? -1 : 0))); }
  fillP(T, (x, y) => true, x0 + bay * 3 + 30, ys - hw - 30, x0 + bay * 3 + 60, ys - hw - 6, () => 0);
  ivy(T, x0 + 20, ys - hw - 20, x0 + 330, FL - 30, { seed: 12, dens: 1.0 }); crown(T, x0 + 10 + bay * 3 + 40, ys - hw - 12, 18, 12, Gs, 2.4, { seed: 5 }); for (let y = ys - hw; y < ys - hw + 10; y++) T.px(x0 + 10 + bay * 3 + 40, y, at(Bk, 3)); 
  for (let k = 0; k < 7; k++) slab(T, x0 + 6 + bay * 4 + 20 + k * 11, FL - 6 - (k % 2) * 4, 12, 8 + (k % 2) * 4, 3.4 - (k % 3) * 0.2); brighten(T, 0); }); }

export function tieredFountain() { return mk(214, (T, cx) => { const FL = 210;
  // the great basin: a low moulded wall 110 wide, water level near the brim, a lip and a foot
  for (let j = 0; j < 22; j++) { const hw = 55 - (j < 4 ? 0 : j > 16 ? Math.round((j - 16) * 1.5) : 0); for (let x = -hw; x <= hw; x++) { const u = x / hw; T.px(cx + x, FL - 22 + j, at(Mb, 3.6 + (u > 0.6 ? 1 : u < -0.6 ? -1.1 : 0) + (j === 0 ? 1.6 : j === 3 ? -1 : 0) + (j > 18 ? -1 : 0) + ((x + 200) % 14 === 0 && j > 4 && j < 17 ? -0.8 : 0))); } }
  for (let x = -50; x <= 50; x++) T.px(cx + x, FL - 20, at(Wt, 2.6 + (x % 9 === 0 ? 1 : 0))); for (let x = -50; x <= 50; x++) T.px(cx + x, FL - 19, at(Wt, 1.6));
  // the stem: a baluster rising from the basin, a lower tazza, a slimmer stem, an upper bowl, a finial
  vase(T, cx, FL - 76, [4, 4, 5, 6, 7, 7, 6, 5, 4, 4, 4, 4, 4, 5, 6, 6, 5, 4, 4, 4, 4, 5, 6, 7, 8, 8, 7, 6, 5, 4], 3.9, Mb, 3);
  for (let j = 0; j < 8; j++) { const hw = 38 - j * 1.5 - (j < 2 ? 0 : 0); for (let x = -Math.round(hw); x <= Math.round(hw); x++) T.px(cx + x, FL - 82 + j, at(Mb, 3.8 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) - (j > 5 ? 0.8 : 0))); } for (let x = -34; x <= 34; x++) T.px(cx + x, FL - 82, at(Wt, 3));
  vase(T, cx, FL - 134, [3, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 4, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 4, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0);
  for (let j = 0; j < 7; j++) { const hw = 22 - j; for (let x = -hw; x <= hw; x++) T.px(cx + x, FL - 142 + j, at(Mb, 3.9 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) - (j > 4 ? 0.8 : 0))); } for (let x = -19; x <= 19; x++) T.px(cx + x, FL - 142, at(Wt, 3));
  vase(T, cx, FL - 182, [1, 2, 2, 3, 3, 3, 3, 2, 2, 2, 2, 3, 3, 4, 4, 3, 3, 3, 3, 4, 4, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 4, Mb, 0); T.ellipse(cx, FL - 186, 4, 4, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : -0.8)));
  // water: a jet from the top, arcs falling in sheets over each bowl's rim, spray beads in the basin
  for (let j = 0; j < 22; j++) T.rect(cx - 1, FL - 210 + j + 8, 2, 1, at(E.glass, 4.2 - j * 0.03));
  for (const [rim, y0, y1] of [[18, FL - 142, FL - 84], [36, FL - 82, FL - 22]]) for (const s of [-1, 1]) for (let y = y0 + 4; y < y1; y++) { const t = (y - y0) / (y1 - y0), x = cx + s * Math.round(rim + (t > 0.9 ? 0 : 0) + 1 - t * 0); if (y % 5 !== 2) { T.px(x, y, at(E.glass, 3 + (s > 0 ? 0.8 : 0) + ((y >> 2) % 2 ? 0.6 : 0))); T.px(x + s, y, at(E.glass, 2.4)); } }
  for (let a = 0; a < 3; a++) for (let t = 0; t < 14; t++) { const dx = (a - 1) * 2 * t * 0.5, yy = FL - 206 + 14 + Math.round(t * t * 0.1); T.px(cx + Math.round(dx), yy - 14 + t + 14, at(E.glass, 4)); }
  brighten(T, 0); }); }

export function mausoleumFront() { return mk(236, (T, cx) => { const FL = 232, bx = 92;
  for (let k = 0; k < 4; k++) slab(T, cx - bx - 14 - k * 4 + 14, FL - (k + 1) * 5 + 0, 2 * bx + 28 + k * 8 - 28, 5, 3.4 + k * 0.15);
  slab(T, cx - bx, FL - 106, 2 * bx, 86, 3.4, 8); for (let y = FL - 106; y < FL - 20; y++) { T.px(cx + bx - 1, y, at(Mb, 4.4)); }
  const door = (x, y) => Math.abs(x + 0.5 - cx) < 17 && y >= FL - 92 && y < FL - 20; fillP(T, door, cx - 18, FL - 94, cx + 18, FL - 20, (x, y) => { const q = (x - cx + 18) % 6; let t = 1.1 + (x > cx ? 0.5 : 0) - (y > FL - 26 ? 0.6 : 0); if (q === 0) t -= 0.8; if (Math.abs(x - cx) < 1) t = 0.4; if (hash(x >> 1, 0, 5) > 0.84 && (y + Math.floor(hash(x >> 1, 1, 5) * 30)) % 30 < 16) return at(Vd, 0.8 + (x > cx ? 0.6 : 0)); return at(Bz, t); });
  for (let y = FL - 80; y < FL - 30; y += 12) for (const s of [-1, 1]) T.rect(cx + s * 11, y, 2, 2, at(Bz, 5)); T.rect(cx - 3, FL - 56, 2, 4, at(Bz, 5)); T.rect(cx + 2, FL - 56, 2, 4, at(Bz, 5));
  for (let x = cx - 22; x <= cx + 22; x++) { for (let j = 0; j < 4; j++) T.px(x, FL - 98 + j, at(Mb, [5, 3.6, 2.2, 2][j])); } for (const s of [-1, 1]) for (let y = FL - 96; y < FL - 20; y++) { T.px(cx + s * 22, y, at(Mb, s > 0 ? 4.6 : 2)); }
  for (const dx of [-70, 58]) col(T, cx + dx, FL - 100, FL - 20, 14, 3.8, 7, 7);
  for (let x = cx - bx - 8; x < cx + bx + 8; x++) for (let j = 0; j < 12; j++) T.px(x, FL - 124 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6][j]));
  for (let i = 0; i < 9; i++) { const lx = cx - bx + 8 + i * 20; if (i % 3 === 1) bell(T, lx, FL - 121, Mb, 0.5); else lily(T, lx, FL - 113, 8, i % 3 === 0 ? 1 : 2, Mb, 4.6, {}); }
  pediment(T, cx, FL - 168, FL - 124, bx + 8, 3.5); T.ellipse(cx, FL - 142, 11, 11, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.8 ? 5 : 2.2)); lily(T, cx, FL - 134, 14, 0, Mb, 4.6, {});
  for (const dx of [-bx - 2, bx + 2]) { slab(T, cx + dx - 7, FL - 140, 14, 16, 3.6); vase(T, cx + dx, FL - 172, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 4, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); }
  T.rect(cx - 2, FL - 180, 5, 14, at(Mb, 4.2)); T.poly([[cx - 4, FL - 168], [cx + 5, FL - 168], [cx, FL - 188]], at(Mb, 4.6)); ivy(T, cx + 50, FL - 120, cx + 108, FL - 22, { seed: 8, dens: 0.7 }); brighten(T, 0); }); }

export function bellTower() { return mk(362, (T, cx) => { const FL = 358, tw = 100, x0 = cx - tw / 2, topY = 96;
  for (let y = topY; y < FL; y++) for (let x = x0; x < x0 + tw; x++) { const r = Math.floor(y / 8), ry = y % 8, u = (x - x0) / tw, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 6); let t = 3.5 + (u < 0.1 ? -1 : u > 0.86 ? 0.8 : 0) + (hv > 0.8 ? 0.5 : hv < 0.2 ? -0.5 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.8; T.px(x, y, at(Mb, t)); }
  for (let x = x0 - 3; x < x0 + tw + 3; x++) for (const y of [150, 210, 270]) { for (let j = 0; j < 4; j++) T.px(x, y + j, at(Mb, [5, 4, 2.4, 1.8][j])); }
  const dark = (pred, x0_, y0_, x1_, y1_) => fillP(T, pred, x0_, y0_, x1_, y1_, (x, y) => at(Dp, 0.6 + (x > cx + 12 ? 0.4 : 0)));
  // storeys: a door and slit, blind arcading, paired lancets, a belfry of three round arches with bells
  { const dx = cx, op = roundArch(dx, FL - 52, 15); dark(op, dx - 16, FL - 68, dx + 17, FL - 4, 0); ring(T, 'round', dx, FL - 52, 15, 6, FL - 4, Mb, 4.4, { seed: 420, n: 5 }); for (let y = FL - 4; y < FL; y++) for (let x = x0 - 6; x < x0 + tw + 6; x++) T.px(x, y, at(Mb, 3)); }
  for (const [y, w] of [[290, 18]]) for (const s of [-1, 1]) { const lx = cx + s * 20; dark(lancet(lx, y + 22, 5), lx - 6, y + 6, lx + 7, y + 44, 0); ring(T, 'lancet', lx, y + 22, 5, 3, y + 44, Mb, 4.4, { seed: 430 + s, n: 4 }); }
  for (let k = 0; k < 4; k++) { const ax = x0 + 12 + k * 20; fillP(T, roundArch(ax, 238, 7), ax - 8, 222, ax + 9, 262, (x, y) => at(Mb, 2.2 + (x > ax ? 0.5 : -0.2))); T.rect(ax - 1, 240, 3, 22, at(Mb, 3.4)); }
  for (let k = 0; k < 2; k++) { const lx = cx - 14 + k * 28; fillP(T, lancet(lx, 182, 8), lx - 9, 160, lx + 10, 206, (x, y) => at(E.glass, 1.4 + (x > lx ? 0.6 : 0))); ring(T, 'lancet', lx, 182, 8, 4, 206, Mb, 4.4, { seed: 440 + k, n: 4 }); }
  for (let i = 0; i < 3; i++) { const ax = x0 + 15 + i * 27, op = roundArch(ax, 120, 11); fillP(T, op, ax - 12, 106, ax + 13, 148, (x, y) => at(Dp, 0.4 + (x > ax + 5 ? 0.4 : 0))); ring(T, 'round', ax, 120, 11, 5, 148, Mb, 4.5, { seed: 450 + i, n: 4 }); for (let x = ax - 11; x <= ax + 11; x++) { T.px(x, 112, at(Wd, 3)); T.px(x, 113, at(Wd, 1.8)); } bellBig(T, ax, 116, i === 1 ? 26 : 20, Bz, 3.2, { verd: true }); }
  for (let x = x0 - 6; x < x0 + tw + 6; x++) for (let j = 0; j < 10; j++) T.px(x, topY - 8 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 3, 3.4, 2.2, 1.6][j]));
  for (let j = 0; j < 60; j++) { const hw = Math.round(tw / 2 + 4 - j * (tw / 2 + 4) / 60); for (let x = -hw; x <= hw; x++) T.px(cx + x, topY - 9 - j, at(E.verdigris, 1 + (x > hw * 0.3 ? 1 : x < -hw * 0.4 ? -0.8 : 0) + (j % 5 === 4 ? -0.6 : 0))); }
  for (let y = 20; y < topY - 66; y++) T.px(cx, y, at(Ir, 3)); bellBig(T, cx, 4, 14, Gd, 3, {}); T.rect(cx - 1, 18, 3, 24, at(Bz, 3)); ivy(T, x0 + 6, 200, x0 + tw - 6, FL - 30, { seed: 3, dens: 0.8 }); brighten(T, 0); }); }

export function wallDial() { return mk(204, (T, cx) => { const FL = 200;
  // an aedicule: two pilasters, an entablature, a segmental pediment, a dial plate with a bronze gnomon, a motto band beneath
  for (const s of [-1, 1]) for (let y = FL - 160; y < FL - 40; y++) for (let x = 0; x < 14; x++) { const px = cx + s * 54 - 7 + x; T.px(px, y, at(Mb, 3.7 + (x < 2 ? -1.1 : x > 10 ? 0.8 : 0.2))); }
  for (let x = cx - 68; x <= cx + 68; x++) for (let j = 0; j < 10; j++) T.px(x, FL - 170 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 3, 3.4, 2.2, 1.6, 2][j]));
  for (let x = -66; x <= 66; x++) { const h = Math.round(18 * Math.sqrt(Math.max(0, 1 - (x / 66) * (x / 66)))); for (let j = 0; j < h; j++) T.px(cx + x, FL - 171 - j, at(Mb, 3.4 + (x > 20 ? 0.6 : x < -30 ? -0.5 : 0) + (j === h - 1 ? 1.8 : 0))); }
  T.ellipse(cx, FL - 178, 8, 8, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.7 ? 5 : 2)); lily(T, cx, FL - 172, 14, 0, Mb, 4.8, {});
  fillP(T, (x, y) => true, cx - 48, FL - 160, cx + 48, FL - 40, (x, y) => at(Mb, 4.2 + (x > cx + 20 ? 0.4 : 0) - ((x < cx - 46 || y > FL - 42) ? 1 : 0)));
  const dcx = cx, dcy = FL - 108, top = dcy - 38; for (let y = dcy - 40; y < dcy + 40; y++) for (let x = dcx - 42; x < dcx + 42; x++) T.px(x, y, at(Mb, (x < dcx - 40 || x > dcx + 39 || y < dcy - 39 || y > dcy + 38) ? 2.2 : 4.1 + (x > dcx + 24 ? 0.5 : 0)));
  for (let i = -5; i <= 5; i++) { const a = i * 0.27; for (let t = 6; t < 76; t++) { const x = Math.round(dcx + Math.sin(a) * t), y = Math.round(top + 4 + Math.cos(a) * t * 0.98); if (Math.abs(x - dcx) < 41 && y < dcy + 38) T.px(x, y, at(Mb, i === 0 ? 1.2 : 2)); } }
  for (let i = -5; i <= 5; i++) { const a = i * 0.27, x = Math.round(dcx + Math.sin(a) * 36), y = Math.round(top + 4 + Math.cos(a) * 36); if (Math.abs(x - dcx) < 38) T.rect(x - 2, y + 2, 5, 3, at(Mb, 5)); }
  for (let t = 0; t < 14; t++) { T.px(dcx + 1 + Math.round(t * 0.2), top + 4 - Math.round(t * 0.5) + 6, at(Bz, 4.5)); } T.rect(dcx - 1, top + 2, 3, 5, at(Bz, 4)); T.rect(dcx - 1, top + 6, 3, 18, at(Bz, 2.8));
  for (let t = 6; t < 66; t++) { const x = Math.round(dcx + Math.sin(0.54) * t) + 3, y = Math.round(top + 4 + Math.cos(0.54) * t); if (Math.abs(x - dcx) < 41 && y < dcy + 38) T.px(x, y, at(Dp, 0.8)); }
  // numerals as short strokes round the rim, the motto band under the dial
  for (let x = cx - 48; x < cx + 48; x++) for (let y = FL - 42; y < FL - 30; y++) T.px(x, y, at(Mb, y === FL - 42 ? 5 : 3));
  for (let i = 0; i < 20; i++) T.rect(cx - 44 + i * 4 + (i % 3 === 0 ? 1 : 0), FL - 40, 2 + (i % 2), 6, at(Mb, 4.9));
  for (let x = cx - 72; x <= cx + 72; x++) for (let j = 0; j < 10; j++) T.px(x, FL - 30 + j, at(Mb, [5, 4, 3, 2.4, 3.2, 3.6, 3.6, 3, 2.4, 1.8][j])); slab(T, cx - 76, FL - 20, 152, 20, 3.4, 10);
  ivy(T, cx + 30, FL - 160, cx + 80, FL - 30, { seed: 9, dens: 0.8 }); brighten(T, 0); }); }

export function roseArbour() { return mk(236, (T, cx) => { const FL = 232, hw = 84;
  // two marble piers carrying oak ribs that spring in a round-headed arch; a lath of cross pieces; a bench beneath
  for (const s of [-1, 1]) { const px = cx + s * hw; for (let y = FL - 130; y < FL; y++) for (let x = px - 9; x < px + 9; x++) { const u = (x - px + 9) / 18; T.px(x, y, at(Mb, 3.7 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2) + (y % 8 === 7 ? -1 : 0))); } for (let x = px - 11; x < px + 11; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 134 + j, at(Mb, [5.2, 4, 2.4, 3][j])); for (let x = px - 11; x < px + 11; x++) T.px(x, FL - 1, at(Mb, 2)); }
  const arch = (r, w, b) => { for (let a = 0; a <= 1; a += 0.004) { const an = Math.PI * a, x = cx - Math.cos(an) * r, y = FL - 134 - Math.sin(an) * r * 0.9; for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) T.px(Math.round(x) + i - (w >> 1), Math.round(y) + j - (w >> 1), at(Wd, b + (j === 0 ? 0.8 : j === w - 1 ? -0.8 : 0))); } };
  arch(hw, 7, 3); arch(hw - 12, 5, 2.6); for (let k = 1; k < 8; k++) { const an = Math.PI * k / 8; for (let t = hw - 12; t < hw; t++) T.px(Math.round(cx - Math.cos(an) * t), Math.round(FL - 134 - Math.sin(an) * t * 0.9), at(Wd, 2.4)); }
  for (let x = cx - hw - 8; x <= cx + hw + 8; x += 1) if (Math.abs(x - cx) < hw + 10) T.px(x, FL - 134 - Math.round(Math.sqrt(Math.max(0, 1 - ((x - cx) / (hw + 0)) ** 2)) * (hw + 0) * 0.9) - 3, 0);
  // the roses: canes up the piers and over the arch, red and white blooms, leaves in clumps
  for (let c = 0; c < 8; c++) { const s = c % 2 ? 1 : -1; let x = cx + s * (hw + (c % 4) * 3 - 4), y = FL - 6; for (let i = 0; i < 190; i++) { const an = Math.min(1, Math.max(0, (y - (FL - 134)) / -100)); y -= 0.8 + (c % 3) * 0.05; x += (-s) * (y < FL - 134 ? 0.8 + Math.sin(i / 7 + c) * 0.3 : Math.sin(i / 9 + c) * 0.4); if (y < FL - 134 - (hw - 10) * 0.9 * Math.sqrt(Math.max(0, 1 - ((x - cx) / hw) ** 2)) - 6) y += 0.5; T.px(x, y, at(Bk, 2.6)); T.px(x + 1, y, at(Bk, 3.4)); if (i % 4 === 1) { const lx = x + (i % 8 < 4 ? 3 : -3); T.rect(lx - 1, y - 1, 4, 2, at(Gs, 2 + (hash(c, i, 3) > 0.6 ? 1 : 0))); T.rect(lx, y - 2, 2, 1, at(Lf, 3)); } if (i % 13 === 6) { const white = hash(c, i, 4) > 0.45, R = white ? Mb : E.carpet, b = white ? 6 : 2.4; const rx = Math.round(x), ry = Math.round(y) - 3; T.rect(rx - 2, ry - 1, 6, 4, at(R, b - 0.6)); T.rect(rx - 1, ry - 2, 4, 6, at(R, b)); T.px(rx + 1, ry, at(Gd, 2)); T.px(rx + 2, ry - 1, at(R, b + 0.8)); } } }
  for (let i = 0; i < 40; i++) { const an = Math.PI * hash(i, 1, 2), r = hw - 6 + Math.floor(hash(i, 2, 2) * 8); crown(T, Math.round(cx - Math.cos(an) * r), Math.round(FL - 134 - Math.sin(an) * r * 0.9), 5, 3, i % 3 ? Lf : Gs, 2.4, { seed: i, sc: 0.15 }); }
  // the bench: a marble seat on two cheek ends, a back of oak slats
  for (let x = cx - 52; x < cx + 52; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 28 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const dx of [-50, 42]) for (let y = FL - 24; y < FL; y++) for (let i = 0; i < 10; i++) T.px(cx + dx + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 7 ? 0.8 : 0.2) + (y > FL - 4 ? -0.8 : 0)));
  for (let k = 0; k < 3; k++) for (let x = cx - 48; x < cx + 48; x++) { T.px(x, FL - 56 + k * 8, at(Wd, 3.4)); T.px(x, FL - 55 + k * 8, at(Wd, 3)); T.px(x, FL - 54 + k * 8, at(Wd, 1.8)); } for (const dx of [-46, 44]) for (let y = FL - 60; y < FL - 28; y++) T.px(cx + dx, y, at(Wd, 2.6));
  brighten(T, 0); }); }

export function marbleStair() { return mk(160, (T, cx) => { const FL = 156, n = 9, rise = 8, runw = 170;
  for (let k = 0; k < n; k++) { const w = runw - k * 8, y = FL - (k + 1) * rise; for (let j = 0; j < rise; j++) for (let i = 0; i < w; i++) { const x = cx - w / 2 + i; T.px(x, y + j, at(Mb, j === 0 ? 5.6 : j === 1 ? 4.4 : j === rise - 1 ? 2 : 3.5 + (i > w - 6 ? 0.4 : 0) + ((k * 7 + i) % 47 === 0 ? -0.8 : 0))); } }
  for (const s of [-1, 1]) { const x0 = cx + s * (runw / 2 + 4) - 10; for (let y = FL - 100; y < FL; y++) for (let x = 0; x < 20; x++) T.px(x0 + x, y, at(Mb, 3.7 + (x < 2 ? -1.1 : x > 15 ? 0.8 : 0.2) + (y % 8 === 7 ? -1 : 0))); for (let x = -2; x < 22; x++) for (let j = 0; j < 4; j++) T.px(x0 + x, FL - 104 + j, at(Mb, [5.2, 4, 2.4, 3][j]));
    vase(T, x0 + 10, FL - 138, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4.2, Mb, 3);
    // a rail on the cheek stepping up with the flight: balusters on a raking line
    for (let k = 0; k < n; k++) { const bx = cx + s * (runw / 2 - 8 - k * 4) - 4, by = FL - (k + 1) * rise; T.rect(bx - 1, by - 22, 3, 22, at(Mb, 3.8 + (s > 0 ? 0.4 : 0))); T.rect(bx - 2, by - 24, 5, 3, at(Mb, 4.4)); } }
  for (let y = FL - 72; y < FL - 8; y++) for (let x = cx - runw / 2 + 8; x < cx + runw / 2 - 8; x++) { if (T.get(x, y) >>> 24) continue; const r = Math.floor((y - FL + 72) / 8), ry = (y - FL + 72) % 8; T.px(x, y, at(Mb, 2.6 + (ry === 0 ? 1 : ry === 7 ? -1 : 0) + ((x + r * 24) % 48 === 0 ? -0.8 : 0))); }
  for (const s of [-1, 1]) balusters(T, s < 0 ? cx - 86 : cx + 36, s < 0 ? cx - 34 : cx + 88, FL - 96, 24, Mb, 3.9, { p: 8 });
  ivy(T, cx - 140, FL - 90, cx - 90, FL, { seed: 3, dens: 0.6 }); brighten(T, 0); }); }

export function chapterPortal() { return mk(246, (T, cx) => { const FL = 242, bx = 100;
  for (let y = FL - 190; y < FL; y++) for (let x = cx - bx; x < cx + bx; x++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 9); let t = 3.4 + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > cx + 80 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; T.px(x, y, at(Mb, t)); }
  const orders = [[34, 6, 0], [42, 6, 1], [50, 6, 2], [58, 6, 3], [66, 6, 0]]; const ys = FL - 106;
  for (let i = orders.length - 1; i >= 0; i--) { const [hw, t] = orders[i]; ring(T, 'round', cx, ys, hw, t, FL, Mb, 4 + (i % 2) * 0.4, { seed: 460 + i, n: 9 }); if (i % 2) for (let a = 0; a <= 1; a += 0.03) { const an = Math.PI * a; T.px(Math.round(cx - Math.cos(an) * (hw + 3)), Math.round(ys - Math.sin(an) * (hw + 3)), at(Mb, 2.2)); } }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const sx = cx + s * (36 + i * 8 + 4); shaft(T, sx, ys - 4, FL - 4, 5, Mb, 4, { cap: 5, base: 5 }); }
  fillP(T, roundArch(cx, ys, 30), cx - 30, ys - 30, cx + 30, FL, (x, y) => at(Mb, 2.4)); 
  // the tympanum: the bell between two lilies in a mandorla, a lintel beneath
  fillP(T, (x, y) => y < ys - 26 && Math.hypot(x + 0.5 - cx, y + 0.5 - ys) < 30, cx - 30, ys - 30, cx + 30, ys - 26, (x, y) => at(Mb, 2.4)); T.ellipse(cx, ys - 14, 14, 17, (x, y, u, v) => (Math.hypot(u, v) > 0.88 ? at(Mb, 4.8) : at(Mb, 3 + (u * 0.4 - v * 0.6 > 0.4 ? 0.4 : 0)))); bellBig(T, cx, ys - 24, 18, Mb, 4.4, {}); lily(T, cx - 22, ys - 2, 20, 0, Mb, 4.8, {}); lily(T, cx + 22, ys - 2, 20, 0, Mb, 4.8, {});
  for (let x = cx - 30; x < cx + 30; x++) { for (let j = 0; j < 5; j++) T.px(x, ys + j, at(Mb, [5, 3.8, 2.4, 1.8, 2][j])); }
  // two bronze doors 72 tall, a pointed relief of a lily on each
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - 24 : cx + 1; for (let y = FL - 74; y < FL; y++) for (let x = 0; x < 23; x++) { let t = 1.2 + (x > 15 ? 0.5 : 0) - (y > FL - 8 ? 0.6 : 0); if (x === 0) t -= 0.8; if (hash((x0 + x) >> 1, 0, 6) > 0.84 && (y + Math.floor(hash((x0 + x) >> 1, 1, 6) * 30)) % 30 < 16) T.px(x0 + x, y, at(Vd, 0.8 + (x > 15 ? 0.6 : 0))); else T.px(x0 + x, y, at(Bz, t)); } lily(T, x0 + 11, FL - 10, 50, s < 0 ? 0 : 1, Bz, 3.4, {}); for (let y = FL - 74; y < FL - 70; y++) for (let x = 0; x < 23; x++) T.px(x0 + x, y, at(Bz, 4.2)); }
  T.rect(cx - 2, FL - 40, 2, 5, at(Bz, 5)); T.rect(cx + 1, FL - 40, 2, 5, at(Bz, 5));
  for (let k = 0; k < 3; k++) slab(T, cx - 76 - k * 4, FL - (k + 1) * 3 + 0, 152 + k * 8, 3, 3.3 + k * 0.1);
  ivy(T, cx - 100, FL - 180, cx - 60, FL - 40, { seed: 4, dens: 0.8 }); ivy(T, cx + 70, FL - 180, cx + 100, FL - 40, { seed: 6, dens: 0.6 }); brighten(T, 0); }); }
