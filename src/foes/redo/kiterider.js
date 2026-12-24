// The Kite Rider, remade (painted by tools/art/foes/redo/sky/kiterider.mjs). As he did, he drifts to and fro over the walls on the wind, and
// over a man's head he lights a pot and lets it go, and a second one on along his way; where they break the floor burns. New:
//   haul    he hauls the kite up on end and hangs there off to one side of him; then its nose goes down, and he comes boots first, down and
//           up again like a bell. Go over his boots at the bottom of it, or be well away before he lets go: there is no room under him
//   guard   he drags the whole kite down before him: one light blow is lost in the silk
import { own, play, rest, begin, set, slow } from './_own.js';
const POT = set('kiterider', 'pot', 4), BLAZE = set('kiterider', 'blaze', 6), R = 92, UP = 92, LOW = 2;
const top = (F, y) => { const c = F.solid(F.p.x, y - 40); return c ? y + 26 : y; };
const burn = (q, F) => { if (q.t > q.life || q.from.dead) return; const f = F.floorAt(q.x, q.y - 20, q.y + 30); if (f === null) return; F.sfx('candle'); F.debris(q.x, f - 3, 4, ['#6a2818', '#b85c22', '#461a16']); F.shoot(q.from, { x: q.x, y: f - 8, r: -99, life: 35, ghost: true, pierce: true, token: true, frames: BLAZE, dur: 6, dmg: q.dmg, think: (s) => { s.r = s.t >= 6 && s.t < 30 ? 11 : -99; } }); };
export default own('kiterider', {
  poise: 0.2, ring: 'swing', fell: 'squeal', lands: 'thud', wide: 16, guard: { odds: 0.32, r: 64, cd: [200, 300] },
  init(e, F) { e.dir = F.dx(e) > 0 ? 1 : -1; e.ncd = 30; },
  each(e) { e.harmless = e.state === 'stoop' || e.state === 'lift' || e.state === 'haul'; },
  ev(e, F, v, x, y) { if (v === 'pot') { F.sfx('swing'); F.shoot(e, { x, y, vx: e.vx * 0.8, vy: 0.3, g: 0.14, r: 3, life: 200, token: true, frames: POT, dur: 3, dmg: Math.ceil(F.st(e).atk * 0.5), onEnd: burn }); } },
  drift(e, F) { if ((F.p.x - e.x) * e.dir < -150 || e.x < 40 || e.x > F.G.rw - 40) e.dir = -e.dir; e.face = e.dir; F.fly(e, e.x + e.dir * 40, top(F, F.p.y - 96) + Math.sin(e.t * 0.04) * 8, 0.05, 1); },
  attack(e, F) { this.drift(e, F); if (F.done(e)) { if (!e.second) { e.second = 1; play(e, F, 'attack'); return; } e.second = 0; rest(e, F, F.irnd(60, 90)); } },
  // off to one side of him and up; where he stands when the kite is over is where the bottom of it will be
  haul(e, F) { const p = F.p, s = e.side || (e.side = Math.sign(e.x - p.x) || 1); if (F.frame(e) < 3) { e.x0 = p.x; e.y0 = F.floorAt(p.x, p.y - 4, p.y + 140) ?? p.y; } F.fly(e, e.x0 + s * R, e.y0 - UP - LOW, 0.09, 2.2); e.face = -s; if (F.done(e)) { e.vx = e.vy = 0; e.u = (e.x - e.x0) * e.face; play(e, F, 'stoop'); F.sfx('dash'); } },
  stoop(e, F) {
    const u = ((e.x - e.x0) * e.face) / R; e.at = (u < -0.34 ? 0 : u < 0.26 ? 8 : 16) + (e.tm & 4);   // how he hangs is told by where he is on the arc
    const v = Math.min(3.6, 1.6 + e.tm * 0.16), y = e.y0 - LOW - UP * Math.min(1.2, ((e.x + e.face * v - e.x0) / R) ** 2); e.vx = e.face * v; e.vy = F.clamp(y - e.y, -4.4, 4.4); const x = e.x; F.move(e);
    if ((e.x - e.x0) * e.face > R * 0.62 || (e.tm > 4 && Math.abs(e.x - x) < 0.5) || e.tm > 80) play(e, F, 'lift');
  },
  lift(e, F) { F.fly(e, e.x + e.face * 30, e.y0 - UP, 0.08, 2.4); if (F.done(e)) { e.side = 0; e.dir = e.face; rest(e, F, F.irnd(70, 110)); } },
  shaken(e) { e.side = 0; },
  free(e, F) {
    this.drift(e, F); if (!F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.cd <= 0 && e.ncd <= 0 && d > 30 && d < 130 && F.p.onGround && begin(e, F, 'haul', 'melee', 220, F.irnd(220, 340))) return;
    if (e.cd <= 0 && Math.abs(F.dx(e) - e.vx * 20) < 18 && begin(e, F, 'attack', 'ranged')) e.face = e.dir;
  },
}, { turns: false });
