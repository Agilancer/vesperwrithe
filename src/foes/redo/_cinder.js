// What the Cinder Quarter's common folk share (burnt.js, ashrisen.js, pitchlobber.js; painted by tools/art/foes/redo/cinder/). The
// drill is the city's thieves' (_thieves.js: idle, walk, a clip's tell, blow and events, a guard on its own clock); the distances,
// rests and reach are their old families' (src/foes/citydead.js, src/foes/cutpurses.js). To a man's table four things are added:
//   soft(e, F)    -> true while it does no harm to walk into him
//   ghost(e, F)   -> true while there is nothing there to strike
//   flame        what burns on him (src/flames.js)
//   weak(e, dmg, a, F)   what a blow costs him over its own damage
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { thief, play, close, rest } from './_thieves.js';
export * from './_thieves.js';
export const folk = (kind, B, stats = {}) => { const base = thief(kind, B, stats); return { ...base, flame: B.flame,
  think(e, F) { base.think(e, F); if (B.soft && B.soft(e, F)) e.harmless = true; if (B.ghost && B.ghost(e, F)) e.untargetable = true; },
  hit(e, dmg, a, F) { const was = e.state, r = base.hit(e, dmg, a, F); if (r && B.weak && was !== 'death') { const n = B.weak(e, dmg, a || {}, F); if (n) e.hp -= Math.min(n, Math.max(0, e.hp - dmg)); } return r; },
}; };
// a picture of his own left lying in the world: its keys run at `dur`, the last one stays
export function drawSet(ctx, s, sx, sy, F) { const n = s.set.length, i = Math.floor(s.t / (s.dur || 5)); F.drawFrame(ctx, s, s.set[s.once ? Math.min(n - 1, i) : i % n], sx, sy, s.flip || s.vx < 0, null); }
export const floorBelow = (F, x, y, d = 200) => F.floorAt(x, y - 30, y + d);
// a floor that burns: [x - w/2, y - hh, w, hh] hurts once every thirty ticks
export function burning(s, F) {
  s.vx = s.vy = 0; s.g = 0; if (s.t % 30 === 0) s.hd = false; const p = F.p; if (s.hd || p.dead) return;
  if (p.x - 6 < s.x + s.w / 2 && p.x + 6 > s.x - s.w / 2 && p.y - 54 < s.y && p.y > s.y - s.hh) { F.hurt(s.dmg2, s.x); s.hd = true; }
}
// a lobbed missile's velocity, to come down at (tx, ty): vx px a tick, g what pulls it down
export function lobAt(F, x, y, vx, g, tx = F.p.x, ty = F.p.y) { const T = F.clamp(Math.abs(tx - x) / vx, 14, 80); return [(tx - x) / T, F.clamp((ty - y - 0.5 * g * T * T) / T, -7, 2)]; }
// the dead come right up to a man, to an arm's length of him (r is their reach: they stop a pixel short of it, clear of his coat), and
// stand there between blows; true while they walk
export function nigh(e, F, r) {
  const adx = Math.abs(F.dx(e)); if (e.state === 'idle' && !(e.wait > 0) && adx > r + 3 && adx < r + 14) { F.face(e); if (play(e, F, 'walk')) return true; }
  if (e.state === 'idle' && e.cd > 0 && (adx < 23 || (e.anim === 'back' && adx < 26))) { F.face(e); if (F.nudge(e, -e.face * 0.5)) { e.want = 0; if (e.anim !== 'back') F.anim(e, 'back', true); return false; } }   // a blow has carried them on to him: they shuffle off again
  if (e.state === 'idle' && e.anim === 'back' && !(e.wvT > 0)) F.anim(e, 'idle', true);
  const near = adx < r - 2; if (near && e.wait > 0) e.wait = 1;   // the footwork keeps him off, never in; none while he comes on, and too near he only stands: the dead do not hop back
  const go = !near && close(e, F, e.wait > 0 ? r + 15 : r + 3); if (near && e.state === 'walk') rest(e, F); e.want = go || near ? 0 : r + 15; return go;
}
