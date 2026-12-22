// Spell painters, part four: wind and earth. Each P[id](add) adds frames: add(part, img, ox, oy). See _spellkit.mjs.
import { E, H, Z, INK, Img, clamp, lerp, hash, rad, fbm, vnoise, R, TAU, curve, heat, clean, dropSmall, outline, facets, rockPts, strip, oval, puff, star, steps, erode, withEcho, streaks, smooth } from './_spellkit.mjs';
export const P = {};
const W0 = R.wind, F = E.flame, ST = E.hall;
const box = (...a) => new Img(...a);
const polar = (cx, cy, a, r, sq = 1) => [cx + Math.cos(rad(a)) * r, cy + Math.sin(rad(a)) * r * sq];

// ================================================================ WIND
// Wind is drawn by what it draws: long sheets with one bright lip, thin at both ends, and what they carry.
// a sheet along a path: its lip (left of its way) white, its body falling to deep green; k 0 near .. 1 far away
const sheet = (im, path, w, k = 0, o = {}) => strip(im, path, (u) => w * Math.pow(Math.sin((0.02 + u * 0.96) * Math.PI), o.pw ?? 0.75) + 0.35, (u, s) => { const e = Math.min(u, 1 - u) < 0.16; if (k > 0.66) return s > 0.3 ? W0[2] : W0[1]; if (k > 0.33) return s > 0.4 ? W0[3] : s > -0.3 ? W0[2] : W0[1]; return s > 0.42 ? (e ? W0[4] : W0[5]) : s > 0 ? W0[4] : s > -0.45 ? W0[3] : W0[2]; }, o);
// a leaf turning over as it goes: eight ways of lying
const LEAF = [[E.leaf[2], E.grass[3], E.grass[5]], [Z.rag[2], E.wood[4], E.wood[5]]];
function leafAt(im, cx, cy, k, r = 5, pal = LEAF[1]) { const a = rad(k * 45 + 20), w = r * [0.62, 0.4, 0.16, 0.44, 0.66, 0.42, 0.14, 0.46][k & 7], c = Math.cos(a), s = Math.sin(a), p = (u, v) => [cx + u * c - v * s, cy + u * s + v * c]; im.poly([p(-r, 0), p(-r * 0.2, -w), p(r, 0), p(-r * 0.2, w)], pal[1]); im.poly([p(-r, 0), p(-r * 0.2, -w), p(r, 0)], pal[k & 1 ? 2 : 1]); const q = p(-r - 1.6, 0.4), z = p(r * 0.6, 0); im.line(Math.round(q[0]), Math.round(q[1]), Math.round(z[0]), Math.round(z[1]), pal[0]); return im; }

// ---- GUST: a whirlwind with a foot, a waist and a torn crown; the far side of every turn dark behind the near
function twister(W, HH, h, r0, r1, t, n, o = {}) {
  const im = box(W, HH), cx = W / 2, by = HH - 4, rad1 = (v) => r0 + (r1 - r0) * Math.pow(v, 1.25), sway = (v) => Math.sin(v * 4.2 + t * TAU) * 3.2 * v, turn = (k) => (hash(k, 3, 1) + t * (1 + (k % 2))) * 360;
  for (const near of [0, 1]) {
    for (let k = 0; k < n; k++) {
      const v = (k + 0.5) / n, r = rad1(v) * (0.92 + 0.2 * hash(k, 5, 1)), y = by - v * h, x = cx + sway(v), len = 120 + 80 * hash(k, 6, 1), a0 = turn(k) % 180, th = (1.3 + v * 3.1) * (near ? 1 : 0.8), sp = near ? [a0 - 60, len] : [180 + ((a0 * 1.3) % 180) - 70, len * 0.9];
      const lo = near ? 0 : 180, st = clamp(sp[0], lo - 8, lo + 110), en = clamp(st + sp[1], lo + 30, lo + 196); sheet(im, (u) => { const a = st + (en - st) * u; return [x + Math.cos(rad(a)) * r, y + Math.sin(rad(a)) * r * 0.24 - u * (3 + v * 4)]; }, th, near ? (hash(k, 7, 1) > 0.6 ? 0.4 : 0) : 0.8, { pw: 0.6 });
    }
    for (let k = 0; k < (o.bits ?? 5); k++) { const a = k * 137 + t * 720, v = (0.12 + k * 0.17 + t * 0.12) % 1; if ((Math.sin(rad(a)) > 0) !== !!near) continue; const p = [cx + sway(v) + Math.cos(rad(a)) * (rad1(v) + 4), by - v * h + Math.sin(rad(a)) * 4]; if (k % 3 === 2) facets(im, rockPts(p[0], p[1], 2.6, 5, 0.2, k), [p[0] - 1, p[1] - 1], [Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4]]); else leafAt(im, p[0], p[1], Math.floor(k * 3 + t * 8), 4.4); }
  }
  // its crown: sheets flung off it
  for (let k = 0; k < (o.crown ?? 4); k++) { const a = k * 90 + t * 360, c = Math.cos(rad(a)), p = [cx + sway(1) + c * r1 * 0.7, by - h + Math.sin(rad(a)) * r1 * 0.2]; sheet(im, curve([p, [p[0] + c * r1 * 0.5 + 4, p[1] - 5], [p[0] + c * r1 * 0.8 + 3, p[1] - 11 - 3 * Math.sin(rad(a))]]), 1.7, Math.sin(rad(a)) > 0 ? 0 : 0.5); }
  // dust sucked in at its foot
  for (let k = 0; k < (o.dust ?? 6); k++) { const s = ((k + 0.5) / (o.dust ?? 6)) * 2 - 1, q = (t + k * 0.29) % 1; puff(im, cx + s * r1 * (0.92 - q * 0.3), by - 1.5 - q * 5, 2.6 + (1 - Math.abs(s)) * 2.4, R.dust.slice(1, 5), { die: q * 0.6, seed: k, sq: 0.7 }); }
  im.rect(0, by + 1, W, 4, 0); return im;
}
P.gust = (add) => {
  for (let i = 0; i < 3; i++) add('small', twister(40, 50, 36, 3, 11, i / 3, 7, { bits: 1, crown: 2, dust: 3 }), 20, 45);
  for (let i = 0; i < 6; i++) add('twister', twister(88, 112, 88, 4, 28, i / 6, 13, { bits: 6, crown: 5, dust: 7 }), 44, 107);
  steps((() => { const im = box(48, 10); for (let k = 0; k < 3; k++) strip(im, oval(24, 5, 22 - k * 7, 4.2 - k * 1.3, k * 70 + 20, 210), (u) => 1.2 * Math.sin(u * Math.PI) + 0.4, (u, s) => (s > 0 ? Z.dirt[3] : Z.dirt[2])); return erode(im, 0.44, 11, 3.2, 0.6); })(), 5).forEach((im) => add('swirl', im, 24, 5));
};

// ---- RAZORWIND: blades of air, each a hooked moon with a hard white edge and a wake it tears behind it
P.razorwind = (add) => {
  const blade = (r, i, k, g) => {
    const W = 2 * r + 34, HH = 2 * r + 14, cx = W - r - 3, cy = HH / 2, im = box(W, HH);
    if (g) { strip(im, (u) => { const a = rad(-62 + u * 124); return [cx - 6 * g + Math.cos(a) * r, cy + Math.sin(a) * r * 1.08]; }, (u) => (g === 1 ? r * 0.17 : r * 0.1) * Math.sin(u * Math.PI) + 0.3, () => (g === 1 ? W0[2] : W0[1]), g === 2 ? { keep: (u) => fbm(u * 9, i, 5, 1) > 0.4 } : {}); return im; }
    // the wake: the air it tore, in rows of uneven length, thinning to threads as it falls behind
    for (let y = 0; y < HH; y++) { const v = (y + 0.5 - cy) / (r * 1.12); if (Math.abs(v) > 0.86) continue; const q = Math.floor((y + (i * 5)) / (2 + (y >> 2) % 2)), n = hash(q, i * 3 + 1, r), l = n < 0.46 ? 0 : (r * 0.95 + 5) * (0.2 + 0.85 * n) * (1 - v * v * 0.7), x1 = cx + Math.sqrt(1 - v * v) * r - r * 0.36; for (let j = 0; j < l; j++) { const u = j / l; if (u > 0.55 && y % 3 === q % 3) continue; im.px(Math.round(x1 - j), y, u < 0.2 ? W0[3] : u < 0.58 ? W0[2] : W0[1]); } }
    im.fill(0, 0, W - 1, HH - 1, (x, y) => {   // the moon itself: two circles, the inner one set back
      const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / 1.12, d = Math.hypot(dx, dy); if (d > r) return 0; const bx = dx + r * 0.52, by2 = dy * 1.02, d2 = Math.hypot(bx, by2); if (d2 < r * 1.02 || dx < -r * 0.1) return 0; const e = r - d; return e < 1.6 + (Math.abs(dy) < r * 0.5 ? 0.9 : 0) ? W0[5] : e < r * 0.2 ? W0[4] : e < r * 0.34 ? W0[3] : e < r * 0.46 ? W0[2] : W0[1]; });
    return im;
  };
  for (const [part, r] of [['bladeS', 11], ['bladeM', 16], ['bladeL', 23]]) for (let i = 0; i < 3; i++) withEcho(add, part, (k, g) => blade(r, i, k, g), 2 * r + 34 - r - 3, (2 * r + 14) / 2);
  for (let i = 0; i < 4; i++) { const im = box(56, 56), c = 28, L0 = [22, 27, 25, 19][i], at = (u, o) => [c + (u * 2 - 1) * L0 * 0.86 - o * 0.5, c + (1 - u * 2) * L0 * 0.62 - o * 0.86]; if (i < 3) sheet(im, curve([at(0, 0), at(0.5, -4), at(1, 0)]), [4.6, 3.4, 1.7][i], 0, { pw: 1 }); if (i === 0) star(im, c, c, 14, 7, 8, 14, [W0[3], W0[4], W0[5]], { sharp: 0.55 }); if (i) for (const o of [9, -9]) sheet(im, curve([at(0.14, o), at(0.5, o * 1.2), at(0.84, o)]), [0, 2, 1.4, 1][i], i > 2 ? 0.8 : 0.4); if (i) for (let k = 0; k < 6; k++) { const p = polar(c, c, k * 60 + 12, [0, 17, 22, 25][i]); im.rect(Math.round(p[0]), Math.round(p[1]), 3 - (i > 2), 1, W0[i > 2 ? 2 : 4]); } add('cut', im, c, c); }
  for (let i = 0; i < 3; i++) { const im = box(30, 30), c = 15; for (let k = 0; k < 3; k++) sheet(im, (u) => polar(c, c, k * 120 + i * 40 + u * 200, 13 - u * 10), 2, 0); add('swirl', im, c, c); }
  steps((() => { const im = box(28, 28); for (const [o, l] of [[-5, 0.7], [0, 1], [5, 0.62]]) { const a = [14 - 11 * l + o, 14 + 9 * l + o * 0.4], b = [14 + 11 * l + o, 14 - 9 * l + o * 0.4]; strip(im, [a, b], (u) => 1.7 * Math.sin(u * Math.PI) + 0.2, (u, s) => (s < -0.3 ? E.stone[5] : INK)); } return im; })(), 6).forEach((im) => add('gash', im, 14, 14));
};

// ---- TAILWIND: three sheets of wind wound round him from the boots up, their ends streaming off his shoulders
P.tailwind = (add) => {
  const W = 112, HH = 120, cx = 56, by = 114, turns = [[0, 1, 0], [150, 0.86, 10], [265, 0.74, 24]];
  for (const near of [0, 1]) for (let i = 0; i < 6; i++) {
    const im = box(W, HH), t = i / 6; turns.forEach(([a0, k, y0], q) => {
      const A = (u) => a0 - t * 360 - u * 520, X = (u) => { const r = lerp(38, 25, u) * k + (u > 0.8 ? (u - 0.8) * 60 : 0); return [cx + Math.cos(rad(A(u))) * r, by - 6 - y0 - u * 84 + Math.sin(rad(A(u))) * r * 0.2]; }, m = 90; let run = [];
      const flush = () => { if (run.length > 3) { const u0 = run[0], u1 = run[run.length - 1]; strip(im, (v) => X(lerp(u0, u1, v)), (v) => { const u = lerp(u0, u1, v); return (near ? 3.3 : 2) * k * Math.pow(Math.sin((0.03 + u * 0.94) * Math.PI), 0.6) * (0.35 + 0.65 * Math.sin((0.04 + v * 0.92) * Math.PI)); }, (v, s) => (near ? (s < -0.4 ? W0[5] : s < 0.05 ? W0[4] : s < 0.5 ? W0[3] : W0[2]) : s < -0.2 ? W0[2] : W0[1])); if (near) strip(im, (v) => { const p = X(lerp(u0, u1, v)); return [p[0], p[1] + 6]; }, 0.6, (v) => W0[3], { keep: (v) => v > 0.18 && v < 0.62 }); } run = []; };
      for (let j = 0; j <= m; j++) { const u = j / m; if ((Math.sin(rad(A(u))) > 0) === !!near) run.push(u); else flush(); } flush();
    });
    for (let k = 0; k < 4; k++) { const a = k * 90 + 30 - t * 360, y = by - 14 - ((k * 23 + i * 4) % 84), p = polar(cx, y, a, 43, 0.2); if ((Math.sin(rad(a)) > 0) === !!near) im.rect(Math.round(p[0]) - 3, Math.round(p[1]), 6, 1, near ? W0[4] : W0[2]); }
    add(near ? 'wrapF' : 'wrapB', im, cx, by - 4);
  }
  for (let i = 0; i < 8; i++) { const im = box(16, 16); leafAt(im, 8, 8, i, 5.4, LEAF[1]); add('leaf', outline(im, Z.rag[0]), 8, 8); }
  for (let i = 0; i < 6; i++) { const rx = [18, 40, 58, 72, 82, 88][i], ry = rx * 0.2, W2 = 196, H2 = 52, x0 = 98, y0 = 34, im = box(W2, H2), n = 7; for (let k = 0; k < n; k++) { const a0 = k * (360 / n) + i * 22, sp = [58, 56, 48, 40, 30, 20][i]; const s = Math.sin(rad(a0 + sp / 2)); strip(im, oval(x0, y0, rx, ry, a0, sp), (u) => [4.6, 4.4, 3.4, 2.4, 1.6, 0.9][i] * (s > 0 ? 1 : 0.6) * Math.sin((0.04 + u * 0.92) * Math.PI), (u, q) => (s < 0 ? (q > 0 ? W0[3] : W0[1]) : i > 4 ? W0[2] : q > 0.4 ? W0[5] : q > 0 ? W0[4] : W0[2])); } for (let k = 0; k < 8 && i < 5; k++) { const a = k * 45 + 12, p = polar(x0, y0, a, rx + 2, 0.2); puff(im, p[0], p[1] - 3 - i, [4, 5.4, 5, 4.4, 4][i] * (0.8 + 0.4 * hash(k, 1, 1)), R.dust.slice(1, 5), { die: [0, 0.16, 0.4, 0.62, 0.8][i], seed: k, sq: 0.7 }); } add('ring', im, x0, y0 - 1); }
  for (let i = 0; i < 4; i++) { const im = box(34, 20), g = i / 3; for (let k = 0; k < 4; k++) puff(im, 25 - k * 6 - g * 4, 14 - (k % 2) * 3 - g * 2, 5 - k * 0.6, R.dust.slice(1, 5), { die: 0.1 + g * 0.66 + k * 0.05, seed: k, sq: 0.76 }); if (i < 3) sheet(im, [[28, 11], [16, 9 - i], [4, 11 - i * 2]], 1.4, 0.4); add('puff', im, 17, 17); }
};

// ================================================================ EARTH
// one stone: its top plane to the light, its face in the middle tone, its right side in shade, a lit lip on its edges, a
// chip or two out of it. pts: its outline
function rock(im, pts, seed, o = {}) {
  const rp = o.ramp || ST, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0, one = box(im.w, im.h); one.poly(pts, INK);
  const vx = lerp(0.5, 0.72, hash(seed, 1, 1)), vy = lerp(0.2, 0.36, hash(seed, 2, 1)) * (o.top ?? 1), ly = vy + 0.1 + 0.12 * hash(seed, 3, 1), ry = vy - 0.16, bx = vx + lerp(0.02, 0.2, hash(seed, 4, 1)), sh = o.sh || 0;
  const plane = (x, y) => { const u = (x + 0.5 - x0) / w, v = (y + 0.5 - y0) / h, ty = u < vx ? lerp(ly, vy, u / vx) : lerp(vy, ry, (u - vx) / (1 - vx)); if (v < ty) return 0; const rx = lerp(vx, bx, (v - vy) / (1 - vy)); return u > rx ? 2 : 1; };
  const T = [6, 4, 2].map((k) => clamp(k + sh, 1, rp.length - 1)), src = Img.from(one);
  one.fill(Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1), (x, y) => {
    if (!src.a(x, y)) return 0; const p = plane(x, y), l = !src.a(x - 1, y), t = !src.a(x, y - 1), b = !src.a(x, y + 1), r = !src.a(x + 1, y); if (b) return rp[Math.max(0, T[2] - 1)]; if (t || (l && p < 2)) return rp[Math.min(rp.length - 1, T[p] + 1)]; if (r) return rp[Math.max(0, T[p] - 1)];
    if (p === 1 && plane(x, y - 1) === 0) return rp[Math.min(rp.length - 1, T[1] + 1)]; if (p === 2 && plane(x - 1, y) === 1) return rp[T[1] + 1 > rp.length - 1 ? rp.length - 1 : T[1] + 1]; const n = vnoise(x / 3.4, y / 2.6, seed); return n > 0.8 ? rp[Math.max(1, T[p] - 1)] : n < 0.14 && p < 2 ? rp[Math.min(rp.length - 1, T[p] + 1)] : rp[T[p]];
  });
  clean(one, 0); if (w > 12 && !o.whole) { let x = lerp(x0, x1, 0.3 + 0.3 * hash(seed, 5, 1)), y = lerp(y0, y1, 0.4); for (let j = 0; j < 4 + h * 0.2; j++) { if (one.a(x | 0, y | 0)) one.px(x | 0, y | 0, rp[1]); y += 1; if (hash(j, seed, 6) > 0.5) x += hash(j, seed, 7) > 0.5 ? 1 : -1; } }
  im.blit(outline(one, o.ink || INK), 0, 0); return im;
}
// a squared stone about (cx, cy), corners knocked off, turned by `turn` degrees
const slabPts = (cx, cy, w, h, seed, turn = 0, j = 0.1) => { const c = Math.cos(rad(turn)), s = Math.sin(rad(turn)), q = (u, v) => { const x = u * w * 0.5, y = v * h * 0.5; return [cx + x * c - y * s, cy + x * s + y * c]; }, r = (k) => 1 - hash(k, seed, 21) * j * 2; return [q(-r(1), -0.72), q(-0.66, -r(2)), q(0.6, -r(3)), q(r(4), -0.6), q(r(5), 0.64), q(0.7, r(6)), q(-0.62, r(7)), q(-r(8), 0.6)]; };
const magma = (im, x, y, r) => { im.ellipse(x, y, r, r * 0.6, F[1]); im.ellipse(x, y, r * 0.6, r * 0.4, F[2]); };
const dustRoll = (add, part, W, HH, cx, by, n, frames, r, spread, o = {}) => { for (let i = 0; i < frames; i++) { const g = i / (frames - 1), im = box(W, HH), L0 = []; for (let k = 0; k < n; k++) { const s = n === 1 ? 0 : (k / (n - 1)) * 2 - 1, j = hash(k, 5, 1), rr = r * (0.62 + 0.6 * j) * (1 - Math.abs(s) * 0.4) * (0.7 + Math.min(0.42, g)); L0.push([cx + s * spread * (0.5 + 0.5 * Math.pow(g, 0.6)), by - rr * 0.6 - (1 - Math.abs(s)) * (o.up ?? 22) * Math.pow(g, 0.8) * (0.4 + j) - (k & 1 ? rr * 0.6 : 0), rr, k]); } L0.sort((a, b) => a[1] - b[1]); for (const [x, y, rr, k] of L0) puff(im, x, y, rr, g > 0.55 ? R.dust.slice(0, 4) : R.dust.slice(1, 5), { die: clamp(g * 1.02 - 0.12 + (hash(k, 6, 1) - 0.5) * 0.2), seed: k + 1, sq: 0.82 }); im.rect(0, by + 1, W, HH, 0); add(part, dropSmall(im, 5), cx, by); } };
const cracks = (add, part, w, h, n, seed) => { const cx = w / 2, cy = h / 2; for (let i = 0; i < n; i++) { const im = box(w, h); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + 0.4; let x = cx, y = cy; for (let j = 0; j < w * 0.45; j++) { const c = j < w * 0.24 ? [F[3], F[1], INK, INK][i] : [F[1], INK, INK, INK][i]; im.px(x | 0, y | 0, c); if (j < w * 0.2) im.px(x | 0, (y | 0) + 1, i ? INK : F[0]); x += Math.cos(a) * 1.05; y += Math.sin(a) * 0.3 + (hash(j, k, seed) - 0.5) * 0.9; y = clamp(y, 1, h - 2); } } add(part, i === n - 1 ? erode(im, 0.4, seed, 3, 0.6) : im, cx, cy); } };

// ---- STONEFIST: the floor splits and a fist of living rock comes up out of it, knuckles first
P.stonefist = (add) => {
  for (let i = 0; i < 4; i++) { const im = box(88, 34), cx = 44, by = 27, u = (i + 1) / 4, l = 38 * u; for (const sd of [-1, 1]) { let y = by - 1; const pts = [[cx, y]]; for (let j = 1; j <= 7; j++) { y = by - 1 + (hash(j, sd + 3, 2) - 0.5) * 5; pts.push([cx + (sd * l * j) / 7, y]); } strip(im, pts, (v) => 3.6 * u * (1 - v) + 0.5, (v, s) => (Math.abs(s) > 0.6 ? F[0] : Math.abs(s) > 0.3 ? F[1] : i > 1 && v < 0.6 ? F[3] : F[2])); } for (let k = 0; k < 7; k++) { const s = (k - 3) / 3, h = (3 + 7 * hash(k, 4, 4)) * u * (1 - Math.abs(s) * 0.4); rock(im, slabPts(cx + s * l * 0.86, by - h - (k & 1 ? 3 : -2), 11, 6, k, (s * 24 + (hash(k, 1, 9) - 0.5) * 30) * u), k, { whole: 1 }); } if (i > 1) { const hf = heat(88, 34); for (let k = 0; k < 5; k++) hf.lick(cx + (k - 2) * 9, by, -90 + (k - 2) * 6, 2.4, 9 + i * 3 - Math.abs(k - 2) * 2, k * 0.3 + i * 0.4, k, {}); im.blit(clean(hf.img(F, [0.05, 0.2, 0.38, 0.6, 0.86, 1.2])), 0, 0); } add('seam', im, cx, by); }
  const W = 128, HH = 196, cx = 64, by = 184;
  // the fist, stone by stone, about its foot: [x, y, w, h, turn, shade]
  const S0 = [];
  S0.push([-15, -10, 32, 24, 4, 0], [15, -9, 30, 22, -6, -1], [8, -31, 36, 22, 3, -1], [-15, -33, 24, 26, -4, 0], [-3, -54, 40, 21, -3, 0], [15, -55, 14, 18, 6, -1], [-9, -74, 25, 21, 5, 0], [9, -75, 20, 20, -4, -1]);
  S0.push([0, -90, 43, 13, 0, 1], [9, -107, 46, 27, 3, -1], [-14, -107, 32, 26, -4, 0]);                      // the wrist's ring and the heel of the palm
  for (let k = 3; k >= 0; k--) S0.push([-23.5 + k * 16, -128 + Math.abs(k - 1.4) * 1.8, 16.4, 17, (k - 1.5) * 2, k > 2 ? -2 : -1]);   // the fingers folded in
  for (let k = 3; k >= 0; k--) S0.push([-24.5 + k * 16.6, -147 + Math.abs(k - 1.4) * 3, 18.4, 25, (k - 1.5) * 7, k > 2 ? 0 : 1]);        // the knuckles
  S0.push([-28, -113, 20, 25, -18, 1], [-11, -117, 27, 14, 12, 1], [8, -113, 17, 12, 22, 1]);              // the thumb laid over them
  const fist = (dy, o = {}) => {
    const im = box(W, HH), b = o.b || 0; if (!b) { im.poly([[cx - 26, by], [cx - 18, by - 84 + dy], [cx - 27, by - 104 + dy], [cx - 27, by - 142 + dy], [cx + 27, by - 142 + dy], [cx + 28, by - 104 + dy], [cx + 16, by - 84 + dy], [cx + 26, by]], o.glow ? F[o.glow] : F[0]); }
    S0.forEach(([x, y, w, h, tu, sh], k) => { const up = -y / 160, d = b ? b * (0.5 + hash(k, 3, 3)) : 0, X = cx + x * (1 + d * 0.9) + (o.jit ? Math.round((hash(k, 8, 8) - 0.5) * o.jit) : 0), Y = by + y + dy + (b ? Math.min(-y - h * 0.4, d * d * 150 * (0.5 + up)) : 0); if (b > 0.8 && k % 3 === 1) return; if (Y - h / 2 > by) return; rock(im, slabPts(X, Y, w, h, k, tu + d * 110 * (hash(k, 4, 4) - 0.5)), k + 40, { sh }); });
    if (o.cr) for (let k = 0; k < o.cr; k++) { let x = cx + [-8, 10, 2, -14, 16, -4][k], y = by - 150 + k * 19 + dy; for (let j = 0; j < 30; j++) { const X = x | 0, Y = y | 0; if (im.a(X, Y)) { im.px(X, Y, F[3]); im.px(X + 1, Y, F[1]); if (o.cr > 3) im.px(X - 1, Y, F[2]); } y += 1; x += (hash(j, k, 12) - 0.5) * 2.6; } }
    im.rect(0, by + 1, W, HH, 0);
    for (let k = 0; k < 9; k++) { const s = (k - 4) / 4, x = cx + s * (o.wide || 46), h = 9 + 7 * hash(k, 9, 9) - Math.abs(s) * 6; if (Math.abs(s) < 0.3 && !b) continue; rock(im, slabPts(x, by - h * 0.32, 15, h, k + 60, s * (o.tilt ?? 38) + 10 * (hash(k, 6, 9) - 0.5)), k + 70, { sh: s > 0 ? -1 : 0, whole: 1 }); }
    im.rect(0, by + 2, W, HH, 0); return im;
  };
  const F0 = [[112, { glow: 2, wide: 36, tilt: 60 }], [62, { glow: 2, wide: 42, tilt: 56 }], [18, { glow: 1, wide: 46, tilt: 46 }], [-7, { glow: 2, wide: 50, tilt: 40 }], [0, { glow: 1 }], [0, {}], [1, { cr: 3 }], [3, { cr: 6, jit: 4, glow: 2 }], [4, { b: 0.42, jit: 4 }], [6, { b: 0.76 }], [8, { b: 1.08 }]];
  F0.forEach(([dy, o], i) => { const im = fist(dy, o); if (i < 4) { const k = [0.5, 0.8, 1, 0.8][i]; for (let q = 0; q < 6; q++) { const s = (q - 2.5) / 2.5, p = [cx + s * (30 + i * 9), by - [30, 52, 60, 44][i] * (1 - Math.abs(s) * 0.4) * (0.6 + 0.6 * hash(q, i, 5))]; rock(im, slabPts(p[0], p[1], 7, 6, q, i * 50 + q * 40, 0.2), q, { whole: 1 }); } const hf = heat(W, HH); for (let q = 0; q < 6; q++) hf.lick(cx + (q - 2.5) * 13, by + 1, -90 + (q - 2.5) * 12, 3.2, 26 * k * (1 - Math.abs(q - 2.5) * 0.14), q * 0.3 + i * 0.3, q, {}); im.blit(clean(hf.img(F, [0.05, 0.2, 0.38, 0.6, 0.86, 1.2])), 0, 0); } add('fist', i === 10 ? erode(im, 0.2, 5, 6) : im, cx, by); });
  slabFrames(add, 'slab', 28, 18, 10); for (let i = 0; i < 4; i++) { const im = box(15, 15); rock(im, slabPts(7.5, 7.5, 9, 8, i, i * 38, 0.2), i, { whole: 1 }); add('chunk', im, 7.5, 7.5); }
  dustRoll(add, 'dust', 204, 98, 102, 93, 13, 7, 17, 86, { up: 30 });
  crater(add, 'crater', 92, 14);
};
function crater(add, part, w, h) { const cx = w / 2, cy = h * 0.5; for (let i = 0; i < 3; i++) { const im = box(w, h); im.ellipse(cx, cy, w * 0.34, h * 0.36, (x, y) => (i === 0 && Math.hypot((x - cx) / (w * 0.2), (y - cy) / (h * 0.2)) < 1 ? F[1] : INK)); for (let k = 0; k < 14; k++) { const p = polar(cx, cy, k * 25.7, w * 0.38, 0.13); if (i === 2 && k % 3 === 0) continue; rock(im, slabPts(p[0], p[1], 9 + 3 * hash(k, 1, 1), 5, k, k * 20 % 40 - 20), k, { whole: 1, sh: -1 }); } add(part, i === 2 ? erode(im, 0.36, 6, 3.6, 0.6) : im, cx, cy + 1); } }
// a flagstone turning over in the air: eight ways, its face, its edge, its back
function slabFrames(add, part, S1, w, h) { const TH = [[1, 0.9], [0.92, 0.5], [0.74, 0.16], [0.9, 0.52], [1, 0.92], [0.92, 0.46], [0.74, 0.2], [0.9, 0.6]]; for (let i = 0; i < 8; i++) { const im = box(S1, S1), c = S1 / 2, a = i * 45 + 12, hh = Math.max(4, h * TH[i][1]), th = 5 * (1 - TH[i][1]) + 2, dn = [0, Math.round(th)]; const f = slabPts(c, c - th / 2, w * TH[i][0], hh, i % 4, a, 0.08), one = box(S1, S1); one.poly(f.map(([x, y]) => [x + dn[0], y + dn[1]]), ST[2]); for (let k = 0; k <= th; k++) one.poly(f.map(([x, y]) => [x, y + k]), ST[2]); im.blit(outline(one, INK), 0, 0); rock(im, f, i % 4 + 9, { whole: 1, sh: i > 3 ? -1 : 0, top: 0.8 }); add(part, im, c, c); } }

// ---- TREMOR: a wave runs along the floor under its own flagstones; each one stands up as it passes, and falls back
P.tremor = (add) => {
  const W = 164, HH = 100, cx = 82, by = 94, wave = (x) => Math.exp(-Math.pow((x - 4) / (x > 4 ? 21 : 32), 2));
  for (let i = 0; i < 6; i++) {   // the stones stay where they lie in the world while the wave runs right at 10 px a frame
    const im = box(W, HH), L0 = []; const hf = heat(W, HH); for (let k = -6; k <= 9; k++) { const x = k * 15 - i * 10 + 15; if (Math.abs(x) > 74) continue; L0.push([x, ((k % 4) + 4) % 4]); }
    im.poly(Array.from({ length: 41 }, (_, j) => { const x = -64 + j * 3.2; return [cx + x, by - wave(x) * 40]; }).concat([[cx + 66, by + 2], [cx - 66, by + 2]]), F[0]); im.poly(Array.from({ length: 31 }, (_, j) => { const x = -36 + j * 2.4; return [cx + x, by - wave(x) * 34 + 4]; }).concat([[cx + 40, by + 2], [cx - 40, by + 2]]), F[1]); im.poly(Array.from({ length: 21 }, (_, j) => { const x = -16 + j * 2; return [cx + x, by - wave(x) * 26 + 6]; }).concat([[cx + 26, by + 2], [cx - 18, by + 2]]), F[2]);
    for (let k = 0; k < 6; k++) hf.lick(cx - 22 + k * 9, by - 20 - wave(-22 + k * 9) * 18, -96 + (k - 3) * 9, 3, 20 + 8 * hash(k, i, 1), k * 0.3 + i / 6, k, { whip: 0.7 }); im.blit(clean(hf.img(F, [0.05, 0.2, 0.38, 0.6, 0.86, 1.2])), 0, 0);
    L0.sort((a, b) => wave(b[0]) - wave(a[0])); for (const [x, sd] of L0) { const v = wave(x), h = 9 + v * 46 + sd * 2 * v, tilt = clamp((x - 4) / 34, -1, 1) * 34 + (sd - 1.5) * 4 * v, w = 15; rock(im, slabPts(cx + x + Math.sin(rad(tilt)) * h * 0.3, by - h * 0.44 * (0.5 + 0.5 * Math.cos(rad(tilt))) - v * 5, w, h, sd + 3, tilt, 0.08), sd + 20, { sh: x > 14 ? -1 : 0, top: 0.6 }); }
    for (let k = 0; k < 5; k++) { const a = hash(k, i, 3), p = [cx - 30 + a * 66, by - 62 - 26 * hash(k, i, 4)]; rock(im, slabPts(p[0], p[1], 7, 5, k, k * 50 + i * 40, 0.2), k, { whole: 1 }); }
    for (let k = 0; k < 4; k++) puff(im, cx - 46 - k * 8, by - 8 - k * 4, 9 - k, R.dust.slice(1, 5), { die: k * 0.2 + (i % 2) * 0.06, seed: k + i, sq: 0.8 });
    im.rect(0, by + 1, W, HH, 0); add('heave', im, cx, by - 1);
  }
  for (let i = 0; i < 4; i++) { const im = box(92, 46), c = 46, b2 = 41, g = [1, 0.7, 0.42, 0.18][i]; if (i < 3) im.ellipse(c, b2, 26 * g + 6, 7 * g + 2, F[i]); for (let k = 0; k < 6; k++) { const s = (k - 2.5) / 2.5, h = 7 + 22 * g * (1 - Math.abs(s) * 0.7) + 3 * hash(k, 2, 2); rock(im, slabPts(c + s * 32, b2 - h * 0.4, 14, h, k, s * 30 * g + (hash(k, 3, 3) - 0.5) * 14), k + 30, { sh: s > 0.3 ? -1 : 0, top: 0.7 }); } im.rect(0, b2 + 1, 92, 10, 0); add('swell', im, c, b2 - 1); }
  slabFrames(add, 'slab', 34, 22, 12); for (let i = 0; i < 4; i++) { const im = box(16, 16); rock(im, slabPts(8, 8, 10, 8, i + 4, i * 41, 0.2), i + 4, { whole: 1 }); add('chunk', im, 8, 8); }
  dustRoll(add, 'dust', 148, 72, 74, 67, 9, 6, 14, 60, { up: 20 }); cracks(add, 'crack', 48, 9, 4, 3);
};

// ---- BULWARK: a pier of the old city wall, squared stone and mortar, the mark of the earth cut in its face
P.bulwark = (add) => {
  const W = 76, HH = 124, cx = 38, by = 116, hw = 21;
  const courses = (H1) => { const L0 = [], n = Math.round((H1 - 12) / 15), ch = (H1 - 12) / n; for (let r = 0; r < n; r++) { const y = -r * ch - ch / 2, cuts = r & 1 ? [-1, 0.06, 1] : [-1, -0.34, 0.42, 1]; for (let k = 0; k < cuts.length - 1; k++) L0.push([((cuts[k] + cuts[k + 1]) / 2) * hw, y, ((cuts[k + 1] - cuts[k]) / 1) * hw - 0.6, ch - 0.4, r, k === cuts.length - 2 ? -1 : hash(r, k, 1) > 0.62 ? 1 : 0]); } for (const s of [-1, 0, 1]) L0.push([s * 16.4, -H1 + 6, 14, 14, n, s > 0 ? 0 : 1]); L0.push([0, -H1 + 14, hw * 2 + 6, 6, n, 1]); return L0; };
  // one squared stone: a lit lip above and left, a shaded one below and right, the face worked with the point
  const ashlar = (im, x, y, w, h, sh, seed) => { const x0 = Math.round(x - w / 2), x1 = Math.round(x + w / 2) - 1, y0 = Math.round(y - h / 2), y1 = Math.round(y + h / 2) - 1, b = 4 + sh; for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const l = i === x0, r = i === x1, t = j === y0, d = j === y1; if ((l || r) && (t || d)) { im.px(i, j, ST[1]); continue; } let k = b; if (t || (l && j < y1 - 1)) k = b + 2; else if (d || r) k = b - 2; else if (j === y0 + 1 && i < x1 - 2) k = b + 1; else { const n = vnoise(i / 3.6, j / 2.4, seed); if (n > 0.78) k = b - 1; else if (n < 0.16) k = b + 1; } im.px(i, j, ST[clamp(k, 1, 7)]); } };
  const wall = (H1, o = {}) => {
    const im = box(W, HH), dy = o.dy || 0, list = courses(H1), b = o.b || 0, whole = box(W, HH);
    if (!b) { const sd = box(W, HH); sd.rect(cx + hw - 1, by - H1 + 13 + dy, 7, H1, ST[1]); for (let r = 0; r * 15 < H1 - 16; r++) sd.hline(cx + hw - 1, cx + hw + 5, Math.round(by - r * 15 + dy), INK); sd.vline(cx + hw + 5, by - H1 + 13 + dy, by + dy, ST[2]); whole.blit(sd, 0, 0); whole.rect(cx - hw, by - H1 + 12 + dy, hw * 2, H1, ST[1]); }
    list.forEach(([x, y, w, h, r, sh], k) => { const d = b ? b * (0.4 + hash(k, 3, 3)) * (0.4 + (r + 1) / 7) : 0, X = cx + x + d * (x * 0.9 + (hash(k, 5, 5) - 0.5) * 24), Y = by + y + dy + (b ? Math.min(-y - h / 2, d * d * 90) : 0); if (o.miss && o.miss.includes(k)) { whole.rect(Math.round(cx + x - w / 2), Math.round(by + y - h / 2 + dy), Math.round(w), Math.round(h), INK); return; } if (b) rock(whole, slabPts(X, Y, w, h, k, d * 130 * (hash(k, 6, 6) - 0.5), 0.05), k, { sh, whole: 1 }); else ashlar(whole, X, Y, w, h, sh, k + 3); });
    if (!b && o.rune !== 0) { const gx = cx - 1, gy = Math.round(by - H1 * 0.55 + dy), on = o.lit ?? 2, C1 = [ST[1], F[1], F[2], F[3]][on], C2 = [ST[2], F[0], F[1], F[2]][on], ln = (a, b0, c, d) => { whole.line(gx + a, gy + b0 + 1, gx + c, gy + d + 1, C2); whole.line(gx + a, gy + b0, gx + c, gy + d, C1); }; ln(-11, -9, 11, -9); ln(-11, -9, 0, 10); ln(11, -9, 0, 10); ln(-7, 1, 7, 1); ln(0, 10, 0, 17); }   // the sign of earth
    if (o.cr) for (let k = 0; k < o.cr; k++) { let x = cx + [8, -12, 14, -4, 2][k], y = by - H1 + 8 + k * 13 + dy; for (let j = 0; j < 34 + k * 6; j++) { const X = Math.round(x), Y = Math.round(y); if (whole.a(X, Y) && Y < by) { whole.px(X, Y, INK); whole.px(X + 1, Y, j % 5 ? ST[1] : ST[6]); if (o.cr > 2 && j % 9 < 4) whole.px(X, Y, F[1]); } y += 1; x += (hash(j, k, 14) - 0.5) * 3; } }
    outline(whole, INK); im.blit(whole, 0, 0); im.rect(0, by + 1, W, HH, 0);
    if (!o.bare) for (let k = 0; k < 7; k++) { const s = (k - 3) / 3, h = 6 + 5 * hash(k, 9, 2); if (Math.abs(s) < 0.5 && !b && dy <= 0) continue; rock(im, slabPts(cx + s * 29, by - h * 0.34, 11, h, k + 11, s * 30 + 12 * (hash(k, 6, 9) - 0.5)), k + 80, { whole: 1, sh: s > 0 ? -1 : 0 }); } im.rect(0, by + 1, W, HH, 0); return im;
  };
  const set = (H1, name, ups, crs, brk) => { ups.forEach((dy, i) => add(name === 'low' ? 'low' : 'wall', wall(H1, { dy, lit: i === ups.length - 1 ? 2 : i === ups.length - 2 ? 3 : 1 }), cx, by - 1)); crs.forEach((o) => add(name === 'low' ? 'lowcracked' : 'cracked', wall(H1, o), cx, by - 1)); brk.forEach((b, i) => { const im = wall(H1, { b, dy: 2 }); add(name === 'low' ? 'lowcrumble' : 'crumble', b > 1 ? erode(im, 0.24, 7, 6) : im, cx, by - 1); }); };
  set(104, 'wall', [80, 48, 16, -5, 1, 0], [{ cr: 2, lit: 2 }, { cr: 3, lit: 1 }, { cr: 5, lit: 1, miss: [13, 17] }], [0.3, 0.62, 0.95, 1.2]);
  set(70, 'low', [46, 18, -4, 1, 0], [{ cr: 2, lit: 2 }, { cr: 4, lit: 1, miss: [8] }], [0.42, 1.05]);
  slabFrames(add, 'block', 30, 16, 12); for (let i = 0; i < 4; i++) { const im = box(14, 14); rock(im, slabPts(7, 7, 8, 7, i + 8, i * 37, 0.2), i + 8, { whole: 1 }); add('chunk', im, 7, 7); }
  dustRoll(add, 'dust', 138, 62, 69, 57, 9, 6, 12, 56, { up: 16 });
};
