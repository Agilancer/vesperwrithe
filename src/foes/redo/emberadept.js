// The Fire Adept: the tall still fire-priest of the old atlas, in a pointed copper hood rimmed with gold, two eyes alight in
// the dark of it, a dark red cape over his red robe and stole, a flame kept in his palm (painted by
// tools/art/foes/redo/magi/emberadept.mjs and _firepriest.mjs). He keeps his distance and his old trick:
//   cast   the fire drawn up between his two hands till it is as big as his head, held; thrust out, straight at the
//          hero (every other one where he is going). Jump it or step off its line
// and two things of his own:
//   toss   a pitch pot off his belt, its wick held to the flame in his palm till it spits (held); he stoops and bowls
//          it along the floor. Where it reaches him, or runs out of floor or time, it bursts into a wall of flame that
//          stands a while: jump the pot as it rolls and keep going, or stay back from where it will stop
//   ring   his ward. Crowded or swung at, his arm goes up alight from the sleeve and round him: for a moment fire stands in a
//          ring about him, blows are turned and whoever is in the ring is scorched. Then the arm gutters and he is
//          bent double, gasping: open, the arm dark, and no ring again for a while. Step out, step back in
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_emberadept_s_' + n + '_' + i);
const BALL = N('ball', 4), POT = N('pot', 4), WALL = N('wall', 4);
const CAPE = ['#14080e', '#26101a', '#3e1620', '#5c2226', '#844030'], WINE = ['#2a0410', '#5e0818', '#981020', '#981020', '#d42a2a'], GOLD = ['#5a3510', '#9a6417', '#d69d2e', '#f7d564', '#fff7c2'];
const SPARK = ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 80, FAR = 200;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };

// ---- his fire
function ball(e, F, x, y) {
  const p = F.p; let vx, vy;
  if ((e.lead = !e.lead)) [vx, vy] = F.leadAim(x, y, 3.4, 0.5); else { const d = Math.hypot(p.x - x, p.y - 30 - y) || 1; vx = ((p.x - x) / d) * 3.4; vy = ((p.y - 30 - y) / d) * 3.4; }
  F.shoot(e, { x, y, vx, vy, r: 6, frames: BALL, dur: 3, life: 160, glow: 18, think(s) { s.flip = s.vx < 0; if (s.t % 5 === 0) F.debris(s.x, s.y, 1, SPARK); }, onEnd: (s) => F.debris(s.x, s.y, 6, SPARK) });
  F.sfx('cast');
}
// the wall of flame the pot leaves: it stands, and burns whoever is in it (again and again, a breath apart)
function wallRun(s, F) { const p = F.p; if (s.t > 4 && s.t >= (s.next || 0) && !p.dead && Math.abs(p.x - s.x) < 15 && p.y > s.y - 66 && p.y < s.y + 6) { F.hurt(s.dmg, s.x); s.next = s.t + 26; } if (s.t % 9 === 0) F.debris(s.x + (s.t % 18 ? -8 : 8), s.y - 30, 1, SPARK); }
function potEnd(s, F) {
  const f = F.floorAt(s.x, s.y - 16, s.y + 30); F.sfx('stab'); F.shake(3); F.debris(s.x, s.y - 6, 10, SPARK); if (f === null) return;
  F.spawnFx('fire', s.x, f); F.sfx('cast'); F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: WALL, dur: 4, life: 64, dmg: Math.max(1, Math.round(s.dmg * 1.1)), glow: 30, think: wallRun });
}
function potRun(s, F) {
  const p = F.p, f = F.floorAt(s.x, s.y - 12, s.y + 12);
  if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 16) || (Math.abs(p.x - s.x) < 14 && Math.abs(p.y - s.y) < 40)) { s.dead = true; return; }
  s.y = f; s.flip = s.vx < 0;
}
function pot(e, F, x) {
  const f = F.floorAt(x, e.y - 20, e.y + 20) ?? e.y;
  F.shoot(e, { x, y: f, vx: e.face * 2.3, r: -999, ghost: true, frames: POT, dur: 3, life: 52, think: potRun, onEnd: potEnd }); F.sfx('knock');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30, p = F.p;
  if (e.state === 'cast') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) ball(e, F, x, y); }
  else if (e.state === 'toss') { if (i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.sfx('hiss'); } else if (i === 7) pot(e, F, x); }
  else if (e.state === 'ring') {
    if (i === 2) { F.sfx('swingHeavy'); F.sfx('cast'); F.debris(e.x, e.y - 20, 8, SPARK); }
    if (i >= 2 && i <= 5 && !p.dead && Math.abs(p.x - e.x) < 34 && Math.abs(p.y - e.y) < 44 && !e.rhd) { F.hurt(dmgOf(e, F, 0.7), e.x); e.rhd = true; }
    if (i === 6) F.sfx('hiss');
  }
}
function ring(e, F) {
  if (!play(e, F, 'ring')) return false;
  e.rcd = 320; e.dg = 150; e.rhd = false; F.face(e); F.telegraph(e, 'heavy', 7, { hold: false }); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 84 && Math.abs(F.dy(e)) < 44;
  if (!e.rcd && (swung || adx < 40) && Math.abs(F.dy(e)) < 44) { F.face(e); if (ring(e, F)) return; }
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(24, 48); }
    return;
  }
  if (adx < NEAR && !(e.dg > 0)) {
    e.dg = F.irnd(130, 170);
    if (F.disengage(e, true)) { if (e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = Math.min(q.cd, 8); }; return; }
    e.face = -sgn(dx); F.anim(e, 'walk'); e.state = 'flee'; e.drT = 40; return;
  }
  if (adx > FAR) { F.face(e); if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; } if (!F.walk(e, SPEED)) rest(e, F); return; }
  if (e.state === 'walk') rest(e, F);
  F.face(e);
  if (e.cd <= 0) {
    if (!level(e, F, 90, 60)) { e.cd = 20; return; }
    const mv = !e.pcd && adx > 70 && level(e, F, 24, 24) ? 'toss' : 'cast';
    if (play(e, F, mv)) { e.cd = F.irnd(80, 120); if (mv === 'toss') e.pcd = 300; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 30) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(28, 44);
}

export default {
  kind: 'emberadept',
  stats: { fluid: 'blood', bits: ['#4c3031', '#8b6a47', '#f47a18', '#d4b23a'] },
  cloth: [
    // only the loose ends live: a torn corner of the cape's hem, the end of his girdle behind, the cowl's tie down his back
    // and the cord at his sleeve's mouth (the cape and the robe are painted into his keys)
    { at: 'tailF', w: [2, 2, 2, 2, 2, 1], seg: 2, ramp: WINE, layer: 'back', g: 0.26, drag: 0.87, behind: -2, hold: 12 },
    { at: 'tailN', w: [3, 3, 2, 2, 1], seg: 2, ramp: CAPE, layer: 'back', g: 0.28, drag: 0.87, behind: -3, hold: 12 },
    { at: 'scarf', w: [2, 2, 1], seg: 2, ramp: CAPE, layer: 'back', g: 0.3, drag: 0.86, behind: -2, hold: 12 },
    { at: 'wrap', w: [1, 1, 1, 1], seg: 2, ramp: GOLD, layer: 'front', g: 0.2, drag: 0.88, hold: 12 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.6, embers: 0.06, cap: 14 },
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.kb = 0; e.pz = 0; e.rcd = 0; e.pcd = 90; e.dg = 0; e.drCd = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.rcd > 0) e.rcd--; if (e.pcd > 0) e.pcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (F.done(e)) rest(e, F, s === 'ring' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'ring') { const i = F.frame(e); if (i >= 2 && i <= 5 && !(a && a.quiet)) { F.debris((p.x + e.x) / 2, e.y - 30, 5, SPARK); F.sfx('hiss'); return false; } return true; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.1 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 1.8; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 2) { F.sfx('cast'); F.shake(3); F.debris(e.x, e.y - 34, 12, SPARK); } else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 10, e.y); } else if (i === 8) F.sfx('hiss'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
