import {harness} from './_recast.mjs';
import {wardenBuild} from './_recast_wardens.mjs';
import {register} from './_orders.mjs';
// The painter's kit for the foes of the City State of Phobos (cutpurses, magi, citydead, soldiery, lords). Not a pack
// itself (the leading underscore keeps tools/bake_packs.mjs away). Every figure is a skeleton posed per frame and
// rasterised straight onto the grid with hard banded shading from the one light (upper front): limbs, cloth, armour
// and weapons at whatever angle the frame needs; heads, hands and boots pixelled by hand as character grids
// (tools/art/foes/_heads.mjs), mirrored never rotated. Colours come only from the master ramps (tools/art/palette.mjs).
//
// A look (what a kind is made of) + a pose (where its joints are this frame) -> one frame. Coordinates: x forward
// (the figure faces right), y down, feet on y = 0. A pose:
//   hip [x, y]        the pelvis (y negative: above the floor)          lean   torso from upright, degrees, + forward
//   fn, ff [x, y, p]  near / far ankle targets on the floor; p: 'flat' | 'tip' (heel up) | 'heel' (toe up) | 'air'
//   hn, hf [x, y]     near / far hand, from its own shoulder (IK; eb / ebf flip an elbow); grip2: the far hand on the
//                     near weapon's second grip.   w / wf: the weapon's angle in that hand (0 ahead, 90 up, 180 back)
//   head 'level'|'flat', hx / hy nudge it; nod: forward and down a pixel or two
//   hand / handF 'fist'|'open'|'claw'    smear [a0, a1]: a cut's trace from tip angle a0 to a1 about the shoulder
//   cape (deg the cloak and tails fly back), rise (clip below the floor: clawing up out of earth), dissolve 0..1
//   fx: [{ k: 'glow', at: 'hand'|'handF'|'tip'|[x, y], r, R }, ...]   gone: the weapon has left the hand
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, add, sub, len, LIGHT, ikp, blend } from '../rig.mjs';
import { PHOBOS as PH, ENV, HERO, ZOMBIE as Z, GORE, INK } from '../palette.mjs';
import { HEADS, HANDS, BOOTS, DEVICES } from './_heads.mjs';

export { PH, ENV, HERO, Z, GORE, INK, C, clamp, lerp, hash, bayer, Img, Atlas, blend, add, sub, len };
export const R = Math.round;
export const VOID = C('#0e0814');
export const D2R = Math.PI / 180;
// a weapon angle as a unit vector (0 ahead, 90 straight up)
export const wv = (a) => [Math.cos(a * D2R), -Math.sin(a * D2R)];
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const angOf = (v) => Math.atan2(-v[1], v[0]) / D2R;

// ------------------------------------------------------------------------------------------------ shaders
// across a strip: + towards the edge that faces the light
const towards = (s, nx, ny) => { const k = nx * LIGHT[0] + ny * LIGHT[1]; return Math.abs(k) < 0.1 ? s * 0.35 : s * Math.sign(k); };
// cloth and skin: a body tone, one step up on the lit edge, one down on the shadow edge (the hero's and the dead's look)
export const band = (Rm, i, o = {}) => (s, u, x, y, nx, ny) => { const q = towards(s, nx, ny); return Rm[clamp(i + (q > (o.hi ?? 0.42) ? 1 : q < -(o.lo ?? 0.4) ? -1 : 0) + (o.d || 0), 0, Rm.length - 1)]; };
// metal: hard bands, a bright stripe in from the lit edge and the shadow mass on the far one
export const metal = (Rm, o = {}) => (s, u, x, y, nx, ny) => {
  const q = towards(s, nx, ny), b = o.base ?? Math.floor((Rm.length - 1) / 2), n = Rm.length - 1;
  const i = q > 0.78 ? b + 1 : q > 0.22 ? b + 2 : q > -0.3 ? b : q > -0.72 ? b - 1 : b - 2;
  return Rm[clamp(i + (o.d || 0), o.min ?? 0, o.max ?? n)];
};
export const solid = (c) => () => c;
export const seg = (L, a, b, w0, w1, sh, o) => ribbon(L, [a, b], [w0, w1], sh, o);
// a filled shape with cloth light across it: the front (x+) lit, the back in shade, folds running down it
export function drape(L, pts, Rm, o = {}) {
  let x0 = Infinity, x1 = -Infinity; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
  const spans = new Map();
  L.poly(pts, (x, y) => { let s = spans.get(y); if (!s) { s = rowSpan(pts, y + 0.5); spans.set(y, s); } if (!s) return 0;
    const t = (x + 0.5 - s[0]) / Math.max(1, s[1] - s[0]), fold = o.folds ? Math.sin((x - x0) * (o.folds) + (o.phase || 0) + y * (o.slant || 0)) : 0;
    const v = (o.base ?? 0.42) + (t - 0.5) * (o.spread ?? 0.62) + fold * (o.depth ?? 0.12) - (o.fall ? clamp((y - (o.fall[0])) / o.fall[1], 0, 1) * 0.2 : 0);
    return Rm[clamp(Math.floor(clamp(v) * (Rm.length - 0.001)), o.min ?? 0, o.max ?? Rm.length - 1)]; });
}
function rowSpan(pts, yc) { const xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } if (xs.length < 2) return null; return [Math.min(...xs), Math.max(...xs)]; }
// convex hull (for robes and skirts that follow the legs in any pose)
export function hull(P) {
  const p = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// a disc lit from the upper front
export const ball = (L, c, r, Rm, o = {}) => L.ellipse(c[0], c[1], r * (o.sx || 1), r * (o.sy || 1), (x, y, a, b) => { const v = 0.55 + 0.5 * (a * 0.6 - b * 0.8) + (o.bias || 0); return Rm[clamp(Math.floor(clamp(v) * (Rm.length - 0.001)), o.min ?? 0, Rm.length - 1)]; });
// a glow: dithered rings from a hot core (dither is for glow, smears and sky only)
export function glow(L, c, r, Rm, o = {}) {
  const n = Rm.length; L.ellipse(c[0], c[1], r, r * (o.sy || 1), (x, y, a, b) => { const d = Math.sqrt(a * a + b * b), v = 1 - d; const i = Math.floor(v * n * (o.k ?? 1.15) + (bayer(x, y) - 0.5) * 1.4); if (i < (o.min ?? 0)) return 0; return Rm[clamp(i, 0, n - 1)]; });
}
// a smear: hot at the leading end, breaking into dither towards the tail
export function smear(L, pts, ws, Rm = PH.smear) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i])); if (tot < 2) return;
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / tot; if (t > 0.74) return Math.abs(s) < 0.5 ? Rm[3] : Rm[2]; return bayer(x, y) < t * 1.45 - 0.05 ? Rm[t > 0.45 ? 2 : 1] : 0; }, { flat: true });
}
// the arc a weapon's tip sweeps about a centre, a0 -> a1 (weapon-angle degrees), radius r0 -> r1
export function arcSmear(L, c, r0, r1, a0, a1, w = 5, Rm) {
  const pts = [], ws = [], n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 10));
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push(add(c, wv(lerp(a0, a1, t)), lerp(r0, r1, t))); ws.push(lerp(1.2, w, t)); }
  smear(L, pts, ws, Rm);
}

// ------------------------------------------------------------------------------------------------ grids
const GC = new Map();
// a hand-pixelled grid in a figure's colours (cached by grid and palette)
export function sprite(src, pal) { const key = src + '|' + pal.__k; let g = GC.get(key); if (!g) { g = grid(src, pal); GC.set(key, g); } return g; }
// stamp a grid with its anchor on point q (pixel space); flip mirrors it about the anchor
export const stamp = (L, im, at, q, flip = false, flipY = false) => {
  const x0 = R(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), y0 = R(q[1]) - (flipY ? im.h - 1 - at[1] : at[1]);
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.d[(flipY ? im.h - 1 - y : y) * im.w + (flip ? im.w - 1 - x : x)]; if (c >>> 24) L.px(x0 + x, y0 + y, c); }
};

// ------------------------------------------------------------------------------------------------ bodies
// Proportions in pixels, for a man about 62 px to the crown. Kinds scale these (k), or set their own.
export const BUILD = {
  man: { ank: 4, sh: 12, th: 13, T: 18, ua: 10.5, fa: 10, neck: 2.5, hipW: 9.6, waistW: 9, chestW: 11.4, uaW: [4.4, 3.6], faW: [3.6, 3], thW: [5.6, 4.6], shW: [4.4, 3.4], neckW: 3.4 },
  lean: { ank: 4, sh: 11.5, th: 12, T: 16.5, ua: 10, fa: 9.5, neck: 2.5, hipW: 8, waistW: 7.4, chestW: 9.2, uaW: [3.8, 3.2], faW: [3.2, 2.6], thW: [5, 4], shW: [4, 3], neckW: 3 },
  big: { ank: 4, sh: 12.5, th: 13.5, T: 19, ua: 11, fa: 10.5, neck: 2.5, hipW: 11, waistW: 11.4, chestW: 13.6, uaW: [5.6, 4.8], faW: [5, 4.2], thW: [6.8, 5.6], shW: [5.4, 4.4], neckW: 4.4 },
  knight: { ank: 4, sh: 13, th: 13.5, T: 19, ua: 10.5, fa: 10, neck: 2.5, hipW: 10, waistW: 10, chestW: 12.8, uaW: [5.4, 4.4], faW: [4.6, 4], thW: [6.4, 5.4], shW: [5.4, 4.4], neckW: 4 },
  small: { ank: 4, sh: 10, th: 11, T: 15, ua: 9, fa: 8.5, neck: 2, hipW: 7.6, waistW: 7, chestW: 8.6, uaW: [3.6, 3], faW: [3, 2.6], thW: [4.8, 4], shW: [3.8, 3], neckW: 3 },
};
export const hipH = (b, bend = 0.97) => (b.sh + b.th) * bend + b.ank;

// Resolve every joint of a pose (pixel space through T, but kept in world space here)
export function solve(b, p, wpn) {
  const lean = (p.lean || 0) * D2R, u = [Math.sin(lean), -Math.cos(lean)], n = [Math.cos(lean), Math.sin(lean)];
  const H = p.hip, N = add(H, u, b.T), top = add(N, u, b.neck);
  const shN = add(add(N, u, -1.8), n, 0.6 + (b.shX || 0)), shF = add(add(N, u, -2.4), n, -1.6 + (b.shX || 0));
  const hipN = add(H, n, 0.6), hipF = add(H, n, -1.2);
  const ank = (f) => [f[0], (f[1] ?? 0) - b.ank];
  const legN = ikp(hipN, ank(p.fn), b.th, b.sh, -1), legF = ikp(hipF, ank(p.ff), b.th, b.sh, -1);
  const arm = (sh, h, e) => { if (!h) return null; const r = ikp(sh, add(sh, h), b.ua, b.fa, e ?? 1); return { sh, el: r.mid, wr: r.end }; };
  const aN = arm(shN, p.hn, p.eb);
  // the near hand's weapon: a unit along it, the fist round its grip
  let wN = null; if (aN) { const fd = unit(aN.el, aN.wr); aN.fist = add(aN.wr, fd, 1.6); if (p.w !== undefined) wN = { at: aN.fist, u: wv(p.w), a: p.w }; }
  let hf = p.hf; if (p.grip2 && wN && wpn) { const g = add(wN.at, wN.u, -(wpn.grip2 ?? 8)); hf = sub(sub(g, unit(shF, g)), shF); }
  const aF = arm(shF, hf, p.ebf); if (aF) aF.fist = add(aF.wr, unit(aF.el, aF.wr), 1.6);
  const wF = aF && p.wf !== undefined ? { at: aF.fist, u: wv(p.wf), a: p.wf } : null;
  return { u, n, H, N, top, shN, shF, hipN, hipF, legN: { root: hipN, knee: legN.mid, ank: legN.end, p: p.fn[2] || 'flat' }, legF: { root: hipF, knee: legF.mid, ank: legF.end, p: p.ff[2] || 'flat' }, aN, aF, wN, wF };
}

// ------------------------------------------------------------------------------------------------ the painter
// look: { build, k (scale), skin, hair, head, headPal, torso: {R, i}, chest (armour) {R}, tabard {R, trim, device, len},
//         belt R, sash R, arm R, armF (far sleeve), glove R (gauntlet as metal), leg R, greave R, boot R, robe {R, hem},
//         skirt {R, len}, cloak {R, len, inner}, pauldron R, collar R, wpn (weapon def), wpnF (far hand: shield, dagger..),
//         over(F, g, T, pose) extra drawing on top, under(...) behind, eyes }
export function paint(look, pose, o = {}) {
  const b = wardenBuild(look.b, pose), p = pose, F = new Frame(o.w || 200, o.h || 150, o.ox || 100, o.oy || 128), g = solve(b, p, look.wpn), T = (q) => F.P(q);
  const skin=harness(F,g,p,T);
  skin?.back();
  const sepC = look.sep ?? INK, far = (Rm) => Rm, Ln = look;
  const hand = (L, a, kind, R0, d) => { if (!a) return; const fd = unit(a.el, a.wr); drawHand(L, T(a.wr), fd, kind || 'fist', R0, d); };
  const wpn = (L, W, w, which) => { if (W && w && !p.gone) W.draw(L, T(w.at), w.u, w, p, which); };
  // 1. what is behind the body: the cloak's back, a scabbard, a quiver, the weapon when it is carried behind
  if (Ln.under) F.part((L) => Ln.under(L, g, T, p, F), { sep: sepC });
  if (!skin && Ln.cloak) F.part((L) => cloak(L, Ln.cloak, g, T, p, b), { sep: sepC });
  if (p.wBack && g.wN) F.part((L) => wpn(L, Ln.wpn, g.wN, 'n'), { sep: sepC });
  if (g.wF && Ln.wpnF && Ln.wpnF.behind) F.part((L) => wpn(L, Ln.wpnF, g.wF, 'f'), { sep: sepC });
  // 2. the far arm (a step darker), the far leg
  const armDraw = (L, a, far, hk) => { if (!a) return; if(skin)return skin.arm(L,a,far); const sl = far ? (Ln.armF || Ln.arm) : Ln.arm, d = far ? -1 : 0;
    seg(L, T(a.sh), T(a.el), b.uaW[0], b.uaW[1], Ln.armMetal ? metal(sl, { d: d - 1 }) : band(sl, (Ln.armI ?? 2) + d));
    const fa = Ln.glove ? metal(Ln.glove, { d }) : Ln.sleeve === 'short' ? band(Ln.skin, 2 + d) : band(sl, (Ln.armI ?? 2) + d);
    seg(L, T(a.el), T(a.wr), b.faW[0], b.faW[1], fa);
    if (Ln.cuff && !Ln.glove) seg(L, T(add(a.wr, unit(a.wr, a.el), 2.2)), T(add(a.wr, unit(a.wr, a.el), 0.4)), b.faW[1] + 1, b.faW[1] + 0.8, band(Ln.cuff, 2 + d));
    hand(L, a, hk, Ln.glove || Ln.skin, d); };
  if (g.aF && !(Ln.wpnF && Ln.wpnF.shield)) F.part((L) => armDraw(L, g.aF, true, p.handF), { sep: sepC });
  if (g.wF && Ln.wpnF && !Ln.wpnF.behind && !Ln.wpnF.shield) F.part((L) => wpn(L, Ln.wpnF, g.wF, 'f'), { sep: sepC });
  if (p.grip2 && g.wN && !p.wBack) F.part((L) => wpn(L, Ln.wpn, g.wN, 'n'), { sep: sepC });
  if (!Ln.robe || skin?.cloth) F.part((L) => skin ? skin.leg(L,g.legF,true) : leg(L, Ln, b, g.legF, T, true), { sep: sepC });
  // 3. skirts and the body
  if (!skin?.cloth && Ln.skirt) F.part((L) => skirt(L, Ln.skirt, g, T, p, b, true), { sep: sepC });
  F.part((L) => skin ? skin.chest(L) : torso(L, Ln, b, g, T, p), { sep: sepC });
  if (!Ln.robe || skin?.cloth) F.part((L) => skin ? skin.leg(L,g.legN,false) : leg(L, Ln, b, g.legN, T, false), { sep: sepC });
  if (!skin?.cloth && Ln.robe) F.part((L) => robe(L, Ln, b, g, T, p), { sep: sepC });
  if (!skin?.cloth && Ln.skirt && !Ln.skirt.back) F.part((L) => skirt(L, Ln.skirt, g, T, p, b, false), { sep: sepC });
  if (!skin?.cloth && Ln.tabard) F.part((L) => tabard(L, Ln.tabard, b, g, T, p), { sep: sepC });
  if (Ln.mid) F.part((L) => Ln.mid(L, g, T, p, F), { sep: sepC });
  // the shield on the far arm stands in front of the body, under the near arm
  if (g.aF && Ln.wpnF && Ln.wpnF.shield) { F.part((L) => armDraw(L, g.aF, true, p.handF), { sep: sepC }); if (g.wF) F.part((L) => wpn(L, Ln.wpnF, g.wF, 'f'), { sep: sepC }); }
  // 4. the head
  if (!o.noHead) F.part((L) => skin ? skin.head(L,T(g.top)) : head(L, Ln, g, T, p), { sep: sepC });
  if (!skin && Ln.pauldron && g.aN) F.part((L) => ball(L, T(add(g.shN, g.u, 0.6)), b.uaW[0] * 0.78, Ln.pauldron, { sx: 1.05, sy: 0.85, min: 1 }), { sep: sepC });
  // 5. the near arm and its weapon (behind the fist unless carried behind)
  if (g.wN && !p.wBack && !p.grip2 && !p.wOver) F.part((L) => wpn(L, Ln.wpn, g.wN, 'n'), { sep: sepC });
  if (g.aN) F.part((L) => armDraw(L, g.aN, false, p.hand), { sep: sepC });
  if (g.wN && p.wOver) F.part((L) => wpn(L, Ln.wpn, g.wN, 'n'), { sep: sepC });
  if (Ln.over) F.part((L) => Ln.over(L, g, T, p, F), { sep: sepC });
  if (p.wire && g.aN && g.aF) { const a = T(g.aN.fist), c = T(g.aF.fist); F.part((L) => { L.line(R(a[0]), R(a[1]), R(c[0]), R(c[1]), p.wire === 2 ? HERO.steel[4] : HERO.steel[2]); }); }
  // 6. what is not the body: smears, glows (drawn after the outline: light has no outline)
  if (p.rise !== undefined) clipFloor(F, p.rise);
  if (p.dissolve) { const dd = p.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < dd) F.img.px(x, y, 0); }
  F.finish();
  if (p.rise !== undefined) for (let x = 0; x < F.w; x++) for (let y = F.oy; y < F.h; y++) F.img.px(x, y, 0);
  const L2 = F.layer();
  if (p.smear && g.wN && Ln.wpn) { const r = Ln.wpn.reach + len(sub(g.wN.at, g.shN)) - 2; arcSmear(L2, T(g.shN), r - 3, r, p.smear[0], p.smear[1], Ln.wpn.smearW || 5, Ln.smearR); }
  if (p.streak && g.wN && Ln.wpn) { const tip = add(g.wN.at, g.wN.u, Ln.wpn.reach + 1); smear(L2, [T(add(tip, g.wN.u, -20 * p.streak)), T(add(tip, g.wN.u, -3))], [1, 3.4], Ln.smearR); }
  for (const fx of p.fx || []) FX[fx.k](L2, fx, g, T, Ln, p);
  if (p.dissolve) for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < p.dissolve) L2.px(x, y, 0);
  F.img.blit(L2, 0, 0);
  F.g = g; return F;
}
const clipFloor = (F, row) => { for (let y = F.oy + row; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0); };
// where a named point of the solved pose lies (for fx, hit boxes, missiles), world space
export function pointOf(g, at, Ln) {
  if (Array.isArray(at)) return at;
  if (at === 'hand') return g.aN ? g.aN.fist : g.N; if (at === 'handF') return g.aF ? g.aF.fist : g.N;
  if (at === 'tip') return g.wN && Ln && Ln.wpn ? add(g.wN.at, g.wN.u, Ln.wpn.reach) : g.N;
  if (at === 'head') return add(g.top, g.u, 5); if (at === 'chest') return add(g.N, g.u, -4);
  if (at === 'mid') return mid(g.aN ? g.aN.fist : g.N, g.aF ? g.aF.fist : g.N);
  return g.N;
}
export const FX = {
  glow: (L, f, g, T, Ln) => glow(L, T(add(pointOf(g, f.at, Ln), f.off || [0, 0])), f.r, f.R, { sy: f.sy, k: f.kk }),
  ring: (L, f, g, T, Ln) => { const c = T(add(pointOf(g, f.at, Ln), f.off || [0, 0])); L.ellipse(c[0], c[1], f.r, f.r * (f.sy || 1), (x, y, a, b) => { const d = Math.sqrt(a * a + b * b); return d > 0.72 ? f.R[d > 0.9 ? 1 : 2] : 0; }); },
  draw: (L, f, g, T, Ln, p) => f.fn(L, g, T, p, Ln),
};

// ---- parts
function drawHand(L, q, fd, kind, Rm, d = 0) {
  const sh = HANDS[kind] || HANDS.fist, ax = Math.abs(fd[0]), ay = Math.abs(fd[1]);
  const which = ay > ax * 2.2 ? 'd' : ax > ay * 2.2 ? 'r' : 'dr';
  const im = sprite(sh[which].g, handPal(Rm, d)), at = sh[which].at;
  // grids point down / forward / down-forward: mirror for the other ways
  stamp(L, im, at, add(q, fd, sh.push ?? 1.2), fd[0] < -0.15 && which !== 'd', fd[1] < -0.15 && which !== 'r');
}
const HP = new Map();
function handPal(Rm, d) { const k = Rm.join(',') + d; let p = HP.get(k); if (p) return p; const i = (n) => Rm[clamp(n + d, 0, Rm.length - 1)], m = Rm.length > 4 ? 1 : 0; p = { H: i(3 + m), h: i(2 + m), d: i(1 + m), k: i(0 + m), __k: k }; HP.set(k, p); return p; }

function leg(L, Ln, b, lg, T, far) {
  const d = far ? -1 : 0, hose = Ln.leg, gr = Ln.greave;
  seg(L, T(lg.root), T(lg.knee), b.thW[0], b.thW[1], Ln.thighMetal ? metal(gr, { d }) : band(hose, (Ln.legI ?? 2) + d));
  // the shin, then the boot's shaft over its lower half
  seg(L, T(lg.knee), T(lg.ank), b.shW[0], b.shW[1], gr ? metal(gr, { d }) : band(hose, (Ln.legI ?? 2) + d));
  if (Ln.bootTop) { const kt = mid(lg.ank, lg.knee, Ln.bootTop); seg(L, T(kt), T(lg.ank), b.shW[0] + 0.6, b.shW[1] + 0.4, band(Ln.boot, 2 + d)); seg(L, T(add(kt, unit(lg.ank, lg.knee), 0.6)), T(kt), b.shW[0] + 1.2, b.shW[0] + 1.2, band(Ln.boot, 3 + d)); }
  if (gr && Ln.kneeCop !== false) ball(L, T(add(lg.knee, unit(lg.root, lg.knee), 0.5)), b.shW[0] * 0.62, gr, { min: 1 + (far ? 0 : 1) });
  const bt = BOOTS[Ln.bootKind || 'boot'][lg.p === 'air' ? 'tip' : lg.p] || BOOTS.boot.flat;
  stamp(L, sprite(bt.g, bootPal(Ln.boot, d, Ln.bootSole)), bt.at, T(lg.ank));
}
const BP = new Map();
function bootPal(Rm, d, sole) { const k = Rm.join(',') + d + sole; let p = BP.get(k); if (p) return p; const i = (n) => Rm[clamp(n + d, 0, Rm.length - 1)]; p = { 1: i(1), 2: i(2), 3: i(3), 4: i(4), 0: i(0), s: sole ?? i(0), __k: k }; BP.set(k, p); return p; }

function torso(L, Ln, b, g, T, p) {
  const t = Ln.torso, H = g.H, N = g.N, u = g.u, n = g.n;
  const hipC = add(H, n, (Ln.belly || 0) * 0.3), chestC = add(N, u, -1.5);
  // the trunk: hip to chest, chest to neck
  ribbon(L, [T(add(H, u, -1)), T(chestC), T(N)], [b.hipW, b.chestW, b.chestW * 0.78], t.metal ? metal(t.R, { d: t.d }) : band(t.R, t.i ?? 2));
  if (Ln.belly) L.ellipse(...T(add(add(H, u, 5), n, 2.5)), Ln.belly, Ln.belly * 1.3, (x, y, a, bb) => t.R[clamp((t.i ?? 2) + (a + -bb * 0.6 > 0.35 ? 1 : a < -0.4 ? -1 : 0), 0, t.R.length - 1)]);
  if (Ln.chest) { // a breastplate: the front of the chest, rounded, metal
    const c = Ln.chest, a0 = add(add(H, u, 3), n, -1), pts = [add(add(N, u, -1), n, -b.chestW * 0.15), add(add(N, u, -2.5), n, b.chestW * 0.46), add(add(H, u, 8), n, b.chestW * 0.52 + (c.bulge || 0.6)), add(add(H, u, 2.5), n, b.hipW * 0.5), add(a0, n, -b.hipW * 0.2)];
    L.poly(pts.map(T), (x, y) => { const q = rowSpan(pts.map(T), y + 0.5); if (!q) return 0; const tt = (x + 0.5 - q[0]) / Math.max(1, q[1] - q[0]); const i = tt > 0.78 ? 4 : tt > 0.5 ? 3 : tt > 0.22 ? 2 : 1; return c.R[clamp(i + (c.d || 0), 0, c.R.length - 1)]; });
  }
  if (Ln.belt) { const y0 = add(H, u, Ln.beltAt ?? 2.2); seg(L, T(add(y0, n, -b.hipW * 0.55)), T(add(y0, n, b.hipW * 0.55 + (Ln.belly ? 2 : 0))), 2.2, 2.2, band(Ln.belt, 2)); if (Ln.buckle) L.px(...T(add(y0, n, b.hipW * 0.45 + (Ln.belly ? 2 : 0))).map(R), Ln.buckle); }
  if (Ln.sash) { const y0 = add(H, u, 3.6); ribbon(L, [T(add(y0, n, -b.hipW * 0.55)), T(add(y0, n, b.hipW * 0.55))], [3.2, 3.2], band(Ln.sash, 2)); ribbon(L, [T(add(y0, n, -b.hipW * 0.45)), T(add(add(y0, n, -b.hipW * 0.7 - (p.cape || 0) * 0.04), u, -6))], [2.6, 2], band(Ln.sash, 1)); }
  if (Ln.bandolier) ribbon(L, [T(add(add(N, u, -1.5), n, -b.chestW * 0.4)), T(add(add(H, u, 3), n, b.hipW * 0.42))], [1.8, 1.8], band(Ln.bandolier, 2));
  if (Ln.collar) seg(L, T(add(N, n, -b.chestW * 0.3)), T(add(N, n, b.chestW * 0.3)), 3, 3, band(Ln.collar, 2));
  // the neck
  seg(L, T(add(N, u, -0.5)), T(g.top), b.neckW, b.neckW * 0.9, band(Ln.neckR || Ln.skin, 2));
  if (Ln.gorget) seg(L, T(add(N, u, -1.4)), T(add(N, u, 1.6)), b.neckW + 2.2, b.neckW + 1.4, metal(Ln.gorget));
}
function tabard(L, tb, b, g, T, p) {
  const H = g.H, N = g.N, u = g.u, n = g.n, lg = tb.len ?? 9, kn = mid(g.legN.knee, g.legF.knee, 0.35), sw = (p.cape || 0) * 0.05;
  const top = add(N, u, -2.2), wb = b.chestW * 0.5, bot = add(H, u, -lg);
  const pts = [add(top, n, -wb * 0.15), add(top, n, wb + 0.4), add(add(H, u, 4), n, b.hipW * 0.62), add(add(bot, n, b.hipW * 0.55 + (kn[0] - H[0]) * 0.25), [0, 0], 1), add(add(bot, n, -b.hipW * 0.1 - sw * 4), [(kn[0] - H[0]) * 0.2, 0], 1)];
  const P = pts.map(T); drape(L, P, tb.R, { base: tb.base ?? 0.5, spread: 0.7, folds: 0.9, depth: 0.1 });
  if (tb.trim) { for (let i = 1; i < 4; i++) L.line(...P[i].map(R), ...P[i + 1 < P.length ? i + 1 : 0].map(R), i === 3 ? tb.trim[1] : tb.trim[0]); }
  if (tb.device) { const dv = DEVICES[tb.device], c = T(add(add(N, u, -6.5), n, wb * 0.55)); stamp(L, sprite(dv.g, { a: tb.devR[0], b: tb.devR[1], c: tb.devR[2] ?? tb.devR[1], __k: tb.devR.join() }), dv.at, c); }
}
function skirt(L, sk, g, T, p, b, back) {
  const H = g.H, u = g.u, n = g.n, f = sk.len ?? 0.6, lgN = g.legN, lgF = g.legF;
  const along = (lg, t) => t <= 1 ? mid(lg.root, lg.knee, t) : mid(lg.knee, lg.ank, t - 1);
  const sw = (p.cape || 0) * 0.06;
  const pts = back
    ? [add(add(H, u, 3), n, -b.hipW * 0.6), add(add(H, u, 3), n, b.hipW * 0.3), add(along(lgF, f), n, 2.5), add(add(along(lgF, f), n, -3.4 - sw * 6), [0, 0.5], 1)]
    : [add(add(H, u, 3), n, -b.hipW * 0.55), add(add(H, u, 3), n, b.hipW * 0.62), add(along(lgN, f), [3, 0], 1), add(along(lgN, f), [-2.5 - sw * 4, 0.5], 1), add(along(lgF, f * 0.9), [-3 - sw * 5, 0], 1)];
  drape(L, hull(pts).map(T), sk.R, { base: back ? 0.3 : 0.48, spread: 0.6, folds: 1.1, depth: 0.1, min: back ? 0 : 1 });
  if (sk.hem && !back) { const P = [along(lgN, f), along(lgF, f * 0.9)].map(T); L.line(...add(P[0], [2, 0]).map(R), ...add(P[1], [-2, 0]).map(R), sk.hem); }
}
function robe(L, Ln, b, g, T, p) {
  const rb = Ln.robe, H = g.H, N = g.N, u = g.u, n = g.n, hm = rb.hem ?? 4, lgN = g.legN, lgF = g.legF, sw = (p.cape || 0) * 0.08;
  const lift = (q) => add(q, [0, -(rb.lift ?? 2.5)]);
  const pts = [add(add(N, u, -1), n, -b.chestW * 0.48), add(add(N, u, -1), n, b.chestW * 0.5), add(add(H, u, 4), n, b.hipW * 0.62 + (Ln.belly || 0) * 0.5), add(lgN.knee, n, 3), add(lgF.knee, n, -3.5),
    add(lift(lgN.ank), [hm + 1, 0], 1), add(lift(lgN.ank), [-hm * 0.6, 0], 1), add(lift(lgF.ank), [-hm - 1.5 - sw * 6, 0], 1), add(lift(lgF.ank), [hm * 0.4, 0], 1), add(add(H, u, 4), n, -b.hipW * 0.62 - sw * 3)];
  const P = hull(pts).map(T); drape(L, P, rb.R, { base: rb.base ?? 0.44, spread: 0.66, folds: rb.folds ?? 0.75, depth: 0.12, slant: 0.04 });
  if (rb.trim) { const a = T(add(lift(lgN.ank), [hm + 1, 0], 1)), c = T(add(lift(lgF.ank), [-hm - 1.5 - sw * 6, 0], 1)); L.line(R(a[0]), R(a[1]), R(c[0]), R(c[1]), rb.trim); L.line(R(a[0]), R(a[1]) - 1, R(c[0]) + 1, R(c[1]) - 1, rb.trim2 ?? rb.trim); }
  if (rb.front) { const top = add(N, u, -2), bot = lift(mid(lgN.ank, lgF.ank, 0.65)); seg(L, T(add(top, n, b.chestW * 0.34)), T(add(bot, [hm * 0.5, 0], 1)), 1.6, 2.2, solid(rb.front)); }
  if (rb.rope) { const y0 = add(H, u, 3); seg(L, T(add(y0, n, -b.hipW * 0.55)), T(add(y0, n, b.hipW * 0.6)), 1.8, 1.8, band(rb.rope, 2)); seg(L, T(add(y0, n, b.hipW * 0.3)), T(add(add(y0, n, b.hipW * 0.36), u, -9)), 1.4, 1.4, band(rb.rope, 1)); }
  // feet under the hem: the toes only
  for (const [lg, d] of [[lgF, -1], [lgN, 0]]) { const bt = BOOTS[Ln.bootKind || 'boot'][lg.p === 'air' ? 'tip' : lg.p] || BOOTS.boot.flat; if (Ln.boot && !rb.noFeet) stamp(L, sprite(bt.g, bootPal(Ln.boot, d, Ln.bootSole)), bt.at, T(lg.ank)); }
}
function cloak(L, ck, g, T, p, b) {
  const N = g.N, H = g.H, u = g.u, n = g.n, cp = (p.cape ?? 0) * D2R, ln = ck.len ?? 34;
  // from the back of the shoulders down past the knees, the hem flying back by `cape`
  const top = add(add(N, u, -0.5), n, -b.chestW * 0.25), hang = [-Math.sin(cp) * ln, Math.cos(cp) * ln * 0.98];
  const hemB = add(add(top, hang), [-(ck.flare ?? 5), 0]), hemF = add(add(top, hang), [ck.front ?? 4, -2]);
  const pts = [add(top, n, b.chestW * 0.2), add(top, n, -b.chestW * 0.55), add(add(H, u, 6), n, -b.hipW * 0.9 - Math.sin(cp) * 8), hemB, hemF, add(add(H, u, 4), n, -b.hipW * 0.1)];
  drape(L, hull(pts).map(T), ck.R, { base: ck.base ?? 0.32, spread: 0.5, folds: 0.8, depth: 0.14, max: ck.max });
  if (ck.inner) { const q = [hemB, hemF, add(hemF, [-1, -3]), add(hemB, [1, -2.5])].map(T); L.poly(q, ck.inner); }
}
function head(L, Ln, g, T, p) {
  const H = HEADS[Ln.head]; if (!H) return;
  const v = H[p.head || 'level'] || H.level, nod = p.nod || 0;
  const q = add(add(g.top, g.n, (p.hx || 0) + nod * 0.6), [0, (p.hy || 0) + nod * 0.5]);
  stamp(L, sprite(v.g, Ln.headPal), v.at, T(q), !!v.flip);
}

// ------------------------------------------------------------------------------------------------ the head palette
// Letters in a head grid: 1-5 skin; h H j hair; a b c d e hood or hat cloth; i I f F W metal; t T trim; k void;
// o O eyes (or their glow); s S bone; r R rot or lips; m M mask cloth; x X an accent; g G a second accent
export function headPal(o) {
  const s = o.skin || HERO.skin, hr = o.hair || HERO.hair, c = o.cloth || PH.rag, m = o.metal || PH.plate, t = o.trim || ENV.gold, mk = o.mask || c;
  const pick = (Rm, i) => Rm[clamp(i, 0, Rm.length - 1)];
  const off = (Rm) => (Rm.length > 5 ? 1 : 0);
  const p = { 1: s[0], 2: s[1], 3: s[2], 4: s[3], 5: s[4], h: hr[0], H: hr[1], j: hr[2],
    a: pick(c, 0 + off(c)), b: pick(c, 1 + off(c)), c: pick(c, 2 + off(c)), d: pick(c, 3 + off(c)), e: pick(c, 4 + off(c)),
    i: pick(m, 0 + off(m)), I: pick(m, 1 + off(m)), f: pick(m, 2 + off(m)), F: pick(m, 3 + off(m)), W: pick(m, 4 + off(m)),
    t: pick(t, 2), T: pick(t, 3), k: VOID, o: o.eye ?? Z.bone[3], O: o.eye2 ?? o.eye ?? Z.bone[2],
    s: Z.bone[1], S: Z.bone[3], r: o.lip ?? Z.rot[1], R: o.lip2 ?? Z.rot[2], m: pick(mk, 1 + off(mk)), M: pick(mk, 2 + off(mk)),
    x: o.acc ? o.acc[0] : ENV.flame[2], X: o.acc ? o.acc[1] : ENV.flame[3], g: o.acc2 ? o.acc2[0] : PH.rune[1], G: o.acc2 ? o.acc2[1] : PH.rune[2] };
  p.__k = Object.values(p).join(',');
  return p;
}

// ------------------------------------------------------------------------------------------------ weapons
// A weapon: { reach (px from the fist to the tip), grip2 (px back along it to the far hand), draw(L, h, u, w, pose) }:
// h the fist (pixel space), u a unit along it towards the tip. Drawn at the frame's angle, never turned as a bitmap.
const nrm = (u) => [u[1], -u[0]];   // the edge that faces up when the weapon points ahead
export const W = {
  // a straight sword: grip through the fist, the cross, the blade, its lit edge
  sword: (o = {}) => ({ reach: o.len ?? 30, smearW: 5, draw(L, h, u) {
    const bl = o.len ?? 30, s = o.steel || HERO.steel, n = nrm(u), gc = o.guard || HERO.gold;
    seg(L, add(h, u, -3.5), add(h, u, 2), 2.2, 2.2, solid((o.grip || PH.leather)[3]));
    L.px(...add(h, u, -4.2).map(R), gc[2]);
    seg(L, add(add(h, u, 2.8), n, -3.2), add(add(h, u, 2.8), n, 3.2), 1.6, 1.6, solid(gc[2])); L.px(...add(add(h, u, 2.8), n, 2.6).map(R), gc[3]);
    ribbon(L, [add(h, u, 3.5), add(h, u, bl - 4), add(h, u, bl)], [o.w ?? 3, (o.w ?? 3) - 0.6, 0.8], (sx) => (sx > 0.25 ? s[4] : sx > -0.3 ? s[3] : s[1]));
    seg(L, add(h, u, 4.5), add(h, u, bl - 6), 0.9, 0.9, solid(s[2])); } }),
  // a long thin blade with a swept hilt: the rapier
  rapier: (o = {}) => ({ reach: o.len ?? 38, smearW: 3, draw(L, h, u) {
    const bl = o.len ?? 38, s = o.steel || HERO.steel, n = nrm(u), gc = o.guard || HERO.gold;
    seg(L, add(h, u, -3), add(h, u, 1.5), 2, 2, solid(PH.leather[3])); L.px(...add(h, u, -3.8).map(R), gc[3]);
    // the cup and the swept bars round the fist
    L.ellipse(...add(h, u, 2.2), 2.2, 2.2, (x, y, a, b) => (a * a + b * b > 0.45 ? gc[a - b > 0 ? 3 : 2] : 0));
    seg(L, add(add(h, u, 2.4), n, -3.4), add(add(h, u, 2.4), n, 3.4), 1.2, 1.2, solid(gc[2]));
    ribbon(L, [add(h, u, 3.4), add(h, u, bl)], [1.8, 0.8], (sx) => (sx > 0 ? s[4] : s[2])); } }),
  dagger: (o = {}) => ({ reach: o.len ?? 13, smearW: 3, draw(L, h, u) {
    const bl = o.len ?? 13, s = o.steel || HERO.steel, n = nrm(u);
    seg(L, add(h, u, -2.5), add(h, u, 1.5), 1.8, 1.8, solid((o.grip || PH.leather)[3]));
    seg(L, add(add(h, u, 2.2), n, -2), add(add(h, u, 2.2), n, 2), 1.3, 1.3, solid((o.guard || ENV.iron)[4]));
    ribbon(L, [add(h, u, 2.8), add(h, u, bl)], [2.4, 0.6], (sx) => (sx > 0 ? s[4] : s[2])); } }),
  // a long hafted weapon held two-handed. head: 'spear' | 'halberd' | 'axe' | 'bill' | 'banner' | 'glaive'
  pole: (o = {}) => ({ reach: o.len ?? 40, grip2: o.grip2 ?? 11, smearW: 6, draw(L, h, u, w, p) {
    const L1 = o.len ?? 40, back = o.back ?? 14, wd = o.wood || ENV.wood, s = o.steel || HERO.steel, n = nrm(u);
    ribbon(L, [add(h, u, -back), add(h, u, L1 - (o.head === 'spear' ? 7 : 4))], [2.2, 2], (sx) => wd[sx > 0.2 ? 4 : sx > -0.4 ? 3 : 2]);
    if (o.butt) seg(L, add(h, u, -back - 1.5), add(h, u, -back + 1), 2.6, 2.6, metal(o.butt));
    const tip = add(h, u, L1);
    if (o.head === 'spear') { ribbon(L, [add(tip, u, -9), add(tip, u, -5), tip], [1.6, 4.2, 0.6], (sx) => (sx > 0.2 ? s[4] : sx > -0.3 ? s[3] : s[1])); seg(L, add(tip, u, -10.5), add(tip, u, -8.5), 3, 3, solid(s[1])); }
    if (o.head === 'halberd' || o.head === 'axe' || o.head === 'bill') {
      // the blade on the edge side, a spike past the end, a fluke or hook behind
      const b0 = add(tip, u, o.head === 'axe' ? -2 : -5), bw = o.head === 'axe' ? 12 : 9, bh = o.head === 'axe' ? 8 : 6.5;
      const edge = o.head === 'bill' ? [add(b0, n, -1), add(add(b0, u, -4), n, -bh * 0.7), add(add(b0, u, -bw * 0.8), n, -bh * 0.9), add(add(b0, u, -bw), n, -1)]
        : [add(b0, n, -0.5), add(add(b0, u, 1.5), n, -bh), add(add(b0, u, -bw * 0.5), n, -bh * 1.08), add(add(b0, u, -bw), n, -bh * 0.92), add(add(b0, u, -bw + 1.5), n, -0.5)];
      L.poly(edge, (x, y) => { const q = rowSpan(edge, y + 0.5); if (!q) return 0; const tt = (x + 0.5 - q[0]) / Math.max(1, q[1] - q[0]); return s[tt > 0.7 ? 4 : tt > 0.3 ? 3 : 2]; });
      ribbon(L, edge.slice(1, 4), [1.2, 1.2, 1.2], solid(s[4]));
      if (o.head === 'halberd') { ribbon(L, [add(tip, u, -2), add(tip, u, 5)], [2.4, 0.6], (sx) => (sx > 0 ? s[4] : s[2])); const hk = [add(add(b0, u, -bw * 0.45), n, 0.8), add(add(b0, u, -bw * 0.25), n, 4.2), add(add(b0, u, -bw * 0.65), n, 3), add(add(b0, u, -bw * 0.75), n, 0.8)]; L.poly(hk, s[2]); }
      if (o.head === 'bill') ribbon(L, [add(tip, u, -2), add(tip, u, 4)], [2, 0.6], solid(s[3]));
      seg(L, add(b0, u, -bw - 1), add(b0, u, 1), 2.8, 2.8, solid(s[1]));
    }
    if (o.draw) o.draw(L, h, u, n, tip, p); } }),
  // a club, a mace, a hammer: a short haft and a weight at the end
  club: (o = {}) => ({ reach: o.len ?? 24, smearW: 6, draw(L, h, u) {
    const ln = o.len ?? 24, wd = o.wood || ENV.wood, n = nrm(u);
    ribbon(L, [add(h, u, -4), add(h, u, ln - 4), add(h, u, ln)], [2.4, o.thick ?? 4.2, (o.thick ?? 4.2) - 0.6], (sx) => wd[sx > 0.3 ? 4 : sx > -0.3 ? 3 : 2]);
    if (o.bands) for (const t of [0.6, 0.85]) seg(L, add(add(h, u, ln * t), n, -2.6), add(add(h, u, ln * t), n, 2.6), 1.2, 1.2, solid(o.bands[2]));
    if (o.nails) for (const [t, s] of [[0.7, 1], [0.82, -1], [0.92, 1]]) L.px(...add(add(h, u, ln * t), n, s * 2.6).map(R), o.nails[3]); } }),
  mace: (o = {}) => ({ reach: o.len ?? 26, smearW: 6, head: true, draw(L, h, u) {
    const ln = o.len ?? 26, m = o.metal || ENV.iron, n = nrm(u);
    seg(L, add(h, u, -4), add(h, u, ln - 4), 2, 2, metal(m, { base: 2 }));
    const c = add(h, u, ln - 3);
    for (let k = -1; k <= 1; k++) ribbon(L, [add(add(c, u, -3), n, k * 1.8), add(add(c, u, 0), n, k * 3.4), add(add(c, u, 3), n, k * 1.8)], [1.6, 2.4, 1.4], solid(m[k > 0 ? 4 : k < 0 ? 2 : 3]));
    if (o.bright) {   // a polished head: a lit steel ball under the flanges, a glint on the side the light strikes
      const b = o.bright; L.ellipse(...c, 3.6, 3.6, (x, y, a, d) => b[d - a * 0.5 < -0.35 ? 4 : d - a * 0.5 < 0.45 ? 3 : 2]);
      for (const k of [-1, 1]) seg(L, add(add(c, u, -1.5), n, k * 4.4), add(add(c, u, 1.5), n, k * 4.4), 1.6, 1.6, solid(b[k > 0 ? 4 : 2]));
      seg(L, add(c, u, 3.6), add(c, u, 5.2), 1.6, 1.6, solid(b[3]));
      return; }
    L.px(...add(c, u, 4).map(R), m[3]); } }),
  axe: (o = {}) => ({ reach: o.len ?? 40, grip2: o.grip2 ?? 12, smearW: 8, head: true, draw(L, h, u) {
    const ln = o.len ?? 40, wd = o.wood || ENV.wood, s = o.steel || PH.black, n = nrm(u), b0 = add(h, u, ln - 3);
    ribbon(L, [add(h, u, -13), add(h, u, ln)], [2.6, 2.4], (sx) => wd[sx > 0.2 ? 4 : sx > -0.4 ? 3 : 2]);
    // a great crescent on the edge side
    const bh = o.bh ?? 11, pts = [add(add(b0, u, 3), n, -1), add(add(b0, u, 7), n, -bh * 0.7), add(add(b0, u, 4), n, -bh), add(add(b0, u, -3), n, -bh * 1.05), add(add(b0, u, -9), n, -bh * 0.75), add(add(b0, u, -6), n, -1)];
    L.poly(pts, (x, y) => { const q = rowSpan(pts, y + 0.5); if (!q) return 0; const tt = (x + 0.5 - q[0]) / Math.max(1, q[1] - q[0]); return s[tt > 0.75 ? 5 : tt > 0.4 ? 4 : tt > 0.15 ? 3 : 2]; });
    ribbon(L, pts.slice(1, 5), [1.2, 1.4, 1.4, 1.2], solid(o.edge || HERO.steel[3]));
    seg(L, add(b0, u, -7), add(b0, u, 4), 3.4, 3.4, metal(s, { base: 2 })); L.px(...add(add(b0, u, 0), n, 2.4).map(R), s[4]);
    if (o.spike) ribbon(L, [add(add(b0, u, -1), n, 1.5), add(add(b0, u, -2), n, 6)], [2.2, 0.6], solid(s[3])); } }),
  // a two-handed sword (the knight-captain's): a long grip for both fists
  great: (o = {}) => ({ reach: o.len ?? 44, grip2: o.grip2 ?? 4.5, smearW: 7, draw(L, h, u) {
    const bl = o.len ?? 44, s = o.steel || HERO.steel, n = nrm(u), gc = o.guard || HERO.gold;
    seg(L, add(h, u, -8), add(h, u, 2), 2.4, 2.4, solid(PH.leather[3])); L.ellipse(...add(h, u, -9), 1.6, 1.6, gc[3]);
    seg(L, add(add(h, u, 3), n, -4.5), add(add(h, u, 3), n, 4.5), 1.8, 1.8, solid(gc[2])); L.px(...add(add(h, u, 3), n, 4).map(R), gc[4]);
    ribbon(L, [add(h, u, 4), add(h, u, bl - 5), add(h, u, bl)], [o.w ?? 4, (o.w ?? 4) - 0.6, 0.8], (sx) => (sx > 0.25 ? s[4] : sx > -0.3 ? s[3] : s[1]));
    seg(L, add(h, u, 5.5), add(h, u, bl - 8), 1, 1, solid(s[2])); } }),
  // a shield on the far arm, its face turned a little to us. kind: 'kite' | 'round' | 'tower' | 'buckler'
  shield: (o = {}) => ({ shield: true, reach: 0, draw(L, h, u, w) {
    const Rm = o.R || PH.blood, rim = o.rim || ENV.iron, k = o.kind || 'kite', up = [0, -1];
    const ww = k === 'tower' ? 8 : k === 'round' ? 7.5 : k === 'buckler' ? 4 : 7.5, hh = k === 'tower' ? 17 : k === 'round' ? 7.5 : k === 'buckler' ? 4 : 13;
    const c = add(h, [o.dx ?? 1.5, o.dy ?? -1]);
    let pts;
    if (k === 'kite') pts = [add(c, [-ww * 0.5, -hh * 0.62]), add(c, [ww * 0.5, -hh * 0.62]), add(c, [ww * 0.55, -hh * 0.1]), add(c, [0, hh * 0.95]), add(c, [-ww * 0.55, -hh * 0.1])];
    else if (k === 'tower') pts = [add(c, [-ww * 0.5, -hh * 0.6]), add(c, [ww * 0.5, -hh * 0.66]), add(c, [ww * 0.5, hh * 0.58]), add(c, [-ww * 0.5, hh * 0.64])];
    else { const q = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; q.push(add(c, [Math.cos(a) * ww * 0.62, Math.sin(a) * hh])); } pts = q; }
    L.poly(pts, (x, y) => { const q = rowSpan(pts, y + 0.5); if (!q) return 0; const tt = (x + 0.5 - q[0]) / Math.max(1, q[1] - q[0]); return Rm[clamp(tt > 0.72 ? 4 : tt > 0.3 ? 3 : 2, 0, Rm.length - 1)]; });
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), rim[a[0] + b[0] > 2 * c[0] ? 4 : 2]); }
    if (o.boss !== false) ball(L, add(c, [0.5, -hh * 0.05]), k === 'buckler' ? 1.8 : 2.2, rim, { min: 2 });
    if (o.device) { const dv = DEVICES[o.device]; stamp(L, sprite(dv.g, { a: o.devR[0], b: o.devR[1], c: o.devR[2] ?? o.devR[1], __k: o.devR.join() }), dv.at, add(c, [0.5, -hh * 0.18])); }
    if (k === 'tower') { L.line(R(c[0] - ww * 0.5 + 1), R(c[1] - 1), R(c[0] + ww * 0.5 - 1), R(c[1] - 1), rim[3]); } } }),
  // the crossbow: a stock along u, the prod across it at the front, the string, a bolt when loaded
  crossbow: (o = {}) => ({ reach: 18, draw(L, h, u, w, p) {
    const wd = o.wood || ENV.wood, s = o.steel || ENV.iron, n = nrm(u), front = add(h, u, 13), sp = p.span ?? 1;
    seg(L, add(h, u, -8), add(h, u, 15), 3.2, 2.6, (sx) => wd[sx > 0.2 ? 4 : sx > -0.3 ? 3 : 2]);
    // the prod is seen nearly end on: a short bar across, swept a little back
    const ta = add(add(front, n, 8), u, -3 * sp), tb = add(add(front, n, -8), u, -3 * sp);
    ribbon(L, [ta, front, tb], [1.6, 2.6, 1.6], metal(s, { base: 3 }));
    const nock = add(h, u, p.drawn === false ? 9 : 2);
    L.line(...ta.map(R), ...nock.map(R), PH.rope[4]); L.line(...tb.map(R), ...nock.map(R), PH.rope[3]);
    if (p.loaded !== false) seg(L, nock, add(front, u, 3), 1.2, 1.2, solid(HERO.steel[3]));
    seg(L, add(h, u, -1), add(add(h, u, -1), n, -3), 1.2, 1.2, solid(s[3])); } }),
  // a bow held upright in the far fist; the near hand draws the string (pose.draw 0..1)
  bow: (o = {}) => ({ reach: 0, behind: false, draw(L, h, u, w, p) {
    const wd = o.wood || ENV.wood, n = nrm(u), ht = o.h ?? 20, dr = p.draw ?? 0;
    const top = add(add(h, n, ht), u, -3 - dr * 2), bot = add(add(h, n, -ht), u, -3 - dr * 2);
    ribbon(L, [top, add(add(h, n, ht * 0.5), u, 0.5), add(h, u, 1.5), add(add(h, n, -ht * 0.5), u, 0.5), bot], [1.2, 2, 2.6, 2, 1.2], (sx) => wd[sx > 0 ? 4 : 2]);
    const nock = add(h, u, -4 - dr * 12);
    L.line(...top.map(R), ...nock.map(R), PH.bone[4]); L.line(...nock.map(R), ...bot.map(R), PH.bone[3]);
    if (p.arrow !== false && dr > 0.1) { seg(L, nock, add(h, u, 6), 1, 1, solid(ENV.wood[4])); seg(L, add(h, u, 4), add(h, u, 8), 1.8, 0.6, solid(HERO.steel[3])); L.px(...add(nock, n, 1).map(R), PH.blood[4]); } } }),
  staff: (o = {}) => ({ reach: o.len ?? 26, grip2: 0, draw(L, h, u, w, p) {
    const wd = o.wood || ENV.bark, ln = o.len ?? 26;
    ribbon(L, [add(h, u, -(o.back ?? 22)), add(h, u, ln)], [2, 2.4], (sx) => wd[sx > 0.2 ? 4 : sx > -0.4 ? 3 : 2]);
    if (o.top) o.top(L, add(h, u, ln), u, p); } }),
  lantern: (o = {}) => ({ reach: 0, draw(L, h, u, w, p) {
    // it hangs from the fist by its bail, whatever way the arm points
    const c = add(h, [0, 7]), m = o.metal || ENV.iron, lit = p.unlit ? PH.ash : ENV.flame;
    L.line(R(h[0]), R(h[1]), R(c[0] - 2), R(c[1] - 4), m[3]); L.line(R(h[0]), R(h[1]), R(c[0] + 2), R(c[1] - 4), m[2]);
    L.rect(R(c[0] - 2.5), R(c[1] - 4), 6, 8, m[1]); L.rect(R(c[0] - 1.5), R(c[1] - 3), 4, 6, lit[p.unlit ? 2 : 3]); L.rect(R(c[0] - 0.5), R(c[1] - 2), 2, 3, lit[p.unlit ? 3 : 4]);
    L.hline(R(c[0] - 3), R(c[0] + 3), R(c[1] - 5), m[3]); L.hline(R(c[0] - 2), R(c[0] + 2), R(c[1] + 4), m[2]); L.px(R(c[0] + 0.5), R(c[1] - 6), m[4]); } }),
  // a weighted chain (the Chain Duke's men) or a ball and chain (his champion): links along a sagging line
  chain: (o = {}) => ({ reach: o.len ?? 30, smearW: 4, head: true, draw(L, h, u, w, p) {
    const ln = (o.len ?? 30) * (p.reel ?? 1), m = o.metal || ENV.iron, sag = p.sag ?? 4, n = [0, 1]; let prev = null;
    for (let t = 0; t <= 1.0001; t += 1 / Math.max(4, ln / 2)) { const q = add(add(h, u, ln * t), n, sag * Math.sin(Math.PI * t * 0.9)); const k = Math.round(t * ln / 2) & 1; L.px(R(q[0]), R(q[1]), m[k ? 4 : 2]); if (prev && Math.abs(prev[0] - q[0]) + Math.abs(prev[1] - q[1]) > 1.5) L.px(R((q[0] + prev[0]) / 2), R((q[1] + prev[1]) / 2), m[3]); prev = q; }
    const end = add(add(h, u, ln), n, sag * Math.sin(Math.PI * 0.9));
    if (o.ball) { ball(L, end, o.ball, m, { min: 1 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; L.px(R(end[0] + Math.cos(a) * (o.ball + 1)), R(end[1] + Math.sin(a) * (o.ball + 1)), m[4]); } }
    else ball(L, end, 2, m, { min: 1 }); } }),
  pot: (o = {}) => ({ reach: 4, draw(L, h, u, w, p) { const c = add(h, [0, -2.5]); ball(L, c, 3.2, o.R || ENV.earth.slice(2), {}); L.hline(R(c[0] - 1), R(c[0] + 1), R(c[1] - 3.5), PH.rag[1]); L.px(R(c[0]), R(c[1] - 4.5), ENV.flame[3]); L.px(R(c[0] + 1), R(c[1] - 5.5), ENV.flame[4]); } }),
  purse: () => ({ reach: 3, draw(L, h) { const c = add(h, [0, 4]); ball(L, c, 2.8, PH.leather.slice(1), {}); L.px(R(c[0]), R(c[1] - 3), ENV.gold[3]); L.px(R(c[0] - 1), R(c[1] - 3), ENV.gold[4]); } }),
  bone: (o = {}) => ({ reach: o.len ?? 18, smearW: 5, draw(L, h, u) { const ln = o.len ?? 18, n = nrm(u); seg(L, add(h, u, -3), add(h, u, ln - 2), 2.6, 2.2, band(PH.bone, 3)); ball(L, add(add(h, u, ln - 1), n, 1.4), 2, PH.bone, { min: 2 }); ball(L, add(add(h, u, ln - 1), n, -1.4), 2, PH.bone, { min: 1 }); } }),
  knife: (o = {}) => (o.len ? { reach: 9, smearW: 2, draw(L, h, u) {   // the long knife in the hand (drawn longer; reach stays 9 so its hit box is the old one): a guard, a broad blade, a white glint on its lit edge
    const s = HERO.steel, n = nrm(u), bl = o.len;
    seg(L, add(h, u, -2.5), add(h, u, 1.5), 1.8, 1.8, solid(PH.leather[3]));
    seg(L, add(add(h, u, 2.2), n, -2.2), add(add(h, u, 2.2), n, 2.2), 1.4, 1.4, solid(ENV.gold[2]));
    ribbon(L, [add(h, u, 2.8), add(h, u, bl - 4), add(h, u, bl)], [3.2, 2.8, 0.8], (sx) => (sx > 0.2 ? s[4] : sx > -0.35 ? s[3] : s[1]));
    seg(L, add(add(h, u, bl * 0.5), n, 1), add(add(h, u, bl * 0.5 + 3), n, 1), 1.2, 1.2, solid(HERO.smear[3]));
  } } : { reach: 9, smearW: 2, draw(L, h, u) { const s = HERO.steel; seg(L, add(h, u, -2), add(h, u, 1.5), 1.6, 1.6, solid(PH.leather[3])); ribbon(L, [add(h, u, 1.8), add(h, u, 9)], [2, 0.5], (sx) => (sx > 0 ? s[4] : s[2])); } }),
  hook: (o = {}) => ({ reach: 14, smearW: 4, draw(L, h, u) { const s = ENV.iron, n = nrm(u); seg(L, add(h, u, -3), add(h, u, 2), 2.6, 2.6, solid(ENV.wood[3])); seg(L, add(h, u, 2), add(h, u, 10), 1.8, 1.8, metal(s, { base: 3 })); ribbon(L, [add(h, u, 10), add(add(h, u, 13), n, -2), add(add(h, u, 11.5), n, -5), add(add(h, u, 9), n, -5.5)], [1.8, 1.8, 1.4, 0.8], solid(s[4])); } }),
};

// ------------------------------------------------------------------------------------------------ animation
// A kind's animations: lists of [ticks, pose] -> frames. ev marks a frame: hit (the weapon's box is the blow), rel
// (a missile leaves the named point), step (a footfall), and anything else the behaviour wants to know.
export function anim(frames, o = {}) { return { frames, loop: !!o.loop, ...o }; }
// a walk cycle from a stride: n frames, ticks each; feet stay planted for the speed this returns (px a tick)
export function gait(b, o = {}) {
  const n = o.n ?? 8, dur = o.dur ?? 5, S = o.stride ?? 14, lift = o.lift ?? 4, bob = o.bob ?? 1.2, h0 = hipH(b, o.bend ?? 0.95);
  const frames = [];
  for (let i = 0; i < n; i++) {
    const ph = i / n, foot = (q) => { q = (q % 1 + 1) % 1; if (q < 0.5) return [S / 2 - S * (q / 0.5), 0, 'flat']; const t = (q - 0.5) / 0.5; return [-S / 2 + S * (0.5 - Math.cos(t * Math.PI) / 2), -lift * Math.sin(t * Math.PI), t < 0.35 ? 'tip' : 'air']; };
    const fn = foot(ph), ff = foot(ph + 0.5), sw = Math.cos(ph * Math.PI * 2);
    const pose = { hip: [o.hipX ?? 0, -h0 + bob * Math.abs(Math.sin(ph * Math.PI * 2 + Math.PI / 2)) - (o.sink ?? 0)], lean: (o.lean ?? 4), fn, ff, sw, ph, cape: (o.cape ?? 12) + 6 * Math.abs(sw) };
    frames.push(o.pose ? o.pose(pose, i, sw) : pose);
  }
  return { frames: frames.map((p) => [dur, p]), loop: true, speed: +(S / (n / 2 * dur)).toFixed(4) };
}
// keyed poses tweened: keys [[t, pose], ...] sampled at the given ticks. Returns [[dur, pose], ...]
export function tween(keys, at) { const out = []; for (let i = 0; i < at.length; i++) { const t = at[i], nx = at[i + 1] ?? t + 4; out.push([nx - t, sampleKeys(keys, t)]); } return out; }
function sampleKeys(keys, t) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i + 1 < keys.length; i++) { const [ta, a] = keys[i], [tb, b] = keys[i + 1]; if (t >= ta && t <= tb) { const k = (t - ta) / (tb - ta || 1), e = k * k * (3 - 2 * k); return blend(a, b, e); } } return keys[keys.length - 1][1]; }

// Bake a family: defs = { kindId: { look, anims: { name: { frames: [[dur, pose, ev?], ...], loop } } } }
// (width: the atlas's widest row; it grows downward)
// -> { atlas, meta: { kinds: { kind: { anim: { frames, dur, loop, speed, hit: {i: box}, rel: {i: [x, y]}, ev } } }, shots } }
export function bakeFamily(prefix, defs, extra, width = 2048) {
  const atlas = new Atlas(width), meta = { kinds: {} };
  for (const [kind, K] of Object.entries(defs)) {
    meta.kinds[kind] = {}; const seen = new Map();
    for (const [name, A] of Object.entries(K.anims)) {
      const m = (meta.kinds[kind][name] = { frames: [], dur: [], loop: !!A.loop });
      if (A.speed) m.speed = A.speed;
      A.frames.forEach(([dur, pose, ev], i) => {
        const key = JSON.stringify(pose); let fname = seen.get(key), F = null;
        if (!fname) { fname = `${prefix}_${kind}_${seen.size}`; F = (K.paint || paint)(K.look, pose, K.frame); seen.set(key, fname); atlas.add(fname, F.img, { ox: F.ox, oy: F.oy }); register(atlas,F,pose,p=>(K.paint||paint)(K.look,p,K.frame),'city'); }
        m.frames.push(fname); m.dur.push(dur);
        if (ev) {
          const g = F ? F.g : solve(K.look.b, pose, K.look.wpn);
          if (ev.hit) { (m.hit || (m.hit = {}))[i] = ev.hit === true ? weaponBox(K.look, g, pose) : ev.hit; }
          if (ev.rel) { const q = pointOf(g, ev.rel, K.look); (m.rel || (m.rel = {}))[i] = [R(q[0]), R(q[1])]; }
          const rest = { ...ev }; delete rest.hit; delete rest.rel; if (Object.keys(rest).length) (m.ev || (m.ev = {}))[i] = rest;
        }
      });
    }
  }
  if (extra) extra(atlas, meta);
  return { atlas, meta };
}
// the box a weapon covers in a frame (from the feet: forward, up, w, h), padded a little
export function weaponBox(look, g, p) {
  const W0 = look.wpn; if (!g.wN || !W0) { const q = g.aN ? g.aN.fist : g.N; return [R(q[0] - 4), R(q[1] - 6), 12, 12]; }
  const a = add(g.wN.at, g.wN.u, Math.max(0, W0.reach * 0.25)), b = add(g.wN.at, g.wN.u, W0.reach + 2);
  const x0 = Math.min(a[0], b[0]) - 3, x1 = Math.max(a[0], b[0]) + 3, y0 = Math.min(a[1], b[1]) - 4, y1 = Math.max(a[1], b[1]) + 4;
  return [R(x0), R(y0), R(x1 - x0), R(y1 - y0)];
}
// a contact sheet of every frame of every animation, for eyeballing: rows per anim
export function preview(defs, kind, scale = 3) {
  const K = defs[kind], rows = [];
  for (const [name, A] of Object.entries(K.anims)) rows.push(A.frames.map(([, p]) => (K.paint || paint)(K.look, p, K.frame)));
  const cw = 110, ch = 100, W0 = Math.max(...rows.map((r) => r.length)) * cw, img = new Img(W0, rows.length * ch);
  rows.forEach((r, j) => r.forEach((F, i) => { img.rect(i * cw, j * ch, cw, ch, (i + j) & 1 ? C('#2b2840') : C('#34314c')); img.hline(i * cw, i * cw + cw - 1, j * ch + 86, C('#4a4660')); img.blit(F.img, i * cw + 40 - F.ox, j * ch + 86 - F.oy); }));
  return img;
}
