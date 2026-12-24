// The Lashtongue Toad, remade (painted by tools/art/foes/redo/deep/lashtoad.mjs). As it did, it comes on in hops, sits, opens its mouth, and the
// tongue is out to its whole length and back. New:
//   croak   its throat fills till it is as big as the rest of it; then it all comes out at once, a shout one can see, all round it. Walk out of
//           its reach while it fills; it is flat and gaping after
//   guard   it pulls its eyes in and turns its warts to him: one light blow slides off
import { own, play, rest, begin } from './_own.js';
export default own('lashtoad', {
  poise: 0.14, ring: 'squelch', fell: 'squelch', lands: 'thud', wide: 14, guard: { odds: 0.3, r: 52, cd: [220, 340] },
  init(e, F) { e.sit = 20; e.bide = 70; e.cd = F.irnd(8, 24); e.ncd = 20; },
  steady: (e, a) => a.cls !== 'heavy' && /^(crouch|air|croak)$/.test(e.state),   // all that weight on its way, or its throat full: a light blow does not stop it
  each(e) { e.harmless = e.state === 'crouch' || e.state === 'sat'; },
  ev(e, F, v) { if (v !== 'boom') return; F.shake(2); for (const s of [-1, 1]) F.spawnFx('dust', e.x + s * 26, e.y); },
  // what it catches it hauls in, to where its croak is
  attack(e, F) { if (e.hd && !e.got) { e.got = 1; if (!F.p.dead) F.p.vx = -e.face * 4.5; } if (F.done(e)) { e.got = 0; rest(e, F, F.irnd(70, 110)); } },
  croak(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  crouch(e, F) { if (e.tm < 22) { if (F.done(e)) e.at--; return; } F.face(e); F.jump(e, F.dy(e) < -24 ? 5.2 : 3.6, e.face * 1.7); play(e, F, 'air'); F.sfx('jump'); },
  air(e, F) { if ((e.ground && e.tm > 4) || e.tm > 160) { e.vx = 0; play(e, F, 'land', 'sat'); } },
  sat(e, F) { if (F.done(e)) { rest(e, F); e.sit = F.irnd(8, 20); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.sit > 0) e.sit--;
    if (e.cd <= 0 && e.ncd <= 0 && d < 52 && Math.abs(dy) < 24 && F.p.onGround && F.seen(e) && begin(e, F, 'croak', 'melee', 190, F.irnd(280, 420))) return;
    if (e.cd <= 0 && d > 24 && d < 74 && Math.abs(dy) < 20 && begin(e, F, 'attack')) return;
    if (e.bide > 0 && d < 150) { e.bide--; return; }   // it sits and lets him come: the first of it he knows is the tongue
    if (e.sit <= 0 && (d > 60 || dy < -24)) play(e, F, 'crouch');
    else if (e.sit <= 0 && d < 34 && e.cd > 0) { play(e, F, 'crouch'); }
  },
});
