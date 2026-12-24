// The Frost Moth, remade (painted by tools/art/foes/redo/frost/frostmoth.mjs). As it did, it blunders about over him in loops and beats a stinging
// cloud of rime down off its wings; and when that is on the air it goes up over a place it has marked, folds, and comes down through it, and
// flutters there. New:
//   stare   it stops dead in the air and turns its wings flat on to him: the two painted eyes open, and look, one after the other. What they look
//           with can be knocked away, or stepped out of
//   guard   its wings shut about it like a dead leaf: one light blow slides off the rime
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const DUST = set('frostmoth', 'dust', 6), MOTE = set('frostmoth', 'mote', 4);
export default own('frostmoth', {
  ring: 'swing', fell: 'squeal', lands: 'step', wide: 15, guard: { odds: 0.3, r: 58 },
  init(e, F) { e.cd = F.irnd(6, 20); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'spent'; },
  ev(e, F, v, x, y) {
    if (v === 'dust') { F.shoot(e, { x, y, vx: e.face * 0.8, vy: 0.5, ghost: true, pierce: true, r: 9, life: 36, dmg: Math.ceil(F.st(e).atk * 0.6), frames: DUST, dur: 6 }); F.sfx('dash'); return; }
    const p = F.p, l = Math.hypot(p.x - x, p.y - 26 - y) || 1; F.shoot(e, { x, y, vx: ((p.x - x) / l) * 2.5, vy: ((p.y - 26 - y) / l) * 2.5, r: 4, parry: true, life: 150, frames: MOTE, dur: 4, flip: p.x < x });
  },
  attack(e, F) { slow(e, F, 0.9); F.move(e); if (F.done(e)) rest(e, F, 100); },
  fold(e, F) { e.vx *= 0.8; e.vy = -0.7; F.move(e); if (F.done(e)) { const d = Math.hypot(e.tx - e.x, e.ty - e.y) || 1; e.ux = ((e.tx - e.x) / d) * 4.4; e.uy = ((e.ty - e.y) / d) * 4.4; if (Math.abs(e.ux) > 0.3) e.face = Math.sign(e.ux); play(e, F, 'stoop'); F.sfx('dash'); F.trail(e, 24); } },
  stoop(e, F) { e.vx = e.ux; e.vy = e.y > e.ty - 4 ? 0 : e.uy; F.move(e); if (e.tm > 40 || F.solid(e.x, e.y + 4) || F.solid(e.x + Math.sign(e.vx) * 12, e.y - 12) || (e.y > e.ty - 10 && (Math.abs(e.x - e.tx) > 60 || Math.abs(e.ux) < 0.6))) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { e.vx *= 0.85; e.vy = Math.sin(e.tm * 0.3) * 0.4; F.move(e); if (e.tm > 46) rest(e, F, 60); },
  // off to one side of him just over the height of his head, before it turns its wings
  still(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 92, p.y - 76, 0.12, 2.2); F.face(e); if (e.tm > 12 && Math.abs(Math.abs(e.x - p.x) - 92) < 16 && Math.abs(e.y - p.y + 76) < 14) { slow(e, F, 0); play(e, F, 'stare'); } else if (e.tm > 100) rest(e, F, 30); },
  stare(e, F) { slow(e, F, 0.8); e.vy += Math.sin(e.tm * 0.12) * 0.04; F.move(e); if (F.frame(e) < 4) F.face(e); if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  free(e, F) {
    const p = F.p, a = e.t * 0.035; F.face(e); F.fly(e, p.x + Math.sin(a) * 60, p.y - 56 + Math.sin(a * 2) * 18, 0.1, 1.7); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.ncd <= 0 && begin(e, F, 'walk', 'ranged', 260, F.irnd(460, 700))) { e.state = 'still'; return; }
    if (d >= 70) return;
    if (e.n && p.y - e.y > 30) { if (begin(e, F, 'fold')) { e.n = 0; e.tx = p.x; e.ty = p.y - 16; F.rune(p.x, F.floorAt(p.x, p.y - 20, p.y + 60) ?? p.y, 36, { w: 22 }); } return; }
    if (begin(e, F, 'attack', 'ranged')) e.n = 1;
  },
});
