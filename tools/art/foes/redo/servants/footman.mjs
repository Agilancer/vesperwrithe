// The Clockwork Footman (the Household), redrawn from scratch. Not flesh: a brass automaton in royal blue livery. A blue
// cap banded in gold with a long plume that sweeps back off it, a brass plate for a face with two lit eyes and a jaw
// hung on a seam; a great fluted gold shoulder; a long blue coat, frogged and hemmed in gold, with a window let into
// the breast where a toothed wheel turns; riveted discs at his elbows and knees, a shin of two plates with daylight
// between them, dark boots, white gloves, and a winding key going round in his back. He carries a candle snuffer on a long iron pole
// like a staff of office and stands bolt upright: everything he does is held, then snapped. The plume and the skirt of
// the coat are run tick by tick between the keys (_springs.mjs, hang() in _body.mjs): the only soft things about him.
import { clip, joint, sculpt, add, mix, dir, angOf, ikp, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, hang, sheet, surface, swivel } from './_body.mjs';
import { bones, turned, whip, strand, streaks } from './_springs.mjs';
import { ribbon } from '../../../rig.mjs';

const K = { w: 8, h: 56 };
const { ENV, PHOBOS: PH } = PAL;
const BLUE = PH.royal, GOLD = ENV.gold, IRON = PH.plate, KID = PH.bone, HIDE = PH.leather, down = (Rp, n) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
const BLUE_F = down(BLUE, 1), GOLD_F = down(GOLD, 2), IRON_F = down(IRON, 1), KID_F = down(KID, 1);
const TL = 20.4, LEG = 14.1, POLE = 71;   // his trunk, a leg to its knee, the snuffer's pole from its shoe to its collar (iron: the same length in every key)

// ---------------------------------------------------------------- his head, by hand
const HP = { K: INK, 0: BLUE[0], 1: BLUE[1], 2: BLUE[2], 3: BLUE[3], 4: BLUE[4], 5: BLUE[5], h: GOLD[0], G: GOLD[1], g: GOLD[2], y: GOLD[3], Y: GOLD[4], W: GOLD[5], E: IRON[6], e: BLUE[5] };
const CAP = `
..122333444...
.12233344554..
.122333445543.
.112233344443.
.GgyyYYWWYYyg.`;
// the plate itself, row by row, seen square, or turned a notch to either side (the features slide across it)
const PLATE = {
  level: `
.0123333333210
.12GgyYYYYyyg.
.12gyYYWYYyyg.
.11KKKKyYKKKK.
.11KEEKyYKEEKg
.01gKKgYWgKKyg
.01gyyyYWgyyy.
.00GgyygggyYg.
..0hGGGGGGGhG.
..hyhYyYyYhyg.
...GKyYYyyKG..
....GgyyggG...`,
  right: `
.0123333333210
.122GgyYYYYyg.
.112gyYYWYYyg.
.111KKKKYyKKK.
.111gKEEKYKEEK
.011ggKKgYWKKg
.001gyyyyYWyyg
.000GgyygggYg.
..00hGGGGGGGh.
..hGghYyYyYhg.
...hGKyYYyyK..
....hGgyygG...`,
  left: `
.0123333333210
.12GyYYYYyyg..
.1GyYYWYYyygG.
.1KKKKyYKKKKg.
.1KEEKyYKEEKgG
.0gKKgYWgKKygG
.0gyyyYWgyyyG.
.0GgyygggyyG..
..hGGGGGGGhG..
..ghYyYyYhygG.
..GKyYYyyKgG..
...GgyyggGh...`,
};
const headOf = (rows) => grid(CAP + rows, HP);
const LEVEL = headOf(PLATE.level), RIGHT = headOf(PLATE.right), LEFT = headOf(PLATE.left);
const out = (g) => { const o = Img.from(g); for (let i = 0; i < o.d.length; i++) if (o.d[i] === HP.E) o.d[i] = GOLD[0]; return o; };   // the eyes gone out
// his head knocked clean round on its neck: he looks back over his own shoulder
const SPUN = LEVEL.flipX();
// chin on his breast
const DOWNG = grid(`
...12233344.....
.1122233344554..
112223333445554.
1122333334455543
Gg22333344555443
.GgyyG3344444443
.12gyYYyG344443.
.12ggyYYYYyyG33.
.11KKgyYYWYYyyG.
..1KEEKgyYYYYyg.
..1gKKKgWKKKyyg.
..0ggyygWKEEKyg.
..00GKKgYgKKgyg.
...hyYKKKgggyg..
....GyYyKKKKKg..
.....GgyYyYyKg..
......GGgygGG...`, HP);
// knocked back
const UP = grid(`
.....1223344....
...11223344554..
..112233344554..
.1122233445YYg..
.112233YYWWYyyg.
.12GyyYYWYKKKyg.
.Ggy122YYgKEEKg.
..112gyYYyyKKyYg
..11KKKKyyYYyYWg
...1KEEKgyYYgyyg
...0gKKgyyygKKg.
...00gyyygKKyKg.
....0hgKKKYyYKg.
.....hKYyYyYKg..
.....hGKyYyKG...
......hGgygG....`, HP);
const face = (g, piv, tilt, root) => ({ g, piv, tilt, root });   // root: where the plume stands in the cap
const HEADS = {
  level: face(LEVEL, [6, 16], 0, [1, -16]), right: face(RIGHT, [6, 16], 0, [1.6, -16]), left: face(LEFT, [6, 16], 0, [0.4, -16]), dim: face(out(LEVEL), [6, 16], 0, [1, -16]),
  spun: face(SPUN, [7, 16], 8, [-1.4, -16]), down: face(out(DOWNG), [5, 16], -36, [6, -14]), downL: face(DOWNG, [5, 16], -36, [6, -14]), up: face(UP, [9, 15], 26, [-1.6, -15]),
  floor: face(out(turned(LEVEL, 1)), [1, 6], -90, [15, 1]),
};
const KP = (Q) => ({ W: Q[5], w: Q[4], u: Q[2], v: Q[3] });
const FIST = grid(`
.WWw.
WWWWw
uuuuv
WWWWw
uuuuv
.WWw.`, KP(KID)), OPEN = grid(`
.WWWw.
wWWWWw
WuWuWw
WuWuWu
W.W.w.
w.w...`, KP(KID)), dark = (g) => { const o = Img.from(g); for (let i = 0; i < o.d.length; i++) { const k = KID.indexOf(o.d[i]); if (k > 0) o.d[i] = KID[k - 1]; } return o; }, FIST_F = dark(FIST), OPEN_F = dark(OPEN);
export const GRIDS = { ...Object.fromEntries(Object.entries(HEADS).map(([n, h]) => [n, h.g])), FIST, OPEN };

// ---------------------------------------------------------------- the works
// a toothed wheel, seen flat, r 2 or 3: k turns it a notch
function wheel(L, q, k, Rp = GOLD) {
  const x = R(q[0]), y = R(q[1]);
  if (k & 1) { L.rect(x - 3, y - 1, 7, 3, Rp[3]); L.rect(x - 1, y - 3, 3, 7, Rp[3]); L.rect(x - 2, y - 2, 5, 5, Rp[3]); }
  else { L.rect(x - 2, y - 2, 5, 5, Rp[3]); for (const [dx, dy] of [[-3, -3], [2, -3], [-3, 2], [2, 2]]) L.rect(x + dx, y + dy, 2, 2, Rp[3]); }
  L.rect(x - 1, y - 2, 3, 1, Rp[5]); L.rect(x + 2, y - 1, 1, 2, Rp[4]); L.rect(x - 1, y - 1, 3, 3, Rp[1]); L.px(x, y, Rp[4]);
}
const COG = ['...Y...|.yYYYy.|.YYKYy.|yYKKKyg|.yyKyg.|.gyygg.|...g...', '.Y...Y.|YYYYYYy|.YYKYy.|.YKKKy.|.yyKyg.|gyyyggg|.g...g.'].map((g) => grid(g.split('|'), { y: GOLD[3], Y: GOLD[4], g: GOLD[2], K: INK }));
// a riveted disc: his elbows and knees
const disc = (L, q, Rp) => { const x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 2, 4, 4, Rp[3]); L.rect(x - 1, y - 3, 2, 6, Rp[3]); L.rect(x - 3, y - 1, 6, 2, Rp[3]); L.rect(x - 1, y - 3, 2, 1, Rp[5]); L.rect(x + 1, y - 2, 1, 2, Rp[4]); L.rect(x - 2, y + 1, 3, 1, Rp[2]); L.rect(x - 1, y - 1, 2, 2, Rp[0]); };
// the winding key in his back: its bows seen flat, at a slant, edge on
function windKey(L, J, k) {
  const h = [5, 3.6, 0, 3.6][k & 3], bar = (s0, t0, s1, t1, c) => L.poly(J.pts([[s0, t0], [s1, t0], [s1, t1], [s0, t1]]), c);
  bar(-1, 0, 1, 5, GOLD[2]); if (!h) { bar(-3, -3, 3, -1, GOLD[4]); bar(-3, -1, 3, 0, GOLD[2]); return; }
  for (const s of [-1, 1]) { const m = [J.at(s * (h * 0.5 + 0.8), -2)]; const x = R(m[0][0]), y = R(m[0][1]), r = h > 4 ? 3 : 2; L.ellipse(x, y, r, r, s > 0 ? GOLD[4] : GOLD[3]); if (h > 4) L.rect(x - 1, y - 1, 2, 2, INK); else L.px(x, y, INK); }
  bar(-1, -3, 1, 0, GOLD[5]);
}
// the snuffer: an iron pole shod and collared in brass, a spike to trim the wick, and the cone hung beside it on its hook
function snuffer(L, c) {
  const p = c.p, H = c.hold, ang = c.pAng = p.butt ? angOf(p.butt, H) : p.pa, J = joint(c.P(H), ang, 2), butt = p.butt ? Math.hypot(H[0] - p.butt[0], H[1] - p.butt[1]) : POLE - p.pt, top = POLE - butt, wide = Math.abs(J.u[0]) < 0.7;
  tube(L, [J.at(-butt, 0), J.at(top, 0)], 2, IRON, 2); for (let s = -butt; s < top; s += 0.5) { const q = J.at(s, 0).map(R); if (((s + 60) % 9) < 5) L.px(q[0], q[1], IRON[4]); }
  const collar = (s) => { const q = J.at(s, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, GOLD[3]); L.rect(q[0], q[1] - 1, 2, 1, GOLD[5]); }; collar(-butt + 1.5); collar(top - 9); collar(top);
  const pt = (s, t) => J.at(top + s, t), a = pt(1, 0), b = pt(3, 3), d = pt(1.6, 5.4); tube(L, [a, b, d], [1.6, 1.6, 1.6], GOLD, 2);
  sculpt(L, [pt(2, 5), pt(2, 6.4), pt(-1, 7.6), pt(-5, 9.6), pt(-6, 9.6), pt(-6, 1.8), pt(-5, 1.8), pt(-1, 3.8)], GOLD, { bevel: 1.6, base: 0.68, contrast: 0.8 });
  { const m0 = pt(-5.6, 2).map(R), m1 = pt(-5.6, 9.2).map(R); L.line(m0[0], m0[1], m1[0], m1[1], GOLD[5]); const n0 = pt(-6.6, 3).map(R), n1 = pt(-6.6, 8.4).map(R); L.line(n0[0], n0[1], n1[0], n1[1], GOLD[0]); }
  L.poly([pt(0, -1.2), pt(0, 1.2), pt(8, 0)], IRON[5]); { const q0 = pt(1, 0).map(R), q1 = pt(6.4, 0).map(R); L.line(q0[0], q0[1], q1[0], q1[1], IRON[6]); }
  c.pMid = c.W(J.at(8, 0)); c.pEnd = c.W(pt(2, 0)); c.pTip = c.W(pt(7, 0));
}
// ---------------------------------------------------------------- his limbs, and what he wears
function arm(st, L, S, H, bend, far, c) {
  const { P } = st, el = ikp(S, H, 9.4, 9.2, bend).mid, B = far ? BLUE_F : BLUE, M = far ? GOLD_F : GOLD;
  st.limb(L, S, mix(S, el, 0.96), 3.9, 3.4, B, { belly: 0.14, bevel: 1.8, base: 0.6, contrast: 0.62 });
  st.limb(L, el, mix(el, H, 0.8), 3.2, 2.8, B, { belly: 0.1, bevel: 1.6, base: 0.6, contrast: 0.62 });
  disc(L, P(el), M);
  const J = joint(P(H), angOf(P(el), P(H)), 5); L.poly(J.pts([[-5, -3], [-2, -3.4], [-2, 3.4], [-5, 3]]), (x, y) => M[J.st(x, y)[0] > -3 ? 4 : J.st(x, y)[0] < -4 ? 2 : 3]);   // the turned-back cuff
  return J;
}
// a white glove: shut on the pole, its fingers across it, or hanging open
function mitt(L, J, far, open, c) {
  if (open) return L.blit(far ? OPEN_F : OPEN, J.o[0] - 2, J.o[1] - 1);
  const a = Math.abs(Math.sin(((c.pAng ?? 180) * Math.PI) / 180)), g = far ? FIST_F : FIST; if (a > 0.7) L.blit(turned(g, 1), J.o[0] - 3, J.o[1] - 2); else L.blit(g, J.o[0] - 2, J.o[1] - 3);
}
function leg(st, L, h, fx, up, turn, far) {
  const { P } = st, V0 = swivel(P([fx, -4 - up]), turn), A = [fx, -4 - up], Kn = ikp(h, A, LEG, LEG, -1).mid, M = far ? GOLD_F : GOLD, I = far ? IRON_F : IRON, B = far ? BLUE_F : BLUE;
  st.limb(L, h, Kn, 4, 3.2, B, { belly: 0.06, bevel: 1.8, base: 0.5, contrast: 0.6 });
  // the shin: an iron rod behind, the brass greave before it, daylight between
  const J = joint(P(Kn), angOf(P(Kn), P(A)), 3), n = Math.hypot(A[0] - Kn[0], A[1] - Kn[1]);
  L.poly(J.pts([[1, 3.4], [n * 0.5, 3.8], [n, 2.6], [n, 1], [n * 0.5, 1.8], [1, 1.6]]), I[far ? 1 : 2]);
  L.poly(J.pts([[2, 0.8], [2.4, -3], [n * 0.45, -3.6], [n - 0.6, -2.4], [n - 0.6, 0.6]]), (x, y) => M[J.st(x, y)[1] > -0.6 ? 1 : 2]);
  { const a = J.at(3.4, -2).map(R), b = J.at(n - 2.4, -2).map(R); L.line(a[0], a[1], b[0], b[1], GOLD[far ? 2 : 4]); }
  disc(L, P(Kn), M);
  // the foot: an iron heel and sole, a dark boot and a toe-piece hinged to it
  const V = V0, k = turn ? 0 : up * 0.25;
  L.poly([V(-3, 0.4), V(-1, -0.4), V(6.6, 2.4 - k), V(7.6, 4), V(-3, 4)], I[1]);
  const Bt = far ? down(HIDE, 1) : HIDE;
  sculpt(L, [V(-2.4, -2.2), V(2, -2.4), V(3.6, 0.2), V(3.4, 3), V(-2.4, 3)], Bt, { bevel: 1.4, base: 0.5, contrast: 0.7 });
  sculpt(L, [V(4.2, 0.4 - k * 0.5), V(6.6, 1.4 - k), V(8, 3 - k * 0.4), V(4.2, 3)], Bt, { bevel: 1.2, base: 0.6, contrast: 0.6 });
  { const s0 = V(-2.6, -2.4).map(R), s1 = V(2.2, -2.6).map(R); L.line(s0[0], s0[1], s1[0], s1[1], M[3]); }   // the strap at his ankle
}
const THR = 5, belt = (p) => { const b = bones(p, TL); return Array.from({ length: THR }, (_, i) => b.at(-0.6, -4.8 + i * 2.4)); };
function coat(L, c) {
  const { wT, P } = c, thr = c.p.skirt.map((t, i) => t.map((q, k) => [q[0] + (i - 2) * k * 0.4, q[1]])), n = thr[0].length;
  // the skirt: four gores, each with its lit side and its fold, a gold hem
  const sk = surface(Array.from({ length: n }, (_, k) => thr.map((t) => t[k])));
  sheet(L, (u, v) => P(sk(u, v)), (u, v) => {
    if (v > 0.84) return GOLD[v > 0.93 ? (u < 0.4 ? 1 : 2) : u < 0.25 ? 3 : u < 0.8 ? 4 : 5];
    const x = u * 3.4 + v * 0.35, g = x % 1, sh = g < 0.2 ? -1 : g > 0.62 && g < 0.88 ? 1 : 0; return BLUE[Math.max(0, Math.min(4, (u < 0.18 ? 1 : u < 0.5 ? 2 : 3) + sh - (v < 0.1 ? 1 : 0)))];
  }, { nu: 56, nv: 70 });
  // the body of it, buttoned to the neck: frogging, and the belt with its plate
  const at = surface([[wT(20.6, -3.4), wT(20.4, 3.4)], [wT(16.4, -6), wT(15.4, 6)], [wT(9, -5.4), wT(8.4, 6)], [wT(3.2, -4.6), wT(3, 5.2)], [wT(-1.8, -5), wT(-2, 5.2)]].map(([b, f]) => [0, 0.5, 1].map((u) => mix(b, f, u))));
  sheet(L, (u, v) => P(at(u, v)), (u, v) => {
    if (v > 0.88) return u > 0.56 && u < 0.84 ? GOLD[v < 0.94 ? 5 : 3] : GOLD[(u < 0.3 ? 1 : 2) + (v < 0.94 ? 1 : 0)];
    const y = v * 23; if (u > 0.5 && y > 1.6 && y < 10 && (y - 1.6) % 2.9 < 1.05) return GOLD[u > 0.9 ? 5 : u < 0.58 ? 2 : 4];
    return BLUE[u < 0.14 ? 1 : u < 0.4 ? 2 : u < 0.82 ? 3 : 4];
  }, { nu: 60, nv: 90 });
  // the window in his breast and the wheel that turns behind it
  const J = joint(P(wT(4.8, 0.8)), 180 - c.p.lean, 5), o = J.o, bx = (s0, t0, s1, t1, col) => L.poly(J.pts([[s0, t0], [s1, t0], [s1, t1], [s0, t1]]), col);
  if (Math.abs(c.p.lean) < 12) { const x = o[0], y = o[1]; L.rect(x - 4, y - 4, 9, 9, IRON[3]); L.rect(x - 4, y - 4, 9, 1, IRON[5]); L.rect(x + 4, y - 4, 1, 9, IRON[4]); L.rect(x - 4, y + 4, 9, 1, IRON[2]); L.rect(x - 3, y - 3, 7, 7, INK); }
  else { bx(-4, -4, 5, 5, IRON[3]); bx(4, -4, 5, 5, IRON[5]); bx(-4, 4, 4, 5, IRON[4]); bx(-4, -4, -3, 4, IRON[2]); bx(-3, -3, 4, 4, INK); }
  L.blit(COG[(c.p.gear || 0) & 1], o[0] - 3, o[1] - 3);
}
// the shoulder: a great puffed cap of gold: a plain neck, then five flutes of 3 px sprung from it, bulging out and falling
// straight to a scalloped rim, a groove between each. It is ONE plate, the same px in every key (tk: where its neck stands
// over the rim: swept back while the pole is upright, over the joint when he reaches or folds, broad over a drawn elbow), so the flutes never crawl
const CAP_H = 14, plate = (tk, over) => {
  const g = new Img(18, CAP_H + 1), e = (r) => 1 - (1 - r / (CAP_H - 1)) ** 2.6, X = (k, r) => R(tk + k * 1.7 + (1 + k * 3.2 - tk - k * 1.7) * e(r));   // the k-th groove on row r
  for (let r = 0; r < CAP_H; r++) for (let k = 0; k < 5; k++) { const x0 = X(k, r), x1 = X(k + 1, r); for (let x = x0; x < x1; x++) {
    if (tk < 3 && x < X(0, r) + 3 - r) continue;   // its back corner rounded
    const lit = over ? x === x0 + 1 : x === x1 - 1, bright = over ? k < 2 : k > 2, body = r < 3 ? 3 : r < 9 ? (bright ? 4 : 3) : r < 12 ? (bright ? 3 : 2) : 2;
    if (r === CAP_H - 1 && (x === x0 || x === x1 - 1) && x1 - x0 > 2) { if (x === x0) continue; }
    g.px(x, r, GOLD[r < 3 ? (x === x0 && k === 0 ? 2 : 3) : x === x0 ? 1 : lit && r < 8 && k !== (over ? 4 : 0) ? (bright ? 5 : 4) : body]); } }
  return g;
}, CAPS = { back: plate(4.6), drawn: plate(1.4), fore: plate(3.6), over: turned(plate(3.6, true), 1) };
function shoulder(st, L, c) {
  const over = c.p.lean > 57, g = over ? CAPS.over : c.p.lean > 10 ? CAPS.fore : c.p.near[0] < 0 ? CAPS.drawn : CAPS.back, sn = c.P(c.sn), x0 = R(sn[0]) - (over ? 8 : g === CAPS.drawn ? 13 : 12), y0 = R(sn[1]) - (over ? 9 : g === CAPS.drawn ? 6 : 5), under = st.frame.img;
  L.blit(g, x0, y0);
  for (let y = y0 - 1; y < y0 + g.h - 1; y++) for (let x = x0 - 1; x <= x0 + g.w; x++) if (!g.a(x - x0, y - y0) && under.a(x, y) && (g.a(x - x0, y + 1 - y0) || g.a(x - 1 - x0, y - y0))) L.px(x, y, INK);   // one dark line parts it from his jaw and collar
}
function plume(L, c) {
  const h = HEADS[c.p.hd], q = strand(add(c.hN, h.root), c.p.plume, 3).map((p) => c.P([p[0], Math.min(p[1], -2)]));
  ribbon(L, q, [1.8, 2.6, 4.2, 5.8, 6.6, 6.6, 6, 5, 3.8, 1.8], (s, u, x, y, nx, ny) => {
    const e = Math.abs(s), k = s * (nx * 0.61 - ny * 0.79); if (e > 0.6 && ((u + (s > 0 ? 1.4 : 0)) % 4 | 0) === 0) return k > 0 ? BLUE[2] : 0;   // the barbs parted
    return e < 0.16 ? BLUE[5] : k > 0.5 ? BLUE[4] : k > 0.16 ? BLUE[3] : k > -0.45 ? BLUE[2] : BLUE[1]; });
  const b = q[0].map(R); L.rect(b[0] - 1, b[1] - 1, 3, 3, GOLD[4]); L.rect(b[0], b[1] - 1, 2, 1, GOLD[5]);
}

// ---------------------------------------------------------------- one pose
function paint(st, f, p) {
  const { P } = st, b = bones(p, TL), h = HEADS[p.hd], W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy];
  if (p.farOn !== undefined) { const an = p.butt ? angOf(p.butt, b.TN) : p.pa; b.TF = add(b.TN, dir(Math.round(an / 2) * 2), p.farOn); }   // the far hand on the pole too, so far along it
  const c = { st, f, p, P, W, wT: b.at, sn: b.SN, hold: p.holdF ? b.TF : b.TN, hN: add(b.N, add([0.8, -1], p.nod || [0, 0])) };
  const head = () => { st.part((L) => plume(L, c));
    st.part((L) => { const J = joint(P(b.at(18.4, 0.6)), 180 - p.lean, 5); L.poly(J.pts([[-0.6, -4.8], [3.8, -4], [3.8, 4], [-0.6, 5]]), (x, y) => { const [s, t] = J.st(x, y); return s > 2.6 ? GOLD[t > 1 ? 4 : 2] : BLUE[t > 2.4 ? 4 : t > -1 ? 3 : 1]; }); }, { sep: BLUE[0] });   // the standing collar
    st.part((L) => { const q = P(c.hN); L.blit(h.g, R(q[0]) - h.piv[0], R(q[1]) - h.piv[1]); }, { sep: BLUE[0] }); };
  st.part((L) => { c.JF = arm(st, L, b.SF, b.TF, p.bendF ?? 1, true, c); if (p.farOn === undefined && !p.holdF) mitt(L, c.JF, true, p.openF, c); });
  st.part((L) => leg(st, L, b.hF, p.feet[2], p.feet[3], p.turnF || 0, true));
  st.part((L) => leg(st, L, b.hN, p.feet[0], p.feet[1], p.turnN || 0, false), { sep: BLUE[0] });
  st.part((L) => windKey(L, joint(P(b.at(6.4, -7.4)), 180 - p.lean, 5), p.key || 0), { sep: GOLD[0] });
  st.part((L) => coat(L, c), { sep: BLUE[0] });
  if (!p.headLast) head();
  const pole = () => st.part((L) => { snuffer(L, c); if (p.holdF || p.farOn !== undefined) mitt(L, c.JF, true, 0, c); }, { sep: IRON[0] });
  if (p.holdF) pole();
  st.part((L) => { c.JN = arm(st, L, b.SN, b.TN, p.bendN ?? 1, false, c); }, { sep: BLUE[0] });
  st.part((L) => shoulder(st, L, c), { sep: GOLD[0] });
  if (!p.holdF) pole(); st.part((L) => mitt(L, c.JN, false, p.openN, c));
  if (p.headLast) head();
  if (f.live) { st.hit(c.pMid, c.pEnd, 5); if (p.from) { const r = R(c.pTip[0]), y = R(c.pEnd[1]); st.boxes.length = 0; st.boxes.push([p.from, y - 5, r - p.from, 10]); } }   // the thrust strikes from his fists on, so nobody stands inside it
  if (p.works !== undefined) works(st, p.works);
  st.aim(c.pTip || add(c.hN, [8, -6]));
  const d = st.done({ keep: (x) => x === HP.E || x === INK });
  if (p.dart) { const e = c.pTip.map(R); streaks(st, [[[[e[0] - 22, e[1] - 3], [e[0] - 8, e[1] - 3]], IRON[5]], [[[e[0] - 33, e[1] + 3], [e[0] - 20, e[1] + 3]], IRON[4]]]); }   // two straight streaks behind the spike, one over the pole and one under: no ink, so nothing thickens it
  return d;
}
// what flies out of him when he strikes the floor: two wheels rolling to a stop by his heels, and the mainspring let go
function works(st, k) {
  const h = [5, 2, 0][k];
  st.part((L) => {
    wheel(L, st.P([4 - k * 3, -4 - h]), k); wheel(L, st.P([-5 - k * 2.4, -4 - (h >> 1)]), k + 1, GOLD_F);
    const s = st.P([-10 - k * 2, -2 - h]); for (let i = 0; i < 5; i++) L.rect(R(s[0] - i * 2), R(s[1] - (i & 1) * 2), 2, 2, i & 1 ? GOLD[4] : GOLD[2]);
  }, { sep: GOLD[0] });
}

const base = () => ({ hip: [-1, -32], lean: 0, near: [15, 1], pa: 180, pt: 23, far: [4, 15], bendF: 1, bendN: 1, feet: [4, 0, -4, 0], key: 0, gear: 0, hd: 'level' });
const DUR = { thrust: [4, 4, 9, 10, 2, 8, 5, 4, 7], wind: [6, 6, 6, 40, 3, 7], ratchet: [3, 9, 13, 2, 4, 2, 4, 3, 8, 6], hurt: [3, 6, 6], death: [5, 5, 4, 4, 3, 3, 3, 3, 4, 5, 12] };
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // held, then a tick: the key a notch round, the wheel a tooth on, his head clicked to one side, to rights, to the other
    p.key = j; p.gear = (j + 1) >> 1; p.hd = k(['level', 'right', 'right', 'level', 'left', 'left']); p.near = [15, j & 1 ? 0 : 1]; p.butt = [14, 0]; p.farOn = -10; p.nod = [0, k([0, 1, 0, 1, 0, 1])];
  } else if (name === 'walk') {   // he marches by the tick, his staff set down before him on each held step and left standing while he comes up to it
    p.feet = walkFeet(j, 2.5, 2, -2, 1.6); p.hip = [-1, -31.6 + k([0.6, 0, -0.6, 0, 0.6, 0, -0.6, 0])]; p.lean = j & 1 ? -1 : 4; p.key = p.gear = j; p.turn = k([1, 1, 0, 0, -1, -1, 0, 0]); p.hd = k(['level', 'right', 'right', 'level', 'level', 'left', 'left', 'level']); p.nod = [0, j & 1 ? 0 : 1];
    const bx = k([15.5, 18, 15.5, 13, 15.5, 18, 15.5, 13]), up = k([4, 0, 0, 0, 4, 0, 0, 0]); p.butt = [bx, -up]; p.near = [15, 1 - (up ? 2 : 0)]; p.farOn = -10;
  } else if (name === 'thrust') {   // the pole tipped level and drawn back along his side, coiled over his back foot (held); then he is hinged forward from the hips in one snap; and clicked back to attention by halves
    p.pa = k([150, 104, 92, 92, 90, 90, 104, 136, 180]); p.pt = k([22, 28, 30, 30, 29, 29, 28, 26, 23]); p.near = k([[12, 4], [4, 7], [-8, 7], [-9, 7], [10, 5], [10, 5], [10, 5], [12, 3], [15, 1]]); p.farOn = k([-10, 13, 15, 15, 10, 10, 0, -8, -10]);
    p.lean = k([0, -4, -9, -11, 21, 20, 11, 5, 0]); p.hip = k([[-1, -32], [-2, -31.6], [-4, -31], [-4, -30.6], [4, -30], [4, -30], [3, -31], [1, -32], [-1, -32]]); p.feet = k([[4, 0, -4, 0], [5, 0, -5, 0], [5, 1, -7, 0], [5, 2, -7, 0], [14, 0, -6, 0], [14, 0, -6, 0], [11, 0, -5, 0], [7, 0, -4, 0], [4, 0, -4, 0]]);
    p.key = p.gear = j; p.hd = k(['level', 'right', 'right', 'right', 'level', 'level', 'level', 'left', 'level']); if (p.farOn === 0) p.farOn = -9;
    p.dart = j === 4; p.from = 14;
  } else if (name === 'wind') {   // run down: he folds at the waist a notch at a time, his chin drops on his breast, the lights go out of him, one arm swings loose, the staff slides (the time to strike him); then a tick, and he is up
    p.lean = k([9, 24, 38, 44, -5, 0]); p.hip = k([[-1, -31.6], [-2, -30.6], [-4, -29], [-5, -28], [-1, -32], [-1, -32]]); p.hd = k(['dim', 'downL', 'down', 'down', 'level', 'level']); p.nod = k([[0, 0], [0, 0], [0, 1], [1, 2], [0, 0], [0, 0]]); p.key = k([1, 2, 2, 2, 3, 0]); p.gear = k([1, 0, 0, 0, 1, 0]);
    p.nearW = k([[15, -43], [12, -35], [10, -26], [8, -24], null, null]); p.farW = k([[15, -41], [18, -38], [22, -33], [24, -31], [14, -40], [14, -38]]); p.holdF = j < 4; p.openN = j < 4; p.butt = k([[14, 0], [13, 0], [12, 0], [11, 0], [14, 0], [14, 0]]); if (j >= 4) { p.farW = undefined; p.farOn = -10; } if (!p.nearW) p.nearW = undefined; p.near = [15, 1]; p.bendN = 1; p.feet = k([[4, 0, -4, 0], [4, 0, -5, 0], [5, 0, -6, 0], [5, 0, -6, 0], [4, 0, -4, 0], [4, 0, -4, 0]]);
  } else if (name === 'ratchet') {   // wound too tight: the key spins, he shudders cocked right back with the pole up over his shoulder (held), and it goes out three times, a step each, hinged a notch further forward every time
    p.pa = k([140, 124, 121, 91, 94, 90, 94, 90, 84, 180]); p.pt = k([24, 30, 30, 28, 29, 28, 29, 29, 28, 23]); p.near = k([[4, 9], [-8, 11], [-9, 10], [13, 4], [-3, 6], [13, 4], [-3, 6], [14, 5], [12, 9], [15, 1]]); p.farOn = k([-10, 14, 14, 10, 14, 10, 14, 10, 10, -10]);
    p.lean = k([-6, -17, -20, 14, 2, 17, 4, 22, 26, 0]); p.hip = k([[-1, -32], [-4, -31], [-5, -30.6], [3, -31], [0, -31], [3, -30.6], [0, -31], [4, -29.6], [4, -29], [-1, -32]]); p.feet = k([[4, 0, -4, 0], [6, 3, -7, 0], [6, 4, -8, 0], [12, 0, -5, 0], [8, 0, -5, 0], [12, 0, -5, 0], [8, 0, -5, 0], [15, 0, -6, 0], [15, 0, -6, 0], [4, 0, -4, 0]]);
    p.key = j * 3; p.gear = j; p.hd = k(['level', 'up', 'up', 'level', 'right', 'level', 'left', 'level', 'downL', 'level']);
    p.dart = j === 3 || j === 5 || j === 7;
  } else if (name === 'hurt') {   // his head goes clean round on its neck, one foot leaves the floor; and both are ratcheted back
    p.hip = k([[-3, -31.6], [-4, -31], [-2, -32]]); p.lean = k([-14, -19, -7]); p.key = j * 2 + 1; p.gear = j; p.near = k([[15, -4], [14, -6], [15, -1]]); p.pa = k([172, 166, 176]); p.farOn = -10; p.feet = k([[7, 5, -7, 0], [7, 3, -8, 0], [5, 0, -6, 0]]); p.hd = k(['up', 'spun', 'left']);
  } else if (name === 'death') {   // the works stop with him bolt upright, the lights go out, and he goes over on his face like a felled clock, all of a piece, still holding the pole
    const th = k([3, 8, 15, 25, 37, 50, 64, 78, 90, 87, 90]), h = plankHip(th, 31.6, 2, 1); p.hip = [h[0], Math.min(h[1], -5.8 - (j === 9 ? 1 : 0))]; p.lean = th; const up = 3.4 * Math.sin((th * Math.PI) / 180); p.feet = [2, up, 1, up]; p.turnN = p.turnF = -th * 0.86; p.key = j ? 2 : 1; p.gear = 0;
    p.near = k([[14, 2], [14, 2], [14, 2], [14, 2], [14, 2.4], [14, 3], [12.6, 4.4], [11, 4], [10, 2.6], [10, 3], [10, 2.6]]); p.pa = 180 - th; p.pt = k([23, 23, 23, 24, 25, 26, 27, 28, 28, 28, 28]); p.far = k([[5, 14], [6, 13], [8, 12], [9, 11], [11, 9], [12, 8], [14, 6], [15, 4], [16, 2.6], [16, 3], [16, 2.6]]);
    p.hd = k(['level', 'dim', 'dim', 'dim', 'down', 'down', 'floor', 'floor', 'floor', 'floor', 'floor']); p.headLast = j >= 8; if (j >= 8) p.works = j - 8;
  } else if (name === 'jump') { p.hip = [-1, k([-29, -35, -34])]; p.lean = k([6, -3, 2]); p.feet = k([[4, 0, -4, 0], [4, 2, -4, 2], [5, 1, -4, 4]]); p.key = p.gear = j; p.farOn = -10; p.pa = k([176, 172, 178]); p.hd = k(['downL', 'level', 'level']); }
  else if (name === 'land') { p.hip = [-1, k([-28.6, -31.6])]; p.lean = k([9, 0]); p.butt = [15, 0]; p.key = p.gear = j + 1; p.farOn = -10; p.hd = k(['downL', 'level']); }
  return p;
}
// where a spring cannot follow, the plume is set by hand: flung up as he snaps to attention; whipped over and laid along the floor
const LAID = { wind: [[4, [186, 200, 216, 232, 248, 262, 276, 292, 310]]], death: [[7, [128, 120, 112, 104, 98, 94, 92, 90, 88]], [8, [104, 96, 90, 86, 84, 86, 90, 94, 96]], [9, [112, 104, 96, 92, 90, 88, 88, 90, 90]], [10, [100, 94, 90, 88, 88, 90, 92, 92, 90]]] };
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0);
  const limp = { wind: (j) => (j === 2 || j === 3 ? 0.5 : 1) }[name], root = (p) => { const b = bones(p, TL), h = HEADS[p.hd]; return { p: add(add(b.N, add([0.8, -1], p.nod || [0, 0])), h.root), a: h.tilt }; };
  const pl = whip(ps.map(root), dur, { rest: [196, 214, 234, 250, 262, 272, 282, 294, 308], loop, start: loop ? undefined : root(rest), g: 0.24, k: 0.19, c: 0.32, l: 12, limp });
  for (const [j, a] of LAID[name] || []) pl[j] = a;
  const sk = hang(ps.map(belt), dur, { n: 6, seg: 2.5, loop, start: loop ? undefined : belt(rest), g: 0.46, drag: 0.8, gap: 2.8, floor: -2 });
  ps.forEach((p, j) => { p.plume = pl[j]; p.skirt = sk[j]; });
  return ps;
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => { const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 6, [10, 4, 10, 4, 10, 4], { loop: true }),
      walk: make('walk', 8, [4, 9, 4, 9, 4, 9, 4, 9], { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      thrust: make('thrust', 9, DUR.thrust, { live: [4, 5] }),
      wind: make('wind', 6, DUR.wind, { ev: { 4: 'tick' } }),
      ratchet: make('ratchet', 10, DUR.ratchet, { live: [3, 5, 7] }),
      hurt: make('hurt', 3, DUR.hurt),
      death: make('death', 11, DUR.death),
    },
  };
}
