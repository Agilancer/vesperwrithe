// The Saw Helix, remade (painted by tools/art/foes/redo/portent6/sawhelix.mjs). As it did, it comes up to him at its own pace, draws its head in, and out comes the saw it has for a tongue. New:
//   bore    in goes all of it but the shell, and that turns, and goes down into the floor where it stands; and the teeth of it come along the floor at him, to a wall, an edge, or past him. Jump it, or strike it.
//           It comes up again some way on, and does not know which way round it is
//   guard   nobody at home and every tooth out: one light blow rings on it
import { wader, play, rest } from './_waders.js';
const RUN = 2.7, FAR = 44;
export default wader('sawhelix', { peck: 46, gap: 30, lag: [47, 78], move: 'bore', from: 58, to: 150, lap: [360, 540] }, {
  wide: 15, fell: 'squeal', ring: 'clang', lands: 'clang', size: (e) => (e.state === 'fin' ? [13, 14] : [15, 27]),
  each(e) { e.liveCycle = true; e.harmless = e.state !== 'idle' && e.state !== 'walk'; },
  bore(e, F) { if (e.tm < 12) F.face(e); if (e.tm > 14 && !(e.tm & 7)) F.spawnFx('dust', e.x + ((e.tm >> 3) & 1 ? 12 : -12), e.y); if (F.done(e)) play(e, F, 'fin'); },
  fin(e, F) { if (!(e.tm % 9)) F.spawnFx('dust', e.x - e.face * 14, e.y); if (F.step(e, e.face * RUN) || e.tm > FAR || F.dx(e) * e.face < -56) { e.vx = 0; play(e, F, 'rise'); } },
  rise(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent', 'dazed'); } },
  dazed(e, F) { if (e.tm > 82) rest(e, F, F.irnd(16, 34)); },
});
