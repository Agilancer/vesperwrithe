// The Puppeteer's Hand (the Household), remade from scratch: painted by tools/art/foes/redo/servants/puppethand.mjs.
// It keeps what it was: it hangs over him on its strings, turns palm down (held) and falls flat on him, and flicks at
// him with a cocked forefinger when he is beside it. It adds:
//   sweep  from a little way off it comes down onto its fingertips, drums them twice on the floor (held: a crimson
//          tell and a mark along the floor) and RUNS at him on its fingers, the width of the mark. It cannot be
//          sidestepped: jump it. It is on the floor, in reach, while it drums and for a moment after it stops.
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const IDLE = { idle: 1, walk: 1 };
function go(e, F, s) { e.state = s; F.anim(e, s, !IDLE[s]); e.fi = -1; e.hd = false; e.bump = 0; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const dmgOf = (e, F, k = 1) => Math.round(F.st(e).atk * k * (e.rally > 0 ? 1.25 : 1));
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
function startOf(an, i) { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; }
function hold(e, F, i) { const an = F.an(e); if (an && F.frame(e) >= i) { e.at = startOf(an, i) + 1; e.fi = i; } }
function seek(e, F, i) { const an = F.an(e); if (an) e.at = startOf(an, i); }
// what every tick does first: knock-back, cooldowns, a clip's steps and its blow; -> the key it has just come to (or -1)
function tick(e, F, an, ADV) {
  const i = F.frame(e), key = i !== e.fi; e.fi = i;
  if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
  if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
  if (key && ADV[e.state] && ADV[e.state][i]) { const r = F.step(e, e.face * ADV[e.state][i]); if (r && e.state === 'walk') e.bump = r; }
  if (an.hit && an.hit[i]) { if (key && !an.hit[i - 1] && F.seen(e, 40)) F.sfx('swing'); if (!e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true; }
  return key ? i : -1;
}
function staggers(e, dmg, a, POISE) { e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt'; return (a && a.cls === 'heavy') || e.pz >= e.hpMax * POISE * (busy ? 2 : 1); }
function fall(e, F) { if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; } }
const init0 = (e, F) => { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.fi = -1; e.hd = false; e.bump = 0; };
const STR = ['#2d1730', '#5b3850', '#926d6b', '#c6a483', '#eed8aa'], WOOD = ['#5a3a22', '#8a5a32', '#b88a52', '#7a234d'];
const POISE = 0.3, NONE = {};
const ground = (e, F) => F.floorAt(e.x, e.y - 4, e.y + 8);
export default {
  kind: 'puppethand',
  cloth: [
    { at: 'sa', w: [1, 1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: STR, layer: 'back', g: 0.2, drag: 0.9, hold: 8 },
    { at: 'sb', w: [1, 1, 1, 1, 1], seg: 2, ramp: STR, layer: 'back', g: 0.24, drag: 0.88, hold: 8 },
  ],
  init(e, F) { init0(e, F); e.down = false; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, NONE), s = e.state, i = e.fi, p = F.p;
    if (IDLE[s]) {
      if (p.dead || !F.aware(e)) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); return; }
      const dx = F.dx(e), adx = Math.abs(dx); if (s !== 'walk') go(e, F, 'walk'); F.face(e);
      const ty = p.y - 70, tx = p.x - Math.sign(dx || 1) * 6; F.fly(e, tx, ty, 0.12, 1.8);
      if (e.cd <= 0 && adx < 18 && Math.abs(e.y - ty) < 16 && F.engage(e, 'slam')) { go(e, F, 'slam'); e.vx = e.vy = 0; e.down = false; e.cd = F.irnd(70, 100); }
      else if (e.cd <= 0 && e.cd2 <= 0 && adx > 44 && adx < 130 && p.onGround !== false && F.engage(e, 'sweep')) { go(e, F, 'sweep'); e.vx = e.vy = 0; e.down = false; e.runs = 0; e.cd2 = 260; e.cd = F.irnd(70, 100); }
      else if (e.cd <= 0 && adx < 50 && Math.abs(e.y - (p.y - 30)) < 24 && F.engage(e, 'flick')) { go(e, F, 'flick'); e.cd = F.irnd(50, 80); }
    } else if (s === 'slam') {
      if (k === 1) F.telegraph(e, 'heavy', 16, { hold: false });
      if (i < 2) { e.vy = -0.3; F.move(e); }
      else if (i === 2 || (i === 3 && !e.down)) { hold(e, F, 2); const f = ground(e, F); if (f !== null) { e.y = f; e.down = true; seek(e, F, 3); F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y, { flip: true }); } else { e.vy = Math.min(7, e.vy + 0.8); e.y += e.vy; F.strike(e, [-20, -30, 40, 30], dmgOf(e, F)); } }
      else if (i === 5) { e.vy = -1; F.move(e); }
      if (F.done(e)) { e.down = false; rest(e, F); }
    } else if (s === 'flick') { if (k === 2) F.telegraph(e, 'glint', 9, { hold: false }); e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) rest(e, F); }
    else if (s === 'sweep') {
      if (!e.down) { hold(e, F, 1); const f = ground(e, F); if (f !== null) { e.y = f; e.down = true; e.vy = 0; seek(e, F, 2); F.face(e); F.sfx('knock'); F.telegraph(e, 'heavy', 18, { hold: false }); F.rune(e.x + e.face * 58, e.y, 18, { w: 116 }); } else { e.vy = Math.min(5, e.vy + 0.5); e.y += e.vy; } }
      else if (k === 3) F.sfx('knock');
      else if (i >= 4 && i <= 7) { const nx = e.x + e.face * 3.2; if (!F.wallAt(nx, e.y, 12, 20) && F.floorAt(nx, e.y - 6, e.y + 6) !== null) e.x = nx; else e.runs = 9; if (i === 7 && e.runs < 2) { e.runs++; seek(e, F, 4); e.fi = -1; } }
      else if (i >= 8) { e.vy = -1.4; F.move(e); }
      if (F.done(e)) { e.down = false; rest(e, F, 30); }
    } else { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) rest(e, F); }   // struck
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    if (staggers(e, dmg, a, POISE)) { e.pz = 0; F.releaseToken(e); go(e, F, 'hurt'); e.vx = Math.sign(e.x - F.p.x) * 2; e.vy = 0; e.down = false; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; e.vy = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) { F.sfx('thud'); F.debris(e.x, e.y - 6, 5, WOOD); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
