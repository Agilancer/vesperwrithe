// The Fence's Bruiser, remade (painted by tools/art/foes/redo/cutpurses/bruiser.mjs). As he did, he walks up, heaves the club over his head in
// both fists and brings it straight down. New:
//   mow     he turns his back half to him and draws the club out level behind; then it comes right round, flat, at the height of a man's
//           throat. Duck under it, or be further off than he can reach
//   guard   the club held across him in both hands: one light blow is caught on the wood
import { own, rest, begin } from './_own.js';
export default own('bruiser', {
  poise: 0.3, ring: 'knock', fell: 'hurt', lands: 'slam', wide: 22, guard: { odds: 0.28, r: 62 },
  each(e, F) { if (e.state === 'attack' && F.frame(e) === 4 && e.fi !== 4) { F.shake(2); for (const d of [38, 48]) F.spawnFx('dust', e.x + e.face * d, e.y); } },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  mow(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 22 && d < 54 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'mow', 'melee', 170, F.irnd(460, 680))) return;
    if (e.cd <= 0 && d < 56 && dy < 40 && begin(e, F, 'attack')) return;
    if (d > 46 && F.walk(e, 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
