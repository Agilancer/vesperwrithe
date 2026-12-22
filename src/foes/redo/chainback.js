// The Chainback, remade (painted by tools/art/foes/redo/razorbacks/chainback.mjs): an ape that broke its mooring chain and still wears it.
// Its old fight (_razorback.js), and two things of its own:
//   whirl   from a few steps off it takes up the loose end of the chain, swings it once about its head, drops the shoulder, and lays it out
//           along the floor before it: long, and no higher than his shins. Jump it, or be out of its length, or be inside its arms
//   guard   its forearms crossed, wound in the chain: a light blow from in front rings off; a heavy one, or one from behind, goes through
import { razorback } from './_razorback.js';
export default razorback('chainback', {
  first: 1, own: { name: 'whirl', near: 52, far: 116, rest: [520, 700], tell: 38 }, guard: { name: 'guard', rest: [260, 400] },
  ev(e, F, n, x, y) {
    if (n === 'whirl') F.sfx('swing'); else if (n === 'drop') F.sfx('rattle');
    else if (n === 'lash') { F.sfx('swingHeavy'); F.shake(2); F.spawnFx('dust', x, y); F.spawnFx('dust', x - e.face * 34, y); F.debris(x, y - 2, 3, ['#8094b2', '#5a6884']); }
  },
  rang(e, F) { F.sfx('rattle'); F.debris(e.x + e.face * 46, e.y - 48, 2, ['#eac2c6', '#8094b2']); },
});
