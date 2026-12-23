// The Ink Blot, remade (painted by tools/art/foes/redo/small/inkblot.mjs). As it did, it rears up and flings a fan of three gobs, and hops
// off if he comes too near. New:
//   sink    it goes down flat into its own puddle, and the puddle runs along the floor to him, stops, and boils; then it goes up in a
//           spout. While it is a stain nothing can strike it: step off it before it stands up. It is slow to gather itself after
//   guard   it parts down the middle and lets the blade go through
import { own, play, rest, begin, set, puff } from './_own.js';
const GOB = set('inkblot', 'gob', 8), SPLAT = set('inkblot', 'splat', 4);
const dir8 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 4) % 8) + 8) % 8;
function steer(s) { s.frames = [GOB[dir8(s.vx, s.vy)]]; }
export default own('inkblot', {
  ring: 'squelch', fell: 'squelch', guard: { odds: 0.32, r: 66 },
  each(e) { const low = /^(slide|boil)$/.test(e.state); e.untargetable = low; e.harmless = low || /^(sink|spout)$/.test(e.state); },   // (the spout strikes once, by itself; what is left of it hurts nobody)
  ev(e, F, v, x, y) {
    if (v !== 'fling') return; F.sfx('squelch'); const p = F.p, g = 0.15;
    for (let i = 0; i < 3; i++) { const dx = p.x - x, dy = p.y - 24 - y, sp = 2.2 + i * 0.7, t = Math.max(12, Math.abs(dx) / sp), vx = (dx / t) * (0.75 + i * 0.25), vy = dy / t - (g * t) / 2; F.shoot(e, { x, y, vx, vy, g, frames: [GOB[dir8(vx, vy)]], dur: 4, r: 4, life: 140, think: steer, onEnd: (s, F2) => { if (s.from && !s.from.dead) puff(s.from, F2, SPLAT, s.x, s.y + 2, { dur: 4 }); } }); }
  },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 130)); },
  sink(e, F) { if (F.done(e)) { play(e, F, 'slide'); e.tox = F.p.x; } },
  slide(e, F) { if (e.tm < 60) e.tox = F.p.x; const d = e.tox - e.x; e.face = Math.sign(d) || e.face; if (Math.abs(d) < 5 || e.tm > 110 || F.step(e, Math.sign(d) * Math.min(2, Math.abs(d)))) { play(e, F, 'boil'); F.rune(e.x, e.y, 30, { w: 20 }); } else if (e.tm % 14 === 0) F.sfx('squelch'); },
  boil(e, F) { if (F.done(e)) { play(e, F, 'spout'); F.shake(2); } },
  spout(e, F) { if (F.done(e)) rest(e, F, F.irnd(90, 130)); },
  hop(e, F) { if (e.ground && e.tm > 4) rest(e, F); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e);
    if (d < 36 && e.ground && Math.abs(F.dy(e)) < 30 && e.cd < 40 && !(e.hopT > e.t)) { e.hopT = e.t + 90; F.jump(e, 3.2, -e.face * 2.2); play(e, F, 'hop'); F.sfx('jump'); return; }
    if (d > 120 && F.walk(e, 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && e.ground && d < 150 && Math.abs(F.dy(e)) < 14 && F.p.onGround && begin(e, F, 'sink', 'melee', 220, F.irnd(620, 840))) return;
    if (d < 200) begin(e, F, 'attack', 'ranged');
  },
});
