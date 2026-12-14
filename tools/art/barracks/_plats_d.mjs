// Barracks ledges, part D: ten hung on iron chains (the room draws them down to the eye plates at each end), rope or iron straps.
//  bkp_chain_swing_plank | bkp_hoist_platform | bkp_loft_trap_ladder_step | bkp_rope_bridge_gap | bkp_chain_gallery | bkp_beam_crane_board | bkp_water_tower_gantry | bkp_bracket_shelf | bkp_gate_beam_walk | bkp_scaffold_plank
import { mk, fillR, rc, idx, hash, cut, boardsH, postV, plate, bolt, strapH, ropeV, brace, eyes, C, S, D, O, I, ROPE, E, OLW, OLI, OLS } from './_plats_kit.mjs';

const deck = (img, W, h = 5, seed = 70) => boardsH(img, 0, W, 0, h, D, 3, { bh: h, seed, dt: true });
// a wheel seen face-on: rim, spokes dark, a hub (the sheave of a pulley or a valve wheel)
function wheel(img, cx, cy, r, R = I) { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > r + 0.4) continue; const rim = d > r - 1.2, hub = d < 1.6, spoke = Math.abs(i) < 1 || Math.abs(j) < 1; img.px(cx + i, cy + j, rim ? idx(R, (i - j) > r * 0.6 ? 4 : 3) : hub ? idx(R, 4) : spoke ? idx(R, 2) : idx(R, 0)); } }

export function partD() {
  const K = [];
  // 1. a swing plank: one deal plank 6 thick on two chains, iron cleats under each end, the whole thing short
  K.push(C('bkp_chain_swing_plank', 'Chain-hung swing plank with end cleats', 11, OLW, (img, n, W, T) => {
    deck(img, W, 7, 71); eyes(img, W, 1); for (const x of [2, W - 6]) plate(img, x, 7, 4, 3);
  }));
  // 2. a hay-loft hoist platform: a deck on a bearer, at its east end an iron pulley block on a shackle with its sheave and a rope tail falling blunt
  K.push(C('bkp_hoist_platform', 'Chain-hung hoist platform with a pulley block', 28, OLW, (img, n, W, T) => {
    deck(img, W, 6, 72); for (let x = 0; x < W; x++) { img.px(x, 6, idx(O, 0)); for (let j = 7; j < 11; j++) img.px(x, j, idx(O, j === 7 ? 4 : j === 10 ? 2 : 3)); } eyes(img, W, 1);
    const px = W - 12; plate(img, px + 3, 11, 2, 3); rc(img, px, 14, 9, 8, (i, j) => I[(i === 0 || j === 7) ? 1 : (i === 8 || j === 0) ? 4 : 2]); wheel(img, px + 4, 18, 3, I); ropeV(img, px + 4, 22, 28, 2);
  }));
  // 3. a trap landing with a rope ladder: a deck round a trap frame, and under its middle tile two ropes drop 34 with rungs of deal every 10, the ends blunt
  K.push(C('bkp_loft_trap_ladder_step', 'Chain-hung trap landing with a rope ladder', 46, OLW, (img, n, W, T) => {
    deck(img, W, 6, 73); fillR(img, 0, W, 6, [1], O); fillR(img, 0, W, 7, [4, 3, 2], O); eyes(img, W, 1);
    T((x0, role) => { if (role === 'c' || role === 's') { for (const dx of [3, 11]) ropeV(img, x0 + dx, 10, 45, 2); for (let k = 0; k < 4; k++) { const y = 14 + k * 10; rc(img, x0 + 2, y, 12, 3, (i, j) => idx(D, j === 0 ? 4 : j === 2 ? 1 : 3)); } } });
  }));
  // 4. a rope-bridge span: a deck of planks 4 thick on two straight hemp bearers, short drop-ropes every 8 with knots, eye plates at the ends
  K.push(C('bkp_rope_bridge_gap', 'Rope-hung plank span on hemp bearers', 18, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 4, D, 3, { bh: 4, seed: 74, dt: true }); for (let x = 0; x < W; x += 8) for (let y = 0; y < 4; y++) img.px(x, y, idx(D, 1));
    for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) img.px(x, 9 + j, idx(ROPE, j === 0 ? 3 : j === 1 ? 2 : 1 + (x >> 1) % 2));
    for (let x = 2; x < W; x += 8) for (let y = 4; y < 9; y++) { img.px(x, y, idx(ROPE, 3)); img.px(x + 1, y, idx(ROPE, 1)); }
    for (let x = 2; x < W; x += 8) rc(img, x - 1, 12, 4, 3, (i, j) => idx(ROPE, j === 0 ? 4 : 2)); eyes(img, W, 0);
  }));
  // 5. a chain gallery: a deck on a deep fascia crossed by one iron-pinned brace per tile, and a lamp hook under it (a plain iron J, blunt)
  K.push(C('bkp_chain_gallery', 'Chain-hung gallery deck with a braced fascia', 24, OLW, (img, n, W, T) => {
    deck(img, W, 6, 75); for (let y = 6; y < 16; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, y === 6 ? 1 : y === 7 ? 4 : y === 15 ? 1 : 3)); eyes(img, W, 1);
    T((x0, role) => { brace(img, x0 + 3, 8, x0 + 11, 12, 3, D, 4); bolt(img, x0 + 2, 10, I, 5); bolt(img, x0 + 12, 13, I, 5); if (role === 'c' || role === 's') { for (let y = 16; y < 21; y++) { img.px(x0 + 7, y, idx(I, 3)); img.px(x0 + 8, y, idx(I, 4)); } for (let i = 0; i < 4; i++) { img.px(x0 + 7 + (i > 1 ? 1 : 0) - (i === 0 ? 1 : 0) + 0, 21 + (i > 1 ? 0 : 0), idx(I, 3)); } img.px(x0 + 6, 21, I[3]); img.px(x0 + 6, 20, I[4]); } });
  }));
  // 6. a crane board: a plank deck over a heavy crane beam strapped in iron, the sheave wheel of its pulley under the middle tile
  K.push(C('bkp_beam_crane_board', 'Chain-hung board on a crane beam and pulley wheel', 28, OLW, (img, n, W, T) => {
    deck(img, W, 5, 76); for (let y = 5; y < 13; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, y === 5 ? 1 : y === 6 ? 4 : y === 12 ? 1 : 3 + (hash(x >> 3, y >> 1, 77) < 0.1 ? -1 : 0))); eyes(img, W, 1);
    T((x0, role) => { strapH(img, x0 + 2, x0 + 4, 6, 6, 3); strapH(img, x0 + 12, x0 + 14, 6, 6, 3); if (role === 'c' || role === 's') { plate(img, x0 + 7, 13, 2, 3); wheel(img, x0 + 8, 20, 4, I); } });
  }));
  // 7. a water-tower gantry: a plank deck on two hangers, under it an iron pipe 5 thick shaded as a cylinder with a flange collar every tile, and a valve wheel under the middle
  K.push(C('bkp_water_tower_gantry', 'Chain-hung gantry deck over a water pipe and valve wheel', 30, OLW, (img, n, W, T) => {
    deck(img, W, 6, 78); fillR(img, 0, W, 6, [1], O); eyes(img, W, 1);
    for (let y = 9; y < 15; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(I, [4, 4, 3, 3, 2, 1][y - 9]));
    T((x0, role) => { plate(img, x0 + 2, 7, 3, 3); plate(img, x0 + 11, 7, 3, 3); rc(img, x0 + 7, 8, 3, 8, (i, j) => I[i === 0 ? 1 : i === 2 ? 4 : 3]); if (role === 'c' || role === 's') { rc(img, x0 + 8, 16, 2, 5, I[2]); wheel(img, x0 + 9, 25, 4, I); } });
  }));
  // 8. a bracket shelf: a deal shelf 4 thick on two chains, with an iron strap bracket hanging from under it 10 long, bolted, every tile
  K.push(C('bkp_bracket_shelf', 'Chain-hung shelf with iron strap brackets', 20, OLW, (img, n, W, T) => {
    deck(img, W, 5, 79); eyes(img, W, 1);
    T((x0) => { rc(img, x0 + 6, 5, 4, 11, (i, j) => I[j === 10 ? 1 : i === 0 ? 2 : i === 3 ? 4 : 3]); rc(img, x0 + 5, 14, 6, 3, (i, j) => I[j === 2 ? 1 : i === 5 ? 4 : 3]); bolt(img, x0 + 7, 7, I, 5); bolt(img, x0 + 7, 11, I, 5); });
  }));
  // 9. a gate-beam walk: a pale deck over a round-edged oak beam 11 deep held in an iron stirrup (a U of strap) at each tile, bolted through
  K.push(C('bkp_gate_beam_walk', 'Chain-hung gate beam in iron stirrups', 24, OLW, (img, n, W, T) => {
    deck(img, W, 3, 80); for (let y = 3; y < 15; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(O, [1, 4, 4, 3, 3, 3, 3, 3, 2, 2, 1, 0][y - 3] + (hash(x >> 2, y >> 1, 81) < 0.1 ? -1 : 0))); eyes(img, W, 0);
    T((x0) => { for (const dx of [4, 10]) for (let y = 3; y < 16; y++) { img.px(x0 + dx, y, idx(I, 2)); img.px(x0 + dx + 1, y, idx(I, 4)); } for (let x = 4; x < 12; x++) { img.px(x0 + x, 15, idx(I, 3)); img.px(x0 + x, 16, idx(I, 1)); } bolt(img, x0 + 6, 8, I, 5); });
    cut(img, (x, y) => y === 14 && (x === 0 || x === W - 1));
  }));
  // 10. a scaffold plank: a thin board 4 thick lashed with hemp at both ends round the chain eye, the rope tails hanging 6 blunt
  K.push(C('bkp_scaffold_plank', 'Chain-hung scaffold plank with lashings and rope tails', 14, OLW, (img, n, W, T) => {
    boardsH(img, 0, W, 0, 4, D, 3, { bh: 4, seed: 82, dt: true }); eyes(img, W, 0);
    for (const x of [1, W - 5]) { for (let y = 0; y < 5; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, idx(ROPE, (i + y) % 2 ? 3 : 1)); ropeV(img, x + 1, 5, 12, 2); }
    for (let y = 4; y < 6; y++) for (let x = 6; x < W - 6; x++) img.px(x, y, idx(O, y === 4 ? 2 : 1));
  }));
  return K;
}
