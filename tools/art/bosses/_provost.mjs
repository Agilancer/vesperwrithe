// The Lantern Provost, made again: the figure (tools/art/bosses/tanners.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the officer who keeps the Tanners' Steps for the Lantern Watch. Where the Row Warden is a starved man bent over a
// spade, he is a parade: square in the shoulder, straight in the back, buttoned to the throat. A tall hat with a brim like a cart
// wheel, the red band of the Watch and its lozenge on it; a slate greatcoat with red facings, two capes piped in red and a collar
// turned up to his ears; a red sash with its ends hanging; the officer's brass crescent at his throat; boots he has had somebody
// polish. A grey cloth over his nose against the stink of his own district, and over it two orange eyes. In his hand the Watch's bill,
// taller than he is: a cleaver, a hook, a spike, a fluke. On a bracket strapped to his back the Watch's dark lantern, the kind with an
// iron slide: open, there is a beam; shut, there is nobody there.
// At half his life the Quiet Watch tip a vat of woad on him. The hat goes, the lantern drowns, the cloth slips off his face, and
// what has been under it all this time is an old constable, bald, with a great deal of moustache, and blue.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), two bodies on the one skeleton: p.two 0 the officer, 1 the blue man;
// p.dye: the height (world px) down to which the woad has come on him, while it is coming.
//
// Space: x right, y down, z toward the eye, soles on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand, crescent } from './_warden.mjs';

export const W = 900, H = 600, OX = 430, OY = 540;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, PH = PAL.PHOBOS;
export const SLATE = FG.tails, RED = PH.blood, BLACK = FG.black, IRON = [...PAL.ENV.iron, PAL.HERO.steel[3]], DARK = PAL.ARMS.ebony, BZ = PAL.ENV.bronze, BRASS = FG.brass, WOOD = PAL.ENV.wood, HIDE = PH.leather, GREY = PH.ash, HOSE = PH.hose, FIRE = PAL.ENV.flame,
  WOAD = PH.royal, NAVY = FG.nightblue, PLUM = PH.violet, BLUE = FD.ghost, FLESH = FD.skinR, HAIR = FD.boneAsh, STEEL = [...FG.steel];
const C6 = [0.11, 0.26, 0.44, 0.65, 0.86], CR = [0.12, 0.28, 0.48, 0.72, 0.92], CD = [0.14, 0.36, 0.6, 0.84], CI = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CW = [0.1, 0.24, 0.44, 0.66, 0.88], CL = [0.1, 0.26, 0.46, 0.68, 0.88], CB = [0.12, 0.28, 0.44, 0.62, 0.8, 0.93], CS = [0.1, 0.24, 0.42, 0.62, 0.8, 0.94], CK = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CN = [0.12, 0.32, 0.56, 0.82], CH = [0.14, 0.34, 0.56, 0.8], CF = [0.13, 0.28, 0.46, 0.66, 0.87];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend, twist; hy hd hr the head's turn, dip and roll; fN, fF the soles [x, lift], tN, tF their toes up;
// g: the leading hand on the bill [x, height, z]; sa: where its head points (0 ahead, 90 up); cs: how far it swings to the eye; sr: the
// bill turned round its haft (0 its flat to the eye, 180 the hook the other way); l: px of haft from that hand to the socket; d: how far
// behind it the other hand is; lead: which hand leads; hN, hF: a hand that is not on it; eN, eF: where the elbows go; cN, cF: how far
// shut; bill 0: dropped; lamp: 1 on its bracket, 2 in the far hand, 0 gone (pole 0: the bracket too); sh: the slide (0 open, 1 shut);
// lit: 0 amber, 2 out; ls: its swing; two: blue; dye: see above; hat; muf: 1 the cloth over his nose, 0 round his neck; jaw; brow: 1 angry,
// -1 in pain; eye: 1 open, 0 shut; fan: the skirts thrown out; sag: what hangs, dragged back; breath; rat: 1 the rattle in the far hand
export const BASE = { hip: [-6, 117], yaw: 32, lean: 1, bend: 5, twist: 4, hy: -4, hd: 0, hr: 0, fN: [-22, 0], fF: [16, 0], tN: 0, tF: 0, kN: null, kF: null, g: [45, 128, -18], sa: 88, cs: 0, sr: 0, l: 62, d: 40, lead: 'F', hN: [-17, 122, 35], hF: null, eN: [-1, 0, 0.5], eF: [0.1, -0.9, -0.5], cN: 0.7, cF: 1, pN: null, pF: null, dN: null, dF: null, bill: 1, lamp: 1, pole: 1, pa: 13, ls: 0, sh: 0, lit: 0, two: 0, dye: 999, hat: 1, muf: 1, jaw: 0, brow: 0.4, eye: 1, fan: 0, sag: 0, sw: 0, breath: 0, rat: 0, rs: 0, lime: 0, lie: 0 };
export const P = (o) => ({ ...BASE, ...o });
const TH = 57, SH = 54, ANK = 9, UPA = 50, FOA = 50, HS = 1.12;
export const HAFT = 190, HEAD = 66;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 12, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(4, 74, 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = cos(p.yaw * rad), sy = sin(p.yaw * rad), knee = [cy, -0.2, sy * 0.8];
  const leg = (r, f, toe, kd) => { const top = pel.at(0, -3, r), a = toe * rad, ank = [f[0] - 5 * cos(a), -(f[1] + ANK + 8 * max(0, sin(-a))), r * cy * 1.5], k = ik3(top, ank, TH, SH, kd ? [kd[0] * cy, -kd[1], sy * 0.8 * kd[0]] : knee), dn = V.unit(V.sub(k.end, k.mid)), fw = V.unit(V.add([cy, 0, sy], dn, -V.dot([cy, 0, sy], dn))), sd = V.unit(V.cross(dn, fw)), ft = frameOf(k.end, p.yaw * 0.8, -toe); return { top, knee: k.mid, end: k.end, dn, fw, ft, sd: sd[2] < 0 ? V.mul(sd, -1) : sd }; };
  const b = p.breath * 0.6, sN = ch.at(0, 53 + b, 30), sF = ch.at(0, 53 + b, -30), a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)];
  const arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const L = p.lead === 'F', [sL, eL, sR, eR] = L ? [sF, p.eF, sN, p.eN] : [sN, p.eN, sF, p.eF], freeL = L ? p.hF : p.hN, freeR = L ? p.hN : p.hF; let g0 = hw(p.g);
  if (p.bill) for (let i = 0; i < 10; i++) { if (!freeL) g0 = arm(sL, g0, eL).wr; if (!freeR) g0 = V.add(arm(sR, V.add(g0, u, -p.d), eR).wr, u, p.d); }
  const aL = arm(sL, freeL ? hw(freeL) : g0, eL), aR = arm(sR, freeR ? hw(freeR) : V.add(g0, u, -p.d), eR);
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = p.sr * rad, BN = V.add(V.mul(n, cos(r)), m, sin(r)), BE = V.mul(V.unit(V.cross(u, BN)), -1);   // (BN: the way the bill's flat looks; BE: the way its edge looks: ahead when it stands, down when it is levelled)
  return { p, pel, ch, hd, lN: leg(11, p.fN, p.tN, p.kN), lF: leg(-11, p.fF, p.tF, p.kF), aN: L ? aR : aL, aF: L ? aL : aR, g0, u, BN, BE };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 22) * sp : 0), cuts });
const iron = (dv = 0) => (q, n, v) => ({ R: IRON, v: v * 0.86 + glint(n, 26) * 0.26 + dv, cuts: CI });
const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.9 + dv + glint(n, 16) * 0.3, cuts: CK });
const wood = (a, d, dv = 0, sd = 1) => (q, n, v) => { const t = V.dot(V.sub(q, a), d), g = noise(t * 0.05, (q[0] - q[2]) * 0.7, sd); return { R: WOOD, v: v * 0.94 + dv + (g > 0.72 ? -0.14 : g < 0.2 ? 0.08 : 0), cuts: CW }; };
// has the woad got to this? It comes down in tongues; p.dye is how low it has come, and it never takes the last of the hem
const wetAt = (p) => { const y0 = p.dye; return (q) => { if (p.two) return true; if (y0 > 500) return false; const g = noise(q[0] * 0.17 + q[2] * 0.13, 4, 21), h = noise(q[0] * 0.05 + q[2] * 0.05, 9, 5); return -q[1] > y0 + (h - 0.5) * 30 - (g > 0.62 ? 26 : 0); }; };
// slaked lime: it lies on whatever looks up, thick at the top of him, and runs a little way down the rest
const limed = (k, q, n) => { const h = -q[1], g = noise(q[0] * 0.12 + q[2] * 0.1, q[1] * 0.03, 31); return -n[1] * 0.9 + (h - 130) * 0.006 + g * 0.9 > 1.42 - k * 0.62; };
// a thing of his, dry and dyed: [ramp, cuts] of each
const DYES = new Map([[SLATE, [NAVY, CN]], [RED, [PLUM, CR]], [GREY, [NAVY, CN]], [FLESH, [BLUE, CF]], [HOSE, [NAVY, CN]], [BLACK, [BLACK, CS]]]);
const cloth = (wet, R, cuts, dv = 0, sd = 1, worn = 0.14) => (q, n, v) => { if (wet.lime && limed(wet.lime, q, n)) return { R: HAIR, v: v * 0.8 + 0.2, cuts: CF }; const g = noise(q[0] * 0.07 + q[2] * 0.05, q[1] * 0.06, sd), w = wet(q), D = w && DYES.get(R); return { R: D ? D[0] : R, v: v + dv + (g - 0.5) * worn + (w ? glint(n, 18) * 0.24 - 0.02 : 0), cuts: D ? D[1] : cuts }; };

// ---------------------------------------------------------------- the legs: breeches, and a parade boot to the knee with a turned top
function legs(S, l, far, add, wet) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.95 : 1, { knee, end, dn, fw, sd, ft } = l, dt = V.unit(V.sub(knee, l.top)), at = (t, f = 0, s = 0) => V.add(V.add(V.add(knee, dn, t), fw, f), sd, s), fr = { F: fw, U: V.mul(dn, -1), N: sd };
  add('thigh' + nm, [cone(l.top, V.add(knee, dt, -3), 13 * k, 9.4 * k, 0), ell(at(-1, 1), [9.2 * k, 9.4 * k, 8.8 * k], fr, 3), cone(at(0), at(12), 8.6 * k, 8.4 * k, 3)], cloth(wet, HOSE, CN, dv, 6));
  const F = (f, u, r = 0) => ft.at(f, u, r), shine = (q, n, v) => ({ R: BLACK, v: v * 0.86 + 0.04 + dv + glint(n, 9) * 0.3, cuts: CS });
  add('boot' + nm, [cone(at(6, -0.5), at(26, -1.4), 9.6 * k, 10 * k, 0), cone(at(26, -1.4), at(SH - 4, -0.5), 10 * k, 7.4 * k, 4), ell(F(-3, -2), [9.4 * k, 7.6 * k, 7.6 * k], ft, 4), ell(F(9, -3.4), [14 * k, 6.4 * k, 7.6 * k], ft, 5), ell(F(19, -4.6), [9 * k, 5 * k, 7.4 * k], ft, 4)], shine, { keep: (x, y, z) => ft.inv([x, y, z])[1] > -8.2 });
  add('welt' + nm, [box(F(7, -7.4), [20 * k, 1.7, 8 * k], ft, 1, 0), box(F(-7, -6), [5.4 * k, 3, 7.4 * k], ft, 1, 0)], plain(HIDE, CL, dv - 0.1));
  // the turned top, wide enough to lose a hand in, and the strap over the instep with its buckle
  add('top' + nm, [cone(at(6), at(18), 12.4 * k, 11.2 * k, 0)], (q, n, v) => { const t = V.dot(V.sub(q, knee), dn); return { R: HIDE, v: v * 0.95 + dv + 0.1 + glint(n, 12) * 0.16, cuts: CL, d: t > 16.4 ? -1 : 0 }; }, { holes: [cone(at(-3), at(12), 11.2 * k, 9.8 * k, 0)], eps: 0.4 });
  add('strap' + nm, [ell(F(4, 1), [3, 6.6 * k, 8.8 * k], ft, 0)], plain(HIDE, CL, dv + 0.04), { eps: 0.4 }); add('sbuck' + nm, [box(F(4.6, 1.6, 8.4 * k), [2.6, 2.6, 1.2], ft, 0.6, 0)], brass(dv + 0.06), { eps: 0.3 });
  void end;
}

// ---------------------------------------------------------------- the coat
const hang = (ringA, ringB, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(ringA(i), ringB(i), r0, r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
function coat(S, add, wet) {
  const { ch, pel, p } = S, c = (f, u, r = 0) => ch.at(f, u, r), b = p.breath * 0.7, w = cloth(wet, SLATE, C6, 0, 4), rd = cloth(wet, RED, CR, 0.02, 4);
  // a chest like a chest of drawers. Down the front the red facing, a hand wide at the throat and nothing at the sash, buttoned back
  add('body', [ell(c(-3, 43), [19 + b, 25, 29 + b], ch, 0), cone(c(-1, 26), pel.at(0, 6), 18.4, 16.6, 8), ell(c(6, 44), [14 + b, 19, 22], ch, 6)], (q, n, v) => { const [f, u, r] = ch.inv(q), x = r - 1, e = 3 + max(0, u - 8) * 0.17; if (f > 4 && u > -4 && abs(x) < e + 1) return abs(abs(x) - e) < 1 ? { ...rd(q, n, v), d: -1 } : abs(x) < 0.7 ? { ...rd(q, n, v), d: -2 } : rd(q, n, v); return w(q, n, v); });
  const B = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const u = (p.two || p.dye < 230 ? 50 : 40) - i * (p.two || p.dye < 230 ? 10 : 8), r = 1 + s * (1.4 + max(0, u - 8) * 0.12); let f = 24; while (f > 6 && !S._in(c(f, u, r))) f -= 0.5; B.push(ell(c(f + 0.6, u, r), [1.5, 2.1, 2.1], ch, 0)); } add('buttons', B, (q, n, v) => ({ R: BRASS, v: v + 0.2, cuts: CK, fix: 1 }), { eps: 0.4 });
  // the officer's crescent on two ends of ribbon
  if (p.two || p.dye < 230) return; const gx = 23; add('gorget', [ell(c(gx - 2, 50, 1), [3.6, 8, 12.6], ch, 0)], (q, n, v) => { const [, u, r] = ch.inv(q), k = hypot((u - 50) / 8, (r - 1) / 12.6); return { R: BRASS, v: v * 0.84 + 0.1 + glint(n, 12) * 0.36, cuts: CK, d: k > 0.84 ? -1 : 0 }; }, { holes: [ell(c(gx, 55.6, 1), [9, 8.4, 9.4], ch, 0)], eps: 0.6 });
}
// the sash: three turns of it, the knot on his near hip, and its two ends
function sash(S, add, wet) {
  const { pel, p } = S, rd = cloth(wet, RED, CR, 0.02, 8, 0.2), at = pel.at; add('sash', [ell(at(0, 10), [20.6, 9.4, 21.6], pel, 0)], (q, n, v) => { const [f, u, r] = pel.inv(q), w = u + 0.05 * r + 1.4 * sin((f + r) * 0.12), e = abs(((w + 40) % 5.4) - 2.7); return { ...rd(q, n, v), d: e < 0.7 ? -1 : 0 }; }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 2.4 && u < 17.4; } });
  const k = at(12.6, 8, 17.4); add('knot', [ell(k, [5.4, 5.2, 4.4], pel, 0), ell(V.add(k, [0, -2.4, 0]), [3.4, 6.6, 3.6], pel, 3)], (q, n, v) => rd(q, n, v + 0.1), { eps: 0.5 });
  const T = [], tip = []; [[0, 46, 3], [1, 60, 3.2]].forEach(([j, L, w]) => { let a = V.add(k, [j ? -3 : 3, 2, 3]); const n = 6; for (let i = 0; i < n; i++) { const g = (i + 1) / n, sg = clamp(-p.sag * 0.022, -1.1, 1.1) * g, s = L / n, d = p.lie > 0.5 ? V.unit([-0.8 - j * 0.1, 0.4 - g * 0.5, 0.6 - g * 0.5]) : V.unit([sg + (j ? -0.12 : 0.14) + 0.1 * sin(i * 1.7 + j * 2 + p.sw), 1, 0.34]), e = V.add(a, d, s), x = V.unit([d[1], -d[0], 0]), y = (g) => (0.5 + 0.62 * g) * w; for (let m = -1; m <= 1; m++) { const c = cone(V.add(a, x, m * y(i / n)), V.add(e, x, m * y(g)), y(i / n) * 0.62, y(g) * 0.62, 1); c.i = j * 3 + m + 1; T.push(c); } a = e; } for (let i = 0; i < 5; i++) tip.push(cone(V.add(a, [(i - 2) * 1.9, 0, 0]), V.add(a, [(i - 2) * 2.1 - p.sag * 0.08, 8, 0]), 1.2, 0.9, 0)); });
  add('ends', T, (q, n, v) => { const c = nearest(T, q); return { ...rd(q, n, v + (c.i % 3 === 1 ? 0.06 : -0.06)), d: 0 }; }, { selfSeam: 1.2 }); add('fringe', tip, brass(-0.04), { eps: 0.3, selfSeam: 0.8 });
  // on the far hip the irons; on the near, behind the ends, the rattle he calls his men with
  if (!p.rat) rattle(add, at(-6, 4, 24), V.unit([clamp(-p.sag * 0.02, -0.7, 0.7) - 0.1, 1, 0.1]), [0.86, 0, 0.5], 0.72, 180);
}
// a watchman's rattle: a handle, a cog on it, and a box of ash with a tongue in it that turns round the cog
export function rattle(add, o, d, N, k = 1, turn = 0) {
  const n = V.unit(V.add(N, d, -V.dot(N, d))), x = V.unit(V.cross(d, n)), a = turn * rad, X = V.add(V.mul(x, cos(a)), n, sin(a)), Z = V.unit(V.cross(X, d)), at = (t, f = 0, z = 0) => V.add(V.add(V.add(o, d, t * k), X, f * k), Z, z * k), fr = { F: X, U: V.mul(d, -1), N: Z };
  add('rathandle', [cone(at(0), at(18), 2.6 * k, 2.2 * k, 0), ell(at(0), [3.4 * k, 3 * k, 3.4 * k], fr, 1)], wood(o, d, 0.08, 3), { eps: 0.4 }); add('ratcog', [ell(at(21), [6 * k, 2.6 * k, 6 * k], fr, 0)], (q, n2, v) => { const e = V.sub(q, at(21)), g = Math.atan2(V.dot(e, Z), V.dot(e, X)); return { R: BZ, v: v + 0.1, cuts: CB, d: sin(g * 8) > 0.2 ? -1 : 0 }; }, { eps: 0.4 });
  add('ratbox', [box(at(17, 13), [18 * k, 1.8 * k, 6 * k], fr, 0.8, 0), box(at(26, 13), [18 * k, 1.8 * k, 6 * k], fr, 0.8, 0), box(at(21.5, 29), [2.6 * k, 6.4 * k, 6 * k], fr, 0.8, 0)], (q, n2, v) => ({ R: WOOD, v: v * 0.94 + 0.14 + (noise(V.dot(V.sub(q, o), X) * 0.1, V.dot(V.sub(q, o), Z) * 0.6, 4) > 0.66 ? -0.12 : 0), cuts: CW }), { eps: 0.4 });
}
// the skirts: from the sash to the shin, deep pleats behind, open in front, the near front corner turned back on its red lining
function skirts(S, add, wet) {
  const { pel, p, lN, lF } = S, N = 17, A0 = 20, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (N - 1)) * rad, len = 71, dx = -p.sag;
  const dirAt = (i) => { const a = ang(i); return [cos(a), sin(a)]; }, top = (i) => { const [f, r] = dirAt(i); return pel.at(f * 14, 4, r * 17); };
  const thigh = (l) => { const d = V.sub(l.knee, l.top); return max(0, d[0] * cos(p.yaw * rad) + d[2] * sin(p.yaw * rad)); }, kN = thigh(lN), kF = thigh(lF);
  const F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], Nn = [-F[2], 0, F[0]], hem = (i) => { const [f, r] = dirAt(i), out = 1 + p.fan * 0.7, back = clamp(0.5 - f * 0.5), side = r > 0 ? kN : kF, push = max(0, f + 0.5) * side * 0.78, h = hash(i, 3), t = pel.at(0, 6), L = len + back * 8 + h * 3 - p.fan * 16 - push * 0.16, o = V.add(V.add(V.mul(F, f * (24 + 9 * p.fan) * out + push), Nn, r * (31 + 6 * p.fan) * out), [dx * (0.5 + back * 0.6), L, 0]); if (!p.lie) return V.add(t, o); const dn = V.unit(V.sub(V.mix(lN.knee, lF.knee), pel.at(0, 0))), fw = V.unit(V.cross(dn, Nn)), sg = V.dot(fw, F) < 0 ? -1 : 1, z = V.add(V.add(pel.at(0, 6), dn, L), Nn, r * 33), q = V.add(z, fw, sg * f * 17); q[1] = Math.min(q[1] + 6, -7); return V.mix(V.add(t, o), q, p.lie); };
  const T = hang(top, hem, N, 6, 8 + 2.2 * max(0, p.fan), 5 - 2 * clamp(p.fan)), cutAt = (c) => 1.01 - (0.015 + 0.09 * clamp(p.fan)) * hash(c.i, 7), ctr = (q) => pel.at(0, pel.inv(q)[1], 0), w = cloth(wet, SLATE, C6, 0, 5, 0.1), rd = cloth(wet, RED, CR, 0, 5, 0.1), inner = (q, n) => V.dot(n, V.sub(q, ctr(q))) < -2;
  const dry = Object.assign(() => false, { lime: p.lime }), w0 = cloth(dry, SLATE, C6, 0, 5, 0.1), w1 = w, rd1 = rd;   // (the woad never took the last of the hem)
  add('skirts', T, (q, n, v) => { const c = nearest(T, q), t = along(c, q), hm = p.two && t > 0.88 - 0.16 * hash(c.i, 11) + 0.05 * sin(q[0] * 0.5 + q[2] * 0.4), w = hm ? w0 : w1, rd = rd1, i2 = (i) => min(i, N - 1 - i); if (inner(q, n)) return { ...rd(q, n, v * 0.6), d: -1 }; if (i2(c.i) < 2) { const s = V.dot(V.sub(q, V.add(c.a, c.d, t)), V.mul(Nn, c.i < N / 2 ? 1 : -1)) + i2(c.i) * 11 + 8, lim = (t - 0.12) * 24; if (s < lim) return rd(q, n, v); if (s < lim + 1.6) return { ...w(q, n, v), d: -1 }; return w(q, n, v); } if (t > cutAt(c) - 0.05) return { ...w(q, n, v), d: -1 }; return w(q, n, v); }, { selfSeam: 3, keep: (x, y, z) => { const c = nearest(T, [x, y, z]); return along(c, [x, y, z]) < cutAt(c); } });
}
// two capes, one on the other, thrown back off his chest; the hem of each piped in red; where an arm goes, its side of them goes
function capes(S, add, wet) {
  const { ch, p, aN, aF } = S, up = (a) => { const d = V.unit(V.sub(a.el, a.top)); return V.unit([d[0] * (d[1] < 0 ? 0.5 : 1), max(d[1], 0.5), d[2]]); }, dn = up(aN), df = up(aF);
  for (const [j, u0, rf, rr, L, m, dv] of [[0, 56, 15, 22, 48, 17, 0], [1, 60, 13, 18, 24, 15, 0.07]]) {
    const A0 = 44 - j * 8, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (m - 1)) * rad, T = hang((i) => { const a = ang(i); return ch.at(cos(a) * rf * 0.7 - 3, u0 + 3, sin(a) * rr * 0.7); }, (i) => { const a = ang(i), f = cos(a), r = sin(a), side = clamp((abs(r) - 0.35) / 0.5), d = r > 0 ? dn : df, h = hash(i, j, 5), out = V.unit(V.add(V.mul(ch.F, f * 0.8), ch.N, r)), base = ch.at(f * rf - 3, u0 - 4, r * rr);
      const fall = V.unit(V.add(V.add(V.mix([0, 1, 0], V.mul(ch.U, -1), p.lie), out, 0.42 + p.fan * 0.4 - p.lie * 0.2), [-p.sag * 0.024, p.lie * (0.34 + 0.34 * h), 0])), way = V.unit(V.add(V.mul(fall, 1 - side * 0.85), V.add(V.mul(d, 1), out, 0.36), side * 0.85)); return V.add(base, way, L * (0.95 + h * 0.08)); }, m, 6.6, 7.6, 6);
    const w = cloth(wet, SLATE, C6, dv, 11 + j, 0.12), rd = cloth(wet, RED, CR, 0.08, 2, 0.1), cut = (c) => 1.04 - 0.03 * hash(c.i, j, 9);
    // over each shoulder the upper cape goes on, in folds that run off the bone of it, and is piped where it stops: whichever way the arm goes it goes under cloth
    const Y = j ? [aN, aF].map((a, i) => { const sg = i ? -1 : 1, d0 = V.unit(V.sub(a.el, a.top)), hi = clamp(0.3 - d0[1] * 1.6), d1 = V.unit(V.mix(d0, V.unit([d0[0] * 0.3, 1, ch.N[2] * sg * 0.5]), hi)), o = V.add(a.top, d1, 1), U = V.unit(V.sub(ch.at(0, 62), a.top)), B = V.unit(V.cross(d1, U)), A2 = V.unit(V.cross(B, d1)), R = 14.4, k = 11, L = [cone(ch.at(7, 44, sg * 12), o, 6, R * 0.9, k), ell(o, [R, R, R], ch, k), cone(ch.at(-2, 59, sg * 9), o, 7, R * 0.94, k), cone(ch.at(-11, 34, sg * 23), o, 8, R * 0.92, k), cone(V.add(o, d1, 2), V.add(o, d1, 14), R * 0.97, R * 0.97, k)]; const loc = (q) => { const e = V.sub(q, o), g = Math.atan2(V.dot(e, B), V.dot(e, A2)); return [V.dot(e, d1), g, 14 - 5 * hi + 2.4 * sin(g * 3 + 1)]; }; return { L, loc, w: cloth(wet, SLATE, C6, i ? -0.06 : dv, 12, 0.1), rd }; }) : [], yo = (q) => { const c = nearest(T, q), dT = dist(c, ...q); for (const y of Y) if (Math.min(...y.L.map((l) => dist(l, ...q))) < dT - 0.4) return y; return null; };
    add('cape' + j, [...T, ...Y.flatMap((y) => y.L)], (q, n, v) => { const y = Y.length && yo(q); if (y) { const [t, g, h] = y.loc(q), f = sin(g * 4 + 0.7 + t * 0.06); if (t > h - 3) return y.rd(q, n, v); if (t > h - 4.4) return { ...y.w(q, n, v), d: -1 }; return { ...y.w(q, n, v * 0.56 + 0.2 + (t > -10 ? f * 0.13 : 0)), d: t > -7 && f < -0.9 ? -1 : 0 }; } const c = nearest(T, q), t = along(c, q) * L, e = cut(c) * L; return t > e - 3.2 ? { ...rd(q, n, v) } : t > e - 4.6 ? { ...w(q, n, v), d: -1 } : w(q, n, v); }, { selfSeam: j ? 5.5 : 2.6, keep: (x, y, z) => { const q = [x, y, z], k = Y.length && yo(q); if (k) { const [t, , h] = k.loc(q); return t < h; } const c = nearest(T, q); return along(c, q) < cut(c); } });
  }
  // the collar, up to his ears, red inside
  const CO = []; for (let i = 0; i < 21; i++) { const g = (48 + (264 * i) / 20) * rad, f = cos(g), r = sin(g); const c = cone(ch.at(f * 12 - 1, 58, r * 14.6), ch.at(f * 16.4 + 1, 82 - 5 * max(0, f), r * 19), 3, 2.4, 3); CO.push(c); }
  const w = cloth(wet, SLATE, C6, 0.06, 3), rd = cloth(wet, RED, CR, -0.1, 3); add('collar', CO, (q, n, v) => { const [f, u, r] = ch.inv(q), nn = [V.dot(n, ch.F), 0, V.dot(n, ch.N)]; if (nn[0] * (f + 1) + nn[2] * r < 0) return rd(q, n, v); return { ...w(q, n, v), d: u > 81 - 5 * max(0, f / 16) ? 1 : 0 }; });
}

// ---------------------------------------------------------------- the arms: sleeve, a cuff turned back deep and red, a black gauntlet
function arms(S, a, far, add, c, N, dirH, wet) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.95 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2)), w = cloth(wet, SLATE, C6, dv, far ? 5 : 6, 0.1), rd = cloth(wet, RED, CR, dv, 6, 0.1);
  const slv = (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), z = t - s * 0.9, fold = [-6, 5].some((j) => abs(z - j - s * 0.12) < 1.1 && s < 5) && abs(t) < 28; return { ...w(q, n, v + ([-6, 5].some((j) => z > j + 1 && z < j + 4 && s < 4) ? 0.08 : 0)), d: fold ? -1 : 0 }; };
  add('sleeve' + nm, [ell(a.top, [12.4 * k, 12.4 * k, 12.4 * k], S.ch, 0), cone(V.add(a.top, d1, 3), a.el, 11 * k, 8.6 * k, 4), cone(a.el, V.add(a.wr, d2, -16), 8.6 * k, 8.4 * k, 3)], slv);
  add('cuff' + nm, [cone(V.add(a.wr, d2, -27), V.add(a.wr, d2, -10), 10.6 * k, 9.8 * k, 0)], (q, n, v) => { const t = V.dot(V.sub(q, a.wr), d2); return { ...rd(q, n, v), d: t < -25 || t > -11.4 ? -1 : 0 }; }, { eps: 0.4 });
  const sd = V.unit(V.add([0, 0, far ? -0.2 : 1], bs, 0.5)), sx = V.unit(V.add(sd, d2, -V.dot(sd, d2))); add('cbut' + nm, [-22, -15.4].map((t) => ell(V.add(V.add(a.wr, d2, t), sx, 10.4 * k), [1.9, 1.9, 1.9], S.ch, 0)), (q, n, v) => ({ R: BRASS, v: v + 0.2 + dv, cuts: CK, fix: 1 }), { eps: 0.3 });
  const D = dirH || V.unit(V.add(d2, N, 0.16)), Nn = V.unit(V.add(N, D, -V.dot(N, D))), gl = (q, n, v) => ({ R: HIDE, v: v * 0.92 + dv + 0.02 + glint(n, 14) * 0.2, cuts: CL });
  add('gaunt' + nm, [cone(V.add(a.wr, d2, -12), V.add(a.wr, d2, -1), 8.4 * k, 5.6 * k, 0)], gl, { eps: 0.4 });
  add('hand' + nm, bonehand(V.add(a.wr, D, c > 0.8 ? -7 : -3), D, Nn, c, 1.56 * k, 1.75), gl, { eps: 0.4, selfSeam: 0.9, ao: 0.7 });
}

// ---------------------------------------------------------------- the head
function head(S, add, mk, wet) {
  const h = S.hd, p = S.p, two = p.two || p.dye < 230, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), skin = cloth(wet, FLESH, CF, -0.04, 2, 0.08), br = p.brow;
  add('neck', [cone(S.ch.at(0, 54), a(-2, -4), 11, 9.4, 0)], skin);
  // a heavy skull, a brow like a shelf, a nose that has been broken by somebody shorter
  const eyes = [E(a(12.6, 3.4, 5.6), [4.6, 3, 3.9]), E(a(12.6, 3.4, -5.4), [4.6, 3, 3.7])];
  const jf = frameOf(h.at(-1, -3), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd + p.jaw, [0, 0, 0], p.hr), J = (f, u, r = 0) => jf.at((f + 1) * HS, (u + 3) * HS, r * HS);
  const face = (q, n, v) => { const [f, u, r] = h.inv(q); void f; return { ...skin(q, n, v * 0.98 + (u > 6.4 && p.hat ? -0.2 : 0.02)), d: !p.hat && u > 9 && u < 13 && abs(((u + 0.05 * r * r) % 3) - 1.5) < 0.5 && abs(r) < 7 && f > 6 ? -1 : 0 }; };
  add('face', [E(a(-1.6, 6), [13.4, 13, 11.6]), E(a(5, -3), [8.4, 7.4, 9.4], 4), E(a(7.6, -3, 6.4), [4.4, 4, 3.6], 3), E(a(7.6, -3, -6.4), [4.4, 4, 3.6], 3)], face, { holes: eyes });
  for (const s of [1, -1]) { const i = 7.6 + br * -1.6 + 0.4, o = 7.4 + br * 1.4; add('brow' + s, [K(a(12.2, i, s * 1.6), a(8.6, o, s * 9.6), 2.6, 2.3)], (q, n, v) => { const b = skin(q, n, v - (p.hat ? 0.18 : 0)); return p.hat || p.muf ? b : { R: HAIR, v: v * 0.8 - 0.04, cuts: CF }; }, { eps: 0.5 }); }
  const muff = p.muf && !two;
  add('nose', muff ? [K(a(11.6, 4), a(13.4, 0.6, 0.6), 1.9, 2.4, 0)] : [K(a(12, 3), a(15.2, -1.4, 0.8), 1.9, 2.7, 0), E(a(15.8, -2.2, 0.6), [3.8, 3.2, 3.8], 2), E(a(13.4, -2.8, 3.4), [2.4, 2, 2], 1), E(a(13.4, -2.8, -2.4), [2.4, 2, 2], 1)], (q, n, v) => skin(q, n, v + 0.03 - (p.hat ? 0.06 : 0)), { eps: 0.4 });
  add('sock', [E(a(7.4, 3.4), [4, 3.4, 8.6])], () => ({ R: DARK, v: 0, i: 0, fix: 1 }), { noShadow: true });
  for (const r of [5.6, -5.2]) { if (p.eye) add('eye' + r, [E(a(11.2, 3.2, r), [1.7, p.eye === 2 ? 2 : 1.45, 2.1])], (q) => { const [, u, z] = h.inv(q), k = hypot(u - 3.2, z - r); return { R: FIRE, v: 0, i: k < 0.9 ? 4 : k < 1.6 ? 3 : 2, fix: 1 }; }, { noShadow: true, eps: 0.3 }); else add('lid' + r, [E(a(11, 3.2, r), [2.2, 2.6, 3.2])], (q, n, v) => ({ ...skin(q, n, v - 0.1), d: abs(h.inv(q)[1] - 2.6) < 0.5 ? -2 : 0 }), { eps: 0.3 }); }
  add('ear', [E(a(-3.4, 1.4, 11.4), [3, 4.6, 1.8]), E(a(-3.4, 1.4, -11.4), [3, 4.6, 1.8])], skin, { eps: 0.4 });
  add('jaw', [E(J(3.6, -9.6), [9.4, 4.8, 8.8], 0, jf), E(J(9.6, -11), [4, 3.8, 5.2], 3, jf), K(J(-3, -4, 9), J(3, -9, 7.4), 3.6, 4, 3), K(J(-3, -4, -9), J(3, -9, -7.4), 3.6, 4, 3)], skin);
  if (muff) {   // the cloth: three turns of it from the cheekbones to the collar, and its end down his back
    const M = []; [[-2.6, 11.4, 15.6], [-7.6, 11.6, 14.6], [-12.4, 11.6, 12.4]].forEach(([u, rr, rf], i) => { for (let k = 0; k < 12; k++) { const g = (k / 12) * PI * 2, g2 = ((k + 1) / 12) * PI * 2, q = (g) => a(rf * cos(g) * (cos(g) < 0 ? 0.86 : 1) - 0.6, u + 1.4 * cos(g * 1 + i) - (cos(g) > 0.6 ? 0.5 : 0), rr * sin(g)); M.push(K(q(g), q(g2), 3.6, 3.6, 1)); } });
    add('muffler', M, (q, n, v) => { const [f, u, r] = h.inv(q); return { R: GREY, v: v * 0.86 + 0.02 + (noise(r * 0.26 + f * 0.2, u * 0.8, 4) - 0.5) * 0.22, cuts: CF }; }, { selfSeam: 1.4 });
  } else {
    // round his neck, sodden; and what it hid. The mouth: a dark with a row of teeth over it; over that the moustache
    const M = []; for (const [u, rr, rf] of [[62, 15, 17], [56.6, 17, 19]]) for (let k = 0; k < 12; k++) { const q = (g) => S.ch.at(rf * cos(g) - 1, u - 3 * max(0, cos(g)), rr * sin(g)), g = (k / 12) * PI * 2, g2 = ((k + 1) / 12) * PI * 2; M.push(cone(q(g), q(g2), 4.6, 4.6, 1)); } add('muffler', M, cloth(wet, GREY, CF, -0.12, 4, 0.2), { selfSeam: 1.4 });
    add('maw', [E(a(6, -7), [7, 4 + p.jaw * 0.12, 6])], () => ({ R: PH.blood, v: 0, i: 0, fix: 1 }), { noShadow: true }); add('teeth', [box(a(11.8, -6.8, 0), [2.4 * HS, 1.7 * HS, 4.8 * HS], h, 0.8, 0)], (q, n, v) => { const [f, , r] = h.inv(q); return { R: HAIR, v: v * 0.7 + 0.2, cuts: CF, d: ((r + f * 0.5 + 60) % 2.4) < 0.7 ? -1 : 0 }; }, { eps: 0.3 });
    const MO = []; for (const s of [1, -1]) { const g = clamp(p.sag * 0.05, -2, 2), A = [a(16.4, -5.4, s * 1.2), a(15.4, -6.8, s * 5.4), a(12.6, -10.4, s * 9.8), a(10.6 - g, -16.4, s * 11.6), a(10.4 - g * 1.6, -20, s * 11)]; MO.push(K(A[0], A[1], 2.8, 3.7, 2), K(A[1], A[2], 3.7, 3.3, 2), K(A[2], A[3], 3.3, 2.2, 2), K(A[3], A[4], 2.2, 0.8, 2)); } add('moustache', MO, (q, n, v) => { const [, u, r] = h.inv(q); return { R: HAIR, v: v * 0.9 + 0.1, cuts: CF, d: ((abs(r) * 1.1 + u * 0.35 + 60) % 3) < 0.7 ? -1 : 0 }; }, { eps: 0.6 });
    // a fringe of hair round the back of him, wet through, and four long ones he used to comb over the top
    const HR = []; for (let i = 0; i < 11; i++) { const g = (96 + (168 * i) / 10) * rad, b = a(12.6 * cos(g) - 2, 3.4, 11.6 * sin(g)), e = V.add(b, V.unit([-0.16 - p.sag * 0.03, 1, 0.1 * sin(g)]), (9 + 5 * hash(i, 4)) * HS); HR.push(cone(b, e, 2.6 * HS, 1 * HS, 2)); } add('hair', HR, plain(HAIR, CF, -0.2), { selfSeam: 1.2, eps: 0.4 });
    if (!p.hat) { const LS = []; for (let i = 0; i < 3; i++) { const f = -5 + i * 4.6, A = [a(f - 2, 14.6 - i, -8), a(f, 19 - abs(i - 0.6) * 1.2, 0), a(f + 0.4, 15 - i * 0.9, 7.6), a(f - 1.4 - p.sag * 0.05, 7.4 - i * 1.4, 11.2)]; for (let j = 0; j < 3; j++) LS.push(K(A[j], A[j + 1], 0.8, 0.7, 0)); } add('strands', LS, (q, n, v) => ({ R: BLUE, v: 0, i: 1, fix: 1 }), { eps: 0.3 }); }
  }
  if (p.hat) hat(add, frameOf(a(-1, 13), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd - 3 + (p.ht || 0), [0, 0, 0], p.hr), HS, wet);
  mk.eye = a(13, 3.4, 5.6); mk.crown = a(-1, p.hat ? 44 : 20); mk.face = a(13, -4); mk.neck = S.ch.at(0, 58);
}
// the hat: a brim like a wheel, a crown as tall as a bucket, the red band, the Watch's lozenge
export function hat(add, fr, k = 1, wet = {}) {
  const at = (f, u, r = 0) => fr.at(f * k, u * k, r * k), felt = (dv) => (q, n, v) => { if (wet.lime && limed(wet.lime * 1.2, q, n)) return { R: HAIR, v: v * 0.8 + 0.2, cuts: CF }; const [f, u, r] = fr.inv(q), g = noise(f * 0.09, u * 0.12 + r * 0.08, 3); return { R: SLATE, v: v * 0.96 + dv + (g - 0.5) * 0.14, cuts: C6 }; };
  add('brim', [ell(at(1, 0), [35 * k, 2.7 * k, 31 * k], fr, 0)], (q, n, v) => { const [f, u, r] = fr.inv(q), e = hypot((f / k - 1) / 35, r / k / 31); return e > 0.93 && !wet.lime ? { R: SLATE, v: v + 0.1, cuts: C6, d: u > 0 ? 1 : 0 } : { ...felt(u < 0 ? -0.2 : 0.02)(q, n, v), d: u < 0 ? -1 : 0 }; }, { bump: (x, y, z) => { const [f, , r] = fr.inv([x, y, z]); return 0.0026 * (f * f * 0.5 - r * r) / k * 0 ; } });
  const T = [cone(at(-1, 3), at(-2.4, 24), 15.4 * k, 12.6 * k, 0), ell(at(-2.6, 30), [13.6 * k, 4.4 * k, 13 * k], fr, 4)]; add('crown', T, (q, n, v) => { const u = fr.inv(q)[1] / k; return { ...felt(0)(q, n, v), d: u > 31.4 ? 0 : 0 }; }, { keep: (x, y, z) => { const u = fr.inv([x, y, z])[1] / k; return u > 0 && u < 32; } });
  add('band', [cone(at(-1, 2), at(-1.5, 11), 16.6 * k, 15.6 * k, 0)], (q, n, v) => { const u = fr.inv(q)[1] / k; return { R: RED, v: v + 0.06, cuts: CR, d: u < 3.6 || u > 9.6 ? -1 : 0 }; }, { keep: (x, y, z) => { const u = fr.inv([x, y, z])[1] / k; return u > 2.4 && u < 10.8; }, eps: 0.4 });
  const o = at(13.4, 6.6, 6.6), n = V.unit(V.add(fr.F, fr.N, 0.5)), t = V.unit(V.cross(n, fr.U)), e = { F: V.unit(V.add(t, fr.U)), U: V.unit(V.sub(fr.U, t)), N: n }; add('badge', [box(o, [4.8 * k, 4.8 * k, 1.8 * k], e, 0.8, 0)], (q, m, v) => { const d = V.sub(q, o); return { R: BRASS, v: v + 0.16, cuts: CK, d: max(abs(V.dot(d, e.F)), abs(V.dot(d, e.U))) < 2 * k ? -2 : 0, fix: 1 }; }, { eps: 0.4 });
}

// ---------------------------------------------------------------- the dark lantern, and the bracket on his back it hangs from
// top: its ring; d: which way it hangs; F: which way its glass looks (in the picture's plane); sh: how far the slide is shut
export function lantern(add, top, d, F, lit, sh, k = 1) {
  const dn = V.unit(d), X = V.unit(V.add(F, dn, -V.dot(F, dn))), Z = V.unit(V.cross(X, dn)), fr = { F: X, U: V.mul(dn, -1), N: Z[2] < 0 ? V.mul(Z, -1) : Z }, at = (x, t, z = 0) => V.add(V.add(V.add(top, dn, t * k), fr.F, x * k), fr.N, z * k), O = [], B = [k, k, k], bx = (x, t, z, a, b, c, e = 0.8) => box(at(x, t, z), [a * B[0], b * B[1], c * B[2]], fr, e, 0);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2, b = ((i + 1) / 8) * PI * 2; O.push(cone(at(4.6 * cos(a), 4.6 + 4.6 * sin(a)), at(4.6 * cos(b), 4.6 + 4.6 * sin(b)), 1.2 * k, 1.2 * k, 0)); }
  // a chimney with a cap on it, a hipped lid, four posts, a tray under
  O.push(bx(0, 11, 0, 4, 2.4, 4), bx(0, 15, 0, 6.4, 1.2, 6.4), cone(at(0, 15), at(0, 22), 5 * k, 11.6 * k, 0), bx(0, 24, 0, 13.4, 1.8, 12.4), bx(0, 53, 0, 13.4, 2.4, 12.4), bx(0, 56.6, 0, 9, 1.6, 8.4)); for (const x of [-11, 11]) for (const z of [-10, 10]) O.push(bx(x, 38.4, z, 1.7, 14, 1.7, 0.6));
  add('lant', O, iron(0.03), { eps: 0.4, keep: (x, y, z) => V.dot(V.sub([x, y, z], top), dn) < 60 * k });
  // the glass, and over it (z toward the eye, and before it) the iron slide that comes down
  const seen = 26 * sh; add('glass', [bx(0, 38.4, 0, 9.8, 13.4, 8.8, 1)], (q) => { const e = V.sub(q, at(0, 42)), x = V.dot(e, fr.F) / k, u = V.dot(e, fr.U) / k, r = hypot(x * 1.05, u > 0 ? u * 0.6 : u * 1.1); return lit === 2 ? { R: IRON, v: 0, i: x > -4 ? 0 : 1, fix: 1 } : { R: FIRE, v: 0, i: r < 3 ? 5 : r < 6 ? 4 : r < 9 ? 3 : 2, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  add('cage', [bx(0, 38.4, 10, 0.8, 13.4, 0.8, 0.3), bx(0, 32, 10, 10, 0.8, 0.8, 0.3)], iron(0.06), { eps: 0.4 });
  if (sh > 0.02) add('slide', [bx(0, 25.4 + seen / 2, 0, 11.2, seen / 2 + 0.6, 11.4, 0.6)], (q, n, v) => { const e = V.sub(q, at(0, 25.4 + seen)), u = V.dot(e, fr.U) / k, x = V.dot(e, fr.F) / k; const pin = lit !== 2 && abs(((x + 33) % 6) - 3) < 1 && abs(((u + 1) % 7) - 3.5) < 1.1 && abs(x) < 9; return pin ? { R: FIRE, v: 0, i: 2, fix: 1 } : { R: IRON, v: v * 0.8 + glint(n, 20) * 0.26 + 0.04, cuts: CI, d: u < 1.6 ? 1 : 0 }; }, { eps: 0.5 });
  return at(0, 38);
}
function light(S, add, mk) {
  const { ch, p, aF } = S; if (p.pole) {
    const a = (90 + p.pa) * rad, wy = cos(p.yaw * rad) / 0.848, wz = -sin(p.yaw * rad), u = V.unit([cos(a) * wy, -sin(a), cos(a) * wz * -0.9 * (abs(wy) < 0.95 ? -1 : 0) - 0.05]), foot = ch.at(-21, 4, -8), L = 122, at = (t, h = 0) => V.add(V.add(foot, u, t), [-1, 0, 0], h);
    add('pole', [cone(at(0), at(L), 3, 2.7, 0)], wood(foot, u, 0.04, 9)); add('polebands', [ell(at(L - 1), [4.2, 3, 4.2], ch, 0), ell(at(L - 26), [3.9, 2, 3.9], ch, 0), ell(at(2), [4.2, 3, 4.2], ch, 0)], iron(0.06), { eps: 0.4 });
    // the bracket: an iron arm squared to the pole, a brace under it, a hook at the end
    const e = [at(L)[0] - 27 * wy, at(L)[1] + 1, at(L)[2] + (abs(wy) < 0.95 ? 27 * wz * 0.8 : 0)]; add('bracket', [cone(at(L - 1), e, 2.3, 2, 0), cone(at(L - 22), V.mix(at(L), e, 0.7), 1.7, 1.6, 0), cone(e, V.add(e, [-2, 5, 0]), 1.8, 1.4, 0)], iron(0.06), { eps: 0.5 });
    if (p.lamp === 1) mk.lamp = lantern(add, V.add(e, [-1, 2, 0]), [sin(p.ls * rad), cos(p.ls * rad), 0], [0.94, 0, 0.34], p.lit, p.sh, 0.94);
  }
  if (p.lamp === 2) mk.lamp = lantern(add, V.add(aF.wr, [2, 2, 2]), [sin(p.ls * rad), cos(p.ls * rad), 0], [0.94, 0, 0.34], p.lit, p.sh, 1);
}

// ---------------------------------------------------------------- the bill
// Its head in its own plane (t along from the socket, s across: + the edge). A cleaver's belly, a hook over it, a spike, a fluke behind
const HEADP = [[-3, -4], [-3, 4], [3, 12], [12, 16.5], [22, 17.6], [29, 16], [32, 18.6], [30, 25], [24, 32], [35, 30.5], [44, 24], [48, 14], [49, 5.4], [70, 0.8], [70, -0.8], [47, -5.4], [41, -7], [36, -12], [30, -25], [27, -14], [22, -7.4], [8, -6.4]];
const segD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)); return hypot(x - a[0] - dx * t, y - a[1] - dy * t); };
const inP = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
export function bill(add, g0, u, BN, BE, l, mk, o = {}) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(g0, u, t), BE, s), BN, n), E = -(HAFT - l), fr = { F: u, U: BE, N: BN }, k = o.k ?? 1, loc = (q) => { const e = V.sub(q, g0); return [(V.dot(e, u) - l) / k, V.dot(e, BE) / k, V.dot(e, BN)]; };
  add('haft', [cone(at(E), at(l + 6), 3.5, 3.9, 0)], (q, n, v) => { const t = V.dot(V.sub(q, g0), u) - E; return t > 74 && t < 104 ? { R: HIDE, v: v + 0.06, cuts: CL, d: ((t + 60) % 5) < 1.4 ? -1 : 0, fix: 1 } : wood(g0, u, 0.06, 9)(q, n, v); });
  add('butt', [cone(at(E - 5), at(E + 9), 2.6, 4.7, 0)], iron(0.04), { eps: 0.4 }); add('langets', [box(at(l - 14, 0, 3.6), [17, 1.8, 1.2], fr, 0.5, 0), box(at(l - 14, 0, -3.6), [17, 1.8, 1.2], fr, 0.5, 0), ell(at(l - 30), [2, 5, 5], fr, 0), cone(at(l - 6), at(l + 6), 5, 5.4, 0)], iron(-0.02), { eps: 0.5 });
  add('blade', [box(at(l + 34 * k), [38 * k, 34 * k, 2], fr, 0.8, 0)], (q, n, v) => { const [t, s] = loc(q); let e = 99, bi = 0; for (let i = 0, j = HEADP.length - 1; i < HEADP.length; j = i++) { const d = segD(t, s, HEADP[i], HEADP[j]); if (d < e) { e = d; bi = i; } } const lit = V.dot(BE, LIGHT) * s + V.dot(u, LIGHT) * (t - 22) * 0.6 > 0, edge = bi >= 2 && bi <= 12;
    if (e < 1.5) return { R: STEEL, v, i: edge ? 6 : lit ? 5 : 3, fix: 1 }; if (edge && e < 5) return { R: STEEL, v, i: lit ? 5 : 4, fix: 1 }; return { R: STEEL, v: v * 0.5 + 0.2 + (abs(u[2]) > 0.8 ? 0.2 : 0) + (noise(t * 0.12, s * 0.2, 8) - 0.5) * 0.16 + (s < 0 ? -0.08 : 0.04), cuts: CS, d: abs(s - 2) < 0.8 && t > 4 && t < 40 ? -1 : 0 }; }, { keep: (x, y, z) => { const [t, s] = loc([x, y, z]); return inP(t, s, HEADP); }, eps: 0.5 });
  mk.tip = at(l + 69 * k); mk.blade = at(l + 24 * k, 8 * k); mk.hook = at(l + 24 * k, 31 * k); mk.butt = at(E); return at;
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([SLATE, RED, IRON, HIDE, WOOD, GREY, HOSE, NAVY, PLUM, BLUE, HAIR, DARK, BZ, BRASS, BLACK]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x }), wet = wetAt(p), c = S.ch; wet.lime = p.lime;
  { const q = [ell(c.at(-3, 43), [19, 25, 29], c, 0), ell(c.at(7, 42), [13, 19, 21], c, 0), cone(c.at(-1, 26), S.pel.at(0, 6), 18.4, 16.6, 0)]; S._in = (x) => q.some((s) => dist(s, ...x) < 0.6); }
  legs(S, S.lF, true, add, wet); legs(S, S.lN, false, add, wet); coat(S, add, wet); skirts(S, add, wet); sash(S, add, wet); light(S, add, mk);
  const onF = p.bill && !p.hF, onN = p.bill && !p.hN, grip = (a) => { const x = V.cross(S.u, a.d); return V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); };
  const palm = (a) => { const n = V.unit(V.cross(S.u, grip(a))), m = V.dot(n, a.d) < 0 ? V.mul(n, -1) : n; if (abs(S.u[2]) > 0.6) return m; const q = V.unit([-S.u[1], S.u[0], 0]); return V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), m, 0.35)); }, hold = (a, far) => { if (abs(S.u[2]) > 0.6) return grip(a); const n = V.unit(V.cross(S.u, palm(a))); return (n[2] > 0) === far ? n : V.mul(n, -1); };
  arms(S, S.aF, true, add, p.cF, p.pF || (onF ? hold(S.aF, true) : V.unit([0.1, 0.3, 1])), onF ? palm(S.aF) : p.dF, wet); capes(S, add, wet); arms(S, S.aN, false, add, p.cN, p.pN || (onN ? hold(S.aN, false) : V.unit([0.1, 0.3, -1])), onN ? palm(S.aN) : p.dN, wet);
  head(S, add, mk, wet); if (p.bill) bill(add, S.g0, S.u, S.BN, S.BE, p.l, mk);
  if (p.rat) { const a = p.rat === 2 ? S.aN : S.aF, d = V.unit(p.rd ? [p.rd[0], -p.rd[1], p.rd[2] || 0] : [0.1, -1, 0]); rattle(add, V.add(a.wr, d, -3), d, [0, 0, 1], 1.16, p.rs || 0); }
  mk.footN = S.lN.end; mk.footF = S.lF.end; mk.hip = S.pel.at(0, 6); mk.chest = S.ch.at(0, 40); mk.handN = S.aN.wr; mk.handF = S.aF.wr; return { S, G, mk };
}
function crumbs(L, k = 120) { const { w, h, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } void h; }
const num = (c) => (typeof c === 'number' ? c : C(c)), KEEP = new Set([...FIRE.slice(2)].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) crescent(L, p.smear, p.hot ? [FIRE[5], FIRE[4], FIRE[3]] : [STEEL[6], STEEL[5], STEEL[4]], p.smw ?? 15, p.tail ?? 0.25, OX, OY);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
void Img; void lerp; void floor;
