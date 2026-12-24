// Everything Straker does, keyed: movement here, his blows in blows.mjs. Every frame is a drawn key or a named breakdown
// with its own length in ticks (60 a second); nothing is resampled. The skirts are not keyed: a key only says how they are
// pulled (`cw`, `fl`, `kick`) and cloth.mjs works out where they are.
import { clamp, lerp } from '../px.mjs';
import { solve, STAND_H, ANK, footNeed } from './figure.mjs';
import { hang } from './cloth.mjs';
import POSES from '../hero_poses.mjs';
import { blows } from './blows.mjs';

const ST = STAND_H, rad = Math.PI / 180, PI2 = Math.PI * 2;
// at rest he stands open: the sword side back, the weight on it, the far boot a step ahead
export const base = { hip: [-0.6, ST - 0.2], lean: 1, yaw: 36, fn: [-5.5, ANK, 0], ff: [7.5, ANK, 0], an: [-14, 30], af: [16, 24], hd: 0, face: 'n', handN: 'open', handF: 'open', cw: 5, w: 24 };
const P_ = (o) => { const p = { ...base, ...o }; if (o.yaw === undefined && (o.tw !== undefined || o.open !== undefined)) delete p.yaw; return p; };
// a planted foot whose heel peels: the toe stays where it stood (x0 = ankle x when flat)
export const peel = (x0, p) => { const r = p * rad; return [x0 + 7 - (7 * Math.cos(r) - 3 * Math.sin(r)), footNeed(p), p]; };

// Weapons are only ever drawn at these angles, where a line steps evenly across the grid (slopes of 1:4, 1:3, 1:2, 2:3, 1:1 ...).
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
export const ANGLES = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANGLES.push({ deg: (Math.atan2(v[1], v[0]) * 180) / Math.PI, u: [v[0] / l, -v[1] / l] }); }
export const snapA = (deg) => { let b = 0, bd = 999; ANGLES.forEach((a, i) => { const d = Math.abs(((deg - a.deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } }); return b; };

// Hand-keyed overrides from the animator (tools/animator, docs/ANIMATOR.md) replace a whole animation's frames here.
export const A = {}, RAW = {}, ORIG = {};
export function def(name, frames, o = {}) {
  ORIG[name] = { f: frames, o };
  const ov = POSES.anims && POSES.anims[name];
  if (ov) { frames = ov.frames.map((f) => ({ ...f })); if (ov.loop !== undefined) o = { ...o, loop: !!ov.loop }; }
  RAW[name] = { f: frames, o };
  A[name] = prepAnim(frames, o);
}
// raw keyed frames -> the frames as drawn: base fields filled in, head lag, weapon angle, two-hand grip, the coat hung on them
export function prepAnim(frames, o = {}) {
  const fs = frames.map((f) => P_(f)), n = fs.length;
  fs.forEach((f, i) => {
    // the head follows the spine at six tenths, one frame late, plus whatever the key asks for
    const prev = o.loop ? fs[(i + n - 1) % n] : fs[Math.max(0, i - 1)]; if (f.ha === undefined) f.ha = prev.lean * 0.6 + (f.hd || 0);
    f.wi = snapA(f.w); if (f.grip2) { const u = ANGLES[f.wi].u; f.both = [-u[0] * 5.4, -u[1] * 5.4]; f.handF = 'fist'; }
  });
  dressAnim(fs, !!o.loop, o.coat);
  return { frames: fs, dur: fs.map((f) => f.d), loop: !!o.loop };
}
export function dressAnim(fs, loop, coat = {}) { const N = hang(fs.map((f) => ({ ...f, g: solve(f) })), loop, coat); fs.forEach((f, i) => { f.cloth = N[i]; }); return fs; }

// kneeling: the near knee to the stone, its toe tucked; folded down over the front knee with the chin kept up
export const KNEEL = { hip: [-2.6, 15.4], fn: [-15, 6.9, 62], ff: [8.5, ANK, 0] };
const CR = (b = 0) => ({ ...KNEEL, lean: 30 - b * 0.6, yaw: 30, hd: -16, sy: b > 0.3 ? 1 : 0, br: (b + 1) / 2, an: [-6, 66], af: [24, 58], cw: 26, w: 14 });

export function buildAnims() {
  for (const k of Object.keys(A)) delete A[k];
  // idle: twelve frames, three seconds a breath. The breath lives in the chest and the shoulders; the coat hangs plumb and only stirs with it.
  def('idle', Array.from({ length: 12 }, (_, i) => { const ph = (i / 12) * PI2, b = Math.sin(ph), l = Math.sin(ph - 0.9); return { d: 15, lean: 1.4 - b * 0.8, yaw: 36 + b * 2, sy: b > 0.35 ? 1 : 0, br: (b + 1) / 2, an: [-14 - b * 1.6, 30 + b * 2.4], af: [16 + b * 1.4, 24 + b * 2], cw: 4 + l * 3.4, fl: 0, op: 6, tie: 3 }; }), { loop: true, coat: { rip: 0.5, pull: 0.9 } });

  // run: 16 frames, 2 ticks each. Each foot stands for 6 frames (travelling 4 px a frame, the speed he runs at) and swings for
  // 10, so two frames in every step are flight. The shoulders turn against the hips: his chest opens, then his back shows.
  const RF = [[13, ANK, -16], [9, ANK, 0], [5, ANK, 0], [1, ANK, 0], [-3, ANK, 6], [-7, 4.0, 24], [-12.4, 5.8, 54], [-14.2, 10.6, 78], [-12.4, 14.8, 90], [-7.2, 16, 82], [-1, 14.6, 62], [5, 12.6, 38], [10, 11, 14], [14, 9, -8], [16, 6.6, -20], [15, 4.6, -22]];
  const foot = (k) => RF[((k % 16) + 16) % 16];
  def('run', Array.from({ length: 16 }, (_, i) => { const t = i / 16, th = t * PI2, c = Math.cos(th), c2 = Math.cos((t + 0.07) * PI2 * 2);
    return { d: 2, hip: [0.4, 28.4 + 2.1 * c2], lean: 19 + Math.sin(th * 2) * 1.6, hd: -7, yaw: 16 + 30 * c, yawP: 8 - 16 * c, fn: foot(i), ff: foot(i + 8), an: [-16 - 44 * c, 62 - 26 * c], af: [-10 + 44 * c, 66 + 24 * c], handN: 'fist', handF: 'fist', cw: 66 - 9 * c2, fl: 1 - c2, bun: i % 8 === 4 || i % 8 === 5 ? 1 : 0, w: -152 }; }), { loop: true, coat: { rip: 4, freq: 2, pull: 0.9 } });
  def('runStart', [
    { d: 2, hip: [2.4, 28.8], lean: 13, yaw: 10, fn: peel(-5.5, 28), ff: [7.5, ANK, 0], an: [18, 60], af: [-30, 50], handN: 'fist', handF: 'fist', cw: 12 },
    { d: 2, hip: [3.4, 28.8], lean: 19, yaw: -6, fn: [-1, 10, 46], ff: [4, ANK, 4], an: [30, 84], af: [-52, 40], handN: 'fist', handF: 'fist', cw: 44 },
  ], { coat: { pre: 6 } });
  def('idleTurn', [{ d: 2, hip: [0, 30], lean: 2, yaw: 78, fn: [-4, ANK, 0], ff: [4, ANK, 0], an: [-24, 40], af: [30, 34], cw: -16 }], { coat: { pre: -24 } });
  // the pivot when he reverses at a run: the rear leg braces, the coat carries on the old way and whips round after him
  def('turn', [
    { d: 2, hip: [-1.6, 25.8], lean: 2, yaw: 72, hd: -4, fn: [-14, ANK, -12], ff: [5, ANK, 0], an: [-58, 30], af: [42, 40], handF: 'splay', cw: -52, fl: 2 },
    { d: 2, hip: [0.4, 27], lean: 13, yaw: 34, fn: peel(-13, 30), ff: [7, ANK, 0], an: [-30, 50], af: [10, 60], handN: 'fist', handF: 'fist', cw: -34, fl: 2 },
    { d: 2, hip: [2.4, 28.6], lean: 19, yaw: 0, fn: [-7, 9, 62], ff: [5, ANK, 0], an: [20, 74], af: [-40, 44], handN: 'fist', handF: 'fist', cw: 40 },
  ], { coat: { pre: -44, rip: 2, pull: 0.8 } });
  // skid: the far heel dug in, the trunk thrown back over it, the coat sweeping on past him, then the settle
  def('stop', [
    { d: 3, hip: [-3, 27], lean: -13, yaw: 48, hd: 8, fn: [-8, ANK, 0], ff: [13, ANK, -20], an: [-40, 34], af: [38, 44], handF: 'splay', cw: -34, fl: 2 },
    { d: 2, hip: [-1, 29], lean: 5, yaw: 40, fn: [-6.4, ANK, 0], ff: [10.5, ANK, 0], an: [-20, 44], af: [18, 40], cw: -30, fl: 1 },
    { d: 3, hip: [-0.6, 30.6], lean: 2, yaw: 36, fn: [-5.8, ANK, 0], ff: [8.6, ANK, 0], an: [-14, 36], af: [14, 30], cw: 4 },
    { d: 3, cw: 3 },
  ], { coat: { pre: 62, pull: 1.2, damp: 0.8 } });

  // jump. The coat tells it: flung open round him as he leaves the ground, dragged down long under him on the way up,
  // billowing over the top, and standing up behind his shoulders as he drops.
  def('jump', [
    { d: 2, air: true, hip: [1.6, ST - 1.4], lean: 12, yaw: 26, hd: -2, fn: [-7, 2.8, 50], ff: [5, 5, 6], an: [-40, 50], af: [34, 62], handN: 'fist', handF: 'fist', cw: 26, fl: 4, sp: -10, op: 20 },
    { d: 3, air: true, hip: [1, ST + 0.6], lean: 5, yaw: 34, hd: -8, fn: [-8, 4.6, 58], ff: [7.5, 11, 10], an: [-22, 34], af: [30, 52], handF: 'open', cw: 32, fl: 4, sp: -14, op: 26 },
    { d: 4, air: true, hip: [0.2, ST + 1.2], lean: -3, yaw: 42, hd: -12, fn: [-7.4, 5, 64], ff: [8.6, 15, 14], an: [-30, 28], af: [22, 44], handF: 'open', cw: 28, fl: 3, sp: -14, op: 26 },
    { d: 4, air: true, hip: [0, ST + 1.2], lean: -5, yaw: 42, hd: -12, fn: [-7, 5, 66], ff: [8.6, 15.4, 14], an: [-36, 30], af: [18, 40], cw: 24, fl: 2, sp: -12, op: 24 },
    { d: 99, air: true, hip: [0, ST + 1], lean: -4, yaw: 40, hd: -10, fn: [-6.6, 5.4, 64], ff: [8.2, 15, 14], an: [-40, 34], af: [16, 40], cw: 30, fl: 4, sp: -12, op: 4 },
  ], { coat: { pre: 24, rip: 3, pull: 0.72 } });
  def('apex', [
    { d: 4, air: true, hip: [0, ST + 0.8], lean: 0, yaw: 38, hd: -4, fn: [-6, 7, 60], ff: [7.6, 15.4, 16], an: [-46, 42], af: [14, 42], cw: 42, fl: 4, sp: -14, op: 22 },
    { d: 4, air: true, hip: [0, ST + 0.4], lean: 3, yaw: 36, fn: [-5, 8.6, 58], ff: [7.4, 15, 14], an: [-54, 44], af: [16, 44], cw: 60, fl: 6, sp: -18, op: 16 },
    { d: 5, air: true, hip: [0, ST], lean: 5, yaw: 34, fn: [-4.6, 9, 56], ff: [7, 13.6, 10], an: [-62, 44], af: [22, 42], handF: 'splay', cw: 72, fl: 4, sp: -8, op: 6, armEdge: 1 },
    { d: 5, air: true, hip: [0, ST], lean: 6, yaw: 32, hd: 2, fn: [-4.8, 8.6, 54], ff: [6.6, 11, 4], an: [-66, 42], af: [28, 40], handF: 'splay', cw: 90, fl: 2, sp: 0, armEdge: 1 },
    { d: 99, air: true, hip: [0, ST], lean: 6, yaw: 32, hd: 4, fn: [-5.2, 8, 52], ff: [6.2, 8.4, -2], an: [-70, 40], af: [32, 38], handF: 'splay', cw: 110, fl: 0, sp: 0, armEdge: 1 },
  ], { coat: { pre: 26, preSp: -12, rip: 5, pull: 0.72, sew: 6 } });
  def('fall', [0, 1, 2, 3, 4, 5].map((i) => { const b = Math.sin((i / 6) * PI2), c = Math.cos((i / 6) * PI2);
    return { d: 3, air: true, hip: [0, ST + 0.4], lean: 7, yaw: 32, hd: 8, fn: [-6.4, 8.6 + b * 0.4, 50], ff: [5.8, 3 - b * 0.4, -10], an: [-78 + b * 5, 36], af: [36 - c * 5, 38], handF: 'splay', cw: 118 + b * 4, fl: 0, sp: 1, armEdge: 1 }; }), { loop: true, coat: { rip: 2.4, freq: 1, pull: 0.9, sew: 6 } });
  def('preland', [{ d: 99, air: true, hip: [0, ST], lean: 8, yaw: 34, hd: 8, fn: [-5, 3.8, 20], ff: [6.4, 2.8, -14], an: [-66, 44], af: [40, 44], handF: 'splay', cw: 120, fl: 0, sp: 1, armEdge: 1 }], { coat: { rip: 5, pull: 0.9, sew: 6 } });
  def('land', [
    { d: 3, hip: [-0.4, 21.6], lean: 24, yaw: 26, hd: 6, bun: 1, fn: peel(-9, 22), ff: [8.5, ANK, 0], an: [-44, 40], af: [30, 60], handF: 'splay', cw: 96, fl: 9 },
    { d: 3, hip: [-0.4, 23], lean: 20, yaw: 28, hd: 0, fn: peel(-8, 16), ff: [8.5, ANK, 0], an: [-26, 46], af: [26, 52], cw: 24, fl: 6 },
    { d: 3, hip: [-0.5, 28.4], lean: 8, yaw: 34, fn: peel(-6, 5), ff: [8, ANK, 0], an: [-16, 40], af: [18, 36], cw: -4 },
    { d: 3, cw: 3 },
  ], { coat: { pre: 122, pull: 1.3, damp: 0.8 } });
  def('landSoft', [
    { d: 3, hip: [-0.5, 27], lean: 11, yaw: 32, fn: [-6, ANK, 0], ff: [8, ANK, 0], an: [-24, 44], af: [20, 44], cw: 30, fl: 4 },
    { d: 3, hip: [-0.5, 30], lean: 4, yaw: 35, an: [-14, 36], af: [16, 30], cw: 2 },
  ], { coat: { pre: 56, pull: 1.2, damp: 0.8 } });
  def('landRun', [
    { d: 2, hip: [1, 24.6], lean: 25, yaw: 34, hd: -4, fn: [11, ANK, -8], ff: [-9, 9, 66], an: [-56, 36], af: [36, 78], handN: 'fist', handF: 'fist', cw: 84, fl: 5 },
    { d: 2, hip: [0.8, 26.6], lean: 21, yaw: 20, hd: -5, fn: [5, ANK, 0], ff: [-4, 15, 78], an: [-36, 48], af: [10, 78], handN: 'fist', handF: 'fist', cw: 66 },
  ], { coat: { pre: 122, pull: 1.2, damp: 0.8 } });

  def('crouchIn', [{ d: 2, hip: [-1.4, 24], lean: 18, yaw: 32, fn: peel(-10, 34), ff: [8, ANK, 0], an: [-10, 48], af: [22, 42], cw: 20, fl: 4 }, { d: 3, ...CR(), cw: 40, fl: 6 }], { coat: { pre: 5, pull: 0.8 } });
  def('crouch', Array.from({ length: 6 }, (_, i) => ({ d: 14, ...CR(Math.sin((i / 6) * PI2)), cw: 44 + Math.sin((i / 6 - 0.2) * PI2) * 5, fl: 3 })), { loop: true, coat: { rip: 1.6, pull: 0.62 } });
  def('crouchOut', [{ d: 2, hip: [-1.2, 22.4], lean: 20, yaw: 30, fn: peel(-10.5, 38), ff: [8, ANK, 0], an: [-8, 52], af: [22, 44], cw: 20 }, { d: 2, hip: [-0.8, 28.8], lean: 6, yaw: 34, fn: peel(-6.5, 10), ff: [7.8, ANK, 0], an: [-12, 38], af: [18, 30], cw: 0 }], { coat: { pre: 30 } });

  // backdash. He goes back LOW, a glide more than a hop: the lead leg thrown out straight with its heel skimming, the rear
  // knee folded under him, the trunk laid away from the danger and the chin kept on it; the coat is left out in front of him.
  const DSH = (b, cw) => ({ hip: [-5.4 - b, 21.8 - b * 0.6], lean: -23 - b * 2, yaw: 40, headK: b < 1.5 ? 'nod' : 'level', syF: -3, fn: [-10 - b * 0.5, 6.4, 24], ff: [19 + b * 0.6, 3.8, -16], an: [-78 - b * 4, 18], af: [26 + b * 3, 34], handN: 'splay', handF: 'splay', cw, fl: 2, op: -28 });
  def('dash', [
    { d: 2, hip: [1.4, 25.6], lean: 9, yaw: 40, fn: [-5.5, ANK, 0], ff: peel(7, 26), an: [-30, 60], af: [40, 60], cw: 4 },
    { d: 3, ...DSH(0, -44) }, { d: 4, ...DSH(1, -54) }, { d: 5, ...DSH(1.6, -52) },
    { d: 4, hip: [-4.4, 22.8], lean: 4, yaw: 44, hd: 4, fn: [-12, ANK, 0], ff: [11, ANK, -14], an: [-46, 44], af: [36, 48], handF: 'splay', cw: -20, fl: 2 },
    { d: 4, hip: [-1.6, 29.4], lean: 3, yaw: 38, fn: [-6.4, ANK, 0], ff: [8, ANK, 0], an: [-18, 40], af: [20, 34], cw: 6 },
  ], { coat: { k: 1, pre: 6, rip: 3, freq: 2, pull: 1.4, damp: 0.65 } });

  // slide: the low kick. Down onto the near hip and in boot first, the lead leg straight with the heel leading, the other
  // folded under it, one hand skimming the stone behind. Nothing of him stands over 30 px (two-tile gaps).
  const SLD = (b, cw) => ({ hip: [-6, 7.6], lean: -57 + b, yaw: 46, syF: -3.4, headK: 'level', fn: [7, 4.6, 40], ff: [27, 4.4 + b * 0.15, -38], kn: -1, hn: [-7, 11], handN: 'open', af: [74 + b * 2, 20], handF: 'splay', face: 'atk', cw, fl: 1 });
  def('slide', [
    { d: 2, hip: [-4.4, 10], lean: -46, yaw: 50, headK: 'level', fn: [5, 4.4, 40], ff: [22, 4.6, -30], an: [-50, 30], af: [70, 24], handF: 'splay', face: 'atk', cw: 70 },
    { d: 4, ...SLD(0, 92) }, { d: 4, ...SLD(2, 98) }, { d: 4, ...SLD(0.6, 94) }, { d: 4, ...SLD(2, 99) }, { d: 99, ...SLD(1, 95) },
  ], { coat: { k: 1, pre: 40, rip: 4, freq: 2, pull: 1.1 } });
  // dive: the plunge. A tuck at the top, then straight down on one driven heel, the other knee drawn up under him, both arms
  // flung up and back like wings and the whole coat streaming over his head.
  const DV = (b, cw) => ({ air: true, hip: [0, ST - 0.5], lean: 10 + b, yaw: 40, hd: 12, fn: [3.6, -2.6, 58], ff: [6.4, 14.6, 44], an: [-128 + b * 4, -14], af: [36 - b * 3, 92], handN: 'splay', handF: 'fist', face: 'atk', cw, fl: 1.5 });
  def('dive', [
    { d: 3, air: true, hip: [0, ST + 1.6], lean: 22, yaw: 30, hd: 4, fn: [0, 15, 70], ff: [7, 18, 40], an: [-40, 96], af: [30, 100], handN: 'fist', handF: 'fist', face: 'atk', cw: 90, fl: 8 },
    { d: 3, ...DV(0, 156) }, { d: 3, ...DV(1, 154) }, { d: 3, ...DV(-1, 157) }, { d: 3, ...DV(1, 153) }, { d: 99, ...DV(0, 155) },
  ], { coat: { k: 1, pre: 70, rip: 6, freq: 2, pull: 1.3, sew: 4 } });
  // heel: the diving kick. The knee is drawn up to the chest for a moment, then the lead leg goes out straight and down ahead of
  // him, heel first, the other folded under, the trunk laid back along the same line and the coat streaming up behind it.
  const HL = (b, cw) => ({ air: true, hip: [-5, ST - 2], lean: -31 + b, yaw: 44, hd: 6, fn: [4.5, 16.6, 92], ff: [19.6, 4.2 + b * 0.2, -36], an: [-92 + b * 4, 26], af: [44 - b * 3, 40], handN: 'splay', handF: 'fist', face: 'atk', cw, fl: 1.5 });
  def('heel', [
    { d: 3, air: true, hip: [-1, ST + 1], lean: 10, yaw: 36, hd: 4, fn: [-2, 11, 72], ff: [8, 19, 20], an: [-52, 84], af: [34, 92], handN: 'fist', handF: 'fist', face: 'atk', cw: 70, fl: 6 },
    { d: 3, ...HL(0, 128) }, { d: 3, ...HL(2, 132) }, { d: 3, ...HL(-1, 126) }, { d: 99, ...HL(1, 130) },
  ], { coat: { k: 1, pre: 60, rip: 6, freq: 2, pull: 1.3, sew: 4 } });
  // grapple: hauled to the briar by the far hand, the body hung long under it and swinging through, the near arm trailing
  def('grapple', [
    { d: 3, air: true, hip: [0, ST], lean: 10, yaw: 30, hd: -16, fn: [-6, 5, 60], ff: [6, 10, 26], an: [-20, 40], hf: [9.5, -14.5], handN: 'open', handF: 'fist', cw: 30, hfOut: 1 },
    { d: 6, air: true, hip: [0, ST], lean: -8, yaw: 54, hd: -14, fn: [-9, 6, 74], ff: [4, 5, 48], an: [-46, 26], hf: [3, -17.4], handN: 'splay', handF: 'fist', cw: 60, fl: 5, hfOut: 1 },
    { d: 99, air: true, hip: [0, ST], lean: -13, yaw: 58, hd: -12, fn: [-10, 7, 80], ff: [2, 4, 54], an: [-56, 22], hf: [2.6, -17.6], handN: 'splay', handF: 'fist', cw: 78, fl: 3, hfOut: 1 },
  ], { coat: { pre: 30, rip: 5, pull: 0.8 } });

  // hurt: struck in the gut first, then the head whips back and the arms are left behind it
  def('hurt', [
    { d: 3, air: true, hip: [-3, 29.6], lean: 22, yaw: 40, hd: 8, face: 'hurt', fn: [-6, 2.6, 24], ff: [8.5, 5, -6], an: [24, 40], af: [52, 30], handN: 'splay', handF: 'splay', cw: -50, fl: 4 },
    { d: 4, air: true, hip: [-1, 30.4], lean: -20, yaw: 56, hd: -10, face: 'hurt', fn: [-7, 3, 46], ff: [9, 11, 8], an: [-96, 30], af: [84, 26], handN: 'splay', handF: 'splay', cw: -70, fl: 4 },
    { d: 99, air: true, hip: [0, 30.2], lean: -26, yaw: 58, hd: -10, face: 'hurt', fn: [-5, 3.4, 52], ff: [10.5, 9.4, 14], an: [-116, 26], af: [98, 30], handN: 'open', handF: 'splay', cw: -56, fl: 2 },
  ], { coat: { pre: 6, rip: 4, pull: 0.9 } });
  def('hurtLand', [
    { d: 4, hip: [-2, 23.6], lean: 24, yaw: 34, hd: 4, face: 'hurt', fn: peel(-9, 20), ff: [8, ANK, 0], an: [4, 40], af: [10, 74], afFront: true, handF: 'fist', cw: 40, fl: 5 },
    { d: 4, hip: [-1, 28.8], lean: 9, yaw: 36, fn: [-6, ANK, 0], ff: [8, ANK, 0], an: [-10, 40], af: [14, 44], cw: 0 },
  ], { coat: { pre: -34 } });
  def('flinch', [
    { d: 3, hip: [-3.4, 28.4], lean: 16, yaw: 20, hd: 10, face: 'hurt', fn: [-10, ANK, 0], ff: [6.5, ANK, -8], an: [-34, 40], hf: [-1, 9], afFront: true, handF: 'fist', cw: -34, fl: 3 },
    { d: 4, hip: [-3.8, 28.8], lean: 10, yaw: 28, hd: 2, face: 'hurt', fn: [-10, ANK, 0], ff: [6.5, ANK, 0], an: [-28, 44], hf: [0, 9.6], afFront: true, handF: 'fist', cw: -30 },
    { d: 4, hip: [-1.8, 30.2], lean: 4, yaw: 34, fn: [-7, ANK, 0], ff: [7, ANK, 0], an: [-16, 36], af: [18, 36], cw: 0 },
  ], { coat: { pre: 6 } });

  // death: thrown back and turning over slowly along the arc; then the landing is played on the stone
  def('deathAir', [
    { d: 4, air: true, hip: [0, 28.4], lean: -22, yaw: 56, hd: -12, headK: 'back', face: 'hurt', fn: [-3, 2.8, 40], ff: [11, 8, 2], an: [-120, 24], af: [72, 28], handN: 'splay', handF: 'splay', cw: -60, fl: 3 },
    { d: 4, air: true, hip: [1.4, 24.4], lean: -38, yaw: 60, hd: -14, headK: 'back', face: 'hurt', fn: [5, 3.8, 28], ff: [16, 11, -8], an: [-148, 28], af: [88, 22], handN: 'splay', handF: 'splay', cw: -74, fl: 3 },
    { d: 7, air: true, hip: [2.4, 19.6], lean: -52, yaw: 62, hd: -16, headK: 'back', face: 'hurt', fn: [11, 6, 14], ff: [20, 13.6, -16], an: [178, 24], af: [102, 18], handN: 'splay', handF: 'splay', cw: -60, fl: 3 },
    { d: 5, air: true, hip: [3, 15.4], lean: -65, yaw: 64, headK: 'back', face: 'hurt', fn: [16, 11.5, 0], ff: [21.5, 19, -28], an: [152, 14], af: [118, 14], handN: 'splay', handF: 'splay', cw: -40, fl: 3 },
    { d: 5, air: true, hip: [3.2, 12], lean: -77, yaw: 66, headK: 'lie', face: 'hurt', fn: [17.5, 16, -16], ff: [21, 22.5, -42], an: [140, 4], af: [130, 12], handN: 'splay', handF: 'splay', cw: -80, fl: 3 },
    { d: 99, air: true, hip: [3.6, 9.8], lean: -90, yaw: 68, headK: 'lie', face: 'hurt', fn: [17, 19.5, -26], ff: [19.5, 25, -54], an: [146, -10], af: [138, 8], handN: 'splay', handF: 'splay', cw: -112, fl: 3 },
  ], { coat: { k: 1, pre: 6, rip: 3 } });
  const LIE = { hip: [3, 5], lean: -90, yaw: 68, headK: 'lie', face: 'hurt', handN: 'open', handF: 'open', cw: -62, fl: 1 };
  def('deathLand', [
    { d: 2, ...LIE, hip: [4, 9.5], lean: -104, fn: [15, 14, -6], ff: [20, 21, -32], an: [150, -30], af: [110, 26], handN: 'splay', cw: -128 },
    { d: 3, ...LIE, hip: [3.4, 7.8], fn: [18, 10, -4], ff: [22, 15, -26], an: [120, -20], af: [98, 30], handN: 'splay', cw: -100 },
    { d: 4, ...LIE, fn: [31.5, 3.2, -80], ff: [19, 11, -10], an: [100, -8], af: [92, 34] },
    { d: 4, ...LIE, fn: [31.5, 3.2, -80], ff: [28.5, 3.4, -64], an: [88, 4], af: [90, 36] },
    { d: 5, ...LIE, fn: [31.5, 3.2, -80], ff: [28.5, 3.4, -64], an: [84, 8], afFront: true, hf: [9, -3] },
    { d: 6, ...LIE, face: 'dead', hy: 1, fn: [31.5, 3.2, -80], ff: [28.5, 3.4, -64], an: [84, 8], afFront: true, hf: [9, -3] },
    { d: 99, ...LIE, face: 'dead', hy: 1, fn: [31.5, 3.2, -80], ff: [28.5, 3.4, -64], an: [84, 8], afFront: true, hf: [9, -3] },
  ], { coat: { k: 1, pre: -112, pull: 0.6, pile: 4.6 } });

  blows(def, { KNEEL, peel, RAW });

  // casting: the far hand is thrown out open, the near arm back for balance (the game holds this while a spell leaves him).
  // The same arms are keyed over each state he can cast from; castRun keeps the run's stride frame for frame.
  const CA = [{ an: [6, 104], af: [20, 118], handN: 'fist', handF: 'fist', yaw: 14, face: 'atk' }, { an: [-62, 34], af: [92, 4], handN: 'fist', handF: 'splay', yaw: 62, face: 'atk' }];
  def('cast', [
    { d: 3, hip: [-3, 28.6], lean: -4, ...CA[0], fn: [-7, ANK, 0], ff: [6, 4.4, -10], cw: -10 },
    { d: 3, hip: [3, 27.4], lean: 13, hd: -4, ...CA[1], fn: peel(-7, 20), ff: [11.5, ANK, 0], cw: 60, fl: 7, kick: [-2, -1.2] },
    { d: 5, hip: [3.2, 27.2], lean: 14, hd: -4, ...CA[1], fn: peel(-7, 22), ff: [11.5, ANK, 0], cw: 54, fl: 5 },
    { d: 99, hip: [2.8, 27.6], lean: 12, hd: -4, ...CA[1], fn: peel(-7, 18), ff: [11.5, ANK, 0], cw: 34, fl: 2 },
  ], { coat: { pre: 6, pull: 0.8 } });
  def('castCrouch', [{ d: 3, ...CR(), ...CA[0], lean: 16, cw: 16 }, { d: 99, ...CR(), ...CA[1], lean: 24, cw: 50, fl: 4 }], { coat: { pre: 26 } });
  def('castAir', [
    { d: 3, air: true, hip: [0, ST], lean: -4, ...CA[0], fn: [-5, 8.6, 58], ff: [7, 12, 16], cw: 50, fl: 4 },
    { d: 4, air: true, hip: [0, ST], lean: 10, hd: -4, ...CA[1], fn: [-8, 9, 66], ff: [8, 10, 4], cw: 84, fl: 10 },
    { d: 99, air: true, hip: [0, ST], lean: 9, hd: -4, ...CA[1], fn: [-8, 9, 66], ff: [8, 9.6, 4], cw: 70, fl: 8 },
  ], { coat: { pre: 40, rip: 5 } });
  def('castRun', RAW.run.f.map((f) => ({ ...f, ...CA[1], yaw: 54, hd: -8 })), { loop: true, coat: { rip: 4, freq: 2, pull: 0.9 } });
  return A;
}
