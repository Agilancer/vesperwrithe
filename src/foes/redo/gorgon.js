// The Gorgon's Head, remade (painted by tools/art/foes/redo/heads/gorgon.mjs). As she did, she comes across at his height on a long wave and on
// out the other side, and spits venom at him before she is past. New:
//   lash    she stops before him, and every snake she has is drawn up and back in one hank, hissing; then all of them strike at once. She
//           cannot reach further than they are long: step back
//   guard   they fold themselves over her face: one light blow falls on scales
import { own, rest, begin, set, slow } from './_own.js';
const VENOM = set('gorgon', 'venom', 3);
export default own('gorgon', {
  ring: 'hiss', fell: 'squeal', lands: 'knock', wide: 14, guard: { odds: 0.3, r: 58, cd: [180, 280] },
  init(e, F) { e.dir = Math.sign(F.p.x - e.x) || 1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6.28); e.cd = F.irnd(50, 110); e.ncd = F.irnd(40, 160); F.anim(e, 'walk'); },
  each(e, F) { e.harmless = e.state === 'lash'; if (e.t > 90 && !e.dying && !F.seen(e, 90)) F.gone(e); },   // gone on past: the wave keeps coming, not this one
  wave(e, F) { e.ph += 0.055; e.face = e.dir; e.vx = e.dir * 1.25; e.x += e.vx; const y = e.y0 + Math.sin(e.ph) * 26; e.vy = F.clamp(y - e.y, -2, 2); e.y += e.vy; },
  ev(e, F, v, x, y) { if (v !== 'spit') return; const a = Math.atan2(F.p.y - 30 - y, F.p.x - x); F.sfx('shot'); F.shoot(e, { x, y, vx: Math.cos(a) * 2.6, vy: Math.sin(a) * 2.6, r: 3, life: 140, parry: true, token: true, frames: VENOM, dur: 5, dmg: Math.ceil(F.st(e).atk * 0.8) }); },
  attack(e, F) { this.wave(e, F); if (F.done(e)) rest(e, F, F.irnd(90, 160)); },
  lash(e, F) { if (F.frame(e) < 4) { e.vx *= 0.8; F.fly(e, e.x, F.p.y - 16, 0.08, 1.2); } else slow(e, F, 0.6); if (F.done(e)) rest(e, F, F.irnd(60, 110)); },
  free(e, F) {
    this.wave(e, F); if (e.anim !== 'walk') F.anim(e, 'walk'); const d = F.dx(e) * e.dir, dy = Math.abs(F.p.y - 16 - e.y); if (!F.seen(e)) return;
    if (e.ncd <= 0 && d > 30 && d < 47 && dy < 44 && begin(e, F, 'lash', 'melee', 170, F.irnd(300, 460))) return;
    if (e.cd <= 0 && d > 50) begin(e, F, 'attack', 'ranged');
  },
});
