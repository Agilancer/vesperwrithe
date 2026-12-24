// The Chattering Skull, remade (painted by tools/art/foes/redo/heads/chatterskull.mjs). It fights as it did: it hops along on its jaw,
// rocks back gaping, marks the floor where it means to come down, and springs; a second pounce follows the first. New:
//   whirl   jaw shut, it spins up on the spot like a top, faster and faster, then skims along the floor at him. Jump it, or let it run
//           out: afterwards it reels, dizzy, for as long again
//   guard   it bows its bald crown at him, jaw clenched: one light blow glances off the dome
import { own, play, rest, begin } from './_own.js';
const NIP = [-2, -18, 14, 18];
const clear = (e, F, x) => x > 16 && x < F.G.rw - 16 && !F.wallAt(x, e.y, 6, 14, 4), near = (e, F, r, up) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < up;
function pounce(e, F) {
  F.face(e); const d = F.clamp(F.dx(e) - e.face * 16, -87, 87), s = Math.sign(d) || e.face; let x = e.x; const to = e.x + (Math.abs(d) < 20 ? e.face * 20 : d);
  while (Math.abs(to - x) > 4 && clear(e, F, x + s * 4)) x += s * 4; e.tox = x;   // short of any wall on the way
  const f = F.floorAt(e.tox, e.y - 30, e.y + 30); F.rune(e.tox, f ?? e.y, 30, { w: 14 }); e.jumped = false; play(e, F, 'leap');
}
export default own('chatterskull', {
  guard: { odds: 0.3, r: 64 },
  leap(e, F) {
    const i = F.frame(e); if (i === 2 && e.tm < 21) { e.at--; return; } if (i === 3 && !e.jumped && !e.ground) e.at--;   // still coming down from a hop: it springs once it is down
    else if (i === 3 && !e.jumped) { e.jumped = true; F.jump(e, 3.6, F.clamp((e.tox - e.x) / 29, -3, 3)); F.sfx('jump'); }
    if (e.jumped && !e.ground && !e.bit && F.strike(e, NIP)) e.bit = true;
    if (F.done(e) && e.ground) {
      F.spawnFx('dust', e.x, e.y); F.sfx('tick'); const bit = e.bit; e.bit = false;
      if (!e.chain && !bit && F.rnd() < 0.6 && near(e, F, 110, 40) && F.claimToken(e, 1, 90, 'melee')) { e.chain = 1; pounce(e, F); return; }
      e.chain = 0; rest(e, F, F.irnd(100, 150)); e.away = F.irnd(26, 40);
    }
  },
  whirl(e, F) { const i = F.frame(e); if (i > 3 && i < 8 && F.G.tick % 7 === 0) F.spawnFx('dust', e.x + (F.G.tick & 1 ? 7 : -7), e.y); if (i >= 8 && i < 24) { if (F.G.tick % 6 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y); if (e.bump) { e.bump = 0; e.face = -e.face; F.sfx('knock'); } } if (F.done(e)) { rest(e, F, F.irnd(60, 90)); e.away = 30; } },
  free(e, F) {
    e.bit = e.jumped = false; F.face(e);
    if (e.cd <= 0 && e.ground && e.ncd <= 0 && near(e, F, 96, 14) && Math.abs(F.dx(e)) > 34) { e.bump = 0; if (begin(e, F, 'whirl', 'melee', 200, F.irnd(620, 840))) return; }
    if (e.cd <= 0 && e.ground && near(e, F, 80, 30)) { if (F.claimToken(e, 1, 90, 'melee')) { e.chain = 0; pounce(e, F); return; } e.cd = F.irnd(14, 26); e.away = 12; }
    if (e.anim !== 'walk') { F.anim(e, 'walk', true); e.state = 'walk'; }
    if (e.cd > 0 && Math.abs(F.dx(e)) < 38 && !(e.away > 0)) e.away = F.irnd(24, 36);
    if (e.away > 0) { e.away--; e.face = -(Math.sign(F.dx(e)) || e.face); }   // a skip or two back off him between pounces
    const edge = e.x < 18 ? 1 : e.x > F.G.rw - 18 ? -1 : 0; if (edge) { e.face = edge; e.away = 0; }   // pressed to the room's end: out again
    else if (!clear(e, F, e.x + e.face * 22)) {
      const lip = !(e.away > 0) && Math.sign(F.dx(e)) === e.face && F.dy(e) < -6 && !F.wallAt(e.x + e.face * 22, e.y - 34, 6, 14, 4);   // a lip up to two tiles, toward him: a big spring up onto it
      if (lip) { if (e.ground && !e.hopped) { e.hopped = true; F.jump(e, 4.6, e.face * 1.1); F.sfx('tick'); } return; }
      if (e.away > 0) e.away = 0; F.face(e); if (!clear(e, F, e.x + e.face * 22)) e.face = -e.face;
    }
    const i = F.frame(e); if (i === 5) e.hopped = false; if (e.ground && i === 1 && !e.hopped) { e.hopped = true; F.jump(e, 2.2, e.face * 1.3); F.sfx('tick'); }
  },
  shaken(e) { e.chain = 0; e.bit = false; },
});
