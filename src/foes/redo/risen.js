// The Risen, remade (painted by tools/art/foes/redo/citydead/risen.mjs). As it did, it claws its way up out of the earth, comes on with its
// arms out, lifts both over its head and brings them down. New:
//   reel    it leans back, and back, moaning, its arms hanging behind it; then it comes at him faster than its own legs can carry it, and
//           goes down on its face. Get out of its way, or jump it; it lies there a good while
//   guard   bent double with both arms over its head: one light blow lands on the bone of them
import { own, play, rest, begin } from './_own.js';
export default own('risen', {
  poise: 0.15, ring: 'knock', fell: 'groan', lands: 'thud', wide: 18, guard: { odds: 0.26, r: 56 },
  init(e, F) { if (e.spawned === 'earth') { F.face(e); play(e, F, 'rise'); } },
  each(e, F) { const i = F.frame(e), s = e.state; e.flat = s === 'sprawl' && i > 0 && i < 4; e.harmless = s === 'rise' || s === 'rush' || (s === 'sprawl' && i > 0); e.straight = s === 'rush'; }, steady: (e) => e.flat,
  rise(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 40)); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(26, 56)); },
  reel(e, F) { if (F.done(e)) { play(e, F, 'rush'); e.run = 0; F.sfx('dash'); } },
  rush(e, F) { const v = Math.min(2.7, 0.4 + e.tm * 0.12); e.run += v; if (F.step(e, e.face * v) || e.run > 84) { const hit = e.hd; play(e, F, 'sprawl'); e.hd = hit; e.slid = v; } },
  sprawl(e, F) { if (e.slid > 0.2) { F.step(e, e.face * e.slid); e.slid *= 0.86; } if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 54 && d < 100 && Math.abs(dy) < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'reel', 'melee', 200, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 32 && dy > -36 && dy < 24 && begin(e, F, 'attack')) return;
    if (d > 24 && F.walk(e, 0.3571)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
