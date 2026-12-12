// The Capstan Bull, boss of the Barbican in the City State of Phobos (src/phobos.js): the war-ox the gate-wardens
// yoked to the drawbridge capstan, the size of a cart, an iron mask riveted over its face and the yoke still on its
// neck. Art: tools/art/bosses/barbican.mjs (the mask is its own layer, mask_<anim>). The arena is the winch-house:
// oak beams on iron brackets along the walls, a low one to step up from and a gallery above it (eight rows up),
// high enough that the bull passes under.
//   the Charge  when he is far off on the floor it scrapes the stones three times and snorts (the tell), then puts
//               its head down and runs the length of the house until it hits the wall. Get up on a gallery (a low
//               beam under each, to climb by); the low beams are not high enough. Against the wall it stands dazed.
//               Close in, it never charges. Up on a gallery he is not safe for long: it comes under him and rears.
//   the Toss    when he is close in front it drops its head right down (the tell), then sweeps the horns up through
//               everything in front, up past the low beams.
//   the Rear    it rises on its hind legs and holds there (the tell), then comes down on its forefeet: what is under
//               them is crushed and a shock runs out along the floor both ways (jump it).
// At half its life it throws its head until the mask flies off: the eyes are embers and fire comes from its
// nostrils; it runs faster, turns at the wall and charges again, and when it comes down off its hind legs stones
// fall from the vault where cracks show first.
import { zap, anchor, frameStart, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const TT = 16, STONE = ['#24223f', '#353558', '#4c4f76', '#6a7095'], FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], HIDE = ['#2a1a1c', '#44291f', '#634027'];
const BEAMS = [[9, 13, 4], [17, 20, 4], [30, 33, 4], [38, 41, 4], [46, 49, 4], [59, 62, 4], [66, 70, 4], [8, 21, 8], [29, 50, 8], [58, 71, 8]];   // x0, x1 (tiles from the arena's 80), rows up

export default {
  area: 'barbican', id: 'barbican', name: 'The Capstan Bull', remains: true,
  hp: 130, atk: 9, def: 0, xp: 240, gold: [80, 150], w: 40, h: 140, armour: true, touch: 0.25,
  weak: ['ice'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of BEAMS) A.plat(o + x0, o + x1, F0 - up);
    A.ent('candle', 5, F0); A.ent('candle', A.W - 6, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.charges = 0;
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.shocks = []; e.bits = []; e.stones = []; e.puffs = []; e.maskObj = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.maskObj = { x: e.x + 150, y: e.fl, lie: true }; }
    else F.anim(e, 'idle');
    setBox(e);
  },

  hit(e, dmg, a, F) { if (e.st === 'break' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F);
    const dx = p.x - e.x, ad = Math.abs(dx), front = dx * e.face > 0;
    switch (e.st) {
      case 'wait': go('intro', 'idle'); e.harmless = true; break;
      case 'intro': if (tm === 16) { F.face(e); F.sfx('groan'); F.shake(5); puff(e, F, 'steam'); } if (tm > 50) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('break', 'break'); e.harmless = true; break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { if (tm % 40 === 0) F.face(e); F.anim(e, 'idle'); } break; }
        F.face(e);
        let k;
        const up = p.y < e.fl - 100;   // up on a gallery: it comes under him and rears up at him there
        if (up) k = ad < 150 ? 'rear' : 'walk';
        else if (ad > 300) k = e.last === 'charge' && Math.random() < 0.4 ? 'walk' : 'charge';
        else if (ad < 230) k = Math.random() < 0.55 ? 'toss' : 'rear';
        else k = 'walk';
        if (k === 'toss' && e.last === 'toss') k = 'rear';
        e.last = k;
        if (k === 'walk') { go('walk', 'walk'); e.cd = up ? 60 : 36 + F.irnd(0, 30); }
        else if (k === 'charge') { go('paw', 'paw'); F.sfx('step'); if (P2) e.at = frameStart(F, e, 2); }
        else if (k === 'toss') { go('toss', 'toss'); e.hitOnce = false; F.sfx('groan'); }
        else { go('rear', 'rear'); e.hitOnce = false; F.sfx('groan'); }
        break;
      }
      case 'paw':   // the tell: two scrapes and a snort
        if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 4) || e.at === frameStart(F, e, 6)) { F.sfx('step'); burst(e.bits, e.x + e.face * 60, e.fl - 2, 5, HIDE, { sx: -e.face * 3, sy: 2 }); }
        if (e.at === frameStart(F, e, 7)) { F.sfx('dash'); puff(e, F, P2 ? 'fire' : 'steam'); }
        if (F.done(e)) { go('charge', 'charge'); e.hitOnce = false; e.charges++; F.sfx('groan'); }
        break;
      case 'charge': {
        const sp = P2 ? 7 : 5.5, lo = e.o + 150, hi = e.o + 80 * TT - 150;
        e.x += e.face * Math.min(sp, 1 + tm * 0.5);
        if (e.at % 12 === 0) { F.sfx('thud'); F.shake(2); burst(e.bits, e.x - e.face * 80, e.fl - 2, 3, HIDE, { sx: -e.face * 2, sy: 1.5 }); }
        if (P2 && tm % 8 === 0) puff(e, F, 'fire');
        if (!e.hitOnce && zap(F, e.x + (e.face > 0 ? 40 : -200), e.fl - 118, 160, 118, Math.round(F.st(e).atk * 1.3), e.x)) e.hitOnce = true;
        if (e.x <= lo || e.x >= hi) {   // the wall
          e.x = F.clamp(e.x, lo, hi); F.shake(P2 ? 14 : 10); F.sfx('slam'); F.sfx('thud');
          burst(e.bits, e.x + e.face * 190, e.fl - 80, 18, STONE, { sx: 4, sy: 4 });
          if (P2 && e.charges < 2) { e.face = -e.face; go('paw', 'paw'); e.at = frameStart(F, e, 5); }   // it turns and comes again
          else { go('stun', 'stun'); e.cd = P2 ? 36 : 70; }
          if (P2) dropStones(e, F, 2);
        }
        break;
      }
      case 'stun': if (F.done(e)) F.anim(e, 'idle'); if (--e.cd <= 0) { e.charges = 0; go('idle', 'idle'); e.cd = 20; } break;
      case 'toss': {
        const t0 = frameStart(F, e, 3);
        if (e.at === t0) { F.sfx('swingHeavy'); if (P2) puff(e, F, 'fire'); }
        if (e.at >= t0 && e.at < t0 + 10 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? 70 : -230), e.fl - 200, 160, 200, Math.round(F.st(e).atk * 1.2), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 22 : 40; }
        break;
      }
      case 'rear': {
        const t0 = frameStart(F, e, 4);
        if (e.at === frameStart(F, e, 1)) F.sfx('groan');
        // up on its hind legs the forefeet strike at what is above it (a gallery)
        if (e.at >= frameStart(F, e, 1) && e.at < frameStart(F, e, 3) && !e.hitOnce && zap(F, e.x + (e.face > 0 ? 10 : -150), e.fl - 230, 140, 110, Math.round(F.st(e).atk * 1.1), e.x)) e.hitOnce = true;
        if (e.at === t0) {
          F.shake(P2 ? 13 : 10); F.sfx('slam'); const x = e.x + e.face * 120;
          shock(e.shocks, x, e.fl, P2 ? 4.4 : 3.6, 90, 18); burst(e.bits, x, e.fl - 2, 16, STONE, { sx: 5, sy: 3 });
          if (P2) dropStones(e, F, 3);
        }
        if (e.at >= t0 && e.at < t0 + 8 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? 50 : -170), e.fl - 70, 120, 70, Math.round(F.st(e).atk * 1.3), e.x)) e.hitOnce = true;
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 26 : 44; }
        break;
      }
      case 'break':   // the mask comes off
        if (e.at === frameStart(F, e, 1) || e.at === frameStart(F, e, 3)) { F.shake(6); F.sfx('groan'); }
        if (e.at === frameStart(F, e, 3)) { const s = anchor(e, F, 'head'); e.maskObj = { x: s[0], y: s[1], vx: -e.face * 2.6, vy: -6, t: 0 }; F.sfx('chest'); F.shake(10); burst(e.bits, s[0], s[1], 14, ['#3a4560', '#5d6c88', '#8f98b5']); e.ph = 2; }
        if (e.at > frameStart(F, e, 3) && e.tm % 6 === 0) puff(e, F, 'fire');
        if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 16; }
        break;
    }
    e.x = F.clamp(e.x, e.o + 150, e.o + 80 * TT - 150);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G;
    // the beams along the walls (on their brackets), where the arena's ledges are
    F.drawFrame(ctx, e, 'capstan', e.o + 40 * TT - cx, e.fl - cy, false, null);
    for (const [x0, x1, up] of BEAMS) for (let x = x0; x <= x1; x += 4) F.drawFrame(ctx, e, 'beam', e.o + Math.min(x, x1 - 3) * TT - cx, e.fl - up * TT - cy, false, null);
    // cracks in the vault where a stone will fall, and the falling stones
    for (const s of e.stones) { if (s.t < 0) F.drawFrame(ctx, e, 'crack' + Math.min(2, (s.t + 50) >> 4), s.x - cx, 34 - cy, false, null); }
    if (e.maskObj) { const o = e.maskObj; F.drawFrame(ctx, e, o.lie ? 'masklie' : 'maskfly' + ((o.t >> 2) & 3), o.x - cx, o.y - cy, false, null); }
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 && !(e.st === 'break' && e.at >= frameStart(F, e, 3))) F.drawAnim(ctx, e, sx, sy, 'mask_' + e.anim);
    for (const s of e.stones) if (s.t >= 0) F.drawFrame(ctx, e, 'stone' + s.k, s.x - cx, s.y - cy, false, null);
    for (const q of e.puffs) F.drawFrame(ctx, e, q.kind + Math.min(3, q.t >> 2), q.x - cx, q.y - cy, q.flip, null);
    for (const s of e.shocks) F.drawFrame(ctx, e, 'dust' + ((s.t >> 2) % 4), s.x - cx, s.y - cy, s.d < 0, null);
    drawBits(ctx, e.bits, e, sx, sy);
    // the floor marks under the stones to come
    for (const s of e.stones) if (s.t < 0 && (G.tick >> 2) & 1) { ctx.fillStyle = '#d42a2a'; for (let i = -12; i <= 12; i += 4) ctx.fillRect(Math.round(s.x + i - cx), Math.round(e.fl - 2 - cy), 2, 2); }
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.stones.length = 0;
    F.anim(e, 'death', true); F.shake(12); F.sfx('groan');
    return true;
  },
  // its forelegs give, it goes down on its knees, then its hind end, and its head comes down on the flagstones
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e);
    if (tm === 24) { F.shake(8); F.sfx('thud'); burst(e.bits, e.x + e.face * 60, e.fl - 2, 12, HIDE, { sx: 4, sy: 2 }); }
    if (tm === 50) { F.shake(10); F.sfx('slam'); burst(e.bits, e.x - e.face * 70, e.fl - 2, 14, HIDE, { sx: 4, sy: 2 }); }
    if (tm === 64) { F.shake(6); F.sfx('thud'); if (e.ph === 2) puff(e, F, 'steam'); }
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
  },
};

function setBox(e) {
  const f = e.face;
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 130, e.fl - 70, 300, 70]; if (f < 0) e.box[0] = e.x - 170; return; }
  const h = e.st === 'charge' ? 118 : e.anim === 'rear' ? 170 : 140;
  e.box = f > 0 ? [e.x - 125, e.fl - h, 300, h] : [e.x - 175, e.fl - h, 300, h];
}
function walk(e, F, P2) {
  F.anim(e, 'walk'); if (e.at % 6 === 0) { F.face(e); e.x += e.face * (P2 ? 5 : 4); if (e.at % 24 === 0) F.sfx('step'); }
  if (Math.abs(F.p.x - e.x) < (F.p.y < e.fl - 100 ? 90 : 200)) e.cd = Math.min(e.cd, 3);
}
function puff(e, F, kind) { const s = anchor(e, F, 'snout'); e.puffs.push({ x: s[0], y: s[1], t: 0, flip: e.face < 0, kind }); if (kind === 'fire') F.sfx('cast'); }
// stones from the vault: each shows a crack and a mark on the floor under it, then falls
function dropStones(e, F, n) {
  const p = F.p; for (let i = 0; i < n; i++) { const x = F.clamp((i === 0 ? p.x : p.x + (i & 1 ? 1 : -1) * F.rnd(90, 200)), e.o + 70, e.o + 80 * TT - 70); e.stones.push({ x, y: 30, vy: 0, t: -50 - i * 14, k: i % 3 }); }
}
function tickWorld(e, F) {
  const G = F.G, dmg = Math.round(F.st(e).atk * 0.6);
  stepShock(e.shocks, F, dmg, e.x, e.o + 24, e.o + 80 * TT - 24);
  stepBits(e.bits, e.fl - 1);
  for (const q of e.puffs) { q.t++; q.x += (q.flip ? -1 : 1) * 0.6; q.y -= 0.2; } e.puffs = e.puffs.filter((q) => q.t < 16);
  if (e.puffs.length && !e.dying) for (const q of e.puffs) if (q.kind === 'fire' && q.t === 4) zap(F, q.x + (q.flip ? -34 : 0), q.y - 10, 34, 20, dmg, e.x);
  for (const s of e.stones) {
    s.t++; if (s.t < 0) continue;
    if (s.t === 0) F.sfx('creak');
    s.vy = Math.min(9, s.vy + 0.5); s.y += s.vy;
    if (!e.dying) zap(F, s.x - 13, s.y - 11, 26, 24, Math.round(F.st(e).atk * 0.9), s.x);
    if (s.y >= e.fl - 12) { s.done = true; F.sfx('thud'); F.shake(3); burst(e.bits, s.x, e.fl - 4, 10, STONE, { sx: 4, sy: 3 }); }
  }
  e.stones = e.stones.filter((s) => !s.done);
  const mo = e.maskObj; if (mo && !mo.lie) { mo.t++; mo.vy += 0.3; mo.x += mo.vx; mo.y += mo.vy; if (mo.y >= e.fl - 8) { mo.y = e.fl; mo.lie = true; F.sfx('chest'); } }
}
