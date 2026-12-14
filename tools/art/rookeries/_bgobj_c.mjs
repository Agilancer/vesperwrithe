// Rookeries bgobj, part C: ends, lean-tos, alleys, scaffolds, patched and broken fronts (items 21..30).
//  rk_end_wall_lath      a tenement end wall in lime wash with one big spalled patch showing bare lath, a batten door, a downpipe
//  rk_lean_scullery      a boards-and-tin lean-to against a brick wall (seen end-on, its roof falling from the wall), a 72 x 42 door
//  rk_hatch_front        a chandler's counter hatch: a window cut in the boards, a counter board, the shutter propped up on two poles, and a batten door beside
//  rk_alley_mouth        a dark opening 56 wide between two leaning fronts, no door, a rope tied to wall hooks with a flat sheet
//  rk_privy_gantry       a plank cabin on stilts over a drop, a deck and its short ladder; the cabin's door is a full 72 x 42
//  rk_scaffold_front     a half-built front: new boards on the left, bare lath on the right, lashed-pole scaffold with two plank levels and a ladder
//  rk_dormer_garret      a two-storey front with a gabled garret on the roof and a loft hatch, a lintel door
//  rk_drainpipe_corner   a front corner: a lashed corner post, an iron gutter into a downpipe on straps, a rain barrel at its foot
//  rk_broken_tenement    a half-fallen front: the right side gone to its floor joists, rafters and lath against the sky
//  rk_gable_loft         a patched board gable end (fresh boards, a tin patch) with a loft hatch above a timber-posted door
import { mk, Cv, ten, wall, beam, post, door, win, tarTop, tinRoof, shedEnd, gable, chimney, pot, edge, FAM, Bk, St, Dp, Wd, Ir, Ea, Gm, Rg, Rp, Sh, Gr, Lf, at, hash, barrel, crate, sack, ladder, rope, pole, lash, stairRun, deck, holes, ledge, flue, downpipe, pigeon, sheet, shirt } from './_bgobj_kit.mjs';
import { hut, roofSlab } from './_bgobj_a.mjs';

// bare lath showing through broken plaster: dark between, lit lath 2 thick every 4, a ragged edge; inside(x, y) shapes it
const lath = (T, x0, y0, x1, y1, sd = 1, inside) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (inside && !inside(x, y)) continue; const r = (y - y0) % 4; T.px(x, y, r === 0 ? Wd[2] : r === 1 ? Wd[1] : Wd[0]); } };
const ragged = (x0, y0, x1, y1, sd, amp = 4) => (x, y) => { const d = Math.min(x - x0, x1 - 1 - x, y - y0, y1 - 1 - y); return d >= amp || d >= Math.floor(hash(x >> 1, y >> 1, sd) * amp); };

const endWall = () => mk(250, 330, (T, W, H) => { const xl = 28;
  ten(T, { x: xl, w: 176, yb: H, f: FAM.lime, kind: 'lime', sd: 21, hs: [92, 84, 84], ex: [[0, 0], [-3, 2], [-6, 4]], door: { dx: 40, k: 'batten', stoop: true }, win: [[[128, 'shut1']], [[28, 'pane'], [138, 'rag']], [[120, 'pane'], [160, 'shut2']]], roof: { k: 'shed', rise: 30, dir: 1 }, chim: [[18, 20, 3, 16]] });
  const px0 = xl + 54, py0 = H - 252 + 12, px1 = xl + 112, py1 = H - 118; wall(T, px0 - 2, py0 - 2, px1 + 2, py1 + 2, { f: FAM.lime, kind: 'board', sd: 3, clip: () => false }); lath(T, px0, py0, px1, py1, 3, ragged(px0, py0, px1, py1, 5, 6)); // a plaster lip round the patch
  for (let x = px0; x < px1; x += 3) { const y = py0 + 2 + Math.floor(hash(x, 1, 3) * 3); T.px(x, y, FAM.lime[2]); }
  downpipe(T, xl + 176 - 14, H - 240, H - 4); edge(T); });

const leanScullery = () => mk(340, 240, (T, W, H) => { const bx0 = 18, bx1 = 168;
  ten(T, { x: bx0, w: bx1 - bx0, yb: H, f: FAM.brick, kind: 'brick', sd: 7, hs: [92, 84], win: [[[40, 'shut1'], [110, 'pane']], [[30, 'pane'], [76, 'rag'], [120, 'shut2']]], roof: { k: 'flat', par: 6 }, chim: [[126, 34, 4, 20]] });
  hut(T, bx1, 150, H, { f: FAM.drift, kind: 'lap', roof: 'shed', dir: -1, door: 100, dk: 'batten', win: 34, wk: 'pane', pipe: 18, h: 100, sd: 14 });
  barrel(T, bx1 + 30, H, 30, 30); sack(T, bx1 + 134, H, 20, 22); edge(T); });

const hatchFront = () => mk(250, 230, (T, W, H) => { const xl = 22, F = FAM.silv, cx = xl + 56;
  ten(T, { x: xl, w: 206, yb: H, f: F, sd: 15, hs: [92, 84], ex: [[0, 0], [-4, 4]], door: { dx: 160, k: 'lintel' }, win: [[], [[30, 'shut1'], [90, 'pane'], [150, 'rag']]], roof: { k: 'shed', rise: 18, dir: -1 }, chim: [[190, 20, 2, 16]] });
  T.rect(cx - 38, H - 82, 76, 42, F[0]); T.rect(cx - 36, H - 80, 72, 38, Dp[1]); T.rect(cx - 36, H - 80, 72, 4, Dp[0]); T.rect(cx + 14, H - 78, 18, 34, Dp[2]); // the hatch: an opening 72 wide and 38 tall, a dark shop-less room behind
  beam(T, cx - 48, H - 42, cx + 48, H - 36, F, { t: 3 }); for (const dx of [-30, 28]) post(T, cx + dx, H - 36, H, 5, FAM.drift); T.rect(cx - 44, H - 36, 88, 3, F[0]);
  beam(T, cx - 40, H - 96, cx + 40, H - 91, F, { t: 2 }); for (const dx of [-36, 34]) pole(T, cx + dx, H - 91, H - 42, FAM.drift, 4); lash(T, cx - 37, H - 94); lash(T, cx + 33, H - 94); // the shutter leaf raised and propped on two poles
  T.rect(cx - 20, H - 56, 14, 14, Rg[1]); T.hline(cx - 20, cx - 7, H - 56, Rg[3]); T.rect(cx + 2, H - 52, 10, 10, Wd[2]); T.hline(cx + 2, cx + 11, H - 52, Wd[3]); edge(T); });

const alleyMouth = () => mk(380, 310, (T, W, H) => { const gx0 = 136, gx1 = 192;
  T.rect(gx0 - 18, H - 252, gx1 - gx0 + 36, 252, Dp[0]); wall(T, gx0 + 6, H - 210, gx1 - 6, H - 20, { f: FAM.drift, kind: 'board', sd: 77 }); T.rect(gx0 + 18, H - 22, 20, 2, Ir[2]);
  ten(T, { x: 14, w: 122, yb: H, f: FAM.silv, sd: 31, hs: [92, 84, 84], ex: [[0, 0], [0, 6], [0, 12]], win: [[[40, 'shut1'], [92, 'pane']], [[28, 'pane'], [82, 'rag']], [[36, 'shut2'], [86, 'pane']]], roof: { k: 'flat', par: 8 }, chim: [[40, 30, 3, 18]] });
  ten(T, { x: 192, w: 160, yb: H, f: FAM.drift, kind: 'lap', sd: 32, hs: [92, 84, 84], ex: [[0, 0], [-6, 0], [-12, 0]], door: { dx: 96, k: 'batten', stoop: true }, win: [[[34, 'shut1']], [[26, 'pane'], [86, 'lit'], [136, 'shut2']], [[30, 'pane'], [90, 'bare'], [140, 'pane']]], roof: { k: 'shed', rise: 24, dir: -1 } });
  const ry = H - 130; for (const x of [gx0 - 2, gx1 + 4]) { T.rect(x - 3, ry - 2, 6, 3, Ir[3]); T.rect(x - 1, ry - 4, 3, 3, Ir[4]); } rope(T, gx0 + 2, ry - 1, gx1 + 1, ry + 1, 4, Rp[3], 1); sheet(T, gx0 + 20, ry + 3, 22, 26, Gm, 1.3); sheet(T, gx0 + 8, ry + 4, 10, 14, Rg, 1.8); edge(T); });

const privyGantry = () => mk(230, 270, (T, W, H) => { const F = FAM.silv, fl = H - 100, x0 = 54, w = 74;
  for (const x of [x0 + 2, x0 + w - 8]) pole(T, x, fl, H, FAM.drift, 6); for (let i = 0; i < 70; i++) { T.px(x0 + 8 + i, fl + 8 + Math.round(i * 1.2), FAM.drift[2]); T.px(x0 + 9 + i, fl + 8 + Math.round(i * 1.2), FAM.drift[3]); T.px(x0 + w - 10 - i, fl + 8 + Math.round(i * 1.2), FAM.drift[2]); T.px(x0 + w - 11 - i, fl + 8 + Math.round(i * 1.2), FAM.drift[1]); }
  for (const y of [fl + 10, H - 24]) lash(T, x0 + 1, y, 8), lash(T, x0 + w - 9, y, 8);
  deck(T, x0 - 14, x0 + w + 14, fl, F, { every: 38 }); hut(T, x0 - 2, w + 4, fl, { f: F, kind: 'board', roof: 'shed', dir: 1, door: (w + 4) / 2, dk: 'batten', h: 98, sd: 33 });
  ladder(T, x0 + w + 22, fl + 2, H, 13, FAM.drift); beam(T, x0 + w + 10, fl, x0 + w + 36, fl + 3, F, { t: 2 }); post(T, x0 + w + 14, fl + 3, fl + 10, 3, FAM.drift); edge(T); });

const scaffoldFront = () => mk(340, 300, (T, W, H) => { const x0 = 44, x1 = 284, top = H - 230;
  lath(T, x0, top, x1, H, 5); wall(T, x0, top + 30, x0 + 136, H, { f: FAM.silv, kind: 'board', sd: 41, clip: (x, y) => y > top + 40 + Math.floor(hash(x >> 3, 2, 41) * 56) });
  door(T, x0 + 66, H, { k: 'timber', f: FAM.silv, w: 42, h: 72 }); beam(T, x0, top - 4, x1, top, FAM.silv, { t: 2 });
  win(T, x0 + 190, H - 76 - 92, { f: FAM.silv, k: 'shut1', w: 26, h: 34 }); win(T, x0 + 160, H - 76, { f: FAM.silv, k: 'pane', w: 26, h: 34 });
  const px = [20, 154, 230, 288]; for (const x of px) pole(T, x, top - 20, H, FAM.drift, 5);
  for (const [y, xa, xb] of [[H - 92, 14, 292], [H - 184, 14, 292]]) { beam(T, xa, y, xb, y + 5, FAM.silv, { t: 2 }); beam(T, xa + 2, y + 5, xb - 2, y + 8, FAM.silv, { t: 1, noend: true }); for (const x of px) lash(T, x - 1, y - 3, 7); for (let x = xa + 8; x < xb; x += 40) pole(T, x, y - 34, y, FAM.drift, 3); T.rect(xa, y - 34, xb - xa, 2, Rp[3]); }
  for (let i = 0; i < 36; i++) { T.px(26 + i * 2, H - 90 - Math.round(i * 2.4), FAM.drift[2]); T.px(27 + i * 2, H - 90 - Math.round(i * 2.4), FAM.drift[3]); T.px(266 - i * 2, H - 94 - Math.round(i * 2.4), FAM.drift[2]); T.px(265 - i * 2, H - 94 - Math.round(i * 2.4), FAM.drift[1]); }
  ladder(T, 306, H - 184, H, 14, FAM.drift); ladder(T, 306, H - 276, H - 180, 14, FAM.drift); crate(T, 224, H, 26, 24); edge(T); });

const dormerGarret = () => mk(270, 330, (T, W, H) => { const xl = 28, w = 200;
  const r = ten(T, { x: xl, w, yb: H, f: FAM.drift, kind: 'lap', sd: 51, hs: [92, 84], ex: [[0, 0], [-4, 4]], door: { dx: 54, k: 'lintel', stoop: true }, win: [[[130, 'shut1'], [172, 'pane']], [[30, 'pane'], [96, 'rag'], [166, 'shut2']]], roof: { k: 'flat', par: 0 }, chim: [[176, 40, 3, 18]] });
  const top = r.sto[1].y0 - 6, cx = xl + 100; wall(T, cx - 42, top - 56, cx + 42, top, { f: FAM.drift, kind: 'lap', sd: 52 }); gable(T, cx - 46, cx + 46, top - 56, 28, { f: FAM.drift, sd: 53, kind: 'lap' });
  win(T, cx, top - 50, { f: FAM.drift, k: 'hatch', w: 22, h: 24, sill: false }); beam(T, cx - 14, top - 24 - 30, cx + 16, top - 24 - 27, FAM.drift, { t: 2 }); edge(T); });

const drainpipeCorner = () => mk(190, 262, (T, W, H) => { const xl = 22, w = 110;
  ten(T, { x: xl, w, yb: H, f: FAM.silv, sd: 61, hs: [92, 84], ex: [[0, 0], [-3, 3]], door: { dx: 36, k: 'timber' }, win: [[[88, 'shut1']], [[28, 'pane'], [84, 'rag']]], roof: { k: 'flat', par: 0 } });
  pole(T, xl + w - 5, H - 176, H, FAM.drift, 9); for (const y of [H - 40, H - 100, H - 160]) lash(T, xl + w - 6, y, 11);
  for (let x = xl - 6; x < xl + w + 8; x++) { T.px(x, H - 176 + 7, Ir[3]); T.px(x, H - 176 + 8, Ir[1]); } T.rect(xl + w - 3, H - 176 + 6, 12, 5, Ir[4]);
  downpipe(T, xl + w + 6, H - 176 + 8, H - 2); T.hline(xl + w + 6, xl + w + 11, H - 176 + 6, Ir[4]); barrel(T, xl + w + 32, H, 34, 38); T.hline(xl + w + 16, xl + w + 49, H - 41, Ir[2]); edge(T); });

const brokenTenement = () => mk(330, 320, (T, W, H) => { const xl = 22, F = FAM.silv, f1 = H - 92, top = H - 176;
  ten(T, { x: xl, w: 130, yb: H, f: F, sd: 71, hs: [92, 84], ex: [[0, 0], [-3, 3]], door: { dx: 46, k: 'corbel' }, win: [[[100, 'shut1']], [[28, 'pane'], [92, 'rag']]], roof: { k: 'flat', par: 6 }, chim: [[20, 24, 3, 16]] });
  const cut = (x) => top + Math.round(Math.max(0, x - 160) * 0.62) + Math.floor(hash(x >> 2, 3, 7) * 7); // the fallen side's broken top edge
  wall(T, 152, top, 300, f1 + 4, { f: F, kind: 'board', sd: 72, clip: (x, y) => y >= cut(x) }); wall(T, 152, f1, 300, H, { f: F, kind: 'board', sd: 73, clip: (x, y) => y >= f1 + 10 + Math.floor(hash(x >> 2, 8, 9) * 9) + Math.max(0, x - 230) * 0.4 });
  for (let x = 170; x < 300; x += 20) { const y = f1 + 6; T.rect(x, y, 14, 7, F[2]); T.hline(x, x + 13, y, F[3]); T.rect(x + 12, y, 2, 7, F[0]); } // joist ends along the broken floor
  lath(T, 184, top + 30, 232, f1 - 6, 3, ragged(184, top + 30, 232, f1 - 6, 4, 5)); win(T, 262, top + 52, { f: F, k: 'bare', w: 26, h: 34, sill: false });
  for (const [xa, ya, xb, yb2] of [[150, top - 4, 236, top + 40], [150, top + 6, 214, top + 40], [236, f1 - 4, 300, f1 + 40]]) for (let i = 0; i <= 60; i++) { const t = i / 60, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yb2 - ya) * t); T.rect(x, y, 3, 3, F[i % 7 ? 2 : 0]); T.px(x + 2, y, F[3]); }
  edge(T); });

const gableLoft = () => mk(270, 340, (T, W, H) => { const xl = 28, w = 210, F = FAM.silv;
  const r = ten(T, { x: xl, w, yb: H, f: F, sd: 81, hs: [92, 84], ex: [[0, 0], [-4, 4]], door: { dx: 100, k: 'timber', stoop: true }, win: [[[34, 'shut1'], [172, 'pane']], [[30, 'pane'], [100, 'shut2'], [176, 'rag']]], roof: { k: 'gable', rise: 74 } });
  const gy = r.sto[1].y0, cx = xl + 105 - 0; wall(T, cx - 62, gy - 52, cx - 30, gy - 8, { f: FAM.fresh, kind: 'board', sd: 83, clip: (x, y) => y > gy - 74 + Math.abs(x - (xl + 105 - 0)) * 74 / 109 + 8 });
  wall(T, cx + 22, gy - 34, cx + 56, gy - 10, { f: FAM.tin, kind: 'tin', sd: 84, clip: (x, y) => y > gy - 74 + Math.abs(x - cx) * 74 / 109 + 8 }); beam(T, cx + 22, gy - 34, cx + 56, gy - 32, FAM.tin, { t: 3 });
  win(T, cx, gy - 60, { f: F, k: 'hatch', w: 22, h: 24, sill: false }); beam(T, cx - 12, gy - 70, cx + 14, gy - 67, F, { t: 2 }); edge(T); });

export const C = [
  { k: 'rk_end_wall_lath', title: 'A lime-wash end wall with a big spalled patch of bare lath', paint: endWall },
  { k: 'rk_lean_scullery', title: 'A boards-and-tin lean-to scullery against a brick wall', paint: leanScullery },
  { k: 'rk_hatch_front', title: "A chandler's counter hatch with its shutter propped up", paint: hatchFront },
  { k: 'rk_alley_mouth', title: 'A dark alley mouth between two leaning fronts, a washing rope on hooks', paint: alleyMouth },
  { k: 'rk_privy_gantry', title: 'A plank privy cabin on stilts over a drop, deck and ladder', paint: privyGantry },
  { k: 'rk_scaffold_front', title: 'A half-built front: new boards, bare lath and lashed scaffold', paint: scaffoldFront },
  { k: 'rk_dormer_garret', title: 'A two-storey front with a gabled garret and a loft hatch', paint: dormerGarret },
  { k: 'rk_drainpipe_corner', title: 'A front corner with a lashed post, gutter, downpipe and rain barrel', paint: drainpipeCorner },
  { k: 'rk_broken_tenement', title: 'A half-fallen tenement: joists, rafters and lath against the sky', paint: brokenTenement },
  { k: 'rk_gable_loft', title: 'A patched board gable end with a loft hatch over a timber door', paint: gableLoft },
];
