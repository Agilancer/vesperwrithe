// The Shambling Cap, remade (painted by tools/art/foes/redo/plants/shroom.mjs). As it did, it shuffles up and coughs three slow clouds of spores
// out from under its cap, and sheds one when it is hurt. New:
//   root    it kneels and drives both hands into the floor; and little caps come up out of the floor before it, one after another, away toward
//           him. The stones lift first: jump each as it comes, or walk off; it is tied to the floor by its own hands meanwhile
//   guard   the cap tipped forward like a buckler: one light blow thuds into it
import { own, rest, begin, set } from './_own.js';
const SPORE = set('shroom', 'spore', 6), UP = set('shroom', 'sprout', 8), DUR = 6;
const spore = (e, F, x, y, vx, vy) => F.shoot(e, { x, y, vx, vy, r: 7, life: 56, ghost: true, token: true, frames: SPORE, dur: 9, dmg: Math.ceil(F.st(e).atk * 0.8) });
// harmless while the stones lift and when it is going down again
const grow = (s) => { const i = Math.floor(((s.age = (s.age || 0) + 1)) / DUR); s.r = i >= 2 && i < 5 ? 6 : -99; };
export default own('shroom', {
  poise: 0.15, ring: 'squelch', fell: 'squelch', lands: 'thud', wide: 16, guard: { odds: 0.3, r: 56, cd: [220, 340] },
  each(e, F) {
    if (e.state !== 'root') { e.sow = 0; return; } if (!e.sow || e.sow > 5 || --e.wait > 0) return; e.wait = 9;
    const x = e.x + e.face * (24 + e.sow * 17), f = F.floorAt(x, e.y - 20, e.y + 20); e.sow++;
    if (f === null || F.solid(x, f - 6)) { e.sow = 9; return; }
    F.shoot(e, { x, y: f - 6, vx: 0, vy: 0, r: -99, life: DUR * 8 - 1, pierce: true, ghost: true, token: true, frames: UP, dur: DUR, think: grow, dmg: F.st(e).atk }); if (F.seen(e, 20)) F.sfx('step'); F.debris(x, f - 2, 3, ['#4a3f55', '#6b5f74', '#8a5c30']);
  },
  ev(e, F, v, x, y) {
    if (v === 'puff') { F.sfx('hiss'); for (let i = 0; i < 3; i++) spore(e, F, x, y, e.face * (0.5 + i * 0.15), 0.12); }
    if (v === 'sow') { e.sow = 1; e.wait = 20; }
  },
  shaken(e, F) { spore(e, F, e.x, e.y - 34, -e.face * 0.3, -0.2); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  root(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 30 && d < 112 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'root', 'ranged', 200, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 64 && dy < 40 && begin(e, F, 'attack', 'ranged')) return;
    if (d > 40 && F.walk(e, 0.45)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
