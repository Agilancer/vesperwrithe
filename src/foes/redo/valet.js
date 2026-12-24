// The Valet (the Household), remade from scratch: painted by tools/art/foes/redo/servants/valet.mjs. He keeps what he
// was: he comes straight in and cuts with his master's razor, down and back up. He adds:
//   fleche  from the middle distance he draws the blade back level behind his shoulder and throws the other arm out before him
//           (held), then goes after its point in one long lunge. Jump it or stand off out of its reach; he is a
//           long time getting his feet back under him
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const CLOTH = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], PLUM = ['#240c34', '#3c1450', '#58206c', '#7a348a', '#a058aa'];
const STRIPE = [0, 1, 2, 3, 4].map((j) => [11, j, j ? 3 : 4]);   // the one stripe woven across the towel's end: [px along it, px across it, tone]
const FREE = { idle: 1, walk: 1 }, WANT = 27;
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
// walk toward him until `want` px off; true while walking (the old drill's, on the core's footing)
function close(e, F, want, sp) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.wait > 0) { e.wait--; if (e.state === 'walk') go(e, F, 'idle'); F.weave(e, want - 4, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); if (!F.walk(e, sp)) { go(e, F, 'idle'); e.wait = 12; } return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
// a stride that is one jump on its key: the towel is tied on before he thinks, so it is carried along with him (or it hangs in the air a tick)
function stride(e, F, d) { const x = e.x; F.step(e, d); const m = e.x - x; if (m && e.cloth) for (const c of e.cloth) if (c.n) for (const q of c.n) { q.x += m; q.px += m; } }
export default {
  kind: 'valet',
  cloth: [
    // the thin striped towel over his arm; it slides off and lies where it falls when he goes down
    { at: 'coat', w: [4, 5, 5, 5, 4, 4], seg: 3, ramp: CLOTH, alt: PLUM, device: STRIPE, layer: 'front', g: 0.32, drag: 0.86, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(20, 40); e.fCd = 0; e.wait = 0; e.pz = 0; e.kb = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.fCd > 0) e.fCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), level = dy > -40 && dy < 24;
      if (e.wvT > 0 && e.wvD < 0) { F.weave(e, WANT - 4, WANT + 8); return; }   // (he gives his ground before he cuts again)
      if (!e.fCd && e.cd <= 0 && level && adx > 52 && adx < 112) { F.face(e); if (F.engage(e, 'fleche')) { go(e, F, 'fleche'); e.fCd = 220; e.cd = F.irnd(50, 80); } return; }
      if (close(e, F, WANT, 1)) return; F.face(e);
      if (e.cd <= 0 && level && F.engage(e, 'slash')) { go(e, F, 'slash'); e.cd = F.irnd(40, 70); }
    } else if (s === 'slash') {
      if (key && i === 1) F.telegraph(e, 'glint', 27, { hold: false, tip: [-27, -64, 0, 0], socket: true });   // on the razor, all the while it is drawn back
      if (key && i === 3) { F.sfx('swing'); stride(e, F, e.face * 6); }
      if (key && i === 6) { F.sfx('swing'); stride(e, F, e.face * 4); }
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) { rest(e, F); if (Math.abs(F.dx(e)) < WANT - 2 && !p.dead) { e.want = WANT; e.wvT = 16; e.wvD = -1; e.wvS = 0.6; } }   // the steps he took to cut, given back
    } else if (s === 'fleche') {
      if (key && i === 2) F.telegraph(e, 'glint', 18, { hold: false });
      if (key && i === 5) { F.sfx('swingHeavy'); stride(e, F, e.face * (10 + F.clamp(Math.abs(F.dx(e)) - 80, 0, 22))); }   // (keys 2 to 4 are the held eighteen ticks)
      if (key && i === 6) stride(e, F, e.face * 12);
      if (key && i === 7) stride(e, F, e.face * 4);
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (F.done(e)) rest(e, F, Math.max(e.cd, 40));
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
    if (i === 7 && !e.rang) { e.rang = true; F.sfx('clank'); }   // the razor comes down
    if (i === 6 && !e.fell) { e.fell = true; F.shake(2); F.sfx('thud'); }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
