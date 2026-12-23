// The Plague-dead, remade (painted by tools/art/foes/redo/citydead/plaguedead.mjs). As it did, it comes on slowly, stops a way off, throws
// its head back and brings up a gout of bile that lies on the floor a while; and it bursts into a pool of it when it falls. New:
//   flop    close to him it goes up on its toes, arms flung up and the belly out, and hangs there; then it comes down full length like a
//           felled tree. Step back out of its length: it lies there on its face
//   guard   it hauls its rags up over its head and stands bowed under them: one light blow is lost in the cloth
import { own, rest, begin, set } from './_own.js';
const GOB = set('plaguedead', 'gob', 3), POOL = set('plaguedead', 'pool', 4), BILE = ['#1f644c', '#3e9866', '#80cc86'], DUST = ['#4a3f55', '#6b5f74', '#9a8ea0'];
// down on its face: it can neither be bumped into nor be stood up by a blow
const down = (e, F) => e.state === 'flop' && F.frame(e) >= 7, flat = (e, F) => down(e, F) && F.frame(e) < 10;
// the pool: it burns whoever stands in it, once in forty ticks
const lie = (s, F) => {
  s.vx = s.vy = 0; s.frames = [POOL[s.t < 6 ? 0 : s.t < 14 ? 1 : s.t < 90 ? 2 : 3]]; if (s.t % 40 === 0) s.hd = false; const p = F.p;
  if (!s.hd && !p.dead && s.t > 4 && Math.abs(p.x - s.x) < 21 && p.y > s.y - 10 && p.y - 54 < s.y) { F.hurt(s.dmg2, s.x); s.hd = true; }
};
const spill = (s, F) => { const f = F.floorAt(s.x, s.y - 8, s.y + 40); if (f === null) return; F.sfx('squelch'); F.shoot(s.from, { x: s.x, y: f, r: -999, dmg: 0, ghost: true, pierce: true, token: true, frames: [POOL[0]], dur: 6, think: lie, life: 120, dmg2: Math.max(1, Math.ceil(s.dmg * 0.6)) }); };
export default own('plaguedead', {
  poise: 0.3, ring: 'step', fell: 'squelch', lands: 'thud', wide: 20, guard: { odds: 0.28, r: 58 },
  ev(e, F, v, x, y) {
    if (v === 'fell') { F.shake(3); for (const d of [8, 28, 48]) F.debris(e.x + e.face * d, e.y - 3, 3, d === 28 ? BILE : DUST); return; }
    if (v !== 'rel') return; const p = F.p, g = 0.18, d = p.x - x, T = F.clamp(Math.abs(d) / 2.4, 14, 80);
    F.shoot(e, { x, y, vx: d / T, vy: F.clamp((p.y - y - 0.5 * g * T * T) / T, -7, 2), g, r: 5, frames: GOB, dur: 4, flip: d < 0, life: 120, dmg: Math.ceil(F.st(e).atk * 0.8), onEnd: spill }); F.sfx('squelch');
    F.debris(x, y, 3, BILE);
  },
  each(e, F) { e.flat = flat(e, F); e.harmless = down(e, F); }, steady: (e) => e.flat,
  die(e, F) { spill({ x: e.x, y: e.y - 4, from: e, dmg: F.st(e).atk }, F); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(68, 108)); },
  flop(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 46 && Math.abs(dy) < 16 && F.p.onGround && begin(e, F, 'flop', 'melee', 190, F.irnd(440, 640))) return;
    if (e.cd <= 0 && d < 140 && dy > -60 && dy < 40 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return;
    if (d > (e.ncd <= 30 ? 34 : 70) && F.walk(e, 0.2813)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
