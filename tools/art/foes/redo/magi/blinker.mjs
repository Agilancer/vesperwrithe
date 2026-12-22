// The Blinker (the magi of Phobos), remade from scratch. The teleporting pest of the Rise: a wiry little
// thief-sorcerer, all crouch, in a patched cloak of violet rune-stitch with too many pockets, two wide lit eyes in a
// deep hood, thin legs with bells at the ankles, a short knife. His blink is a fold: he closes into a seam of light
// (his hood last) and opens out of one somewhere else. He faces right, soles on y = 0. The cloak's two tails, the
// hood's long tail and a string of stolen charms are cloth the game hangs on him (src/foes/redo/blinker.js).
import { clip, joint, sculpt, drape, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 7, h: 46 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const CLOAK = G.vest, HOSE = G.black.slice(0, 6), SKIN = D.skin, EYE = ENV.flame, STEEL = G.steel, PATCH = G.mustard, BAGC = G.apron, LIT = G.starfire, GOLD = ENV.gold, DUSTC = [ENV.bark[3], ENV.bark[4], G.vest[3]];
const CLOAK_F = dim(CLOAK, 2), HOSE_F = dim(HOSE, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([EYE[3], EYE[4], LIT[3], LIT[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his hood (pivot: the top of the neck): deep, dark inside, two wide eyes; v 0 shut, 1 open, 2 startled wide
const HOODS = [0, 1, 2].map((v) => grid(`
  ...LLLL...
  ..LVVVVv..
  .LVVVVVVv.
  .LVkkkkkV.
  LVkkkkkkkv
  vVk${['kkkkkk', 'EEkEEk', 'EEkEEk'][v]}v
  vVk${['EEkEEk', 'EWkEWk', 'WWkWWk'][v]}v
  .vVkkkkk3.
  .vvVk334..
  ..vvv33...`, { L: CLOAK[4], v: CLOAK[1], V: CLOAK[3], k: CLOAK[0], 3: SKIN[3], 4: SKIN[4], E: EYE[3], W: EYE[4] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-2, -21], lean: 18, nod: 0, near: [8, 6], knife: 96, far: [5, 8], eyes: 1, sway: 0, feet: [5, 0, -6, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(12, 2), SF = wT(12.4, 3.4), TN = add(SN, p.near), TF = add(SF, p.far);
  let tipW = TN, wF = TF;
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 7, 7, 1).mid, Rb = far ? CLOAK_F : CLOAK, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.5, 1.2, Sk, { bevel: 1, base: 0.64, contrast: 0.5 }); st.limb(L, S, mix(S, el, 1.1), 2.6, 2.4, Rb, { belly: 0.1, bevel: 1.8, base: 0.6, contrast: 0.6 });
    const J = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, J.pts([[-1, -1.5], [2.2, -1.8], [3, 0], [2.2, 1.8], [-1, 1.5]]), Sk, { bevel: 1, base: 0.68, contrast: 0.4 }); return J;
  };
  st.part((L) => { arm(L, SF, TF, true); });
  // ---- thin legs in dark hose, soft shoes, a bell at each ankle
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -3 - up], Kn = ikp(h, A, 10, 10, -1).mid, Hs = far ? HOSE_F : HOSE;
    st.limb(L, h, Kn, 2.6, 2, Hs, { bevel: 1.6, base: 0.58, contrast: 0.6 }); st.limb(L, Kn, A, 2, 1.6, Hs, { bevel: 1.4, base: 0.58, contrast: 0.6 });
    const q = P(A).map(R); L.rect(q[0] - 2, q[1], 7, 3, far ? CLOAK_F[2] : CLOAK[2]); L.rect(q[0] + 2, q[1], 3, 1, far ? CLOAK_F[3] : CLOAK[4]); L.px(q[0] + 5, q[1] - 1, far ? CLOAK_F[3] : CLOAK[3]); L.rect(q[0] - 1, q[1] - 2, 2, 2, GOLD[far ? 2 : 4]); L.px(q[0] - 1, q[1] - 2, GOLD[far ? 3 : 5]);
  };
  st.part((L) => leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: HOSE[0] });
  // ---- the cloak: to the thigh, patched, pocketed, a line of rune-stitch along its edge
  const tails = [[p.hip[0] - 9 + p.sway, p.hip[1] + 9], [p.hip[0] - 6 + p.sway * 0.6, p.hip[1] + 8]];
  st.part((L) => {
    const m = sculpt(L, [JT.at(15, -2.6), JT.at(14.4, 3.4), JT.at(8, 6), JT.at(0, 6.4), P([p.hip[0] + 6 + p.sway * 0.5, p.hip[1] + 8]), P([p.hip[0] + p.sway * 0.5, p.hip[1] + 10]), P(tails[1]), P(tails[0]), JT.at(0, -6.6), JT.at(8, -6.4), JT.at(13, -5)], CLOAK, { bevel: 3.2, base: 0.58, contrast: 0.66, dome: 0.08 });
    const put = (s, t, w, h, Rp) => { const q = JT.at(s, t).map(R); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m.a(q[0] + x, q[1] + y)) L.px(q[0] + x, q[1] + y, y === 0 ? Rp[4] : x === 0 || y === h - 1 ? Rp[1] : Rp[3]); };
    put(9, 0.4, 4, 4, PATCH); put(3, 2.4, 4, 5, BAGC); put(4, -4.6, 4, 4, G.linen); put(-3, -1.6, 4, 4, BAGC);   // pockets, every one a different cloth
    for (let i = 0; i < 9; i++) { const q = mix(JT.at(14, 3.2), P([p.hip[0] + 6 + p.sway * 0.5, p.hip[1] + 7]), i / 8).map(R); if (m.a(q[0], q[1]) && i % 3 !== 1) L.px(q[0], q[1], i % 3 ? LIT[2] : LIT[4]); }
    for (let i = 0; i < 6; i++) { const q = mix(P(tails[0]), P([p.hip[0] + 6 + p.sway * 0.5, p.hip[1] + 8]), i / 5).map(R); L.px(q[0], q[1] - 1, i & 1 ? LIT[2] : LIT[3]); }
    for (const [a, b] of [[P(tails[0]), JT.at(0, -6.6)], [JT.at(0, -6.6), JT.at(8, -6.4)], [JT.at(8, -6.4), JT.at(13, -5)]]) { const n = Math.ceil(hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k <= n; k++) { const q = mix(a, b, k / n).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], CLOAK[4]); else if (m.a(q[0] + 1, q[1])) L.px(q[0] + 1, q[1], CLOAK[4]); } }   // a lighter edge down his back, for dark rooms
  }, { sep: CLOAK[0] });
  // ---- the hood
  const N = add(wT(14.6, 2.2), [p.nod * 0.12, 0]);
  st.part((L) => st.stamp(L, HOODS[p.eyes], [4, 9], N), { sep: CLOAK[0] });
  // ---- the knife hand
  st.part((L) => {
    const J = arm(L, SN, TN, false), Jk = joint(J.at(1.6, 0), p.knife, 3); tube(L, [Jk.at(-2, 0), Jk.at(1, 0)], 1.8, BAGC, 3, { flat: true }); L.poly(Jk.pts([[1, -1.4], [8, -0.6], [10, 0.4], [1, 1.4]]), (x, y) => (Jk.st(x, y)[1] < 0 ? STEEL[6] : STEEL[4]));
    tipW = W(Jk.at(10, 0)); if (p.glint) { const t = Jk.at(9, 0).map(R); L.rect(t[0] - 2, t[1], 5, 1, EYE[4]); L.rect(t[0], t[1] - 2, 1, 5, EYE[4]); }
  }, { sep: CLOAK[0] });
  if (p.slash) st.under((L) => smear(L, p.slash.map(P), 5, [STEEL[2], STEEL[4], STEEL[5], STEEL[6]], { side: -1 }));
  if (f.live) st.hit(add(TN, [-2, 0]), add(tipW, [3, 0]), 6);
  if (p.dust) st.part((L) => { puff(L, P([-10, -1]), 5, j, DUSTC); puff(L, P([10, -1]), 4, j + 3, DUSTC); });
  st.aim(tipW);
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: tails[0], tailF: tails[1], hood: add(N, [-4, -5]), charms: add(TF, [0, 1]) } });
}
// the fold: he closes to a seam of light about his middle; v how far (1..3); the hood goes last, and comes last
function fold(d, v, hood) {
  const fr = d.F, im = fr.img.d ? fr.img : fr.img.img, w = im.w, h = im.h, cx = fr.ox - 1, hw = [99, 9, 5, 2][v], hy = fr.oy - 30;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!im.d[i]) continue; const up = y < hy, keepHood = up && hood === 'last', gone = up && hood === 'late';
    const lim = keepHood ? [99, 99, 9, 4][v] : hw, dx = Math.abs(x - cx);
    const c = im.d[i], eye = c === EYE[3] || c === EYE[4];   // strips of his coat and an eye stay in the folds: it is he who folds
    if (gone || (dx > lim && !(eye && dx <= lim + 2))) im.d[i] = 0; else if (dx === lim && !eye) im.d[i] = LIT[4]; else if (v > 1 && !eye && dx % 3 === 2) im.d[i] = LIT[2];
  }
  for (let y = fr.oy - 44; y < fr.oy - 2; y++) if (v > 1 || (y & 3) !== 3) { im.d[y * w + cx] = LIT[4]; if (v > 2) im.d[y * w + cx + 1] = LIT[3]; }
  return d;
}
// only the seam: a standing line of light, shorter as it closes (v 0 long .. 1 short), sparks off its ends
function seam(st, f, v) {
  const { P } = st, a = P([0, -4 - v * 12]).map(R), b = P([0, -46 + v * 12]).map(R);
  st.part((L) => { L.rect(a[0], b[1], 2, a[1] - b[1], LIT[4]); L.rect(a[0] - 1, b[1] + 4, 1, a[1] - b[1] - 8, LIT[2]); L.rect(a[0] + 2, b[1] + 5, 1, a[1] - b[1] - 10, LIT[2]); for (const [q, s] of [[a, 1], [b, -1]]) { L.px(q[0] - 2, q[1] + s * 2, LIT[3]); L.px(q[0] + 3, q[1] + s, LIT[3]); L.px(q[0], q[1] + s * 3, LIT[4]); } });
  const off = [0, -300]; return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: off, tailF: off, hood: off, charms: off } });
}
// fallen: the cloak in a small heap, its hood empty, his knife and a spill of what was in his pockets
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => { const q = P([x0 + w + 4, -1]); L.poly([add(q, [0, -1.4]), add(q, [8, -0.6]), add(q, [10, 0.4]), add(q, [0, 1.4])], STEEL[5]); for (const [x, c] of [[x0 - 5, GOLD[4]], [x0 - 9, PATCH[4]], [x0 + w + 16, GOLD[4]]]) { const r = P([x, -1]).map(R); L.rect(r[0], r[1] - 1, 2, 2, c); } });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.3, -h], [x0 + w * 0.6, -h * 0.8], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.3, 0], [x0 + w * 0.6, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, CLOAK, { folds: 3, depth: 0.36, base: 0.56 });
    for (const [u, Rp] of [[0.24, PATCH], [0.5, BAGC], [0.72, G.linen]]) { const q = P([x0 + w * u, -h * 0.5]).map(R); L.rect(q[0], q[1], 4, 3, Rp[3]); L.rect(q[0], q[1], 4, 1, Rp[4]); }
    for (let i = 0; i < 7; i++) { const q = P([x0 + 2 + i * (w / 7), -1]).map(R); L.px(q[0], q[1] - 1, i & 1 ? LIT[2] : LIT[3]); }
  }, { sep: CLOAK[0] });
  st.part((L) => st.stamp(L, HOODS[0], [4, 9], o.hood), { sep: CLOAK[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 6, f.j, DUSTC); puff(L, P([x0 + w + 8, -1]), 5, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: [x0 + 1, -3], tailF: [x0 + 4, -2], hood: add(o.hood, [-4, -4]), charms: [x0 + w * 0.5, -2] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 4.4;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 8; b.eyes = 2; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-2, -21 + b]; p.near = [8, 6 - b]; p.knife = 96 + T([0, 6, 14, 6, 0, -8, -14, -6], j); p.eyes = j === 6 ? 0 : 1; p.nod = T([0, 4, 8, 4, 0, -6, -10, -4], j); p.far = [5 + T([0, 1, 1, 0, 0, -1, -1, 0], j), 8]; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-2, -20 - b]; p.lean = 26; p.sway = -STEP[(j + 7) % 8]; p.feet = [STRIDE * STEP[j] * 0.8, LIFT[j], STRIDE * STEP[q] * 0.8, LIFT[q]]; p.near = [9 - STEP[j] * 2, 6]; p.far = [3 + STEP[j] * 2, 8]; p.knife = 100;
  } else if (name === 'attack') {   // the knife drawn back by his ear (held), a lunge off the back foot, and through
    p.near = T([[6, 2], [0, -4], [-3, -6], [-3.4, -6.2], [10, -1], [13.6, 1], [12, 3], [9, 6]], j); p.knife = T([110, 130, 120, 118, 92, 90, 96, 96], j); p.lean = T([18, 12, 8, 7, 30, 34, 26, 18], j); p.glint = j === 2 || j === 3;
    p.hip = [-2 + T([0, -2, -3, -3, 3, 5, 3, 0], j), -21 + T([0, 0, 1, 1, 2, 2, 1, 0], j)]; p.feet = [5 + T([0, 0, 0, 0, 5, 7, 5, 0], j), 0, -6, 0]; p.eyes = j >= 1 && j <= 5 ? 2 : 1; p.sway = T([0, 1, 2, 2, -3, -4, -2, 0], j);
    if (j === 4) p.slash = [[2, -30], [10, -31], [18, -31], [26, -30]];
  } else if (name === 'feint') {   // the knife tossed and caught point-down, a deeper crouch, the eyes wide: he is coming round behind
    p.near = T([[7, 2], [6, -4], [6, -7], [6, -7.4], [7, -3]], j); p.knife = T([60, 10, -20, -22, 20], j); p.glint = j >= 1 && j <= 3; p.hip = [-2, -21 + T([0, 2, 4, 4, 3], j)]; p.lean = T([18, 24, 30, 30, 26], j); p.eyes = 2; p.feet = [6, 0, -7, 0];
  } else if (name === 'fold') { p.near = [4, 2]; p.far = [2, 3]; p.knife = 150; p.lean = 12; p.eyes = 2; p.feet = [3, 0, -4, 0]; }
  else if (name === 'hurt') {
    p.hip = [-2 - T([1, 3, 3, 2, 0], j), -21]; p.lean = 18 - T([12, 26, 20, 10, 2], j); p.nod = -T([6, 14, 10, 4, 0], j); p.near = T([[8, -4], [3, -10], [6, -7], [8, 2], [8, 6]], j); p.far = T([[2, -6], [-2, -9], [1, -6], [4, 4], [5, 8]], j); p.eyes = 2; p.knife = T([140, 190, 170, 120, 100], j); p.feet = [5 - T([0, 4, 4, 2, 0], j), T([0, 3, 0, 0, 0], j), -6 - T([0, 2, 2, 1, 0], j), 0]; p.sway = -T([1, 3, 2, 1, 0], j);
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.hip = T([[-5, -21], [-6, -20], [-6, -15], [-6, -10], [-5, -7]], j); p.lean = T([-10, -18, -34, -54, -72], j); p.near = T([[6, -9], [8, -7], [9, -4], [8, -1], [6, 1]], j); p.far = T([[2, -9], [0, -8], [-2, -6], [-3, -3], [-3, -1]], j); p.knife = T([160, 190, 220, 240, 250], j);
    p.feet = T([[5, 0, -6, 0], [6, 0, -4, 0], [9, 0, 2, 0], [11, 0, 5, 0], [13, 0, 8, 0]], j);
  } else if (name === 'jump') { p.hip = [-2, T([-16, -24, -22], j)]; p.lean = T([30, 10, 20], j); p.feet = T([[6, 0, -7, 0], [3, 6, -2, 3], [7, 3, -6, 7]], j); p.near = T([[8, 6], [9, 0], [7, -7]], j); p.far = T([[5, 8], [3, 0], [1, -6]], j); p.eyes = 2; p.sway = T([0, 2, -3], j); }
  else if (name === 'land') { p.hip = [-2, T([-15, -19], j)]; p.lean = T([32, 24], j); p.feet = [7, 0, -8, 0]; p.eyes = 0; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const folded = (st, f, k, hood) => (k === 0 ? key(st, { ...f, name: 'fold' }) : k < 4 ? fold(key(st, { ...f, name: 'fold' }), k, hood) : seam(st, f, k - 4));
const HEAPS = [[26, 11, { dust: 1, hood: [16, -6] }], [30, 8, { hood: [18, -1] }], [28, 9, { hood: [18, 0] }], [28, 9, { hood: [18, 0] }], [28, 9, { hood: [18, 0] }]];

// a dim copy of a key: every colour brought onto three pale tones by its lightness, the outline kept
function pale(d, T) { const im = d.F.img.d ? d.F.img : d.F.img.img; for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (!c || c === INK) continue; const l = ((c & 255) * 3 + ((c >> 8) & 255) * 6 + ((c >> 16) & 255)) / 10; im.d[i] = T[l < 70 ? 0 : l < 135 ? 1 : 2]; } return d; }
// the pop his decoy goes with: a burst of loose stitches
function pop(v) { const im = new Img(40, 40); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28 + v * 0.4, r0 = 3 + v * 5, r1 = r0 + 4 + (i & 1) * 3; im.line(R(20 + Math.cos(a) * r0), R(20 + Math.sin(a) * r0), R(20 + Math.cos(a) * r1), R(20 + Math.sin(a) * r1), i & 1 ? LIT[3] : LIT[4]); if (v < 2) im.px(R(20 + Math.cos(a + 0.3) * (r1 + 3)), R(20 + Math.sin(a + 0.3) * (r1 + 3)), CLOAK[3]); } im.outline(INK); return { img: im, ox: 20, oy: 20 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 6, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      back: clip(K, 'back', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      attack: clip(K, 'attack', 8, [3, 3, 5, 5, 3, 4, 5, 5], key, { live: [4, 5] }),
      feint: clip(K, 'feint', 5, [3, 4, 7, 7, 4], key),
      out: clip(K, 'out', 6, [3, 3, 3, 3, 3, 3], (st, f) => folded(st, f, f.j, 'last')),
      in: clip(K, 'in', 6, [3, 3, 3, 3, 3, 4], (st, f) => folded(st, f, 5 - f.j, 'late')),
      decoy: clip(K, 'decoy', 1, 8, (st, f) => pale(key(st, { ...f, name: 'idle', j: 0 }), [CLOAK[1], CLOAK[2], CLOAK[4]])),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { pop: [0, 1, 2].map(pop) },
  };
}
