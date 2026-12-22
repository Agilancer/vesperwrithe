// The Thorn Reeve, remade (painted by tools/art/foes/redo/thornreeve/thornreeve.mjs). The Gallowswood's warden keeps his
// post in the shallows, marches at you, gouges, reaps, rakes and springs back out of your blade as he always did. And two
// things of his own:
//   drag   he leans out over you and sets his hook in the ground on your far side, holds it there, and hauls it home along
//          the ground. It runs low: jump it, or step in under his hands, where the hook does not come
//   guard  he stands the blade up before him with the beak out, and light blows from in front are caught in the hook. A
//          heavy blow, fire, or a blow from behind goes through, and it ends when it ends, however you beat on it
import { fresh, through, hears, boxes } from './_lycans.js';

const EARTH = ['#5d3c51', '#713f39', '#825e63', '#576f49'];
const play = (e, F, anim) => { e.state = anim; e.seenF = -1; e.hd = e.haul = false; F.anim(e, anim, true); };
const release = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; e.still = 0; play(e, F, 'idle'); };
// a step of his own way: never into a wall, never past an edge
function move(e, F, dx) {
  const k = F.st(e), x = e.x + dx; if (!dx) return true;
  return !F.wallAt(x, e.y, k.w, k.h) && F.floorAt(x + Math.sign(dx) * k.w, e.y - 3, e.y + 4) !== null && F.nudge(e, dx);
}
// the drawing leads: his way over the ground, his tells, his blows and what they do go by its frames
function cast(e, F) {
  const a = F.an(e), j = F.frame(e), i = fresh(e, F);
  if (i >= 0) {
    const dx = e.face * (a.adv ? a.adv[i] : 0); if (dx && !move(e, F, dx) && e.anim === 'march') { e.stuck = e.t + 24; return release(e, F, Math.min(e.cd, 13)); }   // no way on: he stands a moment before he tries it again, and his rest runs on
    const c = a.cue && a.cue[i]; if (c) F.telegraph(e, c[4] >= 18 ? 'heavy' : 'glint', c[4], { tip: c.slice(0, 4), hold: false });
    if (a.strikes && a.strikes[i] && !a.strikes[i - 1]) F.sfx(e.anim === 'drag' ? 'grind' : 'swing');
    if (e.anim === 'drag' && a.strikes[i]) { const b = a.strikes[i][0]; F.debris(e.x + e.face * (b[0] + b[2]), e.y - 3, 2, EARTH); }
    const v = a.ev && a.ev[i];
    if (v === 'set') { F.spawnFx('dust', e.x + e.face * 84, e.y); F.sfx('knock'); }
    if (v === 'bite') { F.spawnFx('dust', e.x + e.face * 62, e.y); F.sfx('knock'); }
  }
  const S = a.strikes && a.strikes[j]; if (S && !e.hd) for (const b of S) if (F.strike(e, b)) { e.hd = true; e.haul = e.anim === 'drag'; break; }
  if (e.haul) haul(e, F);
}
// caught in the hook: it brings the man along with it, by his own feet (so no wall is ever passed), and lets go an arm's
// length off (the Reeve then steps up 8 px of it), or as soon as he is his own man again
const ARM = 41;
function haul(e, F) {
  const p = F.p, off = (p.x - e.x) * e.face; if (e.anim !== 'drag' || p.dead || !/^(flinch|hurt)$/.test(p.state) || F.floorAt(p.x - 10 * e.face, p.y - 20, p.y + 24) === null) {   // (never over a brink: the hook lets go of him)
    e.haul = false; return; }
  p.vx = off > ARM ? -e.face * Math.min(4, (off - ARM) / 2) : 0;
}
const room = (e, F, k) => { const x = e.x - 44 * e.face; return !F.wallAt(x, e.y, k.w, k.h) && F.floorAt(x, e.y - 4, e.y + 4) !== null; };
function guard(e, F) { F.face(e); play(e, F, 'guardin'); e.guardT = e.t + F.irnd(52, 74); e.guardCd = F.irnd(230, 320); }
const GUARD = /^guard(in|hit)?$/, BLOW = /^(gouge|reap|rake)$/, FREE = /^(idle|march|fret)$/;
const STILL = 70;   // he never stands like a post: when he has stood so long he shakes the weight of the antlers and shifts a foot (`fret`: no blow, no tell; a blow or a step breaks it off)
const stand = (e, F) => { if (e.anim === 'fret') { if (F.done(e)) { e.still = 0; play(e, F, 'idle'); } } else if (e.anim !== 'idle') { e.still = 0; play(e, F, 'idle'); } else if (++e.still >= STILL) { e.still = 0; play(e, F, 'fret'); } };

export default {
  kind: 'thornreeve', stats: { bits: EARTH },
  init(e, F) { e.home = e.x; e.esc = Infinity; e.cd = 24; e.evade = 65; e.turn = 0; e.still = 0; e.dragCd = 150; e.anchored = true; boxes(e, F); play(e, F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const k = F.st(e), d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), a = e.anim;
    if (e.evade > 0) e.evade--; if (e.guardCd > 0) e.guardCd--; if (e.dragCd > 0) e.dragCd--;
    if (GUARD.test(a)) {
      if (e.t >= e.guardT) play(e, F, 'guardout'); else if (a !== 'guard' && F.done(e)) play(e, F, 'guard'); return cast(e, F);   // its own clock first: no rain of blows can hold it up
    }
    if (!FREE.test(a)) {
      if (!F.done(e)) return cast(e, F);
      if (BLOW.test(a) && e.evade > 12 && d < 18 && dy < 40 && (e.x - e.home) * e.face > -8 && room(e, F, k)) { F.releaseToken(e); play(e, F, 'giveback'); return cast(e, F); }   // the blow has left him standing in the man: he steps back out of him, and his rest runs from there (not when his spring is ready: that takes him out by itself). Not once he has been driven behind his post: there he holds what ground he has
      release(e, F, a === 'dodge' ? 5 : a === 'hurt' ? 10 : a === 'guardout' ? Math.min(e.cd, 8) : a === 'giveback' ? k.cool - 11 : k.cool);
      if (a === 'hurt' && !(e.guardCd > 0) && d < 90 && dy < 30 && F.rnd(0, 1) < 0.4) return guard(e, F);
    }
    if (e.cd > 0) e.cd--;
    if (F.p.dead || dy > 112 || !F.seen(e, 38)) return stand(e, F);
    const f0 = e.face; F.face(e); if (f0 !== e.face) { e.tn = F.G.tick; if (e.anim === 'fret') play(e, F, 'idle'); }
    if (e.evade <= 0 && d < 72 && (F.p.atk || d < k.w + 17) && room(e, F, k)) { e.heard = F.p.atk; e.evade = 145; play(e, F, 'dodge'); F.spawnFx('dust', e.x, e.y); F.sfx('swing'); return; }
    if (hears(e, F, 92, 0.5)) return guard(e, F);
    if (!e.cd && F.seen(e) && F.p.onGround && dy < 14 && d > 40 && d < 82 && !(e.dragCd > 0) && F.claimToken(e, 1, 148, 'melee')) { e.dragCd = F.irnd(300, 420); play(e, F, 'drag'); return cast(e, F); }
    if (!e.cd && dy < 58 && d <= k.reach - 17 && F.seen(e) && F.claimToken(e, 1, 148, 'melee')) { play(e, F, k.drill[e.turn++ % k.drill.length]); return cast(e, F); }
    if (d > 60 && !(e.stuck > e.t) && dy < 66 && d < 295 && (e.x - e.home) * e.face < 122) { if (e.anim !== 'march' || e.heading !== e.face) { e.heading = e.face; play(e, F, 'march'); } return cast(e, F); }
    stand(e, F);
  },
  hit(e, dmg, a, F) {
    if (e.anim === 'dodge' && F.frame(e) >= 2 && F.frame(e) <= 4) return false;
    if (GUARD.test(e.anim) && a && !a.quiet) { if (!through(e, a, F)) { if (e.t < e.guardT) play(e, F, 'guardhit'); return false; } e.guardCd = 260; if (dmg && e.hp > dmg) { e.staggerUntil = F.G.tick + 88; play(e, F, 'hurt'); } return; }
    if (!dmg || (a && a.quiet) || !/^(idle|march|fret|guardout)$/.test(e.anim) || e.staggerUntil > F.G.tick) return;
    e.staggerUntil = F.G.tick + 88; play(e, F, 'hurt');
  },
  die(e, F) { release(e, F, 0); play(e, F, 'death'); e.harmless = true; e.vx = 0; return true; },
  // he catches himself on his sword, goes down on a knee under it, and falls back; the sword stays standing
  dieThink(e, F) {
    const i = fresh(e, F), v = i >= 0 && F.an(e).ev && F.an(e).ev[i], x = e.x + e.face * 28;
    if (v === 'stake') { F.sfx('knock'); F.spawnFx('dust', x, e.y); F.debris(x, e.y - 3, 3, EARTH); } if (v === 'knee') { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 10, e.y); }
    if (v === 'heap') { F.spawnFx('dust', e.x - e.face * 34, e.y); F.spawnFx('dust', e.x - e.face * 8, e.y); F.shake(2); F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { const k = F.G.tick - (e.tn ?? -99); if (k >= 0 && k < 8 && !e.dying && /^(idle|march)$/.test(e.anim)) F.drawFrame(ctx, e, `rd_thornreeve_turn_${k >> 2}`, sx, sy); else F.drawAnim(ctx, e, sx, sy); },
};
