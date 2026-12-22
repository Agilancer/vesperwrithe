// The Puppeteer's Hand (the Household), remade from scratch. A carved wooden hand as broad as a man, bare pale timber
// worn smooth, its red paint surviving only on the cuff and in flakes, pinned at every knuckle, hung by its wrist from a
// control cross that floats over it. It hangs fingers down; it turns palm down to slam; it cocks a finger under its thumb
// to flick; it comes down onto its fingertips and RUNS. Its controller is src/foes/redo/puppethand.js.
//
// The hand's own space: s along it from the wrist to the fingers, t across it: +t the back of the hand (or its little
// finger's side when it is seen flat), -t the palm and the thumb. A: which way it points (0 down, 90 forward, -90 back).
// e: 0 its broad back to us .. 1 seen from its side, forefinger and thumb nearest. A curl toward the palm is always less.
import { ikp, clip, sculpt, smear, arc, joint, lathe, angOf, add, dir, mix, dim, R, PAL } from '../_kit.mjs';
import { T, puff, hung, cross, trace } from './_doll.mjs';

const K = { w: 14, h: 30 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const WOOD = [...G.birch, D.parch[4]], RED = G.plume, BRASS = G.brass, BLK = G.black, STR = G.black[6], DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const lr = (a, b, t) => a + (b - a) * t, lp = (a, b, t) => a.map((v, i) => lr(v, b[i], t));
//            the palm: from the back of the wrist round the knuckles to the thumb's side
const FLAT = [[0, 5.5], [4, 7], [9, 9.5], [14, 11.5], [17, 11], [18, 8], [18.5, 0], [18, -8], [16.5, -11], [12, -10.5], [7, -9], [3, -7.5], [0, -5.5]];
const SIDE = [[0, 4.5], [4, 5.5], [9, 6.5], [14, 6.6], [17, 5.4], [18.6, 3], [18.6, 0], [18, -3], [16, -4.6], [12, -5.4], [7, -6.6], [3, -6], [0, -4.5]];
const ROOT = [[[15.4, 9.4], [15.5, 2.6]], [[17, 3.3], [16.4, 1.6]], [[17.3, -3], [17, 0.6]], [[16.4, -9], [17, -0.4]]];   // the knuckles: little finger to forefinger, flat and from the side
const LEN = [[7, 5.4, 5], [8.6, 6.6, 5.6], [9.2, 7, 6], [8.4, 6.6, 5.6]], WID = [2.5, 2.9, 3, 2.9];
// the paint that is left on the back of the hand: rows of s, from t to t
const PAINT = { 3: [2, 5], 4: [1, 6], 5: [0, 7], 6: [1, 8], 7: [1, 5], 8: [2, 4], 11: [-9, -6], 12: [-9, -5], 13: [-8, -6] };

// one piece of a finger (frame px), turned on the lathe. Where it is let into the last one: a seam one pixel dark, then a
// lit lip. o: seam, tip, paint(s, t) -> true where the red is left
function piece(L, a, b, w0, w1, Rp, o = {}) {
  const J = joint(a, angOf(a, b), 3), n = Math.hypot(b[0] - a[0], b[1] - a[1]), top = Rp.length - 1;
  return sculpt(L, J.pts(lathe([[o.seam ? -0.3 : 0, w0 * 0.9], [1.4, w0], [n * 0.5, lr(w0, w1, 0.5) * 0.94], [n - 1, w1], [n + (o.tip ? 1 : 0.4), w1 * (o.tip ? 0.55 : 0.9)]])), Rp, {
    bevel: Math.max(1.8, w0 * 0.85), base: 0.58, contrast: 0.46, fn: (x, y, v, d) => { const [s, t] = J.st(x, y); if (o.seam && s < 0.75) return { c: d > 1.2 ? Rp[1] : Rp[2] }; let u = v; if (o.seam && s < 1.8) u += 0.14; if (!o.tip && s > n - 0.8) u -= 0.1; if (o.paint && o.paint(s, -t)) return { c: RED[Math.min(3, Math.max(1, Math.floor(u * 4.4)) - (o.far ? 1 : 0))] }; return Math.min(u, (top + 0.5) / (top + 1)); },
  });
}
const base = () => ({ C: [0, -40], A: 0, e: 0, f: [[10, -8, -8], [3, -5, -6], [-3, -5, -7], [-10, 2, -4]], th: [-44, 26], cross: [0, -78], ca: 0, bow: [0, 0] });
function paint(st, f, p) {
  const { P } = st, j = f.j, e = p.e, J = joint(P(p.C), p.A, 3), ps = p.ps ?? 1, q = (s, t) => J.at(s > 0 ? s * ps : s, -t), side = e > 0.5, W = (x) => [x[0] - st.frame.ox, x[1] - st.frame.oy];
  // ---- where everything is
  const fing = [0, 1, 2, 3].map((i) => { const r = q(...lp(ROOT[i][0], ROOT[i][1], e)), g = p.tips && p.tips[i]; let a = J.a, c = r; const pts = [r];
    if (g) { const tip = P(g), w = add(tip, dir(g[2] ?? 0), -LEN[i][2]), k = ikp(r, w, LEN[i][0], LEN[i][1], g[3] ?? -1); return [r, k.mid, k.end, add(k.end, dir(g[2] ?? 0), LEN[i][2])]; }   // a finger that stands on its tip
    for (let k = 0; k < 3; k++) { a += p.f[i][k]; c = add(c, dir(a), LEN[i][k] * (p.sh ? p.sh[i] : 1)); pts.push(c); } return pts; });
  const tr = q(...lp([6, -8], [6, -4], e)), t1 = add(tr, dir(J.a + p.th[0]), 8.5), t2 = add(t1, dir(J.a + p.th[0] + p.th[1]), 7.5);
  const tie = cross(st, p.cross, p.ca, 15, WOOD, RED, BRASS);
  const finger = (i, far) => (L) => {
    const Q = fing[i], Rp = far ? dim(WOOD, far) : WOOD, w = WID[i];
    for (let k = 0; k < 3; k++) piece(L, Q[k], Q[k + 1], w - k * 0.3, w - 0.25 - k * 0.32, Rp, { seam: k > 0, tip: k === 2, far, paint: i === 1 && k === 0 ? (s, t) => s > 2.4 && s < 7 && t > (s | 0) % 2 - 1 : null });
    const J3 = joint(Q[2], angOf(Q[2], Q[3]), 3), nl = J3.at(LEN[i][2] - 1, side ? (p.A < -45 ? 1 : -1) * 0.9 : -0.6).map(R); L.rect(nl[0] - 1, nl[1] - 1, 2, 2, Rp[6]);   // the nail
  };
  const knuckle = (L, i, far) => { const c = q(...lp(add(ROOT[i][0], [-0.6, 0]), add(ROOT[i][1], [-0.6, 0]), e)), Rp = far ? dim(WOOD, far) : WOOD; sculpt(L, (m) => m.ellipse(c[0], c[1], 2.9, 2.9, 0xffffffff), Rp, { bevel: 2.6, base: 0.6, contrast: 0.34 }); };
  const sep = { sep: BLK[0] };
  // ---- the fingers behind, the palm, the fingers and the thumb before it
  if (side) { const n = e > 0.8 ? 2 : 1; st.part(finger(0, n)); st.part(finger(1, n), sep); st.part(finger(2, 1), sep); } else for (const i of [0, 1, 2, 3]) st.part(finger(i, 0), sep);
  st.part((L) => {
    // the wrist, sawn off square, with the eye its string is tied to; and the painted cuff
    sculpt(L, [q(-9.6, -4.4), q(-9.6, 4.4), q(-8.6, 5.4), q(-3, 5.2), q(-3, -5.2), q(-8.6, -5.4)], WOOD, { bevel: 4, base: 0.5, contrast: 0.56, fn: (x, y, v) => { const m = J.st(x, y); return m[0] < -8.4 ? v + 0.22 : Math.abs(m[0] + 5.4) < 0.5 && Math.abs(m[1] - 1) < 2.4 ? v - 0.16 : v; } });
    const eye = q(-10, 0).map(R); L.rect(eye[0] - 1, eye[1] - 1, 2, 2, BRASS[5]); L.px(eye[0], eye[1], BRASS[2]);
    const pal = sculpt(L, FLAT.map((v, i) => q(...lp(v, SIDE[i], e))), WOOD, { bevel: 4, base: 0.6, contrast: 0.42, dome: 0.2, fn: (x, y, v, d) => {
      const m = J.st(x, y), s = m[0] / ps, t = -m[1], g = s - t * 0.42; let u = v;
      for (const c of [4.6, 9.4, 14]) { const h = g - c - Math.sin(t * 0.55 + c) * 0.7; if (Math.abs(h) < 0.55 && Math.sin(t * 0.8 + c * 2) < 0.72) u -= 0.17; else if (h >= 0.55 && h < 1.5) u += 0.05; }   // the grain, corner to corner
      if (g > 9.4) u -= 0.07; if (g > 14) u -= 0.05;
      const r = PAINT[Math.floor(s)]; if (r && t > r[0] && t < r[1]) return { c: RED[Math.min(3, Math.max(1, Math.floor(u * 4.6)))] };
      return u;
    } });
    if (!side) for (const [s, t] of [[17, 6.2], [18, 0.3], [18, -5.8]]) { const a = q(s - 4.5, t).map(R), b = q(s, t).map(R); L.line(a[0], a[1], b[0], b[1], WOOD[2]); }   // the webs between the knuckles
    sculpt(L, [q(-4, -6.6), q(-4, 6.6), q(-2, 7.6), q(0.6, 7), q(0.6, -7), q(-2, -7.6)], RED, { bevel: 2.4, base: 0.5, contrast: 0.46, fn: (x, y, v) => { const m = J.st(x, y); return (m[1] > 1.5 && m[1] < 4.6 && m[0] > -2.4) || (m[1] < -5 && m[0] < -1.6) ? { c: WOOD[v > 0.5 ? 5 : 3] } : v; } });   // (two chips to the bare wood)
    for (const i of side ? [2, 3] : [0, 1, 2, 3]) knuckle(L, i, side && i === 2 ? 1 : 0);
  }, sep);
  if (side) st.part(finger(3, 0), sep);
  st.part((L) => {
    sculpt(L, [[0.5, -3.5], [3, -7.6], [7, -9.6], [11, -9.4], [12, -7], [9, -4.4], [5, -3]].map(([s, t]) => q(s, lr(t, t * 0.72 + 0.4, e))), WOOD, { bevel: 3.4, base: side ? 0.52 : 0.62, contrast: side ? 0.3 : 0.46 });   // the mound of the thumb
    piece(L, tr, t1, 3.5, 3.1, WOOD); piece(L, t1, t2, 3, 2.4, WOOD, { seam: 1, tip: true });
    const n = joint(t1, angOf(t1, t2), 3).at(6, side ? 0.8 : -0.4).map(R); L.rect(n[0] - 1, n[1] - 1, 2, 2, WOOD[6]);
  }, sep);
  if (p.fx) p.fx(st, fing.map((l) => l.map(W)));
  if (f.live) p.blow(st, fing.map((l) => l.map(W))); else st.aim(p.C);
  const J0 = W(q(-11, 0)), kn = W(q(...lp([12, 11], [13, 7], e))), tj = W(t1), pk = W(fing[side ? 3 : 0][1]), ends = (side ? [J0, kn, pk] : [tj, J0, pk]).sort((a, b) => a[0] - b[0]);
  const S = p.cut ? [[-0.8, [-1, 7]], [0, [1, 5]], [0.8, [2, 6]]].map(([t, v]) => ({ a: tie(t), b: add(tie(t), v), bow: [1, 0] })) : ends.map((b, i) => ({ a: tie([-0.8, 0, 0.8][i]), b, bow: p.bow, skip: 9 }));
  const d = hung(st.done({}), st, S, STR); if (p.streak) for (const [x, y, h] of p.streak) for (let i = 0; i < h; i++) { const c = st.P([x, y - i]).map(R); if (!d.F.img.a(c[0], c[1])) d.F.img.px(c[0], c[1], i > h * 0.6 ? WOOD[2] : i > h * 0.3 ? WOOD[3] : WOOD[5]); }
  if (p.trace) trace(d, st, p.trace);
  return d;
}

const RUN = [[5, 0], [-4.6, 0], [-7, 5], [1, 7]], FAN = [[18, 0, 8, -1], [10, 0, 4, -1], [-2, 0, -4, 1], [-13, 0, -10, 1]];
const wv = (j, i, n, k) => Math.sin(((j - i * 0.9) * 2 * Math.PI) / n) * k;
const mixP = (a, b, t) => { const o = { ...a }; for (const k of ['C', 'cross', 'th', 'bow']) o[k] = lp(a[k], b[k], t); for (const k of ['A', 'e', 'ca']) o[k] = lr(a[k], b[k], t); o.f = a.f.map((l, i) => lp(l, b.f[i], t)); return o; };
const FLATDOWN = { C: [-15, -10], A: 90, e: 0.62, f: [[22, -8, -6], [9, -5, -4], [-2, -3, -2], [-13, 2, 2]], th: [-46, 34], cross: [0, -78], ca: 0, bow: [0, 0] };
function poseOf(f) {
  let p = base(); const { name, j } = f;
  if (name === 'idle') {   // it hangs, and its fingers go one after another on nothing
    const b = T([0, 1, 1, 0, -1, -1], j); p.C = [0, -40 + b]; p.f = p.f.map(([a, c, d], i) => { const u = wv(j, i, 6, 1); return [a * 1.3 - u * 3, c - 1 - u * 8, d - 2 - u * 8]; }); p.th = [-44 + wv(j, 3, 6, 4), 26 - wv(j, 4, 6, 8)]; p.ca = wv(j, 1, 6, 3); p.cross = [0, -78 + (b > 0 ? 1 : 0)];
  } else if (name === 'walk') {   // drawn on by the wrist, the fingers trailing and feeling the air
    p.A = -15 + (j % 3 === 1 ? 3 : 0); p.C = [6, -39 + T([0, 1, 1, 0, -1, -1], j)]; p.f = p.f.map(([a, c, d], i) => { const u = wv(j, i, 6, 1); return [a * 1.4 + 2 - u * 5, c - 6 - u * 9, d - 5 - u * 9]; }); p.th = [-38 + wv(j, 2, 6, 5), 22]; p.cross = [8, -78]; p.ca = 6 + wv(j, 1, 6, 3); p.bow = [-1.5, 0];
  } else if (name === 'slam') {
    const slap = { ...FLATDOWN, C: [-15, -8], e: 0.78, f: [[9, -5, -4], [3, -5, -3], [-3, -4, -2], [-11, -1, 5]], th: [-1, 5] }, up = { ...slap, C: [-14, -23], f: [[44, -8, -6], [33, -8, -6], [22, -8, -6], [11, -6, -6]], ca: -5 };
    if (j === 0) p = mixP(base(), up, 0.5); else if (j === 1) p = up;                                         // turned palm down, the fingers spread and cocked back (held)
    else if (j === 2) { p = { ...up, C: [-14, -12], f: [[34, 5, 5], [25, 5, 5], [16, 5, 5], [7, 5, 5]], bow: [-4, 6], cross: [0, -72] }; p.streak = [[-22, -14, 14], [-15, -18, 22], [-7, -20, 18], [-1, -20, 26], [7, -22, 17], [13, -24, 20], [19, -20, 12]]; }   // it falls, its fingers left behind
    else if (j === 3) { p = { ...slap, f: [[17, -7, -5], [9, -6, -4], [0, -4, -3], [-11, -1, 5]], bow: [-7, 4], cross: [0, -70], ca: 5 }; p.dust = 1; } else if (j === 4) p = { ...slap, bow: [-3, 2], cross: [0, -74] };
    else { p = mixP(FLATDOWN, base(), 0.5); p.C = [-6, -30]; p.f = [[10, -12, -12], [0, -10, -10], [-11, -8, -8], [-24, -4, -4]]; p.ca = -5; }
  } else if (name === 'flick') {   // a fist, drawn in, the forefinger cocked behind the thumb (held); let go
    const n = j > 2 ? j - 1 : j;   // (keys 2 and 3 are the one held fist, squeezed tighter)
    const cock = { C: [-19, -27], A: 78, e: 1, f: [[-52, -86, -70], [-48, -86, -70], [-44, -84, -68], [8, -92, -78]], th: [-34, 22], cross: [-6, -78], ca: -8, bow: [0, 0] };
    const out = { C: [-4, -27], A: 84, e: 1, f: [[-46, -80, -70], [-42, -80, -70], [-36, -80, -68], [2, 0, 0]], th: [-52, 16], cross: [4, -78], ca: 8, bow: [2, 0] };
    const loose = [[0, -24, -20], [-7, -26, -20], [-14, -28, -20], [-20, -26, -18]];
    if (n === 0) p = { ...mixP(base(), cock, 0.45), f: loose }; else if (n === 1) p = { ...mixP(base(), cock, 0.85), A: 72, e: 1 }; else if (n === 2) p = j === 3 ? { ...cock, C: [-20, -26], f: [...cock.f.slice(0, 3), [14, -100, -88]], th: [-31, 25], ca: -10 } : cock; else if (n === 3) { p = out; p.swing = 1; }
    else if (n === 4) p = { ...out, C: [-7, -28], A: 90, f: [[-40, -76, -66], [-34, -76, -66], [-28, -76, -64], [10, 3, 2]] }; else if (n === 5) p = { ...mixP(out, base(), 0.3), e: 1 }; else p = { ...mixP(out, base(), n === 6 ? 0.6 : 0.88), f: n === 6 ? loose : base().f.map(([a, c, d]) => [a, c - 5, d - 5]) };
  } else if (name === 'sweep') {
    const stand = (dx, dy, A, ps, tips, th) => ({ ...p, C: [dx, dy], A, ps, tips, th });   // up on its fingertips like a spider, the palm tipped away from us
    if (j === 0) p.f = [[24, -10, -10], [9, -6, -8], [-8, 0, -4], [-22, 8, 4]]; else if (j === 1) p = stand(2, -33, -6, 0.8, FAN, [-64, 40]);
    else if (j < 4) p = stand(j === 2 ? 5 : 3, j === 2 ? -25 : -23, -21, 0.72, FAN.map(([x, , d, b], i) => { const up = (i & 1) === (j & 1); return [x - 3 - (j - 2) * 2 + (up ? 4 : 0), up ? -8 : 0, up ? d + 16 : i === 3 ? -20 : -34, b]; }), [-58 - (j - 2) * 12, 44]);   // sunk on its wrist and tipped back, the fingers raked in under it, and drummed (held)
    else if (j < 8) { const o = j & 1; p = stand(6, -30 + o * 2, -15 - o * 3, 0.76, FAN.map(([x, , d, b], i) => { const [u, v] = RUN[(j + i * 3) % 4]; return [x + u - 2, -v, v ? d + (v > 5 ? 24 : -30) : d - u, b]; }), [-60 - o * 14, 44]); p.cross = [10, -77]; p.ca = 10; p.bow = [-4, 0]; p.trail = 1; }
    else if (j === 8) { p.C = [3, -39]; p.A = -9; p.f = [[14, -12, -12], [4, -10, -10], [-8, -6, -8], [-18, 0, -4]]; p.th = [-54, 30]; } else p.f = p.f.map(([x, c, d]) => [x * 1.1, c, d]);
  } else if (name === 'hurt') { p.A = T([-24, -33, -12], j); p.C = T([[8, -39], [10, -38], [4, -40]], j); p.f = [[24, 8, 6], [10, 8, 6], [-6, 6, 4], [-22, 4, 2]].map((l, i) => l.map((v) => v * T([1, 0.7, 0.4], j))); p.th = T([[-74, 0], [-64, 10], [-50, 20]], j); p.cross = [0, -77]; p.ca = T([16, 10, 4], j); p.bow = T([[6, 0], [-3, 0], [0, 0]], j); }
  else if (name === 'death') {   // the strings part: it topples back, lies palm up, and its fingers draw in one by one like a dead spider's legs
    const k = Math.min(j, 7), lie = { C: [15, -7], A: -90, e: 1, f: [[4, -4, -4], [0, -6, -4], [-6, -6, -6], [-12, -6, -6]], th: [-50, 10], cross: [14, -4], ca: 6, bow: [0, 0] };
    const dead = [[-16, -46, -40], [-30, -54, -44], [-44, -60, -48], [-60, -60, -50]], u = (i) => Math.max(0, Math.min(1, T([0, 0, 0, 0, 0.45, 1, 1.5, 1.7], k) - (3 - i) * 0.2));
    if (k === 0) { p.C = [1, -42]; p.f = [[20, 6, 4], [8, 4, 4], [-6, 4, 2], [-20, 4, 2]]; p.th = [-66, 10]; p.cross = [0, -80]; }
    else if (k < 3) { p = mixP(base(), lie, k === 1 ? 0.3 : 0.72); p.C = k === 1 ? [6, -34] : [12, -17]; p.f = [[14, 4, 4], [6, 2, 2], [-4, 0, 0], [-14, 0, 0]]; } else { p = { ...lie, f: lie.f.map((l, i) => lp(l, dead[i], u(i))), th: lp(lie.th, [-78, 44], Math.min(1, u(3))) }; if (k === 3) p.dust = 2; }
    p.cut = k >= 1; p.cross = T([[0, -80], [2, -66], [8, -46], [16, -24], [22, -6], [23, -8], [23, -4], [23, -4]], k); p.ca = T([0, 12, 34, 52, 16, 4, 3, 3], k);
  }
  // ---- what it throws up, and where it strikes
  p.fx = (s, F) => {
    if (p.dust) s.part((L) => { const m = p.dust === 2 ? [-26, 20] : [-24, 27]; puff(L, s.P([m[0], -1]), 6, j, DUST); puff(L, s.P([m[1], -1]), 6, j + 3, DUST); });
    if (p.trail) s.under((L) => { const o = (j & 1) * 4; puff(L, s.P([-22 - o, -1]), 4, j, DUST); puff(L, s.P([-33 - o, -1]), 3, j + 5, DUST); });
    if (p.swing) { p.trace = s.frame.layer(); smear(p.trace, arc(s.P(F[3][0]), 21, 14, 78, 12), 5, Array(4).fill(WOOD[6]), { side: 1, hard: true }); }
  };
  p.blow = (s, F) => { if (name === 'sweep') { const xs = F.flat().map((q) => q[0]); s.hit([Math.min(...xs) + 7, -9], [Math.max(...xs) - 7, -9], 9); } else { const t = F[3][3], r = F[3][0]; if (j === 3) s.hit([r[0] + 5, -17], [t[0] - 9, -17], 10); else s.hit([r[0] + 4, r[1]], [t[0] - 4, t[1] + 1], 5); } };
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 6, key, { loop: true }),
      walk: clip(K, 'walk', 6, 5, key, { loop: true }),
      slam: clip(K, 'slam', 6, [8, 16, 3, 4, 16, 8], key, { ev: { 3: 'slap' } }),
      flick: clip(K, 'flick', 9, [4, 6, 10, 10, 3, 4, 5, 4, 4], key, { live: [4, 5] }),
      sweep: clip(K, 'sweep', 10, [4, 4, 9, 9, 3, 3, 3, 3, 6, 6], key, { live: [4, 5, 6, 7] }),
      hurt: clip(K, 'hurt', 3, [3, 5, 5], key),
      death: clip(K, 'death', 8, [4, 5, 5, 6, 6, 7, 8, 17], key, { ev: { 3: 'thump' } }),
    },
  };
}
