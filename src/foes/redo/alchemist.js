// The Alchemist, remade (painted by tools/art/foes/redo/casters/alchemist.mjs). He keeps his distance and his old
// trade:
//   throw   a flask carried back over his shoulder, the other hand pointing, held, and thrown overarm: it bursts where
//           it lands and leaves a puddle that eats at whoever stands in it (step out of it)
// and two things of his own:
//   hurl    from afar he brings two flasks up before his lens and pours the red into the green till it boils white
//           (held: two colours, sparks); the volatile flask is hurled high and splits in three in the air, each piece
//           to its own rune on the floor. Cut it out of the air before it splits, or stand between the runes
//   screen  his ward. Crowded or swung at, he smashes a grey flask at his own feet: the gas stands up over him, blows
//           into it are lost, and he backs away inside it; it leaves him bent and coughing, open, and he has no more
//           of it for a while. Wait it out, or be where he comes out
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_alchemist_s_' + n + '_' + i);
const FLASK = N('flask', 4), VOLATILE = N('volatile', 4), SPLASH = N('splash', 4), GAS = N('gas', 3);
const HIDE = ['#391a2e', '#532a34', '#713f39', '#915e3e', '#af8251'], RUBBER = ['#181a3a', '#23264f', '#333967', '#4b5486', '#7282a8'], BRASS = ['#44212c', '#6d3b37', '#995f3f', '#c18b4a', '#e4bb68'];
const ACID = ['#465816', '#94a426', '#c2cc3a', '#ecf27e'], GLASSB = ['#3d6cc0', '#74a8e8', '#c2e2ff'], FUME = ['#5e5639', '#8f923f', '#c9ca4e'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 60, FAR = 190;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const standing = (p, x, y, w) => !p.dead && Math.abs(p.x - x) < w && Math.abs(p.y - y) < 10;

// ---- his glassware
// the burst, then the puddle: it bubbles a while and eats at him who stands in it
const drawPuddle = (ctx, s, sx, sy, F) => { const i = Math.floor(s.t / 5); F.drawFrame(ctx, s, SPLASH[i < 2 ? i : 2 + ((s.t >> 3) & 1)], sx, sy, false, null); };
function puddleRun(s, F) { if (s.t % 30 === 10 && standing(F.p, s.x, s.y, s.w)) F.hurt(s.dmg, s.x); }
function flaskEnd(s, F) {
  F.sfx('stab'); F.debris(s.x, s.y, 5, GLASSB); F.debris(s.x, s.y, 4, ACID);
  const f = F.floorAt(s.x, s.y - 16, s.y + 40); if (f === null) return;
  F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, draw: drawPuddle, life: s.pool || 90, dmg: Math.ceil(s.dmg * 0.5), w: 16, think: puddleRun });
}
const spin = (s) => { s.flip = s.vx < 0; };
function flask(e, F, x, y) {
  const p = F.p, dx = p.x - x, T = F.clamp(Math.abs(dx) / 2.8, 14, 70), vy = F.clamp((p.y - 10 - y - 0.07 * T * T) / T, -5.5, 0);
  F.shoot(e, { x, y, vx: sgn(dx || e.face) * 2.8, vy, g: 0.14, r: 4, frames: FLASK, dur: 3, life: 200, think: spin, onEnd: flaskEnd }); F.sfx('swing');
}
// the volatile flask: up in a high arc, and at the top of it three pieces, each to its own rune
function volatile(e, F, x, y) {
  const p = F.p, tx = p.x, ty = F.floorAt(p.x, p.y - 8, p.y + 120) ?? p.y, T = 52, g = 0.16;
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - 4 - y - 0.5 * g * T * T) / T, g, r: 5, parry: true, frames: VOLATILE, dur: 3, life: 120, glow: 14,
    think(s) {
      if (s.t % 5 === 0) F.debris(s.x, s.y, 1, ['#ae46a8', '#da86c8', '#ffffff']);
      if (s.t < 22) return;
      s.split = true; s.dead = true; F.sfx('stab'); F.debris(s.x, s.y, 8, ['#ae46a8', '#da86c8', '#ffffff', '#c2e2ff']);
      const T2 = 30;
      for (const d of [-46, 0, 46]) {
        const lx = tx + d, ly = F.floorAt(lx, ty - 24, ty + 60); if (ly === null || F.wallAt(lx, ly, 4, 20)) continue;
        F.rune(lx, ly, T2, { w: 14 });
        F.shoot(e, { x: s.x, y: s.y, vx: (lx - s.x) / T2, vy: (ly - 4 - s.y - 0.5 * g * T2 * T2) / T2, g, r: 4, frames: FLASK, dur: 2, life: 120, pool: 60, think: spin, onEnd: flaskEnd });
      }
    },
    onEnd(s) { if (!s.split) { F.sfx('stab'); F.debris(s.x, s.y, 8, ['#ae46a8', '#da86c8', '#ffffff', '#c2e2ff']); } } });
  F.sfx('swingHeavy');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'throw') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) flask(e, F, x, y); }
  else if (e.state === 'hurl') { if (i === 3) { F.telegraph(e, 'heavy', 20, { hold: false }); F.sfx('hiss'); } else if (i === 6) volatile(e, F, x, y); }
  else if (e.state === 'screen') {
    if (i === 2) {
      // the flask goes at his feet: the gas is left standing where he was
      F.sfx('stab'); F.sfx('hiss'); F.debris(e.x + e.face * 12, e.y - 4, 6, GLASSB);
      F.shoot(e, { x: e.x + e.face * 4, y: e.y, vy: -0.12, r: -999, ghost: true, frames: GAS, dur: 22, life: 64, dmg: 0 });
    }
  }
}
function screen(e, F) {
  if (!play(e, F, 'screen')) return false;
  e.scd = 320; e.dg = 150; F.face(e); F.telegraph(e, 'glint', 6, { hold: false }); return true;
}

// ---- between flasks
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 84 && Math.abs(F.dy(e)) < 44;
  if (!e.scd && (swung || adx < NEAR - 14) && Math.abs(F.dy(e)) < 44) { F.face(e); if (screen(e, F)) return; }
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
    if (!level(e, F, 90, 60)) { e.cd = 20; return; }
    const mv = !e.hcd && adx > 84 ? 'hurl' : 'throw';
    if (play(e, F, mv)) { G.covenAt = now; G.covenBy = e; e.cd = F.irnd(80, 120); if (mv === 'hurl') e.hcd = 300; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}

import { winded } from '../_beats.js';
export default winded({
  kind: 'alchemist',
  stats: { fluid: 'bile', bits: ['#3d4841', '#713f39', '#a8841e', '#c2cc3a'] },
  cloth: [
    // the apron's tail below its hem, its strings behind, the retort's drain hose with its brass tap
    { at: 'apron', w: [6, 6, 5, 5], seg: 3, ramp: HIDE, layer: 'front', g: 0.32, drag: 0.86, hold: 14 },
    { at: 'strings', w: [2, 2, 2, 2, 2, 1], seg: 3, ramp: HIDE, fork: true, layer: 'back', g: 0.2, drag: 0.88, behind: -5, hold: 14 },
    { at: 'hose', w: [2, 2, 2, 2, 2, 2, 2], seg: 3, ramp: RUBBER, bob: { r: 2, ramp: BRASS }, layer: 'back', g: 0.3, drag: 0.9, behind: -6, hold: 8 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 96); e.kb = 0; e.pz = 0; e.scd = 0; e.hcd = 90; e.dg = 0; e.drCd = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.scd > 0) e.scd--; if (e.hcd > 0) e.hcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'screen') {
      if (i >= 3 && i <= 6) F.step(e, -e.face * 1.3);                         // he backs away inside it
      if (i === 8 && e.t % 9 === 0) F.debris(e.x + e.face * 12, e.y - 44, 1, FUME);   // coughing
    }
    if (F.done(e)) rest(e, F, s === 'screen' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'screen') {
      const i = F.frame(e);
      if (i >= 2 && i <= 7 && !(a && (a.quiet || a.pierce))) { F.debris((p.x + e.x) / 2, e.y - 30, 4, FUME); return false; }   // lost in the gas
      return true;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) { F.sfx('stab'); F.debris(e.x - e.face * 12, e.y - 40, 8, GLASSB); F.debris(e.x - e.face * 12, e.y - 38, 6, ACID); } else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } else if (i === 7) F.sfx('hiss'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
}, { hurl: 1 });
