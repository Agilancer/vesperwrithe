// The Gravewheel, remade (painted by tools/art/foes/redo/vigil/gravewheel.mjs): a skull that hangs level in a wheel of eight scythes. As it did: rolled back on its heel and let go, through him; up off the floor, and down again edge first; and from
// farther off it spins where it stands, and comes: jump it, and let it find the wall. New:
//   wind, cast, bare, catch   it throws the wheel. Out along the floor it goes, past him, till it has lost its way; and home again. Jump it both times. Till it is back there is only a skull on the floor, and what he gets to that tells double
//   guard                     the eight of them shut over it, like the eye of a well
import { sentry, play, rest, begin, lane, set } from './_sentry.js';
const HOOP = set('gravewheel', 'hoop', 3), BITS = ['#a7b2c6', '#4d5a78', '#e4bb68'], OUT = 56, W = 14, H = 40;
// how far along the floor it may roll from x: to the wall, or the edge
const road = (e, F, x, d, far) => { let n = 0; while (n < far && !F.wallAt(x + d * (n + 24), e.y, 4, 34) && F.floorAt(x + d * (n + 8), e.y - 4, e.y + 4) !== null) n += 6; return n; };
const ease = (u) => u * u * (3 - 2 * u);   // it gathers way, and loses it: he sees it leave before he has to be off the floor
function hoop(s, F) {
  const e = s.from, p = F.p, home = e.x + s.d * 6; s.n++; let x;
  if (!e || e.dead || e.dying) { s.dead = true; F.debris(s.x, s.y - 24, 10, BITS); F.sfx('clank'); return; }
  if (s.n <= OUT) { x = s.x0 + s.d * s.far * ease(s.n / OUT); if (s.n === OUT) { s.hitHim = 0; s.x1 = x; if (s.cut) { F.sfx('clang'); F.shake(2); } } } else { const u = (s.n - OUT) / OUT; x = s.x1 + (home - s.x1) * ease(u); if (u >= 1) { s.dead = true; e.home2 = 1; return; } }
  s.vx = 0; const v = x - s.x; s.x = x; s.roll += v / 5.2; s.frames = [HOOP[((Math.floor(s.roll) % 3) + 3) % 3]]; if (s.n % 7 === 0) { F.spawnFx('dust', s.x - Math.sign(v) * 14, s.y); F.sfx('grind'); }
  if (!s.hitHim && !p.dead && Math.abs(p.x - s.x) < W + 6 && p.y > s.y - H && p.y - 34 < s.y) s.hitHim = F.hurt(s.dmg, s.x - v * 4) !== false;
}
export default sentry('gravewheel', { drill: { roll: 81, mill: 81 }, speed: 1.14, cool: 1.5 }, {
  ring: 'clang', fell: 'groan', lands: 'clank', wide: 20, init(e) { e.ranAt = 0; },
  each(e) { e.harmless = /^(spent|catch|stuck|halt)$/.test(e.state); },
  start: (e, F, d) => d > 44 && d < 170 && lane(e, F) && begin(e, F, 'wind', 'ranged', 300, F.irnd(620, 900)),
  // as it did, from farther off
  far: (e, F, d, dy) => { if (d <= 96 || d >= 220 || dy >= 24 || e.t <= e.ranAt || !lane(e, F) || !begin(e, F, 'rev', 'melee', 200)) return false; e.ranAt = e.t + 300; return true; },
  rev(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { e.run = 46; F.sfx('dash'); play(e, F, 'bowl'); } },
  bowl(e, F) { e.straight = true; const r = F.step(e, e.face * 3.5); e.straight = false; if (e.tm % 5 === 0) F.spawnFx('dust', e.x - e.face * 18, e.y); if (!r && e.tm < e.run) return; F.releaseToken(e); if (r === 1) { F.shake(4); F.sfx('clang'); F.debris(e.x + e.face * 22, e.y - 24, 6, BITS); play(e, F, 'daze', 'stuck'); } else play(e, F, 'land', 'halt'); },
  stuck(e, F) { if (e.tm > 58) rest(e, F, F.irnd(24, 40)); },
  halt(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 46)); },
  wind(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { e.home2 = 0; play(e, F, 'cast'); } },
  ev(e, F, v, x) { const want = F.clamp(Math.abs(F.dx(e)) + 54, 116, 190), far = road(e, F, x, e.face, want); F.shake(2); F.shoot(e, { dmg: Math.ceil(F.st(e).atk * 0.5), x, y: e.y, x0: x, d: e.face, far, cut: far < want - 6, roll: 0, n: 0, r: -99, vx: 0, vy: 0, ghost: true, pierce: true, token: true, dur: 99, life: OUT * 2 + 20, flip: e.face < 0, frames: [HOOP[0]], think: hoop }); },
  cast(e, F) { if (F.done(e)) play(e, F, 'bare', 'spent'); },
  spent(e, F) { if (e.home2 || e.tm > 170) { F.releaseToken(e); play(e, F, 'catch'); } },
  catch(e, F) { if (F.done(e)) { e.home2 = 0; rest(e, F, F.irnd(24, 40)); } },
  // killed with its wheel gone out, there is only the skull of it to lie there
  hit(e) { e.wheelOff = e.state === 'spent' || (e.state === 'cast' && F0(e)); },
  die(e, F) { if (e.wheelOff) { F.anim(e, 'crack', true); e.fi = -1; } },
});
const F0 = (e) => e.fi > 0;   // (the wheel is off from the second key of the throw)
