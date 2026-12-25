// The Living Tar, remade (painted by tools/art/foes/redo/slimes/tar.mjs): pitch, with somebody still in it. As it did, it hauls itself up as tall as he is
// and topples its whole length along the floor, flows on to where its head fell and does it again, till he is past it; and from further off it throws
// itself at him whole and is stuck to the flags a while. New:
//   swat    half of it stands up, one long arm goes back and back behind it, and round it comes at the height of his face. Down
//   guard   it draws everything in and sets hard: one light blow rings on the crust
import { own, play, rest, begin } from './_own.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('tar', {
  poise: 0.16, ring: 'knock', fell: 'groan', lands: 'squelch', wide: 22, guard: { odds: 0.3, r: 60 },
  each(e) { e.liveCycle = true; e.harmless = /^(rear|swat|gather|stuck)$/.test(e.state); },
  rear(e, F) {
    const f = F.frame(e); if (e.rolls && f === 2 && (e.hung = (e.hung || 0) + 1) < 7) e.at--;   // up again, it stands a moment longer
    if (f === 5 && !e.slam) { e.slam = 1; F.shake(3); for (const d of [22, 60]) F.spawnFx('dust', e.x + e.face * d, e.y); }
    if (!F.done(e)) return; const dx = F.dx(e); e.slam = e.hung = 0; e.rolls = (e.rolls || 0) + 1;
    for (let i = 0; i < 40; i++) if (F.step(e, e.face)) break;   // it has flowed along to where its head fell
    if (dx * e.face > 20 && Math.abs(dx) < 150 && Math.abs(F.dy(e)) < 40 && e.rolls < 2 + (e.hp < e.hpMax * 0.5 ? 1 : 0)) { play(e, F, 'rear'); return; }
    F.releaseToken(e); play(e, F, 'stuck'); e.fi = 0; F.sfx('squelch');
  },
  gather(e, F) { if (!F.done(e)) return; F.face(e); const T = 3.7 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.jump(e, 3.7, F.clamp(dx / T, -3.4, 3.4)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) { if (e.vy >= 0) play(e, F, 'drop', 'leap'); if (e.ground && e.anim === 'drop') { F.releaseToken(e); play(e, F, 'stuck'); F.shake(3); for (const d of [-16, 16]) F.spawnFx('dust', e.x + d, e.y); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  swat(e, F) { if (F.done(e)) rest(e, F, F.irnd(56, 86)); },
  shaken(e) { e.slam = e.hung = 0; },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 40; F.face(e);
    if (e.cd <= 0 && level) {
      if (e.ncd <= 0 && d < 58 && F.p.onGround && F.seen(e) && begin(e, F, 'swat', 'melee', 170, F.irnd(480, 700))) return;
      if (d < 84) { if (begin(e, F, 'rear', 'melee', 300)) e.rolls = e.hung = e.slam = 0; return; }
      if (d < 190 && F.seen(e) && begin(e, F, 'gather', 'melee', 200)) return;
    }
    clip(e, F, d > 36 && F.walk(e, 0.6) ? 'walk' : 'idle');
  },
});
