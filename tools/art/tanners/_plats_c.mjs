// Tanners' Steps ledges, part C: the four hung from the vault on iron chains (the engine draws the chains to the eye plates at
// x 2..5 and W-6..W-3). Roster in _plats_a.mjs.
//  tnp_hoist_cradle | tnp_pit_lid | tnp_drying_pole_rack | tnp_lantern_gantry
import { mk, fillR, rc, idx, hash, board, endGrain, upright, nail, strap, eyes, brace, soak, step, WD, EA, IR, FC, GM, LT, CP, GD, CU, LIQUOR, WELD, OL } from './_plats_kit.mjs';

const alt = (t) => Math.floor(t / 2) % 2;
const chain = true;

export const ITEMS = [
  // 11. a hide hoist's cradle: an oak frame (a top rail, slats, a bottom rail, iron at the corners) with the hides it lifts folded
  //     in it, layer on layer, their fold-ends bulging between the slats
  { ...mk('tnp_hoist_cradle', 'Hide hoist cradle, folded hides between its slats', 19, OL, (img, n, W, T) => {
    // the load: folded hides in four layers, each lit on its upper fold, the layers' colours turning
    const L = [[FC, 2.4], [GM, 1.6], [FC, 1.6], [GM, 2.2]];
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const k = Math.floor((y - 4) / 3), j = (y - 4) % 3, [R, b] = L[k], bulge = hash((x % 16) >> 2, k, 5) < 0.4 ? 1 : 0;
      img.px(x, y, idx(R, b + (j === 0 ? 0.8 : j === 2 ? -0.8 - bulge * 0.4 : 0))); }
    board(img, 0, W, 0, 4, { b: 3.2, seed: 21, west: true, east: true });
    T((x0) => { for (const sx of [3, 11]) for (let y = 4; y < 16; y++) { img.px(x0 + sx, y, idx(WD, 1.8)); img.px(x0 + sx + 1, y, idx(WD, 3)); } });
    board(img, 0, W, 16, 3, { b: 2.4, seed: 22, west: true, east: true });
    // corner irons down the ends
    for (const x of [0, W - 2]) for (let y = 3; y < 19; y++) { img.px(x, y, idx(IR, x ? 2.6 : 1.4)); img.px(x + 1, y, idx(IR, x ? 3.6 : 2.4)); }
    eyes(img, W, 1);
  }), chain },
  // 12. a tan pit's lid lifted on its chains: planks laid across the pit (their sawn ends to us, a dark joint between each),
  //     two battens nailed along under them; the lower half of every plank soaked dark with liquor to a level line
  { ...mk('tnp_pit_lid', "Tan pit's plank lid lifted on chains, liquor-soaked below", 10, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { const xi = x % 8, q = hash(x >> 3, 0, 31);
      let t = 2.8 + (q < 0.3 ? -0.4 : q > 0.7 ? 0.3 : 0) + (j === 0 ? 1 : 0) + (xi === 7 && j > 0 ? 0.6 : 0) - (j === 5 ? 1 : 0); if (xi === 0 && j > 0) t = 1;
      img.px(x, j, idx(WD, t)); }
    for (let x = 0; x < W; x++) for (let j = 3; j < 6; j++) soak(img, x, j, LIQUOR, j === 3 ? 0 : -1);
    for (let x = 2; x < W - 2; x++) for (let j = 0; j < 4; j++) img.px(x, 6 + j, idx(WD, [2.4, 2, 1.8, 1][j] + (x === W - 3 ? 0.6 : x === 2 ? -0.6 : 0)));
    T((x0) => nail(img, x0 + 7, 7, 3.2));
    eyes(img, W, 1);
  }), chain },
  // 13. a drying rack let down on chains: a squared top rail, iron stirrups under it carrying a round pole, and over the pole whole
  //     hides folded to dry (tanned and undyed), hanging as long flat tongues, their cut edges straight, the corners eased
  { ...mk('tnp_drying_pole_rack', 'Drying rack on chains: hides folded over a pole', 34, OL, (img, n, W, T) => {
    board(img, 0, W, 0, 4, { b: 3.2, seed: 23, west: true, east: true });
    T((x0, role, t) => { for (const sx of [2, 12]) { for (let y = 4; y < 9; y++) { img.px(x0 + sx, y, idx(IR, 1.6)); img.px(x0 + sx + 1, y, idx(IR, 3.2)); } } });
    // the hides: one to a tile, 15 wide, 21 to 25 long, alternately tanned (fleshC) and undyed (gambeson), each fold lit over the pole
    T((x0, role, t) => { const tan = role === 'm' ? !alt(t) : role !== 'c', R = tan ? FC : GM, b = tan ? 2.2 : 1.8, len = role === 'm' ? (alt(t) ? 22 : 25) : role === 'c' ? 24 : role === 'w' ? 21 : role === 'e' ? 23 : 24;
      for (let i = 0; i < 15; i++) { const L = len - (i === 0 || i === 14 ? 1 : 0) - (hash(Math.floor((i + t) / 4), 2, t + 3) < 0.4 ? 1 : 0);
        for (let j = 0; j < L; j++) { let v = b + (j === 0 ? 1 : j === 1 ? 0.5 : j === 3 ? -0.6 : 0) + (i === 14 ? 0.6 : i === 0 ? -0.6 : 0) - (j === L - 1 ? 0.9 : 0);
          if (j > 4 && j < L - 1 && (i === 4 || i === 10)) v -= 0.6; if (j > 4 && j < L - 1 && (i === 5 || i === 11)) v += 0.3; img.px(x0 + i, 9 + j, idx(R, v)); } } });
    // the pole, round, the hides folded over it
    for (let x = 0; x < W; x++) [3.4, 2.6, 1.4].forEach((tt, j) => img.px(x, 8 + j, idx(WD, tt + (x === 0 ? -0.6 : 0))));
    eyes(img, W, 1);
  }), chain },
  // 14. a Lantern Watch gantry: a tarred plank walk with an oxblood edge on an iron truss of flats, a lattice of Vs between its
  //     chords; under the middle hangs a shuttered dark lantern, its slit showing a little of the flame
  { ...mk('tnp_lantern_gantry', 'Watch gantry on an iron truss, a shuttered lantern under it', 27, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [3.8, 2.6, 2].forEach((t, j) => img.px(x, j, idx(IR, t + (x % 16 === 15 && j > 0 ? -1 : 0) + (x === 0 && j > 0 ? -0.8 : 0)))); img.px(x, 3, CP[1]); img.px(x, 4, idx(IR, 1)); }
    fillR(img, 0, W, 5, [3.2, 2.2], IR); fillR(img, 0, W, 13, [2.8, 1.6], IR);
    T((x0) => { brace(img, x0, 7, x0 + 6, 12, 2, IR, 2.4); brace(img, x0 + 8, 12, x0 + 14, 7, 2, IR, 2.8); nail(img, x0 + 7, 13, 3.2); nail(img, x0, 6, 3.2); });
    for (const x of [0, W - 2]) for (let y = 5; y < 15; y++) { img.px(x, y, idx(IR, x ? 2.6 : 1.4)); img.px(x + 1, y, idx(IR, x ? 3.6 : 2.4)); }
    T((x0, role) => { if (role !== 'c' && role !== 's') return;
      const x = x0 + 5; img.px(x + 2, 15, idx(IR, 2)); img.px(x + 3, 15, idx(IR, 3.4)); img.px(x + 2, 16, idx(IR, 3)); img.px(x + 3, 16, idx(IR, 1.6));
      rc(img, x + 1, 17, 4, 1, (i) => idx(IR, 2.4 + (i === 3 ? 1 : 0))); rc(img, x, 18, 6, 1, (i) => idx(IR, 2 + (i === 5 ? 1 : 0)));
      for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) img.px(x + i, 19 + j, i === 0 ? idx(IR, 1.4) : i === 5 ? idx(IR, 3) : idx(IR, 1));
      for (let j = 1; j < 6; j++) img.px(x + 3, 19 + j, j === 3 ? GD[1] : CU[0]); img.px(x + 2, 22, CU[0]);
      rc(img, x, 26, 6, 1, (i) => idx(IR, 2.2 + (i === 5 ? 0.8 : 0)));
    });
    eyes(img, W, 0 + 1);
  }), chain },
];
