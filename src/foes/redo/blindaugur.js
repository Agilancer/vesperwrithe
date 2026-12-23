// The Blind Augur, the old seer in the gold crown (painted by tools/art/foes/redo/magi/blindaugur.mjs). He
// keeps what he was: blind, he sees where he will stand: a gold eye on the floor that follows him while the staff is
// lifted, a breath's stillness, and the light comes down on the place. He adds:
//   gaze       every third spell: the staff is brought down level, the ring of it turned on the floor, and its look walks
//              slowly out along the street from his feet as a shaft of light. Jump it where it is low, far from him,
//              or get behind him
//   foresight  he simply is not where the blow lands: one calm pace back, a pale image of him left where he stood.
//              It is on a cooldown, and he can be struck in the step: a second quick blow finds him
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const CHAIN = ['#323a54', '#525e7c', '#7e8ca8', '#b4c2d4', '#eaf2fa'], LINEN = ['#5a5262', '#8e8692', '#bdb6b4', '#e2dccc', '#fcf8ea'], STONE = ['#3a0e4a', '#7a2a8a', '#c25ac4', '#f0a6ee', '#fff0fc'];
const MOTES = ['#c8a038', '#f0d87a', '#fffadc'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_blindaugur_s_${s}_${i}`), MARK = names('mark', 2), BEAM = names('beam', 4);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [20, -40]; return [e.x + e.face * q[0], e.y + q[1]]; };
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
function markRun(s, F) { s.vx = s.vy = 0; const e = s.from; if (!e || e.dead || e.dying || (e.state !== 'cast' && !(e.boltAt > 0))) { s.dead = true; return; } if (s.track) { s.x += F.clamp(F.p.x - s.x, -1.6, 1.6); const f = F.floorAt(s.x, s.y - 20, s.y + 40); if (f !== null) s.y = f; } }
function beamRun(s, F) { const p = F.p, i = Math.floor(s.t / 5); if (!s.hd && (i === 1 || i === 2) && !p.dead && Math.abs(p.x - s.x) < 11 && p.y > s.y - 150 && p.y - 54 < s.y) { F.hurt(s.dmg, s.x); s.hd = true; } }
// the look that walks: a shaft from the staff's eye to a place on the floor that goes out along the street
function gazeRun(s, F) {
  const p = F.p, e = s.from; if (!e || e.dead || e.dying || e.state !== 'gaze') { s.dead = true; return; }
  const u = Math.min(1, s.t / 70), tx = e.x + s.dir * (26 + u * 190), f = F.floorAt(tx, e.y - 40, e.y + 60); if (f === null || F.wallAt(tx, f, 3, 20)) { s.dead = true; return; }
  s.ex = tx - s.x; s.ey = f - s.y; if (s.t % 4 === 0) F.debris(tx, f - 2, 1, MOTES);
  const len2 = s.ex * s.ex + s.ey * s.ey || 1, k = F.clamp(((p.x - s.x) * s.ex + (p.y - 26 - s.y) * s.ey) / len2, 0, 1);
  if (s.cool > 0) s.cool--; else if (!p.dead && Math.hypot(p.x - (s.x + s.ex * k), p.y - 26 - (s.y + s.ey * k)) < 11) { F.hurt(s.dmg, e.x); s.cool = 34; }
}
function drawGaze(ctx, s, sx, sy) {
  if (s.ex == null) return; const n = Math.ceil(Math.hypot(s.ex, s.ey));
  for (const [w, c, gap] of [[4, '#c8a038', 0], [2, '#fffadc', 0]]) { ctx.fillStyle = c; for (let k = 0; k <= n; k++) { if (w === 4 && ((k + s.t) % 9) > 6) continue; ctx.fillRect(Math.round(sx + (s.ex * k) / n) - (w >> 1), Math.round(sy + (s.ey * k) / n) - (w >> 1), w, w); } }
  ctx.fillStyle = '#f0d87a'; ctx.fillRect(Math.round(sx + s.ex) - 6, Math.round(sy + s.ey) - 1, 12, 2);
}
// the image he leaves: himself as he stood, paling out
const drawImage = (ctx, s, sx, sy, F) => { if (s.t > 4 && (s.t & 1)) return; F.drawFrame(ctx, s, 'rd_blindaugur_image_0', sx, sy, s.flip, null); };
export default {
  kind: 'blindaugur',
  stats: { fluid: 'blood', bits: ['#7e4414', '#a8661e', '#d9a633', '#7e8ca8'] },
  cloth: [
    // the two loose tails of the linen his eyes are bound in
    { at: 'band', w: [2, 2, 2, 2, 2], seg: 3, ramp: LINEN, fork: true, layer: 'back', g: 0.14, drag: 0.9, behind: -4, hold: 14 },
    { at: 'band2', w: [2, 2, 2], seg: 3, ramp: LINEN.map((c, i) => LINEN[Math.max(0, i - 1)]), layer: 'back', g: 0.16, drag: 0.9, behind: -4, hold: 14 },
    // the end of the chain at his belt, a violet stone on it (his cape and his robe are painted, on springs of their own)
    { at: 'stole', w: [1, 1, 1, 1, 1, 1], seg: 2, ramp: CHAIN, bob: { r: 2, ramp: STONE }, layer: 'front', g: 0.3, drag: 0.9, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.pz = 0; e.kb = 0; e.fsCd = 0; e.boltAt = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.fsCd > 0) e.fsCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.boltAt > 0 && --e.boltAt === 0) { const m = e.mark; e.mark = null; if (m && !m.dead) { m.dead = true; F.shoot(e, { x: m.x, y: m.y, r: -999, ghost: true, frames: BEAM, dur: 5, draw: drawHold, life: 20, dmg: Math.round(F.st(e).atk * 1.2), think: beamRun }); if (F.seen(e, 200)) { F.shake(2); F.sfx('cast'); } } }
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (adx > 230) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.42)) rest(e, F); return; }
      if (adx < 100 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.42)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -90 || dy > 60) return;
      const gaze = e.turn % 3 === 2 && Math.abs(dy) < 30;
      if (gaze ? F.claimToken(e, 1, 200, 'ranged') : F.engage(e, 'cast')) { go(e, F, gaze ? 'gaze' : 'cast'); e.turn++; e.cd = F.irnd(120, 160); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 1) { const f = F.floorAt(p.x, p.y - 34, p.y + 60) ?? p.y; if (e.mark) e.mark.dead = true; e.mark = F.shoot(e, { x: p.x, y: f, r: -999, ghost: true, frames: MARK, dur: 8, life: 200, track: true, think: markRun }); F.sfx('tick'); }
      if (key && i === 3) F.telegraph(e, 'glint', 14, { hold: false, tip: [22, -91, 0, 0], socket: true });   // in the ring
      if (key && i === 6) { if (e.mark) e.mark.track = false; e.boltAt = 16; }
      if (F.done(e) && !(e.boltAt > 0)) rest(e, F);
    } else if (s === 'gaze') {
      if (i < 3) F.face(e);
      if (key && i === 3) { F.telegraph(e, 'heavy', 10, { hold: false, tip: [54, -51, 0, 0], socket: true }); F.sfx('tell'); }
      if (key && i === 4) { const [x, y] = muzzle(e, F, 4); F.shoot(e, { x, y, dir: e.face, r: -999, ghost: true, life: 72, dmg: F.st(e).atk, draw: drawGaze, think: gazeRun }); F.sfx('cast'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'step') { if (i >= 1 && i <= 3) F.step(e, -e.face * 2.2); if (F.done(e)) rest(e, F, Math.max(e.cd, 20)); }
    else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (!e.fsCd && e.state !== 'step' && e.state !== 'hurt' && !(a && (a.quiet || a.pierce))) {   // he is not there
      e.fsCd = 170; F.releaseToken(e); e.tg = null; F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, life: 16, dmg: 0, flip: e.face < 0, draw: drawImage });
      if (e.mark) { e.mark.dead = true; e.mark = null; e.boltAt = 0; } F.face(e); go(e, F, 'step'); F.sfx('deny'); F.debris(e.x, e.y - 30, 3, MOTES); return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', open = e.state === 'step';
    if (open || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.boltAt = 0; if (e.mark) e.mark.dead = true; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
