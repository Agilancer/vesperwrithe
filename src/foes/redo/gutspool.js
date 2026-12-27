// The Gutspool, remade (painted by tools/art/foes/redo/wake0/gutspool.mjs): a tanner with a winch in his breast and a flesher's hook on the end of the line. As he did, he takes the hook back over his shoulder and lets it go, out at breast height, and
// winds it in. New:
//   lob, haul   he throws it over a man's head and into the floor behind him; and the winch takes up, and what comes along the line is the tanner, sitting down. Leap him; or get well back. He is in a heap in it after
//   guard       his apron held up before him by its corners: one light blow goes into the hide
import { hand, play } from './_hands.js';
const CHIP = ['#6b5f4a', '#a7b2c6', '#4d5a78'];
export default hand('gutspool', { peck: 128, gap: 36, lag: [66, 100], move: 'lob', from: 44, to: 132, lap: [400, 600], road: 162, tired: 78 }, {
  ring: 'flap', steady: (e) => e.state === 'haul', tick(e) { if (e.state === 'haul') e.harmless = true; },   // what hurts is his boots and the box round him, not the height of a standing man
  ev(e, F, v, x) { F.debris(x, e.y - 3, 6, CHIP); F.spawnFx('dust', x, e.y); F.shake(1); },
  lob(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { e.bump = 0; play(e, F, 'haul'); } },
  haul(e, F) { if (e.tm % 5 === 1) F.spawnFx('dust', e.x - e.face * 14, e.y); if (F.done(e) || e.bump) { F.releaseToken(e); F.shake(2); play(e, F, 'spent'); } },
});
