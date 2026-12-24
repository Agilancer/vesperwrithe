// The Weapon Rack, remade (painted by tools/art/foes/redo/mimics/weaponrack.mjs). As it did, it keeps off corner by corner, draws the spear
// up out of itself, leans back and heaves it. New:
//   level   every iron sinks down into it; it tips up on its front feet, goes over on its face, and comes grinding along the stones with all four of them out before it.
//           Go over the top of it; it is a long while getting up again
//   guard   the halberd and the axe crossed over its brow: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
import { bonus } from '../_beats.js';
const SPEAR = set('weaponrack', 'spear', 1);
export default own('weaponrack', {
  poise: 0.14, ring: 'clang', fell: 'creak', lands: 'slam', wide: 24, guard: { odds: 0.3, r: 62 },
  hit(e, dmg, a, F) { if (e.state === 'haul') bonus(e, F, dmg, a); },   // on its face, getting up: hit it now
  each(e) { e.harmless = e.state === 'charge' || e.state === 'haul'; },
  ev(e, F, v, x, y) { if (v !== 'spear') return; const a = Math.atan2(F.p.y - 30 - y, F.p.x - x); F.sfx('swing'); F.shoot(e, { x, y, vx: Math.cos(a) * 4.6, vy: Math.sin(a) * 4.6, g: 0.03, r: 4, life: 140, stick: 40, parry: true, token: true, frames: SPEAR, dur: 9, dmg: F.st(e).atk }); },
  // three, one after another, in the order they hang; and then it has nothing left to throw but itself
  hurl(e, F) { if (F.done(e)) { e.thrown = (e.thrown || 0) + 1; rest(e, F, e.thrown < 3 ? F.irnd(24, 38) : F.irnd(50, 70)); } },
  level(e, F) { if (F.done(e)) { for (let i = 0; i < 8; i++) F.step(e, e.face * 4); play(e, F, 'charge');   // its foot stays where it was; the middle of it is out ahead now
    e.run = 0; F.shake(3); for (const d of [-10, 14, 34]) F.spawnFx('dust', e.x + e.face * d, e.y); } },
  charge(e, F) {
    const v = Math.min(3.2, 1.2 + e.tm * 0.18); e.run += v; if (F.G.tick % 5 === 0) { F.spawnFx('dust', e.x - e.face * 18, e.y); if (F.seen(e)) F.spawnFx('spark', e.x + e.face * 20, e.y - 2); }
    if (F.step(e, e.face * v)) { F.sfx('clang'); F.shake(2); e.kb = -e.face * 1.2; play(e, F, 'haul'); } else if (e.run > 170 || (F.dx(e) * e.face < -50 && e.run > 60)) { e.kb = e.face * 1.6; play(e, F, 'haul'); }
  },
  haul(e, F) { if (F.done(e)) { e.thrown = 0; rest(e, F, F.irnd(60, 100)); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (!e.ground) return;
    const bare = e.thrown >= 3;
    if (e.cd <= 0 && (bare || e.ncd <= 0) && d > (bare ? 70 : 112) && d < 200 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'level', 'melee', 260, F.irnd(520, 740))) return;
    if (e.cd <= 0 && !bare && d < 210 && F.seen(e) && begin(e, F, 'hurl', 'ranged')) return;
    const go = d > 150 ? F.walk(e, 0.4) : d < 90 ? !F.step(e, -e.face * 0.4) : false, a = go ? 'walk' : 'idle'; if (e.anim !== a) F.anim(e, a);
  },
});
