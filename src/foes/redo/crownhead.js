// The Dead King's Head, remade (painted by tools/art/foes/redo/heads/crownhead.mjs). As it did, it hangs off, throws its head back and flings
// its own crown at him, and hangs there bareheaded, hurt half as much again by every blow, until the crown comes home. New:
//   bow     it sinks to the stones and leans right back from him; then it comes along the floor with the crown before it like a harrow.
//           Jump it; it is a while getting its face up off the floor
//   guard   its beard wound about its face to the eyes: one light blow is lost in it. Never while it is bare
import { own, play, rest, begin, set, hover, slow } from './_own.js';
const CROWN = set('crownhead', 'crown', 6), floor = (e, F) => F.floorAt(e.x, e.y - 6, e.y + 120);
// out, slower and slower; and then home to his brow
function home(s, F) {
  const e = s.from; if (!e || e.dead || e.dying) { s.dead = true; return; } if (s.t % 10 === 0 && F.seen(e, 40)) F.sfx('swing');
  if (s.t < 44) { s.vx *= 0.975; s.vy *= 0.975; return; }
  const x = e.x + e.face * 2 - s.x, y = e.y - 30 - s.y, d = Math.hypot(x, y) || 1, v = Math.min(4, 0.8 + (s.t - 44) * 0.05); s.vx = (x / d) * v; s.vy = (y / d) * v; if (d < 8) s.dead = true;
}
export default own('crownhead', {
  ring: 'step', fell: 'groan', lands: 'thud', wide: 12, guard: { odds: 0.3, r: 56 }, may: (e) => !e.crown,
  low: (e) => e.state === 'harrow' || e.state === 'rise',
  each(e) { e.harmless = e.state === 'bow' || e.state === 'harrow' || e.state === 'rise'; },
  ev(e, F, v, x, y) { if (v !== 'crown') return; const a = Math.atan2(F.p.y - 30 - y, F.p.x - x); F.sfx('swing'); e.crown = F.shoot(e, { x, y, vx: Math.cos(a) * 3.4, vy: Math.sin(a) * 3.4, r: 6, ghost: true, pierce: true, token: true, life: 360, frames: CROWN, dur: 3, dmg: F.st(e).atk, think: home }); },
  hit(e, dmg, a, F) { if (!e.crown || e.crown.dead) return undefined; if (e.hp - dmg > 0) { e.hp -= Math.ceil(dmg * 0.5); play(e, F, 'hurtB'); } return true; },
  throw(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'bare'); },
  bare(e, F) { slow(e, F, 0.9); if (!e.crown || e.crown.dead) { e.crown = null; play(e, F, 'catch'); F.sfx('ok'); } },
  hurtB(e, F) { slow(e, F, 0.9); if (F.done(e)) play(e, F, 'bare'); },
  catch(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(80, 130)); },
  bow(e, F) { const f = floor(e, F); if (f === null) { rest(e, F, 40); return; } e.vx *= 0.8; e.vy = F.clamp((f - e.y) * 0.2, -2, 3.4); F.move(e); if (e.y > f) e.y = f; if (F.done(e)) { e.y = f; e.run = 0; play(e, F, 'harrow'); F.sfx('dash'); } },
  harrow(e, F) {
    const v = Math.min(4.4, 2 + e.tm * 0.2), x = e.x, f = F.floorAt(e.x + e.face * (v + 12), e.y - 14, e.y + 16); e.run += v; if (F.G.tick % 3 === 0) F.spawnFx(F.G.tick % 6 ? 'dust' : 'spark', e.x + e.face * 14, e.y - 1);
    if (f !== null) { e.vx = e.face * v; e.vy = 0; F.move(e); e.y = F.floorAt(e.x, e.y - 14, e.y + 16) ?? e.y; }
    if (f === null || Math.abs(e.x - x) < 0.5 || e.run > 200 || (F.dx(e) * e.face < -46 && e.run > 60)) { e.vx = e.vy = 0; play(e, F, 'rise'); }
  },
  rise(e, F) { e.vx = e.vy = 0; if (F.done(e)) { e.vy = -1.6; rest(e, F, F.irnd(60, 100)); } },
  free(e, F) {
    hover(e, F, 120, 34, 0.04, 0.9); if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e)), f = floor(e, F);
    if (e.ncd <= 0 && d > 60 && d < 150 && F.p.onGround && f !== null && Math.abs(f - F.p.y) < 12 && begin(e, F, 'bow', 'melee', 220, F.irnd(480, 700))) return;
    if (d < 210) begin(e, F, 'throw', 'ranged', 200);
  },
});
