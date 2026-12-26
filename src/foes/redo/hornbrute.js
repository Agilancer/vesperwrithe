// The Horned Brute, remade (painted by tools/art/foes/redo/demons/hornbrute.mjs). As it did: close to, both fists go up over the horns and down, and the floor breaks open both ways; from further
// off it drops its head, scrapes, and comes, and if a wall is there first it sees stars. New:
//   wind     it winds itself right round, and lets go: a spin with its claws out level with his breast. Get down under them, or keep off; it cannot find the floor after
//   guard    the flat of its hand: one light blow is only patted aside
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const QUAKE = set('hornbrute', 'quake', 4), HOT = ['#5a1410', '#8e2410', '#c4420e', '#ec7a1a'];
const run = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 4, s.y)) { s.dead = true; return; } s.y = f - 8; if ((s.t & 7) === 0) F.debris(s.x, f - 2, 1, HOT); };
export default own('hornbrute', {
  ring: 'thud', knell: 'groan', fell: 'groan', lands: 'slam', wide: 14, poise: 0.2, guard: { odds: 0.28, r: 76 },
  each(e) { e.liveCycle = true; e.harmless = /^(dazed|halt|slam|paw|wind|whirl)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'quake') { F.shake(7); F.spawnFx('dust', x, e.y, { front: true }); F.debris(x, e.y - 3, 5, HOT); for (const d of [-1, 1]) F.shoot(e, { x: e.x + d * 22, y: e.y - 8, vx: d * 2.2, vy: 0, r: 7, life: 60, frames: QUAKE, dur: 4, flip: d < 0, ghost: true, think: run }); }
    else if (v === 'scrape') { F.spawnFx('dust', x, e.y); F.sfx('knock'); }
    else { F.debris(x, y, 6, HOT); F.shake(3); }
  },
  slam(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, 100); },
  paw(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { play(e, F, 'rush'); F.sfx('dash'); } },
  rush(e, F) {
    if (!F.walk(e, 3.2)) { F.shake(5); F.sfx('slam'); F.releaseToken(e); play(e, F, 'reel', 'dazed'); e.rt = 72; return; }
    if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y, { front: false }); if (e.tm > 36) { play(e, F, 'halt'); }
  },
  halt(e, F) { if (e.tm < 8) F.walk(e, 1.6 - e.tm * 0.2); if (F.done(e)) rest(e, F, 110); },
  wind(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) play(e, F, 'whirl'); },
  whirl(e, F) { F.walk(e, 1.3); if (e.tm % 9 === 0) { F.sfx('swing'); F.spawnFx('dust', e.x, e.y); } if (e.tm > 54) { F.releaseToken(e); play(e, F, 'dizzy', 'dazed'); e.rt = 60; } },
  dazed(e, F) { if (e.tm > e.rt) rest(e, F, 40); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d < 78 && dy < 24) { if (begin(e, F, 'wind', 'melee', 260, F.irnd(420, 640))) return; }
      else if (d < 62 && dy < 34) { if (begin(e, F, 'slam', 'melee', 170)) return; }
      else if (d > 90 && d < 220 && dy < 24 && F.seen(e) && begin(e, F, 'paw', 'melee', 180)) return;
    }
    if (d > 50 && F.walk(e, 0.393)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
