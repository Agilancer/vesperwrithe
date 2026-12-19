// The Mourner of the 18 December redesign, taken through the owner's monster-art directive (19 December 2026).
// zombie.mjs owns the rig, the clips, the limb-loss and collapse states, the Gravewalker and the Gate Corpse (who is
// painted by the recast's harness, unchanged); this file paints the Mourner's redesigned body on that rig.
//
// The design stays as rebuilt: a skull under a pale veil and a gold tiara with a violet stone, an ivory collar, a
// violet bodice and skirt, bare bone arms. What changed is craft:
//   - every limb is rasterised at the angle the frame needs (rig.mjs ribbons), in place of masks sampled along the
//     bone (mottled, and a turned bitmap);
//   - head, hands and feet are hand-pixelled grids, several angles each, picked by the pose;
//   - the skeleton shows where the body is gone: ribs through the torn bodice, two-boned forearms, knuckled joints;
//   - the sleeve hangs from where it is fastened and lags the body (pose.sway);
//   - the same painters draw the severed arm, leg and head, so a piece that comes off is a piece of her.
// Only master ramps. The veil stays on the ZOMBIE shroud ramp the room tint recolours; bone and violet are PHOBOS
// ramps the tint leaves alone, so she keeps her values in every area.
import { clamp, hash, grid } from './px.mjs';
import { ribbon, add, sub, len, LIGHT } from './rig.mjs';
import { ZOMBIE as Z, INK, ENV, PHOBOS as PH } from './palette.mjs';

const BN = PH.bone, VI = PH.violet, GD = ENV.gold;
const R0 = Math.round;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
function ball(L, cx, cy, rx, ry, R, lo, hi, bias = 0) {
  L.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)), d = u * LIGHT[0] + v * LIGHT[1] + w * LIGHT[2]; return R[clamp(Math.floor(lo + clamp((d + 0.25) / 1.15 + bias) * (hi - lo + 0.999)), lo, hi)]; });
}
const GR = new Map();
const spr = (src, pal, key) => { const k = src.g + '|' + key; let g = GR.get(k); if (!g) { g = grid(src.g, pal); GR.set(k, g); } return g; };
const stamp = (L, im, at, q, flip = false) => L.blit(im, R0(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), R0(q[1]) - at[1], { flip });
// cloth hung from its first point: folds run down it, the hem is bitten out
const drape = (R, o = {}) => (s, u, x, y, nx, ny) => {
  if (o.len && u > o.len - (o.bite ?? 2.4) && hash(x >> (o.coarse ?? 0), o.seed || 3) > 0.52) return 0;
  const f = Math.sin(s * (o.folds || 2.1) * Math.PI + (o.phase || 0) + u * 0.07), v = lit(s, nx, ny) * 0.8 + f * (o.depth ?? 0.2) + (o.bias || 0) + 0.06;
  return R[clamp(v > 0.74 ? (o.i ?? 3) + 1 : v > 0.46 ? (o.i ?? 3) : v > 0.24 ? (o.i ?? 3) - 1 : (o.i ?? 3) - 2, 0, R.length - 1)];
};

const dim = (R) => R.map((_, i) => R[Math.max(0, i - 1)]);

// ================================================================================================ the Mourner
const BND = dim(BN);
const mpal = (far) => { const R = far ? BND : BN; return { 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], k: INK, K: VI[0], o: Z.eye, O: Z.eyeGlow, g: GD[2], h: GD[3], i: GD[4], j: GD[5], v: VI[4], V: VI[5],
  a: Z.shroud[0], b: Z.shroud[1], c: Z.shroud[2], d: Z.shroud[3], e: Z.shroud[4] }; };
// The veiled skull, facing right: the tiara on the brow with its stone, the veil over the crown and down the nape,
// deep sockets with one light in the nearer, the nose a hole, bare teeth, the jaw. `at` is the skull's base.
const SKULL = {
  level: { at: [6, 14], g: `
    ......h......
    .....hih.....
    ....hiVjh....
    ...ghvVihg...
    ..bcghiihg5..
    .bcde3455554.
    .bcd3445555k.
    abcd34kkk5kk5
    abcd3kkoO4kk4
    abc.34kk454k.
    abc.2344444..
    ab..234k4k4k.
    ab...2334444.
    a.....2k3k3..
    ......12333..` },
  hang: { at: [6, 14], g: `
    .....h.......
    ....hih......
    ...hiVjh.....
    ..ghvVihg....
    .bcghiihg4...
    .bcde345554..
    abcd34455554.
    abcd344kkk5k.
    abc.34kkoO4kk
    abc.234kk454.
    ab..2344444k.
    ab...234k4k4.
    a....23344k4.
    ......2k3k3..
    ......1233...` },
  back: { at: [6, 14], g: `
    .........h...
    ........hih..
    ......ghiVjh.
    ....bcghvVih.
    ...bcd3ghiih.
    ..bcd3445555.
    .bcd3445kk5kk
    .bcd34kkoO4k4
    abc.34kkk454.
    abc.23444444.
    ab..2334k4k4k
    ab...2333444.
    a.....22k3k3.
    ......12233..
    .............` },
  // lying on its face, crown to the right
  down: { at: [2, 5], g: `
    ..bcd.......
    .bcde355.h..
    abcd3455hih.
    abc344k5iVjh
    ab.234kkhig.
    ...2k3k45...` },
};
const BHAND = {
  hang: { at: [2, 0], g: `
    .344.
    23445
    2.3.5
    2.3.4
    ..3..` },
  claw: { at: [0, 2], g: `
    ....45.
    .344..5
    3444...
    234.455
    .23.5..
    ...3.45` },
  up: { at: [2, 5], g: `
    ..4..
    3.4.5
    3.4.5
    2.445
    23445
    .234.` },
  plant: { at: [1, 0], g: `
    .344...
    234.455
    12..4.5` },
  fist: { at: [1, 1], g: `
    .344.
    2k4k5
    23445
    .234.` },
};
const BFOOT = {
  flat: { at: [2, 0], g: `
    .23.....
    .234....
    1234.455
    1.23445.` },
  tip: { at: [1, 0], g: `
    23....
    234...
    .234..
    ..3455
    ...345` },
  heel: { at: [2, 0], g: `
    .23...45
    .234.455
    .23445..
    ..23....` },
  drag: { at: [5, 0], g: `
    ....23.
    ...234.
    .234455
    122.445` },
};
// a long bone: a thin lit shaft that swells to a knuckle at each end
function longBone(L, a, b, w, R, ka = 1.5, kb = 1.5) {
  const u = unit(a, b), n = [-u[1], u[0]], lightSide = n[0] * LIGHT[0] + n[1] * LIGHT[1] > 0 ? 1 : -1;
  ribbon(L, [a, b], [w, w], (s) => R[s * lightSide > 0.15 ? 4 : s * lightSide < -0.5 ? 2 : 3], { flat: true });
  for (const [q, r] of [[a, ka], [b, kb]]) if (r) ball(L, q[0], q[1], r, r, R, 2, 5);
}
function mournerKit(c) {
  const { g, p, T, k } = c, sw = p.sway || 0, d = k.d;
  const neck = T(g.neck), hip = T(g.hip), at = (u, v) => T(g.at(u, v)), up = g.u2, fw = g.f2, lying = Math.abs(p.lean || 0) > 62 && -g.hip[1] < 16;
  const handOf = (L, el, hd, far, style) => {
    const u = unit(el, hd), ang = (Math.atan2(u[0], u[1]) * 180) / Math.PI; let s = style, flip = false;
    if (!s || !BHAND[s]) { if (Math.abs(ang) <= 38) s = 'hang'; else if (Math.abs(ang) >= 132) s = 'up'; else { s = 'claw'; flip = ang < 0; } }
    const h = BHAND[s]; stamp(L, spr(h, mpal(far), 'h' + far), h.at, hd, flip);
  };
  function limbArm(L, A, B, Cc, far, o = {}) {
    const R = far ? BND : BN, u = unit(B, Cc), n = [-u[1], u[0]];
    longBone(L, A, B, 2.2, R, 0, 1.7);
    // radius and ulna: two thin bones with the dark between them, meeting at the wrist
    for (const [sd, col] of [[-1.1, R[n[1] < 0 ? 4 : 2]], [1.1, R[n[1] < 0 ? 2 : 4]]]) L.line(R0(B[0] + n[0] * sd), R0(B[1] + n[1] * sd), R0(Cc[0] + n[0] * sd * 0.7), R0(Cc[1] + n[1] * sd * 0.7), col);
    ball(L, Cc[0] - u[0] * 0.6, Cc[1] - u[1] * 0.6, 1.4, 1.4, R, 3, 5);
    if (o.hand !== 'none') handOf(L, B, Cc, far, o.hand);
  }
  function arm(L, a, far) {
    const A = T(a.sh), B = T(a.el), Cc = T(a.hand);
    limbArm(L, A, B, Cc, far, { hand: far ? p.hf : p.hn });
    // what is left of the sleeve: a cap over the shoulder, a torn length hanging off the upper arm
    const u = unit(A, B), m = add(A, u, 2.6), R = far ? dim(Z.shroud) : Z.shroud;
    if (!far) ribbon(L, [add(A, u, -1), add(A, u, 2.6)], [5.2, 4.2], drape(R, { i: 3, folds: 1, depth: 0.1 }));
    if (!far && !lying) ribbon(L, [add(m, [-1, 0]), add(m, [-1.5 - sw * 0.5, 4]), add(m, [-2 - sw * 1.1, 8.5])], [3.4, 2.8, 1.6], drape(R, { i: 2, len: 8.5, seed: 13, folds: 0.8, depth: 0.08 }), { flat: true });
  }
  function limbLeg(L, A, B, Cc, far, o = {}) {
    const R = far ? BND : BN;
    longBone(L, A, B, 2.6, R, 0, 1.9); longBone(L, B, Cc, 2.2, R, 0, 1.4);
    if (o.toe) { const t = o.toe; ribbon(L, [Cc, add(Cc, t, 4.6)], [2.4, 1.6], (s) => R[s > 0 ? 4 : 3], { flat: true }); return; }
    const f = o.drag ? BFOOT.drag : o.pitch > 14 ? BFOOT.tip : o.pitch < -10 ? BFOOT.heel : BFOOT.flat;
    stamp(L, spr(f, mpal(far), 'f' + far), f.at, Cc);
  }
  const leg = (L, l, far) => limbLeg(L, T(l.root), T(l.knee), T(l.ankle), far, { pitch: l.pitch, drag: l.drag });
  function back() {}
  function chest(L) {
    const Tn = d.T, pts = [add(neck, up, 0.6), at(Tn * 0.78, 0.2), at(Tn * 0.45, 0), at(Tn * 0.2, -0.2), at(0.5, 0)], ws = [5.2, 8.2, 6.6, 6.2, 7.6];
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
      const fr = s * Math.sign(nx * fw[0] + ny * fw[1] || 1), v = lit(s, nx, ny);
      const V = (w) => VI[w > 0.8 ? 5 : w > 0.56 ? 4 : w > 0.3 ? 3 : Math.abs(s) > 0.8 ? 3 : 2];
      // the bodice is torn open over the flank: the ribs stand in the dark, the spine's knobs down the back
      if (u > 5.4 && u < 12.6 && fr > -0.3 && fr < 0.52) { const m = (u - 5.4) % 2.4; return m < 1.15 ? BN[fr > 0.2 ? 5 : fr > -0.1 ? 4 : 3] : VI[0]; }
      if (u > 5.4 && u < 12.6 && (fr >= 0.52 && fr < 0.7 || fr <= -0.3 && fr > -0.44)) return VI[1];
      if (fr < -0.62 && u > 4 && u < Tn - 3) return (u % 3) < 1.5 ? BN[3] : VI[1];
      if (u > Tn - 5.2 && u < Tn - 3.6) return GD[fr > 0.1 && fr < 0.5 ? 4 : v > 0.5 ? 3 : 2];        // the girdle
      return V(v + (u < 5.4 ? 0.1 : 0));
    });
    // the ivory collar: a pleated ruff lying on the shoulders
    const cc = add(neck, up, 0.4);
    L.ellipse(cc[0] + 0.4, cc[1] + 0.6, 6.4, 2.7, (x, y, uu, vv) => (((x + 64) & 1) && vv > -0.2 ? BN[3] : BN[vv < -0.25 ? 5 : uu > 0.5 ? 5 : 4]));
    L.ellipse(cc[0] + 0.4, cc[1] + 2.4, 5.4, 1.2, (x) => (((x + 64) & 1) ? BN[2] : BN[3]));
  }
  function head(L, q) {
    const key = lying || p.head === 'down' ? 'down' : SKULL[p.head] ? p.head : 'level', h = SKULL[key];
    stamp(L, spr(h, mpal(false), 'k'), h.at, q);
    if (p.eyeOff || p.head === 'shut') L.recolor((cc) => (cc === Z.eye || cc === Z.eyeGlow ? VI[0] : cc));
  }
  return { back, arm, leg, chest, head, limbArm, limbLeg, neck: BN.slice(0, 5), skirt: [VI[1], VI[1], VI[2], VI[3], VI[4]] };
}

export const GK = { bone: BN, violet: VI };
export const headSprite = (key) => spr(SKULL[key] || SKULL.level, mpal(false), 'k');
export const headAt = (key) => (SKULL[key] || SKULL.level).at;
export function deadKit(kind, c) { return kind === 'mourner' ? mournerKit(c) : null; }
