// The knights' body (21 December 2026, begun again on the skeleton Lord Straker was remade with): a pose solved into bones
// in three dimensions, and a suit of plate built on them as solid forms. His arms pass before or behind him because they
// ARE before or behind him; a shield is a curved board on a forearm; a swing turns the chest. See vol.mjs (how forms
// become pixels), cloth.mjs (capes, tabards, plumes, chains), helms.mjs and arms.mjs (what he wears and carries).
import { Img, C, clamp, lerp } from '../../px.mjs';
import { Frame, dir, blend } from '../../rig.mjs';
import * as PAL from '../../palette.mjs';
import { Forge, V3, lum, eyed, step, ik3 } from './vol.mjs';
import { veeAt } from '../../heraldry.mjs';
import { hang, sheet, strand } from './cloth.mjs';

const { add, sub, mix, unit, cross, len, dot } = V3, rad = Math.PI / 180, rnd = Math.round;
export { V3, lum, eyed, step, clamp, lerp, C, PAL, dir, blend, hang, sheet, strand };
export const INK = C('#140d1f');
// Straker is ten pixels of head on sixty-five of man. A knight of his size stands on the same bones, squarer in the
// shoulder by the plate: k makes a bigger man of him, B changes his build (long shanks, a deep chest), never a bitmap.
const MAN = { T: 17.6, UA: 10, FA: 9.8, TH: 16.6, SH: 16, ANK: 3, SHR: 8.6, SHU: 14.9, HR: 3.3, STZ: 4.3 };

// ------------------------------------------------------------------------------------------------ light on steel
// One light, upper front; bands, not gradients, and a dark core with the floor's bounce under it: polish.
export const metal = (M, n, d = 0) => { const v = lum(n); let i = step(v, [-0.02, 0.32, 0.6, 0.8, 0.925, 0.985]); if (i < 2 && n[1] > 0.35) i = Math.max(i, n[0] < -0.2 ? 2 : 1); return M[clamp(i + d, 0, M.length - 1)]; };
export const matte = (R, n, d = 0) => R[clamp(step(lum(n), [0.05, 0.5, 0.86]) + 1 + d, 0, R.length - 1)];
export const nq = (q) => [q.nx, q.ny, q.nz];
// every master tone's own ramp, so a line where one part passes another is that part's own dark
const TONE = new Map(); (function walk(o) { if (Array.isArray(o)) { if (o.length > 2 && o.every((v) => typeof v === 'number')) o.forEach((c, i) => { if (!TONE.has(c)) TONE.set(c, [o, i]); }); return; } if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k]); })({ ...PAL });
export const MASTER = new Set([0, ...TONE.keys()]);
// a master tone moved along its own ramp (+ lighter), and where on it it stands
export const shiftTone = (c, d) => { const t = TONE.get(c); return t ? t[0][clamp(t[1] + d, 0, t[0].length - 1)] : c; };
const darkOf = (c, d = 2) => { const t = TONE.get(c); return t ? t[0][Math.max(0, t[1] - d)] : c; };

// ------------------------------------------------------------------------------------------------ the skeleton
// A pose, in a man's pixels (feet at y = 0, x ahead, heights up; k grows them): hip [x, h] (standing: 34), lean, curl (the
// chest bent further), yaw (the chest turned to the eye: 0 in profile, 90 square on, < 0 his back), yawP (the hips'),
// hn / hf hand targets [x, h, z], pn / pf the way each elbow stands out [x, y, z], both (the far hand on the near hand's
// weapon, that far along it), w the weapon's angle (0 down, 90 ahead, 180 up), wz (its point turned to the eye, deg), wr
// (its edge rolled about it), fn / ff near and far foot [x, h, pitch], ha / hyaw the head's nod and turn, sy / syF the
// shoulders' lift, sq (the spine sunk, 0..), air, eye (0 steady, 1 flared, 2 and 3 failing, 4 out).
export function solver(cfg) {
  const k = cfg.k || 1, B = Object.fromEntries(Object.entries({ ...MAN, ...(cfg.B || {}) }).map(([n, v]) => [n, v * k]));
  const grow = (a) => a && [a[0] * k, a[1] * k, ...(a.length > 2 ? [a[2] * k] : [])];
  function solve(p) {
    const loom = p.loom ?? cfg.loom ?? 0; if (loom && !p._l) p = { ...p, _l: 1, lean: p.lean + loom * 0.45, curl: (p.curl || 0) + loom * 0.75, sy: (p.sy || 0) + loom * 0.09, syF: (p.syF || 0) + loom * 0.09, hip: [p.hip[0] - loom * 0.1, p.hip[1] - loom * 0.05] };
    const hip = [rnd(p.hip[0] * k), -rnd(p.hip[1] * k)], T = B.T * (1 - (p.sq || 0)), yaw = p.yaw ?? 32, yawP = p.yawP ?? yaw * 0.55, N = 24, pt = [hip], an = [p.lean];
    for (let i = 1; i <= N; i++) { const a = p.lean + (p.curl || 0) * clamp((i / N - 0.2) / 0.55), u = dir(180 - a); an.push(a); pt.push([pt[i - 1][0] + (u[0] * T) / N, pt[i - 1][1] + (u[1] * T) / N]); }
    const spine = (u) => { const t = (u / T) * N, i = clamp(Math.floor(t), 0, N), up = dir(180 - an[i]), q = pt[i], r = ((t - i) * T) / N; return { q: [q[0] + up[0] * r, q[1] + up[1] * r], up, fr: [-up[1], up[0]] }; };
    // a point of the body: u up the spine (a man's px), f ahead of it, r to his right (the near side), turned by a yaw
    const at = (u, f = 0, r = 0, y = yaw) => { const s = spine(u * k * (1 - (p.sq || 0))), c = Math.cos(y * rad), n = Math.sin(y * rad), h = (f * c - r * n) * k; return [s.q[0] + s.fr[0] * h, s.q[1] + s.fr[1] * h, (f * n + r * c) * k]; };
    const way = (u, f, r, y = yaw) => { const s = spine(u * k), c = Math.cos(y * rad), n = Math.sin(y * rad), h = f * c - r * n; return [s.fr[0] * h, s.fr[1] * h, f * n + r * c]; };
    const upAt = (u) => { const s = spine(u * k).up; return [s[0], s[1], 0]; };
    const m = B.SHU / k, sN = at(m + (p.sy || 0), 0, B.SHR / k), sF = at(m + (p.syF || 0), 0, -B.SHR / k);
    const w = (p.w ?? 90) * rad, wz = (p.wz || 0) * rad, U = [Math.sin(w) * Math.cos(wz), Math.cos(w) * Math.cos(wz), Math.sin(wz)];
    const arm = (sh, tgt, pole, far) => {
      const d = sub(tgt, sh), over = len(d) - (B.UA + B.FA - 0.3); if (over > 0) sh = add(sh, unit(d), Math.min(3.4 * k, over));      // reaching past its length it takes the shoulder with it
      const lift = clamp((sh[1] - tgt[1]) / (12 * k), 0, 1), po = pole ? pole : mix(far ? [-0.35, 0.9, -0.35] : [-0.6, 0.75, 0.45], [0.55, 0.1, far ? -0.5 : 0.75], lift);
      const r = ik3(sh, tgt, B.UA, B.FA, po); return { sh, el: r.mid, hand: r.end };
    };
    const tN = p.hn || [8, 30], hn = [tN[0] * k, -tN[1] * k, (tN[2] ?? 8) * k], armN = arm(sN, hn, p.pn, false);
    let hf; if (p.both !== undefined) hf = add(armN.hand, U, p.both * k); else { const t = p.hf || [6, 30]; hf = [t[0] * k, -t[1] * k, (t[2] ?? -7) * k]; }
    const armF = arm(sF, hf, p.pf, true);
    const leg = (r, f, z) => { const root = at(0, 0, r, yawP), pitch = f[2] || 0, s = Math.sin(pitch * rad), c = Math.cos(pitch * rad), need = p.air ? 0 : Math.max(0, Math.max(8 * s, -3 * s) * k * 0.95), an_ = [f[0] * k, -(f[1] * k + B.ANK) - need * (f[1] ? 0.35 : 1), z];
      const q = ik3(root, an_, B.TH, B.SH, [1, -0.15, z > 0 ? 0.25 : -0.12]); return { root, knee: q.mid, ankle: q.end, pitch, z }; };
    const legN = leg(B.HR / k, p.fn || [5, 0, 0], (p.fnz ?? B.STZ / k) * k), legF = leg(-B.HR / k, p.ff || [-6, 0, 0], -(p.ffz ?? B.STZ / k) * k), neck = at(B.T / k, 0, 0), mdl = at(9, 0, 0);
    const caps = [[legN.root, legN.knee, 4.6 * k], [legN.knee, legN.ankle, 3.9 * k], [legF.root, legF.knee, 4.6 * k], [legF.knee, legF.ankle, 3.9 * k], [at(1.5, 0, 3.4, yawP), at(1.5, 0, -3.4, yawP), 5 * k], [at(10, 0, 3), at(10, 0, -3), 6.6 * k]];
    return { p, k, B, hip, neck, mdl, at, way, upAt, spine, yaw, yawP, armN, armF, legN, legF, U, caps, trunkCaps: caps.slice(4) };
  }
  return { solve, B, k, grow };
}

// ------------------------------------------------------------------------------------------------ the forms
// Everything a suit is made of is drawn through this: V the forge, g the bones, s the suit, G(name) a part's own number.
export class Ctx {
  constructor(V, g, s, p) { this.V = V; this.g = g; this.s = s; this.p = p; this.k = g.k; this.ids = new Map(); this.soft = new Set(); this.M = s.M; this.T = s.trim; this.D = s.under; this.keep = new Set((s.oath || PAL.FOES_GARRISON.oath).slice(1)); }
  G(name) { let i = this.ids.get(name); if (!i) this.ids.set(name, (i = this.ids.size + 1)); return i; }
  // a ring of rows: pts(i, j) -> [x, y, z]
  // s.grand(ctx, part, shade, radii) -> shade: a second, finer hand on a great armour's plates, in the picture's own pixels
  // (tools/art/bosses/_panoply.mjs); a knight of a man's size has none
  rings(n, m, pts, shade, g, o) { if (this.s.grand) shade = this.s.grand(this, g, shade, null, n); this.V.mesh(Array.from({ length: n }, (_, i) => Array.from({ length: m + 1 }, (_, j) => pts(i, j))), shade, this.G(g), o); }
  tube(a, r, shade, g, o) { if (this.s.grand) shade = this.s.grand(this, g, shade, r); this.V.tube(a, r.map((v) => v * this.k), shade, this.G(g), o); }
}
// a plate round a bone, from a to b: rolled at its foot with trim, its ridge catching the light. o: d (steps darker), hem
// (its share that is roll), trim (ramp or null), ridge (s where the crease runs), lames [q...] (the joints cut across it)
const hsh = (a, b, c = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x); };
// what the years did to a plate: at (u, v) on it, in px. -> a colour, or 0
export const wear = (c, u, v, seed, n) => { const w = c.s.wear ?? 1; if (!w || lum(n) > 0.86) return 0; seed += c.s._seed ??= [...(c.s.id || 'x')].reduce((a, q) => (a * 31 + q.charCodeAt(0)) % 997, 7); const cu = Math.floor(u / 3.4), cv = Math.floor(v / 5.2), h = hsh(cu, cv, seed); if (h < 0.07 * w) { const fu = u / 3.4 - cu, fv = v / 5.2 - cv; if (Math.abs(fu - 0.3 - fv * 0.4) < 0.2) return c.M[0]; if (Math.abs(fu - 0.62 - fv * 0.4) < 0.13) return c.M[Math.min(5, c.M.length - 1)]; } if (h > 1 - 0.075 * w && c.s.rust !== null) { const R = c.s.rust || PAL.ZOMBIE.rust, fv = v / 5.2 - cv, fu = u / 3.4 - cu; if (fu > 0.15 && fu < 0.75 - fv * 0.3) return R[lum(n) > 0.62 ? 1 : 0]; } return 0; };
const plate = (c, o = {}) => (q) => { const M = o.M || c.M, d = -(o.d || 0); { const x = o.hem && q.q > 1 - o.hem ? 0 : wear(c, q.s * 5, q.u, 3 + (o.seed || 0) + (o.d ? 9 : 0), nq(q)); if (x) return x; }
  if (o.hem && q.q > 1 - o.hem) return o.trim ? o.trim[clamp(step(lum(nq(q)), [0.1, 0.5, 0.86]) + 1 + d, 0, o.trim.length - 1)] : metal(M, nq(q), 1 + d);
  if (o.cap && q.q < o.cap) return o.trim ? o.trim[clamp(step(lum(nq(q)), [0.1, 0.5, 0.86]) + 1 + d, 0, o.trim.length - 1)] : metal(M, nq(q), 1 + d);
  if (o.lames) for (const l of o.lames) { if (Math.abs(q.q - l) < (o.lw || 0.035)) return M[Math.max(0, 1 + d)]; if (q.q > l && q.q < l + (o.lw || 0.035) * 2.4) return metal(M, nq(q), 1 + d); }
  if (o.ridge !== undefined) { const e = q.s - o.ridge; if (Math.abs(e) < 0.16) return metal(M, nq(q), 2 + d); if (e * (o.rs || 1) > 0.16 && e * (o.rs || 1) < 0.5) return metal(M, nq(q), d - 1); }
  return metal(M, nq(q), d); };

export function leg(c, L, far) {
  if (c.s.bones) return bony(c, [L.root, L.knee, L.ankle], far, 'leg', L); if (c.s.hose) return hosed(c, L, far);
  const { V, k, s } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', z = L.z, T = s.trimLegs === false ? null : c.T, g = s.legG || 1;
  const gap = s.empty; const kd = unit(sub(L.ankle, L.knee)), td = unit(sub(L.knee, L.root)), fwd = unit(add(add([0, 0, 0], td), kd, -1));      // the way the knee stands out
  c.tube(gap ? [mix(L.root, L.knee, 0.3), mix(L.root, L.knee, 0.74)] : [L.root, mix(L.root, L.knee, 0.45), L.knee], gap ? [4.8 * g, 4.2 * g] : [5 * g, 4.7 * g, 3.5 * g], s.mailLegs ? (q) => mail(c.D, q, -d) : (q) => plate(c, { d: d + (q.q < 0.62 ? 1 : 0), ridge: q.q < 0.62 ? undefined : far ? -0.3 : -0.36, rs: 1, lames: [0.74] })(q), 'thigh' + sd, gap ? { flat0: true, flat1: true } : {});
  // the greave: a calf that swells behind, a keel down the shin
  const n = [-kd[1], kd[0], 0], bk = n[0] <= 0 ? 1 : -1, at = (t, b = 0) => add(mix(L.knee, L.ankle, t), n, bk * b * k);
  c.tube([at(0.08), at(0.34, 0.9), at(0.72, 0.25), at(1.0)], [3.2 * g, 3.75 * g, 2.75 * g, 2.6 * g], (q) => { const f = -q.s * bk; if (q.q > 0.9) return c.M[Math.max(0, 1 - d)]; if (Math.abs(f - 0.42) < 0.15) return metal(c.M, nq(q), 2 - d); if (f > 0.57) return metal(c.M, nq(q), 1 - d); if (f < 0.27 && f > -0.1) return metal(c.M, nq(q), -1 - d); return metal(c.M, nq(q), -d); }, 'shin' + sd);
  // the knee: a cop, its keel, a fan on its outer side
  const kc = add(L.knee, fwd, 0.7 * k), kr = s.knee || 3.9;
  if (!far || true) V.panel(add(L.knee, [0, 0, 1], (far ? 2.4 : 3.6) * k), [td[0], td[1], 0], n, [[-3.2, bk * 0.5], [-1.1, bk * 4.6], [1.1, bk * 4.6], [3.2, bk * 0.5]].map((q) => q.map((v) => v * k)), (a, b) => { const e = Math.abs(b) / k; return e > 3.7 ? (T ? T[far ? 2 : 3] : c.M[5 - d]) : Math.abs(a) < 0.5 * k ? c.M[1] : c.M[(a < 0 ? 4 : 2) - d]; }, c.G('knee' + sd), {});
  c.tube([add(kc, td, -2.2 * k), add(kc, kd, 2.2 * k)], [kr * g, kr * 0.92 * g], (q) => (q.q > 0.02 && q.q < 0.2 && T ? T[(q.s > 0 ? 3 : 2) - d] : q.q > 0.82 ? c.M[1] : metal(c.M, nq(q), (Math.abs(q.q - 0.5) < 0.12 ? 1 : 0) - d)), 'knee' + sd);
  if (s.kneeSpike) V.panel(add(kc, [0, 0, 1], 3 * k), [fwd[0], fwd[1], 0], n, [[2, -2], [8.4, 0.4], [2, 2]].map((q) => q.map((v) => v * k)), (a, b, nn) => c.M[(b * bk < 0 ? 5 : 3) - d], c.G('knee' + sd));
  // the sabaton: lames over the instep, the toe drawn to a point
  const a = L.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => [L.ankle[0] + (fa[0] * x + fb[0] * y) * k, L.ankle[1] + (fa[1] * x + fb[1] * y) * k], tl = s.toe || 9.6;
  V.poly([Q(-3.2, -1.8), Q(2.4, -2.4), Q(5, -0.7), Q(tl, 1.7), Q(tl + 0.4, 2.95), Q(-3.6, 2.95), Q(-3.8, 0.6)], z + 2.6 * k, (x, y) => { const w = [x - L.ankle[0], y - L.ankle[1]], lx = (w[0] * fa[0] + w[1] * fa[1]) / k, ly = (w[0] * fb[0] + w[1] * fb[1]) / k, top = lx < 2.4 ? -2.2 : lerp(-2.2, 1.9, (lx - 2.4) / (tl - 2.4)); if (ly > 2.15) return c.M[Math.max(0, 1 - d)]; const la = (lx - 2.2) / 2.1; if (lx > 2.2 && lx < tl - 1.4 && la - Math.floor(la) < 0.3) return c.M[Math.max(0, 2 - d)]; return c.M[clamp((ly < top + 1.3 ? 5 : ly < top + 2.7 ? 4 : 3) - (lx < -0.6 ? 1 : 0) - d, 0, 6)]; }, c.G('foot' + sd));
  if (s.tassets !== false && s.tassets) { const ts = s.tassets, e = mix(L.root, L.knee, ts.len || 0.56); c.tube([add(L.root, td, -1.5 * k), e], [6 * g, (ts.r || 6.1) * g], (q) => { if (q.nz < 0.05 && !far) return 0; return plate(c, { d: d + 1, hem: 0.12, trim: T, lames: ts.lames || [0.34, 0.6], M: ts.M })(q); }, 'tasset' + sd, { flat1: true }); }
}
// nothing but bone: a shaft with a knuckle at each end; a claw for a hand, a splay of bones for a foot
function bony(c, [a, m, b], far, what, L) {
  const { k, V } = c, d = far ? 1 : 0, B = PAL.PHOBOS.bone, sd = far ? 'F' : 'N', R = (q, e = 0) => B[clamp(step(lum(nq(q)), [-0.02, 0.35, 0.7, 0.92]) + 1 - d + e, 0, 5)], r = what === 'leg' ? 1.25 : 1.05;
  const shaft = (p, q, w, g) => { const u = unit(sub(q, p)); c.tube([add(p, u, 1.4 * k), mix(p, q, 0.5), add(q, u, -1.4 * k)], [1.45 * w, 1.05 * w, 1.35 * w], (e) => R(e), g); c.V.ball(add(p, u, 0.8 * k), 2.1 * w * k, (e) => R(e), c.G(g)); c.V.ball(add(q, u, -0.6 * k), 1.95 * w * k, (e) => R(e), c.G(g)); };
  shaft(a, m, r * 1.1, 'b1' + what + sd); shaft(m, b, r, 'b2' + what + sd); if (what === 'arm' || r > 1.2) { const u = unit(sub(b, m)), n = [-u[1], u[0], 0]; c.tube([add(add(m, u, 2 * k), n, 1.5 * k), add(add(b, u, -2 * k), n, 1.2 * k)], [0.6, 0.6], (e) => R(e, -1), 'b2' + what + sd); }
  if (what === 'arm') { const u = unit(sub(b, m)), n = [-u[1], u[0], 0], open = (far ? c.p.handF : c.p.handN) === 'open' || (far && !c.s.shield && c.p.both === undefined) || (!far && c.p.wn === null); for (let i = 0; i < 4; i++) { const f0 = add(add(b, n, (i - 1.5) * 1.15 * k), [0, 0, 1], (1.4 + (i % 2) * 0.4) * k), f1 = add(add(f0, u, (open ? 5 : 2.4) * k), n, (i - 1.5) * (open ? 0.9 : -0.2) * k); c.tube([f0, f1], [0.75, open ? 0.4 : 0.8], (e) => R(e), 'hand' + sd); } return; }
  const t = L.pitch * rad, fa = [Math.cos(t), Math.sin(t)], fb = [-fa[1], fa[0]], Q = (x, y) => [b[0] + (fa[0] * x + fb[0] * y) * k, b[1] + (fa[1] * x + fb[1] * y) * k]; V.poly([Q(-2.6, 0), Q(1, -1), Q(4, 0.6), Q(8, 1.9), Q(8, 2.95), Q(-2.8, 2.95)], b[2] + 2 * k, (x, y) => { const lx = ((x - b[0]) * fa[0] + (y - b[1]) * fa[1]) / k, ly = ((x - b[0]) * fb[0] + (y - b[1]) * fb[1]) / k; return lx > 2.4 && ly > 1.2 && ((lx - 2.4) % 1.9) < 0.55 ? 0 : B[clamp((ly < 1 ? 4 : 3) - d, 0, 5)]; }, c.G('foot' + sd));
}
// a light man's leg: hose, a turned-down boot to the knee
function hosed(c, L, far) {
  const { k, s, V } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', H = s.hose, Bt = s.boot, z = L.z, sh = unit(sub(L.ankle, L.knee)), n = [-sh[1], sh[0], 0], bk = n[0] <= 0 ? 1 : -1, at = (t, b = 0) => add(mix(L.knee, L.ankle, t), n, bk * b * k), B4 = (q, e = 0) => Bt[clamp(step(lum(nq(q)), [0.08, 0.6, 0.93]) + 1 - d + e, 0, Bt.length - 1)];
  c.tube([L.root, mix(L.root, L.knee, 0.45), L.knee], [4.7, 4.3, 3.2], (q) => H[clamp(step(lum(nq(q)), [0.08, 0.56, 0.9]) + 1 - d, 0, H.length - 1)], 'thigh' + sd);
  c.tube([at(0.12), at(0.36, 0.8), at(0.74, 0.2), at(1.02)], [3.1, 3.45, 2.5, 2.4], (q) => (Math.abs(q.q - 0.82) < 0.05 ? Bt[0] : B4(q)), 'shin' + sd); c.tube([at(-0.06), at(0.16)], [3.9, 3.6], (q) => (q.q > 0.74 ? Bt[0] : B4(q, 1)), 'shin' + sd, { flat0: true, flat1: true });
  const a = L.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => [L.ankle[0] + (fa[0] * x + fb[0] * y) * k, L.ankle[1] + (fa[1] * x + fb[1] * y) * k];
  V.poly([Q(-2.9, -1.8), Q(2.1, -2.1), Q(4.6, -0.4), Q(8, 1.2), Q(8.3, 2.95), Q(-3.3, 2.95)], z + 2.4 * k, (x, y) => { const w = [x - L.ankle[0], y - L.ankle[1]], lx = (w[0] * fa[0] + w[1] * fa[1]) / k, ly = (w[0] * fb[0] + w[1] * fb[1]) / k; return Bt[clamp((ly > 2.05 ? 0 : lx > 1.4 && ly < 1 + (lx - 1.4) * 0.14 ? 3 : 2) - (d && ly <= 2.05 ? 1 : 0), 0, Bt.length - 1)]; }, c.G('foot' + sd));
}
// an arm in plate: a rerebrace, the elbow's cop and its wing, a vambrace, the gauntlet with a flared cuff
export function arm(c, A, far, hand) {
  if (c.s.bones && (c.s.bones === true || !far)) { bony(c, [A.sh, A.el, A.hand], far, 'arm'); return; }
  const { V, k, s } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', g = s.armG || 1, u = unit(sub(A.hand, A.el)), ud = unit(sub(A.el, A.sh)), T = c.T;
  if (!s.empty) c.tube([A.sh, mix(A.sh, A.el, 0.5), A.el], [3.6 * g, 3.4 * g, 2.9 * g], s.mailArms ? (q) => mail(c.D, q, -d) : plate(c, { d, ridge: 0.1, lames: [0.7] }), 'uarm' + sd);
  const wr = add(A.hand, u, -1.2 * k); c.tube([A.el, mix(A.el, wr, 0.35), wr], [2.8 * g, 3.1 * g, 2.3 * g], plate(c, { d: far ? 1 : -1, ridge: far ? -0.2 : 0.15 }), 'farm' + sd);
  c.tube([add(A.el, ud, -1.6 * k), add(A.el, u, 1.6 * k)], [3.45 * g, 3.45 * g], (q) => (q.q > 0.02 && q.q < 0.14 ? c.M[1] : q.q > 0.86 && q.q < 0.98 ? c.M[1] : metal(c.M, nq(q), (Math.abs(q.q - 0.5) < 0.12 ? 1 : 0) - d)), 'elbow' + sd);
  const n = unit(cross(ud, [0, 0, 1])), out = unit(sub(ud, u)); if (len(sub(ud, u)) > 0.25) V.panel(add(A.el, [0, 0, 1], (far ? -1 : 2.6) * k), out, [-out[1], out[0], 0], [[0, -3], [4.6, -1.3], [4.6, 1.3], [0, 3]].map((q) => q.map((v) => v * k * g)), (a, b) => (a > 3.6 * k * g ? (T ? T[3 - d] : c.M[5 - d]) : c.M[(b * out[0] > 0 ? 2 : 4) - d]), c.G('elbow' + sd));
  const c0 = add(A.hand, u, -6 * k), c1 = add(A.hand, u, -0.8 * k); c.tube([c0, c1], [3.9 * g, 2.6 * g], (q) => (q.q < 0.2 ? (T ? T[clamp(step(lum(nq(q)), [0.1, 0.5, 0.86]) + 1 - d, 0, 4)] : metal(c.M, nq(q), 1 - d)) : metal(c.M, nq(q), (Math.abs(q.q - 0.62) < 0.07 ? -2 : 0) - d)), 'cuff' + sd, { flat0: true, flat1: true });
  fist(c, A, far, hand);
}
export const mail = (R, q, d = 0) => R[clamp(step(lum(nq(q)), [0.12, 0.6, 0.92]) + 1 + d - ((q.u / 2.1) % 1 < 0.42 ? 1 : 0), 0, R.length - 1)];
// the gauntlet: closed on what it holds (its knuckles lie along the haft U), or open
export function fist(c, A, far, hand) {
  const { V, k, s, g } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', u = unit(sub(A.hand, A.el)), G = 'hand' + sd, M = s.gauntM || c.M;
  if (hand === 'none') return; if (s.gaunt) return s.gaunt(c, A, far, hand, u, G);
  if (hand === 'open') { const e = add(A.hand, u, 4.6 * k); c.tube([A.hand, add(A.hand, u, 2.2 * k), e], [2.5, 2.2, 1.1], (q) => (q.q > 0.55 && Math.abs(q.s) < 0.16 ? M[1] : metal(M, nq(q), -d)), G); c.tube([add(A.hand, u, 0.8 * k), add(add(A.hand, u, 2.6 * k), [0, -1, 0.4], 2.4 * k)], [1.3, 0.9], (q) => metal(M, nq(q), -d), G); return; }
  const h = far ? (c.p.both !== undefined ? g.U : c.gripF || [0, 0.4, 0.9]) : c.gripN || g.U, z = [0, 0, (hand === 'behind' ? -1.6 : 1.1) * k];
  c.tube([add(add(A.hand, h, -1.9 * k), z), add(add(A.hand, h, 1.9 * k), z)], [2.5, 2.5], (q) => (Math.abs(((q.u / k) % 1.55) - 0.2) < 0.26 && q.nz > 0.2 ? M[1] : metal(M, nq(q), (q.ny < -0.5 ? 1 : 0) - d)), G);
}
// the trunk: a barrel of a cuirass in the body's own space. rows [u up from the hip, half depth, half breadth]
const CHEST = [[-1.5, 4.8, 6.2], [1.6, 4.7, 5.9], [3.6, 4.5, 5.6], [5.6, 5.0, 6.1], [8.4, 6.0, 7.4], [11.2, 6.5, 8.3], [13.8, 6.0, 8.6], [15.6, 5.0, 7.6], [17.2, 3.8, 5.2]];
export function trunk(c) {
  const { g, s, k } = c, R = s.chestRows || CHEST, NC = 36, w = s.chestW || 1, dp = s.chestD || 1, arc = [];
  const rows = R.map(([u, a, b]) => { const y = lerp(g.yawP, g.yaw, clamp((u - 2) / 8)), row = [], l = [0]; for (let j = 0; j <= NC; j++) { const th = (j / NC) * 2 * Math.PI - Math.PI, ct = Math.cos(th), st = Math.sin(th), keel = u > 4 && ct > 0 ? Math.max(0, 1 - Math.abs(th) * 1.9) * 0.9 : 0, f = Math.sign(ct) * Math.pow(Math.abs(ct), 0.82) * a * dp + keel, r = Math.sign(st) * Math.pow(Math.abs(st), 0.82) * b * w; row.push(g.at(u, f, r, y)); if (j) l.push(l[j - 1] + len(sub(row[j], row[j - 1])) / k); } arc.push(l.map((v) => v - l[NC / 2])); return row; });
  c.V.mesh(rows, (q) => { const i = clamp(Math.floor(q.i), 0, R.length - 2), t = q.i - i, u = lerp(R[i][0], R[i + 1][0], t), j = clamp(Math.floor(q.j), 0, NC - 1), e = q.j - j, v = lerp(lerp(arc[i][j], arc[i][j + 1], e), lerp(arc[i + 1][j], arc[i + 1][j + 1], e), t), full = lerp(arc[i][NC], arc[i + 1][NC], t);
    return (s.chest || cuirass)(c, { u, v, a: Math.abs(v), full, n: nq(q), th: (q.j / NC) * 360 - 180 }); }, c.G('trunk'));
}
// v: px round from the breastbone (+ to his right, the near side). The plain cuirass: a keel, a plackart rising to a point
// over it, a rolled neck and arm edge in trim, the backplate dark behind the arm
export function cuirass(c, q) {
  const { u, v, a, full, n } = q, M = c.M, T = c.T;
  if (u < 3) return c.D[clamp(step(lum(n), [0.2, 0.7]) + 1, 0, c.D.length - 1)];
  if (u < 4.7) return u < 3.7 ? c.s.belt?.[1] ?? M[1] : c.s.belt?.[3] ?? M[3];                                                // the belt under the breast
  if (u > 15.8) return T ? T[lum(n) > 0.45 ? 3 : 2] : M[5];
  const back = a > full * 0.27; if (Math.abs(a - full * 0.27) < 0.55) return M[1];                                         // the side straps
  if (back) return metal(M, n, Math.abs(a - full / 2) < 0.6 ? -2 : -1);
  const pk = 9.6 - a * 0.62; if (u < pk) { if (u > pk - 0.9) return T ? T[lum(n) > 0.4 ? 3 : 2] : M[5]; if (u > pk - 1.7) return metal(M, n, -2); }  // the plackart
  { const x = wear(c, v, u, 14, n); if (x) return x; }
  if (a < 0.55) return metal(M, n, 2); if (v < 0 && a < 1.7) return metal(M, n, -1);
  return metal(M, n);
}
// the faulds: lames flaring from the waist over the hips, each closing under the one above
export function faulds(c, f = {}) {
  const { g, s } = c, n = f.n || 4, u0 = f.u0 ?? 4, u1 = f.u1 ?? -4.6, NC = 30, R = n * 3 + 1, fl = f.flare ?? 2.2;
  c.rings(R, NC, (i, j) => { const t = i / (R - 1), th = (j / NC) * 2 * Math.PI - Math.PI, st = ((i % 3) / 3) * 0.5; return g.at(lerp(u0, u1, t), Math.cos(th) * (5 + fl * t * 0.8 + st), Math.sin(th) * (6.3 + fl * t + st), g.yawP); }, (q) => { if (q.back) return c.D[1]; const l = q.i / 3, e = l - Math.floor(l), last = q.i > R - 1.7, th = Math.abs((q.j / NC) * 360 - 180); if (f.split && th < f.split * (q.i / R)) return 0;
    if (last) return c.T && f.trim !== false ? c.T[lum(nq(q)) > 0.5 ? 3 : 2] : metal(c.M, nq(q), 1); if (e > 0.74) return c.M[1]; return metal(c.M, nq(q), e < 0.3 ? 1 : 0); }, 'faulds');
}
// the pauldron: a dome over the shoulder and lames down the arm under it, each rolled in trim. o: r, n (lames), len, up,
// out, rim (a standing guard towards the neck), M, over(c, ctx) for what is wrought on it
export function pauldron(c, A, far, o = {}) {
  const { g, k, V } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', T = o.trim === null ? null : o.trim || c.T, M = o.M || c.M, sgn = far ? -1 : 1, r = (o.r || 6.1) * (far ? o.farK ?? 0.86 : 1), n = o.n ?? 2, up = g.upAt(15), out = g.way(15, 0, sgn), ad = unit(sub(A.el, A.sh)), rest = unit(add(add([0, 0, 0], up, -0.75), out, 0.65)), dr = unit(mix(rest, ad, o.follow ?? 0.62));
  const c0 = add(add(A.sh, up, (o.up ?? 1.6) * k), out, (o.out ?? 0.8) * k), L = o.len || 3.1;
  for (let i = n; i >= 1; i--) { const a = add(c0, dr, (i * L - 1.4) * k), b = add(c0, dr, (i * L + 3.1) * k), rr = r * (1 - i * (o.taper ?? 0.09)); c.tube([a, b], [rr, rr * 1.03], (q) => (q.q > 0.84 ? (T && i === n ? T[clamp(step(lum(nq(q)), [0.05, 0.5, 0.88]) + 1 - d, 0, T.length - 1)] : metal(M, nq(q), 2 - d)) : q.q > 0.7 ? metal(M, nq(q), -1 - d) : metal(M, nq(q), -d)), 'pauld' + sd, { flat1: true }); }
  c.tube([add(c0, dr, -1.2 * k), add(c0, dr, 3.4 * k)], [r, r * 1.04], (q) => { if (q.q > 0.84) return T ? T[clamp(step(lum(nq(q)), [0.05, 0.5, 0.88]) + 1 - d, 0, T.length - 1)] : metal(M, nq(q), 1 - d); if (q.q > 0.74) return metal(M, nq(q), -2 - d); if (o.paint) { const x = o.paint(q, M, d); if (x) return x; } { const x = wear(c, Math.atan2(q.ny, q.nx) * 6, q.u * 1.3 + 7, far ? 21 : 5, nq(q)); if (x) return x; } return metal(M, nq(q), -d); }, 'pauld' + sd, { flat1: true });
  if (o.rim) { const f = g.way(15, 1, 0), base = add(add(c0, up, r * 0.55 * k), out, -r * 0.3 * k), h = o.rim * k; V.panel(base, f, up, [[-r * 0.8 * k, 0], [-r * 0.65 * k, h], [r * 0.5 * k, h * 0.8], [r * 0.8 * k, 0]], (a, b) => (b > h * 0.72 ? (T ? T[3 - d] : M[5 - d]) : M[(b > h * 0.4 ? 4 : 3) - d]), c.G('pauld' + sd), { lift: 0 }); }
  if (o.over) o.over(c, { c0, dr, up, out, r: r * k, far, d, A, G: 'pauld' + sd });
}
// the gorget round the throat
export function gorget(c, o = {}) { const { g } = c, R = o.rows || [[15.6, 4.9, 6.2], [17.2, 3.9, 4.7], [18.8, 3.4, 3.7], [20.2, 3.5, 3.6]]; c.rings(R.length, 20, (i, j) => { const th = (j / 20) * 2 * Math.PI - Math.PI, [u, a, b] = R[i]; return g.at(u, Math.cos(th) * a, Math.sin(th) * b); }, (q) => (q.i > R.length - 1.4 ? (c.T && o.trim !== false ? c.T[lum(nq(q)) > 0.4 ? 3 : 2] : c.M[4]) : Math.abs((q.i % 1) - 0.5) < 0.12 ? c.M[1] : metal(c.M, nq(q), -1)), 'gorget'); }

// ------------------------------------------------------------------------------------------------ hanging cloth
// what a suit hangs on him: { id, pins(g) -> threads, ..., paint(c, q) } simulated through the clip (cloth.mjs) and laid
// on the pose as p.cloth[id]
export const CAPE = (o) => ({ zone: 'up', id: o.id || 'cape', kn: 8, flare: o.flare ?? 1.15, g: o.g ?? 0.62, pile: o.pile || 0, su: 3, sv: 3, behind: 7.4, ...o,
  pins: (g) => Array.from({ length: o.n || 9 }, (_, j) => { const N = (o.n || 9) - 1, t = (j / N) * 2 - 1, a = t * (o.arc ?? 88) * rad, u = (o.u ?? 16) - Math.abs(t) * (o.drop ?? 0.6); return { p: g.at(u, -Math.cos(a) * (o.dep ?? 6.4) - 1.6, Math.sin(a) * ((o.wid ?? 8.2) + 0.8)), out: g.way(15, -Math.cos(a) * 1.5 - 0.6, Math.sin(a) * 0.9), len: (o.len ?? 34) * g.k * (1 - (o.taper || 0) * Math.abs(t)) }; }) });
export const TABARD = (o) => ({ zone: (o.u ?? 3.4) > 8 ? 'up' : 'low', id: o.id || (o.back ? 'tabB' : 'tabF'), kn: 6, flare: o.flare ?? 0.35, g: 0.62, su: 3, sv: 3, flip: !o.back, ...o,
  pins: (g) => Array.from({ length: o.n || 6 }, (_, j) => { const t = (j / ((o.n || 6) - 1)) * 2 - 1, a = t * (o.arc ?? 40) * rad, s = o.back ? -1 : 1; return { p: g.at(o.u ?? 3.4, s * Math.cos(a) * (o.dep ?? 5.6), Math.sin(a) * (o.wid ?? 6.8), g.yawP), out: g.way(3, s * Math.cos(a), Math.sin(a), g.yawP), len: (o.len ?? 17) * g.k }; }) });
// Velscour's V (docs/HERALDRY.md) woven in or painted on: at(x, y) in whole pixels from its middle and its head -> its metal,
// the dark it lies in, or 0. The grid of its size, never a scaled one
export const VEE = (size, R, dark, o = {}) => { const g = veeAt(size, 0, 0, o); return (x, y) => { const X = Math.round(x), Y = Math.round(y), ch = g(X, Y); if (ch) return R[ch === '+' ? 5 : ch === '-' ? 2 : 4]; return dark && (g(X - 1, Y) || g(X, Y - 1) || g(X - 1, Y - 1)) ? dark : 0; }; };
// the same V in gilt on a near pauldron (pauld.over), 7 px and set by hand, so it is there whichever way the cloth hangs
const VMARK = {}; export const VPAULD = (R, dark) => (c, { c0, dr, far, G }) => { if (far) return; const key = R[4] + '|' + dark; if (!VMARK[key]) { const im = new Img(9, 9), v = VEE(7, R, 0); for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const on = (i, j) => v(i - 4, j - 1), p = on(x, y); if (p) im.px(x, y, p); else if (on(x - 1, y) || on(x, y - 1) || on(x + 1, y) || on(x, y + 1)) im.px(x, y, dark); } VMARK[key] = im; } for (const v of [...R, dark]) c.keep.add(v); const p = add(c0, dr, 0.6 * c.k); c.V.sprite(VMARK[key], Math.round(p[0]) - 4, Math.round(p[1]) - 4, p[2] + 9 * c.k, c.G(G)); };
// cloth in heavy folds: q.j across (threads), t down it 0..1. o: ramp, line (its lining), hem (trim ramp), hemW px, folds
export const clothPaint = (o) => (c, q, m) => {
  const R = o.ramp, t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), end = (1 - t) * m.len / c.k, side = Math.min(a, 1 - a) * m.wide;
  const rg = o.rag ?? 1; if (rg) { const e = Math.sin(a * 23 + 1) * 1.7 + Math.sin(a * 9.4) * 2.4 + (rg > 1 ? Math.sin(a * 41) * 1.6 + 1 : 0); if (end < 2.4 + e) return 0; if (rg > 0.5 && t > 0.45 && Math.hypot((a - 0.34 - Math.sin((o.ph || 0) * 9 + m.len) * 0.12) * m.wide, (t - 0.72) * m.len / c.k * 0.55) < 1.15) return 0; }
  if (o.fork && Math.abs(a - 0.5) * m.wide < (t - 0.62) * o.fork) return 0;
  if (q.back) { const L = o.line || R; return L[clamp(step(lum(nq(q)), [0.25, 0.75]) + (o.line ? 1 : 0), 0, L.length - 1)]; }
  if (o.hem && end < (o.hemW ?? 1.5)) return o.hem[lum(nq(q)) > 0.35 ? 3 : 2]; if (o.hem && end < (o.hemW ?? 1.5) + 1) return R[0];
  if (o.edge && side < 1.1) return o.edge[lum(nq(q)) > 0.35 ? 3 : 2];
  if (o.device) { const x = o.device(a, t, end, m); if (x) return x; }
  const f = a * (o.folds ?? 4.5) + (o.ph || 0), pl = Math.abs((f % 1) - 0.5) * 2; let i = step(lum(nq(q)), [0.06, 0.52, 0.93]) + (o.base ?? 1); if (t > 0.12 && pl > 1 - 0.18 - t * 0.3) i--; else if (pl < 0.2 && t > 0.2 && i < 3) i++;
  return R[clamp(i, 0, R.length - 1)]; };
function drapes(c) {
  for (const cl of c.s.cloth || []) { const N = c.p.cloth && c.p.cloth[cl.id]; if (!N || (cl.when && !cl.when(c.p))) continue; { const z = cl.zone || 'arm', cut = c.o.cut; if (cut && !({ neck: ['up', 'low'], legs: ['low'], torso: ['up', 'head'] }[cut] || []).includes(z)) continue; }
    if (cl.draw) { cl.draw(c, N, cl); continue; }
    const W = sheet(N, cl.su, cl.sv), m = { rows: W.length, cols: W[0].length, len: cl.len * c.k, wide: (cl.wide || 14) }; c.soft.add(c.G(cl.id)); c.V.mesh(W, (q) => cl.paint(c, q, m), c.G(cl.id), { flip: cl.flip }); }
}

// ------------------------------------------------------------------------------------------------ the head
// The helm is wrought round its own axis: rows [h up from the neck, ahead, behind, half breadth, set forward], painted by
// where on it a point lies: h, th (degrees round from the front, + the near side). nod (deg), turn (its yaw).
export function headFrame(c, at, nod, turn) {
  const k = c.k * (c.s.helmK || 1), up = dir(180 - nod), fr = [-up[1], up[0]], cy = Math.cos(turn * rad), sy = Math.sin(turn * rad);
  const P = (h, f, r) => { const x = f * cy - r * sy; return [at[0] + (up[0] * h + fr[0] * x) * k, at[1] + (up[1] * h + fr[1] * x) * k, at[2] + (f * sy + r * cy) * k]; };
  const D = (h, f, r) => { const x = f * cy - r * sy; return [up[0] * h + fr[0] * x, up[1] * h + fr[1] * x, f * sy + r * cy]; };
  return { P, D, k, at, nod, turn };
}
export function helm(c, H, J, G = 'helm') {
  const NC = 40, R = H.rows, rows = R.map(([h, a, b, w, x = 0]) => Array.from({ length: NC + 1 }, (_, j) => { const th = (j / NC) * 2 * Math.PI - Math.PI, ct = Math.cos(th), st = Math.sin(th), e = H.square || 0.9, bump = H.bump ? H.bump(h, (th * 180) / Math.PI) : 0; return J.P(h + (H.lift ? H.lift(h, (th * 180) / Math.PI) : 0), x + Math.sign(ct) * Math.pow(Math.abs(ct), e) * (ct > 0 ? a : b) + (ct > 0 ? bump : 0), Math.sign(st) * Math.pow(Math.abs(st), e) * w); }));
  c.V.mesh(rows, (q) => { const i = clamp(Math.floor(q.i), 0, R.length - 2), h = lerp(R[i][0], R[i + 1][0], q.i - i), th = (q.j / NC) * 360 - 180; if (q.back && !H.closed) return PAL.FOES_GARRISON.black[0]; return H.paint(c, { h, th, a: Math.abs(th), n: nq(q), w: lerp(R[i][3], R[i + 1][3], q.i - i) }, J); }, c.G(G));
  if (H.extra) H.extra(c, J, G);
}
// the light in it: 0 steady, 1 flared, 2 and 3 failing, 4 out
export const eyeOf = (c, i = 3) => { const O = c.s.oath || PAL.FOES_GARRISON.oath, e = c.p.eye || 0; return e === 4 ? PAL.FOES_GARRISON.black[0] : O[clamp(e === 1 ? 4 : e === 2 ? i - 1 : e === 3 ? 1 : i, 0, O.length - 1)]; };
// a death's head the size of a fist (trophies, bosses on a belt): laid at a point, in whole pixels
const SKUL = ['.4554.', '455554', '4kk5kk', '3kk4kk', '345k43', '.3443.', '.3.3.2'], SKIM = new Map();
const OLDBONE = [0, 0, 1, 2, 3, 4].map((i) => PAL.PHOBOS.bone[i]);
export function skull(c, q, g = 'skull', R = OLDBONE) { const key = R.join(); if (!SKIM.has(key)) { const im = new Img(6, 7); SKUL.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x, y, e === 'k' ? PAL.FOES_GARRISON.black[0] : R[+e]); })); SKIM.set(key, im); } R.forEach((v) => c.keep.add(v)); c.keep.add(PAL.FOES_GARRISON.black[0]); c.V.sprite(SKIM.get(key), q[0] - 3, q[1] - 3, q[2] + 2, c.G(g)); }

// ------------------------------------------------------------------------------------------------ the figure
const VOL = new Map(), vol = (f) => { const key = f.join(); let v = VOL.get(key); if (!v) VOL.set(key, (v = new Forge(f[0], f[1], f[2], f[3]))); return v.clear(); };
export function drawKnight(s, sk, p, o = {}) {
  const FR = p.wide || s.frame || [280, 214, 120, 184], F = new Frame(...FR), g = sk.solve(p), V = vol(FR), c = new Ctx(V, g, s, p); c.o = o; c.F = F;
  // o.cut: only a part of him (the death sheets, tools/art/packs/carnage.mjs): 'torso' from the belt up, 'legs' from it down,
  // 'head' the helm alone, 'neck' all but the helm
  const cut = o.cut, up = cut !== 'legs' && cut !== 'head', low = cut !== 'torso' && cut !== 'head';
  if (up && s.before) s.before(c);
  if (low) { leg(c, g.legF, true); leg(c, g.legN, false); }
  if (up) trunk(c);
  if (low && s.faulds !== false) faulds(c, s.faulds || {});
  if (up && s.gorget !== false) gorget(c, s.gorget || {});
  if (up && s.shield && p.shield !== null) s.shield(c, g.armF);
  if (up && s.weapon && p.wn !== null) s.weapon(c, g.armN.hand, g.U, p);
  if (p.floorW && s.weapon) { const [x, h, a, z = 6] = p.floorW, w = a * rad; s.weapon(c, [x * c.k, -h * c.k, z], [Math.sin(w), Math.cos(w), 0], { ...p, lying: 1 }); }
  if (up) { arm(c, g.armF, true, p.handF || 'fist'); arm(c, g.armN, false, p.handN || (p.wn === null ? 'open' : 'fist')); if (s.pauld !== null) { const P1 = s.pauld || {}; pauldron(c, g.armF, true, { ...P1, ...(s.pauldF || {}) }); pauldron(c, g.armN, false, P1); } }
  // the head, set on the neck: nods with the back's bend, less than it, so he always looks at you
  const nk = g.at(sk.B.T / c.k + (s.neck ?? 2.2) - (s.loom || 0) * 0.13, s.headF ?? (0.4 + (s.loom || 0) * 0.13), 0), bend = p.lean + (p.curl || 0) + (g.p._l ? (p.loom ?? s.loom) * 1.2 : 0), nod = clamp((p.ha ?? 0) + bend * 0.35, -40, 60), turn = p.hyaw ?? clamp(g.yaw * 0.5 + 16, 8, 60), at = [rnd(nk[0]), rnd(nk[1]) + (p.hy ? -p.hy : 0), nk[2] + 1];
  if (s.helm && !p.helmOff && cut !== 'legs' && cut !== 'neck') { const J = headFrame(c, at, cut ? p.lean : nod, turn); c.J = J; F.headAt = at; helm(c, s.helm, J); }
  if (p.helmOff && s.helm) { const { x, h, r = 90 } = p.helmOff, J = headFrame(c, [x * c.k, -h * c.k, 5], r, 40); c.J = J; const e = c.p; c.p = { ...e, eye: p.helmOff.eye ?? 4 }; helm(c, s.helm, J, 'loose'); c.p = e; if (!p.noHollow) hollow(c); }
  if (cut !== 'head') drapes(c);
  if (up && s.after) s.after(c);
  if (p.extra) p.extra(c);
  const R = V.resolve(s.need ?? 0.5); F.img = R.img; F.c = c; F.grp = R.grp;
  if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) { F.img.d[y * F.w + x] = 0; }
  finishPixels(F.img, R.grp, R.dep, c);
  if (p.under) for (const fn of [].concat(p.under)) fn(F, c);
  outline(F, s);
  burn(F, c, R.grp);
  if (s.glow) s.glow(F, c);
  if (p.smear) for (const m of [].concat(p.smear)) smear(F, m, c);
  if (p.fx) for (const fn of [].concat(p.fx)) fn(F, c);
  if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0;
  if (o.dissolve) dissolve(F.img, o.dissolve);
  F.g = { ...g, neck: g.neck.slice(0, 2), hip: g.hip, shN: g.armN.sh.slice(0, 2) }; F.tipAt = add(g.armN.hand, g.U, (s.wlen || 26) * c.k); return F;
}
// the empty gorget, open and black, when the helm is off it
function hollow(c) { const { g } = c; c.rings(2, 18, (i, j) => { const th = (j / 18) * 2 * Math.PI; return g.at(20.3, Math.cos(th) * 3 * i, Math.sin(th) * 3.2 * i); }, () => PAL.FOES_GARRISON.black[0], 'hollow'); }
const bay = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function dissolve(im, d) { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if ((bay[((y >> 1) & 3) * 4 + ((x >> 1) & 3)] + 0.5) / 16 < d) im.px(x, y, 0); }
// lines where one part passes in front of another, stray pixels taken into the cluster they stand in, the moon at his back
export function finishPixels(im, grp, dep, c) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d), D4 = [1, -1, w, -w];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i]) continue; let line = 0;
    for (const [d, lit] of [[1, 0], [-w, 0], [-1, 1], [w, 1]]) { const j = i + d; if (!src[j] || (grp[j] === grp[i] && dep[j] - dep[i] < 4) || dep[j] - dep[i] < 0.8) continue; const a = TONE.get(src[i]), b = TONE.get(src[j]); if (!lit || (a && b && a[0] === b[0] && Math.abs(a[1] - b[1]) < 2)) line = Math.max(line, lit ? 1 : 2); }
    if (line) im.d[i] = darkOf(src[i], line === 2 ? 3 : 2); }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, q = s[i]; if (!q || c.keep?.has(q)) continue; const nb = D4.map((d) => s[i + d]); if (nb.includes(q)) continue;
    const di = [s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].filter((v) => v === q).length; if (di > 1) continue; const same = nb.filter((v) => v); if (same.length < 2) { if (same.length === 1 && !di) im.d[i] = 0; continue; } im.d[i] = same.sort((a, b) => same.filter((v) => v === b).length - same.filter((v) => v === a).length)[0]; } }
  const seen = new Uint8Array(w * h);
  for (let i = w + 1; i < w * (h - 1); i++) { const q = im.d[i]; if (!q || seen[i] || c.keep?.has(q)) continue; const st = [i], cl = []; seen[i] = 1; while (st.length) { const j = st.pop(); cl.push(j); for (const d of D4) { const e = j + d; if (!seen[e] && im.d[e] === q) { seen[e] = 1; st.push(e); } } } if (cl.length > 2) continue; const n = new Map(); for (const j of cl) for (const d of D4) { const e = j + d; if (im.d[e] && im.d[e] !== q && grp[e] === grp[i]) n.set(im.d[e], (n.get(im.d[e]) || 0) + 1); } if (n.size) { const b = [...n].sort((a, z) => z[1] - a[1])[0][0]; for (const j of cl) im.d[j] = b; } }
  if (c.s.moon !== null) { const cool = ((c.M[3] >> 16) & 255) >= (c.M[3] & 255), MN = c.s.moon || PAL.HERO.steel[2], s = Uint32Array.from(im.d), rim = new Uint8Array(w * h), soft = c.soft, hipY = c.F.oy + c.g.hip[1] - 2, legs = new Set([...c.ids].filter(([n]) => /^(thigh|shin|foot|knee|tasset|weapon|ball|chain)/.test(n)).map(([, i]) => i)); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (y < hipY && s[i] && !s[i - 1] && dep[i] > -1e8 && !soft.has(grp[i]) && !legs.has(grp[i]) && (y * 5 + grp[i] * 3) % 13 > 3 && (!s[i - w] || !s[i - w - 1])) rim[i] = 1; } for (let i = w + 1; i < w * (h - 1); i++) if (rim[i] && (rim[i + w] || rim[i - w] || rim[i - w + 1] || rim[i + w - 1])) { const t = TONE.get(s[i]); if (t && t[1] < 4) im.d[i] = (cool || c.s.moon) && (t[0] === c.M || t[0].includes(c.M[3])) ? MN : t[0][Math.min(t[0].length - 1, t[1] + 2)]; } }
}
// the light in the visor spills: onto the dark round it always, and when it flares it leaves the slit and trails back
function burn(F, c, grp) { const O = c.s.oath || PAL.FOES_GARRISON.oath, w = F.w, d = F.img.d, id = [c.ids.get('helm'), c.ids.get('loose')], e = c.p.eye || 0, lit = []; if (e >= 2) return; for (let i = w; i < d.length - w; i++) if (id.includes(grp[i]) && (d[i] === O[3] || d[i] === O[4])) lit.push(i); if (!lit.length) return;
  const dim = (i) => { if (lit.includes(i) || !d[i]) return; const t = TONE.get(d[i]); if (d[i] === INK || (t && t[1] < 3)) d[i] = O[1]; }; for (const i of lit) { dim(i - 1); dim(i + 1); dim(i + w); dim(i - w); }
  if (e === 1) { d[lit[lit.length - 1]] = O[4]; const x0 = Math.min(...lit.map((i) => i % w)), y = Math.min(...lit.map((i) => Math.floor(i / w))); [[-1, -1, 3], [-2, -1, 2], [-3, -2, 2], [-4, -2, 1], [-5, -3, 1]].forEach(([a, b, t]) => { d[(y + b) * w + x0 + a] = O[t]; }); } }
export function outline(F, s) { const src = Img.from(F.img), w = F.w, h = F.h; F.img.outline(INK); if (s.selout === false) return;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (src.d[i] || !F.img.d[i] || src.d[i - w]) continue; const nb = src.d[i + w] || (src.d[i - 1] && !src.d[i + 1] ? src.d[i - 1] : 0), t = nb && TONE.get(nb); if (t && t[1] >= 3 && t[0].length > 4) F.img.d[i] = t[0][t[1] >= 5 ? 1 : 0]; } }

// ------------------------------------------------------------------------------------------------ the smear
// The way a weapon went, drawn as the hero's is: a hard crescent between the path of its point and the path of its root,
// widest and whitest at the leading end, thinning to a tail that breaks into two wisps. m: { a: [[x, y] ...] the point's
// path (oldest first), b: the inner path, R: four tones dark to light, tail }
export function smear(F, m, c) {
  const R = m.R || PAL.HERO.smear, n = m.a.length, w = F.w, h = F.h, L = new Img(w, h), S2 = 3, P = (q) => [(q[0] + F.ox) * S2, (q[1] + F.oy) * S2], cov = new Map();
  for (let i = 0; i + 1 < n; i++) { const a0 = P(m.a[i]), a1 = P(m.a[i + 1]), b0 = P(m.b[i]), b1 = P(m.b[i + 1]), t0 = i / (n - 1), t1 = (i + 1) / (n - 1);
    const st = Math.ceil(Math.max(Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), 1) * 1.3);
    for (let e = 0; e < st; e++) { const f = e / st, t = lerp(t0, t1, f), A = [lerp(a0[0], a1[0], f), lerp(a0[1], a1[1], f)], Bq = [lerp(b0[0], b1[0], f), lerp(b0[1], b1[1], f)], W = Math.pow(t, m.pow ?? 0.8) * (m.width ?? 1), ln = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]), N = Math.ceil(ln * W * 1.4);
      for (let j = 0; j <= N; j++) { const v = j / Math.max(1, N), x = lerp(A[0], Bq[0], v * W), y = lerp(A[1], Bq[1], v * W), px = Math.floor(x / S2), py = Math.floor(y / S2); if (px < 0 || py < 0 || px >= w || py >= h) continue; let tone = v < 0.16 + 0.1 * t ? 3 : v < 0.5 ? 2 : v < 0.8 ? 1 : 0; if (t < 0.45) tone = Math.min(tone, v < 0.3 ? 2 : 1); if (t < 0.22) tone = Math.min(tone, 1); const key = py * w + px, o = cov.get(key) || [0, 0, 0, 0]; o[tone]++; cov.set(key, o); } } }
  for (const [key, o] of cov) { const tot = o[0] + o[1] + o[2] + o[3]; if (tot < 2) continue; let b = 0; for (let i = 1; i < 4; i++) if (o[i] >= o[b]) b = i; L.d[key] = R[b]; }
  // specks go: a crescent is a shape, not dust; and a pinhole in it is filled
  for (let pass = 0; pass < 2; pass++) { const D = L.d.slice(); for (let i = w + 1; i < w * (h - 1); i++) if (!D[i]) { const nb = [1, -1, w, -w].map((d) => D[i + d]).filter(Boolean); if (nb.length >= 3) L.d[i] = nb[0]; } }
  for (let i = w + 1; i < w * (h - 1); i++) if (L.d[i] && [1, -1, w, -w].filter((d) => L.d[i + d]).length < 1) L.d[i] = 0;
  if (m.under) F.img.blit(L, 0, 0, { under: true }); else { const keep = m.over ? null : F.img.d; for (let i = 0; i < w * h; i++) if (L.d[i] && (!keep || !keep[i] || keep[i] === INK)) F.img.d[i] = L.d[i]; }
}
// the path a point of the weapon takes from pose to pose: s0..s1 how far along it (a man's px)
export function sweep(sk, poses, s0, s1, o = {}) { const a = [], b = [], n = o.n || 10; for (let i = 0; i + 1 < poses.length; i++) for (let j = i ? 1 : 0; j <= n; j++) { const q = blend(strip(poses[i]), strip(poses[i + 1]), j / n), g = sk.solve(q), H = o.far ? g.armF.hand : g.armN.hand, wf = (q.wf ?? 90) * rad, U = o.far ? [Math.sin(wf), Math.cos(wf), 0] : g.U, ew = unit([-U[1], U[0], 0]); a.push(add(add(H, U, s1 * sk.k), ew, (o.e1 || 0) * sk.k).slice(0, 2)); b.push(add(add(H, U, s0 * sk.k), ew, (o.e0 || 0) * sk.k).slice(0, 2)); } let f = Math.floor(a.length * (o.from || 0)); if (o.front) { const xs = a.map((q) => q[0]), ys = a.map((q) => q[1]); if (Math.max(...xs) - Math.min(...xs) > 1.7 * (Math.max(...ys) - Math.min(...ys))) while (f < a.length - 4 && a[f][0] < o.front * sk.k) f++; } return { a: a.slice(f), b: b.slice(f), ...o }; }
const strip = (p) => { const q = { ...p }; for (const k of ['smear', 'fx', 'cloth', 'under', 'helmOff', 'floorW']) delete q[k]; return q; };

// a flat thing standing in the middle plane of the helm (a comb, a wing's root, a visor's beak): points [h, f]; r: how far out it stands
export function fin(c, J, pts, shade, o = {}) { const k = J.k; c.V.panel(J.P(0, 0, o.r || 0), unit(J.D(1, 0, o.rake || 0)), unit(J.D(0, 1, o.splay || 0)), pts.map(([a, b]) => [a * k, b * k]), (a, b, n) => shade(a / k, b / k, n), c.G(o.g || 'helm'), { lift: o.lift || 0 }); }
export const trimTone = (T, n) => T[clamp(step(lum(n), [0.05, 0.5, 0.88]) + 1, 0, T.length - 1)];
// a shield on the forearm: a curved board seen as it is turned. o: rows (a height -> half breadth: hw(a), from top down to
// foot), top, foot, curve, face(a, b, e, n) -> colour (e: how far in from the edge), rim (ramp), yaw (0 its edge to us, 90
// its face), tilt (its top tipped ahead), out (how far before the fist)
export function shield(c, A, o) {
  const k = c.k, yw = (o.yaw ?? 42) * rad, t = (o.tilt || 0) * rad, up = [Math.sin(t), -Math.cos(t), 0], N = unit([Math.cos(yw) * Math.cos(t), Math.cos(yw) * Math.sin(t), Math.sin(yw)]), side = unit(cross(up, N)), sg = side[0] > 0 ? 1 : -1, W = [side[0] * sg, side[1] * sg, side[2] * sg], C0 = add(add(o.at || A.hand, N, (o.out ?? 2.4) * k), up, (o.rise || 0) * k), n = 16, m = 12, cv = o.curve ?? 2.2, wm = o.w;
  const P = (a, b, back = 0) => { const h = -cv * (b / wm) ** 2 - back; return [0, 1, 2].map((i) => C0[i] + (up[i] * a + W[i] * b + N[i] * h) * k); };
  const aOf = (i) => lerp(o.top, o.foot, i / n), rows = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => { const a = aOf(i); return P(a, lerp(-1, 1, j / m) * o.hw(a)); }));
  const paint = (q, bk) => { const a = lerp(o.top, o.foot, q.i / n), H = o.hw(a), b = lerp(-1, 1, q.j / m) * H, e = Math.min(H - Math.abs(b), o.top - a, a - o.foot); return bk ? (Math.abs(a - 1) < 0.9 || Math.abs(a + 3.4) < 0.9 ? PAL.HERO.leather[3] : PAL.ENV.wood[clamp(1 + (Math.floor((b + 20) / 2.6) % 2), 0, 3)]) : o.face(a, b, e, nq(q), { x: (W[0] * b + N[0] * cv * (0.5 - (b / wm) ** 2)) * k, w: 2 * wm * Math.abs(W[0]) * k }); };
  c.V.mesh(rows, (q) => { const seenFace = N[2] >= 0; return paint(q, !seenFace); }, c.G('shield'));
  const ring = []; for (let i = 0; i <= n; i++) ring.push(P(aOf(i), o.hw(aOf(i)))); const lf = []; for (let i = n; i >= 0; i--) lf.push(P(aOf(i), -o.hw(aOf(i)))); const R = o.rim || c.M, r = (o.rimR ?? 0.95) * k;
  const rimS = (q) => R[clamp(step(lum(nq(q)), [-0.05, 0.3, 0.62, 0.86]) + 2, 0, R.length - 1)]; for (const L of [ring, lf, [ring[0], lf[lf.length - 1]]]) c.V.tube(L, L.map(() => r), rimS, c.G('shield'));
  return { P, N, up, W };
}
