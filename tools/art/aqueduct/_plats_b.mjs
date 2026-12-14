// The Aqueduct's ledges, part B (10 standing, in black oak, timber and rope): lock_beam | plank_walk | boom_log | trestle_bridge | punt_hull | barrel_row | crate_sacks | net_crossbar | tide_gauge_top | lantern_beam
import { mk, slab, fillR, rc, gl, idx, hash, ST, DP, WT, IC, GR, WX, MB, IR, WD, BK, RU, RG, TOPW, wband, bolt, moss, drip, cylH, cylV } from './_plats_kit.mjs';
const OL = WD[0];
const grain = (img, x0, x1, y0, y1, R, b, seed) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (hash(x >> 3, y, seed) < 0.1 && (x % 8) > 0) img.px(x, y, idx(R, b - 0.8)); };
export function partB() {
  const K = [];
  // 1. the balance beam of a lock gate: a squared black-oak baulk with iron straps and bolts, a slime beard on its underside
  K.push(mk('lock_beam', 'Lock-gate balance beam, iron strapped', 16, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4, 3, 3, 3, 3, 2.6, 2.6, 2.2, 2, 1.6, 1.2, 0.6], WD); grain(img, 0, W, 2, 12, WD, 3, 4);
    for (let x = 0; x < W; x++) { if (x % 16 === 15) for (let y = 1; y < 13; y++) img.px(x, y, WD[1]); }
    T((x0, role, t) => { rc(img, x0 + 3, 0, 4, 14, (i, j) => idx(IR, j === 0 ? 4.4 : j === 13 ? 0.4 : i === 3 ? 4 : i === 0 ? 1.6 : 2.8)); bolt(img, x0 + 4, 3, IR, 4.4); bolt(img, x0 + 4, 9, IR, 4.4);
      for (let j = 0; j < 4 + (t % 3) * 2; j++) img.px(x0 + 5, 14 + j - 1 + (j > 99 ? 1 : 0) - 0, idx(RU, j < 2 ? 1 : 0)); for (let x = 9; x < 14; x++) img.px(x0 + x, 13, idx(GR, 2.2 + (x > 11 ? 0.6 : 0))); if (role === 'e' || role === 's') rc(img, x0 + 12, 1, 4, 13, (i, j) => idx(IR, i === 0 ? 2 : j === 0 ? 4.4 : 3)); });
  }));
  // 2. a plank walk on posts standing in the water: the deck over a stringer, a strut to the stringer from each post
  K.push(mk('plank_walk', 'Plank walk on posts in the water', 34, OL, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3, 2], WD, (x, y) => (y > 0 && y < 4 && x % 16 === 15 ? -2 : 0)); for (let x = 5; x < W; x += 16) { img.px(x, 1, IR[3]); img.px(x + 1, 1, IR[4]); }
    fillR(img, 0, W, 5, [3, 2.4, 1.8, 0.8], WD);
    T((x0, role, t) => { const posts = role === 'w' ? [3] : role === 'e' ? [10] : role === 's' ? [3, 10] : role === 'c' ? [6] : [];
      for (const px of posts) { cylV(img, x0 + px, 9, 4, 25, WD, 2.4); for (let k = 0; k < 4; k++) { img.px(x0 + px - 1 + (px > 8 ? 4 + k - k : 0) * 0, 9 + k, WD[1]); } for (let k = 0; k < 5; k++) { const sx = px > 7 ? x0 + px - 1 - k : x0 + px + 4 + k; img.px(sx, 12 + k, idx(WD, 2)); img.px(sx, 13 + k, idx(WD, 1.2)); } }
      wband(img, x0, x0 + 16, 28, 6, t + 3); for (const px of posts) cylV(img, x0 + px, 28, 4, 6, WD, 1.4); for (const px of posts) { img.px(x0 + px + 1, 28, IC[4]); img.px(x0 + px + 2, 28, IC[4]); } });
  }));
  // 3. a boom log: a long round log of black bark, an iron band and a ring at every joint, weed trailing from its lower side
  K.push(mk('boom_log', 'Boom log with iron collars', 14, OL, (img, n, W, T) => {
    cylH(img, 0, W, 0, 14, WD, 1.6); for (let x = 0; x < W; x++) if (hash(x >> 2, 1, 3) < 0.28 && x % 16 > 1) for (let y = 3 + (x >> 2) % 3; y < 8 + (x >> 2) % 4; y++) img.px(x, y, idx(WD, 0.4));
    T((x0, role, t) => { rc(img, x0 + 5, 0, 4, 14, (i, j) => idx(IR, j === 0 ? 4.6 : j > 10 ? 0.8 : i === 3 ? 4 : i === 0 ? 1.6 : 2.8)); bolt(img, x0 + 6, 5, IR, 4.4);
      for (let j = 0; j < 3; j++) { img.px(x0 + 6, 14 + j, idx(GR, 2.4)); } if (t % 2) for (let i = 0; i < 5; i++) img.px(x0 + 11 + (i > 3 ? 0 : 0), 12 + (i % 2), idx(GR, 2 + (i > 2 ? 0.6 : 0))); });
  }));
  // 4. a trestle bridge: the deck on a cap beam, an A-frame of two legs and an X of braces standing in the water under each end and the middle
  K.push(mk('trestle_bridge', 'Trestle bridge standing in water', 44, OL, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.6, 3, 2], WD, (x, y) => (y > 0 && y < 4 && x % 16 === 15 ? -2 : 0)); fillR(img, 0, W, 5, [3.4, 2.6, 2, 1], WD);
    T((x0, role, t) => { const frame = role === 'w' || role === 'e' || role === 's' || role === 'c';
      if (frame) { const lg = (xa, xb, ya, yb) => { for (let y = ya; y <= yb; y++) { const x = Math.round(xa + ((xb - xa) * (y - ya)) / (yb - ya)); img.px(x0 + x, y, WD[3]); img.px(x0 + x + 1, y, WD[2]); img.px(x0 + x + 2, y, WD[1]); } };
        lg(2, 0, 9, 42); lg(12, 14, 9, 42); const br = (xa, ya, xb, yb) => { for (let k = 0; k <= 20; k++) { const x = Math.round(xa + ((xb - xa) * k) / 20), y = Math.round(ya + ((yb - ya) * k) / 20); img.px(x0 + x, y, WD[2]); img.px(x0 + x + 1, y, WD[1]); } };
        br(3, 14, 12, 34); br(12, 14, 3, 34); for (const [bx, by] of [[3, 14], [12, 14], [3, 34], [12, 34]]) { img.px(x0 + bx, by, IR[4]); img.px(x0 + bx + 1, by, IR[3]); } }
      else for (let k = 0; k < 6; k++) img.px(x0 + 3 + k, 9 - (k > 2 ? 0 : 0), WD[1]);
      wband(img, x0, x0 + 16, 37, 7, t + 5); if (frame) for (const lx of [0, 14]) { img.px(x0 + lx + 1, 37, IC[4]); img.px(x0 + lx + 2, 37, IC[4]); } });
  }));
  // 5. a moored punt: flat-bottomed, clinker-strakes along its side, the gunwale for the walking line; low in the water
  K.push(mk('punt_hull', 'Moored punt, clinker strakes', 22, OL, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], WD, (x, y) => (y > 0 && y < 3 && x % 16 === 15 ? -1.6 : 0));
    for (let y = 4; y < 16; y++) { const k = Math.floor((y - 4) / 3), f = (y - 4) % 3; for (let x = 0; x < W; x++) img.px(x, y, idx(WD, f === 0 ? 3.8 : f === 1 ? 2.8 : 1.6 - (k > 2 ? 0.4 : 0))); }
    T((x0, role, t) => { for (let k = 0; k < 4; k++) { const y = 4 + k * 3; for (let x = 0; x < 16; x++) if (x % 8 === 7 + (k % 2) * 0 && f(k)) img.px(x0 + x, y + 1, WD[0]); } function f(k) { return true; }
      if (t % 2) { img.px(x0 + 5, 6, IR[4]); img.px(x0 + 6, 6, IR[3]); img.px(x0 + 5, 12, IR[4]); img.px(x0 + 6, 12, IR[3]); } });
    T((x0, role) => { if (role === 'e' || role === 's') for (let x = 6; x < 16; x++) { const b = 15 - Math.floor(Math.pow(x - 5, 1.7) / 3.2); for (let y = b + 1; y < 16; y++) img.px(x0 + x, y, 0); if (b < 14) for (let k = 0; k < 2; k++) img.px(x0 + x, b - k, idx(WD, 1 + k)); }
      if (role === 'w' || role === 's') for (let x = 0; x < 4; x++) { const b = 15 - (3 - x) * 2; for (let y = b + 1; y < 16; y++) img.px(x0 + x, y, 0); } });
    for (let x = 0; x < W; x++) { for (let y = 16; y < 22; y++) img.px(x, y, y === 16 ? IC[4] : idx(WT, y % 2 ? 2 : 1)); if (x % 7 < 3) img.px(x, 19, IC[2]); }
    for (const [x0, d] of [[0, 1], [W - 3, -1]]) for (let y = 3; y < 16; y++) { const k = (y - 3) / 12; img.px(x0 + (d > 0 ? 0 : 2), y, idx(WD, 2 - k * 0.6)); if (y > 12) img.px(x0 + (d > 0 ? 1 : 1), y, idx(WD, 0.8)); }
  }));
  // 6. barrels standing in a row, their heads level for the walking line: staves, bulge, rusted hoops, weed on the damp ones
  K.push(mk('barrel_row', 'Row of standing barrels', 32, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (let y = 0; y < 32; y++) { const u = (y - 15.5) / 16, hw = y < 3 ? 8 : Math.round(7.4 - 1.8 * u * u), c0 = 8;
        for (let x = 0; x < 16; x++) { const dx = x - c0 + 0.5; if (Math.abs(dx) > hw) continue; const f = (x + 1) / 16; let tn = y < 2 ? 4.4 : y === 2 ? 3 : 2.2 + (f > 0.7 ? 1.4 : f > 0.45 ? 0.5 : f < 0.2 ? -0.8 : 0); if (x % 4 === 1 && y > 2) tn -= 0.6; if (y === 31) tn = 0.6; img.px(x0 + x, y, idx(WD, tn)); }
        if (y === 2) for (let x = 0; x < 16; x++) img.px(x0 + x, 2, idx(WD, 1.4)); }
      for (const hy of [5, 12, 21, 28]) for (let x = 0; x < 16; x++) { const u = (hy - 15.5) / 16, hw = Math.round(7.4 - 1.8 * u * u); if (Math.abs(x - 8 + 0.5) <= hw) { img.px(x0 + x, hy, x > 10 ? IR[4] : IR[2]); img.px(x0 + x, hy + 1, x > 10 ? RU[1] : IR[1]); } }
      if (t % 2 === 0) moss(img, x0 + 3, 0, 4); if (t % 3 === 1) for (let j = 0; j < 6; j++) img.px(x0 + 4, 14 + j, idx(GR, j < 2 ? 3 : 2)); });
  }));
  // 7. crates over sacks: slatted crate boxes with a diagonal brace and rope grips on top, burlap sacks tied at the neck below
  K.push(mk('crate_sacks', 'Crates stacked on silt sacks', 30, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (let y = 0; y < 15; y++) for (let x = 0; x < 16; x++) { const edge = x === 0 || x === 15 || y === 14, sl = y % 5 === 4; let tn = y === 0 ? 4.6 : edge ? 1 : sl ? 1.4 : 3 + (x > 12 ? 0.6 : 0) + (hash(t, x >> 2, y) < 0.14 ? -0.5 : 0); img.px(x0 + x, y, idx(WD, tn)); }
      for (let k = 1; k < 14; k++) img.px(x0 + k + (t % 2 ? 0 : 0), k, idx(WD, 4.2)), img.px(x0 + (t % 2 ? 15 - k : k), k, idx(WD, 1.6)) , img.px(x0 + (t % 2 ? 15 - k : k) + 1, k, idx(WD, 4.2));
      for (const bx of [3, 12]) { img.px(x0 + bx, 3, IR[4]); img.px(x0 + bx, 4, IR[2]); }
      for (let y = 15; y < 30; y++) for (let x = 0; x < 16; x++) { const u = (y - 15) / 14, cx = 7.5, hw = 7.4 - (u < 0.2 ? (0.2 - u) * 14 : 0) - (u > 0.8 ? (u - 0.8) * 20 : 0); if (Math.abs(x - cx) > hw) continue; const f = (x + 0.5) / 16; let tn = 2.2 + f * 1.6 - (u > 0.7 ? 0.8 : 0) + (u < 0.15 ? 0.6 : 0); if (y === 22 + (t % 2)) tn -= 1; if (Math.abs(x - cx) > hw - 1) tn -= 0.8; img.px(x0 + x, y, idx(RG, tn)); }
      for (let x = 3; x < 13; x += 2) { img.px(x0 + x, 21 + (t % 2), RG[4]); img.px(x0 + x + 1, 22 + (t % 2), RG[1]); }
      for (const ex of [1, 14]) { img.px(x0 + ex, 15, RG[1]); img.px(x0 + ex, 16, RG[3]); } img.px(x0 + 1, 18, BK[2]); img.px(x0 + 2, 18, BK[3]); });
  }));
  // 8. a net-pole crossbar: a round bar on two uprights, a drying net hung from it in a diamond mesh, cork floats along its head, lead sinkers at the foot
  K.push(mk('net_crossbar', 'Net-pole crossbar with a hanging net', 30, OL, (img, n, W, T) => {
    cylH(img, 0, W, 0, 5, WD, 2.4); for (let x = 3; x < W; x += 16) { img.px(x, 1, IR[4]); img.px(x + 1, 1, IR[3]); }
    T((x0, role, t) => { for (let y = 5; y < 22; y++) for (let x = 0; x < 16; x++) { const bottom = 18 + Math.round(2 * Math.sin((x + t * 5) / 3)); if (y > bottom) continue; if ((x + y) % 4 === 0 || (x - y + 64) % 4 === 0) img.px(x0 + x, y, idx(RG, y % 2 ? 3.4 : 2.6)); }
      for (let x = 2; x < 16; x += 5) { img.px(x0 + x, 5, RG[4]); img.px(x0 + x + 1, 5, RG[4]); img.px(x0 + x, 6, RG[2]); img.px(x0 + x + 1, 6, RG[3]); }
      for (let x = 3; x < 16; x += 6) { const b = 18 + Math.round(2 * Math.sin((x + t * 5) / 3)); img.px(x0 + x, b + 1, IR[3]); img.px(x0 + x + 1, b + 1, IR[2]); img.px(x0 + x, b + 2, IR[1]); img.px(x0 + x + 1, b + 2, IR[1]); }
      if (role === 'w' || role === 's') cylV(img, x0, 5, 3, 25, WD, 2.4); if (role === 'e' || role === 's') cylV(img, x0 + 13, 5, 3, 25, WD, 2.4); if (role === 'c') cylV(img, x0 + 6, 22, 3, 8, WD, 2); });
  }));
  // 9. the cap of a tide-gauge post: a black cap beam on a staff painted in alternate pale and black bands, the foot green with weed in the water
  K.push(mk('tide_gauge_top', 'Tide-gauge staffs under a cap beam', 36, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4, 2.8, 2, 1], WD);
    T((x0, role, t) => { for (let y = 6; y < 36; y++) for (let x = 5; x < 11; x++) { const band = Math.floor((y - 6) / 4) % 2, f = (x - 5) / 5; let c = band ? idx(BK, 1.4 + (f > 0.7 ? 0.8 : 0)) : idx(MB, 4 + f * 1.6 - (y > 28 ? 1.6 : 0)); if ((y - 6) % 4 === 0 && band === 0 && x < 8) c = idx(BK, 1); img.px(x0 + x, y, c); }
      for (let y = 6; y < 30; y += 8) for (let x = 3; x < 5; x++) img.px(x0 + x, y, idx(BK, 1.6)); if (t % 2 === 0) for (let j = 0; j < 7; j++) img.px(x0 + 5, 28 + j, idx(GR, j < 3 ? 2.4 : 1.6));
      wband(img, x0, x0 + 16, 29, 7, t + 2); for (let x = 5; x < 11; x++) img.px(x0 + x, 29, IC[4]); });
  }));
  // 10. a beam that carries a lantern hook: an iron strap and a hook under it, and on the middle tile an unlit cage lantern hanging, its glass black
  K.push(mk('lantern_beam', 'Hook beam, an unlit lantern hung', 32, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4, 3, 2.4, 1.6, 0.8], WD); grain(img, 0, W, 2, 6, WD, 3, 5);
    T((x0, role, t) => { rc(img, x0 + 6, 0, 4, 7, (i, j) => idx(IR, j === 0 ? 4.4 : i === 3 ? 4 : i === 0 ? 1.8 : 3)); bolt(img, x0 + 7, 2, IR, 4.4);
      const lantern = role === 'c' || role === 's';
      for (let j = 7; j < (lantern ? 11 : 14); j++) { img.px(x0 + 8, j, IR[3]); img.px(x0 + 7, j, IR[1]); }
      if (lantern) { rc(img, x0 + 4, 11, 8, 2, (i, j) => idx(IR, j === 0 ? 4 : 2)); rc(img, x0 + 4, 13, 8, 12, (i, j) => (i === 0 || i === 7 ? IR[2] : i === 1 || i === 6 ? IR[1] : j === 5 ? IR[1] : idx(DP, 0.6 + (i === 5 ? 0.6 : 0)))); rc(img, x0 + 3, 25, 10, 2, (i, j) => idx(IR, j === 0 ? 3.6 : 1)); for (let j = 0; j < 4; j++) img.px(x0 + 5 + (j % 2) * 0 + (j > 1 ? 4 : 0), 14 + j * 0, IR[3]); img.px(x0 + 6, 15, IC[1]); img.px(x0 + 6, 16, IC[1]); }
      else { img.px(x0 + 9, 13, IR[3]); img.px(x0 + 10, 13, IR[3]); img.px(x0 + 10, 12, IR[2]); img.px(x0 + 10, 11, IR[3]); } });
  }));
  return K;
}
