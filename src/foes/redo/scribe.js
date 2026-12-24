// The Glyph Scribe, remade (painted by tools/art/foes/redo/casters/scribe.mjs). He keeps his distance and his old
// trade:
//   cast      the quill carried up and back like a dart, a sign gathering on its nib, held; the sign thrown at him,
//             slow enough to cut out of the air
// and two things of his own:
//   castWord  he writes three signs on the air before him, one after another, and holds them; then he strikes a line
//             under them and the word is gone: it hangs over the hero's head a moment (a rune under him) and comes
//             down as a block. Step out from under it
//   blot      his ward. Crowded or swung at, he draws the quill across himself and is only ink: a standing blot, a
//             puddle (no blow finds him); then strokes on the air a way off draw him again. While he is being written
//             back he is still ink; the moment he is whole he stands spent and dripping, open, and cannot blot again
//             for a while. Watch for the strokes and be there
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
const N = (n, k) => Array.from({ length: k }, (_, i) => 'rd_scribe_s_' + n + '_' + i);
const GLYPH = N('glyph', 4), WORD = N('word', 2);
const PARCH = ['#5b3850', '#926d6b', '#c6a483', '#eed8aa', '#fff7d2'], GLY = ['#2b236d', '#4b3ca2', '#755fcb', '#a896e2', '#dbdef6'], HOOD = ['#1c1635', '#381d3b', '#4d2f48', '#684754', '#89665f'];
const HIDE = ['#391a2e', '#532a34', '#713f39', '#915e3e', '#af8251'], INKB = ['#06040c', '#120a1c', '#20163a', '#342858', '#755fcb'], SPOT = ['#120a1c', '#20163a', '#4b3ca2', '#a896e2'];
const FREE = { idle: 1, walk: 1, drift: 1, flee: 1 }, SPEED = 0.6, NEAR = 60, FAR = 200;
const sgn = (v) => (v < 0 ? -1 : 1);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { F.releaseToken(e); F.anim(e, 'idle'); e.state = 'idle'; e.fi = -1; if (cd !== undefined) e.cd = cd; };
const dmgOf = (e, F, k = 1) => Math.max(1, Math.round(F.st(e).atk * k));
const level = (e, F, up, down) => { const dy = F.dy(e); return dy > -up && dy < down; };
const drawOne = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.one, sx, sy, false, null);

// ---- what he writes
function glyph(e, F, x, y) {
  const p = F.p, a = Math.atan2(p.y - 30 - y, p.x - x);
  F.shoot(e, { x: x + e.face * 4, y, vx: Math.cos(a) * 2.8, vy: Math.sin(a) * 2.8, r: 4, parry: true, one: GLYPH[(e.t >> 3) & 3], draw: drawOne, life: 140, glow: 10, onEnd: (s) => F.debris(s.x, s.y, 4, SPOT) }); F.sfx('tick');
}
// the word: it hangs over where he stood, then falls; broken on the floor it lies a moment
function wordRun(s, F) {
  const p = F.p;
  if (s.down) { if (s.t - s.down > 26) s.dead = true; return; }
  if (s.t < 26) return;
  s.vy = Math.min(7, (s.vy || 0) + 0.6);
  if (!s.hd && !p.dead && Math.abs(p.x - s.x) < 22 && s.y > p.y - 56 && s.y - 14 < p.y) { F.hurt(s.dmg, s.x); s.hd = true; }
  if (s.y + s.vy >= s.fy) { s.y = s.fy; s.vy = 0; s.down = s.t; s.one = WORD[1]; F.sfx('slam'); F.shake(3); F.spawnFx('dust', s.x - 12, s.fy); F.spawnFx('dust', s.x + 12, s.fy); F.debris(s.x, s.fy - 6, 6, SPOT); }
}
function word(e, F) {
  const p = F.p, tx = p.x, fy = F.floorAt(tx, p.y - 8, p.y + 120) ?? p.y; let h = 112; for (const q of [112, 92, 72]) { h = q; if (!F.solid(tx, fy - q)) break; }
  F.rune(tx, fy, 40, { w: 22 });
  F.shoot(e, { x: tx, y: fy - h, fy, r: -999, ghost: true, one: WORD[0], draw: drawOne, life: 140, dmg: dmgOf(e, F, 1.3), glow: 16, think: wordRun });
  F.sfx('cast');
}
// where he writes himself again: a way off from the hero, by choice on the side he was on
function rewrite(e, F) {
  const p = F.p, side = sgn(e.x - p.x) || 1, G = F.G;
  for (const d of [side * 124, -side * 124, side * 92, -side * 92]) {
    const x = p.x + d, f = F.floorAt(x, p.y - 40, p.y + 40);
    if (f !== null && x > 24 && x < (G.rw || 1e9) - 24 && !F.wallAt(x, f, 8, 40)) { e.x = x; e.y = f; break; }
  }
  F.face(e); F.sfx('tick'); F.debris(e.x, e.y - 20, 5, SPOT);
}
function onKey(e, F, i) {
  const an = F.an(e), q = an && an.pt && an.pt[i], x = q ? e.x + e.face * q[0] : e.x, y = q ? e.y + q[1] : e.y - 30;
  if (e.state === 'cast') { if (i === 3) F.telegraph(e, 'glint', 16, { hold: false }); else if (i === 6) glyph(e, F, x, y); }
  else if (e.state === 'castWord') { if (i === 2 || i === 3 || i === 4) F.sfx('tick'); if (i === 5) F.telegraph(e, 'heavy', 16, { hold: false }); else if (i === 7) word(e, F); }
  else if (e.state === 'blot') {
    if (i === 1) { F.sfx('hiss'); F.debris(e.x, e.y - 28, 8, SPOT); }
    else if (i === 2) { e.inked = true; e.box = [-9999, -9999, 0, 0]; e.harmless = true; }
    else if (i === 5) rewrite(e, F);
    else if (i === 7) { e.inked = false; e.box = null; e.harmless = false; }
  }
}
function blot(e, F) {
  if (!play(e, F, 'blot')) return false;
  e.bcd = 330; e.dg = 150; F.face(e); F.telegraph(e, 'glint', 6, { hold: false }); return true;
}

// ---- between spells
function free(e, F) {
  const p = F.p;
  if (!F.aware(e) || p.dead) { if (e.state !== 'idle') rest(e, F); return; }
  const dx = F.dx(e), adx = Math.abs(dx);
  const swung = p.atk && adx < 84 && Math.abs(F.dy(e)) < 44;
  if (!e.bcd && (swung || adx < NEAR - 16) && Math.abs(F.dy(e)) < 44) { F.face(e); if (blot(e, F)) return; }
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
    if (!level(e, F, 90, 60)) { e.cd = 20; return; }
    const mv = !e.wcd && p.onGround !== false ? 'castWord' : 'cast';
    if (play(e, F, mv)) { G.covenAt = now; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.85); if (mv === 'castWord') e.wcd = 290; }
    return;
  }
  if (e.drCd > 0) { e.drCd--; return; }
  if (e.cd < 24) return;
  const mid = (NEAR + FAR) / 2, s = sgn(dx);
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; F.anim(e, 'walk'); e.state = 'drift'; e.drT = F.irnd(24, 40);
}
const shown = (e) => !e.inked;

import { winded } from '../_beats.js';
export default winded({
  kind: 'scribe',
  stats: { fluid: 'void', bits: ['#593a41', '#9e815c', '#eed8aa', '#755fcb'] },
  cloth: [
    // the scroll unrolled from his satchel, lines of his hand across it; the hood's tail; the ink-horn on its cord
    { at: 'scroll', w: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5], seg: 3, ramp: PARCH, alt: GLY, device: [[5, 1, 3], [5, 2, 3], [11, 3, 3], [12, 2, 4], [18, 1, 3], [19, 1, 3], [25, 2, 4], [25, 3, 3]], layer: 'back', g: 0.2, drag: 0.88, behind: -6, hold: 12, when: shown },
    { at: 'hood', w: [3, 3, 3, 2, 2, 2, 1], seg: 3, ramp: HOOD, layer: 'back', g: 0.2, drag: 0.88, behind: -2, hold: 12, when: shown },
    { at: 'horn', w: [1, 1, 1, 1, 1], seg: 2, ramp: HIDE, bob: { r: 2, ramp: INKB }, layer: 'front', g: 0.3, drag: 0.9, hold: 12, when: shown },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = F.irnd(24, 90); e.kb = 0; e.pz = 0; e.bcd = 0; e.wcd = 80; e.dg = 0; e.drCd = 0; e.inked = false; e.fi = -1; },
  think(e, F) {
    const an = F.an(e); if (!an) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.dg > 0) e.dg--; if (e.bcd > 0) e.bcd--; if (e.wcd > 0) e.wcd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; onKey(e, F, i); }
    const s = e.state;
    if (FREE[s]) { free(e, F); return; }
    if (F.done(e)) { if (s === 'blot') { e.inked = false; e.box = null; e.harmless = false; } rest(e, F, s === 'blot' ? Math.max(e.cd, 24) : s === 'hurt' ? Math.max(e.cd, 14) : undefined); }
  },
  hit(e, dmg, a, F) {
    const p = F.p;
    if (e.state === 'blot') { const i = F.frame(e); if (i >= 1 && i <= 6) return false; return true; }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) {
      e.pz = 0; F.releaseToken(e); e.tg = null; F.anim(e, 'hurt', true); e.state = 'hurt'; e.fi = -1; e.kb = sgn(e.x - p.x) * 2; e.cd = Math.max(e.cd, 14);
    }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.harmless = false; e.inked = false; e.vx = 0; F.anim(e, 'death', true); e.state = 'death'; e.fi = -1; return true; },
  dieThink(e, F) {
    const i = F.frame(e); if (i !== e.fi) { e.fi = i; if (i === 1) F.debris(e.x + e.face * 10, e.y - 30, 6, SPOT); else if (i === 5) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } else if (i === 6) F.sfx('knock'); }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
}, { castWord: 1 });
