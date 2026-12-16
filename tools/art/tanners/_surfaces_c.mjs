// Tanners' Steps surfaces, part C: floors, the ground in section (roster in _surfaces_a.mjs). Row 0 is the walking line, lit; the
// engine shows rows 0..31 at the usual depth, so the walked course and what it is bedded on sit there; the rest is the body.
//  tn_step_flags | tn_tanbark_mulch | tn_pit_flags | tn_trodden_clay | tn_duckboards | tn_dye_setts | tn_salt_flags
import { settleX, topArris, P, G, idx, hash, lift, soak, mkI, rect, fit, field, rubbleMap, paintCells, cellMap, cid, cset, pit, oldStain, bloom, stud, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, DT, RB, CP, GL, PO, WA, HL, MADDER_O, WOAD_O, WELD_O, LIQUOR, LIQUOR_O, MADDER, WOAD } from './_surfaces_kit.mjs';

// a course of big stones laid across the torus at rows y..y+h-1: widths from pat, each stone a cell; o.round rounds the top corners
// (a worn nosing) by that many px, o.dish dips the top over the middle (the hollow feet wear). Returns the stones' boxes.
function course(M, S, y, h, pat, seed, o = {}, k0 = 0) {
  const ws = fit(S, pat, seed), out = []; let x = o.x0 ?? -Math.floor(hash(seed, 1, 3) * 12), k = k0;
  for (const w of ws) { const sw = w - (o.gap ?? 1), rr = o.round ?? 0;
    for (let i = 0; i < sw; i++) { const e = Math.min(i, sw - 1 - i), cr = e < rr ? rr - e : 0, dish = o.dish && e > 4 && hash(Math.floor(i / 6), k, seed) < 0.5 ? 0 : 0;
      for (let j = cr + dish; j < h - (o.gapY ?? 1); j++) cset(M, x + i, y + j, k); }
    out.push({ k, x, w: sw, y, h }); k++; x += w; }
  return out;
}

export const ITEMS = [
  // 11. the mass of the Steps in section: a course of thick tread flags (worn into hollows, their nosings rounded where the joints
  //     meet), bedded on the older treads they were laid over: slabs with bullnosed ends, packed with small stones in dark mortar
  { k: 'tn_step_flags', title: 'Thick tread flags of the Steps, worn nosings, old treads bedded under', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 1), M = cellMap(S);
    const top = course(M, S, 0, 13, (n, q) => 30 + Math.floor(q * 22), 5, { round: 2, gap: 1 });
    const c2 = course(M, S, 13, 11, (n, q) => 22 + Math.floor(q * 20), 8, { round: 3, x0: -9 }, 100);
    const c3 = course(M, S, 24, 12, (n, q) => 26 + Math.floor(q * 18), 9, { round: 3, x0: -20 }, 200);
    const { M: R } = rubbleMap(S, { hs: [9, 10, 8, 11, 9, 10, 8, 11, 10, 6].concat([]), y0: 36, seed: 12, w: (n, q) => 7 + Math.floor(q * 12), drop: 0.3 });
    for (let y = 36; y < S; y++) for (let x = 0; x < S; x++) { const k = cid(R, x, y); if (k >= 0) cset(M, x, y, 1000 + k); }
    paintCells(im, M, (k) => k < 100 ? { R: LS, t: [3, 3.3, 2.8][k % 3], f: (x, y, e) => (y === 1 ? 0.6 : 0) } : k < 300 ? { R: hash(k, 1, 4) < 0.3 ? ST : LS, t: [2.2, 2.6, 2.4][k % 3] } : { R: hash(k, 1, 5) < 0.25 ? ST : LS, t: [1.5, 1.9, 1.7][k % 3] }, { J: [EA, 0.8], hi: 1.3, hi2: 0.4, lo: 1, lo2: 0.3, e: 0.6 });
    // the walked tops: a hollow worn in each tread where feet land (a darker shallow dish two rows under the lit arris), scuffs
    for (const s of top) { const a = s.x + 6, b = s.x + s.w - 6; for (let x = a; x < b; x++) { const f = (x - a) / (b - a); if (f > 0.18 && f < 0.82) lift(im, x, 2, -0.5); }
      for (let c = 0; c < 2; c++) { const x = s.x + 5 + Math.floor(hash(s.k, c, 6) * (s.w - 12)); for (let i = 0; i < 4; i++) lift(im, x + i, 4 + c * 3, -0.6); } }
    // the old treads' nosings: each slab's east end rounded and lit (a bullnose), the riser shadow under it
    for (const s of [...c2, ...c3]) { const x = s.x + s.w - 1; for (let j = 1; j < s.h - 3; j++) lift(im, x, s.y + j, 0.6); for (let i = -3; i < 0; i++) lift(im, x + i, s.y + s.h - 2, -0.5); }
    return topArris(settleX(im));
  } },
  // 12. spent tanbark thrown down as a walk: a loose crust of chips and curls (lit on top), pressed beds of old bark under it, darker
  //     and finer with depth, fibre lying in short flat strands
  { k: 'tn_tanbark_mulch', title: 'Spent tanbark: a loose lit crust of chips over pressed beds', kind: 'floor', paint() {
    const S = 64, im = mkI(S, WD, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const bed = Math.floor((y + Math.round(Math.sin(x * 0.2 + y * 0.05) * 1.5)) / 6); P(im, x, y, idx(y < 8 ? WD : EA, y < 8 ? 1.6 : [3.2, 2.6, 3.6, 2.8][bed % 4] - (y > 40 ? 0.6 : 0))); }
    // fibre: short flat strands two or three px long, lighter, along the beds
    for (let n = 0; n < 110; n++) { const x = Math.floor(hash(n, 1, 7) * S), y = 6 + Math.floor(hash(n, 2, 7) * (S - 6)), w = 2 + Math.floor(hash(n, 3, 7) * 3), deep = y > 36;
      for (let i = 0; i < w; i++) P(im, x + i, y, idx(deep ? EA : WD, deep ? 4.4 : 2.4 + (i === w - 1 ? 0.5 : 0))); }
    // the crust: chips 3..7 wide, 2..3 high, lit on their upper right, lying over each other along the top
    for (let n = 0; n < 46; n++) { const x = Math.floor(hash(n, 4, 7) * S), y = n < 26 ? 0 : 1 + Math.floor(hash(n, 5, 7) * 7), w = 3 + Math.floor(hash(n, 6, 7) * 5), h = 2 + (hash(n, 7, 7) < 0.4 ? 1 : 0), R = hash(n, 8, 7) < 0.25 ? RB : WD, b = R === RB ? 2.2 : 2.8 + (hash(n, 9, 7) < 0.3 ? 0.6 : 0);
      for (let j = 0; j < h; j++) for (let i = (j === h - 1 ? 1 : 0); i < w - (j === 0 && w > 4 ? 1 : 0); i++) P(im, x + i, y + j, idx(R, b + (j === 0 ? 1 : j === h - 1 ? -0.8 : 0) + (i === w - 1 ? 0.5 : 0))); }
    for (let x = 0; x < S; x++) if (G(im, x, 0) === idx(WD, 1.6)) P(im, x, 0, idx(WD, 3.2));                               // the walked line is all crust
    return topArris(settleX(im));
  } },
  // 13. the flags round a pit: big cold flags crusted with lime along their walked tops and in their joints; a drain notch cut
  //     through one flag's face (a dark slot, lime and liquor run out of it); lime efflorescence blooming in the bed under
  { k: 'tn_pit_flags', title: 'Lime-crusted pit-side flags with a drain notch', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 1), M = cellMap(S);
    const top = course(M, S, 0, 15, (n, q) => 36 + Math.floor(q * 26), 21, { round: 1 });
    const { M: R } = rubbleMap(S, { hs: [10, 12, 9, 11, 10, 12, 10, 11, 10, 8], y0: 15, seed: 22, w: (n, q) => 9 + Math.floor(q * 14), drop: 0.35 });
    for (let y = 15; y < S; y++) for (let x = 0; x < S; x++) { const k = cid(R, x, y); if (k >= 0) cset(M, x, y, 100 + k); }
    paintCells(im, M, (k) => k < 100 ? { R: ST, t: [3, 3.3, 2.7][k % 3] } : { R: hash(k, 1, 4) < 0.5 ? ST : LS, t: [1.6, 2, 1.8][k % 3] }, { J: [EA, 0.8], hi: 1.2, hi2: 0.4, lo: 1, e: 0.6 });
    // the lime crust: pale clusters along the walked top (row 1..2) and down every joint of the top course
    for (let x = 0; x < S; x++) { if (hash(x >> 1, 1, 23) < 0.55) { P(im, x, 1, idx(BN, 2)); if (hash(x >> 1, 2, 23) < 0.5) P(im, x, 2, idx(BN, 1.4)); } }
    for (const s of top) { const jx = s.x + s.w; for (let j = 1; j < 14; j++) if (hash(j >> 1, s.k, 24) < 0.7) { P(im, jx, j, idx(BN, 1.4 - (j > 9 ? 0.6 : 0))); if (j < 6) P(im, jx - 1, j, idx(BN, 1)); } }
    // the drain notch: a slot 6 wide through the face of one flag, its lip lit, lime and liquor run out down the face and the bed
    const nx = top[1].x + 14; rect(im, nx, 2, 6, 3, (i, j) => idx(EA, j === 0 ? 0.4 : i === 5 ? 1.6 : 1)); for (let i = 0; i < 6; i++) P(im, nx + i, 5, idx(ST, 3.6));
    // what ran out of it: a liquor stain down the flag's face, wider at the lip, and a lime crust along its west edge, both unbroken
    for (let j = 6; j < 26; j++) { const w = j < 10 ? 4 : j < 18 ? 3 : 2, xo = nx + 1 + (j > 17 ? 1 : 0); for (let i = 0; i < w; i++) soak(im, xo + i, j, LIQUOR_O, i === 1 ? -1 : 0); if (j < 15) P(im, xo - 1, j, idx(BN, j < 9 ? 1.6 : 1.2)); }
    // efflorescence in the bed: white crust along joints, in clusters
    for (let n = 0; n < 30; n++) { const x = Math.floor(hash(n, 1, 25) * S), y = 16 + Math.floor(hash(n, 2, 25) * 100); if (cid(M, x, y) >= 0 || cid(M, x + 1, y) >= 0) continue; P(im, x, y, idx(BN, 1.2)); P(im, x + 1, y, idx(BN, 0.8)); if (cid(M, x, y + 1) < 0) P(im, x, y + 1, idx(BN, 0.6)); }
    return topArris(settleX(im));
  } },
  // 14. the yard's trodden clay: a hard crust beaten by boots (dips where heels came down), clay beds under it, bark flecks and clotted
  //     hair from the beam-house trodden in, and a lens of old lime
  { k: 'tn_trodden_clay', title: 'Trodden clay with bark and hair', kind: 'floor', paint() {
    const S = 64, im = mkI(S, DT, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const b = Math.floor((y + Math.round(Math.sin(x * 0.15 + y * 0.03) * 2)) / 7); P(im, x, y, idx(DT, y === 0 ? 4 : y === 1 ? 3.4 : y < 4 ? 2.8 : [2.2, 1.7, 2.5, 1.9, 2.3][b % 5] - (y > 44 ? 0.5 : 0))); }
    // heel dips: the crust pressed down in 5..7 px stretches (the lit line drops one row there)
    for (const x0 of [6, 27, 45]) { for (let i = 0; i < 6; i++) { P(im, x0 + i, 0, idx(DT, 3.4)); P(im, x0 + i, 1, idx(DT, 3)); P(im, x0 + i, 2, idx(DT, i === 0 || i === 5 ? 2.8 : 2)); } }
    // bark flecks lying flat, hair in curled clots, a lime lens
    for (let n = 0; n < 22; n++) { const x = Math.floor(hash(n, 1, 8) * S), y = 4 + Math.floor(hash(n, 2, 8) * 56), w = 2 + Math.floor(hash(n, 3, 8) * 3); for (let i = 0; i < w; i++) P(im, x + i, y, idx(WD, 2.8 + (i === w - 1 ? 0.6 : 0))); }
    for (let n = 0; n < 9; n++) { const x = Math.floor(hash(n, 4, 8) * S), y = 5 + Math.floor(hash(n, 5, 8) * 50), R = hash(n, 6, 8) < 0.5 ? FC : GM; for (const [i, j, t] of [[0, 1, 1.4], [1, 0, 2.2], [2, 0, 1.8], [3, 1, 1.4], [2, 2, 1.2], [1, 2, 1.6]]) P(im, x + i, y + j, idx(R, t)); }
    for (let x = 0; x < 12; x++) { const h = x < 2 || x > 9 ? 1 : x < 4 || x > 7 ? 2 : 3, yy = 31 - Math.floor(h / 2); for (let j = 0; j < h; j++) P(im, 26 + x, yy + j, j === 0 ? idx(BN, 0.9) : idx(LM, 0.6 + (x > 6 ? 0.4 : 0))); }
    return topArris(settleX(im));
  } },
  // 15. duckboards over the mud gutter: slats laid along the walk (the edge of one long slat is the walking line), nailed to cross
  //     battens (their end grain seen in a row) that sit on the mud; under them the gutter: a LEVEL skin of tan liquor, mud beds below
  { k: 'tn_duckboards', title: 'Duckboards on cross battens over a mud gutter', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1.6);
    // the slat: rows 0..4, butt joints every 40ish, a nail head over each batten
    const joints = [18, 61, 100];
    for (let x = 0; x < S; x++) for (let j = 0; j < 5; j++) { const jt = joints.includes(x); P(im, x, j, jt && j > 0 ? idx(EA, 1) : idx(WD, [4.2, 3.4, 3, 2.6, 1.6][j] + (hash(Math.floor(x / 7), j, 9) < 0.15 && j > 0 && j < 4 ? -0.6 : 0))); }
    // the space under the slat (rows 5..10) dark, the battens' end grain 7 wide every 16, standing on the mud
    for (let x = 0; x < S; x++) for (let j = 5; j < 11; j++) P(im, x, j, idx(EA, j === 5 ? 0 : 0.6));
    for (let b = 0; b < S / 16; b++) { const x0 = b * 16 + 5; rect(im, x0, 5, 7, 6, (i, j) => idx(WD, (j === 0 ? 1.6 : 2.6) + (i === 6 ? 0.6 : i === 0 ? -0.6 : 0) + ((i === 3 && j === 3) || (i === 2 && j === 2) ? -0.8 : 0) - (j === 5 ? 0.8 : 0)));
      stud(im, x0 + 2, 1, IR, 2.6); }
    // the liquor skin: level, a lit line, two dark rows, then the mud: soft beds of dirt, darker with depth, a lens of bark
    for (let x = 0; x < S; x++) { P(im, x, 11, idx(WD, 3)); P(im, x, 12, idx(WD, 1.6)); P(im, x, 13, idx(EA, 1.4)); }
    for (let b = 0; b < S / 16; b++) { const x0 = b * 16 + 5; for (let i = 0; i < 7; i++) P(im, x0 + i, 11, idx(WD, 1.4)); }   // the battens stand in it
    for (let y = 14; y < S; y++) for (let x = 0; x < S; x++) { const bd = Math.floor((y + Math.round(Math.sin(x * 0.07 + y * 0.1) * 2)) / 9); P(im, x, y, idx(DT, [1.6, 2, 1.4, 1.8][bd % 4] - (y > 70 ? 0.5 : 0) + (y === 14 ? 0.4 : 0))); }
    for (let n = 0; n < 26; n++) { const x = Math.floor(hash(n, 1, 9) * S), y = 18 + Math.floor(hash(n, 2, 9) * 100), w = 2 + Math.floor(hash(n, 3, 9) * 4); for (let i = 0; i < w; i++) P(im, x + i, y, idx(WD, 2.2 + (i === w - 1 ? 0.4 : 0))); }
    // a sunken old batten in the mud, half rotted
    rect(im, 70, 40, 8, 6, (i, j) => idx(WD, 1.4 + (j === 0 ? 0.6 : 0) + (i === 7 ? 0.4 : 0) - (i === 0 ? 0.4 : 0)));
    return topArris(settleX(im));
  } },
  // 16. the dye yard: squared setts in a single course on a sand bed, the joints between them packed with grit stained by every
  //     dye that was ever spilled (dull: madder, woad, weld); the stain has soaked down into the sand under each joint
  { k: 'tn_dye_setts', title: 'Dye-yard setts, their joints stained dull, the stain soaked into the bed', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2.4), M = cellMap(S);
    const setts = course(M, S, 0, 10, (n, q) => 11 + Math.floor(q * 6), 31, { round: 1, gap: 2 });
    paintCells(im, M, (k) => ({ R: hash(k, 1, 32) < 0.35 ? ST : LS, t: hash(k, 1, 32) < 0.35 ? [2.8, 3.1, 2.5][k % 3] : [2.8, 3.2, 2.6][k % 3] }), { J: [DT, 1.6], hi: 1.4, hi2: 0.4, lo: 1, e: 0.6 });
    // the sand bed (rows 10..17): fine sand in two tones, packed; then hardcore of small stones in clay
    for (let y = 10; y < 18; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, (y === 10 ? 2.4 : 3.2) + (hash(x >> 1, y >> 1, 33) < 0.3 ? -0.6 : 0) - (y > 15 ? 0.6 : 0)));
    const { M: R } = rubbleMap(S, { hs: [8, 7, 9, 8, 7, 9, 8, 7, 9, 8, 7, 9, 4], y0: 18, seed: 34, w: (n, q) => 5 + Math.floor(q * 9), drop: 0.3, round2: 0.6 });
    for (let y = 18; y < S; y++) for (let x = 0; x < S; x++) { const k = cid(R, x, y); if (k < 0) { P(im, x, y, idx(DT, 1.4)); continue; } const up = cid(R, x, y - 1) !== k, dn = cid(R, x, y + 1) !== k; P(im, x, y, idx(hash(k, 1, 35) < 0.5 ? LS : ST, 1.7 + (up ? 0.8 : dn ? -0.6 : 0) - (y > 70 ? 0.3 : 0))); }
    // the joints: grit stained each its own dye, and the stain soaked down into the sand under it
    setts.forEach((s, n) => { const jx = s.x + s.w, D = [MADDER_O, WOAD_O, WELD_O, MADDER_O, LIQUOR_O][Math.floor(hash(n, 1, 36) * 5)];
      for (let j = 1; j < 10; j++) { soak(im, jx, j, D, j < 3 ? 1 : 0); soak(im, jx + 1, j, D, j < 3 ? 0 : -1); }
      const len = 5 + Math.floor(hash(n, 2, 36) * 9); for (let j = 10; j < 10 + len; j++) { soak(im, jx + (j > 14 && hash(n, 3, 36) < 0.5 ? 1 : 0), j, D, 0); if (j < 10 + len - 3) soak(im, jx + 1, j, D, 0); } });
    return topArris(settleX(im));
  } },
  // 17. the hide-floor: cold flags under a skin of wet salt: the crust lies lumpy along the walked tops and packs the joints; where the
  //     brine pooled the stone is dark and wet; it has run down the flags' faces; a second course of flags under, bedded in lime
  { k: 'tn_salt_flags', title: 'Hide-floor flags under a skin of wet salt', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 1), M = cellMap(S);
    const top = course(M, S, 0, 14, (n, q) => 34 + Math.floor(q * 24), 41, { round: 1 });
    const c2 = course(M, S, 14, 16, (n, q) => 40 + Math.floor(q * 26), 42, { round: 1, x0: -26 }, 100);
    const { M: R } = rubbleMap(S, { hs: [11, 12, 10, 12, 11, 12, 10, 10, 10], y0: 30, seed: 43, w: (n, q) => 10 + Math.floor(q * 14), drop: 0.3 });
    for (let y = 30; y < S; y++) for (let x = 0; x < S; x++) { const k = cid(R, x, y); if (k >= 0) cset(M, x, y, 200 + k); }
    paintCells(im, M, (k) => k < 100 ? { R: ST, t: [2.8, 3.1, 2.6][k % 3] } : k < 200 ? { R: ST, t: [2.1, 2.4, 1.9][k % 3] } : { R: hash(k, 2, 44) < 0.5 ? ST : DT, t: [1.5, 1.8, 1.6][k % 3] }, { J: [LM, 0.4], hi: 1.2, hi2: 0.4, lo: 1, e: 0.6 });
    // the brine: dark wet patches soaked into the flags' faces under the crust (ragged, a step down), and runs down from them
    for (const s of top) { const x0 = s.x + 4 + Math.floor(hash(s.k, 1, 45) * Math.max(1, s.w - 22)), w = 10 + Math.floor(hash(s.k, 2, 45) * 10);
      for (let j = 3; j < 12; j++) { const a = (hash(j >> 1, s.k, 48) < 0.5 ? 1 : 0) + Math.floor((j - 3) / 4), b = w - (hash(j >> 1, s.k, 49) < 0.5 ? 1 : 0) - Math.floor((j - 3) / 3); for (let i = a; i < b; i++) if (cid(M, x0 + i, j) === s.k) lift(im, x0 + i, j, -1); }
      for (const dx of [3, 7]) for (let j = 12; j < 20 + dx; j++) if (cid(M, x0 + dx, j) >= 0) lift(im, x0 + dx, j, -1); }
    // the salt: lumps 2..5 wide on the walked top (rows 0..2), pale with a lit upper face; packed into every joint; crystals glint
    for (let x = 0; x < S; x++) { const q = hash(x >> 1, 1, 46); P(im, x, 0, idx(BN, q < 0.6 ? 2.2 : 1.6)); if (q < 0.7) P(im, x, 1, idx(BN, 1.4 + (hash(x >> 2, 2, 46) < 0.3 ? 0.6 : 0))); if (q < 0.3) P(im, x, 2, idx(BN, 1.2)); }
    for (const s of [...top, ...c2]) { const jx = s.x + s.w; for (let j = s.y + (s.y ? 0 : 2); j < s.y + s.h - 1; j++) if (hash(j, s.k, 47) < 0.75) P(im, jx, j, idx(BN, 1.4 + (j < s.y + 4 ? 0.6 : 0))); }
    for (let n = 0; n < 12; n++) { const x = Math.floor(hash(n, 3, 46) * S); P(im, x, 0, idx(BN, 3)); P(im, x + 1, 0, idx(BN, 3)); }
    return topArris(settleX(im));
  } },
];
