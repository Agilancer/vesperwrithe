// The Fleam Heron, remade (painted by tools/art/foes/redo/portent5/fleamheron.mjs). As it did, it wades up and lets its head go off that neck like a thing off a string. New:
//   lance   it draws one foot up and stands, as it does in the runoff of the vats, perfectly still; and then all of its neck goes out along the floor. Jump it. The bill is in the stones to the pin
//           then, and it has to be got out
//   guard   both wings thrown over itself and down to the floor, like the shade a heron makes: one light blow slides off it
import { wader, play, rest } from './_waders.js';
export default wader('fleamheron', { peck: 60, gap: 40, lag: [54, 84], move: 'lance', from: 44, to: 84, lap: [380, 580] }, {
  wide: 13,
  lance(e, F) { if (e.tm === 58) { F.shake(1); F.debris(e.x + e.face * 84, e.y - 4, 4, ['#5a5a68', '#80808c', '#b0b0b6']); } if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 46) rest(e, F, F.irnd(50, 80)); },
});
