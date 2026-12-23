// What he rides on: the decks of every stuff, one to six tiles wide, twelve px deep; and the rafts.
import { make, after, bar, knob, ball, rod, ring, turned, rivet, staple, KIT, MT, RAMP, E, ST, INK, quad, disc, inPoly, box, hash, vnoise, lerp, clamp, mod, sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } from './_kit.mjs';
const X0 = 4, Y0 = 7, H = 26;
// where a deck w tiles wide is held by its chains (src/gins.js)
export const held = (w) => (w > 2 ? [6, w * 16 - 6] : [5, w * 16 - 5]);
// the tread: its first row lit from end to end, its second a step down, broken at the joints and where it is worn. J: the joints
const tread = (K, x0, x1, y, R, a, b, J = [], sd = 1) => after(K, (I) => { for (let x = x0; x < x1; x++) { const j = J.some((q) => x === q), w = vnoise(x / 5, sd, 77) > 0.66; I.px(x, y, j ? R[b - 1] : R[w ? a - 1 : a]); I.px(x, y + 1, j ? R[max(0, b - 2)] : R[w ? b - 1 : b]); } });
const cuts = (W, lo, hi, sd) => { const o = [0]; let x = 0, i = 0; while (W - x > hi + lo * 0.6) { x += lo + floor(hash(i++, sd, 5) * (hi - lo + 1)); o.push(x); } if (W - x > hi) o.push(x + round((W - x) / 2)); o.push(W); return o; };

export const DECK = {
  // boards laid across two bearers, their sawn ends to us, bound where the ropes come down
  oak(K, w) { const W = w * 16, c = cuts(W, 6, 9, w + 2), x = X0, y = Y0;
    bar(K, x + 2, y + 5, W - 4, 5, MT.oak, 3, { bev: 1.6, h: 2.4, t: -0.3 });
    for (let i = 0; i + 1 < c.length; i++) bar(K, x + c[i], y, c[i + 1] - c[i], 5 - (hash(i, w, 3) < 0.3 ? 1 : 0), MT.oakS, 7, { bev: 1, h: 1.4, t: (hash(i, w, 1) - 0.5) * 1.3 + 0.2 });
    after(K, (I) => { for (let i = 0; i + 1 < c.length; i++) { const a = x + c[i], b = x + c[i + 1]; I.vline(a, y + 1, y + 4, E.wood[0]); const m = floor((a + b) / 2) + (hash(i, w, 6) < 0.5 ? 0 : 1); I.hline(m - 1, m + 1, y + 3, E.wood[hash(i, w, 1) < 0.5 ? 1 : 2]); } });
    tread(K, x, x + W, y, E.wood, 5, 4, c.map((q) => x + q), w);
    for (const h of w > 1 ? held(w) : [8]) strap(K, x + h, y, 10, MT.iron, E.iron); },
  // a plate on a riveted girder, the web of it cut into lattice to save the chains its weight
  iron(K, w) { const W = w * 16, x = X0, y = Y0, R = E.iron, n = w * 2;
    bar(K, x + 1, y + 2, W - 2, 9, MT.ironD, 1, { bev: 1, h: 1 }); bar(K, x, y, W, 3, MT.iron, 7, { bev: 1, h: 1.4 }); bar(K, x + 1, y + 9, W - 2, 2, MT.iron, 6, { bev: 1, h: 1.2 });
    after(K, (I) => { for (let i = 0; i < n; i++) { const a = x + 3 + round((i * (W - 6)) / n), b = x + 3 + round(((i + 1) * (W - 6)) / n), u = b - a; for (let j = 0; j < 5; j++) for (let q = a; q < b; q++) { const s = (q - a) / (u - 1), v = j / 4, d = (i & 1 ? s : 1 - s) - v; I.px(q, y + 4 + j, abs(d) < 0.17 ? R[d > 0.02 ? 4 : 3] : R[0]); } I.vline(a, y + 4, y + 8, R[2]); } I.hline(x + 1, x + W - 2, y + 3, R[0]); });
    tread(K, x, x + W, y, R, 5, 4, Array.from({ length: max(0, floor(w / 2) - 0) }, (_, i) => x + round((W * (i + 1)) / (floor(w / 2) + 1))), w + 9);
    for (const h of w > 1 ? held(w) : [8]) gusset(K, x + h, y, MT.iron, R); },
  // a rolled nosing over a rack: the teeth that some wheel once took hold of
  brass(K, w) { const W = w * 16, x = X0, y = Y0, R = E.bronze;
    bar(K, x + 1, y + 2, W - 2, 7, MT.brass, 3, { bev: 1.2, h: 1.2 }); bar(K, x, y, W, 4, MT.brass, 7, { bev: 2, h: 2.6 });
    after(K, (I) => { I.hline(x, x + W - 1, y + 3, R[1]); I.hline(x + 1, x + W - 2, y + 4, R[5]); I.hline(x + 1, x + W - 2, y + 5, R[4]); I.hline(x + 1, x + W - 2, y + 6, R[2]); I.hline(x + 1, x + W - 2, y + 7, R[4]); I.hline(x + 1, x + W - 2, y + 8, R[3]);
      for (let i = 0; i < floor((W - 3) / 6); i++) { const a = x + floor((W - floor((W - 3) / 6) * 6 + 2) / 2) + i * 6; for (let j = 0; j < 3; j++) { const e = j === 2 ? 1 : 0; I.hline(a + e, a + 3 - (e ? 0 : 0), y + 9 + j, R[[4, 4, 3][j]]); I.px(a + 3, y + 9 + j, R[[5, 5, 4][j]]); if (!e) I.px(a, y + 9 + j, R[2]); } } }); tread(K, x, x + W, y, R, 6, 5, [], w + 4);
    for (const h of w > 1 ? held(w) : [8]) strap(K, x + h, y, 8, MT.blued, E.iron);
    if (w > 2) after(K, (I) => { const m = x + W / 2; I.rect(m - 4, y + 4, 8, 5, R[1]); [[2, 0], [3, 1], [3, 2], [3, 3], [2, 4]].forEach(([e, j]) => { for (let q = -e; q < e; q++) I.px(m + q, y + 4 + j, R[q > 0 && j < 3 ? 6 : j > 3 ? 3 : 5]); }); I.rect(m - 1, y + 5, 2, 2, E.iron[3]); I.px(m, y + 5, E.iron[5]); I.hline(m - 1, m, y + 7, E.iron[1]); }); },
  // a stage from a great house: gilt mouldings round panels of oxblood lacquer, a carved drop at each end
  gilt(K, w) { const W = w * 16, x = X0, y = Y0, R = E.gold;
    bar(K, x + 1, y + 3, W - 2, 7, MT.giltD, 3, { bev: 1.4, h: 1.8 }); bar(K, x, y, W, 3, MT.gilt, 7, { bev: 1.2, h: 2 });
    const n = max(1, round(w * 0.8)), P = []; for (let i = 0; i < n; i++) { const a = x + 11 + ((W - 22) * i) / n, b = x + 11 + ((W - 22) * (i + 1)) / n; P.push([round(a) + 1, round(b) - 1]); }
    after(K, (I) => { I.hline(x, x + W - 1, y + 3, R[0]); if (w > 1) for (const [a, b] of P) { I.rect(a, y + 5, b - a, 3, E.carpet[2]); I.hline(a, b - 1, y + 5, E.carpet[0]); I.hline(a + 1, b - 1, y + 7, E.carpet[3]); I.vline(a, y + 5, y + 7, E.carpet[1]); I.hline(a, b - 1, y + 8, R[3]); I.px(b, y + 4, R[3]); I.vline(b, y + 5, y + 8, R[3]); } });
    for (const s of [0, 1]) { const q = s ? x + W - 6 : x + 6; if (w > 1 || !s) drop(K, w === 1 ? x + 8 : q, y + 9, MT.gilt); } if (w > 3) drop(K, x + W / 2, y + 9, MT.gilt);
    tread(K, x, x + W, y, R, 4, 3, [], w + 3); for (const h of w > 1 ? held(w) : [8]) { knob(K, x + h, y + 6, 3.4, MT.gilt, 9, { bev: 1.6, h: 2.2 }); staple(K, x + h, y, MT.gilt); } },
  // flags bedded on a corbel course, cramped with iron
  stone(K, w) { const W = w * 16, c = cuts(W, 17, 26, w + 6), x = X0, y = Y0;
    const d = cuts(W - 6, 12, 19, w + 1); for (let i = 0; i + 1 < d.length; i++) K.slab([[x + 3 + d[i], y + 6], [x + 3 + d[i + 1], y + 6], [x + 3 + d[i + 1] - (i + 2 === d.length ? 4 : 0), y + 11], [x + 3 + d[i] + (i ? 0 : 4), y + 11]], MT.stoneD, { z: 3, bev: 1.3, h: 1.8, t: (hash(i, w, 2) - 0.5) * 1.2 });
    for (let i = 0; i + 1 < c.length; i++) { const a = x + c[i], b = x + c[i + 1], q = hash(i, w, 4), e = i + 2 === c.length; K.slab([[a, y], [b, y], [b, y + (q < 0.4 && !e ? 5 : 6)], [b - (q > 0.6 ? 2 : 0), y + 6], [a + (q < 0.3 ? 2 : 0), y + 6], [a, y + 5]], MT.stone, { z: 8, bev: 1.6, h: 2.2, t: (hash(i, w, 1) - 0.5) * 1.2 }); }
    after(K, (I) => { for (const q of c.slice(1, -1)) I.vline(x + q, y + 1, y + 5, ST[1]); for (let i = 0; i + 1 < c.length; i++) if (hash(i, w, 8) < 0.7) { const a = x + c[i] + 5 + floor(hash(i, w, 9) * 6); I.px(a, y + 2, ST[3]); I.px(a, y + 3, ST[2]); I.px(a + 1, y + 4, ST[2]); I.px(a + 1, y + 5, ST[2]); I.px(a + 1, y + 2, ST[6]); } });
    tread(K, x, x + W, y, ST, 7, 6, c.map((q) => x + q), w + 2); for (const h of w > 1 ? held(w) : [8]) strap(K, x + h, y, 10, MT.iron, E.iron); },
  // cast for a glasshouse and gone green: a run of little arches under a worn bronze tread
  green(K, w) { const W = w * 16, x = X0, y = Y0, R = RAMP.green, n = w * 2;
    bar(K, x + 1, y + 2, W - 2, 8, MT.green, 2, { bev: 1, h: 1.2 }); bar(K, x, y, W, 3, MT.brass, 7, { bev: 1.2, h: 1.8 }); bar(K, x + 1, y + 9, W - 2, 2, MT.greenL, 6, { bev: 1, h: 1.2 });
    after(K, (I) => { I.hline(x + 1, x + W - 2, y + 3, R[0]); for (let i = 0; i < n; i++) { const a = x + i * 8 + 1; for (let j = 0; j < 5; j++) { const e = [1, 2, 3, 3, 3][j]; for (let q = -e; q < e; q++) I.px(a + 3 + q, y + 4 + j, q === e - 1 && j ? R[1] : INK); } I.px(a - 1, y + 4, R[4]); I.vline(a - 1, y + 5, y + 7, R[3]); } });
    tread(K, x, x + W, y, E.bronze, 6, 5, [], w + 8); after(K, (I) => { for (let q = x; q < x + W; q++) if (vnoise(q / 4, w, 31) > 0.62) { I.px(q, y, R[4]); I.px(q, y + 1, R[3]); } });
    for (const h of w > 1 ? held(w) : [8]) strap(K, x + h, y, 10, MT.brass, E.bronze); },
};
// an iron band round the whole of it, bolted through, and the staple on top
function strap(K, x, y, h, mt, R) { bar(K, x - 2.5, y - 1, 5, h + 2, mt, 11, { bev: 1, h: 1.2 }); staple(K, x, y - 1, mt); rivet(K, R, x - 1, y + 5); }
function gusset(K, x, y, mt, R) { K.slab([[x - 5, y - 1], [x + 5, y - 1], [x + 5, y + 5], [x + 2, y + 11], [x - 2, y + 11], [x - 5, y + 5]], mt, { z: 11, bev: 1, h: 1.2 }); staple(K, x, y - 1, mt); rivet(K, R, x - 3, y + 3); rivet(K, R, x + 2, y + 3); rivet(K, R, x - 1, y + 7); }
const drop = (K, x, y, mt) => turned(K, x, y, y + 6, (v) => (v < 0.2 ? 3 : v < 0.7 ? 2.6 : 1.4), mt, 6);
export const deck = (skin, w) => make(w * 16 + 8, H, X0, Y0, (K) => DECK[skin](K, w), { sd: w * 3 + 1 });

// ---------------------------------------------------------------- the rafts: a deck of boards on two trees, lashed, with casks (or drums) under them to float it
export function raft(skin, w) { const W = w * 16, x = X0, y = Y0, dr = skin === 'oak' ? null : skin === 'green' ? MT.green : MT.iron, n = max(1, round(w * 0.62));
  return make(W + 8, 32, X0, Y0, (K) => { const c = cuts(W, 7, 11, w + 40);
    for (let i = 0; i < n; i++) { const L = min(20, (W - 8) / n - 2), m = x + W / 2 + (i - (n - 1) / 2) * ((W - 6) / n), a = m - L / 2;
      K.field([a, y + 8, a + L, y + 19], (p, q) => { const u = (p + 0.5 - m) / (L / 2), r = 5.5 - 1.6 * u * u; return abs(u) < 1 && abs(q + 0.5 - y - 13.5) < r; }, (p, q) => { const u = (p + 0.5 - m) / (L / 2), r = 5.5 - 1.6 * u * u; return 2 + r * sqrt(max(0, 1 - ((q + 0.5 - y - 13.5) / r) ** 2)); }, dr || MT.oak, { uv: (p, q) => [p, q], t: (p, q) => (dr ? 0 : (mod(q - y, 4) < 1 ? -0.8 : 0)) });
      for (const s of [-0.62, 0.62]) K.field([m + s * L / 2 - 2, y + 7, m + s * L / 2 + 2, y + 20], (p, q) => abs(p + 0.5 - m - s * L / 2) < 1.2 && abs(q + 0.5 - y - 13.5) < 5.6, (p, q) => 4 + 5.6 * sqrt(max(0, 1 - ((q + 0.5 - y - 13.5) / 5.6) ** 2)), dr ? (skin === 'green' ? MT.brass : MT.ironD) : MT.iron, {}); }
    rod(K, x + 1, y + 7.5, x + W - 1, y + 7.5, 6, MT.oak, 8, { rough: 0.1 }); K.end(x + W - 3.4, y + 7.5, 3.3, { z: 12, sx: 0.8, bark: MT.oakD, wood: MT.oakL });
    for (let i = 0; i + 1 < c.length; i++) bar(K, x + c[i], y, c[i + 1] - c[i], 4, MT.oakS, 13, { bev: 1, h: 1.4, t: (hash(i, w, 21) - 0.5) * 1.4 + 0.1 });
    after(K, (I) => { for (let i = 1; i + 1 < c.length; i++) I.vline(x + c[i], y + 1, y + 3, E.wood[0]); I.hline(x + 1, x + W - 2, y + 4, E.wood[0]); });
    tread(K, x, x + W, y, E.wood, 5, 4, c.map((q) => x + q), w + 5);
    // the lashings: three turns of rope round the tree and over the boards
    const rr = RAMP.rope; after(K, (I) => { for (const h of w > 3 ? [10, W / 2, W - 10] : w > 1 ? [9, W - 9] : [8]) for (let k = 0; k < 3; k++) { const q = round(x + h - 4 + k * 3); for (let j = -1; j < 11; j++) { I.px(q, y + j, rr[j < 1 ? 4 : j < 7 ? 3 : 2]); I.px(q + 1, y + j, rr[j < 2 ? 3 : j < 7 ? 2 : 1]); if (j > 0) I.px(q - 1, y + j, rr[0]); } } });
    if (skin === 'green') after(K, (I) => { for (let q = x + 1; q < x + W - 1; q++) { const v = vnoise(q / 5, w, 91); if (v > 0.6) { const d = 1 + round((v - 0.6) * 9); for (let j = 0; j < d; j++) if (I.a(q, y + 9 + j)) I.px(q, y + 9 + j, E.grass[j ? 3 : 4]); } } });
  }, { sd: w * 5 + 2 }); }
