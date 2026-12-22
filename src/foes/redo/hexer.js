// The Hexer (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/hexer.mjs. He keeps what he was:
// a curse-layer on foot who holds his distance and writes sigils: one that creeps after him along the floor and sets,
// then two that shut off both ways out (stand fast between them); a column of hex-fire comes out of each. He adds:
//   bolt   he writes a line in the air with one finger (it runs out across the room as he writes: the tell), then the
//          bolt flies along it. The line is fixed from its first stroke: step off it or jump it, or cut the bolt down
//   ward   crowded, he strikes the floor with his staff and a ring of runes lights about his feet: every blow is
//          turned while they burn (about half a second), then they gutter and he is open, and cannot ward again soon.
//          Wait the light out, or bait it
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const PARCH = ['#2d1730', '#5b3850', '#926d6b', '#c6a483', '#eed8aa'], BLACK = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'];
const IRON = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88'], OXBLOOD = ['#1b0b20', '#2e142c', '#471b34', '#65263c', '#893a40'], HEXBITS = ['#164a1a', '#2a7026', '#52a43a', '#94d65a', '#d8fca0'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_hexer_s_${s}_${i}`), SIGIL = names('sigil', 4), PILLAR = names('pillar', 5), BOLT = names('bolt', 3);
const FREE = { idle: 1, walk: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, state !== 'idle' && state !== 'walk'); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
// the mark: a sigil under him (a tracking one creeps after him a while), then it sets, its rune lit, and the column
// comes out of it
function sigilRun(s, F) {
  if (s.track && s.t < 18) { const nx = s.x + F.clamp(F.p.x - s.x, -1.4, 1.4), f = F.floorAt(nx, s.y - 16, s.y + 16); if (f !== null) { s.x = nx; s.y = f; } }
  if (s.t === (s.track ? 18 : 14)) F.rune(s.x, s.y, s.track ? 22 : 26, { w: 14 });
  if (s.t === 40) { F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: PILLAR, dur: 4, draw: drawHold, life: 20, dmg: s.dmg, think: pillarRun }); F.sfx('cast'); s.dead = true; }
}
function pillarRun(s, F) { if (!s.hd && s.t > 2 && s.t < 14 && !F.p.dead && Math.abs(F.p.x - s.x) < 10 && F.p.y > s.y - 64 && F.p.y - 54 < s.y) { F.hurt(s.dmg, s.x); s.hd = true; } }
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
const drawSigil = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, SIGIL[s.t < (s.track ? 18 : 14) ? (s.t >> 2) & 1 : s.t > 30 ? 3 : 2], sx, sy, false, null);
function marks(e, F) {
  const p = F.p, two = (e.marks = (e.marks || 0) + 1) % 2 === 0;
  for (const d of two ? [-46, 46] : [0]) { const x = p.x + d, f = F.floorAt(x, p.y - 8, p.y + 160); if (f === null || F.wallAt(x, f, 4, 20)) continue; F.shoot(e, { x, y: f, r: -999, ghost: true, frames: SIGIL, dur: 6, life: 60, track: !two, draw: drawSigil, think: sigilRun }); }
  F.sfx('cast');
}
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -50]; return [e.x + e.face * q[0], e.y + q[1]]; };
export default {
  kind: 'hexer',
  stats: { bits: ['#181a3a', '#333967', '#c6a483', '#52a43a'] },
  cloth: [
    // the stole's two ends, the hanging sleeve of the hand that writes, the book of curses on its chain
    { at: 'stoleF', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: PARCH.map((c, i) => PARCH[Math.max(0, i - 1)]), layer: 'back', g: 0.24, drag: 0.88, hold: 16 },
    { at: 'stoleN', w: [3, 3, 3, 3, 3, 3, 3], seg: 3, ramp: PARCH, alt: BLACK, bands: 5, fringe: 2, layer: 'front', g: 0.26, drag: 0.88, hold: 16 },
    { at: 'sleeve', w: [4, 4, 3, 3, 2], seg: 3, ramp: BLACK, layer: 'front', g: 0.28, drag: 0.86, hold: 16 },
    { at: 'book', w: [1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 3, ramp: OXBLOOD }, layer: 'back', g: 0.32, drag: 0.9, hold: 16 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 1.05); e.turn = 0; e.pz = 0; e.kb = 0; e.wardCd = 40; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.wardCd > 0) e.wardCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e), near = adx < 66 && Math.abs(dy) < 50;
      if (near && !e.wardCd && (p.atk || adx < 46)) { F.releaseToken(e); F.face(e); go(e, F, 'ward'); e.wardCd = 330; e.turned = 0; return; }   // crowded: the ward
      if (adx > 200) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }   // too far: he comes on
      if (adx < 80 && e.wardCd > 60 && e.cd > 20) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (F.step(e, -e.face * 0.55)) rest(e, F); return; }   // too near and his ward spent: he gives ground, eyes on him
      if (s === 'walk') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }   // another of the coven just cast: a breath
      const bolt = (e.turn & 1) === 1 && Math.abs(dy) < 60 && adx > 50;
      if (bolt ? F.claimToken(e, 1, 150, 'ranged') : dy > -140 && dy < 60 && F.engage(e, 'cast')) { go(e, F, bolt ? 'bolt' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 1.05); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) { marks(e, F); F.spawnFx('dust', e.x + e.face * 17, e.y); }
      if (F.done(e)) rest(e, F);
    } else if (s === 'bolt') {
      if (i < 3) F.face(e);
      if (key && i === 3) {   // the first stroke: the line is fixed here
        const [x, y] = muzzle(e, F, 3), a = F.clamp(Math.atan2(p.y - 30 - y, Math.abs(p.x - x)), -0.5, 0.5); e.bv = [Math.cos(a) * e.face, Math.sin(a)]; e.b0 = [x, y];
        F.rune(x, y, 26, { to: [x + e.bv[0] * 230, y + e.bv[1] * 230] }); F.sfx('glint');
      }
      if (key && i === 7 && e.bv) {
        const [x, y] = e.b0; F.shoot(e, { x: x + e.bv[0] * 8, y: y + e.bv[1] * 8, vx: e.bv[0] * 6.4, vy: e.bv[1] * 6.4, r: 4, parry: true, frames: BOLT, dur: 2, life: 70, flip: e.bv[0] < 0, onEnd(h) { F.debris(h.x, h.y, 5, HEXBITS); } }); F.sfx('shot');
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'ward') {
      if (key && i === 1) { F.sfx('knock'); F.shake(1); F.spawnFx('dust', e.x + e.face * 14, e.y); }
      if (key && i === 2) F.sfx('tell');
      if (key && i === 7) F.sfx('hiss');
      if (F.done(e)) rest(e, F, Math.max(e.cd, 34));   // the runes are out: he is open
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    if (e.state === 'ward' && !(a && (a.quiet || a.pierce))) {
      const fr = F.frame(e);
      if (fr >= 2 && fr <= 6) { e.turned = 1; F.sfx('clang'); F.debris(e.x + Math.sign(F.p.x - e.x || 1) * 12, e.y - 28, 6, HEXBITS); return false; }   // turned on the ward
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
