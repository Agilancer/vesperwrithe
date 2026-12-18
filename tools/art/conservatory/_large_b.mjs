// Thorn Conservatory large B: the cistern and pump, the fern stand, the seed cabinet, the propagating case on its hot-bed and the
// Mother-of-thorns (roster in _large_a.mjs).
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, DP, ST, IR, BK, WD, GR, LF, VG, MS, MO, FL, FS, BZ, GD, EA, WT, BN, RT, RU, DT, FB, RB,
  PW, GZ, TC, CANE, LV, SL, DL, MH, LD, BR, hl, vl, rc, on, line, along, spline, step, shade, box, drum, pipeH, pipeV, lathe, strut, bolt, rustRun,
  flake, painted, paintedCol, pane, sashV, sashH, cane, leaf, leaflet, hip, pot, fern, compost, plank, grow, growPath, branchOf } from './_large_kit.mjs';

// a slate face: cleaved in long thin layers (a dark split with a lit lip under it, partial widths), chipped at the arrises, box-lit
function slate(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1; box(img, x, y, w, h, SL, o.b ?? 2, { hi: 2 });
  for (let k = 0; k < Math.max(1, Math.round(h / 7)); k++) { const yy = y + 3 + Math.floor(H(k, seed, 1) * (h - 6)), x0 = x + 2 + Math.floor(H(k, seed, 2) * w * 0.4), len = Math.round(w * (0.3 + 0.45 * H(k, seed, 3))); for (let i = 0; i < len && x0 + i < x + w - 2; i++) { img.px(x0 + i, yy, SL[1]); on(img, x0 + i, yy + 1, SL[3]); } }
  for (const [cx, cy] of [[x + w - 3, y], [x, y + h - 3]]) if (H(cx, cy, seed) > 0.4) { img.px(cx, cy, SL[1]); img.px(cx + 1, cy, SL[1]); img.px(cx + 1, cy + 1, SL[3]); } }
// a square nut and washer on a tie rod's end, rust bled under it
function nut(img, x, y) { rc(img, x - 1, y - 1, 5, 5, IR[1]); box(img, x, y, 3, 3, IR, 3, { hi: 1 }); img.px(x + 2, y, IR[5]); rustRun(img, x + 1, y + 4, 4, { w2: false }); }

// ================================================================ 5 the cistern and pump
const cistern = () => mk(130, 128, (img) => { const F = 127;
  // ---- the hollow cast-iron column that is also the downpipe: a moulded base, a ringed shaft, a lead hopper head at its top
  const cx0 = 7; paintedCol(img, cx0, F - 104, 8, 96, { dens: 0.12 }); for (const y of [F - 40, F - 72]) { drum(img, cx0 - 1, y, 10, 2, PW, 2, { hi: 2 }); }
  box(img, cx0 - 3, F - 9, 14, 9, PW, 2, { hi: 2 }); hl(img, cx0 - 2, F - 6, 12, PW[1]); drum(img, cx0 - 2, F - 11, 12, 2, PW, 2, { hi: 2 }); flake(img, cx0 - 3, F - 11, 14, 11, { seed: 4, dens: 0.18 });
  // rain over-spilling the hopper has streaked the shaft: a damp dark run with algae down its shaded side
  for (let y = F - 102; y < F - 20; y++) { if (H(y >> 2, 1, 7) > 0.25) on(img, cx0 + 1, y, PW[1]); if (y > F - 60 && H(y >> 1, 2, 7) > 0.5) on(img, cx0, y, GR[1]); }
  // the hopper: a lead box flared to a moulded rim, a raised bead border and a cast fern frond on its face, its neck into the column
  const hy = F - 120; for (let j = 0; j < 14; j++) { const hw = lerp(11, 6, Math.max(0, (j - 3) / 10)), x0 = Math.round(cx0 + 4 - hw), x1 = Math.round(cx0 + 4 + hw); for (let x = x0; x < x1; x++) { let t = 3 + (x === x1 - 1 ? 1 : x === x0 ? -1 : 0); if (j === 0) t = 5; else if (j === 1) t = 4; else if (j === 2) t = 1; if (j === 13) t = 2; img.px(x, hy + j, idx(LD, t)); } }
  for (let j = 4; j < 12; j++) { const hw = lerp(11, 6, Math.max(0, (j - 3) / 10)) - 2; on(img, Math.round(cx0 + 4 - hw), hy + j, LD[4]); on(img, Math.round(cx0 + 4 + hw) - 1, hy + j, LD[2]); }
  for (let j = 5; j < 11; j++) { on(img, cx0 + 4, hy + j, LD[4]); if (j % 2) { on(img, cx0 + 3, hy + j - 1, LD[4]); on(img, cx0 + 5, hy + j - 1, LD[4]); } }
  rc(img, cx0 + 1, hy + 14, 6, 3, LD[2]); hl(img, cx0 + 1, hy + 14, 6, LD[3]); for (const x of [cx0 - 3, cx0 + 9]) for (let j = 4; j < 9; j++) if (H(x, j, 3) > 0.4) on(img, x, hy + j + 1, BN[0]);
  // the branch out of the column's foot into the cistern's west end
  pipeH(img, cx0 + 8, F - 26, 12, 4, LD, 2); rc(img, cx0 + 12, F - 27, 3, 6, LD[3]); img.px(cx0 + 14, F - 27, LD[5]);
  // ---- the slate cistern: a plinth slab, two end slabs seen edge-on, the front slab; the back slab's rim and the water between
  slate(img, 22, F - 4, 74, 5, { seed: 2, b: 1 });
  // (its rim 37 over the floor: the brief's 34..40)
  rc(img, 26, F - 35, 66, 3, SL[2]); hl(img, 26, F - 35, 66, SL[4]); for (let x = 29; x < 89; x++) img.px(x, F - 32, x > 70 ? WT[3] : x > 40 ? GZ[3] : WT[2]); for (let x = 29; x < 89; x++) img.px(x, F - 33, WT[1]);
  slate(img, 28, F - 31, 61, 27, { seed: 5 }); slate(img, 24, F - 36, 5, 32, { seed: 7, b: 2 }); slate(img, 88, F - 36, 5, 32, { seed: 9, b: 3 });
  for (const [x, y] of [[31, F - 27], [83, F - 27], [31, F - 12], [83, F - 12]]) nut(img, x, y);
  // a lime-and-algae tide where the inlet weeps, algae at the foot, moss in the plinth joint
  for (let j = 0; j < 18; j++) { const w2 = 1 + Math.floor(j / 7); for (let i = 0; i < w2; i++) if (H(i, j >> 1, 5) > 0.3) on(img, 29 + i, F - 29 + j, j < 8 ? BN[0] : GR[1]); }
  for (let x = 29; x < 88; x++) { const hh = Math.floor(H(x >> 1, 3, 9) * 4); for (let j = 0; j < hh; j++) on(img, x, F - 5 - j, j === hh - 1 ? GR[2] : GR[1]); }
  // a deal lid over the east half of the cistern
  plank(img, 58, F - 39, 36, 4, { seed: 6, b: 2 }); for (const x of [64, 86]) { img.px(x, F - 38, IR[3]); img.px(x + 1, F - 38, IR[4]); }
  // ---- the pump: a slate block, a fluted cast-iron stand-pipe, the barrel with its spout, a domed cap, a link and a long lever handle
  const px = 104; slate(img, px - 8, F - 10, 17, 10, { seed: 11, b: 2 });
  for (let j = 0; j < 20; j++) for (let i = 0; i < 7; i++) { const t = 2 + ((i % 2) ? -1 : 0) + (i >= 5 ? 1 : 0) + (i === 0 ? -1 : 0); img.px(px - 3 + i, F - 30 + j, idx(PW, t)); } drum(img, px - 5, F - 12, 11, 2, PW, 2, { hi: 2 });
  lathe(img, px + 0.5, [[F - 54, 4], [F - 52, 6.5], [F - 50, 6], [F - 34, 6], [F - 32, 7], [F - 30, 5]], PW, 2); for (const y of [F - 44, F - 40]) { for (let i = -5; i < 6; i++) on(img, px + i, y, PW[1]); for (let i = -5; i < 6; i++) on(img, px + i, y + 1, PW[3]); }
  lathe(img, px + 0.5, [[F - 59, 1], [F - 58, 2.5], [F - 56, 3], [F - 55, 4.5], [F - 54, 5]], PW, 2, { smooth: true }); flake(img, px - 7, F - 59, 15, 49, { seed: 13, dens: 0.16 });
  // the spout: out of the barrel's east side, tapering, its lip turned down over the pail
  for (let i = 0; i < 12; i++) { const th = Math.max(2, Math.round(4 - i * 0.18)), y0 = F - 38 + Math.round(i * i * 0.02); for (let j = 0; j < th; j++) img.px(px + 6 + i, y0 + j, idx(PW, 2 + (j === 0 ? 2 : j === th - 1 ? -1 : 0))); } rc(img, px + 17, F - 36, 2, 3, PW[2]); img.px(px + 18, F - 36, PW[3]); img.px(px + 17, F - 33, DP[1]);
  // the link and the lever: a fulcrum lug on the cap, a link, the lever out to the west over the cistern, its grip turned down
  rc(img, px + 2, F - 63, 3, 5, IR[3]); img.px(px + 4, F - 63, IR[4]); img.px(px + 3, F - 61, DP[0]);
  strut(img, px + 3, F - 62, px - 34, F - 76, 3, PW, 2); for (let s = 0; s < 4; s++) { img.px(px - 35 - s, F - 76 + s, PW[2]); img.px(px - 36 - s, F - 76 + s, PW[1]); } lathe(img, px - 39, [[F - 73, 1.5], [F - 70, 2], [F - 67, 1.5]], PW, 2);
  rc(img, px - 1, F - 60, 2, 6, IR[2]); img.px(px, F - 60, IR[4]);
  flake(img, px - 40, F - 80, 44, 20, { seed: 17, dens: 0.2, cw: 3, ch: 2 });
  // the suction pipe: lead, out of the stand-pipe's foot, up and over the cistern's east end and down into the water
  pipeH(img, 92, F - 15, px - 95, 3, LD, 2); pipeV(img, 92, F - 38, 3, 24, LD, 2); for (let a = 0; a <= Math.PI / 2; a += 0.08) for (let q = 0; q < 3; q++) { const X = Math.round(89 + Math.cos(a) * (3 + q)), Y = Math.round(F - 38 - Math.sin(a) * (3 + q)); img.px(X, Y, idx(LD, 2 + (q === 2 ? 2 : q === 0 ? -1 : 0))); }
  pipeV(img, 84, F - 42, 3, 9, LD, 2); for (let a = Math.PI / 2; a <= Math.PI; a += 0.08) for (let q = 0; q < 3; q++) { const X = Math.round(89 + Math.cos(a) * (3 + q)), Y = Math.round(F - 38 - Math.sin(a) * (3 + q)); if (X < 87) img.px(X, Y, idx(LD, 2 + (q === 2 ? 2 : q === 0 ? -1 : 0))); }
  // ---- a zinc pail under the spout: tapered, hooped, a bail handle up, water level in it
  for (let j = 0; j < 13; j++) { const hw = lerp(7, 5.5, j / 12), x0 = Math.round(px + 18 - hw), x1 = Math.round(px + 18 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if (j === 0) t += 1; if (j === 4 || j === 10) t -= 1; if (j === 12) t -= 1; img.px(x, F - 12 + j, idx(LD, t)); } }
  for (let x = px + 12; x < px + 24; x++) img.px(x, F - 11, x > px + 19 ? WT[3] : WT[2]);
  for (let a = 0.15; a < Math.PI - 0.15; a += 0.06) img.px(Math.round(px + 18 + Math.cos(a) * 7), Math.round(F - 13 - Math.sin(a) * 6), a < 1.2 ? IR[4] : IR[2]);
  // ---- a briar cane along the foot of the slate and round the pump's block
  cane(img, [[130, F - 1], [118, F - 4], [px + 6, F - 12], [px - 2, F - 16], [92, F - 7], [70, F - 2], [52, F - 6]], 2, { seed: 7, leaves: 7, tp: 7 }); hip(img, 50, F - 9);
  return []; });

// ================================================================ 6 the fern stand
// maidenhair: wiry black stalks arching out, a fan of small round pinnules (2 px) at their ends
function maidenhair(img, cx, y, size, seed = 1) { for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k / 6 - 0.5) * 2.6, L = size * (0.6 + 0.4 * H(k, seed, 1)), tx = cx + Math.cos(a) * L, ty = y + Math.sin(a) * L * 0.8 + Math.abs(Math.cos(a)) * L * 0.4;
  const pts = spline([[cx, y], [cx + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.7], [tx, ty]], 8); along(pts, (x, yy) => img.px(Math.round(x), Math.round(yy), BK[1]), 0.4);
  for (let p = 0; p < 5; p++) { const t = 0.45 + p * 0.13, q = pts[Math.min(pts.length - 1, Math.floor(t * (pts.length - 1)))], ox = Math.round(q[0] + (p % 2 ? 1 : -1) * 1.5), oy = Math.round(q[1]); img.px(ox, oy, GR[3]); img.px(ox + 1, oy, GR[4]); img.px(ox, oy + 1, GR[2]); img.px(ox + 1, oy + 1, GR[3]); } } }
// hart's-tongue / bird's-nest: strap fronds arching out from the crown, lit along their upper edge, a dark midrib on the wide ones
function straps(img, cx, y, list, wide = 2) { for (const [tx, ty] of list) { const pts = spline([[cx, y], [cx + tx * 0.4, y + ty * 0.8], [cx + tx, y + ty]], 10); let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  along(pts, (x, yy, t, s, nx, ny) => { const ww = Math.max(1, wide * Math.sin(Math.min(1, t * 1.4 + 0.15) * Math.PI) + 0.4); for (let q = -ww / 2; q <= ww / 2; q += 0.5) { const v = (q + ww / 2) / Math.max(0.5, ww); img.px(Math.round(x + nx * q), Math.round(yy + ny * q), v > 0.7 ? GR[3] : v > 0.3 ? (wide > 2 && Math.abs(q) < 0.3 ? LF[2] : LF[3]) : LF[2]); } }, 0.3); } }
const fernStand = () => mk(98, 108, (img) => { const F = 107, cx = 49;
  // ---- the stem, the tripod of scroll legs, the trays with their pierced galleries, scroll brackets under each tray
  const scroll = (pts, curl, sd) => { along(spline(pts, 10), (x, y, t, s, nx, ny) => { img.px(Math.round(x), Math.round(y), PW[2]); img.px(Math.round(x + nx), Math.round(y + ny), nx > 0.2 || ny < -0.5 ? PW[3] : PW[1]); }, 0.3);
    const [ex, ey] = pts[pts.length - 1]; for (let a = 0; a < Math.PI * 1.6; a += 0.12) { const r = curl * (1 - a / 6), X = Math.round(ex + sd * (Math.cos(a) * r - r), 0), Y = Math.round(ey - Math.sin(a) * r); img.px(X, Y, a < 1.5 ? PW[3] : PW[2]); } };
  scroll([[cx - 1, F - 16], [cx - 10, F - 10], [cx - 22, F - 6], [cx - 27, F - 2]], 3, -1); scroll([[cx + 2, F - 16], [cx + 11, F - 10], [cx + 23, F - 6], [cx + 27, F - 2]], 3, 1);
  for (const x of [cx - 30, cx + 26]) { rc(img, x, F - 2, 5, 3, PW[2]); hl(img, x, F - 2, 5, PW[4]); hl(img, x, F, 5, PW[1]); }
  paintedCol(img, cx - 2, F - 96, 5, 94, { dens: 0.12 }); rc(img, cx - 3, F - 3, 7, 3, PW[2]); hl(img, cx - 3, F - 3, 7, PW[4]);
  const trays = [[F - 32, 42], [F - 60, 30], [F - 86, 18]];
  for (const [ty, hw] of trays) { const brk = hw - 6; scroll([[cx + 1, ty + 16], [cx + brk * 0.5, ty + 10], [cx + brk, ty + 3]], 2, 1); scroll([[cx - 1, ty + 16], [cx - brk * 0.5, ty + 10], [cx - brk, ty + 3]], 2, -1); drum(img, cx - 3, ty + 14, 7, 2, PW, 2, { hi: 2 }); }
  // ---- the pots and their ferns: the bottom tray first (its fronds reach up behind the middle tray), then the middle, then the top
  const potsOn = [
    [F - 32, [[cx - 32, 'pan', 16, 5, (x, y) => maidenhair(img, x, y - 1, 11, 3)], [cx - 13, 'pot', 11, 10, (x, y) => straps(img, x, y, [[-9, -12], [-3, -17], [4, -16], [10, -9], [12, -3]], 2)],
      [cx + 12, 'pot', 13, 11, (x, y) => fern(img, x, y, [[-14, -6], [-8, -15], [0, -19], [8, -16], [15, -7], [17, 2], [-15, 3]], { b: 3, pin: 3, seed: 5 })], [cx + 33, 'tom', 8, 11, (x, y) => straps(img, x, y, [[-4, -9], [1, -12], [5, -8]], 1)]]],
    [F - 60, [[cx - 20, 'pot', 12, 10, (x, y) => straps(img, x, y, [[-8, -10], [-3, -15], [3, -15], [8, -10], [-10, -3], [10, -3]], 3)], [cx + 1, 'pan', 13, 5, (x, y) => maidenhair(img, x, y - 1, 9, 7)],
      [cx + 21, 'pot', 11, 9, (x, y) => fern(img, x, y, [[10, 6], [13, 14], [6, 18], [-4, -9], [3, -11]], { b: 3, pin: 3, seed: 9 })]]],
    [F - 86, [[cx - 9, 'pot', 9, 8, (x, y) => maidenhair(img, x, y - 1, 8, 11)], [cx + 10, 'pot', 10, 8, (x, y) => straps(img, x, y, [[-6, -8], [-1, -11], [4, -9], [7, -4]], 2)]]]];
  for (const [ty, list] of potsOn) { for (const [x, kind, w, h, plant] of list) { const top = pot(img, x, ty - 1, w, h, { kind, seed: x + ty }); plant(x, top); }
    // the tray: a flat iron dish edge-on, its rim rolled, a pierced gallery of loops along its edge
    const hw = trays.find((t) => t[0] === ty)[1]; drum(img, cx - hw, ty, hw * 2, 3, PW, 2, { hi: 2 }); hl(img, cx - hw, ty + 2, hw * 2, PW[1]); hl(img, cx - hw + 1, ty + 3, hw * 2 - 2, DP[1]);
    for (let x = cx - hw + 1; x < cx + hw - 1; x += 4) { img.px(x, ty - 1, PW[2]); img.px(x, ty - 2, PW[3]); img.px(x + 1, ty - 3, PW[3]); img.px(x + 2, ty - 2, PW[2]); img.px(x + 2, ty - 1, PW[1]); } hl(img, cx - hw, ty - 4, hw * 2, PW[3]); hl(img, cx - hw + hw, ty - 4, hw, PW[4]);
    flake(img, cx - hw, ty - 4, hw * 2, 7, { seed: ty, dens: 0.16, cw: 3, ch: 2 }); }
  // the finial on the stem over the top tray: a cast acorn in its cup
  lathe(img, cx + 0.5, [[F - 103, 0.8], [F - 101, 2], [F - 99, 2.6], [F - 97, 2.2], [F - 96, 3], [F - 94, 2.4], [F - 92, 1.2]], PW, 2);
  // two dead fronds dropped on the bottom tray (neglect) and a briar cane come up the stem from the floor
  for (let i = 0; i < 7; i++) { img.px(cx - 20 + i, F - 34 + (i > 4 ? 1 : 0), i % 2 ? RB[2] : RB[1]); if (i % 2) img.px(cx - 20 + i, F - 35, RB[1]); }
  cane(img, [[cx + 34, F], [cx + 22, F - 8], [cx + 4, F - 18], [cx + 2, F - 26], [cx - 4, F - 36], [cx - 10, F - 44]], 2, { seed: 21, leaves: 7, tp: 6 });
  return []; });

// ================================================================ 7 the seed cabinet
const seedCabinet = () => mk(80, 104, (img) => { const F = 103, X0 = 10, W = 58, top = F - 78;
  // ---- the carcass: plinth, cupboard of two fielded doors, a mid moulding, the drawer bank, the cornice
  box(img, X0 - 1, F - 5, W + 2, 6, MH, 1, { hi: 2 }); hl(img, X0, F - 2, W, MH[0]);
  for (const [dx, sd] of [[X0, -1], [X0 + W / 2, 1]]) { box(img, dx, F - 30, W / 2, 25, MH, 2, { hi: 1 }); for (let j = 4; j < 21; j++) for (let i = 4; i < W / 2 - 4; i++) { const e = Math.min(i - 4, W / 2 - 5 - i, j - 4, 20 - j); img.px(dx + i, F - 30 + j, idx(MH, e === 0 ? (j === 4 ? 3 : i === W / 2 - 5 ? 3 : 1) : e === 1 ? 2 : 2)); }
    img.px(dx + (sd < 0 ? W / 2 - 3 : 2), F - 18, BR[3]); img.px(dx + (sd < 0 ? W / 2 - 3 : 2), F - 17, BR[1]); }
  vl(img, X0 + W / 2, F - 30, 25, MH[0]); rc(img, X0 + W / 2 - 3, F - 21, 1, 3, BR[2]); img.px(X0 + W / 2 - 3, F - 20, DP[0]);
  rc(img, X0 - 1, F - 33, W + 2, 3, MH[2]); hl(img, X0 - 1, F - 33, W + 2, MH[4]); hl(img, X0 - 1, F - 31, W + 2, MH[1]);
  // the drawer bank: 6 rows x 5, each drawer 10 x 6 with a blank card in a brass frame and a brass cup pull; one drawer out (an empty slot)
  rc(img, X0, top + 4, W, F - 33 - top - 4, MH[0]); const out = [2, 3];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const x = X0 + 1 + c * 11 + (c > 2 ? 1 : 0), y = top + 5 + r * 7; if (r === out[0] && c === out[1]) { rc(img, x, y, 10, 6, DP[0]); hl(img, x, y + 5, 10, MH[1]); vl(img, x + 9, y, 5, DP[1]); continue; }
    box(img, x, y, 10, 6, MH, 2, { hi: 1 }); if (H(r, c, 3) > 0.7) shade(img, x + 1, y + 1, 8, 4, -1);
    rc(img, x + 3, y + 1, 4, 2, BR[1]); rc(img, x + 4, y + 1, 2, 1, H(r, c, 5) > 0.3 ? DL[3] : DL[2]); img.px(x + 6, y + 1, BR[2]);
    img.px(x + 4, y + 4, BR[3]); img.px(x + 5, y + 4, BR[2]); img.px(x + 4, y + 3, BR[1]); }
  // the cornice: a lit top, a cavetto in shade, a bead, projecting 2 px each side
  const crow = ['T', 'F', 'd', 'k', 'f']; crow.forEach((ch, j) => { for (let i = -2; i < W + 2; i++) { let t = { T: 4, F: 3, d: 1, k: 0, f: 2 }[ch]; if (i === W + 1 && t < 4) t += 1; img.px(X0 + i, top - 1 + j, MH[cl(t, 0, 4)]); } });
  // ---- on the cornice: the drawer that is out (its side seen, seed packets standing in it), a brass seed balance, a stoppered jar
  const dy = top - 2; box(img, X0 + 2, dy - 6, 14, 6, MH, 2, { hi: 1 }); vl(img, X0 + 2, dy - 6, 6, MH[3]);
  for (const [x, h, c] of [[X0 + 4, 5, DL[3]], [X0 + 7, 7, DL[2]], [X0 + 10, 6, BN[0]], [X0 + 13, 5, DL[3]]]) { for (let j = 0; j < h; j++) { img.px(x, dy - 6 - j + 2, c); img.px(x + 1, dy - 6 - j + 2, step(c, -1)); } img.px(x, dy - 6 - h + 2, step(c, 1)); }
  const bx = X0 + 32; box(img, bx - 6, dy - 3, 13, 3, MH, 2, { hi: 2 }); vl(img, bx, dy - 17, 14, BR[2]); vl(img, bx + 1, dy - 17, 14, BR[1]); hl(img, bx - 9, dy - 18, 20, BR[2]); hl(img, bx - 9, dy - 19, 20, BR[3]); img.px(bx, dy - 20, BR[4]); img.px(bx + 1, dy - 20, BR[3]);
  for (const sx of [bx - 9, bx + 10]) { line(img, sx, dy - 17, sx - 3, dy - 9, BR[1]); line(img, sx, dy - 17, sx + 3, dy - 9, BR[1]); for (let i = -4; i <= 4; i++) { img.px(sx + i, dy - 8, BR[i > 1 ? 3 : 2]); if (Math.abs(i) < 4) img.px(sx + i, dy - 7, BR[1]); } }
  for (let i = -2; i <= 2; i++) img.px(bx - 9 + i, dy - 9, DT[3]); img.px(bx - 9, dy - 10, DT[2]);
  drum(img, X0 + 47, dy - 10, 7, 10, GZ, 2, { hi: 1 }); for (let j = 4; j < 10; j++) for (let i = 1; i < 6; i++) img.px(X0 + 47 + i, dy - 10 + j, H(i, j, 3) > 0.5 ? DT[2] : DT[1]); rc(img, X0 + 48, dy - 13, 5, 3, MH[3]); hl(img, X0 + 48, dy - 13, 5, MH[4]); img.px(X0 + 52, dy - 9, MO[0]); img.px(X0 + 52, dy - 8, GZ[5]);
  // the side of the carcass catches the moon on its east arris
  vl(img, X0 + W, top + 4, F - top - 9, MH[3]);
  return []; });

// ================================================================ 8 the propagating case on its hot-bed
// the hot-bed's brick: a header bond (every brick shows its 5 px end), soft red with a few flared dark headers from the kiln's hot face
function headers(img, x, y, w, h, seed = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const course = Math.floor(j / 4), bx = (i + (course % 2) * 3) % 5, brick = Math.floor((i + (course % 2) * 3) / 5), jt = j % 4 === 3 || bx === 0, hv = H(brick, course, seed);
  if (jt) { img.px(x + i, y + j, FS[1]); continue; } let R = FS, t = 1; if (hv > 0.7) { R = SL; t = 2; } else if (hv < 0.3) t = 0; if (j % 4 === 0) t += 1; if (bx === 4 && hv > 0.5) t += 1; img.px(x + i, y + j, idx(R, t)); } }
const propagator = () => mk(152, 72, (img) => { const F = 71, X0 = 6, X1 = 146, bedTop = F - 30;
  // ---- the hot-bed: brick walls, a slate coping, an iron grating over the pipe chamber (the two hot pipes behind it), soot over the grating
  headers(img, X0, bedTop, X1 - X0, 30, 5);
  const gx0 = 56, gx1 = 98, gy0 = F - 23, gy1 = F - 5; for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) img.px(x, y, DP[0]);
  for (const py of [gy0 + 3, gy0 + 11]) pipeH(img, gx0, py, gx1 - gx0, 5, IR, 2);
  for (let x = gx0 + 1; x < gx1; x += 3) for (let y = gy0; y < gy1; y++) { img.px(x, y, IR[2]); img.px(x + 1, y, IR[1]); }
  box(img, gx0 - 2, gy0 - 2, gx1 - gx0 + 4, 2, IR, 2, { hi: 2 }); box(img, gx0 - 2, gy1, gx1 - gx0 + 4, 2, IR, 1, { hi: 1 }); vl(img, gx0 - 2, gy0, gy1 - gy0, IR[1]); vl(img, gx1 + 1, gy0, gy1 - gy0, IR[3]);
  for (const x of [gx0 - 1, gx1]) for (const y of [gy0 - 1, gy1]) img.px(x, y, IR[4]);
  for (let y = bedTop + 1; y < gy0 - 2; y++) for (let x = gx0 + 2; x < gx1 - 2; x++) if (H(x >> 1, y >> 1, 3) > 0.35 + (gy0 - y) * 0.05) on(img, x, y, step(img.get(x, y), -1));
  // white salts crept out of the joints low down, algae on the foot course
  for (const [x, y] of [[14, F - 9], [30, F - 13], [118, F - 6], [132, F - 14], [108, F - 18]]) { on(img, x, y, BN[0]); on(img, x + 1, y, BN[0]); on(img, x + 1, y + 1, FB[1]); }
  for (let x = X0; x < X1; x++) if (H(x >> 1, 7, 4) > 0.45) { on(img, x, F - 1, GR[1]); if (H(x, 8, 4) > 0.6) on(img, x, F - 2, GR[2]); }
  // the flow and return come in through the bed's west end from the boiler
  for (const py of [gy0 + 3, gy0 + 11]) { pipeH(img, 0, py, X0 + 2, 5, IR, 2); rc(img, X0 - 1, py - 1, 2, 7, IR[3]); img.px(X0, py - 1, IR[4]); }
  slate(img, X0 - 1, bedTop - 3, X1 - X0 + 2, 4, { seed: 3, b: 2 });
  // ---- the case: deal end boards and front board, a back board; four sloping lights seen square, their glass lapped and fogged with the
  // heat; the third propped open on its notched stay over pans of seedlings, a plunge thermometer in the bed
  const fb = bedTop - 3; plank(img, X0 + 1, fb - 7, X1 - X0 - 2, 7, { seed: 4, b: 2 }); for (const x of [X0 + 1, X1 - 5]) plank(img, x, fb - 28, 4, 21, { vert: true, b: 2, seed: x });
  plank(img, X0 + 5, fb - 29, X1 - X0 - 10, 3, { seed: 8, b: 1 });
  const LW = Math.floor((X1 - X0 - 10) / 4); for (let k = 0; k < 4; k++) { const lx = X0 + 5 + k * LW, open = k === 2, yb = open ? fb - 16 : fb - 7, yt = open ? fb - 36 : fb - 26;
    if (open) { for (let y = fb - 16; y < fb - 7; y++) for (let x = lx; x < lx + LW; x++) img.px(x, y, y > fb - 12 ? LF[1] : LF[0]);
      for (const [x, w] of [[lx + 3, 12], [lx + 18, 12]]) { pot(img, x + w / 2, fb - 7, w, 3, { kind: 'pan', algae: false, soil: true, seed: x }); for (let i = 1; i < w - 1; i += 2) { img.px(x + i, fb - 11, GR[3]); img.px(x + i, fb - 12, H(i, x, 2) > 0.5 ? GR[4] : GR[2]); } }
      vl(img, lx + 16, fb - 20, 10, BR[2]); vl(img, lx + 17, fb - 20, 10, BR[1]); img.px(lx + 16, fb - 21, BR[3]); img.px(lx + 17, fb - 21, BR[3]); }
    const behind = (x, y) => (y > yb - 6 && x % 4 === 1 && H(x >> 2, 1, 5) > 0.5 ? GR[2] : 0);
    const np = 3, pw0 = Math.floor((LW - 4) / np); for (let p = 0; p < np; p++) { const px0 = lx + 2 + p * pw0, pw = pw0 - (p < np - 1 ? 1 : 0); pane(img, px0, yt + 2, pw, yb - yt - 3, { algae: 0.22, fog: open ? 0.45 : 0.9, seed: k * 13 + p * 5, behind: open ? null : behind, glint: p === np - 1 }); for (let y = yt + 7; y < yb - 2; y += 6) for (let x = px0; x < px0 + pw; x++) { on(img, x, y, GZ[4]); on(img, x, y - 1, GZ[0]); } }
    for (let p = 1; p < np; p++) vl(img, lx + 1 + p * pw0, yt + 2, yb - yt - 3, DL[2]);
    plank(img, lx, yt, LW, 2, { b: 3, seed: lx, end: false }); plank(img, lx, yb - 1, LW, 3, { b: 2, seed: lx + 1, end: false }); plank(img, lx, yt, 2, yb - yt + 2, { vert: true, b: 2, seed: lx + 2 }); plank(img, lx + LW - 2, yt, 2, yb - yt + 2, { vert: true, b: 3, seed: lx + 3 });
    rc(img, lx + LW / 2 - 2, yb - 1, 4, 2, IR[3]); img.px(lx + LW / 2 + 1, yb - 1, IR[4]);
    if (open) { const sx = lx + LW - 7; for (let y = fb - 14; y < fb - 7; y++) { img.px(sx, y, IR[3]); img.px(sx + 1, y, (y % 2) ? IR[1] : IR[4]); } rc(img, sx - 1, fb - 15, 3, 1, IR[4]); } }
  return []; });

// ================================================================ 9 the Mother-of-thorns: a briar mass grown round a fallen glazing frame
const motherThorns = () => mk(222, 148, (img) => { const F = 147;
  // the frame: a roof light 186 x 40, its foot buried in the thicket at the west, lifted to 92 over the floor at the east by the canes,
  // bowed up in the middle; (u along it, v across it, v = 0 its lower edge)
  const A = [30, F - 8], th = 0.46, dx = Math.cos(th), dy = -Math.sin(th), nx = -Math.sin(th), ny = -Math.cos(th), Lf = 186, Wf = 40, bow = (u) => 5 * Math.sin(Math.PI * u / Lf);
  const toUV = (x, y) => { const px = x + 0.5 - A[0], py = y + 0.5 - A[1], u = px * dx + py * dy, v = px * nx + py * ny - bow(u); return [u, v]; };
  const atUV = (u, v) => [A[0] + u * dx + (v + bow(u)) * nx, A[1] + u * dy + (v + bow(u)) * ny];
  const up = -Math.PI / 2, C1 = [54, F - 4], C2 = [118, F - 5], C3 = [178, F - 4];
  // ---- the mass BEHIND the frame: canes grown from the three crowns, deep in shadow (no crests), their dark leaves the thicket's body.
  // Each starts stiff and nearly straight, then bends over under its own weight and droops to a tip; laterals off them droop sooner.
  const BACK = [[C2, up - 0.26, 150, -1, 2.8, 0.03, 0.95, 3.6, 1], [C2, up + 0.22, 160, 1, 2.8, 0.02, 0.9, 3.8, 2], [C2, up - 0.04, 120, 1, 2.4, 0.04, 1.0, 3.6, 3],
    [C1, up - 0.2, 96, -1, 2.4, 0.05, 0.85, 3, 4], [C1, up + 0.12, 124, 1, 2.6, 0.02, 0.85, 3.4, 5], [C3, up + 0.02, 150, -1, 2.6, 0.02, 0.92, 3.8, 6],
    [C3, up + 0.32, 96, 1, 2.2, 0.04, 0.8, 3, 7], [C1, up + 0.42, 80, 1, 2, 0.08, 0.7, 2.4, 8], [C2, up + 0.55, 104, 1, 2.2, 0.04, 0.75, 3, 9], [C3, up - 0.32, 120, -1, 2.2, 0.03, 0.85, 3.4, 10]];
  for (const [[x0, y0], a0, L, sd, w0, c1, c2, p, s] of BACK) { const par = grow(img, growPath(x0 + (H(s, 1, 3) - 0.5) * 6, y0, a0, L, sd, { seed: s, c1, c2, p, wander: 0.16 }), { w0, w1: 1, seed: 100 + s, far: true, gap: 7, leaves: 6, leafFrom: 0.3 });
    for (let k = 0; k < 2; k++) { const at = L * (0.34 + 0.28 * k + 0.1 * H(s, k, 5)), sd2 = H(s, k, 6) > 0.4 ? sd : -sd; grow(img, branchOf(par, at, sd2 * (0.55 + 0.4 * H(s, k, 7)), 22 + H(s, k, 8) * 24, sd2, { seed: s * 7 + k, c1: 0.1, c2: 0.6, p: 1.8 }), { w0: 1.8, w1: 1, seed: 140 + s * 3 + k, far: true, gap: 6, leaves: 5, leafFrom: 0.15 }); } }
  // ---- the frame: painted rails flaked to the iron, sash bars every 19 px (two bent, one snapped), panes mostly smashed
  const cells = new Map(); const cellOf = (u, v) => [Math.floor((u - 4) / 19), v < Wf / 2 ? 0 : 1];
  const state = (i, j) => { const k = i * 2 + j; if (!cells.has(k)) cells.set(k, H(i, j, 77) < 0.42 ? 'glass' : H(i, j, 78) < 0.5 ? 'shard' : 'hole'); return cells.get(k); };
  const barOff = (i, v) => (i === 6 ? Math.sin(v / Wf * Math.PI) * 4 : i === 7 ? Math.sin(v / Wf * Math.PI) * 3 : 0);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const [u, v] = toUV(x, y); if (u < 0 || u > Lf || v < 0 || v > Wf) continue;
    const rail = u < 3.5 || u > Lf - 3.5 || v < 3.5 || v > Wf - 3.5, mid = Math.abs(v - Wf / 2) < 1; let bar = false, bi = -1; for (let i = 1; i < 10; i++) { const bu = 4 + i * 19 + barOff(i, v); if (Math.abs(u - bu) < 1.1) { bar = true; bi = i; } }
    if (bi === 8 && v > Wf * 0.55 && v < Wf - 4) bar = false;
    if (rail || bar || mid) { let t = 2; if (rail) t = v > Wf - 1.3 ? 3 : u > Lf - 1.3 ? 3 : v < 1.3 || u < 1.3 ? 1 : 2; else if (bar) t = (u - 4) % 19 > 9.5 ? 1 : 2; img.px(x, y, PW[t]); continue; }
    const [ci, cj] = cellOf(u, v), st = state(ci, cj), lu = (u - 4) - ci * 19, lv = cj ? v - Wf / 2 : v;
    if (st === 'hole') continue;
    if (st === 'shard') { const jag = 3 + 7 * H(Math.floor(lu / 2), ci * 3 + cj, 81) + (lu < 5 || lu > 14 ? 5 : 0); if (lv > jag) continue; }
    const c = lv < 3 + H(Math.floor(lu / 2), ci, 83) * 3 ? (H(x >> 1, y >> 1, 84) > 0.5 ? GR[2] : GR[1]) : H(x >> 1, y >> 1, 85) > 0.8 ? MS[0] : lv > 13 ? GZ[1] : GZ[2]; img.px(x, y, c); }
  // the broken glass edges catch the moon; a glint on each whole pane; the paint flaked off the rails in clusters
  for (let y = 1; y < img.h - 1; y++) for (let x = 1; x < img.w - 1; x++) { const c = img.get(x, y); if (!GZ.includes(c) && c !== GR[1] && c !== GR[2] && c !== MS[0]) continue; const [u, v] = toUV(x, y); if (u < 0 || u > Lf || v < 0 || v > Wf) continue; if (!img.a(x, y - 1) || !img.a(x + 1, y)) img.px(x, y, H(x, y, 86) > 0.55 ? MO[0] : GZ[5]); else if (!img.a(x, y + 1)) img.px(x, y, GZ[0]); }
  flake(img, 0, 0, img.w, img.h, { seed: 7, dens: 0.24, cw: 3, ch: 3 });
  for (let i = 0; i < 9; i++) { if (state(i, 1) !== 'glass') continue; for (let s = 0; s < 5; s++) { const [X, Y] = atUV(4 + i * 19 + 14 - s * 0.5, Wf - 6 - s * 1.2); on(img, Math.round(X), Math.round(Y), s < 2 ? MO[0] : GZ[5]); } }
  // ---- the root crowns: gnarled knots of old wood where the canes come out of the ground, cut stubs on them
  for (const [rx, rw, rh] of [[C1[0], 14, 6], [C2[0], 20, 8], [C3[0], 15, 6]]) { for (let i = 0; i < rw; i++) { const u = (i + 0.5) / rw, hh = Math.max(1, Math.round(rh * Math.pow(Math.sin(u * Math.PI), 0.7) + (H(i >> 1, rx, 3) - 0.5) * 2)); for (let j = 0; j < hh; j++) { const knot = H((i + j) >> 1, j >> 1, rx) > 0.7;
      img.px(Math.round(rx - rw / 2) + i, F - j, j === hh - 1 ? (u > 0.55 ? BK[3] : BK[2]) : knot ? BK[0] : j < 2 ? BK[1] : u > 0.6 ? BK[2] : BK[1]); } }
    for (const [ox, h] of [[-rw * 0.3, 4], [rw * 0.25, 3]]) { const X = Math.round(rx + ox); for (let j = 0; j < h; j++) { img.px(X, F - rh + 1 - j, BK[2]); img.px(X + 1, F - rh + 1 - j, BK[3]); } img.px(X, F - rh + 1 - h, RB[2]); img.px(X + 1, F - rh + 1 - h, RB[3]); } }
  // ---- canes IN FRONT of the frame: thick old canes (4 -> 1) out of the crowns, stiff at the root and bending over and down to their tips,
  // crossing the frame and each other; the east crown's two shoulder the frame's raised end; laterals off them; one snapped and hanging;
  // sprawlers rooting along the floor. Leaves only on their outer halves, so the canes read.
  const FRONT = [[C2, up + 0.08, 176, -1, 4, 0.02, 1.0, 4.2, 21, [[0.4, 1, 0.75, 34], [0.66, -1, 0.6, 30]]], [C2, up + 0.36, 150, 1, 3.6, 0.01, 0.85, 3.8, 22, [[0.55, 1, 0.8, 30]]],
    [C3, up - 0.03, 168, -1, 3.8, 0.0, 0.95, 4.4, 23, [[0.6, 1, 0.9, 30], [0.38, -1, 0.7, 22]]], [C3, up + 0.1, 118, 1, 3.2, 0.02, 0.8, 3.6, 24, [[0.5, -1, 0.6, 22]]], [C1, up - 0.3, 104, -1, 3.4, 0.03, 0.8, 3, 25, [[0.45, 1, 0.7, 26]]],
    [C1, up + 0.2, 132, 1, 3.4, 0.01, 0.9, 3.6, 26, [[0.62, -1, 0.7, 32]]], [C2, up - 0.55, 86, -1, 2.6, 0.06, 0.7, 2.4, 27, []], [C3, up + 0.9, 62, 1, 2.4, 0.08, 0.45, 1.8, 28, []]];
  const tips = [];
  for (const [[x0, y0], a0, L, sd, w0, c1, c2, p, s, lats] of FRONT) { const pts = growPath(x0 + (H(s, 2, 3) - 0.5) * 8, y0, a0, L, sd, { seed: s, c1, c2, p, wander: 0.18 }); const par = grow(img, pts, { w0, w1: 1, seed: 200 + s, gap: 6.5, leaves: 8, leafFrom: 0.55 }); tips.push(pts[pts.length - 1]);
    for (const [f, sd2, turn, LL] of lats) { const bp = branchOf(par, L * f, sd2 * turn, LL, sd2, { seed: s * 5 + 1, c1: 0.12, c2: 0.55, p: 1.7 }); grow(img, bp, { w0: 2, w1: 1, seed: 260 + s, gap: 5.5, leaves: 6, leafFrom: 0.2 }); tips.push(bp[bp.length - 1]); } }
  // a cane snapped by the frame's fall: its stump stands up from the west crown, the broken length hangs from the snap by a strip of bark
  grow(img, growPath(C1[0] + 4, C1[1], up + 0.05, 46, 1, { seed: 31, c1: 0.02, c2: 0.05, wander: 0.1 }), { w0: 3, w1: 2.4, seed: 231, gap: 6, tip: false });
  const snap = [C1[0] + 4 + 46 * Math.cos(up + 0.05) + 1, C1[1] + 46 * Math.sin(up + 0.05)];
  grow(img, growPath(snap[0] + 1, snap[1] + 1, 1.25, 40, 1, { seed: 33, c1: 0.0, c2: 0.12, p: 1.5, wander: 0.08 }), { w0: 2.4, w1: 1, seed: 233, gap: 6, leaves: 9, leafFrom: 0.5 });
  img.px(Math.round(snap[0]), Math.round(snap[1]) - 1, RB[3]); img.px(Math.round(snap[0]) + 1, Math.round(snap[1]) - 1, RB[2]);
  // sprawlers along the floor, rooting where their tips touch it
  for (const [[x0, y0], a0, L, sd, s] of [[C2, -0.5, 66, 1, 41], [C1, Math.PI + 0.55, 50, -1, 42], [C3, -0.35, 42, 1, 43]]) grow(img, growPath(x0, y0 + 2, a0, L, sd, { seed: s, c1: 0.06, c2: 0.3, p: 1.6, wander: 0.1 }), { w0: 2.4, w1: 1, seed: 300 + s, gap: 6, leaves: 9, leafFrom: 0.3 });
  // a few dull hips at the tips of the high canes (never low)
  let nh = 0; for (const [x, y] of tips) { if (y > F - 60 || nh >= 5) continue; nh++; hip(img, Math.round(x) - 1, Math.round(y) + 1); }
  // ---- the litter at its foot: shards of the fallen glass (green, a moon edge on their upper side), dead leaves
  for (const [x, w, h] of [[6, 7, 3], [86, 8, 3], [100, 5, 2], [150, 6, 3], [196, 9, 3], [162, 4, 2], [206, 5, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w - j * 2; i++) { const X = x + i + j, Y = F - j; if (img.a(X, Y)) continue; img.px(X, Y, j === h - 1 ? (i > (w - j * 2) / 2 ? MO[0] : GZ[5]) : i === 0 ? GZ[1] : GZ[2]); }
  for (const [x, c] of [[94, RB[1]], [140, RB[2]], [190, BK[3]], [212, RB[1]]]) { if (!img.a(x, F)) { img.px(x, F, c); img.px(x + 1, F, step(c, -1)); img.px(x + 1, F - 1, c); } }
  return []; });

export const ITEMS = [
  lg('lg_cistern_pump', 'A slate cistern (rim 37) bolted with iron tie rods, a deal lid over half of it, fed by a hollow cast-iron column that is also the downpipe (a lead hopper head with a cast fern at its top, a branch into the cistern at its foot) and drawn by a fluted cast-iron hand pump on a slate block: a long lever on a link, a spout over a zinc pail, a lead suction pipe over the rim into the water; a briar cane along its foot', 'floor', cistern),
  lg('lg_fern_stand', 'A tiered cast-iron fern stand: a stem on a tripod of scroll legs, three round trays with pierced galleries on scroll brackets, an acorn finial; maidenhair, hart\'s-tongue, bird\'s-nest and sword ferns in pots and pans, a dead frond dropped, a briar cane up the stem', 'floor', fernStand),
  lg('lg_seed_cabinet', 'A mahogany seed cabinet: thirty small drawers with blank cards in brass frames and brass cup pulls (one drawer out: its slot dark, the drawer on the cornice with seed packets standing in it), a cupboard of two fielded doors, a moulded cornice; a brass seed balance and a stoppered jar of seed on top', 'floor', seedCabinet),
  lg('lg_propagation_case', 'A propagating case on a hot-bed: brick walls with a slate coping and an iron grating over the pipe chamber (the flow and return pipes run through it from the boiler); a deal case of four sloping glass lights fogged with the heat, one propped on its notched stay over pans of seedlings', 'floor', propagator),
  lg('lg_thorn_mother', 'The Mother-of-thorns: a briar mass grown round a fallen roof light (190 x 40, its painted bars flaked, two bent and one snapped, most panes smashed), lifted at one end by canes thick as a wrist in coils and arches from three root crowns, dark leaves and dull hips at their tips; shards of the glass, putty and dead leaves in the litter at its foot', 'floor', motherThorns),
];
