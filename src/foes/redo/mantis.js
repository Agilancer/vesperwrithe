// The Glasshouse Mantis, remade (painted by tools/art/foes/redo/insects/mantis.mjs). As it did, it comes on swaying, lifts both arms high and
// lashes down with them, one after the other, and hops off when he is under its jaws. New:
//   show    it stands up and throws open its wings, a great eye on each, and its arms to either side, and sways there; then it springs, flat
//           and straight, at the height of his head. Duck; it goes over, and has to fold itself up again
//   guard   both arms shut hard before its face: one light blow glances off the blades of them
import { own, play, rest, begin } from './_own.js';
export default own('mantis', {
  poise: 0.12, ring: 'tick', fell: 'squeal', lands: 'thud', wide: 20, guard: { odds: 0.3, r: 74 },
  each(e) { e.straight = e.state === 'spring'; e.harmless = e.state === 'spring' || e.state === 'alight'; },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(90, 140)); },   // the one lash lands once, though both arms come down
  show(e, F) { if (F.done(e)) { play(e, F, 'spring'); e.run = 0; F.sfx('dash'); } },
  spring(e, F) { e.run += 4.2; if (F.step(e, e.face * 4.2)) { F.sfx('knock'); e.kb = -e.face * 1.2; play(e, F, 'alight'); } else if (e.run > 170 || (F.dx(e) * e.face < -50 && e.run > 90)) { e.kb = e.face * 2; play(e, F, 'alight'); } },
  alight(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  hop(e, F) { if (e.ground && e.tm > 3) { play(e, F, 'land', 'settle'); } },
  settle(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 12)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 56 && d < 130 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'show', 'melee', 220, F.irnd(500, 720))) return;
    if (d < 26 && e.cd > 20) { play(e, F, 'jump', 'hop'); F.jump(e, 3, -e.face * 2.2); return; }
    if (e.cd <= 0 && d < 58 && dy < 50 && begin(e, F, 'attack')) return;
    if (d > 50 && F.walk(e, 0.85)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
