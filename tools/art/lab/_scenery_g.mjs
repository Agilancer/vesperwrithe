// Laboratory scenery G: ceiling pieces (hung from the vault).
import { HP } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cord } from './_scenery_kit.mjs';
const plate = (img, cx, y, w = 7) => { block(img, cx - (w >> 1), y, w, 3, IR, 3, { hi: 1 }); img.px(cx, y + 1, IR[5]); };

// a round flask slung in a three-chain iron cradle from one ring
function flaskCradle() { const img = new Img(26, 56); plate(img, 13, 0, 8); chainV(img, 13, 3, 14, IR); img.rect(11, 14, 5, 3, IR[4]); img.hline(11, 15, 14, IR[5]);
  img.line(13, 16, 4, 26, IR[3]); img.line(13, 16, 22, 26, IR[4]); img.line(14, 16, 23, 26, IR[2]); img.line(12, 16, 5, 26, IR[2]);
  vessel(img, 13, flaskPts(40, 10, 2.5, 22), 'green', 36, { hl: true }); cork(img, 13, 21, 2, 2); for (let x = 4; x < 23; x++) { img.px(x, 30 + Math.round(Math.abs(x - 13) * 0.0), IR[x > 13 ? 4 : 2]); } band(img, 3, 23, 30, 1, IR); for (const [x, y] of [[3, 26], [22, 26]]) { img.px(x, y, IR[5]); img.px(x, y + 1, IR[3]); img.px(x, y + 2, IR[3]); img.px(x, y + 3, IR[2]); }
  for (let y = 33; y < 48; y++) { img.px(5, y, 0); } return done(img); }
// a dangling cluster of dried herbs on a drying string from two rafter hooks
function herbCluster() { const img = new Img(48, 46); img.hline(2, 45, 0, IR[3]); for (const x of [4, 43]) { img.rect(x - 1, 0, 3, 4, IR[4]); img.px(x, 1, IR[5]); } for (let x = 5; x < 43; x++) img.px(x, 2 + Math.round(Math.sin((x - 5) / 38 * Math.PI) * 4), E.wax[x % 2]);
  for (const [x, len, c] of [[11, 26, 0], [19, 36, 1], [28, 30, 0], [36, 38, 1]]) { const y0 = 2 + Math.round(Math.sin((x - 5) / 38 * Math.PI) * 4); img.rect(x - 1, y0 + 2, 3, 2, E.wax[1]); for (let j = 0; j < len; j++) { const sp = 1 + Math.floor(j / 6); for (let i = -sp; i <= sp; i++) { const k = hash(x + i, j, 7); if (Math.abs(i) <= (j < 3 ? 0 : sp) && k > 0.2 + Math.abs(i) * 0.12) img.px(x + i, y0 + 4 + j, c ? (k > 0.7 ? E.verdigris[2] : k > 0.4 ? E.verdigris[1] : E.verdigris[0]) : (k > 0.7 ? E.gold[1] : k > 0.4 ? E.gold[0] : E.earth[3])); } img.px(x, y0 + 4 + j, c ? E.verdigris[1] : E.gold[1]); } } return done(img); }
// iron chain ending in a hook, the S-hook swinging empty
function chainHook() { const img = new Img(16, 52); plate(img, 8, 0, 9); chainV(img, 8, 3, 40, IR); img.rect(6, 38, 5, 3, IR[4]); img.px(7, 38, IR[5]);
  for (const [x, y, c] of [[8, 41, 4], [8, 42, 3], [9, 43, 4], [10, 44, 4], [10, 45, 3], [9, 46, 3], [8, 47, 2], [8, 48, 2], [9, 49, 4], [10, 49, 5], [11, 48, 4], [11, 47, 4]]) img.px(x, y, IR[c]); img.px(11, 46, IR[5]); return done(img); }
// oil lamp hung by chain: copper reservoir bowl, a glass chimney lit inside; flame patch
function lampChain() { const img = new Img(26, 56); plate(img, 13, 0, 9); chainV(img, 13, 3, 20, IR); band(img, 9, 17, 20, 2, CU); rod(img, 9, 22, 4, 28, CU, 3, 2); rod(img, 17, 22, 22, 28, CU, 4, 2); block(img, 3, 28, 20, 2, CU, 4, { hi: 1 });
  vessel(img, 13, [[30, 3], [34, 5], [42, 5.5], [47, 4.5]], null, 99, { hl: true, hy: 34, hlen: 5 }); for (let y = 37; y < 47; y++) for (let x = 9; x < 18; x++) if (img.get(x, y) === E.glass[0]) img.px(x, y, E.glassG[0]); const sh = new Shape(26, 56); sh.ell(13, 49, 8, 5, 1); sh.rect(5, 46, 16, 2, 2); render(img, sh, { 1: ba(CU, 3), 2: cH(CU, 4) }); img.hline(5, 20, 46, CU[6]);
  img.px(13, 38, E.glassG[1]); img.px(13, 53, CU[2]); img.px(13, 54, CU[1]); return { img: done(img), flames: [[13, 40]] }; }
// scale beam with two pans on three chains each, hung from one ring (empty pans, a brass weight in one)
function hungScale() { const img = new Img(54, 50); plate(img, 27, 0, 9); chainV(img, 27, 3, 10, IR); img.rect(25, 10, 5, 3, CU[4]); img.px(27, 10, CU[6]); rod(img, 4, 14, 50, 14, CU, 4, 2); img.px(27, 13, CU[6]); img.rect(26, 13, 3, 4, CU[3]); img.px(27, 17, CU[1]); for (const x of [4, 50]) { img.rect(x - 1, 13, 3, 3, CU[5]); }
  for (const x of [6, 48]) { const L = x < 20; img.line(x, 16, x - 4, 36, IR[3]); img.line(x, 16, x + 4, 36, IR[4]); img.line(x, 16, x, 36, IR[2]); const sh = new Shape(54, 50); sh.ell(x, 38, 8, 3, 1); sh.rect(x - 8, 36, 16, 2, 1); render(img, sh, { 1: cy(CU, 3, { hi: 1 }) }); img.hline(x - 8, x + 7, 36, CU[6]); img.hline(x - 6, x + 5, 40, CU[1]); }
  img.rect(5, 33, 3, 3, CU[5]); img.hline(5, 7, 33, CU[6]); img.px(6, 32, CU[5]); img.px(6, 31, CU[3]); return done(img); }
// a pipe stub from the vault, a drip hanging and a stain below it
function pipeDrip() { const img = new Img(22, 46); block(img, 3, 0, 16, 4, CU, 3, { hi: 1 }); postV(img, 7, 4, 8, 22, CU, 3); band(img, 5, 16, 26, 3, CU); img.hline(5, 16, 26, CU[6]); img.px(8, 10, VG[1]); img.px(8, 11, VG[0]); img.px(9, 12, VG[1]); img.px(8, 20, VG[0]); img.rect(10, 29, 2, 2, E.ice[2]); img.px(11, 29, E.ice[5]); img.px(10, 31, E.ice[3]); img.px(10, 32, E.ice[3]); for (const y of [36, 41]) img.px(10, y, E.ice[y > 38 ? 2 : 4]); img.px(10, 38, E.ice[2]); for (let x = 7; x < 14; x++) img.px(x, 27, VG[x % 2]); return done(img); }
// a string of dried fish (fresh, no skeletons) hung on a cord, three small dried fish
function fishString() { const img = new Img(42, 48); img.hline(2, 39, 0, IR[3]); for (const x of [3, 38]) { img.rect(x - 1, 0, 3, 3, IR[4]); } for (let x = 4; x < 38; x++) img.px(x, 2 + Math.round(Math.sin((x - 4) / 34 * Math.PI) * 3), E.wax[x % 2]);
  for (const [x, len] of [[10, 30], [21, 36], [32, 28]]) { const y0 = 3 + Math.round(Math.sin((x - 4) / 34 * Math.PI) * 3);
    // a split, dried fish hung by the tail: forked tail at the top, flat opened body, head at the foot
    const sh = new Shape(42, 48); sh.poly([[x - 3, y0 + 2], [x - 1, y0 + 2], [x, y0 + 4], [x + 1, y0 + 2], [x + 3, y0 + 2], [x + 2, y0 + 8], [x - 2, y0 + 8]], 2); sh.poly([[x - 2, y0 + 8], [x + 2, y0 + 8], [x + 5, y0 + 16], [x + 5, y0 + len - 6], [x + 3, y0 + len], [x - 3, y0 + len], [x - 5, y0 + len - 6], [x - 5, y0 + 16]], 1); render(img, sh, { 1: cy(E.hall, 4, { hi: 1 }), 2: bx(E.hall, 3) });
    img.vline(x, y0 + 9, y0 + len - 2, E.hall[2]); for (let j = y0 + 12; j < y0 + len - 4; j += 3) { img.hline(x - 4, x - 1, j, E.hall[3]); img.hline(x + 1, x + 4, j + 1, E.hall[5]); } img.px(x - 2, y0 + len - 3, E.deep[1]); img.px(x + 2, y0 + len - 3, E.deep[1]); img.hline(x - 2, x + 2, y0 + len, E.hall[2]); }
  return done(img); }
// a druse: a knob of dark rock on the vault with a short cluster of flat-ended pale crystals growing down out of it
function crystalStalactite() { const img = new Img(36, 30); const sh = new Shape(36, 30); sh.poly([[0, 0], [36, 0], [34, 6], [28, 11], [18, 13], [9, 11], [3, 6]], 1); render(img, sh, { 1: cH(E.deep, 2, { hi: 1 }) });
  for (let x = 4; x < 32; x += 6) img.px(x, 4, E.deep[1]); for (const [x, w, len, c, lean] of [[9, 5, 12, 3, 1], [16, 6, 20, 4, 0], [23, 5, 14, 3, -1], [28, 4, 8, 3, 0]]) { for (let j = 0; j < len; j++) { const sx = Math.round(lean * j / len); for (let i = 0; i < w; i++) { const u = i / (w - 1); img.px(x + sx + i - (w >> 1), 9 + j, E.ice[Math.max(0, Math.min(6, c + (u > 0.6 ? 1 : u < 0.25 ? -1 : 0) - (j > len - 3 ? 1 : 0)))]); } } img.hline(x + Math.round(lean) - (w >> 1), x + Math.round(lean) + w - 1 - (w >> 1), 9 + len, E.ice[2]); }
  return done(img); }
// a glass globe lantern hung by chain: brass crown, a flame inside the glass, brass foot
function globeLantern() { const img = new Img(28, 56); plate(img, 14, 0, 9); chainV(img, 14, 3, 14, IR); block(img, 9, 14, 11, 4, CU, 4, { hi: 1 }); img.px(14, 15, CU[6]);
  vessel(img, 14, flaskPts(34, 11, 4.5, 18), null, 99, { glass: E.glass, hl: true, hy: 26, hlen: 5 }); for (let y = 26; y < 40; y++) for (let x = 6; x < 23; x++) if (img.get(x, y) === E.glass[0]) { const d = Math.hypot(x - 14, y - 34); img.px(x, y, d < 5 ? E.glassG[2] : E.glassG[0]); }
  for (let y = 30; y < 38; y++) img.px(14, y, E.glassG[3]); block(img, 10, 44, 9, 3, CU, 4, { hi: 1 }); img.px(14, 47, CU[2]); img.px(14, 48, CU[1]); img.rect(13, 49, 3, 2, CU[4]); return { img: done(img), flames: [[14, 34]] }; }
// a grated flue vent in a brick ring set in the vault: iron bars, a smear of soot trailing
function flueGrate() { const img = new Img(40, 30); block(img, 0, 0, 40, 6, E.earth, 3, { hi: 1 }); for (let x = 3; x < 38; x += 8) img.px(x, 2, E.earth[1]); block(img, 3, 6, 34, 4, IR, 3, { hi: 1 }); img.rect(5, 10, 30, 12, E.deep[0]); for (let x = 7; x < 34; x += 5) { img.vline(x, 10, 21, IR[3]); img.vline(x + 1, 10, 20, IR[4]); } block(img, 5, 21, 30, 3, IR, 3, { hi: 1 }); img.hline(5, 34, 24, E.earth[1]); return done(img); }
export const ITEMS = [
  { k: 'flask_cradle', title: 'Round flask slung in a chain cradle from one ring', at: 'ceil', paint: flaskCradle },
  { k: 'herb_string', title: 'Dried herb bundles on a drying string between two hooks', at: 'ceil', paint: herbCluster },
  { k: 'chain_hook', title: 'Iron chain and an empty S-hook from a vault plate', at: 'ceil', paint: chainHook },
  { k: 'lamp_chain', title: 'Oil lamp with a glass chimney on a chain', at: 'ceil', paint: lampChain },
  { k: 'hung_scale', title: 'Copper scale beam with two chained pans', at: 'ceil', paint: hungScale },
  { k: 'pipe_drip', title: 'Copper pipe stub from the vault, a weeping seam and a drop', at: 'ceil', paint: pipeDrip },
  { k: 'fish_string', title: 'Three split dried fish hung by their tails on a cord', at: 'ceil', paint: fishString },
  { k: 'crystal_druse', title: 'Dark rock druse on the vault with flat-ended pale crystals', at: 'ceil', paint: crystalStalactite },
  { k: 'globe_lantern', title: 'Glass globe lantern on a chain, brass crown and foot', at: 'ceil', paint: globeLantern },
  { k: 'flue_grate', title: 'Barred flue vent in a sooted brick ring', at: 'ceil', paint: flueGrate },
];
