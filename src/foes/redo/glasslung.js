// The Glass Lung, remade (painted by tools/art/foes/redo/wake3/glasslung.mjs): a doctor of the laboratory with a carboy of acid where his lungs were. As he did, he draws himself up and coughs three round ones at him, in a bow through the air. New:
//   tap     he bends to the tap at the foot of his own glass, and turns it: a wave of it goes out along the floor. Leap it. Then he is empty, and on his knees till it has come up in him again
//   guard   his shutters down over the glass and both arms round it: one light blow rings on them
import { hand, set, along } from './_hands.js';
const BUB = set('glasslung', 'bub', 4), FLOOD = set('glasslung', 'flood', 4), ACID = ['#c6cf34', '#93a322', '#eef27a'];
export default hand('glasslung', { peck: 134, gap: 37, lag: [54, 86], old: 'ranged', move: 'tap', from: 30, to: 128, lap: [400, 600], tired: 76 }, {
  ring: 'clang', fell: 'smash', lands: 'smash',
  ev(e, F, v, x, y) {
    if (v === 'bub') F.shoot(e, { x, y, vx: e.face * 4, vy: -1.9, g: 0.2, r: 6, frames: BUB, dur: 4, flip: e.face < 0, life: 29, parry: true, onEnd: (s, FF) => { FF.debris(s.x, s.y, 5, ACID); if (FF.seen(e, 20)) FF.sfx('squelch'); } });
    else { F.shake(2); F.shoot(e, { x, y: e.y - 9, vx: e.face * 2.6, r: 10, frames: FLOOD, dur: 5, flip: e.face < 0, life: 42, ghost: true, pierce: true, think: along, onEnd: (s, FF) => FF.debris(s.x, s.y, 6, ACID) }); }
  },
});
