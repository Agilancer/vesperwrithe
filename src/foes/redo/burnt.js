// The Burnt Walker, remade (painted by tools/art/foes/redo/cinder/burnt.mjs): a householder of the quarter, still alight, his arms held
// out. To touch him burns.
//   attack  the arms thrown wide, the breast blazing, and he falls on your neck: a step back, or a jump
// and two things of his own:
//   spit    from a few strides off he doubles up over his knees, coughing: a breath of sparks goes along the floor. Jump it
//   huddle  you beside him, he may fold his arms about himself and burn: strike him lightly then and it costs you a little. Wait it
//           out (it is over in a second), or a heavy blow, a spell. A blow of ice at any time puts his fire out for five seconds: nothing
//           burns to touch, and he can neither cough nor huddle
import { folk, nigh, play, rest, reach, level, through, set, dmgOf, drawSet, clear } from './_cinder.js';
const ROLL = set('burnt', 'roll', 4), OUT = 300;
const FIRE = { wicks: 'fl', spread: 2.4, size: 3, rate: 0.66, cap: 20, embers: 0.07 }, BLAZE = { wicks: 'fl', spread: 4, size: 3, rate: 1.5, cap: 30, embers: 0.16 }, SMOKE = { wicks: 'fl', spread: 2, smoulder: true, embers: 0.02 };
// in the huddle the fire is up from the fourth tick; it burns the hand, and turns a blow, from the twentieth
const ablaze = (e, from = 4) => e.state === 'huddle' && !(e.outT > 0) && e.at >= from && e.at < 51;
// another of them between him and Straker, on his level: he would cough into a friend's back, and no one see him do it
const masked = (e, F) => F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && Math.abs(o.y - e.y) < 20 && (o.x - e.x) * (F.p.x - o.x) > 0);
function rolls(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 22); if (f === null || F.solid(s.x + Math.sign(s.vx) * 9, s.y - 9)) { s.life = s.t; return; } s.y = f - 5; }
const drawRoll = (ctx, s, sx, sy, F) => drawSet(ctx, s, sx, sy + 5, F);
export default folk('burnt', {
  poise: 0.2,
  flame: (e) => (e.outT > 0 ? SMOKE : ablaze(e) ? BLAZE : FIRE),
  init(e) { e.outT = 0; e.brT = 0; },
  each(e) { if (e.outT > 0) e.outT--; if (e.brT > 0) e.brT--; },
  soft: (e) => e.outT > 0,
  free(e, F) {
    const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (e.outT <= 0 && e.gcd <= 0 && e.cd > 14 && adx < 58 && e.did && level(e, F)) { F.face(e); if (play(e, F, 'huddle')) { e.gcd = F.irnd(260, 400); return; } }
    if (e.outT <= 0 && e.ncd <= 0 && e.cd <= 0 && adx > 58 && adx < 122 && level(e, F, 20, 16) && F.p.onGround && !masked(e, F)) { F.face(e); if (clear(e, F, e.face * 50) && play(e, F, 'spit')) { e.ncd = F.irnd(300, 460); e.cd = F.irnd(40, 70); return; } }
    if (e.cd <= 0 && F.pressed(e) && level(e, F, 36) && adx < r + 26) { F.face(e); if (play(e, F, 'attack')) { e.cd = F.irnd(50, 80); return; } }   // he runs on to it: the hands are out before he is there
    if (nigh(e, F, r)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r + 4 && play(e, F, 'attack')) e.cd = F.irnd(50, 80);
  },
  ev(e, F, n, x) {
    if (n !== 'sparks') return false; const f = F.floorAt(x, e.y - 24, e.y + 24); F.sfx('hiss'); if (f === null) return true;
    F.shoot(e, { x, y: f - 5, vx: e.face * 2.1, vy: 0, r: 5, ghost: true, token: true, set: ROLL, dur: 4, draw: drawRoll, think: rolls, life: 56, dmg: dmgOf(e, F, 0.7) }); return true;
  },
  turn(e, a, F) {
    if (a.el === 'ice') { if (e.outT <= 0) { F.sfx('hiss'); F.spawnFx('dust', e.x, e.y); } e.outT = OUT; if (e.state === 'huddle') e.pz = e.hpMax; return false; }
    if (!ablaze(e, 20) || through(a)) return false; F.sfx('hiss');
    if (a === F.p.atk && e.brT <= 0) { e.brT = 30; F.spawnFx('burst', e.x + e.face * 12, e.y - 34); F.hurt(Math.max(1, Math.round(F.st(e).atk * 0.3)), e.x); }
    return true;
  },
}, { agile: false });
