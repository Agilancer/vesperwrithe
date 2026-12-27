// The Ironmaw, remade (painted by tools/art/foes/redo/razorbacks/ironmaw.mjs): the laboratory's ape, with the iron jaw they gave it. Its old fight (_razorback.js),
// and two things of its own:
//   trap    it winds the jaw open like a gin, three clicks of the ratchet, holds it, and goes for him with the whole of it: step back out of its reach. It shuts so
//           well that it cannot get it open again, and it stands there with both hands at it
//   guard   its hands behind its back and its iron chin put out: a light blow from in front rings off it; a heavy one, or one from behind, does not
import { razorback } from './_razorback.js';
export default razorback('ironmaw', {
  first: 0, own: { name: 'trap', near: 50, far: 118, rest: [500, 680], tell: 27, after: 'spent' }, guard: { name: 'guard', rest: [260, 400] },
  ev(e, F, n, x, y) {
    if (n === 'click') F.sfx('tick'); else if (n === 'tug') F.sfx('grind');
    else if (n === 'snap') { F.sfx('clang'); F.shake(3); F.debris(x, y, 3, ['#fcdc70', '#eaf2fa']); }
    else if (n === 'ping') { F.sfx('clang'); F.debris(x, y, 2, ['#fcdc70', '#b4c2d4']); }
  },
  rang(e, F) { F.sfx('clang'); F.debris(e.x + e.face * 44, e.y - 62, 3, ['#fcdc70', '#eaf2fa']); },
});
