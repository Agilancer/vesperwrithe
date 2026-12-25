// The Gazing Ooze, remade (painted by tools/art/foes/redo/slimes/eyeooze.mjs). As it did, its great eye rolls to fix him, burns, and looses a bolt of bile, level or up
// at him as he jumps; every other time it rolls on from the floor up and lets go three, a fan opened one by one; and the third time it comes creeping in, squats, and
// drops on him. The eye is slow to come round: get behind it. New:
//   flail   the eye goes back over it on its stalk, and back; and is swung round at the height of his face like a ball on a chain. Down; and it lies where it fell
//   guard   every lid shut, and a skin on it like old cheese: one light blow
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BOLT = set('eyeooze', 'bolt', 2), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('eyeooze', {
  ring: 'knock', fell: 'squelch', lands: 'squelch', wide: 20, guard: { odds: 0.3, r: 60 },
  each(e) { e.liveCycle = true; e.harmless = /^(gather|stuck|flail)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { const r = ((e.anim === 'roll' ? (F.frame(e) - 3) * 20 : (e.aim || 0) * 30) * Math.PI) / 180, vx = Math.cos(r) * 3 * e.face, vy = -Math.sin(r) * 3; F.shoot(e, { x, y, vx, vy, frames: BOLT, dur: 4, r: 4, life: 120, parry: true, token: true, dmg: F.st(e).atk }); },
  gaze(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  gather(e, F) { if (!F.done(e)) return; const T = 2.8 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.face(e); F.jump(e, 2.8, F.clamp(dx / T, -1.6, 1.6)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) { if (e.vy >= 0 && e.anim === 'leap') play(e, F, 'fall', 'leap'); if (e.ground && e.anim === 'fall') { F.releaseToken(e); play(e, F, 'stuck'); for (const d of [-14, 14]) F.spawnFx('dust', e.x + d, e.y); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  flail(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    if (!e.ground) return; const p = F.p, dx = F.dx(e), d = Math.abs(dx), way = Math.sign(dx) || e.face, level = Math.abs(F.dy(e)) < 40;
    if (way !== e.face) { if ((e.lag = (e.lag || 0) + 1) < 30) { clip(e, F, 'idle'); return; } e.face = way; } e.lag = 0;
    const creep = (e.looks || 0) % 3 === 2;
    if (d > (creep ? 48 : 110)) clip(e, F, F.walk(e, 0.55) ? 'walk' : 'idle'); else if (!creep && d < 70 && e.cd > 14 && !F.step(e, -e.face * 0.55)) clip(e, F, 'walk'); else clip(e, F, 'idle');
    if (e.cd > 0 || d > 260 || !F.seen(e, 0)) return;
    if (e.ncd <= 0 && level && d > 18 && d < 66 && p.onGround && begin(e, F, 'flail', 'melee', 170, F.irnd(480, 700))) return;
    if (d < 60 && level) { if (begin(e, F, 'gather', 'melee', 200) && creep) e.looks = 0; return; }
    if (creep && e.cd > -110) return;
    const roll = !e.roll, el = Math.atan2(e.y - 16 - (p.y - 28), d) * (180 / Math.PI), aim = roll ? 0 : F.clamp(Math.round(el / 30), 0, 2);
    if (begin(e, F, roll ? 'roll' : 'attack' + aim, 'ranged')) { e.state = 'gaze'; e.roll = roll; e.aim = aim; e.looks = ((e.looks || 0) % 3) + 1; }
  },
});
