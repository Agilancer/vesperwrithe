// The Vesperwing, remade (painted by tools/art/foes/redo/vigil/vesperwing.mjs): a hunting bird of a knight, on his post as he always was (./_watch.js).
//   cross   one blade down across him, held, and the other up after it. vault: down on his heels, and over, with both of them before him.
//           riposte: from his hip, level. shy: back over his heels, out of the way of you
// and two things of his own:
//   stoop   he goes down on his haunches with his blades and his cape laid back like wings; and he is off, flat, at the height of your
//           breast, from one side of you to the other. Get down under him. He never lands well: go in then
//   guard   he draws his cape about him and crosses his blades on it, as a hawk sleeps; and a light blow does not wake him
import { watch, play, whole, force } from './_watch.js';
export default watch('vesperwing', { drill: { cross: 74, vault: 96, riposte: 78 }, near: 62 }, {
  poise: 0.26,
  start(e, F, d) { if (d < 56 || d > 168) return false; F.face(e); if (!whole(e, F, 156) || !play(e, F, 'stoop')) return false; e.ncd = F.irnd(320, 480); return true; },
  stoop(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { force(e, F, 'glide'); e.gl = e.t; F.trail(e, 34); F.sfx('dash'); } },
  glide(e, F) { const past = -F.dx(e) * e.face; if (e.bump || e.t - e.gl > 40 || (past > 54 && e.t - e.gl > 10)) { F.releaseToken(e); force(e, F, 'spent'); } },
  over: (e) => e.state === 'glide',
  ev(e, F, v, x, y) { if (v === 'off') { if (F.seen(e, 20)) { F.spawnFx('dust', x, y); F.sfx('swing'); } return true; } return v === 'pant'; },
});
