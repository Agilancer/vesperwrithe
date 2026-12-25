// The miner's lamp, and what lives by it. In a room whose foes go by light (`r.drawn`: the dark levels of the Whispering Mines) nothing down there knows a man from
// a prop: it knows a light. So his lamp shows him the way and brings them to him, before any other light. A tap of DOWN covers it: then they lose him, he sees no further than his arm,
// and he may go by one of them close enough to be breathed on (it does him no harm to brush against) so long as he strikes no blow and does not stand about: most of a second of him, and it has him.
// A lamp on the wall struck alight (`wick` in src/minework.js) is a light too: while his own is covered they go to that, and stand about under it till it is out.
//   save.davy     he has taken a lamp off the rack at the pit's eye. (The Soul Lantern, if he has come back with it, is covered the same way)
import { G } from './state.js';
import { held, pressed } from './input.js';
import { sfx } from './audio.js';
const { abs, hypot } = Math;
export const hasLamp = () => !!(G.save && (G.save.davy || G.save.abil.lantern)), hooded = () => !!(G.room && G.room.drawn && G.player && G.player.hood && hasLamp());
// how far the light he carries reaches in the dark (src/main.js)
export function lampR() { const p = G.player, own = G.save.abil.lantern ? 130 : G.save.davy && G.room.area === 'mines' ? 104 : 46, want = hooded() ? 34 : own; p.lampR = p.lampR === undefined || p.lampIn !== G.roomId ? want : p.lampR + (want - p.lampR) * 0.2; p.lampIn = G.roomId; return Math.round(p.lampR); }
// before he moves: a tap of DOWN, let go of again before he has done anything else, covers the lamp or bares it
export function stepLamp() {
  const p = G.player; if (!p || p.dead || !G.room.drawn || !hasLamp()) { if (p) p.hood = false; return; }
  if (pressed.down && p.onGround && !p.atk) p.tapT = 1; else if (p.tapT > 0) {
    if (held.jump || held.left || held.right || held.attack || p.atk || !p.onGround || p.state === 'slide' || ++p.tapT > 13) p.tapT = 0; else if (!held.down) { p.tapT = 0; p.hood = !p.hood; sfx('clank'); }
  }
}
// what a foe of such a room makes for: a light it can see (e.mark: him, or a lamp on the wall), or nothing
export function drawnBy(e) {
  const p = G.player, dx = abs(p.x - e.x), dy = abs(p.y - e.y), dark = hooded(), far = !hasLamp() ? 118 : dark ? (p.atk ? 104 : 50) : 250, gone = Math.min(4, G.tick - (e.sniffT ?? G.tick)); e.sniffT = G.tick; let him = dx < far && dy < (dark ? 44 : 112);
  if (e.flash > 0) e.sniff = 120;   // (struck, it knows who struck it)
  if (dark && !p.atk) { e.sniff = him ? (e.sniff || 0) + gone : Math.max(0, (e.sniff || 0) - gone * 0.5); him = him && e.sniff > 40; if (!him) e.softT = Math.max(e.softT || 0, G.tick + 5); } else if (dark && him) e.sniff = 120;
  if (him && !dark) e.knew = G.tick; else if (!dark && e.knew !== undefined && G.tick - e.knew < 110 && dx < 420) him = true;
  let best = null, bd = 1e9; if (!him) for (const g of G.gins || []) if (g.k === 'wick' && g.lit > 0) { const d = hypot(g.x * 16 + 8 - e.x, (g.fl * 16 - e.y) * 1.5); if (d < 340 && d < bd) { bd = d; best = g; } }
  if (best) { e.mark = best.at; if (bd < 16) e.cd = Math.max(e.cd || 0, 12); return true; }
  e.mark = null; return him;
}
