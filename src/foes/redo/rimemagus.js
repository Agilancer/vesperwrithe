// The Rime Magus, remade (painted by tools/art/foes/redo/magi/rimemagus.mjs). He keeps a long way off and his old
// working:
//   cast    the harpoon lifted over his head, point down, while a ring of frost finds the hero's feet and follows
//           them; the ring stops (held a moment more), the harpoon is driven into the floor, and ice stands up where
//           the ring lay. Step off the ring once it has stopped
// and two things of his own:
//   throw   the harpoon couched back over his shoulder like a whaler's iron, a sightline to the hero (held); thrown
//           flat on its rope. Where it stops (a wall, or the rope's end) it freezes: ice stands up under it; then he
//           hauls it home hand over hand. Jump the iron; and while it is out his hands are empty: go in
//   wall    his ward. Crowded or swung at, he strikes the butt on the floor and a slab of sea-ice stands up before
//           him: blows from the front only chip it (three break it, and he reels when it goes); it does nothing for
//           his back. Left alone it comes down by itself, and he has no other for a while
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_rimemagus_s_' + n + '_' + i);
const MARK = N('mark', 2), ICE = N('ice', 5), HARP = N('harp', 1);
const COAT = ['#3a2232', '#593a41', '#7b5b4d', '#9e815c', '#c3a674'], SALT = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], HEMP = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d7b87d'], WOOL = ['#11182a', '#1f303f', '#3d4841', '#576f49', '#829857'];
const CHIP = ['#2e6c94', '#8cc4d2', '#cceeee', '#f4ffff'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 90, FAR = 220;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const drawSet = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.set[Math.min(s.set.length - 1, Math.floor(s.t / (s.dur || 4))) % s.set.length], sx, sy, false, null);
const drawLoop = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.set[Math.floor(s.t / (s.dur || 4)) % s.set.length], sx, sy, false, null);

// ---- his ice
// ice standing up at (x, y on the floor): it hurts while its tall frames show
function zoneHit(s, F) { const p = F.p, fi = Math.floor(s.t / s.dur); if (s.hd || fi < 1 || fi > 3 || p.dead) return; if (Math.abs(p.x - s.x) < s.w / 2 + 6 && p.y > s.y - 38 && p.y - 54 < s.y) { F.hurt(s.dmg2, s.x); s.hd = true; } }
function iceAt(e, F, x, y, k = 1.1, w = 30) { F.shoot(e, { x, y, r: -999, ghost: true, set: ICE, dur: 5, draw: drawSet, life: 25, think: zoneHit, dmg2: dmgOf(e, F, k), w }); if (F.seen(e, 60)) { F.shake(3); F.sfx('thud'); } F.debris(x, y - 8, 6, CHIP); }
// the ring under his feet: it follows him while it tracks, and dies with the spell
function markThink(s, F) {
  const e = s.from; s.vx = s.vy = 0; if (!e || e.dead || e.dying || e.state !== 'cast') { s.dead = true; return; }
  if (s.track) { s.x += F.clamp(F.p.x - s.x, -1.6, 1.6); const f = F.floorAt(s.x, s.y - 20, s.y + 40); if (f !== null) s.y = f; }
}
function lay(e, F) { const p = F.p, f = F.floorAt(p.x, p.y - 30, p.y + 60) ?? p.y; if (e.mark) e.mark.dead = true; e.mark = F.shoot(e, { x: p.x, y: f, r: -999, ghost: true, set: MARK, dur: 8, draw: drawLoop, life: 200, think: markThink, track: true }); F.sfx('tick'); }
// the harpoon on its rope: out flat, a moment fast where it stops (and the ice there), then hauled home
function drawHarp(ctx, s, sx, sy, F) {
  const e = s.from, hx = sx + (e.x + e.face * 16 - s.x), hy = sy + (e.y - 38 - s.y), n = Math.max(1, Math.round(Math.abs(sx - hx) / 3));
  // the line: laid as a rope is painted (an ink edge, two tones turning along its lay), sagging more as it is hauled
  const pt = (i) => { const u = i / n; return [Math.round(hx + (sx - s.dir * 56 - hx) * u), Math.round(hy + (sy - hy) * u + Math.sin(u * Math.PI) * (s.ph === 2 ? 6 : 2))]; };
  ctx.fillStyle = '#140d1f'; for (let i = 0; i <= n; i++) { const [x, y] = pt(i); ctx.fillRect(x - 1, y - 1, 5, 4); }
  for (let i = 0; i <= n; i++) { const [x, y] = pt(i); ctx.fillStyle = i & 1 ? '#d7b87d' : '#8b644d'; ctx.fillRect(x, y, 3, 1); ctx.fillStyle = i & 1 ? '#8b644d' : '#644040'; ctx.fillRect(x, y + 1, 3, 1); }
  F.drawFrame(ctx, s, HARP[0], sx, sy, s.dir < 0, null);
}
function harpRun(s, F) {
  const e = s.from; if (!e || e.dead || e.dying) { s.dead = true; return; }
  if (s.ph === 0) {
    if (s.t >= 26 || F.solid(s.x + s.vx * 2, s.y) || F.wallAt(s.x + s.vx * 2, s.y + 10, 2, 8)) {
      s.ph = 1; s.vx = 0; s.r = -999; s.at = s.t; F.sfx('stab');
      const f = F.floorAt(s.x, s.y - 10, s.y + 90); if (f !== null) iceAt(e, F, s.x, f, 1, 30);
    }
  } else if (s.ph === 1) { if (s.t - s.at >= 12) { s.ph = 2; F.sfx('chainrun'); } }
  else { const d = e.x + e.face * 16 - s.x; if (Math.abs(d) < 10) { s.dead = true; e.harpOut = false; return; } s.vx = sgn(d) * 6; }
}
function harpoon(e, F, x, y) {
  e.harpOut = true;
  F.shoot(e, { x: x + e.face * 30, y, vx: e.face * 5.6, dir: e.face, ph: 0, r: 5, ghost: true, pierce: true, draw: drawHarp, life: 120, dmg: dmgOf(e, F, 1.2), think: harpRun, onEnd: () => { e.harpOut = false; } });
  F.sfx('swingHeavy');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30, p = F.p;
  if (e.state === 'cast') {
    if (i === 1) { lay(e, F); F.telegraph(e, 'glint', 16, { hold: false }); }
    else if (i === 4 && e.mark) { e.mark.track = false; e.mark.dur = 3; F.sfx('tick'); }
    else if (i === 6 && e.mark && !e.mark.dead) { const m = e.mark; m.dead = true; e.mark = null; iceAt(e, F, m.x, m.y); }
  } else if (e.state === 'throw') {
    if (i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.rune(e.x + e.face * 20, e.y - 38, 20, { to: [e.x + e.face * 170, e.y - 38] }); }
    else if (i === 6) harpoon(e, F, e.x, e.y - 38);
  } else if (e.state === 'wall') {
    if (i === 1) { F.sfx('thud'); F.shake(2); } else if (i === 2) { F.sfx('grind'); e.up = true; }
    else if (i === 6) { e.up = false; F.sfx('clang'); F.sfx('stab'); F.shake(3); F.debris(e.x + e.face * 28, e.y - 28, 12, CHIP); }
  }
}
function wall(e, F) {
  if (!play(e, F, 'wall')) return false;
  e.wcd = 360; e.wT = 110; e.chip = 0; e.up = false; e.dg = 150; F.face(e); F.telegraph(e, 'glint', 7, { hold: false }); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 88 && Math.abs(F.dy(e)) < 44;
  if (!e.wcd && (swung || adx < 46) && Math.abs(F.dy(e)) < 44) { F.face(e); if (wall(e, F)) return; }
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
    const mv = !e.hcd && adx > 80 && adx < 190 && level(e, F, 20, 20) ? 'throw' : 'cast';
    if (play(e, F, mv)) { e.cd = F.irnd(110, 150); if (mv === 'throw') e.hcd = 300; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 30) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(28, 44);
}

export default {
  kind: 'rimemagus',
  stats: { fluid: 'blood', bits: ['#593a41', '#9e815c', '#cceeee', '#d4b23a'] },
  cloth: [
    // the greatcoat's two tails, salt on their hems; the rope's loose end; his scarf
    { at: 'tailF', w: [5, 5, 5, 4, 4], seg: 3, ramp: COAT, alt: SALT, hem: 2, layer: 'back', g: 0.3, drag: 0.86, behind: -3, hold: 12 },
    { at: 'tailN', w: [6, 6, 6, 5, 5, 4], seg: 3, ramp: COAT, alt: SALT, hem: 2, layer: 'back', g: 0.32, drag: 0.86, behind: -5, hold: 12 },
    { at: 'rope', w: [1, 1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: HEMP, bob: { r: 2, ramp: HEMP }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
    { at: 'scarf', w: [3, 3, 3, 3, 3, 3, 2], seg: 3, ramp: WOOL, fringe: 2, layer: 'back', g: 0.14, drag: 0.9, behind: -4, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.kb = 0; e.pz = 0; e.wcd = 0; e.hcd = 90; e.dg = 0; e.drCd = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.wcd > 0) e.wcd--; if (e.hcd > 0) e.hcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'wall' && e.up && i >= 3 && i <= 5) {
      // the slab stands (whole, chipped, cracked through) till the third blow or its time
      const k = 3 + Math.min(2, e.chip);
      if (e.chip >= 3) { e.up = false; e.at = startOf(an, 6); } else if (--e.wT <= 0) { e.up = false; e.at = startOf(an, 8); F.sfx('grind'); } else if (i !== k) e.at = startOf(an, k); else e.at = startOf(an, k) + 1;
    }
    if (s === 'throw' && e.harpOut && i >= 10) e.at = startOf(an, 10) + 1;   // he hauls till it is home
    if (F.done(e)) rest(e, F, s === 'wall' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'wall' && e.up && (p.x - e.x) * e.face > 0 && !(a && a.quiet)) { e.chip++; F.sfx('clank'); F.debris(e.x + e.face * 26, e.y - 30, 5, CHIP); return false; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.12 * (busy ? 2 : 1)) {
      e.pz = 0; e.up = false; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 1.8; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.up = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) F.sfx('knock'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
