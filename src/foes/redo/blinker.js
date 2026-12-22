// The Blinker (the magi of Phobos): the sly dandy of the old atlas, small and quick, a violet cap with one great plume,
// rose sleeves, a chequered coat hemmed with gold and a short rose cape (painted by tools/art/foes/redo/magi/blinker.mjs
// and _dandy.mjs, plume and cape and all). He keeps what he was: the teleporting pest: he scuttles in with a dagger, and
// sweeps the cape round himself and is gone from inside it, to open behind him and stab. He is
// away between places, and waits in the pocket of a way in (his first blink waits until he is well past it). He adds:
//   blink-strike  every other blink: the dagger tossed and caught point-down, a deep crouch (held): then he folds,
//                 opens behind him, stabs, and folds away again to the far side of the street. Turn as the cape opens
//                 (his cap comes last) and strike him in it, or step out from in front of the stab
//   decoy         struck, he blinks at once and leaves an afterimage standing where he was: it pops when it is cut
//                 (or by itself), and stings whoever is beside it. The blow still lands; he cannot do it again soon
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const VIOLET = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'], ROSE = ['#3a0e4a', '#7a2a8a', '#c25ac4', '#f0a6ee', '#fff0fc'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'];
const BITS = ['#44236e', '#885aa6', '#b4b4f8', '#ecf0ff'];
const POP = [0, 1, 2].map((i) => 'rd_blinker_s_pop_' + i);
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state, clip = state) { e.state = state; F.anim(e, clip, !FREE[state]); e.fi = -1; e.hd = false; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
// the way in he stood in as this one was stood in its place: a doorway's foot, or a hatch's mouth (src/foes/magi.js)
function wayIn(F) {
  const G = F.G, p = F.p, r = G.room; if (!p || !r) return null; const T = F.TILE;
  for (const d of r.doors || []) { const x = d.x + d.w / 2, y = d.y + d.h; if (Math.abs(p.x - x) < 72 && Math.abs(p.y - y) < 48) return { x, y, door: true }; }
  for (const l of r.links || []) { if (l.dir !== 'N' && l.dir !== 'S') continue; const x = (l.i * 40 + l.hx + 3) * T, y = l.dir === 'N' ? 0 : G.rh; if (Math.abs(p.x - x) < 72 && Math.abs(p.y - y) < 64) return { x, y, door: false }; }
  return null;
}
const pocketed = (e, F) => { const w = e.inBy; if (!w) return false; const p = F.p, out = Math.abs(p.x - w.x) >= 190 || Math.abs(p.y - w.y) >= (w.door ? 90 : 26 * F.TILE); if (out) e.inBy = null; return !out; };

// a place to open at: `d` px to the side `side` of him, on floor, out of walls; null if there is none
function spot(F, side, d) { const p = F.p, x = p.x + side * d, f = F.floorAt(x, p.y - 40, p.y + 60); return f !== null && x > 16 && x < F.G.rw - 16 && !F.wallAt(x, f, 6, 40) ? [x, f] : null; }
function foldTo(e, F, to, then) { e.to = to; e.then = then; go(e, F, 'out'); e.harmless = true; F.sfx('cast'); }
// the afterimage he leaves: it stands a moment, and pops when it is cut or its time is up
function decoyRun(s, F) {
  const p = F.p, ab = F.atkBox && F.atkBox(), cut = ab && s.t > 6 && F.overlap(ab, [s.x - 7, s.y - 44, 14, 44]);
  if (!cut && s.t < 46) return;
  if (!p.dead && Math.abs(p.x - s.x) < 24 && Math.abs(p.y - s.y) < 40) F.hurt(s.dmg, s.x);
  F.shoot(s.from, { x: s.x, y: s.y - 24, r: -999, ghost: true, frames: POP, dur: 3, draw: drawHold, life: 9, dmg: 0 }); F.debris(s.x, s.y - 24, 7, BITS); F.sfx('tick'); s.dead = true;
}
const drawDecoy = (ctx, s, sx, sy, F) => { if (s.t > 30 && (s.t & 2)) return; F.drawFrame(ctx, s, 'rd_blinker_decoy_0', sx, sy, s.flip, null); };
export default {
  kind: 'blinker',
  stats: { fluid: 'blood', bits: ['#28184d', '#66368d', '#a8841e', '#ffc23c'] },
  cloth: [
    // only the loose ends live: his sash's end behind the belt, a ribbon off the cape's pin, the tie of his hair, and the
    // gold tassel of his purse before him (the plume and the cape are painted into his keys)
    { at: 'tailF', w: [2, 2, 2, 2, 1], seg: 2, ramp: VIOLET, layer: 'back', g: 0.26, drag: 0.86, behind: -2, hold: 12, when: (e) => !e.hidden },
    { at: 'tailN', w: [2, 2, 1, 1], seg: 2, ramp: ROSE, layer: 'back', g: 0.24, drag: 0.86, behind: -3, hold: 12, when: (e) => !e.hidden },
    { at: 'hood', w: [2, 2, 1, 1], seg: 2, ramp: ROSE, layer: 'back', g: 0.18, drag: 0.88, behind: -2, hold: 12, when: (e) => !e.hidden },
    { at: 'charms', w: [1, 1, 1], seg: 2, ramp: GOLD, bob: { r: 1, ramp: GOLD }, layer: 'front', g: 0.3, drag: 0.9, hold: 12, when: (e) => !e.hidden },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(30, 70); e.cd2 = 0; e.blinks = 0; e.pz = 0; e.kb = 0; e.decoyCd = 0; e.inBy = wayIn(F); e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.decoyCd > 0) e.decoyCd--;
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), r = 30;
      if (e.cd <= 0 && adx < r + 2 && dy > -30 && dy < 24) { F.face(e); if (F.engage(e, 'attack')) { go(e, F, 'attack'); e.cd = F.irnd(40, 70); } return; }
      if (e.cd2 <= 0 && !pocketed(e, F) && (adx > 50 || Math.random() < 0.02)) {
        e.cd2 = F.irnd(150, 220); e.strike = (e.blinks++ & 1) === 1;
        if (e.strike) { F.face(e); go(e, F, 'feint'); F.telegraph(e, 'glint', 14, { hold: false }); } else foldTo(e, F, spot(F, -p.face, 34), 'stab');
        return;
      }
      if (adx > r - 2) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 1.1)) rest(e, F); } else if (s !== 'idle') go(e, F, 'idle');
    } else if (s === 'feint') { if (F.done(e)) foldTo(e, F, spot(F, -p.face, 34), 'stab'); }
    else if (s === 'out') { e.hidden = i >= 1; if (F.done(e)) { if (e.to) { e.x = e.to[0]; e.y = e.to[1]; } e.state = 'away'; e.awayT = 14; e.untargetable = true; } }
    else if (s === 'away') { if (--e.awayT > 0) return; F.face(e); go(e, F, 'in'); e.untargetable = false; F.sfx('cast'); F.debris(e.x, e.y - 24, 3, BITS); }
    else if (s === 'in') {   // he opens out of the cape, cap last: he can be struck in it
      e.hidden = i < 5;
      if (F.done(e)) { e.hidden = false; e.harmless = false; F.face(e); if (e.then === 'stab' && Math.abs(F.dx(e)) < 60) { go(e, F, 'attack'); e.cd = F.irnd(50, 80); } else { e.strike = false; rest(e, F, Math.max(e.cd, 30)); } }
    } else if (s === 'attack') {
      if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i])) e.hd = true;
      if (key && i === 4) { F.sfx('swing'); F.step(e, e.face * 6); }
      if (F.done(e)) { if (e.strike) { e.strike = false; const sd = p.x < e.x ? 1 : -1; foldTo(e, F, spot(F, sd, 130) || spot(F, -sd, 130), 'rest'); } else rest(e, F); }   // the blink-strike: and gone again
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.state === 'away' || e.state === 'out') return false;   // not there
    if (e.hp - dmg <= 0) return true;
    const p = F.p;
    if (!e.decoyCd && !(a && a.quiet)) {   // the blow lands, and he is gone from under it: what stands there is not him
      e.decoyCd = 220; F.releaseToken(e); e.tg = null; e.strike = false;
      F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, life: 60, flip: e.face < 0, dmg: Math.max(1, Math.round(F.st(e).atk * 0.5)), draw: drawDecoy, think: decoyRun });
      const sd = p.x < e.x ? 1 : -1, to = spot(F, sd, 120) || spot(F, -sd, 120); if (to) { e.x = to[0]; e.y = to[1]; }
      e.then = 'rest'; e.state = 'away'; e.awayT = 20; e.hidden = true; e.harmless = true; e.untargetable = true; e.cd2 = Math.max(e.cd2, 90); F.sfx('cast'); return true;
    }
    go(e, F, 'hurt'); e.hidden = false; e.harmless = false; e.kb = Math.sign(e.x - p.x || 1) * 1.8; e.cd = Math.max(e.cd, 14);   // (poise 0: every blow staggers him)
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.hidden = false; e.untargetable = false; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { if (e.state !== 'away') F.drawAnim(ctx, e, sx, sy); },
};
