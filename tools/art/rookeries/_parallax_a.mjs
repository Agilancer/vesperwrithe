// Rookeries parallax, part A: the opaque tenement strips. Every strip is built of buildings of unequal width, height, roof, door kind and window group (never an even pitch).
// Roster (key: what / why):
//  par_block_far      three five-ish-storey silvered blocks far, a few rushlight panes (1 in 5), chimney crowds       - the district's skyline mass
//  par_terraces       tarpaper roof terraces stepped up a slope, shacks and a stack on each step                      - a rise to climb to
//  par_leantos        a slum wall of stacked lean-tos and lodgings, tin and board                                      - the poor face of the district
//  par_stacks         a rank of thin chimney stacks with cooking smoke over low roofs                                  - the cook-fire smell of a slum
//  par_stair_flank    outside stairs zigzagging the flank of a tenement, far                                           - how the roofs are reached
//  par_galleries      a gallery-run tenement, a plank gallery on every storey, flat laundry far                        - the Washing Galleries' own face
import { strip, ground, smoke, flight, stairRun, K, Cv, Bk, St, Dp, Wd, Ir, Ea, Sk, Cd, Gm, Rg, Rp, Sh, FAM, ten, wall, beam, post, tarTop, chimney, pot, rope, sheet, shirt, ladder, win, door, tinRoof, at, hash, barrel, crate } from './_parallax_kit.mjs';
// turn a wrapping strip round by dx px: the same picture, its wrap moved onto a calm pair of columns (the seam check reads a
// building's edge at x 0 as a seam)
const rolled = (f, dx) => () => { const T = f(), W0 = T.w, d = T.d.slice(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W0; x++) T.d[y * W0 + x] = d[y * W0 + (((x - dx) % W0) + W0) % W0]; return T; };

const gy = (H) => H - 5;
// a lean-to: a shed end of boards (high side at the wall) with a tin or tar top, a door and a window
export const shack = (B, x0, w, yb, h, o = {}) => { const F = o.f || FAM.silv, far = true; if (o.door != null) { o = { ...o, door: Math.max(o.door, 30) }; w = Math.max(w, o.door + 30); } wall(B, x0, yb - h, x0 + w, yb, { f: F, kind: o.kind || 'board', sd: o.sd || 7 });
  if (o.roof === 'tin') tinRoof(B, x0, x0 + w, yb - h, {}); else tarTop(B, x0, x0 + w, yb - h, { f: F, ov: 2 });
  if (o.door != null) door(B, x0 + o.door, yb, { w: 40, h: 70, k: o.dk || 'batten', f: F, hs: 62, stoop: o.stoop });
  for (const [dx, k, lit] of o.win || []) { if (o.door != null && Math.abs(dx - o.door) < 42) continue; if (lit) { win(B, x0 + dx, yb - (o.wy ?? 56), { w: 20, h: 24, f: F, k: 'pane' }); B.L.push((Q) => K.litPane(Q, x0 + dx - 10, yb - (o.wy ?? 56), 20, 24, 1)); } else win(B, x0 + dx, yb - (o.wy ?? 56), { w: 20, h: 24, f: F, k }); }
  if (o.pipe != null) { post(B, x0 + o.pipe, yb - h - 16, yb - h, 4, FAM.tin); }
};

export const block = strip(256, { fogTo: K.Hl[2], top: 1.0, bot: 4.8, moon: [388, 70, 12], clouds: [[130, 26, 2, 1.0], [190, 20, 5, 1.2]], stars: 22 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.7, (B) => { // far: lower roofs behind
    ten(B, { far: true, x: 20, w: 90, yb: yb - 6, f: FAM.cool, sd: 21, hs: [84, 70], win: [[[20, 'pane'], [60, 'shut1']], [[14, 'bare'], [52, 'pane']]], roof: { k: 'gable', rise: 22 } });
    ten(B, { far: true, x: 300, w: 120, yb: yb - 6, f: FAM.silv, sd: 22, hs: [84, 70, 70], win: [[[30, 'rag']], [[20, 'pane'], [70, 'shut2']], [[44, 'bare']]], roof: { k: 'flat', par: 6 }, chim: [[24, 12, 3]] }); });
  layer(0.42, (B) => {
    ten(B, { far: true, x: 4, w: 120, yb, f: FAM.silv, sd: 1, hs: [84, 68, 60], jet: 3, door: { dx: 36, k: 'lintel' }, win: [[[96, 'shut1']], [[16, 'pane'], [52, 'rag'], [92, 'shut2']], [[18, 'bare'], [56, 'pane', 1], [96, 'hatch']]], roof: { k: 'flat', par: 5 }, chim: [[92, 10, 3], [30, 6, 2, 14]] });
    ten(B, { far: true, x: 134, w: 78, yb, f: FAM.brick, kind: 'brick', sd: 2, hs: [84, 66], jet: 2, door: { dx: 54, k: 'timber', stoop: 1 }, win: [[[20, 'pane']], [[22, 'shut1'], [56, 'pane']]], roof: { k: 'shed', rise: 18, dir: 1 }, chim: [[16, 16, 2, 15]] });
    ten(B, { far: true, x: 222, w: 150, yb, f: FAM.silv, kind: 'lap', sd: 3, hs: [84, 68, 60], jet: 3, door: { dx: 100, k: 'corbel' }, win: [[[18, 'shut2'], [52, 'pane']], [[16, 'pane'], [48, 'bare'], [92, 'rag', 1], [128, 'shut1']], [[24, 'hatch'], [64, 'pane'], [120, 'pane']]], roof: { k: 'gable', rise: 20 }, chim: [[12, 10, 4]] });
    ten(B, { far: true, x: 382, w: 96, yb, f: FAM.drift, sd: 4, hs: [84, 66], jet: 2, door: { dx: 26, k: 'batten' }, win: [[[72, 'pane']], [[24, 'pane', 1], [70, 'shut1']]], roof: { k: 'flat', par: 4 }, chim: [[60, 24, 3]] });
    ten(B, { far: true, x: 482, w: 40, yb, f: FAM.lime, kind: 'lime', sd: 5, hs: [84, 70], door: { dx: 20, k: 'lintel' }, win: [[], [[20, 'pane']]], roof: { k: 'tin' } });
  });
  ground(T, 5, { seed: 2 }); });

export const terraces = strip(256, { fogTo: K.Bk[3], top: 1.0, bot: 4.6, moon: [410, 40, 11], clouds: [[100, 20, 4, 1.0]], stars: 18 }, ({ layer, T, H }) => { const yb = gy(H);
  // five terrace blocks climbing left to right (their roofs are the terraces): unequal widths and heights, a shack (door 70 x 40) or a stack on each roof
  layer(0.62, (B) => { for (const [x0, w, h, f, sd] of [[-14, 100, 96, FAM.cool, 1], [110, 120, 150, FAM.silv, 2], [240, 80, 120, FAM.drift, 3], [340, 112, 190, FAM.cool, 4], [466, 90, 110, FAM.silv, 5]]) { wall(B, x0, yb - h, x0 + w, yb, { f, kind: 'board', sd }); tarTop(B, x0, x0 + w, yb - h, { f, sd }); } });
  layer(0.38, (B) => {
    ten(B, { far: true, x: 0, w: 92, yb, f: FAM.silv, sd: 11, hs: [84], door: { dx: 28, k: 'lintel' }, win: [[[72, 'pane']]], roof: { k: 'flat', par: 3 } }); shack(B, 14, 62, yb - 87, 82, { f: FAM.drift, door: 16, dk: 'batten', roof: 'tar', win: [[48, 'pane']], wy: 36 });
    ten(B, { far: true, x: 100, w: 100, yb, f: FAM.drift, kind: 'lap', sd: 12, hs: [84, 66], door: { dx: 70, k: 'corbel' }, win: [[[20, 'shut1'], [44, 'pane']], [[24, 'rag'], [64, 'pane', 1]]], roof: { k: 'flat', par: 4 } }); chimney(B, 186, yb - 154, 15, 26, { pots: 3, sd: 3 }); shack(B, 108, 66, yb - 154, 82, { f: FAM.silv, door: 20, dk: 'lintel', roof: 'tin', wy: 36 });
    ten(B, { far: true, x: 210, w: 84, yb, f: FAM.brick, kind: 'brick', sd: 13, hs: [84, 66, 56], jet: 2, door: { dx: 24, k: 'timber' }, win: [[[64, 'pane']], [[22, 'pane'], [58, 'bare']], [[40, 'shut2']]], roof: { k: 'flat', par: 3 } }); chimney(B, 214, yb - 210, 14, 20, { pots: 2, sd: 5 });
    ten(B, { far: true, x: 302, w: 128, yb, f: FAM.cool, sd: 14, hs: [84, 70, 66], jet: 3, door: { dx: 90, k: 'arch', f: FAM.cool }, win: [[[20, 'pane'], [52, 'shut1']], [[18, 'shut2'], [56, 'pane'], [96, 'rag']], [[30, 'pane', 1], [84, 'hatch']]], roof: { k: 'shed', rise: 14, dir: -1 } }); chimney(B, 410, yb - 236, 14, 14, { pots: 2, sd: 7 });
    ten(B, { far: true, x: 440, w: 70, yb, f: FAM.lime, kind: 'lime', sd: 15, hs: [84, 70], door: { dx: 22, k: 'lintel' }, win: [[], [[20, 'pane'], [50, 'rag']]], roof: { k: 'flat', par: 5 } }); shack(B, 446, 58, yb - 160, 82, { f: FAM.silv, door: 16, dk: 'batten', roof: 'tin', wy: 36 }); 
  });
  ground(T, 5, { seed: 4 }); });

export const leantos = strip(208, { fogTo: K.Ea[3], top: 1.0, bot: 4.6, moon: [76, 60, 10], clouds: [[96, 20, 6, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.58, (B) => { ten(B, { far: true, x: 0, w: 512, yb: yb - 4, f: FAM.brick, kind: 'brick', sd: 31, hs: [84, 70], win: [[[40, 'pane'], [150, 'shut1'], [260, 'bare'], [380, 'pane']], [[10, 'rag'], [110, 'pane'], [230, 'shut2'], [330, 'bare'], [450, 'pane']]], roof: { k: 'flat' } }); });
  layer(0.36, (B) => {
    shack(B, 6, 70, yb, 84, { f: FAM.silv, door: 22, dk: 'batten', roof: 'tin', win: [[56, 'pane', 1]], wy: 48 });
    shack(B, 80, 54, yb, 30, { f: FAM.tar, kind: 'tar', roof: 'tin' });
    shack(B, 80, 54, yb - 33, 80, { f: FAM.drift, door: 6, dk: 'lintel', roof: 'tar', wy: 40 }); // a second lodging on the first one's roof, shoved against the wall
    shack(B, 140, 92, yb, 100, { f: FAM.drift, kind: 'lap', door: 56, dk: 'corbel', roof: 'tar', win: [[16, 'shut1'], [76, 'rag']], wy: 58 });
    shack(B, 240, 60, yb, 74, { f: FAM.cool, door: 30, dk: 'timber', roof: 'tin', pipe: 8 });
    shack(B, 306, 112, yb, 90, { f: FAM.silv, door: 78, dk: 'batten', roof: 'tar', win: [[18, 'pane'], [48, 'bare']], wy: 54, stoop: 1 });
    shack(B, 316, 70, yb - 90, 62, { f: FAM.fresh, roof: 'tin', win: [[20, 'shut2']], wy: 32 });
    shack(B, 424, 82, yb, 86, { f: FAM.drift, door: 24, dk: 'lintel', roof: 'tin', win: [[62, 'pane', 1]], wy: 48 });
    for (const x of [112, 296, 410]) post(B, x, yb - 30, yb, 4, FAM.drift);
  });
  ground(T, 5, { seed: 6 }); });

export const stacks = strip(240, { top: 1.0, bot: 4.8, moon: [300, 56, 11], clouds: [[150, 26, 3, 1.1]], stars: 20 }, ({ layer, T, H }) => { const yb = gy(H);
  const stk = (B, cx, base, w, h, pots) => { chimney(B, cx, base, w, h, { pots, sd: cx }); const hp = base - h - 12; B.rect(Math.round(cx - 3), hp + 8, 6, 5, Ir[1]); };
  layer(0.62, (B) => { [[30, 14, 120], [88, 12, 90], [150, 16, 138], [214, 12, 100], [260, 14, 126], [330, 12, 84], [388, 16, 144], [440, 12, 104], [488, 14, 96]].forEach(([cx, w, h], i) => stk(B, cx, yb - 20, w, h, 1 + (i % 3))); });
  layer(0.44, (B) => { ten(B, { far: true, x: 8, w: 98, yb, f: FAM.silv, sd: 41, hs: [84], door: { dx: 30, k: 'lintel' }, win: [[[72, 'pane']]], roof: { k: 'shed', rise: 14 }, chim: [[18, 46, 3, 16], [74, 30, 2]] });
    ten(B, { far: true, x: 114, w: 76, yb, f: FAM.cool, sd: 42, hs: [84, 60], door: { dx: 50, k: 'timber' }, win: [[], [[20, 'pane', 1], [54, 'shut1']]], roof: { k: 'flat', par: 5 }, chim: [[24, 52, 4, 19]] });
    ten(B, { far: true, x: 198, w: 126, yb, f: FAM.drift, kind: 'lap', sd: 43, hs: [84, 70], door: { dx: 24, k: 'batten', stoop: 1 }, win: [[[88, 'pane'], [112, 'shut2']], [[16, 'rag'], [60, 'pane'], [100, 'bare']]], roof: { k: 'gable', rise: 22 }, chim: [[60, 42, 3, 17]] });
    ten(B, { far: true, x: 334, w: 66, yb, f: FAM.silv, sd: 44, hs: [84], door: { dx: 33, k: 'corbel' }, roof: { k: 'tin' }, chim: [[50, 58, 2, 14]] });
    ten(B, { far: true, x: 408, w: 104, yb, f: FAM.fresh, sd: 45, hs: [84, 70], door: { dx: 74, k: 'lintel' }, win: [[[22, 'pane']], [[22, 'pane'], [66, 'hatch']]], roof: { k: 'shed', rise: 16, dir: -1 }, chim: [[34, 36, 3, 18]] }); });
  layer(0.5, (B) => { for (const [cx, h, sd] of [[60, 70, 1], [172, 90, 2], [296, 76, 3], [458, 84, 4]]) smoke(B, cx, yb - 150, h, { seed: sd, drift: 0.55, r0: 3, r1: 11 }); }, { rim: false });
  ground(T, 5, { seed: 8 }); });

export const stairFlank = strip(256, { top: 1.0, bot: 4.8, moon: [90, 58, 12], clouds: [[140, 22, 7, 1.0]], stars: 22 }, ({ layer, T, H }) => { const yb = gy(H); const fl = [yb, yb - 84, yb - 168, yb - 224];
  layer(0.62, (B) => { ten(B, { far: true, x: 330, w: 150, yb: yb - 4, f: FAM.cool, sd: 53, hs: [84, 70, 70], win: [[[30, 'pane'], [90, 'shut1']], [[20, 'rag'], [80, 'pane']], [[40, 'bare'], [100, 'pane']]], roof: { k: 'flat', par: 4 } }); });
  layer(0.4, (B) => {
    // a long tenement; the outside stair climbs its right half in three flights of 14-px risers with a landing and a doorway at each floor
    const x0 = 6, w = 300; ten(B, { far: true, x: x0, w, yb, f: FAM.silv, sd: 51, hs: [84, 84, 56], jet: 2, door: { dx: 44, k: 'lintel' }, win: [[[100, 'pane']], [[22, 'pane'], [62, 'shut1'], [110, 'rag']], [[26, 'bare'], [68, 'pane', 1], [114, 'shut2']]], roof: { k: 'flat', par: 4 }, chim: [[30, 10, 3]] });
    ten(B, { far: true, x: 316, w: 84, yb, f: FAM.lime, kind: 'lime', sd: 52, hs: [84, 70], door: { dx: 30, k: 'arch' }, win: [[[66, 'pane']], [[20, 'shut1'], [60, 'pane']]], roof: { k: 'shed', rise: 16, dir: 1 } });
    ten(B, { far: true, x: 410, w: 96, yb, f: FAM.drift, sd: 54, hs: [84, 70, 40], door: { dx: 60, k: 'timber' }, win: [[[22, 'shut2']], [[24, 'pane'], [66, 'rag']]], roof: { k: 'gable', rise: 20 }, chim: [[10, 8, 2]] });
  });
  layer(0.1, (B) => { // the outside stair on the long tenement's right half: three flights, a landing and a doorway at each upper floor
    for (let f = 0; f < 3; f++) { const xa = f % 2 ? 292 : 190, xb = f % 2 ? 190 : 292; stairRun(B, xa, fl[f], xb, fl[f + 1], FAM.fresh, { every: 2 }); }
    for (let f = 1; f <= 3; f++) { const y = fl[f], lx = f % 2 ? 292 : 190; beam(B, lx - 8, y, lx + 18, y + 5, FAM.fresh, { t: 3 }); if (f === 1) door(B, 236, y, { w: 40, h: 70, k: 'batten', f: FAM.fresh, hs: 62 }); }
  });
  ground(T, 5, { seed: 3 }); });

export const galleries = strip(256, { top: 1.0, bot: 4.8, moon: [450, 62, 11], clouds: [[120, 24, 8, 1.0]], stars: 18 }, ({ layer, T, H }) => { const yb = gy(H);
  const gal = (B, xl, xr, y, F, line) => { beam(B, xl - 2, y, xr + 2, y + 5, F, { t: 2 }); for (let x = xl; x < xr; x += 7) B.vline(x, y - 28, y - 1, F[1]); B.hline(xl, xr, y - 30, F[3]); B.hline(xl, xr, y - 29, F[0]); for (let x = xl; x < xr; x += 40) post(B, x, y - 31, y, 3, F);
    if (line) { const ly = y - 46; for (const [a, b, c] of line) { post(B, xl + a - 1, ly - 3, y, 3, F); post(B, xl + b - 1, ly - 3, y, 3, F); rope(B, xl + a, ly, xl + b, ly + 1, 4, Rp[3]); for (let x = xl + a + 3; x < xl + b - 14; x += 16 + (x % 5)) sheet(B, x, ly + 2, 10 + (x % 3) * 2, 18 + (x % 4) * 2, [Gm, Rg, Sh][x % 3], 1.3); } } };
  layer(0.4, (B) => { ten(B, { far: true, x: 4, w: 232, yb, f: FAM.silv, sd: 61, hs: [84, 70, 70], jet: 0, door: { dx: 110, k: 'corbel' }, win: [[[30, 'shut1'], [190, 'pane']], [[30, 'pane'], [100, 'rag'], [190, 'bare']], [[30, 'pane', 1], [100, 'pane'], [190, 'shut2']]], roof: { k: 'flat', par: 5 } });
    for (const [i, y] of [[0, yb - 84], [1, yb - 154]]) gal(B, 4, 236, y, FAM.drift, i ? [[10, 100], [120, 210]] : [[40, 190]]);
    ten(B, { far: true, x: 252, w: 120, yb, f: FAM.cool, kind: 'lap', sd: 62, hs: [84, 70], door: { dx: 60, k: 'timber' }, win: [[[20, 'pane'], [100, 'shut1']], [[30, 'pane'], [80, 'rag']]], roof: { k: 'gable', rise: 24 }, chim: [[96, 30, 3]] });
    ten(B, { far: true, x: 382, w: 126, yb, f: FAM.drift, sd: 63, hs: [84, 70, 70], jet: 2, door: { dx: 30, k: 'lintel' }, win: [[[84, 'pane']], [[20, 'shut2'], [64, 'pane'], [104, 'pane', 1]], [[40, 'bare'], [86, 'hatch']]], roof: { k: 'shed', rise: 20, dir: -1 }, chim: [[96, 26, 2, 15]] }); });
  ground(T, 5, { seed: 7 }); });

export const A = [
  { k: 'par_block_far', title: 'Far tenement blocks, silvered boards, a few rushlight panes', paint: block },
  { k: 'par_terraces', title: 'Tarpaper roof terraces stepped up a slope, shacks and stacks', paint: rolled(terraces, 469) },
  { k: 'par_leantos', title: 'A slum wall of stacked lean-tos and lodgings', paint: leantos },
  { k: 'par_stacks', title: 'A rank of thin chimney stacks with cooking smoke over low roofs', paint: stacks },
  { k: 'par_stair_flank', title: 'Outside stairs zigzagging a tenement flank, far', paint: stairFlank },
  { k: 'par_galleries', title: 'A gallery-run tenement with flat laundry, far', paint: galleries },
];
