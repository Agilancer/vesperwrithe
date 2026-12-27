// The Iron Ward Halberdier, remade (painted by tools/art/foes/redo/soldiery/ironhalberd.mjs). A big man with a war hammer as long as he is.
//   reap    laid out level behind him, and round. attack: from over his shoulder, held; and down. rising: its head dragged up off the
//           flags. impale: the spike, from the cheek. check: the haft, in the face of whoever is under it
// and two things of his own:
//   putt    he takes an iron shot off his belt, sets it down before his toe, looks along the flags at you, and drives it at your
//           shins. Jump it, or strike it aside; it runs on to the wall
//   guard   that one great shoulder put before him. A light blow or two glance off it, and then he is open
import { soldier, play, set, whole, swungAt, dmgOf } from './_soldiery.js';
const SHOT = set('ironhalberd', 'shot', 8);
// along the floor, over a lip no higher than itself; it stops at a wall and drops off an edge
function roll(s, F) { const d = Math.sign(s.vx), f = F.floorAt(s.x + d * 3, s.y - 3, s.y + 14); if (f === null) s.vy = Math.min(5, (s.vy || 0) + 0.3); else { s.vy = 0; s.y = f - 5; } if (F.solid(s.x + d * 8, s.y - 2)) { F.sfx('clang'); F.spawnFx('spark', s.x + d * 5, s.y); s.life = 0; } else if (s.t % 10 === 0 && f !== null) F.spawnFx('dust', s.x - d * 6, f); }
export default soldier('ironhalberd', {
  poise: 0.25, heavy: true, cd: [68, 98], forms: ['reap', 'attack', 'rising', 'impale'], ownCd: [280, 440], guard: [44, 60], gcd: [220, 340], dmg: { check: 0.8, putt: 0.8 },
  raise: (e, F) => swungAt(e, F, 0.45, 92),
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 9); },
  first(e, F, adx) { if (e.ncd > 0 || e.cd > 0 || adx < 58 || adx > 170 || !F.p.onGround || Math.abs(F.dy(e)) > 6 || !F.seen(e, -10)) return false; F.face(e); if (!whole(e, F, adx) || !play(e, F, 'putt')) return false; e.ncd = F.irnd(280, 440); e.cd = F.irnd(68, 98); return true; },
  ev(e, F, v, x, y) {
    if (v === 'ball') { if (F.seen(e, 20)) F.sfx('thud'); return true; } if (v === 'fell') { if (F.seen(e, 20)) { F.shake(3); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; }
    if (v !== 'putt') return false; const f = F.floorAt(x, e.y - 12, e.y + 6) ?? e.y; F.shoot(e, { x, y: f - 5, vx: e.face * 3.6, vy: 0, r: 4, parry: true, life: 130, frames: SHOT, dur: 2, flip: e.face < 0, think: roll, dmg: dmgOf(e, F, 0.8) }); F.sfx('clang'); return true;
  },
});
