// The Pit Gargoyle, remade (painted by tools/art/foes/redo/demons/pitgargoyle.mjs). As it did, it sits among the stone things till he comes near; then its eyes
// come on and it beats up into the air and stoops on a place it has marked, and goes into the floor up to the wrists: hit it while it tugs. After three
// of those it settles and is stone again, and as stone only a heavy blow tells. New:
//   spout   what it did all its life on the gutter: its throat glows up from the chest, it leans out, and lead runs from its mouth in five gouts, the nearest
//           falling first. Be under it, or gone from before it
//   guard   both wings shut before it: one light blow rings on the stone
import { own, play, rest, begin, set, slow, puff } from './_own.js';
const GOUT = set('pitgargoyle', 'gout', 2), SPAT = set('pitgargoyle', 'spat', 4), CHIPS = ['#3c3846', '#5a5664', '#7e7a86'], REACH = [20, 45, 70, 95, 120];
const stone = (e) => /^(perch|wake|land)$/.test(e.state), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); }, under = (e, F, x) => F.floorAt(x, e.y - 4, e.y + 220), his = (e, F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 100) ?? under(e, F, x) ?? F.p.y;
export default own('pitgargoyle', {
  poise: 0.18, ring: 'clang', fell: 'groan', lands: 'slam', wide: 18, guard: { odds: 0.3, r: 64 }, low: (e) => stone(e) || e.state === 'crash',
  init(e, F) { e.dives = 0; e.harmless = true; play(e, F, 'perch'); },
  each(e) { e.liveCycle = true; e.harmless = stone(e) || /^(crash|spout|swoop)$/.test(e.state); },
  hit(e, dmg, a, F) {
    if (!stone(e)) return undefined; const hard = a.cls === 'heavy' || a.cls === 'crush' || /crush|mace/.test(a.kind || '');
    if (!hard) { F.sfx('clang'); return false; } if (e.hp > dmg && e.state === 'perch') { F.face(e); play(e, F, 'wake'); } return true;
  },
  perch(e, F) { e.vx = e.vy = 0; if (e.tm > 50 && Math.abs(F.dx(e)) < 190 && Math.abs(F.dy(e)) < 120 && !F.p.dead && F.seen(e)) { F.face(e); play(e, F, 'wake'); F.debris(e.x, e.y - 20, 6, CHIPS); } },
  wake(e, F) { if (F.done(e)) { rest(e, F, 50); e.vy = -1.6; e.dives = 0; } },
  aim(e, F) { slow(e, F, 0.7); F.move(e); if (F.done(e)) { play(e, F, 'swoop'); F.sfx('dash'); F.trail(e, 24); } },
  swoop(e, F) {
    const dx = e.tx - e.x, dy = e.ty - e.y, r = Math.hypot(dx, dy) || 1; e.vx = (dx / r) * 3.6; e.vy = (dy / r) * 3.6; if (Math.abs(dx) > 4) e.face = Math.sign(dx); F.move(e);
    if (e.y < e.ty - 3 && e.tm <= 60 && !F.solid(e.x, e.y + 3)) return;
    const f = F.floorAt(e.x, e.y - 8, e.y + 24); e.dives++; e.vx = e.vy = 0; F.releaseToken(e); F.shake(3); F.sfx('thud'); for (const d of [-10, 10]) F.spawnFx('dust', e.x + d, f ?? e.y);
    if (f !== null) { e.y = f; F.debris(e.x + e.face * 14, f - 2, 5, CHIPS); play(e, F, 'crash'); } else { rest(e, F, 44); e.vy = -2; }
  },
  crash(e, F) { e.vx = e.vy = 0; if (e.tm % 16 === 8) F.sfx('grind'); if (e.tm > 50) { rest(e, F, 44); e.vy = -2; } },
  spout(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  land(e, F) { e.vx = e.vy = 0; if (F.done(e)) { e.dives = 0; play(e, F, 'perch'); } },
  ev(e, F, v, x, y) {
    const g = 0.18; REACH.forEach((d, i) => { const tx = e.x + e.face * d, f = his(e, F, tx), T = 20 + i * 6; F.shoot(e, { x, y, vx: (tx - x) / T, vy: (f - 5 - y) / T - (g * T) / 2, g, r: 5, life: 90, token: true, frames: GOUT, dur: 4, dmg: Math.round(F.st(e).atk * 0.8), onEnd: (s) => { F.sfx('squelch'); puff(e, F, SPAT, s.x, s.y + 5, { dur: 6 }); } }); });
  },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)); F.face(e);
    if (e.dives >= 3 && e.cd <= 20) {   // down to the floor under it, and still again
      const f = under(e, F, e.x); if (f === null) { e.dives = 0; return; }
      e.vx *= 0.8; e.vy = F.clamp((f - e.y) * 0.12, 0.4, 1.8); e.y = Math.min(f, e.y + e.vy); clip(e, F, 'idle'); if (f - e.y < 2) { e.y = f; e.vy = 0; play(e, F, 'land'); } return;
    }
    F.fly(e, p.x - e.face * 70, p.y - 90 + Math.sin(e.t * 0.05) * 4, 0.07, 1.5); clip(e, F, Math.abs(e.vx) > 0.6 ? 'walk' : 'idle');
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 40 && d < 116 && p.y - e.y > 40 && p.y - e.y < 130 && begin(e, F, 'spout', 'ranged', 200, F.irnd(480, 700))) { for (const q of REACH) F.rune(e.x + e.face * q, his(e, F, e.x + e.face * q), 50, { w: 10 }); return; }
    if (d < 120 && begin(e, F, 'aim', 'melee', 200)) { e.tx = p.x + F.clamp((p.vx || 0) * 12, -30, 30); e.ty = p.y - 6; F.rune(e.tx, F.floorAt(e.tx, p.y - 20, p.y + 60) ?? p.y, 44, { w: 26 }); }
  },
});
