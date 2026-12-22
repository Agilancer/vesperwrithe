// The Puppeteer's Hand (the Household), remade from scratch. A carved wooden hand as broad as a man, lacquered wine
// and flaking to the bare wood, jointed on a brass bead at every knuckle, hung by its wrist and fingers from a control
// cross that floats over it. It hangs fingers down like a spider on a thread; it turns palm down to slam; it comes
// down and RUNS on its fingers. Two parted strings trail from the cross: cloth the game hangs (src/foes/redo/puppethand.js).
import { clip, sculpt, add, dir, mix, dim, R, PAL } from '../_kit.mjs';
import { T, xf, seg, ball, puff, strings } from './_doll.mjs';

const K = { w: 14, h: 30 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const LAC = G.wine.concat([G.rose[5]]), WOOD = G.birch, BRASS = G.brass, BLK = G.black, STR = G.black[6], DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const LEN = [7, 6, 5];

// p: C (the palm's middle), A (which way the fingers point: 0 down, 90 forward), sp (how broad the palm shows: 1 its
// back, 0.3 edge-on), c (each finger's curl a joint), th (the thumb), cross, ca, cut
const base = () => ({ C: [0, -23], A: 0, sp: 1, c: [10, 13, 16, 19], th: 0, cross: [0, -66], ca: 0, off: [0, 0] });
function paint(st, f, p) {
  const { P } = st, X = xf({ off: p.off }), j = f.j, a = dir(p.A), s = dir(p.A + 90), hw = 10 * p.sp + 1.5, C = X(p.C), Wp = add(C, a, -8), Kp = add(C, a, 7), edge = p.sp < 0.6;
  const fingers = [0, 1, 2, 3].map((i) => { let ang = p.A + (edge ? 0 : (i - 1.5) * 3), q = add(Kp, s, (i - 1.5) * hw * 0.58); const pts = [q]; for (let k = 0; k < 3; k++) { ang += p.c[i] * (k ? 1 : 0.6); q = add(q, dir(ang), LEN[k] - (i === 0 || i === 3 ? 1 : 0) * (k === 2 ? 1 : 0)); pts.push(q); } return pts; });
  fingers[1].bare = fingers[3].bare = true;
  const tr = add(add(C, s, hw * 0.85), a, -3); let ta = p.A + 58 + p.th; const tm = add(tr, dir(ta), 6); ta -= 30 + p.th * 1.4; const tt = add(tm, dir(ta), 5);
  const cx = p.cross, cd = dir(90 + p.ca), e0 = add(cx, cd, 12), e1 = add(cx, cd, -12);
  st.part((L) => {
    const ln = (u, v, c) => { const A = P(u).map(R), B = P(v).map(R); L.line(A[0], A[1], B[0], B[1], c); if (c === STR) L.line(A[0] + 1, A[1], B[0] + 1, B[1], c); };
    for (const [u, v] of [[e0, e1], [add(cx, [-4, -2]), add(cx, [4, 2])]]) { ln(u, v, WOOD[4]); ln(add(u, [0, 1]), add(v, [0, 1]), WOOD[2]); } const c = P(cx).map(R); L.rect(c[0] - 1, c[1] - 1, 3, 3, WOOD[3]); L.px(c[0] - 1, c[1] - 1, WOOD[5]);
  });
  const finger = (L, pts, far) => { const Rp = far ? dim(LAC, 2) : LAC, Bp = far ? dim(BRASS, 2) : BRASS; const bare = pts.bare ? (far ? dim(WOOD, 2) : WOOD) : Rp; for (let k = 0; k < 3; k++) seg(st, L, pts[k], pts[k + 1], 2.3 - k * 0.3, 2 - k * 0.3, k === 2 ? bare : Rp); for (let k = 0; k < 3; k++) { const q = P(pts[k]).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 2, BLK[0]); L.px(q[0], q[1], Bp[5]); } const t = P(pts[3]).map(R); L.rect(t[0] - 1, t[1] - 1, 2, 2, far ? D.bone[2] : D.bone[4]); const m = P(mix(pts[1], pts[2], 0.5)).map(R); if (!far) L.px(m[0], m[1], WOOD[4]); };
  if (edge) st.part((L) => { finger(L, fingers[0], true); finger(L, fingers[1], true); });
  st.part((L) => {   // the wrist's stub and its ferrule; the palm (or the back of the hand), carved and flaking
    sculpt(L, [add(add(Wp, a, -5), s, -hw * 0.42), add(add(Wp, a, -5), s, hw * 0.42), add(Wp, s, hw * 0.5), add(Wp, s, -hw * 0.5)].map(P), WOOD, { bevel: 2, base: 0.54, contrast: 0.66 });
    const m = sculpt(L, [add(Wp, s, -hw * 0.72), add(Wp, s, hw * 0.72), add(C, s, hw), add(Kp, s, hw * 0.94), add(Kp, s, -hw * 0.94), add(C, s, -hw)].map(P), LAC, { bevel: 3, base: 0.54, contrast: 0.68 });
    for (const t of [-0.5, 0.5]) { const u = P(add(Wp, s, t * hw * 0.9)).map(R), v = P(add(Wp, s, t * hw * 0.9 + 1)).map(R); L.line(u[0], u[1], v[0], v[1], BRASS[5]); } const w0 = P(add(Wp, s, -hw * 0.6)).map(R), w1 = P(add(Wp, s, hw * 0.6)).map(R); L.line(w0[0], w0[1], w1[0], w1[1], BRASS[4]); L.px(w0[0], w0[1], BRASS[6]);
    for (const v of edge ? [-0.3, 0.4] : [-0.7, -0.35, 0, 0.3, 0.65]) { const u = P(add(add(Wp, a, 2), s, v * hw * 0.8)).map(R), w = P(add(add(Kp, a, -1), s, v * hw)).map(R); L.line(u[0], u[1], w[0], w[1], LAC[1]); }   // the grain, wrist to knuckle
    for (const [t, v, w, h] of edge ? [[0.3, -0.2, 4, 2], [0.7, 0.2, 3, 2]] : [[0.2, -0.5, 4, 3], [0.5, 0.3, 5, 4], [0.78, -0.6, 3, 3], [0.85, 0.55, 3, 2], [0.35, 0.75, 2, 3]]) { const q = P(add(mix(Wp, Kp, t), s, v * hw)).map(R); L.rect(q[0], q[1], w, h, WOOD[4]); L.rect(q[0], q[1], w, 1, WOOD[5]); L.rect(q[0] + 1, q[1] + h - 1, w - 1, 1, WOOD[3]); L.px(q[0] + w - 1, q[1], LAC[1]); L.px(q[0], q[1] + h - 1, LAC[2]); }   // where the paint has gone: tan timber
  }, { sep: BLK[0] });
  st.part((L) => { for (const i of edge ? [2, 3] : [0, 1, 2, 3]) finger(L, fingers[i], false); }, { sep: BLK[0] });
  st.part((L) => { seg(st, L, tr, tm, 2.4, 2, LAC); seg(st, L, tm, tt, 2, 1.6, LAC); for (const q0 of [tr, tm]) { const q = P(q0).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 2, BLK[0]); L.px(q[0], q[1], BRASS[5]); } const t = P(tt).map(R); L.rect(t[0] - 1, t[1] - 1, 2, 2, D.bone[4]); }, { sep: BLK[0] });
  if (p.dust) st.part((L) => { puff(L, P([-p.dust, -1]), 6, j, DUST); puff(L, P([p.dust + 6, -1]), 6, j + 3, DUST); });
  if (f.live) { if (p.run) st.hit([-12, -9], [14, -9], 9); else st.hit(fingers[3][0], add(fingers[3][3], dir(p.A), 5), 7); } else st.aim(C);
  const pairs = p.cut ? [e0, e1, cx].map((q) => [add(q, [0, 2]), add(q, [1, 7])]) : fingers.map((pts, i) => [mix(e1, e0, (i + 0.5) / 4), pts[3]]).concat([[cx, add(Wp, a, -5)]]);
  return strings(st.done({ anch: { sa: e0, sb: e1 } }), st, pairs, STR);
}

function poseOf(f) {
  const p = base(), { name, j } = f, w = (i, k = 6) => Math.sin((j * Math.PI) / 3 + i * 0.9) * k;
  if (name === 'idle') { p.C = [0, -23 + T([0, 1, 1, 0, -1, -1], j)]; p.c = [0, 1, 2, 3].map((i) => 13 + i * 3 + w(i)); p.ca = w(0, 3); p.th = w(2, 5); }
  else if (name === 'walk') { p.A = -12; p.c = [0, 1, 2, 3].map((i) => 8 + i * 2 + w(i, 5)); p.ca = 8 + w(1, 3); p.C = [-2, -23]; }
  else if (name === 'slam') {   // it turns palm down and spreads (held); falls flat; lies; is hauled up
    p.A = T([25, 90, 90, 90, 90, 45], j); p.sp = T([0.8, 0.3, 0.3, 0.3, 0.3, 0.7], j); p.C = T([[0, -25], [-8, -14], [-8, -9], [-8, -4], [-8, -4], [-3, -18]], j); p.c = [0, 1, 2, 3].map((i) => T([4, -3, -9, 1, 1, 8], j) + (j === 1 ? i * 2 : 0)); p.th = T([10, 25, 25, 30, 30, 10], j); p.dust = j === 3 ? 14 : 0; p.ca = T([0, 0, 6, 0, 0, -6], j);
  } else if (name === 'flick') {   // the forefinger cocked under the thumb (held); and let go
    const u = T([0.4, 0.8, 1, 0, 0, 0, 0, 0], j), v = T([0, 0, 0, 1, 1, 0.6, 0.3, 0], j); p.A = 55 * Math.max(u, v, T([0, 0, 0, 0, 0, 0.8, 0.4, 0], j)); p.C = [2 * v, -23]; p.c = [16, 18, 20, 20 + 42 * u - 34 * v]; p.th = 42 * u - 10 * v; p.ca = -8 * u + 10 * v;
  } else if (name === 'sweep') {   // down onto its fingertips; it drums them (held); and runs at him along the floor
    const run = j >= 4 && j <= 7; p.C = [0, T([-23, -25, -25, -25, -24, -25, -24, -25, -24, -23], j)]; p.A = run ? 10 : 0; p.run = 1;
    p.c = [0, 1, 2, 3].map((i) => (j < 2 ? 10 - j * 3 : j < 4 ? (i === (j === 2 ? 3 : 1) || i === (j === 2 ? 0 : 2) ? 26 : 3) : run ? ((i + j) & 1 ? 24 : -4) : 8 + i * 2)); p.th = run ? 20 : 0; p.ca = run ? 10 : 0; p.dust = run && j & 1 ? 1 : 0;
  } else if (name === 'hurt') { p.A = T([-16, -26, -10], j); p.c = [-6, -4, -2, 0]; p.th = -20; p.ca = 16; }
  else if (name === 'death') {   // the strings part: it lands on its back and its fingers draw up like a dead spider's legs
    const k = Math.min(j, 7), u = T([0, 0, 0, 0.1, 0.4, 0.7, 0.9, 1], k); p.cut = k >= 1; p.A = T([-8, 30, 62, 90, 90, 90, 90, 90], k); p.sp = T([1, 0.8, 0.5, 0.3, 0.3, 0.3, 0.3, 0.3], k); p.C = T([[0, -24], [-2, -20], [-5, -12], [-8, -4], [-8, -4], [-8, -4], [-8, -4], [-8, -4]], k);
    p.c = [0, 1, 2, 3].map((i) => (k < 3 ? -4 : 4 + u * (30 + i * 5))); p.th = u * 30; p.cross = T([[0, -68], [1, -58], [3, -40], [6, -24], [8, -12], [8, -9], [8, -9], [8, -9]], k); p.ca = T([0, 14, 40, 70, 24, 10, 10, 10], k); p.dust = k === 3 ? 14 : 0;
  }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 6, key, { loop: true }),
      walk: clip(K, 'walk', 6, 5, key, { loop: true }),
      slam: clip(K, 'slam', 6, [8, 16, 3, 4, 16, 8], key, { ev: { 3: 'slap' } }),
      flick: clip(K, 'flick', 8, [4, 5, 9, 3, 4, 5, 4, 4], key, { live: [3, 4] }),
      sweep: clip(K, 'sweep', 10, [4, 4, 9, 9, 3, 3, 3, 3, 6, 6], key, { live: [4, 5, 6, 7] }),
      hurt: clip(K, 'hurt', 3, [3, 5, 5], key),
      death: clip(K, 'death', 8, [4, 5, 5, 6, 6, 7, 8, 17], key, { ev: { 3: 'thump' } }),
    },
  };
}
