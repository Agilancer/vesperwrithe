// The Laboratory's ledges, part D (10 hung from the vault on bronze chains; chain eyes at both ends):
//  scale_pan | chain_tray | pulley_platform | worm_coil_walk | stirrup_plank | vat_gangway | hung_jar_shelf | specimen_cage_deck | glass_slab_hung | carboy_basket
import { mk, slab, fillR, rc, idx, hash, rng, E, WD, BZ, IR, HL, ST, VG, DP, EA, CU, SL, GN, IC, GV, BN, DT, RG, GM, eyes, bolt, ball, cylH, cylV, jar } from './_plats_kit.mjs';
const OL = EA[0];
const dline = (img, x0, y0, x1, y1, f) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) img.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), f(i / n)); };
export function partD() {
  const K = [];
  // 31. a scale pan: a broad dish of beaten bronze, a turned rim, an engraved ring, the weights' marks along it; hung from its two rings
  K.push(mk('scale_pan', 'Broad bronze scale pan', 12, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const dep = Math.min(5, Math.floor(Math.min(x, W - 1 - x) / 2)); for (let y = 0; y < 5 + dep && y < 11; y++) { const t = y === 0 ? 4.2 : y === 1 ? 3.6 : y < 3 ? 3 : y < 5 ? 2.4 : y < 7 ? 2 - (x > W / 2 ? 0 : 0.4) : 1.4 - (y - 7) * 0.5; img.px(x, y, idx(BZ, t + (x > W - 4 ? 0.8 : x < 2 ? -0.6 : 0))); } }
    for (let x = 3; x < W - 3; x++) img.px(x, 3, idx(BZ, x % 16 < 8 ? 3.4 : 1.6));
    eyes(img, W, 1);
  }, { chain: true }));
  // 32. a tray of sheet iron, perforated along its edge with round holes, the lip riveted; a drip-tray under a still
  K.push(mk('chain_tray', 'Perforated iron drip tray', 9, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.2, 3.4, 2.8, 2.4, 2, 1.4, 0.6], IR);
    T((x0, role, t) => { for (const x of [3, 8, 13]) { rc(img, x0 + x - 1, 3, 2, 2, DP[0]); } bolt(img, x0 + 6, 1, IR, 4.4); }); eyes(img, W, 1);
  }, { chain: true }));
  // 33. a pulley platform: oak planks on iron-strapped joists; a pulley block with a spoked sheave at the east end, and the rope that comes down with a bronze hook
  K.push(mk('pulley_platform', 'Plank platform with a pulley block', 30, OL, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3, 2.4], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0)); fillR(img, 0, W, 4, [3, 2.4, 1.4, 0.6], WD);
    T((x0, role, t) => { rc(img, x0 + 6, 4, 4, 3, (i, j) => idx(IR, j === 0 ? 4 : i === 3 ? 4 : 2.6)); bolt(img, x0 + 7, 5, IR, 5);
      if (role === 'e' || role === 's') { rc(img, x0 + 10, 8, 4, 3, (i, j) => idx(IR, i === 3 ? 4.4 : 3)); ball(img, x0 + 12, 16, 5, (l, d, i, j) => (d > 0.8 ? idx(IR, 1.4 + (l > 0 ? 1.4 : 0)) : d < 0.28 ? idx(BZ, 4) : (Math.abs(i) < 1 || Math.abs(j) < 1 || Math.abs(Math.abs(i) - Math.abs(j)) < 1) ? idx(IR, 2.8 + (l > 0.3 ? 1 : 0)) : DP[0]));
        for (let j = 21; j < 28; j++) { img.px(x0 + 11, j, RG[2 + (j % 2)]); img.px(x0 + 12, j, RG[1]); } rc(img, x0 + 10, 28, 3, 2, BZ[4]); img.px(x0 + 10, 29, BZ[2]); } });
    eyes(img, W, 1);
  }, { chain: true }));
  // 34. the walk of a worm coil: turns of copper tube stacked, each turn slanting, clamped with iron straps; verdigris in the hollows
  K.push(mk('worm_coil_walk', 'Coil of copper worm-tube as a walk', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [2.6, 2.2, 1.6], CU);
    for (let y = 3; y < 21; y++) for (let x = 0; x < W; x++) { const ph = (x + y * 1.5) % 8, k = ph < 1 ? 0.2 : ph < 3 ? 2.1 : ph < 5 ? 1.4 : 0.6; const green = hash((x + y * 1.5 | 0) >> 3, 4, 7) < 0.22 && ph >= 5; img.px(x, y, green ? idx(VG, 1.2) : idx(CU, k + (y > 16 ? -0.5 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 21, DP[0]); }
    T((x0) => { rc(img, x0 + 6, 3, 4, 18, (i, j) => idx(IR, i === 0 ? 2 : i === 3 ? 4.4 : 3.2)); bolt(img, x0 + 7, 5, IR, 4.8); bolt(img, x0 + 7, 16, IR, 4.8); }); eyes(img, W, 1);
  }, { chain: true }));
  // 35. an oak plank slung in iron stirrups: a strap from each chain eye down the face and under the plank, bolted
  K.push(mk('stirrup_plank', 'Plank slung in iron stirrups', 14, OL, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3, 2.4, 1.6, 0.8], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0)); fillR(img, 0, W, 6, [2, 1.2, 0.6], WD);
    for (const x of [1, W - 5]) { rc(img, x, 2, 4, 11, (i, j) => idx(IR, i === 0 ? 2 : i === 3 ? 4.4 : 3.2)); rc(img, x, 9, 4, 3, IR[1]); bolt(img, x + 1, 4, IR, 4.6); bolt(img, x + 1, 8, IR, 4.6); rc(img, x, 12, 4, 1, IR[0]); }
    T((x0, role, t) => { if (t % 2) { for (let x = 4; x < 11; x++) img.px(x0 + x, 7, WD[2]); } });
  }, { chain: true }));
  // 36. a gangway over a vat: a chequer-plate walk on a girder whose web is pierced with round lightening holes
  K.push(mk('vat_gangway', 'Plate gangway on a holed girder', 15, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.4, 3.6, 3, 2.4], IR); for (let x = 0; x < W; x++) if (x % 4 === 1) { img.px(x, 1, IR[5]); }
    for (let y = 4; y < 12; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(IR, 2.4 - (y > 9 ? 0.8 : 0))); fillR(img, 0, W, 12, [3.4, 2.6, 1.2], IR);
    T((x0) => { for (const [cx] of [[8]]) { for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i / 3, j / 2.2); if (d < 1) img.px(x0 + cx + i, 8 + j, d > 0.75 ? IR[4] : DP[0]); } } bolt(img, x0 + 2, 5, IR, 4); bolt(img, x0 + 13, 5, IR, 4); }); eyes(img, W, 1);
  }, { chain: true }));
  // 37. a shelf slung on chains: a plank above, two iron rods dropping to a lower board in each bay, squat corked jars standing on it
  K.push(mk('hung_jar_shelf', 'Slung plank over a board of corked jars', 27, OL, (img, n, W, T) => {
    slab(img, n, [4.2, 3.8, 2.8, 1.4], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0)); fillR(img, 0, W, 21, [3.4, 2.6, 1.4], WD);
    T((x0, role, t) => { const r = rng(t * 17 + n); for (let k = 0; k < 2; k++) { const h = r(), pal = h < 0.5 ? [GN, 2.4] : h < 0.85 ? [SL, 1.4] : [IC, 2.4]; jar(img, x0 + 2 + k * 7, 20, 6, 10 + Math.floor(r() * 3), pal[0], pal[1], 0.4 + r() * 0.4); }
      if (role === 'w' || role === 's') cylV(img, x0, 4, 2, 20, IR, 2.8); if (role === 'e' || role === 's') cylV(img, x0 + 14, 4, 2, 20, IR, 3.2); if (role === 'c') cylV(img, x0 + 7, 4, 2, 20, IR, 3); });
    eyes(img, W, 1);
  }, { chain: true }));
  // 38. a specimen cage deck: a plank floor, iron bars rising from a bottom hoop to the plank, a latch, a loose feather's worth of straw on the hoop
  K.push(mk('specimen_cage_deck', 'Barred specimen cage hung on chains', 24, OL, (img, n, W, T) => {
    slab(img, n, [4, 3.6, 2.8, 1.4], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    fillR(img, 0, W, 21, [3.6, 2.6, 1.4], IR);
    T((x0, role, t) => { for (const dx of [1, 5, 9, 13]) { cylV(img, x0 + dx, 4, 2, 17, IR, 3.2); } for (let x = 1; x < 15; x++) if (hash(x, t, 4) < 0.2) img.px(x0 + x, 20, RG[2]); if (t % 2 === 0) { rc(img, x0 + 7, 11, 4, 3, BZ[3]); img.px(x0 + 8, 12, BZ[0]); } });
    eyes(img, W, 1);
  }, { chain: true }));
  // 39. a slab of glass slung in brass stirrups: pale green edge on the walking row, a rod from each chain eye round the slab
  K.push(mk('glass_slab_hung', 'Glass slab in brass stirrups', 13, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [2.6, 1.6, 1.4, 1.4, 1.2, 0.8], VG); for (let x = 0; x < W; x++) if (x % 9 < 4) img.px(x, 1, VG[2]);
    for (const x of [1, W - 5]) { rc(img, x, 2, 4, 9, (i, j) => idx(BZ, i === 0 ? 2.4 : i === 3 ? 5 : 3.6)); rc(img, x, 8, 4, 3, (i, j) => idx(BZ, j === 2 ? 1.2 : 3.4)); bolt(img, x + 1, 4, BZ, 5.4); }
    T((x0, role, t) => { for (let x = 4; x < 12; x++) img.px(x0 + x, 6, VG[1 + (x % 3 === 0 ? 1 : 0)]); });
  }, { chain: true }));
  // 40. a basket deck: a plaited willow basket slung on iron hoops from the chains, the weave in diagonal rows, a bound rim
  K.push(mk('carboy_basket', 'Plaited willow basket deck on iron hoops', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3.6, 3.2, 2.6], RG); fillR(img, 0, W, 3, [3.2, 2.2], RG);
    for (let y = 5; y < 22; y++) for (let x = 0; x < W; x++) { const d = ((x + y) >> 1) % 4, q = (y + (x >> 2)) % 4; const t = d < 2 ? 2.2 : 1.4; img.px(x, y, idx(RG, t + (q === 0 ? 0.6 : 0) - (y > 18 ? 0.8 : 0))); }
    for (const x of [1, W - 5]) { rc(img, x, 2, 4, 20, (i, j) => idx(IR, i === 0 ? 2 : i === 3 ? 4.4 : 3.2)); bolt(img, x + 1, 5, IR, 4.6); bolt(img, x + 1, 14, IR, 4.6); }
    for (let x = 0; x < W; x++) img.px(x, 21, DP[0]);
  }, { chain: true }));
  return K;
}
