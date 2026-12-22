// The Starveling (the Gaol), remade from scratch: painted by tools/art/foes/redo/gaol/starveling.mjs. It keeps what it
// was: the weakest of the gaol: it scuttles at him on all fours, draws back on its haunches (held) and springs. It adds:
//   latch  a spring that lands does not let go: it clings to him and gnaws (a bite every half second) until he
//          shakes it off: a swing of his weapon or a jump throws it clear, and it is helpless a moment where it falls
//   duck   struck at, it goes flat as a rug under the blow and skitters between his legs to his back. It cannot do
//          it again for a while; a second blow, or one from behind, finds it
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const HAIR = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const CLAW = [0, -30, 24, 28];
const FREE = { idle: 1, walk: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
function shaken(e, F) { const p = F.p; e.latched = false; e.harmless = false; e.x = p.x - (p.face || 1) * 16; const f = F.floorAt(e.x, p.y - 30, p.y + 40); if (f !== null) e.y = f; else e.x = p.x; go(e, F, 'hurt'); e.cd = 50; e.vx = 0; e.vy = 0; }
export default {
  kind: 'starveling',
  cloth: [
    { at: 'mane', w: [5, 5, 4, 4, 3, 2], seg: 2, ramp: HAIR, fringe: 2, layer: 'front', g: 0.26, drag: 0.86, behind: -2, hold: 10, when: (e) => !e.latched },
    { at: 'chain', w: [2, 2, 2, 2, 2, 2, 2], seg: 2, ramp: IRON, alt: IRON.map((c, i) => IRON[Math.min(4, i + 1)]), bands: 2, layer: 'front', g: 0.36, drag: 0.9, hold: 10 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(20, 50); e.duckCd = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.cd > 0) e.cd--; if (e.duckCd > 0) e.duckCd--;
    const ad = Math.abs(F.dx(e));
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      F.face(e);
      if (e.cd <= 0 && e.ground !== false && ad > 36 && ad < 100 && Math.abs(F.dy(e)) < 40 && F.claimToken(e, 1, 120, 'melee')) { go(e, F, 'leap'); e.leapt = 0; e.struck = false; F.sfx('groan'); return; }
      if (ad > 14) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 1)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'leap') {
      if (key && i === 2) F.telegraph(e, 'glint', 14, { hold: false });
      if (i >= 4 && !e.leapt) { e.leapt = 1; F.jump(e, 3.4, e.face * 3); F.sfx('squeal'); }
      if (e.leapt && e.ground === false) { let t = 0; for (let k = 0; k < 5; k++) t += an.dur[k]; if (e.at >= t + an.dur[5] - 1) e.at = t; if (!e.struck && F.strike(e, CLAW, Math.max(1, Math.round(F.st(e).atk * 0.6)))) { e.struck = true; e.latched = true; e.harmless = true; e.gnaw = 0; F.releaseToken(e); go(e, F, 'latch'); return; } }   // (in the air: its hooks out until the floor, or him)
      if (F.done(e)) rest(e, F, F.irnd(30, 60));
    } else if (s === 'latch') {   // on him: it goes where he goes, and bites
      e.gnaw++; e.x = p.x + (p.face || 1) * 2; e.y = p.y - 14; e.vx = 0; e.vy = 0; e.ground = true; e.face = -(p.face || 1);
      if (e.gnaw % 28 === 14 && !p.dead) { F.hurt(Math.max(1, Math.round(F.st(e).atk * 0.4)), e.x); F.sfx('squelch'); }
      if (p.dead || e.gnaw > 100 || (e.gnaw > 8 && (p.atk || p.onGround === false))) shaken(e, F);
    } else if (s === 'duck') {
      if (i >= 1 && i <= 4 && e.to !== undefined) { const nx = e.x + Math.sign(e.to - e.x) * Math.min(5, Math.abs(e.to - e.x)); if (!F.wallAt(nx, e.y, 6, 16) && F.floorAt(nx, e.y - 12, e.y + 12) !== null) e.x = nx; }
      if (F.done(e)) { e.harmless = false; F.face(e); rest(e, F, 10); }
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'latch') { shaken(e, F); return true; }
    if (e.state === 'duck') return false;
    if (!e.duckCd && FREE[e.state] && (p.x - e.x) * e.face > 0 && !(a && (a.quiet || a.pierce))) {   // flat under it, and through his legs
      e.duckCd = 160; F.releaseToken(e); e.to = p.x + Math.sign(p.x - e.x || 1) * 26; e.harmless = true; go(e, F, 'duck'); F.sfx('hiss'); return false;
    }
    if (e.hp - dmg <= 0) return true;
    F.releaseToken(e); go(e, F, 'hurt'); e.cd = Math.max(e.cd, 20);
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.latched = false; e.harmless = false; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
