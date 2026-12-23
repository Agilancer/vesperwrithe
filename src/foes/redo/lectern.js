// The Eagle Lectern, remade (painted by tools/art/foes/redo/mimics/lectern.mjs). As it did, it keeps a sermon's length off, throws up its wings
// and sends three leaves of its book after him, and pecks whoever comes under its beak. New:
//   rouse   it beats its wings till its feet are off the stones; then it is up, and over him, and it shuts them, and the whole weight of it
//           comes down on its foot. It hangs a moment first: be out from under. It stands jarred a good while after
//   guard   its wings shut before its breast like two doors: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
const PAGE = set('lectern', 'page', 4), UP = 66, FOOT = [-11, -12, 22, 16];
const clear = (F, x, y) => [70, 90, 110, 124].every((d) => !F.solid(x, y - d));   // nothing over them that it would beat its wings on
const hang = (e, F, y, m) => { e.ground = false; e.vy = F.clamp((y - e.y) * 0.12, -m, m) - 0.25; };   // (the core puts its own weight back on it)
export default own('lectern', {
  poise: 0.16, ring: 'clang', fell: 'clang', lands: 'clang', wide: 26, guard: { odds: 0.3, r: 58 },
  each(e) { e.harmless = e.state === 'rouse' || e.state === 'soar' || e.state === 'drop' || e.state === 'thud'; },
  ev(e, F, v, x, y) { if (v !== 'pages') return; F.sfx('cast'); for (let i = 0; i < 3; i++) F.shoot(e, { x, y, vx: e.face * (0.6 + i * 0.5), vy: -1.4 + i * 0.5, r: 4, life: 200, home: 0.05, parry: true, token: true, frames: PAGE, dur: 6, dmg: Math.ceil(F.st(e).atk * 0.7) }); },
  preach(e, F) { if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  peck(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  rouse(e, F) { if (F.done(e)) { play(e, F, 'soar'); e.y0 = e.y; e.set = 0; } },
  // up and over to where he is; where he is when it stops is where it comes down
  soar(e, F) {
    const d = F.p.x - e.x, y = Math.min(e.y0, F.p.y) - UP; if (!e.set) { if (Math.abs(d) > 4) e.face = d > 0 ? 1 : -1; e.vx = F.clamp(d * 0.09, -3, 3); hang(e, F, y, 3.4); if ((Math.abs(d) < 12 && e.y - y < 10 && e.tm > 16) || e.tm > 80) { e.set = 1; F.anim(e, 'hang'); F.sfx('creak'); F.telegraph(e, 'glint', 14, { hold: false, tip: [-8, -6, 16, 8] }); } return; }
    e.vx = 0; hang(e, F, y, 1); if (++e.set > 16) { play(e, F, 'drop'); e.vy = 1; }
  },
  drop(e, F) { e.vx = 0; if (!e.hd && F.strike(e, FOOT, F.st(e).atk)) e.hd = true; if (!e.ground && e.tm < 90) return; const was = e.hd; play(e, F, 'thud'); e.hd = was; F.shake(4); F.debris(e.x, e.y - 3, 6, F.st(e).bits); for (const d of [-14, 14]) F.spawnFx('dust', e.x + d, e.y); },
  thud(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 30 && d < 130 && dy < 14 && p.onGround && F.seen(e) && clear(F, e.x, e.y) && clear(F, p.x, p.y) && clear(F, (e.x + p.x) / 2, e.y) && begin(e, F, 'rouse', 'melee', 260, F.irnd(500, 740))) return;
    if (e.cd <= 0 && d < 40 && dy < 30 && begin(e, F, 'peck')) return;
    if (e.cd <= 0 && d < 200 && F.seen(e) && begin(e, F, 'preach', 'ranged')) return;
    const go = d < 70 ? -1 : d > 130 ? 1 : 0; if (go && !F.step(e, e.face * go * 0.55)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
