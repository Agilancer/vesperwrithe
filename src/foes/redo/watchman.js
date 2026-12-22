// The Lantern Watchman, remade (painted by tools/art/foes/redo/soldiery/watchman.mjs). A man on his night round; the lantern in his
// left hand is a weight on a bail, and swings as he goes, and its light goes with it.
//   reap    the bill round and low. impale: its spike, from the hip. attack: hooked down out of the air. rising: up from behind
//           him. check: the haft put into you
//   alarm   the first time he sees you: the lantern as high as it will go, and a cry; up to two more come (once, as ever)
// and two things of his own:
//   flare   the lantern drawn in against his hip, held; then thrust into your eyes with the flame thrown wide. Crouch, or
//           step back
//   guard   swung at, he may hold the lantern out and go back from you behind it; a light blow rings off the haft
import { soldier, play, swungAt, callUp } from './_soldiery.js';
// the lantern's light on the room: it goes where the lantern goes, and out when that does
function light(e, F) {
  const an = F.an(e), L = an && an.cl && an.cl.lamp && an.cl.lamp[Math.min(F.frame(e), an.cl.lamp.length - 1)]; let l = e.glow;
  if (!l) { l = e.glow = { x: e.x, y: e.y - 30, a: 0.45, big: false, ent: { get broken() { return e.dead || !!e.lampOut; } } }; (F.G.lights || (F.G.lights = [])).push(l); }
  if (L) { l.x = e.x + e.face * L[0]; l.y = e.y + L[1]; } const i = F.frame(e); l.big = e.anim === 'flare' && (i === 5 || i === 6); l.a = e.anim === 'flare' && i < 4 ? 0.16 : 0.45;   // (held in against him, the light about him sinks; then it is thrown)
}
export default soldier('watchman', {
  poise: 0.15, cd: [55, 85], forms: ['reap', 'impale', 'attack', 'rising'], own: 'flare', ownCd: [260, 420], guard: [50, 70], gcd: [220, 340], dmg: { flare: 0.6 },
  raise: (e, F) => swungAt(e, F, 0.45, 90),
  turned(e, F) { e.gu = Math.min(e.gu, e.t + 20); },
  hold(e, F) { if (e.anim === 'guard') F.step(e, -e.face * 0.45); },
  frail: { alarm: 1 },   // (a blow before the cry is out of him stops it)
  first(e, F) { if (e.cried || !F.seen(e, -20)) return false; e.cried = true; F.face(e); play(e, F, 'alarm'); return true; },
  each: light,
  ev(e, F, v, x, y) {
    if (v === 'call') { F.sfx('ok'); callUp(e, F, ['watchman', 'redspear']); return true; }
    if (v === 'flare') { if (F.seen(e, 20)) F.sfx('cast'); return true; }
    if (v === 'out') { e.lampOut = true; if (F.seen(e, 20)) F.sfx('tick'); return true; } if (v === 'roll') { if (F.seen(e, 20)) F.sfx('clank'); return true; } return false;
  },
});
