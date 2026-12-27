// The Rat Cadet, remade (painted by tools/art/foes/redo/portent6/mousquet.mjs). As he did, he marches up, puts his point to the ceiling, and goes out behind it at full stretch. New:
//   zed     his mark, on the air: a stroke along the top, back down, and a stroke along the foot. Duck the first and jump the last; or be a step further off. Then he bows to it, hat in hand, with his eyes shut
//   guard   his cape across him: one light blow goes into the cloth
import { wader, rest } from './_waders.js';
export default wader('mousquet', { peck: 52, gap: 34, lag: [29, 47], move: 'zed', from: 0, to: 54, lap: [320, 480] }, {
  wide: 14, fell: 'squeal', ring: 'flap', lands: 'thud',
  each(e) { e.liveCycle = true; e.harmless = e.state === 'spent' || e.state === 'zed'; },   // (in his mark only the point hurts)
  spent(e, F) { if (e.tm > 70) rest(e, F, F.irnd(16, 34)); },
});
