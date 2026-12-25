// The cars of the lifts he works himself (`lift` with `stops` in src/gins.js, src/lever.js): what stands on the deck (tools/art/gins/decks.mjs) and hangs it from its two chains:
// a head beam over his head, a post at either end of it, braces, a rail at the back with a turned stair of its own stuff, a lantern under the beam. All of it is behind him.
// And the lever, on the deck's end and at every landing: a post with a quadrant, its arm down, across or up.
import { make, after, bar, knob, rod, ring, turned, rivet, staple, KIT, MT, E, floor, round } from './_kit.mjs';
export const TOP = 88;   // the beam's upper side over the deck: he is drawn 64 px tall, and the lantern hangs clear of his hair
const X0 = 6, Y0 = TOP + 10;
export const car = (skin, w) => make(w * 16 + 12, Y0 + 6, X0, Y0, (K) => {
  const { body, fit, low, hi, R, F } = KIT[skin], W = w * 16, x = X0, y = Y0, t = y - TOP, wood = skin === 'oak' || skin === 'stone', post = wood ? (skin === 'stone' ? MT.oakD : low) : low, P = wood ? MT.oak : body;
  for (const s of [0, 1]) { const a = s ? x + W - 6 : x + 2; bar(K, a, t + 5, 4, TOP - 5, post, 2, { bev: 1.3, h: 1.6 }); bar(K, a - 1, y - 5, 6, 5, fit, 5, { bev: 1, h: 1.2 }); rod(K, s ? a + 1 : a + 3, t + 17, s ? a - 9 : a + 13, t + 6, 2.6, post, 3); }
  bar(K, x + 5, y - 25, W - 10, 3, post, 3, { bev: 1, h: 1.2 }); const n = w * 2 - 1; for (let i = 0; i < n; i++) { const q = x + 6 + round(((i + 0.5) * (W - 12)) / n); turned(K, q, y - 22, y, (v) => (v < 0.12 || v > 0.88 ? 1.9 : v < 0.5 ? 1.2 + 1.2 * Math.sin((v - 0.12) * 8.2) ** 2 : 1.1), wood ? MT.oakD : low, 2, { t: -0.4 }); }
  bar(K, x - 1, t, W + 2, 6, P, 7, { bev: 1.6, h: 2.2 }); bar(K, x + 3, t - 3, W - 6, 3, wood ? MT.oakD : low, 5, { bev: 1, h: 1.2 });
  for (const h of [6, W - 6]) { bar(K, x + h - 2.5, t - 4, 5, 11, fit, 9, { bev: 1, h: 1.2 }); staple(K, x + h, t - 4, fit, 12); rivet(K, F, x + h - 1, t + 2); }
  const Q = wood ? E.wood : R; after(K, (I) => { I.hline(x + 9, x + W - 10, t, Q[Math.min(Q.length - 1, wood ? 4 : 5)]); I.hline(x + 6, x + W - 7, y - 25, Q[Math.min(Q.length - 1, 3)]); });
  // the lantern: on a hook under the beam, over a tall man's head
  const L = x + floor(W / 2); after(K, (I) => { const f = E.flame, i = E.iron; I.vline(L, t + 6, t + 7, i[3]); I.hline(L - 2, L + 2, t + 8, i[4]); I.hline(L - 3, L + 3, t + 9, i[2]); for (let q = 0; q < 6; q++) { I.px(L - 3, t + 10 + q, i[2]); I.px(L + 3, t + 10 + q, i[1]); for (let e = -2; e <= 2; e++) I.px(L + e, t + 10 + q, f[Math.max(0, f.length - 2 - Math.abs(e) - (q < 2 ? 1 : 0))]); } I.vline(L, t + 12, t + 14, f[f.length - 1]); I.hline(L - 3, L + 3, t + 16, i[2]); I.hline(L - 1, L + 1, t + 17, i[1]); });
}, { sd: w * 7 + skin.length });
// 0 down, 1 across, 2 up. Its origin is the foot of the post
export const lever = (k) => make(34, 46, 15, 42, (K) => { const x = 15, y = 42, a = [[11, 6], [13, -5], [9, -14]][k], cx = x + 0.5, cy = y - 24;
  bar(K, x - 5, y - 3, 11, 3, MT.ironD, 3, { bev: 1, h: 1 }); bar(K, x - 1.5, y - 22, 4, 20, MT.ironL, 3, { bev: 1.2, h: 1.6 });
  K.slab((p, q) => { const dx = p + 0.5 - cx, dy = q + 0.5 - cy, d = Math.hypot(dx, dy); return d < 10.4 && d > 8.2 && dx > 2.4; }, MT.brass, { box: [cx - 1, cy - 12, cx + 12, cy + 12], z: 5, bev: 0.8, h: 1 }); rod(K, cx - 3, cy - (a[1] * 3) / a[0], cx + a[0], cy + a[1], 2.8, MT.iron, 8); knob(K, cx + a[0], cy + a[1], 3.1, MT.brassL, 11); knob(K, cx, cy, 2.7, MT.iron, 10); }, { sd: 3 });
