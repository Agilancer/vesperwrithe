// The Chambermaid (the Household), painted by tools/art/foes/redo/servants/maid.mjs: an old woman in the Household's
// blue, a birch besom over her shoulder and a pail of scalding water in her other hand. Her besom:
//   sweep   hauled right back behind her, low (held), and round along the floor with all of her behind it
//   swat    up over her head on her toes (held), and down flat on whoever is above her
//   toss    from the middle distance she leans on the besom, turns away and swings the pail back to her shoulder,
//           steaming hard (held), and throws what is in it in an arc at where he stands. It scalds where it lands and
//           lies there steaming a while: move off it. The pail is full again by the time she next wants it
//   curtsy  struck at, she goes down under the blow with her skirts spread and her head bowed, and it passes over
//           her; then she comes up with the besom first. A heavy blow comes down on her all the same; she cannot do
//           it again for a while. While she is down the blow is not turned, it misses: no steel rings off her
// With him right up against her and her arm not ready she shuffles back to the length of her besom.
// Her apron strings are painted into her frames, so nothing here hangs live.
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const STEAM = ['#9eaad4', '#ceddeb', '#f0ffff'];
const GOUT = [0, 1, 2].map((i) => `rd_maid_s_gout_${i}`), SCALD = [0, 1, 2].map((i) => `rd_maid_s_scald_${i}`);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const drawLoop = (ctx, s, sx, sy, F) => { if (s.life < 30 && (s.t & 2)) return; F.drawFrame(ctx, s, s.frames[Math.floor(s.t / 7) % s.frames.length], sx, sy, false, null); };
function scaldRun(s, F) { const p = F.p; s.vx = 0; s.vy = 0; if (s.t % 24 === 6 && !p.dead && Math.abs(p.x - s.x) < 18 && p.y > s.y - 10 && p.y < s.y + 6) F.hurt(s.dmg, s.x); }
export default {
  kind: 'maid',
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.tCd = F.irnd(60, 120); e.dCd = 40; e.bT = 0; e.bCd = 0; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.tCd > 0) e.tCd--; if (e.dCd > 0) e.dCd--; if (e.bCd > 0) e.bCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    // under his blade: what he swings goes over her untouched, but not what comes down on her
    e.untargetable = s === 'curtsy' && i <= 4 && !!p.atk && p.atk.cls !== 'heavy' && !p.atk.pierce;
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e); const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 34;
      if (!e.dCd && p.atk && adx <= 72 && Math.abs(dy) < 44) { F.releaseToken(e); go(e, F, 'curtsy'); e.dCd = 240; e.bT = 0; e.untargetable = p.atk.cls !== 'heavy' && !p.atk.pierce; return; }   // his blade is coming (his sword finds her from 72 px off): down under it
      if (e.cd <= 0 && dy < -30 && adx < 48) { if (F.engage(e, 'swat')) { go(e, F, 'swat'); e.cd = F.irnd(50, 80); } return; }
      if (e.cd <= 0 && level && adx < 44) { if (F.engage(e, 'sweep')) { go(e, F, 'sweep'); e.cd = F.irnd(50, 80); } return; }
      if (e.cd <= 0 && !e.tCd && adx >= 64 && adx < 170 && Math.abs(dy) < 60) { if (F.engage(e, 'toss')) { go(e, F, 'toss'); e.cd = F.irnd(50, 80); e.tCd = 230; } return; }
      if (e.bT > 0) { e.bT--; if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.5)) e.bT = 0; if (e.bT > 0) return; }
      if (adx < 26 && level && e.cd > 20 && !e.bCd) { e.bT = 24; e.bCd = 150; return; }
      if (adx > (s === 'walk' ? 33 : 43)) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 1 / 3)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'sweep' || s === 'swat') {
      if (key && i === 2) F.telegraph(e, 'glint', 18, { hold: false, tip: s === 'sweep' ? [-45, -18, 0, 0] : [-22, -92, 0, 0], socket: true });   // on the twigs
      if (key && i === 5) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (s === 'sweep' && key && i === 6) F.spawnFx('dust', e.x + e.face * 48, e.y - 2);
      if (F.done(e)) rest(e, F);
    } else if (s === 'toss') {
      if (key && i === 2) { F.telegraph(e, 'heavy', 21, { hold: false, tip: [-34, -37, 0, 0], socket: true }); F.sfx('hiss'); }
      if (key && i === 6) {
        const q = (an.pt && an.pt[6]) || [44, -56], x = e.x + e.face * q[0], y = e.y + q[1], g = 0.1, T = F.clamp(Math.abs(p.x - x) / 2.6, 16, 60), vx = (p.x - x) / T, vy = F.clamp((p.y - 4 - y - 0.5 * g * T * T) / T, -4, 1), dmg = Math.max(1, Math.round(F.st(e).atk * 0.5));
        F.shoot(e, { x, y, vx, vy, g, r: 6, frames: GOUT, dur: 4, life: 150, flip: e.face < 0,
          onEnd(m) { const fl = F.floorAt(m.x, m.y - 24, m.y + 60); F.sfx('hiss'); F.debris(m.x, m.y, 5, STEAM); if (fl !== null) F.shoot(e, { x: m.x, y: fl, vx: 0, vy: 0, r: -999, ghost: true, frames: SCALD, dur: 7, draw: drawLoop, life: 150, dmg, think: scaldRun }); } });
        F.sfx('swing');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'curtsy') {
      if (key && i === 5) F.telegraph(e, 'glint', 6, { hold: false });
      if (key && i === 6) { F.sfx('swingHeavy'); F.step(e, e.face * 4); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'curtsy' && F.frame(e) <= 4 && !(a && (a.quiet || a.pierce || a.cls === 'heavy'))) { if (!e.whiff) { e.whiff = 8; F.sfx('swing'); } return false; }   // it goes over her
    e.whiff = 0;
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; e.bT = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { e.untargetable = false; F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 1 && !e.spilt) { e.spilt = true; F.sfx('hiss'); }
    if (i === 5 && !e.fell) { e.fell = true; F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
