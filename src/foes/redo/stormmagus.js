// The Storm Magus (the magi of Phobos), remade from scratch: painted by tools/art/foes/redo/magi/stormmagus.mjs. He
// keeps what he was: a weather-warden who holds well off and lays a storm mark on the floor: it follows him while the
// lantern is lifted, holds still a moment, and the bolt comes down on it. He adds:
//   kite  every third spell: the kite goes up off his back on its line (held, his wired fist paying it out), then it
//         runs out along the street dragging a standing arc of lightning under it, man-high. Outrun it (it dies in
//         ten paces), or clear it with a jump
//   gust  as he is struck at from the front he throws his coat open and sweeps his arm: the blow is turned, and the
//         wind off it lifts him off his feet and throws him back. From behind he is open; he cannot do it again soon
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const COAT = ['#241024', '#241024', '#391a2e', '#532a34', '#713f39'], RIBBON = ['#290c29', '#4d1238', '#821d43', '#bd3243', '#eb644c'], LEATHER = ['#40202f', '#65373c', '#8d5a47', '#b68659', '#dbb47a'], PAPER = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'];
const SPARKS = ['#3e2c96', '#7c80ea', '#c0daff', '#ffffff'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_stormmagus_s_${s}_${i}`), MARK = names('mark', 2), BOLT = names('bolt', 3), KITE = names('kite', 2);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -60]; return [e.x + e.face * q[0], e.y + q[1]]; };
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
// the mark: it follows him while it may, then holds; it goes out if its maker is struck out of the spell
function markRun(s, F) {
  s.vx = s.vy = 0; const e = s.from; if (!e || e.dead || e.dying || (e.state !== 'cast' && !(e.boltAt > 0))) { s.dead = true; return; }
  if (s.track) { s.x += F.clamp(F.p.x - s.x, -1.6, 1.6); const f = F.floorAt(s.x, s.y - 20, s.y + 40); if (f !== null) s.y = f; }
}
function boltRun(s, F) { const p = F.p; if (!s.hd && s.t < 8 && !p.dead && Math.abs(p.x - s.x) < 12 && p.y > s.y - 150 && p.y - 54 < s.y) { F.hurt(s.dmg, s.x); s.hd = true; } }
// the kite: up on its line, then away along the street, a standing arc under it
const kinks = (h) => { const P = [[0, 0]], n = 5; for (let i = 1; i <= n; i++) P.push([i === n ? 0 : (i & 1 ? 1 : -1) * (2 + Math.random() * 5), (-h * i) / n]); return P; };
function kiteRun(s, F) {
  const p = F.p, e = s.from;
  if (!s.live) { s.vx = (s.hx - s.x) * 0.12; s.vy = (s.hy - s.y) * 0.12; if (!e || e.dead || e.dying || e.state !== 'kite') s.dead = true; return; }
  s.vx = s.dir * 2.5; s.vy = Math.sin(s.t * 0.3) * 0.3; const f = F.floorAt(s.x, s.hy, s.hy + 160); s.fy = f;
  if (f === null || Math.abs(s.x - s.x0) > 200 || F.wallAt(s.x + s.vx * 2, f, 3, 20)) { s.dead = true; F.debris(s.x, s.y, 4, PAPER); return; }
  if (s.t % 3 === 0) s.pts = kinks(36); if (s.t % 6 === 0) F.debris(s.x, f - 2, 1, SPARKS);
  if (s.cool > 0) s.cool--; else if (!p.dead && Math.abs(p.x - s.x) < 9 && p.y > f - 34 && p.y - 54 < f) { F.hurt(s.dmg, s.x - s.dir * 10); s.cool = 30; }
}
function drawKite(ctx, s, sx, sy, F) {
  F.drawFrame(ctx, s, KITE[(s.t >> 3) & 1], sx, sy, s.dir < 0, null);
  if (!s.live || s.fy == null || !s.pts) return; const by = sy + (s.fy - s.y);
  ctx.fillStyle = '#9eaad4'; for (let y = sy + 8; y < by - 38; y += 3) ctx.fillRect(Math.round(sx), Math.round(y), 1, 2);   // its line
  for (const [w, c] of [[4, '#7c80ea'], [2, '#ffffff']]) { ctx.fillStyle = c; for (let i = 0; i + 1 < s.pts.length; i++) { const a = s.pts[i], b = s.pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let k = 0; k <= n; k++) ctx.fillRect(Math.round(sx + a[0] + ((b[0] - a[0]) * k) / n) - (w >> 1), Math.round(by + a[1] + ((b[1] - a[1]) * k) / n) - (w >> 1), w, w); } }
}
export default {
  kind: 'stormmagus',
  stats: { fluid: 'blood', bits: ['#532a34', '#915e3e', '#c18b4a', '#c0daff'] },
  cloth: [
    // the coat's two tails, the cap's loose ear-flap, the kite's tail of rag bows
    { at: 'tailF', w: [5, 5, 4, 4, 3], seg: 3, ramp: COAT.map((c, i) => COAT[Math.max(0, i - 1)]), layer: 'back', g: 0.26, drag: 0.87, behind: -3, hold: 14 },
    { at: 'tailN', w: [6, 6, 5, 5, 4, 4], seg: 3, ramp: COAT, layer: 'back', g: 0.28, drag: 0.87, behind: -5, hold: 14 },
    { at: 'flap', w: [3, 3, 2, 2], seg: 2, ramp: LEATHER, layer: 'back', g: 0.22, drag: 0.88, behind: -1, hold: 14 },
    { at: 'ktail', w: [1, 3, 1, 3, 1, 3, 1, 3], seg: 3, ramp: RIBBON, layer: 'back', g: 0.1, lift: 0.04, drag: 0.9, behind: -6, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.turn = 0; e.pz = 0; e.kb = 0; e.gustCd = 40; e.boltAt = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.gustCd > 0) e.gustCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.boltAt > 0 && --e.boltAt === 0) { const m = e.mark; e.mark = null; if (m && !m.dead) { m.dead = true; F.shoot(e, { x: m.x, y: m.y, r: -999, ghost: true, frames: BOLT, dur: 4, draw: drawHold, life: 12, dmg: Math.round(F.st(e).atk * 1.2), think: boltRun }); if (F.seen(e, 200)) { F.shake(4); F.sfx('shot'); } } }
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.gustCd && p.atk && adx < 84 && Math.abs(dy) < 50 && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'gust'); e.gustCd = 300; return; }   // his blade is coming: the gust
      if (adx > 230) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }
      if (adx < 90 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.7)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -90 || dy > 60) return;
      const kite = e.turn % 3 === 2 && Math.abs(dy) < 30 && adx > 70;
      if (kite ? F.claimToken(e, 1, 200, 'ranged') : F.engage(e, 'cast')) { go(e, F, kite ? 'kite' : 'cast'); e.turn++; e.cd = F.irnd(120, 160); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 1) { const f = F.floorAt(p.x, p.y - 34, p.y + 60) ?? p.y; if (e.mark) e.mark.dead = true; e.mark = F.shoot(e, { x: p.x, y: f, r: -999, ghost: true, frames: MARK, dur: 6, life: 200, track: true, think: markRun }); F.sfx('tick'); }
      if (key && i === 4 && e.mark) { e.mark.track = false; F.telegraph(e, 'glint', 12, { hold: false }); }
      if (key && i === 6) { if (e.mark) e.mark.track = false; e.boltAt = 10; }
      if (F.done(e) && !(e.boltAt > 0)) rest(e, F);
    } else if (s === 'kite') {
      if (i < 3) F.face(e);
      if (key && i === 2) { const [x, y] = muzzle(e, F, 2); e.kt = F.shoot(e, { x, y, hx: e.x + e.face * 34, hy: e.y - 84, x0: e.x + e.face * 34, dir: e.face, r: -999, ghost: true, life: 320, dmg: F.st(e).atk, live: false, draw: drawKite, think: kiteRun }); F.sfx('swing'); }
      if (key && i === 3) F.telegraph(e, 'heavy', 20, { hold: false });
      if (key && i === 5 && e.kt && !e.kt.dead) { e.kt.live = true; e.kt.pts = kinks(36); e.kt = null; F.sfx('shot'); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'gust') {
      if (key && i === 2) { F.sfx('swingHeavy'); const d = (p.x - e.x) * e.face; if (!p.dead && d > 0 && d < 96 && Math.abs(F.dy(e)) < 60) { p.vx = e.face * 5.2; p.vy = -4; p.onGround = false; F.spawnFx('dust', p.x, p.y); } }
      if (F.done(e)) rest(e, F, Math.max(e.cd, 30));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'gust' && !(a && (a.quiet || a.pierce))) { const fr = F.frame(e); if (fr >= 1 && fr <= 4 && (p.x - e.x) * e.face > 0) { F.sfx('deny'); F.debris(e.x + e.face * 14, e.y - 30, 4, PAPER); return false; } }   // lost in the wind
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; if (e.kt) { e.kt.dead = true; e.kt = null; } go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.boltAt = 0; if (e.kt) e.kt.dead = true; if (e.mark) e.mark.dead = true; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
