// What goes with the Starless Seer and is not himself: the moons he turns and the shards of them, the stars he hangs on the air and those he treads on, the
// black star of the Eclipse, what the glass throws, and what is left when he falls: the ball that stood on his shoulders, and the telescope. Every size and
// every angle is painted for itself; nothing here is a turned or a scaled picture. Skipped by tools/bake_packs.mjs.
import { Img, C, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import { V, stage, rad } from './_solid.mjs';
import { rim, settle, stepUp, noise } from './_figure.mjs';
import { STAR, FIRE, RED, NIGHT, WHITE, ICE, GOLD, MOON, BRASS, HIDE, KEEP, BALL, eclipse, scope, P } from './_seer.mjs';
const { sin, cos, abs, PI, max, min, round, hypot, atan2, floor } = Math, num = (c) => (typeof c === 'number' ? c : C(c)) | 0, INK = num('#140d1f');
const put = (pk, n, I, ox, oy, row) => pk.put(n, I, ox, oy, row);
// a dark edge about the whole of it
function edged(I, c = INK) { const { w, h, d } = I, O = d.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x; if (O[k]) continue; if ((x && O[k - 1]) || (x < w - 1 && O[k + 1]) || (y && O[k - w]) || (y < h - 1 && O[k + w])) d[k] = c; } return I; }
const pic = (w, h, ox, oy, fn) => { const I = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x - ox, y - oy); if (c !== null && c !== undefined && c !== false) I.d[y * w + x] = num(c); } return I; };

// ---------------------------------------------------------------- a moon: a ball of pale stone with its seas and its craters, lit from one side, as much of it lit as `ph` says (0 a sickle .. 4 full)
const PALE = [NIGHT[2], '#3e3c5a', '#6e7090', '#a4aac2', '#d4dae8', '#f8fbff'], BLOOD = [NIGHT[1], '#2a0618', '#5e0c26', '#9c1830', '#d8413a', '#f6905a'];
function moon(r, ph, R, turn) {
  const n = Math.ceil(r) + 2, a = [-1.05, -0.5, 0.1, 0.6, 1.15][ph], Lx = cos(a), Lz = sin(a), seas = [[-0.35, -0.3, 0.44], [0.38, 0.12, 0.34], [-0.1, 0.55, 0.3], [0.5, -0.5, 0.2]], I = pic(n * 2 + 1, n * 2 + 1, n, n, (x, y) => {
    const d = hypot(x, y); if (d > r) return null; const z = Math.sqrt(max(0, r * r - d * d)) / r, u = x / r, v = y / r, l = u * Lx * 0.86 + z * Lz + -v * 0.3 * max(0.2, Lz); let i = l > 0.72 ? 5 : l > 0.42 ? 4 : l > 0.14 ? 3 : l > -0.06 ? 2 : d > r - 1.2 ? 1 : 0;
    const p = u + turn; for (const [sx, sy, sr] of seas) { const e = hypot(((p - sx + 5) % 2.2) - (5 % 2.2) + 0, v - sy) / (0.5 + 0.5 * z); if (e < sr && i > 1) { i -= 1; break; } } return R[i]; }); return edged(I);
}
// ---------------------------------------------------------------- a star: four rays, the upright pair the longer; n how long
const starOf = (R, n, w = 1) => { const k = n + 2; return pic(k * 2 + 1, k * 2 + 1, k, k, (x, y) => { const a = abs(x), b = abs(y); if (a <= w && b <= w && a + b <= w + (w > 1 ? 1 : 0)) return R[4]; if (a === 0 && b <= n) return R[b > n * 0.7 ? 1 : b > n * 0.42 ? 2 : 3]; if (b === 0 && a <= n * 0.8) return R[a > n * 0.6 ? 1 : a > n * 0.34 ? 2 : 3]; if (n > 5 && a === b && a <= 2) return R[2]; if (n > 5 && min(a, b) === 1 && max(a, b) < n * 0.36) return R[2]; return null; }); };
// a splinter of a moon, pointing along a
function shard(a, R) { const u = cos(a), v = sin(a), I = pic(27, 27, 13, 13, (x, y) => { const t = x * u + y * v, s = x * -v + y * u, w = t > 0 ? 2.6 * (1 - t / 8.6) : 2.6 * (1 + t / 9.5) ** 0.7; if (t > 8.4 || t < -9 || abs(s) > w) return null; return R[s < -0.4 ? 5 : t > 5 ? 4 : s < 0.9 ? 4 : 2]; }); return edged(I); }

export function kit(pk) {
  for (const [nm, R, r] of [['moon', PALE, 8.4], ['blood', BLOOD, 9.6]]) for (let k = 0; k < 8; k++) { const ph = [4, 3, 2, 1, 0, 1, 2, 3][k], I = moon(r, ph, R, k * 0.55), n = (I.w - 1) / 2; put(pk, `${nm}_${k}`, I, n, n, nm); }
  // about to go: a ring of light round it, drawing in
  for (const [nm, R] of [['halo', STAR], ['rhalo', [RED[2], RED[3], FIRE[2], FIRE[3], FIRE[4]]]]) for (let k = 0; k < 3; k++) { const r = 17 - k * 2.4; put(pk, `${nm}_${k}`, pic(45, 45, 22, 22, (x, y) => { const d = hypot(x, y), a = atan2(y, x) + k * 0.4, g = abs((((a / (PI / 2)) % 1) + 1) % 1 - 0.5) * 2; return abs(d - r) < 0.4 + 1.1 * g && g > 0.24 ? R[g > 0.72 ? 4 : g > 0.45 ? 3 : 1] : null; }), 22, 22, nm); }
  for (const [nm, R] of [['star', STAR], ['ember', [RED[1], RED[3], FIRE[2], FIRE[3], FIRE[5]]]]) [2, 3, 5, 8, 11].forEach((n, k) => { const I = starOf(R, n, k > 2 ? 2 : 1); put(pk, `${nm}_${k}`, I, n + 2, n + 2, nm); });
  // the light he leaves on the air where he trod, going
  for (const [nm, R] of [['tread', STAR], ['rtread', [RED[2], RED[3], FIRE[3], FIRE[4]]]]) for (let k = 0; k < 3; k++) { const n = [9, 6, 3][k]; put(pk, `${nm}_${k}`, pic(27, 5, 13, 1, (x, y) => (abs(x) <= n - 3 * abs(y) && y >= 0 - (k ? 0 : 0) && y < 3 ? R[max(0, (abs(x) < 4 - y ? 3 : abs(x) < 7 ? 1 : 0) - k)] : null)), 13, 1, nm); }
  for (const [nm, R] of [['shard', PALE], ['rshard', BLOOD]]) for (let k = 0; k < 16; k++) put(pk, `${nm}_${k}`, shard((k / 16) * 2 * PI, R), 13, 13, nm);
  // the black star, as it drinks: four sizes, the light about each in three ways; and it gone wrong, cracked across with white
  [12, 17, 23, 29].forEach((r, s) => { for (let k = 0; k < 3; k++) { const n = 66, I = new Img(n * 2, n * 2); eclipse(I, 0, 0, 0, null, { two: 1, cor: 1, ph: k, es: s > 1 ? 3 : 2, eye: 60 + k * 14, slip: 0, nb: 0 }, r, { W: n * 2, H: n * 2, OX: n, OY: n }); put(pk, `void_${s}${k}`, I, n, n, 'void'); } });
  { const n = 66, I = new Img(n * 2, n * 2); eclipse(I, 0, 0, 0, null, { two: 1, cor: 2, ph: 1, es: 0, eye: 0, slip: 0, nb: 0 }, 29, { W: n * 2, H: n * 2, OX: n, OY: n }); for (let g = 0; g < 5; g++) { let x = 0, y = 0, a = g * 1.26 + 0.4; for (let i = 0; i < 27; i++) { x += cos(a); y += sin(a); if (i % 7 === 6) a += (hash(g, i, 4) - 0.5) * 1.7; const w = i < 10 ? 1 : 0; for (let q = -w; q <= w; q++) I.px(round(n + x + (abs(sin(a)) > 0.7 ? q : 0)), round(n + y + (abs(sin(a)) > 0.7 ? 0 : q)), num(i < 14 ? FIRE[5] : FIRE[3])); } } put(pk, 'void_x', I, n, n, 'void'); }
  // open to a blow: the black slid off what it hides
  for (const [nm, two] of [['slip', 0], ['rslip', 1]]) for (let k = 0; k < 2; k++) { const n = 24, I = new Img(n * 2, n * 2); eclipse(I, 0, 0, 0, null, { two, cor: 1, ph: k, es: 0, eye: 0, slip: 0.86 + 0.14 * k, nb: 0 }, BALL, { W: n * 2, H: n * 2, OX: n, OY: n }); put(pk, `${nm}_${k}`, I, n, n, nm); }
  // what stood on his shoulders, gone out: a ball of black glass, rolling. The light on it stays where it is; a chip in it goes round
  for (let k = 0; k < 6; k++) { const a = (k / 6) * 2 * PI, cx = cos(a) * 5.6, cy = sin(a) * 5.6; put(pk, `ball_${k}`, edged(pic(25, 25, 12, 12, (x, y) => { const d = hypot(x, y); if (d > 10.4) return null; if (hypot(x - 3.4, y + 4) < 2.5) return x - y > 8 ? '#f8fbff' : NIGHT[7]; if (d > 9.1) return NIGHT[x - y > 3 ? 7 : x - y > -7 ? 6 : 5]; if (hypot(x - cx, y - cy) < 1.9) return hypot(x - cx + 0.6, y - cy + 0.6) < 1 ? NIGHT[7] : NIGHT[5]; return NIGHT[d > 7.4 && y - x > 2 ? 3 : hypot(x - 3, y + 3) < 6 ? 2 : 1]; })), 12, 11, 'ball'); }
  // the telescope let go: over it goes, and there it lies
  const W = 260, H = 200, OX = 130, OY = 160, tube = (n, a, wc, ext, h, lens = 0) => { const G = [], mk = {}; scope((name, solids, mat, o = {}) => G.push({ name, solids, mat, ...o }), [0, -h, 0], V.unit([cos(a * rad) * cos(wc * rad), -sin(a * rad), cos(a * rad) * sin(wc * rad)]), P({ ext, lens }), mk); const Pic = stage(W, H, OX, OY), Q = new Pic().cast(G).shade().tidy(1).seams(1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, stepUp([BRASS, HIDE])); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); pk.put(n, L, F.ox, F.oy, 'tube'); };
  [[-66, 30], [-30, 40], [8, 60], [52, 40]].forEach(([a, wc], k) => tube('tube_' + k, a, wc, 0.4, 60, 1)); tube('tube_lie', 2, 14, 0.4, 7);
}
void WHITE; void ICE; void GOLD; void MOON; void noise; void floor;
