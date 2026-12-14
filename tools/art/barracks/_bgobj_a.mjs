// Barracks bgobj, part A: barrack blocks, mess hall, cookhouse (each a flat side-on front at Straker's scale; doorways 72 x 42).
import * as K from './_bgobj_kit.mjs';
const { item, ashlar, lime, deal, brickw, rubble, gateblocks, coping, eave, course, stack, door, door2, win, hatch, stoop, post, beam, bench, barrel, sack, crate, lampPost, gallery, stair, footing, gable, blocksTop, cap,
  at, hash, St, Dp, Dl, Ir, Lm, Ea, Wd, Rg, Tb, Hs, Bn, Br, Dt, Fl, Mi, Sk, Cd, Bk, Ru, OPEN, PANE, ember, tband, banner, planks, lantern } = K;
// windows of a storey: [cx, kind, lit?] at floor line fy (sill 46 over the floor)
const wins = (T, fy, list, o = {}) => { for (const [cx, kind, lt] of list) K.win(T, cx, fy - 80, { kind, lit: !!lt, ...o }); };

// 1: a two-storey barrack block: ground door pair, a guardroom window, six shuttered windows over them (uneven), and a taller stair tower at the right
export const barrackTwo = item('bk_barrack_two', 'two-storey barrack block with stair tower', 360, 236, (T, W, H) => { const yb = H, g = 88, u = 84, yg = yb - g, yu = yg - 3 - u;
  ashlar(T, 8, yu, 250, yb, { seed: 1, ref: yb }); course(T, 6, 252, yg - 3, 3); coping(T, 4, 254, yu - 5, 5); blocksTop(T, 10, 250, yu - 5, { w: 16, g: 28, h: 7 });
  stack(T, 60, yu - 5, 20, 34, { seed: 2 }); stack(T, 176, yu - 5, 20, 40, { seed: 3 });
  ashlar(T, 250, yu - 38, 346, yb, { seed: 5, ref: yb, ox: 252 }); course(T, 248, 348, yg - 3, 3); course(T, 248, 348, yu - 3, 3); coping(T, 246, 350, yu - 43, 5);
  door(T, 48, yb, { kind: 'lintel', stoop: { h: 6, d: 12 } }); K.win(T, 100, yb - 80, { kind: 'bars' }); door(T, 156, yb, { kind: 'timber' }); K.win(T, 212, yb - 80, { kind: 'shut' });
  door(T, 298, yb, { kind: 'arch', stoop: { h: 7, d: 11 } }); K.win(T, 298, yg - 3 - 60, { kind: 'slit', h: 30 }); K.win(T, 298, yu - 40 + 18, { kind: 'slit', h: 28 }); lampPost(T, 344, yb, 112, true);
  wins(T, yg - 3, [[28, 'shut'], [62, 'half'], [96, 'shut'], [160, 'shut'], [196, 'pane', 1], [232, 'half']]); footing(T, 8, 346, yb); });

// 2: a barrack block with an outside gallery on its upper storey, upper doors opening on the deck, a timber stair on stringers
export const barrackGallery = item('bk_barrack_gallery', 'barrack block with outside gallery and stair', 372, 226, (T, W, H) => { const yb = H, yg = yb - 96, yu = yg - 84 - 2;
  ashlar(T, 10, yg, 292, yb, { seed: 4, ref: yb }); ashlar(T, 10, yu, 292, yg, { seed: 4, ref: yg - 0, base: 3 }); course(T, 8, 294, yu - 3, 3); coping(T, 6, 296, yu - 8, 5); stack(T, 232, yu - 8, 22, 30, { seed: 6 });
  door(T, 54, yb, { kind: 'arch', stoop: { h: 6, d: 12 } }); K.win(T, 112, yb - 80, { kind: 'shut' }); door(T, 168, yb, { kind: 'lintel' }); K.win(T, 226, yb - 80, { kind: 'bars' }); K.win(T, 266, yb - 80, { kind: 'shut' });
  door(T, 72, yg - 1, { kind: 'lintel', h: 72, jw: 6 }); K.win(T, 134, yg - 80 - 4, { kind: 'half' }); door(T, 194, yg - 1, { kind: 'timber' }); K.win(T, 252, yg - 84, { kind: 'pane', lit: true });
  gallery(T, 12, 268, yg - 1, { pitch: 52, gaps: [[48, 98], [168, 222]] }); stair(T, 366, yb, 6, -1); lampPost(T, 300, yb, 112, false); footing(T, 10, 292, yb); });

// 3: a long low barrack front: an offset door, a gap, a single window, a pair, another gap, a second door (never evenly spaced), two ridge stacks
export const barrackLong = item('bk_barrack_long', 'long low barrack front', 404, 146, (T, W, H) => { const yb = H, yt = yb - 92;
  ashlar(T, 8, yt, 396, yb, { seed: 8, ref: yb, base: 3.6 }); course(T, 6, 398, yt + 14, 2); coping(T, 4, 400, yt - 5, 5); stack(T, 112, yt - 5, 20, 34, { seed: 9 }); stack(T, 300, yt - 5, 20, 30, { seed: 10 }); blocksTop(T, 150, 270, yt - 5, { w: 14, g: 30, h: 6 });
  door(T, 60, yb, { kind: 'timber', stoop: { h: 6, d: 12 } }); K.win(T, 178, yb - 80, { kind: 'shut' }); K.win(T, 246, yb - 80, { kind: 'half' }); K.win(T, 284, yb - 80, { kind: 'shut' }); door(T, 358, yb, { kind: 'lintel', stoop: { h: 6, d: 12 } }); footing(T, 8, 396, yb); });

// 4: the mess hall: wide dim panes (one with an ember), a double door with a bench beside it, a brick cookhouse annex at the right end with its tall stack
export const messHall = item('bk_mess_hall', 'mess hall with cookhouse stack', 404, 232, (T, W, H) => { const yb = H, yt = yb - 96;
  ashlar(T, 8, yt, 322, yb, { seed: 11, ref: yb, base: 3.8 }); coping(T, 4, 326, yt - 5, 5); course(T, 6, 324, yt + 12, 2);
  K.win(T, 62, yb - 80, { kind: 'wide', w: 54 }); K.win(T, 126, yb - 80, { kind: 'wide', w: 54, lit: true, lx: 5 }); door2(T, 214, yb, { kind: 'lintel', stoop: { h: 6, d: 12 } }); K.win(T, 286, yb - 80, { kind: 'wide', w: 40 }); bench(T, 150, yb, 36);
  const ya = yb - 90; brickw(T, 322, ya, 398, yb, { seed: 5, ref: yb }); coping(T, 320, 400, ya - 5, 5); stack(T, 358, ya - 5, 34, 118, { seed: 12 }); K.win(T, 346, yb - 74, { kind: 'bars', w: 24, h: 30 }); crate(T, 366, yb, 28, 28); footing(T, 8, 396, yb); });

// 5: the cookhouse: a brick front, a banded stack, a plank coal hatch on a stone sill (closed), a door with a relieving arch, two barred panes
export const cookhouse = item('bk_cookhouse', 'cookhouse with brick stack and coal hatch', 300, 262, (T, W, H) => { const yb = H, yt = yb - 92;
  brickw(T, 14, yt, 286, yb, { seed: 7, ref: yb }); coping(T, 10, 290, yt - 5, 5); stack(T, 214, yt - 5, 32, 146, { seed: 13 }); stack(T, 84, yt - 5, 18, 34, { seed: 14 });
  door(T, 66, yb, { kind: 'relieve', stoop: { h: 6, d: 12 } }); K.win(T, 128, yb - 80, { kind: 'bars' }); K.win(T, 172, yb - 80, { kind: 'bars', lit: true });
  const hx = 232; T.rect(hx - 4, yb - 36, 40, 6, (x, y) => y === yb - 36 ? St[5] : St[3]); T.rect(hx, yb - 58, 32, 22, (x, y) => { const lx = x - hx; return y === yb - 58 || lx === 0 ? Dl[0] : y === yb - 37 ? Dl[3] : lx === 31 ? Dl[3] : lx % 6 === 3 ? Dl[1] : Dl[2]; }); T.rect(hx + 4, yb - 52, 24, 2, Ir[3]); T.rect(hx + 4, yb - 44, 24, 2, Ir[3]);
  K.barrel(T, 250, yb, 32, 24); footing(T, 14, 286, yb); });

// 6: a stable range: three timber-framed doorways of 40 / 44 / 42 with bays of different widths, a hay-loft row of hatches over the deal, hitching rails between the doors
export const stableRange = item('bk_stable_range', 'stable range with loft hatches', 404, 214, (T, W, H) => { const yb = H, yg = yb - 96, yt = yg - 4 - 80;
  deal(T, 10, yg, 394, yb, { seed: 3, ref: yb, rail: 32, kick: 10 }); deal(T, 10, yt, 394, yg - 4, { seed: 4, ref: yg - 4, rail: -1, kick: 0 }); K.tband(T, 8, 396, yg - 4, 4);
  eave(T, 10, 394, yt - 6, 6); beam(T, 336, 398, yt - 26, 5); K.post(T, 394, yt - 26, yt - 6, 5);
  for (const [cx, w] of [[64, 40], [170, 44], [304, 42]]) door(T, cx, yb, { kind: 'timber', w });
  for (const cx of [118, 244, 360]) hatch(T, cx, yt + 30, { shut: true });
  for (const [a, b] of [[100, 134], [210, 262]]) { T.rect(a, yb - 34, b - a, 3, Dl[3]); K.post(T, a, yb - 36, yb, 4); K.post(T, b - 4, yb - 36, yb, 4); } T.vline(366, yt - 21, yt + 12, Rg[2]); T.rect(364, yt + 12, 5, 4, Ir[3]); });
// 7: stable-and-carriage house: a wide yard door (76 x 72), a man door beside it, a loft above with a hoist beam and hatch
export const carriageHouse = item('bk_carriage_house', 'stable and carriage house with yard door', 372, 224, (T, W, H) => { const yb = H, yg = yb - 96, yt = yg - 4 - 82;
  ashlar(T, 10, yb - 36, 362, yb, { seed: 21, ref: yb, base: 3.6 }); deal(T, 10, yg, 362, yb - 36, { seed: 6, ref: yb - 36, rail: -1, kick: 0 }); deal(T, 10, yt, 362, yg - 4, { seed: 7, ref: yg - 4, rail: -1, kick: 0 }); course(T, 8, 364, yb - 38, 3); K.tband(T, 8, 364, yg - 4, 4);
  eave(T, 10, 362, yt - 6, 6); door(T, 120, yb, { kind: 'timber', w: 76 }); door(T, 252, yb, { kind: 'timber', w: 42 }); hatch(T, 120, yt + 28, { shut: true }); hatch(T, 300, yt + 28, { shut: true }); K.win(T, 252, yt + 24, { kind: 'shut', w: 26 });
  beam(T, 120, 176, yt + 4, 6); K.post(T, 174, yt - 6, yt + 10, 4); T.vline(150, yt + 10, yt + 48, Rg[2]); T.rect(148, yt + 48, 5, 5, Ir[3]); barrel(T, 322, yb, 34, 26); });

// 8: an officers' house: lime-wash chipped to stone at the plinth, two storeys, a door with a relieving arch and a porch step, three upper windows
export const officersA = item('bk_officers_a', "officers' house, lime-wash, relieving-arch door", 252, 214, (T, W, H) => { const yb = H, yg = yb - 92, yu = yg - 3 - 84;
  lime(T, 12, yu, 240, yb, { seed: 3, ref: yb, pl: 14 }); course(T, 10, 242, yg - 3, 3); coping(T, 8, 244, yu - 5, 5); stack(T, 44, yu - 5, 20, 30, { seed: 15 }); stack(T, 200, yu - 5, 20, 30, { seed: 16 });
  door(T, 72, yb, { kind: 'relieve', stoop: { h: 7, d: 14 } }); K.win(T, 142, yb - 80, { kind: 'pane' }); K.win(T, 196, yb - 80, { kind: 'shut' });
  wins(T, yg - 3, [[72, 'pane'], [142, 'half'], [196, 'pane']]); footing(T, 12, 240, yb); });

// 9: a second officers' house: stone-lintel door with long-and-short jambs, a bay window pair under one stone surround (one pane dim-lit), quoin corners
export const officersB = item('bk_officers_b', "officers' house with bay window pair", 280, 214, (T, W, H) => { const yb = H, yg = yb - 92, yu = yg - 3 - 84;
  lime(T, 12, yu, 268, yb, { seed: 8, ref: yb, pl: 12 }); course(T, 10, 270, yg - 3, 3); coping(T, 8, 272, yu - 5, 5); stack(T, 232, yu - 5, 22, 36, { seed: 17 });
  for (const x of [12, 256]) for (let y = yu; y < yb; y += 20) { const wide = ((y - yu) / 20) & 1; T.rect(x - (x < 100 ? 0 : wide ? 2 : 0), y, wide ? 12 : 10 + 0, 10, (xx, yy) => yy === y ? St[5] : yy === y + 9 ? St[2] : St[4]); }
  door(T, 70, yb, { kind: 'quoin', stoop: { h: 7, d: 12 } }); T.rect(138, yb - 86, 80, 44, (x, y) => y === yb - 86 ? St[5] : x === 217 ? St[4] : x === 138 || y === yb - 43 ? St[2] : St[3]); T.rect(140, yb - 84, 76, 40, St[4]);
  K.win(T, 160, yb - 81, { kind: 'pane', lit: true }); K.win(T, 196, yb - 81, { kind: 'pane' }); wins(T, yg - 3, [[70, 'shut'], [160, 'pane'], [196, 'shut'], [244, 'half']]); footing(T, 12, 268, yb); });

// 10: the guardroom: a barred window with a dim ember, a notice board on its own posts, a bench, a lantern post, a plain stone front
export const guardroom = item('bk_guardroom', 'guardroom front with notice board and bench', 250, 156, (T, W, H) => { const yb = H, yt = yb - 92;
  ashlar(T, 8, yt, 190, yb, { seed: 19, ref: yb, base: 3.8 }); coping(T, 4, 194, yt - 5, 5); stack(T, 150, yt - 5, 18, 30, { seed: 18 });
  door(T, 100, yb, { kind: 'lintel', stoop: { h: 6, d: 12 } }); K.win(T, 160, yb - 80, { kind: 'bars', lit: true }); K.win(T, 40, yb - 80, { kind: 'slit', h: 30 }); bench(T, 14, yb, 40);
  K.post(T, 204, yb - 66, yb, 5); K.post(T, 232, yb - 66, yb, 5); T.rect(200, yb - 70, 38, 30, (x, y) => y === yb - 70 || x === 200 || y === yb - 41 || x === 237 ? Dl[0] : (y === yb - 69 || y === yb - 42) ? Dl[3] : Dl[2]); for (let i = 0; i < 4; i++) { T.rect(205, yb - 64 + i * 6, 12 + (i % 2) * 8, 3, Lm[2]); } T.rect(223, yb - 64, 10, 12, Lm[1]); lampPost(T, 192, yb, 110, false); footing(T, 8, 190, yb); });
export const ITEMS = [barrackTwo, barrackGallery, barrackLong, messHall, cookhouse, stableRange, carriageHouse, officersA, officersB, guardroom];
