// The Scythe Wraith, remade (painted by tools/art/foes/redo/spectres/wraith.mjs). As it did, it drifts at him, takes the scythe back over its hood and brings it down through him; and from far off it
// draws itself up into the curve of the blade, the blade shuts, and it opens again behind his back or before his face, turn about, over a mark on the floor, with the scythe already up. New:
//   mow     it doubles over with the blade laid along the floor behind it, and mows. Leap it: the point goes into the floor and it hangs there on the shaft till it has worked it out
//   guard   the shaft level before it, the blade hung down like a gate: one light blow rings on it
import { own, play, rest, begin, slow, hover, reach } from './_own.js';
import { pays, open } from '../_beats.js';
// it comes down to the floor as the blade does, whatever it was hovering over
const down = (e, F) => { slow(e, F, 0.8); const f = F.floorAt(e.x, e.y - 24, e.y + 40); if (f !== null) e.y += F.clamp(f - e.y, -1.5, 1.5); };
export default own('wraith', {
  ring: 'clang', fell: 'groan', lands: 'clank', wide: 16, guard: { odds: 0.28, r: 60 }, steady: (e) => /^(vanish|appear|reap)$/.test(e.state),
  init(e) { e.odd = false; },
  each(e, F) { e.liveCycle = true; e.harmless = /^(vanish|appear|spent)$/.test(e.state); const i = F.frame(e); e.untargetable = (e.state === 'vanish' && i >= 2) || (e.state === 'appear' && i < 2); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  vanish(e, F) {
    slow(e, F, 0.7); if (!F.done(e)) return;
    const p = F.p; let s = p.face * (e.odd ? 1 : -1); if (reach(F, s, 46) < 40) s = -s; e.odd = !e.odd;
    e.x = F.clamp(p.x + s * 46, 20, F.G.rw - 20); e.y = p.y - 2; e.vx = e.vy = 0; F.rune(e.x, F.floorAt(e.x, p.y - 10, p.y + 90) ?? p.y, 30, { w: 22 }); e.face = Math.sign(p.x - e.x) || 1; play(e, F, 'appear'); F.sfx('cast');
  },
  appear(e, F) { e.vx = e.vy = 0; if (F.done(e)) play(e, F, 'reap'); },
  reap(e, F) { down(e, F); if (F.done(e)) rest(e, F, F.irnd(90, 140)); },
  mow(e, F) { down(e, F); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { down(e, F); if (e.tm > 40) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    hover(e, F, reach(F, Math.sign(e.x - F.p.x) || 1, 30), 2, 0.04, 0.9); if (e.cd > 0) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e));
    if (e.ncd <= 0 && F.p.onGround && d < 48 && dy < 14 && begin(e, F, 'mow', 'melee', 200, F.irnd(420, 640))) return;
    if (d < 50 && dy < 40) { begin(e, F, 'reap'); return; }
    if (d > 80 && F.seen(e, 0) && begin(e, F, 'vanish')) F.sfx('cast');
  },
});
