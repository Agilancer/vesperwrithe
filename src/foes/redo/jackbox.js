// The Jack-in-the-Box (the Household), remade from scratch: painted by tools/art/foes/redo/servants/jackbox.mjs. It
// keeps what it was: a box set in a room, its crank ticking round; when he comes near the lid goes and the head bursts
// out on its spring, lashes about over the box a while, and sinks back. It adds:
//   snap   once while he is out he draws right back on his spring, mouth wide (held: a crimson tell), and is thrown
//          the length of it at him, low. Step back past the end of the spring (or jump). He hangs limp at the end of it
//          a long moment afterwards, down where a blade can reach him.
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
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], BONE = ['#603d68', '#97758c', '#cab19f', '#f0dfbc', '#fffcdf'], BELL = ['#6d3b37', '#c18b4a', '#ffe49a'], TIN = ['#7a234d', '#ac3b55', '#c18b4a', '#7e94c2'];
const NONE = {}, away = (e) => e.state === 'idle' || e.state === 'walk' || e.dying;
export default {
  kind: 'jackbox',
  cloth: [
    { at: 'capA', w: [2, 2, 1], seg: 2, ramp: WINE, layer: 'back', g: 0.2, drag: 0.86, hold: 6, bob: { r: 1.5, ramp: BELL }, when: (e) => !away(e) },
    { at: 'capB', w: [2, 1, 1], seg: 2, ramp: BONE, layer: 'front', g: 0.22, drag: 0.86, hold: 6, bob: { r: 1.5, ramp: BELL }, when: (e) => !away(e) },
  ],
  init(e, F) { init0(e, F); e.cd = 20; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, NONE), s = e.state, adx = Math.abs(F.dx(e));
    if (IDLE[s]) {
      if (s === 'walk') go(e, F, 'idle'); if (F.p.dead || !F.aware(e)) return;
      if ((F.G.tick & 31) === 0 && F.seen(e, 0)) F.sfx('tick');
      if (e.cd <= 0 && adx < 64 && level(e, F, 90, 30)) { F.face(e); go(e, F, 'pop'); e.cd = 70; }
    } else if (s === 'pop') { if (k === 3) { F.sfx('jump'); F.sfx('candle'); } if (F.done(e)) { go(e, F, 'out'); e.outT = 50; e.snapped = false; } }
    else if (s === 'out') {
      e.outT--; if (e.outT % 24 === 0) e.hd = false;
      if (!e.snapped && e.outT < 36 && e.outT > 0 && adx > 14 && adx < 64 && !F.p.dead && F.engage(e, 'snap')) { F.face(e); e.snapped = true; go(e, F, 'snap'); return; }
      if (e.outT <= 0) go(e, F, 'sink');
    } else if (s === 'snap') { if (k === 2) F.telegraph(e, 'heavy', 10, { hold: false }); if (k === 3) F.sfx('jump'); if (F.done(e)) { F.releaseToken(e); go(e, F, 'out'); e.outT = 14; } }
    else if (s === 'sink') { if (k === 2) F.sfx('thud'); if (F.done(e)) rest(e, F); }
    else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) { return true; },   // (tin: nothing staggers it)
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) { F.sfx('jump'); F.sfx('candle'); } else if (i === 4) { F.sfx('thud'); F.debris(e.x, e.y - 12, 6, TIN); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
