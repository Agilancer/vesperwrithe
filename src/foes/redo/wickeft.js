// The Wick Eft, remade (painted by tools/art/foes/redo/smallbeasts/wickeft.mjs): a newt of old wax whose spine is a candle's wick.
//   attack  the old bite: head up, mouth wide, held; then it springs its own length, a tongue of fire before the teeth. A step back, or a jump
// and two things of its own, both of them out of its tail:
//   coil    down flat with its flame laid back, held; then dash: it runs straight at you and through, a flame of its own wax dropped at every
//           few steps, each burning half a second. Over it with a jump. Then it skids, and has to get its breath
//   shed    swung at, once in its life, it leaves you its tail: the blow finds only that, and the eft is off out of reach. The tail burns
//           where it lies for a moment. Without it, it has no fire to run with, and no second tail
import { folk, close, play, rest, force, reach, level, through, swungAt, clear, set, dmgOf, burning, floorBelow, sgn } from './_cinder.js';
const FLAME = set('wickeft', 'flame', 7), TAIL = set('wickeft', 'tail', 6), WAX = ['#ffd84a', '#f07818', '#8c2c10'];
// it burns between its first key and its last two: what is only catching, or going out, does no harm
const flame = (s, F) => { s.vx = s.vy = s.g = 0; if (s.t > 7 && s.t < 32) burning(s, F); }, drawFlame = (ctx, s, sx, sy, F) => { const t = s.t, i = t < 4 ? 0 : t < 8 ? 1 : t < 32 ? 2 + (((t - 8) >> 2) % 3) : t < 37 ? 5 : 6; F.drawFrame(ctx, s, FLAME[i], sx, sy, s.flip, null); };
const tail = (s, F) => { s.vx = s.vy = s.g = 0; if (s.t > 8 && s.t < 58) burning(s, F); }, drawTail = (ctx, s, sx, sy, F) => { const t = s.t, i = t < 58 ? (t >> 2) % 3 : t < 64 ? 3 : t < 70 ? 4 : 5; F.drawFrame(ctx, s, TAIL[i], sx, sy, s.flip, null); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CUT = { idle: 1, walk: 1, attack: 1, hurt: 1, death: 1, jump: 1, land: 1 };
const base = folk('wickeft', {
  poise: 0.01,
  init(e, F) { e.shed = false; e.dashT = 0; e.ncd = F.irnd(10, 50); e.gcd = F.irnd(150, 260); },   // it opens with its run, while it has a tail to run with
  soft: (e) => e.state !== 'idle' && e.state !== 'walk',
  free(e, F) {
    const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack') - 5;
    if (!e.shed && swungAt(e, F, 0.7, 66)) { F.face(e); if (play(e, F, 'shed')) return; }
    if (!e.shed && e.ncd <= 0 && e.cd <= 16 && adx > 46 && adx < 128 && level(e, F, 16, 12) && F.seen(e) && clear(e, F, F.dx(e)) && F.claimToken(e, 1, 150, 'melee')) { F.face(e); if (play(e, F, 'coil')) { e.ncd = F.irnd(320, 460); e.cd = 104; return; } }
    if (close(e, F, r - 4)) return; e.want = 0; F.face(e);
    if (e.cd <= 0 && adx <= r + 7 && level(e, F, 24) && F.seen(e) && play(e, F, 'attack')) e.cd = 100;
  },
  // through him and a length past, from wherever it began
  coil(e, F) { if (F.done(e)) { force(e, F, 'dash'); e.by = 1; e.dashT = clamp(Math.ceil((Math.abs(F.dx(e)) + 36) / 3), 30, 54); F.sfx('dash'); } },
  dash(e, F) { e.harmless = true; if (--e.dashT <= 0 || e.bump) { force(e, F, 'skid'); e.by = 0; } },
  shed(e, F) { if (F.done(e)) { e.face = -sgn(F.dx(e)); force(e, F, 'bolt'); e.dashT = 30; e.by = 1; } },
  bolt(e, F) { e.harmless = true; if (--e.dashT <= 0 || e.bump) { e.by = 0; F.face(e); rest(e, F, 34); } },
  turn(e, a, F) { return !a.quiet && e.state === 'shed' && !through(a); },
  ev(e, F, n, x) {
    if (n === 'drip') { const y = floorBelow(F, e.x - e.face * 10, e.y, 12); if (y !== null && Math.abs(F.p.x - e.x + e.face * 10) >= 18) F.shoot(e, { x: e.x - e.face * 10, y, w: 10, hh: 9, r: -999, ghost: true, draw: drawFlame, think: flame, life: 42, dmg: 0, dmg2: dmgOf(e, F, 0.5), flip: e.face < 0 }); }
    else if (n === 'drop') { e.shed = true; const y = floorBelow(F, x, e.y, 16); if (y !== null) F.shoot(e, { x, y, w: 18, hh: 9, r: -999, ghost: true, draw: drawTail, think: tail, life: 92, dmg: 0, dmg2: dmgOf(e, F, 0.5), flip: e.face > 0 }); F.sfx('squelch'); F.debris(x, e.y - 6, 3, WAX); }
    else if (n === 'spurt') F.sfx('hiss'); else if (n === 'stamp') { F.spawnFx('dust', e.x + e.face * 12, e.y); F.sfx('step'); } else if (n === 'cry') F.sfx('squeal'); else if (n === 'out') F.sfx('hiss');
    return true;
  },
}, { agile: false });
// its tail gone, every clip has its own keys without one
export default { ...base, draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy, e.shed && CUT[e.anim] ? e.anim + 'Cut' : e.anim); } };
