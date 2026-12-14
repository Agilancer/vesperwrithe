// Bellmourn surfaces, part D: eight floors (seen from above, light from the upper right).
//  cartrut_cobbles (256) | market_earth_straw | flag_doorstep_path | smithy_flags_ash | inn_plank_boots | herringbone_brick_yard | gravel_weeds | nave_tiles_aisle
import { mkI, P, G, rect, field, idx, hash, lift, line, blot, stone, runs, split, ST2, WO, HA, EAR, DE, IRN, GRS, LEF, BK, E, MO } from './_surfaces_kit.mjs';
const WT = E.water;

// rows of irregular stones: heights from hs, widths from ws; each stone calls paint(x, y, w, h, r, n)
function rows(S, hs, ws, seed, paint) {
  let y = 0; runs(S, hs, seed, 8).forEach((h, r) => { let x = -Math.floor(hash(r, 9, seed) * S); runs(S, ws, seed + 5 + r * 3, 7).forEach((w, n) => { paint(x, y, w, h, r, n); x += w; }); y += h; });
}

export const PART_D = [
  // 16. the street: round cobbles in loose rows, two cart ruts running along it where the stones are worn flat and the joints filled with mud, a pale crown between them
  { k: 'cartrut_cobbles', title: 'Cart-rut cobbles, worn crown and mud-filled ruts', kind: 'floor', paint() {
    const S = 256, im = mkI(S, EAR, 1), F = field(151, S, 8, 5), rutY = (x) => 0;
    const ruts = [[70, 24], [142, 24]], inRut = (x, y) => { for (const [c, w] of ruts) { const cy = c + Math.sin((x / S) * 6.2832 * 2 + c) * 3; if (Math.abs(y - cy) < w / 2) return Math.abs(y - cy) < w / 2 - 3 ? 2 : 1; } return 0; };
    rows(S, [10, 11, 12], [9, 11, 13, 10], 3, (x, y, w, h, r, n) => {
      const cx = x + w / 2, cy = y + h / 2, rut = inRut(cx, cy), hh = hash(r, n, 6);
      const crown = cy > 100 && cy < 130 ? 0.7 : 0; // the pale crown between the ruts
      const hue = hash(r, n, 22), R = hue < 0.55 ? ST2 : hue < 0.82 ? HA : EAR, b = (R === ST2 ? 3.9 : R === HA ? 3.9 : 4.6) + (hh - 0.5) * 1.2 + crown - (rut === 2 ? 1.1 : rut === 1 ? 0.5 : 0);
      stone(im, x + 1, y + 1, w - 1, h - 1, R, b, { cut: 2, f: (i, j) => (F(x + i, y + j) > 0.5 ? 0.5 : 0) });
      if (rut === 2) for (let i = 2; i < w - 2; i++) lift(im, x + i, y + 2, 0.8); // worn flat and bright on its crown
    });
    // mud in the ruts: a dark brown wash running along the joints
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inRut(x, y) >= 1 && G(im, x, y) === EAR[1]) P(im, x, y, inRut(x, y) === 2 ? WO[2] : EAR[3]);
    for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 4) * S), y = Math.floor(hash(k, 2, 4) * S); for (let i = 0; i < 4; i++) { P(im, x + i, y, WO[4]); } }
    return im;
  } },
  // 17. the market floor: packed earth trodden hard, hoof and boot dents, wheel track, straw trodden in, a squashed cabbage leaf, pebbles
  { k: 'market_earth_straw', title: 'Packed market earth with trodden straw', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EAR, 3), F = field(161, S, 8, 5), G2 = field(163, S, 7, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y), g = G2(x, y); P(im, x, y, idx(EAR, 3.4 + (f > 0.4 ? 0.9 : f < -0.4 ? -0.9 : 0) + (g > 0.62 ? 0.6 : 0))); }
    // a wheel track: two dark parallel lines wobbling across
    for (const off of [0, 11]) for (let x = 0; x < S; x++) { const y = 40 + off + Math.round(Math.sin((x / S) * 6.2832) * 4); P(im, x, y, idx(EAR, 1.6)); P(im, x, y + 1, idx(EAR, 2.4)); P(im, x, y - 1, idx(EAR, 4.6)); }
    // boot and hoof dents: a hard oval, dark on the west and top, lit on the east
    for (let k = 0; k < 9; k++) { const cx = Math.floor(hash(k, 1, 7) * S), cy = Math.floor(hash(k, 2, 7) * S), rx = 4 + Math.floor(hash(k, 3, 7) * 3), ry = 3;
      blot(im, cx, cy, rx, ry, k, (x, y, e, dx, dy) => { P(im, x, y, idx(EAR, 2.4 + (dx > rx * 0.3 ? 1.6 : dy < -1 ? -0.3 : 0))); }, 0.1); }
    // straw: strokes 5 to 9 px at whatever angle, two tones
    for (let k = 0; k < 34; k++) { const x = Math.floor(hash(k, 4, 7) * S), y = Math.floor(hash(k, 5, 7) * S), a = hash(k, 6, 7) * 3.14159, l = 5 + Math.floor(hash(k, 7, 7) * 5); line(im, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l * 0.5, hash(k, 8, 7) < 0.5 ? WO[4] : WO[3]); if (hash(k, 9, 7) < 0.4) line(im, x + 1, y + 1, x + 1 + Math.cos(a) * l * 0.6, y + 1 + Math.sin(a) * l * 0.3, WO[2]); }
    for (let k = 0; k < 8; k++) { const x = Math.floor(hash(k, 1, 9) * S), y = Math.floor(hash(k, 2, 9) * S); rect(im, x, y, 3, 2, (i, j) => ST2[j === 0 ? 4 : 2]); P(im, x + 3, y + 1, EAR[0]); }
    return im;
  } },
  // 18. a doorstep path: big flags, tight joints, each dished by feet, moss in the joints, one cracked across, a worn pale line down the middle of the traffic
  { k: 'flag_doorstep_path', title: 'Worn flagstone path, mossed joints', kind: 'floor', paint() {
    const S = 128, im = mkI(S, ST2, 1), F = field(171, S, 6, 4);
    rows(S, [30, 34, 28, 36], [32, 40, 48, 36], 5, (x, y, w, h, r, n) => { const hh = hash(r, n, 3);
      stone(im, x + 1, y + 1, w - 1, h - 1, hash(r, n, 12) < 0.15 ? HA : ST2, 4.3 + (hh - 0.5) * 1.3, { cut: 1, f: (i, j) => (F(x + i, y + j) > 0.45 ? -0.7 : F(x + i, y + j) < -0.45 ? 0.6 : 0) });
      if (hh > 0.72) { let cx = x + w * 0.3, cy = y + 3; for (let k = 0; k < h - 6; k++) { P(im, cx, cy, ST2[1]); cx += (hash(k, n, 4) - 0.5) * 2; cy += 1; } } // a crack across the flag
    });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (G(im, x, y) === ST2[1] && F(x, y) > 0.1) P(im, x, y, idx(GRS, 2 + (hash(x >> 2, y >> 2, 2) < 0.4 ? 0.8 : 0))); // moss where the joints stay damp
    return im;
  } },
  // 19. the smithy yard: dark sooted flags, ash and clinker drifted into the joints, hammer-scale flecks, a quench splash with a still skin of water
  { k: 'smithy_flags_ash', title: 'Sooted smithy flags with ash and hammer scale', kind: 'floor', paint() {
    const S = 128, im = mkI(S, DE, 1), F = field(181, S, 6, 4);
    rows(S, [30, 34, 32, 32], [30, 38, 44, 34], 11, (x, y, w, h, r, n) => { const hh = hash(r, n, 3);
      stone(im, x + 1, y + 1, w - 1, h - 1, ST2, 2.9 + (hh - 0.5) * 1.1 - (F(x, y) > 0.3 ? 0.6 : 0), { cut: 1, f: (i, j) => (F(x + i, y + j) < -0.45 ? 0.5 : 0) });
    });
    // ash: pale grey drifts in whole bands, thicker toward the hearth side
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x * 1, y) + F(x + 40, y + 20) * 0.5; if (f > 0.6) P(im, x, y, idx(ST2, f > 0.9 ? 4.6 : 3.8)); else if (f > 0.5 && G(im, x, y) === ST2[1]) P(im, x, y, ST2[3]); }
    // hammer scale: small blue-black flakes where iron was struck, in a spray
    for (let k = 0; k < 16; k++) { const x = 16 + Math.floor(hash(k, 1, 5) * 48), y = 20 + Math.floor(hash(k, 2, 5) * 40); rect(im, x, y, 3, 2, (i, j) => IRN[j === 0 ? 3 : 1]); P(im, x + 1, y, IRN[4]); }
    // the quench splash: a dark oval of water with its lit rim, flat and level
    blot(im, 92, 96, 11, 5, 3, (x, y, e, dx, dy) => P(im, x, y, e > 0.8 ? WT[0] : WT[1]), 0.12);
    for (let i = -4; i < 5; i++) P(im, 92 + i, 93, WT[2]);
    return im;
  } },
  // 20. inn floor: oak boards running east to west, butt joints staggered over joists, a pale path worn by boots, an ale stain, pegs and knots
  { k: 'inn_plank_boots', title: 'Oak inn floor worn pale by boots', kind: 'floor', paint() {
    const S = 128, BH = 8, im = mkI(S, WO, 2), F = field(191, S, 6, 4);
    for (let r = 0; r < S / BH; r++) { let x = -Math.floor(hash(r, 3, 17) * S); runs(S, [48, 64, 40, 56], 17 + r * 5, 12).forEach((w, n) => { const hh = hash(r, n, 4), worn = Math.abs(r * BH + 4 - 52) < 14 ? 1 : 0;
      for (let j = 0; j < BH; j++) for (let i = 0; i < w; i++) { const g = hash(((x + i) / (7 + j)) | 0, r * 8 + j, 8); let t = 2.4 + (hh - 0.5) * 1.1 + (g < 0.2 ? -0.6 : g > 0.9 ? 0.5 : 0) + (j === 1 ? 0.5 : 0) - (j === BH - 1 ? 1.3 : 0) - (j === 0 ? 0.8 : 0) + worn * 0.9;
        if (i === w - 1) t = 0.4; P(im, x + i, r * BH + j, idx(WO, t)); }
      P(im, x + 4, r * BH + 3, WO[1]); P(im, x + 5, r * BH + 3, WO[1]); P(im, x + w - 5, r * BH + 3, WO[1]); P(im, x + w - 4, r * BH + 3, WO[4]); // pegs near each end
      x += w; }); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x, y) > 0.7 && G(im, x, y) !== WO[0]) lift(im, x, y, -1.1); // an old ale stain, soaked dark
    return im;
  } },
  // 21. brick yard in 90 degree herringbone: 16 x 8 bricks, each fired a slightly different red, lime-grey joints, moss in the joints and a worn path
  { k: 'herringbone_brick_yard', title: 'Herringbone brick yard paving', kind: 'floor', paint() {
    const S = 128, u = 8, im = mkI(S, HA, 3), F = field(201, S, 6, 4), N = S / u;
    const own = (a, b) => { const e = (((a - b) % 4) + 4) % 4; return e === 0 ? ['H', a, b] : e === 1 ? ['H', a - 1, b] : e === 3 ? ['V', a, b] : ['V', a, b - 1]; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = Math.floor(x / u), b = Math.floor(y / u), [t, aa, bb] = own(a, b), ax = (((aa % N) + N) % N) * u, ay = (((bb % N) + N) % N) * u, w = t === 'H' ? 2 * u : u, h = t === 'H' ? u : 2 * u;
      const lx = (((x - ax) % S) + S) % S, ly = (((y - ay) % S) + S) % S, hh = hash(((aa % N) + N) % N, ((bb % N) + N) % N, t === 'H' ? 5 : 6);
      let c; if (lx === w - 1 || ly === h - 1) c = idx(HA, 2.8 + (hh < 0.3 ? 0.8 : 0)); else { let q = 4 + (hh - 0.5) * 1.6; if (ly === 0) q += 1; else if (ly === 1) q += 0.4; if (lx === w - 2) q += 0.8; if (lx === 0) q -= 0.5; if (ly === h - 2) q -= 0.6; if (F(x, y) > 0.55) q += 0.6; c = idx(EAR, q); } P(im, x, y, c); }
    // moss creeping along the damp joints
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x + 31, y + 17) > 0.55 && G(im, x, y) === HA[2]) P(im, x, y, idx(GRS, 2.4));
    return im;
  } },
  // 22. a gravel track with weeds seeding up: chips of flint and limestone in whole stones, a tuft of grass and dock here and there, a worn bare line
  { k: 'gravel_weeds', title: 'Gravel track with weeds seeding through', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EAR, 3), F = field(211, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EAR, 2.6 + (F(x, y) > 0.6 ? 0.7 : F(x, y) < -0.6 ? -0.7 : 0)));
    for (let k = 0; k < 340; k++) { const x = Math.floor(hash(k, 1, 3) * S), y = Math.floor(hash(k, 2, 3) * S), w = 2 + Math.floor(hash(k, 3, 3) * 3), h = 2 + (hash(k, 4, 3) < 0.4 ? 1 : 0), t = hash(k, 5, 3), R = t < 0.45 ? ST2 : t < 0.8 ? HA : EAR, b = R === ST2 ? 3.8 : R === HA ? 4 : 5;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1) && w > 2) continue; P(im, x + i, y + j, idx(R, b + (j === 0 ? 1 : j === h - 1 ? -1.4 : 0) + (i === w - 1 ? 0.5 : 0))); } }
    // weed tufts: a fan of blades 4 to 8 px, each blade a run, the lit ones to the east
    for (let k = 0; k < 9; k++) { const cx = 8 + Math.floor(hash(k, 1, 6) * 112), cy = 8 + Math.floor(hash(k, 2, 6) * 112), n = 5 + Math.floor(hash(k, 3, 6) * 3);
      for (let b = 0; b < n; b++) { const a = -2.6 + (b / (n - 1)) * 2.1 + (hash(k, b, 8) - 0.5) * 0.3, l = 4 + Math.floor(hash(k, b, 9) * 5); for (let s = 0; s <= l; s++) P(im, cx + Math.cos(a) * s, cy + Math.sin(a) * s * 0.9, idx(GRS, 2.2 + (Math.cos(a) > 0.2 ? 1.1 : 0) + (s === l ? 0.8 : 0) - (s < 2 ? 1 : 0))); }
      rect(im, cx - 1, cy, 3, 2, GRS[1]); }
    return im;
  } },
  // 23. the cathedral floor: 32 px tiles in two creams, a dark lozenge at each four-corner, a wide aisle down the middle worn pale and cracked
  { k: 'nave_tiles_aisle', title: 'Nave tiles in two creams, worn aisle', kind: 'floor', paint() {
    const S = 128, Q = 32, im = mkI(S, HA, 6), F = field(221, S, 6, 4);
    for (let qy = 0; qy < 4; qy++) for (let qx = 0; qx < 4; qx++) { const cream = (qx + qy) % 2 === 0, x0 = qx * Q, y0 = qy * Q, worn = qy === 1 || qy === 2, hh = hash(qx, qy, 6);
      for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { let t = cream ? (worn ? 6.4 : 6.8) : (worn ? 5.8 : 5); t += (hh - 0.5) * 0.6; if (j === 0) t -= 1.6; else if (j === 1) t += 0.6; if (i === 0) t -= 1; if (i === Q - 1) t += 0.4; if (j === Q - 1) t -= 0.6; if (worn && (j < 2 || i < 1)) t += 0.8; P(im, x0 + i, y0 + j, idx(HA, t)); }
      if (hh > 0.7) { let cx = x0 + 6 + Math.floor(hh * 10), cy = y0 + 5; for (let k = 0; k < 18; k++) { P(im, cx, cy, HA[2]); cx += Math.round((hash(k, qx * 4 + qy, 3) - 0.5) * 2); cy += 1; } } }
    // lozenges at the corners: a dark diamond with a lit upper-right edge
    for (let qy = 0; qy < 4; qy++) for (let qx = 0; qx < 4; qx++) { const cx = qx * Q, cy = qy * Q; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.abs(i) + Math.abs(j); if (d > 4) continue; P(im, cx + i, cy + j, d === 4 ? (i + (-j) > 2 ? HA[5] : HA[1]) : idx(HA, 1.6 + (d === 3 && i - j > 1 ? 1 : 0))); } }
    return im;
  } },
];
