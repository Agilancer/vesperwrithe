// Rookeries bgobj, part B: towers, tanks, yards and roof furniture (items 11..20).
//  rk_dovecote_tower    a narrow board tower 90 wide and 200 tall: rows of holes with landing boards, a pitched cap, a rubble foot; no door, grey pigeons on the boards
//  rk_stair_house       a boxed roof-hatch stair-house with a plank door, shed roof and flue, on a roof section
//  rk_stair_tower       an outside stair tower of lashed poles: two flights of 16-px risers and rope-railed landings
//  rk_cistern_stand     an iron-banded timber tank on a stand, a ladder, an overflow pipe and a drip tub
//  rk_water_tower       a timber tank 60 wide on four braced posts, 160 tall, with a ladder and a standpipe
//  rk_laundry_yard      four lashed poles and three sagging lines tied to them, flat sheets and cloths, lowest hems over 100
//  rk_coop_yard         stacked hen coops with slatted fronts on a board front, a hurdle fence and its gate
//  rk_chimney_cluster   a broad brick stack with five pots and a slim neighbour, on a roof edge
//  rk_rope_anchor       a rope-bridge anchor: two stout posts, the deck's first planks on two ropes, hand ropes, stays to the roof
//  rk_shuttered_front   a tenement front with every window shuttered, a single lit slit, a batten door
import { mk, Cv, ten, wall, beam, post, door, win, tarTop, tinRoof, shedEnd, gable, chimney, pot, edge, FAM, Bk, St, Dp, Wd, Ir, Ea, Gm, Rg, Rp, Sh, Gr, Lf, at, hash, barrel, crate, sack, ladder, rope, pole, lash, stairRun, deck, holes, ledge, flue, downpipe, pigeon, sheet, shirt } from './_bgobj_kit.mjs';
import { hut, roofSlab } from './_bgobj_a.mjs';

const dovecoteTower = () => mk(150, 290, (T, W, H) => { const x0 = 30, w = 90, F = FAM.silv, top = H - 200;
  wall(T, x0, H - 24, x0 + w, H, { f: FAM.rub, kind: 'rubble', sd: 5 }); T.hline(x0, x0 + w - 1, H - 24, St[4]);
  wall(T, x0 + 2, top, x0 + w - 2, H - 24, { f: F, kind: 'lap', sd: 6 }); T.vline(x0 + 2, top, H - 25, F[0]); T.vline(x0 + w - 3, top, H - 25, F[3]);
  for (let r = 0; r < 6; r++) { const y = top + 26 + r * 26; holes(T, x0 + 14, y, 6, 12, 7); ledge(T, x0 + 6, x0 + w - 6, y + 10, F); }
  gable(T, x0 - 4, x0 + w + 4, top, 28, { f: F, sd: 7, kind: 'board' }); T.rect(x0 + w / 2 - 3, top - 36, 6, 8, Bk[2]);
  for (const [x, y, d] of [[x0 + 12, top + 36, 1], [x0 + 38, top + 62, -1], [x0 + 64, top + 62, 1], [x0 + 22, top + 114, -1], [x0 + 54, top + 140, 1]]) pigeon(T, x, y, d); edge(T); });

const stairHouse = () => mk(190, 170, (T, W, H) => { const yb = H - 18; roofSlab(T, 12, 178, yb, 18);
  hut(T, 36, 104, yb, { f: FAM.drift, kind: 'board', roof: 'shed', dir: -1, door: 34, dk: 'batten', h: 98, pipe: 84, sd: 21 }); T.rect(36 + 74, yb - 70, 20, 20, FAM.drift[1]); // a small boarded vent under the eave
  for (let i = 0; i < 4; i++) T.vline(36 + 76 + i * 5, yb - 70, yb - 51, FAM.drift[0]); crate(T, 156, yb, 26, 24); edge(T); });

const stairTower = () => mk(230, 236, (T, W, H) => { const F = FAM.silv, f1 = H - 96, f2 = H - 192;
  for (const x of [20, 56]) pole(T, x, f1 - 36, H, FAM.drift, 5); for (const x of [150, 190]) pole(T, x, f2 - 36, H, FAM.drift, 5); pole(T, 104, f1 + 20, H, FAM.drift, 5); pole(T, 104, f2 + 30, f1 - 4, FAM.drift, 5);
  deck(T, 14, 76, f1, F, { rail: 'rope', post: 28 }); deck(T, 144, 206, f2, F, { rail: 'rope', post: 28 });
  stairRun(T, 150, H, 78, f1, FAM.fresh, { pf: FAM.drift, every: 2 }); stairRun(T, 76, f1, 146, f2, FAM.fresh, { pf: FAM.drift, every: 2 });
  for (const [x, y] of [[18, f1 + 40], [18, H - 40], [150, f2 + 40], [150, H - 60]]) for (let i = 0; i < 30; i++) { T.px(x + 4 + i, y + Math.round(i * 0.9), FAM.drift[2]); T.px(x + 5 + i, y + Math.round(i * 0.9), FAM.drift[3]); }
  for (const [x, y] of [[20, f1 + 4], [56, f1 + 4], [150, f2 + 4], [190, f2 + 4], [20, H - 44], [56, H - 44], [104, f1 + 34], [104, f2 + 40]]) lash(T, x, y, 7); edge(T); });

const cisternStand = () => mk(170, 160, (T, W, H) => { const tx = 30, tw = 80, th = 46, ty = H - 30 - th, F = FAM.silv;
  for (const x of [tx + 6, tx + tw - 10]) pole(T, x, H - 30, H, FAM.drift, 5); for (let i = 0; i < 20; i++) { T.px(tx + 10 + i * 3, H - 8 - Math.round(i * 1.0), FAM.drift[2]); T.px(tx + 11 + i * 3, H - 8 - Math.round(i * 1.0), FAM.drift[2]); } beam(T, tx - 6, H - 33, tx + tw + 6, H - 28, F, { t: 2 });
  for (let x = tx; x < tx + tw; x++) for (let y = ty; y < ty + th; y++) { const s = (x - tx) % 8; T.px(x, y, s === 0 ? Bk[1] : x === tx + tw - 1 ? Bk[4] : s > 5 ? Bk[4] - 0 && Bk[3] : Bk[3]); }
  for (const hy of [4, 20, 36]) { T.rect(tx - 1, ty + hy, tw + 2, 3, Ir[3]); T.hline(tx - 1, tx + tw, ty + hy, Ir[4]); } beam(T, tx - 2, ty - 5, tx + tw + 2, ty, F, { t: 2 }); T.hline(tx + 2, tx + tw - 3, ty - 6, F[3]);
  ladder(T, tx + tw + 8, ty - 4, H, 13, FAM.drift); downpipe(T, tx - 14, ty + 8, H - 6); T.hline(tx - 14, tx + 2, ty + 8, Ir[3]); barrel(T, tx - 26 + 4, H, 30, 24, { top: true }); edge(T); });

const waterTower = () => mk(130, 220, (T, W, H) => { const cx = 62, tw = 62, th = 52, legH = 108, ty = H - legH - th, F = FAM.silv;
  for (const dx of [-26, 20]) pole(T, cx + dx, ty + th, H, FAM.drift, 6); for (const dx of [-14, 14]) pole(T, cx + dx - 2, ty + th, H - 8, FAM.cool, 5);
  for (let i = 0; i < 38; i++) { T.px(cx - 24 + i, ty + th + 30 + Math.round(i * 1.6), FAM.drift[2]); T.px(cx + 18 - i, ty + th + 30 + Math.round(i * 1.6), FAM.drift[2]); T.px(cx - 23 + i, ty + th + 30 + Math.round(i * 1.6), FAM.drift[3]); T.px(cx + 19 - i, ty + th + 30 + Math.round(i * 1.6), FAM.drift[1]); }
  beam(T, cx - tw / 2 - 4, ty + th, cx + tw / 2 + 4, ty + th + 6, F, { t: 2 });
  for (let x = cx - tw / 2; x < cx + tw / 2; x++) for (let y = ty; y < ty + th; y++) T.px(x, y, (x - cx + tw / 2) % 7 === 0 ? Bk[1] : x === cx + tw / 2 - 1 ? Bk[4] : Bk[3]);
  for (const hy of [5, 24, 43]) { T.rect(cx - tw / 2 - 1, ty + hy, tw + 2, 3, Ir[3]); T.hline(cx - tw / 2 - 1, cx + tw / 2, ty + hy, Ir[4]); } tinRoof(T, cx - tw / 2 - 2, cx + tw / 2 + 2, ty, { ov: 2 });
  ladder(T, cx + tw / 2 + 6, ty + 6, H, 12, FAM.drift); downpipe(T, cx + tw / 2 - 4, ty + th - 6, H - 2); edge(T); });

const laundryYard = () => mk(400, 196, (T, W, H) => { const poles = [[28, 150], [150, 156], [268, 148], [372, 154]], F = FAM.drift, ys = (h) => H - h + 8;
  for (const [x, h] of poles) { pole(T, x, H - h, H, F, 5); beam(T, x - 5, H - h + 4, x + 10, H - h + 8, FAM.silv, { t: 2 }); lash(T, x - 1, H - h + 3, 7); T.rect(x + 8, H - h + 8, 2, 4, Rp[3]); for (let i = 0; i < 26; i++) T.px(x + 2 + Math.round(i * 0.9), H - h + 12 + i, Rp[2]); T.rect(x + 22, H - 3, 3, 3, F[1]); }
  for (let i = 0; i < poles.length - 1; i++) { const [xa, ha] = poles[i], [xb, hb] = poles[i + 1], ya = ys(ha), yb2 = ys(hb), n = Math.round((xb - xa) / 17); rope(T, xa + 4, ya, xb + 1, yb2, 8, Rp[3], 2);
    for (let j = 1; j < n; j++) { const t = j / n, x = Math.round(xa + 4 + (xb - xa - 3) * t), y = Math.round(ya + (yb2 - ya) * t + 4 * 8 * t * (1 - t)) + 2; if ((j + i * 2) % 5 === 4) continue; const k = (i * 2 + j) % 5; T.px(x + 4, y - 1, Rp[1]);
      if (k === 0) sheet(T, x - 7, y, 24, 34, Gm, 1.3, { f: j }); else if (k === 1) sheet(T, x - 5, y, 18, 28, Sh, 1.2, { f: j }); else if (k === 2) sheet(T, x - 4, y, 12, 14, Rg, 1.8, { f: j }); else if (k === 3) shirt(T, x - 6, y, Gm, 1.1); else sheet(T, x - 6, y, 22, 30, Rg, 1.8, { f: j + 3 }); } }
  barrel(T, 96, H, 36, 36); crate(T, 316, H, 28, 26); edge(T); });

const coopYard = () => mk(250, 150, (T, W, H) => { const x0 = 30, w = 150, F = FAM.silv;
  wall(T, x0, H - 100, x0 + w, H, { f: F, kind: 'board', sd: 31 }); tarTop(T, x0, x0 + w, H - 100, { f: F, ov: 4 });
  const coop = (cx, yb, cw, ch) => { const cx0 = Math.round(cx - cw / 2); beam(T, cx0 - 2, yb - ch - 4, cx0 + cw + 2, yb - ch, FAM.drift, { t: 2 }); T.rect(cx0, yb - ch, cw, ch, FAM.drift[1]); for (let x = cx0 + 4; x < cx0 + cw - 3; x += 5) T.vline(x, yb - ch + 4, yb - 5, FAM.drift[3]); T.rect(cx0 + 2, yb - ch + 2, cw - 4, 2, Ir[2]); T.rect(cx0 + 2, yb - 4, cw - 4, 2, Ir[2]); for (const dx of [3, cw - 6]) T.rect(cx0 + dx, yb, 3, 5, FAM.drift[0]); };
  coop(x0 + 36, H - 64, 54, 36); coop(x0 + 100, H - 64, 52, 36); coop(x0 + 36, H - 4, 54, 34); coop(x0 + 100, H - 4, 52, 34);
  for (const dx of [-8, 160]) pole(T, x0 + dx, H - 40, H, FAM.drift, 4); // the hurdle fence and its gate (36 tall: a gate in a fence, not a doorway)
  for (let x = x0 + w + 10; x < W - 20; x += 5) { T.vline(x, H - 36, H - 1, x % 10 ? FAM.drift[2] : FAM.drift[1]); } T.rect(x0 + w + 10, H - 34, W - 20 - (x0 + w + 10), 3, FAM.drift[3]); T.rect(x0 + w + 10, H - 10, W - 20 - (x0 + w + 10), 3, FAM.drift[3]); for (let i = 0; i < 30; i++) T.px(x0 + w + 12 + i, H - 33 + Math.round(i * 0.7), FAM.drift[0]); edge(T); });

const chimneyCluster = () => mk(190, 150, (T, W, H) => { const yb = H - 18; roofSlab(T, 12, 178, yb, 18);
  chimney(T, 74, yb, 56, 56, { pots: 5, sd: 3 }); chimney(T, 130, yb, 18, 40, { pots: 2, sd: 8 }); chimney(T, 28, yb, 16, 30, { pots: 1, sd: 6 });
  T.rect(46, yb - 22, 14, 3, Ir[3]); for (let i = 0; i < 6; i++) T.px(46 + i, yb - 24 - i, Ir[3]); barrel(T, 160, yb, 26, 24); edge(T); });

const ropeAnchor = () => mk(210, 140, (T, W, H) => { const yb = H - 18; roofSlab(T, 6, 130, yb, 18); beam(T, 2, yb - 3, 134, yb, FAM.silv, { t: 2 });
  for (const x of [34, 70]) { pole(T, x, yb - 62, yb, FAM.drift, 7); lash(T, x, yb - 56, 7); lash(T, x, yb - 20, 7); T.rect(x - 1, yb - 64, 9, 3, Ir[3]); }
  for (let i = 0; i < 18; i++) { T.px(48 + i, yb - 52 + i, FAM.drift[2]); T.px(49 + i, yb - 52 + i, FAM.drift[3]); }
  // the bridge's first span going off to the right on two ropes: deck of planks 12 wide and 6 thick, hand ropes at 34 from the post heads to hung rail uprights
  const y0 = yb - 16, y1 = yb - 8; for (let x = 76; x < W; x += 13) { const t = (x - 76) / (W - 76), y = Math.round(y0 + (y1 - y0) * t + 4 * 6 * t * (1 - t) * 0.4); T.rect(x, y, 12, 6, Wd[2] - 0 && FAM.silv[2]); T.hline(x, x + 11, y, FAM.silv[3]); T.hline(x, x + 11, y + 5, FAM.silv[0]); T.vline(x + 12, y, y + 5, Dp[0]); }
  rope(T, 70, y0 + 6, W, y1 + 6, 2, Rp[3], 2); rope(T, 74, yb - 58, W, y1 - 34, 3, Rp[3], 2); for (let x = 90; x < W; x += 28) { const t = (x - 76) / (W - 76), yy = Math.round(y0 + (y1 - y0) * t); T.vline(x, yy - 28 + Math.round(t * 2), yy, Rp[2]); T.vline(x + 1, yy - 28, yy, Rp[1]); }
  T.line(70, yb - 36, 76, y0 + 4, Rp[2]); post(T, 118, yb - 14, yb, 4, FAM.drift); edge(T); });

const shutteredFront = () => mk(260, 240, (T, W, H) => { ten(T, { x: 22, w: 216, yb: H, f: FAM.silv, sd: 9, hs: [92, 84], ex: [[0, 0], [-3, 3]], door: { dx: 92, k: 'batten', stoop: true }, win: [[[30, 'shut2'], [162, 'shut2']], [[30, 'shut2'], [78, 'shut2'], [124, 'shut2', 0, { lit: true }], [176, 'shut2']]], roof: { k: 'flat', par: 10 }, chim: [[188, 26, 3, 18]] });
  for (let i = 0; i < 5; i++) { const x = 40 + i * 41, y = H - 176 + 34 + 4; for (let j = 0; j < 12; j++) { T.px(x, y + 34 + j, FAM.cool[0]); T.px(x + 1, y + 34 + j, FAM.cool[1]); } } edge(T); });

export const B = [
  { k: 'rk_dovecote_tower', title: 'A narrow board dovecote tower with rows of holes and a pitched cap', paint: dovecoteTower },
  { k: 'rk_stair_house', title: 'A boxed roof-hatch stair-house with a plank door', paint: stairHouse },
  { k: 'rk_stair_tower', title: 'An outside stair tower of lashed poles with two flights and landings', paint: stairTower },
  { k: 'rk_cistern_stand', title: 'An iron-banded timber cistern on a stand with a ladder', paint: cisternStand },
  { k: 'rk_water_tower', title: 'A timber water tower on four braced posts', paint: waterTower },
  { k: 'rk_laundry_yard', title: 'Four lashed poles and three lines of flat washing', paint: laundryYard },
  { k: 'rk_coop_yard', title: 'Stacked hen coops on a board front with a hurdle fence', paint: coopYard },
  { k: 'rk_chimney_cluster', title: 'A broad brick stack with five pots on a roof edge', paint: chimneyCluster },
  { k: 'rk_rope_anchor', title: 'A rope-bridge anchor: posts, first planks, hand ropes', paint: ropeAnchor },
  { k: 'rk_shuttered_front', title: 'A tenement front with every window shuttered, one lit slit', paint: shutteredFront },
];
