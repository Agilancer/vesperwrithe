// The Adder Quill, remade (painted by tools/art/foes/redo/portent2/adderquill.mjs). As it did, it draws down on itself and strikes out along its neck, and shakes a quill loose at a man out of its reach, flat along the floor: jump it. New:
//   rule     it dips its nib in its own ink, draws it up full and far back; and rules one line through the air, breast high, the whole length of its neck. Get down under it, or be out of its reach. Its nib is dry then, and it hangs
//            over the ink and tries it, and tries it
//   guard    the quills of its crest shut down over its face: one light blow is lost in them
import { stalk, strike, play, rest, begin, set, shown, DMG } from './_stalks.js';
const QUILL = set('adderquill', 'quill', 9);
export default stalk('adderquill', { toss(e, F, x) { const vx = e.face * 4.2; F.shoot(e, { x, y: e.y - 16, vx, vy: 0, r: 3, life: 70, parry: true, dmg: DMG(e, F), frames: shown(QUILL, 1, vx, 0), dur: 4, flip: e.face < 0 }); } }, {
  ring: 'step', fell: 'hiss', steady: (e) => e.state === 'rule',
  start: (e, F, d) => d < 104 && begin(e, F, 'dip', 'melee', 170, F.irnd(360, 540)),
  dip(e, F) { if (e.tm < 34) F.face(e); if (F.done(e)) strike(e, F, 'rule'); },
  rule(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'dry', 'spent'); } },
  spent(e, F) { if (e.tm > 94) rest(e, F, F.irnd(16, 34)); },
});
