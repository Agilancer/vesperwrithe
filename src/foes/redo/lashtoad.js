// The Lashtongue Toad, remade (painted by tools/art/foes/redo/deep/lashtoad.mjs). As it did, it comes on in hops, sits, opens its mouth, and the
// tongue is out to its whole length and back. New:
//   croak   its throat fills till it is as big as the rest of it; then it all comes out at once, a shout one can see, all round it. Walk out of
//           its reach while it fills; it is flat and gaping after
//   guard   it pulls its eyes in and turns its warts to him: one light blow slides off
import { own, play, rest, begin } from './_own.js';
export default own('lashtoad', {
  poise: 0.14, ring: 'squelch', fell: 'squelch', lands: 'thud', wide: 14, guard: { odds: 0.3, r: 52, cd: [220, 340] },
  init(e) { e.sit = 30; },
  ev(e, F, v) { if (v !== 'boom') return; F.shake(2); for (const s of [-1, 1]) F.spawnFx('dust', e.x + s * 26, e.y); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(160, 230)); },
  croak(e, F) { if (F.done(e)) rest(e, F, F.irnd(140, 200)); },
  crouch(e, F) { if (!F.done(e)) return; F.face(e); F.jump(e, F.dy(e) < -24 ? 5.2 : 3.6, e.face * 1.7); play(e, F, 'air'); F.sfx('jump'); },
  air(e, F) { if ((e.ground && e.tm > 4) || e.tm > 160) { e.vx = 0; play(e, F, 'land', 'sat'); } },
  sat(e, F) { if (F.done(e)) { rest(e, F); e.sit = F.irnd(20, 44); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.sit > 0) e.sit--;
    if (e.cd <= 0 && e.ncd <= 0 && d < 52 && Math.abs(dy) < 24 && F.p.onGround && F.seen(e) && begin(e, F, 'croak', 'melee', 190, F.irnd(460, 700))) return;
    if (e.cd <= 0 && d > 24 && d < 74 && Math.abs(dy) < 20 && begin(e, F, 'attack')) return;
    if (e.sit <= 0 && (d > 60 || dy < -24)) play(e, F, 'crouch');
    else if (e.sit <= 0 && d < 20 && e.cd > 0) { play(e, F, 'crouch'); }
  },
});
