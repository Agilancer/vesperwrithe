// Gallowswood ledges, part B: stone, bank and bridges (boulder_shelf | riverbank_lip | stepping_stone | slate_slab | plank_bridge | plank_bridge_broken | log_bridge_lashed | mill_beam_banded | mill_flume_walk | mill_wheel_rim).
import { mk, rc, idx, hash, BK, WD, GR, LF, EA, ST, IR, WT, GL, WX, VG, OL, cylT, cylBand, tubeI, postI, rope, wrapBand, moss, boards } from './_plats_kit.mjs';

export function partB() {
  const K = [];
  // 11. a boulder the size of a cart, flat on top, shouldered at both ends, cracked, lichened, set in the soil
  K.push(mk('boulder_shelf', 'Boulder with a flat shoulder, cracked and lichened', 40, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), yb = 40 - (d < 6 ? Math.round(9 * Math.pow((6 - d) / 6, 1.6)) : 0);
      for (let j = 0; j < yb; j++) { const lit = j < 2 ? 2.4 : j < 4 ? 1.1 : 0, ct = hash((x + (j >> 1)) >> 3, j >> 3, 3); let tn = 3.5 + lit + (ct < 0.25 ? -0.6 : ct > 0.8 ? 0.5 : 0) - (j > yb - 5 ? 1.2 : 0) + (x > W - 7 ? 0.6 : 0) - (x < 5 ? 0.4 : 0); if (j >= 38) { img.px(x, j, idx(EA, 1.4)); continue; } img.px(x, j, idx(ST, tn)); } }
    T((x0, role, t) => { const cx = x0 + 3 + (t % 3) * 2; for (let k = 0; k < 14; k++) { const x = cx + Math.round(Math.sin(k * 0.9 + t) * 1.4) + (k > 6 ? 1 : 0); img.px(x, 6 + k * 2, idx(ST, 0.6)); img.px(x, 7 + k * 2, idx(ST, 0.8)); img.px(x + 1, 7 + k * 2, idx(ST, 4.4)); }
      const lx = x0 + 9 - (t % 2) * 4, ly = 14 + (t * 7) % 11; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j * 1.2); if (d > 3.2) continue; img.px(lx + i, ly + j, d > 2.3 ? idx(VG, 2) : (i + j) % 3 === 0 ? idx(GR, 3.4) : idx(GR, 2.4)); }
      if (t % 2 === 0 && role !== 'w' && role !== 'e') moss(img, x0 + 4, 1, 8); });
  }));
  // 12. the lip of a river bank: mud and grass over bands of clay, a blue clay seam, pebbles, root hairs, undercut and wet at the foot
  K.push(mk('riverbank_lip', 'River-bank lip: clay bands, roots, undercut', 28, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const yb = 28 - (hash(x >> 2, 3, 5) < 0.4 ? 2 : 0) - (x < 3 ? 3 - x : 0) - (x > W - 4 ? x - (W - 4) : 0);
      for (let j = 0; j < yb; j++) { const w1 = 4 + Math.round(1.2 * Math.sin(x * 0.4)), w2 = 11 + Math.round(1.6 * Math.sin(x * 0.3 + 2)), w3 = 17 + Math.round(1.4 * Math.sin(x * 0.35 + 4));
        let R = EA, tn; if (j === 0) tn = 3.4; else if (j < w1) tn = 2.8 + (j === 1 ? 0.4 : 0); else if (j < w2) tn = 2.2; else if (j < w3) { R = ST; tn = 2.7 - (j === w2 ? 0.7 : 0); } else tn = 3.1;
        if (j === w1 || j === w2) tn -= 0.8; if (j >= yb - 3) tn -= 1.1; if (j === yb - 4 && yb < 28) tn -= 0.4; img.px(x, j, idx(R, tn)); } }
    T((x0, role, t) => { for (let i = 1; i < 15; i += 2) { const g = 1 + Math.round(hash(i, t, 8) * 2); for (let j = 0; j < g; j++) img.px(x0 + i, 1 + j, idx(GR, 2.2 + (j === 0 ? 0.8 : 0) - j * 0.3)); }
      for (let q = 0; q < 2; q++) { const px = x0 + 3 + q * 8 + (t % 3), py = 9 + q * 3; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (!((i === 0 || i === 3) && (j === 0 || j === 2))) img.px(px + i, py + j, idx(ST, j === 0 ? 4.4 : j === 2 ? 1.6 : 3.2)); }
      const rx = x0 + 6 + (t % 4) * 2; for (let j = 0; j < 5; j++) img.px(rx, 22 + j - (t % 2), idx(WD, 1.6 - j * 0.1)); });
  }));
  // 13. a stepping stone: a flat river stone stood in the water, slime at its waterline, flat bands of water with glints
  K.push(mk('stepping_stone', 'Stepping stone in the shallows', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), ys = 15 - (d < 4 ? Math.round(5 * Math.pow((4 - d) / 4, 1.3)) : 0);
      for (let j = 0; j < 22; j++) { if (j < ys) { const tn = 4.2 + (j === 0 ? 1.8 : j < 3 ? 0.9 : 0) - (j > ys - 4 ? 1 : 0) + (hash(x >> 3, j >> 2, 6) < 0.2 ? -0.5 : 0) + (x > W - 6 ? 0.5 : 0); img.px(x, j, idx(ST, j === ys - 1 ? 1.6 : tn)); }
        else if (j === ys) img.px(x, j, idx(GR, 1.6)); else if (j >= 15) { const r = j - 15; img.px(x, j, r === 0 ? idx(WT, 2.8) : idx(WT, [1, 1.8, 0.8, 0.8, 1.5, 0.6][(r - 1) % 6] - (j > 18 ? 0.2 : 0))); } else img.px(x, j, idx(ST, 1.2 - (j - ys) * 0.1)); } }
    T((x0) => { for (let i = 0; i < 5; i++) img.px(x0 + 3 + i, 17, idx(WT, 2.6)); for (let i = 0; i < 4; i++) img.px(x0 + 10 + i, 20, idx(WT, 2.6)); });
  }));
  // 14. a slab of slate laid across two footing stones: layered edge, a chipped corner, the ends resting on rough blocks
  K.push(mk('slate_slab', 'Slate slab on two footing stones', 14, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { if (j > 0 && ((x < 2 && j > 3) || (x > W - 3 && j > 2))) continue; let tn = [5.6, 4.8, 4.2, 3.6, 3.1, 2.2][j] + (j > 0 && j < 5 && hash(x >> 3, j, 3) < 0.25 ? -0.5 : 0) + (x === W - 1 ? 0.5 : 0); if (j === 2 && (x >> 4) % 2 === 0 && x % 16 > 3 && x % 16 < 12) tn -= 1; img.px(x, j, idx(ST, tn)); }
    T((x0, role, t) => { if (role === 'w' || role === 's') for (let j = 6; j < 14; j++) for (let i = 0; i < (role === 's' ? 6 : 9); i++) img.px(x0 + 1 + i, j, idx(ST, 3 + (j === 6 ? 0.2 : 0) - (j > 11 ? 1 : 0) + (i > 5 ? 0.5 : 0) - (i === 0 ? 0.6 : 0)));
      if (role === 'e' || role === 's') for (let j = 6; j < 14; j++) for (let i = 0; i < (role === 's' ? 6 : 9); i++) img.px(x0 + (role === 's' ? 9 : 6) + i, j, idx(ST, 3 + (j === 6 ? 0.2 : 0) - (j > 11 ? 1 : 0) + (i > 5 ? 0.5 : 0) - (i === 0 ? 0.6 : 0)));
      if (role === 'w') for (let i = 0; i < 4; i++) img.px(x0 + 3 + i, 6, idx(GR, 2.4)); });
  }));
  // 15. a plank bridge: deck boards 15 wide across the span (a dark seam between), a round stringer under them lashed on, resting on stone sills at both ends
  K.push(mk('plank_bridge', 'Plank bridge on a stringer, stone sills', 22, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (let lx = 0; lx < 16; lx++) for (let j = 0; j < 5; j++) { let tn = [3.4, 3, 2.6, 2.2, 1.2][j] + (lx === 15 ? -1.8 : lx === 14 ? 0.5 : 0) + (hash((lx + t * 16) >> 2, j, 4) < 0.16 ? -0.5 : 0) + ((t % 2) * 0.4); if (lx === 0 && j > 0) tn -= 0.4; img.px(x0 + lx, j, idx(WD, tn)); }
      img.px(x0 + 3, 1, IR[2]); img.px(x0 + 4, 1, IR[4]); img.px(x0 + 11, 1, IR[2]); img.px(x0 + 12, 1, IR[4]); });
    cylBand(img, 0, W, 5, 8, WD, 2.2, { seed: 6, fur: 0.4, hi: null });
    T((x0, role, t) => { if (t % 2 === 0 || role === 's') wrapBand(img, x0 + 6, 5, 4, 8, WD, 3.4);
      if (role === 'w' || role === 's') for (let j = 12; j < 22; j++) for (let i = 0; i < (role === 's' ? 5 : 10); i++) img.px(x0 + i, j, idx(ST, 3 - (j > 18 ? 1 : 0) + (i > 6 ? 0.5 : 0) - (i === 0 ? 0.5 : 0) - (j === 12 ? -0.8 : 0)));
      if (role === 'e' || role === 's') for (let j = 12; j < 22; j++) for (let i = 0; i < (role === 's' ? 5 : 10); i++) img.px(x0 + 16 - 1 - i, j, idx(ST, 3 - (j > 18 ? 1 : 0) + (i < 3 ? 0.5 : 0) - (i === 9 ? 0.5 : 0) - (j === 12 ? -0.8 : 0))); });
  }));
  // 16. the same bridge storm-struck: two deck boards snapped and hanging by a nail, the stringer split, a rope end swinging
  K.push(mk('plank_bridge_broken', 'Plank bridge with snapped boards hanging', 26, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (let lx = 0; lx < 16; lx++) for (let j = 0; j < 5; j++) { let tn = [3.3, 2.9, 2.5, 2.1, 1.2][j] + (lx === 15 ? -1.8 : lx === 14 ? 0.5 : 0) + (hash((lx + t * 16) >> 2, j, 8) < 0.2 ? -0.6 : 0); if (t % 3 === 1 && lx < 3 && j > 0) tn = 1; img.px(x0 + lx, j, idx(WD, tn)); } });
    cylBand(img, 0, W, 5, 8, WD, 2, { seed: 9, fur: 0.5, hi: null });
    T((x0, role, t) => { if (role === 'm' || role === 'c') { for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) { const sx = x0 + 4 + i + (j > 5 ? 1 : 0) + (j > 8 ? 1 : 0); img.px(sx, 8 + j, idx(WD, j > 9 ? 3.4 : [2.8, 1.6, 2.4, 3][i] - (j > 6 ? 0.4 : 0))); } for (let i = 0; i < 4; i++) img.px(x0 + 6 + i, 19, idx(WD, 3.6)); img.px(x0 + 4, 7, IR[3]); img.px(x0 + 5, 7, IR[5]);
        for (let k = 0; k < 8; k++) img.px(x0 + 12 + (k > 4 ? 1 : 0), 8 + k, idx(WD, k % 2 ? 3.2 : 2.4)); }
      if (role === 'a' || role === 'c') for (let i = 0; i < 6; i++) { img.px(x0 + 3 + i, 6 + (i % 2), idx(WD, 0.4)); img.px(x0 + 4 + i, 7, idx(WD, 3.8)); }
      if (role === 'w' || role === 's') for (let j = 8; j < 26; j++) for (let i = 0; i < (role === 's' ? 5 : 11); i++) img.px(x0 + i, j, idx(ST, 3 - (j > 22 ? 1 : 0) + (i > 7 ? 0.5 : 0) - (i === 0 ? 0.6 : 0)));
      if (role === 'e' || role === 's') for (let j = 8; j < 26; j++) for (let i = 0; i < (role === 's' ? 5 : 11); i++) img.px(x0 + 15 - i, j, idx(ST, 3 - (j > 22 ? 1 : 0) + (i < 3 ? 0.5 : 0) - (i === 10 ? 0.6 : 0))); });
  }));
  // 17. two logs lashed one on the other: the top bark-dark, the lower peeking out stepped back, cross lashings of rope round both, earth heaped at the ends
  K.push(mk('log_bridge_lashed', 'Two logs lashed, earth heaped at the ends', 26, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 14, BK, 3, { seed: 12, fur: 0.7 });
    cylBand(img, 3, W - 3, 12, 12, BK, 2.2, { seed: 14, fur: 0.6, bot: (x) => 12 });
    T((x0, role, t) => { wrapBand(img, x0 + 6, 1, 4, 22, WD, 2.6);
      if (role === 'w' || role === 's') for (let j = 14; j < 26; j++) for (let i = 0; i < 8; i++) { const e = i < 8 - Math.round((j - 14) * 0.2); if (e) img.px(x0 + i, j, idx(EA, 2 - (j > 22 ? 0.8 : 0) + (hash(i, j, 3) < 0.2 ? 0.6 : 0))); }
      if (role === 'e' || role === 's') for (let j = 14; j < 26; j++) for (let i = 0; i < 8; i++) { const e = i < 8 - Math.round((j - 14) * 0.2); if (e) img.px(x0 + 15 - i, j, idx(EA, 2 - (j > 22 ? 0.8 : 0) + (hash(i, j, 3) < 0.2 ? 0.6 : 0))); } });
  }));
  // 18. a mill beam of oak, hewn square, iron-banded at every tile, bolts, rust running from the bands
  K.push(mk('mill_beam_banded', 'Hewn oak mill beam with iron bands', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 18; j++) { let tn = j === 0 ? 3.8 : j === 1 ? 3.2 : j < 14 ? 2.3 + (j > 9 ? -0.3 : 0) : j < 17 ? 1.7 : 1; if (j > 1 && j < 16 && hash((x + (j >> 2) * 5) >> 3, j, 6) < 0.18) tn -= 0.7; if (j > 1 && j < 16 && (j * 3 + 1) % 7 === 0 && hash(x >> 3, j, 8) < 0.5) tn += 0.4; img.px(x, j, idx(WD, tn)); }
    T((x0, role, t) => { const bx = x0 + 5; for (let j = 0; j < 18; j++) for (let i = 0; i < 5; i++) img.px(bx + i, j, j === 0 ? idx(IR, 4.2) : idx(IR, i === 0 ? 1.8 : i === 4 ? 4.4 : 3 - (j > 14 ? 1 : 0)));
      for (const y of [3, 12]) { img.px(bx + 1, y, IR[5]); img.px(bx + 2, y, IR[4]); img.px(bx + 1, y + 1, IR[1]); img.px(bx + 3, y, IR[5]); }
      for (let j = 18; j < 22; j++) img.px(bx + 1 + (t % 2) * 2, j, idx(EA, 2.4 - (j - 18) * 0.3));
      if (role === 'e' || role === 's') for (let j = 1; j < 18; j++) img.px(x0 + 15, j, idx(WD, 4.2 - (j > 12 ? 1.4 : 0))); });
  }));
  // 19. a timber flume carrying the leat: a walking board on its top rail, upright boards below stained green and black, a sill beam, leaks
  K.push(mk('mill_flume_walk', 'Mill flume: walking board over a stained trough', 34, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) { const tn = [3.5, 3, 2.7, 2.3, 1.2][j] + (hash(x >> 3, j, 4) < 0.18 ? -0.5 : 0); img.px(x, j, idx(WD, tn)); }
    for (let x = 0; x < W; x++) for (let j = 5; j < 29; j++) { const b = x % 5, tn = (b === 4 ? 0.6 : b === 3 ? 2.6 : b === 0 ? 1.6 : 2.2) - (j > 24 ? 0.4 : 0) + (j === 5 ? 0.5 : 0); img.px(x, j, idx(WD, tn)); }
    for (let x = 0; x < W; x++) for (let j = 29; j < 34; j++) img.px(x, j, idx(WD, [3.2, 2.6, 2.2, 1.6, 0.8][j - 29]));
    T((x0, role, t) => { const sx = x0 + 3 + (t % 3) * 3; for (let j = 6; j < 26; j++) { img.px(sx, j, idx(GR, j < 14 ? 1.2 : 1.6)); img.px(sx + 1, j, idx(LF, 1)); if (j % 7 < 4) img.px(sx + 2, j, idx(GR, 1.4)); }
      for (let j = 0; j < 4; j++) img.px(x0 + 12, 30 + j, idx(IR, j === 0 ? 4.4 : 2.4)); img.px(x0 + 11, 5, IR[2]); img.px(x0 + 12, 5, IR[4]);
      if (t % 2 === 1) for (let j = 14; j < 29; j++) { img.px(x0 + 9, j, idx(LF, 0.6)); } img.px(x0 + 9, 29, idx(GL, 3)); });
  }));
  // 20. a length of mill-wheel rim: the paddle board on top, an outer shroud, oak spokes running down between two iron-bound felloes
  K.push(mk('mill_wheel_rim', 'Mill-wheel rim: board, shrouds, spokes', 36, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) img.px(x, j, idx(WD, [3.4, 3, 2.4, 1.4][j] + (hash(x >> 3, j, 2) < 0.18 ? -0.5 : 0)));
    for (let x = 0; x < W; x++) for (let j = 4; j < 11; j++) img.px(x, j, idx(WD, j === 4 ? 3.4 : j > 8 ? 1.6 : 2.6 + (hash(x >> 2, j, 3) < 0.15 ? -0.5 : 0)));
    for (let x = 0; x < W; x++) for (let j = 28; j < 36; j++) img.px(x, j, idx(WD, j === 28 ? 3.2 : j > 33 ? 0.8 : 2.2 + (hash(x >> 2, j, 7) < 0.15 ? -0.5 : 0)));
    T((x0, role, t) => { const lean = [0, 1, -1][t % 3]; tubeI(img, x0 + 8, 10, x0 + 8 + lean, 29, 5, WD, 2.5, { k: 2.4, f: (x, y, u, tt, tone) => tone - (hash(x, y >> 2, t) < 0.12 ? 0.6 : 0) });
      for (const y of [6, 31]) { img.px(x0 + 3, y, IR[3]); img.px(x0 + 4, y, IR[5]); img.px(x0 + 12, y, IR[3]); img.px(x0 + 13, y, IR[5]); }
      for (let i = 0; i < 16; i++) img.px(x0 + i, 33, idx(IR, 2 + (i % 8 === 0 ? 1 : 0))); });
  }));
  return K;
}
