// The Harpy, remade (painted by tools/art/foes/redo/bats/harpy.mjs). As she did, she hangs off out of reach, and by turns beats three feathers off
// her wings at him or drops on him down a slant with her feet before her. New:
//   poise   right over his head: her wings go out stiff before and behind her, both feet hang open; then she lets go of the air and comes straight down.
//           Walk out from under her. She sticks in the floor a while, and that is the time to hit her
//   guard   both wings round before her: one light blow is lost in the feathers
import { own, play, rest, begin, set, slow } from './_own.js';
const QUILL = set('harpy', 'quill', 16), dir16 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 8) % 16) + 16) % 16, HIGH = 100;
const steer = (s) => { s.frames = [QUILL[dir16(s.vx, s.vy)]]; };
export default own('harpy', {
  ring: 'swing', fell: 'squeal', lands: 'thud', wide: 16, guard: { odds: 0.3, r: 62, cd: [220, 320] },
  each(e) { e.liveCycle = true; e.harmless = /poise|plunge|over/.test(e.state); },
  ev(e, F, v, x, y) { const p = F.p, a = Math.atan2(p.y - 28 - y, p.x - x); for (const d of [-0.22, 0, 0.22]) { const s = { x, y, vx: Math.cos(a + d) * 3, vy: Math.sin(a + d) * 3, r: 4, life: 140, parry: true, token: true, dur: 99, think: steer }; steer(s); F.shoot(e, s); } },
  attack(e, F) { slow(e, F, 0.88); F.move(e); if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(70, 120)); },
  talon(e, F) { slow(e, F, 0.88); e.vy -= 0.06; F.move(e); F.face(e); if (F.done(e)) { const p = F.p, a = Math.atan2(p.y - 20 - (e.y - 10), p.x - e.x); play(e, F, 'dive'); e.vx = Math.cos(a) * 3.6; e.vy = Math.max(1, Math.sin(a) * 3.6); F.sfx('dash'); } },
  dive(e, F) {
    if (!e.hd && F.strike(e, [-2, -18, 20, 20])) e.hd = true; e.x += e.vx; e.y += e.vy; const f = F.floorAt(e.x, e.y - 4, e.y + 4);
    if (f !== null || F.solid(e.x + e.vx + Math.sign(e.vx) * 8, e.y - 20) || e.tm > 50) { e.y = Math.min(e.y, f ?? e.y) - 2; e.vy = -2.2; rest(e, F, F.irnd(60, 110)); }
  },
  // she goes over his head, and where he is when they stop beating is where she comes down
  over(e, F) { const p = F.p, y = F.floorAt(p.x, p.y - 6, p.y + 60) ?? p.y; let top = y - HIGH; while (top < y - 60 && F.solid(p.x, top - 40)) top += 4; F.fly(e, p.x, top, 0.1, 2.8); F.face(e); if (Math.abs(e.x - p.x) < 7 && Math.abs(e.y - top) < 10) { slow(e, F, 0); play(e, F, 'poise'); } else if (e.tm > 110) rest(e, F, 40); },
  poise(e, F) { slow(e, F, 0.7); F.move(e); if (F.done(e)) { play(e, F, 'plunge'); e.vx = 0; e.vy = 3; } },
  plunge(e, F) { e.vy = Math.min(7, e.vy + 0.5); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; play(e, F, 'stuck'); F.shake(2); F.debris(e.x, f - 3, 5, ['#5a5262', '#8e8692', '#bdb6b4']); } else { e.y += e.vy; if (e.tm > 60) rest(e, F, 60); } },
  stuck(e, F) { if (F.done(e)) { e.vy = -2; rest(e, F, F.irnd(70, 110)); } },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 74, p.y - 84 + Math.sin(e.t * 0.06) * 8, 0.09, 1.6); F.face(e); const w = Math.abs(e.vx) > 0.7 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e, -10)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 260, F.irnd(480, 720))) { e.state = 'over'; e.tm = 0; return; }
    if (begin(e, F, e.alt ? 'talon' : 'attack', e.alt ? 'melee' : 'ranged')) e.alt = !e.alt;
  },
});
