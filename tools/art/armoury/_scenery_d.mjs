// Armoury scenery, low litter drawn over the hero (front) and the vault's hangings (ceiling).
import { Img, Shape, render, stamp, sphere, chainV, chainS, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs } from './_scenery_kit.mjs';

// a bucket of rivets, a few spilled by its foot
function rivetBucket() {
  const img = new Img(22, 16), sh = new Shape(22, 16); sh.turn(8, [[3, 6], [14, 5], [15, 5]], 1); sh.ring(8, 3, 3, 4, 2, -Math.PI, 0);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 4 === 1 ? -1 : 0) }), 2: box(I, 3) });
  for (let x = 3; x < 14; x++) { img.px(x, 4, x % 3 === 0 ? I[2] : I[x > 9 ? 5 : 4]); img.px(x, 3, I[x % 2 ? 4 : 3]); } for (const y of [7, 12]) for (let x = 2; x < 15; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 9 ? 3 : 2]);
  for (const [x, y] of [[16, 14], [18, 13], [19, 15], [20, 14]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); } return done(img);
}
// a coil of hemp rope, flat on the flags
function ropeCoil() {
  const img = new Img(26, 12); for (let r = 0; r < 3; r++) { const rx = 11 - r * 3, ry = 5 - r; for (let a = 0; a < 6.4; a += 0.07) { const x = Math.round(12 + Math.cos(a) * rx), y = Math.round(6 + Math.sin(a) * ry); img.px(x, y, Rg[(a < 1.6 || a > 5.9) ? 3 : a > 3.2 && a < 5 ? 1 : 2]); if (r < 2) img.px(x, y + 1, Rg[1]); } }
  for (let x = 20; x < 25; x++) img.px(x, 9 + (x > 22 ? 1 : 0), Rg[3]); img.px(25, 10, Rg[2]); img.px(12, 6, Rg[0] === 0 ? Rg[1] : Rg[1]); return done(img);
}
// a barrack bedroll: a rolled straw tick and grey blanket, tied with cord
function bedroll() {
  const img = new Img(38, 14), sh = new Shape(38, 14); sh.rect(2, 3, 34, 10, 1); sh.ell(3, 8, 3, 5, 2); sh.ell(35, 8, 3, 5, 2);
  render(img, sh, { 1: cylH(Z.rag, 3, { tone: (x, y) => ((x + (y >> 1)) % 8 === 3 ? -1 : 0) }), 2: ball(Hy, 3) });
  for (const x of [11, 26]) for (let y = 3; y < 13; y++) img.px(x, y, Rg[y < 5 ? 3 : 2]); for (let x = 6; x < 33; x++) img.px(x, 4, Z.rag[4]); for (const [x, y] of [[1, 6], [2, 9], [34, 7], [35, 10]]) img.px(x, y, Hy[4]); return done(img);
}
// a flagon and two pewter cups left on the floor
function flagonCups() {
  const img = new Img(26, 14), sh = new Shape(26, 14); sh.turn(7, [[2, 3], [4, 4], [12, 5], [13, 5]], 1); sh.rect(11, 8, 3, 2, 2); sh.turn(17, [[6, 3], [12, 2], [13, 3]], 2); sh.turn(22, [[8, 3], [12, 2], [13, 3]], 2);
  render(img, sh, { 1: cyl(HP.steel, 2), 2: cyl(HP.steel, 3) }); for (let y = 4; y < 8; y++) img.px(11, y, S[1]); img.px(12, 3, S[2]); for (const x of [16, 17, 18]) img.px(x, 6, CP[x > 17 ? 3 : 2]); img.px(21, 8, CP[2]); img.px(22, 8, CP[3]);
  for (const y of [5, 11]) for (let x = 3; x < 11; x++) if (sh.get(x, y) === 1) img.px(x, y, S[x > 7 ? 3 : 1]); return done(img);
}

// a lantern cage on its chain, a stub of candle inside; the flame is the game's
function lanternCage() {
  const img = new Img(20, 38), sh = new Shape(20, 38); sh.rect(5, 12, 10, 2, 1); sh.rect(6, 14, 1, 14, 1); sh.rect(13, 14, 1, 14, 1); sh.rect(5, 28, 10, 3, 1); sh.poly([[5, 12], [15, 12], [12, 8], [8, 8]], 1); sh.ring(10, 4, 1, 3, 1);
  render(img, sh, { 1: box(I, 3) }); chainV(img, 10, 0, 6);
  for (let y = 14; y < 28; y++) for (let x = 7; x < 13; x++) img.px(x, y, x > 9 ? E.hall[2] : E.hall[1]); for (let y = 22; y < 28; y++) { img.px(9, y, W[1]); img.px(10, y, W[2]); img.px(11, y, W[2]); } img.px(10, 21, I[1]);
  for (let x = 5; x < 15; x += 2) img.px(x, 31, I[2]); img.px(10, 32, I[3]); img.px(10, 33, I[2]); sphere(img, 10, 35.5, 1.5, I, 3); return { img: done(img), flames: [[10, 21]] };
}
// a pot-rack: an iron hoop on three chains, sallets hung round it by their chin-straps
function salletRack() {
  const img = new Img(46, 34), sh = new Shape(46, 34); sh.rect(3, 12, 40, 2, 1);
  for (const x of [8, 23, 38]) { sh.ell(x, 25, 5.5, 5, 2); sh.rect(x - 7, 27, 4, 3, 2); sh.rect(x - 2, 14, 2, 4, 1); }
  render(img, sh, { 1: box(I, 3), 2: ball(Hm, 3) }); chainS(img, 23, 0, 4, 12, I); chainS(img, 23, 0, 42, 12, I); chainV(img, 23, 0, 12);
  for (const x of [8, 23, 38]) { for (let t = 4; t < 14; t += 1) if (t !== 8 && t !== 9) img.px(x - 5 + t - 4, 24, DP[0]); for (let i = 0; i < 4; i++) img.px(x - 1 + (i % 2), 14 + i, Lt[i % 2 ? 3 : 2]); }
  return done(img);
}
// a round shield slung from the vault by two chains, the bell on its boss
function hungShield() {
  const img = new Img(28, 44), sh = new Shape(28, 44); sh.ell(14, 29, 12, 12, 1); sh.rect(3, 15, 22, 2, 2); sh.ell(14, 29, 3, 3, 3);
  render(img, sh, { 1: ball(CP, 3), 2: box(I, 3), 3: ball(BR, 4) }); chainV(img, 4, 0, 16); chainV(img, 23, 0, 16);
  for (let a = 0; a < 6.3; a += 0.04) { const x = Math.round(14 + Math.cos(a) * 11), y = Math.round(29 + Math.sin(a) * 11); if (sh.get(x, y) === 1) img.px(x, y, G[a > 4.2 || a < 1.2 ? 4 : 2]); } for (let y = 18; y < 41; y++) if (sh.get(14, y) === 1 && (y < 25 || y > 33)) img.px(14, y, G[3]);
  for (let x = 6; x < 23; x++) if (sh.get(x, 29) === 1 && (x < 11 || x > 17)) img.px(x, 29, G[x > 14 ? 3 : 2]); img.px(14, 27, BR[6]); return done(img);
}
// a swag of heavy chain between two ring-bolts, a hook in the dip
function chainSwag() {
  const img = new Img(54, 22); const f = (x) => 1 + Math.sin(x / 53 * Math.PI) * 11; for (let x = 2; x < 52; x += 2) { const y = Math.round(f(x)), k = (x >> 1) % 2; img.px(x, y, I[k ? 4 : 3]); img.px(x + 1, y + (f(x + 1) > f(x) + 0.5 ? 1 : 0), I[k ? 2 : 4]); img.px(x, y + 1, I[1]); if (k) img.px(x - 1, y + 1, I[2]); }
  for (const x of [1, 51]) { sphere(img, x + 1, 2, 2, I, 4); img.px(x + 1, 1, I[5]); } stamp(img, ['.ii', 'i.i', '..i', '.ii'], { i: I[4] }, 25, 13); img.px(27, 17, I[3]); img.px(26, 18, I[3]); return done(img);
}
// a vault pulley: a block and its rope, a hook swinging on the end
function vaultPulley() {
  const img = new Img(20, 52), sh = new Shape(20, 52); sh.rect(8, 0, 4, 3, 1); sh.rect(5, 3, 10, 14, 2); sh.ell(10, 10, 4, 4, 3); sh.ring(10, 46, 3.5, 5, 1, -0.2, 3.4); sh.rect(9, 41, 3, 4, 1);
  render(img, sh, { 1: box(I, 3), 2: box(Wd, 3), 3: ball(I, 2) }); for (let y = 16; y < 41; y++) { img.px(7, y, Rg[y % 3 ? 3 : 2]); img.px(8, y, Rg[1]); } for (let y = 10; y < 50; y++) if (y < 16) img.px(14 - 1, y - 6 + 6, Rg[2]);
  for (let y = 5; y < 15; y += 3) { img.px(5, y, I[4]); img.px(14, y, I[4]); } img.px(10, 10, I[5]); return done(img);
}
// a banner-pole on cords, a furled red cloth of the company hanging from it
function bannerPole() {
  const img = new Img(40, 46), sh = new Shape(40, 46); sh.rect(1, 8, 38, 2, 1); sh.poly([[5, 10], [35, 10], [35, 40], [20, 34], [5, 40]], 2); sh.ell(1, 9, 1.5, 1.5, 3); sh.ell(38, 9, 1.5, 1.5, 3);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(CP, 2, { tone: (x) => (x % 8 === 3 ? -1 : x % 8 === 6 ? 1 : 0) }), 3: ball(G, 3) });
  cord(img, 6, 8, 20, 0, Rg, 2); cord(img, 34, 8, 20, 0, Rg, 2); bellG(img, 20, 15, G, 2); for (let x = 5; x < 35; x++) img.px(x, 12, G[x > 20 ? 3 : 2]); for (let x = 5; x < 20; x++) img.px(x, 38 - (x - 5) * 4 / 15 + 0, G[2]); return done(img);
}
// a net of stones, ready to be dropped from the machicolation
function stoneNet() {
  const img = new Img(28, 42), sh = new Shape(28, 42); sh.ell(14, 29, 10, 11, 1); sh.poly([[14, 12], [6, 22], [22, 22]], 1);
  render(img, sh, { 1: ball(St, 3) }); chainV(img, 14, 0, 12);
  for (const [x, y] of [[9, 28], [15, 24], [19, 31], [12, 34], [8, 22], [17, 38]]) { sphere(img, x, y, 3.2, St, 3); }
  for (let y = 14; y < 40; y += 3) for (let x = 3; x < 26; x++) if ((x + y) % 4 === 0 && img.a(x, y)) img.px(x, y, Rg[x > 14 ? 3 : 1]);
  for (let k = 0; k < 8; k++) { const t = k / 7; img.px(Math.round(14 - 8 * (1 - t) - 0), 14 + Math.round(t * 8), Rg[2]); img.px(Math.round(14 + 8 * (1 - t)), 14 + Math.round(t * 8), Rg[3]); } return done(img);
}
// a pair of balance scales: pans of brass, a weight in one, a bag in the other
function scales() {
  const img = new Img(44, 36), sh = new Shape(44, 36); sh.rect(5, 6, 34, 2, 1); sh.rect(21, 3, 3, 4, 1); sh.rect(1, 27, 10, 2, 2); sh.rect(33, 25, 10, 2, 2); sh.ell(6, 29, 6, 2, 2); sh.ell(38, 27, 6, 2, 2);
  render(img, sh, { 1: box(BR, 4), 2: ball(BR, 3) }); chainV(img, 22, 0, 4);
  cord(img, 6, 8, 3, 27, I, 2); cord(img, 6, 8, 10, 27, I, 3); cord(img, 38, 8, 35, 25, I, 2); cord(img, 38, 8, 42, 25, I, 3);
  sphere(img, 6, 24, 3, I, 3); img.px(5, 22, I[5]); for (let j = 0; j < 4; j++) for (let i = -3; i < 4; i++) if (Math.abs(i) <= 3 - (j > 2 ? 1 : 0)) img.px(38 + i, 22 + j, Lt[j === 0 ? 4 : i > 0 ? 3 : 2]); img.px(38, 21, Rg[2]); img.px(37, 21, Rg[3]); return done(img);
}
export const ITEMS = [
  { k: 'rivet_bucket', title: 'Bucket of rivets', at: 'floor', layer: 'front', paint: rivetBucket },
  { k: 'rope_coil', title: 'Coil of rope', at: 'floor', layer: 'front', paint: ropeCoil },
  { k: 'bedroll', title: 'Barrack bedroll', at: 'floor', layer: 'front', paint: bedroll },
  { k: 'flagon_cups', title: 'Flagon and cups', at: 'floor', layer: 'front', paint: flagonCups },
  { k: 'lantern_cage', title: 'Hanging lantern cage', at: 'ceil', paint: lanternCage },
  { k: 'sallet_rack', title: 'Pot-rack of sallets', at: 'ceil', paint: salletRack },
  { k: 'hung_shield', title: 'Ceiling-hung shield', at: 'ceil', paint: hungShield },
  { k: 'chain_swag', title: 'Chain swag', at: 'ceil', paint: chainSwag },
  { k: 'vault_pulley', title: 'Vault pulley', at: 'ceil', paint: vaultPulley },
  { k: 'banner_pole', title: 'Hung banner pole', at: 'ceil', paint: bannerPole },
  { k: 'stone_net', title: 'Net of stones', at: 'ceil', paint: stoneNet },
  { k: 'balance_scales', title: 'Balance scales', at: 'ceil', paint: scales },
];
