import {harness} from './_recast.mjs';
// The Gaol (src/foes/gaol.js, atlas foe_gaol): the castle's prisoners and the people who keep them. Living bodies on
// the two-legged rig: limbs as lit cylinders in cloth and skin, the torso as one ribbon so a lean bends the whole coat,
// a head built at its own angle (cranium, jaw, nose, an eye; then a hood, a cap, a mask over it), and each kind's
// tools in its hands: a ball and chain, a headsman's axe, a branding iron, a catchpole and lantern, a noose, a cat, a
// censer, a crossbow. The Iron Widow is no body at all: an iron maiden that hops, built from plates.
//   node tools/art/foes/gaol.mjs [outDir] [kind] [scale]   contact sheets
import os from 'node:os';
import { Pack, Frame, ribbon, dir, add, clamp, lerp, hash, INK, ENV, ZOMBIE, HERO, GORE, FD, WHITE,
  tone, lit, seg, bar, ball, dot, sweep, clipFloor, body, gait, kf, unit, perp, rot, headings, puff, flame, LIGHT } from './_dead.mjs';

const SK = FD.skin, SKR = FD.skinR, SA = FD.sack, HO = FD.hood, HE = FD.hemp, EB = FD.ebony, PA = FD.parch, IR = ENV.iron, WD = ENV.wood, FL = ENV.flame;
const LE = HERO.leather, ST = HERO.steel, BT = ZOMBIE.boot, GB = ZOMBIE.gambeson, BL = GORE.blood, RU = ZOMBIE.rust;
const dark = (R, k = 1) => R.map((_, i) => R[Math.max(0, i - k)]);
const LS = (n) => Math.sign(n[0] * LIGHT[0] + n[1] * LIGHT[1]) || 1;

// ------------------------------------------------------------------------------------------------ the body
// kit: d (proportions), sc (thickness), skin, sleeve / fore (upper and lower arm), leg / shin, boot (null: bare feet),
// tw (torso widths hip, waist, chest, shoulders), coat (torso ramp) or torsoFn, cap(L, c, p, s) over the head, and
// hooks under / back / front / over (F, g, p, T), held(L, g, p, T, near)
const MAN = { T: 17, UA: 10, FA: 9.5, TH: 12.5, SH: 12.5, ANK: 2.5, shD: 2.6, shN: 1.4, shF: -1.8, hipN: 1, hipF: -1.2, neck: 2.4 };
const big = (s) => Object.fromEntries(Object.entries(MAN).map(([k, v]) => [k, v * s]));
const HIP = (d) => d.TH + d.SH - 1 + d.ANK;
// a two-handed grip (the far hand finds the haft behind the near one), or the near hand reaching to a point
function prep(k, p) {
  const d = k.d;
  if (p.two) { const g0 = body(d, p), u = dir(p.two.a), q = add(g0.armN.hand, u, -(p.two.back ?? 8)); p = { ...p, afT: [q[0], -q[1], p.two.bend ?? 1] }; }
  if (p.reach) { const g0 = body(d, { ...p, anT: null }), sh = g0.armN.sh, tg = [p.reach[0], -p.reach[1]], u = unit(sh, tg), n = Math.min(d.UA + d.FA - 1.2, Math.hypot(tg[0] - sh[0], tg[1] - sh[1])); const h = add(sh, u, n); p = { ...p, anT: [h[0], -h[1], p.reach[2] ?? 1] }; }
  return k.prep ? k.prep(p, d) : p;
}
// a head built where it sits: c is the middle of the skull; s its scale; o.tilt -1 up, 1 down
function headOf(L, c, k, p) {
  const s = k.sc || 1, R = k.skin, t = p.head === 'up' ? -1 : p.head === 'down' ? 1 : 0, gaunt = k.gaunt ? 0.5 : 0;
  ball(L, c[0] - 0.3 * s, c[1] - 0.2 * s, 3.5 * s, 3.9 * s, R);
  ball(L, c[0] + (1.5 - gaunt) * s, c[1] + (2.3 + t * 0.6) * s, (2.6 - gaunt) * s, 1.9 * s, R, { bias: -0.05 });
  const nz = [c[0] + 3.4 * s, c[1] + (0.4 + t) * s]; dot(L, nz, R[4]); dot(L, [nz[0], nz[1] + 1], R[2]); if (s > 1.15) dot(L, [nz[0] + 1, nz[1] + 1], R[3]);
  dot(L, [c[0] - 0.8 * s, c[1] + 0.6 * s], R[2]);   // ear
  if (!p.noEye) dot(L, [c[0] + 1.7 * s, c[1] + (-0.6 + t * 0.6) * s], k.eyeC || INK);
  if (p.mouth) L.rect(Math.round(c[0] + 1.6 * s), Math.round(c[1] + (2.6 + t * 0.6) * s), 2, p.mouth, BL[0]);
  if (k.hair) k.hair(L, c, p, s, t);
}
const lim = (L, a, b, w0, w1, R, o) => seg(L, a, b, w0, w1, R, 0.06, o);
export function man(k, pose) {
  const p = prep(k, { ...k.base, ...pose }), F = new Frame(k.fw || 112, k.fh || 100, k.fox || 52, k.foy || 88), g = body(k.d, p), T = (q) => F.P(q), s0 = k.sc || 1;
  const hk = (name) => k[name] && k[name](F, g, p, T), sep = INK;
  const kit=harness(F,g,p,T);
  kit?.back();
  const arm = (L, a, far) => {
    if(kit)return kit.arm(L,a,far);
    const S = far ? dark(k.sleeve) : k.sleeve, Fo = far ? dark(k.fore || k.sleeve) : k.fore || k.sleeve, Hn = far ? dark(k.skin) : k.skin;
    lim(L, T(a.sh), T(a.el), 3.8 * s0, 3.2 * s0, S); ball(L, ...T(a.sh), 2.1 * s0, 2.1 * s0, S); lim(L, T(a.el), T(a.hand), 3.1 * s0, 2.6 * s0, Fo);
    if (k.cuff) k.cuff(L, T(a.el), T(a.hand), far); const h = T(a.hand); ball(L, h[0], h[1], 1.7 * s0, 1.7 * s0, Hn);
  };
  const leg = (L, a, far) => {
    if(kit)return kit.leg(L,a,far);
    const Lg = far ? dark(k.leg) : k.leg, Sh = far ? dark(k.shin || k.leg) : k.shin || k.leg, Bo = k.boot ? (far ? dark(k.boot) : k.boot) : (far ? dark(k.skin) : k.skin);
    const an = T(a.ankle), toe = add(an, [3.6 * s0 + (a.pitch > 14 ? -1 : 0), (a.pitch > 14 ? 1.6 : 1.4) * s0 + (k.boot ? 0 : 0.2)]);
    lim(L, T(a.root), T(a.knee), 4.6 * s0, 3.9 * s0, Lg); lim(L, T(a.knee), an, 3.8 * s0, 3 * s0, Sh);
    lim(L, add(an, [-0.6 * s0, 0.4 * s0]), toe, (k.boot ? 3.4 : 2.6) * s0, (k.boot ? 2.4 : 1.8) * s0, Bo, { flat: true });
    if (k.ankle) k.ankle(L, an, far);
  };
  hk('under');
  if (k.held) F.part((L) => k.held(L, g, p, T, false));
  F.part((L) => arm(L, g.armF, true), { sep });
  F.part((L) => leg(L, g.legF, true), { sep });
  hk('back');
  F.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  F.part((L) => { // the torso: one ribbon from the hips to the neck, the coat's light falling across it
    if(kit)return kit.chest(L);
    const P = (u, v) => T(g.at(u, v)), Tt = k.d.T, tw = (k.tw || [9, 8, 10, 9]).map((w) => w * s0);
    ribbon(L, [P(-1.2 * s0, -0.3), P(Tt * 0.4, 0.3), P(Tt * 0.78, 0.6), P(Tt + 0.4 * s0, -0.2)], tw, k.torsoFn ? (s, u, x, y, nx, ny) => k.torsoFn(s, u, x, y, nx, ny, p) : (s, u, x, y, nx, ny) => tone(k.coat, lit(s, nx, ny) * 0.92 + 0.04));
  }, { sep, sepAll: true });
  hk('front');
  F.part((L) => { bar(L, T(add(g.neck, g.u2, -1.5)), T(add(g.neck, g.u2, 2.4 * s0)), 3 * s0, k.skin, 2); }, { sep });
  if (!p.noHead) F.part((L) => { if(kit)return kit.head(L,T(g.head));const c = add(T(g.head), [0.6 * s0, -3.4 * s0]); headOf(L, c, k, p); if (k.cap && !p.noCap) k.cap(L, c, p, s0); }, { sep, sepAll: true });
  if (k.held) F.part((L) => k.held(L, g, p, T, true), { sep });
  F.part((L) => arm(L, g.armN, false), { sep, sepAll: true });
  hk('over');
  if (p.smear) F.part((L) => { for (const m of p.smear) sweep(L, T([m.h0[0], -m.h0[1]]), m.a0, T([m.h1[0], -m.h1[1]]), m.a1, m.r, m.w || 4, m.R || HERO.smear, m.in || 0); });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  F.g=g; F.pose=p; F.repose=q=>man(k,q);
  return F;
}
// the common fall: struck back, the knees go, down on the face, and still (the game blinks it out)
function fall(k, H, x = {}, o = {}) {
  const lie = { hip: [6, 3.5 * (k.sc || 1)], lean: 86, curl: 4, head: 'down', an: [110, 10], af: [60, 20], fn: [-16, 0.5, 0], ff: [-19, 1.5, 0], noEye: 1, ...x, ...(o.lie || {}) };
  return { blink: 30, frames: [
    kf(4, { hip: [-2, H + 0.5], lean: -10, curl: -10, head: 'up', mouth: 2, an: [60, 40], af: [110, 20], ...x }),
    kf(5, { hip: [-1, H * 0.66], lean: 18, curl: 14, head: 'down', an: [20, 20], af: [30, 20], fn: [6, 0, 0], ff: [-5, 0, 0], ...x }),
    kf(4, { hip: [2, H * 0.42], lean: 46, curl: 14, head: 'down', an: [60, 20], af: [70, 20], fn: [4, 0, -10], ff: [-9, 0, 20], ...x }),
    kf(3, { ...lie, hip: [5, 6 * (k.sc || 1)], lean: 74 }), kf(4, { ...lie, hip: [6, 2.6 * (k.sc || 1)] }), kf(52, lie),
  ] };
}
const hurt = (k, H, x = {}) => ({ frames: [kf(3, { hip: [-2, H + 0.4], lean: -8, curl: -10, head: 'up', mouth: 2, ...x }), kf(6, { hip: [-3, H], lean: 0, curl: -2, head: 'up', mouth: 1, ...x }), kf(6, {})] });

// jump (3 frames: [0] the crouch before it goes, [1] rising, legs tucked, [2] falling, feet reaching for the floor) and
// land (2: the squash, the recovery) on the two-legged rig; the core plays them for every hop, ledge, gap, drop and
// backstep (src/foes.js manoeuvre). Feet stay on the origin as in idle; a tucked foot is drawn up off it. x: t (how far
// the feet leave the floor in the drawing), arms: false keeps the kind's own arms; hands held at a reach target (a
// haft, a crossbow, a pillory) go with the shoulders; per-frame extras c, r, f (jump), s, e (land) are merged last
function leap(k, H, x = {}) {
  const L0 = k.base.lean || 0, C0 = k.base.curl || 0, t = x.t ?? 1, arm = (an, af) => (x.arms === false ? {} : { an, af }), dl = x.dl ?? 1;
  const sh0 = body(k.d, k.base), keep = (p) => { // a hand at a target rides with its shoulder
    if (x.arms !== false) return p; const g = body(k.d, { ...k.base, ...p }), o = {};
    for (const [n, a] of [['anT', 'armN'], ['afT', 'armF']]) { const q = k.base[n]; if (!q || (x.keep && !x.keep.includes(n))) continue; const d0 = sh0[a].sh, d1 = g[a].sh; o[n] = [q[0] + d1[0] - d0[0], q[1] - (d1[1] - d0[1]), q[2] ?? 1]; }
    return { ...o, ...p };
  };
  const f = (dur, p, e) => kf(dur, keep({ ...p, ...e }));
  return {
    jump: { frames: [
      f(6, { hip: [-1.5, H * 0.76], lean: L0 + 14 * dl, curl: C0 + 6 * dl, head: 'down', mouth: 1, fn: [5, 0, 0], ff: [-6, 0, 0], ...arm([-34, 30], [-24, 34]) }, x.c),
      f(6, { hip: [1, H + 0.5], lean: L0 - 4 * dl, curl: C0 - 4 * dl, head: 'up', mouth: 2, fn: [6, H * 0.36 * t, -10], ff: [-3, H * 0.24 * t, 40], ...arm([140, 30], [118, 34]) }, x.r),
      f(6, { hip: [0, H], lean: L0 + 4 * dl, curl: C0, head: 'level', mouth: 2, fn: [5, H * 0.08 * t, -14], ff: [-4, H * 0.14 * t, 16], ...arm([96, 14], [66, 30]) }, x.f),
    ] },
    land: { frames: [
      f(4, { hip: [0, H * 0.72], lean: L0 + 18 * dl, curl: C0 + 10 * dl, head: 'down', mouth: 2, fn: [6, 0, 0], ff: [-6, 0, 0], ...arm([24, 40], [12, 40]) }, x.s),
      f(6, { hip: [0, H * 0.92], lean: L0 + 6 * dl, curl: C0 + 3 * dl, mouth: 1, fn: [5, 0, 0], ff: [-5, 0, 0] }, x.e),
    ] },
  };
}

// ------------------------------------------------------------------------------------------------ hair and caps
const stubble = (R) => (L, c, p, s) => { for (let x = -3; x <= 1; x++) dot(L, [c[0] + x * s, c[1] - 3.6 * s + Math.abs(x + 1) * 0.3], R[x < -1 ? 0 : 1]); dot(L, [c[0] - 3 * s, c[1] - 2 * s], R[0]); dot(L, [c[0] - 3.2 * s, c[1] - 0.6 * s], R[1]); };
const lank = (R, n = 10) => (L, c, p, s) => { ribbon(L, [[c[0] - 1, c[1] - 4 * s], [c[0] - 3.6 * s, c[1] - 1], [c[0] - 4 * s - (p.sway || 0), c[1] + n * 0.6], [c[0] - 3.4 * s - (p.sway || 0) * 1.4, c[1] + n]], [6, 4, 3.4, 2], (ss, u, x) => (((x >> 1) + (u | 0)) % 3 === 0 ? R[0] : ss > 0.2 ? R[2] : R[1])); ribbon(L, [[c[0] - 2, c[1] - 4 * s], [c[0] + 2.6 * s, c[1] - 3.2 * s]], [2.6, 1.6], () => R[1]); };
// a black executioner's hood over the whole head, two eye-holes, falling to a cape on the shoulders
const hoodBlack = (L, c, p, s) => {
  ball(L, c[0] - 0.2, c[1] - 0.2, 4 * s, 4.4 * s, EB, { lo: 1 });
  ribbon(L, [[c[0] - 3 * s, c[1] + 1 * s], [c[0] - 3.6 * s, c[1] + 6 * s]], [5 * s, 7 * s], (ss) => EB[ss > 0 ? 2 : 1]);
  const e = [c[0] + 1.6 * s, c[1] - 0.6 * s + (p.head === 'down' ? 1 : p.head === 'up' ? -1 : 0)]; L.rect(Math.round(e[0]), Math.round(e[1]), 2, 1, INK); dot(L, [e[0] + 1, e[1]], p.eyeGlow || SKR[4]);
  dot(L, [c[0] + 3.6 * s, c[1] + 0.8 * s], EB[4]);
};
// a monk's cowl, its brow shading the face, the back falling over the shoulders
const cowl = (R) => (L, c, p, s) => {
  ribbon(L, [[c[0] + 3 * s, c[1] - 2.6 * s], [c[0] - 0.6 * s, c[1] - 5 * s], [c[0] - 4.2 * s, c[1] - 1 * s], [c[0] - 4 * s, c[1] + 4 * s], [c[0] - 2 * s, c[1] + 7 * s]], [2.4, 4, 4.4, 4, 3].map((w) => w * s), (ss, u, x, y, nx, ny) => tone(R, lit(ss, nx, ny) * 0.9));
  L.line(Math.round(c[0] + 0.5 * s), Math.round(c[1] - 2.6 * s), Math.round(c[0] + 3 * s), Math.round(c[1] - 2.4 * s), R[0]);
};
const capOf = (R, h = 2) => (L, c, p, s) => { ribbon(L, [[c[0] - 3.8 * s, c[1] - 1 * s], [c[0] - 1, c[1] - 4.2 * s], [c[0] + 2.8 * s, c[1] - 2.6 * s]], [h * s, (h + 1) * s, h * s], (ss, u, x, y, nx, ny) => tone(R, lit(ss, nx, ny) * 0.9)); };
// a morion: a combed iron helmet with a brim turned up fore and aft
const morion = (L, c, p, s) => {
  ball(L, c[0] - 0.4, c[1] - 2.4 * s, 3.8 * s, 2.6 * s, IR, { lo: 1 });
  ribbon(L, [[c[0] - 6 * s, c[1] - 3.4 * s], [c[0] - 0.4, c[1] - 0.8 * s], [c[0] + 5.4 * s, c[1] - 3.2 * s]], [1.4, 1.6, 1.4].map((w) => w * s), (ss) => IR[ss > 0 ? 4 : 3]);
  ribbon(L, [[c[0] - 2.6 * s, c[1] - 4 * s], [c[0] - 0.4, c[1] - 6.6 * s], [c[0] + 2.4 * s, c[1] - 4.2 * s]], [1.2, 2.2, 1.2].map((w) => w * s), (ss) => IR[ss > 0 ? 5 : 3]);
};
// a tall brimmed hat, black, a buckle
const tallHat = (L, c, p, s) => {
  L.poly([[c[0] - 3.4 * s, c[1] - 3 * s], [c[0] + 2.6 * s, c[1] - 3 * s], [c[0] + 2 * s, c[1] - 11 * s], [c[0] - 2.8 * s, c[1] - 11 * s]], (x) => (x > c[0] + 0.5 ? EB[3] : EB[2]));
  ribbon(L, [[c[0] - 5.6 * s, c[1] - 2.6 * s], [c[0] + 4.8 * s, c[1] - 2.8 * s]], [1.6 * s, 1.6 * s], (ss) => EB[ss > 0 ? 4 : 1]); L.rect(Math.round(c[0] - 3 * s), Math.round(c[1] - 5 * s), Math.round(5.6 * s), 1, EB[1]); dot(L, [c[0] - 0.4, c[1] - 5 * s], ENV.gold[3], 2, 1);
};

// ------------------------------------------------------------------------------------------------ tools
// a chain from a to b sagging by `sag`, links alternating, and the ball at b
function chain(L, a, b, sag = 6, R = IR) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let i = 0; i <= n; i++) { const t = i / n, q = [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * m[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * m[1] + t * t * b[1]]; dot(L, [q[0] - 0.5, q[1] - 0.5], R[i & 1 ? 2 : 4], i & 1 ? 1 : 2, i & 1 ? 2 : 1); } }
function ironBall(L, c, r = 3.8) { ball(L, c[0], c[1], r, r, IR); dot(L, [c[0] + 1, c[1] - 2], IR[5]); }
// a bearded axe at the end of a haft along u from h: blade below the line (on the side of n)
function axeHead(L, h, u, R = ST) { const n = perp(u), sd = n[1] > 0 ? n : [-n[0], -n[1]], back = add(h, u, -1.5), pts = [add(add(h, u, -2), sd, -1.6), add(add(h, u, 2), sd, -1.6), add(add(h, u, 5), sd, 6), add(add(h, u, 2.6), sd, 9.4), add(add(h, u, -4), sd, 8.6), add(add(h, u, -2.4), sd, 3)]; L.poly(pts, (x, y) => { const s = (x + 0.5 - h[0]) * u[0] + (y + 0.5 - h[1]) * u[1]; return s > 2.4 ? R[4] : s > -1 ? R[3] : R[2]; }); L.line(Math.round(pts[2][0]), Math.round(pts[2][1]), Math.round(pts[3][0]), Math.round(pts[3][1]), R[4]); bar(L, back, add(h, u, 2), 2.6, IR, 2); }
// a cat-o'-nine-tails at the hand h: five knotted tails, `mode` how they hang: angle (dir deg) they stream to, len
function cat(L, h, u, ang, n = 14, curl = 0) { bar(L, add(h, u, -2), add(h, u, 3), 1.6, LE, 3); const r = add(h, u, 3); for (let i = 0; i < 5; i++) { let q = r, a = ang - 16 + i * 8; for (let j = 0; j < 5; j++) { const nq = add(q, dir(a), n / 5); L.line(Math.round(q[0]), Math.round(q[1]), Math.round(nq[0]), Math.round(nq[1]), HE[i & 1 ? 2 : 3]); q = nq; a += curl; } dot(L, q, BL[2]); } }
// a lantern hanging from the hand: a little iron cage, the flame inside
function lantern(L, h, lit0 = 1) { const c = add(h, [0, 5]); L.line(Math.round(h[0]), Math.round(h[1]), Math.round(c[0]), Math.round(c[1] - 3), IR[3]); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 3, 5, 7, IR[2]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 2, 3, 5, lit0 ? FL[3] : FL[1]); if (lit0) { dot(L, [c[0], c[1] - 1], FL[5]); dot(L, [c[0], c[1]], FL[4]); } L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 4, 5, 1, IR[4]); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) + 4, 5, 1, IR[3]); }
// a crossbow with its stock along u from the near hand: the prod across the front, the string, a bolt if loaded
function crossbow(L, h, u, loaded = 1, drawn = 1) {
  const n = perp(u), front = add(h, u, 11); bar(L, add(h, u, -6), front, 2.4, WD, 4); const span = drawn ? 6 : 7.4;
  for (const s of [-1, 1]) { const tip = add(add(front, n, s * span), u, drawn ? -2.4 : 0); bar(L, front, tip, 1.6, IR, 3); L.line(Math.round(tip[0]), Math.round(tip[1]), Math.round(h[0] + u[0] * (drawn ? 2 : 9)), Math.round(h[1] + u[1] * (drawn ? 2 : 9)), PA[4]); }
  if (loaded) { bar(L, add(h, u, 2), add(front, u, 3), 1.2, WD, 5); dot(L, add(front, u, 3.6), IR[5]); }
}
// a censer on its chain from the hand h, hanging toward the point c, smoking
function censer(L, h, c) { const n = Math.max(3, Math.round(Math.hypot(c[0] - h[0], c[1] - h[1]) / 2)); for (let i = 0; i <= n; i++) { const t = i / n; dot(L, [lerp(h[0], c[0], t), lerp(h[1], c[1], t)], ENV.gold[i & 1 ? 2 : 3]); } ball(L, c[0], c[1] + 1.5, 2.8, 2.6, ENV.bronze); dot(L, [c[0] - 1, c[1] + 1], FL[3]); dot(L, [c[0] + 1, c[1] + 2], FL[2]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 2, 3, 1, ENV.gold[4]); }

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const H1 = HIP(MAN);

// ---- Chained Convict: shaven, gaunt, in sackcloth, a cuff on one wrist and an iron ball on a chain. Swings it round
// over his head and lets it fly at the end of the chain; it lands like a dropped bell and is dragged back
KINDS.convict = {
  name: 'Chained Convict',
  kit: {
    d: { ...MAN }, skin: SK, sleeve: SA, fore: SK, leg: SK, boot: null, tw: [9, 7.5, 9.5, 8.5], coat: SA, gaunt: 1, hair: stubble(ZOMBIE.hair), fw: 150, fh: 120, fox: 64, foy: 104,
    base: { hip: [0, H1], lean: 10, curl: 8, an: [24, 20], af: [-10, 24], ball: [16, 3.6], fn: [5, 0, 0], ff: [-5, 0, 0] },
    prep: (p, d) => (p.ball && p.swingArm ? (() => { const g0 = body(d, { ...p, anT: null }), sh = g0.armN.sh, tg = [p.ball[0], -p.ball[1]], u = unit(sh, tg), hd = add(sh, u, d.UA + d.FA - 2); return { ...p, anT: [hd[0], -hd[1], 1] }; })() : p),
    front: (F, g, p, T) => F.part((L) => { const a = T(g.at(1.5, 0)), sw = p.sway || 0; ribbon(L, [a, [a[0] - sw * 0.5 - 0.5, a[1] + 8]], [10, 9], (s, u, x) => (u > 6.4 && hash(x, 13) > 0.5 ? 0 : tone(SA, 0.55 - s * 0.3, (u + s * 3) % 4 < 0.6 ? -1 : 0)), { flat: true }); bar(L, T(g.at(3.5, -4)), T(g.at(3.5, 4)), 1.4, HE, 2); }, { sep: INK }),
    cuff: (L, el, hd, far) => { if (far) return; const q = [lerp(el[0], hd[0], 0.72), lerp(el[1], hd[1], 0.72)]; ball(L, q[0], q[1], 2.2, 1.8, IR); },
    ankle: (L, an, far) => { if (!far) L.rect(Math.round(an[0]) - 2, Math.round(an[1]) - 2, 4, 2, IR[3]); },
    over: (F, g, p, T) => F.part((L) => { if (!p.ball) return; const h = T(g.armN.hand), b = T([p.ball[0], -p.ball[1]]); chain(L, h, b, p.sag ?? Math.min(6, Math.abs(b[0] - h[0]) * 0.2)); ironBall(L, b); }, { sep: INK }),
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(12, {}), kf(10, { hip: [0, H - 0.5], curl: 10, an: [26, 18] }), kf(12, { hip: [0, H - 0.7], head: 'down', mouth: 1 }), kf(10, { an: [22, 22] })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 7, H, bob: 1.2, lift: 2.6, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [26 + s * 4, 18], af: [-8 - s * 18, 24], lean: 12, ball: [15 - ph * 4, 3.6], sag: 4, sway: s * 1.5 }; } }) };
    // round and round over his head (the tell), then flung out to the end of the chain
    const loop = (a, i) => { const c = [2, 62], q = add(c, dir(a), 15); return kf(3, { ball: [q[0], q[1]], swingArm: 1, lean: -2, curl: -6, head: 'up', mouth: i & 1 ? 1 : 0, sag: 0, hip: [-1, H], fn: [6, 0, 0], ff: [-6, 0, 0], af: [40, 40] }); };
    A.swing = { hit: [12, 14], box: [26, -40, 44, 40], slam: 14, frames: [
      kf(6, { ball: [8, 14], swingArm: 1, lean: 0, sag: 2, head: 'level', af: [20, 30] }),
      ...[200, 245, 290, 335, 20, 65, 110, 155, 200, 245, 290].map(loop),
      kf(2, { ball: [40, 34], swingArm: 1, lean: 22, curl: 10, sag: 0, hip: [3, H - 1], fn: [10, 1, -10], ff: [-6, 0, 0], af: [-20, 20], mouth: 2, smear: [{ h0: [10, 60], a0: 140, h1: [20, 40], a1: 80, r: 12, w: 4 }] }),
      kf(3, { ball: [54, 16], swingArm: 1, lean: 26, curl: 10, sag: -2, hip: [4, H - 1.5], fn: [11, 0, 0], ff: [-6, 0, 0], af: [-20, 20], mouth: 2 }),
      kf(3, { ball: [58, 3.6], swingArm: 1, lean: 24, curl: 10, sag: -1, hip: [4, H - 1.5], fn: [11, 0, 0], ff: [-6, 0, 0], af: [-20, 20], mouth: 1 }),
      kf(16, { ball: [58, 3.6], swingArm: 1, lean: 22, curl: 10, sag: 0, hip: [4, H - 1.5], fn: [11, 0, 0], ff: [-6, 0, 0], af: [-20, 20] }),
      kf(6, { ball: [44, 3.6], swingArm: 1, lean: 4, curl: 2, hip: [1, H], fn: [7, 0, 0], ff: [-6, 0, 0], sag: 1 }), kf(6, { ball: [28, 3.6], swingArm: 1, lean: 6, sag: 2 }), kf(6, { ball: [18, 3.6] }),
    ] };
    A.hurt = hurt(k, H);
    A.death = fall(k, H, { ball: [22, 3.6], sag: 4 }, { lie: { ball: [24, 3.6] } });
    Object.assign(A, leap(k, H, { r: { ball: [8, 14], sag: 3 }, f: { ball: [12, 9], sag: 4 }, s: { ball: [18, 3.6] } }));
    return A;
  },
};

// ---- Headsman: a big man bare to the waist, a black hood with two holes cut in it, a long-hafted bearded axe on his
// shoulder. He raises it overhead, holds it there, and brings it down to the floor; it bites in and he wrenches it out
KINDS.headsman = {
  name: 'Headsman',
  kit: {
    d: big(1.18), sc: 1.18, skin: SKR, sleeve: SKR, leg: LE, shin: LE, boot: BT, tw: [10, 10, 12, 11], fw: 180, fh: 140, fox: 72, foy: 122,
    torsoFn: (s, u, x, y, nx, ny, p) => { const v = lit(s, nx, ny); if (u < 3.4) return LE[u < 1.6 ? 2 : 3]; if (u > 10 && u < 12 && s > -0.1 && s < 0.6) return SKR[1]; return tone(SKR, v * 0.95); },
    cap: hoodBlack,
    base: { hip: [0, HIP(big(1.18))], lean: 6, curl: 4, anT: [10, 46, 1], two: { a: 196, back: 8 }, fn: [6, 0, 0], ff: [-6, 0, 0] },
    held: (L, g, p, T, near) => { if (!near || !p.two) return; const h = T(g.armN.hand), u = dir(p.two.a); bar(L, add(h, u, -12), add(h, u, 24), 2.4, WD, 3); axeHead(L, add(h, u, 22), u); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {}, ax = (a, back = 8) => ({ a, back });
    A.idle = { loop: true, frames: [kf(16, {}), kf(14, { hip: [0, H - 0.6], anT: [10, 45.5, 1] }), kf(16, { hip: [0, H - 0.8], curl: 6 }), kf(12, { anT: [10, 46.4, 1], two: ax(198) })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 8, H, bob: 1.6, lift: 3.5, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { anT: [10, 46 + Math.abs(s)], two: ax(196 + s * 3), lean: 7 + Math.abs(s) * 2 }; } }) };
    // up over the head and held there (the long tell), then down to the floor and stuck
    const up = { hip: [-2, H + 0.6], lean: -6, curl: -10, head: 'up', anT: [2, 72, 1], two: ax(214), fn: [8, 0, 0], ff: [-8, 0, 0] };
    A.chop = { hit: [4, 6], box: [6, -86, 50, 86], slam: 5, frames: [
      kf(8, { hip: [-1, H], lean: 0, anT: [8, 58, 1], two: ax(200) }), kf(10, up), kf(8, { ...up, two: ax(218), hip: [-2.5, H + 0.8] }),
      kf(4, { ...up, two: ax(220), hip: [-3, H + 1], anT: [0, 73, 1] }),
      kf(2, { hip: [4, H - 3], lean: 24, curl: 14, head: 'level', anT: [22, 52, 1], two: ax(120), fn: [12, 1, -10], ff: [-8, 0, 0], smear: [{ h0: [2, 72], a0: 214, h1: [22, 52], a1: 120, r: 30, w: 6, in: 8 }] }),
      kf(3, { hip: [7, H - 8], lean: 40, curl: 18, head: 'down', anT: [24, 24, 1], two: ax(58, 6), fn: [14, 0, 0], ff: [-8, 0, 10], mouth: 2 }),
      kf(16, { hip: [7, H - 8], lean: 40, curl: 18, head: 'down', anT: [24, 24, 1], two: ax(58, 6), fn: [14, 0, 0], ff: [-8, 0, 10] }),
      kf(6, { hip: [5, H - 6], lean: 30, curl: 10, anT: [20, 30, 1], two: ax(70, 6), fn: [13, 0, 0], ff: [-8, 0, 10], head: 'level', mouth: 1 }),
      kf(8, { hip: [2, H - 2], lean: 14, anT: [12, 40, 1], two: ax(150), fn: [9, 0, 0], ff: [-7, 0, 0] }), kf(6, {}),
    ] };
    A.hurt = hurt(k, H, { anT: [8, 44, 1], two: ax(206) });
    A.death = fall(k, H, { two: null, anT: null }, { lie: { held: 0 } });
    Object.assign(A, leap(k, H, { t: 0.6, arms: false, dl: 0.7 }));
    return A;
  },
};

// ---- Brander: a squat torturer in a leather apron and skull-cap, sleeves rolled; an iron glowing at its tip. He jabs
// with it, and flicks the coals off it in a spray
KINDS.brander = {
  name: 'Brander',
  kit: {
    d: { ...MAN, T: 16, TH: 11.5, SH: 11.5 }, skin: SKR, sleeve: GB, fore: SKR, leg: ZOMBIE.hose, boot: BT, tw: [11, 11, 11, 9.5], coat: GB, cap: capOf(LE, 2.2), fw: 130, fh: 100, fox: 56, foy: 88,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (s > -0.3 && u > -0.5 && u < 14) return tone(LE, v * 0.9 + 0.12, (u % 5) < 0.6 ? -1 : 0); return tone(GB, v * 0.9); },
    base: { hip: [0, HIP({ TH: 11.5, SH: 11.5, ANK: 2.5 })], lean: 8, curl: 6, an: [70, 30], af: [20, 30], iron: 96, glow: 0, fn: [5, 0, 0], ff: [-5, 0, 0] },
    front: (F, g, p, T) => F.part((L) => { const a = T(g.at(2, 1)), sw = p.sway || 0; ribbon(L, [a, [a[0] + 1 - sw * 0.4, a[1] + 10]], [8, 8], (s, u) => tone(LE, 0.62 - s * 0.3, u > 8.5 ? -1 : 0), { flat: true }); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || p.iron === null) return; const h = T(g.armN.hand), u = dir(p.iron); bar(L, add(h, u, -3), add(h, u, 18), 1.6, IR, 3); bar(L, add(h, u, -3), add(h, u, 1.5), 2.4, WD, 3); const t = add(h, u, 18); L.rect(Math.round(t[0]) - 1, Math.round(t[1]) - 1, 3, 3, FL[2 + (p.glow || 0) % 2]); dot(L, t, FL[4 + Math.min(1, p.glow || 0)]); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(10, {}), kf(8, { glow: 1, hip: [0, H - 0.5] }), kf(10, { iron: 100, curl: 8 }), kf(8, { glow: 1, iron: 98 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 7, H, bob: 1.4, lift: 2.6, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [70 + s * 6, 30], af: [20 - s * 22, 30], iron: 96 + s * 4, glow: s > 0 ? 1 : 0, sway: s * 1.5 }; } }) };
    // the iron drawn back past the hip (the tell), then a straight jab at the face
    A.jab = { hit: [3, 4], box: [10, -44, 30, 14], frames: [
      kf(6, { an: [30, 70], iron: 80, lean: -2, hip: [-2, H], fn: [6, 0, 0], ff: [-7, 0, 0], glow: 1 }), kf(9, { an: [10, 90], iron: 76, lean: -6, curl: -4, hip: [-3, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0], mouth: 1 }), kf(3, { an: [8, 94], iron: 74, lean: -7, hip: [-3.4, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0], glow: 1 }),
      kf(2, { an: [92, 0], iron: 92, lean: 16, curl: 6, hip: [5, H - 2], fn: [13, 1, -10], ff: [-7, 0, 0], mouth: 2, glow: 1, smear: [{ h0: [2, 30], a0: 80, h1: [20, 38], a1: 92, r: 18, w: 3, R: FL }] }),
      kf(5, { an: [94, 0], iron: 93, lean: 18, curl: 6, hip: [6, H - 2.4], fn: [14, 0, 0], ff: [-7, 0, 0], glow: 1 }), kf(8, { an: [80, 20], iron: 94, lean: 10, hip: [3, H - 1], fn: [10, 0, 0], ff: [-6, 0, 0] }), kf(5, {}),
    ] };
    // the iron swept up and over: the coals fly off its tip in a spray
    A.fling = { fire: 3, at: [14, -50], frames: [
      kf(6, { an: [0, 30], iron: 20, lean: 6, head: 'down', glow: 1 }), kf(8, { an: [-30, 40], iron: 0, lean: 10, curl: 8, head: 'down', glow: 1, hip: [-1, H - 1] }),
      kf(3, { an: [100, 30], iron: 130, lean: -2, head: 'level', mouth: 2, glow: 1, smear: [{ h0: [6, 24], a0: 0, h1: [8, 44], a1: 130, r: 18, w: 4, R: FL }] }),
      kf(4, { an: [140, 30], iron: 160, lean: -6, curl: -6, head: 'up', mouth: 2 }), kf(10, { an: [130, 20], iron: 150, lean: -4, head: 'up', mouth: 1 }), kf(8, {}),
    ] };
    A.hurt = hurt(k, H, { iron: 140 });
    A.death = fall(k, H, { iron: null });
    Object.assign(A, leap(k, H, { arms: false, c: { af: [-30, 30], an: [60, 40], iron: 90 }, r: { af: [120, 30], an: [100, 10], iron: 110 }, f: { af: [70, 30], an: [80, 30], iron: 100 }, s: { af: [10, 40], an: [50, 40], iron: 86 } }));
    return A;
  },
};

// ---- Turnkey: a hooded gaoler, the keys of every cell at his belt, a lantern in one hand and a catchpole in the other:
// a long pole with an iron fork for a man's neck. He keeps his distance and jabs the fork out
KINDS.turnkey = {
  name: 'Turnkey',
  kit: {
    d: { ...MAN }, skin: SK, sleeve: SA, leg: ZOMBIE.hose, boot: BT, tw: [10, 9, 10, 9], coat: SA, cap: cowl(SA), fw: 160, fh: 110, fox: 66, foy: 96,
    base: { hip: [0, H1], lean: 6, curl: 4, anT: [10, 26, 1], pole: 100, af: [10, 20], lamp: 1, fn: [5, 0, 0], ff: [-5, 0, 0] },
    front: (F, g, p, T) => F.part((L) => { const b = T(g.at(3, 2)); for (let i = 0; i < 5; i++) { const q = add(b, [-1 + i * 0.8 - (p.sway || 0) * 0.3, 2 + (i % 2)]); dot(L, q, i & 1 ? ENV.gold[2] : ENV.gold[3], 1, 3); } L.rect(Math.round(b[0]) - 3, Math.round(b[1]), 7, 1, LE[2]); const a = T(g.at(1, 0)); ribbon(L, [a, [a[0] - 1 - (p.sway || 0) * 0.5, a[1] + 9]], [10, 10], (s, u, x) => (u > 8 && hash(x, 3) > 0.5 ? 0 : tone(SA, 0.5 - s * 0.3)), { flat: true }); }, { sep: INK }),
    held: (L, g, p, T, near) => {
      if (!near) { if (p.lamp) lantern(L, T(g.armF.hand), 1); return; }
      const h = T(g.armN.hand), u = dir(p.pole); bar(L, add(h, u, -14), add(h, u, 30), 1.8, WD, 4); const e = add(h, u, 30), n = perp(u); for (const s of [-1, 1]) { const a = add(e, n, s * 1.2), b = add(add(e, u, 5), n, s * 3.4); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), IR[4]); L.line(Math.round(b[0]), Math.round(b[1]), Math.round(b[0] + u[0] * 2), Math.round(b[1] + u[1] * 2), IR[3]); }
    },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], af: [14, 18] }), kf(14, { hip: [0, H - 0.6], head: 'down', af: [12, 20] }), kf(12, { pole: 102, af: [6, 22] })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1.2, lift: 3, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { anT: [10 + s, 26, 1], pole: 100 + s * 3, af: [10 - s * 14, 20], sway: s * 1.5 }; } }) };
    // the fork drawn back to the shoulder (the tell), then shot out level at the neck
    A.poke = { hit: [3, 4], box: [24, -50, 30, 16], frames: [
      kf(6, { anT: [4, 30, 1], pole: 96, lean: 0, fn: [6, 0, 0], ff: [-7, 0, 0] }), kf(10, { anT: [-2, 36, 1], pole: 94, lean: -6, curl: -4, hip: [-2, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0] }), kf(3, { anT: [-3, 36.4, 1], pole: 93, lean: -7, hip: [-2.4, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0] }),
      kf(2, { anT: [16, 38, 1], pole: 92, lean: 16, curl: 4, hip: [5, H - 2], fn: [13, 1, -10], ff: [-7, 0, 0], smear: [{ h0: [-3, 36], a0: 93, h1: [16, 38], a1: 92, r: 34, w: 3 }] }),
      kf(6, { anT: [18, 38, 1], pole: 92, lean: 18, curl: 4, hip: [6, H - 2.4], fn: [14, 0, 0], ff: [-7, 0, 0] }), kf(8, { anT: [12, 30, 1], pole: 96, lean: 10, hip: [3, H - 1], fn: [10, 0, 0], ff: [-6, 0, 0] }), kf(5, {}),
    ] };
    A.hurt = hurt(k, H, { pole: 120 });
    A.death = fall(k, H, { pole: 150 }, { lie: { lamp: 0, pole: 90 } });
    Object.assign(A, leap(k, H, { arms: false, keep: ['anT'], c: { af: [-30, 30] }, r: { af: [120, 30], pole: 110 }, f: { af: [70, 30], pole: 104 }, s: { af: [10, 40], pole: 96 } }));
    return A;
  },
};

// ---- Pilloried Wretch: locked in a pillory still, its board round his neck and wrists, bent double under it. He runs
// at you head down and rams with the board
KINDS.pillory = {
  name: 'Pilloried Wretch',
  kit: {
    d: { ...MAN }, skin: SK, sleeve: SA, fore: SK, leg: SA, shin: SK, boot: null, tw: [9, 8, 9, 8], coat: SA, gaunt: 1, hair: lank(ZOMBIE.hair, 8), fw: 140, fh: 100, fox: 60, foy: 88,
    base: { hip: [0, H1 - 1], lean: 58, curl: 10, head: 'level', anT: [20, 38, 1], afT: [18, 38, 1], fn: [7, 0, 0], ff: [-6, 0, 0] },
    front: (F, g, p, T) => F.part((L) => { const c = add(T(g.head), [-1.5, -3 + (p.tilt || 0)]), x0 = Math.round(c[0] - 3), y0 = Math.round(c[1] - 12), y1 = Math.round(c[1] + 12); L.poly([[x0, y0 + 2], [x0 + 3, y0], [x0 + 3, y1 - 2], [x0, y1]], () => WD[2]); L.poly([[x0 + 3, y0], [x0 + 7, y0 + 1], [x0 + 7, y1 - 1], [x0 + 3, y1 - 2]], (x, y) => ((y - y0) % 8 === 0 ? WD[3] : x > x0 + 5 ? WD[5] : WD[4])); for (const yy of [y0 + 3, y1 - 4]) dot(L, [x0 + 6, yy], IR[4]); dot(L, [x0 + 5, c[1] + 1], FD.marrow[1], 2, 2); }, { sep: INK }),
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(12, {}), kf(10, { hip: [0, H - 0.6], lean: 60, mouth: 1 }), kf(12, { hip: [0, H - 0.8], lean: 61, tilt: 1 }), kf(10, { lean: 59 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 7, H, bob: 1.4, lift: 2.4, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { lean: 58 + s * 3, tilt: s > 0.6 ? 1 : 0, sway: s }; } }) };
    // scrapes a foot back and drops lower (the tell), then a headlong run (the game moves it) and a stagger to a stop
    A.wind = { frames: [kf(8, { hip: [-2, H - 3], lean: 66, fn: [8, 0, 0], ff: [-10, 2, 30], mouth: 1 }), kf(8, { hip: [-3, H - 4], lean: 70, fn: [8, 0, 0], ff: [-12, 0, 20] }), kf(6, { hip: [-3, H - 4.4], lean: 71, fn: [8, 0, 0], ff: [-11, 1, 30], mouth: 2 })] };
    A.charge = { loop: true, frames: gait({ n: 6, D: 36, dur: 3, H: H - 3, bob: 2, lift: 5, duty: 0.4, base: { ...k.base, lean: 72, curl: 6 }, pose: (ph) => ({ mouth: 2, tilt: ph < 0.5 ? 1 : 0 }) }) };
    A.stagger = { frames: [kf(4, { hip: [-3, H - 1], lean: 40, curl: -6, head: 'up', mouth: 2, fn: [6, 0, 0], ff: [-8, 0, 0] }), kf(8, { hip: [-2, H - 2], lean: 50, fn: [6, 0, 0], ff: [-7, 0, 0], mouth: 1 }), kf(8, {})] };
    A.hurt = hurt(k, H, { lean: 46 });
    A.death = fall(k, H, {}, { lie: { lean: 84, anT: [26, 6, 1], afT: [24, 6, 1] } });
    Object.assign(A, leap(k, H, { arms: false, dl: 0.4, t: 0.8 }));
    return A;
  },
};

// ---- Hangman: long and thin in a black coat, lank hair, a coil of rope over his shoulder. Twirls a noose over his
// head and casts it at your neck
KINDS.hangman = {
  name: 'Hangman',
  kit: {
    d: { ...MAN, T: 19, TH: 14, SH: 14, UA: 11, FA: 10.5 }, skin: FD.porcelain, sleeve: EB, leg: EB, boot: BT, tw: [8, 7, 8.5, 8], coat: EB, gaunt: 1, hair: lank(ZOMBIE.hair, 10), fw: 140, fh: 120, fox: 60, foy: 104,
    base: { hip: [0, HIP({ TH: 14, SH: 14, ANK: 2.5 })], lean: 6, curl: 8, an: [20, 30], af: [0, 10], noose: [8, 26], fn: [5, 0, 0], ff: [-5, 0, 0] },
    under: (F, g, p, T) => F.part((L) => { const a = g.at(2, -2), sw = p.sway || 0; ribbon(L, [T(a), T(add(a, [-2 - sw * 0.5, 9])), T(add(a, [-3 - sw, 17]))], [7, 8, 8], (s, u, x) => (u > 15 && hash(x, 4) > 0.5 ? 0 : tone(EB, 0.5 + s * 0.2)), { flat: true }); }, { sep: INK }),
    front: (F, g, p, T) => F.part((L) => { const c = T(g.at(14, -1)); for (let r = 0; r < 3; r++) L.ellipse(c[0], c[1] + 1, 4.4 - r, 3.4 - r * 0.6, (x, y, u, v) => (Math.abs(Math.hypot(u, v) - 0.85) < 0.2 ? HE[3 - r] : 0)); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || !p.noose) return; const h = T(g.armN.hand), q = T([p.noose[0], -p.noose[1]]); L.line(Math.round(h[0]), Math.round(h[1]), Math.round(q[0]), Math.round(q[1]), HE[3]); L.ellipse(q[0], q[1] + 2.5, 2.6, 3.2, (x, y, u, v) => (u * u + v * v > 0.35 ? HE[v < 0 ? 4 : 2] : 0)); dot(L, [q[0] - 0.5, q[1] - 1], HE[2], 2, 2); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], noose: [8, 25], head: 'down' }), kf(14, { hip: [0, H - 0.6], noose: [9, 26] }), kf(12, { noose: [8, 27], sway: 1 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1.4, lift: 3.2, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [20 + s * 10, 30], af: [-s * 16, 10], noose: [8 + s * 3, 25], sway: s * 1.5 }; } }) };
    // the noose twirled overhead (the tell), then cast
    const tw = (a, i) => { const c = [2, 78], q = add(c, dir(a), 8); return kf(3, { an: [170, 10], noose: [q[0], -q[1] + 0 * i], lean: -2, curl: 0, head: 'up', fn: [6, 0, 0], ff: [-6, 0, 0] }); };
    A.cast = { fire: 9, at: [14, -66], frames: [
      kf(6, { an: [120, 30], noose: [12, 58], head: 'up' }), ...[0, 90, 180, 270, 0, 90, 180, 270].map((a) => { const q = add([2, -82], dir(a + 90), 8); return kf(3, { an: [176, 8], noose: [q[0], -q[1]], lean: -2, curl: -2, head: 'up', fn: [6, 0, 0], ff: [-6, 0, 0] }); }),
      kf(3, { an: [100, 0], noose: null, lean: 16, curl: 8, head: 'level', mouth: 1, fn: [9, 1, -10], ff: [-6, 0, 0], smear: [{ h0: [0, 74], a0: 180, h1: [14, 56], a1: 100, r: 10, w: 4 }] }),
      kf(18, { an: [96, 4], noose: null, lean: 14, curl: 8, fn: [9, 0, 0], ff: [-6, 0, 0] }), kf(8, { an: [40, 20], noose: [10, 30] }), kf(6, {}),
    ] };
    A.hurt = hurt(k, H);
    A.death = fall(k, H, {}, { lie: { noose: [20, 2] } });
    Object.assign(A, leap(k, H, { arms: false, c: { noose: [8, 20], af: [-30, 30] }, r: { noose: [7, 28], af: [120, 30] }, f: { noose: [8, 27], af: [70, 30] }, s: { noose: [8, 19], af: [10, 40] }, e: { noose: [8, 24] } }));
    return A;
  },
};

// ---- Flagellant: a penitent in a stained white robe and cowl, scourging his own back as he walks; turns the cat on you
KINDS.flagellant = {
  name: 'Flagellant',
  kit: {
    d: { ...MAN }, skin: SK, sleeve: PA, leg: PA, boot: null, tw: [10, 9, 10, 9], cap: cowl(PA), fw: 130, fh: 110, fox: 58, foy: 96,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (s < -0.4 && hash(x >> 1, y >> 1, 9) > 0.6) return BL[1 + ((x + y) & 1)]; return tone(PA, v * 0.85); },
    base: { hip: [0, H1], lean: 14, curl: 12, head: 'down', an: [150, 120], af: [20, 30], cat: 'back', fn: [5, 0, 0], ff: [-5, 0, 0] },
    front: (F, g, p, T) => F.part((L) => { const a = T(g.at(1, 0)), sw = p.sway || 0; ribbon(L, [a, [a[0] - 1 - sw * 0.6, a[1] + 13], [a[0] - 2 - sw, a[1] + 19]], [11, 13, 14], (s, u, x) => (u > 17 && hash(x, 6) > 0.4 ? 0 : (s < -0.5 && hash(x >> 1, (u | 0) >> 1, 2) > 0.7 ? BL[1] : tone(PA, 0.6 - s * 0.35, (u + s * 4) % 5 < 0.6 ? -1 : 0))), { flat: true }); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || !p.cat) return; const h = T(g.armN.hand), u = unit(T(g.armN.el), h); if (p.cat === 'back') cat(L, h, u, 0, 12, 4); else if (p.cat === 'hang') cat(L, h, u, 6, 13, 2); else cat(L, h, u, p.cat, 26, p.curlC ?? 3); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    // flogging his own back: the cat over the shoulder and across, again and again
    A.idle = { loop: true, frames: [kf(8, {}), kf(4, { an: [170, 130], lean: 10, head: 'up', mouth: 1 }), kf(4, { an: [110, 120], lean: 18, curl: 16, cat: 'back' }), kf(12, { an: [60, 60], cat: 'hang', lean: 16 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 7, H, bob: 1, lift: 2.2, duty: 0.62, base: k.base, pose: (ph, i) => { const s = Math.sin(ph * Math.PI * 2); return { an: i < 2 ? [170, 130] : i < 3 ? [110, 120] : [60, 60], cat: i < 3 ? 'back' : 'hang', lean: 14 + Math.abs(s) * 3, sway: s * 1.5 }; } }) };
    // the arm high and back (the tell), and the tails cracked out level in front
    A.lash = { hit: [3, 4], box: [10, -50, 40, 36], frames: [
      kf(6, { an: [160, 40], cat: 'hang', lean: 0, curl: 0, head: 'level', fn: [6, 0, 0], ff: [-7, 0, 0] }), kf(10, { an: [200, 30], cat: 160, curlC: 10, lean: -8, curl: -8, head: 'level', hip: [-2, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0], mouth: 1 }), kf(3, { an: [204, 30], cat: 150, curlC: 12, lean: -9, hip: [-2.4, H + 0.4], fn: [6, 0, 0], ff: [-8, 0, 0] }),
      kf(2, { an: [110, 0], cat: 100, curlC: -4, lean: 14, curl: 6, head: 'level', mouth: 2, hip: [4, H - 1], fn: [11, 1, -10], ff: [-7, 0, 0], smear: [{ h0: [0, 66], a0: 190, h1: [16, 46], a1: 100, r: 26, w: 5 }] }),
      kf(4, { an: [92, 0], cat: 86, curlC: 2, lean: 18, curl: 6, hip: [5, H - 1.5], fn: [12, 0, 0], ff: [-7, 0, 0] }), kf(8, { an: [70, 10], cat: 'hang', lean: 16, hip: [3, H - 1], fn: [10, 0, 0], ff: [-6, 0, 0] }), kf(6, { cat: 'hang', an: [60, 60] }),
    ] };
    A.hurt = hurt(k, H, { cat: 'hang', an: [60, 40] });
    A.death = fall(k, H, { cat: 'hang', an: [60, 40] }, { lie: { cat: null } });
    Object.assign(A, leap(k, H, { arms: false, c: { af: [-30, 30] }, r: { af: [120, 30] }, f: { af: [70, 30] }, s: { af: [10, 40] } }));
    return A;
  },
};

// ---- Manacled Brute: a huge prisoner, bare-chested, his wrists still in irons with the chain between them. Hammers
// down with both fists locked together, or puts his head down and charges
KINDS.brute = {
  name: 'Manacled Brute',
  kit: {
    d: big(1.32), sc: 1.32, skin: SKR, sleeve: SKR, leg: SA, shin: SA, boot: null, tw: [10, 11, 13, 12], fw: 190, fh: 150, fox: 80, foy: 132, hair: stubble(ZOMBIE.hair),
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (u < 2.6) return HE[u < 1.2 ? 1 : 2]; if (u > 7 && u < 9 && s > 0 && s < 0.7) return SKR[2]; return tone(SKR, v * 0.95); },
    base: { hip: [0, HIP(big(1.32))], lean: 14, curl: 14, an: [40, 30], af: [30, 40], fn: [8, 0, 0], ff: [-8, 0, 0] },
    cuff: (L, el, hd) => { const q = [lerp(el[0], hd[0], 0.76), lerp(el[1], hd[1], 0.76)]; ball(L, q[0], q[1], 2.8, 2.2, IR); },
    over: (F, g, p, T) => F.part((L) => chain(L, T(g.armN.hand), T(g.armF.hand), p.sag ?? 3), { sep: INK }),
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.8], curl: 16, mouth: 1 }), kf(14, { hip: [0, H - 1], an: [42, 28], af: [32, 38] }), kf(10, {})] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 8, H, bob: 2, lift: 4, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [40 - s * 10, 30], af: [30 + s * 10, 40], lean: 14 + Math.abs(s) * 2 }; } }) };
    // both fists raised high, locked together (the tell), and down like a sledge
    const up = { hip: [-2, H + 0.6], lean: -6, curl: -10, head: 'up', anT: [4, 90, 1], afT: [2, 89, 1], mouth: 2, fn: [9, 0, 0], ff: [-9, 0, 0], sag: 1 };
    A.hammer = { hit: [4, 5], box: [6, -70, 44, 70], slam: 5, frames: [
      kf(8, { anT: [10, 60, 1], afT: [8, 60, 1], lean: 2, sag: 2 }), kf(10, up), kf(6, { ...up, hip: [-2.6, H + 0.8], anT: [3, 91, 1], afT: [1, 90, 1] }), kf(3, { ...up, hip: [-3, H + 1] }),
      kf(2, { hip: [4, H - 4], lean: 30, curl: 20, head: 'level', anT: [30, 48, 1], afT: [28, 48, 1], fn: [13, 1, -10], ff: [-9, 0, 0], sag: 1, smear: [{ h0: [4, 90], a0: 200, h1: [30, 48], a1: 110, r: 4, w: 6 }] }),
      kf(3, { hip: [6, H - 10], lean: 50, curl: 24, head: 'down', anT: [34, 8, 1], afT: [32, 8, 1], fn: [15, 0, 0], ff: [-9, 0, 10], sag: 1, mouth: 2 }),
      kf(14, { hip: [6, H - 10], lean: 50, curl: 24, head: 'down', anT: [34, 8, 1], afT: [32, 8, 1], fn: [15, 0, 0], ff: [-9, 0, 10], sag: 2 }),
      kf(8, { hip: [3, H - 4], lean: 28, anT: [24, 30, 1], afT: [22, 30, 1], fn: [12, 0, 0], ff: [-8, 0, 0] }), kf(6, {}),
    ] };
    A.wind = { frames: [kf(8, { hip: [-3, H - 2], lean: 34, curl: 14, head: 'level', mouth: 2, an: [10, 60], af: [0, 60], fn: [8, 0, 0], ff: [-12, 1, 30] }), kf(8, { hip: [-3.4, H - 2.4], lean: 36, curl: 14, mouth: 2, an: [8, 64], af: [-4, 64], fn: [8, 0, 0], ff: [-12, 0, 20] })] };
    A.charge = { loop: true, frames: gait({ n: 6, D: 42, dur: 3, H: H - 2, bob: 2.4, lift: 6, duty: 0.4, base: { ...k.base, lean: 36, curl: 14, an: [10, 60], af: [0, 60] }, pose: (ph) => ({ mouth: 2 }) }) };
    A.hurt = hurt(k, H);
    A.death = fall(k, H);
    Object.assign(A, leap(k, H, { t: 0.5, dl: 0.8 }));
    return A;
  },
};

// ---- Inquisitor: a black cassock to the floor, a red sash, a tall brimmed hat; a smoking censer on a chain. He swings
// it back and over in a great arc and leaves its smoke hanging, choking, where it went
KINDS.inquisitor = {
  name: 'Inquisitor',
  kit: {
    d: { ...MAN, T: 18 }, skin: FD.porcelain, sleeve: EB, leg: EB, boot: BT, tw: [10, 9, 10, 9], cap: tallHat, gaunt: 1, fw: 150, fh: 120, fox: 64, foy: 104,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (u > 1.6 && u < 3.2) return ENV.carpet[v > 0.5 ? 3 : 2]; if (s > 0.55 && (u | 0) % 3 === 0) return ENV.gold[2]; return tone(EB, v * 0.9 + 0.08); },
    base: { hip: [0, H1], lean: 4, curl: 2, an: [40, 20], af: [70, 70], cen: [16, 22], fn: [3, 0, 0], ff: [-3, 0, 0] },
    front: (F, g, p, T) => F.part((L) => { const w0 = g.at(2, 0), sw = p.sway || 0; ribbon(L, [T(g.at(2, 0)), T([w0[0] - 0.5 - sw * 0.4, w0[1] * 0.5]), T([w0[0] - 1.5 - sw, -1.2])], [10, 13, 16], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) + Math.sin(s * 2.6 * Math.PI + sw) * 0.16; if (s > 0.55 && (u | 0) % 4 === 0) return ENV.gold[2]; return tone(EB, v * 0.9 + 0.08); }, { flat: true }); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || !p.cen) return; censer(L, T(g.armN.hand), T([p.cen[0], -p.cen[1]])); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(12, { cen: [17, 21] }), kf(12, { cen: [15, 21] }), kf(12, { cen: [13, 21.4], head: 'down' }), kf(12, { cen: [15, 21] })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 8, H, bob: 0.6, lift: 2, duty: 0.64, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { cen: [15 + s * 3, 21], sway: s * 1.6 }; } }) };
    // back past his heel (the tell), then over in a high arc; the smoke stays where the arc ends
    const sw = (x, y, an) => ({ cen: [x, y], an });
    A.swing = { fire: 5, at: [30, -36], hit: [4, 5], box: [8, -60, 30, 50], frames: [
      kf(6, { ...sw(4, 12, [10, 10]), lean: 2 }), kf(10, { ...sw(-14, 16, [-40, 10]), lean: -2, curl: -4, head: 'level', hip: [-1, H], fn: [5, 0, 0], ff: [-6, 0, 0] }), kf(3, { ...sw(-16, 18, [-46, 10]), lean: -3, hip: [-1.4, H], fn: [5, 0, 0], ff: [-6, 0, 0] }),
      kf(3, { ...sw(-2, 66, [170, 10]), lean: 2, head: 'up', mouth: 1, smear: [{ h0: [-8, 50], a0: -40, h1: [0, 56], a1: 170, r: 16, w: 4, R: FD.ecto }] }),
      kf(3, { ...sw(28, 46, [120, 10]), lean: 10, curl: 6, mouth: 2, fn: [9, 1, -10], ff: [-6, 0, 0] }), kf(4, { ...sw(34, 28, [96, 4]), lean: 14, curl: 8, fn: [10, 0, 0], ff: [-6, 0, 0] }),
      kf(10, { ...sw(30, 18, [80, 6]), lean: 12, curl: 8, fn: [10, 0, 0], ff: [-6, 0, 0] }), kf(8, { ...sw(18, 20, [50, 20]) }), kf(6, {}),
    ] };
    A.hurt = hurt(k, H, { cen: [10, 24] });
    A.death = fall(k, H, { cen: [12, 18] }, { lie: { cen: [30, 2] } });
    Object.assign(A, leap(k, H, { arms: false, c: { cen: [16, 15] }, r: { cen: [11, 27], af: [110, 60] }, f: { cen: [14, 23] }, s: { cen: [17, 13] }, e: { cen: [16, 20] } }));
    return A;
  },
};

// ---- Starveling: a prisoner starved to the bone, gone to all fours, hair to the floor. Scuttles, gathers and springs
KINDS.starveling = {
  name: 'Starveling',
  kit: {
    d: { ...MAN, T: 18, UA: 11, FA: 11 }, skin: ZOMBIE.fleshC, sleeve: ZOMBIE.fleshC, leg: ZOMBIE.fleshC, boot: null, tw: [7, 6, 8, 7], gaunt: 1, hair: lank(ZOMBIE.hair, 12), fw: 120, fh: 80, fox: 56, foy: 68,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (u < 2.4) return SA[u < 1 ? 1 : 2]; if (u > 8 && s > -0.4 && ((u * 1.4 + s) | 0) % 2 === 0) return ZOMBIE.fleshC[1]; return tone(ZOMBIE.fleshC, v * 0.95); },
    base: { hip: [-4, 15], lean: 66, curl: 14, head: 'up', anT: [16, 0, 1], afT: [12, 0, 1], fn: [0, 0, 20], ff: [-6, 0, 20], eyeC: ENV.flame[3] },
  },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [kf(10, {}), kf(8, { hip: [-4, 14.4], mouth: 1 }), kf(10, { hip: [-4, 14], head: 'level' }), kf(8, { sway: 1 })] };
    // a four-footed scuttle (root motion): the hands go out together, the feet hop after
    A.walk = { loop: true, frames: [
      kf(4, { anT: [20, 2, 1], afT: [17, 1, 1], hip: [-4, 15], lean: 64 }, { adv: 3 }), kf(4, { anT: [20, 0, 1], afT: [17, 0, 1], hip: [-2, 16], lean: 60, fn: [2, 1, 30], ff: [-3, 2, 30] }, { adv: 4 }),
      kf(4, { anT: [14, 0, 1], afT: [12, 0, 1], hip: [-1, 14], lean: 70, fn: [4, 0, 20], ff: [-1, 0, 20], mouth: 1 }, { adv: 3 }), kf(4, { anT: [11, 3, 1], afT: [9, 2, 1], hip: [-3, 15], lean: 68, fn: [1, 0, 20], ff: [-5, 0, 20] }, { adv: 2 }),
    ] };
    // drops low, haunches up (the tell); springs with its hands out; lands raking
    A.leap = { hit: [2, 3], box: [4, -34, 26, 30], frames: [
      kf(10, { hip: [-6, 11], lean: 74, curl: 10, anT: [10, 0, 1], afT: [8, 0, 1], fn: [-1, 0, 30], ff: [-6, 0, 30], mouth: 2 }), kf(4, { hip: [-6.5, 10.5], lean: 76, anT: [10, 0, 1], afT: [8, 0, 1], fn: [-1, 0, 30], ff: [-6, 0, 30], mouth: 2 }),
      kf(6, { hip: [0, 22], lean: 56, curl: -4, head: 'up', anT: [26, 36, 1], afT: [22, 34, 1], fn: [-16, 10, 40], ff: [-20, 12, 40], mouth: 2 }),
      kf(10, { hip: [0, 20], lean: 60, curl: 0, head: 'level', anT: [28, 22, 1], afT: [24, 20, 1], fn: [-12, 6, 30], ff: [-18, 8, 30], mouth: 2 }),
      kf(4, { hip: [2, 10], lean: 78, anT: [22, 0, 1], afT: [20, 0, 1], fn: [0, 0, 20], ff: [-5, 0, 20], mouth: 1 }), kf(8, {}),
    ] };
    // jump: down on its haunches, flung up and out with the hands reaching, the hands reaching down for the floor; land
    A.jump = { frames: [
      kf(6, { hip: [-6, 11], lean: 72, curl: 10, anT: [11, 0, 1], afT: [9, 0, 1], fn: [-1, 0, 30], ff: [-6, 0, 30], mouth: 1 }),
      kf(6, { hip: [-2, 19], lean: 52, curl: -4, head: 'up', anT: [20, 28, 1], afT: [17, 26, 1], fn: [-14, 8, 40], ff: [-17, 10, 40], mouth: 2 }),
      kf(6, { hip: [-2, 18], lean: 66, curl: 6, head: 'level', anT: [20, 6, 1], afT: [17, 7, 1], fn: [-7, 5, 30], ff: [-11, 6, 30], mouth: 2 }),
    ] };
    A.land = { frames: [kf(4, { hip: [-3, 10], lean: 78, curl: 12, anT: [18, 0, 1], afT: [15, 0, 1], fn: [-1, 0, 30], ff: [-5, 0, 30], mouth: 2 }), kf(6, { hip: [-4, 13.5], mouth: 1 })] };
    A.hurt = { frames: [kf(3, { hip: [-6, 17], lean: 40, head: 'up', mouth: 2, anT: [12, 10, 1] }), kf(6, { hip: [-5, 15], lean: 56, mouth: 1 }), kf(5, {})] };
    A.death = { blink: 30, frames: [kf(4, { hip: [-6, 18], lean: 30, curl: -10, head: 'up', mouth: 2, anT: [10, 18, 1], afT: [6, 16, 1] }), kf(4, { hip: [-2, 9], lean: 70, head: 'down', anT: [16, 0, 1], afT: [12, 0, 1] }), kf(5, { hip: [2, 4], lean: 86, head: 'down', anT: [22, 1, 1], afT: [18, 0, 1], fn: [-14, 0, 0], ff: [-17, 1, 0], noEye: 1 }), kf(50, { hip: [2, 3.4], lean: 88, head: 'down', anT: [22, 1, 1], afT: [18, 0, 1], fn: [-15, 0, 0], ff: [-18, 1, 0], noEye: 1 })] };
    return A;
  },
};

// ---- Bolt Warden: a gaol guard in a padded jack and a combed morion, a crossbow. Kneels, aims (held), looses a bolt
// flat along the floor, then stands to wind the cranequin, a long slow business
KINDS.boltwarden = {
  name: 'Bolt Warden',
  kit: {
    d: { ...MAN }, skin: SK, sleeve: GB, leg: ZOMBIE.hose, boot: BT, tw: [10.5, 10, 11, 10], coat: GB, cap: morion, fw: 130, fh: 100, fox: 58, foy: 88,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); return (u * 1.2 + 0.3) % 2.4 < 0.5 ? GB[1] : tone(GB, v * 0.9 + 0.06); },
    base: { hip: [0, H1], lean: 4, curl: 2, anT: [8, 26, 1], afT: [14, 28, 1], xb: 120, loaded: 1, drawn: 1, fn: [5, 0, 0], ff: [-5, 0, 0] },
    held: (L, g, p, T, near) => { if (!near || p.xb === null) return; crossbow(L, T(g.armN.hand), dir(p.xb), p.loaded, p.drawn); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5] }), kf(14, { hip: [0, H - 0.6], xb: 122, head: 'down' }), kf(12, {})] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1.2, lift: 3, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { anT: [8, 26 + Math.abs(s), 1], afT: [14, 28 + Math.abs(s), 1], xb: 120 + s * 3 }; } }) };
    // down on one knee, the stock to the cheek, a long aim (the tell), the loose
    const kneel = { hip: [-1, 15], lean: 4, curl: 0, fn: [9, 0, 0], ff: [-10, 0, 70], anT: [10, 30, 1], afT: [18, 30, 1], xb: 90 };
    A.shoot = { fire: 3, at: [26, -30], frames: [kf(5, { hip: [0, 20], lean: 8, fn: [8, 0, 0], ff: [-8, 2, 40], xb: 110 }), kf(5, kneel), kf(16, { ...kneel, head: 'level' }), kf(2, { ...kneel, loaded: 0, drawn: 0, hip: [-2, 15], anT: [8, 31, 1], afT: [16, 31, 1], xb: 86 }), kf(8, { ...kneel, loaded: 0, drawn: 0 }), kf(5, { hip: [0, 20], lean: 8, fn: [8, 0, 0], ff: [-8, 2, 40], loaded: 0, drawn: 0, xb: 110 })] };
    // standing, the bow nose-down to the floor, the crank wound round and round: he cannot shoot while he does it
    const wind = (i) => kf(6, { loaded: 0, drawn: i > 6 ? 1 : 0, xb: 10, lean: 20, curl: 14, head: 'down', anT: [10, 22, 1], afT: [4 + Math.cos(i * 1.6) * 3, 30 + Math.sin(i * 1.6) * 3, 1] });
    A.reload = { frames: [kf(6, { loaded: 0, drawn: 0, xb: 40, lean: 10 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(wind), kf(6, { xb: 80, loaded: 1, lean: 8 }), kf(4, {})] };
    A.hurt = hurt(k, H, { xb: 150, loaded: 0, drawn: 0 });
    A.death = fall(k, H, { xb: null });
    Object.assign(A, leap(k, H, { arms: false }));
    return A;
  },
};

// ------------------------------------------------------------------------------------------------ the Iron Widow
// an iron maiden: a tapering iron case with a woman's face cast on its lid. o.open 0..1 the door swung out (spikes
// inside), o.y lift, o.sq squash on landing, o.down 0..1 toppled forward
function widow(o = {}) {
  const F = new Frame(100, 90, 44, 76), open = o.open || 0, base = o.y || 0, sq = o.sq || 0, dn = o.down || 0, k = 1 - sq * 0.05;
  // the profile in its own frame (x forward, y up from the foot), turned forward by `down` when it falls
  const P = (x, y) => { y *= k; if (!dn) return F.P([x, -(y + base)]); const a = (dn * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a); return F.P([x * c + y * s, -(-x * s + y * c) - base]); };
  const shell = [[-7, 0], [-9, 30], [-8, 44], [-5, 51], [0, 53], [4, 51], [7, 45], [8, 38], [9, 30], [7, 0]], door = 0.5;
  const sh = (L, pts, fn) => L.poly(pts.map(([x, y]) => P(x, y)), fn);
  // the case: dark iron banded, lit down its front
  F.part((L) => { const x0 = P(-9, 20)[0], x1 = P(9, 20)[0]; sh(L, shell, (x, y) => { const t = (x - x0) / Math.max(1, x1 - x0); return IR[dn ? (y % 9 === 0 ? 2 : 3) : t < 0.2 ? 2 : t < 0.62 ? 3 : 4]; }); for (const yy of [8, 20, 32]) { const a = P(-8, yy), b = P(8.5, yy); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), RU[1]); dot(L, P(5, yy + 1), RU[3]); } }, { sep: INK, sepAll: true });
  // open: the dark inside and its spikes; the door swung out on its front hinge, seen narrowing as it turns
  if (open > 0) F.part((L) => {
    sh(L, [[door, 2], [7, 2], [8.6, 30], [7.6, 40], [door, 42]], () => FD.marrow[0]);
    for (let y = 6; y < 40; y += 5) { const a = P(door + 0.5, y), b = P(door + 4.5, y + 0.6); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), IR[4]); dot(L, b, IR[5]); }
    const w = Math.sin(open * Math.PI * 0.5) * 9 + 1; sh(L, [[8, 1], [8 + w, 2], [8 + w + 1, 30], [8 + w, 41], [8, 42]], (x) => IR[(x & 1) ? 3 : 2]);
    for (let y = 7; y < 40; y += 5) { const a = P(8 + w - 0.5, y), b = P(8 + w - 0.5 - Math.cos(open * Math.PI * 0.5) * 4 - 1.5, y + 0.6); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), IR[5]); }
  }, { sep: INK });
  else F.part((L) => { const a = P(door, 2), b = P(door, 42); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), IR[1]); for (const yy of [10, 34]) dot(L, P(door - 1, yy), IR[5], 2, 2); }, { sep: INK });
  // the face cast on the lid, painted once: a pale woman's face, dark lids, a red mouth
  F.part((L) => { const c = P(4.6, 45.5); L.ellipse(c[0], c[1], 3.4, 4.2, (x, y, u, v) => (u > 0.35 ? FD.porcelain[4] : u < -0.5 ? FD.porcelain[2] : FD.porcelain[3])); dot(L, [c[0], c[1] - 1], INK, 3, 1); dot(L, [c[0] + 2, c[1] - 1], INK); dot(L, [c[0] + 1, c[1] + 2], FD.rosy[2], 2, 1); const hb = P(2, 50); L.rect(Math.round(hb[0]) - 1, Math.round(hb[1]), 6, 1, IR[1]); }, { sep: INK });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}
KINDS.ironwidow = {
  name: 'Iron Widow', kit: {}, draw: (k, p) => widow(p),
  anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(20, {}), kf(6, { sq: 1 }), kf(14, {}), kf(6, { open: 0.08 })] };
    // it moves in hops: settle, spring (the game throws it), land with a jolt
    A.walk = { frames: [kf(6, { sq: 1 }), kf(4, { y: 2 }), kf(12, { y: 3 }), kf(4, { sq: 2 }), kf(4, { sq: 1 })] };
    // the door swings wide on its spikes and holds there (the tell), the lunge, and it slams
    A.clamp = { hit: [4, 5], box: [0, -48, 26, 48], frames: [kf(4, { open: 0.3 }), kf(4, { open: 0.65 }), kf(14, { open: 1 }), kf(4, { open: 1, y: 3 }), kf(2, { open: 0.4, y: 2 }), kf(4, { open: 0, sq: 2 }), kf(12, { sq: 1 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { open: 0.2, sq: 1 }), kf(6, { open: 0.05 })] };
    // jump: squats into its springs, the case off the floor and rising, dropping; land: a boom and a jolt
    A.jump = { frames: [kf(6, { sq: 2 }), kf(6, { y: 4 }), kf(6, { y: 2 })] };
    A.land = { frames: [kf(4, { sq: 2 }), kf(6, { sq: 1 })] };
    A.death = { blink: 30, frames: [kf(4, { open: 0.6 }), kf(4, { open: 1, down: 0.25 }), kf(3, { open: 1, down: 0.6 }), kf(4, { open: 1, down: 1, sq: 1 }), kf(50, { open: 1, down: 1 })] };
    return A;
  },
};

// ------------------------------------------------------------------------------------------------ bake
export function bake(only = null) {
  const pack = new Pack('foe_gaol');
  for (const [id, K] of Object.entries(KINDS)) {
    if (only && id !== only) continue;
    pack.name(id, K.name);
    const k = K.kit, A = K.anims(k), cache = new Map();
    const render = (fr) => { if (fr.F) return fr.F; const key = JSON.stringify(fr.p); let F = cache.get(key); if (!F) { F = (K.draw || man)(k, fr.p); cache.set(key, F); } return F; };
    for (const [name, an] of Object.entries(A)) { const { frames, ...extra } = an; pack.anim(id, name, frames.map((fr) => ({ dur: fr.dur, F: render(fr), adv: fr.adv })), extra); }
  }
  // missiles and puffs: embers off the iron, the noose and its rope, a crossbow bolt at sixteen headings, the
  // censer's choking smoke, dust where an axe or a ball comes down
  pack.fx('ember', [0, 1, 2, 3].map((i) => puff(12, (L, c) => { ball(L, c[0], c[1], 2 - (i & 1) * 0.4, 2 - (i & 1) * 0.4, [FL[1], FL[2], FL[3], FL[4]]); dot(L, [c[0] - 1 + (i >> 1), c[1] + 2], FL[2]); }, { outline: 1 })), { dur: 3 });
  pack.fx('noose', [0, 1, 2, 3].map((i) => puff(16, (L, c) => { const a = i * 0.5; L.ellipse(c[0], c[1], 3.6 - Math.abs(Math.sin(a)) * 1.4, 3.6, (x, y, u, v) => (u * u + v * v > 0.42 ? HE[v < 0 ? 4 : 2] : 0)); dot(L, [c[0] - 1, c[1] + 3], HE[3], 2, 2); }, { outline: 1 })), { dur: 3 });
  pack.fx('rope', [puff(4, (L, c) => { dot(L, [c[0] - 1, c[1] - 1], HE[3], 2, 1); dot(L, [c[0] - 1, c[1]], HE[2], 2, 1); })], { dur: 99 });
  pack.fx('bolt', headings(16, 22, (L, u, n, c) => { bar(L, add(c, u, -7), add(c, u, 5), 1.4, WD, 4); L.poly([add(c, u, 4.4), add(add(c, u, 5), n, 1.6), add(c, u, 8.4), add(add(c, u, 5), n, -1.6)], () => IR[4]); dot(L, add(c, u, 7), IR[5]); for (const s of [-1, 1]) { const a = add(c, u, -6.4), b = add(add(c, u, -4.4), n, s * 1.4); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), s > 0 ? PA[4] : PA[2]); } }), { angles: 16 });
  pack.fx('smoke', [0, 1, 2, 3, 4, 5].map((i) => puff(32, (L, c) => { const r = 5 + i * 1.3, k = i > 3 ? (i - 3) * 0.3 : 0; for (const [dx, dy, s] of [[-5, 2, 1], [4, 1, 0.9], [0, -3, 1.1], [-2, 4, 0.7]]) L.ellipse(c[0] + dx * (1 + i * 0.15), c[1] + dy - i * 0.6, r * s * 0.6, r * s * 0.5, (x, y, u, v) => (hash(x >> 1, y >> 1, i) < k ? 0 : v < -0.3 ? FD.ghostV[3] : u > 0.2 ? FD.ghostV[2] : FD.ghostV[1])); }, { outline: 1 })), { dur: 8 });
  pack.fx('dust', [0, 1, 2, 3].map((i) => puff(28, (L, c) => { for (const [dx, dy, r] of [[-5, 0, 3], [4, -1, 3.4], [0, -3, 2.6], [8, 1, 2]]) { const rr = r * (1 + i * 0.3); if (i < 3) L.ellipse(c[0] + dx * (1 + i * 0.4), c[1] + dy - i * 1.4, rr, rr * 0.75, (x, y, u, v) => (v < -0.3 ? ENV.stone ? ENV.stone[4] : SA[4] : ENV.stone ? ENV.stone[3] : SA[3])); else L.ellipse(c[0] + dx * 2, c[1] + dy - 5, rr * 0.5, rr * 0.4, ENV.stone ? ENV.stone[2] : SA[2]); } }, { oy: 20 })), { dur: 4 });
  pack.keepTones();
  return { ...pack.bake(), pack };
}

if (process.argv[1] && process.argv[1].endsWith('gaol.mjs')) {
  const out = process.argv[2] || os.tmpdir() + '/foes_dead/sheets', only = process.argv[3] || null;
  const { pack } = bake(only); const b = pack.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  console.log(pack.sheets(out, +(process.argv[4] || 3)).join('\n'));
}
