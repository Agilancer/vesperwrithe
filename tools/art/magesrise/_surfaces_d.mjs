// Mages' Rise surfaces, part D: floors 16..19 (quarried bedrock, loggia pavement, ward culvert, crystal-and-slate gravel)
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
  const lineY = (k, x) => { if (k === 0 || k === LIFTS.length - 1) return LIFTS[k]; const v = h3(Math.floor((x + k * 13) / 9), k, 160); return LIFTS[k] + (v < 0.25 ? -1 : v > 0.7 ? 1 : 0) + (v > 0.93 ? 1 : 0); };
  for (let k = 0; k < LIFTS.length - 1; k++) { const b = [2.1, 1.8, 2.3, 1.9, 2.2, 1.7, 2.0, 2.3, 1.8, 2.1][k], tooled = [0.5, 1, 0, 1, 0.4, 1, 0, 0.7, 1, 0.3][k];
    for (let x = 0; x < S; x++) { const y0 = lineY(k, x), y1 = lineY(k + 1, x); for (let y = y0; y < y1; y++) T(im, x, y, DP, y === y0 ? b + 1.2 : y === y0 + 1 ? b + 0.5 : y === y1 - 1 ? b - 0.6 : b); if (k > 0) T(im, x, y0 - 1, DP, 0.6); }
    // the pick strokes: curved, 2 px (a groove and its lit east lip), spaced 6..12 apart, broken where the pick skipped
    const h = LIFTS[k + 1] - LIFTS[k], dir = k % 2 ? 1 : -1;
    for (let x = Math.floor(h3(k, 1, 161) * 8), n = 0; x < S; x += 6 + Math.floor(h3(n, k, 162) * 7), n++) { if (h3(n, k, 163) > tooled) continue;
      const len = h - 4 - Math.floor(h3(n, k, 164) * 3), top = LIFTS[k] + 2 + Math.floor(h3(n, k, 165) * 2);
      for (let j = 0; j < len; j++) { const v = j / len, xx = x + Math.round(dir * (v * v * 3 + v)); T(im, xx, top + j, DP, b - 0.9); T(im, xx + 1, top + j, DP, b + 0.7); } } }
  for (let x = 0; x < S; x++) { T(im, x, 0, DP, 5); T(im, x, 1, DP, 4); T(im, x, 2, DP, 3.2); T(im, x, S - 2, DP, 3.6); T(im, x, S - 1, DP, 5); }
  // natural breaks inside the lifts: short slanted fractures, dark with a lit upper lip, a few to each lift
  for (let k = 0; k < LIFTS.length - 1; k++) for (let n = 0; n < 3; n++) { if (h3(n, k, 167) < 0.3) continue; const x0 = Math.floor(h3(n, k, 168) * S), y0 = LIFTS[k] + 3, len = LIFTS[k + 1] - LIFTS[k] - 5, sl = h3(n, k, 169) < 0.5 ? 0.6 : -0.5;
    for (let j = 0; j < len; j++) { const x = x0 + Math.round(sl * j + (j > len / 2 ? 1 : 0)); T(im, x, y0 + j, DP, 0.4); T(im, x - 1, y0 + j, DP, 2.9); } }
  const geode = (cx, cy, rx, ry, sd) => {
    const rim = (a) => 1 + 0.09 * Math.sin(a * 3 + sd) + 0.06 * Math.sin(a * 5 + sd * 2);
    for (let y = -ry - 2; y <= ry + 2; y++) for (let x = -rx - 2; x <= rx + 2; x++) { const u = (x + 0.5) / rx, v = (y + 0.5) / ry, e = Math.hypot(u, v) / rim(Math.atan2(v, u)); if (e > 1.04) continue;
      const lit = -u * 0.6 + v * 0.8; let c;
      if (e > 0.92) c = idx(DP, 0.5); else if (e > 0.82) c = idx(MB, lit > 0 ? 3.4 : 2.6); else if (e > 0.74) c = idx(PL, 2); else if (e > 0.64) c = idx(IC, 2);
      else c = lit > 0.3 ? idx(GB, 1.4) : idx(DP, 1);
      P(im, cx + x, cy + y, c); }
    // the teeth fill the hollow nearly to its heart: a small dark pocket is left, upper-east of centre
    const n = Math.round((rx + ry) * 1.1); for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + h3(k, sd, 152) * 0.3, bx = cx + Math.cos(a) * rx * 0.66, by = cy + Math.sin(a) * ry * 0.66, tx = cx + 1.5, ty = cy - 1, ang = Math.atan2(tx - bx, -(ty - by));
      prism(im, Math.round(bx), Math.round(by), Math.hypot(tx - bx, ty - by) * (0.6 + h3(k, sd, 153) * 0.3), Math.min(3, 1.6 + Math.min(rx, ry) * 0.12), ang, [GV, IC, GB][k % 3], k % 3 === 1 ? 2.6 : 2, { tip: 1 }); }
    glyph(im, cx + 1, cy - 2, 'ab|bb', { a: idx(DP, 0), b: idx(DP, 0.5) }); };
  geode(36, 17, 12, 9, 1); geode(99, 72, 8, 6, 3); geode(22, 100, 6, 5, 4);
  // the vein: one crack the crystal grew into, crossing the lifts on a slant, 2 px, its lit edge east
  for (let y = 44, x = 66; y < 92; y++) { x += h3(y >> 2, 5, 166) < 0.55 ? 1 : 0; T(im, x, y, GV, 1.4); T(im, x + 1, y, (y >> 3) % 2 ? IC : GV, 2.4); T(im, x + 2, y, DP, 0.6); }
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

// 18. iron-grated ward culvert (128): the floor's kerb course, and under it, once a bay, the low arch of the culvert that carries the ward
// water under the floor: opaque voussoirs with radial joints and a proud keystone, imposts at the springing, the walling's blocks
// cut at the extrados; in the dark of the culvert the water lies level, its surface one cool sheen row, a faint violet in it that
// fades with depth, the jambs catching a thin lift of the glow just over it; an iron grate of round bars closes its mouth; the
// walling is dark ward-stone, the footing darker
function wardChannel() {
  const S = 128, im = mkI(S, DP, 1), CX = 64, SPR = 26, RI = 8, RE = 14, KB = 9, WL = 29, BED = 35;
  const arch = (x, y) => { const dx = x + 0.5 - CX, dy = y + 0.5 - SPR; if (y < SPR) { const r = Math.hypot(dx, dy); return r < RI ? 'open' : r < RE ? 'vous' : 'wall'; } return Math.abs(dx) < RI ? (y < BED ? 'open' : 'wall') : Math.abs(dx) < RE - 2 && y < BED + 2 ? 'jamb' : 'wall'; };
  // the kerb course: long kerbs, a lit crust, joints well clear of the crown
  for (let y = 0; y < KB; y++) for (let x = 0; x < S; x++) { const kx = wrap(x - 18, S) % 64; let t = 2.6 + (wrap(x - 18, S) >= 64 ? -0.2 : 0);
    if (y === 0) t = 5; else if (y === 1) t = 4; else if (y === 2) t = 3.2; else if (y === KB - 1) t = 1.6; if (kx === 0 && y > 1) t = 0.6; else if (kx === 63 && y > 1) t += 0.6; T(im, x, y, PL, t); }
  for (let x = 0; x < S; x++) T(im, x, KB, DP, 0.3);
  // the walling: two courses of dark ward-stone, blocks of every length, cut where they meet the arch
  for (const [y0, h, sd] of [[KB + 1, 12, 1], [KB + 13, 13, 2], [KB + 26, 11, 3]]) for (let x = Math.floor(h3(sd, 1, 175) * S), n = 0, done = 0; done < S; n++) { let w = 18 + Math.floor(h3(n, sd, 176) * 22); if (done + w > S - 10) w = S - done;
    const b = 1.5 + h3(n, sd, 177) * 0.6; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const xx = wrap(x + i, S), yy = y0 + j; if (arch(xx, yy) !== 'wall') continue; T(im, xx, yy, DP, i === 0 || j === 0 ? 0.4 : j === 1 ? b + 0.9 : i === w - 1 ? b + 0.5 : j === h - 1 ? b - 0.4 : b); }
    x += w; done += w; }
  // the voussoirs: nine, the keystone proud and lighter; the extrados cut dark against the walling
  for (let y = SPR - RE - 1; y < SPR; y++) for (let x = CX - RE - 1; x <= CX + RE; x++) { if (arch(x, y) !== 'vous') continue; const dx = x + 0.5 - CX, dy = y + 0.5 - SPR, r = Math.hypot(dx, dy), th = Math.atan2(-dy, -dx), f = (th / Math.PI) * 9, k = Math.floor(f), fr = f - k;
    let t = 2.9 + (k >= 5 ? 0.4 : k <= 2 ? -0.3 : 0); if (k === 4) t = 3.4; if (r > RE - 1.1) t = 0.6; else if (r < RI + 0.9) t = k >= 4 ? 2 : 1.6; else if (r > RE - 2.1) t += 0.7; if (fr < 0.09 && k > 0) t = 0.6; T(im, x, y, PL, t); }
  for (let x = CX - 2; x < CX + 2; x++) { T(im, x, SPR - RE - 1, PL, 4); T(im, x, SPR - RE, PL, 3.6); }
  // the imposts and the jambs
  for (const s of [-1, 1]) { const x0 = s < 0 ? CX - RE : CX + RI, x1 = s < 0 ? CX - RI : CX + RE;
    for (let x = x0 - (s < 0 ? 1 : 0); x < x1 + (s > 0 ? 1 : 0); x++) { T(im, x, SPR, PL, 4.2); T(im, x, SPR + 1, PL, 3); T(im, x, SPR + 2, PL, 1.4); }
    for (let y = SPR + 3; y < BED + 2; y++) for (let x = x0; x < x1 - 2 + (s > 0 ? 2 : 0); x++) { if (arch(x, y) !== 'jamb') continue; T(im, x, y, PL, (s < 0 ? x === x1 - 3 : x === x0) ? (s < 0 ? 3.2 : 1.6) : y === SPR + 3 ? 3 : 2.4); } }
  // the culvert: dark, the water level, its glow fading down, the jamb faces lifted just over it
  for (let y = SPR - RI; y < BED; y++) for (let x = CX - RI; x < CX + RI; x++) { if (arch(x, y) !== 'open') continue; const d = y - WL; let c = idx(DP, y < SPR ? 0 : 0.3);
    if (d === 0) c = (x - CX + 40) % 11 < 8 ? idx(IC, 3.6) : idx(IC, 2.8); else if (d === 1) c = idx(GV, 1.6); else if (d > 1) c = idx(d < 4 ? GV : DP, d < 4 ? 1 : 0.8);
    if (d < 0 && d >= -2 && (x === CX - RI || x === CX + RI - 1)) c = idx(GV, 1);
    P(im, x, y, c); }
  for (const [x0, len] of [[CX - 5, 5], [CX + 2, 3]]) for (let i = 0; i < len; i++) T(im, x0 + i, WL + 2, GV, 1.6);
  for (let x = CX - RI; x < CX + RI; x++) { T(im, x, BED, PL, 1.6); T(im, x, BED + 1, PL, 1); }
  // the iron grate across the culvert's mouth: four round bars let into the arch and down into the bed, one flat bar at the springing
  for (const bx of [CX - 6, CX - 2, CX + 2, CX + 5]) for (let y = SPR - RI + 1; y < BED; y++) { if (arch(bx, y) !== 'open' && arch(bx + 1, y) !== 'open') continue; const wet = y > WL; T(im, bx, y, IR, wet ? 1 : 2.2); T(im, bx + 1, y, IR, wet ? 1.6 : 3.4); }
  for (let x = CX - RI; x < CX + RI; x++) { T(im, x, SPR - 1, IR, 3.6); T(im, x, SPR, IR, 2.2); T(im, x, SPR + 1, IR, 1); }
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
// way), lit on their upper edges and east ends, with a few crushed crystal shards lying flat among them, in a dark grit
function crystalGravel() {
  const S = 64, im = mkI(S, DP, 1.1), F = field(57, S, 3, 3), taken = new Uint8Array(S * S);
  for (let k = 0; k < 150; k++) { const x = Math.floor(h3(k, 1, 180) * S), y = Math.floor(h3(k, 2, 180) * S), f = F(x, y); if (f < -0.15) continue; glyph(im, x, y, h3(k, 3, 180) < 0.5 ? 'ab' : 'a|b', { a: idx(IR, 1.3 + f * 0.8), b: idx(DP, 0.5) }); }
  let placed = 0;
  for (let k = 0; k < 900 && placed < 46; k++) { const w = 5 + Math.floor(h3(k, 3, 181) * 9), h = 2 + Math.floor(h3(k, 4, 181) * 2.2), x0 = Math.floor(h3(k, 1, 181) * S), y0 = 3 + Math.floor(h3(k, 2, 181) * (S - 6)), dip = w > 8 && h3(k, 5, 181) < 0.75 ? 1 : 0;
    let ok = true; for (let j = 0; j <= h + dip; j++) for (let i = -1; i <= w; i++) if (taken[wrap(y0 + j, S) * S + wrap(x0 + i, S)]) ok = false; if (!ok) continue;
    placed++; const b = 1.7 + h3(k, 6, 181) * 1.3;
    for (let i = 0; i < w; i++) { const sh = dip ? -Math.round(i / (w - 1)) : 0, end = i === 0 || i === w - 1;
      for (let j = end ? 1 : 0; j < h; j++) { let t = b; if (j === 0) t += 1.3; else if (j === h - 1 && h > 2) t -= 0.7; if (i >= w - 2) t += 0.6; T(im, x0 + i, y0 + j + sh + dip, IR, t); taken[wrap(y0 + j + sh + dip, S) * S + wrap(x0 + i, S)] = 1; }
      T(im, x0 + i, y0 + h + sh + dip, DP, 0); taken[wrap(y0 + h + sh + dip, S) * S + wrap(x0 + i, S)] = 1; } }
  // crushed crystal: four shards lying nearly flat, one in each quarter
  for (const [x, y, ang, R, b] of [[12, 9, 1.25, IC, 2.4], [44, 22, -1.3, GV, 1.6], [30, 40, 1.35, GB, 2], [54, 52, -1.2, IC, 2.6]]) prism(im, x, y, 6, 3, ang, R, b, { tip: 0.8 });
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
  { k: 'mr_ward_channel', title: 'Iron-grated ward culvert under the kerb, level ward water', kind: 'floor', paint: wardChannel },
  { k: 'mr_crystal_gravel', title: 'Gravel of crushed crystal and slate flakes', kind: 'floor', paint: crystalGravel },
  { k: 'mr_ceil_coffers', title: 'Coffered ceiling with ward-sigil rosettes', kind: 'ceiling', paint: ceilCoffers },
];
