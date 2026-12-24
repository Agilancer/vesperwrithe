// The Lamprey Thing, remade (painted by tools/art/foes/redo/deep/lamprey.mjs). As it did, it humps along the floor to him, rears, and
// strikes low with the sucking mouth. New:
//   flail   it stands up on its tail to the height of his head, swaying; then it falls its whole length along the floor. Step back out from
//           under it, or go round behind while it lies there
//   guard   it winds itself down into a coil, mouth inmost: one light blow slides off the slime
import { own, rest, begin } from './_own.js';
export default own('lamprey', {
  ring: 'squelch', fell: 'squeal', lands: 'squelch', wide: 18, guard: { odds: 0.3, r: 54 },
  ev() {},
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(46, 62)); },
  flail(e, F) { if (F.frame(e) < 3) F.face(e); if (F.frame(e) === 6 && !e.sh) { e.sh = 1; F.shake(1.5); F.spawnFx('dust', e.x + e.face * 34, e.y); } if (F.done(e)) { e.sh = 0; rest(e, F, F.irnd(70, 100)); } },
  shaken(e) { e.sh = 0; },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (!e.ground) return;
    if (e.cd <= 0 && d < 44 && dy < 26) { if (e.ncd <= 0 && d > 14 && begin(e, F, 'flail', 'melee', 170, F.irnd(460, 700))) return; if (begin(e, F, 'attack')) return; }
    if (d > 16 && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
