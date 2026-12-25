// What grows in the Hanging Gardens and what holds it up (tools/art/phobos/gardens.mjs its rooms, tools/art/phobos/gardenbeds.mjs its
// swinging beds): borders of flowers set head by head, willows, rose arches, the troughs the lawns lie in, and the great chains.
// A flower is a shape of four to nine pixels, lit from the upper left like all else, never one: K is a Town, f the floor.
import { M, IR, E, F, hash, rng, clamp, vnoise, lerp, quad, disc, inRect } from '../mason.mjs';
import { PHOBOS as PH, PHOBOS_B2 as PB, ARMS as A } from '../palette.mjs';
import { LMG, YW, YEWM, LIMEM, clipped, box } from './mansion.mjs';
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI } = Math;

// ---------------------------------------------------------------- flowers
// heads, seen from the front and from the side: 0 shade .. 4 light, '.' nothing
const HEAD = {
  rose: [['.33.', '3432', '2321', '.21.'], ['.343.', '34432', '33221', '.211.'], ['.3.', '342', '.2.']],
  daisy: [['.4.', '4y3', '.3.'], ['4.4', '.y.', '3.3'], ['44', '32']],
  bell: [['.3', '34', '32', '21'], ['3.', '43', '32', '12']],
  lily: [['4..4', '3443', '.33.', '.2..'], ['.4.4', '4433', '.32.']],
  clover: [['.3.', '343', '.2.'], ['34', '32']],
  orange: [['.3.', '343', '321', '.1.']],
};
export const TINT = { crimson: [...A.crimson], pink: [F.pink[1], F.pink[2], F.pink[3], F.pink[4], F.pink[5]], white: [F.cream[0], F.cream[1], F.cream[2], F.cream[3], F.cream[4]], blue: [PH.royal[1], PH.royal[2], PH.royal[3], PH.royal[4], PH.royal[5]], violet: [PH.violet[1], PH.violet[2], PH.violet[3], PH.violet[4], PH.violet[5]], gold: [PH.ochre[1], PH.ochre[2], PH.ochre[3], PH.ochre[4], PH.ochre[5]] };
export const head = (I, x, y, kind, tint, k = 0, d = 0) => { const L = HEAD[kind], G = L[k % L.length], R = TINT[tint]; for (let j = 0; j < G.length; j++) for (let i = 0; i < G[j].length; i++) { const c = G[j][i]; if (c === '.') continue; I.px(x + i, y + j, c === 'y' ? PH.ochre[4] : R[clamp(+c - d, 0, 4)]); } };
const GREEN = (d) => [YW[0], YW[1], LMG[2], LMG[3], LMG[4], LMG[5]].map((_, i, L) => L[clamp(i - d, 0, 5)]);
// a border: what stands in a bed from x0 to x1 on the floor f, `h` high at its tallest. Drawn straight on the picture (I), back row first.
// kinds: rose (bushes with their heads set over them), lavender (spikes), lawn (a turf with daisies), nursery (young stuff in rows), clover, lily
export function border(I, x0, x1, f, kind, h, o = {}) {
  const sd = o.sd ?? round(x0 + f), r = rng(sd * 7 + 3), dk = o.dark ?? 0, w = x1 - x0, edge = (x) => clamp(min(x - x0 + 2, x1 - x + 1) / 9);
  const stem = (x, y0, y1, lean, G, c) => { for (let y = y0; y > y1; y--) { const t = (y0 - y) / max(1, y0 - y1); I.px(round(x + lean * t * t), y, G[t > 0.7 ? c + 1 : c]); } return round(x + lean); };
  const leaf = (x, y, d, G, c) => { I.px(x + d, y, G[c]); I.px(x + 2 * d, y - 1, G[c + 1]); I.px(x + 3 * d, y - 1, G[c]); };
  const bush = (top, G, den) => { for (let x = x0; x < x1; x++) { const T = f - round(top * edge(x) * (0.66 + 0.5 * vnoise(x / 6, sd, 3))); for (let y = T; y < f; y++) { const q = vnoise(x / 2.4, y / 2.1, sd + 5), v = (y - T) / max(1, f - T); if (y < T + 2 && q < 0.4) continue; if (q < den) continue; I.px(x, y, G[clamp(round(3.4 - v * 2.6 + (q - 0.5) * 3.2), 0, 5)]); } } };
  const G0 = GREEN(1 + dk), G1 = GREEN(dk);
  if (kind === 'lavender') { bush(h * 0.42, G0, 0.05); for (const back of [1, 0]) for (let x = x0 + 2 + back * 2; x < x1 - 1; x += 4) { const H = h * (0.72 + 0.34 * r()) * edge(x) + (back ? 3 : 0), l = (r() - 0.4) * 5, X = stem(x, f - round(h * 0.2), f - round(H * 0.55), l * 0.6, G1, back ? 1 : 2), T = f - round(H), R = TINT[o.tint || 'violet'], n = round(H * 0.5); for (let j = 0; j < n; j++) { const y = T + j, c = clamp((back ? 1 : 2) + (j < n * 0.4 ? 1 : 0) - dk, 0, 4), X1 = X + round(l * 0.12 * (1 - j / n)); I.px(X1, y, R[c]); if (j % 3 !== 2 && j) { I.px(X1 + 1, y, R[max(0, c - 1)]); if (j > n * 0.3) I.px(X1 - 1, y, R[min(4, c + 1)]); } } } return; }
  if (kind === 'rose') { bush(h * 0.86, G1, 0.08); const T = o.tints || ['crimson', 'crimson', 'pink']; const n = round(w / 5.4); for (let i = 0; i < n; i++) { const x = x0 + 3 + ((i + 0.25 + 0.5 * r()) / n) * (w - 9), y = f - round(h * edge(x) * (0.36 + 0.6 * ((i * 0.618) % 1))); head(I, round(x), y - 2, 'rose', T[i % T.length], i, dk); } for (let i = 0; i < n * 0.7; i++) { const x = round(x0 + 4 + r() * (w - 8)); leaf(x, f - round(h * edge(x) * (0.3 + 0.5 * r())), r() < 0.5 ? 1 : -1, G1, 3); } return; }
  if (kind === 'lawn' || kind === 'clover') { const cl = kind === 'clover'; for (let x = x0; x < x1; x++) { const H = 2 + round((cl ? 3 : 2.6) * vnoise(x / 3, sd, 4) + (hash(x, sd) > 0.7 ? 2 : 0)), l = hash(x, sd, 5) > 0.5 ? 1 : 0; for (let j = 0; j < H; j++) I.px(x + (j > H - 2 ? l : 0), f - 1 - j, G1[clamp(2 + (j > H * 0.4 ? 1 : 0) + (j > H * 0.75 ? 1 : 0), 0, 5)]); } for (let x = x0 + 3, i = 0; x < x1 - 5; x += 5 + floor(r() * (cl ? 5 : 11)), i++) { const H = round((cl ? 5 : 4) + r() * h * 0.45); stem(x + 1, f - 1, f - H, 0, G1, 2); head(I, x, f - H - 2, cl ? 'clover' : 'daisy', cl ? ['violet', 'pink', 'white'][i % 3] : i % 4 === 2 ? 'gold' : 'white', i, dk); } return; }
  if (kind === 'nursery') { for (let x = x0 + 4, i = 0; x < x1 - 3; x += 9, i++) { const H = round(h * (0.55 + 0.4 * r())), k = i % 3; stem(x, f, f - H, (r() - 0.5) * 3, G1, 2); for (let j = 3; j < H; j += 3) leaf(x, f - j, j % 2 ? 1 : -1, G1, 2 + (j > H * 0.5 ? 1 : 0)); if (k === 0) head(I, x - 1, f - H - 3, 'rose', 'pink', 2, dk); if (k === 1) head(I, x - 1, f - H - 3, 'bell', 'blue', i, dk); } return; }
  if (kind === 'lily') { for (let x = x0 + 2, i = 0; x < x1 - 4; x += 6, i++) { const H = round(h * (0.5 + 0.5 * r()) * edge(x)), X = stem(x, f, f - H, (r() - 0.5) * 4, G1, 2); leaf(x, f - 3, i % 2 ? 1 : -1, G1, 2); if (i % 2 === 0) head(I, X - 1, f - H - 3, 'lily', o.tint || 'white', i, dk); } return; }
  if (kind === 'bells') { bush(h * 0.4, G0, 0.1); for (let x = x0 + 3, i = 0; x < x1 - 3; x += 7, i++) { const H = round(h * (0.7 + 0.3 * r()) * edge(x)), X = stem(x, f, f - H, 1.5, G1, 2); for (let j = 0; j < H * 0.5; j += 4) head(I, X - (j % 8 ? 2 : -1), f - H + j, 'bell', o.tint || 'blue', j >> 2, dk); } }
}
export const plant = (K, x0, x1, f, kind, h, o) => K.after.push((I) => border(I, round(x0), round(x1), round(f), kind, h, o));
// oranges, roses and the like set about in a mass of leaves
export const dotted = (K, x0, y0, x1, y1, n, kind, tints, sd = 3, inside) => K.after.push((I) => { const r = rng(sd * 13 + 5); for (let i = 0, g = 0; i < n && g < n * 9; g++) { const x = round(lerp(x0, x1, r())), y = round(lerp(y0, y1, r())); if (inside ? !inside(x + 1, y + 1) : !I.a(x + 1, y + 1)) continue; head(I, x, y, kind, tints[i % tints.length], i); i++; } });
// a strand of leaves hanging down from (x, y): ivy, or a willow's withy (o.w)
export const strand = (I, x, y, L, sd, G, o = {}) => { let X = x; const sw = (o.out ?? 0) / max(1, L); for (let j = 0; j < L; j++) { const v = j / L, Xi = round(X + sw * L * sin(v * PI * 0.5)); I.px(Xi, y + j, G[1]); if (j % 3 === 0) { const s = (j / 3 + sd) % 2 ? 1 : -1, t = 2 + (hash(j, sd) > 0.55 ? 1 : 0) - (v > 0.8 ? 1 : 0); if (o.w) { I.px(Xi + s, y + j, G[t]); I.px(Xi + s, y + j + 1, G[t]); I.px(Xi + s * 2, y + j + 2, G[max(0, t - 1)]); } else for (const [i, k, q] of [[1, 0, 0], [2, 0, 1], [1, 1, -1], [2, 1, 0], [3, 1, -1]]) I.px(Xi + s * i, y + j + k, G[clamp(t + q, 0, 5)]); } if (!o.w && hash(j, sd, 3) < 0.14) X += hash(j, sd, 4) < 0.5 ? 1 : -1; } };
export const IVY = [YW[0], YW[1], YW[2], YW[3], YW[4], YW[5]], WILLOW = [YW[1], LMG[1], LMG[2], LMG[3], LMG[4], LMG[5]];
export const trails = (K, x0, x1, y, L, o = {}) => K.after.push((I) => { const r = rng(round(x0) * 3 + 11); for (let x = x0 + 2; x < x1 - 2; x += (o.p ?? 9) * (0.5 + r())) if (r() < (o.den ?? 0.8)) { const l = round(L * (0.35 + 0.75 * r())); strand(I, round(x), round(y), l, round(x), o.G || IVY); if (o.bloom && r() < 0.5) head(I, round(x) - 1, round(y + l * 0.7), 'rose', o.bloom, round(x)); } });

// ---------------------------------------------------------------- trees
const BARK = { ...M.oak, R: [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], PH.leather[4]], b: 2.2, amp: 3.4 };
// a weeping willow: a leaning bole, boughs up and out, its hair down on all sides to within `gap` of the ground
export function willow(K, x, f, h, o = {}) {
  const z = o.z ?? -6, W = o.w ?? h * 0.62, d = o.d ?? 1, top = f - h, sd = o.sd ?? round(x), r = rng(sd * 5 + 1), gap = o.gap ?? 20, X = (v) => x + d * h * 0.1 * sin(v * PI);
  for (let i = 0; i < 8; i++) K.timber(X(i / 8), f - (i / 8) * h * 0.6, X((i + 1) / 8), f - ((i + 1) / 8) * h * 0.6 - 1, lerp(h * 0.1, h * 0.06, i / 8), BARK, { z, wob: 1.6, rough: 0.2, r1: 0.95 }); for (const s of [-1, 1]) K.timber(x, f - 9, x + s * h * 0.09, f, h * 0.045, BARK, { z: z + 1, wob: 0.8 });
  const B = []; for (const [a, l] of [[-1, 0.72], [-0.55, 0.9], [-0.1, 1], [0.4, 0.94], [0.9, 0.74]]) { const ex = X(1) + a * W * 0.62, ey = top + h * (0.3 - 0.24 * l); B.push([ex, ey]); K.timber(X(0.6), f - h * 0.56, ex, ey + 8, h * 0.035, BARK, { z: z - 1, wob: 2, bow: -a * 9, r1: 0.4 }); }
  const dome = (a) => { const u = (a - X(1)) / W; return abs(u) < 1 ? top + h * 0.05 + h * 0.34 * (1 - sqrt(1 - u * u)) + (vnoise(a / 13, sd, 3) - 0.5) * 14 : 1e6; };
  // the head: a mass of it, then the withies in three depths, those behind darkest, parted before the bole
  clipped(K, (p, q) => q > dome(p) && q < dome(p) + h * 0.3 + 14 * vnoise(p / 9, sd, 8), [X(1) - W, top - 12, X(1) + W, top + h * 0.8], (p, q) => z + 6 + 9 * sqrt(max(0, 1 - ((p - X(1)) / W) ** 2)), { mt: { ...LIMEM, b: 2.1 }, sd, rag: 3.4, t: (p, q) => 0.7 - 2.4 * clamp((q - dome(p)) / (h * 0.36)) });
  K.after.push((I) => { for (const dep of [2, 1, 0]) for (let a = X(1) - W + 3 + dep; a < X(1) + W - 3; a += (dep ? 4.6 : 6.4) * (0.7 + 0.6 * r())) { const u = (a - X(1)) / W, y = round(dome(a) + h * (0.1 + 0.15 * r())), low = f - gap - (0.5 + r()) * h * (dep ? 0.1 : 0.2) - (abs(u) < 0.26 && !dep ? h * 0.24 : 0) - h * 0.1 * abs(u); if (low - y < 12) continue; const G = WILLOW.map((_, i) => WILLOW[clamp(i - dep + (u > 0.35 ? 1 : u < -0.4 ? -1 : 0) * (dep ? 0 : 1), 0, 5)]); strand(I, round(a), y, round(low - y), floor(r() * 99), G, { w: 1, out: u * 11 }); } });
}
// a rose arch over a walk: two posts, a bow of laths, and the roses all over it. x0..x1 its posts, h to its crown
export function roseArch(K, x0, x1, f, h, o = {}) {
  const z = o.z ?? -4, c = (x0 + x1) / 2, R = (x1 - x0) / 2, y0 = f - h + R, mt = { ...M.iron, b: 2 }, sd = o.sd ?? round(x0), d = (p, q) => (q < y0 ? hypot(p + 0.5 - c, q + 0.5 - y0) - R : min(abs(p + 0.5 - x0), abs(p + 0.5 - x1)) * (abs(p + 0.5 - c) < R ? -1 : 1));
  for (const x of [x0, x1]) for (const e of [-4, 4]) K.timber(x + e, f, x + e, y0, 2, mt, { z, wob: 0, rough: 0 }); for (let y = y0; y < f - 6; y += 13) for (const x of [x0, x1]) K.timber(x - 4, y, x + 4, y + 7, 1.6, mt, { z: z + 1, wob: 0, rough: 0 }); K.field([x0 - 6, y0 - R - 6, x1 + 6, y0], (p, q) => { const e = abs(d(p, q)); return q < y0 && e > 3 && e < 5; }, () => z, mt, {});
  const leaf = (p, q) => abs(d(p, q)) < 5 + 7 * vnoise(p / 8, q / 8, sd) + (q < y0 ? 2 : 0) && vnoise(p / 5, q / 5, sd + 2) > (q > f - h * 0.35 ? 0.5 : 0.22); clipped(K, (p, q) => q < f && leaf(p, q), [x0 - 15, f - h - 15, x1 + 15, f], (p, q) => z + 5 - abs(d(p, q)) * 0.2, { sd, rag: 2, t: (p, q) => 0.4 - clamp((q - f + h) / h) }); dotted(K, x0 - 12, f - h - 12, x1 + 12, f - 12, round((h * 2 + R) / 8), 'rose', o.tints || ['crimson', 'pink', 'crimson'], sd, leaf);
}
// a cypress: a tall flame of dark yew
export const cypress = (K, x, f, h, o = {}) => { const w = o.w ?? h * 0.12, z = o.z ?? -10; K.timber(x, f, x, f - h * 0.12, 6, BARK, { z, wob: 0.4 }); clipped(K, (p, q) => { const v = (f - q) / h; return v > 0.05 && v < 1 && abs(p + 0.5 - x) < w * sin(min(1, (v - 0.02) * 2.1) * PI * 0.5) * (1 - v) ** 0.55 * 1.15 + 1; }, [x - w - 4, f - h - 2, x + w + 4, f], (p, q) => z + 7 * sqrt(max(0, 1 - ((p + 0.5 - x) / (w + 1)) ** 2)), { mt: { ...YEWM, b: o.b ?? 2.1 }, sd: round(x), rag: 2.2, t: (p, q) => ((q + round((p - x) * 0.7)) % 11 < 2 ? -0.7 : 0.1) }); };

// ---------------------------------------------------------------- what it all hangs by
// a great chain: links as long as his arm, face on and edge on by turns, plumb from y0 down to its shackle on the lawn at y1
export function great(K, x, y0, y1, o = {}) {
  x = round(x); const z = o.z ?? 6, mt = { ...M.iron, b: o.b ?? 2.2, amp: 3.4, lick: 1 }, P = 17, yb = y1 - 15;
  for (let y = yb, i = 0; y > y0 - P; y -= P, i++) { if (i % 2) K.slab(quad(x - 1.6, y - 21, 4, 23), mt, { z: z + 2, bev: 1.6, h: 2.4 }); else K.slab((p, q) => { const v = clamp(q + 0.5, y - 15, y - 4), e = hypot(p + 0.5 - x, q + 0.5 - v); return e < 5.6 && e > 2.5; }, mt, { box: [x - 7, y - 22, x + 7, y + 3], z, bev: 1.6, h: 2.4 }); }
  if (o.foot === false) return; K.slab((p, q) => { const e = hypot(p + 0.5 - x, q + 0.5 - yb - 4); return e < 7.6 && e > 3.4; }, mt, { box: [x - 9, yb - 5, x + 9, yb + 13], z: z + 3, bev: 1.8, h: 2.8 }); K.slab(quad(x - 10, y1 - 5, 20, 5), mt, { z: z + 5, bev: 1.6 }); for (const s of [-1, 1]) K.slab(disc(x + s * 7, y1 - 6, 2.4), mt, { box: box(x + s * 7, y1 - 6, 4), z: z + 7, bev: 1.2 });
}
// an iron strap round a trough, its rivets, and the eye on it
export const strap = (T, x, y, h, z = 9) => { const mt = { ...M.iron, b: 2.1, amp: 3.2 }; T.slab(quad(x - 5, y, 10, h), mt, { z, bev: 1.6, h: 2 }); for (let b = y + 6; b < y + h - 2; b += 9) T.slab(disc(x, b, 2), mt, { box: box(x, b, 3), z: z + 3, bev: 1, t: 0.6 }); };
export { IR, inRect };
