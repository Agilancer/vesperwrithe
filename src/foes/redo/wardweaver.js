// The Ward-weaver, remade (painted by tools/art/foes/redo/magi/wardweaver.mjs). She keeps her distance and her old
// craft:
//   ward       the staff lifted high, the loom blazing, held; struck down, and a ring of runes stands about her and
//              every foe near her: each ring turns two blows (kill her first, or spend the rings)
//   cast       a thread plucked out of the loom and drawn back like a bowstring, held; a rune let go that bends a
//              little after the hero: slow, and a blade puts it out
// and two things of her own:
//   castSnare  both hands thrown wide, a web drawn out over her head, held; cast down where the hero stands (a rune
//              under him): it falls as a loose cage of threads that draws him to its middle as it tightens, and then
//              cuts. Walk out of it before it closes
//   lattice    her ward. Crowded or swung at, she swings the loom down and weaves a wall of thread before her: no blow
//              from the front passes it while it stands, and nothing breaks it. It does nothing for her back; and
//              when it frays she is left bent and catching her breath, open, with no other for a while
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_wardweaver_s_' + n + '_' + i);
const RUNE = N('rune', 4), RING = N('ring', 4), SNARE = N('snare', 5);
const SUR = ['#676db2', '#9eaad4', '#ceddeb', '#f0ffff', '#f0ffff'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], SASH = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], LIGHT = ['#4a2e0e', '#8a6420', '#c8a038', '#f0d87a', '#fffadc'];
const SPARK = ['#c8a038', '#f0d87a', '#fffadc'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 90, FAR = 200;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const drawLoop = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.set[Math.floor(s.t / (s.dur || 4)) % s.set.length], sx, sy, false, null);

// ---- her threads
// the ring about a warded foe: it goes where he goes, and out when his two blows are spent or its time is up
function wardFollow(s) { const o = s.on; s.vx = s.vy = 0; if (!o || o.dead || o.dying || !(o.wardN > 0)) { s.dead = true; return; } s.x = o.x; s.y = o.y + 2; }
function ward(e, F) {
  F.sfx('cast'); F.shake(2);
  for (const o of F.G.enemies) if (!o.dead && !o.dying && !o.boss && !o.decoy && Math.abs(o.x - e.x) < 180 && Math.abs(o.y - e.y) < 80) {
    const fresh = !(o.wardN > 0); o.ward = 420; o.wardN = 2;
    if (fresh) F.shoot(e, { x: o.x, y: o.y, r: -999, ghost: true, set: RING, dur: 6, draw: drawLoop, life: 420, think: wardFollow, on: o });
  }
}
function rune(e, F, x, y) {
  const p = F.p, a = Math.atan2(p.y - 30 - y, p.x - x);
  F.shoot(e, { x, y, vx: Math.cos(a) * 2.8, vy: Math.sin(a) * 2.8, r: 5, home: 0.05, parry: true, frames: RUNE, dur: 4, life: 160, dmg: dmgOf(e, F, 0.9), glow: 12, onEnd: (s) => F.debris(s.x, s.y, 4, SPARK) }); F.sfx('cast');
}
// the snare: loose, tightening (it draws him in), the cut
function snareRun(s, F) {
  const p = F.p, i = Math.floor(s.t / 8), inside = !p.dead && Math.abs(p.x - s.x) < 19 && p.y > s.y - 56 && p.y < s.y + 6;
  if (s.t >= 8 && s.t < 24 && inside && Math.abs(p.x - s.x) > 2 && !F.wallAt(s.x, p.y, 6, 40)) p.x += sgn(s.x - p.x) * 0.9;   // the threads draw him to the middle
  if (i === 3 && !s.hd) { s.hd = true; F.sfx('stab'); if (inside) F.hurt(s.dmg2, s.x); F.debris(s.x, s.y - 26, 8, SPARK); }
}
const drawSnare = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, SNARE[Math.min(4, Math.floor(s.t / 8))], sx, sy, false, null);
function snare(e, F) {
  const p = F.p, tx = p.x, fy = F.floorAt(tx, p.y - 8, p.y + 120) ?? p.y;
  F.rune(tx, fy, 24, { w: 22 });
  F.shoot(e, { x: tx, y: fy, r: -999, ghost: true, draw: drawSnare, life: 40, dmg2: dmgOf(e, F, 1.25), glow: 20, think: snareRun }); F.sfx('tick');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'cast') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) rune(e, F, x, y); }
  else if (e.state === 'castSnare') { if (i === 3) F.telegraph(e, 'heavy', 18, { hold: false }); else if (i === 6) snare(e, F); }
  else if (e.state === 'ward') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 5) ward(e, F); }
  else if (e.state === 'lattice') { if (i === 2) { e.up = true; F.sfx('cast'); } else if (i === 6) { e.up = false; F.sfx('hiss'); F.debris(e.x + e.face * 30, e.y - 30, 8, SPARK); } }
}
function lattice(e, F) {
  if (!play(e, F, 'lattice')) return false;
  e.lcd = 340; e.lT = 70; e.up = false; e.dg = 150; F.face(e); F.telegraph(e, 'glint', 7, { hold: false }); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 88 && Math.abs(F.dy(e)) < 44;
  if (!e.lcd && (swung || adx < 46) && Math.abs(F.dy(e)) < 44) { F.face(e); if (lattice(e, F)) return; }
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(24, 48); }
    return;
  }
  if (F.pressed(e) && adx > 40 && adx < 150 && level(e, F, 60, 40)) { F.face(e); if (play(e, F, 'cast')) { e.cd = F.irnd(60, 90); return; } }   // he runs straight at her: a bolt in his face before she gives a step
  if (e.cd2 <= 0 && Math.hypot(dx, F.dy(e)) < 220) { F.face(e); if (play(e, F, 'ward')) { e.cd2 = F.irnd(400, 520); return; } }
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
    const mv = !e.scd && p.onGround !== false ? 'castSnare' : 'cast';
    if (play(e, F, mv)) { e.cd = F.irnd(90, 130); if (mv === 'castSnare') e.scd = 280; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 30) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(28, 44);
}

export default {
  kind: 'wardweaver',
  stats: { fluid: 'blood', bits: ['#9eaad4', '#f0ffff', '#d9a633', '#7a234d'] },
  cloth: [
    // the surcoat's two tails, gold at their hems; her sash; the loose threads off her fingers and the loom
    { at: 'tailF', w: [5, 5, 5, 4, 4], seg: 3, ramp: SUR, alt: GOLD, hem: 2, layer: 'back', g: 0.26, drag: 0.87, behind: -3, hold: 12 },
    { at: 'tailN', w: [6, 6, 6, 5, 5, 4], seg: 3, ramp: SUR, alt: GOLD, hem: 2, layer: 'back', g: 0.28, drag: 0.87, behind: -5, hold: 12 },
    { at: 'sash', w: [3, 3, 3, 3, 3, 2], seg: 3, ramp: SASH, fringe: 2, layer: 'back', g: 0.2, drag: 0.88, behind: -5, hold: 12 },
    { at: 'thread', w: [1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: LIGHT, layer: 'front', g: 0.08, drag: 0.92, hold: 6 },
    { at: 'loom', w: [1, 1, 1, 1, 1, 1], seg: 2, ramp: LIGHT, layer: 'front', g: 0.08, drag: 0.92, hold: 6 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 40; e.kb = 0; e.pz = 0; e.lcd = 0; e.scd = 90; e.dg = 0; e.drCd = 0; e.up = false; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.dg > 0) e.dg--; if (e.lcd > 0) e.lcd--; if (e.scd > 0) e.scd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'lattice' && e.up && i >= 3 && i <= 5) { if (--e.lT <= 0) e.at = startOf(an, 6); else if (i === 5 && e.at >= startOf(an, 6) - 1) e.at = startOf(an, 3); }   // it stands till its time is out
    if (F.done(e)) rest(e, F, s === 'lattice' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'lattice' && e.up && (p.x - e.x) * e.face > 0 && !(a && a.quiet)) { F.sfx('tick'); F.debris(e.x + e.face * 30, e.y - 30, 5, SPARK); return false; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) {
      e.pz = 0; e.up = false; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 1.8; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.up = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('tick'); else if (i === 4) F.sfx('knock'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
