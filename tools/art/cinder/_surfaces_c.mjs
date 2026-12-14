// Cinder surfaces, part C: floors.
//  ci_ash_drift (128) | ci_coke_breeze | ci_coaldust_flags (128) | ci_clinker_bed (128) | ci_iron_floor_plates (128) | ci_scorched_planks (128) | ci_brick_on_edge | ci_slag_setts (128)
import { P, G, idx, hash, lift, cloud, mkI, brickWall, blk, soot, plate, bolt, rust, rect, fit, DP, EA, BK, IR, WD, AS, OB, ST, E } from './_surfaces_kit.mjs';

// a lump: a union of two rects (a chunky 4..10 px stone), lit top row and east column, dark foot
function lump(im, x, y, w, h, R, t, o = {}) {
  const w2 = Math.max(3, Math.round(w * 0.6)), h2 = Math.max(2, Math.round(h * 0.55)), dx = o.dx ?? Math.round((w - w2) / 2), dy = o.dy ?? -1;
  const set = new Set(); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set.add(i + ',' + (j + 1)); for (let j = 0; j < h2; j++) for (let i = 0; i < w2; i++) set.add((i + dx) + ',' + (j + 1 + dy));
  for (const key of set) { const [i, j] = key.split(',').map(Number), up = !set.has(i + ',' + (j - 1)), rt = !set.has((i + 1) + ',' + j), dn = !set.has(i + ',' + (j + 1));
    P(im, x + i, y + j, idx(R, t + (up ? 1.4 : 0) + (rt && !up ? 1 : 0) - (dn ? 1.3 : 0) - (!rt && !up && !dn && (i + j) % 2 ? 0.3 : 0))); }
}

export const PART_C = [
  // 1. ash drift: ripples 16 apart that wander a little as they cross, a lit crest, a shadowed lee, never a gradient
  { k: 'ci_ash_drift', title: 'Layered ash drift, laid in stepped beds', kind: 'floor', paint() {
    const S = 128, im = mkI(S, ST, 2), hs = [14, 22, 18, 12, 24, 16, 10, 12];
    const ridge = []; let acc = 0; hs.forEach((h, k) => { ridge.push(acc); acc += h; });
    const ry = (k, x) => ridge[k % hs.length] + Math.round((hash(Math.floor(x / 8), k, 33) - 0.5) * 4);
    for (let x = 0; x < S; x++) for (let k = 0; k < hs.length; k++) { const y0 = ry(k, x), y1 = k === hs.length - 1 ? S + ry(0, x) : ry(k + 1, x), base = 2.6 + (k % 2 ? 0.5 : 0);
      for (let y = y0; y < y1; y++) { const d = y - y0, e = y1 - y; let t = base; if (d < 1) t = 4.6; else if (d < 3) t = base + 1.2; else if (e <= 3) t = base - 1; if (d >= 3 && e > 3 && (x + k * 5) % 24 < 3 && d % 6 === 2) t = base + 0.7; P(im, x, y, idx(ST, t)); } }
    for (const [x, y] of [[20, 20], [84, 64], [50, 104]]) { P(im, x, y, idx(EA, 2.4)); P(im, x + 1, y, idx(EA, 2.8)); P(im, x, y + 1, idx(EA, 1.4)); P(im, x + 1, y + 1, idx(EA, 1.6)); P(im, x + 2, y + 1, idx(EA, 1.2)); }
    return im;
  } },
  // 2.  // 2. coke breeze: black grit, laid in 4 to 8 px clumps of two close dark values, a few grey ash flecks in short runs
  { k: 'ci_coke_breeze', title: 'Coke-breeze path of black grit and grey flecks', kind: 'floor', paint() {
    const S = 64, im = mkI(S, BK, 0.4);
    for (let k = 0; k < 64; k++) { const x = Math.floor(hash(k, 1, 44) * S), y = Math.floor(hash(k, 2, 44) * S), w = 4 + Math.floor(hash(k, 3, 44) * 5), h = 3 + Math.floor(hash(k, 4, 44) * 2), q = hash(k, 5, 44);
      const ash = q > 0.94; lump(im, x, y, w, h, ash ? ST : BK, ash ? 2.6 : q < 0.5 ? 2.2 : 3.2, { dy: -1 }); }
    return im;
  } },
  // 3. trodden flags of the coal yards: flags 24 and 16 wide, black, the middle of each rubbed grey where boots go, the joints filled with dust
  { k: 'ci_coaldust_flags', title: 'Coal-dust flags rubbed grey where boots go', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DP, 1);
    for (let r = 0; r < 8; r++) { const w = fit(S, [24, 16, 32, 24, 16], r * 3 + 2); let x = -Math.floor(hash(r, 1, 51) * 20);
      w.forEach((ww, n) => { const q = hash(n, r, 51), t = q < 0.34 ? 1.2 : q < 0.7 ? 1.8 : 2.3; blk(im, x, r * 16, ww, 16, DP, t, EA, 0.5, { lit: 0.8 });
        // wear: a ragged patch of lighter stone where boots fall, off-centre, one flat step lighter
        const wx0 = x + 3 + Math.floor(hash(n, r, 54) * 4), wy0 = r * 16 + 3 + Math.floor(hash(n, r, 55) * 3), ww2 = Math.max(6, ww - 9 - Math.floor(hash(n, r, 56) * 4)), wh = 6 + Math.floor(hash(n, r, 57) * 3);
        if (hash(n, r, 53) < 0.75) for (let j = 0; j < wh; j++) for (let i = 0; i < ww2; i++) { const e = (i < 2 || i >= ww2 - 2) && (j < 1 || j >= wh - 1); if (!e) lift(im, wx0 + i, wy0 + j, 0.8); }
        x += ww; }); }
    return im;
  } },
  // 4. a clinker bed: fused lumps 4 to 10 px, three close values, one in six glazed black glass on its lit face
  { k: 'ci_clinker_bed', title: 'Clinker bed of fused lumps with glazed faces', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 0.5);
    for (let k = 0; k < 150; k++) { const x = Math.floor(hash(k, 1, 61) * S), y = Math.floor(hash(k, 2, 61) * S), w = 5 + Math.floor(hash(k, 3, 61) * 6), h = 3 + Math.floor(hash(k, 4, 61) * 4), q = hash(k, 5, 61);
      lump(im, x, y, w, h, EA, q < 0.34 ? 1.9 : q < 0.7 ? 2.6 : 3.3, { dy: Math.floor(hash(k, 6, 61) * 2) - 1 });
      if (hash(k, 7, 61) < 0.17) { for (let j = 1; j < 3; j++) for (let i = 1; i < Math.min(w - 1, 5); i++) P(im, x + i + 1, y + j + 1, idx(OB, 0.6 + (j === 1 ? 1.3 : 0.4))); } }
    return im;
  } },
  // 5. ribbed cast-iron floor plates: 32 square, four plain raised ribs across each, plates bedded edge to edge, a drain of rust at the joints
  { k: 'ci_iron_floor_plates', title: 'Ribbed cast-iron floor plates, 32 square', kind: 'floor', paint() {
    const S = 128, im = mkI(S, IR, 1);
    for (let py = 0; py < 4; py++) for (let px = 0; px < 4; px++) { const t = 1.5 + (hash(px, py, 71) < 0.4 ? 0.4 : 0) - (hash(px, py, 72) < 0.25 ? 0.4 : 0), x0 = px * 32, y0 = py * 32;
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { let v = t; const rj = j % 8;
        if (rj === 1) v = t + 1.4; else if (rj === 2) v = t + 0.6; else if (rj === 3) v = t - 0.8; else if (rj === 0 && j > 0) v = t - 0.2;
        if (i === 0 || j === 0) v = 0.5; if (i === 31) v = t + 0.6; if (j === 0) v = 0.5;
        P(im, x0 + i, y0 + j, idx(IR, v)); } }
    for (const [x, y] of [[30, 28], [62, 90], [100, 30], [14, 62]]) rust(im, x, y, 6, 3);
    return im;
  } },
  // 6. workshop plank floor: boards 8 wide laid long, nailed at the joists, burnt through to the char in patches where sparks fell
  { k: 'ci_scorched_planks', title: 'Workshop planks scorched black in patches', kind: 'floor', paint() {
    const S = 128, im = mkI(S, WD, 1);
    for (let r = 0; r < 16; r++) { const w = fit(S, [48, 64, 40, 56], r * 5 + 1); let x = -Math.floor(hash(r, 1, 81) * 40);
      w.forEach((ww, n) => { const t = [0.7, 1.2, 1.7][Math.floor(hash(n, r, 81) * 3)];
        for (let j = 0; j < 8; j++) for (let i = 0; i < ww; i++) { let v = t + (j === 0 ? 0.9 : j === 7 ? -1.6 : 0) + (i === 0 ? -1 : 0); if (hash(Math.floor((i + n * 7) / 9), r * 8 + j, 82) < 0.1) v -= 0.5; P(im, x + i, r * 8 + j, idx(WD, v)); }
        x += ww; }); }
    // burn-through: whole stretches of a board charred, the ends ragged in steps, one gap burnt clean through to the dark under-floor
    for (const [r, x0, len, hole] of [[2, 18, 26, 0], [6, 80, 34, 1], [9, 36, 22, 0], [13, 100, 24, 1]]) for (let j = 0; j < 8; j++) for (let i = 0; i < len; i++) { const rag = hash(j, r, 83) * 4; if (i < rag || i > len - 1 - hash(j, r, 84) * 4) continue; const x = x0 + i, y = r * 8 + j;
      P(im, x, y, idx(BK, j === 0 ? 1.4 : j === 7 ? 0.2 : 0.6 + (i % 7 === 0 ? -0.4 : 0)));
      if (hole && j > 1 && j < 6 && i > len / 2 - 5 && i < len / 2 + 4 - (j % 2)) P(im, x, y, idx(DP, 0.3 + (j === 2 ? 0.5 : 0))); }
    return im;
  } },
  // 7. brick on edge: 8 x 4 bricks in running bond, soot-black, the kind a smelter floor is paved with
  { k: 'ci_brick_on_edge', title: 'Soot-black brick-on-edge paving, bold stack courses', kind: 'floor', paint() {
    const S = 64, im = mkI(S, EA, 1);
    brickWall(im, { R: EA, tones: [1, 2.2, 3.4], MR: AS, m: 2, rows: 16, bw: [8], off: (r) => (r % 2) * 4, seed: 91, lit: 1.3 });
    return im;
  } },
  // 8. slag setts: cast setts 16 x 8 in running bond, each a little domed (lit crown), the joints black with grit
  { k: 'ci_slag_setts', title: 'Cast slag setts in running bond', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DP, 1);
    brickWall(im, { R: DP, tones: [1.4, 2.4, 3.4], MR: EA, m: 0.6, rows: 8, bw: [16, 16, 16, 16, 24, 8], off: (r) => (r % 2) * 8 + (r % 4 > 1 ? 4 : 0), seed: 101, lit: 1.3, f: (i, j) => (j === 1 && i > 2 ? 0.4 : 0) });
    for (const [x, y] of [[20, 10], [90, 50], [50, 90], [110, 114]]) for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) P(im, x + i, y + j, idx(OB, 0.8 + (j === 0 ? 1 : 0)));
    return im;
  } },
];
