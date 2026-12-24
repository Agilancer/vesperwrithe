// The Bracken Ram, remade (painted by tools/art/foes/redo/lycans/brackenram.mjs). He keeps his post, marches at you, butts,
// tosses and springs back out of your blade as he always did. And two things of his own:
//   stamp  he tears at the ground three times and comes down on it with both feet, and the bracken's roots come up out of
//          it in a row before him, one after another, a short way. They are low: jump them. None comes up in a wall, over
//          water, past an edge, or under a man who is already in the air
//   charge from a way off, every other time: head down and straight on. He does not turn, and a wall stops him dead
//   guard  he turns the horn to you, and light blows from in front ring off it. A heavy blow, fire, or a blow from behind
//          goes through, and it ends when it ends, however you beat on it
import { fresh, through, hears, boxes } from './_lycans.js';

const ROOT = Array.from({ length: 6 }, (_, i) => `rd_brackenram_s_root_${i}`), RT = [6, 3, 5, 6, 4, 4], RLEN = RT.reduce((a, b) => a + b, 0), LIVE = [6, 18];
const BITS = ['#825e63', '#ab8674', '#5d3c51', '#576f49', '#713f39'];   // fleece, bracken and earth
const play = (e, F, anim) => { e.state = anim; e.key = -1; e.seenF = -1; e.hd = false; F.anim(e, anim, true); };
const release = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; e.still = 0; play(e, F, 'idle'); };
// a step of his own way: never into a wall, never past an edge
function move(e, F, dx) {
  const k = F.st(e), x = e.x + dx; if (!dx) return true;
  return !F.wallAt(x, e.y, k.w, k.h) && F.floorAt(x + Math.sign(dx) * k.w, e.y - 3, e.y + 4) !== null && F.nudge(e, dx);
}
const wet = (F, x) => (F.G.room.liquids || []).some((l) => !l.wade && x >= l.x0 * F.TILE - 4 && x < (l.x1 + 1) * F.TILE + 4);
// one clump of roots at x: a crack in the ground, out of it, held a moment, and gone
function root(e, F, x, y) {
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, life: RLEN - 1, r: 1, dmg: 0, gx: x, gy: y, flip: F.rnd(0, 1) < 0.5 }), dmg = Math.ceil(F.st(e).atk * 0.75);
  s.think = (q) => { const p = F.p; q.x = q.gx; q.y = -150; if (!p.onGround && Math.abs(p.x - q.gx) < 30) q.spare = true; if (q.t === LIVE[0]) F.debris(q.gx, q.gy - 3, 3, F.st(e).bits); if (q.spare || q.hd || q.t < LIVE[0] || q.t > LIVE[1] || p.dead) return; if (Math.abs(p.x - q.gx) < 16 && p.y > q.gy - 16 && p.y < q.gy + 12) { q.hd = true; F.hurt(dmg, q.gx - e.face * 8); } };
  s.draw = (ctx, q, sx, sy, K) => { let t = q.t, i = 0; while (i < 5 && t >= RT[i]) t -= RT[i++]; K.drawFrame(ctx, q, ROOT[i], q.gx - (q.x - sx), q.gy - (q.y - sy), q.flip, null); };
}
function roots(e, F) {
  const s0 = e.face; let x = e.x + s0 * 24, y = e.y, n = 0;
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, life: 60, r: 1, dmg: 0, draw() {} });
  s.think = (q) => {
    q.y = -150; if (e.dead || e.dying) { q.dead = true; return; } if (q.t % 4 !== 1) return; if (++n > 7) { q.dead = true; return; }
    x += s0 * 17; const f = F.floorAt(x, y - 14, y + 14); if (f === null || F.wallAt(x, f, 6, 24, 4) || wet(F, x) || x < 12 || x > F.G.rw - 12) { q.dead = true; return; } y = f;
    if (!F.p.onGround && Math.abs(F.p.x - x) < 28) return; root(e, F, x, y); if (n % 3 === 1) F.sfx('knock');
  };
}
// the drawing leads: his way over the ground, his tells, his blows and what they do go by its frames
function cast(e, F) {
  const a = F.an(e), k = F.st(e), j = F.frame(e), i = fresh(e, F);
  if (i >= 0) {
    let st = a.adv ? a.adv[i] : 0; const on = (F.p.x - e.x) * e.face; if (st > 0 && on > 0 && CHARGE.test(e.anim)) st = Math.min(st, Math.max(0, on - 34));   // the horns stop on his belt: he never stands in the man
    const dx = e.face * st; if (dx && !move(e, F, dx) && e.anim === 'march') { e.stuck = e.t + 24; return release(e, F, Math.min(e.cd, 13)); }   // no way on: he stands a moment before he tries again, and his rest runs on
    if (e.anim === 'march' && (i === 1 || i === 5)) F.spawnFx('dust', e.x + e.face * 6, e.y - 1);
    const c = a.cue && a.cue[i]; if (c) F.telegraph(e, c[4] >= 18 ? 'heavy' : 'glint', c[4], { tip: c.slice(0, 4), hold: false });
    if (a.strikes && a.strikes[i] && !a.strikes[i - 1]) { F.sfx('swing'); }
    const v = a.ev && a.ev[i]; if (v === 'paw') { F.spawnFx('dust', e.x + e.face * 6, e.y); F.sfx('grind'); }
    if (v === 'stamp') { F.sfx('slam'); F.shake(4); F.spawnFx('dust', e.x + e.face * 14, e.y); F.debris(e.x + e.face * 20, e.y - 3, 6, k.bits); roots(e, F); }
  }
  const S = a.strikes && a.strikes[j]; if (S && !e.hd) for (const b of S) if (F.strike(e, b)) { e.hd = true; break; }
}
const room = (e, F, k) => { const x = e.x - 44 * e.face; return !F.wallAt(x, e.y, k.w, k.h) && F.floorAt(x, e.y - 4, e.y + 4) !== null; };
function guard(e, F) { F.face(e); play(e, F, 'guardin'); e.guardT = e.t + F.irnd(52, 74); e.guardCd = F.irnd(230, 320); }
const GUARD = /^guard(in|hit)?$/, CHARGE = /^(butt|toss)$/;
const BREATH = 156;   // chest to chest after a blow he stands and blows a good while: it is the man's turn. One who steps away has him back at his old pace
const STILL = 45, FRET = 38;   // but he never stands like a post: when he has stood so long, with rest enough left for it, he shakes his horns and shifts a foot (`fret`: no blow, no tell)

export default {
  kind: 'brackenram', stats: { bits: BITS },
  init(e, F) { e.home = e.x; e.esc = Infinity; e.cd = 24; e.evade = 65; e.turn = 0; e.still = 0; e.runAt = 0; e.anchored = true; boxes(e, F); play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const k = F.st(e), d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), a = e.anim;
    if (e.evade > 0) e.evade--; if (e.guardCd > 0) e.guardCd--; if (e.stampCd > 0) e.stampCd--;
    if (GUARD.test(a)) {
      if (e.t >= e.guardT) play(e, F, 'guardout'); else if (a !== 'guard' && F.done(e)) play(e, F, 'guard'); return cast(e, F);   // its own clock first: no rain of blows can hold it up
    }
    if (a !== 'idle' && a !== 'march' && a !== 'fret') {
      if (!F.done(e)) return cast(e, F);
      release(e, F, a === 'dodge' ? (e.cd > k.cool ? Math.min(e.cd, 130) : 5) : a === 'hurt' ? 10 : a === 'guardout' ? Math.min(e.cd, 8) : CHARGE.test(a) && d < 44 ? BREATH : a === 'stamp' && d < 60 ? 124 : k.cool);
      if (a === 'hurt' && !(e.guardCd > 0) && d < 90 && dy < 30 && F.rnd(0, 1) < 0.4) return guard(e, F);
    }
    if (e.cd > 0) e.cd--; if (d > 60 && e.cd > k.cool) e.cd = k.cool;
    if (F.p.dead || dy > 112 || !F.seen(e, 38)) { if (e.anim !== 'idle') play(e, F, 'idle'); return; }
    const f0 = e.face; F.face(e); if (f0 !== e.face) { e.tn = F.G.tick; if (a === 'fret') play(e, F, 'idle'); }
    if (e.evade <= 0 && d < 72 && (F.p.atk || d < k.w + 17) && room(e, F, k)) { e.heard = F.p.atk; e.evade = 145; play(e, F, 'dodge'); F.spawnFx('dust', e.x, e.y); F.sfx('swing'); return; }
    if (e.did && hears(e, F, 92, 0.5)) return guard(e, F);
    if (!e.cd && F.seen(e) && dy < 14 && d > 76 && d < 190 && e.t >= e.runAt && F.act(e, 'charge', { anim: 'butt', dash: 3.6, charge: 44, wind: 30, tell: 'heavy', stick: 20, wall: 66, cd: k.cool, after: (q) => play(q, F, 'idle') })) { e.runAt = e.t + F.irnd(240, 330); return; }
    if (!e.cd && F.seen(e) && e.did && F.p.onGround && dy < 14 && d > 45 && d < 136 && !(e.stampCd > 0) && F.claimToken(e, 1, 148, 'melee')) { e.stampCd = F.irnd(300, 420); play(e, F, 'stamp'); return cast(e, F); }
    if (!e.cd && dy < 58 && d <= k.reach && F.seen(e) && F.claimToken(e, 1, 148, 'melee')) { play(e, F, k.drill[e.turn++ % k.drill.length]); return cast(e, F); }
    if (d > 60 && !(e.stuck > e.t) && dy < 66 && d < 295 && (e.x - e.home) * e.face < 122) { if (e.anim !== 'march' || e.heading !== e.face) { e.heading = e.face; play(e, F, 'march'); } return cast(e, F); }
    if (e.anim === 'fret') { if (F.done(e)) { e.still = 0; play(e, F, 'idle'); } return cast(e, F); }
    if (e.anim !== 'idle') { e.still = 0; play(e, F, 'idle'); } else if (++e.still >= STILL && e.cd >= FRET && F.p.onGround) { e.still = 0; play(e, F, 'fret'); } cast(e, F);
  },
  hit(e, dmg, a, F) {
    if (e.anim === 'dodge' && F.frame(e) >= 2 && F.frame(e) <= 4) return false;
    if (GUARD.test(e.anim) && a && !a.quiet) { if (!through(e, a, F)) { if (e.t < e.guardT) play(e, F, 'guardhit'); return false; } e.guardCd = 260; if (dmg && e.hp > dmg) { e.staggerUntil = F.G.tick + 88; play(e, F, 'hurt'); } return; }
    if (!dmg || (a && a.quiet) || !/^(idle|march|fret|guardout)$/.test(e.anim) || e.staggerUntil > F.G.tick) return;
    e.staggerUntil = F.G.tick + 88; play(e, F, 'hurt');
  },
  die(e, F) { release(e, F, 0); play(e, F, 'death'); e.harmless = true; e.vx = 0; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (i === 4) F.sfx('thud'); if (i === 7) { F.spawnFx('dust', e.x - 12, e.y); F.spawnFx('dust', e.x + 14, e.y); F.shake(2); F.sfx('thud'); } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { const k = F.G.tick - (e.tn ?? -99); if (k >= 0 && k < 8 && !e.dying && /^(idle|march)$/.test(e.anim)) F.drawFrame(ctx, e, `rd_brackenram_turn_${k >> 2}`, sx, sy); else F.drawAnim(ctx, e, sx, sy); },
};
