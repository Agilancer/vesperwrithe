// The Cockatrice, remade (painted by tools/art/foes/redo/drakes/cockatrice.mjs). As it did, it struts, its head standing still while the rest of it comes up under it; close to, up goes the head and
// down like a pick, and up, and down again a step nearer; from further off it goes down on its hocks with its wings up, and leaps at him spurs first. New:
//   breathe  its crop swells red and its eye lights green; the head goes down to the flags, and what comes out of it rolls along them, grey and heavy. Leap it. It has no wind after, and hangs its neck
//   guard    both wings brought round before it like a pair of doors: one light blow is lost in the feathers
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BREATH = set('cockatrice', 'breath', 4), DUST = ['#5a5a68', '#80808c', '#b0b0b6'];
// it keeps to the floor, and thins, and is gone
const roll = (s, F) => { s.vx *= 0.992; if (s.t % 9 === 0) F.debris(s.x, s.y - 2, 1, DUST); };
export default own('cockatrice', {
  ring: 'step', fell: 'caw', lands: 'thud', wide: 15, guard: { odds: 0.28, r: 56 },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'spent'; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v === 'breath') { F.shoot(e, { x, y: e.y - 7, vx: e.face * 2.9, vy: 0, r: 6, pierce: true, token: true, frames: BREATH, dur: 5, life: 62, flip: e.face < 0, think: roll }); } },
  peck(e, F) { if (F.done(e)) rest(e, F, F.irnd(110, 150)); },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 4.4, e.face * Math.min(2.8, Math.abs(F.dx(e)) / 30)); play(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { if (e.ground && e.tm > 3) { F.releaseToken(e); play(e, F, 'land', 'landing'); } else if (e.tm > 160) rest(e, F, 40); },
  landing(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  breathe(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 40) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (d < 40 && dy < 26) { if (begin(e, F, 'peck')) return; }
      else if (e.ncd <= 0 && d > 50 && d < 130 && dy < 12 && begin(e, F, 'breathe', 'ranged', 200, F.irnd(420, 640))) return;
      else if (d > 60 && d < 140 && dy < 40 && begin(e, F, 'crouch')) return;
    }
    if (d > 30 && F.walk(e, F.st(e).speed || 0.7)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
