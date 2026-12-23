// The Furnace Walker, remade (painted by tools/art/foes/redo/constructs/furnace.mjs). As it did, it takes coals out of its own mouth and lobs
// them, three at a time, short, true and long; where one falls it burns a while; and it backs off from a man who comes up to it. New:
//   roar    it throws its door open and leans back on its heels, and the fire in it goes white; and then it breathes out. Step back out of
//           the length of it, or be past it: it can only burn what is before its mouth
//   guard   a shutter drops over its mouth and it folds its arms across that: one light blow rings on the plate
import { own, play, rest, begin, set, sgn } from './_own.js';
const COAL = set('furnace', 'coal', 4);
const IRON = ['#1e2230', '#343c50', '#56627c', '#8e9cb4'];
// it falls, and lies and burns there
function coal(s, F) {
  if (s.burn) { if (--s.burn <= 0) s.dead = true; if ((s.t & 7) === 0) F.spawnFx('flame', s.x, s.y + 3); return; }
  if (s.vy > 0 && F.solid(s.x, s.y + s.vy + 2)) { const f = F.floorAt(s.x, s.y - 4, s.y + 12); if (f !== null) { s.y = f - 3; s.vx = s.vy = s.g = 0; s.burn = 80; s.life = 999; F.spawnFx('fire', s.x, f); F.sfx('candle'); } }
}
const walk = (e, F, dir) => { if (!F.step(e, dir * F.st(e).spd)) { if (e.anim !== 'walk') F.anim(e, 'walk'); return true; } return false; };
export default own('furnace', {
  poise: 0.3, ring: 'clang', fell: 'clang', lands: 'slam', wide: 24, guard: { odds: 0.28, r: 58 },
  each(e) { if (e.cd2 > 0) e.cd2--; e.harmless = e.state === 'roar'; },
  ev(e, F, v, x, y) {
    if (v === 'burst') { F.spawnFx('burst_big', x, y); F.debris(x, y, 10, IRON); F.sfx('thud'); return; }
    if (v !== 'coal') return; const dx = F.p.x - x; F.sfx('swingHeavy');
    for (const k of [0.8, 1, 1.2]) { const T = F.clamp((Math.abs(dx) * k) / 2.4, 14, 80); F.shoot(e, { x, y, vx: sgn(dx || e.face) * 2.4, vy: F.clamp((F.p.y - 4 - y - 0.06 * T * T) / T, -5, 0), g: 0.12, r: 4, life: 220, token: true, frames: COAL, dur: 4, think: coal }); }
  },
  lob(e, F) { if (F.done(e)) rest(e, F, F.irnd(38, 78)); },
  roar(e, F) { const i = F.frame(e); if (i >= 5 && i <= 7) F.shake(1); if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return;
    if (e.back > 0) { e.back--; if (walk(e, F, -sgn(F.dx(e)))) { e.face = -sgn(F.dx(e)); return; } e.back = 0; }
    F.face(e); const seen = F.seen(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 62 && dy < 24 && begin(e, F, 'roar', 'melee', 200, F.irnd(400, 600))) return;
    if (d < 60 && !(e.cd2 > 0)) { e.back = 30; e.cd2 = 160; return; }
    if (e.cd <= 0 && d < 210 && seen && begin(e, F, 'lob', 'ranged')) return;
    if (d > 210) e.near = 1; else if (d < 170) e.near = 0; if (!(e.near && walk(e, F, e.face)) && e.anim !== 'idle') F.anim(e, 'idle');
  },
});
