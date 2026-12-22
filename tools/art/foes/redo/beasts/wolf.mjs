// The Grey Wolf (the Pack), remade from scratch on the shared quadruped (_quad.mjs): deep in the chest and heavy in
// the ruff, its head carried low under the line of its back, pale eyes, a brush of a tail. Painted whole: no cloth.
import { clip, sculpt, add, mix, dim, grid, R, PAL } from '../_kit.mjs';
import { quad, T } from './_quad.mjs';

const K = { w: 14, h: 32 };
const { FOES_BEASTS: BE, FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const C = BE.wolf.slice(1), B = D.bone, EYE = G.frost;
const GLOW = new Set([EYE[4]]);
const hp = (Rp) => ({ 1: Rp[0], 2: Rp[1], 3: Rp[2], 4: Rp[3], 5: Rp[4], 6: Rp[5], a: B[3], b: B[2], n: ENV.iron[0], w: ENV.stone[6], e: EYE[4], k: BE.wolf[0], t: D.bone[5], m: BE.wolf[0], r: G.rose[3] });
const TOP = `
  ....6...........
  ..1.56..........
  ..12556.........
  ..2345666.......
  .2345566666.....
  .23455ke6665555.
  .2345566556665wn`;
const HEADS = [`
  aa23455mmmmmm5n.
  .aab344maaaab...
  ..aabb33bbb.....
  ...ab.b.........`, `
  aa2345mtmttmtmn.
  .aab34mmtmmtab..
  ..aabb334aaab...
  ...ab.b.........`, `
  aa2345mtmttmt...
  .aab34mmrrmm....
  ..aab34mrrrtm...
  ..aabb34tmtaab..
  ...ab.333baab...`].map((jaw) => grid(TOP + jaw, hp(C)));
// the howl: its muzzle to the sky
const HOWL = grid(`
  .........wn
  .......666n
  ......6665.
  .6...6665mt
  .56.66e5mra
  .5566k55maa
  .45566554ab
  34556655a..
  3455565aa..
  .3444a4a...
  ..aab.a....`, hp(C));
const paw = (Rp) => grid(`
  .455.
  34556`, { 3: Rp[2], 4: Rp[3], 5: Rp[4], 6: Rp[5] });

const Q = quad({
  len: 23, hipH: 21, shH: 17, crp: 4, wth: 11, rump: 5, sag: 1, chestF: 5, cd: 8, fl: 6, ld: 7.5,
  fore: [8, 9.5, 4], hind: [9.5, 10, 6.5], hindX: -1, foreX: -6, farX: 3, wF: [3.2, 2.2, 1.6], wH: [4.4, 2.4, 1.6], wS: 3.6,
  coat: C, belly: B, neckBase: [1, -6], neck: [9, 0], neckW: [4.6, 3.6], nape: [1, 0], heads: HEADS, headPivot: [2, 6], HOWL, HOWLPivot: [1, 9], nose: [13, 1], headRest: 6,
  paw: paw(C), pawF: paw(dim(C, 2)), pawPivot: [1, 1], furN: 5, furS: 1, bevel: 4, keep: (c) => GLOW.has(c),
  // the brush: hung low behind it, its tip dark
  tail(st, L, g, p) {
    const r = g.tailRoot, s = p.tail || 0, d = p.dead || 0, o = (x, y) => st.P(add(r, [x - d * y * 0.7 + s * y * 0.08, y * (1 - d * 0.85)]));
    sculpt(L, [o(1, -2), o(-4, 0), o(-8, 6), o(-9, 12), o(-7, 15), o(-4, 11), o(-2, 5), o(1, 3)], C, { bevel: 2, base: 0.5, contrast: 0.66 });
    const t = o(-8, 13).map(R); L.rect(t[0], t[1], 3, 2, C[0]); L.px(t[0] + 2, t[1] - 1, C[0]);
    for (const [x, y] of [[-5, 8], [-3, 5]]) { const q = o(x, y).map(R); L.line(q[0], q[1], q[0] - 1, q[1] + 2, C[1]); }
  },
  trunkDetail(L, g, p, st) {   // the grizzled saddle: darker guard hairs in locks down the flank
    for (let k = 0; k < 4; k++) { const q = st.P(add(mix(g.croup, g.wth, 0.2 + k * 0.2), [0, 4 + (k & 1)])).map(R); L.line(q[0], q[1], q[0] - 1, q[1] + 3, C[1]); L.px(q[0] + 1, q[1] + 1, C[4]); }
  },
  // the ruff: a mane from the poll to the brisket, pale where it hangs under the throat
  neckDetail(L, g, p, st) {
    const P = st.P, hq = g.hq, w = g.wth, s = g.sh;
    sculpt(L, [add(hq, [-1, -4]), add(w, [1, -2]), add(w, [-3, 1]), add(w, [-1, 6]), add(s, [1, 2]), add(s, [5, 5]), add(hq, [0, 6]), add(hq, [2, 1])].map(P), C, { bevel: 3, base: 0.62, contrast: 0.6 });
    for (const [t, dy] of [[0.25, 2], [0.5, 4], [0.75, 3]]) { const q = P(add(mix(w, hq, t), [0, dy])).map(R); L.line(q[0], q[1], q[0] - 2, q[1] + 4, C[1]); L.px(q[0] + 1, q[1] + 1, C[5]); }
    const c = P(add(s, [5, 3])).map(R); L.poly([[c[0] - 3, c[1] - 2], [c[0] + 3, c[1] - 3], [c[0] + 1, c[1] + 3], [c[0] - 1, c[1] + 1], [c[0] - 3, c[1] + 3]], B[3]); L.line(c[0] - 3, c[1] - 2, c[0] + 3, c[1] - 3, B[4]); L.px(c[0] - 1, c[1] + 2, B[1]);
  },
});

function poseOf(f) {
  const { name, j } = f; let p;
  if (name === 'idle') { p = Q.idle(j); p.nh[0] += 3; p.nf[0] -= 2; p.sh[1] += 1; }   // stood stalking: a forefoot set on, its head under its withers
  else if (name === 'walk') { p = Q.walk(j, 3); p.sh[1] += 1; p.head[1] += 1; }
  else if (name === 'run') { p = Q.run(j, 5.2); p.mouth = j === 2 || j === 3 ? 1 : 0; }
  else if (name === 'howl') {   // it sits back on its quarters and throws its head up
    const c = T([0.3, 0.7, 1, 1, 1, 1, 0.6, 0.2], j); p = Q.base(); p.hip = [Q.hx - c, -21 + 7 * c]; p.sh = [Q.sx - 3 * c, -17 - 3 * c]; p.nf = [Q.H0 + 4 * c, 0]; p.ff = [Q.H0 + 3 + 4 * c, 0]; p.nh[0] -= 2 * c; p.fh[0] -= 2 * c;
    if (j >= 2 && j <= 5) { p.headV = 'HOWL'; p.head = [-5, -3 - (j & 1)]; } else p.head = [-2 * c, -4 * c]; p.tail = -2;
  }
  else if (name === 'feint') { p = Q.crouch(T([0.3, 0.5, 0.2, 0.3, 0.3, 0], j)); p.head = [T([-2, -3, 6, 4, 1, 0], j), T([1, 2, 0, 1, 1, 0], j)]; p.sh[0] += T([0, -1, 4, 3, 1, 0], j); p.mouth = T([1, 2, 2, 1, 1, 0], j); }
  else if (name === 'attack') {   // gathered, its jaws wide and its head drawn back (held); the lunge, stretched; the bite held
    p = Q.crouch(T([0.3, 0.6, 0.8, 0.8, 0, 0.2, 0.2, 0], j)); p.sh[0] += T([0, -1, -3, -3, 6, 5, 2, 0], j); p.hip[0] += T([0, -1, -2, -2, 3, 3, 1, 0], j);
    p.head = [T([0, -2, -4, -4, 6, 5, 2, 0], j), T([1, 1, 0, 0, -1, 1, 1, 0], j)]; p.mouth = T([0, 1, 2, 2, 2, 1, 1, 0], j); p.nh[0] += T([0, 0, 0, 0, 7, 7, 3, 0], j); p.fh[0] += T([0, 0, 0, 0, 5, 5, 2, 0], j); p.arch = T([0, -1, -2, -2, 2, 1, 0, 0], j);
  }
  else if (name === 'shy') {   // it springs back out of the blow, and snarls
    if (j === 1 || j === 2) { p = Q.air(j === 1 ? 0.5 : 0.9); p.sh[1] -= 3; p.head = [-3, -2]; p.mouth = 1; } else { p = Q.crouch(T([0.5, 0, 0, 0.7, 0.5, 0.1], j)); p.mouth = j >= 3 && j <= 4 ? 1 : 0; p.dust = j === 3; }
  }
  else if (name === 'hurt') p = Q.hurt(j);
  else if (name === 'death') p = Q.death(j);
  else if (name === 'jump') p = Q.jump(j);
  else p = Q.land(j);
  return p;
}
const key = (st, f) => Q.paint(st, f, poseOf(f), { hit: (g) => [add(g.hq, [0, 2]), add(g.hq, [15, 3]), 7] });
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 3, key, { loop: true }),
      run: clip(K, 'run', 8, 2, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      howl: clip(K, 'howl', 8, [4, 4, 6, 8, 8, 8, 5, 4], key),
      feint: clip(K, 'feint', 6, [3, 3, 4, 4, 3, 3], key),
      attack: clip(K, 'attack', 8, [3, 4, 6, 6, 3, 4, 4, 4], key, { live: [4, 5] }),
      shy: clip(K, 'shy', 6, [2, 3, 3, 3, 5, 4], key),
      hurt: clip(K, 'hurt', 3, 4, key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 8, 17], key),
    },
  };
}
