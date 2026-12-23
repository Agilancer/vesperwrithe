// What the three of the Bone Host share (knitbones.js, bonearcher.js, bonespear.js; painted by tools/art/foes/redo/bones/):
// the drill of the city's thieves (_thieves.js) under their old family's own numbers (src/foes/bones.js), and one rule for a
// guard: held on its own clock, it turns one light blow from the front; a heavy one, a mace, and any fire, frost or holy light
// go through it, and so does whatever comes from behind.
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { thief, force, rest, inFront, through, swungAt } from './_thieves.js';
export * from './_thieves.js';
export const goes = (a) => through(a) || /crush|mace/.test(`${a.cls} ${a.kind}`);
// swung at, it may put its guard up: true if it has
export function warded(e, F, odds, r) { if (!swungAt(e, F, odds, r)) return false; F.face(e); F.releaseToken(e); force(e, F, 'guard'); e.gcd = F.irnd(220, 320); return true; }
export const bones = (kind, B, stats = {}) => thief(kind, {
  poise: 0.01,   // whatever it does, a blow that lands shakes it: they were never stout
  guard(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 16)); },
  jolt(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 12)); },
  turn(e, a, F) { if (e.state !== 'guard' || !inFront(e, F) || goes(a)) return false; force(e, F, 'jolt'); e.kb = (e.x < F.p.x ? -1 : 1) * 1.7; F.sfx('knock'); return true; },
  ...B,
}, { agile: undefined, drill: 1, ...stats });
