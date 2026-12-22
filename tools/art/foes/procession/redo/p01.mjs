// The Coffin Stag (Black Procession 1, the Gallowswood): every key of every clip. How he is made is p01_hart.mjs; here is only
// how he stands and goes. A pose is that file's; the feet are keyed where they stand in the world (a clip's own steps taken
// off), so a planted hoof does not slide; the coffin, the bell and the rope's end are not keyed at all: they are worked out
// through the clip (follows, hangs) and always come a beat late, and the coffin pulls his head after it.
import { V, clamp, lerp, rad, hangs, follows, mixP } from './_p12_beast.mjs';
import { IDLE, REAR, solve, draw as paint } from './p01_hart.mjs';
import { movement } from '../timing.mjs';
import { cast, company } from '../../../../../src/foes/procession_cast.js';
import art from '../../../../../src/foes/procession_arts/p01.js';
import * as PAL from '../../../palette.mjs';
import { Img, grid } from '../../../px.mjs';
const { FOES_DEAD: DE, FOES_GARRISON: GA, HERO } = PAL, SOUL = DE.soul, TINE = [DE.boneOld[2], DE.boneOld[3], DE.bone[4], DE.bone[5]], BOX = [GA.hide[3], GA.hide[5], HERO.gold[3], HERO.gold[4]];

// the pieces: only the four lights he sends (and, by the family's rule, three of them again as shot0..2)
export const plan = { classes: { wake: 'chant', hearse: 'heavy', clutch: 'heavy' }, distances: { hearse: 86 },
  clips(make) {
    make('bow', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j], adv: [-6, -8, -4, 0, 0, 0, 0, 0, 0][j] }));   // the coffin set down before him
    make('halt', 6, [3, 3, 3, 3, 4, 4], (j) => ({ halt: j }));                                                                                          // he stops; what he carries does not
    make('turn', 5, [3, 3, 3, 3, 3], (j) => ({ turn: j }));                                                                                              // he comes round, and it after him
  } };

// ---------------------------------------------------------------- the poses the clips go between
const P = (o, b = IDLE) => ({ ...b, ...o }), m = mixP;
const HOOKED = P({ b: [-17, 38], pitch: -17, nk: 66, nl: 27, hd: 40, hy: 0, jaw: 8, br: 1.2, tl: 2, lag: 0 });                             // the gore: he looks at him along his own face, the tines over his brow
const GORE1 = P({ b: [-2, 40], pitch: 5, nk: 22, nl: 27, hd: 88, jaw: 6 }), GORE2 = P({ b: [3, 38], pitch: 9, nk: 9, nl: 28, hd: 98, jaw: 6 }), GORE3 = P({ b: [6, 37.6], pitch: 9, nk: 8, nl: 28, hd: 99, jaw: 5 }), TOSS = P({ b: [2, 40], pitch: 1, nk: 40, nl: 25, hd: 58, jaw: 8 });
const DROP1 = P({ b: [-2, 43], pitch: 0, nk: 30, nl: 26, hd: 90, jaw: 14, light: 2, lag: -1 }), DROP2 = P({ b: [2, 38], pitch: 9, nk: 16, nl: 26, hd: 100, jaw: 10, light: 2, lag: -7 }), DROP3 = P({ b: [3, 37], pitch: 10, nk: 14, nl: 26, hd: 100, jaw: 8, light: 2, lag: 0 });
const LISTEN = P({ b: [-12, 39], yaw: 42, pitch: 3, nk: 66, nl: 24, hd: 46, hy: -8, jaw: 8, light: 2, lag: 2, by: -34 }), REACH = P({ b: [-4, 40], pitch: 5, nk: 27, nl: 26, hd: 55, hy: 4, jaw: 14, light: 2, lag: -2 });         // the hand: he holds still for it, his face turned to the eye
const BELL = P({ b: [-12, 44], pitch: -5, nk: 77, nl: 27, hd: -16, hy: 4, jaw: 24, light: 2, lag: 2, br: 1.4, tl: 1 });          // he calls: throat up, mouth to the sky
const LOW = P({ b: [-14, 37], pitch: 14, nk: 20, nl: 24, hd: 50, hy: 6, jaw: 6, lag: 4, br: 1.2, tl: 1 });                                                           // the charge: all of him behind the box
const SPRING = P({ b: [-4, 44], pitch: -7, nk: 16, nl: 26, hd: 74, hy: 4, jaw: 9, tl: 2 }), FLY = P({ b: [0, 46], pitch: 6, nk: -26, nl: 28, hd: 104, hy: 3, jaw: 10, tl: 2 }), TUCK = P({ b: [1, 42], pitch: 10, nk: -22, nl: 27, hd: 104, hy: 3, jaw: 9, tl: 1 });
const SKID = P({ b: [-3, 35], pitch: 15, nk: -12, nl: 24, hd: 86, jaw: 12, br: 1 }), HAULED = P({ b: [-5, 36], pitch: 8, nk: 6, nl: 24, hd: 70, jaw: 10, br: 1.2 });      // he stops: it does not
const DOOR = [38, -1, 15, 8], KNEEL = P({ b: [-20, 31], pitch: 16, nk: 8, nl: 22, hd: 62, hy: -6, jaw: 2, light: 2 });                  // the ward: the box stood on the ground before him like a door, and he behind it
const REEL = P({ b: [-13, 43], pitch: -9, nk: 74, hd: -4, hy: 13, jaw: 19, light: 2, br: 1.1, lag: 7 });
// how he falls: his knees go, the load takes his head down, and the rope lets go of it
const BUCKLE = P({ b: [-11, 37], pitch: 9, nk: 46, hd: 26, hy: 12, jaw: 14, light: 2, lag: 12 }), KNEES = P({ b: [-7, 27], pitch: 21, nk: 20, nl: 24, hd: 44, hy: 8, jaw: 12, light: 1, lag: -6 });
const DOWN = P({ b: [-8, 15], pitch: 4, nk: 4, nl: 25, hd: 34, hy: 7, jaw: 8, light: 1, br: 0, box: [40, -24, 4, 16, 62, 14] }), LAID = P({ b: [-9, 13], pitch: 2, nk: -4, nl: 26, hd: 22, hy: 10, jaw: 7, light: 0, br: 0, tl: 0, box: [47, -8, 6, 12, 90, 40] });

// the hand stood up out of the lid: its fingers so many px clear of the tips of the horns, and how wide they are spread
const PEEP = (up, sp = 1) => (S) => { const top = Math.min(S.rack.at(8, 39, 29)[1], S.rack.at(8, 39, -29)[1]), q = S.box.at(9, 34, 0); return [q[0] + (sp > 1 ? 7 : 3), top + 15 - up, sp > 1 ? 0 : 0.6, sp]; };
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], REST = { fN: IDLE.fN, fF: IDLE.fF, bN: IDLE.bN, bF: IDLE.bF };
// feet, key by key: [x in the world, lift, slope]; a number alone: where it stands
const foot = (n, L, j) => { const r = REST[n], q = L[Math.min(j, L.length - 1)]; return typeof q === 'number' ? [q, 0, r[2]] : [q[0], q[1], q[2] ?? (n[0] === 'f' ? Math.min(50, q[1] * 6) : r[2] - q[1] * 2.4)]; };
const CLIPS = {
  idle: (j, f) => { const s = Math.sin(f.a), c = Math.cos(f.a); return P({ b: [-8 + s * 0.6, 42 + c * 0.7], br: 0.4 + s * 0.5, nk: 57 + s * 1.6, hd: 27 - c * 2.4, hy: 9 + s * 3, jaw: 3 + (j > 4 ? 1.6 : 0), tl: j === 5 || j === 6 ? 1 : 0 }); },
  march: (j, f) => { const w = (o) => (j + o) % 8, st = (n, o, far) => { const q = w(o), up = LIFT[q]; return [REST[n][0] + 4 * STEP[q], up, n[0] === 'f' ? (up ? 16 + up * 6 : Math.max(0, -STEP[q]) * 7) : REST[n][2] + STEP[q] * 5 - up * 2.6]; }, b = Math.cos(f.a * 2);
    return P({ b: [-8, 42 - b * 1.1], pitch: Math.sin(f.a * 2) * 1.6, nk: 50 + b * 3, hd: 31 - Math.sin(f.a * 2) * 2.4 + Math.sin(f.a - 1.9) * 2.6, cof: -7 + Math.sin(f.a - 1.3) * 5.4 - Math.sin(f.a * 2 - 0.9) * 1.2, hy: 8, br: 0.4 + b * 0.4, tl: j & 4 ? 0.4 : 0, bN: st('bN', 0), fN: st('fN', 6), bF: st('bF', 4), fF: st('fF', 2) }); },
  halt: (j) => m(P({ b: [-6, 41], pitch: 3, nk: 50, hd: 33 }), IDLE, [0, 0.2, 0.45, 0.7, 0.9, 1][j]),
  turn: (j) => ({ ...m(P({ b: [-4, 41], nk: 54, hd: 33, hy: 2 }), IDLE, [0, 0.3, 0.6, 0.85, 1][j]), yaw: [66, 52, 38, 26, 18][j], by: [34, 40, 34, 20, 8][j],
    fN: [[7, 0, 0], [6, 5, 30], [4, 0, 0], [3, 0, 0], [3, 0, 0]][j], fF: [[13, 6, 30], [16, 0, 0], [18, 5, 26], [19, 0, 0], [19, 0, 0]][j], bN: [[-20, 0, 80], [-24, 6, 66], [-30, 0, 78], [-33, 4, 70], [-34, 0, 78]][j], bF: [[-12, 5, 66], [-15, 0, 76], [-18, 5, 64], [-22, 0, 71], [-22, 0, 71]][j] }),
  hurt: (j, f) => m(IDLE, REEL, f.hurt),
  dodge: (j) => { const K = [IDLE, P({ b: [-6, 37], pitch: 6, nk: 52, hd: 36 }), P({ b: [-11, 45], pitch: -10, nk: 62, hd: 20 }), P({ b: [-13, 50], pitch: -14, nk: 66, hd: 12 }), P({ b: [-12, 49], pitch: -10, nk: 64, hd: 16 }), P({ b: [-9, 38], pitch: 2, nk: 54, hd: 36 }), P({ b: [-8, 38], pitch: 4, nk: 52, hd: 34 }), IDLE][j];
    const F = (n, dx, u) => [REST[n][0] + dx[j], u[j], n[0] === 'f' ? Math.min(60, u[j] * 5) : REST[n][2] - u[j] * 1.6]; return { ...K, tl: j > 1 && j < 6 ? 1 : 0, fN: F('fN', [0, 0, 8, 10, 8, 2, 0, 0], [0, 0, 9, 15, 11, 0, 0, 0]), fF: F('fF', [0, 0, 8, 10, 6, 1, 0, 0], [0, 0, 12, 18, 9, 0, 0, 0]), bN: F('bN', [0, 0, 5, 3, -1, 0, 0, 0], [0, 0, 2, 9, 9, 0, 0, 0]), bF: F('bF', [0, 0, 6, 4, 0, 0, 0, 0], [0, 0, 3, 11, 7, 0, 0, 0]) }; },
  antler: (j) => [m(IDLE, HOOKED, 0.3), m(IDLE, HOOKED, 0.75), HOOKED, P({ b: [-18, 37.4], pitch: -18, hd: 41 }, HOOKED), P({ b: [-19, 37], pitch: -19, nk: 67, hd: 42, jaw: 11 }, HOOKED), P({ cof: 12 }, m(HOOKED, GORE1, 0.55)), P({ cof: 27, slip: 7 }, GORE1), P({ cof: 38, slip: 8 }, GORE2), P({ cof: 54, slip: 9 }, GORE3), P({ cof: 52 }, m(GORE3, TOSS, 0.6)), P({ cof: 30 }, TOSS), P({ cof: 10 }, m(TOSS, IDLE, 0.45)), P({ cof: -3 }, m(TOSS, IDLE, 0.8)), IDLE][j],
  bier: (j) => [m(IDLE, REAR, 0.2), m(IDLE, REAR, 0.55), m(IDLE, REAR, 0.9), REAR, P({ b: [-11, 49], pitch: -41, nk: 66, hd: -4, jaw: 24 }, REAR), m(REAR, DROP1, 0.6), DROP1, DROP2, DROP3, P({ b: [2, 37.4], nk: 16, hd: 97 }, DROP3), m(DROP3, IDLE, 0.3), m(DROP3, IDLE, 0.62), m(DROP3, IDLE, 0.86), IDLE][j],
  clutch: (j) => ({ ...[m(IDLE, LISTEN, 0.35), m(IDLE, LISTEN, 0.8), LISTEN, P({ hd: 48, yaw: 44 }, LISTEN), P({ b: [-13, 38.4], hd: 50, yaw: 45, jaw: 11 }, LISTEN), m(LISTEN, REACH, 0.55), REACH, P({ b: [-2, 39.6], nk: 24, hd: 58 }, REACH), P({ b: [-2, 40], nk: 25, hd: 56 }, REACH), m(REACH, LISTEN, 0.4), m(REACH, LISTEN, 0.8), m(LISTEN, IDLE, 0.4), m(LISTEN, IDLE, 0.8), IDLE][j], arm: [0, PEEP(6), PEEP(23, 1.5), PEEP(25, 1.65), PEEP(26, 1.8), [57, -84, 0.5], [81, -47, 0.1], [99, -31, 0], [95, -36, 0.9], [78, -50, 1], [62, -64, 1], PEEP(7), PEEP(-8), 0][j] || null, tie: [0, 12, 24, 26, 26, 14, 0, 0, 0, 0, 8, 6, 0, 0][j] }),
  wake: (j) => [m(IDLE, BELL, 0.2), P({ b: [-9, 40], nk: 46, hd: 40, light: 2 }), m(IDLE, BELL, 0.7), BELL, P({ hd: -19, jaw: 27, nk: 79 }, BELL), P({ hd: -20, jaw: 28, nk: 80, br: 0.6 }, BELL), P({ hd: -17, jaw: 25 }, BELL), P({ hd: -20, jaw: 28, nk: 79, br: 0.3 }, BELL), P({ hd: -15, jaw: 22, br: 0 }, BELL), m(BELL, IDLE, 0.25), m(BELL, IDLE, 0.55), m(BELL, IDLE, 0.8), IDLE, IDLE][j],
  hearse: (j) => [m(IDLE, LOW, 0.4), m(IDLE, LOW, 0.85), LOW, P({ b: [-15, 36.4], hd: 52 }, LOW), P({ b: [-16, 36], hd: 53, jaw: 9 }, LOW), P({ cof: 28, slip: 5 }, m(SPRING, FLY, 0.3)), P({ cof: 58, slip: 9 }, FLY), P({ cof: 64, slip: 9 }, TUCK), P({ cof: 68, slip: 7, b: [2, 45] }, FLY), P({ cof: 80, slip: 2 }, SKID), P({ cof: 65 }, HAULED), P({ cof: 35 }, m(HAULED, IDLE, 0.45)), P({ cof: 10 }, m(HAULED, IDLE, 0.8)), IDLE][j],
  bow: (j) => ({ ...[m(IDLE, KNEEL, 0.35), m(IDLE, KNEEL, 0.8), KNEEL, P({ b: [-20, 30.4] }, KNEEL), P({ b: [-21, 30], hd: 64 }, KNEEL), P({ b: [-20, 30.4], hd: 63, br: 1 }, KNEEL), m(KNEEL, IDLE, 0.3), m(KNEEL, IDLE, 0.7), IDLE][j], set: [0, 0.62, 1, 1, 1, 1, 0.5, 0, 0][j] ? [DOOR[0] - (j === 1 ? 4 : 0), DOOR[1], DOOR[2], DOOR[3], [0, 0.62, 1, 1, 1, 1, 0.5, 0, 0][j]] : null }),
  death: (j) => [m(IDLE, REEL, 0.8), REEL, BUCKLE, m(BUCKLE, KNEES, 0.7), KNEES, m(P({}, { ...KNEES, box: [33, -46, 4, 20, 40, 0] }), DOWN, 0.55), DOWN, m(DOWN, LAID, 0.8), P({ hd: 21, b: [-9, 12.6] }, LAID), LAID][j],
};
// where the hooves stand through a move, in the world (the steps of the move not yet taken off)
const FEET = {
  antler: { fN: [3, [6, 6, 30], 8, 8, 8, [10, 7], [30, 4], 35], fF: [19, [20, 6, 30], 21, 21, 21, 21, [32, 7], [48, 3], 51], bN: [-34, -34, -34, -34, -34, -34, [-34, 0, 60], [-20, 6], [-6, 3], -2], bF: [-22, -22, -22, -22, -22, [-22, 0, 58], [-12, 6], [4, 3], 10] },
  bier: { fN: [3, [8, 9, 30], [17, 24, 52], [21, 30, 58], [21, 31, 60], [24, 26, 44], [22, 9, 20], 17, 17, 17, 17, [15, 3], 14], fF: [19, [23, 13, 26], [30, 31, 40], [32, 37, 40], [32, 38, 42], [34, 30, 30], [33, 12, 14], 32, 32, 32, 32, 32, [31, 3], 30], bN: [-34, [-31, 3], -27, -27, -27, -27, -27, -27, -27, -27, [-25, 3], -23], bF: [-22, -22, [-18, 3], -14, -14, -14, -14, -14, -14, -14, -14, -14, [-12, 3], -11] },
  hearse: { local: 1, fN: [3, [10, 9, 50], [0, 0, 10], [10, 9, 50], [-1, 0, 12], [16, 17, 70], [34, 13, 18], [4, 0, 14], [34, 12, 20], [25, 0, -8], [25, 0, -6], [18, 3, 14], [8, 4, 20], 3], fF: [19, 19, 19, 19, 19, [26, 22, 56], [42, 17, 8], [15, 4, 20], [42, 16, 8], [34, 0, -8], [34, 0, -6], 32, [25, 4, 20], 19], bN: [-34, -34, -35, -36, -36, [-46, 0, 48], [-52, 13, 30], [-20, 12, 62], [-50, 10, 34], [-19, 0, 88], [-19, 0, 86], -22, [-30, 3], -34], bF: [-22, -22, -23, -24, -24, [-37, 2, 46], [-46, 17, 28], [-9, 8, 72], [-44, 14, 32], [-8, 0, 86], [-8, 0, 84], -11, [-18, 3], -22] },
  bow: { fN: [[-6, 5], -19, -17, -16, -16, -16, -16, [-15, 3], -15], fF: [19, [8, 6], 3, 3, 3, 3, 3, 1, 1], bN: [[-42, 5], -52], bF: [-22, [-34, 5], -40] },
  hurt: { fN: [[4, 5], [6, 8], [5, 5], 3, 3], fF: [19], bN: [-34, [-37, 3], -38, [-36, 2], -34], bF: [-22] },
  death: { fN: [[5, 5], [7, 8], 6, [6, 0, 20], [4, 0, 40], [3, 0, 70], [2, 0, 80], [2, 0, 82], [2, 0, 82], [2, 0, 82]], fF: [19, 19, 18, [16, 0, 24], [15, 0, 44], [15, 0, 70], [14, 0, 80], [14, 0, 82], [14, 0, 82], [14, 0, 82]], bN: [-34, -36, -36, -35, [-33, 0, 60], [-22, 0, 26], [-12, 0, 8], [-11, 0, 5], [-11, 0, 5], [-11, 0, 5]], bF: [-22, -22, -22, -22, [-20, 0, 56], [-10, 0, 24], [-1, 0, 8], [0, 0, 5], [0, 0, 5], [0, 0, 5]] },
};
const SELF = new Set(['march', 'turn', 'dodge']);

// ---------------------------------------------------------------- the whole clip at once: the poses, then what hangs from them
const LEAN = 31;      // (the box stands plumb on him when his face lies so far below level)
function clip(name, fr) {
  let go = 0; const keys = fr.map((f, j) => { go += f.adv; const p = { ...CLIPS[name](j, f) }, F = FEET[name]; if (!SELF.has(name)) for (const n of ['fN', 'fF', 'bN', 'bF']) { const q = foot(n, F?.[n] ?? [REST[n][0]], j); p[n] = [q[0] - (F && !F.local ? go : 0), q[1], q[2]]; } return p; });
  const loop = name === 'idle' || name === 'march', T = fr.map((f, j) => ({ d: f.d, adv: loop ? f.adv : f.adv, x: solve(keys[j]).neck.at(12, 0)[0], y: 0 }));
  let pre = 0, K = keys, all = T; if (name === 'halt') { const M = CLIPS.march, w = movement(k1, plan).march.frames; K = [...w, ...w].map((f) => M(f.j, f)); all = [...K.map((p, i) => ({ d: 3, adv: 4, x: solve(p).neck.at(12, 0)[0] })), ...T]; pre = K.length; K = [...K, ...keys]; }
  const want = K.map((p) => p.hd - LEAN - p.lag), rest = IDLE.hd - LEAN - IDLE.lag, was = follows(want, all, loop, { w: name === 'antler' || name === 'bier' || name === 'hearse' ? 0.34 : 0.19, z: 0.3, push: 2.2, from: loop ? null : rest }), bl = hangs(all, loop, { len: 13, g: 0.2, drag: 0.05 }), rp = hangs(all, loop, { len: 20, g: 0.2, drag: 0.07 });
  const home = loop || name === 'death' ? null : posesOf('idle')[0], n = keys.length, coffin = (p) => p.hd - LEAN - p.lag;
  return keys.map((p, j) => { const i = pre + j; if (p.box) return { ...p, bl: 0, rp: 0 }; const e = home ? [0, 0.45, 0.8, 1][Math.max(0, j - n + 4)] : 0;      // (all that hangs is home again when the clip is: over its last three keys)
    if (p.cof !== undefined) return { ...p, lag: p.hd - LEAN - p.cof, bl: lerp(bl[i], home?.bl ?? 0, e), rp: lerp(rp[i] - 4, home?.rp ?? 0, e) };
    const late = clamp(want[i] - was[i], -15, 15), hd = p.hd - late * 0.28, nk = p.nk + late * 0.12; const cof = lerp(p.hd - LEAN - p.lag - late, home ? coffin(home) : 0, e); return { ...p, hd, nk, lag: hd - LEAN - cof, bl: lerp(bl[i] + (p.pitch < -12 ? -p.pitch * 0.2 : 0), home?.bl ?? 0, e), rp: lerp(rp[i] - 4, home?.rp ?? 0, e) + (p.tie || 0) }; });
}
const k1 = company(cast.find((r) => r[0] === 1), art), CL = movement(k1, plan), memo = {};
export const posesOf = (name) => (memo[name] ??= clip(name, CL[name].frames));
// the way a point of him has come since the key before (that key's own step taken off it)
const way = (A, B, adv, at, w, R, t0 = 0.1, up = 2) => { const pts = []; for (let i = 0; i <= 7; i++) { const t = lerp(t0, 1, i / 7), q = at(solve(mixP(A, B, t))); pts.push([q[0] - (1 - t) * adv, Math.min(-2, q[1]), q[2]]); } return { pts, w, R, up }; };

// ---------------------------------------------------------------- where each blow lands. The first Stag's own slices for the three blows he had, cut to what is drawn
const HITS = {
  antler: { 6: [[30, -57, 16, 16], [39, -63, 16, 16], [47, -69, 16, 16], [56, -74, 16, 16], [66, -75, 12, 12]], 7: [[34, -50, 16, 16], [43, -53, 16, 16], [53, -56, 16, 16], [62, -59, 16, 16], [72, -58, 12, 12]], 8: [[34, -50, 16, 16], [43, -53, 16, 16], [53, -56, 16, 16], [62, -59, 16, 16], [72, -58, 12, 12]] },   // (its last key no lower than the one before: a man who is down on his heels lets it go over him)
  bier: { 6: [[33, -68, 18, 18], [42, -73, 18, 18], [51, -78, 18, 18], [59, -82, 18, 18]], 7: [[36, -59, 18, 18], [46, -60, 18, 18], [55, -61, 18, 18], [65, -62, 18, 18]], 8: [[36, -54, 18, 18], [46, -55, 18, 18], [55, -57, 18, 18], [65, -58, 18, 18]] },
  clutch: { 6: [[50, -64, 12, 12], [57, -61, 12, 12], [63, -58, 12, 12], [70, -55, 12, 12], [76, -52, 12, 12]], 7: [[61, -55, 12, 12], [69, -51, 12, 12], [77, -46, 12, 12], [85, -42, 12, 12], [93, -38, 12, 12]], 8: [[59, -58, 12, 12], [66, -54, 12, 12], [74, -50, 12, 12], [81, -46, 12, 12], [89, -42, 12, 12]] },
  // the charge: brow, box and tines, at the height of a man's belly and breast: a jump clears it
  hearse: { 6: [[30, -42, 20, 26], [50, -42, 20, 20], [70, -42, 16, 14]], 7: [[30, -42, 20, 28], [50, -42, 20, 20], [70, -42, 16, 14]], 8: [[30, -42, 20, 26], [50, -42, 20, 20], [70, -42, 16, 14]] },   // (no higher than a man can jump)
};
export function cutTo(boxes, F) {      // no box where nothing is drawn, and none past the end of what is
  const { img, ox, oy } = F, out = []; for (const [x, y, w, h] of boxes) { let hi = -999, n = 0; for (let Y = Math.max(0, y + oy); Y < Math.min(img.h, y + h + oy); Y++) for (let X = Math.max(0, x + ox); X < Math.min(img.w, x + w + ox); X++) if (img.d[Y * img.w + X]) { n++; if (X - ox > hi) hi = X - ox; } if (n < 6) continue; const e = Math.min(w, hi + 2 - x); if (e > 3) out.push([x, y, e, h]); } return out;
}
// ---------------------------------------------------------------- a key
export function draw(k, f) {
  const name = f.name, j = f.j, all = posesOf(name), p = { ...all[j] }, was = all[Math.max(0, j - 1)], tine = (s) => (S) => S.rack.at(8, 39, 29 * s), top = (S) => S.box.at(0, 42, 3), W_ = (p.way = []);
  if (name === 'antler' && j >= 6 && j <= 8) W_.push(way(was, p, f.adv, tine(-1), 4, TINE, 0.15), way(was, p, f.adv, tine(1), 3, TINE, 0.3));
  if (name === 'antler' && j === 9) W_.push(way(was, p, f.adv, tine(-1), 3, TINE, 0.3));
  if (name === 'bier' && j >= 6 && j <= 7) W_.push(way(was, p, f.adv, (S) => S.box.at(-3, 43, 3), 7, BOX, 0.05), way(was, p, f.adv, tine(-1), 4, TINE, 0.3));
  if (name === 'hearse' && j >= 5 && j <= 8) for (const [a, w, u, R] of [[tine(-1), 3, 26, TINE], [tine(1), 3, 20, TINE], [(S) => S.box.at(-7, 41, 3), 3, 24, BOX]]) { const q = a(solve(p)); W_.push({ pts: [0, 1, 2, 3].map((i) => [q[0] - u * (1 - i / 3) - 2, q[1] + (1 - i / 3) * (j === 7 ? -3 : 2), q[2]]), w, R, up: 2 }); }
  const { F, S } = paint(p), L = F.img, { fr, neck, box, rack } = S;
  const dust = (x, n, i) => { for (const [dx, r] of [[0, n], [-n * 1.1, n * 0.7], [n * 1.1, n * 0.6]]) puff(L, F, x + dx, r, i); };
  if (name === 'bier' && (j === 7 || j === 8)) { dust(p.fN[0] - 5, 5, j); dust(p.fF[0] + 7, 5, j + 1); }
  if (name === 'hearse') { if (j === 2 || j === 4) dust(p.fN[0] - 7, 4, j); if (j === 5) dust(p.bN[0] - 5, 6, 1); if (j === 9 || j === 10) dust(p.fF[0] + 9, j === 9 ? 6 : 4, j); }
  if (name === 'bow' && j === 2) dust(DOOR[0], 5, 1); if (name === 'dodge' && j === 5) dust(p.bN[0] - 3, 4, 1); if (name === 'death' && (j === 6 || j === 7)) { dust(j === 6 ? 14 : 66, 5, j); dust(-34, 4, j); }
  const boxes = f.live ? cutTo(HITS[name]?.[j] || [], F) : [], x0 = fr.at(-24, 0)[0], n5 = neck.at(p.nl * 0.6, 0), x1 = name === 'bow' && j > 0 && j < 6 ? 47 : Math.max(fr.at(18, 0)[0], n5[0]) + 3,   // (his ward: he can be struck on the face of the box)
    y0 = Math.min(fr.at(8, 11)[1], neck.at(p.nl * 0.45, 3)[1]) - 2, low = -Math.min(5, -y0 - 6);
  const tip = name === 'antler' || name === 'hearse' ? rack.at(8, 39, -29) : name === 'bier' ? (j > 6 ? [p.fF[0] + 6, -3] : box.at(0, 40, 0)) : name === 'clutch' ? S.hand || box.at(8, 27, 6) : name === 'wake' ? S.head.at(22, -2) : box.at(0, 38, 0);
  return { F, boxes, tip: [tip[0], Math.min(-4, tip[1])], body: [x0, y0, x1 - x0, low - y0], anch: { w0: box.at(9, 34, 0), w1: box.at(10, 26, 0), w2: box.at(8, 17, 0), ward: box.at(4, 22, 6), bell: S.bell, foot: box.at(0, 0, 0) } };
}
const DUST = [PAL.ENV.earth[3], PAL.ENV.earth[4], PAL.ENV.earth[5]];
function puff(L, F, x, r, i) { const h = Math.max(2, r * (i & 1 ? 0.9 : 0.7)); for (let y = 0; y < h; y++) { const w = Math.round(r * Math.sqrt(1 - (y / h) ** 2)); for (let u = -w; u <= w; u++) { const X = Math.round(x + u) + F.ox, Y = F.oy - 1 - y; if (X < 2 || X > L.w - 3 || L.d[Y * L.w + X]) continue; L.d[Y * L.w + X] = DUST[y > h * 0.6 ? 2 : u > w * 0.2 ? 1 : 0]; } } }

// ---------------------------------------------------------------- what leaves the coffin: the corpse-lights
const WISPS = [`
  ....................
  ...........bccb.....
  ..........bcdddcb...
  ...a....abcddddddb..
  ..aabbabbcdmmddmmc..
  .aabbbbbccdmmddmmc..
  ..aabbbbbcdddddddc..
  ....aab.abcdmdmdcb..
  ..........bcdddcb...
  ...........bccb.....
  ....................`, `
  ....................
  ..a........bccb.....
  .aab......bcdddcb...
  ..abba..abcddddddb..
  ...abbbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  .aabbbbbbcdddddddc..
  ...aa...abcdmdmdcb..
  ..........bcdddcb...
  ...........bccb.....
  ....................`, `
  ....................
  ...........bccb.....
  ..........bcdddcb...
  ....aa..abcddddddb..
  .aabbbbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  ...abbbbbcdddddddc..
  ..abba..abcdmdmdcb..
  .aab......bcdddcb...
  ..a........bccb.....
  ....................`, `
  ....................
  ...........bccb.....
  .....a....bcdddcb...
  ....aab.abcddddddb..
  ...aabbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  ...aabbbbcdddddddc..
  ....aab.abcdmdmdcb..
  .....a....bcdddcb...
  ...........bccb.....
  ....................`];
const WPAL = { a: SOUL[2], b: SOUL[3], c: SOUL[4], d: SOUL[5], m: SOUL[0] };
export function props(atlas) {
  WISPS.forEach((px, i) => { const g = grid(px, WPAL), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); atlas.add('wisp' + i, im, { ox: 14, oy: 6 }); if (i < 3) atlas.add('shot' + i, im, { ox: 14, oy: 6 }); });
}
