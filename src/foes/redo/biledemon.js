// The Bile Demon, remade (painted by tools/art/foes/redo/demons/biledemon.mjs). As it did, its belly heaves, its head goes back, and it brings up its bile in four
// lumps, that walk away from him and the next time toward him; then the belly hangs empty. Close to, it shoves him off with it. New:
//   flop     up it goes on its toes, belly over him, arms out; and comes down flat on it, and what it has swallowed runs out both ways along the floor. Leap that; it
//            lies there a while
//   guard    its forearms crossed before the belly: one light blow is lost in the fat of them
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BILE = set('biledemon', 'bile', 3), WASH = set('biledemon', 'wash', 4), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const run = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 6, s.y)) s.dead = true; else s.y = f - 6; };
export default own('biledemon', {
  poise: 0.16, ring: 'knock', fell: 'groan', lands: 'squelch', wide: 20, guard: { odds: 0.26, r: 60 },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|spent|flop)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'bile') { const j = F.clamp(F.frame(e) - 3, 0, 3), n = e.near ? 3 - j : j; F.shoot(e, { x, y, vx: e.face * (1.6 + n * 0.45), vy: -2.6 + n * 0.3, g: 0.12, r: 5, life: 120, frames: BILE, dur: 4, dmg: Math.ceil(F.st(e).atk * 0.7) }); }
    else if (v === 'wash') { F.shake(4); for (const d of [-1, 1]) { F.spawnFx('dust', x + d * 22, e.y); F.shoot(e, { x: x + d * 20, y: e.y - 6, vx: d * 2.3, r: 6, life: 54, token: true, frames: WASH, dur: 5, flip: d < 0, dmg: Math.ceil(F.st(e).atk * 0.6), think: run }); } }
  },
  attack(e, F) { if (!F.done(e)) return; e.near = !e.near; F.releaseToken(e); play(e, F, 'spent'); },
  spent(e, F) { if (e.tm > 54) rest(e, F, 80); },
  bump(e, F) { if (F.done(e)) rest(e, F, 60); },
  flop(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d < 74 && dy < 16 && F.p.onGround && F.seen(e) && begin(e, F, 'flop', 'melee', 200, F.irnd(460, 680))) return;
      if (d < 40 && dy < 30) { begin(e, F, 'bump'); return; }
      if (d < 170 && F.seen(e)) { begin(e, F, 'attack', 'ranged', 200); return; }
    }
    clip(e, F, d > 40 && F.walk(e, F.st(e).speed || 0.4) ? 'walk' : 'idle');
  },
});
