// The Hangman, remade (painted by tools/art/foes/redo/gaol/hangman.mjs). He keeps off (80 to 150 px), without hurry:
//   cast      the noose lifted and turned over his head, round and round; let go at the neck, the rope paying out
//             behind it back to his hand. Cut the noose out of the air, or be elsewhere
// and two things of his own:
//   castTrip  he stoops and slings a weighted line out low along the floor (it lies there slack: a rune along it),
//             gathers its end in both fists, and throws himself back on it: the line snaps taut at the shin and
//             whoever is standing on the ground along it is thrown down. Jump as he heaves
//   wrench    his ward. A blow at him from the front finds a turn of rope thrown over the blade: it is hauled down
//             and aside (the blow is turned) and the hero is dragged a step past his guard. It does nothing for his
//             back, and his hands are full for a while afterwards
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_hangman_s_' + n + '_' + i);
const NOOSE = N('noose', 2), ROPE = N('rope', 2);
const COAT = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88'], SACK = ['#3a2232', '#593a41', '#7b5b4d', '#9e815c', '#c3a674'], HEMP = ['#402531', '#644040', '#8b644d', '#b38f5f', '#d7b87d'];
const FREE = { idle: 1, walk: 1, back: 1 }, SPEED = 0.55, LO = 80, HI = 150;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; return true; }
// while his noose is out he stands and walks with the rope run through both hands (the clips with an E), not with another
// (a change of hands in the middle of a stride keeps the stride: the clip goes on from the tick it was at)
const GAIT = /^(walk|back)/, sameStep = (a, b) => a === b || a === b + 'E' || (GAIT.test(a) && GAIT.test(b));
const go = (e, F, n) => { const at = e.at, on = sameStep(e.anim, n); F.anim(e, e.out && !e.out.dead ? n + 'E' : n); if (on) e.at = at; };
// struck, or his rope thrown over a blade: he has let the flying noose go (his hands hold another in both clips)
const drop = (e) => { if (e.out) e.out.dead = true; e.out = null; };
const rest = (e, F, cd) => { F.releaseToken(e); go(e, F, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));

// ---- his rope: knots of it laid along a line (a to b on the screen), sagging by `sag`
function lay(ctx, s, F, ax, ay, bx, by, sag) { const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 5)); for (let i = 0; i <= n; i++) { const t = i / n; F.drawFrame(ctx, s, ROPE[i & 1], ax + (bx - ax) * t, ay + (by - ay) * t + Math.sin(t * Math.PI) * sag, false, null); } }
// his near fist as it is drawn now, from his feet
function fist(e, F) { const an = F.an(e), l = an && an.cl && an.cl.hand; return (l && l[Math.min(F.frame(e), l.length - 1)]) || [14, -40]; }
const SHIN = [18, -9, 126, 10];
function drawNoose(ctx, s, sx, sy, F) { const e = s.from; if (s.dead) return; if (e && !e.dead && !e.dying) { const h = fist(e, F); lay(ctx, s, F, sx + (e.x + e.face * h[0] - s.x), sy + (e.y + h[1] - s.y), sx - Math.sign(s.vx || 1) * 8, sy, 6); } F.drawFrame(ctx, s, NOOSE[(s.t >> 2) & 1], sx, sy, s.vx < 0, null); }
function noose(e, F, x, y) {
  if (e.nth % 3 === 2) { e.out = F.mortar(e, { x, y, time: 56, lead: 0.7, g: 0.2, w: 20, r: 6, draw: drawNoose }); F.sfx('swing'); return; }   // every third goes up over the beams and is let down round his neck: the place is marked
  const p = F.p, g = 0.1, T = F.clamp(Math.abs(F.dx(e)) / 3, 20, 50);
  e.out = F.shoot(e, { x, y, vx: F.clamp((p.x - x) / T, -4, 4), vy: (p.y - 44 - y - 0.5 * g * T * T) / T, g, r: 5, life: 80, parry: true, draw: drawNoose }); F.sfx('swing');
}
// the trip-line: slack on the floor, then taut at the shin for a moment
function drawLine(ctx, s, sx, sy, F) { const e = s.from, taut = s.t >= s.at && s.t < s.at + 8; if (!e || e.dead || e.dying) return; lay(ctx, s, F, sx + s.dir * 48, sy - (taut ? 12 : 2), sx + s.dir * s.len, sy - (taut ? 10 : 2), taut ? -1 : 0); }
function lineRun(s, F) {
  const p = F.p, e = s.from; if (!e || e.dead || e.dying || e.state !== 'castTrip') { s.dead = true; return; }
  if (s.t === s.at) { F.sfx('chainrun'); F.shake(2); }
  if (s.t >= s.at && s.t < s.at + 6 && !s.hd && p.onGround !== false && F.strike(e, SHIN, s.dmg2)) { s.hd = true; p.vx = -s.dir * 2.5; p.vy = -3; p.onGround = false; }
  if (s.t > s.at + 10) s.dead = true;
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 50;
  if (e.state === 'cast') { if (i === 2) F.telegraph(e, 'glint', 18, { hold: false }); if (i >= 1 && i <= 5 && F.seen(e, 20)) F.sfx('swing'); if (i === 7) noose(e, F, x, y); }
  else if (e.state === 'castTrip') {
    if (i === 3) { const f = F.floorAt(e.x, e.y - 8, e.y + 8) ?? e.y; F.rune(e.x + e.face * 80, f, 28, { w: 70 }); e.line = F.shoot(e, { x: e.x + e.face * 14, y: f, r: -999, ghost: true, dir: e.face, len: 132, at: 9999, draw: drawLine, life: 90, dmg2: dmgOf(e, F, 1.1), think: lineRun }); F.sfx('swing'); }
    else if (i === 5) F.telegraph(e, 'heavy', 10, { hold: false });
    else if (i === 7 && e.line && !e.line.dead) e.line.at = e.line.t + 1;
  } else if (e.state === 'wrench') { if (i === 2) F.sfx('chainrun'); }
}

function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); else go(e, F, 'idle'); return; }
  const dx = F.dx(e), adx = Math.abs(dx); F.face(e);
  if (e.cd <= 0 && !(e.out && !e.out.dead) && adx < 200 && F.seen(e, 4)) {
    const mv = !e.tcd && adx < 140 && Math.abs(F.dy(e)) < 16 && p.onGround !== false ? 'castTrip' : 'cast';
    if (play(e, F, mv)) { e.cd = F.irnd(80, 130); if (mv === 'castTrip') e.tcd = 260; else e.nth = (e.nth || 0) + 1; return; }
  }
  const want = adx > HI ? 1 : adx < LO ? -1 : 0;
  if (!want) { go(e, F, 'idle'); e.state = 'idle'; if (e.cd > 20) F.weave(e, LO + 10, HI - 10); return; }
  e.state = want > 0 ? 'walk' : 'back'; go(e, F, e.state);
  if (F.step(e, e.face * want * SPEED) !== 0) { go(e, F, 'idle'); e.state = 'idle'; }
}

import { winded } from '../_beats.js';
export default winded({   // the trip-line thrown, he has forty feet of it to coil again before he can do anything else
  kind: 'hangman',
  stats: { fluid: 'blood' },
  cloth: [
    // the frock's two tails (short: they never reach the floor), the sack's tail, the cut end of rope off the gibbet's ring
    { at: 'tailF', w: [4, 4, 3], seg: 3, ramp: COAT, layer: 'back', g: 0.3, drag: 0.86, hold: 999 },
    { at: 'tailN', w: [5, 4, 3], seg: 3, ramp: COAT, layer: 'back', g: 0.32, drag: 0.86, hold: 999 },
    { at: 'hood', w: [3, 3, 2, 2, 1], seg: 3, ramp: SACK, layer: 'back', g: 0.2, drag: 0.88, hold: 999 },
    { at: 'end', w: [2, 2, 2, 2, 3], seg: 3, ramp: HEMP, fringe: 2, layer: 'back', g: 0.3, drag: 0.9, hold: 999 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(40, 80); e.kb = 0; e.pz = 0; e.wcd = 0; e.tcd = 60; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.wcd > 0) e.wcd--; if (e.tcd > 0) e.tcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (F.done(e)) rest(e, F, s === 'wrench' ? Math.max(e.cd, 30) : s === 'hurt' ? Math.max(e.cd, 12) : undefined);
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'wrench') return F.frame(e) > 4;
    if (!e.wcd && (FREE[e.state] || e.state === 'cast') && (p.x - e.x) * e.face > 0 && Math.abs(p.x - e.x) < 80 && !(a && a.quiet) && !e.mv) {
      // a turn of rope over the blade: down and aside, and he is dragged a step with it
      e.wcd = 300; drop(e); F.releaseToken(e); e.tg = null; F.anim(e, 'wrench', true); e.state = 'wrench'; e.fi = -1; F.sfx('deny');
      const d = sgn(e.x - p.x); if (!F.wallAt(p.x + d * 16, p.y, 6, 40)) p.x += d * 10; p.vx = d * 2.5;
      return false;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; drop(e); F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 12);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 3) F.sfx('creak'); else if (i === 5) { F.sfx('thud'); F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 8, e.y); } }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
}, { castTrip: 1 });
