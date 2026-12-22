// The Household's MADE things (the Porcelain Doll, the Music-Box Dancer, the Marionette): one jointed-doll body. A
// figure is a hip and a shoulder point, two hands and two feet to reach for; every limb is two glazed (or lacquered)
// pieces on ball joints at shoulder, elbow, hip and knee, with one hard highlight down its lit side. A kind brings its
// own torso, skirt, head, hands and feet. `tilt` (degrees about `piv` on the floor) and `off` pose the whole figure
// (a stiff thing falls like a plank); nothing painted is ever turned as a bitmap.
import { ikp, add, mix, dim, R, hash, Img } from '../_kit.mjs';
// a hand-pixelled grid laid on its side (an exact quarter turn: 1 clockwise, -1 the other way) and where its pivot went
export function turn(g, cw) { const o = new Img(g.h, g.w); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = g.get(x, y); if (c >>> 24) { if (cw > 0) o.px(g.h - 1 - y, x, c); else o.px(y, g.w - 1 - x, c); } } return o; }
export const turnPivot = (g, [px, py], cw) => (cw > 0 ? [g.h - 1 - py, px] : [py, g.w - 1 - px]);

export const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 4, 2];
export const T = (v, j) => v[Math.min(j, v.length - 1)];
export const xf = (p) => { const a = ((p.tilt || 0) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = p.piv || 0, o = p.off || [0, 0]; return (q) => [px + c * (q[0] - px) - s * q[1] + o[0], s * (q[0] - px) + c * q[1] + o[1]]; };
// a ball joint: a bead with its own hard light
export function ball(L, q, Rp) { const x = R(q[0]), y = R(q[1]), n = Rp.length - 1; L.rect(x - 1, y - 1, 3, 3, Rp[n - 2]); L.px(x - 1, y - 1, Rp[n]); L.px(x, y - 1, Rp[n - 1]); L.px(x - 1, y, Rp[n - 1]); L.px(x + 1, y + 1, Rp[1]); L.px(x, y + 1, Rp[n - 3]); L.px(x + 1, y, Rp[n - 3]); }
// one piece of a limb (world points), glazed
export function seg(st, L, a, b, w0, w1, Rp) {
  st.limb(L, a, b, w0, w1, Rp, { belly: 0.1, bevel: 1.2, base: 0.56, contrast: 0.66 });
  const A = st.P(a), B = st.P(b), dx = B[0] - A[0], dy = B[1] - A[1], n = Math.hypot(dx, dy) || 1; let nx = -dy / n, ny = dx / n; if (nx + ny > 0) { nx = -nx; ny = -ny; }
  const k = Math.max(0, (w0 + w1) / 2 - 1), p = mix(A, B, 0.25), q = mix(A, B, 0.6);
  L.line(R(p[0] + nx * k), R(p[1] + ny * k), R(q[0] + nx * k), R(q[1] + ny * k), Rp[Rp.length - 1]);
}
export function limb(st, L, root, tgt, l1, l2, bend, w, Rp, Bp = Rp) {
  const k = ikp(root, tgt, l1, l2, bend); seg(st, L, root, k.mid, w, w * 0.85, Rp); seg(st, L, k.mid, k.end, w * 0.9, w * 0.72, Rp);
  ball(L, st.P(root), Bp); ball(L, st.P(k.mid), Bp); return { root, mid: k.mid, end: k.end };
}
// p: hip, sh, nh, fh, nf, ff (world, before tilt), ab / lb (bends), tilt, piv, off
// o: Rp (limb ramp; or arm / leg ramps [near, far]), Bp (joint ramp), arm [l1, l2, w], leg [l1, l2, w], sep, and the
//    kind's own back(L, X, p), torso, skirt, head, hand(L, k, far, Rp), foot(L, k, far, Rp)
export function figure(st, p, o) {
  const X = xf(p), out = { X }, Bn = o.Bp || o.Rp, fd = o.farDim ?? 2, Bf = dim(Bn, fd), opt = { sep: o.sep };
  const ramp = (set, far) => (Array.isArray(set[0]) ? (far ? dim(set[1], fd) : set[0]) : far ? dim(set, fd) : set);
  const arm = (L, far) => { const Rp = ramp(o.armR || o.Rp, far), k = limb(st, L, X(add(p.sh, far ? [2, 1] : [-1, 1])), X(far ? p.fh : p.nh), o.arm[0], o.arm[1], p.ab ?? 1, o.arm[2], Rp, far ? Bf : Bn); o.hand && o.hand(L, k, far, Rp, p); return k; };
  const leg = (L, far) => { const Rp = ramp(o.legR || o.Rp, far), k = limb(st, L, X(add(p.hip, far ? [2, 0] : [-1, 0])), X(far ? p.ff : p.nf), o.leg[0], o.leg[1], p.lb ?? -1, o.leg[2], Rp, far ? Bf : Bn); o.foot && o.foot(L, k, far, Rp, p); return k; };
  st.part((L) => { out.fl = leg(L, true); out.fa = arm(L, true); });
  if (o.back) st.part((L) => o.back(L, X, p), opt);
  st.part((L) => o.torso(L, X, p), opt);
  st.part((L) => { out.nl = leg(L, false); }, opt);
  if (o.skirt) st.part((L) => o.skirt(L, X, p), opt);
  st.part((L) => o.head(L, X, p), opt);
  st.part((L) => { out.na = arm(L, false); }, opt);
  return out;
}
// strings: one pixel, pale, never outlined: laid on the finished key, and only where nothing else is drawn
export function strings(d, st, pairs, col) { const im = d.F.img; for (const [a, b] of pairs) { const A = st.P(a).map(R), B = st.P(b).map(R), n = Math.max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1]), 1); for (let i = 0; i <= n; i++) { const x = R(A[0] + ((B[0] - A[0]) * i) / n), y = R(A[1] + ((B[1] - A[1]) * i) / n); if (!im.a(x, y)) im.px(x, y, col); } } return d; }
export function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 5; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// shards on the floor about a point (frame px): little three-cornered pieces
export function shards(L, q, n, seed, Rp, spread = 12) {
  for (let i = 0; i < n; i++) { const x = R(q[0] + (hash(i, seed, 4) * 2 - 1) * spread), y = R(q[1]), s = 1 + ((hash(i, seed, 5) * 3) | 0); L.poly([[x - s, y], [x, y - s - 1], [x + s, y]], Rp[Rp.length - 2 - (i % 2)]); L.px(x, y - s - 1, Rp[Rp.length - 1]); L.px(x + s, y, Rp[1]); }
}
// ---- the hung things' own (the Marionette, the Puppeteer's Hand) ----
// strings that END on what they hold: one pixel, pale, from the cross (a) toward the joint (b), bowed by `bow` (world px
// at the middle: slack, or left behind by a fall); each stops at the first of the figure it meets
// (`behind`: it runs on behind the figure to its joint), so none hangs past what it holds;
// `skip`: px from the bar in which the bar's own short arm does not stop it
export function hung(d, st, list, col) {
  const im = d.F.img, own = new Set();
  for (const { a, b, bow = [0, 0], behind, skip = 0 } of list) {
    const A = st.P(a), B = st.P(b), n = Math.max(2, Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) * 1.6)); let away = false, last = -1;
    for (let i = 0; i <= n; i++) {
      const t = i / n, k = 4 * t * (1 - t), x = R(A[0] + (B[0] - A[0]) * t + bow[0] * k), y = R(A[1] + (B[1] - A[1]) * t + bow[1] * k), q = y * im.w + x; if (q === last) continue; last = q;
      if (im.a(x, y) && !own.has(q)) { if (away && !behind && Math.hypot(x - A[0], y - A[1]) > skip) break; continue; } away = true; if (y >= d.F.oy) break; im.px(x, y, col); own.add(q);
    }
  }
  return d;
}
// the control cross: a bar three pixels deep, lit along its top, and the short bar let across it, pegged in brass; its
// ends keep their red paint. half: the long bar's half length; -> the points its strings are tied at, t -1..1 along it
export function cross(st, C, tilt, half, W, RED, BR) {
  const u = [Math.cos((tilt * Math.PI) / 180), -Math.sin((tilt * Math.PI) / 180)], on = (t, dy = 0) => [C[0] + u[0] * half * t, C[1] + u[1] * half * t + dy];
  st.part((L) => {
    const bar = (a, b, S) => { const A = st.P(a).map(R), B = st.P(b).map(R); [S[5], S[4], S[2]].forEach((c, i) => L.line(A[0], A[1] + i - 1, B[0], B[1] + i - 1, c)); };
    bar(add(C, [-4, 3]), add(C, [4, -3]), W); bar(on(-1), on(1), W); for (const s of [-1, 1]) bar(on(s), on(s * 0.86), [0, 0, RED[1], 0, RED[2], RED[3]]);
    const c = st.P(C).map(R); L.rect(c[0] - 2, c[1] - 1, 4, 3, W[3]); L.rect(c[0] - 2, c[1] - 1, 4, 1, W[5]); L.rect(c[0] - 1, c[1], 2, 1, BR[5]); L.px(c[0], c[1], BR[3]);
  });
  return (t) => on(t, 2);
}
// a blow's trace (a layer) laid on the finished key: no outline, and one pixel clear of the figure, so it is never a part of it
export function trace(d, st, L) {
  const im = d.F.img, was = im.d.slice(), solid = (x, y) => was[y * im.w + x] >>> 24;
  for (let y = 1; y < d.F.oy; y++) for (let x = 1; x < im.w - 1; x++) { const c = L.get(x, y); if (c && !solid(x, y) && !solid(x + 1, y) && !solid(x - 1, y) && !solid(x, y + 1) && !solid(x, y - 1)) im.px(x, y, c); }
  return d;
}
