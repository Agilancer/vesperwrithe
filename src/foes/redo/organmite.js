// The Organ Mite, remade (painted by tools/art/foes/redo/vigil/organmite.mjs). As it did: three notes at him, up the scale (over the low ones, under the high one); and the high fist, over and down. New:
//   swell, blast, winded   its bellows filled till they creak, the whole rank let down on its hinge to look at him, and all of it let go at once at the height of his head. Duck. Then there is not a breath in it, and what he gets to it tells double
//   guard                  its two fists one on the other, nails up
import { sentry, play, rest, begin, set } from './_sentry.js';
const NOTE = set('organmite', 'note', 3), LANE = [12, 28, 46];
export default sentry('organmite', { drill: { pipe: 216, pound: 75 }, ranged: 'pipe', speed: 0.4 }, {
  ring: 'knock', wide: 28, each(e) { e.harmless = e.state === 'spent'; },
  start: (e, F, d) => d < 150 && begin(e, F, 'swell', 'ranged', 240, F.irnd(380, 600)),
  // each leaves the pipe that sounds it, and comes to its own height on the way: the low ones to be gone over, the high one under
  ev(e, F, v, x, y) { const lane = e.y - LANE[F.clamp(Math.round((e.y - 40 - y) / 8), 0, 2)], think = (q) => { q.y += F.clamp((lane - q.y) * 0.34, -5, 5); }; F.shoot(e, { x, y, think, vx: 3 * e.face, vy: 0, r: 5, parry: true, life: 90, frames: NOTE, dur: 5, flip: e.face < 0, onEnd: (q) => F.debris(q.x, q.y, 3, ['#d9a633', '#f7d868']) }); F.sfx('shot'); },
  swell(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { F.shake(3); play(e, F, 'blast'); } },
  blast(e, F) { if (e.tm < 18 && (e.tm & 3) === 0) F.shake(2); if (F.done(e)) { F.releaseToken(e); play(e, F, 'winded', 'spent'); } },
  spent(e, F) { if (e.tm > 72) rest(e, F, F.irnd(26, 42)); },
});
