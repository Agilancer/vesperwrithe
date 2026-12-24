// The Bone Host, remade (Knitbones, the Bone Bowman, the Pike Ossuant): the one skeleton the three of them wear. Real bones on
// Straker's measure, each a form of its own: a shaft with a knuckle at either end, a cage of ribs one can see through, a spine
// that bends, a hip with a socket in it. Nothing here is what one knows them by: their rags, arms and heads are their own.
//   rig(p, P)              the joints of a pose
//   bone(L, a, b, w, o)    a long bone from a to b
//   cage, pelvis, spine, legOn, armOn, skulls, hands
import { PAL, INK, Img, R, clamp, lerp, add, sub, dir, len, at, down, tube, shape, frameAt, bodyOf, lay, face, stamp, mk, key, rag, strip, puff, legOf, armTo, finish, bodyBox, onFloor, quarter } from '../rogues/_men.mjs';
export * from '../rogues/_men.mjs';
import { nod } from '../thieves/_faces.mjs';
export { strand, whip } from '../servants/_springs.mjs';
const { PHOBOS: PH, ENV } = PAL;
export const BONE = PH.bone, HOLLOW = PH.leather;            // the bone, and the dark inside a ribcage
export const B = { TH: 13.6, SH: 13, UA: 10.6, FA: 10.4 };   // thigh, shin, upper arm, forearm
export const DIM = down(BONE), DIM2 = down(BONE, 2);

// ---- a long bone: a knuckle, a waisted shaft, a knuckle; w: half its thickness at the shaft. The shaft is grey, the knuckles take the light
export function bone(L, a, b, w = 1.1, o = {}) {
  const M = o.M || BONE, e = o.e ?? w + 0.9, f = o.f ?? e;
  tube(L, a, b, [[0, e, e], [0.12, e * 0.92, e * 0.92], [0.24, w, w], [0.78, w, w], [0.9, f * 0.92, f * 0.92], [1, f, f]], M, o.i ?? 3, { cap0: e * 0.75, cap1: f * 0.75, th: [0.36, 0.72, 0.95], mark: ({ s, c }) => (s > 0.24 && s < 0.78 && c === 3 ? -1 : 0) });
}
// ---- the spine from the hip to the neck: a bead to a vertebra, a shadow between
export function spine(L, m, y0, y1, x = -2.6, M = BONE) { for (let y = y0; y <= y1; y += 0.5) { const q = m(x, y), bead = Math.floor((y - y0) / 2.6) !== Math.floor((y - y0 + 0.5) / 2.6); L.rect(R(q[0]) - 1, Math.floor(q[1]), 3, 1, bead ? M[1] : M[3]); L.px(R(q[0]) + 1, Math.floor(q[1]), bead ? M[1] : M[4]); } }
// ---- the ribs: the dark of the cage, the far ribs in it, four near ones round to the breastbone, each a lit edge over its own shade
export function cage(L, m, o = {}) {
  const M = o.M || BONE;
  shape(L, m, [[-4.8, 19], [0.6, 20], [5, 18], [6.8, 13.4], [6, 8.4], [2.6, 6.2], [-3, 7], [-5.8, 11.6]], HOLLOW, 1, { planes: [[0, [[-7, 14], [8, 11], [8, 4], [-7, 4]]]], top: 0, back: 0, under: 0 });
  const arc = (y, x0, x1, dy, tone) => { let last = ''; for (let t = 0; t <= 1; t += 0.03) { const q = m(lerp(x0, x1, t), y - dy * Math.sin(t * Math.PI * 0.6)), x = R(q[0]), yy = Math.floor(q[1]), id = x + ',' + yy; if (id === last) continue; last = id; tone(x, yy, t); } };
  for (let i = 0; i < 4; i++) { const y = 19.2 - i * 3, out = [5, 6.2, 6.2, 4.6][i], back = [-4.4, -5.6, -5.8, -4.8][i]; arc(y, back, out, 2.4, (x, yy, t) => { L.px(x, yy + 1, M[t < 0.3 ? 1 : 2]); }); arc(y, back, out, 2.4, (x, yy, t) => { L.px(x, yy, M[t < 0.16 ? 2 : t < 0.5 ? 3 : t < 0.88 ? 4 : 3]); }); }
  for (let y = 17.6; y > 8.6; y -= 0.5) { const q = m(6 - Math.abs(y - 13.4) * 0.14, y); L.px(R(q[0]), Math.floor(q[1]), M[4]); }
  for (let t = 0; t <= 1; t += 0.05) { const q = m(lerp(5, -3, t), 18.6 + Math.sin(t * Math.PI) * 1.2); L.px(R(q[0]), Math.floor(q[1]), M[4]); L.px(R(q[0]), Math.floor(q[1]) + 1, M[2]); }
}
// ---- the shoulder: a plate of old bone, ridged like a scute, worn over the joint
export function plate(L, a, tilt = 0, M = BONE) {
  const f = frameAt(a, tilt);
  shape(L, f, [[-5.6, -2.6], [-6, 1.2], [-3.6, 4.4], [0.4, 5.2], [3.8, 3.4], [4.6, 0], [3, -2.8], [-0.6, -4], [-3.6, -4]], M, 3, { planes: [[2, [[-8, 1.6], [5, -0.6], [5, -6], [-8, -6]]], [4, [[-3.4, 5.6], [2, 6], [4, 3], [0, 3.2], [-3.4, 2.8]]]], lines: [[1, [[-5.6, 1], [-1, 2], [4, 0.6]]], [1, [[-5, -1.6], [-1, -0.8], [3.4, -1.8]]]], top: 0, under: -1, back: -1 });
}
// ---- the hip: the wing of it, its rim to the light, the socket dark
export function pelvis(L, m, M = BONE) {
  shape(L, m, [[-5, 4.6], [-2, 5.4], [1.4, 4], [4.6, 4.4], [5, 1.6], [3, -1.4], [1, -2.6, 1], [-1.4, -2.2], [-4.6, 0.4], [-5.8, 2.6]], M, 3, { planes: [[2, [[-7, 3], [-2.6, 2.6], [-1.6, -3], [-7, -3]]], [4, [[1.6, 4.4], [5.4, 4.6], [5, 1.8], [2.6, 2]]], [1, [[-1.6, 2.2], [1, 2.4], [1.2, 0.2], [-1, 0]]]], top: 1, under: -1, back: -1 });
}
// ---- a leg: thigh, kneecap, the two bones of the shin, a narrow foot
export function legOn(L, g, M = BONE) {
  bone(L, g.r, g.kn, 1.2, { M, e: 2, f: 2.1 });
  const u = sub(g.an, g.kn), n = len(u) || 1, v = [u[1] / n, -u[0] / n];
  bone(L, add(g.kn, v, -0.8), add(g.an, v, -1), 0.6, { M: down(M), e: 1, f: 0.9 }); bone(L, add(g.kn, v, 0.6), add(g.an, v, 0.4), 0.9, { M, e: 2.1, f: 1.4 });
  const k = add(g.kn, v, 1.2); L.rect(R(k[0]) - 1, R(k[1]) - 1, 2, 2, M[4]); L.px(R(k[0]), R(k[1]) - 1, M[5]);
  foot(L, g.an, g.pitch, M);
}
export function foot(L, q, pitch, M = BONE) {
  const fm = frameAt(q, pitch);
  shape(L, fm, [[-2.8, 0], [-0.8, 1.2], [1.4, 0.6], [4, -1.8], [6.2, -2.8], [6.4, -4, 1], [1.8, -4, 1], [0.4, -3], [-0.8, -4, 1], [-3, -4, 1]], M, 3, { planes: [[2, [[-5, 2], [-0.8, 2], [-0.8, -5], [-5, -5]]]], lines: [[4, [[1, 0], [5, -2.6]]], [1, [[4.2, -3], [4, -4]]]], top: 0, under: -1, back: -1 });
}
// ---- an arm: the ball of the shoulder, the upper bone, the pair of the forearm, the wrist
export function armOn(L, a, M = BONE) {
  bone(L, a.sh, a.el, 1.1, { M, e: 2.1, f: 1.8 });
  const u = sub(a.wr, a.el), n = len(u) || 1, v = [u[1] / n, -u[0] / n];
  bone(L, add(a.el, v, -0.9), add(a.wr, v, -0.9), 0.6, { M: down(M), e: 0.9, f: 0.8 }); bone(L, add(a.el, v, 0.5), add(a.wr, v, 0.4), 0.8, { M, e: 1.6, f: 1.2 });
}
// ---- skulls: 12 px of it, a deep socket with a spark in it, the cheekbone, the hole of the nose, teeth, a jaw of its own
const SK = { k: INK, ...key({ 123456: [BONE, 0] }), y: ENV.gold[4], Y: ENV.gold[5] };
const LV = `
  ....34454....
  ..233445554..
  .22334455555.
  .12333444555.
  1223333444455
  1223334kkk44k
  122333kkYYkY.
  .12233kkyykk.
  .1122334kk44.
  ...112334k445
  ....k2333444.
  ...12k3k3k3k.
  ...122k3k3k..
  ....122333...`;
export const skulls = (o = {}) => heads(LV, { ...SK, ...o }, [4, 12]);
// a head's states from one drawing: level, down, up; and with its eyes out (out: level, shut: thrown back)
export const heads = (g, P, piv, k = 3) => { const L = mk(g, P, piv), S = mk(g, { ...P, y: INK, Y: INK }, piv); return { level: L, down: nod(L, k), up: nod(L, -k), bow: nod(L, k * 1.8), out: S, shut: nod(S, -k), slump: nod(S, k * 1.8) }; };
// ---- hands of bone
const H = {
  claw: [`
    ....444..
    .334k.34.
    33444k.34
    2344k344.
    .233444k4
    ..23k.4k4
    ...3..4..`, [0, 3]],
  hang: [`
    .345.
    23445
    234.4
    .34.4
    .3.44
    .4.3.`, [2, 0]],
  grip: [`
    .345.
    23k45
    2344k
    .3k45
    .234.`, [1, 2]],
  flat: [`
    ...45...
    234344..
    12344455
    .1234344
    ..12.3.4`, [0, 2]],
};
export const hands = (M = BONE) => { const p = { k: INK, ...key({ 12345: [M, 0] }), 6: M[5] }; const q = { k: INK, 1: at(M, 1), 2: at(M, 2), 3: at(M, 3), 4: at(M, 4), 5: at(M, 5) }; return Object.fromEntries(Object.entries(H).map(([n, [g, piv]]) => [n, mk(g, q, piv)])); };

// a hand that rakes: w the wrist, a the way it reaches, open how far the fingers stand apart (degrees), curl how far their ends hook over
export function rake(L, w, a, open = 16, curl = 38, M = BONE, n = 4) {
  const pal = add(w, dir(a), 2.4); tube(L, add(w, dir(a), -0.4), add(w, dir(a), 3), [[0, 1.4, 1.4], [0.6, 2.3, 2.3], [1, 2.2, 2.2]], M, 3, { cap0: 0.8, cap1: 1 });
  const seg = (p, q, c0, c1) => { L.line(Math.floor(p[0]), Math.floor(p[1]), Math.floor(q[0]), Math.floor(q[1]), c0); L.px(Math.floor(q[0]), Math.floor(q[1]), c1); };
  for (let i = 0; i < n; i++) { const t = i - (n - 1) / 2, b = add(add(pal, dir(a), 1.2), dir(a + 90), -t * 1.5), k = add(b, dir(a - t * open), 3.6 - Math.abs(t) * 0.3), e = add(k, dir(a - t * open * 0.8 - curl), 3.4 - (i === n - 1 ? 0.8 : 0)); seg(b, k, M[i < n - 1 ? 3 : 2], M[4]); seg(k, e, M[i < n - 1 ? 3 : 2], M[4]); }
  const tb = add(pal, dir(a - 90), -1.6), th = add(tb, dir(a + 46), 2.6), te = add(th, dir(a - 6), 2); if (n > 3) { seg(tb, th, M[3], M[4]); seg(th, te, M[3], M[4]); }
}
// ---- the joints of a pose. hip [x, up], lean, curl; an / af: where the near and far wrists are; bn / bf: which way the elbow goes
export function rig(p, P = (q) => q) {
  const m0 = bodyOf(P, p), m = m0, hip = P([p.hip[0], -p.hip[1]]), tw = p.tw || 0, SN = add(m(-3.4 + tw, 17.6), p.sn || [0, 0]), SF = m(4 - tw, 17.4), nk = m(1 + (p.hx || 0), 21 + (p.hy || 0));
  return { m, hip, SN, SF, nk, nape: m(-4.6, 18.6), belt: m(-3, 3.4), aN: p.en ? { sh: SN, el: P([p.en[0], -p.en[1]]), wr: P([p.an[0], -p.an[1]]) } : armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF: p.ef ? { sh: SF, el: P([p.ef[0], -p.ef[1]]), wr: P([p.af[0], -p.af[1]]) } : armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1.6, p.ff, B), tilt: m.tilt };
}
// ---- the same bones as loose things: a bone let go is a middle c, an angle a (rig degrees) and a length l. lay0: where each one is in a
// pose; heaped: where it lies when they have all come down (px from his feet: [x, up, angle, quarter turns of the head]); between: on
// the way, each in its own time, falling as things fall
const seg = (a, b) => ({ c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], a: (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI, l: len(sub(b, a)) }), ends = (s) => [add(s.c, dir(s.a), -s.l / 2), add(s.c, dir(s.a), s.l / 2)], off = (s, x0, y0) => { const f = frameAt(s.c, s.a); return (x, y) => f(x - x0, y - y0); };
export const lay0 = (g, na = 100, fa = 98) => ({ tF: seg(g.lF.r, g.lF.kn), sF: seg(g.lF.kn, g.lF.an), fF: { c: g.lF.an, a: g.lF.pitch, l: 0 }, tN: seg(g.lN.r, g.lN.kn), sN: seg(g.lN.kn, g.lN.an), fN: { c: g.lN.an, a: g.lN.pitch, l: 0 }, pel: { c: g.m(0, 1.6), a: g.m.lean ?? g.tilt * 0.5, l: 0 }, cage: { c: g.m(0, 13), a: g.tilt, l: 0 }, uF: seg(g.aF.sh, g.aF.el), wF: seg(g.aF.el, g.aF.wr), hF: { c: g.aF.wr, a: fa, l: 0 }, uN: seg(g.aN.sh, g.aN.el), wN: seg(g.aN.el, g.aN.wr), hN: { c: g.aN.wr, a: na, l: 0 }, head: { c: g.nk, a: 0, l: 0, q: 0 } });
const LEN = { t: B.TH, s: B.SH, u: B.UA, w: B.FA };
export const heaped = (P, T) => Object.fromEntries(Object.entries(T).map(([n, [x, y, a, q]]) => [n, { c: P([x, -y]), a, l: LEN[n[0]] && n.length === 2 ? LEN[n[0]] : 0, q: q || 0 }]));
// late: { part: 0..0.6 } how long each one waits before it goes; e: how the way down is eased (2: dropped)
export const between = (A, Z, t, late = {}, e = 1.8, spin = {}) => Object.fromEntries(Object.keys(Z).map((n) => { const a = A[n] || Z[n], z = Z[n], w = late[n] || 0, u = clamp((t - w) / (1 - w)), d = ((z.a - a.a + 540) % 360) - 180 + (spin[n] || 0); return [n, { c: [lerp(a.c[0], z.c[0], u), lerp(a.c[1], z.c[1], Math.pow(u, e))], a: a.a + d * u, l: lerp(a.l, z.l, u), q: u > 0.55 ? z.q : a.q || 0 }]; }));
const LOOSE = {
  t: (L, s, M) => bone(L, ...ends(s), 1.2, { M, e: 2, f: 2.1 }), f: (L, s, M) => foot(L, s.c, s.a, M), u: (L, s, M) => bone(L, ...ends(s), 1.1, { M, e: 2.1, f: 1.8 }), h: (L, s, M) => rake(L, s.c, s.a, 17, 22, M),
  s: (L, s, M) => { const [a, b] = ends(s), v = dir(s.a + 90); bone(L, add(a, v, 1), add(b, v, 1.1), 0.6, { M: down(M), e: 1, f: 0.9 }); bone(L, add(a, v, -0.6), add(b, v, -0.4), 0.9, { M, e: 2.1, f: 1.4 }); },
  w: (L, s, M) => { const [a, b] = ends(s), v = dir(s.a + 90); bone(L, add(a, v, 0.9), add(b, v, 0.9), 0.6, { M: down(M), e: 0.9, f: 0.8 }); bone(L, add(a, v, -0.5), add(b, v, -0.4), 0.8, { M, e: 1.6, f: 1.2 }); },
};
export function loose(st, T, order, HEAD, state, more = {}) {
  for (const n of order) { const s = T[n]; if (more[n]) { more[n](s); continue; } if (!s) continue;
    if (n === 'head') { const g = s.q ? quarter(HEAD[state], s.q) : HEAD[state]; lay(st, (L) => stamp(L, g, s.c), { sep: INK }); continue; }
    lay(st, (L) => { if (n === 'pel') pelvis(L, off(s, 0, 1.6)); else if (n === 'cage') { cage(L, off(s, 0, 13)); } else LOOSE[n[0]](L, s, n[1] === 'F' ? DIM : BONE); }, { sep: INK }); }
}

// a picture of bone turned over on the floor: the light comes from above whichever way up it lies, so its top edge is lit again and
// its underside shaded
export function relit(g, M = BONE) {
  const o = new Img(g.img.w, g.img.h), at = (x, y) => (x < 0 || y < 0 || x >= o.w || y >= o.h ? 0 : g.img.d[y * o.w + x]); o.d.set(g.img.d);
  for (let x = 0; x < o.w; x++) for (let y = 0; y < o.h; y++) { const i = M.indexOf(at(x, y)); if (i < 1) continue; const up = !(at(x, y - 1) >>> 24), up2 = !(at(x, y - 2) >>> 24), dn = !(at(x, y + 1) >>> 24), dn2 = !(at(x, y + 2) >>> 24); o.d[y * o.w + x] = M[up ? Math.min(M.length - 1, 5) : up2 ? 4 : dn ? 1 : dn2 ? 2 : clamp(i, 2, 4)]; }
  return { img: o, piv: g.piv };
}
// where he can be struck: from the back of his ribs or his hip, whichever is further back, to the front of his face, and up to his brow
export const struckBox = (K, st, g, h) => { const ox = st.frame.ox, [x, y, w, t] = bodyBox(K, st, g.nk, h), b = h.img.bounds(), up = Math.min(y, R(g.nk[1]) - st.frame.oy - h.piv[1] + b.y + 1), lo = clamp(R(Math.min(g.SN[0] - 1, g.hip[0] - 5)) - ox, -22, x + 6), hi = clamp(Math.max(R(g.nk[0]) - ox - h.piv[0] + b.x + b.w - 1, R(Math.max(g.SF[0], g.hip[0] + 4)) - ox), K.w, 34); return [Math.min(lo, hi - 16), up, hi - Math.min(lo, hi - 16), t + y - up]; };   // (from the crown of its skull down)
