// The Jester (the Household), remade from scratch: painted by tools/art/foes/redo/servants/jester.mjs. He keeps what
// he was: he will not be stood next to (he goes heels over head backward when he is crowded), and from a distance he
// throws a fan of three knives (his blade knocks them out of the air). He adds:
//   bauble  crowded again before he can flip, he sinks on his haunches and shakes the bauble high behind him (held,
//           its bells going), then springs and brings it down a stride ahead. Step back out of it or cut him while
//           he shakes it; he is slow getting up
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], BONE = ['#603d68', '#97758c', '#cab19f', '#f0dfbc', '#fffcdf'], BELL = ['#6d3b37', '#995f3f', '#c18b4a', '#e4bb68', '#ffe49a'];
const TAU = Math.PI * 2, KNIFE = Array.from({ length: 16 }, (_, i) => `rd_jester_s_knife_${i}`);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
const FREE = { idle: 1, walk: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
export default {
  kind: 'jester',
  cloth: [
    // the cap's two tails and their bells
    { at: 'hornA', w: [2, 2, 2, 1], seg: 2, ramp: WINE, bob: { r: 2, ramp: BELL }, layer: 'front', g: 0.3, drag: 0.9, hold: 10 },
    { at: 'hornB', w: [2, 2, 2, 2, 1], seg: 2, ramp: BONE, bob: { r: 2, ramp: BELL }, layer: 'back', g: 0.3, drag: 0.9, hold: 10 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.cd2 = 0; e.bCd = 60; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.bCd > 0) e.bCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) < 44;
      if (adx < 60 && e.cd2 <= 0) { F.face(e); F.releaseToken(e); go(e, F, 'flip'); e.cd2 = 120; return; }
      if (adx < 58 && level && !e.bCd) { F.face(e); if (F.engage(e, 'bauble')) { go(e, F, 'bauble'); e.bCd = 170; } return; }
      if (s === 'walk' ? adx > 156 : adx > 200) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.73)) rest(e, F); return; }
      if (s === 'walk') go(e, F, 'idle'); F.face(e);
      if (e.cd <= 0 && F.engage(e, 'fan')) { go(e, F, 'fan'); e.cd = F.irnd(70, 110); }
    } else if (s === 'fan') {
      if (key && i === 2) F.telegraph(e, 'glint', 14, { hold: false });
      if (key && i === 4) {
        const q = (an.pt && an.pt[4]) || [16, -44], x = e.x + e.face * q[0], y = e.y + q[1], a0 = Math.atan2(p.y - 30 - y, p.x - x);
        for (let k = 0; k < 3; k++) { const a = a0 + (k - 1) * 0.2; F.shoot(e, { x, y, vx: Math.cos(a) * 4.6, vy: Math.sin(a) * 4.6, r: 4, parry: true, set: KNIFE, frames: KNIFE, draw: drawAngled, life: 120, stick: 40 }); }
        F.sfx('swing');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'flip') {
      if (i >= 1 && i <= 3) F.step(e, -e.face * 2.6);
      if (key && i === 4) F.spawnFx('dust', e.x, e.y);
      if (F.done(e)) rest(e, F);
    } else if (s === 'bauble') {
      if (key && i === 2) F.telegraph(e, 'heavy', 16, { hold: false });
      if (key && (i === 2 || i === 3)) F.sfx('coin');
      if (key && i === 4) { F.sfx('swingHeavy'); F.step(e, e.face * 6); }
      if (key && i === 5) F.step(e, e.face * 6);
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 6) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 26, e.y); }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.15 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); F.sfx('coin'); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 2 && !e.rang) { e.rang = true; F.sfx('coin'); }
    if (i === 4 && !e.fell) { e.fell = true; F.shake(2); F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
