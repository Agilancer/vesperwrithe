// What the river folk of the Gallowswood share (Grindylow, River Nix, Weir Warden), on the grave-eaters' skeleton (../ghouls/_ghoul.mjs):
// fins with spines and skin between them, tails, webs, and the river itself where it closes round them.
import { V, cone, crv, clamp, hash, INK, PAL } from '../ghouls/_ghoul.mjs';
import { Img, ink } from '../lycans/_beast.mjs';
const { FOES_ELEMENTS: E, ENV } = PAL;
export const FIN = E.fin, WATER = [E.water[0], E.water[1], E.water[2], E.water[3], E.water[4]];
const mix = (a, b, t) => a + (b - a) * t;
/**
 * a fin: spines [[root, tip], ...] in the order they stand, and the skin between them, let in at its edge between one spine and the next.
 * o.in how far it is let in; o.up how much nearer the eye than its own depth it is taken to lie; o.R its ramp; o.b the skin's own step on it;
 * o.dk steps darker (a far one); o.thin: no lit spines
 */
export function fan(L, Q, spines, o = {}) {
  const { W, H, OX, OY } = Q, R = o.R || FIN, b = (o.b ?? 2) - (o.dk || 0), pic = new Map(), keep = (Q.keep ??= new Set()), set = (p, c, q) => { const X = Math.floor(p[0] + OX), Y = Math.floor(p[1] + OY); if (X < 0 || Y < 0 || X >= W || Y >= H) return; const k = Y * W + X, z = p[2] + (o.up || 0), old = pic.get(k); if (!old || q >= old[2]) pic.set(k, [c, z, q]); };
  for (let i = 0; i + 1 < spines.length; i++) { const [a0, a1] = spines[i], [b0, b1] = spines[i + 1], wide = Math.max(V.len(V.sub(a0, b0)), V.len(V.sub(a1, b1))), long = Math.max(V.len(V.sub(a0, a1)), V.len(V.sub(b0, b1))), nu = Math.ceil(wide * 2) + 1, nv = Math.ceil(long * 2) + 1;
    for (let iu = 0; iu <= nu; iu++) { const u = iu / nu, reach = 1 - (o.in ?? 0.3) * Math.sin(u * Math.PI); for (let iv = 0; iv <= nv; iv++) { const v = (iv / nv) * reach, p = V.mix(V.mix(a0, b0, u), V.mix(a1, b1, u), v), s = v < 0.24 ? -1 : iv / nv > 0.84 ? 1 : u > 0.62 ? -1 : 0; set(p, R[clamp(b + s, 0, R.length - 1)], 0); } } }
  spines.forEach(([a, c], i) => { const n = Math.ceil(V.len(V.sub(a, c)) * 1.6) || 1; for (let t = 0; t <= n; t++) set(V.mix(a, c, t / n), R[clamp(b + (o.thin ? 0 : t / n > 0.45 ? 2 : 1), 0, R.length - 1)], 1); });
  for (const [k, [c, z, q]] of pic) { if (Q.g[k] && Q.z[k] >= z) continue; L.d[k] = c; if (q) keep.add(k); Q.g[k] = -1; Q.z[k] = z; }
}
// spines standing along a line of roots, each leaning from one way to another: root(t), dir(t), len(t)
export const spinesOf = (n, root, dir, len) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = root(t); return [a, V.add(a, V.unit(dir(t)), len(t))]; });
// a tail: from a in direction ang (degrees above level, behind it), bending by curl over its length
export function tailOf(a, ang, curl, len, z = 0, n = 6) { const P = [a]; let t = ang, p = a; for (let i = 0; i < n; i++) { const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180); p = [p[0] - c * len / n, p[1] - s * len / n, p[2] + z * len / n]; P.push(p); t += curl / n; } return P; }
export const tailSolids = (P, r0, r1, k = 2) => P.slice(1).map((q, i) => cone(P[i], q, mix(r0, r1, i / (P.length - 1)), mix(r0, r1, (i + 1) / (P.length - 1)), i ? k : 3, { sg: 'tail' }));
// the fluke at the end of it: two lobes with a notch between them, and a fin along the tail's upper edge that runs out into it, so that it is
// one thing from the hips to the tips and never a hand on an arm
export function tailFin(L, Q, P, size, o = {}) {
  const n = P.length, a = P[n - 1], d = V.unit(V.sub(a, P[n - 2])), u = [d[1], -d[0], 0], sp = o.spread ?? 1, way = (t) => V.unit(V.add(V.mul(d, Math.cos(t)), u, Math.sin(t))), at = (k) => { const i = Math.min(n - 2, Math.floor(k)); return V.mix(P[i], P[i + 1], k - i); };
  for (const s of [1, -1]) { const e = spinesOf(5, (t) => { const k = mix(n * 0.45, n - 1.2, t), i = Math.min(n - 2, Math.floor(k)), e2 = V.unit(V.sub(P[i + 1], P[i])); return V.add(at(k), [e2[1], -e2[0], 0], s * 0.8); }, (t) => V.add(d, u, s * 0.7), (t) => 1.4 + t * 3.4); fan(L, Q, e, { ...o, in: 0.1, thin: 1 }); }
  fan(L, Q, [[-1.1, 0.8], [-0.74, 1.06], [-0.4, 0.82], [0, 0.34], [0.4, 0.86], [0.74, 1.14], [1.1, 0.84]].map(([t, l]) => [V.add(a, d, -3 - Math.abs(t)), V.add(V.add(a, d, -2), way(t * sp), l * size)]), { in: 0.05, ...o, thin: 1 });
}
// the skin between his fingers and between his toes
export const webs = (L, Q, a, R, dk = 0, z = 1) => fan(L, Q, a.hand.N.slice(0, 4).map((q, i) => [a.hand.f.at(5 * z, 0, [-3.4, -1.2, 1.2, 3.4][i] * z), V.mix(q[0], q[1], 0.35)]), { R, dk, in: 0.42, up: -1.2, b: 2, thin: 1 });
export const toes = (L, Q, l, R, dk = 0) => fan(L, Q, l.nail.map(([a, b]) => [V.mix(a, l.ank, 0.42), V.mix(a, b, 0.2)]), { R, dk, in: 0.3, up: -0.8, b: 2, thin: 1 });
// a straight thing held: from a to b, w wide at its ends; it goes behind what is nearer the eye than it is. R its ramp, lit along its upper side
export function rod(L, Q, a, b, w0, w1, R, o = {}) {
  const { W, H, OX, OY } = Q, keep = (Q.keep ??= new Set()), d = V.sub(b, a), n = Math.ceil(Math.hypot(d[0], d[1]) * 2) || 1, l = Math.hypot(d[0], d[1]) || 1, nx = d[1] / l, ny = -d[0] / l, s = ny > 0 || (ny === 0 && nx < 0) ? -1 : 1, pic = new Map();
  for (let i = 0; i <= n; i++) { const t = i / n, p = V.mix(a, b, t), w = mix(w0, w1, t) / 2; for (let v = -w; v <= w; v += 0.4) { const X = Math.floor(p[0] + nx * s * v + OX), Y = Math.floor(p[1] + ny * s * v + OY); if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const u = v / (w || 1), c = clamp((o.b ?? 3) + (u > 0.25 ? 1 : u < -0.35 ? -1 : 0) + (o.at ? o.at(t) : 0), 0, R.length - 1), k = Y * W + X, was = pic.get(k); if (!was || c > was[0]) pic.set(k, [c, p[2] + (o.up || 0)]); } }
  for (const [k, [c, z]] of pic) { if (Q.g[k] && Q.z[k] >= z) continue; L.d[k] = R[c]; keep.add(k); Q.g[k] = -1; Q.z[k] = z; }
}
/** the leister, an eel-spear: an ash shaft as long as a man, a cord round it, an iron socket, three barbed tines. h where it is held, u the way it
 * points, back and fore how much of it is behind and before the hand */
const ASH = [ENV.wood[1], ENV.wood[2], ENV.wood[3], ENV.wood[4], ENV.wood[5]], STEEL = PAL.FOES_GARRISON.steel, CORD = [E.kelp[1], E.kelp[2], E.kelp[3], E.kelp[4]];
export function leister(L, Q, h, u, back = 38, fore = 36, up = 0) {
  const at = (t, s = 0, n = V.unit([u[1], -u[0], 0])) => V.add(V.add(h, u, t), n, s), z = { up };
  rod(L, Q, at(-back), at(fore), 2.2, 2.4, ASH, { ...z, b: 2, at: (t) => (Math.abs(t * (back + fore) % 13 - 6) < 0.8 ? -1 : 0) });
  rod(L, Q, at(-back - 3), at(-back + 2), 2, 3.2, STEEL, { ...z, b: 3 });
  rod(L, Q, at(fore - 7), at(fore + 1), 3.4, 3.8, STEEL, { ...z, b: 3 }); rod(L, Q, at(fore - 11), at(fore - 7), 3.4, 3.4, CORD, { ...z, b: 1, at: (t) => (Math.floor(t * 4) & 1 ? 1 : 0) });
  for (const s of [-1, 0, 1]) { const m = at(fore + 6, s * 5), t = at(fore + (s ? 16 : 20), s * 5.4); if (s) rod(L, Q, at(fore, s * 1.2), m, 2.4, 2, STEEL, { ...z, b: 3 }); rod(L, Q, s ? m : at(fore), t, 2, 1, STEEL, { ...z, b: 4 }); for (const q of s ? [-s] : [1, -1]) rod(L, Q, at(fore + (s ? 15 : 18), s * 5.4), at(fore + (s ? 11 : 13), s * 5.4 + q * 2.8), 1, 1.2, STEEL, { ...z, b: 4 }); }
  return at(fore + 20);
}
// the river where it closes round him: w half as wide as the ring of it, a broken lit line, dark under the near lip; t how far it has run
export function ring(K, x0, w, t = 0, h = 2) {
  const { Q, px } = K, { OX, OY } = Q; if (!w) return;
  for (let X = -Math.round(w); X <= w; X++) { const u = X / (w + 0.5), hh = Math.max(1, Math.round(h * Math.sqrt(1 - u * u) + Math.sin(X * 0.5 + t) * 0.6)); for (let y = 1; y <= hh; y++) { const top = y === hh, lit = Math.sin(X * 0.42 + t * 1.3) > -0.1; px(OX + Math.round(x0) + X, OY - y, top ? (lit ? WATER[4] : WATER[3]) : y === hh - 1 ? WATER[lit ? 3 : 2] : WATER[1]); } }
}
// water thrown up: a crown of it opening and falling back
export function splash(i, k = 1) {
  const W = 64, H = 48, OX = 32, OY = 44, L = new Img(W, H), t = i / 5, set = (x, y, c) => { x = Math.round(x + OX); y = Math.round(y + OY); if (x >= 0 && y >= 0 && x < W && y < H) L.d[y * W + x] = c; };
  const J = [[-1, 0.62], [-0.6, 0.9], [-0.2, 1.12], [0.25, 1], [0.62, 0.84], [1, 0.56]]; for (const [d, r] of J) { const rise = Math.sin(Math.min(1, t * 1.15 + 0.22) * Math.PI) * 27 * r * k, foot = d * (7 + t * 12) * k, lean = d * (4 + t * 8) * k, w0 = (4.4 - t * 3) * k; if (rise < 2) continue;
    const n = Math.ceil(rise * 1.5); for (let j = 0; j <= n; j++) { const u = j / n, from = t > 0.5 ? (t - 0.5) * 1.3 : 0; if (u < from) continue; const w = w0 * Math.pow(1 - u, 0.6) + 0.5; for (let q = -w; q <= w; q += 0.5) set(foot + lean * u * u + q, -u * rise, u > 0.82 ? WATER[4] : q < -w * 0.3 ? WATER[4] : q < w * 0.35 ? WATER[3] : WATER[2]); }
    if (t > 0.15 && t < 0.9) { const x = foot + lean * 1.5, y = -rise - 5 + t * 4; for (const [a, b, c] of [[0, 0, 4], [1, 0, 3], [0, 1, 3], [1, 1, 2]]) set(x + a, y + b, WATER[c]); } }
  const w = (8 + t * 20) * k; for (let x = -w; x <= w; x++) if (Math.abs(x) > t * 14 * k) { set(x, 0, WATER[3]); if (Math.abs(x) < w - 2) set(x, -1, Math.sin(x * 0.7 + i) > 0 ? WATER[4] : WATER[3]); }
  ink(L); return { img: L, ox: OX, oy: OY };
}
