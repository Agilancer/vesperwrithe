// The Chambermaid (the Household), remade from scratch: painted by tools/art/foes/redo/servants/maid.mjs. She keeps
// what she was: she walks in on him with the besom over her shoulder, heaves it up (held) and sweeps it round along
// the floor, or swats it down on whoever is above her. She adds:
//   toss    from the middle distance the pail is swung back at arm's length, steaming hard (held), and what is in it
//           is thrown in an arc at where he stands. It scalds where it lands and lies there steaming a while: move
//           off it. The pail is full again by the time she next wants it
//   curtsy  struck at, she goes down under the blow with her skirts spread and her head bowed, and it passes over
//           her; then she comes up with the besom first. A heavy blow comes down on her all the same; she cannot do
//           it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const LINEN = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], STEAM = ['#9eaad4', '#ceddeb', '#f0ffff'];
const GOUT = [0, 1, 2].map((i) => `rd_maid_s_gout_${i}`), SCALD = [0, 1, 2].map((i) => `rd_maid_s_scald_${i}`);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const drawLoop = (ctx, s, sx, sy, F) => { if (s.life < 30 && (s.t & 2)) return; F.drawFrame(ctx, s, s.frames[Math.floor(s.t / 7) % s.frames.length], sx, sy, false, null); };
function scaldRun(s, F) { const p = F.p; s.vx = 0; s.vy = 0; if (s.t % 24 === 6 && !p.dead && Math.abs(p.x - s.x) < 18 && p.y > s.y - 10 && p.y < s.y + 6) F.hurt(s.dmg, s.x); }
export default {
  kind: 'maid',
  cloth: [
    // the cap's two long ribbons, the apron's bow at her back
    { at: 'ribA', w: [2, 2, 2, 2, 2, 2, 2], seg: 3, ramp: LINEN, layer: 'back', g: 0.16, drag: 0.9, behind: -5, hold: 14 },
    { at: 'ribB', w: [2, 2, 2, 2, 2], seg: 3, ramp: LINEN.map((c, i) => LINEN[Math.max(0, i - 1)]), layer: 'back', g: 0.16, drag: 0.9, behind: -4, hold: 14 },
    { at: 'bowA', w: [3, 3, 2, 2, 2], seg: 3, ramp: LINEN, layer: 'back', g: 0.24, drag: 0.88, behind: -5, hold: 14 },
    { at: 'bowB', w: [3, 2, 2, 2], seg: 3, ramp: LINEN.map((c, i) => LINEN[Math.max(0, i - 1)]), layer: 'back', g: 0.24, drag: 0.88, behind: -3, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.tCd = F.irnd(60, 120); e.dCd = 40; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.tCd > 0) e.tCd--; if (e.dCd > 0) e.dCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e); const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 34;
      if (!e.dCd && p.atk && adx < 60 && Math.abs(dy) < 44) { F.releaseToken(e); go(e, F, 'curtsy'); e.dCd = 240; return; }   // his blade is coming: down under it
      if (e.cd <= 0 && dy < -30 && adx < 52) { if (F.engage(e, 'swat')) { go(e, F, 'swat'); e.cd = F.irnd(50, 80); } return; }
      if (e.cd <= 0 && level && adx < 50) { if (F.engage(e, 'sweep')) { go(e, F, 'sweep'); e.cd = F.irnd(50, 80); } return; }
      if (e.cd <= 0 && !e.tCd && adx >= 64 && adx < 170 && Math.abs(dy) < 60) { if (F.engage(e, 'toss')) { go(e, F, 'toss'); e.cd = F.irnd(50, 80); e.tCd = 230; } return; }
      if (adx > 40) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.62)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'sweep' || s === 'swat') {
      if (key && i === 2) F.telegraph(e, 'glint', 18, { hold: false });
      if (key && i === 4) F.sfx('swingHeavy');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (s === 'sweep' && key && i === 5) F.spawnFx('dust', e.x + e.face * 44, e.y - 2);
      if (F.done(e)) rest(e, F);
    } else if (s === 'toss') {
      if (key && i === 2) { F.telegraph(e, 'heavy', 21, { hold: false }); F.sfx('hiss'); }
      if (key && i === 6) {
        const q = (an.pt && an.pt[6]) || [34, -52], x = e.x + e.face * q[0], y = e.y + q[1], g = 0.1, T = F.clamp(Math.abs(p.x - x) / 2.6, 16, 60), vx = (p.x - x) / T, vy = F.clamp((p.y - 4 - y - 0.5 * g * T * T) / T, -4, 1), dmg = Math.max(1, Math.round(F.st(e).atk * 0.5));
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
    if (e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 1 && !e.spilt) { e.spilt = true; F.sfx('hiss'); }
    if (i === 5 && !e.fell) { e.fell = true; F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
