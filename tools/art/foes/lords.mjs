// The great of Phobos (atlas foe_lords; behaviour src/foes/lords.js): knight-captains of Velscour's blood-red host in
// full plate with the two-handed sword, the duellist duke of the Duke's Row with rapier and dagger, the standard-bearer
// of General Varkoth's Iron Ward (grey and gold) who plants the standard and rallies the Ward round it, a lich in robes
// and rot who floats above the ground, the black knight with a great axe, the Chain Duke's champion with ball and
// chain, and the skull knights of the Ossuary Guard in white plate. Every one is painted on the plate rig, one file
// each (_<kind>.mjs), and baked in this family's form through _plated.mjs; the lich's bolt is painted below.
import { PH, bakeFamily, ball, glow, VOID } from './_phobos.mjs';
import { Img } from '../px.mjs';
import { bakePlated, keepTone } from './_plated.mjs';
import { kind as knightcaptain } from './_knightcaptain.mjs';
import { kind as blackknight } from './_blackknight.mjs';
import { kind as skullknight } from './_skullknight.mjs';
import { kind as chainchampion } from './_chainchampion.mjs';
import { kind as standardbearer } from './_standardbearer.mjs';
import { kind as duellistduke } from './_duellistduke.mjs';
import { kind as lich } from './_lich.mjs';

export const PLATE = {};
PLATE.knightcaptain = knightcaptain();
PLATE.blackknight = blackknight();
PLATE.skullknight = skullknight();
PLATE.chainchampion = chainchampion();
PLATE.standardbearer = standardbearer();
PLATE.duellistduke = duellistduke();
PLATE.lich = lich();

export function bake() {
  return bakeFamily('lo', {}, (atlas, meta) => {
    bakePlated('lo', PLATE, atlas, meta);
    const shots = {};
    // the lich's bolt: a skull in grave-light
    shots.skull = []; for (let i = 0; i < 4; i++) { const L = new Img(30, 22); glow(L, [12, 11], 7 + (i & 1), PH.necro, { min: 1 }); ball(L, [18, 10], 4.4, PH.bone, { min: 1 }); L.rect(17, 10, 2, 2, VOID); L.rect(20, 10, 1, 2, VOID); L.hline(16, 20, 14, PH.bone[2]); L.outline(VOID, { only: (x) => x > 13 }); atlas.add('lo_skull_' + i, L, { ox: 18, oy: 11 }); shots.skull.push('lo_skull_' + i); }
    meta.shots = shots; keepTone(meta);   // new clips do not retone the old frames (_plated.mjs)
  }, 1536);   // the plate lords are big: a narrower sheet keeps it under 2048 on a side
}
