// The Gel Cube, remade (painted by tools/art/foes/redo/slimes/gelcube.mjs). As it did, it slides along with what it has swallowed hung in it, rears back on itself and
// lurches over whoever is before it, and again if he is still there; from further off it stretches up and drops its whole weight, and a crest of it runs out along the
// floor both ways: leap that. After either it sags, and a blow goes in to the hilt. New:
//   thrust   the last man it ate draws his arm back in it, sword level; and out of the jelly comes the blade, at the height of his belt. Leap it, or be further off
//   guard    it sets hard, white as frost: one light blow rings on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const WAVE = set('gelcube', 'wave', 4), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const run = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 6, s.y)) s.dead = true; else s.y = f - 6; };
export default own('gelcube', {
  ring: 'clank', fell: 'groan', lands: 'squelch', wide: 24, guard: { odds: 0.26, r: 66 }, steady: (e) => /^(attack|again|leap|spent)$/.test(e.state),
  each(e) { e.liveCycle = true; e.harmless = /^(attack|again|gather|thrust|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a, 1); if (open(e)) return true; },
  attack(e, F) { const f = F.frame(e); if (f === 3) F.step(e, e.face * 2.4); else if (f === 4) F.step(e, e.face * 0.6); if (!F.done(e)) return; const d = F.dx(e) * e.face;
    if (!e.twice && Math.abs(d) < 66 && Math.abs(F.dy(e)) < 40) { e.twice = 1; F.face(e); play(e, F, 'attack', 'again'); return; } F.releaseToken(e); play(e, F, 'spent'); e.rest = e.twice ? 56 : 40; },
  again(e, F) { this.attack(e, F); },
  gather(e, F) { if (!F.done(e)) return; F.face(e); const T = 2.9 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.jump(e, 2.9, F.clamp(dx / T, -1.4, 1.4)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) {
    if (e.vy >= 0 && e.anim === 'leap') play(e, F, 'fall', 'leap'); if (!e.ground || e.anim !== 'fall') return;
    F.releaseToken(e); play(e, F, 'spent'); e.rest = 60; F.shake(5); F.sfx('slam'); for (const d of [-1, 1]) { F.spawnFx('dust', e.x + d * 18, e.y); F.shoot(e, { x: e.x + d * 18, y: e.y - 6, vx: d * 2.5, r: 6, life: 60, token: true, frames: WAVE, dur: 5, flip: d < 0, dmg: Math.round(F.st(e).atk * 0.6), think: run }); }
  },
  spent(e, F) { if (e.tm > e.rest) rest(e, F, F.irnd(50, 80)); },
  thrust(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 40; F.face(e);
    if (e.cd <= 0 && level) {
      if (e.ncd <= 0 && d > 26 && d < 62 && F.p.onGround && F.seen(e) && begin(e, F, 'thrust', 'melee', 170, F.irnd(480, 700))) return;
      if (d < 64) { if (begin(e, F, 'attack', 'melee', 220)) e.twice = 0; return; }
      if (d < 170 && F.seen(e) && begin(e, F, 'gather', 'melee', 220)) return;
    }
    clip(e, F, d > 34 && F.walk(e, 0.6) ? 'walk' : 'idle');
  },
});
