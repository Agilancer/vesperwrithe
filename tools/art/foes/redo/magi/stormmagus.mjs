// The Storm Magus (the magi of Phobos), remade from scratch. A weather-warden of the Rise, a city officer and no
// priest: a lean man in a long waxed coat over trousers and tall boots, a leather flying-cap with its ear-flaps loose
// and brass goggles lit from inside, copper wire wound up one arm to a brass gauntlet, a storm-lantern of brass and
// glass on a pole, and a paper kite slung on his back. He faces right, soles on y = 0. The coat's two tails, the cap's
// flap and the kite's tail are cloth the game hangs on him (src/foes/redo/stormmagus.js): this painter gives their hoists.
import { STORM, eyes } from '../_visages3.mjs';
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 54 };
const { FOES_GARRISON: G, FOES_ELEMENTS: E, FOES_DEAD: D, ENV } = PAL;
const COAT = dim(G.hide, 1), PALE = G.birch, COPPER = G.copper, RIBBON = G.motley, HOSE = G.black.slice(0, 6), LEATHER = G.birch, BRASS = G.brass, GLASS = ENV.glass, BOLT = E.bolt, SKIN = PAL.HERO.skin, PAPER = G.linen, DUSTC = [ENV.bark[3], ENV.bark[4], G.hide[3]];
const COAT_F = dim(COAT, 2), HOSE_F = dim(HOSE, 2), LEATHER_F = dim(LEATHER, 2);
const GLOW = new Set([BOLT[1], BOLT[2], BOLT[3]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head, on Lord Straker's skull (../_visages3.mjs): a flying-cap, the goggles pushed up on it and a clipped moustache; v the goggles' light
const HEADS = [0, 1, 2].map((v) => STORM(SKIN, { hat: LEATHER.slice(0, 5), beard: [LEATHER[1], LEATHER[2], LEATHER[3], LEATHER[3]], trim: [BRASS[4], BRASS[2]], jewel: [[GLASS[2], BOLT[2], BOLT[3]][v], [GLASS[1], BOLT[1], BOLT[2]][v]], ...(v > 1 ? { eye: [BOLT[3], BOLT[1]] } : {}) })('level', 'n').g);

// ---------------------------------------------------------------- parts
function zig(L, a, b, seed, amp = 3) {
  const n = Math.max(2, R(hypot(b[0] - a[0], b[1] - a[1]) / 5)), d = [b[0] - a[0], b[1] - a[1]], l = hypot(d[0], d[1]) || 1, nx = -d[1] / l, ny = d[0] / l, pts = [a], thick = Math.abs(d[0]) > Math.abs(d[1]) ? [0, 1] : [1, 0];
  for (let i = 1; i <= n; i++) { const o = i === n ? 0 : (i & 1 ? 1 : -1) * (0.5 + hash(i, seed, 1)) * amp; pts.push([a[0] + (d[0] * i) / n + nx * o, a[1] + (d[1] * i) / n + ny * o]); }
  const seg = (p, q, c, w) => { for (const [ox, oy] of w) L.line(R(p[0]) + ox, R(p[1]) + oy, R(q[0]) + ox, R(q[1]) + oy, c); };
  for (let i = 0; i < n; i++) seg(pts[i], pts[i + 1], BOLT[1], [[-1, 0], [1, 0], [0, -1], [0, 1], [thick[0] * 2, thick[1] * 2]]);
  for (let i = 1; i < n; i++) if (hash(i, seed, 2) < 0.34) { const q = pts[i], s = i & 1 ? 1 : -1, t = [q[0] + nx * s * (3 + amp) + (d[0] / l) * 3, q[1] + ny * s * (3 + amp) + (d[1] / l) * 3]; seg(q, t, BOLT[1], [[0, 0]]); L.px(R(t[0]), R(t[1]), BOLT[2]); }
  for (let i = 0; i < n; i++) seg(pts[i], pts[i + 1], BOLT[3], [[0, 0], thick]);
}
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// the storm-lantern on its pole: a brass cage about a glass, the light in it (lit 0..3); -> the lantern's middle
function lantern(L, J, foot, lit, j) {
  const top = foot + 52;
  tube(L, [J.at(foot, 0), J.at(top, 0)], [2, 2.2], LEATHER, 3); tube(L, [J.at(foot, 0), J.at(foot + 3, 0)], 2.2, BRASS, 3, { flat: true });
  const c = J.at(top + 6, 0); sculpt(L, J.pts([[top, -2], [top + 1.6, -4.4], [top + 10.4, -4.4], [top + 12, -2], [top + 12, 2], [top + 10.4, 4.4], [top + 1.6, 4.4], [top, 2]]), GLASS, { bevel: 1.6, base: lit ? 0.7 : 0.4, contrast: 0.6 });
  for (const s of [top, top + 11]) tube(L, [J.at(s, -4.6), J.at(s, 4.6)], 1.8, BRASS, 4, { flat: true }); for (const t of [-4.4, 0, 4.4]) { const a = J.at(top + 1, t), b = J.at(top + 11, t); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BRASS[t ? 3 : 5]); }
  const r = J.at(top + 14, 0).map(R); L.rect(r[0] - 1, r[1] - 1, 3, 2, BRASS[5]);
  if (lit) { const q = c.map(R); L.rect(q[0] - 1, q[1] - 2, 2, 4, BOLT[2]); L.rect(q[0] - 1, q[1] - 1, 2, 2, BOLT[3]); if (lit > 1) zig(L, add(c, [-3, -6 + (j & 1) * 12]), add(c, [3, 6 - (j & 1) * 12]), j * 3 + 1, 2); if (lit > 2) { zig(L, c, add(c, [9 - (j & 1) * 18, -10]), j * 5, 2); zig(L, c, add(c, [(j & 1) * 16 - 8, 10]), j * 7, 2); } }
  return c;
}
// the paper kite on his back (frame px, a rig angle): a diamond on two spars
function kite(L, q, a, far) {
  const J = joint(q, a, 3), m = sculpt(L, J.pts([[-9, 0], [3, -8.6], [18, 0], [3, 8.6]]), far ? dim(PAPER, 1) : PAPER, { bevel: 2, base: 0.6, contrast: 0.5 });
  const a0 = J.at(-9, 0), a1 = J.at(18, 0), b0 = J.at(3, -8.6), b1 = J.at(3, 8.6); L.line(R(a0[0]), R(a0[1]), R(a1[0]), R(a1[1]), LEATHER[0]); L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), LEATHER[0]); L.rect(R(a0[0]) - 1, R(a0[1]) - 1, 3, 3, RIBBON[3]);   // crossed spars, the ribbon knotted on at its foot
  const c = J.at(9, 0).map(R); if (m.a(c[0], c[1])) { L.rect(c[0] - 1, c[1], 3, 1, BOLT[1]); L.rect(c[0], c[1] - 1, 1, 3, BOLT[1]); }
  return J.at(-9, 0);
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -30], lean: 6, nod: 0, near: [7, 12], nk: 'fist', grip: [20, -38], tip: [21, 0], lit: 1, eyes: 1, sway: 0, feet: [5, 0, -5, 0], kite: 1, kiteA: 150, wind: 0, arcs: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20, 2), SF = wT(20.5, 4), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : p.tip, grip = free ? add(tip, dir(free.a), 34) : p.grip, JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Rb = far ? COAT_F : COAT;
    const up = st.limb(L, S, el, 3, 2.6, Rb, { belly: 0.1, bevel: 2, base: 0.58, contrast: 0.6 }), fo = st.limb(L, el, T, 2.6, 2.2, Rb, { belly: 0.08, bevel: 1.8, base: 0.6, contrast: 0.6 });
    if (!far) for (let s = 2; s < fo.n + up.n - 2; s += 3) { const J = s < up.n ? up.J : fo.J, q = J.at(s < up.n ? s : s - up.n, ((s / 3) & 1) * 3 - 1.5).map(R); L.rect(q[0], q[1], 2, 1, BRASS[4]); }   // the wire wound up his arm
    const Jh = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, Jh.pts([[-2, -2.6], [3, -2.8], [5, -1], [5, 1.4], [3, 2.8], [-2, 2.6]]), far ? dim(PALE, 1) : BRASS, { bevel: 1.2, base: 0.62, contrast: 0.6 });   // the gauntlet; a rubbed hide glove on the other
    return Jh;
  };
  // ---- the kite on his back, the pole and its lantern, the far arm
  let kt = wT(10, -8), lamp = tip;
  if (p.kite) st.part((L) => { kt = W(kite(L, P(wT(17, -9)), p.kiteA + 46, false)); }, { sep: PAPER[0] });   // (high on his back, its point over his shoulder)
  st.part((L) => { lamp = W(lantern(L, JS, foot, p.lit, j)); if (!free) arm(L, SF, grip, true); }, { sep: LEATHER[0] });
  // ---- his legs: dark trousers into tall boots
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -6 - up], Kn = ikp(h, A, 12.5, 12.5, -1).mid, Hs = far ? HOSE_F : HOSE, Bt = far ? LEATHER_F : LEATHER;
    st.limb(L, h, Kn, 3.2, 2.8, Hs, { bevel: 2, base: 0.56, contrast: 0.6 }); st.limb(L, Kn, add(A, [0, -4]), 2.8, 2.4, Hs, { bevel: 1.8, base: 0.56, contrast: 0.6 });
    const q = P(A); sculpt(L, [add(q, [-3, -7]), add(q, [2.6, -7]), add(q, [3, 1]), add(q, [8, 3 - up * 0.3]), add(q, [8, 6]), add(q, [-3.4, 6])], Bt, { bevel: 1.6, base: 0.6, contrast: 0.6 }); L.rect(R(q[0] - 3), R(q[1] - 7), 6, 1, Bt[4]);
  };
  st.part((L) => leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: HOSE[0] });
  // ---- the waxed coat: belted, long to the shin, open below the belt; brass buttons
  const tails = [[-12 + p.sway - p.wind, -14 - p.wind * 0.6], [-8 + p.sway * 0.6 - p.wind, -15]];
  st.part((L) => {
    const top = [JT.at(2, -7), JT.at(1, -2.4), JT.at(1, 2.4), JT.at(2, 7)], hem = [tails[0], [-5 + p.sway * 0.6 - p.wind * 0.6, -13], [1 + p.sway * 0.5, -12], [6 + p.sway * 0.4 + (p.open || 0), -13]].map(P);
    drape(L, top, hem, COAT, { folds: 4, depth: 0.28, base: 0.52, lean: 0.12, phase: p.sway * 0.2 });
    const m = sculpt(L, JT.pts([[0, -7], [10, -6.6], [20, -5.6], [24, -1.5], [23.2, 3.4], [18, 6.2], [10, 7], [0, 7.2]]), COAT, { bevel: 3.4, base: 0.6, contrast: 0.62 });
    L.poly(JT.pts([[0.4, -7.2], [3, -7], [2.6, 7], [0.2, 7.4]]), (x, y) => (JT.st(x, y)[0] > 1.8 ? LEATHER[3] : LEATHER[1])); const c = JT.at(1.6, 5.4).map(R); L.rect(c[0] - 1, c[1] - 1, 3, 3, BRASS[5]);
    for (const s of [7, 12, 17]) { const q = JT.at(s, 4.6).map(R); if (m.a(q[0], q[1])) L.rect(q[0], q[1], 2, 2, BRASS[5]); }
    L.poly([JT.at(23.4, 3), JT.at(17, 6.4), JT.at(18.6, 2.4)], COAT[4]); L.poly([JT.at(24.2, -1), JT.at(22, -3.4), JT.at(20.6, -5.8), JT.at(23, -4)], COAT[1]);   // a lapel, a collar turned up behind
    sculpt(L, [JT.at(1, 1.6), JT.at(1, 7.2), P([6 + p.sway * 0.4 + (p.open || 0), -15]), P([1 + p.sway * 0.5, -14])], PALE, { bevel: 1.6, base: 0.7, contrast: 0.5 });   // a rubbed hide apron
    for (const [s, t] of [[1.6, -3], [1.6, 0.6], [21, 4.6]]) { const q = JT.at(s, t).map(R); L.rect(q[0], q[1] - 1, 2, 3, COPPER[4]); L.px(q[0], q[1] - 1, COPPER[5]); }   // copper buckles
    for (let s = 6; s < 22; s++) { const q = JT.at(s, 6.4 - (s > 18 ? (s - 18) * 0.8 : 0)).map(R); if (m.a(q[0], q[1]) && s % 4 !== 3) L.px(q[0], q[1], GLASS[p.lit > 1 ? 5 : 4]); }   // the lamp's blue on his front
  }, { sep: COAT[0] });
  // ---- the head
  const N = add(wT(24.2, 2.4), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(22.6, 2)), P(add(N, [0, -1]))], 2.4, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [9, 13], N); }, { sep: LEATHER[0] });
  // ---- the wired arm; arcs to its fingers; the gust
  st.part((L) => { const Jh = arm(L, SN, TN, false); if (p.nk === 'open') for (const a0 of [-40, -10, 22]) { const b = Jh.at(5, a0 / 24), t = add(b, dir(Jh.a + a0), 4); L.line(R(b[0]), R(b[1]), R(t[0]), R(t[1]), BRASS[5]); } }, { sep: COAT[0] });
  if (p.arcs) st.part((L) => { for (let i = 0; i < p.arcs; i++) zig(L, P(add(TN, [3, -1])), P(add(TN, [[9, -9], [12, 2], [4, -13]][i])), j * 3 + i, 2); });
  if (p.gust) st.part((L) => {   // the wind off him: curling streams of different lengths, tapering, dust and scraps carried in them
    for (const [y0, len, curl, ph] of [[-44, 30, -1, 0], [-31, 44, 1, 2], [-20, 26, -1, 4], [-9, 38, 1, 1]]) {
      const n = len * (0.5 + p.gust * 0.2), pts = [], ws = [], x0 = 12 + ((ph * 5 + j * 4) % 7);
      for (let t = 0; t <= 6; t++) { pts.push(P([x0 + (n * t) / 6, y0 + Math.sin(t * 0.9 + ph + j) * 2.4])); ws.push(2.2 - t * 0.16); }
      for (let k = 1; k <= 5; k++) { const a = k * 1.1 * curl, r = 5 - k * 0.8; pts.push(P([x0 + n + Math.sin(Math.abs(a)) * r, y0 + (1 - Math.cos(a)) * r * curl])); ws.push(1.2 - k * 0.04); }
      tube(L, pts, ws, PAPER, 3, { flat: true });
      const s = P([x0 + n * (0.3 + ((ph + j) % 3) * 0.2), y0 - 3 + (ph & 1) * 6]); L.poly([s, add(s, [3, -1]), add(s, [2, 2])], ph & 1 ? COAT[3] : PAPER[2]); const d = P([x0 + n * 0.7, y0 + 4 - (ph & 2) * 3]).map(R); L.rect(d[0], d[1], 2, 1, DUSTC[2]); L.px(d[0] + 4, d[1] - 2, DUSTC[1]);
    }
  });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([12, -1]), 5, j + 3, DUSTC); });
  st.aim(f.name === 'kite' ? add(SN, [-4, -22]) : lamp);
  return st.done({ keep: (c) => GLOW.has(c) || eyes(c), anch: { tailN: tails[0], tailF: tails[1], flap: add(N, [-3.4, -3]), ktail: kt } });
}
// fallen: the coat in a heap, his boots out of it, the cap off; the pole down with its lantern gone dark, the kite broken
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => { lantern(L, joint(P([-20, -3]), 92, 2), 0, o.lit || 0, f.j); kite(L, P([x0 - 6, -6]), 70, true); }, { sep: LEATHER[0] });
  st.part((L) => { for (const x of [x0 + w + 2, x0 + w - 5]) { const q = P([x, -4]); sculpt(L, [add(q, [-8, -2]), add(q, [0, -3]), add(q, [1, -8]), add(q, [5, -8]), add(q, [5, 4]), add(q, [-8, 4])], LEATHER, { bevel: 1.6, base: 0.6, contrast: 0.6 }); } });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, COAT, { folds: 4, depth: 0.34, base: 0.54 }); for (const u of [0.3, 0.44, 0.58]) { const q = P([x0 + w * u, -h * 0.5]).map(R); L.rect(q[0], q[1], 2, 2, BRASS[5]); }
    sculpt(L, [[x0 + w * 0.36, -1], [x0 + w * 0.4, -5], [x0 + w * 0.52, -5.4], [x0 + w * 0.56, -1]].map(P), BRASS, { bevel: 1.2, base: 0.62, contrast: 0.6 });
  }, { sep: COAT[0] });
  st.part((L) => st.stamp(L, HEADS[0], [9, 13], o.cap), { sep: LEATHER[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c) || eyes(c), anch: { tailN: [x0 + 1, -3], tailF: [x0 + 4, -2], flap: add(o.cap, [-3, -3]), ktail: [x0 - 12, -4] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 2; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -30 + b]; p.near = [7 + T([0, 0, 1, 1, 1, 0, 0, 0], j), 12 - b]; p.grip = [20, -38 + b]; p.lit = j === 2 || j === 5 ? 2 : 1; p.eyes = j === 5 ? 2 : 1; p.nk = j >= 4 && j <= 6 ? 'open' : 'fist'; p.arcs = j === 5 ? 1 : 0; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -30 - b]; p.lean = 12; p.sway = -STEP[(j + 7) % 8] * 0.8;
    p.feet = [STRIDE * STEP[j], LIFT[j], STRIDE * STEP[q], LIFT[q]]; p.tip = [21 + STRIDE * STEP[q], -LIFT[q] * 1.4]; p.grip = [20 + STRIDE * STEP[q] * 0.3, -38 - b - LIFT[q]]; p.near = [5 - STEP[j] * 2, 12]; p.kiteA = 150 + b * 3;
  } else if (name === 'cast') {   // the lantern lifted and his wired hand thrown up at the sky; held; both brought down on the mark
    p.tip = T([[21, 0], [20, -5], [18, -12], [17, -15], [17, -15], [20, -8], [24, 0], [24, 0], [23, 0], [22, 0], [21, 0], [21, 0]], j); p.grip = T([[20, -38], [19, -43], [17, -49], [16, -51], [16, -51], [19, -45], [22, -36], [22, -36], [21, -37], [20, -38], [20, -38], [20, -38]], j);
    p.near = T([[8, 9], [6, 0], [3, -9], [1, -15], [1, -15.6], [8, -9], [14, 6], [13, 8], [10, 10], [8, 12], [7, 12], [7, 12]], j); p.nk = j >= 1 && j <= 7 ? 'open' : 'fist'; p.arcs = T([0, 1, 2, 3, 3, 2, 0, 0, 0, 0, 0, 0], j);
    p.lit = T([1, 2, 2, 3, 3, 3, 2, 1, 1, 1, 1, 1], j); p.lean = T([6, 2, -3, -7, -8, 2, 18, 19, 14, 10, 7, 6], j); p.nod = T([0, -6, -12, -16, -16, -4, 12, 12, 8, 4, 2, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.feet = [5 + (j >= 6 && j <= 8 ? 3 : 0), 0, -5, 0];
  } else if (name === 'kite') {   // the kite off his back and up on its line, his wired fist paying it out (held); then the line is live
    p.kite = j < 2 || j > 10 ? 1 : 0; p.kiteA = T([150, 170, 0, 0, 0, 0, 0, 0, 0, 0, 0, 160, 150], j);
    p.near = T([[4, 6], [-3, -4], [-5, -14], [-4, -17], [-4, -17.6], [-2, -16], [2, -14], [4, -12], [5, -10], [6, -4], [7, 6], [7, 11], [7, 12]], j); p.nk = j >= 2 && j <= 9 ? 'open' : 'fist'; p.arcs = T([0, 0, 1, 2, 3, 3, 3, 3, 2, 1, 0, 0, 0], j);
    p.lean = T([6, 2, -4, -8, -9, -6, -4, -2, 0, 3, 5, 6, 6], j); p.nod = T([0, -6, -14, -18, -18, -16, -14, -12, -8, -4, 0, 0, 0], j); p.eyes = j >= 2 && j <= 9 ? 2 : 1; p.lit = j >= 3 && j <= 8 ? 3 : 1;
  } else if (name === 'gust') {   // the coat thrown open and his arm swept across: the wind off it
    p.near = T([[2, 4], [-6, -2], [10, -8], [15, -2], [15, 0], [14, 2], [10, 8], [7, 12]], j); p.nk = 'open'; p.lean = T([2, -6, 12, 18, 16, 14, 10, 6], j); p.nod = T([0, -6, 6, 10, 8, 6, 2, 0], j);
    p.gust = T([0, 0, 1, 3, 3, 2, 0, 0], j); p.wind = T([0, -3, 5, 8, 7, 5, 2, 0], j); p.open = T([0, 2, 5, 6, 6, 4, 2, 0], j); p.eyes = j >= 1 && j <= 5 ? 2 : 1; p.hip = [-1 + T([0, -2, 2, 3, 3, 2, 1, 0], j), -30]; p.feet = [5 + (j >= 2 && j <= 5 ? 3 : 0), 0, -5 - (j >= 2 && j <= 5 ? 2 : 0), 0]; p.kiteA = 150 - (p.wind > 0 ? 20 : 0);
  } else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -30]; p.lean = 6 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[10, -4], [5, -13], [8, -9], [8, 4], [7, 11]], j); p.nk = 'open';
    p.grip = [20 - T([1, 4, 4, 2, 0], j), -38]; p.eyes = 1; p.lit = j < 3 ? 0 : 1; p.wind = -T([1, 3, 2, 1, 0], j); p.feet = [5 - T([0, 4, 4, 2, 0], j), T([0, 3, 0, 0, 0], j), -5 - T([0, 2, 2, 1, 0], j), 0];
  } else if (name === 'death') {
    p.eyes = j < 3 ? 1 : 0; p.lit = j < 2 ? 2 : 0; p.nk = 'open'; p.hip = T([[-4, -30], [-4, -29], [-2, -22], [-1, -15], [0, -11]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-12, -6, 10, 14, 16], j);
    p.near = T([[5, -13], [6, 5], [12, 12], [13, 12], [12, 8]], j); p.feet = T([[5, 0, -5, 0], [4, 0, -6, 0], [8, 0, -10, 0], [10, 0, -14, 0], [12, 0, -16, 0]], j); p.kiteA = T([140, 130, 110, 90, 80], j);
    if (j < 2) { p.grip = T([[17, -38], [18, -37]], j); p.tip = [23, 0]; } else p.staffFree = { tip: [25, 0], a: T([0, 0, 158, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-1, T([-24, -32, -30], j)]; p.lean = T([20, 2, 10], j); p.nod = T([10, -6, 6], j); p.feet = T([[6, 0, -6, 0], [3, 5, -3, 2], [7, 3, -5, 6]], j); p.tip = T([[21, 0], [19, -9], [20, -5]], j); p.grip = T([[20, -34], [19, -44], [19, -42]], j); p.near = T([[8, 12], [10, 6], [8, -5]], j); p.nk = j ? 'open' : 'fist'; p.eyes = 1; p.wind = T([0, -3, 4], j); }
  else if (name === 'land') { p.hip = [-1, T([-23, -27], j)]; p.lean = T([22, 12], j); p.nod = T([12, 6], j); p.feet = [7, 0, -7, 0]; p.grip = [20, T([-32, -35], j)]; p.near = T([[10, 12], [8, 12]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[32, 15, { dust: 1, lit: 2, cap: [28, -6] }], [36, 11, { lit: 1, cap: [30, -1] }], [34, 12, { lit: 1, cap: [30, 0] }], [34, 12, { cap: [30, 0] }], [34, 12, { cap: [30, 0] }]];

// ---------------------------------------------------------------- his missiles: the storm mark, the bolt out of the sky, the kite
function mark(v) { const im = new Img(30, 14); for (let i = 0; i < 4; i++) zig(im, [15, 11], [15 + (i - 1.5) * 7, 11 - 3 - ((i + v) & 1) * 5], i * 3 + v * 5, 2); im.rect(8, 11, 14, 2, BOLT[1]); im.rect(11, 11, 8, 1, BOLT[3]); im.outline(INK); return { img: im, ox: 15, oy: 12 }; }
function bolt(v) {
  const im = new Img(34, 160); let q = [17 + [5, -6, 2][v], 2];
  for (let y = 18; y <= 156; y += 15) { const r = y >= 150 ? [17, 157] : [17 + ((y / 15) & 1 ? 1 : -1) * (4 + hash(y, v, 1) * 7), y]; if (v < 2) zig(im, q, r, y + v * 9, 1.5); else im.line(R(q[0]), R(q[1]), R(r[0]), R(r[1]), BOLT[1]); q = r; }
  if (v < 2) for (let i = 0; i < 5; i++) zig(im, [17, 157], [17 + (i - 2) * 7, 157 - 4 - (i & 1) * 5], i + v * 3, 2);
  im.outline(INK); return { img: im, ox: 17, oy: 157 };
}
function kiteShot(v) { const im = new Img(26, 22); kite(im, [9 + v, 11], 100 + v * 8, false); im.outline(INK); return { img: im, ox: 13, oy: 11 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 5, 6, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 1: 'mark', 4: 'lock', 6: 'bolt' } }),
      kite: clip(K, 'kite', 13, [3, 3, 4, 10, 10, 8, 8, 8, 8, 6, 5, 4, 4], key, { ev: { 2: 'up', 5: 'live' } }),
      gust: clip(K, 'gust', 8, [3, 4, 3, 5, 5, 5, 4, 4], key, { ev: { 2: 'blow' } }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { mark: [0, 1].map(mark), bolt: [0, 1, 2].map(bolt), kite: [0, 1].map(kiteShot) },
  };
}
