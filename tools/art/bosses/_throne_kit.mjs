// What comes loose about the Throne Without a King: crowns (bowled along the floor on their edge, tumbling, and stood on the floor), the carpet it rolls out for him, and what is
// left of a king when he has gone. Each is built and lit at every way up it is seen in: no bitmap is turned. Skipped by tools/bake_packs.mjs.
import { Img } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { V, frameOf, ell, cone, stage } from './_solid.mjs';
import { settle } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';
import { GOLD, VELVET, SILVER, SOUL, CG, CP, CS, CROWNS, CRC, crownRing, stamp, num } from './_throne.mjs';
import { ENV } from '../palette.mjs';
const { sin, cos, PI, hypot, abs, min, max, floor, atan2 } = Math, mod = (a, n) => ((a % n) + n) % n;
const solid = (W, H, ox, oy, fill) => { const Pic = stage(W, H, ox, oy), G = [], add = (name, solids, R, cuts, o = {}) => { G.push({ name, solids, eps: 0.4, ao: 0.4, cast: 0.16, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + (o.dv || 0), cuts })) }); }; fill(add); const Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); settle(L); L.outline(OUTLINE); return L; };
export const CARPET = 20;   // half as wide as it is laid, out to the eye and in
const LEAN = 0.26;
export function kit(pk) {
  // a crown on its edge, seen a little from before: a hoop with points on it, eight ways round. It is the ninth king's, and the best of them
  for (let i = 0; i < 8; i++) { const a = (i / 8) * (PI / 4) * 1, A = V.unit([0.5, -0.16, 0.86]), X = V.unit(V.cross([0, 1, 0], A)), Y = V.cross(A, X), at = (t, q, h) => V.add(V.add(V.add([0, 0, 0], X, cos(t) * q), Y, sin(t) * q), A, h), R = 9.6;
    pk.put('ring_' + i, solid(44, 40, 22, 20, (add) => { const O = [], J = []; for (let k = 0; k < 16; k++) { const t = k / 16 * 2 * PI + a, u = (k + 1) / 16 * 2 * PI + a; O.push(cone(at(t, R, -3), at(u, R, -3), 1.7, 1.7, 0.2), cone(at(t, R, 1), at(u, R, 1), 1.7, 1.7, 0.2)); if (k % 2 === 0) { O.push(cone(at(t, R + 0.4, 2), at(t, R + 1.8, 8), 2, 0.8, 0.5)); J.push(ell(at(t, R + 2, 8.6), [1.3, 1.3, 1.3], frameOf([0, 0, 0]), 0)); } } add('ring', O, GOLD, CG, { dv: 0.24 }); add('pearls', J, SILVER, CS, { dv: 0.3 }); }), 22, 20, 'crown'); }
  // three of them tumbling, four ways up each
  for (const k of [0, 1, 2]) for (let i = 0; i < 4; i++) { const fr = frameOf([0, 0, 0], 20, 30 + i * 90, [0, 0, 0], 16); pk.put(`tum_${k}_${i}`, solid(40, 40, 20, 20, (add) => add('ring', crownRing(fr, fr.at(0, -3, 0), k, 7.6), k === 2 ? SILVER : GOLD, k === 2 ? CS : CG, { dv: 0.08 })), 20, 20, 'crown'); }
  CROWNS.forEach((M, i) => { const I = new Img(28, 22); stamp(I, 4, 20 - M.length, M, CRC); I.outline(OUTLINE); pk.put('cr_' + i, I, 13, 20, 'crown'); });

  // ---- the carpet. One pattern, 32 px to the repeat: a gold edge, a dark line, and lozenges down the middle
  const stuff = (s, x, v) => { const w = min(s.v, 1 - s.v) * CARPET * 2, m = mod(x, 16) - 8, d = abs(m) * 0.9 + abs(s.v - 0.5) * CARPET * 2 * 0.8; if (s.in) return { R: VELVET, v: v - 0.36, cuts: CP }; if (w < 5) return { R: GOLD, v: v + (mod(x, 4) < 1.4 ? -0.24 : 0.04), cuts: CG }; if (w < 8) return { R: VELVET, v, i: 0, fix: 1 }; if (d < 6) return { R: GOLD, v: v + (d < 2.6 ? 0.1 : -0.12), cuts: CG }; return { R: VELVET, v: v - 0.02, cuts: CP }; };
  const cloth = (W, H, ox, oy, P, x0, U = 32) => { const Q = new (stage(W, H, ox, oy))(); Q.cast([]); const D = []; for (let a = 0; a <= U; a++) { const [x, y] = P(a / U), c = []; for (let b = 0; b <= 10; b++) { const z = (b / 10 - 0.5) * 2 * CARPET; c.push([x, y - CARPET * LEAN - 1 + z * LEAN, z]); } D.push(c); } let len = 0; const S = D.map((c, i) => (i ? (len += hypot(c[0][0] - D[i - 1][0][0], c[0][1] - D[i - 1][0][1])) : 0)); sheet(Q, 'carpet', D, (s, v) => stuff(s, x0 + S[min(U, floor(s.u * U))], v), { W, H, OX: ox, OY: oy, ao: 0.2, selfSeam: 6, flip: 1 }); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); settle(L); return L; };
  const lined = (L, ends) => { L.outline(OUTLINE); void ends; return L; };
  // (a length of it on the floor: its two ends are left open, so that the next one meets it)
  { const L = lined(cloth(64, 24, 16, 18, (t) => [t * 48 - 8, 0], 8)), I = L.crop(16, 0, 32, 24); pk.put('run', I, 0, 18, 'carpet'); }
  // (a ripple going along under it)
  for (let i = 0; i < 2; i++) { const h = [9, 13][i], L = lined(cloth(64, 40, 16, 34, (t) => { const x = t * 48 - 8, k = x > 0 && x < 32 ? sin(x / 32 * PI) ** 2 : 0; return [x, -h * k]; }, 8, 48)), I = L.crop(16, 0, 32, 40); pk.put('wave_' + i, I, 0, 34, 'carpet'); }
  // (out of the seat, over the edge of it, and down: from [0, -24] to the floor at 46)
  for (let i = 0; i < 2; i++) pk.put('spill_' + i, lined(cloth(84, 60, 16, 52, (t) => { const u = min(1, t * 1.02), x = -10 + 62 * u, y = -24 * (u < 0.2 ? 1 + sin(u * 5 * PI) * 0.06 : 0.5 + 0.5 * cos(min(1, (u - 0.2) / 0.72) * PI)) + (i ? 2.4 * sin(u * PI * 2) : 0); return [x, min(0, y)]; }, 0, 48)), 16, 52, 'carpet');
  // the end of it when it lies flat, with a fringe
  { const L = cloth(40, 24, 10, 18, (t) => [t * 18 - 8, 0], 8); for (let y = 8; y < 18; y += 2) { const x = 10 + 10; if (L.d[y * 40 + x - 1]) for (let q = 0; q < 4; q++) L.d[y * 40 + x + q] = num(GOLD[q < 2 ? 3 : 2]); } L.outline(OUTLINE); pk.put('hem', L.crop(10, 0, 30, 24), 0, 18, 'carpet'); }
  // the roll of it, going away from him, and getting less
  for (const [k, r] of [12, 9, 6].entries()) for (let i = 0; i < 4; i++) { const a0 = i * PI / 2, c = [0, -r, 0]; pk.put(`roll_${k}_${i}`, solid(44, 44, 22, 36, (add) => add('roll', [cone(V.add(c, [0, -CARPET * LEAN, -CARPET]), V.add(c, [0, CARPET * LEAN * 0.4, CARPET]), r, r, 0)], VELVET, CP, { mat: (q, n, v) => { const z = q[2], x = q[0], y = q[1] - (c[1] + z * LEAN * 0.7), d = hypot(x, y), a = atan2(y, x); if (z > CARPET - 0.6 || n[2] > 0.8) { const s = mod(d + (a - a0) / (2 * PI) * 4, 4); return s < 1.3 ? { R: GOLD, v, i: 3, fix: 1 } : { R: VELVET, v, i: s < 2.6 ? 2 : 1, fix: 1 }; } const w = CARPET - abs(z); if (w < 5) return { R: GOLD, v, cuts: CG }; if (w < 8) return { R: VELVET, v, i: 0, fix: 1 }; return { R: VELVET, v: v + (mod(a + a0, PI / 2) < 0.5 ? 0.24 : 0), cuts: CP }; } })), 22, 36, 'carpet'); }

  // ---- what the floor gives up when all of it comes down at once: a low roll of dust going away from it along the flags (to the right; the fight turns it over for the other side)
  { const D = ENV.hall, T = [D[4], D[5], D[6]], L = [[2, 7, 0.2], [12, 13, 0.5], [24, 9, 0.1], [35, 14, 0.9], [48, 8, 0.35], [58, 10, 0.7], [70, 5, 0.2], [18, 6, 1], [30, 5, 0.6], [43, 6, 0.8]], W = 116, H = 44; for (let i = 0; i < 6; i++) { const I = new Img(W, H), go = [0.62, 0.95, 1.16, 1.32, 1.43, 1.5][i], big = [0.86, 1.1, 1.06, 0.9, 0.66, 0.4][i], Z = new Float32Array(W * H).fill(-99);
    for (const [j, [x, r, h]] of L.entries()) { const cx = x * go + 6, rr = r * big * 1, cy = H - 1 - rr * 0.6 - (j > 6 ? 11 + i * 2.6 : 0) - i * h * 1.8; for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) { const u = (px + 0.5 - cx) / rr, v = (py + 0.5 - cy) / (rr * 0.66), w = Math.atan2(v, u), d = (u * u + v * v) * (1 + 0.2 * sin(w * 5 + j * 2.1 + i * 0.6) + 0.1 * sin(w * 9 + j)); if (d > 1 || (i > 0 && hypot(u + 0.7 - h * 0.5, v - 0.7) < [0, 0.46, 0.78, 1, 1.18, 1.32][i] + 0.12 * sin(w * 7 + j))) continue; const z = Math.sqrt(max(0, 1 - d)) * rr + j * 0.6, k = py * W + px; if (z < Z[k]) continue; Z[k] = z; const n = -u * 0.45 - v * 0.85; I.d[k] = num(T[n > 0.74 && i < 4 ? 2 : n > 0.02 ? 1 : 0]); } }
    for (let k = 0; k < W * H; k++) { let n = 0; for (const q of [-1, 1, W, -W, W + 1, W - 1, 1 - W, -1 - W]) if (I.d[k + q]) n++; if (I.d[k] && n < 2) I.d[k] = 0; }   // (no crumbs of one)
    settle(I); pk.put('gust_' + i, I, 6, H - 1, 'dust'); } }

  // ---- what is left in the air where a king was: curls of it, four sizes
  const K = { a: SOUL[1], b: SOUL[2], c: SOUL[3], d: SOUL[4], e: SOUL[5] }; [['..bcc..', '.bdddc.', 'bdeedcb', 'bcddcb.', '.bccb..'], ['..bc.', '.bddb', 'bdedb', '.bcb.'], ['.bc.', 'bdcb', '.cb.'], ['bc', 'cb']].forEach((P, i) => { const I = new Img(P[0].length, P.length); P.forEach((l, y) => [...l].forEach((c, x) => { if (K[c]) I.px(x, y, num(K[c])); })); pk.put('wisp_' + i, I, P[0].length >> 1, P.length >> 1, 'wisp'); });
  void max;
}
