// Bells he can strike: r.ent('bell', x, y, { id, pic?, area?, w?, h?, gift?, on? }). Any blow that meets it tolls it
// (the swing of his weapon, never his body walking by): the note rings out, the ground shakes, dust and sparks fall
// from the frame, and the bell swings a pixel or two either way as it dies away (never a rotated bitmap). The first
// toll of a bell with an `id` is remembered (G.save.opened): `gift` (an item id) falls from it once, and `on` names a
// hook in BELL_HOOKS that the room's own module registers (the cathedral's rattles the porch flags, the shrine's starts
// the Four Watches). A bell with no `pic` is painted in the room itself: only its sound, dust and shake show.
//   x, y: the foot of the bell's mouth (px); w, h: the box a blow must meet, over the mouth (px)
import { G, storeSave, rnd, irnd, overlap } from './state.js';
import { kitPic } from './areakit.js';
import { sfx } from './audio.js';
import { spawnFx, debris } from './fx.js';

import { BELL_HOOKS } from './hooks.js';
export { BELL_HOOKS };
export const bellBox = (e) => [e.x - (e.w || 32) / 2, e.y - (e.h || 36), e.w || 32, e.h || 36];

export function updateBell(e, ab, drop) {
  if (e.cd > 0) e.cd--; if (e.ring > 0) e.ring--;
  if (!ab || e.cd > 0 || !overlap(ab, bellBox(e))) return;
  e.cd = 36;
  // a bolt (side: 1 east, -1 west) gives only to a blow from its own side, and only once
  if (e.side) { if ((G.player.x - e.x) * e.side < 0 || (e.id && G.save.opened.includes(e.id))) { sfx('deny'); return; } }
  e.ring = 90; e.tolls = (e.tolls || 0) + 1;
  sfx(e.snd || 'bell'); G.shake = Math.max(G.shake, e.side ? 3 : 6);
  if (e.text) G.msg = { text: e.text, t: 0, x: e.x, y: e.y - (e.h || 36) - 8, sign: true };
  spawnFx('spark', e.x + rnd(-8, 8), e.y - (e.h || 36) / 2);
  debris(e.x, e.y - (e.h || 36), 6, ['#5d5a6e', '#38354a', '#8d8aa0']);
  for (let i = 0; i < 4; i++) spawnFx('dust', e.x + irnd(-24, 24), e.y - (e.h || 36) - irnd(0, 8), { front: false });
  const s = G.save, first = e.id && !s.opened.includes(e.id);
  if (first) { s.opened.push(e.id); if (e.gift) drop('weapon', e.x, e.y - 8, { item: e.gift, vx: rnd(-1, 1), vy: -2.6 }); storeSave(); }
  const hook = e.on && BELL_HOOKS[e.on]; if (hook) hook(e, first);
}

export function drawBell(ctx, e, x, y) {
  if (!e.pic) return;
  const im = kitPic(e.pic, e.area || G.room.theme, e.dim || 0); if (!im) return;
  const sway = e.ring > 0 ? Math.round(Math.sin(e.ring * 0.35) * Math.min(2, e.ring / 30)) : 0;
  ctx.drawImage(im, Math.round(x - im.width / 2 + sway), Math.round(y - im.height));
}
