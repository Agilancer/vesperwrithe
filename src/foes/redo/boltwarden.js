// The Bolt Warden, remade (painted by tools/art/foes/redo/gaol/boltwarden.mjs). He keeps a bowshot off (110 to 200 px):
//   shoot     down on one knee, the bow levelled and held; a bolt along the floor. Jump it or cut it down. Then he
//             must stand and wind the bow again (reload: the cranks go round): that is the time to close with him
// and two things of his own:
//   fireBolt  the fire-pot brought up under the bolt's head till it catches; knee, held; loosed high to fall where
//             the hero stands, and the floor burns there for a while. Do not stand in it
//   plant     his ward. Struck from the front, he swings the pavise off his back and plants it: blows and missiles
//             from the front are stopped while he crouches behind it. The third blow kicks it aside (he is thrown
//             open), or go round: it does nothing for his back
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_boltwarden_s_' + n + '_' + i);
const BOLT = N('bolt', 2), FIREBOLT = N('firebolt', 3), PATCH = N('patch', 4);
const JACK = ['#2a1a08', '#4e360c', '#7c5a14', '#a8841e', '#d4b23a'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], HIDE = ['#241024', '#391a2e', '#532a34', '#713f39', '#915e3e'];
const SPARK = ['#c83a0c', '#f47a18', '#ffc23c'], CHIP = ['#676db2', '#9eaad4', '#ceddeb'];
const FREE = { idle: 1, walk: 1, back: 1 }, SPEED = 0.6, LO = 110, HI = 200;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; return true; }
const go = (e, F, anim) => { F.releaseToken(e); e.tg = null; F.anim(e, anim, true); e.state = anim; e.fi = -1; };
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));

// the patch the fire-bolt leaves: it burns the man who stands in it
function patchRun(s, F) { const p = F.p; if (s.t % 24 === 8 && !p.dead && Math.abs(p.x - s.x) < 16 && Math.abs(p.y - s.y) < 10) F.hurt(s.dmg2, s.x); }
function patch(e, F, s) { const f = F.floorAt(s.x, s.y - 12, s.y + 40); if (f === null || f === undefined) return; F.shoot(e, { x: s.x, y: f, r: -999, ghost: true, frames: PATCH, dur: 5, life: 150, glow: 22, dmg2: Math.max(1, Math.ceil(F.st(e).atk * 0.5)), think: patchRun }); F.debris(s.x, f - 4, 5, SPARK); F.sfx('cast'); }
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x + e.face * 26, y = q ? e.y + q[1] : e.y - 24;
  if (e.state === 'shoot') { if (i === 2) F.telegraph(e, 'glint', 20, { hold: false }); else if (i === 5) { F.shoot(e, { x, y, vx: e.face * 5.2, vy: 0, r: 3, parry: true, stick: 60, life: 160, frames: BOLT, dur: 4, flip: e.face < 0 }); F.sfx('shot'); } }
  else if (e.state === 'fireBolt') {
    if (i === 1) F.sfx('tell');
    else if (i === 5) { F.telegraph(e, 'heavy', 20, { hold: false }); const f = F.floorAt(F.p.x, F.p.y - 8, F.p.y + 30); e.aim = [F.p.x, f ?? F.p.y]; F.rune(e.aim[0], e.aim[1], 34, { w: 30 }); }
    else if (i === 8) { const g = 0.12, a = e.aim || [F.p.x, F.p.y], T = F.clamp(Math.abs(a[0] - x) / 4.2, 18, 60); F.shoot(e, { x, y, vx: (a[0] - x) / T, vy: (a[1] - y - 0.5 * g * T * T) / T, g, r: 4, life: 120, dmg: dmgOf(e, F, 1.1), frames: FIREBOLT, dur: 3, glow: 14, flip: e.face < 0, onEnd: (s) => patch(e, F, s) }); F.sfx('shot'); }
  } else if (e.state === 'reload') { if (i >= 1 && i <= 7 && F.seen(e, 20)) F.sfx('tick'); }
  else if (e.state === 'plant') { if (i === 3) { F.sfx('knock'); F.shake(2); F.spawnFx('dust', e.x + e.face * 16, e.y); } }
}

function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const adx = Math.abs(F.dx(e)), ady = Math.abs(F.dy(e)); F.face(e);
  if (e.cd <= 0 && F.seen(e, 4)) {
    if (!e.fcd && adx > 70 && adx < 240 && ady < 60) { if (play(e, F, 'fireBolt')) { e.cd = F.irnd(40, 80); e.fcd = 340; return; } }
    else if (adx < 280 && ady < 26) { if (play(e, F, 'shoot')) { e.cd = F.irnd(40, 80); return; } }
  }
  const want = adx > HI ? 1 : adx < LO ? -1 : 0;
  if (!want) { if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
  if (e.state === 'idle') F.anim(e, 'walk'); e.state = want > 0 ? 'walk' : 'back';
  if (F.step(e, e.face * want * SPEED) !== 0) { F.anim(e, 'idle'); e.state = 'idle'; }
}
const open = (e, F, p) => { e.pcd = 380; e.pz = 0; go(e, F, 'hurt'); e.kb = sgn(e.x - p.x) * 2.5; e.cd = Math.max(e.cd, 30); };

export default {
  kind: 'boltwarden',
  stats: { fluid: 'blood' },
  cloth: [
    // the jack's two skirt tails, the scarf's end, the quiver's strap
    { at: 'tailF', w: [4, 4, 3, 3], seg: 3, ramp: JACK, layer: 'back', g: 0.3, drag: 0.86, behind: -3, hold: 12 },
    { at: 'tailN', w: [5, 5, 4, 4, 3], seg: 3, ramp: JACK, layer: 'back', g: 0.32, drag: 0.86, behind: -4, hold: 12 },
    { at: 'scarf', w: [3, 3, 3, 2, 2, 1], seg: 3, ramp: WINE, layer: 'back', g: 0.16, drag: 0.9, behind: -3, hold: 12 },
    { at: 'strap', w: [1, 1, 1, 1, 1], seg: 2, ramp: HIDE, bob: { r: 1, ramp: HIDE }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(40, 80); e.kb = 0; e.pz = 0; e.pcd = 0; e.fcd = 120; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.pcd > 0) e.pcd--; if (e.fcd > 0) e.fcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'guard') { if (--e.gt <= 0 || (F.p.x - e.x) * e.face < -8) { e.pcd = 380; go(e, F, 'unplant'); } return; }
    if (!F.done(e)) return;
    if (s === 'shoot' || s === 'fireBolt') go(e, F, 'reload');           // the bow must be wound again
    else if (s === 'plant') { F.anim(e, 'guard', true); e.state = 'guard'; e.fi = -1; e.gt = 110; }
    else rest(e, F, s === 'hurt' ? Math.max(e.cd, 12) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p, front = (p.x - e.x) * e.face > 0;
    if (e.state === 'plant' || e.state === 'guard') {
      if (!front) { if (e.hp - dmg > 0) open(e, F, p); return true; }
      F.sfx('deny'); F.debris(e.x + e.face * 16, e.y - 24, 3, CHIP);
      if (--e.gn <= 0) { F.sfx('knock'); F.shake(3); open(e, F, p); }   // kicked aside
      return false;
    }
    if (!e.pcd && (FREE[e.state] || e.state === 'reload') && front && !(a && a.quiet) && !e.mv) { e.gn = 3; go(e, F, 'plant'); F.sfx('deny'); return false; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt' && e.state !== 'reload';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; go(e, F, 'hurt'); e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 12); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('shot'); else if (i === 5) { F.sfx('thud'); F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
