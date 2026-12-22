// Every picture the Gallowswood's sky is made of (src/woods.js SKY lays them): the panoramas, nights, clouds and mists of
// tools/art/woods_vista.mjs, and the moons and the common night of tools/art/woods_distance.mjs, which the other lands use too.
import { moons } from './woods_distance.mjs';
import { VISTA } from './woods_vista.mjs';
export const SKIES = { ...moons, ...VISTA };
export const bakeWoodsSky = () => Object.fromEntries(Object.entries(SKIES).map(([k, f]) => [k, f()]));
