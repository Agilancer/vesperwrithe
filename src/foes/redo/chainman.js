// The Chain Duke's Slaver, remade (painted by tools/art/foes/redo/thieves/chainman.mjs). The bully of the Chainmarket, and vain of it.
//   attack    the ball twice round over his head while he points you out (held), then the whole of the chain at your chest: he can be
//             ducked, or stood off from. All of it is out then, and has to be hauled in and wound up again: that is the time to come in
// and two things of his own:
//   sweep     every other time: the ball goes down on the floor behind him and he lies back on it with both
//             fists (held, low), and round it comes along the floor at your ankles, two thirds as far. Jump it. The weight of it takes him
//             half round after it (`dragged`): his back is yours for a good while
//   spin      swung at from the front while he is on guard he catches the chain short and spins the end of it upright before him: two
//             light blows at most ring off it, or 72 ticks go by on its own clock. A heavy blow, an element or one from behind goes
//             through, and breaks it. Either way the chain is then wrapped round his own gold bracer and he has to shake it loose (`spent`)
import { thief, play, force, rest, close, reach, level, inFront, through, swungAt, dust } from './_thieves.js';
const HOLD = 72, TURNS = 2, AGAIN = 240;
export default thief('chainman', {
  poise: 0.15,
  init(e) { e.n = e.gt = e.gn = 0; e.broke = false; },
  free(e, F) {
    const adx = Math.abs(F.dx(e)), low = e.n >= 1, r = reach(e, F, low ? 'sweep' : 'attack');
    if (inFront(e, F) && swungAt(e, F, 0.6, 74)) { F.releaseToken(e); F.face(e); force(e, F, 'raise', 'spin'); e.gt = HOLD; e.gn = 0; e.broke = false; e.gcd = HOLD + AGAIN + 60; return; }
    if (close(e, F, r - 8)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r + (low ? 4 : 0) && play(e, F, low ? 'sweep' : 'attack')) { e.cd = low ? F.irnd(106, 130) : F.irnd(74, 110); }
  },
  attack(e, F) {
    if (F.done(e)) { e.n = 1; rest(e, F); }
  },
  // the ball goes on, and he with it: he comes out of it turned about
  sweep(e, F) { if (!F.done(e)) return; e.n = 0; F.releaseToken(e); e.face = -e.face; force(e, F, 'dragged'); },
  dragged(e, F) { if (F.done(e)) { F.face(e); rest(e, F); } },
  spin(e, F) {
    if (e.anim === 'raise' && F.done(e)) { F.anim(e, 'spin', true); e.fi = -1; }
    if (--e.gt <= 0 || e.gn >= TURNS || e.broke) { force(e, F, 'spent'); e.gcd = Math.max(e.gcd, F.irnd(AGAIN + 40, AGAIN + 110)); e.cd = Math.max(e.cd, 46); }
  },
  turn(e, a, F) {
    if (e.state !== 'spin') return false; if (!inFront(e, F) || through(a) || e.gn >= TURNS) { e.broke = true; return false; }
    e.gn++; F.sfx('clang'); return true;
  },
  ev(e, F, v, x, y) {
    if (!F.seen(e, 20)) return true;
    if (v === 'round') F.sfx('swing'); else if (v === 'clank') F.sfx('clank'); else if (v === 'rattle') F.sfx('chainrun'); else if (v === 'scrape') { dust(F, e.x + e.face * 30, e.y); F.sfx('grind'); } else return false;
    return true;
  },
}, {
  // the hide and the chain are painted key by key: nothing hangs loose
  cloth: undefined,
});
