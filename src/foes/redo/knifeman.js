// The Knife-thrower, remade (painted by tools/art/foes/redo/thieves/knifeman.mjs). He keeps his distance and measures you along his
// thumb.
//   attack  one knife, from behind his shoulder, at your chest: jump it, or strike it down as it comes
//   stab    come too near and the hand goes out to hold you there, the knife back by his ribs: then it is under yours
// and two things of his own:
//   volley  three of them spread in his off hand beside his face, held: lobbed, they fall in a row, one where you stood and one either
//           side. Stand between two, get out from under, or strike one down
//   parry   swung at, he may stand the knife up between you. One light blow is flicked wide and he skips back out of it; the next
//           one lands, and so does a heavy one, an element, or one from behind
import { thief, play, rest, force, close, reach, level, flee, aim, swungAt, inFront, through, set, drawAngled, dmgOf } from './_thieves.js';
const KNIFE = set('knifeman', 'knife', 16);
const cast = (e, F, o) => F.shoot(e, { r: 4, parry: true, stick: 40, set: KNIFE, draw: drawAngled, life: 120, dmg: dmgOf(e, F, 0.8), ...o });
const ROW = 62, T = 60, G = 0.2;   // px between two of the three where they come down; ticks in the air; what pulls them down
export default thief('knifeman', {
  poise: 0.1,
  free(e, F) {
    const adx = Math.abs(F.dx(e));
    if (swungAt(e, F, 0.45, 82)) { F.face(e); if (play(e, F, 'parry')) { e.gcd = F.irnd(200, 300); return; } }
    if (adx < reach(e, F, 'stab') + 2 && e.cd <= 0 && level(e, F, 30)) { F.face(e); if (play(e, F, 'stab')) e.cd = F.irnd(30, 50); return; }
    if (adx < (e.cd <= 0 ? 80 : 70) && !e.cornered) { flee(e, F, F.irnd(28, 50)); return; }
    if (adx > 190) { close(e, F, 180); return; }
    if (e.state === 'walk') rest(e, F); F.face(e);
    if (e.cd <= 0 && (adx >= 80 || e.cornered) && level(e, F, 90, 60)) {
      const row = e.ncd <= 0 && adx > 84 && level(e, F, 24, 24) && F.p.onGround && !F.solid(e.x + e.face * 30, e.y - 118) && !F.solid(F.p.x, F.p.y - 96);
      if (play(e, F, row ? 'volley' : 'attack')) { e.cd = row ? F.irnd(46, 80) : F.irnd(58, 98); if (row) e.ncd = F.irnd(260, 420); }
    }
  },
  flick(e, F) { if (F.done(e)) { rest(e, F, Math.max(e.cd, 20)); F.hopBack(e); } },
  ev(e, F, n, x, y) {
    if (n === 'knife') { const [vx, vy] = aim(F, x, y, 4.2); cast(e, F, { x, y, vx, vy, g: 0.03 }); F.sfx('swing'); return true; }
    if (n === 'fan') { for (const k of [-1, 0, 1]) { const d = Math.max(24, (F.p.x - x) * e.face + k * ROW); cast(e, F, { x, y, vx: (e.face * d) / T, vy: (F.p.y - 3 - y - 0.5 * G * T * T) / T, g: G }); } F.sfx('swing'); F.sfx('stab'); return true; }
  },
  turn(e, a, F) { if (e.state !== 'parry' || F.frame(e) > 1 || !inFront(e, F) || through(a)) return false; force(e, F, 'flick'); F.sfx('clang'); return true; },
});
