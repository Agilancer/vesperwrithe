// The Thorn Conservatory's second pass (20 December 2026): the mandrake, the pitcher plant and the seed gourd, drawn with
// the craft (_craft.mjs) on the rigs and clips plants.mjs already had. Each body is an outline through control points
// in its own space (x forward, y down, the floor on y = 0) that the pose moves (the root hauled up out of its hole, the
// jug's spine bending from a planted foot, the gourd rocking back on its stem), raised into a lit form by model(), then
// the hand-pixelled parts: faces, ribs, warts, teeth, veins. Clips, timing, hit frames and release points are the
// game's (src/foes/plants.js) and unchanged; pose words not in the old painters (arm, lean, fall, swell, burst ...) are
// this file's own.
import { clamp, lerp } from './_wild.mjs';
import { FOES_BEASTS as P, ENV, INK } from '../palette.mjs';
import { model, shape, taper, trace, stamp, despeckle, turn, union, minus, meet, spline } from './_craft.mjs';

const EARTH = ENV.earth;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// a unit vector at deg: 0 = straight up, 90 = forward (x+), 180 = down, -90 = back
const up = (deg) => { const a = (deg * Math.PI) / 180; return [Math.sin(a), -Math.cos(a)]; };
const along = (q, deg, l) => add(q, up(deg), l);
const fill = (L, m, c) => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) L.px(x, y, c); };

// a leaf from its base at deg (0 up), len long, wid wide: a pointed oval whose margin waves `wave` px; returns the
// outline (world points) and its midrib
function leafPts(base, deg, len, wid, wave = 0, curl = 0) {
  const n = 7, l = [], r = [], rib = [];
  let q = base, a = deg;
  for (let i = 0; i <= n; i++) {
    const t = i / n, hw = wid * Math.sin(Math.min(1, t * 1.15) * Math.PI) ** 0.75 * (1 - t * 0.15), nx = up(a + 90), wv = wave * Math.sin(t * 9.4) * (t > 0.1 && t < 0.92 ? 1 : 0);
    rib.push(q); l.push(add(q, nx, -(hw + wv))); r.push(add(q, nx, hw - wv * 0.6));
    q = along(q, a, len / n); a += curl / n;
  }
  return { pts: [...l, ...r.reverse()], rib };
}
// lay a leaf: modelled flat in its ramp (lo..hi), its midrib a step lighter, two veins; dark: the far, shaded side
function leaf(L, T, lf, R, o = {}) {
  const m = shape(L, lf.pts.map(T)); if (!m.bounds()) return null;
  model(L, m, R, { depth: o.depth ?? 0.35, lo: o.lo ?? 2, hi: o.hi ?? 5, blur: 1, rim: o.rim ?? 1, amb: 0.3 });
  const rib = lf.rib.slice(0, -1).map(T);
  trace(L, rib, R[clamp((o.hi ?? 5) - (o.dark ? 1 : 0), 0, R.length - 1)], { only: (x, y) => m.a(x, y) && m.a(x, y - 1) && m.a(x, y + 1) });
  return m;
}

// ------------------------------------------------------------------------------------------------ the mandrake
// The root that screams. Buried, it is a rosette of broad, crinkled dark leaves on a mound of loose earth with a knot of
// purple bell flowers at its heart. Near him it heaves the earth up and hauls itself out: a pale forked root the shape
// of a little man, a fat wrinkled tuber ringed with growth creases and bearded with root hairs, two root-legs whose tips
// stay down in the earth, two thin root-arms that end in forked rootlets, and a face in the upper tuber (deep hollow
// eyes under a creased brow, a knob of a nose, a mouth that opens into a round black scream). The leaves stand up off
// its crown and shake with it. Pose: up (0 under .. 1 out), mouth, arm (-1 braced on the soil, 0 at its sides, 1 thrown
// up in a V), shake, sway, lean (the tuber rocked about the hips, + forward), swell (the breath before a shriek), wilt
// (dying: the leaves fall and the root darkens), fall (dying: it topples back out of its hole onto the flags)
const MR = P.root, ML = P.leaf, MF = P.violet;
const DROP = 27;   // how far down the hole the crown sits when it is under (crown at the mound's top)
export function drawMandrake(F, p) {
  const u = p.up || 0, sh = p.shake ? (p.shake & 1 ? 1 : -1) : 0, mo = p.mouth || 0, sw = p.sway || 0, wilt = p.wilt || 0, fall = p.fall || 0;
  const arm = p.arm ?? (u > 0.95 ? mo * 0.8 : u > 0.5 ? -1 : 0), lean = (p.lean || 0) - fall * 4, swell = p.swell || 0;
  const T = (q) => F.P(q), dy = (1 - u) * DROP, out = u > 0.08;
  // the whole root is posed about its hips, then shifted down the hole; falling, it turns back about the rim of its hole
  const HIP = [0, -9];
  const X = (q) => { let r = turn(q, HIP, lean); r = [r[0] + sh * 0.6, r[1] + dy]; if (fall) { r = turn(r, [-4, -1], -fall * 82); r = [r[0] - fall * 3, r[1] - fall * 3.4]; } return r; };
  const XL = (q) => { let r = [q[0] + sh * 0.3, q[1] + dy]; if (fall) { r = turn(r, [-4, -1], -fall * 82); r = [r[0] - fall * 3, r[1] - fall * 3.4]; } return r; };   // the legs: not leaned
  const dark = wilt * 1.2;   // the root goes a step darker as it dies
  // the mound: whole while it is under; split by the hole (a back heap and a front lip) while it comes out
  const heave = u > 0 && u < 0.5 ? Math.sin(u / 0.5 * Math.PI) : 0, mw = 11 + u * 2.5, mh = 3.6 + heave * 2.4;
  const mound = (L, front) => {
    const pts = front ? [[-mw * 0.95, 0.8], [-mw * 0.62, -mh * 0.55], [-mw * 0.3, -mh * 0.72], [mw * 0.1, -mh * 0.66], [mw * 0.55, -mh * 0.5], [mw * 0.98, 0.8]]
      : [[-mw * 1.02, 0.8], [-mw * 0.8, -mh * 0.7], [-mw * 0.4, -mh], [0, -mh * 1.06], [mw * 0.42, -mh * 0.95], [mw * 0.82, -mh * 0.62], [mw * 1.04, 0.8]];
    const m = shape(L, pts.map(T)), floor = Math.round(F.P([0, -0.5])[1]);
    model(L, m, EARTH, { floor, depth: 0.5, lo: front ? 1 : 0, hi: front ? 4 : 3, blur: 1, rim: 1, ao: [3, 0.4] });
    // clods and stones in the turned earth, each a cluster lit on top
    for (const [cx, cy, s] of front ? [[-mw * 0.55, -mh * 0.45, 1], [mw * 0.3, -mh * 0.42, 0], [-mw * 0.1, -mh * 0.2, 0]] : [[-mw * 0.5, -mh * 0.75, 1], [mw * 0.45, -mh * 0.72, 0]])
      stamp(L, s ? ['.ll', 'ldd', 'dd.'] : ['ll', 'dd'], { l: EARTH[4] ?? EARTH[3], d: EARTH[1] }, T([cx, cy]), [1, 1], { only: (x, y) => m.a(x, y) });
    // cracks where it heaves
    if (!front && heave > 0.2) for (const [a, b] of [[[-2, -mh], [-5, -mh * 0.4]], [[1.5, -mh], [4.5, -mh * 0.5]], [[0, -mh], [0.5, -mh * 0.3]]]) trace(L, [T(a), T(b)], EARTH[0], { only: (x, y) => m.a(x, y) });
    return m;
  };
  // the dark of the hole, behind the root
  F.part((L) => { mound(L, false); if (out && !fall) { const m = shape(L, [[-6, -mh * 0.95], [0, -mh * 1.2], [6, -mh * 0.95], [5, -1], [-5, -1]].map(T)); fill(L, m, EARTH[0]); } }, { sep: EARTH[0] });
  // the rosette: broad crinkled leaves out of the crown; buried they lie open over the mound, out they stand up
  const crown = X([0.5, -31]);
  const leafAngles = (back) => {
    const base = out ? (back ? [-72, -36, 8, 46] : [-50, -16, 24, 62]) : (back ? [-88, -52, 40, 84] : [-70, -24, 14, 66]), wl = wilt * 70;
    return base.map((a, i) => a + sw * 7 + sh * 4 + lean * 0.6 - fall * 82 + (a < 0 ? -wl : wl) + (i & 1 ? 3 : -2));
  };
  const lens = (back) => (out ? (back ? [11, 14, 13.5, 10.5] : [12, 15, 14, 11]) : (back ? [11, 10, 9.5, 11.5] : [12, 10.5, 9, 12.5]));
  const curlOf = (a) => (a > 0 ? 1 : -1) * ((out ? 16 : 34) + wilt * 40);   // the blades bow over toward their tips (under: down over the mound)
  for (const [i, a] of leafAngles(true).entries()) F.part((L) => leaf(L, T, leafPts(crown, a, lens(true)[i] * (1 - wilt * 0.15), 3.9, 0.9, curlOf(a)), ML, { lo: 1, hi: 3, dark: true }), { sep: ML[0] });
  if (out) {
    // the far arm, behind the tuber
    const armP = (s) => {
      const sh0 = X([s * 5.6 + 0.6, -24.5]), ang = s > 0 ? (arm < 0 ? lerp(156, 168, -arm) : lerp(156, 46, arm)) : (arm < 0 ? lerp(-156, -170, -arm) : lerp(-156, -42, arm));
      const a2 = ang + lean - fall * 82 + (s > 0 ? -1 : 1) * (arm > 0.5 ? 12 : arm >= 0 ? -22 * (1 - arm * 2) : 0), el = along(sh0, ang + lean - fall * 82, 5.4), hd = along(el, a2, 5.2);
      return { sh0, el, hd, a2 };
    };
    const armDraw = (L, s, far) => {
      const { sh0, el, hd, a2 } = armP(s), m = shape(L, taper([[...sh0, 2.0], [...el, 1.4], [...hd, 0.8]]).map(T), false);
      model(L, m, MR, { lo: far ? 2 : 3, hi: (far ? 4 : 6) - dark, depth: 0.5, blur: 0, rim: 1 });
      for (const d of [-34, 4, 38]) trace(L, [T(hd), T(along(hd, a2 + d, 2.6))], MR[far ? 2 : 3]);   // forked rootlets
    };
    F.part((L) => armDraw(L, -1, true), { sep: MR[0] });
    // the legs: forked roots from the hips, their tips down in the earth
    const legDraw = (L, s, far) => {
      const hip = XL([s * 2.6 + 0.4, -10.5]), knee = XL([s * 4.2 + 0.6 + (fall ? 0 : sh * 0.4), -5]), ft = XL([s * 4.6 + 1, 1.5]);
      const m = shape(L, taper([[...hip, 3.2], [...knee, 2.3], [...ft, 1.2]]).map(T), false);
      model(L, m, MR, { lo: far ? 2 : 3, hi: (far ? 4 : 6) - dark, depth: 0.6, blur: 1, rim: 1 });
      trace(L, [T(knee), T(add(knee, [s * 2.4, 1.6]))], MR[far ? 1 : 2]);   // a rootlet off the shin
    };
    F.part((L) => legDraw(L, -1, true), { sep: MR[0] });
    F.part((L) => legDraw(L, 1, false), { sep: MR[0] });
    // the tuber: fat, a little lumpy, ringed with growth creases, bearded with root hairs; the face high on its front
    F.part((L) => {
      const w = 1 + swell * 0.12, st = mo * 0.6;   // the scream stretches it a little
      const body = [[1, -32 - st], [4.6 * w, -30.6 - st], [6.8 * w, -26], [7.5 * w, -20.5], [7.0 * w, -15.5], [5.2, -11], [2.2, -8.6], [-1.8, -8.8], [-5, -10.6], [-6.9 * w, -15], [-7.4 * w, -20.6], [-6.2 * w, -26.4], [-3.8 * w, -30.8 - st]];
      const m = shape(L, body.map(X).map(T)), res = model(L, m, MR, { depth: 0.9, lo: 2, hi: 6 - dark, gamma: 0.95, blur: 1, rim: 0, core: 0.3 });
      const inside = (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9;
      // growth rings: short arcs across the form, darker, broken where the face is
      for (const [y0, x0, x1] of [[-28.4, -4, 0.4], [-16.4, -6, 1.5], [-13.2, -4.5, 5], [-11, -2, 3.4], [-26.6, 4.6, 6.4]]) trace(L, [X([x0, y0]), X([(x0 + x1) / 2, y0 + 0.8]), X([x1, y0])].map(T), MR[3], { only: inside });
      // root hairs off its flanks: short tapered hairs pointing down and out
      for (const [x, y, s] of [[-7.2, -18, -1], [-6.6, -13.6, -1], [7.3, -17.6, 1], [6.2, -13, 1]]) { const a = T(X([x, y])), b = T(X([x + s * 2.4, y + 2.2])); trace(L, [a, b], MR[2]); }
      // the face: a creased brow, two deep hollows (the near one rounder), a knob of a nose, the mouth
      const ey = -23.4, near = T(X([4.8, ey])), farE = T(X([0.6, ey]));
      const sad = mo > 0.5 ? 1 : 0;
      stamp(L, ['bbb', '.kk', '.kk'].concat(mo > 0.5 ? ['.k.'] : []), { b: MR[2], k: INK }, near, [1, 1], { only: inside });
      stamp(L, ['bb.', 'kk.', 'k..'], { b: MR[2], k: INK }, farE, [1, 1], { only: inside });
      if (sad) stamp(L, ['b..', '.b.'], { b: MR[2] }, T(X([2.2, ey - 2.6])), [0, 0], { only: inside });   // the brow knits as it screams
      stamp(L, ['.l', 'ld', 'd.'], { l: MR[5 - dark | 0], d: MR[2] }, T(X([3.2, -21.2])), [1, 0], { only: inside });   // the nose
      const mc = X([2.8, -18.2 - st * 0.4]);
      if (mo < 0.15) trace(L, [T(add(mc, [-1.6, 0.4])), T(add(mc, [0, 0])), T(add(mc, [1.8, 0.5]))], MR[1], { only: inside });
      else {
        const mw2 = 1.4 + mo * 1.6, mh2 = 1 + mo * 3.6, mm = meet(shape(L, [[0, -mh2 * 0.5], [mw2, -mh2 * 0.2], [mw2 * 0.8, mh2 * 0.5], [0, mh2 * 0.6], [-mw2 * 0.9, mh2 * 0.4], [-mw2, -mh2 * 0.25]].map((q) => T(add(mc, q)))), m);
        // a lit lower lip, a shade inside the upper one, black in the throat
        for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (mm.a(x, y)) L.px(x, y, !mm.a(x, y + 1) && mm.a(x, y - 1) && mo > 0.5 ? MR[1] : INK);
        for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (!mm.a(x, y) && mm.a(x, y - 1) && m.a(x, y) && mm.a(x, y - 2)) L.px(x, y, MR[5 - dark | 0]);
      }
      despeckle(L, { keep: (c) => c === INK });
    }, { sep: MR[0] });
    F.part((L) => armDraw(L, 1, false), { sep: MR[0] });
  }
  // the front of the rosette, each blade its own, and the flowers at its heart
  for (const [i, a] of leafAngles(false).entries()) F.part((L) => leaf(L, T, leafPts(crown, a, lens(false)[i] * (1 - wilt * 0.15), 4.3, 1.0, curlOf(a)), ML, { lo: 2, hi: 5 - Math.round(wilt * 2) }), { sep: ML[1] });
  F.part((L) => {
    if (wilt < 0.7) {   // three small purple bells on short stalks
      for (const [dx, dh, k] of [[-2.2, 3.2, 0], [1.4, 4.2, 1], [3.8, 2.4, 0]]) {
        const st = turn(add(crown, [dx, -dh]), crown, sw * 7 + sh * 4 + lean * 0.6 - fall * 82);
        trace(L, [T(crown), T(st)], P.stem[3]);
        stamp(L, k ? ['.ll.', 'lmmd', 'mmdd', '.m.d'] : ['ll.', 'lmd', 'm.d'], { l: MF[5], m: MF[4], d: MF[2] }, T(st), [1, 1]);
      }
    }
    despeckle(L, { keep: (c) => c === MF[5] || c === MF[2] });
  }, { sep: ML[0] });
  // the front lip of the hole over its feet (while it is out), and clods thrown up as it breaks out
  if (out && !fall) F.part((L) => mound(L, true), { sep: EARTH[0] });
  if (p.clods) F.part((L) => { for (const [x, y, s] of [[-mw - 2, -1, 1], [mw + 3, -2, 0], [mw + 6, -1, 1], [-mw - 6, -1, 0]]) stamp(L, s ? ['ll', 'dd'] : ['ld'], { l: EARTH[3], d: EARTH[1] }, T([x * p.clods, y]), [0, 1]); });
}
const fadeOut = (base, n = 3, dur = 5) => Array.from({ length: n }, (_, i) => [dur, { ...base, fade: [0.35, 0.65, 0.88][i] }]);
export const mandrakeAnims = () => ({
  idle: { loop: true, frames: [[14, { sway: 0 }], [10, { sway: 1 }], [14, { sway: 0 }], [10, { sway: -1 }]] },
  // the earth heaves and cracks, the crown breaks out, it braces its arms on the rim and hauls, then out with its arms
  // flung up and its mouth wide, screaming with its whole body; the arms come down over the last two frames
  attack: { loop: false, hit: 4, frames: [[5, { up: 0.15, shake: 1 }], [5, { up: 0.3, shake: 2, clods: 0.5 }], [5, { up: 0.6, shake: 1, arm: -1, clods: 1 }], [6, { up: 0.9, mouth: 0.4, arm: -0.4, lean: -6, swell: 1 }],
    [4, { up: 1, mouth: 1, shake: 1, arm: 1 }], [4, { up: 1, mouth: 1, shake: 2, arm: 1 }], [4, { up: 1, mouth: 1, shake: 1, arm: 1 }], [4, { up: 1, mouth: 0.8, shake: 2, arm: 0.8 }], [8, { up: 1, mouth: 0.3, arm: 0.3, lean: 2 }]] },
  sink: { loop: false, frames: [[5, { up: 0.7, arm: -1 }], [5, { up: 0.4, arm: -1 }], [5, { up: 0.15 }], [6, { up: 0 }]] },
  upIdle: { loop: true, frames: [[10, { up: 1, mouth: 0.1 }], [8, { up: 1, sway: 1, arm: 0.12, lean: 2 }], [10, { up: 1, mouth: 0.2, shake: 1 }], [8, { up: 1, sway: -1, arm: -0.12, lean: -2 }]] },
  // up already: it draws a breath (swelling, arms pulled down, rocked back), then screams again
  shriek: { loop: false, hit: 2, frames: [[8, { up: 1, mouth: 0.3, sway: -1, arm: -0.6, lean: -7, swell: 1 }], [4, { up: 1, mouth: 0.7, shake: 1, arm: 0.5, lean: -2 }], [4, { up: 1, mouth: 1, shake: 1, arm: 1 }], [4, { up: 1, mouth: 1, shake: 2, arm: 1 }],
    [4, { up: 1, mouth: 1, shake: 1, arm: 1 }], [4, { up: 1, mouth: 0.8, shake: 2, arm: 0.8 }], [8, { up: 1, mouth: 0.3, arm: 0.3, lean: 2 }]] },
  hurt: { loop: false, frames: [[3, { up: 0, sway: 2, shake: 1 }], [6, {}]] },
  hurtUp: { loop: false, frames: [[3, { up: 1, mouth: 1, shake: 1, arm: 0.6, lean: -9 }], [5, { up: 1, mouth: 0.3, lean: 3 }]] },
  // one last scream, it topples back out of its hole, and lies on the flags with its leaves limp
  death: { loop: false, frames: [[5, { up: 1, mouth: 1, arm: 1, lean: -8, wilt: 0.2 }], [5, { up: 1, mouth: 0.6, arm: 0.6, fall: 0.5, wilt: 0.6 }], [24, { up: 1, fall: 1, wilt: 1, arm: 0.2 }], ...fadeOut({ up: 1, fall: 1, wilt: 1, arm: 0.2 })] },
});

// ------------------------------------------------------------------------------------------------ the pitcher plant
// A pitcher as tall as his waist out of a clump of strap leaves: a purple jug blotched darker and veined in red, a fat
// bowl on a narrow foot, a waist, a flaring neck, two fringed wings down its front; a glossy ribbed rim (the peristome)
// in red, its inner edge toothed over the dark throat, and a hood of a lid on a hinge at the back of the rim with a
// spur behind it. It breathes; to spit it swells with acid, rears back on its foot (the spine bends, the foot stays
// planted) with the lid thrown up, then pitches forward, squeezing the bowl, and the acid goes from the mouth (8 px
// over his spit point, src/foes/plants.js: x + 4, y - 40). Dying it topples back over its foot and lies on the flags,
// the acid running out of its mouth. Pose: lid (0 over the mouth .. 1 thrown back), tilt (deg, + forward), sway,
// swell (+ full, - squeezed), fall (0 .. 1 lying on its back), spill (acid out on the floor), spray (drops on the lip)
const PV = P.violet, PR = P.petal, PA = P.acid, PL = P.leaf, PS = P.stem;
// the jug's spine from its planted foot: nodes { q, a (deg, 0 up), hw }
export function pitcherSpine(p) {
  const tl = (p.tilt || 0) + (p.sway || 0) * 2.4, sw = p.swell || 0, n = 10, len = 38, out = [];
  const W = [[0, 3.4], [0.09, 6.4], [0.23, 9.2], [0.36, 8.6], [0.5, 5.4], [0.62, 3.9], [0.76, 4.2], [0.9, 5.3], [1, 6.0]];
  const hwAt = (t) => { for (let i = 1; i < W.length; i++) if (t <= W[i][0]) { const k = (t - W[i - 1][0]) / (W[i][0] - W[i - 1][0]); return lerp(W[i - 1][1], W[i][1], k); } return W.at(-1)[1]; };
  let q = [0, -0.6];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = tl * Math.pow(t, 1.3), bowl = t > 0.1 && t < 0.5 ? Math.sin(((t - 0.1) / 0.4) * Math.PI) : 0;
    out.push({ q, a, t, hw: hwAt(t) * (1 + sw * 0.14 * bowl), bulge: bowl * (1.6 + sw * 0.6) });
    q = along(q, a, len / n);
  }
  return out;
}
export function drawPitcher(F, p) {
  const fall = p.fall || 0, lid = p.lid || 0, T0 = (q) => F.P(q);
  let S = pitcherSpine(p);
  // falling, the jug turns back over the heel of its foot; it is then lifted to lie on the flags
  let lift = 0;
  const FX = (q) => (fall ? add(turn(q, [-4, 0], -fall * 86), [0, -lift]) : q);
  if (fall) { let lo = -99; for (const s of S) { const e = FX(add(s.q, up(s.a - 90), s.hw)); lo = Math.max(lo, e[1], FX(add(s.q, up(s.a + 90), s.hw))[1]); } lift = Math.max(0, lo + 0.4); }
  const T = (q) => T0(FX(q));
  const side = (s, k) => add(add(s.q, up(s.a + 90), s.bulge * 0.6), up(s.a + 90), k * s.hw);   // a point across the jug: k -1 back .. 1 front
  const top = S.at(-1), aT = top.a - fall * 86;
  // the strap leaves on the floor and the coiled tendril
  F.part((L) => {
    for (const [x, a, l, k] of [[-2, -84, 15, 0], [1.5, 82, 16, 1], [-1, -62, 11, 1], [1, 58, 10, 0]]) leaf(L, T0, leafPts([x, -1.2], a, l, 2.5, 0.3, (a > 0 ? 1 : -1) * 18), PL, { lo: k ? 2 : 1, hi: k ? 5 : 3, dark: !k });
    const c0 = [-9, -2.5]; trace(L, [T0([-3, -2]), T0([-7, -4.6]), T0([-10, -4.4]), T0([-10.6, -2.6]), T0([-9.2, -1.8]), T0([-8.6, -3])], PS[3]);
    void c0;
  }, { sep: PL[0] });
  // the lid's spur and the far half of the lid when it stands back (behind the rim)
  const hinge = side(top, -0.9), la = lerp(34, -48, lid) + top.a;
  const lidPts = () => { const tip = along(hinge, la, 13), n = up(la + 90), pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(add(mid(hinge, tip, t), n, Math.sin(Math.min(1, 0.15 + t * 1.1) * Math.PI) ** 0.55 * 5.6 * (1 - t * 0.15))); } for (let i = 6; i >= 0; i--) { const t = i / 6; pts.push(add(mid(hinge, tip, t), n, -(Math.sin(Math.min(1, 0.15 + t * 1.1) * Math.PI) ** 0.55) * 2.6)); } return { pts, tip, n }; };
  const lidBack = lid > 0.45 || fall > 0.3;
  const drawLid = (L) => {
    const { pts, tip, n } = lidPts(), m = shape(L, pts.map(T)), res = model(L, m, PV, { depth: 0.45, lo: 2, hi: 5, blur: 1, rim: 1, amb: 0.3 });
    // the keel down its middle, and the glands on its underside (dark dots in pairs) where it shows
    trace(L, [T(along(hinge, la, 1.5)), T(along(hinge, la, 10))], PV[3], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9 });
    for (const t of [0.35, 0.6]) stamp(L, ['dd'], { d: PR[2] }, T(add(mid(hinge, tip, t), n, -1.6)), [0, 0], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9 });
    // the spur behind the hinge
    trace(L, [T(hinge), T(along(hinge, la - 150, 3.2))], PV[3]);
  };
  if (lidBack) F.part(drawLid, { sep: PV[0] });
  // the jug
  F.part((L) => {
    const spine = S.map((s) => [...add(s.q, up(s.a + 90), s.bulge * 0.6), s.hw]);
    const m = shape(L, taper(spine, 4).map(T), false), floor = Math.round(F.P([0, -0.5])[1]);
    // which node a pixel is nearest: its height up the jug (t) and how far across (k)
    const W = S.map((s) => T(add(s.q, up(s.a + 90), s.bulge * 0.6)));
    const tk = (x, y) => { let b = 0, bd = 1e9; for (let i = 0; i < W.length; i++) { const d = (W[i][0] - x) ** 2 + (W[i][1] - y) ** 2; if (d < bd) { bd = d; b = i; } } return S[b].t; };
    const res = model(L, m, PV, { floor: fall ? undefined : floor, depth: 0.95, lo: 2, hi: 5, gamma: 0.95, blur: 1, rim: 1, rimW: 1.2, core: 0.32, ao: [4, 0.3],
      fn: (x, y, s) => { const t = tk(x, y); if (t < 0.1) return { c: PL[clamp(Math.round(s) + 1, 1, 5)] }; if (t < 0.16 && ((x + y) & 1)) return { c: PL[clamp(Math.round(s), 1, 4)] }; return s; } });
    const inside = (x, y) => m.a(x, y) && res.f.d(x, y) > 1.1;
    // blotches: clusters a step and two darker, set on the jug and turned with it
    for (const [t, k, r, d] of [[0.3, -0.45, 1.8, 1], [0.42, 0.25, 1.5, 1], [0.27, 0.55, 1.2, 2], [0.56, -0.2, 1.2, 1], [0.7, 0.4, 1.1, 1], [0.84, -0.4, 1.2, 1], [0.2, -0.05, 1.1, 2]]) {
      const i = Math.round(t * 10), c = side(S[i], k), bm = shape(L, [[r, 0], [r * 0.4, r * 0.8], [-r * 0.7, r * 0.6], [-r, -0.2], [-r * 0.2, -r * 0.7], [r * 0.7, -r * 0.6]].map((o) => T(add(c, turn(o, [0, 0], S[i].a)))));
      for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (bm.a(x, y) && inside(x, y)) { const cur = L.get(x, y), j = PV.indexOf(cur); if (j > 0) L.px(x, y, PV[Math.max(0, j - d)]); }
    }
    // red veins running up the jug from the foot to the neck
    for (const k of [-0.4, 0.42]) trace(L, S.slice(2, 9).map((s, i) => T(side(s, k * (1 - i * 0.04)))), (x, y) => (L.get(x, y) === PV[5] || L.get(x, y) === PV[4] ? PR[3] : PR[2]), { only: inside });
    despeckle(L, { keep: (c) => c === PR[2] || c === PR[3] });
  }, { sep: PV[0] });
  // the wing down its front: a fringed ridge
  F.part((L) => {
    const ridge = S.slice(2, 10).map((s) => T(side(s, 0.74))), shade = S.slice(2, 10).map((s) => T(side(s, 0.6)));
    trace(L, shade, PV[2]); trace(L, ridge, PV[5]);
    for (let i = 3; i <= 5; i++) { const a = side(S[i], 0.86), b = add(a, up(S[i].a + 130), 1.8); trace(L, [T(a), T(b)], PV[3]); }   // its fringe
  });
  // the rim: an oblique ring, higher at the back; ribbed red, its inner edge toothed over the throat
  F.part((L) => {
    const c = add(top.q, up(top.a + 90), 0.4), ua = top.a + 90 - 14, A = top.hw + 1.4, B = 2.6;   // across (back to front) and its depth
    const E = (k, r) => T(add(add(c, up(ua), Math.cos(k) * A * r), up(ua - 90), Math.sin(k) * B * r));
    const ring = []; for (let i = 0; i < 16; i++) ring.push(E((i / 16) * Math.PI * 2, 1));
    const inner = []; for (let i = 0; i < 16; i++) inner.push(E((i / 16) * Math.PI * 2, 0.62));
    const mo = shape(L, ring), mi = shape(L, inner), band = minus(mo, mi);
    // the throat: dark; acid deep in it when the lid is up and the jug leans back
    fill(L, mi, INK);
    if (lid > 0.3 || (p.tilt || 0) < -4) { const g = E(Math.PI * 0.5, 0.25); stamp(L, ['aaA', '.aa'], { a: PA[3], A: PA[5] }, g, [1, 0], { only: (x, y) => mi.a(x, y) }); }
    // the ribs: across the peristome every other pixel along the ring, lit on its upper edge
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (band.a(x, y)) {
      const topEdge = !mo.a(x, y - 1), rib = ((x + Math.round(y * 0.5)) & 1) === 0;
      L.px(x, y, topEdge ? PR[5] : rib ? PR[4] : PR[3]);
    }
    // teeth on the inner edge at the back, hanging into the throat
    for (const k of [Math.PI * 1.15, Math.PI * 1.35, Math.PI * 0.85]) { const q = R0(E(k, 0.62)); if (mi.a(q[0], q[1] + 1)) L.px(q[0], q[1] + 1, PR[5]); }
    if (p.spray) for (const [dx, dy] of [[2, -2], [4, -3], [5, -1]]) { const q = R0(E(0, 1)); stamp(L, ['ab'], { a: PA[5], b: PA[3] }, [q[0] + dx * p.spray, q[1] + dy * p.spray], [0, 0]); }
    if (p.drip) { const q = R0(E(0.25, 1)); stamp(L, ['a', 'a', 'b'], { a: PA[4], b: PA[3] }, [q[0], q[1] + 1], [0, 0]); }
  }, { sep: PR[0] });
  if (!lidBack) F.part(drawLid, { sep: PV[0] });
  // the acid run out of the mouth onto the flags
  if (p.spill) F.part((L) => { const q = FX(top.q), m = shape(L, [[q[0] - 8 * p.spill, 0.6], [q[0] - 6, -1.3], [q[0] - 1, -1.8], [q[0] + 3, -1.2], [q[0] + 5, 0.6]].map(T0)); model(L, m, PA, { lo: 2, hi: 5, depth: 0.3, blur: 0, rim: 1 }); });
}
export const pitcherAnims = () => ({
  idle: { loop: true, frames: [[14, { sway: 0 }], [10, { sway: 1, lid: 0.1, swell: 0.15 }], [14, { sway: 0 }], [10, { sway: -1, swell: -0.1 }]] },
  // the lid lifts, the bowl fills and it rears back on its foot; it pitches forward squeezing the bowl and spits; it
  // rocks back past upright and settles over two frames
  attack: { loop: false, hit: 3, frames: [[6, { lid: 0.5, swell: 0.4, tilt: -3 }], [6, { lid: 1, tilt: -8, swell: 0.8 }], [6, { lid: 1, tilt: -15, swell: 1.1 }], [3, { lid: 1, tilt: 14, swell: -0.7, spray: 1 }], [8, { lid: 0.8, tilt: 6, swell: -0.3, drip: 1 }], [8, { lid: 0.2, tilt: -2, swell: 0.05 }]] },
  hurt: { loop: false, frames: [[3, { tilt: -12, lid: 0.6, swell: -0.4 }], [6, { tilt: 3 }]] },
  death: { loop: false, frames: [[5, { tilt: -18, lid: 1, swell: -0.5 }], [5, { fall: 0.5, lid: 1 }], [24, { fall: 1, lid: 0.7, spill: 1 }], ...fadeOut({ fall: 1, lid: 0.7, spill: 1 })] },
});

// ------------------------------------------------------------------------------------------------ the seed gourd
// An ornamental gourd the size of his boot on a thick stem out of three lobed squash leaves and a coiled tendril:
// ribbed and squat, butter-yellow above and mottled green toward the blossom end, a few raised warts on its shoulder, a
// dried twist of the old flower on its crown, a green calyx clasping it from below; and in front a crooked neck that
// turns to him and ends in a puckered mouth. To aim it rocks back on its stem toward the heading (level .. straight up,
// 22.5 deg steps) and swells its cheeks, the mouth pursed; it spits with the bulb going slack, the lips flared, the neck
// kicked back (the seed leaves 11 px from its middle, 14 up: src/foes/plants.js). Dying it swells until it cracks, then
// bursts: the halves lie on the leaves, the seeds spilled on the flags. Pose: aim (0..4, -1 drooped), puff (+ swollen,
// - slack), recoil, crack, burst
const GY = P.spore, GG = P.leaf, GS = P.stem, SEEDC = P.gill;
export function drawGourd(F, p) {
  const aim = p.aim || 0, pf = p.puff || 0, rc = p.recoil || 0, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  // the leaves and the coiled tendril (the same in every frame)
  F.part((L) => {
    for (const [x, a, l, k] of [[-1, -76, 11, 0], [1.5, 78, 12.5, 1], [-0.5, -52, 7.5, 1]]) leaf(L, T, leafPts([x, -1.2], a, l, 3.6, 1.4, (a > 0 ? 1 : -1) * 30), GG, { lo: k ? 2 : 1, hi: k ? 5 : 3, dark: !k });
    trace(L, [T([2, -3]), T([5.5, -6]), T([8, -5.6]), T([8.4, -3.8]), T([7, -3.4]), T([6.8, -4.8])], GS[4]);
  }, { sep: GG[0] });
  if (p.burst) return gourdBurst(F, p, T, floor);
  const c = [-rc * 1.6, -14], rx = 7.3 + pf * 0.9 + (p.crack || 0) * 0.6, ry = 6.7 + pf * 0.6 + (p.crack || 0) * 0.4;
  const rock = -Math.max(0, aim) * 5.5 - rc * 4 + (aim < 0 ? 18 : 0);   // it rocks back toward its heading (deg)
  const pivot = [c[0], -6.4], Q = (x, y) => turn([c[0] + x, c[1] + y], pivot, rock);
  const a = aim < 0 ? 150 : 90 - aim * 22.5 + rc * 6;   // the neck's heading (0 up, 90 level forward)
  // the stem and the calyx
  F.part((L) => {
    const top = Q(0, ry - 0.6), m = shape(L, taper([[0, -0.5, 2.2], [lerp(0, top[0], 0.5) - 0.6, lerp(-0.5, top[1], 0.5), 1.8], [...top, 2.0]]).map(T), false);
    model(L, m, GS, { lo: 1, hi: 4, depth: 0.6, blur: 0, rim: 1 });
  }, { sep: GS[0] });
  // the bulb
  F.part((L) => {
    const pts = []; for (let i = 0; i < 20; i++) { const th = (i / 20) * Math.PI * 2, rib = 1 + 0.045 * Math.cos(th * 8), dip = 1.3 * Math.exp(-((((th + Math.PI) % (Math.PI * 2) - Math.PI) / 0.45) ** 2)); pts.push(Q(Math.sin(th) * rx * rib, -Math.cos(th) * ry * rib + dip)); }
    const m = shape(L, pts.map(T)), lx = (x, y) => { const w = turn([x - F.ox, y - F.oy], pivot, -rock); return [(w[0] - c[0]) / rx, (w[1] - c[1]) / ry]; };
    const res = model(L, m, GY, { depth: 0.95, lo: 1, hi: 5, gamma: 1.0, blur: 1, rim: 1, rimW: 1.2, core: 0.3,
      fn: (x, y, s) => { const [u, v] = lx(x, y), edge = 0.66 + Math.sin(u * 9) * 0.08; if (v > edge) return { c: GG[clamp(Math.round(s) - 1, 1, 4)] }; return s; } });
    const inside = (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9;
    // the ribs: troughs running from the crown to the blossom end, a step darker
    for (const lam of [-58, -20, 22, 60]) {
      const sl = Math.sin((lam * Math.PI) / 180), run = [], low = []; for (let k = -0.8; k <= 0.86; k += 0.2) { run.push(T(Q(rx * sl * Math.sqrt(1 - k * k), ry * k))); if (k > -0.1) low.push(T(Q(rx * sl * Math.sqrt(1 - k * k) + 0.8, ry * k))); }
      trace(L, run, (x, y) => { const cur = L.get(x, y), j = GY.indexOf(cur), g = GG.indexOf(cur); return j > 0 ? GY[j - 1] : g > 0 ? GG[g - 1] : cur; }, { only: inside });
      trace(L, low, (x, y) => (GY.indexOf(L.get(x, y)) >= 4 ? GG[4] : GG[3]), { only: inside });   // the green stripe beside each trough, up from the blossom end
    }
    // warts on the shoulder, lit on top
    for (const [u, v] of [[-0.45, -0.5], [0.1, -0.7], [0.5, -0.38], [-0.15, -0.2]]) stamp(L, ['ll', 'dd'], { l: GY[5], d: GY[2] }, T(Q(u * rx, v * ry)), [0, 0], { only: inside });
    // cracks as it bursts: dark zigzags down from the crown, a seed showing in the widest
    if (p.crack) for (const [u0, s] of [[-0.25, -1], [0.3, 1]]) { const run = [Q(u0 * rx, -ry * 0.85), Q((u0 + s * 0.12) * rx, -ry * 0.45), Q((u0 - s * 0.05) * rx, -ry * 0.1), Q((u0 + s * 0.14) * rx, ry * 0.3)]; trace(L, run.map(T), INK, { only: (x, y) => m.a(x, y) }); stamp(L, ['s'], { s: SEEDC[4] }, add(T(run[1]), [1, 0]), [0, 0]); }
    despeckle(L, { keep: (cc) => cc === INK || cc === SEEDC[4] });
  }, { sep: GY[0] });
  // the calyx clasping it from below, and the dried twist of the old flower on its crown
  F.part((L) => {
    for (const s of [-1, 1, 0]) { const b = Q(s * 1.6, ry - 0.8), t = Q(s * 4.2, ry - 3.6 + Math.abs(s) * 0.4); trace(L, [T(b), T(mid(b, t, 0.5)), T(t)], GG[s === 0 ? 4 : 3]); trace(L, [T(add(b, [0, 0.8])), T(add(mid(b, t, 0.5), [0, 0.8]))], GG[2]); }
    const tw = Q(-2.4, -ry + 0.6); trace(L, [T(tw), T(add(tw, up(rock - 30), 2.4)), T(add(add(tw, up(rock - 30), 2.6), up(rock + 70), 1.8))], P.bark[4]);
  });
  // the crooked neck and its puckered mouth
  F.part((L) => {
    const root = add(c, up(a), 4.6), tip = add(c, up(a), 10.6), bend = add(mid(root, tip, 0.55), up(a - 90), 0.9);
    const m = shape(L, taper([[...root, 3.1], [...bend, 2.1], [...tip, 2.5 + rc * 0.5]]).map(T), false);
    const res = model(L, m, GY, { depth: 0.7, lo: 1, hi: 5, blur: 0, rim: 1, core: 0.3 });
    const lip = add(c, up(a), 10.4), n = up(a + 90), wide = rc > 0.5 ? 1 : 0, open = 1 + (rc > 0.2 ? 1 : 0) - (pf > 0.9 ? 1 : 0);
    // the lip ring across the end of the neck, the hole in it
    trace(L, [T(add(lip, n, -2.2 - wide * 0.4)), T(add(lip, n, 2.2 + wide * 0.4))], GY[5]);
    if (open > 0) { const h0 = add(lip, n, -(open * 0.5)), h1 = add(lip, n, open * 0.5); trace(L, [T(h0), T(h1)], INK); if (open > 1) trace(L, [T(add(h0, up(a), -0.9)), T(add(h1, up(a), -0.9))], INK); }
    else stamp(L, ['k'], { k: INK }, T(lip), [0, 0]);
    // pucker creases behind the lip when it is pursed
    if (pf > 0.5) for (const s of [-1, 1]) trace(L, [T(add(add(lip, up(a), -1.2), n, s * 1.2)), T(add(add(lip, up(a), -2.6), n, s * 1.8))], GY[2], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.6 });
    // husk dust out of the mouth on the spit
    if (rc > 0.7) for (const [d, s] of [[3, -1.4], [4.6, 1.2], [6.4, -0.4]]) stamp(L, ['dd'], { d: GY[4] }, T(add(add(lip, up(a), d), n, s)), [0, 0]);
    despeckle(L, { keep: (cc) => cc === INK || cc === GY[5] });
  }, { sep: GY[0] });
}
// burst: the back half a cup on the leaves (rind out, pale flesh and seeds in), the front half rolled forward on its side
function gourdBurst(F, p, T, floor) {
  F.part((L) => {
    const cup = shape(L, [[-11, -0.4], [-10.6, -4.6], [-8, -7.8], [-4.6, -8.6], [-2.6, -6.4], [-3.4, -2.6], [-5, -0.4]].map(T));
    model(L, cup, GY, { floor, depth: 0.7, lo: 1, hi: 4, blur: 1, rim: 1 });
    const flesh = shape(L, [[-9.4, -1.6], [-8.6, -5.4], [-5.6, -7.2], [-4, -6], [-4.6, -2.8], [-6.4, -1.4]].map(T));
    fill(L, flesh, SEEDC[2]); for (const [x, y] of [[-7.6, -4.6], [-6, -3], [-7.8, -2.6]]) stamp(L, ['s'], { s: SEEDC[4] }, R0(T([x, y])), [0, 0]);
    const half = shape(L, [[3, -0.4], [2.4, -4.2], [5, -7.4], [9, -7.6], [12, -4.6], [12.2, -0.4]].map(T));
    model(L, half, GY, { floor, depth: 0.9, lo: 1, hi: 5, blur: 1, rim: 1, fn: (x, y, s) => (y > floor - 3 ? { c: GG[clamp(Math.round(s) - 1, 1, 4)] } : s) });
    trace(L, [T([3.4, -2]), T([4.6, -6])], GY[2]);
    // seeds out on the flags, each a pale flat lozenge lit on top
    for (const [x, s] of [[-14, 0], [15, 1], [18, 0], [-17, 1], [1, 0]]) stamp(L, s ? ['ll.', '.dd'] : ['ld'], { l: SEEDC[4], d: SEEDC[2] }, T([x, -1]), [0, 0]);
    despeckle(L, { keep: (cc) => cc === SEEDC[4] });
  }, { sep: GY[0] });
}
export const gourdAnims = () => {
  const A = { idle: { loop: true, frames: [[16, {}], [12, { puff: 0.3 }]] } };
  for (let i = 0; i <= 4; i++) { A['aim' + i] = { loop: false, frames: [[6, { aim: i, puff: 0.6 }], [6, { aim: i, puff: 1.2 }]] }; A['fire' + i] = { loop: false, frames: [[3, { aim: i, recoil: 1, puff: -0.4 }], [8, { aim: i, recoil: 0.4, puff: -0.1 }]] }; }
  return Object.assign(A, { hurt: { loop: false, frames: [[3, { puff: -0.6, recoil: 1 }], [6, { puff: 0.15 }]] }, death: { loop: false, frames: [[4, { puff: 1.6, crack: 1 }], [20, { burst: 1 }], ...fadeOut({ burst: 1 })] } });
};
