// Candlemas, remade (painted by tools/art/foes/redo/vigil/candlemass.mjs): a chapel's plate with three candles on its hat, and a censer on a staff. On his
// post as he always was (./_watch.js).
//   crush   over his shoulder and down. toll: down, and again where you went. hook: from behind him, level, at your breast
//   shy     back over his heels, out of the way of you
// and two things of his own:
//   compline  he sets the staff up before him, and his candles go out: one; two; and the tall one. On that it comes down, and what fire there was in
//             it goes out along the flags both ways, low. Count with him, and be off the ground, or well off, at three. Then he has no light to see
//             by, and kneels till they burn again
//   guard     on one knee behind the staff of it, as at his prayers, and all three burning high
import { watch, play, whole } from './_watch.js';
export default watch('candlemass', { drill: { crush: 88, toll: 88, hook: 84 }, near: 62 }, {
  poise: 0.26,
  start(e, F, d) { if (d > 84) return false; F.face(e); if (!whole(e, F, 88) || !play(e, F, 'compline')) return false; e.ncd = F.irnd(340, 500); return true; },
  compline(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v, x, y) {
    if (v === 'snuff') { if (F.seen(e, 20)) F.sfx('hiss'); return true; } if (v === 'light') { if (F.seen(e, 20)) F.sfx('ok'); return true; }
    if (v === 'ring') { F.sfx('slam'); F.shake(3); F.spawnFx('dust', x - 60 * e.face, y); F.spawnFx('dust', x + 26 * e.face, y); return true; } return false;
  },
});
