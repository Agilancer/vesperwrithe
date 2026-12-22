// The Porcelain Doll (the Household), remade from scratch: painted by tools/art/foes/redo/servants/doll.mjs. She keeps
// what she was: she totters at him and stabs with the scissors (drawn back over her head, held), and near him her head
// goes right round on its neck and she screams a ring of sound. She adds:
//   flop   struck from the front while she is free, she goes over like a dropped toy and the blow finds nothing; she
//          lies a moment (a glint), sits bolt up and snips at his ankles. Do not swing at her on the floor: step back
//          out of the snip (or strike her from behind) and she is open for a long moment after it. Not again for a while.
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const IDLE = { idle: 1, walk: 1 };
function go(e, F, s) { e.state = s; F.anim(e, s, !IDLE[s]); e.fi = -1; e.hd = false; e.bump = 0; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const dmgOf = (e, F, k = 1) => Math.round(F.st(e).atk * k * (e.rally > 0 ? 1.25 : 1));
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// walk toward him until `want` px off; true while walking (a kerb is hopped and a gap jumped by the core's navStep)
function close(e, F, want) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } go(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
// what every tick does first: knock-back, cooldowns, the walk's own ground, a clip's steps and its blow
function tick(e, F, an, ADV) {
  const i = F.frame(e), key = i !== e.fi; e.fi = i;
  if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
  if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
  if (e.state === 'walk') { const r = F.step(e, e.face * 0.3125); if (r) e.bump = r; }
  if (key && ADV[e.state] && ADV[e.state][i]) F.step(e, e.face * ADV[e.state][i]);
  if (an.hit && an.hit[i]) { if (key && !(an.hit[i - 1]) && F.seen(e, 40)) F.sfx('swing'); if (!e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true; }
  return key ? i : -1;
}
// a blow that lands: true if it staggers (the old household's poise)
function staggers(e, dmg, a, POISE) { e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt'; return (a && a.cls === 'heavy') || e.pz >= e.hpMax * POISE * (busy ? 2 : 1); }
function fall(e, F) { if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; } }
const init0 = (e, F) => { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.fi = -1; e.hd = false; e.bump = 0; };
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], SHARDS = ['#c8c0d8', '#eae6f2', '#ffffff', '#8a86a8'];
const RING = [0, 1, 2, 3, 4].map((i) => 'rd_doll_s_ring_' + i), ADV = { lunge: [0, 0, 0, 10, 4, 0, 0, 0], flop: [0, 0, 0, 0, 0, 0, 6, 0, 0] }, POISE = 0.2, REACH = 30;
function ringRun(s, F) { const p = F.p, r = 5 + (s.t / 5) * 6, d = Math.hypot(p.x - s.x, Math.max(0, Math.abs(p.y - 27 - s.y) - 20)); if (!s.hd && !p.dead && Math.abs(d - r) < 7) { F.hurt(s.dmg, s.x); s.hd = true; } if (s.t >= 25) s.dead = true; }
export default {
  kind: 'doll',
  cloth: [
    { at: 'rib', w: [2, 2, 2, 2, 2, 1], seg: 2, ramp: WINE, layer: 'back', g: 0.2, drag: 0.88, behind: -2, hold: 8 },
    { at: 'rib', w: [2, 2, 2, 2, 1], seg: 2, ramp: WINE, layer: 'back', g: 0.26, drag: 0.84, behind: -4, hold: 8 },
  ],
  init(e, F) { init0(e, F); e.flopCd = 0; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, ADV), s = e.state, i = e.fi; if (e.flopCd > 0) e.flopCd--;
    if (IDLE[s]) {
      if (F.p.dead) { if (s === 'walk') rest(e, F); return; } if (!F.aware(e)) return; const adx = Math.abs(F.dx(e));
      if (e.cd <= 0 && adx < 110 && e.cd2 <= 0) { F.face(e); go(e, F, 'turn'); e.cd2 = 200; return; }
      if (close(e, F, REACH - 4)) return; F.face(e);
      if (e.cd <= 0 && level(e, F, 40) && F.engage(e, 'lunge')) { go(e, F, 'lunge'); e.cd = F.irnd(50, 80); }
      else if (e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 8, e.want + 8);
    } else if (s === 'turn') {
      if (k === 3) { const p = an.pt && an.pt[3]; F.shoot(e, { x: p ? e.x + e.face * p[0] : e.x, y: p ? e.y + p[1] : e.y - 30, r: -999, ghost: true, frames: RING, dur: 5, life: 30, dmg: dmgOf(e, F, 0.7), think: ringRun }); F.sfx('groan'); }
      if (F.done(e)) rest(e, F, 10);
    } else if (s === 'lunge') { if (k === 2) F.telegraph(e, 'glint', 15, { hold: false, tip: [-8, -37, 0, 0], socket: true }); if (F.done(e)) rest(e, F); }
    else if (s === 'flop') { if (k === 2) F.sfx('thud'); if (k === 3) F.telegraph(e, 'glint', 19, { hold: false }); if (k === 5) F.face(e); if (F.done(e)) rest(e, F, 30); }
    else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    const p = F.p, i = F.frame(e);
    if (e.state === 'flop' && i <= 4) return false;   // (on her back: the blade goes over her)
    if (e.hp - dmg <= 0) return true;
    if (!e.flopCd && IDLE[e.state] && e.ground !== false && (p.x - e.x) * e.face > 0 && !(a && (a.quiet || a.pierce))) { e.flopCd = 260; F.releaseToken(e); go(e, F, 'flop'); F.sfx('squeal'); return false; }
    if (e.state !== 'flop' && staggers(e, dmg, a, POISE) && e.ground !== false) { e.pz = 0; F.releaseToken(e); go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('stab'); else if (i === 4) { F.debris(e.x - e.face * 15, e.y - 4, 10, SHARDS); F.sfx('hit'); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
