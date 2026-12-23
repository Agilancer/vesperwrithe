// The Pike Ossuant, remade (painted by tools/art/foes/redo/bones/bonespear.mjs). He keeps his pike's length off you.
//   thrust     drawn back, held; a quick poke at your belt, and on the heels of it
//   lunge      right down on his back leg, held; and in with all of him. Jump it, or let him come and be behind him
//   thrustUp   the butt to the floor and the point at the vault, held: for a man in the air
// and two things of his own:
//   fell       the pike stood on end over his head like a tree, held long; then let fall its whole length before him, and it
//              takes him a while to have it up again. Come in under it, or be out of its reach
//   guard      swung at, he may go down on one knee with the shaft across all of him: it turns a light blow, not two
import { bones, force, play, rest, close, level, warded } from './_bones.js';
const up = (e, F) => { const dy = F.dy(e); return dy < -24 && dy > -110; };
export default bones('bonespear', {
  free(e, F) {
    const ad = Math.abs(F.dx(e)), dy = F.dy(e); for (const c of ['aa', 'br']) if (e[c] > 0) e[c]--;
    if (warded(e, F, 0.3, 84)) return;
    if (((!F.p.onGround && ad < 56 && !(e.aa > 0) && up(e, F)) || (e.cd <= 0 && ad < 46 && dy < -36 && up(e, F))) && F.claimToken(e)) { e.aa = 80; F.face(e); force(e, F, 'thrustUp'); return; }
    if (ad < 24 && !(e.br > 0)) { e.br = 70; if (F.hopBack(e, 0.85)) { e.mv.after = (q) => { q.cd = Math.min(q.cd, 4); }; return; } }
    if (e.cd <= 0 && ad > 24 && ad < 76 && Math.abs(dy) < 30) {
      F.face(e); const f = e.ncd <= 0 && ad > 32 && ad < 64;
      if (play(e, F, f ? 'fell' : 'thrust')) { e.poke = !f; if (f) e.ncd = F.irnd(280, 420); e.cd = F.irnd(40, 80); } return;
    }
    if (!close(e, F, 58)) F.face(e);
  },
  thrust(e, F) {
    if (e.poke && F.frame(e) >= 6) { e.poke = false; F.face(e); if (Math.abs(F.dx(e)) < 100 && Math.abs(F.dy(e)) < 30) { force(e, F, 'lunge'); return; } }
    if (F.done(e)) rest(e, F, F.irnd(40, 80));
  },
  lunge(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 80)); },
  thrustUp(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 80)); },
  fell(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  ev(e, F, v, x) { if (v === 'fall') { if (F.seen(e, 20)) { F.shake(3); F.sfx('thud'); } return true; } if (v === 'thud' && F.seen(e, 20)) { F.sfx('thud'); return true; } return false; },
});
