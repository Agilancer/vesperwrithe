// The Rimeback, remade (painted by tools/art/foes/redo/razorbacks/rimeback.mjs): the ape of the high rookeries, that never thawed. Its old fight (_razorback.js),
// and two things of its own:
//   curl    it breaks a block out of the ice on its back and sends it along the floor like a curling stone: jump it. Then it steps on its own ice,
//           and both its feet go on without it
//   guard   it hauls a slab of ice up out of the floor before it: a light blow from in front only chips it; a heavy one, or one from behind, goes home
import { razorback } from './_razorback.js';
import { set } from './_own.js';
import { along } from './_hands.js';
const BLOCK = set('rimeback', 'block', 4), CHIP = ['#cceeee', '#8cc4d2', '#5296b4'];
const melt = (s, F) => { F.sfx('smash'); F.debris(s.x, s.y - 4, 6, CHIP); };
export default razorback('rimeback', {
  first: 3, own: { name: 'curl', near: 58, far: 190, rest: [500, 680], tell: 31, after: 'spent' }, guard: { name: 'guard', rest: [260, 400] },
  ev(e, F, n, x, y) {
    if (n === 'crack') { F.sfx('smash'); F.debris(x, y, 4, CHIP); }
    else if (n === 'block') { F.sfx('swingHeavy'); F.shoot(e, { x, y: e.y - 9, vx: e.face * 3.3, r: 9, frames: BLOCK, dur: 5, life: 84, own: 1, ghost: true, pierce: true, dmg: Math.ceil(F.st(e).atk * 0.9), think: along, onEnd: melt }); }
    else if (n === 'slip') F.sfx('slip'); else if (n === 'bump') { F.sfx('thud'); F.shake(3); F.spawnFx('dust', x, y); }
    else if (n === 'rise') { F.sfx('rise'); F.debris(x, y - 2, 4, CHIP); } else if (n === 'melt') { F.sfx('smash'); F.debris(x, y - 12, 5, CHIP); }
  },
  rang(e, F) { F.sfx('ting'); F.debris(e.x + e.face * 62, e.y - 40, 4, CHIP); },
});
