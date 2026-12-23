// The Acid Jelly, remade (painted by tools/art/foes/redo/slimes/acidjelly.mjs). As it did, it drifts over his head and wrings three drops of
// acid out of itself, straight down. New:
//   bunch   it comes down beside him, draws every thread up under it, its sores alight; then they stand straight out and it goes round like
//           a wheel. Step out of its reach. Spent, it hangs there slack and low
//   guard   it shuts like a bud round its own threads: one light blow slides off
import { own, play, rest, begin, set, slow, puff } from './_own.js';
const DROP = set('acidjelly', 'drop', 3), SPLAT = set('acidjelly', 'splat', 4);
export default own('acidjelly', {
  ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 18, guard: { odds: 0.26, r: 60 },
  init(e, F) { e.side = Math.random() < 0.5 ? -1 : 1; e.cd = F.irnd(40, 90); },
  each(e, F) { e.harmless = (e.state === 'idle' && e.y > F.p.y - 58) || e.state === 'near' || e.state === 'bunch' || e.state === 'lash' || e.state === 'slack'; },
  ev(e, F, v, x, y) {
    if (v !== 'wring') return; e.vy = -1.4;
    for (let i = -1; i <= 1; i++) F.shoot(e, { x: x + i * 6, y: y + 8, vx: i * 0.2, vy: 0.4, g: 0.14, frames: DROP, dur: 6, r: 4, life: 140, onEnd: (s) => puff(e, F, SPLAT, s.x, s.y - 1, { dur: 4 }) });
  },
  attack(e, F) { slow(e, F, 0.9); F.move(e); if (F.done(e)) rest(e, F, F.irnd(70, 120)); },
  near(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1, tx = p.x + s * 24; F.fly(e, tx, p.y - 5, 0.1, 1.6); if (Math.abs(e.x - tx) < 7 && Math.abs(e.y - p.y + 5) < 8) { F.face(e); play(e, F, 'bunch'); } else if (e.tm > 170) rest(e, F, 40); },
  bunch(e, F) { slow(e, F, 0.8); F.move(e); if (F.done(e)) { play(e, F, 'lash'); e.vx = e.vy = 0; } },
  lash(e, F) { e.vx = e.face * 0.15; e.vy = 0; F.move(e); if (e.tm % 18 === 6) F.sfx('swing'); if (e.tm > 35) { play(e, F, 'slack'); e.vx = -e.face; } },
  slack(e, F) { e.vx *= 0.94; e.vy = e.tm < 20 ? 0.12 : e.vy * 0.9; F.move(e); if (e.tm > 62) { e.vy = -1; rest(e, F, F.irnd(70, 110)); } },
  free(e, F) {
    const p = F.p, dx = Math.abs(F.dx(e)); if (e.t % 240 === 0) e.side = -e.side;
    F.fly(e, p.x + e.side * 30 + Math.sin(e.t * 0.02) * 24, p.y - 104 + Math.sin(e.t * 0.06) * 8, 0.04, 0.8); if (e.anim !== 'idle') F.anim(e, 'idle');
    if (e.cd > 0 || !F.seen(e, -10)) return;
    if (e.ncd <= 0 && p.onGround && dx < 90 && begin(e, F, 'walk', 'melee', 300, F.irnd(560, 780))) { e.state = 'near'; return; }
    if (dx < 50) begin(e, F, 'attack', 'ranged');
  },
});
