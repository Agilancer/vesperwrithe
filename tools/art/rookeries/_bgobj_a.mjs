// Rookeries bgobj, part A: tenement fronts, huts and lofts (items 1..10). Everything flat and side-on at Straker's scale: doorway 72 x 42 inside the jambs, ground storey 92..96,
// upper 84, windows 26 x 34 (sill 42, head 76), hung things >= 90. One timber family per wall; at most one lit pane per facade.
//  rk_tenement_stoop    two storeys of silvered board-and-batten, a jetty of 4, a stoop and a timber-lintel street door, a downpipe
//  rk_tenement_stair    three storeys, a corbel-lintel door, an outside stair to a rope-railed first-floor gallery and its door
//  rk_limewash_arch     a lime-wash front flaking to lath, a segmental brick-ringed arch door (springs at 64), one lit rushlight pane
//  rk_brick_ground      a brick ground storey under a timber upper storey, a lintel door, a window each side
//  rk_narrow_plank      a narrow tenement (160), batten door, a window a storey, three storeys leaning
//  rk_gallery_three     a gallery tenement: plank galleries with rope rails on both upper floors, doors on them, a stair and a ladder
//  rk_shack_front       a single-storey lodger's hut of tarred board, tin roof, stovepipe, door and shuttered window
//  rk_roof_shack        a tarpaper hut with a tin roof on a roof edge: one door, one shuttered window, lashed poles, a rain tub
//  rk_roof_shack_pair   two roof shacks of different build with a plank walkway and rope rail between them
//  rk_loft_front        a pigeon-loft shed: a row of holes under the eave, a landing board, a ladder, a door, grey pigeons on the board only
import { mk, Cv, ten, wall, beam, post, door, win, tarTop, tinRoof, shedEnd, gable, chimney, pot, edge, foot, FAM, Bk, St, Dp, Wd, Ir, Ea, Gm, Rg, Rp, Sh, at, hash, barrel, crate, sack, ladder, rope, pole, lash, stairRun, deck, holes, ledge, flue, downpipe, pigeon, sheet } from './_bgobj_kit.mjs';

// a hut: walls of boards, a roof (tin | tar | shed), a 72 x 42 door and a window
export const hut = (T, x0, w, yb, o = {}) => { const F = o.f || FAM.silv, h = o.h ?? 96; wall(T, x0, yb - h, x0 + w, yb, { f: F, kind: o.kind || 'board', sd: o.sd || 7 }); T.vline(x0, yb - h, yb - 1, F[0]); T.vline(x0 + w - 1, yb - h, yb - 1, F[3]);
  if (o.roof === 'tin') { gable(T, x0 - 3, x0 + w + 3, yb - h, 20, { f: FAM.tin, kind: 'tin', sd: 9 }); } else if (o.roof === 'shed') { shedEnd(T, x0, x0 + w, yb - h, 20, { f: F, dir: o.dir ?? 1, sd: 9, kind: 'board' }); } else { shedEnd(T, x0 - 2, x0 + w + 2, yb - h, 16, { f: FAM.tar, dir: o.dir ?? -1, sd: 9, kind: 'tar' }); }
  { const dc = o.door != null ? o.door : -99, wc = o.win != null ? o.win : -99; for (const px of [8, w - 34]) if (Math.abs(px + 13 - dc) > 40 && Math.abs(px + 13 - wc) > 30 && px > 2) { wall(T, x0 + px, yb - 66, x0 + px + 26, yb - 30, { f: FAM.tin, kind: 'tin', sd: px }); beam(T, x0 + px, yb - 66, x0 + px + 26, yb - 64, FAM.tin, { t: 3 }); break; }
    if (o.pole !== false) { pole(T, x0 - 5, yb - h - 8, yb, FAM.drift, 4); lash(T, x0 - 5, yb - h + 6, 4); lash(T, x0 - 5, yb - 30, 4); } }
  if (o.door != null) door(T, x0 + o.door, yb, { k: o.dk || 'batten', f: F, stoop: o.stoop, w: 42, h: 72 });
  if (o.win != null) win(T, x0 + o.win, yb - 76, { f: F, k: o.wk || 'shut1', w: 22, h: 30 });
  if (o.pipe != null) { flue(T, x0 + o.pipe, yb - h - 26, yb - h); T.rect(x0 + o.pipe, yb - h - 1, 6, 2, Ir[0]); } };
// a flat tarpaper roof section seen edge-on (what a rooftop shack stands on): tarred boards under a lipped tar top
export const roofSlab = (T, x0, x1, y, h = 18) => { wall(T, x0, y, x1, y + h, { f: FAM.tar, kind: 'tar', sd: 5 }); T.rect(x0 - 2, y - 2, x1 - x0 + 4, 3, Bk[3]); T.hline(x0 - 2, x1 + 1, y - 2, St[4]); for (let x = x0 + 4; x < x1 - 10; x += 44) T.rect(x, y - 1, 6, 1, Ir[3]); };

const tenementStoop = () => mk(250, 232, (T, W, H) => { const r = ten(T, { x: 22, w: 200, yb: H, f: FAM.silv, sd: 3, hs: [92, 84], ex: [[0, 0], [-4, 4]], door: { dx: 60, k: 'lintel', stoop: true }, win: [[[148, 'shut1']], [[34, 'shut2'], [98, 'rag'], [162, 'pane']]], roof: { k: 'flat', par: 0 }, chim: [[168, 36, 3, 18]] });
  downpipe(T, 22 + 200 - 6, H - 176 + 4, H - 4); barrel(T, 22 + 186, H, 30, 34); edge(T); });

const tenementStair = () => mk(330, 330, (T, W, H) => { const xl = 22, w = 270, F = FAM.silv, floor1 = H - 96;
  ten(T, { x: xl, w, yb: H, f: F, sd: 5, hs: [96, 84, 84], ex: [[0, 0], [-3, 3], [-6, 6]], door: { dx: 34, k: 'corbel' }, win: [[[222, 'shut1']], [[24, 'pane'], [72, 'rag'], [118, 'shut2']], [[28, 'pane'], [76, 'pane', 0], [132, 'lit'], [196, 'shut2'], [244, 'bare']]], roof: { k: 'flat', par: 8 }, chim: [[40, 30, 4, 18]] });
  // the gallery: a rope-railed deck at the first floor with its door, reached by an outside stair of six 16-px risers
  deck(T, xl + 160, xl + w + 18, floor1, F, { rail: 'rope', post: 36 }); door(T, xl + 216, floor1, { k: 'batten', f: F, w: 42, h: 72 });
  stairRun(T, xl + 60, H, xl + 156, floor1, FAM.fresh, { pf: FAM.drift }); for (const x of [xl + 166, xl + w + 6]) { pole(T, x, floor1 + 9, H, FAM.drift, 5); } lash(T, xl + 167, floor1 + 14); lash(T, xl + w + 7, floor1 + 14); edge(T); });

const limewashArch = () => mk(236, 236, (T, W, H) => { ten(T, { x: 18, w: 200, yb: H, f: FAM.lime, kind: 'lime', sd: 9, hs: [92, 84], ex: [[0, 0], [-3, 3]], door: { dx: 100, k: 'arch', f: FAM.drift }, win: [[[34, 'shut1'], [168, 'pane']], [[30, 'pane'], [86, 'lit'], [142, 'rag'], [186, 'shut2']]], roof: { k: 'gable', rise: 34, wk: 'lime' }, chim: [[24, 18, 2, 16]] }); edge(T); });

const brickGround = () => mk(250, 250, (T, W, H) => { ten(T, { x: 22, w: 206, yb: H, f: FAM.silv, f0: FAM.brick, k0: 'brick', sd: 4, hs: [92, 84], ex: [[0, 0], [-5, 5]], door: { dx: 102, k: 'lintel', f: FAM.silv }, win: [[[34, 'shut1'], [170, 'shut2']], [[30, 'pane'], [90, 'rag'], [150, 'pane'], [196, 'bare']]], roof: { k: 'gable', rise: 26 }, chim: [[16, 22, 3, 16]] }); edge(T); });

const narrowPlank = () => mk(210, 310, (T, W, H) => { ten(T, { x: 24, w: 160, yb: H, f: FAM.drift, kind: 'lap', sd: 6, hs: [92, 84, 84], ex: [[0, 0], [-4, 4], [-8, 8]], door: { dx: 46, k: 'batten', stoop: true }, win: [[[120, 'shut1']], [[26, 'pane'], [100, 'pane'], [136, 'rag']], [[62, 'lit'], [128, 'shut2']]], roof: { k: 'shed', rise: 22, dir: 1 }, chim: [[24, 26, 3, 16]] }); downpipe(T, 24 - 8, H - 200, H - 4); edge(T); });

const galleryThree = () => mk(380, 330, (T, W, H) => { const xl = 28, w = 300, F = FAM.silv, f1 = H - 96, f2 = H - 180;
  ten(T, { x: xl, w, yb: H, f: F, sd: 7, hs: [96, 84, 84], door: { dx: 52, k: 'lintel', stoop: true }, win: [[[200, 'shut1'], [248, 'pane']], [[38, 'pane'], [152, 'shut2'], [262, 'rag']], [[30, 'shut1'], [140, 'pane', 0], [210, 'lit'], [264, 'pane']]], roof: { k: 'flat', par: 6 } });
  deck(T, xl - 12, xl + w + 28, f1, FAM.drift, { rail: 'rope', post: 30 }); deck(T, xl - 12, xl + w + 28, f2, FAM.drift, { rail: 'plank', post: 40 });
  door(T, xl + 90, f1, { k: 'batten', f: F, w: 42, h: 72 }); door(T, xl + 190, f2, { k: 'lintel', f: F, w: 42, h: 72 });
  stairRun(T, xl + 112, H, xl + 112 + 96, f1, FAM.fresh, { pf: FAM.drift }); ladder(T, xl + w + 6, f2 + 9, f1, 14, FAM.drift);
  for (const x of [xl - 6, xl + w + 22]) pole(T, x, f2 + 9, H, FAM.drift, 5); edge(T); });

const shackFront = () => mk(230, 150, (T, W, H) => { hut(T, 24, 150, H, { f: FAM.tar, kind: 'tar', roof: 'tin', door: 36, dk: 'batten', win: 108, wk: 'shut1', pipe: 118, h: 90, stoop: true, sd: 4 }); barrel(T, 24 + 164, H, 28, 30); post(T, 20, H - 30, H, 4, FAM.drift); edge(T); });

const roofShack = () => mk(200, 156, (T, W, H) => { const yb = H - 18; roofSlab(T, 14, 188, yb, 18);
  hut(T, 34, 112, yb, { f: FAM.drift, kind: 'board', roof: 'tin', door: 30, dk: 'batten', win: 86, wk: 'shut2', pipe: 94, h: 96, sd: 11 });
  pole(T, 28, yb - 112, yb, FAM.drift, 4); pole(T, 152, yb - 100, yb, FAM.drift, 4); lash(T, 29, yb - 100); lash(T, 153, yb - 90); rope(T, 31, yb - 110, 154, yb - 100, 2, Rp[3], 1);
  barrel(T, 168, yb, 30, 28, { top: true }); edge(T); });

const roofShackPair = () => mk(380, 164, (T, W, H) => { const yb = H - 18; roofSlab(T, 10, 370, yb, 18);
  hut(T, 22, 108, yb, { f: FAM.silv, roof: 'tar', door: 66, dk: 'lintel', win: 24, wk: 'shut1', h: 94, sd: 12 }); hut(T, 248, 104, yb, { f: FAM.drift, kind: 'lap', roof: 'tin', door: 30, dk: 'batten', win: 76, wk: 'pane', pipe: 84, h: 98, sd: 14 });
  const wx0 = 130, wx1 = 248; deck(T, wx0, wx1, yb - 9, FAM.drift, { rail: 'rope', post: 30 }); post(T, wx0 + 2, yb - 9, yb, 4, FAM.drift); post(T, wx1 - 6, yb - 9, yb, 4, FAM.drift);
  crate(T, 160, yb - 9, 26, 22); edge(T); });

const loftFront = () => mk(210, 210, (T, W, H) => { const x0 = 30, w = 120, h = 108, F = FAM.silv;
  wall(T, x0, H - h, x0 + w, H, { f: F, kind: 'lap', sd: 15 }); T.vline(x0, H - h, H - 1, F[0]); T.vline(x0 + w - 1, H - h, H - 1, F[3]); shedEnd(T, x0 - 2, x0 + w + 2, H - h, 22, { f: F, dir: -1, sd: 16, kind: 'lap' });
  holes(T, x0 + 12, H - h + 14, 8, 12, 7); holes(T, x0 + 12, H - h + 34, 8, 12, 7); ledge(T, x0 + 4, x0 + w - 4, H - h + 44, F); ledge(T, x0 + 4, x0 + w - 4, H - h + 24, F);
  door(T, x0 + 84, H, { k: 'batten', f: F, w: 42, h: 72, hs: 64 }); ladder(T, x0 - 18, H - 96, H, 12, FAM.drift); beam(T, x0 + 2, H - 74, x0 + 14, H - 70, F, { t: 2 });
  for (const [x, y, d] of [[x0 + 16, H - h + 24, 1], [x0 + 40, H - h + 24, -1], [x0 + 66, H - h + 24, 1], [x0 + 30, H - h + 44, -1], [x0 + 74, H - h + 44, 1]]) pigeon(T, x, y, d); edge(T); });

export const A = [
  { k: 'rk_tenement_stoop', title: 'Two-storey silvered tenement with a stoop and a timber-lintel door', paint: tenementStoop },
  { k: 'rk_tenement_stair', title: 'Three-storey tenement with an outside stair to a rope-railed gallery', paint: tenementStair },
  { k: 'rk_limewash_arch', title: 'Lime-wash front flaking to lath, arch door, a lit rushlight pane', paint: limewashArch },
  { k: 'rk_brick_ground', title: 'Brick ground storey under a timber upper storey, lintel door', paint: brickGround },
  { k: 'rk_narrow_plank', title: 'A narrow leaning tenement with a plank door', paint: narrowPlank },
  { k: 'rk_gallery_three', title: 'Gallery tenement with rope- and plank-railed galleries', paint: galleryThree },
  { k: 'rk_shack_front', title: "A lodger's hut of tarred board with a tin roof and stovepipe", paint: shackFront },
  { k: 'rk_roof_shack', title: 'A tarpaper-and-tin rooftop shack with lashed poles and a rain tub', paint: roofShack },
  { k: 'rk_roof_shack_pair', title: 'Two rooftop shacks with a plank walkway between', paint: roofShackPair },
  { k: 'rk_loft_front', title: 'A pigeon-loft shed: rows of holes, landing boards, ladder, door', paint: loftFront },
];
