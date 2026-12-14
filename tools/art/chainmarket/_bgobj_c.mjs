// Chainmarket bgobj, part C: the Chain Duke's hall, the merchant's house, the warehouse, the strongroom store, the curfew bell tower and its ground house.
import * as K from './_bgobj_parts.mjs';
import { shell } from './_bgobj_a.mjs';
const { mk, at, hash, lit, lsc, LS, slab, ashlar, doorway, win, plinth, quoins, wall, belt, upperWins, shopWin, bulkhead, awning, signArm, signBoard, crowGable, chimney, parapet, hipRoof, slateBand, dormer, hatch, EMB,
  beam, iron, ball, padlock, planks, hplanks, shutterWall, shutters, counter, barrel, crate, sack, basket, lamp, plaque, chain, hoist, post, cornice, banner, oculus, clockFace, louvres, bell, wheel, Wd, Ir, Bz, Dp, Gd, Wx, Sk, Gr, Cp, Ea, St, goods } = K;
const loft = (T, cx, y) => win(T, cx, y, 12, 16, { bars: true, mull: false, trans: false });

// 13: the Chain Duke's hall: a wide front under a coped parapet with a raised centre block and a round grilled window; double door 70; forest-green and grey-gold banners hung from rods
// (hem at 90), a festoon of chain strung across the front over the door at 96..110 on two iron hooks
export function dukeHall() { return mk(400, 330, (T, W, H) => { const yb = H - 1, x0 = 40, x1 = 360, cxd = 200;
  wall(T, x0, x1, yb - 92, yb, { ref: yb, seed: 21 }); belt(T, x0, x1, yb - 96, 4); wall(T, x0, x1, yb - 184, yb - 96, { ref: yb, seed: 22 }); belt(T, x0, x1, yb - 188, 3);
  // raised centre block over the door, with a round window and its own parapet
  ashlar(T, cxd - 62, yb - 250, cxd + 62, yb - 188, { ref: yb, t: 3.5, seed: 24 }); quoins(T, [[cxd - 62, 1], [cxd + 62, -1]], yb - 250, yb - 188, yb, {}); oculus(T, cxd, yb - 222, 14, { lit: true });
  parapet(T, cxd - 62, cxd + 62, yb - 250, 14, { ref: yb, fin: [cxd - 56, cxd, cxd + 56] }); parapet(T, x0, cxd - 62, yb - 188, 12, { ref: yb, fin: [x0 + 6] }); parapet(T, cxd + 62, x1, yb - 188, 12, { ref: yb, fin: [x1 - 6] });
  doorway(T, cxd, yb, { w: 70, head: 'seg', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 35 - 7 - 12, cxd + 35 + 7 + 12]]);
  // ground windows barred; upper windows lit
  for (const sx of [x0 + 34, x0 + 84, x1 - 84, x1 - 34]) win(T, sx, yb - 76, 26, 36, { bars: true });
  for (const sx of [x0 + 34, x0 + 84, x1 - 84, x1 - 34]) win(T, sx, yb - 96 - 4 - 40 - 34, 26, 34, { lit: sx === x0 + 84 || sx === x1 - 84, bars: sx === x0 + 34 || sx === x1 - 34, lintel: true });
  // banners: green (left of the door) and grey-gold (right), each 22 wide, hem at 90 above the ground; rods on the wall at 150
  for (const [bx, R, t, band] of [[cxd - 42, Gr, 2.6, [Gd, 2.2]], [cxd + 42, Ir, 3.2, [Gd, 2.2]]]) banner(T, bx, yb - 150, 22, 56, R, t, { band });
  // the chain festoon across the lintel: lowest link at 96, hooked on two iron eyes
  for (const hx of [cxd - 100, cxd + 100]) iron(T, hx - 2, yb - 120, hx + 2, yb - 112, 3.4); chain(T, cxd - 100, yb - 113, cxd + 100, yb - 113, 16, {}); }); }

// 14: the merchant's house: three storeys, a six-step crow gable, a door and barred windows, a loading hatch on the first floor and a hoist beam with a hanging bale (lowest edge 100)
export function merchantHouse() { return mk(340, 360, (T, W, H) => { const yb = H - 1, x0 = 70, x1 = 250, cxd = 148;
  const g = shell(T, x0, x1, yb, { seed: 23, storeys: 3, steps: 5, chim: [x0 + 30, 24] });
  doorway(T, cxd, yb, { head: 'seg', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  win(T, x1 - 34, yb - 76, 26, 34, { bars: true }); win(T, x0 + 30, yb - 76, 26, 34, { bars: true });
  upperWins(T, [x0 + 34, x0 + 85], g.floors[0], ['bars', 'lit'], { lintel: true });
  // the loading hatch on the first floor: a plank door standing open leaf flat to the wall, the dark opening, a stone sill; hoist above
  const hx = x1 - 34; win(T, hx, g.floors[0] - 44 - 0, 26, 30, { shut: 'open', bars: false, mull: false, trans: false });
  upperWins(T, [x0 + 34, x0 + 85], g.floors[1], ['lit', 'bars'], { lintel: true }); upperWins(T, [x1 - 34], g.floors[1], ['bars'], { lintel: true });
  loft(T, (x0 + x1) / 2, g.apex + 22);
  hoist(T, x1 - 4, g.floors[1] - 8, 1, 32, { drop: 4 }); K.bale(T, x1 + 24, g.floors[1] - 8 + 11 + 4 + 5, 22, 18); }); }

// 15: the warehouse front: a big carriage door frame, two barred slit windows, an upper loading door with a hoist beam, a chain-hung hatch, a stepped gable
export function warehouse() { return mk(340, 300, (T, W, H) => { const yb = H - 1, x0 = 50, x1 = 264, cxd = 130;
  const g = shell(T, x0, x1, yb, { seed: 25, steps: 6, chim: [x1 - 24, 24] });
  doorway(T, cxd, yb, { head: 'flat', stoop: false }); plinth(T, x0, x1, yb, 8, [[cxd - 21 - 7, cxd + 21 + 7]]);
  for (const sx of [x0 + 20, x0 + 46, x1 - 62, x1 - 24]) { for (let y = yb - 72; y < yb - 44; y++) for (let x = sx - 4; x < sx + 4; x++) T.px(x, y, at(Dp, 0.3 + (x > sx + 1 ? 0.6 : 0))); slab(T, sx - 6, yb - 76, sx + 6, yb - 72, 4.6, LS); slab(T, sx - 6, yb - 44, sx + 6, yb - 40, 4.2, LS); for (let x = sx - 3; x < sx + 3; x += 3) for (let y = yb - 72; y < yb - 44; y++) T.px(x, y, at(Ir, 2.6)); }
  // upper floor: loading door with plank leaves open, a stone head, the hoist beam projecting over it with a hanging bale
  const lx = cxd - 30, ly = g.floors[0] - 4 - 4;
  for (let y = g.floors[0] - 60; y < g.floors[0] - 8; y++) for (let x = lx; x < lx + 34; x++) T.px(x, y, at(Dp, 0.2 + (x > lx + 30 ? 0.5 : 0))); slab(T, lx - 4, g.floors[0] - 66, lx + 38, g.floors[0] - 60, 4.5, LS); slab(T, lx - 3, g.floors[0] - 8, lx + 37, g.floors[0] - 4, 4.3, LS);
  planks(T, lx - 18, g.floors[0] - 60, lx - 3, g.floors[0] - 8, { pw: 5, t: 2.5 }); planks(T, lx + 38, g.floors[0] - 60, lx + 53, g.floors[0] - 8, { pw: 5, t: 2.5 });
  hoist(T, lx + 8, g.floors[0] - 72, 1, 30, { drop: 4 }); K.bale(T, lx + 34, g.floors[0] - 72 + 11 + 4 + 4, 20, 16);
  upperWins(T, [x0 + 28, x1 - 28], g.floors[0], ['bars'], { lintel: true }); loft(T, (x0 + x1) / 2, g.apex + 22);
  // the chain-hung hatch: a plank hatch door held up at the ground by two chains to the wall
  barrel(T, x1 + 10, yb, 22, 34); barrel(T, x1 + 30, yb, 22, 34); crate(T, x0 - 28, yb, 24, 24); }); }

// 16: the bonded-store strongroom front: blind limestone, a plate-framed door (frame only) with three padlocks on hasps, one barred slit, a brass notice board, flat coped parapet
export function strongroomStore() { return mk(300, 190, (T, W, H) => { const yb = H - 1, x0 = 50, x1 = 250, cxd = 150;
  wall(T, x0, x1, yb - 112, yb, { ref: yb, seed: 27, ch: 12, bw: 32, t: 3.2 }); belt(T, x0, x1, yb - 116, 4); parapet(T, x0, x1, yb - 116, 12, { ref: yb, fin: [x0 + 6, x1 - 6] });
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 8, [[cxd - 28 - 12, cxd + 28 + 12]]);
  // iron plates bolting the frame: straps on both jambs with padlocked hasps at belt, bolts in rows
  for (const s of [-1, 1]) { const jx = s < 0 ? cxd - 21 - 7 : cxd + 21; iron(T, jx, yb - 80, jx + 7, yb - 2, 2.6); for (let y = yb - 76; y < yb - 6; y += 10) { T.rect(jx + 2, y, 3, 3, at(Ir, 4.4)); } }
  for (const py of [yb - 30, yb - 46, yb - 62]) padlock(T, cxd - 21 - 3, py, {}); iron(T, cxd - 21 - 7, yb - 90, cxd + 21 + 7, yb - 80, 2.8); for (let x = cxd - 26; x < cxd + 26; x += 8) T.rect(x, yb - 87, 3, 3, at(Ir, 4.6));
  // the slit and the brass notice board, a plaque row
  for (let y = yb - 74; y < yb - 44; y++) for (let x = x0 + 30; x < x0 + 35; x++) T.px(x, y, at(Dp, 0.3)); slab(T, x0 + 28, yb - 78, x0 + 37, yb - 74, 4.6, LS);
  slab(T, x1 - 66, yb - 84, x1 - 20, yb - 50, 2.4, Wd); for (let y = yb - 82; y < yb - 52; y++) for (let x = x1 - 64; x < x1 - 22; x++) T.px(x, y, at(Dp, 2.2)); for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) T.rect(x1 - 60 + k * 8, yb - 78 + j * 8, 6, 2, at(Bz, 2.6 + (hash(k, j, 3) > 0.5 ? 0.7 : 0)));
  plaque(T, x0 + 12, yb - 40, 22, 14, { mark: true }); plaque(T, x1 - 36, yb - 40, 22, 14, {}); }); }

// 17: the curfew bell tower: a limestone slab tower (the huge piece): door at the foot, a long shaft with a clock face, a belfry stage whose louvred openings show the bell (stage at 200..250), a coped parapet with four pinnacles and a lit lantern light under a lead cap
export function bellTower() { return mk(180, 356, (T, W, H) => { const yb = H - 1, cx = 90, hw = 40, x0 = cx - hw, x1 = cx + hw;
  // shaft with a slight batter at the foot: wider plinth, then the plain shaft
  ashlar(T, x0, yb - 300, x1, yb, { ref: yb, t: 3.4, seed: 31, ch: 12, bw: 28 }); quoins(T, [[x0, 1], [x1, -1]], yb - 300, yb, yb, { w: 12, ch: 12 });
  plinth(T, x0 - 6, x1 + 6, yb, 10, [[cx - 28, cx + 28]]); for (const [yy] of [[yb - 112], [yb - 172]]) belt(T, x0 - 2, x1 + 2, yy, 4);
  doorway(T, cx, yb, { head: 'seg', stoop: { h: 4, d: 12 }, jamb: 7 });
  // slit lights climbing the shaft (barred slits, dark)
  for (const [yy, ox] of [[yb - 100, 0]]) { for (let y = yy - 26; y < yy; y++) for (let x = cx - 3 + ox; x < cx + 3 + ox; x++) T.px(x, y, at(Dp, 0.3)); slab(T, cx - 5 + ox, yy - 30, cx + 5 + ox, yy - 26, 4.6, LS); slab(T, cx - 5 + ox, yy, cx + 5 + ox, yy + 3, 4.2, LS); }
  clockFace(T, cx, yb - 196 - 0, 15); for (let k = 0; k < 4; k++) {}
  // the belfry stage: wider, with three louvred round-headed openings and the bell hung in the middle one
  belt(T, x0 - 4, x1 + 4, yb - 218, 5); ashlar(T, x0 - 2, yb - 276, x1 + 2, yb - 213, { ref: yb, t: 3.5, seed: 33, ch: 12, bw: 28 });
  for (const ox of [-26, 0, 26]) { const bx0 = cx + ox - 9, by0 = yb - 268; for (let y = by0; y < yb - 224; y++) for (let x = bx0; x < bx0 + 18; x++) { const dy = (by0 + 9) - y; if (dy > 0 && Math.hypot(x + 0.5 - (bx0 + 9), dy) > 9) continue; T.px(x, y, at(Dp, 0.3 + (x > bx0 + 14 ? 0.5 : 0))); }
    for (let x = bx0 - 2; x < bx0 + 20; x++) { const dxx = x + 0.5 - (bx0 + 9); const ty = by0 + 9 - Math.sqrt(Math.max(0, 11 * 11 - dxx * dxx)); for (let k = 0; k < 3; k++) T.px(x, Math.round(ty) + k - 2, lsc(4.6 - (k === 0 ? 0 : 0.8) + (dxx > 0 ? 0.4 : 0), (Math.round(dxx / 4) & 1))); }
    slab(T, bx0 - 2, yb - 224, bx0 + 20, yb - 220, 4.4, LS); if (ox) louvres(T, bx0, by0 + 6, bx0 + 18, yb - 224); }
  // the bell hung from a headstock in the middle opening (frame behind it)
  beam(T, cx - 12, yb - 258, cx + 12, yb - 254, 2.6, Wd); bell(T, cx, yb - 254, 20, 26, { verd: true });
  // the cap: coped parapet, four pinnacles, a lead pyramid reduced to a flat cap band above it
  parapet(T, x0 - 4, x1 + 4, yb - 276, 12, { ref: yb, fin: [x0 + 2, x0 + 28, x1 - 28, x1 - 2] });
  slateBand(T, cx - 24, cx + 24, yb - 292, 26, { hip: 0.7, R: Dp }); ball(T, cx, yb - 322, 3, Bz, 4); T.rect(cx - 1, yb - 322, 2, 12, at(Ir, 3));
  // one lit lantern light in the shaft under the clock
  win(T, cx, yb - 152 - 4, 10, 18, { lit: true, bars: true, mull: false, trans: false, f: 2 }); }); }

// 18: the bell's ground house: a gateless porch of two limestone piers under a slate eave, the bell rope hung from the dark above to hand height, a hooded lamp, a small door in the back wall
export function bellHouse() { return mk(250, 220, (T, W, H) => { const yb = H - 1, x0 = 30, x1 = 220, cx = 125;
  // back wall and its small door
  wall(T, x0 + 24, x1 - 24, yb - 100, yb, { ref: yb, seed: 35, quoins: false, d: 1.0 }); doorway(T, cx + 40, yb, { w: 42, head: 'flat', stoop: { h: 4, d: 12 }, d: 1.0 });
  // dark of the porch: the opening between piers shows the back wall dimly; the bell rope drops from the dark above
  ashlar(T, x0, yb - 110, x1, yb - 92, { ref: yb, t: 3.6, seed: 37 }); belt(T, x0 - 2, x1 + 2, yb - 112, 4);
  for (const px of [x0, x1 - 24]) { ashlar(T, px, yb - 100, px + 24, yb - 8, { ref: yb, t: 3.5, seed: 38, bw: 24 }); slab(T, px - 2, yb - 8, px + 26, yb, 3.4, LS); slab(T, px - 2, yb - 106, px + 26, yb - 98, 4.6, LS, { v: 1 }); }
  slateBand(T, x0 - 6, x1 + 6, yb - 114, 34, { hip: 0.6 }); cornice(T, x0 - 6, x1 + 6, yb - 114, 5, 4);
  // the rope: from a hole in the eave soffit, three stranded, a sally (woollen grip) at hand height 40..52, tail end at 30
  for (let y = yb - 100; y < yb - 30; y++) { T.px(cx, y, at(Wx, 0.5 + ((y >> 1) & 1 ? 0.4 : -0.3))); T.px(cx + 1, y, at(Wx, 0.1 + ((y >> 1) & 1 ? -0.3 : 0.4))); }
  for (let y = yb - 54; y < yb - 40; y++) for (let x = cx - 2; x < cx + 4; x++) T.px(x, y, at(Cp, 1.6 + ((y >> 1) & 1 ? 0.5 : -0.2) + (x === cx + 3 ? 0.4 : 0)));
  // the bench on which the ringer sits and a hooded lamp on an arm at the right pier, flame at 98
  slab(T, x0 + 36, yb - 22, x0 + 76, yb - 18, 3.6, Wd); post(T, x0 + 40, yb - 18, yb, 4, 2.4); post(T, x0 + 70, yb - 18, yb, 4, 2.4);
  signArm(T, x1 + 1, yb - 128 + 8, 1, 14, {}); lamp(T, x1 + 15, yb - 128 + 14, {}); }); }

export const C = [
  { k: 'cm_duke_hall', title: "The Chain Duke's hall: a wide front, banners at 90, a chain festoon over the double door", paint: dukeHall },
  { k: 'cm_merchant_house', title: "The merchant's house: three storeys, a loading hatch, a hoist beam with a bale", paint: merchantHouse },
  { k: 'cm_warehouse', title: 'The warehouse front: a carriage door, slit windows, an upper loading door and hoist', paint: warehouse },
  { k: 'cm_strongroom_store', title: 'The bonded-store strongroom front: blind limestone, a plate door with padlocks', paint: strongroomStore },
  { k: 'cm_bell_tower', title: 'The curfew bell tower: a slab tower with a clock, a louvred belfry and its bell', paint: bellTower },
  { k: 'cm_bell_house', title: "The curfew bell's ground house: a porch with a hung bell rope and a lamp", paint: bellHouse },
];
