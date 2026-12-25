// The Cinder Drake, remade (painted by tools/art/foes/redo/drakes/cinderdrake.mjs). As it did: from off it lowers its horns, scrapes the floor while the fire in it shows, and charges until it is past him
// or a wall stops it, and then its head rings; beside him it puts its chin on the floor and the horns come up, twice. New:
//   vent, rain   its back goes up like a cat's, the seam along it runs white, and it goes off: five lumps of what is in it go up, and come straight down on five marks with room for a man between each two
//   guard        flat on the floor with every spine it has pointing up: one light blow is only a noise
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const CINDER = set('cinderdrake', 'cinder', 4), HOT = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c'], T = 62, GAP = 54;
export default own('cinderdrake', {
  ring: 'clank', knell: 'groan', fell: 'groan', lands: 'slam', wide: 22, poise: 0, guard: { odds: 0.28, r: 78 }, steady: () => true,
  each(e, F) { e.liveCycle = true; e.harmless = /^(dazed|spent|halt|toss|paw|vent|rain)$/.test(e.state) || (e.state === 'charge' && !!e.hd); if (e.state === 'charge' && e.tm % 5 === 0 && F.seen(e)) F.spawnFx('dust', e.x - e.face * 18, e.y, { front: false }); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v === 'scrape') { F.spawnFx('dust', x, e.y); F.debris(x, e.y - 2, 2, HOT); } else { F.debris(x, y, 6, HOT); F.shake(4); } },
  paw(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { play(e, F, 'charge'); F.sfx('dash'); e.passed = 0; } },
  charge(e, F) {
    if (!F.walk(e, 3.4)) { F.shake(5); F.sfx('slam'); F.debris(e.x + e.face * 26, e.y - 16, 8, HOT); F.releaseToken(e); play(e, F, 'daze', 'dazed'); e.rt = 70; return; }
    if ((e.x - F.p.x) * e.face > 0) e.passed += 3.4; if (e.passed > 60 || e.tm > 96) play(e, F, 'halt');
  },
  halt(e, F) { if (e.tm < 9) F.walk(e, 2 - e.tm * 0.2); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  toss(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { if (!e.twice) { e.twice = 1; play(e, F, 'toss'); } else { F.releaseToken(e); play(e, F, 'spent'); e.rt = 40; } } },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(60, 100)); },
  dazed(e, F) { if (e.tm > e.rt) rest(e, F, 50); },
  vent(e, F) { if (F.frame(e) < 2) F.face(e); if (e.tm % 8 === 0 && F.frame(e) > 1) F.spawnFx('ember', e.x + F.irnd(-14, 12), e.y - 44); if (F.done(e)) { play(e, F, 'rain'); F.shake(5); F.sfx('slam'); e.mid = F.clamp(F.p.x, 30, F.G.rw - 30); e.shots = 0; } },
  rain(e, F) {
    if (e.tm % 7 === 1 && e.shots < 5) {
      const i = [2, 1, 3, 0, 4][e.shots++], x = e.x + e.face * (i - 2) * 6, y = e.y - 46, tx = e.mid + (i - 2) * GAP, f = F.floorAt(tx, F.p.y - 40, F.p.y + 80); F.sfx('shot'); F.debris(x, y, 2, HOT);
      if (f !== null && tx > 8 && tx < F.G.rw - 8) { F.rune(tx, f, T, { w: 24 }); F.shoot(e, { x, y, vx: 0, vy: (f - 5 - y) / T - 0.08 * T, g: 0.16, r: 5, life: T + 1, dmg: Math.ceil(F.st(e).atk * 0.7), frames: CINDER, dur: 5, ghost: true, parry: true, think(s) { const u = T * 0.7; s.vx = s.t < u ? ((tx - x) * 2 / u) * (1 - s.t / u) : 0; if (s.t % 4 === 0) F.spawnFx('ember', s.x, s.y - 4); }, onEnd(s) { F.debris(s.x, s.y, 6, HOT); F.spawnFx('flame', s.x, f - 2); if (F.seen(e)) F.sfx('thud'); } }); }
    }
    if (e.tm > 46) { F.releaseToken(e); play(e, F, 'spent'); e.rt = 60; }
  },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && F.seen(e)) {
      if (e.ncd <= 0 && d > 60 && d < 210 && dy < 60) { if (begin(e, F, 'vent', 'ranged', 260, F.irnd(460, 680))) return; }
      else if (d < 62 && dy < 44) { if (begin(e, F, 'toss', 'melee', 200)) { e.twice = 0; return; } }
      else if (d > 74 && d < 240 && dy < 34 && begin(e, F, 'paw', 'melee', 220)) return;
    }
    if (d > 46 && F.walk(e, 0.357)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, {}, { flame: undefined });
