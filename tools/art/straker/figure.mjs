// Straker's body: a pose solved into a skeleton in three dimensions, and that skeleton drawn.
// See raster.mjs (how forms become pixels), cloth.mjs (the skirts of his coat) and heads.mjs (head and hands).
import { C, Img, clamp, lerp } from '../px.mjs';
import { Frame, dir, add, sub, len, LIGHT, ikp } from '../rig.mjs';
import { HERO as P } from '../palette.mjs';
import { Vol, v3, m3 } from './raster.mjs';
import { hang, belt, phi, vent, drop, TH, KN } from './cloth.mjs';
import { HEADS, HEAD, headFor, handImg } from './heads.mjs';

// The build: ten pixels of head on sixty-five of man, long in the leg, square in the shoulder. Every pose is keyed in the
// first figure's numbers, where a standing hip is 31.5: solve() lifts hip heights by HIP_K, so the animator's saves stand.
export const TORSO = 17.5, UA = 9.2, FA = 8.6, THI = 16.4, SHI = 15.8, ANK = 3, STAND_H = 31.5, HIP_K = 34 / 31.5, HEADZ = 8.2, WRAPZ = 11;
const SHR = 7.9, SHU = TORSO - 2.5, HR = 3.1;             // the shoulders: how far out, how far up; the hip joints: how far out
const rnd = Math.round, rad = Math.PI / 180, mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- skeleton
// Pose fields: hip [x, height], lean (deg, + forward), yaw (deg the chest is turned to the eye: 0 in profile, 90 square on,
// negative shows his back; left out, it comes of tw and open as the old keys had it), yawP (the hips' own turn), fn / ff near
// and far foot [x, ankle height, pitch (+ = toes down)], an / af arm angles [upper, bend] or hn / hf hand targets from the
// shoulder, both (the far hand grips at the near hand + offset), sy shoulder lift, br breath, ha / hd head angle, face,
// handN / handF, w weapon angle (0 = level ahead, 90 = straight up), cw the coat's pull, fl how far it is flung open.
export const footNeed = (p) => { const r = p * rad, s = Math.sin(r), c = Math.cos(r); return Math.max(-2.6 * s + 3 * c, 6.2 * s + 3 * c, 1.4 * c + 6.4 * s); };
export function solve(p) {
  const hip = [p.hip[0], -p.hip[1] * HIP_K], up = dir(180 - p.lean), fr = [-up[1], up[0]], sy = p.sy || 0;
  const yaw = p.yaw ?? 30 + (p.tw || 0) * 26 + (p.open || 0) * 14, yawP = p.yawP ?? yaw * 0.5;
  // a point of the body: u up the spine from the hip, f ahead of it, r out to his right (the near side), turned by a yaw
  const at = (u, f, r, y = yaw) => { const c = Math.cos(y * rad), s = Math.sin(y * rad), h = f * c - r * s; return [hip[0] + up[0] * u + fr[0] * h, hip[1] + up[1] * u + fr[1] * h, f * s + r * c]; };
  const dr = (u, f, r, y = yaw) => { const c = Math.cos(y * rad), s = Math.sin(y * rad), h = f * c - r * s; return [up[0] * u + fr[0] * h, up[1] * u + fr[1] * h, f * s + r * c]; };
  const neck = add(hip, up, TORSO), sN = at(SHU + sy, 0, SHR), sF = at(SHU + sy * 0.7 + (p.syF || 0), 0, -SHR);
  const floor = (q, m = 1.6) => (p.air ? q : [q[0], Math.min(q[1], -m)]);
  // an arm that reaches further than it is long takes the shoulder with it, up to three pixels
  const reach = (sh, t) => { const d = Math.hypot(t[0], t[1]), over = d - (UA + FA - 0.4); if (over <= 0) return [sh[0], sh[1]]; const k = Math.min(3, over) / d; return [sh[0] + t[0] * k, sh[1] + t[1] * k]; };
  const arm = (S3, a, tgt, flip) => {
    const s0 = [S3[0], S3[1]];
    if (tgt) { const sh = reach(s0, tgt), r = ikp(sh, add(s0, tgt), UA, FA, flip ? -1 : 1); return { sh, el: floor(r.mid), hand: floor(r.end), z: S3[2] }; }
    const el = floor(add(s0, dir(a[0]), UA)), hand = floor(add(el, dir(a[0] + a[1]), FA)); return { sh: s0, el, hand, z: S3[2] };
  };
  const armN = arm(sN, p.an, p.hn, p.elN), armF = p.both ? arm(sF, null, sub(add(armN.hand, p.both), [sF[0], sF[1]]), p.elF) : arm(sF, p.af, p.hf, p.elF);
  const leg = (R3, f, kb) => { const root = [R3[0], R3[1]], pitch = f[2] || 0, h = p.air ? f[1] : Math.max(f[1], footNeed(pitch)), r = ikp(root, [f[0], -h], THI, SHI, kb ?? -1); return { root, knee: floor(r.mid, 2.4), ankle: r.end, pitch, z: R3[2] }; };
  const legN = leg(at(0, 0, HR, yawP), p.fn, p.kn), legF = leg(at(0, 0, -HR, yawP), p.ff, p.kf);
  const zN = 3.4, zF = -3.4, L = (q, z) => [q[0], q[1], z];
  const toe = (l, z) => { const c = Math.cos(l.pitch * rad), s = Math.sin(l.pitch * rad); return [L([l.ankle[0] - c * 1.4, l.ankle[1] - s * 1.4], z), L([l.ankle[0] + c * 5 - s * 1.2, l.ankle[1] + s * 5 + c * 1.2], z), 2.4]; };
  const limbs = [toe(legN, zN), toe(legF, zF), [L(legN.root, legN.z), L(legN.knee, zN), 3.7], [L(legN.knee, zN), L(legN.ankle, zN), 3.1], [L(legF.root, legF.z), L(legF.knee, zF), 3.7], [L(legF.knee, zF), L(legF.ankle, zF), 3.1], [at(0.5, 0, 3, yawP), at(0.5, 0, -3, yawP), 4.6]];
  return { hip, up, fr, neck, tw: p.tw || 0, yaw, yawP, at, dir: dr, armN, armF, legN, legF, limbs, zN, zF };
}

// ---------------------------------------------------------------- light
// One light, upper front; bands, not gradients: a surface takes the step its slope to the light falls in.
const CO = P.coat, LI = P.lining, SC = P.scarf, GD = P.gold, BT = P.leather, TR = P.trouser, ST = P.steel;
const lum = (q) => q.nx * LIGHT[0] + q.ny * LIGHT[1] + q.nz * LIGHT[2];
const step = (v, cuts) => { let i = 0; while (i < cuts.length && v > cuts[i]) i++; return i; };
const COATCUT = [0.12, 0.62, 0.9];                      // shadow | body | lit plane | crest
// the cloth map (see hero.mjs CLOTH): which piece of the coat or boot a pixel is, how far along it and across it
export const CLOTH = { tail: 1, near: 2, far: 3, trunk: 4, sleeveN: 5, sleeveF: 6, bootN: 7, bootF: 8, footN: 9, footF: 10 };
const word = (part, t, f) => (0xff000000 | (rnd(clamp((f + 1) / 2) * 254) << 16) | (rnd(clamp(t) * 255) << 8) | part) >>> 0;
const G = { tail: 1, trunk: 2, armN: 3, armF: 4, legN: 5, legF: 6, bootN: 7, bootF: 8, head: 9, scarf: 10, collar: 11, belt: 12, handN: 13, handF: 14, cape: 15 };

// ---------------------------------------------------------------- the parts
function drawLeg(V, g, L, far) {
  const z = far ? g.zF : g.zN, R = far ? [TR[0], TR[1], TR[1], TR[2]] : [TR[0], TR[1], TR[2], TR[3]], B = far ? [BT[0], BT[1], BT[2], BT[3]] : [BT[1], BT[2], BT[3], BT[4]];
  const root = [...L.root, L.z], knee = [...L.knee, z], ank = [...L.ankle, z], shin = sub(L.ankle, L.knee), sl = len(shin) || 1, u = [shin[0] / sl, shin[1] / sl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
  V.tube([root, m3(root, knee, 0.5), knee], [3.9, 3.5, 2.7], (q) => (far && q.nx > 0.45 ? TR[q.nx > 0.72 ? 3 : 2] : R[step(lum(q), [0.05, 0.6, 0.93])]), far ? G.legF : G.legN);
  // the tall boot: a turned cuff under the knee, a calf that swells behind, a narrow ankle
  const at = (t, b = 0) => [lerp(L.knee[0], L.ankle[0], t) + n[0] * bk * b, lerp(L.knee[1], L.ankle[1], t) + n[1] * bk * b, z], part = far ? CLOTH.bootF : CLOTH.bootN, gr = far ? G.bootF : G.bootN;
  V.tube([at(0.1), at(0.36, 0.7), at(0.74, 0.2), at(1.02)], [2.7, 2.95, 2.15, 2.0], (q) => { const f = -q.s * bk; return [B[q.q > 0.8 && q.q < 0.9 ? 0 : (far ? f > 0.3 && q.q < 0.8 : f > 0.34 && f < 0.86 && q.q > 0.1 && q.q < 0.74) ? 3 : step(lum(q), [0.1, 0.72, 0.97])], word(part, 0.1 + q.q * 0.9, f)]; }, gr);
  V.tube([at(-0.02), at(0.13)], [3.35, 3.0], (q) => [B[q.q > 0.72 ? 0 : step(lum(q), [0.0, 0.5, 0.88])], word(part, q.q * 0.12, -q.s * bk)], gr, { flat0: true, flat1: true });
  const a = L.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => [L.ankle[0] + fa[0] * x + fb[0] * y, L.ankle[1] + fa[1] * x + fb[1] * y];
  V.poly([Q(-2.5, -1.6), Q(1.9, -1.8), Q(4, -0.2), Q(7, 1.35), Q(7.3, 2.95), Q(1.1, 2.95), Q(0.6, 2.3), Q(-0.4, 2.3), Q(-0.5, 2.95), Q(-2.9, 2.95)], z + 2.2, (x, y) => { const w = [x - L.ankle[0], y - L.ankle[1]], lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; return [ly > 2.05 ? B[0] : lx > 1.4 && ly < 1.1 + (lx - 1.4) * 0.12 ? B[3] : B[2], word(far ? CLOTH.footF : CLOTH.footN, (lx + 2.9) / 10.2, (ly + 1.4) / 2.2 - 1)]; }, gr);
  if (!far) { const b = at(0.86, -1.2); V.poly([[b[0] - 0.7, b[1] - 0.7], [b[0] + 0.9, b[1] - 0.7], [b[0] + 0.9, b[1] + 0.7], [b[0] - 0.7, b[1] + 0.7]], z + 3.2, GD[3], gr, word(part, 0.86, 0)); }   // (the boot's own metal: it takes the pair's)
}
function drawArm(V, g, A, far, shape, front) {
  const z0 = A.z, d = sub(A.hand, A.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl];
  const zs = far ? (front ? [z0 + 3, 7.5, 9.5] : [z0, z0 - 0.6, z0 + 1]) : [z0, z0 + 2.6, z0 + 2.8], sh = [...A.sh, zs[0]], el = [...A.el, zs[1]], hd = [...A.hand, zs[2]], gr = far ? G.armF : G.armN, part = far ? CLOTH.sleeveF : CLOTH.sleeveN;
  const R = far && !front ? [CO[0], CO[1], CO[1], CO[2]] : [CO[0], CO[1], CO[2], CO[3]], cut = far ? [0.1, 0.7, 0.95] : [0.08, 0.5, 0.86];
  V.tube([sh, m3(sh, el, 0.42), el], [3.5, 3.05, 2.4], (q) => [R[step(lum(q), cut)], word(part, q.q * 0.5, q.s)], gr);
  // the short cape, falling over the top of the sleeve and going with it
  const cu = sub(A.el, A.sh), cl = len(cu) || 1, ce = [A.sh[0] + cu[0] / cl * 6.2, A.sh[1] + cu[1] / cl * 6.2, lerp(zs[0], zs[1], 0.66) + 0.5], cs = [A.sh[0], A.sh[1] - 0.2, zs[0] + 0.3];
  V.tube([cs, ce], [4.0, 4.35], (q) => (q.q > 0.84 ? [CO[far ? (front ? 3 : 2) : q.nx * 0.5 - q.ny * 0.5 + q.nz * 0.4 > 0.35 ? 4 : 3], word(CLOTH.trunk, 0.62, 0)] : q.q > 0.7 ? [CO[Math.max(0, step(lum(q), cut) - 1)], word(CLOTH.trunk, 0.66, q.s)] : [R[step(lum(q), cut)], word(CLOTH.trunk, 0.95 - q.q * 0.3, q.s)]), gr, { flat1: true });
  const wr = [A.hand[0] - u[0] * 1.4, A.hand[1] - u[1] * 1.4, zs[2]];
  V.tube([el, wr], [2.4, 2.05], (q) => [R[step(lum(q), cut)], word(part, 0.5 + q.q * 0.42, q.s)], gr);
  // the turned-back cuff, flared like a gauntlet, its edge piped in gold
  const c0 = [A.hand[0] - u[0] * 4.6, A.hand[1] - u[1] * 4.6, zs[2] + 0.2], c1 = [A.hand[0] - u[0] * 0.5, A.hand[1] - u[1] * 0.5, zs[2] + 0.2];
  V.tube([c0, c1], [2.95, 2.6], (q) => [q.q < 0.27 ? GD[far ? 1 : q.s * 1 > 0.35 ? 1 : 2] : R[Math.min(3, step(lum(q), cut) + (far ? 0 : 1))], word(part, 0.92, q.s)], gr, { flat0: true, flat1: true });
  V.tube([c1, [A.hand[0] + u[0] * 0.5, A.hand[1] + u[1] * 0.5, zs[2]]], [2, 1.9], () => P.shirt[far ? 0 : 2], gr, { flat0: true, flat1: true });
  const hi = handImg(shape, u[0], u[1], far && !front), hc = [A.hand[0] + u[0] * (shape === 'open' || shape === 'splay' ? 2 : 1.6), A.hand[1] + u[1] * (shape === 'open' || shape === 'splay' ? 2 : 1.6)];
  V.sprite(hi, hc[0] - hi.w / 2, hc[1] - hi.h / 2, zs[2] + 1.5, far ? G.handF : G.handN);
}
// the skirts: the threads of cloth.mjs, smoothed into a sheet. Outside it is the coat, inside the plum lining.
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)); };
function drawSkirts(V, N) {
  const SU = 3, half = [N.slice(0, TH / 2), N.slice(TH / 2)];   // the two halves either side of the vent
  if ((N.sew ?? 2) > 2) half.push([N[TH / 2 - 1], N[TH / 2]]);   // and the head of the vent, where a clip sews it further down
  half.forEach((H, side) => {
    const m = H.length, J = (m - 1) * SU + 1, K = (KN - 1) * SU + 1, KM = side > 1 ? N.sew * SU + 1 : K, rows = [], pick = (A, i) => A[clamp(i, 0, A.length - 1)];
    const cols = H.map((th) => Array.from({ length: K }, (_, k) => { const i = Math.min(KN - 2, Math.floor(k / SU)), t = k / SU - i; return cr(pick(th, i - 1), pick(th, i), pick(th, i + 1), pick(th, i + 2), t); }));
    for (let k = 0; k < KM; k++) rows.push(Array.from({ length: J }, (_, j) => { const i = Math.min(m - 2, Math.floor(j / SU)), t = j / SU - i; return cr(pick(cols, i - 1)[k], pick(cols, i)[k], pick(cols, i + 1)[k], pick(cols, i + 2)[k], t); }));
    const jOf = (j) => j / SU + (side > 1 ? TH / 2 - 1 : side * (TH / 2));
    V.mesh(rows, (q) => {
      const jj = jOf(q.j), a = phi(jj), t = q.i / (K - 1), L = drop(jj), end = (1 - t) * L, near = a > 0;
      // (the far front is CLOTH.far only from inside, where a coat shows its lining, src/coat.js; its outside is the back's cloth, folded over the seam)
      const part = a > 58 ? CLOTH.near : a < -58 && q.back ? CLOTH.far : CLOTH.tail, f = part === CLOTH.near ? (a - 58) / 47 - 1 : part === CLOTH.far ? (-58 - a) / 47 - 1 : Math.abs(a + 58) / 58 - 1, w = word(part, t, clamp(f, -1, 1));
      if (q.back) { if (end < 1.1) return [GD[1], 0]; if (t < 0.36 || Math.abs(a) > 120) return [CO[step(lum(q), [0.5])], w]; return [LI[step(lum(q), [0.34, 0.8])], w]; }   // faced with its own cloth at the belt and down the front edges, plum below
      if (end < 1.25) return [GD[near ? (Math.floor(jj * 1.7) & 1 ? 3 : 2) : 1], w]; if (end < 2.3) return [GD[near ? 1 : 0], w];
      let s = step(lum(q), [0.16, 0.66, 0.92]);
      // the pleats: wedges of shadow that open towards the hem, one to every two threads
      const pl = Math.abs(((jj * 0.5 + 0.18) % 1) - 0.5) * 2; if (t > 0.28 && pl > 1 - (t - 0.28) * 0.62) s = Math.max(0, s - 1);
      const edge = side > 1 ? 9 : side ? (J - 1 - q.j) / SU : q.j / SU; if (edge < 0.36 && t > 0.04) s = Math.min(3, s + 1);            // the front edge turned to the light
      return [CO[s], w];
    }, G.tail);
  });
}
// the trunk: a square-shouldered barrel in the body's own space, painted by where on it a point lies (s: px round from the
// breastbone, + to his right; u: up from the hip)
const RINGS = [[-2, 4.6, 6.3], [1, 4.7, 6.5], [3.4, 4.3, 6.1], [5.4, 4.2, 5.9], [8, 4.6, 6.5], [11, 5.1, 7.2], [13.4, 5.0, 8.1], [15.4, 4.6, 8.0], [16.7, 3.9, 6.4], [17.6, 3.1, 4.2], [18.2, 2.4, 2.8]];
const NC = 32, CAPE_U = 10.6;                          // the cape on his shoulders ends this far up the trunk
function drawTrunk(V, g, p) {
  const br = p.br || 0, rows = [], arc = [];
  for (const [u, a, b] of RINGS) {
    const y = lerp(g.yawP, g.yaw, clamp((u - 2) / 9)), ch = u > 7 && u < 15 ? br * 0.45 : 0, row = [], s = [0];
    for (let j = 0; j <= NC; j++) { const th = (j / NC) * 2 * Math.PI - Math.PI, ct = Math.cos(th), st = Math.sin(th), e = 0.8, f = Math.sign(ct) * Math.pow(Math.abs(ct), e) * (a + ch), r = Math.sign(st) * Math.pow(Math.abs(st), e) * b; row.push(g.at(u, f, r, y)); if (j) { const q = row[j - 1], w = row[j]; s.push(s[j - 1] + Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2])); } }
    rows.push(row); arc.push(s.map((v) => v - s[NC / 2]));
  }
  V.mesh(rows, (q) => {
    const i = clamp(Math.floor(q.i), 0, RINGS.length - 2), t = q.i - i, u = lerp(RINGS[i][0], RINGS[i + 1][0], t), j = clamp(Math.floor(q.j), 0, NC - 1), k = q.j - j, s = lerp(lerp(arc[i][j], arc[i][j + 1], k), lerp(arc[i + 1][j], arc[i + 1][j + 1], k), t), full = lerp(arc[i][NC], arc[i + 1][NC], t), as = Math.abs(s), v = lum(q), w = word(CLOTH.trunk, u / 17.6, clamp(1 - as / full * 2, -1, 1));
    if (u >= 3 && u < 5.3) { if (as < 1.5) return GD[u > 4.2 ? 3 : 2]; return BT[clamp(step(v, [0.1, 0.66]) + 1 + (u > 4.6 ? 1 : 0), 0, 4)]; }        // the belt and its buckle
    if (u > 5.3) {
      const op = u < 8 ? 0.9 : lerp(0.9, 4.3, clamp((u - 8) / 8)), lp = u < 7 ? 0 : u < 13.6 ? lerp(0.6, 3.1, (u - 7) / 6.6) : lerp(3.1, 1.6, (u - 13.6) / 3);
      if (as < op) { if (u > 17) return SC[1]; if (u > 13 && as < op - 1.3) return P.shirt[v > 0.8 ? 2 : 1]; if (as < 0.55 && Math.floor(u * 0.42) % 1 === 0 && (u * 0.42) % 1 < 0.42) return GD[2]; return LI[step(v, [0.3, 0.75])]; }   // the waistcoat, and the shirt at the throat
      if (as < op + lp) return [as > op + lp - 0.8 ? CO[1] : CO[clamp(step(v, COATCUT) + 1, 2, 4)], w];                                                    // the lapels, turned back
      if (as < op + lp + 0.9 && lp > 0.8) return [CO[0], w];
    }
    if (u > CAPE_U - 1 && u < CAPE_U + 1.05) return u < CAPE_U ? [CO[0], w] : [GD[v > 0.35 ? 2 : 1], w];                                                 // the hem of the short cape
    if (as > full / 2 - 0.55 && u > 5.3 && u < CAPE_U) return [CO[0], w];                                                                                               // the seam down his back
    return [CO[step(v, COATCUT)], w];
  }, G.trunk);
}
function drawNeck(V, g) {
  V.tube([[...add(g.neck, g.up, -1), 0.4], [...add(add(g.neck, g.up, 4), g.fr, 0.8), 0.4]], [2.6, 2.5], (q) => SC[step(lum(q), [0.5])], G.scarf);   // swathed to the jaw: no bare neck, whose shadow would run on from his stubble
  // the collar, standing behind the jaw: coat outside, lining in
  const rows = [[TORSO - 1.2, 3.7, 4.1, 0], [TORSO + 1.4, 3.9, 4.4, -0.3], [TORSO + 3, 4.6, 5, -0.9]].map(([u, a, b, o]) => Array.from({ length: 21 }, (_, j) => { const th = (150 - j * 12.2 - 28) * rad + Math.PI * 0; const f = -Math.cos(th - 0) * a, r = Math.sin(th) * b; return g.at(u - (Math.abs(j - 10) > 7 ? (Math.abs(j - 10) - 7) * 0.5 : 0), f + o, r); }));
  V.mesh(rows, (q) => (q.back ? [LI[step(lum(q), [0.4, 0.85])], word(CLOTH.trunk, 0.98, 0)] : [CO[q.i > 1.72 ? 4 : clamp(step(lum(q), [0.2, 0.7, 0.95]), 1, 3)], word(CLOTH.trunk, 0.96, 0)]), G.collar);
}

// The scarf at his neck: one snug turn between his jaw and his coat on every frame, whichever way he bends, so the stubble
// always ends in purple (a jaw that runs on into a dark shoulder reads as a beard). Laid over the foot of the head like the
// head itself, in whole pixels: lit along the top, dark beneath, one glint. nk: the middle of his neck; u, f: up it and ahead.
function drawWrap(V, nk, u, f) {
  const R = 11, x0 = Math.floor(nk[0]) - R, y0 = Math.floor(nk[1]) - R, im = new Img(R * 2, R * 2);
  for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) {
    const w = [x0 + x + 0.5 - nk[0], y0 + y + 0.5 - nk[1]], a = w[0] * u[0] + w[1] * u[1], v = w[0] * f[0] + w[1] * f[1]; if (v < -5.6 || v > 5.6) continue;
    let top = 2.9 - 0.13 * (v + 4), bot = -1.3 - 0.13 * (v + 4); if (v < -4) { const k = (-4 - v) * 0.9; top -= k; bot += k; } if (v > 4.2) { const k = (v - 4.2) * 1.1; top -= k; bot += k * 0.6; }
    if (a > top || a < bot) continue; const t = (a - bot) / (top - bot); im.px(x, y, SC[t > 0.7 ? 3 : t < 0.3 ? 1 : 2]);
  }
  const g = add(add(nk, f, 2.2), u, 1.7), gx = Math.floor(g[0]) - x0, gy = Math.floor(g[1]) - y0; for (const d of [0, 1]) if (im.d[gy * im.w + gx - d]) im.px(gx - d, gy, SC[4]);
  V.sprite(im, x0, y0, WRAPZ, G.scarf);
}

// ---------------------------------------------------------------- the frame
const VOL = new Map();
const vol = (w, h, ox, oy) => { const k = `${w}x${h}`; let v = VOL.get(k); if (!v) VOL.set(k, (v = new Vol(w, h, ox, oy))); v.ox = ox; v.oy = oy; return v.clear(); };
const RAMPS = [CO, LI, SC, GD, BT, TR, P.hair, P.buzz, P.skin, P.glove, P.stubble, P.shirt], DARK = new Map(); for (const R of RAMPS) R.forEach((c, i) => DARK.set(c, R[Math.max(0, i > 2 ? 1 : 0)]));
const COSET = new Set(CO), COI = new Map(CO.map((c, i) => [c, i]));
const norm2 = (q) => { const l = Math.hypot(q[0], q[1]) || 1; return [q[0] / l, q[1] / l]; };
export function drawHero(p, o = {}) {
  const F = p.effect ? new Frame(248, 200, 112, 148) : new Frame(208, 172, 96, 140), g = solve(p), V = vol(F.w, F.h, F.ox, F.oy);
  const cloth = p.cloth || hang([{ ...p, g, d: 1 }], false, { pre: p.cw ?? 0 })[0];
  drawSkirts(V, cloth);
  drawLeg(V, g, g.legF, true); drawLeg(V, g, g.legN, false);
  drawTrunk(V, g, p);
  const crossF = !p.afBack && (!!p.afFront || !!p.both);
  drawArm(V, g, g.armF, true, p.handF || 'open', crossF);
  if (!o.noArm) drawArm(V, g, g.armN, false, p.handN || 'open');
  drawNeck(V, g);
  const hk = p.headK || headFor(p.ha ?? p.lean * 0.6 + (p.hd || 0)), HM = HEADS[hk], him = HEAD[hk][p.face || 'n'], bend = Math.max(0, p.lean), nu = hk === 'lie' ? g.up : norm2([g.up[0] * 0.55, g.up[1] * 0.55 - 0.45]), nf = [-nu[1], nu[0]], nb = [g.neck[0] - bend * 0.045, g.neck[1] - bend * 0.05], hb = add(add(nb, nu, 3.1), nf, 0.7), hx = rnd(hb[0] - HM.pivot[0]), hy = rnd(hb[1] - HM.pivot[1] + (p.hy || 0)), bd = p.bun || 0, [bx0, by0, bx1, by1] = HM.bun;
  // his neck (the grid's last row) is under the scarf; nothing of the coat ever comes over the rest of him from the chin up
  // (`headUp`: nor his own arm, on a frame where it would go across his face)
  const nk = hk === 'lie' ? 99 : him.h - 1, bo = (i, j) => (bd && i >= bx0 && i <= bx1 && j >= by0 && j <= by1 ? bd : 0);
  V.sprite(him, hx, hy, p.headUp ? 40 : HEADZ, G.head, bo, 0, nk);
  const wk = add(add(hb, nu, -2.9), nf, -0.6); { const wu = hk === 'lie' ? nu : norm2([nu[0] * 0.6, nu[1] * 0.6 - 0.4]); drawWrap(V, wk, wu, [-wu[1], wu[0]]); }
  const R = V.resolve(), im = R.img, w = im.w, h = im.h; F.img = im; F.cloth = R.map;
  finishPixels(im, R.grp, R.dep, F, p);
  F.finish();
  const fd = sub(g.armN.hand, g.armN.el), fl = len(fd) || 1, fdF = sub(g.armF.hand, g.armF.el), flF = len(fdF) || 1, wo = p.wo || [0, 0];
  const hN = add(add(g.armN.hand, fd, 1.6 / fl), wo), hF = add(add(g.armF.hand, fdF, 1.6 / flF), wo), R2 = (q) => q.map(rnd);
  const kn = add(add(wk, nf, -5.6), nu, 1.2); kn[0] -= p.tie || 0;   // (tie: standing square, the tails are tied this much further out, or his shoulder hides where they start)
  // sh: how far his body has gone forward, at the height of his shoulder (the hurt box goes with it: hbox in src/player.js). His near
  // shoulder itself will not do: it swings ahead of him or behind whenever his chest turns, and he has not moved
  F.anchors = { scarf: R2([kn[0], kn[1]]), hand: p.bowFar ? hF : hN, sh: R2([(g.neck[0] + g.hip[0]) / 2 - 1, g.armN.sh[1]]), eye: HM.eye ? [hx + HM.eye[0], hy + HM.eye[1]] : null, head: hk, handF: p.bowFar ? hN : hF };
  F.g3 = g; F.hat = [hx, hy]; return F;
}
// what is done to the pixels once the forms are down: lines where one part passes in front of another, stray pixels
// taken into the cluster they stand in, and the moon along his back
function finishPixels(im, grp, dep, F, p) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d), at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? y * w + x : -1);
  if (!p.air) for (let y = F.oy; y < h; y++) for (let x = 0; x < w; x++) { im.d[y * w + x] = 0; src[y * w + x] = 0; }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i] || grp[i] === G.head) continue;
    let line = false; for (const [dx, dy, lit] of [[1, 0, 0], [0, -1, 0], [-1, 0, 1], [0, 1, 1]]) { const k = i + dy * w + dx; if (!src[k] || grp[k] === grp[i] && dep[k] - dep[i] < 3.5) continue; if (dep[k] - dep[i] < 0.9) continue; if (!lit || (COSET.has(src[i]) && COSET.has(src[k]) && Math.abs(COI.get(src[i]) - COI.get(src[k])) < 1)) { line = true; break; } }
    if (line) im.d[i] = DARK.get(src[i]) ?? src[i]; }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = s[i]; if (!c || grp[i] === G.head || grp[i] === G.handN || grp[i] === G.handF || GD.includes(c)) continue; const nb = [s[i - 1], s[i + 1], s[i - w], s[i + w]]; if (nb.includes(c)) continue;
      const di = [s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].filter((q) => q === c).length; if (di > 1) continue; const same = nb.filter((q) => q); if (same.length < 2) { if (same.length === 1 && !di) { im.d[i] = 0; F.cloth[i] = 0; } continue; } const best = same.sort((a, b) => same.filter((q) => q === b).length - same.filter((q) => q === a).length)[0]; im.d[i] = best; } }
  // crumbs: a spot of one or two pixels inside a piece takes the colour round it; a scrap of gold hem that shows by itself goes dark
  const seen = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = im.d[i]; if (!c || seen[i] || grp[i] === G.head || grp[i] === G.handN || grp[i] === G.handF) continue;
    const gold = GD.includes(c), st = [i], cl = []; seen[i] = 1; while (st.length) { const q = st.pop(); cl.push(q); for (const d of gold ? [1, -1, w, -w, w + 1, w - 1, -w + 1, -w - 1] : [1, -1, w, -w]) { const k = q + d; if (!seen[k] && im.d[k] && (gold ? GD.includes(im.d[k]) : im.d[k] === c)) { seen[k] = 1; st.push(k); } } }
    if (gold ? cl.length > 3 || grp[i] !== G.tail : cl.length > 2) continue;
    if (gold) { for (const q of cl) im.d[q] = CO[0]; continue; }
    const n = new Map(); for (const q of cl) for (const d of [1, -1, w, -w]) { const k = q + d; if (im.d[k] && im.d[k] !== c && grp[k] === grp[i] && !GD.includes(im.d[k])) n.set(im.d[k], (n.get(im.d[k]) || 0) + 1); }
    if (n.size) { const b = [...n].sort((a, z) => z[1] - a[1])[0][0]; for (const q of cl) im.d[q] = b; } }
  // `armEdge`: his near arm over his own spread coat, teal on teal: a line round it below and behind, and its shade on the cloth past that
  if (p.armEdge) { const s0 = Uint32Array.from(im.d), arm = (i) => (grp[i] === G.armN || grp[i] === G.handN) && s0[i], back = (i) => grp[i] === G.tail && COSET.has(s0[i]), one = new Set();
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (back(i) && (arm(i - w) || arm(i + 1) || arm(i + w) || arm(i - 1))) one.add(i); }
    for (const i of one) { im.d[i] = CO[0]; for (const k of [i + w, i + w - 1, i - 1]) if (back(k) && !one.has(k) && COI.get(s0[k]) > 1) im.d[k] = CO[1]; } }
  // the moon behind him: a hard cold rim where his back and shoulders meet the dark, two pixels together or none
  const s = Uint32Array.from(im.d), rim = new Uint8Array(w * h), up = (i) => !s[i - w], bk = (i) => !s[i - 1];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!COSET.has(s[i])) continue; const gr = grp[i]; if (gr === G.trunk || gr === G.armN || gr === G.collar || gr === G.cape) { if (up(i) || (bk(i) && (up(i - 1 + 1) || !s[i - w - 1]))) rim[i] = 1; } }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (rim[i] && (rim[i - 1] || rim[i + 1] || rim[i - w] || rim[i + w] || rim[i - w + 1] || rim[i + w - 1])) im.d[i] = s[i] === CO[0] ? CO[3] : ST[2]; }
}
