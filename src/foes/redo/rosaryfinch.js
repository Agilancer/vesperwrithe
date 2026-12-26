// The Rosary Finch, remade (painted by tools/art/foes/redo/portent1/rosaryfinch.mjs). As it did, it goes to and fro before him and sings three notes at him, spread; the third time one, sent where he is
// running. New:
//   decade   it holds its beads up before it and tells them over; and seven of them hang in the air round the place where he stands, and light, and shut on it. Walk out from under them, or break one with a
//            blow; and if it is struck itself, they fall. It is out of breath after
//   dive     as it did between songs: it stops over him, wings up; and drops on him feet first, beads and all, and sits there a moment
//   guard    all its feathers on end and its rosary round it, a ball: one light blow goes into the down
import { portent, play, rest, begin, set, slow, floorBy } from './_portents.js';
const BEAD = set('rosaryfinch', 'bead', 4), R = 54, SHUT = 13;
export default portent('rosaryfinch', { frames: 'note', n: 2, spread: [-0.18, 0, 0.18], trick: 'lead', speed: 2.2, sound: 'ting' }, {
  ring: 'slip', fell: 'caw', lands: 'thud', wide: 14,
  start(e, F, d, dy) { const p = F.p, f = floorBy(F, p.x); if (!p.onGround || d > 190 || Math.abs(dy) > 120 || f === null || !begin(e, F, 'decade', 'melee', 220, F.irnd(420, 620))) return false; e.told = 0; e.seam = p.x; e.spot = f - 24; return true; },
  decade(e, F) { e.seam ??= F.p.x; e.spot ??= (floorBy(F, F.p.x) ?? F.p.y) - 24;
    slow(e, F);
    if (e.tm === 6 && !e.told) {
      e.told = 1; F.rune(e.seam, e.spot + 24, 58, { w: 34 }); const dmg = F.st(e).atk;
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.06 + (i / 6) * 0.88), x = e.seam + Math.cos(a) * R, y = e.spot + Math.sin(a) * R * 0.94;
        F.shoot(e, { x, y, r: -99, dmg: 0, ghost: true, token: true, frames: [BEAD[0], BEAD[1]], dur: 9, life: 90, i, think: (s) => {
          if (s.lit) { if (--s.lit <= 0) s.dead = true; return; } if (s.vy > 0) { if (F.solid(s.x, s.y + 3)) s.dead = true; return; }
          if (e.dead || e.dying || e.state !== 'decade') { s.vy = 1; s.g = 0.22; return; }   // broken off: they drop
          if (e.told === 2) { s.lit = SHUT; s.r = 4; s.dmg = dmg; s.parry = true; s.frames = [BEAD[2], BEAD[3]]; s.dur = 3; s.t = 0; s.vx = (e.seam - s.x) / SHUT; s.vy = (e.spot - s.y) / SHUT; } } }); }
    }
    if (F.done(e)) play(e, F, 'spent');
  },
  ev(e, F, v) { if (v === 'shut') { e.told = 2; F.sfx('ting'); } },
  spent(e, F) { const f = floorBy(F, e.x) ?? F.p.y; e.vx *= 0.9; e.vy = F.clamp((f - 12 - e.y) * 0.04, -0.8, 1.4); F.move(e); if (e.tm > 72) rest(e, F, F.irnd(50, 90)); },
}, { turns: { air: ['swoop'] } });
