// The Wind Wraith, remade (painted by tools/art/foes/redo/sky/windwraith.mjs): one of the old winds, with two dead leaves and somebody's letter going round it. As it did, it hangs off from him,
// throws its arms wide and draws a breath, and all that is loose goes to its mouth, him too (run from it, or go with it and strike it while it is full); then it blows, a gust along the height of
// his breast (down, or over it). New:
//   wind     it gathers its arms in, sinks into itself like a top, and goes along the floor at him, round and round. Leap it; it comes undone after, and is a while finding which way round it went
//   guard    both arms about it and the wind close round: one light blow is turned
import { own, play, rest, begin, set, slow, reach } from './_own.js';
import { pays, open } from '../_beats.js';
const GUST = set('windwraith', 'gust', 4);
const drag = (F, v) => { const p = F.p; if (!p.dead && !p.dashT && !F.wallAt(p.x + v * 3, p.y, 7, 50, 18)) p.x += v; };
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y;
export default own('windwraith', {
  ring: 'dash', fell: 'groan', lands: 'step', wide: 16, guard: { odds: 0.3, r: 62 },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|wind|whirl|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { const to = Math.max(y, floorBy(F, F.p.x) - 49); F.shoot(e, { x, y, think: (s) => { s.y += F.clamp((to - s.y) * 0.16, -2, 2); }, vx: e.face * 2.8, vy: 0, ghost: true, token: true, r: 10, life: 70, frames: GUST, dur: 3, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.5)) }); },
  attack(e, F) {
    slow(e, F, 0.85); const s = e.tm, p = F.p, d = Math.abs(F.dx(e));
    if (s < 24 && d < 190 && Math.abs(F.dy(e)) < 60) { F.face(e); if (d > 18) { drag(F, -e.face * Math.min(1.1, 0.3 + s * 0.05)); if (s % 5 === 0) F.spawnFx('dust', p.x + e.face * 10, p.y); } }
    if (F.done(e)) rest(e, F, F.irnd(70, 110));
  },
  wind(e, F) { const f = floorBy(F, e.x); F.face(e); e.vx *= 0.8; e.vy = F.clamp((f - 1 - e.y) * 0.12, -2, 2); F.move(e); if (F.done(e)) { play(e, F, 'whirl'); e.x0 = F.p.x; e.y0 = f - 1; } },
  whirl(e, F) { const x = e.x, f = F.floorAt(e.x, e.y - 14, e.y + 14); if (f !== null) e.y0 = f - 1; e.vx = e.face * Math.min(3.2, 0.8 + e.tm * 0.16); e.vy = F.clamp((e.y0 - e.y) * 0.2, -2, 2); if (!F.solid(e.x + e.face * 12, e.y - 14)) F.move(e); if ((e.x - e.x0) * e.face > 70 || e.tm > 84 || (e.tm > 4 && Math.abs(e.x - x) < 0.3)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { e.vx *= 0.9; e.vy = -0.12; F.move(e); if (e.tm > 48) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1, d = Math.abs(F.dx(e)); F.face(e);
    F.fly(e, p.x + s * reach(F, s, 112), p.y - 24 + Math.sin(e.t * 0.05) * 4, 0.05, 1.3); const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e) || Math.abs(F.dy(e)) > 50) return;
    if (e.ncd <= 0 && p.onGround && d > 50 && d < 150 && begin(e, F, 'wind', 'melee', 220, F.irnd(420, 640))) return;
    begin(e, F, 'attack', 'ranged', 120);
  },
});
