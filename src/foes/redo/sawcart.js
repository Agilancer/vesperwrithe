// The Saw Cart, remade (painted by tools/art/foes/redo/constructs/sawcart.mjs). As it did, it backs off to have him before it, sits back on its
// stern with the blade screaming (sparks: that is the warning) and goes down its whole line, faster and faster, to a wall or well past him.
// Every third time, near him, it bucks instead, wheels and all. Struck three times in one run, or once heavily, the blade jams. New:
//   slip    up on its hind wheels, the saw over its head, and down with it on the stones: the pin goes, and the saw rolls off by itself down the
//           floor and comes home again. Jump it going and coming. The cart has nothing before it all that while
//   guard   it claps its hood shut over the blade, and one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
const BLADE = set('sawcart', 'blade', 4);
function roll(s, F) {
  const e = s.from, gone = !e || e.dead || e.dying || !/^(slip|bare)$/.test(e.state), f = F.floorAt(s.x, s.y - 2, s.y + 22); if (f !== null) s.y = f - 12;
  if (gone) { s.dead = true; F.sfx('clank'); F.spawnFx('burst', s.x, s.y); F.debris(s.x, s.y, 5, ['#5465a1', '#8394b4']); return; }
  if (s.t % 4 === 0) F.spawnFx('spark', s.x - Math.sign(s.vx) * 6, s.y + 11); if (s.t % 16 === 0 && F.seen(e, 60)) F.sfx('swing');
  if (!s.rev) { s.vx = s.way * Math.max(0, 3.4 - Math.max(0, Math.abs(s.x - s.x0) - 116) * 0.06); if (Math.abs(s.vx) < 0.5 || f === null || F.wallAt(s.x + s.way * 13, s.y + 8, 4, 14)) { if (f === null) s.x -= s.way * 4; s.rev = s.t; s.vx = 0; s.hit = false; F.sfx('grind'); } }
  else { s.vx = s.t - s.rev < 14 ? 0 : -s.way * Math.min(3.6, (s.t - s.rev - 14) * 0.3 + 0.4); if ((s.x - e.x) * s.way < 22) { s.dead = true; e.back = true; } }
}
export default own('sawcart', {
  poise: 0.25, ring: 'clang', fell: 'clang', wide: 18, guard: { odds: 0.3, r: 72 },
  init(e) { e.nth = 0; }, steady: (e) => e.state === 'saw',
  each(e, F) { e.harmless = e.state !== 'saw' && e.state !== 'buck'; if (e.state === 'rev' && e.tm % 5 === 0) F.spawnFx('spark', e.x + e.face * 12, e.y - 4); if (e.state === 'slip' && e.tm > 10 && e.tm < 40 && e.tm % 5 === 0) F.spawnFx('spark', e.x + e.face * 14, e.y - 26); },
  hit(e, dmg, a, F) { if (e.state === 'saw' && !a.quiet && e.hp > dmg && (++e.sawn >= 3 || a.cls === 'heavy')) { F.releaseToken(e); play(e, F, 'jam'); e.kb = e.face * 1.2; return true; } },
  rev(e, F) { if (e.tm < 20) F.face(e); if (F.done(e)) { play(e, F, 'saw'); e.sp = 0.8; e.sawn = 0; F.sfx('dash'); } },
  saw(e, F) {
    e.sp = Math.min(3.3, e.sp + 0.07); if (e.tm % 15 === 0 && F.seen(e, 0)) F.sfx('swing'); if (e.tm % 5 === 0) F.spawnFx('spark', e.x + e.face * 14, e.y - 2); if (e.tm % 40 === 39) e.hd = false;
    const wall = F.step(e, e.face * e.sp); if (wall) { F.spawnFx('spark', e.x + e.face * 18, e.y - 10); F.sfx('stab'); }
    if (wall || e.tm > 150 || (F.p.x - e.x) * e.face < -90) { play(e, F, 'spent'); e.kb = wall ? -e.face : e.face * 1.6; F.releaseToken(e); }
  },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(16, 40)); }, jam(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); },
  gather(e, F) { F.face(e); if (F.done(e)) { F.jump(e, 4.4, F.clamp(F.dx(e) / 36, -3.4, 3.4)); play(e, F, 'jump', 'buck'); F.sfx('jump'); } },
  buck(e, F) { if (e.vy > 0 && e.anim !== 'fall') F.anim(e, 'fall'); if (!e.hd && F.strike(e, [0, -24, 26, 24], F.st(e).atk)) e.hd = true; if (e.ground && e.tm > 6) { play(e, F, 'land', 'down'); F.shake(2); F.releaseToken(e); } },
  down(e, F) { if (F.done(e)) play(e, F, 'spent'); },
  ev(e, F, name, x) { if (name === 'loose') F.shoot(e, { x, y: e.y - 12, vx: e.face * 3.4, way: e.face, x0: x, r: 8, pierce: true, ghost: true, frames: BLADE, dur: 2, life: 400, think: roll }); },
  slip(e, F) { if (e.tm < 30) F.face(e); if (F.done(e)) { play(e, F, 'bare'); e.back = false; F.releaseToken(e); } },
  bare(e, F) { if (e.back || e.tm > 330) play(e, F, 'catch_'); }, catch_(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 60)); },
  shaken(e) { e.back = false; },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && dy < 40 && F.seen(e)) {
      if (e.ncd <= 0 && d > 60 && d < 190 && F.p.onGround && dy < 14 && begin(e, F, 'slip', 'melee', 200, F.irnd(600, 860))) return;
      const near = e.nth % 3 === 2 && d < 120; if (begin(e, F, near ? 'gather' : 'rev', 'melee', 230)) e.nth++; return;
    }
    if (d < 70 && F.walk(e, -0.7)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
