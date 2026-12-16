// Mages' Rise surfaces, part D: floors 16..19 (crystal-shot bedrock, loggia pavement, grated ward channel, crystal-and-slate gravel)
// and ceiling 20 (coffers). Roster: _surfaces_a.mjs. Floors: the top 32 rows are what the game shows; ceilings: the bottom 32 rows.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, stud,
  prism, cluster, chip, settle, PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, E } from './_surfaces_kit.mjs';

// 16. crystal-shot bedrock (128): the Rise's rock cut through by the floor: massive dark rock broken along a few curved fractures,
// cut geodes in it (an agate rind in bands, crystal teeth pointing in, the hollow in shade on its upper-east wall and taking the
// moon on its lower-west), thin crystal veins between them
function crystalBedrock() {
  const S = 128, im = mkI(S, DP, 2), F = field(31, S, 4, 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); T(im, x, y, DP, y === 0 ? 5 : y === 1 ? 4 : y === 2 ? 3.4 : f > 0.4 ? 2.6 : f < -0.45 ? 1.6 : 2.1); }
  // fractures: shallow curved breaks, lit on their upper lip, dark under
  for (const [x0, y0, len, bend, sd] of [[6, 30, 40, 0.02, 1], [70, 40, 50, -0.015, 2], [30, 74, 60, 0.012, 3], [86, 98, 36, 0.03, 4], [10, 116, 46, -0.02, 5]])
    for (let i = 0; i < len; i++) { const y = y0 + Math.round(bend * i * (len - i) * 0.5 + (h3(i >> 3, sd, 151) < 0.3 ? 1 : 0)); lift(im, x0 + i, y - 1, 1); P(im, x0 + i, y, idx(DP, 0.6)); lift(im, x0 + i, y + 1, -1); }
  const geode = (cx, cy, rx, ry, sd) => {
    for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const u = (x + 0.5) / rx, v = (y + 0.5) / ry, e = Math.hypot(u, v) * (1 + 0.08 * Math.sin(Math.atan2(v, u) * 3 + sd)); if (e > 1.06) continue;
      const lit = -u * 0.6 + v * 0.8; let c;
      if (e > 0.94) c = idx(DP, 0.6); else if (e > 0.84) c = idx(MB, 3); else if (e > 0.76) c = idx(PL, 2); else if (e > 0.68) c = idx(IC, 2);   // the rind: dark skin, pale chalcedony, a violet band, a blue
      else c = lit > 0.35 ? idx(GV, 1) : lit > -0.2 ? idx(DP, 1) : idx(DP, 0);                                                               // the hollow: concave, lit low-west
      P(im, cx + x, cy + y, c); }
    // the teeth: small prisms standing in from the rind, pointing at the hollow's heart
    const n = Math.round((rx + ry) * 0.9); for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + h3(k, sd, 152) * 0.3, bx = cx + Math.cos(a) * rx * 0.7, by = cy + Math.sin(a) * ry * 0.7, ang = Math.atan2(-(cx - bx), -(cy - by)) + Math.PI;
      prism(im, Math.round(bx), Math.round(by), 2.5 + h3(k, sd, 153) * Math.min(rx, ry) * 0.45, 2.2, -Math.atan2(cx - bx, cy - by) + Math.PI, [GV, IC, GB][k % 3], k % 3 === 1 ? 3 : 2.4, { tip: 1 }); } };
  geode(40, 17, 13, 9, 1); geode(101, 14, 7, 6, 2); geode(78, 64, 10, 7, 3); geode(18, 96, 8, 6, 4); geode(108, 108, 12, 8, 5);
  // veins: thin crystal threads along joints, in short lit runs (never single grains)
  for (const [x0, y0, len, dy, sd] of [[54, 8, 24, 0.3, 6], [2, 24, 16, -0.2, 7], [88, 30, 30, 0.15, 8], [56, 86, 26, -0.25, 9]]) for (let i = 0; i < len; i++) { const y = Math.round(y0 + dy * i); if (h3(i >> 2, sd, 154) < 0.25) continue; T(im, x0 + i, y, GV, i % 5 === 2 ? 3 : 2); T(im, x0 + i, y + 1, DP, 0.6); }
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

// 18. grated ward channel (64): a channel cut in the floor every 64, lined with dressed stone, an iron grate laid flush over it (its
// flat top bar runs on as the walking line, its cross-bars seen end-on under it); ward water lies level in the channel with one cool
// sheen row, a faint violet glow on the lining just over it; the floor's ward-stone courses round and under the channel
function wardChannel() {
  const S = 64, im = mkI(S, DP, 1), C0 = 20, C1 = 44, W0 = 18, BOT = 24;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const inC = x >= C0 && x < C1 && y < BOT; if (inC) continue;
    const crs = y < 12 ? 0 : y < 28 ? 1 : y < 46 ? 2 : 3, y0 = [0, 12, 28, 46][crs], jj = y - y0, h = [12, 16, 18, 18][crs], off = [0, 10, 26, 4][crs], w = [C0, 22, 32, 26][crs];
    let kx, bound; if (crs === 0) { kx = x < C0 ? x : x - C1; bound = x < C0 ? C0 : S - C1; } else { kx = wrap(x + off, S) % w; bound = w; }
    let t = 2.6 + (h3(Math.floor(wrap(x + off, S) / w), crs, 171) < 0.4 ? -0.4 : 0.2);
    if (jj === 0) t = crs === 0 ? 5 : 0.4; else if (jj === 1) t = crs === 0 ? 4 : t + 1; else if (jj === h - 1) t -= 0.8;
    if (crs > 0 && kx === 0) t = 0.4; else if (crs > 0 && kx === w - 1 && jj > 0) t += 0.6;
    if (crs === 0 && x === C0 - 1 && jj > 1) t = 1; if (crs === 0 && x === C1 && jj > 1) t = 3.6;          // the lining's faces: the east-facing one lit, the west-facing one in shade
    T(im, x, y, PL, t); }
  // the channel: dark, the lining's inner faces, the water level with one sheen row, the glow on the lining just above it
  for (let y = 0; y < BOT; y++) for (let x = C0; x < C1; x++) { let c = idx(DP, 0);
    if (y > W0) c = idx(DP, 1); if (y === W0) c = (x - C0) % 9 < 6 ? idx(IC, 4) : idx(IC, 3); if (y === W0 + 1) c = idx(GV, 1); if (y > W0 + 1 && (x + y) % 2 === 0 && y < W0 + 4) c = idx(GV, 0);
    if (y < W0 && y > W0 - 4 && (x === C0 || x === C1 - 1)) c = idx(GV, 1);
    P(im, x, y, c); }
  // the grate: a flat iron bar laid flush with the floor (the walking line), cross-bars end-on beneath it every 4 px, resting on rebates
  for (let x = C0 - 1; x <= C1; x++) { T(im, x, 0, IR, 4.4); T(im, x, 1, IR, 3); T(im, x, 2, IR, 1.4); }
  for (let x = C0 + 1; x < C1 - 1; x += 4) glyph(im, x, 3, 'ab|cd|ef', { a: idx(IR, 3), b: idx(IR, 4), c: idx(IR, 2), d: idx(IR, 3), e: idx(IR, 1), f: idx(IR, 2) });
  for (const x of [C0 - 2, C1]) glyph(im, x, 2, 'ab|ab', { a: idx(IR, 2), b: idx(IR, 3) });
  for (let x = 0; x < S; x++) T(im, x, S - 1, PL, 5);
  return im;
}

// 19. crystal-and-slate gravel (64): angular slate flakes lying flat and lapping each other (lit on their top edges), crushed crystal
// shards gathered in a few seams where the gravel sorted itself, all in a dark grit
function crystalGravel() {
  const S = 64, im = mkI(S, DP, 0.6), flakes = [];
  for (let k = 0; k < 120; k++) { const layer = Math.floor(h3(k, 9, 181) * 4), fine = layer === 2; flakes.push({ x: Math.floor(h3(k, 1, 181) * S), y: 1 + Math.floor(h3(k, 2, 181) * (S - 2)), w: fine ? 4 + Math.floor(h3(k, 3, 181) * 4) : 6 + Math.floor(h3(k, 3, 181) * 8), h: fine ? 2 : 2 + Math.floor(h3(k, 4, 181) * 2), tilt: h3(k, 5, 181) < 0.3 ? 1 : h3(k, 5, 181) > 0.8 ? -1 : 0, b: 1.4 + h3(k, 6, 181) * 1.8 }); }
  flakes.sort((a, b) => a.y - b.y);
  for (const f of flakes) for (let i = 0; i < f.w; i++) { const sh = f.tilt ? Math.round((f.tilt * (i - f.w / 2)) / f.w) : 0, ends = i === 0 || i === f.w - 1;
    for (let j = ends ? 1 : 0; j < f.h; j++) { let t = f.b; if (j === 0) t += 1.4; else if (j === f.h - 1 && f.h > 2) t -= 0.8; if (i === f.w - 1) t += 0.6; T(im, f.x + i, f.y + j + sh, IR, t); }
    T(im, f.x + i, f.y + f.h + sh, DP, 0); }
  // the crystal seams: shards in two lenses, each shard 3 to 5 px with a bright facet
  for (const [y0, x0, n, sd] of [[14, 6, 7, 1], [40, 30, 9, 2]]) for (let k = 0; k < n; k++) { const x = x0 + Math.floor(h3(k, 1, 182 + sd) * 30), y = y0 + Math.floor(h3(k, 2, 182 + sd) * 6), R = [GV, GB, IC][k % 3], b = R === IC ? 3 : 2.2;
    glyph(im, x, y, k % 2 ? '.ab|cde' : 'ab.|cde|.f.', { a: idx(R, b + 1), b: idx(R, b + 2), c: idx(R, b - 1), d: idx(R, b), e: idx(R, b + 1), f: idx(R, b - 1) }); }
  for (let x = 0; x < S; x++) { const top = h3(x >> 2, 1, 183) < 0.5; T(im, x, 0, top ? IR : DP, top ? 4.6 : 4); T(im, x, 1, IR, 3); T(im, x, S - 1, IR, 4.6); }
  return im;
}

// 20. coffered ceiling (64): stone beams in a square grid, each coffer sunk in two stepped frames (lit on the faces turned up and
// east, in shade on those turned down and west), its back panel painted royal blue with a ward-sigil rosette: six stone petals
// round a violet boss. The soffit is the bottom row of beams.
function ceilCoffers() {
  const S = 64, im = mkI(S, PL, 3), BW = 6;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const cy = wrap(y + BW, 32), cx = wrap(x + BW, 32);
    if (cx < BW || cy < BW) { let t = 3; const by = cy < BW ? cy : -1, bx = cx < BW ? cx : -1;
      if (by >= 0) t = by === 0 ? 2 : by === BW - 1 ? 4.6 : by === BW - 2 ? 3.6 : 3; if (bx >= 0 && by < 0) t = bx === 0 ? 2.2 : bx === BW - 1 ? 3.8 : 3;
      T(im, x, y, PL, t); continue; }
    const i = cx - BW, j = cy - BW, n = 32 - BW, d = Math.min(i, j, n - 1 - i, n - 1 - j), side = d === j ? 'T' : d === n - 1 - j ? 'B' : d === i ? 'L' : 'R';
    if (d < 4) { const step = d < 2 ? 0 : 1; let t = side === 'T' ? 1 : side === 'B' ? 3.8 : side === 'L' ? 3.2 : 1.6; t -= step * 0.6; if (d === 1 || d === 3) t -= 0.3; T(im, x, y, PL, t); }
    else T(im, x, y, GB, 1 + (j < 7 ? -0.6 : 0)); }
  for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) { const cx = gx * 32 + 32 - BW + 1 - 13, cy = gy * 32 + 32 - BW - 13;
    for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 - Math.PI / 2; for (let s = 2; s <= 5; s++) { const w = s < 4 ? 1 : 0; for (let q = -w; q <= w; q++) { const x = Math.round(cx + Math.cos(a) * s - Math.sin(a) * q), y = Math.round(cy + Math.sin(a) * s + Math.cos(a) * q); T(im, x, y, MB, Math.cos(a) * 0.6 - Math.sin(a) * 0.8 > 0 ? 4.4 : 3); } } }
    glyph(im, cx - 1, cy - 1, 'ab|cd', { a: idx(GV, 3), b: idx(GV, 4), c: idx(GV, 1), d: idx(GV, 2) }); }
  return im;
}

export const ITEMS = [
  { k: 'mr_crystal_bedrock', title: 'Crystal-shot bedrock with cut geodes', kind: 'floor', paint: crystalBedrock },
  { k: 'mr_loggia_paving', title: 'Loggia pavement of banded onyx slabs', kind: 'floor', paint: loggiaPaving },
  { k: 'mr_ward_channel', title: 'Grated ward channel with level ward water', kind: 'floor', paint: wardChannel },
  { k: 'mr_crystal_gravel', title: 'Gravel of crushed crystal and slate flakes', kind: 'floor', paint: crystalGravel },
  { k: 'mr_ceil_coffers', title: 'Coffered ceiling with ward-sigil rosettes', kind: 'ceiling', paint: ceilCoffers },
];
