// The Frill Spitter, remade (painted by tools/art/foes/redo/drakes/frillspitter.mjs). As it did, it runs from him upright on its hind toes, and once it has room it turns, throws its frill open, hisses,
// and spits over at him. New:
//   lash    run down, or with a wall at its back, it plants its feet with its back to him and its tail up over it, and round comes the tail along the floor. Leap it. It has spun itself giddy
//   guard   the whole round of the frill set against him, and it behind: one light blow is lost in it
import { own, play, rest, begin, set, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const VENOM = set('frillspitter', 'venom', 3);
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const lob = (dx, dy, vx, g) => { const t = Math.max(8, Math.abs(dx / vx)); return (dy - 0.5 * g * t * t) / t; };
export default own('frillspitter', {
  ring: 'thud', fell: 'squeal', lands: 'step', wide: 12, guard: { odds: 0.28, r: 58 }, steady: (e) => e.state === 'spent',
  init(e) { e.runs = 0; },
  each(e) { e.liveCycle = true; e.harmless = /^(flare|attack|lash|spent|flee)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v !== 'spit') return; const p = F.p, vx = e.face * 3; F.shoot(e, { x, y, vx, vy: Math.max(-4, lob(p.x - x, p.y - 26 - y, vx, 0.12)), g: 0.12, r: 4, life: 130, parry: true, frames: VENOM, dur: 4, flip: e.face < 0 }); },
  flare(e, F) { F.face(e); if (F.done(e)) play(e, F, 'attack'); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 110)); },
  lash(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 40) { e.runs = 0; rest(e, F, F.irnd(20, 50)); } },
  flee(e, F) {
    const d = Math.abs(F.dx(e)); e.face = -sgn(F.dx(e)); const shut = !F.walk(e, 1.7);
    if ((shut || (e.tm > 18 && d < 44)) && e.ncd <= 0 && e.ground) { F.face(e); if (begin(e, F, 'lash', 'melee', 180, F.irnd(200, 340))) return; }
    if (shut || e.tm > 50) { F.face(e); if (e.cd <= 20 && F.seen(e) && begin(e, F, 'flare', 'ranged')) return; rest(e, F, Math.max(e.cd, 12)); e.still = 26; }
  },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (e.still > 0) e.still--;
    if (d < 56 && dy < 40 && !(e.still > 0)) { play(e, F, 'run', 'flee'); return; }
    if (e.cd <= 0 && d < 200 && F.seen(e) && begin(e, F, 'flare', 'ranged')) return;
    clip(e, F, d > 110 && F.walk(e, F.st(e).speed || 0.55) ? 'walk' : 'idle');
  },
});
