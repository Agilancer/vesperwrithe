// Every familiar's pictures, by id: { dur, frames, stride?, acts: { name: { dur, frames } }, icon }
import { BIRDS } from './birds.mjs';
import { WINGS } from './wings.mjs';
import { THINGS } from './things.mjs';
import { SPIRITS } from './spirits.mjs';
import { BEASTS } from './beasts.mjs';
import { CRAWLERS } from './crawlers.mjs';
export const FAMS = { ...BIRDS, ...WINGS, ...THINGS, ...SPIRITS, ...BEASTS, ...CRAWLERS };
