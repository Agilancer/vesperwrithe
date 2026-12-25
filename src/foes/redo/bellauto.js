// The Bell Automaton, remade (painted by tools/art/foes/redo/constructs/bellauto.mjs). As it did, it closes to a few strides, rocks back and rings: the
// note runs out along the floor (every third time it is struck twice); and to one who stands close it heaves itself up and comes down mouth first, with a
// note going out either way. New:
//   lick    it rears on its back legs with its mouth to him, and the clapper comes out like a tongue on the end of its rod. Step back out of its length
//   guard   it sits down, mouth to the floor, and shuts the slot: one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const WAVE = set('bellauto', 'wave', 4);
// along the floor, over a lip no higher than itself; it dies at a wall or an edge
function run(s, F) { const f = F.floorAt(s.x + Math.sign(s.vx) * 4, s.y - 10, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 8, s.y - 12)) s.life = 0; else s.y = f; }
const wave = (e, F, d, x = 14, life = 54) => F.shoot(e, { x: e.x + d * x, y: e.y, vx: d * 3, r: 9, ghost: true, frames: WAVE, dur: 4, flip: d < 0, life, think: run, dmg: Math.ceil(F.st(e).atk * 0.8) });
export default own('bellauto', {
  knell: 'toll', fell: 'clang', lands: 'slam', wide: 20, guard: { odds: 0.3, r: 66 }, poise: 0.3,
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'toll' || e.state === 'spent'; },
  ev(e, F, v, x) {
    if (v === 'ring') { wave(e, F, e.face, 24, 58); F.sfx('toll'); F.shake(2); } else if (v === 'dong' && F.seen(e, 0)) F.sfx('candle');
  },
  ring(e, F) { if (F.frame(e) < 2) F.face(e); if (e.two && F.frame(e) === 4) { e.two = false; e.at = 9; e.fi = 1; } if (F.done(e)) rest(e, F, F.irnd(70, 100)); },   // now and then it is struck twice
  heave(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'toll'); F.jump(e, 3.2, e.face * Math.min(1.6, Math.abs(F.dx(e)) / 30)); e.off = 0; } },
  toll(e, F) {
    if (!e.ground) e.off = 1; if (e.vy > 0 && !e.hd && F.strike(e, [-14, -40, 28, 40])) e.hd = true;
    if ((e.off && e.ground) || e.tm > 140) { F.releaseToken(e); play(e, F, 'spent'); F.sfx('toll'); F.sfx('slam'); F.shake(4); wave(e, F, 1); wave(e, F, -1); for (const x of [-16, 16]) F.spawnFx('dust', e.x + x, e.y); }
  },
  spent(e, F) { if (e.tm > 54) { F.sfx('creak'); play(e, F, 'land', 'rising'); } },
  rising(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  lick(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 30; F.face(e);
    if (e.cd <= 0 && e.ground && level) {
      if (e.ncd <= 0 && d < 46 && begin(e, F, 'lick', 'melee', 170, F.irnd(420, 640))) return;
      if (d < 90 && (e.n || 0) % 3 === 2 && begin(e, F, 'heave', 'melee', 200)) { e.n++; return; }
      if (d < 150 && F.seen(e) && begin(e, F, 'ring', 'ranged')) { e.n = (e.n || 0) + 1; e.two = e.n % 3 === 2; return; }
    }
    if (d > (e.ncd <= 0 ? 40 : 90) && F.walk(e, 0.667)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
