// The Music-Box Dancer (the Household), remade from scratch: painted by tools/art/foes/redo/servants/ballerina.mjs.
// She keeps what she was: she holds her distance, then comes across the floor in a spin that cuts all the way (faster
// as it goes), or goes over it in a grand jeté. She adds:
//   kick   when he walks in under her guard she rises into an arabesque, one leg drawn high behind her (held: a
//          glint), and brings it through and up like a fan. It reaches a stride before her and no farther: step back
//          out of it, or be behind her, and strike while the leg comes down.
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
  if (e.state === 'walk') { const r = F.step(e, e.face * 0.5); if (r) e.bump = r; }
  if (key && ADV[e.state] && ADV[e.state][i]) F.step(e, e.face * ADV[e.state][i]);
  if (an.hit && an.hit[i]) { if (key && !(an.hit[i - 1]) && F.seen(e, 40)) F.sfx('swing'); if (!e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true; }
  return key ? i : -1;
}
// a blow that lands: true if it staggers (the old household's poise)
function staggers(e, dmg, a, POISE) { e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt'; return (a && a.cls === 'heavy') || e.pz >= e.hpMax * POISE * (busy ? 2 : 1); }
function fall(e, F) { if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; } }
const init0 = (e, F) => { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.fi = -1; e.hd = false; e.bump = 0; };
const BLUE = ['#0e1c3a', '#1c3e6a', '#3474a0', '#6cb0d0', '#b4e4ee'], SHARDS = ['#c8c0d8', '#eae6f2', '#ffffff', '#8a86a8'];
const ADV = { leap: [0, 8, 8, 6, 0, 0], kick: [0, 0, 0, 0, 2, 3, 0, 0, 0] }, POISE = 0.25;
export default {
  kind: 'ballerina',
  cloth: [{ at: 'rib', w: [2, 2, 2, 2, 2, 1], seg: 2, ramp: BLUE, fork: 2, layer: 'back', g: 0.16, drag: 0.88, behind: -2, hold: 8, when: (e) => !e.dying }],
  init(e, F) { init0(e, F); },
  think(e, F) {
    const an = F.an(e); if (!an) return; const k = tick(e, F, an, ADV), s = e.state;
    if (IDLE[s]) {
      if (F.p.dead) { if (s === 'walk') rest(e, F); return; } if (!F.aware(e)) return; const adx = Math.abs(F.dx(e));
      if (e.cd <= 0 && adx < 200 && level(e, F, 30)) {
        F.face(e);
        if (adx < 36) { if (!F.engage(e, 'kick')) return; go(e, F, 'kick'); e.cd = F.irnd(70, 100); return; }
        if (!F.engage(e, 'spin')) return;
        if (adx > 70 && adx < 110 && Math.random() < 0.4) go(e, F, 'leap'); else { go(e, F, 'spin'); e.sp = 0.6; e.runT = 0; }
        e.cd = F.irnd(80, 120); return;
      }
      close(e, F, 90); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8);
    } else if (s === 'spin') {
      e.runT++; e.sp = Math.min(2.8, e.sp + 0.08); const r = F.step(e, e.face * e.sp); F.strike(e, [-10, -46, 20, 44], dmgOf(e, F));
      if (e.runT % 12 === 0 && F.seen(e, 0)) F.sfx('swing'); if (r || e.runT > 90 || (F.p.x - e.x) * e.face < -70) { F.face(e); rest(e, F); }
    } else if (s === 'leap') { if (k === 4) F.spawnFx('dust', e.x, e.y); if (F.done(e)) rest(e, F); }
    else if (s === 'kick') { if (k === 2) F.telegraph(e, 'glint', 16, { hold: false }); if (F.done(e)) rest(e, F); }
    else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    if (e.hp - dmg <= 0) return true;
    if (staggers(e, dmg, a, POISE) && e.ground !== false) { e.pz = 0; F.releaseToken(e); go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 2) F.sfx('stab'); else if (i === 5) { F.debris(e.x + e.face * 18, e.y - 6, 10, SHARDS); F.sfx('hit'); } } fall(e, F); if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
