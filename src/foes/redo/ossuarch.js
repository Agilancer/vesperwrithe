// The Ossuarch, remade (painted by tools/art/foes/redo/razorbacks/ossuarch.mjs): the ape the chapel buried with its saints, that came up again wearing some of them.
// Its old fight (_razorback.js), and two things of its own:
//   wheel   it tucks its head in, goes round once where it stands, and comes over the floor like a wheel with its ribs out: jump it. It goes clean by him,
//           and then sits where it stops while the chapel goes on turning
//   guard   both forearms up before its face like a boxer: a light blow from in front is turned; a heavy one, or one from behind, is not
import { razorback } from './_razorback.js';
export default razorback('ossuarch', {
  first: 2, own: { name: 'wheel', near: 54, far: 150, rest: [500, 680], tell: 38, after: 'spent', through: true }, guard: { name: 'guard', rest: [260, 400] },
  ev(e, F, n, x, y) {
    if (n === 'grind') { F.sfx('rattle'); F.spawnFx('dust', x, y); }
    else if (n === 'off') { F.sfx('dash'); F.spawnFx('dust', x, y); }
    else if (n === 'over') { F.sfx('knock'); F.debris(x, y, 2, ['#bdb6b4', '#7e7680']); }
  },
  rang(e, F) { F.sfx('knock'); F.debris(e.x + e.face * 46, e.y - 56, 2, ['#e2dccc', '#8e8692']); },
});
