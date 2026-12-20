// Vargan the Crownless: the optional lord of the Menagerie's den (src/bosses/alpha.js), atlas boss_alpha.
// The old wolf-lord of the Moonfang, kept as the Menagerie's beast in its treasure den: a werewolf two and a quarter
// times Straker's height, hunched over his own fists. A blue-black pelt over real anatomy (a barrel of a ribcage, a
// tucked waist, haunches and digitigrade legs that stand on their toes, long arms to the knee and wolf's hands with
// hooked ivory claws); a three-tier mane of silver guard hair over the shoulders that bristles up when he is roused; a
// long muzzle with a heavy brow over an ember eye, a scarred lip curled off the fangs and the tusks of his lower jaw;
// tall ears; a bushy tail. What is left of his state, or the Menagerie's mockery of it: an antler diadem on his brow (the
// hind tine sheared to a stump), a torn crimson mantle clasped at the throat with a gold crescent, a crimson sash at the loins, brass fetters
// on both wrists from the keepers' chains, and the Menagerie's leather collar round his neck with the remnant of his
// crown hung from it on a chain, tines down. At half his life he tears the diadem off his brow and the crown off its chain.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, the fur laid on them in clumped locks that each cast a line of
// shadow on the lock below, lit from the one light, never a rotated or scaled bitmap.
import { Img, clamp, lerp, Atlas, hash } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp, LIGHT } from '../rig.mjs';
import { FOES_GARRISON as FG, FOES_BEASTS as BE, HERO, PHOBOS as PH, ENV, INK } from '../palette.mjs';
import { clipRow, bakeAnims, addStill, angled, contact } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, drape, chain, rim, despeckle, audit, flattest, angOf, step, tone, ON, crumble } from './_forge.mjs';

const R = FG.black, M = FG.steel, G = FG.brass, W = FG.wine, E = BE.ember, I = BE.tusk, K = BE.claw, LE = HERO.leather, SK = HERO.skin;
// lengths: the torso from the hip to the top of the chest, the neck, upper arm, forearm, thigh, shin, the long bone of
// the foot from the hock to the ball, the tail's four joints
const D = { T: 58, NECK: 12, UA: 31, FA: 30, TH: 29, SH: 26, MT: 20, TAIL: 16 };
const FAR = -0.17;   // the far limbs sit a step and a half down the ramp

// ---------------------------------------------------------------- skeleton
// pose (world px, feet on y = 0, facing +x): hip [x, y]; lean (deg the spine leans forward), curl (the chest bends on
// further); crane (deg the neck juts forward of the chest), head (rig angle of the muzzle: 90 level, more is up);
// jaw 0..1; ear (deg the ears lie back); fn / ff the near and far ball of the foot [x, y, pitch], hk / hkF how far the
// hock is swung (deg, 0 upright); hN / hF the near and far wrists [x, y], wN / wF the hands' rig angle (default: the
// forearm's), gN / gF the hands' grip ('rake' | 'grip' | 'open' | 'hang'); tail [four rig angles]; mane 0..1 (how far the
// hackles stand up); sway (cloth lag, + behind); lit (eyes blazing); crown false (torn off), diadem false (struck off)
function solve(p) {
  const hip = p.hip, lean = p.lean ?? 22, curl = p.curl ?? 16;
  const u1 = dir(180 - lean), u2 = dir(180 - lean - curl), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const mid = add(hip, u1, D.T * 0.5), top = add(mid, u2, D.T * 0.5);
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const nb = at(D.T - 5, 7), neckA = 180 - lean - curl - (p.crane ?? 50), hq = add(nb, dir(neckA), D.NECK);
  const shN = at(D.T - 9, 5), shF = at(D.T - 7, -3);
  const arm = (sh, t, bend = 1) => { const r = ikp(sh, t, D.UA, D.FA, bend); return { sh, el: r.mid, wr: r.end }; };
  // a digitigrade leg: the ball of the foot on the ground, the long bone up and back to the hock, the knee forward
  const leg = (root, f, hk, kb = -1) => {
    const ball = [f[0], f[1] - 4], hock = add(ball, dir(180 + 24 + (hk || 0)), D.MT), r = ikp(root, hock, D.TH, D.SH, kb);
    return { root, knee: r.mid, hock: r.end, ball, pitch: f[2] || 0 };
  };
  return { hip, mid, top, u1, u2, f1, f2, at, nb, hq, neckA, headA: p.head ?? 96, lean, curl,
    armN: arm(shN, p.reachN ? add(shN, dir(p.reachN[0]), (D.UA + D.FA) * p.reachN[1]) : p.hN, p.bN ?? 1), armF: arm(shF, p.reachF ? add(shF, dir(p.reachF[0]), (D.UA + D.FA) * p.reachF[1]) : p.hF, p.bF ?? 1),
    legN: leg(add(hip, f1, 4), p.fn, p.hk, p.kb), legF: leg(add(hip, f1, -4), p.ff, p.hkF, p.kb) };
}

// ---------------------------------------------------------------- the pelt
// a lock of fur: a tapering, curling clump from `r` along rig angle `a` for `l` px, `w` px across at its fullest,
// turning `bend` degrees by its tip, which ends in a point. It is modelled as a form of its own, split down its length by
// a crease where two strands of it part (if it is broad enough), its tip climbing `tip` up the ramp (guard hair catches
// the light), and it casts a line of shadow down and back onto whatever is under it on the same layer
function lock(L, r, a, l, w, Rm, o = {}) {
  const n = 9, pts = [r], ws = [w * 0.8], pk = o.point ?? 1.15; let q = r;
  for (let i = 1; i <= n; i++) { const t = i / n; q = add(q, dir(a + (o.bend || 0) * t * t), l / n); pts.push(q); ws.push(Math.max(0.6, w * (t < 0.25 ? 0.8 + t * 0.8 : Math.pow(1 - (t - 0.25) / 0.75, pk)))); }
  const m = new Img(L.w, L.h); ribbon(m, pts, ws, () => ON, { flat: true });
  if (o.shade !== false) { const dk = o.dark ?? Rm[0]; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.d[y * m.w + x]) for (const [dx, dy] of [[-1, 1], [0, 1]]) if (!m.a(x + dx, y + dy) && L.a(x + dx, y + dy)) L.px(x + dx, y + dy, dk); }
  const tip = o.tip ?? 0.22, out = sculpt(L, m, Rm, { bevel: o.bevel ?? Math.max(1.2, w * 0.34), base: o.base ?? 0.48, contrast: o.contrast ?? 0.56, fn: (x, y, v) => { const k = clamp(Math.hypot(x + 0.5 - r[0], y + 0.5 - r[1]) / l); return v + (k > 0.6 ? (k - 0.6) / 0.4 : 0) * tip; } });
  if (w >= 5 && o.crease !== false) {   // the parting between two strands, on the shadow side of the middle
    const sideOf = (i) => { const d = sub(pts[Math.min(n, i + 1)], pts[Math.max(0, i - 1)]), nn = [-d[1], d[0]], ll = len(nn) || 1; return (nn[0] * 0.48 - nn[1] * 0.62) / ll > 0 ? -1 : 1; };
    const cl = []; for (let i = 2; i <= 6; i++) { const d = sub(pts[i + 1], pts[i - 1]), ll = len(d) || 1; cl.push(add(pts[i], [-d[1] / ll, d[0] / ll], sideOf(i) * w * 0.16)); }
    const bi = Math.max(0, Math.floor(((o.base ?? 0.48) - 0.12) * Rm.length));
    for (let i = 0; i + 1 < cl.length; i++) { const A0 = cl[i], B0 = cl[i + 1], nn = Math.max(1, Math.ceil(len(sub(B0, A0)))); for (let k = 0; k <= nn; k++) { const x = Math.round(lerp(A0[0], B0[0], k / nn)), y = Math.round(lerp(A0[1], B0[1], k / nn)); if (out.a(x, y) && out.a(x + 1, y) && out.a(x - 1, y)) L.px(x, y, Rm[Math.max(0, Math.min(bi, Rm.length - 1))]); } }
  }
  return out;
}
// the coat on a mass: a field that lays shingled clumps over a sculpted form (for sculpt's fn), rows of them along the
// way the coat grows (rig angle `flow`), each clump a narrowing point with its lit half toward the light and a dark gap
// between the tips of one row where the next row's roots lie over it. The form's own light survives under it: the clumps
// only push its bands into the jagged edges of hair. o: w (a clump's breadth), l (its length), amp (how far it moves the
// tone), seed, edge (px in from the edge it begins)
function furFn(flow, o = {}) {
  const u = dir(flow), n = [-u[1], u[0]], cw = o.w ?? 6, cl = o.l ?? 9, amp = o.amp ?? 0.13, seed = o.seed ?? 1, lk = n[0] * LIGHT[0] + n[1] * LIGHT[1];
  return (x, y, v, d) => {
    if (d < (o.edge ?? 0)) return v;
    const a = x * u[0] + y * u[1], c = x * n[0] + y * n[1], i = Math.floor(a / cl), fa = a / cl - i;
    const cc = c + (i & 1 ? cw / 2 : 0) + hash(i, 7, seed) * cw * 0.6, j = Math.floor(cc / cw), fc = cc / cw - j - 0.5;
    const half = 0.52 * Math.pow(1 - fa, 0.7), inside = Math.abs(fc) < half, k = 1 + (hash(i, j, seed) - 0.5) * 0.5;
    return v + k * (inside ? (fc * lk > 0 ? amp * 0.5 : -amp * 0.05) + (1 - fa) * amp * 0.2 : -amp * 0.55);
  };
}
// a fan of locks off one line (a ruff, a tuft, the back of a haunch): roots along a..b, each lying at `a0` turning to
// `a1` along the line, lengths and widths from the lists in turn, drawn last to first so the first lies on top
function ruff(L, a, b, n, a0, a1, ls, ws, Rm, o = {}) {
  for (let i = n - 1; i >= 0; i--) { const t = n > 1 ? i / (n - 1) : 0; lock(L, [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], lerp(a0, a1, t) + (o.jit ? (hash(i, o.seed || 1) - 0.5) * o.jit : 0), ls[i % ls.length], ws[i % ws.length], Rm, { ...o, base: (o.base ?? 0.5) + (o.step ?? 0.04) * (n - 1 - i) }); }
}
// short hair lying on a mass: a few clustered breaks in the coat that follow the way it grows (a dark nick with a lit
// lip), kept to the form's mask
function nap(L, m, pts, a, Rm, o = {}) { for (const q of pts) { const e = add(q, dir(a), o.l ?? 4); engrave(L, [q, add(q, dir(a + 25), (o.l ?? 4) * 0.5), e], Rm, m, { dark: o.dark ?? 1, light: o.light ?? 4 }); } }

// the side of a mass toward the light lifted a step up the ramp, so the lit front of him reads off the den's warm wall;
// the side away from it is left alone
const LIFT = (x, y, v) => (v > 0.56 ? v + 0.11 : v);

// ---------------------------------------------------------------- the legs
// the paw: four toes on the ground, a knuckle each, the pads under them, the claws hooked into the boards
function paw(L, ball, pitch, far, o = {}) {
  // the toes: three seen from the side, each a knuckle on the ground with a claw hooked into the boards; the pads under
  const b = far ? FAR : 0, J = joint(ball, 90 + pitch, 5);   // s toward the toes, t down to the floor
  const m = sculpt(L, J.pts([[-6, -5], [1, -6.6], [8, -6.2], [14, -4.4], [17, -1], [16.4, 2.6], [10, 4.2], [0, 4.2], [-6.4, 1.6]]), R, { bevel: 2.4, base: 0.5 + b, contrast: 0.66, dome: 0.14 });
  for (const sx of [5.4, 10.4]) engrave(L, [J.at(sx, -5.6), J.at(sx + 1.4, -1), J.at(sx + 1, 3)], R, m, { dark: 0, light: 3 });   // the clefts between the toes
  inlay(L, m, (t) => t.poly(J.pts([[-4, 2.8], [15, 2.4], [15.4, 4.6], [-5, 4.6]]), R[0]));                                   // the pads, on the floor
  if (o.claws !== false) for (const [sx, t] of [[15.6, -0.6], [11.4, -3], [6.4, -4]]) claw(L, J.at(sx, t), J.a - 20, 6.4, 2.6, 1, far);
  return m;
}
function leg(L, g, far, p) {
  const b = far ? FAR : 0, { root, knee, hock, ball } = g;
  const Jt = joint(root, angOf(root, knee)), Js = joint(knee, angOf(knee, hock)), Jm = joint(hock, angOf(hock, ball));
  const TH = len(sub(knee, root)), SH = len(sub(hock, knee)), MT = len(sub(ball, hock));
  const back = (J) => (J.n[0] < 0 ? 1 : -1);   // which sign of t is the back of the limb
  // the long bone of the foot, lean as a hound's, the tendon down its back
  const bm = back(Jm), mm = sculpt(L, Jm.pts([[-3, -bm * 4.6], [MT * 0.45, -bm * 3.6], [MT + 1, -bm * 4.4], [MT + 1, bm * 4.4], [MT * 0.4, bm * 3.4], [-2, bm * 5]]), R, { bevel: 2.6, base: 0.5 + b, contrast: 0.54 });
  engrave(L, [Jm.at(2, bm * 2), Jm.at(MT - 3, bm * 1.6)], R, mm, { dark: 1, lip: false });
  paw(L, ball, g.pitch, far);
  // the shin: the calf in a knot high on its back, the bone lean down its front, the hock a point of bone behind
  const bs = back(Js), ms = sculpt(L, Js.pts([[-3, -bs * 7], [4, -bs * 6.4], [SH * 0.5, -bs * 4.8], [SH, -bs * 3.8], [SH + 2, -bs * 3], [SH + 4, bs * 2], [SH + 1.6, bs * 4.6], [SH * 0.72, bs * 5.4], [SH * 0.4, bs * 9], [SH * 0.16, bs * 10.4], [-3, bs * 7.6]]), R, { bevel: 4.6, base: 0.5 + b, contrast: 0.54, dome: 0.2, fn: far ? null : LIFT });
  engrave(L, [Js.at(SH * 0.18, bs * 7), Js.at(SH * 0.5, bs * 5.4), Js.at(SH - 1, bs * 3)], R, ms, { dark: 1, light: 4 });   // the tendon off the calf to the hock
  lock(L, Js.at(SH, bs * 3), angOf(knee, hock) - bs * 62, 9, 4.6, R, { base: 0.4 + b, bend: bs * 16, tip: 0.18, crease: false });
  // the thigh: the hamstrings behind, a deep slab running down to the knee, then the quadriceps before, lit, over them
  const bt = back(Jt), mt = sculpt(L, Jt.pts([[-8, -bt * 11], [0, -bt * 12.6], [TH * 0.4, -bt * 12], [TH * 0.75, -bt * 9], [TH + 3, -bt * 6.6], [TH + 4, bt * 3], [TH * 0.75, bt * 9], [TH * 0.42, bt * 14], [TH * 0.1, bt * 16.4], [-6, bt * 15], [-11, bt * 5]]), R, { bevel: 8, base: 0.48 + b, contrast: 0.54, dome: 0.3, fn: far ? null : LIFT });
  const mq = sculpt(L, Jt.pts([[-4, -bt * 11.6], [TH * 0.4, -bt * 11.4], [TH * 0.78, -bt * 8.4], [TH + 2, -bt * 6], [TH + 1, bt * 1], [TH * 0.6, bt * 3], [TH * 0.2, bt * 2.4], [-5, -bt * 2]]), R, { bevel: 8, base: 0.54 + b, contrast: 0.26, dome: 0.2, fn: far ? null : LIFT });
  void mq;
  // fur off the back of the thigh, falling toward the hock
  if (!far) ruff(L, Jt.at(TH * 0.35, bt * 13), Jt.at(TH * 0.85, bt * 7), 3, angOf(root, knee) - bt * 34, angOf(root, knee) - bt * 20, [16, 14, 11], [7.4, 6.6, 5.6], R, { base: far ? 0.32 : 0.42, tip: 0.2, bend: bt * 18, step: 0.03 });
  // the knee, a cap of bone and fur
  sculpt(L, (Mk) => Mk.ellipse(knee[0] - bt * 0.6, knee[1], 6, 6, ON), R, { bevel: 5, base: 0.54 + b, contrast: 0.3, dome: 0.24, fn: far ? null : LIFT });
}

// ---------------------------------------------------------------- the arms
// a wolf's hand at the wrist: a broad palm, three long fingers seen from the side (the fourth hidden behind them) and a
// dewclaw set high, every one ending in a hooked ivory claw out of a dark quick. grip: 'rake' (spread and hooked, the
// claws leading), 'grip' (closed), 'open' (flat and spread), 'hang' (loose). The fingers curl toward `pf` (+1: t > 0 of
// the hand's frame, which is the side a quarter turn clockwise on screen from the way the hand points)
// grip: [how far the fingers fan (deg), how far they crook toward the palm (deg), how long they are]
const GRIP = { rake: [26, 34, 1], grip: [12, 92, 0.84], open: [30, 8, 1.06], hang: [18, 30, 0.96] };
// a form drawn on its own layer and laid over what is under it with a dark parting where it overlaps (a finger over a
// finger, a thumb over the palm), so each reads apart
function apart(L, fn) { const T = new Img(L.w, L.h); fn(T); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { if (T.a(x, y) || !L.a(x, y)) continue; if (T.a(x + 1, y) || T.a(x - 1, y) || T.a(x, y - 1) || T.a(x, y + 1)) L.px(x, y, R[0]); } L.blit(T, 0, 0); }
function hand(L, wr, a, far, grip = 'hang', pf = 1) {
  const b = far ? FAR : 0, J = joint(wr, a, 3), [spread, crook, ext] = GRIP[grip] || GRIP.hang;
  // the palm, broad as a shovel, its leather pad on the palm side
  const pm = sculpt(L, J.pts([[-2, -5.8], [5, -6.4], [9.6, -6], [10.8, 0], [9.6, 6], [5, 6.4], [-2, 5.8]]), R, { bevel: 2.8, base: 0.5 + b, contrast: 0.5, dome: 0.22 });
  inlay(L, pm, (t) => t.poly(J.pts([[3, 3.4 * pf], [9.4, 3 * pf], [10, 6.4 * pf], [3, 6.6 * pf]]), R[1]));
  // the fingers: three, the far one first, each a knuckled digit of two joints with its pad under it and its claw out of
  // the tip, a dark parting between each and the next
  for (const i of [0, 1, 2]) {
    const k = i - 1, t0 = -k * 4 * pf, l1 = 4.8 * ext, l2 = 4 * ext, a1 = a + (k * spread * 0.5 + crook * 0.45) * pf, a2 = a1 + crook * 0.55 * pf;
    const r0 = J.at(9.2, t0), m = add(r0, dir(a1), l1), tip = add(m, dir(a2), l2), w = i === 1 ? 5.2 : 4.8;
    apart(L, (T) => {
      const F1 = joint(r0, a1, 0), F2 = joint(m, a2, 0);
      const f1 = sculpt(T, F1.pts([[-1.6, -w / 2], [l1 * 0.6, -w / 2 - 0.4], [l1 + 1.2, -w / 2 + 0.2], [l1 + 1.2, w / 2 - 0.2], [l1 * 0.6, w / 2 + 0.2], [-1.6, w / 2]]), R, { bevel: 1.6, base: 0.54 + b - i * 0.03, contrast: 0.56 });
      const f2 = sculpt(T, F2.pts([[-0.6, -w / 2 + 0.2], [l2, -w / 2 + 0.8], [l2 + 1, 0], [l2, w / 2 - 0.6], [-0.6, w / 2 - 0.2]]), R, { bevel: 1.4, base: 0.56 + b - i * 0.03, contrast: 0.56 });
      const kn = F1.at(l1 - 0.4, -pf * (w / 2 - 1)), kx = Math.round(kn[0]), ky = Math.round(kn[1]); T.px(kx, ky, R[far ? 4 : 5]); T.px(kx + 1, ky, R[far ? 3 : 4]);   // the knuckle, catching the light on the back
      for (const [F, ll, mm] of [[F1, l1, f1], [F2, l2, f2]]) { const pd = F.at(ll * 0.5, pf * (w / 2 - 0.6)); if (mm.a(Math.round(pd[0]), Math.round(pd[1]))) T.px(Math.round(pd[0]), Math.round(pd[1]), R[0]); }   // the pads
      claw(T, tip, a2 + crook * 0.15 * pf, 9.6 - Math.abs(k) * 1.2, 3.2, pf, far);
    });
  }
  // the thumb: low on the palm side, set apart from the fingers and turned across them, with its own claw
  const th = J.at(3.6, 5.6 * pf), ta = a + 58 * pf;
  apart(L, (T) => { const TJ = joint(th, ta, 0); sculpt(T, TJ.pts([[-1.4, -2.4], [5.6, -2], [6.6, 0], [5.6, 2], [-1.4, 2.6]]), R, { bevel: 1.4, base: 0.52 + b, contrast: 0.56 }); claw(T, TJ.at(6, 0), ta - 24 * pf, 6, 2.8, pf, far); });
  return J;
}
// a claw: dark at the quick, ivory down its length, hooked toward `pf`, a pale glint on its back
function claw(L, q, a, l, w, pf, far) {
  // a curved hook: it leaves the finger along `a` and bends round toward the palm by its point
  const b = far ? FAR : 0, pts = [], n = 6; let c = q;
  for (let i = 0; i <= n; i++) { pts.push(c); c = add(c, dir(a + pf * 70 * (i / n) * (i / n)), l / n); }
  const m = new Img(L.w, L.h); ribbon(m, pts, pts.map((_, i) => Math.max(0.6, w * (1 - i / n) ** 0.9)), () => ON, { flat: true });
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { if (m.d[y * m.w + x]) continue; if ((m.a(x + 1, y) || m.a(x - 1, y) || m.a(x, y + 1) || m.a(x, y - 1)) && L.a(x, y)) L.px(x, y, R[0]); }
  sculpt(L, m, I, { bevel: 1.2, base: 0.58 + b, contrast: 0.56 });
  const k = pts[1]; L.px(Math.round(k[0]), Math.round(k[1]), K[1]); L.px(Math.round(q[0]), Math.round(q[1]), K[0]);   // the quick, dark where it leaves the finger
}
// the fetter: a brass cuff riveted round the wrist, the keepers' chain broken off two links from it
function fetter(L, J, s0, s1, far, sw = 0) {
  const b = far ? FAR : 0, hw = 6.2, m = sculpt(L, J.pts([[s0, -hw], [s1, -hw + 0.4], [s1, hw - 0.4], [s0, hw]]), G, { bevel: 1.4, base: 0.52 + b, contrast: 0.56, spec: !far });
  engrave(L, [J.at(s0 + 1.4, -hw), J.at(s0 + 1.4, hw)], G, m, { dark: 1, light: 5 }); engrave(L, [J.at(s1 - 1.2, -hw), J.at(s1 - 1.2, hw)], G, m, { dark: 1, lip: false });
  if (!far) rivets(L, [J.at((s0 + s1) / 2 - 0.5, -3), J.at((s0 + s1) / 2 - 0.5, 2)], G, m);
  // the broken chain: two links hanging off the cuff's lower edge, a beat behind the swing
  const lo = J.n[1] > 0 ? 1 : -1, r0 = J.at((s0 + s1) / 2, lo * hw), r2 = add(r0, dir(sw), 6);
  chain(L, r0, r2, far ? R.slice(1, 6) : R.slice(2), { pitch: 4, w: 2 });
  return m;
}
// a joint whose t (the breadth across a limb) is scaled by k: the same lengths, a heavier build
const tj = (J, k) => ({ ...J, at: (s, t = 0) => J.at(s, t * k), pts: (list) => list.map(([s, t]) => J.at(s, t * k)) });
// the upper arm: the cap of the shoulder, the long head of the triceps behind (the biggest mass of it) and the biceps
// before, each its own form
function armUpper(L, a, far) {
  const b = far ? FAR - 0.02 : 0, { sh, el } = a, Ju = tj(joint(sh, angOf(sh, el)), 1.14), UA = len(sub(el, sh)), bu = Ju.n[0] < 0 ? 1 : -1;
  const mu = sculpt(L, Ju.pts([[-5, -bu * 8.4], [5, -bu * 9.6], [UA * 0.5, -bu * 9], [UA * 0.82, -bu * 7], [UA + 2, -bu * 6], [UA + 4, bu * 6], [UA + 1, bu * 8.4], [UA * 0.5, bu * 12.6], [UA * 0.2, bu * 13], [-4, bu * 10.6]]), R, { bevel: 7, base: 0.48 + b, contrast: 0.54, dome: 0.3, fn: far ? null : LIFT });
  sculpt(L, Ju.pts([[-2, -bu * 8.6], [6, -bu * 9.6], [UA * 0.55, -bu * 8.6], [UA * 0.85, -bu * 6.4], [UA * 0.8, -bu * 1], [UA * 0.4, bu * 0.6], [2, -bu * 1]]), R, { bevel: 7, base: 0.54 + b, contrast: 0.26, dome: 0.2, fn: far ? null : LIFT });   // the biceps, lit
  sculpt(L, Ju.pts(lathe([[-10, 5.6], [-6, 9.6], [0, 10.6], [6, 9.6], [10, 6]])), R, { bevel: 8, base: 0.54 + b, contrast: 0.32, dome: 0.26, fn: far ? null : LIFT });   // the deltoid
  return mu;
}
// the forearm, the elbow's tuft, the hand and the fetter
function armLower(L, a, far, p, grip, wA, pf = 1) {
  const b = far ? FAR - 0.02 : 0, { sh, el, wr } = a, Ju = joint(sh, angOf(sh, el)), Jf = tj(joint(el, angOf(el, wr)), 1.14);
  const FA = len(sub(wr, el)), bu = Ju.n[0] < 0 ? 1 : -1, bf = Jf.n[0] < 0 ? 1 : -1;
  // the forearm: the muscles bunched thick under the elbow, the wrist lean; long silver guard hair down its back edge
  const mf = sculpt(L, Jf.pts([[-4, -bf * 7.4], [4, -bf * 9], [FA * 0.45, -bf * 7.4], [FA - 5, -bf * 5.4], [FA + 1, -bf * 5], [FA + 1, bf * 5], [FA * 0.55, bf * 6.6], [FA * 0.2, bf * 8.4], [-5, bf * 7.4]]), R, { bevel: 5, base: 0.5 + b, contrast: 0.54, dome: 0.22, fn: far ? null : LIFT });
  sculpt(L, Jf.pts([[-2, -bf * 7.4], [5, -bf * 8.8], [FA * 0.42, -bf * 7.2], [FA * 0.62, -bf * 5.6], [FA * 0.5, -bf * 1], [3, -bf * 0.6]]), R, { bevel: 6, base: 0.56 + b, contrast: 0.26, dome: 0.18, fn: far ? null : LIFT });   // the flexors, lit
  ruff(L, Jf.at(FA * 0.12, bf * 7.4), Jf.at(FA * 0.62, bf * 5.4), 3, angOf(el, wr) - bf * 28, angOf(el, wr) - bf * 16, [13, 12, 10], [5.4, 5, 4.4], far ? R : M, { base: far ? 0.3 : 0.44, tip: 0.3, bend: bf * 14, dark: R[0] });
  hand(L, wr, wA ?? angOf(el, wr), far, grip, pf);
  fetter(L, Jf, FA - 7, FA + 0.6, far, (p.sway || 0) * 6);
  // the elbow: a point of bone and a tuft of guard hair swept back off it
  ruff(L, add(el, Jf.n, bf * 4), add(el, Ju.n, bu * 5), 2, angOf(sh, el) - bu * 56, angOf(sh, el) - bu * 38, [12, 10], [5.4, 4.6], far ? R : M, { base: far ? 0.3 : 0.42, tip: 0.3, bend: bu * 14, dark: R[0] });
  return mf;
}
const arm = (L, a, far, p, grip, wA, pf) => { armUpper(L, a, far); armLower(L, a, far, p, grip, wA, pf); };

// ---------------------------------------------------------------- the tail
function tail(L, g, p) {
  const a = p.tail || TAIL0, r = g.at(-3, -10), pts = [r]; let q = r;
  for (const an of a) { q = add(q, dir(an), D.TAIL); pts.push(q); }
  // the brush: a tapering core along the four joints, then locks lying along it from the root out to the point, the
  // under ones dark, the upper ones silver at their tips; the last lock is the brush's point
  const m = new Img(L.w, L.h); ribbon(m, pts, [11, 15, 16, 13, 7], () => ON, {});
  sculpt(L, m, R, { bevel: 6, base: 0.46, contrast: 0.5, dome: 0.16 });
  for (let i = 0; i < 4; i++) {
    const A = pts[i], B = pts[i + 1], an = angOf(A, B);
    lock(L, add(add(A, dir(an), 4), dir(an + 90), 2.6), an + 12, 13 + i * 1.6, 6.4 - i * 0.4, R, { base: 0.32, tip: 0.2, bend: -6, dark: R[0] });
    lock(L, add(add(A, dir(an), 1), dir(an - 90), 2.6), an - 12, 14 + i * 1.6, 7 - i * 0.4, i < 2 ? R : M, { base: i < 2 ? 0.5 : 0.36, tip: 0.34, bend: 10, dark: R[0] });
  }
  lock(L, add(pts[3], dir(angOf(pts[3], pts[4])), -2), angOf(pts[3], pts[4]) - 2, 21, 7.4, M, { base: 0.4, tip: 0.36, bend: 6, dark: R[0] });
  return pts;
}

// ---------------------------------------------------------------- the trunk
function trunk(L, g, p) {
  const A = (u, v) => g.at(u, v), rib = joint(A(38, 3), 180 - g.lean - g.curl * 0.6, 3);
  // the loins and the flank, tucked in under the ribs as a hound's are; the croup rounded over the haunches
  const body = sculpt(L, [A(-8, -12), A(4, -14), A(20, -14), A(36, -18), A(52, -18), A(61, -8), A(62, 8), A(56, 20), A(44, 26), A(32, 20), A(20, 11), A(8, 11), A(-4, 10), A(-10, 1)], R, { bevel: 11, base: 0.58, contrast: 0.56, dome: 0.42, fn: LIFT });
  // the ribcage: a barrel, the last ribs showing through the short coat of the flank
  const rc = sculpt(L, rib.pts([[-19, -13], [-10, -18], [2, -20], [13, -18], [20, -9], [21, 5], [16, 16], [4, 22], [-9, 19], [-18, 10], [-21, 0]]), R, { bevel: 14, base: 0.6, contrast: 0.4, dome: 0.36, fn: LIFT });
  engrave(L, [A(33, 16), A(24, 10), A(16, 8)], R, body, { dark: 1, light: 3 });   // the belly tucked up under the ribs
  // the breast: a deep keel of muscle under the throat
  sculpt(L, [A(44, 9), A(52, 12), A(60, 14), A(62, 19), A(56, 24), A(46, 22), A(40, 16)], R, { bevel: 6, base: 0.58, contrast: 0.34, dome: 0.2, fn: LIFT });
  // the neck: thick as his thigh, from the top of the chest up into the skull (the mane and the ruff lie over it)
  const nk = new Img(L.w, L.h); ribbon(nk, [A(D.T - 8, 0), g.nb, add(g.hq, dir(g.headA), 4)], [30, 24, 20], () => ON, {});
  sculpt(L, nk, R, { bevel: 8, base: 0.52, contrast: 0.52, dome: 0.26, fn: LIFT });
  return { body, rc };
}
// the bib: the long pale coat of the throat and breast, falling in locks to the breastbone
function bib(L, g, p) {
  const A = (u, v) => g.at(u, v), down = angOf(A(D.T, 18), A(D.T - 28, 20));
  ruff(L, add(g.nb, dir(g.neckA), 8), A(D.T - 12, 20), 6, down + 18, down - 10, [17, 16, 15, 14, 12, 10], [7.4, 7, 6.6, 6, 5.4, 4.8], M, { base: 0.5, tip: 0.3, bend: -14, dark: R[1], step: 0.025 });
}
// the mane: three tiers of long silver guard hair over the nape, the withers and the back, and a fall of it over the
// cap of the shoulder. Each lock: its root (u up the spine, v forward of it), how far it lies round from the spine's
// line toward straight back (deg), its length and breadth. `mane` (the hackles) swings them all up and out
const MANE = {
  back: [[D.T - 2, -6, 40, 28, 9.4], [D.T - 10, -8, 34, 26, 9], [D.T - 18, -10, 28, 24, 8.6], [D.T - 26, -11, 22, 20, 7.6], [D.T - 34, -11, 16, 16, 6.6]],
  mid: [[D.T + 8, -4, 66, 26, 9.4], [D.T + 3, -6, 56, 27, 9.4], [D.T - 4, -8, 46, 25, 9], [D.T - 11, -9, 38, 22, 8], [D.T - 18, -9, 30, 18, 7]],
  front: [[D.T + 16, -2, 96, 21, 8.4], [D.T + 14, -5, 84, 23, 9], [D.T + 10, -7, 72, 24, 9], [D.T + 5, -8, 60, 22, 8.4], [D.T, -8, 48, 19, 7.6]],
  fall: [[D.T + 4, 2, -24, 18, 8], [D.T, -1, -12, 17, 7.6], [D.T - 5, -3, 0, 15, 7], [D.T - 10, -4, 8, 13, 6.4]],
};
function mane(L, g, p, front) {
  const A = (u, v) => g.at(u, v), up = p.mane || 0, back = angOf(A(D.T, 0), A(0, 0)), sw = (p.sway || 0) * 2;
  // a tier: broad clumps that curl as they fall, their tips blunt and only a step paler than their roots (guard hair, not
  // spines), each laid over the one behind it
  const tier = (list, base, step, bend, rm = M) => list.slice().reverse().forEach(([u, v, k, l, w], i) => lock(L, A(u, v), back - k - up * (24 + k * 0.3) + sw, l * 1.12 * (1 + up * 0.14), w * 1.2, rm, { base: base + step * i, tip: 0.16, point: 0.8, contrast: 0.5, bevel: w * 0.46, bend: bend * 1.15 * (1 - up * 0.5), dark: M[0] }));
  if (!front) { tier(MANE.back, 0.44, 0.02, 18); tier(MANE.mid, 0.48, 0.025, 22); return; }
  tier(MANE.fall, 0.48, 0.03, 10);
  tier(MANE.front, 0.52, 0.03, 26);
}
function mantle(L, g, p) {
  // a capelet: from the throat over the cap of the near shoulder and the withers, its torn hem lying across the back
  // under the mane (and swinging a beat behind him)
  const A = (u, v) => g.at(u, v), sw = p.sway || 0, s = (q, k) => add(q, [-sw * k, Math.abs(sw) * 0.3 * k]);
  const top = [A(D.T + 1, 8), A(D.T + 2, -4), A(D.T - 10, -15), A(D.T - 24, -16)];
  const hem = [s(A(D.T - 13, 13), 0.6), s(A(D.T - 20, 2), 1.2), s(A(D.T - 30, -10), 2), s(A(D.T - 40, -17), 2.6)];
  drape(L, top, hem, W, { folds: 3.2, depth: 0.42, base: 0.44, phase: 0.2 + sw * 0.05, lean: 0.3, rag: 5, seed: 5, turn: 0.12 });
}
// the sash at his loins: a band round the hip knotted at the side, its two ends streaming back
function sash(L, g, p) {
  // a band of crimson round his loins, knotted behind the hip; its two ends hang down the back of the haunch and swing
  // a beat behind him
  const A = (u, v) => g.at(u, v), sw = p.sway || 0;
  // the band wraps the hip and sags at the front; it is pulled into creases that fan out from the knot behind
  const band = sculpt(L, [A(9, -14), A(10, -5), A(9, 4), A(6, 13), A(-3, 12), A(-1, 3), A(-1, -6), A(-2, -14)], W, { bevel: 2.4, base: 0.5, contrast: 0.5, dome: 0.2 });
  for (const [u1, k] of [[6, 0], [2, 1], [-1, 2]]) engrave(L, [A(4 + k * 0.6, -12), A(u1 + 2, -4 + k), A(u1, 4 + k * 2), A(u1 - 2, 10)], W, band, { dark: 1, light: 3 });
  const k = A(4, -14), dn = (q, x, y) => add(q, [x - sw * (y / 6), y - Math.abs(sw) * 0.6]);
  // the two ends: narrow at the knot, flaring and twisting as they hang, the folds running down them on a slant
  drape(L, [add(k, [-2, 1]), add(k, [3, 2])], [dn(k, -15, 30), dn(k, -2, 34)], W, { folds: 2.2, depth: 0.4, base: 0.44, rag: 3, seed: 9, turn: 0.26, lean: 0.9, phase: 0.3 });
  drape(L, [add(k, [-4, -1]), add(k, [0, 1])], [dn(k, -24, 21), dn(k, -12, 26)], W, { folds: 1.8, depth: 0.36, base: 0.34, rag: 3, seed: 4, turn: 0.26, lean: -0.7, phase: 0.6 });
  sculpt(L, (Mk) => Mk.ellipse(k[0], k[1] + 1, 4, 3.6, ON), W, { bevel: 1.6, base: 0.58, contrast: 0.56, dome: 0.2 });   // the knot
}
// the collar: the Menagerie's strap of black leather buckled round his throat, a brass ring at the front, and from it
// on a gold chain the remnant of his crown: half a circlet, its tines hung downward, a garnet in it
function collar(L, g, p, chainOnly) {
  const A = (u, v) => g.at(u, v), c0 = add(g.nb, dir(g.neckA), 4), J = joint(c0, g.neckA, 3), ring = J.at(0.6, 10.6);
  if (!chainOnly) {
    const m = sculpt(L, J.pts([[-2, -9.6], [2, -10], [2.6, 9.6], [-2, 10]]), LE, { bevel: 1.2, base: 0.6, contrast: 0.56 });
    rivets(L, [J.at(-0.6, -4), J.at(-0.6, 2)], G, m);
    return;
  }
  sculpt(L, (Mk) => { Mk.ellipse(ring[0], ring[1], 2.6, 2.6, ON); }, G, { bevel: 1.2, base: 0.6, contrast: 0.56, spec: true });
  if (p.crown === false) return;
  // the chain to the crown, swinging a beat behind him
  const sw = p.sway || 0, cr = add(A(D.T - 16, 22), [-sw * 2.4, 0]);
  chain(L, add(ring, [0, 2]), add(cr, [-3, -2]), G.slice(1), { pitch: 4, w: 2, sag: 1.6 });
  crownRemnant(L, cr, -sw * 4);
}
// half a crown, hung by its broken ends: the band, and three tines pointing down from it, a garnet in the middle one
function crownRemnant(L, c, a = 0) {
  // half a circlet hung by its broken end: the band curving, three tines standing off it, a garnet set in the band
  const J = joint(c, 120 + a, 0);   // s along the band from the break, t up off it (toward the tines: t < 0)
  const band = sculpt(L, J.pts([[-7.4, -1.4], [0, -2.6], [7.6, -1.6], [8, 2], [0, 1.2], [-7, 2.4]]), G, { bevel: 1.2, base: 0.58, contrast: 0.6, spec: true });
  engrave(L, [J.at(-6, 0.6), J.at(6.4, 0.4)], G, band, { dark: 2, lip: false });
  for (const [sx, l] of [[-5, 4.6], [0.6, 7], [6, 5]]) sculpt(L, J.pts([[sx - 1.8, -1.6], [sx - 0.4, -1.6 - l], [sx + 0.6, -1.6 - l], [sx + 1.8, -1.6]]), G, { bevel: 1, base: 0.56, contrast: 0.6, spec: true });
  const gm = J.at(0.4, 0); L.rect(Math.round(gm[0]) - 1, Math.round(gm[1]) - 1, 2, 2, W[3]); L.px(Math.round(gm[0]) - 1, Math.round(gm[1]) - 1, W[4]);
  const br = J.at(-7.6, 0.4); L.px(Math.round(br[0]), Math.round(br[1]), G[1]);   // the break
}

// ---------------------------------------------------------------- the head
// a joint whose s and t are scaled by k (the head is drawn a tenth larger than it was laid out)
const HS = 1.1;
const sj = (o, a, q, k = HS) => { const J = joint(o, a, q); return { ...J, at: (s, t = 0) => J.at(s * k, t * k), pts: (list) => list.map(([s, t]) => J.at(s * k, t * k)), st: (x, y) => { const [s, t] = J.st(x, y); return [s / k, t / k]; } }; };
// built in its own frame: the origin where the skull meets the neck, s forward along the muzzle, t down. 50 px from the
// back of the skull to the nose: a third of him, as a wolf's is
function head(L, g, p) {
  const J = sj(g.hq, g.headA, 3), at = (s, t) => J.at(s, t), P = (s, t) => { const c = J.at(s, t); return [Math.round(c[0]), Math.round(c[1])]; };
  const jaw = clamp(p.jaw ?? 0.15), ear = p.ear || 0, lit = !!p.lit, mf = furFn(J.a + 180, { w: 4, l: 6, amp: 0.09, seed: 21 });
  // the far ear, behind the skull, a step down the ramp
  earPart(L, J, 10, -13, J.a + 104 + ear, true);
  // the lower jaw, hinged under the ear: it drops open by `jaw`; the tusks stand up out of its front
  const Jj = sj(at(8, 7), J.a - jaw * 34, 3);
  if (jaw > 0.1) {   // the mouth's inside: the roof, the tongue lying in the jaw
    L.poly([at(12, 5), at(44, 3), ...Jj.pts([[35, -1.6], [8, -1]])], W[0]);
    sculpt(L, Jj.pts([[10, -1.6], [26, -2.4], [31, -0.6], [26, 1.4], [10, 1.6]]), W, { bevel: 1.4, base: 0.62, contrast: 0.5 });
  }
  const mj = sculpt(L, Jj.pts([[-4, -3.4], [10, -3.4], [33, -2.6], [36.4, -0.6], [35, 2.6], [27, 4.4], [12, 6], [2, 6.4], [-5, 3]]), R, { bevel: 2.4, base: 0.4, contrast: 0.6, fn: mf });
  engrave(L, [Jj.at(10, 3), Jj.at(26, 2)], R, mj, { dark: 1, lip: false });
  for (const [sx, h, w, k] of [[31, 9, 3.4, 1], [22, 3, 2, 0]]) { const q = Jj.at(sx, -2.6), TJ = sj(q, J.a + 180 - jaw * 34 + 14 * k, 0); sculpt(L, TJ.pts([[0, -w / 2], [h * 0.6, -w / 2 + 0.2], [h, k ? 1 : 0], [h * 0.7, w / 2 + 0.4], [0, w / 2 + 0.4]]), I, { bevel: 1, base: 0.62, contrast: 0.5 }); }
  // the skull and the muzzle: one form: the crown, the brow standing out over the eye, the stop, the long bridge, the
  // nose; the cheek bulging over the hinge of the jaw
  const sk = sculpt(L, J.pts([[-6, -2], [-5, -10], [0, -16], [8, -17.6], [16, -16], [21, -12.6], [24.6, -9], [31, -8], [40, -7], [45, -6], [47.6, -3.6], [48, 0], [46.6, 2.6], [40, 4], [30, 5], [22, 7.6], [14, 10.4], [6, 11.4], [-2, 8.4], [-6, 4]]), R, { bevel: 3.6, base: 0.5, contrast: 0.66, dome: 0.14, fn: mf });
  // the bridge of the nose catches the light; the cheek is a mass of its own over the jaw
  engrave(L, [at(25, -8.2), at(34, -7.2), at(43, -6)], R, sk, { dark: 5, lip: false });
  sculpt(L, J.pts([[10, 1], [18, -1.4], [24, 1], [24, 5.6], [16, 9.6], [9, 8]]), R, { bevel: 2.6, base: 0.46, contrast: 0.6, dome: 0.16 });
  // the brow: a shelf of bone with its shadow under it, the eye sunk in that shadow
  sculpt(L, J.pts([[13, -14.6], [20, -12.6], [24.6, -8.8], [21, -6.4], [14, -8]]), R, { bevel: 2, base: 0.62, contrast: 0.56 });
  engrave(L, [at(14, -7.2), at(19, -6), at(24, -7.6)], R, sk, { dark: 0, lip: false });
  const [ex, ey] = P(19.4, -4.6);
  L.rect(ex - 4, ey - 2, 8, 4, R[0]);
  // the eye: an ember under the brow, the iris round a black slit; roused, it blazes and runs a spark along the lid
  L.rect(ex - 3, ey - 1, 6, 2, E[3]); L.rect(ex - 2, ey - 1, 4, 1, E[4]); L.px(ex + 2, ey, E[2]); L.px(ex - 3, ey, E[2]); L.px(ex + 3, ey - 1, E[2]);
  L.px(ex, ey, R[0]); L.px(ex, ey - 1, E[2]);   // the pupil, a slit
  if (lit) { L.px(ex - 1, ey - 1, E[5]); L.px(ex + 1, ey - 1, E[5]); L.rect(ex - 4, ey - 2, 8, 1, E[2]); L.px(ex + 4, ey - 1, E[3]); L.px(ex - 2, ey, E[4]); }
  // the old scar: from the brow through the eye's corner down to the lip, the lip split by it
  engrave(L, [at(16, -12), at(21, -3), at(24, 4)], W, sk, { dark: 2, lip: false });
  // the nose: black leather with a wet glint
  sculpt(L, J.pts([[43.4, -6.4], [47, -5.6], [49, -3], [48.6, 0.4], [46, 1.6], [43, 0.4]]), R, { bevel: 1.2, base: 0.14, contrast: 0.5 });
  { const [x, y] = P(46.4, -4.6); L.px(x, y, R[5]); L.px(x + 1, y, R[4]); L.px(x, y + 1, R[3]); }
  // the lip, black and curled up off the teeth in a snarl; the upper fang, the teeth along the jaw, the incisors
  engrave(L, [at(47, 2.4), at(40, 3.8), at(30, 4.8), at(22, 7.4)], R, sk, { dark: 0, lip: false });
  for (const [sx, h, w] of [[39, 9.6, 3.6], [31, 3.4, 2.2], [45.4, 3, 1.8]]) { const q = at(sx, 3.2), TJ = sj(q, J.a - 90 + 6, 0); sculpt(L, TJ.pts([[0, -w / 2], [h * 0.6, -w / 2 + 0.2], [h, 0], [h * 0.6, w / 2 + 0.2], [0, w / 2 + 0.4]]), I, { bevel: 1, base: 0.66, contrast: 0.46 }); }
  // the cheek ruff: long hair off the cheek and the hinge of the jaw, swept back down the neck
  ruff(L, at(14, 9), at(2, 2), 5, J.a + 218, J.a + 192, [20, 19, 17, 15, 13], [7.6, 7.6, 7, 6.4, 6], M, { base: 0.48, tip: 0.32, bend: 12, dark: R[0], step: 0.03 });
  // the near ear
  earPart(L, J, 5, -13, J.a + 112 + ear, false);
  // the diadem: a band of gold across the brow, antler tines standing up off it, the hind one sheared to a split stump
  if (p.diadem !== false && p.crown !== false) diadem(L, J);
  return J;
}
// a tall ear: the outer coat, the inside dark with a tuft of pale hair in it
function earPart(L, J, s, t, a, far) {
  const b = far ? FAR - 0.06 : 0, E0 = sj(J.at(s, t), a, 3);   // s up the ear, t across it
  const m = sculpt(L, E0.pts([[-2, -6.4], [8, -6], [16, -3.4], [21, -0.4], [17, 2.4], [8, 5], [-2, 5.4]]), R, { bevel: 2.4, base: 0.5 + b, contrast: 0.66 });
  if (!far) { inlay(L, m, (tl) => tl.poly(E0.pts([[1, -2.4], [9, -2.4], [16, -0.6], [10, 2.4], [1, 3]]), W[1])); lock(L, E0.at(1, 1.6), a + 8, 12, 4.4, M, { base: 0.5, tip: 0.3, shade: false, crease: false }); }
}
function diadem(L, J) {
  sculpt(L, J.pts([[4, -15.6], [11, -17], [18, -15.6], [23.4, -11.6], [23.6, -9.4], [18, -12.8], [11, -14.2], [4, -13.4]]), G, { bevel: 1.2, base: 0.56, contrast: 0.56, spec: true });
  for (const [sx, t, a, l, w] of [[19.6, -14, 50, 10, 3.6], [13, -16, 70, 13, 3.8], [6.4, -15.4, 104, 4.6, 3.6]]) {
    const T0 = sj(J.at(sx, t), J.a + a, 3);
    sculpt(L, T0.pts([[0, -w / 2], [l * 0.6, -w / 2 + 0.5], [l, -0.4], [l, 0.6], [l * 0.6, w / 2], [0, w / 2]]), G, { bevel: 1, base: 0.54, contrast: 0.56, spec: true });
    if (l > 9) { const k = T0.at(l * 0.5, 0.6); lock(L, k, J.a + a - 40, 5, 2.6, G, { base: 0.5, tip: 0.1, shade: false, point: 0.5, crease: false }); }
  }
  { const T0 = sj(J.at(6.4, -15.4), J.a + 104, 3), q = T0.at(4, 0); L.px(Math.round(q[0]), Math.round(q[1]), G[1]); L.px(Math.round(q[0]), Math.round(q[1]) + 1, G[2]); }   // the split in the sheared tine
  const gm = J.at(22.6, -10.6); L.rect(Math.round(gm[0]) - 1, Math.round(gm[1]) - 1, 3, 3, W[2]); L.rect(Math.round(gm[0]) - 1, Math.round(gm[1]) - 1, 2, 2, W[3]); L.px(Math.round(gm[0]) - 1, Math.round(gm[1]) - 1, W[4]);
}

// the diadem off his head: its band's middle at c, its tines standing off it along rig angle a + 90
function diademAt(L, c, a) { const J0 = joint(c, a, 3), m = J0.at(14 * HS, -14 * HS); diadem(L, sj([2 * c[0] - m[0], 2 * c[1] - m[1]], a, 3)); }

// ---------------------------------------------------------------- the curse going out of him
// the pelt sloughing off: the figure cut into tufts (cells along the way the coat lies), the higher first; each lets
// go, sags a few pixels and is gone, so what is under it shows through the gaps. k 0 whole .. 1 gone
function slough(img, k, floor) {
  const out = new Img(img.w, img.h), b = img.bounds(); if (!b) return out;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    const c = img.get(x, y); if (!(c >>> 24)) continue;
    const cx = Math.floor((x + Math.floor(y / 5) * 2) / 6), cy = Math.floor(y / 5), h = (floor - y) / (b.h || 1), at = 0.12 + hash(cx, cy, 5) * 0.5 + (1 - h) * 0.3;
    if (k >= at) continue;
    const sag = Math.round(Math.max(0, k - at + 0.3) * 14);
    if (y + sag < floor) out.px(x, y + sag, c);
  }
  return out;
}
// what the curse leaves: an old man lying on his face, his white hair spread on the boards, the torn crimson mantle over
// his back, one thin hand stretched out ahead of him toward the crown he lost
const SKN = [SK[0], SK[1], SK[2], SK[3]], HR = [R[3], R[4], R[5], R[6], M[5], M[6]];
function oldMan(L, c) {
  const J = joint(c, 90, 0);   // s along him (his head forward), t down (the floor at t = 0)
  sculpt(L, J.pts([[-34, -5], [-20, -8], [-8, -10], [-8, -1], [-34, 0]]), FG.nightblue, { bevel: 1.8, base: 0.44, contrast: 0.6 });                  // his legs, in torn hose
  sculpt(L, J.pts([[-38, -4], [-33, -6], [-32, -1], [-38, 0]]), SKN, { bevel: 1, base: 0.5 });                                                       // a bare heel
  sculpt(L, J.pts([[-10, -11], [2, -14], [12, -14], [18, -10], [18, -1], [-10, 0]]), SKN, { bevel: 2.4, base: 0.48, contrast: 0.6, dome: 0.12 });    // his back, thin
  for (const sx of [0, 5, 10]) engrave(L, [J.at(sx, -13), J.at(sx + 2, -7)], SKN, null, { dark: 1, lip: false });                                    // the ribs under the skin
  drape(L, [J.at(16, -12.6), J.at(2, -15), J.at(-10, -12)], [J.at(20, -3), J.at(0, -2), J.at(-24, -4)], W, { folds: 2.4, depth: 0.42, base: 0.44, rag: 3, seed: 7 });   // the mantle
  sculpt(L, J.pts([[18, -10], [24, -12.6], [31, -12], [34, -7], [33, -1], [19, 0]]), SKN, { bevel: 2.4, base: 0.5, contrast: 0.6, dome: 0.16 });    // the head, face down
  const ear = J.at(25, -7); L.rect(Math.round(ear[0]) - 1, Math.round(ear[1]) - 1, 3, 3, SKN[1]); L.px(Math.round(ear[0]), Math.round(ear[1]) - 1, SKN[2]);
  // his hair, long and white, fallen forward over the boards in locks, and his beard spread under his face
  for (const [sx, t, a, l] of [[20, -11, 74, 12], [24, -12.6, 84, 13], [28, -12, 94, 12], [31, -10, 110, 10], [33, -6, 130, 7]]) lock(L, J.at(sx, t), J.a + a - 90, l, 4.4, HR, { base: 0.62, tip: 0.2, bend: 16, dark: SKN[0], crease: false });
  lock(L, J.at(32, -2), J.a + 8, 9, 4, HR, { base: 0.56, tip: 0.2, bend: -6, dark: SKN[0], crease: false });
  sculpt(L, J.pts([[26, -1.8], [36, -2.4], [46, -2.4], [52, -3.4], [54, -1], [48, 0], [26, 0]]), SKN, { bevel: 1.2, base: 0.56, contrast: 0.56 });    // the arm reaching out
  sculpt(L, J.pts([[52, -4.4], [58, -4.6], [60, -2], [58, 0], [52, 0]]), SKN, { bevel: 1, base: 0.62, contrast: 0.56 });                               // the hand, open
}
// the lunar seal that hangs over him when he howls his pack up: a crescent cupping a three-pointed star, in the colour
// of the coat of the wolf that answers
function sealArt(L, c, Rm) {
  const [x, y] = c;
  sculpt(L, (Mk) => { Mk.ellipse(x, y + 2, 15, 13, ON); for (let j = -16; j <= 10; j++) for (let i = -16; i <= 16; i++) { const u = (i + 0.5) / 13, v = (j + 0.5 + 6) / 12; if (u * u + v * v <= 1) Mk.px(x + i, y + j, 0); } }, Rm, { bevel: 1.6, base: 0.6, contrast: 0.6, spec: true });
  for (const [a, l] of [[180, 14], [125, 9], [235, 9]]) { const J = joint([x, y - 2], a, 0); sculpt(L, J.pts([[0, -2.4], [l * 0.7, -1], [l, 0], [l * 0.7, 1], [0, 2.4]]), Rm, { bevel: 1, base: 0.66, contrast: 0.56, spec: true }); }
  sculpt(L, (Mk) => Mk.ellipse(x, y - 2, 3, 3, ON), Rm, { bevel: 1.2, base: 0.8, contrast: 0.4 });
}

// the way a hand points: given, or (an arm put out by its reach) that reach's angle turned by the wrist's bend, or on
// along the forearm
function handA(p, g, far) { const w = far ? p.wF : p.wN, r = far ? p.reachF : p.reachN, a = far ? g.armF : g.armN; return r ? r[0] + (r[2] || 0) : w ?? angOf(a.el, a.wr); }

// ---------------------------------------------------------------- the whole figure
const SM = PH.smear;
export function drawWolf(p) {
  const Fr = new Frame(420, 320, 210, 262), g0 = solve(p), T = (q) => Fr.P(q), sep = R[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), wr: T(a.wr) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), hock: T(l.hock), ball: T(l.ball), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), nb: T(g0.nb), hq: T(g0.hq), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF) };
  const sk = new Set(p.skip || []), part = (nm, fn, o) => { if (!sk.has(nm)) Fr.part(fn, o); };
  if (p.smearB) part('smear', (L) => claws(L, p.smearB.map(T), p.smearBW || 9, p.smearBSide ?? 1, { rake: p.smearRake, grow: p.smearGrow }));
  let tl = null;
  part('tail', (L) => { tl = tail(L, g, p); }, { sep: INK });
  part('armF', (L) => arm(L, g.armF, true, p, p.gF || 'hang', handA(p, g0, true), p.pfF ?? 1), { sep: INK });
  part('legF', (L) => leg(L, g.legF, true, p), { sep: INK });
  part('trunk', (L) => trunk(L, g, p), { sep, sepAll: true });
  part('legN', (L) => leg(L, g.legN, false, p), { sep });
  part('sash', (L) => sash(L, g, p), { sep });
  part('mantle', (L) => mantle(L, g, p), { sep });
  part('maneB', (L) => mane(L, g, p, false), { sep });
  part('collar', (L) => collar(L, g, p, false), { sep });
  part('maneF', (L) => mane(L, g, p, true), { sep });
  part('bib', (L) => bib(L, g, p), { sep });
  if (p.smear) part('smearN', (L) => claws(L, p.smear.map(T), p.smearW || 9, p.smearSide ?? 1, { rake: p.smearRake, grow: p.smearGrow }));   // behind his head and the arm that made it
  if (!p.armOver) part('armNU', (L) => armUpper(L, g.armN, false), { sep });
  if (!p.top) part('head', (L) => head(L, g, p), { sep });
  part('crown', (L) => collar(L, g, p, true), { sep });
  part('armNL', (L) => { if (p.armOver) armUpper(L, g.armN, false); armLower(L, g.armN, false, p, p.gN || 'hang', handA(p, g0, false), p.pfN ?? 1); if (p.crownHand) { const w = g.armN.wr, wa = handA(p, g0, false); chain(L, add(w, dir(wa), 6), add(w, dir(wa + 90), 16), G.slice(1), { pitch: 4, w: 2 }); crownRemnant(L, add(w, dir(wa + 90), 20), wa + 30); diademAt(L, add(w, dir(wa), 12), wa - 90); } }, { sep });
  if (p.top) part('head', (L) => head(L, g, p), { sep, sepAll: true });
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep: (c) => E.includes(c) || SM.includes(c) });
  despeckle(Fr.img, { keep: (c) => E.includes(c) || c === W[4] });
  if (p.crumble) Fr.img = slough(Fr.img, p.crumble, Fr.oy + 1);
  if (p.man) { const L = Fr.layer(); oldMan(L, T([4, 0])); rim(L, { up: 1, cap: 1 }); Fr.img.blit(L, 0, 0, { under: true }); }
  if (p.bite) { const L = Fr.layer(); for (const q of p.bite) splinters(L, T(q)[0], Fr.oy, q[2] || 5); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const tip = (a, w) => add(a.wr, dir(w ?? angOf(a.el, a.wr)), 26);
  // the whole part of the smear (its first third is only a broken tail): a blow lands there and nowhere else
  const sw = p.smear || p.smearB, sp = {}; if (sw) { const q = sw.slice(Math.floor(sw.length * 0.34)), xs = q.map((v) => v[0]), ys = q.map((v) => v[1]), w2 = (p.smear ? p.smearW : p.smearBW) || 9; sp.sa = [Math.min(...xs) - w2 / 2, Math.min(...ys) - w2 / 2]; sp.sb = [Math.max(...xs) + w2 / 2, Math.max(...ys) + w2 / 2]; }
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { ...sp, head: g0.hq, hip: g0.hip, claw: tip(g0.armN, handA(p, g0, false)), clawF: tip(g0.armF, handA(p, g0, true)), jaw: add(g0.hq, dir(g0.headA), 30), nape: g0.at(D.T - 4, -8), tail: tl ? [tl[4][0] - Fr.ox, tl[4][1] - Fr.oy] : g0.hip } };
}
// the claws' wake: one hard-edged crescent on the move's own arc (frame pixels, tail first), `w` px at its fullest, in the
// four hard tones of the smear (the body, two paler bands, the white rim on the outer side: `side` +1 / -1). It grows
// from a hard point at the tail and is cut square at the head; no stipple. A raking claw (`rake`) splits its head half
// into the three tracks of the claws that made it, a fist (`rake` false) leaves one broad wake
function claws(L, pts, w, side = 1, o = {}) {
  const n = pts.length - 1, acc = [0]; let tot = 0; for (let i = 0; i < n; i++) { tot += len(sub(pts[i + 1], pts[i])); acc.push(tot); }
  const wAt = (t) => w * Math.min(1, t * (o.grow ?? 1.6)) ** 0.85 * (t > 0.94 ? 0.55 + 0.45 * (1 - t) / 0.06 : 1);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  for (let y = Math.floor(y0 - w); y <= Math.ceil(y1 + w); y++) for (let x = Math.floor(x0 - w); x <= Math.ceil(x1 + w); x++) {
    let best = null;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], e = sub(b, a), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = clamp(((x + 0.5 - a[0]) * e[0] + (y + 0.5 - a[1]) * e[1]) / l2), q = [a[0] + e[0] * t, a[1] + e[1] * t], d = Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]);
      if (!best || d < best.d) { const l = Math.sqrt(l2), nn = [(-e[1] / l) * side, (e[0] / l) * side]; best = { d, k: (x + 0.5 - q[0]) * nn[0] + (y + 0.5 - q[1]) * nn[1], t: (acc[i] + t * l) / tot }; } }
    const hw = wAt(best.t) / 2; if (best.t <= 0 || best.t >= 1 || Math.abs(best.k) > hw) continue;
    const k = best.k / (hw || 1);   // -1 the inner edge .. +1 the outer rim
    if (o.rake !== false && best.t > 0.5 && hw > 2.4 && (Math.abs(k - 0.36) < 0.13 || Math.abs(k + 0.3) < 0.13)) continue;   // the gaps between the claws' tracks
    L.px(x, y, SM[k > 0.68 ? 3 : k > 0.3 ? 2 : k > -0.2 ? 1 : 0]);
  }
}
// planks split where claws or fists have bitten into the boards: a lip of splinters heaved up on each side of x
function splinters(L, x, y0, hw = 5) {
  const WD = ENV.wood; x = Math.round(x);
  for (const side of [-1, 1]) [3, 4, 2, 1].forEach((h, i) => { const xx = x + side * (hw + i); for (let k = 0; k < h; k++) L.px(xx, y0 - k, k === h - 1 ? WD[5] : side > 0 && i > 1 ? WD[2] : WD[3]); });
  L.hline(x - hw, x + hw, y0, WD[0]); L.px(x - hw - 6, y0 - 1, WD[4]); L.px(x + hw + 6, y0 - 2, WD[4]); L.px(x + hw + 6, y0 - 1, WD[3]);   // the gash, and two chips thrown
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const TAIL0 = [300, 318, 332, 344];
export const BASE = { hip: [-2, -64], lean: 26, curl: 16, crane: 36, head: 86, fn: [14, 0, 0], ff: [-20, 0, 0], hN: [42, -56], hF: [22, -48], gN: 'open', gF: 'rake', wN: 56, wF: 30, jaw: 0.24, tail: TAIL0, sway: 0, mane: 0 };
export const pose = (o) => ({ ...BASE, ...o });
// where a claw's points are in a pose (world px): the wrist on along the hand
const tipOf = (p, far) => { const g = solve(p), a = far ? g.armF : g.armN; return add(a.wr, dir(handA(p, g, far)), 26); };
// the path a claw swept from one pose to the next: a curve bowed out by `bow` px (to the swing's outside)
function sweep(p0, p1, bow = 18, far = false, n = 12) {
  const a = tipOf(p0, far), b = tipOf(p1, far), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = sub(b, a), l = len(d) || 1, c = add(m, [d[1] / l, -d[0] / l], bow);
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });
}
const tl = (k, o = 0) => TAIL0.map((a, i) => a + k * (i + 1) * 0.6 + o);

export function anims() {
  const A = {}, P = pose;
  // ---- at rest: the breath runs up him (the hips, the ribs, the shoulders, the head), the hackles stir with it, the
  // tail and the cloth a beat behind
  const BR = [[0, 16, 86, 0, 0, 0], [-1, 15, 87, 0.04, 0.3, 2], [-2, 14, 88, 0.08, 0.6, 4], [-2, 14, 88, 0.08, 0.5, 3], [-1, 15, 87, 0.04, 0.1, 0], [0, 16, 86, 0, -0.2, -2]];
  A.idle = { loop: true, frames: BR.map(([y, c, h, m, sw, t], i) => f(10, P({ hip: [-2, -64 + y], curl: c, head: h, mane: m, sway: sw, tail: tl(t), jaw: i === 2 || i === 3 ? 0.3 : 0.24, hN: [42, -56 + y], hF: [22, -48 + y * 0.5] }))) };
  // ---- the prowl: an upright stalk on his toes; a planted foot goes back 7 px a frame, as the floor does under him
  const PL = [14, 7, 0, -7, -14], SW = [[-8, -6, 14], [4, -11, 0], [16, -5, -12]], ft = (i) => (i < 5 ? [PL[i] - 3, 0, 0] : [SW[i - 5][0] - 3, SW[i - 5][1], SW[i - 5][2]]);
  const BOB = [-62, -63, -65, -64, -62, -63, -65, -64];
  A.walk = { loop: true, extra: { adv: [7, 7, 7, 7, 7, 7, 7, 7] }, frames: BOB.map((y, i) => { const s = Math.sin((i / 8) * Math.PI * 2); return f(7, P({ hip: [0, y], lean: 28, curl: 15, head: 86 + (i % 4 === 0 ? 1 : 0), fn: ft(i), ff: ft((i + 4) % 8), hN: [40 - s * 10, -56 + (y + 64)], hF: [24 + s * 10, -50 + (y + 64)], sway: 1 + s * 0.6, tail: tl(s * 3), mane: 0.04 })); }) };
  // ---- the run: down on all fours, a gallop; a planted paw goes back 10 px a frame
  const G = { lean: 72, curl: 4, crane: 10, head: 96, jaw: 0.3, ear: 26, gN: 'open', gF: 'open', wN: 64, wF: 64, mane: 0.1 };
  const GAL = [
    { hip: [-4, -50], curl: -4, fn: [-30, -8, 10], ff: [-42, -12, 20], hN: [70, -16], hF: [60, -22], tail: [262, 266, 270, 276], sway: 2 },
    { hip: [-4, -46], curl: 6, fn: [-6, -16, 0], ff: [-16, -20, 0], hN: [44, -8], hF: [54, -14], tail: [266, 272, 278, 284], sway: 2.6 },
    { hip: [-4, -48], curl: 16, fn: [16, -10, -10], ff: [8, -8, -10], hN: [34, -8], hF: [44, -8], tail: [272, 280, 290, 300], sway: 3 },
    { hip: [-4, -50], curl: 12, fn: [14, 0, 0], ff: [4, -4, 0], hN: [38, -26], hF: [34, -8], tail: [268, 276, 286, 296], sway: 2.4 },
    { hip: [-4, -52], curl: 4, fn: [4, 0, 6], ff: [-6, 0, 0], hN: [58, -24], hF: [48, -28], tail: [264, 270, 276, 282], sway: 2 },
    { hip: [-4, -52], curl: -2, fn: [-12, -4, 14], ff: [-16, 0, 8], hN: [70, -20], hF: [62, -26], tail: [262, 266, 272, 278], sway: 1.6 },
  ];
  A.run = { loop: true, extra: { adv: [10, 10, 10, 10, 10, 10] }, frames: GAL.map((g) => f(3, P({ ...G, ...g }))) };
  // ---- the rend: he coils low, the far claw open before his face and the near one drawn back low along his flank (held:
  // the tell), rakes it across before him at a man's chest, the far claw swinging down and back as he does and held
  // there low (the second tell), then sweeps the far claw along the boards where a man who slid under the first rake
  // comes up: jump it, or slide on through him
  const coil = P({ hip: [-6, -55], lean: 24, curl: 12, head: 88, jaw: 0.5, ear: 24, reachN: [284, 0.95, 12], gN: 'rake', reachF: [100, 0.74, -12], gF: 'rake', fn: [16, 0, 0], ff: [-26, 0, 4], mane: 0.3, sway: -1.6, tail: tl(-6), lit: true, armOver: true });
  const coil2 = { ...coil, hip: [-9, -54], lean: 20, curl: 10, reachN: [290, 0.99, 14], reachF: [104, 0.76, -14], sway: -2.2, tail: tl(-8) };
  const cut1 = P({ hip: [10, -57], lean: 42, curl: 20, head: 84, jaw: 0.7, ear: 34, reachN: [62, 0.97, -6], gN: 'rake', reachF: [338, 0.8, -6], gF: 'rake', fn: [32, 0, -6], ff: [-16, 0, 14], mane: 0.5, sway: 2.6, tail: tl(5), lit: true });
  const mid1 = { ...cut1, hip: [10, -54], lean: 48, curl: 22, reachN: [52, 0.9, -14], reachF: [304, 0.96, -10], sway: 3.2, tail: tl(7) };
  const cut2 = P({ hip: [15, -48], lean: 54, curl: 18, crane: 26, head: 90, jaw: 0.7, ear: 34, reachN: [76, 0.66, -24], gN: 'rake', reachF: [46, 0.99, -6], gF: 'rake', fn: [40, 0, -10], ff: [-10, 0, 20], mane: 0.5, sway: 3, tail: tl(6), lit: true });
  const hold2 = { ...cut2, hip: [14, -49], reachF: [44, 0.98, -8], sway: 1.6 };
  A.rend = { loop: false, frames: [f(6, P({ hip: [-4, -62], lean: 20, curl: 12, head: 90, jaw: 0.3, reachN: [276, 0.7, 10], gN: 'rake', reachF: [90, 0.66], fn: [14, 0, 0], ff: [-22, 0, 0], mane: 0.15, sway: -0.6, tail: tl(-3), armOver: true })), f(8, coil), f(8, coil2),
    f(3, { ...cut1, smear: sweep(coil2, cut1, 34), smearSide: -1, smearW: 16 }), f(20, mid1),
    f(3, { ...cut2, smearB: sweep(mid1, cut2, -14, true), smearBSide: 1, smearBW: 13 }), f(9, hold2), f(8, P({ hip: [6, -62], lean: 24, curl: 14, hN: [48, -60], hF: [32, -54], fn: [24, 0, 0], ff: [-14, 0, 0], sway: -1, mane: 0.1 })), f(6, P({ sway: 0.4 }))] };
  // ---- the crush: he sinks, locks his fists together and cocks them back behind his shoulder, twisted round from the waist
  // (held: the tell), and brings them over and down on the boards before him; his claws bite into the planks and he
  // must heave them out
  const rear = P({ hip: [-10, -56], lean: 12, curl: 0, crane: 30, head: 98, jaw: 0.7, ear: 20, hN: [-40, -104], wN: 250, gN: 'grip', hF: [-34, -100], wF: 244, gF: 'grip', fn: [16, 0, 0], ff: [-24, 0, 0], mane: 0.7, sway: -2, tail: tl(-8), lit: true, armOver: true });
  const rear2 = { ...rear, hip: [-12, -55], lean: 8, hN: [-46, -100], hF: [-40, -96], sway: -2.6 };
  const smash = P({ hip: [6, -50], lean: 50, curl: 22, crane: 46, head: 92, jaw: 0.8, ear: 34, hN: [104, -14], wN: 40, gN: 'grip', hF: [96, -18], wF: 46, gF: 'grip', fn: [26, 0, -6], ff: [-18, 0, 16], mane: 0.6, sway: 3, tail: tl(8), lit: true });
  const dug = P({ hip: [4, -44], lean: 52, curl: 20, crane: 50, head: 96, jaw: 0.5, ear: 30, hN: [100, -6], wN: 14, gN: 'rake', hF: [90, -6], wF: 18, gF: 'rake', fn: [26, 0, -6], ff: [-20, 0, 20], mane: 0.4, sway: 4, tail: tl(10), lit: true, bite: [[102, 0, 5], [92, 0, 4]] });
  A.crush = { loop: false, frames: [f(8, P({ hip: [-4, -64], lean: 10, curl: 2, head: 96, jaw: 0.4, hN: [30, -100], wN: 160, gN: 'grip', hF: [26, -96], wF: 150, gF: 'grip', mane: 0.3, sway: -1, tail: tl(-4), armOver: true })), f(10, rear), f(10, rear2),
    f(3, { ...smash, smear: sweep(rear2, smash, 44), smearSide: -1, smearW: 22, smearRake: false, smearGrow: 2.4 }), f(4, { ...dug, jaw: 0.9 }), f(10, dug), f(10, { ...dug, hip: [1, -46], lean: 46, head: 104, jaw: 0.8, sway: 2 }),
    f(8, P({ hip: [4, -56], lean: 40, curl: 20, head: 78, hN: [54, -30], wN: 50, hF: [44, -30], fn: [24, 0, 0], ff: [-16, 0, 6], sway: -1, mane: 0.15 })), f(6, P({ sway: 0.6 }))] };
  // ---- the maul: the head down and the jaws gaping (the tell), a lunge that throws the whole weight behind them, the
  // snap, the head shaking what it caught, the pull back
  const gape = P({ hip: [-8, -56], lean: 40, curl: 20, crane: 30, head: 84, jaw: 1, ear: 36, reachN: [70, 0.74, -10], gN: 'rake', reachF: [56, 0.7, -10], gF: 'rake', fn: [12, 0, 0], ff: [-26, 0, 10], mane: 0.6, sway: -2, tail: tl(-6), lit: true });
  const lunge = P({ hip: [18, -52], lean: 64, curl: 16, crane: 16, head: 92, jaw: 0.95, ear: 40, reachN: [96, 0.86, -10], gN: 'rake', reachF: [84, 0.8, -10], gF: 'rake', fn: [40, 0, -10], ff: [-14, 0, 20], mane: 0.6, sway: 3, tail: tl(8), lit: true });
  const snap = { ...lunge, jaw: 0.05, head: 86, hip: [20, -51], sway: 3.6 };
  A.maul = { loop: false, frames: [f(6, { ...gape, jaw: 0.6, hip: [-6, -58] }), f(10, gape), f(8, { ...gape, hip: [-10, -55], lean: 42 }), f(4, lunge), f(4, snap), f(6, { ...snap, head: 80, sway: 2 }), f(6, { ...snap, head: 90, sway: 1 }),
    f(10, P({ hip: [8, -60], lean: 36, curl: 16, jaw: 0.4, hN: [48, -50], hF: [34, -44], fn: [30, 0, 0], ff: [-12, 0, 0], sway: -1 })), f(6, P({ sway: 0.4 }))] };
  // ---- the uppercut: he sinks low with the claw down by the boards (the tell), then rips it up through the air before
  // him as he rises onto his toes; the follow-through holds high
  const sink = P({ hip: [-6, -48], lean: 34, curl: 24, crane: 26, head: 84, jaw: 0.5, ear: 28, reachN: [14, 0.95, 10], gN: 'rake', reachF: [64, 0.7], gF: 'rake', fn: [16, 0, 0], ff: [-26, 0, 14], mane: 0.5, sway: -1, tail: tl(-6), lit: true });
  const rip = P({ hip: [8, -70], lean: 6, curl: -6, crane: 30, head: 104, jaw: 0.7, ear: 32, reachN: [162, 0.97, 10], gN: 'rake', reachF: [50, 0.7], gF: 'rake', fn: [22, 0, -14], ff: [-16, -2, 24], mane: 0.6, sway: 2, tail: tl(6), lit: true, armOver: true });
  A.uppercut = { loop: false, frames: [f(6, { ...sink, hip: [-4, -54] }), f(10, sink), f(4, { ...sink, hip: [-7, -47] }), f(3, { ...rip, smear: sweep(sink, rip, 30), smearSide: -1, smearW: 15 }), f(8, rip), f(6, { ...rip, hip: [8, -68], reachN: [156, 0.94, 14] }),
    f(10, P({ hip: [4, -62], lean: 20, curl: 10, hN: [46, -70], wN: 90, hF: [26, -50], sway: -1 })), f(6, P({ sway: 0.4 }))] };
  // ---- the rush: down on all fours, claws drawn back (the tell), a long low lunge across the boards with the near
  // claw scything out ahead at the height of a man's shins, then a skid to a stop
  const crouch = P({ ...G, hip: [-10, -46], lean: 60, curl: 12, head: 92, jaw: 0.6, fn: [10, 0, 0], ff: [-24, 0, 12], hN: [26, -6], wN: 70, reachF: [250, 0.84, 10], gF: 'rake', mane: 0.6, sway: -2, tail: tl(-8), lit: true });
  const dash = P({ ...G, hip: [6, -52], lean: 76, curl: 2, head: 92, jaw: 0.8, fn: [-28, -10, 20], ff: [-40, -14, 30], reachN: [62, 0.97, 8], gN: 'rake', reachF: [84, 0.8, -10], gF: 'rake', mane: 0.5, sway: 3, tail: [262, 266, 270, 274], lit: true });
  const skid = P({ ...G, hip: [4, -48], lean: 58, curl: 14, head: 88, jaw: 0.5, fn: [24, 0, -8], ff: [-18, 0, 16], hN: [62, -8], wN: 60, hF: [46, -6], wF: 50, mane: 0.4, sway: 4, tail: tl(10) });
  A.rush = { loop: false, frames: [f(8, { ...crouch, hip: [-8, -50], lean: 50 }), f(14, crouch), f(3, { ...dash, smear: sweep(crouch, dash, -14), smearSide: 1, smearW: 13 }), f(6, dash), f(5, { ...dash, hip: [8, -53], reachN: [72, 0.97, 4] }), f(8, skid), f(8, { ...skid, sway: 2 }), f(8, P({ hip: [2, -60], lean: 34, hN: [48, -50], sway: -1 })), f(6, P({ sway: 0.4 }))] };
  // ---- the howl: he rears, throws his head back and howls his pack up out of the dark
  const howl = P({ hip: [-8, -56], lean: 16, curl: -4, crane: 42, head: 146, jaw: 1, ear: 40, hN: [26, -74], wN: 120, gN: 'open', hF: [-14, -80], wF: 230, gF: 'open', fn: [16, 0, 0], ff: [-22, 0, 0], mane: 0.9, sway: -1.4, tail: tl(-10), lit: true });
  A.howl = { loop: false, frames: [f(8, P({ hip: [-4, -60], lean: 30, curl: 20, head: 78, jaw: 0.2, mane: 0.2, sway: 1 })), f(8, { ...howl, head: 130, jaw: 0.7, mane: 0.6 }), f(14, howl), f(14, { ...howl, hip: [-8, -57], mane: 1, sway: -1.8 }), f(14, { ...howl, mane: 0.9, sway: -1.2 }), f(10, P({ hip: [-4, -64], head: 96, jaw: 0.4, mane: 0.4, sway: 0.6 })), f(6, P({}))] };
  // ---- the yelp: struck in the throat mid-howl, the note breaks; his head snaps down and he flinches
  A.yelp = { loop: false, frames: [f(6, P({ hip: [-10, -60], lean: 34, curl: 26, crane: 24, head: 66, jaw: 0.5, ear: 44, hN: [30, -84], wN: 140, hF: [10, -78], wF: 150, mane: 0.6, sway: 2, tail: tl(10) })), f(14, P({ hip: [-8, -60], lean: 30, curl: 22, head: 74, jaw: 0.3, ear: 40, hN: [34, -70], hF: [16, -66], mane: 0.4, sway: 1, tail: tl(8) }))] };
  // ---- the hackles (the guard of the house's response): he crouches behind his crossed forearms, the mane standing up
  const hk = P({ hip: [-10, -50], lean: 44, curl: 28, crane: 22, head: 72, jaw: 0.7, ear: 48, hN: [62, -96], wN: 172, gN: 'grip', hF: [54, -80], wF: 140, gF: 'grip', fn: [12, 0, 0], ff: [-26, 0, 14], mane: 1, sway: -1, tail: tl(-8), lit: true });
  A.hackles = { loop: false, frames: [f(6, P({ hip: [-4, -62], mane: 0.4, jaw: 0.4, hN: [42, -66], wN: 110 })), f(10, hk), f(20, { ...hk, hip: [-10, -49], mane: 0.96, sway: -1.4 })] };
  // ---- struck hard: the head thrown back, a flinch through the whole trunk, a step back
  A.hurt = { loop: false, frames: [f(5, P({ hip: [-10, -62], lean: 6, curl: -10, head: 120, jaw: 0.8, ear: 40, hN: [30, -92], wN: 150, hF: [-6, -76], wF: 220, fn: [12, 0, 0], ff: [-28, 0, 10], mane: 0.6, sway: 2.6, tail: tl(10) })), f(8, P({ hip: [-8, -62], lean: 16, curl: 4, head: 100, jaw: 0.5, ear: 30, hN: [36, -70], hF: [8, -62], fn: [12, 0, 0], ff: [-26, 0, 6], mane: 0.4, sway: 1.4 })), f(6, P({ sway: -0.4 }))] };
  // ---- the walls: he springs onto the stone and scuttles up it, back to the wall and facing the room (the wall's face
  // is 52 px behind his origin); he hangs there, picks his spot (the tell) and launches himself off it at the room
  const WALL = { hip: [-24, -54], lean: -6, curl: 12, crane: 30, head: 76, jaw: 0.4, ear: 24, fn: [-50, -18, -90], hk: -24, ff: [-50, -4, -90], hkF: -24, kb: 1, hN: [-46, -120], wN: 196, gN: 'grip', hF: [4, -62], wF: 70, gF: 'rake', tail: [358, 6, 12, 16], mane: 0.3, sway: 0, clip: false };
  const W0 = P(WALL);
  A.mount = { loop: false, frames: [f(5, P({ ...G, hip: [-6, -48], lean: 54, curl: 10, fn: [8, 0, 0], ff: [-20, 0, 10], hN: [30, -6], hF: [20, -4], tail: tl(-10) })),
    f(4, P({ hip: [-10, -70], lean: 4, curl: -6, head: 120, jaw: 0.5, fn: [-16, -16, 30], ff: [-30, -24, 40], hN: [-20, -130], wN: 190, gN: 'grip', hF: [-4, -110], wF: 180, tail: [330, 340, 350, 356], sway: -2, clip: false })),
    f(4, { ...W0, hip: [-26, -58], hN: [-46, -128], fn: [-50, -34, -90], sway: 1 })] };
  // the climb: a reach and two pulls a side. The hands and the soles keep their hold on the stone while he hauls himself
  // up past them (the den lifts him nine px at the start of each pull frame: src/bosses/alpha.js), then the free hand
  // reaches for the next hold and the lower foot steps up
  const CLIMB = [   // [hip y, near hand y, far hand y, near foot y, far foot y, head]
    [-52, -150, -118, -18, -4, 70], [-53, -141, -109, -9, 5, 72], [-54, -132, -100, 0, -16, 74],
    [-52, -126, -150, -20, -14, 70], [-53, -117, -141, -11, -5, 72], [-54, -108, -132, -22, 4, 74]];
  A.climb = { loop: true, frames: CLIMB.map(([hy, hn, hf, fa, fb, hd], i) => f(i % 3 ? 3 : 6, { ...W0, hip: [-24, hy], lean: -4 + (i % 3) * 2, hN: [-46, hn], wN: 196, gN: 'grip', hF: [-40, hf], wF: 196, gF: 'grip', fn: [-50, fa, -90], ff: [-50, fb, -90], head: hd, jaw: i % 3 ? 0.6 : 0.4, tail: [358 + i * 2, 6 - i, 12, 16 + i], sway: i % 3 ? 1 : -1 })) };
  const perch = { ...W0, hip: [-22, -52], lean: 16, curl: 22, head: 74, jaw: 0.8, ear: 36, hN: [-46, -116], hF: [14, -66], wF: 80, fn: [-50, -22, -90], ff: [-50, -6, -90], mane: 0.8, lit: true, sway: -1 };
  A.perch = { loop: false, frames: [f(8, W0), f(12, perch), f(12, { ...perch, hip: [-23, -49], jaw: 0.9, sway: -1.6 })] };
  const dive = P({ hip: [-6, -60], lean: 84, curl: 0, crane: 8, head: 96, jaw: 0.9, ear: 40, fn: [-56, -58, 60], hk: -60, ff: [-64, -50, 70], hkF: -64, hN: [64, -76], wN: 96, gN: 'rake', hF: [58, -58], wF: 90, gF: 'rake', tail: [262, 264, 266, 270], mane: 0.6, sway: 4, lit: true, clip: false });
  A.leap = { loop: false, frames: [f(4, { ...W0, hip: [-12, -56], lean: 30, curl: 8, head: 90, jaw: 0.8, fn: [-50, -40, -90], ff: [-50, -20, -90], hN: [20, -90], wN: 110, gN: 'rake', hF: [14, -72], wF: 100, mane: 0.6, lit: true }),
    f(5, { ...dive, smearB: [[-52, -64], [-30, -76], [-4, -84], [24, -86], [50, -82], [70, -74]], smearBSide: -1, smearBW: 14 }), f(40, dive)] };
  const land = P({ hip: [6, -40], lean: 64, curl: 28, crane: 24, head: 74, jaw: 0.8, ear: 34, hN: [50, -6], wN: 50, gN: 'open', hF: [40, -6], wF: 40, gF: 'open', fn: [24, 0, -10], ff: [-22, 0, 24], mane: 0.5, sway: 5, tail: tl(12), lit: true });
  A.impact = { loop: false, frames: [f(4, { ...land, hip: [6, -36], hN: [56, -4] }), f(14, land), f(10, { ...land, hip: [6, -42], sway: 2 }), f(8, P({ hip: [2, -56], lean: 40, curl: 20, hN: [46, -36], hF: [34, -32], fn: [20, 0, 0], ff: [-18, 0, 6], sway: -1, mane: 0.2 })), f(6, P({ sway: 0.4 }))] };
  // ---- the pack's judgement: a wolf on his back. He stumbles under it, wrenches round reaching back over his shoulder
  // for it, tears it off and hurls it over his head
  const jumped = P({ hip: [8, -56], lean: 52, curl: 30, crane: 20, head: 70, jaw: 0.9, ear: 44, hN: [52, -30], wN: 60, gN: 'open', hF: [36, -28], wF: 50, gF: 'open', fn: [30, 0, -8], ff: [-16, 0, 16], mane: 0.9, sway: 4, tail: tl(12), lit: true });
  const wrestle = P({ hip: [2, -60], lean: 30, curl: 18, crane: 24, head: 106, jaw: 1, ear: 44, hN: [-2, -124], wN: 220, gN: 'rake', hF: [44, -70], wF: 120, gF: 'rake', fn: [20, 0, 0], ff: [-20, 0, 8], mane: 0.9, sway: -2, tail: tl(-6), lit: true, armOver: true });
  A.jumped = { loop: false, frames: [f(5, jumped), f(9, { ...jumped, hip: [10, -54], lean: 56 })] };
  // each time round he wrenches his free claw back (the tell) and lashes it out before him: the wolf is his, the man
  // in front of him is not safe
  const wind = { ...wrestle, hip: [-2, -61], lean: 22, head: 112, hN: [-10, -126], reachF: [214, 0.86, 8], sway: -2.8 };
  const lash = { ...wrestle, hip: [8, -58], lean: 40, head: 100, hN: [4, -118], reachF: [48, 0.99, 18], sway: 1.6 };
  A.wrestle = { loop: true, frames: [f(6, wrestle), f(6, { ...wrestle, hip: [0, -61], lean: 24, head: 116, hN: [-8, -128], hF: [50, -78], sway: -2.6 }), f(8, wind), f(4, { ...lash, smearB: sweep(wind, lash, 34, true), smearBSide: -1, smearBW: 14 }), f(4, { ...lash, hip: [6, -59], reachF: [60, 0.96, 20], sway: 0.6 })] };
  const hurl = P({ hip: [12, -58], lean: 46, curl: 22, crane: 24, head: 84, jaw: 1, ear: 40, hN: [74, -70], wN: 80, gN: 'open', hF: [60, -64], wF: 70, gF: 'open', fn: [32, 0, -8], ff: [-14, 0, 14], mane: 0.8, sway: 3, tail: tl(8), lit: true });
  A.throw = { loop: false, frames: [f(4, { ...wrestle, hip: [-2, -62], lean: 14, curl: 4, head: 120, hN: [-14, -132], hF: [-6, -120], wF: 200, gF: 'grip', sway: -3 }), f(3, { ...hurl, smear: sweep({ ...wrestle, hN: [-14, -132] }, hurl, 30), smearSide: -1, smearW: 16, smearRake: false }), f(12, hurl), f(8, P({ hip: [6, -62], lean: 30, curl: 16, jaw: 0.5, hN: [48, -50], hF: [34, -50], fn: [24, 0, 0], ff: [-16, 0, 4], sway: -1, mane: 0.4 })), f(6, P({ sway: 0.4 }))] };
  // ---- half his life: he claws the diadem off his brow, the crown's remnant torn off its chain with it, holds them up and
  // dashes them down on the boards; then he drops lower, the mane up for good, the eyes blazing: the beast
  const grab = P({ hip: [-4, -62], lean: 24, curl: 22, head: 84, jaw: 0.5, ear: 30, hN: [52, -116], wN: 150, gN: 'grip', hF: [30, -62], wF: 110, mane: 0.4, sway: 1, tail: tl(4) });
  const tear = P({ hip: [-8, -70], lean: 0, curl: -10, crane: 30, head: 116, jaw: 0.9, ear: 36, hN: [26, -138], wN: 170, gN: 'grip', hF: [-10, -90], wF: 220, gF: 'open', mane: 0.8, sway: -2, tail: tl(-8), lit: true, crown: false, crownHand: true, armOver: true });
  const dash2 = P({ hip: [8, -56], lean: 46, curl: 22, head: 74, jaw: 1, ear: 36, hN: [60, -24], wN: 50, gN: 'open', hF: [20, -60], wF: 160, mane: 0.8, sway: 3, tail: tl(8), lit: true, crown: false });
  const roar = P({ hip: [-4, -62], lean: 18, curl: 0, crane: 30, head: 118, jaw: 1, ear: 44, hN: [50, -70], wN: 100, gN: 'open', hF: [-10, -72], wF: 240, gF: 'open', mane: 1, sway: -1, tail: tl(-6), lit: true, crown: false });
  A.crownless = { loop: false, frames: [f(14, { ...grab, crown: true }), f(8, { ...grab, hip: [-6, -64], head: 96, hN: [28, -96], crown: false, crownHand: true }), f(18, tear), f(3, { ...dash2, smear: sweep(tear, dash2, 30), smearSide: -1, smearW: 15, smearRake: false }), f(12, dash2), f(24, roar), f(10, { ...roar, hip: [-4, -63], mane: 0.9, sway: -1.6 })] };
  // ---- the beast: lower, the hackles standing, the eyes alight, the claws held out
  const B2 = { hip: [-2, -60], lean: 34, curl: 18, head: 84, jaw: 0.5, ear: 20, mane: 0.6, lit: true, hN: [46, -48], hF: [26, -42], gN: 'rake', gF: 'rake', wN: 70, wF: 50 };
  const BR2 = [[0, 18, 84, 0.6, 0, 0], [-1, 17, 86, 0.66, 0.4, 3], [-2, 16, 88, 0.7, 0.7, 5], [-1, 17, 86, 0.66, 0.2, 2]];
  A.idle2 = { loop: true, frames: BR2.map(([y, c, h, m, sw, t]) => f(8, P({ ...B2, hip: [-2, -60 + y], curl: c, head: h, mane: m, sway: sw, tail: tl(t), hN: [46, -48 + y], hF: [26, -42 + y] }))) };
  // ---- the frenzy (the beast's): four claws as he comes on, each its own: a hook from behind his shoulder at a man's
  // chest, the far claw backhanded across at the same height, then he drops and scythes the near claw along the boards
  // at the shins and rakes the far one under after it; and a snap of the jaws. The two high ones are drawn back at the
  // shoulder, the two low ones down by the hip
  const FZ = { ...B2, jaw: 0.8, ear: 36, mane: 0.8 };
  const fzHi0 = P({ ...FZ, hip: [-6, -58], lean: 30, curl: 16, head: 88, jaw: 1, ear: 40, mane: 0.9, reachN: [266, 0.86, 8], hF: [44, -52], wF: 60, fn: [18, 0, 0], ff: [-20, 0, 6], sway: -1.6, tail: tl(-6), armOver: true });
  const hook = P({ ...FZ, hip: [8, -56], lean: 46, curl: 20, head: 92, reachN: [52, 0.99, 22], hF: [20, -60], wF: 160, fn: [30, 0, -8], ff: [-12, 0, 10], sway: 2, tail: tl(6) });
  const fzHi1 = P({ ...FZ, hip: [2, -59], lean: 34, curl: 14, head: 90, reachF: [222, 0.86, 12], hN: [62, -34], wN: 40, fn: [24, 0, 0], ff: [-16, 0, 4], sway: -1, tail: tl(-4) });
  const back = P({ ...FZ, hip: [10, -57], lean: 40, curl: 10, head: 98, reachF: [50, 0.99, 26], hN: [44, -40], wN: 300, fn: [32, 0, -8], ff: [-10, 0, 12], sway: 2.4, tail: tl(7) });
  const fzLo0 = P({ ...FZ, hip: [0, -48], lean: 48, curl: 24, crane: 30, head: 84, reachN: [326, 0.9, -8], reachF: [70, 0.7, -10], fn: [24, 0, -4], ff: [-20, 0, 16], sway: -1.4, tail: tl(-6), mane: 0.9 });
  const scythe = P({ ...FZ, hip: [12, -45], lean: 56, curl: 20, crane: 26, head: 86, reachN: [56, 0.99, -24], reachF: [304, 0.7, 0], fn: [36, 0, -10], ff: [-14, 0, 20], sway: 3, tail: tl(8) });
  const fzLo1 = P({ ...FZ, hip: [8, -46], lean: 50, curl: 24, crane: 28, head: 86, reachF: [318, 0.9, -8], hN: [70, -28], wN: 60, fn: [30, 0, -6], ff: [-18, 0, 18], sway: -1, tail: tl(-4) });
  const under = P({ ...FZ, hip: [16, -46], lean: 54, curl: 18, crane: 26, head: 90, reachF: [46, 0.99, -6], hN: [60, -20], wN: 300, fn: [40, 0, -10], ff: [-10, 0, 20], sway: 3, tail: tl(8) });
  A.frenzy = { loop: false, extra: { adv: [0, 0, 12, 4, 12, 4, 12, 4, 12, 20, 0, 0] }, frames: [f(8, P({ ...B2, hip: [-6, -56], lean: 40, jaw: 1, ear: 40, mane: 0.9 })), f(18, fzHi0),
    f(3, { ...hook, smear: sweep(fzHi0, hook, 12), smearSide: -1, smearW: 15 }), f(7, fzHi1), f(3, { ...back, smearB: sweep(fzHi1, back, 20, true), smearBSide: -1, smearBW: 14 }), f(7, fzLo0),
    f(3, { ...scythe, smear: sweep(fzLo0, scythe, -16), smearSide: 1, smearW: 13 }), f(7, fzLo1), f(3, { ...under, smearB: sweep(fzLo1, under, -14, true), smearBSide: 1, smearBW: 12 }),
    f(4, { ...snap, ...B2, hip: [14, -52], lean: 60, curl: 16, crane: 16, head: 92, jaw: 0.05, fn: [36, 0, -10], ff: [-6, 0, 20], hN: [60, -30], wN: 70, hF: [48, -24], wF: 70 }), f(16, P({ ...B2, hip: [8, -58], lean: 44, jaw: 0.6, fn: [30, 0, 0], ff: [-8, 0, 6], hN: [50, -40], hF: [36, -36], sway: -1 })), f(8, P({ ...B2, hip: [4, -60], fn: [20, 0, 0], ff: [-14, 0, 0], hN: [50, -48], hF: [30, -42] }))] };
  // ---- torn off the wall: he falls on his back and lies there winded, legs in the air, then rolls up onto his feet
  const sprawl = P({ hip: [-18, -14], lean: 94, curl: 6, crane: 6, head: 92, jaw: 0.7, ear: 36, fn: [-54, -6, 70], hk: -70, ff: [-60, -12, 80], hkF: -76, hN: [52, -6], wN: 100, gN: 'open', hF: [24, -4], wF: 110, gF: 'open', tail: [262, 266, 270, 276], mane: 0.3, sway: 0, lit: false });
  A.fall = { loop: false, frames: [f(4, { ...W0, hip: [-16, -60], lean: 24, curl: -10, head: 120, jaw: 0.9, ear: 40, hN: [0, -124], wN: 170, gN: 'open', hF: [-30, -104], wF: 220, gF: 'open', fn: [-40, -30, -60], ff: [-30, -14, -40], mane: 0.6, sway: -3 }),
    f(30, P({ hip: [-6, -60], lean: 70, curl: -4, crane: 10, head: 70, jaw: 0.9, ear: 44, fn: [-46, -60, 40], hk: -60, ff: [-50, -44, 60], hkF: -70, hN: [50, -40], wN: 60, gN: 'open', hF: [30, -70], wF: 130, gF: 'open', tail: [240, 236, 232, 230], mane: 0.6, sway: -3, clip: false }))] };
  A.downed = { loop: true, frames: [f(14, sprawl), f(14, { ...sprawl, hip: [-18, -15], jaw: 0.5, hN: [54, -7], tail: [264, 268, 274, 280] })] };
  A.getup = { loop: false, frames: [f(8, P({ hip: [-10, -30], lean: 76, curl: 24, head: 76, jaw: 0.5, fn: [10, 0, 10], ff: [-34, 0, 60], hkF: 30, hN: [40, -4], wN: 60, hF: [26, -4], wF: 50, mane: 0.3, sway: 2, tail: tl(10) })), f(8, P({ hip: [-4, -54], lean: 40, curl: 20, head: 80, jaw: 0.4, hN: [44, -34], hF: [30, -30], sway: -1, mane: 0.3 })), f(6, P({ sway: 0.4 }))] };
  // ---- the end: he staggers, falls to his knees, over onto his face; and the curse goes out of him: the pelt sloughs
  // off in tufts and what lies in the den is an old man in a torn crimson mantle, one hand out toward his broken crown
  const kneel = P({ hip: [-4, -36], lean: 20, curl: 20, head: 70, jaw: 0.6, ear: 30, fn: [14, 0, 0], ff: [-30, 0, 80], hkF: 40, hN: [30, -16], wN: 30, gN: 'hang', hF: [10, -14], wF: 20, gF: 'hang', mane: 0.2, sway: 1, tail: tl(10), lit: false });
  const prone = P({ hip: [-20, -14], lean: 92, curl: 4, crane: 6, head: 86, jaw: 0.4, ear: 30, fn: [-56, -6, 70], hk: -70, ff: [-60, -10, 80], hkF: -76, hN: [56, -6], wN: 90, gN: 'open', hF: [36, -4], wF: 100, gF: 'open', tail: [270, 272, 276, 280], mane: 0.1, sway: 0, lit: false, diadem: false });
  A.death = { loop: false, frames: [f(10, P({ hip: [-10, -64], lean: 4, curl: -12, head: 130, jaw: 1, ear: 44, hN: [30, -90], wN: 150, hF: [-14, -80], wF: 220, mane: 0.6, sway: 2, tail: tl(8), lit: true })), f(10, kneel), f(16, { ...kneel, head: 60, jaw: 0.3, curl: 26 }),
    f(8, P({ hip: [-10, -26], lean: 70, curl: 10, head: 76, jaw: 0.5, fn: [10, 0, 20], ff: [-34, 0, 80], hkF: 40, hN: [48, -10], wN: 70, hF: [30, -8], wF: 60, mane: 0.2, tail: tl(6), diadem: false })), f(24, prone),
    ...[0.25, 0.5, 0.75, 1].map((k) => f(8, { ...prone, crumble: k, man: true })), f(60, { ...prone, crumble: 1, man: true })] };
  return A;
}

// every pose is painted twice, with the diadem on his brow and the crown's remnant on its chain at his breast and without: the bare figure goes in
// the atlas, and beside it only what the crown and the chain add (<frame>c), laid over it while he still wears it
export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { alpha: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.alpha[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) {
        const bare = drawWolf({ ...fr.p, crown: false }), k = `vg_${n++}`; atlas.add(k, bare.img, { ox: bare.ox, oy: bare.oy });
        let cr = 0;
        if (fr.p.crown !== false) { const full = drawWolf(fr.p), ov = new Img(bare.img.w, bare.img.h); for (let j = 0; j < ov.d.length; j++) if (full.img.d[j] !== bare.img.d[j] && full.img.d[j] >>> 24) { ov.d[j] = full.img.d[j]; cr = 1; } if (cr) atlas.add(k + 'c', ov, { ox: bare.ox, oy: bare.oy }); hit = { full: full.img }; }
        hit = { ...hit, key: k, img: bare.img, ox: bare.ox, oy: bare.oy, pts: bare.pts, cr }; seen.set(key, hit);
      }
      m.frames.push(hit.key); preview.push({ img: hit.full || hit.img, ox: hit.ox, oy: hit.oy, anim: name, i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
      (m.cr || (m.cr = []))[i] = hit.cr;
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
  const still = (nm, w, h, ox, oy, fn, label = nm) => { const Fr = new Frame(w, h, ox, oy); Fr.part((L) => fn(L, Fr)); rim(Fr.img, { up: 1, cap: 1 }); Fr.finish({ selout: false }); addStill({ atlas, preview }, nm, Fr.img, Fr.ox, Fr.oy, label); };
  [BE.vamp, FG.frost, FG.starfire].forEach((Rm, i) => still('seal_' + i, 48, 44, 24, 24, (L, Fr) => sealArt(L, [Fr.ox, Fr.oy], Rm), 'seal'));
  still('crown_down', 52, 26, 26, 22, (L, Fr) => { diademAt(L, [Fr.ox - 4, Fr.oy - 7], 86); crownRemnant(L, [Fr.ox + 15, Fr.oy - 3], -84); });
  return { atlas, meta, preview };
}

if (process.argv[1] && process.argv[1].endsWith('alpha.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((q) => !only || q.anim.startsWith(only));
  contact(fr, { cols: +(process.env.COLS || 6), cell: [300, 260], origin: [130, 230], title: 'VARGAN THE CROWNLESS' }).save(out + 'boss_alpha' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
