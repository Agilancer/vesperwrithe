// The Necromancer, remade (painted by tools/art/foes/redo/magi/necromancer.mjs). He keeps a long way off and his old
// business:
//   summon   only where the ground he was posted on is EARTH (the house rule: the dead only claw up out of earth): the
//            spade lifted in both hands and driven in, his boot on it, held; levered over, and two of the risen come
//            up out of mounds either side of the hero. Never more than two of his at once
//   cast     the lantern lifted out before him, a wisp of its light drawn up out of it, held; flung, every other one
//            where the hero is going
// and two things of his own:
//   toss     a jar of grave-earth off his belt, shaken till it glows (held), and lobbed to the hero's feet (a rune):
//            where it breaks, the earth he carries lies in a heap and dead hands come up out of THAT, grasp, drag
//            whoever is in reach to the middle, and hurt. Get off the heap before the hands are up
//   shroud   his ward. The first blow that would land when he has it lands on a winding-sheet and on the thing out of
//            the grave that stands up before him to take it: it is cut in two. He throws the sheet off and stumbles,
//            open, and has no other for a good while. Spend it with one blow; then hit him
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_necromancer_s_' + n + '_' + i);
const WISP = N('wisp', 4), JAR = N('jar', 4), GRAVE = N('grave', 7);
const COAT = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88'], CREPE = ['#120d29', '#28184d', '#44236e', '#66368d', '#885aa6'], SHROUD = ['#5b3850', '#926d6b', '#c6a483', '#eed8aa', '#fff7d2'];
const SOULB = ['#228480', '#56c8ac', '#b6f8e0'], DIRT = ['#241720', '#35212a', '#4a2f31', '#63433a'], MIST = ['#3a5482', '#628aaa', '#9fc4d0', '#e0f4ee'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 100, FAR = 220;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
// the dead only ever come up out of earth: a post that was not walked in from the room's edge
const earthy = (e) => !!(e.zone && e.zone.from !== 'edge');
const mine = (e) => (e.minions = (e.minions || []).filter((m) => !m.dead));

// ---- his works
function wisp(e, F, x, y) {
  const p = F.p; let vx, vy;
  if ((e.lead = !e.lead)) [vx, vy] = F.leadAim(x, y, 3, 0.5); else { const d = Math.hypot(p.x - x, p.y - 30 - y) || 1; vx = ((p.x - x) / d) * 3; vy = ((p.y - 30 - y) / d) * 3; }
  F.shoot(e, { x, y, vx, vy, r: 5, frames: WISP, dur: 4, life: 160, dmg: dmgOf(e, F, 0.9), glow: 14, think(s) { s.flip = s.vx < 0; if (s.t % 6 === 0) F.debris(s.x, s.y, 1, SOULB); }, onEnd: (s) => F.debris(s.x, s.y, 5, SOULB) }); F.sfx('cast');
}
function call(e, F) {
  const p = F.p; mine(e);
  for (const d of [-1, 1]) {
    if (e.minions.length >= 2) break;
    const x = p.x + d * F.irnd(40, 70), f = F.floorAt(x, p.y - 50, p.y + 40); if (f === null || F.wallAt(x, f, 6, 40)) continue;
    const m = F.spawn('risen', x, f, { lv: e.lv, spawned: 'earth' }); if (m) { e.minions.push(m); F.spawnFx('mound', x, f + 1); }
  }
  F.sfx('rise'); F.shake(2);
}
// the earth out of the jar, and the hands out of it: up, a long grasp (they drag him in), down
const drawGrave = (ctx, s, sx, sy, F) => { const t = s.t, i = t < 6 ? 0 : t < 11 ? 1 : t < 40 ? 2 + ((t >> 3) % 3) : t < 46 ? 5 : 6; F.drawFrame(ctx, s, GRAVE[i], sx, sy, false, null); };
function graveRun(s, F) {
  const p = F.p, inside = !p.dead && Math.abs(p.x - s.x) < 17 && Math.abs(p.y - s.y) < 12;
  if (s.t < 11 || s.t > 40 || !inside) return;
  if (Math.abs(p.x - s.x) > 2 && !F.wallAt(s.x, p.y, 6, 40)) p.x += sgn(s.x - p.x) * 1.1;   // they have his ankles
  if (s.t >= (s.next || 0)) { F.hurt(s.dmg2, s.x); s.next = s.t + 22; }
}
function jarEnd(s, F) {
  F.sfx('stab'); F.debris(s.x, s.y, 8, DIRT); const f = F.floorAt(s.x, s.y - 16, s.y + 40); if (f === null) return;
  F.spawnFx('dust', s.x, f); F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, draw: drawGrave, life: 52, dmg2: Math.max(1, Math.round(s.dmg * 0.8)), think: graveRun });
}
function jar(e, F, x, y) {
  const p = F.p, tx = p.x, ty = F.floorAt(p.x, p.y - 8, p.y + 120) ?? p.y, T = F.clamp(Math.abs(tx - x) / 2.6, 24, 46), g = 0.16;
  F.rune(tx, ty, Math.round(T) + 10, { w: 20 });
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - 4 - y - 0.5 * g * T * T) / T, g, r: 4, frames: JAR, dur: 3, life: 140, onEnd: jarEnd }); F.sfx('swing');
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'cast') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) wisp(e, F, x, y); }
  else if (e.state === 'toss') { if (i === 3) F.telegraph(e, 'heavy', 18, { hold: false }); else if (i === 6) jar(e, F, x, y); }
  else if (e.state === 'summon') { if (i === 3) { F.sfx('thud'); F.telegraph(e, 'heavy', 16, { hold: false }); } else if (i === 6) call(e, F); }
  else if (e.state === 'shroud') { if (i === 3) { F.sfx('groan'); F.debris(e.x + e.face * 24, e.y - 30, 8, MIST); } else if (i === 5) F.sfx('swing'); }
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(24, 48); }
    return;
  }
  if (e.cd2 <= 0 && earthy(e) && mine(e).length < 2 && Math.hypot(dx, F.dy(e)) < 260) { F.face(e); if (play(e, F, 'summon')) { e.cd2 = F.irnd(300, 420); return; } }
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
    const mv = !e.jcd && p.onGround !== false ? 'toss' : 'cast';
    if (play(e, F, mv)) { e.cd = F.irnd(90, 130); if (mv === 'toss') e.jcd = 280; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 30) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(28, 44);
}

export default {
  kind: 'necromancer',
  stats: { fluid: 'blood', bits: ['#141828', '#3a4560', '#c6a483', '#56c8ac'] },
  cloth: [
    // the hat's crepe down his back, the coat's two tails, a strip of shroud at his belt
    { at: 'crepe', w: [3, 3, 3, 3, 3, 3, 2, 2], seg: 3, ramp: CREPE, fork: true, layer: 'back', g: 0.12, drag: 0.9, behind: -3, hold: 12 },
    { at: 'tailF', w: [5, 5, 5, 4, 4], seg: 3, ramp: COAT, layer: 'back', g: 0.28, drag: 0.87, behind: -3, hold: 12 },
    { at: 'tailN', w: [6, 6, 6, 5, 5, 4], seg: 3, ramp: COAT, alt: SHROUD, hem: 2, layer: 'back', g: 0.3, drag: 0.87, behind: -5, hold: 12 },
    { at: 'strip', w: [3, 3, 3, 3, 2, 2], seg: 3, ramp: SHROUD, layer: 'front', g: 0.18, drag: 0.88, hold: 12, when: (e) => e.state !== 'shroud' },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 50; e.kb = 0; e.pz = 0; e.scd = 0; e.jcd = 90; e.dg = 0; e.drCd = 0; e.minions = []; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.dg > 0) e.dg--; if (e.scd > 0) e.scd--; if (e.jcd > 0) e.jcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (F.done(e)) rest(e, F, s === 'shroud' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'shroud') return F.frame(e) > 4;   // (the sheet and the bearer take whatever comes while they stand)
    if (!e.scd && !(a && a.quiet) && e.ground !== false && !e.mv) {
      e.scd = 360; e.dg = 120; F.releaseToken(e); e.tg = null; F.face(e); F.anim(e, 'shroud', true); e.state = 'shroud'; e.fi = -1; F.sfx('deny');
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.1 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 1.8; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('thud'); else if (i === 3) F.sfx('clank'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
