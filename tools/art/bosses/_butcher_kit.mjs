// What goes with the Larder Butcher and is not himself: what hangs on his rail (hams, flitches, strings of sausages), the same coming down, the hook on
// its chain at sixteen ways, a cask as it rolls, a cleaver as it spins, the bone he has finished with, and the heap he is left under with his cap on
// top of it. Every angle is modelled again; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { C, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import { V, frameOf, ell, cone, box, stage, dist } from './_solid.mjs';
import { rim, settle } from './_figure.mjs';
import { STEP, KEEP, plain, ringOf, ham, hook, cask, cleaver, cap, STEEL, SKIN, CAP, LINEN, HAM, BOOT, WOOD, TASH } from './_butcher.mjs';
const { sin, cos, abs, PI, max, min, floor } = Math, CS = [0.08, 0.24, 0.46, 0.7, 0.92], CB = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CW = [0.12, 0.32, 0.56, 0.82], I3 = frameOf([0, 0, 0], 0, 0), mod = (a, b) => ((a % b) + b) % b, num = (c) => (typeof c === 'number' ? c : C(c));
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim) rim(L, STEP); if (o.floor !== undefined) clipBelow(L, OY + 1); if (o.ink !== false) F.finish(); if (o.floor !== undefined) clipBelow(L, OY + 1); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), into = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });

// ---------------------------------------------------------------- what hangs on the rail. O: where the hook has it; d: the way it hangs; f: round its own length
export function meat(add, kind, O, d, nm = '', k = 1, f = 0) {
  if (kind === 0) { ham(add, V.add(O, d, 8), d, nm, 0, {}, k); return; }
  let n = V.add([sin(f), 0, cos(f)], d, -V.dot([sin(f), 0, cos(f)], d)); n = V.unit(V.len(n) < 0.1 ? [1, 0, 0] : n); const X = V.unit(V.cross(d, n)), at = (t, s = 0, m = 0) => V.add(V.add(V.add(O, d, t * k), X, s * k), n, m * k);
  if (kind === 1) {   // a flitch: a side of bacon with a stick through the head of it
    add('flitch' + nm, [box(at(26), [22 * k, 13 * k, 4 * k], { F: d, U: X, N: n }, 3, 0), box(at(7), [5 * k, 8 * k, 3.4 * k], { F: d, U: X, N: n }, 3, 5)], (q, nn, v) => { const e = V.sub(q, O), t = V.dot(e, d) / k, s = V.dot(e, X) / k, m = V.dot(nn, n); if (m < 0.5) return { R: HAM, v: v * 0.9, cuts: CS }; const w = s + 1.6 * sin(t * 0.16) + 13, b = mod(w, 26); const fatty = b < 3 || (b > 7.4 && b < 9.6) || (b > 14 && b < 16.8) || b > 23; return fatty ? { R: CAP, v: v * 0.86 + 0.04, cuts: CW } : { R: SKIN, v: v * 0.9 + 0.04, cuts: CS, d: abs(b - 5) < 0.8 ? -1 : 0 }; }, { eps: 0.6 });
    add('stick' + nm, [cone(at(7, -11), at(7, 11), 1.7 * k, 1.7 * k, 0)], plain(WOOD, CB, 0.1), { eps: 0.4 }); add('loop' + nm, [cone(at(7, -6), at(-1), 1.2 * k, 1.2 * k, 0), cone(at(7, 6), at(-1), 1.2 * k, 1.2 * k, 0)], plain(LINEN, CW, 0.06), { eps: 0.4 }); return;
  }
  // sausages: a string of them hung over the hook by its middle, one side longer than the other
  const T = [], TI = [], C2 = (sd, t) => [sd * (1.5 + 7.5 * sin(min(1, t / 17) * PI * 0.5) - max(0, t - 24) * 0.12), t + 1], add2 = (sd, t0, n, z) => { for (let i = 0; i < n; i++) { const a = t0 + i * 15.6, q = [a + 3.6, a + 7.6, a + 11.6].map((t) => C2(sd, t)); for (let m = 0; m < 2; m++) { const c = cone(at(q[m][1], q[m][0] + (m ? sd * 0.8 : 0), z), at(q[m + 1][1], q[m + 1][0] + (m ? 0 : sd * 0.8), z), 4.8 * k, 4.8 * k, 1.2); c.j = i + (sd > 0 ? 1 : 0); T[T.length] = c; } const e = C2(sd, a + 15.7); TI.push(ell(at(e[1], e[0], z), [1.9 * k, 1.9 * k, 1.9 * k], I3, 0)); } }; add2(-1, -1, 3, 0); add2(1, 4, 3, 2.4);
  for (let i = 0; i < T.length; i += 2) add('link' + i + nm, [T[i], T[i + 1]], (q, nn, v) => ({ R: T[i].j % 2 ? SKIN : HAM, v: v * 0.94 + 0.04 + max(0, V.dot(nn, [-0.4, -0.6, 0.7])) ** 10 * 0.24, cuts: CS }), { eps: 0.4 });
  add('ties' + nm, TI, plain(LINEN, CW, -0.1), { eps: 0.3 });
}
// the hook a piece hangs from: its eye above, its point under
function railhook(add, y, nm = '', turn = (q) => q) { const P = [[0, -26], [0, -14], [1.4, -6], [5, -1], [5.6, 5], [1.4, 9], [-3.6, 7.6], [-6, 3]]; add('rh' + nm, P.slice(1).map((p, i) => cone(turn([P[i][0], y + P[i][1], 3]), turn([p[0], y + p[1], 3]), 2.1 - i * 0.12, 2 - i * 0.12, 0)), plain(STEEL, CB, 0.02, 0.3), { eps: 0.4 }); add('reye' + nm, ringOf([0, y - 29, 3], [1, 0, 0], [0, 1, 0], 3.4, 1.4, 10), plain(STEEL, CB, 0.08, 0.3), { eps: 0.4 }); }
const LEAN = [-10, -5, 5, 10];
export const HOOKUP = 58;   // how far over the middle of what hangs the top of its hook is
function rail(pk) {
  // (rest_: as it hangs there when nobody is minding it, a tone and a half down, so that his face is the brightest flesh in the room)
  for (const [nm, dv] of [['hang_', 0], ['rest_', 0.24]]) for (let k = 0; k < 3; k++) { const G = [], add = into(G); railhook(add, -26); const a2 = (n, q, mat, x) => add(n, q, (p, m, v) => mat(p, m, v * (1 - dv) - dv * 0.5), x); meat(a2, k, [0, -24, 0], [0, 1, 0], '', 1.04, k === 1 ? 0.5 : 0); put(pk, nm + k, cast(60, 100, 30, 62, G), 'rail'); }
  // (lean_<piece><0..3>: swung over on its chain, about the eye of its hook: ten degrees and five to the one side, five and ten to the other)
  LEAN.forEach((a, i) => { for (let k = 0; k < 3; k++) { const G = [], add = into(G), c = cos(a * PI / 180), s = sin(a * PI / 180), turn = ([x, y, z]) => [x * c + (y + 55) * s, -55 - x * s + (y + 55) * c, z]; railhook(add, -26, '', turn); meat(add, k, turn([0, -24, 0]), [s, c, 0], '', 1.04, k === 1 ? 0.5 : 0); put(pk, `lean_${k}${i}`, cast(84, 100, 42, 62, G), 'rail'); } });
  { const G = []; railhook(into(G), -26); put(pk, 'railhook', cast(60, 100, 30, 62, G), 'rail'); }
  // the chain: a link flat and a link on edge, in turn, 12 px the pair
  for (const [nm, n] of [['rail', 4], ['rail12', 1]]) { const L = []; for (let i = 0; i < n; i++) { const y = i * 12; L.push(...ringOf([0, y + 3, 0], [1, 0, 0], [0, 1, 0], 2.7, 1.1, 10, 4), cone([0, y + 6.4, 0.6], [0, y + 11.8, 0.6], 1.3, 1.3, 0)); } put(pk, nm, cast(20, n * 12 + 8, 10, 4, [{ name: 'c', solids: L, mat: plain(STEEL, CB, -0.04, 0.2), eps: 0.4, selfSeam: 0.8 }], { ink: false }), 'rail'); }
  // the truck each chain hangs from: two wheels on the track and a strap between them
  for (let k = 0; k < 4; k++) { const G = [], add = into(G), a = (k * PI) / 8; for (const s of [-1, 1]) { add('w' + s, [cone([s * 8, 0, -2], [s * 8, 0, 3], 6, 6, 0)], plain(STEEL, CB, -0.05, 0.2), { eps: 0.4, holes: [box([s * 8, 0, 14], [20, 20, 8], I3, 0, 0)] }); add('sp' + s, [0, 1].map((j) => { const g = a + (j * PI) / 2; return cone([s * 8 - cos(g) * 4, -sin(g) * 4, 6], [s * 8 + cos(g) * 4, sin(g) * 4, 6], 0.9, 0.9, 0); }), plain(STEEL, CB, 0.2), { eps: 0.4 }); }
    add('strap', [box([0, 5, 8], [11, 2, 1], I3, 0.6, 0), box([0, 10, 8], [2.6, 6, 1], I3, 0.6, 2)], plain(STEEL, CB, 0.04, 0.2), { eps: 0.4 }); add('r', ringOf([0, 17, 8], [1, 0, 0], [0, 1, 0], 3, 1.3, 10), plain(STEEL, CB, 0.06), { eps: 0.4 }); put(pk, 'truck' + k, cast(44, 40, 22, 14, G), 'rail'); }
  // the ring he hauls the whole rail by
  { const G = []; into(G)('ring', ringOf([0, 0, 0], [1, 0, 0], [0, 1, 0], 7, 2, 14), plain(STEEL, CB, 0.06, 0.3), { eps: 0.4 }); put(pk, 'pullring', cast(30, 30, 15, 15, G), 'rail'); }
}
// ---------------------------------------------------------------- in the air
function thrown(pk) {
  for (let k = 0; k < 8; k++) { const a = PI / 2 + (k * PI) / 4, d = [cos(a), sin(a), 0]; for (let j = 0; j < 3; j++) { const G = []; meat(into(G), j, V.mul(d, -24), d, '', 1.04, 0.45 * sin(k * 0.8)); put(pk, `fall_${j}_${k}`, cast(90, 90, 45, 45, G), 'fall' + j); }
    { const G = []; ham(into(G), V.mul(d, -16), d, '', 1); put(pk, 'bone_' + k, cast(80, 80, 40, 40, G), 'bone'); } { const G = []; cask(into(G), [0, 0, 0], V.unit([0.16, -0.1, 1]), k * 45, '', 1); put(pk, 'cask_' + k, cast(50, 50, 25, 25, G), 'cask'); } }
  for (let k = 0; k < 16; k++) { const a = (k * PI) / 8, d = [cos(a), sin(a), 0];
    { const G = []; hook(into(G), V.mul(d, -22), d, '', {}, 5); put(pk, 'hook_' + k, cast(70, 70, 35, 35, G), 'hook'); }
    { const G = [], N = V.unit([0.12, 0.1, 1]), n = V.unit(V.add(N, d, -V.dot(N, d))); cleaver(into(G), V.mul(d, -26), d, V.unit(V.cross(n, d)), n); put(pk, 'cleaver_' + k, cast(110, 110, 55, 55, G), 'cleaver'); } }
  // stood in the floor by the corner of it
  { const G = [], a = 118 * (PI / 180), d = [cos(a), sin(a), 0], n = [0, 0, 1]; cleaver(into(G), [21, -51, 0], d, V.unit(V.cross(n, d)), n); put(pk, 'cleaver_in', cast(110, 100, 55, 90, G, { floor: 0 }), 'cleaver'); }
  // dropped flat
  { const G = [], d = V.unit([1, 0.06, 0.1]), n = V.unit([0.02, -0.92, 0.52]), n1 = V.unit(V.add(n, d, -V.dot(n, d))); cleaver(into(G), [-34, -15, 0], d, V.unit(V.cross(n1, d)), n1); put(pk, 'cleaver_down', cast(110, 60, 55, 50, G, { floor: 0 }), 'cleaver'); }
}
// ---------------------------------------------------------------- the heap: what the rail lets go of him, in three helpings; and his cap
const HEAP = [[-58, 12, 0, 20], [-30, 13, 0, 200], [2, 12, 1, 8], [34, 13, 0, 170], [56, 11, 2, 80], [-46, 32, 2, 90], [-14, 34, 0, 330], [18, 33, 0, 215], [48, 31, 0, 20], [-70, 9, 2, 100], [-30, 54, 0, 190], [2, 56, 1, 24], [32, 53, 0, 340], [-12, 75, 0, 160], [16, 74, 2, 90], [2, 88, 0, 12], [-52, 50, 1, 60], [54, 48, 0, 130]];
function heap(pk) {
  [9, 13, 18].forEach((n, k) => { const G = [], add = into(G); HEAP.slice(0, n).forEach(([x, y, kind, a], i) => { const g = (a * PI) / 180, z = 16 + (i % 3) * 7 - y * 0.12, d = V.unit([cos(g), -sin(g) * 0.5, 0.3 * sin(i * 2)]); meat(add, kind, V.add([x, -y - 2, z], d, -26), d, i, 1.06, 0.7 * (hash(i, 3) - 0.5)); });
    // the toes of his boots, out in front of it
    for (const [s, x, z] of [[0, 78, 30], [1, 92, 14]]) { const f = frameOf([x, -12, z], 34, 62 - s * 8); add('boot' + s, [ell(f.at(-6, -2), [12, 8.4, 9], f, 0), cone(f.at(0, -4), f.at(12, -5.6), 8.4, 7, 5), ell(f.at(15, -5.4), [8, 6.6, 7.8], f, 4)], (q, nn, v) => { const u = f.inv(q)[1]; return u < -9 ? { R: BOOT, v: 0, i: u < -10.6 ? 0 : 1, fix: 1 } : { R: BOOT, v: v + 0.06, cuts: CW }; }, { eps: 0.5 }); }
    put(pk, 'heap' + k, cast(220, 130, 105, 120, G, { floor: 0, seam: 1.4 }), 'heap'); });
  for (const [nm, cr, hs, dip] of [['capfall', 0, -10, -8], ['capdown', 0.35, 4, 9]]) { const f = frameOf([0, 0, 0], 28, dip), h = { ...f, at: (x, u, r = 0) => f.at(x * 1.36, (u - 15) * 1.36, r * 1.36), inv: (q) => V.add(V.mul(f.inv(q), 1 / 1.36), [0, 15, 0]) }, G = []; cap(into(G), h, { crush: cr, hs }); put(pk, nm, cast(80, 80, 40, 60, G), 'heap'); }
}
export function kit(pk) { rail(pk); thrown(pk); heap(pk); }
void floor; void TASH; void num;
