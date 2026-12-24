// The Headsman (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/headsman.mjs. He keeps what he
// was: a heavy who walks in slowly with the axe on his shoulder, raises it, holds it, and brings it down to the floor.
// He adds:
//   drag   every third blow: the head is let down to the floor behind him and dragged on, sparking (held); then it
//          comes up through whoever stands before him, high enough to catch a jump. Step back out of its reach, or be
//          behind him
//   guard  as he is struck at from the front he turns the flat of the great head across his breast: blows ring off
//          it, and then he shoves. From behind he is open; he cannot do it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const HOOD = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'], HIDE = ['#1a0c19', '#331c28', '#4c3031', '#6a4c38', '#8b6a47'];
const SPARKS = ['#5d6c88', '#93a3b8', '#ffc23c', '#fff3a8'];
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
export default {
  kind: 'headsman',
  cloth: [
    // the hood's tail down his back, the apron's two strings
    { at: 'hood', w: [5, 5, 4, 4, 3, 2], seg: 3, ramp: HOOD, layer: 'back', g: 0.26, drag: 0.87, behind: -4, hold: 14 },
    { at: 'stringA', w: [2, 2, 2, 2, 2], seg: 3, ramp: HIDE, layer: 'back', g: 0.3, drag: 0.88, behind: -6, hold: 14 },
    { at: 'stringB', w: [2, 2, 2, 2, 2, 2, 2], seg: 3, ramp: HIDE.map((c, i) => HIDE[Math.max(0, i - 1)]), layer: 'back', g: 0.3, drag: 0.88, behind: -6, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.pz = 0; e.kb = 0; e.gCd = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.gCd > 0) e.gCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e); const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 50;
      if (!e.gCd && p.atk && adx < 78 && level && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'guard'); e.gCd = 260; return; }   // his blade is coming: the flat of the axe
      if (e.cd <= 0 && e.turn % 3 === 2 && adx > 70 && adx < 150 && Math.abs(dy) < 20 && F.seen(e) && F.engage(e, 'chop')) { go(e, F, 'drag'); e.turn++; e.far = 1; e.cd = F.irnd(60, 100) + 40; F.sfx('groan'); return; }   // from far off: the axe dragged after him over the stones, all the way to his man
      if (e.cd <= 0 && adx < 58 && level) { const drag = e.turn % 3 === 2, m = drag ? 'drag' : 'chop'; if (F.engage(e, 'chop')) { e.far = 0; go(e, F, m); e.turn++; e.cd = F.irnd(60, 100) + 40; F.sfx('groan'); } return; }
      if (adx > 38) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.43)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'chop') {
      if (key && i === 3) F.telegraph(e, 'heavy', 20, { hold: false });
      if (key && i === 6) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 7) { F.shake(7); F.sfx('slam'); F.spawnFx('dust', e.x + e.face * 42, e.y - 2); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'drag') {
      if (key && i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.sfx('grind'); }
      if (key && i === 5) e.haul = 0;
      if (i === 5 && e.far && e.haul < 66) { e.haul++; e.at--; if (e.haul % 4 === 0) { F.spawnFx('spark', e.x - e.face * 24, e.y - 2); if (e.haul % 12 === 0) F.sfx('grind'); } const r = F.step(e, e.face * 1.7); if (r || (p.x - e.x) * e.face < 44) { e.haul = 99; F.telegraph(e, 'heavy', 14, { hold: false }); } }
      else if (i >= 5 && i <= 7) F.step(e, e.face * 1.4);
      if (key && i === 7) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 50));
    } else if (s === 'guard' || s === 'answer') {
      if (key && i === 2) { e.state = 'answer'; F.telegraph(e, 'glint', 26, { hold: false }); }
      if (key && i === 6) { F.sfx('swing'); F.step(e, e.face * 6); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.max(1, Math.round(F.st(e).atk * 0.4)))) { e.hd = true; if (!p.dead) { p.vx = e.face * 4; } }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    const up = e.state === 'guard' || e.state === 'answer'; if (up && a && a.cls === 'heavy' && F.frame(e) <= 5 && e.hp - dmg > 0) { F.sfx('clang'); F.shake(3); e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 2; e.cd = 60; return true; }   // a heavy one drives the axe back in his face
    if (up && !(a && (a.quiet || a.pierce))) { const fr = F.frame(e); if (fr <= 5 && (p.x - e.x) * e.face > 0) { F.sfx('clang'); F.shake(2); F.debris(e.x + e.face * 14, e.y - 40, 5, SPARKS); return false; } }   // rung off the flat of it
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy' && e.pz >= e.hpMax * 0.2) || e.pz >= e.hpMax * 0.3 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1; e.cd = Math.max(e.cd, 14); }   // (a heavy: he is not easily staggered)
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.frame(e) === 4 && !e.fell) { e.fell = true; F.shake(5); F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
