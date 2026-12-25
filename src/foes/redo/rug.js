// The Creeping Rug, remade (painted by tools/art/foes/redo/mimics/rug.mjs). As it did, it lies there, creeps up in folds, rears its better end like a hood and falls over
// him; and every second time it slips by first, flat as water, under his very feet (it cannot be felt), and rears up at his back. New:
//   furl    it rolls itself up from the tail, tight, rocks back on itself, and comes along the floor like a barrel. Over it: it unrolls beyond him and lies there
//   guard   it stands up straight and takes the blow as a rug on a line does, in a cloud of dust: one light blow
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('rug', {
  ring: 'thud', fell: 'groan', lands: 'thud', wide: 20, guard: { odds: 0.32, r: 58 },
  each(e) { e.liveCycle = true; e.harmless = /^(slip|wrap|furl|spent|guard)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  wrap(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  slip(e, F) { if (!F.walk(e, 3) || F.dx(e) * e.face < -34 || e.tm > 50) { F.face(e); play(e, F, 'wrap'); } },
  furl(e, F) { if (F.done(e)) { play(e, F, 'bowl'); e.x0 = e.x; F.sfx('swing'); } },
  bowl(e, F) { if (e.tm % 14 === 1) F.spawnFx('dust', e.x - e.face * 10, e.y); if (F.step(e, e.face * 2.9) || !e.ground || Math.abs(e.x - e.x0) > 150 || F.dx(e) * e.face < -46) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 30; F.face(e);
    if (e.cd <= 0 && level) {
      if (e.ncd <= 0 && d > 40 && d < 120 && F.p.onGround && F.seen(e) && begin(e, F, 'furl', 'melee', 200, F.irnd(480, 700))) return;
      if (d < 90 && !e.slid && F.seen(e) && begin(e, F, 'slip', 'melee', 200)) { e.slid = 1; F.sfx('swing'); return; }
      if (d < 44) { if (begin(e, F, 'wrap')) e.slid = 0; return; }
    }
    clip(e, F, d > 36 && F.walk(e, 0.55) ? 'walk' : 'idle');
  },
});
