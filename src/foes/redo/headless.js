// The Headless Courtier, remade (painted by tools/art/foes/redo/spectres/headless.mjs). As he did, he floats low, and bowls his head at him along the floor; it rolls back to
// his arms. Till then he is blind: he stops, listens, and blunders at the place where he heard him last. Keep moving and he finds nobody. New:
//   bow      he lets the head down by its queue, swings it, and makes his bow, and round it comes over his arm at the height of a man's face. Down
//   guard    the head held out before him in both hands: one light blow is caught in its teeth
import { own, play, rest, begin, set, slow, sgn, reach } from './_own.js';
import { bonus } from '../_beats.js';
const HEAD = set('headless', 'head', 6), out = (e) => e.ball && !e.ball.dead, GROPE = [-4, -46, 34, 40];
// it rolls (falls off ledges, turns at walls), slows, and rolls back to the arms that bowled it; its owner killed, it comes to rest by his coat
function roll(s, F) {
  const e = s.owner; if (!e || e.dead) { s.dead = true; return; }
  const f = F.floorAt(s.x, s.y - 6, s.y + 6 + Math.max(0, s.vy)); if (f !== null) { s.y = f - 6; s.vy = 0; } else s.vy = Math.min(4, s.vy + 0.25);
  if (F.solid(s.x + Math.sign(s.vx) * 7, s.y - 2)) { s.vx = -s.vx; F.sfx('thud'); }
  s.turn = (s.turn || 0) + s.vx; s.fr0 = 0; const n = ((Math.floor(s.turn / 6) % 6) + 6) % 6; s.frames = [HEAD[n]]; s.flip = false;
  if (e.dying) { s.vx *= 0.94; s.r = -99; s.life = Math.max(s.life, s.t + 9); return; }
  if (s.t < 60) s.vx *= 0.995; else { const d = e.x - s.x; s.vx = F.clamp(s.vx + Math.sign(d) * 0.12, -2.6, 2.6); if (Math.abs(d) < 10) s.dead = true; }
}
const settle = (e, F, k = 0.85) => { e.vx *= k; e.vy = F.clamp((F.p.y - 2 - e.y) * 0.1, -2.2, 2.2); F.move(e); };
const lost = (e, F) => { play(e, F, 'listen'); e.run = 0; e.vx = 0; };
export default own('headless', {
  ring: 'clang', fell: 'groan', lands: 'step', wide: 12, guard: { odds: 0.28, r: 60 },
  each(e) { e.harmless = /^(listen|blunder|empty|catch|bowl|bow)$/.test(e.state); },
  hit(e, dmg, a, F) { if (!out(e)) return; bonus(e, F, dmg, a, 0.4); if (e.hp <= dmg) return true; F.releaseToken(e); play(e, F, 'reel', 'hurt'); e.kb = sgn(e.x - F.p.x) * 1.2; return true; },   // (without his eyes he takes it badly)
  ev(e, F, v, x, y) { if (v !== 'head') return; const s = F.shoot(e, { x, y, vx: e.face * 2.8, vy: 0, r: 5, life: 300, ghost: true, pierce: true, token: true, frames: HEAD, dur: 5, flip: false, think: roll }); if (s) { s.owner = e; e.ball = s; } },
  bowl(e, F) { settle(e, F); if (F.done(e)) { F.releaseToken(e); if (out(e)) play(e, F, 'empty'); else rest(e, F, 40); } },
  empty(e, F) { settle(e, F, 0.8); if (F.done(e)) lost(e, F); },
  listen(e, F) {
    if (!out(e)) { play(e, F, 'catch'); return; } settle(e, F, 0.8); e.run++;
    if (e.run === 14) { e.lastX = F.p.x; F.face(e); F.telegraph(e, 'glint', 26, { hold: false }); }
    if (e.run > 40) { play(e, F, 'blunder'); e.run = 0; e.dir = Math.sign(e.lastX - e.x) || e.face; e.face = e.dir; F.sfx('groan'); }
  },
  blunder(e, F) {
    if (!out(e)) { play(e, F, 'catch'); return; } e.run++; e.vx = e.dir * Math.min(3, 1 + e.run * 0.2); e.vy *= 0.8; F.move(e);
    if (!e.hd && F.strike(e, GROPE, Math.ceil(F.st(e).atk * 0.8))) e.hd = true;
    if ((e.x - e.lastX) * e.dir > 26 || e.run > 70) { lost(e, F); e.run = -12; }
  },
  catch(e, F) { slow(e, F, 0.85); if (F.done(e)) { e.ball = null; rest(e, F, F.irnd(60, 100)); } },
  bow(e, F) { settle(e, F, 0.8); if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  die(e, F) { if (out(e)) play(e, F, 'fallen', 'death'); },
  free(e, F) {
    if (out(e)) { lost(e, F); return; }   // knocked out of it with his head still abroad
    const p = F.p, s = Math.sign(e.x - p.x) || 1, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), nigh = e.ncd <= 0 && e.cd < 30; F.fly(e, p.x + s * reach(F, s, nigh ? 46 : 90), p.y, 0.05, 1);
    const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e); if (e.cd > 0) return;
    if (e.ncd <= 0 && d < 58 && dy < 12 && begin(e, F, 'bow', 'melee', 200, F.irnd(420, 640))) return;
    if (d < 160 && dy < 66 && F.seen(e, 4)) begin(e, F, 'bowl', 'ranged');
  },
});
