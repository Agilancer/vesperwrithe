// The sentries of the Red Vigil who go in full harness and stand a head over a man: the red line's bones (../soldiery/_guard.mjs)
// inside plate (../soldiery/_harness.mjs), grown a fifth. What they share beyond that is here: a blade in either hand, and what each
// of them leaves in the air.
import { V3, PAL, M, GD, STEEL, clamp, lerp, step, lum, FG, haft, flatOf, board, strand, cuirass, LIGHT, PLUME } from '../soldiery/_harness.mjs';
import { sweep } from '../../panoply/body.mjs';
export * from '../soldiery/_harness.mjs';
const { add } = V3, rad = Math.PI / 180;
export const { FOES_GARRISON: GA, FOES_BEASTS: BE, PHOBOS: PH } = PAL;
export const VK = 1.2;   // how much bigger than a man
export const VS = GA.steel, VP = GA.porcelain, VR = GA.rose;
// a bowed blade: its spine a -> how far off the straight, its back and its edge a -> [b0, b1] from that; laid as a flat board with the light along its edge
// o: L0 where it begins, L1 its point, bow(a), w(a) -> [back, edge], R its tones (edge, belly, flat, back)
export const bowed = (c, h, U, wr, o) => { const W = flatOf(U, wr), n = 14, top = [], bot = [], B = (a) => { const s = o.bow(a), [p, q] = o.w(a); return [s + p, s + q]; };
  for (let i = 0; i <= n; i++) { const a = lerp(o.L0, o.L1, i / n), [p, q] = B(a); top.push([a, p]); bot.push([a, q]); } const pts = [...top, ...bot.reverse()];
  board(c, h, U, W, pts, (a, b) => { const [p, q] = B(clamp(a, o.L0, o.L1)), e = q - b, t = b - p; if (o.mark) { const m = o.mark(a, e, t, q - p); if (m) return m; } return e < 1.15 ? o.R[0] : e < 2.4 ? o.R[1] : t < 1 ? o.R[3] : o.R[2]; }, { g: o.g, edge: 0.3 }); };
// what the blade in the far hand leaves (the near one's is `arc`)
export const arcF = (o = {}) => { const d = o.d ?? (o.th === 2 ? 6 : 8); return (rig, fr, i) => sweep(rig.sk, fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), (o.s1 ?? rig.suit.wlen) - d, o.s1 ?? rig.suit.wlen, { n: 16, far: true, from: Math.max(0.1, (o.from ?? 0.2) - 0.15), front: o.front ?? 9, R: o.R || LIGHT, pow: 0.7 }); };
// and both at once, in the colour of the house
export const both = (...f) => (rig, fr, i) => f.flatMap((q) => [].concat(q(rig, fr, i)));
// a long stiff quill on the harness's plume threads: a dark rib, a lit upper vane, a shaded lower one, and a barred tip. R: [rib, low, high, tip, tip lit]
export const QUILL = (id, a0, len, R, o = {}) => { const Q = PLUME({ id, root: [6.4, 4.4], a0, curl: -20, len, ramp: R, stiff: 0.94, g: 0.1, ...o });
  Q.draw = (c, N) => { const W = o.w || [0.9, 1.9, 2.2, 1.9, 0.5], L = strand(N[0], 3), r = L.map((_, i) => { const t = (i / (L.length - 1)) * 4, a = Math.min(3, Math.floor(t)); return lerp(W[a], W[a + 1], t - a); }); c.V.tube(L, r, (q) => { const tip = q.q > (o.bar ?? 0.74), hi = q.ny < -0.1; if (Math.abs(q.q - (o.bar ?? 0.74) + 0.14) < 0.03) return R[3]; return tip ? R[hi ? 4 : 3] : R[hi ? 2 : 1]; }, FG.back); }; return Q; };
