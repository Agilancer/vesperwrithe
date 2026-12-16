// Mages' Rise surfaces, part D: floors 16..19 (quarried bedrock, loggia pavement, grated ward channel, crystal-and-slate gravel)
// and ceiling 20 (coffers). Roster: _surfaces_a.mjs. Floors: the top 32 rows are what the game shows; ceilings: the bottom 32 rows.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, stud,
  prism, cluster, chip, settle, PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, E } from './_surfaces_kit.mjs';

// 16. quarried bedrock (128): the floor hewn out of the Rise's own dark rock in lifts, each lift a little set back from the one above
// (a dark shadow line, then its lit top), its face dressed with pick strokes that curve the way the pick swung (one lift smooth,
// one heavily tooled, each its own spacing); three geodes the quarrymen cut through, each a rind in bands (dark skin, pale
// chalcedony, violet, blue) round a hollow lined with crystal teeth, the hollow in shade upper-east and taking light lower-west;
// a crystal vein along one lift line in short lit runs
function crystalBedrock() {
  const S = 128, im = mkI(S, DP, 2), LIFTS = [0, 14, 27, 41, 55, 66, 80, 93, 105, 117, 128];
  const lineY = (k, x) => LIFTS[k] + (k > 0 && k < LIFTS.length - 1 && h3(x >> 4, k, 160) < 0.35 ? 1 : 0);
  for (let k = 0; k < LIFTS.length - 1; k++) { const b = [2.1, 1.8, 2.3, 1.9, 2.2, 1.7, 2.0, 2.3, 1.8, 2.1][k], tooled = [0.5, 1, 0, 1, 0.4, 1, 0, 0.7, 1, 0.3][k];
    for (let x = 0; x < S; x++) { const y0 = lineY(k, x), y1 = lineY(k + 1, x); for (let y = y0; y < y1; y++) T(im, x, y, DP, y === y0 ? b + 1.2 : y === y0 + 1 ? b + 0.5 : y === y1 - 1 ? b - 0.6 : b); if (k > 0) T(im, x, y0 - 1, DP, 0.6); }
    // the pick strokes: curved, 2 px (a groove and its lit east lip), spaced 6..12 apart, broken where the pick skipped
    const h = LIFTS[k + 1] - LIFTS[k], dir = k % 2 ? 1 : -1;
    for (let x = Math.floor(h3(k, 1, 161) * 8), n = 0; x < S; x += 6 + Math.floor(h3(n, k, 162) * 7), n++) { if (h3(n, k, 163) > tooled) continue;
      const len = h - 4 - Math.floor(h3(n, k, 164) * 3), top = LIFTS[k] + 2 + Math.floor(h3(n, k, 165) * 2);
      for (let j = 0; j < len; j++) { const v = j / len, xx = x + Math.round(dir * (v * v * 3 + v)); T(im, xx, top + j, DP, b - 0.9); T(im, xx + 1, top + j, DP, b + 0.7); } } }
  for (let x = 0; x < S; x++) { T(im, x, 0, DP, 5); T(im, x, 1, DP, 4); T(im, x, 2, DP, 3.2); T(im, x, S - 2, DP, 3.6); T(im, x, S - 1, DP, 5); }
  const geode = (cx, cy, rx, ry, sd) => {
    for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const u = (x + 0.5) / rx, v = (y + 0.5) / ry, e = Math.hypot(u, v) * (1 + 0.08 * Math.sin(Math.atan2(v, u) * 3 + sd)); if (e > 1.06) continue;
      const lit = -u * 0.6 + v * 0.8; let c;
      if (e > 0.94) c = idx(DP, 0.6); else if (e > 0.84) c = idx(MB, 3); else if (e > 0.76) c = idx(PL, 2); else if (e > 0.68) c = idx(IC, 2);
      else c = lit > 0.35 ? idx(GV, 1) : lit > -0.2 ? idx(DP, 1) : idx(DP, 0);
      P(im, cx + x, cy + y, c); }
    const n = Math.round((rx + ry) * 0.9); for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + h3(k, sd, 152) * 0.3, bx = cx + Math.cos(a) * rx * 0.7, by = cy + Math.sin(a) * ry * 0.7, ang = Math.atan2(cx - bx, -(cy - by));
      prism(im, Math.round(bx), Math.round(by), 2.5 + h3(k, sd, 153) * Math.min(rx, ry) * 0.45, 2.2, ang, [GV, IC, GB][k % 3], k % 3 === 1 ? 3 : 2.4, { tip: 1 }); } };
  geode(36, 17, 12, 9, 1); geode(99, 72, 8, 6, 3); geode(22, 100, 6, 5, 4);
  // the vein: along the lift line at 41, in runs of 4..9 lit crystal, a dark seam under it
  for (let x = 58, n = 0; x < 124; n++) { const run = 4 + Math.floor(h3(n, 2, 166) * 6); for (let i = 0; i < run; i++) { const y = lineY(3, x + i) - 1; T(im, x + i, y, GV, i === run - 1 ? 3 : 2); } x += run + 3 + Math.floor(h3(n, 3, 166) * 8); }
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

// 18. grated ward channel (64): a long kerb of ward-stone, two stones to the bay, cut across every 64 by a channel 16 wide; an
// iron grate bar laid flush over the channel carries the walking line on; down in the channel the ward water lies level, its
// surface one cool sheen row, a faint violet glow on the lining just above it; under the kerb a roll moulding and the dark footing
function wardChannel() {
  const S = 64, im = mkI(S, DP, 1), C0 = 24, C1 = 40, W0 = 15, BOT = 21, KB = 25;
  for (let y = 0; y < KB; y++) for (let x = 0; x < S; x++) { const kx = wrap(x - C1, S), stone = kx < 12 ? 0 : 1, sx = stone ? kx - 12 : kx, sw = stone ? 36 : 12;
    let t = 2.6 + (stone ? 0 : -0.3); if (y === 0) t = 5; else if (y === 1) t = 4; else if (y === 2) t = 3.2; else if (y === KB - 1) t = 1.6;
    if (sx === 0 && y > 1) t = 0.6; else if (sx === sw - 1 && y > 1) t += 0.7;
    T(im, x, y, PL, t); }
  for (let x = 0; x < S; x++) { T(im, x, KB, PL, 4); T(im, x, KB + 1, PL, 3); T(im, x, KB + 2, PL, 1.6); T(im, x, KB + 3, DP, 0.4); }
  // the footing: big dark blocks laid at random
  for (let y = KB + 4, j = 0; y < S - 1; j++) { const h = 9 + Math.floor(h3(j, 1, 172) * 6), hh = Math.min(h, S - 1 - y);
    for (let x = Math.floor(h3(j, 2, 172) * S), n = 0, done = 0; done < S; n++) { let w = 14 + Math.floor(h3(n, j, 173) * 16); if (done + w > S - 8) w = S - done;
      const b = 1.2 + h3(n, j, 174) * 0.8; for (let jj = 0; jj < hh; jj++) for (let i = 0; i < w; i++) T(im, x + i, y + jj, DP, i === 0 || jj === 0 ? 0.3 : jj === 1 ? b + 0.8 : i === w - 1 ? b + 0.5 : jj === hh - 1 ? b - 0.4 : b);
      x += w; done += w; }
    y += hh; }
  for (let x = 0; x < S; x++) T(im, x, S - 1, x >= C0 - 2 && x <= C1 + 1 ? IR : PL, x >= C0 - 2 && x <= C1 + 1 ? 4.4 : 5);
  // the channel
  for (let y = 0; y < BOT; y++) for (let x = C0; x < C1; x++) { let c = idx(DP, 0);
    if (y === W0) c = (x - C0) % 11 < 8 ? idx(IC, 4) : idx(IC, 3); else if (y === W0 + 1) c = idx(GV, 1); else if (y > W0 + 1) c = idx(DP, 0.6);
    if (y < W0 && y >= W0 - 3 && (x === C0 || x === C1 - 1)) c = idx(GV, y === W0 - 1 ? 2 : 1);
    if (x === C1 - 1 && y < W0 - 3 && y > 2) c = idx(DP, 1);
    P(im, x, y, c); }
  for (let x = C0; x < C1; x++) T(im, x, BOT, PL, 1.4);
  // the grate bar, resting on rebates cut in the kerb ends
  for (let x = C0 - 2; x <= C1 + 1; x++) { T(im, x, 0, IR, 4.4); T(im, x, 1, IR, 3.2); T(im, x, 2, IR, 1.6); }
  for (const x of [C0 - 2, C1]) { T(im, x, 3, IR, 1); T(im, x + 1, 3, IR, 1); }
  return im;
}

// 19. crystal-and-slate gravel (64): a bed of flat slate flakes lapping each other the way water left them (all dipping the same
// way), lit on their upper edges and east ends, with a few crushed crystal shards lying flat among them, in a dark grit
function crystalGravel() {
  const S = 64, im = mkI(S, DP, 0.8), F = field(57, S, 3, 3), taken = new Uint8Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x, y) > 0.35 && ((x >> 1) + (y >> 1) * 3) % 5 === 0) { T(im, x, y, IR, 1); }
  let placed = 0;
  for (let k = 0; k < 400 && placed < 26; k++) { const w = 7 + Math.floor(h3(k, 3, 181) * 10), h = 2 + Math.floor(h3(k, 4, 181) * 2.6), x0 = Math.floor(h3(k, 1, 181) * S), y0 = 3 + Math.floor(h3(k, 2, 181) * (S - 6)), dip = h3(k, 5, 181) < 0.75 ? 1 : 0;
    let ok = true; for (let j = -1; j <= h + dip; j++) for (let i = -1; i <= w; i++) if (taken[wrap(y0 + j, S) * S + wrap(x0 + i, S)]) ok = false; if (!ok) continue;
    placed++; const b = 1.6 + h3(k, 6, 181) * 1.2;
    for (let i = 0; i < w; i++) { const sh = dip ? -Math.round((i / (w - 1)) * 1) : 0, end = i === 0 || i === w - 1;
      for (let j = end ? 1 : 0; j < h; j++) { let t = b; if (j === 0) t += 1.3; else if (j === h - 1 && h > 2) t -= 0.7; if (i >= w - 2) t += 0.6; T(im, x0 + i, y0 + j + sh + dip, IR, t); taken[wrap(y0 + j + sh + dip, S) * S + wrap(x0 + i, S)] = 1; }
      T(im, x0 + i, y0 + h + sh + dip, DP, 0); taken[wrap(y0 + h + sh + dip, S) * S + wrap(x0 + i, S)] = 1; } }
  // crushed crystal: four shards lying nearly flat, one in each quarter
  for (const [x, y, ang, R, b] of [[12, 9, 1.25, GV, 2.2], [44, 22, -1.3, IC, 3], [30, 40, 1.35, GB, 2.4], [54, 52, -1.2, GV, 2.2]]) prism(im, x, y, 6, 3, ang, R, b, { tip: 0.8 });
  for (let x = 0; x < S; x++) { T(im, x, 0, IR, 4.2); T(im, x, 1, IR, (x >> 2) % 3 === 1 ? 2.2 : 3); T(im, x, S - 1, IR, 4); }
  return im;
}

// 20. coffered ceiling (64): stone beams in a square grid, each with a rounded bead down its middle catching the light; each coffer
// sunk in two stepped frames (lit on the faces turned up and east, in shade on those turned down and west), its back panel
// painted royal blue with a ward quatrefoil carved in it: four stone lobes round a violet boss. Beams fall on the tile's edges,
// so the soffit's bead runs along its last rows.
function ceilCoffers() {
  const S = 64, im = mkI(S, PL, 3), BW = 6, PROF = [2.2, 3.4, 4.6, 4.6, 3.4, 2.6];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const cy = wrap(y + 3, 32), cx = wrap(x + 3, 32);
    if (cx < BW || cy < BW) { const t = cy < BW && cx < BW ? Math.max(PROF[cy], PROF[cx]) : cy < BW ? PROF[cy] : PROF[cx] - 0.2; T(im, x, y, PL, t); continue; }
    const i = cx - BW, j = cy - BW, n = 32 - BW, d = Math.min(i, j, n - 1 - i, n - 1 - j), side = d === j ? 'T' : d === n - 1 - j ? 'B' : d === i ? 'L' : 'R';
    if (d < 4) { let t = side === 'T' ? 1 : side === 'B' ? 3.8 : side === 'L' ? 3.2 : 1.6; if (d >= 2) t -= 0.6; if (d === 1 || d === 3) t -= 0.3; T(im, x, y, PL, t); }
    else T(im, x, y, GB, 1 + (j < 7 ? -0.6 : 0)); }
  for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) { const cx = gx * 32 + 16, cy = gy * 32 + 16;
    for (const [ox, oy] of [[0, -4], [4, 0], [0, 4], [-4, 0]]) for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const r = Math.hypot(x, y); if (r > 3.2) continue;
      const t = r > 2.2 ? ((x - y) > 0 ? 4.4 : 2.6) : 3.4; T(im, cx - 1 + ox + x, cy - 1 + oy + y, MB, t); }
    glyph(im, cx - 2, cy - 2, '.ab.|cdef|ghij|.kl.', { a: idx(GV, 2), b: idx(GV, 3), c: idx(GV, 1), d: idx(GV, 3), e: idx(GV, 4), f: idx(GV, 3), g: idx(GV, 1), h: idx(GV, 2), i: idx(GV, 3), j: idx(GV, 2), k: idx(GV, 1), l: idx(GV, 1) }); }
  return im;
}

export const ITEMS = [
  { k: 'mr_crystal_bedrock', title: 'Quarried bedrock in lifts, cut geodes', kind: 'floor', paint: crystalBedrock },
  { k: 'mr_loggia_paving', title: 'Loggia pavement of banded onyx slabs', kind: 'floor', paint: loggiaPaving },
  { k: 'mr_ward_channel', title: 'Grated ward channel with level ward water', kind: 'floor', paint: wardChannel },
  { k: 'mr_crystal_gravel', title: 'Gravel of crushed crystal and slate flakes', kind: 'floor', paint: crystalGravel },
  { k: 'mr_ceil_coffers', title: 'Coffered ceiling with ward-sigil rosettes', kind: 'ceiling', paint: ceilCoffers },
];
