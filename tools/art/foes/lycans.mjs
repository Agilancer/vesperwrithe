// The lycans of the Gallowswood (atlas foe_lycans): men who go on four feet when the moon is up. A torn pair of breeches
// is all that is left of the man. They prowl upright, hunched, jaws open, and drop on to their hands to gallop; they sink
// back on their haunches with one claw drawn behind the shoulder and rake it across him; they crouch and spring; they
// throw their heads back to howl. The Moonhowler is the old one who waits at the ford, maned and scarred, a broken
// manacle still on his wrist; the whelp is a young wolf-thing that has not stood up yet.
// Drawn on the werewolf's own body (_lycan_rig.mjs) with the heads of _lycan_heads.mjs.
import { fr, cycle, fade, bakeFamily, S, Cc, VOID, clamp, lerp } from './_elements.mjs';
import { wolfman, LEN } from './_lycan_rig.mjs';
import { headPal, TORN, SCAR, WHELP } from './_lycan_heads.mjs';
import { FOES_BEASTS as BE, ZOMBIE as Z, ENV } from '../palette.mjs';

const dark = (R) => R.map((_, i) => R[Math.max(0, i - 1)]);
const kind = (id, R, o = {}) => { const hp = { nose: VOID, eye: Z.eye, glint: Z.eyeGlow, tooth: Z.bone, maw: Z.rot, lift: 1, ...(o.head || {}) };
  return { id, z: 1, L: LEN, R, si: R.length - 4, CLAW: Z.bone, RAG: Z.rag, pal: headPal(R, hp), palF: headPal(dark(R), hp), ...o }; };

// ------------------------------------------------------------------------------------------------ the poses
// a value keyed round a cycle: keys [[t, v], ...] with t rising in 0..1, v a number or a list
const tr = (t, keys) => { t = ((t % 1) + 1) % 1; keys = [...keys].sort((a, b) => a[0] - b[0]); const n = keys.length; for (let i = 0; i < n; i++) { const a = keys[i], b = keys[(i + 1) % n], t0 = a[0], t1 = i + 1 < n ? b[0] : b[0] + 1, tt = t < keys[0][0] ? t + 1 : t; if (tt >= t0 && tt <= t1) { const u = (tt - t0) / (t1 - t0 || 1); return Array.isArray(a[1]) ? a[1].map((v, j) => lerp(v, b[1][j], u)) : lerp(a[1], b[1], u); } } return keys[0][1]; };

// o: H the hip's height standing, walk the upright prowl's speed (px a tick), run the gallop's, z the kind's size
function anims(o) {
  const H = o.H ?? 37, z = o.z ?? 1;
  const base = o.base;
  // ---- the prowl, upright: a planted pad stays where it was set down at the kind's speed
  const NW = 8, wd = [10, 11, 10, 11, 10, 11, 10, 11], WT = 84, st = (o.walk * WT) / 2 / z;
  const wfoot = (ph, c) => { ph = ((ph % 1) + 1) % 1; if (ph < 0.5) return [c + st / 2 - st * ph * 2, 0, ph > 0.36 ? ((ph - 0.36) / 0.14) * 22 : 0]; const u = (ph - 0.5) * 2; return [c - st / 2 + st * u, Math.sin(u * Math.PI) * 5.5, lerp(46, -26, u)]; };
  const walk = { loop: true, speed: o.walk, frames: wd.map((d, i) => { let acc = 0; for (let j = 0; j < i; j++) acc += wd[j]; const t = acc / WT;
    return fr(d, { hip: [1, H - 1.6 + Math.abs(Cc(t)) * 1.6], lean: base.lean + 4 + 2 * S(t * 2), fn: wfoot(t, 1), ff: wfoot(t + 0.5, -1), an: [6 - 24 * Cc(t), 30 + 8 * Cc(t)], af: [28 + 24 * Cc(t), 30 - 8 * Cc(t)], tl: [104 + 8 * S(t - 0.2), 6 + 2 * S(t - 0.35), 5], hy: -0.6 * Math.abs(S(t)), jaw: 1, hack: 0.4 }); }) };
  // ---- the gallop, on all fours: the hind feet land together under the belly and drive, the body stretches into a
  // flight with the hands reaching, the hands land and pull the ground back under the chest, the back bunches and the
  // hind feet swing through under it. Hands and feet on the ground go back at the kind's speed.
  const NR = o.nr ?? 8, RD = 3, D = (o.run * NR * RD) / z;
  const hind = (t, lag) => { t = (((t - lag) % 1) + 1) % 1; const x0 = 2, x1 = x0 - 0.28 * D; if (t < 0.28) return [x0 - t * D, 0, t > 0.16 ? (t - 0.16) * 330 : 0]; return tr(t, [[0.28, [x1, 0, 40]], [0.42, [x1 - 13, 11, 86]], [0.6, [x1 - 9, 17, 80]], [0.8, [x0 - 12, 13, 30]], [0.93, [x0 + 2, 5, -30]], [1, [x0, 0, 0]]]); };
  const fore = (t, lag) => { t = (((t - lag) % 1) + 1) % 1; const x0 = 29, x1 = x0 - 0.28 * D; if (t >= 0.5 && t < 0.78) return [x0 - (t - 0.5) * D, 0.6, 1]; return tr(t, [[0.78, [x1, 0.6, 1]], [0.9, [x1 - 5, 8, 1]], [0.06, [x1 - 1, 13, 1]], [0.24, [x0 + 2, 15, 1]], [0.4, [x0 + 9, 9, 1]], [0.5, [x0, 0.6, 1]]]); };
  const run = { loop: true, speed: o.run, frames: cycle(NR, RD, (t) => ({
    hip: [-14 + 2 * S(t - 0.3), tr(t, [[0, 27], [0.2, 30], [0.4, 34], [0.6, 32], [0.8, 29], [0.92, 27.5]])], lean: tr(t, [[0, 68], [0.25, 88], [0.42, 99], [0.62, 102], [0.85, 74]]), curl: tr(t, [[0, 40], [0.25, 8], [0.42, -8], [0.62, 2], [0.85, 42]]),
    nk: tr(t, [[0, 64], [0.42, 92], [0.62, 84], [0.85, 60]]), head: 'level', jaw: 1, ears: 'flat', hack: 1, fn: hind(t, 0), ff: hind(t, 0.11), anT: fore(t, 0), afT: fore(t, 0.11), hn: 'plant', hf: 'plant',
    tl: [tr(t, [[0, 204], [0.3, 164], [0.55, 178], [0.8, 212]]), tr(t, [[0, -9], [0.4, 9], [0.8, -11]])] })) };
  const air = (t) => { const a = run.frames.map((f) => f.p); return a; };
  // ---- the spring
  const coil = { hip: [-7, 16], lean: 58, curl: 32, nk: 84, head: 'level', jaw: 1, ears: 'flat', hack: 2, anT: [22, 0.6, 1], afT: [27, 0.6, 1], hn: 'plant', hf: 'plant', fn: [1, 0, -8], ff: [-4, 0, -8], tl: [214, 9] };
  const fly = { hip: [-4, 33], lean: 66, curl: 6, nk: 78, head: 'level', jaw: 1, ears: 'flat', hack: 1.4, an: [118, -12], af: [102, -6], hn: 'splay', hf: 'splay', fn: [-25, 16, 84], ff: [-30, 13, 88], tl: [176, -4] };
  // ---- the rake (see the top of the file). The tell is held 17 ticks; the blow lands on the smear and the held reach.
  const cock = { hip: [-6, H - 8], lean: -2, curl: 14, nk: 60, head: 'down', jaw: 1, ears: 'flat', hack: 2, an: [-74, -62], hn: 'splay', af: [58, 34], hf: 'splay', fn: [7, 0, 0], ff: [-3, 0, 0], tl: [208, 8] };
  const reach = { hip: [8, H - 6], lean: 44, curl: 14, nk: 6, head: 'level', jaw: 1, ears: 'flat', hack: 1.6, an: [66, 6], hn: 'splay', af: [-40, 50], hf: 'hang', fn: [16, 0, 0], ff: [-10, 0, 26], tl: [172, -6] };
  const rake = { hit: [3, 4], box: o.rakeBox, frames: [
    fr(5, { hip: [-3, H - 3.5], lean: 12, curl: 24, nk: 64, jaw: 1, ears: 'back', hack: 1.2, an: [-40, -50], hn: 'splay', af: [48, 32], fn: [6, 0, 0], ff: [-4, 0, 0], tl: [170, 8] }),
    fr(11, cock),
    fr(6, { ...cock, hip: [-7, H - 9], lean: -5, an: [-80, -64], tl: [218, 9] }),
    fr(3, { ...reach, hip: [3, H - 5], lean: 26, curl: 8, nk: 10, an: [92, 4], sm: { c: [9, H + 8], r: 35, a: [190, 356], ky: 0.36, w: 5 }, tl: [196, 0] }),
    fr(8, reach),
    fr(10, { hip: [7, H - 6], lean: 46, curl: 22, nk: 60, jaw: 1, ears: 'back', hack: 1, an: [38, 16], hn: 'splay', af: [-20, 40], fn: [15, 0, 0], ff: [-8, 0, 14], tl: [150, 2] }),
    fr(8, { hip: [3, H - 2], lean: 30, fn: [9, 0, 0], ff: [-6, 0, 0], tl: [118, 10] }),
  ] };
  // ---- the bite, his second blow: he drops low on his hands with his rump up and his jaws shut (the tell, held 14),
  // goes in along the ground in one smear with the jaws wide, and they shut at the end of the lunge (held)
  const low = { hip: [-9, H - 13], lean: 66, curl: 22, nk: 92, head: 'level', jaw: 0, ears: 'flat', hack: 2, anT: [15, 0.6, 1], afT: [21, 0.6, 1], hn: 'plant', hf: 'plant', fn: [3, 0, 0], ff: [-6, 0, 0], tl: [222, 7] };
  const snap = { hip: [17, H - 11], lean: 78, curl: 2, nk: 84, hx: 3, head: 'level', jaw: 0, ears: 'flat', hack: 1.4, an: [-72, 26], af: [-56, 30], hn: 'splay', hf: 'splay', fn: [-12, 0, 40], ff: [-23, 0, 56], tl: [178, -5] };
  const bite = { hit: [2, 3], box: o.biteBox, frames: [
    fr(6, { hip: [-5, H - 8], lean: 46, curl: 28, nk: 78, jaw: 0, ears: 'back', hack: 1.2, an: [30, 30], af: [46, 30], tl: [170, 8] }),
    fr(14, low),
    fr(3, { ...snap, hip: [9, H - 12], lean: 74, curl: 6, nk: 78, hx: 0, jaw: 1, an: [-40, 40], af: [-20, 44], fn: [-4, 0, 22], ff: [-14, 0, 40], sm: { c: [14, H + 1], r: 32, a: [184, 352], ky: 0.1, w: 4 } }),
    fr(7, snap),
    fr(10, { hip: [8, H - 10], lean: 62, curl: 16, nk: 76, jaw: 1, ears: 'back', hack: 1, an: [10, 30], af: [30, 34], fn: [10, 0, 0], ff: [-9, 0, 14], tl: [150, 2] }),
    fr(8, { hip: [2, H - 3], lean: 30, fn: [8, 0, 0], ff: [-7, 0, 0], tl: [116, 8] }),
  ] };
  // ---- the howl: the chest fills, the head goes back in three drawn frames, the throat works, held
  const hA = { hip: [-1, H + 3.5], lean: -6, curl: -6, nk: -14, head: 'howl', jaw: 1, ears: 'flat', br: 1, hack: 2, an: [-40, 34], af: [26, 50], hn: 'splay', hf: 'splay', fn: [4, 0, 0], ff: [-6, 0, 0], tl: [150, -8] };
  const hB = { ...hA, hip: [-1, H + 3], br: 0.4, hx: 0, hy: -1, an: [-44, 30], af: [22, 54], tl: [156, -10] };
  const howl = { hit: 3, frames: [
    fr(6, { hip: [0, H - 2.5], lean: 26, curl: 26, nk: 66, jaw: 0, ears: 'back', br: 0.6, an: [0, 36], af: [24, 36], hack: 1, tl: [120, 6] }),
    fr(6, { hip: [0, H + 1], lean: 10, curl: 12, nk: 36, head: 'up', jaw: 0, ears: 'back', br: 1, an: [-14, 36], af: [16, 40], hack: 1.6, tl: [132, 0] }),
    fr(6, { ...hA, hip: [-1, H + 2.5], lean: -2, curl: 0, nk: 4, jaw: 0, br: 1, an: [-28, 34], af: [22, 44] }),
    fr(10, hA), fr(10, hB), fr(10, hA), fr(10, hB),
    fr(10, { hip: [0, H], lean: 14, curl: 14, nk: 44, head: 'up', jaw: 1, ears: 'back', hack: 1, an: [-4, 32], af: [14, 34], tl: [128, 4] }),
  ] };
  const lie = { hip: [-10, 6.6], lean: 87, curl: 3, nk: 100, head: 'level', hy: -2, jaw: 1, ears: 'flat', hack: 0, anT: [26, 1, 1], afT: [22, 3, 1], hn: 'plant', hf: 'hang', fn: [-34, 1.4, 86], ff: [-38, 3, 82], tl: [176, 2] };
  // ---- the whelp's own: it has not stood up yet, so it waits, flinches, yips and dies on four feet
  if (o.quad) {
    const four = { hip: [-11, 27.5], lean: 90, curl: 8, nk: 56, head: 'level', jaw: 0, ears: 'fwd', hack: 1, anT: [15, 0.6, 1], afT: [20, 0.6, 1], hn: 'plant', hf: 'plant', fn: [-8, 0, 0], ff: [-14, 0, 0], tl: [152, -3, 2] };
    const sit = { ...four, hip: [-9, 15], lean: 44, curl: 8, nk: 4, head: 'up', jaw: 1, ears: 'back', anT: [8, 0.6, 1], afT: [12, 0.6, 1], fn: [-3, 0, 0], ff: [-8, 0, 0], tl: [176, 4, 0] };
    const flat = { ...lie, hip: [-12, 6.4], anT: [22, 1, 1], afT: [18, 2.6, 1], fn: [-32, 1.4, 86], ff: [-36, 3, 82] };
    const q = {
      idle: { loop: true, frames: [fr(12, four), fr(10, { ...four, hip: [-11, 27], br: 0.6, tl: [150, -3, 2.6] }), fr(12, { ...four, hip: [-11, 26.7], br: 1, jaw: 1, ears: 'back', nk: 60, tl: [146, -2, 3] }), fr(10, { ...four, hip: [-11, 27.1], br: 0.5, jaw: 1, tl: [149, -3, 2.4] })] },
      move: run, run,
      // the snap, low and fast: flat on its hocks, muzzle down (held), the jaws open, in along the ground, shut
      attack: { hit: [2, 3], box: o.rakeBox, frames: [fr(8, low), fr(4, { ...low, hip: [-10, H - 14], jaw: 1, nk: 96 }), fr(3, bite.frames[2].p), fr(5, snap), fr(8, { ...four, hip: [-4, 24], jaw: 1, ears: 'back' })] },
      howl: { hit: 3, frames: [fr(6, { ...four, hip: [-10, 21], lean: 70 }), fr(6, { ...sit, nk: 30, jaw: 0, hip: [-9, 17], lean: 54 }), fr(6, { ...sit, jaw: 0 }), fr(10, sit), fr(10, { ...sit, hy: -1, br: 1, tl: [180, 4, 0] }), fr(10, sit), fr(10, { ...sit, hy: -1, br: 1, tl: [180, 4, 0] }), fr(10, { ...four, hip: [-10, 22], lean: 74, jaw: 1 })] },
      hurt: { frames: [fr(3, { ...four, hip: [-14, 24], lean: 76, curl: -4, nk: 20, head: 'up', jaw: 1, ears: 'flat', hack: 2, anT: [10, 5, 1], afT: [15, 3, 1], hn: 'splay', hf: 'splay', tl: [110, -6, 0] }), fr(8, { ...four, hip: [-13, 23], lean: 84, nk: 50, jaw: 1, ears: 'flat', tl: [120, 0, 0] }), fr(5, four)] },
      death: { frames: [fr(5, { ...four, hip: [-14, 26], lean: 70, curl: -6, nk: 10, head: 'up', jaw: 1, ears: 'flat', hack: 2, anT: [8, 8, 1], afT: [13, 6, 1], hn: 'splay', hf: 'splay', tl: [110, -6, 0] }), fr(7, { ...four, hip: [-12, 17], lean: 86, nk: 76, jaw: 1, ears: 'flat', tl: [150, 2, 0] }), fr(6, { ...flat, hip: [-12, 9] }), fr(30, flat), ...fade(fr(5, flat))] },
    };
    return { ...q, crouch: { frames: [fr(6, { ...coil, hip: [-4, 21], lean: 52, curl: 28, tl: [180, 6] }), fr(10, coil)] }, air: { loop: true, hit: [0, 1], box: o.airBox, frames: [fr(5, fly), fr(5, { ...fly, an: [124, -16], af: [108, -10], fn: [-26, 17, 88], tl: [180, -6] })] },
      land: { frames: [fr(4, { ...coil, hip: [-3, 17], lean: 70, curl: 24, jaw: 0, tl: [150, -4] }), fr(8, { ...coil, hip: [-5, 19], lean: 56, hack: 1, tl: [190, 6] }), fr(6, four)] } };
  }
  return {
    idle: { loop: true, frames: [fr(14, {}), fr(10, { hip: [0, H - 0.5], br: 0.5, tl: [101, 6, 5], an: [-3, 30], hy: -0.5 }), fr(14, { hip: [0, H - 0.9], br: 1, ears: 'back', tl: [103, 6, 5.4], an: [-2, 29], af: [33, 29], hy: -1 }), fr(10, { hip: [0, H - 0.5], br: 0.5, tl: [102, 6, 5.2], hy: -0.5 })] },
    move: walk, run, attack: rake, ...(o.biteBox ? { bite } : {}), howl,
    crouch: { frames: [fr(6, { ...coil, hip: [-4, 21], lean: 52, curl: 28, tl: [180, 6] }), fr(10, coil)] },
    air: { loop: true, hit: [0, 1], box: o.airBox, frames: [fr(5, fly), fr(5, { ...fly, an: [124, -16], af: [108, -10], fn: [-26, 17, 88], tl: [180, -6] })] },
    land: { frames: [fr(4, { ...coil, hip: [-3, 17], lean: 70, curl: 24, jaw: 0, tl: [150, -4] }), fr(8, { ...coil, hip: [-5, 19], lean: 56, hack: 1, tl: [190, 6] }), fr(6, { hip: [-1, H - 3], lean: 30, tl: [140, 8] })] },
    hurt: { frames: [fr(3, { hip: [-3, H + 1], lean: -4, curl: 6, nk: 20, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [70, 50], af: [50, 60], hn: 'splay', hf: 'splay', fn: [3, 0, 0], ff: [-9, 0, 0], tl: [100, -8] }), fr(8, { hip: [-4, H - 1], lean: 8, curl: 14, nk: 44, jaw: 1, ears: 'flat', hack: 1.4, an: [36, 44], af: [30, 44], ff: [-9, 0, 0], tl: [112, 0] }), fr(5, { hip: [-2, H], lean: 16 })] },
    death: { frames: [
      fr(5, { hip: [-3, H + 1], lean: -10, curl: 0, nk: 10, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [100, 40], af: [80, 50], hn: 'splay', hf: 'splay', ff: [-9, 0, 0], tl: [100, -8] }),
      fr(7, { hip: [-5, H * 0.66], lean: 24, curl: 22, nk: 70, jaw: 1, ears: 'flat', an: [30, 30], af: [40, 30], fn: [6, 0, 0], ff: [-6, 0, 0], tl: [140, 4] }),
      fr(6, { hip: [-8, H * 0.4], lean: 60, curl: 16, nk: 90, jaw: 1, ears: 'flat', anT: [20, 0.6, 1], afT: [16, 2, 1], hn: 'plant', fn: [-12, 0, 30], ff: [-18, 1, 50], tl: [160, 2] }),
      fr(30, lie), ...fade(fr(5, lie))] },
    ...(o.extra ? o.extra(H) : {}),
  };
}

const BASE = { hip: [0, 37], lean: 14, curl: 28, nk: 62, head: 'level', jaw: 1, ears: 'fwd', an: [-4, 30], af: [32, 30], hn: 'hang', hf: 'hang', fn: [7, 0, 0], ff: [-8, 0, 0], tl: [100, 6, 5], hack: 0.6, br: 0 };
const BASE_OLD = { ...BASE, lean: 8, curl: 26, nk: 54, an: [-8, 26], af: [26, 36] };   // he stands taller
const PUP_BASE = { ...BASE, hip: [-11, 27.5], lean: 90, curl: 8, nk: 56, jaw: 0, hack: 1, anT: [15, 0.6, 1], afT: [20, 0.6, 1], hn: 'plant', hf: 'plant', fn: [-8, 0, 0], ff: [-14, 0, 0], tl: [152, -3, 2] };
const SMALL = { hang: { r: ['.Hh.c', 'HhhcC', 'hPd..', '.d.cC'], d: ['.Hhd', 'HhPd', 'hhdd', 'c.c.', 'C.C.'], dr: ['.Hh..', 'Hhhc.', 'hPd.C', '.dc..', '..C..'] }, plant: { r: ['..Hhh..', '.Hhhhhc', '.PPP.PC'] } }; SMALL.splay = SMALL.hang;
const PUP = kind('wh', BE.bear, { z: 0.62, si: 3, RAG: null, heads: WHELP, hackle: 0.5, lw: 0.92, aw: 0.86, waist: 8, neckW: 11.5, tailK: 0.95, handK: 0.6, hands: SMALL,
  L: { ...LEN, lumbar: 11, chest: 13, ua: 14, fa: 14, th: 12, sh: 12.5, mt: 9, neck: 6 }, wide: 0.88,
  feet: { flat: ['.Hh....', 'Hhhhhh.', 'hhdhhdc', 'PPPdPPC'], hang: ['Hh.', 'hh.', 'hd.', 'c.c'], diag: ['Hh...', 'hhhh.', '.dhhc', '..dC.'], reach: ['....cC', '.Hhhh.', 'hhhd..', 'dd....'] }, footAt: { flat: [2, 4], hang: [1, 1], diag: [1, 1], reach: [1, 3] } });
const draw = (K) => (k, p) => wolfman(k, K, p);
const GREY = kind('ly', BE.wolf);
const OLD = kind('mh', BE.hound, { z: 1.2, si: 2, wide: 1.1, aw: 1.08, neckW: 14.5, tailK: 1.12, tlAdd: [34, -4, -3], MN: BE.wolf, mi: 5, RAG: [Z.rag[0], Z.rag[0], Z.rag[1], Z.rag[2], Z.rag[3]], cuff: ENV.iron, earN: TORN, head: { eye: ENV.moon[2], glint: ENV.moon[3], lift: 1 },
  headOver: (k, g, p, at, pitch) => { for (const q of SCAR[pitch] || SCAR.level) k.px(at(q), BE.pink[3]); } });
export const KINDS = {
  lycan: { name: 'Gallowswood Lycan', cell: [224, 176, 96, 152], base: BASE, draw: draw(GREY), anims: () => anims({ base: BASE, walk: 0.417, run: 2.6, rakeBox: [6, -66, 42, 63], biteBox: [18, -42, 48, 30], airBox: [-3, -54, 45, 45] }) },
  // the old one, black, half again the lycan's weight and a head taller: a silver mane, a torn ear, a scar across an
  // eye gone moon-pale, the manacle they once held him by still on his wrist. His howl brings the wolves.
  moonhowler: { name: 'Moonhowler', cell: [272, 224, 120, 196], base: BASE_OLD, draw: draw(OLD), anims: () => anims({ base: BASE_OLD, z: 1.2, walk: 0.542, run: 2.8, rakeBox: [7, -80, 51, 76], airBox: [-4, -66, 55, 55] }) },
  // a young wolf-thing that has not stood up yet: lean, leggy, all ears and paws, the tail carried low, its hackles up
  lycanwhelp: { name: 'Lycan Whelp', cell: [160, 112, 72, 96], base: PUP_BASE, draw: draw(PUP), anims: () => anims({ base: PUP_BASE, quad: true, z: 0.62, nr: 6, walk: 0.3, run: 2.2, rakeBox: [8, -24, 30, 24], biteBox: [8, -24, 30, 24], airBox: [-1, -26, 22, 22] }) },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
