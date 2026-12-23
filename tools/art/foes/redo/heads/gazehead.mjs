// The Cyclops Head, remade: a giant's head with one eye and no body: a bald pale brow, a nob of horn, an ear, a wide jaw with two tusks
// standing up out of it, and under it the same torn red strands it always trailed.
import { clay, egg, ball, bar, box, rope, turn3, go, join, cut, pair, set, both, slab, STUFF, PAL, stage, bakeTable, S, TAU, lerp, clamp } from './_heads.mjs';
const { ENV, FOES_DEAD: FD, ZOMBIE: Z } = PAL, SK = Z.fleshB, EYE = FD.gaze, IV = PAL.ARMS.ivory, RED = [ENV.blood[0], ENV.blood[1], ENV.blood[1], ENV.blood[2], ENV.blood[2], ENV.blood[3]];
export const K = { w: 9, h: 28 };
const E0 = [6.6, -3.2, 0], ER = 4.9;                                            // the eye: where it sits, how big
const head = (r) => cut(0.6, join(2.6, egg([-1.4, -5, 0], [9.6, 9, 8.8]), egg([1.6, 5.4, 0], [7.4, 5.6, 7.2])), ball(E0, r + 0.5));
const brow0 = join(1.6, bar([8.4, -8 , -4.6], [10.6, -7.4, 0], 1.7, 2), bar([10.6, -7.4, 0], [8.4, -8, 4.6], 2, 1.7));
const brow = (u) => (u ? set(brow0, [0, -u, 0]) : brow0);
const nose = join(0.8, egg([10.4, 1.9, 0], [2.2, 1.35, 1.7]), pair(ball([9.6, 2.5, 1.9], 0.9)));
const jaw = cut(0.3, join(1.6, egg([3, 9.4, 0], [7.8, 3.9, 7.2]), bar([9.2, 9.2, -3.8], [9.2, 9.2, 3.8], 1.9)), box([9, 5.4, 0], [5, 1.5, 7], 0.3));
const ear = join(1, egg([-3.6, -1.4, 9.4], [2.6, 3.2, 1.1], [0, -20, 0]), bar([-4.4, -3, 9.4], [-7.4, -7, 11], 1.3, 0.5));
const horn = bar([3.4, -12.4, 1], [5.2, -17, 1.6], 2.3, 0.9), stump = bar([3.2, -12, 1], [4.2, -14, 1.3], 2.8, 2.4);
// p: [x, y] the middle of it from the feet; nod, yaw; lid 0 open .. 1 shut, wide < 0; look [up/down, side] px; glow; jaw: the mouth; hang: phase of the strands
export function paint(st, f, p) {
  const c = clay(st), T = [p.yaw ?? 56, p.nod || 0, p.lean ?? 4], at = [p.x || 0, -(p.y ?? 17), 0], lid = p.lid ?? 0.22, g = p.glow || 0, mo = p.jaw || 0, er = ER + (p.wide || 0) * 0.45;
  const str = p.flat === 1 ? Array.from({ length: 5 }, (_, i) => { const a = 2 + i * 1.6, n = [9, 12, 10, 13, 8][i]; return rope([[-1, a - 1, S(i * 2.2) * 4], [2 + n * 0.5, a + 3.4, S(i * 2.2) * 4.4], [3 + n, 10 - (i & 1), S(i * 2.2) * 4]], [1.7, 1.35, 0.5]); }) : Array.from({ length: 6 }, (_, i) => { const a = -5 + i * 2, w = S((p.hang || 0) + i * 1.3), n = [6, 9, 7.4, 10, 7, 5][i] * (p.flat ? 0.45 : 1); return rope([[a, 9, S(i * 2.2) * 4], [a - 0.4 + w * 0.6 - (p.trail || 0) * 0.3, 9 + n * 0.5, S(i * 2.2) * 4.4], [a - 0.8 + w * 1.6 - (p.trail || 0), 9 + n, S(i * 2.2) * 4]], [1.7, 1.35, 0.5]); });
  c.body({ f: join(0, ...str), at, turn: [0, p.flat === 1 ? 0 : (p.nod || 0) * 0.4, 0], mid: p.flat === 1 ? [8, 5, 0] : [0, 13, 0], r: p.flat === 1 ? 16 : 13, R: RED, th: STUFF.wet, id: 5, shade: 0 });
  const vein = ({ x, y, z, v }) => { if (x > 8.4 && y > 0.2 && y < 3.4 && Math.abs(z) < 2.6) return 1; if (y > 4.2 && y < 6.6 && x > 5) return -2; if (Math.hypot(x - 1, (y + 12) * 1.4, z - 3) < 3.4) return -1; return 0; };
  const b = c.body({ f: join(1.4, head(er), brow(p.wide || 0), nose, p.flatEar ? set(ear, [-3.4, 1, -2.4], [34, -30, 0]) : ear), at, turn: T, mid: [1, -1, 1], r: 17, R: SK, th: STUFF.skin, tone: vein, id: 1 });
  c.body({ f: jaw, at, turn: [T[0], T[1] + mo, T[2]], mid: [4, 9, 0], r: 11, R: SK, th: STUFF.skin, id: 2 });
  c.body({ f: pair(rope([[9.6, 8, 3.9], [11, 5, 4.4], [10.6, 1.8, 4.5]], [1.45, 1.2, 0.35])), at, turn: [T[0], T[1] + mo, T[2]], mid: [10, 4, 0], r: 7, R: IV, th: STUFF.bone, id: 3, tone: ({ z }) => (z < 0 ? -2 : 0) });
  c.body({ f: egg([4.6, 6, 0], [5, 1.7 + mo * 0.05, 5.4]), at, turn: T, mid: [4.6, 6, 0], r: 6, R: [FD.marrow[0], FD.marrow[0], FD.marrow[0], FD.marrow[0], FD.marrow[1], FD.marrow[1]], ghost: 1, id: 9 });
  c.body({ f: horn, at, turn: T, mid: [4.4, -15, 1], r: 5, R: IV, d: -1, th: STUFF.bone, id: 4 });
  c.body({ f: stump, at, turn: T, mid: [3.6, -13, 1], r: 4.6, R: SK, d: -1, id: 6 });
  // the eye: a wet ball, the red of it looking where it looks, and the two lids that close over it
  const L = p.look || [0, 0], iris = [E0[0] + er, E0[1] + L[1], L[0]];
  c.body({ f: ball(E0, er), at, turn: T, mid: E0, r: er + 0.5, R: [EYE[1], EYE[4], EYE[5], EYE[5], IV[4], IV[4]], th: STUFF.wet, id: 7, ao: 0, shade: g ? 0 : 1, ramps: [EYE],
    tone: ({ x, y, z }) => { const d = Math.hypot(x - iris[0], y - iris[1], z - iris[2]); if (g > 1) return { c: d < 2.4 ? IV[4] : d < 3.6 ? EYE[5] : EYE[4] }; return d < 1.35 ? { c: EYE[0] } : d < 2.7 ? { c: g ? EYE[4] : d < 2 ? EYE[3] : EYE[2] } : d < 3.1 ? { c: EYE[1] } : 0; } });
  const o = lerp(-4.4, 4.8, clamp(lid)), u = lerp(4.2, 1.6, clamp(lid * 1.2));   // the edge of the upper lid, and the lower
  c.body({ f: both(0.2, ball(E0, er + 0.9), (x, y, z) => Math.min((y - E0[1]) - o + z * z * 0.06, (E0[1] - y) + u + z * z * 0.03)), at, turn: T, mid: E0, r: er + 1.2, R: SK, th: STUFF.skin, d: -1, id: 8, ramps: [EYE], tone: p.leak ? ({ y, z }) => (Math.abs(y - E0[1] - 1.6 + z * z * 0.05) < (p.leak > 1 ? 1.1 : 0.6) ? { c: EYE[p.leak > 1 ? 5 : 4] } : 0) : lid > 0.75 ? ({ y, z }) => (Math.abs(y - E0[1] - 1.7 + z * z * 0.05) < 0.62 ? { c: Math.abs(z) > 3.5 ? EYE[2] : EYE[0] } : 0) : undefined });
  const { box } = c.bake({ gap: 3.4 });
  if (p.rays) st.part((Q) => { const M = turn3(T), o0 = go(M, E0, at); for (let i = 0; i < 5; i++) { const z = 4.4 - i * 2, q = go(M, [E0[0] + Math.sqrt(Math.max(1, er * er - z * z)) + 0.6, E0[1] + 1.7 - z * z * 0.05, z], at), X = q[0] + st.frame.ox, YY = q[1] + st.frame.oy, a = Math.atan2(q[1] - o0[1] - 1.5 + (i - 2) * 1.4, q[0] - o0[0] + 1.5) + ((p.rays & 1) - 0.5) * 0.16, n = 3.4 + ((i * 3 + p.rays * 2) % 4) + p.rays * 0.7; for (let k = 1; k < n; k += 0.6) Q.px(Math.round(X + Math.cos(a) * k), Math.round(YY + S(a) * k), EYE[k > n - 2 ? 3 : k > n - 4 ? 4 : 5]); } });
  return { body: [box[0], box[1], box[2], Math.min(box[3], 33)], keep: (q) => EYE.includes(q) && q !== EYE[0] };
}
const Y = 18, bob = (n, dur, a, o = () => ({})) => Array.from({ length: n }, (_, i) => [dur, { y: Y + 1.2 * S((i * TAU) / n), hang: (i * TAU) / n, nod: a * S((i * TAU) / n + 1), ...o(i) }]);
const TABLE = {
  idle: { loop: true, keys: bob(8, 7, 2, (i) => ({ lid: i === 5 ? 1 : i === 4 ? 0.6 : 0.2, look: [i < 3 ? -0.8 : 0.4, 0] })) },
  walk: { loop: true, keys: bob(6, 5, 3, (i) => ({ trail: 3, lid: 0.3, nod: 5 + 2 * S(i) })) },
  stare: { sfx: {}, tell: [1, 'heavy', 20], keys: [[8, { y: Y, lid: 0, nod: -3, hang: 1, wide: 1 }], [5, { y: Y, lid: -0.2, nod: -6, glow: 1, wide: 2, hang: 2, jaw: 6 }], [5, { y: Y, lid: -0.25, nod: -7, glow: 1, wide: 2, hang: 3, jaw: 8, x: -1 }], [10, { y: Y, lid: -0.3, nod: -8, glow: 1, wide: 2, hang: 4, jaw: 10, x: -1 }]] },
  beam: { loop: true, keys: [[3, { y: Y, lid: -0.3, nod: -3, glow: 2, wide: 2, jaw: 16, hang: 1, trail: 3 }], [3, { y: Y, lid: -0.3, nod: -4, glow: 2, wide: 2, jaw: 14, hang: 2.6, trail: 4, x: -1 }]] },
  shut: { keys: [[4, { y: Y - 1, lid: 0.8, nod: 8, hang: 1 }], [10, { y: Y - 2, lid: 1, nod: 14, hang: 2, jaw: 3 }], [10, { y: Y - 2, lid: 1, nod: 12, hang: 3.4, jaw: 6 }], [10, { y: Y - 1, lid: 1, nod: 13, hang: 5, jaw: 3 }], [6, { y: Y, lid: 0.6, nod: 4, hang: 6 }]] },
  // screwed tight, shaking, the light leaking round the lid; then wide open
  glare: { tell: [2, 'glint', 24, [10, -22, 6, 6]], ev: { 8: 'flash' }, pt: { 8: [10, -21] }, keys: [[5, { y: Y, lid: 0.7, nod: 6, hang: 0 }], [5, { y: Y - 2, lid: 1, nod: 18, hang: 1, jaw: -4, x: -2, flatEar: 1 }], ...[0, 1, 2, 3, 4, 5].map((i) => [i < 5 ? 4 : 6, { y: Y - 3 + (i & 1), lid: 1.1, leak: 1 + (i > 2), nod: 25 + (i & 1) * 3, hang: 1 + i, jaw: -5, x: i & 1 ? -4 : -3, flatEar: 1, rays: 1 + i }]), [5, { y: Y + 1, lid: -0.5, glow: 2, wide: 2, x: 2, nod: -14, jaw: 26, hang: 2, trail: 3 }], [8, { y: Y + 1, lid: -0.4, glow: 1, nod: -10, jaw: 20, hang: 3 }], [10, { y: Y, lid: 0.9, nod: 6, hang: 4 }], [12, { y: Y - 1, lid: 1, nod: 10, hang: 5, jaw: 4 }], [6, { y: Y, lid: 0.4, nod: 3, hang: 6 }]] },
  guard: { keys: [[3, { y: Y, lid: 0.5, nod: -16, hang: 0 }], [3, { y: Y, lid: 0.55, nod: -38, jaw: -3, hang: 1, x: -1, look: [0, 1.4] }], [15, { y: Y, lid: 0.6, nod: -46, jaw: -3, hang: 2, x: -2, look: [0, 1.8] }], [15, { y: Y - 1, lid: 0.6, nod: -47, jaw: -3, hang: 3.4, x: -2, look: [0, 1.8] }], [4, { y: Y, lid: 0.4, nod: -20, hang: 5 }], [4, { y: Y, lid: 0.2, nod: -4, hang: 6 }]] },
  jolt: { keys: [[3, { y: Y, lid: 1, nod: -58, jaw: -3, hang: 2, x: -5, trail: -3 }], [4, { y: Y, lid: 0.8, nod: -34, hang: 3, x: -4 }], [5, { y: Y, lid: 0.4, nod: -8, hang: 5, x: -1 }]] },
  hurt: { keys: [[3, { y: Y + 1, lid: -0.3, nod: -20, jaw: 22, hang: 1, x: -3, trail: -4 }], [5, { y: Y, lid: 1, nod: -8, jaw: 12, hang: 3, x: -2 }], [4, { y: Y, lid: 0.5, nod: 6, jaw: 2, hang: 5 }]] },
  // the eye rolls up, it drops, rolls on to the back of its head and lies looking at nothing
  death: { sfx: { 4: 'thud' }, keys: [[4, { y: Y + 1, lid: -0.4, nod: -18, jaw: 30, hang: 1, trail: -3 }], [5, { y: Y, lid: -0.1, look: [0, -2.4], nod: -8, jaw: 20, hang: 3 }], [4, { y: 15, lid: 0.3, look: [0, -2.6], nod: 10, jaw: 8, hang: 4 }], [5, { y: 13, lid: 0.5, look: [0, -2.6], nod: -14, jaw: 12, hang: 5, flat: 0.5 }], [5, { y: 12, lid: 0.6, look: [0, -2.6], nod: -48, jaw: 16, hang: 5, flat: 1 }], [5, { y: 11.4, lid: 0.8, nod: -76, jaw: 12, flat: 1 }], [40, { y: 11.2, lid: 0.85, nod: -72, jaw: 14, flat: 1 }]] },
};
const st0 = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 's', j: i }); return [st.frame.img, ...st.P([0, -60])]; };
// the sight: a thin broken line; the gaze: a hard bar, white at heart, its edges running; both tile every 16 px from their left end
const sight = (i) => { const [L, x, y] = st0(i); for (let k = 0; k < 16; k++) if ((k + i * 4) % 8 < 5) L.px(x + k, y, EYE[(k + i * 4) % 8 < 2 ? 4 : 3]); return { img: L, ox: x, oy: y }; };
const beam = (i) => { const [L, x, y] = st0(i); for (let k = 0; k < 16; k++) { const w = Math.round(3.4 + 0.9 * S((k + i * 4) * TAU / 8)), v = Math.round(3.4 + 0.9 * S((k + i * 4) * TAU / 8 + 2)); for (let j = -w; j <= v; j++) { const e = Math.min(j + w, v - j); L.px(x + k, y + j, e === 0 ? EYE[2] : e === 1 ? EYE[3] : Math.abs(j) < 1.5 ? IV[4] : EYE[4]); } } return { img: L, ox: x, oy: y }; };
// the flash: thin rays thrown out before it as far as it hurts (98 px), out in one frame and gone in five; a small hot star at the eye
const flash = (i) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: 's', j: i }, { w: 260, h: 224, ox: 100 }), L = st.frame.img, [x, y] = st.P([0, -100]), r1 = [58, 96, 98, 98, 98][i], r0 = [0, 4, 22, 48, 74][i];
  for (let k = 0; k < 9; k++) { const a = -0.62 + k * 0.155, n = r1 * (k & 1 ? 0.78 : 1) * (1 - Math.abs(k - 4) * 0.02), w = [2.6, 2.2, 1.7, 1.2, 0.8][i] * (k & 1 ? 0.7 : 1); for (let q = r0 * (k & 1 ? 0.8 : 1); q < n; q += 0.4) { const v = Math.max(0.5, w * (1 - q / (n + 6)) + 0.3), cx = Math.cos(a) * q, cy = S(a) * q; for (let j = -v; j <= v; j += 0.5) L.px(Math.round(x + cx - S(a) * j), Math.round(y + cy + Math.cos(a) * j), Math.abs(j) < v * 0.4 && i < 3 ? EYE[5] : EYE[i > 2 ? 3 : 4]); } }
  if (i < 3) for (let b = -13; b <= 13; b++) for (let a = -13; a <= 13; a++) { const d = Math.hypot(a, b), e = [12, 9, 5][i] * (0.45 + 0.55 * Math.pow(Math.abs(Math.cos(Math.atan2(b, a) * 2)), 3)) - d; if (e > 0) L.px(x + a, y + b, e > 2.4 ? IV[4] : EYE[5]); }
  return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { sight: [0, 1].map(sight), beam: [0, 1].map(beam), flash: [0, 1, 2, 3, 4].map(flash) } });
