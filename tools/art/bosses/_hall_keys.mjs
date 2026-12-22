// The Gatewarden's moves (tools/art/bosses/hall.mjs), keyed on the figure he used to be: a hip that stands at 68 px, points in px
// from his feet (y down), angles in degrees (0 down, 90 ahead, 180 up). hall.mjs lays them on the panoply's bones.
// pose: hip, lean / curl / nod, fn / ff feet [x, y, pitch], hN the near fist, haft its angle, head the middle of the bell (or
// none: it hangs, `swing` px off plumb), headA how the bell lies, hF the far hand (`two`: on the haft, that far along it),
// shield (carried), shA its angle, glow 0..3 (the fire), fl (its flicker), flailBack (the bell behind him), smear (the bell's path)
import { dir, add } from '../rig.mjs';

const D = { HAFT: 34 };
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -68], lean: 6, curl: 4, nod: 2, fn: [14, 0, 0], ff: [-14, 0, 0], sway: 0, flare: 0, glow: 1, fl: 0 };
// the path the bell's middle takes between poses, for a smear (tail first)
export const via = (...P) => { const out = [], n = P.length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; for (let k = 0; k < 5; k++) out.push([cr(a[0], b[0], c[0], d[0], k / 5), cr(a[1], b[1], c[1], d[1], k / 5)]); } out.push(P[n]); return out; };
// sh: true while it carries the shield (the far hand on its grip): the first half of the fight. Without it the far
// hand is on the haft and the fire burns high: every clip it still has then is keyed again (baked as <clip>2)
export function anims(sh) {
  const A = {}, far = (a, b) => (sh ? { shield: true, ...a } : b), G = sh ? 1 : 2;
  // at rest: the flail held across him, the bell hanging before the shield's foot
  const pose = (o) => ({ ...BASE, hN: [22, -80], haft: 112, glow: G, ...far({ hF: [34, -72], shA: 180 }, { two: 20, lean: 9 }), ...o });
  // the far hand when a blow takes it off its work: the shield swung with the trunk, or (bare) wherever `b` says
  const sh2 = (hF, shA, b) => far({ hF, shA }, b);
  // the empty suit settles on its hips and the settle runs up it: the hips first, the cuirass a frame after, the
  // shoulders (and the arms on them) a frame after that, the helm last; then it draws itself up again the same way
  const SET = [0, 0.55, 1, 1, 0.55, 0], w = (i, lag) => SET[(i - lag + 6) % 6];
  A.idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(11, pose({ hip: [0, -68 + 2.6 * w(i, 0)], curl: 4 + 2.4 * w(i, 1), nod: 2 + 4 * w(i, 3), sway: [0, 0.4, 1, 1.4, 1, 0.4][i], swing: [0, 2, 3, 1.5, -1, -2][i], fl: i % 3, hN: [22 - w(i, 2), -80 + 2.4 * w(i, 2)], ...sh2([34 - w(i, 2), -72 + 2.4 * w(i, 2)], 180, {}) }))) };
  // ---- the walk: heavy, six pixels a frame under a planted foot, the bell swinging on its chain, the tabard behind
  const PLN = [12, 6, 0, -6, -12], SWG = [[-8, -6, 18], [1, -10, 4], [10, -4, -10]], foot = (i) => (i < 5 ? [PLN[i], 0, i === 0 ? -6 : i === 4 ? 10 : 0] : SWG[i - 5]);
  const BOB = [-65.4, -66.6, -68.4, -67.4, -65.4, -66.6, -68.4, -67.4];
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: BOB.map((y, i) => f(10, pose({ hip: [1, y], lean: (sh ? 8 : 11) + [2, 1, -1, 0, 2, 1, -1, 0][i], curl: 4 + [3, 1, 0, 1, -1, 0, 1, 2][i], nod: 2 + (i % 4 === 0 ? 3 : 0), fn: foot(i), ff: foot((i + 4) % 8), sway: [2.6, 2, 1, 1.6, 2.6, 2, 1, 1.6][i], flare: 1, swing: [5, 2, -3, -6, -5, -2, 3, 6][i], fl: i % 3, hN: [22 + [3, 1, -2, -4, -3, -1, 2, 4][i], -80 + (y + 68) + [0, -1, -2, -1, 0, 1, 2, 1][i]], haft: 112 + [-4, -2, 2, 4, 4, 2, -2, -4][i], ...sh2([34 + [-2, -1, 1, 2, 2, 1, -1, -2][i], -72 + (y + 68) * 0.7], 180 + [2, 1, -1, -2, -2, -1, 1, 2][i], {}) }))) };
  // ---- the whirl and the slam: the bell swung round over the helm (the tell), then brought over and down ahead of him.
  // The bell goes round in a level circle on its chain, eight frames a turn: behind him, over the far side of the helm
  // (higher: the circle leans toward us, and it passes behind the figure), before him, across the near side (lower, in
  // front of the helm); the chain pulled straight, its links crowding where it is seen end on; the trunk turns under it;
  // each frame carries a short hard smear along the arc the bell has just swept
  const orbit = (th) => [-52 * Math.cos(th), -3 - 11 * Math.sin(th)];   // the bell's middle from the haft's end (th 0: behind him, a quarter turn: the far side)
  const whirl = (k) => { const th = (k * Math.PI) / 4, c = Math.cos(th), s = Math.sin(th), r = (v) => Math.round(v * 10) / 10;
    const hN = [r(27 - 4 * c), r(-144 - 4 * s)], ha = r(176 + 12 * c), he = add(hN, dir(ha), D.HAFT + 2), hd = add(he, orbit(th)).map(r);
    const tail = [1.4, 0.95, 0.5, 0.12].map((u) => add(he, orbit(th - (u * Math.PI) / 4)).map(r));
    const back = s > 0.01 || (s > -0.01 && c > 0);
    return pose({ hip: [r(-3 * c), r(-68 - s)], lean: r(-2 - 6 * c), curl: r(-5 - 3 * c), nod: r(-6 - 4 * c), glow: 2, fl: k % 3, hN, haft: ha, head: hd, armFront: true, fore: Math.abs(c) < 0.95, flailBack: back,
      fn: [15, 0, 0], ff: [-15, 0, 0], sway: r(3 * c + s), flare: r(1 + c), ...(back ? { smearB: via(...tail) } : { smear: via(...tail) }), smearSide: -1, smearW: 10, ...sh2([r(30 - 2 * c), r(-76 - s)], r(177 + 3 * c), {}) }); };
  A.whirlUp = { loop: false, frames: [
    f(7, pose({ hip: [-1, -65], lean: 12, curl: 8, nod: 6, hN: [20, -66], haft: 70, swing: -8, sway: -1, ...sh2([34, -70], 178, {}) })),
    f(6, pose({ hip: [-2, -68], lean: 2, curl: -2, nod: -4, glow: 2, hN: [24, -122], haft: 150, head: [-8, -112], armFront: true, flailBack: true, fn: [14, 0, 0], ff: [-14, 0, 0], sway: 2, smearB: via([50, -40], [36, -78], [4, -104], [-16, -110]), smearSide: 1, smearW: 7, ...sh2([32, -74], 178, {}) })),
    f(5, whirl(0))] };
  A.whirl = { loop: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => f(3, whirl(k))) };
  const over = pose({ hip: [-5, -68], lean: -10, curl: -8, nod: -10, glow: 2, hN: [10, -150], haft: 198, head: [-62, -166], armFront: true, flailBack: true, fn: [16, -5, -8], ff: [-15, 0, 0], sway: -3, flare: 2, ...sh2([26, -78], 184, {}) });
  const down = pose({ hip: [8, -61], lean: 24, curl: 12, nod: 4, glow: 2, hN: [44, -106], haft: 115, head: [114, -86], fn: [30, 0, -6], ff: [-17, 0, 16], sway: 4, flare: 7, smear: via([-60, -168], [-14, -206], [44, -204], [92, -160], [114, -92]), smearSide: -1, smearW: 15, ...sh2([40, -62], 170, {}) });
  const hit = pose({ hip: [12, -55], lean: 36, curl: 14, nod: 10, glow: 2, hN: [60, -50], haft: 72, head: [120, -14], headA: 62, fn: [34, 0, -8], ff: [-17, 0, 22], sway: 5, flare: 9, smear: via([112, -100], [122, -64], [121, -24]), smearSide: -1, smearW: 11, ...sh2([44, -56], 164, {}) });
  const settle = pose({ hip: [13, -51], lean: 41, curl: 17, nod: 15, hN: [61, -44], haft: 76, head: [121, -13], headA: 90, fn: [34, 0, -8], ff: [-17, 0, 24], sway: 2, flare: 3, ...sh2([45, -53], 162, {}) });
  const lie = pose({ hip: [12, -54], lean: 37, curl: 14, nod: 12, hN: [58, -50], haft: 74, head: [121, -13], headA: 90, fn: [34, 0, -8], ff: [-17, 0, 22], sway: -1, ...sh2([44, -55], 164, {}) });
  A.slam = { loop: false, extra: { active: [1, 2] }, frames: [f(6, over), f(3, down), f(3, hit), f(4, settle), f(6, lie)] };
  // stuck: it heaves on the chain from the hips, the trunk rocking back, the chain drawn taut and the bell rocking up on
  // its lip, then it lets it go slack and settles to heave again
  A.slamStuck = { loop: true, frames: [f(8, lie),
    f(6, pose({ hip: [9, -55], lean: 31, curl: 10, nod: 8, hN: [52, -56], haft: 70, head: [121, -14], headA: 84, fn: [34, 0, -8], ff: [-17, 0, 22], sway: -1, ...sh2([42, -57], 166, {}) })),
    f(8, pose({ hip: [5, -56], lean: 25, curl: 6, nod: 4, hN: [46, -62], haft: 66, head: [120, -15], headA: 78, fn: [34, 0, -8], ff: [-17, 0, 22], sway: -2.4, ...sh2([38, -60], 168, {}) })),
    f(6, pose({ hip: [11, -54], lean: 36, curl: 15, nod: 14, hN: [57, -49], haft: 76, head: [121, -13], headA: 92, fn: [34, 0, -8], ff: [-17, 0, 22], sway: 0.6, ...sh2([44, -54], 163, {}) }))] };
  A.slamBack = { loop: false, frames: [
    f(7, pose({ hip: [8, -59], lean: 26, curl: 10, hN: [44, -66], haft: 84, head: [102, -13], headA: 90, fn: [28, 0, -6], ff: [-15, 0, 14], sway: -2, ...sh2([40, -62], 170, {}) })),
    f(7, pose({ hip: [4, -64], lean: 14, curl: 6, hN: [32, -82], haft: 100, head: [70, -40], fn: [18, 0, -2], ff: [-12, 0, 6], sway: -3, ...sh2([36, -68], 176, {}) })),
    f(6, pose({ hip: [1, -67], lean: 8, swing: 7, sway: -1 })), f(6, pose({ swing: -3, sway: 1 }))] };
  // ---- the low sweep: down on his haunches with the bell drawn back along the carpet behind, then round low in front
  const low = pose({ hip: [-6, -50], lean: 26, curl: 8, nod: -4, glow: 2, hN: [-16, -44], haft: 264, head: [-88, -13], headA: 270, flailBack: true, fn: [19, 0, 0], ff: [-25, 0, 18], sway: 3, ...sh2([34, -58], 174, {}) });
  A.sweepUp = { loop: false, frames: [
    f(6, pose({ hip: [-2, -63], lean: 14, curl: 6, hN: [6, -64], haft: 228, head: [-34, -44], flailBack: true, sway: 1, ...sh2([34, -68], 178, {}) })),
    f(6, pose({ hip: [-5, -55], lean: 22, curl: 8, hN: [-8, -50], haft: 252, head: [-68, -20], headA: 250, flailBack: true, fn: [16, 0, 0], ff: [-20, 0, 10], sway: 2, ...sh2([34, -62], 176, {}) })),
    f(6, low)] };
  A.sweepHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-7, -50.6], hN: [-17, -44], sway: 2.4 })] };
  A.sweep = { loop: false, extra: { active: [0] }, frames: [
    f(4, pose({ hip: [6, -52], lean: 24, curl: 6, nod: 0, glow: 2, hN: [36, -44], haft: 84, head: [102, -15], headA: 82, fn: [27, 0, -8], ff: [-19, 0, 16], sway: -4, flare: 6, smear: via([-88, -10], [-30, -5], [36, -5], [98, -13]), smearSide: 1, smearW: 9, ...sh2([42, -58], 170, {}) })),
    f(5, pose({ hip: [8, -57], lean: 16, curl: 2, nod: -4, glow: 2, hN: [44, -66], haft: 100, head: [110, -64], fn: [27, 0, -8], ff: [-17, 0, 14], sway: -4, flare: 4, smear: via([104, -18], [118, -38], [112, -60]), smearSide: 1, smearW: 7, ...sh2([42, -64], 172, {}) })),
    f(7, pose({ hip: [5, -63], lean: 10, hN: [32, -92], haft: 132, head: [102, -128], fn: [20, 0, -2], ff: [-13, 0, 8], sway: -2, ...sh2([38, -70], 176, {}) })),
    f(7, pose({ hip: [2, -66], lean: 7, swing: 8, sway: 2, smear: via([102, -128], [98, -92], [70, -48]), smearSide: 1, smearW: 7 })), f(6, pose({ swing: -3, sway: 1 }))] };
  // ---- the gate barred (the prepared guard it takes while it readies a volley, src/bosses/responses.js): the shield
  // planted on its iron shoe before it and the haft laid across the shield's top like the bar of a door, the bell hung
  // before the shield's face like its knocker, the helm ducked behind the bar, the fire up in the sight. Without the
  // shield the haft is held crosswise in both fists before the visor, the bell hanging from its end
  const BAR = [
    { hip: [-1, -65], lean: 9, curl: 5, nod: 6, fn: [14, 0, 0], ff: [-14, 0, 4], sway: 1, ...far({ hN: [24, -96], haft: 100, hF: [42, -63], shA: 180 }, { hN: [20, -96], haft: 98, two: 22, swing: -10 }) },
    { hip: [-3, -60], lean: 12, curl: 6, nod: 10, glow: G + 1, fn: [18, 0, 0], ff: [-20, 0, 12], sway: 2, ...far({ hN: [28, -107], haft: 90, hF: [46, -53], shA: 180 }, { hN: [20, -106], haft: 90, two: 22, swing: -3 }) },
    { hip: [-3, -59.4], lean: 12, curl: 6, nod: 12, glow: G + 1, fl: 1, fn: [18, 0, 0], ff: [-20, 0, 12], sway: 2.6, ...far({ hN: [28, -106.4], haft: 90, hF: [46, -52.4], shA: 180 }, { hN: [20, -105.4], haft: 90, two: 22, swing: 2 }) }];
  A.bar = { loop: false, frames: [f(4, pose(BAR[0])), f(10, pose(BAR[1])), f(14, pose(BAR[2]))] };
  if (sh) {
    // ---- the empty suit, kneeling where it has knelt for a hundred years: the shield stood on its point before it
    const K = (o) => ({ ...BASE, hip: [-2, -40], lean: 16, curl: 10, nod: 24, fn: [16, 0, 0], ff: [-27, 0, 70], hN: [24, -20], haft: 88, head: [96, -13], headA: 90, glow: 0, shield: true, hF: [30, -52], shA: 180, ...o });
    A.dormant = { loop: true, frames: [f(60, K({}))] };
    A.wake = { loop: false, frames: [f(20, K({ glow: 1 })), f(14, K({ glow: 2, nod: 6, lean: 10, fl: 1 })),
      f(12, pose({ hip: [0, -54], lean: 20, curl: 8, nod: 2, glow: 2, fl: 2, fn: [14, 0, 0], ff: [-19, 0, 30], hN: [28, -44], haft: 80, head: [78, -22], hF: [32, -58] })),
      f(12, pose({ hip: [0, -69], lean: 2, curl: -4, nod: -10, glow: 3, hN: [20, -76], haft: 116, swing: 6, sway: -2 })), f(14, pose({ glow: 2, nod: -2, swing: -4, fl: 1 }))] };
    // ---- the shield bash: set low behind the shield, then a run behind it
    // the bell comes OFF the carpet for it (only the sweep lays it down): swung back under the hand and up, the haft
    // shouldered, the bell hung at its back on a short chain, rocking; so the bash and the shove never look like the sweep
    const brace = pose({ hip: [-4, -55], lean: 22, curl: 8, nod: 6, glow: 2, hF: [40, -60], shA: 172, hN: [-4, -80], haft: 222, head: [-38, -68], flailBack: true, fn: [19, 0, 0], ff: [-27, 0, 20] });
    const brace1 = { ...brace, hip: [-5, -55.6], hF: [39, -60], hN: [-5, -79], head: [-44, -64], fl: 1 };
    A.brace = { loop: false, frames: [
      f(5, pose({ hip: [-2, -60], lean: 14, curl: 6, nod: 4, glow: 2, hF: [38, -62], shA: 174, hN: [6, -70], haft: 248, head: [-30, -26], flailBack: true, fn: [17, 0, 0], ff: [-22, 0, 12], smear: via([50, -42], [20, -18], [-30, -26]), smearSide: -1, smearW: 8 })),
      f(5, { ...brace, smear: via([-30, -26], [-40, -46], [-38, -68]), smearSide: -1, smearW: 7 }), f(6, brace1), f(6, brace), f(6, brace1), f(6, brace)] };
    // a planted foot goes back 12.8 px a frame, as the carpet does under a run of 3.2 px a tick
    const RF = [[20, 0, -6], [7.2, 0, 8], [-16, -9, 26], [4, -13, -12]], run = (i) => pose({ hip: [6, [-58, -62, -58, -62][i]], lean: 28, curl: 8, nod: 4, glow: 2, fl: i % 3, hF: [48, -66 + (i & 1) * 2], shA: 170, hN: [-2, -54 - (i & 1) * 2], haft: 286, head: [-78, [-62, -52, -60, -54][i]], flailBack: true, fn: RF[i], ff: RF[(i + 2) % 4], sway: 5, flare: 10 });
    A.charge = { loop: true, frames: [0, 1, 2, 3].map((i) => f(4, run(i))) };
    // it stops: the bell carries on, under and past it on the chain, and comes down on the carpet a long stride ahead
    // (where the knell's reel has it); the suit overruns its feet, the shield arm flung wide, a staggered step, and so it stands a moment, spent (the opening:
    // the plate whole, the bell to be rung); then it hauls the bell up and squares itself again
    const spent = { hip: [14, -54], lean: 34, curl: 14, nod: 12, hN: [42, -42], haft: 100, head: [108, -13], headA: 90, fn: [38, 0, -6], ff: [-14, 0, 18], hF: [-18, -76], shA: 198, sway: -4, flare: 3 };
    A.chargeEnd = { loop: false, frames: [
      f(4, pose({ hip: [8, -58], lean: 29, curl: 10, nod: 6, hF: [30, -76], shA: 182, hN: [6, -54], haft: 250, head: [-14, -16], fn: [30, 0, -12], ff: [-14, 0, 6], sway: 6, flare: 6, smear: via([-78, -58], [-60, -30], [-16, -16]), smearSide: -1, smearW: 9 })),
      f(5, pose({ hip: [12, -57], lean: 30, curl: 12, nod: 8, hN: [38, -48], haft: 100, head: [106, -13], headA: 90, fn: [36, 0, -8], ff: [-10, 0, 12], hF: [0, -84], shA: 190, sway: -6, flare: 4, smear: via([-16, -16], [36, -10], [82, -12], [106, -14]), smearSide: -1, smearW: 10 })),
      f(16, pose(spent)), f(14, pose({ ...spent, hip: [14, -53], lean: 36, curl: 15, nod: 14, hN: [43, -40], hF: [-20, -73], shA: 201, sway: -3, fl: 1 })),
      f(8, pose({ hip: [5, -62], lean: 16, curl: 8, hN: [30, -78], haft: 100, head: [66, -40], hF: [36, -68], shA: 176, fn: [22, 0, 0], ff: [-14, 0, 6], sway: -2, smear: via([108, -13], [90, -24], [66, -40]), smearSide: -1, smearW: 7 })),
      f(6, pose({ swing: -4, sway: 1 }))] };
    // ---- half its life: the fire roars up out of the helm, it tears the shield off its arm and hurls it
    A.roar = { loop: false, extra: { throwAt: 3 }, frames: [
      // the flail arm goes with the shoulders (hunched, flung back, driven through), the bell a frame behind it
      f(10, pose({ hip: [-2, -63], lean: 20, curl: 16, nod: 20, glow: 2, hF: [28, -56], shA: 176, hN: [26, -68], haft: 100, swing: 4 })),
      f(10, pose({ hip: [-3, -69], lean: -8, curl: -10, nod: -24, glow: 3, fl: 1, hF: [22, -104], shA: 190, hN: [8, -90], haft: 138, swing: 16, sway: -3 })),
      f(8, pose({ hip: [-4, -69], lean: -12, curl: -12, nod: -20, glow: 3, fl: 2, hF: [-16, -128], shA: 214, hN: [2, -98], haft: 158, swing: 22, sway: -4, fn: [13, 0, 0], ff: [-13, 0, 0] })),
      f(5, pose({ hip: [5, -64], lean: 18, curl: 8, nod: -6, glow: 3, shield: false, hF: [54, -92], hN: [32, -80], haft: 100, swing: -14, sway: 5, flare: 6, fn: [22, 0, -4], ff: [-14, 0, 10] })),
      f(10, pose({ hip: [6, -63], lean: 20, curl: 10, nod: 4, glow: 3, fl: 1, shield: false, hF: [48, -66], hN: [30, -76], haft: 106, swing: 12, sway: 2, fn: [22, 0, -4], ff: [-14, 0, 10] })),
      f(12, { ...BASE, hN: [22, -80], haft: 112, two: 20, lean: 9, glow: 2, fl: 2, swing: -5, sway: -1 })] };
  } else {
    // ---- the second slam: the bell wrenched up out of the carpet and round again
    A.rip = { loop: false, frames: [f(5, pose({ hip: [5, -61], lean: 16, curl: 2, hN: [32, -110], haft: 150, head: [70, -124], fn: [28, 0, -4], ff: [-15, 0, 10], sway: -4, smear: via([120, -16], [106, -70], [78, -116]), smearSide: 1, smearW: 9 })), f(5, over)] };
    // ---- the toll: the haft taken up in both hands, the bell hanging down his back, then over and straight down
    const raise = pose({ hip: [-3, -70], lean: -10, curl: -10, nod: -14, hN: [-10, -150], haft: 240, flailBack: true, swing: 0, fn: [16, 0, 0], ff: [-15, 0, 0], sway: -2 });
    // the hands go up first and the bell lags them, swung up before him and over the helm, to fall down his back
    A.poundUp = { loop: false, frames: [
      f(5, pose({ hip: [0, -66], lean: 6, curl: 2, hN: [18, -104], haft: 140, head: [64, -64], sway: -1, smear: via([58, -40], [66, -52], [64, -64]), smearSide: -1, smearW: 6 })),
      f(4, pose({ hip: [-2, -69], lean: -4, curl: -4, nod: -8, hN: [4, -138], haft: 196, head: [34, -190], sway: -2, smear: via([64, -64], [76, -120], [62, -170], [34, -190]), smearSide: -1, smearW: 9 })),
      f(6, { ...raise, smearB: via([34, -190], [0, -196], [-22, -160], [-14, -120]), smearSide: -1, smearW: 8 })] };
    A.poundHold = { loop: true, frames: [f(4, raise), f(4, { ...raise, hip: [-3, -70.6], swing: -4, fl: 1 })] };
    // the bell stands mouth down where it struck, and the fire runs out of the suit down the chain into it: the sight
    // dims, the links light one after another, the lip glows and spits (bellFire, chainFire 1..3); then it bursts out
    // round the lip and runs back up into the suit, and the bell stands humming while the suit hauls on the haft
    const stand = { hip: [8, -53], lean: 33, curl: 18, nod: 16, hN: [37, -58], haft: 64, head: [66, -14], headA: 0, fn: [26, 0, -4], ff: [-19, 0, 20], sway: 1, flare: 2 };
    A.pound = { loop: false, extra: { active: [0, 1] }, frames: [
      f(3, pose({ hip: [4, -62], lean: 18, curl: 12, nod: 6, hN: [34, -112], haft: 100, head: [84, -92], fn: [24, 0, -4], ff: [-17, 0, 12], sway: 4, flare: 6, smear: via([-24, -130], [-10, -200], [36, -216], [76, -170], [84, -98]), smearSide: -1, smearW: 15 })),
      f(3, pose({ hip: [7, -55], lean: 30, curl: 16, nod: 12, hN: [36, -62], haft: 66, head: [66, -14], headA: 0, fn: [26, 0, -4], ff: [-19, 0, 18], sway: 5, flare: 8, smear: via([84, -96], [74, -60], [67, -26]), smearSide: -1, smearW: 11 })),
      f(6, pose({ ...stand }))] };
    // while the fire runs down into it the suit heaves on the haft (the trunk rocks back from the hips and comes
    // forward again, the bell rocking on its lip): a link lights each twelve ticks
    const HV = [{ hip: [8, -53], lean: 33, curl: 18, hN: [37, -58], headA: 0 }, { hip: [3, -55], lean: 26, curl: 12, hN: [32, -62], headA: -5, sway: -1 }, { hip: [7, -53.4], lean: 31, curl: 16, hN: [36, -59], headA: 4, sway: 0.6 }, { hip: [9, -52.6], lean: 35, curl: 19, hN: [38, -57], headA: 1, sway: 1 }];
    A.tollFill = { loop: false, frames: [1, 2, 3].map((k) => f(12, pose({ ...stand, ...HV[k - 1], nod: 16 + k, glow: [2, 1, 0][k - 1], fl: k % 3, bellFire: k, chainFire: k }))) };
    A.tollBurst = { loop: false, frames: [f(4, pose({ ...stand, hip: [9, -54], nod: 9, curl: 14, glow: 3, fl: 1, chainFire: 3, sway: 2, flare: 4 })), f(6, pose({ ...stand, hip: [8, -53.4], nod: 12, glow: 3, fl: 2, sway: 1.4, flare: 2 }))] };
    A.tollHum = { loop: true, frames: HV.map((h, i) => f([8, 6, 8, 6][i], pose({ ...stand, ...h, glow: 2, fl: i % 3 }))) };
    // it hauls the bell up off the carpet: it comes free all at once and the suit is thrown back on its heels by it, the
    // bell flying up and over behind it (the opening: caught out, the plate whole), then it gathers itself
    A.tollBack = { loop: false, frames: [
      f(8, pose({ hip: [2, -59], lean: 10, curl: 4, nod: 4, hN: [30, -66], haft: 56, head: [70, -22], headA: 28, fn: [24, 0, -2], ff: [-17, 0, 14], sway: -2 })),
      f(10, pose({ hip: [-5, -64], lean: -12, curl: -8, nod: -14, hN: [6, -104], haft: 196, head: [-44, -128], flailBack: true, fn: [18, 0, 4], ff: [-26, 0, 12], sway: -5, flare: 2, smearB: via([70, -22], [62, -110], [8, -150], [-40, -132]), smearSide: -1, smearW: 9 })),
      // it comes over the top and down in front of it, swings through low and settles (as the slam's recovery does)
      f(5, pose({ hip: [-2, -66], lean: 0, curl: -2, nod: -6, hN: [18, -94], haft: 150, head: [66, -100], headA: 40, fn: [18, 0, 2], ff: [-22, 0, 10], sway: -3, flare: 1, smear: via([-44, -128], [-22, -156], [24, -158], [66, -100]), smearSide: -1, smearW: 8 })),
      f(6, pose({ hip: [2, -64], lean: 12, curl: 6, nod: 0, hN: [32, -80], haft: 100, head: [70, -40], fn: [18, 0, -2], ff: [-14, 0, 6], sway: -2, smear: via([66, -100], [80, -66], [70, -40]), smearSide: -1, smearW: 7 })),
      f(6, pose({ hip: [1, -67], lean: 8, swing: 7, sway: -1 })),
      f(8, pose({ hip: [-1, -66], lean: 4, nod: -2, swing: -3, sway: 1 }))] };
  }
  // ---- the knell: its own bell rung under it. The suit shudders, the fire is shaken out of the sight, and it is the
  // kneeling empty armour again until the fire comes back to it
  const KN = (o) => ({ ...BASE, hip: [-2, -40], lean: 16, curl: 10, nod: 24, fn: [16, 0, 0], ff: [-27, 0, 70], hN: [24, -20], haft: 88, head: [96, -13], headA: 90, glow: 0, ...far({ hF: [30, -52], shA: 180 }, { hF: [8, -12] }), ...o });
  A.reel = { loop: false, frames: [
    f(5, pose({ hip: [9, -57], lean: 24, curl: -6, nod: -26, glow: 3, hN: [52, -56], haft: 78, head: [112, -13], headA: 90, fn: [32, 0, -6], ff: [-16, 0, 18], sway: -4, ...far({ hF: [42, -60], shA: 168 }, { two: undefined, hF: [30, -40] }) })),
    f(6, pose({ hip: [6, -60], lean: 12, curl: -12, nod: -32, glow: 3, fl: 1, hN: [42, -60], haft: 82, head: [104, -13], headA: 90, fn: [26, 0, -2], ff: [-14, 0, 10], sway: -6, ...far({ hF: [38, -64], shA: 186 }, { two: undefined, hF: [12, -46] }) }))] };
  const s0 = pose({ hip: [3, -52], lean: 12, curl: 8, nod: 8, glow: 0, hN: [34, -36], haft: 84, head: [98, -13], headA: 90, fn: [18, 0, 0], ff: [-18, 0, 34], sway: -2, ...far({ hF: [34, -56], shA: 178 }, { two: undefined, hF: [16, -28] }) });
  const s1 = KN({ hip: [0, -45], lean: 14, nod: 16, hN: [28, -26], ff: [-24, 0, 56], sway: 1 });
  A.slack = { loop: false, frames: [f(6, s0), f(6, s1), f(8, KN({ nod: 28 }))] };
  A.hollow = { loop: true, frames: [f(10, KN({})), f(10, KN({ nod: 25, hip: [-2, -39.6] }))] };
  A.rise = { loop: false, frames: [f(6, KN({ glow: 2, nod: 12, fl: 1 })), f(6, { ...s1, glow: 3, nod: 2, fl: 2 }), f(6, { ...s0, glow: 3, nod: -8, lean: 8 }),
    f(5, pose({ hip: [1, -61], lean: 8, curl: 6, nod: -4, glow: 3, hN: [30, -60], haft: 92, head: [80, -26], sway: 1 })),
    f(6, pose({ hip: [0, -71], lean: 1, curl: -2, nod: -10, glow: 3, fl: 1, hN: [24, -84], haft: 108, head: [68, -56], sway: 3, flare: 1 })),
    f(6, pose({ hip: [0, -67], lean: 6, nod: 0, glow: 2, swing: 6, sway: 1 }))] };
  // after a toll the bell stands where it struck, mouth down: the same knell, the bell left standing there
  // rung out of the overrun (the bash or shove spent: the bell already down where the reel has it): the flung shield
  // arm brought round through the shudder, not in one swap (the rest of the knell is the slam's)
  if (sh) { const ARM = [{ hF: [-16, -74], shA: 198, hip: [12, -56], lean: 28 }, { hF: [8, -70], shA: 190, hip: [8, -59], lean: 17 }];   // (the bash and the shove are the shield's)
    A.reelO = { ...A.reel, frames: A.reel.frames.map((q, i) => f(q.dur, { ...q.p, ...ARM[i] })) }; }
  if (!sh) for (const n of ['reel', 'slack', 'hollow', 'rise']) A[n + 'T'] = { ...A[n], frames: A[n].frames.map((q) => (q.p.headA === 90 ? f(q.dur, { ...q.p, head: [66, -14], headA: 0 }) : q)) };
  if (!sh) {
    // ---- the end: the fire gutters and goes out of it, the helm drops off and rolls, and the empty plate comes down in a heap
    const dk = (o) => KN({ hN: [26, -14], head: [66, -13], hF: [10, -12], ...o });
    const fall = { hip: [2, -30], lean: 44, curl: 18, nod: 0, fn: [16, 0, 0], ff: [-27, 0, 80], hN: [48, -8], hF: [34, -8], helm: false };
    A.death = { loop: false, frames: [
      f(8, pose({ hip: [-6, -67], lean: -12, curl: -10, nod: -26, glow: 3, two: undefined, hF: [-22, -84], hN: [16, -64], haft: 60, head: [74, -13], headA: 90, sway: -5, flare: 3 })),
      f(8, pose({ hip: [-8, -63], lean: 6, curl: 8, nod: 16, glow: 2, fl: 1, two: undefined, hF: [10, -40], hN: [24, -44], haft: 70, head: [58, -13], headA: 60, fn: [8, 0, 0], ff: [-18, 0, 12], sway: 3 })),
      f(10, dk({ glow: 2, hip: [-4, -42], nod: 10, fl: 2 })), f(12, dk({ glow: 1, nod: 20 })), f(10, dk({ nod: 32 })),
      f(8, dk({ nod: 32, helm: false, hip: [-2, -38], lean: 24, curl: 14 })), f(6, dk({ ...fall })),
      ...[0.34, 0.68, 1].map((k) => f(6, dk({ ...fall, crumble: k })))] };
  }
  return A;
}
