// The Slough Hermit, boss of the Drowned Wharf in the City State of Phobos (src/phobos.js): a hermit crab grown in the
// silt under the sluice to the size of the barge whose sunk stern it wears for a shell. Art: tools/art/bosses/wharf.mjs
// (the barge's stern is its own layer, hull_<anim>). The arena is the wharf under the great sluice wheel, its planking
// on posts at either end and in the middle to get up out of the claw's way.
//   the Thrust  the great claw is drawn back and opened (the tell), then flung out low along the floor and snapped shut.
//   the Slam    both claws go up high (the tell), then down on the floor with all its weight: a wave runs out both
//               ways along the floor (jump it).
//   the Grab    when he stands up on the planking, the great claw reaches up and over at him, opens (the tell) and
//               snaps shut.
// At half its life the hull splits and falls off: the pale coil is bare. It is quicker and softer, its Slam sends
// two waves each way, and it throws the stern's broken planks at him when he keeps his distance.
import { lean } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const TT = 16, WATERC = ['#6fa7c4', '#a9d4e6', '#3b6a86'], WOODC = ['#5a3b26', '#7c5434', '#3a2418'], G_ = 0.32;
const LEDGES = [[6, 13, 6], [67, 74, 6], [34, 46, 9]];

export default lean({
  area: 'wharf', id: 'wharf', name: 'The Slough Hermit', remains: true, outdoor: true,   // the wharf under the open sky
  hp: 470, atk: 6, def: 2, xp: 380, gold: [100, 180], w: 90, h: 170, armour: true, touch: 0,
  weak: ['crush'], resist: ['ice'], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of LEDGES) A.plat(o + x0, o + x1, F0 - up);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.n = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.waves = []; e.planks = []; e.bits = []; e.wreckAt = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.wreckAt = e.x - 140; }
    else { F.anim(e, 'idle'); e.x -= 100; }   // it waits a little west of the middle, its stern in sight as he comes in
    setBox(e);
  },

  hit(e, dmg, a, F) { if (e.st === 'break' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F);
    const dx = p.x - e.x, ad = Math.abs(dx), high = p.y < e.fl - 70;
    switch (e.st) {
      case 'wait': go('intro', 'slam'); e.harmless = true; F.sfx('creak'); break;
      case 'intro': if (e.at === frameStart(F, e, 3)) { F.shake(6); F.sfx('slam'); splash(e, e.x + e.face * 150); } if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('break', 'break'); e.harmless = true; F.sfx('creak'); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        let k = high && ad < 260 ? 'grab' : high ? 'walk' : ad < 300 ? (Math.random() < 0.55 ? 'thrust' : 'slam') : Math.random() < 0.5 ? 'walk' : 'slam';   // up on the planking: it walks in to grab
        if (P2 && ad > 260 && Math.random() < 0.5) k = 'hurl';
        if (k === e.last && Math.random() < 0.5) k = k === 'slam' ? 'walk' : 'slam';
        e.last = k; e.hitOnce = false;
        if (k === 'walk') { go('walk', 'walk'); e.cd = 40 + F.irnd(0, 30); }
        else if (k === 'hurl') { go('hurl', 'grab'); F.sfx('groan'); }   // the claw up and over, a plank in it
        else { go(k, k); F.sfx(k === 'slam' ? 'groan' : 'creak'); }
        break;
      }
      case 'thrust': {   // low along the floor, out to the claw's full reach
        const t0 = frameStart(F, e, 3);
        if (e.at === t0) { F.sfx('swingHeavy'); F.shake(3); }
        if (e.at >= t0 && e.at < t0 + 12 && !e.hitOnce) { const c = anchor(e, F, 'thrust'), x0 = Math.min(e.x + e.face * 60, c[0] + e.face * 40), x1 = Math.max(e.x + e.face * 60, c[0] + e.face * 40); if (zap(F, x0, e.fl - 70, x1 - x0, 70, Math.round(F.st(e).atk * 1.2), e.x)) e.hitOnce = true; }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 22 : 38; }
        break;
      }
      case 'slam': {
        const t0 = frameStart(F, e, 3);
        if (e.at === t0) {
          const x = e.x + e.face * 165; e.slamX = x; F.shake(P2 ? 11 : 8); F.sfx('slam'); splash(e, x);
          shock(e.waves, x, e.fl, P2 ? 5 : 4, 80, 20); if (P2) shock(e.waves, x, e.fl, 3, 110, 20);
        }
        if (P2 && e.at === t0 + 30) { shock(e.waves, e.slamX, e.fl, 4.5, 90, 20); splash(e, e.slamX); F.sfx('squelch'); }   // the echo: a second wave as he lands from the first
        if (e.at >= t0 && e.at < t0 + 6 && !e.hitOnce && zap(F, Math.min(e.x, e.x + e.face * 230), e.fl - 90, 230, 90, Math.round(F.st(e).atk * 1.3), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 24 : 40; }
        break;
      }
      case 'grab': {   // up and over: the claw shuts on the planking above him
        const t0 = frameStart(F, e, 3);
        if (e.at === t0) F.sfx('swingHeavy');
        if (e.at >= t0 && e.at < t0 + 8 && !e.hitOnce) { const c = anchor(e, F, 'claw'); if (zap(F, c[0] - 70, e.fl - 260, 140, 230, Math.round(F.st(e).atk * 1.1), e.x)) e.hitOnce = true; }   // reaches the ledges' tops
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 18 : 36; }
        break;
      }
      case 'hurl':       // bare of its hull, it tears planks off the wreck and flings them at him
        if (e.at === frameStart(F, e, 3)) {
          F.sfx('swingHeavy');
          for (let i = 0; i < 3; i++) { const T = 36 + i * 6, tx = F.clamp(p.x + (i - 1) * 60, e.o + 30, e.o + 80 * TT - 30), c = anchor(e, F, 'claw'), x = c[0], y = Math.min(e.fl - 140, c[1]); e.planks.push({ x, y, vx: (tx - x) / T, vy: (e.fl - y) / T - 0.5 * G_ * T, t: 0 }); }
        }
        if (F.done(e)) { go('idle', 'idle'); e.cd = 26; }
        break;
      case 'break':
        if (e.at === frameStart(F, e, 2)) { F.sfx('slam'); F.shake(6); burst(e.bits, e.x, e.fl - 120, 18, WOODC, { sx: 6, sy: 5 }); }
        if (F.done(e)) { e.ph = 2; e.harmless = false; e.wreckAt = e.x - e.face * 150; e.def = 0; go('idle', 'idle'); e.cd = 16; F.sfx('groan'); }
        break;
    }
    e.x = F.clamp(e.x, e.o + 120, e.o + 80 * TT - 120);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, o = e.o, fl = e.fl;
    // the sluice wheel turning at the east end, the planking on its posts, the stern's wreck once it is off
    F.drawFrame(ctx, e, 'wheel' + ((G.tick >> 3) % 5), o + 74 * TT - cx, fl - 150 - cy, false, null);
    for (const [x0, x1, up] of LEDGES) for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'planks', o + Math.min(x, x1 - 3) * TT + 34 - cx, fl - up * TT + 4 - cy, false, null);
    if (e.wreckAt !== null) F.drawFrame(ctx, e, 'wreck', e.wreckAt - cx, fl - cy, false, null);
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 || e.st === 'break') F.drawAnim(ctx, e, sx, sy, 'hull_' + e.anim);
    for (const w of e.waves) F.drawFrame(ctx, e, 'wave' + ((w.t >> 2) & 3), w.x - cx, fl - cy, w.d < 0, null);
    for (const q of e.planks) F.drawFrame(ctx, e, 'plank' + ((q.t >> 2) % 3), q.x - cx, q.y - cy, false, null);
    for (const s of e.sprays || []) F.drawFrame(ctx, e, 'spray' + Math.min(2, s.t >> 3), s.x - cx, fl - cy, false, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.waves.length = 0; e.planks.length = 0;
    F.anim(e, 'death', true); F.shake(10); F.sfx('groan');
    return true;
  },
  // its legs fold, it settles into the silt and the claws fall open
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e);
    if (tm === 24) { F.shake(6); F.sfx('thud'); splash(e, e.x); }
    if (tm === 40) { F.shake(9); F.sfx('slam'); splash(e, e.x + e.face * 170); }
    if (tm === 160) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, hug: 0.1, hugN: 150, atk: (e) => !/^(wait|intro|idle|walk|break|tear|melt|stride|doused|rstop|rset|dying|remains|roar)$/.test(e.st || 'idle') });

function splash(e, x) { (e.sprays = e.sprays || []).push({ x, t: 0 }); burst(e.bits, x, e.fl - 4, 12, WATERC, { sx: 5, sy: 6 }); }
function setBox(e) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 110, e.fl - 60, 220, 60]; return; }
  e.box = [e.x - 100 + e.face * 20, e.fl - 170, 200, 170];
}
function walk(e, F, P2) {
  F.anim(e, 'walk'); if (e.at % 7 === 0) { F.face(e); e.x += e.face * (P2 ? 9 : 6); if (e.at % 14 === 0) F.sfx('thud'); }
  if (Math.abs(F.p.x - e.x) < 240) e.cd = Math.min(e.cd, 3);
}
function tickWorld(e, F) {
  const dmg = Math.round(F.st(e).atk * 0.8);
  if (!e.dying) stepShock(e.waves, F, dmg, e.x, e.o + 20, e.o + 80 * TT - 20); else e.waves.length = 0;
  for (const q of e.planks) {
    q.t++; q.vy += G_; q.x += q.vx; q.y += q.vy;
    if (zap(F, q.x - 14, q.y - 8, 28, 16, dmg, q.x - q.vx * 4)) q.done = true;
    if (q.y >= e.fl - 4) { q.done = true; F.sfx('thud'); burst(e.bits, q.x, e.fl - 3, 5, WOODC, { sx: 3, sy: 2 }); }
  }
  e.planks = e.planks.filter((q) => !q.done && q.t < 200);
  if (e.sprays) { for (const s of e.sprays) s.t++; e.sprays = e.sprays.filter((s) => s.t < 24); }
  stepBits(e.bits, e.fl - 1);
}
