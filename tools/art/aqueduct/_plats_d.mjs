// The Aqueduct's ledges, part D (10 hung on iron chains from the vault): chain_planks | hung_grating | reed_raft | hung_slab | boat_thwart | hung_sluice_board | stave_panel | boiler_plate | lashed_poles | hung_pallet | rope_sling_deck | pulley_block_deck
import { mk, slab, fillR, rc, gl, idx, hash, ST, DP, WT, IC, GR, WX, MB, IR, WD, BK, RU, RG, TOPW, eyeSet, wband, bolt, moss, drip, cylH, cylV } from './_plats_kit.mjs';
export function partD() {
  const K = [];
  // 1. oak planks hung by chains: boards laid across two battens, iron lugs where the chains come in, a damp beard of weed along one edge
  K.push(mk('chain_planks', 'Planks slung on chains', 12, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [4.6, 4, 3.4, 3, 2.4, 1.2][y] + (x % 16 === 15 && y > 0 && y < 5 ? -1.6 : 0) + (y > 0 && y < 4 && hash(x >> 3, y, 2) < 0.12 ? -0.5 : 0)));
    T((x0, role, t) => { for (const bx of [1, 10]) rc(img, x0 + bx, 6, 5, 4, (i, j) => idx(WD, j === 0 ? 2.4 : i === 4 ? 2.6 : 1.4)); }); eyeSet(img, n, W, 1);
    for (let x = 4; x < W; x += 9) for (let j = 0; j < 3; j++) img.px(x, 6 + j, idx(GR, j < 1 ? 2.6 : 1.6)); for (let x = 7; x < W; x += 16) { img.px(x, 9, IC[3]); }
  }, { chain: true }));
  // 2. an iron grating tray hung from the vault: a flat-bar frame, vertical bars between, a cross bar, a bead of water on the lowest
  K.push(mk('hung_grating', 'Iron grating hung on chains', 11, IR[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4, 3, 2.4], IR); eyeSet(img, n, W, 1);
    T((x0, role, t) => { for (let x = 1; x < 16; x += 4) for (let y = 4; y < 10; y++) { img.px(x0 + x, y, IR[3]); img.px(x0 + x + 1, y, IR[2]); } });
    fillR(img, 0, W, 7, [3, 1.4], IR); for (let x = 3; x < W; x += 16) { img.px(x, 9, IC[3]); img.px(x, 10, IC[1]); }
    for (let x = 6; x < W; x += 16) { img.px(x, 4, RU[1]); img.px(x, 5, RU[0]); }
  }, { chain: true }));
  // 3. a raft of reed bundles: two courses of lashed bundles, each a long cylinder of grey-olive reed, cord binding at every joint, frayed at the ends
  K.push(mk('reed_raft', 'Lashed reed-bundle raft on chains', 15, RG[0], (img, n, W, T) => {
    cylH(img, 0, W, 0, 8, RG, 2.2); cylH(img, 0, W, 8, 7, RG, 1.6);
    for (let x = 0; x < W; x++) { if (hash(x >> 1, 3, 4) < 0.25) img.px(x, 1 + (x >> 1) % 4, idx(RG, 4)); if (hash(x >> 1, 4, 4) < 0.25) img.px(x, 9 + (x >> 1) % 3, idx(RG, 3)); }
    T((x0, role, t) => { for (const bx of [6, 11]) { rc(img, x0 + bx, 0, 2, 15, (i, j) => idx(BK, i ? 3 : 1.4)); for (let j = 0; j < 14; j += 3) img.px(x0 + bx + 1, j, BK[4]); } });
    eyeSet(img, n, W, 1, IR); for (let x = 2; x < W; x += 9) for (let j = 0; j < 3; j++) img.px(x, 15 - 1 + j * 0, idx(GR, 1.6));
  }, { chain: true }));
  // 4. a stone slab slung in an iron cradle: straps that wrap the ends and pass under it, riveted, the chains taking the straps' eyes
  K.push(mk('hung_slab', 'Stone slab slung in an iron cradle', 15, IR[0], (img, n, W, T) => {
    slab(img, n, [6, 5.4, 4.6, 4, 3.4, 3, 2.4, 1.8], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 7 ? -2 : 0));
    T((x0, role, t) => { rc(img, x0, 8, 16, 3, (i, j) => idx(IR, j === 0 ? 4 : j === 2 ? 0.8 : 2.4)); });
    for (const x of n === 1 ? [1, 10] : [1, W - 7]) { rc(img, x, 0, 6, 12, (i, j) => idx(IR, j === 0 ? 4.6 : i === 5 ? 4 : i === 0 ? 1.6 : 3)); bolt(img, x + 2, 4, IR, 4.4); }
    for (const x of n === 1 ? [3, 11] : [3, W - 5]) { for (let j = 0; j < 4; j++) img.px(x, 12 + j - 1, idx(RU, j < 2 ? 1 : 0)); } eyeSet(img, n, W, 1);
  }, { chain: true }));
  // 5. a boat's thwart: a seat plank on two knees, slung from chains; the knees are curved brackets of oak with a trenail each
  K.push(mk('boat_thwart', 'Boat thwart on curved knees', 17, WD[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4.2, 3.6, 3, 2.2, 1], WD); for (let x = 0; x < W; x++) if (hash(x >> 2, 1, 6) < 0.18) img.px(x, 2, idx(WD, 2.6));
    T((x0, role, t) => { rc(img, x0, 6, 16, 2, (i, j) => idx(WD, j === 0 ? 2.8 : 1.2));
      const west = role === 'w' || role === 's', east = role === 'e' || role === 's';
      if (west) for (let y = 6; y < 16; y++) { const w = Math.max(1, 5 - Math.floor((y - 6) / 2.2)); for (let i = 0; i < w; i++) img.px(x0 + i, y, idx(WD, 2.4 + (i === w - 1 ? 1 : 0) - (i === 0 ? 0.6 : 0))); img.px(x0 + 1, 8, WD[5]); }
      if (east) for (let y = 6; y < 16; y++) { const w = Math.max(1, 5 - Math.floor((y - 6) / 2.2)); for (let i = 0; i < w; i++) img.px(x0 + 15 - i, y, idx(WD, 2.8 - (i === w - 1 ? 0.6 : 0) + (i === 0 ? 0.6 : 0))); img.px(x0 + 14, 8, WD[5]); } });
    eyeSet(img, n, W, 1, IR);
  }, { chain: true }));
  // 6. a sluice board: a broad black-oak board with iron clamps top and bottom and a ring to lift it, hung flat-on to the viewer, weed on its lower edge
  K.push(mk('hung_sluice_board', 'Sluice board with clamps and a lift ring', 19, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 19; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, y === 0 ? 4.4 : (y < 3 ? 3.4 : y < 15 ? 2.6 : 1.4) + (hash(x >> 2, y >> 1, 3) < 0.12 ? -0.5 : 0) + (x % 16 === 15 ? -1.4 : 0)));
    for (let x = 0; x < W; x++) if (hash(x >> 3, 6, 6) < 0.5 && x % 16 !== 15) for (let y = 5; y < 13; y += 4) img.px(x, y, WD[1]);
    T((x0, role, t) => { for (const y of [3, 14]) rc(img, x0 + 1, y, 14, 2, (i, j) => idx(IR, j === 0 ? 4.4 : 1.6)); bolt(img, x0 + 3, 3, IR, 4.6); bolt(img, x0 + 11, 3, IR, 4.6);
      if (t % 2 === 0) { const cx = x0 + 8, cy = 10; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 2.2 && d < 3.5) img.px(cx + x, cy + y, idx(IR, 3 + (x > 0 && y < 0 ? 1.6 : 0) - (y > 1 ? 1.4 : 0))); } }
      for (let x = 2; x < 14; x++) if (x % 5 < 3) img.px(x0 + x, 18, idx(GR, 1.6 + (x > 8 ? 0.6 : 0))); });
    eyeSet(img, n, W, 1);
  }, { chain: true }));
  // 7. barrel staves lashed edge to edge into a flat panel: vertical staves alternately pale and dark, two iron hoops nailed across
  K.push(mk('stave_panel', 'Lashed barrel-stave panel', 14, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 14; y++) for (let x = 0; x < W; x++) { const sx = x % 4, st = Math.floor(x / 4); img.px(x, y, idx(WD, y === 0 ? 4.8 : (st % 2 ? 3 : 2.4) + (sx === 3 ? -1.2 : sx === 2 ? 0.5 : 0) + (y > 11 ? -0.8 : 0) + (hash(st, y >> 2, 5) < 0.1 ? -0.4 : 0))); }
    for (const y of [2, 9]) for (let x = 0; x < W; x++) { img.px(x, y, IR[x % 8 < 4 ? 4 : 3]); img.px(x, y + 1, IR[1]); } for (let x = 2; x < W; x += 8) for (const y of [2, 9]) { img.px(x, y, IR[5]); }
    for (let x = 5; x < W; x += 16) { img.px(x, 4, RU[1]); img.px(x, 5, RU[1]); img.px(x, 6, RU[0]); } eyeSet(img, n, W, 1);
  }, { chain: true }));
  // 8. a boiler plate: riveted overlapping plates with a weld bead, rust blooming from the rivets, a lifting lug at each chain
  K.push(mk('boiler_plate', 'Riveted boiler plate with lifting lugs', 11, IR[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4.2, 3.6, 3, 3, 3, 2.6, 2.2, 1.6, 0.8], IR);
    T((x0, role, t) => { for (let y = 1; y < 9; y++) img.px(x0 + 15, y, IR[1]); for (const [bx, by] of [[3, 3], [10, 3], [3, 7], [10, 7]]) bolt(img, x0 + bx, by, IR, 4.6); for (let j = 0; j < 3 + (t % 3); j++) img.px(x0 + 4 + (t % 2) * 7, 5 + j, idx(RU, j < 2 ? 1.4 : 1)); for (let x = 6; x < 10; x++) img.px(x0 + x, 6, idx(RU, 0.6 + (x % 2) * 0.6)); });
    eyeSet(img, n, W, 1);
  }, { chain: true }));
  // 9. three oar-poles lashed side by side: round poles stacked as seen from the end of the lashing, cord wound over every second tile joint
  K.push(mk('lashed_poles', 'Poles lashed into a deck', 16, WD[0], (img, n, W, T) => {
    cylH(img, 0, W, 0, 6, WD, 2.6); cylH(img, 0, W, 5, 6, WD, 2); cylH(img, 0, W, 10, 6, WD, 1.6);
    for (let x = 0; x < W; x++) if (hash(x >> 2, 2, 5) < 0.2) for (const y0 of [1, 6, 11]) img.px(x, y0 + 2, idx(WD, 1));
    T((x0, role, t) => { for (let y = 0; y < 16; y++) { const k = y % 2; img.px(x0 + 8, y, idx(RG, k ? 4 : 2)); img.px(x0 + 9, y, idx(RG, k ? 2.4 : 4.2)); img.px(x0 + 10, y, idx(RG, 1.4)); } });
    eyeSet(img, n, W, 1, IR);
  }, { chain: true }));
  // 10. a pallet slung for lifting: deck boards, three blocks, bottom boards; the sling chains hook into iron eyes on the deck
  K.push(mk('hung_pallet', 'Slatted pallet on blocks', 16, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [4.6, 4, 3.2, 2.2][y] + (x % 8 === 7 && y > 0 ? -1.4 : 0)));
    for (let y = 11; y < 16; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [3.4, 3, 2.4, 1.6, 0.8][y - 11] + (x % 8 === 7 ? -1.2 : 0)));
    T((x0, role, t) => { for (const bx of [1, 7, 12]) rc(img, x0 + bx, 4, 3, 7, (i, j) => idx(WD, i === 2 ? 3.6 : i === 0 ? 1.6 : 2.8)); for (let x = 2; x < 16; x += 5) img.px(x0 + x, 1, IR[4]); });
    eyeSet(img, n, W, 1, IR);
  }, { chain: true }));
  // 11. planks lashed to hemp slings: the rope is wound round the deck ends in tight turns and the bights go up to the chain eyes
  K.push(mk('rope_sling_deck', 'Planks lashed in rope slings', 12, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [4.6, 4, 3.4, 3, 2.4, 1.2][y] + (x % 8 === 7 && y > 0 && y < 5 ? -1.4 : 0)));
    for (const x of n === 1 ? [2, 10] : [2, W - 6]) { for (let j = 0; j < 9; j++) { const k = j % 2; img.px(x, j + (j > 5 ? 0 : 0), idx(RG, k ? 4 : 2)); img.px(x + 1, j, idx(RG, k ? 2.4 : 4.4)); img.px(x + 2, j, idx(RG, k ? 4.4 : 2.4)); img.px(x + 3, j, idx(RG, 1.4)); } for (let i = 0; i < 4; i++) img.px(x + i, 9, idx(RG, 1)); img.px(x + 1, 10, RG[2]); img.px(x + 2, 10, RG[1]); }
    T((x0, role, t) => { for (const bx of [6]) rc(img, x0 + bx, 6, 4, 3, (i, j) => idx(WD, j === 0 ? 2.4 : 1.4)); });
  }, { chain: true }));
  // 12. a deck with a pulley block: an oak shell block with an iron sheave pin and a rope falling to a hook, hung under the middle of the deck
  K.push(mk('pulley_block_deck', 'Deck with a pulley block and hook', 24, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, [4.6, 4, 3.4, 3, 2.4, 1.2][y] + (x % 16 === 15 && y > 0 && y < 5 ? -1.6 : 0)));
    eyeSet(img, n, W, 1);
    T((x0, role, t) => { if (role === 'c' || role === 's') { rc(img, x0 + 7, 6, 2, 2, IR[3]); rc(img, x0 + 4, 8, 8, 8, (i, j) => (i === 0 || i === 7 || j === 7 ? idx(WD, 1.2) : idx(WD, 2.6 + (i > 4 ? 0.8 : 0) + (j === 0 ? 0.6 : 0)))); for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.hypot(x, y) < 2.4) img.px(x0 + 8 + x, 12 + y, idx(IR, 2.6 + (x > 0 ? 1 : 0))); img.px(x0 + 8, 12, IR[5]);
        for (let j = 16; j < 21; j++) { img.px(x0 + 8, j, idx(RG, j % 2 ? 4 : 2.4)); img.px(x0 + 9, j, RG[1]); } rc(img, x0 + 7, 21, 3, 2, IR[3]); img.px(x0 + 6, 22, IR[3]); img.px(x0 + 6, 23, IR[2]); img.px(x0 + 7, 23, IR[3]); }
      else { rc(img, x0 + 6, 6, 4, 2, (i, j) => idx(WD, j === 0 ? 2.4 : 1.2)); } });
  }, { chain: true }));
  return K;
}
