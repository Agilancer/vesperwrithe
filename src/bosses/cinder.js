// The Burnt Chandler, boss of the Cinder Quarter in the City State of Phobos (src/phobos.js): the chandler who would
// not leave his shop when the quarter burned, and came out of the fire grown into his own tallow. Art:
// tools/art/bosses/cinder.mjs (the tallow is its own layer, wax_<anim>; the candle flames are drawn here). The arena
// is his chandlery: tallow vats on their hearths at either end, racks of candles hung up high to dry, shelves and
// beams along the walls to climb out of the way.
//   the Fling   he dips the great ladle down behind him and holds it there while it glows (the tell), then swings it
//               up and over: three globs of burning tallow arc out at him and where he stands, and lie burning
//               on the floor for a while.
//   the Smash   close in, he lifts the ladle up over his head and back and holds it (the tell), then brings it down
//               on the floor in front of him; the tallow splashes out both ways.
//   the Flare   he straightens and throws his head back and his crown flares (the tell); embers drop from
//               the rafters where they glow on the floor first.
// At half his life he reels and the tallow slides off him into a pool: what goes on is a charred frame with fire in
// its cracks. He is quicker; he leaves burning drips where he walks; he throws five globs; his Smash sends fire
// running along the floor both ways (jump it).
//   the Spill   a man close in: the tallow on him seethes, bubbling up all over him (the tell), and boils off him onto
//               the floor all round his feet, both ways at once. Step back out of it, or get up on a shelf.
// THE LADLE (his own): after the Smash the ladle stays bedded in the ash a moment while he tugs it free. A blow on its
// bowl springs it and throws the ash over his head: his flame goes out with a hiss (and the fire in his cracks), which
// takes a sixteenth of his life, and every blow bites half as deep again while he stands dark (150 ticks, 120 in his
// second phase); then he blazes up again with a Flare. Once it has doused him the ladle does not bed in again for ten
// seconds (eight in his second phase).
import { lean, struck } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], WAXC = ['#b8a48c', '#e2d6b6', '#7a6260'], SOOT = ['#141018', '#221c28', '#342c3c'], G_ = 0.3;
const LEDGES = [[8, 12, 4], [67, 71, 4], [14, 24, 8], [55, 65, 8], [33, 37, 4], [42, 46, 4]];

// Both ladle animations finish their windup on tick 38.
const HOLD_FRAME = 5, STRIKE_FRAME = 9;
const CROWN = { anchor: 'wick', rate: 0.5, embers: 0.12, size: 2, cap: 20, at: [[0, -3, 3]] };
const CHARRED = { anchor: 'skull', rate: 0.9, embers: 0.16, size: 3, cap: 32, at: [[0, -6, 5], [-22, 34, 10], [-34, 62, 10], [-12, 76, 12], [-44, 88, 8]] };
export default lean({
  area: 'cinder', id: 'cinder', name: 'The Burnt Chandler', remains: true,
  hp: 800, atk: 7, def: 0, xp: 260, gold: [90, 160], w: 40, h: 220, armour: true, touch: 0,
  weak: ['ice'], resist: ['fire'], immune: [],
  // alight (src/flames.js): the wick in his crown, then the fire in the cracks of what is left; the remains are cold
  flame: (e) => (e.st === 'remains' || e.st === 'doused' ? null : e.ph === 2 && e.st !== 'melt' ? CHARRED : CROWN),

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of LEDGES) A.plat(o + x0, o + x1, F0 - up);
    A.ent('candle', 5, F0); A.ent('candle', A.W - 6, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.n = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.globs = []; e.pools = []; e.embers = []; e.fires = []; e.bits = []; e.waxAt = null; e.dripX = e.x;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.waxAt = e.x - 30; }
    else F.anim(e, 'idle');
    setBox(e);
  },

  hit(e, dmg, a, F) { if (e.st === 'melt' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F); if (e.dcd > 0) e.dcd--;
    const dx = p.x - e.x, ad = Math.abs(dx);
    switch (e.st) {
      case 'wait': go('intro', 'flare'); e.harmless = true; F.sfx('candle'); break;
      case 'intro': if (tm === 20) { F.sfx('groan'); F.shake(4); } if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('melt', 'melt'); e.harmless = true; F.sfx('groan'); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        let k = ad < 170 && Math.abs(p.y - e.fl) < 40 ? (ad < 104 && Math.random() < 0.6 ? 'spill' : 'smash') : ad > 340 && Math.random() < 0.5 ? 'walk' : 'fling';
        if (e.n % 4 === 0 || (p.y < e.fl - 100 && Math.random() < 0.4)) k = 'flare';
        if (k === e.last && k !== 'walk' && k !== 'spill' && Math.random() < 0.5) k = k === 'fling' ? 'walk' : 'fling';
        e.last = k;
        if (k === 'walk') { go('walk', P2 ? 'walk2' : 'walk'); e.cd = 50 + F.irnd(0, 30); }
        else if (k === 'fling') { go('fling', 'fling'); F.sfx('creak'); }
        else if (k === 'smash') { go('smash', 'smash'); e.hitOnce = false; F.sfx('groan'); }
        else if (k === 'spill') { go('spill', 'idle'); F.sfx('squelch'); }
        else { go('flare', 'flare'); F.sfx('candle'); }
        break;
      }
      case 'fling': {
        if (e.at === frameStart(F, e, HOLD_FRAME)) F.sfx('vial');
        if (e.at === frameStart(F, e, STRIKE_FRAME)) {   // away: globs at him and round him
          F.sfx('swingHeavy'); const b = anchor(e, F, 'bowl'), n = P2 ? 5 : 3;
          for (let i = 0; i < n; i++) { const off = i === 0 ? 0 : (i & 1 ? 1 : -1) * Math.ceil(i / 2) * 64, tx = F.clamp(p.x + off, e.o + 40, e.o + 80 * TT - 40), T = 44 + i * 4; e.globs.push({ x: b[0], y: b[1], vx: (tx - b[0]) / T, vy: (e.fl - b[1]) / T - 0.5 * G_ * T, t: 0 }); }
        }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 26 : 44; }
        break;
      }
      case 'smash': {
        const t0 = frameStart(F, e, STRIKE_FRAME);
        if (e.at === t0) {
          const b = anchor(e, F, 'bowl'); F.shake(P2 ? 11 : 8); F.sfx('slam'); F.sfx('squelch');
          burst(e.bits, b[0], e.fl - 4, 14, WAXC, { sx: 6, sy: 5 });
          for (const d of [-1, 1]) for (let k = 0; k < 2; k++) { const T = 24 + k * 10, tx = b[0] + d * (50 + k * 46); e.globs.push({ x: b[0], y: e.fl - 20, vx: (tx - b[0]) / T, vy: -20 / T - 0.5 * G_ * T, t: 0, small: true }); }
          if (P2) for (const d of [-1, 1]) e.fires.push({ x: b[0], d, t: 0 });
        }
        if (e.at >= t0 && e.at < t0 + 6 && !e.hitOnce) { const b = anchor(e, F, 'bowl'); if (zap(F, Math.min(e.x + e.face * 40, b[0] + 30 * e.face), e.fl - 80, Math.abs(b[0] - e.x) + 10, 80, Math.round(F.st(e).atk * 1.25), e.x)) e.hitOnce = true; }
        // the ladle stays bedded in the ash a moment while he tugs at it (frame 10 held)
        if (e.at === frameStart(F, e, STRIKE_FRAME + 1) && !(e.dcd > 0)) { e.st = 'tug'; e.tm = 0; }   // (not again for a while once it has doused him)
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 24 : 40; }
        break;
      }
      // he tugs the ladle out of the floor (once it has doused him, not again for ten seconds, eight in his second phase): a blow on its bowl springs it and throws the ash it bit into over his head, and
      // his flame goes out with a hiss (and the fire in his cracks), which takes a sixteenth of his life, and every blow bites
      // half as deep again while he stands dark
      case 'tug': {
        const b = anchor(e, F, 'bowl'), tug = P2 ? 40 : 54; e.at = frameStart(F, e, STRIKE_FRAME + 1);
        if (tm % 6 === 0) { e.x += tm & 6 ? 1 : -1; if (tm % 12 === 0) F.sfx('creak'); burst(e.bits, b[0], e.fl - 4, 2, SOOT, { sx: 2, sy: 2 }); }
        e.cue = b; e.cueSafe = true;   // (for the bots: the thing to strike, and he is busy)
        if (struck(e, F, [b[0] - 22, e.fl - 34, 44, 34], 'ladle')) {
          e.cue = null; e.cueSafe = false; go('doused', 'idle'); e.dcd = P2 ? 480 : 600; F.sfx('candle'); F.sfx('slam'); F.shake(6); F.freeze(4);
          { const d = Math.max(1, Math.min(e.hp - 1, Math.round(e.hpMax / 16))); e.hp -= d; F.number(e.x, e.box[1] - 8, d, '#ffc23c'); }   // the ash smothers the fire in him: a sixteenth of his life
          const w = anchor(e, F, P2 ? 'skull' : 'wick'); burst(e.bits, w[0], w[1] - 10, 22, SOOT, { sx: 4, sy: 4 }); burst(e.bits, b[0], e.fl - 10, 10, SOOT, { sx: 3, sy: 5 });
          break;
        }
        if (tm > tug) { e.cue = null; e.cueSafe = false; e.st = 'smash'; e.tm = 0; e.at = frameStart(F, e, STRIKE_FRAME + 1) + 1; }
        break;
      }
      case 'doused': {
        if (tm % 8 === 0) { const w = anchor(e, F, e.ph === 2 ? 'skull' : 'wick'); burst(e.bits, w[0] + F.rnd(-6, 6), w[1] - 6, 2, SOOT, { sx: 1, sy: 2, g: -0.06 }); }
        if (tm % 10 === 0) e.x += tm & 8 ? 1 : -1;
        if (tm > (P2 ? 120 : 150)) { go('flare', 'flare'); F.sfx('candle'); }   // and he blazes up again
        break;
      }
      // the spill: a man close in, the tallow on him seethes (it bubbles up all over him, the tell) and boils off him onto the
      // floor all round his feet, both ways at once. Step back out of it or get up on a shelf; it burns a little while
      case 'spill': {
        const tell = P2 ? 28 : 36;
        if (tm < tell) { if (tm % 3 === 0) burst(e.bits, e.x + F.rnd(-30, 30), e.fl - F.rnd(40, 200), 2, P2 ? FIRE : WAXC, { sx: 1, sy: 2, g: -0.05 }); if (tm % 4 === 0) e.x += tm & 4 ? 1 : -1; if (tm % 12 === 0) F.sfx('squelch'); break; }
        if (tm === tell) { F.shake(6); F.sfx('squelch'); F.sfx('candle');
          zap(F, e.x - 124, e.fl - 30, 248, 30, Math.round(F.st(e).atk * 1.2), e.x);
          for (let i = -4; i <= 4; i++) if (i) e.pools.push({ x: e.x + i * 28, t: 0, life: P2 ? 110 : 90, k: (i + 8) % 3 });
          for (const d of [-1, 1]) burst(e.bits, e.x + d * 40, e.fl - 6, 10, P2 ? FIRE : WAXC, { sx: 3 * d, sy: 3 }); }
        if (tm > tell + 26) { go('idle', 'idle'); e.cd = P2 ? 20 : 30; }
        break;
      }
      case 'flare':
        if (e.at === frameStart(F, e, 2)) {   // embers from the rafters: a glow on the floor under each, then they drop
          F.sfx('cast'); F.shake(3); const n = P2 ? 7 : 5;
          for (let i = 0; i < n; i++) { const x = F.clamp(i === 0 ? p.x : p.x + (i & 1 ? 1 : -1) * Math.ceil(i / 2) * F.rnd(70, 110), e.o + 40, e.o + 80 * TT - 40); e.embers.push({ x, y: 40, vy: 0, t: -46 - i * 6 }); }
        }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 24 : 36; }
        break;
      case 'melt':
        if (e.at === frameStart(F, e, 3)) { F.sfx('squelch'); F.shake(6); burst(e.bits, e.x, e.y - 120, 16, WAXC, { sx: 4, sy: 2 }); }
        if (F.done(e)) { e.ph = 2; e.harmless = false; e.waxAt = e.x; go('idle', 'idle'); e.cd = 16; F.sfx('groan'); }
        break;
    }
    e.x = F.clamp(e.x, e.o + 70, e.o + 80 * TT - 70);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, o = e.o, fl = e.fl;
    // the chandlery: the vats, the racks up in the rafters, the shelves and beams (the ledges)
    F.drawFrame(ctx, e, 'vat', o + 9 * TT - cx, fl - cy, false, null); F.drawFrame(ctx, e, 'vat', o + 71 * TT - cx, fl - cy, true, null);
    for (const x of [24, 40, 56]) F.drawFrame(ctx, e, 'rack', o + x * TT - cx, 34 - cy, false, null);
    for (const [x0, x1, up] of LEDGES) for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'shelf', o + Math.min(x, x1 - 3) * TT - cx, fl - up * TT - cy, false, null);
    if (e.waxAt !== null) F.drawFrame(ctx, e, 'waxpool', e.waxAt - cx, fl - cy, false, null);
    for (const q of e.pools) F.drawFrame(ctx, e, 'pool' + (((G.tick >> 3) + q.k) % 3), q.x - cx, fl - cy, false, null);
    // the floor glows under each ember to come
    for (const m of e.embers) if (m.t < 0 && (G.tick >> 2) & 1) { ctx.fillStyle = '#f47a18'; for (let i = -10; i <= 10; i += 4) ctx.fillRect(Math.round(m.x + i - cx), Math.round(fl - 2 - cy), 2, 2); }
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 || e.st === 'melt') F.drawAnim(ctx, e, sx, sy, 'wax_' + e.anim);
    // One source anchored to the crown, then the exposed skull as the wax falls.
    if (e.st !== 'remains' && e.st !== 'doused' && !(e.st === 'dying' && e.tm > 90)) {
      const big = e.st === 'flare' || e.st === 'intro' ? Math.min(3, 1 + (e.at >> 3)) : 1, w = anchor(e, F, e.ph === 2 && e.st !== 'melt' ? 'skull' : 'wick');
      F.drawFrame(ctx, e, `flame${big}_${(G.tick >> 2) & 1}`, w[0] - cx, w[1] - cy, false, null);
    }
    for (const f of e.fires) F.drawFrame(ctx, e, `flame2_${(f.t >> 2) & 1}`, f.x - cx, fl - cy, false, null);
    for (const g of e.globs) F.drawFrame(ctx, e, 'glob' + ((g.t >> 2) & 3), g.x - cx, g.y - cy, false, null);
    for (const m of e.embers) if (m.t >= 0) F.drawFrame(ctx, e, 'ember' + ((m.t >> 2) & 1), m.x - cx, m.y - cy, false, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.fires.length = 0; e.embers.length = 0; e.globs.length = 0;
    F.anim(e, 'death', true); F.shake(10); F.sfx('groan');
    return true;
  },
  // he reels back, goes down on his knees and onto his face, and the fire in him goes out
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e);
    if (tm === 38) { F.shake(6); F.sfx('thud'); }
    if (tm === 64) { F.shake(9); F.sfx('slam'); burst(e.bits, e.x + e.face * 60, e.fl - 4, 18, SOOT, { sx: 5, sy: 3 }); }
    if (tm > 64 && tm < 140 && tm % 10 === 0) burst(e.bits, e.x + F.rnd(-60, 60), e.fl - F.rnd(10, 40), 2, FIRE, { sx: 1, sy: 2, g: -0.05 });
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, hug: 0.1, hugN: 110, reel: (e) => e.st === 'doused', bite: (e) => (e.st === 'doused' ? 1.5 : 1), atk: (e) => !/^(wait|intro|idle|walk|break|tear|melt|stride|doused|rstop|rset|dying|remains|roar)$/.test(e.st || 'idle') });

function setBox(e) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 50 + e.face * 40, e.fl - 50, 110, 50]; return; }
  e.box = [e.x - 44 + e.face * 10, e.fl - 228, 88, 228];
}
function walk(e, F, P2) {
  const step = P2 ? 5 : 7;
  if (e.at % step === 0) {
    F.face(e); e.x += e.face * 5;
    if (e.at % (step * 4) === 0) { F.shake(1); F.sfx('thud'); }
  }
  if (P2 && Math.abs(e.x - e.dripX) > 70) { e.dripX = e.x; e.pools.push({ x: e.x - e.face * 30, t: 0, life: 150, k: e.pools.length % 3 }); }
  if (Math.abs(F.p.x - e.x) < 180) e.cd = Math.min(e.cd, 3);
}
function tickWorld(e, F) {
  const p = F.p, dmg = Math.round(F.st(e).atk * 0.8), burn = Math.round(F.st(e).atk * 0.45);
  for (const g of e.globs) {
    g.t++; g.vy += G_; g.x += g.vx; g.y += g.vy;
    if (!e.dying && zap(F, g.x - 8, g.y - 8, 16, 16, g.small ? burn : dmg, g.x - g.vx * 4)) g.done = true;
    if (g.y >= e.fl - 2) { g.done = true; F.sfx('squelch'); e.pools.push({ x: g.x, t: 0, life: g.small ? 90 : 200, k: e.pools.length % 3 }); burst(e.bits, g.x, e.fl - 3, 5, FIRE, { sx: 3, sy: 2 }); }
  }
  e.globs = e.globs.filter((g) => !g.done && g.t < 200);
  for (const q of e.pools) { q.t++; if (!e.dying && q.t % 20 === 0) zap(F, q.x - 22, e.fl - 14, 44, 14, burn, q.x); }
  e.pools = e.pools.filter((q) => q.t < q.life && !e.dying);
  for (const m of e.embers) {
    m.t++; if (m.t < 0) continue; if (m.t === 0) F.sfx('candle');
    m.vy = Math.min(8, m.vy + 0.4); m.y += m.vy;
    if (!e.dying && zap(F, m.x - 8, m.y - 10, 16, 20, dmg, m.x)) m.done = true;
    if (m.y >= e.fl - 4) { m.done = true; e.pools.push({ x: m.x, t: 0, life: 70, k: 1 }); burst(e.bits, m.x, e.fl - 3, 4, FIRE, { sx: 2, sy: 2 }); }
  }
  e.embers = e.embers.filter((m) => !m.done);
  for (const f of e.fires) { f.t++; f.x += f.d * 4; if (zap(F, f.x - 10, e.fl - 26, 20, 26, dmg, f.x - f.d * 20)) f.t = 999; }
  e.fires = e.fires.filter((f) => f.t < 100 && f.x > e.o + 20 && f.x < e.o + 80 * TT - 20);
  stepBits(e.bits, e.fl - 1);
}
