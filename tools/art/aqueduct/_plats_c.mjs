// The Aqueduct's ledges, part C (8 standing in iron and works, plus two more): truss_grating | rusted_girder | sluice_head | pipe_run | pump_top | cistern_rim | paddle_boards | windlass_deck | trap_lid | tiered_cornice
import { mk, slab, fillR, rc, gl, idx, hash, ST, DP, WT, MS, IC, GR, WX, MB, IR, WD, BK, RU, RG, VG, TOPS, joint, wband, bolt, moss, drip, cylH, cylV } from './_plats_kit.mjs';
export function partC() {
  const K = [];
  // 1. a walkway of grating on an angle-iron edge, braced beneath by a zigzag truss of flat bar
  K.push(mk('truss_grating', 'Grating walk on a zigzag truss', 13, IR[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4.2, 3.2, 2.2, 1.2], IR);
    for (let x = 0; x < W; x++) if (x % 4 < 2 && x % 16 !== 15) img.px(x, 2, IR[1]);
    T((x0, role, t) => { for (const [xa, dir] of [[0, 1], [8, -1]]) for (let k = 0; k < 8; k++) { const x = x0 + xa + k, y = dir > 0 ? 5 + k : 12 - k; img.px(x, y, IR[3]); img.px(x, y + (dir > 0 ? -1 : 1) * 0, IR[3]); img.px(x + 1, y, IR[1]); }
      bolt(img, x0 + 6, 6, IR, 3.8); if (t % 2) for (let j = 0; j < 4; j++) img.px(x0 + 6, 8 + j, idx(RU, 1)); });
    for (let x = 0; x < W; x += 16) { img.px(x, 5, IR[4]); img.px(x, 6, IR[2]); }
  }));
  // 2. a girder lying on its side, as seen from the water: top flange, web with rivet rows and stiffeners, bottom flange, rust bleeding from the rivets
  K.push(mk('rusted_girder', 'Riveted girder, rust-streaked web', 19, IR[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4.4, 3.4, 1.6], IR); fillR(img, 0, W, 4, [2.6, 2.6, 2.4, 2.4, 2.4, 2.2, 2.2, 2.2, 2, 2], IR); fillR(img, 0, W, 14, [3.4, 3, 2.2, 1.2, 0.4], IR);
    T((x0, role, t) => { for (const yy of [2, 16]) for (const bx of [3, 11]) { img.px(x0 + bx, yy, IR[5]); img.px(x0 + bx + 1, yy, IR[4]); }
      rc(img, x0 + 7, 4, 3, 10, (i, j) => idx(IR, i === 2 ? 4.2 : i === 0 ? 1.6 : 3)); img.px(x0 + 8, 6, IR[5]); img.px(x0 + 8, 11, IR[5]);
      for (let j = 0; j < 6 + (t % 3) * 2; j++) { img.px(x0 + 3, 5 + j + (j > 99 ? 1 : 0), idx(RU, j < 3 ? 1.4 : 1)); img.px(x0 + 4, 6 + j, RU[0]); }
      if (t % 2) for (let j = 0; j < 5; j++) img.px(x0 + 12, 9 + j, idx(RU, 1)); });
  }));
  // 3. the head of a sluice gate: an oak head beam, the iron gate leaf hanging under it between guide rails, a toothed rack up its middle
  K.push(mk('sluice_head', 'Sluice-gate head beam over the iron leaf', 38, WD[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4, 3, 2.6, 1.6, 0.8], WD);
    T((x0, role, t) => { for (let y = 7; y < 38; y++) for (let x = 0; x < 16; x++) { const rail = x < 2 || x > 13, j = (y - 7) % 12; let c = rail ? idx(IR, x === 0 || x === 15 ? 1 : x === 14 ? 4 : 3) : idx(IR, 2.6 + (x > 11 ? 0.6 : 0) + (j === 0 ? 1.2 : j === 11 ? -1.2 : 0)); img.px(x0 + x, y, c); }
      for (let y = 7; y < 38; y += 12) for (const bx of [3, 11]) { bolt(img, x0 + bx, y + 2, IR, 4.2); }
      rc(img, x0 + 7, 7, 3, 31, (i, j) => (j % 4 < 2 ? idx(IR, i === 2 ? 5 : 3.6) : idx(IR, 1))); rc(img, x0 + 6, 7, 5, 3, (i, j) => idx(IR, j === 0 ? 5 : 3));
      for (let j = 0; j < 8 + (t % 3) * 2; j++) { img.px(x0 + 4, 20 + j, RU[j < 3 ? 1 : 0]); }
      wband(img, x0, x0 + 16, 30, 8, t + 4); for (let x = 7; x < 10; x++) img.px(x0 + x, 30, IC[4]); });
  }));
  // 4. a cast-iron pipe run: a round barrel, flanged and bolted at every tile joint, the spigot collar, green where it sweats
  K.push(mk('pipe_run', 'Flanged cast-iron pipe', 20, IR[0], (img, n, W, T) => {
    cylH(img, 0, W, 0, 20, IR, 3);
    T((x0, role, t) => { rc(img, x0 + 12, 0, 4, 20, (i, j) => idx(IR, i === 0 ? 1.4 : i === 3 ? 4.6 : 3.4)); for (const by of [3, 9, 15]) bolt(img, x0 + 13, by, IR, 4.6);
      rc(img, x0 + 5, 1, 2, 18, (i, j) => idx(IR, i === 0 ? 4.4 : 2)); for (let j = 0; j < 5; j++) img.px(x0 + 8 + (t % 2) * 0, 19 + j * 0 - 0, IR[1]);
      if (t % 2 === 0) for (let i = 0; i < 4; i++) { img.px(x0 + 8 + i, 15, idx(VG, 1.6)); img.px(x0 + 8 + i, 16, idx(VG, 1 + (i > 2 ? 0.6 : 0))); } for (let j = 0; j < 4; j++) img.px(x0 + 14, 17 + j * 0, RU[0]); });
  }));
  // 5. the top of a pump housing: an iron lid, a panelled body with a dial gauge, a drain cock at the foot, rivets round the panel
  K.push(mk('pump_top', 'Pump housing with a dial gauge', 34, IR[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4.2, 3.4, 2.2], IR); for (let x = 3; x < W; x += 8) { img.px(x, 1, IR[5]); img.px(x + 1, 1, IR[4]); }
    T((x0, role, t) => { for (let y = 4; y < 34; y++) for (let x = 0; x < 16; x++) { const edge = x === 0 || x === 15 || y === 33; let c = idx(IR, edge ? (x === 15 ? 3 : 1) : 2.4 + (x > 12 ? 0.6 : 0) + (y === 4 ? 1.2 : 0)); if (x >= 2 && x < 14 && y >= 7 && y < 31) { const e = x === 2 || y === 7; const e2 = x === 13 || y === 30; c = idx(IR, e ? 1.2 : e2 ? 3.6 : 2); } img.px(x0 + x, y, c); }
      for (const [bx, by] of [[3, 8], [11, 8], [3, 27], [11, 27]]) { img.px(x0 + bx, by, IR[4]); img.px(x0 + bx + 1, by, IR[3]); }
      const cx = 8, cy = 15; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= 4.2) img.px(x0 + cx + x, cy + y, d > 3.3 ? idx(VG, 1.4 + (x > 0 && y < 0 ? 1 : 0)) : idx(MB, 5.4 - d * 0.3)); }
      for (let k = 0; k < 4; k++) img.px(x0 + 8 - k + (k > 1 ? 3 : 0), 14 + k * 0, IR[0]); img.px(x0 + 8, 15, IR[0]); img.px(x0 + 9, 14, IR[0]); img.px(x0 + 10, 13, IR[0]);
      rc(img, x0 + 6, 24, 4, 2, (i, j) => idx(IR, j === 0 ? 4.4 : 1.6)); rc(img, x0 + 7, 26, 2, 3, IR[3]); for (let j = 0; j < 4; j++) img.px(x0 + 7, 29 + j * 0, RU[1]); img.px(x0 + 7, 30, IC[3]); });
  }));
  // 6. a cistern's coping: the stone lip, a roll moulding, the wall under it tide-marked in lime with weed below, two iron rungs let into the face
  K.push(mk('cistern_rim', 'Cistern coping with iron rungs', 28, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 5.4, 4.6, 3.8, 3], ST, joint); fillR(img, 0, W, 5, [5.6, 4.4, 3.2, 1.2], ST);
    T((x0, role, t) => { for (let y = 9; y < 28; y++) for (let x = 0; x < 16; x++) { const j = (y - 9) % 8, lx = (x + ((((y - 9) / 8) | 0) + t) % 2 * 8) % 16; let c = idx(ST, j === 7 || lx === 15 ? 1.4 : 4 + (j === 0 ? 0.6 : 0)); if (y > 17) c = idx(ST, j === 7 || lx === 15 ? 1.2 : 3 + (y > 23 ? -0.3 : 0)); if (y === 17) c = WX[1]; if (y === 18) c = WX[0]; img.px(x0 + x, y, c); }
      for (const ry of [11, 22]) { rc(img, x0 + 4, ry, 8, 2, (i, j) => idx(IR, j === 0 ? 4.6 : 2)); rc(img, x0 + 4, ry + 2, 2, 3, IR[2]); rc(img, x0 + 10, ry + 2, 2, 3, IR[2]); }
      for (let x = 0; x < 16; x++) if (hash(x + t * 16, 1, 6) < 0.6) img.px(x0 + x, 19, idx(GR, 2.2)); for (let x = 1; x < 15; x += 3) img.px(x0 + x, 20, idx(GR, 1.6)); });
  }));
  // 7. paddle boards of a mill wheel: the felloe beam on top, an iron-bound arm, and two hanging boards a tile, wet and green at the foot
  K.push(mk('paddle_boards', 'Mill-wheel felloe with hanging paddle boards', 30, WD[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4, 3, 2.4, 1.2], WD); for (let x = 2; x < W; x += 8) for (const y of [1, 4]) { img.px(x, y, IR[4]); img.px(x + 1, y, IR[3]); }
    T((x0, role, t) => { rc(img, x0, 6, 16, 3, (i, j) => idx(IR, j === 0 ? 4.4 : j === 2 ? 1 : 2.8));
      for (const bx of [1, 9]) for (let y = 9; y < 30; y++) for (let x = 0; x < 6; x++) { let tn = 2.4 + (x === 5 ? 1 : x === 0 ? -0.6 : 0) + (y > 24 ? -0.6 : 0) + (hash(bx + t, y >> 2, 3) < 0.12 ? -0.5 : 0); img.px(x0 + bx + x, y, idx(WD, tn)); }
      for (const bx of [1, 9]) { rc(img, x0 + bx, 11, 6, 2, (i, j) => idx(IR, j === 0 ? 4 : 1.8)); for (let i = 0; i < 6; i++) img.px(x0 + bx + i, 28, idx(GR, i < 2 ? 1.6 : 2.4)); img.px(x0 + bx + 2, 30, IC[3]); }
      for (let y = 9; y < 30; y++) { img.px(x0 + 7, y, DP[1]); img.px(x0 + 8, y, DP[0]); img.px(x0 + 15, y, DP[0]); } });
  }));
  // 8. a windlass deck: planks on a stringer; at the middle a drum with its rope coiled, a ratchet wheel and pawl at one end, a crank at the other, posts in the water at the ends
  K.push(mk('windlass_deck', 'Deck with a windlass, ratchet and crank', 36, WD[0], (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3, 2], WD, (x, y) => (y > 0 && y < 4 && x % 16 === 15 ? -2 : 0)); fillR(img, 0, W, 5, [3, 2.4, 1.8, 0.8], WD);
    T((x0, role, t) => { const dr = role === 'c' || role === 's';
      if (dr) { rc(img, x0, 17, 16, 2, (i, j) => idx(IR, j === 0 ? 4 : 2));
        for (let y = 8; y < 28; y++) for (let x = 3; x < 12; x++) { const f = (y - 8) / 19; let tn = f < 0.12 ? 3.8 : f < 0.4 ? 3.2 : f < 0.7 ? 2.4 : 1.4; if ((x + y) % 5 === 0) tn -= 1; img.px(x0 + x, y, idx(RG, tn)); }
        for (let y = 8; y < 28; y++) { img.px(x0 + 2, y, IR[3]); img.px(x0 + 12, y, IR[3]); }
        for (let y = 7; y < 29; y += 3) { img.px(x0 + 0, y, IR[4]); img.px(x0 + 1, y, IR[3]); } rc(img, x0, 8, 2, 20, (i, j) => idx(IR, i === 0 ? 2 : 3)); for (let y = 9; y < 28; y += 3) img.px(x0 + 1, y, IR[0]);
        rc(img, x0 + 1, 5, 3, 3, (i, j) => idx(IR, j === 0 ? 4 : 2.4)); img.px(x0 + 2, 8, IR[3]);
        rc(img, x0 + 13, 17, 3, 2, IR[3]); for (let y = 17; y < 29; y++) { img.px(x0 + 14, y, IR[2]); img.px(x0 + 15, y, IR[4]); } rc(img, x0 + 12, 29, 4, 4, (i, j) => idx(WD, j === 0 ? 4 : i === 3 ? 3 : 2));
        for (let y = 5; y < 8; y++) { img.px(x0 + 3, y, WD[2]); img.px(x0 + 11, y, WD[2]); } }
      const posts = role === 'w' ? [2] : role === 'e' ? [10] : role === 's' ? [] : [];
      for (const px of posts) cylV(img, x0 + px, 9, 4, 27, WD, 2.4);
      wband(img, x0, x0 + 16, 30, 6, t + 6); for (const px of posts) { cylV(img, x0 + px, 30, 4, 6, WD, 1.4); img.px(x0 + px + 1, 30, IC[4]); img.px(x0 + px + 2, 30, IC[4]); } });
  }));
  // 9. the lid of a wicker eel trap: a woven rim, willow rods bound with hoops, the damp end green
  K.push(mk('trap_lid', 'Wicker trap-lid ledge on willow hoops', 25, WD[0], (img, n, W, T) => {
    for (let y = 0; y < 25; y++) for (let x = 0; x < W; x++) { const row = Math.floor(y / 2), w = ((x + row * 2) % 6) < 3; let tn = y === 0 ? 4.4 : (w ? 3 : 2) - (y > 20 ? 0.8 : 0) + (y % 2 ? -0.4 : 0.2); if (y < 4) tn += 0.4; img.px(x, y, idx(RG, tn - 0.4)); }
    T((x0, role, t) => { for (const hx of [1, 11]) for (let y = 3; y < 25; y++) { img.px(x0 + hx, y, idx(WD, 1.6)); img.px(x0 + hx + 1, y, idx(WD, 3.2)); img.px(x0 + hx + 2, y, idx(WD, 2)); }
      for (let x = 0; x < 16; x++) { img.px(x0 + x, 3, idx(WD, x % 4 < 2 ? 3 : 1.6)); img.px(x0 + x, 4, WD[1]); } for (let y = 14; y < 24; y++) for (let i = 4; i < 9; i++) if (hash(t + i, y, 4) < 0.5) img.px(x0 + i, y, idx(GR, 1.6 + (y > 19 ? 0.4 : 0))); });
  }));
  // 10. a tiered cornice: corona, cavetto, a dentil course, a frieze, each tier throwing a drip that ends in a bead
  K.push(mk('tiered_cornice', 'Tiered cornice with drip grooves', 21, ST[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [6, 5.4, 4.6, 4, 3.4], ST); fillR(img, 0, W, 5, [0.8, 1.4], ST); fillR(img, 0, W, 7, [2, 3.2, 4.2, 5], ST); fillR(img, 0, W, 11, [0.8], ST);
    T((x0, role, t) => { for (let x = 0; x < 16; x++) { const d = x % 4 < 2; img.px(x0 + x, 12, idx(ST, d ? 5.2 : 1.4)); img.px(x0 + x, 13, idx(ST, d ? 4 : 1.2)); img.px(x0 + x, 14, idx(ST, d ? 2.4 : 0.8)); }
      for (let y = 15; y < 21; y++) for (let x = 0; x < 16; x++) img.px(x0 + x, y, idx(ST, y === 15 ? 5 : 3.8 + (x > 13 ? 0.6 : 0) - (y > 18 ? 0.6 : 0) + (x === 0 ? -0.6 : 0)));
      for (const dx of [3, 12]) { img.px(x0 + dx, 6, IC[3]); } for (const dx of [5 + (t % 3), 11]) { img.px(x0 + dx, 15, WX[1]); img.px(x0 + dx, 16, WX[0]); } });
  }));
  return K;
}
