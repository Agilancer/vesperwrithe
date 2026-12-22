// The Roof-runner, remade (painted by tools/art/foes/redo/thieves/roofrunner.mjs). Down off the tenements feet first, and up and
// over again.
//   coil, leap, drop, pounce   down on his haunches with the blade straight up over his hood; over in an arc, and it comes down on you as he
//           lands before you. Strike him out of the air, run in under him, or be gone from there
//   attack  up on one leg with the blade back over his hood; the foot stamps and it comes down. Step back out of it, or jump
// and two things of his own:
//   slide   flat to the stones with one hand on them and a leg out behind, held; then in under you, feet first. Jump it
//   flip    swung at, he may go over backward off his hands. Nothing light finds him while he is over; be there when he lands
import { thief, play, rest, close, reach, level, swungAt, clear, sgn, startOf } from './_thieves.js';
export default thief('roofrunner', {
  poise: 0, air: true, settle: true,
  init(e, F) { if (e.spawned === 'air') { e.face = sgn(F.dx(e)); e.vx = e.face * F.clamp(Math.abs(F.dx(e)) / 60, 1.2, 3.2); e.vy = -1.5; e.ground = false; play(e, F, 'drop', 'drop'); } },
  free(e, F) {
    const adx = Math.abs(F.dx(e));
    if (swungAt(e, F, 0.5, 76)) { F.face(e); if (clear(e, F, -e.face * 58) && play(e, F, 'flip')) { e.gcd = F.irnd(180, 280); F.sfx('jump'); return; } }
    if (e.ncd <= 0 && e.cd2 <= 0 && adx > 34 && adx < 92 && level(e, F, 14, 14) && F.p.onGround && clear(e, F, F.dx(e))) { F.face(e); if (play(e, F, 'slide')) { e.ncd = F.irnd(240, 380); e.cd2 = F.irnd(30, 60); e.slid = 0; return; } }
    if (e.cd <= 0 && adx > 60 && adx < 150 && level(e, F, 60)) { F.face(e); play(e, F, 'coil'); e.cd = F.irnd(90, 140); return; }
    if (close(e, F, reach(e, F, 'attack') - 4)) return; F.face(e);
    if (e.cd2 <= 0 && level(e, F, 30) && play(e, F, 'attack')) e.cd2 = F.irnd(30, 60);
  },
  coil(e, F) { if (F.done(e)) { const dx = F.dx(e); e.face = sgn(dx); F.jump(e, 5.4, F.clamp((dx - sgn(dx) * 20) / 44, -3.4, 3.4)); play(e, F, 'leap', 'drop'); F.sfx('jump'); } },
  // in the air his body hurts nobody (there is a way under him); the blade does, where he lands
  drop(e, F) { e.harmless = true; if (e.ground && e.t > 4) { play(e, F, 'pounce'); e.vx = 0; F.spawnFx('dust', e.x, e.y); F.sfx('land'); } else if (e.vy > 0.5 && e.anim !== 'drop') play(e, F, 'drop', 'drop'); },
  // he goes on until he is by you, or out of breath, or at a wall
  slide(e, F) {
    const i = F.frame(e); e.by = i >= 3 && i <= 7 ? 1 : 0; if (i >= 4 && i <= 6) { e.slid++; if (e.slid % 5 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y); if (i === 6 && e.slid < 26 && !e.bump && F.dx(e) * e.face > -26) { e.at = startOf(F.an(e), 5); e.fi = 5; } }
    if (F.done(e)) { e.by = 0; F.face(e); rest(e, F); }
  },
  flip(e, F) { e.by = F.frame(e) < 4 ? 1 : 0; if (F.done(e)) { e.by = 0; F.face(e); rest(e, F); } },
  low: (e, F) => e.state === 'flip' && F.frame(e) <= 3,
  ev(e, F, n) { if (n === 'scrape') { F.sfx('dash'); F.trail(e, 12); return true; } },
});
