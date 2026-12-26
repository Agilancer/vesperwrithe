// The bells he strikes (`bell` in src/gins.js): bronze, turned on a lathe, hung by a crown of loops under a headstock. A bell is painted at every
// angle it swings to, its surface worked out leaning, never a turned bitmap. Origin: the pin it swings on.
import { make, bar, rivet, after, MT, KIT, E, INK, sin, cos, abs, max, sqrt, PI, clamp, hash } from './_kit.mjs';
export const SIZE = { 0: { r: 15, h: 27 }, 1: { r: 23, h: 42 } }, LEANS = 5;   // a common one and a great one; how many steps it leans either way (6 degrees each)
// half its width, from the crown (0) to the lip (1): a shoulder, a waist, and the sound-bow flaring out at the foot
const PROF = [[0, 0.3], [0.05, 0.42], [0.14, 0.52], [0.34, 0.56], [0.58, 0.61], [0.76, 0.7], [0.9, 0.86], [1, 1]];
const prof = (u) => { for (let i = 1; i < PROF.length; i++) if (u <= PROF[i][0]) { const [a, x] = PROF[i - 1], [b, y] = PROF[i]; return x + ((y - x) * (u - a)) / (b - a); } return 1; };
export function bell(size, k) {
  const { r, h } = SIZE[size], a = (k * 6 * PI) / 180, W = r * 2 + h + 12, cx = W >> 1, cy = 6, H = h + 22, ca = cos(a), sa = sin(a);
  const at = (x, y) => { const p = x + 0.5 - cx, q = y + 0.5 - cy; return [p * sa + q * ca, p * ca - q * sa]; }, top = size ? 5 : 4;   // [down its length, across it]
  return make(W, H, cx, cy, (K) => {
    const m = MT.brass, swing = -a * 0.9;   // (the clapper is thrown the other way)
    { const px = cx + sin(a) * (h + top - 6) , py = cy + ca * (h + top - 6), ex = px + sin(a + swing * 1.6) * 9, ey = py + cos(a + swing * 1.6) * 9, R = size ? 4 : 3; K.field([ex - R - 1, ey - R - 1, ex + R + 1, ey + R + 1], (x, y) => (x + 0.5 - ex) ** 2 + (y + 0.5 - ey) ** 2 < R * R, (x, y) => 1 + sqrt(max(0, R * R - (x + 0.5 - ex) ** 2 - (y + 0.5 - ey) ** 2)), MT.iron, {}); }
    // the crown: three loops the pin goes through
    K.field([0, 0, W, H], (x, y) => { const [u, v] = at(x, y); return u > -3 && u < top + 1 && abs(v) < (size ? 7 : 5) && !(u > 0 && u < top - 1.6 && abs(abs(v) - (size ? 3.4 : 2.4)) < 1.1); }, (x, y) => { const [, v] = at(x, y); return 6 + 2 * cos(v * 1.2); }, MT.brass, { t: () => 0.4 });
    const rimS = (u) => (u > 0.93 ? 0.7 : u > 0.885 && u <= 0.93 ? -1.5 : u > 0.73 && u < 0.765 ? -1.3 : u > 0.69 && u <= 0.73 ? 0.6 : u > 0.2 && u < 0.235 ? -1.2 : u > 0.165 && u <= 0.2 ? 0.5 : size && u > 0.27 && u < 0.295 ? -1 : 0);
    K.field([0, 0, W, H], (x, y) => { const [u, v] = at(x, y), q = (u - top) / h; return q >= 0 && q <= 1 && abs(v) < r * prof(q); }, (x, y) => { const [u, v] = at(x, y), p = r * prof(clamp((u - top) / h, 0, 1)); return 8 + sqrt(max(0, p * p - v * v)) * 0.95; }, m, { t: (x, y) => { const [u, v] = at(x, y), q = (u - top) / h, e = v / (r * prof(clamp(q, 0, 1))); return rimS(q) + (e > 0.3 && e < 0.86 ? 0.9 : 0); } });
    void hash;
  }, { sd: 41 });
}
// the headstock it hangs under: a baulk of the skin's own long timber or iron, strapped, an eye at each end for its rods. Origin: the pin
export function stock(skin, size) {
  const w = SIZE[size].r + 9, k = KIT[skin], body = skin === 'stone' || skin === 'gilt' ? MT.oak : k.body, fit = skin === 'gilt' ? MT.gilt : k.fit;
  return make(w * 2 + 8, 22, w + 4, 14, (K) => {
    const cx = w + 4; bar(K, cx - w, 3, w * 2, 8, body, 10, { bev: 2, h: 3 }); K.slab([[cx - 9, 1], [cx + 9, 1], [cx + 12, 4], [cx - 12, 4]], body, { z: 11, bev: 1.4, h: 2 });
    for (const x of [cx - 8, cx + 5]) bar(K, x, 1, 3, 15, fit, 14, { bev: 1, h: 1.6 }); for (const s of [-1, 1]) { bar(K, cx + s * (w - 3) - 2, 2, 4, 10, fit, 14, { bev: 1, h: 1.6 }); rivet(K, fit === MT.gilt ? E.gold : E.iron, cx + s * (w - 3) - 1, 6); }
    bar(K, cx - 9, 13, 18, 3, fit, 15, { bev: 1, h: 1.4 }); after(K, (I) => I.hline(cx - 6, cx + 5, 16, INK));
  }, { sd: 43 });
}
