// The Living Stair (a new kind; painted by tools/art/foes/redo/livingstair/livingstair.mjs): a flight that was not there last time (opt: { again: 1 } in the encounter book keeps it
// out of a room till he has been in it once). It lies there with its runner down and lets him come up it: while it lies still it is a stair, and he walks on it (a gin of its own,
// `back`: src/gindefs.js, src/gins.js).
//   the kick   past the third step a shiver goes up it, and the whole of it kicks. Leap as it goes and it throws him as high as a gallery; stand there and it throws him down the stairs
//   the lash   its runner, all of it, along the boards: over it. What it takes hold of it draws in to its teeth
//   the fall   up on its tail, a storey high, and over on its face: be out from under it, or in behind it. There it lies a while
//   and it lies down again when he keeps off, or when the hoop has met a wall: a stair once more, and it will throw him as high as before
//   the hoop   it takes its own top step in its teeth and comes along the floor like a barrel hoop: over it. It does not know which way is up when it stops
// Nobody has to be fooled: no other flight in the castle has a runner, and the brass ball looks round when it thinks he is not looking.
import { fresh, boxes } from './_lycans.js';
const WOOD = ['#8a5a30', '#653c22', '#45271a', '#a81d2b'], { abs, sign, max, min, round } = Math, LIES = /^(rest|peek|buck)$/;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); }, since = (e) => e.t - (e.st0 || 0), hold = (e, F, a) => { if (e.anim !== a) F.anim(e, a, true); };
const free = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; play(e, F, 'idle'); };
// how high the flight is under x, as he walks it: the wide step, and then a pitch of one in one
const climb = (e, x) => { const u = (x - e.x) * e.face; return u > 61 || u < -47 ? null : u > 51 ? 61 - u : u > 40 ? 10 : min(90, 50 - u); };
function back(e, F) { const g = { k: 'back', skin: 'oak', t: 0, i: 0, dip: 0, dv: 0, decks: [], way: e.face, at: (put) => { const p = F.p, on = LIES.test(e.state) && !e.dead && !e.dying, h = p ? climb(e, p.x) : null; return put(e.x - (e.face > 0 ? 47 : 61), e.y - (h ?? 0), 108 / 16, on && h !== null); } }; F.G.gins = F.G.gins || []; F.G.gins.push(g); e.g = g; }
const upon = (e, F) => e.g && F.p.gin && F.p.gin.g === e.g;
// room for all of it: it is nine steps long, and does not lie with its tail in a wall
function shift(e, F, n) { for (const s of [1, -1]) if (F.solid(e.x + s * n, e.y - 12) && !F.solid(e.x - s * 3, e.y - 12)) { e.x -= s * 2.4; return; } }
const blow = (e, F, share = 1) => { const h = F.an(e).hit && F.an(e).hit[F.frame(e)]; if (h && !e.hd && F.strike(e, h, round(F.st(e).atk * share))) return (e.hd = true); return false; };
const lay = (e, F) => { e.face = sign(F.p.x - e.x) || e.face; F.sfx('creak'); play(e, F, 'lay'); };
const dust = (e, F, l) => { for (const d of l) F.spawnFx('dust', e.x + e.face * d, e.y); };
export default {
  kind: 'livingstair', name: 'Living Stair',
  fresh: { name: 'Living Stair', family: 'mimics', areas: ['keep', 'mirrors', 'galleries'], hp: 74, atk: 14, def: 2, xp: 44, gold: [14, 34], w: 30, h: 24, spawn: 'place', touch: 0, turns: false, agile: false, reel: 0, speed: 0.9, bloodless: true },
  stats: { bits: WOOD },
  init(e, F) { boxes(e, F); e.harmless = true; e.straight = true; e.noNav = true; e.cd = 0; e.n = -1; e.pz = 0; e.idle = 0; play(e, F, 'rest'); back(e, F); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state, st = F.st(e); e.harmless = true; e.straight = true; e.noNav = true; if (e.cd > 0) e.cd--; if (e.wcd > 0) e.wcd--; e.pz *= 0.994;
    if (e.g && !F.G.gins.includes(e.g)) F.G.gins.push(e.g); if (e.dying || e.dead) return;
    const dx = p.x - e.x, d = abs(dx), lvl = abs(p.y - e.y) < 60;
    if (LIES.test(s)) {
      e.g.way = e.face; if (e.lie === undefined) e.lie = e.x; e.x = e.lie;
      if (s === 'buck') { let i = fresh(e, F); if (i === 2 && e.slow) { e.slow = 0; e.at = 0; e.seenF = i = 0; F.telegraph(e, 'glint', 24, { hold: false, tip: [38, -36] }); }   // (the first of a journey is told twice over)
        if (i >= 0 && i < 4) F.sfx(i ? 'knock' : 'creak'); if (i === 3) F.debris(e.x - e.face * 30, e.y - 20, 6, WOOD); if (i === 4) { e.g.kick = 1; e.did = F.G.tick; F.sfx('slam'); F.shake(3); } if (F.done(e)) { e.woke = 1; free(e, F, 26); } return; }
      if (upon(e, F)) { e.idle = 0; const green = !(F.G.save.taught || {}).livingstair; if (e.y - p.y > (green ? 12 : 32)) { e.slow = green ? 1 : 0; play(e, F, 'buck'); F.telegraph(e, 'glint', 26, { hold: false, tip: [38, -36] }); F.teach('livingstair', 'LEAP JUST BEFORE IT KICKS, AND IT WILL THROW YOU HIGH.'); if (F.G.msg) F.G.msg.top = 1; } return; }
      if (s === 'peek') { if (F.done(e)) play(e, F, 'rest'); return; }
      if (p.dead) return; if (d < 190 && lvl) { if (dx * e.face > 24) e.front = 1; const past = e.front && dx * e.face < -86; if (++e.idle > (past ? 20 : 260)) { if (sign(dx) !== e.face) { e.woke = 1; e.face = -e.face; } play(e, F, 'wake'); F.sfx('creak'); F.sfx('rattle'); F.telegraph(e, 'glint', 24, { hold: false, tip: [38, -36] }); return; } if (e.idle % 130 === 70) { play(e, F, 'peek'); F.sfx('tick'); } } return;
    }
    if (abs(e.kb || 0) > 0.2) { F.step(e, e.kb); e.kb *= 0.84; }
    if (s !== 'wheel') shift(e, F, s === 'curl' ? 30 : 66);
    if (s === 'wake' || s === 'land' || s === 'rise' || s === 'turn') { if (F.done(e)) { if (s === 'turn') e.face = -e.face; free(e, F, s === 'wake' ? 4 : s === 'rise' ? F.irnd(12, 26) : e.cd); } return; }
    if (s === 'lay') { if (F.done(e)) { e.lie = e.x; e.front = 0; e.idle = 100; e.away = 0; e.bait = 0; F.releaseToken(e); play(e, F, 'rest'); F.sfx('thud'); dust(e, F, [40, -40]); } return; }   // and is a stair again: up it, and it will throw him again
    if (s === 'hurt') { if (F.done(e)) free(e, F, min(e.cd, 14)); return; }
    if (s === 'lash') {
      const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 24, { hold: false, tip: [62, -26] }); if (i === 2) { e.did = F.G.tick; F.sfx('swing'); }
      if (blow(e, F, 0.6)) { e.held = 26; F.sfx('squelch'); } if (e.held > 0) { e.held--; const to = e.x + e.face * 74, v = to - p.x; if (!p.dead && abs(v) > 3) { const x = p.x + sign(v) * min(3.2, abs(v)); if (!F.solid(x, p.y - 8) && !F.solid(x, p.y - 40)) p.x = x; } }
      if (F.done(e)) { const took = e.hd; e.held = 0; if (took && lvl && d < 104 && sign(dx) === e.face) { play(e, F, 'bite'); F.telegraph(e, 'glint', 29, { hold: false, tip: [52, -30] }); } else free(e, F, F.irnd(40, 64)); } return;
    }
    if (s === 'bite') { if (fresh(e, F) === 2) F.sfx('clank'); blow(e, F, 0.8); if (F.done(e)) free(e, F, F.irnd(44, 66)); return; }
    if (s === 'fall') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'heavy', 44, { hold: false, tip: [18, -130] }); if (i === 1) F.sfx('groan'); if (i === 4) { e.did = F.G.tick; F.sfx('swingHeavy'); } if (i === 6) { F.sfx('slam'); F.shake(6); e.down = since(e); dust(e, F, [-40, 0, 40, 84]); } if (i !== 6 && F.frame(e) === 6 ? since(e) - e.down < 2 : true) blow(e, F, 1.2);   // (once it lies there it is only a thing on the floor)
      if (F.done(e)) { F.releaseToken(e); play(e, F, 'flat'); } return; }
    if (s === 'flat') { if (since(e) > 62) { F.sfx('creak'); play(e, F, 'rise'); } return; }
    if (s === 'curl') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'heavy', 34, { hold: false, tip: [0, -64] }); if (i === 1) F.sfx('creak'); if (i > 1) F.sfx('knock'); if (F.done(e)) { e.did = F.G.tick; e.gone = 0; F.sfx('wheel'); play(e, F, 'wheel'); } return; }
    if (s === 'wheel') {
      blow(e, F); const x = e.x, v = min(3.5, 1.6 + since(e) * 0.08), out = F.step(e, e.face * v); e.gone += abs(e.x - x); if ((e.t & 15) === 0) F.sfx('knock'); if ((e.t & 7) === 0) dust(e, F, [-20]);
      const wall = out && abs(e.x - x) < 0.5 || F.solid(e.x + e.face * 30, e.y - 24); if (wall || e.gone > 420 || (e.gone > 60 && dx * e.face < -96)) { if (wall) { F.sfx('slam'); F.shake(5); F.debris(e.x + e.face * 26, e.y - 24, 8, WOOD); } else F.sfx('thud'); e.long = wall ? 96 : 58; e.bait = wall ? 1 : 0; F.releaseToken(e); play(e, F, 'dizzy'); } return;
    }
    if (s === 'dizzy') { if ((e.t & 15) === 0) F.sfx('creak'); if (since(e) > e.long) { e.wcd = 260; free(e, F, F.irnd(14, 30)); if (e.bait && d > 76) lay(e, F); } return; }
    // ---- at liberty
    if (p.dead || !F.aware(e)) { hold(e, F, 'idle'); return; }
    e.away = d > 170 || !lvl ? (e.away || 0) + 1 : 0; if (e.away > 180 && d > 76) { lay(e, F); return; }   // he keeps off, or has got up out of its reach: very well, it is a stair
    if (d > 14 && sign(dx) !== e.face) { if (++e.bk > 12) { e.bk = 0; F.sfx('creak'); play(e, F, 'turn'); } return; } e.bk = 0;
    if (e.cd <= 0 && lvl) {
      const can = [d > 66 && d < 168, d < 104, d > 96 && d < 340 && !(e.wcd > 0)], like = d > 110 ? [2, 0, 1] : d < 66 ? [1, 0, 2] : [0, 1, 2], k = like.find((q) => can[q] && q !== e.n) ?? (e.stall > 12 ? like.find((q) => can[q]) ?? -1 : -1);   // by how far off he is, and never the same twice running if there is another
      if (k >= 0) { if (F.claimToken(e, 1, 200, 'melee')) { e.n = k; e.stall = 0; play(e, F, ['lash', 'fall', 'curl'][k]); } else e.cd = 10; return; } e.stall = (e.stall || 0) + 1;
    }
    const near = e.n === 0 ? 74 : 108; if (d < near + 8 || abs(p.y - e.y) > 90) { if (d < near - 40 && !F.solid(e.x - e.face * 70, e.y - 12)) { hold(e, F, 'walk'); F.step(e, -e.face * 0.6); e.at = max(0, e.at - 2); } else hold(e, F, 'idle'); return; }
    if (F.walk(e, st.speed)) { hold(e, F, 'walk'); if (e.t % 48 === 0) F.sfx('creak'); } else hold(e, F, 'idle');
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.hp - dmg <= 0) return true; const s = e.state;
    if (LIES.test(s)) { e.woke = 1; const dx = F.p.x - e.x; if (dx * e.face < 0) e.face = -e.face; F.sfx('groan'); play(e, F, 'hurt'); e.cd = 20; return true; }   // found out
    if (s === 'wheel' && a.cls !== 'heavy') { F.sfx('clank'); return true; } if (/^(lash|bite|fall|curl|wheel|wake|hurt|turn|lay)$/.test(s) && a.cls !== 'heavy') return true; if (/^(flat|dizzy)$/.test(s)) { F.sfx('knock'); const more = Math.ceil(dmg * 0.5); if (e.hp - dmg - more > 0) { e.hp -= more; F.number && F.number(e.x, e.y - 60, more, '#ffb35a'); } return true; }   // on its face, or giddy: half as much again
    e.pz += dmg; if (a.cls !== 'heavy' && e.pz < e.hpMax * 0.16) return true; e.pz = 0; F.releaseToken(e); e.tg = null; e.kb = (sign(e.x - F.p.x) || -e.face) * 1.4; F.sfx('knock'); play(e, F, 'hurt'); return true;
  },
  die(e, F) { F.anim(e, 'death', true); e.vx = 0; e.seenF = -1; e.harmless = true; e.state = 'death'; F.sfx('groan'); if (e.g) e.g.gone = 1; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (i === 1) { F.sfx('smash'); F.debris(e.x, e.y - 70, 12, WOOD); } if (i === 3) { F.sfx('slam'); F.shake(4); dust(e, F, [-40, 0, 40]); } if (i === 4) F.sfx('clank'); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
