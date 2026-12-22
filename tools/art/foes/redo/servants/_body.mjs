// The Household's shared body (lifted from the Butler, tools/art/foes/redo/servants/butler.mjs): a liveried servant's
// limbs, gloves and shoes, the walk's planted feet, the stiff fall and the laid-out heap. A kind brings its own head,
// dress, prop, stance and moves. Everything faces right, soles on y = 0.
import { joint, sculpt, angOf, ikp, add, mix, dim, dir, R } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

export const T = (v, j) => v[j];
export const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---- the walk: a planted foot goes back `stride` px a key, and is lifted on its way forward
export const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1];
export const walkFeet = (j, stride, near = 1, far = -2, lift = 1) => { const q = (j + 4) % 8; return [near + stride * STEP[j], LIFT[j] * lift, far + stride * STEP[q], LIFT[q] * lift]; };
// ---- the fall: a body going over about its heels like a board, th degrees from upright (back: x0 behind the heels)
export const plankHip = (th, len = 31.6, x0 = -3, s = -1) => { const r = (th * Math.PI) / 180; return [x0 + s * Math.sin(r) * len, -Math.cos(r) * len - 0.4]; };

// ---- an arm: sleeve in two lengths, a cuff, a glove. o: { coat, lower, cuff, glove, bend, l1, l2, w, garter, hand(L, J), elbow(L, elPx) }
export function arm(st, L, S, Tg, o) {
  const { P } = st, w = o.w || [3.6, 3, 3, 2.6], el = ikp(S, Tg, o.l1 ?? 10.5, o.l2 ?? 10.5, o.bend).mid, Ct = o.coat;
  st.limb(L, S, el, w[0], w[1], Ct, { belly: 0.1, bevel: 1.8, base: 0.68, contrast: 0.6 }); st.limb(L, el, mix(el, Tg, 0.82), w[2], w[3], o.lower || Ct, { belly: 0.1, bevel: 1.6, base: 0.68, contrast: 0.6 });
  if (o.garter) { const J0 = joint(P(S), angOf(P(S), P(el)), 5), a = J0.at(5.4, -w[0] / 2 - 0.4).map(R), b = J0.at(5.4, w[0] / 2 + 0.4).map(R); L.line(a[0], a[1], b[0], b[1], o.garter); }
  if (o.elbow) o.elbow(L, P(el));
  const J = joint(P(Tg), angOf(P(el), P(Tg)), 5);
  if (o.cuff) L.poly(J.pts([[-3.4, -1.8], [-1.6, -2], [-1.6, 2], [-3.4, 1.8]]), o.cuff[3]);   // the cuff
  if (o.hand) o.hand(L, J); else sculpt(L, J.pts([[-1.6, -1.8], [1.6, -2.2], [3.2, -1], [3.2, 1.2], [1.6, 2.2], [-1.6, 1.8]]), o.glove, { bevel: 1.2, base: 0.74, contrast: 0.5 });
  return J;
}
// ---- a leg: narrow trousers with a pressed crease, a polished shoe. o: { ramp, shin, shoe, far, flat, crease, l, w, knee(L, kneePx), foot(L, q, up, far) }
export function leg(st, L, h, fx, up, o) {
  const { P } = st, l = o.l ?? 14.1, w = o.w || [3.8, 3.2, 3.2, 2.8], A = [fx, -4 - up], Kn = ikp(h, A, l, l, o.bend ?? 1).mid, Tr = o.ramp, far = o.far, SHOE = o.shoe;
  st.limb(L, h, Kn, w[0], w[1], Tr, { belly: 0.04, bevel: 1.8, base: o.base ?? 0.46, contrast: 0.6 }); st.limb(L, Kn, add(A, [0, -1]), w[2], w[3], o.shin || Tr, { belly: 0.04, bevel: 1.6, base: o.base ?? 0.46, contrast: 0.6 });
  if (!far && o.crease !== false) { const a = P(h), b = P(Kn), c = P(A), C = o.crease || Tr[4]; L.line(R(a[0] + 1), R(a[1] + 2), R(b[0] + 1), R(b[1]), C); L.line(R(b[0] + 1), R(b[1]), R(c[0] + 1), R(c[1] - 2), C); }
  if (o.knee) o.knee(L, P(Kn), far);
  const q = P(A);
  if (o.foot) o.foot(L, q, up, far);
  else if (o.flat) { sculpt(L, [add(q, [-2, -6]), add(q, [1.6, -7]), add(q, [2.4, 3]), add(q, [-2.4, 3])], SHOE, { bevel: 1.4, base: 0.5, contrast: 0.7 }); L.rect(R(q[0] - 1), R(q[1] - 6), 2, 1, SHOE[5]); }
  else { sculpt(L, [add(q, [-2.6, -1.6]), add(q, [2.4, -1.8]), add(q, [5.6, 1 - up * 0.3]), add(q, [6.8, 3]), add(q, [6, 4]), add(q, [-2.6, 4])], far ? dim(SHOE, 1) : SHOE, { bevel: 1.4, base: 0.5, contrast: 0.7 }); L.rect(R(q[0] + 2), R(q[1] + 1), 2, 1, SHOE[5]); }
  return Kn;
}

// ---- a whole servant. p (the pose): { hip, lean, near, far (hands, from their shoulders; nearT / farT: in the trunk's
// own frame instead; grip: [angle, px]: the far hand on the near hand's prop), bendN, bendF, feet: [near x, lift, far x, lift], flat }. C (the kind's look): { torso (its
// length), armN, armF, legN, legF (the options above), trunk(L, JT, c), head(L, N, c), sep, headSep, and the hooks
// back(c), mid(c), farHand(L, J, c), nearHand(L, J, c), front(c) }. Returns c: { JT, wT, SN, SF, TN, TF, N, JN, JF }
export function figure(st, f, p, C) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], tl = C.torso || 20.4;
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), SN = wT(tl - 2.8, -1.6), SF = wT(tl - 2, 3);
  const TN = p.nearT ? wT(p.nearT[0], p.nearT[1]) : add(SN, p.near), TF = p.grip ? add(TN, dir(p.grip[0]), p.grip[1]) : p.farT ? wT(p.farT[0], p.farT[1]) : add(SF, p.far), N = wT(tl, 0.4);
  const c = { st, f, p, P, JT, wT, SN, SF, TN, TF, N, W };
  if (C.back) C.back(c);
  st.part((L) => { c.JF = arm(st, L, SF, TF, { ...C.armF, bend: p.bendF ?? 1 }); if (C.farHand) C.farHand(L, c.JF, c); });
  st.part((L) => leg(st, L, add(p.hip, [1.4, 0.6]), p.feet[2], p.feet[3], { ...C.legF, far: true, flat: p.flat }));
  st.part((L) => leg(st, L, add(p.hip, [-0.6, 0.6]), p.feet[0], p.feet[1], { ...C.legN, flat: p.flat }), { sep: C.legN.ramp[0] });
  if (C.mid) C.mid(c);
  st.part((L) => C.trunk(L, JT, c), { sep: C.sep });
  st.part((L) => C.head(L, N, c), { sep: C.headSep });
  st.part((L) => {
    const c0 = P(SN), A = C.armN; sculpt(L, [add(c0, [-3.6, -1.6]), add(c0, [0, -3.4]), add(c0, [3.4, -1.6]), add(c0, [3.2, 2.6]), add(c0, [-3.4, 2.6])], A.cap || A.coat, { bevel: 1.6, base: 0.74, contrast: 0.6 });
    c.JN = arm(st, L, SN, TN, { ...A, bend: p.bendN ?? -1 }); if (C.nearHand) C.nearHand(L, c.JN, c);
  }, { sep: C.sep });
  if (C.front) C.front(c);
  return c;
}
// ---- crumpled on the floor, a low mound: the trunk humped, one knee drawn up, the other leg flat, an arm flung on
// the floor before it, the head (the kind's own hook). dir -1: on his back, his head behind him; +1: fallen forward.
// o: { up (a bounce), dir, k (scale) }. C: { leg, shin, shoe, coat, arm, glove, headSep, laidFront(L, m, X, u, d),
// laidFoot(L, q, far, d), laidHead(L, c, u, d) }. Returns X (its own points -> frame pixels)
export function laid(st, o, C) {
  const { P } = st, u = o.up || 0, d = o.dir || -1, k = o.k || 1, X = (x, y) => P([x * -d * k, y * k]), far = dim(C.leg, 2), w = (v) => v.map((n) => n * k);
  const foot = (x, y, isFar) => { const q = X(x, y); if (C.laidFoot) C.laidFoot(L0, q, isFar, d); else { const S = isFar ? dim(C.shoe, 1) : C.shoe; sculpt(L0, [add(q, [-2, -4]), add(q, [1.6, -5]), add(q, [2.4, 1]), add(q, [-2.4, 1])], S, { bevel: 1.4, base: 0.5, contrast: 0.7 }); L0.rect(R(q[0] - 1), R(q[1] - 4), 2, 1, S[5] || S[4]); } };
  let L0 = null;
  st.part((L) => { L0 = L; tube(L, [X(-9, -3), X(2, -2.6), X(12, -2.4)], w([3.6, 3, 2.6]), C.shin ? dim(C.shin, 2) : far, 3); foot(14, -1, true); });
  st.part((L) => {
    L0 = L;
    const pts = [[-7, -0.4], [-7.4, -6.4 - u], [-12, -9.6 - u], [-19, -11.4 - u], [-25, -9.4 - u], [-28, -4.4 - u], [-27, -0.4]].map((q) => X(q[0], q[1])); if (d > 0) pts.reverse();
    const m = sculpt(L, pts, C.coat, { bevel: 2.6 * k, base: 0.56, contrast: 0.66 });
    if (C.laidFront) C.laidFront(L, m, X, u, d);
    tube(L, [X(-9, -4.4 - u * 0.4), X(-3.4, -8.4 - u)], w([4, 3.4]), C.leg, 3); tube(L, [X(-3.4, -8.4 - u), X(-1, -11.6 - u), X(3.4, -4)], w([3.4, 3.2, 2.6]), C.shin || C.leg, 3); foot(5, -1, false);   // the knee drawn up
    tube(L, [X(-23, -7 - u), X(-17, -2.2), X(-9, -1.8)], w([3.2, 2.8, 2.4]), C.arm || C.coat, 3);   // an arm flung on the floor
    const h = X(-7, -1.8); sculpt(L, [add(h, [-2.6, -1.8]), add(h, [2.4, -1.8]), add(h, [3, 1]), add(h, [-2.6, 1])], C.glove, { bevel: 1.2, base: 0.74, contrast: 0.5 });
  }, { sep: C.coat[0] });
  st.part((L) => C.laidHead(L, X(-32, -5 - u * 0.6), u, d), { sep: C.headSep });
  return X;
}
