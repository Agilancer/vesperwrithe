// The clock tower's three of the Works, the fourth pass (set 4): the Bell Automaton, the Pendulum Walker and the
// Clockwork Owl, each drawn with the craft (_craft.mjs) from its own parts and shaded from the one light (upper front),
// every tone from the master ramps. Feet space: x forward, y up negative, the floor at 0; rows from the floor down
// are left empty.
//   Bell Automaton  a cast bell (crown loop, shoulder beads, a waist, the sound bow flaring to its lip) on three
//                   jointed iron legs that come out of its mouth; an ember slit for an eye, verdigris weeping under
//                   it; the clapper hangs below the lip and swings to strike. It hops: its feet leave the floor at
//                   the top of each hop and are set down where they stood.
//   Pendulum Walker a longcase clock turned three-quarters to him (the dial and its hood, the trunk with its door and
//                   lenticle, the swan-neck pediment and finial) on two long reverse-kneed stilts with ball-and-claw
//                   feet; under it the pendulum, a steel crescent on a brass rod that swings between its legs.
//   Clockwork Owl   brass plates on a frame: an egg body with scaled breast plates, a round head turned to him with
//                   horn tufts, a facial disc and two lamp eyes, a hooked beak; wings of separate feather plates
//                   fanned from the wrist, a short tail, iron talons.
import { FG, ENV, INK, clamp, lerp, hash, Frame, add, ikp } from './_garrison.mjs';
import { model, shape, taper, stamp, trace, turn, union } from './_craft.mjs';

const FL = ENV.flame, IR = ENV.iron, BR = FG.brass, BZ = ENV.bronze, EM = FG.ember, WD = ENV.wood, GD = ENV.gold, ST = FG.steel, LN = FG.linen, VG = ENV.verdigris;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
const rad = (d) => (d * Math.PI) / 180;
const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
// a Catmull-Rom run through [t, r] knots (the profile of a turned form)
function cr(P, t) {
  let i = 1; while (i < P.length - 1 && t > P[i][0]) i++;
  const p0 = P[Math.max(0, i - 2)][1], p1 = P[i - 1][1], p2 = P[i][1], p3 = P[Math.min(P.length - 1, i + 1)][1], u = clamp((t - P[i - 1][0]) / (P[i][0] - P[i - 1][0]), 0, 1);
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
}
// a face: one tone, lit along its top and front edges, shadowed along its bottom and back
function face(L, pts, Rm, i, o = {}) {
  const m = shape(L, pts, false), hi = o.hi ?? Math.min(Rm.length - 1, i + 1), lo = o.lo ?? Math.max(0, i - 1);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    if (!m.a(x, y)) continue;
    let c = Rm[i];
    if (!m.a(x, y - 1) || (o.front !== false && !m.a(x + 1, y))) c = Rm[hi]; else if (!m.a(x, y + 1) || (o.back !== false && !m.a(x - 1, y))) c = Rm[lo];
    L.px(x, y, c);
  }
  return m;
}
// a limb's bone from a to b (frame px): a tapered bar, modelled
function limb(L, a, b, w0, w1, Rm, far, o = {}) {
  const m = shape(L, taper([[...a, w0], [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5), (w0 + w1) / 2], [...b, w1]], 2), false);
  model(L, m, Rm, { depth: 0.6, lo: o.lo ?? (far ? 0 : 1), hi: far ? (o.hiF ?? 2) : (o.hi ?? 4), blur: 0, rim: far ? 0 : 1, amb: 0.3 }); return m;
}
// one step down (or up) the ramp a pixel is already on
const step = (L, x, y, Rm, k) => { const i = Rm.indexOf(L.get(x, y)); if (i >= 0) L.px(x, y, Rm[clamp(i + k, 0, Rm.length - 1)]); };
// a broken mainspring curling out of a machine: a two-tone spiral
function spring(L, c, r, s = 1) { let q = null; for (let t = 0; t <= 1.0001; t += 0.04) { const a = t * Math.PI * 3.2 * s, rr = 0.8 + t * r, n = [c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr * 0.8]; if (q) trace(L, [q, n], (x, y) => (Math.sin(a) < 0 ? ST[3] : ST[2])); q = n; } }
const clearFloor = (Fr) => { for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.px(x, y, 0); };

// ------------------------------------------------------------------------------------------------ the Bell Automaton
// Pose: h (the lip's clearance), splay (the feet set wider), sw (the bell's lean, + forward: 3 deg a step), clap (the
// clapper's swing, + forward), hot (0..2: the eye kindling; -1 out), tip (deg: fallen, the bell resting on the floor)
const BELL = [[0, 14], [0.05, 13.7], [0.13, 12.2], [0.24, 10.6], [0.38, 9.6], [0.55, 9.2], [0.7, 9.1], [0.82, 8.6], [0.9, 7.5], [0.96, 5.6], [1, 3.4]], BH = 30;
const BANDS = [[2, 5.4], [11.6, 17.6]], bandR = (t) => cr(BELL, t) + (BANDS.some(([a, b]) => t * BH >= a && t * BH < b) ? 0.8 : 0);   // the profile with its two raised bands
const LBELL = nrm([0.55, 0.62, 0.56]), HBELL = nrm([0.55, 0.62, 1.56]);
export function bellFrame(p) {
  const Fr = new Frame(90, 90, 45, 76), T = (q) => Fr.P(q), tilt = (p.sw || 0) * 3 + (p.tip || 0), hot = p.hot || 0, clap = p.clap || 0;
  const rot = (q) => turn(q, [0, 0], tilt);
  let lift = (p.h ?? 12) + 2;
  if (p.tip) { let lo = -1e9; for (let i = 0; i <= 24; i++) { const t = i / 24, r = cr(BELL, t); for (const s of [-1, 1]) lo = Math.max(lo, rot([s * r, -t * BH])[1]); } lift = lo; }
  const B = (q) => { const r = rot(q); return [r[0], r[1] - lift]; }, BT = (q) => T(B(q));
  const local = (x, y) => turn([x - Fr.ox, y - Fr.oy + lift], [0, 0], -tilt);
  // the legs: hip inside the mouth, knee out to its own side, a cast foot; in the air they hang where they reach
  const leg = (L, s, far) => {
    const hip = B([far ? -1 : s * 6.4, -1.6]), sp = p.splay || 0;
    let foot = far ? [-1.4 - sp * 0.3, 0] : [s * (10 + sp), 0], bend = far ? -1 : s > 0 ? -1 : 1;
    if (p.tip) { foot = [hip[0] + 8 + (far ? 2 : s * 4), 0]; bend = far ? 1 : -1; }
    // at the top of a hop the legs fold up under the lip
    const fold = p.tip ? 0 : clamp(((p.h ?? 12) - 18.5) / 3.5, 0, 1);
    if (fold) { const reach = ikp(hip, foot, 9.6, 10, bend).end; foot = [lerp(reach[0], hip[0] + (far ? 2 : s * 5), fold), lerp(reach[1], hip[1] + 6, fold)]; }
    const r = ikp(hip, foot, 9.6, 10, bend), Rm = IR;
    limb(L, T(hip), T(r.mid), 2.2, 1.8, Rm, far); limb(L, T(r.mid), T(r.end), 1.7, 1.2, Rm, far);
    stamp(L, ['bB', 'bb'], { b: GD[far ? 1 : 2], B: GD[far ? 2 : 3] }, R0(T(r.mid)), [1, 1]);
    const fq = T([r.end[0], r.end[1] - 1]), out = far ? 1 : s;
    stamp(L, ['.aB', 'aab'], { a: Rm[far ? 1 : 2], b: Rm[far ? 2 : 3], B: Rm[far ? 2 : 4] }, fq, [1, 1], { flip: out < 0 });
  };
  Fr.part((L) => leg(L, 0, true));
  // the clapper: an iron rod from the crown's inside and its ball, seen under the lip; fallen, it has rolled out
  Fr.part((L) => {
    let ball;
    if (p.tip && Math.abs(p.tip) > 45) { const m0 = B([0, 0]), m1 = B([0, -6]), u = nrm([m0[0] - m1[0], m0[1] - m1[1]]); ball = [m0[0] + u[0] * 5, -2.6]; }
    else { const a = rad(clap * 22), piv = B([0, -19]), dn = turn([0, 1], [0, 0], tilt); const u = turn(dn, [0, 0], -clap * 22); ball = add(piv, u, 21.6); trace(L, [T(piv), T(add(piv, u, 19))], IR[2]); }
    L.ellipse(T(ball)[0], T(ball)[1], 2.6, 2.6, (x, y, a, b) => IR[a * 0.6 - b * 0.8 > 0.35 ? 4 : a * 0.6 - b * 0.8 > -0.35 ? 3 : 1]);
  });
  for (const s of [-1, 1]) Fr.part((L) => leg(L, s, false), { sep: INK });
  // the crown's loop (the canons), behind the bell's shoulder
  Fr.part((L) => {
    const pts = [[-3, -BH + 1], [-3.4, -BH - 2], [-1.8, -BH - 4.2], [1.8, -BH - 4.2], [3.4, -BH - 2], [3, -BH + 1]].map((q) => [...BT(q), 1.15]);
    const m = shape(L, taper(pts, 3), false); model(L, m, BZ, { lo: 1, hi: 5, depth: 0.6, blur: 0, rim: 1, amb: 0.3 });
  });
  // the bell: a turned form, its normal from the profile; metal bands, the beads, the slit, the weeping green
  Fr.part((L) => {
    const out = []; for (let i = 0; i <= 60; i++) { const t = i / 60; out.push([bandR(t), -t * BH]); } for (let i = 60; i >= 0; i--) { const t = i / 60; out.push([-bandR(t), -t * BH]); }
    const m = shape(L, out.map(BT), false);
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
      if (!m.a(x, y)) continue;
      const [lx, ly] = local(x + 0.5, y + 0.5), s = -ly, t = clamp(s / BH, 0, 1), r = bandR(t), nx = clamp(lx / r, -1, 1), cz = Math.sqrt(Math.max(0, 1 - nx * nx));
      const dr = (cr(BELL, clamp(t + 0.02, 0, 1)) - cr(BELL, clamp(t - 0.02, 0, 1))) / (0.04 * BH), k = 1 / Math.hypot(1, dr), nr = k, ns = -dr * k;
      const sc = turn([nr * nx, -ns], [0, 0], tilt), N = [sc[0], -sc[1], nr * cz];
      const diff = Math.max(0, N[0] * LBELL[0] + N[1] * LBELL[1] + N[2] * LBELL[2]), spec = Math.pow(Math.max(0, N[0] * HBELL[0] + N[1] * HBELL[1] + N[2] * HBELL[2]), 16);
      let v = -0.06 + 0.62 * diff + 0.9 * spec + (nx < -0.8 ? 0.16 : 0) - (nx > -0.62 && nx < -0.12 ? 0.1 : 0), i = Math.round(1 + v * 5);
      // the shoulder's beads: a lit row with its shadow under it, the inscription band sunk between them
      for (const s0 of [24.2, 27.4]) { const ds = s - s0; if (Math.abs(ds) < 0.5) i += nx > -0.55 ? 1 : 0; else if (ds < -0.5 && ds >= -1.5) i -= 1; }
      if (s > 24.7 && s < 26.9) i -= 1;
      // two raised bands, round the lip and round the waist: a lit top edge, a dark lower edge
      for (const [b0, b1] of BANDS) { if (s >= b1 - 1 && s < b1) i += 1; else if (s >= b0 && s < b0 + 1) i -= 2; }
      i = clamp(i, 0, 6);
      let c = BZ[i];
      if (s < 0.9) c = BZ[nx > 0.82 ? 4 : nx > -0.3 ? 2 : 1];   // the lip's underside, its front corner caught by the light
      // the eye: a slit cut in the waist band toward him, dark, one row of the fire inside showing (kindling for the tell)
      if (!p.tip && lx > 0.8 && lx < 8.8 && lx < r - 0.8) {
        if (s >= 14.6 && s < 15.6) c = INK;
        else if (s >= 13.6 && s < 14.6) c = hot < 0 ? EM[0] : EM[clamp(3 + Math.round(hot), 1, 5)];
      }
      L.px(x, y, c);
    }
    // the stroke: the clapper meets the forward lip and it rings out there
    if (clap >= 1.3 && !p.tip) stamp(L, ['.ab', 'aBb'], { a: BZ[5], b: GD[3], B: GD[4] }, R0(BT([12.6, -1.2])), [1, 1]);
  }, { sep: INK });
  clearFloor(Fr); Fr.finish(); return Fr;
}

// ------------------------------------------------------------------------------------------------ the Pendulum Walker
// Pose: dip (+ the body let down on its legs), lean (deg, + forward: the case about its hips), sw (the pendulum, deg
// from plumb, + forward), t (the minute hand's tick), g (0..7: the walk's frame), step (+-1: a stride in the air),
// air (the feet off the floor), smear [from, to] (deg: the blade's sweep), hip [x, y] (where the hips are, when it
// falls), feet [[near], [far]] (where they stand then), crack, spring, snapped (the rod broken, the blade lying
// ahead), bend (the knees' way, -1 up)
// A foot's [x, lift] through the walk: planted four frames, going back 2 px a frame as the body goes on (adv 2); then
// it lifts, passes the planted foot two frames on with its knee bent (3 px up), and reaches to plant again. The other
// foot is half a cycle behind and plants where this one did, so every step is 8 px; the case dips a pixel on each plant.
const PG = [[3, 0], [1, 0], [-1, 0], [-3, 0], [-2.6, 1.2], [-1.8, 2.6], [-0.6, 3], [1.4, 2]];
export function pendFrame(p) {
  const Fr = new Frame(130, 150, 65, 132), T = (q) => Fr.P(q), g = p.g;
  const bob = g === undefined ? 0 : g % 4 === 0 ? 1 : 0;
  const hip = p.hip ? p.hip.slice() : [0, -58 + (p.dip || 0) + bob], lean = p.lean || 0;
  const Bd = (q) => { const r = turn(q, [0, 0], lean); return [hip[0] + r[0], hip[1] + r[1]]; }, BT = (q) => T(Bd(q));
  const feet = (near) => {
    if (g !== undefined) { const [x, l] = PG[(g + (near ? 0 : 4)) % 8]; return [x + 1.5, -l]; }
    const st = p.step || 0, air = p.air ? 3 : 0;
    if (p.feet) return p.feet[near ? 0 : 1];
    return [(near ? 1.4 : -1.4) + (near ? st : -st) * 5, -air];
  };
  const leg = (L, near) => {
    const h = Bd(near ? [2.6, -1.6] : [-2.2, -1.6]), ft = feet(near), r = ikp(h, ft, 31, 31, p.bend ?? 1), far = !near;
    limb(L, T(h), T(r.mid), 2.8, 2.2, WD, far, { hi: 4 });
    limb(L, T(r.mid), T(r.end), 2.0, 1.4, IR, far);
    // a brass ferrule at the thigh's foot, the knee's hinge
    const kn = R0(T(r.mid)); stamp(L, ['bB', 'bb'], { b: GD[far ? 1 : 2], B: GD[far ? 2 : 3] }, kn, [1, 1]);
    // the ball-and-claw foot: an iron claw over a brass ball
    stamp(L, ['.kk.', 'kBbk', 'kbbk'], { k: IR[far ? 1 : 3], B: BR[far ? 3 : 4], b: BR[far ? 1 : 2] }, R0(T([r.end[0], r.end[1] - 1])), [1, 2]);
  };
  Fr.part((L) => leg(L, false));
  // the pendulum: the sweep's smear, the brass rod and its nut, the crescent blade, steel bevelled along its edge
  Fr.part((L) => {
    const piv = Bd([0, 1]);
    const crescent = (E, u) => {
      const n = [u[1], -u[0]], pts = [];
      for (let i = 0; i <= 16; i++) { const s = -1 + i / 8; pts.push(add(add(E, n, 11 * s), u, 3.8 * (1 - s * s) - 2.4 * s * s)); }
      for (let i = 16; i >= 0; i--) { const s = -1 + i / 8; pts.push(add(add(E, n, 9.4 * s), u, -0.5 - 2.6 * s * s)); }
      const m = shape(L, pts.map(T), false);
      for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
        if (!m.a(x, y)) continue;
        const q = [x + 0.5 - Fr.ox, y + 0.5 - Fr.oy], dq = [q[0] - E[0], q[1] - E[1]], a = dq[0] * n[0] + dq[1] * n[1], b = dq[0] * u[0] + dq[1] * u[1], s = clamp(a / 11, -1, 1);
        const bo = 3.8 * (1 - s * s) - 2.4 * s * s, bi = -0.5 - 2.6 * s * s, nOut = nrm([u[0] - n[0] * s * 1.4, u[1] - n[1] * s * 1.4]), litE = nOut[0] * 0.6 - nOut[1] * 0.8;
        let c = ST[2];
        if (bo - b < 1.3) c = ST[litE > -0.15 ? 4 : 3]; else if (b - bi < 1.1) c = ST[1]; else if (Math.abs(b - (bo + bi) / 2 - 0.4) < 0.6) c = ST[3];
        L.px(x, y, c);
      }
      stamp(L, ['bB', 'bb'], { b: BR[3], B: BR[5] }, R0(T(add(E, u, -0.6))), [1, 1]);
    };
    if (p.snapped) {
      const a = Bd([0, 1]), b = add(a, nrm([Math.sin(rad(-lean)), Math.cos(rad(-lean))]), 5); trace(L, [T(a), T(b)], BR[3]);
      const E = [hip[0] + 26, -3.8]; trace(L, [T([hip[0] + 8, -1]), T([E[0] - 2, -1])], BR[2]); trace(L, [T([hip[0] + 8, -2]), T([E[0] - 2, -2])], BR[4]);
      crescent(E, [0, 1]); return;
    }
    if (p.smear) {
      const [a0, a1] = p.smear, n = Math.max(2, Math.ceil(Math.abs(a1 - a0)));
      for (let k = 0; k <= n; k++) { const th = rad(lerp(a0, a1, k / n)), th2 = 1 + (k / n) * 5, u = [Math.sin(th), Math.cos(th)]; for (let rr = 40 - th2; rr <= 40; rr += 0.5) { const q = R0(T(add(piv, u, rr))); L.px(q[0], q[1], ST[rr > 38.8 ? 3 : 2]); } }
    }
    const u = [Math.sin(rad(p.sw || 0)), Math.cos(rad(p.sw || 0))], end = add(piv, u, 33);
    limb(L, T(piv), T(end), 1.1, 1.0, BR, false, { hi: 5 });
    stamp(L, ['bB', 'bb'], { b: BR[3], B: BR[5] }, R0(T(add(piv, u, 28))), [1, 1]);
    crescent(add(piv, u, 36), u);
  });
  Fr.part((L) => leg(L, true), { sep: INK });
  // the case, turned three-quarters to him: its cheek (the back side) in shade, its front with the dial lit
  Fr.part((L) => {
    const box = (x0, x1, y0, y1, Rm, i, o) => face(L, [BT([x0, y0]), BT([x1, y0]), BT([x1, y1]), BT([x0, y1])], Rm, i, o);
    // the plinth: the hips' block, a moulded skirt and a brass band over it
    box(-8.6, -4.4, 0, -6, WD, 1, { lo: 0, hi: 2 }); box(-4.4, 8.8, 0, -6, WD, 3, { lo: 2, hi: 4 });
    box(-9, 9.4, 0, -1.4, WD, 2, { lo: 1, hi: 3 });
    trace(L, [BT([-4.4, -5.6]), BT([8.6, -5.6])], BR[3]); trace(L, [BT([-8.4, -5.6]), BT([-4.6, -5.6])], BR[1]);
    // the trunk and its door, a round glass in the door (the rod's glint behind it)
    box(-7, -3.4, -6, -20, WD, 1, { lo: 0, hi: 2 }); box(-3.4, 7.2, -6, -20, WD, 3, { lo: 2, hi: 4 });
    const door = box(-1.6, 5.8, -8, -18.6, WD, 2, { lo: 2, hi: 2 });
    for (let y = 0; y < door.h; y++) for (let x = 0; x < door.w; x++) if (door.a(x, y)) { if (!door.a(x, y - 1)) L.px(x, y, WD[1]); else if (!door.a(x, y + 1) || !door.a(x - 1, y)) L.px(x, y, WD[4]); }
    stamp(L, ['.bb.', 'bkkb', 'bkKb', '.bB.'], { b: BR[3], B: BR[4], k: INK, K: IR[3] }, R0(BT([2.2, -13.4])), [1, 1]);
    // the hood: its cornices, the dial's door, brass spandrels at its corners
    box(-9.2, -4.6, -20, -22.4, WD, 3, { lo: 1, hi: 3 }); box(-4.6, 9.8, -20, -22.4, WD, 4, { lo: 3, hi: 5 });
    box(-8.4, -4.4, -22.4, -37, WD, 1, { lo: 0, hi: 2 }); box(-4.4, 8.8, -22.4, -37, WD, 3, { lo: 2, hi: 4 });
    box(-9.6, -4.6, -37, -39.6, WD, 3, { lo: 1, hi: 3 }); box(-4.6, 10.2, -37, -39.6, WD, 4, { lo: 3, hi: 5 });
    for (const [sx, sy] of [[-2.8, -35.4], [7, -35.4], [-2.8, -24], [7, -24]]) stamp(L, ['bB', 'bb'], { b: BR[3], B: BR[4] }, R0(BT([sx, sy])), [0, 0]);
    // the dial: a brass bezel, the enamel (never as white as a lit thing), the quarters marked, two hands
    const dc = BT([2.2, -29.6]), dr = 5.3;
    for (let y = Math.floor(dc[1] - dr); y <= Math.ceil(dc[1] + dr); y++) for (let x = Math.floor(dc[0] - dr); x <= Math.ceil(dc[0] + dr); x++) {
      const dx = x + 0.5 - dc[0], dy = y + 0.5 - dc[1], d = Math.hypot(dx, dy); if (d > dr) continue;
      if (d > dr - 1.1) { L.px(x, y, BR[dx - dy > 1 ? 4 : dx - dy > -2 ? 3 : 2]); continue; }
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI - lean, q = ((ang % 90) + 90 + 12) % 90;
      L.px(x, y, d > dr - 2.2 && q < 24 ? IR[2] : LN[dx - dy > 2.6 ? 3 : 2]);
    }
    const mh = rad((p.t || 0) * 45 - 90 + lean), hh = rad(120 + (p.t || 0) * 4 + lean);
    trace(L, [dc, [dc[0] + Math.cos(hh) * 2.6, dc[1] + Math.sin(hh) * 2.6]], IR[1]); trace(L, [dc, [dc[0] + Math.cos(mh) * 3.8, dc[1] + Math.sin(mh) * 3.8]], INK);
    if (p.crack) trace(L, [[dc[0] - 3, dc[1] - 3], [dc[0] - 1, dc[1] - 1], [dc[0] - 1, dc[1] + 1], [dc[0] + 2, dc[1] + 2], [dc[0] + 3, dc[1] + 4]], INK);
  }, { sep: INK });
  // the swan-neck pediment: two scrolled horns over the cornice and a brass finial between them
  Fr.part((L) => {
    for (const [x0, k] of [[-3.6, -1], [8.2, 1]]) {
      const pts = [[x0, -39.6, 1.6], [x0 - k * 0.4, -42.4, 1.5], [x0 - k * 2, -44.6, 1.3], [x0 - k * 3.8, -44.6, 1.1], [x0 - k * 4.2, -43, 0.9]];
      const m = shape(L, taper(pts.map((q) => [...BT([q[0], q[1]]), q[2]]), 3), false); model(L, m, WD, { lo: 2, hi: 5, depth: 0.6, blur: 0, rim: 1, amb: 0.3 });
    }
    const f0 = BT([2.2, -39.6]), f1 = BT([2.2, -43]); limb(L, f0, f1, 1.3, 1.0, BR, false);
    const fb = BT([2.2, -44.6]); L.ellipse(fb[0], fb[1], 1.7, 1.7, (x, y, a, b) => BR[a * 0.6 - b * 0.8 > 0.2 ? 5 : 3]);
  }, { sep: INK });
  if (p.spring) Fr.part((L) => spring(L, BT([-9.6, -30]), 4.6, -1));
  clearFloor(Fr); Fr.finish(); return Fr;
}

// ------------------------------------------------------------------------------------------------ the Clockwork Owl
// Pose: w (the wings' beat: 1 up .. -1 down), wv (+1 coming up, -1 going down: the primaries flex against it), tuck
// (the wings folded back for the stoop), claw (0 tucked .. 1 thrown forward and open), pitch (deg, + head down), hot
// (the lamps: 0 .. 2, -1 out), dead (a spring sprung, the head lolled), lie (fallen: resting on the floor)
export function owlFrame(p) {
  const Fr = new Frame(90, 80, 45, 50), T = (q) => Fr.P(q), w = p.w ?? 0, tuck = p.tuck || 0, pitch = p.pitch || 0, hot = p.hot ?? 0;
  const c0 = p.lie ? [0, -7] : [0, -14 + Math.round(w * 0.8)];
  const O = (q) => { const r = turn(q, [0, 0], pitch); return [c0[0] + r[0], c0[1] + r[1]]; }, OT = (q) => T(O(q));
  const plate = (L, pts, Rm, lo, hi) => { const m = shape(L, taper(pts.map((q) => [...OT([q[0], q[1]]), q[2]]), 3), false); model(L, m, Rm, { lo, hi, depth: 0.6, blur: 0, rim: hi > 3 ? 1 : 0, amb: 0.3 }); return m; };
  // a wing: the arm from the shoulder, primaries fanned from the wrist toward the tail, secondaries along the arm
  const wing = (far) => {
    // raised, its back is to the light's far side: a step darker than the body, so it comes off it
    const up = w > 0.15 && !tuck ? 1 : 0, sh = far ? [-0.4, -6.6] : [-2.6, -4.4], lo = (far ? 1 : 2) - up, hi = (far ? 3 : 4) - up;
    let e = rad(w * 64), arm = 7; if (tuck) { e = rad(14); arm = 6; }
    const d = [-Math.cos(e), -Math.sin(e)], wr = add(sh, d, arm), th = Math.atan2(d[1], d[0]);
    // the trailing edge: toward the back as the wing rises, toward the back as it falls; flexed against the stroke
    const sg = w >= -0.3 || tuck ? -1 : 1, flex = tuck ? 0 : (p.wv || 0) * 0.22, fan = tuck ? 0.12 : 1;
    const F = [];
    // the secondaries: broad plates hung along the arm, the trailing edge
    for (const [t, k, len] of [[0.3, 1.25, 7], [0.66, 1.05, 8.4]]) F.push([add(sh, d, arm * t), th + sg * k * fan + flex * 0.4, tuck ? len + 3 : len, 2.1]);
    // the primaries: four, fanned from the wrist, the leading one longest
    for (const [k, len] of [[0.84, 10], [0.56, 11], [0.28, 12], [0, 12.4]]) F.push([wr, th + sg * k * fan + flex * (1 - k), tuck ? len - 1 : len, 1.9]);
    for (const [b, a, len, wd] of F) Fr.part((L) => { const u = [Math.cos(a), Math.sin(a)], m1 = add(b, u, len * 0.45), tip = add(b, u, len); plate(L, [[...b, wd * 0.8], [...m1, wd], [...tip, 0.5]], BR, lo, hi); }, { sep: BR[far ? 0 : 1] });
    // the arm's covert plate, riveted at the wrist
    Fr.part((L) => { plate(L, [[...add(sh, d, -0.6), 2.4], [...add(sh, d, arm * 0.55), 2.3], [...wr, 1.6]], BR, lo, hi + (far ? 0 : 0)); stamp(L, ['bB', 'bb'], { b: GD[far ? 1 : 2], B: GD[far ? 2 : 3] }, R0(OT(wr)), [1, 1]); }, { sep: BR[far ? 0 : 1] });
  };
  // the talons: a feathered shank and three iron toes, tucked under the tail or thrown forward and spread
  const foot = (L, far) => {
    const c = p.claw || 0, hp = far ? [1.4, 7] : [-0.6, 7.4], a = rad(lerp(118, 52, c)), ank = add(hp, [Math.cos(a), Math.sin(a)], 4.6 + c * 1.6);
    limb(L, OT(hp), OT(ank), 1.8, 1.2, BR, far, { hi: 3 });
    const sp = lerp(0.25, 0.7, c), base = a - rad(lerp(10, 40, c)), k = OT(ank);
    for (const [da, len] of [[-sp, 2.8], [0, 3.2], [sp, 2.6]]) { const b = base + da + rad(pitch), e = [k[0] + Math.cos(b) * len, k[1] + Math.sin(b) * len]; trace(L, [k, e], IR[far ? 2 : 3]); const hk = [e[0] + Math.cos(b + 1.6) * 1, e[1] + Math.sin(b + 1.6) * 1]; trace(L, [e, hk], IR[1]); }
  };
  wing(true);
  // the tail: three plates, back and down
  for (const [a, len] of [[176, 6.4], [160, 7.4], [146, 6.6]]) Fr.part((L) => { const b = [-5, 4.4], u = [Math.cos(rad(a)), Math.sin(rad(a))]; plate(L, [[...b, 1.6], [...add(b, u, len * 0.5), 1.8], [...add(b, u, len), 0.7]], BR, 1, 4); }, { sep: BR[1] });
  Fr.part((L) => foot(L, true));
  // the body: an egg of brass, its breast laid with scale plates (each seam a step down the tone it sits on)
  Fr.part((L) => {
    const m = shape(L, [[6, -4], [6.8, 1], [5.2, 6], [1.2, 8.8], [-3.6, 8.4], [-6.4, 4.6], [-7, -0.6], [-5.6, -5.8], [-1.4, -8], [3.4, -7.4]].map(OT));
    model(L, m, BR, { lo: 1, hi: 4, depth: 0.85, blur: 1, rim: 1, amb: 0.24, gamma: 1.2 });
    // the belly a step lighter, laid with rows of small dark chevrons (its feathers)
    const bc = [2.6, 2.6];
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { if (!m.a(x, y)) continue; const q = turn([x + 0.5 - Fr.ox - c0[0], y + 0.5 - Fr.oy - c0[1]], [0, 0], -pitch); if (((q[0] - bc[0]) / 3.9) ** 2 + ((q[1] - bc[1]) / 5.4) ** 2 < 1) step(L, x, y, BR, 1); }
    for (const [ry, xs] of [[-0.6, [1.4, 4.4]], [2.4, [0, 3, 6]], [5.4, [1.6, 4.4]]]) for (const rx of xs) {
      const q = R0(OT([rx, ry])); if (!m.a(q[0] - 1, q[1]) || !m.a(q[0] + 1, q[1]) || !m.a(q[0], q[1] + 1)) continue;
      for (const [dx, dy] of [[-1, 0], [0, 1], [1, 0]]) L.px(q[0] + dx, q[1] + dy, BR[1]);
    }
  }, { sep: INK });
  // its winding key, brass, in its back
  Fr.part((L) => { const a = OT([-6.2, -0.6]), b = OT([-8.4, -1.2]); trace(L, [a, b], GD[2]); stamp(L, ['gGg', 'g.G', 'ggg'], { g: GD[2], G: GD[3] }, R0(OT([-9.8, -1.4])), [1, 1]); }, { sep: INK });
  Fr.part((L) => foot(L, false), { sep: INK });
  // the head, turned to him: horn tufts, the facial disc ruffed at its back edge, two lamps, the hooked beak
  Fr.part((L) => {
    const hc = p.dead ? [2, -10.4] : [1.6, -11];
    const head = shape(L, [[8, -11], [7.4, -7.6], [4.6, -5.4], [0, -5], [-4, -6.2], [-5.6, -9.6], [-5, -14], [-1.6, -16.4], [3.6, -16.2], [7, -14]].map((q) => OT([q[0] + hc[0] - 1.6, q[1] + hc[1] + 11])));
    const tufts = [[[-4.4, -13.8], [-5, -17.6], [-2.6, -15.4]], [[3, -15.8], [4.6, -18.4], [5.8, -14.8]]].map((tri) => shape(L, tri.map((q) => OT([q[0] + hc[0] - 1.6, q[1] + hc[1] + 11])), false));
    const m = union(head, ...tufts); model(L, m, BR, { lo: 1, hi: 4, depth: 0.85, blur: 1, rim: 1, amb: 0.24, gamma: 1.2 });
    // the facial disc: a step lighter than the head, ringed by a dark rim; two round lamps with dark pupils, the beak
    // between them
    const dc = R0(OT([hc[0] + 1.8, hc[1] + 0.4]));
    L.ellipse(dc[0] + 0.5, dc[1] + 0.5, 5.4, 5, (x, y, a, b) => (!m.a(x, y) ? 0 : a * a + b * b > 0.66 ? BR[1] : BR[b > 0.45 && a < 0 ? 3 : 4]));
    const pal = { E: hot < 0 ? EM[1] : [EM[5], FL[2], FL[3]][clamp(Math.round(hot), 0, 2)], e: hot < 0 ? EM[0] : [EM[4], EM[5], FL[2]][clamp(Math.round(hot), 0, 2)], k: INK };
    for (const ex of [-3, 2]) stamp(L, ['eEe', 'EkE', 'eEe'], pal, [dc[0] + ex, dc[1] - 1], [0, 1]);
    stamp(L, ['Gg', 'gg', '.g'], { g: GD[2], G: GD[3] }, [dc[0] + 1, dc[1]], [1, 0]);
  }, { sep: INK });
  wing(false);
  if (p.dead) Fr.part((L) => spring(L, OT([-5.4, -4]), 4, 1));
  if (p.lie) clearFloor(Fr);
  Fr.finish(); return Fr;
}
