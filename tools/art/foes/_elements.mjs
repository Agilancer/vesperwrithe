import {harness,flight,apparition} from './_recast.mjs';
import {register} from './_orders.mjs';
// The painter's kit shared by the five families of the elements and the deep (deep, drakes, demons, frost, sky).
// Skipped by tools/bake_packs.mjs (its name starts with '_'): each family's own painter imports it.
//
// Everything is rasterised straight onto the pixel grid at the angle and size each frame needs, part by part, from
// one light (rig.mjs LIGHT, upper front), in hard bands of the master ramps, with separation lines between parts and
// the selective outline of rig.mjs Frame.finish(). Faces are pixelled by hand as character grids. Nothing is rotated
// or scaled as a bitmap: a missile flying at nine angles is drawn nine times.
//
// World space for a frame: x forward (the foe faces right), y down, feet (or the bottom of a flier's body) on y = 0.
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, vlerp, len, ikp, blend, LIGHT, OUTLINE } from '../rig.mjs';
import { ENV, HERO, GORE, FOES_ELEMENTS as E } from '../palette.mjs';
import { solve as heroSolve, bodyPt, edgeAt, planes, headSet, B0 as HB0, STAND as HSTAND } from '../folkrig.mjs';
import { band as hband } from '../rig.mjs';

export { C, grid, clamp, lerp, hash, bayer, dir, add, sub, vlerp, len, ikp, blend, LIGHT, OUTLINE, ENV, HERO, GORE, E };
export const WHITE = C('#ffffff'), VOID = C('#0e0814');
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
// direction from an angle on screen: 0 = forward (x+), 90 = down, -90 = up
export const ray = (deg) => { const a = (deg * Math.PI) / 180; return [Math.cos(a), Math.sin(a)]; };
// light value 0..1 of a surface normal (nx, ny screen-space, nz towards the viewer)
export const lit = (nx, ny, nz) => (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] + 0.34) / 1.3;
// hard bands around a base index: core shadow, shadow, body, light, glint
export const band = (R, t, i, hi = false, dk = false) => R[clamp(dk && t < 0.1 ? i - 2 : t < 0.3 ? i - 1 : t < 0.62 ? i : t < 0.86 || !hi ? i + 1 : i + 2, 0, R.length - 1)];
export const full = (R, t) => R[clamp(Math.floor(clamp(t) * (R.length - 0.001)), 0, R.length - 1)];
export const mid = (R) => Math.floor((R.length - 1) / 2);

// ------------------------------------------------------------------------------------------------ the pen
export class Pen {
  constructor(w = 128, h = 112, ox = 56, oy = 96) { this.F = new Frame(w, h, ox, oy); this.L = null; this.marks = {}; }
  P(q) { return [q[0] + this.F.ox, q[1] + this.F.oy]; }
  // one part on its own layer, laid over what is there with a separation line in `sep` on its shadow side
  part(fn, o = {}) { this.F.part((L) => { this.L = L; fn(this); }, o); this.L = null; return this; }
  under(fn) { this.F.under((L) => { this.L = L; fn(this); }); this.L = null; return this; }
  mark(name, q) { this.marks[name] = [Math.round(q[0]), Math.round(q[1])]; return this; }
  px(q, c) { const p = this.P(q); this.L.px(Math.round(p[0]), Math.round(p[1]), c); return this; }
  dot(q, c, w = 1, h = w) { const p = this.P(q); this.L.rect(Math.round(p[0] - (w - 1) / 2), Math.round(p[1] - (h - 1) / 2), w, h, c); return this; }
  line(a, b, c) { const A = this.P(a), B = this.P(b); this.L.line(A[0], A[1], B[0], B[1], c); return this; }
  // an ellipsoid lit from the one light. o: i base index, a axis angle (deg), b bias, hi glint, dk core shadow, full
  // (the whole ramp), cut(u, v) true to leave a pixel out, fn(u, v, t, x, y) a colour to use instead (0 skips)
  ball(c, rx, ry, R, o = {}) {
    const p = this.P(c), i = o.i ?? mid(R), ca = Math.cos(((o.a || 0) * Math.PI) / 180), sa = Math.sin(((o.a || 0) * Math.PI) / 180), m = Math.max(rx, ry) + 1;
    for (let y = Math.floor(p[1] - m); y <= Math.ceil(p[1] + m); y++) for (let x = Math.floor(p[0] - m); x <= Math.ceil(p[0] + m); x++) {
      const dx = x + 0.5 - p[0], dy = y + 0.5 - p[1], u = (dx * ca + dy * sa) / rx, v = (-dx * sa + dy * ca) / ry, r2 = u * u + v * v; if (r2 > 1) continue;
      if (o.cut && o.cut(u, v)) continue;
      const nx = u * ca - v * sa, ny = u * sa + v * ca, t = lit(nx, ny, Math.sqrt(Math.max(0, 1 - r2))) + (o.b || 0);
      let col = o.fn ? o.fn(u, v, t, x, y) : undefined; if (col === 0) continue; if (col === undefined) col = o.full ? full(R, t) : band(R, t, i, o.hi, o.dk);
      this.L.px(x, y, col);
    }
    return this;
  }
  // a limb or a body: a polyline with widths, lit as a cylinder. o: i, b, hi, full, flat (square caps), fn(s, u, t, x, y)
  tube(pts, ws, R, o = {}) {
    const i = o.i ?? mid(R);
    ribbon(this.L, pts.map((q) => this.P(q)), ws, (s, u, x, y, nx, ny) => {
      const k = Math.min(1, Math.abs(s)), t = lit(nx * s, ny * s, Math.sqrt(1 - k * k * 0.92)) + (o.b || 0);
      if (o.fn) { const col = o.fn(s, u, t, x, y); if (col !== undefined) return col; }
      return o.full ? full(R, t) : band(R, t, i, o.hi, o.dk);
    }, { flat: !!o.flat });
    return this;
  }
  // a flat shape (fin, wing, blade, cloth): one tone, a lit rim along the edges that face the light, a darker one
  // along the others. o: i, rim (false: none), fn(x, y, edge) -> colour, dark (index of the shadow rim, default i - 1)
  poly(pts, R, o = {}) {
    const M = new Img(this.F.w, this.F.h), on = C('#ffffff'); M.poly(pts.map((q) => this.P(q)), on);
    return this.fillMask(M, R, o);
  }
  fillMask(M, R, o = {}) {
    const i = o.i ?? mid(R), A = (x, y) => M.a(x, y) > 0;
    for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) {
      if (!A(x, y)) continue;
      const top = !A(x, y - 1) || (!A(x + 1, y) && !A(x + 1, y - 1)), bot = !A(x, y + 1) || !A(x - 1, y);
      const edge = o.rim === false ? 0 : top ? 1 : bot ? -1 : 0;
      let col = o.fn ? o.fn(x, y, edge) : undefined; if (col === 0) continue;
      if (col === undefined) col = R[clamp(i + (edge > 0 ? o.up ?? 1 : edge < 0 ? -(o.down ?? 1) : 0), 0, R.length - 1)];
      this.L.px(x, y, col);
    }
    return this;
  }
  // a hand-pixelled grid stamped with its anchor `at` on world point q (flip mirrors it about the anchor)
  grid(g, pal, at, q, flip = false) { const im = gridOf(g, pal), p = this.P(q); this.L.blit(im, Math.round(p[0]) - (flip ? im.w - 1 - at[0] : at[0]), Math.round(p[1]) - at[1], { flip }); return this; }
  // a straight shaft from a to b (spear, haft, harpoon): o.w width, lit along its upper edge
  shaft(a, b, R, o = {}) { const w = o.w ?? 2, i = o.i ?? mid(R); ribbon(this.L, [this.P(a), this.P(b)], [w, w], (s) => R[clamp(i + (s > 0.25 ? 1 : s < -0.45 && w > 1.6 ? -1 : 0), 0, R.length - 1)], { flat: true }); return this; }
  // motion smear: white at the leading end breaking up towards the tail
  smear(pts, ws) {
    let tot = 0; for (let j = 0; j + 1 < pts.length; j++) tot += len(sub(pts[j + 1], pts[j]));
    ribbon(this.L, pts.map((q) => this.P(q)), ws, (s, u, x, y) => { const t = u / tot; if (t > 0.72) return Math.abs(s) < 0.6 ? WHITE : GORE.flash[2]; return bayer(x, y) < t * 1.5 - 0.1 ? GORE.flash[t > 0.4 ? 2 : 1] : 0; }, { flat: true });
    return this;
  }
  // a dithered glow (fire, frost, starlight): only where the screen says so, never blended
  glow(c, r, col, lvl = 0.5) { const p = this.P(c); for (let y = Math.floor(p[1] - r); y <= p[1] + r; y++) for (let x = Math.floor(p[0] - r); x <= p[0] + r; x++) { const d = Math.hypot(x + 0.5 - p[0], y + 0.5 - p[1]) / r; if (d <= 1 && bayer(x, y) < lvl * (1 - d * d)) this.L.px(x, y, col); } return this; }
  // erase everything below the floor line, then the outer outline (selective: lit edges take a tinted dark)
  finish(o = {}) {
    const F = this.F; if (o.clip !== false) for (let y = F.oy + (o.below ?? 0); y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
    if (o.dissolve) { const dd = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < dd) F.img.px(x, y, 0); }
    F.finish(o); if (o.clip !== false && o.below === undefined) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
    // a veil: only a broken, pale line round the silhouette is left (something there, see-through)
    if (o.veil) { const I = F.img, on = (x, y) => x >= 0 && y >= 0 && x < F.w && y < F.h && I.a(x, y) > 0, keep = []; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (on(x, y) && (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) && bayer(x, y) < o.veil.keep) keep.push(x, y); I.clear(0); for (let j = 0; j < keep.length; j += 2) I.px(keep[j], keep[j + 1], o.veil.c); }
    return this;
  }
}
const GRIDS = new Map();
export const gridOf = (g, pal) => { let m = GRIDS.get(pal); if (!m) GRIDS.set(pal, (m = new Map())); let im = m.get(g); if (!im) m.set(g, (im = grid(g, pal))); return im; };

// ------------------------------------------------------------------------------------------------ the biped
// K.d: T torso, UA FA arm, TH SH leg, ANK ankle height, NK neck, shD shoulder drop, shN shF shoulder offsets, hpN hpF
// p: hip [x, height], lean, curl (deg forward), an/af [shoulder deg, elbow deg] (0 down, 90 forward, 180 up) or
//    anT/afT [x, height] hand targets, fn/ff [x, height, pitch] foot targets, hx hy head offset
export function solveBiped(d, p) {
  const hip = [p.hip[0], -p.hip[1]], u1 = dir(180 - (p.lean || 0)), u2 = dir(180 - (p.lean || 0) - (p.curl || 0));
  const m = add(hip, u1, d.T * 0.5), neck = add(m, u2, d.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const sh = (o) => add(add(neck, u2, -(d.shD ?? 2)), f2, o);
  const arm = (s, a, tgt) => {
    if (tgt) { const r = ikp(s, [tgt[0], -tgt[1]], d.UA, d.FA, tgt[2] ?? 1); return { sh: s, el: r.mid, hand: r.end }; }
    const el = add(s, dir(a[0]), d.UA); return { sh: s, el, hand: add(el, dir(a[0] + a[1]), d.FA) };
  };
  const leg = (root, f) => { const r = ikp(root, [f[0], -f[1] - (d.ANK ?? 2)], d.TH, d.SH, d.kb ?? -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < d.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(m, u2, u - d.T / 2), f2, v));
  const head = add(add(add(neck, u2, d.NK ?? 2), [p.hx || 0, p.hy || 0]), [0, 0]);
  return { hip, mid: m, neck, head, u1, u2, f1, f2, at, armN: arm(sh(d.shN ?? -0.5), p.an || [10, 10], p.anT), armF: arm(sh(d.shF ?? 1.5), p.af || [-10, 10], p.afT),
    legN: leg(add(hip, f1, d.hpN ?? 0.5), p.fn || [3, 0, 0]), legF: leg(add(hip, f1, d.hpF ?? -0.8), p.ff || [-3, 0, 0]) };
}
// K: { d, tw [hip, waist, chest], aw [shoulder, elbow, wrist], lw [hip, knee, ankle], R: { skin, body, arm, leg, foot },
//      hooks back lower torso mid head near front (k, g, p), hand(k, el, hand, far, p), foot(k, ankle, pitch, far, p) }
export function biped(k, K, p, o = {}) {
  const g = solveBiped(K.d, p), R = K.R, sep = K.sep ?? R.body[0];
  k.F.g = g;
  if(p.recast?.s.id==='stormharpy'){flight(k.F,p);return g;}
  const kit=harness(k.F,g,p,q=>k.F.P(q));
  kit?.back();
  const limb = (a, b, w0, w1, RR, far, extra = {}) => k.tube([a, b], [w0, w1], RR, { b: far ? -0.22 : 0, ...extra });
  const armDraw = (a, far) => { if(kit)return kit.arm(k.L,a,far);const RA = (far && R.armF) || R.arm || R.skin; limb(a.sh, a.el, K.aw[0] - (far ? 0.4 : 0), K.aw[1], RA, far); limb(a.el, a.hand, K.aw[1], K.aw[2], R.fore || RA, far); if (K.hand) K.hand(k, a.el, a.hand, far, p); else k.ball(a.hand, K.aw[2] * 0.62, K.aw[2] * 0.62, R.hand || R.skin, { b: far ? -0.2 : 0 }); };
  const legDraw = (l, far) => { if(kit)return kit.leg(k.L,l,far);const RL = R.leg || R.skin; limb(l.root, l.knee, K.lw[0] - (far ? 0.4 : 0), K.lw[1], RL, far); limb(l.knee, l.ankle, K.lw[1], K.lw[2], R.shin || RL, far); if (K.foot) K.foot(k, l.ankle, l.pitch, far, p); else footDefault(k, l.ankle, l.pitch, K.lw[2], R.foot || RL, far); };
  if (K.back) k.part(() => K.back(k, g, p), { sep: INK });
  if (!K.noFarArm && !p.noFarArm) k.part(() => { if (K.farItem) K.farItem(k, g, p, 'under'); armDraw(g.armF, true); if (K.farItem) K.farItem(k, g, p, 'over'); }, { sep });
  if (K.legs !== false) { k.part(() => legDraw(g.legF, true), { sep }); k.part(() => legDraw(g.legN, false), { sep, sepAll: true }); }
  if (K.lower) k.part(() => K.lower(k, g, p), { sep });
  k.part(() => { if(kit)return kit.chest(k.L);if (K.torso) K.torso(k, g, p); else torsoDefault(k, K, g, p); }, { sep, sepAll: true });
  if (K.mid) k.part(() => K.mid(k, g, p), { sep: INK });
  if (!o.noHead) k.part(() => kit ? kit.head(k.L,k.F.P(g.neck)) : K.head(k, g, p), { sep: INK, sepAll: true });
  if (K.weaponBack) k.part(() => K.weaponBack(k, g, p), { sep: INK });
  if (!p.noNearArm) k.part(() => armDraw(g.armN, false), { sep, sepAll: true });
  if (K.near) k.part(() => K.near(k, g, p), { sep: INK, sepAll: true });
  if (K.front) k.part(() => K.front(k, g, p));
  return g;
}
export const INK = OUTLINE;
export function torsoDefault(k, K, g, p) {
  const d = K.d, us = [-1, d.T * 0.5, d.T + 0.5], R = K.R.body, B = K.R.belly, bl = K.belly ?? 0.3;
  k.tube(us.map((u) => g.at(u, 0)), K.tw, R, { fn: B ? (s, u, t) => (s > bl ? band(B, t + 0.05, mid(B)) : undefined) : K.torsoFn ? (s, u, t, x, y) => K.torsoFn(s, u, t, x, y) : undefined });
}
export function footDefault(k, a, pitch, w, R, far) {
  const u = ray(pitch || 0), n = perp(u), toe = add(a, u, w + 2.5), heel = add(a, u, -1.5);
  k.poly([add(heel, n, -w * 0.4), add(a, n, -w * 0.6), add(toe, n, 0.2), add(toe, n, 1.6), add(heel, n, 1.6)], R, { i: mid(R) - (far ? 1 : 0) });
}

// ------------------------------------------------------------------------------------------------ the four-footed
// K.d: BL body length (hip to shoulder), BH hip height off the spine line, legs: BT BS (back thigh, shin), FT FS (front),
//   NK neck length, side (near legs this far forward of the far ones), TL [tail segment lengths]
// p: hip [x, height], tilt (deg, + = shoulders up), nb fb nf ff [x, height] foot targets, neck (deg above forward),
//    tail [bend per segment, deg], hx hy head offset, jaw (open, deg)
export function solveQuad(d, p) {
  const hip = [p.hip[0], -p.hip[1]], fw = dir(90 + (p.tilt || 0)), sh = add(hip, fw, d.BL), up = [fw[1], -fw[0]];
  const nk = dir(90 + (p.tilt || 0) + (p.neck ?? 20)), head = add(add(sh, nk, d.NK ?? 6), [p.hx || 0, p.hy || 0]);
  const lg = (root, f, l1, l2, bend) => { const r = ikp(root, [f[0], -f[1] - (d.ANK ?? 1)], l1, l2, bend); return { root, knee: r.mid, ankle: r.end }; };
  const s = d.side ?? 1.5;
  const legs = { fb: lg(add(hip, [-s * 0.3, 0], 1), p.fb || [-4, 0], d.BT, d.BS, d.kneeB ?? -1), ff: lg(add(sh, [-s * 0.3, 0], 1), p.ff || [d.BL - 3, 0], d.FT, d.FS, d.kneeF ?? 1),
    nb: lg(add(hip, [s * 0.3, 0.5], 1), p.nb || [-2, 0], d.BT, d.BS, d.kneeB ?? -1), nf: lg(add(sh, [s * 0.3, 0.5], 1), p.nf || [d.BL - 1, 0], d.FT, d.FS, d.kneeF ?? 1) };
  const tail = [add(hip, fw, -1)]; let a = 270 + (p.tilt || 0);
  (d.TL || []).forEach((l, i) => { a += (p.tail || [])[i] || 0; tail.push(add(tail[tail.length - 1], dir(a), l)); });
  return { hip, sh, fw, up, nk, head, legs, tail, mid: vlerp(hip, sh, 0.5) };
}
// K: { d, bw [hip, mid, chest] body widths, lw [thigh, knee, ankle], R: { body, belly, leg, tail }, tw [tail root, tip],
//      head(k, g, p), back/front/mid hooks (k, g, p), foot(k, ankle, far, p, front) }
export function quad(k, K, p) {
  const g = solveQuad(K.d, p), R = K.R, sep = K.sep ?? R.body[0], LG = R.leg || R.body;
  const leg = (l, far, front) => { const w = K.lw; k.tube([l.root, l.knee], [w[0] - (far ? 0.6 : 0), w[1]], LG, { b: far ? -0.22 : 0 }); k.tube([l.knee, l.ankle], [w[1], w[2]], LG, { b: far ? -0.22 : 0 });
    if (K.foot) K.foot(k, l.ankle, far, p, front); else { const s = far ? -1 : 0; k.poly([add(l.ankle, [-1.5, -0.5]), add(l.ankle, [3.5, 0.6]), add(l.ankle, [3.6, 1.6]), add(l.ankle, [-1.5, 1.6])], LG, { i: mid(LG) + s }); for (const x of [1.5, 3.5]) k.px(add(l.ankle, [x + 0.5, 1.4]), (R.claw || E.barn)[3 + s]); } };
  if (K.backFar) k.part(() => K.backFar(k, g, p), { sep });
  k.part(() => { for (const n of K.farLegs || ['fb', 'ff']) leg(g.legs[n], true, n.endsWith('f')); }, { sep });
  if (K.d.TL) k.part(() => { if (K.tail) K.tail(k, g, p); else chain(k, g.tail, K.tw[0], K.tw[1], R.tail || R.body, { fn: R.belly ? (s, u, t) => (s > 0.45 ? band(R.belly, t, mid(R.belly) - 1) : undefined) : undefined }); }, { sep });
  k.part(() => { const pts = [add(g.hip, g.fw, -2.5), g.mid, add(g.sh, g.fw, 2.5)]; k.tube(pts, K.bw, R.body, { hi: true, fn: R.belly ? (s, u, t) => (s > (K.bellyAt ?? 0.38) ? band(R.belly, t, mid(R.belly)) : K.bodyFn ? K.bodyFn(s, u, t) : undefined) : K.bodyFn }); if (K.mid) K.mid(k, g, p); }, { sep, sepAll: true });
  if (K.back) k.part(() => K.back(k, g, p), { sep: INK });
  k.part(() => { for (const n of K.nearLegs || ['nb', 'nf']) leg(g.legs[n], false, n.endsWith('f')); }, { sep, sepAll: true });
  k.part(() => { if (K.neck !== false) k.tube([add(g.sh, g.fw, 1), g.head], [K.nw ? K.nw[0] : K.bw[2] * 0.8, K.nw ? K.nw[1] : K.bw[2] * 0.6], R.body, { fn: R.belly ? (s, u, t) => (s > 0.4 ? band(R.belly, t, mid(R.belly)) : undefined) : undefined }); K.head(k, g, p); }, { sep, sepAll: true });
  if (K.front) k.part(() => K.front(k, g, p));
  return g;
}
// tail of a chain: widths taper; fn shading like tube
export function chain(k, pts, w0, w1, R, o = {}) { const ws = pts.map((_, i) => lerp(w0, w1, i / Math.max(1, pts.length - 1))); k.tube(pts, ws, R, o); }

// ------------------------------------------------------------------------------------------------ wings
// One wing from shoulder q. a: the arm's angle on screen (ray: 0 forward, -90 up, 180 back), fold 0..1 (1 = folded
// along the arm), chord: how deep the wing shows (1 face-on, small when seen edge-on). o.span [arm, hand], o.depth,
// o.kind 'feather' | 'membrane' | 'insect', R ramp, o.R2 second ramp (primaries, membrane), o.far darker
export function wing(k, q, a, chord, R, o = {}) {
  const [ua, ha] = o.span || [8, 10], dep = (o.depth ?? 8) * chord, bend = o.bend ?? 22, side = o.side ?? 1;
  const u1 = ray(a), wr = add(q, u1, ua), u2 = ray(a + bend * side * -1), tip = add(wr, u2, ha), tr = (pt, d) => add(pt, perp(ray(a)), d * side);
  const ii = o.far ? -1 : 0, R2 = o.R2 || R;
  if (o.kind === 'membrane') {
    // bony arm and fingers with the web stretched between them, scalloped trailing edge
    const f1 = add(wr, ray(a + 70 * side), dep * 1.1), f2 = add(wr, ray(a + 35 * side), (ha + dep) * 0.7);
    const pts = [q, wr, tip, vlerp(tip, f2, 0.55), add(vlerp(tip, f2, 0.5), perp(u2), 1.2 * side), f2, vlerp(f2, f1, 0.5), add(vlerp(f2, f1, 0.5), perp(ray(a + 50 * side)), 1 * side), f1, tr(q, dep * 0.6)];
    k.poly(pts, R2, { i: mid(R2) + ii });
    k.tube([q, wr, tip], [2.4, 1.8, 1], R, { i: mid(R) + 1 + ii }); k.line(wr, f1, R[mid(R) + ii]); k.line(wr, f2, R[mid(R) + ii]);
    return { wr, tip };
  }
  if (o.kind === 'insect') { k.poly([q, add(q, u1, ua * 0.4), tip, add(tip, perp(u2), dep * 0.5 * side), tr(add(q, u1, ua * 0.6), dep), tr(q, dep * 0.4)], R, { i: mid(R) + ii }); return { wr, tip }; }
  // feathers: coverts over the arm, a row of primaries off the hand, secondaries off the forearm
  const n = o.feathers ?? 6;
  for (let j = 0; j < n; j++) { const t = j / (n - 1), root = vlerp(tip, q, t * 0.9), fd = ray(a + side * (lerp(12, 88, t) + (o.splay || 0) * (1 - t))), L = lerp(ha * 0.75, dep, t) + (j === 0 ? 2 : 0);
    k.tube([root, add(root, fd, L)], [lerp(2.6, 3.2, t), 1.2], R2, { i: mid(R2) + ii - (j % 2 ? 0 : 0), flat: false }); }
  k.tube([q, wr, tip], [o.arm ?? 4, 3, 1.6], R, { i: mid(R) + ii, hi: !o.far });
  return { wr, tip };
}

// ------------------------------------------------------------------------------------------------ animation
// a frame: dur (ticks at 60/s), pose (merged over the kind's base), extra (o: draw options, adv: px travelled)
export const fr = (dur, p = {}, x = {}) => ({ dur, p, ...x });
// in-betweens: n blended poses inserted between each pair of keys, the key's duration shared out
export function tween(keys, n = 1, loop = false) {
  const out = []; keys.forEach((a, i) => { const b = keys[i + 1] || (loop ? keys[0] : null); if (!b || !n) { out.push(a); return; }
    const d = Math.max(1, Math.round(a.dur / (n + 1))); out.push({ ...a, dur: d }); for (let j = 1; j <= n; j++) out.push({ ...a, dur: j === n ? Math.max(1, a.dur - d * n) : d, p: blend(a.p, b.p, j / (n + 1)) }); });
  return out;
}
// a cycle from a function of phase 0..1: n frames of dur ticks each
export const cycle = (n, dur, f) => Array.from({ length: n }, (_, i) => fr(dur, f(i / n, i)));
export const S = (t) => Math.sin(t * Math.PI * 2), Cc = (t) => Math.cos(t * Math.PI * 2);
// a biped's walk: stride (px), lift, bob, arm swing, n frames of dur; returns frames and the speed that keeps feet planted
export function walkBiped(base, o = {}) {
  const st = o.stride ?? 8, lift = o.lift ?? 3, bob = o.bob ?? 1, sw = o.swing ?? 22, n = o.n ?? 8, dur = o.dur ?? 6, hip = base.hip;
  const foot = (t) => { t = ((t % 1) + 1) % 1; return t < 0.5 ? [st / 2 - (t / 0.5) * st, 0, 0] : [-st / 2 + ((t - 0.5) / 0.5) * st, Math.sin(((t - 0.5) / 0.5) * Math.PI) * lift, -12 * Math.sin(((t - 0.5) / 0.5) * Math.PI)]; };
  const frames = cycle(n, dur, (t) => {
    const a = foot(t), b = foot(t + 0.5), up = Math.abs(Math.cos(t * Math.PI * 2)) * bob;
    const p = { hip: [hip[0] + (o.sway ?? 0) * S(t), hip[1] - bob + up], fn: [a[0] + (o.fx ?? 0), a[1], a[2]], ff: [b[0] + (o.fx ?? 0), b[1], b[2]], lean: (base.lean || 0) + (o.leanK ?? 0) * Math.abs(S(t)) };
    if (sw) { p.an = [(base.an || [0, 10])[0] - sw * S(t), (base.an || [0, 10])[1] + (o.elbow ?? 8) * (0.5 + 0.5 * S(t))]; if (!o.keepFar) p.af = [(base.af || [0, 10])[0] + sw * S(t), (base.af || [0, 10])[1] + (o.elbow ?? 8) * (0.5 - 0.5 * S(t))]; }
    if (o.extra) Object.assign(p, o.extra(t));
    return p;
  });
  return { loop: true, frames, speed: +(st / ((n * dur) / 2)).toFixed(3) };
}
// a four-footed walk (diagonal pairs) or a gallop (o.gallop: pairs front and back)
export function walkQuad(base, d, o = {}) {
  const st = o.stride ?? 8, lift = o.lift ?? 2.5, n = o.n ?? 8, dur = o.dur ?? 5, bob = o.bob ?? 0.8;
  const foot = (t, x0) => { t = ((t % 1) + 1) % 1; const sw = o.duty ?? 0.5; return t < sw ? [x0 + st / 2 - (t / sw) * st, 0] : [x0 - st / 2 + ((t - sw) / (1 - sw)) * st, Math.sin(((t - sw) / (1 - sw)) * Math.PI) * lift]; };
  const B = base.nb ? base : { ...base, nb: [-2, 0], fb: [-4, 0], nf: [d.BL - 1, 0], ff: [d.BL - 3, 0] };
  const ph = o.gallop ? [0, 0.1, 0.5, 0.6] : [0, 0.5, 0.25, 0.75];
  const frames = cycle(n, dur, (t) => {
    const p = { hip: [base.hip[0], base.hip[1] + bob * Cc(t * 2) * 0.5], nb: foot(t + ph[0], B.nb[0]), fb: foot(t + ph[1], B.fb[0]), nf: foot(t + ph[2], B.nf[0]), ff: foot(t + ph[3], B.ff[0]) };
    if (o.extra) Object.assign(p, o.extra(t));
    return p;
  });
  return { loop: true, frames, speed: +(st / ((n * dur) * (o.duty ?? 0.5))).toFixed(3) };
}
// The traversal leap every walking kind plays (the core runs it through a hop, a ledge, a gap, a drop, a vault or a
// backstep): jump = [0] the takeoff crouch, weight low and the arms back; [1] rising, the knees tucked up and the arms
// carried forward; [2] falling, the feet reaching down for the floor and the arms up for balance. land = an impact squash
// (4 ticks) and the recovery (6). Feet stay on the frame's origin. A hand that holds something (anT / afT in the base)
// keeps its grip and only rides with the body; a free arm swings. o: { k (how far it bends, 0.4 a heavy body that barely
// leaves the floor .. 1.2 a spring), crouch / rise / fall / squash / settle (keys laid over each drawing) }
export function leapBiped(base, o = {}) {
  const k = o.k ?? 1, [hx, H] = base.hip, l0 = base.lean || 0, fn = base.fn || [3, 0, 0], ff = base.ff || [-3, 0, 0];
  const arm = (dh, an, af) => ({ ...(base.anT ? { anT: [base.anT[0], base.anT[1] + dh, base.anT[2] ?? 1] } : { an }), ...(base.afT ? { afT: [base.afT[0], base.afT[1] + dh, base.afT[2] ?? 1] } : { af }) });
  const dc = -H * 0.26 * k, dr = H * 0.06 * k;
  const jump = { frames: [
    fr(6, { hip: [hx - 1, H + dc], lean: l0 + 16 * k, curl: (base.curl || 0) + 6 * k, ...arm(dc, [-38 * k, 40], [-26 * k, 40]), fn: [fn[0] + 1, 0, -6], ff: [ff[0], 0, -6], ...(o.crouch || {}) }),
    fr(6, { hip: [hx, H + dr], lean: l0 + 6 * k, ...arm(dr, [96, 24], [78, 32]), fn: [fn[0] + 3 * k, H * 0.42 * k, 40 * k], ff: [ff[0] - 2 * k, H * 0.3 * k, 60 * k], ...(o.rise || {}) }),
    fr(6, { hip: [hx, H + dr * 0.5], lean: l0 - 4 * k, ...arm(dr * 0.5, [138, -18], [118, -10]), fn: [fn[0] + 2 * k, 1, -10 * k], ff: [ff[0] - 1, H * 0.14 * k, 12 * k], ...(o.fall || {}) })] };
  const ds = -H * 0.3 * k;
  const land = { frames: [
    fr(4, { hip: [hx + 1, H + ds], lean: l0 + 22 * k, curl: (base.curl || 0) + 8 * k, ...arm(ds, [44, 34], [30, 34]), fn: [fn[0] + 1, 0, 0], ff: [ff[0], 0, 0], ...(o.squash || {}) }),
    fr(6, { hip: [hx, H + ds * 0.3], lean: l0 + 6 * k, ...arm(ds * 0.3, base.an || [10, 20], base.af || [-6, 20]), ...(o.settle || {}) })] };
  return { jump, land };
}
// the same for four feet (solveQuad's pose): the haunches sink and the hind feet come in under it; stretched out rising
// with the forefeet folded up; nose down falling with the forefeet reaching for the floor; the forehand takes the landing
export function leapQuad(base, o = {}) {
  const k = o.k ?? 1, [hx, h] = base.hip, t0 = base.tilt || 0, ft = (n, d) => (base[n] || d);
  const nb = ft('nb', [-2, 0]), fb = ft('fb', [-4, 0]), nf = ft('nf', [12, 0]), ff = ft('ff', [10, 0]);
  const jump = { frames: [
    fr(6, { hip: [hx - 1, h * (1 - 0.24 * k)], tilt: t0 + 6 * k, nb: [nb[0] + 3 * k, 0], fb: [fb[0] + 3 * k, 0], nf: [nf[0], 0], ff: [ff[0], 0], ...(o.crouch || {}) }),
    fr(6, { hip: [hx, h + 3 * k], tilt: t0 + 10 * k, nf: [nf[0] + 4 * k, h * 0.9 * k], ff: [ff[0] + 3 * k, h * 0.78 * k], nb: [nb[0] - 6 * k, h * 0.5 * k], fb: [fb[0] - 7 * k, h * 0.58 * k], ...(o.rise || {}) }),
    fr(6, { hip: [hx, h + 1 * k], tilt: t0 - 8 * k, nf: [nf[0] + 3 * k, 0.5], ff: [ff[0] + 2 * k, 1.5], nb: [nb[0] + 1, h * 0.42 * k], fb: [fb[0], h * 0.48 * k], ...(o.fall || {}) })] };
  const land = { frames: [
    fr(4, { hip: [hx + 1, h * (1 - 0.28 * k)], tilt: t0 - 6 * k, nf: [nf[0] + 1, 0], ff: [ff[0] + 1, 0], nb: [nb[0] + 2, 0], fb: [fb[0] + 2, 0], ...(o.squash || {}) }),
    fr(6, { hip: [hx, h * (1 - 0.08 * k)], tilt: t0 - 2 * k, ...(o.settle || {}) })] };
  return { jump, land };
}

// the same leap for a kind on the plate rig (tools/art/foes/_plate.mjs): stand is the rig's stance, P its pose maker, f
// its frame maker. Hands that hold the weapon ride with the body (anT, afT); `both` keeps the off hand on the haft
export function plateLeap(stand, P, f, o = {}) {
  const k = o.k ?? 1, [hx, H] = stand.hip, l0 = stand.lean || 0, c0 = stand.curl || 0, fn = stand.fn || [5, 0, 0], ff = stand.ff || [-6, 0, 0];
  const hands = (dy, dx = 0) => ({ ...(stand.anT ? { anT: [stand.anT[0] + dx, stand.anT[1] + dy] } : {}), ...(stand.afT && stand.both === undefined ? { afT: [stand.afT[0] + dx, stand.afT[1] + dy] } : {}) });
  const dc = -H * 0.22 * k, dr = H * 0.05 * k, ds = -H * 0.26 * k;
  const jump = { loop: false, frames: [
    f(6, P({ hip: [hx - 1, H + dc], lean: l0 + 14 * k, curl: c0 + 4 * k, ...hands(dc * 1.1, 1), fn: [fn[0] + 1, 0, -6], ff: [ff[0], 0, -6], ...(o.crouch || {}) })),
    f(6, P({ hip: [hx, H + dr], lean: l0 + 5 * k, ...hands(dr + 3 * k, 1), fn: [fn[0] + 3 * k, H * 0.4 * k, 36 * k], ff: [ff[0] - 2 * k, H * 0.28 * k, 56 * k], ...(o.rise || {}) })),
    f(6, P({ hip: [hx, H + dr * 0.5], lean: l0 - 3 * k, ...hands(dr * 0.5 + 2 * k), fn: [fn[0] + 2 * k, 1, -10 * k], ff: [ff[0] - 1, H * 0.12 * k, 12 * k], ...(o.fall || {}) }))] };
  const land = { loop: false, frames: [
    f(4, P({ hip: [hx + 1, H + ds], lean: l0 + 18 * k, curl: c0 + 6 * k, ...hands(ds * 1.05, 2), fn: [fn[0] + 1, 0, 0], ff: [ff[0], 0, 0], ...(o.squash || {}) })),
    f(6, P({ hip: [hx, H + ds * 0.3], lean: l0 + 5 * k, ...hands(ds * 0.3), ...(o.settle || {}) }))] };
  return { jump, land };
}

// the closing frames of a death: what is left breaks up and is gone
export const fade = (last, n = 3, dur = 5) => Array.from({ length: n }, (_, j) => ({ ...last, dur, o: { ...(last.o || {}), dissolve: (j + 1) / (n + 1) } }));

// ------------------------------------------------------------------------------------------------ baking
// KINDS[id] = { cell: [w, h, ox, oy], base, draw(k, p, o), anims() -> { name: { loop, frames, hit, box, speed, ... } },
//               shots: { name: { angles: [deg...] | null, n: frames, draw(k, angle, f) } } }
export function bakeFamily(KINDS, o = {}) {
  const atlas = new Atlas(1024), meta = { kinds: {}, shots: {} }, preview = [];
  for (const [id, K] of Object.entries(KINDS)) {
    const A0 = K.anims(), L = K.leap && !A0.jump ? K.leap(K.base, A0) : null, A = L ? { ...A0, jump: L.jump, ...(A0.land && A0.land.frames.length === 2 ? {} : { land: L.land, ...(A0.land ? { pland: A0.land } : {}) }) } : A0, M = (meta.kinds[id] = {}), seen = new Map(); let n = 0;
    for (const [an, spec] of Object.entries(A)) {
      const m = (M[an] = { frames: [], dur: [], loop: !!spec.loop });
      for (const key of ['hit', 'box', 'speed', 'hits', 'end', 'adv']) if (spec[key] !== undefined) m[key] = spec[key];
      spec.frames.forEach((f, i) => {
        const pose = { ...K.base, ...f.p }, key = JSON.stringify([pose, f.o || 0]); let h = seen.get(key);
        if (!h) {
          const k = new Pen(...(K.cell || [128, 112, 56, 96])); K.draw(k, pose, f.o || {}); k.finish({ ...(K.finish || {}), ...(f.o || {}) });
          const name = `${id}${n++}`; atlas.add(name, k.F.img, { ox: k.F.ox, oy: k.F.oy });
          register(atlas,k.F,pose,q=>{
            const pen=new Pen(...(K.cell||[128,112,56,96]));
            K.draw(pen,q,f.o||{});
            if(q.recast&&!pen.F.recast&&pen.F.g&&['icewraith','woodwraith','windwraith','sleetsprite'].includes(id))apparition(pen,q);
            pen.finish({...K.finish,...f.o});
            return pen.F;
          });
          h = { name, img: k.F.img, ox: k.F.ox, oy: k.F.oy, marks: k.marks }; seen.set(key, h);
        }
        m.frames.push(h.name); m.dur.push(f.dur);
        if (spec.hit !== undefined && (Array.isArray(spec.hit) ? spec.hit.includes(i) : spec.hit === i)) { const mk = h.marks[spec.from || 'fire']; if (mk) (m.at || (m.at = [])).push([mk[0], mk[1]]); }
        preview.push({ kind: id, anim: an, i, img: h.img, ox: h.ox, oy: h.oy });
      });
      if (m.at && m.at.length === 1) m.at = m.at[0];
    }
    for (const [sn, S0] of Object.entries(K.shots || {})) {
      const angs = S0.angles || [0], nf = S0.n || 1, list = [];
      angs.forEach((a, ai) => { const row = []; for (let f = 0; f < nf; f++) { const k = new Pen(...(S0.cell || [64, 64, 32, 32])); k.part(() => S0.draw(k, a, f)); k.finish({ clip: false, selout: S0.selout ?? false, ...(S0.finish || {}) }); const name = `${id}~${sn}${ai}_${f}`; atlas.add(name, k.F.img, { ox: k.F.ox, oy: k.F.oy }); row.push(name); preview.push({ kind: id, anim: '*' + sn, i: ai * nf + f, img: k.F.img, ox: k.F.ox, oy: k.F.oy }); } list.push(row); });
      meta.shots[`${id}.${sn}`] = { angles: S0.angles ? angs : null, frames: list, dur: S0.dur || 4 };
    }
  }
  return { atlas, meta, preview };
}
// the nine angles of the right half-circle, -90 (up) .. 90 (down): the left half is these mirrored
export const HALF = [-90, -67.5, -45, -22.5, 0, 22.5, 45, 67.5, 90];

// ------------------------------------------------------------------------------------------------ the contact sheet
const FONT = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', ' ': '000000000000000', '-': '000000111000000', '_': '000000000000111', '.': '000000000000010', ':': '000010000010000', '*': '000101010101000', '/': '001001010100100', '(': '010100100100010', ')': '010001001001010', ',': '000000000010100' };
export function text(img, x, y, s, c) { for (const ch of String(s).toUpperCase()) { const g = FONT[ch] || FONT[' ']; for (let i = 0; i < 15; i++) if (g[i] === '1') img.px(x + (i % 3), y + ((i / 3) | 0), c); x += 4; } return x; }
// every frame of every animation of each kind, labelled, on alternating cells; one block of rows per kind
export function contactSheet(preview, names = {}, o = {}) {
  const kinds = [...new Set(preview.map((p) => p.kind))], pad = 3, maxW = o.width || 1000, lab = C('#e8e0c8'), dim = C('#9a94ac'), bgA = C('#24223f'), bgB = C('#2c2848'), bgH = C('#141024');
  const blocks = []; let H = 0;
  for (const kd of kinds) {
    const ps = preview.filter((p) => p.kind === kd); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of ps) { const b = p.img.bounds(); if (!b) continue; x0 = Math.min(x0, b.x - p.ox); x1 = Math.max(x1, b.x + b.w - p.ox); y0 = Math.min(y0, b.y - p.oy); y1 = Math.max(y1, b.y + b.h - p.oy); }
    const cw = Math.max(x1 - x0 + pad * 2, 26), ch = y1 - y0 + pad * 2 + 7, cells = []; let x = 4, y = H + 10, last = null;
    for (const p of ps) { const lead = p.anim !== last; if (lead && last !== null) x += 4; if (x + cw > maxW) { x = 4; y += ch + 2; } cells.push({ p, x, y, lead }); x += cw; last = p.anim; }
    blocks.push({ kd, cells, top: H, cw, ch, x0, y0 }); H = y + ch + 8;
  }
  const img = new Img(maxW + 8, H + 2).clear(bgH);
  for (const b of blocks) {
    text(img, 4, b.top + 2, `${b.kd}  ${names[b.kd] || ''}`, lab);
    b.cells.forEach((c, j) => { img.rect(c.x, c.y, b.cw, b.ch, j & 1 ? bgA : bgB); if (c.lead) text(img, c.x + 1, c.y + 1, c.p.anim, dim); img.blit(c.p.img, c.x + pad - b.x0 - c.p.ox, c.y + 7 + pad - b.y0 - c.p.oy); });
  }
  return img;
}
// a local frame at q turned by deg (0 = facing forward): L(x, y) is the world point x ahead and y below in that frame
export const loc = (q, deg = 0) => { const f = ray(deg), d = [-f[1], f[0]]; return (x, y = 0) => [q[0] + f[0] * x + d[0] * y, q[1] + f[1] * x + d[1] * y]; };
// the same, scaled by s about q
export const locS = (q, deg, s = 1) => { const L = loc(q, deg); return (x, y = 0) => L(x * s, y * s); };
// a quadratic curve a -> b pulled toward c, n segments
export const bez = (a, c, b, n = 6) => Array.from({ length: n + 1 }, (_, j) => { const t = j / n; return [lerp(lerp(a[0], c[0], t), lerp(c[0], b[0], t), t), lerp(lerp(a[1], c[1], t), lerp(c[1], b[1], t), t)]; });
// the arc a blade's tip leaves, a0 -> a1 (ray degrees) around the hand at radius r
export function arcSmear(k, h, sm, r) { const pts = []; for (let j = 0; j <= 4; j++) pts.push(add(h, ray(lerp(sm[0], sm[1], j / 4)), r)); k.smear(pts, [0.5, 1.5, 2.5, 3.5, 4]); }
// which side of a wing's arm its membrane or feathers trail on, so they always fall behind (toward the tail)
export const trail = (a) => (-Math.sin((a * Math.PI) / 180) < 0 ? 1 : -1);

// a biped's death: struck back, knees go, down on its face (d: the pose it lies in), and it breaks up
export const down = (o) => ({ hip: [2, 4.5], lean: 88, curl: 0, ha: 12, anT: [24, 1], afT: [21, 1], fn: [-14, 0.5, 0], ff: [-16, 0.5, 0], ...o });
export const bipedDeath = (H, d, o = {}) => [fr(5, { hip: [-2, H], lean: -10, curl: -8, ha: -18, an: [120, 30], af: [100, 30], mo: 1, jaw: 20, ...o.a }), fr(7, { hip: [-1, H * 0.65], lean: 20, curl: 12, ha: 4, an: [30, 20], af: [20, 20], fn: [5, 0, 0], ff: [-4, 0, 0], ...o.b }),
  fr(6, { hip: [0, H * 0.4], lean: 50, curl: 12, ha: 8, an: [60, 10], af: [50, 10], fn: [-6, 0, 0], ff: [-8, 0, 0], ...o.b }), fr(30, d), ...fade(fr(5, d))];


// ================================================================================================ kin of the hero
// Beside the biped above (which the deep, the drakes, the demons, the frost and the sky keep as it is): a body of the
// HERO'S construction for the things of the Gallowswood that are, or were, men (ghouls, lycans, the river folk). His
// skeleton (tools/art/folkrig.mjs solve: the same torso, shoulders at his places, his three-quarter view), limbs in his
// hard bands with a lit edge and a shadow edge, separation lines, hands pixelled as grids and mirrored (never turned),
// heads pixelled on grids of his head's size. What is monstrous is built on to that: a longer forearm, a deeper chest,
// a wolf's leg that stands on its toes, a webbed foot.
export { planes, bodyPt, edgeAt, HB0, HSTAND, hband, heroSolve };
const ixr = (R, i) => R[clamp(i, 0, R.length - 1)];
// ---- hands: H h d = lit, mid, shade of the skin; c = the claw; w = web. Drawn pointing level (r), down (d) and on the
// diagonal (dr); the other five ways are mirror images.
export const PAWS = {
  claw: { d: ['.Hhd.', 'Hhhdd', 'hhhdd', 'c.c.c', 'c.c.c'], r: ['.Hh.cc', 'Hhhh..', 'hhhdcc', 'hhdd..', '.dd.cc'], dr: ['.Hh...', 'Hhhhc.', 'hhhd.c', '.ddhc.', '..c..c', '...c..'] },
  rake: { d: ['.Hhd.', 'Hhhdd', 'hhhdd', 'c.c.c', 'c.c.c', 'c.c.c'], r: ['.Hh.ccc', 'Hhhh...', 'hhhdccc', 'hhdd...', '.dd.ccc'], dr: ['.Hh....', 'Hhhhc..', 'hhhd.c.', '.ddhc.c', '..c.c..', '...c.c.', '.....c.'] },   // the claws spread for the blow
  paw: { d: ['.HHhd.', 'HHhhdd', 'Hhhhdd', 'hhhddd', 'c.cc.c', 'c.c..c'], r: ['.HHh.c.', 'HHhhhcc', 'Hhhhh..', 'hhhddcc', 'hhddd..', '.ddd.cc'], dr: ['.HHh...', 'HHhhh.c', 'Hhhhhc.', 'hhhhd.c', '.hddhc.', '..c.c..', '.c..c..'] },   // a wolf's hand: broad, padded, hooked
  web: { d: ['.Hhd.', 'Hhhdd', 'hwhwd', 'hwhwh', 'h.h.h'], r: ['.Hhhhh', 'Hhhww.', 'hhhhhh', 'hddww.', '.ddhhh'], dr: ['.Hh...', 'Hhhhh.', 'hhhwwh', '.hwhw.', '.hwwh.', '..h.h.'] },   // long fingers with skin between them
  slack: { d: ['Hhd', 'Hhd', 'hhd', 'hhd', '.d.'], r: ['HHHh.', 'hhhhd', 'ddd..'], dr: ['Hh..', 'hHh.', '.hhd', '..dd'] },
};
const flipRows = (rows, fx, fy) => { let r = rows.map((q) => (fx ? [...q.padEnd(Math.max(...rows.map((z) => z.length)), '.')].reverse().join('') : q)); if (fy) r = r.reverse().map((q) => q.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
const PAWC = new Map();
export function pawImg(shape, u, R, far, claw, web) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, H = PAWS[shape] || PAWS.claw, key = shape + o + far + R[0] + R[R.length - 1] + (claw ? claw[0] : 0) + (web ? web[0] : 0);
  if (PAWC.has(key)) return PAWC.get(key);
  const rows = [flipRows(H.r, 0, 0), flipRows(H.dr, 0, 0), H.d, flipRows(H.dr, 1, 0), flipRows(H.r, 1, 0), flipRows(H.dr, 1, 1), flipRows(H.d, 0, 1), flipRows(H.dr, 0, 1)][o];
  const n = R.length - 1, f = far ? 1 : 0, C2 = claw || R, W2 = web || R, im = grid(rows, { H: ixr(R, n - f), h: ixr(R, n - 1 - f), d: ixr(R, n - 2 - f), c: ixr(C2, C2.length - 1 - f), w: ixr(W2, W2.length - 2 - f) });
  PAWC.set(key, im); return im;
}
// ---- heads: grids on his skull (ten columns by eleven rows from the crown to the jaw, the neck under column 10; a
// muzzle or a crest may run wider). set = { shut: rows, open: rows } (the jaw dropped): each cut to three angles by
// sliding rows (folkrig headSet) and laid on its side by a quarter turn for a body lying on its back.
export function beastHead(set, legend, o = {}) {
  const pivot = o.pivot || [10, 11], out = {};
  for (const [m, rows] of Object.entries(set)) {
    const H = headSet(rows, legend, { n: {}, ...(o.faces || {}) }, pivot, { top: o.top ?? 3, jaw: o.jaw ?? 8 }), w = Math.max(...rows.map((r) => r.length));
    const side = Array.from({ length: w }, (_, r) => rows.map((row) => row[w - 1 - r] || '.').join(''));
    H.tilt.lie = {}; for (const [fk, map] of Object.entries({ n: {}, ...(o.faces || {}) })) H.tilt.lie[fk] = grid(side, { ...legend, ...map });
    H.liePivot = [pivot[1], w - 1 - pivot[0]]; out[m] = H;
  }
  return out;
}
// the old biped's pose words (hip, lean, curl, an / af, anT / afT, fn / ff, ha...) on his skeleton: s scales the old
// body's lengths to his, ank is his ankle's height; a body still under the earth keeps its legs under it
export function fromBiped(p, s, o = {}) {
  const ank = o.ank ?? 3, hh = p.hip[1] * s, deep = hh < (o.deep ?? 8), ft = (q, d) => { q = q || d; return deep ? [q[0] * s, hh - (o.leg ?? 24), 0] : [q[0] * s, ank + q[1] * s, q[2] || 0]; }, tg = (q) => (q ? [q[0] * s, -q[1] * s] : undefined);
  return { ...p, hip: [p.hip[0] * s, hh], lean: (p.lean || 0) + (p.curl || 0) * (o.curl ?? 0.6), an: p.an || [10, 10], af: p.af || [-10, 10], hnA: tg(p.anT), hfA: tg(p.afT), elN: p.anT ? p.anT[2] : undefined, elF: p.afT ? p.afT[2] : undefined,
    fn: ft(p.fn, [3, 0, 0]), ff: ft(p.ff, [-3, 0, 0]), air: p.air || deep || undefined, hd: (p.ha || 0) + ((p.lean || 0) + (p.curl || 0) - (o.level ?? 40)) * (o.nod ?? 0.5) };
}
// K: { B (his build: folkrig B0 with torso, ua, fa, th, sh, wd, k, belly, tk (the trunk's scale)), R: { skin, arm, leg,
//   claw, web }, si (the skin's body step), aw / lw (limb widths as a share of his), torso(c) (colours a cell of his
//   trunk: c = { u, v, back, front, e, p }), head: beastHead(...), mouth(p) -> 'shut' | 'open', hand(p, far) -> a PAWS
//   shape, leg: 'man' | 'wolf' | 'frog', foot(k, T, leg, far, p), hooks back / lower / mid / over / front (k, g, p, T) }
export function kin(k, K, p, o = {}) {
  const B = K.B, F = k.F, g = heroSolve(p, B), T = (q) => F.P(q), R = K.R, S = R.skin, sep = K.sep ?? S[0], kk = B.k || 1, tk = B.tk || 1;
  F.g = g;
  const kit=harness(F,g,p,T);
  kit?.back();
  g.at = (u, v = 0) => bodyPt(g, u * tk, v * tk);
  const si = K.si ?? clamp(Math.floor((S.length - 1) / 2), 1, S.length - 2);
  const arm = (a, far) => { if(kit)return kit.arm(k.L,a,far);const L = k.L, RA = R.arm || S, d = sub(a.hand, a.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], i = clamp(si - (far ? 1 : 0), 0, RA.length - 2), sh = hband(RA, i, far ? { hi: 0.55, lo: 0.3 } : { hi: 0.6, lo: 0.34 }), m = kk * (K.aw || 1);
    const w = (far ? [5, 4.6, 3.8, 3.2] : [6.6, 5.4, 4.2, 3.4]).map((v) => v * m);
    ribbon(L, [T(add(a.sh, [0, 0.3])), T(vlerp(a.sh, a.el, 0.4)), T(a.el)], [w[0], w[1], w[2]], sh);
    ribbon(L, [T(a.el), T(vlerp(a.el, a.hand, 0.45)), T(add(a.hand, u, -1))], [w[2], w[2] * (K.fore ?? 1), w[3]], sh);
    if (K.armOver) K.armOver(k, a, u, far, p, T);
    const im = pawImg(K.hand ? K.hand(p, far) : 'claw', u, R.hand || S, far, R.claw, R.web), c = T(add(a.hand, u, K.handOff ?? 1.6)); L.blit(im, Math.round(c[0] - im.w / 2), Math.round(c[1] - im.h / 2));
    if (!far) { const q = T(add(a.sh, [0.5, -2.2 * m])); L.px(q[0], q[1], ixr(RA, i + 2)); const q2 = T(add(a.sh, [1.5, -1.6 * m])); L.px(q2[0], q2[1], ixr(RA, i + 1)); } };
  const leg = (l, far) => { if(kit)return kit.leg(k.L,l,far);const L = k.L, RL = R.leg || S, i = clamp(si - (far ? 1 : 0), 0, RL.length - 2), m = kk * (K.lw || 1), sh = hband(RL, i, { hi: 0.45, lo: 0.4 });
    if (K.leg === 'wolf') {   // on its toes: the thigh forward to the stifle, the shin back to the hock, the long foot down to the pad
      ribbon(L, [T(l.root), T(vlerp(l.root, l.knee, 0.5)), T(l.knee)], [8.4 * m, 7.6 * m, 5.4 * m], sh);
      ribbon(L, [T(l.knee), T(vlerp(l.knee, l.hock, 0.5)), T(l.hock)], [5.6 * m, 4.6 * m, 3.4 * m], sh);
      ribbon(L, [T(l.hock), T(l.ankle)], [3.4 * m, 3 * m], hband(RL, i, { hi: 0.5, lo: 0.3 }));
    } else {
      ribbon(L, [T(l.root), T(vlerp(l.root, l.knee, 0.45)), T(l.knee)], [7.2 * m, 6.4 * m, 5.2 * m], sh);
      ribbon(L, [T(l.knee), T(vlerp(l.knee, l.ankle, 0.4)), T(l.ankle)], [5.2 * m, 5 * m * (K.calf ?? 1), 3.8 * m], sh);
    }
    if (K.legOver) K.legOver(k, l, far, p, T);
    K.foot(k, T, l, far, p, i);
    if (!far) { const d = sub(l.ankle, l.knee), n = [-d[1], d[0]], nl = len(n) || 1, bk = n[0] <= 0 ? 1 : -1, q = T(add(l.knee, n, (-bk * 1.5) / nl)); L.px(q[0], q[1], ixr(RL, i + 1)); } };
  // a wolf's leg: his two-bone solve reaches the hock (above and behind the pad), and the foot runs from there to the toes
  if (K.leg === 'wolf') for (const l of [g.legN, g.legF]) {
    const src = l === g.legN ? p.fn : p.ff, pad = [src[0], -Math.max(src[1], p.air ? -99 : 1.2)], a = ((src[2] || 0) * Math.PI) / 180, mt = (K.meta ?? 10) * tk, hock = [pad[0] - Math.cos(a) * mt * 0.42 - Math.sin(a) * mt * 0.5, pad[1] - Math.cos(a) * mt * 0.9 + Math.sin(a) * mt * 0.3];
    const r = ikp(l.root, hock, B.th, B.sh, p.kw ?? -1); l.knee = r.mid; l.hock = r.end; l.ankle = add(r.end, sub(pad, hock)); }
  if (K.back) k.part(() => K.back(k, g, p, T), { sep: K.backSep ?? sep });
  const farArm = () => arm(g.armF, true);
  if (!p.afFront) k.part(farArm, { sep });
  if (K.legs !== false) { k.part(() => leg(g.legF, true), { sep }); k.part(() => leg(g.legN, false), { sep }); }
  if (K.lower) k.part(() => K.lower(k, g, p, T), { sep: K.lowerSep ?? sep });
  k.part(() => { if(kit)return kit.chest(k.L);const br = p.br || 0, wd = B.wd || 0, belly = B.belly || 0, c0 = F.P(bodyPt(g, 8 * tk, 0)), r = 22 * tk + 8 + wd;
    k.L.fill(c0[0] - r, c0[1] - r, c0[0] + r, c0[1] + r, (x, y) => {
      const w = [x + 0.5 - F.ox - g.hip[0], y + 0.5 - F.oy - g.hip[1]], u = (w[0] * g.up[0] + w[1] * g.up[1]) / tk, v = (w[0] * g.fr[0] + w[1] * g.fr[1]) / tk;
      if (u < -1.6 || u > 17.6) return 0;
      const sh = 6.2 + br * 0.4 + wd;
      const back = (u < 4 ? -5 : u < 11 ? lerp(-5, -6, (u - 4) / 7) : u < 13 ? lerp(-6, -6.8, (u - 11) / 2) : u < 15.6 ? -6.8 : lerp(-6.8, -3.6, (u - 15.6) / 2)) - (u < 15.6 ? wd * (K.hump ? clamp(u / 9) : 1) : wd * clamp((17.6 - u) / 2));
      const front = (u < 4 ? 4.4 : u < 13 ? lerp(4.4, 5.4 + br * 0.4, (u - 4) / 9) : u < 15.8 ? lerp(5.4 + br * 0.4, sh - wd, (u - 13) / 2.8) : lerp(sh - wd, 4, (u - 15.8) / 1.8)) + (u < 15.8 ? wd * (K.chest ? clamp((u - 2) / 8) : 1) : wd * clamp((17.6 - u) / 1.8)) + belly * Math.max(0, 1 - ((u - 6) / 6) ** 2);
      if (v < back || v > front) return 0;
      return K.torso({ u, v, back, front, e: edgeAt(u, 0, 0), p, x, y });
    }); }, { sep });
  if (K.mid) k.part(() => K.mid(k, g, p, T), { sep: K.midSep ?? sep });
  if (!o.noHead) {
    const hd = p.hd || 0, hk = p.headK || (p.lie ? 'lie' : hd < -14 ? 'up' : hd > 12 ? 'down' : 'level'), H = K.head[K.mouth ? K.mouth(p) : 'shut'] || K.head.shut, tl = H.tilt[hk], im = tl[p.face || 'n'] || tl.n, pv = hk === 'lie' ? H.liePivot : H.pivot;
    const hb = T(add(add(add(g.neck, g.up, (K.neckUp ?? 3.3) * tk), g.fr, (K.neckFr ?? 0.6) * tk), [p.hx || 0, p.hy || 0])), hx = Math.round(hb[0] - pv[0]), hy = Math.round(hb[1] - pv[1]);
    if (K.neck !== false) k.part(() => ribbon(k.L, [T(add(add(g.neck, g.up, -1.5), g.fr, 0.4)), T(add(add(g.neck, g.up, 4.6 * tk), g.fr, 0.8))], [(K.neckW ?? 5) * kk + 0.6, (K.neckW ?? 5) * kk], (s2) => ixr(S, si + (s2 < -0.3 ? -1 : s2 > 0.5 ? 1 : 0)), { flat: true }));
    k.part(() => { if(kit)return kit.head(k.L,hb);k.L.blit(im, hx, hy); if (K.headOver) K.headOver(k, g, p, T, [hx - F.ox, hy - F.oy], hk); }, { sep: K.headSep ?? sep });
    g.headAt = [hx - F.ox, hy - F.oy]; g.hk = hk;
    if (K.fire) { const q = K.fire[hk] || K.fire.level; k.mark('fire', [hx - F.ox + q[0], hy - F.oy + q[1]]); }
  }
  if (K.over) k.part(() => K.over(k, g, p, T), { sep: K.overSep ?? sep });
  if (p.afFront) k.part(farArm, { sep, sepAll: true });
  k.part(() => arm(g.armN, false), { sep });
  if (K.near) k.part(() => K.near(k, g, p, T), { sep: INK, sepAll: true });
  if (K.front) k.part(() => K.front(k, g, p, T));
  return g;
}
// his foot, bare: the heel, the arch, the toes, rasterised at the pitch the pose asks (as his boot is), with claws or a
// web at the toe. o: len (6.4 his), claws (ramp), web (ramp)
export function bareFoot(k, T, l, far, R, i, o = {}) {
  const a = (l.pitch * Math.PI) / 180, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Ln = o.len ?? 6.4, Q = (x, y) => T(add(add(l.ankle, fa, x), fb, y)), A = T(l.ankle);
  const pts = o.web ? [Q(-2.2, -1.2), Q(2, -1.4), Q(Ln * 0.6, -0.4), Q(Ln + 2.4, 1.4), Q(Ln + 2.6, 3), Q(-2.5, 3)] : [Q(-2.2, -1.2), Q(2, -1.4), Q(Ln, 1.3), Q(Ln + 0.2, 3), Q(-2.5, 3)];
  k.L.poly(pts, (x, y) => { const w = sub([x + 0.5, y + 0.5], A), lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; if (o.web && lx > Ln * 0.5) return ly > 2 ? ixr(o.web, 1) : (Math.floor(lx - Ln * 0.5) % 3 === 0 ? ixr(R, i + 1) : ixr(o.web, 3 - (far ? 1 : 0))); return ly > 2 ? ixr(R, i - 1) : lx > 3 && ly < 1.9 ? ixr(R, i + 1) : ixr(R, i); });
  if (o.claws) for (const d of [0.4, 2.2]) { const q = Q(Ln + d, 2.4); k.L.px(q[0], q[1], ixr(o.claws, o.claws.length - 1 - (far ? 1 : 0))); }
}
