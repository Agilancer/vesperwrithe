import {harness} from './_recast.mjs';
import {register} from './_orders.mjs';
// Shared painter kit for the garrison and the household (knights, servants, constructs, casters). Not a pack on its
// own (the leading underscore keeps tools/bake_packs.mjs away from it). Bodies are skeletons posed per frame and
// rasterised straight onto the grid with banded ramp shading, the way the hero and the risen dead are: heads, hands and
// feet are pixelled by hand as character grids (mirrored, never rotated), everything else is drawn at the angle the
// frame needs. One light, upper front; master ramps only (tools/art/palette.mjs).
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, LIGHT, ikp, blend } from '../rig.mjs';
import { FOES_GARRISON as FG, ENV, HERO, GORE, INK } from '../palette.mjs';

export { FG, ENV, HERO, GORE, INK, C, grid, clamp, lerp, hash, bayer, Img, Frame, ribbon, dir, add, sub, len, LIGHT, ikp, blend };
export const VOID = C('#0e0814'), WHITE = C('#ffffff');
export const R = Math.round;
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const tone = (Rm, v, d = 0) => Rm[clamp(Math.floor(clamp(v) * (Rm.length - 0.001)) + d, 0, Rm.length - 1)];
export const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
// which way across a strip the light lies: + towards the lit edge
const towards = (s, nx, ny) => { const k = nx * LIGHT[0] + ny * LIGHT[1]; return Math.abs(k) < 0.1 ? s * 0.4 : s * Math.sign(k); };

// ------------------------------------------------------------------------------------------------ shaders
// metal: hard bands with a specular stripe in from the lit edge and the shadow mass on the far one
export const metal = (Rm, o = {}) => (s, u, x, y, nx, ny) => {
  const q = towards(s, nx, ny), b = o.base ?? Math.floor(Rm.length / 2) - (Rm.length > 6 ? 0 : 1), n = Rm.length - 1;
  const i = q > 0.72 ? b + 1 : q > 0.2 ? b + 2 : q > -0.25 ? b : q > -0.7 ? b - 1 : b - 2;
  return Rm[clamp(i + (o.bias || 0), o.min ?? 0, n)];
};
// cloth or skin: a body tone with a one-step lit edge and shadow edge (the hero's and the dead's look)
export const flat = (Rm, i, o = {}) => (s, u, x, y, nx, ny) => { const q = towards(s, nx, ny); return Rm[clamp(i + (q > (o.hi ?? 0.45) ? 1 : q < -(o.lo ?? 0.45) ? -1 : 0), 0, Rm.length - 1)]; };
export const round = (Rm, o = {}) => (s, u, x, y, nx, ny) => tone(Rm, lit(s, nx, ny) + (o.bias || 0));
export const solid = (c) => () => c;
// a strip from a to b, widths w0 -> w1
export const seg = (L, a, b, w0, w1, sh, o) => ribbon(L, [a, b], [w0, w1], sh, o);
export const dot = (L, q, c) => L.px(R(q[0]), R(q[1]), c);
export const dotOn = (L, q, c) => { if (L.a(R(q[0]), R(q[1]))) L.px(R(q[0]), R(q[1]), c); };
// a disc lit from the upper front: n tones from the ramp
export const ball = (L, c, r, Rm, o = {}) => L.ellipse(c[0], c[1], r * (o.sx || 1), r * (o.sy || 1), (x, y, a, b) => { const v = 0.5 + 0.55 * (a * 0.55 - b * 0.75) + (o.bias || 0); return tone(Rm, Math.sqrt(Math.max(0, 1 - a * a - b * b)) * 0.35 + v * 0.75 - 0.1); });
// a smear: white at the leading end, breaking up into dither towards the tail
export function smear(L, pts, ws, Rm = HERO.smear) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  if (tot < 2) return;
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / tot; if (t > 0.72) return Math.abs(s) < 0.55 ? Rm[3] : Rm[2]; return bayer(x, y) < t * 1.5 - 0.1 ? Rm[t > 0.4 ? 2 : 1] : 0; }, { flat: true });
}
// an arc smear following a weapon tip from a0 to a1 (deg, dir convention) about a centre, radius r
export function arcSmear(L, c, r0, r1, a0, a1, w = 5, Rm) {
  const pts = [], ws = [], n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 12));
  for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(a0, a1, t), rr = lerp(r0, r1, t); pts.push(add(c, dir(a), rr)); ws.push(lerp(1, w, t)); }
  smear(L, pts, ws, Rm);
}

// ------------------------------------------------------------------------------------------------ hands
// shapes drawn pointing down (d), forward (r) and down-forward (dr); the other five directions are mirror images.
// H h d = lit, body, shade; the far hand sits a step down its ramp.
const HSH = {
  fist: { d: ['.Hh.', 'Hhhd', 'hhdd', '.dd.'], r: ['.HH.', 'Hhhh', 'hhdd', '.dd.'], dr: ['.Hh.', 'Hhhh', 'hhdd', '.dd.'] },
  gaunt: { d: ['.HHh.', 'HHhhd', 'Hhhdd', '.hdd.'], r: ['.HHh.', 'HHhhh', 'hhhdd', '.ddd.'], dr: ['.HH..', 'HHhh.', 'hhhdd', '.hdd.', '..d..'] },
  open: { d: ['Hhd', 'Hhd', 'hhd', 'hhd', '.d.'], r: ['HHHh.', 'hhhhd', 'ddd..'], dr: ['Hh..', 'hHh.', '.hhd', '..dd'] },
  claw: { d: ['.Hh.', 'Hhhd', 'h.hd', 'h.d.d'], r: ['.H.H', 'Hhh.', 'hhhh', 'dd.d'], dr: ['Hh.H', 'hhh.', '.hhd', 'H.d.d'] },
  mitt: { d: ['.HHh.', 'HHhhd', 'HHhhd', 'hhhdd', '.ddd.'], r: ['.HHHh.', 'HHhhhd', 'hhhhdd', '.dddd.'], dr: ['.HHh..', 'HHhhh.', 'hhhhdd', '.hhdd.', '..dd..'] },
};
const flipRows = (rows, fx, fy) => { let r = rows.map((s) => (fx ? [...s].reverse().join('') : s)); if (fy) r = r.reverse().map((s) => s.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
const HC = new Map();
export function handImg(shape, u, Rm, far = false) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, H = HSH[shape] || HSH.fist, key = shape + o + Rm.join() + far;
  if (HC.has(key)) return HC.get(key);
  const rows = [flipRows(H.r, 0, 0), flipRows(H.dr, 0, 0), H.d, flipRows(H.dr, 1, 0), flipRows(H.r, 1, 0), flipRows(H.dr, 1, 1), flipRows(H.d, 0, 1), flipRows(H.dr, 0, 1)][o];
  const n = Rm.length, i = far ? 1 : 0, im = grid(rows, { H: Rm[clamp(n - 2 - i, 0, n - 1)], h: Rm[clamp(n - 3 - i, 0, n - 1)], d: Rm[clamp(n - 5 - i, 0, n - 1)] });
  HC.set(key, im); return im;
}
export function stampHand(L, shape, el, hd, Rm, far, off = 1.2) {
  const u = unit(el, hd), im = handImg(shape, u, Rm, far), c = add(hd, u, off); L.blit(im, R(c[0] - im.w / 2), R(c[1] - im.h / 2));
}

// ------------------------------------------------------------------------------------------------ feet
// `at` is the ankle (top of the grid). flat, tip = heel lifted, heel = toes lifted. 1..6 = the ramp, dark to light.
export const FEET = {
  sabaton: {
    flat: { at: [2, 0], g: ['.3455...', '.24554..', '1234554.', '12334455', '.1122334'] },
    tip: { at: [1, 0], g: ['3455..', '24554.', '.23455', '.12345', '..1234'] },
    heel: { at: [2, 0], g: ['.3455.45', '.234555.', '.12344..', '..123...'] },
  },
  boot: {
    flat: { at: [2, 0], g: ['.344....', '.2344...', '.23445..', '1223445.', '11.22334'] },
    tip: { at: [1, 0], g: ['344..', '2344.', '.2345', '.1234', '..123'] },
    heel: { at: [2, 0], g: ['.344..4.', '.23444..', '.2344...', '..12....'] },
  },
  shoe: {
    flat: { at: [2, 0], g: ['.34...', '.2345.', '123345', '112233'] },
    tip: { at: [1, 0], g: ['34..', '2345', '.234', '..12'] },
    heel: { at: [2, 0], g: ['.34.5', '.2345', '.123.'] },
  },
  slipper: {
    flat: { at: [2, 0], g: ['.34....', '.23455.', '1223344'] },
    tip: { at: [1, 0], g: ['34...', '2345.', '.2234'] },
    heel: { at: [2, 0], g: ['.34.45', '.2345.', '.122..'] },
  },
  peg: {
    flat: { at: [1, 0], g: ['345', '234', '234', '1234'] },
    tip: { at: [1, 0], g: ['345', '234', '.234', '..23'] },
    heel: { at: [1, 0], g: ['345', '234', '234', '123'] },
  },
};
const FC = new Map();
export function footImg(style, pitch, Rm) {
  const set = FEET[style] || FEET.boot, f = pitch > 14 ? set.tip : pitch < -10 ? set.heel : set.flat, key = style + (f === set.tip ? 't' : f === set.heel ? 'h' : 'f') + Rm.join();
  if (!FC.has(key)) { const n = Rm.length, m = {}; for (let i = 1; i <= 6; i++) m[i] = Rm[clamp(Math.round(((i - 1) / 5) * (n - 1)), 0, n - 1)]; FC.set(key, { im: grid(f.g, m), at: f.at }); }
  return FC.get(key);
}

// ------------------------------------------------------------------------------------------------ heads
const GC = new Map();
// a head grid with its own palette: chars map to colours. at = where the top of the neck meets it.
export function headImg(h, pal) { const key = h.g + JSON.stringify(Object.keys(pal)) + Object.values(pal).join(); if (!GC.has(key)) GC.set(key, grid(h.g, pal)); return GC.get(key); }
// a head built from shapes in its own space (x forward, y down, origin the top of the neck) and rasterised afresh at
// any tilt: paint(x, y, S) -> colour or 0, where S(ramp, x, y, cx, cy, rx, ry, bias) shades a rounded form from the one
// light whatever the tilt (deg, + nods forward)
export function paintHead(L, q, deg, paint, o = {}) {
  const a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), bx = Math.floor(q[0]), by = Math.floor(q[1]), r = o.r ?? 20;
  const S = (Rm, x, y, cx, cy, rx, ry, bias = 0, spec = false) => { const lx = (x - cx) / rx, ly = (y - cy) / ry, wx = lx * ca - ly * sa, wy = lx * sa + ly * ca, v = 0.5 + 0.44 * (wx * 0.61 - wy * 0.79) + bias; if (spec && v > 0.78 && v < 0.9) return Rm[Rm.length - 1]; return tone(spec ? Rm.slice(0, -1) : Rm, v); };
  for (let py = -r; py <= r; py++) for (let px = -r; px <= r; px++) {
    const wx = bx + px + 0.5 - q[0], wy = by + py + 0.5 - q[1], x = wx * ca + wy * sa, y = -wx * sa + wy * ca, c = paint(x, y, S);
    if (c) L.px(bx + px, by + py, c);
  }
}
// shape tests in head space
export const inE = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
export const inCap = (x, y, a, b, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) <= r; };
export const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
export const stamp = (L, im, at, q, flip = false) => L.blit(im, R(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), R(q[1]) - at[1], { flip });

// ------------------------------------------------------------------------------------------------ the skeleton
// Pose fields (feet at y = 0, x forward, heights up): hip [x, h], lean (deg, + forward), curl (the chest bent further),
// an / af near and far arm [upper, bend] in dir() degrees (0 down, 90 forward, 180 up) or anT / afT hand targets [x, h],
// fn / ff near and far foot [x, ankle h, pitch (+ toes down)], head (grid name), hx / hy (head nudge), w (near weapon
// angle), wf (far item angle), both (the far hand grips the near weapon this far along it), sway (cloth), and whatever
// a kind's own drawing reads.
export function solve(B, p) {
  const hip = [p.hip[0], -p.hip[1]], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), T = B.T;
  const mdl = add(hip, u1, T * 0.5), neck = add(mdl, u2, T * 0.5), f1 = perp(u1), f2 = perp(u2);
  const shN = add(add(neck, u2, -(B.shD ?? 2)), f2, B.shN ?? -1.2), shF = add(add(neck, u2, -(B.shD ?? 2) - 0.5), f2, B.shF ?? 2);
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], B.UA, B.FA, bend ?? 1); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), B.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), B.FA) };
  };
  const armN = arm(shN, p.an || [10, 20], p.anT, p.anB);
  let afT = p.afT;
  if (p.both !== undefined && p.w !== undefined) { const q = add(armN.hand, dir(p.w), p.both); afT = [q[0], -q[1]]; }
  const armF = arm(shF, p.af || [-10, 20], afT, p.afB);
  const leg = (root, f) => { const r = ikp(root, [f[0], -f[1] - (B.ANK ?? 3)], B.TH, B.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mdl, u2, u - T / 2), f2, v));
  return { hip, mdl, neck, u1, u2, f1, f2, at, armN, armF, legN: leg(add(hip, f1, 0.6), p.fn || [3, 0, 0]), legF: leg(add(hip, f1, -0.8), p.ff || [-3, 0, 0]) };
}

// torso: a strip from the hip to the neck, widths [hip, waist, chest, shoulders], coloured by look.torso(t, s, v):
// t px down from the neck, s -1 (back) .. 1 (front), v the light 0..1
export function torso(L, B, g, T, fn, o = {}) {
  const us = [o.from ?? 0, B.T * 0.36, B.T * 0.72, B.T - 0.5], tw = B.tw;
  const ws = us.map((u) => { const t = (u / B.T) * 3, i = Math.min(2, Math.floor(t)); return lerp(tw[i], tw[i + 1], t - i); });
  ribbon(L, us.map((u) => T(g.at(u, B.tv ?? 0))), ws, (s, u, x, y, nx, ny) => fn(B.T - (o.from ?? 0) - u, s, lit(s, nx, ny), x, y), o.from ? { flat: true } : {});
}
// a hanging panel of cloth (tabard, skirt, robe, cape): a polyline from the top down, widths, a shader
export function panel(L, pts, ws, sh, o = {}) { ribbon(L, pts, ws, sh, { flat: true, ...o }); }
// robe: from the waist to a hem spread over both feet; folds run from the belt to the hem
export function robe(L, g, T, Rm, o = {}) {
  const top = g.at(o.from ?? 2, 0), w0 = o.w0 ?? 9, x0 = Math.min(g.legN.ankle[0], g.legF.ankle[0]), x1 = Math.max(g.legN.ankle[0], g.legF.ankle[0]);
  const hemY = -(o.lift ?? 2), sw = o.sway || 0, pad = o.pad ?? 4, back = x0 - pad - Math.max(0, sw), front = x1 + pad + 1 - Math.min(0, sw) * 0.4;
  const kneeY = lerp(top[1], hemY, 0.55), pts = [add(top, g.f1, -w0 / 2), add(top, g.f1, w0 / 2), [lerp(top[0] + w0 / 2, front, 0.6) + (o.belly || 0), kneeY], [front, hemY], [back, hemY], [lerp(top[0] - w0 / 2, back, 0.55) - sw * 0.3, kneeY]].map(T);
  const c = T(top), hem = T([(back + front) / 2, hemY]);
  L.poly(pts, (x, y) => {
    const t = clamp((y - c[1]) / Math.max(1, hem[1] - c[1])), xl = lerp(pts[0][0], pts[4][0], t), xr = lerp(pts[1][0], pts[3][0], t), f = (x + 0.5 - xl) / Math.max(1, xr - xl);
    const fold = (f * (o.folds || 4) + t * 0.6 + (o.phase || 0)) % 1, edge = f > 0.86 ? 1 : f < 0.14 ? -1 : 0;
    if (y > hem[1] - 1.5 && hash(x >> 1, 9) > 0.55) return Rm[o.base ?? 1] ;
    if (fold < 0.16 && t > 0.15) return Rm[Math.max(0, (o.base ?? 2) - 1)];
    return Rm[clamp((o.base ?? 2) + edge + (fold > 0.55 && fold < 0.7 && t > 0.3 ? 1 : 0), 0, Rm.length - 1)];
  });
}

// ------------------------------------------------------------------------------------------------ a whole figure
// look: { B, frame: [w, h, ox, oy], head: { g: { level: {at, g}, ... }, pal }, torso(t, s, v, x, y), arm: { upper, fore,
// hand: [shape, ramp], pauldron(L, c, g, far), wN, wF }, leg: { thigh, shin, knee(L, c, far), foot: [style, ramp] },
// skirt(L, g, T, p), robe: {...}, cape(L, g, T, p), neckSh, back(F, ctx), mid(F, ctx), front(F, ctx), weapons }
// Weapons: look.weapons[name](L, hand, u, n, p, ctx); the pose's wn / wfn name them (null for none).
export function figure(look, p, o = {}) {
  const B = look.B, [fw, fh, fox, foy] = look.frame || [200, 170, 100, 140], F = new Frame(fw, fh, fox, foy), g = solve(B, p), T = (q) => F.P(q);
  const ctx = { F, g, T, p, B, look, o }, sep = look.sep ?? INK;
  const wn = p.wn === undefined ? look.wN : p.wn, wf = p.wfn === undefined ? look.wF : p.wfn;
  // a weapon's pixels are also kept on F.wl (the near hand's) so the blow's box can be taken from the drawing
  const drawW = (name, arm, a, near) => { if (!name || !look.weapons[name]) return; const h = T(arm.hand), u = dir(a ?? 90), wl = F.layer();
    const proxy = { part: (fn, oo) => F.part((L) => { fn(L); wl.blit(L, 0, 0); }, oo), layer: () => F.layer(), w: F.w, h: F.h, ox: F.ox, oy: F.oy, P: (q) => F.P(q) };
    look.weapons[name](proxy, h, u, perp(u), p, ctx); if (near) F.wl = wl; };
  const kit=harness(F,g,p,T);
  kit?.back();
  const armPart = (a, far) => (L) => {
    if(kit)return kit.arm(L,a,far);
    const A = T(a.sh), Bq = T(a.el), Cq = T(a.hand), ar = look.arm, sh = far ? ar.upperF || ar.upper : ar.upper, fo = far ? ar.foreF || ar.fore : ar.fore;
    seg(L, A, Bq, B.aw[0], B.aw[1], sh); seg(L, Bq, Cq, B.aw[2], B.aw[3], fo);
    if (ar.elbow) ar.elbow(L, Bq, far, unit(A, Bq), unit(Bq, Cq));
    const hs = (far ? p.hf : p.hn) || ar.hand[0]; if (hs !== 'none') stampHand(L, hs, Bq, Cq, ar.hand[1], far, ar.hand[2] ?? 1.2);
    if (ar.cuff) ar.cuff(L, Bq, Cq, far);
    if (ar.pauldron) ar.pauldron(L, A, g, far, p);
  };
  const legPart = (l, far) => (L) => {
    if(kit)return kit.leg(L,l,far);
    const A = T(l.root), Bq = T(l.knee), Cq = T(l.ankle), lg = look.leg;
    seg(L, A, Bq, B.lw[0], B.lw[1], far ? lg.thighF || lg.thigh : lg.thigh); seg(L, Bq, Cq, B.lw[2], B.lw[3], far ? lg.shinF || lg.shin : lg.shin);
    if (lg.foot) { const ft = footImg(lg.foot[0], l.pitch, far ? lg.foot[2] || lg.foot[1] : lg.foot[1]); stamp(L, ft.im, ft.at, Cq); }
    if (lg.knee) lg.knee(L, Bq, far, unit(A, Bq), unit(Bq, Cq));
  };
  if (look.cape && !o.noCape) F.part((L) => look.cape(L, g, T, p, ctx), { sep });
  if (look.back) look.back(F, ctx);
  if (p.wfBack) drawW(wf, g.armF, p.wf);
  if (!o.noArmF) F.part(armPart(g.armF, true), { sep });
  if (!p.wfBack && !p.wfFront) drawW(wf, g.armF, p.wf);
  if (!o.noLegs) { F.part(legPart(g.legF, true), { sep }); F.part(legPart(g.legN, false), { sep, sepAll: true }); }
  if (look.robe) F.part((L) => robe(L, g, T, look.robe.R, { ...look.robe, sway: p.sway || 0 }), { sep });
  if (look.skirt) F.part((L) => look.skirt(L, g, T, p, ctx), { sep });
  if (look.mid0) look.mid0(F, ctx);
  F.part((L) => kit ? kit.chest(L) : torso(L, B, g, T, (t, s, v, x, y) => look.torso(t, s, v, x, y, p)), { sep, sepAll: true });
  if (look.chest) F.part((L) => look.chest(L, g, T, p, ctx));
  // head
  if (!o.noHead && look.head) {
    const hk = p.head || 'level', hd = look.head.g ? look.head.g[hk] || look.head.g.level : null, hq = add(add(g.neck, g.u2, look.head.neck ?? 2.4), [p.hx || 0, -(p.hy || 0)]);
    if (look.neckSh) F.part((L) => seg(L, T(add(g.neck, g.u2, -1.5)), T(hq), B.neck + 0.6, B.neck, look.neckSh));
    if(kit)F.part(L=>kit.head(L,T(hq)),{sep});
    else if (look.head.paint) F.part((L) => paintHead(L, T(hq), (p.ht || 0) + (look.head.tilt ?? 0.35) * (p.lean + (p.curl || 0)), (x, y, S) => look.head.paint(x, y, S, p, hk)), { sep, sepAll: true });
    else F.part((L) => stamp(L, headImg(hd, look.head.pal), hd.at, T(hq)), { sep, sepAll: true });
    if (look.headOver) F.part((L) => look.headOver(L, T(hq), hk, p, ctx), { sep });
    ctx.headAt = hq;
  }
  if (look.mid) look.mid(F, ctx);
  if (p.wfFront) drawW(wf, g.armF, p.wf);
  if (!p.wOver) drawW(wn, g.armN, p.w, true);
  if (!o.noArmN) F.part(armPart(g.armN, false), { sep, sepAll: true });
  if (p.wOver) drawW(wn, g.armN, p.w, true);
  if (look.front) look.front(F, ctx);
  if (p.fx) for (const fx of p.fx) F.part((L) => fx(L, T, g, p, ctx));
  if (p.smear) F.part((L) => { for (const m of p.smear) smear(L, m.pts.map(T), m.w, m.R); if (F.wl) F.wl.blit(L, 0, 0); });
  if (o.clip !== false && !p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) dissolve(F.img, o.dissolve, o.seed || 3);
  F.finish();
  if (o.clip !== false && !p.air) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  F.g = g; F.ctx = ctx;
  return F;
}
// ordered break-up in 2 px clusters (never single pixels): 0 nothing gone .. 1 all gone
export function dissolve(img, d, seed = 3) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, seed) * 0.4 < d) img.px(x, y, 0); return img; }

// ------------------------------------------------------------------------------------------------ weapons at any angle
// h = the hand (pixel space), u = unit along the weapon towards its business end, n = its normal (the edge side).
// Each takes the grip as the point the fist closes on; `back` is how much of the weapon is behind the fist.
export function haft(L, h, u, back, front, w, Rm, o = {}) {
  const a = add(h, u, -back), b = add(h, u, front); seg(L, a, b, w, w, flat(Rm, o.i ?? 3, { hi: 0.2, lo: 0.4 }), { flat: true });
  if (o.cap) { dot(L, add(a, u, 0.5), o.cap); dot(L, add(a, u, 1.4), o.cap); }
  return { a, b };
}
// a straight blade: tang at the fist, crossguard, blade with a lit edge and a fuller, a pommel behind the fist
export function sword(L, h, u, n, o = {}) {
  const S = o.R || FG.steel, G = o.guardR || ENV.gold, bl = o.len ?? 20, bw = o.w ?? 3, grip = o.grip ?? 3;
  haft(L, h, u, grip, 2, 2, o.gripR || HERO.leather);
  const p0 = add(h, u, 2.5), p1 = add(h, u, bl), tipL = o.tip ?? 4;
  ribbon(L, [p0, add(p1, u, -tipL), p1], [bw, bw, 0.6], (s, uu) => { if (Math.abs(s) < 0.28 && uu < bl - tipL - 2 && o.fuller !== false) return S[2]; return s > 0 ? S[5] : S[3]; }, { flat: true });
  for (let s = -(o.guard ?? 3.5); s <= (o.guard ?? 3.5); s += 0.5) dot(L, add(add(h, u, 2), n, s), G[s > 0 ? 4 : 2]);
  const pm = add(h, u, -grip - 1); L.rect(R(pm[0]) - 1, R(pm[1]) - 1, 2, 2, G[3]); dot(L, pm, G[4]);
}
// an axe: a haft and a head on the edge side; bearded drops the lower horn down the haft
export function axeHead(L, top, u, n, o = {}) {
  const S = o.R || FG.steel, sz = o.size ?? 1, at = (a, b) => add(add(top, u, a * sz), n, b * sz);
  const pts = o.beard ? [at(-1.5, 1), at(-7.5, 3), at(-9.5, 7.5), at(-4, 8.5), at(1.6, 7), at(2.2, 4), at(1, 1)] : [at(-3.5, 1), at(-5.5, 6.8), at(-1, 8), at(3.5, 7), at(2, 1)];
  const loc = (x, y) => { const d = sub([x + 0.5, y + 0.5], top); return [(d[0] * u[0] + d[1] * u[1]) / sz, (d[0] * n[0] + d[1] * n[1]) / sz]; };
  L.poly(pts, (x, y) => { const [a, b] = loc(x, y); return b > 6.3 ? S[6] ?? S[5] : b > 5.2 ? S[4] : a > 0.6 ? S[3] : a < -3.6 ? S[1] : S[2]; });
  if (o.spike) ribbon(L, [at(0, -1), at(-0.5, -5)], [2.4, 0.6], (s) => S[s > 0 ? 4 : 2], { flat: true });
}

// ------------------------------------------------------------------------------------------------ animation helpers
export const f = (dur, p, x = {}) => ({ dur, p, ...x });
// a walk cycle with planted feet: n frames, stride (body travel per cycle, px), lift (swing foot height), bob (hip),
// per-phase extras through fx(ph, i) -> pose fields. The body moves exactly `stride / n` px each frame, and the planted
// foot moves back by the same amount in body space, so it never skates.
export function walk(base, o) {
  const n = o.n ?? 8, S = o.stride ?? 16, adv = S / n, half = n / 2, fr = [];
  for (let i = 0; i < n; i++) {
    const ph = i / n, foot = (j) => {               // j: 0 near, 1 far (half a cycle apart)
      const q = (i + j * half) % n; if (q < half) { const t = q / half; return [lerp(S / 4, -S / 4, t) + (o.fx0 || 0), 0, 0]; }
      const t = (q - half) / half, x = lerp(-S / 4, S / 4, t) + (o.fx0 || 0), y = Math.sin(t * Math.PI) * (o.lift ?? 4); return [x, y, t < 0.5 ? 22 : -8];
    };
    const bob = Math.cos(ph * Math.PI * 4) * (o.bob ?? 1), extra = o.fx ? o.fx(ph, i) : {};
    fr.push(f(o.dur ? (Array.isArray(o.dur) ? o.dur[i % o.dur.length] : o.dur) : 6, { ...base, hip: [base.hip[0], base.hip[1] + bob - (o.sink || 0)], fn: foot(0), ff: foot(1), ...extra }, { adv }));
  }
  return { loop: true, frames: fr };
}
// The air, for any walker keyed in these pose words (the plate rig, the garrison figure, the folk harness, his own
// skeleton): `jump` [0] the crouch (knees bent, the weight low, the arms drawn back), [1] rising (the near knee driven
// up, the far leg trailing, the arms thrown up), [2] falling (both legs reaching for the floor, the arms out); `land`
// [0] the squash (lower than the crouch, the chest pitched over) and [1] the recovery. Given over a carry pose (the
// weapon as it is carried), feet at the origin as in the idle. o: ank (a planted ankle's height in the pose's words:
// 0, or 3 on his skeleton), tuck (how far the feet leave the floor: a heavy armour 0.4, a doll 1.2), sq (how deep the
// squash), arms false (they keep the carry, moved only with the body), an / af / w (per-frame [crouch, rise, fall,
// squash, recover] deltas for the arms' angles and the weapon), ride (more [x, h] fields that move with the body),
// each(i, p) extra fields, dur (the jump's), ldur.
export function airOf(base, o = {}) {
  const H = base.hip[1], X = base.hip[0], s = H / 31.5, ank = o.ank ?? 0, tk = o.tuck ?? 1, sq = o.sq ?? 1;
  const fnx = (base.fn || [5 * s])[0], ffx = (base.ff || [-6 * s])[0];
  const AN = o.an || [[-26, 14], [34, -12], [50, -10], [14, 10], [4, 3]], AF = o.af || [[-30, 12], [44, -8], [62, -6], [12, 8], [4, 3]];
  const Wd = o.w || [0, 0, 0, 0, 0];
  const LEAN = [14, 4, -3, 18, 5], CURL = [4, 0, -2, 6, 2], HT = [8, -6, 2, 10, 3], SW = [2, -3, 3, 3, 1];
  const DH = [-0.25 * sq, -0.05, 0, -0.3 * sq, -0.08 * sq], DX = [1, 1, 0, 1.5, 0.4];
  const FEET = [
    [[fnx + 1 * s, ank, 0], [ffx - 1 * s, ank + 2 * s, 18]],
    [[fnx + 3 * s, ank + 0.3 * H * tk, -8], [ffx - 3 * s, ank + 0.14 * H * tk, 36]],
    [[fnx + 2 * s, ank + 0.07 * H * tk, 22], [ffx - 1 * s, ank + 0.12 * H * tk, 14]],
    [[fnx + 1.5 * s, ank, 0], [ffx - 1.5 * s, ank, 0]],
    [[fnx, ank, 0], [ffx, ank, 0]],
  ];
  const pose = (i) => {
    const dh = DH[i] * H, dx = DX[i] * s, q = { ...base, hip: [X + dx, H + dh], lean: (base.lean || 0) + LEAN[i], curl: (base.curl || 0) + CURL[i], ht: (base.ht || 0) + HT[i], sway: (base.sway || 0) + SW[i], fn: FEET[i][0], ff: FEET[i][1] };
    if (i === 1 || i === 2) q.air = 1; else delete q.air;
    for (const k of ['anT', 'afT', ...(o.ride || [])]) if (Array.isArray(base[k])) q[k] = [base[k][0] + dx, base[k][1] + dh, ...base[k].slice(2)];   // a hand target (or a shield) rides with the body
    for (const k of ['hnA', 'hfA']) if (base[k]) q[k] = [base[k][0] + dx, base[k][1] - dh];       // (on his skeleton, y down)
    if (o.arms !== false) {
      if (base.an && !base.anT && !base.hnA) q.an = [base.an[0] + AN[i][0], base.an[1] + AN[i][1]];
      if (base.af && !base.afT && !base.hfA && base.both === undefined) q.af = [base.af[0] + AF[i][0], base.af[1] + AF[i][1]];
      if (base.anT && o.lift !== false) q.anT = [q.anT[0] + [-2, 2, 2, 1, 0][i] * s, q.anT[1] + [-1, 3, 6, -1, 0][i] * s];
      if (base.afT && base.both === undefined && o.lift !== false) q.afT = [q.afT[0] + [-3, 3, 3, 1, 0][i] * s, q.afT[1] + [-1, 4, 7, -1, 0][i] * s];
    }
    if (base.w !== undefined && Wd[i]) q.w = base.w + Wd[i];
    return { ...q, ...(o.each ? o.each(i, q) : {}) };
  };
  const d = o.dur || [6, 8, 8], ld = o.ldur || [4, 6];
  return {
    jump: { loop: false, frames: [0, 1, 2].map((i) => f(d[i], pose(i))) },
    land: { loop: false, frames: [3, 4].map((i, j) => f(ld[j], pose(i))) },
  };
}
// gives a kind (a bakeFamily def) jump and land over its carry pose, unless it draws its own. o as airOf, and carry(A)
// -> the pose (default: the walk's first frame); o.strip names fields the rig fills in afterwards (cloth on springs),
// o.after(anim) runs after (the plate rig's springs)
export function withAir(kd, o = {}) {
  const an = kd.anims;
  return { ...kd, anims: () => {
    const A = an(); if (A.jump && A.land) return A;
    const c = { ...(o.carry ? o.carry(A) : (A.walk || A.idle).frames[0].p) }; for (const k of o.strip || []) delete c[k];
    const r = airOf(c, o); for (const k of ['jump', 'land']) if (!A[k]) A[k] = o.after ? o.after(r[k]) : r[k];
    return A;
  } };
}
// the clips added after a family was first baked (the air, the kit poses) are polished with their kind but do not weigh
// in on its tones (tools/art/foes/_polish.mjs o.skip), so its old frames stay as they were
export const ADDED = ['jump', 'land', 'castBack', 'winded', 'bashBreak', 'thrustLong'];
export function keepTones(r, clips = ADDED) {
  for (const k of Object.values(r.meta.kinds)) { const skip = clips.filter((c) => k[c]); if (skip.length && k._polish !== false) k._polish = { ...(k._polish || {}), skip }; }
  return r;
}
// smears that follow what moved: for every frame marked sm, the weapon's tip (look.reach[weapon] px from the fist, or
// a point given by look.tip(g, p)) is traced from the pose before to this one through blended in-between poses
export function autoSmear(look, frames, o = {}) {
  frames.forEach((fr, i) => {
    if (!fr.sm || i === 0) return; const a = { ...frames[i - 1].p }, b = { ...fr.p }; delete a.smear; delete b.smear;
    const tipOf = (p) => { const g = solve(look.B, p); if (look.tip) return look.tip(g, p); const wn = p.wn === undefined ? look.wN : p.wn, r = (look.reach || {})[wn] ?? 20; return add(g.armN.hand, dir(p.w ?? 90), r); };
    const pts = [], n = 8; for (let j = 0; j <= n; j++) pts.push(tipOf(blend(a, b, j / n)));
    const W0 = fr.sm === true ? 6 : fr.sm; fr.p = { ...fr.p, smear: [{ pts, w: pts.map((_, j) => lerp(1, W0, j / n)) }] };
    if (o.inner) { const r2 = (q) => q; }
  });
  return frames;
}
// in-betweens: frames whose adv is above max are split, poses blended, so the body never jumps
export function steps(frames, max = 2) {
  const out = []; frames.forEach((fr, i) => { const nx = frames[(i + 1) % frames.length], a = fr.adv || 0, n = Math.max(1, Math.ceil(a / max)); let done = 0, dd = 0;
    for (let j = 0; j < n; j++) { const to = Math.round((a * (j + 1)) / n), dt = Math.round((fr.dur * (j + 1)) / n); out.push({ ...fr, dur: Math.max(1, dt - dd), p: j ? blend(fr.p, nx.p, done / a) : fr.p, adv: to - done }); done = to; dd = dt; } });
  return out;
}

// ------------------------------------------------------------------------------------------------ baking
// defs: { kindId: { look, anims: () => ({ name: { loop, frames: [f(...)] } }), draw?(pose, o) } }
// Frame options: adv (root motion px), hit: true (the weapon's drawn pixels make the blow's box), ev: 'name' (an event
// the game reacts to on that frame: 'fire', 'step', 'land'...), pt: anchor name for ev ('hand', 'handF', 'tip', 'head'),
// o: drawing options (dissolve, noHead...). Duplicate poses are drawn once.
export function bakeFamily(prefix, defs, atlas = new Atlas(1024), extra = {}) {
  const meta = { kinds: {}, shots: {} }, preview = [];
  for (const [kind, d] of Object.entries(defs)) {
    const A = d.anims(), seen = new Map(); meta.kinds[kind] = {}; let n = 0;
    for (const [name, an] of Object.entries(A)) {
      if (d.look && an.frames.some((fr) => fr.sm)) autoSmear(d.look, an.frames);
      const m = (meta.kinds[kind][name] = { frames: [], dur: an.frames.map((fr) => fr.dur), loop: !!an.loop });
      if (an.frames.some((fr) => fr.adv)) m.adv = an.frames.map((fr) => +(fr.adv || 0).toFixed(2));
      for (const k of ['box', 'hold', 'speed']) if (an[k] !== undefined) m[k] = an[k];
      an.frames.forEach((fr, i) => {
        const id = JSON.stringify([fr.p, fr.o || 0], (k, v) => (typeof v === 'function' ? String(v) : v)); let hit = seen.get(id);
        if (!hit) {
          const F = (d.draw || ((p, o) => figure(d.look, p, o)))(fr.p, { ...(fr.o || {}) }), key = `${prefix}_${kind}_${n++}`;
          atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); register(atlas,F,fr.p,(p)=>(d.draw || ((q,o)=>figure(d.look,q,o)))(p,{...(fr.o||{})})); hit = { key, img: F.img, ox: F.ox, oy: F.oy, F }; seen.set(id, hit);
        }
        m.frames.push(hit.key);
        const anchor = (nm) => { const c = hit.F.ctx, g = hit.F.g; let q = null;
          if (hit.F.pts && hit.F.pts[nm]) q = hit.F.pts[nm]; else if (g && nm === 'tip') { const p = fr.p, wn = p.wn === undefined ? d.look.wN : p.wn; q = d.look.tip ? d.look.tip(g, p) : add(g.armN.hand, dir(p.w ?? 90), (d.look.reach || {})[wn] ?? 20); } else if (g && nm === 'hand') q = g.armN.hand; else if (g && nm === 'handF') q = g.armF.hand; else if (g && nm === 'head') q = c && c.headAt; else if (g && nm === 'chest') q = g.at(g ? d.look.B.T * 0.7 : 0, 2);
          return q ? [R(q[0]), R(q[1])] : null; };
        if (fr.ev) { (m.ev || (m.ev = {}))[i] = fr.ev; const q = Array.isArray(fr.pt) ? fr.pt : anchor(fr.pt || 'hand'); if (q) (m.pt || (m.pt = {}))[i] = q; }
        if (fr.hit) { const b = hit.F.hitBox || weaponBox(hit.F, fr.hit); if (b) (m.hit || (m.hit = {}))[i] = b; }
        preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, kind, anim: name, i });
      });
      if (m.adv) m.speed = +(m.adv.reduce((s, v) => s + v, 0) / m.dur.reduce((s, v) => s + v, 0)).toFixed(4);
    }
    if (d.extra) d.extra(atlas, meta, preview);
  }
  if (extra.shots) for (const [name, list] of Object.entries(extra.shots)) { meta.shots[name] = []; list.forEach((im, i) => { const key = `${prefix}_s_${name}_${i}`; atlas.add(key, im.img, { ox: im.ox, oy: im.oy }); meta.shots[name].push(key); preview.push({ img: im.img, ox: im.ox, oy: im.oy, kind: '~' + name, anim: 'shot', i }); }); }
  return { atlas, meta, preview };
}
// the blow's box: a frame can carry hitBox [x, y, w, h] (feet-relative, forward +) set by its drawing; a hit given as
// an array is that box; `true` means the drawing's weapon layer (F.wl) bounds
function weaponBox(F, h) {
  if (Array.isArray(h)) return h;
  const L = F.wl; if (!L) return null; const b = L.bounds(); if (!b) return null;
  return [b.x - F.ox, b.y - F.oy, b.w, b.h];
}
// shots: an image list at angles. draw(L, c, u, i) paints one onto a small layer; n directions around the clock
export function angles(n, draw, size = 40) {
  const out = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], F = new Frame(size, size, size >> 1, size >> 1); F.part((L) => draw(L, [size >> 1, size >> 1], u, i)); F.finish({ selout: false }); out.push({ img: F.img, ox: F.ox, oy: F.oy }); }
  return out;
}
export function frames(n, draw, size = 40, o = {}) {
  const out = []; for (let i = 0; i < n; i++) { const F = new Frame(size, size, size >> 1, o.oy ?? size >> 1); F.part((L) => draw(L, [size >> 1, o.oy ?? size >> 1], i, F)); if (o.outline !== false) F.finish({ selout: false }); out.push({ img: F.img, ox: F.ox, oy: F.oy }); }
  return out;
}

// ------------------------------------------------------------------------------------------------ contact sheets
// a 3 x 5 pixel font for the labels
const GL = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '_': '000000000000111', '-': '000000111000000', '.': '000000000000010', ':': '000010000010000', '~': '000011110000000', '/': '001001010100100', ' ': '000000000000000' };
export function label(img, x, y, s, c = C('#e8e0c8')) { s = String(s).toUpperCase(); for (let i = 0; i < s.length; i++) { const g = GL[s[i]] || GL[' ']; for (let k = 0; k < 15; k++) if (g[k] === '1') img.px(x + i * 4 + (k % 3), y + ((k / 3) | 0), c); } }
// every frame of every animation, one row per animation, labelled; scale 3
export function contact(preview, file, o = {}) {
  const rows = []; let cur = null; const TR = new Map();
  preview = preview.map((p) => { let t = TR.get(p.img); if (!t) { const b = p.img.bounds() || { x: 0, y: 0, w: 1, h: 1 }; t = { img: p.img.crop(b.x, b.y, b.w, b.h), ox: p.ox - b.x, oy: p.oy - b.y }; TR.set(p.img, t); } return { ...p, ...t }; });
  for (const p of preview) { const key = p.kind + ':' + p.anim; if (!cur || cur.key !== key) { cur = { key, kind: p.kind, anim: p.anim, fr: [] }; rows.push(cur); } cur.fr.push(p); }
  const pad = 4, lab = 9, cellsOf = (r) => { let w = 0, up = 0, dn = 0; for (const p of r.fr) { w = Math.max(w, p.img.w); up = Math.max(up, p.oy); dn = Math.max(dn, p.img.h - p.oy); } let lw = 0, rw = 0; for (const p of r.fr) { lw = Math.max(lw, p.ox); rw = Math.max(rw, p.img.w - p.ox); } return { cw: lw + rw + pad, lw, up, h: up + dn + pad }; };
  const maxCols = o.cols || 14; let W = 0, H = 0; const lay = [];
  for (const r of rows) { const c = cellsOf(r), n = r.fr.length, per = Math.min(n, maxCols), lines = Math.ceil(n / per); lay.push({ r, c, per, y: H }); W = Math.max(W, per * c.cw + 70); H += lines * c.h + lab; }
  const img = new Img(W, H), bg = [C('#24223f'), C('#2c2848')], bg2 = [C('#1d1b33'), C('#25223e')];
  lay.forEach(({ r, c, per, y }, ri) => {
    const B2 = ri % 2 ? bg : bg2; img.rect(0, y, W, Math.ceil(r.fr.length / per) * c.h + lab, B2[0]);
    label(img, 2, y + 2, (r.kind + ' ' + r.anim).slice(0, 40));
    r.fr.forEach((p, i) => { const cx = (i % per) * c.cw + 2, cy = y + lab + Math.floor(i / per) * c.h; img.rect(cx, cy, c.cw - 2, c.h - 2, B2[1]); img.blit(p.img, cx + c.lw - p.ox + 1, cy + c.up - p.oy + 1); label(img, cx + 1, cy + c.h - 7, i, C('#6a6488')); });
  });
  img.save(file, o.scale || 3); return img;
}
// a close look at chosen frames: kind, anim, indices, at scale (for checking the drawing)
export function zoom(preview, list, file, scale = 6) {
  const fr = []; for (const [kind, anim, idx] of list) for (const p of preview) if (p.kind === kind && p.anim === anim && (idx === undefined || idx.includes(p.i))) fr.push(p);
  return contact(fr, file, { scale, cols: 8 });
}
