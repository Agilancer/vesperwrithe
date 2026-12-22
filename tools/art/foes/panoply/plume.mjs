// What stands on a helm and moves: plumes and horsehair, hung from the crest as weighted strands that keep some of their
// own spring (cloth.mjs), so they nod with the head, whip in a swing and settle; and horns, which do not.
import { V3, lum, step, nq, clamp, lerp, strand, dir, PAL } from './body.mjs';
const { add } = V3, rad = Math.PI / 180;
const headPos = (g, s) => { const p = g.p; if (p.helmOff) return { at: [p.helmOff.x * g.k, -p.helmOff.h * g.k, 5], nod: p.helmOff.r ?? 90 }; const nk = g.at(g.B.T / g.k + (s.neck ?? 2.2) - (s.loom || 0) * 0.13, s.headF ?? (0.4 + (s.loom || 0) * 0.13), 0), nod = clamp((p.ha ?? 0) + (p.lean + (p.curl || 0)) * 0.35, -40, 60); return { at: [Math.round(nk[0]), Math.round(nk[1]) - (p.hy || 0), nk[2] + 1], nod }; };
// PLUME: o: s (the suit, for the head's place), root [h, f] on the helm, a0 (deg from up at the root, - back), curl (deg it
// bends over its length), len, ramp, w [root, middle, tip], stiff, barb (how ragged)
export const PLUME = (o) => {
  const n = o.n || 3, kn = o.kn || 8, shape = (g, j, k) => { const s = spec.suit(), H = headPos(g, s), K = g.k * (s.helmK || 1), up = dir(180 - H.nod), fr = [-up[1], up[0]]; let x = o.root[1], h = o.root[0], a = (o.a0 ?? -20) + (j - (n - 1) / 2) * (o.fan ?? 0); const l = (o.len ?? 22) / (kn - 1); for (let i = 0; i < k; i++) { x += Math.sin(a * rad) * l; h += Math.cos(a * rad) * l; a += (o.curl ?? -110) / (kn - 1); } return [H.at[0] + (up[0] * h + fr[0] * x) * K, H.at[1] + (up[1] * h + fr[1] * x) * K, H.at[2] + ((j - (n - 1) / 2) * (o.sp ?? 1.2) + (o.z || 0)) * K]; };
  const spec = { zone: 'head', id: o.id || 'plume', kn, free: true, body: false, g: o.g ?? 0.24, damp: 0.84, stiff: (t) => lerp(o.stiff ?? 0.4, (o.stiff ?? 0.4) * 0.28, t), crease: 1.9, rest: shape,
    pins: (g) => Array.from({ length: n }, (_, j) => ({ p: shape(g, j, 0), len: (o.len ?? 22) * g.k })),
    draw(c, N) { const R = o.ramp, W = o.w || [1.4, 3.2, 2.2, 0.5]; N.forEach((th, j) => { const P = strand(th, 3), r = P.map((_, i) => { const t = (i / (P.length - 1)) * (W.length - 1), a = Math.min(W.length - 2, Math.floor(t)); return lerp(W[a], W[a + 1], t - a); }); c.soft.add(c.G(o.id || 'plume'));
      c.tube(P, r, (q) => { const v = lum(nq(q)), e = (q.u / c.k + Math.abs(q.s) * 1.5) % (o.barb ?? 3.2); if (q.q > 0.16 && Math.abs(q.s) > 0.52 + 0.5 * (e / (o.barb ?? 3.2))) return 0; let i = step(v, [0.02, 0.42, 0.8]) + 1; if (e < 0.8 && Math.abs(q.s) > 0.25) i--; if (Math.abs(q.s) < 0.12 && q.q < 0.85 && o.quill) return o.quill; return R[clamp(i, 0, R.length - 1)]; }, o.id || 'plume'); }); } };
  return spec;
};
// a horn off the helm: root [h, f, r], then points in the helm's own frame; r: its girth along it
export function horn(c, J, pts, r, ramp, o = {}) { const P = pts.map((q) => J.P(...q)); c.V.tube(strand(P, 3), strand(P, 3).map((_, i, A) => lerp(r[0], r[1], Math.pow(i / (A.length - 1), 0.85)) * J.k), (q) => { const b = (q.u / c.k) % (o.ring ?? 2.6); return ramp[clamp(step(lum(nq(q)), [0.02, 0.4, 0.75, 0.93]) + (o.base ?? 1) - (o.ring !== 0 && b < 0.6 && q.q < 0.7 ? 1 : 0), 0, ramp.length - 1)]; }, c.G(o.g || 'horn')); }

// a trophy on a chain: hung from a point of the body, a pendulum with weight. o: at(g) -> point, len, end(c, q)
export const HUNG = (o) => ({ zone: 'low', id: o.id, kn: 5, free: true, body: 'trunk', g: 0.7, damp: 0.93, crease: 1.4, when: o.when, pins: (g) => [{ p: o.at(g), len: (o.len ?? 7) * g.k }], draw(c, N) { const P = N[0], S = strand(P, 2); for (let i = 0; i + 1 < S.length; i++) c.tube([S[i], S[i + 1]], [0.6, 0.6], () => PAL.HERO.leather[i % 2 ? 2 : 1], o.id); o.end(c, P[P.length - 1]); } });
