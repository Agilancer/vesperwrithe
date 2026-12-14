// Barracks ledges, part A: wall-walks and roofs (10).
//  bkp_coping_run | bkp_parapet_walk | bkp_flag_walk_drain | bkp_slate_ridge | bkp_gable_step | bkp_stack_cap | bkp_roof_terrace | bkp_tower_top | bkp_stable_ridge | bkp_gatehouse_leads
import { mk, slab, fillR, rc, idx, hash, cut, masonry, boardsH, plate, bolt, strapH, S, D, O, L, BR, I, SLT, MORT, OLS, OLW, OLB, OLI, TOP, jts } from './_plats_kit.mjs';

export function partA() {
  const K = [];
  // 1. a run of chamfered coping stones: lit chamfer, a dark drip groove under the overhang, two courses of English-bond stone below
  K.push(mk('bkp_coping_run', 'Chamfered coping stones over a drip groove', 22, OLS, (img, n, W) => {
    slab(img, n, TOP, S, jts); fillR(img, 0, W, 5, [0], S); masonry(img, W, 6, 22, { bond: 'eng', b: 2, seed: 11 });
    cut(img, (x, y) => y > 18 && (x < 1 || x >= W - 1));
  }));
  // 2. a wall-walk deck over two courses of running bond and a stone drain spout under each tile, 6 wide, a dark mouth in its face
  K.push(mk('bkp_parapet_walk', 'Wall-walk flags with stone drain spouts', 28, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); fillR(img, 0, W, 5, [1], S); masonry(img, W, 6, 22, { bond: 'run', b: 2, seed: 12 });
    T((x0) => { rc(img, x0 + 5, 22, 6, 5, (i, j) => idx(S, j === 0 ? 4 : i === 5 ? 4 : i === 0 ? 1 : 2 - (j > 3 ? 1 : 0))); rc(img, x0 + 6, 23, 3, 3, S[0]); });
    cut(img, (x, y) => y > 21 && !(((x % 16) >= 5 && (x % 16) < 11)));
  }));
  // 3. flagging with a drain gutter cut along its edge: a lit lip, a dark trough 5 deep, a kerb course under it, stack-bond stone beneath
  K.push(mk('bkp_flag_walk_drain', 'Wall-walk flags over a cut drain gutter', 24, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); fillR(img, 0, W, 5, [3, 0, 0, 0, 0, 5], S); masonry(img, W, 11, 24, { bond: 'stack', b: 2, seed: 13, ch: 6 });
    T((x0, role, t) => { rc(img, x0 + 2, 6, 3, 4, S[1]); });
  }));
  // 4. a slate ridge: a rolled ridge cap in slate blue, two courses of hung slates below it, a dark soffit, the ends stepping in
  K.push(mk('bkp_slate_ridge', 'Slate ridge cap over hung slate courses', 18, E_OL(), (img, n, W, T) => {
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(SLT, [4, 3, 3, 2, 1][y] + (x % 16 === 15 ? 1 : 0) - (x % 16 === 0 && y > 0 ? 1 : 0)));
    for (let c = 0; c < 2; c++) for (let j = 0; j < 6; j++) for (let x = 0; x < W; x++) { const xi = (x + c * 4) % 8, h2 = hash(Math.floor((x + c * 4) / 8), c, 14); let t = (h2 < 0.3 ? 2 : 3) + (j === 0 ? -1 : j === 5 ? 1 : 0) + (xi === 0 ? -1 : 0); if (j === 5 && xi === 0) t = 1; img.px(x, 5 + c * 6 + j, idx(SLT, t)); }
    fillR(img, 0, W, 17, [0], SLT); cut(img, (x, y) => (y > 4 && (x < 2 || x >= W - 2)));
  }));
  // 5. a gable's stepped coping: the slab on kneeler stones that step down 8 every half tile, the courses stepping with them
  K.push(mk('bkp_gable_step', 'Gable coping on stepped kneeler stones', 26, OLS, (img, n, W) => {
    slab(img, n, TOP, S, jts); fillR(img, 0, W, 5, [1], S); masonry(img, W, 6, 26, { bond: 'run', b: 3, seed: 15, t: (x, y) => (x % 16 >= 8 ? 0 : 0) });
    cut(img, (x, y) => x % 16 < 8 && y >= 18);
    for (let x = 0; x < W; x++) if (x % 16 >= 8) { img.px(x, 17, idx(S, 0)); }
  }));
  // 6. a chimney-stack cap: a slate-stone slab over four brick courses that corbel IN at the ends (the profile of a stack), soot-free brick in running bond
  K.push(mk('bkp_stack_cap', 'Stack cap slab on corbelled cookhouse brick', 24, OLB, (img, n, W) => {
    slab(img, n, [5, 4, 3, 3, 1], S, jts); masonry(img, W, 5, 24, { R: BR, b: 3, bond: 'run', ch: 6, M: MORT, mt: 2, seed: 16 });
    const inset = (y) => (y < 11 ? 0 : y < 17 ? 2 : 4); cut(img, (x, y) => y > 4 && (x < inset(y) || x >= W - inset(y)));
  }));
  // 7. a roof terrace: flags on a wall plate, the joist ends showing under it, 6 wide, square and end-grained, with the gaps of air between
  K.push(mk('bkp_roof_terrace', 'Flagged terrace on a wall plate and joist ends', 20, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); for (let j = 0; j < 4; j++) for (let x = 0; x < W; x++) img.px(x, 5 + j, idx(O, [4, 3, 3, 1][j]));
    T((x0) => { for (const dx of [1, 9]) rc(img, x0 + dx, 9, 6, 9, (i, j) => idx(O, j === 0 ? 4 : i === 5 ? 4 : i === 0 || j === 8 ? 1 : ((i - 2.5) ** 2 + (j - 4) ** 2 < 3 || ((i - 2.5) ** 2 + (j - 4) ** 2 > 6 && (i - 2.5) ** 2 + (j - 4) ** 2 < 8) ? 2 : 3))); });
  }));
  // 8. a tower top: flags, a projecting string course, then a battered face of English bond that leans in 1 px every 4 rows at the ends, a drain mouth in each tile
  K.push(mk('bkp_tower_top', 'Tower-top flags on a string course and battered stone', 34, OLS, (img, n, W, T) => {
    slab(img, n, TOP, S, jts); fillR(img, 0, W, 5, [4, 3, 2, 0], S); masonry(img, W, 9, 34, { bond: 'eng', b: 2, seed: 18 });
    T((x0, role, t) => { if (t % 2 === 1 || n === 1) { rc(img, x0 + 5, 17, 6, 4, S[0]); rc(img, x0 + 5, 21, 6, 1, S[3]); } });
    cut(img, (x, y) => y > 8 && (x < (y - 8) / 6 || x >= W - (y - 8) / 6));
  }));
  // 9. a stable ridge: a deal ridge board strapped in iron, the rafter heads under it in two staggered lengths, 4 wide, square-cut
  K.push(mk('bkp_stable_ridge', 'Deal ridge board on staggered rafter heads', 20, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 6, D, 3, { bh: 6, seed: 19, dt: true });
    T((x0) => { for (const [dx, len] of [[1, 12], [9, 8]]) rc(img, x0 + dx, 6, 5, len, (i, j) => idx(O, i === 0 ? 2 : i === 4 ? 4 : j === 0 ? 1 : 3 - (j > len - 3 ? 1 : 0))); plate(img, x0 + 6, 1, 2, 6); bolt(img, x0 + 6, 3, I, 5); });
  }));
  // 10. a gatehouse parapet: a grey lead cap, a lime-washed band, one slate course below with iron cramps, no overhang
  K.push(mk('bkp_gatehouse_leads', 'Lead-capped lime-wash band over a slate course', 22, OLS, (img, n, W, T) => {
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(I, [4, 3, 3, 3, 1][y] + (x % 16 === 15 ? 1 : 0)));
    for (let y = 5; y < 15; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(L, y === 5 ? 1 : y === 14 ? 1 : (hash(x >> 3, y >> 2, 20) < 0.12 ? 3 : 2)));
    masonry(img, W, 15, 22, { bond: 'stack', b: 3, ch: 7, seed: 21 }); T((x0) => { plate(img, x0 + 3, 3, 3, 3); plate(img, x0 + 10, 3, 3, 3); });
  }));
  return K;
}
function E_OL() { return SLT[0]; }
