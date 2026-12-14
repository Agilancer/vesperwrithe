// The Aqueduct's surfaces, part D: six ceilings (ribbed vault, lime stalactites, timber deck, brick barrel, root-pierced, girders) and six stairs.
import { mkI, P, G, rect, box, line, disc, lift, shade, field, ashlar, weep, wrap, split, idx, hash, rng, ST, DP, WT, MS, GL, IC, GR, LF, WX, MB, IR, WD, BK, RU, VG, EA, Z } from './_surfaces_kit.mjs';
const TAU = Math.PI * 2;
export const CEIL = [
  // 1. 128 tile: the soffit of a stone vault: a half-round rib every 64 px, small coursed webbing between, drips from the joints with lime beads
  { k: 'vault_ribs_drip', title: 'Ribbed stone vault with drip lines', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST, 3.6);
    ashlar(im, { seed: 29, bh: 8, lo: 12, hi: 20, base: 3.3, fx: (x, y, t) => t - 0.3 });
    for (const x0 of [0, 64]) for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const f = i / 11, t = i === 0 ? 0.6 : f < 0.3 ? 2.2 : f < 0.6 ? 3.6 : f < 0.85 ? 5 : 4.2; P(im, x0 + i, y, idx(ST, t + (y % 16 === 0 ? -1.2 : 0) + (y % 32 === 8 && i > 2 && i < 10 ? 0.6 : 0))); }
    for (let k = 0; k < 9; k++) { const x = 16 + Math.floor(hash(k, 1, 5) * 100), y = 8 * Math.floor(hash(k, 2, 5) * 16) + 7; if ((x % 64) < 14) continue; const L = 10 + Math.floor(hash(k, 3, 5) * 28);
      for (let j = 0; j < L; j++) { lift(im, x, y + j, -2); if (j < L - 3 && j > 1) lift(im, x + 1, y + j, -1); } P(im, x, y + L, MB[6]); P(im, x, y + L + 1, MB[4]); rect(im, x - 1, y - 1, 3, 2, (i, j) => (j === 0 ? WX[2] : WX[0])); }
    return im;
  } },
  // 2. 128 tile: a lime-crusted ceiling: three shelves of crust, each with a dark undercut and a fringe of hanging stalactites of every length
  { k: 'lime_stalactite_crust', title: 'Lime crust hung with stalactites', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, WX, 1), F = field(301, S, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = y % 43, b = Math.floor(y / 43); const v = F(x, y); P(im, x, y, idx(WX, 1.1 + (v > 0.4 ? 0.5 : v < -0.4 ? -0.4 : 0) + (f < 2 ? 0.6 : 0))); }
    const shelves = [[0, 30], [43, 75], [86, 118]];
    for (const [y0] of [[0], [43], [86]]) { const yb = (y0 + 28) % S;
      for (let x = 0; x < S; x++) { const e = Math.round(2 * Math.sin((x / S) * TAU * 3 + y0)); for (let j = 0; j < 4; j++) P(im, x, yb + e + j, idx(WX, j === 0 ? 0 : -1)); P(im, x, yb + e - 1, WX[0]); }
      for (let k = 0; k < 12; k++) { const x = 4 + k * 10 + Math.floor(hash(k, y0, 3) * 5), L = 4 + Math.floor(hash(k, y0, 4) * 12), w = 2 + (L > 9 ? 2 : L > 6 ? 1 : 0), e = Math.round(2 * Math.sin(((x + 1) / S) * TAU * 3 + y0));
        for (let j = 0; j < L; j++) { const hw = Math.max(0, Math.round(w * (1 - j / L))); for (let i = -hw; i <= hw; i++) P(im, x + i, yb + e + 4 + j, i > 0 ? WX[2] : i < 0 ? WX[0] : WX[1]); } P(im, x, yb + e + 4 + L, MB[5]); } }
    return im;
  } },
  // 3. 128 tile: the underside of a timber deck: two black oak joists, the boards across between them, wet stains and drips along the board joints
  { k: 'timber_beam_deck', title: 'Deck boards between black oak joists', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, WD, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const pl = y >> 3, ly = y & 7, gx = (x + (pl % 4) * 29) % 64; let t = 1.8 + (hash(pl, 1, 3) < 0.4 ? 0.5 : -0.3) + (ly === 0 ? 0.8 : ly === 7 ? -1.6 : 0); if (gx === 0 || gx === 1) t -= 1; if (ly > 1 && ly < 6 && hash(pl, x >> 3, 4) < 0.2) t -= 0.5; P(im, x, y, idx(WD, t)); }
    for (const x0 of [8, 72]) for (let y = 0; y < S; y++) for (let i = 0; i < 20; i++) { const f = i / 19; let t = i === 0 ? 0.4 : i === 1 ? 1.2 : f < 0.3 ? 1.6 : f < 0.7 ? 2.6 : f < 0.9 ? 3.4 : 2; if (y % 32 > 28 && i > 5 && i < 14) t -= 0.8; P(im, x0 + i, y, idx(WD, t + (hash(i, y >> 3, 6) < 0.15 ? -0.4 : 0))); }
    for (const x0 of [8, 72]) for (const y of [12, 76]) { rect(im, x0, y, 20, 9, (i, j) => idx(IR, j === 0 ? 3.4 : j === 8 ? 0.6 : 2 - (i === 0 ? 0.6 : 0))); for (const bx of [3, 14]) { rect(im, x0 + bx, y + 3, 3, 3, (i, j) => (j === 0 && i < 2 ? IR[5] : j === 2 || i === 0 ? IR[1] : IR[3])); for (let q = 0; q < 6; q++) P(im, x0 + bx + 1, y + 9 + q, RU[q < 3 ? 1 : 0]); } }
    for (let k = 0; k < 7; k++) { const x = 34 + k * 13 % 36 + (k % 2) * 60, y = 8 * Math.floor(hash(k, 2, 7) * 16) + 7; if (x > 70 && x < 94) continue; for (let j = 0; j < 8; j++) P(im, x, y + j, idx(WD, 0.4)); P(im, x, y + 8, IC[3]); P(im, x, y + 9, IC[1]); }
    return im;
  } },
  // 4. 64 tile: a brick barrel vault: blue engineering brick in running bond, mortar leached white, long lime runs where water comes through
  { k: 'brick_barrel_seep', title: 'Brick barrel vault, joints seeping lime', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, ST, 3);
    ashlar(im, { seed: 33, bh: 8, lo: 15, hi: 17, base: 3, vary: 1.4, joint: [MB, 3], fx: (x, y, t, b, lx, ly) => t + (ly === 0 ? 0.3 : 0) });
    for (const [x, y0, L] of [[11, 4, 22], [34, 18, 30], [53, 2, 16], [22, 42, 14]]) { for (let j = 0; j < L; j++) { P(im, x, y0 + j, j % 8 === 7 ? WX[1] : WX[0]); if (j % 8 < 7) P(im, x + 1, y0 + j, idx(ST, 1.4)); } P(im, x, y0 + L, MB[6]); P(im, x, y0 + L + 1, MB[4]); }
    for (let k = 0; k < 6; k++) { const x = Math.floor(hash(k, 1, 9) * 56), y = 8 * Math.floor(hash(k, 2, 9) * 8) + 7; for (let i = 0; i < 9; i++) P(im, x + i, y, hash(k, i >> 2, 3) < 0.7 ? WX[0] : MB[4]); }
    return im;
  } },
  // 5. 128 tile: a vault the roots have found: ashlar split along a crack, roots hanging from it in ropes with fine rootlets, earth spilled at the lips
  { k: 'root_pierced_vault', title: 'Roots through the vault stones', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST, 3.4);
    ashlar(im, { seed: 37, bh: 8, lo: 16, hi: 28, base: 3.2, fx: (x, y, t) => t - 0.3 });
    const roots = [[20, 2, 58], [47, 30, 70], [78, 8, 52], [104, 44, 64], [62, 76, 40], [10, 84, 36]];
    for (const [x0, y0, L] of roots) { for (let j = -1; j < 5; j++) { const hw = j < 1 || j > 3 ? 1 : 2; for (let i = -hw; i <= hw + 1; i++) P(im, x0 + i, y0 + j, i > hw - 1 && j > 0 ? EA[3] : EA[j < 2 ? 0 : 1]); }
      let x = x0; for (let j = 0; j < L; j++) { const sw = Math.round(Math.sin(j * 0.18 + x0) * 2.2), wd = j < L * 0.5 ? 3 : j < L * 0.8 ? 2 : 1;
        for (let i = 0; i < wd; i++) P(im, x0 + sw + i, y0 + 3 + j, idx(WD, (i === wd - 1 ? 2.4 : i === 0 ? 0.6 : 1.4) + (j % 9 > 5 ? -0.5 : 0)));
        if (j % 14 === 9) for (let q = 1; q < 6; q++) P(im, x0 + sw + wd - 1 + q, y0 + 3 + j + Math.floor(q * 0.9), idx(WD, 1.2)); if (j % 14 === 4) for (let q = 1; q < 5; q++) P(im, x0 + sw - q, y0 + 3 + j + Math.floor(q * 0.8), idx(WD, 0.8)); } }
    return im;
  } },
  // 6. 128 tile: iron girders over a brick jack-arched soffit: riveted bottom flanges, brick between, rust running from the rivet rows
  { k: 'girder_jack_arches', title: 'Riveted girder flanges over brick soffit', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST, 3);
    for (const y0 of [0, 64]) { const yb = y0 + 14;
      for (let j = 0; j < 14; j++) for (let x = 0; x < S; x++) { const rs = hash(x >> 4, y0 + (j >> 3), 5) < 0.18; P(im, x, y0 + j, rs ? RU[j < 3 ? 1.4 : 1] : idx(IR, j === 0 ? 5.4 : j < 3 ? 4.4 : j < 11 ? 3.4 : j === 13 ? 0.4 : 1.6)); }
      for (let x = 4; x < S; x += 12) { P(im, x, y0 + 3, IR[5]); P(im, x + 1, y0 + 3, IR[4]); P(im, x, y0 + 4, IR[2]); P(im, x + 1, y0 + 4, IR[1]); P(im, x, y0 + 9, IR[5]); P(im, x + 1, y0 + 9, IR[4]); P(im, x, y0 + 10, IR[2]); P(im, x + 1, y0 + 10, IR[1]);
        const L = 5 + (x * 7 % 9); for (let q = 0; q < L; q++) { P(im, x, yb + q, RU[q < 3 ? 1.4 : 1]); P(im, x + 1, yb + q, RU[0]); } }
      for (let j = 14; j < 64; j++) for (let x = 0; x < S; x++) { const jj = (j - 14) % 8, row = Math.floor((j - 14) / 8), lx = (x + (row % 2) * 8) % 16; let t = 3.1 + (hash(row, (x + (row % 2) * 8) >> 4, 3) < 0.2 ? -0.7 : 0); if (jj === 7 || lx === 15) t = 1.2; else if (jj === 0) t += 0.8; else if (lx === 14) t += 0.4; if (j > 52) t -= 0.4; P(im, x, y0 + j, idx(ST, t)); } }
    return im;
  } },
];
// stairs: 64 x 64, four steps of 16 rows; the tread is the lit top of each, the riser the face below it
const steps = (im, f) => { for (let n = 0; n < 4; n++) f(n * 16, n); };
export const STAIRS = [
  // 1. wet stone steps: lit nosing, a dished hollow worn in the middle of every tread with a pale film of water, moss in the corner under the riser
  { k: 'stair_wet_worn', title: 'Wet stone steps worn hollow in the middle', kind: 'stair', paint() {
    const im = mkI(64, ST, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const mid = Math.abs(x - (30 + n * 3)) < 16, hol = mid ? 1 - Math.abs(x - (30 + n * 3)) / 16 : 0; let t;
        if (j === 0) t = 6.4; else if (j < 7) t = 5 - (j > 4 ? 0.8 : 0) - hol * (j > 1 && j < 6 ? 1.2 : 0); else if (j === 7) t = 1.4; else if (j < 15) t = 2.6 - (j > 11 ? 0.6 : 0) + ((x + n * 13) % 32 === 0 ? -1.4 : 0); else t = 0.5;
        P(im, x, y0 + j, idx(ST, t)); }
      for (let i = 0; i < 18; i++) P(im, 21 + n * 3 + i, y0 + 3 + (i === 0 || i === 17 ? 1 : 0), idx(IC, 1.6 + (i % 9 < 4 ? 0.6 : 0))); for (let x = 0; x < 64; x += 16) for (let i = 0; i < 6; i++) P(im, (x + 3 * n + i) % 64, y0 + 6, idx(GR, i < 2 ? 2 : 3)); });
    return im;
  } },
  // 2. a steep iron ladder-stair: slotted tread plates on angle-iron, the open risers showing the dark and the water glimmer behind
  { k: 'stair_iron_ladder', title: 'Steep iron ladder-stair, open risers', kind: 'stair', paint() {
    const im = mkI(64, DP, 0.8);
    steps(im, (y0, n) => { for (let k = 0; k < 2; k++) { const y = y0 + 11 + k * 2, xs = 6 + hash(n, k, 3) * 30; for (let i = 0; i < 6; i++) P(im, xs + i, y, IC[i < 2 || i > 4 ? 0.6 : 1.4]); }
      for (let x = 0; x < 64; x++) { const sl = (x % 12) > 3 && (x % 12) < 11; P(im, x, y0, IR[5]); P(im, x, y0 + 1, IR[4]); P(im, x, y0 + 2, sl ? DP[0] : IR[3]); P(im, x, y0 + 3, sl ? DP[1] : IR[3]); P(im, x, y0 + 4, IR[2]); P(im, x, y0 + 5, IR[1]); P(im, x, y0 + 6, IR[0]); }
      for (let x = 2; x < 64; x += 32) for (let j = 0; j < 16; j++) { P(im, x, y0 + j, IR[1]); P(im, x + 1, y0 + j, IR[3]); P(im, x + 2, y0 + j, IR[4]); P(im, x + 3, y0 + j, IR[2]); }
      for (let k = 0; k < 4; k++) for (let j = 0; j < 8; j++) { const x = 8 + k * 16 + j, y = y0 + 7 + j; P(im, x, y, IR[2]); P(im, x + 1, y, IR[1]); }
      for (let x = 6; x < 64; x += 16) { P(im, x, y0 + 2, RU[1]); P(im, x + 1, y0 + 2, RU[1]); for (let q = 0; q < 4; q++) P(im, x, y0 + 7 + q, RU[0]); } });
    return im;
  } },
  // 3. timber steps: black oak treads with gripped cleats, the riser board nailed, wet and weeded at its foot
  { k: 'stair_timber_landing', title: 'Black oak steps with cleats, weed at the foot', kind: 'stair', paint() {
    const im = mkI(64, WD, 1);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
        if (j === 0) t = 4.4; else if (j < 7) t = 3.2 - (j > 4 ? 0.8 : 0) + (hash(x >> 3, j + n * 7, 2) < 0.2 ? -0.5 : 0); else if (j === 7) t = 0.3; else if (j < 15) t = 1.8 - (j > 12 ? 0.5 : 0) + (x % 16 === 15 ? -0.8 : 0); else t = 0.3;
        P(im, x, y0 + j, idx(WD, t)); }
      for (let x = 4 + (n % 2) * 8; x < 64; x += 16) { for (let j = 1; j < 6; j++) { P(im, x, y0 + j, BK[1]); P(im, x + 1, y0 + j, BK[3]); } }
      for (let x = 7 + (n % 2) * 4; x < 64; x += 16) { P(im, x, y0 + 10, IR[3]); P(im, x + 1, y0 + 10, IR[4]); P(im, x, y0 + 11, IR[1]); }
      for (let x = 2 + n * 5; x < 64; x += 21) for (let i = 0; i < 7; i++) { P(im, x + i, y0 + 14, idx(GR, i < 2 || i > 4 ? 2 : 3)); if (i > 1 && i < 6) P(im, x + i, y0 + 13, idx(GR, 2)); } });
    return im;
  } },
  // 4. steps going down into the water: the top two dry and tide-stained, the third awash, the last drowned under flat cold bands
  { k: 'stair_sunk_steps', title: 'Steps going down under the water', kind: 'stair', paint() {
    const im = mkI(64, ST, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
        if (j === 0) t = 6; else if (j < 7) t = 4.6 - (j > 4 ? 0.7 : 0); else if (j === 7) t = 1.2; else if (j < 15) t = 2.5 - (j > 11 ? 0.5 : 0) + ((x + n * 9) % 24 === 0 ? -1.2 : 0); else t = 0.5;
        if (n >= 1) t -= 0.8 * n; P(im, x, y0 + j, idx(ST, t)); }
      if (n === 1) for (let x = 0; x < 64; x++) { P(im, x, y0 + 12 + (x % 16 < 8 ? 0 : 1), WX[0]); } });
    for (let y = 40; y < 64; y++) for (let x = 0; x < 64; x++) { const k = y - 40; const base = G(im, x, y); P(im, x, y, k === 0 ? IC[4] : (k % 6 === 3 ? idx(WT, 2.6) : k % 6 === 5 ? idx(IC, 1) : idx(WT, k % 6 < 3 ? 1 : 2))); if (k > 1 && k % 8 > 5 && (x + k * 5) % 21 < 8) P(im, x, y, IC[1 + (k % 2)]); if (k > 3 && (x + (y >> 3) * 5) % 16 === 0) P(im, x, y, idx(ST, 1.4 + (base === ST[0] ? 0 : 0))); }
    for (let x = 4; x < 64; x += 13) for (let j = 0; j < 8; j++) P(im, x + Math.round(Math.sin(j) * 1), 31 - j, idx(GR, j < 3 ? 2 : 3));
    return im;
  } },
  // 5. a spiral shaft stair: wedge treads that fan from a central newel of stone drums, a radial joint in every tread, the outer lip lit
  { k: 'stair_spiral_newel', title: 'Spiral stair: wedge treads about a drum newel', kind: 'stair', paint() {
    const im = mkI(64, ST, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
        if (j === 0) t = 6.2 - Math.abs(x - 32) * 0.02; else if (j < 7) t = 4.8 - (j > 4 ? 0.8 : 0); else if (j === 7) t = 1.3; else if (j < 15) t = 2.8 - (j > 11 ? 0.6 : 0); else t = 0.5;
        const dxn = Math.abs(x - 32); if (j > 0 && j < 7 && (x === 9 + n * 4 || x === 55 - n * 3 || x === 20 + n || x === 44 - n)) t = 2.6;
        P(im, x, y0 + j, idx(ST, t)); } });
    for (let y = 0; y < 64; y++) for (let x = 25; x < 40; x++) { const f = (x - 25) / 14, dr = (y % 16 === 15 || y % 16 === 0); let t = 1.8 + 3.4 * Math.sin(f * Math.PI) * (f > 0.5 ? 1 : 0.7) + (f > 0.7 ? 0.8 : 0); if (dr) t = 1; if (x === 25 || x === 39) t = 0.6; P(im, x, y, idx(ST, t)); }
    for (let n = 0; n < 4; n++) for (let x = 24; x < 41; x++) { P(im, x, n * 16 + 15, ST[0]); if (x > 25 && x < 39) P(im, x, n * 16 + 14, idx(ST, 5)); }
    return im;
  } },
  // 6. weir steps: stone treads with a film of flat water, three falling threads down the riser, a foam row where they land
  { k: 'stair_weir_cascade', title: 'Weir steps with three falling threads', kind: 'stair', paint() {
    const im = mkI(64, ST, 3);
    steps(im, (y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t;
        if (j === 0) t = 6; else if (j < 7) t = 4.2 - (j > 4 ? 0.8 : 0); else if (j === 7) t = 1.2; else if (j < 15) t = 2.2 - (j > 11 ? 0.7 : 0) + ((x + n * 11) % 32 === 0 ? -1 : 0); else t = 0.5;
        P(im, x, y0 + j, idx(ST, t)); }
      for (let j = 1; j < 6; j++) for (let x = 0; x < 64; x++) P(im, x, y0 + j, idx(WT, j === 1 ? 2.4 : j % 2 ? 2 : 1));
      for (let x = 0; x < 64; x += 9) { const xx = (x + n * 4) % 64; for (let i = 0; i < 4; i++) P(im, xx + i, y0 + 3, IC[2 + (i === 1 ? 1 : 0)]); }
      for (const tx of [9, 31, 53]) { const x = (tx + n * 2) % 64; for (let j = 7; j < 16; j++) { P(im, x, y0 + j, j % 4 === 3 ? IC[2] : IC[4]); P(im, x + 1, y0 + j, j % 4 === 1 ? MS[2] : IC[3]); } for (let i = -2; i < 4; i++) P(im, x + i, y0 + 15, MB[5 - (i === 0 || i === 1 ? 0 : 1)]); }
      for (let x = 12 + n * 7; x < 64; x += 24) { P(im, x, y0 + 9, idx(GR, 2.4)); P(im, x, y0 + 10, idx(GR, 2.4)); P(im, x + 1, y0 + 10, idx(GR, 1.6)); } });
    return im;
  } },
];
