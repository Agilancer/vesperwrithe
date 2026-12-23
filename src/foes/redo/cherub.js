// The Stone Cherub, remade (painted by tools/art/foes/redo/bats/cherub.mjs). As it did, it keeps to the edge of things in slow eights and
// crosses over him now and then; it looses stone arrows in three beats (one at him, a pair where he is running to, a wide pair), or
// stoops low and sends one along the floor. New:
//   set     it comes over his head, shuts its wings about it, and the colour goes out of it; then it is so much stone, and falls. Step aside:
//           it is stuck where it fell till the life comes back into it
//   guard   its wings shut round it: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
const ARROW = set('cherub', 'arrow', 16), idx = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16, steer = (s) => { s.frames = [ARROW[idx(s.vx, s.vy)]]; };
const lowY = (F) => (F.floorAt(F.p.x, F.p.y - 4, F.p.y + 200) ?? F.p.y) - 9;   // along the floor at his shins
const turn = ([vx, vy], a) => { const c = Math.cos(a), s = Math.sin(a); return [vx * c - vy * s, vx * s + vy * c]; };
export default own('cherub', {
  ring: 'clang', fell: 'crash', lands: 'crash', wide: 18, guard: { odds: 0.26, r: 60 }, low: (e) => e.state === 'stuck',
  init(e, F) { e.side = Math.random() < 0.5 ? -1 : 1; e.pass = F.irnd(170, 250); e.ph = F.rnd(0, 6); e.cd = F.irnd(50, 110); e.fired = 0; },
  each(e, F) { e.harmless = (e.state === 'idle' && e.y > F.p.y - 44) || e.state === 'over' || e.state === 'set' || e.state === 'plunge' || e.state === 'stuck'; },
  ev(e, F, v) {
    if (v !== 'loose') return; const x = e.x + e.face * 8, y = e.y - 22, loose = (y0, vx, vy) => F.shoot(e, { x, y: y0, vx, vy, frames: [ARROW[idx(vx, vy)]], dur: 99, r: 3, life: 160, parry: true, think: steer });
    F.sfx('shot'); if (e.state === 'low') { loose(lowY(F), e.face * 3.2, 0); return; }
    const k = e.fired++, p = F.p, dx = p.x - x, dy = p.y - 30 - y, d = Math.hypot(dx, dy) || 1, base = k === 1 ? F.leadAim(x, y, 3.4, 0.6) : [(dx / d) * 3.4, (dy / d) * 3.4];
    for (const a of k === 0 ? [0] : k === 1 ? [-0.07, 0.07] : [-0.24, 0.24]) loose(y, ...turn(base, a));
  },
  // three beats: the bow drawn again for each
  attack(e, F) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); F.face(e); if (F.frame(e) === 5 && e.fired < 3) { e.at = 12; e.fi = 1; } if (F.done(e)) rest(e, F, F.irnd(110, 160)); },
  feint(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || e.side, ty = lowY(F) + 18; F.fly(e, p.x + s * 80, ty, 0.24, 2.6); F.face(e); if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 44) play(e, F, 'attack', 'low'); },
  low(e, F) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); F.face(e); if (F.done(e)) { e.vy = -2; e.side = Math.sign(e.x - F.p.x) || e.side; rest(e, F, F.irnd(100, 150)); } },
  over(e, F) { const p = F.p, ty = p.y - 118; F.fly(e, p.x, ty, 0.16, 2.6); F.face(e); if (Math.abs(e.x - p.x) < 9 && Math.abs(e.y - ty) < 14) play(e, F, 'set'); else if (e.tm > 110) rest(e, F, 50); },
  set(e, F) { if (e.tm < 12) F.fly(e, F.p.x, F.p.y - 118, 0.12, 1.8); else { e.vx *= 0.6; e.vy *= 0.6; F.move(e); } if (F.done(e)) { play(e, F, 'plunge'); e.vx = 0; e.vy = 1; F.sfx('dash'); } },
  plunge(e, F) { e.vy = Math.min(8, e.vy + 0.5); const f = F.floorAt(e.x, e.y - 3, e.y + e.vy + 1); if (f === null && e.tm < 90) { e.y += e.vy; return; } if (f !== null) e.y = f; e.vy = 0; play(e, F, 'stuck'); F.shake(3); F.debris(e.x, e.y - 4, 8, F.st(e).bits); F.spawnFx('dust', e.x - 12, e.y); F.spawnFx('dust', e.x + 12, e.y); },
  stuck(e, F) { e.vx = e.vy = 0; if (F.done(e)) { e.vy = -2; rest(e, F, F.irnd(70, 110)); } },
  free(e, F) {
    const p = F.p; if (e.tm > e.pass) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(170, 250); e.tm = 0; }
    const cx = p.x + e.side * 104, far = Math.abs(e.x - cx) > 50, u = e.t * 0.035 + e.ph; if (far) F.fly(e, cx, p.y - 96, 0.08, 1.8); else F.fly(e, cx + Math.sin(u) * 22, p.y - 50 + Math.sin(u * 2) * 10, 0.06, 1);
    F.face(e); const w = far ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); if (e.cd > 0 || far || !F.seen(e, -10)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 240, F.irnd(600, 860))) { e.state = 'over'; return; }
    e.fired = 0; e.was = !e.was && Math.random() < 0.35;
    if (e.was) { if (begin(e, F, 'walk', 'ranged')) { e.state = 'feint'; F.telegraph(e, 'glint', 16, { hold: false }); F.sfx('jump'); } } else begin(e, F, 'attack', 'ranged');
  },
});
