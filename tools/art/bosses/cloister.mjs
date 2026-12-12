// The Marble Warden: the boss of the Marble Cloister (src/bosses/cloister.js), atlas boss_cloister.
// The knight-saint carved for the cloister garth: two and a half times Straker's height in white marble, a mantle from
// the shoulders, a long carved surcoat, the beard and curls of a saint, eyes shut in prayer, a gilded nimbus behind the
// head and a marble greatsword with a gilded guard held point-down before him. He stands on his plinth until the
// portcullis falls. At half his life the stone cracks open along gold veins of something like ichor, and his eyes open:
// every animation exists twice, whole (name) and cracked (name + '2').
// Every frame is posed on a skeleton and rasterised part by part (tools/art/rig.mjs), lit from the one light.
import { Img, C, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1 } from '../palette.mjs';
import { tone, lit, unit, P, axes, lump, smear, clipRow, bakeAnims, addStill, angled, contact, INK } from './_kit1.mjs';

const MB = E.marble, GD = E.gold, IC = B1.ichor;
const D = { T: 40, UA: 24, FA: 23, TH: 31, SH: 30, ANK: 5, GRIP: 16, BLADE: 84 };
const marble = (bias = 0) => (s, u, x, y, nx, ny) => tone(MB, lit(s, nx, ny) * 0.9 + 0.08 + bias);
const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- skeleton
// pose: hip, lean, curl, nod, fn / ff feet, sw = the sword { b: the pommel [x, y], a: rig angle pommel -> point } held in
// both hands (hn, hf: how far up the grip each hand is), or hN / hF free hands; halo (false: he has thrown it), cr (cracked)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -5), f2, 3), shF = add(add(neck, u2, -5), f2, -4);
  const sw = p.sw, along = (d) => add(sw.b, dir(sw.a), d);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, dir(headA), 3);
  const armN = arm(shN, p.hN || along(sw.hn ?? 11)), armF = arm(shF, p.hF || along(sw.hf ?? 5));
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -3), p.ff), sw };
}

// ---------------------------------------------------------------- the gold in the cracks (cracked frames only)
// lines in a part's own frame, drawn only over the part itself: a seam of ichor with a dark lip on its shadow side
function veins(L, A, lines) {
  for (const pts of lines) for (let i = 0; i + 1 < pts.length; i++) {
    const a = A.at(pts[i][0], pts[i][1]), b = A.at(pts[i + 1][0], pts[i + 1][1]), n = Math.max(1, Math.ceil(len(sub(b, a))));
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (!L.a(x, y)) continue; L.px(x, y, IC[i % 2 ? 3 : 4]); if (L.a(x, y + 1)) L.px(x, y + 1, IC[1]); }
  }
}

// ---------------------------------------------------------------- parts
function foot(L, ankle, pitch, far) {
  const A = axes(ankle, 90 + pitch), b = far ? -0.2 : 0;
  A.poly(L, [[-4, -3], [-4.6, 4], [6, 5], [12.5, 4.6], [13, 2], [7, 0], [3, -3.5]], (s, t) => tone(MB, 0.62 + b - t * 0.04 - (t > 3.5 ? 0.25 : 0)));
  for (const s of [0, 5]) A.line(L, s, -2.5, s + 3, 3.6, MB[3]);   // the sandal's straps
}
function limbCloth(L, a, b, w0, w1, bias) { ribbon(L, [a, b], [w0, w1], (s, u, x, y, nx, ny) => tone(MB, lit(s, nx, ny) * 0.9 + 0.06 + bias + (Math.abs(((u * 0.5) % 4) - 2) < 0.5 ? -0.12 : 0))); }
function leg(L, g, far, cr) {
  const b = far ? -0.22 : 0;
  limbCloth(L, g.root, g.knee, 16, 13, b); limbCloth(L, g.knee, g.ankle, 12.5, 9, b - 0.04);
  foot(L, g.ankle, g.pitch, far);
  if (cr && !far) veins(L, axes(g.knee, 0), [[[-14, -2], [-6, 2], [2, -1], [10, 2]]]);
}
function hand(L, el, q, far) {
  const u = unit(el, q), n = [-u[1], u[0]], c = add(q, u, 1.4), b = far ? -0.2 : 0;
  L.ellipse(c[0], c[1], 4.2, 4.2, lump(MB, c[0], c[1], 4.2, 4.2, b + 0.06));
  for (let i = -1; i <= 2; i++) P(L, add(add(c, u, 3), n, i * 1.5), MB[i < 1 ? 6 + b * 5 : 4]);
}
function arm(L, a, far, cr) {
  const b = far ? -0.26 : -0.02;
  // a loose sleeve to the elbow, the bare forearm
  ribbon(L, [a.sh, a.el], [15, 13], (s, u, x, y, nx, ny) => tone(MB, lit(s, nx, ny) * 0.9 + 0.06 + b + (Math.abs(s) > 0.8 ? -0.2 : 0)));
  ribbon(L, [a.el, a.hand], [9.6, 7.4], marble(b - 0.02));
  hand(L, a.el, a.hand, far);
  if (cr) veins(L, axes(a.el, (Math.atan2(a.hand[0] - a.el[0], a.hand[1] - a.el[1]) * 180) / Math.PI), [[[-6, -3], [2, 1], [9, -1], [16, 1.5]]]);
}
// the long surcoat from the waist to the shin, parting round the knees, carved in deep folds
function skirt(L, g, p, cr) {
  const top = g.at(1), kn = g.legN.knee, kf = g.legF.knee, mid = [(kn[0] + kf[0]) / 2, Math.max(kn[1], kf[1]) + 2], low = [(g.legN.ankle[0] + g.legF.ankle[0]) / 2, Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 12];
  const w = clamp(Math.abs(kn[0] - kf[0]) + 18, 22, 38), w2 = clamp(Math.abs(g.legN.ankle[0] - g.legF.ankle[0]) + 14, 20, 46);
  ribbon(L, [top, mid, low], [26, w, w2], (s, u, x, y, nx, ny) => tone(MB, lit(s, nx, ny) * 0.85 + 0.08 + Math.sin(s * 2.2 * Math.PI + u * 0.03) * 0.16), { flat: true });
  if (cr) veins(L, axes(top, 0), [[[4, -6], [16, -2], [26, -7], [40, -3]], [[10, 8], [22, 4], [34, 9]]]);
}
// the mantle: from the shoulders down the back to the calf
function mantle(L, g, p) {
  const top = g.at(D.T - 3, -6), mid = add(g.at(4, -14), [-(p.sway || 0), 0]), low = add(mid, [-4 - (p.sway || 0) * 2, 44]);
  ribbon(L, [top, mid, low], [16, 20, 22], (s, u, x, y, nx, ny) => tone(MB, lit(s, nx, ny) * 0.7 - 0.06 + Math.sin(s * 1.8 * Math.PI + u * 0.05) * 0.12), { flat: true });
}
function torso(L, g, p, cr) {
  const us = [-1, D.T * 0.35, D.T * 0.7, D.T + 1], ws = [26, 25, 30, 22];
  ribbon(L, us.map((u) => g.at(u)), ws, (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) * 0.9 + 0.08; if (u < 4 && u > 1) return GD[s > 0.3 ? 3 : 2]; return tone(MB, v); });
  // the cross carved on the breast
  const c = g.at(D.T * 0.62, 6); L.line(c[0], c[1] - 6, c[0], c[1] + 5, MB[3]); L.line(c[0] - 3, c[1] - 2, c[0] + 3, c[1] - 2, MB[3]);
  // the mantle's clasp at the shoulder
  const k = g.at(D.T - 2, 4); L.ellipse(k[0], k[1], 2.6, 2.6, (x, y) => GD[x + 0.5 < k[0] ? 2 : 4]);
  if (cr) veins(L, axes(g.at(0), 180), [[[2, -8], [12, -2], [20, -6], [30, 0], [38, -3]], [[16, 6], [26, 2], [34, 7]]]);
}
// the head: a saint's: beard and curls, a straight nose, eyes shut (open and burning when cracked)
function head(L, q, a, p) {
  const A = axes(q, a, 1.2), cr = p.cr, ctr = A.at(10, 1.5);
  const sk = (x, y) => lump(MB, ctr[0], ctr[1], 11, 11, 0.12)(x, y);
  A.poly(L, [[2, -7], [8, -9.5], [15, -8.5], [19, -5], [20.5, 1], [19, 6.5], [15, 8.4], [11, 9.6], [8, 9], [5.5, 10.4], [1, 10], [-2, 7], [-3, 2], [-1, -4]], (s, t, x, y) => {
    if (t > 8.5 && s > 8.5 && s < 11.5) return MB[7];                                     // the nose, catching the light
    if (s < 5.5 && t > -3) return tone(MB, 0.55 + Math.sin(t * 1.4) * 0.15);              // the beard, in locks
    if (t < -2 && s > 4) return tone(MB, 0.5 + Math.sin(s * 1.2 + t) * 0.18);             // the curls
    return sk(x, y);
  });
  // the eye: shut (a carved line), or open on gold
  const e = A.at(11, 6.2), ex = Math.round(e[0]), ey = Math.round(e[1]);
  if (cr) { L.rect(ex - 1, ey, 3, 1, IC[4]); L.px(ex, ey, IC[4]); L.px(ex - 1, ey + 1, IC[2]); } else { L.hline(ex - 1, ex + 1, ey, MB[3]); }
  A.line(L, 12.5, 4.5, 12.5, 8, MB[6]);   // the brow
  for (const s of [1.5, 3.5]) A.line(L, s, 4, s, 8.4, MB[3]);   // the beard's carving
  if (cr) veins(L, A, [[[16, -6], [12, -1], [14, 3], [9, 7]]]);
}
function nimbus(L, q, a) {
  const c = axes(q, a, 1.2).at(9, -3), R = 17;
  L.ellipse(c[0], c[1], R, R, (x, y, u, v) => { const r = Math.hypot(u, v); if (r < 0.8) return 0; return tone(GD, 0.55 - u * 0.2 - v * 0.25 + (r > 0.93 ? -0.15 : 0.1)); });
  for (let i = 0; i < 8; i++) { const an = (i / 8) * Math.PI * 2, x = Math.round(c[0] + Math.cos(an) * R * 0.9), y = Math.round(c[1] + Math.sin(an) * R * 0.9); L.px(x, y, GD[5]); }
}
// the greatsword: a pommel disc, a leather-bound grip, a gilded cross, a marble blade with a fuller
function sword(L, sw, o = {}) {
  const A = axes(sw.b, sw.a), G0 = D.GRIP, BL = D.BLADE;
  A.poly(L, [[-3, -3.4], [0, -3.8], [1, 0], [0, 3.8], [-3, 3.4]], (s, t) => GD[t < 0 ? 4 : 2]);
  ribbon(L, [A.at(0), A.at(G0)], [4, 4], (s, u) => (u % 3 < 1 ? MB[2] : MB[s > 0 ? 4 : 3]), { flat: true });
  A.poly(L, [[G0, -12], [G0 + 3, -12.5], [G0 + 3, 12.5], [G0, 12]], (s, t) => GD[s > G0 + 1.5 ? 3 : 2]);
  P(L, A.at(G0 + 1.5, -12.5), GD[5]); P(L, A.at(G0 + 1.5, 12.5), GD[1]);
  A.poly(L, [[G0 + 3, -5.4], [G0 + BL - 14, -5], [G0 + BL, 0], [G0 + BL - 14, 5], [G0 + 3, 5.4]], (s, t) => {
    if (Math.abs(t) < 0.9 && s < G0 + BL - 18) return MB[3];                              // the fuller
    const v = 0.62 - t * 0.06 * Math.sign(A.n[0] + 0.01) + (Math.abs(t) > 3.6 ? 0.14 : 0); return tone(MB, v);
  });
  if (o.cr) veins(L, A, [[[G0 + 14, 3], [G0 + 30, -2], [G0 + 44, 2.5]]]);
}

// ---------------------------------------------------------------- the whole figure
export function drawWarden(p) {
  const Fr = new Frame(300, 250, 150, 214), g = solve(p), T = (q) => Fr.P(q), sep = MB[1], cr = !!p.cr;
  const TG = { ...g, at: (u, v) => T(g.at(u, v)), legN: { knee: T(g.legN.knee), ankle: T(g.legN.ankle) }, legF: { knee: T(g.legF.knee), ankle: T(g.legF.ankle) } };
  const A2 = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), L2 = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const swd = { b: T(g.sw.b), a: g.sw.a };
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || [1, 3, 6, 8]));
  if (p.halo !== false) Fr.part((L) => nimbus(L, T(g.hq), g.headA), { sep: INK });
  Fr.part((L) => mantle(L, TG, p), { sep });
  if (p.swBack) Fr.part((L) => sword(L, swd, { cr }), { sep: INK });
  Fr.part((L) => arm(L, A2(g.armF), true, cr), { sep });
  Fr.part((L) => leg(L, L2(g.legF), true, cr), { sep });
  Fr.part((L) => leg(L, L2(g.legN), false, cr), { sep, sepAll: true });
  Fr.part((L) => skirt(L, TG, p, cr), { sep });
  Fr.part((L) => torso(L, TG, p, cr), { sep, sepAll: true });
  Fr.part((L) => { ribbon(L, [T(add(g.neck, g.u2, -2)), T(g.hq)], [8, 7], marble(-0.05)); head(L, T(g.hq), g.headA, p); }, { sep, sepAll: true });
  if (!p.swBack) Fr.part((L) => sword(L, swd, { cr }), { sep: INK });
  Fr.part((L) => arm(L, A2(g.armN), false, cr), { sep, sepAll: true });
  if (p.smear) Fr.part((L) => smear(L, p.smear.map(T), p.smearW || [1, 3, 6, 8]));
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  Fr.finish();
  const tip = add(g.sw.b, dir(g.sw.a), D.GRIP + D.BLADE), guard = add(g.sw.b, dir(g.sw.a), D.GRIP + 2);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { tip, guard, hand: g.armN.hand, head: g.hq, hip: g.hip, halo: axes(g.hq, g.headA, 1.2).at(9, -3) } };
}

// ---------------------------------------------------------------- stills: the plinth, the shards, the nimbus thrown, the rubble
function plinth(broken) {
  const img = new Img(76, 34), base = 33;
  img.fill(0, 0, 75, 33, (x, y) => { const top = y < 6, cap = y < 9 || y > 27; const inset = cap ? 0 : 5; if (x < inset || x > 75 - inset) return 0;
    if (broken && y < 14 && (x * 7 + y * 3) % 11 < (14 - y) * 0.6) return 0; return tone(MB, (top ? 0.8 : cap ? 0.62 : 0.5) - (x - 38) * 0.004 + (y === 9 || y === 27 ? -0.2 : 0)); });
  for (const x of [20, 38, 56]) for (let y = 11; y < 26; y++) img.px(x, y, MB[2]);
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}
function shard(k) {   // a burst of marble splinters out of the floor; k = 0 rising .. 2 falling back
  const img = new Img(28, 30), base = 29, hs = [[10, 6, 14], [18, 24, 20], [12, 14, 8]][k];
  for (const [x0, h, lean] of [[6, hs[0], -2], [13, hs[1], 1], [20, hs[2], 3]]) img.poly([[x0 - 3, base], [x0 + lean, base - h], [x0 + 3, base]], (x, y) => tone(MB, 0.75 - (x - x0) * 0.08 - (base - y) * 0.004));
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}
function haloRing(L, a, c, i) {   // the nimbus in flight, turning about its upright: as wide as the turn shows it
  const w = [17, 12, 4, 12][i], R = 17;
  L.ellipse(c[0], c[1], Math.max(2.2, w), R, (x, y, u, v) => { const r = Math.hypot(u, v); if (w > 6 && r < 0.78) return 0; return tone(GD, 0.6 - u * 0.25 - v * 0.2 + (r > 0.92 ? -0.15 : 0.08)); });
  void a;
}
function block(L, a, c) {   // a voussoir out of the arcade, tumbling
  const A = axes(c, a);
  A.poly(L, [[-9, -6], [9, -7.5], [10, 6], [-8, 7]], (s, t, x, y) => tone(MB, 0.62 - (x + 0.5 - c[0]) * 0.03 - (y + 0.5 - c[1]) * 0.04));
  A.line(L, -8, 2, 9, 1, MB[3]);
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -60], lean: 4, curl: 3, nod: 4, fn: [9, 0, 0], ff: [-9, 0, 0], sway: 0 };
// the sword carried point-down before him, both hands on the grip
const LOW = (dx = 0, dy = 0) => ({ b: [22 + dx, -66 + dy], a: 48, hn: 12, hf: 4 });   // the point resting on the floor before him
const pose = (o) => ({ ...BASE, sw: LOW(), ...o });
export function anims(cr) {
  const A = {}, c = (o) => ({ ...o, cr: cr ? 1 : 0 });
  const P0 = (o) => c(pose(o));
  // ---- the statue on its plinth: hands on the pommel, the point on the ground, head bowed
  const prayer = P0({ hip: [0, -60], lean: 0, curl: 6, nod: 22, fn: [6, 0, 0], ff: [-6, 0, 0], sw: { b: [22, -98], a: 2, hn: 2, hf: 0.5 } });
  if (!cr) {
    A.statue = { loop: true, frames: [f(60, prayer)] };
    A.wake = { loop: false, frames: [f(24, prayer), f(16, { ...prayer, nod: 6, curl: 2 }), f(14, P0({ nod: -6, sw: { b: [22, -90], a: 20, hn: 4, hf: 1 } })), f(16, P0({}))] };
  }
  A.idle = { loop: true, frames: [f(18, P0({})), f(16, P0({ hip: [0, -59.6], sway: 1, nod: 6 })), f(18, P0({ hip: [0, -59.2], sway: 2, nod: 7, sw: LOW(0, 0.8) })), f(16, P0({ hip: [0, -59.6], sway: 1, nod: 5 }))] };
  const FT = [[16, 0, -8, -14, 0, 12], [8, 0, 0, -7, -6, 8], [0, 0, 0, 4, -9, -4], [-8, 0, 6, 12, -4, -8], [-16, 0, 12, 16, 0, -8], [-7, -6, 8, 8, 0, 0], [4, -9, -4, 0, 0, 0], [12, -4, -8, -8, 0, 6]];
  const BOB = [-58, -60.5, -61.5, -60, -58, -60.5, -61.5, -60];
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: FT.map((q, i) => f(10, P0({ hip: [1, BOB[i]], lean: 6, fn: [q[0], q[1], q[2]], ff: [q[3], q[4], q[5]], sway: [2, 1, -1, -2, -2, -1, 1, 2][i], sw: LOW(0, BOB[i] + 60) }))) };
  // ---- the cleave: the sword raised high over the right shoulder, held, and brought down into the floor ahead
  const up1 = P0({ hip: [-2, -61], lean: 0, curl: -4, nod: -4, sw: { b: [10, -116], a: 200, hn: 12, hf: 4 }, ff: [-14, 0, 0], fn: [12, 0, 0] });
  const up2 = P0({ hip: [-4, -61], lean: -8, curl: -8, nod: -10, sw: { b: [0, -122], a: 232, hn: 12, hf: 4 }, ff: [-16, 0, 0], fn: [12, 0, 0] });
  const dn = P0({ hip: [6, -54], lean: 26, curl: 14, nod: 6, sw: { b: [36, -96], a: 120, hn: 12, hf: 4 }, fn: [26, 0, -8], ff: [-16, 0, 14], smear: [[-36, -190], [50, -196], [118, -110]] });
  const hit = P0({ hip: [10, -46], lean: 40, curl: 16, nod: 10, sw: { b: [40, -54], a: 60, hn: 12, hf: 4 }, fn: [30, 0, -10], ff: [-18, 0, 22], sway: -2, smear: [[110, -140], [128, -60], [128, -4]] });
  const stuck = P0({ hip: [10, -45], lean: 42, curl: 16, nod: 14, sw: { b: [40, -52], a: 60, hn: 12, hf: 4 }, fn: [30, 0, -10], ff: [-18, 0, 22], sway: -1 });
  A.cleaveUp = { loop: false, frames: [f(10, up1), f(12, up2)] };
  A.cleaveHold = { loop: true, frames: [f(5, up2), f(5, { ...up2, hip: [-4.6, -61] })] };
  A.cleave = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn), f(4, hit), f(8, stuck)] };
  A.cleaveStuck = { loop: true, frames: [f(8, stuck), f(8, { ...stuck, hip: [10, -44.4] })] };
  A.cleaveBack = { loop: false, frames: [f(10, P0({ hip: [6, -52], lean: 24, curl: 10, sw: { b: [34, -66], a: 80, hn: 12, hf: 4 }, fn: [22, 0, -6], ff: [-14, 0, 14] })), f(10, P0({ hip: [2, -58], lean: 10, sw: LOW(4, -4) })), f(8, P0({}))] };
  // ---- the sweep: drawn back level at the shoulder, held, then swung flat across at a standing man's chest
  const back = P0({ hip: [-4, -58], lean: -4, curl: -6, nod: -2, sw: { b: [-4, -70], a: 266, hn: 12, hf: 4 }, swBack: 1, fn: [14, 0, 0], ff: [-18, 0, 8], sway: 2 });
  A.sweepUp = { loop: false, frames: [f(10, P0({ hip: [-2, -59], lean: 0, sw: { b: [8, -70], a: 300, hn: 12, hf: 4 }, swBack: 1 })), f(12, back)] };
  A.sweepHold = { loop: true, frames: [f(5, back), f(5, { ...back, hip: [-4.6, -58] })] };
  const s1 = P0({ hip: [6, -58], lean: 14, curl: 6, nod: 2, sw: { b: [26, -66], a: 90, hn: 12, hf: 4 }, fn: [22, 0, -6], ff: [-14, 0, 12], sway: -2, smear: [[-90, -52], [-20, -58], [60, -56], [128, -48]], smearW: [1, 3, 6, 8] });
  const s2 = P0({ hip: [8, -58], lean: 10, curl: 2, nod: 0, sw: { b: [30, -66], a: 66, hn: 12, hf: 4 }, fn: [22, 0, -6], ff: [-14, 0, 12], sway: -3, smear: [[96, -50], [126, -30], [124, -8]], smearW: [1, 4, 7] });
  A.sweep = { loop: false, extra: { active: [0] }, frames: [f(4, s1), f(8, s2), f(10, P0({ hip: [4, -59], lean: 6, sw: { b: [26, -66], a: 40, hn: 12, hf: 4 } })), f(10, P0({}))] };
  // ---- the leap: down into a crouch, up and over with the sword raised point-down, and down on him
  const crouch = P0({ hip: [-2, -38], lean: 30, curl: 10, nod: -6, fn: [18, 0, 0], ff: [-18, 0, 16], sw: { b: [20, -60], a: 30, hn: 12, hf: 4 } });
  A.leapCrouch = { loop: false, frames: [f(8, P0({ hip: [0, -50], lean: 16, fn: [14, 0, 0], ff: [-14, 0, 8] })), f(12, crouch)] };
  const air = P0({ hip: [0, -64], lean: 4, curl: -4, nod: 10, fn: [12, -10, -10], ff: [-10, -18, 20], sw: { b: [20, -128], a: 176, hn: 12, hf: 4 } });
  A.leapAir = { loop: true, frames: [f(6, air), f(6, { ...air, fn: [12, -12, -12], ff: [-8, -20, 24] })] };
  const plunge = P0({ hip: [2, -42], lean: 26, curl: 14, nod: 16, fn: [18, 0, -4], ff: [-20, 0, 20], sw: { b: [26, -96], a: 2, hn: 12, hf: 4 }, smear: [[30, -150], [30, -80], [30, -4]], smearW: [1, 5, 8] });
  A.leapLand = { loop: false, extra: { active: [0] }, frames: [f(4, plunge), f(20, { ...plunge, smear: undefined }), f(10, P0({ hip: [0, -54], lean: 14, sw: LOW(0, -6) })), f(8, P0({}))] };
  if (cr) {
    // ---- the nimbus thrown: he reaches up behind his head for it, and sends it spinning flat across the cloister
    const reach = P0({ hip: [-2, -60], lean: -6, curl: -8, nod: -6, sw: { b: [24, -64], a: 14, hn: 12, hf: 4 }, hN: undefined, hF: [-10, -112] });
    A.haloUp = { loop: false, frames: [f(10, { ...reach, sw: LOW() }), f(12, reach)] };
    A.haloThrow = { loop: false, extra: { throwAt: 1 }, frames: [f(4, P0({ hip: [4, -60], lean: 14, hF: [60, -78], halo: false, smear: [[-14, -120], [30, -110], [70, -80]] })), f(6, P0({ hip: [4, -60], lean: 14, hF: [62, -76], halo: false }))] };
    A.haloWait = { loop: true, frames: [f(8, P0({ hip: [2, -60], lean: 8, hF: [40, -86], halo: false })), f(8, P0({ hip: [2, -59.4], lean: 8, hF: [40, -87], halo: false }))] };
    A.haloCatch = { loop: false, frames: [f(8, P0({ hip: [0, -60], lean: 2, hF: [24, -100] })), f(10, P0({}))] };
    // ---- the cracking: he stops, the stone splits along gold, and the eyes open
    A.crack = { loop: false, frames: [f(10, P0({ hip: [-3, -57], lean: -10, curl: -12, nod: -20, sw: { b: [24, -64], a: 30, hn: 12, hf: null }, hF: [-6, -82] })), f(18, P0({ hip: [-2, -56], lean: 18, curl: 18, nod: 26, sw: { b: [24, -64], a: 20, hn: 12, hf: 4 } })), f(14, P0({ hip: [-3, -61], lean: -8, curl: -10, nod: -18 })), f(12, P0({}))] };
    // ---- the end: he goes down on a knee on his sword, bows his head, and the stone gives way
    const kn = (o) => P0({ hip: [-2, -36], lean: 14, curl: 8, nod: 24, fn: [18, 0, 0], ff: [-24, 0, 70], sw: { b: [30, -98], a: 2, hn: 2, hf: 0.5 }, ...o });
    A.death = { loop: false, frames: [f(10, P0({ hip: [-4, -58], lean: -12, curl: -10, nod: -26, sw: { b: [24, -64], a: 40, hn: 12, hf: 4 } })), f(16, kn({ nod: 10 })), f(30, kn({})), f(12, kn({ halo: false })), f(10, kn({ halo: false, hip: [-2, -30], lean: 24, curl: 16, nod: 30 }))] };
  }
  if (!cr) A.death = undefined;
  for (const k of Object.keys(A)) if (!A[k]) delete A[k];
  return A;
}

export function bake() {
  const atlas = new Atlas(1024), B = bakeAnims('cloister', anims(false), (p) => drawWarden(p), atlas, 'cw');
  const B2 = bakeAnims('cloister', anims(true), (p) => drawWarden(p), atlas, 'cc');
  for (const [k, v] of Object.entries(B2.meta.kinds.cloister)) B.meta.kinds.cloister[k + '2'] = v;
  B.preview.push(...B2.preview.map((q) => ({ ...q, anim: q.anim + '2' })));
  addStill(B, 'plinth', plinth(false), 38, 33); addStill(B, 'plinth_broken', plinth(true), 38, 33);
  for (let k = 0; k < 3; k++) addStill(B, 'shard_' + k, shard(k), 14, 29, 'shard');
  angled(B, 'nimbus', 4, 40, (L, a, c, i) => haloRing(L, a, c, i));
  angled(B, 'block', 8, 26, (L, a, c) => block(L, a, c));
  return { atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('cloister.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: 8, cell: [220, 236], origin: [90, 214], title: 'THE MARBLE WARDEN' }).save(out + 'boss_cloister' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
