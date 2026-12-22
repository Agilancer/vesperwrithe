// Which of the six chests stands where (their pictures: tools/art/chests.mjs, chest_<look>_<frame> of the props). The
// colour says what is in it: oak, green and blue hold coin; red, violet and black hold arms and harness. Within each
// three the plain one is common at the gate and the rich one common at the end, and all are met everywhere. A chest may
// be given its own (`look` on the thing: r.ent('chest', x, y, { item, look: 'black' }), or in the room editor).
import { hashStr } from './castle.js';
export const COIN = ['oak', 'green', 'blue'], ARMS = ['red', 'violet', 'black'], LOOKS = [...COIN, ...ARMS];
// e: the thing, room: its room's id, deep: how far on the journey its room is (0 to 1). The same chest every visit.
export function chestLook(e, room, deep = 0) {
  if (LOOKS.includes(e.look)) return e.look;
  const three = !e.item || e.item === 'gold' ? COIN : ARMS, plain = 0.55 - deep * 0.4, rich = 0.15 + deep * 0.4, h = (Math.imul(hashStr(room + ':' + e.item) ^ 0x9e3779b9, 2654435761) >>> 0) / 4294967296;
  return three[h < plain ? 0 : h < 1 - rich ? 1 : 2];
}
// a chest set down on a candle's own spot stands clear of it, on whichever side has floor and no wall (free: x => can it
// stand there), so that no flame burns out of its lid
export const besideCandle = (e, ents, free) => { const c = ents.find((q) => q.type === 'candle' && Math.abs(q.x - e.x) < 19 && Math.abs(q.y - e.y) < 24); if (!c) return e.x; const s = e.x < c.x ? -1 : 1; return [c.x + s * 21, c.x - s * 21].find(free) ?? e.x; };
// the lid is up in an eighth of a second, he sees what it holds, it is emptied; one opened on another visit stands bare
const AT = [[3, 1], [7, 2], [40, 3], [48, 4]];
export const chestFrame = (e) => (!e.open ? 0 : e.openT === undefined ? 5 : (AT.find(([t]) => e.t - e.openT < t) || [0, 5])[1]);
