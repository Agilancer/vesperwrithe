// The Lure Angler, remade: a deep-water fish, as good as all of it head, come up to walk the dry stone on two stumps of leg. The lower jaw juts before the upper, with teeth like nails; three red gills, a
// ragged maroon fan for a tail; and on a stalk from its brow a green light, that swings.
import { clay, R, egg, ball, bar, rope, slab, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go, mul } from '../small/_small.mjs';
import { crescent } from '../demons/_pit.mjs';
const { FOES_ELEMENTS: E, FOES_BEASTS: FB, HERO, PHOBOS: PH } = PAL, SK = E.eel, BE = FB.grot, FN = E.fin, LU = E.lure, IV = PH.bone, D = SK[0], W7 = HERO.smear, WI = FN[1];
export const K = { w: 11, h: 26, back: -90, low: 12 };
const fan = (n, r0, a0, a1, dip) => { const P = [[-1, -2], [-1, 2]]; for (let i = 0; i <= n * 2; i++) { const a = lerp(a1, a0, i / (n * 2)) / 57.3, r = r0 * (i & 1 ? dip : 1); P.push([Math.cos(a) * r, S(a) * r]); } return P; };
// p: h its middle over the floor; x; pt its nose down (over 0) or up; by turned away; jw how open 0..1; tl the tail's swing; lp where the light hangs, from its brow, in px on the screen [ahead, up]; li how it burns 0 out, .5 failing, 1, 2 flaring
//    fN, fF feet [x, up, roll]; ey 0 shut 1 2 wide; fn the side fin's lift; cut smears; lies: on its side; drops: water shaken off
export const paint = (st, f, p) => {
  const c = clay(st), yaw = 24 + (p.by || 0), jw = p.jw ?? 0.12, x0 = p.x || 0, h = p.h ?? 21, T = frame3([x0, -h, 0], [yaw, (p.pt || 0) - jw * 9, p.roll || 0]), Y = at3(yaw, x0, 0), MY = turn3([yaw]), RM = [SK, BE, FN, IV];
  // the stumps it walks on, broad and webbed
  const leg = (s, v, id) => { const far = s < 0, A = T.p([-2.4, 6.2, s * 4.6]), B = Y([v[0], -3.4 - (v[1] || 0) - (p.lies ? 0 : Math.max(0, S((v[2] || 0) / 57.3)) * 7), s * 5]), M = mul(MY, turn3([0, v[2] || 0])), o = (q) => go(M, q, B); limb(c, A, B, [6, 6], go(MY, p.lies ? [0.3, -1, 0] : [1, -0.3, s * 0.3]), [3.6, 2.7, 2], { R: SK, d: far ? -1 : 0, lo: 1, id, grow: 7, ramps: RM, more: () => [bar(o([-1, 0.6, 0]), o([1.6, 0.6, 0]), 1.9)] });
    // three toes, the near one shortest, dark between them; the web is all of it that is red
    const T3 = [[7.4, -2.6], [5.2, 0.4], [2.6, 3]].map(([x, z]) => bar(o([-0.4, 0.7, z * 0.3]), o([x, 1.5, z]), 1.5, 0.95)); c.body({ f: join(0, ...T3), at: [0, 0, 0], mid: o([2.6, 1, 0]), r: 8, R: SK, d: far ? -1 : 1, lo: far ? 0 : 1, th: STUFF.wet, id: id + 1, gap: 2, ramps: RM, tone: ({ x, y, z }) => { const q = T3.map((g) => g(x, y, z)).sort((a, b) => a - b); return q[1] - q[0] < 0.5 ? -4 : 0; } });
    c.body({ f: join(0, bar(o([0.6, 1.5, 0]), o([4.4, 1.9, -1]), 1.5, 0.6), bar(o([0.6, 1.5, 0]), o([2.6, 1.9, 1.6]), 1.5, 0.6)), at: [0, 0, 0], mid: o([2.4, 1, 0]), r: 7, R: FN, d: far ? -1 : 0, lo: 0, th: STUFF.wet, id: id + 0.5, ramps: RM }); };
  leg(-1, p.fF || [2.4, 0], 1);
  // the fan behind, ragged, ribbed
  { const Q = T.on([0, p.tl || 0, 0], [-11, 0.4, 0]), n = 4; c.body({ f: slab(fan(n, 11, 138, 222, 0.74), 0.9, 0.4), at: Q.at, M: Q.M, mid: [-5, 0, 0], r: 9, R: FN, d: 0, lo: 0, cap: 4, th: STUFF.wet, id: 5, ramps: RM, tone: ({ x, y }) => { const a = ((Math.atan2(y, -x) * 57.3 + 42) / 84) * n * 2, k = Math.abs(a - Math.round(a)); return x > -3 ? -1 : (Math.round(a) & 1) === 0 && k < 0.3 ? 1 : -1; } }); }
  // three spines along the back
  for (let i = 0; i < 3; i++) { const A = T.p([-1.6 - i * 3.4, -9.4 + i * 1.3, 0]), B = T.p([-5.6 - i * 3.6, -15 + i * 2.2, 0]); c.body({ f: bar(A, B, 1.5, 0.4), at: [0, 0, 0], mid: A.map((q, k) => (q + B[k]) / 2), r: 6, R: FN, d: 0, lo: 1, th: STUFF.wet, id: 6, ramps: RM }); }
  // the jaw: broader than what it shuts on
  const J = T.on([0, jw * 30, 0], [-3.4, 4, 0]), jf = cut(0.4, join(1, egg([8.4, 2.6, 0], [8.2, 4, 7.9]), egg([1, 1.8, 0], [4, 3.6, 6.8])), egg([9, -2.6, 0], [7.4, 4, 6.4]));
  c.body({ f: jf, at: J.at, M: J.M, mid: [7.4, 1.4, 0], r: 11, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 8, ramps: RM, tone: ({ x, y, z, ny }) => (y > 3.6 + S(x * 1.1) * 0.5 ? { R: BE, d: 0 } : Math.hypot((x - 9) / 7.8, (y + 2.6) / 4.4, z / 6.8) < 1 ? (p.grit ? -3 : { c: WI }) : 0) });
  c.body({ f: egg([5 - jw * 2.4, 1.6, 0], [8.6 - jw, 5 + jw * 3, 6]), at: T.at, M: T.M, mid: [5, 2, 0], r: 11, R: p.grit ? SK : FN, d: -3, lo: 0, cap: 1, th: STUFF.matte, id: 9, ramps: RM });
  // all of it that is not jaw: a round thing, warted, dark over the top of the eye
  const top = cut(0.6, join(1.6, egg([0, -1.4, 0], [12.2, 9.6, 8.6]), egg([-6, 1.6, 0], [6.4, 6, 6.4])), egg([12.4, 7.6, 0], [15, 5.4 + jw * 1.5, 14])), hb = c.body({ f: top, at: T.at, M: T.M, mid: [-0.4, -0.6, 0], r: 13.6, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 10, ramps: RM, tone: ({ x, y, z }) => { if (z > 0) for (let i = 0; i < 3; i++) { const gx = -4.6 - i * 2.4; if (Math.abs(x - gx - (y - 1) * (y - 1) * 0.05) < 0.62 && Math.abs(y - 1) < 3.5 - i * 0.6) return { R: FN, d: 1 }; } const w = Math.sin(x * 1.9 + z) * Math.sin(y * 2.3 - z * 0.7); return w > 0.72 && y < 0 ? 1 : w < -0.82 ? -1 : 0; } });
  // the upper lip, a slate roll over the red of its mouth
  { const u = jw * 1.5, V = [[2.4, 3.2 - u, 8], [6.4, 2.1 - u, 7], [9.8, 1.4 - u, 5], [12, 1 - u, 2], [12.6, 1.2 - u, -1.6]].map((q) => T.p(q)); c.body({ f: rope(V, [0.9, 1.15, 1.25, 1.2, 1.1]), at: [0, 0, 0], mid: V[2], r: 10, R: SK, d: 1, lo: 2, th: STUFF.wet, id: 11, ramps: RM }); }
  // a small mean eye in a thick lid
  { const e = p.ey ?? 1, G = LU[3], q = e === 3 ? [[-3, -2, D], [-2, -2, D], [-1, -1, D], [0, -1, D], [1, -1, D], [2, 0, D], [3, 0, D], [-2, -1, D], [-1, 0, G], [0, 0, G], [1, 0, LU[2]], [-2, 0, D], [-1, 1, D], [0, 1, D], [1, 1, D], [2, 1, D]] : e === 0 ? [[-2, 0, D], [-1, 1, D], [0, 1, D], [1, 1, D], [2, 0, D]] : [[-2, -1, D], [-1, -2, D], [0, -2, D], [1, -2, D], [2, -1, D], [-2, 0, D], [3, 0, D], [-1, -1, e > 1 ? G : D], [0, -1, e > 1 ? G : LU[2]], [1, -1, G], [2, 0, LU[1]], [-1, 0, LU[2]], [0, 0, G], [1, 0, D], [-1, 1, D], [0, 1, D], [1, 1, D], [2, 1, D]]; c.dot(hb, [5.4, -5.2, 7], q, 9); }
  leg(1, p.fN || [-4, 0], 12);
  // the side fin
  { const Q = T.on([0, p.fn ?? 16, 0], [-3.4, 4.4, 7.2]); c.body({ f: slab([[0, -1.6], [-4, -2.8], [-8.6, -1.2], [-6.4, 0.6], [-8, 2.6], [-3.6, 2.6], [0, 1.4]], 0.8, 0.4), at: Q.at, M: Q.M, mid: [-4, 0, 0], r: 6, R: FN, d: 0, lo: 1, cap: 4, th: STUFF.wet, id: 16, ramps: RM, tone: ({ x, y }) => (x < -2 && Math.abs(((y + 9) % 1.9) - 0.9) < 0.35 ? 1 : 0) }); }
  // the stalk, and the light on the end of it
  const root = T.p([4.6, -9.6, 0]), lp = p.lp || [13, 15], tip = [root[0] + lp[0], root[1] - lp[1], 3], md = p.md || [lerp(root[0], tip[0], 0.3), Math.min(root[1], tip[1]) - (p.bow ?? 4), 1.5], qc = md.map((q, i) => 2 * q - (root[i] + tip[i]) / 2), PT = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return root.map((q, k) => q * (1 - t) ** 2 + 2 * qc[k] * t * (1 - t) + tip[k] * t * t); }), li = p.li ?? 1;
  c.body({ f: rope(PT, PT.map((_, i) => lerp(1.6, 0.55, Math.sqrt(i / 8)))), at: [0, 0, 0], mid: [(root[0] + tip[0]) / 2, (Math.min(root[1], md[1]) + Math.max(root[1], tip[1])) / 2, 1], r: Math.hypot(tip[0] - root[0], tip[1] - root[1]) / 2 + 10, R: SK, d: 1, lo: 2, th: STUFF.wet, id: 18, ramps: RM });
  const { box: b } = c.bake(), ox = R(st.frame.ox), oy = R(st.frame.oy);
  // teeth: nails, one pattern, carried by the jaw; and four above
  const teeth = [[15.2, 1.6, 5], [13.4, 4.4, 3], [11.2, 5.8, 6], [8.8, 6.8, 4], [6.2, 7.2, 5], [3.4, 6.8, 3]].map(([x, z, n]) => [J.p([x, -0.4, z]), n]), above = p.grit ? [[11.4, 3.4, 4], [9, 5.4, 3], [6.6, 6.6, 4], [4, 7.4, 3]].map(([x, z, n]) => [T.p([x, 2, z]), n]) : jw > 0.25 ? [[10.6, 4.2, 4], [7.6, 6, 3], [4.4, 7, 4]].map(([x, z, n]) => [T.p([x, 1 - jw * 1.2, z]), n]) : [];
  const after = (L) => {
    for (const [q, n] of above) { const X = R(ox + q[0]), Yq = R(oy + q[1]); for (let i = 0; i < n; i++) { L.px(X, Yq + i, IV[i === 0 ? 3 : 5]); if (i < n - 2) L.px(X + 1, Yq + i, IV[3]); } }
    for (const [q, n] of teeth) { const X = R(ox + q[0]), Yq = R(oy + q[1]); if (Yq >= oy) continue; for (let i = 0; i < n; i++) { L.px(X, Yq - i, IV[i === 0 ? 3 : 5]); if (i < n - 2) L.px(X - 1, Yq - i, IV[3]); } }
    // the light: a bulb, and hard rays off it when it flares
    const X = R(ox + tip[0]), Yq = Math.min(oy - 3, R(oy + tip[1])), r = li > 1 ? 4 : 3, C = li <= 0 ? [SK[1], SK[2], SK[3], SK[4]] : li < 1 ? [LU[0], LU[0], LU[1], LU[2]] : LU; for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y); if (d <= r + 0.9 && Yq + y < oy) L.px(X + x, Yq + y, d > r + 0.1 ? D : C[Math.hypot(x - 1, y + 1) < r * 0.45 ? 3 : Math.hypot(x - 0.5, y + 0.5) < r * 0.8 ? 2 : 1]); }
    if (li >= 1) for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + (p.ry || 0), r0 = r + 2.6, l = (i & 1 ? 2 : 3) + (li > 1 ? 2 : 0); for (let k = 0; k < l; k++) { const px = X + R(Math.cos(a) * (r0 + k)), py = Yq + R(S(a) * (r0 + k)); if (py < oy && !L.a(px, py)) L.px(px, py, LU[k < 1 ? 2 : 1]); } }
    if (p.cut) for (const q of p.cut) crescent(st, q, q[6], q[7] || W7)(L);
    if (p.drops) for (const [x, y, n] of p.drops) for (let i = 0; i < n; i++) if (!L.a(ox + x, oy - y - i)) L.px(ox + x, oy - y - i, E.water[i ? 3 : 4]);
  };
  return { after, lies: p.lies, body: p.body || [Math.max(-13 + x0, b[0]), Math.max(b[1], -h - 12), 27, Math.min(h + 12, b[3])], keep: (q) => LU.includes(q) || IV.includes(q) };
};
const hang = (i, n = 6, o = {}) => { const a = (i / n) * TAU; return { h: 21 + (S(a) > 0.4 ? 0.8 : 0), tl: S(a) * 9, lp: [13 + Math.cos(a) * 3.4, 13 + S(a) * 1.8], ry: (i & 1) * 0.39, jw: 0.1 + (S(a + 1) > 0.6 ? 0.08 : 0), fn: 16 + S(a) * 8, ...o }; };
const wad = (i, o = {}) => { const t = i / 8, A = stride(t, 5, 4.4, 0.58), B = stride(t + 0.5, 5, 4.4, 0.58), a = t * TAU; return { h: 21.4 + Math.abs(S(a)) * 1.2, pt: S(a * 2) * 2, roll: S(a) * 4, tl: S(a) * 14, lp: [12 - S(a * 2) * 2.4, 13 + Math.cos(a * 2) * 1.4], ry: (i & 1) * 0.39, fN: [-1 + A[0], -A[1], A[2] * 0.4], fF: [-1 + B[0], -B[1], B[2] * 0.4], fn: 16 + S(a) * 10, ...o }; };
const gape = (i, o = {}) => ({ h: 18 - i * 0.6, x: -3 - i, pt: -22 - i * 2, jw: 0.82 + i * 0.09, lp: [6 - i, 17], bow: 2, ey: 2, tl: -14 - i * 3, li: 1 + (i > 1 ? 1 : 0), ry: (i & 1) * 0.39, fN: [-6, 0], fF: [4, 0], fn: 34, ...o });
const run = (i, o = {}) => { const t = i / 6, A = stride(t, 9, 6, 0.42), B = stride(t + 0.5, 9, 6, 0.42), a = t * TAU; return { h: 21.4 + Math.abs(S(a)) * 1.8, pt: 9, jw: 0.86, li: 0, ey: 0, lp: [-9, 10 + S(a) * 2], bow: 3, tl: S(a * 2) * 18, fn: 40, fN: [A[0], -A[1], A[2] * 0.4], fF: [B[0], -B[1], B[2] * 0.4], ...o }; };
const whip = (i, o = {}) => ({ h: 17.6, pt: -7, jw: 0.06, ey: 1, fN: [-6.4, 0], fF: [5.4, 0], li: 2, ry: (i & 1) * 0.39, tl: -16, fn: 6, ...[{ lp: [-6, 24], bow: 5 }, { lp: [-24, 20], bow: 8 }, { lp: [-28, 17], bow: 9, h: 16.6, pt: -11 }, { lp: [-30, 16], bow: 9, h: 16, pt: -13, jw: 0.3 }][i], ...o });
const daze = (i, o = {}) => ({ h: 17 - (i & 1) * 0.6, pt: 13, jw: 0.42, ey: 0, tl: 12 + i * 2, lp: [15, -6 - (i & 1)], bow: 6, fN: [-6, 0], fF: [5, 0], fn: 2, ...o }), clamped = (o = {}) => ({ h: 14.6, pt: 15, jw: 0, grit: 1, li: 0.5, ey: 3, tl: 26, lp: [-13, 9], bow: 5, fN: [-6.6, 0], fF: [5.4, 0], fn: -14, ...o });
const dark = (T0) => T0.map(([n, p]) => [n, { ...p, li: 0 }]);
const IDLE = [0, 1, 2, 3, 4, 5].map((i) => [7, hang(i)]), WALK = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, wad(i)]);
const BITE = [[6, gape(0, { h: 19, pt: -10, jw: 0.42 })], [7, gape(0)], [7, gape(1)], [7, gape(2)], [4, { h: 19, x: 8, pt: 14, jw: 0.95, ey: 1, lp: [-6, 14], tl: 22, fN: [-8, 0, 30], fF: [7, 0], fn: 44, cut: [[4, 21, 25, 15, 262, 352, 4], [4, 17, 24, 12, 100, 20, 3]] }], [6, { h: 18, x: 10, pt: 16, jw: 0.04, ey: 0, lp: [2, 13], tl: 16, fN: [-8, 0, 24], fF: [7, 0], fn: 30 }], [12, { h: 17.4, x: 8, pt: 12, jw: 0.1, ey: 1, lp: [13, 6], tl: 6, fN: [-7, 0], fF: [6, 0] }], [8, { h: 20, x: 3, pt: 2, lp: [15, 11], fN: [-4, 0], fF: [6, 0] }]];
const bite = (keys) => ({ tell: [1, 'glint', 20, [6, -26, 8, 8]], sfx: { 0: 'creak', 4: 'stab', 5: 'knock' }, go: { 4: 4, 5: 1 }, hit: { 4: [4, -34, 27, 26], 5: [6, -32, 17, 24] }, keys });
const TABLE = {
  idle: { loop: true, keys: IDLE }, idle2: { loop: true, keys: dark(IDLE) }, walk: { loop: true, speed: 0.5, keys: WALK }, walk2: { loop: true, speed: 0.5, keys: dark(WALK) },
  jump: { keys: [[4, daze(0, { pt: -4, jw: 0.1, ey: 1, li: 0.5, lp: [13, 9], h: 16 })], [8, { h: 24, pt: -14, jw: 0.2, li: 0.5, lp: [4, 12], fN: [-8, 5, 30], fF: [1, 4, 20], tl: -18, fn: 40 }], [6, { h: 25, pt: 6, jw: 0.2, li: 0.5, lp: [6, 19], fN: [-5, 4, 12], fF: [5, 3, 4], tl: 18, fn: 48 }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { h: 15.6, pt: 8, li: 0.5, lp: [15, 5], fN: [-6.4, 0], fF: [5.6, 0], fn: -4, drops: [[-16, 6, 2], [18, 5, 2]] }], [5, { h: 18.8, pt: 2, li: 0.5, lp: [14, 11], fN: [-5, 0], fF: [4, 0] }]] },
  attack: bite(BITE), attack2: bite(dark(BITE)),
  // it whirls its light round over it on the stalk, and lets it go out level
  whirl: { tell: [1, 'heavy', 34, [-24, -52, 10, 10]], sfx: { 0: 'creak', 2: 'swing', 5: 'swingHeavy' }, hit: { 5: [8, -58, 38, 19] }, dmg: 1.2, keys: [[7, whip(0)], [9, whip(1)], [9, whip(2)], [10, whip(3)], [3, { h: 18, pt: -4, jw: 0.2, ey: 2, li: 2, lp: [2, 26], bow: 8, fN: [-6, 0], fF: [6, 0], tl: 4, cut: [[2, 44, 32, 14, 190, 280, 6, LU]] }],
    [5, { h: 18, x: 2, pt: 8, jw: 0.3, ey: 2, li: 2, lp: [33, 21], bow: 4, fN: [-6, 0], fF: [8, 0], tl: 18, cut: [[4, 46, 38, 10, 200, 358, 7, LU]] }], [7, { h: 17.4, x: 2, pt: 12, jw: 0.2, ey: 1, li: 1, lp: [28, 0], bow: 5, fN: [-6, 0], fF: [8, 0], tl: 14 }]] },
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, daze(i, { li: i & 1 ? 1 : 0.5 })]) },
  // its light struck out: it threshes; it runs at where he was with its mouth open; and it stands and does not know where it is
  thresh: { sfx: { 0: 'glint', 1: 'squeal' }, keys: [[4, { h: 21, x: -2, pt: -20, jw: 0.5, li: 0.5, ey: 2, lp: [-4, 15], tl: 20, fN: [-6, 0], fF: [4, 0] }], ...[0, 1, 2, 3].map((i) => [6, { h: 19, x: i & 1 ? 1 : -2, pt: i & 1 ? 8 : -14, by: i & 1 ? 16 : -14, jw: 0.7, li: 0, ey: 0, lp: i & 1 ? [14, 6] : [-10, 11], tl: i & 1 ? -24 : 24, fN: [-6, 0], fF: [5, 0], fn: 46, drops: [[-17 + i * 3, 24 + i * 3, 2], [16 - i * 2, 30 - i * 3, 3]] }])] },
  blind: { loop: true, speed: 3, hit: Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [i, [2, -32, 16, 27]])), keys: [0, 1, 2, 3, 4, 5].map((i) => [3, run(i)]) },
  dazed: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, daze(i, { li: 0 })]) },
  guard: { sfx: { 0: 'knock' }, keys: [[4, clamped({ h: 17, pt: 6 })], [14, clamped()], [14, clamped({ h: 15 })], [4, hang(1, 6, { li: 0.5 })]] },
  jolt: { sfx: {}, keys: [[4, clamped({ x: -3, pt: 2, roll: -6, drops: [[14, 24, 2], [17, 17, 2]] })], [5, clamped({ x: -1, pt: 9 })], [4, hang(1, 6, { li: 0.5 })]] },
  hurt: { sfx: {}, keys: [[4, { h: 21, x: -3, pt: -22, roll: -7, jw: 0.35, ey: 0, li: 0, lp: [-9, 13], tl: 26, fN: [-6, 0], fF: [4, 0], fn: 50 }], [7, { h: 19.4, x: -1, pt: 8, jw: 0.1, ey: 0, li: 0, lp: [15, 6], tl: -8, fN: [-5, 0], fF: [4, 0] }]] },
  // over on its side; the light is the last of it to go
  death: { sfx: { 0: 'squeal', 2: 'squelch' }, keys: [[4, { h: 22, x: -2, pt: -26, jw: 0.8, ey: 2, li: 2, lp: [-10, 14], tl: 28, fN: [-6, 0], fF: [4, 0], fn: 50 }], [6, { h: 17, x: 1, pt: 14, roll: -12, jw: 0.7, ey: 0, lp: [16, 6], tl: 10, fN: [-6, 0], fF: [4, 0] }],
    [5, { lies: 1, h: 13, x: 2, pt: -4, roll: -44, jw: 0.36, ey: 0, li: 1, lp: [19, -7], bow: -4, tl: -8, fN: [-13, 5, 40], fF: [-7, 1, 30], fn: -8 }], [16, { lies: 1, h: 12, x: 2, pt: -4, roll: -50, jw: 0.3, ey: 0, li: 0.5, lp: [20, -8], bow: -5, tl: -10, fN: [-13, 4, 40], fF: [-7, 0, 30], fn: -12 }], [30, { lies: 1, h: 12, x: 2, pt: -4, roll: -50, jw: 0.3, ey: 0, li: 0, lp: [20, -8], bow: -5, tl: -10, fN: [-13, 4, 40], fF: [-7, 0, 30], fn: -12 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
