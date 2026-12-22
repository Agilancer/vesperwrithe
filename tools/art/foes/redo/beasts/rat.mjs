// The Larder Rat (the Pack), remade from scratch on the shared quadruped (_quad.mjs): small, greasy and hunched, a
// notched ear, a bead of an eye, yellow incisors when its mouth opens, pink feet. Its long naked tail is cloth the
// game hangs on it (src/foes/redo/rat.js).
import { clip, add, dim, grid, PAL } from '../_kit.mjs';
import { quad, T } from './_quad.mjs';

const K = { w: 7, h: 20 };
const { FOES_BEASTS: BE, FOES_GARRISON: G, ENV } = PAL;
const C = BE.rat, B = BE.ape, PK = BE.pink;
const pal = { 2: C[2], 3: C[3], 4: C[4], 5: C[5], p: PK[3], P: PK[4], q: PK[1], k: ENV.iron[0], g: ENV.stone[7], n: PK[4], y: G.mustard[5], a: B[5], m: C[0] };
const TOP = `
  .pP.......
  pq.P......
  pqpP455...
  .34gk5554.
  .23444555n`;
const HEADS = [`
  ..233aaa..`, `
  ..233ay...
  ...22a....`, `
  ..233my...
  ...2ma....
  ...22aa...`].map((jaw) => grid(TOP + jaw, pal));

const Q = quad({
  len: 11, hipH: 7, shH: 5, crp: 4, wth: 4, rump: 4, sag: -2.5, chestF: 2, cd: 3, fl: 4.5, ld: 4, tiny: true, lift: 1.5,
  fore: [2.2, 2.4, 1.4], hind: [3.4, 3.4, 2.2], hindX: 1, foreX: -1, farX: 2, wF: [1, 1, 1], wH: [1, 1, 1], foot: [PK[1], PK[3], PK[4]],
  coat: C, far: dim(C, 2), belly: B, neckBase: [1, -2], neck: [2, 1], neckW: [3, 2.6], nape: [1, 1], heads: HEADS, headPivot: [1, 3], nose: [9, 1], headRest: 4,
  furN: 3, furS: 1, bevel: 2,
});

function poseOf(f) {
  const { name, j } = f; let p;
  if (name === 'idle') { p = Q.idle(j); const s = T([0, 0, 1, 1, 0, 0], j); p.sh[1] -= s * 2; p.head = [0, -s]; }   // it sits up to smell the air
  else if (name === 'walk') p = Q.walk(j, 2.8);
  else if (name === 'attack') {   // reared, its teeth bared (held a breath); and the dart, stretched flat
    const up = T([0.6, 1, 0, 0, 0, 0], j); p = Q.base(); p.sh = [Q.sx - 2 * up + T([0, 0, 3, 3, 1, 0], j), -5 - 5 * up]; p.hip[1] += up; if (up) p.up = { nh: [p.sh[0] + 2, p.sh[1] + 4, 0.5], fh: [p.sh[0] + 4, p.sh[1] + 3, 0.5] }; else if (j < 4) p.up = { nh: [Q.F0 + 5, -3, 0], fh: [Q.F0 + 7, -4, 0], nf: [Q.H0 - 5, -2, 0], ff: [Q.H0 - 3, -3, 0] };
    p.head = [T([0, 0, 2, 2, 1, 0], j), 0]; p.mouth = T([1, 1, 2, 2, 1, 0], j);
  }
  else if (name === 'spring') {   // up on its haunches, tall, squealing (held); then it throws itself at his face
    const up = T([0.4, 0.8, 1, 1, 0.3], j); p = Q.base(); p.hip = [Q.hx + up, -7 + 3 * up]; p.sh = [Q.sx - 4 * up, -5 - 7 * up]; p.nf = [Q.H0 + 2 * up, 0]; p.ff = [Q.H0 + 2 + 2 * up, 0];
    p.up = { nh: [p.sh[0] + 3, p.sh[1] + 4 - (j === 3 ? 1 : 0), 0.6], fh: [p.sh[0] + 5, p.sh[1] + 3, 0.6] }; p.head = [0, -up]; p.mouth = j >= 2 ? 2 : 1;
  }
  else if (name === 'fly') { p = Q.air(j ? 0.5 : 0.2); p.mouth = 2; }
  else if (name === 'hurt') p = Q.hurt(j);
  else if (name === 'death') p = Q.death(j);
  else if (name === 'jump') p = Q.jump(j);
  else p = Q.land(j);
  return p;
}
const key = (st, f) => Q.paint(st, f, poseOf(f), { hit: (g) => [add(g.hq, [0, 0]), add(g.hq, [9, 1]), 5] });
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 2, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [3, 4], key),
      attack: clip(K, 'attack', 6, [3, 5, 2, 3, 3, 3], key, { live: [2, 3] }),
      spring: clip(K, 'spring', 5, [3, 4, 8, 8, 3], key),
      fly: clip(K, 'fly', 2, 4, key, { loop: true, live: [0, 1] }),
      hurt: clip(K, 'hurt', 3, 4, key),
      death: clip(K, 'death', 8, [3, 3, 4, 4, 5, 6, 8, 17], key),
    },
  };
}
