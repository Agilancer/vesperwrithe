// The Duellist Duke, remade (painted by tools/art/foes/redo/lords/duellistduke.mjs). He has the first of everything, and the last word.
//   impale  the long lunge: the point drawn back to his ear and on you all the while. attack: a wrist cut from over his crown.
//           rising: from the floor. check: the dagger, for whoever comes in under all that
//   parry   a light blow at him as he stands is turned on the forte more often than not; and his own is on its way back (riposte)
// and two things of his own:
//   crown   he puts his point up through his own crown and tosses it at the vault; and before it is down again he has been, a pace
//           farther than he ever lunges, and is back under it. Step off, or jump it, while it is in the air
//   guard   a salute: one leg out before him, his crown bent, and his blade straight up before his face. What is swung at him lightly meets the flat of it
import { soldier, play, whole, swungAt, force, FREE } from './_soldiery.js';
export default soldier('duellistduke', {
  poise: 0.3, cd: [35, 60], forms: ['impale', 'attack', 'rising'], ownCd: [300, 460], guard: [40, 54], gcd: [240, 360], dmg: { check: 0.8, riposte: 0.9 },
  raise: (e, F) => swungAt(e, F, 0.35, 84),
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 9); },
  first(e, F, adx) { if (e.ncd > 0 || e.cd > 0 || adx < 34 || adx > 84 || !F.p.onGround || Math.abs(F.dy(e)) > 6 || !F.seen(e, -10)) return false; F.face(e); if (!whole(e, F, 34) || !play(e, F, 'crown')) return false; e.ncd = F.irnd(300, 460); e.cd = F.irnd(40, 64); return true; },
  shield(e, F) { if (!(FREE[e.state] || e.state === 'parry') || e.cd2 > 0 || Math.random() > 0.65) return false; F.face(e); force(e, F, 'parry'); e.cd2 = 36; e.kb = -e.face * 0.8; F.sfx('clank'); return true; },
  parry(e, F) { if (F.done(e)) { F.face(e); force(e, F, 'riposte'); } },
  ev(e, F, v, x, y) { if (v === 'toss') { if (F.seen(e, 20)) { F.sfx('clank'); F.spawnFx('spark', x, y); } return true; } if (v === 'home') { if (F.seen(e, 20)) { F.sfx('dash'); F.trail(e, 8); } return true; } if (v === 'crowned') { if (F.seen(e, 20)) F.sfx('knock'); return true; } return false; },
});
