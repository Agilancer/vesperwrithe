// The Iron Ward Swordsman, remade (painted by tools/art/foes/redo/soldiery/ironsword.mjs). A sword, and a shield he believes in.
//   rising  bowed down behind the shield, the point trailing; and up. attack: from behind his helm, down over the rim. impale: level
//           at his cheek, and out. reap: the shield thrown wide and the blade round from behind his back. check: the shield, in the face
//   and as he stands or walks two light blows in three ring off the shield: go in as he swings, or hit him hard
// and two things of his own:
//   murder  the shield goes round onto his back and the sword end for end: he has it by the blade, and its hilt comes down like a
//           hammer. Step back from it; it stays where it fell, and so does he, and there is no shield before him
//   guard   down on one knee, the shield's foot on the flags. The third light blow running he answers with the shield
import { soldier, force, rest, swungAt } from './_soldiery.js';
import { seek } from './_rogues.js';
export default soldier('ironsword', {
  poise: 0.25, cd: [56, 86], forms: ['rising', 'attack', 'impale', 'reap'], own: 'murder', ownCd: [300, 460], guard: [46, 66], gcd: [220, 340], dmg: { murder: 1.25, check: 0.8 },
  raise: (e, F) => swungAt(e, F, 0.4),
  turned(e, F) { if (e.gn < 3) return; F.face(e); e.kb = 0; force(e, F, 'check'); seek(e, F, 1); e.cd = Math.max(e.cd, F.irnd(50, 80)); },
  shield(e, F) { if (e.state !== 'idle' && e.state !== 'walk' && e.state !== 'block') return false; if (Math.random() > 0.7) return false; force(e, F, 'block'); e.kb = -e.face; if ((e.rung = (e.rung || 0) + 1) >= 3) { e.rung = 0; e.cd = 0; } return true; },
  block(e, F) { if (F.done(e)) rest(e, F); },
  ev(e, F, v, x, y) { if (v === 'turn') { if (F.seen(e, 20)) F.sfx('clank'); return true; } if (v !== 'fell') return false; if (F.seen(e, 20)) { F.shake(3); F.spawnFx('dust', x, y); F.spawnFx('spark', x, y - 3); F.sfx('clang'); } return true; },
});
