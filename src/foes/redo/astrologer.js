// The Astrologer (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/astrologer.mjs. She keeps
// what she was: a star-reader who holds her distance and throws a fan of three stars, then one orb that hangs at her
// hand (a sightline drawn to him) and comes on late, turning about its own way. She adds:
//   starfall  every third spell: the armillary goes straight up over her head and blazes, one finger points at the
//             floor, and a mark burns where he stands; a second later a star comes down on it. Leave the mark
//   eclipse   as he swings at her from close she goes dark: a shape cut out of the night with a thin corona, and
//             every blow passes through her. Then the corona flares white and she reels, open, and cannot go dark
//             again for a while. Hold the blow until the flare
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open as spent, pays } from '../_beats.js';
const LILAC = ['#1c153a', '#47204f', '#6f356c', '#9e5887', '#cb8b9b'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], CHAIN = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const BITS = ['#4a3a9a', '#7c74dc', '#b4b4f8', '#fff8de'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_astrologer_s_${s}_${i}`), STAR = names('star', 3), ORB = names('orb', 2), COMET = names('comet', 2), SHATTER = names('shatter', 3);
const DONE = [['spent', 'idle', 62]];   // three spells said: it must get its breath, and that is the time to be at it
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [18, -50]; return [e.x + e.face * q[0], e.y + q[1]]; };
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
// the orb: it hangs at her hand (a sightline drawn to him) and then comes, turning about its own way
function orbRun(s, F) {
  if (s.t < 26) { s.vx = s.vy = 0; if (s.t === 1) F.rune(s.x, s.y, 25, { to: [F.p.x, F.p.y - 30] }); return; }
  if (s.t === 26) { [s.bx, s.by] = F.leadAim(s.x, s.y, 1.9, 0.4); s.a = 0; if (F.seen(s.from, 40)) F.sfx('cast'); }
  s.a += 0.16; const n = Math.hypot(s.bx, s.by) || 1; s.vx = s.bx - (s.by / n) * Math.sin(s.a) * 1.8; s.vy = s.by + (s.bx / n) * Math.sin(s.a) * 1.8;
}
// the star that falls: straight down onto its mark, and it bursts there
function cometRun(s, F) {
  if (s.y < s.ty) { if (s.t % 3 === 0) F.debris(s.x, s.y - 20, 1, BITS); return; }
  const p = F.p; if (!p.dead && Math.abs(p.x - s.x) < 18 && p.y > s.ty - 34 && p.y - 50 < s.ty) F.hurt(s.dmg, s.x);
  F.shoot(s.from, { x: s.x, y: s.ty, r: -999, ghost: true, frames: SHATTER, dur: 4, draw: drawHold, life: 12, dmg: 0 }); F.debris(s.x, s.ty - 4, 8, BITS); F.shake(3); F.sfx('slam'); s.dead = true;
}
export default {
  kind: 'astrologer',
  stats: { bits: ['#18265e', '#6f356c', '#d9a633', '#b4b4f8'] },
  cloth: [
    // the veil of fine chain down her back, her sleeves' tippets, the sash
    { at: 'veil', w: [5, 5, 4, 4, 4, 3, 3, 2], seg: 3, ramp: CHAIN, alt: CHAIN.map((c, i) => CHAIN[Math.min(4, i + 1)]), bands: 2, layer: 'back', g: 0.2, drag: 0.88, behind: -3, hold: 14 },
    { at: 'tipF', w: [3, 3, 3, 2, 2], seg: 3, ramp: LILAC.map((c, i) => LILAC[Math.max(0, i - 1)]), layer: 'back', g: 0.22, drag: 0.88, hold: 14 },
    { at: 'tipN', w: [4, 4, 3, 3, 3, 2, 2], seg: 3, ramp: LILAC, alt: GOLD, hem: 1, layer: 'front', g: 0.22, drag: 0.88, hold: 14 },
    { at: 'sash', w: [3, 3, 3, 3, 3, 3], seg: 3, ramp: GOLD, fringe: 2, layer: 'front', g: 0.26, drag: 0.88, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 0.8); e.turn = 0; e.pz = 0; e.kb = 0; e.eclCd = 30; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { if (e.cd > 0) e.cd--; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.eclCd > 0) e.eclCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.eclCd && p.atk && adx < 88 && Math.abs(dy) < 50) { F.releaseToken(e); F.face(e); go(e, F, 'eclipse'); e.eclCd = 340; F.sfx('hiss'); return; }   // his blade is coming: she goes dark
      if (adx > 210) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }
      if (adx < 64 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.7)) rest(e, F); return; }   // too near: she gives ground, facing him
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -160 || dy > 60) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }   // another of the coven just cast: a breath
      const fall = e.turn % 3 === 2;
      if (fall ? F.claimToken(e, 1, 150, 'ranged') : F.engage(e, 'cast')) { go(e, F, fall ? 'starfall' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.8); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) {
        const [x, y] = muzzle(e, F, 6);
        if ((e.pat = (e.pat || 0) ^ 1)) { const a0 = Math.atan2(p.y - 30 - y, p.x - x); for (const d of [-0.35, 0, 0.35]) F.shoot(e, { x, y, vx: Math.cos(a0 + d) * 2.6, vy: Math.sin(a0 + d) * 2.6, r: 4, home: 0.035, parry: true, frames: STAR, dur: 3, life: 150, onEnd(h) { F.debris(h.x, h.y, 3, BITS); } }); F.sfx('cast'); }
        else { F.shoot(e, { x, y, r: 5, parry: true, frames: ORB, dur: 5, life: 200, think: orbRun, onEnd(h) { F.debris(h.x, h.y, 5, BITS); } }); F.sfx('glint'); }
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'starfall') {
      if (key && i === 2) {   // the mark: where he stands now
        const f = F.floorAt(p.x, p.y - 8, p.y + 160); e.mark = f === null ? null : [p.x, f];   // the Balance: always the three of them, always in this order: on him, on her side of him, and beyond him
        if (e.mark) { for (let k = 0; k < 3; k++) F.rune(e.mark[0] + [0, -66, 66][k] * e.face, e.mark[1], 62 + k * 22, { w: 18 }); F.telegraph(e, 'heavy', 22, { hold: false }); }
      }
      if (key && i === 6 && e.mark) { for (let k = 0; k < 3; k++) F.shoot(e, { x: e.mark[0] + [0, -66, 66][k] * e.face, y: e.mark[1] - 196 - k * 154, ty: e.mark[1], vy: 7, r: -999, ghost: true, frames: COMET, dur: 3, life: 120, think: cometRun }); F.sfx('shot'); }
      if (F.done(e)) { rest(e, F); begin(e, F, DONE); }
    } else if (s === 'eclipse') {
      e.untargetable = i >= 1 && i <= 6; e.harmless = e.untargetable;
      if (key && i === 6) { F.sfx('tell'); F.debris(e.x, e.y - 34, 6, BITS); }
      if (F.done(e)) { e.untargetable = false; e.harmless = false; rest(e, F, Math.max(e.cd, 44)); }   // the flare is spent: she is open
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); if (spent(e)) return true;
    if (e.state === 'eclipse' && F.frame(e) >= 1 && F.frame(e) <= 6) return false;
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', open = e.state === 'eclipse';
    if (open || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; e.untargetable = false; e.harmless = false; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.untargetable = false; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
