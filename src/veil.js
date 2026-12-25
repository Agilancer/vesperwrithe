// Foes who are in the glass before they are in the room (the Gallery of Mirrors; a place in the encounter book with `opt: { veil: 1 }`).
//   e.veil = 1      it is not to be seen but in a glass (src/glassair.js draws everybody there, these brighter): it stands and watches him, and draws nearer only while
//                   his back is to it, a third of a step at a time. It does nothing to him. A dent in the dust now and then says that something is there
//   e.veil = n < 0  it steps out: COMING ticks of a pale flicker where it stands, and a breath of cold: then it is a foe like any other
// A blow that finds it while it is veiled, or in the first FULL ticks of its coming (a sword's reach is hardly longer than NEAR), has read the glass: a critical one, and it is held a good moment (CAUGHT).
import { G } from './state.js';
import { solid, floorAt } from './world.js';
import { spawnFx } from './fx.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
const { abs, sign } = Math, NEAR = 66, COMING = 38, CAUGHT = 70, CREEP = 0.34, FULL = 20;
export function veilTick(e, st, set) {
  const p = G.player, dx = p.x - e.x, dy = p.y - e.y; e.face = sign(dx) || e.face; if (!e.veil) return false;
  if (e.veil < 0) { e.turnT = 2; if (++e.veil === 0) { e.veil = 0; e.cd = Math.max(e.cd || 0, 16); e.turnT = 6; } return true; }
  if (p.dead) return true; if (abs(dx) < NEAR && abs(dy) < 60) { e.veil = -COMING; e.awake = true; set(e, 'idle'); sfx('gasp'); return true; }
  const on = abs(dy) < 40 && abs(dx) < 330 && !st.fly && !st.rooted && !e.hang && dx * p.face > 0, nx = e.x + sign(dx) * CREEP;
  if (on && abs(dx) > NEAR + 30 && floorAt(nx + sign(dx) * 14, e.y - 6, e.y + 6) !== null && !solid(nx + sign(dx) * (st.w + 4), e.y - 12)) { set(e, 'walk'); e.x = nx; if (e.t % 46 === 0) spawnFx('dust', e.x - sign(dx) * 6, e.y); } else set(e, 'idle');
  if (e.t % 30 === 0 && abs(dx) < 260 && !G.msg) teach('veil', 'THE GLASS SHOWS ONE WHO IS NOT IN THE ROOM. STRIKE WHERE HE STANDS, AND STRIKE FIRST.');
  return true;
}
// a blow has found one: true if it was not there to be seen
export function unveil(e) { if (!e.veil) return false; const early = e.veil > 0 || e.veil < FULL - COMING; e.veil = 0; e.awake = true; e.stun = Math.max(e.stun || 0, early ? CAUGHT : 20); if (early) { sfx('ting'); spawnFx('spark', e.x, e.y - 34); spawnFx('spark', e.x - 6, e.y - 22); G.freeze = Math.max(G.freeze || 0, 4); } return early; }
// is it drawn in the room this tick
export const unseen = (e) => e.veil > 0 || (e.veil < 0 && (-e.veil >> 1) & 1 && e.veil < -8);
