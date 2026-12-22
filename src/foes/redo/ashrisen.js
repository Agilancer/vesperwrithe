// The Ash-risen, remade (painted by tools/art/foes/redo/cinder/ashrisen.mjs): the ash kept the shape of her. She comes up only out of
// earth, blind, her hands before her.
//   attack  one long arm straight up over her, held, and down it comes: a step back, or a jump
// and two things of her own:
//   sweep   down on her knees, both arms drawn back along the floor: the near one sweeps it, and a breath later the far one. Jump each,
//           or stand out of her reach; between the two and after them she is on her knees
//   veil    beside you, between blows, she may draw the shawl over her eyes and cross her arms, going grey from the hem up, the ash
//           running off her: a light blow then only bursts it, and she stands a step
//           further back in the cloud. A heavy blow, an element, or waiting half a second for her to gather herself: none of it is lost
import { folk, nigh, play, rest, force, reach, level, through, clear, set, drawSet, sgn } from './_cinder.js';
const GONE = set('ashrisen', 'gone', 4), FLAKE = ['#a8a0a4', '#7e7680'];
const still = (s) => { s.vx = s.vy = 0; };
export default folk('ashrisen', {
  poise: 0.15,
  flame: { smoulder: true, embers: 0.035, at: [[3, -52, 3], [-2, -40, 5], [0, -26, 5]] },
  init(e, F) { e.fk = 0; if (e.spawned === 'earth') { force(e, F, 'rise'); F.face(e); e.harmless = true; } },
  soft: (e) => e.state === 'rise' || e.state === 'scatter',
  ghost: (e, F) => e.state === 'scatter' && F.frame(e) > 0 && F.frame(e) < 4,
  rise(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 40)); },
  free(e, F) {
    const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (e.gcd <= 0 && e.cd > 14 && adx < 58 && level(e, F)) { F.face(e); if (play(e, F, 'veil')) { e.gcd = F.irnd(220, 340); return; } }
    if (nigh(e, F, r)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r + 4) { const low = e.ncd <= 0 && level(e, F, 14, 12); if (play(e, F, low ? 'sweep' : 'attack')) { e.cd = F.irnd(70, 102); if (low) e.ncd = F.irnd(320, 480); } }
  },
  caught(e, F) { F.spawnFx('burst', F.p.x, F.p.y - 30); },
  turn(e, a, F) { const i = F.frame(e); if (e.state !== 'veil' || i < 1 || i > 3 || through(a)) return false; force(e, F, 'scatter'); F.sfx('hiss'); return true; },
  ev(e, F, n) {
    if (n === 'back') { const s = sgn(e.x - F.p.x); F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, set: GONE, once: true, dur: 6, flip: e.face < 0, draw: drawSet, think: still, life: 27, dmg: 0 }); for (const d of [40, 26, 14]) if (clear(e, F, s * d)) { e.x += s * d; break; } F.face(e); return true; }
    if (n === 'knees') { F.spawnFx('dust', e.x, e.y); return true; }
  },
  // ash comes off her as she goes: four flakes at most, each a shape, straight down but for her own moving
  each(e, F) {
    const L = e.flakes || (e.flakes = []); for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; q.t++; q.y += 0.42; q.x += q.v; q.v *= 0.96; if (q.t > 58 || q.y > e.y - 1) L.splice(i, 1); }
    if (e.state !== 'idle' && L.length < 4 && ++e.fk > 15 && e.state !== 'rise' && F.seen(e, 20)) { e.fk = 0; const k = F.G.tick % 3; L.push({ x: e.x + e.face * [-7, 14, 2][k], y: e.y - [38, 34, 22][k], v: -e.face * 0.12, t: 0, k }); }
  },
  draw(ctx, e, sx, sy) { if (!e.flakes || e.dying) return; for (const q of e.flakes) { const x = Math.round(sx + q.x - e.x), y = Math.round(sy + q.y - e.y); ctx.fillStyle = FLAKE[0]; ctx.fillRect(x, y, 2, 1); ctx.fillStyle = FLAKE[1]; ctx.fillRect(x + (q.k & 1), y + 1, q.k ? 2 : 1, 1); } },
}, { agile: false });
