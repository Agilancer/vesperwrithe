// The Gallery of Mirrors' household, the fifth pass (set 5): the Cheval Glass and the Chandelier (the Furniture,
// mimics.mjs), the Dress Form and the Jack-in-the-Box (the Servants, servants.mjs), each drawn with the craft
// (_craft.mjs) from its own parts and shaded from the one light (upper front), every tone from the master ramps.
// Feet space: x forward, y up negative, the floor at 0.
//   Cheval Glass     two turned walnut posts on arched bracket feet, a stretcher between them, gilt urn finials; an oval
//                    glass in a gilt moulding swung on pivots between them, a shell cresting on top. In the glass a
//                    pale woman in a dark gown, her hair down, two ember eyes. Cracks run from a blow over her brow
//                    and kindle (the tell) before the glass bursts; dying, the glass bursts, the frame falls out flat
//                    and the posts go over on their feet.
//   Chandelier       a gilt hub with a face (lidded ember eyes, a jagged mouth), a baluster stem and a chain into the
//                    vault, a finial drop; four wrought S-arms end in drip pans, crystal drops and candles. Down, the
//                    arms are legs (the candles at the knees, scroll toes), and it walks on them two by two.
//   Dress Form       a tailor's padded form in cream muslin (seams, a waist tape, a tape measure round the neck, a
//                    pincushion, pins) on a turned walnut pole with a wing screw and three iron cabriole feet.
//   Jack-in-the-Box  a painted box (harlequin panel, gilt corners, the side in shade, a plinth) with its crank; the lid
//                    hinged at the left; the jack a porcelain clown head (eyes with pupils, a red nose, a grin of
//                    teeth, a two-horned cap with bells, a pleated ruff) on a steel coil spring.
import { ENV, INK, FOES_DEAD as FD, FOES_GARRISON as FG } from '../palette.mjs';
import { Frame, LIGHT } from '../rig.mjs';
import { clamp, lerp, hash } from '../px.mjs';
import { model, shape, taper, stamp, trace, turn } from './_craft.mjs';
import { dissolve } from './_garrison.mjs';

const WD = ENV.wood, GO = ENV.gold, GL = ENV.glass, IR = ENV.iron, FL = ENV.flame, WX = ENV.wax, MS = ENV.mist;
const PO = FD.porcelain, GZ = FD.gaze, PA = FD.parch, EB = FD.ebony;
const MU = FG.mustard, MO = FG.motley, WI = FG.wine, RO = FG.rose, ST = FG.steel, CP = FG.porcelain, LN = FG.linen;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
const rad = (d) => (d * Math.PI) / 180;
const clearFloor = (Fr) => { for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.px(x, y, 0); };
// one step down (or up) the ramp a pixel is already on
const step = (L, x, y, Rm, k) => { const i = Rm.indexOf(L.get(x, y)); if (i >= 0) L.px(x, y, Rm[clamp(i + k, 0, Rm.length - 1)]); };

// a turned or wrought rod along a spine of frame points [x, y, half-width]: every pixel shaded as a cylinder across
// the spine at that place, so a post, an arm or a strap is lit the same however it lies. o.lo/o.hi: the steps the
// light spans; o.fn(x, y, step, t) -> a step (t: how far along the spine, 0..1)
export function rod(L, spine, Rm, o = {}) {
  const S = [];
  for (let i = 0; i + 1 < spine.length; i++) { const a = spine[i], b = spine[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let k = 0; k < n; k++) { const t = k / n; S.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]); } }
  S.push(spine[spine.length - 1]); if (S.length < 2) return null;
  const m = shape(L, taper(S, 1), false), lo = o.lo ?? 1, hi = o.hi ?? Rm.length - 2;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of S) { x0 = Math.min(x0, q[0] - q[2]); x1 = Math.max(x1, q[0] + q[2]); y0 = Math.min(y0, q[1] - q[2]); y1 = Math.max(y1, q[1] + q[2]); }
  for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(L.h - 1, Math.ceil(y1) + 1); y++) for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(L.w - 1, Math.ceil(x1) + 1); x++) {
    if (!m.a(x, y)) continue;
    let best = 1e9, s = 0, hw = 1, at = 0;
    for (let i = 0; i + 1 < S.length; i++) {
      const a = S[i], b = S[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1e-6, t = clamp(((x + 0.5 - a[0]) * dx + (y + 0.5 - a[1]) * dy) / l2, 0, 1);
      const px = a[0] + dx * t, py = a[1] + dy * t, d2 = (x + 0.5 - px) ** 2 + (y + 0.5 - py) ** 2;
      if (d2 < best) { best = d2; const l = Math.sqrt(l2); s = (x + 0.5 - px) * (-dy / l) + (y + 0.5 - py) * (dx / l); hw = lerp(a[2], b[2], t); at = (i + t) / (S.length - 1); }
    }
    const u = clamp(s / Math.max(0.6, hw), -1, 1), seg = S[Math.min(S.length - 2, Math.floor(at * (S.length - 1)))], nx0 = S[Math.min(S.length - 1, Math.floor(at * (S.length - 1)) + 1)];
    const dx = nx0[0] - seg[0], dy = nx0[1] - seg[1], l = Math.hypot(dx, dy) || 1, n = [(-dy / l) * u, (dx / l) * u, Math.sqrt(1 - u * u)];
    const v = clamp((n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2] - 0.08) / 0.86);
    let k = Math.round(lo + (hi - lo) * v);
    if (o.fn) { const q = o.fn(x, y, k, at); if (typeof q === 'number') k = q; }
    L.px(x, y, Rm[clamp(k, 0, Rm.length - 1)]);
  }
  return m;
}
// a flat face: one tone, lit along its top and front edges, shadowed along its bottom and back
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
// a small ball (a knob, a bell, a nose): lit upper front
function knob(L, q, rx, ry, Rm, lo = 1, hi = Rm.length - 2) {
  L.ellipse(q[0], q[1], rx, ry, (x, y, a, b) => { const z = Math.sqrt(Math.max(0, 1 - a * a - b * b)), v = clamp(a * LIGHT[0] + b * LIGHT[1] + z * LIGHT[2]); return Rm[Math.round(lerp(lo, hi, v))]; });
}
// a candle flame by flicker phase (0..3), flared taller, or streaming back
const FLAMES = [['.o.', '.o.', 'oyo', 'owo', '.o.'], ['o..', '.o.', 'oyo', 'owo', '.o.'], ['.o.', 'oyo', 'owo', '.o.'], ['..o', '.o.', 'oyo', 'owo', '.o.']];
const FLARE = ['.o.', '.o.', 'oyo', 'oyo', 'owo', 'owo', '.o.'], STREAM = ['o...', '.oo.', '.oyo', '..ow', '...o'];
function flameAt(L, q, ph, flare = 0) {
  const g = flare > 1 ? STREAM : flare ? FLARE : FLAMES[ph & 3];
  stamp(L, g, { o: FL[2], y: FL[3], w: FL[4] }, R0(q), [flare > 1 ? 3 : 1, g.length - 1]);
}

// ================================================================================================ the Cheval Glass
// Pose: rock (-1, 0, 1: the stand rocked onto one foot), blink, cr (0..3: cracks from the blow, kindling from 2),
// empty (the glass burst: the backing and its teeth), split (dying: 1 the glass flies, 2 the frame drops and the posts
// lean out, 3 all on the floor)
const OVO = [9.8, 15.8], OVI = [7.6, 13.4];
const POST = [[-1.5, 2.4], [-6.5, 2.4], [-7.2, 1.4], [-8.6, 2.0], [-11.5, 2.8], [-15.5, 2.2], [-18.5, 1.3], [-29.5, 1.2], [-30.5, 1.9], [-31.5, 1.2], [-46.5, 1.2], [-47.5, 1.9], [-49, 1.2], [-50.2, 1.3]];
const URN = [[-50.2, 1.3], [-51.5, 2.2], [-53.6, 1.5], [-55, 0.7]];
const SHELL = ['...cCc...', '.cCbCbCc.', 'cCbCbCbCc', '.bbbbbbb.', '...bab...'];
const MEYE = ['.dd.', 'dgkd', '.dd.'];
export function mirrorFrame(p) {
  const Fr = new Frame(160, 86, 80, 74), T = (q) => Fr.P(q), cr = p.cr || 0, sp = p.split || 0, rock = p.rock || 0, empty = !!p.empty || sp >= 1;
  const fall = [0, 12, 46, 95][Math.min(3, sp)];
  const rk = (q) => (rock ? turn(q, [rock > 0 ? 17 : -17, 0], rock * 3) : q);
  const PX = (s) => (q) => T(rk(turn(q, [s * 17, 0], s * fall)));   // a post and its foot go over about the outer toe
  const gc = sp ? [[0, -36], [0, -32], [0, -17], [0, -3.4]][Math.min(3, sp)] : rk([0, -36]), fs = [1, 0.78, 0.4, 0.2][Math.min(3, sp)], gdeg = sp ? 0 : rock * 3;
  const G = (dx, dy) => T(turn([gc[0] + dx, gc[1] + dy * fs], gc, gdeg));   // glass-local -> frame
  // the stand: the feet, the posts with their urns, the stretcher (broken once it falls), the pivot bosses
  Fr.part((L) => {
    for (const s of [-1, 1]) {
      const X = PX(s);
      for (const toe of [7, 17.2]) rod(L, [[...X([s * 12, -5]), 1.7], [...X([s * (12 + (toe - 12) * 0.4), -2.4]), 1.3], [...X([s * (toe + (toe < 12 ? 0.6 : -0.6)), -0.7]), 1.0], [...X([s * toe, -0.5]), 0.9]], WD, { lo: 1, hi: 4 });
      rod(L, POST.map(([y, w]) => [...X([s * 12, y]), w]), WD, { lo: 1, hi: 4 });
      rod(L, URN.map(([y, w]) => [...X([s * 12, y]), w]), GO, { lo: 1, hi: 4 });
      stamp(L, ['.b.', 'bcb', '.b.'], { b: GO[2], c: GO[4] }, R0(X([s * 12, -36])), [1, 1]);
      if (!sp) rod(L, [[...T(rk([s * 10.8, -36])), 0.8], [...T(rk([s * 9.4, -36])), 0.8]], GO, { lo: 2, hi: 4 });
      else rod(L, [[...X([s * 10.5, -10]), 1.0], [...X([s * 4, -10.3]), 1.0], [...X([s * 2.6, -9.4]), 0.6]], WD, { lo: 1, hi: 4 });
    }
    if (!sp) rod(L, [[-10.5, -10, 1.0], [-2.6, -10, 1.0], [-1.6, -10, 1.7], [0, -10, 1.9], [1.6, -10, 1.7], [2.6, -10, 1.0], [10.5, -10, 1.0]].map(([x, y, w]) => [...T(rk([x, y])), w]), WD, { lo: 1, hi: 4 });
  });
  // the glass in its moulding
  Fr.part((L) => {
    const o = T(gc), R = Math.ceil(OVO[1]) + 2;
    for (let y = Math.floor(o[1] - R); y <= o[1] + R; y++) for (let x = Math.floor(o[0] - R); x <= o[0] + R; x++) {
      const q = turn([x + 0.5, y + 0.5], o, -gdeg), dx = q[0] - o[0], dy = (q[1] - o[1]) / fs, eo = (dx / OVO[0]) ** 2 + (dy / OVO[1]) ** 2, ei = (dx / OVI[0]) ** 2 + (dy / OVI[1]) ** 2;
      if (eo > 1) continue;
      if (ei > 1) {   // the gilt moulding: a rounded bead, its rebate dark
        const th = Math.atan2(dy, dx), cs = Math.cos(th), sn = Math.sin(th), rin = 1 / Math.sqrt((cs / OVI[0]) ** 2 + (sn / OVI[1]) ** 2), rout = 1 / Math.sqrt((cs / OVO[0]) ** 2 + (sn / OVO[1]) ** 2);
        const t = clamp((Math.hypot(dx, dy) - rin) / (rout - rin)), ac = t * 2 - 1, z = Math.sqrt(Math.max(0, 1 - ac * ac)), v = clamp(cs * ac * LIGHT[0] + sn * ac * LIGHT[1] + z * LIGHT[2]);
        L.px(x, y, t < 0.2 ? GO[1] : v > 0.93 ? GO[5] : GO[Math.round(1 + v * 3)]);
        continue;
      }
      const u = dx / OVI[0], w = dy / OVI[1];
      if (!empty) {   // the glass: dark below, two reflections across it, the frame's shade inside its lower rim
        const dim = cr >= 3 ? 1 : 0, d = u * 0.6 + w * 0.8;
        let c = w > 0.55 ? GL[1 - dim] : GL[2 - dim];
        if (d > -0.66 && d < -0.42) c = d > -0.58 && d < -0.5 ? GL[4 - dim] : GL[3 - dim]; else if (d > 0.08 && d < 0.2) c = GL[3 - dim];
        if (ei > 0.8 && (u < -0.2 || w > 0.3)) c = GL[Math.max(0, 1 - dim)]; else if (ei > 0.8 && u > 0.25 && w < -0.25) c = GL[3];
        L.px(x, y, c);
      } else {   // the backing: walnut boards
        const bx = Math.round(dx + 20);
        L.px(x, y, bx % 4 === 0 ? WD[0] : ei > 0.75 && (u < 0 || w > 0.2) ? WD[0] : u > 0.3 && w < -0.2 ? WD[2] : WD[1]);
      }
    }
    if (!empty) {   // the woman in the glass: dark hair down to a dark gown, a pale face, ember eyes
      const at = (dx, dy) => R0(G(dx, dy));
      const ox = Math.round(o[0]), oy = Math.round(o[1]);
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
        const q = turn([ox + x + 0.5, oy + y + 0.5], o, -gdeg), dx = q[0] - o[0], dy = q[1] - o[1];
        if ((dx / OVI[0]) ** 2 + (dy / OVI[1]) ** 2 > 0.97) continue;
        const fa = (dx - 0.6) / 4.8, fb = (dy + 2.4) / 6.2, hair = ((dx - 0.4) / 6.6) ** 2 + ((dy - 0.6) / 10.4) ** 2 <= 1 && dy > -9.4;
        const X = ox + x, Y = oy + y;
        if (fa * fa + fb * fb <= 1) { const v = 0.55 + fa * 0.3 - fb * 0.2; L.px(X, Y, fa * fa + fb * fb > 0.78 && fa < 0 ? PO[2] : fb > 0.82 ? PO[2] : v > 0.66 ? PO[4] : v > 0.4 ? PO[3] : PO[2]); }
        else if (dy > 8.2 && Math.abs(dx - 0.4) < 7.2) L.px(X, Y, dx > 2.5 ? EB[3] : dx > -1 ? EB[2] : EB[1]);
        else if (dy > 3.6 && dy <= 8.2 && Math.abs(dx - 0.8) < 1.6) L.px(X, Y, dx > 0.8 ? PO[3] : PO[2]);
        else if (hair) L.px(X, Y, dx > 2.8 && dy < 2 ? GL[1] : GL[0]);
      }
      const e = cr >= 2 ? GZ[4] : GZ[3];
      for (const ex of [-1.6, 2.8]) stamp(L, p.blink ? ['dddd'] : MEYE, { d: PO[1], g: e, k: INK }, at(ex, -3), [1, p.blink ? 0 : 1]);
      stamp(L, ['n', 'n'], { n: PO[2] }, at(1.2, -1.2), [0, 0]);
      if (cr >= 2) stamp(L, ['.k.', 'kkk', '.k.'], { k: INK }, at(0.8, 1.6), [1, 0]); else stamp(L, ['mmm'], { m: PO[1] }, at(0.8, 1.6), [1, 0]);
      // the cracks: from the blow over her brow, jagged, the web round it from the second stage; kindled from 2
      if (cr) {
        const ip = [3.6, -8.2], inGlass = (q) => { const r = turn([q[0] + 0.5, q[1] + 0.5], o, -gdeg); return ((r[0] - o[0]) / OVI[0]) ** 2 + ((r[1] - o[1]) / OVI[1]) ** 2 < 0.92; };
        const line = cr >= 3 ? GZ[4] : cr >= 2 ? GZ[3] : GL[0], edge = cr >= 2 ? GZ[2] : GL[5];
        for (let i = 0; i < 7; i++) {
          let a = rad(i * 51 + 10), q = ip.slice(); const n = Math.round([0, 3, 6, 10][Math.min(3, cr)] * (0.8 + hash(i, 5, 1) * 0.5)), pts = [at(...q)];
          for (let s = 0; s < n; s++) { a += (hash(i, s, 2) - 0.5) * 0.9; q = [q[0] + Math.cos(a) * 1.6, q[1] + Math.sin(a) * 1.6]; pts.push(at(...q)); }
          trace(L, pts.map((r) => [r[0], r[1] - 1]), edge, { only: (x, y) => inGlass([x, y]) && L.get(x, y) !== line });
          trace(L, pts, line, { only: (x, y) => inGlass([x, y]) });
        }
        if (cr >= 2) { const ring = []; for (let j = 0; j <= 12; j++) ring.push(at(ip[0] + Math.cos(rad(j * 30)) * 2.6, ip[1] + Math.sin(rad(j * 30)) * 2.6)); trace(L, ring, line, { only: (x, y) => inGlass([x, y]) }); }
        stamp(L, ['.w.', 'www', '.w.'], { w: cr >= 2 ? GZ[5] : GL[5] }, at(...ip), [1, 1]);
      }
    } else if (!sp) {   // burst: teeth of glass left round the rim
      for (let i = 0; i < 7; i++) {
        const a = rad(i * 52 + 20), rim = [Math.cos(a) * (OVI[0] - 0.4), Math.sin(a) * (OVI[1] - 0.4)], tip = [rim[0] * 0.62, rim[1] * 0.74], sd = [-Math.sin(a) * 1.6, Math.cos(a) * 1.6];
        const P = [G(rim[0] + sd[0], rim[1] + sd[1]), G(...tip), G(rim[0] - sd[0], rim[1] - sd[1])];
        const m = shape(L, P, false); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, (x + y) % 3 === 0 && i % 2 ? GL[4] : GL[3]);
        trace(L, [P[0], P[1]], GL[5]);
      }
    }
    if (sp < 2) stamp(L, SHELL, { c: GO[3], C: GO[4], b: GO[2], a: GO[1] }, R0(G(0, -OVO[1] - 2.2)), [4, 4]);
  });
  // the glass flying (1), falling (2), lying on the floor (3)
  if (sp) Fr.part((L) => {
    const SH = [['ab', 'b.'], ['.a', 'ab'], ['ab.', '.bb'], ['a', 'b', 'b']], FLAT = [['abb'], ['ab'], ['bba'], ['abbb']];
    for (let i = 0; i < 11; i++) {
      const h1 = hash(i, 3, 7), h2 = hash(i, 9, 2), a = rad(i * 33 + h1 * 25 - 90), c = [Math.cos(a), Math.sin(a)];
      if (sp === 1) stamp(L, SH[i % 4], { a: GL[5], b: GL[3] }, R0(T([c[0] * (11 + h2 * 6), -32 + c[1] * (15 + h2 * 5)])), [0, 0]);
      else if (sp === 2) stamp(L, SH[(i + 1) % 4], { a: GL[5], b: GL[3] }, R0(T([c[0] * (18 + h2 * 10), Math.min(-2, -22 + c[1] * (10 + h2 * 6) + 10)])), [0, 0]);
      else stamp(L, FLAT[i % 4], { a: GL[5], b: GL[3] }, R0(T([c[0] * (14 + h2 * 26) + (c[0] > 0 ? 6 : -6), -1 - (i % 3 === 0 ? 1 : 0)])), [0, 0]);
    }
  });
  clearFloor(Fr); Fr.finish(); return Fr;
}

// ================================================================================================ the Chandelier
// Pose: k (the flicker, four phases), legs (0 hanging, 1 down on its arms), step (-3..3: the diagonal pairs' stride),
// rear (0..1: the front legs up), out (the candles snuffed), fold (dying in the air: legs drawn in), split (on the floor,
// 3 fallen, 8 lying broken)
const HEYE = ['aaa', 'egk', '.a.'], SHUT = ['aaa', 'kkk'];
function hub(L, T, hb, o) {
  const c = T(hb), m = shape(L, Array.from({ length: 16 }, (_, i) => [c[0] + Math.cos(rad(i * 22.5)) * 6.2, c[1] + Math.sin(rad(i * 22.5)) * (i > 8 ? 5.4 : 6.2)]), true);
  model(L, m, GO, { lo: 1, hi: 4, depth: 1, rim: 1, blur: 1 });
  const lid = o.shut ? SHUT : HEYE, g = o.dim ? GZ[1] : GZ[4];
  for (const ex of [-2, 2.8]) stamp(L, lid, { a: GO[1], e: GZ[2], g, k: INK }, R0(T([hb[0] + ex, hb[1] - 1])), [1, 1]);
  stamp(L, o.shut ? ['kkkk'] : ['k.k.k', '.k.k.'], { k: INK }, R0(T([hb[0] + 0.6, hb[1] + 2])), [2, 0]);
  if (o.crack) trace(L, [T([hb[0] - 1, hb[1] - 4.6]), T([hb[0] + 0.4, hb[1] - 3]), T([hb[0] - 0.6, hb[1] - 1.6])], INK);
}
function candleAt(L, q, ph, o = {}) {   // a drip pan, a crystal drop under it, the candle, its flame or its smoke
  const b = R0(q);
  stamp(L, ['bbbbb', '.aaa.'], { b: GO[3], a: GO[1] }, b, [2, 0]);
  stamp(L, ['g', 'h'], { g: GL[3], h: GL[5] }, [b[0], b[1] + 2], [0, 0]);
  stamp(L, ['12', '12', '12', '12'], { 1: WX[1], 2: WX[2] }, [b[0], b[1] - 1], [0, 3]);
  L.px(b[0] - 1, b[1] - 3, WX[2]);
  if (o.out) { stamp(L, ['k'], { k: INK }, [b[0], b[1] - 5], [0, 0]); if (o.smoke) stamp(L, ['.m', 'm.', '.m'], { m: MS[2] }, [b[0], b[1] - 6], [0, 2]); }
  else flameAt(L, [b[0] + 0.5, b[1] - 5], ph, o.flare);
}
export function chandelierFrame(p) {
  const Fr = new Frame(100, 80, 50, 70), T0 = (q) => Fr.P(q), kq = ((Math.round((p.k || 0) * 4) % 4) + 4) % 4, lg = p.legs || 0, st = p.step || 0, re = p.rear || 0, out = !!p.out, sp = p.split || 0, fold = p.fold || 0;
  if (!lg) {   // hanging: it sways on its chain, the candles flicker
    const sw = [0, 1.2, 0, -1.2][kq], T = (q) => T0(turn(q, [0, -64], sw)), hb = [0, -13.5];
    const arm = (L, s, far) => {
      const sp0 = far ? [[s * 2.5, -14, 1.0], [s * 5, -10.6, 0.9], [s * 7.5, -10.2, 0.9], [s * 9.4, -12, 0.8], [s * 9.9, -15.6, 0.8]] : [[s * 3.5, -12.5, 1.2], [s * 7, -9, 1.1], [s * 10.5, -8.6, 1.0], [s * 13.6, -10.6, 0.9], [s * 15, -14, 0.9], [s * 15.4, -15.6, 0.9]];
      rod(L, sp0.map(([x, y, w]) => [...T([x, y]), w * 1.25]), IR, far ? { lo: 1, hi: 3 } : { lo: 2, hi: 5 });
      if (!far) stamp(L, ['aa', 'a.', '.a'], { a: IR[3] }, R0(T([s * 9, -8])), [s > 0 ? 0 : 1, 0], { flip: s < 0 });
      return T([sp0[sp0.length - 1][0], -16]);
    };
    Fr.part((L) => {   // the chain into the vault: links face-on and edge-on by turns, the canopy ring
      for (let i = 0; i < 10; i++) { const q = R0(T([0, -63 + i * 3.2])); if (i % 2) stamp(L, ['a', 'b', 'a'], { a: IR[2], b: IR[3] }, q, [0, 1]); else stamp(L, ['.a.', 'a.b', 'a.b', '.b.'], { a: IR[2], b: IR[4] }, q, [1, 1]); }
      stamp(L, ['.bbb.', 'b...c', '.bcc.'], { b: GO[2], c: GO[4] }, R0(T([0, -31])), [2, 1]);
    });
    Fr.part((L) => { for (const s of [-1, 1]) candleAt(L, arm(L, s, true), (kq + (s > 0 ? 1 : 3)) & 3); });
    Fr.part((L) => {
      rod(L, [[0, -30, 1.0], [0, -28.6, 1.6], [0, -25.6, 2.5], [0, -23, 1.6], [0, -21, 1.0], [0, -19, 1.6], [0, -18, 1.2]].map(([x, y, w]) => [...T([x, y]), w]), GO, { lo: 1, hi: 4 });
      rod(L, [[0, -9, 1.6], [0, -7.4, 2.0], [0, -5.8, 1.2], [0, -4.4, 0.6]].map(([x, y, w]) => [...T([x, y]), w]), GO, { lo: 1, hi: 4 });
      stamp(L, ['g', 'h'], { g: GL[3], h: GL[5] }, R0(T([0, -3.4])), [0, 0]);
      hub(L, T, hb, {});
    }, { sep: INK });
    Fr.part((L) => { for (const s of [-1, 1]) candleAt(L, arm(L, s, false), (kq + (s > 0 ? 0 : 2)) & 3); });
    clearFloor(Fr); Fr.finish(); return Fr;
  }
  // down on its arms: the hub rides on four legs, the candles at the knees
  const T = T0, gait = p.gait, breath = gait !== undefined ? [0, -1, 0, -1][gait & 3] : !st && !re && !sp && !fold && !out ? [0, 0, -1, 0][kq] : 0;
  const hy = sp ? (sp >= 8 ? -5 : -6) : fold ? -12 : -16 - re * 4 + breath, hb = [sp >= 8 ? -1 : 0, hy];
  const leg = (L, i, sx, far) => {
    const s0 = sx > 0 ? 1 : -1, ph = i === 4 || i === 1 ? st : -st, hip = [hb[0] + s0 * (far ? 2.6 : 3.4), hy + (far ? 1.5 : 3.6)];
    let kn = [sx * 0.85 + ph * 0.6, hy - 5 - (s0 > 0 ? re * 9 : 0)], ft = [sx * 1.3 + ph * 1.6, ph > 0.5 ? -2 : 0];
    // walking, the diagonal pairs take turns: each is down two frames (sliding 3 px back a frame as the body goes on 3)
    // and up two, swinging forward to land ahead
    if (gait !== undefined) { const q = (i === 4 || i === 1 ? gait : gait + 2) & 3, off = [1.5, -1.5, -0.5, 0.5][q], up = q >= 2; kn = [sx * 0.85 + off * 0.6, hy - 5 - (up ? 1 : 0)]; ft = [sx * 1.3 + off, up ? -2 : 0]; }
    if (s0 > 0 && re) ft = [sx * 1.3 + 2 + re * 2, -14 * re];
    if (fold) { kn = [sx * 0.6, hy - 3]; ft = [sx * 0.3, hy + 5]; }
    if (sp) { kn = [sx * (sp >= 8 ? 1.15 : 1.05), sp >= 8 ? -2 : -3 - (far ? 1 : 0)]; ft = [sx * (sp >= 8 ? 1.85 : 1.7) + s0 * 2, -0.6]; if (sp >= 8 && i === 3) { kn = [sx * 0.95, -6]; ft = [sx * 0.7, -9.5]; } }
    const toe = (ft[1] > -1.5 && !fold) ? [[ft[0] + s0 * 1.6, ft[1] - 0.4, 0.6], [ft[0] + s0 * 2.2, ft[1] - 1.8, 0.6], [ft[0] + s0 * 1.2, ft[1] - 2.6, 0.5]] : [[ft[0] + s0 * 0.8, ft[1] + 0.8, 0.5]];
    rod(L, [[...hip, 1.8], [...kn, 1.5], [lerp(kn[0], ft[0], 0.5), lerp(kn[1], ft[1], 0.5), 1.2], [...ft, 0.9], ...toe].map(([x, y, w]) => [...T([x, y]), w]), IR, far ? { lo: 1, hi: 3 } : { lo: 2, hi: 5 });
    stamp(L, ['.aa', 'a.b', '.bb'], { a: IR[far ? 2 : 3], b: IR[far ? 1 : 2] }, R0(T([kn[0] + s0 * 1.6, kn[1] + 1.6])), [1, 0], { flip: s0 < 0 });
    knob(L, T(kn), 1.7, 1.2, GO, far ? 1 : 2, far ? 3 : 4);
    return T([kn[0], kn[1] - 1]);
  };
  const flare = re >= 1 ? 1 : st >= 3 ? 2 : 0, cnd = (L, q, i) => {
    if (sp && (i === 4 || i === 3)) return;   // the near candles are knocked out and lie on the floor
    candleAt(L, q, (kq + i) & 3, { out, smoke: out && !sp, flare });
  };
  Fr.part((L) => { cnd(L, leg(L, 1, -9, true), 1); cnd(L, leg(L, 2, 9, true), 2); });
  Fr.part((L) => {
    rod(L, [[0, hy - 4.6, 1.3], [0, hy - 6.2, 2.2], [0, hy - 8, 1.2], [0, hy - 9.2, 1.6]].map(([x, y, w]) => [...T([hb[0] + x, y]), w]), GO, { lo: 1, hi: 4 });
    stamp(L, ['.b.', 'b.c', '.c.'], { b: GO[2], c: GO[4] }, R0(T([hb[0], hy - 11])), [1, 1]);
    if (!sp) { stamp(L, ['a', 'b', 'a'], { a: IR[2], b: IR[3] }, R0(T([hb[0] - 2.6, hy - 12.6])), [0, 1]); stamp(L, ['.a.', 'a.b', '.b.'], { a: IR[2], b: IR[4] }, R0(T([hb[0] - 4.8, hy - 11.4])), [1, 1]); }
    if (!sp) rod(L, [[0, hy + 4.4, 1.6], [0, hy + 5.8, 1.9], [0, hy + 7.2, 1.0], [0, hy + 8.4, 0.5]].map(([x, y, w]) => [...T([hb[0] + x, y]), w]), GO, { lo: 1, hi: 4 });
    hub(L, T, hb, { shut: sp > 0, dim: out, crack: sp >= 8 });
  }, { sep: INK });
  Fr.part((L) => { cnd(L, leg(L, 3, -14, false), 3); cnd(L, leg(L, 4, 14, false), 4); });
  if (sp) Fr.part((L) => {   // two candles lying where they rolled
    for (const [x, f] of [[-24, 1], [sp >= 8 ? 27 : 23, -1]]) { const q = R0(T([x, -1])); stamp(L, ['2111k', '22111'], { 1: WX[1], 2: WX[2], k: INK }, q, [2, 1], { flip: f < 0 }); }
  });
  clearFloor(Fr); Fr.finish(); return Fr;
}

// ================================================================================================ the Dress Form
// Pose: lean (deg, + forward), hop (px off the floor), dx; lying, it rests on whatever of it touches the floor
const TORSO = [[21.5, 6.4], [24, 8.2], [27, 8.8], [30, 7.4], [33, 6.1], [36, 6.9], [39, 8.5], [42, 9.1], [45, 8.2], [47.5, 6.1], [49.3, 3.4], [50.2, 2.3], [53, 2.2], [53.4, 0], [53, -2.2], [50.2, -2.5], [49.3, -4.8], [47.4, -6.9], [44, -7.5], [40, -7.0], [36, -5.6], [33, -5.3], [30, -6.5], [27, -8.1], [24, -7.8], [21.5, -6.4], [20.8, 0]];
const FRONT = (h) => { for (let i = 0; i + 1 < 12; i++) { const [h0, n0] = TORSO[i], [h1, n1] = TORSO[i + 1]; if (h >= h0 && h <= h1) return lerp(n0, n1, (h - h0) / (h1 - h0)); } return 6; };
export function dressFormFrame(p, o = {}) {
  const Fr = new Frame(150, 120, 75, 100), T = (q) => Fr.P(q), lean = p.lean || 0, base = [p.dx || 0, -(p.hop || 0)];
  const A0 = (h, n) => turn([base[0] + n, base[1] - h], base, lean);
  let lift = 0; for (const [h, n] of [...TORSO, [0, 10.6], [0, -10.6], [0, -2.8], [58.2, 0], [56, 3], [56, -3]]) lift = Math.max(lift, A0(h, n)[1]);
  const A = (h, n) => { const q = A0(h, n); return T([q[0], q[1] - lift]); }, sp = (pts) => pts.map(([h, n, w]) => [...A(h, n), w]);
  // the far foot, going back into the room; the pole with its collar and wing screw; the near feet
  Fr.part((L) => { rod(L, sp([[5, -0.4, 1.2], [3.2, -1.8, 1.0], [0.8, -2.6, 0.8], [0, -2.8, 0.8]]), IR, { lo: 0, hi: 2 }); knob(L, A(0.6, -3), 1.6, 1.0, GO, 1, 2); });
  Fr.part((L) => {
    rod(L, sp([[3.5, 0, 1.3], [12, 0, 1.3], [12.8, 0, 2.2], [14.6, 0, 2.2], [15.4, 0, 1.3], [21.4, 0, 1.3]]), WD, { lo: 1, hi: 4 });
    rod(L, sp([[13.7, -2.2, 0.8], [13.7, -4.4, 0.8]]), GO, { lo: 1, hi: 4 }); rod(L, sp([[12.4, -4.6, 0.8], [15, -4.6, 0.8]]), GO, { lo: 2, hi: 4 });
    rod(L, sp([[3, 0, 2.2], [6, 0, 2.0]]), IR, { lo: 1, hi: 4 });
  });
  Fr.part((L) => { for (const s of [-1, 1]) { rod(L, sp([[5, s * 1.2, 1.4], [3.4, s * 5, 1.3], [2.2, s * 8.2, 1.0], [0.8, s * 9.8, 0.8], [0, s * 10.6, 0.8]]), IR, { lo: 1, hi: 4 }); knob(L, A(0.7, s * 10.8), 1.8, 1.1, GO); } }, { sep: INK });
  // the padded body: cream muslin over it, modelled; the seams, the waist tape, the hem ring
  let body = null;
  Fr.part((L) => {
    body = shape(L, TORSO.map(([h, n]) => A(h, n)), true);
    model(L, body, PA, { lo: 1, hi: 4, depth: 0.85, rim: 1, blur: 1 });
    const on = (x, y) => body.a(x, y);
    const seam = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])) * 2; for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (on(x, y)) step(L, x, y, PA, -1); } } };
    const side = [], prin = []; for (let h = 22.5; h <= 49; h += 1.5) { side.push(A(h, -0.6 + Math.sin(h * 0.2) * 0.3)); if (h < 48) prin.push(A(h, FRONT(h) - 3.4)); }
    seam(side); seam(prin);
    trace(L, [A(33, -5.2), A(33, 0), A(33, 6)], EB[2], { only: on });
    rod(L, sp([[21.2, -6.6, 0.9], [21.2, 6.6, 0.9]]), WD, { lo: 1, hi: 4 });
  });
  // the tape measure round the neck, its ends down the chest and the back; a pincushion on the shoulder; pins
  Fr.part((L) => {
    rod(L, sp([[50.4, -2.8, 0.9], [51.2, 0.6, 0.9], [49.6, 3.2, 0.9], [46, 6.6, 0.9], [42, 8.0, 0.9], [38.4, 7.3, 0.9], [36, 6.3, 0.9]]), MU, { lo: 2, hi: 5 });
    rod(L, sp([[50, -2.9, 0.9], [47, -6.6, 0.9], [43.4, -7.4, 0.9], [41, -7.0, 0.9]]), MU, { lo: 1, hi: 3 });
    stamp(L, ['gg', 'gg'], { g: GO[3] }, R0(A(35.4, 6.0)), [1, 0]);
    knob(L, A(48.6, 4.8), 2.6, 2.0, WI, 1, 4);
    for (const [h, n, c] of [[50.6, 4.6, RO[4]], [41.6, 8.6, RO[4]], [44.4, 7.8, RO[4]], [38.8, 8.0, RO[4]]]) {
      const a = A(h, n), b = A(h - 0.4, n - 2), hd = A(h + 0.4, n + 1.4);
      if (h > 50) { const t = A(h + 1.6, n); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(t[0]), Math.round(t[1]), ST[3]); stamp(L, ['cc', 'dd'], { c, d: RO[2] }, R0(t), [0, 1]); continue; }
      L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), ST[4]); stamp(L, ['cc', 'dd'], { c, d: RO[2] }, R0(hd), [0, 0]);
    }
  });
  // the turned neck cap and its button
  Fr.part((L) => { rod(L, sp([[53.2, 0, 2.9], [54.6, 0, 3.1], [55.8, 0, 2.6], [56.6, 0, 1.4], [57.4, 0, 1.0], [58.2, 0, 0.5]]), WD, { lo: 1, hi: 4 }); knob(L, A(57.6, 0), 1.2, 1.0, GO, 2, 4); }, { sep: INK });
  clearFloor(Fr); Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 7); return Fr;
}

// ================================================================================================ the Jack-in-the-Box
// Pose: lid (deg, opening up and over to the left), ext (the spring out of the box), crank (quarter turns), slump
// (dying: the spring bends over the front and the head comes down on the floor)
const JEYE = ['.bb', 'wwk', 'wwk'], XEYE = ['k.k', '.k.', 'k.k'];
export function jackBoxFrame(p, o = {}) {
  const Fr = new Frame(100, 130, 50, 110), T = (q) => Fr.P(q), lid = p.lid || 0, ext = p.ext || 0, crk = ((p.crank || 0) * Math.PI) / 2, sl = p.slump || 0;
  const H = [-11.5, -21], LID = (q) => T(turn(q, H, -lid));
  const lidFront = [[-11.5, -21], [11.5, -21], [11.5, -23.5], [-11.5, -23.5]], lidTop = [[-11.5, -23.5], [11.5, -23.5], [15, -26], [-8, -26]], lidSide = [[11.5, -21], [15, -23.5], [15, -26], [11.5, -23.5]];
  // the inside of the box, dark, once the lid is up
  if (lid > 2) Fr.part((L) => { face(L, lidTop.map((q) => T([q[0], q[1] + 2.5])), WI, 0, { hi: 1, lo: 0 }); });
  // the jack
  const jack = ext > 0 || sl > 0;
  const E = sl ? [lerp(0.8, 18.5, sl), lerp(-23 - ext, -9.7, sl)] : [0.8, -23 - ext], C = sl ? [lerp(0.8, 11, sl), lerp(-22 - ext / 2, -31, sl)] : [0.8, -22 - ext / 2], hang = sl * 120;
  const hc = add(E, turn([0, -6.6], [0, 0], hang)), HR = (q) => T(add(hc, turn(q, [0, 0], hang)));
  if (jack) {
    const path = [[0.8, -12], [0.8, -22]]; for (let i = 1; i <= 16; i++) { const t = i / 16, a = [0.8, -22]; path.push([lerp(lerp(a[0], C[0], t), lerp(C[0], E[0], t), t), lerp(lerp(a[1], C[1], t), lerp(C[1], E[1], t), t)]); }
    const segL = []; let tot = 0; for (let i = 0; i + 1 < path.length; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segL.push(l); tot += l; }
    const coil = (front) => (L) => {
      const pitch = tot / 7.5;
      for (let s = 0; s <= tot; s += 0.2) {
        let i = 0, r = s; while (i < segL.length - 1 && r > segL[i]) { r -= segL[i]; i++; }
        const a = path[i], b = path[i + 1], t = clamp(r / (segL[i] || 1)), u = [(b[0] - a[0]) / (segL[i] || 1), (b[1] - a[1]) / (segL[i] || 1)], n = [-u[1], u[0]];
        const th = (s / pitch) * Math.PI * 2, d = Math.cos(th), q = [lerp(a[0], b[0], t) - n[0] * Math.sin(th) * (3.8 - sl * 0.8) + u[0] * d * 1.1, lerp(a[1], b[1], t) - n[1] * Math.sin(th) * (3.8 - sl * 0.8) + u[1] * d * 1.1];
        if ((d > 0) !== front) continue;
        const X = R0(T(q)); L.px(X[0], X[1], front ? (Math.sin(th) < -0.35 ? ST[5] : ST[4]) : ST[2]);
      }
    };
    Fr.part(coil(false)); Fr.part(coil(true));
    Fr.part((L) => {   // the ruff, the head, the face, the cap
      const rc = add(E, turn([0, -0.6], [0, 0], hang)), oc = T(rc);
      for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const q = turn([x + 0.5, y + 0.5], [0, 0], -hang), sc = 2.3 + (Math.abs(Math.round(q[0])) % 2) * 0.5; if ((q[0] / 6.6) ** 2 + (q[1] / sc) ** 2 > 1) continue; L.px(Math.round(oc[0] + x), Math.round(oc[1] + y), (Math.round(q[0] + 20) >> 1) % 2 ? (q[1] < 0 ? LN[4] : LN[3]) : LN[2]); }
      const c = T(hc), m = shape(L, Array.from({ length: 16 }, (_, i) => [c[0] + Math.cos(rad(i * 22.5)) * 6.3, c[1] + Math.sin(rad(i * 22.5)) * 6.5]), true);
      model(L, m, CP, { lo: 2, hi: 4, depth: 1, rim: 1, blur: 1 });
      const dead = sl >= 1;
      for (const [ex, ey] of [[-1.8, -1.2], [2.6, -1.2]]) stamp(L, dead ? XEYE : JEYE, { b: MO[1], w: CP[5], k: INK }, R0(HR([ex, ey])), [1, 1]);
      for (const q of [[-3.6, 2], [4.8, 2.2]]) stamp(L, ['rr'], { r: RO[3] }, R0(HR(q)), [1, 0]);
      stamp(L, dead ? ['.kkkk.', 'k....k'] : ['k....k', 'kwwwwk', '.kkkk.'], { k: INK, w: CP[5] }, R0(HR([1.2, 3.2])), [2, 1]);
      knob(L, HR([5.6, 0.4]), 1.5, 1.4, MO, 2, 4);
      const horn = (pts, Rm) => rod(L, pts.map(([x, y, w]) => [...HR([x, y]), w]), Rm, { lo: 1, hi: 4 });
      horn([[-3, -4.8, 2.6], [-6, -9.5, 2.0], [-9.5, -10.4, 1.3], [-11.4, -7.6, 0.7]], MO);
      horn([[2, -5.6, 2.6], [4.6, -11, 2.0], [8.4, -11.8, 1.3], [10.4, -9, 0.7]], MU);
      rod(L, [[...HR([-5.4, -3.6]), 1.1], [...HR([0, -4.6]), 1.2], [...HR([5, -4.4]), 1.1]], GO, { lo: 2, hi: 4 });
      for (const q of [[-11.6, -6.4], [10.6, -7.8]]) knob(L, HR(q), 1.6, 1.6, GO, 2, 4);
    }, { sep: INK });
  }
  // the box: its plinth, the painted front, the side in shade, the gilt corners, the crank
  Fr.part((L) => {
    face(L, [T([-12.5, -2.4]), T([12.5, -2.4]), T([12.5, 0]), T([-12.5, 0])], WD, 3);
    face(L, [T([12.5, -2.4]), T([16, -4.8]), T([16, -2.6]), T([12.5, 0])], WD, 1, { hi: 2 });
    face(L, [T([11, -2.4]), T([14.5, -4.8]), T([14.5, -23.5]), T([11, -21])], WI, 1, { hi: 2, lo: 0 });
    const fm = face(L, [T([-11, -21]), T([11, -21]), T([11, -2.4]), T([-11, -2.4])], WI, 2);
    const p0 = T([-8.5, -18.5]), p1 = T([8.5, -5]);
    for (let y = Math.round(p0[1]); y < Math.round(p1[1]); y++) for (let x = Math.round(p0[0]); x < Math.round(p1[0]); x++) {
      const u = x - Math.round(p0[0]), v = y - Math.round(p0[1]), di = Math.floor(u / 6 + v / 7 + 0.5), dj = Math.floor(u / 6 - v / 7 + 10.5), yel = (di + dj) & 1;
      const fu = (u / 6 + v / 7 + 0.5) % 1, sh = u < 1 || v < 1, lit = fu > 0.82;
      L.px(x, y, yel ? MU[sh ? 2 : lit ? 4 : 3] : MO[sh ? 1 : lit ? 3 : 2]);
    }
    trace(L, [T([-9.5, -19.5]), T([9.5, -19.5]), T([9.5, -4]), T([-9.5, -4]), T([-9.5, -19.5])], GO[2]);
    trace(L, [T([-9.5, -19.5]), T([9.5, -19.5]), T([9.5, -4])], GO[3]);
    for (const [x, y, fx, fy] of [[-11, -21, 0, 0], [11, -21, 1, 0], [-11, -2.4, 0, 1], [11, -2.4, 1, 1]]) {
      const g = fy ? ['b..', 'G..', 'GGb'] : ['GGb', 'G..', 'b..']; stamp(L, g, { G: GO[fy ? 3 : 4], b: GO[2] }, R0(T([x, y])), [fx ? 2 : 0, fy ? 2 : 0], { flip: !!fx });
    }
    void fm;
    const ax = [13, -12.5], arm = [ax[0] + 2.4 + Math.cos(crk) * 1.8, ax[1] - 0.6 + Math.sin(crk) * 4];
    rod(L, [[...T(ax), 0.9], [...T([ax[0] + 2.2, ax[1] - 0.6]), 0.9]], IR, { lo: 1, hi: 4 });
    rod(L, [[...T([ax[0] + 2.2, ax[1] - 0.6]), 0.8], [...T(arm), 0.8]], IR, { lo: 1, hi: 4 });
    rod(L, [[...T(arm), 1.1], [...T([arm[0] + 2.6, arm[1]]), 1.1]], WD, { lo: 2, hi: 5 });
  });
  // the lid on its hinge; while it only rattles, his eyes in the crack under it (the tell)
  Fr.part((L) => {
    face(L, lidTop.map(LID), WI, 3, { hi: 4 }); face(L, lidSide.map(LID), WI, 1, { hi: 2, lo: 0 }); face(L, lidFront.map(LID), WI, 2);
    trace(L, [LID([-10.5, -22.2]), LID([10.5, -22.2])], GO[3]);
    stamp(L, ['g', 'G'], { g: GO[2], G: GO[4] }, R0(LID([0.5, -21.6])), [0, 0]);
    if (lid > 2 && lid < 30 && !jack) for (const ex of [1.5, 6]) stamp(L, ['wk'], { w: CP[5], k: INK }, R0(T([ex, -22 - lid * 0.16 - ex * 0.05])), [0, 0]);
  });
  clearFloor(Fr); Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 4); return Fr;
}
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
