// The Bravo, remade (painted by tools/art/foes/redo/thieves/bravo.mjs). A sellsword with rapier and main-gauche, and an audience.
//   attack    the front boot comes up, the point is laid level at your heart and held; then all of him behind it. Duck, or be further off
// and two things of his own:
//   flourish  round comes the cloak with its red lining at you, and he goes away behind it; but the point shows under the hem the whole
//             while, and that is where it is coming: long and low. Jump it
//   parry     strike him from the front while he is on guard and he may turn it by with his wrist, and the rapier comes straight back at
//             you. If that goes home he takes his hat off to you, and bows; do as you like about that. A heavy blow, an element, or one from
//             behind he does not turn
import { thief, play, rest, close, reach, level, inFront, through, clear, sgn, startOf } from './_thieves.js';
const UP = { idle: 1, walk: 1, parry: 1 };
export default thief('bravo', {
  poise: 0.2, thrusts: true,
  free(e, F) {
    e.rip = e.short = 0; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (e.ncd <= 0 && e.cd <= 0 && adx > 48 && adx < r + 12 && level(e, F, 20, 16) && F.p.onGround && clear(e, F, sgn(F.dx(e)) * 30)) { F.face(e); if (play(e, F, 'flourish')) { e.ncd = F.irnd(260, 420); e.cd = F.irnd(70, 90); return; } }
    if (close(e, F, F.p.onGround && !level(e, F, 34) ? 20 : r - 6)) return; F.face(e);   // a step above or below the blade's reach he comes on, never stands and waits
    if (e.cd <= 0 && level(e, F, 34) && adx <= r + 4 && play(e, F, 'attack')) e.cd = F.irnd(56, 84);
  },
  turn(e, a, F) {
    if (!inFront(e, F) || !UP[e.state] || through(a) || e.cd2 > 0 || Math.random() >= 0.55) return false;
    play(e, F, 'parry'); e.cd2 = 50; e.cd = 0; F.sfx('clang'); return true;
  },
  parry(e, F) { if (F.done(e)) { F.face(e); play(e, F, 'attack'); e.rip = 1; e.short = 12; e.at = startOf(F.an(e), 1) + 6; e.fi = 0; } },   // the wrist has his arm drawn back already: straight to the level point, the star on it for 12 ticks
  attack(e, F) { const bow = e.rip && e.hd; if (!F.done(e) && !(bow && e.at >= startOf(F.an(e), 5) + 4)) return; e.rip = 0; if (bow) { play(e, F, 'bow'); e.cd = Math.max(e.cd, F.irnd(60, 70)); } else rest(e, F); },   // (the rest is counted from the bow's first key: it stands a moment)
});
