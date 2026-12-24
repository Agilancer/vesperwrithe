// The Red Shieldbearer, remade (painted by tools/art/foes/redo/soldiery/redshield.mjs). He marches in behind his pavise, and
// a light blow from in front rings off it for as long as he stands or walks: two, and he shoves you off, and drives in after.
//   attack  coiled behind the tilted pavise; the bash. impale: over the rim. reap: the pavise swung aside and the blade round
//           from behind him. rising: bowed over it, and up. check: its edge, off the elbow. gbreak: the shove after two caught
// and two things of his own:
//   plant   the pavise goes up over his helm in both hands, comes down on its foot in the flags, and he puts his weight in the
//           back of it. Jump the foot of it and be gone, or stand off
//   guard   the wall: its foot is set down and he sinks behind it a while. A heavy blow, a crush or a spell breaks it down;
//           go round him, or over. When he gets up it may be with the pavise over his head
import { soldier, play, rest, force, level, reach, sgn } from './_soldiery.js';
const counter = (e, F) => { F.face(e); if (!play(e, F, 'gbreak')) { if (e.state === 'block') rest(e, F); return; } e.counter = false; e.cd = F.irnd(70, 100); };
const count = (e) => { e.blocks = (e.blocks || 0) + 1; if (e.blocks >= 2) { e.blocks = 0; e.counter = true; e.cd = 0; } };
export default soldier('redshield', {
  poise: 0.3, heavy: true, cd: [56, 76], forms: ['attack', 'rising', 'impale', 'reap'], near: ['attack', 'impale', 'reap', 'rising'], apart: 2, own: 'plant', ownCd: [280, 440], guard: [60, 90], gcd: [240, 380],
  slide: { gbreak: [2.6, 0.85, 0, 24], drive: [3, 0.85, 0, 24], plant: [2.2, 0.8, 6, 24] },
  raise: (e, F, adx) => !e.counter && e.cd > 20 && adx > 26 && adx < 90 && Math.random() < 0.03,
  lower(e, F) { if (e.ncd > 0 || Math.abs(F.dx(e)) > 58 || !level(e, F)) return false; F.face(e); if (!play(e, F, 'plant')) return false; e.ncd = F.irnd(280, 440); e.cd = F.irnd(56, 76); return true; },
  first(e, F, adx) { if (!e.counter || e.cd > 0 || adx >= 48 || !level(e, F, 40)) return false; counter(e, F); return true; },
  want: (e, F, adx) => (e.cd > 0 && adx > 28 && adx < 170 && level(e, F, 50) ? 28 : 0),
  shield(e, F) {
    if (/^(gbreak|check|attack)$/.test(e.state) && F.frame(e) < (e.state === 'gbreak' ? 4 : 3)) return true;   // it is up in the counter's tell too: get clear of it
    if (e.state !== 'idle' && e.state !== 'walk' && e.state !== 'block') return false;
    force(e, F, 'block'); e.kb = -e.face * 1.2; count(e); return true;
  },
  turned(e) { count(e); },
  block(e, F) { if (e.at > 14) { if (e.counter && Math.abs(F.dx(e)) < 48) counter(e, F); else rest(e, F); } },
  gbreak(e, F) { if (F.done(e)) force(e, F, 'attack', 'drive'); },
  drive(e, F) { if (F.done(e)) { force(e, F, 'idle', 'recover'); e.rt = e.behind = 0; } },
  recover(e, F) { if (sgn(F.dx(e)) !== e.face) { if (++e.behind >= 26) { e.face = -e.face; e.behind = 0; } } else e.behind = 0; if (++e.rt > 36) rest(e, F, Math.max(e.cd, 20)); },
  ev(e, F, v, x, y) { if (v !== 'plant' && v !== 'shove') return false; if (F.seen(e, 20)) { if (v === 'plant') { F.shake(3); F.spawnFx('dust', x, e.y); F.sfx('thud'); } } return true; },
});
