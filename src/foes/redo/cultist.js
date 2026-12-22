// The Ember Cultist, remade (painted by tools/art/foes/redo/casters/cultist.mjs). He keeps his distance and his two old
// spells, taken in turn:
//   cast    the staff heaved up over his shoulder, held, and its butt driven into the floor: a flame crawls the floor
//           at him (jump it)
//   lob     a coal taken out of the brazier in his bare hand, held back over his head, and thrown in a high arc onto
//           where he stands; its rune burns there till it lands, and the fire stays a while (step off the rune)
// and two things of his own:
//   breath  from the middle distance he drops to a knee, levels the brazier at the floor and fills his chest (held, a
//           rune along the ground it will cover), then blows a low sheet of fire out along the floor: jump it, stand
//           beyond it, or be behind him
//   mantle  his ward. Crowded or swung at from the front, he lifts the staff level over his head and the brazier's
//           fire comes down over him: while he burns, a blow from the front is turned and burns the striker, and to
//           stand against him scorches. A blow from behind puts him out; and when it dies of itself he stands spent
//           and smoking, open, and cannot call it again for a while
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_cultist_s_' + n + '_' + i);
const CRAWL = N('crawl', 4), EMBER = N('ember', 4), PYRE = N('pyre', 4);
const HAB = ['#3a0a14', '#64121c', '#921e22', '#c03a2a', '#e86e3a'], SCAP = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'];
const HEMP = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d7b87d'], ASH = ['#12172c', '#1e263c', '#2e3a4b', '#415357', '#656d5d'];
const SPARK = ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 50, FAR = 170;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const startOf = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; };
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const standing = (p, x, y, w) => !p.dead && Math.abs(p.x - x) < w && Math.abs(p.y - y) < 10;
// level, open floor ahead of him for the length of the breath
const lane = (e, F) => { for (const d of [30, 60, 90]) { const x = e.x + e.face * d; if (F.wallAt(x, e.y, 4, 20) || F.floorAt(x, e.y - 3, e.y + 4) === null) return false; } return true; };

// ---- his fires
function floorRun(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f; if ((s.t & 7) === 0) F.spawnFx('flame', s.x, f); }
function pyreRun(s, F) { s.vx = 0; if (!s.hd && s.t > 3 && standing(F.p, s.x, s.y, 13)) { F.hurt(s.dmg, s.x); s.hd = true; } }
function emberEnd(s, F) {
  const f = F.floorAt(s.x, s.y - 20, s.y + 30); F.debris(s.x, s.y, 5, SPARK); if (f === null) return;
  F.spawnFx('fire', s.x, f); F.sfx('hiss'); F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: PYRE, dur: 4, life: 46, dmg: s.dmg, glow: 20, think: pyreRun });
}
function crawl(e, F, x, y) {
  const f = F.floorAt(x, y - 20, y + 20) ?? e.y;
  F.shoot(e, { x: x + e.face * 6, y: f, vx: e.face * 2.2, r: 6, ghost: true, frames: CRAWL, dur: 4, life: 90, glow: 16, flip: e.face < 0, think: floorRun });
  F.sfx('thud'); F.sfx('hiss'); F.shake(2); F.spawnFx('fire', x, f); F.debris(x, f - 3, 5, SPARK);
}
function ember(e, F, x, y) {
  const p = F.p, tx = p.x, ty = F.floorAt(p.x, p.y - 8, p.y + 120) ?? p.y, T = F.clamp(Math.abs(tx - x) / 2.4, 26, 50), g = 0.16;
  F.rune(tx, ty, Math.round(T), { w: 18 });
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - 4 - y - 0.5 * g * T * T) / T, g, r: 5, parry: true, frames: EMBER, dur: 3, life: 140, glow: 12, onEnd: emberEnd,
    think(s) { if (s.t % 6 === 0) F.debris(s.x, s.y, 1, SPARK); } });
  F.sfx('swing');
}
// what a key of a clip does as it comes up
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'cast') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) crawl(e, F, x, y); }
  else if (e.state === 'lob') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) ember(e, F, x, y); }
  else if (e.state === 'breath') {
    if (i === 3) { F.telegraph(e, 'heavy', 18, { hold: false }); F.rune(e.x + e.face * 84, e.y, 24, { w: 50 }); }
    else if (i === 5) F.sfx('hiss'); else if (i === 6) { F.sfx('cast'); F.shake(2); }
  } else if (e.state === 'mantle') { if (i === 2) { F.sfx('cast'); F.shake(2); F.debris(e.x, e.y - 30, 8, SPARK); } else if (i === 7) F.sfx('hiss'); }
}
function mantle(e, F) {
  if (!play(e, F, 'mantle')) return false;
  e.mcd = 330; e.mT = 62; e.dg = 150; F.face(e); F.telegraph(e, 'heavy', 8, { hold: false }); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  // swung at from the front, or crowded: the mantle if he has it; else he gives ground
  const swung = p.atk && adx < 72 && Math.abs(F.dy(e)) < 44;
  if (!e.mcd && (swung || adx < NEAR - 8) && Math.abs(F.dy(e)) < 44) { F.face(e); if (mantle(e, F)) return; }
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
    const flat = level(e, F, 30, 30);
    const mv = flat && !e.bcd && adx > 36 && adx < 108 && lane(e, F) ? 'breath' : flat && (e.pat ^= 1) ? 'cast' : level(e, F, 90, 60) ? 'lob' : null;
    if (mv && play(e, F, mv)) { G.covenAt = now; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.9); if (mv === 'breath') e.bcd = 280; }
    else if (!mv) e.cd = 20;
    return;
  }
  // a few steps to the middle of his band while the next spell gathers
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}

export default {
  kind: 'cultist',
  stats: { fluid: 'molten', bits: ['#64121c', '#c03a2a', '#232a40', '#f47a18'] },
  cloth: [
    // the cowl's tail down his back, the scapular's two ends below the rope, the rope's knotted end
    { at: 'cowl', w: [4, 4, 4, 3, 3, 3, 2, 2], seg: 3, ramp: HAB, layer: 'back', g: 0.22, drag: 0.88, behind: -5, hold: 14 },
    { at: 'scapB', w: [5, 5, 5, 5, 5, 4], seg: 3, ramp: SCAP, alt: ASH, hem: 2, layer: 'back', g: 0.3, drag: 0.86, behind: -4, hold: 14 },
    { at: 'scapF', w: [5, 5, 5, 5, 5, 5, 4], seg: 3, ramp: SCAP, alt: ASH, hem: 2, layer: 'front', g: 0.32, drag: 0.86, hold: 14 },
    { at: 'rope', w: [1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: HEMP, bob: { r: 2, ramp: HEMP }, layer: 'front', g: 0.3, drag: 0.9, hold: 14 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.55, embers: 0.05, cap: 14 },
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 90); e.kb = 0; e.pz = 0; e.mcd = 0; e.bcd = 50; e.dg = 0; e.drCd = 0; e.pat = 0; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.mcd > 0) e.mcd--; if (e.bcd > 0) e.bcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (s === 'breath') { const h = an.hit && an.hit[i]; if (h && !e.hd && F.strike(e, h, dmgOf(e, F, 1.2))) e.hd = true; }
    else if (s === 'mantle') {
      const p = F.p;
      if (i >= 2 && i <= 6) {
        if (e.mT > 0) e.mT--;
        if (e.mT <= 0) e.at = startOf(an, 7); else if (i === 6 && e.at >= startOf(an, 7) - 1) e.at = startOf(an, 3);   // it burns on, key 3 to key 6, till its time is out
        if (e.t % 18 === 0 && !p.dead && Math.abs(p.x - e.x) < 22 && Math.abs(p.y - e.y) < 40) F.hurt(dmgOf(e, F, 0.5), e.x);
      }
    }
    if (F.done(e)) rest(e, F, s === 'mantle' ? Math.max(e.cd, 26) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'mantle') {
      const i = F.frame(e);
      if (i >= 2 && i <= 6 && !(a && (a.quiet || a.pierce)) && Math.abs(p.x - e.x) < 72) {
        if ((p.x - e.x) * e.face > 0) { F.hurt(dmgOf(e, F, 0.6), e.x); F.sfx('hiss'); F.debris((p.x + e.x) / 2, e.y - 30, 6, SPARK); return false; }
        e.mT = 0;   // from behind: it goes out of him
      }
      return true;   // (he does not flinch while he calls it or stands spent: the blow lands all the same)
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
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 2) F.sfx('clank'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } else if (i === 7) F.sfx('hiss'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
