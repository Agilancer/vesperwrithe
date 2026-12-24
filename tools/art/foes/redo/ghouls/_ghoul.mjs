// The grave-eaters of the Gallowswood (Mire Ghoul, Lank Ghast, Root-Gnawer), on the engine the werewolves are made on (../lycans/_beast.mjs):
// a man's bones gone wrong. One skeleton that stands on a man's flat feet and is bent under its own shoulders, with arms that reach the
// ground; each kind gives it its own lengths, its own flesh, its own head and what grows or hangs on it, and its own way of moving.
//
// A pose: b the pelvis [x, height]; yaw how far he is turned to the eye, cy the chest more than the hips; pp, cp how far hips and chest lean
// forward; nk the neck above level, ny its turn; hd the face below level, hy, hr its turn and tilt; jaw how far it is open; br breath;
// fN fF [x of the ankle, lift, slope of the foot, toes' own slope]; aN aF the wrist from the shoulder [forward, up, out, and which way the
// elbow goes]; gN gF (in their place) the hand set on the ground [x, lift, out]; hN hF the hand [slope below level, spread, curl, roll, turn];
// wind how far what hangs on him is blown back; sh the far shoulder dropped
import { Pic, V, ell, cone, frameOf, scaled, axes, ik3, skinAt, claws, rim, settle, ink, crv, clamp, hash, rad, INK } from '../lycans/_beast.mjs';
import { mix, pose, springs, clamp2 } from '../lycans/_anim.mjs';
import { planes } from '../lycans/lycan.mjs';
import * as PAL from '../../../palette.mjs';
export { Pic, V, ell, cone, frameOf, scaled, axes, ik3, skinAt, claws, crv, clamp, hash, rad, INK, mix, pose, clamp2, planes, PAL };

export function ghoul(B) {
  const { W, H, OX, OY } = B.pic, D = { hs: 4.6, ah: 4.2, cu: [1.6, 15], neckAt: [5, 11], poll: 9, sa: [1.6, 8.4], sw: 10, ...B.d };
  function solve(p) {
    const hip = [p.b[0], -p.b[1], 0], pel = frameOf(hip, p.yaw, p.pp), waist = pel.at(0.4, D.wl ?? 6, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-D.cu[0], -D.cu[1], 0]);
    const neck = frameOf(che.at(...D.neckAt, 0), p.yaw + p.cy + (p.ny || 0), -p.nk), poll = neck.at(D.poll, 1), hw = p.yaw + p.cy + (p.ny || 0) + (p.hy || 0);
    const head = scaled(frameOf(poll, hw, p.hd, [0, 0, 0], p.hr || 0), B.head), jaw = scaled(frameOf(head.at(...B.hinge, 0), hw, p.hd + p.jaw, [B.hinge[0] * B.head, B.hinge[1] * B.head, 0], p.hr || 0), B.head);
    const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), S = { p, pel, che, neck, poll, head, jaw, waist, B, D };
    // a foot is flat on the ground, or up on its toes, or in the air: the ankle is over its heel
    const leg = (f, s) => { const top = pel.at(0, -1, D.hs * s), z = D.hs * s * cy + (f[0] - p.b[0]) * sy * 0.35, sl = f[2] || 0, an = [f[0], -D.ah - f[1] - Math.max(0, Math.sin(sl * rad)) * D.fl * 0.8, z], k = ik3(top, an, B.leg[0], B.leg[1], [1, 0.1, sy * 0.6 + s * (p.kn ?? 0.2)]); return { top, knee: k.mid, ank: k.end, sl, toe: f[3] ?? 0, s }; };
    const arm = (a, h, s, g) => { const top = che.at(D.sa[0], D.sa[1] - (s < 0 ? p.sh || 0 : 0), D.sw * s), w = g ? [g[0], -B.hand * 3.2 - g[1], top[2] * 0.6 + 3 * s + (g[2] || 0)] : V.add(top, [a[0], -a[1], a[2] || 0]), k = ik3(top, w, B.arm[0], B.arm[1], a && a[3] !== undefined ? [a[3], a[4], a[5] ?? 0.3 * s] : [-0.8, 0.5, 0.4 * s]); return { top, elb: k.mid, wri: k.end, h, s }; };
    S.fN = leg(p.fN, 1); S.fF = leg(p.fF, -1); S.aN = arm(p.aN, p.hN, 1, p.gN); S.aF = arm(p.aF, p.hF, -1, p.gF); if (B.hold) B.hold(S, (w, h, hint) => { const t = S.aF.top; S.aF = arm([w[0] - t[0], t[1] - w[1], w[2] - t[2], ...(hint || [])], h, -1); }); return S;
  }
  function legs(l, S, far) {
    const [a, b, c, d] = B.legR, d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ank, l.knee)), bk = V.mul(S.pel.F, -1), O = [], C2 = (p, q, r, s, kk, sg) => O.push(cone(p, q, r, s, kk, { sg }));
    C2(l.top, V.add(l.knee, d1, -2), a, b, 0, 0); C2(V.add(V.add(l.top, bk, a * 0.4), d1, 2), V.add(V.add(l.knee, bk, b * 0.3), d1, -4), a * 0.8, b * 0.8, 2, 0);
    O.push(ell(V.add(l.knee, d1, 0.4), [b * 1.12, b * 1.12, b * 1.05], S.pel, 1.4, { sg: 0 })); C2(V.add(l.knee, d2, 1), V.add(l.ank, d2, -1), c, d, 1.6, 1); C2(V.add(V.add(l.knee, d2, 3), bk, c * 0.5), V.add(V.add(l.knee, d2, B.leg[1] * 0.55), bk, c * 0.35), c * 0.8, d * 0.95, 1.6, 1);
    return O;
  }
  // a long bare foot: the heel, the arch, four toes that spread and hold, a nail on each
  function foot(l, S, far) {
    const k = B.foot, f = scaled(frameOf(l.ank, S.p.yaw * 0.75, l.sl), k), y = -D.ah / k + 1.5, O = [cone(l.ank, f.at(-1.4, y + 0.6, 0), B.legR[3] * 1.05, 2 * k, 0), cone(f.at(-1.6, y + 0.6, 0), f.at(5, y + 0.9, 0), 2.1 * k, 2 * k, 1.4), ell(f.at(5.6, y + 0.7, 0), [2.6 * k, 1.8 * k, 3.4 * k], f, 1.4)], N = [], t = scaled(frameOf(f.at(6.6, y, 0), S.p.yaw * 0.75, l.sl * 0.25 + l.toe), k);
    for (const [r, a] of [[-2.6, 2.6], [-0.9, 3.7], [0.9, 3.9], [2.7, 3]]) { O.push(cone(t.at(-0.6, 0.6, r), t.at(a, 0, r * 1.3), 1.35 * k, 1.15 * k, 0.4)); N.push([t.at(a + 0.6, 0.3, r * 1.34), t.at(a + 2.6 * (B.nail || 1), -0.9, r * 1.4)]); }
    return { O, N };
  }
  function arms(a, S, far) {
    const [r0, r1, r2, r3] = B.armR, d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), O = [], C2 = (p, q, r, s, kk, sg) => O.push(cone(p, q, r, s, kk, { sg }));
    O.push(ell(V.add(a.top, d1, 0.6), [r0 * 1.32, r0 * 1.4, r0 * 1.2], S.che, 0, { sg: 0 })); C2(V.add(a.top, d1, 1), V.add(a.elb, d1, -1.6), r0, r1, 2.4, 0); C2(V.add(V.add(a.top, d1, B.arm[0] * 0.28), o, -r0 * 0.45), V.add(V.add(a.top, d1, B.arm[0] * 0.75), o, -r1 * 0.4), r0 * 0.72, r1 * 0.75, 1.4, 0);
    O.push(ell(V.add(a.elb, o, 0.6), [r1 * 1.05, r1 * 1.05, r1 * 1.05], S.che, 1, { sg: 1 })); C2(a.elb, V.add(a.wri, d2, -1), r2, r3, 1.6, 1); C2(V.add(V.add(a.elb, d2, 1.6), o, r2 * 0.4), V.add(V.add(a.elb, d2, B.arm[1] * 0.6), o, r2 * 0.25), r2 * 0.86, r3 * 0.9, 1.4, 1); return O;
  }
  // the hand: a broad back, four long fingers of two joints and a thumb, a nail like a chisel on each
  function hand(a, S, far) {
    const [sl, sp, cu] = a.h, z = B.hand, f = frameOf(a.wri, S.p.yaw * 0.7 + (a.h[4] || 0), sl, [0, 0, 0], a.h[3] || 0), O = [], N = [], down = [], L = B.finger || 1, tk = B.knuckle || 1;
    O.push(cone(a.wri, f.at(2.4 * z, 0, 0), B.armR[3] * 1.04, 2.5 * z, 0)); O.push(ell(f.at(4 * z, 0, 0), [3.9 * z, 2.4 * z, 4.5 * z], f, 1.4));
    for (const [r, l, u, el] of [[-3.6, 0.9, 0.3, 13], [-1.25, 1.1, 0.45, 3], [1.25, 1.12, 0.3, -7], [3.6, 0.94, 0, -18]]) {
      const y = r * 8 * sp, c1 = cu * 34 + el * sp * -0.8, c2 = cu * 80 + el * sp * -0.8, Dr = (ang) => { const c = Math.cos(ang * rad), s = Math.sin(ang * rad), q = Math.sin(y * rad); return V.unit(f.dirOf(c, -s, q)); };
      const k0 = f.at(5.8 * z, u * z, r * z), k1 = V.add(k0, Dr(c1 - 10), 3.9 * l * z * L), k2 = V.add(k1, Dr(c2), 3 * l * z * L), k3 = V.add(k2, Dr(c2 + 8), 2.3 * z * (B.claw || 1)), k4 = V.add(k3, Dr(c2 + 30), 2.5 * z * (B.claw || 1)); if (a.wri[1] < 0.5 && k2[1] < 1.2) { const fl = -1.3 - ((3.6 - r) / 2.4) * (B.lay || 0); if (B.flat && k2[1] > -5.4 && k4[1] > -3) down.push(N.length); for (const [q, x, m] of [[k3, k2, 2.2], [k4, k3, 2]]) if (q[1] > fl) { q[1] = fl; if (Math.abs(q[0] - x[0]) < m * z) q[0] = x[0] + m * z * (B.claw || 1) * 0.8; } }   // on the ground they lie along it (a hand that is under the ground is under it)
      O.push(cone(k0, k1, 1.62 * z * tk, 1.36 * z * tk, 0.5)); O.push(cone(k1, k2, 1.4 * z * tk, 1.1 * z * tk, 0.3)); if (!S.p.ball) N.push([k2, k3, k4]);
    }
    // B.flat: a paw on the ground from the side, three claws one behind another along the front of it, each clear of the next; a far one shows none
    const C = []; if (down.length > 1 && !S.p.ball) { const X = Math.max(...down.map((i) => N[i][0][0])) + 0.6, Z = Math.max(...down.map((i) => N[i][0][2])) + 1; down.forEach((i, j) => { const x = X - j * 3; C[i] = j > 2 || far ? null : [[x - 1, -3.4, Z], [x + 0.6, -2.2, Z], [x + 1.6, -0.9, Z]]; }); }
    { const k0 = f.at(1.6 * z, -1 * z, 2.7 * z * a.s), k1 = f.at(3.6 * z, -3.3 * z, 3.9 * z * a.s), k2 = f.at(5.6 * z, -4.8 * z, 4 * z * a.s); O.push(cone(k0, k1, 1.8 * z, 1.4 * z, 0.5)); N.push([k1, V.mix(k1, k2, 0.7), V.add(k2, f.U, -1)]); }
    return { O, N, C: N.map((q, i) => (C[i] === undefined ? q : C[i])), f };
  }
  function draw(p) {
    const S = solve(p), h = S.head, G = [], SK = B.skin, add = (name, solids, o = {}) => G.push({ name, solids, R: SK, cuts: B.cuts, ...o }), limb = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.t === 1 ? q.d : [0, 1, 0]))), V.mul(V.unit(q.t === 1 ? q.d : [0, 1, 0]), -1), [0, 0, 1]), fc = (P, q) => (q.t === 1 ? limb(q) : S.che), FAR = B.far ?? -0.22, T = B.tone || {};
    for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = foot(l, S, far), dv = far ? FAR : 0; add('leg' + far, legs(l, S, far), { dv, facet: fc, hard: 0.55, ao: 0.46, cast: far ? 0.17 : 0.08, mat: T.leg && ((P, n, v, q) => T.leg(S, l, P, q, n, far)) }); add('foot' + far, w.O, { dv: dv + 0.02, eps: 0.5, ao: 0.4, mat: T.foot && ((P, n, v, q) => T.foot(S, l, P, q, n, far)) }); l.nail = w.N; }
    add('trunk', B.trunk(S), { facet: () => S.che, hard: 0.5, selfSeam: 4, cast: 0.1, ao: 0.46, mat: T.trunk && ((P, n, v, q) => T.trunk(S, S.che.inv(P), q, n, P)) });
    for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const w = hand(a, S, far), dv = far ? FAR + 0.05 : 0.03; a.hand = w; add('arm' + far, arms(a, S, far), { dv, facet: fc, hard: 0.45, mat: T.arm && ((P, n, v, q) => T.arm(S, a, P, q, n, far)) }); add('hand' + far, w.O, { dv: dv + 0.02, eps: 0.45, ao: 0.42, selfSeam: 1.2, mat: T.hand && ((P, n, v, q) => T.hand(S, a, P, q, n, far)) }); }
    B.skull(S, add); if (B.more) B.more(S, add);
    const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.5), L = Q.bake(), keep = (Q.keep ??= new Set());
    const px = (X, Y, c) => { if (X < 0 || Y < 0 || X >= W || Y >= H) return; const k = Y * W + X; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
    const run = (pts, c, front) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) { const q = V.mix(a, b, t / n); if (front && Q.seen(q, 4) < 0) continue; px(...Q.at(q), c); } } };
    const K = { S, L, Q, px, run, grp: (n) => Q.groups.find((g) => g && g.name === n), J: (i, k) => hash(i, k, 7) - 0.5 };
    if (B.wear) B.wear(K);
    for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const [a, b] of l.nail) Q.spike(L, [a, V.mix(a, b), b], B.toeW || 1.7, far ? B.clawF : B.clawN, { base: 2, up: 2, noLine: true });
    if (B.face) B.face(K);
    for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) if (!B.fist || a.h[2] < 1.5) for (const q of a.hand.C) if (q && (!B.wet || !p.pool || a.wri[1] < -4 || q[0][1] < -5)) Q.spike(L, q, B.clawW || 2.4, far ? B.clawF : B.clawN, { base: 2, up: 3 });
    if (B.last) B.last(K);
    rim(L, B.rim, { floor: OY, max: B.rimMax ?? 200, keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
    settle(L, keep); ink(L); if (B.after) B.after(K); for (const m of p.smear || []) (m.n ? claws : arc)(L, Q, m, B); return { F: { img: L, ox: OX, oy: OY }, S, Q };
  }
  const tips = (S, a) => { if (B.tips) return B.tips(S, a); const h = hand(S[a], S, a === 'aF' ? 1 : 0).N; return V.mul([0, 1, 2, 3].reduce((u, i) => V.add(u, h[i][2]), [0, 0, 0]), 0.25); };
  // two poses mixed; a hand on the ground in only one of them goes there through the air
  const EL = [0, 0, 0, -0.8, 0.5, 0.4], loose = (p) => { if (!p.gN && !p.gF) return p; const S = solve(p), o = { ...p }; for (const [g, h] of [['gN', 'aN'], ['gF', 'aF']]) if (p[g]) { const d = V.sub(S[h].wri, S[h].top); o[h] = [d[0], -d[1], d[2], -0.8, 0.5]; delete o[g]; } return o; };
  function mix2(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; if (!!a.gN !== !!b.gN || !!a.gF !== !!b.gF) { a = loose(a); b = loose(b); } const o = pose(a, b, t); for (const h of ['aN', 'aF']) if (o[h]) o[h] = (a[h].length >= b[h].length ? a[h] : b[h]).map((v, i) => mix(a[h][i] ?? EL[i], b[h][i] ?? EL[i], t)); return o; }
  const SPR = { K: { w: [0.045, 0.2] }, hang: (n, o, v) => ({ w: [clamp2(v * 0.18, -1, 1.1), (n.cp - o.cp) * 0.014 + clamp2(n.b[1] - o.b[1], -1.5, 1.5) * -0.03] }), put: (p, s) => ({ ...p, wind: (p.wind || 0) + s.w }) };
  // what can be struck of him, from the pose: the trunk and the head, down to the floor he stands on
  function bodyOf(S, p) { const c = S.che.at(0, 0), q = S.pel.at(0, 0), m = S.head.at(B.muz, 0), e = S.head.at(3, 6), r = B.fat || 8, x0 = Math.min(q[0] - r * 0.8, c[0] - r), x1 = Math.max(q[0] + r * 0.8, c[0] + r, m[0]), y0 = Math.min(c[1] - r * 1.1, e[1], m[1] - 3, -8), up = Math.max(0, Math.min(p.fN[1], p.fF[1])); return [x0, y0, x1 - x0, Math.max(6, -up - y0)].map(Math.round); }
  // keys: [ticks, pose, px he goes in it, what a hand leaves on the air: { sm: [[which hand, from how far into the move, bow, width, how many claws]] }]
  function clipOf(c) {
    const src = c.keys(), P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, body: [], ...(c.speed ? { speed: c.speed } : {}), ...(c.ev ? { ev: c.ev } : {}), ...(c.pt ? { pt: c.pt } : {}) };
    src.forEach(([, , , o], j) => { let p = P2[j];
      if (o && o.sm) p = { ...p, smear: o.sm.map(([a, t0, bow = 0, w = 3, n = 3, end = [0, 0]]) => { const T = []; for (let i = 0; i <= 10; i++) T.push(tips(solve(mix2(P2[j - 1], p, t0 + (1 - t0) * (i / 10))), a)); const [A, Z] = [T[0], T[10]], d = V.unit([Z[0] - A[0], Z[1] - A[1], 0]); return { pts: T.map((q, i) => { const k = Math.sin((i / 10) * Math.PI) * bow; return [q[0] + d[1] * k + end[0] * i / 10, q[1] - d[0] * k + end[1] * i / 10]; }), w, n: n > 1 ? n : 0, R: B.smear }; }) };
      if (o && o.mark) p = { ...p, smear: [{ ...o.mark, R: B.smear }] };
      const d = draw(p); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); if (process.env.TIPS) console.log(j, 'body', out.body[j].join(','), 'near', tips(d.S, 'aN').slice(0, 2).map(Math.round).join(','), 'far', tips(d.S, 'aF').slice(0, 2).map(Math.round).join(','), 'mouth', d.S.head.at(B.muz, -2).slice(0, 2).map(Math.round).join(',')); });
    if (c.hit) out.hit = c.hit; return out;
  }
  const bakeKind = (CLIPS, shots = {}) => { const only = process.env.CLIPS && process.env.CLIPS.split(','), clips = {}; for (const n of Object.keys(CLIPS)) if (!only || only.includes(n)) clips[n] = clipOf(CLIPS[n]); return { clips, shots }; };
  return { solve, draw, mix2, clipOf, bakeKind, tips };
}
// what a blow leaves on the air: one broad crescent, pale and hard along its outer edge at the head of it, dim and thin behind
export function arc(L, Q, { pts, w = 12, R, tail = 0.12, out = 1 }) {
  const { W, OX, OY } = Q, m = pts.length - 1, N = 80, S = [], was = L.d.slice(); for (let i = 0; i <= N; i++) { const q = crv(pts, (i / N) * m); S.push([q[0] + OX, q[1] + OY]); }
  const xs = S.map((q) => q[0]), ys = S.map((q) => q[1]);
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - w)); Y <= Math.min(OY - 1, Math.max(...ys) + w); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - w)); X <= Math.min(W - 1, Math.max(...xs) + w); X++) {
    const k = Y * W + X; if (was[k]) continue; let d0 = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - S[i][0]) ** 2 + (Y + 0.5 - S[i][1]) ** 2; if (d < d0) { d0 = d; b = i; } }
    const t = b / N; if (t < tail || b === N) continue; const a = S[Math.max(0, b - 2)], c = S[Math.min(N, b + 2)], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, s = (((X + 0.5 - S[b][0]) * dy - (Y + 0.5 - S[b][1]) * dx) / l) * out, u = (t - tail) / (1 - tail), half = w * Math.pow(u, 0.75);
    if (s > 0.6 || s < -half) continue; const q = -s / Math.max(1, half); L.d[k] = R[u > 0.42 && q < 0.26 ? 3 : u > 0.2 && q < 0.62 ? 2 : 1]; }
}
// a walk: n keys of d ticks, the foot down for `held` of them, the rest of the way through the air; st the px a key goes. k(a, s) the rest of the pose
export const stepOf = (j, n, ph, x0, held, st, lift, heel = 8) => { const q = ((j / n + ph) % 1) * n, h = (held - 1) / 2; if (q < held - 0.5) return [x0 + (h - q) * st, 0, q < 0.6 ? -heel : q > held - 1.6 ? 16 : 0, q > held - 1.6 ? -12 : 0]; const t = (q - (held - 1)) / (n - held + 1), u = t * t * (3 - 2 * t); return [x0 + mix(-h, h, u) * st, Math.sin(Math.min(1, t) * Math.PI) * lift, mix(34, -heel, t), mix(20, -6, t)]; };
