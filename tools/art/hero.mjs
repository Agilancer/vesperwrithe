// The hero: Jamie, grown and gone gothic. Auburn hair pulled into a bun at the crown over a buzzed undercut,
// stubble, a knee-length petrol coat, tall oxblood boots, and a long purple scarf (the tails are simulated
// in the game; only the wrap at the throat is drawn here). Faces right; feet on y = 0.
import { Img, C, grid, clamp, lerp, Atlas, sheet, hash } from './px.mjs';
import { Frame, ribbon, limb, cyl, cloth, dir, add, sub, vlerp, ik2, blend, track, ease, OUTLINE, len } from './rig.mjs';
import { HERO as P, INK } from './palette.mjs';

const TORSO = 14, UA = 7.4, FA = 7, TH = 12.5, SH = 12, ANK = 3;
export const STAND_H = ANK + TH + SH - 0.7;
// The skeleton is posed in its own units and laid onto the grid S times larger: the hero stands about 64 px tall.
export const S = 1.23;
const rb = (L, pts, ws, sh, o) => ribbon(L, pts, ws.map((w) => w * S), sh, o), lb = (L, a, b, w0, w1, sh, o) => limb(L, a, b, w0 * S, w1 * S, sh, o);

// ---------------------------------------------------------------- hand-pixelled parts
const HP = {
  1: P.hair[0], 2: P.hair[1], 3: P.hair[2], 4: P.hair[3], 5: P.hair[4],
  D: P.buzz[0], d: P.buzz[1], b: P.buzz[2],
  a: P.skin[0], s: P.skin[1], m: P.skin[2], l: P.skin[3], L: P.skin[4],
  u: C('#8d5a55'), e: C('#1b1024'), w: C('#f4f0ff'), g: C('#3f8f86'), k: C('#7a2f38'), o: INK,
};
// The head is pixelled by hand, 13 px wide (the outline comes with the body). The bun sits at the back of the
// crown; below the hairline the sides and back are buzzed short, with the ear showing.
const SIDE = `
  ..2343.......
  .245542......
  .2455432.....
  .13443344443.
  ..1234455543.
  ..D233445432.
  .DDd22334mlL.
  .Ddbd221mlLL.
  .Ddbbasm111L.
  .Ddbbaslmegl.
  .DdbdsamllllL
  ..DdduummllL.
  ..DDuuummkkl.
  ...Duuuummml.
  ....auuummm..
  .....aasum...`;
const swap = (src, row, from, to) => { const rows = src.split('\n').map((r) => r.trim()).filter(Boolean); if (!rows[row].includes(from)) throw new Error('head swap: ' + from); rows[row] = rows[row].replace(from, to); return rows.join('\n'); };
const HEADS = {
  side: SIDE,
  blink: swap(SIDE, 9, 'megl', 'maal'),
  down: swap(swap(SIDE, 8, 'm111L', '1111L'), 9, 'megl', 'm1el'),          // brow set, eyes narrowed
  hurt: swap(swap(swap(SIDE, 9, 'megl', 'maal'), 12, 'mkkl', 'kkkl'), 11, 'mllL', 'mkkL'), // eyes shut, mouth open
};
const HEAD = Object.fromEntries(Object.entries(HEADS).map(([k, v]) => [k, grid(v, HP)]));

const far = -0.22; // far-side limbs sit a step down the ramp
const CO = P.coat.slice(0, 5);
const SHD = {
  coat: cloth(CO, { folds: 1.5, depth: 0.1 }),
  sleeve: cyl(CO), sleeveF: cyl(CO, { bias: far }),
  trouser: cyl(P.trouser), trouserF: cyl(P.trouser, { bias: far }),
  boot: cyl(P.leather), bootF: cyl(P.leather, { bias: far }),
  scarf: cyl(P.scarf),
};

// ---------------------------------------------------------------- skeleton
export function solve(p) {
  const hip = [p.hip[0], -p.hip[1]], up = dir(180 - p.lean), fr = [-up[1], up[0]]; // up along the spine, fr towards the chest
  const neck = add(hip, up, TORSO), shN = add(add(neck, up, -1.8), fr, -0.6), shF = add(add(neck, up, -1.8), fr, 1.6);
  const arm = (sh, a, tgt) => {
    if (tgt) { const r = ik2(sh, add(sh, tgt), UA, FA, 1); const r2 = ik2(sh, add(sh, tgt), UA, FA, -1); const m = r.mid[1] > r2.mid[1] ? r.mid : r2.mid; return { sh, el: tgt[1] < -4 && tgt[0] < 2 ? r2.mid : m, hand: r.end }; }
    const el = add(sh, dir(a[0]), UA), hand = add(el, dir(a[0] + a[1]), FA); return { sh, el, hand };
  };
  const armN = arm(shN, p.an, p.hn), armF = p.both ? arm(shF, null, sub(add(armN.hand, p.both), shF)) : arm(shF, p.af, p.hf);
  const leg = (root, f) => { const r = ik2(root, [f[0], -f[1]], TH, SH, 1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  return { hip, up, fr, neck, armN, armF, legN: leg(add(hip, fr, 0.5), p.fn), legF: leg(add(hip, fr, -0.5), p.ff) };
}

function drawLeg(L, T, g, f) {
  const tr = f ? SHD.trouserF : SHD.trouser, bt = f ? SHD.bootF : SHD.boot, a = (g.pitch * Math.PI) / 180;
  lb(L, T(g.root), T(g.knee), 5, 4, tr);
  rb(L, [T(vlerp(g.knee, g.ankle, -0.1)), T(vlerp(g.knee, g.ankle, 0.12)), T(vlerp(g.knee, g.ankle, 0.5)), T(g.ankle)], [4.9, 4.6, 3.9, 3], bt); // tall boot, flared at the knee
  rb(L, [T(add(g.ankle, [-1.2 * Math.cos(a), 1.2 - 1.2 * Math.sin(a)])), T(add(g.ankle, [4.4 * Math.cos(a), 1.5 + 4.4 * Math.sin(a)]))], [3.2, 2.4], bt);
  const c = vlerp(g.knee, g.ankle, 0.16), n = sub(g.ankle, g.knee), nl = len(n) || 1, px = [-n[1] / nl, n[0] / nl];
  const mark = (t, col, from = -3, to = 3, along = 0) => { for (let s = from; s <= to; s += 0.5) { const q = T(add(add(vlerp(g.knee, g.ankle, t), px, s), n, along / nl)); if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], col); } };
  mark(0.16, P.leather[f ? 0 : 1]); mark(0.07, P.leather[f ? 2 : 4], -3, 0.5);      // turned cuff: lit lip over a dark seam
  mark(0.72, P.leather[f ? 0 : 1]); if (!f) { mark(0.72, P.gold[3], -1.6, -1.1); mark(0.4, P.leather[4], -1.4, -1, 0); mark(0.5, P.leather[4], -1.4, -1, 0); } // ankle strap and buckle, a glint down the shin
  const sole = T(add(g.ankle, [1.4 * Math.cos(a), 2.6 + 1.4 * Math.sin(a)])); for (let i = -2; i <= 3; i++) if (L.a((sole[0] + i) | 0, sole[1] | 0)) L.px(sole[0] + i, sole[1], P.leather[0]);
  if (!f) { const k = T(g.knee); if (L.a((k[0] + 1) | 0, k[1] | 0)) L.px(k[0] + 1, k[1], P.trouser[3]); }
}
function drawArm(L, T, g, f, hand = 'fist') {
  const sl = f ? SHD.sleeveF : SHD.sleeve, d = sub(g.hand, g.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl];
  lb(L, T(g.sh), T(g.el), 4, 3.4, sl);
  lb(L, T(g.el), T(add(g.hand, u, -1.4)), 3.4, 3, sl);
  lb(L, T(add(g.hand, u, -1.7)), T(add(g.hand, u, -0.5)), 3.8, 3.8, cyl(f ? P.steel.slice(0, 3) : P.steel.slice(1, 5)), { flat: true }); // turned-back cuff
  const h = T(add(g.hand, u, 0.9));
  L.ellipse(h[0], h[1], (hand === 'open' ? 1.4 : 1.8) * S, (hand === 'open' ? 2.1 : 1.8) * S, (x, y, a, b) => (f ? P.glove[b < -0.2 ? 1 : 0] : P.glove[b < -0.3 ? 3 : b < 0.4 ? 2 : 1]));
  if (!f) { // moonlight catching the shoulder seam, a crease at the elbow, the cuff button
    const n = [-u[1], u[0]], s1 = T(add(g.sh, [0.6, -1.6])), s2 = T(add(g.sh, [1.6, -1])); if (L.a(s1[0] | 0, s1[1] | 0)) L.px(s1[0], s1[1], P.coat[5]); if (L.a(s2[0] | 0, s2[1] | 0)) L.px(s2[0], s2[1], P.coat[4]);
    const e = T(add(g.el, n, 1)); if (L.a(e[0] | 0, e[1] | 0)) L.px(e[0], e[1], P.coat[0]);
    const cb = T(add(add(g.hand, u, -2.6), n, -1)); if (L.a(cb[0] | 0, cb[1] | 0)) L.px(cb[0], cb[1], P.gold[3]);
  }
}
// cloth chain: nodes hang from an anchor at the given angles (deg from straight down, + = streaming behind)
const chain = (a, angs, seg) => { const pts = [a]; let p = a; for (const g of angs) { p = add(p, dir(-g), seg); pts.push(p); } return pts; };
const hem = (L, T, pts, half, col, off = 0.5) => { const e = pts[pts.length - 1], d = sub(e, pts[pts.length - 2]), dl = len(d) || 1, n = [-d[1] / dl, d[0] / dl]; for (let s = -half; s <= half; s += 0.5) { const c = col(s); if (!c) continue; const q = T(add(add(e, n, s), d, -off / dl)); if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], c); } };
// a stitched line along a cloth chain's leading edge (the coat's front facing)
const facing = (L, T, pts, ws, col, side = -1) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], d = sub(b, a), dl = len(d) || 1, n = [-d[1] / dl, d[0] / dl]; for (let t = 0; t <= 1; t += 0.12) { const w = lerp(ws[i], ws[i + 1], t) / 2 - 1.2, q = T(add(vlerp(a, b, t), n, side * w)); if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], col); } } };

export function drawHero(p, o = {}) {
  const F = new Frame(208, 172, 86, 148), g = solve(p), T = (q) => F.P([q[0] * S, q[1] * S]), sepC = P.coat[0], coatA = p.coatA || [4, 5, 6, 6], panA = p.panA || [2, 3, 3];
  const tail = chain(add(add(g.hip, g.fr, -2), g.up, 1.6), coatA, 3.7), panel = chain(add(add(g.hip, g.fr, 0.2), g.up, 1.2), panA, 4.2);
  F.part((L) => drawArm(L, T, g.armF, true, p.handF));
  // an empty scabbard rides the far hip, swinging with the coat
  if (!o.noScabbard) F.part((L) => { const a0 = add(add(g.hip, g.fr, -1.5), g.up, 2.5), sd = dir(-(34 + coatA[1] * 0.45)), a1 = add(a0, sd, 17); rb(L, [T(a0), T(a1)], [2.6, 2], cyl(P.leather.slice(0, 4), { bias: -0.1 }), { flat: true }); const t = T(a1), m = T(add(a0, sd, 9)); L.px(t[0], t[1], P.gold[3]); L.px(t[0] - sd[0], t[1] - sd[1], P.gold[2]); L.px(m[0], m[1], P.gold[2]); });
  F.part((L) => { rb(L, tail.map(T), [5.6, 7, 8, 8.6, 7.6], cloth(P.coat.slice(0, 4), { folds: 2.4, depth: 0.22, bias: -0.14, twist: 0.16 }), { flat: true }); hem(L, T, tail, 4, (s) => P.lining[s > 1 ? 2 : 1]); hem(L, T, tail, 3.5, (s) => (Math.round(s * 2) % 3 === 0 ? P.coat[3] : 0), 2.6); }, { sep: sepC });
  F.part((L) => drawLeg(L, T, g.legF, true), { sep: P.trouser[0] });
  F.part((L) => drawLeg(L, T, g.legN, false), { sep: P.trouser[0], sepAll: true });
  // torso: coat body, narrow at the waist, with the chest open on a pale shirt
  const sp = [g.hip, add(add(g.hip, g.up, TORSO * 0.36), g.fr, -0.2), add(add(g.hip, g.up, TORSO * 0.74), g.fr, 0.5), add(g.neck, g.up, -0.8)];
  F.part((L) => {
    rb(L, sp.map(T), [6.6, 5.8, 7.6, 6], SHD.coat);
    const put = (u, v, c) => { const q = T(add(add(g.hip, g.up, u), g.fr, v)); if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], c); };
    for (let u = 7.5; u <= 13; u += 0.5) { for (let v = 1.6; v <= 4.2; v += 0.5) put(u, v, P.shirt[u > 11.6 ? 3 : v > 2.8 ? 2 : 1]); put(u, 1.1, P.coat[1]); put(u, 0.5, P.coat[4]); }
    for (let v = -4; v <= 4; v += 0.5) put(3, v, P.leather[v > 0 ? 3 : 2]); put(3, 3, P.gold[3]); put(3, 2.4, P.gold[2]);
    put(5.4, 2.4, P.steel[4]); put(6.8, 2.3, P.steel[4]); put(4.2, 2.5, P.steel[3]);
    put(12.6, 3.2, P.gold[3]); put(12.1, 3.2, P.scarf[3]); put(11, 2.6, P.shirt[0]); put(9.5, 3.2, P.shirt[0]); put(8.4, 2.4, P.shirt[0]); // brooch, cravat folds
    for (let u = 4; u <= 12; u += 0.5) put(u, -3.1 + (u > 8 ? 0.6 : 0), P.coat[u > 9 ? 2 : 1]); for (let u = 6; u <= 11; u += 2.5) put(u, -1.4, P.coat[1]); // back seam, a fold under the arm
  }, { sep: sepC, sepAll: true });
  F.part((L) => { rb(L, panel.map(T), [6.2, 7.2, 8.2, 8], cloth(CO, { folds: 2, depth: 0.2, twist: 0.2 }), { flat: true }); hem(L, T, panel, 4, (s) => P.coat[s < -2 ? 5 : 1]); hem(L, T, panel, 3.6, (s) => (Math.round(s * 2) % 2 === 0 ? P.gold[2] : P.gold[1]), 2.4); facing(L, T, panel, [6.2, 7.2, 8.2, 8], P.coat[5]); facing(L, T, panel, [3.6, 4.6, 5.6, 5.4], P.coat[1]); }, { sep: sepC });
  // scarf: a wrap at the throat and a knot behind the neck (the tails are drawn by the game)
  const nk = add(g.neck, g.up, 0.2);
  F.part((L) => { rb(L, [T(add(add(nk, g.fr, -2.6), g.up, 0.4)), T(add(add(nk, g.fr, 0.6), g.up, -0.7)), T(add(add(nk, g.fr, 3), g.up, -1.5))], [3, 3.6, 2.6], SHD.scarf); const k = T(add(add(nk, g.fr, -3.2), g.up, 0.3)); L.ellipse(k[0], k[1], 1.7 * S, 1.7 * S, (x, y, a, b) => P.scarf[b < -0.2 ? 3 : 2]); const f1 = T(add(add(nk, g.fr, 1.6), g.up, -0.4)), f2 = T(add(add(nk, g.fr, -0.6), g.up, 0.2)); L.px(f1[0], f1[1], P.scarf[4]); L.px(f2[0], f2[1], P.scarf[1]); }, { sep: P.scarf[0], sepAll: true });
  const hk = HEAD[p.head || 'side'], hp = T(add(add(g.neck, g.up, 1), g.fr, 0.8 + (p.headX || 0)));
  F.part((L) => L.blit(hk, Math.round(hp[0] - 9), Math.round(hp[1] - hk.h + 2 + (p.headY || 0))), { sep: INK, sepAll: true });
  if (!o.noArm) F.part((L) => drawArm(L, T, g.armN, false, p.handN), { sep: sepC, sepAll: true });
  F.finish();
  F.anchors = { scarf: add(add(nk, g.fr, -3.4), g.up, 0.2).map((v) => Math.round(v * S)), hand: g.armN.hand.map((v) => v * S), sh: g.armN.sh.map((v) => v * S) };
  return F;
}

// ---------------------------------------------------------------- poses
const base = { hip: [0, STAND_H], lean: 2, fn: [5, ANK, 0], ff: [-5, ANK, 0], an: [-10, 18], af: [12, 14], head: 'side', cw: 2 };
const P_ = (o) => ({ ...base, ...o });
const seq = (keys, n) => Array.from({ length: n }, (_, i) => track(keys, (i / (n - 1)) * keys[keys.length - 1].t));
const K = (t, pose, e) => ({ t, pose: P_(pose), e });

// coat: every frame carries a sweep `cw` (deg the cloth is blown behind; negative = thrown forward). Nodes further
// down the cloth answer a little later, and a ripple runs along it, so the coat drags and settles on its own.
function coats(frames, loop, o = {}) {
  const n = frames.length, lag = o.lag ?? 0.8, rip = o.rip ?? 3, freq = o.freq ?? 1;
  const at = (k) => { if (loop) { const a = ((k % n) + n) % n, i = Math.floor(a), f = a - i; return lerp(frames[i].cw, frames[(i + 1) % n].cw, f); } const a = clamp(k, 0, n - 1), i = Math.floor(a), f = a - i; return lerp(frames[i].cw, frames[Math.min(n - 1, i + 1)].cw, f); };
  frames.forEach((p, k) => {
    const t = k / n, w = (i) => Math.sin((t * freq - i * 0.19) * Math.PI * 2) * rip * (0.4 + i * 0.3);
    p.coatA = [0, 1, 2, 3].map((i) => at(k - i * lag) * (0.5 + i * 0.22) + w(i));
    p.panA = [0, 1, 2].map((i) => at(k - i * lag) * (0.34 + i * 0.16) + w(i) * 0.6);
  });
  return frames;
}

// attack classes: the upper body is keyed once and laid over standing, crouching and airborne legs
// hn = hand relative to the shoulder, w = weapon angle (0 = level ahead, 90 = straight up)
export const ATTACKS = {
  slash: { dur: [3, 2, 2, 2, 3, 3, 4], active: [2, 4], keys: [
    { hn: [-4, -8.5], w: 138, lean: -5, af: [28, 34], cw: -8 }, { hn: [3, -10.5], w: 96, lean: 1, af: [14, 40], cw: -4 }, { hn: [9.5, -7], w: 44, lean: 8, af: [-12, 44], cw: 6 },
    { hn: [13, -0.5], w: -4, lean: 13, af: [-34, 40], cw: 16 }, { hn: [11, 5], w: -46, lean: 15, af: [-42, 36], cw: 22 }, { hn: [7, 7.5], w: -72, lean: 9, af: [-26, 30], cw: 14 }, { hn: [2.5, 9], w: -92, lean: 4, af: [-6, 22], cw: 6 }] },
  thrust: { dur: [4, 2, 5, 3, 3, 3], active: [1, 2], keys: [
    { hn: [-5.5, 2.5], w: 6, lean: -7, af: [44, 30], cw: -10 }, { hn: [8, 1.6], w: 1, lean: 12, af: [-20, 30], cw: 10 }, { hn: [14, 1.6], w: 0, lean: 19, af: [-52, 22], cw: 24 },
    { hn: [13.4, 1.8], w: 0, lean: 17, af: [-48, 24], cw: 18 }, { hn: [7, 3.5], w: -10, lean: 10, af: [-24, 26], cw: 10 }, { hn: [2, 8], w: -60, lean: 4, af: [0, 20], cw: 4 }] },
  heavy: { dur: [5, 4, 2, 2, 5, 4, 4, 4], active: [2, 4], both: true, keys: [
    { hn: [1, -5], w: 104, lean: -2, cw: -4 }, { hn: [-2.5, -10.5], w: 152, lean: -9, cw: -12 }, { hn: [5, -11.5], w: 84, lean: 3, cw: -4 }, { hn: [11.5, -4], w: 18, lean: 15, cw: 14 },
    { hn: [11, 5], w: -36, lean: 22, cw: 28 }, { hn: [10.6, 4.4], w: -32, lean: 20, cw: 20 }, { hn: [7, 5.5], w: -62, lean: 11, cw: 10 }, { hn: [3, 7.5], w: -84, lean: 4, cw: 4 }] },
  stab: { dur: [2, 2, 3, 2, 3], active: [1, 2], keys: [
    { hn: [-3, -0.5], w: 12, lean: -3, af: [30, 30], cw: -4 }, { hn: [11, -1], w: 2, lean: 10, af: [-24, 30], cw: 10 }, { hn: [13, -1], w: 0, lean: 13, af: [-34, 26], cw: 14 }, { hn: [6, 1.5], w: -8, lean: 7, af: [-14, 24], cw: 8 }, { hn: [2, 7], w: -50, lean: 3, af: [4, 20], cw: 4 }] },
};
const STANCES = {
  stand: (k, c) => ({ hip: [k.lean * 0.16, STAND_H - 1.4 - Math.max(0, k.lean) * 0.09], fn: [6 + (c === 'thrust' ? Math.max(0, k.lean) * 0.22 : 0), ANK, 0], ff: [-6, ANK, k.lean > 10 ? 14 : 0] }),
  crouch: (k) => ({ hip: [-1 + k.lean * 0.08, 14.6], fn: [7.5, ANK, 0], ff: [-8.5, ANK + 1.2, 62] }),
  air: (k) => ({ hip: [0, STAND_H - 0.5], fn: [6.5, 10.5, 28], ff: [-6.5, 6.5, 58] }),
};

export function buildAnims() {
  const A = {};
  const add_ = (name, frames, dur, loop, o) => { A[name] = { frames: coats(frames, loop, o), dur, loop: !!loop }; };
  // idle: slow breath, weight settled on the back foot
  add_('idle', Array.from({ length: 8 }, (_, i) => { const b = Math.sin((i / 8) * Math.PI * 2); return P_({ hip: [-0.8, STAND_H - 0.9 + b * 0.32], lean: 1.5 + b * 0.5, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], an: [-15 - b * 1.4, 22 + b * 2], af: [17 + b, 20 - b], handN: 'fist', handF: 'open', head: i === 6 ? 'blink' : 'side', cw: 3 }); }), 9, true, { rip: 1.6 });
  // run: 16 frames. feet follow a path so the planted boot tracks the ground at 1.5 px a tick (2 ticks a frame)
  const foot = (ph) => {
    ph = ((ph % 1) + 1) % 1; const st = 0.44;
    if (ph < st) { const s = ph / st; return [lerp(11, -10.6, s), ANK + (s > 0.8 ? (s - 0.8) * 9 : 0), s < 0.12 ? -24 * (1 - s / 0.12) : s > 0.7 ? (s - 0.7) * 150 : 0]; }
    const s = (ph - st) / (1 - st), e = s * s * (3 - 2 * s);
    return [lerp(-10.6, 11, e) - Math.sin(s * Math.PI) * 1.5, ANK + 1.8 + Math.sin(Math.pow(s, 0.7) * Math.PI) * 9, lerp(55, -24, Math.pow(s, 0.8))];
  };
  add_('run', Array.from({ length: 16 }, (_, i) => { const t = i / 16, c = Math.cos(t * Math.PI * 2), s = Math.sin(t * Math.PI * 2); return P_({ hip: [0, STAND_H - 2.3 + Math.cos((t - 0.06) * Math.PI * 4) * 1.15], lean: 14 + Math.sin(t * Math.PI * 4) * 1.5, fn: foot(t), ff: foot(t + 0.5), an: [-8 - c * 36, 56 + s * 14], af: [-2 + c * 32, 50 - s * 12], head: 'down', cw: 50 }); }), 2, true, { rip: 7, freq: 2 });
  // braking out of a run
  add_('stop', seq([K(0, { hip: [-2, STAND_H - 3], lean: -8, fn: [9, ANK, -16], ff: [-5, ANK, 0], an: [24, 30], af: [-20, 36], cw: 30 }), K(1, { hip: [-1, STAND_H - 1.6], lean: -2, fn: [7, ANK, 0], ff: [-5, ANK, 0], an: [4, 24], af: [0, 20], cw: -14 }, 'out'), K(2, { cw: 2 })], 4), 3, false, { rip: 2 });
  // jump: push off, tuck, float, fall with the coat thrown up, land
  add_('jump', seq([K(0, { hip: [0, STAND_H + 0.4], lean: 5, fn: [1.5, ANK + 0.4, 44], ff: [-3.5, ANK, 52], an: [-30, 40], af: [36, 30], head: 'side', cw: 0 }), K(1, { hip: [0, STAND_H], lean: 7, fn: [6.5, 11, 26], ff: [-5.5, 6, 58], an: [-36, 62], af: [40, 44], cw: -10 }, 'out')], 3), 3, false, { rip: 1.5 });
  add_('apex', seq([K(0, { hip: [0, STAND_H], lean: 6, fn: [6.5, 11, 26], ff: [-5.5, 6, 58], an: [-36, 62], af: [40, 44], cw: 4 }), K(1, { hip: [0, STAND_H], lean: 3, fn: [5.5, 9, 30], ff: [-6.5, 7.5, 60], an: [-52, 50], af: [30, 50], cw: 44 })], 3), 4, false, { rip: 2 });
  add_('fall', Array.from({ length: 4 }, (_, i) => { const b = Math.sin((i / 4) * Math.PI * 2); return P_({ hip: [0, STAND_H], lean: 1, fn: [3.5 + b * 0.4, 5.5, 36], ff: [-5, 4.5, 56], an: [-74 + b * 4, 34], af: [-40 - b * 4, 60], cw: 112 + b * 6 }); }), 4, true, { rip: 9, freq: 1 });
  add_('land', seq([K(0, { hip: [0.5, STAND_H - 6.5], lean: 17, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], an: [14, 30], af: [-10, 34], head: 'down', cw: 60 }), K(1, { hip: [0, STAND_H - 3], lean: 9, fn: [5.5, ANK, 0], ff: [-5.5, ANK, 0], an: [0, 24], af: [4, 22], head: 'down', cw: -10 }, 'out'), K(2, { cw: 2 })], 4), 3, false, { rip: 2 });
  // crouch: back knee to the stone
  const cr = (b = 0) => ({ hip: [-1, 14.4 + b * 0.25], lean: 9 + b * 0.5, fn: [7.5, ANK, 0], ff: [-8.5, ANK + 1.2, 62], an: [10 + b, 46], af: [30, 40], head: 'down', cw: 18 });
  add_('crouchIn', seq([K(0, { hip: [0, STAND_H - 4], lean: 6, cw: -6 }), K(1, cr(), 'out')], 2), 3, false, { rip: 1 });
  add_('crouch', Array.from({ length: 6 }, (_, i) => P_(cr(Math.sin((i / 6) * Math.PI * 2)))), 10, true, { rip: 1.2 });
  // backdash: thrown backwards on the heels, coat and arms left behind in front
  add_('dash', seq([K(0, { hip: [-1, STAND_H - 3.4], lean: -6, fn: [6, ANK, -10], ff: [-5, ANK, 10], an: [30, 26], af: [44, 20], cw: -20 }), K(1, { hip: [-2.5, STAND_H - 4.6], lean: -16, fn: [9.5, ANK, -24], ff: [-3.5, ANK + 0.5, 6], an: [52, 22], af: [64, 16], cw: -62 }, 'out'), K(2, { hip: [-2, STAND_H - 4.2], lean: -13, fn: [9, ANK, -18], ff: [-4, ANK, 0], an: [46, 24], af: [58, 18], cw: -70 }), K(3, { hip: [-1, STAND_H - 2], lean: -4, fn: [6.5, ANK, 0], ff: [-5, ANK, 0], an: [16, 22], af: [24, 18], cw: -20 })], 5), 4, false, { rip: 4, freq: 2 });
  // hurt and death
  add_('hurt', seq([K(0, { hip: [-1, STAND_H - 1], lean: -16, fn: [5, ANK + 3, 26], ff: [-3, ANK + 2, 30], an: [50, 40], af: [70, 30], head: 'hurt', cw: -40 }), K(1, { hip: [-2, STAND_H - 2], lean: -22, fn: [6, ANK + 4, 30], ff: [-2, ANK + 2.4, 36], an: [64, 34], af: [84, 24], head: 'hurt', cw: -60 })], 3), 5, false, { rip: 3 });
  add_('death', seq([K(0, { hip: [-1, STAND_H - 1], lean: -18, fn: [5, ANK + 2, 20], ff: [-3, ANK + 1, 30], an: [56, 36], af: [76, 28], head: 'hurt', cw: -40 }), K(1, { hip: [-2, 15], lean: -6, fn: [6, ANK, 0], ff: [-9, ANK + 1, 64], an: [20, 30], af: [34, 24], head: 'hurt', cw: 10 }, 'in'), K(2, { hip: [-4, 9.5], lean: -42, fn: [8, ANK, -6], ff: [-6, ANK + 0.4, 74], an: [-30, 30], af: [-10, 24], head: 'hurt', cw: 40 }), K(3, { hip: [-6, 4.6], lean: -84, fn: [14, ANK - 0.6, -8], ff: [12, ANK - 0.4, 0], an: [-70, 20], af: [-80, 14], head: 'hurt', cw: 80 }, 'in')], 9), 6, false, { rip: 1 });
  // attacks
  for (const [cls, a] of Object.entries(ATTACKS)) for (const [st, legs] of Object.entries(STANCES)) {
    const frames = a.keys.map((k) => P_({ ...legs(k, cls), lean: k.lean + (st === 'crouch' ? 6 : 0), hn: k.hn, af: k.af, both: a.both ? [-1.2, -2.4] : undefined, head: 'down', cw: k.cw + (st === 'crouch' ? 14 : st === 'air' ? 40 : 0), w: k.w }));
    A[`${cls}_${st}`] = { frames: coats(frames, false, { rip: 2, lag: 0.7 }), dur: a.dur, loop: false };
  }
  return A;
}

// ---------------------------------------------------------------- weapons
// Each weapon is drawn straight onto the grid at the angle the frame needs, hilt in the fist. Origin = near shoulder.
const ST = P.steel, GD = P.gold;
export const WEAPONS = {
  shortsword: { cls: 'slash', len: 17, draw: (L, h, u, n) => { blade(L, h, u, n, 3, 17, 2.8, ST); guard(L, h, u, n, 2.2, 3.2, GD); pommel(L, h, u, GD); } },
  saber: { cls: 'slash', len: 21, draw: (L, h, u, n) => { blade(L, h, u, n, 3, 21, 2.6, ST, 2.4); guard(L, h, u, n, 2.2, 2.6, ST); pommel(L, h, u, ST); } },
  mace: { cls: 'slash', len: 16, draw: (L, h, u, n) => { rb(L, [add(h, u, -2.5), add(h, u, 12)], [1.8, 1.8], cyl(P.leather.slice(1)), { flat: true }); const c = add(h, u, 14); L.ellipse(c[0], c[1], 3.4 * S, 3.4 * S, (x, y, a, b) => ST[a * 0.5 - b * 0.6 > 0.35 ? 4 : a * 0.5 - b * 0.6 > -0.1 ? 3 : a * 0.5 - b * 0.6 > -0.5 ? 2 : 1]); for (const k of [0, 60, 120, 180, 240, 300]) { const r = (k * Math.PI) / 180, q = add(c, [Math.cos(r) * 4.2 * S, Math.sin(r) * 4.2 * S]); L.px(q[0], q[1], ST[3]); } pommel(L, h, u, GD); } },
  rapier: { cls: 'thrust', len: 25, draw: (L, h, u, n) => { blade(L, h, u, n, 3, 25, 1.5, ST); const c = add(h, u, 2.2); L.ellipse(c[0], c[1], 2.4 * S, 2.4 * S, (x, y, a, b) => GD[a * 0.5 - b * 0.6 > 0.2 ? 4 : a * 0.5 - b * 0.6 > -0.3 ? 3 : 2]); pommel(L, h, u, GD); } },
  claymore: { cls: 'heavy', len: 30, draw: (L, h, u, n) => { rb(L, [add(h, u, -5), add(h, u, 3)], [1.9, 1.9], cyl(P.leather.slice(1)), { flat: true }); blade(L, h, u, n, 3.5, 30, 4.6, ST); guard(L, h, u, n, 3.2, 5.4, ST); pommel(L, add(h, u, -3.4), u, ST); } },
  dagger: { cls: 'stab', len: 10, draw: (L, h, u, n) => { blade(L, h, u, n, 2.6, 10, 2.4, ST); guard(L, h, u, n, 2, 2.2, GD); pommel(L, h, u, GD); } },
};
function blade(L, h, u, n, from, to, w, R, curve = 0) {
  const pts = [], ws = [], N = 6;
  for (let i = 0; i <= N; i++) { const t = i / N, d = lerp(from, to, t); pts.push(add(add(h, u, d), n, -curve * Math.sin(t * Math.PI * 0.9) * (curve ? 1 : 0))); ws.push(t > 0.8 ? lerp(w, 0.9, (t - 0.8) / 0.2) : w); }
  // flat of the blade: bright along the lit edge, a fuller down the middle, dark on the back edge
  rb(L, pts, ws, (s) => R[s < -0.45 ? 4 : s < 0.1 ? 3 : s < 0.55 ? 2 : 1], { flat: true });
}
const guard = (L, h, u, n, at, half, R) => rb(L, [add(add(h, u, at), n, -half), add(add(h, u, at), n, half)], [2, 2], (s, uu) => R[s < 0 ? 3 : 2], { flat: true });
const pommel = (L, h, u, R) => { const q = add(h, u, -2.6); L.px(q[0], q[1], R[3]); const q2 = add(h, u, -1.8); L.px(q2[0], q2[1], R[2]); };
const WF = () => new Frame(208, 172, 86, 96);
const wAxis = (deg) => { const r = (deg * Math.PI) / 180, u = [Math.cos(r) * S, -Math.sin(r) * S]; return { u, n: [u[1], -u[0]] }; };
const fingers = (L, h) => { L.px(h[0], h[1], P.glove[3]); L.px(h[0] + 1, h[1], P.glove[2]); L.px(h[0], h[1] + 1, P.glove[1]); };

function bakeWeapon(atlas, id, meta) {
  const wp = WEAPONS[id], atk = ATTACKS[wp.cls], out = { cls: wp.cls, frames: [], trails: {}, hit: {} };
  const handAt = (k) => { const u = dir(Math.atan2(k.hn[0], k.hn[1]) * 180 / Math.PI), d = Math.min(len(k.hn), UA + FA - 0.01) + 0.9; return [u[0] * d * S, u[1] * d * S]; };
  atk.keys.forEach((k, i) => {
    const F = WF(), { u, n } = wAxis(k.w), h = F.P(handAt(k));
    F.part((L) => { wp.draw(L, h, u, n); fingers(L, h.map(Math.round)); });
    F.finish({ selout: false });
    const key = `w_${id}_${i}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); out.frames.push(key);
    // smear: the path the blade has swept since the previous key, bright at the leading edge and breaking up behind
    if (i >= atk.active[0] && i <= atk.active[1] + (wp.cls === 'thrust' || wp.cls === 'stab' ? 0 : 0)) {
      const T = WF(), prev = atk.keys[i - 1], N = 14, inner = [], outer = [];
      for (let s = 0; s <= N; s++) { const t = s / N, kk = blend(prev, k, t), ax = wAxis(kk.w), hh = T.P(handAt(kk)); outer.push(add(hh, ax.u, wp.len + 1)); inner.push(add(hh, ax.u, wp.len * (wp.cls === 'thrust' || wp.cls === 'stab' ? 0.15 : 0.42))); }
      const poly = [...outer, ...inner.reverse()], tip0 = outer[0], tip1 = outer[N], span = len(sub(tip1, tip0)) || 1;
      if (wp.cls === 'thrust' || wp.cls === 'stab') {
        // a needle of light along the line of the thrust
        const ax = wAxis(k.w), hh = T.P(handAt(k));
        for (let d = wp.len * 0.2; d < wp.len + 5; d += 0.5) { const q = add(hh, ax.u, d), e = d / (wp.len + 5); T.img.px(q[0], q[1] - 1, e > 0.5 ? TR[3] : TR[1]); if (e > 0.7) { T.img.px(q[0], q[1] - 2, TR[1]); T.img.px(q[0], q[1], TR[2]); } }
        for (let j = 0; j < 5; j++) { const d = wp.len * (0.1 + j * 0.16), q = add(add(hh, ax.u, d), ax.n, j % 2 ? 3 : -3); T.img.hline(q[0] - 3, q[0] + 2, q[1], TR[j % 2]); }
      } else {
        T.img.poly(poly, (x, y) => {
          const e = clamp(((x - tip0[0]) * (tip1[0] - tip0[0]) + (y - tip0[1]) * (tip1[1] - tip0[1])) / (span * span)); // 0 = old, 1 = leading
          let near = Infinity; for (const q of outer) near = Math.min(near, Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]));
          const v = e * 0.75 + (near < 1.6 ? 0.5 : near < 3.2 ? 0.2 : 0) - 0.12;
          const th = ((x * 3 + y * 5) % 7) / 7;
          if (v < 0.16 + th * 0.2) return 0;
          return TR[v > 0.92 ? 3 : v > 0.62 ? 2 : v > 0.36 ? 1 : 0];
        });
      }
      const tk = `t_${id}_${i}`; atlas.add(tk, T.img, { ox: T.ox, oy: T.oy }); out.trails[i] = tk;
      const b = T.img.bounds(), b2 = F.img.bounds();
      if (b && b2) { const x0 = Math.min(b.x, b2.x), y0 = Math.min(b.y, b2.y), x1 = Math.max(b.x + b.w, b2.x + b2.w), y1 = Math.max(b.y + b.h, b2.y + b2.h); out.hit[i] = [x0 - T.ox, y0 - T.oy, x1 - x0, y1 - y0]; }
    }
  });
  meta[id] = out;
}
const TR = [C('#5b63c8'), C('#8fb4ee'), C('#cfeeff'), C('#ffffff')];

// ---------------------------------------------------------------- bake
export function bakeHero() {
  const A = buildAnims(), atlas = new Atlas(1024), anims = {}, preview = [], weapons = {};
  for (const [name, an] of Object.entries(A)) {
    anims[name] = { frames: [], dur: an.dur, loop: !!an.loop, sc: [], sh: [] };
    an.frames.forEach((pose, i) => { const F = drawHero(pose), key = `${name}_${i}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); anims[name].frames.push(key); anims[name].sc.push(F.anchors.scarf); anims[name].sh.push(F.anchors.sh.map((v) => Math.round(v))); preview.push({ img: F.img, ox: F.ox, oy: F.oy, name, pose, F }); });
  }
  for (const id of Object.keys(WEAPONS)) bakeWeapon(atlas, id, weapons);
  return { atlas, anims, preview, weapons };
}

if (process.argv[1] && process.argv[1].endsWith('hero.mjs')) {
  const { preview, atlas, weapons, anims } = bakeHero(), built = atlas.build();
  const only = process.argv[2];
  const list = preview.filter((p) => !only || p.name.startsWith(only)).map((p) => {
    // lay the weapon over attack frames for the preview
    const m = /^(slash|thrust|heavy|stab)_/.exec(p.name); if (!m) return p;
    const id = { slash: 'shortsword', thrust: 'rapier', heavy: 'claymore', stab: 'dagger' }[m[1]], i = anims[p.name].frames.indexOf(anims[p.name].frames.find((k, j) => preview.filter((q) => q.name === p.name)[j] === p));
    const img = Img.from(p.img), sh = p.F.anchors.sh.map(Math.round), fr = (k) => { const f = built.frames[k]; return [built.img.crop(f.x, f.y, f.w, f.h), f]; };
    if (weapons[id].trails[i]) { const [im, f] = fr(weapons[id].trails[i]); img.blit(im, p.ox + sh[0] - f.ox, p.oy + sh[1] - f.oy); }
    const [im, f] = fr(weapons[id].frames[i]); img.blit(im, p.ox + sh[0] - f.ox, p.oy + sh[1] - f.oy);
    return { ...p, img };
  });
  sheet(list, { cols: +(process.argv[3] || 8), cell: [120, 108], origin: [50, 98] }).save('/tmp/out/hero_sheet.png', 3);
  console.log('frames', preview.length, 'atlas', built.img.w, built.img.h);
}
