// Tanners' Steps surfaces, part C: floors, the ground in section (roster in _surfaces_a.mjs). Row 0 is the walking line, lit; the
// engine shows rows 0..31 at the usual depth, so the walked course and what it is bedded on sit there; the rest is the body.
//  tn_step_flags | tn_tanbark_mulch | tn_pit_flags | tn_trodden_clay | tn_duckboards | tn_dye_setts | tn_salt_flags
import { settleX, topArris, P, G, idx, hash, lift, soak, mkI, rect, fit, field, rubbleMap, paintCells, cellMap, cid, cset, pit, oldStain, bloom, stud, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, DT, RB, CP, GL, PO, WA, HL, MADDER_O, WOAD_O, WELD_O, LIQUOR, LIQUOR_O, MADDER, WOAD, CPP } from './_surfaces_kit.mjs';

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
  // 12. spent tanbark thrown down as a walk: packed chips, every one a 2..4 px cluster lying flat (lit on its top, a dark gap under it),
  //     tan inner bark, grey outer bark and old black bark mixed; the crust at the top looser and lit, the pack closer and darker below
  { k: 'tn_tanbark_mulch', title: 'Spent tanbark: packed chips, loose and lit at the crust', kind: 'floor', paint() {
    const S = 128, im = mkI(S, BK, 1);
    for (let x = 0; x < S; x++) for (let j = 0; j < 2; j++) P(im, x, j, idx(WD, 2.6 - j * 0.6));
    // the chips lie in clumps of one kind (fresh tan, old brown bark, wet and dark, now and then a greyed one): each clump four to seven
    // chips 2..4 wide and 2..3 deep, packed overlapping, every chip lit along its top and east end with a shadow row under it
    const cl = []; for (let n = 0; n < 430; n++) cl.push([Math.floor(hash(n, 1, 61) * S), Math.floor(hash(n, 2, 61) * S), n]);
    cl.sort((p, q) => q[1] - p[1]);
    for (const [cx, cy, n] of cl) { const q = hash(n, 3, 61), [R, b] = q < 0.38 ? [WD, 2.4] : q < 0.7 ? [BK, 2.4] : q < 0.94 ? [WD, 1.4] : [LM, 0.8], m = 4 + Math.floor(hash(n, 4, 61) * 4);
      const ch = []; for (let c = 0; c < m; c++) ch.push([cx + Math.round((hash(n, c, 62) - 0.5) * 10), cy + Math.round((hash(n, c, 63) - 0.5) * 6), c]);
      ch.sort((p, q) => q[1] - p[1]);
      for (const [x, y, c] of ch) { const w = 2 + Math.floor(hash(n, c, 64) * 3), h = hash(n, c, 65) < 0.3 ? 3 : 2, d = Math.min(1, (((y % S) + S) % S) / 110) * 0.6, tb = b + (hash(n, c, 66) - 0.5) * 0.5;
        for (let i = 0; i < w; i++) { for (let j = 0; j < h; j++) P(im, x + i, y + j, idx(R, tb - d + (j === 0 ? 0.6 : 0) + (i === w - 1 && j > 0 ? 0.3 : 0) + (j === h - 1 && h === 3 ? -0.3 : 0) + (y < 3 ? 0.4 : 0))); P(im, x + i, y + h, idx(EA, 0.3)); } } }
    for (let x = 0; x < S; x++) lift(im, x, 0, 0.6);
    return topArris(settleX(im));
  } },
  // 13. the flags round a pit: a course of long kerb flags (lime crusted in clusters along their tops and packed in their joints), one
  //     with a drain notch cut 6 wide through its top, a lime lip round the cut and the liquor's stain run down the face under it;
  //     under the kerb the pit's lining of tall upright slabs
  { k: 'tn_pit_flags', title: 'Pit kerb flags, lime crusted, a drain notch with a lime lip', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 0.6), M = cellMap(S);
    const top = course(M, S, 0, 17, (n, q) => 40 + Math.floor(q * 18), 31, { round: 1, gap: 1 });
    for (const [y0, h, sd] of [[17, 37, 32], [54, 37, 33], [91, 37, 34]]) course(M, S, y0, h, (n, q) => 18 + Math.floor(q * 12), sd, { round: 0 }, 100 * (sd - 31));
    paintCells(im, M, (k) => k < 100 ? { R: ST, t: [3.4, 3.1, 3.6][k % 3] } : { R: ST, t: [2.1, 2.4, 1.9, 2.2][k % 4] - (k >= 300 ? 0.3 : 0) }, { J: [EA, 0.6], hi: 1.3, hi2: 0.4, lo: 1, e: 0.6 });
    // the lining's tooled margins: a band two in from each slab's edge, east lit, west dark
    // lime: crusts 2..4 wide on the kerb's top rows, in clusters with gaps; packed into the kerb's joints
    let x = 0; while (x < S) { const w = 2 + Math.floor(hash(x, 1, 35) * 3), gap = 1 + Math.floor(hash(x, 2, 35) * 4); if (hash(x, 3, 35) < 0.6) for (let i = 0; i < w; i++) { P(im, x + i, 1, idx(LM, i === w - 1 ? 3 : 2.4)); if (i > 0 && w > 2) P(im, x + i, 2, idx(LM, 1.6)); } x += w + gap; }
    for (const s of top) { const jx = s.x + s.w; for (let j = 1; j < 15; j++) if (hash(j >> 1, s.k, 36) < 0.7) P(im, jx, j, idx(LM, 1.8 + (j < 4 ? 0.6 : 0))); }
    // the drain notch: 6 wide, 6 deep; its west face lit (it faces the light), its east face and back in shadow, its floor lit
    const nx = top[1].x + 18;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) P(im, nx + i, j, i === 0 ? idx(ST, 4.2) : i === 1 ? idx(ST, 2.4) : idx(EA, j < 2 ? 0 : 0.6));
    for (let i = 0; i < 6; i++) P(im, nx + i, 6, idx(ST, 4 - (i > 3 ? 0.6 : 0)));
    for (const [i, j, t] of [[-3, 0, 2.6], [-2, 0, 3], [-1, 0, 3], [-2, 1, 2], [-1, 1, 2.4], [6, 0, 3], [7, 0, 3], [8, 0, 2.6], [6, 1, 2.4], [7, 1, 2], [1, 7, 2.4], [2, 7, 2.6], [3, 7, 2.6], [4, 7, 2.2]]) P(im, nx + i, j, idx(LM, t));
    for (let j = 8; j < 17; j++) { const w = j < 11 ? 4 : 3; for (let i = 0; i < w; i++) soak(im, nx + 1 + i + (j > 12 ? 1 : 0), j, LIQUOR_O, i === 1 ? -1 : 0); P(im, nx + (j > 12 ? 1 : 0), j, idx(LM, j < 12 ? 1.6 : 1.2)); }
    return topArris(settleX(im));
  } },
  // 14. the yard's trodden clay: a hard crust with the dints of boots in it (a shadowed hollow, its far rim lit), the clay under it
  //     in uneven beds; bark chips and clots of hair trodden into it in clusters, a few pebbles
  { k: 'tn_trodden_clay', title: 'Trodden clay: boot dints, bark and hair trodden in', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 2);
    // the clay is not layered: one trodden mass, pressed flat; in it dry clods (lit on top) and wet pockets (dark), flattened by feet
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, y < 4 ? [3.4, 3, 2.6, 2.3][y] : 2.1 - Math.min(0.5, y / 220)));
    for (let n = 0; n < 60; n++) { const cx = Math.floor(hash(n, 1, 78) * S), cy = 7 + Math.floor(hash(n, 2, 78) * (S - 10)), rx = 2 + hash(n, 3, 78) * 4, ry = 1 + hash(n, 4, 78) * 1.6, dry = hash(n, 5, 78) < 0.45;
      for (let j = -Math.ceil(ry); j <= Math.ceil(ry); j++) for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++) { if ((i * i) / (rx * rx) + (j * j) / (ry * ry) > 1) continue; const top = (i * i) / (rx * rx) + ((j - 1) * (j - 1)) / (ry * ry) > 1;
        lift(im, cx + i, cy + j, dry ? (top ? 1.4 : 0.8) : (top ? -0.6 : -1)); } }
    // grit in the clay: 2..3 px clusters a step up or down
    for (let n = 0; n < 90; n++) { const x = Math.floor(hash(n, 1, 76) * S), y = 5 + Math.floor(hash(n, 2, 76) * (S - 6)), d = hash(n, 3, 76) < 0.5 ? -1 : 1; lift(im, x, y, d); lift(im, x + 1, y, d); if (hash(n, 4, 76) < 0.5) lift(im, x, y + 1, d); }
    // boot dints: a hollow in the crust, shadowed, its east rim catching the light; a heel's smaller, deeper dint beside some
    for (const [x0, w, d] of [[8, 11, 3], [21, 6, 4], [52, 12, 3], [87, 10, 3], [99, 6, 4], [116, 9, 2]]) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, dd = Math.max(1, Math.round(Math.sin(u * Math.PI) * d));
      for (let j = 0; j < dd; j++) P(im, x0 + i, j, idx(DT, 1.2 + j * 0.3 + (u > 0.8 ? 1.2 : 0))); P(im, x0 + i, dd, idx(DT, u > 0.5 ? 3.4 : 2.8)); }
    // clusters trodden in: bark chips (2..4 x 1..2), hair clots (a curl of 5..6 px), pebbles (2 x 2)
    for (let n = 0; n < 70; n++) { const x = Math.floor(hash(n, 1, 73) * S), y = 5 + Math.floor(hash(n, 2, 73) * (S - 8)), q = hash(n, 3, 73);
      if (q < 0.5) { const w = 2 + Math.floor(hash(n, 4, 73) * 3), R = hash(n, 5, 73) < 0.6 ? WD : BK, b = R === WD ? 2.6 : 3; for (let i = 0; i < w; i++) { P(im, x + i, y, idx(R, b + 0.6)); if (hash(n, 6, 73) < 0.5) P(im, x + i, y + 1, idx(R, b - 0.6)); } }
      else if (q < 0.8) { const R = hash(n, 4, 73) < 0.5 ? FC : GM; for (const [i, j, t] of [[0, 0, 2.2], [1, 0, 2.6], [2, 1, 2.2], [3, 1, 1.8], [4, 2, 1.4], [1, 1, 1.2], [2, 2, 1]]) P(im, x + i, y + j, idx(R, t)); }
      else { P(im, x, y, idx(ST, 3)); P(im, x + 1, y, idx(ST, 3.8)); P(im, x, y + 1, idx(ST, 1.8)); P(im, x + 1, y + 1, idx(ST, 2.4)); } }
    return topArris(settleX(im));
  } },
  // 15. duckboards over the gutter, in section: the slats' sawn ends in a row (each lit on top and east), nailed down to a bearer that
  //     runs along the walk; the bearer rests on the gutter's stone side; under the slats the dark channel, and ten px down the mud,
  //     lying level, a wet sheen on it, darker as it goes down
  { k: 'tn_duckboards', title: 'Duckboard slat ends on a bearer over a dark channel, mud below', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 0.4), SW = 20, mudY = 14;
    for (let x = 0; x < S; x++) { const i = x % 8, q = hash(x >> 3, 1, 81); for (let j = 0; j < 4; j++) P(im, x, j, i === 7 ? (j === 0 ? idx(WD, 1.6) : EA[0]) : idx(WD, [3.6, 2.8, 2.4, 1.6][j] + (q < 0.3 ? -0.4 : q > 0.75 ? 0.3 : 0) + (i === 6 && j > 0 ? 0.6 : i === 0 && j > 0 ? -0.5 : 0))); }
    for (let x = 0; x < S; x++) for (let j = 0; j < 5; j++) P(im, x, 4 + j, idx(WD, [2.8, 2.2, 2.2, 2, 1.1][j] + (j > 0 && j < 4 && hash(x >> 2, j, 82) < 0.15 ? -0.5 : 0)));
    for (let x = 2; x < S; x += 16) { P(im, x, 5, IR[2]); P(im, x + 1, 5, IR[3]); P(im, x, 6, IR[1]); P(im, x + 1, 6, IR[2]); }
    // the channel: dark, the mud lying level in it, a wet sheen in short runs on its top, beds darker as they go down
    for (let y = mudY; y < S; y++) for (let x = SW; x < S; x++) { const d = y - mudY, q = hash(x >> 3, d >> 3, 83); P(im, x, y, idx(DT, d === 0 ? 2.8 : d === 1 ? 2.2 : 1.7 - Math.min(0.8, d / 90) + (q < 0.25 ? -0.3 : 0))); }
    for (let n = 0; n < 9; n++) { const x = SW + 3 + Math.floor(hash(n, 1, 84) * (S - SW - 10)), w = 3 + Math.floor(hash(n, 2, 84) * 5); for (let i = 0; i < w; i++) P(im, x + i, mudY, idx(ST, 4 + (i === 1 ? 0.6 : 0))); }
    for (let n = 0; n < 30; n++) { const x = SW + Math.floor(hash(n, 3, 84) * (S - SW - 4)), y = mudY + 4 + Math.floor(hash(n, 4, 84) * (S - mudY - 6)), w = 2 + Math.floor(hash(n, 5, 84) * 3), R = hash(n, 6, 84) < 0.5 ? BK : ST; for (let i = 0; i < w; i++) { P(im, x + i, y, idx(R, 2.6)); P(im, x + i, y + 1, idx(R, 1.6)); } }
    // the gutter's stone side, coursed, lit on top and east, carrying the bearer
    for (let y = 9; y < S; y++) { const c = Math.floor((y - 9) / 9), j = (y - 9) % 9, off = c % 2 ? 9 : 0; for (let x = 0; x < SW; x++) { const xi = (x + off) % SW, joint = j === 8 || xi === 0 || (c % 2 && xi === 10); P(im, x, y, joint ? idx(EA, 0.6) : idx(LS, 2.8 + (j === 0 ? 0.9 : 0) + (x === SW - 1 ? 0.6 : 0) - (j === 7 ? 0.6 : 0) - Math.min(0.8, y / 140) + (hash(c, (x + off) >> 3, 85) < 0.3 ? -0.3 : 0))); } }
    return topArris(settleX(im));
  } },
  // 16. the dye yard: setts only, course on course, each squared stone worn round at its corners, lit on top; the joints between them
  //     packed with grit that every spill has stained: dull madder here, woad there, plain grit between; the stain creeps a pixel into
  //     the setts' edges. The walked joints at the very top stay plain grit.
  { k: 'tn_dye_setts', title: 'Dye-yard setts, their joints stained dull madder and woad', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DT, 1), M = cellMap(S);
    const rows = []; for (let r = 0; r < 13; r++) rows.push(course(M, S, r * 10 - (r === 12 ? 0 : 0), r === 12 ? 8 : 10, (n, q) => 10 + Math.floor(q * 5), 90 + r, { round: 1, gap: 1, x0: -((r * 7) % 13) }, r * 40));
    paintCells(im, M, (k) => ({ R: hash(k, 1, 91) < 0.3 ? LS : ST, t: (hash(k, 1, 91) < 0.3 ? 2.6 : 2.8) + [0, 0.3, -0.3][k % 3] - Math.floor(k / 40) * 0.04 }), { J: [DT, 1], hi: 1.2, hi2: 0.3, lo: 0.9, e: 0.6 });
    const MAD = [CPP[1], CPP[2], CPP[2], CPP[3]], WO = [GL[0], PO[1], PO[1], GL[1]];
    for (let y = 2; y < S - 1; y++) for (let x = 0; x < S; x++) { if (cid(M, x, y) >= 0) continue; const seg = hash(Math.floor(x / 11), Math.floor(y / 10), 92), D = seg < 0.2 ? MAD : seg < 0.34 ? WO : null; if (!D) continue;
      P(im, x, y, D[hash(x >> 1, y >> 1, 94) < 0.5 ? 0 : 1]);
      for (const [dx, dy] of [[0, 1]]) if (cid(M, x + dx, y + dy) >= 0 && hash(x >> 1, y, 93) < 0.4) soak(im, x + dx, y + dy, D, -1); }
    return topArris(settleX(im));
  } },
  // 17. the hide-floor: broad cold flags (no rubble) on a salt-grey bed over an older thin course, then earth soaked dark with brine;
  //     a skin of wet salt on the walked top in lumps of 2..4 px, a wet sheen between them, salt in the top joints, brine patches
  { k: 'tn_salt_flags', title: 'Hide-floor flags under lumps of wet salt and a wet sheen', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 0.6), M = cellMap(S);
    const top = course(M, S, 0, 13, (n, q) => 24 + Math.floor(q * 9), 101, { round: 1, gap: 1 });
    course(M, S, 17, 9, (n, q) => 18 + Math.floor(q * 12), 109, { round: 1, gap: 1 }, 50);
    paintCells(im, M, (k) => ({ R: ST, t: (k < 50 ? 3.2 : 2.3) + [0, 0.25, -0.25][k % 3] }), { J: [EA, 0.6], hi: 1.1, hi2: 0.3, lo: 1, e: 0.6 });
    // the bed under the flags (sand gone grey with salt), then packed earth soaked dark with brine, salt grown in it in clusters
    for (let x = 0; x < S; x++) { for (let y = 13; y < 17; y++) P(im, x, y, idx(LM, y === 13 ? 0.4 : 0.6 + (hash(x >> 1, y, 107) < 0.3 ? -0.4 : 0))); for (let y = 26; y < S; y++) { const q = hash(x >> 2, y >> 2, 108); P(im, x, y, idx(DT, 1.4 - Math.min(0.6, (y - 26) / 160) + (q < 0.25 ? -0.4 : q > 0.85 ? 0.3 : 0))); } }
    for (let n = 0; n < 40; n++) { const x = Math.floor(hash(n, 1, 109) * S), y = 28 + Math.floor(hash(n, 2, 109) * (S - 30)), w = 2 + Math.floor(hash(n, 3, 109) * 3); for (let i = 0; i < w; i++) { P(im, x + i, y, idx(BN, i === w - 1 ? 1.2 : 0.8)); P(im, x + i, y + 1, idx(DT, 0.6)); } }
    // brine: ragged dark patches in the top flags' faces, one step down
    for (const s of top) { const x0 = s.x + 3 + Math.floor(hash(s.k, 1, 102) * Math.max(1, s.w - 14)), w = 7 + Math.floor(hash(s.k, 2, 102) * 6);
      for (let j = 4; j < 11; j++) { const a = Math.floor(hash(j >> 1, s.k, 103) * 2), b = w - Math.floor(hash(j >> 1, s.k, 104) * 3) - (j > 8 ? 2 : 0); for (let i = a; i < b; i++) if (cid(M, x0 + i, j) === s.k) lift(im, x0 + i, j, -1); } }
    // the wet sheen: short cool runs on the flags' tops, between the salt
    for (let x = 0; x < S; x++) if (hash(x >> 2, 4, 105) < 0.45) { P(im, x, 2, idx(ST, 5)); if (hash(x >> 1, 5, 105) < 0.5) P(im, x, 3, idx(ST, 4.2)); }
    // the salt: lumps 2..4 wide on rows 0..2, each lit on its top, a shade under it; gaps between them
    let x = 0; while (x < S) { const w = 2 + Math.floor(hash(x, 1, 106) * 3), gap = 1 + Math.floor(hash(x, 2, 106) * 3), h = hash(x, 3, 106) < 0.5 ? 2 : 3;
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) P(im, x + i, j, idx(BN, j === 0 ? 2 : j === h - 1 ? 0.6 : 1.4) ); x += w + gap; }
    for (const s of top) { const jx = s.x + s.w; for (let j = 2; j < 9; j++) P(im, jx, j, idx(BN, j < 5 ? 1.4 : 0.8)); }
    return topArris(settleX(im));
  } },
];
