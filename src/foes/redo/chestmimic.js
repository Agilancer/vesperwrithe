// The Chest Mimic, remade (painted by tools/art/foes/redo/mimics/chestmimic.mjs). As it did, it is a chest, until he is close, or strikes it: then it is after him: at
// arm's length it snaps, and snaps once more if his hand is still there; from further off it throws itself at him teeth first, and has them in the boards a while. New:
//   lash    it drinks its tongue in, lid tipped back; and out it goes along the floor, all of it. Leap it; and it has to reel all that in again
//   guard   shut, and down on the boards: only a chest, and one light blow rings on it
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('chestmimic', {
  ring: 'clang', fell: 'groan', lands: 'slam', wide: 16, guard: { odds: 0.3, r: 58 }, steady: (e) => /^(sleep|wake|leap)$/.test(e.state),
  init(e, F) { play(e, F, 'sleep'); },
  each(e, F) { e.liveCycle = true; e.harmless = /^(sleep|wake|bite|gather|lash|stuck)$/.test(e.state); if (e.state === 'idle' && !e.woke) play(e, F, 'sleep'); },
  hit(e, dmg, a, F) { if (e.state === 'sleep' && e.hp > dmg) { e.woke = 1; F.face(e); play(e, F, 'wake'); return true; } pays(e, F, dmg, a); if (open(e)) return true; },
  sleep(e, F) { if (!F.p.dead && Math.abs(F.dx(e)) < 46 && Math.abs(F.dy(e)) < 30) { e.woke = 1; F.face(e); play(e, F, 'wake'); F.sfx('door'); } },
  wake(e, F) { if (F.done(e)) rest(e, F, 6); },
  bite(e, F) { if (!F.done(e)) return; if (!e.snap && Math.abs(F.dx(e)) < 40 && Math.abs(F.dy(e)) < 30) { e.snap = 1; F.face(e); play(e, F, 'bite'); } else rest(e, F, F.irnd(36, 60)); },
  gather(e, F) { if (!F.done(e)) return; const T = 2.7 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.face(e); F.jump(e, 2.7, F.clamp(dx / T, -3, 3)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) { if (e.vy >= 0 && e.anim === 'leap') play(e, F, 'fall', 'leap'); if (e.ground && e.anim === 'fall') { F.releaseToken(e); play(e, F, 'stuck'); F.shake(2); for (const d of [-10, 14]) F.spawnFx('dust', e.x + d * e.face, e.y); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); },
  lash(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 30; F.face(e);
    if (e.cd <= 0 && level) {
      if (e.ncd <= 0 && d > 26 && d < 72 && F.p.onGround && F.seen(e) && begin(e, F, 'lash', 'melee', 170, F.irnd(480, 700))) return;
      if (d < 44) { if (begin(e, F, 'bite')) e.snap = 0; return; }
      if (d > 56 && d < 130 && F.seen(e) && begin(e, F, 'gather', 'melee', 200)) return;
    }
    clip(e, F, d > 36 && F.walk(e, 0.9) ? 'walk' : 'idle');
  },
});
