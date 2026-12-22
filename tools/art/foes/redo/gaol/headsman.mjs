// The Headsman (the Gaol), remade from scratch. A huge slab of a man: a black leather hood with two eye-slits, a bare
// scarred trunk gone to belly, forearms like hams, a butcher's apron stiff with blood, dark breeches and heavy boots,
// a basket at his belt, and the bearded execution axe on its long worn haft. He faces right, soles on y = 0. The
// hood's tail and the apron's strings are cloth the game hangs on him (src/foes/redo/headsman.js). The axe is drawn
// in a frame of its own (never turned as a picture), and the blow is where its head is drawn.
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 9, h: 64 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, HOOD = G.black.slice(0, 6), APRON = G.apron, BREECH = D.hemp, BOOT = G.hide, STEEL = G.steel, WOOD = ENV.wood, RED = G.motley, WICKER = G.mustard, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const SKIN_F = dim(SKIN, 2), BREECH_F = dim(BREECH, 2), BOOT_F = dim(BOOT, 2);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// the hood (pivot: the top of the neck): dark cloth, its point slumped, folds down it, a ragged edge lying on his shoulders, two holes; v the glint in them
const HOODS = [0, 1, 2].map((v) => grid(`
  ......kk.......
  .....kHKk......
  ....kHHKKkk....
  ...kHHKKKKKk...
  ..kHHKKfKKKKk..
  ..kHKKKfKKKKKk.
  .kHKKKKKfKKKKk.
  .kHKKKmmKKmmKk.
  .kKKKKmEKKmEKk.
  .kKKKKKKfKKKKk.
  .kKKfKKKKfKKKk.
  ..kKKfKKKKKKk..
  ..kKKKfKKKKKk..
  .kKKKKKKKKKKKk.
  kKKkKKKkKKKKkKk
  kk..kk...kk..kk`, { k: HOOD[1], K: HOOD[3], H: HOOD[5], f: HOOD[2], m: HOOD[0], E: [HOOD[0], SKIN[4], SKIN[5]][v] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// the axe in its own frame (s along the haft from the grip, t across): a long worn haft, a bearded head on side sd
function axe(L, J, sd) {
  tube(L, [J.at(-12, 0), J.at(10, 0.4), J.at(38, 0)], [2, 2.2, 2.2], WOOD, 3); for (const s of [-10, 4, 18]) tube(L, [J.at(s, -2.2), J.at(s, 2.2)], 1.4, WOOD, 1, { flat: true });
  sculpt(L, J.pts([[28, -1.6 * sd], [30, -5.4 * sd], [35, -5.4 * sd], [37, -1.6 * sd]]), STEEL, { bevel: 1.2, base: 0.5, contrast: 0.5 });
  const m = sculpt(L, J.pts([[26, 1.6 * sd], [27, 8 * sd], [21, 15 * sd], [24, 19 * sd], [33, 20 * sd], [41, 15 * sd], [42, 7 * sd], [38, 1.6 * sd]]), STEEL, { bevel: 2.4, base: 0.5, contrast: 0.7 });
  const e = [[21, 15], [24, 19], [33, 20], [41, 15]].map(([s, t]) => J.at(s, t * sd)); for (let i = 0; i + 1 < e.length; i++) L.line(R(e[i][0]), R(e[i][1]), R(e[i + 1][0]), R(e[i + 1][1]), STEEL[6]);
  for (const [s, t] of [[30, 12], [34, 15]]) { const q = J.at(s, t * sd).map(R); if (m.a(q[0], q[1])) { L.rect(q[0], q[1], 2, 2, RED[2]); L.px(q[0], q[1] + 2, RED[1]); } }   // old blood on the cheek of it
  return [J.at(31, 12 * sd), J.at(31, 19 * sd)];
}

const base = () => ({ hip: [-1, -34], lean: 8, nod: 0, near: [5, 12], ax: 206, sd: -1, far: null, eyes: 1, sway: 0, feet: [8, 0, -6, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(21.6, 4.6), SF = wT(24.6, -3), TN = add(SN, p.near);
  const JA = joint(P(TN), p.ax, 2), far0 = W(JA.at(12, 0)), TF = p.far ? add(SF, p.far) : hypot(far0[0] - SF[0], far0[1] - SF[1]) < 23 ? far0 : add(SF, [6, 14]);
  let headW = TN, edgeW = TN;
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 12, 12, 1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, S, el, 4.6, 3.8, Sk, { belly: 0.28, at: 0.34, bevel: 2.6, base: 0.58, contrast: 0.64 }); st.limb(L, el, T, 4.2, 3, Sk, { belly: 0.3, at: 0.26, bevel: 2.4, base: 0.58, contrast: 0.64 });
    const J = joint(P(T), angOf(P(el), P(T)), 5); L.poly(J.pts([[-4, -3.2], [-1.4, -3.4], [-1.4, 3.4], [-4, 3.2]]), far ? BOOT_F[2] : BOOT[2]);   // a leather wrist-strap
    sculpt(L, J.pts([[-1.4, -2.8], [3, -3.2], [4.6, 0], [3, 3.2], [-1.4, 2.8]]), Sk, { bevel: 1.4, base: 0.64, contrast: 0.5 }); for (const t of [-1.8, 0, 1.8]) { const q = J.at(3.6, t).map(R); L.px(q[0], q[1], Sk[5]); }
    if (!far) { const a = mix(P(S), P(el), 0.4), b = mix(P(S), P(el), 0.7); L.line(R(a[0] - 2), R(a[1] - 1), R(b[0] + 1), R(b[1] + 1), SKIN[1]); }   // a scar
  };
  const axeBack = p.ax > 180 && p.ax < 330;   // (over his shoulder or dragged behind: drawn behind him)
  const drawAxe = (L) => { const r = axe(L, JA, p.sd); headW = W(r[0]); edgeW = W(r[1]); };
  if (axeBack) st.part(drawAxe, { sep: STEEL[0] });
  st.part((L) => arm(L, SF, TF, true));
  // ---- his legs: breeches, heavy boots
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -7 - up], Kn = ikp(h, A, 14.5, 14.5, -1).mid, Br = far ? BREECH_F : BREECH, Bt = far ? BOOT_F : BOOT;
    st.limb(L, h, Kn, 6.4, 5, Br, { belly: 0.2, bevel: 3, base: 0.52, contrast: 0.6 }); st.limb(L, Kn, add(A, [0, -2]), 4.8, 3.8, Br, { belly: 0.3, at: 0.3, bevel: 2.4, base: 0.52, contrast: 0.6 });
    const q = P(A); sculpt(L, [add(q, [-3.6, -3]), add(q, [3.6, -3.4]), add(q, [4.4, 1]), add(q, [8, 2.6 - up * 0.3]), add(q, [9, 5]), add(q, [7.6, 7]), add(q, [-3, 7]), add(q, [-4.4, 4])], Bt, { bevel: 2, base: 0.56, contrast: 0.6 }); L.rect(R(q[0] - 3), R(q[1] - 3), 7, 2, Bt[4]);
  };
  st.part((L) => leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [-1, 1]), p.feet[0], p.feet[1], false), { sep: BREECH[0] });
  // ---- the trunk: a barrel chest gone to belly, scars across it; the belt, the basket behind his hip
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -7], [8, -8.6], [18, -9.2], [25, -7.6], [28.4, -2], [27, 5], [22, 9.4], [14, 13.4], [5, 13], [-1, 10], [0, 6]]), SKIN, { bevel: 5, base: 0.56, contrast: 0.66, dome: 0.1 });
    L.poly(JT.pts([[2, -8.2], [10, -9], [20, -9.2], [26, -7.4], [27.6, -2.6], [20, -0.6], [9, -1.4], [2, -2.6]]), (x, y) => (m.a(x, y) ? ((x + y) & 1 || JT.st(x, y)[1] < -5 ? SKIN_F[3] : SKIN_F[4]) : 0));
    for (const [s0, t0, s1, t1] of [[22, -7, 17, -3], [15, -8, 11, -5], [9, -8.6, 5, -6]]) { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); if (m.a(a[0], a[1]) && m.a(b[0], b[1])) { L.line(a[0], a[1], b[0], b[1], SKIN[1]); L.line(a[0], a[1] - 1, b[0], b[1] - 1, SKIN[5]); } }
    const bk = JT.at(4, -9.6).map(R); L.rect(bk[0] - 3, bk[1], 6, 7, WICKER[1]); for (let y = 1; y < 7; y += 2) L.rect(bk[0] - 3, bk[1] + y, 6, 1, WICKER[0]); L.rect(bk[0] - 4, bk[1] - 1, 8, 2, WICKER[2]);
    L.poly(JT.pts([[1, -8.4], [4.4, -9], [4, 11], [0.6, 10.6]]), (x, y) => (JT.st(x, y)[0] > 2.8 ? BOOT[4] : BOOT[2]));
  }, { sep: SKIN[0] });
  // ---- the apron: thick hide from the breast to the shin, stiff and dark with what has run down it
  const strings = wT(4, -8.6);
  st.part((L) => {
    const lo = [P([p.hip[0] + 15 + p.sway * 0.4, p.hip[1] + 16]), P([p.hip[0] + 12 + p.sway * 0.4, p.hip[1] + 22]), P([p.hip[0] + 3 + p.sway * 0.4, p.hip[1] + 23])];
    const m = sculpt(L, [JT.at(21, 5.4), JT.at(20, 9.6), JT.at(13, 13.8), JT.at(4, 13.4), lo[0], lo[1], lo[2], JT.at(3, 3)], APRON, { bevel: 2.6, base: 0.6, contrast: 0.6 });
    for (const [s, t, w, h] of [[16, 7, 3, 9], [9, 8, 3, 12], [14, 10, 2, 6], [2, 8, 3, 10]]) { const q = JT.at(s, t).map(R); for (let y = 0; y < h; y++) for (let x = 0; x < w - (y > h - 4 ? 1 : 0) - (y > h - 2 ? 1 : 0); x++) if (m.a(q[0] + x, q[1] + y)) L.px(q[0] + x, q[1] + y, y < 3 ? RED[2] : RED[1]); }
    const a = JT.at(27, 3), b = JT.at(21, 6.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), APRON[1]); L.line(R(a[0]) + 1, R(a[1]), R(b[0]) + 1, R(b[1]), APRON[3]);
  }, { sep: APRON[0] });
  // ---- the hood on a bull neck
  const N = add(wT(29, 4), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(27, 1.6)), P(add(N, [0, -1]))], 4.4, SKIN, 2, { flat: true }); st.stamp(L, HOODS[p.eyes], [6, 13], N); }, { sep: HOOD[0] });
  // ---- the axe (when it is before him) and the near arm on it
  if (!axeBack) st.part(drawAxe, { sep: STEEL[0] });
  st.part((L) => { const c = P(SN); sculpt(L, [add(c, [-7, -3]), add(c, [-1, -7.4]), add(c, [5.4, -4]), add(c, [6.4, 3]), add(c, [0, 6.4]), add(c, [-7, 3.4])], SKIN, { bevel: 3, base: 0.66, contrast: 0.64 }); arm(L, SN, TN, false); }, { sep: SKIN[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 12, [STEEL[2], STEEL[4], STEEL[5], STEEL[6]], { side: p.arcSide || -1 }));
  if (p.sparks) st.part((L) => { const q = P([edgeW[0], -1]).map(R); for (let i = 0; i < 5; i++) { const dx = -3 - i * 3 - ((j + i) & 1) * 2, dy = -1 - ((i * 3 + j) % 5); L.rect(q[0] + dx, q[1] + dy, 2, 1, ENV.flame[i & 1 ? 3 : 4]); } L.rect(q[0] - 2, q[1] - 1, 3, 2, ENV.flame[5]); });
  if (f.live) { st.hit(headW, edgeW, 9); st.hit(mix(TN, headW, 0.6), headW, 7); }
  if (p.dust) st.part((L) => { puff(L, P([edgeW[0] - 7, -1]), 7, j, DUSTC); puff(L, P([edgeW[0] + 8, -1]), 6, j + 3, DUSTC); });
  st.aim(edgeW);
  return st.done({ anch: { hood: add(N, [-6, -6]), stringA: strings, stringB: add(strings, [1, 1]), ward: wT(16, 12) } });
}
// fallen: a great heap face down, the hood still on him, the axe under his hand
function heap(st, f, o) {
  const { P } = st, u = o.up;
  st.part((L) => axe(L, joint(P([6, -3]), 90, 2), 1), { sep: STEEL[0] });
  st.part((L) => {
    for (const x of [-34, -27]) { const q = P([x, -5]); sculpt(L, [add(q, [-8, -3]), add(q, [0, -4]), add(q, [1, -9]), add(q, [6, -9]), add(q, [6, 5]), add(q, [-8, 5])], BOOT, { bevel: 2, base: 0.56, contrast: 0.6 }); }
    sculpt(L, [[-26, -1], [-25, -9 - u], [-12, -11 - u], [-8, -1]].map(P), BREECH, { bevel: 3, base: 0.52, contrast: 0.6 });
    const m = sculpt(L, [[-12, -1], [-12, -13 - u], [-2, -17 - u], [10, -15 - u], [18, -9], [20, -1]].map(P), SKIN, { bevel: 5, base: 0.56, contrast: 0.66 });
    for (const [x0, x1] of [[-6, 0], [4, 10]]) { const a = P([x0, -14 - u]).map(R), b = P([x1, -10 - u]).map(R); if (m.a(a[0], a[1]) && m.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], SKIN[1]); }
    sculpt(L, [[-14, -1], [-13, -7], [-4, -8], [-2, -1]].map(P), APRON, { bevel: 2, base: 0.6, contrast: 0.6 });
    st.limb(L, [14, -8], [22, -3], 4.2, 3, SKIN, { belly: 0.3, bevel: 2.4, base: 0.58, contrast: 0.64 });
  }, { sep: SKIN[0] });
  st.part((L) => st.stamp(L, HOODS[0], [6, 13], [22, -3 - u]), { sep: HOOD[0] });
  if (o.dust) st.part((L) => { puff(L, P([-38, -1]), 8, f.j, DUSTC); puff(L, P([34, -1]), 7, f.j + 4, DUSTC); });
  return st.done({ anch: { hood: [18, -8], stringA: [-10, -3], stringB: [-8, -3], ward: [0, -8] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 2.6;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 4; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -34 + b]; p.near = [5, 12 - b]; p.ax = 206 + T([0, 0, 1, 2, 2, 1, 0, 0], j); p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 2, 4, 2, 0, -2, -4, -2], j); }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1 + b, -34 - Math.abs(b)]; p.lean = 12; p.sway = -STEP[(j + 7) % 8]; p.feet = [STRIDE * STEP[j], LIFT[j], -1 + STRIDE * STEP[q], LIFT[q]]; p.near = [5, 12]; p.ax = 206 + b * 2; }
  else if (name === 'chop') {   // off his shoulder and up over his head (held), and down to the floor with the whole of him
    p.ax = T([206, 196, 182, 172, 170, 130, 62, 30, 30, 70, 150, 206], j); p.near = T([[5, 12], [4, 4], [3, -6], [2, -11], [2, -11.6], [9, -8], [17, 6], [18, 18], [18, 18], [14, 14], [8, 12], [5, 12]], j); p.sd = j >= 5 && j <= 9 ? 1 : -1;
    p.lean = T([8, 4, 0, -4, -5, 8, 26, 36, 36, 26, 14, 8], j); p.nod = T([0, -4, -8, -10, -10, 0, 12, 14, 14, 8, 2, 0], j); p.eyes = j >= 2 && j <= 8 ? 2 : 1; p.hip = [-1 + T([0, -1, -2, -3, -3, 0, 4, 5, 5, 3, 1, 0], j), -34 + T([0, 0, 0, -1, -1, 0, 3, 5, 5, 3, 1, 0], j)]; p.feet = [6 + T([0, 0, 0, 0, 0, 2, 6, 6, 6, 4, 0, 0], j), 0, -6, 0];
    if (j === 6) p.arc = [[2, -92], [22, -86], [36, -66], [40, -42]]; if (j === 7) { p.arc = [[40, -42], [44, -28], [44, -14], [42, -2]]; p.dust = 1; }
  } else if (name === 'drag') {   // the head let down to the floor behind him and dragged on, sparking (held); then up through him in front
    p.ax = T([206, 250, 300, 322, 324, 340, 10, 60, 150, 172, 190, 200, 206], j); p.near = T([[5, 12], [0, 14], [-6, 16], [-8, 17], [-8, 17], [-2, 18], [6, 18], [15, 8], [10, -10], [6, -10], [5, 0], [5, 8], [5, 12]], j); p.sd = j >= 2 && j <= 9 ? 1 : -1;
    p.lean = T([8, 12, 18, 22, 22, 26, 28, 14, -4, -6, 0, 6, 8], j); p.nod = T([0, 4, 8, 10, 10, 12, 12, 0, -10, -10, -4, 0, 0], j); p.eyes = j >= 2 && j <= 9 ? 2 : 1; p.sparks = j >= 3 && j <= 6;
    p.hip = [-1 + T([0, -1, -2, -2, -2, 2, 6, 8, 8, 6, 3, 1, 0], j), -34 + T([0, 1, 3, 4, 4, 4, 3, 0, -1, -1, 0, 0, 0], j)]; p.feet = [6 + T([0, 0, 0, 0, 0, 4, 8, 10, 10, 8, 4, 0, 0], j), 0, -6 + T([0, 0, 0, 0, 0, 0, 3, 6, 6, 6, 4, 0, 0], j), 0];
    if (j === 7) p.arc = [[20, -4], [34, -14], [42, -30], [44, -46]]; if (j === 8) { p.arc = [[44, -46], [40, -66], [28, -82], [12, -90]]; }
  } else if (name === 'guard') {   // the great head turned flat across his breast; then the shove
    p.ax = T([200, 176, 172, 172, 172, 172, 150, 160, 206], j); p.near = T([[7, 10], [11, 16], [12, 17], [12, 17], [12, 17], [12, 17], [20, 12], [14, 14], [5, 12]], j); p.sd = -1; p.far = j >= 1 && j <= 7 ? T([0, [10, -2], [11, -2], [11, -2], [11, -2], [11, -2], [18, -4], [12, -2]], j) : null;
    p.lean = T([8, 4, 2, 2, 2, 2, 22, 14, 8], j); p.eyes = j >= 1 && j <= 7 ? 2 : 1; p.hip = [-1 + T([0, -1, -2, -2, -2, -2, 5, 3, 0], j), -34 + T([0, 1, 2, 2, 2, 2, 1, 0, 0], j)]; p.feet = [6 + (j === 6 || j === 7 ? 5 : 0), 0, -6, 0];
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 2, 2, 1, 0], j), -34]; p.lean = 8 - T([6, 14, 10, 5, 1], j); p.nod = -T([4, 10, 8, 4, 0], j); p.ax = 206 + T([6, 16, 12, 6, 0], j); p.near = T([[5, 10], [4, 7], [4, 8], [5, 11], [5, 12]], j); p.eyes = 2; p.feet = [6 - T([0, 3, 3, 1, 0], j), 0, -6 - T([0, 2, 2, 1, 0], j), 0]; }
  else if (name === 'death') { p.eyes = j < 3 ? 2 : 0; p.hip = T([[-2, -34], [-1, -32], [2, -26], [4, -18], [5, -12]], j); p.lean = T([-6, 6, 30, 58, 80], j); p.ax = T([214, 240, 280, 320, 350], j); p.near = T([[5, 10], [8, 14], [12, 16], [12, 16], [10, 12]], j); p.sd = 1; p.far = T([[4, -6], [8, 4], [10, 12], [10, 14], [8, 12]], j); p.feet = T([[6, 0, -6, 0], [5, 0, -9, 0], [2, 0, -14, 0], [-4, 0, -20, 0], [-10, 0, -26, 0]], j); p.dust = j === 4; }
  else if (name === 'jump') { p.hip = [-1, T([-27, -36, -34], j)]; p.lean = T([22, 4, 12], j); p.feet = T([[7, 0, -8, 0], [4, 5, -4, 2], [8, 3, -6, 6]], j); p.near = T([[6, 14], [5, 8], [5, 10]], j); p.ax = T([200, 214, 210], j); p.eyes = 2; }
  else if (name === 'land') { p.hip = [-1, T([-26, -30], j)]; p.lean = T([24, 14], j); p.feet = [8, 0, -9, 0]; p.near = [6, 14]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 4, dust: 1 }, { up: 1 }, { up: 0 }, { up: 0 }, { up: 0 }];
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      chop: clip(K, 'chop', 12, [3, 4, 5, 10, 10, 3, 3, 5, 6, 5, 5, 4], key, { live: [6, 7], ev: { 7: 'slam' } }),
      drag: clip(K, 'drag', 13, [3, 4, 5, 9, 9, 4, 4, 3, 4, 6, 6, 5, 4], key, { live: [7, 8] }),
      guard: clip(K, 'guard', 9, [3, 3, 8, 8, 8, 6, 4, 6, 5], key, { live: [6] }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
  };
}
