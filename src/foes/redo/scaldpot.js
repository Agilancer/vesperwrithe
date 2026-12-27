// Madam Scald, remade (painted by tools/art/foes/redo/portent6/scaldpot.mjs). As she did, she trots up, leans back, and gives him a mouthful of steam. New:
//   boil    she sits up with a paw on her own lid; and it will not be held, and out it goes over his head: a long arch of tea, whose foot comes home along the floor to her. It is the foot that scalds. Step in under
//           the arch, or be past the far end of it. She has not a drop left after
//   guard   a lady is not at home: her cosy down over her. One light blow goes into the wool
import { wader, rest, play } from './_waders.js';
import { strike } from './_stalks.js';
export default wader('scaldpot', { peck: 42, gap: 28, lag: [44, 73], move: 'boil', from: 48, to: 108, lap: [340, 500] }, {
  wide: 15, fell: 'smash', ring: 'knock', lands: 'clank',
  boil(e, F) { if (e.tm < 22) F.face(e); if (F.done(e)) strike(e, F, 'pour'); },
  pour(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 74) rest(e, F, F.irnd(16, 34)); },
});
