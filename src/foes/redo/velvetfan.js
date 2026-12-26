// The Velvet Fan, remade (painted by tools/art/foes/redo/portent5/velvetfan.mjs). As it did, it comes on fan spread, and pecks. New:
//   slap    it shuts its fan, and drops him a curtsey, and stays down in it; and the fan, all of a piece, comes over its back and lays the floor before it flat. Step back out of its reach, or be behind
//           it. It has the thing to pick up again afterwards
//   guard   the whole fan flung open before it, right round, every eye looking: one light blow is stopped by it, and the eyes shut
import { wader, play, rest } from './_waders.js';
export default wader('velvetfan', { peck: 60, gap: 42, lag: [58, 88], move: 'slap', from: 0, to: 54, lap: [340, 520] }, {
  wide: 16, ring: 'knock',
  slap(e, F) { if (e.tm === 46) { F.shake(3); F.spawnFx('dust', e.x + e.face * 34, e.y); F.spawnFx('dust', e.x + e.face * 48, e.y); } if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 44) play(e, F, 'recover'); },
  recover(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
});
