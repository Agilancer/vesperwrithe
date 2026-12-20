// Mages' Rise surfaces, part D: floors 16..19 (quarried bedrock, loggia pavement, ward culvert, crystal-and-slate gravel)
// and ceiling 20 (coffers). Roster: _surfaces_a.mjs. Floors: the top 32 rows are what the game shows; ceilings: the bottom 32 rows.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, stud,
  prism, cluster, chip, settle, PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, E } from './_surfaces_kit.mjs';

// 16. quarried bedrock (128): the floor hewn out of the Rise's own dark rock in lifts, each lift a little set back from the one above
// (a dark shadow line, then its lit top), its face left as the wedges broke it: clusters of short fractures, two to four running
// off one point where a wedge bit, a few to each lift and none alike; thin veins of dull violet crystal, beaded in clusters of 2 to
// 4 px along the cracks they grew in
function crystalBedrock() {
  const S = 128, im = mkI(S, DP, 2), LIFTS = [0, 14, 27, 41, 55, 66, 80, 93, 105, 117, 128];
  const lineY = (k, x) => { if (k === 0 || k === LIFTS.length - 1) return LIFTS[k]; const v = h3(Math.floor((x + k * 13) / 9), k, 160); return LIFTS[k] + (v < 0.25 ? -1 : v > 0.7 ? 1 : 0) + (v > 0.93 ? 1 : 0); };
  const B = [2.4, 2.1, 2.6, 2.2, 2.5, 2, 2.3, 2.6, 2.1, 2.4];
  for (let k = 0; k < LIFTS.length - 1; k++) { const b = B[k];
    for (let x = 0; x < S; x++) { const y0 = lineY(k, x), y1 = lineY(k + 1, x); for (let y = y0; y < y1; y++) T(im, x, y, DP, y === y0 ? b + 1.2 : y === y0 + 1 ? b + 0.5 : y === y1 - 1 ? b - 0.6 : b); if (k > 0) T(im, x, y0 - 1, DP, 0.6); } }
  for (let x = 0; x < S; x++) { T(im, x, 0, DP, 5); T(im, x, 1, DP, 4); T(im, x, 2, DP, 3.2); T(im, x, S - 2, DP, 3.6); T(im, x, S - 1, DP, 5); }
  // the breaks the wedges left: a crack wandering along the lift at a shallow slant, one or two short branches forking off it; dark,
  // with a lit lip on its upper side
  const CR = idx(DP, 0.4), crack = (x, y, a, len, sd, top, bot, depth) => {
    for (let j = 0; j < len; j++) { a += (h3(j, sd, 174) - 0.5) * 0.35; x += Math.cos(a); y += Math.sin(a) * 0.6; const X = Math.round(x), Y = Math.round(y); if (Y <= top + 1 || Y >= bot - 1) return;
      T(im, X, Y, DP, 0.4); if (G(im, X, Y - 1) !== CR) lift(im, X, Y - 1, 1);
      if (depth === 0 && j > 3 && h3(j, sd, 175) < 0.12) crack(x, y, a + (h3(j, sd, 176) < 0.5 ? 0.7 : -0.7), 3 + Math.floor(h3(j, sd, 177) * 4), sd * 3 + j, top, bot, 1); } };
  for (let k = 0; k < LIFTS.length - 1; k++) { const top = LIFTS[k], bot = LIFTS[k + 1], n = 1 + Math.floor(h3(k, 2, 170) * 3); let x = Math.floor(h3(k, 3, 170) * S);
    for (let m = 0; m < n; m++) { x += 24 + Math.floor(h3(m, k, 175) * 40); const y = top + 3 + Math.floor(h3(m, k, 176) * Math.max(1, bot - top - 6)), a = (h3(m, k, 177) < 0.5 ? 1 : -1) * (0.25 + h3(m, k, 178) * 0.4) + (h3(m, k, 179) < 0.5 ? 0 : Math.PI);
      crack(wrap(x, S), y, a, 10 + Math.floor(h3(m, k, 180) * 13), k * 11 + m, top, bot, 0); } }
  // the veins: a crack the crystal grew into, crossing the lifts on a slant, the crystal beaded along it in clusters of 2 to 4 px
  const vein = (x0, y0, y1, drift, sd) => { let x = x0, run = 0, on = false, k = 0;
    for (let y = y0; y < y1; y++) { x += h3(y >> 2, sd, 166) < drift ? 1 : 0; T(im, x, y, DP, 0.6);
      if (run <= 0) { on = !on; k++; run = on ? 2 + Math.floor(h3(k, sd, 168) * 3) : 3 + Math.floor(h3(k, sd, 169) * 5); }
      if (on) { T(im, x + 1, y, GV, run === 1 ? 1 : 2); if (run > 1 && h3(k, sd, 167) < 0.5) T(im, x + 2, y, GV, 1); }
      run--; } };
  vein(64, 40, 96, 0.5, 5); vein(18, 70, 112, 0.35, 6);
  return im;
}

// 17. loggia pavement (64): polished slabs of banded onyx in section (wavy laminae, each slab cut from its own block so its bands
// run their own way), a pale lime bed joint, a course of dark stone under it, and the mortared rubble fill of the floor below that
function loggiaPaving() {
  const S = 64, im = mkI(S, DP, 1), TONES = [[MB, 4], [MB, 3], [PL, 3], [MB, 3.6], [MB, 2.4], [PL, 2.4]];
  for (let y = 0; y < 10; y++) for (let x = 0; x < S; x++) { const k = Math.floor(wrap(x - 7, S) / 32), kx = wrap(x - 7, S) % 32, ph = h3(k, 1, 161) * 6.28, amp = 1.2 + h3(k, 2, 161) * 1.5, fr = 1 + Math.floor(h3(k, 3, 161) * 2);
    const lam = Math.floor((y + amp * Math.sin((6.2832 * fr * kx) / 32 + ph) + 8) / 1.6), [R, t] = TONES[lam % TONES.length]; let c = idx(R, t);
    if (y === 0) c = idx(MB, 5.4); else if (y === 9) c = idx(DP, 0.6); if (kx === 0 && y > 0) c = idx(DP, 0.6); else if (kx === 31 && y > 0 && y < 9) c = idx(MB, 4.6);
    P(im, x, y, c); }
  for (let x = 0; x < S; x++) { T(im, x, 10, MB, 2.4); T(im, x, 11, DP, 0.6); }
  for (let y = 12; y < 24; y++) for (let x = 0; x < S; x++) { const kx = wrap(x + 3, S) % 16; let t = 1.4 + (h3(Math.floor(wrap(x + 3, S) / 16), 4, 161) < 0.4 ? -0.4 : 0); if (y === 12) t = 2.6; else if (y === 23) t = 0.4; if (kx === 0) t = 0.4; else if (kx === 15) t += 0.8; T(im, x, y, PL, t); }
  // the fill: rubble in lime mortar, stones of every size, lit on their tops
  for (let y = 24; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, MB, 1.4);
  for (let k = 0; k < 26; k++) { const cx = Math.floor(h3(k, 1, 162) * S), cy = 26 + Math.floor(h3(k, 2, 162) * 36), rx = 3 + Math.floor(h3(k, 3, 162) * 5), ry = 2 + Math.floor(h3(k, 4, 162) * 3), b = h3(k, 5, 162) < 0.5 ? 1.4 : 2.2;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const u = (x + 0.5) / rx, v = (y + 0.5) / ry; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.8; P(im, cx + x, cy + y, idx(PL, b + (l > 0.5 ? 1 : l < -0.5 ? -1 : 0))); } }
  for (let x = 0; x < S; x++) { T(im, x, S - 2, MB, 3.4); T(im, x, S - 1, MB, 5); }
  return im;
}

// 18. iron-grated ward channel (128): once a bay a channel is cut down into the walking surface, carrying the ward water across
// the floor; seen side-on it is a notch in the kerb, its iron grate lying flush in the crust (rows 0 to 3): bar ends in a frame,
// a dim violet glow showing between and under the bars; in the dark of the channel the water lies level, one cool sheen row,
// the glow fading down from it. Kerb, dark walling and a darker footing under it all.
function wardChannel() {
  const S = 128, im = mkI(S, DP, 1), CX = 64, HW = 11, CB = 18, WL = 14, KB = 9;
  const open = (x, y) => y < CB && Math.abs(x + 0.5 - CX) < HW;
  // the kerb course: long kerbs, a lit crust, joints well clear of the channel
  for (let y = 0; y < KB; y++) for (let x = 0; x < S; x++) { const kx = wrap(x - 18, S) % 64; let t = 2.6 + (wrap(x - 18, S) >= 64 ? -0.2 : 0);
    if (y === 0) t = 5; else if (y === 1) t = 4; else if (y === 2) t = 3.2; else if (y === KB - 1) t = 1.6; if (kx === 0 && y > 1) t = 0.6; else if (kx === 63 && y > 1) t += 0.6; T(im, x, y, PL, t); }
  for (let x = 0; x < S; x++) T(im, x, KB, DP, 0.3);
  // the walling: three courses of dark ward-stone, blocks of every length
  for (const [y0, h, sd] of [[KB + 1, 12, 1], [KB + 13, 13, 2], [KB + 26, 11, 3]]) for (let x = Math.floor(h3(sd, 1, 175) * S), n = 0, done = 0; done < S; n++) { let w = 18 + Math.floor(h3(n, sd, 176) * 22); if (done + w > S - 10) w = S - done;
    const b = 1.5 + h3(n, sd, 177) * 0.6; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const xx = wrap(x + i, S), yy = y0 + j; T(im, xx, yy, DP, i === 0 || j === 0 ? 0.4 : j === 1 ? b + 0.9 : i === w - 1 ? b + 0.5 : j === h - 1 ? b - 0.4 : b); }
    x += w; done += w; }
  // the channel: its dark, the glow under the grate, the water level and the glow fading down from it; the cut's lips
  for (let y = 0; y <= CB; y++) for (let x = CX - HW - 1; x <= CX + HW; x++) { const inside = open(x, y);
    if (!inside) { if (y <= CB && (Math.abs(x + 0.5 - CX) < HW + 1)) T(im, x, y, DP, x < CX ? 3 : 0.6); continue; }              // the cut's west lip lit, its east lip dark
    const d = y - WL; let c = idx(DP, 0);
    if (y >= 4 && y < 6) c = idx(GV, y === 4 ? 1 : 0.6);                                              // the glow caught under the bars
    if (d === 0) c = (x - CX + 40) % 9 < 6 ? idx(IC, 2.6) : idx(IC, 2); else if (d === 1) c = idx(GV, 1.4); else if (d > 1) c = idx(d < 3 ? GV : DP, d < 3 ? 1 : 0.6);
    P(im, x, y, c); }
  for (let x = CX - HW; x < CX + HW; x++) T(im, x, CB, DP, 0.3);
  // the grate, flush in the crust: its near cross-bar in rows 0 and 1, the bearing bars' ends under it every 4 px, the glow between
  for (let y = 0; y < 4; y++) for (let x = CX - HW; x < CX + HW; x++) { const i = x - (CX - HW), fr = i < 2 || i >= 2 * HW - 2, bar = fr || (i - 2) % 4 >= 2;
    if (y < 2) T(im, x, y, IR, y === 0 ? 4 : 2.4);                                                    // the near cross-bar, its top in the crust
    else if (bar) T(im, x, y, IR, i % 2 ? 2.6 : 1.6); else T(im, x, y, GV, 1); }                       // the bearing bars' ends, the glow between
  // the footing
  for (let y = KB + 37, j = 0; y < S - 1; j++) { const h = 12 + Math.floor(h3(j, 1, 172) * 8), hh = Math.min(h, S - 1 - y);
    for (let x = Math.floor(h3(j, 2, 172) * S), n = 0, done = 0; done < S; n++) { let w = 20 + Math.floor(h3(n, j, 173) * 24); if (done + w > S - 10) w = S - done;
      const b = 0.9 + h3(n, j, 174) * 0.6; for (let jj = 0; jj < hh; jj++) for (let i = 0; i < w; i++) T(im, x + i, y + jj, DP, i === 0 || jj === 0 ? 0.2 : jj === 1 ? b + 0.7 : i === w - 1 ? b + 0.4 : b);
      x += w; done += w; }
    y += hh; }
  for (let x = 0; x < S; x++) { T(im, x, S - 2, PL, 3); T(im, x, S - 1, PL, 5); }
  return im;
}

// 19. crystal-and-slate gravel (64): a bed of flat slate flakes lapping each other the way water left them (all dipping the same
// way), lit on their upper edges and east ends, with a few crushed crystal shards half sunk among them, in a dark grit
function crystalGravel() {
  const S = 64, im = mkI(S, DP, 1.1), F = field(57, S, 3, 3), taken = new Uint8Array(S * S);
  const WEDGE = ['.a|ba|cc', 'a.|ab|cc', '.a.|bba|ccc', '..a|bba|cc.'];                                  // grit: small wedges, lit up and east, shadowed under
  for (let k = 0; k < 110; k++) { const x = Math.floor(h3(k, 1, 180) * S), y = Math.floor(h3(k, 2, 180) * S), f = F(x, y); if (f < -0.15) continue;
    glyph(im, x, y, WEDGE[Math.floor(h3(k, 3, 180) * 4)], { a: idx(IR, 2 + f * 0.8), b: idx(IR, 1.2 + f * 0.6), c: idx(DP, 0.5) }); }
  let placed = 0;
  for (let k = 0; k < 900 && placed < 46; k++) { const w = 5 + Math.floor(h3(k, 3, 181) * 9), h = 3 + Math.floor(h3(k, 4, 181) * 1.6), x0 = Math.floor(h3(k, 1, 181) * S), y0 = 3 + Math.floor(h3(k, 2, 181) * (S - 6)), dip = w > 8 && h3(k, 5, 181) < 0.75 ? 1 : 0;
    let ok = true; for (let j = 0; j <= h + dip; j++) for (let i = -1; i <= w; i++) if (taken[wrap(y0 + j, S) * S + wrap(x0 + i, S)]) ok = false; if (!ok) continue;
    placed++; const b = 1.7 + h3(k, 6, 181) * 1.3;
    for (let i = 0; i < w; i++) { const sh = dip ? -Math.round(i / (w - 1)) : 0, end = i === 0 || i === w - 1;
      for (let j = end ? 1 : 0; j < h; j++) { let t = b; if (j === 0) t += 1.3; else if (j === h - 1 && h > 2) t -= 0.7; if (i >= w - 2) t += 0.6; T(im, x0 + i, y0 + j + sh + dip, IR, t); taken[wrap(y0 + j + sh + dip, S) * S + wrap(x0 + i, S)] = 1; }
      T(im, x0 + i, y0 + h + sh + dip, DP, 0); taken[wrap(y0 + h + sh + dip, S) * S + wrap(x0 + i, S)] = 1; } }
  // crushed crystal: four shards half sunk among the flakes, canted up out of the grit (a dark west facet, the face, a lit east facet and ridge: a shard,
  // never a flat dash), the grit's shadow at each root; one in each quarter, the violet one the dimmest
  for (const [x, y, ang, R, b] of [[12, 11, 0.95, IC, 2.2], [44, 24, -0.9, GV, 1.3], [30, 42, 1.0, GB, 1.8], [54, 54, -0.95, IC, 2.4]]) {
    prism(im, x, y, 5, 4, ang, R, b, { tip: 0.7 }); for (let i = -2; i <= 2; i++) T(im, x + i, y + 1, DP, 0); }
  for (let x = 0; x < S; x++) { T(im, x, 0, IR, 4.2); T(im, x, 1, IR, (x >> 2) % 3 === 1 ? 2.2 : 3); T(im, x, S - 1, IR, 4); }
  return im;
}

// 20. coffered ceiling (64): dim stone beams in a square grid, each with a rounded bead down its middle catching the light; each coffer
// sunk in two stepped frames (lit on the faces turned up and east, in shade on those turned down and west), its back panel a dark
// royal blue with a ward ring carved in it, and in the ring a rune, each coffer its own, glowing faintly. Beams fall on the tile's
// edges, so the soffit's bead runs along its last rows.
function ceilCoffers() {
  const S = 64, im = mkI(S, PL, 3), BW = 6, PROF = [1.6, 2.6, 3.6, 3.6, 2.6, 2];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const cy = wrap(y + 3, 32), cx = wrap(x + 3, 32);
    if (cx < BW || cy < BW) { const t = cy < BW && cx < BW ? Math.max(PROF[cy], PROF[cx]) : cy < BW ? PROF[cy] : PROF[cx] - 0.2; T(im, x, y, PL, t); continue; }
    const i = cx - BW, j = cy - BW, n = 32 - BW, d = Math.min(i, j, n - 1 - i, n - 1 - j), side = d === j ? 'T' : d === n - 1 - j ? 'B' : d === i ? 'L' : 'R';
    if (d < 4) { let t = side === 'T' ? 0.8 : side === 'B' ? 3 : side === 'L' ? 2.6 : 1.4; if (d >= 2) t -= 0.6; if (d === 1 || d === 3) t -= 0.3; T(im, x, y, PL, t); }
    else T(im, x, y, GB, 1 + (j < 7 ? -0.6 : 0)); }
  for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) { const cx = gx * 32 + 16, cy = gy * 32 + 16;
    for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const dx = x + 0.5, dy = y + 0.5, r = Math.hypot(dx, dy); if (r < 5.4 || r > 6.9) continue;   // the ward ring, carved proud
      const l = (dx - dy) / r; T(im, cx - 1 + x, cy - 1 + y, MB, r > 6.2 ? (l > 0.4 ? 3 : 1.4) : (l > 0.3 ? 2.6 : l < -0.5 ? 1.2 : 2)); }
    const rows = RUNES[[0, 6, 8, 3][gy * 2 + gx]].split('|');                               // its rune, the glow low in the cut
    for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (rows[j][i] === '#') T(im, cx - 3 + i, cy - 4 + j, GV, j === 0 || j === 6 ? 1 : 1.6); }
  return im;
}

export const ITEMS = [
  { k: 'mr_crystal_bedrock', title: 'Quarried bedrock in lifts, wedge-cracked, crystal veins', kind: 'floor', paint: crystalBedrock },
  { k: 'mr_loggia_paving', title: 'Loggia pavement of banded onyx slabs', kind: 'floor', paint: loggiaPaving },
  { k: 'mr_ward_channel', title: 'Iron-grated ward channel cut into the floor, its grate flush', kind: 'floor', paint: wardChannel },
  { k: 'mr_crystal_gravel', title: 'Gravel of crushed crystal and slate flakes', kind: 'floor', paint: crystalGravel },
  { k: 'mr_ceil_coffers', title: 'Coffered ceiling, a carved ward ring and rune in each coffer', kind: 'ceiling', paint: ceilCoffers },
];
