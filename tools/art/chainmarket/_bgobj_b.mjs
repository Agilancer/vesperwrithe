// Chainmarket bgobj, part B: more fronts (chandler, cloth merchant, apothecary, goldsmith), the stall row, the guildhall.
import * as K from './_bgobj_parts.mjs';
import { shell } from './_bgobj_a.mjs';
const { mk, at, hash, lit, lsc, LS, slab, ashlar, doorway, win, plinth, quoins, wall, belt, upperWins, shopWin, bulkhead, awning, signArm, signBoard, crowGable, chimney, parapet, hipRoof, slateBand, dormer, hatch, EMB,
  beam, iron, ball, padlock, planks, hplanks, shutterWall, shutters, counterScale, counter, barrel, crate, sack, basket, lamp, plaque, chain, hoist, post, cornice, stall, wheel, Wd, Ir, Bz, Dp, Gd, Wx, Sk, Gr, Cp, Ea, St, goods } = K;
const loft = (T, cx, y) => win(T, cx, y, 12, 16, { bars: true, mull: false, trans: false });

// 7: the chandler-and-rope front: a narrow two-storey house with a low one-storey wing under a canvas awning; a board on the wall hung with rope coils; a brass lantern sign
export function chandler() { return mk(330, 270, (T, W, H) => { const yb = H - 1, x0 = 70, x1 = 180, wx1 = 290, cxd = 112;
  const g = shell(T, x0, x1, yb, { seed: 14, steps: 3, chim: [x0 + 26, 30] });
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  upperWins(T, [x0 + 34, x0 + 80], g.floors[0], ['lit', 'bars'], { lintel: true }); loft(T, (x0 + x1) / 2, g.apex + 22);
  // the lower wing: one storey, flat slate eave, a board on the wall hung with coils of rope on pegs, an awning over the counter
  wall(T, x1, wx1, yb - 92, yb, { ref: yb, seed: 15, quoins: false, d: 0.3 }); quoins(T, [[wx1, -1]], yb - 92, yb, yb, {}); slateBand(T, x1 - 3, wx1 + 4, yb - 96, 16, { hip: 0.4 }); cornice(T, x1 - 3, wx1 + 4, yb - 96, 5, 4);
  slab(T, x1 + 14, yb - 78, wx1 - 14, yb - 30, 2.4, Wd); for (let y = yb - 76; y < yb - 32; y++) for (let x = x1 + 16; x < wx1 - 16; x++) T.px(x, y, at(Wd, 1.8 + (y === yb - 76 ? 0.5 : 0)));
  for (let k = 0; k < 5; k++) { const cx = x1 + 26 + k * 18; T.rect(cx - 1, yb - 74, 3, 3, at(Ir, 3.4)); K.EMB.coil(T, cx, yb - 56); }
  counter(T, x1 + 8, wx1 - 8, yb, 32); for (let k = 0; k < 3; k++) barrel(T, x1 + 24 + k * 30, yb - 32, 16, 20);
  awning(T, x1 + 4, wx1 - 4, yb, { a: 'ochre', b: 'linen', vb: 92, d: 16, noShadow: true });
  const bx = x0 - 1, by = yb - 92 - 22 - 10; signArm(T, bx, by, -1, 34); T.rect(bx - 24, by + 2, 1, 6, at(Ir, 3)); EMB.lanternE(T, bx - 24, by + 20); }); }

// 8: the cloth merchant's front: two shop windows with bolts behind them under a long canvas awning in indigo stripes, a door between, a crow gable
export function clothMerchant() { return mk(310, 300, (T, W, H) => { const yb = H - 1, x0 = 40, x1 = 270, cxd = 155;
  const g = shell(T, x0, x1, yb, { seed: 16, steps: 5, chim: [x0 + 40, 26] });
  bulkhead(T, x0 + 8, x0 + 72, yb, 32, { pw: 15 }); shopWin(T, x0 + 8, yb - 32, 64, 38, { goods: 'cloth', goods2: 'cloth', seed: 1, mullions: [0.5] });
  bulkhead(T, x1 - 72, x1 - 8, yb, 32, { pw: 15 }); shopWin(T, x1 - 72, yb - 32, 64, 38, { goods: 'cloth', goods2: 'cloth', seed: 4, half: 'r' });
  doorway(T, cxd, yb, { head: 'seg', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[x0 + 8, x0 + 72], [cxd - 40, cxd + 40], [x1 - 72, x1 - 8]]);
  awning(T, x0 + 6, x1 - 6, yb, { a: 'indigo', b: 'linen', vb: 93, d: 20, sw: 6, noShadow: true });
  upperWins(T, [x0 + 30, x0 + 82, x0 + 134, x0 + 186], g.floors[0], ['bars', 'lit', 'open', 'bars'], { lintel: true }); loft(T, (x0 + x1) / 2, g.apex + 22);
  }); }

// 9: the apothecary: a narrow three-storey front, steep crow gable, a mortar on an arm, a door and a bay of jars; a hoist beam at the top with a hanging bale
export function apothecary() { return mk(270, 340, (T, W, H) => { const yb = H - 1, x0 = 60, x1 = 190, cxd = 98;
  const g = shell(T, x0, x1, yb, { seed: 17, storeys: 3, steps: 5, chim: [x1 - 28, 26] });
  doorway(T, cxd, yb, { head: 'seg', stoop: { h: 4, d: 12 } }); bulkhead(T, x1 - 54, x1 - 4, yb, 32, { pw: 12 }); shopWin(T, x1 - 54, yb - 32, 50, 38, { goods: 'jars', goods2: 'jars', seed: 7 });
  plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12], [x1 - 54, x1 - 4]]);
  upperWins(T, [x0 + 32, x0 + 90], g.floors[0], ['lit', 'bars'], { lintel: true }); upperWins(T, [x0 + 32, x0 + 90], g.floors[1], ['bars', 'open'], { lintel: true });
  loft(T, (x0 + x1) / 2, g.apex + 22); hoist(T, x0 - 1, g.floors[1] - 6, -1, 30, { drop: 30 });
  const bx = x1 + 1, by = yb - 92 - 22 - 10; signArm(T, bx, by, 1, 36); T.rect(bx + 22, by + 2, 1, 4, at(Ir, 3)); EMB.mortar(T, bx + 22, by + 16); }); }

// 10: the goldsmith's front: a heavily barred window with a tiny lit pane, a brass anvil sign, iron-bound shutters, a low crow gable
export function goldsmith() { return mk(290, 256, (T, W, H) => { const yb = H - 1, x0 = 50, x1 = 212, cxd = 76;
  const g = shell(T, x0, x1, yb, { seed: 18, storeys: 1, roof: 'crow', steps: 3, chim: [x1 - 26, 30] });
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  // the small lit pane, deep in the stone behind a double row of bars, with iron-bound leaves folded back
  win(T, x1 - 60, yb - 78, 28, 34, { bars: true, lit: true, f: 4, lintel: true }); win(T, x1 - 60, yb - 78, 28, 34, { bars: true, lit: true, f: 4, mull: false, trans: false });
  planks(T, x1 - 60 - 22, yb - 80, x1 - 60 - 8, yb - 40, { pw: 7, t: 2.5 }); for (const yy of [yb - 76, yb - 50]) iron(T, x1 - 82, yy, x1 - 68, yy + 3, 2.8);
  bulkhead(T, x1 - 96, x1 - 20, yb, 36 - 4, { pw: 18 }); loft(T, (x0 + x1) / 2 + 30, g.apex + 18);
  const bx = x0 - 1, by = yb - 92 - 22 - 12; signArm(T, bx, by, -1, 36); T.rect(bx - 26, by + 2, 1, 4, at(Ir, 3)); EMB.anvil(T, bx - 26, by + 18); }); }

// 11: the stall row: three counter stalls (cloth, ironware with a hammer sign, rope) under awnings ending at 92; counters at 36; posts to 106
export function stallRow() { return mk(380, 190, (T, W, H) => { const yb = H - 1;
  stall(T, 12, 132, yb, { goods: 'cloth', a: 'indigo', b: 'linen', seed: 0 }); stall(T, 140, 250, yb, { goods: 'ironware', a: 'oxblood', b: 'linen', seed: 1 }); stall(T, 258, 368, yb, { goods: 'rope', a: 'moss', b: 'linen', seed: 2 });
  // a hammer sign hung from the middle stall's right post by a short arm: board bottom at 94
  signArm(T, 250, yb - 94 - 22 - 8, 1, 0, {}); }); }

// 12: the guildhall front: two storeys, a double door 70 wide under a flat head, four hall windows, guild boards on pegs and brass discs on a rail, a six-step crow gable
export function guildhall() { return mk(340, 330, (T, W, H) => { const yb = H - 1, x0 = 50, x1 = 290, cxd = 170;
  const g = shell(T, x0, x1, yb, { seed: 19, steps: 6, chim: [x1 - 40, 26] });
  doorway(T, cxd, yb, { w: 70, head: 'seg', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 35 - 7 - 12, cxd + 35 + 7 + 12]]);
  for (const sx of [x0 + 40, x0 + 100]) win(T, sx, yb - 76, 28, 38, { bars: true, d: 0 }); for (const sx of [x1 - 100, x1 - 40]) win(T, sx, yb - 76, 28, 38, { bars: true });
  // guild boards on pegs between the windows: small painted boards with a brass disc each
  for (const bx of [cxd - 78, cxd + 78]) { slab(T, bx - 13, yb - 90 + 4, bx + 13, yb - 90 + 22, 2.3, Wd); for (let y = yb - 84; y < yb - 72; y++) for (let x = bx - 11; x < bx + 11; x++) T.px(x, y, at(Dp, 2.4)); ball(T, bx, yb - 78, 4.5, Bz, 3.8); }
  upperWins(T, [x0 + 30, x0 + 74, x0 + 118, x0 + 162, x0 + 206], g.floors[0], ['lit', 'bars', 'bars', 'bars', 'lit'], { lintel: true, h: 38 });
  // brass discs on a rail across the front at 100..112 (bottom 98)
  iron(T, cxd - 50, yb - 112, cxd + 50, yb - 110, 2.8); for (let k = 0; k < 5; k++) { const dx = cxd - 40 + k * 20; T.rect(dx, yb - 110, 1, 3, at(Ir, 3)); ball(T, dx, yb - 105, 5, Bz, 3.8); }
  }); }

export const B = [
  { k: 'cm_chandler', title: "The chandler-and-rope front: a rope board and a lantern sign, a low wing under an awning", paint: chandler },
  { k: 'cm_cloth_merchant', title: "The cloth merchant's front: bolts in two windows under an indigo-striped awning", paint: clothMerchant },
  { k: 'cm_apothecary', title: 'The apothecary: a narrow three-storey front with a brass mortar sign', paint: apothecary },
  { k: 'cm_goldsmith', title: "The goldsmith's front: a barred lit pane, a brass anvil sign", paint: goldsmith },
  { k: 'cm_stall_row', title: 'Three counter stalls under awnings: cloth, ironware, rope', paint: stallRow },
  { k: 'cm_guildhall', title: 'The guildhall front: a double door, hall windows, guild boards and brass discs', paint: guildhall },
];
