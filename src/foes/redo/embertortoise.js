// The Ember Tortoise, remade (painted by tools/art/foes/redo/drakes/embertortoise.mjs). As it did, it plods after him; from off, its pipes roar and it coughs up a stone that bounces along the floor;
// near, or struck, it pulls everything in, where only a heavy blow or a hammer gets at it, and sits there with its own fire until it all comes out under the rim. It is burnt out then. New:
//   snap    its head goes back into the dark and the whole of it rocks on its heels; and the neck is out, twice as long as anyone would think, with the beak at the end. Back, or over it: it lies there
//           after, and it is soft
//   guard   the edge of the shell set on the floor against him: one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BOMB = set('embertortoise', 'bomb', 4), SHUT = /^(hide|hidden|smoulder)$/, BUSY = /^(attack|snap|spent|vent|guard|jolt|unhide)$/;
export default own('embertortoise', {
  ring: 'clang', fell: 'groan', lands: 'thud', wide: 19, guard: { odds: 0.28, r: 58 }, steady: (e) => SHUT.test(e.state) || e.state === 'vent',
  each(e) { e.liveCycle = true; e.harmless = /^(spent|snap|hide|hidden|smoulder)$/.test(e.state); },
  hit(e, dmg, a, F) {
    if ((e.state === 'hide' || e.state === 'hidden') && a && a.cls !== 'heavy' && a.cls !== 'crush') return false;
    pays(e, F, dmg, a); if (open(e)) return true;
    if (!BUSY.test(e.state) && !SHUT.test(e.state) && !(e.stop > e.t) && e.hp > dmg) { F.releaseToken(e); play(e, F, 'hide'); return true; }
  },
  ev(e, F, v, x, y) { if (v !== 'bomb') return; const vx = e.face * Math.min(2.4, Math.max(1, Math.abs(F.dx(e)) / 60)); F.shoot(e, { x, y, vx, vy: -4.2, g: 0.13, r: 4, bounce: 2, life: 160, frames: BOMB, dur: 4 }); F.shake(2); },
  hide(e, F) { if (F.done(e)) play(e, F, 'hidden'); },
  hidden(e, F) { if (e.tm > 44) { e.stop = e.t + 300; if (Math.abs(F.dx(e)) < 90 && F.claimToken(e, 1, 160, 'melee')) play(e, F, 'smoulder'); else rest(e, F, 40); } },
  smoulder(e, F) { if (F.done(e)) { play(e, F, 'vent'); F.shake(4); F.sfx('slam'); } },
  vent(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 64) rest(e, F, 60); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 110)); },
  snap(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0) {
      if (d < 58 && d > 14 && dy < 20 && e.ncd <= 0 && begin(e, F, 'snap', 'melee', 200, F.irnd(300, 460))) return;
      if (d < 44 && dy < 30 && !(e.stop > e.t)) { play(e, F, 'hide'); return; }
      if (d > 40 && d < 240 && F.seen(e) && begin(e, F, 'attack', 'ranged', 160)) return;
    }
    if (d > 50 && F.walk(e, F.st(e).speed || 0.3)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
