// What the four small plants of the Gallowswood share (bramble.js, thistle.js, sporepod.js, mandrake.js).
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
export { go, FR, twoBoxes, hears, drop } from './_insects.js';
import { breaks } from './_insects.js';
// what goes through a plant's guard and leaves it open: a heavy blow, and fire
export const opens = (a) => !!a && (breaks(a) || a.el === 'fire');
// the way it leans when struck: off from him
export const from = (e, F) => Math.sign(e.x - F.p.x) || -e.face || 1;
// a picture and nothing more (a puff scattered, a clod in pieces)
export const show = (F, e, x, y, frames, dur, o) => F.shoot(e, { x, y, vx: 0, vy: 0, frames, dur, life: frames.length * dur - 1, r: -60, ghost: true, dmg: 0, ...o });
