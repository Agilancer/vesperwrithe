// The robed dead of the Unquiet Wake, made again (the Red Notary, the Wax Vicar): a man's bones under court cloth, on the engine the
// beasts of the wood are made on (../lycans/_beast.mjs). What the two share: how he stands, sleeves, hands, legs, the skirts of a gown with
// their pleats and gold, a flat thing carried (a book), a candle's flame, and how a clip is put together.
//   b: the hips [x, height]; yaw: turned to the eye; pp cp: hips and chest leaning on; cy: the chest turned on the hips; hd hy hr: the face
//   below level, turned, tilted; hm: where the hem is, if he is not on his feet; aN aF: the wrist from the shoulder [forward, up, out, then which way the elbow goes]; hN hF: the hand [its
//   slope below level, spread, curl]; fN fF: the foot [x, how high, the toe down by so many degrees]; sw: what the air does to his skirts
import { V, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, ell, cone, Pic, rim, settle, ink, INK, Img } from '../lycans/_beast.mjs';
import { mix, pose, springs, clamp2 } from '../lycans/_anim.mjs';
export { V, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, ell, cone, Pic, rim, settle, ink, INK, Img, mix, pose, springs, clamp2 };
export const UP = axes([0, 0, 0], [1, 0, 0], [0, -1, 0], [0, 0, 1]), CUT = [0.02, 0.22, 0.46, 0.76, 1.0];
// the bones. B: { k: his size, ua, fa, th, sh, sx: half his shoulders }; p.ln: how much longer than itself the near arm is (wax)
export function bones(p, B) {
  const k = B.k, pel = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pp || 0), w = pel.at(0, 5 * k, 0), c0 = frameOf(w, p.yaw + (p.cy || 0), p.cp || 0), che = frameOf(c0.at(0, 9 * k, 0), p.yaw + (p.cy || 0), p.cp || 0), S = { p, B, k, pel, waist: w, che, nk: che.at(0.4 * k, 10.4 * k, 0) };
  const arm = (a, h, s) => { const top = che.at(0.4 * k, 6.4 * k, (B.sx || 7) * k * s), l = s > 0 ? 1 + (p.ln || 0) : 1, t = V.add(top, [a[0], -a[1], a[2] ?? 4 * s]), q = ik3(top, t, B.ua * k * l, B.fa * k * l, a[3] !== undefined ? [a[3], a[4], 0.3 * s] : [-0.6, 0.8, 0.4 * s]); return { top, elb: q.mid, wri: q.end, h, s }; };
  S.aN = arm(p.aN, p.hN, 1); S.aF = arm(p.aF, p.hF, -1);
  const leg = (f, s) => { const top = pel.at(0, -1 * k, 3 * k * s), a = (f[2] || 0) * rad, up = Math.max(0, f[1] + (a > 0 ? 7 * k * Math.sin(a) : -3 * k * Math.sin(a))), an = [f[0], -(up + 3.6 * k), 3.2 * k * s], q = ik3(top, an, B.th * k, B.sh * k, [1, 0.1, 0.12 * s]); return { top, kn: q.mid, an: q.end, pitch: f[2] || 0, s }; };
  S.lN = leg(p.fN, 1); S.lF = leg(p.fF, -1); return S;
}
export const along = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.d))), V.mul(V.unit(q.d), -1), [0, 0, 1]);   // a limb is cut in planes that run along it
// a sleeve: full at the shoulder, wide at the wrist by w; c: how long its cuff
export function sleeve(a, k, w = 1, o = {}) { const d2 = V.unit(V.sub(a.wri, a.elb)), e = V.len(V.sub(a.wri, a.elb)) * (o.to ?? 0.74), m = V.add(a.elb, d2, e), hang = [0, (o.hang ?? 1.6) * k * w, 0]; a.mouth = m; a.dir = d2; return [ell(a.top, [4.6 * k, 4.4 * k, 4.4 * k], UP, 0), cone(a.top, a.elb, 4 * k, 3.4 * k, 2), cone(a.elb, V.add(m, hang), 3.3 * k, (3 + w * 1.1) * k, 1.6)]; }
// how far along the forearm a point lies, for a cuff's band
export const downArm = (a, P) => V.dot(V.sub(P, a.elb), a.dir);
export function handOf(a, yaw, k, o = {}) {
  const [sl, sp, cu] = a.h, z = k * (o.z ?? 1), f = frameOf(a.wri, yaw * 0.5, sl), O = [cone(a.wri, f.at(3 * z, 0, 0), 1.9 * z, 2.5 * z, 0), ell(f.at(4 * z, 0, 0), [3.2 * z, 2.6 * z, 3.4 * z], f, 1)], N = [], L = o.long ?? 1;
  for (const [i, l] of [[-1.5, 0.92], [-0.5, 1.08], [0.5, 1.04], [1.5, 0.88]]) { const an = i * 14 * sp, D = (t) => V.unit(f.dirOf(Math.cos(t * rad), -Math.sin(t * rad), -i * 0.16)), k0 = f.at(5.6 * z, -i * 1.45 * z, -i * 1.2), k1 = V.add(k0, D(an + cu * 28), 4.2 * l * z * L), k2 = V.add(k1, D(an + cu * 80), 4.4 * l * z * L); N.push([k0, k1, k2]); }
  { const k0 = f.at(2.2 * z, -1.8 * z, 2 * a.s), k1 = f.at(4.4 * z, -4.8 * z, 2.6 * a.s), k2 = f.at((7 - cu * 1.5) * z, -6 * z, 2.4 * a.s); N.push([k0, k1, k2]); }
  a.hand = { O, N, f, z }; return O;
}
export const fingers = (L, Q, a, R, w = 2.5, o = {}) => { for (const q of a.hand.N) Q.spike(L, q, w * a.hand.z, R, { base: 3, up: 3, ...o }); };
export function legOf(l, k, w = 1) { return [cone(l.top, l.kn, 4.2 * k * w, 3.3 * k * w, 0), cone(l.kn, l.an, 2.9 * k * w, 2 * k * w, 1.4), ell(V.add(V.mix(l.kn, l.an, 0.34), [-0.9 * k, 0, 0]), [2.5 * k * w, 4.6 * k, 2.4 * k * w], UP, 1.6)]; }
export function shoeOf(l, k, long = 1) { const f = frameOf(l.an, 6, l.pitch); l.foot = f; return [ell(f.at(-1.4 * k, -1.2 * k, 0), [2.8 * k, 2.5 * k, 2.6 * k], f, 0), cone(f.at(-0.6 * k, -1.4 * k, 0), f.at(5 * k * long, -2.1 * k, 0), 2.2 * k, 1.6 * k, 1.4)]; }
// the skirts of a gown: a cone from the belt to the hem, round both his feet. u: round him, 0 in front, 1 straight behind (near side +, far side -); t: 0 belt, 1 hem
export function skirt(S, { r0, r1, hem, dx = 0, lean = 1, top = 3 }) {
  const { p, k, pel } = S, sw = p.sw || 0, a = pel.at(0, top * k, 0), kx = Math.max(S.lN.kn[0], S.lF.kn[0]), bk = Math.min(S.lN.an[0], S.lF.an[0]), cx = a[0] + dx * k - sw * 7 * k + Math.max(0, kx - a[0] - 7 * k) * 0.45 - Math.max(0, a[0] - bk - 9 * k) * 0.35, w = r1 * k + Math.max(0, kx - a[0] - 7 * k) * 0.35 + Math.max(0, a[0] - bk - 9 * k) * 0.35 + (p.fl || 0) * k, b = p.hm ? [p.hm[0], -p.hm[1], 0] : [cx, -(hem * k + Math.abs(sw) * 3 * k + (p.hu || 0) * k), 0];
  const d = V.sub(b, a), l2 = V.dot(d, d), cyw = Math.cos(p.yaw * rad), syw = Math.sin(p.yaw * rad); S.hem = b; S.hw = w;
  return { solids: [cone(a, b, r0 * k, w, 0)], a, b, w, uv: (P) => { const q = V.sub(P, a), t = V.dot(q, d) / l2, c = V.sub(q, V.mul(d, t)), f = c[0] * cyw + c[2] * syw, s = -c[0] * syw + c[2] * cyw; return [Math.atan2(s, f) / Math.PI, t]; } };
}
// pleats: a deep valley, a lit ridge; n of them half round him; they widen to the hem and swing a little with the cloth
export const pleat = (u, t, n, ph = 0, deep = 0.3) => { const q = (((Math.abs(u) * n + ph + 0.12 * Math.sin(t * 3 + ph * 5)) % 1) + 1) % 1, w = 0.2 + 0.1 * t; return q < w ? -deep * (0.35 + 0.65 * Math.min(1, t * 1.6)) : q < w + 0.3 ? 0.1 : 0; };
// a flat thing: a corner o, its two sides a and b (from the corner), how near the eye it lies; col(u, v) its colours. Ink round it
export function plate(L, Q, o, a, b, z, col) {
  const { W, H, OX, OY } = Q, X = [o, V.add(o, a), V.add(o, b), V.add(V.add(o, a), b)], x0 = Math.floor(Math.min(...X.map((q) => q[0])) + OX), x1 = Math.ceil(Math.max(...X.map((q) => q[0])) + OX), y0 = Math.floor(Math.min(...X.map((q) => q[1])) + OY), y1 = Math.ceil(Math.max(...X.map((q) => q[1])) + OY), D = a[0] * b[1] - a[1] * b[0]; if (Math.abs(D) < 2) return; const S = new Map();
  for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) { const px = x + 0.5 - OX - o[0], py = y + 0.5 - OY - o[1], u = (px * b[1] - py * b[0]) / D, v = (py * a[0] - px * a[1]) / D; if (u < 0 || v < 0 || u > 1 || v > 1) continue; const c = col(u, v); if (c) S.set(y * W + x, c); }
  const free = (k) => !Q.g[k] || Q.z[k] < z; for (const k of S.keys()) for (const j of [k + 1, k - 1, k + W, k - W]) if (!S.has(j) && L.d[j] && free(j)) L.d[j] = INK;
  for (const [k, c] of S) if (free(k)) { L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) Q.g[k] = -1; Q.z[k] = Math.max(Q.z[k], z); }
}
// a candle's flame, hard-edged: at q, h high, w wide, leaning by l px at its tip. R: [its edge, its body, its heart, the white of it]
export function flame(L, Q, q, h, w, l, R) {
  const { W, OX, OY } = Q; for (let y = 0; y <= h; y++) { const t = y / h, sh = (t < 0.3 ? 0.66 + t * 1.13 : Math.pow(1 - (t - 0.3) / 0.7, 0.8)) * w / 2, cx = q[0] + l * t * t; for (let x = Math.floor(cx - sh + 0.5); x < cx + sh + 0.5 || x === Math.floor(cx - sh + 0.5); x++) { const X = x + OX, Y = Math.floor(q[1] - y) + OY, k = Y * W + X; if (X < 0 || Y < 0 || X >= W) break; const e = Math.abs(x + 0.5 - cx) / Math.max(0.6, sh), c = t > 0.84 ? 0 : e > 0.72 ? 0 : t < 0.5 && e < 0.4 ? (t < 0.34 && w > 4 ? 3 : 2) : 1; if (Q.g[k] > 0 && Q.z[k] > q[2] + 4) continue; L.d[k] = R[c]; Q.keep.add(k); } }
}
// what a thing thrown or swung leaves behind it: one hard crescent, w wide where the thing is now, gone to a line where it was
export function trail(L, Q, pts, w, R) {
  const { W, OX, OY } = Q, n = 40, S = Array.from({ length: n + 1 }, (_, i) => crv(pts, (i / n) * (pts.length - 1))), was = L.d.slice(), X = S.map((q) => q[0]), Y = S.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...Y) - w); y <= Math.min(-1, Math.max(...Y) + w); y++) for (let x = Math.floor(Math.min(...X) - w); x <= Math.max(...X) + w; x++) { const k = (y + OY) * W + x + OX; if (k < 0 || was[k]) continue; let m = 1e9, b = 0; for (let i = 0; i <= n; i++) { const d = (x + 0.5 - X[i]) ** 2 + (y + 0.5 - Y[i]) ** 2; if (d < m) { m = d; b = i; } } const t = b / n, h = Math.max(0.55, (w / 2) * t); if (t > 0.97 || Math.sqrt(m) > h) continue; const e = Math.sqrt(m) / h; L.d[k] = R[t < 0.3 ? 1 : e > 0.66 ? 2 : t > 0.6 ? 3 : 2]; }
}
// ---------------------------------------------------------------- the clips. T: { name: { keys: () => [[ticks, pose, px gone, extra], ...], loop, hit, ... } }
// draw(p) -> { F, S, Q }; spr: how what hangs on him is drawn after him (_anim.mjs, springs); box(S) -> [x, y, w, h] what a blade finds
export function baker({ CLIPS, draw, spr, box, shots }) {
  const clipOf = (name) => { const c = CLIPS[name], src = c.keys(), P = springs(src, { loop: !!c.loop, ...spr, ...(c.spring || {}) }), { keys, spring, loop, ...rest } = c, out = { frames: [], dur: src.map((q) => q[0]), loop: !!loop, body: [], ...rest };
    src.forEach(([, , , o = {}], j) => { const d = draw({ ...P[j], ...o, j }); out.frames.push(d.F); out.body.push(o.box || box(d.S, P[j])); if (process.env.TIPS) console.log(name, j, 'body', out.body[j].join(','), d.S.tips ? 'tips ' + JSON.stringify(d.S.tips.map((q) => q.map(Math.round))) : ''); }); return out; };
  return () => { const only = process.env.CLIPS && process.env.CLIPS.split(','), clips = {}; for (const n of Object.keys(CLIPS)) if (!only || only.includes(n)) clips[n] = clipOf(n); return { clips, shots: shots ? shots() : {} }; };
}
// eight keys of a walk: a planted foot goes straight back s px a key, and is lifted on its way forward
const PACE = [2, 1, 0, -1, -2, -1.4, 0.1, 1.6], LIFT = [0, 0, 0, 0, 0.6, 4, 4.6, 2.2], TOE = [-12, 0, 0, 0, 18, 30, 6, -12];
export const stepKey = (j, s, nx, fx) => { const q = (j + 4) % 8; return { fN: [nx + s * PACE[j], LIFT[j], TOE[j]], fF: [fx + s * PACE[q], LIFT[q], TOE[q]] }; };
// what a blade finds: from behind his hips to the front of his face, wherever that is just now, and as high as the higher of his collar and his crown
export const hold = (S, back, front, face, crown) => { const x0 = Math.round(S.p.b[0] - back), x1 = Math.round(Math.max(S.p.b[0] + front, S.p.h[0] + face)), h = Math.round(Math.max(24, -S.nk[1], S.p.h[1] + crown)); return [x0, -h, x1 - x0, h]; };
