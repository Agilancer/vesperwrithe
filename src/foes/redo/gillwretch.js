// The Gill-Wretch, remade (painted by tools/art/foes/redo/deep/gillwretch.mjs). As it did, it hunches along at him, hawks a gob of brine in
// an arc from across the room, and springs from close by. New:
//   flop    it throws itself flat on its belly, its sail comes up and its feet scrabble behind it; then it comes sliding along the floor for
//           his ankles. Jump it, or strike down at it; it runs out, and lies there gaping
//   guard   both forearms up before its face, the fans on them spread edge to edge: one light blow slides off
import { bonus } from '../_beats.js';
import { own, play, rest, begin, set } from './_own.js';
const GLOB = set('gillwretch', 'glob', 8), WET = ['#1a4474', '#3474a4', '#72b0d2'];
const dir8 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 4) % 8) + 8) % 8, steer = (s) => { s.frames = [GLOB[dir8(s.vx, s.vy)]]; };
export default own('gillwretch', {
  ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 18, guard: { odds: 0.3, r: 62 },
  each(e) { e.straight = e.state === 'slide'; e.harmless = e.state === 'slide' || e.state === 'beach'; },
  ev(e, F, v, x, y) {
    if (v !== 'spit') return; const p = F.p, g = 0.12, vx = e.face * 2.4, t = Math.max(12, Math.abs(p.x - x) / 2.4), vy = F.clamp((p.y - 24 - y) / t - (g * t) / 2, -5.4, 1.6);
    F.shoot(e, { x, y, vx, vy, g, frames: [GLOB[dir8(vx, vy)]], dur: 4, r: 4, life: 150, parry: true, think: steer, onEnd: (s, F2) => { F2.debris(s.x, s.y, 4, WET); F2.sfx('squelch'); } }); F.sfx('shot');
  },
  spit(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 84)); },
  crouch(e, F) { if (F.frame(e) === 1 && e.tm < 22) { e.at--; return; } if (!F.done(e)) return; F.face(e); F.jump(e, 4.6, e.face * Math.min(2.6, Math.abs(F.dx(e)) / 26)); play(e, F, 'air'); F.sfx('jump'); },
  air(e, F) { if (e.ground && e.tm > 2) { play(e, F, 'pland'); F.sfx('land'); } },
  pland(e, F) { if (F.done(e)) rest(e, F, F.irnd(52, 72)); },
  flop(e, F) { if (F.done(e)) { play(e, F, 'slide'); e.run = 0; F.sfx('dash'); } },
  slide(e, F) {
    const v = 3.6 * Math.min(1, 1.15 - e.run / 170); e.run += v; if (F.G.tick % 5 === 0) F.debris(e.x - e.face * 14, e.y - 2, 1, WET);
    if (F.step(e, e.face * v)) { F.sfx('squelch'); e.kb = -e.face; play(e, F, 'beach'); } else if (e.run > 140) play(e, F, 'beach');
  },
  hit(e, dmg, a, F) { if (e.state === 'beach') bonus(e, F, dmg, a); },
  beach(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && F.seen(e) && dy < 40) {
      if (e.ncd <= 0 && d > 44 && d < 130 && dy < 14 && F.p.onGround && begin(e, F, 'flop', 'melee', 200, F.irnd(480, 700))) return;
      if (d < 70 ? begin(e, F, 'crouch') : d < 170 && begin(e, F, 'spit', 'ranged')) return;
    }
    if (d > 30 && F.walk(e, 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
