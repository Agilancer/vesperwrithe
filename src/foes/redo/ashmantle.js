// The Ash Mantle, remade (painted by tools/art/foes/redo/vigil/ashmantle.mjs): a stove in harness, and a hammer with one hot face. On his post as he
// always was (./_watch.js).
//   crush   over his shoulder and down. verdict: from behind him, low, and up. toll: down, and again where you went
//   shy     back over his heels, out of the way of you
// and two things of his own:
//   drag    he lets the hot face of it down on the flags behind him and comes at you with it dragging, sparks all the way, and it goes up through
//           where you are. Not to be stood before: back, and back, or over him before he is there. He blows like a bellows after it; go in then
//   guard   the head of the hammer up before his face, both hands under it: iron, a hand thick
import { watch, play, whole } from './_watch.js'; import { seek } from './_rogues.js';
const RUN = 4, UP = 8;   // (the first key of his run, and the one the hammer comes round on)
export default watch('ashmantle', { drill: { crush: 82, verdict: 76, toll: 82 }, near: 60, far: 92 }, {
  poise: 0.3,
  start(e, F, d) { if (d < 92 || d > 138) return false; F.face(e); if (!whole(e, F, 132) || !play(e, F, 'drag')) return false; e.ncd = F.irnd(320, 480); return true; },
  drag(e, F) { const i = F.frame(e); if (i < RUN) F.face(e); else if (i < UP && Math.abs(F.dy(e)) < 24 && F.dx(e) * e.face < 60) seek(e, F, UP); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v, x, y) {
    if (v === 'scrape') { if (F.seen(e, 20)) { F.sfx('rattle'); F.spawnFx('spark', x, y); } return true; }
    if (v === 'out') { if (F.seen(e, 20)) { F.sfx('swingHeavy'); F.spawnFx('spark', x, y); } return true; }
    if (v === 'thud') { if (F.seen(e, 20)) { F.sfx('thud'); F.spawnFx('dust', x, y); } return true; } return false;
  },
});
