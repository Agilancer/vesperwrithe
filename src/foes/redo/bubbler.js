// The Bubbling Ooze, remade (painted by tools/art/foes/redo/slimes/bubbler.mjs). As it did, it slides up to its distance, puts up a neck, and
// blows a bubble off the end of it that comes after him. New:
//   wave    it draws itself up into a wave with the skull in the curl of it, and stands; then the wave breaks. Be out from under, or over it
//   guard   one great bubble blown up round the whole of it: one light blow breaks that, and nothing else
import { own, rest, begin, set, puff } from './_own.js';
const BUBBLE = set('bubbler', 'bubble', 4), POP = set('bubbler', 'pop', 3), WET = ['#285676', '#84bccc', '#c6eaee'];
export default own('bubbler', {
  poise: 0.16, ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 18, guard: { odds: 0.32, r: 58 },
  each(e, F) { e.harmless = e.state === 'wave'; if (e.state === 'jolt' && e.tm === 5) F.debris(e.x, e.y - 24, 7, WET); },
  ev(e, F, v, x, y) {
    if (v === 'break') { F.shake(3); F.debris(x + e.face * 40, e.y - 6, 9, WET); for (const d of [20, 48]) F.spawnFx('dust', e.x + e.face * d, e.y); return; }
    F.sfx('squelch'); F.shoot(e, { x, y, vx: e.face * 0.8, vy: -0.35, home: 0.035, r: 6, life: 230, parry: true, token: true, frames: BUBBLE, dur: 8, dmg: F.st(e).atk, onEnd: (s, F) => puff(s.from, F, POP, s.x, s.y) });
  },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(90, 150)); },
  wave(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 52 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'wave', 'melee', 200, F.irnd(420, 640))) return;
    if (e.cd <= 0 && d < 220 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return;
    // once its bubble is away it comes on, if it has the wave in it
    if (d > (e.ncd < 120 ? 44 : 110) && F.walk(e, 0.45)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
