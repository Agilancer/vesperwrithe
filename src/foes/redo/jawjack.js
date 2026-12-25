// Jawjack, remade (painted by tools/art/foes/redo/wake0/jawjack.mjs). As he did: he comes on over the floor on his hands, and from a man's length and a half off he rears up, the trap comes open, and his
// head goes out on the end of its chain and shuts on what is there. Back off, or leap it; then he has to wind himself in again, and that is when to strike. Any blow stops what he is at. New:
//   lay, set, trip, snap   he lies down with the jaws open flat before him and keeps still. It shuts a moment after a man comes over it: leap over him, or bait it with a toe and step back; it jams on itself
//   guard                  the jaws shut and stood on end before his face: one light blow rings off them
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const IRON = ['#5d6c88', '#93a3b8', '#3a4560', '#d9a633'];
export default own('jawjack', {
  ring: 'clang', knell: 'groan', fell: 'groan', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 70 },
  init(e) { e.home = e.x; e.cd = 32; },
  each(e) { e.liveCycle = true; e.harmless = /^(gape|lay|set|trip|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { e.stung = true; pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v === 'shut') { F.shake(2); F.sfx('clank'); F.debris(x, y, 3, IRON); } else { F.debris(x, y, 6, IRON); F.shake(2); } },
  gape(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'spring'); },
  spring(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'crank', 'spent'); } },
  lay(e, F) { if (F.frame(e) < 1) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'set'); e.wait = F.irnd(120, 170); } },
  // it feels a foot: near enough, on its own floor, and before it
  set(e, F) { const p = F.p, d = (p.x - e.x) * e.face; if (!p.dead && d > -4 && d < 40 && Math.abs(p.y - e.y) < 16) { play(e, F, 'trip'); F.sfx('tick'); } else if (e.tm > e.wait || d < -70) rest(e, F, 20); },
  trip(e, F) { if (F.done(e)) play(e, F, 'snap'); },
  snap(e, F) { if (F.done(e)) { play(e, F, 'jam', 'spent'); e.rt = 52; } },
  spent(e, F) { if (e.anim === 'crank' ? F.done(e) : e.tm > e.rt) rest(e, F, F.irnd(38, 52)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && dy < 30 && F.seen(e)) {
      if (e.ncd <= 0 && d > 62 && d < 150 && begin(e, F, 'lay', 'melee', 90, F.irnd(520, 760))) return;
      if (d < 78 && begin(e, F, 'gape', 'melee', 150)) return;
    }
    if (d > 41 && d < 312 && dy < 90 && (e.x - e.home) * e.face < (e.stung ? 260 : 100) && F.walk(e, 0.667)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });
