// The Hexer (the Coven), remade from scratch. A gaunt curse-layer stooped in a deep-cowled black robe: nothing in the
// cowl but a starved jaw and two hex-lights, a parchment stole written with curses, a rune band at the hem, long
// ink-stained fingers that draw in the air, and a staff that ends in a hand of glory, a green flame on every finger.
// He faces right, soles on y = 0. The stole's two ends, his hanging sleeve and the book of curses chained at his belt
// are cloth the game hangs on him (src/foes/redo/hexer.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, sin, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const ROBE = G.black.slice(0, 6), STOLE = D.parch, SKIN = D.skin, HEX = G.hex, WOOD = ENV.wood, IRON = ENV.iron, BOOT = G.hide, DUSTC = [ENV.bark[3], ENV.bark[4], G.black[4]];
const WINE = G.wine, BONE = D.bone, OX = D.hood, GOLDC = ENV.gold, SKIRT = dim(ROBE, 1), ROBE_F = dim(ROBE, 2), SKIN_F = dim(SKIN, 2), STOLE_F = dim(STOLE, 2), HAND = dim(D.skinR, 1);
const GLOW = new Set([HEX[3], HEX[4], HEX[5]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- grids
// what the cowl shows of him: m the dark, 2-4 a starved nose and jaw, e the hex-lights
const FACE = [0, 1, 2].map((v) => grid(`
  ..mmmm.
  .mmmmmm
  .mmEmEm
  .mm233.
  .mm2344
  .mm233.
  ..m2m3.
  ..m234.
  ...233.
  ....2..`, { m: ROBE[0], 2: SKIN[2], 3: SKIN[3], 4: SKIN[4], E: [ROBE[1], HEX[4], HEX[5]][v] }));
// the hand of glory on the staff's head (pivot: its wrist)
const GLORY = grid(`
  ..3.4.4..
  ..3.4.4.4
  .23.4.4.4
  .23.3.434
  .2333343.
  ..233343.
  3.23333..
  32233332.
  .2233332.
  ..23332..
  ..kkkkk..
  ...222...`, { 2: HAND[2], 3: HAND[3], 4: HAND[4], k: STOLE[3] });
const TIPS = [[2, 0], [4, 0], [6, 0], [8, 1], [0, 6]];
// the sigil he draws in the air, by how much of it is written
const SIG = `
  ...bcccb...
  ..c.....c..
  .c...c...c.
  b...ccc...b
  c..c.c.c..c
  c.ccccccc.c
  c..c.c.c..c
  b...ccc...b
  .c...c...c.
  ..c.....c..
  ...bcccb...`;
const SIGS = [0, 1, 2, 3].map((v) => grid(SIG.split('\n').map((r, i) => (v === 1 && (i < 4 || i > 8) ? r.replace(/[bc]/g, '.') : v === 2 && i > 7 ? r.replace(/[bc]/g, '.') : r)).join('\n'), { b: HEX[v > 2 ? 4 : 2], c: HEX[v > 2 ? 5 : v > 1 ? 4 : 3] }));
const BOLTS = [`
  ..................
  .a..a.....bccb....
  ..abbabbbbcdddcb..
  aabbbbbcccdddddcd.
  ..abbabbbbcdddcb..
  .a..a.....bccb....
  ..................`, `
  ..................
  ..a..a....bccb....
  .aabbbbbbbcdddcb..
  ..abbbbcccdddddcd.
  .aabbbbbbbcdddcb..
  ..a..a....bccb....
  ..................`, `
  ..................
  a..a..a...bccb....
  .abbabbbbbcdddcb..
  aabbbbbcccdddddcd.
  .abbabbbbbcdddcb..
  a..a..a...bccb....
  ..................`];

// ---------------------------------------------------------------- parts
function hexFlame(L, q, h, w, wob, Rp = HEX) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.8 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.28 * k], [x + w * k, y], [x + w * 0.5 * k, y + w * 0.6 * k], [x - w * 0.5 * k, y + w * 0.6 * k]], c);
  shape(1, Rp[2]); shape(0.74, Rp[3]); shape(0.46, Rp[4]); if (w > 3) L.rect(R(x - 1), R(y - h * 0.16), 2, 2, Rp[5]);
}
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 3 + ((hash(i, seed, 3) * 3.4) | 0); L.rect(x - (s >> 1), y - s, s + 1, s, Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); L.px(x - (s >> 1), y - 1, Rp[0]); }
}
// a long bony hand (frame px, the arm's rig angle), its finger ends black with ink
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.8], [3, -2.2], [4, 0], [3, 2.2], [-1, 1.8]]), S, { bevel: 1, base: 0.68, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-62, 6, 46], [-24, 7, 36], [12, 7, 30], [48, 6, 30]] : kind === 'point' ? [[-6, 9, 0], [34, 4, 80], [58, 4, 80]] : [[-20, 5, 70], [6, 5, 76], [30, 5, 80]];
  for (const [a0, l, bend] of fan) { const b = J.at(3.4, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(k1[0] - 0.5), R(k1[1] - 0.5), S[5]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), ROBE[0]); }
  return kind === 'point' ? add(J.at(3.4, -0.25), dir(J.a - 6), 10) : J.at(8, 0);
}
// runes along a band: small written marks, a few of them alight
function runes(L, a, b, n, lit, seed = 0) {
  for (let i = 0; i < n; i++) { const [x, y] = mix(a, b, (i + 0.5) / n).map(R), k = (i + seed) % 4, c = lit && (i + seed) % 3 === 0 ? HEX[5] : HEX[lit ? 3 : 2]; L.rect(x, y - 2, 1, 3, c); if (k === 0) L.px(x + 1, y - 2, c); else if (k === 1) { L.px(x + 1, y - 1, c); L.px(x - 1, y, c); } else if (k === 2) L.px(x - 1, y - 2, c); else L.px(x + 1, y, c); }
}
// the ward on the floor about his feet: v 1 its dead marks, 2 dim, 3 alight; back: the far half of the ring
function wardRing(L, P, v, j, back) {
  const c = v >= 3 ? HEX[4] : v === 2 ? HEX[3] : HEX[1], hi = v >= 3 ? HEX[5] : c;
  for (let x = -27; x <= 27; x++) { const yb = Math.sqrt(Math.max(0, 1 - (x / 27) ** 2)) * 4, q = P([x, -3.5 + (back ? -yb : yb)]); if (back ? Math.abs(x) % 5 !== 4 : Math.abs(x) % 6 !== 5) L.rect(R(q[0]), R(q[1]), 1, back ? 1 : 2, x % 7 === 0 ? hi : c); }
  if (back) return;
  for (const x of [-21, 15, 21]) { const q = P([x, -1]).map(R); L.rect(q[0], q[1] - 3, 1, 3, hi); L.px(q[0] + 1, q[1] - 3 + (((x + 16) / 8) % 3), hi); L.px(q[0] - 1, q[1] - 1, c); }
  if (v >= 3) for (const [x, h] of [[-26, 30], [-19, 18], [14, 14], [20, 24], [26, 34]]) { const q = P([x, -4]).map(R), hh = h + ((j + x) & 1 ? 4 : 0); L.rect(q[0], q[1] - hh, 2, hh, HEX[3]); L.rect(q[0], q[1] - hh + 4, 1, hh - 6, HEX[4]); L.rect(q[0], q[1] - hh, 2, 3, HEX[5]); }
}
function staff(L, J, foot, glow, j, dead) {
  tube(L, [J.at(foot, 0), J.at(foot + 20, 0.5), J.at(foot + 42, -0.4), J.at(foot + 56, 0)], [2.4, 2.6, 2.6, 3], WOOD, 3);
  tube(L, [J.at(foot, 0), J.at(foot + 3, 0)], 2.4, IRON, 3, { flat: true }); for (const s of [22, 23.5]) tube(L, [J.at(foot + s + 14, -2.4), J.at(foot + s + 14, 2.4)], 1.4, STOLE, 3, { flat: true });
  const top = J.at(foot + 56, 0);
  if (dead) { sculpt(L, J.pts([[foot + 55, -3], [foot + 61, -4], [foot + 68, -4.4], [foot + 68, -2], [foot + 63, -1], [foot + 68, 0.4], [foot + 68, 2.6], [foot + 62, 3.6], [foot + 55, 3]]), HAND, { bevel: 1.2, base: 0.6, contrast: 0.4 }); return; }
  const gx = R(top[0]) - 4, gy = R(top[1]) - 11; L.blit(GLORY, gx, gy);
  TIPS.forEach(([tx, ty], i) => {   // a flame on every finger
    const x = gx + tx, y = gy + ty - 1, f = (j + i * 3) & 3; if (!glow) { L.px(x, y, ROBE[1]); return; }
    L.px(x, y, HEX[5]); L.px(x, y - 1, HEX[4]); L.px(x + (f === 1 ? 1 : f === 3 ? -1 : 0), y - 2, HEX[3]);
    if (glow > 1) { L.px(x, y - 2, HEX[4]); L.px(x + (f & 1 ? 1 : -1), y - 3, HEX[3]); } if (glow > 2) { L.rect(x, y - 3, 1, 2, HEX[5]); L.px(x + (f > 1 ? 1 : -1), y - 4, HEX[4]); L.px(x, y - 5, HEX[3]); }
  });
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-2, -31], lean: 12, nod: 14, grip: [15, -36], tip: [16, 0], near: [7, 13], nk: 'curl', glow: 1, eyes: 1, sway: 0, toes: [3, 0, -5, 0], d: 0, sig: 0, line: 0, ring: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20, 3), SF = wT(20.5, 5);
  if (p.ring) st.under((L) => wardRing(L, P, p.ring, j, true));
  // ---- the staff and the far arm that holds it
  const free = p.staffFree, tip = free ? free.tip : add(p.tip, [8, 0]), grip = free ? add(tip, dir(free.a), 34) : add(p.grip, [7, -7]), JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 10, 10, 1).mid, Rb = far ? ROBE_F : ROBE, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.7, 1.4, Sk, { bevel: 1.1, base: 0.62, contrast: 0.5 });
    st.limb(L, S, mix(S, el, 1.05), 3.2, 3, Rb, { belly: 0.08, bevel: 2.2, base: 0.52, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.72)), Jv = joint(A, angOf(A, B), 3), n = hypot(B[0] - A[0], B[1] - A[1]);   // the sleeve's bell, deep under the wrist
    const m = sculpt(L, Jv.pts([[-2, -3], [n * 0.5, -3.2], [n, -3.4], [n + 1, 0], [n, 5.6], [n * 0.5, 4.6], [-2, 3]]), Rb, { bevel: 2, base: 0.64, contrast: 0.6 });
    if (!far) { const a = Jv.at(n - 1.4, -3), b = Jv.at(n - 1.4, 5); L.line(a[0], a[1], b[0], b[1], HEX[2]); for (const t of [-1, 3]) { const q = Jv.at(n - 1.4, t); if (m.a(R(q[0]), R(q[1]))) L.px(R(q[0]), R(q[1]), HEX[4]); } }
    return { tipPx: hand(L, P(T), angOf(P(el), P(T)), kind, Sk), wrist: W(Jv.at(n, 5)) };
  };
  st.part((L) => { staff(L, JS, foot, p.glow, j, p.dead); if (!free) arm(L, SF, grip, 'curl', true); }, { sep: WOOD[0] });
  // ---- the robe: a skirt in long folds to the floor, a rune band at its hem; his toes under it
  const toe = (L, x, up, B) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 3, 6, 3, B[2]); L.rect(q[0] + 1, q[1] - 3, 4, 1, B[4]); L.rect(q[0] - 1, q[1] - 1, 7, 1, B[0]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], BOOT_F()); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], BOOT); });
  st.part((L) => {
    const top = [JT.at(2, -7.6), JT.at(1, -2.5), JT.at(1, 2.5), JT.at(2, 7.6)], hu = p.hemUp || 0, hem = [[-13 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [9 + p.d + p.sway, -2 - hu * 0.4]].map(P);
    drape(L, top, hem, SKIRT, { folds: 5, depth: 0.36, base: 0.5, lean: 0.14, trim: dim(WINE, 1), trimW: 5, phase: p.sway * 0.2 });
    runes(L, add(hem[0], [3, -2]), add(hem[3], [-3, -1]), 5, p.ring >= 2 || p.glow > 2, 1);
    if (p.knee) { const q = P([p.knee[0], -17]), lit = p.knee[1]; sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.4, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], lit ? ROBE : SKIRT, { bevel: 2, base: lit ? 0.72 : 0.66, contrast: 0.5 }); }   // a knee through the cloth
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], BOOT);
    // the book of curses on its chain at his hip, a tooth and a phial on the belt
    const bk = [JT.at(2, -6)[0] - (p.sway || 0), JT.at(2, -6)[1]].map(R); L.rect(bk[0], bk[1], 1, 4, IRON[4]); L.rect(bk[0] - 3, bk[1] + 4, 7, 9, OX[3]); L.rect(bk[0] - 3, bk[1] + 4, 2, 9, OX[1]); L.rect(bk[0] - 1, bk[1] + 4, 5, 1, OX[5]); L.rect(bk[0] + 3, bk[1] + 5, 1, 7, STOLE[4]); L.rect(bk[0], bk[1] + 7, 2, 2, GOLDC[4]); L.rect(bk[0] - 3, bk[1] + 12, 7, 1, OX[0]);
    const c1 = JT.at(2.4, -1.5).map(R); L.rect(c1[0], c1[1] + 1, 1, 3, STOLE[2]); L.rect(c1[0] - 1, c1[1] + 4, 2, 3, BONE[4]); L.px(c1[0], c1[1] + 7, BONE[3]);
    const c2 = JT.at(2.4, 1).map(R); L.rect(c2[0], c2[1] + 1, 1, 2, STOLE[2]); L.rect(c2[0] - 1, c2[1] + 3, 2, 3, HEX[3]); L.px(c2[0] - 1, c2[1] + 3, HEX[5]);
  }, { sep: ROBE[0] });
  let cowl = null;
  st.part((L) => {
    sculpt(L, JT.pts([[0, -7.6], [8, -8], [16, -7.4], [21, -5.4], [24, -1], [23, 4], [18, 6.4], [10, 7], [0, 7.6], [-1, 0]]), ROBE, { bevel: 4, base: 0.62, contrast: 0.62 });
    const b0 = JT.at(3, -7), b1 = JT.at(2.4, 7); L.line(b0[0], b0[1], b1[0], b1[1], STOLE[1]); L.line(b0[0], b0[1] + 1, b1[0], b1[1] + 1, STOLE[3]);   // a cord for a belt
    // a short mantle of dark wine over his shoulders, its hem sewn with teeth
    sculpt(L, JT.pts([[24, -2], [23.6, 4.6], [19, 7.8], [14.4, 8.4], [13.4, 3], [13.8, -3], [14.6, -8.8], [20, -7.4]]), WINE, { bevel: 2.4, base: 0.56, contrast: 0.6 });
    for (const t of [-7.4, -4.6, -1.8, 1, 3.8, 6.6]) { const q = JT.at(13 + (t < -3 ? 0.9 : 0), t).map(R); L.rect(q[0], q[1], 2, 1, BONE[4]); L.px(q[0], q[1] + 1, BONE[3]); }
    // the stole down his chest, written with curses
    tube(L, [JT.at(22, 0.6), JT.at(12, 2.4), JT.at(2.4, 2.6)], 1.6, STOLE_F, 2, { flat: true });
    tube(L, [JT.at(23, 4), JT.at(13, 6), JT.at(2.4, 6)], [3, 3.4, 3.4], STOLE, 3, { flat: true });
    for (const s of [6, 10, 14, 18]) { const q = JT.at(s, 5.4 + (s > 12 ? -0.4 * (s - 12) * 0.5 : 0)); L.rect(R(q[0] - 1), R(q[1] - 0.5), 2, 1, s === 10 ? HEX[3] : ROBE[1]); }
  }, { sep: ROBE[0] });
  // ---- the cowl: deep, its point fallen back; in it the jaw and the two lights
  const C = add(wT(28, 5), p.head || [0, 0]), JC = joint(P(C), 180 - p.nod, 3);
  st.part((L) => {
    cowl = sculpt(L, JC.pts([[-5, -9], [3, -10.5], [8, -12.4], [11, -8], [12.6, -1], [10.6, 5], [5.6, 8.6], [-1, 7.6], [-6, 4.6], [-8.4, -2], [-7.4, -7]]), ROBE, { bevel: 3.6, base: 0.66, contrast: 0.7, dome: 0.1 });
    L.poly(JC.pts([[6.4, 2], [4.4, 7], [-1, 6.6], [-5, 3.6], [-3, 0.6], [2, -0.4]]), ROBE[0]);
    const a = JC.at(10.2, 4.6), b = JC.at(5.6, 8), c = JC.at(-0.6, 7.2); L.line(a[0], a[1], b[0], b[1], ROBE[5]); L.line(b[0], b[1], c[0], c[1], WINE[3]);   // the cowl's lip, catching the light
    st.stamp(L, FACE[p.eyes], [3, 5], add(C, [3.4, 0.4]));
    for (const [s, t] of [[9, -4], [6.4, -8.4]]) { const q = JC.at(s, t); L.px(R(q[0]), R(q[1]), ROBE[1]); }
  }, { sep: ROBE[0] });
  // ---- the near arm: the hand that writes
  const TN = add(SN, p.near); let ft = null, wrist = TN;
  st.part((L) => { const r = arm(L, SN, TN, p.nk, false); ft = W(r.tipPx); wrist = r.wrist; }, { sep: ROBE[0] });
  // ---- what he writes: the sigil in the air, the line of the bolt, the ward about his feet
  if (p.sig) st.part((L) => st.stamp(L, SIGS[p.sig], [5, 5], add(ft, p.sigAt || [5, -3])));
  if (p.line) st.part((L) => { const a = P(add(SN, [14, -0.6])).map(R), n = R(p.line); L.rect(a[0], a[1] - 1, n, 3, HEX[3]); L.rect(a[0] + 1, a[1], n, 1, HEX[5]); for (let x = 3; x < n; x += 7) { L.rect(a[0] + x, a[1] - 3, 1, 2, HEX[4]); L.rect(a[0] + x + 3, a[1] + 2, 1, 2, HEX[4]); } });
  if (p.flash) st.part((L) => { const q = P(ft).map(R); for (const [dx, dy, n] of [[1, 0, 9], [0, -1, 5], [0, 1, 5], [1, -1, 4], [1, 1, 4]]) for (let i = 2; i < n; i++) L.px(q[0] + dx * i, q[1] + dy * i, i < 4 ? HEX[5] : HEX[4]); });
  if (p.ring) st.part((L) => wardRing(L, P, p.ring, j, false));
  if (p.dust) st.part((L) => { puff(L, P(add(tip, [-6, -1])), 6, j, DUSTC); puff(L, P(add(tip, [7, -1])), 5, j + 3, DUSTC); });
  st.aim(p.sig || p.line || p.flash ? ft : W(JS.at(foot + 60, 0)));
  return st.done({ keep: (c) => GLOW.has(c), anch: { stoleN: wT(2.4, 6), stoleF: wT(2.4, 2.6), sleeve: wrist, ward: [0, -26] } });
}
const BOOT_F = () => dim(BOOT, 2);
// fallen: a heap of black robe, the cowl empty on the floor before it, a hand out of it, the staff across
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => staff(L, joint(P([-24, -2]), 92, 2), 0, 0, 0, true), { sep: WOOD[0] });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.22, -h], [x0 + w * 0.5, -h * 0.84], [x0 + w * 0.76, -h * 0.7], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, ROBE, { folds: 4, depth: 0.4, base: 0.6, trim: dim(HEX, 3), trimW: 3 });
    runes(L, add(hem[0], [3, -1]), add(hem[4], [-3, -1]), 6, false, 2);
    tube(L, [P([x0 + w * 0.3, -h * 0.8]), P([x0 + w * 0.42, -h * 0.4]), P([x0 + w * 0.36, -1])], 2, STOLE, 3, { flat: true });
  }, { sep: ROBE[0] });
  st.part((L) => {   // the cowl, fallen in
    const c = [x0 + w + 8, 0], m = sculpt(L, [[c[0] - 9, 0], [c[0] - 8, -4], [c[0] - 3, -6.4], [c[0] + 4, -5.4], [c[0] + 8, -2], [c[0] + 9, 0]].map(P), ROBE, { bevel: 2.4, base: 0.56, contrast: 0.66 });
    L.poly([[c[0] + 2, -1], [c[0] + 4, -4], [c[0] + 7.4, -2], [c[0] + 8, -0.4]].map(P), (x, y) => (m.a(x, y) ? ROBE[0] : 0));
    hand(L, P([x0 + w * 0.62, -1.6]), 98, 'claw', SKIN);
  }, { sep: ROBE[0] });
  if (o.soul) st.part((L) => hexFlame(L, P([x0 + w * 0.4, -h - 4 - o.soul * 9]), [0, 12, 12, 9, 5][o.soul], [0, 4, 3, 2.4, 1.6][o.soul], o.soul & 1 ? 2 : -2));
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 16, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { stoleN: [x0 + w * 0.36, -2], stoleF: [x0 + w * 0.3, -2], sleeve: [x0 + w * 0.6, -2], ward: [0, -8] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 7; b.nod = 10; return b; }   // the walk run backward, upright: he gives ground with his eyes on him
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-2, -31 + b]; p.lean = 12 + T([0, 0, 1, 2, 2, 1, 0, 0], j); p.nod = 14 + T([0, 0, 1, 2, 2, 1, 0, 0], j); p.near = [7 + T([0, 0, 0, 1, 1, 1, 0, 0], j), 13 - b]; p.nk = j === 5 || j === 6 ? 'claw' : 'curl'; p.grip = [15, -34 + b]; p.eyes = j === 7 ? 0 : 1; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-2, -31 - b]; p.lean = 16; p.nod = 18 + b; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1; p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null;
    p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]]; p.tip = [15 + STRIDE * STEP[q], -LIFT[q] * 1.6]; p.grip = [15 + STRIDE * STEP[q] * 0.3, -35 - b - LIFT[q]]; p.near = [6 - STEP[j], 13];
  } else if (name === 'cast') {
    p.near = T([[8, 10], [12, 3], [15.5, -6], [17, -9.6], [17.4, -10], [16.4, -3], [12, 9], [11, 11], [10, 12], [8, 13], [7, 13], [7, 13]], j); p.nk = j >= 1 && j <= 5 ? 'point' : j === 6 || j === 7 ? 'claw' : 'curl';
    p.sig = T([0, 1, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0], j); p.sigAt = j === 5 ? [6, 5] : j < 3 ? [5, -2] : [7, -3]; p.lean = T([12, 8, 3, -2, -3, 6, 21, 23, 19, 15, 13, 12], j); p.nod = T([14, 10, 6, 2, 2, 12, 26, 26, 22, 18, 15, 14], j);
    p.tip = T([[16, 0], [16, -2], [15, -6], [14, -8], [14, -8], [16, -5], [18, 0], [18, 0], [17, 0], [16, 0], [16, 0], [16, 0]], j); p.grip = T([[15, -34], [15, -36], [14, -40], [13, -42], [13, -42], [15, -39], [17, -32], [17, -32], [16, -33], [15, -34], [15, -34], [15, -34]], j);
    p.glow = T([1, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.dust = j === 6; p.hip = [-2 + T([0, -1, -1, -2, -2, 0, 1, 1, 0, 0, 0, 0], j), -31 + (j === 6 || j === 7 ? 2 : 0)];
  } else if (name === 'bolt') {
    p.near = T([[9, 8], [5, 5], [3, 2], [8, 1], [11, 0.6], [14.6, 0.2], [18, 0], [19, 2], [16, 5], [13, 8], [10, 10], [8, 12], [7, 13]], j); p.nk = j >= 2 && j <= 8 ? 'point' : 'curl';
    p.line = T([0, 0, 0, 6, 15, 25, 35, 0, 0, 0, 0, 0, 0], j); p.flash = j === 7; p.lean = T([12, 6, 2, 8, 12, 16, 20, 30, 28, 22, 16, 13, 12], j); p.nod = T([14, 10, 8, 14, 18, 22, 24, 30, 28, 22, 18, 15, 14], j);
    const hx = T([0, -1, -2, -1, 0, 1, 2, 4, 4, 3, 2, 1, 0], j); p.hip = [-2 + hx, -31 + T([0, 0, 0, 1, 1, 2, 2, 3, 3, 2, 1, 0, 0], j)]; p.tip = [16, 0]; p.grip = [15 + hx * 0.6, -34 + (j >= 3 && j <= 8 ? 1 : 0)];
    p.glow = j >= 3 && j <= 7 ? 3 : 1; p.eyes = j >= 2 && j <= 8 ? 2 : 1; p.toes = [3 + (j >= 6 && j <= 9 ? 4 : 0), 0, -5, 0];
  } else if (name === 'ward') {
    p.tip = j === 0 ? [14, -12] : [14, 0]; p.grip = j === 0 ? [13, -45] : [14, -33]; p.lean = T([4, 20, 9, 8, 8, 8, 8, 10, 12, 12], j); p.nod = T([8, 24, 22, 22, 22, 22, 22, 18, 16, 14], j);
    p.ring = T([0, 0, 2, 3, 3, 3, 3, 2, 1, 0], j); p.dust = j === 1; p.glow = T([2, 3, 3, 3, 3, 3, 3, 1, 0, 1], j); p.eyes = j >= 1 && j <= 6 ? 2 : 1;
    p.near = j >= 2 && j <= 7 ? [15, 1 + (j & 1)] : j === 1 ? [9, 6] : [7, 12]; p.nk = j >= 2 && j <= 7 ? 'claw' : 'curl'; p.hip = [-2, -31 + (j >= 1 && j <= 7 ? 1 : 0)];
  } else if (name === 'hurt') {
    p.hip = [-2 - T([1, 3, 3, 2, 0], j), -31]; p.lean = 12 - T([8, 20, 17, 9, 2], j); p.nod = 14 - T([6, 16, 12, 6, 0], j); p.near = T([[10, -4], [5, -13], [8, -9], [8, 4], [7, 11]], j); p.nk = j < 3 ? 'claw' : 'curl';
    p.grip = [15 - T([1, 4, 4, 2, 0], j), -34]; p.eyes = 2; p.glow = j < 3 ? 0 : 1; p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -5, 0]; p.sway = -T([1, 2, 2, 1, 0], j);
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : j < 4 ? 1 : 0; p.glow = j < 2 ? 1 : 0; p.nk = 'claw';
    p.hip = T([[-5, -31], [-5, -30], [-2, -21], [-1, -13], [0, -9]], j); p.lean = T([-8, -4, 24, 50, 76], j); p.nod = T([-2, 6, 26, 34, 40], j); p.d = T([0, 0, 3, 6, 8], j);
    p.near = T([[5, -13], [6, 5], [12, 12], [13, 12], [12, 8]], j); if (j < 2) { p.grip = T([[11, -34], [12, -33]], j); p.tip = [18, 0]; } else p.staffFree = { tip: [20, 0], a: T([0, 0, 158, 128, 102], j) };
  }
  if (name === 'jump') { p.hip = [-2, T([-25, -33, -31], j)]; p.lean = T([26, 4, 15], j); p.nod = T([24, 6, 18], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.tip = T([[16, 0], [14, -9], [15, -5]], j); p.grip = T([[15, -31], [14, -42], [14, -40]], j); p.near = T([[8, 12], [10, 6], [8, -5]], j); p.nk = j ? 'claw' : 'curl'; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-2, T([-24, -28], j)]; p.lean = T([28, 18], j); p.nod = T([26, 18], j); p.d = T([4, 2], j); p.grip = [15, T([-30, -33], j)]; p.near = T([[10, 13], [8, 13]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[34, 17, { dust: 1 }], [38, 13, { soul: 1 }], [36, 14, { soul: 2 }], [36, 14, { soul: 3 }], [36, 14, { soul: 4 }]];

// ---------------------------------------------------------------- his missiles: the sigil on the floor, the column out of it, the bolt
function sigil(v) {
  const im = new Img(34, 10), c = HEX[[2, 3, 4, 5][v]], d = HEX[[1, 2, 3, 4][v]];
  for (let x = -15; x <= 15; x++) { const yb = R(Math.sqrt(1 - (x / 15) ** 2) * 3); if ((x + v * 2 + 30) % 6 !== 5) { im.px(17 + x, 5 - yb, d); im.px(17 + x, 5 + yb, c); } }
  for (const [x, y, w, h] of [[16, 2, 2, 6], [12, 4, 10, 1], [13, 3, 1, 3], [20, 4, 1, 3], [9, 5, 2, 1], [23, 5, 2, 1]]) im.rect(x, y, w, h, v > 1 ? c : d);
  if (v === 3) for (const x of [6, 17, 28]) im.rect(x, 0, 1, 3, HEX[4]);
  im.outline(INK); return { img: im, ox: 17, oy: 8 };
}
function pillar(v) {
  const im = new Img(26, 70), h = [26, 52, 66, 64, 60][v], w = [5, 8, 10, 9, 4][v];
  hexFlame(im, [13, 66], h, w, [2, -2, 1, -1, 2][v]); if (v > 0 && v < 4) { hexFlame(im, [7, 67], h * 0.42, w * 0.5, -2); hexFlame(im, [19, 67], h * 0.5, w * 0.5, 2); }
  if (v === 4) for (let y = 12; y < 60; y += 9) im.rect(9, y, 8, 3, 0);
  im.outline(INK); return { img: im, ox: 13, oy: 67 };
}
export function bakeKind() {
  const bolts = BOLTS.map((px) => { const g = grid(px, { a: HEX[2], b: HEX[3], c: HEX[4], d: HEX[5] }), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox: 12, oy: 4 }; });
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 6: 'mark' } }),
      bolt: clip(K, 'bolt', 13, [3, 3, 4, 6, 6, 6, 6, 3, 4, 4, 4, 4, 4], key, { ev: { 3: 'line', 7: 'loose' } }),
      ward: clip(K, 'ward', 10, [3, 3, 5, 8, 8, 8, 8, 6, 5, 4], key),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { sigil: [0, 1, 2, 3].map(sigil), pillar: [0, 1, 2, 3, 4].map(pillar), bolt: bolts },
  };
}
