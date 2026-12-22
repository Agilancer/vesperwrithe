// The Gaunt Hound (the Pack), remade from scratch on the shared quadruped (_quad.mjs): a starved sighthound, rust
// and bone: a roached back, every rib and the point of the hip showing, a long narrow muzzle, an iron collar with
// studs. The snapped chain at the collar is cloth the game hangs on it (src/foes/redo/hound.js).
import { clip, add, mix, dim, grid, R, PAL } from '../_kit.mjs';
import { quad, T } from './_quad.mjs';

const K = { w: 14, h: 28 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const C = G.clay, B = D.parch, IRON = ENV.iron, EYE = G.mustard;
const GLOW = new Set([EYE[5]]);
const hp = (Rp) => ({ 0: Rp[0], 1: Rp[1], 2: Rp[2], 3: Rp[3], 4: Rp[4], 5: Rp[5], a: B[3], b: B[2], n: ENV.iron[0], w: ENV.stone[6], e: EYE[5], k: Rp[0], t: D.bone[4], m: C[0], r: G.rose[3], E: Rp[1], F: Rp[0] });
const TOP = `
  ....555...........
  ..FE45555.........
  .FEE45ke5554......
  .FE344555444555wn.`;
const HEADS = [`
  ..F2334mmmmmmm3n..
  ...2233maaaab.....
  ....2221..........`, `
  ..F233mtmttmtmtn..
  ...223mmtmmtab....
  ....2223aaab......`, `
  ..F233mtmttmtm....
  ...223mmrrrmm.....
  ...2233mrrrrtm....
  ....2223tmtmab....
  .....222baab......`].map((jaw) => grid(TOP + jaw, hp(C)));
const paw = (Rp) => grid(`
  .44.
  2345`, { 2: Rp[2], 3: Rp[3], 4: Rp[4], 5: Rp[5] });

const Q = quad({
  len: 22, hipH: 22, shH: 17, crp: 3, wth: 9, rump: 4, sag: -1.5, chestF: 4, cd: 6, fl: 3, ld: 3.5,
  fore: [7.5, 9.5, 4], hind: [9.5, 10, 7], hindX: -1, foreX: -6, farX: 3, wF: [2.4, 1.5, 1.1], wH: [3.4, 1.7, 1.1], wS: 2.6,
  coat: C, belly: B, neckBase: [1, -5], neck: [9, -5], neckW: [3, 2], nape: [1, 1], heads: HEADS, headPivot: [1, 3], nose: [15, 1], headRest: 5,
  paw: paw(C), pawF: paw(dim(C, 2)), pawPivot: [1, 1], furN: 4, furS: 1, keep: (c) => GLOW.has(c),
  // the whip of a tail, carried low and tucked
  tail(st, L, g, p) {
    const r = st.P(g.tailRoot).map(R), s = p.tail || 0, d = p.dead || 0, a = [r[0] - 3, r[1] + 4 - R(d * 2)], b = [r[0] - 3 + R(s * 0.5) - R(d * 3), r[1] + 9 - R(d * 6)], c = [r[0] - 1 + s - R(d * 6), r[1] + 13 - R(d * 9)];
    L.line(r[0], r[1], a[0], a[1], C[3]); L.line(r[0], r[1] + 1, a[0], a[1] + 1, C[2]); L.line(a[0], a[1], b[0], b[1], C[3]); L.line(b[0], b[1], c[0], c[1], C[2]);
  },
  // the ribs under the skin and the point of the hip
  trunkDetail(L, g, p, st) {
    for (let k = 0; k < 4; k++) { const q = st.P(add(g.brisket, [-1 - k * 2.6, -2 - k * 0.5])).map(R); L.line(q[0], q[1], q[0] - 1, q[1] - 4, C[1]); L.line(q[0] + 1, q[1] - 1, q[0], q[1] - 4, C[5]); }
    const h = st.P(add(g.hip, [2, -2])).map(R); L.rect(h[0], h[1], 2, 2, C[5]); L.px(h[0] + 1, h[1] + 2, C[1]); L.px(h[0] - 1, h[1] + 1, C[1]);
    const f = st.P(add(g.flank, [-1, -3])).map(R); L.line(f[0], f[1], f[0] + 3, f[1] - 3, C[1]);   // the hollow of the flank
  },
  neckDetail(L, g, p, st) { const q = st.P(mix(g.nb, g.hq, 0.55)).map(R); L.rect(q[0] - 1, q[1] - 3, 3, 7, IRON[2]); L.rect(q[0] - 1, q[1] - 3, 1, 7, IRON[3]); L.px(q[0], q[1] - 2, IRON[5]); L.px(q[0], q[1] + 1, IRON[5]); L.rect(q[0], q[1] + 4, 2, 2, IRON[4]); },
});

function poseOf(f) {
  const { name, j } = f; let p;
  if (name === 'idle') { p = Q.idle(j); p.nf[0] -= 2; p.fh[0] += 2; p.head[1] += 1; p.mouth = j === 3 || j === 4 ? 1 : 0; }   // the lip lifts off its teeth
  else if (name === 'walk') { p = Q.walk(j, 3); p.head[1] += 1; }
  else if (name === 'run') { p = Q.run(j, 5.2); p.mouth = 1; }
  else if (name === 'attack') { p = Q.crouch(T([0.35, 0.75, 1, 1, 1, 1], j)); p.mouth = j >= 2 ? 1 : 0; p.head[0] += T([0, 0, 1, 0, 1, 0], j); }
  else if (name === 'pounce') { p = Q.air(j ? 0.4 : 0.15); p.mouth = 2; }
  else if (name === 'snap') {   // its head drawn back and its lips off its teeth (held); two bites, a stride apart
    p = Q.crouch(T([0.2, 0.35, 0.45, 0.45, 0.1, 0.25, 0.05, 0.15, 0], j));
    const hx = T([-1, -3, -5, -5, 6, 1, 7, 3, 0], j); p.sh[0] += T([0, -1, -2, -2, 4, 3, 5, 4, 0], j); p.head = [hx, T([1, 1, 2, 2, 1, 0, -1, 0, 0], j)]; p.mouth = T([0, 1, 1, 1, 2, 1, 2, 1, 0], j);
    p.nh[0] += T([0, 0, 0, 0, 4, 4, 5, 5, 0], j); p.arch = T([0, -1, -2, -2, 1, 0, 1, 0, 0], j);
  }
  else if (name === 'hurt') p = Q.hurt(j);
  else if (name === 'death') p = Q.death(j);
  else if (name === 'jump') { p = Q.jump(j); p.mouth = j ? 1 : 0; }
  else p = Q.land(j);
  return p;
}
const key = (st, f) => { const p = poseOf(f); return Q.paint(st, f, p, { hit: (g) => [add(g.hq, [2, 2]), add(g.hq, [15, 3]), f.name === 'pounce' ? 8 : 6], anch: (g) => ({ chain: add(mix(g.nb, g.hq, 0.55), [0, 4]) }) }); };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 3, key, { loop: true }),
      run: clip(K, 'run', 8, 2, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      attack: clip(K, 'attack', 6, [3, 3, 4, 6, 6, 4], key),
      pounce: clip(K, 'pounce', 2, 5, key, { loop: true, live: [0, 1] }),
      snap: clip(K, 'snap', 9, [3, 3, 6, 6, 2, 3, 3, 3, 4], key, { live: [4, 6] }),
      hurt: clip(K, 'hurt', 3, 4, key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 8, 17], key),
    },
  };
}
