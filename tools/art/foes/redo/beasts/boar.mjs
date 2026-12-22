// The Tusk Boar (the Pack), remade from scratch on the shared quadruped (_quad.mjs): a wedge of muscle: a hump of
// shoulder under a crest of black bristles, quarters that fall away small behind, a long head hung low with a wet
// disc of a snout, curved tusks, one little furious eye, cloven feet. Painted whole: no cloth.
import { clip, smear, arc, add, mix, dim, grid, R, PAL } from '../_kit.mjs';
import { quad, T } from './_quad.mjs';

const K = { w: 16, h: 28 };
const { FOES_BEASTS: BE, FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const C = BE.boar, B = G.clay, BR = ENV.bark, TU = BE.tusk, EYE = ENV.flame;
const GLOW = new Set([EYE[4]]);
const hp = (Rp) => ({ 2: Rp[1], 3: Rp[2], 4: Rp[3], 5: Rp[4], 6: Rp[5], a: BR[1], S: BE.pink[3], s: BE.pink[2], n: BE.pink[0], e: EYE[4], k: Rp[0], T: TU[3], U: TU[2], V: TU[1], m: Rp[0], r: G.rose[3], t: TU[3] });
const TOP = `
  ...5...............
  ..356..............
  ..3456665..........
  .3455666666........
  .34kkkk666666......
  .345ekk5666666.....
  .34555555kT666665..
  .345555555kTT666SS.
  .3445555555kTT55Sn.
  ..34455555mmkTU4ss.`;
const HEADS = [`
  ..3344444444mUVm4..
  ...333444444443....
  ....3a3a33a3.......`, `
  ..33444444mmmUVmm..
  ...33444mrrrrmm4...
  ...3334444444t3....
  ....3a3a33a3.......`];
HEADS.push(HEADS[1]); const HG = HEADS.map((jaw) => grid(TOP + jaw, hp(C)));
const hoof = (Rp, h) => grid(`
  344
  hhH
  h.H`, { 3: Rp[2], 4: Rp[3], h: BR[h], H: BR[h + 2] });

const Q = quad({
  len: 22, hipH: 12, shH: 12, crp: 4, wth: 15, rump: 5, sag: 0, chestF: 6, cd: 6, fl: 5, ld: 6.5,
  fore: [5, 6, 2.5], hind: [6, 6.5, 3.5], hindX: 0, foreX: -4, farX: 3, wF: [3.6, 2.2, 1.5], wH: [4, 2.2, 1.4], wS: 5.5, lift: 2,
  coat: C, belly: B, neckBase: [2, -6], neck: [4, 1], neckW: [6.5, 5.5], nape: [2, 0], heads: HG, headPivot: [1, 5], nose: [17, 3], headRest: 7,
  paw: hoof(C, 0), pawF: hoof(dim(C, 2), 0), pawPivot: [1, 2], furN: 0, bevel: 5, keep: (c) => GLOW.has(c),
  tail(st, L, g, p) { const r = st.P(g.tailRoot).map(R), s = R(p.tail || 0); L.line(r[0], r[1], r[0] - 3, r[1] + 2, C[2]); L.line(r[0] - 3, r[1] + 2, r[0] - 3 + s, r[1] + 6, C[2]); L.rect(r[0] - 4 + s, r[1] + 6, 2, 2, BR[1]); },
  trunkDetail(L, g, p, st) {   // the plate of the shoulder, and the slab of the ham
    const a = st.P(add(g.sh, [-7, -8])).map(R); L.line(a[0], a[1], a[0] - 1, a[1] + 10, C[1]); L.line(a[0] + 1, a[1], a[0], a[1] + 9, C[4]);
    const h = st.P(add(g.hip, [3, -3])).map(R); L.line(h[0], h[1], h[0] + 2, h[1] + 6, C[1]);
  },
  // the crest: black bristles in a broken comb from the poll over the hump, each lock lit at its tip; up when it is roused
  crest(L, g, p, st) {
    const up = p.crest || 0, n = 8;
    for (let k = 0; k < n; k++) {
      const t = k / (n - 1), q = st.P(t < 0.6 ? mix(add(g.hq, [1, -5]), add(g.wth, [2, 0]), t / 0.6) : mix(add(g.wth, [2, 0]), add(g.mid, [1, 1]), (t - 0.6) / 0.4)).map(R), h = 2 + (k % 3 === 1 ? 2 : k & 1) + up * 2 - (k > 5 ? 1 : 0);
      L.poly([[q[0] - 2, q[1] + 3], [q[0] - 4, q[1] - h - 1], [q[0] - 1, q[1] - h], [q[0] + 3, q[1] + 3]], BR[1]); L.rect(q[0] - 4, q[1] - h - 1, 2, 1, BR[4]); L.px(q[0] - 2, q[1] - h + 1, BR[3]);
    }
  },
});

function poseOf(f) {
  const { name, j } = f; let p;
  if (name === 'idle') { p = Q.idle(j); p.head[1] += 1; p.nh[0] += 1; p.crest = j === 2 || j === 3 ? 1 : 0; }
  else if (name === 'walk') { p = Q.walk(j, 3.2); p.head[1] += 1; }
  else if (name === 'attack') {   // it rakes the floor with a forefoot, twice, its head going down
    p = Q.base(); const x = T([0, 5, 1, -3, 4, 5, 1, -3], j), l = T([0, 3, 0, 0, 3, 4, 0, 0], j); if (l) p.up.nh = [Q.F0 + x, -1 - l, 0.5]; else p.nh = [Q.F0 + x, 0];
    p.head = [T([0, 0, 1, 1, 1, 2, 2, 2], j), T([1, 2, 3, 3, 4, 4, 5, 5], j)]; p.sh[1] += T([0, 0, 1, 1, 1, 1, 2, 2], j); p.crest = 1; p.mouth = j >= 4 ? 1 : 0; p.tail = j & 1 ? 1 : -1;
  }
  else if (name === 'charge') { p = Q.run(j, 6); p.head[0] += 1; p.head[1] += 4; p.sh[1] += 1; p.crest = 1; p.mouth = 1; }
  else if (name === 'stun') { p = Q.base(); p.hip = [Q.hx - 1, -8]; p.sh = [Q.sx - 2, -11]; p.nf = [Q.H0 + 4, 0]; p.ff = [Q.H0 + 7, 0]; p.head = [T([-1, 0, 1, 0], j), T([4, 5, 4, 3], j)]; p.mouth = 1; }
  else if (name === 'gore') {   // its snout to the floor and its crest up (held); then the tusks are hooked up through him
    p = Q.base(); const dn = T([0.3, 0.7, 1, 1, 0, -0.6, -0.4, 0, 0], j);
    p.sh = [Q.sx + T([0, -1, -2, -2, 3, 4, 3, 1, 0], j), -12 + (dn > 0 ? 3 * dn : 6 * dn)]; p.hip[1] += dn > 0 ? -dn : 0;
    p.head = [T([1, 2, 3, 3, 5, 3, 2, 1, 0], j), T([3, 6, 8, 8, -3, -9, -6, -1, 0], j)]; p.crest = j >= 1 && j <= 6 ? 1 : 0; p.mouth = j >= 4 && j <= 6 ? 1 : 0;
    if (j === 5 || j === 6) p.up.nh = [Q.F0 + 5, -5 + (j - 5) * 2, 0.6];
  }
  else if (name === 'hurt') p = Q.hurt(j);
  else if (name === 'death') p = Q.death(j);
  else if (name === 'jump') p = Q.jump(j);
  else p = Q.land(j);
  return p;
}
const key = (st, f) => Q.paint(st, f, poseOf(f), {
  hit: (g) => f.j === 4 ? [add(g.hq, [8, 8]), add(g.hq, [17, -4]), 7] : [add(g.hq, [12, 4]), add(g.hq, [11, -10]), 8],
  fx: f.name === 'gore' && f.live ? (st, g) => st.part((L) => { const c = st.P(add(g.hq, f.j === 4 ? [5, 2] : [4, 4])); smear(L, arc(c, 14, f.j === 4 ? 50 : 95, f.j === 4 ? 120 : 165, 12), f.j === 4 ? 4 : 3, [TU[0], TU[1], TU[2], TU[3]], { side: 1 }); }) : null,
});
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      attack: clip(K, 'attack', 8, 5, key),
      charge: clip(K, 'charge', 8, 2, key, { loop: true }),
      stun: clip(K, 'stun', 4, 7, key, { loop: true }),
      gore: clip(K, 'gore', 9, [3, 4, 7, 7, 2, 4, 5, 5, 4], key, { live: [4, 5] }),
      hurt: clip(K, 'hurt', 3, 4, key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 8, 17], key),
    },
  };
}
