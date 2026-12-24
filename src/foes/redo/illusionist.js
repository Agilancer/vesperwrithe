// The Illusionist, remade (painted by tools/art/foes/redo/casters/illusionist.mjs). His old tricks:
//   split    he gathers the cloak about him and throws his arms wide: two more of him stand out to either side. They
//            walk and cast as he does, but their cards are only light, and one touch bursts them into cards
//   cast     a card drawn back across his breast, lifted out of the fan and lit, held; flicked at the hero (the true
//            one's cuts, and can be cut out of the air)
// and two things of his own:
//   castFan  all of him together sweep an arm up and back, five cards spread wide and bright, the other hand pointing
//            (held); then each throws a fan of three. Only the true one's cut: go between the cards, or over them
//   the swap his ward. Strike the true one while one of the others still stands and it is the struck one that bursts
//            into cards: he was the other all along, and bows to you from where it stood. The bow is long and he is
//            open in it; and it cannot be done again for a while, nor at all once the others are gone. Burst them first
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_illusionist_s_' + n + '_' + i);
const CARD = N('card', 4);
const MOT = ['#4d1238', '#821d43', '#bd3243', '#eb644c', '#eb644c'], NIGHT = ['#0e1640', '#18265e', '#26387e', '#3c54a0', '#5e7cc4'], SILK = ['#676db2', '#9eaad4', '#ceddeb', '#f0ffff', '#f0ffff'];
const PAPER = ['#ceddeb', '#f0ffff', '#bd3243', '#3c54a0'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 70, FAR = 200;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!e.decoy && !F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const others = (e) => (e.kids || []).filter((o) => !o.dead && !o.dying);
// one of him goes: a burst of cards
function burst(e, F) { F.spawnFx('burst', e.x, e.y - 26); F.debris(e.x, e.y - 30, 12, PAPER); F.sfx('candle'); }

function card(e, F, x, y, a, sp) {
  F.shoot(e, { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: e.decoy ? -999 : 4, frames: CARD, dur: 3, life: 130, parry: !e.decoy, dmg: e.decoy ? 0 : dmgOf(e, F), onEnd: (s) => F.debris(s.x, s.y, 2, PAPER) });
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30, p = F.p;
  if (e.state === 'cast') { if (i === 3 && !e.decoy) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) { card(e, F, x, y, Math.atan2(p.y - 30 - y, p.x - x), 2.8); if (F.seen(e, 40)) F.sfx('swing'); } }
  else if (e.state === 'castFan') {
    if (i === 3 && !e.decoy) F.telegraph(e, 'heavy', 18, { hold: false });
    else if (i === 6) { const a0 = Math.atan2(p.y - 30 - y, p.x - x); for (const d of [-0.3, 0, 0.3]) card(e, F, x, y, a0 + d, 3.3); if (F.seen(e, 40)) F.sfx('swingHeavy'); }
  } else if (e.state === 'split' && i === 5) {
    e.kids = others(e);
    for (const d of e.face > 0 ? [-60, 60] : [60, -60]) {
      if (e.kids.length >= 1) break;   // two of him, not three: one glance tells them apart, if one looks for the shot that was cut out of the air
      const xx = e.x + d, f = F.floorAt(xx, e.y - 30, e.y + 30); if (f === null || F.wallAt(xx, f, 8, 40)) continue;
      const o = F.spawn('illusionist', xx, f, { lv: e.lv, decoy: true, harmless: true });
      if (o) { o.ground = true; o.decoy = true; o.harmless = true; o.cd = F.irnd(30, 70); o.cd2 = 9999; o.face = e.face; e.kids.push(o); F.spawnFx('burst', xx, f - 26); }
    }
    F.sfx('cast');
  }
}

// ---- between tricks
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  if (e.state === 'flee' || e.state === 'drift') {
    if (--e.drT <= 0 || !F.walk(e, SPEED)) { F.face(e); rest(e, F); e.drCd = F.irnd(16, 36); }
    return;
  }
  if (!e.decoy && e.cd2 <= 0 && adx < 200 && others(e).length < 1) { F.face(e); if (play(e, F, 'split')) { e.cd2 = 460; return; } }
  if (adx < NEAR && !(e.dg > 0)) {
    e.dg = 120;
    if (!e.decoy && F.disengage(e, true)) { if (e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = Math.min(q.cd, 8); }; return; }
    e.face = -sgn(dx); F.anim(e, 'walk'); e.state = 'flee'; e.drT = 30; return;
  }
  if (adx > FAR) { F.face(e); if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; } if (!F.walk(e, SPEED)) rest(e, F); return; }
  if (e.state === 'walk') rest(e, F);
  F.face(e);
  if (e.cd <= 0) {
    if (e.decoy) { if (level(e, F, 90, 60)) play(e, F, 'cast'); e.cd = F.irnd(90, 140); return; }
    const G = F.G, now = G.tick || 0;
    if (now - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(10, 24); return; }   // another of the coven has just cast: wait a breath
    if (!level(e, F, 90, 60)) { e.cd = 20; return; }
    const mv = !e.fcd ? 'castFan' : 'cast';
    if (play(e, F, mv)) {
      G.covenAt = now; G.covenBy = e; e.cd = F.irnd(80, 120);
      if (mv === 'castFan') { e.fcd = 280; for (const o of others(e)) if (FREE[o.state] && !o.mv) { F.face(o); play(o, F, 'castFan'); o.cd = F.irnd(90, 140); } }   // all of him together
    }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}

export default {
  kind: 'illusionist',
  stats: { fluid: 'void', bits: ['#821d43', '#26387e', '#f0ffff', '#b2cadf'] },
  cloth: [
    // the cloak's two tails, one of each colour; the scarves out of his sleeve
    { at: 'tailF', w: [5, 5, 5, 4, 4, 3], seg: 3, ramp: MOT, layer: 'back', g: 0.24, drag: 0.87, behind: -4, hold: 10 },
    { at: 'tailN', w: [6, 6, 5, 5, 4, 4, 3], seg: 3, ramp: NIGHT, alt: MOT, bands: 6, layer: 'back', g: 0.26, drag: 0.87, behind: -6, hold: 10 },
    { at: 'scarf', w: [3, 3, 3, 3, 3, 3, 3, 2], seg: 3, ramp: SILK, alt: MOT, bands: 6, fork: true, layer: 'back', g: 0.12, drag: 0.9, behind: -2, hold: 10 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 90); e.cd2 = e.decoy ? 9999 : 30; e.kb = 0; e.pz = 0; e.scd = 0; e.fcd = 120; e.dg = 0; e.drCd = 0; e.kids = []; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.decoy && (e.t > 520 || F.p.dead)) { burst(e, F); F.gone(e); return; }
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.cd2 > 0 && !e.decoy) e.cd2--; if (e.scd > 0) e.scd--; if (e.fcd > 0) e.fcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (F.done(e)) rest(e, F, s === 'bow' ? Math.max(e.cd, 20) : s === 'hurt' ? Math.max(e.cd, 14) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.decoy) { burst(e, F); F.gone(e); return false; }   // one of the others: it bursts at a touch
    const o = others(e);
    if (!e.scd && o.length && e.state !== 'bow' && !(a && a.quiet) && !e.mv) {
      // the swap: it was this one that was not him. He is where the farthest of the others stood, bowing
      const k = o.reduce((b, q) => (Math.abs(q.x - p.x) > Math.abs(b.x - p.x) ? q : b), o[0]), x0 = e.x, y0 = e.y;
      F.spawnFx('burst', x0, y0 - 26); F.debris(x0, y0 - 30, 14, PAPER); F.sfx('candle');
      e.x = k.x; e.y = k.y; F.gone(k); e.kids = o.filter((q) => q !== k);
      e.scd = 260; e.dg = 120; F.releaseToken(e); e.tg = null; F.face(e); F.anim(e, 'bow', true); e.state = 'bow'; e.fi = -1;
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) {
    if (e.decoy) { burst(e, F); return false; }
    for (const o of others(e)) { burst(o, F); F.gone(o); }   // the trick ends with him
    F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true;
  },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) { F.sfx('candle'); F.debris(e.x, e.y - 36, 10, PAPER); } else if (i === 6) F.sfx('knock'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
