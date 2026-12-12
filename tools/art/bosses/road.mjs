// The Sexton of the Vesper Road: the boss of the road (src/bosses/road.js), atlas boss_road.
// The castle's gravedigger, buried in his own graveyard and not resting. Twice Straker's height and stooped with it: a
// rusty black frock coat to the knee, a broad felt hat gone green, a long grey face, the grave-bell on his rope belt,
// and the long iron-shod spade he dug every grave on the road with. He sleeps under a fresh mound with the spade stood
// in it; he claws up out of the earth, and at the end the earth takes him back.
// Every frame is posed on a skeleton and rasterised part by part (tools/art/rig.mjs), lit from the one light.
import { Img, C, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, cyl, cloth, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1, GORE } from '../palette.mjs';
import { tone, lit, seg, unit, P, axes, lump, smear, clipRow, bakeAnims, addStill, angled, contact, INK } from './_kit1.mjs';

const CO = B1.sexCoat, SK = B1.sexSkin, HT = B1.sexHat, WD = E.wood, IR = E.iron, RU = Z.rust, BZ = E.bronze, DT = E.earth, BN = Z.bone;
const VOID = C('#0e0814');
const D = { T: 36, UA: 22, FA: 21, TH: 26, SH: 25, ANK: 4, HAFT: 64, BLADE: 20 };
const LEG = D.TH + D.SH - 2;

// ---------------------------------------------------------------- skeleton
// pose (frame space: x forward, y down, feet on y = 0): hip [x, y], lean and curl (degrees the spine and the upper back
// tip forward), nod (the head tips forward), sp = the spade { b: butt (the T-grip) [x, y], a: rig angle butt -> blade,
// hn, hf: how far down the haft each hand grips (null = that hand lets go) } or { planted: [x, y] } (stood in the ground),
// hN / hF = where a free hand goes, fn / ff = feet [x, y, pitch], sway = coat swing, jaw (open), bell (rung by the far hand)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -4), f2, 2.5), shF = add(add(neck, u2, -4), f2, -3.5);
  const sp = p.sp || {}, held = !sp.planted;
  const along = (d) => add(sp.b, dir(sp.a), d);
  const tgtN = p.hN || (held && sp.hn != null ? along(sp.hn) : add(shN, [4, 30])), tgtF = p.hF || (held && sp.hf != null ? along(sp.hf) : add(shF, [-2, 30]));
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, dir(headA), 3);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN: arm(shN, tgtN), armF: arm(shF, tgtF), legN: leg(add(hip, f1, 1.5), p.fn), legF: leg(add(hip, f1, -2), p.ff) };
}

// ---------------------------------------------------------------- parts
function boot(L, ankle, pitch, far) {
  const A = axes(ankle, 90 + pitch), R = Z.boot, b = far ? -1 : 0;
  A.poly(L, [[-5, -2], [-5, 3.5], [3, 4.6], [9.5, 4.6], [12.5, 3.2], [12, 0.4], [6, -1.4], [3, -4], [-3, -4.6]], (s, t) => tone(R, t < -1.6 ? 0.7 : t > 3.4 ? 0.12 : s > 8 ? 0.5 : 0.36, b));
  A.poly(L, [[-5.4, 3.2], [12.6, 3.2], [12.4, 5.2], [-5.4, 5.2]], () => R[0]);    // the sole, worn through at the toe
  P(L, A.at(10, 0), R[3 + b]); P(L, A.at(11, 0.6), R[4 + b]);
}
function hand(L, el, q, style, far) {
  const u = unit(el, q), n = [-u[1], u[0]], R = SK, b = far ? -1 : 0;
  if (style === 'claw' || style === 'open') {   // fingers spread, long and bony
    L.ellipse(q[0] + u[0] * 2, q[1] + u[1] * 2, 3.6, 3.6, lump(R, q[0] + u[0] * 2, q[1] + u[1] * 2, 3.6, 3.6, -0.05 + b * 0.15));
    for (const [a, l] of [[-0.75, 6], [-0.25, 8], [0.2, 8.5], [0.6, 7]]) { const d = [u[0] * Math.cos(a) - u[1] * Math.sin(a), u[0] * Math.sin(a) + u[1] * Math.cos(a)], c = style === 'claw' ? 0.9 : 0;
      const k = add(add(q, u, 3.5), d, l * 0.55), tip = add(k, [d[0] + n[0] * c * Math.sign(a + 0.01), d[1] + n[1] * c], l * 0.5);
      ribbon(L, [add(q, u, 2.5), k, tip], [2.4, 2, 1.4], (s) => tone(R, 0.55 + s * 0.2 + b * 0.15)); P(L, k, R[4 + b]); }
    return;
  }
  // a fist round the haft: knuckles to the outside, the thumb over
  const c = add(q, u, 1);
  L.ellipse(c[0], c[1], 3.4, 3.4, lump(R, c[0], c[1], 3.4, 3.4, -0.2 + b * 0.18));
  for (let i = -2; i <= 2; i++) { P(L, add(add(c, u, 2.4), n, i * 1.1), R[i < 0 ? 3 + b : 2 + b]); P(L, add(add(c, u, 1.2), n, i * 1.1), R[1 + b]); }
  P(L, add(add(c, u, -0.6), n, -2.6), R[3 + b]); P(L, add(add(c, u, 0.4), n, -2.8), R[2 + b]);
}
function arm(L, a, far, o = {}) {
  const b = far ? -0.3 : -0.1, R = CO;
  seg(L, a.sh, a.el, 9, 7.4, R, b);
  seg(L, a.el, a.hand, 7.2, 6, R, b - 0.04);
  // the cuff: frayed, turned back, a hand's width short of the wrist so the bone of it shows
  const u = unit(a.el, a.hand), cf = add(a.hand, u, -4.6);
  ribbon(L, [add(cf, u, -1.5), add(cf, u, 1.2)], [8.2, 8.6], (s) => tone(R, 0.6 + s * 0.25 + b), { flat: true });
  seg(L, add(cf, u, 1), a.hand, 3.6, 3.2, SK, b - 0.1);
  if (o.hand !== 'none') hand(L, a.el, a.hand, o.hand || 'fist', far);
}
function leg(L, g, far) {
  const b = far ? -0.24 : 0;
  seg(L, g.root, g.knee, 11, 9, CO, b - 0.08);
  ribbon(L, [g.knee, g.ankle], [8.6, 7], (s, u, x, y, nx, ny) => tone(Z.ragB, lit(s, nx, ny) + b - (u % 7 < 1 ? 0.14 : 0)));   // breeches gone to rags, cross-gartered
  boot(L, g.ankle, g.pitch, far);
}
// the spade: an ash haft with a T-grip at the butt, an iron socket, a pointed blade with a lit bevel and a rusted edge
function spade(L, b, a, o = {}) {
  const A = axes(b, a), H = D.HAFT, BL = D.BLADE;
  ribbon(L, [A.at(-1), A.at(H - 2)], [3.4, 3.4], (s) => WD[s > 0.25 ? 5 : s < -0.4 ? 2 : 4], { flat: true });
  A.poly(L, [[-2.6, -5.5], [0.8, -5.5], [0.8, 5.5], [-2.6, 5.5]], (s, t) => WD[s < -1.6 ? 5 : t > 4 || t < -4 ? 3 : 4]);   // the T-grip
  ribbon(L, [A.at(H - 7), A.at(H + 0.5)], [4.6, 5.2], (s, u) => (u > 6.4 ? IR[2] : s > 0.3 ? IR[4] : s < -0.4 ? IR[1] : IR[3]), { flat: true });
  A.poly(L, [[H, -6.6], [H + 1.5, -7.4], [H + BL - 6, -6.2], [H + BL + 0.5, 0], [H + BL - 6, 6.2], [H + 1.5, 7.4], [H, 6.6]], (s, t, x, y) => {
    const e = Math.max(Math.abs(t) - 4.6, 0) + Math.max(s - (H + BL - 7), 0) * 0.6;   // the worn edge
    if (s > H + BL - 4 && Math.abs(t) < 1.2) return RU[3];
    if (e > 1.4) return o.wet ? DT[4] : IR[5];
    const v = 0.5 - t * 0.05 * Math.sign(A.n[0] || 1) + (s - H) * 0.012;
    if ((s - H) % 9 < 1.2 && Math.abs(t) < 4) return IR[2];
    return tone(IR, v + 0.1, (s > H + 12 && t > 1.5 && t < 4) ? -1 : 0) === IR[1] ? RU[1] : tone(IR, v + 0.1);
  });
  for (const t of [-3, 3]) P(L, A.at(H + 2, t), IR[5]);       // rivets
  if (o.earth) A.poly(L, [[H + 4, -6], [H + 13, -7], [H + 18, -2], [H + 18, 3], [H + 11, 7], [H + 4, 6.4]], (s, t) => tone(DT, 0.55 - t * 0.06 + ((s * 7 + t * 3) % 5 < 1 ? -0.2 : 0)));   // a load of grave earth
}
// the grave-bell: bronze, green at the lip, hung from the belt or rung in the far hand; sw tips it
function bell(L, q, sw = 0, big = 1) {
  const A = axes(q, 180 + sw);   // axis up from the lip to the crown... we draw from the handle down
  const S = axes(q, sw), h = 9 * big, w = 4.6 * big;
  S.poly(L, [[0, -1.2], [2, -2.4], [h - 3, -w + 0.6], [h, -w - 0.8], [h + 1.4, 0], [h, w + 0.8], [h - 3, w - 0.6], [2, 2.4], [0, 1.2]], (s, t) => {
    if (s > h - 0.6) return E.verdigris[t < 0 ? 2 : 1];
    return tone(BZ, 0.62 - t * 0.12 / big + (s < 2 ? 0.1 : 0) - (s > h - 3 ? 0.12 : 0));
  });
  S.poly(L, [[-4, -1], [0, -1], [0, 1], [-4, 1]], () => WD[3]);   // the wooden handle
  P(L, S.at(h + 1.2, 0), BZ[1]); P(L, S.at(h + 2.4, 0), BZ[5]);  // the clapper
  void A;
}
// the head under the hat. q = the top of the neck, a = the head's axis (rig angle, 180 = upright), o.jaw opens the mouth
const HK = 1.3;   // the head is drawn a third larger than its grid: a long face that reads at a distance
function head(L, q, a, o = {}) {
  const A = axes(q, a, HK), R = SK;
  const shade = (cx, cy, rx, ry, bias = 0) => { const c = A.at(cx, cy); return lump(R, c[0], c[1], Math.max(rx, ry) * HK, Math.max(rx, ry) * HK, bias); };
  // the skull, long; the face falls away below the cheekbone
  const sk = shade(11, 1.5, 8, 8, 0.02);
  for (let y = -40; y < 40; y++) for (let x = -40; x < 40; x++) { const X = Math.round(q[0]) + x, Y = Math.round(q[1]) + y, [s, t] = A.st(X, Y); const u = (s - 11.5) / 8.2, v = (t - 0.5) / 7.4; if (u * u + v * v <= 1) L.px(X, Y, sk(X, Y)); }
  const jaw = o.jaw || 0;
  A.poly(L, [[9.5, 4], [9, 7.6], [6.6, 10.6], [5.2, 10.4], [5, 8.4], [3.5, 8.4], [2.6, 7.6], [-0.5 - jaw, 7.2 - jaw * 0.3], [-2 - jaw, 5.6 - jaw * 0.3], [-1.5 - jaw * 0.6, 2], [1.5, -1.5], [6, -2]], (s, t, x, y) => {
    if (s > 4.6 && s < 9.6 && t > 7.4) return tone(R, 0.72);                                                       // the nose, lit
    if (s < 3 && s > 1.6 - jaw && t > 4.6) return jaw > 0.6 ? VOID : R[1];                                        // the mouth
    if (s < 2.2 && t > 2 && s > -1.2 - jaw && (Math.round(t * 2) % 2 === 0)) return BN[2];                        // teeth, long in the gum
    if (s > 3.2 && s < 6.4 && t > 1.5 && t < 6) return R[1];                                                       // the hollow under the cheekbone
    return sk(x, y);
  });
  // the eye: a deep socket with one pale point in it, and the brow over it
  A.poly(L, [[11.6, 3.2], [12.2, 6.6], [10.6, 8], [8.4, 7.2], [8.6, 3.8]], () => VOID);
  { const e = A.at(10.2, 5.8), x = Math.round(e[0]), y = Math.round(e[1]); if (o.eye === 'shut') L.hline(x - 1, x + 1, y, R[2]); else { L.px(x, y, o.glow ? Z.eyeGlow : Z.eye); L.px(x + 1, y, o.glow ? Z.eye : Z.eye); L.px(x, y - 1, o.glow ? Z.eye : BN[2]); } }
  A.line(L, 12.6, 3, 12.6, 8.6, R[4]); A.line(L, 13.2, 3.4, 13.2, 7.6, R[3]);
  // hair: a few lank grey hanks out from under the hat at the back
  for (const [s0, t0, l] of [[13, -6, 9], [11, -6.8, 11], [9, -6, 7]]) { A.line(L, s0, t0, s0 - l + 2, t0 - l * 0.18, BN[0]); A.line(L, s0 - l + 2, t0 - l * 0.18, s0 - l, t0 - l * 0.2, Z.hair[2]); }
  // the beard: thin, long, gone to root
  for (const [t0, l] of [[2.5, 7], [4, 9], [5.5, 6]]) { A.line(L, -1.5 - jaw, t0, -3 - jaw, t0 - 0.3, BN[1]); A.line(L, -3 - jaw, t0 - 0.3, -1.5 - jaw - l, t0 - l * 0.3, Z.hair[1]); }
  if (o.hat !== false) {
    // the hat: a soft crown pinched at the front, a broad brim that droops at the back, a cord band
    A.poly(L, [[14, -7.5], [21, -6.6], [24.5, -3], [25, 2.5], [23, 7], [19, 8.4], [14, 8]], (s, t, x, y) => (s < 15.6 ? HT[1] : tone(HT, 0.62 - t * 0.04 + (s > 22 ? 0.1 : 0) - (t > 5.5 ? 0.2 : 0))));
    A.line(L, 15, -7, 15, 8, Z.ragB[2]); A.line(L, 14.3, -7, 14.3, 8, Z.ragB[1]);
    A.poly(L, [[14.6, -16], [16.2, -11], [15.8, -3], [16.4, 6], [15.8, 14], [14.2, 18], [12.4, 15.6], [12.8, 6], [12.6, -4], [11.8, -12]], (s, t) => (s > 15 ? tone(HT, 0.78 - Math.abs(t) * 0.02) : s > 13.6 ? HT[2] : HT[0]));
  }
}
// the coat from waist to neck, lapels and belt; then the skirt from the waist to below the knee, parting round the legs
function torso(L, g, p) {
  const us = [0, D.T * 0.36, D.T * 0.72, D.T - 1], ws = [17, 17.5, 19, 15];
  ribbon(L, us.map((u) => g.at(u)), ws, (s, u, x, y, nx, ny) => {
    const v = lit(s, nx, ny), top = D.T - u;
    if (s > 0.42 && top > 4 && top < 26) return tone(CO, v + 0.12, s > 0.8 ? 1 : 0);      // the lapel and front edge, lit
    if (s > 0.28 && s < 0.42 && top > 4 && top < 24) return CO[0];                           // under the lapel
    if (u < 4.2 && u > 1.6) return tone(Z.ragB, v + 0.05);                                    // the rope belt
    return tone(CO, v - 0.14);
  });
  for (const u of [D.T * 0.5, D.T * 0.68]) { const q = g.at(u, 6.6); P(L, q, BZ[5]); P(L, add(q, [0, 1]), BZ[2]); }    // two brass buttons left
  // a high collar turned up against the cold
  ribbon(L, [g.at(D.T - 3, -2), g.at(D.T + 2.5, -3)], [12, 10], (s, u, x, y, nx, ny) => tone(CO, lit(s, nx, ny) + 0.06));
}
function skirt(L, g, p) {
  const sw = p.sway || 0, top = g.at(2.5), kn = g.legN.knee, kf = g.legF.knee, mid = [(kn[0] + kf[0]) / 2 - sw * 0.5, Math.max(kn[1], kf[1]) + 8];
  const w = clamp(Math.abs(kn[0] - kf[0]) + 15, 17, 34);
  ribbon(L, [top, vlerp(top, mid, 0.5), mid], [19, 21, w], (s, u, x, y, nx, ny) => {
    const v = lit(s, nx, ny) + Math.sin(s * 1.6 * Math.PI + u * 0.06 + sw * 0.4) * 0.2;
    return tone(CO, v - 0.14);
  }, { flat: true });
  // a ragged hem
  for (let x = 0; x < L.w; x++) { let y = L.h - 1; while (y > 0 && !L.a(x, y)) y--; if (y < 2) continue; const n = [0, 1, 2, 1, 0, 0, 3, 1][(x * 5 + 3) % 8]; for (let j = 0; j < n; j++) L.px(x, y - j, 0); }
}
const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// his belt: the keys at the front hip, the grave-bell at the back (unless it is in his hand)
function belt(L, g, p) {
  const k = g.at(2.6, 6.5); for (let i = 0; i < 3; i++) { const q = add(k, [i * 1.4 - 1, 3 + i]); L.line(k[0], k[1], q[0], q[1] + 3, IR[4]); P(L, add(q, [0, 4]), IR[5]); P(L, add(q, [1, 4]), IR[3]); }
  if (!p.bell) bell(L, g.at(3, -7), 6 + (p.sway || 0) * 4, 0.8);
}

// ---------------------------------------------------------------- the whole figure
export function drawSexton(p) {
  const F = new Frame(232, 196, 116, 150), g = solve(p), T = (q) => F.P(q), sep = CO[0];
  const sp = p.sp || {}, sw = p.sway || 0;
  // the spade stood in the earth, or carried
  const spadeAt = sp.planted ? { b: add(sp.planted, dir(sp.a ?? 4), -(D.HAFT + D.BLADE - (sp.sink ?? 7))), a: sp.a ?? 4 } : sp;
  // the spade's points, for the game: the blade's middle and tip
  const bladeC = add(spadeAt.b, dir(spadeAt.a), D.HAFT + D.BLADE * 0.5), tip = add(spadeAt.b, dir(spadeAt.a), D.HAFT + D.BLADE);
  const behind = p.spBack;                          // the spade carried behind the body (over the shoulder, the far side)
  if (p.smearB) F.part((L) => smear(L, p.smearB.map(T), p.smearW || [1, 4, 7, 9]));
  if (behind) F.part((L) => spade(L, T(spadeAt.b), spadeAt.a, p.spO || {}), { sep: INK });
  F.part((L) => arm(L, { sh: T(g.armF.sh), el: T(g.armF.el), hand: T(g.armF.hand) }, true, { hand: p.handF || (sp.hf != null && !sp.planted ? 'fist' : 'open') }));
  if (p.bell) F.part((L) => bell(L, T(add(g.armF.hand, [0, -2])), p.bell.sw || 0, 1.7));
  F.part((L) => leg(L, { root: T(g.legF.root), knee: T(g.legF.knee), ankle: T(g.legF.ankle), pitch: g.legF.pitch }, true), { sep });
  F.part((L) => leg(L, { root: T(g.legN.root), knee: T(g.legN.knee), ankle: T(g.legN.ankle), pitch: g.legN.pitch }, false), { sep, sepAll: true });
  F.part((L) => skirt(L, { ...g, at: (u, v) => T(g.at(u, v)), legN: { knee: T(g.legN.knee) }, legF: { knee: T(g.legF.knee) } }, p), { sep });
  F.part((L) => torso(L, { at: (u, v) => T(g.at(u, v)) }, p), { sep, sepAll: true });
  F.part((L) => belt(L, { at: (u, v) => T(g.at(u, v)) }, p));
  if (!behind) F.part((L) => spade(L, T(spadeAt.b), spadeAt.a, p.spO || {}), { sep: INK });
  F.part((L) => { seg(L, T(add(g.neck, g.u2, -2)), T(g.hq), 6.4, 5.4, SK, -0.2); head(L, T(g.hq), g.headA, { jaw: p.jaw, eye: p.eye, glow: p.glow, hat: p.hat }); }, { sep: INK, sepAll: true });
  F.part((L) => arm(L, { sh: T(g.armN.sh), el: T(g.armN.el), hand: T(g.armN.hand) }, false, { hand: p.handN || (sp.hn != null && !sp.planted ? 'fist' : 'open') }), { sep, sepAll: true });
  if (p.smear) F.part((L) => smear(L, p.smear.map(T), p.smearW || [1, 4, 7, 9]));
  if (p.clip !== false) clipRow(F.img, F.oy + 1 + (p.clipAt || 0));
  F.finish();
  const eyeQ = axes(g.hq, g.headA).at(10.2, 6.2);
  return { img: F.img, ox: F.ox, oy: F.oy, pts: { blade: bladeC, tip, hand: g.armN.hand, eye: eyeQ, head: g.hq, hip: g.hip } };
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -50], lean: 12, curl: 14, nod: 8, fn: [7, 0, 0], ff: [-8, 0, 0], sway: 0 };
// the spade over his shoulder: the near hand under the socket end, the haft along the shoulder, the blade up behind
const SHOULDER = (dx = 0, dy = 0, a = 214) => ({ b: [26 + dx, -54 + dy], a, hn: 4, hf: null });
const pose = (o) => ({ ...BASE, sp: SHOULDER(), ...o });
export function anims() {
  const A = {};
  // ---- idle: breathing, the head lifting and dropping, the coat stirring
  A.idle = { loop: true, frames: [
    f(14, pose({})), f(12, pose({ hip: [0, -49.4], nod: 11, sway: 1, sp: SHOULDER(0, 0.6) })),
    f(14, pose({ hip: [0, -49], lean: 13, nod: 13, sway: 2, eye: 'shut', sp: SHOULDER(0, 1) })), f(12, pose({ hip: [0, -49.6], nod: 9, sway: 1, sp: SHOULDER(0, 0.5) })),
  ] };
  // ---- walk: a long heavy stride, the far arm swinging, the spade riding on the shoulder. 7 px a frame, feet planted.
  const FT = [[14, 0, -10, -14, 0, 18], [7, 0, 0, -6, -6, 10], [0, 0, 0, 4, -8, -4], [-7, 0, 8, 12, -3, -12], [-14, 0, 18, 14, 0, -10], [-6, -6, 10, 7, 0, 0], [4, -8, -4, 0, 0, 0], [12, -3, -12, -7, 0, 8]];
  const BOB = [-48, -50.5, -51.5, -50, -48, -50.5, -51.5, -50];
  A.walk = { loop: true, extra: { adv: [7, 7, 7, 7, 7, 7, 7, 7] }, frames: FT.map((q, i) => f(9, pose({ hip: [1, BOB[i]], lean: 15 + (i % 4 === 0 ? 2 : 0), fn: [q[0], q[1], q[2]], ff: [q[3], q[4], q[5]], sway: [2, 1, -1, -2, -2, -1, 1, 2][i],
    hF: [-14 + [8, 4, -2, -8, -10, -6, 0, 6][i], -30 + Math.abs([8, 4, -2, -8, -10, -6, 0, 6][i]) * 0.3], sp: SHOULDER(0, BOB[i] + 50) }))) };
  // ---- the chop: both hands carry the spade up over his head and back, it hangs there, and comes down blade-first
  const up1 = pose({ hip: [-2, -51], lean: 2, curl: 4, nod: 0, ff: [-10, 0, 0], sp: { b: [14, -96], a: 205, hn: 4, hf: 20 }, jaw: 1 });
  const up2 = pose({ hip: [-4, -51], lean: -8, curl: -4, nod: -8, fn: [8, 0, 0], ff: [-12, 0, 0], sp: { b: [6, -104], a: 238, hn: 4, hf: 19 }, jaw: 2 });
  const down1 = pose({ hip: [4, -47], lean: 24, curl: 14, nod: 4, fn: [16, 0, -10], ff: [-12, 0, 10], sp: { b: [30, -92], a: 128, hn: 4, hf: 18 }, smear: [[-6, -150], [40, -160], [92, -112]], jaw: 2 });
  const hit = pose({ hip: [8, -42], lean: 40, curl: 18, nod: 12, fn: [22, 0, -12], ff: [-14, 0, 22], sp: { b: [36, -58], a: 54, hn: 3, hf: 22 }, smear: [[66, -138], [104, -88], [106, -20]], jaw: 1 });
  const stuck = pose({ hip: [8, -41], lean: 42, curl: 18, nod: 16, fn: [22, 0, -12], ff: [-14, 0, 22], sp: { b: [38, -54], a: 50, hn: 3, hf: 22 }, sway: -2, jaw: 0 });
  const tug = pose({ hip: [4, -44], lean: 30, curl: 10, nod: 4, fn: [20, 0, -12], ff: [-12, 0, 16], sp: { b: [30, -58], a: 58, hn: 3, hf: 22 }, sway: 1 });
  A.chopUp = { loop: false, frames: [f(8, pose({ hip: [-1, -50], lean: 8, nod: 4, sp: SHOULDER(-6, -14, 208) })), f(10, up1), f(12, up2)] };
  A.chopHold = { loop: true, frames: [f(4, up2), f(4, { ...up2, hip: [-4.6, -51], sp: { ...up2.sp, b: [5, -104], a: 240 } })] };
  A.chopDown = { loop: false, extra: { active: [1, 2] }, frames: [f(3, down1), f(3, hit), f(6, stuck)] };
  A.chopStuck = { loop: true, frames: [f(6, stuck), f(6, { ...stuck, hip: [8, -40.6], sway: -1 })] };
  A.chopBack = { loop: false, frames: [f(8, tug), f(8, pose({ hip: [2, -48], lean: 18, curl: 12, sp: SHOULDER(4, 8, 196) })), f(8, pose({}))] };
  // ---- the sweep: he crouches with the spade drawn back low behind him, then scythes it flat along the ground
  const low = pose({ hip: [-6, -38], lean: 34, curl: 10, nod: -6, fn: [14, 0, 0], ff: [-18, 0, 14], sway: 3, sp: { b: [-6, -46], a: -62, hn: 4, hf: 24 }, spBack: 1, jaw: 1 });
  A.sweepUp = { loop: false, frames: [f(8, pose({ hip: [-2, -44], lean: 24, sp: { b: [6, -50], a: -68, hn: 4, hf: 22 }, spBack: 1 })), f(14, low)] };
  A.sweepHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-6.6, -38], sp: { ...low.sp, a: -64 } })] };
  // the blade comes round low past his near side and out in front, too quick to see between: one frame, the whole arc in its smear
  const sw1 = pose({ hip: [10, -40], lean: 30, curl: 4, nod: 0, fn: [20, 0, -8], ff: [-14, 0, 18], sway: -4, sp: { b: [22, -32], a: 78, hn: 4, hf: 26 }, smear: [[-84, -10], [-30, 1], [30, 2], [100, -12]], smearW: [1, 3, 6, 8], jaw: 2 });
  const sw2 = pose({ hip: [10, -40], lean: 30, curl: 4, nod: 0, fn: [20, 0, -8], ff: [-14, 0, 18], sway: -4, sp: { b: [24, -34], a: 82, hn: 4, hf: 26 }, smear: [[30, 2], [70, 0], [102, -14]], smearW: [1, 5, 8], jaw: 2 });
  const sw3 = pose({ hip: [10, -42], lean: 26, curl: 6, nod: 4, fn: [20, 0, -8], ff: [-12, 0, 16], sway: -3, sp: { b: [28, -48], a: 110, hn: 4, hf: 24 }, jaw: 1 });
  A.sweep = { loop: false, extra: { active: [0, 1] }, frames: [f(3, sw1), f(4, sw2), f(10, sw3), f(10, pose({ hip: [4, -46], lean: 18, sp: SHOULDER(2, 4, 200) })), f(8, pose({}))] };
  // ---- the fling: the blade into the earth at his feet, the near boot on its shoulder, and a load of grave heaved over
  const dig = pose({ hip: [-2, -46], lean: 22, curl: 18, nod: 14, fn: [22, -16, -20], ff: [-10, 0, 0], sp: { b: [28, -78], a: 6, hn: 4, hf: 28 }, sway: 1 });
  const dig2 = pose({ ...dig, hip: [-2, -43], fn: [24, -12, -16], sp: { b: [28, -72], a: 6, hn: 4, hf: 28 }, sway: 2 });
  const lever = pose({ hip: [-6, -48], lean: 0, curl: 0, nod: -4, fn: [14, 0, 0], ff: [-12, 0, 10], sp: { b: [6, -62], a: 40, hn: 4, hf: 30, }, spO: { earth: 1 }, jaw: 1 });
  const heave = pose({ hip: [2, -50], lean: -6, curl: -8, nod: -14, fn: [12, 0, 0], ff: [-12, 0, 12], sp: { b: [8, -78], a: 168, hn: 4, hf: 26 }, smear: [[56, -18], [78, -88], [52, -150]], jaw: 3 });
  A.flingDig = { loop: false, frames: [f(8, pose({ hip: [0, -48], lean: 18, sp: { b: [24, -90], a: 10, hn: 4, hf: 26 } })), f(10, dig), f(8, dig2), f(8, dig)] };
  A.fling = { loop: false, extra: { throwAt: 2 }, frames: [f(8, lever), f(3, heave), f(10, { ...heave, smear: undefined, sp: { b: [6, -80], a: 186, hn: 4, hf: 26 } }), f(10, pose({ hip: [0, -49], lean: 6, sp: SHOULDER(-4, -8, 206) })), f(8, pose({}))] };
  // ---- the rising: a hand out of the mound and on the haft, the hat, the head, the shoulders, one great heave, a knee, up
  const G0 = [30, 0], spd = { planted: G0, a: 4, sink: 8 };
  const under = (y, o = {}) => ({ ...BASE, hip: [-2, y], lean: 4, curl: 6, nod: 2, fn: [6, y + LEG + 2, 0], ff: [-6, y + LEG + 2, 0], sp: spd, ...o });
  A.rise = { loop: false, frames: [
    f(16, under(80, { hN: [22, -10], handN: 'claw', hF: [-6, 40] })),
    f(10, under(72, { hN: [26, -24], handN: 'claw', hF: [-6, 30] })),
    f(12, under(66, { hN: [28, -30], handN: 'fist', hF: [-6, 30] })),
    f(12, under(50, { hN: [28, -34], handN: 'fist', hF: [-4, -3], handF: 'open', nod: 24 })),
    f(10, under(34, { hN: [28, -36], handN: 'fist', hF: [-8, -3], handF: 'open', nod: 18, jaw: 1 })),
    f(14, under(18, { hN: [28, -42], handN: 'fist', hF: [-12, -3], handF: 'open', lean: 18, curl: 14, nod: 10, jaw: 2 })),
    f(12, { ...BASE, hip: [-2, -16], lean: 30, curl: 14, nod: 6, fn: [12, -2, 0], ff: [-18, 0, 30], hN: [28, -44], handN: 'fist', hF: [-12, -2], handF: 'open', sp: spd, jaw: 1 }),
    f(12, { ...BASE, hip: [0, -40], lean: 22, curl: 14, nod: 4, fn: [10, 0, 0], ff: [-14, 0, 20], hN: [28, -50], handN: 'fist', hF: [-14, -22], sp: spd }),
    f(10, pose({ hip: [0, -50], lean: 4, curl: 2, nod: -16, jaw: 3, sp: { b: [18, -108], a: 196, hn: 4, hf: 30 } })),
    f(18, pose({ hip: [0, -51], lean: 2, curl: 0, nod: -20, jaw: 3, sp: { b: [16, -110], a: 194, hn: 4, hf: 30 } })),
    f(12, pose({ hip: [0, -50], lean: 10, curl: 10, nod: 4, sp: SHOULDER(-2, -6, 206) })),
  ] };
  // ---- the toll: the spade stood in the earth, the grave-bell swung high in the far hand (the graveyard wakes to it)
  const tb = { planted: [26, 0], a: 2, sink: 8 }, toll = (sw, o = {}) => ({ ...BASE, hip: [0, -50], lean: 6, curl: 4, nod: -8, hN: [24, -70], handN: 'fist', hF: [-30, -116], handF: 'fist', bell: { sw }, sp: tb, jaw: 2, ...o });
  A.toll = { loop: false, extra: { ring: [2, 4, 6] }, frames: [f(10, toll(140, { jaw: 0, hF: [-26, -96] })), f(6, toll(150)), f(8, toll(210, { glow: 1 })), f(8, toll(150, { glow: 1 })), f(8, toll(210, { glow: 1 })), f(8, toll(150, { glow: 1 })), f(8, toll(210, { glow: 1 })), f(10, toll(180, { glow: 1, jaw: 1 }))] };
  // ---- he goes down into the ground (the dive), and comes up out of it under his quarry with the spade driven up
  const dive = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: 10, curl: 10, nod: 20, fn: [6, y + LEG + 2, 0], ff: [-6, y + LEG + 2, 0], sp: { b: [10, y - 50], a: 176, hn: 4, hf: 26 }, glow: 1, ...o });
  A.sink = { loop: false, frames: [f(10, pose({ hip: [0, -40], lean: 30, curl: 14, glow: 1, fn: [12, 0, 0], ff: [-12, 0, 10], sp: { b: [22, -74], a: 4, hn: 4, hf: 28 } })), f(6, dive(-30)), f(6, dive(0)), f(6, dive(40)), f(6, dive(80))] };
  const erupt = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: -4, curl: -4, nod: -18, fn: [4, y + LEG, 0], ff: [-4, y + LEG + 1, 0], sp: { b: [-2, y - 24], a: 178, hn: 30, hf: 46 }, glow: 1, jaw: 3, ...o });
  A.erupt = { loop: false, extra: { active: [0, 2] }, frames: [f(4, erupt(40, { smear: [[0, -10], [4, -60], [6, -110]] })), f(4, erupt(-8, { smear: [[4, -40], [6, -120], [6, -170]] })), f(14, erupt(-58)), f(10, erupt(-52, { jaw: 1 })), f(10, pose({ glow: 1, sp: SHOULDER(-4, -8, 206) }))] };
  // ---- half his life gone: he throws his head back and howls
  A.roar = { loop: false, frames: [f(8, pose({ hip: [-2, -49], lean: 20, curl: 20, nod: 20, glow: 1 })), f(10, pose({ hip: [-3, -51], lean: -6, curl: -10, nod: -26, jaw: 3, glow: 1, hF: [-30, -84], handF: 'claw', sp: SHOULDER(-4, -6, 214) })),
    f(6, pose({ hip: [-3.6, -51], lean: -7, curl: -11, nod: -28, jaw: 3, glow: 1, hF: [-31, -86], handF: 'claw', sp: SHOULDER(-4, -6, 214) })), f(6, pose({ hip: [-3, -51], lean: -6, curl: -10, nod: -26, jaw: 2, glow: 1, hF: [-30, -84], handF: 'claw', sp: SHOULDER(-4, -6, 214) })),
    f(12, pose({ hip: [0, -50], lean: 12, curl: 14, glow: 1 }))] };
  // ---- the end: the spade drops, he staggers, goes to his knees, pitches forward and the earth takes him
  const kneel = (o) => ({ ...BASE, hip: [-4, -30], lean: 26, curl: 22, nod: 18, fn: [14, 0, 0], ff: [-24, 0, 70], hN: [20, -12], hF: [8, -10], handN: 'open', handF: 'open', sp: { planted: [48, 0], a: 24, sink: 10 }, jaw: 2, glow: 1, ...o });
  A.death = { loop: false, frames: [
    f(8, pose({ hip: [-4, -50], lean: -10, curl: -8, nod: -20, jaw: 3, glow: 1, hF: [-24, -70], handF: 'claw', sp: { b: [30, -76], a: 150, hn: 4, hf: null } })),
    f(10, { ...BASE, hip: [-8, -48], lean: -4, curl: 6, nod: 10, fn: [4, 0, 0], ff: [-14, 0, 0], hN: [14, -28], hF: [-14, -26], handN: 'open', handF: 'open', sp: { planted: [48, 0], a: 24, sink: 10 }, jaw: 2, glow: 1 }),
    f(12, kneel({})), f(10, kneel({ hip: [-4, -28.5], nod: 24, jaw: 1 })), f(30, kneel({ hip: [-2, -24], lean: 40, curl: 26, nod: 26, hN: [26, -2], hF: [12, -2], jaw: 1, eye: 'shut' })),
    f(8, kneel({ hip: [-2, -10], lean: 40, curl: 26, nod: 26, hN: [26, 14], hF: [12, 14], jaw: 1, eye: 'shut', fn: [14, 20, 0], ff: [-24, 20, 70] })),
    f(8, kneel({ hip: [-2, 10], lean: 40, curl: 26, nod: 26, hN: [26, 34], hF: [12, 34], jaw: 1, eye: 'shut', fn: [14, 40, 0], ff: [-24, 40, 70] })),
    f(8, kneel({ hip: [-2, 30], lean: 40, curl: 26, nod: 26, hN: [26, 54], hF: [12, 54], jaw: 1, eye: 'shut', fn: [14, 60, 0], ff: [-24, 60, 70] })),
    f(40, kneel({ hip: [-2, 90], lean: 40, curl: 26, nod: 26, hN: [26, 54], hF: [12, 54], jaw: 1, eye: 'shut', fn: [14, 60, 0], ff: [-24, 60, 70] })),
  ] };
  return A;
}

// ---------------------------------------------------------------- the grave, the clods, the furrow
function graveImg(open) {   // a fresh mound of grave earth (open: broken from below, the hole black)
  const img = new Img(96, 24), cx = 48, base = 23;
  img.fill(0, 0, 95, 23, (x, y) => { const u = (x + 0.5 - cx) / 40, h = open ? (Math.abs(u) < 0.42 ? 0 : 1) * (11 - Math.abs(Math.abs(u) - 0.7) * 16) : 12 * (1 - u * u); if (base - y > h || h <= 0) return 0;
    const top = base - y > h - 2; return tone(DT, (top ? 0.75 : 0.45) - u * 0.14 + (((x >> 2) * 7 + (y >> 1) * 3) % 5 === 0 ? -0.2 : 0)); });
  if (open) img.fill(28, 16, 68, 23, (x, y) => (Math.abs(x + 0.5 - cx) < 17 - (23 - y) * 0.5 ? VOID : 0));
  for (const [x, y] of open ? [[16, 12], [74, 13], [24, 9]] : [[30, 14], [56, 12], [44, 16], [64, 17]]) { img.rect(x, y, 3, 2, DT[5]); img.px(x, y + 2, DT[2]); }
  if (!open) for (const x of [22, 70]) { for (let j = 0; j < 3; j++) img.px(x + j, base - 3 - j, E.grass[3]); img.px(x + 3, base - 6, E.grass[4]); }
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}
function clod(L, a, c, i, bone) {
  const A = axes(c, a);
  A.poly(L, [[-5, -3], [-1, -5.5], [4, -4], [5.6, 0], [3.6, 4.4], [-2, 5], [-5.4, 2]], (s, t, x, y) => tone(DT, 0.6 + (-(x + 0.5 - c[0]) * 0.06 - (y + 0.5 - c[1]) * 0.08) + (((x * 3 + y * 5) & 7) === 0 ? -0.18 : 0)));
  if (bone) { ribbon(L, [A.at(-3, -6), A.at(3, -5)], [2.2, 2.2], () => BN[2]); P(L, A.at(-3.6, -6.6), BN[3]); P(L, A.at(3.6, -5.6), BN[3]); }
  else { P(L, A.at(1, -6), E.grass[4]); P(L, A.at(0, -6.8), E.grass[3]); P(L, A.at(2, -6.6), E.grass[3]); }
}
function furrow(k) {   // the hump of earth that heaves along over him: fresh-turned and pale against the trodden road, split, torn turf
  const img = new Img(64, 24), base = 23, cx = 32 + (k - 1) * 2;
  const H = (x) => { const u = (x + 0.5 - cx) / 29; return (13 + k * 1.5) * Math.max(0, 1 - u * u) * (1 + (k === 2 ? 0.08 * Math.sin(x * 0.7) : 0)); };
  img.fill(0, 0, 63, 23, (x, y) => { const h = H(x), d = base - y; if (d > h || h < 1) return 0; const u = (x + 0.5 - cx) / 29, top = d > h - 2.5;
    return tone(DT, (top ? 1 : 0.7) - u * 0.22 - (d < 3 ? 0.25 : 0) + ((((x >> 1) * 5 + (y >> 1) * 3) % 7 === 0) ? -0.22 : 0)); });
  for (let j = 0; j < 9; j++) img.rect(cx - 1 + ((j >> 1) & 1) * (k === 1 ? -1 : 1), base - 12 - k + j, 2, 1, VOID);   // the split along its back
  for (const [x, l] of [[cx - 16, 3], [cx + 12, 4]]) { const y = base - Math.round(H(x)) - 1; for (let j = 0; j < l; j++) img.px(x + (j >> 1), y - j, E.grass[3 + (j & 1)]); }
  for (const [x, y] of [[cx - 8, base - 6], [cx + 6, base - 4]]) { img.rect(x, y, 3, 2, BN[2]); img.px(x, y, BN[3]); }
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}

export function bake() {
  const B = bakeAnims('road', anims(), (p) => drawSexton(p), new Atlas(1024));
  addStill(B, 'grave', graveImg(false), 48, 23); addStill(B, 'grave_open', graveImg(true), 48, 23);
  { const F = new Frame(232, 196, 116, 150); F.part((L) => spade(L, F.P([0, -(D.HAFT + D.BLADE - 8)]), 4), { sep: INK }); clipRow(F.img, F.oy + 1); F.finish(); addStill(B, 'spade', F.img, F.ox, F.oy); }
  for (let k = 0; k < 3; k++) addStill(B, 'furrow_' + k, furrow(k), 32, 23, 'furrow');
  angled(B, 'clod', 8, 20, (L, a, c) => clod(L, a, c, 0, false));
  angled(B, 'bone', 8, 20, (L, a, c) => clod(L, a, c, 0, true));
  return { atlas: B.atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('road.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: 8, cell: [176, 180], origin: [70, 150], title: 'THE SEXTON OF THE VESPER ROAD' }).save(out + 'boss_road' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
