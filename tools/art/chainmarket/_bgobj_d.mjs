// Chainmarket bgobj, part D: the chain gate, the signpost corner, the well-house, the fountain and trough, the weigh-house with its crane scale, the cart-yard gate.
import * as K from './_bgobj_parts.mjs';
const { mk, at, hash, lit, lsc, LS, slab, ashlar, doorway, win, plinth, quoins, wall, belt, upperWins, shopWin, bulkhead, awning, signArm, signBoard, crowGable, chimney, parapet, hipRoof, slateBand, dormer, hatch, EMB,
  beam, iron, ball, padlock, planks, hplanks, shutterWall, shutters, counter, barrel, crate, sack, basket, lamp, plaque, chain, hoist, post, cornice, banner, oculus, louvres, bell, wheel, wagon, handCart, lampPost, vn, shade, Wd, Ir, Bz, Dp, Gd, Wx, Sk, Gr, Cp, Ea, St, Wt, Mi, Vg, goods } = K;

// 19: the chain gate: a limestone gate block across the lane. A round-headed central arch 64 wide closed by swung chains on two iron posts (strung at 28..36) with a great
// padlock; he goes through the two posterns (opening 72 x 42) in the piers beside. A lintel festoon at 96..110 hangs from two eyes; a lamp over each postern.
export function chainGate() { return mk(360, 232, (T, W, H) => { const yb = H - 1, x0 = 40, x1 = 320, cx = 170, aw = 66, ah = 96;
  ashlar(T, x0, yb - 170, x1, yb, { ref: yb, t: 3.4, seed: 41, ch: 12, bw: 30 }); quoins(T, [[x0, 1], [x1, -1]], yb - 170, yb, yb, { w: 12, ch: 12 });
  parapet(T, x0 - 4, x1 + 4, yb - 170, 14, { ref: yb, fin: [x0 + 6, cx, x1 - 6] }); belt(T, x0, x1, yb - 112, 4);
  // the central arch: dark, a round head springing at 74, ring of voussoirs
  const spring = yb - (ah - aw / 2);
  for (let y = yb - ah; y < yb; y++) for (let x = cx - aw / 2; x < cx + aw / 2; x++) { const dy = spring - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > aw / 2) continue; T.px(x, y, at(Dp, 0.3 + (yb - y) / ah * 0.5 + (x > cx + aw / 2 - 4 ? 0.5 : 0))); }
  for (let x = cx - aw / 2 - 8; x < cx + aw / 2 + 8; x++) for (let y = yb - ah - 10; y < spring; y++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); if (r > aw / 2 && r <= aw / 2 + 8) { const ang = Math.atan2(dy, dx), seam = Math.abs(ang * 10 / Math.PI - Math.round(ang * 10 / Math.PI)) < 0.1; T.px(x, y, lsc(4.5 - (seam ? 1.6 : 0) - (r < aw / 2 + 1.5 ? 1 : 0) + (dx > 0 ? 0.4 : 0), (Math.round(ang * 10 / Math.PI) & 1))); } }
  for (let x = cx - aw / 2 - 8; x < cx + aw / 2 + 8; x++) for (let y = spring; y < yb; y++) { if (x >= cx - aw / 2 && x < cx + aw / 2) continue; if (x < cx - aw / 2 && x >= cx - aw / 2 - 8) T.px(x, y, lsc(4.4 - (x === cx - aw / 2 - 1 ? 1 : 0) - (((yb - y) % 12) === 0 ? 1.3 : 0), ((yb - y) / 12 | 0) & 1)); else if (x >= cx + aw / 2 && x < cx + aw / 2 + 8) T.px(x, y, lsc(4.7 - (((yb - y) % 12) === 0 ? 1.3 : 0), ((yb - y) / 12 | 0) & 1)); }
  // the two iron chain posts inside the arch and the chains across them: three runs sagging 6..8, lowest at 28..34; the great padlock at the middle
  for (const px of [cx - aw / 2 + 6, cx + aw / 2 - 8]) { post(T, px, yb - 42, yb, 4, 2.2); for (let y = yb - 42; y < yb; y++) { T.px(px, y, at(Ir, 2.2)); T.px(px + 3, y, at(Ir, 3.6)); T.px(px + 1, y, at(Ir, 2.8)); T.px(px + 2, y, at(Ir, 3.2)); } ball(T, px + 2, yb - 44, 3, Ir, 3.6); }
  chain(T, cx - aw / 2 + 8, yb - 40, cx + aw / 2 - 6, yb - 40, 7, {}); chain(T, cx - aw / 2 + 8, yb - 30, cx + aw / 2 - 6, yb - 30, 6, {}); chain(T, cx - aw / 2 + 8, yb - 20, cx + aw / 2 - 6, yb - 20, 5, {});
  slab(T, cx - 9, yb - 44, cx + 9, yb - 26, 3.2, Ir); for (let i = 0; i < 3; i++) T.rect(cx - 6 + i * 5, yb - 39, 2, 2, at(Ir, 4.8)); padlock(T, cx, yb - 24, { t: 3.2 }); slab(T, cx - 5, yb - 22, cx + 5, yb - 14, 3.4, Bz);
  // posterns in the two piers (opening 72 x 42), a stoop step outside the jambs, plinth left open
  const pc = [x0 + 38, x1 - 38]; for (const c of pc) doorway(T, c, yb, { head: 'flat', stoop: { h: 4, d: 10 } }); plinth(T, x0, x1, yb, 7, [[pc[0] - 28 - 10, pc[0] + 28 + 10], [pc[1] - 28 - 10, pc[1] + 28 + 10], [cx - aw / 2 - 8, cx + aw / 2 + 8]]);
  // lamps over the posterns on arms; the lintel festoon at 96..112: lowest link 98, two iron eyes
  signArm(T, x0 - 1, yb - 126, -1, 16, {}); lamp(T, x0 - 17, yb - 126, {}); signArm(T, x1 + 1, yb - 126, 1, 16, {}); lamp(T, x1 + 17, yb - 126, {});
  for (const hx of [x0 + 12, x1 - 12]) iron(T, hx - 2, yb - 132, hx + 2, yb - 124, 3.4); chain(T, x0 + 12, yb - 126, x1 - 12, yb - 126, 24, {});
  plaque(T, cx - 14, yb - 164 + 14, 28, 18, { mark: true }); }); }

// 20: the signpost corner: a tall post with three painted board arms (bottoms 95..107), a lamp post (flame at 100), a rope-off of two posts with a sagging chain (24..32), a milestone
export function signpostCorner() { return mk(260, 156, (T, W, H) => { const yb = H - 1;
  // the sign post at the centre: 8 wide, 126 tall, a cap, three boards
  const sx = 120; post(T, sx - 4, yb - 130, yb, 8, 2.6); slab(T, sx - 6, yb - 6, sx + 6, yb, 3.6, LS); slab(T, sx - 6, yb - 134, sx + 6, yb - 130, 3.6, Wd); ball(T, sx, yb - 136, 3, Ir, 3.4);
  const board = (y, dir, len, label) => { const x0 = dir > 0 ? sx + 4 : sx - 4 - len, x1 = x0 + len; for (let yy = y; yy < y + 12; yy++) for (let x = x0; x < x1; x++) { const tip = dir > 0 ? x1 - 1 - x : x - x0; if (tip < 5 && Math.abs(yy - y - 5.5) > 6 - tip * 1.1) continue; T.px(x, yy, at(Wd, 2.5 + (yy === y ? 1 : yy === y + 11 ? -1.2 : 0) + (x === x1 - 1 ? 0.4 : 0))); }
    for (let x = x0 + (dir > 0 ? 3 : 8); x < x1 - (dir > 0 ? 8 : 3); x += 4) T.rect(x, y + 4, 3, 3, at(Wx, label)); iron(T, dir > 0 ? sx + 3 : sx - 8, y + 1, dir > 0 ? sx + 8 : sx - 3, y + 3, 3); iron(T, dir > 0 ? sx + 3 : sx - 8, y + 9, dir > 0 ? sx + 8 : sx - 3, y + 11, 3); };
  board(yb - 126, 1, 54, 0.6); board(yb - 113, -1, 44, 0.2); board(yb - 102, 1, 42, 0.5);
  // the lamp post on the left and the rope-off on the right
  lampPost(T, 22, yb, 120);
  for (const px of [176, 236]) { post(T, px - 2, yb - 42, yb, 5, 2.4); ball(T, px, yb - 45, 3, Ir, 3.4); T.rect(px - 3, yb - 6, 8, 6, at(Wd, 2)); } for (const px of [176, 236]) T.rect(px, yb - 38, 2, 2, at(Ir, 4)); chain(T, 177, yb - 36, 237, yb - 36, 9, {});
  // a milestone with a chiselled top and brass-pinned plate between
  slab(T, 192, yb - 16, 220, yb, 3.5, LS); slab(T, 190, yb - 20, 222, yb - 16, 4.4, LS, { v: 1 }); plaque(T, 198, yb - 14, 16, 9, {}); }); }

// 21: the well-house of the square: a drum-kerb 52 wide and 30 high, two roof posts to 108, a slate roof band, a windlass with a crank, rope and a bucket, brass fittings
export function wellHouse() { return mk(150, 150, (T, W, H) => { const yb = H - 1, cx = 75;
  ashlar(T, cx - 28, yb - 30, cx + 28, yb, { ref: yb, t: 3.6, seed: 45, ch: 10, bw: 18 }); slab(T, cx - 31, yb - 34, cx + 31, yb - 30, 4.6, LS, { v: 1 });
  // the dark of the shaft above the kerb and the water far down are hidden; the rope and bucket hang in front of a dim back
  for (const px of [cx - 34, cx + 28]) post(T, px, yb - 108, yb - 30, 8, 2.5);
  beam(T, cx - 36, yb - 112, cx + 36, yb - 106, 2.4, Wd); for (const px of [cx - 34, cx + 28]) { for (let k = 0; k < 10; k++) { T.px(px + (px < cx ? 8 + k : -1 - k), yb - 106 + k, at(Wd, 2.2)); T.px(px + (px < cx ? 8 + k : -1 - k), yb - 105 + k, at(Wd, 1.6)); } }
  slateBand(T, cx - 50, cx + 50, yb - 112, 26, { hip: 0.7 }); cornice(T, cx - 50, cx + 50, yb - 112, 4, 3.6);
  // the windlass: a drum between the posts at 80 with the rope wound, a crank on the right and a ratchet pawl
  for (let y = yb - 88; y < yb - 74; y++) for (let x = cx - 26; x < cx + 26; x++) { const q = (y - (yb - 88)) / 14; T.px(x, y, at(Wd, 2.4 + (q < 0.2 ? 0.8 : q > 0.8 ? -0.9 : 0) + (((x - cx) % 5) === 0 ? -0.5 : 0))); }
  for (const px of [cx - 28, cx + 26]) iron(T, px - 1, yb - 90, px + 3, yb - 72, 3.2); ball(T, cx + 34, yb - 81, 2, Bz, 4); T.rect(cx + 30, yb - 82, 10, 2, at(Bz, 3.4)); T.rect(cx + 38, yb - 82, 2, 12, at(Bz, 3.4)); T.rect(cx + 36, yb - 70, 6, 3, at(Wd, 3));
  for (let y = yb - 74; y < yb - 50; y++) { T.px(cx - 4, y, at(Wx, 0.5 + ((y >> 1) & 1 ? 0.4 : -0.3))); T.px(cx - 3, y, at(Wx, 0.1)); }
  for (let j = 0; j < 14; j++) for (let i = -7; i < 7; i++) { const e = i === -7 || i === 6; T.px(cx - 3 + i, yb - 52 + j, e ? at(Wd, 2) : at(Wd, 2.6 + (j === 0 ? 0.8 : j > 10 ? -0.8 : 0) + (i > 3 ? 0.5 : 0))); } for (const y of [yb - 50, yb - 42]) iron(T, cx - 10, y, cx + 4, y + 2, 3);
  T.rect(cx - 4, yb - 54, 2, 3, at(Ir, 3)); }); }

// 22: the fountain and trough: a limestone back block with a brass spout, a water trough 22 high and 76 long, and a bowl on a pedestal (bowl 28 tall) with its own water
export function fountainTrough() { return mk(250, 150, (T, W, H) => { const yb = H - 1, bx0 = 100, bx1 = 232;
  // back block: ashlar, a brass-pinned plaque, a cornice, a spout
  ashlar(T, bx0, yb - 110, bx1, yb, { ref: yb, t: 3.5, seed: 47 }); quoins(T, [[bx0, 1], [bx1, -1]], yb - 110, yb, yb, { w: 10 }); cornice(T, bx0 - 3, bx1 + 3, yb - 116, 6, 4.2); slab(T, bx0 - 5, yb - 122, bx1 + 5, yb - 116, 4.6, LS, { v: 1 });
  plaque(T, (bx0 + bx1) / 2 - 18, yb - 100, 36, 18, { mark: true });
  const sx = (bx0 + bx1) / 2; slab(T, sx - 6, yb - 66, sx + 6, yb - 58, 3.6, Bz); T.rect(sx - 2, yb - 58, 4, 4, at(Bz, 3)); for (let y = yb - 54; y < yb - 22; y++) { T.px(sx - 1, y, at(Wt, 2.4)); T.px(sx, y, at(Wt, 3)); T.px(sx + 1, y, at(Wt, 1.8)); }
  // the trough: stone, 22 high, 76 long, the water line 3 below the rim
  const tx0 = sx - 38, tx1 = sx + 38; slab(T, tx0, yb - 22, tx1, yb, 3.5, LS); for (let y = yb - 20; y < yb - 18; y++) for (let x = tx0 + 3; x < tx1 - 3; x++) T.px(x, y, at(Wt, 3 - (x > sx + 16 ? 0 : 0.5))); for (let y = yb - 18; y < yb - 4; y++) for (let x = tx0 + 3; x < tx1 - 3; x++) T.px(x, y, lsc(3.2 + (x % 19 === 0 ? -1 : 0), 1));
  for (let x = tx0 + 3; x < tx1 - 3; x++) T.px(x, yb - 22, lsc(5.2, 0)); // lit rim
  // the pedestal bowl on the left: bowl 28 tall = 20 on a 20 px shaft and 8 base
  const fx = 50; slab(T, fx - 18, yb - 8, fx + 18, yb, 3.4, LS); ashlar(T, fx - 6, yb - 38, fx + 6, yb - 8, { ref: yb, t: 3.6, seed: 5, ch: 10, bw: 12 }); slab(T, fx - 9, yb - 42, fx + 9, yb - 38, 4.4, LS);
  for (let j = 0; j < 14; j++) { const hw = 22 - Math.round(j * 0.9) , y = yb - 56 + j; for (let x = fx - hw; x < fx + hw; x++) T.px(x, y, lsc(3.6 + ((x - fx) / hw) * 0.9 - (j > 10 ? 0.8 : 0) + (j === 0 ? 1.4 : 0), (x - fx) < 0 ? 0 : 1)); }
  for (let x = fx - 19; x < fx + 19; x++) T.px(x, yb - 57, at(Wt, 3)); T.rect(fx - 3, yb - 66, 6, 10, at(Wt, 2.2)); T.rect(fx - 1, yb - 66, 2, 10, at(Wt, 3.2)); ball(T, fx, yb - 68, 3, Bz, 4); }); }

// 23: the weigh-house: a small limestone house (door, barred window, parapet) and the crane scale beside it: a timber post 106 high, a jib with a brass beam, a chain to a plank platform with sacks; a hand cart beside
export function weighHouse() { return mk(400, 200, (T, W, H) => { const yb = H - 1, x0 = 20, x1 = 170, cxd = 62;
  wall(T, x0, x1, yb - 100, yb, { ref: yb, seed: 49 }); belt(T, x0, x1, yb - 104, 4); parapet(T, x0, x1, yb - 104, 16, { ref: yb, fin: [x0 + 6, x1 - 6] });
  doorway(T, cxd, yb, { head: 'seg', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12], [x1 - 74, x1 - 14]]);
  bulkhead(T, x1 - 74, x1 - 14, yb, 32, { pw: 16 }); shopWin(T, x1 - 74, yb - 32, 60, 38, { bars: true, goods: 'ironware', goods2: 'ironware', seed: 8 });
  plaque(T, cxd - 14, yb - 94, 28, 12, { mark: true });
  // the crane scale: post 8 wide to 106, jib out left over the platform, an iron brace, a brass beam balance at the top, chains to the platform
  const px = 232; post(T, px, yb - 106, yb, 9, 2.5); slab(T, px - 6, yb - 8, px + 15, yb, 3.5, LS); beam(T, px - 56, yb - 110, px + 14, yb - 104, 2.7, Wd);
  for (let k = 0; k < 34; k++) { T.px(px - 1 - k, yb - 104 + Math.floor(k * 0.7), at(Wd, 2.3)); T.px(px - 1 - k, yb - 103 + Math.floor(k * 0.7), at(Wd, 1.6)); }
  // the beam balance hung from the jib end: a brass beam 40 wide with a pan chain either side (lowest edge 98 over the ground; the platform below is on the ground)
  const bx = px - 52; T.rect(bx, yb - 104, 1, 8, at(Ir, 3)); T.rect(bx - 20, yb - 96, 40, 3, at(Bz, 4.2)); T.rect(bx - 20, yb - 96, 40, 1, at(Bz, 5.3)); ball(T, bx, yb - 95, 3, Bz, 4);
  chain(T, bx - 19, yb - 93, bx - 19, yb - 34, 0, {}); chain(T, bx + 19, yb - 93, bx + 19, yb - 34, 0, {});
  // the weighing platform hung level: plank deck 44 wide, a sack heap on it
  slab(T, bx - 26, yb - 34, bx + 26, yb - 28, 3.2, Wd); for (let x = bx - 24; x < bx + 24; x += 8) T.rect(x, yb - 33, 1, 5, at(Wd, 1.6)); sack(T, bx - 12, yb - 34, 18, 22); sack(T, bx + 8, yb - 34, 18, 22); sack(T, bx - 2, yb - 56, 16, 18);
  // the hand cart waits on the right
  handCart(T, px + 36, yb, { len: 96 }); }); }

// 24: the stable and cart-yard gate: a gate pier-and-arch (opening 72 x 42 in a limestone surround) beside a lean-to under a slate shed roof, a hooped merchant wagon in the yard
export function cartYard() { return mk(420, 190, (T, W, H) => { const yb = H - 1, x0 = 16, x1 = 120, cxd = 68;
  ashlar(T, x0, yb - 112, x1, yb, { ref: yb, t: 3.4, seed: 51, ch: 12, bw: 28 }); quoins(T, [[x0, 1], [x1, -1]], yb - 112, yb, yb, {}); parapet(T, x0 - 2, x1 + 2, yb - 112, 12, { ref: yb, fin: [x0 + 6, x1 - 6] });
  doorway(T, cxd, yb, { head: 'seg', rise: 12, vous: 5, stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  signArm(T, x1 + 1, yb - 114, 1, 16, {}); lamp(T, x1 + 17, yb - 114, {});
  // the lean-to: posts to 100, a flat slate shed band, a back wall; the wagon stands under it
  const lx0 = 150, lx1 = 404; for (let y = yb - 96; y < yb; y++) for (let x = lx0; x < lx1; x++) T.px(x, y, at(Dp, 1 + (y - (yb - 96)) / 96 * 0.4));
  for (let x = lx0 + 4; x < lx1 - 4; x += 26) post(T, x, yb - 96, yb, 6, 2.2); post(T, lx0, yb - 100, yb, 8, 2.5); post(T, lx1 - 8, yb - 100, yb, 8, 2.5);
  beam(T, lx0 - 6, yb - 104, lx1 + 4, yb - 98, 2.5, Wd); slateBand(T, lx0 - 10, lx1 + 8, yb - 104, 22, { hip: 0.5 });
  wagon(T, lx0 + 40, yb, { len: 130 }); barrel(T, lx0 + 14, yb, 20, 32); barrel(T, lx1 - 28, yb, 20, 32); crate(T, lx1 - 60, yb, 24, 24); }); }

export const D = [
  { k: 'cm_chain_gate', title: 'The chain gate: an arch closed by swung chains and a great padlock, two posterns, a lintel chain', paint: chainGate },
  { k: 'cm_signpost_corner', title: 'The signpost corner: a board-armed post, a lamp post, a rope-off chain and a milestone', paint: signpostCorner },
  { k: 'cm_well_house', title: 'The well-house of the square: a kerb, roof posts, a windlass and bucket', paint: wellHouse },
  { k: 'cm_fountain_trough', title: 'The fountain block: a spout over a trough and a bowl on a pedestal', paint: fountainTrough },
  { k: 'cm_weigh_house', title: 'The weigh-house with its crane scale and a hand cart', paint: weighHouse },
  { k: 'cm_cart_yard', title: 'The stable and cart-yard gate with a hooped merchant wagon under a lean-to', paint: cartYard },
];
