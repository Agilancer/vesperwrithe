// Drowned Wharf ledges, part C: four slung on chains from the vault (ENV.iron; the chains come down to the eye plates at x 2 and W - 6).
//  whp_chain_pallet | whp_chain_gangplank | whp_chain_sluice_leaf | whp_chain_basket_rack
import { wetTop, mk, slab, fillR, rc, gl, idx, hash, P, h3, bolt, plate, grain, endOn, ropeV, ropeH, eyes, cylT,
  TAR, WD, GM, BL, RG, IR, RU, ST, GR, SL, BN, WA, CL, OL } from './_plats_kit.mjs';

export const ITEMS = [];

// 11. a cargo pallet slung from the hoist: deck boards end-on, the bearer under them side-on, the bottom boards; a rope sling comes down
// from each chain's thimble over the pallet's end and runs along under its bottom boards
ITEMS.push(mk('whp_chain_pallet', 'Cargo pallet in a rope sling on the hoist chains', 17, OL, (img, n, W, T) => {
  fillR(img, 0, W, 0, [4.2], WD);
  for (let x = 0; x < W; x++) { const u = x % 8, k = Math.floor(x / 8), bt = 2.4 + (h3(k, 1, 81) < 0.4 ? -0.4 : 0.1);
    for (let y = 1; y < 4; y++) P(img, x, y, u === 0 ? TAR : WD, u === 0 ? 0.6 : y === 1 ? bt + 0.6 : y === 3 ? bt - 1 : bt + (u === 7 ? 0.5 : 0));
    for (let y = 11; y < 14; y++) P(img, x, y, u === 4 ? TAR : WD, u === 4 ? 0.6 : y === 11 ? 2.6 : y === 13 ? 0.8 : 1.9); }
  fillR(img, 0, W, 4, [3, 2.2, 2.2, 2, 2, 1.8, 0.8], WD);
  ropeH(img, 2, W - 2, 14, RG, 2.2);
  T((x0, role, t) => { grain(img, x0, x0 + 16, 5, 9, WD, 2.1, t + 81, 2); bolt(img, x0 + 7, 7, IR, 2.4);
    if (role === 'w' || role === 's') { ropeV(img, x0 + 3, 5, 14, RG, 2.4); P(img, x0 + 2, 15, RG, 1.6); }
    if (role === 'e' || role === 's') { ropeV(img, x0 + 11, 5, 14, RG, 2.4); P(img, x0 + 13, 15, RG, 1.6); } });
  wetTop(img, W); eyes(img, W, 1);
}, { chain: true }));

// 12. a gangplank slung on two chains: a long thick plank, battens across its underside to hold it flat, iron straps round its ends
ITEMS.push(mk('whp_chain_gangplank', 'Gangplank slung on chains, a cleat along its underside', 10, OL, (img, n, W, T) => {
  slab(img, n, [4.2, 3.2, 2.6, 2.4, 2.2, 0.8], WD);
  wetTop(img, W);                                                         // the same wet moonlit walking line as the other ledges
  T((x0, role, t) => { grain(img, x0, x0 + 16, 3, 6, WD, 2.4, t + 91, 2);
    const c0 = role === 'w' || role === 's' ? 3 : 0, c1 = role === 'e' || role === 's' ? 13 : 16; rc(img, x0 + c0, 6, c1 - c0, 3, (i, j) => idx(TAR, j === 0 ? 1 : j === 2 ? 0.6 : 2)); bolt(img, x0 + 4 + (t % 3) * 2, 6, IR, 2.2);
    if (role === 'w' || role === 's') rc(img, x0, 0, 2, 7, (i, j) => idx(IR, j === 0 ? 4.4 : j === 6 ? 1 : i ? 3.2 : 2));
    if (role === 'e' || role === 's') rc(img, x0 + 14, 0, 2, 7, (i, j) => idx(IR, j === 0 ? 4.4 : j === 6 ? 1.2 : i ? 3.6 : 2.4)); });
  eyes(img, W, 1);
}, { chain: true }));

// 13. the top of a sluice-gate leaf drawn up on its chains: an iron cap strap with the lifting eyes, upright oak planks, two iron bands
// bolted through, the oak going dark and slimed toward the iron shoe on its foot, short weed on the shoe
ITEMS.push(mk('whp_chain_sluice_leaf', 'Lifted sluice-gate leaf: iron-capped, iron-banded oak', 30, OL, (img, n, W, T) => {
  slab(img, n, [4.4, 3.4, 2.6, 1.2], IR);
  for (let x = 0; x < W; x++) for (let y = 4; y < 27; y++) { const u = x % 8, k = Math.floor(x / 8), wet = y > 17 ? (y - 17) * 0.09 : 0, bt = 2.2 + (h3(k, 1, 101) < 0.35 ? -0.3 : 0.15) - wet;
    let R = WD, t = u === 0 ? 0.6 : u === 7 ? bt + 0.6 : u === 1 ? bt - 0.5 : bt; if (y === 4) t -= 0.8;
    if (y > 20 + Math.floor(hash(x >> 1, 5, 102) * 4) && u !== 0) { R = SL; t = y > 24 ? 0.8 : u === 7 ? 1.8 : 1.3; }
    P(img, x, y, R, t); }
  for (const by of [9, 18]) fillR(img, 0, W, by, [3.8, 2.8, 1.2], IR);
  fillR(img, 0, W, 27, [2.8, 2, 0.8], IR);
  T((x0, role, t) => { for (let k = 0; k < 2; k++) { const px = x0 + k * 8; for (let j = 0; j < 2; j++) { const gy = 5 + j * 11 + Math.floor(h3(t * 2 + k, j, 103) * 2); for (let y = gy; y < gy + 3; y++) P(img, px + 3 + (y === gy + 2 ? 1 : 0), y, WD, 1.4); }
      bolt(img, px + 3, 10, IR, 3); bolt(img, px + 3, 19, IR, 2.6); }
    for (let y = 21; y < 25; y++) P(img, x0 + 12, y, RU, y < 23 ? 1.4 : 0.8);
    for (let k = 0; k < 3; k++) { const sx = x0 + 2 + k * 5; for (let j = 0; j < 2 + ((t + k) % 2); j++) P(img, sx + (j > 1 ? 1 : 0), 29 + j - 1, GR, 1.6); } });
  eyes(img, W, 1);
}, { chain: true }));

// 14. a drying rack for creels: top and bottom rails with upright slats between them, and under it a willow creel slung from each tile
// on two rope loops: a rim of twisted withy, the weave in courses over upright stakes, bellied, the bottom drawn in
ITEMS.push(mk('whp_chain_basket_rack', 'Slatted rack with willow creels slung under it', 32, OL, (img, n, W, T) => {
  slab(img, n, [4, 3, 1.6], WD);
  for (let x = 0; x < W; x++) for (let y = 3; y < 8; y++) { const u = x % 4; if (u === 3) continue; P(img, x, y, TAR, u === 2 ? 2.8 : u === 0 ? 1.2 : 2); }
  fillR(img, 0, W, 8, [3, 2.2, 0.8], WD);
  T((x0, role, t) => {
    for (const lx of [x0 + 4, x0 + 11]) { P(img, lx, 11, RG, 2.6); P(img, lx, 12, RG, 1.8); P(img, lx + (lx > x0 + 8 ? -1 : 1), 13, RG, 2.2); }
    const top = 14, bot = 30 - (h3(t, 1, 111) < 0.5 ? 1 : 0);
    for (let y = top; y <= bot; y++) { const v = (y - top) / (bot - top), hw = Math.round(5 + 1.2 * Math.sin(Math.PI * Math.min(1, v * 1.25)) - (v > 0.85 ? (v - 0.85) * 14 : 0)), cx = x0 + 8;
      for (let x = cx - hw; x < cx + hw; x++) { const i = x - (cx - hw), w = 2 * hw, side = cylT(i, w); let R = BL, tt;
        if (y < top + 2) { R = RG; tt = 2.6 + (y === top ? 0.6 : -0.4) + side * 0.6 + ((x + y) % 3 === 0 ? -0.6 : 0); }
        else if (y === bot) { R = BL; tt = 0.6; }
        else { const course = Math.floor((y - top - 2) / 2), j = (y - top - 2) % 2, stake = (x - cx + 20) % 3 === 0; tt = 1.9 + side + (j === 0 ? 0.4 : -0.4) + (stake ? -0.7 : ((Math.floor((x - cx + 20 + course) / 3)) % 2 ? 0.2 : -0.2)); }
        P(img, x, y, R, tt); } }
    if (h3(t, 2, 112) < 0.5) for (let i = 0; i < 4; i++) P(img, x0 + 9 + i, top + 3, BN, i === 3 ? 2.4 : 1.4);                   // a fish tail showing through the weave
  });
  wetTop(img, W); eyes(img, W, 1);
}, { chain: true }));
