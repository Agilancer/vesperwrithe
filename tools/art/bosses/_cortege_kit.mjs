// What comes loose about The Last Procession: the censer on its chain (sixteen ways round), the lid of the bier gone end over end and lying where he lies on it, his crown
// (four ways up) and his sceptre when they are knocked away, coals out of the censer, and stubs of wax. Each is built and lit at every way up it is seen in: no bitmap is
// turned. Skipped by tools/bake_packs.mjs.
import { Img, C } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { V, frameOf, ell, cone, stage } from './_solid.mjs';
import { settle } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';
import { GOLD, BRASS, FIRE, INK, IRON, NIGHT, WAX, PALL, LONG, lidS, crownS, crownAt, OX, OY } from './_cortege.mjs';
import { sceptreS, CUSHL as LINING } from './_king.mjs';
const { sin, cos, PI, hypot, abs, min, max, floor } = Math, CP = [-0.3, -0.04, 0.2, 0.44, 0.7, 0.95], N = (c) => (typeof c === 'number' ? c : C(c)), CG = [-0.28, 0.02, 0.3, 0.56, 0.86], CB = [-0.3, 0, 0.28, 0.56, 0.85];
const solid = (W, H, ox, oy, fill, floor) => { const Pic = stage(W, H, ox, oy), G = [], add = (name, solids, R, cuts, o = {}) => { G.push({ name, solids, eps: 0.5, ao: 0.4, cast: 0.16, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + (o.dv || 0), cuts })) }); }; fill(add); const Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); if (floor !== undefined) for (let k = (oy + floor) * W; k < L.d.length; k++) L.d[k] = 0; settle(L); L.outline(OUTLINE); return L; };
export function kit(pk) {
  // the censer: a pot of pierced brass with a little roof on it, and the coals in it seen through. a: which way its foot points, 0 down, on round toward the front
  for (let i = 0; i < 16; i++) { const a = i * 22.5, c = frameOf([0, 0, 0], 8, a); pk.put('censer_' + i, solid(44, 44, 22, 22, (add) => {
    add('pot', [ell(c.at(0, -2, 0), [8.2, 7, 8.2], c, 0), cone(c.at(0, -8, 0), c.at(0, -11, 0), 3, 4.4, 1)], BRASS, CB, { dv: 0.05, mat: (q, n, v) => { const [f, u, r] = c.inv(q), g = Math.atan2(r, f) * 4; if (u < 0.5 && u > -5 && abs(((g + 40) % 2) - 1) < 0.6) return { R: FIRE, v, i: u < -2 ? 3 : 2, fix: 1 }; return { R: BRASS, v: v + 0.05 + (abs(u - 1.6) < 1 ? 0.14 : 0), cuts: CB }; } });
    add('roof', [cone(c.at(0, 3, 0), c.at(0, 9, 0), 7.4, 2, 0.6), ell(c.at(0, 11, 0), [2, 2, 2], c, 0)], GOLD, CG, { dv: 0.02 }); }), 22, 22, 'censer'); }
  // the lid, thrown; and lying on the floor with its face up, a bed for a tired man
  const X = LONG.b - LONG.a; for (let i = 0; i < 8; i++) { const a = i * 45 + 20, l0 = frameOf([0, 0, 0], 26, a), l = frameOf(l0.at(-X / 2, -LONG.lh / 2, 0), 26, a); pk.put('lid_' + i, solid(190, 190, 95, 95, (add) => lidS(l, add, X, { face: 1 })), 95, 95, 'lid'); }
  { const l0 = frameOf([0, 0, 0], 26, 90); pk.put('lid_up', solid(80, 190, 40, 95, (add) => lidS(frameOf(l0.at(-X / 2, -LONG.lh / 2, 0), 26, 90), add, X, { face: 1 })), 40, 95, 'lid'); }
  pk.put('lid_flat', solid(200, 60, 100, 40, (add) => lidS(frameOf([-X / 2, -3, 0], 13, 0), add, X, { face: 1 }), 2), 100, 40, 'lid');
  // the pall, gone up with the lid: three of it in the air, and one of it hanging over the side of the chest
  const cloth = (W, H, ox, oy, at, U = 34, N = 22) => { const Q = new (stage(W, H, ox, oy))(); Q.cast([]); const D = []; for (let a = 0; a <= U; a++) { const c = []; for (let b = 0; b <= N; b++) c.push(at(a / U, b / N)); D.push(c); } sheet(Q, 'pall', D, (s, v) => { const e = min(s.u, 1 - s.u) * 100, g = min(s.v, 1 - s.v) * 52; if (e < 2.6 || g < 2.4) return { R: GOLD, v: v - 0.02 + (floor((g < 2.4 ? s.u * 50 : s.v * 30)) % 2 ? -0.16 : 0.04), cuts: CG }; return { R: s.in ? PALL : LINING, v: v + (s.in ? 0.02 : -0.24) + 0.12 * sin(s.u * 30 + s.v * 3), cuts: CP }; }, { W, H, OX: ox, OY: oy, ao: 0.3 }); Q.shade().tidy(2).seams(1.6); const L = new Img(W, H); Q.bake(L); settle(L); L.outline(OUTLINE); return L; };
  pk.put('pall_0', cloth(130, 90, 65, 45, (u, v) => { const x = (u - 0.5) * 84, k = abs(u - 0.5) * 2; return [x + 6 * sin(v * 5 + u * 4), -26 + 40 * k * k + (v - 0.5) * 22 + 3 * sin(u * 17 + v * 3), (v - 0.5) * 46 + 4 * sin(u * 13)]; }), 65, 45, 'pall');
  // (one sheet of it, going over in the air, and one corner turned back)
  pk.put('pall_1', cloth(130, 90, 65, 45, (u, v) => { const d = max(0, u - 0.86 + (v - 0.7) * 0.5), U = u - d * 1.5, V = v - d * 1.2; return [(U - 0.5) * 96 + 5 * sin(V * 4), -4 - 9 * sin(U * PI * 2 + 0.5) + (V - 0.5) * 38 + 2.6 * sin(U * 16 + V * 2), (V - 0.5) * 24 + 4 * sin(U * 12) + (d > 0 ? 6 + 10 * d : 0)]; }), 65, 45, 'pall');
  pk.put('pall_2', cloth(130, 90, 65, 45, (u, v) => { const x = (u - 0.5) * 78, k = abs(u - 0.5) * 2; return [x * (1 - 0.14 * v) + 4 * sin(v * 6), 18 - 44 * k * k + (v - 0.5) * 24 + 3 * sin(u * 19 + 1), (v - 0.5) * 44 + 4 * sin(u * 15)]; }), 65, 45, 'pall');
  pk.put('pall_hung', cloth(100, 70, 50, 20, (u, v) => { const x = (u - 0.5) * 60, d = 24 + 9 * abs(sin(u * PI * 2.5 + 0.4)) + 6 * u, w = v * 1.5, k = sin(u * 22); return w < 0.5 ? [x * 0.86 + 2 * k, -3 - 1.6 * sin(u * 24) - 2.4 * sin(u * 3.1), -18 + w * 40] : [x * (0.86 - 0.1 * (w - 0.5)) + 1 + 2.4 * k * (w - 0.5) - 5 * (w - 0.5) * (u - 0.2), -3 - 2.4 * sin(u * 3.1) * (1.5 - w) + (w - 0.5) * d, 4 + 3 * k * (w - 0.2)]; }), 50, 20, 'pall');
  // his crown, on its way somewhere without him; his sceptre
  { const I = new Img(420, 320); crownAt(I, 0, 0); I.outline(OUTLINE); pk.put('crown_0', I.crop(OX - 18, OY - 20, 36, 26), 18, 20, 'crown'); }
  [90, 180, 270].forEach((a, i) => pk.put('crown_' + (i + 1), solid(48, 48, 24, 24, (add) => add('crown', crownS(frameOf([0, 0, 0], 12, a), 0, -6, 0.86), GOLD, CG, { dv: 0.1 })), 24, 24, 'crown'));
  for (let i = 0; i < 4; i++) pk.put('sceptre_' + i, solid(140, 140, 70, 70, (add) => sceptreS(add, [0, 0, 0], i * 45)), 70, 70, 'sceptre');
  pk.put('sceptre_flat', solid(150, 40, 75, 26, (add) => sceptreS(add, [0, -6, 0], 3)), 75, 26, 'sceptre');
  // coals, wax
  const sq = (P, K) => { const I = new Img(12, 12); P.forEach((row, y) => [...row].forEach((c, x) => { if (K[c]) I.px(x + 2, y + 2, N(K[c])); })); I.outline(OUTLINE); return I; }, FK = { a: FIRE[1], b: FIRE[2], c: FIRE[3], d: FIRE[4], e: FIRE[5] || FIRE[4] };
  [['.bcb.', 'bcdca', 'acedb', '.abb.'], ['..cb.', 'bddca', 'cedba', '.bba.'], ['.ab..', 'abdcb', 'bcedc', '.bcb.']].forEach((P, i) => pk.put('coal_' + i, sq(P, FK), 6, 6, 'coal'));
  [['...ab', '..abb', '.abb.', 'abb..', '.b...'], ['a....', 'abb..', '.abbb', '..abb']].forEach((P, i) => pk.put('wax_' + i, sq(P, { a: WAX.at(-1), b: WAX.at(-3) }), 6, 6, 'wax'));
}
void INK; void IRON; void NIGHT; void PI; void hypot; void V; void sin; void cos;
