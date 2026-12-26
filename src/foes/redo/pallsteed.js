// The Pall Steed, remade (painted by tools/art/foes/redo/portent4/pallsteed.mjs). As it did, it walks up as if there were a coach behind it, brings its horn down and runs him on it. New:
//   kick    it turns its back on him, looks round to see where he stands, and lets go with both hind hooves at the height of his face. Get down under them. It has to stand and think, then, before it turns
//   guard   it throws the pall forward over its own head, as one does with a horse that must not see: one light blow goes into the velvet
import { wader } from './_waders.js';
export default wader('pallsteed', { peck: 72, gap: 52, lag: [68, 100], move: 'kick', from: 22, to: 64, lap: [400, 600] }, { wide: 26, fell: 'squeal', lands: 'slam', ring: 'flap' });
