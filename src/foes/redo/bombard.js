// The Bombard, remade (painted by tools/art/foes/redo/constructs/bombard.mjs). As it did, it sits back and throws its ball high over at the place he will be in, and every other time puts its chin down and
// rolls one along the floor at him instead; under its muzzle he gets the flash of it, and should be behind it; and it trots off if he will not leave it alone. New:
//   stoop   its muzzle goes down between its own feet and the match burns; and up it goes on its own shot, and comes down where he stood (the floor there is marked). It lies there with
//           its legs out and smokes
//   guard   the belly down on the stones, its legs folded up beside it and its legs drawn in: one light blow rings on the breech
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BALL = set('bombard', 'ball', 4), JET = set('bombard', 'jet', 3);
const burst = (s, F) => { F.spawnFx('burst_big', s.x, s.y - 4); F.shake(4); F.sfx('thud'); const p = F.p; if (!p.dead && Math.abs(p.x - s.x) < 30 && Math.abs(p.y - 27 - s.y) < 40) F.hurt(s.dmg, s.x); };
const roll = (s, F) => { const f = F.floorAt(s.x, s.y - 8, s.y + 26); if (f === null || F.wallAt(s.x + s.vx * 2, f, 4, 14)) { s.dead = true; F.spawnFx('burst_big', s.x, s.y); F.sfx('thud'); F.shake(3); return; } s.y = f - 7; if (s.t % 8 === 0) F.spawnFx('dust', s.x - s.vx * 3, f); };
const roof = (e, F) => { for (let u = 40; u < 150; u += 8) if (F.solid(e.x, e.y - u)) return true; return false; };
const past = (e, F) => { if (e.y < e.fl - 9) e.dropT = F.G.tick + 2; };   // down through the ledges over that place, not onto them
const swab = (e, F, n) => { F.releaseToken(e); play(e, F, 'idle', 'dazed'); e.run = n; };   // it is swabbed out after a shot, and stands for it
export default own('bombard', {
  poise: 0.3, ring: 'toll', fell: 'clang', lands: 'slam', wide: 22, guard: { odds: 0.28, r: 62, cd: [240, 340] },
  steady: (e) => e.state === 'up' || e.state === 'fall',
  draw(ctx, e, sx, sy, F) { if (e.state === 'up' && e.tm < 20) F.drawFrame(ctx, e, JET[e.tm > 14 ? 2 : (e.tm >> 1) & 1], Math.round(sx + e.face * 3), Math.round(sy - 11), false, null); },
  each(e) { e.liveCycle = true; e.harmless = /^(fire|low|blast|stoop|up|fall|spent|dazed)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a, 0.8); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    const st = F.st(e), p = F.p; F.sfx('shot'); F.shake(3);
    if (v === 'boom') { F.step(e, -e.face * 3); F.mortar(e, { x, y, time: F.clamp(Math.abs(p.x - x) / 2.2, 34, 80), lead: 0.5, g: 0.12, w: 26, parry: false, r: 5, bounce: 1, token: true, frames: BALL, dur: 5, life: 240, onEnd: burst }); }
    if (v === 'roll') { F.step(e, -e.face * 4); F.shoot(e, { x, y, vx: e.face * 3.3, r: 7, ghost: true, token: true, frames: BALL, dur: 4, flip: e.face < 0, life: 100, think: roll, dmg: Math.ceil(st.atk * 0.9) }); }
    if (v === 'flash') F.shake(5);
  },
  fire(e, F) { if (F.done(e)) swab(e, F, 30); },
  low(e, F) { if (F.done(e)) swab(e, F, 34); },
  blast(e, F) { const i = F.frame(e); if (i === 5 || i === 6) F.step(e, -e.face * 1.6); if (F.done(e)) swab(e, F, 46); },
  dazed(e, F) { if (e.tm > e.run) rest(e, F, F.irnd(24, 50)); },
  // where it will come down is settled, and marked, as it leaves the floor
  stoop(e, F) {
    if (e.tm < 30) F.face(e); if (!F.done(e)) return; const T = 58, to = F.clamp(F.p.x, e.x - 170, e.x + 170); e.to = to; play(e, F, 'up'); F.jump(e, T * 0.0625, (to - e.x) / T);
    e.vy = -7.2; e.vx = (to - e.x) / T; F.shake(5); F.spawnFx('burst_big', e.x, e.y - 6); F.spawnFx('dust', e.x - 16, e.y); F.spawnFx('dust', e.x + 16, e.y); F.rune(to, F.floorAt(to, F.p.y - 4, F.p.y + 60) ?? e.y, T, { w: 34 }); e.fl = F.floorAt(to, F.p.y - 4, F.p.y + 60) ?? e.y;
  },
  up(e, F) { past(e, F); if (e.ground && e.tm > 4) { land(e, F); return; } if (e.vy > 0.5) play(e, F, 'fall'); },
  fall(e, F) { past(e, F); if (e.ground || e.tm > 120) land(e, F); },
  spent(e, F) { if (e.tm > 66) rest(e, F, F.irnd(30, 60)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e), near = dy > -40 && dy < 24; if (!e.ground) return; e.flee = Math.max(0, (e.flee || 0) - 1);
    const go = (v) => { F.face(e); if (F.walk(e, v)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle'); };
    if (d > 280) { go(0.6); return; }
    if (d < 70 && near && e.cd <= 20 && F.seen(e) && begin(e, F, 'blast')) return;
    if (d < 70 && !e.flee) { e.flee = 220; e.face = -(Math.sign(F.dx(e)) || 1); e.run = 40; F.anim(e, 'walk'); e.state = 'trot'; e.tm = 0; return; }
    if (e.cd > 10 && d > 132) { go(0.6); return; }
    F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 60 && d < 190 && F.p.onGround && Math.abs(dy) < 30 && !roof(e, F) && begin(e, F, 'stoop', 'melee', 260, F.irnd(480, 720))) return;
    e.n = (e.n || 0) + 1; if (e.n % 2 === 0 && Math.abs(dy) < 20 && d < 230 ? begin(e, F, 'low', 'ranged') : begin(e, F, 'fire', 'ranged')) return;
  },
  trot(e, F) { if (F.step(e, e.face * 1.1) || --e.run <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } },
});
function land(e, F) { F.releaseToken(e); e.vx = 0; play(e, F, 'spent'); F.sfx('slam'); F.shake(6); for (const x of [-26, -12, 12, 26]) F.spawnFx('dust', e.x + x, e.y); F.debris(e.x, e.y - 4, 6, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
