// What a castle area laid out by hand is laid out with: flights on their feet, a stair that turns once under a hatch, decks the
// flights run up through, a channel of water across a floor. Every way up is one of these; nothing is climbed by hopping.
import { T, TILE } from '../rooms.js';

export const P = (x, y) => [x * TILE + 8, y * TILE];
export const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// a flight of n steps from its foot at (x, y), climbing toward d; the lip in a hatch over its head
export const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
export const lip = (K, x0, x1) => K.plat(x0, x1, 2);
// a stair that turns once, from the floor of row 23 to the hatch six wide from hx: up to a landing, and back over itself toward d
export const turn = (K, hx, d) => { if (d < 0) { flight(K, hx, 22, 11, 1); K.plat(hx + 11, hx + 14, 12); flight(K, hx + 11, 11, 10, -1); lip(K, hx, hx + 1); } else { flight(K, hx + 5, 22, 11, -1); K.plat(hx - 9, hx - 6, 12); flight(K, hx - 6, 11, 10, 1); lip(K, hx + 4, hx + 5); } return K; };
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
export const deck = (r, K, x0, x1, y) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y); a = null; } } };
// a channel of water across a walk, one step down into it and one out
export const canal = (r, K, x0, x1, y) => { K.air(x0, y, x1, y).down(x0 - 1, y, 1).up(x1 + 1, y, 1); (r.liquids = r.liquids || []).push({ kind: 'water', wade: true, x0, x1, y0: y, y1: y, look: 'woods' }); };

// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
export const doorsWhile = (r, f) => {
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors;
};
// the vault of a small room the plan fills itself, brought down over it to row y
export const lowVault = (r, K, y) => { for (let x = 1; x < K.W - 1; x++) for (let j = 2; j <= y; j++) if (r.at(x, j) === T.AIR) r.set(x, j, T.SOLID); };
