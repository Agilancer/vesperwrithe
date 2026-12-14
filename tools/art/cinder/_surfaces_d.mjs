// Cinder surfaces, part D: ceilings (the soffit seen from below, flat).
//  ci_ceil_charred_beams (128) | ci_ceil_brick_barrel (128) | ci_ceil_iron_purlins (128) | ci_ceil_hoist_joists (128) | ci_ceil_sawtooth (128) | ci_ceil_flue_ribs (128)
import { scorch, P, idx, hash, lift, cloud, mkI, brickWall, blk, soot, plate, bolt, rust, rect, fit, DP, EA, BK, IR, WD, AS, OB, ST, E } from './_surfaces_kit.mjs';

// a burnt beam running along x: h high, lit upper edge, charred checks along it (short dark runs with a pale scale beside them)
function hBeam(im, x, y, w, h, R, t, sd) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(R, t + (j === 0 ? 1.2 : j === 1 ? 0.5 : 0) - (j === h - 1 ? 1.6 : j === h - 2 ? 0.7 : 0)));
  for (let c = 0; c < 4; c++) { const cx = x + Math.floor(hash(c, y, sd) * (w - 12)), cy = y + 3 + Math.floor(hash(c, x, sd + 1) * Math.max(1, h - 7)), len = 5 + Math.floor(hash(c, 3, sd) * 7);
    for (let k = 0; k < len; k++) { P(im, cx + k, cy + (k > len * 0.6 ? 1 : 0), idx(R, t - 2)); if (k % 3 !== 2) P(im, cx + k, cy + 1 + (k > len * 0.6 ? 1 : 0), idx(R, t + 0.8)); } }
}

export const PART_D = [
  // 1. burnt beams every 32 with charred boards laid across them
  { k: 'ci_ceil_charred_beams', title: 'Charred beams and blackened boards across them', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BK, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const bx = (x + (Math.floor(y / 32) % 2) * 8) % 16, g = hash(Math.floor((x + Math.floor(y / 32) * 8) / 16), Math.floor(y / 24), 5); let v = 1.2 + (g < 0.3 ? -0.4 : g > 0.75 ? 0.5 : 0); if (bx === 0) v = 0.4; else if (bx === 15) v += 0.4; P(im, x, y, idx(BK, v)); }
    for (let b = 0; b < 4; b++) hBeam(im, 0, b * 32 + 18, S, 14, BK, [2.2, 2.7, 2.3, 2.6][b], 9 + b);
    for (let b = 0; b < 4; b++) for (const x of [10, 74]) bolt(im, x, b * 32 + 22, IR, 2.4);
    return im;
  } },
  // 2. the barrel soffit of a smelter hall: brick 6 high in long courses, a rib of brick-on-edge every 64 running across, the ribs a shade paler
  { k: 'ci_ceil_brick_barrel', title: 'Brick barrel soffit with ribs, soot-black', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.1, 1.8, 2.5], MR: AS, m: 1.2, rows: 8, bw: [16, 15, 17, 16], seed: 111, off: (r) => (r % 2) * 8 + (r % 4 > 1 ? 3 : 0) });
    for (const x0 of [0, 64]) { for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const hs = hash(y >> 2, x0, 112); P(im, x0 + 26 + i, y, idx(EA, [1.8, 3, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.6, 2.6, 1][i] + (y % 4 === 3 && i > 0 && i < 11 ? -1.4 : 0) + (hs < 0.2 ? -0.4 : 0))); } }
    for (const [x, y] of [[8, 14], [52, 80], [100, 40]]) soot(im, x, y, 20, 5, -0.8);
    return im;
  } },
  // 3. the underside of a sheet-iron roof: corrugated sheets lapped, a purlin across every 64 with bolts through, rust where the rain finds the laps
  { k: 'ci_ceil_iron_purlins', title: 'Sheet-iron roof underside on bolted purlins', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, IR, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const ly = y % 8, v = 1.3 + (ly === 0 ? -0.9 : ly < 3 ? 0.5 : ly === 3 ? 1.1 : ly === 4 ? 0.6 : -0.4); P(im, x, y, idx(IR, v)); }
    // sheet laps at uneven heights: a lit edge and a dark shadow, bolts along each lap
    for (const y of [22, 70, 104]) { for (let x = 0; x < S; x++) { P(im, x, y, idx(IR, 4)); P(im, x, y + 1, idx(IR, 3)); P(im, x, y + 2, idx(IR, 0.4)); } for (let x = 5; x < S; x += 12) bolt(im, x, y + 3, IR, 4.4); }
    for (const [x0, w] of [[10, 10], [76, 14]]) { rect(im, x0, 0, w, S, (i, j) => idx(BK, [1, 3, 3.2, 3.4, 3.4, 3.4, 3.4, 3.4, 3.8, 3.8, 3.8, 3.4, 3, 2.6][Math.min(i, 13)] * (i >= w - 2 ? 0.5 : 1) + (hash(j >> 3, x0, 121) < 0.15 ? -0.4 : 0)));
      for (let y = 6; y < S; y += 26) bolt(im, x0 + (w >> 1) - 1, y, IR, 4.4); }
    scorch(im, 30, 36, 30, 18, -1.5, true); scorch(im, 96, 80, 24, 20, -1.5); scorch(im, 40, 108, 22, 12, -1.3);
    for (const [x, y] of [[46, 8], [104, 50], [6, 94], [60, 76]]) rust(im, x, y, 12, 3);
    return im;
  } },
  // 4. the joists of a hoist loft: joists every 32 across planks, an iron eye plate with its ring on two of them, a pulley block hung from a third
  { k: 'ci_ceil_hoist_joists', title: 'Hoist-loft joists with chain eyes and a pulley block', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BK, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const row = y >> 3, jy = y % 8, g = hash(Math.floor((x + row * 11) / 24), row, 131); P(im, x, y, idx(BK, 1.5 + (jy === 0 ? 0.6 : jy === 7 ? -1 : 0) + (g < 0.25 ? -0.4 : 0) + ((x + row * 11) % 24 === 0 ? -0.8 : 0))); }
    for (let b = 0; b < 4; b++) hBeam(im, 0, b * 32 + 4, S, 14, WD, 1.1 + (b % 2) * 0.3, 21 + b);
    // eye plates with their rings (a ring is a hoop of 6 px drawn as a stepped loop), pulley block: a cheek plate pair, a sheave and a hook eye
    for (const [x, y] of [[28, 36], [92, 100]]) { rect(im, x, y, 6, 6, (i, j) => idx(IR, 2.8 + (i === 5 ? 1.2 : 0) + (j === 0 ? 1 : 0) - (i === 0 || j === 5 ? 1.2 : 0))); bolt(im, x + 2, y + 2, IR, 4); rect(im, x + 1, y + 6, 4, 5, (i, j) => idx(IR, (i === 0 || i === 3) ? 3.4 : j === 4 ? 3.4 : 0.4)); }
    { const x = 56, y = 68; rect(im, x, y, 12, 14, (i, j) => idx(IR, 2.2 + (i === 11 ? 1.2 : 0) + (j === 0 ? 1 : 0) - (i === 0 || j === 13 ? 1.2 : 0))); rect(im, x + 3, y + 3, 6, 6, (i, j) => idx(IR, 0.8 + (i > 3 && j < 2 ? 1.6 : 0))); bolt(im, x + 5, y + 5, IR, 3); rect(im, x + 4, y + 14, 4, 4, (i, j) => idx(IR, i === 0 || i === 3 || j === 3 ? 3.4 : 0.4)); }
    return im;
  } },
  // 5. a sawtooth skylight seen from below: a frame of burnt battens, slats between them, the dim smoke-sky showing in the gaps
  { k: 'ci_ceil_sawtooth', title: 'Sawtooth skylight soffit of battens and slats', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BK, 1), cols = [[0, 34], [34, 22], [56, 46], [102, 26]];
    for (let y = 0; y < S; y++) for (const [cx, cw] of cols) for (let i = 0; i < cw; i++) { const x = cx + i, pitch = cw > 30 ? 8 : 6, sy = y % pitch; let c;
      if (i < 3) c = idx(BK, [2.4, 3.4, 1][i]); else if (i >= cw - 3) c = idx(BK, [3.4, 2.6, 1][i - cw + 3]);
      else if (sy < 3) c = idx(E.sky, 1.4 + (i > cw - 8 ? 0.5 : 0) + (hash(Math.floor(y / pitch), cx, 141) < 0.4 ? 0.7 : 0)); else if (sy === 3) c = idx(BK, 3.6); else if (sy < pitch - 1) c = idx(BK, 2.2 - (sy - 4) * 0.4); else c = idx(BK, 0.5);
      P(im, x, y, c); }
    for (const y of [30, 84]) { for (let x = 0; x < S; x++) { P(im, x, y, idx(BK, 3.6)); P(im, x, y + 1, idx(BK, 2.8)); P(im, x, y + 2, idx(BK, 2)); P(im, x, y + 3, idx(BK, 0.6)); } for (const x of [14, 50, 90]) bolt(im, x, y + 1, IR, 3); }
    return im;
  } },
  // 6. a flue-ribbed ceiling: a slab of brick with a row of flue mouths let into it every 32, each with an iron lip and a fan of soot above it on the slab
  { k: 'ci_ceil_flue_ribs', title: 'Brick slab ceiling with scattered flue mouths', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [0.9, 2, 3.1], MR: AS, m: 1.5, rows: 8, bw: [16, 14, 16, 17], seed: 151, lit: 1.3 });
    // flue mouths of different bores at uneven places: [x, y, w, h]
    for (const [x0, y0, w, h] of [[6, 14, 12, 9], [44, 30, 20, 12], [96, 6, 10, 8], [76, 70, 14, 10], [14, 88, 22, 13], [60, 108, 12, 9], [108, 50, 16, 11]]) {
      for (let y = -12; y < 0; y++) for (let x = -6; x < w + 6; x++) { const a = Math.abs(x - w / 2) / (w / 2 + (-y)); if (a < 1) lift(im, x0 + x, y0 + y, -1 * (1 + y / 16)); }
      rect(im, x0, y0, w, h, (i, j) => idx(EA, 0.2 + (i === w - 1 ? 0.8 : 0)));
      for (let x = -2; x < w + 2; x++) { P(im, x0 + x, y0 - 2, idx(IR, 3.8)); P(im, x0 + x, y0 - 1, idx(IR, 2.2)); P(im, x0 + x, y0 + h, idx(IR, 1)); P(im, x0 + x, y0 + h - 1, idx(IR, 3.8)); }
      for (let j = -1; j < h; j++) { P(im, x0 - 2, y0 + j, idx(IR, 2.4)); P(im, x0 - 1, y0 + j, idx(IR, 1.2)); P(im, x0 + w, y0 + j, idx(IR, 3.4)); P(im, x0 + w + 1, y0 + j, idx(IR, 3)); } }
    return im;
  } },
];
