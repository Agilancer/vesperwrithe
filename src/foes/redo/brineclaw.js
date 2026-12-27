// The Brineclaw, remade (painted by tools/art/foes/redo/wake3/brineclaw.mjs): a drowned docker, and the crab that has his arm. As he did, he takes the claw up over his head, wide open, and brings it out and shut. New:
//   cock, jet   he holds it out before him and it opens past where it should, a click at a time; and it shuts like a pistol, and a bar of water goes across the room at the height of a man's head. Duck it. Then it is stuck, and he has both hands to it
//   guard       shut, and stood on its end before him: one light blow rings on the shell
import { hand, play } from './_hands.js';
export default hand('brineclaw', { peck: 88, gap: 42, lag: [40, 66], move: 'cock', kind: 'ranged', from: 56, to: 176, lap: [380, 560], tired: 74 }, {
  ring: 'clang', wide: 22,
  cock(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { F.shake(3); play(e, F, 'jet'); } },
  jet(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
});
