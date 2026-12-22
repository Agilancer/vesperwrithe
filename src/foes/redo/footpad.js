// The Footpad, remade (painted by tools/art/foes/redo/rogues/footpad.mjs). The slow one, with a club as long as his leg.
//   attack  the club up in both fists behind his head, held; down in front of him into the road, and often a second on top
//           of the first (raised again: its own tell). Step back out of it
// and two things of his own:
//   jab     his hands slide down it and he goes low behind it, the butt laid at your chest like a pike, held; then he steps
//           in and drives it. Crouch and it goes over you, jump and it goes under, or step back
//   guard   swung at from the front he may put the club across himself: a light blow jolts him and does no more, and
//           a second; then he is open. A heavy one goes through it, and so does anything from behind
import { rogue, play, rest, close, reach, level, seek, wary, inFront, dust } from './_rogues.js';
const B = {
  poise: 0.35, dmg: { jab: 0.8 }, air: { attack: 'swingHeavy', jab: 'stab' },
  tell: { attack: [2, 'glint', 16, [-36, -78, 1, 1]], jab: [2, 'glint', 16, [10, -37, 1, 1]] },
  free(e, F) {
    if (wary(e, F, 0.5)) { F.face(e); if (play(e, F, 'guard')) { e.turned = 0; e.gcd = F.irnd(200, 280); return; } }
    if (close(e, F, reach(e, F, 'attack') - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36)) { const j = e.ncd <= 0 && Math.random() < 0.6; if (play(e, F, j ? 'jab' : 'attack')) { e.n2 = 0; e.cd = F.irnd(50, 80); if (j) e.ncd = F.irnd(120, 200); } }
  },
  attack(e, F) {
    if (!F.done(e)) return; F.face(e);
    if (!e.n2 && Math.abs(F.dx(e)) < reach(e, F, 'attack') + 10 && level(e, F, 36) && Math.random() < 0.6 && play(e, F, 'attack')) { e.n2 = 1; seek(e, F, 1); return; }
    rest(e, F); if (F.hopBack(e)) e.mv.after = (q) => { q.cd = Math.max(q.cd, 30); };
  },
  jab(e, F) { if (F.done(e)) rest(e, F); },
  jolt(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 16)); },   // and he is cross about it
  turn(e, a, F) {
    if (!((e.state === 'guard' && F.frame(e) <= 2) || (e.state === 'jolt' && F.frame(e) <= 1 && e.turned < 2)) || !inFront(e, F) || a.cls === 'heavy') return false;
    e.turned = e.state === 'jolt' ? e.turned + 1 : 1;
    F.releaseToken(e); F.anim(e, 'jolt', true); e.state = 'jolt'; e.fi = -1; e.kb = (e.x < F.p.x ? -1 : 1) * 1.8; F.sfx('knock'); return true;
  },
  ev(e, F, n, x, y) {
    if (n === 'thud') { if (e.dying) { dust(F, e.x - e.face * 40, e.y); F.sfx('thud'); return; } dust(F, x, y); F.shake(2); F.sfx('thud'); }
    else if (n === 'sit') { dust(F, e.x - e.face * 16, e.y); F.sfx('step'); } else if (n === 'clonk') F.sfx('knock');
  },
};
export default rogue('footpad', {}, B);
