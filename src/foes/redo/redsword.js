// The Red Swordsman, remade (painted by tools/art/foes/redo/soldiery/redsword.mjs). The quick one, and the fencer.
//   impale  the blade level by his ear and his free hand on you, held; the lunge. reap: from behind his back, round at the
//           thigh. attack: from over his plumes. rising: the point off the flags and up. check: the pommel, in the face
// and two things of his own:
//   draw    he puts the sword up, all but a hand's breadth of it, and crouches with his hand on the hilt; then it is out, long
//           and low. Jump it, or be further off
//   guard   swung at, he may hang the blade before him. Light blows ring off it; the third running he answers with the lunge
import { soldier, force, swungAt } from './_soldiery.js';
import { seek } from './_rogues.js';
export default soldier('redsword', {
  poise: 0.15, cd: [52, 86], forms: ['impale', 'reap', 'attack', 'rising'], own: 'draw', ownCd: [260, 420], guard: [44, 62], gcd: [200, 320],
  raise: (e, F) => swungAt(e, F, 0.5),
  turned(e, F) { if (e.gn < 3) return; F.face(e); e.kb = 0; force(e, F, 'impale'); seek(e, F, 2); e.cd = Math.max(e.cd, F.irnd(52, 86)); },
});
