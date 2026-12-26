// The Chain Fiend, remade (painted by tools/art/foes/redo/demons/chainfiend.mjs). As it did, it brings the hook over the top and down before it, and when he is on his
// feet it sweeps the chain along the floor, which he must jump; from across the room it leans and comes at him, to swing as it arrives. Twice, and it has all that
// chain to gather in. New:
//   haul     the hook goes round and round over its shoulder, and then straight out at the height of his face, and is hauled in. Down
//   guard    a length of the chain pulled tight between its fists: one light blow rings on it
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const twice = (e, F) => { if ((e.two = (e.two || 0) + 1) < 2) return rest(e, F, 26); e.two = 0; F.releaseToken(e); play(e, F, 'spent'); };
export default own('chainfiend', {
  ring: 'clang', fell: 'groan', lands: 'thud', wide: 18, guard: { odds: 0.24, r: 78 }, steady: (e) => /^(attack|sweep|haul|bear|spent)$/.test(e.state),
  each(e) { e.liveCycle = true; e.harmless = /^(attack|sweep|haul|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a, 0.8); if (open(e)) return true; },
  attack(e, F) { if (F.frame(e) === 4 && !e.shook) { e.shook = 1; F.shake(6); F.spawnFx('dust', e.x + e.face * 70, e.y, { front: true }); } if (F.done(e)) { e.shook = 0; twice(e, F); } },
  sweep(e, F) { if (F.done(e)) twice(e, F); },
  haul(e, F) { if (F.done(e)) twice(e, F); },
  lean(e, F) { F.face(e); if (F.done(e)) { play(e, F, 'run', 'bear'); F.sfx('dash'); F.trail(e, 30); } },
  // across the floor, and swinging as it gets there
  bear(e, F) { const d = F.dx(e) * e.face; if (F.step(e, e.face * 3) || d < 72 || e.tm > 30) { if (d > 0 && d < 100 && Math.abs(F.dy(e)) < 50) { F.face(e); play(e, F, F.p.onGround ? 'sweep' : 'attack'); } else rest(e, F, 20); } },
  spent(e, F) { if (e.tm > 58) rest(e, F, 88); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (e.borne > 0) e.borne--;
    if (e.cd <= 0) {
      if (!(e.borne > 0) && d > 104 && d < 200 && dy < 24 && F.seen(e) && begin(e, F, 'lean', 'melee', 260)) { e.borne = 170; return; }
      if (e.ncd <= 0 && d > 24 && d < 84 && dy < 16 && F.seen(e) && begin(e, F, 'haul', 'melee', 200, F.irnd(420, 640))) return;
      if (d < (dy > 6 ? 58 : 92) && dy < 60) { const s = F.p.onGround && dy < 16 && !e.alt; if (begin(e, F, s ? 'sweep' : 'attack')) e.alt = s; return; }
    }
    clip(e, F, d > 70 && F.walk(e, F.st(e).speed || 0.5) ? 'walk' : 'idle');
  },
});
