// Keep scenery, part D: hung from the vault (lamps, drying racks, a cage) and a few low front-layer pieces.
import { Img, Shape, render, stamp, chainV, chainS, cord, idx, E, Z, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, DP, BR, HL, GB, BN, GS, LF, FS, done, bx, cy, cH, ba, fl, rod, ln, ringF, cloth, bellS, bellMark, peg, tassel, nail, hoop, block, rivets, beamH, postV, woven, turned } from './_scenery_kit.mjs';

// a hanging oil lamp: an iron bowl with three lipped wicks on three chains to a ring; the flames are the game's
function oilLamp() {
  const img = new Img(34, 46), sh = new Shape(34, 46);
  sh.turn(17, [[24, 3], [26, 8], [31, 11], [36, 9], [40, 4], [41, 2]], 1); for (const x of [9, 17, 25]) sh.rect(x - 1, 21, 3, 4, 2);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 4, { hi: 1 }) });
  ringF(img, 17, 3, 3, I, 4, 1); chainS(img, 17, 5, 6, 26, I, 0); chainS(img, 17, 5, 28, 26, I, 0); chainV(img, 17, 6, 24);
  hoop(img, 30, 7, 28, BR, 4, 1); hoop(img, 34, 8, 27, I, 5, 1); img.px(17, 43, I[4]); img.px(17, 44, I[3]); img.hline(9, 25, 24, I[5]);
  return { img: done(img), flames: [[9, 21], [17, 21], [25, 21]] };
}
// a hanging lamp cast like the castle's bell: a small bronze bell, mouth down, the wick on a spout in the crown
function bellLamp() {
  const img = new Img(30, 46), sh = new Shape(30, 46);
  sh.turn(15, [[22, 3], [25, 6], [30, 8], [36, 11], [40, 13]], 1); sh.rect(14, 38, 2, 5, 2);
  render(img, sh, { 1: cy(BR, 4), 2: bx(BR, 3) });
  chainV(img, 15, 0, 22); hoop(img, 38, 3, 28, BR, 3, 2); for (let x = 5; x < 26; x++) img.px(x, 41, BR[x > 15 ? 6 : 5]);
  stamp(img, ['.G.', 'GGG', '.G.'], { G: BR[2] }, 14, 44); img.vline(19, 24, 35, BR[6]); ringF(img, 15, 22, 2, BR, 5, 1);
  return { img: done(img), flames: [[15, 22]] };
}
// a drying frame of herbs and a string of onions hung from the beams on four cords
function herbRack() {
  const img = new Img(52, 52), sh = new Shape(52, 52);
  sh.rect(4, 12, 44, 3, 1); sh.rect(4, 26, 44, 3, 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (const x of [8, 43]) for (let y = 0; y < 12; y++) img.px(x, y, Rg[y % 2 ? 2 : 3]);
  for (const x of [11, 19, 28, 38]) { img.px(x, 14, Rg[2]); for (let j = 0; j < 12; j++) { const w = 3 - (j > 6 ? 1 : 0) + (j % 5 === 2 ? 1 : 0); for (let i = -w; i <= w; i++) img.px(x + i, 15 + j, idx(i > 0 ? GS : LF, i > 1 ? 4 : i < -1 ? 1 : 2) === 0 ? GS[3] : idx(GS, 2 + (i > 0 ? 1 : 0) - (j > 8 ? 1 : 0))); } }
  for (const x of [14, 22, 33]) { cord(img, x, 29, x, 33, Rg, 2); for (let k = 0; k < 4; k++) { const cx = x + (k % 2 ? 2 : -2), cyy = 36 + k * 5; for (let a = 0; a < 6.3; a += 0.4) { } const o = new Shape(52, 52); o.ell(cx, cyy, 3.4, 3.4, 1); render(img, o, { 1: ba(k % 2 ? Z.rust : GB, 3) }); } }
  return done(img);
}
// a beam of smoked meat: two hams, a bacon flitch and a string of sausages on iron hooks from a bar
function smokedMeats() {
  const img = new Img(54, 54), sh = new Shape(54, 54);
  sh.rect(0, 0, 54, 3, 1); sh.poly([[4, 10], [16, 9], [20, 22], [18, 36], [10, 40], [5, 30]], 2); sh.poly([[28, 10], [38, 9], [42, 20], [40, 34], [33, 38], [28, 28]], 2);
  sh.poly([[46, 10], [52, 10], [53, 40], [49, 44], [46, 38]], 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: ba(CP, 2), 3: cH(HL, 4) });
  for (const x of [10, 33, 49]) { chainV(img, x, 3, 10, I); }
  for (const x of [11, 34]) { img.hline(x - 3, x + 3, 33, W[1]); img.px(x + 2, 17, CP[4]); img.px(x + 3, 18, CP[4]); } for (let y = 12; y < 42; y += 4) img.hline(47, 52, y, HL[2]);
  for (let k = 0; k < 4; k++) { const x = 22 + k * 0; } for (let y = 4; y < 30; y++) img.px(22, y, Rg[y % 2 ? 2 : 3]); for (let k = 0; k < 4; k++) { const o = new Shape(54, 54); o.rect(20, 30 + k * 6, 6, 5, 1); render(img, o, { 1: cH(Z.rust, 2) }); img.px(22, 29 + k * 6, Rg[1]); }
  return done(img);
}
// a wrought-iron birdcage on a hook-chain: domed, ringed, the door standing open and the perch empty
function birdCage() {
  const img = new Img(30, 54), sh = new Shape(30, 54);
  sh.turn(15, [[8, 1], [10, 4], [14, 8.5]], 1); sh.rect(5, 14, 20, 2, 1); sh.rect(5, 38, 20, 3, 1); sh.rect(12, 41, 6, 2, 1);
  for (let k = 0; k < 7; k++) { const x = 6 + k * 3; sh.rect(x, 16, 1, 22, 2); } sh.rect(5, 16, 1, 22, 2); sh.rect(24, 16, 1, 22, 2);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 4, { hi: 1 }) });
  ringF(img, 15, 5, 2.6, I, 4, 1); chainV(img, 15, 0, 4); for (let x = 7; x < 24; x++) img.px(x, 26, Wd[3]); img.hline(9, 21, 27, Wd[1]);
  for (let y = 17; y < 38; y++) { img.px(9, y, DP[0]); } for (let y = 17; y < 38; y++) for (let x = 6; x < 24; x++) if (!img.a(x, y)) img.px(x, y, DP[(x + y) % 7 === 0 ? 2 : 1]);
  img.px(21, 22, GS[3]); return done(img);
}
// a cord of small pennons strung from the vault: red, black and green liveries of the three heralds, a bell between
function pennonCord() {
  const img = new Img(68, 30);
  cord(img, 1, 3, 66, 3, Rg, 2, 4);
  for (const [x, R, b] of [[8, CP, 3], [24, Z.ragB, 1], [40, GS, 3], [56, CP, 3]]) { const y0 = 5 + Math.round(Math.sin((x - 1) / 65 * Math.PI) * 4); const c = new Img(68, 30); cloth(c, x, y0, 10, 18, R, b, { tails: 'point', trim: G, per: 5 }); img.blit(c, 0, 0); }
  bellS(img, 32, 9, BR, 4); return done(img);
}
// a pair of aurochs horns hung from a chain by an iron band, tips up, banded in silver
function hungHorns() {
  const img = new Img(44, 44), sh = new Shape(44, 44);
  sh.curve([[22, 12], [8, 18], [4, 34], [10, 42]], 1, 5); sh.curve([[22, 12], [36, 18], [40, 34], [34, 42]], 1, 5); sh.rect(17, 8, 10, 6, 2);
  render(img, sh, { 1: cy(BN, 2), 2: bx(I, 3, { hi: 1 }) });
  chainV(img, 22, 0, 8); hoop(img, 10, 17, 27, I, 4, 1); for (const [x, y] of [[8, 22], [37, 22], [6, 30], [39, 30]]) { img.px(x, y, S[3]); img.px(x + 1, y, S[2]); }
  return done(img);
}
// a dog's bowl of beaten tin and a gnawed bone beside it, a few chewed splinters
function dogBowl() {
  const img = new Img(30, 12), sh = new Shape(30, 12);
  sh.turn(10, [[5, 8], [8, 9], [10, 6], [11, 5]], 1);
  render(img, sh, { 1: cy(S, 2) });
  img.hline(3, 17, 5, S[4]); for (let x = 4; x < 17; x++) img.px(x, 6, DP[2]); for (const [x, y] of [[8, 6], [11, 6]]) img.px(x, y, W[0]); hoop(img, 8, 3, 18, S, 2, 1);
  const b = new Shape(30, 12); b.line(20, 9, 28, 7, 1, 2); b.ell(19, 9, 2, 2, 1); b.ell(29, 7, 1.6, 1.6, 1); render(img, b, { 1: cy(BN, 2) }); img.px(22, 10, Ea[2]); return done(img);
}
// split firewood stacked in a low rack, end-grain rings showing, one log laid across
function firewood() {
  const img = new Img(40, 26);
  const o = new Shape(40, 26);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5 - (r === 2 ? 1 : 0); c++) { const cx = 5 + c * 7 + (r === 2 ? 3 : 0) + (r % 2) * 1, cyy = 20 - r * 6; o.ell(cx, cyy, 3.4, 3.2, 1 + (c + r) % 2); }
  render(img, o, { 1: ba(Wd, 3), 2: ba(Wd, 4) });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const cx = 5 + c * 7 + (r === 2 ? 3 : 0) + (r % 2), cyy = 20 - r * 6; if (r === 2 && c > 3) continue; img.px(cx, cyy, Wd[1]); img.px(cx + 1, cyy, Wd[5]); }
  block(img, 0, 23, 40, 3, Wd, 2); for (const x of [1, 37]) { block(img, x, 10, 2, 14, Wd, 3); }
  return done(img);
}
// a wicker log basket with two handles, birch logs standing in it
function logBasket() {
  const img = new Img(34, 32);
  const o = new Shape(34, 32); for (const [x, h] of [[9, 12], [14, 15], [19, 11], [24, 13]]) { o.rect(x, 18 - h + 6, 4, h, 1); }
  render(img, o, { 1: cy(Wd, 3) }); for (const x of [10, 15, 20, 25]) { img.px(x, 12, Wd[1]); }
  const b = new Shape(34, 32); b.poly([[3, 14], [31, 14], [28, 30], [6, 30]], 1); render(img, b, { 1: bx(Wd, 3, { hi: 1 }) }); woven(img, 4, 15, 26, 14, Wd, 3, { cw: 4, rh: 2 });
  for (let y = 15; y < 30; y++) for (let x = 3; x < 32; x++) if (img.a(x, y) && b.get(x, y) !== 1) { }
  ringF(img, 5, 13, 5, Wd, 4, 1); ringF(img, 29, 13, 5, Wd, 4, 1); img.hline(3, 30, 14, Wd[5]);
  return done(img);
}
export const ITEMS = [
  { k: 'oil_lamp', title: 'Hanging iron oil lamp', at: 'ceil', paint: oilLamp },
  { k: 'bell_lamp', title: 'Bronze bell lamp', at: 'ceil', paint: bellLamp },
  { k: 'herb_rack', title: 'Drying frame of herbs and onions', at: 'ceil', paint: herbRack },
  { k: 'smoked_meats', title: 'Beam of smoked meats', at: 'ceil', paint: smokedMeats },
  { k: 'bird_cage', title: 'Empty iron birdcage', at: 'ceil', paint: birdCage },
  { k: 'pennon_cord', title: 'Cord of herald pennons', at: 'ceil', paint: pennonCord },
  { k: 'hung_horns', title: 'Aurochs horns on a chain', at: 'ceil', paint: hungHorns },
  { k: 'dog_bowl', title: 'Dog bowl and bone', at: 'floor', layer: 'front', paint: dogBowl },
  { k: 'firewood', title: 'Firewood stack', at: 'floor', layer: 'front', paint: firewood },
  { k: 'log_basket', title: 'Log basket', at: 'floor', layer: 'front', paint: logBasket },
];
