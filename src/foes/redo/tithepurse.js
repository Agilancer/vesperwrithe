// The Tithe Purse, remade (painted by tools/art/foes/redo/smallbeasts/tithepurse.mjs): a money bag that rolls on its coins.
//   attack  the old bite: it rolls back and gapes, holds it, rolls its own length at you and snaps. A step back, or a jump
// and two things of its own:
//   spit    from a few steps off it swells, cheeks full, and spits three coins low along the floor, one after
//           another: each bounces once and rings down. Jump them, or strike them back; they are its own and stay its own
//   shut    swung at, it may pull its strings tight: one light blow rings off it, and while it undoes itself it hangs open. A heavy
//           blow or an element goes straight in, and if none comes it undoes itself all the same
import { folk, close, play, rest, force, reach, level, through, swungAt, set, dmgOf, drawSet, floorBelow } from './_cinder.js';
const COIN = set('tithepurse', 'coin', 4), RING = set('tithepurse', 'ring', 6), GOLD = ['#ffe9a0', '#f0b440', '#b46c1c'];
const still = (s) => { s.vx = s.vy = s.g = 0; };
// a coin come to rest: it turns on its rim, falls over and is gone. Nobody's gold
const ring = (s, F) => { const y = floorBelow(F, s.x, s.y, 90); if (y === null) return; F.shoot(s.from, { x: s.x, y, r: -999, ghost: true, set: RING, once: true, dur: 4, draw: drawSet, think: still, life: 44, dmg: 0 }); F.sfx('coin'); };
function roll(s, F) {
  if (s.vy <= 0) return; const f = F.floorAt(s.x + s.vx, s.y - 2, s.y + s.vy + 5); if (f === null) return;
  if (s.hop) { s.dead = true; return; } s.hop = 1; s.y = f - 4; s.vy = -1.75; if (F.seen(s.from, 60)) F.sfx('clank');
}
export default folk('tithepurse', {
  poise: 0.01,
  soft: (e) => e.state !== 'idle' && e.state !== 'walk',
  free(e, F) {
    const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack') - 5;
    if (swungAt(e, F, 0.6, 62)) { F.face(e); if (play(e, F, 'shut')) { e.gcd = F.irnd(260, 380); return; } }
    if (e.ncd <= 0 && e.cd <= 16 && adx > 54 && adx < 165 && level(e, F, 46, 20) && F.seen(e)) { F.face(e); if (play(e, F, 'spit')) { e.ncd = F.irnd(300, 440); e.cd = 116; return; } }
    if (close(e, F, r - 4)) return; e.want = 0; F.face(e);
    if (e.cd <= 0 && adx <= r + 7 && level(e, F, 24) && F.seen(e) && play(e, F, 'attack')) e.cd = 104;
  },
  shut(e, F) { if (F.done(e)) force(e, F, 'untie'); },
  turn(e, a, F) { if (a.quiet || e.state !== 'shut' || F.frame(e) < 1 || through(a)) return false; force(e, F, 'untie'); F.sfx('coin'); return true; },
  ev(e, F, n, x, y) {
    if (n === 'coin') { F.shoot(e, { x, y, vx: e.face * 2.6, vy: -1.2, g: 0.12, r: 3, set: COIN, dur: 3, draw: drawSet, think: roll, onEnd: ring, parry: true, life: 150, dmg: dmgOf(e, F, 0.6) }); F.sfx('coin'); }
    else if (n === 'snap') F.sfx('clank'); else if (n === 'burst') { F.debris(e.x, e.y - 14, 5, GOLD); F.sfx('coin'); F.sfx('squelch'); } else if (n === 'ring') F.sfx('coin');
    return true;
  },
}, { agile: false });
