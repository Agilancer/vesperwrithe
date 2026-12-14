// Cinder bgobj, part B (11..20): the tenement block, the loft workshop, the bolthole front, the burnt chandlery gable, the gutted tenement, the Cold Hearth tavern, the coke-oven bank,
// the quench house, the water tower, the engine house. Doorways 72 x 42 inside the jambs (frames only), storeys 92 / 84, windows 26 x 34, signs and lamps hung with the bottom at 90+.
import * as K from './_bgobj_kit.mjs';
import { body, louvres, pier } from './_bgobj_a.mjs';
const { mk, brick, door, win, mouth, stack, eave, course, levels, rim, beam, slab, boards, plate, lean, heap, ash, barrel, crate, sack, trough, chainV, lamp, sign, wheel, ladder, frame, gable,
  at, hash, lit, Dp, Ea, Bk, Ir, St, Cd, Wd, Fl, Cp, Hl, Mi, Wt, Mo } = K;

// 11: the tenement block: three storeys (92 / 84 / 84) of half-bricked windows with soot fans, one dim ember pane, a door 72 x 42 with a stoop under an iron lean-to (lowest edge 92), a drain pipe, a chimney row
export const tenementBlock = () => mk(300, 350, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 270; const g = body(T, x0, x1, yb, 3, { seed: 21 });
  [48, 104, 160].forEach((cx, i) => win(T, cx, yb - 76, 26, 34, { kind: i === 1 ? 'bars' : 'half', soot: true })); [1, 2].forEach((s) => [48, 104, 160, 222].forEach((cx, i) => win(T, cx, g.L[s].y1 - 74, 26, 34, { kind: s === 2 && i === 1 ? 'lit' : 'half', soot: true })));
  door(T, 222, yb, { kind: 'arch', stoop: { h: 5, d: 12 } }); lean(T, 182, 260, yb - 92, 12, yb, { posts: [183, 253] }); beam(T, x1 - 6, g.top, x1 + 1, yb, { seed: 5, R: Ir, b: 1.8 });
  for (const cx of [40, 96, 154, 220]) stack(T, cx, g.top - 3, 16, 12, 38 + (cx % 3) * 6, { seed: cx }); rim(T, x0 - 6, g.top - 50, x1 + 6, yb); });

// 12: the two-storey loft workshop: a door 72 x 42 and a barred window below, a loft loading door (40 x 56) above, a timber jib post at the wall's end with its arm run out over the lane, a pulley, a rope and a hung sack (bottom 110), a flat gable
export const loftWorkshop = () => mk(320, 300, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 232; const g = body(T, x0, x1, yb, 2, { seed: 24 }); gable(T, x0 + 12, x1 - 12, g.top - 5, 44, { seed: 25 });
  door(T, 70, yb, { kind: 'corbel', stoop: { h: 4, d: 12 } }); win(T, 160, yb - 76, 26, 34, { kind: 'bars' }); win(T, 34, g.L[1].y1 - 74, 20, 30, { kind: 'half' }); win(T, 100, g.L[1].y1 - 74, 26, 34, { kind: 'lit', dim: true });
  const fy = g.L[1].y1; door(T, 176, fy, { kind: 'timber', w: 40, h: 56, j: 6 }); const jp = x1 - 4, by = g.L[1].y0 + 6;
  beam(T, jp, by - 10, jp + 8, fy - 2, { seed: 4, b: 2 }); beam(T, jp - 6, by - 10, jp + 62, by - 3, { seed: 7, b: 1.9 }); for (let i = 0; i < 18; i++) { T.rect(jp + 8 + i, by - 3 + i, 1, 1, Bk[2]); T.rect(jp + 8 + i, by - 2 + i, 1, 1, Bk[1]); }
  T.rect(jp + 56, by - 3, 8, 8, Ir[2]); T.rect(jp + 58, by - 1, 4, 4, Dp[0]); chainV(T, jp + 60, by + 5, fy - 38); T.rect(jp + 58, fy - 38, 5, 4, Ir[3]); sack(T, jp + 60, fy - 14, 22, 24, Bk);
  stack(T, 60, g.top - 40, 14, 11, 40, { seed: 8 }); rim(T, x0 - 6, g.top - 60, jp + 66, yb); });

// 13: the Pennyless bolthole front: a blank soot wall with a bricked sally-hole (54 tall x 30 wide) at the foot under a chalked ring-and-bar mark, tally scratches, the proper doorway 72 x 42 beside it, a caged lamp on a bracket (bottom 92)
export const bolthole = () => mk(320, 220, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 290; const g = body(T, x0, x1, yb, 1, { seed: 30, eave: false }); brick(T, x0, yb - 126, x1, g.top - 4, { ref: yb, seed: 31, bw: 16 }); course(T, x0 - 2, x1 + 2, g.top - 4, 4); eave(T, x0 - 6, x1 + 6, yb - 131, 5);
  door(T, 72, yb, { kind: 'lintel', stoop: { h: 4, d: 12 } }); T.rect(122, yb - 62, 14, 16, Ir[1]); T.hline(122, 135, yb - 62, Ir[3]); T.vline(135, yb - 61, yb - 47, Ir[0]); for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; T.px(129 + Math.round(Math.cos(an) * 4), yb - 57 + Math.round(Math.sin(an) * 4), Mo[0]); } T.rect(127, yb - 53, 5, 1, Mo[0]);
  for (let i = 0; i < 4; i++) T.vline(146 + i * 4, yb - 60, yb - 52, Bk[4]); T.line(144, yb - 52, 158, yb - 60, Bk[4]);
  door(T, 214, yb, { kind: 'timber', stoop: { h: 5, d: 12 } }); for (const sx of [130, 152, 262]) win(T, sx, yb - 70, 8, 26, { kind: 'slit' }); lamp(T, 160, yb - 92, { side: 1 }); rim(T, x0 - 6, yb - 131, x1 + 6, yb); });

// 14: the burnt chandlery gable: a gutted brick front with a ragged top, scorched windows and a charred door frame 72 x 42, bare rafters over a torn gable, a fallen beam across a rubble heap with two dim embers
export const chandleryGable = () => mk(320, 330, (T, W, H) => { const yb = H - 2, x0 = 26, x1 = 236; const g = body(T, x0, x1, yb, 2, { seed: 34, eave: false }); gable(T, x0 + 4, x1 - 4, g.top - 1, 58, { seed: 35 });
  T.poly([[x0 - 2, g.top - 8], [x0 + 52, g.top - 8], [x0 + 44, g.top + 14], [x0 + 20, g.top + 8], [x0 - 2, g.top + 18]], 0); T.poly([[x1 - 40, g.top - 62], [x1 + 2, g.top - 62], [x1 + 2, g.top + 4], [x1 - 22, g.top - 20]], 0);
  const ap = g.top - 59, xc = (x0 + x1) / 2; for (const [a, b] of [[x0 + 54, g.top - 10], [x1 - 50, g.top - 12]]) { T.line(a, b, xc, ap, Bk[2]); T.line(a, b + 1, xc, ap + 1, Bk[1]); T.line(a, b + 2, xc, ap + 2, Bk[2]); } beam(T, xc - 2, ap, xc + 2, g.top - 16, { seed: 5, b: 1.4 });
  door(T, 90, yb, { kind: 'timber', stoop: { h: 4, d: 12 } }); win(T, 168, yb - 76, 26, 34, { kind: 'dark', soot: true }); win(T, 50, g.L[1].y1 - 74, 26, 34, { kind: 'dark', soot: true }); win(T, 120, g.L[1].y1 - 74, 26, 34, { kind: 'bars', soot: true }); win(T, 200, g.L[1].y1 - 74, 26, 34, { kind: 'dark', soot: true });
  heap(T, 270, yb, 90, 26, { kind: 'slag', seed: 6 }); beam(T, 214, yb - 34, 300, yb - 28, { seed: 9, b: 1.5 }); T.rect(232, yb - 24, 3, 2, Fl[0]); T.rect(262, yb - 28, 3, 2, Wd[2]); barrel(T, 58 - 28 + 0, yb, 30, 22); rim(T, x0 - 6, g.top - 62, 316, yb); });

// 15: the gutted tenement: three storeys with the sky through it: two standing piers (a door 72 x 42 in the left one), a darker back wall torn to a ragged top, floor joists and half-floors, a hanging stair of stepped treads
export const guttedTenement = () => mk(320, 350, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 280, L = levels(yb, 3);
  brick(T, 80, L[2].y0 + 24, 222, yb, { ref: yb, seed: 40, bw: 16, base: 1.1, hi: 2 }); for (let x = 80; x < 222; x++) { const r = Math.round(12 * hash(x >> 3, 2, 6)); for (let y = L[2].y0 + 24; y < L[2].y0 + 24 + r; y++) T.px(x, y, 0); }
  brick(T, x0, L[2].y0, 80, yb, { ref: yb, seed: 41, bw: 16 }); brick(T, 222, L[2].y0 + 14, x1, yb, { ref: yb, seed: 42, bw: 16 }); for (let x = 222; x < x1; x++) { const r = Math.round(26 * hash(x >> 2, 3, 7)); for (let y = L[2].y0 + 14; y < L[2].y0 + 14 + r; y++) T.px(x, y, 0); }
  for (const l of [L[0], L[1]]) { course(T, x0 - 2, 80, l.y0 - 4, 4); course(T, 222, x1 + 2, l.y0 - 4, 4); slab(T, 80, l.y0 - 2, 150, l.y0 + 4, 2.4, Bk); for (let x = 150; x < 222; x += 14) beam(T, x, l.y0 - 2, x + 6, l.y0 + 8, { seed: x, b: 1.6 }); }
  for (let i = 0; i < 9; i++) { slab(T, 100 + i * 12, L[0].y0 - i * 10 + 10, 114 + i * 12, L[0].y0 - i * 10 + 14, 2.6, Bk); } T.line(100, L[0].y0 + 14, 202, L[0].y0 - 76, Bk[2]); T.line(101, L[0].y0 + 15, 203, L[0].y0 - 75, Bk[1]);
  brick(T, 150, L[0].y0 + 8, 196, yb, { ref: yb, seed: 44, bw: 14, base: 2.3, hi: 4 }); T.rect(160, yb - 26, 26, 12, Dp[0]); for (let bx = 163; bx < 186; bx += 6) T.rect(bx, yb - 26, 2, 12, Ir[3]); T.rect(163, yb - 17, 7, 2, Fl[0]); T.hline(160, 185, yb - 27, Ir[3]); slab(T, 157, yb - 14, 189, yb - 11, 3, Ea); T.flames.push([166, yb - 18]);
  door(T, 47, yb, { kind: 'lintel', j: 6, stoop: { h: 4, d: 10 } }); [[47, 1], [47, 2], [250, 0], [250, 1], [250, 2]].forEach(([cx, s]) => win(T, cx, L[s].y1 - 74 + (s === 0 ? -2 : 0), 24, 32, { kind: s === 2 ? 'dark' : 'half', soot: true })); rim(T, x0 - 4, L[2].y0, x1 + 4, yb); });

// 16: the Cold Hearth, a charred tavern front: a brick ground storey and a scorched board upper, a double door 70 wide (72 high) with a stoop outside its jambs, four barred windows, one dim ember pane, an iron sign on a bracket (bottom 94)
export const coldHearth = () => mk(360, 280, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 302, L = levels(yb, 2);
  brick(T, x0, L[0].y0, x1, yb, { ref: yb, seed: 50, bw: 16 }); course(T, x0 - 3, x1 + 3, L[0].y0 - 4, 4); boards(T, x0, L[1].y0, x1, L[1].y1, { seed: 51 }); for (const bx of [x0, 90, 180, x1 - 8]) beam(T, bx, L[1].y0, bx + 8, L[1].y1, { seed: bx, b: 1.7 }); eave(T, x0 - 8, x1 + 8, L[1].y0 - 6, 6); gable(T, x0 + 14, x1 - 14, L[1].y0 - 6, 42, { seed: 52 });
  door(T, 158, yb, { kind: 'timber', w: 70, h: 72, stoop: { h: 5, d: 14 } }); [60, 244].forEach((cx) => win(T, cx, yb - 76, 26, 34, { kind: 'bars', soot: true })); [52, 112, 200, 262].forEach((cx, i) => win(T, cx, L[1].y1 - 74, 26, 34, { kind: i === 2 ? 'lit' : 'dark', dim: true }));
  sign(T, 300, yb - 94, { side: 1, mark: 'flame', w: 32, h: 22 }); rim(T, x0 - 8, L[1].y0 - 50, 340, yb); });

// 17: the coke-oven bank: a long flat front of seven arched iron oven doors in two groups either side of a door 72 x 42, brick piers, lever rods, a tie-rod row under the coping, one oven ajar and dim (flagged)
export const cokeBank = () => mk(420, 190, (T, W, H) => { const yb = H - 2, x0 = 8, x1 = 416, hh = 130;
  brick(T, x0, yb - hh, x1, yb, { ref: yb, seed: 60, bw: 16 }); slab(T, x0 - 4, yb - hh - 7, x1 + 4, yb - hh, 3.2, Ea); for (const y of [yb - hh + 8, yb - hh + 14]) T.hline(x0 + 2, x1 - 3, y, Ir[2]); for (let x = x0 + 20; x < x1; x += 52) T.rect(x, yb - hh + 6, 4, 10, Ir[3]);
  [38, 86, 134, 254, 302, 350, 398].forEach((cx, i) => { const w = 34, h = 46, hw = w / 2, spring = yb - (h - hw);
    for (let y = yb - h - 5; y < yb; y++) for (let x = cx - hw - 5; x < cx + hw + 5; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); if (dy > 0 ? r > hw + 5 : Math.abs(dx) > hw + 5) continue; const inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw;
      T.px(x, y, inn ? at(Ir, 1.5 + (dx > 4 ? 0.7 : 0) + (dy < 0 && (yb - y) % 12 === 0 ? 0.9 : 0)) : (dy > 0 && r > hw + 4 ? (dx > 0 ? Cd[3] : Bk[2]) : at(Ea, 3.2 + (dx > 0 ? 0.4 : 0)))); }
    T.vline(cx, yb - h + 8, yb - 3, Ir[3]); T.rect(cx - 9, yb - 28, 6, 3, Ir[3]); T.rect(cx + 3, yb - 28, 6, 3, Ir[3]); T.rect(cx - 8, yb - 29, 2, 1, Fl[0]); T.rect(cx + 5, yb - 29, 2, 1, Fl[0]); T.rect(cx - 2, yb - h - 2, 4, 6, Ir[2]); if (i === 4) { T.rect(cx + 5, yb - h + 12, 3, h - 14, at(Cp, 0)); T.rect(cx + 5, yb - 12, 3, 4, at(Fl, 0)); T.flames.push([cx + 6, yb - 12]); } });
  door(T, 192, yb, { kind: 'lintel', stoop: { h: 4, d: 10 } }); rim(T, x0 - 4, yb - hh - 7, x1 + 4, yb); });

// 18: the quench house: a flat brick front with a door 72 x 42 and a barred window, a cast-iron cooling trough (22 high, 100 long, water level) along the foot and a hand pump (50) on a stone base
export const quenchHouse = () => mk(360, 200, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 320; const g = body(T, x0, x1, yb, 1, { seed: 64 }); gable(T, x0 + 8, x1 - 8, g.top - 5, 34, { seed: 65 });
  door(T, 64, yb, { kind: 'lintel', stoop: { h: 4, d: 12 } }); win(T, 288, yb - 76, 26, 34, { kind: 'bars', soot: true }); trough(T, 128, yb, 118, 22); for (let x = 130; x < 244; x++) { T.px(x, yb - 19, at(Wt, 2.4)); T.px(x, yb - 18, at(Mi, 0 + ((x >> 2) & 1) * 0.5)); }
  slab(T, 262, yb - 22, 286, yb, 2.2, Ea); for (let x = 262; x < 286; x++) T.px(x, yb - 22, St[3]); T.rect(268, yb - 50, 12, 28, at(Ir, 2)); T.rect(270, yb - 50, 3, 28, Ir[3]); T.rect(266, yb - 56, 16, 6, Ir[3]); T.rect(262, yb - 46, 6, 4, Ir[2]); T.rect(280, yb - 40, 12, 3, Ir[2]); T.rect(290, yb - 40, 3, 8, Ir[2]);
  stack(T, 200, g.top - 3, 18, 13, 44, { seed: 3 }); rim(T, x0 - 6, g.top - 40, x1 + 6, yb); });

// 19: the water tower: a banded flat tank under a flat conical roof on a timber stage of four posts with X braces, a ladder up the right leg, a down pipe with a valve at 56, a brick plinth
export const waterTower = () => mk(200, 300, (T, W, H) => { const yb = H - 2, cx = 100, sh = 132;
  for (const [px, w] of [[cx - 46, 9], [cx - 14, 8], [cx + 8, 8], [cx + 38, 9]]) beam(T, px, yb - sh - 2, px + w, yb - 8, { seed: px, b: px > cx ? 1.9 : 1.5 });
  for (const [y, dx] of [[yb - 98, 46], [yb - 56, 46], [yb - 22, 46]]) { slab(T, cx - dx - 4, y, cx + dx + 14, y + 5, 2.2, Wd); }
  for (let i = 0; i < 42; i++) { T.rect(cx - 44 + i * 2, yb - 98 + Math.round(i * 76 / 42), 3, 2, Bk[2]); T.rect(cx + 44 - i * 2, yb - 98 + Math.round(i * 76 / 42), 3, 2, Bk[2]); }
  brick(T, cx - 56, yb - 8, cx + 64, yb, { ref: yb, seed: 5, bw: 14, base: 2 }); const ty = yb - sh - 2;
  for (let y = ty - 64; y < ty; y++) for (let x = cx - 44; x < cx + 46; x++) { const u = (x - cx) / 45; T.px(x, y, at(Ir, u < -0.5 ? 1 : u < 0.2 ? 1.8 : u < 0.7 ? 2.4 : 3)); } for (const hy of [ty - 56, ty - 34, ty - 12]) { for (let x = cx - 46; x < cx + 48; x++) { T.px(x, hy, Ir[3]); T.px(x, hy + 1, Ir[2]); T.px(x, hy + 2, Ir[1]); } }
  slab(T, cx - 48, ty - 2, cx + 50, ty + 4, 2.4, Wd); for (let k = 0; k < 18; k++) { const hw = 46 - k * 2.2; T.hline(Math.round(cx - hw), Math.round(cx + hw) - 1, ty - 64 - k, k < 1 ? St[3] : at(Ir, 1.6 + (k % 3 === 0 ? 0.5 : 0))); T.px(Math.round(cx + hw) - 1, ty - 64 - k, Cd[3]); } T.rect(cx - 3, ty - 88, 6, 6, Ir[2]);
  for (const lx of [cx + 52, cx + 64]) T.vline(lx, ty - 40, yb - 8, at(Wd, 2.2)); for (let y = ty - 36; y < yb - 10; y += 8) T.hline(cx + 52, cx + 64, y, at(Wd, 2.4));
  T.rect(cx - 6, ty + 4, 6, sh - 12 + 0, Ir[2]); T.vline(cx - 1, ty + 4, yb - 10, Ir[3]); T.rect(cx - 12, yb - 58, 18, 4, Ir[3]); wheel(T, cx - 20, yb - 56, 6, { n: 6 }); rim(T, 0, 0, W, yb); });

// 20: the engine house: a tall brick front (130 to the eave) with four arched windows (22 x 56, one dim and lit), a bob wall rising over it with an arched opening that shows the dark rocking beam, a door 72 x 42, a stack behind
export const engineHouse = () => mk(400, 330, (T, W, H) => { const yb = H - 2, x0 = 20, x1 = 330, hh = 130;
  stack(T, 70, yb - hh + 6, 30, 20, 190, { seed: 7, hp: 26 }); brick(T, x0, yb - hh, x1, yb, { ref: yb, seed: 70, bw: 16 }); slab(T, x0 - 5, yb - hh - 7, x1 + 5, yb - hh, 3.2, Ea);
  [60, 112, 164, 216].forEach((cx, i) => { const w = 22, h = 62, hw = w / 2, spring = yb - 24 - (h - hw); for (let y = yb - 24 - h - 4; y < yb - 24; y++) for (let x = cx - hw - 4; x < cx + hw + 4; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy), outer = dy > 0 ? r <= hw + 4 : Math.abs(dx) <= hw + 4, inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw; if (!outer) continue;
      if (inn) { const lt = i === 2; T.px(x, y, lt ? ((x === cx || y === yb - 24 - 38) ? Dp[1] : at(Wd, (y > yb - 24 - 26 ? 3 : 2))) : at(Dp, 0.3)); if (!lt && (x - cx + 11) % 7 === 3) T.px(x, y, at(Ir, 2)); } else T.px(x, y, dy > 0 && r > hw + 3 ? (dx > 0 ? Cd[3] : Bk[2]) : at(Ea, 3.3 + (dx > 0 ? 0.4 : 0))); } slab(T, cx - hw - 4, yb - 24, cx + hw + 4, yb - 20, 3, Ir); });
  const bx0 = 232, bx1 = 322, by0 = yb - hh - 7 - 62; brick(T, bx0, by0, bx1, yb - hh - 7, { ref: yb - hh - 7, seed: 71, bw: 16 }); eave(T, bx0 - 5, bx1 + 5, by0 - 5, 5); const ocx = 277; for (let y = by0 + 8; y < yb - hh - 7; y++) for (let x = ocx - 22; x < ocx + 22; x++) { const dy = (by0 + 8 + 22) - y; if (dy > 0 && Math.hypot(x + 0.5 - ocx, dy) > 22) continue; T.px(x, y, at(Dp, 0.2)); }
  T.rect(ocx - 28 + 6, by0 + 38, 60, 6, Ir[1]); T.rect(ocx - 4, by0 + 30, 8, 24, Ir[1]); T.rect(ocx - 22, by0 + 34, 6, 14, Ir[1]); T.rect(ocx + 18, by0 + 34, 6, 14, Ir[1]);
  door(T, 292, yb, { kind: 'corbel', stoop: { h: 5, d: 12 } }); T.rect(250, yb - 18, 26, 2, Bk[3]); rim(T, x0 - 5, yb - hh - 70, x1 + 5, yb); });

export const B = [
  { k: 'ci_tenement_block', title: 'The tenement block: three storeys of half-bricked windows, one ember pane, a door and stoop under an iron lean-to, a chimney row', paint: tenementBlock },
  { k: 'ci_loft_workshop', title: 'A two-storey workshop: a loft loading door with a hoist beam, pulley, rope and hung sack, a door and a barred window below', paint: loftWorkshop },
  { k: 'ci_bolthole_front', title: 'The Pennyless bolthole front: a bricked sally-hole under a chalk mark, tally scratches, the proper doorway beside it, a bracket lamp', paint: bolthole },
  { k: 'ci_chandlery_gable', title: 'The burnt chandlery gable: ragged brick, scorched windows, a charred doorway, bare rafters, a fallen beam on rubble with embers', paint: chandleryGable },
  { k: 'ci_gutted_tenement', title: 'A gutted tenement with the sky through it: two piers, a torn back wall, joists and a hanging stair', paint: guttedTenement },
  { k: 'ci_cold_hearth', title: 'The Cold Hearth tavern: brick below, scorched boards above, a double door with a stoop, one dim pane and an iron sign on a bracket', paint: coldHearth },
  { k: 'ci_coke_bank', title: 'A coke-oven bank: seven flat arched iron oven doors in two groups either side of a door, tie rods, one ajar and dim', paint: cokeBank },
  { k: 'ci_quench_house', title: 'The quench house: a door and a barred window, a cast-iron cooling trough along the foot and a hand pump on a stone base', paint: quenchHouse },
  { k: 'ci_water_tower', title: 'A water tower: a banded tank on a braced timber stage, a ladder, a down pipe with a valve wheel, a brick plinth', paint: waterTower },
  { k: 'ci_engine_house', title: 'The engine house: tall arched windows, a bob wall with the dark rocking beam in its arch, a door and a tall stack behind', paint: engineHouse },
];
