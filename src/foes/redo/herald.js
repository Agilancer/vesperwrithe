// The Herald (the Household), remade from scratch: painted by tools/art/foes/redo/servants/herald.mjs. He keeps what
// he was: he stands off and blows, and the blast is a wall of noise that goes down the room and carries him back
// (it cannot be cut; get over it or out of its lane). He adds:
//   clout   stood next to, he takes the trumpet by its throat, draws it back over his shoulder (held) and swings it
//           flat across. Slow: cut him first, or step out and back in
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], BONE = ['#603d68', '#97758c', '#cab19f', '#f0dfbc', '#fffcdf'], PLUME = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'];
const BLAST = [0, 1, 2, 3].map((i) => `rd_herald_s_blast_${i}`);
const FREE = { idle: 1, walk: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
function blastRun(s, F) { const p = F.p; if (!s.hd && !p.dead && Math.abs(p.x - s.x) < 14 && p.y > s.y - 20 && p.y - 54 < s.y + 20) { F.hurt(s.dmg, s.x - s.vx * 4); p.vx = Math.sign(s.vx) * 3.6; s.hd = true; } s.vx *= 0.985; }
export default {
  kind: 'herald',
  cloth: [
    // the cap's plume (the tabard and the banner are stiff: painted)
    { at: 'plume', w: [2, 3, 3, 2, 1], seg: 2, ramp: PLUME, layer: 'back', g: 0.08, drag: 0.9, behind: -2, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(40, 70); e.cCd = 60; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cCd > 0) e.cCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (adx < 40 && !e.cCd && dy > -40 && dy < 24) { F.face(e); if (F.engage(e, 'clout')) { go(e, F, 'clout'); e.cCd = 150; } return; }
      if (s === 'walk' ? adx > 146 : adx > 200) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.375)) rest(e, F); return; }
      if (s === 'walk') go(e, F, 'idle'); F.face(e);
      if (e.cd <= 0 && dy > -50 && dy < 30 && F.engage(e, 'blast')) { go(e, F, 'blast'); e.cd = F.irnd(100, 140); }
    } else if (s === 'blast') {
      if (key && i === 2) F.telegraph(e, 'heavy', 16, { hold: false });
      if (key && i === 4) {
        const q = (an.pt && an.pt[4]) || [31, -53];
        F.shoot(e, { x: e.x + e.face * (q[0] + 8), y: e.y + q[1], vx: e.face * 3.2, r: -999, ghost: true, frames: BLAST, dur: 4, flip: e.face < 0, life: 45, dmg: Math.round(F.st(e).atk * 0.6), think: blastRun });
        F.sfx('groan'); F.shake(2);
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'clout') {
      if (key && i === 2) F.telegraph(e, 'glint', 14, { hold: false });
      if (key && i === 4) { F.sfx('swingHeavy'); F.step(e, e.face * 4); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) { e.hd = true; F.sfx('clang'); if (!p.dead) p.vx = e.face * 3; }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.dying = true; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 4 && !e.fell) { e.fell = true; F.shake(2); F.sfx('thud'); F.sfx('clang'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
