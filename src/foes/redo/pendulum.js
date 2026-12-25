// The Pendulum Walker, remade (painted by tools/art/foes/redo/constructs/pendulum.mjs). As it did, it lets its axe go through what is before it, and from further off it winds itself and comes on, one step to
// a swing, until it has run down, and stands bent over with its hands hanging. New:
//   strike   the axe is pulled up short beneath it, it goes up on its toes, and both hands run round to twelve; then it strikes: down it comes on whatever is under it, axe first. Be out from
//            before it. It has sat down on its own axe, and has to get up
//   guard    down on its hocks with the axe held up before it: one light blow rings on it
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('pendulum', {
  poise: 0.3, ring: 'clang', fell: 'creak', lands: 'slam', wide: 30, guard: { odds: 0.28, r: 66, cd: [240, 340] },
  steady: (e) => e.state === 'measure' || e.state === 'chop',
  each(e) { e.liveCycle = true; e.harmless = /^(swing|wind|measure|strike|chop|spent|dazed)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a, 0.8); if (open(e)) return true; },
  swing(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  wind(e, F) { if (F.done(e)) { play(e, F, 'measure'); e.run = 0; } },
  // every swing is a blow of its own
  measure(e, F) { const i = F.frame(e); if (i !== e.beat) { e.beat = i; if (i === 0 || i === 4) { e.hd = false; e.run++; F.sfx('tick'); } } if (e.run > 6 || (F.step(e, e.face * 1.15) && e.tm > 10)) play(e, F, 'dazed'); },
  dazed(e, F) { F.releaseToken(e); if (e.tm > 50) rest(e, F, F.irnd(30, 60)); },
  strike(e, F) { if (e.tm < 22) F.face(e); if (F.done(e)) { play(e, F, 'chop'); F.shake(1); } },
  chop(e, F) {
    if (e.tm <= 3) F.step(e, e.face * 5); if (e.tm === 4) { F.shake(5); F.spawnFx('dust', e.x - 18, e.y); F.spawnFx('dust', e.x + 18, e.y); F.debris(e.x, e.y - 4, 6, ['#5e5450', '#8a7c74', '#b4a69a']); }
    if (F.done(e)) play(e, F, 'spent');
  },
  spent(e, F) { F.releaseToken(e); if (e.tm > 62) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && F.seen(e) && dy > -40 && dy < 24) {
      if (e.ncd <= 0 && d < 40 && F.p.onGround && Math.abs(dy) < 14 && begin(e, F, 'strike', 'melee', 200, F.irnd(400, 600))) return;
      if (d > 56 && d < 130 && dy > -24 && begin(e, F, 'wind', 'melee', 220)) return;
      if (d < 56 && begin(e, F, 'swing')) return;
    }
    if (d > 40 && F.walk(e, F.st(e).speed || 0.75)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
