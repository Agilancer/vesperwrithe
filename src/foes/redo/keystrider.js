// The Key Strider, remade (painted by tools/art/foes/redo/portent5/keystrider.mjs). As it did, it treads up with its works ticking, draws its head back a click at a time, and out go the wards. New:
//   hurl    the great key it is wound with comes up over its back like a sting, is drawn out of it, and goes: low over the floor, end over end, as far as a hall is wide, and home again. Jump it, and
//           jump it again. Till it is home there is nothing to wind the bird, and it stands open. A blow may beat the key down: then it lies there a while before it comes
//   guard   it shuts itself: a padlock, its own neck for the shackle. One light blow rings on the plates
import { wader, play, rest, set } from './_waders.js';
const KEY = set('keystrider', 'key', 12), UP = 17, FAR = 128;
// it goes from the place where it was last seen in the rump, and at that slant; and comes back to it bit first, up over the neck and down into the hole
const SPUN = KEY.map((_, i) => KEY[(i + 5) % 12]), IN = [KEY[4]], home = (e) => e.x + e.face * 2;
const rise = (s, e, d) => { const n = 1 - Math.min(1, d / 52); if (n > 0.35) s.frames = IN; return e.y - UP - n * 27 - Math.sin(n * Math.PI) * 17; };
// out along the floor, slower at the end of it, and home; it turns back from a wall. Nearly there it rises to the hand that is not there to catch it
function fly(s, F) {
  const e = s.from; if (e.dead || e.dying) { s.dead = true; return; } if (s.t % 12 === 1 && F.seen(e, 60)) F.sfx('swing');
  if (!s.back) { s.y += (e.y - UP - s.y) * 0.12; if (Math.abs(s.x - s.x0) > FAR || F.solid(s.x + s.vx * 4, s.y)) s.vx *= 0.82; if (Math.abs(s.vx) < 0.5) { s.back = 1; s.vx = 0; } return; }
  const d = home(e) - s.x; s.vx += Math.sign(d) * 0.16; s.vx = F.clamp(s.vx, -3.3, 3.3); s.y += (rise(s, e, Math.abs(d)) - s.y) * 0.34; if (Math.abs(d) < 5) s.caught = s.dead = true;
}
// beaten down: it lies where it fell, and then is drawn home over the floor, and hurts nobody
function lie(s, F) { const e = s.from; if (e.dead || e.dying) { s.dead = true; return; } const f = F.floorAt(s.x, s.y - 6, s.y + 20); if (s.t < 54 && !s.w) { s.vy = f !== null && s.y >= f - 5 ? 0 : 1.6; return; } const d = home(e) - s.x; s.w = (s.w || 0) + 1; s.vy = 0; s.y += (rise(s, e, Math.abs(d)) - s.y) * 0.3; s.vx = Math.sign(d) * Math.min(3, s.w * 0.12); if (Math.abs(d) < 5) s.caught = s.dead = true; }
function ends(s, F) { const e = s.from; if (s.caught || e.dead || e.dying) { if (e.k === s) e.k = null; return; } if (s.r > 0) e.k = F.shoot(e, { x: s.x, y: s.y, vx: 0, vy: 0, r: -99, dmg: 0, ghost: true, pierce: true, frames: [KEY[1]], life: 300, flip: s.flip, think: lie, onEnd: ends }); else e.k = null; }
export default wader('keystrider', { peck: 68, gap: 46, lag: [62, 96], move: 'hurl', from: 64, to: 150, kind: 'ranged', lap: [460, 680] }, {
  wide: 15, ring: 'clank', knell: 'clank',
  ev(e, F, v, x, y) { e.k = F.shoot(e, { x, y, x0: x, vx: e.face * 3.2, vy: 0, r: 7, life: 260, ghost: true, pierce: true, parry: true, token: true, frames: SPUN, dur: 2, flip: e.face < 0, think: fly, onEnd: ends }); },
  hurl(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'bare', 'dazed'); } },
  dazed(e, F) { if ((e.tm > 6 && !e.k) || e.tm > 360) { e.k = null; play(e, F, 'caught'); } },
  caught(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
