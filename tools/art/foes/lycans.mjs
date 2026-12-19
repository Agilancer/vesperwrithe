// The lycans of the Gallowswood (atlas foe_lycans): men who go on four feet when the moon is up. Nothing
// is left of the man: fur from the loins to the hock. They prowl upright, hunched, jaws open, and drop on to their hands to gallop; they sink
// back on their haunches with one claw drawn behind the shoulder and rake it across him; they crouch and spring; they
// throw their heads back to howl. The Moonhowler is the old one who waits at the ford, maned and scarred, a broken
// manacle still on his wrist; the whelp is a young wolf-thing that has not stood up yet.
// Drawn on the werewolf's own body (_lycan_rig.mjs) with the heads of _lycan_heads.mjs.
import { fr, cycle, bakeFamily, S, Cc, VOID, clamp, lerp, hash } from './_elements.mjs';
import { wolfman, LEN, PUPHANDS, PUPFEET, PUPFOOTAT } from './_lycan_rig.mjs';
import { headPal, WHELP, BIG, BIGEARS, EARS } from './_lycan_heads.mjs';
import { FOES_BEASTS as BE, ZOMBIE as Z, ENV } from '../palette.mjs';

const dark = (R) => R.map((_, i) => R[Math.max(0, i - 1)]);
const kind = (id, R, o = {}) => { const hp = { nose: VOID, eye: Z.eye, glint: Z.eyeGlow, tooth: Z.bone, maw: Z.rot, lift: 1, ...(o.head || {}) };
  return { id, z: 1, L: LEN, R, si: R.length - 4, CLAW: Z.bone, pal: headPal(R, hp), palF: headPal(dark(R), hp), ...o }; };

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
    const bob = o.old ? 3 : 2.2; return fr(d, { hip: [1, H - bob + Math.abs(S(t)) * bob], lean: base.lean + 4 + 2 * S(t * 2), fn: wfoot(t, 1), ff: wfoot(t + 0.5, -1), an: [6 - 24 * Cc(t), 30 + 8 * Cc(t)], af: [28 + 24 * Cc(t), 30 - 8 * Cc(t)], tl: [104 + (o.old ? 13 : 8) * S(t - 0.2), 6 + 2 * S(t - 0.35), 5], hy: (o.old ? 1.6 : 0.8) * Cc(t * 2 - 0.3), ch: 18 * S(t - 0.3), sw: 0.8 * S(t - 0.25), jaw: 1, hack: 0.4 }); }) };
  // ---- the gallop, on all fours: the hind feet land together under the belly and drive, the body stretches into a
  // flight with the hands reaching, the hands land and pull the ground back under the chest, the back bunches and the
  // hind feet swing through under it. Hands and feet on the ground go back at the kind's speed.
  const NR = o.nr ?? 8, RD = 3, D = (o.run * NR * RD) / z;
  const hind = (t, lag) => { t = (((t - lag) % 1) + 1) % 1; const x0 = 2, x1 = x0 - 0.28 * D; if (t < 0.28) return [x0 - t * D, 0, t > 0.16 ? (t - 0.16) * 330 : 0]; return tr(t, [[0.28, [x1, 0, 40]], [0.42, [x1 - 13, 11, 86]], [0.6, [x1 - 9, 17, 80]], [0.8, [x0 - 12, 13, 30]], [0.93, [x0 + 2, 5, -30]], [1, [x0, 0, 0]]]); };
  const fore = (t, lag) => { t = (((t - lag) % 1) + 1) % 1; const x0 = 29, x1 = x0 - 0.28 * D; if (t >= 0.5 && t < 0.78) return [x0 - (t - 0.5) * D, 0.6, 1]; return tr(t, [[0.78, [x1, 0.6, 1]], [0.9, [x1 - 5, 8, 1]], [0.06, [x1 - 1, 13, 1]], [0.24, [x0 + 2, 15, 1]], [0.4, [x0 + 9, 9, 1]], [0.5, [x0, 0.6, 1]]]); };
  const run = { loop: true, speed: o.run, frames: cycle(NR, RD, (t) => ({
    hip: [-14 + 2 * S(t - 0.3), tr(t, [[0, 27], [0.2, 30], [0.4, 34], [0.6, 32], [0.8, 29], [0.92, 27.5]])], lean: tr(t, [[0, 68], [0.25, 88], [0.42, 99], [0.62, 102], [0.85, 74]]), curl: tr(t, [[0, 40], [0.25, 8], [0.42, -8], [0.62, 2], [0.85, 42]]),
    nk: tr(t, [[0, 64], [0.42, 92], [0.62, 84], [0.85, 60]]), head: 'level', jaw: 1, ears: 'flat', hack: 1, nt: 1, ch: 42 + 14 * S(t - 0.2), fn: hind(t, 0), ff: hind(t, 0.11), anT: fore(t, 0), afT: fore(t, 0.11), hn: 'plant', hf: 'plant',
    tl: [tr(t, [[0, 204], [0.3, 164], [0.55, 178], [0.8, 212]]), tr(t, [[0, -9], [0.4, 9], [0.8, -11]])] })) };
  const air = (t) => { const a = run.frames.map((f) => f.p); return a; };
  // ---- the spring
  const coil = { hip: [-7, 16], lean: 58, curl: 32, nk: 84, head: 'level', jaw: 1, ears: 'flat', hack: 2, anT: [22, 0.6, 1], afT: [27, 0.6, 1], hn: 'plant', hf: 'plant', fn: [1, 0, -8], ff: [-4, 0, -8], tl: [214, 9] };
  const fly = { anT: undefined, afT: undefined, hip: [-4, 33], lean: 66, curl: 6, nk: 78, head: 'level', jaw: 1, ears: 'flat', hack: 1.4, an: [72, 34], af: [54, 42], hn: 'splay', hf: 'splay', fn: [-25, 16, 84], ff: [-30, 13, 88], tl: [176, -4] };
  // ---- the rake (see the top of the file). The tell is held 17 ticks; the blow lands on the smear and the held reach.
  const cock = { hip: [-6, H - 8], lean: -2, curl: 14, nk: 60, head: 'down', jaw: 1, ears: 'flat', hack: 2, an: [-74, -62], hn: 'splay', af: [58, 34], hf: 'splay', fn: [7, 0, 0], ff: [-3, 0, 0], tl: [208, 8] };
  const reach = { hip: [8, H - 6], lean: 44, curl: 14, nk: 6, head: 'level', jaw: 1, ears: 'flat', hack: 1.6, an: [66, 6], hn: 'splay', af: [-40, 50], hf: 'hang', fn: [16, 0, 0], ff: [-10, 0, 26], tl: [172, -6] };
  const rake = { hit: [3, 4], box: o.rakeBox, frames: [
    fr(5, { hip: [-3, H - 3.5], lean: 12, curl: 24, nk: 64, jaw: 1, ears: 'back', hack: 1.2, an: [-40, -50], hn: 'splay', af: [48, 32], fn: [6, 0, 0], ff: [-4, 0, 0], tl: [170, 8] }),
    fr(11, cock),
    fr(6, { ...cock, hip: [-7, H - 9], lean: -5, an: [-80, -64], tl: [218, 9], gl: 'n' }),
    fr(3, { ...cock, hip: [2, H - 6], lean: 14, curl: 14, nk: 34, an: [68, 8], af: [-6, 52], hf: 'hang', fn: [12, 0, 0], ff: [-7, 0, 12], sm: { c: [8, H + 3], r: 36, a: [176, 372], ky: 0.34, w: 5 }, tl: [196, 0], ch: -50 }),   // the head and chest he had in the tell: only the arm and its arc go
    fr(8, reach),
    fr(10, { hip: [7, H - 6], lean: 46, curl: 22, nk: 60, jaw: 1, ears: 'back', hack: 1, an: [38, 16], hn: 'splay', af: [-20, 40], fn: [15, 0, 0], ff: [-8, 0, 14], tl: [150, 2] }),
    fr(8, { hip: [3, H - 2], lean: 30, fn: [9, 0, 0], ff: [-6, 0, 0], tl: [118, 10] }),
  ] };
  // ---- the bite, his second blow: he stays upright, draws his head right back with the jaws wide and his arms pulled in
  // (the tell, held 14: nothing like the rake's, nor the spring's crouch),
  // goes in along the ground in one smear with the jaws wide, and they shut at the end of the lunge (held)
  const drawn = { hip: [-6, H - 7], lean: 4, curl: 18, nk: 24, hx: -3, hy: -1, head: 'level', jaw: 1, ears: 'flat', hack: 2, an: [-16, 122], af: [6, 112], hn: 'splay', hf: 'splay', fn: [8, 0, 0], ff: [-6, 0, 0], tl: [132, 4, 2] };   // sunk on bent legs, the head drawn back into the shoulders and level, the jaws wide, the elbows at the ribs
  const low = { hip: [-9, H - 13], lean: 66, curl: 22, nk: 92, head: 'level', jaw: 0, ears: 'flat', hack: 2, anT: [15, 0.6, 1], afT: [21, 0.6, 1], hn: 'plant', hf: 'plant', fn: [3, 0, 0], ff: [-6, 0, 0], tl: [222, 7] };
  const snap = { anT: undefined, afT: undefined, hip: [17, H - 11], lean: 78, curl: 2, nk: 84, hx: 3, head: 'level', jaw: 0, ears: 'flat', hack: 1.4, an: [-72, 26], af: [-56, 30], hn: 'splay', hf: 'splay', fn: [-12, 0, 40], ff: [-23, 0, 56], tl: [178, -5] };
  const bite = { hit: [2, 3], box: o.biteBox, frames: [
    fr(6, { hip: [-2, H - 2], lean: 8, curl: 20, nk: 30, jaw: 1, ears: 'back', hack: 1.2, an: [10, 70], af: [30, 70], tl: [120, 6, 3] }),
    fr(14, { ...drawn, gl: 'e' }),
    fr(3, { ...snap, hip: [9, H - 12], lean: 74, curl: 6, nk: 78, hx: 0, jaw: 1, an: [-40, 40], af: [-20, 44], fn: [-4, 0, 22], ff: [-14, 0, 40], sm: { c: [38, 25], r: 16, a: [200, 352], ky: 0.25, w: 4 } }),
    fr(7, snap),
    fr(10, { hip: [8, H - 10], lean: 62, curl: 16, nk: 76, jaw: 1, ears: 'back', hack: 1, an: [10, 30], af: [30, 34], fn: [10, 0, 0], ff: [-9, 0, 14], tl: [150, 2] }),
    fr(8, { hip: [2, H - 3], lean: 30, fn: [8, 0, 0], ff: [-7, 0, 0], tl: [116, 8] }),
  ] };
  // ---- the howl: the chest fills, the head goes back in three drawn frames, the throat works, held
  const hA = { hip: [-1, H + 1.5], lean: -9, curl: -10, nk: -16, head: 'howl', jaw: 1, ears: 'flat', br: 1, hack: 2, an: [-52, 4], af: [-14, 26], hn: 'splay', hf: 'splay', fn: [10, 0, 0], ff: [-10, 0, 0], tl: [150, -8] };
  const hB = { ...hA, py: 1, br: 0.3, hy: -1, hack: 2.6, an: [-58, 10], af: [-20, 32], hn: 'hang', tl: [162, -13] };
  const howl = { hit: 3, frames: [
    fr(6, { hip: [0, H - 2.5], lean: 26, curl: 26, nk: 66, jaw: 0, ears: 'back', br: 0.6, an: [0, 36], af: [24, 36], hack: 1, tl: [120, 6] }),
    fr(6, { hip: [0, H + 1], lean: 10, curl: 12, nk: 36, head: 'up', jaw: 0, ears: 'back', br: 1, an: [-14, 36], af: [16, 40], hack: 1.6, tl: [132, 0] }),
    fr(6, { ...hA, hip: [-1, H + 1], lean: -2, curl: 0, nk: 4, jaw: 0, br: 1, an: [-30, 24], af: [6, 36] }),
    fr(10, hA), fr(10, hB), fr(10, hA), fr(10, hB),
    fr(10, { hip: [0, H], lean: 14, curl: 14, nk: 44, head: 'up', jaw: 1, ears: 'back', hack: 1, an: [-4, 32], af: [14, 34], tl: [128, 4] }),
  ] };
  const lie = { hip: [-10, 6.6], lean: 87, curl: 3, nk: 100, head: 'level', hy: -2, jaw: 1, ears: 'flat', hack: 0, anT: [26, 1, 1], afT: [22, 3, 1], hn: 'plant', hf: 'hang', fn: [-34, 1.4, 86], ff: [-38, 3, 82], tl: [176, 2] };
  // ---- the Moonhowler's own blow: both fists hauled up over his head and back, his chest bared (the tell, held 18);
  // one smear down; the fists in the ground at the end of it, held; he drags himself up off them
  const up = { hip: [-3, H - 3], lean: -8, curl: -8, nk: 34, head: 'down', jaw: 1, ears: 'flat', hack: 2, an: [190, 22], af: [164, 34], hn: 'splay', hf: 'splay', fn: [8, 0, 0], ff: [-7, 0, 0], tl: [150, 4], ch: -24 };
  const slam = { hip: [8, H - 14], lean: 58, curl: 26, nk: 74, head: 'level', jaw: 1, ears: 'flat', hack: 1.4, anT: [31, 0.6, 1], afT: [37, 0.6, 1], hn: 'plant', hf: 'plant', fn: [14, 0, 0], ff: [-10, 0, 22], tl: [204, -4], ch: 44 };
  const smash = { hit: [3, 4], box: o.rakeBox, frames: [
    fr(5, { hip: [-1, H - 2], lean: 4, curl: 8, nk: 40, jaw: 1, ears: 'back', hack: 1.2, an: [118, 44], af: [108, 44], hn: 'splay', hf: 'splay', tl: [130, 6], ch: 20 }),
    fr(12, up), fr(6, { ...up, hip: [-4, H - 2], lean: -13, an: [196, 24], af: [170, 36], ch: -34, tl: [158, 5], gl: 'b' }),
    fr(3, { ...up, hip: [4, H - 7], lean: 30, curl: 18, nk: 56, an: [84, 2], af: [76, 2], fn: [12, 0, 0], ff: [-8, 0, 12], sm: { c: [11, H + 9], r: 37, a: [246, 398], ky: 1, w: 6 }, tl: [190, 0], ch: 150 }),
    fr(8, { ...slam, ch: -34, dust: 1 }),
    fr(10, { hip: [6, H - 9], lean: 44, curl: 22, nk: 64, jaw: 1, ears: 'back', hack: 1, an: [44, 20], af: [54, 20], fn: [13, 0, 0], ff: [-9, 0, 10], tl: [160, 2], ch: 0 }),
    fr(8, { hip: [2, H - 2], lean: 20, ch: -8 }),
  ] };
  // his howl: feet planted wide, the arms thrown wide and back, the chest out, the mane on end, the head right back, held
  const oA = { hip: [0, H - 1], lean: -13, curl: -12, nk: -20, head: 'howl', jaw: 1, ears: 'flat', br: 1, hack: 2.6, an: [-62, -16], af: [-36, -12], hn: 'splay', hf: 'splay', fn: [12, 0, 0], ff: [-13, 0, 0], tl: [138, -4], ch: 12 };
  const oB = { ...oA, py: 1, br: 0.3, hy: -1, hack: 3.2, an: [-68, -10], af: [-42, -6], hn: 'hang', tl: [150, -9], ch: -10 };
  const howlO = { hit: 3, frames: [
    fr(6, { hip: [0, H - 5], lean: 30, curl: 30, nk: 70, jaw: 0, ears: 'back', br: 0.6, an: [26, 70], af: [44, 70], hack: 1, fn: [10, 0, 0], ff: [-11, 0, 0], tl: [116, 6, 3], ch: 20 }),
    fr(6, { ...oA, hip: [0, H - 2], lean: 6, curl: 4, nk: 30, head: 'up', jaw: 0, br: 1, an: [-20, 30], af: [0, 34], hack: 1.8 }),
    fr(6, { ...oA, lean: -6, curl: -6, nk: -4, an: [-46, 0], af: [-24, 4] }),
    fr(10, oA), fr(10, oB), fr(10, oA), fr(10, oB),
    fr(10, { hip: [0, H - 2], lean: 12, curl: 14, nk: 44, head: 'up', jaw: 1, ears: 'back', hack: 1.2, an: [-10, 30], af: [14, 34], fn: [10, 0, 0], ff: [-11, 0, 0], tl: [124, 4] }),
  ] };
  // ---- the whelp's own: it has not stood up yet, so it waits, flinches, yips and dies on four feet
  if (o.quad) {
    const four = { hip: [-6, 27], lean: 54, curl: 26, nk: 64, head: 'level', jaw: 0, ears: 'fwd', hack: 1, anT: [15, 0.6, 1], afT: [20, 0.6, 1], hn: 'plant', hf: 'plant', fn: [-1, 0, 0], ff: [-8, 0, 0], tl: [116, 7, 3] };
    // the lope: half up, on its knuckles, a hand and the foot across from it together; what is on the ground goes back at its speed
    const LD = (o.run * 24) / z, hnd = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.3 ? [26 - ph * LD, 0.6, 1] : tr(ph, [[0.3, [26 - 0.3 * LD, 0.6, 1]], [0.55, [6, 9, 1]], [0.85, [24, 8, 1]], [1, [26, 0.6, 1]]]); };
    const fot = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.3 ? [6 - ph * LD, 0, ph > 0.18 ? (ph - 0.18) * 250 : 0] : tr(ph, [[0.3, [6 - 0.3 * LD, 0, 30]], [0.5, [-20, 9, 70]], [0.8, [-2, 8, 0]], [1, [6, 0, 0]]]); };
    const lope = { loop: true, speed: o.run, frames: cycle(6, 4, (t) => ({ ...four, hip: [-6, 27.5 + 2.2 * Math.abs(S(t))], lean: 56 + 5 * S(t * 2), curl: 24, nk: 66, jaw: 1, ears: 'back', anT: hnd(t), afT: hnd(t + 0.5), fn: fot(t + 0.5), ff: fot(t), tl: [122 + 10 * S(t * 2 - 0.2), 7, 3], sw: S(t * 2 - 0.2) })) };
    const sit = { ...four, hip: [-9, 15], lean: 40, curl: 8, nk: 4, head: 'howl', jaw: 1, ears: 'back', anT: [8, 0.6, 1], afT: [12, 0.6, 1], fn: [-3, 0, 0], ff: [-8, 0, 0], tl: [128, 16, 6] };   // sat back, the tail curled down and round
    const flat = { ...lie, hip: [-12, 6.4], anT: [22, 1, 1], afT: [18, 2.6, 1], fn: [-32, 1.4, 86], ff: [-36, 3, 82] };
    const q = {
      idle: { loop: true, frames: [fr(12, four), fr(10, { ...four, hip: [-6, 26.6], br: 0.6, tl: [117, 7, 3.2] }), fr(12, { ...four, hip: [-6, 26.3], br: 1, jaw: 1, ears: 'back', nk: 68, tl: [119, 7, 3.4] }), fr(10, { ...four, hip: [-6, 26.7], br: 0.5, jaw: 1, tl: [117, 7, 3.1] })] },
      move: lope, run,
      // the snap, low and fast: flat on its hocks, muzzle down (held), the jaws open, in along the ground, shut
      attack: { hit: [2, 3], box: o.rakeBox, frames: [fr(8, low), fr(4, { ...low, hip: [-10, H - 14], jaw: 1, nk: 96 }), fr(3, { ...bite.frames[2].p, sm: { c: [30, 20], r: 11, a: [200, 352], ky: 0.3, w: 3.4 } }), fr(5, snap), fr(8, { ...four, hip: [-4, 24], jaw: 1, ears: 'back' })] },
      howl: { hit: 3, frames: [fr(6, { ...four, hip: [-10, 21], lean: 70 }), fr(6, { ...sit, head: 'up', nk: 30, jaw: 0, hip: [-9, 17], lean: 54 }), fr(6, { ...sit, jaw: 0 }), fr(10, sit), fr(10, { ...sit, hy: -1, br: 1, tl: [132, 17, 6] }), fr(10, sit), fr(10, { ...sit, hy: -1, br: 1, tl: [132, 17, 6] }), fr(10, { ...four, hip: [-10, 22], lean: 74, jaw: 1 })] },
      hurt: { frames: [fr(3, { ...four, hip: [-14, 24], lean: 76, curl: -4, nk: 20, head: 'up', jaw: 1, ears: 'flat', hack: 2, anT: [10, 5, 1], afT: [15, 3, 1], hn: 'splay', hf: 'splay', tl: [110, -6, 0] }), fr(8, { ...four, hip: [-13, 20], lean: 66, curl: 10, nk: 14, head: 'up', jaw: 1, ears: 'flat', tl: [78, -8, 0] }), fr(5, four)] },
      death: { frames: [fr(5, { ...four, hip: [-14, 26], lean: 70, curl: -6, nk: 10, head: 'up', jaw: 1, ears: 'flat', hack: 2, anT: [8, 8, 1], afT: [13, 6, 1], hn: 'splay', hf: 'splay', tl: [110, -6, 0] }), fr(7, { ...four, hip: [-12, 17], lean: 86, nk: 76, jaw: 1, ears: 'flat', tl: [150, 2, 0] }), fr(6, { ...flat, hip: [-12, 9] }), fr(30, flat), ...melt(fr(5, flat))] },
    };
    return { ...q, crouch: { frames: [fr(6, { ...coil, hip: [-4, 21], lean: 52, curl: 28, tl: [180, 6] }), fr(10, { ...coil, gl: 'e' })] }, air: { loop: true, hit: [0, 1], box: o.airBox, frames: [fr(5, { ...fly, hip: [-15, 33], an: [48, 44], af: [30, 50] }), fr(5, { ...fly, hip: [-15, 33], an: [56, 38], af: [38, 44], fn: [-26, 17, 88], tl: [180, -6] })] },
      pland: { frames: [fr(4, { ...coil, hip: [-3, 17], lean: 70, curl: 24, jaw: 0, tl: [150, -4] }), fr(8, { ...coil, hip: [-5, 19], lean: 56, hack: 1, tl: [190, 6] }), fr(6, four)] },
      // the traversal hop, on four feet: bunched over its hands, stretched out rising, the forelegs reaching down for the floor
      jump: { frames: [
        fr(6, { ...four, hip: [-6, 20], lean: 62, curl: 30, nk: 72, ears: 'back', hack: 1.4, anT: [15, 0.6, 1], afT: [20, 0.6, 1], fn: [-2, 0, -8], ff: [-8, 0, -8], tl: [150, 6, 3] }),
        fr(6, { ...four, anT: undefined, afT: undefined, hip: [-8, 29], lean: 64, curl: 4, nk: 74, jaw: 1, ears: 'flat', an: [70, 32], af: [52, 42], hn: 'splay', hf: 'splay', fn: [-25, 14, 84], ff: [-29, 11, 88], tl: [178, -4, 0] }),
        fr(6, { ...four, hip: [-7, 29], lean: 44, curl: 30, nk: 58, jaw: 1, ears: 'back', hack: 1.4, anT: [21, 3, 1], afT: [26, 6, 1], hn: 'splay', hf: 'splay', fn: [-8, 10, 44], ff: [-13, 13, 62], tl: [138, 7, 2] })] },
      land: { frames: [fr(4, { ...four, hip: [-5, 20], lean: 66, curl: 32, nk: 72, jaw: 1, ears: 'back', hack: 1.6, anT: [17, 0.6, 1], afT: [22, 0.6, 1], fn: [-1, 0, 0], ff: [-7, 0, 0], tl: [152, 6, 3] }), fr(6, { ...four, hip: [-6, 25], ears: 'back' })] } };
  }
  return {
    // the breath: the root holds its pixel and the trunk its angle (nothing boils); the chest fills, the body lifts one pixel at the top of it, the claws open, the tail swings
    idle: { loop: true, frames: [fr(14, { tl: [96, 5, 4] }), fr(10, { br: 0.5, tl: [100, 7, 6.4], an: [base.an[0] - 3, base.an[1] + 3], hy: -0.5, jaw: 0 }), fr(14, { py: 1, br: 1, ears: 'back', hack: 1, tl: [108, 7, 5], an: [base.an[0] - 6, base.an[1] + 6], af: [base.af[0] - 3, base.af[1] + 3], hn: 'splay', jaw: 0 }), fr(10, { br: 0.5, tl: [106, 4, 3], an: [base.an[0] - 3, base.an[1] + 3], hy: -0.5 })] },
    move: walk, run, attack: o.old ? smash : rake, ...(o.biteBox ? { bite } : {}), howl: o.old ? howlO : howl,
    crouch: { frames: [fr(6, { ...coil, hip: [-4, 21], lean: 52, curl: 28, tl: [180, 6] }), fr(10, { ...coil, gl: 'e' })] },
    air: { loop: true, hit: [0, 1], box: o.airBox, frames: [fr(5, fly), fr(5, { ...fly, an: [80, 28], af: [62, 36], fn: [-26, 17, 88], tl: [180, -6] })] },
    // the pounce's own landing (on all fours, the claws still in the ground: a long recovery, his to punish)
    pland: { frames: [fr(4, { ...coil, hip: [-3, 17], lean: 70, curl: 24, jaw: 0, tl: [150, -4] }), fr(8, { ...coil, hip: [-5, 19], lean: 56, hack: 1, tl: [190, 6] }), fr(6, { hip: [-1, H - 3], lean: 30, tl: [140, 8] })] },
    // the traversal leap (a hop, a ledge, a gap, a drop, a backstep): sunk on the hocks with the arms flung back; rising
    // with the feet tucked up under him and the claws carried forward; falling, the arms up and wide and the long feet
    // reaching down for the floor. The landing: the knees give and a hand goes to the ground, then he comes up
    jump: { frames: [
      fr(6, { hip: [-3, H - 12], lean: 36, curl: 22, nk: 68, head: 'level', jaw: 1, ears: 'back', hack: 1.4, an: [-52, 34], af: [-34, 40], hn: 'hang', hf: 'hang', fn: [9, 0, 0], ff: [-7, 0, 0], tl: [164, 6] }),
      ...(o.old ? [   // the old one's mane would swallow arms thrown up: his are carried out under the chin, the head thrust out ahead
        fr(6, { hip: [0, H + 6], lean: 34, curl: 10, nk: 70, head: 'level', jaw: 1, ears: 'flat', hack: 1.2, an: [28, 44], af: [16, 52], hn: 'splay', hf: 'splay', fn: [14, 24, 64], ff: [-6, 17, 92], tl: [200, -4], armRim: 1 }),
        fr(6, { hip: [0, H + 1], lean: 24, curl: 10, nk: 70, head: 'level', jaw: 1, ears: 'back', hack: 1.4, an: [56, -4], af: [40, 6], hn: 'splay', hf: 'splay', fn: [10, 2, -16], ff: [-6, 6, 14], tl: [136, 10], armRim: 1 })] : [
      fr(6, { hip: [0, H + 6], lean: 30, curl: 12, nk: 62, head: 'level', jaw: 1, ears: 'flat', hack: 1.6, an: [104, 24], af: [84, 34], hn: 'splay', hf: 'splay', fn: [14, 24, 64], ff: [-6, 17, 92], tl: [200, -4] }),
      fr(6, { hip: [0, H + 1], lean: 6, curl: 10, nk: 48, head: 'level', jaw: 1, ears: 'back', hack: 2, an: [146, -34], af: [122, -24], hn: 'splay', hf: 'splay', fn: [10, 2, -16], ff: [-6, 6, 14], tl: [136, 10] })])] },
    land: { frames: [
      fr(4, { hip: [-2, H - 14], lean: 46, curl: 22, nk: 72, head: 'level', jaw: 1, ears: 'flat', hack: 2, anT: [21, 3, 1], afT: [26, 6, 1], hn: 'splay', hf: 'splay', fn: [11, 0, 0], ff: [-8, 0, 0], tl: [190, 4] }),
      fr(6, { hip: [-1, H - 5], lean: 26, curl: 22, nk: 64, jaw: 1, ears: 'back', hack: 1, an: [10, 40], af: [36, 36], fn: [8, 0, 0], ff: [-7, 0, 0], tl: [132, 8] })] },
    ...(o.old ? {} : {
      // the cross-through lunge: flat out along the floor, the near claws thrust out past the muzzle, the far arm and leg
      // streaming behind, the near foot driving; two drawings, the legs changing over
      dash: { loop: true, frames: [
        fr(4, { hip: [2, H - 16], lean: 82, curl: 4, nk: 90, head: 'level', jaw: 1, ears: 'flat', hack: 2, an: [88, -2], af: [-74, 24], hn: 'splay', hf: 'splay', fn: [14, 0, -10], ff: [-26, 7, 76], tl: [186, -3] }),
        fr(4, { hip: [3, H - 14], lean: 80, curl: 6, nk: 90, head: 'level', jaw: 1, ears: 'flat', hack: 2, an: [84, 4], af: [-66, 30], hn: 'splay', hf: 'splay', fn: [2, 9, 60], ff: [-12, 0, 20], tl: [180, -5] })] },
      // the rising claw: sunk under him looking up with the near claws cocked back at the hip (the tell, glinting), then
      // up off both feet with the arm sweeping through in one smear, held at full stretch over his head, and down again
      upclaw: { hit: [1, 2], box: o.upBox, frames: [
        fr(12, { hip: [-2, H - 13], lean: 26, curl: 4, nk: 18, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [-48, -34], af: [28, 46], hn: 'splay', hf: 'hang', fn: [9, 0, 0], ff: [-7, 0, 0], tl: [172, 6], gl: 'n' }),
        fr(3, { hip: [1, H + 2], lean: -2, curl: -4, nk: 10, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [138, -6], af: [-22, 34], hn: 'splay', hf: 'hang', fn: [7, 4, 46], ff: [-8, 2, 60], tl: [124, 4], sm: { c: [6, 64], r: 30, a: [44, -76], ky: 1, w: 5 } }),
        fr(8, { hip: [1, H + 3], lean: -8, curl: -8, nk: 4, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [170, 4], af: [-34, 22], hn: 'splay', hf: 'hang', fn: [5, 5, 48], ff: [-9, 3, 62], tl: [112, 2] }),
        fr(10, { hip: [0, H + 1], lean: 10, curl: 10, nk: 40, head: 'level', jaw: 1, ears: 'back', hack: 1.6, an: [120, 10], af: [60, 30], hn: 'splay', hf: 'splay', fn: [10, 2, -16], ff: [-6, 6, 14], tl: [136, 10] })] } }),
    hurt: { frames: [fr(3, { hip: [-5, H + 1], lean: -15, curl: 2, nk: 2, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [70, 50], af: [50, 60], hn: 'splay', hf: 'splay', fn: [3, 0, 0], ff: [-9, 0, 0], tl: [100, -8] }), fr(8, { hip: [-4, H - 1], lean: 8, curl: 14, nk: 44, jaw: 1, ears: 'flat', hack: 1.4, an: [36, 44], af: [30, 44], ff: [-9, 0, 0], tl: [112, 0] }), fr(5, { hip: [-2, H], lean: 16 })] },
    death: { frames: [
      fr(5, { hip: [-3, H + 1], lean: -10, curl: 0, nk: 10, head: 'up', jaw: 1, ears: 'flat', hack: 2, an: [100, 40], af: [80, 50], hn: 'splay', hf: 'splay', ff: [-9, 0, 0], tl: [100, -8] }),
      fr(7, { hip: [-5, H * 0.66], lean: 24, curl: 22, nk: 70, jaw: 1, ears: 'flat', an: [30, 30], af: [40, 30], fn: [6, 0, 0], ff: [-6, 0, 0], tl: [140, 4] }),
      fr(6, { hip: [-8, H * 0.4], lean: 60, curl: 16, nk: 90, jaw: 1, ears: 'flat', anT: [20, 0.6, 1], afT: [16, 2, 1], hn: 'plant', fn: [-12, 0, 30], ff: [-18, 1, 50], tl: [160, 2] }),
      fr(30, lie), ...melt(fr(5, lie))] },
    ...(o.extra ? o.extra(H) : {}),
  };
}

const BASE = { hip: [0, 37], lean: 14, curl: 28, nk: 62, head: 'level', jaw: 1, ears: 'fwd', an: [-4, 30], af: [32, 30], hn: 'hang', hf: 'hang', fn: [7, 0, 0], ff: [-8, 0, 0], tl: [100, 6, 5], hack: 0.6, br: 0 };
const BASE_OLD = { ...BASE, lean: 8, curl: 26, nk: 54, an: [10, 30], af: [34, 34] };   // he stands taller
const PUP_BASE = { ...BASE, hip: [-6, 27], lean: 54, curl: 26, nk: 64, jaw: 0, hack: 1, anT: [15, 0.6, 1], afT: [20, 0.6, 1], hn: 'plant', hf: 'plant', fn: [-1, 0, 0], ff: [-8, 0, 0], tl: [116, 7, 3] };
// the adults' grey all over, the breast a step paler; an adult's hands and feet on a body two thirds the size
// its ears: the grown ones cut down three rows
const PUPEARS = Object.fromEntries(Object.entries(EARS).map(([k2, E]) => [k2, k2 === 'U' || k2 === 'UF' || k2 === 'UB' ? { ...E, n: E.n.slice(3), at: [E.at[0], E.at[1] - 3], f: E.f.slice(2), fat: [E.fat[0], E.fat[1] - 2] } : E]));
const tipUp=(H,sh)=>{const f=(rows)=>{const w=Math.max(...rows.map((r)=>r.length)),out=Array.from({length:rows.length+10},()=>Array(w).fill('.'));rows.forEach((r,y)=>[...r].forEach((c,x)=>{out[y+7+Math.round((x-4)*sh)][x]=c;}));return out.map((r)=>r.join(''));},at=(q)=>[q[0],q[1]+7+Math.round((q[0]-4)*sh)];return{pivot:at(H.pivot),earN:at(H.earN),earF:at(H.earF),neck:.8,shut:f(H.shut),open:f(H.open)};};
const PUPHEADS = { ...WHELP, howl: tipUp(WHELP.up, -0.3) };
const PUP = kind('wh', BE.wolf, { z: 0.66, si: 4, SD: BE.crow, sdi: 3, bi: 5, rim: BE.crow[5], pup: true, sleek: true, heads: PUPHEADS, head: { lift: 2 }, hackle: 0.5, lw: 0.74, aw: 0.92, ears: PUPEARS, waist: 8, wide: 0.8, neckW: 10, tailK: 0.9,
  hands: PUPHANDS, feet: PUPFEET, footAt: PUPFOOTAT, plantAt: [2, 1], handK: 0.3,
  L: { ...LEN, lumbar: 11, chest: 13, ua: 18.5, fa: 18.5, th: 13, sh: 16, mt: 10, neck: 6 } });
// the end of a death: what lies there breaks up in chunks three pixels square, from the top down (no checker)
const melt = (last, n = 3) => Array.from({ length: n }, (_, j) => ({ ...last, o: { melt: (j + 1) / (n + 1) } }));
const draw = (K) => (k, p, o) => { const g = wolfman(k, K, p); if (o && o.melt) { const im = k.F.img, b = im.bounds(); if (b) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (hash((x / 3) | 0, (y / 3) | 0, 7) < o.melt * (1.25 - 0.5 * (y - b.y) / b.h)) im.px(x, y, 0); } return g; };
// A slate saddle, lit throat and split silver eyebrow. Ear anchors still follow the shared rig.
const mantle=[BE.crow[0],BE.wolf[1],BE.crow[3],BE.crow[4],BE.crow[5],BE.feather[5],BE.wolf[6]];
const mask=[
 '......ssmmllLLL',
 '....asssmmlllLLH',
 '..aasssmmsssmmllL',
 '.assmlllmmmooommll',
 'assmlllmllLLHLoosmlL',
 '.asmllmsllmooygkolllHHnn',
 'assmmsslLLLmsookmlLHHHnn',
 'aasssmlHHHHLLLHHHHHHHln',
 '.assmlllmlHHHHllmmmsso',
 '..assmmsmllloTTokkoTTo'];
const muzzle={
 shut:[...mask,'...asmmslllsokkooksso','..asmmsmlmmmlLLHHHlmo','..assmsssammmlllmma','...aasaa...asssa'],
 open:[...mask,'...asmmsllmoqTokkkkTo','..assmsmlmoqkkkkkkko','..aasmmmoqppppqqko','...aasssoqppppppTTTo','.....aasmllLLHHHHlmo','.......aassmmllmma']
};
const tipped=(rows,s)=>{
 const out=Array.from({length:rows.length+9},()=>Array(26).fill('.'));
 rows.forEach((r,y)=>[...r].forEach((c,x)=>{out[y+4+Math.round((x-11)*s)][x]=c;}));
 return out.map(r=>r.join(''));
};
const muzzleAt=s=>({pivot:[6,13-Math.round(s*5)],earN:[6,5-Math.round(s*5)],earF:[11,5],shut:tipped(muzzle.shut,s),open:tipped(muzzle.open,s)});
const howlUp=[
 '.............nn',
 '............Lnnn',
 '............LlNk',
 '...........LLlm',
 '...........Llmk',
 '..........LLlmk',
 '..........Llmmk',
 '.........LLlmko',
 '.........Llmmko',
 '........LLlmmkoo',
 '........Lllmkkoso',
 '.......oLlmmksssl',
 '......ooLlmmmsslL',
 '.....oygllmmmsllH',
 '....smoolmmmmslLH',
 '...smmmmmmmmsslHH',
 '..smmmlmmmmssslH',
 '.smmmllmmmmssal',
 'smmmlllmmmmss',
 'smmllllmmmss',
 '.smmlllmmmsss',
 '.ssmmmmmmmssa',
 '..aassmmsssa',
 '...aasssaa'];
const howlOpen=[
 '.............nn',
 '............Lnnn',
 '............LlNk',
 '...........LLlmT',
 '...........Llmkq...T',
 '..........LLlmqq..TD',
 '..........Llmkqqq.DD',
 '.........LLlmTqpqDDd',
 '.........Llmmqppqdd',
 '........LLlmkqppDDd',
 '........Lllmqqpqdd',
 '.......oLlmmkqqDDd',
 '......ooLlmmmkDDd',
 '.....oygllmmmsddH',
 '....smoolmmmmssHH',
 '...smmmmmmmmssHHl',
 '..smmmlmmmmsssHl',
 '.smmmllmmmmssall',
 'smmmlllmmmmss',
 'smmllllmmmss',
 '.smmlllmmmsss',
 '.ssmmmmmmmssa',
 '..aassmmsssa',
 '...aasssaa'];
const wide=(rows)=>rows.map((r,y)=>y<12?'..'+r:r.slice(0,6)+r[6]+r[6]+r.slice(6));
const GREY = kind('ly', BE.wolf, { z:1.09, si:4, SD:BE.crow, sdi:3, BL:BE.wolf, bi:5, rim:BE.crow[5], aw:1.04, neckW:14,
 heads:{level:muzzleAt(0),up:muzzleAt(-.28),down:muzzleAt(.24),howl:{pivot:[9,20],earN:[2,17],earF:[3,14],neck:.9,shut:wide(howlUp),open:wide(howlOpen)}},
 head:{eye:BE.ember[3],glint:BE.ember[5],lift:0} });
// near black, not navy: the hound's neutral darks for his body over the crow's black, the crow's blue left only as a
// thin cold rim where the moon catches him
const NIGHT = [BE.crow[0], BE.hound[0], BE.hound[1], BE.hound[2], BE.hound[3], BE.hound[4], BE.hound[5]];
// his mane and the grizzle of his breast: silver, from the night's blue up to the moon
const SILVER = [BE.crow[1], BE.crow[3], BE.crow[4], BE.feather[5], BE.feather[6], ENV.moon[1], ENV.moon[2]];
// A split silver brow, cut by the scar. Key the lower jaw independently.
const elderBrow=[
 '......smmlllmm......',
 '...smmllmmmmssmmm...',
 '..asmmmmmmmsxssmmm..',
 '.asmmmmmmssmxmmllmm.',
 'assmmmmmssooxoosmmmm',
 'assmmmmmmsoyyokksmlllllllnnn',
 'aasmmmmmmsoyyoksmmmllllllmnn',
 '.asmmmmmmsmxmmmmmmmmmmmmmmmn.',
 '..asmmmmmmmxmmsssaaaaoooooao.',
 '..oasmmmssooTTokkoookkooTTo.'];
// a grid a step down its coat (his night coat keeps its lights to the planes that face the moon)
const dim=(rows)=>rows.map((r)=>r.replace(/[HLlms]/g,(c)=>({H:'l',L:'l',l:'m',m:'s',s:'a'}[c])));
const tipElder=(rows,s)=>rows.map((r,i)=>r.padEnd(29,'.')).reduce((out,r,y)=>{
 [...r].forEach((c,x)=>{out[y+5+Math.round((x-11)*s)][x]=c;});return out;
},Array.from({length:rows.length+12},()=>Array(29).fill('.'))).map(r=>r.join(''));
const elderHead=s=>({pivot:[6,14-Math.round(s*5)],earN:[5,5],earF:[10,5],
 shut:tipElder([...elderBrow,...dim(['..smlLlmssooTokkkkkkkooto','..smllmsmmlLLHHHHHHLLlo','..ammmsammmlllmmma','..asa..asmmssaa'])],s),
 open:tipElder([...elderBrow,...dim(['..smlLlmsqooTokkkkkkkkTo','..smllmsqoqqkkkkkko','..ammmsaoqppqqkkoo','..asmmsoqppppppppppTTo','...asmmmllLLLHHHHHHllo','.....aassmmllllmma'])],s)});
const OLD = kind('mh', NIGHT, { z: 1.3, si: 3, SD: NIGHT, sdi: 2, BL: SILVER, bi: 3, rim: BE.crow[5], rimLum: 60, wide: 1.12, bibS: 0.56, aw: 1.18, neckW: 17, tailK: 1.12, tlAdd: [50, -14, 1], MN: SILVER, mi: 4, mane: 1.5, cuff: ENV.iron,
  heads:{level:elderHead(0),up:elderHead(-.28),down:elderHead(.24),howl:{...BIG.howl,shut:dim(BIG.howl.shut),open:dim(BIG.howl.open)}}, ears: BIGEARS, head: { eye: ENV.moon[3], glint: ENV.moon[2], scar: BE.pink[3], lift: 0 } });
export const KINDS = {
  lycan: { name: 'Gallowswood Lycan', cell: [224, 176, 96, 152], base: BASE, draw: draw(GREY), anims: () => anims({ base: BASE, z: 1.09, walk: 0.417, run: 2.6, rakeBox: [6, -70, 46, 67], biteBox: [20, -46, 52, 33], airBox: [-3, -58, 49, 49], upBox: [-8, -106, 38, 66] }) },
  // the old one, black, half again the lycan's weight and a head taller: a silver mane, a torn ear, a scar across an
  // eye gone moon-pale, the manacle they once held him by still on his wrist. His howl brings the wolves.
  moonhowler: { name: 'Moonhowler', cell: [304, 256, 136, 224], base: BASE_OLD, draw: draw(OLD), anims: () => anims({ base: BASE_OLD, z: 1.3, old: true, walk: 0.542, run: 2.8, rakeBox: [6, -112, 58, 112], airBox: [-4, -70, 60, 60] }) },
  // a young wolf-thing that has not stood up yet: lean, leggy, all ears and paws, the tail carried low, its hackles up
  lycanwhelp: { name: 'Lycan Whelp', cell: [160, 112, 72, 96], base: PUP_BASE, draw: draw(PUP), anims: () => anims({ base: PUP_BASE, quad: true, z: 0.66, nr: 6, walk: 0.3, run: 2.2, rakeBox: [8, -24, 30, 24], biteBox: [8, -24, 30, 24], airBox: [-1, -26, 22, 22] }) },
};


// the finishing pass keeps its clean-up and its glints, but the coats' values are set here, by hand
export function bake() { const { atlas, meta } = bakeFamily(KINDS); for (const id of Object.keys(KINDS)) meta.kinds[id]._polish = { lift: 0, spread: false }; return { atlas, meta }; }
