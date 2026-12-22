// The Butler (the Household), remade from scratch: painted by tools/art/foes/redo/servants/butler.mjs. He keeps what
// he was: he holds his distance, takes a plate off the tower with the hand from behind his back and flicks it at him
// (his blade breaks it in the air; it breaks where it lands), and serves the salver's rim to whoever stands at his
// elbow. He adds:
//   lash    at the middle distance the tablecloth comes out from behind his back, hangs at arm's length behind him
//           (held), and is cracked out low and long. Jump it, or be inside it at his breast
//   salver  struck at from the front he tips the salver up between them: a blow or a missile rings off the silver
//           (the tower leans and does not fall), and he answers with a bow that is a blow of the head. From behind
//           he is open; he cannot do it again for a while
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const COAT = ['#0f1027', '#1a1b3a', '#28274b', '#3b395e', '#515071'];
const SILVER = ['#5465a1', '#7e94c2', '#b2cadf', '#e1f9fb'], SHARDS = ['#8787b2', '#bdbfd1', '#f2e5da', '#ffffec'];
const PLATE = [0, 1, 2, 3].map((i) => `rd_butler_s_plate_${i}`);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
function plateEnd(s, F) { F.debris(s.x, s.y, 6, SHARDS); F.sfx('stab'); }
export default {
  kind: 'butler',
  cloth: [
    // the coat's two tails
    { at: 'tailA', w: [4, 4, 4, 4, 3, 3, 2], seg: 3, ramp: COAT, layer: 'back', g: 0.28, drag: 0.87, behind: -4, hold: 14 },
    { at: 'tailB', w: [4, 4, 4, 3, 3, 2], seg: 3, ramp: COAT.map((c, i) => COAT[Math.max(0, i - 1)]), layer: 'back', g: 0.28, drag: 0.87, behind: -2, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.cd2 = 0; e.lCd = 60; e.gCd = 40; e.fleeT = 0; e.pz = 0; e.kb = 0; e.ringT = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.lCd > 0) e.lCd--; if (e.gCd > 0) e.gCd--; if (e.ringT > 0) e.ringT--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = Math.abs(dy) < 44;
      if (e.fleeT > 0) { e.fleeT--; F.face(e); if (s !== 'back') go(e, F, 'back'); if (!F.step(e, -e.face * 0.8)) e.fleeT = 0; if (e.fleeT > 0) return; }
      F.face(e);
      if (!e.gCd && p.atk && adx < 62 && level && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'salver'); e.gCd = 260; return; }   // his blade is coming: the silver
      if (e.cd <= 0 && level && adx < 34) { if (F.engage(e, 'serve')) { go(e, F, 'serve'); e.cd = F.irnd(60, 90); } return; }
      if (e.cd <= 0 && !e.lCd && level && adx >= 40 && adx < 92) { if (F.engage(e, 'lash')) { go(e, F, 'lash'); e.cd = F.irnd(70, 100); e.lCd = 200; F.sfx('swing'); } return; }
      if (adx < 70 && e.cd2 <= 0 && e.cd > 20) { e.fleeT = 30; e.cd2 = 140; return; }
      if (e.cd <= 0 && Math.abs(dy) < 70 && adx > 40) { if (F.engage(e, 'throw')) { go(e, F, 'throw'); e.cd = F.irnd(60, 90); } return; }
      if (adx > 220) { if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.55)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'throw') {
      if (key && i === 2) F.telegraph(e, 'glint', 20, { hold: false });
      if (key && i === 5) {
        const q = (an.pt && an.pt[5]) || [22, -46], x = e.x + e.face * q[0], y = e.y + q[1], T = F.clamp(Math.abs(p.x - x) / 3.4, 10, 70), vy = F.clamp((p.y - 34 - y - 0.5 * 0.08 * T * T) / T, -3, 1);
        F.shoot(e, { x, y, vx: e.face * 3.4, vy, g: 0.08, r: 5, parry: true, frames: PLATE, dur: 3, life: 160, onEnd: plateEnd }); F.sfx('swing');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'serve') {
      if (key && i === 2) F.telegraph(e, 'glint', 18, { hold: false });
      if (key && i === 4) { F.sfx('swing'); F.step(e, e.face * 5); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) { e.hd = true; F.sfx('clang'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'lash') {
      if (key && i === 2) F.telegraph(e, 'heavy', 21, { hold: false });
      if (key && i === 5) F.sfx('swing');
      if (key && i === 6) F.sfx('shot');
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 40));
    } else if (s === 'salver') {
      if (key && i === 5) F.telegraph(e, 'glint', 7, { hold: false });
      if (key && i === 6) { F.sfx('swing'); F.step(e, e.face * 8); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.max(1, Math.round(F.st(e).atk * 0.6)))) { e.hd = true; if (!p.dead) p.vx = e.face * 3; }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'salver' && !(a && (a.quiet || a.pierce)) && F.frame(e) <= 4 && (p.x - e.x) * e.face > 0) { F.sfx('clang'); F.shake(2); e.ringT = 9; F.debris(e.x + e.face * 16, e.y - 54, 5, SILVER); return false; }   // rung off the silver
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if (e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; e.fleeT = 0; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 1.6; e.cd = Math.max(e.cd, 14); F.sfx('clank'); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    const i = F.frame(e);
    if (i === 3 && !e.broke) { e.broke = true; F.sfx('stab'); F.debris(e.x + e.face * 24, e.y - 4, 6, SHARDS); }
    if (i === 5 && !e.fell) { e.fell = true; F.shake(3); F.sfx('thud'); F.sfx('clang'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    if (e.state === 'salver' && e.ringT > 0) { F.drawFrame(ctx, e, `rd_butler_ring_${Math.min(2, 2 - Math.floor((e.ringT - 1) / 3))}`, sx, sy, e.face < 0, null); return; }   // the silver ringing
    F.drawAnim(ctx, e, sx, sy);
  },
};
