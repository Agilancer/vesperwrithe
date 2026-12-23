// The Barrow Crawler, remade (painted by tools/art/foes/redo/bones/bonecrawler.mjs). As it did, it drags itself up out of the earth and along
// the floor to him, heaves up and comes down with both hands. New:
//   lash    near him it goes up on its two hands and throws its spine over its head like a scorpion's tail; it stands there and rattles, and
//           then the whole length of it comes down before it. Step back; it lies tangled in itself after
//   guard   it fetches its backbone round before its face, a wheel of brown thorns: one light blow is lost on them
import { own, play, rest, begin } from './_own.js';
export default own('bonecrawler', {
  ring: 'tick', fell: 'knock', lands: 'knock', wide: 14, guard: { odds: 0.26, r: 54 },
  init(e, F) { if (e.spawned === 'earth') { F.face(e); play(e, F, 'rise'); } },
  each(e) { e.harmless = e.state === 'rise'; },
  rise(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 30)); },
  lunge(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  lash(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 42 && dy < 16 && F.p.onGround && begin(e, F, 'lash', 'melee', 170, F.irnd(400, 600))) return;
    if (e.cd <= 0 && d < 38 && dy < 30 && begin(e, F, 'lunge')) return;
    if (d > 16 && F.walk(e, 0.318)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
