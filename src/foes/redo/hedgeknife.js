// The Hedge-Knife, remade (painted by tools/art/foes/redo/rogues/hedgeknife.mjs). He keeps his distance, springs back
// when he is crowded, and throws as he lands.
//   attack  one knife, overhand, from behind his ear, the other hand telling you where it is going: at your chest. Jump
//           it, or strike it down as it comes
// and two things of his own:
//   volley  both arms wound across him and a knife winking on either side, held longer: two at once, one above the other,
//           head and shoulder. Crouch under the pair (or strike them down)
//   parry   swung at from the front he may stand up like a fencing master with the point in your face: a light blow is
//           flicked wide and he skips back out of it. A heavy one goes through, and so does anything from behind
import { rogue, play, rest, band, wary, inFront, set, drawAngled, startOf } from './_rogues.js';
const KNIFE = set('hedgeknife', 'knife', 16), SP = 4.4;
const cast = (e, F, x, y, vx, vy, g, pair = false) => F.shoot(e, { x, y, vx, vy, g, pair,   // (pair: the Waylayer looks for it)
  r: 4, stick: 40, parry: true, set: KNIFE, draw: drawAngled, life: 120 });
const B = {
  poise: 0.25, tell: { attack: [1, 'glint', 14, [-20, -64, 1, 1]], volley: [2, 'glint', 18, [16, -49, 1, 1]] },
  free(e, F) {
    if (wary(e, F, 0.55)) { F.face(e); if (play(e, F, 'parry')) { e.gcd = F.irnd(200, 280); return; } }
    band(e, F, 70, 190, (q) => { F.face(q); if (play(q, F, 'hop')) F.jump(q, 3.2, -q.face * 2.2); }, (q, _, adx) => {
      const two = q.ncd <= 0 && adx > 80 && Math.random() < 0.6; if (play(q, F, two ? 'volley' : 'attack')) { q.cd = F.irnd(70, 110); if (two) q.ncd = F.irnd(150, 240); } });
  },
  hop(e, F) {
    const an = F.an(e); if (F.frame(e) >= 2 && !e.ground) { e.at = startOf(an, 2); e.fi = 2; }
    if (e.ground && F.frame(e) >= 1 && e.vy >= 0) { e.vx = 0; if (F.done(e)) { F.face(e); rest(e, F, 0); e.part = 1; if (play(e, F, 'attack')) e.cd = F.irnd(70, 110); } }
  },
  flick(e, F) { if (!F.done(e)) return; rest(e, F, Math.max(e.cd, 24)); F.hopBack(e); },
  ev(e, F, n, x, y) {
    if (n === 'knife') { const [vx, vy] = e.part ? F.leadAim(x, y, SP, 0.45, 26) : aim(x, y, F, 26); e.part = 0; cast(e, F, x, y, vx, vy - 0.6, 0.05); F.sfx('swing'); }
    else if (n === 'volley') {   // laid flat, so the pair goes by over a man on one knee
      const t = Math.max(12, Math.abs(F.p.x - x) / SP), q = F.p.y - e.y; for (const [y0, y1] of [[-48, -56], [-36, -44]]) cast(e, F, x, e.y + y0, e.face * SP, (q + y1 - y0) / t, 0, true); F.sfx('swing'); F.sfx('stab');
    } else if (n === 'knees') F.sfx('step'); else if (n === 'thud') { F.spawnFx('dust', e.x - e.face * 28, e.y); F.sfx('thud'); } else if (n === 'stick') F.sfx('stab');
  },
  turn(e, a, F) {
    if (!((e.state === 'parry' && F.frame(e) <= 2) || (e.state === 'flick' && F.frame(e) === 0)) || !inFront(e, F) || a.cls === 'heavy') return false;
    F.anim(e, 'flick', true); e.state = 'flick'; e.fi = -1; F.sfx('clang'); return true;
  },
};
function aim(x, y, F, up) { const p = F.p, a = Math.atan2(p.y - up - y, p.x - x); return [Math.cos(a) * SP, Math.sin(a) * SP]; }
export default rogue('hedgeknife', {}, B);
