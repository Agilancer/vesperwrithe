// The Chain Duke, who rules Chainmarket from the foot of its gibbet tower (src/bosses/chainmarket.js). A gaunt giant
// in black iron under a blood-red ducal mantle with a collar of dark fur, an iron coronet of V points, chains crossed
// over his breast and padlocked; the chain he fights with is drawn by the game (link by link, from his fist), so it
// can lash, fly and drag. His mantle is its own layer (mantle_<anim>_<i>, drawn behind him) so that when he tears it
// off at half his life it is simply no longer there. Also here: the chain's links at sixteen angles, its hook and a
// gibbet cage at the angles it swings through, the broken cage, the fallen mantle, the gibbet's timbers and sparks.
import { C, clamp, lerp, hash, Img, frame, finish, pillow, pillowPoly, pillowShapes, seg, rib, orb, plate, glow, clusters, chainAlong, link,
  ikp, dir, add, sub, len, unit, perp, mid, rot, keyed, Pack, tone, HERO, ZOMBIE, GORE, ENV } from './_phobos.mjs';

const IRON = ENV.iron, RED = ENV.carpet, GOLD = ENV.gold, FUR = [ZOMBIE.hair[0], ZOMBIE.hair[1], ZOMBIE.hair[2], ENV.bark[3], ENV.bark[4]];
const SKIN = ZOMBIE.fleshB, HAIR = ZOMBIE.hair, BEARD = [ZOMBIE.hair[1], ZOMBIE.hair[2], ZOMBIE.helm[2], ZOMBIE.helm[3]], STEEL = HERO.steel, FL = ENV.flame;
const LINK = [IRON[1], IRON[2], IRON[3], IRON[4], IRON[5], STEEL[3]];
const W = 300, H = 264, OX = 120, OY = 250;   // frame canvas and the origin (between his feet)
const L_TH = 50, L_SH = 47, A_UP = 40, A_FO = 37;

// ---------------------------------------------------------------- the body
const BASE = { hip: [0, -92], lean: 3, head: 0, jaw: 0, fN: [-15, 0], fF: [17, 0], liftN: 0, liftF: 0, hN: [-30, -62], hF: [30, -80], kneeN: 0, mant: 0, grip: 1, fist: 1 };
const P = (o) => ({ ...BASE, ...o });

function skeleton(p) {
  const hip = [p.hip[0], p.hip[1] - 7], up = dir(180 - p.lean), side = [up[1] * -1, up[0]];   // up: from hip to neck; side: toward his front
  const fwd = [-up[1], up[0]];
  const neck = add(hip, up, 64), chest = add(hip, up, 42), waist = add(hip, up, 14);
  const shN = add(add(neck, fwd, -27), up, -8), shF = add(add(neck, fwd, 19), up, -6);
  const head = add(add(neck, up, 19), fwd, 4);
  const hipN = add(hip, fwd, -7), hipF = add(hip, fwd, 8);
  const legN = ikp(hipN, [p.fN[0], p.fN[1] - 6 - p.liftN], L_TH, L_SH, -1), legF = ikp(hipF, [p.fF[0], p.fF[1] - 6 - p.liftF], L_TH, L_SH, -1);
  const armN = ikp(shN, p.hN, A_UP, A_FO, 1), armF = ikp(shF, p.hF, A_UP, A_FO, 1);
  return { hip, up, fwd, neck, chest, waist, shN, shF, head, hipN, hipF, legN, legF, armN, armF };
}

function leg(L, Q, hipP, ik, foot, lift, far) {
  const b = far ? -0.16 : 0, knee = Q(ik.mid), ank = Q(ik.end), H0 = Q(hipP);
  seg(L, H0, knee, 27, 19, IRON, b - 0.08);                                   // cuisse
  seg(L, knee, ank, 19, 12, IRON, b - 0.06);                                         // greave
  orb(L, knee[0] + 2, knee[1], 8, 8, IRON, b + 0.02);                          // poleyn
  plate(L, [[knee[0] - 1, knee[1] - 7], [knee[0] + 8, knee[1] - 2], [knee[0] + 5, knee[1] + 6]], IRON, far ? 2 : 3);
  const toe = Q([foot[0] + 17, foot[1] - lift]), heel = Q([foot[0] - 9, foot[1] - lift]);
  pillowPoly(L, [[heel[0], heel[1]], [heel[0] - 1, heel[1] - 11], [ank[0] + 4, ank[1] - 4], [toe[0] - 2, toe[1] - 8], [toe[0] + 2, toe[1] - 3], [toe[0], toe[1]]], IRON, { r: 4, bias: b });
}
function arm(L, Q, sk, ik, hand, far, fist = 1) {
  const b = far ? -0.18 : 0, sh = Q(far ? sk.shF : sk.shN), el = Q(ik.mid), wr = Q(ik.end);
  seg(L, sh, el, 21, 16, IRON, b - 0.1);
  seg(L, el, wr, 15, 19, IRON, b - 0.06);
  orb(L, el[0], el[1], 7, 7, IRON, b);
  // the gauntlet: a fist round the grip
  const u = unit(el, wr), n = perp(u), c = add(wr, u, 5);
  pillowShapes(L, [[c[0], c[1], 11, 11], [[wr[0] - n[0] * 7, wr[1] - n[1] * 7], [wr[0] + n[0] * 7, wr[1] + n[1] * 7], [c[0] + u[0] * 8 + n[0] * 6, c[1] + u[1] * 8 + n[1] * 6], [c[0] + u[0] * 8 - n[0] * 6, c[1] + u[1] * 8 - n[1] * 6]]], IRON, { r: 5, bias: b + 0.05 });
  if (fist) for (let k = -1; k <= 1; k++) { const q = add(add(c, u, 7), n, k * 4); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, IRON[far ? 3 : 4]); }
}
function pauldron(L, Q, sk, far) {
  const s = Q(far ? sk.shF : sk.shN), u = sk.up;
  const pts = [[-15, 6], [-13, -6], [-4, -12], [9, -10], [16, -2], [15, 8], [4, 12], [-8, 12]].map(([a, b]) => [s[0] + a * 1.3, s[1] + b * 1.15 - 2]);
  pillowPoly(L, pts, IRON, { r: 7, bias: far ? -0.15 : 0.04 });
  // gold edge along the bottom lames
  for (let k = 0; k < 3; k++) { const y = s[1] + 4 + k * 3; L.hline(Math.round(s[0] - 13 + k), Math.round(s[0] + 13 - k), Math.round(y), far ? GOLD[1] : k ? IRON[2] : GOLD[2]); }
}
function torso(L, Q, sk, p) {
  const n = Q(sk.neck), c = Q(sk.chest), w = Q(sk.waist), h = Q(sk.hip), f = sk.fwd, u = sk.up;
  const at = (base, a, b) => { const q = add(add(base, f, a), u, b); return Q(q); };
  // the cuirass: broad at the breast, drawn in at the waist
  const pts = [at(sk.neck, -30, -4), at(sk.neck, 22, -2), at(sk.chest, 32, 4), at(sk.waist, 22, 0), at(sk.hip, 19, 2), at(sk.hip, -21, 2), at(sk.waist, -25, 0), at(sk.chest, -34, 2)];
  pillowPoly(L, pts, IRON, { r: 16, bias: -0.06, tex: clusters(5, 0.05, 3) });
  // the ridge down the breast and a gold rim at the neck and the waist
  const r0 = at(sk.neck, 6, -2), r1 = at(sk.waist, 8, 0); L.line(r0[0], r0[1], r1[0], r1[1], IRON[4]); L.line(r0[0] + 1, r0[1], r1[0] + 1, r1[1], IRON[2]);
  const g = (a, b) => { const q0 = at(a[0], a[1], a[2]), q1 = at(b[0], b[1], b[2]); L.line(q0[0], q0[1], q1[0], q1[1], GOLD[3]); L.line(q0[0], q0[1] + 1, q1[0], q1[1] + 1, GOLD[1]); };
  g([sk.waist, -19, 1], [sk.waist, 17, 1]);
  // the fauld and a skirt of mail to mid thigh
  const sk0 = [at(sk.hip, -23, 0), at(sk.hip, 21, 0), at(sk.hip, 26, -30), at(sk.hip, 4, -34), at(sk.hip, -25, -31)];
  pillowPoly(L, sk0, IRON, { r: 6, bias: -0.12, fn: (x, y, col) => ((x >> 1) + (y >> 1)) & 1 ? col : IRON[Math.max(0, IRON.indexOf(col) - 1)] });
  for (let k = 0; k < 2; k++) { const a = at(sk.hip, -19, -2 - k * 6), b = at(sk.hip, 17, -2 - k * 6); L.line(a[0], a[1], b[0], b[1], k ? IRON[3] : GOLD[2]); }
  // the chains crossed over his breast, each padlocked
  const c0 = at(sk.neck, -20, -6), c1 = at(sk.waist, 16, 2), c2 = at(sk.neck, 14, -5), c3 = at(sk.waist, -16, 2);
  chainAlong(L, [c0, mid(c0, c1, 0.5), c1], 7, LINK); chainAlong(L, [c2, c3], 7, LINK, { bias: -0.1 });
  const lk = mid(c0, c1, 0.55); pillowShapes(L, [[lk[0], lk[1] + 2, 5, 5]], GOLD, { r: 3 }); L.rect(Math.round(lk[0]) - 1, Math.round(lk[1]) + 1, 2, 3, GOLD[0]);
}
function fur(L, Q, sk) {
  // the collar of dark fur over his shoulders, in tufts
  const n = sk.neck, f = sk.fwd, u = sk.up, at = (a, b) => Q(add(add(n, f, a), u, b));
  const shapes = []; for (let k = -4; k <= 3; k++) { const q = at(k * 8 - 4, -2 - Math.abs(k + 0.5) * 1.8 + (k & 1) * 2); shapes.push([q[0], q[1], 10, 8]); }
  pillowShapes(L, shapes, FUR, { r: 5, bias: 0.05, tex: clusters(3, 0.18, 9) });
}
function head(L, Q, sk, p) {
  const c = Q(sk.head), t = p.head, hd = (a, b) => { const v = rot([a * 1.25, b * 1.25], t); return [c[0] + v[0], c[1] + v[1]]; };
  // hair hanging lank behind, then the long gaunt face, the forked beard, the coronet
  pillowPoly(L, [hd(-13, -12), hd(-4, -16), hd(-3, -4), hd(-7, 12), hd(-10, 20), hd(-15, 19), hd(-15, 4)], HAIR, { r: 5, bias: 0.1, tex: clusters(3, 0.15, 4) });
  pillowShapes(L, [[...hd(1, -2), 12, 15], [hd(-6, 6), hd(13, 4), hd(10, 15), hd(2, 19 + p.jaw), hd(-6, 12)]], SKIN, { r: 7, bias: 0.06 });
  pillowPoly(L, [hd(-2, 12), hd(11, 12), hd(9, 22 + p.jaw), hd(5, 30 + p.jaw), hd(3, 24 + p.jaw), hd(0, 28 + p.jaw), hd(-3, 18)], BEARD, { r: 3, tex: clusters(2.5, 0.12, 5) });
  // brow, deep sockets with embers in them, the hooked nose, the mouth
  const e1 = hd(6, -1), e2 = hd(-2, 0);
  for (const [q, w] of [[e1, 4], [e2, 3]]) { L.rect(Math.round(q[0] - w / 2), Math.round(q[1]) - 1, w, 3, SKIN[0]); }
  L.rect(Math.round(e1[0]) - 1, Math.round(e1[1]), 2, 2, FL[3]); L.rect(Math.round(e2[0]), Math.round(e2[1]), 2, 1, FL[2]);
  const br = hd(-4, -4), br2 = hd(9, -4); L.line(br[0], br[1], br2[0], br2[1], SKIN[1]);
  const no = hd(10, 1), nt = hd(14, 7); L.line(no[0], no[1], nt[0], nt[1], SKIN[3]); L.px(nt[0] - 1, nt[1] + 1, SKIN[1]); L.px(nt[0], nt[1] + 1, SKIN[1]);
  const m0 = hd(3, 12), m1 = hd(11, 11 + p.jaw * 0.5); L.line(m0[0], m0[1], m1[0], m1[1], SKIN[0]); if (p.jaw > 2) L.rect(Math.round(m0[0]) + 2, Math.round(m0[1]) + 1, 5, Math.round(p.jaw), GORE.blood[0]);
  const ch = hd(9, 6); L.rect(Math.round(ch[0]) - 2, Math.round(ch[1]), 3, 2, SKIN[1]);
  // the coronet: an iron band, a gold rim, V points
  const b0 = hd(-13, -10), b1 = hd(13, -9); const band = [b0, b1, hd(13, -15), hd(-13, -16)];
  plate(L, band, IRON, 3);
  L.line(b0[0], b0[1], b1[0], b1[1], GOLD[3]);
  for (const [a, hgt] of [[-11, 9], [-3, 12], [5, 12], [12, 9]]) { const q0 = hd(a - 3, -15), q1 = hd(a, -15 - hgt), q2 = hd(a + 3, -15); plate(L, [q0, q1, q2], IRON, 3); L.px(q1[0], q1[1], GOLD[3]); }
}

// the whole figure (without the mantle) for a pose
function body(p) {
  const F = frame(W, H, OX, OY), sk = skeleton(p), Q = (q) => F.P(q);
  F.part((L) => arm(L, Q, sk, sk.armF, p.hF, true, p.fist), {});
  F.part((L) => pauldron(L, Q, sk, true), {});
  F.part((L) => leg(L, Q, sk.hipF, sk.legF, p.fF, p.liftF, true), { sep: IRON[0] });
  F.part((L) => leg(L, Q, sk.hipN, sk.legN, p.fN, p.liftN, false), { sep: IRON[0] });
  F.part((L) => torso(L, Q, sk, p), { sep: IRON[0] });
  F.part((L) => head(L, Q, sk, p), { sep: INK0 });
  F.part((L) => fur(L, Q, sk), { sep: FUR[0] });
  F.part((L) => pauldron(L, Q, sk, false), { sep: IRON[0] });
  F.part((L) => arm(L, Q, sk, sk.armN, p.hN, false, p.grip), { sep: IRON[0] });
  finish(F);
  const hand = sk.armN.end, hu = unit(sk.armN.mid, hand), grip = add(hand, hu, 8);
  return { F, hand: grip, head: add(sk.head, [6, -1]), hip: sk.hip, neck: sk.neck };
}
const INK0 = C('#140d1f');

// the mantle: hung from the shoulders, falling down his back to the calves, its hem swept by how he moves
function mantle(p) {
  const F = frame(W, H, OX, OY), sk = skeleton(p), Q = (q) => F.P(q), u = sk.up, f = sk.fwd, sw = p.mant || 0;
  const at = (b, a, c) => add(add(b, f, a), u, c);
  // from the collar over both shoulders, down his back, flaring out behind to a hem at the calves; swept back by motion
  const hem = Math.min(-10, sk.hip[1] + 80), hx = sk.hip[0];
  const pts = [at(sk.neck, 20, 6), at(sk.shF, 12, -4), at(sk.chest, 26, -14), [hx + 20 - sw * 6, hem - 10 - sw * 10], [hx + 6 - sw * 10, hem - sw * 12],
    [hx - 20 - sw * 22, hem + 2 - sw * 18], [hx - 44 - sw * 40, hem - 6 - sw * 34], [hx - 54 - sw * 44, hem - 24 - sw * 40], at(sk.chest, -44 - sw * 10, -6), at(sk.shN, -14, 6), at(sk.neck, -24, 8)];
  F.part((L) => {
    const qs = pts.map(Q), h0 = Q(sk.neck);
    pillowPoly(L, qs, RED, { r: 16, bias: -0.04, tex: (x, y) => { const d = Math.max(0, y - h0[1]) / 160; return Math.sin((x - h0[0]) * 0.16 + d * 2.5) * (0.06 + d * 0.16); } });
    // a broad lining turned out at the trailing edge, and the gold hem
    for (let k = 4; k < 8; k++) { const a = qs[k], b = qs[k + 1]; L.line(a[0], a[1], b[0], b[1], GOLD[2]); L.line(a[0], a[1] - 1, b[0], b[1] - 1, GOLD[1]); }
  });
  finish(F);
  return F;
}

// ---------------------------------------------------------------- poses of every animation
const IDLE = [P({}), P({ hip: [0, -91], hN: [-30, -61], hF: [30, -79] }), P({ hip: [0, -90], lean: 4, hN: [-30, -60], hF: [31, -78], head: -2 }), P({ hip: [0, -91], hN: [-30, -61] })];
// the walk: ten frames, five px a frame; the planted foot slides back exactly that much
function walkPose(i) {
  const ph = i / 10, st = 50, s = (q) => ((q % 1) + 1) % 1;
  const foot = (q) => { q = s(q); if (q < 0.6) return [lerp(st / 2, -st / 2, q / 0.6), 0]; const k = (q - 0.6) / 0.4; return [lerp(-st / 2, st / 2, k), Math.sin(k * Math.PI) * 12]; };
  const a = foot(ph), b = foot(ph + 0.5), bob = Math.abs(Math.sin(ph * Math.PI * 2)) * 3;
  return P({ hip: [2, -92 + bob], lean: 5, fN: [a[0] - 2, 0], liftN: a[1], fF: [b[0] + 4, 0], liftF: b[1], hN: [-30 - a[0] * 0.3, -62 + bob], hF: [30 - b[0] * 0.4, -80 + bob], mant: 0.15 + Math.sin(ph * Math.PI * 4) * 0.05, head: Math.sin(ph * Math.PI * 2) * 1.5 });
}
const LASH = keyed([
  [5, P({}), 'io'],
  [7, P({ hip: [-6, -88], lean: -10, hN: [-38, -196], hF: [40, -120], head: -6, fN: [-20, 0], fF: [20, 0], mant: 0.2 }), 'out'],    // the chain arm up behind his head
  [10, P({ hip: [-8, -86], lean: -14, hN: [-50, -214], hF: [44, -126], head: -8, fN: [-20, 0], fF: [20, 0], mant: 0.25 }), 'io'],    // held: the tell
  [4, P({ hip: [8, -84], lean: 10, hN: [10, -214], hF: [26, -100], head: 2, fN: [-24, 0], fF: [26, 0], mant: 0.4 }), 'in'],          // over the top
  [8, P({ hip: [16, -80], lean: 24, hN: [70, -92], hF: [-4, -86], head: 8, fN: [-26, 0], fF: [30, 0], mant: 0.6, jaw: 3 }), 'out'],   // the crack: arm down and out
  [14, P({ hip: [14, -82], lean: 20, hN: [76, -70], hF: [-2, -84], head: 6, fN: [-26, 0], fF: [30, 0], mant: 0.5 }), 'io'],           // held, long
  [12, P({}), 'io'],
]);
const SPIN = [0, 1, 2, 3].map((k) => { const a = (k / 4) * Math.PI * 2; return P({ hip: [-2, -90], lean: 0, hN: [-24 + Math.cos(a) * 16, -128 + Math.sin(a) * 26], hF: [34, -84], head: -2, mant: 0.1 }); });
const HURL = [P({ hip: [6, -88], lean: 14, hN: [78, -150], hF: [-10, -96], fN: [-24, 0], fF: [28, 0], mant: 0.4, jaw: 2 }), P({ hip: [8, -88], lean: 12, hN: [82, -146], hF: [-12, -98], fN: [-24, 0], fF: [28, 0], mant: 0.35 })];
const HAUL = [P({ hip: [-10, -86], lean: -12, hN: [24, -128], hF: [30, -122], fN: [-30, 0], fF: [24, 0], mant: 0.3, head: -4 }), P({ hip: [-14, -84], lean: -16, hN: [-2, -122], hF: [6, -118], fN: [-32, 0], fF: [22, 0], mant: 0.35, head: -6, jaw: 2 })];
const SLAM = keyed([
  [5, P({}), 'io'],
  [9, P({ hip: [-4, -96], lean: -10, hN: [-14, -228], hF: [6, -232], head: -8, fN: [-18, 0], fF: [22, 0], mant: 0.15, grip: 1 }), 'out'],   // both fists up over his head
  [12, P({ hip: [-6, -98], lean: -14, hN: [-18, -236], hF: [2, -238], head: -10, fN: [-18, 0], fF: [22, 0], mant: 0.15, jaw: 3 }), 'io'],
  [5, P({ hip: [12, -66], lean: 46, hN: [66, -14], hF: [78, -16], head: 14, fN: [-26, 0], fF: [28, 0], mant: 0.7, jaw: 4 }), 'in'],    // down onto the paving
  [16, P({ hip: [12, -64], lean: 48, hN: [68, -10], hF: [80, -12], head: 16, fN: [-26, 0], fF: [28, 0], mant: 0.5, jaw: 2 }), 'io'],
  [12, P({}), 'io'],
]);
const ROAR = keyed([
  [6, P({}), 'io'],
  [10, P({ hip: [-2, -80], lean: 24, hN: [20, -50], hF: [36, -52], head: 14, fN: [-20, 0], fF: [22, 0], mant: 0.1 }), 'out'],      // hunched, gathering
  [6, P({ hip: [-4, -96], lean: -12, hN: [-78, -168], hF: [74, -176], head: -16, fN: [-22, 0], fF: [24, 0], mant: 0.8, jaw: 6 }), 'out'],   // up, arms wide, roaring
  [30, P({ hip: [-4, -97], lean: -13, hN: [-80, -172], hF: [76, -180], head: -18, fN: [-22, 0], fF: [24, 0], mant: 0.9, jaw: 7 }), 'io'],
  [12, P({}), 'io'],
]);
const DEATH = [
  P({ hip: [-8, -88], lean: -12, hN: [-40, -120], hF: [40, -110], head: -14, jaw: 5, fN: [-22, 0], fF: [12, 0] }),                       // struck back
  P({ hip: [-12, -84], lean: -16, hN: [-44, -96], hF: [30, -96], head: -18, jaw: 6, fN: [-26, 0], fF: [8, 0] }),
  P({ hip: [-4, -62], lean: 6, hN: [-16, -40], hF: [40, -40], head: 8, jaw: 3, fN: [-38, 0], liftN: 0, fF: [26, 0] }),                  // down on one knee
  P({ hip: [0, -54], lean: 22, hN: [30, -8], hF: [50, -10], head: 16, jaw: 2, fN: [-40, 0], fF: [20, 0], grip: 0 }),                     // a hand on the stones
  P({ hip: [-4, -40], lean: 58, hN: [70, -6], hF: [86, -8], head: 20, jaw: 2, fN: [-44, 0], fF: [-30, 0], grip: 0, fist: 0 }),           // falling
  P({ hip: [-8, -18], lean: 84, hN: [96, -6], hF: [112, -4], head: 10, jaw: 1, fN: [-70, 0], fF: [-60, 0], grip: 0, fist: 0 }),          // face down on the paving
];

// ---------------------------------------------------------------- the things the game draws round him
// a chain link seen at angle a (deg, 0 = along +x), face on (ring) or edge on (bar); 16 angles over a half turn
function links(pk) {
  for (let i = 0; i < 16; i++) for (const face of [0, 1]) {
    const a = (i / 16) * 180, u = dir(90 - a), img = new Img(20, 20);
    link(img, 10, 10, [u[0], u[1]], 9, LINK, face, { t: 2.2, w: 6 });
    const tmp = { img }; img.outline(INK0);
    pk.put(`link${face}_${i}`, img, 10, 10, face ? 'link face' : 'link edge');
  }
}
// the hook on the end of his chain, pointing along angle a (16 directions round the clock)
function hooks(pk) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 360, img = new Img(40, 40), c = [20, 20], u = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], n = perp(u);
    const pt = (s, t) => [c[0] + u[0] * s + n[0] * t, c[1] + u[1] * s + n[1] * t];
    // the eye, the shank, the barbed bend
    orb(img, ...pt(-9, 0), 4, 4, LINK, 0.1, (x, y, uu, vv, col) => (uu * uu + vv * vv < 0.25 ? 0 : col));
    rib(img, [pt(-6, 0), pt(6, 0), pt(10, 3), pt(10, 8), pt(6, 11), pt(2, 9)], [5, 5, 5, 4, 3, 2], LINK, 0.05);
    for (const q of [pt(2, 9), pt(4, 6)]) img.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, STEEL[3]);
    img.outline(INK0); pk.put('hook' + i, img, 20, 20, 'hook');
  }
}
// a gibbet cage: iron hoops and bars round a hollow, a ring on top; tilted t deg (0 hanging straight)
function cage(t, broken = false) {
  const img = new Img(64, 76), c = [32, 38], R = rot, pt = (x, y) => { const v = R([x, y], t); return [c[0] + v[0], c[1] + v[1]]; };
  const bars = [-15, -8, 0, 8, 15];
  if (!broken) {
    // back bars (darker), the hollow, the front bars, the hoops
    for (const x of bars) seg(img, pt(x * 0.8, -24), pt(x * 0.8, 22), 2, 2, IRON, -0.3);
    for (const x of bars) { const a = pt(x, -22 + Math.abs(x) * 0.25), b = pt(x, 26 - Math.abs(x) * 0.2); seg(img, a, b, 3, 3, LINK, x > 0 ? 0.08 : -0.06); }
    for (const y of [-22, -6, 12, 26]) { const pts = []; for (let k = 0; k <= 8; k++) { const x = -17 + k * 4.25; pts.push(pt(x, y + Math.abs(x) * (y < 0 ? 0.25 : -0.2) * 0.4)); } rib(img, pts, pts.map(() => 3), LINK, 0.12); }
    const top = pt(0, -26); seg(img, pt(-12, -22), top, 3, 3, LINK); seg(img, pt(12, -22), top, 3, 3, LINK);
    orb(img, ...pt(0, -31), 4, 4, LINK, 0.1, (x, y, uu, vv, col) => (uu * uu + vv * vv < 0.2 ? 0 : col));
  } else {
    // smashed open on the stones: a hoop, bent bars splayed
    for (const [x0, y0, x1, y1] of [[-24, 30, -8, 6], [-10, 32, 0, 10], [4, 32, 20, 14], [16, 30, 30, 22], [-2, 30, -20, 18]]) seg(img, pt(x0, y0), pt(x1, y1), 3, 3, LINK, 0);
    const pts = []; for (let k = 0; k <= 10; k++) { const x = -26 + k * 5.4; pts.push(pt(x, 30 - Math.sin((k / 10) * Math.PI) * 4)); } rib(img, pts, pts.map(() => 3), LINK, 0.1);
  }
  img.outline(INK0); return img;
}
// the gibbet's timbers: an upright post, the arm with its brace (the arena's ledges lie along the arms' tops)
function timbers(pk) {
  const WOOD = ENV.wood;
  // a post of the gallows frame: 24 px wide, up to the beam's top (192), iron straps every so often
  const post = new Img(28, 196); pillow(post, [2, 0, 26, 196], (x, y) => x >= 3 && x <= 24, WOOD, { r: 8, tex: (x, y) => Math.sin(x * 1.3) * 0.08 + clusters(4, 0.08, 2)(x, y) });
  for (let y = 40; y < 190; y += 56) { post.rect(2, y, 24, 4, IRON[2]); post.hline(3, 24, y, IRON[4]); }
  post.outline(INK0); pk.put('post', post, 14, 196, 'timbers');
  // an arm: 16 px deep, n px long, drawn from its left end
  for (const n of [192]) {
    const arm = new Img(n + 4, 20); pillow(arm, [1, 1, n + 2, 18], (x, y) => y >= 2 && y <= 15 && x >= 2 && x <= n + 1, WOOD, { r: 6, bias: 0.04, tex: (x, y) => Math.sin(y * 1.7 + x * 0.05) * 0.07 });
    for (let x = 12; x < n; x += 40) arm.rect(x, 2, 4, 14, IRON[2]);
    arm.outline(INK0); pk.put('arm' + n, arm, 2, 2, 'timbers');
  }
  // a brace: from the post up to under the arm, at 45 deg, 48 px each way
  for (const s of [1, -1]) {
    const b = new Img(60, 60); rib(b, [[s > 0 ? 4 : 56, 56], [s > 0 ? 52 : 8, 8]], [7, 7], WOOD, 0); b.outline(INK0);
    pk.put(s > 0 ? 'braceR' : 'braceL', b, s > 0 ? 4 : 56, 56, 'timbers');
  }
  // a market stall: two posts, a counter of boards, an awning sloped down to the front (its top is the arena's ledge)
  { const st = new Img(140, 66), RD = ENV.carpet;
    for (const x of [8, 128]) pillow(st, [x - 4, 8, x + 4, 65], (X, Y) => X >= x - 3 && X <= x + 3 && Y >= 10, WOOD, { r: 3 });
    pillow(st, [2, 38, 138, 52], (X, Y) => Y >= 40 && Y <= 50 && X >= 4 && X <= 136, WOOD, { r: 4, bias: 0.05, tex: (X) => (X % 23 < 2 ? -0.2 : 0) });
    pillowPoly(st, [[0, 2], [140, 2], [140, 6], [134, 20], [6, 20], [0, 6]], RD, { r: 6, tex: (X) => (Math.floor(X / 14) & 1 ? -0.14 : 0) });
    for (let x = 6; x < 134; x += 14) st.rect(x, 18, 8, 4, RD[2]);
    for (const [x, c] of [[30, ENV.wood], [58, ZOMBIE.gambeson], [88, ENV.bronze], [110, ZOMBIE.rag]]) pillowShapes(st, [[x, 34, 9, 6], [x + 12, 36, 7, 4]], c, { r: 4 });
    st.outline(INK0); pk.put('stall', st, 70, 66, 'timbers'); }
  // the chain a cage hangs by is the game's links; a pulley block on the arm
  const blk = new Img(16, 16); pillowShapes(blk, [[8, 8, 6, 6]], IRON, { r: 4 }); blk.rect(7, 7, 2, 2, IRON[0]); blk.outline(INK0); pk.put('block', blk, 8, 3, 'timbers');
}
// the mantle where it lies after he tears it off, and as it flies
function fallen(pk) {
  const lie = new Img(120, 30); pillowShapes(lie, [[[4, 28], [20, 14], [44, 10], [70, 6], [98, 12], [116, 26]], [60, 22, 40, 8]], RED, { r: 6, tex: (x, y) => Math.sin(x * 0.4) * 0.15 });
  lie.hline(4, 116, 28, GOLD[2]); lie.outline(INK0); pk.put('mantle_lie', lie, 60, 29, 'mantle');
  for (let k = 0; k < 3; k++) {
    const img = new Img(110, 110), a = k * 50;
    const pts = [[-40, -30], [10, -44], [44, -16], [30, 26], [-8, 40], [-44, 14]].map(([x, y]) => { const v = rot([x, y * (0.7 + k * 0.15)], a); return [55 + v[0], 55 + v[1]]; });
    pillowPoly(img, pts, RED, { r: 10, tex: (x, y) => Math.sin(x * 0.4 + k) * 0.15 }); img.outline(INK0); pk.put('mantle_fly' + k, img, 55, 55, 'mantle');
  }
}
// sparks off the paving where the chain bites, and the eyes' burn in his rage
function bits(pk) {
  for (let k = 0; k < 3; k++) { const img = new Img(24, 16); for (let j = 0; j < 5; j++) { const a = -0.3 - j * 0.6 + k * 0.2, r = 4 + ((j * 7 + k * 3) % 6); img.rect(Math.round(12 + Math.cos(a) * r), Math.round(14 + Math.sin(a) * r), 2, 2, FL[3 + (j & 1)]); } pk.put('spark' + k, img, 12, 14, 'fx'); }
  for (let k = 0; k < 2; k++) { const img = new Img(16, 12); glow(img, 8, 6, 7 + k, [FL[1], FL[2], FL[3], FL[4]], { k: 0.9, ry: 4 + k }); img.rect(7, 5, 3, 2, FL[5]); pk.put('eyes' + k, img, 8, 6, 'fx'); }
  // the crack where a cage hits: dust cloud frames
  for (let k = 0; k < 4; k++) { const img = new Img(64, 40); for (let j = 0; j < 6; j++) { const x = 32 + (j - 2.5) * (6 + k * 3), y = 36 - Math.abs(j - 2.5) * (2 + k) - k * 2; img.ellipse(x, y, 5 + k * 2, 4 + k, ENV.stone[clamp(5 - k, 2, 6)]); } pk.put('dust' + k, img, 32, 38, 'fx'); }
}

export function pack() {
  const pk = new Pack('chainmarket');
  const put = (name, poses, durs, loop = false) => {
    const list = [], ml = [];
    poses.forEach((p, i) => { const b = body(p); list.push({ F: b.F, dur: durs[i] ?? durs, hand: b.hand, head: b.head }); ml.push({ F: mantle(p), dur: durs[i] ?? durs }); });
    pk.anim(name, list, loop, ['hand', 'head'], { noSheet: true }); pk.anim('mantle_' + name, ml, loop, [], { noSheet: true });
    list.forEach((f, i) => { const c = new Img(W, H); c.blit(ml[i].F.img, 0, 0); c.blit(f.F.img, 0, 0); pk.row(name).items.push({ img: c, ox: OX, oy: OY, name: i + ':' + f.dur }); });
  };
  put('idle', IDLE, [12, 10, 12, 10], true);
  put('walk', Array.from({ length: 10 }, (_, i) => walkPose(i)), Array(10).fill(6), true);
  put('lash', [0, 6, 12, 15, 19, 24, 33, 46].map((t) => LASH.at(t)), [8, 8, 18, 4, 4, 8, 10, 10]);
  put('spin', SPIN, [5, 5, 5, 5], true);
  put('hurl', HURL, [6, 30]);
  put('haul', HAUL, [8, 30]);
  put('slam', [0, 7, 14, 27, 30, 40, 52].map((t) => SLAM.at(t)), [8, 10, 14, 3, 12, 10, 10]);
  put('roar', [0, 8, 16, 20, 40, 60].map((t) => ROAR.at(t)), [6, 8, 6, 30, 12, 10]);
  put('death', DEATH, [10, 14, 18, 14, 8, 60]);
  links(pk); hooks(pk);
  for (let i = 0; i < 9; i++) { const t = -60 + i * 15; pk.put('cage' + i, cage(t), 32, 7, 'cage'); }   // the ring at the top is the hanging point
  pk.put('cage_broken', cage(0, true), 32, 68, 'cage');
  timbers(pk); fallen(pk); bits(pk);
  return pk;
}
export const bake = () => pack().bake();
