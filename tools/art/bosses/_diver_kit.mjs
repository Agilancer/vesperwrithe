// What comes loose about the Bell Diver: the crabs that have been given bells to wear, the three bells it hides under, the arm that comes up another drain, ink, bubbles, broken glass.
// Each is built and lit at every way up it is seen in: no bitmap is turned. Skipped by tools/bake_packs.mjs.
import { Img } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { V, frameOf, ell, cone, stage } from './_solid.mjs';
import { settle, noise } from './_figure.mjs';
import { bell, canons, curve, tentacle, num, mod, RED, GOLD, C5, CR } from './_diver.mjs';
import { ENV, ARMS as AR, BOSSES_2 as B2, FOLK } from '../palette.mjs';
const { sin, cos, PI, hypot, abs, min, max, floor, round, atan2 } = Math, rad = PI / 180;
const solid = (W, H, ox, oy, fill, o = {}) => { const Pic = stage(W, H, ox, oy), G = [], S = [], add = (name, solids, mat, q = {}) => { G.push({ name, solids, mat, eps: 0.4, ao: 0.4, cast: 0.16, ...q }); }, ring = (name, fr, R, h, q) => S.push((Q) => bell(Q, name, fr, R, h, q, { W, H, OX: ox, OY: oy })); fill(add, ring); if (!G.length) add('nil', [ell([0, 0, -400], [0.1, 0.1, 0.1], frameOf([0, 0, 0], 0, 0), 0)], () => ({ R: RED, v: 0, cuts: C5 })); const Q = new Pic().cast(G); for (const s of S) s(Q); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); settle(L); if (o.clip !== undefined) for (let k = o.clip * W; k < L.d.length; k++) L.d[k] = 0; if (o.post) o.post(L); L.outline(OUTLINE); if (o.clip !== undefined) for (let k = (o.clip + 1) * W; k < L.d.length; k++) L.d[k] = 0; return L; };
const put = (L, x, y, M, K) => M.forEach((l, j) => [...l].forEach((c, i) => { const X = round(x) + i, Y = round(y) + j; if (c !== '.' && X >= 0 && Y >= 0 && X < L.w && Y < L.h) L.d[Y * L.w + X] = num(K[c]); }));
const shell = (v0 = 0) => (q, n, v) => ({ R: RED, v: v + 0.1 + v0, cuts: C5 });
// a crab: o: its middle on the floor; up: how high the shell of it is; g: where its legs are (radians); claws
function crab(add, up, g, o = {}) {
  const f = frameOf([0, -up, 0], 40, o.over || 0), O = [], F = o.over ? -1 : 1; add('shell', [ell(f.at(0, 0, 0), [9, 5, 11], f, 0)], shell());
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = (i - 1) * 36 * rad, z = s * cos(a) * 8, x = sin(a) * 9 * 1.1, k = sin(g + i * 2.1 + (s > 0 ? 0 : 1.1)), r0 = [x * 0.7, -up + 1 * F, z], kn = [x * 1.5 + s * 2 * cos(a) + k * 2, -up - 5 * F - (F < 0 ? -9 : 0), z * 1.6], ft = F > 0 ? [x * 1.9 + s * 4 * cos(a) + cos(g + i * 2.1 + (s > 0 ? 0 : 1.1)) * 4, -max(0, k) * 5, z * 2] : [x * 2.6 + k * 3, -up - 4 - 3 * k, z * 1.2]; if (F < 0) { if (s < 0 && i === 1) continue; const k2 = [x * 1.9 + k * 2, -up - 12 - 2 * k, z * 0.9]; O.push(cone([x * 0.8, -up - 2, z * 0.6], k2, 1.9, 1.6, 0), cone(k2, ft, 1.6, 0.8, 0)); continue; } O.push(cone(r0, kn, 1.9, 1.7, 0), cone(kn, ft, 1.7, 0.9, 0)); }
  add('legs', O, shell(0.06), { eps: 0.35, selfSeam: 1.4 }); const c = o.claw ?? 0; add('claws', [cone([9, -up, 7], [15, -up - 4 - c, 8], 1.8, 2, 0), ell([17, -up - 7 - c, 8], [3.2, 4.4, 2.6], frameOf([0, 0, 0], 0, 20), 0), cone([9, -up, -6], [17, -up - 3 - c, -6], 1.6, 1.8, 0), ell([19, -up - 6 - c, -6], [2.8, 4, 2.4], frameOf([0, 0, 0], 0, 20), 0)], shell(0.16), { eps: 0.35 });
}
const EYE = ['k.k', 'yky'], EK = { k: B2.ink[0], y: GOLD[4] };
export function kit(pk) {
  // ---- a crab with a bell on; it goes along sideways, as they do. crabPeep: it has stopped, and lifted the edge to see where it has got to. crabOver: on its back
  for (let i = 0; i < 4; i++) pk.put('crab_' + i, solid(60, 48, 30, 40, (add, ring) => { const u = i / 4 * 2 * PI, y = 7 + abs(sin(u)) * 1.4; crab(add, y, u, {}); const f = frameOf([-1, -y - 1, 0], 30, 4 * sin(u), [0, 0, 0], 5 * cos(u)); canons(add, 'c', f, 17, 0.42); ring('b', f, 12, 18, { sd: 5, gold: 1 }); }, { clip: 41 }), 30, 40, 'crab');
  for (let i = 0; i < 2; i++) pk.put('crabPeep_' + i, solid(60, 48, 30, 40, (add, ring) => { crab(add, 7, i, { claw: 2 }); const f = frameOf([-3, -11 - i, 0], 30, -26 - i * 3); canons(add, 'c', f, 17, 0.42); ring('b', f, 12, 18, { sd: 5, gold: 1 }); }, { clip: 41, post: (L) => put(L, 37, 28 - i, EYE, EK) }), 30, 40, 'crab');
  for (let i = 0; i < 2; i++) pk.put('crabOver_' + i, solid(60, 48, 30, 40, (add, ring) => { crab(add, 14, i * 2.6, { over: 180, claw: 2 + i }); const f = frameOf([0, -15, 0], 30, 176 + i * 6); ring('b', f, 12, 16, { sd: 5, gold: 1 }); }, { clip: 41 }), 30, 40, 'crab');
  // ---- the three bells it goes under: standing; rung (knocked over a little, either way); knocked off, and lying
  const cup = (a, h = 0) => solid(120, 96, 60, 84, (add, ring) => { const f = frameOf([a > 0 ? 30 - 30 * cos(a * rad) : -30 + 30 * cos(a * rad), -h - 30 * abs(sin(a * rad)), 0], 26, a); canons(add, 'c', f, 56, 1.06); ring('b', f, 30, 57, { sd: 14, green: 0.7 }); }, { clip: 85 }); pk.put('cup', cup(0), 60, 84, 'cups'); pk.put('cup_l', cup(-5), 60, 84, 'cups'); pk.put('cup_r', cup(5), 60, 84, 'cups');
  for (let i = 0; i < 4; i++) pk.put('cupFly_' + i, solid(140, 140, 70, 70, (add, ring) => { const f = frameOf([0, 0, 0], 26, -60 - i * 90); const g = frameOf(f.at(0, -28, 0), 26, -60 - i * 90); canons(add, 'c', g, 56, 1.06); ring('b', g, 30, 57, { sd: 14, green: 0.7 }); }), 70, 70, 'cups');
  pk.put('cupDown', solid(130, 80, 60, 70, (add, ring) => { const f = frameOf([-28, -27, 0], 24, 97); canons(add, 'c', f, 56, 1.06); ring('b', f, 30, 57, { sd: 14, green: 0.7 }); }, { clip: 71 }), 60, 70, 'cups');
  // ---- a tip of an arm out from under the right one
  for (let i = 0; i < 3; i++) pk.put('tip_' + i, solid(52, 30, 8, 24, (add) => { const P = curve([-4, -3, 6], [14 + i * 5, -4 - (i === 2 ? 4 : 0), 8], [1, 0, 0], [1, i ? -0.5 : 0, 0], 0.3 + i * 0.2, [0.2, -1, 0.2]); tentacle(add, 't', P, 4.4, V.unit([0.1, -1, 0.3]), { sd: 2 }); }, { clip: 25 }), 8, 24, 'cups');
  // ---- the arm that comes up another drain: how high the end of it is, how it leans, how far it is curled
  [[22, 2, 0.2], [66, 6, 0.3], [100, 4, 0.5], [94, -8, 0.9], [96, 8, 1.1], [58, 4, 1.1], [24, 2, 0.8]].forEach(([h, l, c], i) => pk.put('up_' + i, solid(100, 140, 50, 128, (add) => { const s = V.unit([1, -0.1, 0.25]), P = curve([0, 14, 0], [l, -h, 0], [-0.2, -1, 0], [l * 0.06, -1, 0], c, [1, 0, 0.1]); tentacle(add, 't', P, 12.5, s, { sd: 3 }); }, { clip: 129 }), 50, 128, 'drain'));
  // ---- bubbles over a drain; ink; glass
  const BUB = [['.o.', 'o.w', '.o.'], ['.oo.', 'o.wo', 'o..o', '.oo.'], ['.ooo.', 'o..wo', 'o...o', 'o...o', '.ooo.'], ['o...o', '.....', '..o..', '.....', 'o...o']], BK = { o: B2.blind[3], w: B2.blind[4] }; BUB.forEach((M, i) => { const I = new Img(7, 7); put(I, 1, 1, M, BK); pk.put('bub_' + i, I, 3, 3, 'bits'); });
  const GL = [['.w.', 'wo.', 'o..'], ['ww.', '.oo'], ['w..', 'ow.', '.o.'], ['wo', 'o.']], GK = { w: B2.blind[4], o: B2.blind[2] }; GL.forEach((M, i) => { const I = new Img(5, 5); put(I, 1, 1, M, GK); pk.put('glass_' + i, I, 2, 2, 'bits'); });
  // ink: it is let go all at once, hangs, and comes to pieces from the inside
  { const S = [B2.ink[0], B2.nightcoat[0], B2.nightcoat[1], B2.nightcoat[2]], N = 7, W2 = 220, H2 = 190; for (let i = 0; i < N; i++) { const I = new Img(W2, H2), k = [0.4, 0.8, 1, 1.06, 1.1, 1.14, 1.18][i], thin = [0, 0, 0, 0.1, 0.32, 0.54, 0.74][i], B = []; for (let j = 0; j < 17; j++) { const a = j * 2.4, r = 58 * Math.sqrt(j / 17) * k; B.push([110 + cos(a) * r * 1.35, 112 + sin(a) * r - i * 2, (24 - j * 0.5) * (0.6 + 0.4 * k)]); } for (let j = 0; j < 7; j++) B.push([110 + (j - 3) * 19 * min(1, k), 163 - (j % 2) * 3, (25 - Math.abs(j - 3) * 2.4) * (0.5 + 0.5 * min(1, k))]);   // (it stands on the floor: nothing of him under its hem)
     
      // (one body of it, and not so many balls: every lump of it pulls at the ones beside it, and it is stirred)
      for (let y = 0; y < 172; y++) for (let x = 0; x < W2; x++) { const wx = x + (noise(x * 0.05 + i * 0.3, y * 0.05, 3) - 0.5) * 26, wy = y + (noise(x * 0.05 + 40, y * 0.05 + i * 0.3, 6) - 0.5) * 26; let f = 0, up = 0; for (const [bx, by, br] of B) { const q = max(0, 1 - ((wx - bx) ** 2 + (wy - by) ** 2) / (br * br * 2.1)), g = q * q; f += g; up += g * ((by - wy) + (bx - wx) * 0.5) / br; } if (f < 0.34) continue; const n = noise(x * 0.06 + i * 0.5, y * 0.06, 9) * 0.7 + noise(x * 0.15, y * 0.15 + i, 5) * 0.3; if (n < thin + (f < 0.5 ? 0.1 : 0)) continue;
        const l = up / f * 0.55 + 0.3 + (noise(x * 0.045 + 9, y * 0.09 + i * 0.4, 12) - 0.5) * 0.7 - min(0.3, f * 0.08); I.d[y * W2 + x] = num(S[l > 0.62 ? 3 : l > 0.42 ? 2 : l > 0.2 ? 1 : 0]); }
      const o = new Uint8Array(W2 * H2); for (let r = 0; r < 2; r++) for (let y = 1; y < H2 - 1; y++) for (let x = 1; x < W2 - 1; x++) { const q = y * W2 + x; if (!I.d[q]) continue; let c = 0; for (const e of [-1, 1, -W2, W2, -W2 - 1, W2 + 1, 1 - W2, W2 - 1]) if (I.d[q + e]) c++; if (c < 3) I.d[q] = 0; } void o; pk.put('ink_' + i, I, 110, 170, 'ink'); } }
  // the suit's own lead heart and small bells, thrown off at the end of the first half: a bell on its side, going round
  for (let i = 0; i < 4; i++) pk.put('chime_' + i, solid(28, 28, 14, 14, (add, ring) => { const f = frameOf([0, 0, 0], 30, i * 90 + 20); ring('b', frameOf(f.at(0, -5, 0), 30, i * 90 + 20), 6.4, 11, { sd: 4, gold: 1 }); }), 14, 14, 'bits');
  void mod; void CR; void floor; void min; void atan2; void ENV; void AR; void FOLK;
}
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
