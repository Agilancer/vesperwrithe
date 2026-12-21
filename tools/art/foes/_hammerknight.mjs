// The Hammer Knight (kind `hammerknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The siege-
// breaker, the heaviest of the line: black steel grown a tenth and half as broad again, a great gorget and great
// pauldrons, a moss surcoat skirt, a barrel great helm with two short bull's horns of bone curling forward off its crown
// and the oath-light in its slit. His war hammer is as long as a man is tall: a squared head with a flared face and a
// beak behind, langets down the haft, a rondel over the fist. He leans on it head down at your feet, heaves it high
// behind him and brings it down on the flags so the floor carries the blow to you. Timing, boxes and events are the old
// clips' to the tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, FG, LE, WD, SM, f, add, sub, len, lerp, unit, neg, dot2, perp, clamp, bayer, ribbon, local, bar, blend, L2 } from './_plate.mjs';

const BK = FG.black, MS = FG.moss, HN = FG.porcelain, K = 1.1;
// ---- the great helm: 0-6 black steel, k the slit and the breaths, e E c the oath-light, u p q r s t the horns (bone, dark
// to light). The near horn is set in a socket on the side of the helm at the brow, three above the slit: three thick at
// the root, it runs back past the nape thinning to two, turns up behind the crown and curls forward to a one-pixel point
// four over it, lit along its top and front, dark beneath and behind (open in front, never a ring). The far horn is the same curve a step darker: only its tip shows, rising from
// behind the crown
const HELM = { at: [9, 18], mt: [9, 5], shear: 0.16, pal: { u: HN[0], p: HN[1], q: HN[2], r: HN[3], s: HN[4], t: HN[5] }, g: [
  '..................',
  '....rq............',
  '...s..............',
  '..ps....qp........',
  '..pr...uq.........',
  '..prs1223344455...',
  '...psssss2445556..',
  '...11pprr2445556..',
  '...1122pp2445556..',
  '...1122334444556..',
  '...11223kkkkeEek..',
  '...1122334444c56..',
  '...1122334444556..',
  '...112233444k5k6..',
  '...112233444k5k6..',
  '...1122334444556..',
  '...1122334444455..',
  '....11223333344...',
  '....0112222222211.'] };
// sabatons cut for his foot: broad, heavy, a deep instep
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.2445511....', '.23445565...', '.2334455665.', '12334455566.'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the war hammer: fist to the middle of the head HL; the butt and its cap GB behind the near fist
const HL = 35, GB = 10, WLEN = HL;
function hammer(L, h, u, p) {
  // the face leads the stroke (on the side the haft turns toward); at rest he has rolled the haft in his fists so the face
  // looks at you and the beak back at him (p.rev)
  const n = p.rev ? neg(perp(u)) : perp(u);
  // the haft: dark ash lit along one side, bound in leather below the fists, a steel cap on the butt, langets up to the head
  bar(L, h, u, -GB, HL - 4, 1.2, (t, s) => {
    if (t < -GB + 1.4) return BK[s > 0 ? 5 : 3];                                                       // the butt cap
    if (t < -1) return LE[s > 0.4 ? 3 : s > -0.5 ? 2 : 1];                                           // the leather grip
    if (t > HL - 13 && Math.abs(s) > 0.5) return BK[s > 0 ? 5 : 2];                                  // langets
    return WD[s > 0.4 ? 3 : s > -0.5 ? 2 : 1];
  });
  // the rondel over the near fist: a steel disc edge-on
  bar(L, add(h, u, 2.2), u, 0, 1, 2.4, (t, s) => BK[t > 0.5 ? 2 : s > 1.2 ? 6 : s > -0.8 ? 4 : 2]);
  // the head, in its own space: a along the haft, b across it (+ the face, - the beak)
  const lu = u[0] * L2[0] + u[1] * L2[1], ln = n[0] * L2[0] + n[1] * L2[1], q0 = add(h, u, HL);
  local(L, q0, u, n, 23, (a, b) => {
    a /= 1.5; b /= 1.5;   // (the maul's head half as big again: a siege-breaker's, on the same haft)
    const blk = Math.abs(a) <= 4.6 && b >= -3 && b <= 6.8;                                     // the squared block, its face flat
    const bw = lerp(2.4, 0.6, (-3 - b) / 4.6), bk = b < -3 && b > -7.6 && Math.abs(a) < bw;   // the beak, straight and short
    if (!blk && !bk) return 0;
    const towA = (lu >= 0) === (a > 0);
    if (bk) { const s = a * (lu >= 0 ? 1 : -1); return BK[s > bw - 1 ? 5 : s < -bw + 0.9 ? 1 : 3]; }
    if (b > 5.6) return BK[towA ? 6 : 5];                                                       // the striking face
    if (b > 4.8) return BK[1];                                                                  // the line behind it
    // banded light: the edges toward the light bright, the others dark, the body between
    const dA = lu >= 0 ? 4.6 - a : a + 4.6, dAo = lu >= 0 ? a + 4.6 : 4.6 - a, dB = ln >= 0 ? 4.8 - b : b + 3, dBo = ln >= 0 ? b + 3 : 4.8 - b;
    if (dA < 1 && dB < 2) return BK[6];
    if (dA < 1 || dB < 1) return BK[5];
    if (dAo < 1 || dBo < 1) return BK[1];
    if (dA < 2.4 || dB < 2.4) return BK[4];
    return BK[3];
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'hammerknight', drop: ['back', 'skirt', 'front'], Z: 1.45, M: AT.FG.black, legLift: 1, trim: AT.FG.brass, cloth: AT.FG.moss, hf: 3, chest: 1.12, pauld: { k: 'haute', s: 1.12 },
  tabard: { ramp: AT.FG.moss, len: 16, w: 8, hem: AT.FG.brass }, tail: { ramp: AT.FG.moss, len: 24, w: 14, hem: AT.FG.brass },
  helmGrid: { at: [8, 15], mt: [6, 5], g: [
    '.6............56..',
    '.56..........456..',
    '.456........3456..',
    '..345......3455...',
    '..2345....34554...',
    '...23444455554....',
    '...2334556666543..',
    '..233445566666543.',
    '..2334gggggghhi54.',
    '..223kkkkkkceEek5.',
    '..223344555666655.',
    '..1223344k5k5k65..',
    '..12233445555554..',
    '..1122334k5k5k4...',
    '...11223344443....',
    '....112233333.....'] } };
const R = plateRig({
  M: BK, k: K, wide: 1.3, chest: 1.06, armW: 1.04, rim: 5, helm: HELM, sab: SAB, pauldron: 0, neck: 0.4,
  shN: -0.2, shF: 2.2,
  stand: { hip: [0, 33], lean: 4, curl: 2, anT: [14, 35], w: 26, both: -6, fn: [7, 0, 0], ff: [-7, 0, 0], rev: 1 },
  wlen: WLEN,
  springs: { tb: ['hip', 0.07, 0.22, 1.4, 0.7] },
  weapon: hammer,
  // the breastplate in two planes, lit upper front and shadowed lower back, the edge between them slanting up to the back;
  // the great gorget one standing collar over it, lit along its front, a dark line where it laps the breastplate. Below the
  // belt the faulds are the rig's
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl + 0.9) return undefined;
    if (u > 15.4) return u < 16 ? BK[1] : BK[db < 1 ? 1 : df < 2.6 ? 5 : 3];
    const lit = u + v * 0.55 > 11.2;
    if (db < 1) return BK[1];
    if (df < 1) return BK[lit ? 5 : 3];
    return BK[lit ? 4 : 2];
  },
  // the surcoat skirt: moss, front and back panels slit at the side, a dark hem; the back panel lags the hip
  back: (L, { T, g, p }) => skirtPanel(L, T, g, p, -1),
  skirt: (L, { T, g, p }) => skirtPanel(L, T, g, p, 1),
  skirtSep: MS[0], backSep: MS[0],
  // the head's path under the hammer, the helm and the near arm; the great pauldron over the near arm
  crest: (L, { T, p }) => { if (p.path) drawPath(L, T, p.path); },
  front: (L, { T, g }) => pauldron(L, T, g),
  ...armiger(ARMS),
});
// ---- the great pauldron (the rig's is off): one deep cop over the near shoulder, carried half by the arm and half by the
// chest, in two planes (lit upper front, shadowed lower back), a lit rim along its front and a dark lip turned under
function pauldron(L, T, g) {
  const a = g.armN, ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  const z = 1.3;
  local(L, T(add(a.sh, ax, -0.6)), ax, n, 10 * z, (A, Bq) => {
    const aa = A / z, b = Bq / z, half = aa < 0 ? 5.2 * Math.sqrt(Math.max(0, 1 - (aa / 4.2) ** 2)) : 5.2 - aa * 0.25;
    if (aa < -4.2 || aa > 5 || Math.abs(b) > half) return 0;
    if (aa > 4.2) return BK[1];
    const lit = b * 0.8 - aa * 0.5 > -0.8;
    if (lit && b > 0 && (half - b) * z < 1) return BK[5];
    if (!lit && b < 0 && (half + b) * z < 1) return BK[1];
    return BK[lit ? 4 : 2];
  });
}
function skirtPanel(L, T, g, p, side) {
  const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.6, side > 0 ? 2 : -2.6), ln = 12.5 * K, lag = side > 0 ? 0.8 : 1.1;
  const b = add(a, [side * 0.6 - sw * lag, ln]), m = add(a, [side * 0.8 - sw * lag * 0.35, ln * 0.5]);
  ribbon(L, [T(a), T(m), T(b)], side > 0 ? [7.4, 8, 8.8] : [7, 7.8, 8.6], (s, uu) => {
    if (uu > ln - 1.5) return MS[s < -0.3 ? 0 : 1];                         // the hem, turned under
    if (side < 0) return MS[s > 0.5 ? 2 : 1];
    if (s > 0.6) return MS[3];
    if (s < -0.55) return MS[1];
    if (Math.abs(s - 0.1) < 0.17 && uu > 3) return MS[1];                // a fold down the front
    return MS[2];
  }, { flat: true });
}
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// ---- the head's path: a blunt head leaves no blade's fan from the fist, only the band it swept about the near shoulder,
// from where it was the frame before to where it is, as deep as the head is long, its outer edge easing from the one
// radius to the other. Mostly dither, thickening toward the head; solid only as a rim a pixel or two wide along the
// head's outer path, the rim broken where the sweep began
const HE = 5.5;
function pathOf(pa, pb, tail = 0.3) {
  const c = solve(pb).shN, ta = tipOf(pa, HL + HE), tb = tipOf(pb, HL + HE);
  const a0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < a0) a1 += Math.PI * 2;                                   // clockwise on screen: back, over the top, forward, down
  return { c, a0, a1, ra: len(sub(ta, c)), rb: len(sub(tb, c)), w: 2 * HE, tail };
}
function drawPath(L, T, fp) {
  const c = T(fp.c), R1 = Math.max(fp.ra, fp.rb) + 1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx);
    while (an < fp.a0) an += Math.PI * 2; while (an > fp.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fp.a0) / (fp.a1 - fp.a0); if (t > 1) continue;
    const d = lerp(fp.ra, fp.rb, t) - r; if (d < 0 || d > fp.w) continue;
    const bz = bayer(x, y); let col = 0;
    if (d < (t > 0.6 ? 2 : 1)) col = t > fp.tail ? SM[t > 0.7 ? 3 : 2] : bz < (t / fp.tail) ** 1.6 * 0.72 ? SM[2] : 0;   // the rim, broken at the tail
    else { const v = t ** 1.3 * (1 - (d - 1) / fp.w) * 0.62; if (bz < v) col = SM[d < 4 && t > 0.5 ? 1 : 0]; }
    if (col) L.px(x, y, col);
  }
}

function anims() {
  // idle: he leans on the hammer, its head on the flags before his front foot, both fists on the haft at his belt. Only the
  // breath in the plate, the helm and the light in the slit move
  const idle = { loop: true, frames: [f(17, P({})), f(17, P({ hy: -1, eye: 1 })), f(17, P({ hip: [0, 32.5], hy: -1, ht: 3, eye: 1 })), f(17, P({ hip: [0, 32.5], ht: 3 }))] };
  // walk: a heavy tread, long on the planted leg; the hammer carried before him with its head a hand off the floor (the
  // fists held still, so the head goes on at the pace of the feet), the shoulders rolling over each step and the skirt a
  // beat behind
  const bob = [0, -1, -1, 0, 0, -1, -1, 0], durs = [9, 8, 7, 8, 9, 8, 7, 8], W = { adv: 2, x0: 7, lift: [2.6, 4.4, 2.2] };
  const roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(durs[i], P({ hip: [0, 33 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [14, 38 + bob[(i + 7) % 8]], w: 24, both: -6, ht: i % 4 === 0 ? 3 : 0 }), { adv: 2 })) };
  // the pound: the head heaved up off the floor; hung high behind his horns with his body coiled under it (the tell); over
  // the top in one stroke; down on the flags in front of him, his weight following it; held there; then up again, the
  // haft rolled in his fists to turn the face back to you, the front foot lifted off the flags and set down where it
  // stands at rest
  const p0 = P({ hip: [-1, 33], lean: -2, anT: [12, 50], w: 140, both: -6, ht: -2, rev: 0 });
  const p1 = P({ hip: [-3, 32], lean: -12, curl: -8, tw: -0.6, anT: [-11, 56], w: 226, both: -6, fn: [8, 2, -12], ff: [-7, 0, 0], ht: -8, eye: 1, rev: 0 });
  const p2 = P({ hip: [1, 33], lean: 4, tw: 0.2, anT: [12, 64], w: 162, both: -6, fn: [11, 2, -6], ff: [-9, 0, 10], rev: 0 });
  const p3 = P({ hip: [4, 26], lean: 30, curl: 10, tw: 0.9, anT: [30, 22], w: 63, both: -6, fn: [12, 0, 0], ff: [-10, 1.5, 22], ht: 6, rev: 0 });
  const p4 = P({ hip: [4, 25.5], lean: 31, curl: 11, tw: 0.9, anT: [30, 21], w: 63, both: -6, fn: [12, 0, 0], ff: [-10, 1.5, 22], ht: 10, rev: 0 });
  const p5 = P({ hip: [2, 30], lean: 14, curl: 4, tw: 0.4, anT: [22, 30], w: 45, both: -6, fn: [9.5, 2, -6], ff: [-8, 0.5, 8], ht: 4 });
  const rest = solve(P({})).armN.hand;           // where the fists come to at rest (the arm at its stretch), so f6 sets the head down where idle has it
  const p6 = { ...mix(p5, GUARD, 0.6), anT: [rest[0], -rest[1]], fn: [7, 0, 0], ff: [-7, 0, 0], w: 26, both: -6, rev: 1 };
  const pound = { loop: false, frames: [
    f(8, p0), f(20, p1),
    f(3, { ...p2, path: pathOf(p1, p2, 0.5) }, { hit: [-23, -105, 64, 56] }),
    f(4, { ...p3, path: pathOf(p2, p3) }, { hit: [19, -81, 50, 69], ev: 'quake', pt: [63, -18] }),
    f(18, p4), f(12, p5), f(8, p6),
  ] };
  // hurt: the blow rocks the whole mass of him back, the helm snapped up, the hammer's head dragged a pace over the flags
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 33], lean: -9, curl: -5, anT: [12, 40], w: 12, ht: -14, fn: [7, 2, -12] })),
    f(8, P({ hip: [-1, 33], lean: 1, curl: 1, anT: [14, 36], w: 26, ht: -4 })),
  ] };
  // death: he leans on the hammer like a crutch, its head on the flags and his fists on its butt (the haft upright, so the
  // fists stay at its top however low he sinks); its head skids out, it tips and he comes down face first across its
  // haft; the helm is knocked off over the head and rolls onto one horn
  const open = { wn: null, hn: 'open', hf: 'open' };
  const crutch = (o) => P({ w: 0, both: -6, ...o });
  const flat = { ...open, floorW: [3, 1.5, 90], floorBack: 1 };
  const death = collapse({
    reel: P({ hip: [-3, 33], lean: -10, curl: -6, anT: [12, 41], w: 10, ht: -12, fn: [7, 2.5, -16] }),
    stagger: crutch({ hip: [-2, 32], lean: 14, curl: 8, anT: [12, 40], fn: [6, 0, 0], ff: [-9, 0, 0], ht: 10, eye: 2 }),
    buckle: crutch({ hip: [-2, 27], lean: 22, curl: 8, anT: [12, 40], fn: [8, 0, 0], ff: [-11, 1, 18], ht: 16, eye: 2 }),
    kneel: crutch({ hip: [-3, 21], lean: 26, curl: 10, anT: [11, 40], fn: [9, 0, 0], ff: [-14, 1, 40], ht: 22, eye: 3 }),
    sink: [
      P({ ...open, floorW: [0, 21, 63], floorBack: 1, hip: [-2, 17], lean: 56, curl: 10, an: [80, 10], af: [90, 10], fn: [8, 0, 0], ff: [-15, 0.5, 60] }),
      P({ ...flat, hip: [-3, 11], lean: 72, curl: 6, an: [98, 4], af: [104, 4], fn: [0, 0.2, 70], ff: [-18, 0.2, 76] }),
    ],
    heap: P({ ...flat, hip: [-5, 7], lean: 86, curl: 2, an: [96, 2], af: [102, 2], fn: [-33, 0.2, 82], ff: [-37, 0.2, 82], eye: 4 }),
    helm: [[26, 24, 'nod'], [40, 12, 'air'], [50, 4, 'side'], [53, 3, 'side'], [54, 3, 'side']], wisp: [12, 28], pts: [[16, -16], [35, -13]],
  });
  return { idle, walk, pound, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
