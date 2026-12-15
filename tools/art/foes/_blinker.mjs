// The Blinker (kind `blinker`, atlas foe_magi), repainted on its own rig: the first caster the road brings him to (the
// Weigh House, chainmarket_3). A slight cutpurse-mage of the Chainmarket in a deep violet hood with a long tail, a short
// mantle stitched with runes that glow, a split robe for running, wrapped forearms, a broad leaf of a knife in one hand
// and the light in the other. Two motes of it go round him. He folds himself away into a seam of light and opens out of
// one behind you. Proportions are the hero's (tools/art/hero.mjs) at nine tenths: a lean man a head shorter than Straker.
// Timing, events and blows are the old clips' to the tick (src/foes/magi.js reads them); only drawing and poses are new.
import { HERO, ENV, C, clamp, lerp, bayer, grid, Frame, ribbon, dir, add, sub, len, ikp, blend, LIGHT, unit, perp, dissolve } from './_garrison.mjs';
import { PHOBOS as PH } from '../palette.mjs';
import { dot2, neg, local, frontOf, snapU } from './_rigkit.mjs';

const V = PH.violet, RN = PH.rune, BK = PH.black, LT = PH.leather, WR = PH.rope, SK = HERO.skin, HO = PH.hose, GD = ENV.gold, ST = PH.plate, SM = PH.smear;
const VOID = C('#0e0814');
const L2 = [LIGHT[0], LIGHT[1]];
const px = (L, x, y, c) => L.px(Math.floor(x), Math.floor(y), c);

// ------------------------------------------------------------------------------------------------ the skeleton
// The hero's man at nine tenths: torso 17 -> 15.6, thigh 15 -> 13.8, shin 14.5 -> 13.3, arms 8.5 + 7.5 -> 7.8 + 7.2.
// Pose fields (feet at y = 0, x forward, heights up): hip [x, h], lean, curl, tw (+ the knife shoulder forward), an knife
// arm [upper, bend] (dir() degrees: 0 down, 90 forward, 180 up) or anT [x, h], w the knife's angle, af / afT the casting
// arm, hf its hand ('open' | 'claw' | 'fist'), gl the light in it, fn / ff feet [x, ankle h, pitch], ht the hood's nod,
// mo the motes' turn (0..1), eye 1 flared, ml the hood tail's lag, sk the skirt's, fold 0..1 (the blink), smear.
export const B = { T: 15.6, UA: 7.8, FA: 7.2, TH: 13.8, SH: 13.3, ANK: 3 };
export function solve(p) {
  const hip = [Math.round(p.hip[0]), -Math.round(p.hip[1])], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = perp(u1), f2 = perp(u2), tw = p.tw || 0;
  const mdl = add(hip, u1, B.T / 2), neck = add(mdl, u2, B.T / 2);
  const shN = add(add(neck, u2, -2), f2, -1.2 + tw * 1.4), shF = add(add(neck, u2, -2.3), f2, 1.8 - tw * 0.8);
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], B.UA, B.FA, bend); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), B.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), B.FA) };
  };
  const leg = (root, f) => { const r = ikp(root, [f[0], -f[1] - B.ANK], B.TH, B.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < B.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mdl, u2, u - B.T / 2), f2, v));
  return { hip, mdl, neck, u1, u2, f1, f2, at, shN, shF, armN: arm(shN, p.an || [10, 80], p.anT, p.anB ?? 1), armF: arm(shF, p.af || [20, 60], p.afT, p.afB ?? 1),
    legN: leg(add(hip, f1, 0.6), p.fn || [4, 0, 0]), legF: leg(add(hip, f1, -0.8), p.ff || [-5, 0, 0]) };
}

// ------------------------------------------------------------------------------------------------ cloth and limbs
// a soft limb along a bone: prof(t) -> [front edge, back edge]; tones by pixel distance from the lit and shaded edges,
// broader and fewer than plate (cloth has no glint), R the ramp, i its body step
function limb(L, p0, p1, fr, prof, R, i, o = {}) {
  const u = unit(p0, p1), l = len(sub(p1, p0)), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), litFront = o.lit ?? dot2(n, L2) > -0.2, F = o.far ? 1 : 0;
  local(L, p0, u, n, l + 6, (a, b) => {
    if (a < (o.a0 ?? -0.5) || a > l + (o.a1 ?? 0.5)) return 0; const t = clamp(a / l), [bf, bb] = prof(t, a); if (b > bf || b < bb) return 0;
    const dl = litFront ? bf - b : b - bb, dd = litFront ? b - bb : bf - b;
    const x = o.extra && o.extra(a, b, t, dl, dd, l); if (x !== undefined && x !== null) return x;
    return R[clamp(i - F + (dl < 1.1 ? 1 : dd < 1.2 ? -1 : 0), 0, R.length - 1)];
  });
}
function drawLeg(L, T, lg, far) {
  const F = far ? 1 : 0, hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  limb(L, hip, kn, fr, (t) => [lerp(2.6, 2, t), -lerp(3, 2.2, t) - Math.sin(t * Math.PI) * 0.4], HO, 2, { far, a0: -1 });
  // a soft black boot to the calf, two linen straps wound round it
  limb(L, kn, an, fr, (t) => [lerp(2, 1.5, t), -(lerp(2, 1.6, t) + Math.sin(clamp(t / 0.8) * Math.PI) * 0.9)], BK, 3, { far, a1: 0.8,
    extra: (a, b, t, dl, dd, l) => (t < 0.3 ? null : (Math.abs(((a - b * 0.6) % 4.6) - 2.3) < 0.5 && t < 0.86 ? WR[clamp(2 - F + (dl < 1.2 ? 1 : 0), 0, 4)] : null)) });
  const ft = SHOE[lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat'][F];
  L.blit(ft.im, Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}
// soft shoes, pointed, no heel to speak of; drawn with the ankle at `at` (a raised heel pivots on the ball of the foot)
const SH_G = {
  flat: { at: [1, 1], g: ['.34....', '.2344..', '.234554', '0011122'] },
  tip: { at: [1, 1], g: ['.34...', '.2344.', '.12345', '..0123', '....01'] },
  heel: { at: [1, 1], g: ['.34..4', '.23445', '.2334.', '.011..'] },
};
const lmap = (far) => Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), BK[clamp(i - far, 0, 5)]]));
const SHOE = Object.fromEntries(Object.entries(SH_G).map(([k, v]) => [k, [0, 1].map((far) => ({ im: grid(v.g, lmap(far)), at: v.at }))]));

function drawArm(L, T, a, far, o = {}) {
  const F = far ? 1 : 0, sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd), side = (u) => { const n0 = perp(u); return dot2(n0, L2) >= 0 ? n0 : neg(n0); };
  // the sleeve, loose at the elbow
  limb(L, sh, el, side(unit(sh, el)), (t) => [lerp(1.9, 2.3, t), -lerp(1.9, 2.4, t)], V, 2, { far, a0: -1, a1: 1 });
  // the forearm wound in linen strips to the glove
  limb(L, el, add(hd, uf, -1.4), side(uf), (t) => [lerp(1.7, 1.4, t), -lerp(1.7, 1.4, t)], WR, 2, { far,
    extra: (aa, b, t, dl, dd) => (Math.abs(((aa + b * 0.9) % 2.6) - 1.3) < 0.35 ? WR[clamp(1 - F, 0, 5)] : null) });
  const im = handImg(o.hand || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1]));
}
// gloves, black leather, pixelled by hand: the wrist at the left, the knuckles catching the light at the right
const GL = {
  fist: { r: ['.234.', '23443', '1233.', '.11..'], dr: ['.23..', '2344.', '1234.', '.123.', '..1..'], d: ['.23.', '2344', '1234', '1233', '.12.'] },
  open: { r: ['.2344..', '233443.', '1223.4.', '.1..3..'], dr: ['.23...', '2344..', '12344.', '.12.4.', '..1..3'], d: ['.23.', '2344', '1233', '1.2.3', '1.2.3'] },
  claw: { r: ['.234.4', '2334..', '1223.4', '.1..3.'], dr: ['.23..', '23444', '1233.', '.1.3.', '..2.3'], d: ['.23.', '2343', '1.2.4', '1.2.3', '.1..2'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = GL[shape] || GL.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(5 - +c)));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), BK[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] }; HC.set(key, r); return r;
}

// ------------------------------------------------------------------------------------------------ the torso, mantle and robe
// In its own space: u up the spine from the hip to the neck, v forward. A fitted tunic, the belt and its buckle; the
// short mantle over the shoulders, its hem stitched with runes that hold a little of his light.
const BACK = (u) => (u < 5 ? -3.6 : u < 11 ? lerp(-3.6, -4.6, (u - 5) / 6) : lerp(-4.6, -2.6, (u - 11) / 4.6));
const FRONT = (u) => (u < 5 ? 3.4 : u < 10 ? lerp(3.4, 4.2, (u - 5) / 5) : lerp(4.2, 2.6, (u - 10) / 5.6));
function torsoSpace(g, q) {
  const d0 = sub(q, g.hip); let u = dot2(d0, g.u1), v = dot2(d0, g.f1);
  if (u > B.T / 2) { const d1 = sub(q, g.mdl); u = B.T / 2 + dot2(d1, g.u2); v = dot2(d1, g.f2); }
  return [u, v];
}
function drawTorso(L, T, g, p) {
  const c0 = T(g.mdl), o = T([0, 0]);
  L.fill(Math.floor(c0[0] - 14), Math.floor(c0[1] - 14), Math.ceil(c0[0] + 14), Math.ceil(c0[1] + 14), (x, y) => {
    const [u, v] = torsoSpace(g, [x + 0.5 - o[0], y + 0.5 - o[1]]); if (u < -0.5 || u > B.T + 0.3) return 0;
    const bk = BACK(u), fr = FRONT(u); if (v < bk || v > fr) return 0;
    const df = fr - v, db = v - bk, bl = 4 - v * 0.12;
    if (u > bl - 0.8 && u < bl + 0.8) { if (v > 1 && v < 2.8) return GD[u > bl ? 4 : 2]; return LT[db < 1 ? 1 : 3]; }   // the belt
    if (db < 1) return V[0]; if (df < 1.1) return V[4];
    if (u > 5 && u < 11 && Math.abs(v - 0.4 - (u - 5) * 0.25) < 0.5) return V[1];      // a crease pulled up from the belt
    return V[df < 3.2 ? 3 : db < 2.4 ? 1 : 2];
  });
}
function drawMantle(L, T, g, p) {
  // the mantle: a shallow cone from the throat over the shoulders, longer at the back; the hem flicks back with the hood tail
  const c0 = T(g.neck), o = T([0, 0]), fl = clamp(p.ml || 0, -6, 10) * 0.12;
  L.fill(Math.floor(c0[0] - 14), Math.floor(c0[1] - 6), Math.ceil(c0[0] + 14), Math.ceil(c0[1] + 16), (x, y) => {
    const [u, v] = torsoSpace(g, [x + 0.5 - o[0], y + 0.5 - o[1]]); const d = B.T - u; if (d < -0.6) return 0;
    const hem = v > 0 ? lerp(5.6, 4.4, clamp(v / 5.5)) : lerp(5.6, 7.6 + fl * 2, clamp(-v / 6.5));         // longer at the back
    const half = lerp(2.8, 6.4, clamp(d / 5.5)) , front = half * (v > 0 ? 0.95 : 1.15) + (v < 0 ? fl : 0);
    if (d > hem || Math.abs(v) > front || (v < 0 && v < -front)) return 0;
    const edgeF = front - Math.abs(v);
    if (d > hem - 1.1) return v > 1.2 && v < 3.2 ? RN[v > 2.2 ? 3 : 2] : V[v > 0 ? 4 : 1];   // the turned hem, one rune stitched in it at the front
    if (v > 0 && edgeF < 1.1) return V[5];
    if (v < 0 && edgeF < 1.1) return V[1];
    return V[v > 1.6 ? 4 : v > -1.6 ? 3 : 2];
  });
}
// the robe's skirt: two panels from the belt, split front and back, to below the knee; the hem swings behind the hips
function drawSkirt(L, T, g, p, back) {
  const sw = clamp(p.sk || 0, -6, 8), top = g.at(3.2, back ? -1 : 1.2), u = g.u1, f = g.f1, ln = back ? 17 : 15;
  const hemC = add(add(top, [0, ln]), [-(sw * 0.8) + (back ? -1.6 : 1.2), 0]);
  const w0 = back ? 3.8 : 3.4, w1 = back ? 5.4 : 4.4;
  const pts = [add(top, f, -w0), add(top, f, w0), [hemC[0] + w1 + (back ? 0 : 0.6), Math.min(hemC[1], -2)], [hemC[0] - w1, Math.min(hemC[1] + 0.6, -2)]].map(T);
  L.poly(pts, (x, y) => {
    const t = clamp((y + 0.5 - pts[0][1]) / Math.max(1, pts[3][1] - pts[0][1])), xl = lerp(pts[0][0], pts[3][0], t), xr = lerp(pts[1][0], pts[2][0], t), s = (x + 0.5 - xl) / Math.max(1, xr - xl);
    if (y + 0.5 > pts[3][1] - 1.2) return (Math.floor(x / 2) % 2 === 0 && t > 0.9) ? 0 : back ? V[0] : s > 0.75 ? BK[2] : V[1];   // the ragged hem, the lining at the split
    const fold = (s * 2.4 + t * 0.5 - sw * 0.05) % 1;
    if (back) return V[s > 0.8 ? 2 : fold < 0.2 && t > 0.25 ? 0 : 1];
    if (s > 0.86) return V[4];
    if (t > 0.18 && fold < 0.14) return V[1];
    if (t > 0.18 && fold > 0.14 && fold < 0.28) return V[4];
    return V[s < 0.18 ? 1 : 2];
  });
}

// ------------------------------------------------------------------------------------------------ the hood
// Pixelled by hand: a deep pointed cowl, its brim standing out past the face, the rune on its brow; in its shadow a band
// of face (the near eye catching the light) above a black cloth mask. 0-5 violet, k the hood's dark, n N M the mask, s S
// L skin, w the eye, p its pupil, r R the rune. `at` = the top of the neck; `tp` = where the tail leaves the peak.
const HOOD = { at: [5, 12], tp: [2, 1], g: [
  '....122.....',
  '..11223.....',
  '.1122334....',
  '.12233344...',
  '.122333rR4..',
  '.1223344r45.',
  '.12233kkkk5.',
  '.1223kswpLk.',
  '.1223knnNMk.',
  '.11223knnN4.',
  '.1122334nN..',
  '.01122333...',
  '..011222....'] };
const HPAL = { k: BK[0], n: BK[2], N: BK[3], M: BK[4], s: SK[0], S: SK[1], L: SK[2], w: PH.bone[4], p: BK[0], r: RN[2], R: RN[3] };
const vmap = Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), V[i]]));
const shearH = (h, k) => { const rows = h.g, n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  return { g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: [h.at[0] + sh[n - 1] - lo, h.at[1]], tp: [h.tp[0] + sh[h.tp[1]] - lo, h.tp[1]] }; };
const HOODS = { level: HOOD, nod: shearH(HOOD, 0.25), back: shearH(HOOD, -0.25) };
const HC2 = new Map();
const hoodImg = (k, eye) => { const key = k + eye; if (!HC2.has(key)) HC2.set(key, grid(HOODS[k].g, { ...vmap, ...HPAL, ...(eye ? { w: RN[4], p: RN[3], R: RN[4], r: RN[3] } : {}) })); return HC2.get(key); };
// the hood's tail: a long tapering tube from the peak, falling down the back and whipping behind him
function drawTail(L, T, top, ml) {
  const sw = clamp(ml, -8, 14), pts = [top]; let q = top;
  for (let i = 0; i < 5; i++) { q = add(q, dir(-clamp(14 + i * 7 + sw * (0.6 + i * 0.55), 2, 120)), 2.9); pts.push(q); }
  ribbon(L, pts.map(T), [2.8, 2.6, 2.2, 1.8, 1.4, 1], (s, u) => V[s > 0.4 ? 3 : s < -0.5 ? 1 : 2], {});
  const e = T(pts[pts.length - 1]); px(L, e[0], e[1], RN[2]);   // a stitched tassel of the same thread as the runes
}

// ------------------------------------------------------------------------------------------------ the knife, the light
// a broad leaf of steel: a dark iron cross, a leather grip, a gilt pommel; the blade swells and comes to a point, its
// edge lit toward the light
function drawKnife(L, h, w) {
  const u = snapU(dir(w)), n = perp(u), lit = dot2(n, L2) >= 0 ? 1 : -1;
  for (let t = -2.6; t <= 1; t += 0.5) { const q = add(h, u, t); px(L, q[0], q[1], LT[t > -1 ? 3 : 2]); }
  const pm = add(h, u, -3.2); px(L, pm[0], pm[1], GD[3]);
  for (let s = -2.2; s <= 2.2; s += 0.4) { const q = add(add(h, u, 1.8), n, s); px(L, q[0], q[1], s * lit > 0.5 ? ENV.iron[4] : ENV.iron[3]); }
  const bl = 11;
  for (let t = 0; t <= bl; t += 0.33) {
    const hw = t < 2 ? 0.9 : t < 6 ? 1.4 : lerp(1.4, 0.15, (t - 6) / (bl - 6));
    for (let s = -hw; s <= hw + 0.01; s += 0.33) { const q = add(add(h, u, 2.4 + t), n, s), side = s * lit; px(L, q[0], q[1], side > 0.5 ? ST[6] : side > 0 ? ST[5] : side > -0.6 ? ST[4] : ST[3]); }
  }
}
// a soft glow: a bright core and a dithered halo (glow is where dither belongs)
function glowAt(L, c, r, R) {
  for (let y = -Math.ceil(r); y <= Math.ceil(r); y++) for (let x = -Math.ceil(r); x <= Math.ceil(r); x++) {
    const d = Math.hypot(x + 0.5, y + 0.5) / r; if (d > 1) continue; const X = Math.floor(c[0]) + x, Y = Math.floor(c[1]) + y;
    if (d < 0.3) L.px(X, Y, R[4]); else if (d < 0.55) L.px(X, Y, R[3]); else if (bayer(X, Y) < (1 - d) * 1.6) L.px(X, Y, R[d < 0.8 ? 2 : 1]);
  }
}
// a mote of his light: a bright point and its four arms
function mote(L, c, big) { const x = Math.floor(c[0]), y = Math.floor(c[1]); L.px(x, y, RN[4]); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) L.px(x + dx, y + dy, RN[big ? 3 : 2]); if (big) { L.px(x + 2, y, RN[1]); L.px(x - 2, y, RN[1]); } }
// the thrust's streaks: lines of the knife's light drawn back along the line it went in on, breaking up toward the tail
function drawStreak(L, sk, T) {
  const tip = T(sk.tip), u = unit([0, 0], sk.dir), n = perp(u);
  for (const [off, ln, a0] of [[0, sk.len, 1], [-2, sk.len * 0.7, 3], [2, sk.len * 0.55, 4]]) for (let t = a0; t < ln; t += 1) {
    const q = add(add(tip, u, -t), n, off), k = t / ln; if (k > 0.55 && bayer(Math.floor(q[0]), Math.floor(q[1])) < (k - 0.55) * 2.2) continue;
    px(L, q[0], q[1], k < 0.25 && off === 0 ? SM[3] : k < 0.6 ? SM[2] : SM[1]);
  }
}
// the knife's smear: a short crescent fan behind the point
function drawSmear(L, sm, T) {
  const c = T(sm.c), R0 = Math.max(sm.ra, sm.rb) + 2;
  for (let y = Math.floor(c[1] - R0); y <= Math.ceil(c[1] + R0); y++) for (let x = Math.floor(c[0] - R0); x <= Math.ceil(c[0] + R0); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx); while (an < sm.a0) an += Math.PI * 2;
    const t = (an - sm.a0) / (sm.a1 - sm.a0); if (t < 0 || t > 1) continue;
    const ro = lerp(sm.ra, sm.rb, t), w = lerp(0.6, sm.w, t ** 1.2), d = ro - r; if (d < 0 || d > w) continue;
    const k = t * (1 - (d / Math.max(1, w)) * 0.8), col = d < 1.3 && t > 0.35 ? SM[t > 0.75 ? 3 : 2] : k > 0.6 ? SM[2] : bayer(x, y) < k * 1.5 ? SM[k > 0.3 ? 1 : 0] : 0;
    if (col) L.px(x, y, col);
  }
}

// ------------------------------------------------------------------------------------------------ the figure
export function figure(p, o = {}) {
  const F = new Frame(160, 120, 70, 100), g = solve(p), T = (q) => F.P(q);
  const hq = add(add(g.neck, g.u2, 0.4), [p.hx || 0, -(p.hy || 0)]), hdeg = (p.ht || 0) + 0.45 * (p.lean + (p.curl || 0));
  const hk = p.hood || (hdeg > 9 ? 'nod' : hdeg < -9 ? 'back' : 'level'), H = HOODS[hk];
  const hpx = T(hq), hx = Math.round(hpx[0] - H.at[0]), hy = Math.round(hpx[1] - H.at[1]);
  const mo = p.mo ?? 0, motes = [0, 0.5].map((k) => { const a = (mo + k) * Math.PI * 2; return { q: add(g.at(B.T * 0.62, 0), [Math.cos(a) * 11, Math.sin(a) * 3.2 - 1]), front: Math.sin(a) > 0, big: k === 0 }; });
  const hand = T(g.armN.hand);
  // behind him: the motes on the far side of their round, the hood's tail, the casting arm and the far leg
  if (!p.noMotes) F.part((L) => { for (const m of motes) if (!m.front) mote(L, T(m.q), m.big); });
  F.part((L) => drawTail(L, T, [hx + H.tp[0] + 0.5 - F.ox, hy + H.tp[1] + 0.5 - F.oy], p.ml || 0), { sep: V[0] });
  F.part((L) => drawSkirt(L, T, g, p, true), { sep: V[0] });
  F.part((L) => drawArm(L, T, g.armF, true, { hand: p.hf || 'open' }), { sep: V[0] });
  if (p.gl) F.part((L) => glowAt(L, T(g.armF.hand), p.gl, RN));
  F.part((L) => drawLeg(L, T, g.legF, true), { sep: HO[0] });
  F.part((L) => drawLeg(L, T, g.legN, false), { sep: HO[0] });
  F.part((L) => drawTorso(L, T, g, p), { sep: V[0] });
  F.part((L) => drawSkirt(L, T, g, p, false), { sep: V[0] });
  if (p.kBack) F.part((L) => drawKnife(L, hand, p.w), { sep: ST[1] });
  F.part((L) => drawMantle(L, T, g, p), { sep: V[0] });
  F.part((L) => L.blit(hoodImg(hk, p.eye ? 1 : 0), hx, hy), { sep: V[0] });
  if (!p.kBack && !p.noKnife) F.part((L) => drawKnife(L, hand, p.w), { sep: ST[1] });
  F.part((L) => drawArm(L, T, g.armN, false, { hand: p.hn || 'fist' }), { sep: V[0] });
  if (p.floorKnife) F.part((L) => { const [x, h, w] = p.floorKnife; drawKnife(L, T([x, -h]), w); }, { sep: ST[1] });
  if (p.smear) F.part((L) => drawSmear(L, p.smear, T));
  if (p.streak) F.part((L) => drawStreak(L, p.streak, T));
  if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish();
  if (!p.noMotes) { const L = F.layer(); for (const m of motes) if (m.front) mote(L, T(m.q), m.big); F.img.blit(L, 0, 0); }
  if (p.fold) foldAway(F, T(g.at(B.T * 0.5, 0)), p.fold);
  if (o.dissolve || p.dissolve) dissolve(F.img, o.dissolve || p.dissolve, 7);
  F.g = g;
  return F;
}
// the fold of light: the body is closed away from both sides into a seam at its middle, the edges of the closing lit
// violet; past 0.8 only the seam is left, and it shrinks from its ends to a point
function foldAway(F, c, k) {
  const img = F.img, cx = Math.round(c[0]), b = img.bounds(); if (!b) return;
  const H0 = Math.max(cx - b.x, b.x + b.w - cx), top = b.y, bot = b.y + b.h, shrink = k > 0.8 ? (k - 0.8) / 0.2 : 0, cy = Math.round(c[1]);
  const y0 = Math.round(lerp(top, cy, shrink)), y1 = Math.round(lerp(bot, cy, shrink));
  const halfAt = (y) => Math.max(0, (1 - k / 0.8) * H0 * (0.82 + 0.18 * Math.sin(y * 0.45 + k * 6)));   // the lips ripple
  const src = Img2(img);
  for (let y = 0; y < img.h; y++) { const hw = halfAt(y); for (let x = 0; x < img.w; x++) {
    const c0 = src[y * img.w + x]; if (!(c0 >>> 24)) continue; const dx = Math.abs(x + 0.5 - cx);
    if (dx > hw + 0.5 || y < y0 || y > y1) { img.px(x, y, 0); continue; }
    if (hw > 1 && dx > hw - 1.5) { img.px(x, y, RN[dx > hw - 0.5 ? 4 : 3]); continue; }                       // the lit lips of the fold
    if (k > 0.55) { const lum = (c0 & 255) * 0.3 + ((c0 >> 8) & 255) * 0.59 + ((c0 >> 16) & 255) * 0.11; img.px(x, y, lum > 120 ? RN[3] : lum > 60 ? RN[2] : V[3]); }
  } }
  if (k > 0.8 || halfAt(cy) < 2) for (let y = y0; y <= y1; y++) { img.px(cx - 1, y, RN[3]); img.px(cx, y, RN[4]); for (const d of [-3, -2, 1, 2]) if (bayer(cx + d, y) < 0.45 - Math.abs(d + 0.5) * 0.1) img.px(cx + d, y, RN[1]); }   // the seam and its glow
}
const Img2 = (img) => Uint32Array.from(img.d);

// ------------------------------------------------------------------------------------------------ the clips
// He stands on the balls of his feet, low and forward, the knife low in front and the light in the other hand; he does
// not stand still, he shifts. The old clips' timing and events are kept to the tick.
export const STAND = { hip: [0, 27], lean: 12, curl: 4, an: [0, 62], w: 104, af: [78, 92], hf: 'open', gl: 2.4, fn: [5, 0, 0], ff: [-6, 0, 10], ml: 2 };
const P = (o) => ({ ...STAND, ...o });
const tipOf = (p) => { const g = solve(p); return add(g.armN.hand, snapU(dir(p.w)), 13); };
const smearOf = (a, b, w = 5, from = 0.3) => {
  const c = solve(b).shN, ta = tipOf(a), tb = tipOf(b), ra = len(sub(ta, c)), rb = len(sub(tb, c));
  const s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]); while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: lerp(s0, a1, from), a1, ra: lerp(ra, rb, from), rb, w };
};
// springs for the hood's tail and the skirt, driven tick by tick by the head and hip
function secondary(frames, loop) {
  const ticks = [], n = frames.length;
  frames.forEach(([dur, p], i) => { const g = solve(p); for (let t = 0; t < dur; t++) ticks.push({ i, neck: g.neck, hip: g.hip }); });
  const run = (key, K, C, gx, gy) => { let th = 0, v = 0; const out = new Array(n).fill(0), cnt = new Array(n).fill(0), cyc = loop ? 3 : 1;
    for (let c = 0; c < cyc; c++) for (let k = 0; k < ticks.length; k++) { const a = ticks[k][key], pv = ticks[(k + ticks.length - 1) % ticks.length][key], first = k === 0 && !loop;
      v += (first ? 0 : a[0] - pv[0]) * gx + (first ? 0 : a[1] - pv[1]) * gy; v += -K * th - C * v; th += v; if (c === cyc - 1) { out[ticks[k].i] += th; cnt[ticks[k].i]++; } }
    return out.map((s, i) => s / Math.max(1, cnt[i])); };
  const ml = run('neck', 0.09, 0.2, 1.4, 1), sk = run('hip', 0.1, 0.2, 1.6, 0.8);
  frames.forEach(([, p], i) => { if (p.ml === undefined) p.ml = +(2 + ml[i]).toFixed(2); if (p.sk === undefined) p.sk = +sk[i].toFixed(2); });
  return frames;
}
export function anims() {
  // idle: never still. The weight rocks onto the back foot and up onto its ball, the knife hand turns, the light in the
  // other hand breathes, the motes go round
  const idle = { loop: true, frames: [
    [8, P({ mo: 0 })],
    [6, P({ lean: 13, w: 100, mo: 0.25, gl: 2.8, ff: [-6, 1, 18] })],
    [8, P({ hip: [0, 26], w: 108, mo: 0.5, gl: 3.2 })],
    [6, P({ w: 104, mo: 0.75, gl: 2.6 })],
  ] };
  // walk: a low prowl on the balls of the feet, each foot down five frames of eight; the body travels 3.25 px a frame
  // (the clip's pace), the planted foot goes back as much, and the hood's tail and the robe trail behind
  const PL = 5, A = 3.25, X0 = 6.5, bob = [0, -1, 0, 1, 0, -1, 0, 1];
  const foot = (k) => { k = ((k % 8) + 8) % 8; if (k < PL) return k === PL - 1 ? [X0 - A * k, 1, 16] : [X0 - A * k, 0, 0]; const t = (k - (PL - 1)) / (8 - PL + 1); return [lerp(X0 - A * (PL - 1), X0, t), [2, 3.5, 2][k - PL], [20, 0, -12][k - PL]]; };
  const walk = { loop: true, speed: 0.8125, frames: Array.from({ length: 8 }, (_, k) => [4, P({ hip: [0, 27 + bob[k]], lean: 16, fn: foot(k), ff: foot(k + 4), mo: k / 8, gl: 2.4 + (k & 1) * 0.4, w: 104 - bob[(k + 7) % 8] * 4 })]) };
  // out: the tell (the light leaps up in his raised hand and in his eyes, he draws the knife in), then the fold of light
  // closes him away into a seam, and the seam to nothing
  const coil = P({ hip: [0, 28], lean: 2, curl: 0, an: [-10, 150], w: 170, af: [150, 20], gl: 4.6, eye: 1, ff: [-5, 0, 0], fn: [4, 0, 0], mo: 0.1 });
  const out = { loop: false, frames: [
    [4, coil, { tell: 1 }],
    [3, { ...coil, af: [160, 10], gl: 5.5, mo: 0.35, fold: 0.45 }],
    [3, { ...coil, af: [165, 5], gl: 4, mo: 0.6, fold: 0.8 }],
    [3, { ...coil, mo: 0.85, fold: 0.95, gl: 0 }],
  ] };
  // in: a seam opens in the air and he unfolds out of it, landing low with the knife drawn back to strike
  const land = P({ hip: [-1, 24], lean: 20, curl: 6, an: [-50, 100], w: 100, af: [70, 50], gl: 3, fn: [6, 0, 0], ff: [-8, 1, 16], mo: 0.5 });
  const inn = { loop: false, frames: [
    [3, { ...land, fold: 0.95, gl: 0 }], [3, { ...land, fold: 0.7, mo: 0.6 }], [3, { ...land, fold: 0.35, mo: 0.7 }], [4, { ...land, hip: [-1, 25], mo: 0.8 }],
  ] };
  // attack: the knife drawn back past the hip as the other hand points the way; coiled on the back foot (the tell: his
  // eyes flare); then he springs, the front foot reaching, and the whole length of him goes in behind the point; held;
  // pulled back; and a step back onto guard
  const a0 = P({ hip: [-2, 26], lean: 8, an: [-40, 96], w: 96, af: [76, 20], gl: 3, fn: [5, 0, 0], ff: [-7, 0, 0], mo: 0.1 });
  const a1 = P({ hip: [-3, 24], lean: 4, curl: -2, tw: -0.6, an: [-62, 104], w: 84, af: [82, 12], gl: 3.6, eye: 1, fn: [5, 0, 0], ff: [-8, 1, 16], mo: 0.2 });
  const a2 = P({ hip: [4, 24], lean: 22, curl: 4, tw: 0.6, an: [60, 24], w: 94, af: [10, 40], gl: 2, fn: [12, 2, -8], ff: [-8, 1, 20], mo: 0.35 });
  const a3 = P({ hip: [9, 22], lean: 28, curl: 6, tw: 1, an: [86, 2], w: 94, af: [-60, 30], gl: 1.6, fn: [18, 0, 0], ff: [-7, 1, 26], mo: 0.45 });
  const a4 = P({ hip: [10, 21], lean: 30, curl: 6, tw: 1, an: [88, 2], w: 94, af: [-70, 30], gl: 1.4, fn: [18, 0, 0], ff: [-7, 1, 26], mo: 0.55 });
  const a5 = P({ hip: [5, 24], lean: 16, an: [40, 50], w: 100, af: [40, 80], gl: 2, fn: [14, 1, -6], ff: [-7, 0, 0], mo: 0.7 });
  const a6 = P({ hip: [1, 26], lean: 13, fn: [7, 1, -6], mo: 0.85 });
  const attack = { loop: false, frames: [
    [5, a0], [6, a1, { tell: 1 }], [2, { ...a2, streak: { tip: tipOf(a2), dir: [1, 0.02], len: 16 } }], [3, { ...a3, streak: { tip: add(tipOf(a3), [-3, 0]), dir: [1, 0.02], len: 10 } }, { hit: [31, -32, 17, 8] }], [6, a4, { hit: [31, -32, 17, 8] }], [5, a5], [6, a6],
  ] };
  // hurt: snapped back, the hood thrown up, the knife hand flung wide, the front foot torn off the floor; then he
  // catches himself in a crouch
  const h0 = P({ hip: [-3, 27], lean: -10, curl: -8, ht: -10, an: [-60, 40], w: 210, af: [-30, 70], gl: 1, fn: [6, 2, -16], ff: [-6, 0, 0], mo: 0.3 });
  const hurt = { loop: false, frames: [[4, h0], [8, P({ hip: [-2, 25], lean: 6, an: [10, 60], w: 110, fn: [3, 0, 0], ff: [-7, 1, 16], mo: 0.45 })]] };
  // death: thrown back, the knife slips from his hand, his knees go, he folds over and falls on his face; the light goes
  // out of the hand, the motes fail, and what is left of him comes undone into the light
  const d0 = { ...h0, lean: -14, curl: -10, ht: -14, mo: 0.4 };
  const d1 = P({ hip: [-4, 25], lean: -4, curl: 0, an: [-10, 30], hn: 'open', noKnife: 1, floorKnife: [6, 9, 150], af: [-20, 40], gl: 0.8, fn: [3, 0, 0], ff: [-9, 0, 0], mo: 0.5 });
  const kneel = { an: [10, 20], hn: 'open', noKnife: 1, floorKnife: [10, 1, 90], af: [20, 20], gl: 0, eye: 0 };
  const d2 = P({ ...kneel, hip: [-2, 18], lean: 20, curl: 10, fn: [7, 0, 0], ff: [-9, 2, 60], ht: 10, mo: 0.6 });
  const d3 = P({ ...kneel, hip: [-1, 13], lean: 46, curl: 14, an: [40, 10], fn: [6, 0, 0], ff: [-10, 2, 70], ht: 14, mo: 0.7 });
  const lie = P({ ...kneel, hip: [-2, 5], lean: 82, curl: 4, an: [90, 0], af: [80, 10], fn: [-18, 1, 80], ff: [-20, 0.5, 80], ht: 4, noMotes: 1 });
  const death = { loop: false, frames: [
    [5, d0], [6, d1], [7, d2], [5, d3], [3, { ...lie, hip: [-2, 7], lean: 74 }], [18, lie],
    [5, { ...lie, dissolve: 0.3 }], [5, { ...lie, dissolve: 0.55 }], [5, { ...lie, dissolve: 0.8 }],
  ] };
  const A0 = { idle, walk, out, in: inn, attack, hurt, death };
  for (const a of Object.values(A0)) secondary(a.frames, a.loop);
  return A0;
}
// for the magi family's baker (tools/art/foes/_phobos.mjs bakeFamily): the kind with its own painter
export const kind = () => ({ look: { b: null }, paint: (look, pose) => figure(pose), anims: anims() });

// ------------------------------------------------------------------------------------------------ a quick look
export async function previewRows(which) {
  const A0 = anims();
  if (which === 'stand') return [[figure(STAND)]];
  if (which.includes(':')) { const [n, idx] = which.split(':'); return [idx.split(',').map((i) => { const [, p] = A0[n].frames[+i]; return figure(p); })]; }
  const names = which === 'all' ? Object.keys(A0) : which.split(',');
  return names.filter((n) => A0[n].frames.length).map((n) => A0[n].frames.map(([, p]) => figure(p)));
}
