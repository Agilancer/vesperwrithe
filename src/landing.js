// Where a smith's blow comes to rest. On the key after its smear the head of a mace, a hammer, a rod, an axe or a morning
// star stands ON the stone: every one of them is a different length and its head another width, so the angle it is held
// at is found from its own picture, the one whose lowest pixel comes nearest the floor without going into it. The arms
// bake (tools/art/packs/arms.mjs) draws the weapon at that angle and the game (src/player.js wield) finds the same one.
// Pure: no canvas, no game state.
export const LANDS = /^crush_(stand|crouch)$/, LANDS_AT = 3;
export const lands = (name, i) => i === LANDS_AT && LANDS.test(name);
// the angles that reach out ahead and down, 56 to 14 degrees under level (indices into ANGLES, tools/art/straker/moves.mjs)
export const AHEAD = [34, 35, 36, 37, 38, 39];
// handY: the fist's height from the feet (negative is up); low(ai): how many rows of the picture at that angle hang from the fist down, or nothing
export function landing(handY, low, base) {
  let best = base, gap = 1e9;
  for (const ai of AHEAD) { const d = low(ai); if (d === undefined) continue; const g = -handY - d, off = g < 0 ? 99 - g : g; if (g >= -2 && off <= gap) { gap = off; best = ai; } }   // (only an axe too broad for all of them bites into it, a row or two)
  return best;
}
