// The Wisdom Fly, remade (painted by tools/art/foes/redo/portent1/molarfly.mjs). As it did, it hums to and fro before him and spits a splinter of itself; the third one comes back to it. New:
//   upend    it comes right over him and turns over, hills down and roots in the air; and falls on him so, and grinds. Step aside. It is in the floor to its neck then, and its roots wave about for something to hold
//   guard    it shuts: lids down, roots up, wings flat. One light blow rings on the enamel
import { portent, play, rest, begin, slow, floorBy } from './_portents.js';
export default portent('molarfly', { frames: 'chip', n: 2, spread: [0], trick: 'back', speed: 3.35 }, {
  ring: 'clank', fell: 'creak', lands: 'clank', wide: 11, low: (e) => e.state === 'gnash' || e.state === 'spent',
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 180 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 300, F.irnd(400, 600))) return false; e.state = 'over'; return true; },
  over(e, F) { const p = F.p, y = (floorBy(F, p.x) ?? p.y) - 96; F.fly(e, p.x, y, 0.24, 2.8); if (Math.abs(F.dx(e)) > 8) F.face(e); if (Math.abs(F.dx(e)) < 9 && (e.y < y + 12 || e.tm > 60)) { e.spot = floorBy(F, e.x); if (e.spot === null) return rest(e, F, 40); play(e, F, 'upend'); F.rune(e.x, e.spot, 46, { w: 26 }); } else if (e.tm > 120) rest(e, F, 40); },
  upend(e, F) { slow(e, F, 0.6); if (F.done(e)) { e.vx = 0; e.vy = 2; play(e, F, 'drop'); F.sfx('dash'); } },
  drop(e, F) { e.vy = Math.min(6.4, e.vy + 0.5); const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2); if (f !== null) { e.y = f; e.vy = 0; play(e, F, 'gnash'); F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x - 11, f); F.spawnFx('dust', e.x + 11, f); F.debris(e.x, f - 3, 5, ['#d4c6a8', '#8a7a68', '#5a4a44']); } else { e.y += e.vy; if (e.tm > 80) rest(e, F, 40); } },
  gnash(e, F) { e.vx = e.vy = 0; if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { e.vx = e.vy = 0; if (e.tm > 76) play(e, F, 'wrest'); },
  wrest(e, F) { e.vx = 0; e.vy = -1.4; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
