// The Toll Husk, remade (painted by tools/art/foes/redo/wake1/tollhusk.mjs): a ringer with the great bell on him for a head, and a skull on a chain for the clapper. As he did, he swings it up and rings himself, and the stroke goes out along the floor. New:
//   whirl   round and round with it like a man throwing the hammer: once low, all round him, then up; and once high. Leap the first, duck the last, or stand off. Then the room goes on turning without him
//   guard   the bell down over the whole of him: one light blow tolls on it
import { hand, set, along } from './_hands.js';
const TOLL = set('tollhusk', 'toll', 4);
export default hand('tollhusk', { peck: 130, gap: 42, lag: [62, 98], old: 'ranged', move: 'whirl', from: 0, to: 74, lap: [420, 620], tired: 84 }, {
  ring: 'toll', fell: 'clang', lands: 'slam', wide: 24,
  ev(e, F, v, x) { F.shake(3); F.shoot(e, { x, y: e.y - 9, vx: e.face * 2.75, r: 9, frames: TOLL, dur: 4, flip: e.face < 0, life: 38, ghost: true, pierce: true, think: along }); },
});
