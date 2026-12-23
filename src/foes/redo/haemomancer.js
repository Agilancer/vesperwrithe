// The Haemomancer, remade (painted by tools/art/foes/redo/casters/haemomancer.mjs). He keeps his distance and his old
// art:
//   cast       the lancet lifted high over his own forearm, held; the cut, and the blood flicked to the floor, where
//              it runs at him raising thorns as it goes (jump the run)
// and two things of his own:
//   castPool   the chalice lifted over his head in both hands, brimming, held; tipped out, and a pool spreads under
//              the hero's feet (a rune, the pool widening); then tall thorns stand up out of it. Leave the pool
//   transfuse  his ward. The first blow that would land on him when he has it finds only blood: he is a column of it
//              that leaps in an arc over the hero's head (you can see where it will come down) and stands up again
//              there, paler, bent and gasping: open, and he has no more of it for a good while. Follow the arc
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_haemomancer_s_' + n + '_' + i);
const SPIKE = N('spike', 5), GEYSER = N('geyser', 6), POOL = N('pool', 3), STREAM = N('stream', 3);
const COAT = ['#411135', '#62183e', '#8a2541', '#b13f41', '#d17150'], LINEN = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], GARNET = ['#2a0410', '#5e0818', '#981020', '#d42a2a', '#ee7a55'];
const RED = ['#5e0818', '#981020', '#d42a2a', '#ee7a55'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 50, FAR = 170;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const standing = (p, x, y, w) => !p.dead && Math.abs(p.x - x) < w && Math.abs(p.y - y) < 10;
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);

// ---- his blood
function spikeRun(s, F) { if (!s.hd && s.t > 3 && s.t < 14 && standing(F.p, s.x, s.y, 9)) { F.hurt(s.dmg, s.x); s.hd = true; } }
function spikeRunner(s, F) {
  const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f;
  if (s.t % 7 === 1) { F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: SPIKE, dur: 4, draw: drawHold, life: 20, dmg: s.dmg, think: spikeRun }); if (F.seen(s.from, 40)) F.sfx('stab'); }
}
function geyserRun(s, F) { const p = F.p; if (!s.hd && s.t > 3 && s.t < 16 && !p.dead && Math.abs(p.x - s.x) < 19 && p.y > s.y - 40 && p.y < s.y + 6) { F.hurt(s.dmg, s.x); s.hd = true; } }
function poolRun(s, F) {
  if (s.t !== 34) return; s.dead = true;
  F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: GEYSER, dur: 4, draw: drawHold, life: 24, dmg: s.dmg, think: geyserRun }); F.sfx('stab'); F.shake(2); F.debris(s.x, s.y - 10, 6, RED);
}
function pool(e, F) {
  const p = F.p, tx = p.x, fy = F.floorAt(tx, p.y - 8, p.y + 120) ?? p.y;
  F.rune(tx, fy, 34, { w: 22 });
  F.shoot(e, { x: tx, y: fy, r: -999, ghost: true, frames: POOL, dur: 9, draw: drawHold, life: 40, dmg: dmgOf(e, F, 1.25), think: poolRun }); F.sfx('hiss');
}
// where the column comes down: past the hero, on his far side (or, no floor there, back the way it came)
function transfuse(e, F) {
  const p = F.p, side = sgn(e.x - p.x) || 1, G = F.G; let tx = e.x, ty = e.y;
  for (const d of [-side * 96, side * 120, -side * 64]) { const x = p.x + d, f = F.floorAt(x, p.y - 40, p.y + 40); if (f !== null && x > 24 && x < (G.rw || 1e9) - 24 && !F.wallAt(x, f, 8, 40)) { tx = x; ty = f; break; } }
  const T = 24, g = 0.3, x0 = e.x, y0 = e.y - 40;
  e.tx = tx; e.ty = ty; e.landAt = e.t + T;
  F.shoot(e, { x: x0, y: y0, vx: (tx - x0) / T, vy: (ty - 8 - y0 - 0.5 * g * T * T) / T, g, r: -999, ghost: true, frames: STREAM, dur: 3, life: T, dmg: 0, think(s) { s.flip = s.vx < 0; if (s.t % 2 === 0) F.debris(s.x, s.y, 1, RED); } });
  F.sfx('swingHeavy');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'cast') {
    if (i === 3) F.telegraph(e, 'glint', 16, { hold: false });
    else if (i === 5) { F.blood(e.x + e.face * 14, e.y - 40, 3, e.face, 0.6); F.sfx('stab'); }
    else if (i === 6) { const f = F.floorAt(x, y - 30, y + 30) ?? e.y; F.shoot(e, { x: x + e.face * 6, y: f, vx: e.face * 2.6, r: -999, ghost: true, draw: () => {}, life: 60, dmg: dmgOf(e, F), think: spikeRunner }); }
  } else if (e.state === 'castPool') { if (i === 3) F.telegraph(e, 'heavy', 18, { hold: false }); else if (i === 5) pool(e, F); }
  else if (e.state === 'transfuse') {
    if (i === 1) { F.sfx('hiss'); F.debris(e.x, e.y - 30, 8, RED); }
    else if (i === 2) { e.asBlood = true; e.box = [-9999, -9999, 0, 0]; e.harmless = true; transfuse(e, F); }
    else if (i === 6) { e.asBlood = false; e.box = null; e.harmless = false; }
  }
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(16, 36); }
    return;
  }
  if (adx < NEAR && !(e.dg > 0)) {
    e.dg = 150;
    if (F.disengage(e, true)) { if (e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = Math.min(q.cd, 8); }; return; }
    e.face = -sgn(dx); F.anim(e, 'walk'); e.state = 'flee'; e.drT = 36; return;
  }
  if (adx > FAR) { F.face(e); if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; } if (!F.walk(e, SPEED)) rest(e, F); return; }
  if (e.state === 'walk') rest(e, F);
  F.face(e);
  if (e.cd <= 0) {
    const G = F.G, now = G.tick || 0;
    if (now - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(10, 24); return; }   // another of the coven has just cast: wait a breath
    const flat = level(e, F, 30, 30), mv = !e.pcd && level(e, F, 90, 60) ? 'castPool' : flat ? 'cast' : null;
    if (mv && play(e, F, mv)) { G.covenAt = now; G.covenBy = e; e.cd = F.irnd(80, 120); if (mv === 'castPool') e.pcd = 300; }
    else if (!mv) e.cd = 20;
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}
const whole = (e) => !e.asBlood;

import { winded } from '../_beats.js';
export default winded({
  kind: 'haemomancer',
  stats: { fluid: 'blood', bits: ['#62183e', '#b13f41', '#f4e6d8', '#d42a2a'] },
  cloth: [
    // the coat's two tails, the jabot at his throat, the rosary of garnets at his hip
    { at: 'tailF', w: [5, 5, 5, 5, 4, 4, 3], seg: 3, ramp: COAT, layer: 'back', g: 0.26, drag: 0.87, behind: -3, hold: 12, when: whole },
    { at: 'tailN', w: [6, 6, 6, 5, 5, 4, 4, 3], seg: 3, ramp: COAT, alt: GOLD, hem: 1, layer: 'front', g: 0.28, drag: 0.87, behind: -4, hold: 12, when: whole },
    { at: 'jabot', w: [4, 4, 3, 2], seg: 2, ramp: LINEN, layer: 'front', g: 0.2, drag: 0.86, hold: 12, when: whole },
    { at: 'rosary', w: [1, 1, 1, 1, 1, 1], seg: 2, ramp: GARNET, bob: { r: 2, ramp: GARNET }, layer: 'front', g: 0.3, drag: 0.9, hold: 12, when: whole },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 90); e.kb = 0; e.pz = 0; e.tcd = 0; e.pcd = 80; e.dg = 0; e.drCd = 0; e.asBlood = false; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.tcd > 0) e.tcd--; if (e.pcd > 0) e.pcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'transfuse' && i === 3) {
      // the puddle he left holds till the arc comes down; then he is there
      if (e.t < e.landAt) e.at = startOf(an, 3) + 1;
      else { e.x = e.tx; e.y = e.ty; F.face(e); e.at = startOf(an, 4); F.sfx('rise'); F.debris(e.x, e.y - 10, 8, RED); }
    }
    if (F.done(e)) { if (s === 'transfuse') { e.asBlood = false; e.box = null; e.harmless = false; } rest(e, F, s === 'transfuse' ? Math.max(e.cd, 30) : s === 'hurt' ? Math.max(e.cd, 14) : undefined); }
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'transfuse') { const i = F.frame(e); return !(i >= 1 && i <= 5); }
    if (!e.tcd && !(a && a.quiet) && e.ground !== false && !e.mv) {
      // the blow finds only blood
      e.tcd = 380; e.dg = 120; F.releaseToken(e); e.tg = null; F.anim(e, 'transfuse', true); e.state = 'transfuse'; e.fi = -1; F.face(e); F.blood(e.x, e.y - 30, 4, -e.face, 0.8);
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.harmless = false; e.asBlood = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('hiss'); else if (i === 3) F.sfx('clank'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
}, { castPool: 1 });
