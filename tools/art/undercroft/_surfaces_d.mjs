// The Undercroft's surfaces, part D: five ceilings (ring-bonded brick vault with lime drips, a rough groin vault, hooked joists, cobwebbed timbers, the underside of the floor above)
// and five stairs (worn cellar steps, an oak ladder-stair, wine-stained brick, cask runners, a sacking runner). Every stair rises 16 px a step, four to the tile.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, EA, BN, RG, LE, FC, GM, DT, FB, GR, LF, M, P, Gt, rect, canvas, shift, streaks, blob, glyph, line, vein, masonry, pn, ball, stroke } from './_surfaces_kit.mjs';

export const CEILINGS = [
  // 1. A brick barrel vault laid in rings: each ring a column 16 wide of whole bricks, the rings' bed joints out of step with their neighbours; lime has run through the joints and hangs in white drips
  { k: 'brick_barrel_vault', title: 'Ring-bonded brick vault, lime drips', kind: 'ceiling', paint() {
    const im = canvas(ST, 3);
    for (let r = 0; r < 4; r++) { const off = [0, 3, 6, 1][r]; for (let k = 0; k < 8; k++) { const y0 = k * 8 + off, hv = hash(r, k, 41), v = hv < 0.2 ? -1 : hv > 0.85 ? 1 : 0, glaze = hash(r, k, 42) < 0.1;
      for (let j = 0; j < 7; j++) for (let i = 0; i < 15; i++) { let t = (glaze ? 2 : 4 + v) + (j === 0 ? 1 : j === 6 ? -1 : 0) + (i === 14 ? 1 : 0); P(im, r * 16 + 1 + i, y0 + j, idx(HL, t)); }
      if (hash(r, k, 43) < 0.4) { const px = r * 16 + 3 + Math.floor(hash(r, k, 44) * 8), py = y0 + 2 + Math.floor(hash(r, k, 45) * 3); rect(im, px, py, 2, 2, idx(HL, 2)); } } }
    for (let r = 0; r < 4; r++) { rect(im, r * 16, 0, 1, 64, ST[1]); }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = Gt(im, x, y); if (c === ST[3] && Gt(im, x, y - 1) !== ST[3] && Gt(im, x, y - 1) !== ST[1]) P(im, x, y, ST[4]); }
    // lime stalactites: a white cone under a bed joint, longest in the middle
    for (const [x, y, L] of [[18, 3, 7], [37, 26, 9], [58, 49, 6], [5, 40, 8], [44, 56, 5], [26, 20, 4]]) { for (let j = 0; j < L; j++) { const w = j < L * 0.45 ? 4 : j < L * 0.8 ? 3 : 2; for (let i = 0; i < w; i++) P(im, x + i + (w < 4 ? 1 : 0) - (w < 3 ? 0 : 0), y + j, idx(BN, i === w - 1 ? 3 : i === 0 ? 1 : 2)); } rect(im, x + 1, y + L, 2, 1, BN[1]); }
    for (let k = 0; k < 6; k++) { const x = Math.floor(hash(k, 3, 47) * 60), y = Math.floor(hash(k, 4, 47) * 56); rect(im, x, y, 2, 6 + (k % 3) * 3, ST[2]); }
    return im;
  } },

  // 2. A groin vault of rough stone: four webs of coursed rubble, each laid parallel to its wall and breaking against the groins in chevrons; dressed arris stones on the diagonals, ribs at the tile edge
  { k: 'groin_rough', title: 'Rough-stone groin vault, chevron coursing', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const dx = x + 0.5 - 32, dy = y + 0.5 - 32, ax = Math.abs(dx), ay = Math.abs(dy), vert = ay >= ax, web = vert ? (dy < 0 ? 0 : 1) : (dx < 0 ? 2 : 3);
      const dist = vert ? (dy < 0 ? y : 63 - y) : (dx < 0 ? x : 63 - x), along = vert ? x : y, k = Math.floor(dist / 6.4), ch = dist % 6.4;
      const w = 7 + Math.floor(hash(k, web, 11) * 5), o = Math.floor(hash(k, web, 12) * 12), li = (along + o) % w, bi = Math.floor((along + o) / w);
      const hv = hash(bi + 7 * k, web, 13), webLight = [0, 0, -1, 1][web];
      let t = 3 + webLight + (hv < 0.25 ? -1 : hv > 0.8 ? 1 : 0);
      if (ch < 1) t = Math.min(t, 2) - 1; else if (ch < 2) t += 1; if (li === w - 1) t -= 2; else if (li === 0) t -= 1;
      if (pn(x, y, 21, 8) > 0.78) t -= 1;
      im.d[y * 64 + x] = idx(ST, t - 0);
    }
    // groins: dressed arris stones along both diagonals, one lit side
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const dx = x + 0.5 - 32, dy = y + 0.5 - 32, e = Math.abs(Math.abs(dx) - Math.abs(dy)); if (e < 3.2) { const seg = Math.floor((Math.abs(dx) + Math.abs(dy)) / 9), t = e < 1 ? 5 : e < 2 ? 4 : 3; const joint = (Math.abs(dx) + Math.abs(dy)) % 9 < 1; im.d[y * 64 + x] = joint ? HL[1] : idx(HL, t + 1 + (hash(seg, dx < 0 ? 1 : 2, 31) > 0.7 ? 1 : 0) + ((dx > 0) === (dy < 0) ? (e < 1.5 ? 0 : 1) : (e < 1.5 ? 0 : -1))); } }
    // ribs of ashlar at the edge of the bay (half on each side of the seam)
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const e = Math.min(x, 63 - x, y, 63 - y); if (e < 3) { const vertRib = Math.min(x, 63 - x) < Math.min(y, 63 - y), a = vertRib ? y : x, bk = Math.floor((a + 5) / 12); im.d[y * 64 + x] = (a + 5) % 12 === 0 ? HL[1] : idx(HL, e === 0 ? 2 : e === 1 ? 5 : 4 + (hash(bk, vertRib ? 1 : 2, 33) > 0.6 ? 1 : 0)); } }
    return im;
  } },

  // 3. Joists of smoke-black oak, adzed and chamfered, hung with the cellar's iron: S-hooks, a swivel hook, a rope loop and a bundle of herbs drying
  { k: 'joist_hooks', title: 'Smoked joists with S-hooks and herbs', kind: 'ceiling', paint() {
    const im = canvas(WD, 1);
    // the floor above, seen between the joists: boards with the dark gap between them
    rect(im, 0, 0, 64, 64, (i, j) => (i % 10 === 0 ? WD[0] : i % 10 === 9 ? WD[2] : WD[1]));
    streaks(im, 0, 0, 64, 64, WD, 1, 22, 20, { v: true, len: [5, 12], dt: [-1, 1] });
    for (const by of [0, 32]) {
      rect(im, 0, by, 64, 14, (i, j) => { const n = pn(i, j + by, 17, 8); return idx(WD, j === 0 ? 4 : j === 1 ? 3 : j < 9 ? 2 + (n > 0.7 ? 1 : n < 0.25 ? -1 : 0) : j === 9 ? 1 : j < 13 ? 0 : 0); });
      rect(im, 0, by + 13, 64, 1, WD[0]);
      for (let x = 0; x < 64; x++) if (x % 26 === 5 && hash(x, by, 3) > 0) { rect(im, x, by + 3, 6, 1, WD[1]); rect(im, x + 1, by + 7, 5, 1, WD[1]); }
      for (const mx of [by ? 14 : 48]) { rect(im, mx, by + 4, 6, 5, WD[0]); rect(im, mx + 1, by + 5, 4, 3, WD[1]); P(im, mx + 5, by + 8, WD[3]); }      // a pegged mortise
    }
    const shook = (x, y, L) => { rect(im, x, y, 2, 2, IR[4]); P(im, x + 1, y, IR[5]); for (let j = 2; j < L; j++) { P(im, x, y + j, IR[4]); P(im, x + 1, y + j, IR[3]); } P(im, x, y + 2, IR[4]);
      for (const [dx, dy, c] of [[-1, L, 4], [-2, L, 4], [-2, L - 1, 4], [-2, L + 1, 3], [-1, L + 1, 4], [0, L + 1, 5], [-3, L - 1, 3], [-3, L - 2, 4]]) P(im, x + dx, y + dy, IR[c]); for (const [dx, dy] of [[0, 0]]) P(im, x + dx + 1, y + L - 2, IR[4]); };
    shook(6, 14, 12); shook(20, 14, 8); shook(34, 14, 13); shook(52, 14, 8);
    shook(14, 46, 7); shook(46, 46, 11);
    // a swivel hook and a loop of rope
    rect(im, 27, 46, 2, 5, IR[3]); rect(im, 26, 51, 4, 2, IR[4]); rect(im, 27, 53, 2, 6, IR[3]); P(im, 25, 59, IR[3]); P(im, 25, 60, IR[3]); P(im, 26, 61, IR[3]); P(im, 27, 61, IR[4]); P(im, 28, 60, IR[3]);
    for (let a = 0; a < 18; a++) { const an = (a / 18) * Math.PI * 2; P(im, 57 + Math.cos(an) * 3.2, 56 + Math.sin(an) * 4.4, a % 6 < 3 ? RG[3] : RG[2]); } rect(im, 56, 46, 2, 5, RG[2]);
    // a bunch of herbs hung head down: stalks bound, a leafy fan
    rect(im, 39, 46, 2, 5, RG[2]); rect(im, 38, 50, 4, 1, RG[1]);
    for (let r = 0; r < 9; r++) { const w = 2 + Math.floor(r * 0.7), y = 51 + r; for (let i = -w; i <= w; i++) P(im, 40 + i, y, idx(E.grass, 1 + ((i + r) % 3 === 0 ? 1 : 0) + (i > 0 ? 1 : 0) + (r > 5 ? 1 : 0))); }
    for (const [x, y] of [[36, 58], [44, 59], [40, 61]]) { P(im, x, y, E.grass[3]); P(im, x + 1, y, E.grass[2]); }
    return im;
  } },

  // 4. A timber ceiling of crossing beams, the panels between boarded dark; cobwebs hang in every corner, thick in the damp ones, a spider on its line
  { k: 'cobweb_timber', title: 'Cobwebbed beams and boarded panels', kind: 'ceiling', paint() {
    const im = canvas(WD, 1);
    for (const [px, py] of [[0, 0], [32, 0], [0, 32], [32, 32]]) rect(im, px + 5, py + 5, 22, 22, (i, j) => idx(WD, (i + Math.floor(j / 7) * 3) % 7 === 0 ? 0 : (i % 7 === 6) ? 0 : 1 + (hash(Math.floor((i + 2) / 7), py + px + Math.floor(j / 7), 51) > 0.7 ? 1 : 0) - (j < 2 || i < 1 ? 1 : 0)));
    for (let k = 0; k < 2; k++) { const o = k * 32;
      rect(im, 0, o - 3, 64, 8, (i, j) => idx(WD, j === 0 ? 3 : j === 1 ? 4 : j < 5 ? 3 : j === 5 ? 2 : j === 6 ? 1 : 0));
      rect(im, o - 3, 0, 8, 64, (i, j) => idx(WD, i === 0 ? 2 : i === 7 ? 4 : i === 6 ? 3 : 3 - (hash(j >> 2, k, 4) > 0.8 ? 1 : 0)));
      for (let x = 2; x < 64; x += 11) P(im, x, o - 2 + 1, WD[2]);
    }
    for (const [cx, cy] of [[0, 0], [32, 0], [0, 32], [32, 32]]) for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const ox = cx + sx * 5 + (sx > 0 ? 0 : -1), oy = cy + sy * 5 + (sy > 0 ? 0 : -1), bigf = hash(cx + sx, cy + sy, 61), R = 6 + Math.floor(bigf * 6); if (bigf < 0.15) continue;
      for (let a = 0; a <= 2; a++) { const an = (a / 2) * (Math.PI / 2); line(im, ox, oy, ox + sx * Math.cos(an) * R, oy + sy * Math.sin(an) * R, FB[2]); }
      for (let r = 4; r < R; r += 4) for (let a = 0; a < 2; a++) { const a0 = (a / 2) * (Math.PI / 2), a1 = ((a + 1) / 2) * (Math.PI / 2); line(im, ox + sx * Math.cos(a0) * r, oy + sy * Math.sin(a0) * r, ox + sx * Math.cos(a1) * r, oy + sy * Math.sin(a1) * r, r % 8 === 0 ? FB[1] : FB[2]); }
    }
    // the spider, on a thread
    rect(im, 14, 8, 1, 12, FB[2]); rect(im, 13, 20, 3, 2, E.deep[1]); P(im, 12, 19, E.deep[1]); P(im, 16, 19, E.deep[1]); P(im, 12, 22, E.deep[1]); P(im, 16, 22, E.deep[1]); P(im, 14, 20, FB[3]);
    return im;
  } },

  // 5. The underside of the floor above: long boards and a crossing joist, and a hatch in it, held by cleats and two strap hinges, its ring-bolt hanging with a rope's tail
  { k: 'underfloor', title: 'Underside of the floor above, hatch and rope', kind: 'ceiling', paint() {
    const im = canvas(WD, 1);
    for (let c = 0; c < 6; c++) { const y0 = c * 11 - 2, off = [0, 31, 12, 45, 22, 5][c]; for (let j = 0; j < 11; j++) for (let x = 0; x < 64; x++) { const bx = (x + off) % 64, hv = hash(Math.floor(bx / 32), c, 71); let t = 2 + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0); if (j === 0) t = 0; else if (j === 1) t += 1; else if (j === 10) t = 1; if (bx % 32 === 0) t = 0; if (j > 1 && j < 9 && (j * 2 + c * 3 + Math.floor(hv * 9)) % 5 === 0 && hash(bx >> 3, c * 11 + j, 72) > 0.4) t -= 1; P(im, x, y0 + j, idx(WD, t)); } }
    // the joist, crossing
    rect(im, 24, 0, 14, 64, (i, j) => idx(WD, i === 0 ? 1 : i === 1 ? 4 : i < 11 ? 3 - (j % 23 < 2 ? 1 : 0) : i === 11 ? 2 : i === 12 ? 1 : 0)); for (const y of [6, 30, 52]) { P(im, 27, y, IR[3]); P(im, 28, y, IR[1]); P(im, 34, y + 8, IR[3]); P(im, 35, y + 8, IR[1]); }
    // the hatch: a leaf of short boards with two cleats and strap hinges, a dark gap all round
    const X0 = 40, Y0 = 18, W = 22, H = 28;
    rect(im, X0 - 1, Y0 - 1, W + 2, H + 2, WD[0]);
    rect(im, X0, Y0, W, H, (i, j) => idx(WD, i % 7 === 0 ? 1 : 2 + (i % 7 === 6 ? 1 : 0) + (hash(Math.floor(i / 7), 3, 74) > 0.6 ? 1 : 0)));
    for (const cy of [Y0 + 4, Y0 + H - 8]) { rect(im, X0, cy, W, 4, WD[3]); rect(im, X0, cy, W, 1, WD[4]); rect(im, X0, cy + 3, W, 1, WD[1]); for (const nx of [X0 + 3, X0 + 10, X0 + 17]) P(im, nx, cy + 1, IR[4]); }
    rect(im, X0 + 7, Y0 + 11, 8, 8, IR[2]); rect(im, X0 + 7, Y0 + 11, 8, 1, IR[4]); rect(im, X0 + 7, Y0 + 18, 8, 1, IR[0]); rect(im, X0 + 10, Y0 + 14, 2, 2, IR[0]);
    for (const hy of [Y0 + 2, Y0 + H - 6]) { rect(im, X0 + W - 7, hy, 7, 2, IR[3]); P(im, X0 + W - 2, hy, IR[5]); }
    rect(im, X0 + 10, Y0 + 19, 2, 12, RG[2]); rect(im, X0 + 9, Y0 + 30, 4, 3, RG[3]); P(im, X0 + 9, Y0 + 32, RG[1]); P(im, X0 + 12, Y0 + 32, RG[1]);
    rect(im, X0 - 1, Y0 + H + 1, W + 2, 1, DP[0]);
    return im;
  } },
];

// a stair step: tread rows 0..tread-1 at the top (the lit nosing first), the riser below, repeating every 16 px
const steps = (fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };

export const STAIRS = [
  // 1. Worn cellar steps of hall stone: each tread dished by a century of boots and sanded; a riser of two bonded blocks; damp at the foot
  { k: 'stair_cellar_stone', title: 'Worn cellar steps, dished and sanded', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      const cx = 14 + n * 11 + (n % 2 ? 6 : 0);
      for (let j = 0; j < 6; j++) for (let i = 0; i < 64; i++) { const d = Math.min(((i - cx) % 64 + 64) % 64, ((cx - i) % 64 + 64) % 64); let t = j === 0 ? 7 : j === 1 ? 6 : j < 5 ? 5 : 3; if (j > 0 && j < 5 && d < 15) t -= d < 6 ? 2 : 1; if (j === 5) t = 2; P(im, i, y0 + j, idx(ST, t + (hash(i >> 3, n, 5) > 0.8 ? 1 : 0))); }
      for (let j = 6; j < 16; j++) for (let i = 0; i < 64; i++) { const row = j < 11 ? 0 : 1, off = row ? 13 + n * 9 : 2 + n * 15, lx = (i + off) % 24, hv = hash(Math.floor((i + off) / 24), n * 2 + row, 6); let t = 3 + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0); if (j === 6 || j === 11) t = 1; else if (j === 7 || j === 12) t += 1; if (j === 10 || j === 15) t -= 1; if (lx === 23) t = 1; else if (lx === 22) t += 1; P(im, i, y0 + j, idx(ST, t)); }
      for (let i = 0; i < 64; i++) if (hash(i >> 2, n, 8) > 0.7) P(im, i, y0 + 5, idx(GM, 2));                 // sand lying on the tread edge
      if (n === 1 || n === 3) { rect(im, 8 + n * 9, y0 + 12, 7, 4, ST[2]); rect(im, 10 + n * 9, y0 + 14, 3, 2, GR[1]); }
      if (n === 2) { const ccx = 40; for (let k = 0; k < 4; k++) rect(im, ccx - k, y0 + 7 + k * 2, 1, 2, ST[0]); }
    });
    return im;
  } },

  // 2. An oak ladder-stair: open treads pegged between two stringers, the dark cellar showing through, boots have scuffed each tread pale at the middle
  { k: 'stair_ladder_oak', title: 'Open oak ladder-stair', kind: 'stair', paint() {
    const im = canvas(DP, 0);
    rect(im, 0, 0, 64, 64, (i, j) => (j % 16 > 7 && i % 8 === 0 ? DP[1] : DP[0]));
    steps((y0, n) => {
      for (const sx of [2, 34]) {
        rect(im, sx, y0, 8, 16, (i, j) => idx(WD, i === 0 ? 2 : i === 7 ? 4 : i === 6 ? 3 : 3 - (hash(j >> 2, sx + n, 9) > 0.82 ? 1 : 0)));
      }
      for (const [x0, x1] of [[10, 34], [42, 66]]) {
        for (let j = 0; j < 5; j++) for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - 1 - x), worn = e > 6 && e < 17 - 0 && j < 3; let t = j === 0 ? 5 : j === 1 ? 4 : j === 2 ? 4 : j === 3 ? 3 : 1; if (worn && j < 2) t += 1; if (j === 0 && x % 12 === n) t -= 1; P(im, x, y0 + j, idx(WD, t)); }
        rect(im, x0 % 64, y0 + 5, x1 - x0, 1, WD[0]);
        for (const px of [x0 + 2, x1 - 4]) { P(im, px, y0 + 1, WD[0]); P(im, px + 1, y0 + 1, WD[1]); P(im, px + 1, y0 + 3, WD[2]); }
        for (const px of [x0 + 7, x1 - 8]) rect(im, px, y0 + 1, 2, 1, WD[2]);
      }
      for (const sx of [2, 34]) { P(im, sx + 1, y0 + 2, WD[1]); P(im, sx + 5, y0 + 3, IR[2]); P(im, sx + 6, y0 + 3, IR[4]); }
      rect(im, 15 + n * 3, y0 + 8, 6, 1, DP[1]);
    });
    return im;
  } },

  // 3. Brick steps: treads of bricks laid flat in stretcher bond, risers of brick on edge; wine has run down the middle of the second and fourth, darkened the mortar and dried to a crust
  { k: 'stair_brick_wine', title: 'Brick steps, wine-stained', kind: 'stair', paint() {
    const im = new Img(64, 64), stain = (x, y, n) => { if (n % 2 === 0) return 0; const c = 30 + (n === 3 ? 6 : 0), w = n === 1 ? 14 : 9, dx = Math.abs(x - c - 0.12 * ((y % 16) * 3)); return dx < w / 2 + (hash(y >> 1, n, 5) > 0.5 ? 1 : 0) ? 1 : 0; };
    steps((y0, n) => {
      for (let j = 0; j < 6; j++) for (let i = 0; i < 64; i++) { const off = (n % 2) * 6, bi = Math.floor((i + off) / 12), bx = (i + off) % 12, hv = hash(bi, n, 14); let t = j === 0 ? 5 : j === 1 ? 4 + 0 : 4; if (hv < 0.2) t -= 1; else if (hv > 0.85) t += 1; if (j === 5) t = 2; if (j === 0) t += 1; if (bx === 11) t = 1; if (j === 0 && bx === 11) t = 2; c(); function c() { let col = idx(HL, t); if (stain(i, y0 + j, n)) col = j === 0 ? CP[1] : bx === 11 || j === 5 ? CP[0] : idx(CP, j < 3 ? 1 : 0); P(im, i, y0 + j, col); } }
      for (let j = 6; j < 16; j++) for (let i = 0; i < 64; i++) { const k = Math.floor((j - 6) / 5), off = (k * 8 + n * 5) % 16, bi = Math.floor((i + off) / 16), bx = (i + off) % 16, hv = hash(bi, k * 4 + n, 15), jy = (j - 6) % 5; let t = 4 + (hv < 0.2 ? -1 : hv > 0.85 ? 1 : 0); if (jy === 0) t += 1; if (jy === 4) t = 2; if (bx === 15) t = 2; else if (bx === 14) t += 1; let col = idx(HL, t); if (stain(i, y0 + j, n)) col = jy === 4 || bx === 15 ? CP[0] : idx(CP, 1 - (hash(i >> 1, j, 3) > 0.8 ? 1 : 0)); P(im, i, y0 + j, col); }
      if (n % 2) { const c0 = 24 + (n === 3 ? 6 : 0); rect(im, c0 + 3, y0 + 15, 8, 1, BN[1]); rect(im, c0 + 5, y0 + 14, 4, 1, BN[2]); }
    });
    return im;
  } },

  // 4. Stone steps with cask runners: two oak skids laid down the stair for the casks to ride on, iron-strapped, a cleat on every step, the stone steps worn between
  { k: 'stair_cask_runners', title: 'Steps with oak cask runners', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let j = 0; j < 16; j++) for (let i = 0; i < 64; i++) { const inside = (i >= 16 && i < 48); let t; if (j < 5) t = j === 0 ? 6 : j < 4 ? 5 : 3; else { const lx = (i + n * 9) % 20, hv = hash(Math.floor((i + n * 9) / 20), n, 6); t = 3 + (hv < 0.3 ? -1 : hv > 0.78 ? 1 : 0); if (j === 5) t = 1; else if (j === 6) t += 1; if (j === 15) t -= 1; if (lx === 19) t = 1; } if (inside || true) P(im, i, y0 + j, idx(ST, t)); }
      for (const rx of [3, 49]) {
        rect(im, rx, y0 - 2, 12, 18, (i, j) => { let t = 3 + (i < 2 ? -1 : i > 9 ? 1 : 0); if (j === 0) t = 5; else if (j < 3) t = 4; if (j >= 14) t = 1; if (j === 15) t = 0; return idx(WD, t + (hash(i >> 2, n + rx, 8) > 0.85 ? -1 : 0)); });
        rect(im, rx + 5, y0 - 2, 2, 18, IR[2]); rect(im, rx + 6, y0 - 2, 1, 18, IR[3]); P(im, rx + 5, y0 + 4, IR[5]); P(im, rx + 5, y0 + 11, IR[1]);
        rect(im, rx - 1, y0 + 9, 14, 2, WD[2]); rect(im, rx - 1, y0 + 9, 14, 1, WD[4]); rect(im, rx - 1, y0 + 11, 14, 1, WD[0]);
      }
      for (let x = 20; x < 46; x += 11) P(im, x + (n % 3), y0 + 5, GM[2]);
    });
    return im;
  } },

  // 5. A sacking runner tacked down the middle of stone steps: striped hessian, tack heads along the nosing, frayed sides, a threadbare place where the stone shows
  { k: 'stair_sack_runner', title: 'Stone steps under a tacked sack runner', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => {
      for (let j = 0; j < 16; j++) for (let i = 0; i < 64; i++) { let t; if (j < 6) t = j === 0 ? 6 : j < 4 ? 5 : j === 4 ? 4 : 3; else { const lx = (i + 7 + n * 11) % 22, hv = hash(Math.floor((i + 7 + n * 11) / 22), n, 7); t = 3 + (hv < 0.3 ? -1 : hv > 0.8 ? 1 : 0); if (j === 6) t = 1; else if (j === 7) t += 1; if (j === 15) t -= 1; if (lx === 21) t = 1; } P(im, i, y0 + j, idx(ST, t)); }
      const R0 = 12, R1 = 52;
      for (let j = 0; j < 16; j++) for (let i = R0; i < R1; i++) { const e = Math.min(i - R0, R1 - 1 - i); if (j < 6) { let t = j % 2 ? 3 : 2; if (j === 0) t = 4; if (j === 5) t = 1; P(im, i, y0 + j, idx(GM, e < 1 ? 1 : t)); } else { const stripe = Math.floor((i - R0 + 2) / 5) % 2; let t = 1 + (stripe ? 0 : 1) - (j > 12 ? 1 : 0); if (j === 6) t = 0; P(im, i, y0 + j, idx(GM, e < 1 ? 0 : t)); } }
      for (let k = 0; k < 40; k += 2) { if (hash(k, n, 22) > 0.5) { P(im, R0 - 1, y0 + 1 + (k % 4), GM[1]); P(im, R1, y0 + 2 + (k % 3), GM[1]); } }
      for (const x of [R0 + 4, R0 + 12, R0 + 20, R0 + 28, R1 - 5]) { P(im, x, y0 + 1, IR[5]); P(im, x + 1, y0 + 1, IR[3]); P(im, x, y0 + 2, IR[1]); }
      if (n === 2) { rect(im, 26, y0 + 1, 10, 4, ST[4]); rect(im, 28, y0, 6, 1, ST[3]); rect(im, 24, y0 + 2, 2, 2, GM[1]); rect(im, 36, y0 + 2, 2, 2, GM[1]); }
      rect(im, R0, y0 + 5, R1 - R0, 1, GM[0]);
    });
    return im;
  } },
];
