// The armoury's three machines, second pass (set 3 of the beasts, oozes and haunted things, 20 December 2026): the
// Furnace Walker, the Bombard and the Bolt Turret, drawn with the craft (_craft.mjs) for constructs.mjs, which keeps
// their clips, timing, events and release points. Skipped by tools/bake_packs.mjs (the leading underscore).
//
// Each is built as a founder and a smith would build it, part by part in feet space (x forward, y up negative): cast
// and turned work (the stove's belly, the mortar's barrel, the pivot's boss) is an outline raised into a lit form;
// plate work (doors, hatch leaves, the carriage) is laid in hard faces, lit along the top and the front, shadowed under;
// rivets, hoops, grate bars and teeth are hand-set clusters. Limbs are two bones of fixed length to planted feet.
//
//   the Furnace Walker   a pot-bellied cast-iron stove as tall as his chest on two short bowed legs with clawed stove
//                        feet: riveted hoops, a domed lid with its lifting ring, a stovepipe with a rain cap smoking at
//                        the back, an arched fire door of bars like teeth under two ember vents like eyes, an ash
//                        drawer, and one jointed arm ending in tongs. It walks contact, pass, contact, pass (each
//                        planted foot 3 px further back a frame: the clip's adv); to throw, the door swings open, the
//                        tongs go in and come out with a coal held high and white behind its head, and pitch it.
//   the Bombard          a bronze mortar (cascabel, reinforcing rings, a swelling muzzle, a smoking match at the
//                        touch-hole) on trunnions in an iron carriage carried by four jointed crab legs. It walks one
//                        leg a frame, the planted feet 2.5 px further back each frame. To fire it squats on its knees
//                        and lays the barrel, the match flares, and the shot kicks the barrel back in its cradle and
//                        the whole carriage down.
//   the Bolt Turret      an iron hatch in the floor: two leaves that fold up and out, a post that telescopes up out
//                        of its sleeve, and on it a pivoting arbalest: a steel bow across a wooden tiller, a brass
//                        boss with an ember sight, the bolt lying in its groove out to the point it is loosed from.
//                        Drawn at five elevations; cocked, the bow is bent and the string back at the nut; loosed, the
//                        limbs have sprung and the string stands straight.
import { FG, ENV, VOID, clamp, lerp, hash, Frame, dir, add, ikp, dissolve } from './_garrison.mjs';
import { model, shape, taper, stamp, trace, despeckle, turn } from './_craft.mjs';

const IR = ENV.iron, BK = FG.black, ST = FG.steel, BR = FG.brass, BZ = ENV.bronze, EM = FG.ember, FL = ENV.flame, WD = ENV.wood, GD = ENV.gold, ASH = FG.ash;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
// a face: a closed outline in one tone, lit along its top (and front) edge, shadowed along its bottom (and back)
function face(L, pts, R, i, o = {}) {
  const m = shape(L, pts, false), hi = o.hi ?? Math.min(R.length - 1, i + 1), lo = o.lo ?? Math.max(0, i - 1);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    if (!m.a(x, y) || (o.only && !o.only(x, y))) continue;
    let c = R[i];
    if (!m.a(x, y - 1) || (o.front !== false && !m.a(x + 1, y))) c = R[hi]; else if (!m.a(x, y + 1) || (o.back !== false && !m.a(x - 1, y))) c = R[lo];
    L.px(x, y, c);
  }
  return m;
}
// a limb's bone from a to b (frame px): a tapered bar, modelled
function bar(L, a, b, w0, w1, R, far, o = {}) {
  const m = shape(L, taper([[...a, w0], [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5), (w0 + w1) / 2], [...b, w1]], 2), false);
  model(L, m, R, { depth: 0.6, lo: far ? 0 : 1, hi: far ? (o.hiF ?? 2) : (o.hi ?? 4), blur: 0, rim: far ? 0 : 1, amb: 0.3 }); return m;
}
const rivet = (L, q, R, only) => stamp(L, ['hk'], { h: R[5] ?? R[R.length - 1], k: R[1] }, R0(q), [0, 0], only ? { only } : {});
// a puff of smoke: a cluster of two tones, lit on its upper front
function puff(L, q, r, R = ASH, i = 3) { const c = R0(q); for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) if ((x * x) / ((r + 1) * (r + 1)) + (y * y) / (r * r + 0.4) <= 1) L.px(c[0] + x, c[1] + y, R[y < 0 && x > -r ? i + 1 : i]); }

// ------------------------------------------------------------------------------------------------ the Furnace Walker
// Pose: gait (0..3: the walk's frame), bob (+ the body up), rock (the body's lean, px at its top, + forward), door
// (0 shut .. 1 open), hand [x, y] (where the tongs are), coal (held in them), smoke (0..3), hot (the vents flare),
// squat (the legs give, px), tip (deg, + forward: keeling over), dead, cap (the rain cap knocked off: [x, y])
const FGAIT = [[4.5, 0, -1.5, 0.6], [1.5, 0, 1.5, 3], [-1.5, 0.6, 4.5, 0], [1.5, 3, 1.5, 0]];   // [near x, lift, far x, lift] + their own offsets
export function furnaceFrame(p) {
  const Fr = new Frame(104, 108, 52, 90), T = (q) => Fr.P(q), bob = p.bob || 0, sq = p.squat || 0, rock = p.rock || 0, tip = p.tip || 0, dead = !!p.dead;
  const B0 = -13;   // the body's foot over the floor, at rest
  // the body rides its legs: lifted by bob, let down by squat, sheared by its rock, keeled about its front foot by tip
  const W = (q) => { let x = q[0] + rock * clamp((B0 - q[1]) / 34), y = q[1] - bob + sq; if (tip) [x, y] = turn([x, y], [9, B0 + sq], tip); return [x, y]; }, X = (q) => T(W(q));
  const g = p.gait, G = g === undefined || g === null ? [3, 0, -3, 0] : [FGAIT[g][0] + 3, FGAIT[g][1], FGAIT[g][2] - 3, FGAIT[g][3]];
  const leg = (L, far) => {
    const foot = far ? [G[2] - (p.splay || 0), -G[3]] : [G[0] + (p.splay || 0), -G[1]];
    const hip = W([far ? -4 : 4, B0 + 1]), ank = [foot[0] - 1, foot[1] - 2.2], r = ikp(hip, ank, 6.6, 6.2, -1), R = IR;
    bar(L, T(hip), T(r.mid), 2.3, 1.9, R, far); bar(L, T(r.mid), T(r.end), 1.8, 1.5, R, far);
    stamp(L, ['bB', 'bb'], { b: GD[far ? 1 : 2], B: GD[far ? 2 : 4] }, R0(T(r.mid)), [1, 1]);   // the knee's brass pin
    // the stove foot: a cast claw, heel and toes
    const f = R0(T(foot)), lo = far ? 0 : 1; stamp(L, ['.aab.', 'aabbc', 'a.b.c'], { a: R[lo + 1], b: R[lo + 2], c: R[far ? 2 : 4] }, [f[0], f[1] - 1], [1, 2]);
  };
  Fr.part((L) => leg(L, true));
  // the stovepipe and its rain cap, behind the lid
  Fr.part((L) => {
    const pm = shape(L, [X([-8.6, -45]), X([-3.6, -45]), X([-3.6, -56]), X([-8.6, -56])], false);
    model(L, pm, IR, { depth: 0.8, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    trace(L, [X([-8.6, -50.4]), X([-3.6, -50.4])], IR[1], { only: (x, y) => pm.a(x, y) });
    if (!p.cap) { face(L, [X([-11, -56]), X([-1.2, -56]), X([-3.6, -59]), X([-8.6, -59])], IR, 3); trace(L, [X([-7, -60]), X([-5.2, -60])], IR[4]); }
  });
  if (p.cap) Fr.part((L) => { const c = p.cap; face(L, [T([c[0] - 5, c[1]]), T([c[0] + 5, c[1]]), T([c[0] + 2.6, c[1] - 3]), T([c[0] - 2.6, c[1] - 3])], IR, 3); });
  // the body: a pot belly of cast iron under a domed lid
  Fr.part((L) => {
    const belly = shape(L, [[-11, 0], [11, 0], [12.7, -7], [13, -17], [12, -27], [10.2, -32.6], [-10.2, -32.6], [-12, -27], [-13, -17], [-12.7, -7]].map(([x, y]) => X([x, B0 + y])));
    const yTop = X([0, B0 - 32.6])[1], yBot = X([0, B0])[1];
    const res = model(L, belly, IR, { depth: 0.85, lo: 1, hi: 4, gamma: 1.1, blur: 2, rim: 1, rimW: 1.2, amb: 0.24, tone: (x, y, t) => t + (y - yTop < 7 ? 0.5 : 0) - (yBot - y < 7 ? 0.7 : 0) });
    const on = (x, y) => belly.a(x, y);
    // the hoops: a shadow line and a lit one over it, riveted
    for (const hy of [-4, -29]) { trace(L, [X([-13, B0 + hy]), X([13, B0 + hy])], IR[1], { only: on }); trace(L, [X([-13, B0 + hy - 1]), X([13, B0 + hy - 1])], (x, y) => IR[res.f.n(x, y)[0] > -0.2 ? 4 : 3], { only: on }); for (const rx of [-9, -3.6, 9.6]) rivet(L, X([rx, B0 + hy - 1]), IR, on); }
    // the ash drawer and its brass pull
    face(L, [X([-3, B0 - 6.4]), X([8.6, B0 - 6.4]), X([8.6, B0 - 1.6]), X([-3, B0 - 1.6])], IR, 2, { only: on }); stamp(L, ['gG'], { g: GD[2], G: GD[4] }, R0(X([2.2, B0 - 4])), [0, 0], { only: on });
    // the vents: two round eyes of ember over the door
    for (const vx of [0.4, 7]) stamp(L, p.hot ? ['.oo.', 'oYYo', 'oYYo', '.oo.'] : dead ? ['.oo.', 'okko', 'okko', '.oo.'] : ['.oo.', 'oeEo', 'oeeo', '.oo.'], { o: IR[1], e: EM[4], E: EM[5], Y: FL[3], k: VOID }, R0(X([vx, B0 - 28])), [1, 1], { only: on });
    // the fire door: an arch framed in brass. Shut, its bars stand over the fire like teeth; open, the fire itself
    const dm = shape(L, [[-4.4, -9], [9.6, -9], [9.6, -19], [7.4, -22.6], [2.6, -23.6], [-2.2, -22.6], [-4.4, -19]].map(([x, y]) => X([x, B0 + y]))), open = p.door || 0, mid = X([2.6, B0 - 14]);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
      if (!dm.a(x, y) || !on(x, y)) continue;
      if (!dm.a(x - 1, y) || !dm.a(x + 1, y) || !dm.a(x, y - 1) || !dm.a(x, y + 1)) { L.px(x, y, BR[!dm.a(x, y - 1) || !dm.a(x + 1, y) ? 4 : 2]); continue; }
      const d = Math.hypot((x - mid[0]) * 0.8, y - mid[1] - 2), fl = hash(x >> 1, (y >> 1) + (p.fl || 0) * 3, 4);
      if (dead) { L.px(x, y, d < 3 && fl > 0.5 ? EM[3] : EM[d < 5 ? 1 : 0]); continue; }
      if (open > 0.5) L.px(x, y, d < 2.6 ? FL[4] : d < 4.6 + fl ? FL[3] : d < 6.4 ? FL[2] : FL[1]);
      else L.px(x, y, (x - Math.round(mid[0]) + 30) % 3 === 0 ? IR[y < mid[1] - 3 ? 2 : 1] : d < 3.4 + fl ? FL[2] : d < 5.6 ? FL[1] : EM[2]);
    }
    despeckle(L, { keep: (c) => c === IR[5] || GD.includes(c) || EM.includes(c) || FL.includes(c) || BR.includes(c) || c === VOID });
    // the lid: a flange and a low dome with its lifting ring
    face(L, [X([-11.6, -45.4]), X([11.6, -45.4]), X([11.6, -47.4]), X([-11.6, -47.4])], IR, 3);
    const dome = shape(L, [X([-9, -47.4]), X([-7, -49.6]), X([-2, -50.8]), X([4, -50.6]), X([8, -49.2]), X([9.6, -47.4])]);
    model(L, dome, IR, { depth: 0.8, lo: 1, hi: 4, blur: 1, rim: 1, amb: 0.3 });
    stamp(L, ['.bb.', 'b..b'], { b: BR[4] }, R0(X([3, -52])), [1, 1]);
  }, { sep: VOID });
  // the door's leaf, swung out toward him on its hinge (seen edge on, the fire's light on its inside)
  if ((p.door || 0) > 0.5) Fr.part((L) => { const a = R0(X([10.4, B0 - 9.4])), b = R0(X([10.4, B0 - 22])); for (let y = b[1]; y <= a[1]; y++) { L.px(a[0], y, dead ? IR[1] : FL[2]); L.px(a[0] + 1, y, IR[3]); L.px(a[0] + 2, y, IR[(y & 3) === 0 ? 4 : 2]); } }, { sep: VOID });
  Fr.part((L) => leg(L, false), { sep: VOID });
  // the arm: two bones from the shoulder boss on its flank to the tongs
  Fr.part((L) => {
    const sh = W([8.6, B0 - 24]), h = p.hand || [13.4, sh[1] + 11], r = ikp(sh, h, 7.4, 7.2, h[1] < sh[1] - 2 ? 1 : -1);
    bar(L, T(sh), T(r.mid), 1.7, 1.4, IR, false); bar(L, T(r.mid), T(r.end), 1.4, 1.1, IR, false);
    stamp(L, ['.bb.', 'bBBb', 'bBbb', '.bb.'], { b: IR[2], B: IR[4] }, R0(T(sh)), [1, 1]);
    const e = T(r.end), dl = Math.hypot(r.end[0] - r.mid[0], r.end[1] - r.mid[1]) || 1, u = [(r.end[0] - r.mid[0]) / dl, (r.end[1] - r.mid[1]) / dl], n = [-u[1], u[0]];
    for (const s of [-1, 1]) trace(L, [e, [e[0] + u[0] * 1.6 + n[0] * s * 2.2, e[1] + u[1] * 1.6 + n[1] * s * 2.2], [e[0] + u[0] * 3.4 + n[0] * s * 1.6, e[1] + u[1] * 3.4 + n[1] * s * 1.6]], IR[s < 0 ? 4 : 2]);
    if (p.coal) stamp(L, ['.yy.', 'yWWy', 'oyyo', '.oo.'], { y: FL[3], W: FL[4], o: FL[2] }, R0([e[0] + u[0] * 3, e[1] + u[1] * 3]), [1, 1]);
  }, { sep: VOID });
  // smoke off the cap, trailing behind it as it walks
  if (p.smoke && !p.cap) Fr.part((L) => { const n = Math.min(3, p.smoke), c = X([-6, -61]); for (let i = 0; i < n; i++) puff(L, [c[0] - 1.5 - i * 2.6 - (p.gait !== undefined ? i * 1.2 : 0), c[1] - 2 - i * 4.4], i === 2 ? 1 : 2, ASH, 2 + (i === 0 ? 1 : 0)); });
  for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.px(x, y, 0);
  Fr.finish(); return Fr;
}

// ------------------------------------------------------------------------------------------------ the Bombard
// Pose: h (the carriage's clearance), el (the barrel's elevation, deg), kick (the barrel run back in its cradle, px),
// gait (0..3), flash, fuse (0 smouldering .. 2 flaring), smoke, splay (the legs gone out), jolt (the carriage thrown
// back, px), dead
// its feet stand well outside its knees (the shins rake out like a crab's, not down like a table's)
const BLEG = [{ hip: 6, foot: 20, far: false }, { hip: -6, foot: -20, far: false }, { hip: 3, foot: 14.4, far: true }, { hip: -3, foot: -14.4, far: true }];
const BSWING = [1, 3, 0, 2];   // the walk's frame each leg swings in: far front, near front... one leg a frame
export function bombardFrame(p) {
  const Fr = new Frame(108, 84, 54, 66), T = (q) => Fr.P(q), h = p.h ?? 10, el = p.el ?? 40, kick = p.kick || 0, jolt = p.jolt || 0, dead = !!p.dead, sp = p.splay || 0;
  const X = (q) => T([q[0] - jolt, q[1] - h]);
  const leg = (L, i) => {
    const D = BLEG[i], s = Math.sign(D.foot); let fx = D.foot + s * sp, fy = 0;
    if (p.gait !== undefined && p.gait !== null) { const m = (p.gait - BSWING[i] + 4) % 4; if (m === 0) { fx = D.foot + 1.25; fy = -3; } else fx = D.foot + 3.75 - 2.5 * (m - 1); }
    const hip = [D.hip - jolt, -h - 2], l1 = D.far ? 10 : 11, l2 = D.far ? 15.4 : 17, r = ikp(hip, [fx, fy - 1.4], l1, l2, s > 0 ? -1 : 1), R = IR;
    bar(L, T(hip), T(r.mid), 1.9, 1.5, R, D.far, { hiF: 2 }); bar(L, T(r.mid), T(r.end), 1.5, 0.9, R, D.far, { hiF: 2 });
    stamp(L, ['bB', 'bb'], { b: GD[D.far ? 1 : 2], B: GD[D.far ? 2 : 4] }, R0(T(r.mid)), [1, 1]);
    const f = R0(T([fx, fy])); stamp(L, s > 0 ? ['ab.', 'abb'] : ['.ba', 'bba'], { a: R[D.far ? 1 : 2], b: R[D.far ? 2 : 4] }, [f[0], f[1] - 1], [1, 1]);
  };
  Fr.part((L) => { leg(L, 2); leg(L, 3); });
  // the barrel: bronze, drawn at its elevation from its profile along the bore
  const a = (el * Math.PI) / 180, u = [Math.cos(a), -Math.sin(a)], n = [-u[1], u[0]], piv = [-1, -11.4];
  const B = (s, r) => X([piv[0] + u[0] * (s - kick) + n[0] * r, piv[1] + u[1] * (s - kick) + n[1] * r]);
  const barrel = (L) => {
    const prof = [[-6.4, 2.2], [-5.4, 4.6], [-3, 5.6], [1, 5.5], [3.4, 4.9], [9.6, 4.5], [11, 5.4], [13.6, 5.8], [14.6, 5.2]];
    const m = shape(L, [...prof.map(([s, r]) => B(s, -r)), ...prof.slice().reverse().map(([s, r]) => B(s, r))], false);
    const res = model(L, m, BZ, { depth: 0.9, lo: 2, hi: 5, gamma: 1.05, blur: 1, rim: 1, rimW: 1.1, amb: 0.26 }), on = (x, y) => m.a(x, y);
    for (const s of [-2.8, 3.2, 10.6]) { trace(L, [B(s, -5.6), B(s, 5.6)], BZ[1], { only: on }); trace(L, [B(s + 1, -5.6), B(s + 1, 0.5)], BZ[6], { only: (x, y) => on(x, y) && res.f.d(x, y) < 2.6 }); }
    // the cascabel: the knob at the breech
    const kb = shape(L, [B(-6.2, -1.6), B(-8.6, -1.9), B(-9.6, 0), B(-8.6, 1.9), B(-6.2, 1.6)]); model(L, kb, BZ, { depth: 0.9, lo: 2, hi: 5, blur: 0, rim: 1 });
    // the bore, seen a little from the front
    const bore = shape(L, Array.from({ length: 10 }, (_, i) => { const t = (i / 10) * Math.PI * 2; return B(14.4 + Math.cos(t) * 1.3, Math.sin(t) * 3.9); }));
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (bore.a(x, y) && on(x, y)) L.px(x, y, p.flash ? FL[4] : VOID);
    // the trunnion, and the match smouldering at the touch-hole
    stamp(L, ['.bb.', 'bBBb', 'bBbb', '.bb.'], { b: IR[2], B: IR[4] }, R0(B(kick, 0.6)), [1, 1]);
    const fu = p.fuse || 0, t0 = R0(B(-3.6, -6)); if (!dead) { L.rect(t0[0], t0[1], 2, 1, fu ? FL[3] : EM[5]); L.px(t0[0], t0[1] + 1, EM[3]); if (fu) { L.rect(t0[0] - 1, t0[1] - 1, 2, 1, FL[fu > 1 ? 4 : 3]); if (fu > 1) { L.rect(t0[0] + 2, t0[1] - 2, 2, 1, FL[3]); L.rect(t0[0] - 3, t0[1] - 2, 2, 1, FL[2]); } } }
    despeckle(L, { keep: (c) => c === BZ[6] || c === BZ[1] || FL.includes(c) || EM.includes(c) || IR.includes(c) || c === VOID });
  };
  // the far cheek of the cradle, the barrel, then the carriage and its near cheek over the trunnion's foot
  Fr.part((L) => face(L, [X([-5.4, -6]), X([2.4, -6]), X([1, -13.6]), X([-3.4, -13.6])], IR, 1));
  Fr.part(barrel, { sep: VOID });
  Fr.part((L) => {
    const dm = shape(L, [X([-8.4, 1]), X([8.4, 1]), X([10.4, -1.6]), X([10, -6.2]), X([-10, -6.2]), X([-10.4, -1.6])], false);
    model(L, dm, IR, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 }); const on = (x, y) => dm.a(x, y);
    trace(L, [X([-10, -3.2]), X([10.2, -3.2])], IR[1], { only: on }); for (const rx of [-7, -2, 3.6, 8]) rivet(L, X([rx, -4.6]), IR, on);
    stamp(L, ['oo', 'eE'], { o: IR[1], e: dead ? VOID : EM[4], E: dead ? VOID : EM[5] }, R0(X([6.4, -2.4])), [0, 0], { only: on });   // its ember sight
    face(L, [X([-4.6, -6]), X([3.4, -6]), X([1.6, -10]), X([-2.8, -10])], IR, 2, { hi: 3 });
  }, { sep: VOID });
  Fr.part((L) => { leg(L, 1); leg(L, 0); }, { sep: VOID });
  // the shot's flash at the muzzle and its smoke; afterwards a wisp from the bore
  if (p.flash) Fr.part((L) => {
    const c = B(18.4, 0), m = shape(L, [B(14.6, -3), B(18, -5.8), B(21.6, -2.6), B(25.4, 0.4), B(21, 2.8), B(18.4, 5.6), B(14.6, 3)]);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) { const d = Math.hypot(x - c[0], y - c[1]); L.px(x, y, d < 2.4 ? FL[4] : d < 4.4 ? FL[3] : FL[2]); }
    for (const [s, r] of [[23, -5.6], [24.6, 5]]) { const q = R0(B(s, r)); L.rect(q[0], q[1], 2, 1, FL[3]); L.px(q[0], q[1] + 1, FL[2]); }
  });
  if (p.smoke) Fr.part((L) => { for (let i = 0; i < Math.min(3, p.smoke); i++) { const q = B(16.6 + i * 2.2, -1 - i * 0.6); puff(L, [q[0] + i * 0.6, q[1] - i * 3.4], i === 2 ? 1 : 2, ASH, 2 + (i === 0 ? 1 : 0)); } });
  for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.px(x, y, 0);
  Fr.finish(); return Fr;
}

// ------------------------------------------------------------------------------------------------ the Bolt Turret
// Pose: up (0 shut in its hatch .. 1 risen), ang (the bow's elevation, deg), drawn (cocked), bolt (one in the groove),
// jolt (the head knocked back, px), wreck (0..1: its death)
export function turretFrame(p) {
  const Fr = new Frame(76, 64, 38, 50), T = (q) => Fr.P(q), up = p.up ?? 1, wr = p.wreck || 0, jolt = p.jolt || 0;
  const open = clamp(up * 2.5), ph = 4 + up * 16;
  // the post: a sleeve standing in the hatch and the post run up out of it
  if (up > 0.05) Fr.part((L) => {
    const lean = wr * 3, sl = Math.min(ph - 3, 8), s = shape(L, [T([-4.4, 0]), T([4.4, 0]), T([4.4 + lean * 0.3, -sl]), T([-4.4 + lean * 0.3, -sl])], false);
    model(L, s, IR, { depth: 0.8, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 }); trace(L, [T([-4.4 + lean * 0.3, -sl]), T([4.4 + lean * 0.3, -sl])], IR[4], { only: (x, y) => s.a(x, y) });
    if (ph - 3 > sl) { const pm = shape(L, [T([-2.6 + lean * 0.3, -sl]), T([2.6 + lean * 0.3, -sl]), T([2.6 + lean, -(ph - 3)]), T([-2.6 + lean, -(ph - 3)])], false); model(L, pm, ST, { depth: 0.8, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 }); }
  });
  // the head: the arbalest on its pivot
  if (up > 0.05) {
    const lean = wr * 3, c = [lean - jolt, -ph + wr * 2], ang = (p.ang || 0) - wr * 34, a = (ang * Math.PI) / 180, u = [Math.cos(a), -Math.sin(a)], n = [-u[1], u[0]], Q = (s, r) => T([c[0] + u[0] * s + n[0] * r, c[1] + u[1] * s + n[1] * r]);
    const drawn = wr ? 0 : +p.drawn || 0, tipS = lerp(9, 5.4, drawn), nut = lerp(9, 0.6, drawn), BW = 7.4;   // drawn 0.5: half cranked back
    // the far limb of the bow and its half of the string, behind the tiller
    Fr.part((L) => {
      if (wr) { trace(L, [Q(10, 0), Q(8.4, 5), Q(5.6, 7.6)], ST[2]); return; }
      const m = shape(L, taper([[...Q(10.4, 0), 1.1], [...Q(9.6, BW * 0.55), 0.95], [...Q(tipS, BW), 0.55]], 3), false); model(L, m, ST, { depth: 0.6, lo: 1, hi: 3, blur: 0, rim: 0 });
      trace(L, [Q(tipS, BW), Q(nut, 0.6)], FG.linen[1]);
    });
    Fr.part((L) => {
      // the boss the head turns on, under the tiller: black iron bound in brass, with its ember sight
      const bm = shape(L, Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return T([c[0] - 1 + Math.cos(t) * 3.6, c[1] + 1.6 + Math.sin(t) * 3.4]); }));
      model(L, bm, IR, { depth: 1, lo: 1, hi: 4, blur: 1, rim: 1, amb: 0.3 });
      for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (bm.a(x, y) && (!bm.a(x, y - 1) || !bm.a(x + 1, y))) L.px(x, y, BR[4]);
      // the tiller: a wooden stock with an iron rail along its top
      const tm = shape(L, [Q(-7, -1.5), Q(11.4, -1.3), Q(11.4, 1.5), Q(-6, 2.2)], false);
      for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (tm.a(x, y)) L.px(x, y, !tm.a(x, y - 1) ? IR[4] : !tm.a(x, y + 1) ? WD[1] : WD[3]);
      stamp(L, ['oo', 'eE'], { o: IR[1], e: wr ? VOID : EM[4], E: wr ? VOID : p.hot ? FL[3] : EM[5] }, R0(T([c[0] - 1.6, c[1] + 2.4])), [0, 0], { only: (x, y) => bm.a(x, y) && !tm.a(x, y) });
      // the bolt in its groove, its iron point at the place it is loosed from
      if (p.bolt && !wr) { trace(L, [Q(1, -1.8), Q(10.4, -1.8)], WD[5]); trace(L, [Q(10.4, -1.8), Q(12, -1.8)], ST[6]); trace(L, [Q(0, -2.8), Q(1.8, -2.8)], FG.linen[3]); }
      despeckle(L, { keep: (cc) => EM.includes(cc) || FL.includes(cc) || cc === ST[6] || cc === VOID || cc === IR[1] || cc === BR[4] });
    }, { sep: VOID });
    // the near limb of the bow, over the tiller, and its half of the string
    Fr.part((L) => {
      if (wr) { trace(L, [Q(10, 0), Q(11.6, -4), Q(14.4, -5.4)], ST[4]); trace(L, [Q(14.4, -5.4), Q(13.6, 1.6)], FG.linen[2]); return; }
      const m = shape(L, taper([[...Q(10.4, 0), 1.25], [...Q(9.6, -BW * 0.55), 1.05], [...Q(tipS, -BW), 0.55]], 3), false); model(L, m, ST, { depth: 0.6, lo: 2, hi: 5, blur: 0, rim: 1 });
      trace(L, [Q(tipS, -BW), Q(nut, -0.8)], FG.linen[3]);
    }, { sep: VOID });
  }
  // the hatch: an iron curb in the flags and its two leaves, shut flat over it or folded up and out
  Fr.part((L) => {
    const cm = shape(L, [T([-13, 0]), T([13, 0]), T([13, -2.6]), T([-13, -2.6])], false);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (cm.a(x, y)) L.px(x, y, !cm.a(x, y - 1) ? IR[open > 0.2 ? 3 : 4] : !cm.a(x, y + 1) ? IR[1] : IR[2]);
    if (open < 0.2) {   // shut: the seam between the leaves, a ring to lift it by, rivets
      const s = R0(T([0, -2.6])); L.rect(s[0], s[1], 1, 2, IR[1]); for (const rx of [-10, -5, 4, 9]) rivet(L, T([rx, -1.6]), IR, (x, y) => cm.a(x, y)); stamp(L, ['.bb.', 'b..b'], { b: BR[3] }, [s[0] + 4, s[1] - 1], [1, 1]);
    } else {
      // the leaves: flat plates. Half open they stand on their hinges; open, they lie out flat on the flags either side
      for (const sd of [-1, 1]) {
        if (open > 0.9) { const a = R0(T([sd > 0 ? 13 : -22, -2])); L.rect(a[0], a[1], 9, 1, IR[sd > 0 ? 4 : 3]); L.rect(a[0], a[1] + 1, 9, 1, IR[1]); L.px(a[0] + (sd > 0 ? 6 : 2), a[1], IR[5]); continue; }
        const a = R0(T([sd * 12.4 - (sd > 0 ? 1 : 0), -12.6])); L.rect(a[0], a[1], 2, 10, IR[2]); L.rect(a[0] + (sd > 0 ? 1 : 0), a[1], 1, 10, IR[sd > 0 ? 4 : 1]); L.rect(a[0], a[1], 2, 1, IR[4]); }
      const d = shape(L, [T([-9, -2.6]), T([9, -2.6]), T([9, -1]), T([-9, -1])], false); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (d.a(x, y) && !L.a(x, y - 1) ) L.px(x, y, VOID);
    }
  }, { sep: VOID });
  if (wr > 0.5) Fr.part((L) => { puff(L, T([4, -ph - 2]), 2, ASH, 2); puff(L, T([1.6, -ph - 7]), 1, ASH, 2); });
  for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.px(x, y, 0);
  Fr.finish(); return Fr;
}
