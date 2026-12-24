// The Thornling, remade (painted by tools/art/foes/redo/silk/thornling.mjs). As it did, it runs at him, sinks between its knees, and jumps;
// and the Vaultweaver sheds a brood of them. New:
//   spit    (never one of a brood) up on its hind legs, its belly swelling, and it blows a thorn along the floor at his shins. Jump it
//   twice   a short jump, and out of it at once a long one
//   guard   every leg shut over its head, the thorns out: one light blow slides off
import { own, play, rest, begin, set } from './_own.js';
const THORN = set('thornling', 'thorn', 2);
export default own('thornling', {
  ring: 'tick', fell: 'squelch', lands: 'tick', wide: 8, guard: { odds: 0.14, r: 40, cd: [300, 460] },
  init(e) { e.brood = e.delay !== undefined; if (e.brood) e.cd = 30 + e.delay * 2.5; e.delay ??= 0; },
  ev(e, F, v, x, y) { F.sfx('shot'); F.shoot(e, { x, y, vx: e.face * 3.3, vy: 0, r: 3, parry: true, token: true, life: 60, flip: e.face < 0, frames: THORN, dur: 4 }); },
  coil(e, F) { if (e.tm === 2) F.telegraph(e, 'glint', 20, { hold: false, tip: [4, -10] }); if (F.done(e)) e.at--; if (e.tm < (e.again ? 12 : 22)) return; F.face(e); const far = e.again; play(e, F, 'leap'); if (far) F.jump(e, 3.3, e.face * 2.8); else F.jump(e, 2.4, e.face * 1.7); e.again = !far && !e.brood; },
  leap(e, F) { if (!e.ground || e.tm <= 2) return; if (e.again) { play(e, F, 'coil'); return; } rest(e, F, 65 + e.delay); },
  spit(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && !e.brood && e.ncd <= 0 && d > 46 && d < 130 && dy < 12 && F.p.onGround && begin(e, F, 'spit', 'ranged', 140, F.irnd(420, 640))) return;
    if (e.cd <= 0 && d < 64 && dy < 40 && begin(e, F, 'coil')) return;
    if (d > 14 && F.walk(e, 1)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
