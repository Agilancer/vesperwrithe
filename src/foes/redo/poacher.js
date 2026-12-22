// The Poacher, remade (painted by tools/art/foes/redo/rogues/poacher.mjs). He kneels to shoot and stands to span it again.
//   attack  down on one knee, the stock at his cheek, a light on the bolt's head, held; loosed flat and fast at your belt.
//           Jump it, or strike it down; then he has it to span
// and two things of his own:
//   swipe   crowded, he may take the crossbow by the nose, stand up tall with it over his shoulder, held, and bring the
//           stock round at your ear. Crouch under it, or step back
//   roll    swung at close to, he may go over backward wound in his cloak (nothing touches him while he turns) and come up
//           on one knee with a bolt for you: a full tell, so follow him
import { rogue, play, rest, band, wary, level, seek, set, drawAngled } from './_rogues.js';
const BOLT = set('poacher', 'bolt', 16);
const room = (e, F, d) => { const x = e.x - e.face * d; return x > 20 && x < F.G.rw - 20 && !F.wallAt(x, e.y, 8, 30, 6) && !F.wallAt(e.x - e.face * d * 0.5, e.y, 8, 30, 6) && F.floorAt(x, e.y - 20, e.y + 20) !== null; };
const B = {
  poise: 0.25, air: { swipe: 'swingHeavy' }, tell: { attack: [2, 'glint', 16, [24, -27, 1, 1]], swipe: [2, 'glint', 18, [-26, -73, 1, 1]] },
  free(e, F) {
    if (wary(e, F, 0.6, 70) && (F.face(e), room(e, F, 56)) && play(e, F, 'roll')) { e.gcd = F.irnd(220, 320); e.cd2 = 60; return; }
    band(e, F, 60, 230, away, (q) => { if (play(q, F, 'attack')) q.cd = F.irnd(90, 140); }, { up: 70, down: 60, awayCd: 160 });
  },
  attack(e, F) { if (F.done(e)) play(e, F, 'reload'); },
  roll(e, F) { if (F.done(e)) { F.face(e); rest(e, F); if (play(e, F, 'attack')) { seek(e, F, 1); e.cd = F.irnd(90, 140); } } },
  flee(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } },
  each(e, F, s) { if (s === 'roll') { const i = F.frame(e); e.untargetable = i >= 1 && i <= 4; } },
  ev(e, F, n, x, y) {
    if (n === 'bolt') { const p = F.p, a = Math.atan2(p.y - 24 - y, p.x - x); F.shoot(e, { x, y, vx: Math.cos(a) * 6, vy: Math.sin(a) * 6, g: 0.02, r: 3, stick: 50, parry: true, set: BOLT, draw: drawAngled, life: 120 }); F.sfx('shot'); }
    else if (n === 'drop') F.sfx('knock'); else if (n === 'knees') F.sfx('step'); else if (n === 'thud') { F.spawnFx('dust', e.x + e.face * 14, e.y); F.sfx('thud'); }
  },
};
function away(e, F) {
  F.face(e); if (e.ncd <= 0 && Math.abs(F.dx(e)) < 46 && level(e, F, 30, 20) && play(e, F, 'swipe')) { e.ncd = F.irnd(120, 200); return; }
  if (F.hopBack(e, 1.1)) { e.mv.after = (q) => { F.face(q); if (play(q, F, 'attack')) q.cd = F.irnd(90, 140); }; return; }
  e.face = -e.face; play(e, F, 'walk', 'flee'); e.fleeT = 40;
}
export default rogue('poacher', {}, B);
