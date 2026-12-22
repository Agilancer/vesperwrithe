// The Pitch-thrower, remade (painted by tools/art/foes/redo/cinder/pitchlobber.mjs): firing streets is his trade. He keeps his distance.
//   attack  a lit pot swung far back at the end of his arm and lobbed; the floor burns where it breaks. It can be struck out of the air
// and two things of his own:
//   fire    he turns the hose on the floor under you: pitch, black and harmless, until he has drawn the match back over his shoulder and
//           thrown it after. Step off it. Struck down before the match has left his hand, he leaves it only wet
//   bar     swung at, he may shut the two gauntlets before his breast: one light blow is shoved off and he hops back out of it. A heavy
//           blow, an element, or one from behind goes through
// Behind him is the still: a blow there bursts a seam, costs him half as much again and always staggers him.
import { folk, play, rest, force, close, level, flee, swungAt, inFront, through, set, dmgOf, drawSet, floorBelow, burning, lobAt, sgn } from './_cinder.js';
const POT = set('pitchlobber', 'lit', 8), WET = set('pitchlobber', 'wet', 3), BURN = set('pitchlobber', 'burn', 4), GOUT = set('pitchlobber', 'gout', 3), MATCH = set('pitchlobber', 'match', 2), T = 16;
function breaks(s, F) {
  const f = floorBelow(F, s.x, s.y - 8, 40); if (f === null) return; F.sfx('thud'); F.spawnFx('burst', s.x, f - 4);
  F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, set: BURN, dur: 5, draw: drawSet, think: burning, life: 150, dmg2: s.dmg, w: 26, hh: 14 });
}
// the pitch on the floor: it spreads, lies there black, and dries; lit, it burns
function lies(s, F) { s.vx = s.vy = 0; if (!s.lit) return; s.set = BURN; s.once = false; s.think = burning; s.t = 0; s.life = 110; F.sfx('hiss'); F.spawnFx('burst', s.x, s.y - 5); burning(s, F); }
// what harms no one yet goes out without the engine's flash of a blow leaving the hand
const quiet = (e, F, o) => { const s = { t: 0, vx: 0, vy: 0, g: 0, atlas: e.atlas, from: e, ghost: true, token: true, r: -999, dmg: 0, draw: drawSet, ...o }; (F.G.foeShots ||= []).push(s); return s; };
const spray = (e, F, x, y, tx, ty) => { const g = 0.2, n = 13; quiet(e, F, { x, y, vx: (tx - x) / n, vy: (ty - y - 0.5 * g * n * n) / n, g, set: GOUT, once: true, dur: 5, life: n - 1 }); };
export default folk('pitchlobber', {
  poise: 0.1,
  init(e) { e.pool = null; },
  // the stream itself: a drop every other tick while the nose is open, to and fro over the pool
  each(e, F) { const q = e.pool; if (e.state === 'fire' && q && !q.dead && e.at > 27 && e.at < 45 && e.at % 2) spray(e, F, e.x + e.face * 27, e.y - 17, q.x + [0, 8, -7, 13, -12][((e.at - 29) / 2) % 5 | 0], q.y); },
  free(e, F) {
    const adx = Math.abs(F.dx(e));
    if (swungAt(e, F, 0.42, 80)) { F.face(e); if (play(e, F, 'bar')) { e.gcd = F.irnd(200, 300); return; } }
    if (adx < 60 && !e.cornered) { flee(e, F, F.irnd(28, 50)); return; }
    if (adx > 200) { close(e, F, 190); return; }
    if (e.state === 'walk') rest(e, F); F.face(e);
    if (e.cd <= 0 && level(e, F, 100, 80)) {
      const hose = e.ncd <= 0 && adx > 58 && adx < 132 && level(e, F, 12, 12) && F.p.onGround;
      if (play(e, F, hose ? 'fire' : 'attack')) { e.cd = F.irnd(110, 160); if (hose) e.ncd = F.irnd(320, 480); }
    }
  },
  shove(e, F) { if (F.done(e)) { rest(e, F, Math.max(e.cd, 24)); F.hopBack(e); } },
  ev(e, F, n, x, y) {
    if (n === 'pot') { const g = 0.16, [vx, vy] = lobAt(F, x, y, 2.6, g); F.shoot(e, { x, y, vx, vy, g, r: 4, token: true, set: POT, dur: 4, draw: drawSet, parry: true, life: 160, dmg: dmgOf(e, F, 0.7), onEnd: breaks }); F.sfx('swing'); return true; }
    if (n === 'spout') {   // where he stands now, if there is floor there at about this height
      const d = F.clamp((F.p.x - e.x) * e.face, 54, 132), tx = e.x + e.face * d, f = F.floorAt(tx, e.y - 24, e.y + 24); e.pool = null; F.sfx('hiss'); if (f === null || F.solid(tx, f - 12)) return true;
      e.pool = quiet(e, F, { x: tx, y: f, set: WET, once: true, dur: 7, draw: (c, s, sx, sy, H) => { if (s.t > 8 || s.lit) drawSet(c, { ...s, t: s.lit ? s.t : s.t - 9 }, sx, sy, H); }, think: lies, life: 190, dmg2: dmgOf(e, F, 0.7), w: 34, hh: 14 }); spray(e, F, x, y, tx, f); return true;
    }
    if (n === 'match') { const q = e.pool; e.pool = null; F.sfx('swing'); if (q && !q.dead) { const g = 0.14; F.shoot(e, { x, y, vx: (q.x - x) / T, vy: (q.y - 3 - y - 0.5 * g * T * T) / T, g, r: -999, ghost: true, token: true, set: MATCH, dur: 3, draw: drawSet, life: T - 1, dmg: 0, onEnd: () => { if (!q.dead) q.lit = 1; } }); } return true; }
  },
  turn(e, a, F) { if (e.state !== 'bar' || F.frame(e) > 1 || !inFront(e, F) || through(a)) return false; force(e, F, 'shove'); F.sfx('clang'); return true; },
  weak(e, dmg, a, F) {
    if (a.quiet || a.echo || inFront(e, F)) return 0; const n = Math.max(1, Math.ceil(dmg * 0.5)), s = sgn(e.x - F.p.x);
    F.sfx('clang'); for (const k of [0, 1]) spray(e, F, e.x - s * 14, e.y - 38, e.x - s * (30 + 14 * k), e.y); if (e.ground && e.hp - dmg - n > 0) { e.pz = 0; force(e, F, 'hurt'); e.kb = s * 2; e.cd = Math.max(e.cd, 24); }
    F.number(e.x + s * 10, e.y - 66, n, '#ffb35a'); return n;
  },
}, { style: 'agile' });
