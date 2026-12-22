// Spell painters, part two: storm and holy. Each P[id](add) adds frames: add(part, img, ox, oy). See _spellkit.mjs.
import { E, H, Z, INK, Img, clamp, lerp, hash, rad, fbm, vnoise, R, TAU, curve, heat, clean, dropSmall, outline, facets, rockPts, strip, oval, puff, star, ray, steps, erode, withEcho, streaks, zig, wire, fork, BOLT, splinter } from './_spellkit.mjs';
import { bank, crater } from './_spells_1.mjs';
export const P = {};
const S = H.smear, B = E.glass, G = E.gold, W1 = E.moon[3];
const box = (...a) => new Img(...a);
const polar = (cx, cy, a, r, sq = 1) => [cx + Math.cos(rad(a)) * r, cy + Math.sin(rad(a)) * r * sq];
// a ragged knot of plasma: a white heart, a pale skin, a deep edge with corners to it, never a round halo
const plasma = (im, cx, cy, r, seed, cols = [S[0], S[1], S[2], S[3]]) => { const n = 9, p = (k) => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + seed, q = r * k * (0.72 + 0.5 * hash(i, seed * 10, 1)); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }); im.poly(p(1.3), cols[0]); im.poly(p(1.05), cols[1]); im.poly(p(0.78), cols[2]); im.poly(p(0.55), cols[3]); return im; };

// ================================================================ STORM
// ---- SPARK: a knot of lightning that cannot hold its shape; it bites and forks through what it hits
P.spark = (add) => {
  for (let i = 0; i < 4; i++) withEcho(add, 'ball', (k, g) => {
    const im = box(44, 36), cx = 24, cy = 18; if (g) { for (let j = 0; j < 3 - g + 1; j++) wire(im, zig(...polar(cx, cy, j * 97 + i * 50, 3), ...polar(cx - 5, cy, j * 97 + i * 50 + 30, 12), 4, 3, i * 5 + j + g), g === 1 ? 1.4 : 1, 0.6, g === 1 ? BOLT.deep : BOLT.faint, 0); return im; }
    for (let j = 0; j < 5; j++) { const a = j * 72 + i * 47 + 20 * hash(j, i, 1), l = 11 + 5 * hash(j, i, 2); fork(im, ...polar(cx, cy, a, 3), ...polar(cx, cy, a + 14, l), { w: 1, w1: 0.8, forks: j & 1 ? 1 : 0, seed: i * 9 + j, amp: 3, n: 3, fcols: BOLT.deep }); }
    wire(im, zig(cx - 3, cy, cx - 21, cy + (hash(i, 1, 1) - 0.5) * 14, 4, 4, i + 40), 1.4, 0.7, BOLT.storm); plasma(im, cx, cy, 5.6, i * 1.3 + 0.4); return im;
  }, 24, 18);
  for (let i = 0; i < 4; i++) { const im = box(56, 56), c = 28; if (i === 0) { star(im, c, c, 26, 13, 10, 20, [S[1], S[2], S[3], S[3]], { sharp: 0.5, wide: 0.4, gain: 2 }); plasma(im, c, c, 9, 2); } if (i === 1 || i === 2) { for (let k = 0; k < (i === 1 ? 7 : 6); k++) { const a = k * (i === 1 ? 51 : 60) + i * 23, r0 = i === 1 ? 4 : 12; fork(im, ...polar(c, c, a, r0), ...polar(c, c, a + 18, 24 + 3 * hash(k, i, 2)), { w: i === 1 ? 2 : 1, w1: 0.8, forks: 2, seed: i * 20 + k, amp: 5, n: 4, fcols: i === 1 ? BOLT.storm : BOLT.deep }); } if (i === 1) plasma(im, c, c, 8, 4.1); } if (i === 3) for (let k = 0; k < 6; k++) wire(im, zig(...polar(c, c, k * 60 + 14, 17), ...polar(c, c, k * 60 + 34, 25), 3, 3, k + 60), 1, 0.7, BOLT.deep, 0); add('hit', im, c, c); }
  singe(add, 'mark', 26, 6, 4, 3);
};
// where lightning went into a floor: a black star of a burn, its veins still lit; four steps out
function singe(add, part, w, h, n, seed) {
  const cx = w / 2, cy = h / 2; for (let i = 0; i < n; i++) { const im = box(w, h); im.fill(0, 0, w - 1, h - 1, (x, y) => { const d = Math.hypot((x + 0.5 - cx) / (w * 0.36), (y + 0.5 - cy) / (h * 0.42)) + (vnoise(x / 3, y / 1.6, seed) - 0.5) * 0.7; return d < 0.7 ? INK : d < 1 ? E.sky[2] : 0; }); const v = box(w, h); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU + 0.3; wire(v, zig(cx, cy, cx + Math.cos(a) * w * 0.49, cy + Math.sin(a) * h * 0.46, 4, 1.6, seed + k), 1, 0.8, [0, i === 0 ? S[2] : i === 1 ? S[0] : INK, i === 0 ? S[2] : i === 1 ? B[2] : INK], 0); } im.blit(v, 0, 0); add(part, i === 3 ? erode(im, 0.5, seed, 3.2, 0.5) : i === 2 ? erode(im, 0.22, seed, 3.2, 0.5) : im, cx, cy); }
}

// ---- a bell, hung from (cx, top) and swung `deg` about its crown. ramp: seven tones, dark to light
function bell(im, cx, top, h, hw, deg, ramp, o = {}) {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), n = ramp.length - 1, prof = (v) => (v < 0.1 ? Math.sqrt(v / 0.1) * 0.46 : v < 0.62 ? lerp(0.46, 0.6, Math.pow((v - 0.1) / 0.52, 1.3)) : lerp(0.6, 1, Math.pow((v - 0.62) / 0.38, 1.7)));
  const cr = 5; im.fill(0, 0, im.w - 1, im.h - 1, (x, y) => {
    const dx = x + 0.5 - cx, dy = y + 0.5 - top, u = dx * c + dy * s, v = (-dx * s + dy * c - cr) / h;
    if (v < 0) { const e = Math.hypot(u / 3.6, (v * h + cr - 2.6) / 3.2); return e < 1.12 && e > 0.44 ? (u < 0 ? ramp[n - 1] : ramp[2]) : 0; }   // the crown it hangs by
    if (v > 1.1) return 0; const w = hw * prof(Math.min(1, v)), q = u / w; if (Math.abs(q) > 1) return 0;
    if (v > 1) { const e = 1 - q * q; return (v - 1) * h < 3 * e ? (q < -0.5 ? ramp[1] : INK) : 0; }                                   // the dark of its mouth
    const band = v > 0.9 ? 1 : v > 0.86 ? -2 : v > 0.7 && v < 0.735 ? -1 : v > 0.2 && v < 0.235 ? -1 : 0, lit = 0.34 + 0.72 * Math.exp(-Math.pow((q + 0.42) / 0.3, 2)) - 0.42 * Math.max(0, q - 0.1) + (q > 0.84 ? 0.24 : 0);
    let k = Math.round(lit * n) + band; if (q < -0.88) k = Math.min(k, 2); return ramp[clamp(k, 0, n)];
  });
  const cl = o.cl ?? -deg * 0.5, a = rad(90 + deg + cl), bx = cx - s * (cr + h * 0.9), by = top + c * (cr + h * 0.9); if (!o.noclap) { im.ellipse(bx + Math.cos(a) * 5, by + Math.sin(a) * 5, 3, 3, ramp[1]); im.rect(Math.round(bx + Math.cos(a) * 5) - 2, Math.round(by + Math.sin(a) * 5) - 2, 2, 2, ramp[n - 1]); }
  return im;
}
// arcs of sound going out from a bell's mouth, both sides
const toll = (im, cx, cy, r, span, w, cols, sq = 0.8) => { for (const sd of [0, 180]) strip(im, (u) => { const a = rad(sd - span / 2 + span * u); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * sq]; }, (u) => w * Math.sin(u * Math.PI) + 0.3, (u, s) => (s > 0.1 ? cols[1] : cols[0])); return im; };

// ---- BELLCHAIN: a charge crackling in the fist, a bell of storm-light struck over each head
P.bellchain = (add) => {
  for (let i = 0; i < 4; i++) { const im = box(34, 34), c = 17; for (let k = 0; k < 4; k++) { const a = k * 90 + i * 37; fork(im, ...polar(c, c, a, 14), ...polar(c, c, a + 60, 5), { w: 1, w1: 1, forks: 0, seed: i * 7 + k, amp: 4, n: 4 }); } plasma(im, c, c, 4 + (i % 2), i * 2.1); add('charge', im, c, c); }
  const ramp = [B[0], B[1], B[2], S[0], S[1], S[2], S[3]];
  for (let i = 0; i < 6; i++) {
    const im = box(72, 60), cx = 36, top = 8, deg = [0, 24, -22, 15, -9, 4][i];
    if (i === 0) { star(im, cx, 28, 30, 14, 8, 0, [S[0], S[1], S[2], S[3]], { sharp: 0.55, wide: 0.45, gain: 1.9 }); bell(im, cx, top, 31, 17, 0, [S[1], S[2], S[2], S[3], S[3], S[3], S[3]], { noclap: true }); }
    else { const b = box(72, 60); bell(b, cx, top, 31, 17, deg, ramp, { cl: -deg * 1.3 }); outline(b, B[0], S[0]); if (i >= 4) { const e = erode(b, [0.3, 0.56][i - 4], 3, 6, 1.4); im.blit(e, 0, 0); } else im.blit(b, 0, 0); }
    if (i >= 1 && i <= 4) { toll(im, cx, 36, [0, 25, 29, 32, 34][i], [0, 96, 84, 66, 44][i], [0, 2.4, 2, 1.5, 1][i], i < 3 ? [S[1], S[3]] : [B[3], S[1]]); if (i <= 3) toll(im, cx, 36, [0, 20, 22, 25][i] - 0, [0, 60, 50, 40][i], 1, [S[0], S[1]]); }
    if (i >= 1 && i <= 3) for (let k = 0; k < 2; k++) fork(im, ...polar(cx, 30, k * 180 + i * 70, 10), ...polar(cx, 32, k * 180 + i * 70 + 26, 26), { w: 1, w1: 0.7, forks: 1, seed: i * 5 + k, amp: 5, n: 4 });
    if (i >= 4) for (let k = 0; k < 5; k++) wire(im, zig(...polar(cx, 28, k * 72 + i * 30, 15), ...polar(cx, 28, k * 72 + i * 30 + 16, 24), 3, 3, k + i * 4), 1, 0.7, BOLT.deep, 0);
    add('bell', im, cx, 14);
  }
  singe(add, 'mark', 32, 7, 4, 9);
};

// ---- STORMCALL: the roof of the world comes down black and boiling, lit from inside when it strikes
P.stormcall = (add) => {
  const W = 232, HH = 78, cx = 116, by = 58, dark = [E.sky[0], E.sky[1], E.sky[3], E.cloud[2], E.cloud[3]], litR = [B[1], B[2], E.cloud[4], S[1], S[2]];
  for (let i = 0; i < 4; i++) add('cloud', bank(W, HH, cx, by, 112, 34, 9, dark, i / 4, 11 + i * 4), cx, 30);
  { const im = bank(W, HH, cx, by, 112, 34, 9, litR, 0.1, 11, 0, { flash: 1 }); for (let k = 0; k < 4; k++) fork(im, 34 + k * 50, 24 + 8 * (k & 1), 62 + k * 46, 42 - 10 * (k & 1), { w: 2, w1: 1, forks: 2, seed: k + 5, amp: 6, n: 5 }); add('cloudlit', im, cx, 30); }
  const w2 = 150, h2 = 116, c = 75, gy = 110;
  const FOOT = [[-54, 5], [-46, 26], [-27, 50], [25, 54], [48, 22], [55, 6]];   // the bolt's foot runs out over the floor in forks, as wide as it kills
  for (let i = 0; i < 8; i++) {
    const im = box(w2, h2);
    if (i === 0) { const hf = heat(w2, h2); hf.stamp((x, y) => { const v = (gy - y) / 92; if (v < 0 || v > 1) return 0; const w = 1 + 27 * Math.pow(1 - v, 2.7) + (vnoise(y / 5, x < c ? 2 : 9, 5) - 0.5) * 5 * (1 - v), d = Math.abs(x + 0.5 - c) / w; return d < 1 ? 1.15 - d * 1.1 : 0; }, 0, 0, w2, gy); hf.blob(c, gy, 40, 7, 1); im.blit(clean(hf.img([S[0], S[1], S[2], S[3]], [0.09, 0.16, 0.27, 0.42])), 0, 0); FOOT.forEach(([x, y], k) => fork(im, c + Math.sign(x) * 8, gy - 4, c + x, gy - y, { w: 2, w1: 0.9, forks: 2, seed: 3 + k * 7, amp: 7 })); }
    if (i === 1 || i === 2) {   // a crown of plasma thrown up off the floor, its petals curling out
      const g = [0, 0.8, 1.05][i], hf = heat(w2, h2); for (let k = 0; k < 9; k++) { const s = (k - 4) / 4, a = -90 + s * 66; hf.lick(c + s * 26, gy, a, [0, 9, 6][i], (64 - Math.abs(s) * 14) * g * (0.8 + 0.3 * hash(k, 3, 3)), 0.2, k, { whip: 0.2, curl: s * 0.9, peak: 1.1, p: 2 }); } hf.blob(c, gy, 46, 16, 1.5); if (i === 2) hf.eat(0.3, 4, 8, 1.5); im.blit(clean(hf.img([S[0], S[1], S[2], S[3]], [0.06, 0.22, 0.44, 0.7])), 0, 0);
    }
    if (i >= 1 && i <= 5) for (let k = 0; k < [0, 5, 7, 7, 6, 4][i]; k++) { const s = (k / ([0, 5, 7, 7, 6, 4][i] - 1)) * 2 - 1, x = c + s * [0, 30, 42, 52, 58, 62][i]; fork(im, x, gy, x + s * 16 + (hash(k, i, 3) - 0.5) * 22, gy - [0, 58, 52, 42, 30, 18][i] * (0.6 + 0.6 * hash(k, i, 4)), { w: i < 3 ? 2 : 1, w1: 0.8, forks: i < 4 ? 2 : 1, seed: i * 17 + k, amp: 7, cols: i < 4 ? BOLT.storm : BOLT.deep, fcols: BOLT.deep }); }
    if (i >= 1 && i <= 6) wire(im, zig(c - [0, 44, 58, 66, 70, 60, 40][i], gy - 1, c + [0, 44, 58, 66, 70, 60, 40][i], gy - 1, 12, 3, i * 3), i < 4 ? 2 : 1, 1, i < 4 ? BOLT.storm : BOLT.deep, i < 5 ? 1 : 0);
    if (i >= 3) for (let k = 0; k < 7; k++) puff(im, c + (k - 3) * (13 + i), gy - 8 - (i - 3) * 6 - 9 * hash(k, 1, 1), 9.5 - Math.abs(k - 3), [E.sky[1], E.cloud[1], E.cloud[2], E.cloud[3]], { die: [0.1, 0.3, 0.52, 0.7, 0.84][i - 3], seed: k + 2 });
    if (i >= 1) for (let k = 0; k < 9; k++) { const a = rad(-20 - k * 17.5), r = [0, 40, 56, 66, 72, 74, 74, 72][i] * (0.7 + 0.4 * hash(k, 9, 9)), x = c + Math.cos(a) * r, y = Math.min(gy - 3, gy - 6 + Math.sin(a) * r + i * i * 1.3); if (i < 6) facets(im, rockPts(x, y, 3.2 - i * 0.2, 5, 0.25, k, i * 50), [x - 1, y - 1], [E.sky[1], E.cloud[1], E.cloud[2], E.cloud[4], S[1]]); else im.rect(Math.round(x), Math.round(y), 2, 1, S[0]); }
    add('strike', im, c, gy);
  }
  // the lesser strikes: a thin foot 30 px either side, what they kill and no more
  for (let i = 0; i < 6; i++) {
    const w3 = 72, h3 = 76, c = 36, gy = 70, im = box(w3, h3);
    if (i < 2) { const hf = heat(w3, h3); hf.stamp((x, y) => { const dx = x - c, dy = gy - y; if (dy < 0) return 0; const v = dy / [60, 44][i]; if (v > 1) return 0; const w = 0.8 + [14, 12][i] * Math.pow(1 - v, 2.4), d = Math.abs(dx + 0.5) / w; return d < 1 ? 1.15 - d * 1.1 : 0; }, 0, 0, w3, gy); hf.blob(c, gy, [18, 22][i], 5, 1.1); im.blit(clean(hf.img([S[0], S[1], S[2], S[3]], [0.09, 0.2, 0.36, 0.56])), 0, 0); }
    if (i < 5) for (const [k, s] of [[0, -1], [1, -0.55], [2, 0.6], [3, 1]]) fork(im, c + s * [6, 12, 16, 20, 24][i], gy - 2, c + s * [25, 27, 28, 29, 30][i], gy - [Math.abs(s) === 1 ? 7 : 34, 0][0] * [1, 1, 0.8, 0.6, 0.4][i], { w: i < 2 ? 2 : 1, w1: 0.8, forks: 1, seed: i * 11 + k, amp: 5, n: 4, cols: i < 3 ? BOLT.storm : BOLT.deep, fcols: BOLT.deep });
    if (i > 0) wire(im, zig(c - [0, 24, 28, 30, 30, 22][i], gy - 1, c + [0, 24, 28, 30, 30, 22][i], gy - 1, 8, 2, i * 3), 1, 1, i < 4 ? BOLT.storm : BOLT.deep, 0);
    if (i >= 2) for (let k = 0; k < 4; k++) puff(im, c + (k - 1.5) * 13, gy - 6 - (i - 2) * 5 - 6 * hash(k, 1, 1), 6.5, [E.sky[1], E.cloud[1], E.cloud[2], E.cloud[3]], { die: [0.2, 0.42, 0.62, 0.82][i - 2], seed: k + 2 });
    add('lesser', im, c, gy);
  }
  crater(add, 'crater', 64, 10, 4, [S[2], S[1], S[0]], [E.stone[1], E.stone[2], E.stone[4], E.stone[6]]);
};

// ---- THUNDERRING: lightning climbs him from the boots up, and goes out from him in one ring
P.thunderring = (add) => {
  for (let i = 0; i < 4; i++) { const im = box(68, 88), cx = 34, by = 84; for (let k = 0; k < 3; k++) { const ph = (k * 0.33 + i * 0.25) % 1, y0 = by - ph * 62, a0 = k * 120 + i * 80, pts = Array.from({ length: 8 }, (_, j) => { const a = rad(a0 + j * 26), r = 23 + 5 * (hash(j, i * 4 + k, 1) - 0.5); return [cx + Math.cos(a) * r, y0 + Math.sin(a) * 6 - j * 1.4 + (hash(j, i * 4 + k, 2) - 0.5) * 7]; }); wire(im, pts, 1.6, 0.8, BOLT.storm); const q = pts[4]; fork(im, q[0], q[1], q[0] + (q[0] - cx) * 0.4, q[1] - 15, { w: 1, w1: 0.7, forks: 1, seed: i * 8 + k, amp: 4, n: 3 }); } for (let k = 0; k < 4; k++) wire(im, zig(cx + (k - 1.5) * 14, by, cx + (k - 1.5) * 19, by - 9 - 7 * hash(k, i, 3), 3, 3, i * 6 + k), 1, 0.8, BOLT.deep, 0); add('aura', im, cx, by - 2); }
  for (let i = 0; i < 4; i++) { const im = box(96, 96), c = 48; if (i === 0) { star(im, c, c, 46, 22, 12, 7, [S[0], S[1], S[2], S[3], S[3]], { sharp: 0.52, wide: 0.42, gain: 2 }); im.ellipse(c, c, 11, 11, S[3]); } else { for (let k = 0; k < [0, 9, 9, 7][i]; k++) { const a = k * (360 / [0, 9, 9, 7][i]) + i * 17; fork(im, ...polar(c, c, a, [0, 7, 20, 31][i]), ...polar(c, c, a + 12, [0, 38, 45, 46][i]), { w: [0, 3, 2, 1][i], w1: 0.8, forks: 2, seed: i * 31 + k, amp: 6, n: 4, cols: i < 3 ? BOLT.storm : BOLT.deep, fcols: BOLT.deep }); } if (i === 1) plasma(im, c, c, 13, 2.2); } add('burst', im, c, c); }
  for (let i = 0; i < 4; i++) { const im = box(132, 20), cx = 66, cy = 10; strip(im, oval(cx, cy, 58, 7), 2.2, (u, s, x, y) => (vnoise(x / 4, y / 2, 5) > 0.24 ? INK : E.sky[2]), { keep: (u) => i < 3 || fbm(u * 22, 1, 4, 1) > 0.45 }); if (i < 3) for (let k = 0; k < 13; k++) { const a = (k / 13) * TAU, x = cx + Math.cos(a) * 58, y = cy + Math.sin(a) * 7; wire(im, zig(x, y, x + Math.cos(a + 0.8) * 13, y + Math.sin(a + 0.8) * 3.4, 3, 2, k), 1, 0.8, [0, [B[2], B[1], B[1]][i], [S[1], S[0], B[1]][i]], 0); } if (i < 1) wire(im, Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * TAU; return [cx + Math.cos(a) * 58, cy + Math.sin(a) * 7 + (hash(k % 24, 2, 2) - 0.5) * 2]; }), 1, 1, [0, B[2], S[0]], 0); add('mark', im, cx, cy); }
};

// ================================================================ HOLY
const HOLY = [G[2], G[3], G[4], G[5], W1];
// a halo seen at a slant: its far side thin and dim behind, its near side broad and bright, short rays standing off it
function haloRing(im, cx, cy, rx, ry, w, o = {}) {
  const t = o.turn || 0, n = o.rays ?? 0; for (let k = 0; k < n; k++) { const a = rad((k / n) * 360 + t), s = Math.sin(a), l = (k & 1 ? 0.6 : 1) * (o.rl || 5); const x = cx + Math.cos(a) * (rx + w + 1), y = cy + s * (ry + w * 0.6 + 1); im.line(Math.round(x), Math.round(y), Math.round(x + Math.cos(a) * l), Math.round(y + s * l * 0.6), s > 0 ? G[4] : G[2]); }
  strip(im, oval(cx, cy, rx, ry, 180, 180), w * 0.62, (u, s) => (s > 0 ? G[3] : G[2]), o); strip(im, oval(cx, cy, rx, ry, 0, 180), w, (u, s, x) => { const gl = ((x - cx) / rx + 0.42) / 0.3; return s > 0.35 ? (Math.abs(gl) < 1 ? W1 : G[5]) : s > -0.4 ? (Math.abs(gl) < 0.7 ? W1 : G[4]) : G[2]; }, o); return im;
}
// light in a shaft, one tile of 48 rows that runs on into itself: a hard gold edge, a pale body, a white heart, and
// brighter and dimmer threads falling through it
function shaftTile(W, hw, t, seed, o = {}) {
  const im = box(W, 48), cx = W / 2; for (let y = 0; y < 48; y++) { const ph = (y / 48 + t) * TAU, w = hw + (Math.sin(ph) + Math.sin(ph * 2 + 1)) * 0.5; for (let x = 0; x < W; x++) { const d = Math.abs(x + 0.5 - cx - Math.sin(ph) * 0.4) / w; if (d >= 1) continue; im.px(x, y, d > 0.93 ? G[2] : d > 0.82 ? G[3] : d > 0.58 ? G[4] : d > 0.32 ? G[5] : W1); } }
  for (let k = 0; k < (o.n || 9); k++) { const x = Math.round(cx + (hash(k, seed, 1) * 2 - 1) * hw * 0.86), y0 = Math.floor(hash(k, seed, 2) * 48 + t * 48), l = 10 + Math.floor(hash(k, seed, 3) * 22), d = Math.abs(x + 0.5 - cx) / hw, up = k % 3; for (let j = 0; j < l; j++) { const y = (y0 + j) % 48, c = up ? (d > 0.58 ? G[5] : W1) : d > 0.58 ? G[3] : d > 0.32 ? G[4] : G[5]; im.px(x, y, c); if (l > 20 && j > 3 && j < l - 4) im.px(x + 1, y, c); } }
  for (let k = 0; k < 4; k++) { const sd = k & 1 ? 1 : -1, x = Math.round(cx + sd * (hw + 2 + (k >> 1) * 2)), y0 = Math.floor(hash(k, seed, 5) * 48 + t * 48), l = 9 + Math.floor(hash(k, seed, 6) * 12); for (let j = 0; j < l; j++) im.px(x, (y0 + j) % 48, k < 2 ? G[3] : G[1]); }
  return im;
}
// a feather falling, curved like a boat, at one of four tilts
function feather(im, cx, cy, deg, l, cols = [G[2], G[3], G[4], G[5], W1]) { const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), at = (u, v) => [cx + (u - 0.5) * l * c - v * s, cy + (u - 0.5) * l * s + v * c]; strip(im, (u) => at(u, Math.sin(u * Math.PI) * l * 0.13), (u) => (u < 0.14 ? 0.4 : l * 0.17 * Math.sin(Math.pow((u - 0.1) / 0.92, 0.7) * Math.PI) + 0.4), (u, q) => (u < 0.14 ? cols[1] : Math.abs(q) < 0.24 ? cols[4] : q > 0 ? (Math.floor(u * l * 0.7) % 4 === 3 ? cols[2] : cols[3]) : Math.floor(u * l * 0.7 + 1) % 4 === 3 ? cols[0] : cols[2])); return im; }

// ---- VESPERLIGHT: the evening star, taken down out of the sky; it opens into a cross of light
P.vesperlight = (add) => {
  for (let i = 0; i < 6; i++) withEcho(add, 'orb', (k, g) => {
    const im = box(64, 64), c = 32, u = Math.sin((i / 6) * TAU); if (g) { star(im, c, c, g === 1 ? 13 : 8, g === 1 ? 7 : 4, 8, 0, g === 1 ? [G[2], G[3], G[4]] : [G[1], G[2]], { sharp: 0.6 }); return im; }
    star(im, c, c, 20 - u * 2, 12 + u * 2, 8, 45, [G[1], G[2], G[3]], { sharp: 0.55, wide: 0.4, gain: 1.6 });
    star(im, c, c, 29 + u * 2, 21 - u, 4, 0, [G[2], G[3], G[4], G[5], W1], { sharp: 0.52, wide: 0.3, gain: 2 }); star(im, c, c, 29 + u * 2, 21 - u, 4, 90, [G[2], G[3], G[4], G[5], W1], { sharp: 0.52, wide: 0.3, gain: 2 });
    im.ellipse(c, c, 8, 8, G[4]); im.ellipse(c, c, 6.6, 6.6, G[5]); im.ellipse(c, c, 4.6, 4.6, W1);
    for (let q = 0; q < 4; q++) { const a = q * 90 + i * 15; im.rect(Math.round(c + Math.cos(rad(a)) * 15) - 1, Math.round(c + Math.sin(rad(a)) * 15) - 1, 2, 2, G[5]); } return im;
  }, 32, 32);
  const W = 136, HH = 164, cx = 68, cy = 108;
  for (let i = 0; i < 8; i++) {
    const im = box(W, HH), arm = [66, 66, 64, 58, 48, 36, 0, 0][i], up = [96, 106, 106, 98, 84, 66, 0, 0][i], th = [15, 12, 9, 6.4, 4.4, 2.6][i];
    if (i >= 1 && i <= 4) for (let k = 0; k < 12; k++) { const a = 15 + k * 30; ray(im, cx, cy, a, [0, 16, 26, 36, 44][i], [0, 46, 52, 56, 58][i] * (k & 1 ? 0.82 : 1), [0, 2, 1.6, 1.2, 0.8][i], [0, 5, 4, 2.6, 1.6][i], i < 3 ? [G[2], G[3], G[4]] : [G[1], G[2]]); }
    if (arm) { const bar = (pts, w) => strip(im, pts.slice(0, 2), (u) => w * Math.pow(Math.sin((0.02 + u * 0.96) * Math.PI), 0.6) * (0.4 + 0.6 * Math.exp(-Math.pow((u - (pts[2] || 0.5)) / 0.16, 2))) + 0.5, (u, s) => { const q = Math.abs(s); return q > 0.8 ? G[2] : q > 0.56 ? G[3] : q > 0.34 ? G[4] : q > 0.16 && i > 1 ? G[5] : W1; }); bar([[cx - arm, cy], [cx + arm, cy], 0.5], th); const vb = [[cx, cy - up], [cx, cy + Math.min(54, arm * 0.8)], up / (up + Math.min(54, arm * 0.8))]; bar(vb, th * 1.15); }   // the cross: its upright long, like a sword held up
    if (i <= 2) { im.ellipse(cx, cy, [26, 20, 14][i], [26, 20, 14][i], G[4]); im.ellipse(cx, cy, [23, 17, 11][i], [23, 17, 11][i], G[5]); im.ellipse(cx, cy, [20, 14, 8][i], [20, 14, 8][i], W1); }
    if (i >= 1 && i <= 5) strip(im, oval(cx, cy, [0, 30, 44, 54, 61, 65][i], [0, 30, 44, 54, 61, 65][i] * 0.8), [0, 3, 2.4, 1.7, 1.1, 0.8][i], (u, s) => (i < 4 ? (s > 0.3 ? W1 : s > -0.4 ? G[4] : G[2]) : G[i === 4 ? 3 : 2]), { keep: i > 2 ? (u) => fbm(u * 18, 2, 7, 1) > [0, 0, 0, 0.3, 0.42, 0.55][i] : null });
    if (i >= 3) for (let k = 0; k < 6; k++) feather(im, cx + (hash(k, 4, 1) - 0.5) * 92, cy - 62 + hash(k, 4, 2) * 74 + (i - 3) * 7, [-28, 18, 44, -12][(k + i) % 4], 11 - (i > 6 ? 3 : 0), i > 5 ? [G[1], G[2], G[2], G[3], G[4]] : undefined);
    add('flare', im, cx, cy);
  }
  steps((() => { const im = box(52, 12); strip(im, oval(26, 6, 24, 4.4), 0.9, (u, s) => (s > 0 ? G[4] : G[3])); im.poly([[26, 0], [29, 5], [48, 6], [29, 7], [26, 12], [23, 7], [4, 6], [23, 5]], G[3]); im.poly([[26, 2], [27, 5], [40, 6], [27, 7], [26, 10], [25, 7], [12, 6], [25, 5]], G[5]); return im; })(), 5, new Map([[G[5], G[3]], [G[4], G[2]], [G[3], G[1]]])).forEach((im) => add('mark', im, 26, 6));
};

// ---- SANCTUS: a bell of gold swings over him; where each of them stands the roof opens and heaven comes down it
P.sanctus = (add) => {
  const ramp = [G[0], G[1], G[1], G[2], G[3], G[4], G[5], W1];
  for (let i = 0; i < 7; i++) {
    const im = box(92, 74), cx = 46, top = 8, deg = [0, -13, 15, -21, 24, -13, 6][i];
    if (i === 0) { const b = bell(box(92, 74), cx, top, 40, 23, 0, ramp); im.blit(erode(outline(b, G[0]), 0.34, 4, 6, 1.4), 0, 0); }
    else { const b = outline(bell(box(92, 74), cx, top, 40, 23, deg, ramp, { cl: -deg * 1.4 }), INK, G[1]); im.blit(i >= 5 ? erode(b, i === 5 ? 0.34 : 0.6, 6, 7, 1.6) : b, 0, 0); }
    if (i === 3 || i === 4) { toll(im, cx, 44, i === 3 ? 33 : 40, i === 3 ? 100 : 86, 3, [G[3], W1], 0.72); toll(im, cx, 44, i === 3 ? 28 : 33, 64, 1.4, [G[2], G[4]], 0.72); }
    if (i === 5) toll(im, cx, 44, 43, 60, 1.6, [G[2], G[4]], 0.7); if (i === 3) star(im, cx - 14, 34, 11, 5, 8, 0, [G[4], G[5], W1], { sharp: 0.6 });
    add('bell', im, cx, 14);
  }
  for (let i = 0; i < 4; i++) add('col', shaftTile(60, 22 + (i & 1), i / 4, 3, { n: 12 }), 30, 0);
  for (let i = 0; i < 4; i++) {   // where the roof opens: a ring of cloud lit from the light behind it
    const im = box(104, 52), cx = 52, cy = 26, t = i / 4; im.ellipse(cx, cy + 2, 32, 9, G[5]); im.ellipse(cx, cy + 2, 26, 6.6, W1);
    for (let k = 0; k < 15; k++) { const a = (k / 15) * TAU + t * 0.42, s = Math.sin(a); if (s > 0.2) continue; puff(im, cx + Math.cos(a) * 37, cy + s * 10, 8 + 2.4 * hash(k, 3, 3), [G[1], G[2], G[3], G[4], G[5]], { seed: k, sq: 0.8, top: -0.1 }); }
    im.rect(cx - 22, cy + 2, 44, 24, W1); for (const [d, c] of [[22, G[3]], [20, G[4]], [15, G[5]]]) { im.rect(cx - d, cy + 2, 3, 24, c); im.rect(cx + d - 3, cy + 2, 3, 24, c); }
    for (let k = 0; k < 15; k++) { const a = (k / 15) * TAU + t * 0.42, s = Math.sin(a); if (s <= 0.2 || Math.abs(Math.cos(a)) < 0.5) continue; puff(im, cx + Math.cos(a) * 39, cy + s * 9, 8 + 2.4 * hash(k, 3, 3), [G[1], G[2], G[3], G[4], G[5]], { seed: k, sq: 0.8 }); }
    add('head', im, cx, cy + 14);
  }
  for (let i = 0; i < 7; i++) {   // where it meets the floor: light splashes like water, and stands up in blades
    const im = box(120, 84), cx = 60, by = 78, r = [30, 44, 52, 54, 52, 46, 36][i], h = [66, 60, 48, 40, 30, 18, 8][i];
    if (i < 6) for (let k = 0; k < 11; k++) { const s = (k - 5) / 5, l = h * (1 - Math.abs(s) * 0.52) * (0.72 + 0.42 * hash(k, i, 1)), x = cx + s * r * 0.86, x1 = x + s * 13; const b = [6.4, 6, 5.4, 4.6, 4, 3][i] * (k & 1 ? 0.72 : 1); im.poly([[x - b, by], [x + b, by], [x1 + 1, by - l], [x1 - 1, by - l]], i < 4 ? G[3] : G[2]); im.poly([[x - b * 0.66, by], [x + b * 0.7, by], [x1 - s, by - l * 0.86]], i < 4 ? G[4] : G[3]); if (i < 4) im.poly([[x - b * 0.4, by], [x + b * 0.44, by], [x1 - s * 2, by - l * 0.66]], i < 2 ? W1 : G[5]); }
    strip(im, oval(cx, by - 3, r, 5.4), i < 5 ? 2.2 : 1.2, (u, s) => (i > 4 ? G[2] : s > 0 ? G[5] : G[3]), { keep: i > 3 ? (u) => fbm(u * 16, 3, 3, 1) > 0.3 + (i - 4) * 0.14 : null }); if (i < 4) im.ellipse(cx, by - 3, r * 0.7, 3.6, i < 2 ? W1 : G[5]);
    for (let k = 0; k < 5; k++) feather(im, cx + (hash(k, i % 2, 7) - 0.5) * 96, by - 16 - hash(k, 2, 7) * 48 + i * 3, [-28, 18, 44, -12][(k + i) % 4], 9); add('foot', im, cx, by - 4);
  }
  steps((() => { const im = box(60, 13); strip(im, oval(30, 6.5, 28, 5), 1.1, (u, s) => (s > 0 ? G[5] : G[3])); strip(im, oval(30, 6.5, 20, 3.4), 0.7, () => G[3]); for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU + 0.2; im.line(Math.round(30 + Math.cos(a) * 9), Math.round(6.5 + Math.sin(a) * 1.7), Math.round(30 + Math.cos(a) * 17), Math.round(6.5 + Math.sin(a) * 3), G[4]); } return im; })(), 9, new Map([[G[5], G[3]], [G[4], G[2]], [G[3], G[1]]])).forEach((im) => add('mark', im, 30, 7));
};

// ---- BENEDICTION: a quiet shaft, feathers turning down it, a halo that opens over him
P.benediction = (add) => {
  for (let i = 0; i < 4; i++) {   // light through a high window: one broad beam with a narrow one either side, motes going down in it
    const im = box(52, 48), cx = 26, t = i / 4; for (const [o, w, k] of [[-20, 4, 0], [-11, 20, 1], [14, 6, 0]]) for (let y = 0; y < 48; y++) { const br = Math.round(Math.sin((y / 48 + t) * TAU + o) * 0.8); for (let x = 0; x < w; x++) { const e = Math.min(x, w - 1 - x) + (x < w / 2 ? br : -br) * 0.6; im.px(cx + o + x, y, k ? (e < 1 ? G[2] : e < 3 ? G[3] : e < 5 ? G[4] : e < 7 ? G[5] : W1) : e < 1 ? G[1] : e < 2 ? G[2] : G[3]); } }
    for (let k = 0; k < 6; k++) { const x = Math.round(cx - 20 + hash(k, 17, 1) * 40), y = Math.floor(hash(k, 17, 2) * 48 + t * 48) % 44; im.rect(x, y, 2, 2, W1); im.px(x, y + 2, G[4]); } add('shaft', im, cx, 0);
  }
  [-30, -8, 16, 38].forEach((d) => { const im = box(18, 18); feather(im, 9, 9, d, 14); add('feather', im, 9, 9); });
  for (let i = 0; i < 6; i++) { const im = box(84, 36), cx = 42, cy = 18, rx = [9, 20, 27, 30, 28, 29][i]; if (i === 0) star(im, cx, cy, 18, 9, 8, 0, [G[3], G[4], G[5], W1], { sharp: 0.55 }); haloRing(im, cx, cy, rx, rx * 0.25, [1.2, 2, 2.6, 2.8, 2.5, 2.4][i], { rays: i > 1 ? 16 : 0, rl: [0, 0, 5, 8, 6, 5][i], turn: i * 11 }); add('halo', im, cx, cy); }
};

// ---- HALOWARD: a crown of light comes down the shaft and breaks into three that keep him
P.haloward = (add) => {
  [10, 8, 5.4, 2.2].forEach((w, i) => { const im = box(38, 38), c = 19; if (i < 3) { for (let k = 0; k < 8; k++) { const a = rad(k * 45 + 22.5); im.line(Math.round(c + Math.cos(a) * (w + 3)), Math.round(c + Math.sin(a) * 13), Math.round(c + Math.cos(a) * (w + 5.4)), Math.round(c + Math.sin(a) * 16), G[3]); } strip(im, oval(c, c, w, 10, -90), 2.5 - i * 0.2, (u, s, x, y) => { const lit = (c - x) * 0.6 + (c - y) * 0.8; return s > 0.4 ? (lit > 4 ? W1 : G[4]) : s > -0.3 ? (lit > 0 ? G[5] : G[3]) : G[2]; }); im.rect(c - 1, c - 1, 2, 2, G[5]); im.rect(c - 1, c - 4, 2, 8, G[4]); im.rect(Math.round(c - w * 0.35), c - 1, Math.max(1, Math.round(w * 0.7)), 2, G[4]); im.rect(c - 1, c - 1, 2, 2, W1); } else { im.rect(c - 2, c - 11, 4, 22, G[3]); im.rect(c - 2, c - 11, 2, 22, W1); im.rect(c - 1, c - 13, 2, 26, G[4]); im.rect(c - 1, c - 9, 1, 16, W1); } add('halo', outline(im, G[0]), c, c); });
  for (let i = 0; i < 6; i++) { const im = box(136, 48), cx = 68, cy = 24, rx = [28, 48, 56, 55, 50, 44][i]; haloRing(im, cx, cy, rx, rx * 0.22, [2, 3.6, 4.2, 4, 3.4, 2.6][i], { rays: 24, rl: [4, 8, 10, 9, 7, 5][i], turn: i * 8, keep: i > 3 ? (u) => { const k = (u * 1.5) % 1; return k > 0.06 * (i - 3) && k < 1 - 0.06 * (i - 3); } : null }); add('big', im, cx, cy); }
  for (let i = 0; i < 4; i++) { const im = box(56, 56), c = 28; if (i < 3) star(im, c, c, [18, 27, 24][i], [9, 13, 10][i], 8, 0, [[G[4], G[5], W1, W1], [G[3], G[4], G[5], W1], [G[2], G[3], G[4]]][i], { sharp: 0.55, wide: [0.6, 0.4, 0.26][i], gain: 1.8 }); if (i) strip(im, oval(c, c, [0, 15, 21, 25][i], [0, 15, 21, 25][i]), [0, 2.2, 1.6, 0.8][i], (u, s) => (i > 2 ? G[2] : s > 0 ? W1 : G[3]), { keep: i > 1 ? (u) => fbm(u * 14, 1, 5, 1) > 0.32 + (i - 2) * 0.16 : null }); add('flash', im, c, c); }
  for (let i = 0; i < 5; i++) {
    const W = 76, HH = 208, cx = 38, by = 204, im = box(W, HH), hw = [7, 17, 22, 17, 9][i];
    im.fill(0, 0, W - 1, by, (x, y) => { const v = y / by, w = hw * (0.62 + 0.38 * v) + Math.sin(y / 17 + i * 2) * 0.6, d = Math.abs(x + 0.5 - cx) / w; if (d >= 1 || (i === 4 && fbm(x / 4, y / 26, 8, 2) < 0.42)) return 0; const k = d + (i > 2 ? 0.24 * (i - 2) : 0); return k > 0.92 ? G[2] : k > 0.78 ? G[3] : k > 0.52 ? G[4] : k > 0.24 ? G[5] : W1; });
    for (let k = 0; k < 10; k++) { const x = Math.round(cx + (hash(k, i, 1) * 2 - 1) * (hw + 5)), y = Math.floor(hash(k, i, 2) * 150), l = 18 + Math.floor(hash(k, i, 3) * 30), out = Math.abs(x - cx) > hw * 0.9; for (let j = 0; j < l; j++) if (out || im.a(x, y + j)) im.px(x, y + j, out ? G[3] : k & 1 ? W1 : G[4]); }
    if (i > 0 && i < 4) { im.ellipse(cx, by - 1, hw + 9, 3.4, G[3]); im.ellipse(cx, by - 1, hw + 5, 2.4, G[5]); im.ellipse(cx, by - 1, hw, 1.6, W1); } add('shaft', im, cx, by);
  }
};
