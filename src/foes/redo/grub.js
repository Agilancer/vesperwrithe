// The Carrion Grub, remade (painted by tools/art/foes/redo/insects/grub.mjs). As it did, it inches after him spitting bile, and given time
// it spins itself a cocoon that a blowfly comes out of. New:
//   curl    it takes its tail in its jaws and rocks back, a hoop; then it rolls at him along the floor to a wall, a drop or its own
//           giddiness. Jump it, or strike it as it comes; it ends on its back, pawing
//   guard   head tucked under, only the thick rolls of its back to him: one light blow sinks in and is lost
import { own, play, rest, begin, set, puff, sgn } from './_own.js';
const GOB = set('grub', 'gob', 8), SHELL = ['#4a4658', '#8a8698', '#c6c2cc'], SPUN = /^(spin|cocoon|hatch)$/;
const dir8 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 4) % 8) + 8) % 8, steer = (s) => { s.frames = [GOB[dir8(s.vx, s.vy)]]; };
export default own('grub', {
  ring: 'squelch', fell: 'squelch', guard: { odds: 0.28, r: 56 },
  init(e, F) { e.life = F.irnd(480, 760); },
  each(e) { e.straight = e.state === 'roll'; e.harmless = SPUN.test(e.state) || e.state === 'sprawl' || e.state === 'roll'; },   // (the roll strikes once, by itself)
  ev(e, F, v, x, y) {
    if (v !== 'spit') return; const p = F.p, g = 0.18, dx = p.x - x, dy = p.y - 26 - y, t = Math.max(14, Math.abs(dx) / 2.4), vx = dx / t, vy = F.clamp(dy / t - (g * t) / 2, -6, 2);
    F.shoot(e, { x, y, vx, vy, g, frames: [GOB[dir8(vx, vy)]], dur: 4, r: 4, life: 120, parry: true, think: steer, onEnd: (s, F2) => { F2.debris(s.x, s.y, 4, ['#6c7a2c', '#a2ac4a', '#d2d47c']); F2.sfx('squelch'); } });
  },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 120)); },
  curl(e, F) { if (F.done(e)) { play(e, F, 'roll'); e.run = 0; F.sfx('dash'); } },
  roll(e, F) {
    e.run += 2.7; if (F.G.tick % 8 === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
    if (F.step(e, e.face * 2.7)) { F.sfx('thud'); e.kb = -e.face * 1.6; play(e, F, 'sprawl'); } else if (e.run > 190) play(e, F, 'sprawl');
  },
  sprawl(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  spin(e, F) { if (F.done(e)) { play(e, F, 'cocoon'); e.spun = 0; } },
  cocoon(e, F) { if (e.anim !== 'cocoon' && F.done(e)) F.anim(e, 'cocoon'); if (++e.spun > 200) play(e, F, 'hatch'); },
  hatch(e, F) {
    if (!F.done(e)) return; const f = F.spawn('blowfly', e.x, e.y - 8, { lv: e.lv }); if (f) f.vy = -1.5; F.sfx('squelch'); F.debris(e.x, e.y - 10, 6, SHELL);
    if (e.zone) e.zone.alive--; e.zone = null; F.gone(e);
  },
  hit(e, dmg, a, F) { if (!SPUN.test(e.state) || e.hp - dmg <= 0) return undefined; e.spun = e.state === 'cocoon' ? e.spun : 0; play(e, F, 'hurtC', 'cocoon'); return true; },
  shell(e, F) { if (!SPUN.test(e.state)) return false; F.debris(e.x, e.y - 10, 8, SHELL); F.sfx('squelch'); return true; },   // killed in its case: there is only the case
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e); if (!e.ground) return;
    if (e.t > e.life) { play(e, F, 'spin'); return; }
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d > 26 && d < 140 && Math.abs(F.dy(e)) < 14 && F.p.onGround && begin(e, F, 'curl', 'melee', 170, F.irnd(460, 640))) return;
      if (d < 150 && begin(e, F, 'attack', 'ranged')) return;
    }
    if (d > 36 && F.walk(e, 0.3)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
