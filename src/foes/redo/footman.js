// The Clockwork Footman (the Household), remade from scratch: painted by tools/art/foes/redo/servants/footman.mjs.
// He keeps what he was: he walks in by the tick (each step held, then snapped), drives the snuffer's pole out level,
// and after three acts his spring is spent: he sags on the pole while the key stops (the time to strike him). He adds:
//   ratchet  wound too tight, the key spins and he shudders, cocked back (held); then the pole goes out three times,
//            a step with each. Duck it, or get out of its reach early (a jump up or at him is caught); it spends his
//            spring at once, and he runs down
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const BRASSY = ['#995f3f', '#c18b4a', '#ffe49a'];
const FREE = { idle: 1, walk: 1 }, WANT = 40, ADV = 2.5;
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
export default {
  kind: 'footman',
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(20, 40); e.rCd = 120; e.acts = 0; e.wait = 0; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.rCd > 0) e.rCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24;
      if (e.acts >= 3) { e.acts = 0; F.releaseToken(e); go(e, F, 'wind'); return; }
      if (!e.rCd && e.cd <= 0 && level && adx > 44 && adx < 84) { F.face(e); if (F.engage(e, 'ratchet')) { go(e, F, 'ratchet'); e.rCd = 300; e.cd = F.irnd(50, 80); F.sfx('tick'); } return; }
      // he walks by the tick: a step as each key of the walk comes up
      e.want = WANT;
      if (e.wait > 0) { e.wait--; if (s === 'walk') go(e, F, 'idle'); return; }
      if (s === 'walk' ? adx > WANT - 4 : adx > WANT + 10) { F.face(e); if (s !== 'walk') { go(e, F, 'walk'); return; } if (key) { if (F.step(e, e.face * ADV)) { go(e, F, 'idle'); e.wait = 12; } else if (i & 1) F.sfx('tick'); } return; }
      if (s === 'walk') go(e, F, 'idle'); F.face(e);
      if (e.cd <= 0 && level && F.engage(e, 'thrust')) { go(e, F, 'thrust'); e.cd = F.irnd(50, 80); e.acts++; }
    } else if (s === 'thrust') {
      if (key && i === 2) { F.telegraph(e, 'glint', 19, { hold: false, tip: [16, -43, 0, 0], socket: true }); F.sfx('tick'); }
      if (key && i === 4) { F.sfx('swing'); if (Math.abs(F.dx(e)) > WANT - 8) F.step(e, e.face * 4); }   // (he steps into it only where there is room: he never treads on him)
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F);
    } else if (s === 'wind') {
      if (key && i === 4) F.sfx('tick');
      if (F.done(e)) rest(e, F);
    } else if (s === 'ratchet') {
      if (key && i === 1) F.telegraph(e, 'heavy', 18, { hold: false });
      if (key && (i === 1 || i === 2)) F.sfx('tick');
      if (key && (i === 3 || i === 5 || i === 7)) { e.hd = false; F.sfx('swing'); F.sfx('tick'); if (Math.abs(F.dx(e)) > WANT - 8) F.step(e, e.face * 7); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.max(1, Math.round(F.st(e).atk * 0.6)))) e.hd = true;
      if (F.done(e)) { rest(e, F, Math.max(e.cd, 20)); e.acts = 3; }
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.state !== 'wind' && e.pz >= e.hpMax * 0.25 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.2; e.cd = Math.max(e.cd, 14); F.sfx('clank'); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 8 && !e.sprung) { e.sprung = true; F.sfx('tick'); F.debris(e.x + e.face * 20, e.y - 20, 6, BRASSY); }
    if (i === 8 && !e.fell) { e.fell = true; F.shake(3); F.sfx('thud'); F.sfx('clank'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
