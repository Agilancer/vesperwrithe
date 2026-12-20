// The aqueduct's two long fish, second pass (set 3 of the beasts, oozes and haunted things, 20 December 2026): the
// Lamprey Thing and the Storm Eel, drawn with the craft (_craft.mjs) for deep.mjs, which keeps their clips and timing.
// Skipped by tools/bake_packs.mjs (the leading underscore).
//
// Both are one body along a spine. The spine is a curve through hand-set points, measured from the head back for the
// animal's own length (it never stretches), and the body is raised round it: a girth that swells behind the head and
// tapers to the tail, modelled from the one light, the belly pale, the back blotched, the fins standing off the back of
// the curve (so they stay on the animal's back however it bends).
//
//   the Lamprey Thing   a jawless grey-violet length of gristle a metre long: an oral disc (a round sucker ringed with
//                       horn teeth, shut to a thick lip, flared open to strike), a pale eye, the row of gill pores
//                       behind it, two low back fins and a tail fin. On dry stone it loops like a leech: the sucker
//                       holds while the tail is drawn up into an arch, the tail holds while the head reaches on (each
//                       planted end is drawn exactly as far back as the body goes on: 0.9 px a tick). To strike it
//                       rears into an S over its own coils with the disc flaring, and throws its whole length out.
//   the Storm Eel       a ribbon of an eel swimming the damp air: a blunt head with an underslung jaw and needle
//                       teeth, a fin running the length of its back and belly that ripples a beat behind the body, the
//                       lights of its electric organs in a row down its flank. They kindle one by one from the head
//                       as it charges; discharged, it throws forked arcs all round itself. It dies belly up.
import { E, INK, VOID, WHITE, clamp, lerp } from './_elements.mjs';
import { model, shape, taper, trace, stamp, spline, despeckle } from './_craft.mjs';

const EL = E.eel, BL = E.belly, FN = E.fin, BT = E.bolt;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
// the spine: a curve through ctrl (tail .. head), walked back from the head for `len` px; a curve that runs out is
// carried on along the floor behind it. Returns the points a pixel apart, head first.
function spineOf(ctrl, len) {
  const c = spline(ctrl, false, 10).reverse(), out = [c[0]]; let i = 1, left = 1, cur = c[0];
  while (out.length <= len) {
    if (i >= c.length) { const p = out[out.length - 1], q = out[out.length - 2] || [p[0] + 1, p[1]], d = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; out.push([p[0] + (p[0] - q[0]) / d, p[1] + (p[1] - q[1]) / d * 0.5]); continue; }
    const d = Math.hypot(c[i][0] - cur[0], c[i][1] - cur[1]);
    if (d < left) { left -= d; cur = c[i]; i++; continue; }
    cur = [cur[0] + ((c[i][0] - cur[0]) / d) * left, cur[1] + ((c[i][1] - cur[1]) / d) * left]; out.push(cur); left = 1;
  }
  return out;
}
// the way the spine runs at sample j (toward the head) and the animal's back there (up, for one heading right)
function frameAt(S, j) { const a = S[Math.min(S.length - 1, j + 2)], b = S[Math.max(0, j - 2)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return { u, n: [u[1], -u[0]] }; }
// the body: the mask round the spine (hw(t): half its girth, t 0 at the head .. 1 at the tail), every pixel given its
// place on the animal (j along it, sd toward its back in px, k the girth there)
function body(L, T, S, hw) {
  const N = S.length - 1, pts = []; for (let j = 0; j <= N; j += 3) pts.push([...T(S[j]), hw(j / N)]); pts.push([...T(S[N]), hw(1)]);
  const m = shape(L, taper(pts, 3), false), b = m.bounds(), at = new Map();
  if (b) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!m.a(x, y)) continue; let best = 0, bd = 1e9; for (let j = 0; j <= N; j++) { const q = T(S[j]), d = (x + 0.5 - q[0]) ** 2 + (y + 0.5 - q[1]) ** 2; if (d < bd) { bd = d; best = j; } } const f = frameAt(S, best), q = T(S[best]); at.set(y * L.w + x, { j: best, sd: (x + 0.5 - q[0]) * f.n[0] + (y + 0.5 - q[1]) * f.n[1], k: hw(best / N) }); }
  return { m, at: (x, y) => at.get(y * L.w + x) };
}
// a fin standing off the back (side 1) or the belly (-1) of the spine from sample j0 to j1: h(t) its height, a lit ray
// every third pixel
function fin(L, T, S, hw, j0, j1, h, side, R, o = {}) {
  const N = S.length - 1, base = [], top = [];
  for (let j = j0; j <= j1; j++) { const f = frameAt(S, j), t = (j - j0) / Math.max(1, j1 - j0), k = hw(j / N) - 0.6, q = S[j], hh = h(t, j); base.push(T([q[0] + f.n[0] * side * k, q[1] + f.n[1] * side * k])); top.push(T([q[0] + f.n[0] * side * (k + hh) - f.u[0] * (o.rake ?? 1), q[1] + f.n[1] * side * (k + hh) - f.u[1] * (o.rake ?? 1)])); }
  const m = shape(L, [...base, ...top.reverse()], false); top.reverse();
  for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, R[0]);
  for (let j = 0; j < base.length; j += 3) trace(L, [base[j], top[j]], R[1], { only: (x, y) => m.a(x, y) });
  trace(L, top, R[side > 0 ? 2 : 1], { only: (x, y) => m.a(x, y) });
  return m;
}

// ------------------------------------------------------------------------------------------------ the Lamprey Thing
const LLEN = 38;
const lhw = (t) => (t < 0.06 ? lerp(2.7, 3.2, t / 0.06) : t < 0.52 ? 3.3 : t < 0.9 ? lerp(3.3, 1.5, (t - 0.52) / 0.38) : lerp(1.5, 0.6, (t - 0.9) / 0.1));
// the loop: the tail's tip on tx and the sucker on hx, the arch between them just tall enough to take up its length;
// c where along it the arch stands (0 tail .. 1 head), lift the head's height off the flags
function loopCtrl(tx, hx, c, lift) {
  const k = Math.log(0.5) / Math.log(c), make = (A) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, w = Math.pow(t, k), b = Math.sin(Math.PI * w) ** 2, hl = t > 0.7 ? ((t - 0.7) / 0.3) ** 2 * lift : 0; pts.push([lerp(tx, hx, t), -2.9 - A * b - hl - (t < 0.12 ? 0 : 0.3)]); } return pts; };
  const lenOf = (pts) => { const s = spline(pts, false, 6); let l = 0; for (let i = 1; i < s.length; i++) l += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return l; };
  let lo = 0, hi = 30; for (let it = 0; it < 24; it++) { const mid = (lo + hi) / 2; if (lenOf(make(mid)) < LLEN) lo = mid; else hi = mid; }
  return make(lo);
}
// the four frames of the loop (twice to the clip's eight): [tail x, head x, where the arch stands, the head's lift]
const GAIT = [[-22, 12, 0.5, 0], [-17.5, 7.5, 0.42, 0], [-13, 3, 0.5, 0], [-17.5, 7.5, 0.62, 5]];
const REST = (rear, nod = 0) => [[-24, -2.5], [-14, -3], [-5, -3.1], [2, -3.3], [6.5, -4.6 - rear * 0.4], [10 + nod, -3.4 - rear]];
// Pose: g (0..3: a frame of the loop), or c (the spine's points, tail .. head), or rear (resting, the head raised);
// mo (the disc: 0 shut .. 1 flared), smear, dead, nod
export function lampreyDraw(k, p) {
  const F = k.F, T = (q) => F.P(q), R = EL, mo = p.mo || 0, dead = !!p.dead;
  const ctrl = p.c || (p.g !== undefined ? loopCtrl(...GAIT[p.g]) : REST(p.rear ?? 4, p.nod || 0)), S = spineOf(ctrl, LLEN), N = S.length - 1;
  // the fins, behind the body: one down the back and the tail's own, above and below
  F.part((L) => {
    const FR = [R[2], R[1], R[3]];   // one low fin down the back to the tail, a step darker than the back it stands on
    fin(L, T, S, lhw, 13, N, (t) => 0.8 + 1.6 * Math.sin(Math.PI * clamp(t * 0.84 + 0.1)), 1, FR);
    fin(L, T, S, lhw, 32, N, (t) => 1.8 * Math.sin(Math.PI * clamp(t * 0.8 + 0.1)), -1, FR);
  });
  // the body
  F.part((L) => {
    const B = body(L, T, S, lhw);
    model(L, B.m, R, { depth: 1, lo: 1, hi: 4, gamma: 1.05, blur: 1, rim: 1, rimW: 1.1, amb: 0.26,
      fn: (x, y, s) => { const q = B.at(x, y); if (!q) return s; if (q.sd < -q.k * 0.3) return { c: BL[clamp(s - 1, 1, 3)] }; if (q.sd > q.k * 0.15 && q.j > 7 && (q.j + 3) % 7 < 3 && s < 4) return s - 1; return s; } });
    // the gill pores: seven in the animal, five that read, each a slit two pixels deep, in a row behind the eye
    for (let i = 0; i < 5; i++) { const j = 5 + i * 2, f = frameAt(S, j), q = S[j], a = T([q[0] + f.n[0] * 0.9, q[1] + f.n[1] * 0.9]), b = T([q[0] - f.n[0] * 0.3, q[1] - f.n[1] * 0.3]); trace(L, [a, b], R[0], { only: (x, y) => B.m.a(x, y) }); }
    // the eye, high on the head
    { const f = frameAt(S, 2), q = S[2], e = R0(T([q[0] + f.n[0] * 1.5, q[1] + f.n[1] * 1.5])); stamp(L, ['wk'], { w: dead ? R[3] : R[5], k: VOID }, e, [0, 0], { only: (x, y) => B.m.a(x, y) }); }
    despeckle(L, { keep: (c) => c === R[0] || c === R[5] || c === VOID });
  }, { sep: INK });
  // the oral disc at the head's end: shut, a thick lip; flared, a ring of flesh round the dark with its horn teeth
  F.part((L) => {
    const f = frameAt(S, 0), h = S[0], c = T([h[0] + f.u[0] * (0.6 + mo), h[1] + f.u[1] * (0.6 + mo)]), ru = 1.5 + mo * 1.3, rn = 3.3 + mo * 1.5;
    const el = (ku, kn) => Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, x = Math.cos(a) * ru * ku, y = Math.sin(a) * rn * kn; return [c[0] + f.u[0] * x + f.n[0] * y, c[1] + f.u[1] * x + f.n[1] * y]; });
    const lip = shape(L, el(1, 1)); model(L, lip, FN, { depth: 0.8, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    if (mo > 0.25) {
      const pit = shape(L, el(0.55, 0.62)); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (pit.a(x, y)) L.px(x, y, E.ink[1]);
      const n = mo > 0.7 ? 6 : 4; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.5, q = R0([c[0] + f.u[0] * Math.cos(a) * ru * 0.5 + f.n[0] * Math.sin(a) * rn * 0.56, c[1] + f.u[1] * Math.cos(a) * ru * 0.5 + f.n[1] * Math.sin(a) * rn * 0.56]); if (pit.a(q[0], q[1])) L.px(q[0], q[1], E.barn[4]); }
    }
  }, { sep: INK });
  // the strike's smear, laid along the body it has just thrown out
  if (p.smear) k.part(() => { const at = (j) => { const f = frameAt(S, j), q = S[j]; return [q[0] + f.n[0] * 3.6, q[1] + f.n[1] * 3.6]; }; k.smear([at(24), at(13), at(3)], [1, 3, 4.6]); });
}

// ------------------------------------------------------------------------------------------------ the Storm Eel
const ELEN = 42;
const ehw = (t) => (t < 0.08 ? lerp(2.3, 3.2, t / 0.08) : t < 0.2 ? lerp(3.2, 2.8, (t - 0.08) / 0.12) : t < 0.8 ? lerp(2.8, 1.9, (t - 0.2) / 0.6) : lerp(1.9, 0.6, (t - 0.8) / 0.2));
// a forked arc of current from a (frame px) along deg for len px: a white core, the blue beside it
function arc(L, a, deg, len, seed, fork = true) {
  const pts = [a], n = Math.max(2, Math.round(len / 3.2)); let d = deg;
  for (let i = 1; i <= n; i++) { d += ((((seed * 7 + i * 13) % 5) - 2) * 22); const r = (d * Math.PI) / 180, q = pts[i - 1]; pts.push([q[0] + Math.cos(r) * (len / n), q[1] + Math.sin(r) * (len / n)]); d = deg + (d - deg) * 0.35; }
  trace(L, pts.map(([x, y]) => [x, y + 1]), BT[1]); trace(L, pts, BT[2]); trace(L, pts.slice(0, Math.ceil(pts.length * 0.6)), BT[3]);
  if (fork && n > 2) { const q = pts[n - 1], r = ((deg + (seed % 2 ? 48 : -48)) * Math.PI) / 180, e = [q[0] + Math.cos(r) * len * 0.34, q[1] + Math.sin(r) * len * 0.34]; trace(L, [q, e], BT[2]); }
}
// Pose: ph (the swimming wave's phase, turns), amp (its height at the tail), ch (the charge, 0..1), li (how many of its
// seven lights are kindled), hot (they burn white), arcs (1..3: the arcs standing off it as it winds up), zap (0..3: the
// discharge's frame; 3 its last sparks), kink (hurt: bent sharp), drop (0..1: sinking to the flags), dead (belly up)
export function eelDraw(k, p) {
  const F = k.F, T = (q) => F.P(q), R = EL, ph = p.ph || 0, amp = p.amp ?? 3, ch = p.ch || 0, drop = p.drop || 0, dead = !!p.dead, zap = p.zap;
  const y0 = lerp(-8, -3.6, drop), ctrl = [];
  for (let i = 0; i <= 14; i++) { const s = i / 14, t = 1 - s, a = amp * (0.22 + 0.78 * t) * (1 - drop * 0.75); ctrl.push([lerp(-25, 17, s) + (p.kink ? Math.sin(s * 9) * p.kink : 0), Math.min(-3.4, y0 + Math.sin((t * 1.25 - ph) * Math.PI * 2) * a + (dead ? 0 : -t * 0.6))]); }
  const S = spineOf(ctrl, ELEN), N = S.length - 1, side = dead ? -1 : 1;
  // the fin down the back and the one down the belly, rippling a beat behind the body; they meet round the tail's point
  F.part((L) => {
    const rip = (t, j) => 0.5 * Math.sin((j / N * 3 - ph + 0.2) * Math.PI * 2), FR = [R[2], R[3], R[4]], flat = drop >= 1 ? 0.4 : 1;
    fin(L, T, S, ehw, 8, N, (t, j) => Math.max(0.6, (2.6 + rip(t, j)) * flat * Math.sin(Math.PI * clamp(t * 0.86 + 0.1))), side, FR);
    fin(L, T, S, ehw, 13, N, (t, j) => Math.max(0.5, (2 - rip(t, j)) * flat * Math.sin(Math.PI * clamp(t * 0.82 + 0.12))), -side, FR);
    const tip = S[N], f = frameAt(S, N), e = T([tip[0] - f.u[0] * 2.4, tip[1] - f.u[1] * 2.4]); trace(L, [T(tip), e], R[2]);
  });
  // the body: slate on the back, pale under, the lights of its electric organs in a row down the flank
  F.part((L) => {
    const B = body(L, T, S, ehw);
    model(L, B.m, R, { depth: 1, lo: 1, hi: 4, gamma: 1.05, blur: 1, rim: 1, rimW: 1.1, amb: 0.26,
      fn: (x, y, s) => { const q = B.at(x, y); if (!q) return s; if (q.sd * side < -q.k * 0.25) return { c: BL[clamp(s - 1, 1, 3)] }; return s; } });
    // dark at rest; kindled one by one from the head through the charge (li of the seven), then burning whiter (hot)
    const lit = zap !== undefined && zap < 3 ? 7 : p.li || 0, hot = !!p.hot || (zap !== undefined && zap < 3);
    for (let i = 0; i < 7; i++) { const j = 9 + i * 4, q = S[j], f = frameAt(S, j), a = R0(T([q[0] - f.u[0] * 0.4, q[1] - f.u[1] * 0.4])), on = i < lit; if (!B.m.a(a[0], a[1])) continue; L.px(a[0], a[1], dead ? R[1] : on ? BT[hot ? 3 : 2] : BT[0]); if (B.m.a(a[0] + 1, a[1])) L.px(a[0] + 1, a[1], dead ? R[1] : on ? BT[hot ? 2 : 1] : R[1]); }
    // the gill slit and the small fin behind it
    { const q = S[6], f = frameAt(S, 6); trace(L, [T([q[0] + f.n[0] * 1.2 * side, q[1] + f.n[1] * 1.2 * side]), T([q[0] - f.n[0] * 1 * side, q[1] - f.n[1] * 1 * side])], R[0], { only: (x, y) => B.m.a(x, y) }); }
    despeckle(L, { keep: (c) => BT.includes(c) || c === R[0] });
  }, { sep: INK });
  // the head: the brow, the eye, the underslung jaw with its teeth
  F.part((L) => {
    const f = frameAt(S, 0), h = S[0], Q = (a, b) => T([h[0] + f.u[0] * a + f.n[0] * b * side, h[1] + f.u[1] * a + f.n[1] * b * side]), open = p.jaw ?? (ch > 0.5 || zap !== undefined ? 1 : 0.4);
    const jm = shape(L, [Q(-3.4, -1.2), Q(0.5, -1.6 - open * 0.5), Q(3.6, -1.5 - open * 1.3), Q(4.4, -2.3 - open * 1.3), Q(1.5, -3.3 - open * 0.8), Q(-2.8, -3)]);
    model(L, jm, BL, { depth: 0.6, lo: 1, hi: 3, blur: 0, rim: 0, amb: 0.3 });
    if (open > 0.6) { const mm = shape(L, [Q(-1.6, -0.9), Q(4, -0.6), Q(3.8, -1.5 - open * 1.2), Q(0.4, -1.6 - open * 0.4)], false); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (mm.a(x, y) && !jm.a(x, y)) L.px(x, y, E.ink[1]); }
    const hm = shape(L, [Q(-4, -0.9), Q(-3.6, 2.4), Q(-0.6, 3.1), Q(2.6, 2.3), Q(4.6, 0.9), Q(5, -0.2), Q(3.8, -0.9), Q(0, -1)]);
    model(L, hm, R, { depth: 0.9, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.28 });
    for (const a of [1.2, 2.9]) { const q = R0(Q(a, -1.1)); L.px(q[0], q[1], E.barn[4]); }
    const e = R0(Q(1.6, 1)); stamp(L, ['ek'], { e: dead ? R[3] : ch > 0 || zap !== undefined ? BT[3] : E.lure[3], k: VOID }, e, [0, 0], { only: (x, y) => hm.a(x, y) });
  }, { sep: INK });
  // the charge: sparks crawling on its back as the organs kindle; let go, forked arcs all round it
  // the charge winding up: arcs standing off its head, its tail and its belly, longer each frame (arcs 1..3); spent,
  // two last sparks on its back
  if (p.arcs) F.part((L) => { const len = [0, 5, 8.5, 12][p.arcs], sd = Math.round(ph * 40) + p.arcs;
    for (const [j, deg, k] of [[1, -38, 1], [N, 196, 1], [20, 84, 0.9], ...(p.arcs > 1 ? [[13, -104, 0.8], [30, -76, 0.7]] : [])]) { const q = S[j], r = (deg * Math.PI) / 180; arc(L, T([q[0] + Math.cos(r) * 3.2, q[1] + Math.sin(r) * 3.2]), deg, len * k, sd + j, p.arcs > 1); } });
  if (zap === 3) F.part((L) => { for (let i = 0; i < 2; i++) { const j = 8 + i * 17, q = S[j], f = frameAt(S, j); arc(L, T([q[0] + f.n[0] * 3.4, q[1] + f.n[1] * 3.4]), -90 + i * 30, 5, i + 3, false); } });
  if (zap !== undefined && zap < 3) F.part((L) => {
    const outs = [[2, -62], [10, -118], [18, -84], [27, -100], [36, -72], [6, 64], [16, 110], [25, 82], [34, 96], [0, 4], [N, 176]];
    outs.forEach(([j, deg], i) => { if ((i + zap) % 3 === 2) return; const q = S[j], r = ((deg + zap * 9) * Math.PI) / 180; arc(L, T([q[0] + Math.cos(r) * 3, q[1] + Math.sin(r) * 3]), deg + (zap - 1) * 10, 10 + ((i * 5 + zap * 3) % 7), i * 3 + zap); });
  });
  if (drop >= 1) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);   // lying on the flags
}
