// Gallowswood ledges, part C: roofs, carts and works (roof_turf | roof_shingle | leanto_boughs | tent_ridge | wagon_wrecked | sacks_on_pallet | stockade_walk | ferry_deck | gibbet_arm | watch_platform_lashed).
import { mk, rc, idx, hash, BK, WD, GR, LF, EA, ST, IR, WT, GL, MS, WX, HL, VG, OL, cylT, cylBand, tubeI, postI, rope, wrapBand, moss, boards } from './_plats_kit.mjs';

export function partC() {
  const K = [];
  // 21. the eave of a turf roof: grass over sods with roots, a layer of birch bark under them, round rafter ends under the overhang
  K.push(mk('roof_turf', 'Turf roof eave over birch bark and rafter ends', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { for (let j = 0; j < 11; j++) { let R = EA, tn; if (j === 0) { R = GR; tn = 2.6; } else if (j < 3) { R = GR; tn = 2.2 - j * 0.4 + (hash(x >> 1, j, 3) < 0.3 ? 0.6 : 0); } else { tn = 2.9 - (j > 7 ? 0.8 : 0) + (hash(x >> 2, j >> 1, 4) < 0.22 ? -0.6 : 0) + ((x * 5 + j * 3) % 11 === 0 && j > 3 ? -0.9 : 0); } img.px(x, j, idx(R, tn)); }
      const fr = 11 + Math.round(hash(x >> 1, 2, 7) * 2); for (let j = 11; j < fr + 1; j++) img.px(x, j, idx(GR, 1.6 - (j - 11) * 0.3));
      for (let j = 12; j < 15; j++) img.px(x, j, idx(ST, j === 12 ? 4.4 : j === 13 ? 3.4 : 2)); }
    T((x0, role, t) => { const cx = x0 + 8, cy = 19; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 4.4) continue; const ring = Math.floor(d * 0.9); img.px(cx + i, cy + j, d > 3.5 ? idx(BK, 1.6) : d < 0.9 ? idx(WD, 1.2) : idx(WD, 3.1 - (ring % 2 ? 0.8 : 0) + ((i - j) > 0 ? 0.3 : 0))); } });
  }));
  // 22. a shingled eave: ridge board, courses of cleft shingles laid in running bond, rafter tails under the verge
  K.push(mk('roof_shingle', 'Shingled eave with rafter tails', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) img.px(x, j, idx(WD, [3.4, 2.8, 1.6][j] + (hash(x >> 3, j, 3) < 0.2 ? -0.4 : 0)));
    for (let c = 0; c < 3; c++) { const y0 = 3 + c * 5, off = c % 2 ? 4 : 0; for (let x = 0; x < W; x++) { const lx = (x + off) % 8, sh = Math.floor((x + off) / 8), hv = hash(sh, c, 5);
        for (let j = 0; j < 5; j++) { let tn = 2.2 + (hv - 0.5) * 0.8 + (j === 0 ? 0.7 : 0) - (j === 4 ? 1.3 : 0) + (lx === 7 ? -1.2 : lx === 6 ? 0.4 : 0); if (hv > 0.86 && j > 1 && j < 4) tn -= 0.9; img.px(x, y0 + j, idx(WD, tn)); } } }
    for (let x = 0; x < W; x++) for (let j = 18; j < 22; j++) img.px(x, j, idx(LF, 0));
    for (let x = 0; x < W; x++) { const rx = x % 8; if (rx < 4) for (let j = 18; j < 22; j++) img.px(x, j, idx(WD, rx === 3 ? 2.6 : rx === 0 ? 1.2 : 1.9 + (j === 18 ? 0.8 : 0))); }
    T((x0, role, t) => { if (t % 2 === 1) moss(img, x0 + 6, 8, 6); });
  }));
  // 23. a lean-to of boughs: fir boughs lapped over crossing poles, the poles lashed, forked posts at the ends
  K.push(mk('leanto_boughs', 'Lean-to roof of boughs on lashed poles', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { const g = hash(x >> 1, j, 6), tn = 1.5 + (j < 2 ? 0.7 : 0) + (g < 0.3 ? -0.8 : g > 0.75 ? 0.9 : 0) + ((x + j * 2) % 6 < 2 ? 0.5 : 0) - (j > 5 ? 0.5 : 0); img.px(x, j, idx(GR, tn - 0.2)); }
    cylBand(img, 0, W, 8, 5, BK, 2.6, { seed: 3, fur: 0.4 });
    T((x0, role, t) => { for (let k = 0; k < 5; k++) { const bx = x0 + 1 + k * 3 + (t % 2), len = 5 + ((k + t) % 3) * 2; for (let j = 0; j < len; j++) { img.px(bx, 13 + j, idx(GR, 1.4 + (j === len - 1 ? -0.4 : 0.1))); img.px(bx + 1, 13 + j, idx(GR, 1 + (j % 3 === 0 ? 0.6 : 0))); } }
      wrapBand(img, x0 + 6, 8, 3, 5, WD, 2.4);
      if (role === 'w' || role === 'e' || role === 's') { const px = role === 'e' ? x0 + 9 : x0 + 3; postI(img, px, 12, 24, 4, BK, 2.8, { grain: true, seed: 3 }); rc(img, px - 1, 24, 6, 2, (i, j) => idx(EA, j === 0 ? 2 : 1)); img.px(px - 1, 12, idx(BK, 3)); img.px(px + 4, 12, idx(BK, 3.6)); }
      if (role === 's') postI(img, x0 + 10, 12, 24, 4, BK, 2.8, { grain: true, seed: 5 }); });
  }));
  // 24. a canvas tent's ridge: the ridge pole with the cloth over it in vertical folds, a toggle and a guy loop at every tile edge
  K.push(mk('tent_ridge', 'Poachers\' tent: ridge pole and hanging canvas folds', 24, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 5, WD, 2.2, { seed: 4, fur: 0.3, hi: null });
    for (let x = 0; x < W; x++) for (let j = 5; j < 24; j++) { const f = (x + 3) % 8; let tn = f < 1 ? 0.8 : f < 3 ? 2.2 : f < 6 ? 3.6 : f < 7 ? 4.6 : 3; if (j < 7) tn -= 0.6; img.px(x, j, idx(ST, tn)); }
    for (let x = 0; x < W; x++) { const f = (x + 3) % 8; for (let j = 5; j < 24; j++) if (f >= 3 && f < 6) { const lit = f === 5 ? 1 : 0; img.px(x, j, idx(WX, 0 - (j > 18 ? 0.6 : 0) + (lit ? 0.5 : -0.3) - (j < 7 ? 0.6 : 0))); } }
    for (let x = 0; x < W; x++) { img.px(x, 21, idx(ST, 1.6)); img.px(x, 22, idx(ST, 2.4)); img.px(x, 23, idx(LF, 0.6)); }
    T((x0, role, t) => { for (let j = 3; j < 9; j++) { img.px(x0 + 14, j, idx(WD, j === 3 ? 3.6 : 2.2)); img.px(x0 + 15, j, idx(WD, 1.4)); } rc(img, x0 + 13, 9, 3, 2, idx(WD, 2.6)); for (let j = 11; j < 20; j++) img.px(x0 + 14, j, idx(WD, 1.6 + (j % 4 < 2 ? 0.7 : 0))); rc(img, x0 + 13, 20, 3, 2, (i, j) => idx(WD, j === 0 ? 3.4 : 1.6)); });
  }));
  // 25. the bed of a wrecked wagon: sideboards with an iron strap at each tile, a board stove in, the axle under with a hub and broken spokes
  K.push(mk('wagon_wrecked', 'Wrecked wagon bed, stove-in board, hub and axle', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 22; j++) { const b = j < 8 ? 0 : j < 15 ? 1 : 2, jt = j === 7 || j === 14; let tn = [3.1, 2.7, 2.3][b] + (j === 0 ? 0.6 : 0) - (jt ? 1.7 : 0) + (j === 8 || j === 15 ? 0.5 : 0) + (hash((x + b * 9) >> 3, j, 5) < 0.18 ? -0.5 : 0); if (j === 21) tn = 1; img.px(x, j, idx(WD, tn)); }
    T((x0, role, t) => { const bx = x0 + 6; for (let j = 0; j < 22; j++) for (let i = 0; i < 3; i++) img.px(bx + i, j, idx(IR, j === 0 ? 4 : i === 0 ? 1.6 : i === 2 ? 4 : 2.8 - (j > 17 ? 0.8 : 0))); img.px(bx + 1, 3, IR[5]); img.px(bx + 1, 11, IR[5]); for (let j = 22; j < 25; j++) img.px(bx + 1, j, idx(EA, 3 - (j - 22) * 0.5));
      if (t % 2 === 1) { for (let j = 8; j < 15; j++) for (let i = 1; i < 6; i++) img.px(x0 + 9 + i, j, i > 4 - (j % 3) ? idx(WD, 3.4) : idx(LF, 0.4)); for (let i = 0; i < 5; i++) img.px(x0 + 9 + i, 7, idx(WD, 0.6)); }
      cylBand(img, x0, x0 + 16, 22, 5, WD, 1.9, { seed: 4 + t, fur: 0.3, hi: null });
      if (role === 'c' || role === 's') { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const d = Math.hypot(i - 3.5, j - 3.5); if (d < 4.2) img.px(x0 + 4 + i, 22 + j - 1, d > 3.2 ? idx(IR, 3) : d < 1.4 ? idx(IR, 1) : idx(WD, 2.6 + (i > 4 ? 0.6 : -0.3))); }
        tubeI(img, x0 + 8, 29, x0 + 14, 29, 2, WD, 2.4, { cap: false }); tubeI(img, x0 + 4, 28, x0 + 1, 28, 2, WD, 2.4, { cap: false }); } });
  }));
  // 26. a pallet of sacks: tied sacks lying side by side, the pallet boards and two log blocks under them
  K.push(mk('sacks_on_pallet', 'Tied sacks on a pallet over log blocks', 28, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (let lx = 0; lx < 16; lx++) for (let j = 0; j < 12; j++) { const e = Math.min(lx, 15 - lx), r = j < 2 ? 1 : j > 9 ? 1 : 0; if (j > 0 && ((e < 1 && (j < 2 || j > 9)) || (e < 2 && j > 10))) continue; let tn = 0.5 + (j < 3 ? 0.7 : 0) - (j > 8 ? 0.7 : 0) + (lx > 10 ? 0.3 : 0) - (lx < 2 ? 0.4 : 0) + (hash((lx + t * 16) >> 1, (j + (lx >> 2) * 2) >> 1, 7) < 0.14 ? -0.5 : 0); img.px(x0 + lx, j, tn > 1.2 ? idx(WX, 1) : idx(WX, tn)); }
      for (let j = 1; j < 11; j++) { img.px(x0 + 13, j, idx(WX, -0.8)); img.px(x0 + 14, j, idx(WX, 0.6 + (j < 4 ? 0.5 : 0))); } for (let i = 0; i < 3; i++) img.px(x0 + 12 + i, 5, idx(WD, 2.2));
      for (let lx = 0; lx < 16; lx++) { img.px(x0 + lx, 12, idx(WD, 3.2)); img.px(x0 + lx, 13, idx(WD, 2.4)); img.px(x0 + lx, 14, idx(WD, 1.4)); }
      if (role === 'w' || role === 'e' || role === 's') for (const bx of role === 's' ? [1, 9] : role === 'w' ? [1] : [8]) for (let j = 15; j < 28; j++) for (let i = 0; i < 7; i++) { const e = Math.min(i, 6 - i); if (e === 0 && j > 24) continue; img.px(x0 + bx + i, j, idx(BK, j === 15 ? 3.5 : 2.4 + (i > 3 ? 0.6 : -0.4) - (j > 24 ? 0.8 : 0) + (hash(i, j >> 1, 2) < 0.2 ? -0.5 : 0))); } });
  }));
  // 27. a walkway behind a palisade: boards on a round beam, two stout posts at the ends driven in and chocked, a knee brace
  K.push(mk('stockade_walk', 'Stockade fighting-step: boards, beam, posts, brace', 40, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) img.px(x, j, idx(WD, [3.3, 2.9, 2.5, 2, 1.2][j] + (hash(x >> 3, j, 3) < 0.18 ? -0.5 : 0) + (x % 16 === 15 ? -1 : 0)));
    cylBand(img, 0, W, 5, 6, WD, 2.1, { seed: 3, fur: 0.4, hi: null });
    T((x0, role, t) => { for (let i = 0; i < 16; i += 8) { img.px(x0 + 3 + i, 1, IR[2]); img.px(x0 + 4 + i, 1, IR[4]); }
      if (role === 'w' || role === 'e' || role === 's') { const px = role === 'e' ? x0 + 8 : x0 + 3; postI(img, px, 5, 37, 5, BK, 2.9, { grain: true, seed: 6 }); for (let j = 37; j < 40; j++) for (let i = -2; i < 7; i++) img.px(px + i, j, idx(EA, j === 37 ? 2.4 : 1.2));
        for (const ci of [-2, 6]) for (let j = 33; j < 37; j++) img.px(px + ci, j, idx(ST, j === 33 ? 3.8 : 2.4));
        const dir = role === 'e' ? -1 : 1, bx = px + (role === 'e' ? 0 : 5); tubeI(img, bx, 25, bx + dir * 8, 12, 3, WD, 2.3, { k: 2, cap: false, minY: 11 }); }
      if (role === 's') { postI(img, x0 + 10, 5, 37, 5, BK, 2.9, { grain: true, seed: 8 }); for (let j = 37; j < 40; j++) for (let i = -2; i < 7; i++) img.px(x0 + 10 + i, j, idx(EA, j === 37 ? 2.4 : 1.2)); } });
  }));
  // 28. a ferry raft: deck boards, the round logs under them lashed with rope, the waterline cutting the logs, flat water bands below
  K.push(mk('ferry_deck', 'Ferry raft: deck, lashed logs, waterline', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) img.px(x, j, idx(WD, [3.2, 2.8, 2.2, 1.2][j] + (x % 14 === 13 ? -1.4 : 0) + (hash(x >> 3, j, 4) < 0.18 ? -0.5 : 0)));
    cylBand(img, 0, W, 4, 11, BK, 2.7, { seed: 5, fur: 0.6 });
    T((x0, role, t) => { wrapBand(img, x0 + 6, 4, 4, 9, WD, 2.6); for (let i = 0; i < 6; i++) img.px(x0 + 2 + i * 2, 1, idx(IR, 2.4)); });
    for (let x = 0; x < W; x++) for (let j = 12; j < 26; j++) { const r = j - 12; img.px(x, j, r === 0 ? idx(WT, 2.8) : r === 1 ? idx(MS, 0.4) : idx(WT, [1, 1.8, 0.8, 0.8, 1.5, 0.6, 1][(r - 2) % 7] - (j > 20 ? 0.3 : 0))); }
    for (let x = 0; x < W; x += 9) for (let i = 0; i < 4; i++) img.px(x + i, 16, idx(WT, 2.6));
  }));
  // 29. a gibbet's cross-arm: a heavy oak beam strapped with iron, the upright at its west end with a knee brace, an empty hook and chain at its east end
  K.push(mk('gibbet_arm', 'Gibbet arm: strapped beam, upright, brace, empty hook', 28, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 12; j++) { let tn = j === 0 ? 3.4 : j === 1 ? 2.9 : j < 9 ? 2.2 : j < 11 ? 1.5 : 0.8; if (j > 1 && j < 10 && hash((x + (j >> 2) * 5) >> 3, j, 6) < 0.2) tn -= 0.6; img.px(x, j, idx(WD, tn - 0.3)); }
    T((x0, role, t) => { if (role === 'w' || role === 's') { for (let j = 0; j < 28; j++) for (let i = 0; i < 10; i++) { const f = i / 9; img.px(x0 + i, j, idx(WD, (j === 0 ? 3.2 : f < 0.15 ? 1 : f < 0.5 ? 1.8 : f < 0.8 ? 2.4 : 2.9) - (j > 24 ? 0.6 : 0) - (hash(i, j >> 2, 3) < 0.15 ? 0.5 : 0))); } for (let j = 25; j < 28; j++) for (let i = -0; i < 14; i++) img.px(x0 + i, j, idx(EA, j === 25 ? 2.2 : 1));
          tubeI(img, x0 + 15, 15, x0 + 10, 24, 3, WD, 2.2, { k: 2, cap: false, minY: 12 }); }
      const bx = x0 + 3; for (let j = 0; j < 12; j++) for (let i = 0; i < 3; i++) img.px(bx + i, j, idx(IR, j === 0 ? 4 : i === 0 ? 1.6 : i === 2 ? 4 : 2.8)); img.px(bx + 1, 3, IR[5]); img.px(bx + 1, 8, IR[5]);
      if (role === 'e' || role === 's') { const hx = x0 + (role === 's' ? 12 : 9); for (let k = 0; k < 4; k++) { img.px(hx, 12 + k * 3, idx(IR, 3.6)); img.px(hx + 1, 13 + k * 3, idx(IR, 2.4)); img.px(hx, 14 + k * 3, idx(IR, 1.6)); } for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2.5); if (d > 1.7 && d < 3) img.px(hx - 2 + i, 24 + j - 3, idx(IR, 3 + (i > 2 && j < 3 ? 1.5 : 0) - (j > 3 ? 1 : 0))); } } });
  }));
  // 30. a watch platform of lashed poles: the deck of round poles, a bearer under it, uprights, rope lashings at the joints and a lashed brace
  K.push(mk('watch_platform_lashed', 'Watch platform: lashed poles, bearer, uprights', 36, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const px = x % 8; for (let j = 0; j < 7; j++) { if (j > 3 && (px === 0 || px === 7)) continue; if (j === 6 && (px < 2 || px > 5)) continue; img.px(x, j, idx(BK, 3.2 + (j === 0 ? 0.8 : 0) - (j > 4 ? 1.2 : 0) + (px > 4 ? 0.6 : px < 2 ? -0.6 : 0))); } }
    cylBand(img, 0, W, 7, 7, WD, 2.2, { seed: 7, fur: 0.4, hi: null });
    T((x0, role, t) => { const ux = x0 + 5; postI(img, ux, 14, 33, 6, BK, 2.7, { grain: true, seed: t + 2 }); for (let j = 33; j < 36; j++) for (let i = -2; i < 9; i++) img.px(ux + i, j, idx(EA, j === 33 ? 2.2 : 1.1));
      wrapBand(img, ux - 1, 6, 8, 5, WD, 2.9); wrapBand(img, ux - 1, 20, 8, 3, WD, 2.9);
      tubeI(img, ux + 6, 14, x0 + 15, 30, 3, WD, 2.0, { k: 2, cap: false, minY: 14 }); });
  }));
  return K;
}
