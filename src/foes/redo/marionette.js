// The Marionette (the Household), remade from scratch: painted by tools/art/foes/redo/servants/marionette.mjs. It keeps
// what it was: it is jerked along to him and kicks (its knee hauled to its chest and held, then let go); a blow that
// would stagger another knocks it limp instead, a heap of sticks, until its strings haul it up again. It adds:
//   hoist  when he swings at it, the hand above snatches it clean off the floor (the blade passes under its feet), holds
//          it there on taut strings (a crimson tell) and drops it on him with both feet. It comes down nearly where it
//          went up: walk out from under it and strike as it lands. Not again for a while.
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
  if (e.wait > 0) { e.wait--; weave(e, F, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
// what every tick does first: knock-back, cooldowns, the walk's own ground, a clip's steps and its blow
function tick(e, F, an, ADV) {
  const i = F.frame(e), key = i !== e.fi; e.fi = i;
  if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
  if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
  if (e.state === 'walk') { const r = F.step(e, e.face * 0.5); if (r) e.bump = r; }
  if (key && ADV[e.state] && ADV[e.state][i]) F.step(e, e.face * ADV[e.state][i]);
  if (an.hit && an.hit[i]) { if (key && !(an.hit[i - 1]) && F.seen(e, 40)) F.sfx('swing'); if (!e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true; }
  return key ? i : -1;
}
// a blow that lands: true if it staggers (the old household's poise)
function staggers(e, dmg, a, POISE) { e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt'; return (a && a.cls === 'heavy') || e.pz >= e.hpMax * POISE * (busy ? 2 : 1); }
function fall(e, F) { if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; } }
// footsies while it waits; when they take it back it steps back (its feet the other way under it), facing him
const weave = (e, F, lo, hi) => F.weave(e, lo, hi);   // (the core plays her `back` clip while she gives ground, and stops it)
const init0 = (e, F) => { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.fi = -1; e.hd = false; e.bump = 0; };
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], WOOD = ['#5a3a22', '#8a5a32', '#b88a52'];
const ADV = { kick: [0, 0, 0, 4, 0, 0, 0, 0] }, POISE = 0.3, REACH = 30;
export default {
  kind: 'marionette',
  cloth: [{ at: 'sash', w: [3, 3, 3, 2, 2, 2, 1], seg: 2, ramp: WINE, fringe: 1, layer: 'back', g: 0.22, drag: 0.87, behind: -2, hold: 8 }],
  init(e, F) { init0(e, F); },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, ADV), s = e.state, i = e.fi, p = F.p;
    if (IDLE[s]) {
      if (p.dead) { if (s === 'walk') rest(e, F); return; } if (!F.aware(e)) return; const adx = Math.abs(F.dx(e));
      if (e.cd2 <= 0 && adx < 48 && p.atk && e.ground !== false && level(e, F, 40) && F.engage(e, 'hoist')) { F.face(e); go(e, F, 'hoist'); e.cd2 = 240; F.sfx('creak'); return; }
      if (close(e, F, REACH - 6)) return; F.face(e);
      if (e.cd <= 0 && level(e, F, 40) && F.engage(e, 'kick')) { go(e, F, 'kick'); e.cd = F.irnd(40, 70); }
      else if (e.cd > 0 && e.aw && e.want) weave(e, F, e.want - 18, e.want + 8);
    } else if (s === 'kick') { if (k === 2) F.telegraph(e, 'glint', 15, { hold: false, tip: [7, -16, 0, 0], socket: true }); if (F.done(e)) rest(e, F); }
    else if (s === 'hoist') {
      if (k === 2) F.telegraph(e, 'heavy', 14, { hold: false });
      if (i >= 1 && i <= 3) { const d = F.dx(e); if (Math.abs(d) > 4) F.step(e, Math.sign(d) * 0.8); }
      if (k === 5) { F.spawnFx('dust', e.x, e.y); F.shake(2); F.sfx('thud'); }
      if (F.done(e)) rest(e, F, 30);
    } else if (s === 'drop') { if (k === 2) { F.sfx('thud'); F.debris(e.x, e.y - 6, 4, WOOD); } if (F.done(e)) { go(e, F, 'up'); F.sfx('rise'); } }
    else if (s === 'up') { if (F.done(e)) { F.face(e); rest(e, F, 12); } }
    else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    const i = F.frame(e);
    if (e.state === 'hoist' && i >= 1 && i <= 4) return false;   // (aloft: the blade passes under its feet)
    if (e.hp - dmg <= 0) return true;
    if (e.state !== 'drop' && e.state !== 'up' && e.state !== 'hoist' && staggers(e, dmg, a, POISE) && e.ground !== false) { e.pz = 0; F.releaseToken(e); go(e, F, 'drop'); }   // limp
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) { F.sfx('thud'); F.debris(e.x, e.y - 6, 6, WOOD); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
