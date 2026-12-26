// Every scene of the castle, in the order they are looked for when he comes into a room (src/castlescenes.js)
import { VELSCOUR } from './velscour.js';
import { RIVAL } from './rival.js';
import { PEOPLE } from './folk.js';
import { FOES } from './foes.js';
import { LORDS } from './lords.js';
import { CITY } from './city.js';
import { WATER } from './water.js';
export const SCENES = [...VELSCOUR, ...RIVAL, ...PEOPLE, ...FOES, ...LORDS, ...CITY, ...WATER];
