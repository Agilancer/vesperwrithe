// The Walking Candelabrum, remade (painted by tools/art/foes/redo/mimics/candelabrum.mjs). As it did, it keeps off on its three feet, rears
// back and whips forward, and its three flames fly and burn where they land. New:
//   lower   down it goes till its candles stand out before it like a fork, one claw raking the floor; then it runs with them. Go over it;
//           it has blown them out by the end of its run, and stands there bent and smoking till they catch again
//   guard   it sinks down and swings one arm before its mask: one light blow rings on the brass
import { own, play, rest, begin, set, glow } from './_own.js';
const FLAME = set('candelabrum', 'flame', 10), FLY = FLAME.slice(0, 4), BURN = FLAME.slice(4);
const land = (s, F) => { if (s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; F.sfx('candle'); F.shoot(s.from, { x: s.x, y: f - 8, r: 7, life: 47, ghost: true, pierce: true, token: true, frames: BURN, dur: 8, dmg: Math.ceil(s.dmg * 0.5) }); };
const out = (e, F) => { const i = F.frame(e); return (e.state === 'fling' && i > 2 && i < 5) || (e.state === 'spent' && i > 1 && i < 5); };
export default own('candelabrum', {
  poise: 0.12, ring: 'clang', fell: 'creak', lands: 'clang', wide: 22, guard: { odds: 0.28, r: 58 },
  each(e, F) { glow(e, F, e.x + (e.state === 'charge' || e.state === 'lower' ? e.face * 30 : 0), e.y - (e.state === 'charge' || e.state === 'lower' ? 26 : 56), !e.dying && !out(e, F)); e.straight = e.state === 'charge'; e.harmless = e.state === 'charge' || e.state === 'spent'; },
  ev(e, F, v, x, y) {
    if (v !== 'fling') return; const p = F.p, g = 0.12; F.sfx('candle');
    for (let i = 0; i < 3; i++) { const t = 30 + i * 8, x0 = x + (i - 1) * 8; F.shoot(e, { x: x0, y, vx: F.clamp((p.x + (i - 1) * 18 - x0) / t, -3.4, 3.4), vy: (p.y - y - 0.5 * g * t * t) / t, g, r: 4, life: 150, token: true, frames: FLY, dur: 4, dmg: F.st(e).atk, onEnd: land }); }
  },
  fling(e, F) { if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  lower(e, F) { if (F.frame(e) % 2 && F.G.tick % 6 === 0) F.spawnFx('dust', e.x - e.face * 4, e.y); if (F.done(e)) { play(e, F, 'charge'); e.run = 0; F.sfx('dash'); } },
  charge(e, F) {
    const v = Math.min(3.1, 1 + e.tm * 0.2); e.run += v; if (F.G.tick % 6 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y);
    if (F.step(e, e.face * v)) { F.sfx('clang'); F.shake(1); e.kb = -e.face * 1.4; play(e, F, 'spent'); } else if (e.run > 190 || (F.dx(e) * e.face < -46 && e.run > 60)) { e.kb = e.face * 2; play(e, F, 'spent'); }
  },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (!e.ground) return;
    if (e.cd <= 0 && e.ncd <= 0 && d > 50 && d < 160 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'lower', 'melee', 240, F.irnd(520, 740))) return;
    if (e.cd <= 0 && d < 180 && F.seen(e) && begin(e, F, 'fling', 'ranged')) return;
    const go = d > 120 ? F.walk(e, 0.5) : d < 70 ? !F.step(e, -e.face * 0.5) : false, a = go ? 'walk' : 'idle'; if (e.anim !== a) F.anim(e, a);
  },
});
