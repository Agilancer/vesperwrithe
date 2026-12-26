// The Choir Dodo, remade (painted by tools/art/foes/redo/portent5/choirdodo.mjs). As it did, it waddles up and brings that bill down with all its breast behind it. New:
//   hymn    it fills itself with air until the cap slips back, and sings, off its key: one note at the height of a man's head, and then, bowed to the flags, one along the floor. Duck, and jump. It has
//           no breath left after, and stands wheezing with its cap over its eye
//   guard   up goes the hymn book before its face: one light blow is spent on the boards
import { wader, play, rest, set } from './_waders.js';
const HIGH = set('choirdodo', 'high', 3), LOW = set('choirdodo', 'low', 3);
export default wader('choirdodo', { peck: 50, gap: 32, lag: [60, 92], move: 'hymn', from: 62, to: 170, kind: 'ranged', lap: [430, 640] }, {
  wide: 17,
  ev(e, F, v, x) { const hi = v === 'high'; F.sfx(hi ? 'sing3' : 'sing0'); F.shoot(e, { x, y: e.y - (hi ? 45 : 10), vx: e.face * 2.7, vy: 0, r: 5, life: 80, parry: true, token: true, frames: hi ? HIGH : LOW, dur: 5, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * 0.8) }); },
  hymn(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 46) rest(e, F, F.irnd(50, 90)); },
});
