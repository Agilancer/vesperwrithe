// The pictures of the rooms the Wayrings stand in (assets/ringviews.png, one sheet of 160 x 90 px views; baked from the game's
// own screen by tools/bake_ringviews.mjs), for the frame beside the map (src/waychart.js). One sheet, asked for as he comes
// near a ring, let go with its few cut cards at the room's door.
import { askPic, askJson, canvasOf, swept } from './assets.js';
let views = null, asking = false, again = 0;
const cards = new Map(); swept(() => { views = null; cards.clear(); });
export function needViews() {
  if (views || asking || performance.now() < again) return; const no = () => { asking = false; again = performance.now() + 3000; };
  asking = true; askJson('assets/ringviews.json').then((j) => askPic('assets/ringviews.png', (im) => { views = { ...j, im }; asking = false; }, no), no); }
export const VIEW_W = 160, VIEW_H = 90;
export function card(id) {
  let c = cards.get(id); if (c) return c; if (!views) { needViews(); return null; } if (!views.at[id]) return null; if (cards.size > 6) cards.clear();
  const [x, y] = views.at[id]; c = canvasOf(views.w, views.h); c.getContext('2d').drawImage(views.im, x, y, views.w, views.h, 0, 0, views.w, views.h); cards.set(id, c); return c; }
