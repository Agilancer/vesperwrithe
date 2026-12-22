// The Flagellant, remade (painted by tools/art/foes/redo/gaol/flagellant.mjs). He shuffles on scourging his own back,
// and:
//   lash     when the hero comes close: the scourge carried back over his head, held; brought down and across. Step
//            back out of it
// and two things of his own:
//   frenzy   both arms flung up and his head back in a howl, held; then he comes on staggering, the scourge whirled
//            before him in a figure of eight, high and low and high. Give ground till it is spent, or get behind him
//   the answer  his ward, of a kind: pain makes him stronger. Struck when he has it in him, he does not flinch: his
//            eyes come down red (a short, plain tell) and the lash comes back at once, backhand. But the blow still
//            lands; and a blow that catches him in the act of scourging himself (the stroke on his own back) hurts
//            him half as much again. Strike as his own lash falls, and step out of the answer
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const HEMP = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d7b87d'], HABIT = ['#3a2232', '#593a41', '#7b5b4d', '#9e815c', '#c3a674'];
const RED = ['#5e0818', '#981020', '#d42a2a'];
const FREE = { idle: 1, walk: 1 }, SPEED = 0.33;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const near = (e, F, r, up) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < up;
const CORD = (i) => ({ at: 'cat' + i, w: [1, 1, 1, 1, 1, 1, 1].slice(0, 5 + (i & 1) * 2), seg: 2, ramp: HEMP, bob: { r: 1, ramp: HEMP }, layer: i < 2 ? 'front' : 'back', g: 0.22 + i * 0.03, drag: 0.9 - i * 0.01, hold: 8 });

function onKey(e, F, i) {
  if (e.state === 'lash') { if (i === 2) F.telegraph(e, 'glint', 12, { hold: false }); else if (i === 5) F.sfx('swing'); }
  else if (e.state === 'frenzy') { if (i === 2) { F.telegraph(e, 'heavy', 22, { hold: false }); F.sfx('groan'); } if (i >= 5 && i <= 10) { e.hd = (i & 1) ? false : e.hd; if (i & 1) F.sfx('swing'); } }
  else if (e.state === 'riposte') { if (i === 0) F.sfx('tell'); else if (i === 3) F.sfx('swingHeavy'); }
  else if (FREE[e.state] && i === 4 && F.seen(e)) { F.sfx('tick'); }   // his own stroke
}

function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
  const adx = Math.abs(F.dx(e)); F.face(e);
  if (e.cd <= 0) {
    if (!e.fcd && adx > 40 && near(e, F, 96, 40)) { if (play(e, F, 'frenzy')) { e.cd = F.irnd(60, 100); e.fcd = 320; return; } }
    else if (near(e, F, 50, 40)) { if (play(e, F, 'lash')) { e.cd = F.irnd(40, 80); return; } }
  }
  if (adx > 30) { if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; } if (F.step(e, e.face * SPEED) !== 0) { F.anim(e, 'idle'); e.state = 'idle'; } }
  else if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; }
}

export default {
  kind: 'flagellant',
  stats: { fluid: 'blood' },
  cloth: [
    // the scourge's four knotted cords; the habit's empty sleeve hanging behind; the rope's end
    CORD(0), CORD(1), CORD(2), CORD(3),
    { at: 'sleeve', w: [4, 4, 4, 3, 3, 2], seg: 3, ramp: HABIT, layer: 'back', g: 0.24, drag: 0.87, behind: -4, hold: 12 },
    { at: 'rope', w: [1, 1, 1, 1, 1, 1], seg: 2, ramp: HEMP, bob: { r: 2, ramp: HEMP }, layer: 'front', g: 0.3, drag: 0.9, hold: 12 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 60); e.kb = 0; e.pz = 0; e.acd = 0; e.fcd = 90; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.acd > 0) e.acd--; if (e.fcd > 0) e.fcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    const h = an.hit && an.hit[i];
    if (h && !e.hd && F.strike(e, h, dmgOf(e, F, s === 'frenzy' ? 0.8 : s === 'riposte' ? 1.1 : 1))) e.hd = true;
    if (s === 'frenzy' && i >= 5 && i <= 10) F.step(e, e.face * 1.5);   // he comes on with it
    if (F.done(e)) rest(e, F, s === 'hurt' ? Math.max(e.cd, 12) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.hp - dmg <= 0) return true;
    // caught in the act of scourging himself: it goes deeper
    if (FREE[e.state] && (F.frame(e) === 3 || F.frame(e) === 4)) { const more = Math.ceil(dmg * 0.5); if (e.hp - dmg - more > 0) { e.hp -= more; F.debris(e.x, e.y - 34, 5, RED); F.number && F.number(e.x, e.y - 60, more, '#ffb35a'); } }
    // the answer: he does not flinch, and the lash comes back
    if (!e.acd && (FREE[e.state] || e.state === 'hurt') && !(a && a.quiet) && Math.abs(p.x - e.x) < 70 && !e.mv) { e.acd = 200; e.pz = 0; F.releaseToken(e); e.tg = null; F.face(e); F.anim(e, 'riposte', true); e.state = 'riposte'; e.fi = -1; e.hd = false; F.telegraph(e, 'heavy', 8, { hold: false }); return true; }
    if (e.state === 'riposte' || e.state === 'frenzy') return true;   // nor does he flinch out of these
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 12);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.sfx('groan'); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
