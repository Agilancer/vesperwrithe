// The Gel Cube, remade: a block of green jelly as high as his belt, sagging under its own weight, clear as a bottle; and in it the last man who walked into it, whole, his
// bones hung where they came to rest, his sword beside him, his money round his feet. When it leans, he swings; when it wants him to, he still knows how to use the sword.
import { INK, stage, clay, egg, ball, bar, box, rope, join, cut, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_small.mjs';
import { streaks } from '../small/_dead.mjs';
const { FOES_BEASTS: F, FOES_DEAD: FD, HERO, ENV } = PAL, G = F.cube, BO = FD.boneOld, ST = HERO.steel, AU = ENV.gold, SM = [HERO.smear[3], HERO.smear[2], HERO.smear[1]], RM = [G, BO, ST, AU];
export const K = { w: 18, h: 36, back: -90, canvas: { w: 230, h: 150, ox: 100 } };
// what lies in the jelly is seen through it: each colour of its own turned to one of the jelly's
const SEEN = new Map([[INK, G[0]]]); BO.forEach((c, i) => SEEN.set(c, G[[0, 1, 4, 5, 6, 7][i]])); ST.forEach((c, i) => SEEN.set(c, G[[1, 3, 5, 6, 7][i]])); AU.forEach((c, i) => SEEN.set(c, AU[[1, 1, 2, 3, 4, 4][i]]));
const skull = (c, H, jaw, id, eye) => {
  const J = mul(H.M, turn3([0, 5 + jaw * 28])); c.body({ f: join(0.5, bar([1.2, 3, 0], [4.2, 3.6, 0], 1.4, 1.1), bar([0, 0.8, 1.6], [1.2, 3, 1.4], 0.75)), at: H.at, M: J, mid: [2, 2.6, 0], r: 5, R: BO, d: 0, lo: 1, th: STUFF.bone, id: id + 1, ramps: RM });
  c.body({ f: cut(0.2, join(1, egg([-0.5, -1.3, 0], [4.6, 4, 3.8]), egg([2.9, 1, 0], [2.2, 1.9, 2.4])), ...[-1, 1].map((s) => ball([3.7, -0.5, s * 1.9], 1.35))), at: H.at, M: H.M, mid: [0.8, -0.5, 0], r: 6.4, R: BO, d: 1, lo: 2, th: STUFF.bone, id, ramps: RM, tone: ({ x, y, z }) => (Math.hypot(x - 3.7, y + 0.5, Math.abs(z) - 1.9) < 1.6 || Math.hypot(x - 5, y - 1.1, z) < 0.9 ? { c: INK } : undefined) }); void eye; };
const sword = (c, H, id, from = -7, out = 0) => { // hilt at 0, the blade along +x
  c.body({ f: join(0, bar([-6, 0, 0], [-1, 0, 0], 0.8), ball([-6.6, 0, 0], 1.3), bar([0, -3.4, 0], [0, 3.4, 0], 0.85)), at: H.at, M: H.M, mid: [-3, 0, 0], r: 7, R: AU, th: STUFF.metal, id: id + 1, ramps: RM });
  c.body({ f: (x, y, z) => Math.max(Math.abs(y) * 0.8 + Math.abs(z) * 1.2 - (x > 24 ? Math.max(0.1, (31 - x) * 0.24) : 1.7), -x, x - 31), at: H.at, M: H.M, mid: [15, 0, 0], r: 17, R: ST, d: out, th: STUFF.metal, id, ramps: RM, tone: ({ y }) => (y < 0.4 ? 1 : -1) }); void from; };
// p: x; h, w, d how high, broad, deep; ln how far its top leans ahead; sag its foot spreads; yaw; wb the wobble's phase, wa how much; mw a hollow opened in the face it goes with; sk [x, up, turn, nod, jaw] his skull; bd [x, up, lean] his breast; hn [x, up] his hand;
//    sw [x, up, angle] the sword's hilt; so [x, up, angle] the sword where it stands out of the jelly; dull: it has set hard; dr [[x, up, r] ...]; flat: burst; wind
export const paint = (st, f, p) => {
  const X = p.x || 0, h = p.h ?? 40, w = p.w ?? 18, d = p.d ?? 13, ln = p.ln || 0, sag = p.sag ?? 0.1, yaw = p.yaw ?? 26, wb = p.wb || 0, wa = p.wa ?? 0.8, cy = Math.cos(yaw * Math.PI / 180), sy = Math.sin(yaw * Math.PI / 180);
  const bend = (u) => ln * u * u * (p.ln2 ?? 1) + wa * S(u * 3.4 + wb), c = clay(st);
  // the block
  const hollow = p.mw ? egg([w + 3, -h * 0.5, 0], [5 + 9 * p.mw, h * 0.34 * p.mw + 2, d * 0.62 * p.mw + 1.5]) : null, bx = box([0, -h / 2, 0], [w, h / 2, d], 5);
  const bub = [[-9, 0.1, 1.7], [7, 0.42, 2.1], [-2, 0.7, 1.5], [11, 0.86, 1.5], [-12, 0.55, 1.9]].map(([x, t, r]) => { const u = (t + wb / TAU) % 1; return [x * w / 18, -u * h * 0.86 - 2, r * (0.7 + u * 0.4)]; });
  const blk = c.body({ f: (x, y, z) => { const u = clamp(-y / h), k = 1 + sag * (1 - u) * (1 - u) + (u > 0.9 ? 0 : 0) - 0.05 * S(u * 3.1), g = bx((x - bend(u)) / k, y, z / k); return Math.max(hollow ? Math.max(g, -hollow(x - bend(u), y, z)) : g, y - 0.3) * 0.72; }, at: [X, 0, 0], turn: [yaw, 0, 0], mid: [ln * 0.3, -h / 2, 0], r: Math.hypot(w + Math.abs(ln) + 4, h / 2 + 2, d) + 2, R: G, id: 10, ramps: RM,
    tone: ({ x, y, z, nx, ny, nz }) => { const u = clamp(-y / h), k = 1 + sag * (1 - u) * (1 - u) - 0.05 * S(u * 3.1), X0 = (x - bend(u)) / k, Z0 = z / k, lx = cy * nx + sy * nz, lz = -sy * nx + cy * nz;
      if (p.dull) { const ck = Math.min(...CRACK.map(([ax, ay, bx2, by]) => { const X1 = ax * w, Y1 = -ay * h, dx = bx2 * w - X1, dy = -by * h - Y1, k2 = clamp(((X0 - X1) * dx + (y - Y1) * dy) / (dx * dx + dy * dy)); return Math.hypot(X0 - X1 - dx * k2, y - Y1 - dy * k2); }));
        if (ny < -0.6) return { c: G[7] }; if (lx > 0.62) return { c: G[u < 0.1 ? 4 : Math.abs(Z0 + (u - 0.5) * 16) < 1.1 || Math.abs(Z0 - 7 + (u - 0.7) * 20) < 0.8 ? 5 : u > 0.5 - Z0 * 0.03 ? 7 : 6] };
        if (h + y < 2.6 || X0 > w - 2.4) return { c: G[7] }; if (ck < 0.62) return { c: G[7] }; if (ck < 1.7) return { c: G[3] };
        const fx = X0 / w, gd = Math.hypot(X0 - 2, (y + h * 0.5) * 0.62); return { c: G[u < 0.12 ? 3 : gd < 7 ? 3 : (fx * 1.4 + u > 0.9) !== (fx * 0.8 - u > -0.5) ? 5 : 4] }; }
      if (hollow && hollow(x - bend(u), y, z) < 0.9) return { c: G[nx > 0.2 ? 0 : 1] };
      if (ny < -0.6) return { c: G[Z0 < -d + 6 ? 6 : X0 > w - 7 || Z0 > d - 4 ? 7 : 6] };                               // its top, where the light lies
      if (lx > 0.62) return { c: G[u > 0.84 ? 7 : Z0 > d - 3.4 ? 6 : u < 0.12 ? 3 : Math.abs(S(u * 5 + Z0 * 0.24 + wb * 0.3)) < 0.2 ? 6 : 5] };       // the face it goes with
      if (lz > 0.55) { const e = Math.min(w - Math.abs(X0), h + y); if (X0 > w - 3.4) return { c: G[6] }; if (h + y < 3.6) return { c: G[6] }; if (-y < 2.4) return { c: G[4] }; if (X0 < -w + 2.6) return { c: G[4] };
        for (const [a, b, r] of bub) { const D = Math.hypot(X0 - a, y - b); if (D < r) return { c: G[D < r - 0.9 ? 2 : X0 - a > 0 && y < b ? 7 : 5] }; }
        if (Math.abs(X0 + w - 8.4 - u * 5) < 0.8 && u > 0.5 && u < 0.86) return { c: G[5] }; void e;
        return { c: G[u > 0.62 + 0.06 * S(X0 * 0.3 + wb) ? 3 : u < 0.2 + 0.05 * S(X0 * 0.4) ? 1 : 2] }; }
      return { c: G[ny < -0.2 ? 7 : lx > 0.1 && lz > 0.1 ? 6 : ny > 0.2 ? 2 : 5] }; } }); void blk;
  for (const [i, [x, y, r, l = 0]] of (p.dr || []).entries()) c.body({ f: l ? join(0.6, ball([0, 0, 0], r), bar([0, 0, 0], [0, -l, 0], r * 0.7, 0.4)) : ball([0, 0, 0], r), at: [X + x, -y, 12], mid: [0, -l / 2, 0], r: r + l / 2 + 1, R: G, id: 40 + i, ramps: RM, tone: ({ nx, ny }) => ({ c: G[ny < -0.2 && nx > -0.2 ? 7 : ny > 0.4 ? 3 : 5] }) });
  if (p.so) sword(c, frame3([X + p.so[0], -p.so[1], 4], [0, p.so[2] || 0, 0]), 30, 0, 2);
  const { box: q } = c.bake({ gap: 9 });
  // he who is in it
  let seen = null; if (!p.dull && p.sk) { const c2 = clay({ frame: st.frame, part() {} }), lean = (u) => X + bend(clamp(u / h)) * cy, B = p.bd || [-2, 20, -8], [sx, su, tn = 0, nd = 0, jw = 0.3] = p.sk;
    skull(c2, frame3([lean(su) + sx, -su, 6], [20 + tn, nd, 0]), jw, 20);
    const T = frame3([lean(B[1]) + B[0], -B[1], 2], [24, B[2], 0]); c2.body({ f: join(0.3, rope([[-1.4, -6, 0], [-2, 0, 0], [-1, 7, 0]], [1, 0.9, 1]), ...[0, 1, 2, 3].flatMap((i) => [-1, 1].map((s) => rope([[-1.8, -4.6 + i * 2.7, s * 0.8], [0.6, -4.2 + i * 2.7, s * [3.4, 4, 3.8, 3][i]], [3.8, -3 + i * 2.6, s * 1.4]], [0.72, 0.72, 0.6])))), at: T.at, M: T.M, mid: [0, 0, 0], r: 10, R: BO, d: 0, lo: 1, th: STUFF.bone, id: 22, ramps: RM });
    const hip = T.p([-1, 8, 0]); c2.body({ f: join(0.6, egg([0, 0, 0], [2.6, 1.8, 3.4]), rope([[0, 0.6, 2], [4.4, 4, 3], [2.4, 9.6, 2]], [1.1, 0.9, 0.9]), rope([[0, 0.6, -2], [1, 5, -3], [-4, 9, -2]], [1.1, 0.9, 0.9])), at: hip, mid: [1, 4, 0], r: 11, R: BO, d: -1, lo: 1, th: STUFF.bone, id: 23, ramps: RM });
    if (p.hn) { const A = T.p([0, -5, 3.4]), H = [lean(p.hn[1]) + p.hn[0], -p.hn[1], 7], m = [lerp(A[0], H[0], 0.5) - 1, lerp(A[1], H[1], 0.5) + 3, 7]; c2.body({ f: join(0, rope([A, m, H], [0.95, 0.8, 0.8]), ...[-1.5, 0, 1.5].map((k) => bar(H, [H[0] + 3.4, H[1] + k, 7], 0.6, 0.45))), at: [0, 0, 0], mid: m, r: Math.hypot(H[0] - A[0], H[1] - A[1]) / 2 + 6, R: BO, d: 1, lo: 2, th: STUFF.bone, id: 24, ramps: RM }); }
    if (p.sw) sword(c2, frame3([lean(p.sw[1]) + p.sw[0], -p.sw[1], 9], [0, p.sw[2], 0]), 26, 0, p.lit ? 3 : 0);
    for (const [i, [x, u]] of [[-10, 3], [-5, 5], [1, 2.6], [6, 4.6], [10, 3]].entries()) c2.body({ f: egg([0, 0, 0], [1.7, 1, 1.4]), at: [X + x + S(wb + i) * 0.5, -u - 1, 9], mid: [0, 0, 0], r: 2.4, R: AU, d: 1, th: STUFF.metal, id: 32 + i, ramps: RM });
    seen = c2.bake(); }
  const IN = new Set([G[1], G[2], G[3]]), after = (L) => {
    if (seen) { const { img, x0, y0 } = seen, w0 = X + ln * 0.2; for (let j = 0; j < img.h; j++) for (let i = 0; i < img.w; i++) { const v = img.d[j * img.w + i]; if (!v) continue; const k = (y0 + j) * L.w + x0 + i, o = L.d[k]; if (IN.has(o)) L.px(x0 + i, y0 + j, SEEN.get(v) ?? G[5]); void w0; } }
    if (p.wind) streaks(st, p.wind, SM)(L); };
  return { after, lies: p.lies, body: p.body || [Math.max(q[0], X - 26), Math.max(q[1], -56), Math.min(q[2], 54), Math.min(56, q[3])], keep: (v) => v === G[7] || v === AU[4] };
};
// where it cracks when it sets: [x, up, x, up], in half-breadths and heights
const CRACK = [[-1, 0.86, -0.42, 0.62], [-0.42, 0.62, -0.62, 0.3], [-0.62, 0.3, -1, 0.16], [-0.42, 0.62, 0.3, 0.72], [0.3, 0.72, 0.5, 1], [0.3, 0.72, 0.62, 0.36], [0.62, 0.36, 0.34, 0], [0.62, 0.36, 1, 0.3]];
const sw = (i, n = 4) => S((i / n) * TAU);
const HIM = { sk: [1, 28, 0, 4, 0.3], bd: [-3, 18, -6], hn: [10, 22], sw: [-7, 32, 62] };
const rest = (i, n = 4) => ({ ...HIM, wb: (i / n) * TAU, h: 40 - sw(i, n) * 0.8, w: 18 + sw(i, n) * 0.4, sk: [1, 28 + sw(i, n) * 0.6, 0, 4 + sw(i, n) * 3, 0.3 + (i === 2 ? 0.2 : 0)], hn: [10, 22 + sw(i, n)] });
const drag = (t) => { const k = S(t * TAU), g = S(t * TAU + 1.4); return { ...HIM, wb: t * TAU, h: 39.4 + k * 1.4, w: 18.6 - k * 0.9, ln: 2 + g * 3.4, sag: 0.16 + g * 0.06, wa: 1.3, sk: [-0.6 + g, 27.6 + k, 0, 8 + g * 6, 0.3], bd: [-4, 17.6 + k * 0.6, -10 - g * 4], hn: [9 + g, 21 + k] }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [12, rest(i)]) },
  walk: { loop: true, speed: 0.6, sfx: { 0: 'squelch' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [7, drag(i / 6)]) },
  jump: { keys: [[6, { ...HIM, h: 30, w: 21, sk: [1, 20, 0, 8, 0.3], bd: [-3, 12, -6], hn: [10, 15], sw: [-9, 22, 50] }], [6, { ...HIM, h: 46, w: 15.4, ln: 3, wb: 1 }], [6, { ...HIM, h: 41, w: 17, ln: -2, wb: 3 }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { ...HIM, h: 29, w: 22, wb: 2, wa: 2, sk: [1, 19, 0, 14, 0.5], bd: [-3, 11, -6], hn: [11, 14], sw: [-9, 21, 50] }], [6, { ...HIM, h: 43, w: 16.8, wb: 4 }]] },
  // it draws back from him with a hollow in its face, and he who is in it reaches; and it comes over on him
  attack: { tell: [1, 'heavy', 0, [14, -34, 12, 12]], sfx: { 0: 'squelch', 1: 'groan', 3: 'swingHeavy' }, hit: { 3: [0, -36, 42, 36], 4: [0, -34, 42, 34] }, keys: [[7, { ...HIM, yaw: 34, ln: -5, h: 41, mw: 0.4, wb: 1, hn: [12, 24] }], ...[0, 1, 2].map((i) => [7, { ...HIM, yaw: 44, ln: -12 - i, h: 44 + i * 0.6, w: 17, mw: 0.9 + i * 0.05, wb: 2 + i, wa: 1.2, sk: [3, 30, 8, -12, 0.8 + (i & 1) * 0.2], bd: [0, 19, -4], hn: [15, 30 + (i & 1)] }]).slice(0, 2), [5, { ...HIM, x: 4, yaw: 34, ln: 24, ln2: 1, h: 36, w: 19, sag: 0.2, mw: 0.5, wb: 5, sk: [2, 24, 8, 18, 1], bd: [-4, 15, 14], hn: [14, 20], wind: [[-26, 34, 12], [-30, 22, 16], [-26, 10, 11]] }], [7, { ...HIM, x: 8, yaw: 28, ln: 20, h: 31, w: 21, sag: 0.3, wb: 0, wa: 1.6, sk: [2, 19, 0, 24, 0.7], bd: [-4, 12, 16], hn: [13, 13], sw: [-9, 22, 50], dr: [[36, 12, 1.6], [41, 20, 1.2]] }], [9, { ...HIM, x: 4, ln: 6, h: 36, w: 19.6, sag: 0.2, wb: 2, wa: 1.4 }], [8, { ...HIM, h: 41, wb: 4 }]] },
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [10, { ...HIM, wb: i * 1.6, h: 32 - sw(i) * 0.8, w: 21 + sw(i) * 0.6, sag: 0.26, wa: 1.2, sk: [2, 20 + sw(i) * 0.4, 0, 20, 0.6], bd: [-3, 12.6, 6], hn: [11, 9], sw: [-10, 22, 46] }]) },
  // it stands itself up, thin and tall, all of him strung out in it; and drops
  gather: { tell: [1, 'heavy', 0, [0, -62, 14, 12]], sfx: { 0: 'squelch', 1: 'creak' }, keys: [[8, { ...HIM, h: 33, w: 20.6, wb: 1, sk: [1, 21, 0, 6, 0.4], bd: [-3, 13, -6], hn: [10, 15], sw: [-9, 24, 52] }], ...[0, 1, 2, 3].map((i) => [8, { ...HIM, h: 55 + i * 1.4 + (i & 1), w: 13.4 - i * 0.2, d: 10.5, sag: 0.34, wb: i * 1.7, wa: 1.6, sk: [1, 42 + i, 0, -8, 0.6 + (i & 1) * 0.3], bd: [-2, 29 + i, -4], hn: [7, 46 + i], sw: [-6, 40, 78] }])] },
  leap: { loop: true, keys: [[40, { ...HIM, h: 48, w: 15, d: 12, sag: -0.1, wb: 2, sk: [1, 34, 0, 10, 0.8], bd: [-2, 23, -4], hn: [8, 34], sw: [-7, 38, 70], dr: [[-10, -4, 1.4, 4], [6, -5, 1.2, 4]] }]] },
  fall: { loop: true, hit: { 0: [-19, -38, 38, 38] }, keys: [[40, { ...HIM, h: 36, w: 20, d: 14, sag: -0.14, wb: 4, sk: [1, 27, 0, -14, 1], bd: [-3, 17, -8], hn: [9, 33], sw: [-9, 26, 48], wind: [[-14, 50, 0.1], [0, 56, 0.1], [12, 50, 0.1]].slice(0, 0) }]] },
  // new: he turns the sword over in there till it lies level; the jelly dimples; and out it comes, as far as his arm will go
  thrust: { tell: [1, 'heavy', 36, [22, -26, 12, 12]], sfx: { 0: 'squelch', 1: 'clank', 5: 'stab' }, hit: { 5: [16, -26, 40, 8], 6: [16, -26, 40, 8] }, keys: [[6, { ...HIM, ln: -2, wb: 1, sw: [-9, 26, 34], hn: [-4, 24] }], ...[0, 1, 2, 3].map((i) => [9, { ...HIM, x: -2 - i * 0.6, yaw: 26, ln: -4 - i, h: 41, w: 17.6, wb: 2 + i, sk: [2, 32, 4, 2, 0.6 + (i & 1) * 0.3], bd: [-5, 19, -10], hn: [-9 - i * 0.6, 23], lit: 1, sw: [-10 - i, 22.6, 0] }]), [4, { ...HIM, x: 3, ln: 6, h: 38, w: 18.4, wb: 5, sk: [4, 29, 4, 12, 1], bd: [0, 17, 12], hn: [13, 22], sw: null, so: [20, 22.4, 0], wind: [[-22, 26, 14], [-26, 18, 10]] }], [5, { ...HIM, x: 3, ln: 5, h: 38.6, w: 18.4, wb: 5.6, sk: [4, 29, 4, 12, 0.8], bd: [0, 17, 12], hn: [13, 22], sw: null, so: [21, 22.4, 0] }], [9, { ...HIM, x: 1, ln: 2, h: 39.4, wb: 0.4, sk: [3, 28, 0, 6, 0.4], hn: [11, 22], sw: null, so: [12, 22.4, 6] }], [12, { ...HIM, wb: 1.6, sw: [-8, 28, 40], hn: [0, 25] }]] },
  // it goes white and hard all through, like ice on a pail
  guard: { sfx: { 0: 'creak' }, keys: [[4, { ...HIM, h: 38, w: 18.6, wb: 1 }], [15, { dull: 1, h: 37, w: 18.6, wa: 0.2 }], [15, { dull: 1, h: 37.4, w: 18.4, wa: 0.2 }], [4, { ...HIM, h: 39, wb: 2 }]] },
  jolt: { sfx: { 0: 'clank' }, keys: [[4, { x: -3, dull: 1, ln: -4, h: 37.4, w: 18, wa: 0.2, dr: [[22, 30, 1.4], [25, 22, 1.1]] }], [5, { x: -2, dull: 1, ln: 1, h: 36.6, w: 18.8, wa: 0.2 }], [3, { ...HIM, h: 39, wb: 2 }]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { ...HIM, x: -3, ln: -10, h: 42, w: 17, wb: 1, wa: 2.4, sk: [-3, 30, 14, -24, 1], bd: [-4, 19, -20], hn: [10, 32], dr: [[22, 28, 1.6], [26, 20, 1.2]] }], [7, { ...HIM, x: -1, ln: 4, h: 37, w: 19, wb: 3.4, wa: 1.8, sk: [2, 25, -8, 14, 0.6], hn: [11, 18] }]] },
  death: { sfx: { 0: 'groan', 2: 'squelch', 4: 'clank' }, keys: [[6, { ...HIM, x: -2, ln: -9, h: 44, w: 17, wb: 1, wa: 3, sk: [-2, 32, 10, -28, 1], bd: [-4, 20, -18], hn: [10, 36], dr: [[20, 34, 1.6], [-22, 28, 1.4]] }], [6, { ...HIM, h: 30, w: 23, sag: 0.4, wb: 3, wa: 2.4, sk: [3, 20, 0, 18, 0.8], bd: [-3, 12, 10], hn: [13, 10], sw: [-9, 22, 46], dr: [[30, 14, 1.6], [-29, 12, 1.5]] }]] },
};
// what is left: he falls out of it. A flat green pool, his bones in a heap in it, the sword on top
const heap = (st, k) => { const c = clay(st), low = (g) => (x, y, z) => Math.max(g(x, y, z), y - 0.3), H = k ? 0 : 5;
  c.body({ f: low(join(2, egg([0, 0, 0], [k ? 30 : 26, k ? 2.2 : 5, 9]), egg([-16, 0, 3], [11, 1.8, 6]), egg([19, 0, 2], [10, 1.6, 6]))), at: [0, 0, 0], mid: [0, 0, 0], r: 32, R: G, id: 1, ramps: RM, tone: ({ x, nx, ny, nz }) => ({ c: G[ny < -0.7 ? (nx > -0.02 && x > -20 ? 5 : 4) : nz > 0.7 ? 2 : 3] }) });
  const T = frame3([-9, -5 - H, 3], [24, 74, 0]); c.body({ f: join(0.3, rope([[-1.4, -6, 0], [-2, 0, 0], [-1, 7, 0]], [1, 0.9, 1]), ...[0, 1, 2, 3].flatMap((i) => [-1, 1].map((s) => rope([[-1.8, -4.6 + i * 2.7, s * 0.8], [0.6, -4.2 + i * 2.7, s * [3.4, 4, 3.8, 3][i]], [3.8, -3 + i * 2.6, s * 1.4]], [0.72, 0.72, 0.6])))), at: T.at, M: T.M, mid: [0, 0, 0], r: 10, R: BO, d: 0, lo: 1, th: STUFF.bone, id: 22, ramps: RM });
  c.body({ f: low(join(0, bar([-26, -1.6, 6], [-14, -2, 8], 1.1), ball([-26, -1.6, 6], 1.7), bar([4, -1.4, 9], [15, -1.6, 7], 1), ball([15, -1.8, 7], 1.6))), at: [0, 0, 0], mid: [-6, -2, 7], r: 24, R: BO, d: -1, lo: 1, th: STUFF.bone, id: 23, ramps: RM });
  skull(c, frame3([12, -5.4 - H * 0.6, 7], [26, 22, 0]), 0.5, 20); sword(c, frame3([-19, -9 - H * 1.2, 9], [0, 8 - H, 0]), 26, 0, 1);
  for (const [i, x] of [-28, -21, 3, 22, 27].entries()) c.body({ f: egg([0, 0, 0], [1.8, 1, 1.4]), at: [x, -1.6, 10], mid: [0, 0, 0], r: 2.4, R: AU, d: 1, th: STUFF.metal, id: 32 + i, ramps: RM });
  c.bake(); return { lies: 1, body: [-24, -12, 48, 12], keep: (v) => v === AU[4] }; };
TABLE.death.keys.push([6, { heap: 0 }], [6, { heap: 1 }], [40, { heap: 1 }]);
const PNT = (st, f, p) => (p.heap === undefined ? paint(st, f, p) : heap(st, p.heap));
// a crest of it that runs out along the floor
const wave = (i) => { const s = stage({ w: 14, h: 16, n: 4 }, { name: 'wave', j: i }), o = s.P([0, -40]).map(Math.round), c = clay(s), u = [12, 14, 12, 7][i]; c.body({ f: (x, y, z) => Math.max(join(2.4, egg([-3, 0, 0], [10, 3.4, 5]), rope([[-4, -1, 0], [1, -u * 0.62, 0], [6, -u * 0.8, 0]], [4, 3, 1.4]))(x, y, z), y - 0.3), at: [0, -34, 0], mid: [0, -5, 0], r: 16, R: G, id: 1, tone: ({ nx, ny, nz }) => ({ c: G[ny < -0.45 ? 7 : nx > 0.45 ? 5 : nz > 0.8 ? 3 : 4] }) }); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, PNT, casts(TABLE), only), shots: { wave: [0, 1, 2, 3].map(wave) } });
void [go];
