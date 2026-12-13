// Oubliette surfaces, part C: five ceilings (seen from below).
//  18 barrel_vault   Low barrel vault with ribs        transverse ribs every 32 px, voussoir courses between, tie-rod anchor plates
//  19 groin_rough    Rough groin vault                 diagonal groins crossing, rubble webs, a plain boss at each crossing
//  20 rock_roots     Rock ceiling with roots           dark facets, roots creeping across with hair-roots, a seep stain
//  21 beams_hurdles  Beams and wattle hurdles          oak beams every 32 px, woven withy hurdles between, iron staples
//  22 iron_saltire   Brick vault with iron saltires    brick in stretcher bond held by crossing iron straps, bolts at the crossings
import { Img, idx, hash, ST, DP, IR, GR, HL, BN, MI, RU, WD, BK, M, P, Gt, rect, hl, vl, canvas, line, blob, pn, fb, rnd, genRows, layout, blk, crack } from './_surfaces_kit.mjs';

export const CEILINGS = [
  { k: 'barrel_vault', title: 'Low barrel vault with ribs', kind: 'ceiling', paint() {
    const im = canvas(DP, 1), bl = layout(genRows(201, Array(8).fill(8), 10, 16, 4)).filter((b) => true);
    for (const b of bl) blk(im, b, ST, 2 + (hash(b.id, 1, 2) < 0.3 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 0, w: 0, lo: 1, t: (i, j) => (fb(b.x + i, b.y + j, 6, 4) > 0.65 ? 1 : 0) });
    // ribs: 8 px wide bands of cut ashlar, lit on the right
    for (const x0 of [0, 32]) { for (let y = 0; y < 64; y++) for (let i = 0; i < 9; i++) { const j = y % 8; let t = 4; if (i === 0) t = 2; else if (i === 8) t = 1; else if (i >= 6) t = 5; if (j === 7) t = 1; P(im, x0 + 12 + i - 4, y, idx(ST, t)); } }
    // tie-rod anchor plates on the ribs: a square plate and the rod end
    for (const [x, y] of [[8, 14], [40, 46]]) { rect(im, x, y, 6, 6, (i, j) => (i === 0 || j === 5 ? IR[1] : j === 0 ? IR[5] : IR[3])); rect(im, x + 2, y + 2, 2, 2, IR[0]); P(im, x + 3, y + 2, IR[5]); }
    for (const [x, y] of [[8, 14]]) vl(im, x + 2, y + 6, 0, IR[3]);
    // lime run
    crack(im, 24, 20, 10, MI[2], 4, { dx: 0, dy: 1, side: 0.2 });
    return im;
  } },

  { k: 'groin_rough', title: 'Rough groin vault', kind: 'ceiling', paint() {
    const im = new Img(64, 64), r = rnd(9);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const a = ((x + y) % 64 + 64) % 64, b = ((x - y) % 64 + 64) % 64, da = Math.min(a, 64 - a), db = Math.min(b, 64 - b), d = Math.min(da, db) / 1.414;
      const n = fb(x, y, 13, 6); let t = 2 + (n > 0.62 ? 1 : n < 0.34 ? -1 : 0);
      // rubble webs: a course line every 6 px parallel to the nearest groin
      const course = (da < db ? b : a); if (d > 4.5 && (Math.floor(course / 5) % 2 === 0) && course % 5 === 4) t = 0;
      if (d < 1.4) t = 6; else if (d < 3.2) t = 5; else if (d < 4.2) t = 1;
      // light from the upper right: the groin running up-right is lit more
      if (d < 2.2 && db < da) t -= 1;
      im.d[y * 64 + x] = idx(ST, t);
    }
    for (const [x, y] of [[0, 0], [32, 32]]) { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) P(im, x + i, y + j, idx(ST, i + j * 0 > 0 ? 5 : j < 0 ? 5 : 3)); P(im, x + 1, y - 1, ST[7]); P(im, x, y, ST[1]); }
    return im;
  } },

  { k: 'rock_roots', title: 'Rock ceiling with roots', kind: 'ceiling', paint() {
    const im = new Img(64, 64), R = [DP[0], DP[1], DP[2], DP[3], DP[4], ST[2]], S = [], r = rnd(27);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) S.push([(i + 0.5 + (j & 1 ? 0.5 : 0) + (r() - 0.5) * 0.5) * 16, (j + 0.5 + (r() - 0.5) * 0.5) * 16, Math.floor(r() * 4)]);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { let d1 = 1e9, d2 = 1e9, id = 0; for (let s = 0; s < S.length; s++) { let dx = x - S[s][0], dy = y - S[s][1]; dx -= Math.round(dx / 64) * 64; dy -= Math.round(dy / 64) * 64; const d = Math.hypot(dx * 0.8, dy); if (d < d1) { d2 = d1; d1 = d; id = s; } else if (d < d2) d2 = d; }
      im.d[y * 64 + x] = d2 - d1 < 1.1 ? R[0] : R[2 + (S[id][2] === 3 ? 2 : S[id][2] % 2) - (d2 - d1 < 2.2 ? 1 : 0)]; }
    // roots: thick ones creeping across (wrapping), a lit upper edge, hair roots dropping
    const root = (x0, y0, amp, ph, thick) => { for (let x = 0; x < 64; x++) { const y = Math.round(y0 + Math.sin((x / 64) * Math.PI * 2 + ph) * amp + Math.sin((x / 64) * Math.PI * 6 + ph) * 1.2);
      for (let j = 0; j < thick; j++) P(im, x, y + j, idx(BK, j === 0 ? 4 : j === thick - 1 ? 1 : 3 - (j > thick / 2 ? 1 : 0))); if (x % 13 === 5) for (let h = 1; h < 5 + (x % 3) * 2; h++) P(im, x + (h > 3 ? 1 : 0), y + thick - 1 + h, BK[h > 4 ? 1 : 2]); } };
    root(16, 6, 4, 0.4, 4); root(44, 5, 3, 2.2, 3);
    for (let j = 0; j < 22; j++) { const x = 8 + Math.round(Math.sin(j / 4) * 1.5); P(im, x, 8 + j, R[0]); }
    for (let j = 0; j < 12; j++) P(im, 52, 12 + j, R[0]);
    P(im, 52, 24, MI[2]); P(im, 52, 25, MI[2]);
    return im;
  } },

  { k: 'beams_hurdles', title: 'Beams and wattle hurdles', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    // hurdles: withies woven over and under stakes (basket weave 4 px)
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const cx = Math.floor(x / 4), cy = Math.floor(y / 4), over = (cx + cy) & 1;
      const lx = x % 4, ly = y % 4; let t; if (over) t = ly === 0 ? 4 : ly === 3 ? 2 : 3; else t = lx === 0 ? 2 : lx === 3 ? 4 : 3;
      if (lx === 0 && ly === 0) t = 1; im.d[y * 64 + x] = idx(WD, t - 1 + (hash(cx, cy, 9) < 0.2 ? -1 : 0)); }
    // oak beams: 10 px wide, vertical, every 32 px, lit east
    for (const x0 of [4, 36]) for (let y = 0; y < 64; y++) for (let i = 0; i < 12; i++) { let t = 3; if (i === 0) t = 0; else if (i === 1) t = 2; else if (i >= 10) t = 5 - (i === 11 ? 1 : 0); else if (i >= 8) t = 4; if ((y + x0) % 21 > 17 && i > 2 && i < 8) t -= 1; P(im, x0 + i, y, idx(WD, t)); }
    for (const [x0, y] of [[4, 12], [36, 44], [4, 52], [36, 20]]) { P(im, x0 + 5, y, IR[4]); P(im, x0 + 6, y, IR[2]); P(im, x0 + 5, y + 1, IR[1]); }
    // iron staples with a ring, for hanging irons
    for (const [x, y] of [[40, 30], [8, 38]]) { rect(im, x - 1, y, 5, 2, IR[3]); P(im, x + 3, y, IR[5]); rect(im, x, y + 2, 3, 3, (i, j) => (i === 1 && j === 1 ? WD[0] : IR[2])); }
    return im;
  } },

  { k: 'iron_saltire', title: 'Brick vault with iron saltires', kind: 'ceiling', paint() {
    const im = canvas(HL, 1), bl = layout(Array.from({ length: 16 }, (_, r) => [4, Array(8).fill(8), (r % 2) * 4]));
    for (const b of bl) blk(im, b, HL, 2 + (hash(b.id, 1, 4) < 0.3 ? 1 : 0) - (hash(b.id, 2, 4) < 0.15 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 0, w: 0, lo: 0 });
    // saltire straps: two flat bars crossing, 4 px wide, period 64 (one cross at centre, one on the corner)
    const bar = (x, y, d) => { const a = ((x + d * y) % 64 + 64) % 64; return Math.min(a, 64 - a); };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const da = bar(x, y, 1) , db = bar(x, y, -1); const d = Math.min(da, db);
      if (d < 3) { const lit = (da < db) ? 0 : 1; P(im, x, y, d === 0 ? IR[5] : d === 1 ? IR[3] : IR[1]); if (d === 0 && lit) P(im, x, y, IR[4]); } }
    for (const [x, y] of [[0, 0], [32, 32], [0, 32], [32, 0]]) { rect(im, x - 2, y - 2, 4, 4, IR[4]); P(im, x, y - 2, IR[5]); P(im, x + 1, y - 2, IR[5]); P(im, x - 2, y + 1, IR[1]); P(im, x - 1, y + 1, IR[1]); }
    for (let k = 0; k < 6; k++) { const x = 8 + k * 9 % 56, y = 14 + (k * 23) % 40; if (Gt(im, x, y) !== IR[1]) { vl(im, x, y, 4, RU[0]); } }
    return im;
  } },
];
