// The Fire Newt, remade (painted by tools/art/foes/redo/drakes/firenewt.mjs). As it did, it skitters and hops at him and spits three coals
// over from a little way off. New:
//   flare   close to him it goes up on its hind legs and throws its frill open like a hot sun; then it is down in one breath of fire along
//           the floor. Step back out of it, or strike it while it stands. Burnt out, it lies there grey
//   guard   it rolls up nose to tail, its hot back outward: one light blow is lost on it
import { own, play, rest, begin, set } from './_own.js';
const COAL = set('firenewt', 'coal', 2);
// never a hop into a hole: there must be floor under the whole of where it comes down
const lands = (e, F) => [30, 40, 50, 60].every((d) => F.solid(e.x + e.face * d, e.y - 6) || F.floorAt(e.x + e.face * d, e.y - 12, e.y + 20) !== null);
export default own('firenewt', {
  ring: 'knock', fell: 'hiss', wide: 14, guard: { odds: 0.28, r: 58 },
  each(e) { e.harmless = e.state === 'flare' || e.state === 'breath'; },
  ev(e, F, v, x, y) { if (v !== 'spit') return; for (let j = 0; j < 3; j++) F.shoot(e, { x, y, vx: e.face * (1.6 + j * 0.5), vy: -2.2 - j * 0.3, g: 0.12, r: 3, life: 80, frames: COAL, dur: 3, flip: e.face < 0 }); F.sfx('shot'); },
  spit(e, F) { if (F.done(e)) rest(e, F, 90); },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 3.2, e.face * 1.8); play(e, F, 'air'); } },
  air(e, F) { if (e.ground && e.tm > 2) play(e, F, 'land'); },
  land(e, F) { if (F.done(e)) rest(e, F, Math.max(e.cd, 20)); },
  flare(e, F) { if (F.done(e)) play(e, F, 'breath'); },
  breath(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 50; if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 36 && Math.abs(F.dy(e)) < 16 && F.p.onGround && begin(e, F, 'flare', 'melee', 160, F.irnd(400, 600))) return;
    if (e.cd <= 0 && d > 40 && d < 130 && level && F.seen(e) && begin(e, F, 'spit', 'ranged')) return;
    if (d > 20 && e.tm > 30 && F.rnd() < 0.05 && lands(e, F)) { play(e, F, 'crouch'); return; }
    if (d > 16 && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
