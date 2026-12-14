// The Laboratory's surfaces, part A: eight walls.
//  soot_brick_chalk (128) | copper_plate_patina (128) | lead_wiped_seams (128) | obsidian_fissures (128) | splash_tile_white (128) | reagent_plaster_drips (128) | oak_wainscot_straps (128) | bottle_end_glass (128)
import { mkI, P, G, rect, box, line, disc, ring, blot, lift, field, idx, drip, sootDown, bricks, hash, rng, wrap, E, BZ, VG, IR, HL, DP, EA, ST, WD, WX, CU, SL, GN, IC, GV, GB, GRD, MB, BN, RG, GM } from './_surfaces_kit.mjs';

const chalkSeg = (im, x0, y0, x1, y1, seed, c1, c2) => { // a chalk stroke: 1 px, a run or two missing, a brighter run now and then
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) + 1;
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n, k = (i / 6) | 0; if (hash(k, seed, 3) < 0.16) continue; P(im, x, y, hash(k, seed, 9) < 0.35 ? c2 : c1); }
};

export const PART_A = [
  // 1. sooted Flemish brick (256 tile so it does not stamp); two chalk summoning circles of different design, a tally of days, soot from the flue mouths
  { k: 'soot_brick_chalk', title: 'Soot-black brick, chalked circles', kind: 'wall', paint() {
    const S = 256, im = mkI(S, EA, 1), F = field(5, S, 6, 4), c1 = WX[0], c2 = WX[1];
    bricks(im, { bh: 8, bw: 16, bond: 'flem', seed: 4, joint: [DP, 1], pick: (n, j, h) => (h < 0.12 ? [HL, 2] : h < 0.4 ? [EA, 3] : h < 0.75 ? [EA, 2] : [DP, 3]) });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); if (f > 0.4) lift(im, x, y, 1); else if (f < -0.45) lift(im, x, y, -1); }
    for (const [x, y, l, w] of [[40, 0, 120, 10], [188, 20, 150, 12], [120, 130, 100, 8]]) { sootDown(im, x, y, l, w, -1); sootDown(im, x, y, Math.floor(l * 0.5), Math.floor(w * 0.5), -1, 1); }
    const seg = (x0, y0, x1, y1, s) => chalkSeg(im, x0, y0, x1, y1, s, c1, c2), pol = (cx, cy, r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    const arcs = (cx, cy, r, sd) => ring(im, cx, cy, r, (a) => (hash((a * 7) | 0, sd, 2) < 0.15 ? G(im, cx, cy + r) : hash((a * 5) | 0, sd, 4) < 0.3 ? c2 : c1));
    // circle one (a triangle in two rings, a small ring at each point)
    { const cx = 74, cy = 80; arcs(cx, cy, 52, 1); arcs(cx, cy, 48, 2);
      for (let k = 0; k < 26; k++) { const a = (k / 26) * 6.2832, A = pol(cx, cy, 49.5, a), B = pol(cx, cy, 51, a); seg(A[0], A[1], B[0], B[1], k); }
      const tri = [0, 1, 2].map((i) => pol(cx, cy, 48, -1.5708 + i * 2.0944)); for (let i = 0; i < 3; i++) seg(tri[i][0], tri[i][1], tri[(i + 1) % 3][0], tri[(i + 1) % 3][1], 20 + i);
      arcs(cx, cy, 24, 3); arcs(cx, cy, 8, 4); for (let i = 0; i < 3; i++) { const m = pol(cx, cy, 24, -1.5708 + i * 2.0944); seg(cx, cy, m[0], m[1], 40 + i); }
      for (let i = 0; i < 3; i++) { const q = tri[i]; ring(im, q[0], q[1], 5, c1); rect(im, q[0] - 1, q[1] - 1, 3, 3, c2); } }
    // circle two (a square in a ring, rays outside), smaller and less sure of itself
    { const cx = 188, cy = 186; arcs(cx, cy, 38, 5); arcs(cx, cy, 34, 6);
      const sq = [0, 1, 2, 3].map((i) => pol(cx, cy, 34, 0.7854 + i * 1.5708)); for (let i = 0; i < 4; i++) seg(sq[i][0], sq[i][1], sq[(i + 1) % 4][0], sq[(i + 1) % 4][1], 60 + i);
      arcs(cx, cy, 14, 7); for (let i = 0; i < 8; i++) { const A = pol(cx, cy, 14, i * 0.7854), B = pol(cx, cy, 24, i * 0.7854); seg(A[0], A[1], B[0], B[1], 70 + i); }
      for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.26, A = pol(cx, cy, 40, a), B = pol(cx, cy, 46, a); seg(A[0], A[1], B[0], B[1], 80 + i); } }
    // a tally of days: bundles of four struck through
    for (let b = 0; b < 4; b++) { const x0 = 18 + b * 13, y0 = 176; for (let k = 0; k < 4; k++) seg(x0 + k * 2, y0, x0 + k * 2, y0 + 10, 90 + b * 4 + k); seg(x0 - 2, y0 + 8, x0 + 8, y0 + 1, 99 + b); }
    for (let k = 0; k < 6; k++) { const a = 0.4 + k * 1.1, [px, py] = pol(74, 80, 44 + (k % 3) * 4, a); for (let i = 0; i < 9; i++) lift(im, px + i - 4, py + ((i * 1.2) | 0) - 2, -2); } // boot scuffs smear the chalk
    return im;
  } },
  // 2. copper plate lap-jointed in running bond, rivets round every plate, verdigris blooming along the laps and running from the rivets; two plates gone green
  { k: 'copper_plate_patina', title: 'Riveted copper plate, verdigris at the laps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, CU, 1), PW = 64, PH = 32, F = field(9, S, 4, 3), F2 = field(19, S, 6, 5);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) {
      const x0 = i * PW + (j % 2) * 32, y0 = j * PH, h = hash(i, j, 3), green = (i === 0 && j === 1) || (i === 1 && j === 3), base = 0.4 + (h < 0.3 ? -0.4 : h > 0.7 ? 0.5 : 0);
      for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { let c;
        if (green) { const f = F2(x0 + x, y0 + y); c = idx(VG, 1 + (f > 0.25 ? 1 : f < -0.3 ? -1 : 0) + (y < 4 ? 0.5 : 0)); }
        else { const bulge = Math.round(1.1 * (1 - Math.abs(y - 13) / 18)) + (x > PW * 0.66 ? 1 : 0); c = idx(CU, base + bulge - (y > 25 ? 1 : 0) + (F(x0 + x, y0 + y) > 0.5 ? -0.6 : 0)); }
        P(im, x0 + x, y0 + y, c); }
      for (let x = 0; x < PW; x++) { P(im, x0 + x, y0, idx(CU, 0)); P(im, x0 + x, y0 + 1, idx(green ? VG : CU, green ? 2 : 3)); P(im, x0 + x, y0 + 2, idx(green ? VG : CU, green ? 1 : 2)); } // the lap: a lit raised lip
      for (let y = 0; y < PH; y++) { P(im, x0, y0 + y, idx(CU, 0)); P(im, x0 + PW - 1, y0 + y, idx(CU, 1)); }
      if (!green) for (let x = 1; x < PW - 1; x++) { const dep = 2 + Math.round((F2(x0 + x, y0) + 1) * 2.2); for (let k = 0; k < dep; k++) P(im, x0 + x, y0 + PH - 1 - k, idx(VG, k >= dep - 1 ? 0.5 : k > dep - 3 ? 1 : 2)); } // patina along the foot of the plate (the lap below sheds water onto it)
      for (let rx = 5; rx < PW - 4; rx += 16) for (const ry of [6, PH - 7]) { disc(im, x0 + rx, y0 + ry, 2, (l) => idx(CU, 3 + (l > 0.3 ? 2 : l > -0.3 ? 1 : -1))); }
      if (!green) for (let rx = 5; rx < PW - 4; rx += 16) { const len = 5 + Math.floor(hash(rx + i * 9, j, 7) * 10); drip(im, x0 + rx - 1, y0 + 8, len, 3, VG, 1, { taper: true, bead: false }); drip(im, x0 + rx, y0 + 8, len - 3, 1, VG, 2, { bead: false }); }
    }
    return im;
  } },
  // 3. lead sheets, tall panels, joints wiped in solder (a wavy bead), a row of nails at the head, white lead corrosion crusting the foot, one dished dent
  { k: 'lead_wiped_seams', title: 'Lead sheet, wiped solder seams, corroded foot', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 3), F = field(14, S, 5, 2);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
      const x0 = i * 32, y0 = j * 64 + (i % 2) * 32, tone = 3 + (hash(i, j, 21) < 0.5 ? 0 : 0.8) - (hash(i, j, 22) < 0.25 ? 0.8 : 0);
      for (let y = 0; y < 64; y++) for (let x = 0; x < 32; x++) { let t = tone + (x > 26 ? 0.8 : 0) + F(x0 + x, y0 + y) * 0.9 - (y > 56 ? 0.8 : 0); P(im, x0 + x, y0 + y, idx(ST, t)); }
      for (let y = 0; y < 64; y++) { const w = Math.round(Math.sin(y * 0.5 + i * 2) * 1); P(im, x0 + w, y0 + y, ST[1]); P(im, x0 + w + 1, y0 + y, ST[5]); P(im, x0 + w + 2, y0 + y, ST[4]); P(im, x0 + w + 3, y0 + y, ST[2]); } // a wiped bead running down the seam
      for (let x = 6; x < 30; x += 5) { rect(im, x0 + x, y0 + 4, 2, 2, (a, b) => ST[a === 0 && b === 0 ? 6 : b ? 2 : 4]); }
      for (let x = 0; x < 32; x++) { const dep = 3 + Math.round((F(x0 + x * 3, y0 + 40) + 1) * 2.5); for (let k = 0; k < dep; k++) P(im, x0 + x, y0 + 61 - k, idx(BN, k === dep - 1 ? 1.5 : k === 0 ? 0.7 : 1)); P(im, x0 + x, y0 + 62, ST[1]); P(im, x0 + x, y0 + 63, ST[0]); }
    }
    for (let y = -7; y <= 7; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x / 9, y / 7); if (d < 1) lift(im, 40 + x, 20 + y, d < 0.55 ? (x + y < 0 ? -1 : 1) : (x - y > 0 ? 1 : -1)); }
    return im;
  } },
  // 4. black volcanic glass: broken in curved facets (a Voronoi of conchoidal planes), edges catch the light on the east and top; two thin green fissures run through
  { k: 'obsidian_fissures', title: 'Obsidian facets, thin green fissures', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DP, 0), pts = []; const r = rng(31);
    for (let k = 0; k < 21; k++) pts.push([r() * S, r() * S, k]);
    const near = (x, y) => { let a = 1e9, b = 1e9, ia = 0, ix = 0, iy = 0; for (const [px, py, id] of pts) { let dx = Math.abs(x - px), dy = Math.abs(y - py); if (dx > S / 2) dx = S - dx; if (dy > S / 2) dy = S - dy; const d = Math.hypot(dx, dy * 1.15); if (d < a) { b = a; a = d; ia = id; } else if (d < b) b = d; } return [a, b - a, ia]; };
    const fissure = new Set();
    for (let f = 0; f < 2; f++) { let x = f ? 70 : 14, y = 0, ang = 1.5708 + (f ? 0.25 : -0.3); for (let s = 0; s < 150; s++) { ang += (hash(s, f, 4) - 0.5) * 0.9; x += Math.cos(ang) * 1.0; y += Math.sin(ang) * 1.0; fissure.add(`${wrap(x, S)},${wrap(y, S)}`); if (s > 20 && s % 37 === 0) { let bx = x, by = y, ba = ang + (hash(s, f, 6) - 0.5) * 2.4; for (let k = 0; k < 14; k++) { ba += (hash(k, s, 3) - 0.5) * 0.6; bx += Math.cos(ba); by += Math.sin(ba); fissure.add(`${wrap(bx, S)},${wrap(by, S)}`); } } } }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [d, gap, id] = near(x, y); const t = 1 + (hash(id, 1, 77) < 0.5 ? 0 : 1) + (hash(id, 2, 77) < 0.2 ? 1 : 0); let c = idx(DP, t + (d < 6 ? 0 : 0));
      const [d2] = near(x - 1, y + 1); if (gap < 1.6) c = DP[0]; else if (gap < 3 && hash(id, 3, 5) < 0.6) c = idx(DP, t + 1);
      P(im, x, y, c); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [, g1] = near(x, y), [, g2] = near(x - 1, y), [, g3] = near(x, y + 1); if (g1 > 2.2 && (g2 < 1.6 || g3 < 1.6)) lift(im, x, y, 2); } // lit arris on the east and top faces
    for (const k of fissure) { const [x, y] = k.split(',').map(Number); P(im, x, y, VG[1]); } for (const k of fissure) { const [x, y] = k.split(',').map(Number); if (hash(x >> 2, y >> 2, 8) < 0.3) { P(im, x, y, VG[2]); } }
    for (const k of fissure) { const [x, y] = k.split(',').map(Number); if (hash(x, y, 2) < 0.5 && G(im, x - 1, y) === DP[0]) { /* keep the dark edge */ } }
    return im;
  } },
  // 5. glazed tiles (16 px), off-white under their soot; the splashes cluster where the bench stood (lower middle), big and small, a few strays high up
  { k: 'splash_tile_white', title: 'Glazed white tile, splashed round the bench', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 0);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const h = hash(i, j, 41), b = 1.7 + (h < 0.2 ? -0.5 : h > 0.8 ? 0.5 : 0);
      for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) { let t = b + (y < 1 ? 0.9 : y > 12 ? -0.9 : 0) + (x > 12 ? 0.6 : x < 1 ? -0.6 : 0); P(im, i * 16 + x, j * 16 + y, idx(BN, t)); }
      for (let x = 0; x < 16; x++) P(im, i * 16 + x, j * 16 + 15, EA[1]); for (let y = 0; y < 16; y++) P(im, i * 16 + 15, j * 16 + y, EA[1]);
      if (hash(i, j, 43) < 0.12) { const cx = hash(i, j, 44) < 0.5 ? 1 : 12; rect(im, i * 16 + cx, j * 16 + 11, 3, 3, EA[1]); }
      if (hash(i, j, 46) < 0.1) { const a = i * 16 + 3 + Math.floor(hash(i, j, 47) * 8); for (let k = 0; k < 9; k++) P(im, a + Math.round(Math.sin(k)), j * 16 + 3 + k, BN[0]); } }
    const col = [[SL, 2], [GN, 3], [GV, 3], [GRD, 2], [SL, 1.5], [IC, 3]];
    // [x, y, colour, size(1 small .. 3 big), runLen]
    const sp = [[40, 62, 0, 3, 30], [58, 70, 1, 2, 18], [76, 58, 2, 3, 34], [30, 84, 3, 2, 12], [64, 88, 0, 2, 10], [90, 80, 1, 3, 20], [48, 100, 2, 1, 0], [100, 96, 0, 1, 0], [20, 6, 1, 1, 8], [112, 14, 3, 2, 14], [70, 20, 0, 1, 0], [12, 50, 2, 1, 0]];
    sp.forEach(([x, y0, k, sz, len], n) => { const [R, t] = col[k]; const rr = 2 + sz * 1.6;
      if (len) { drip(im, x + 1, y0, len, sz > 2 ? 4 : 3, R, t, { taper: true }); if (sz > 1) drip(im, x + 7, y0 + 2, Math.floor(len * 0.4), 2, R, t - 0.5, {}); }
      blot(im, x + 3, y0, Math.round(rr * 1.4), Math.round(rr), n, (a, b, e, dx) => P(im, a, b, idx(R, t + (dx > 1 ? 1 : dx < -2 ? -1 : 0))), 0.2);
      for (let q = 0; q < sz + 1; q++) { const a = x + 3 + Math.round(Math.cos(q * 2.4 + n) * (rr * 2.2)), b = y0 + Math.round(Math.sin(q * 2.4 + n) * (rr * 1.6)); rect(im, a, b, 2, 2, idx(R, t - 0.5)); } });
    return im;
  } },
  // 6. lime plaster over brick, trowelled in soft planes, with five great runs of reagent, runny and wide, in amber, green and violet, each with a lit east edge and a pooled head
  { k: 'reagent_plaster_drips', title: 'Plaster with great runs of three reagents', kind: 'wall', paint() {
    const S = 128, im = mkI(S, RG, 2), F = field(23, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(RG, 2 + (f > 0.3 ? 0.6 : f < -0.4 ? -0.6 : 0))); }
    for (let k = 0; k < 6; k++) { const y = 12 + k * 21 + Math.floor(hash(k, 1, 2) * 6); for (let x = 0; x < S; x++) if (hash((x >> 4) + k * 9, k, 3) < 0.7) { P(im, x, y, idx(RG, 3)); P(im, x, y + 1, idx(RG, 1)); } }
    [[16, 4, SL, 2, 8, 70], [50, 0, GN, 3, 6, 96], [84, 12, GV, 3.2, 7, 60], [112, 2, SL, 2, 5, 40], [34, 70, GN, 3, 5, 44]].forEach(([x, y0, R, t, w, len], n) => {
      for (let j = 0; j < len; j++) { const sw = Math.round(Math.sin(j * 0.09 + n * 2) * 3); for (let i = -2; i < w + 3; i++) lift(im, x + i + sw, y0 + j, -1); }
      for (let j = 0; j < len; j++) { const sw = Math.round(Math.sin(j * 0.09 + n * 2) * 3), ww = Math.round(w * (0.7 + 0.5 * Math.sin(j * 0.13 + n) * 0.5 + 0.3)); for (let i = 0; i < ww; i++) P(im, x + i + sw, y0 + j, idx(R, t + (i >= ww - 2 ? 1 : i === 0 ? -1 : 0) - (j > len - 6 ? 0.6 : 0))); }
      const sw = Math.round(Math.sin(len * 0.09 + n * 2) * 3); blot(im, x + sw + (w >> 1), y0 + len, (w >> 1) + 3, 4, n, (a, b, e, dx) => P(im, a, b, idx(R, t - 0.3 + (dx > 1 ? 1 : 0))), 0.2);
      blot(im, x + (w >> 1), y0 + 2, (w >> 1) + 5, 4, n + 3, (a, b, e, dx) => P(im, a, b, idx(R, t + (dx > 1 ? 1 : -0.3))), 0.2); });
    return im;
  } },
  // 7. oak wainscot of broad vertical boards, iron straps nailed across, a plank burnt dark by an acid spill
  { k: 'oak_wainscot_straps', title: 'Oak boarding, iron straps and acid burns', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WD, 2);
    for (let b = 0; b < 8; b++) { const x0 = b * 16, h = hash(b, 1, 55), base = 2 + (h < 0.3 ? -0.6 : h > 0.7 ? 0.8 : 0), cut = 20 + Math.floor(hash(b, 2, 55) * 88);
      for (let y = 0; y < S; y++) for (let x = 0; x < 15; x++) { let t = base + (x > 11 ? 1 : x < 2 ? -0.8 : 0); const gr = hash(x + b * 7, (y + b * 13) >> 4, 5); if ((x === 4 + Math.floor(h * 3) || x === 8 + Math.floor(h * 4)) && gr < 0.8) t -= 0.8; if (Math.abs(y - cut) < 1) t = 0; P(im, x0 + x, y, idx(WD, t)); }
      for (let y = 0; y < S; y++) P(im, x0 + 15, y, WD[0]); for (let k = 0; k < 2; k++) { const kx = x0 + 3 + Math.floor(hash(b, 3 + k, 55) * 8), ky = (hash(b, 5 + k, 55) * 120) | 0; disc(im, kx, ky, 2, (l) => idx(WD, 1 + (l > 0.2 ? 0 : -1))); P(im, kx, ky, WD[0]); } }
    for (const y0 of [18, 90]) { rect(im, 0, y0, S, 9, (i, j) => idx(IR, j === 0 ? 4 : j === 8 ? 0 : j < 3 ? 3 : 2)); rect(im, 0, y0 + 9, S, 2, (i, j) => idx(WD, 0)); // the strap, and the shade under it
      for (let x = 7; x < S; x += 16) { disc(im, x, y0 + 4, 2, (l) => idx(IR, 3 + (l > 0.2 ? 1 : l < -0.3 ? -2 : 0))); } for (let x = 2; x < S; x += 16) rect(im, x + 8, y0 + 1, 1, 7, IR[1]); }
    for (const [sx, sy, w, h] of [[34, 40, 14, 40], [98, 52, 12, 34]]) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const wob = Math.round(Math.sin(y * 0.4) * 2), e = Math.hypot((x - w / 2 + wob) / (w / 2), (y - h / 2) / (h / 2)); if (e < 1) lift(im, sx + x, sy + y, e < 0.6 ? -2 : -1); }
    return im;
  } },
  // 8. glass bricks: square blocks of bottle glass set in a lead came grid, bubbles and seed in the glass, a few amber and clouded ones, a cracked one
  { k: 'glass_brick_came', title: 'Square glass bricks in lead came', kind: 'wall', paint() {
    const S = 128, im = mkI(S, ST, 1), T = 16;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const x0 = i * T + (j % 2) * 0, y0 = j * T, h = hash(i, j, 61), pal = h < 0.62 ? [GN, 2.2] : h < 0.84 ? [SL, 1.3] : h < 0.94 ? [VG, 1.6] : [DP, 3];
      for (let y = 2; y < T; y++) for (let x = 2; x < T; x++) { const l = ((x - 8) - (y - 8)) / 14; let t = pal[1] + (y === 2 ? 0.8 : 0) + (x === T - 1 ? 0.8 : 0) + (x === 2 || y === T - 1 ? -0.8 : 0) + (l > 0.2 ? 0.5 : -0.2) * (Math.abs(x - 8) < 5 && Math.abs(y - 8) < 5 ? 0.5 : 0.1) + (Math.floor((x + y) / 7) % 2 ? 0.3 : 0); P(im, x0 + x, y0 + y, idx(pal[0], t)); }
      for (let x = 0; x < T; x++) { P(im, x0 + x, y0, ST[4]); P(im, x0 + x, y0 + 1, ST[2]); } for (let y = 0; y < T; y++) { P(im, x0, y0 + y, ST[1]); P(im, x0 + 1, y0 + y, ST[3]); }
      const r = hash(i, j, 62); for (let b = 0; b < 3; b++) { const bx = x0 + 4 + Math.floor(hash(i, j, 70 + b) * 9), by = y0 + 4 + Math.floor(hash(i, j, 80 + b) * 9); P(im, bx, by, idx(pal[0], pal[1] + 1.8)); P(im, bx + 1, by, idx(pal[0], pal[1] + 0.8)); P(im, bx, by + 1, idx(pal[0], pal[1] - 0.8)); }
      if (r < 0.1) { let cx = x0 + 3, cy = y0 + 2; for (let k = 0; k < 14; k++) { cx += hash(k, i, 3) < 0.6 ? 1 : 0; cy += 1; P(im, cx, cy, DP[0]); P(im, cx + 1, cy, idx(pal[0], pal[1] + 1.6)); } }
      if (hash(i, j, 66) < 0.16) rect(im, x0 + 2, y0 + 14 - 0, 2, 2, DP[0]); }
    for (let k = 0; k < 8; k++) for (let j = 0; j < 8; j++) { P(im, k * T + 7 + (j % 3), j * T, ST[5]); }
    return im;
  } },
];
