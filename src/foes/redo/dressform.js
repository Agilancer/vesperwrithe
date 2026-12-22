// The Dress Form (the Household), remade from scratch: painted by tools/art/foes/redo/servants/dressform.mjs. It keeps
// what it was: it hops to him on its stand, rocks back with its seam wide (held) and comes down on him full length,
// and lies there a long moment. It adds:
//   pins   from a way off it winds itself up on its stand, every pin in its cushion standing (held: a glint), and
//          comes round letting three of them go, one after another, low, level and high. They can be struck out of
//          the air; or jump the low one and stand under the high one. It is open while it unwinds.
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
function close(e, F, want) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } go(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') go(e, F, 'walk'); return true; }
  if (e.state === 'walk') go(e, F, 'idle'); return false;
}
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], TAPE = ['#2a1a08', '#4e360c', '#7c5a14', '#a8841e', '#d4b23a'], BITS = ['#5a3a22', '#8a5a32', '#b88a52', '#7a234d'];
const ADV = { walk: [0, 4, 4, 4, 0, 0] }, POISE = 0.3, PIN = ['rd_dressform_s_pin_0'];
export default {
  kind: 'dressform',
  cloth: [
    { at: 'train', w: [4, 4, 3, 3, 2], seg: 2, ramp: WINE, layer: 'back', g: 0.4, drag: 0.82, behind: -4, hold: 8 },
    { at: 'tape', w: [2, 2, 2, 2, 2, 2, 2], seg: 2, ramp: TAPE, alt: ['#2a1a08', '#2a1a08', '#4e360c', '#7c5a14', '#a8841e'], bands: 2, layer: 'front', g: 0.3, drag: 0.88, hold: 8 },
  ],
  init(e, F) { init0(e, F); },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, ADV), s = e.state, p = F.p;
    if (s === 'walk' && k === 4 && F.seen(e, 0)) F.sfx('thud');
    if (IDLE[s]) {
      if (p.dead) { if (s === 'walk') rest(e, F); return; } if (!F.aware(e)) return; const adx = Math.abs(F.dx(e));
      if (e.cd2 <= 0 && adx > 70 && adx < 170 && level(e, F, 40) && e.ground !== false && F.engage(e, 'pins')) { F.face(e); go(e, F, 'pins'); e.cd2 = 220; return; }
      if (close(e, F, 40)) return; F.face(e);
      if (e.cd <= 0 && adx < 56 && level(e, F, 40) && F.engage(e, 'topple')) { go(e, F, 'topple'); e.cd = F.irnd(60, 90); }
      else if (e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8);
    } else if (s === 'topple') { if (k === 1) F.telegraph(e, 'heavy', 31, { hold: false, tip: [-12, -53, 0, 0], socket: true }); if (k === 3) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 20, e.y); } if (F.done(e)) rest(e, F); }
    else if (s === 'pins') {
      if (k === 2) F.telegraph(e, 'glint', 10, { hold: false });
      if (k >= 3 && k <= 5) { const q = an.pt && an.pt[k], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 48, ty = p.y - [10, 30, 52][k - 3], T = Math.max(12, Math.abs(p.x - x) / 3.4); F.shoot(e, { x, y, vx: e.face * 3.4, vy: F.clamp((ty - y) / T, -1.6, 1.6), g: 0, r: 3, life: 90, parry: true, flip: e.face < 0, frames: PIN, dur: 9 }); F.sfx('swing'); }
      if (F.done(e)) rest(e, F, 30);
    } else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    if (staggers(e, dmg, a, POISE) && e.ground !== false) { e.pz = 0; F.releaseToken(e); go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 4) { F.sfx('thud'); F.debris(e.x + e.face * 30, e.y - 6, 6, BITS); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
