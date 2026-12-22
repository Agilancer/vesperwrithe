// Keep scenery, part C: wall lights (pitch torch, cresset), corbels, a turnspit wheel, trophies and small fittings.
import { Img, Shape, render, stamp, chainV, cord, idx, E, Z, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, DP, BR, HL, GB, BN, done, bx, cy, cH, ba, fl, rod, ln, ringF, cloth, bellS, bellMark, peg, tassel, nail, hoop, block, rivets, beamH, postV, ashlar } from './_scenery_kit.mjs';

// a wall torch: a head of tow wound with cord and soaked in black pitch, held in an iron cup on a bracket bolted to the wall
function wallTorch() {
  const img = new Img(26, 46), sh = new Shape(26, 46);
  sh.rect(2, 28, 4, 16, 1); sh.rect(2, 31, 13, 3, 1); sh.poly([[6, 40], [14, 34], [14, 36], [8, 43]], 1);
  sh.turn(14, [[10, 2], [12, 4], [16, 5.5], [24, 5], [30, 3.5]], 2); sh.turn(14, [[28, 5.5], [30, 6], [34, 4], [35, 3]], 3);
  render(img, sh, { 1: bx(I, 3, { hi: 1 }), 2: cy(Ea, 2), 3: cy(I, 3) });
  for (let y = 14; y < 28; y += 3) for (let x = 9; x < 20; x++) if (img.a(x, y) && sh.get(x, y) === 2) img.px(x, y, Rg[(x > 14 ? 2 : 1)]);
  for (let y = 14; y < 27; y++) if (sh.get(18, y) === 2) img.px(18, y, Ea[4]); img.hline(11, 17, 10, E.flame[0]);
  rivets(img, [[3, 30], [3, 40]]); hoop(img, 26, 8, 20, I, 4, 1);
  return { img: done(img), flames: [[14, 10]] };
}
// a cresset: an iron cage of split pine and pitch on a long bracket, rings of hoop-iron holding it
function cresset() {
  const img = new Img(30, 44), sh = new Shape(30, 44);
  sh.rect(2, 22, 4, 20, 1); sh.rect(2, 26, 14, 3, 1); sh.line(4, 40, 14, 29, 1, 2); sh.rect(8, 18, 16, 3, 2);
  for (const x of [9, 14, 19, 23]) sh.rect(x, 10, 1, 9, 3);
  sh.poly([[9, 18], [24, 18], [22, 22], [11, 22]], 2);
  render(img, sh, { 1: bx(I, 3, { hi: 1 }), 2: bx(I, 3), 3: cy(I, 3) });
  for (let y = 11; y < 18; y++) for (let x = 10; x < 24; x++) if (!img.a(x, y)) img.px(x, y, (x + y) % 5 < 2 ? Ea[1] : DP[1]);
  for (let x = 9; x < 24; x += 2) img.px(x, 11, Ea[3]); for (let y = 12; y < 18; y += 3) img.hline(10, 23, y, I[2]);
  hoop(img, 10, 9, 24, I, 4, 1); rivets(img, [[3, 24], [3, 36]]);
  return { img: done(img), flames: [[16, 10]] };
}
// a gargoyle corbel: a horned, snarling beast's head in stone carrying a shelf-stone on its crown
function gargoyleCorbel() {
  const img = new Img(36, 38), sh = new Shape(36, 38);
  sh.rect(0, 0, 36, 5, 1); sh.poly([[6, 5], [30, 5], [30, 14], [34, 22], [32, 30], [22, 31], [4, 31], [3, 22], [6, 14]], 2);
  sh.poly([[5, 7], [0, 1], [10, 6]], 3); sh.poly([[31, 7], [36, 1], [26, 6]], 3); sh.poly([[2, 14], [0, 10], [7, 12]], 3); sh.poly([[34, 14], [36, 10], [29, 12]], 3); sh.poly([[8, 26], [28, 26], [26, 34], [18, 37], [10, 34]], 4);
  render(img, sh, { 1: bx(St, 5, { hi: 1 }), 2: ba(St, 4), 3: bx(St, 3), 4: ba(St, 3) });
  for (const x of [9, 22]) { img.hline(x, x + 4, 13, DP[0]); img.px(x + 4, 14, DP[0]); img.hline(x + 1, x + 3, 15, E.glassG[2]); }
  img.hline(15, 20, 17, St[1]); img.px(16, 19, DP[0]); img.px(19, 19, DP[0]);
  for (let x = 8; x < 29; x++) img.px(x, 26, DP[0]); for (let x = 9; x < 28; x += 4) { img.vline(x, 27, 29, St[7]); img.px(x + 1, 28, St[7]); }
  for (let x = 11; x < 26; x += 4) img.px(x, 33, DP[1]);
  ashlar(img, 0, 0, 36, 5, { ch: 5, bw: 17, seed: 7, b: 4 });
  return done(img);
}
// a bell-pull: a long strip of red wool worked with gilt thread, a brass bell-shaped handle, a tassel
function bellPull() {
  const img = new Img(16, 62);
  for (let y = 4; y < 50; y++) for (let x = 3; x < 13; x++) { const f = ((x - 3) % 5 === 2) ? -1 : (x - 3) % 5 === 4 ? 1 : 0; let c = idx(CP, 3 + f); if (x === 3 || x === 12) c = G[x === 3 ? 1 : 3]; else if (y % 8 === 3 && x > 4 && x < 11) c = G[2]; else if (y % 8 === 4 && x > 5 && x < 10) c = G[1]; img.px(x, y, c); }
  block(img, 3, 0, 10, 4, G, 3); img.hline(3, 12, 0, G[5]); img.hline(3, 12, 3, G[1]); rivets(img, [[4, 1], [10, 1]], G); img.px(7, 4, G[4]); img.px(8, 4, G[2]); stamp(img, ['.gg.', 'gGGg', 'gGGg'], { g: BR[3], G: BR[5] }, 6, 50); for (let j = 0; j < 4; j++) img.px(7 + (j % 2), 53 + j, BR[4 - (j % 2)]);   // the gilt wall plate and the cord eye
  tassel(img, 8, 54, G, 6); img.px(7, 52, BR[6]);
  return done(img);
}
// a turnspit wheel hung high in the kitchen wall: a drum of spoked rims where a dog treads, its chain to the spit
function dogWheel() {
  const img = new Img(52, 52), sh = new Shape(52, 52);
  sh.ring(26, 26, 18, 22, 1); sh.ring(26, 26, 17, 18.5, 2); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; sh.line(26 + Math.cos(a) * 5, 26 + Math.sin(a) * 5, 26 + Math.cos(a) * 18, 26 + Math.sin(a) * 18, 3, 2); }
  sh.ell(26, 26, 5, 5, 4);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(I, 3), 3: bx(Wd, 2), 4: ba(I, 3) });
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + 0.2; const x = Math.round(26 + Math.cos(a) * 19.8), y = Math.round(26 + Math.sin(a) * 19.8); nail(img, x, y); }
  rivets(img, [[25, 25]]);
  for (let y = 48; y < 52; y++) img.px(2, y, I[3]); chainV(img, 46, 30, 52, I); return done(img);
}
// a round steel mirror in an iron frame with a ring to hang it by, the polish gone dark with age
function steelMirror() {
  const img = new Img(30, 38), sh = new Shape(30, 38);
  sh.ell(15, 22, 13, 14, 1); sh.ell(15, 22, 10.5, 11.5, 2);
  render(img, sh, { 1: ba(I, 3), 2: fl(S, 1) });
  for (let y = 12; y < 34; y++) for (let x = 5; x < 25; x++) if (img.a(x, y) && sh.get(x, y) === 2) { const t = (x - 15) * 0.7 - (y - 22) * 0.7; img.px(x, y, S[t > 5 ? 3 : t > 1 ? 2 : t > -5 ? 1 : 0]); }
  for (let k = 0; k < 6; k++) { img.px(19 + k, 14 + k, S[4]); } ringF(img, 15, 4, 3, I, 4, 1);
  stamp(img, ['.gg.', 'gGGg', '.gg.'], { g: G[2], G: G[3] }, 13, 34); return done(img);
}
// a rack of shed antlers used as a coat and hat rack: a hat, a horn and a hawking bag hung on the tines
function antlerRack() {
  const img = new Img(58, 40), sh = new Shape(58, 40);
  sh.rect(2, 30, 54, 5, 1);
  for (const [x, d] of [[10, -1], [29, 0], [48, 1]]) { sh.curve([[x, 31], [x + d * 4, 20], [x + d * 3, 10]], 2, 3); sh.line(x + d * 3, 12, x + d * 3 + 5, 4, 2, 2); sh.line(x + d * 3, 20, x + d * 3 - 5, 14, 2, 2); }
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: cy(BN, 2) });
  for (const x of [4, 52]) nail(img, x, 32);
  const hat = new Shape(58, 40); hat.rect(26, 3, 6, 5, 1); hat.poly([[22, 8], [36, 8], [36, 10], [22, 10]], 2); render(img, hat, { 1: cy(Ea, 3), 2: bx(Ea, 3, { hi: 1 }) });
  for (let y = 12; y < 28; y++) for (let x = 7; x < 15; x++) img.px(x, y, idx(Lt, 3 + (x > 11 ? 1 : 0) - (y > 25 ? 1 : 0) - (x < 8 ? 1 : 0)));
  img.hline(7, 14, 12, Lt[5]); img.hline(8, 13, 20, G[2]);
  return done(img);
}
// the skull of a great horned beast on a board, long curved horns, a split brow
function skullPlaque() {
  const img = new Img(52, 36), sh = new Shape(52, 36);
  sh.rect(8, 22, 36, 12, 1);
  sh.poly([[20, 16], [32, 16], [34, 24], [30, 33], [22, 33], [18, 24]], 2); sh.curve([[19, 16], [7, 12], [2, 2]], 3, 3); sh.curve([[33, 16], [45, 12], [50, 2]], 3, 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: ba(BN, 3), 3: cy(BN, 2) });
  for (let x = 21; x < 31; x += 3) img.hline(x, x + 1, 30, DP[0]); img.hline(22, 25, 22, DP[0]); img.hline(28, 31, 22, DP[0]); img.px(26, 26, DP[0]); img.px(25, 27, DP[0]); img.px(27, 27, DP[0]); img.vline(26, 16, 20, BN[1]);
  for (const x of [10, 41]) nail(img, x, 24); return done(img);
}
// a long-handled copper warming pan hung by its ring: pierced lid, turned wooden handle
function warmingPan() {
  const img = new Img(30, 52), sh = new Shape(30, 52);
  sh.ell(15, 38, 11, 11, 1); sh.rect(13, 2, 4, 28, 2);
  render(img, sh, { 1: ba(BR, 4), 2: cy(Wd, 3) });
  for (let a = 0; a < 6.3; a += 0.5) img.px(Math.round(15 + Math.cos(a) * 6), Math.round(38 + Math.sin(a) * 6), BR[1]); ringF(img, 15, 38, 9, BR, 5, 1);
  for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) img.px(15 + k * 3, 38 + j * 3, DP[1]); img.px(15, 35, BR[6]); img.hline(12, 18, 30, BR[3]); ringF(img, 15, 1, 1.8, I, 3, 1);
  return done(img);
}
// a swallow-tailed pennon of the house on a short staff bracketed to the wall, the bell in gold
function pennonStaff() {
  const img = new Img(64, 30), sh = new Shape(64, 30);
  sh.rect(0, 5, 16, 3, 1); sh.rect(0, 2, 3, 9, 2);
  render(img, sh, { 1: cy(Wd, 4), 2: bx(I, 3) });
  cloth(img, 6, 5, 36, 18, CP, 3, { tails: 'swallow', trim: G, per: 9 }); for (let x = 6; x < 20; x++) img.px(x, 4, Wd[3]);
  bellMark(img, 14, 8, G, 3);
  return done(img);
}
export const ITEMS = [
  { k: 'wall_torch', title: 'Pitch torch in an iron bracket', at: 'wall', paint: wallTorch },
  { k: 'cresset', title: 'Pine cresset on a bracket', at: 'wall', paint: cresset },
  { k: 'beast_corbel', title: 'Horned beast corbel', at: 'wall', paint: gargoyleCorbel },
  { k: 'bell_pull', title: 'Embroidered bell-pull', at: 'wall', paint: bellPull },
  { k: 'dog_wheel', title: 'Turnspit wheel', at: 'wall', paint: dogWheel },
  { k: 'steel_mirror', title: 'Steel mirror', at: 'wall', paint: steelMirror },
  { k: 'antler_rack', title: 'Antler hat rack', at: 'wall', paint: antlerRack },
  { k: 'skull_plaque', title: 'Horned skull on a board', at: 'wall', paint: skullPlaque },
  { k: 'warming_pan', title: 'Copper warming pan', at: 'wall', paint: warmingPan },
  { k: 'pennon_staff', title: 'House pennon on a wall staff', at: 'wall', paint: pennonStaff },
];
