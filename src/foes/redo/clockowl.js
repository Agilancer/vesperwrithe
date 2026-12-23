// The Clockwork Owl, remade (painted by tools/art/foes/redo/constructs/clockowl.mjs). As it did, it circles over him, and drops on him talons
// first. New:
//   winds   it comes down to his side at the height of his head, and its own head goes round, and round again, its lamps coming up; then it
//           sweeps level across. Crouch under it, or strike it while it winds. Run down, it sinks, and hangs there low
//   guard   both wings shut before it, blade over blade: one light blow rings on them
import { own, play, rest, begin, slow } from './_own.js';
const LEVEL = 34, BRASS = ['#6d3b37', '#c18b4a', '#ffe49a'];   // how high over his feet it sweeps
export default own('clockowl', {
  ring: 'clang', fell: 'clang', lands: 'clang', wide: 18, guard: { odds: 0.28, r: 60 },
  each(e) { e.harmless = e.state === 'near' || e.state === 'sweep' || e.state === 'spent' || e.state === 'climb'; },
  init(e, F) { e.cd = F.irnd(50, 110); },
  ev(e, F, v, x, y) { if (v === 'spring') F.debris(x, y, 5, BRASS); },
  dive(e, F) {
    const i = F.frame(e); if (i < 2) { e.vx *= 0.8; e.vy = -0.4; F.move(e); F.face(e); return; }
    if (!e.dv) { const d = Math.hypot(F.dx(e), F.dy(e) - 20) || 1; e.dv = [(F.dx(e) / d) * 4.2, ((F.dy(e) - 20) / d) * 4.2]; e.face = Math.sign(e.dv[0]) || e.face; }
    if (i < 4) { e.x += e.dv[0]; e.y += e.dv[1]; if (!F.solid(e.x, e.y + 2) && e.y <= F.p.y + 4 && !F.solid(e.x, e.y - 16)) return; e.x -= e.dv[0]; e.y -= e.dv[1]; F.spawnFx('dust', e.x, e.y); }
    e.vx = -e.dv[0] * 0.3; e.vy = -2; e.dv = null; F.releaseToken(e); play(e, F, 'walk', 'climb');
  },
  climb(e, F) { e.vy = Math.max(-2.4, e.vy - 0.05); e.vx *= 0.97; F.move(e); if (e.tm > 28) rest(e, F, F.irnd(12, 38)); },
  // down to his side, then it stops on the air and winds
  near(e, F) { const p = F.p, s0 = Math.sign(e.x - p.x) || 1, s = F.solid(p.x + s0 * 92, p.y - LEVEL - 8) || F.solid(p.x + s0 * 60, p.y - LEVEL - 8) ? -s0 : s0, tx = p.x + s * 92, ty = p.y - LEVEL; F.fly(e, tx, ty, 0.16, 2.4); F.face(e); if (Math.abs(e.x - tx) < 12 && Math.abs(e.y - ty) < 6) { e.vx = e.vy = 0; play(e, F, 'winds'); } else if (e.tm > 90) rest(e, F, 40); },
  winds(e, F) { slow(e, F, 0.6); if (F.done(e)) { play(e, F, 'sweep'); e.run = 0; F.sfx('dash'); } },
  sweep(e, F) { const nx = e.x + e.face * 3.8; e.run += 3.8; if (e.run > 190 || F.solid(nx + e.face * 12, e.y - 11)) { if (e.run <= 190) { F.sfx('clang'); F.spawnFx('spark', e.x + e.face * 10, e.y - 12); } e.vx = e.face * (e.run > 190 ? 1.2 : -0.8); e.vy = 0.3; play(e, F, 'spent'); return; } e.x = nx; e.vx = e.face * 3.8; e.vy = 0; },
  spent(e, F) { e.vx *= 0.94; e.vy = e.tm < 34 ? Math.min(0.7, e.vy + 0.03) : e.vy * 0.8; if (F.solid(e.x, e.y + 8)) e.vy = Math.min(0, e.vy); F.move(e); if (e.tm > 72) { e.vy = -1.6; play(e, F, 'walk', 'climb'); } },
  shaken(e) { e.dv = null; },
  free(e, F) {
    const p = F.p, dx = F.dx(e); F.fly(e, p.x + Math.sin(e.t * 0.03) * 70, p.y - 96 + Math.cos(e.t * 0.05) * 10, 0.1, 2); if (e.anim !== 'walk') F.anim(e, 'walk'); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 240, F.irnd(600, 860))) { e.state = 'near'; return; }
    if (Math.abs(dx) < 90 && F.dy(e) > 40 && begin(e, F, 'dive')) e.dv = null;
  },
});
