// Men and women of the hero's make, for foes. The body is the folk rig's (tools/art/folkrig.mjs: the hero's skeleton,
// his three-quarter view, his order of parts); this file lends it the hero's own keyed animations, so a soldier swings
// a sword the way Lord Straker does: a short wind-up over the shoulder, one smear over the top, the extreme HELD with
// the arm at full stretch and the weapon level (docs/ART_BIBLE.md, "The one-handed swing").
//
//   heroAnim('slash_stand')  ->  [{ pose, d (ticks), hit, smear, w (weapon angle: 0 level ahead, 90 straight up) }, ...]
// Poses carry heroIK: true so the folk rig reads the elbow flags the hero's way. Names: idle, run, turn, stop, jump,
// fall, land, crouch, dash, hurt, flinch, deathLand, slash_* (one-handed sword), crush_* (one-handed mace), heavy_*
// (two-handed), thrust_*, stab_*, throw_*, shoot_*, bow_*, cast, each attack as _stand / _air / _crouch.
// A foe is slower than the hero: scale d (slow) and hold the wind-up longer so the player can read it.
//
// The swings are the ones the foes were drawn and reviewed with: a snapshot of the hero's keys (humanoid_anims.json,
// taken before his own animations were re-keyed), so re-keying Straker never moves a soldier's blade or its timing.
// To hand the foes his current swings instead, write the file again from buildAnims() and review every pack that
// borrows them (docs/ENEMY_ART_HANDOFF.md).
import fs from 'node:fs';
import { ANGLES } from './hero.mjs';

const A = JSON.parse(fs.readFileSync(new URL('./humanoid_anims.json', import.meta.url), 'utf8'));
export function heroAnim(name, o = {}) {
  const a = A[name]; if (!a) throw new Error('no hero animation ' + name);
  const slow = o.slow || 1, tell = o.tell || 0;   // tell: extra ticks held on the first (wind-up) frame
  return a.frames.map((f, i) => {
    const { d, coatA, panA, scab, cw, pk, bun, wi, wo, ...pose } = f;
    return { pose: { ...pose, heroIK: true }, d: Math.round(d * slow) + (i === 0 ? tell : 0), hit: !!f.hit, smear: f.smear || null, w: f.w, u: ANGLES[wi] ? ANGLES[wi].u : null, loop: a.loop };
  });
}
// the weapon's unit vector for a hero frame (screen space, x forward, y down), snapped to the angles a line steps evenly on
export const weaponDir = (fr) => fr.u || [Math.cos((fr.w * Math.PI) / 180), -Math.sin((fr.w * Math.PI) / 180)];
