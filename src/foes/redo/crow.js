// The Carrion Crow, remade (painted by tools/art/foes/redo/bats/crow.mjs). As it did, it struts and pecks about him, takes wing, and stoops
// at his face beak first; then it is on its feet again. A way its feet cannot take it goes on the wing. New:
//   shed    on the ground it leans back with both wings spread behind it, quivering, and claps them at him: three quills in a fan, rising
//           off the floor at his chest and head. Crouch under them, strike them down, or be in close to it
//   guard   one wing drawn across it like a cloak: one light blow is lost in the feathers
import { own, play, rest, begin, set, sgn } from './_own.js';
const QUILL = set('crow', 'quill', 16), dir16 = (vx, vy) => ((Math.round((Math.atan2(vy, vx) / Math.PI) * 8) % 16) + 16) % 16;
const up = (e, F, tm = 0) => { F.releaseToken(e); e.hang = true; play(e, F, 'fly'); e.tm = tm; };
const down = (e, F) => { e.hang = false; e.ground = true; e.vx = e.vy = 0; e.blk = 0; F.releaseToken(e); play(e, F, 'land'); };
export default own('crow', {
  ring: 'swing', fell: 'swing', guard: { odds: 0.35, r: 56, cd: [200, 300] },
  may: (e) => !e.hang,
  each(e, F) { e.harmless = e.state === 'shed'; if (e.hang && e.state === 'idle') up(e, F, 10); },
  ev(e, F, v, x, y) {
    if (v !== 'shed') return; const p = F.p, a = Math.atan2(p.y - 58 - y, Math.max(40, Math.abs(p.x - x)) * e.face);
    for (const d of [-0.13, 0, 0.13]) { const vx = Math.cos(a + d) * 2.7, vy = Math.sin(a + d) * 2.7; F.shoot(e, { x, y, vx, vy, frames: [QUILL[dir16(vx, vy)]], dur: 9, r: 3, life: 90, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); }
  },
  shed(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  lift(e, F) { if (F.frame(e) >= 1 && !e.hang) { e.hang = true; e.ground = false; e.vy = -2.2; e.vx = -e.face * 0.6; } if (e.hang) F.move(e); if (F.done(e) || e.tm > 40) up(e, F); },
  fly(e, F) { const p = F.p, s = sgn(e.x - p.x); F.fly(e, p.x + s * 50, p.y - 66, 0.12, 1.8); F.face(e); if (e.tm > 40) { if (F.claimToken(e, 1, 90)) { F.face(e); play(e, F, 'attack'); } else e.tm = 20; } },
  attack(e, F) {
    e.vx *= 0.85; e.vy *= 0.85; F.move(e); F.face(e); if (!F.done(e)) return;
    const a = Math.atan2(F.p.y - 44 - (e.y - 10), F.p.x - e.x); e.vx = Math.cos(a) * 3.3; e.vy = Math.max(0.6, Math.sin(a) * 3.3); play(e, F, 'dive'); F.sfx('dash');
  },
  dive(e, F) {
    const x0 = e.x, y0 = e.y; F.move(e); const f = F.floorAt(e.x, e.y - 3, e.y + Math.max(0, e.vy) + 2);
    if (f !== null) { e.y = f; e.cd = F.irnd(80, 140); down(e, F); } else if (e.tm > 60 || (Math.abs(e.x - x0) + Math.abs(e.y - y0) < 0.3 && e.tm > 4)) { e.vx = e.vy = 0; up(e, F, 10); }   // a wall took the stoop: back on the wing
  },
  land(e, F) { if (F.done(e)) rest(e, F); },
  hurtAir(e, F) { e.vx *= 0.92; e.vy = e.vy * 0.92 + 0.02; F.move(e); if (F.done(e)) up(e, F, 0); },
  hit(e, dmg, a, F) { if (!e.hang || e.hp - dmg <= 0) return undefined; F.releaseToken(e); e.tg = null; play(e, F, 'hurtAir'); e.vx = sgn(e.x - F.p.x) * 1.6; e.vy = -0.8; return true; },
  die(e) { e.hang = false; },
  free(e, F) {
    const p = F.p, dx = p.x - e.x, d = Math.abs(dx), high = F.dy(e) < -40; if (!e.ground) { if (e.anim !== 'fall') F.anim(e, 'fall'); return; }
    if (e.cd <= 0 && e.ncd <= 0 && d > 54 && d < 150 && Math.abs(F.dy(e)) < 30 && F.seen(e) && begin(e, F, 'shed', 'ranged', 150, F.irnd(420, 600))) return;
    if (d > 70) { F.face(e); if (e.anim !== 'walk') F.anim(e, 'walk'); if (e.at % 16 < 8) e.blk = F.navStep(e, e.face * 0.9) > 0 ? (e.blk || 0) + 1 : 0; }
    else {   // near him it struts to and fro and pecks while it waits to take wing
      if (e.tm % 36 === 0) e.face = Math.random() < 0.6 ? -sgn(dx) : sgn(dx);
      if (e.tm % 36 < 20) { if (e.anim !== 'walk') F.anim(e, 'walk'); if (F.step(e, e.face * 0.5) > 0) e.face = -e.face; } else if (e.anim !== 'idle') F.anim(e, 'idle');
    }
    if (e.blk > 3 || (high && e.tm > 30) || (e.cd <= 0 && d < 120)) { e.blk = 0; F.face(e); play(e, F, 'takeoff', 'lift'); }
  },
});
