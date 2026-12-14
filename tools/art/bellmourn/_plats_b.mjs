// Bellmourn ledges, part B (carts, wells, stalls, yard stacks, forge):
//  cart_tarp_top | flat_cart_sacks | well_roof_shingle | well_kerb_top | stall_counter | cask_row | crate_stack | woodpile_ends | forge_hood_lip | beam_over_yard
import { mk, slab, fillR, rc, idx, hash, planks, post, blocks, nail, strap, cloth, rope, WD, BK, IR, HA, ST, DP, EA, GR, LF, CP, GL, BZ, WX, OLW } from './_plats_kit.mjs';
const OL = OLW;
const ln = (img, x0, y0, x1, y1, f, th = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < th; k++) img.px(x + k, y, f(i / n, k)); } };

export function partB() {
  const K = [];
  // 11. a hand cart with its load under a tarpaulin: the canvas is the walking row, roped over the lumps of the load, the cart's side boards and iron straps below
  K.push(mk('cart_tarp_top', 'Cart box under a roped tarpaulin', 28, OL, (img, n, W, T) => {
    for (let y = 0; y < 9; y++) for (let x = 0; x < W; x++) { const lump = 9 - Math.round(1.6 * Math.sin((x / 16) * 6.2832 * 1 + 1) + 1.2 * Math.sin((x / 8) * 6.2832 + 2)); if (y >= lump) continue; const g = hash(x >> 2, y >> 1, 7); img.px(x, y, idx(WX, (y === 0 ? 1.2 : y > lump - 3 ? 0 : 0.5) + (g < 0.2 ? -0.5 : 0))); }
    for (let x = 0; x < W; x++) img.px(x, 0, WX[1]);
    T((x0) => { for (let i = 0; i < 9; i++) { img.px(x0 + 3 + (i >> 1), i, idx(WX, 0)); img.px(x0 + 12 - (i >> 1), i, idx(WX, 0)); } img.px(x0 + 7, 8, WD[1]); img.px(x0 + 8, 8, WD[2]); }); // rope zigzag over the load
    fillR(img, 0, W, 9, [1.4, 0.6], WD);
    planks(img, 0, W, 11, 25, 2.8, { seed: 12 }); for (let x = 0; x < W; x++) { img.px(x, 17, WD[1]); img.px(x, 24, WD[1]); }
    fillR(img, 0, W, 25, [4, 2.2, 1.2], WD);
    T((x0) => { strap(img, x0 + 2, 10, 26, 3); });
  }));
  // 12. a flat cart bed with sacks lashed down in rows: the walking row is the flattened canvas, below it the sacks' ends with their tied necks, the bed frame and axle stub
  K.push(mk('flat_cart_sacks', 'Flat cart bed with lashed sacks', 26, OL, (img, n, W, T) => {
    for (let y = 0; y < 3; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WX, y === 0 ? 1.4 : y === 1 ? 0.8 : 0.2));
    T((x0) => { for (const sy of [3, 12]) { const sh = sy === 3 ? 0 : 8;
        for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const u = (i - 7.5) / 8, v = (j - 4) / 4.6; if (u * u * 0.7 + v * v > 1.02) continue; img.px(x0 + i, sy + j + (sy === 3 ? 0 : 0), idx(WX, 0.3 + (i > 11 ? 0.8 : i < 3 ? -0.7 : 0) + (j < 2 ? 0.7 : j > 6 ? -0.8 : 0) + (hash(i >> 2, j >> 1, sy) < 0.15 ? -0.4 : 0))); }
        for (let j = 2; j < 7; j++) img.px(x0 + 7, sy + j, WD[1]); img.px(x0 + 8, sy + 4, WD[2]); } rope(img, x0 + 4, x0 + 12, 10, WD); });
    fillR(img, 0, W, 21, [3.2, 2.6, 2, 1.2], WD);
    T((x0, role) => { if (role === 'w' || role === 's') { rc(img, 0, 19, 4, 7, (i, j) => idx(IR, 2 + i * 0.8)); } if (role === 'e' || role === 's') rc(img, W - 4, 19, 4, 7, (i, j) => idx(IR, 2 + i * 0.8)); });
  }));
  // 13. the little roof over a well: cedar shakes in three rows, the lowest course shaved to a point, the rafter tails and a bargeboard, a hook for the bucket
  K.push(mk('well_roof_shingle', 'Well roof of cedar shakes', 20, OL, (img, n, W, T) => {
    for (let r = 0; r < 3; r++) for (let x = 0; x < W; x++) { const off = (r % 2) * 3, k = Math.floor((x + off) / 6), jx = (x + off) % 6 === 5, hh = hash(k, r, 8); for (let j = 0; j < 3; j++) img.px(x, r * 3 + j, jx ? idx(WD, 0.6) : idx(WD, 3 + (hh - 0.5) * 1.3 + (j === 0 ? 1 : j === 2 ? -1 : 0))); }
    for (let x = 0; x < W; x++) { const k = Math.floor((x + 3) / 6), tail = 1 + Math.round(hash(k, 4, 4) * 1.2); for (let j = 0; j < tail; j++) img.px(x, 9 + j, (x + 3) % 6 === 5 ? WD[0] : idx(WD, 1.6)); }
    fillR(img, 0, W, 10, [3.4, 2.8, 2.6, 2.4, 1.6], WD);
    T((x0) => { post(img, x0 + 6, 14, 17, 3, 2.2); });
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 7, 15, 2, 4, (i, j) => IR[j === 0 ? 4 : 2]); img.px(x0 + 6, 19, IR[3]); img.px(x0 + 9, 19, IR[3]); img.px(x0 + 7, 20, IR[2]); } });
  }));
  // 14. the kerb of a well: a coping of dressed stone with iron cramps across the joints, two courses of ashlar below, damp green at the foot and water stains from the rope
  K.push(mk('well_kerb_top', 'Well kerb: coping, cramps, ashlar', 26, OL, (img, n, W, T) => {
    slab(img, n, [5, 4.4, 3.6, 3, 2.2], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0));
    blocks(img, W, 5, 26, 10, 3.4, { bw: 16, seed: 14 });
    for (let x = 0; x < W; x++) { const w = 3 + Math.round(hash(x >> 2, 9, 3) * 3); for (let k = 0; k < w; k++) if (hash(x >> 1, k, 2) < 0.85) img.px(x, 25 - k, idx(GR, 2.2 - (k > w - 2 ? 0.8 : 0))); }
    T((x0, role, t) => { rc(img, x0 + 12, 1, 7, 2, (i, j) => IR[j === 0 ? 4 : 2]); img.px(x0 + 12, 1, IR[5]); // a cramp across the joint
      if (t % 3 === 1) for (let y = 7; y < 17; y++) img.px(x0 + 8, y, idx(ST, 2.2)); });
  }));
  // 15. a stall counter: oak top, a striped runner of green and cream hung off its edge, planked front with a hasp and iron brackets to the wall
  K.push(mk('stall_counter', 'Stall counter with a striped runner', 28, OL, (img, n, W, T) => {
    slab(img, n, [4, 3.6, 3, 2.4], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    cloth(img, 0, W, 4, 12, HA, 6, GR, 2.8, 4, 8); for (let x = 0; x < W; x++) { const d = (x % 4 === 0 || x % 4 === 3) ? 1 : 2; img.px(x, 12, Math.floor(x / 4) % 2 ? idx(GR, 2) : idx(HA, 4.6)); if (d === 2) img.px(x, 13, Math.floor(x / 4) % 2 ? idx(GR, 1.4) : idx(HA, 3.6)); }
    planks(img, 0, W, 14, 27, 2.6, { seed: 9 }); for (let x = 0; x < W; x += 8) for (let y = 14; y < 27; y++) img.px(x, y, WD[1]);
    T((x0, role) => { rc(img, x0 + 6, 18, 4, 3, (i, j) => IR[j === 0 ? 4 : 2]); img.px(x0 + 7, 20, IR[0]); // a hasp
      if (role === 'w' || role === 's') { post(img, 0, 14, 28, 3, 2.4, IR); } if (role === 'e' || role === 's') post(img, W - 3, 14, 28, 3, 2.4, IR); });
  }));
  // 16. a row of small casks, each on its end with three iron hoops, a board laid across their heads for the walking row; the gaps between the bellies are dark
  K.push(mk('cask_row', 'Casks standing under a head board', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 3, [], WD); for (let y = 3; y < 30; y++) for (let x = 0; x < W; x++) img.px(x, y, DP[0]);
    T((x0) => { for (let y = 3; y < 30; y++) { const f = (y - 3) / 26, hw = 5.4 + 2.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, f))) , ex = Math.round(hw);
        for (let i = 8 - ex; i < 8 + ex; i++) { const u = (i - 8 + ex) / (2 * ex), stave = (i % 3 === 0); let t = 2.8 + (u > 0.75 ? 1 : u < 0.2 ? -1.2 : 0) + (stave ? -0.5 : 0) + (y > 26 ? -0.8 : 0); img.px(x0 + i, y, idx(WD, t)); } }
      for (const hy of [8, 16, 25]) { const f = (hy - 3) / 26, ex = Math.round(5.4 + 2.6 * Math.sin(Math.PI * f)); for (let i = 8 - ex; i < 8 + ex; i++) { img.px(x0 + i, hy, IR[i > 8 ? 4 : 2]); img.px(x0 + i, hy + 1, IR[1]); } } });
    slab(img, n, [3.8, 3.4, 2.8], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let x = 0; x < W; x++) if (x % 16 === 4 || x % 16 === 12) img.px(x, 1, IR[4]);
  }));
  // 17. two crates stacked: a lathed crate under a top crate, corner posts, slats with gaps showing dark, rope handles cut through the ends
  K.push(mk('crate_stack', 'Slatted crates stacked two high', 30, OL, (img, n, W, T) => {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) img.px(x, y, DP[1]);
    for (let [y0, y1] of [[0, 14], [15, 30]]) { for (let y = y0; y < y1; y++) { const j = y - y0; for (let x = 0; x < W; x++) { const slat = (j % 4) < 3, post = x % 16 < 2 || x % 16 > 13; let t = 3 + (hash(x >> 3, j >> 2, y0 + 3) - 0.5) * 0.9 + (j % 4 === 0 ? 0.6 : 0); if (post) t = x % 16 > 13 ? 3.8 : 1.8; if (!slat && !post) { img.px(x, y, DP[0]); continue; } if (j === 0 && y0 === 0) t = 4; img.px(x, y, idx(WD, t)); } } }
    T((x0) => { for (const y of [4, 19]) { rc(img, x0 + 5, y, 6, 3, (i, j) => (i === 0 || i === 5 || j === 0 ? WD[0] : DP[0])); } for (const y of [2, 7, 17, 22]) { nail(img, x0 + 1, y, IR, 4); } });
    fillR(img, 0, W, 14, [0.4], WD); fillR(img, 0, W, 0, [4.4], WD);
  }));
  // 18. a woodpile stacked end-on: split logs with their rings showing, two staggered rows, bark rims, the dark between them; a split log lies along the top as the walking row
  K.push(mk('woodpile_ends', 'Woodpile, log ends over a laid log', 26, OL, (img, n, W, T) => {
    for (let y = 3; y < 26; y++) for (let x = 0; x < W; x++) img.px(x, y, DP[0]);
    fillR(img, 0, W, 0, [3.4, 3, 2.6], BK); for (let x = 0; x < W; x++) if (hash(x >> 2, 1, 4) < 0.3) img.px(x, 1, BK[1]); fillR(img, 0, W, 0, [4.6], BK);
    for (const [y0, off] of [[3, 0], [11, 4], [19, 0]]) for (let c = -1; c < W / 8 + 1; c++) { const cx = c * 8 + off + 4, cy = y0 + 4; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 4.3) continue; const X = cx + i, Y = cy + j; if (X < 0 || X >= W || Y >= 26) continue; const ring = Math.floor(d), hh = hash(c, y0, 3); let t = d > 3.4 ? 1.4 : d > 2.6 ? 3 : ring % 2 ? 3.8 : 3.2; t += (i > 1 ? 0.6 : 0) + (hh < 0.3 ? -0.4 : 0); if (d < 0.9) t = 2; img.px(X, Y, idx(d > 3.4 ? BK : WD, d > 3.4 ? 2.2 : t)); } if (hash(c, y0, 6) < 0.4) for (let k = 0; k < 4; k++) img.px(cx + 1 + k, cy, WD[1]); }
    fillR(img, 0, W, 0, [4.6, 3.4], BK);
  }));
  // 19. the lip of the forge hood: a coping of sooted stone, three corbelled courses of black brick stepping out, an iron bearer bar riveted under them, the sooty throat dark beneath
  K.push(mk('forge_hood_lip', 'Forge hood lip: corbelled sooted brick', 28, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.6, 1.8], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1.4 : 0));
    for (const [y0, a] of [[4, 0], [9, 1], [14, 2]]) for (let y = y0; y < y0 + 5; y++) for (let x = 0; x < W; x++) { const jx = (x + (y0 % 2 ? 4 : 0)) % 8 === 0, jy = y === y0 + 4; img.px(x, y, jx || jy ? idx(EA, 0.4) : idx(EA, 2.4 + (hash((x + (y0 % 2 ? 4 : 0)) >> 3, y0, 3) - 0.5) * 1.2 + (y === y0 ? 0.6 : 0) - a * 0.3)); }
    for (let x = 0; x < W; x++) { img.px(x, 19, IR[4]); img.px(x, 20, IR[3]); img.px(x, 21, IR[2]); img.px(x, 22, IR[1]); }
    for (let y = 23; y < 28; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(DP, 1 - (y - 23) * 0.1 - (hash(x >> 2, y, 5) < 0.1 ? 1 : 0)));
    T((x0) => { nail(img, x0 + 3, 20, IR, 5); nail(img, x0 + 11, 20, IR, 5); for (let y = 5; y < 18; y++) img.px(x0 + 8, y, idx(DP, 1)); }); // soot running down a joint
  }));
  // 20. a tie beam across a yard: squared oak with chamfers and stops, peg holes, a carpenter's assembly mark, resting on a stone corbel at each end
  K.push(mk('beam_over_yard', 'Tie beam with peg holes on stone corbels', 20, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 3.8, 3.2, 2.8, 2.8, 2.6, 2.4, 2, 1.4, 1], WD);
    for (let j = 1; j < 9; j++) for (let x = 0; x < W; x++) if (hash((x / 7) | 0, j, 11) < 0.15) img.px(x, j, idx(WD, 2));
    T((x0, role, t) => { img.px(x0 + 4, 4, WD[0]); img.px(x0 + 5, 4, WD[1]); img.px(x0 + 12, 6, WD[0]); img.px(x0 + 13, 6, WD[1]); if (t === 0 || n === 1) { for (const [a, b] of [[8, 3], [10, 3]]) for (let k = 0; k < 4; k++) img.px(x0 + a, b + k, WD[0]); } });
    if (n >= 2) for (let k = 0; k < 3; k++) img.px(W - 12 + k * 2, 3 + (k & 1), WD[0]); // the mark: three strokes
    T((x0, role) => { if (role === 'w' || role === 's') { for (let [y0, w] of [[10, 5], [14, 7], [18, 9]]) { const d = y0 === 10 ? 0 : 0; blocksCorbel(img, 0, y0, w, y0 === 18 ? 2 : 4); } } if (role === 'e' || role === 's') { for (let [y0, w] of [[10, 5], [14, 7], [18, 9]]) blocksCorbel(img, W - w, y0, w, y0 === 18 ? 2 : 4); } });
  }));
  return K;
}
const blocksCorbel = (img, x, y, w, h) => { rc(img, x, y, w, h, (i, j) => idx(ST, 3.4 + (j === 0 ? 1 : j === h - 1 ? -1.2 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0))); };
