// The Larder Butcher: the boss of the Undercroft (src/bosses/undercroft.js), atlas boss_undercroft.
// The castle kitchens' butcher, dead in his own cold larder and still at work: a hulk of bruised, pallid meat two and a
// half times Straker's height, bare to the waist, a belly like a cask, arms like hams, a small bald head sunk between
// his shoulders under a crushed cook's toque, and a leather apron black with old blood from the chest to the knee. A
// cleaver in the near fist; in the far one a meat hook on a length of chain. While he waits he hones the cleaver on a
// steel. At half his life he throws the hook down and draws a second cleaver from under his apron.
// Every frame is posed on a skeleton and rasterised part by part (tools/art/rig.mjs), lit from the one light.
import { C, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1 } from '../palette.mjs';
import { tone, lit, unit, P, axes, lump, smear, clipRow, bakeAnims, angled, contact } from './_kit1.mjs';

const MT = B1.meat, AP = B1.apron, IR = E.iron, WD = E.wood, BL = Z.rot, BR = Z.boot;
const D = { T: 46, UA: 28, FA: 27, TH: 28, SH: 26, ANK: 6, HAFT: 16, BLADE: 32, CHAIN: 32, STEEL: 38 };
const meat = (bias = 0) => (s, u, x, y, nx, ny) => tone(MT, lit(s, nx, ny) * 0.92 + 0.04 + bias);
const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- skeleton
// pose: hip, lean, curl, nod, fn / ff (feet [x, y, pitch]), hN = the near (cleaver) fist with cl = the cleaver's rig
// angle from it (null: empty-handed), hF = the far fist, holding the hook's chain (hook: where the hook is, or none: it
// hangs) or, with two, a second cleaver at cl2; steel (the honing steel in the far fist, at that angle), cask (the
// centre of a cask held in both hands), roar, glow (the eyes lit), top (the head drawn over the raised near arm)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -12), f2, 2), shF = add(add(neck, u2, -11), f2, -12);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(add(neck, u2, -4), f2, 11);
  const armN = arm(shN, p.hN), armF = arm(shF, p.hF);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 7), p.fn), legF: leg(add(hip, f1, -7), p.ff), hkEnd: p.hook || add(armF.hand, [2, D.CHAIN]) };
}

// ---------------------------------------------------------------- parts
function boot(L, ankle, pitch, far) {
  const A = axes(ankle, 90 + pitch), b = far ? -1 : 0;
  A.poly(L, [[-7, -4], [-7.5, 6], [9, 6.6], [16, 5.4], [16, 1], [8, -2], [3, -5.6], [-5, -6]], (s, t) => tone(BR, t < -2 ? 0.66 : t > 4.6 ? 0.12 : 0.4, b));
  A.poly(L, [[-7.6, 5.4], [16.4, 5.4], [16, 7.4], [-7.6, 7.4]], () => BR[0]);
}
function leg(L, g, far) {
  const b = far ? -0.24 : 0;
  // filthy breeches to the knee, then the boots
  ribbon(L, [g.root, g.knee], [26, 19], (s, u, x, y, nx, ny) => tone(AP, lit(s, nx, ny) * 0.8 + 0.08 + b + (Math.abs(((u * 0.6) % 5) - 2.5) < 0.5 ? -0.14 : 0)));
  ribbon(L, [g.knee, g.ankle], [17, 14], (s, u, x, y, nx, ny) => tone(BR, lit(s, nx, ny) * 0.8 + 0.06 + b + (u < 3 ? 0.16 : 0)));
  boot(L, g.ankle, g.pitch, far);
}
function fist(L, el, q, far) {
  const u = unit(el, q), n = [-u[1], u[0]], c = add(q, u, 2), b = far ? -0.22 : 0;
  L.ellipse(c[0], c[1], 7.2, 7.2, lump(MT, c[0], c[1], 7.2, 7.2, b + 0.04));
  for (let i = -2; i <= 2; i++) { P(L, add(add(c, u, 5.4), n, i * 2), MT[i < 0 ? 4 : 3]); P(L, add(add(c, u, 4.2), n, i * 2 + 1), MT[1]); }
}
function arm(L, a, far) {
  const b = far ? -0.26 : 0, u = unit(a.sh, a.el);
  ribbon(L, [add(a.sh, u, -7), a.el], [29, 21], meat(b - 0.02));                 // the great upper arm, the shoulder over it
  ribbon(L, [a.el, a.hand], [21, 14], meat(b - 0.04));
  const m = vlerp(a.el, a.hand, 0.42), w = unit(a.el, a.hand), z = [-w[1], w[0]];   // old scars across the forearm
  for (const k of [0, 5]) L.line(m[0] + w[0] * k - z[0] * 5, m[1] + w[1] * k - z[1] * 5, m[0] + w[0] * (k + 3) + z[0] * 3, m[1] + w[1] * (k + 3) + z[1] * 3, MT[1]);
  fist(L, a.el, a.hand, far);
}
// the trunk: a broad bare back, the belly hung out before him like a cask, and the apron over its front
function trunk(L, g, p) {
  const back = (u) => g.at(u, 4);
  ribbon(L, [back(-4), back(D.T * 0.5), back(D.T + 2)], [40, 46, 46], (s, u, x, y, nx, ny) => tone(MT, lit(s, nx, ny) * 0.9 + 0.02 + ((x * 5 + y * 11) % 37 === 0 ? -0.2 : 0)));
  const bel = g.at(D.T * 0.3, 15);
  L.ellipse(bel[0], bel[1], 24, 25, lump(MT, bel[0], bel[1], 24, 25, 0.02));
  // the folds of fat at the side
  for (const k of [0.16, 0.48]) { const a = g.at(D.T * k, -14), c = g.at(D.T * k + 2, 6); L.line(a[0], a[1], c[0], c[1], MT[1]); }
  // the apron: hung by a strap from the neck, over the chest and belly, and down as a flap to the knee
  const top = g.at(D.T * 0.84, 18), front = g.at(D.T * 0.3, 36), low = add(g.at(-2, 26), [4, 30]);
  ribbon(L, [top, add(front, g.f1, -4), low], [24, 34, 32], (s, u, x, y, nx, ny) => {
    if (((x * 7 + y * 3) % 29 < 3 && u > 24) || (Math.abs(s + 0.2) < 0.16 && u > 34 && u < 60)) return BL[(x + y) % 2 ? 1 : 0];   // old blood, dried black
    return tone(AP, lit(s, nx, ny) * 0.72 + 0.1 + (u > 70 ? -0.1 : 0));
  }, { flat: true });
  // the strap round the neck, the strings tied at the small of the back
  const nk = g.at(D.T + 4, 6); L.line(nk[0], nk[1], top[0], top[1] - 3, AP[1]); L.line(nk[0] + 1, nk[1], top[0] + 1, top[1] - 3, AP[3]);
  const w0 = g.at(D.T * 0.42, -16), w1 = g.at(D.T * 0.42, 12); L.line(w0[0], w0[1], w1[0], w1[1], AP[1]); L.line(w0[0], w0[1] + 1, w1[0], w1[1] + 1, AP[3]);
  P(L, add(w0, [-2, 2]), AP[2]); P(L, add(w0, [-3, 4]), AP[1]);
}
// the head: small, bald and sunk in the shoulders, a brow like a shelf, little eyes, a wide jaw; the toque crushed on top
function head(L, q, a, p) {
  const A = axes(q, a), c = A.at(10, 3);
  A.poly(L, [[0, -9], [7, -11], [14, -10], [19, -5], [20, 2], [19, 8], [15, 12], [10, 14], [4, 14.4], [-1, 12], [-2, 3]], (s, t, x, y) => {
    if (p.roar && s > 1 && s < 6 && t > 6 && t < 13) return C('#140810');            // the open mouth
    if (s < 5.6 && t > 6) return tone(MT, 0.46);                                      // the heavy jaw
    if (s > 10.2 && s < 11.8 && t > 4) return MT[1];                                  // the brow's shadow
    return lump(MT, c[0], c[1], 13, 13, 0.06)(x, y);
  });
  const e = A.at(9.6, 9); L.rect(Math.round(e[0]), Math.round(e[1]), 2, 1, p.glow ? Z.eyeGlow : Z.eye);
  A.line(L, 12.4, 3, 12.4, 11, MT[4]);                                                // the brow, lit
  if (p.roar) for (let i = 0; i < 3; i++) P(L, A.at(5.4, 7.4 + i * 2), Z.bone[3]);  // teeth
  P(L, A.at(8, 14.2), MT[4]); P(L, A.at(7, 14.6), MT[3]); P(L, A.at(6, 14.4), MT[2]);   // the nose
  for (const [s, t] of [[15, -4], [12, -7], [8, 2]]) P(L, A.at(s, t), MT[1]);          // scars on the scalp
  // the toque: a crushed cook's cap, pleated, tipped back
  A.poly(L, [[16, -11], [29, -14], [34, -9], [33, 3], [29, 8], [18, 9], [16, 2]], (s, t) => (s < 18.4 ? Z.gambeson[1] : tone(Z.gambeson, 0.8 - t * 0.025 + (s > 29 ? 0.1 : 0) + (Math.abs(((t + 20) % 5) - 2.5) < 0.6 ? -0.2 : 0))));
}
// the cleaver: a short haft, a heavy square blade with the edge on the side it leads with, a hole to hang it by
function cleaver(L, q, a, o = {}) {
  const A = axes(q, a), h = D.HAFT, b = D.BLADE, k = o.dim ? -0.18 : 0;
  ribbon(L, [A.at(-4), A.at(h + 1)], [5, 5], (s) => WD[s > 0.3 ? 4 : 2], { flat: true });
  P(L, A.at(-3), IR[4]);
  A.poly(L, [[h - 1, -3], [h + b, -3], [h + b + 1, 15], [h + 2, 16.4], [h - 1, 7]], (s, t) => {
    if (t > 13.2) return o.blood ? BL[2] : IR[5];                                     // the edge
    if (Math.hypot(s - h - 6, t + 0.2) < 2) return 0;                                 // the hole
    return tone(IR, 0.62 + k - t * 0.02 - (s - h) * 0.004 + (t < -1 ? 0.16 : 0) + (Math.abs(t - 10) < 0.6 ? -0.1 : 0));
  });
}
// the chain from the far fist to the hook, sagging when slack; returns the way it runs into the hook
function chain(L, a, b) {
  const d = len(sub(b, a)), sag = Math.max(0, D.CHAIN - d) * 0.5 + 1.5, c = add(vlerp(a, b, 0.5), [0, sag]), n = Math.max(4, Math.round(Math.max(d, 10) / 2.6));
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = [lerp(lerp(a[0], c[0], t), lerp(c[0], b[0], t), t), lerp(lerp(a[1], c[1], t), lerp(c[1], b[1], t), t)], x = Math.round(q[0]), y = Math.round(q[1]);
    if (i % 2) { L.px(x, y, IR[4]); L.px(x + 1, y, IR[2]); } else { L.px(x, y, IR[3]); L.px(x, y + 1, IR[1]); }
  }
  return unit(c, b);
}
// the hook: a ring, a shank and a curve round and up to the point. u: the way the shank points
function hook(L, q, u) {
  const A = axes(q, (Math.atan2(u[0], u[1]) * 180) / Math.PI);
  ribbon(L, [A.at(-2, 0), A.at(9, 0), A.at(15, 2.5), A.at(16, 8), A.at(12, 11.5), A.at(7, 10.5)], [3.4, 3.4, 3.4, 3.4, 2.8, 1.6], (s) => IR[s > 0.2 ? 5 : 3]);
  const r = A.at(-3, 0); L.ellipse(r[0], r[1], 2.6, 2.6, (x, y, uu, vv) => (uu * uu + vv * vv > 0.3 ? IR[4] : 0));
}
// the honing steel: a long iron rod with a guard and a wooden grip
function steel(L, q, a) {
  const A = axes(q, a);
  ribbon(L, [A.at(-6), A.at(3)], [5, 5], (s) => WD[s > 0.3 ? 4 : 2], { flat: true });
  A.poly(L, [[3, -4], [5, -4], [5, 4], [3, 4]], () => IR[4]);
  ribbon(L, [A.at(5), A.at(D.STEEL)], [3.4, 2], (s) => IR[s > 0.2 ? 5 : 3], { flat: true });
}
// a cask seen end-on: the iron chime round the rim, the head boards across it turning as it rolls, the bung on a board
function caskEnd(L, a, c, r = 12) {
  const u = dir(a), n = [-u[1], u[0]];
  L.ellipse(c[0], c[1], r, r, (x, y) => {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], d = Math.hypot(dx, dy) / r;
    if (d > 0.8) return d > 0.92 ? IR[2] : IR[d > 0.86 && dx + dy < 0 ? 4 : 3];
    const s = dx * n[0] + dy * n[1], t = dx * u[0] + dy * u[1];
    if (Math.abs(((s + 40) % 5.6) - 2.8) < 0.5) return WD[1];                          // the joints between the head boards
    if (Math.hypot(t - 4.4, s - 0.4) < 1.6) return WD[0];                               // the bung
    return tone(WD, 0.6 - (dx + dy) * 0.022);
  });
}
// a ham off the larder rail, falling end over end: the meat, the rind, the bone of the shank
function ham(L, a, c) {
  const A = axes(c, a);
  A.poly(L, [[-12, -6], [-5, -10], [6, -9], [12, -4], [12, 4], [6, 9], [-4, 9], [-12, 5]], (s, t, x, y) => tone(MT, 0.6 - (x + 0.5 - c[0]) * 0.03 - (y + 0.5 - c[1]) * 0.035 + (Math.abs(t) > 7 ? -0.12 : 0)));
  A.poly(L, [[-12, -5.4], [-14, -3], [-14, 3], [-12, 4.6]], () => MT[1]);
  A.poly(L, [[12, -2], [18, -2], [19, 0], [18, 2], [12, 2]], (s) => Z.bone[s > 17 ? 3 : 2]);
}
function spinCleaver(L, a, c) { const A = axes(c, a); cleaver(L, A.at(-(D.HAFT + D.BLADE / 2 - 2), -6), a, { blood: 1 }); }

// ---------------------------------------------------------------- the whole figure
export function drawButcher(p) {
  const Fr = new Frame(320, 250, 160, 214), g = solve(p), T = (q) => Fr.P(q), sep = MT[0];
  const TG = { ...g, at: (u, v) => T(g.at(u, v)) };
  const A2 = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), L2 = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  Fr.part((L) => {
    if (p.two) cleaver(L, T(g.armF.hand), p.cl2 ?? 130);
    else if (p.steel != null) steel(L, T(g.armF.hand), p.steel);
    arm(L, A2(g.armF), true);
    if (!p.two && p.hookOn !== false) { const u = chain(L, T(add(g.armF.hand, [0, 3])), T(g.hkEnd)); hook(L, T(g.hkEnd), u); }
  }, { sep });
  Fr.part((L) => leg(L, L2(g.legF), true), { sep });
  Fr.part((L) => leg(L, L2(g.legN), false), { sep, sepAll: true });
  Fr.part((L) => trunk(L, TG, p), { sep, sepAll: true });
  if (!p.top) Fr.part((L) => head(L, T(g.hq), g.headA, p), { sep, sepAll: true });
  Fr.part((L) => { arm(L, A2(g.armN), false); if (p.cl !== null) cleaver(L, T(g.armN.hand), p.cl ?? 130, { blood: 1 }); }, { sep, sepAll: true });
  if (p.top) Fr.part((L) => head(L, T(g.hq), g.headA, p), { sep, sepAll: true });   // the arm raised past the head
  if (p.cask) Fr.part((L) => caskEnd(L, 20, T(p.cask), 16), { sep: WD[0], sepAll: true });
  if (p.smear) Fr.part((L) => smear(L, p.smear.map(T), p.smearW || [1, 3, 6, 9]));
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  Fr.finish();
  const A = axes(g.armN.hand, p.cl ?? 130), F2 = axes(g.armF.hand, p.cl2 ?? 130);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { hand: g.armN.hand, tip: A.at(D.HAFT + D.BLADE + 1, 15), back: A.at(D.HAFT + D.BLADE, -3), hand2: g.armF.hand, tip2: F2.at(D.HAFT + D.BLADE + 1, 15), hook: g.hkEnd, head: g.hq, hip: g.hip } };
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -56], lean: 10, curl: 8, nod: 0, fn: [14, 0, 0], ff: [-14, 0, 0] };
const pose = (o) => ({ ...BASE, hN: [32, -48], cl: 130, hF: [-30, -56], ...o });
const B2 = (o) => pose({ glow: 1, two: 1, cl2: 236, hF: [-36, -62], ...o });
// the walk: a rolling, heavy-footed waddle
const FT = [[16, 0, -8, -14, 0, 10], [8, 0, 0, -7, -7, 8], [0, 0, 0, 4, -9, -4], [-8, 0, 6, 14, -3, -8], [-14, 0, 10, 16, 0, -8], [-7, -7, 8, 8, 0, 0], [4, -9, -4, 0, 0, 0], [14, -3, -8, -8, 0, 6]];
const BOB = [-54, -56.5, -57.5, -56, -54, -56.5, -57.5, -56], SWAY = [3, 1, -1, -3, -3, -1, 1, 3], SW = [5, 2, -1, -5, -6, -3, 0, 3];
const walk = (P2) => FT.map((q, i) => f(P2 ? 7 : 9, (P2 ? B2 : pose)({ hip: [SWAY[i] * 0.6, BOB[i]], lean: P2 ? 16 : 12, curl: [6, 8, 10, 8, 6, 8, 10, 8][i], fn: [q[0], q[1], q[2]], ff: [q[3], q[4], q[5]],
  hN: [32 + SW[i], -48], hF: [(P2 ? -36 : -30) - SW[i], P2 ? -62 : -56] })));

export function anims() {
  const A = {};
  // ---- honing: the cleaver drawn down the steel, over and over, while he waits in the dark
  const hn = (h, cl) => pose({ nod: 22, curl: 12, hN: h, cl, hF: [50, -66], steel: 146, hookOn: false });
  A.hone = { loop: true, frames: [f(12, hn([20, -92], 104)), f(6, hn([26, -86], 100)), f(8, hn([32, -78], 96)), f(10, hn([22, -90], 102))] };
  A.wake = { loop: false, frames: [f(14, hn([22, -94], 104)), f(16, pose({ hip: [-2, -58], lean: -6, curl: -10, nod: -22, roar: 1, glow: 1, top: 1, hN: [40, -110], cl: 160, steel: 170, hF: [-26, -92], hookOn: false })),
    f(10, pose({ hip: [-2, -58], lean: -7, curl: -11, nod: -24, roar: 1, glow: 1, top: 1, hN: [41, -112], cl: 162, steel: 172, hF: [-27, -94], hookOn: false })), f(14, pose({}))] };
  A.idle = { loop: true, frames: [f(16, pose({})), f(14, pose({ hip: [0, -55.4], nod: 2, hook: [-30, -24] })), f(16, pose({ hip: [0, -55], nod: 3, hook: [-34, -23] })), f(14, pose({ hip: [0, -55.6], nod: 1, hook: [-31, -24] }))] };
  A.walk = { loop: true, extra: { adv: [5, 5, 5, 5, 5, 5, 5, 5] }, frames: walk(false) };
  // ---- the chop: the cleaver up over his head (held: the tell), then down in front of him and into the floor
  const up = (o = {}) => pose({ hip: [-3, -57], lean: -4, curl: -8, nod: -8, hN: [-8, -130], cl: 212, hF: [-22, -46], top: 1, hook: [-24, -16], glow: 1, ...o });
  const dn = (o = {}) => pose({ hip: [6, -52], lean: 26, curl: 14, nod: 4, hN: [68, -82], cl: 122, hF: [-12, -48], smear: [[-36, -170], [40, -182], [106, -100], [104, -2]], ...o });
  const bite = (o = {}) => pose({ hip: [10, -48], lean: 40, curl: 18, nod: 8, hN: [62, -34], cl: 65, hF: [8, -36], fn: [26, 0, -8], ff: [-16, 0, 16], ...o });
  A.chopUp = { loop: false, frames: [f(8, pose({ hip: [-1, -56], lean: 4, hN: [12, -104], cl: 190, hF: [-24, -48] })), f(12, up())] };
  A.chopHold = { loop: true, frames: [f(5, up()), f(5, up({ hip: [-3.6, -57] }))] };
  A.chop = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn()), f(4, bite({ smear: [[108, -88], [112, -36], [104, -2]] })), f(6, bite())] };
  A.chopStuck = { loop: true, frames: [f(6, bite()), f(6, bite({ hip: [10, -47.2], nod: 10 }))] };
  A.chopBack = { loop: false, frames: [f(8, pose({ hip: [6, -52], lean: 24, curl: 12, hN: [56, -54], cl: 100, hF: [-6, -44], fn: [22, 0, -6], ff: [-14, 0, 12] })), f(8, pose({}))] };
  // ---- the hook: swung round on its chain at his side (the tell), then thrown straight out at chest height
  const sw = (h, hf) => pose({ hip: [-2, -57], lean: 0, curl: -4, nod: -6, hF: hf, hook: h });
  A.hookSwing = { loop: true, frames: [f(4, sw([-40, -150], [-14, -132])), f(4, sw([-10, -180], [-10, -136])), f(4, sw([20, -152], [-6, -134])), f(4, sw([-10, -122], [-10, -130]))] };
  const out = (o = {}) => pose({ hip: [6, -54], lean: 22, curl: 6, hF: [46, -52], hookOn: false, fn: [22, 0, -6], ff: [-16, 0, 12], ...o });
  A.hookThrow = { loop: false, extra: { throwAt: 1 }, frames: [f(5, pose({ hip: [-4, -56], lean: -2, hF: [-36, -84], hook: [-66, -96] })), f(8, out())] };
  A.hookWait = { loop: true, frames: [f(6, out()), f(6, out({ hip: [5, -54], lean: 20, hF: [42, -51] }))] };
  A.hookBack = { loop: false, frames: [f(10, pose({ hip: [2, -55], lean: 10, hF: [16, -60], hook: [34, -54] })), f(8, pose({}))] };
  // ---- the cask: he heaves one up from behind him, over his head, and bowls it along the floor at Straker
  const ck = (c, o = {}) => pose({ hN: [c[0] + 12, c[1] + 4], hF: [c[0] - 12, c[1] + 2], cl: 236, hook: [c[0] - 14, c[1] + 26], cask: c, ...o });
  A.caskLift = { loop: false, frames: [f(10, ck([-34, -36], { hip: [-4, -46], lean: 34, curl: 10, nod: 6 })), f(12, ck([-6, -124], { hip: [-2, -57], lean: -6, curl: -8, nod: -6 })), f(14, ck([-6, -124], { hip: [-2, -57.6], lean: -7, curl: -9, nod: -6, glow: 1 }))] };
  A.caskBowl = { loop: false, extra: { throwAt: 1 }, frames: [f(4, ck([40, -84], { hip: [4, -54], lean: 26, curl: 10 })),
    f(6, pose({ hip: [10, -46], lean: 44, curl: 16, hN: [64, -18], hF: [50, -20], cl: 120, hook: [40, 0], fn: [26, 0, -8], ff: [-18, 0, 16], smear: [[20, -130], [70, -90], [70, -16]] })),
    f(14, pose({ hip: [10, -46], lean: 42, curl: 16, hN: [62, -20], hF: [48, -22], cl: 120, hook: [38, 0], fn: [26, 0, -8], ff: [-18, 0, 16] })), f(10, pose({}))] };
  // ---- half his life: he roars, throws the hook down, and draws a second cleaver from under his apron
  A.berserk = { loop: false, extra: { dropAt: 2 }, frames: [f(10, pose({ hip: [-2, -54], lean: 24, curl: 16, nod: 14 })), f(16, pose({ hip: [-3, -58], lean: -8, curl: -12, nod: -26, roar: 1, glow: 1, top: 1, hN: [36, -112], cl: 170, hF: [-36, -100], hook: [-64, -50] })),
    f(8, pose({ hip: [-3, -58], lean: -9, curl: -13, nod: -28, roar: 1, glow: 1, top: 1, hN: [37, -114], cl: 172, hF: [-38, -100], hookOn: false })), f(10, pose({ hip: [0, -56], lean: 14, glow: 1, hF: [12, -40], hookOn: false, two: 1, cl2: 200 })), f(12, B2({ roar: 1 }))] };
  // berserk: two cleavers, the eyes lit, and quicker about everything
  A.idle2 = { loop: true, frames: [f(10, B2({})), f(10, B2({ hip: [0, -55], nod: 3 }))] };
  A.walk2 = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: walk(true) };
  const up2 = (o = {}) => up({ two: 1, cl2: 206, hF: [-2, -124], ...o });
  A.chopUp2 = { loop: false, frames: [f(7, B2({ hip: [-1, -56], lean: 4, hN: [12, -104], cl: 190, hF: [4, -96], cl2: 190 })), f(9, up2())] };
  A.chopHold2 = { loop: true, frames: [f(4, up2()), f(4, up2({ hip: [-3.6, -57] }))] };
  const bite2 = (o = {}) => bite({ glow: 1, two: 1, hF: [46, -36], cl2: 70, ...o });
  A.chop2 = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn({ glow: 1, two: 1, hF: [52, -86], cl2: 126 })), f(4, bite2({ smear: [[108, -88], [112, -36], [104, -2]] })), f(5, bite2())] };
  A.chopStuck2 = { loop: true, frames: [f(5, bite2()), f(5, bite2({ hip: [10, -47.2] }))] };
  A.chopBack2 = { loop: false, frames: [f(7, B2({ hip: [6, -52], lean: 24, curl: 12, hN: [56, -54], cl: 100, hF: [40, -52], cl2: 106, fn: [22, 0, -6], ff: [-14, 0, 12] })), f(7, B2({}))] };
  // ---- berserk: the spare cleaver sent spinning high, to come down on Straker; he draws another from under the apron
  A.throwUp2 = { loop: false, frames: [f(8, B2({ hip: [-3, -57], lean: -8, curl: -6, hF: [-36, -112], cl2: 200 })), f(12, B2({ hip: [-4, -57.6], lean: -10, curl: -8, hF: [-40, -116], cl2: 214 }))] };
  A.throw2 = { loop: false, extra: { throwAt: 1 }, frames: [f(4, B2({ hip: [4, -56], lean: 16, hF: [46, -118], cl2: 120, smear: [[-40, -128], [20, -152], [62, -120]] })), f(8, B2({ hip: [4, -56], lean: 18, hF: [52, -92], two: 0, hookOn: false })),
    f(10, pose({ glow: 1, hF: [12, -38], hookOn: false })), f(8, B2({}))] };
  // ---- the end: the cleaver drops, he sways, and he goes over backwards like a felled ox
  const dd = (o) => pose({ cl: null, hookOn: false, ...o });
  A.death = { loop: false, extra: { dropAt: 0 }, frames: [
    f(12, dd({ hip: [-3, -58], lean: -8, curl: -12, nod: -26, roar: 1, hN: [30, -70], hF: [-10, -70] })),
    f(14, dd({ hip: [-6, -54], lean: -14, curl: -10, nod: -10, hN: [12, -46], hF: [-24, -46], fn: [12, 0, 0], ff: [-22, 0, 0] })),
    f(10, dd({ hip: [-16, -42], lean: -40, curl: -14, nod: -6, hN: [-4, -48], hF: [-40, -36], fn: [16, 0, 0], ff: [-6, -4, -20] })),
    f(8, dd({ hip: [-30, -22], lean: -70, curl: -12, hN: [-34, -50], hF: [-70, -18], fn: [14, -12, -40], ff: [2, -18, -50] })),
    f(50, dd({ hip: [-34, -14], lean: -86, curl: -4, hN: [-46, -30], hF: [-86, -8], fn: [16, -8, -60], ff: [4, -14, -70] })),
  ] };
  return A;
}

export function bake() {
  const B = bakeAnims('undercroft', anims(), (p) => drawButcher(p), new Atlas(1024));
  angled(B, 'cask', 8, 36, (L, a, c) => caskEnd(L, a, c, 15));
  angled(B, 'cleaver', 8, 64, (L, a, c) => spinCleaver(L, a, c));
  angled(B, 'hook', 8, 30, (L, a, c) => hook(L, c, dir(a)));
  angled(B, 'ham', 8, 40, (L, a, c) => ham(L, a, c));
  return { atlas: B.atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('undercroft.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: 8, cell: [240, 240], origin: [110, 218], title: 'THE LARDER BUTCHER' }).save(out + 'boss_undercroft' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
