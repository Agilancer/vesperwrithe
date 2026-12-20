// The Observatory's cold stars, the fifth pass (set 5): the Star Wisp and the Comet Head (frost.mjs), drawn with the
// craft (_craft.mjs) on the family's pen and shaded from the one light (upper front), every tone from the master ramps.
//   Star Wisp   a plump five-pointed star of light, modelled, with a small face (two dark eyes with a glint, a mouth),
//               four glint spikes and a broken halo that swell and shrink with its pulse. It draws itself small and
//               bright with its eyes screwed shut (the tell), flashes in a ring of light, and darts with a tail of light and a spark behind it; it
//               dies breaking into its five points, which fall and go out.
//   Comet Head  a skull of blue ice in profile (cranium, brow, a socket with a cold lamp of an eye, the nose, the
//               cheekbone, teeth in both jaws, the jaw chattering open), three icicles swept back off the crown and a
//               mane of cold fire streaming behind in six tongues, lit along their tops; dying, it cracks into four
//               pieces that fall away while the mane goes out.
import { INK, FOES_ELEMENTS as E } from '../palette.mjs';
import { clamp, hash } from '../px.mjs';
import { model, shape, stamp, trace, turn } from './_craft.mjs';
import { rod } from './_gallery.mjs';

const SR = E.star, SN = E.snow, CR = E.crys;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
const rad = (d) => (d * Math.PI) / 180, ray = (d) => [Math.cos(rad(d)), Math.sin(rad(d))];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const MOTE = ['.a.', 'aba', '.a.'];

// ================================================================================================ the Star Wisp
// Pose: r (deg: the star turned), s (its size: the pulse, drawn in small, the flash), st (the dart's streak), burst
// (dying, 0..1)
export function wispDraw(k, p) {
  const c = [0, -10], r = p.r || 0, s = p.s ?? 1, st = p.st || 0, T = (q) => k.P(q);
  if (p.burst !== undefined) {   // it breaks into its five points; they fly, fall and go out
    const b = p.burst;
    k.part(() => {
      const L = k.L;
      if (b === 0) { body(L, T, c, r, 1.05, { bright: 1, shut: 1 }); spikes(L, T, c, 1.4, true); return; }
      for (let j = 0; j < 5; j++) {
        const a = r - 90 + j * 72, u = ray(a), q = add(add(c, u, 4 + b * 14), [0, b * b * 7]), l = 4.4 * (1 - b * 0.55);
        if (b >= 1) { stamp(L, MOTE, { a: SR[1], b: SR[2] }, R0(T(q)), [1, 1]); continue; }
        const P = [T(add(q, u, l)), T(add(q, [-u[1], u[0]], 1.4)), T(add(q, [u[1], -u[0]], 1.4))], m = shape(L, P, false);
        for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, b > 0.6 ? SR[2] : SR[3]);
        trace(L, [P[0], P[1]], b > 0.6 ? SR[3] : SR[4]);
      }
      if (b < 0.5) stamp(L, ['.a.', 'aba', '.a.'], { a: SR[3], b: SR[4] }, R0(T(c)), [1, 1]);
    });
    return;
  }
  if (st) k.part(() => {   // the tail of light behind the dart, and two motes shed off it
    const L = k.L, end = [-12 - st * 12, Math.sin(rad(r * 5)) * 1.5];
    rod(L, [[...T(add(c, [-2, 0])), 3.2], [...T(add(c, [end[0] * 0.45, end[1] * 0.5])), 2.2], [...T(add(c, end)), 0.6]], SR, { lo: 1, hi: 4, fn: (x, y, i, t) => clamp(i - Math.floor(t * 2.6), 1, 4) });
    stamp(L, ['ab', 'bb'], { a: SR[3], b: SR[2] }, R0(T(add(c, [-29 - st * 6, -1]))), [0, 0]);
  });
  k.part(() => { const L = k.L; if (s > 1.1) halo(L, T, c, s); spikes(L, T, c, s, s > 1.1); });
  k.part(() => body(k.L, T, c, r, s, { bright: s < 0.85 || s > 1.1, shut: s < 0.85 }));
}
function halo(L, T, c, s) {   // the flash: a broken ring of light, its four arcs between the spikes
  const o = T(c), rh = 9.6 * s;
  for (let y = Math.floor(o[1] - rh - 2); y <= o[1] + rh + 2; y++) for (let x = Math.floor(o[0] - rh - 2); x <= o[0] + rh + 2; x++) {
    const dx = x + 0.5 - o[0], dy = y + 0.5 - o[1], d = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
    if (Math.abs(d - rh) < 0.6 && Math.abs(Math.sin(th * 2)) > 0.55) L.px(x, y, SR[1]);
  }
}
function spikes(L, T, c, s, long) {   // four glints, and four more on the flash
  for (const a of long ? [0, 45, 90, 135, 180, 225, 270, 315] : [0, 90, 180, 270]) {
    const u = ray(a), l = (a % 90 ? 3 : 5) * s + (long ? 3 : 0);
    trace(L, [T(add(c, u, 5.6 * s)), T(add(c, u, 5.6 * s + l * 0.5))], SR[3]);
    trace(L, [T(add(c, u, 5.6 * s + l * 0.5)), T(add(c, u, 5.6 * s + l))], SR[2]);
  }
}
function body(L, T, c, r, s, o = {}) {
  const pts = []; for (let j = 0; j < 10; j++) pts.push(T(add(c, ray(r - 90 + j * 36), (j % 2 ? 3.6 : 7.6) * s)));
  const m = shape(L, pts, true);
  model(L, m, SR, { lo: o.bright ? 2 : 1, hi: o.bright ? 4 : 3, depth: 1, rim: 1, blur: 1 });
  // a face: two dark eyes each with a glint (screwed shut when it draws in), a little mouth
  for (const ex of [-1.6, 2.2]) stamp(L, o.shut ? ['kk'] : ['kg', 'kk'], { k: INK, g: SR[4] }, R0(T(add(c, [ex, -1]))), [0, 0]);
  if (!o.shut) stamp(L, ['mm'], { m: SR[1] }, R0(T(add(c, [0.2, 2.2]))), [0, 0]);
}

// ================================================================================================ the Comet Head
// Pose: ph (the mane's wave and the jaw's chatter), crack (dying: the skull breaks and its pieces fall)
const CRAN = [[-5.8, -0.6], [-6.6, -3.6], [-5.4, -6.8], [-2.6, -8.6], [0.8, -9.0], [4.0, -7.8], [6.2, -5.2], [7.0, -2.6], [7.8, -1.2], [8.4, 1.0], [8.0, 2.8], [6.4, 3.4], [3.4, 3.4], [1.0, 2.6], [-1.4, 2.8], [-3.8, 1.8]];
const JAW = [[1.4, 3.0], [7.4, 3.6], [7.6, 5.2], [6.6, 6.4], [3.4, 6.2], [1.2, 5.2], [0.4, 3.6]];
const SOCK = ['.rrr.', 'rkiir', 'rkipr', '.rrr.'];
export function cometDraw(k, p) {
  const c = [0, -9], ph = p.ph || 0, crk = p.crack || 0, T = (q) => k.P(q), fade = 1 - Math.min(1, crk) * 0.7;
  // the mane: six tongues of cold fire from the back of the skull, the far ones a step darker, lit along their tops
  k.part(() => {
    const L = k.L, root = add(c, [-4, -3.4]);
    rod(L, [[...T(root), 5.6], [...T(add(root, [-7, 0.6 + Math.sin(ph * Math.PI * 2) * 0.8])), 4.2], [...T(add(root, [-15 * fade, 1.4 + Math.sin((ph + 0.2) * Math.PI * 2) * 1.4])), 1.2]], SR, { lo: 1, hi: 4, fn: (x, y, i, t) => clamp(i - Math.floor(t * 2), 1, 4) });
    for (const j of [1, 3, 5, 0, 2, 4]) {
      const th = -100 - j * 14, base = add(add(c, [0, -2.5]), ray(th), 5.5), len = (26 + ((j * 7) % 5) * 3.5) * fade, far = j % 2, spine = [];
      for (let i = 0; i <= 6; i++) { const t = i / 6; spine.push([...T([base[0] - t * len, base[1] + (j - 2.5) * t * 3 - t * 2 + Math.sin((ph + t * 0.9 + j * 0.21) * Math.PI * 2) * (0.6 + 2.6 * t)]), [3.8, 3.2, 2.5, 1.9, 1.4, 0.9, 0.5][i]]); }
      rod(L, spine, SR, { lo: far ? 1 : 2, hi: far ? 3 : 4, fn: (x, y, i, t) => clamp(i - Math.floor(t * 2.4), far ? 1 : 2, 4) });
      const tip = [base[0] - len - 3, base[1] + (j - 2.5) * 3 - 2 + Math.sin((ph + 0.9 + j * 0.21 + 0.15) * Math.PI * 2) * 3.2];
      if (!far && fade > 0.5) stamp(L, ['.aa', 'aa.'], { a: SR[2] }, R0(T(tip)), [1, 0]);
    }
  });
  // the skull
  k.part(() => {
    const L = k.L, jaw = [2, 8, 4, 10][Math.round(ph * 4) & 3], J = (q) => turn(q, [1.0, 3.2], jaw), C = (q) => T(add(c, q));
    for (const [x, y, a, l] of [[-3.6, -7.8, -150, 5], [-0.6, -8.8, -128, 6], [2.4, -8.4, -110, 4.5]]) { const b = add(c, [x, y]), e = add(b, ray(a), l); rod(L, [[...T(b), 1.5], [...T(add(b, ray(a), l * 0.5)), 0.9], [...T(e), 0.35]], CR, { lo: 2, hi: 5 }); }
    const mj = shape(L, JAW.map((q) => C(J(q))), true); model(L, mj, SN, { lo: 1, hi: 3, depth: 0.8, blur: 1 });
    stamp(L, ['aabaab'], { a: SN[4], b: SN[1] }, R0(C(J([2.8, 3.4]))), [0, 0]);
    for (const [x, y, a, l] of [[2.0, -7.4, -78, 3.4], [4.2, -6.6, -56, 4], [6.0, -5.2, -34, 3.2]]) { const b = add(c, [x, y]); rod(L, [[...T(b), 1.2], [...T(add(b, ray(a), l)), 0.35]], CR, { lo: 2, hi: 5 }); }   // a brow of ice spurs over the eye
    const mc = shape(L, CRAN.map(C), true); model(L, mc, SN, { lo: 1, hi: 4, depth: 0.9, rim: 1, blur: 1 });
    trace(L, [C([1.4, -5.8]), C([4.2, -5.6]), C([6.2, -4.4])], SN[5]);
    trace(L, [C([1.8, 0.4]), C([3.8, 1.0]), C([5.6, 0.6])], SN[2]);
    stamp(L, SOCK, { r: SN[1], k: INK, i: crk ? SN[1] : SR[4], p: INK }, R0(C([3.4, -3.0])), [2, 1]);
    stamp(L, ['k.', 'kk'], { k: INK }, R0(C([7.0, 0])), [0, 0]);
    stamp(L, ['aabaabaa', 'aabaabaa'], { a: SN[4], b: SN[1] }, R0(C([2.6, 2.2])), [0, 0]);
    trace(L, [C([-1.2, -8.6]), C([0.2, -6.6]), C([-0.8, -5]), C([0.4, -3.4])], SN[1], { only: (x, y) => mc.a(x, y) });
    trace(L, [C([-0.2, -8.6]), C([1.2, -6.6]), C([0.2, -5]), C([1.4, -3.4])], SN[4], { only: (x, y) => mc.a(x, y) && L.get(x, y) !== SN[1] });
    if (crk) {   // it breaks: four pieces round the eye, parting along jagged seams and falling
      const o = T(add(c, [1, -2])), W = L.w, H = L.h, P = new Uint32Array(L.d), out = new Uint32Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const v = P[y * W + x]; if (!(v >>> 24)) continue;
        const a = (Math.atan2(y + 0.5 - o[1], x + 0.5 - o[0]) * 180) / Math.PI + (hash(x >> 1, y >> 1, 5) - 0.5) * 24, q = (Math.floor((a + 180) / 90) % 4 + 4) % 4, mid = q * 90 - 135;
        const d = add([0, crk * crk * 10], ray(mid), crk * 5), X = Math.round(x + d[0]), Y = Math.round(y + d[1]);
        if (X >= 0 && Y >= 0 && X < W && Y < H) out[Y * W + X] = v;
      }
      L.d.set(out);
    }
  }, { sep: INK, sepAll: true });
}
