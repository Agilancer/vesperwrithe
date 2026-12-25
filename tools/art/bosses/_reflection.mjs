// The Reflection, the first of his two bodies: Lord Straker as a broken glass has him. His own bones, his own cloth and his own head (tools/art/straker/),
// but he is made of looking glass, and it is cracked right through: every piece of it lies a little out of true with the next and has a light of its own.
// Only his scarf has kept its colour, and it hangs the wrong way (src/bosses/mirrors.js). Skipped by tools/bake_packs.mjs. Faces right, feet on y = 0.
import { Img, clamp, lerp, grid } from '../px.mjs';
import { Frame, add, sub, len } from '../rig.mjs';
import { HERO, BOSSES_3 as B, INK } from '../palette.mjs';
import { Vol, m3 } from '../straker/raster.mjs';
import { TH, KN, phi, drop, hang } from '../straker/cloth.mjs';
import { solve, TORSO, HEADZ, WRAPZ } from '../straker/figure.mjs';
import { HEADS, headFor, handImg } from '../straker/heads.mjs';
import { ANGLES } from '../straker/moves.mjs';
import { crack, smear } from './_figure.mjs';
const { round: rnd, floor, abs, hypot, max, min } = Math, rad = Math.PI / 180;

// ---------------------------------------------------------------- what he is made of
export const GL = B.mirror, SC = HERO.scarf, EYE = B.shadeEye;   // the glass, dark to bright: 0 its edge, 1 2 deep in it, 3 4 what it shows, 5 6 the light on it
const LT = [0.5, -0.66, 0.56], lum = (q) => q.nx * LT[0] + q.ny * LT[1] + q.nz * LT[2];
// a piece of glass is flat: its light is taken where its middle lies, not where the pixel is. u, w: where on the skin (px); v: the light there
const band = (x, y) => { const d = (((x - y * 0.62) % 27) + 27) % 27; return d < 3.2 ? 2 : d < 4.4 ? 0 : d < 6 ? 1 : 0; };   // the sheen: two bars of it, leaning, as on every glass in the gallery
export function glass(u, w, v, size, seed, x, y, o = {}) {
  const [d, id] = crack(u * 0.7, w, size, seed), e = o.edge ?? 0.4, hot = id > 0.78; if (d < e) return GL[hot && v > 0 ? 6 : 0];
  const t = (o.base ?? 2.2) + v * (o.k ?? 1.9) + (id - 0.5) * (o.vary ?? 1.3) + band(x, y) * (o.band ?? 1);
  return GL[clamp(floor(t), 1, o.top ?? 6)];
}
const G = { tail: 1, trunk: 2, armN: 3, armF: 4, legN: 5, legF: 6, bootN: 7, bootF: 8, head: 9, scarf: 10, collar: 11, handN: 13, handF: 14, blade: 16 };

// his head, pixel for pixel Straker's, in glass: the skin pale, the hair the night behind it, the eyes lit
const HPX = { 1: GL[0], 2: GL[1], 3: GL[2], 4: GL[3], 5: GL[4], x: GL[1], y: GL[2], z: GL[3], a: GL[2], s: GL[3], m: GL[4], l: GL[5], L: GL[6], U: GL[2], u: GL[3], v: GL[4], t: SC[2] };
export const FACES = {
  n: { w: EYE[2], e: EYE[1], N: GL[5], M: GL[2] }, blink: { w: GL[3], e: GL[2], N: GL[5], M: GL[2] }, atk: { w: EYE[1], e: EYE[2], N: GL[2], M: GL[6] },
  hurt: { w: GL[2], e: GL[2], N: GL[1], M: GL[0] }, dead: { w: GL[3], e: GL[2], N: GL[5], M: GL[2] }, smile: { w: EYE[2], e: EYE[1], N: GL[2], M: GL[2] },
};
export const HEAD = {}; for (const k of Object.keys(HEADS)) { const rows = HEADS[k].px.split('\n').map((r) => r.trim()).filter(Boolean); HEAD[k] = {}; for (const [f, m] of Object.entries(FACES)) HEAD[k][f] = grid(rows, { ...HPX, ...m }); }
const HANDC = (() => { const M = new Map(); HERO.glove.forEach((c, i) => M.set(c, GL[[1, 3, 4, 6][i]])); return M; })();
const recol = (im, M) => { const o = new Img(im.w, im.h); for (let i = 0; i < im.d.length; i++) if (im.d[i] >>> 24) o.d[i] = M.get(im.d[i]) ?? im.d[i]; return o; };

// ---------------------------------------------------------------- the parts of him
function leg(V, g, L, far) {
  const z = far ? g.zF : g.zN, D = far ? -0.9 : 0, sd = far ? 40 : 20, root = [...L.root, L.z], knee = [...L.knee, z], shin = sub(L.ankle, L.knee), sl = len(shin) || 1, u = [shin[0] / sl, shin[1] / sl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
  V.tube([root, m3(root, knee, 0.5), knee], [3.9, 3.5, 2.7], (q) => glass(q.u, q.s * 5, lum(q), 10, sd, q.x, q.y, { base: 1.5 + D * 0.6, k: 1, vary: 1, band: far ? 0 : 0.5, top: 4 }), far ? G.legF : G.legN);
  const at = (t, b = 0) => [lerp(L.knee[0], L.ankle[0], t) + n[0] * bk * b, lerp(L.knee[1], L.ankle[1], t) + n[1] * bk * b, z], gr = far ? G.bootF : G.bootN;
  V.tube([at(0.1), at(0.36, 0.7), at(0.74, 0.2), at(1.02)], [2.7, 2.95, 2.15, 2.0], (q) => { const f = -q.s * bk; if (q.q > 0.8 && q.q < 0.9) return GL[0]; return f > 0.26 && f < 0.62 && q.q > 0.08 && q.q < 0.74 ? GL[far ? 4 : 6] : GL[clamp(floor(1.5 + lum(q) * 1.6 + D * 0.7), 1, 4)]; }, gr);
  V.tube([at(-0.02), at(0.13)], [3.35, 3.0], (q) => GL[q.q > 0.72 ? 0 : clamp(floor(2.6 + lum(q) * 2.4 + D), 1, 6)], gr, { flat0: true, flat1: true });
  const a = L.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => [L.ankle[0] + fa[0] * x + fb[0] * y, L.ankle[1] + fa[1] * x + fb[1] * y];
  V.poly([Q(-2.5, -1.6), Q(1.9, -1.8), Q(4, -0.2), Q(7, 1.35), Q(7.3, 2.95), Q(-2.9, 2.95)], z + 2.2, (x, y) => { const w = [x - L.ankle[0], y - L.ankle[1]], lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; return GL[ly > 2.05 ? 0 : lx > 1.4 && ly < 1.1 + (lx - 1.4) * 0.12 ? (far ? 3 : 5) : far ? 1 : 2]; }, gr);
}
function arm(V, g, A, far, shape, front, up) {
  const z0 = A.z, d = sub(A.hand, A.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], zs = far ? (front ? [z0 + 3, 7.5, 9.5] : [z0, z0 - 0.6, z0 + 1]) : [z0, z0 + 2.6, z0 + 2.8], sh = [...A.sh, zs[0]], el = [...A.el, zs[1]], gr = far ? G.armF : G.armN, D = far && !front ? -0.8 : 0.1, sd = far ? 61 : 60;
  V.tube([sh, m3(sh, el, 0.42), el], [3.5, 3.05, 2.4], (q) => glass(q.u, q.s * 4, lum(q), 10, sd, q.x, q.y, { base: 2.1 + D, k: 1.8, vary: 1.1 }), gr);
  const cu = sub(A.el, A.sh), cl = len(cu) || 1, ce = [A.sh[0] + cu[0] / cl * 6.2, A.sh[1] + cu[1] / cl * 6.2, lerp(zs[0], zs[1], 0.66) + 0.5], cs = [A.sh[0], A.sh[1] - 0.2, zs[0] + 0.3];
  V.tube([cs, ce], [4.0, 4.35], (q) => (q.q > 0.84 ? GL[far && !front ? 4 : 6] : q.q > 0.72 ? GL[1] : glass(q.u, q.s * 4.4, lum(q), 11, sd + 2, q.x, q.y, { base: 2.6 + D, k: 2, vary: 1.2 })), gr, { flat1: true });
  const wr = [A.hand[0] - u[0] * 1.4, A.hand[1] - u[1] * 1.4, zs[2]];
  V.tube([el, wr], [2.4, 2.05], (q) => glass(q.u + 30, q.s * 3, lum(q), 10, sd, q.x, q.y, { base: 2.2 + D, k: 1.8, vary: 1.1 }), gr);
  const c0 = [A.hand[0] - u[0] * 4.6, A.hand[1] - u[1] * 4.6, zs[2] + 0.2], c1 = [A.hand[0] - u[0] * 0.5, A.hand[1] - u[1] * 0.5, zs[2] + 0.2];
  V.tube([c0, c1], [2.95, 2.6], (q) => GL[q.q < 0.27 ? (far ? 4 : 6) : clamp(floor(2.6 + D + lum(q) * 2), 1, 5)], gr, { flat0: true, flat1: true });
  V.tube([c1, [A.hand[0] + u[0] * 0.5, A.hand[1] + u[1] * 0.5, zs[2]]], [2, 1.9], () => GL[far ? 3 : 6], gr, { flat0: true, flat1: true });
  const k = shape === 'open' || shape === 'splay' ? 2 : 1.6, hi = recol(handImg(shape, up ? 0.01 : u[0], up ? -1 : u[1], far && !front), HANDC); V.sprite(hi, A.hand[0] + (up ? 0.6 : u[0] * k) - hi.w / 2, A.hand[1] + (up ? -k : u[1] * k) - hi.h / 2, zs[2] + 1.5, far ? G.handF : G.handN);
}
// the skirts of the coat: the glass is in long splinters there, all running down it, and the light inside it is colder
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)); };
function skirts(V, N) {
  const SU = 3, half = [N.slice(0, TH / 2), N.slice(TH / 2)]; if ((N.sew ?? 2) > 2) half.push([N[TH / 2 - 1], N[TH / 2]]);
  half.forEach((H, side) => { const m = H.length, J = (m - 1) * SU + 1, K = (KN - 1) * SU + 1, KM = side > 1 ? N.sew * SU + 1 : K, rows = [], pick = (A, i) => A[clamp(i, 0, A.length - 1)];
    const cols = H.map((th) => Array.from({ length: K }, (_, k) => { const i = min(KN - 2, floor(k / SU)); return cr(pick(th, i - 1), pick(th, i), pick(th, i + 1), pick(th, i + 2), k / SU - i); }));
    for (let k = 0; k < KM; k++) rows.push(Array.from({ length: J }, (_, j) => { const i = min(m - 2, floor(j / SU)); return cr(pick(cols, i - 1)[k], pick(cols, i)[k], pick(cols, i + 1)[k], pick(cols, i + 2)[k], j / SU - i); }));
    const jOf = (j) => j / SU + (side > 1 ? TH / 2 - 1 : side * (TH / 2));
    V.mesh(rows, (q) => { const jj = jOf(q.j), a = phi(jj), t = q.i / (K - 1), L = drop(jj), end = (1 - t) * L;
      if (q.back) return end < 1.1 ? GL[4] : GL[clamp(floor(1.3 + lum(q) * 1.1), 1, 2)];
      if (end < 1.3) return GL[a > 0 ? 6 : 4]; if (end < 2.4) return GL[a > 0 ? 3 : 1];
      const e = side > 1 ? 9 : side ? (J - 1 - q.j) / SU : q.j / SU; if (e < 0.34 && t > 0.04) return GL[6];
      return glass(t * L * 0.52 + 50, jj * 4.6, lum(q), 13, 31, q.x, q.y, { base: 2.1, k: 2, vary: 1.5 }); }, G.tail); });
}
const RINGS = [[-2, 4.6, 6.3], [1, 4.7, 6.5], [3.4, 4.3, 6.1], [5.4, 4.2, 5.9], [8, 4.6, 6.5], [11, 5.1, 7.2], [13.4, 5.0, 8.1], [15.4, 4.6, 8.0], [16.7, 3.9, 6.4], [17.6, 3.1, 4.2], [18.2, 2.4, 2.8]], NC = 32, CAPE = 10.6;
function trunk(V, g, p) {
  const br = p.br || 0, rows = [], arc = [];
  for (const [u, a, b] of RINGS) { const y = lerp(g.yawP, g.yaw, clamp((u - 2) / 9)), ch = u > 7 && u < 15 ? br * 0.45 : 0, row = [], s = [0];
    for (let j = 0; j <= NC; j++) { const th = (j / NC) * 2 * Math.PI - Math.PI, ct = Math.cos(th), st = Math.sin(th), f = Math.sign(ct) * abs(ct) ** 0.8 * (a + ch), r = Math.sign(st) * abs(st) ** 0.8 * b; row.push(g.at(u, f, r, y)); if (j) { const q = row[j - 1], w = row[j]; s.push(s[j - 1] + hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2])); } }
    rows.push(row); arc.push(s.map((v) => v - s[NC / 2])); }
  V.mesh(rows, (q) => { const i = clamp(floor(q.i), 0, RINGS.length - 2), t = q.i - i, u = lerp(RINGS[i][0], RINGS[i + 1][0], t), j = clamp(floor(q.j), 0, NC - 1), k = q.j - j, s = lerp(lerp(arc[i][j], arc[i][j + 1], k), lerp(arc[i + 1][j], arc[i + 1][j + 1], k), t), full = lerp(arc[i][NC], arc[i + 1][NC], t), as = abs(s), v = lum(q);
    if (u >= 3 && u < 5.3) return as < 1.5 ? GL[6] : GL[clamp(floor(1 + v * 1.4), 0, 2)];   // the belt, and its buckle
    if (u > 5.3) { const op = u < 8 ? 0.9 : lerp(0.9, 4.3, clamp((u - 8) / 8)), lp = u < 7 ? 0 : u < 13.6 ? lerp(0.6, 3.1, (u - 7) / 6.6) : lerp(3.1, 1.6, (u - 13.6) / 3);
      if (as < op) return u > 17 ? SC[1] : u > 13 && as < op - 1.3 ? GL[v > 0.8 ? 6 : 5] : as < 0.55 && (u * 0.42) % 1 < 0.42 ? GL[5] : GL[v > 0.5 ? 2 : 1];
      if (as < op + lp) return as > op + lp - 0.8 ? GL[1] : GL[clamp(floor(3 + v * 2.6), 3, 6)]; if (as < op + lp + 0.9 && lp > 0.8) return GL[0]; }
    if (u > CAPE - 1 && u < CAPE + 1.05) return GL[u < CAPE ? 0 : v > 0.3 ? 6 : 4]; if (as > full / 2 - 0.55 && u > 5.3 && u < CAPE) return GL[0];
    return glass(u * 1.1 + 9, s, v, u > CAPE ? 11 : 12, 12, q.x, q.y, { base: 2.2, k: 2, vary: 1.4 }); }, G.trunk);
}
function neck(V, g) {
  V.tube([[...add(g.neck, g.up, -1), 0.4], [...add(add(g.neck, g.up, 4), g.fr, 0.8), 0.4]], [2.6, 2.5], (q) => SC[lum(q) > 0.5 ? 1 : 0], G.scarf);
  const rows = [[TORSO - 1.2, 3.7, 4.1, 0], [TORSO + 1.4, 3.9, 4.4, -0.3], [TORSO + 3, 4.6, 5, -0.9]].map(([u, a, b, o]) => Array.from({ length: 21 }, (_, j) => { const th = (122 - j * 12.2) * rad; return g.at(u - (abs(j - 10) > 7 ? (abs(j - 10) - 7) * 0.5 : 0), -Math.cos(th) * a + o, Math.sin(th) * b); }));
  V.mesh(rows, (q) => (q.back ? GL[1] : GL[q.i > 1.72 ? 6 : clamp(floor(2.4 + lum(q) * 2), 2, 4)]), G.collar);
}
function wrap(V, nk, u, f) {
  const R = 11, x0 = floor(nk[0]) - R, y0 = floor(nk[1]) - R, im = new Img(R * 2, R * 2);
  for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) { const w = [x0 + x + 0.5 - nk[0], y0 + y + 0.5 - nk[1]], a = w[0] * u[0] + w[1] * u[1], v = w[0] * f[0] + w[1] * f[1]; if (v < -5.6 || v > 5.6) continue;
    let top = 2.9 - 0.13 * (v + 4), bot = -1.3 - 0.13 * (v + 4); if (v < -4) { const k = (-4 - v) * 0.9; top -= k; bot += k; } if (v > 4.2) { const k = (v - 4.2) * 1.1; top -= k; bot += k * 0.6; } if (a > top || a < bot) continue; const t = (a - bot) / (top - bot); im.px(x, y, SC[t > 0.7 ? 4 : t < 0.3 ? 1 : 3]); }
  V.sprite(im, x0, y0, WRAPZ, G.scarf);
}
// his sabre, one long splinter of the glass he came out of: a wrapped end to hold, no guard, an edge that is all light. h the hand, a its angle (an index)
export const REACH = 39;
export function sabre(V, h, ai, z) {
  const u = ANGLES[ai].u, n = [u[1], -u[0]], Q = (a, b) => [h[0] + u[0] * a + n[0] * b, h[1] + u[1] * a + n[1] * b];
  V.poly([Q(-5.4, -1.1), Q(-4.6, 1.5), Q(3, 1.6), Q(3, -1.6)], z, (x, y) => { const a = (x - h[0]) * u[0] + (y - h[1]) * u[1]; return SC[floor((a + 9) / 1.7) & 1 ? 1 : 3]; }, G.blade);
  V.poly([Q(2.4, -2.1), Q(2.8, 2.5), Q(13, 3), Q(26, 2.2), Q(36, 0.9), Q(REACH + 3, -1), Q(27, -1.7), Q(12, -1.9)], z - 0.2, (x, y) => { const a = (x - h[0]) * u[0] + (y - h[1]) * u[1], b = (x - h[0]) * n[0] + (y - h[1]) * n[1]; return GL[b < -0.5 ? 6 : a < 4 ? 2 : (a > 11 && a < 15) || (a > 25 && a < 27) ? 6 : b > 1.2 ? 3 : 4]; }, G.blade);
  V.poly([Q(-2.6, -2.2), Q(-2.6, 1.8), Q(-1.6, 2.6), Q(2, 2.6), Q(2.8, 1.6), Q(2.8, -2)], z + 0.3, (x, y) => { const a = (x - h[0]) * u[0] + (y - h[1]) * u[1], b = (x - h[0]) * n[0] + (y - h[1]) * n[1]; return GL[b < -1.4 ? 2 : b > 1.4 ? 5 : a > 1.5 ? 5 : floor((a + 6) / 1.5) & 1 ? 4 : 3]; }, G.blade);   // his fist round it
  return Q(REACH + 3, -1);
}

// ---------------------------------------------------------------- the picture
const VOLS = new Map(), vol = (w, h, ox, oy) => { const k = w + 'x' + h; let v = VOLS.get(k); if (!v) VOLS.set(k, (v = new Vol(w, h, ox, oy))); v.ox = ox; v.oy = oy; return v.clear(); };
const n2 = (q) => { const l = hypot(q[0], q[1]) || 1; return [q[0] / l, q[1] / l]; };
export const W = 208, H = 176, OX = 100, OY = 144;
export function draw(p, o = {}) {
  const V = vol(W, H, OX, OY), F = new Frame(W, H, OX, OY), g = solve(p), cloth = p.cloth || hang([{ ...p, g, d: 1 }], false, { pre: p.cw ?? 0 })[0];
  skirts(V, cloth); leg(V, g, g.legF, true); leg(V, g, g.legN, false); trunk(V, g, p);
  const cross = !p.afBack && (!!p.afFront || !!p.both); arm(V, g, g.armF, true, p.handF || 'open', cross, p.flat); arm(V, g, g.armN, false, o.sword === 0 ? p.handN || 'open' : 'grip'); neck(V, g);
  const hk = p.headK || headFor(p.ha ?? p.lean * 0.6 + (p.hd || 0)), HM = HEADS[hk], him = HEAD[hk][p.face || 'n'], bend = max(0, p.lean), nu = hk === 'lie' ? g.up : n2([g.up[0] * 0.55, g.up[1] * 0.55 - 0.45]), nf = [-nu[1], nu[0]], nb = [g.neck[0] - bend * 0.045, g.neck[1] - bend * 0.05], hb = add(add(nb, nu, 3.1), nf, 0.7), hx = rnd(hb[0] - HM.pivot[0]), hy = rnd(hb[1] - HM.pivot[1] + (p.hy || 0));
  V.sprite(him, hx, hy, p.headUp ? 40 : HEADZ, G.head, null, 0, hk === 'lie' ? 99 : him.h - 1);
  const wk = add(add(hb, nu, -2.9), nf, -0.6), wu = hk === 'lie' ? nu : n2([nu[0] * 0.6, nu[1] * 0.6 - 0.4]); wrap(V, wk, wu, [-wu[1], wu[0]]);
  const fd = sub(g.armN.hand, g.armN.el), fl = len(fd) || 1, hN = add(add(g.armN.hand, fd, 1.6 / fl), p.wo || [0, 0]); let tip = null;
  if (o.sword !== 0) tip = sabre(V, hN, p.wi ?? 0, p.swordBack ? -30 : g.armN.z + 5);
  const R = V.resolve(), im = R.img; F.img = im; finish(im, R.grp, R.dep, p); F.finish({ selout: false });
  const kn = add(add(wk, nf, -5.6), nu, 1.2); kn[0] -= p.tie || 0;
  return { L: im, sc: kn.map(rnd), hand: hN.map(rnd), tip: tip && tip.map(rnd), eye: HM.eye ? [hx + HM.eye[0], hy + HM.eye[1]] : null, g };
}
// a line where one part passes before another, stray pixels given back to the piece they are in, and the light along the top of him
function finish(im, grp, dep, p) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d), IDX = new Map(GL.map((c, i) => [c, i])), SKIP = (g) => g === G.head || g === G.handN || g === G.handF || g === G.blade;
  if (!p.air) for (let y = OY; y < h; y++) for (let x = 0; x < w; x++) { im.d[y * w + x] = 0; src[y * w + x] = 0; }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i] || grp[i] === G.head || grp[i] === G.blade) continue;
    for (const k of [i + 1, i - w, i - 1, i + w]) if (src[k] && grp[k] !== grp[i] && dep[k] - dep[i] > 0.9) { im.d[i] = grp[i] === G.scarf ? SC[0] : GL[0]; break; } }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = s[i]; if (!c || SKIP(grp[i])) continue; const nb = [s[i - 1], s[i + 1], s[i - w], s[i + w]]; if (nb.includes(c)) continue; const di = [s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].filter((q) => q === c).length; if (di) continue;
      const same = nb.filter((q) => q); if (same.length < 2) { if (!same.length) im.d[i] = 0; continue; } im.d[i] = same.sort((a, b) => same.filter((q) => q === b).length - same.filter((q) => q === a).length)[0]; } }
  const s = Uint32Array.from(im.d); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, k = IDX.get(s[i]); if (k === undefined || SKIP(grp[i]) || s[i - w] || !(s[i - 1] || s[i + 1])) continue; if (/^(2|3|4|11)$/.test(String(grp[i]))) im.d[i] = GL[k < 3 ? 4 : min(6, k + 1)]; }
}
export { INK };
export const DIM = new Map([...GL.map((c, i) => [c, GL[[0, 0, 0, 1, 2, 3, 4][i]]]), ...SC.map((c, i) => [c, SC[max(0, i - 2)]])]);   // as he is inside a glass: two steps down, but for his eyes
export function paint(p) {
  const r = draw(p, p.bare ? { sword: 0 } : {}), L = r.L; if (p.sm) { smear(L, p.sm.p.map(([x, y]) => [x, -y]), [GL[4], GL[5], GL[6]], OX, OY, p.sm.r); if (!p.air) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; }
  if (p.late) outline(L); if (p.dim) for (let i = 0; i < L.d.length; i++) { const c = DIM.get(L.d[i]); if (c) L.d[i] = c; }
  return { layers: { body: L }, at: { sc: r.sc, hand: r.hand, tip: r.tip, eye: r.eye } };
}
// what a glass keeps of him when he has gone by: his outline, and the light that lay across him
function outline(L) {
  const s = Uint32Array.from(L.d), on = (k) => s[k] !== 0; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!on(k)) continue; const out = !on(k - 1) || !on(k + 1) || !on(k - W) || !on(k + W), in1 = !out && (!on(k - 2) || !on(k + 2) || !on(k - 2 * W) || !on(k + 2 * W)), q = (((x + (y >> 1) * 2) % 34) + 34) % 34; L.d[k] = out ? GL[on(k - W) && on(k - 1) ? 5 : 6] : in1 ? GL[1] : s[k] === GL[0] ? GL[3] : s[k] === EYE[2] || s[k] === EYE[1] ? s[k] : q < 2 ? GL[3] : 0; }
}
