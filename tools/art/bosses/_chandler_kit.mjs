// What goes with the Burnt Chandler and is not himself: candle flames of every size, burning tallow in the air and on the
// floor, the shards of the shell he casts on himself, smoke, and the pool that slid off him, with his face in it. Nothing
// here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, OUTLINE } from '../rig.mjs';
import { V, frameOf, ell, cone, box, stage } from './_solid.mjs';
import * as PAL from '../palette.mjs';
import { FL, CHAR, WAX, CUT_WAX as CUT_W, wax, face, plain, CUT_CHAR } from './_chandler.mjs';
const { sin, cos, PI, round, abs, hypot, max, min, floor, ceil } = Math, TAU = PI * 2, F3 = { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, INK = OUTLINE;
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.6), F = new Frame(W, H, OX, OY); Q.bake(F.img); if (o.floor) for (let y = OY + 1; y < H; y++) for (let x = 0; x < W; x++) F.img.d[y * W + x] = 0; F.finish(); return F; }

// ---------------------------------------------------------------- fire: hard clusters, hottest low in the middle; four pictures
// to a flame, the sway climbing it
function tongue(I, cx, by, w, h, k, o = {}) {
  const amp = o.amp ?? h * 0.1, lean = o.lean ?? 0, s = o.s ?? 0, top = o.top ?? 5;
  for (let y = 0; y <= h; y++) { const t = y / h, r = w * Math.min(1, 0.55 + t * 2.6) * Math.pow(1 - t, 0.72) * (1 + 0.14 * sin(t * 9 - (k / 4) * TAU + s)), x0 = cx + sin(t * 4.2 - (k / 4) * TAU + s) * amp * t + lean * t * t * h; if (r < 0.45) continue;
    for (let x = Math.ceil(x0 - r); x <= Math.floor(x0 + r); x++) { const d = abs(x - x0) / r, q = (1 - d) * 1.1 + (1 - t) * 0.62 - 0.4 - (t < 0.12 ? 0.25 : 0), i = q > 0.95 ? 5 : q > 0.7 ? 4 : q > 0.42 ? 3 : q > 0.16 ? 2 : 1; const c = FL[min(top, i)], X = round(x), Y = round(by - y), old = I.get ? I.get(X, Y) : 0; void old; I.px(X, Y, typeof c === 'number' ? c : C(c)); } }
}
const fire = (pk, name, W, H, parts, o = {}) => { for (let k = 0; k < 4; k++) { const I = new Img(W, H), cx = W >> 1; for (const [x, w, h, s, q = {}] of parts) tongue(I, cx + x, H - 3, w, h * (1 + 0.1 * sin((k / 4) * TAU + s * 2)), k, { s, ...o, ...q }); pk.put(name + k, I, cx, H - 3, name); } };
function fires(pk) {
  fire(pk, 'wick', 13, 17, [[0, 2.7, 12, 0.4]]);
  fire(pk, 'great', 21, 34, [[0, 4.6, 25, 1.1]]);
  fire(pk, 'blaze', 45, 66, [[-8, 5.5, 27, 2.2, { top: 3 }], [8, 5.5, 31, 4.1, { top: 3 }], [0, 9.5, 52, 0.6]]);
  fire(pk, 'crown', 53, 52, [[-14, 4.6, 19, 2.6, { top: 4 }], [15, 4.4, 17, 0.4, { top: 4 }], [-6, 6.4, 33, 4.4], [8, 6, 29, 1.6], [1, 6.6, 40, 3.2]]);
  fire(pk, 'roar', 73, 84, [[-22, 5.6, 26, 1.6, { top: 3 }], [22, 5.6, 24, 3.6, { top: 3 }], [-11, 8, 48, 4.4, { top: 4 }], [12, 8, 44, 1, { top: 4 }], [0, 11, 70, 2.8]]);
  fire(pk, 'run', 41, 38, [[7, 5, 17, 1.2, { lean: -0.2 }], [-8, 4, 12, 3.4, { lean: -0.3, top: 3 }], [0, 7, 30, 2.2, { lean: -0.24 }]]);
}

// ---------------------------------------------------------------- tallow alight: a gob in the air (eight ways it may be going),
// what it leaves on the floor, a coal off the rafters
function gobs(pk) {
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, u = [cos(a), sin(a)], n = [-u[1], u[0]], I = new Img(48, 48), at = (x, y) => [(x - 24) * u[0] + (y - 24) * u[1], (x - 24) * n[0] + (y - 24) * n[1]];
    for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const [f, r] = at(x, y); const t = clamp(-f / 21), w = f < 0 ? 7.6 * Math.pow(1 - t, 0.7) + sin(t * 9 + k) * 1.1 * t : Math.sqrt(max(0, 58 - f * f)), off = sin(t * 5 + k * 2) * 2.4 * t; if (f < -21 || f > 7.6 || abs(r - off) > w) continue; const d = abs(r - off) / max(1, w), q = 1 - d * 0.7 - t * 0.9; I.px(x, y, C2(FL[q > 0.62 ? 4 : q > 0.36 ? 3 : q > 0.1 ? 2 : 1])); }
    // the gob itself: pale, the fire coming off the back of it
    for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const f = x * u[0] + y * u[1], r = x * n[0] + y * n[1]; if (hypot(f * 0.86, r) > 5.4 + sin(k * 3 + x) * 0.3) continue; const l = (x * 0.5 - y * 0.8) / 6; I.px(24 + x, 24 + y, C2(WAX[l > 0.4 ? 4 : l > -0.2 ? 3 : l > -0.7 ? 2 : 1])); }
    I.outline(INK); pk.put('gob' + k, I, 24, 24, 'gob'); }
  for (let k = 0; k < 4; k++) { const I = new Img(66, 30), by = 26; for (const [x, w, h, s] of [[-19, 3.4, 9, 1], [-9, 4.6, 15, 3.3], [2, 5, 18, 0.2], [12, 4.4, 13, 4.6], [21, 3.2, 8, 2.4]]) tongue(I, 33 + x, by - 1, w, h * (1 + 0.16 * sin((k / 4) * TAU + s * 2)), k, { s, top: 4 });
    for (let x = -29; x <= 29; x++) { const e = Math.sqrt(1 - (x / 30) ** 2), up = e < 0.3 ? 0 : round(e * 3.4 + sin(x * 0.42) * 0.9 - 0.4); for (let y = -up; y <= 0; y++) I.px(33 + x, by + y, C2(y === -up && up > 1 ? WAX[4] : y < -1 || up < 2 ? WAX[3] : WAX[(x >> 3) & 1 ? 2 : 1])); } I.outline(INK); pk.put('pool' + k, I, 33, by + 1, 'pool'); }
  // (what the Spill leaves: a skin of it going out, a few low tongues, nothing to be afraid of)
  for (let k = 0; k < 4; k++) { const I = new Img(66, 14), by = 11; for (const [x, w, h, s] of [[-17, 2.2, 3.4, 1], [-4, 2.6, 4.6, 3.3], [11, 2.4, 4, 0.2]]) tongue(I, 33 + x, by - 1, w, h * (1 + 0.3 * sin((k / 4) * TAU + s * 2)), k, { s, top: 2 });
    for (let x = -26; x <= 26; x++) { const e = Math.sqrt(1 - (x / 27) ** 2), up = e < 0.4 ? 0 : 1; for (let y = -up; y <= 0; y++) I.px(33 + x, by + y, C2(y === -up && up ? WAX[2] : WAX[1])); } I.outline(INK); pk.put('low' + k, I, 33, by + 1, 'low'); }
  for (let k = 0; k < 3; k++) { const I = new Img(17, 34); tongue(I, 8, 26, 4.2, 23 + k, k + 1, { s: k * 1.7, amp: 2.4, top: 4 }); for (const [x, y, w, h, c] of [[-3, -3, 7, 6, CHAR[1]], [-2, -4, 5, 8, CHAR[1]], [-2, -2, 4, 3, FL[2]], [-1, -2, 2, 2, FL[3]]]) I.rect(8 + x, 27 + y, w, h, C2(c)); I.outline(INK); pk.put('coal' + k, I, 8, 28, 'coal'); }
}
const C2 = (c) => (typeof c === "number" ? c : C(c));

// ---------------------------------------------------------------- tallow, not alight: the crown of it that jumps out of the bowl,
// the shards of his shell, the pool he leaves
function lumps(pk) {
  // four pictures of one splash, as thick stuff splashes: a low crown of it thrown up in one webbed sheet, its rim drawn out
  // into tongues that lean outward and thin; the sheet sinks and the tongues part, and what was at their ends flies on as drops
  for (let k = 0; k < 4; k++) { const O = [], D = [], n = 7, up = [0.62, 1, 0.84, 0.3][k], out = [0.8, 1, 1.2, 1.36][k];
    for (let i = 0; i < n; i++) { const a = lerp(-1.36, 1.36, i / (n - 1)) + (hash(i, 31) - 0.5) * 0.24, H = (24 + hash(i, 3) * 26) * up * (0.55 + 0.6 * cos(a)), z = cos(a) * (i & 1 ? 11 : -9), X = sin(a), P = (t) => [X * (20 * out + t * t * (18 + H * 0.5) * out), -H * Math.pow(t, 0.8), z], r = (5.6 + hash(i, 4) * 2.2) * [1, 1, 0.8, 0.66][k];
      if (k < 3) { O.push(cone([X * 13 * out, 1, z * 0.7], P(0.4), r * 1.5, r * 0.95, 7)); O.push(cone(P(0.4), P(0.74), r * 0.95, r * 0.52, 3)); O.push(cone(P(0.74), P(1), r * 0.52, 0.7, 1)); }
      if (k && (i % 2 || k === 3)) { const t = [0, 1.16, 1.34, 1.5][k], q = [P(1)[0] + X * 26 * (t - 1) * out, -H * [0, 1.14, 1.2, 1.5][k] - (k === 3 ? 6 : 0), z], v = V.unit([X * 0.8, [0, -1, -0.2, 0.9][k], 0]); D.push(cone(V.sub(q, V.mul(v, 4.4)), q, 0.5, 2.3 + hash(i, 6), 0)); } }
    O.push(ell([0, 1, 0], [[24, 30, 36, 40][k], [6, 5, 4.4, 3.6][k], 15], F3, 6));
    const F = cast(150, 80, 75, 74, [{ name: 'splash', solids: O, mat: wax(0.06), eps: 0.5, selfSeam: 3 }, ...(D.length ? [{ name: 'drops', solids: D, mat: wax(0.12), eps: 0.4 }] : [])], { floor: 1 }); pk.put('splash' + k, F.img, F.ox, F.oy, 'splash'); }
  // plates off the shell, a runnel down each, tumbling: eight, each at an angle of its own
  for (let k = 0; k < 8; k++) { const s = 9 + (k % 3) * 3.4, fr = frameOf([0, 0, 0], [70, 40, 128, 62, 108, 142, 50, 84][k], [10, -24, 18, 40, -34, 8, -12, 26][k], [0, 0, 0], k * 58), at = (f, u, r) => fr.at(f, u, r), side = (q) => fr.inv(q)[2];
    const F = cast(60, 60, 30, 30, [{ name: 'plate', solids: [box(at(0, 0, 0), [s, s * 1.2, 3.6], fr, 1.6, 0), cone(at(-s * 0.35, s * 0.9, 4), at(-s * 0.2, -s * 1.05, 4), 2.4, 3.2, 1.4), cone(at(s * 0.42, s * 0.8, 4), at(s * 0.35, -s * 0.4, 4), 2, 2.8, 1.4)], mat: (q, n, v) => { const r = side(q); return r > 2.2 ? { R: WAX, v: v + 0.1, cuts: CUT_W } : r > -2.6 ? { R: WAX, v: v * 0.6 - 0.06, cuts: CUT_W } : { R: WAX, v: v * 0.42 + 0.06, cuts: CUT_W }; }, eps: 0.5, keep: (x, y, z) => { const [f, u] = fr.inv([x, y, z]); return u < s * 0.86 - abs(((f + 40) % 9) - 4.5) * 1.1 && f > -s * 0.8 + abs(((u + 40) % 11) - 5.5) * 0.8 && f + u * 0.4 < s * (0.9 + (k % 2) * 0.4); } }]); pk.put('shard' + k, F.img, 30, 30, 'shard'); }
  // what of it lies a while where he stood
  { const O = [], T = []; for (let i = 0; i < 9; i++) { const x = lerp(-58, 58, i / 8) + (hash(i, 1) - 0.5) * 10, fr = frameOf([x, -3, (hash(i, 2) - 0.5) * 22], (hash(i, 4) - 0.5) * 50, (hash(i, 5) - 0.5) * 34, [0, 0, 0], 62 + hash(i, 9) * 56), s = 10 + hash(i, 3) * 9; T.push({ name: 'p' + i, solids: [ell(fr.at(0, 0, 0), [s, s * 1.1, 3.4], fr, 0), cone(fr.at(0, s * 0.8, 2.6), fr.at(0, -s * 0.8, 2.6), 2.2, 2.8, 1.4)], mat: wax(0), keep: (X, Y) => Y < 0.4 }); } void O; const F = cast(160, 40, 80, 34, T, { floor: 1 }); pk.put('shards', F.img, F.ox, F.oy, 'shard'); }
  // the pool that slid off him: folds of it, stubs lying in them, and his face, looking up out of it
  { const O = []; for (let i = 0; i < 15; i++) { const t = i / 14, x = lerp(-88, 88, t) + (hash(i, 6) - 0.5) * 8, e = Math.sqrt(1 - (x / 104) ** 2); O.push(ell([x, 0, (i % 3 - 1) * 14], [22 + hash(i, 7) * 11, 2.6 + e * (3 + hash(i, 8) * 4), 15], F3, 9)); } const G = [{ name: 'pool', solids: O, mat: wax(-0.2), keep: (x, y) => y < 0.4 }];
    [[-46, -8, 14, 0.2, 17], [-22, -13, 6, -0.5, 13], [62, -6, 13, 2.9, 19]].forEach(([x, y, z, a, L], i) => { const u = [cos(a), -abs(sin(a)) * 0.6, 0.1], b = V.add([x, y, z], u, L); G.push({ name: 'stub' + i, solids: [cone([x, y, z], b, 5.4, 5, 2)], mat: wax(0.05) }, { name: 'sw' + i, solids: [cone(b, V.add(b, u, 9), 1, 0.8, 0)], mat: plain(CHAR, CUT_CHAR, 0.1), eps: 0.4 }); });
    const hf = frameOf([16, -10, 15], 58, -26, [0, 0, 0], 16), k = 1.36; const hd = { ...hf, at: (f, u, r = 0) => hf.at(f * k, u * k, r * k), inv: (q) => V.mul(hf.inv(q), 1 / k) }; face({ hd, p: { melt: 0, jaw: 6, sag: 0, dark: 1 } }, (name, solids, mat, x = {}) => { if (name === 'face') G.push({ name, solids, mat, ...x, keep: (X, Y) => Y < -2 }); }, {});
    const F = cast(230, 60, 115, 52, G, { floor: 1 }); pk.put('waxpool', F.img, F.ox, F.oy, 'waxpool'); }
}

// ---------------------------------------------------------------- smoke: off a wick that has just gone out, and squeezed out all
// round under the bowl
function smokes(pk) {
  const S = [PAL.PHOBOS.ash[2], PAL.PHOBOS.ash[3], PAL.PHOBOS.ash[4]].map(C2);
  for (let k = 0; k < 4; k++) { const I = new Img(26, 46); for (let y = 0; y < 38; y++) { const t = y / 38, x = 13 + sin(t * 6 - k * 1.5) * (1 + t * 6), r = 0.8 + t * 2.4, gone = t < k * 0.24; if (gone) continue; for (let i = -Math.ceil(r); i <= r; i++) if (abs(i) <= r && (t < 0.75 || (y >> 1) % 3)) I.px(round(x + i), 43 - y, S[t > 0.66 ? 0 : abs(i) < r * 0.5 ? 2 : 1]); } pk.put('smoke' + k, I, 13, 44, 'smoke'); }
  for (let k = 0; k < 4; k++) { const I = new Img(120, 40), P = [-1, 1].flatMap((s) => [[s * 24, 6, 8], [s * 34, 5, 7], [s * 17, 9, 6]]); for (const [x0, h, r0] of P) { const x = 60 + x0 * (0.9 + k * 0.28), y = 37 - h - k * 2, r = r0 * [0.8, 1.05, 0.95, 0.62][k], q = k > 1 ? (k - 1) * 0.36 : 0; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = hypot(i, j); if (d > r || hypot(i + 1, j - r * 0.7) < r * q * 1.6) continue; const l = (i * 0.4 - j * 0.9) / r; I.px(round(x + i), round(y + j), S[l > 0.45 ? 2 : l > -0.2 ? 1 : 0]); } } for (let y = 38; y < 40; y++) for (let x = 0; x < 120; x++) I.d[y * 120 + x] = 0; pk.put('puff' + k, I, 60, 38, 'puff'); }
}
export function kit(pk) { fires(pk); gobs(pk); lumps(pk); smokes(pk); }
void ceil; void max;
