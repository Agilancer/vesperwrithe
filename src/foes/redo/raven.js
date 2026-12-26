// The Rampart Raven, remade (painted by tools/art/foes/redo/sky/raven.mjs). As it did, it keeps off to one side of him and watches his feet: when he
// jumps, or when it has waited long enough, it cocks its head and drops in a long slant on the place where he will LAND; it goes on past, turns at
// the height of his knees with a croak, and comes back along the floor (jump). Then it beats about there, blown. New:
//   hack    down onto the stones before him, its wings held out like a cloak, its bill wide; and it comes on in three hops with a stab at each.
//           Give ground, or be over it; it has to get its breath after, on its feet
//   guard   both wings shut before it: one light blow is lost in the feathers
import { own, play, rest, begin, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y, ceil = (F, y) => Math.max(y, F.G.cam.y + 36, 30);
const up = (e, F) => { e.climb = 50; rest(e, F, F.irnd(60, 100)); };
export default own('raven', {
  ring: 'swing', fell: 'caw', lands: 'thud', wide: 17, guard: { odds: 0.3, r: 60 }, low: (e) => e.state === 'hack',
  init(e) { e.climb = 0; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = /^(skim|wheel|poise|hack|alight)$/.test(e.state); },
  ev(e, F, v) { if (v === 'hop') { e.hd = false; e.struck = false; } },
  attack(e, F) { const p = F.p; slow(e, F, 0.85); F.face(e); if (F.done(e)) { e.tx = F.clamp(p.x + (p.vx || 0) * (p.onGround ? 8 : 22), p.x - 60, p.x + 60); e.ty = floorBy(F, e.tx) - 6; F.face(e); const dx = e.tx - e.x, dy = e.ty - e.y, d = Math.hypot(dx, dy) || 1; e.ux = (dx / d) * 3.9; e.uy = (dy / d) * 3.9; if (Math.abs(dx) > 4) e.face = Math.sign(dx); play(e, F, 'dive'); F.sfx('dash'); } },
  dive(e, F) { e.vx = e.ux; e.vy = e.uy; F.move(e); if (Math.abs(e.y - e.ty) < 5 || e.y > e.ty || e.tm > 60 || F.solid(e.x, e.y + 4)) { play(e, F, 'wheel'); e.y0 = floorBy(F, F.p.x) - 3; } },
  wheel(e, F) { const s = e.face; e.vx = s * 2.2; e.vy = F.clamp((e.y0 - e.y) * 0.1, -2, 2); const x = e.x; F.move(e); if (e.tm >= 26 || (e.tm > 5 && Math.abs(e.x - x) < 0.5)) { F.face(e); play(e, F, 'poise'); } },
  poise(e, F) { e.vx *= 0.8; e.vy = F.clamp((e.y0 - e.y) * 0.1, -1.4, 1.4); F.move(e); F.face(e); if (F.done(e)) { play(e, F, 'skim'); e.x0 = F.p.x; F.sfx('dash'); } },
  skim(e, F) { const x = e.x; e.vx = e.face * Math.min(3.8, 1.2 + e.tm * 0.25); e.vy = F.clamp((e.y0 - e.y) * 0.1, -1, 1); F.move(e); if ((e.x - e.x0) * e.face > 60 || e.tm > 70 || (e.tm > 5 && Math.abs(e.x - x) < 0.5)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { e.vx *= 0.93; e.vy = -0.12; F.move(e); if (e.tm > 30) up(e, F); },
  // down to the floor before him; and at him in hops
  alight(e, F) { const p = F.p, f = F.floorAt(e.tx, p.y - 40, p.y + 40); if (f === null || e.tm > 90) { up(e, F); return; } e.vx = F.clamp((e.tx - e.x) * 0.09, -2.4, 2.4); e.vy = F.clamp((f - e.y) * 0.1, -1, 2.6); if (f - e.y < 14) e.vy = Math.max(e.vy, 1); F.move(e); F.face(e); if (e.y >= f - 1.5 && Math.abs(e.tx - e.x) < 14) { e.y = f; e.vx = e.vy = 0; play(e, F, 'hack'); } },
  hack(e, F) { e.vx = e.vy = 0; const f = F.floorAt(e.x, e.y - 8, e.y + 10); if (f === null) { up(e, F); return; } e.y = f; const i = F.frame(e); if ((i === 5 || i === 7 || i === 9) && Math.abs(F.dx(e)) > 25 && F.floorAt(e.x + e.face * 10, e.y - 8, e.y + 10) !== null) F.step(e, e.face * 2.6); if (F.done(e)) up(e, F); },
  free(e, F) {
    const p = F.p, side = e.side || (e.side = e.x < p.x ? -1 : 1), d = Math.abs(F.dx(e)); F.face(e); if (e.climb > 0) e.climb--;
    F.fly(e, p.x + side * 86, ceil(F, p.y - (e.climb > 0 ? 120 : 88)) + Math.sin(e.t * 0.05) * 4, 0.07, 1.7); if (e.anim !== 'walk') F.anim(e, 'walk'); if (!F.seen(e)) return;
    if (e.cd <= 0 && e.ncd <= 0 && !e.climb && p.onGround && d < 150 && F.floorAt(p.x + side * 46, p.y - 12, p.y + 12) !== null && begin(e, F, 'alight', 'melee', 300, F.irnd(480, 720))) { e.tx = p.x + side * 46; return; }
    const sprung = !p.onGround && p.vy < -1 && e.cd < 50 && !e.climb; if ((e.cd <= 0 || sprung) && d < 140 && begin(e, F, 'attack', 'melee', 200)) e.side = -side;
  },
});
