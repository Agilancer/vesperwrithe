// The Candle Page (the Household), remade from scratch: painted by tools/art/foes/redo/servants/candlepage.mjs. He
// keeps what he was: up close he heaves the candelabrum over and down; from a distance he flicks a flame off its wick
// that arcs, lands and burns a while where it fell. He adds:
//   flare   crowded, he hugs it in under his chin and fills his cheeks (held), and blows: the three flames go out at
//           him in three tongues at head height. Back off, or be behind him; the candles are dark a moment after
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const FLAME = [0, 1, 2, 3].map((i) => `rd_candlepage_s_flame_${i}`);
const FREE = { idle: 1, walk: 1 }, SWING = 26, NEAR = 20;   // (as far as the old page's blow went; and he comes no nearer than NEAR: there is more of him now, and he would stand in the man)
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
function close(e, F, want, sp) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.wait > 0) { e.wait--; if (e.state === 'walk') go(e, F, 'idle'); F.weave(e, NEAR, want + 8); return false; }
  if (e.state === 'walk' ? adx > Math.max(NEAR, want - 4) : adx > want + 7) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); if (!F.walk(e, sp)) { go(e, F, 'idle'); e.wait = 12; } return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
// a flame flicked from the candelabrum: it arcs, lands and burns a while where it fell
function flameRun(s, F) {
  if (s.burn) { if (--s.burn <= 0) s.dead = true; return; }
  if (s.vy > 0 && F.solid(s.x, s.y + s.vy + 2)) { const f = F.floorAt(s.x, s.y - 4, s.y + 12); if (f !== null) { s.y = f - 4; s.vx = s.vy = s.g = 0; s.burn = 70; s.life = 999; F.spawnFx('flame', s.x, f); } }
}
export default {
  kind: 'candlepage',
  stats: { h: 52 },   // a grown man now: struck as high as the Herald is
  flame: { wicks: 'fl', size: 1, rate: 0.22, embers: 0.05, cap: 8 },
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.fCd = 80; e.wait = 0; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.fCd > 0) e.fCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24;
      if (adx < 48 && !e.fCd && e.cd <= 0 && level) { F.face(e); if (F.engage(e, 'flare')) { go(e, F, 'flare'); e.fCd = 220; e.cd = F.irnd(60, 90); } return; }
      if (adx < SWING + 4 && e.cd <= 0 && level) { F.face(e); if (F.engage(e, 'swing')) { go(e, F, 'swing'); e.cd = F.irnd(50, 80); } return; }
      if (adx > 70 && adx < 200 && e.cd <= 0) { F.face(e); if (F.engage(e, 'flick')) { go(e, F, 'flick'); e.cd = F.irnd(90, 130); } return; }
      if (!close(e, F, SWING - 4, 0.5) && e.cd > 0 && e.want) F.weave(e, NEAR, e.want + 8);   // (giving ground the core plays his `back` clip)
    } else if (s === 'swing') {
      if (key && i === 2) F.telegraph(e, 'glint', 19, { hold: false, tip: [-22, -78, 0, 0], socket: true });
      if (key && i === 5) F.sfx('swing');
      if (key && i === 6) { const q = (an.pt && an.pt[6]) || [31, -32]; F.spawnFx('spark', e.x + e.face * q[0], e.y + q[1]); F.sfx('candle'); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F);
    } else if (s === 'flick') {
      if (key && i === 2) F.telegraph(e, 'glint', 8, { hold: false, tip: [-18, -63, 0, 0], socket: true });
      if (key && i === 4) {
        const q = (an.pt && an.pt[4]) || [27, -64], x = e.x + e.face * q[0], y = e.y + q[1], dx = p.x - x, T = F.clamp(Math.abs(dx) / 2.6, 14, 70), vy = F.clamp((p.y - 4 - y - 0.06 * T * T) / T, -4.5, 0);
        F.shoot(e, { x, y, vx: Math.sign(dx) * 2.6, vy, g: 0.12, r: 4, frames: FLAME, dur: 4, life: 200, think: flameRun }); F.sfx('candle');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'flare') {
      if (key && i === 2) F.telegraph(e, 'heavy', 14, { hold: false, tip: [11, -79, 0, 0], socket: true });
      if (key && i === 5) { F.sfx('hiss'); F.sfx('candle'); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 40));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 6 && !e.fell) { e.fell = true; F.sfx('thud'); F.sfx('clank'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
