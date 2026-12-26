// The Fen Lynx, remade (painted by tools/art/foes/redo/portent4/mirelynx.mjs). As it did, it comes at a trot, goes down on its elbows and is at him claws first. New:
//   lash    the end of its tail lights like a lamp on the marsh, and is let up over its back, and leans there; then its back is to him and the length of that tail comes down along the floor. Jump it, or
//           stand off. It is left looking at him over its shoulder with the light gone out
//   guard   it lets itself down into the mire it carries about with it, to the ears: one light blow goes into the mud
import { wader } from './_waders.js';
export default wader('mirelynx', { peck: 52, gap: 36, speed: 1.5, lag: [46, 76], move: 'lash', from: 26, to: 78, lap: [360, 560] }, {
  wide: 18, fell: 'squeal', ring: 'squelch',
  each(e, F) { e.liveCycle = true; e.harmless = e.state === 'spent'; if (e.state === 'lash' && e.fi === 6 && !e.fd) { e.fd = 1; F.shake(1); F.debris(e.x + e.face * 84, e.y - 4, 4, ['#2a5a62', '#4a8a88', '#8ad0b4']); } else if (e.state !== 'lash') e.fd = 0; },
});
