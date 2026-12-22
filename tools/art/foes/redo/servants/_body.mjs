// The Household's shared body (lifted from the Butler, tools/art/foes/redo/servants/butler.mjs): a liveried servant's
// limbs, gloves and shoes, the walk's planted feet, the stiff fall, cloth that hangs, the path of a swung thing. A kind
// brings its own head (one for each tilt it is seen at), dress, prop, stance and moves. A death is one body from first key
// to last: the same figure() laid down pose by pose, where the fall was heading; there is no separate corpse. Everything faces right, soles on y = 0.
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
// a shoe turned about its ankle (px): 0 as he stands, 90 its toe straight up (he lies on his back), -70 its toe in the
// floor behind him (he lies on his face)
export const swivel = (q, a) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return (x, y) => [q[0] + x * c + y * s, q[1] - x * s + y * c]; };
export function shoe(L, q, S, a) { const V = swivel(q, a); sculpt(L, [V(-2.6, -1.6), V(2.4, -1.8), V(5.6, 1), V(6.8, 3), V(6, 4), V(-2.6, 4)], S, { bevel: 1.4, base: 0.5, contrast: 0.7 }); const g = V(3, 1.4).map(R); L.rect(g[0], g[1], 2, 1, S[5] || S[4]); }
// ---- a leg: narrow trousers with a pressed crease, a polished shoe. o: { ramp, shin, shoe, far, flat, crease, l, w, knee(L, kneePx), foot(L, q, up, far) }
export function leg(st, L, h, fx, up, o) {
  const { P } = st, l = o.l ?? 14.1, w = o.w || [3.8, 3.2, 3.2, 2.8], A = [fx, -4 - up], Kn = ikp(h, A, l, l, o.bend ?? 1).mid, Tr = o.ramp, far = o.far, SHOE = o.shoe;
  st.limb(L, h, Kn, w[0], w[1], Tr, { belly: 0.04, bevel: 1.8, base: o.base ?? 0.46, contrast: 0.6 }); st.limb(L, Kn, add(A, [0, -1]), w[2], w[3], o.shin || Tr, { belly: o.calf ?? 0.04, bevel: 1.6, base: o.base ?? 0.46, contrast: 0.6 });
  if (!far && o.crease !== false) { const a = P(h), b = P(Kn), c = P(A), C = o.crease || Tr[4]; L.line(R(a[0] + 1), R(a[1] + 2), R(b[0] + 1), R(b[1]), C); L.line(R(b[0] + 1), R(b[1]), R(c[0] + 1), R(c[1] - 2), C); }
  if (o.knee) o.knee(L, P(Kn), far);
  const q = P(A);
  if (o.foot) o.foot(L, q, up, far, o.turn || 0);
  else if (o.turn) shoe(L, q, far ? dim(SHOE, 1) : SHOE, o.turn);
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
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), SN = wT(tl - 2.8, -1.6 + (p.turn || 0)), SF = wT(tl - 2, 3 - (p.turn || 0));
  const TN = p.nearW ? p.nearW : p.nearT ? wT(p.nearT[0], p.nearT[1]) : add(SN, p.near), TF = p.farW ? p.farW : p.grip ? add(TN, dir(p.grip[0]), p.grip[1]) : p.farT ? wT(p.farT[0], p.farT[1]) : add(SF, p.far), N = wT(tl, 0.4);
  const c = { st, f, p, P, JT, wT, SN, SF, TN, TF, N, W };
  if (C.back) C.back(c);
  st.part((L) => { c.JF = arm(st, L, SF, TF, { ...C.armF, bend: p.bendF ?? 1 }); if (C.farHand) C.farHand(L, c.JF, c); });
  st.part((L) => leg(st, L, add(p.hip, [1.4, 0.6]), p.feet[2], p.feet[3], { ...C.legF, far: true, flat: p.flat, turn: p.turnF }));
  st.part((L) => leg(st, L, add(p.hip, [-0.6, 0.6]), p.feet[0], p.feet[1], { ...C.legN, flat: p.flat, turn: p.turnN }), { sep: C.legN.ramp[0] });
  if (C.mid) C.mid(c);
  st.part((L) => C.trunk(L, JT, c), { sep: C.sep });
  const head = () => st.part((L) => C.head(L, N, c), { sep: C.headSep }); if (!p.headLast) head();   // (headLast: he lies on his face, and his head lies over his arms)
  st.part((L) => {
    const c0 = P(SN), A = C.armN, g = A.capR || 1; sculpt(L, [add(c0, [-3.6 * g, -1.6]), add(c0, [0, -3.4 * g]), add(c0, [3.4 * g, -1.6]), add(c0, [3.2 * g, 2.6]), add(c0, [-3.4 * g, 2.6])], A.cap || A.coat, { bevel: 1.6, base: 0.74, contrast: 0.6 });
    c.JN = arm(st, L, SN, TN, { ...A, bend: p.bendN ?? -1 }); if (C.capOver) C.capOver(L, SN, c); if (C.nearHand) C.nearHand(L, c.JN, c);
  }, { sep: C.sep });
  if (p.headLast) head();
  if (C.front) C.front(c);
  return c;
}
// ---- where the neck and the near shoulder of a pose lie (world), before it is drawn: to set a hand by the mouth
export function neckOf(p, tl) { const O = [Math.round(p.hip[0]), Math.round(p.hip[1])], an = Math.round((180 - p.lean) / 2) * 2, u = dir(an), n = [-u[1], u[0]], q = (s, t) => [O[0] + u[0] * s + n[0] * t, O[1] + u[1] * s + n[1] * t]; return { N: q(tl, 0.4), S: q(tl - 2.8, -1.6 + (p.turn || 0)), at: q }; }

// ---- cloth that hangs: threads pinned along a top edge that moves from key to key, run tick by tick under their own
// weight (so a banner lags the trumpet it is tied to, trails a swing and swings on after it), and read off at each key.
// tops: a list of world points per key; dur: ticks a key. o: { n (nodes), seg (px), g, drag, wind: (j, thread, node) ->
// [x, y], loop, start (the settled top edge a one-shot begins from), floor }. -> per key: threads of [x, y]
export function hang(tops, dur, o = {}) {
  const n = o.n || 5, seg = o.seg || 3, g = o.g ?? 0.24, drag = o.drag ?? 0.9, floor = o.floor ?? -1.4, m = tops[0].length, D = (j) => (Array.isArray(dur) ? dur[j] : dur);
  const T0 = o.start || tops[0], gap = o.gap || Math.hypot(T0[1][0] - T0[0][0], T0[1][1] - T0[0][1]);
  const N = T0.map((p) => Array.from({ length: n }, (_, i) => ({ x: p[0], y: p[1] + i * seg, px: p[0], py: p[1] + i * seg })));
  const step = (top, j) => {
    for (let a = 0; a < m; a++) { N[a][0].x = top[a][0]; N[a][0].y = top[a][1]; for (let i = 1; i < n; i++) { const q = N[a][i], w = o.wind ? o.wind(j, a, i) : [0, 0]; let vx = (q.x - q.px) * drag, vy = (q.y - q.py) * drag; const sp = Math.hypot(vx, vy); if (sp > 3) { vx *= 3 / sp; vy *= 3 / sp; } q.px = q.x; q.py = q.y; q.x += vx + w[0]; q.y += vy + g + w[1]; } }
    for (let it = 0; it < 5; it++) {
      for (let a = 0; a < m; a++) for (let i = 1; i < n; i++) { const p = N[a][i - 1], q = N[a][i], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.001, f = (d - seg) / d; if (i === 1) { q.x -= dx * f; q.y -= dy * f; } else { q.x -= dx * f * 0.6; q.y -= dy * f * 0.6; p.x += dx * f * 0.4; p.y += dy * f * 0.4; } if (q.y > floor) { q.y = floor; q.x = q.px + (q.x - q.px) * 0.4; } }
      for (let a = 0; a + 1 < m; a++) for (let i = 1; i < n; i++) { const p = N[a][i], q = N[a + 1][i], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.001; if (d <= gap) continue; const f = ((d - gap) / d) * 0.5; p.x += dx * f; p.y += dy * f; q.x -= dx * f; q.y -= dy * f; }
    }
  };
  const read = () => N.map((t) => t.map((q) => [q.x, q.y])), out = [], k = tops.length;
  const run = (j, prev, keep) => { const d = D(j), rd = Math.max(1, Math.round(d * 0.6)), mv = Math.min(3, rd); for (let t = 1; t <= d; t++) { const u = Math.min(1, t / mv); step(tops[j].map((p, a) => mix(prev[a], p, u)), j); if (keep && t === rd) out[j] = read(); } };
  for (let t = 0; t < 70; t++) step(T0, 0);
  if (o.loop) for (let r = 0; r < 5; r++) for (let j = 0; j < k; j++) run(j, tops[(j + k - 1) % k], r === 4);
  else for (let j = 0; j < k; j++) run(j, j ? tops[j - 1] : T0, true);
  return out;
}
// ---- a surface of cloth as hard pixels: pt(u, v) -> frame px; paint(u, v) -> a colour, or 0 (nothing there). Laid on
// row by row in v, or with `side` column by column in u (the later over the earlier: a limp flag's outer folds)
export function sheet(L, pt, paint, o = {}) {
  const nu = o.nu || 72, nv = o.nv || 110;
  const dot = (u, v) => { const c = paint(u, v); if (c) { const q = pt(u, v); L.px(Math.floor(q[0] + 0.5), Math.floor(q[1] + 0.5), c); } };
  if (o.side) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) dot(i / nu, j / nv); else for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) dot(i / nu, j / nv);
}
// a grid of points (rows of equal length) as a smooth surface: at(u along a row, v down the rows)
export function surface(rows) {
  const m = rows.length - 1, w = rows[0].length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  return (u, v) => { const y = Math.min(m - 1e-6, Math.max(0, v * m)), x = Math.min(w - 1e-6, Math.max(0, u * w)), r = Math.floor(y), c = Math.floor(x), t = y - r, s = x - c, G = (i, k) => mix(rows[Math.min(m, Math.max(0, i))][c], rows[Math.min(m, Math.max(0, i))][c + 1], s)[k];
    return [0, 1].map((k) => cr(G(r - 1, k), G(r, k), G(r + 1, k), G(r + 2, k), t)); };
}
// ---- the path a weapon's tip has just come along, from one pose to the next (world points, for smear(): it starts
// thin where the tip was and ends at the tip). tip(pose) -> [x, y]; from, to: poses; a: where along the way it starts
export function swept(tip, from, to, a = 0, n = 10) {
  const L = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? x + (y - x) * t : Array.isArray(x) && Array.isArray(y) ? x.map((v, i) => L(v, y[i], t)) : y), out = [];
  for (let i = 0; i <= n; i++) { const t = a + ((1 - a) * i) / n, p = {}; for (const k of Object.keys(to)) p[k] = k in from ? L(from[k], to[k], t) : to[k]; out.push(tip(p)); }
  return out;
}
