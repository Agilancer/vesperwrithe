// The Chained Convict (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/convict.mjs. He keeps what
// he was: he holds to the end of his chain, heaves the ball up, swings it round and round over his head and flings it
// out along the floor. He adds:
//   punch  when he is crowded: the chain wound twice round his fist (held), a step in, and the fist with the iron on
//          it. Short: step back out of it, and he is slow to get the chain off his hand
//   brace  as he is struck at from the front he throws both fists up with the chain taut between them: the blow
//          rings off it. From behind he is open; he cannot do it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const RAG = ['#1f1222', '#312540', '#404064', '#4d648b', '#5f8fb3'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const SPARKS = ['#5d6c88', '#93a3b8', '#ffc23c', '#fff3a8'];
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
export default {
  kind: 'convict',
  cloth: [
    // the rag's two tails, a broken length of chain off his collar, loose links off the far manacle
    { at: 'ragF', w: [4, 4, 3, 3], seg: 3, ramp: RAG.map((c, i) => RAG[Math.max(0, i - 1)]), layer: 'back', g: 0.28, drag: 0.86, hold: 12 },
    { at: 'ragN', w: [4, 4, 4, 3, 2], seg: 3, ramp: RAG, fringe: 2, layer: 'front', g: 0.3, drag: 0.86, hold: 12 },
    { at: 'collar', w: [2, 2, 2, 2, 2], seg: 2, ramp: IRON, alt: IRON.map((c, i) => IRON[Math.min(4, i + 1)]), bands: 2, layer: 'front', g: 0.34, drag: 0.9, hold: 12 },
    { at: 'links', w: [2, 2, 2, 2], seg: 2, ramp: IRON, alt: IRON.map((c, i) => IRON[Math.min(4, i + 1)]), bands: 2, layer: 'back', g: 0.34, drag: 0.9, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.pz = 0; e.kb = 0; e.brCd = 30; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.brCd > 0) e.brCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e); const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 40;
      if (!e.brCd && p.atk && adx < 60 && level && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'brace'); e.brCd = 220; return; }   // his blade is coming: the chain
      if (adx < 34 && level && e.cd2 <= 0 && F.engage(e, 'punch')) { go(e, F, 'punch'); e.cd2 = F.irnd(90, 130); return; }
      if (e.cd <= 0 && adx < 76 && level && F.claimToken(e, 1, 150, 'melee')) { go(e, F, 'swing'); e.cd = F.irnd(50, 90) + 60; return; }
      if (adx > 66) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.6)) rest(e, F); }   // he keeps to the end of his chain
      else if (adx < 46) { if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.6)) rest(e, F); }
      else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'swing') {
      if (key && i >= 3 && i <= 9 && (i & 1)) F.sfx('swing');
      if (key && i === 3) F.telegraph(e, 'heavy', 24, { hold: false });
      if (key && i === 10) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 11) { F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 58, e.y - 2); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'punch') {
      if (key && i === 1) F.sfx('chainrun'); if (key && i === 3) F.telegraph(e, 'glint', 14, { hold: false });
      if (key && i === 5) { F.sfx('swing'); F.step(e, e.face * 6); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (s === 'brace') { if (F.done(e)) rest(e, F, Math.max(e.cd, 24)); }
    else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'brace' && !(a && (a.quiet || a.pierce))) { const fr = F.frame(e); if (fr <= 4 && (p.x - e.x) * e.face > 0) { F.sfx('clang'); F.debris(e.x + e.face * 14, e.y - 44, 5, SPARKS); return false; } }   // rung off the chain
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.15 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
