// The Longcase Clock, remade (painted by tools/art/foes/redo/mimics/caseclock.mjs). As it did, it walks at him corner by corner, its door flies
// open, and the scythe that hangs where the pendulum should comes through. New:
//   topple   its hands run round and round while it rocks back on its heel; then over it goes on its face, all its length. Step back out of it, or
//            get behind it; it lies there a good while, and has to be hauled up again
//   guard    the blade drawn up short across its own dial: one light blow rings on it
import { own, rest, begin } from './_own.js';
import { bonus } from '../_beats.js';
const down = (e, F) => e.state === 'topple' && F.frame(e) >= 6 && F.frame(e) < 13;
export default own('caseclock', {
  poise: 0.18, ring: 'clang', fell: 'creak', lands: 'slam', wide: 30, guard: { odds: 0.28, r: 62, cd: [240, 360] },
  hit(e, dmg, a, F) { if (e.lies) bonus(e, F, dmg, a, 0.8); },   // on its face, and its works open to him
  steady: (e) => e.state === 'topple' && e.lies,
  each(e, F) { e.lies = down(e, F); e.harmless = e.lies; },   // a clock on its face is furniture
  ev(e, F, v) { if (v !== 'crash') return; F.shake(4); F.sfx('slam'); F.sfx('die'); F.debris(e.x + e.face * 60, e.y - 4, 8, ['#5a3a22', '#8a5c30', '#c89a3c']); for (const x of [20, 48, 76]) F.spawnFx('dust', e.x + e.face * x, e.y); },
  swing(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  topple(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    if ((e.t % 32) === 0 && F.seen(e)) F.sfx('tick');   // it goes; and it strikes on every other tick of it
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 26 && d < 74 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'topple', 'melee', 220, F.irnd(360, 520))) { F.sfx('toll'); return; }   // it tolls once before it goes over
    if (e.cd <= 0 && d < 44 && dy < 40 && (e.t & 63) < 3 && begin(e, F, 'swing')) return;
    if (d > 36 && F.walk(e, 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
