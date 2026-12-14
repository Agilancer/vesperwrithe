// Cinder parallax, part A (opaque layers 1..8): the smelter-hall row, the stack forest, the sawtooth workshop roofline, the soot tenement block, the coal yard, the slag ridge,
// the cooling-trough roofs and the tank-and-pipe row. Every wall is ONE clinker-brick family; bays differ in width, door head and rhythm; far lights are dim embers only.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, pwin, ember, glowMouth, smoke, stack, brick, door, win, mouth, eave, sawtooth, gable, lean, plate, boards, heap, ash, ground, beam, slab, course, levels, wheel, barrel, crate, sack, chainV, trough,
  at, hash, pn, fb, haze, smokeBand, lit, Dp, Ea, Bk, Ir, St, Cd, Wd, Mi, Wt } = P;
const R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

// a far furnace mouth: the arch in its firebrick ring (dark), the dim glow laid after the fog when lit
export function pmouth(B, cx, yb, w, h, lt, sd = 3) { K.mouth(B, cx, yb, w, h, { seed: sd }); if (lt) B.L.push((T) => glowMouth(T, cx, yb, w, h)); }
// the louvred vent row under a hall's eave: panels of slats between brick piers
export function louvres(B, x0, x1, y0, h = 9, pier = 22) { for (let x = x0; x < x1; x += pier + 4) { const xe = Math.min(x + pier, x1); for (let y = y0; y < y0 + h; y++) for (let xx = x; xx < xe; xx++) B.px(xx, y, (y - y0) % 3 === 2 ? Bk[2] : Dp[0]); B.hline(x, xe - 1, y0 - 1, Bk[2]); } }
// a smelter-hall front: one tall storey (h to the eave), eave band, vent row, arched mouths [cx, w, mh, lit], an optional side door { cx, kind }
export function hall(B, x0, x1, yb, o = {}) { const h = o.h ?? 108; brick(B, x0, yb - h, x1, yb, { ref: yb, seed: o.seed ?? 3, bw: 16 }); eave(B, x0 - 4, x1 + 4, yb - h - 5, 5); if (o.vent !== false) louvres(B, x0 + 6, x1 - 6, yb - h + 6, 9, o.pier ?? 22);
  for (const [cx, w, mh, lt] of o.mouths ?? []) pmouth(B, cx, yb, w, mh, lt, o.seed); if (o.door) K.door(B, o.door.cx, yb, { kind: o.door.kind ?? 'iron', h: 70, w: 40, stoop: o.door.stoop }); }

// 1: a far row of smelter-hall fronts: three halls of unequal width, arched mouths of unequal width (one in three dim), vent rows, side doors, tapered stacks behind
export const smelterRow = strip(240, { top: 0.9, bot: 4.2, moon: [436, 44, 9], smoke: [[90, 22, 4], [130, 18, 8]], stars: 40 }, { t: 0.45 }, (B, H) => { const yb = H - 2;
  for (const [cx, w0, w1, h, sd] of [[60, 30, 20, 175, 1], [212, 34, 22, 150, 2], [400, 30, 20, 190, 3]]) { smoke(B, cx, yb - h - 4, 90, { seed: sd, drift: 0.5 }); stack(B, cx, yb - 60, w0, w1, h - 60, { seed: sd }); }
  hall(B, 10, 150, yb, { seed: 3, mouths: [[40, 36, 44, true], [92, 44, 48, false], [128, 20, 36, false]], door: undefined });
  hall(B, 172, 268, yb, { seed: 5, h: 100, pier: 18, mouths: [[206, 40, 44, false]], door: { cx: 249, kind: 'timber' } });
  hall(B, 290, 500, yb, { seed: 7, h: 112, mouths: [[326, 38, 46, false], [380, 48, 50, true], [432, 36, 44, false]], door: { cx: 470, kind: 'lintel', stoop: { h: 4, d: 10 } } });
  K.ash(B, 0, W, yb + 2, 8, 3); });

// 2: the stack forest at dusk: banded stacks of every height trailing smoke over a low row of workshop fronts (doors 70, one dim pane)
export const stackForest = strip(256, { top: 0.8, bot: 4.0, moon: [96, 60, 8], smoke: [[110, 26, 2]] }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  [[24, 26, 16, 190], [78, 22, 14, 130], [122, 32, 20, 226], [180, 24, 15, 150], [236, 28, 18, 196], [292, 20, 13, 112], [336, 34, 22, 214], [396, 24, 15, 158], [448, 28, 18, 184], [496, 22, 14, 120]].forEach(([cx, w0, w1, h], i) => { smoke(B, cx, yb - 40 - h, 70 + (i % 3) * 20, { seed: i + 1, drift: 0.55, r0: 4, r1: 11 }); stack(B, cx, yb - 40, w0, w1, h, { seed: i, hp: 24 + (i % 3) * 4 }); });
  [[0, 84, 'lintel'], [90, 62, 'timber'], [156, 110, 'iron'], [272, 70, 'arch'], [348, 96, 'lintel'], [450, 62, 'iron']].forEach(([x0, w, kd], i) => { const h = 86 + (i % 2) * 6; brick(B, x0, yb - h, x0 + w, yb, { ref: yb, seed: 11 + i, bw: 16 }); eave(B, x0 - 3, x0 + w + 3, yb - h - 5, 5); const dx = x0 + (i % 2 ? w - 30 : 30); K.door(B, dx, yb, { kind: kd, h: 70, w: 40 });
    if (w > 70) pwin(B, x0 + (i % 2 ? 26 : w - 28), yb - 76, 26, 34, { kind: i === 4 ? 'half' : 'bars', lit: i === 2 }); });
  ash(B, 0, W, yb + 2, 7, 5); });

// 3: a sawtooth workshop roofline: four workshops, each a flat front under its own row of teeth (24 to 32 wide), doors of four kinds, two ember panes
export const sawtoothRow = strip(210, { top: 0.9, bot: 4.0, smoke: [[70, 20, 5]], stars: 30 }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  [[6, 104, 28, 17, 'timber', 0], [118, 88, 24, 15, 'lintel', 1], [214, 124, 32, 19, 'iron', 2], [346, 76, 26, 16, 'arch', 3], [430, 78, 24, 14, 'lintel', 4]].forEach(([x0, w, tw, th, kd, i]) => { const wh = 84 + (i % 2) * 4; brick(B, x0, yb - wh, x0 + w, yb, { ref: yb, seed: 20 + i, bw: 16 }); sawtooth(B, x0, x0 + w, yb - wh, tw, th, { lit: -1 });
    K.course(B, x0 - 2, x0 + w + 2, yb - wh, 3); const dx = i % 2 ? x0 + w - 28 : x0 + 28; K.door(B, dx, yb, { kind: kd, h: 70, w: 40, stoop: i === 2 ? { h: 4, d: 10 } : undefined }); const wx = i % 2 ? x0 + 24 : x0 + w - 26; if (w > 80) pwin(B, wx, yb - 74, 26, 34, { kind: i === 2 ? 'bars' : 'half', lit: i === 0 || i === 3, dim: 1 }); });
  smoke(B, 150, yb - 110, 70, { seed: 4 }); stack(B, 160, yb - 70, 18, 12, 70, { seed: 8 }); K.ash(B, 0, W, yb + 2, 6, 2); });

// 4: a soot tenement block: three storeys (86 / 76 / 74) of half-bricked windows, one dim ember pane per row, a door with a stoop, an iron lean-to, a wing with a chimney row
export const tenementBlock = strip(256, { top: 1.0, bot: 4.0, moon: [60, 40, 8], smoke: [[60, 20, 6]] }, { t: 0.36 }, (B, H) => { const yb = H - 2, x0 = 24, x1 = 330, f1 = yb - 86, f2 = f1 - 3 - 76, f3 = f2 - 3 - 74;
  brick(B, x0, f3, x1, yb, { ref: yb, seed: 31, bw: 16 }); course(B, x0 - 2, x1 + 2, f1 - 3, 3); course(B, x0 - 2, x1 + 2, f2 - 3, 3); eave(B, x0 - 5, x1 + 5, f3 - 5, 5);
  const cols = [58, 110, 162, 262, 308]; cols.forEach((cx, i) => { pwin(B, cx, yb - 76, 24, 32, { kind: 'bars', lit: i === 3, soot: true }); pwin(B, cx, f1 - 3 - 70, 24, 32, { kind: 'half', lit: i === 1, soot: true }); pwin(B, cx, f2 - 3 - 66, 24, 32, { kind: 'half', lit: i === 4, soot: true }); });
  K.door(B, 212, yb, { kind: 'arch', h: 70, w: 40, stoop: { h: 5, d: 12 } }); lean(B, 188, 238, yb - 94, 12, yb, { posts: [189, 232] });
  const fw = yb - 165; brick(B, 330, fw, 440, yb, { ref: yb, seed: 33, bw: 16 }); eave(B, 326, 444, fw - 5, 5); course(B, 328, 442, f1 - 3, 3); for (const cx of [358, 410]) { pwin(B, cx, yb - 76, 24, 32, { kind: 'bars' }); pwin(B, cx, f1 - 3 - 70, 24, 32, { kind: 'half', lit: cx === 410, soot: true }); }
  for (const cx of [346, 384, 424]) stack(B, cx, fw - 4, 14, 11, 34, { seed: cx });
  const sh = yb - 124; brick(B, 440, sh, 496, yb, { ref: yb, seed: 35, bw: 16 }); eave(B, 436, 500, sh - 5, 5); K.door(B, 468, yb, { kind: 'timber', h: 70, w: 40 }); pwin(B, 468, sh + 8, 20, 22, { kind: 'slit' }); ash(B, 0, W, yb + 2, 6, 3); });

// 5: the coal yard far off: a long tarred-board coal shed with a cart door (64 x 72), a coal tip behind a plank fence, two coal wagons with spoked wheels, a weigh post
export const coalYard = strip(176, { top: 0.9, bot: 4.0, smoke: [[60, 20, 3]], stars: 30 }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  heap(B, 380, yb - 20, 190, 70, { kind: 'coal', seed: 4 }); boards(B, 270, yb - 30, 500, yb, { seed: 5 }); eave(B, 268, 502, yb - 35, 4);
  boards(B, 6, yb - 92, 232, yb, { seed: 7 }); eave(B, 2, 236, yb - 98, 6); K.door(B, 60, yb, { kind: 'timber', w: 64, h: 70 }); K.door(B, 196, yb, { kind: 'iron', w: 40, h: 70 }); for (const hx of [118, 142]) { B.rect(hx, yb - 50, 18, 20, Dp[0]); B.hline(hx, hx + 17, yb - 50, Bk[3]); }
  for (const [x0, sd] of [[250, 1], [408, 2]]) { slab(B, x0, yb - 46, x0 + 100, yb - 40, 1.6, Wd); for (let x = x0; x < x0 + 100; x += 1) { const hh = 14 + Math.round(4 * Math.sin((x - x0) / 14)); for (let y = yb - 46 - hh; y < yb - 46; y++) B.px(x, y, at(Dp, 1.4 + (hash(x >> 2, y >> 2, sd) > 0.7 ? 0.8 : 0))); } wheel(B, x0 + 22, yb - 20, 20, { n: 10 }); wheel(B, x0 + 80, yb - 20, 20, { n: 10 }); beam(B, x0 + 100, yb - 38, x0 + 124, yb - 35, { seed: sd }); }
  beam(B, 232, yb - 70, 238, yb, { seed: 9 }); beam(B, 232, yb - 70, 258, yb - 64, { seed: 10 }); chainV(B, 254, yb - 64, yb - 50); slab(B, 248, yb - 50, 262, yb - 42, 1.8, Ir); ash(B, 0, W, yb + 2, 6, 6); });

// 6: the slag-heap ridge: a long clinker tip across the strip with a rail track on posts along its flank, a tub on the rails, a shed with a door at the foot
export const slagRidge = strip(200, { top: 0.9, bot: 4.0, moon: [300, 36, 8], smoke: [[56, 18, 7]] }, { t: 0.42 }, (B, H) => { const yb = H - 2;
  for (let x = 0; x < W; x++) { const hh = Math.round(60 + 48 * (pn(x, 128, 9) * 0.65 + pn(x, 32, 3) * 0.3 + pn(x, 8, 2) * 0.1)); for (let y = yb - hh; y < yb; y++) { const cell = hash(Math.floor(x / 6), Math.floor(y / 4), 6), strata = Math.floor((y + (x >> 4) * 3) / 11) % 3, top = y < yb - hh + 3; B.px(x, y, top ? (x % 6 < 3 ? St[3] : Ir[3]) : cell > 0.93 ? at(Dp, 3) : at(Ir, 1.0 + strata * 0.7 + (cell > 0.6 ? 0.5 : 0) + (y < yb - hh + 8 ? 0.6 : 0))); } }
  const ty = yb - 92; for (let x = 120; x < 420; x += 40) { beam(B, x, ty, x + 5, yb - 30 - Math.round(24 * (1 - Math.abs(Math.sin((x - 120) / 300 * Math.PI)))), { seed: x }); } slab(B, 118, ty - 3, 424, ty + 1, 2.4, Ir); slab(B, 118, ty + 1, 424, ty + 3, 1.2, Wd);
  slab(B, 260, ty - 30, 304, ty - 6, 1.6, Ir); slab(B, 256, ty - 34, 308, ty - 30, 2.6, Ir); wheel(B, 270, ty - 3, 8, { n: 6 }); wheel(B, 294, ty - 3, 8, { n: 6 });
  brick(B, 440, yb - 86, 508, yb, { ref: yb, seed: 12, bw: 16 }); eave(B, 436, 512, yb - 91, 5); K.door(B, 474, yb, { kind: 'iron', w: 40, h: 70 }); ash(B, 0, W, yb + 2, 5, 8); });

// 7: cooling-trough roofs and steam: five quench houses of unequal width under flat gables, troughs along the foot of the two widest, steam from the troughs and from roof vents
export const troughRoofs = strip(176, { top: 1.0, bot: 4.1, smoke: [[50, 16, 9]], stars: 28 }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  [[4, 76, 'lintel', 0], [84, 124, 'iron', 1], [212, 92, 'timber', 2], [308, 128, 'arch', 3], [440, 68, 'iron', 4]].forEach(([x0, w, kd, i]) => { const wh = 84; brick(B, x0, yb - wh, x0 + w, yb, { ref: yb, seed: 40 + i, bw: 16 }); gable(B, x0 - 2, x0 + w + 2, yb - wh, 22 + (i % 3) * 6, { seed: 41 + i }); eave(B, x0 - 4, x0 + w + 4, yb - wh - 1, 4);
    const dx = i % 2 ? x0 + 26 : x0 + w - 26; K.door(B, dx, yb, { kind: kd, h: 70, w: 40 });
    if (w > 110) { const tx = i % 2 ? x0 + 58 : x0 + 6; trough(B, tx, yb, 56, 22); smoke(B, tx + 28, yb - 24, 40, { seed: i + 1, drift: 0.2, r0: 4, r1: 8, step: 7, R: Mi, base: 0.6 }); }
    else { const vx = x0 + (w >> 1) + 4; B.rect(vx - 5, yb - wh - 36, 10, 16, at(Ir, 1.6)); B.hline(vx - 7, vx + 6, yb - wh - 37, St[3]); smoke(B, vx, yb - wh - 40, 36, { seed: i + 5, drift: 0.3, r0: 4, r1: 8, step: 7, R: Mi, base: 0.6 }); } });
  ash(B, 0, W, yb + 2, 5, 4); });

// 8: a tank-and-pipe row: bolted-flange tanks on iron legs (plain bands, no rivets), a pipe bridge between them, valve wheels, a pump house with a timber door
export const tankPipes = strip(220, { top: 1.0, bot: 4.0, moon: [450, 50, 8] }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  const tank = (cx, w, h, lg) => { const x0 = cx - w / 2; for (let y = yb - lg - h; y < yb - lg; y++) for (let x = x0; x < x0 + w; x++) { const u = (x - x0) / w; B.px(x, y, at(Ir, u < 0.2 ? 1.0 : u < 0.62 ? 1.8 : u < 0.9 ? 2.5 : 3.2)); } for (let by = yb - lg - h + 12; by < yb - lg; by += 26) { for (let x = x0 - 2; x < x0 + w + 2; x++) { B.px(x, by, Ir[3]); B.px(x, by + 1, Ir[2]); B.px(x, by + 2, Ir[1]); } for (let x = x0 + 4; x < x0 + w - 3; x += 6) B.rect(x, by - 1, 3, 1, Ir[4]); }
    for (let x = x0 + 2; x < x0 + w - 2; x++) B.px(x, yb - lg - h - 1, Ir[2]); B.hline(x0, x0 + w - 1, yb - lg - h - 2, St[3]); for (const lx of [x0 + 4, x0 + w - 10]) beam(B, lx, yb - lg, lx + 6, yb, { seed: lx, R: Ir }); slab(B, x0 + 2, yb - lg - 14, x0 + w - 2, yb - lg - 10, 1.6, Ir); };
  tank(60, 84, 120, 36); tank(190, 64, 92, 40); tank(330, 96, 134, 30); tank(452, 70, 104, 40);
  for (const [ya, xa, xb] of [[yb - 140, 100, 160], [yb - 100, 224, 298], [yb - 128, 378, 420]]) { slab(B, xa, ya, xb, ya + 7, 2.2, Ir); for (let x = xa + 10; x < xb; x += 22) B.rect(x, ya - 1, 4, 9, Ir[3]); wheel(B, (xa + xb) / 2, ya - 8, 7, { n: 6 }); beam(B, (xa + xb) / 2 - 2, ya + 7, (xa + xb) / 2 + 2, yb, { seed: xa, R: Ir }); }
  brick(B, 232, yb - 72, 304, yb, { ref: yb, seed: 51, bw: 16 }); eave(B, 228, 308, yb - 77, 5); K.door(B, 268, yb, { kind: 'timber', h: 70, w: 40 }); ash(B, 0, W, yb + 2, 5, 5); });

export const A = [
  { k: 'par_smelter_row', title: 'A far row of smelter halls: unequal arched mouths, vent rows, side doors, stacks behind', paint: smelterRow },
  { k: 'par_stack_forest', title: 'A forest of banded stacks trailing smoke over a low row of workshop fronts', paint: stackForest },
  { k: 'par_sawtooth_row', title: 'Four workshop fronts under sawtooth roofs, four kinds of door, two ember panes', paint: sawtoothRow },
  { k: 'par_tenement_block', title: 'A soot tenement block: half-bricked windows, one ember pane a row, a stoop and a lean-to', paint: tenementBlock },
  { k: 'par_coal_yard', title: 'A coal yard: a tarred-board shed with a cart door, a coal tip, two wagons, a weigh post', paint: coalYard },
  { k: 'par_slag_ridge', title: 'A long slag-heap ridge with a rail track on posts, a tub on the rails and a shed', paint: slagRidge },
  { k: 'par_trough_roofs', title: 'Quench houses under flat gables, troughs along their feet and steam rising', paint: troughRoofs },
  { k: 'par_tank_pipes', title: 'Bolted-flange tanks on iron legs, a pipe bridge between them and a pump house', paint: tankPipes },
];
