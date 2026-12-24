// The Ossuary Scorpion, remade (painted by tools/art/foes/redo/insects/scorpion.mjs). As it did, it comes on, snaps a pincer shut on him close to
// (every other time the tail follows over the top of it), and from a step further darts in and brings the sting over its head. New:
//   sweep   pincers up, tail laid straight out on the flags behind it, shivering; then the whole of it spins, and the tail goes by at the height
//           of his shins: jump it, or be a tail's length off
//   guard   both pincers crossed before its face: one light blow rings off them
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('scorpion', {
  ring: 'knock', fell: 'squeal', lands: 'thud', wide: 22, guard: { odds: 0.3, r: 58 }, ev() {},
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; },
  pinch(e, F) { if (!F.done(e)) return; if (Math.abs(F.dx(e)) < 60 && (e.both = !e.both)) { F.face(e); play(e, F, 'attack'); return; } rest(e, F, F.irnd(30, 60)); },
  attack(e, F) { if (F.frame(e) === 3 && !e.sh) { e.sh = 1; F.shake(1); } if (F.done(e)) { e.sh = 0; rest(e, F, F.irnd(50, 90)); } },
  sweep(e, F) { const i = F.frame(e); if (i < 4) F.face(e); if (i === 5 && !e.sh) { e.sh = 1; for (const x of [14, 30]) F.spawnFx('dust', e.x + e.face * x, e.y); } if (F.done(e)) { e.sh = 0; rest(e, F, F.irnd(50, 80)); } },
  shaken(e) { e.sh = 0; },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && dy < 50 && e.ground) {
      if (e.ncd <= 0 && d < 50 && begin(e, F, 'sweep', 'melee', 170, F.irnd(460, 700))) return;
      if (d < 44) { if (begin(e, F, 'pinch')) return; } else if (d < 62 && begin(e, F, 'attack')) return;
    }
    if (d > 40 && F.walk(e, 0.93)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
