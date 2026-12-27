// The Chime Splitter, remade (painted by tools/art/foes/redo/vigil/chimesplitter.mjs): a gear on his crown that never stops turning, and an axe with the clock
// still in it. On his post as he always was (./_watch.js).
//   rake    off the floor before him, up, and down on you. vault: down on his heels, and over, axe and all. reap: from behind him, along your shins
//   shy     back over his heels, out of the way of you
// and two things of his own:
//   tock    he hangs the axe from his two fists like the bob of a clock: out it swings, low; and home, low; and then all the way over, and that is the
//           hour. Over the first and over the second, to the beat of it, and away from the third; or away from all of them
//   guard   the clock held before him with the blade of it to you, and it is stopped as long as he stands so
import { watch, play, whole } from './_watch.js';
export default watch('chimesplitter', { drill: { rake: 80, vault: 98, reap: 78 }, near: 60 }, {
  poise: 0.22,
  start(e, F, d) { if (d > 74) return false; F.face(e); if (!whole(e, F, 88) || !play(e, F, 'tock')) return false; e.ncd = F.irnd(320, 480); return true; },
  tock(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v) { if (v === 'tick') { if (F.seen(e, 20)) F.sfx(e.state === 'tock' ? 'clank' : 'ok'); return true; } return false; },
});
