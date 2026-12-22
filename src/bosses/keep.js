// The Three Heralds and the Black Seneschal, boss of the Castle Keep. Art: tools/art/bosses/keep.mjs. One entity:
// first the three heralds (each its own life, a sixth of the whole; the body that takes Straker's blows is whichever
// herald stands nearest him), then the one they announce.
//   the Heralds    gules blows the Carnyx, the beast-headed horn: three rings of sound roll along the hall at his chest (jump
//                  them). To a man at his feet he swings it like a club, up over his shoulder and down (step back).
//                  vert lowers his banner-lance, stamps, and charges the length of the hall (leap him, or be up high). For a
//                  man in the air he sinks behind the lance, its point up, and thrusts at the sky (stay down, and cut him).
//                  sable walks up, draws his halberd back low, and sweeps it low (jump it); or heaves it up over his head and
//                  brings it down before him, and it sticks (step out from under it, then in).
//                  Only one of them strikes at a time; the others keep their places and call him on.
// When the last herald falls, the Black Seneschal comes down out of the dark at the back of the hall (half the
// whole life is his):
//   the Rod        he raises the rod of office over his head (its bell kindles) and brings it down: the flags crack
//                  and a shock runs both ways along them (jump it).
//   the Step       he goes to shade and comes back behind Straker, the rod drawn back, and sweeps it low (jump it).
//   the Edict      his hand lifts and the glyphs of the castle's law burn round it; one by one they fly at Straker
//                  (his blade knocks them out of the air).
//   the Ward       he sinks behind the rod and the glyphs turn before him: whoever strikes them is answered, the bell thrust
//                  into his face (leave him be: it lapses, and he is open).
//   the Summons    he spreads his arms and a herald gets up out of the flags again, a shade, for one stroke: the horn's rings,
//                  the charge or the low sweep, from the far side of Straker. At half his life, two of them, one on the other.
// At half his own life the bell rings on its own: he strikes the flags with it and the toll rolls out both ways in
// violet hands, twice; he is quicker, and after the Step he sweeps twice. When he falls the keep door opens.
const TT = 16, ZB = { x: 0, y: 0, face: 1 };
const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);
import { lean } from './openings.js';
const WHO = ['red', 'vert', 'sable'];
const ANIM = {}; for (const w of WHO) for (const a of ['idle', 'walk', 'tell', 'blast', 'charge', 'sweep', 'hurt', 'fall', 'up', 'swing', 'low', 'lift', 'high', 'cleave']) ANIM[w + a] = w + '_' + a;
const WARD = 22;   // ticks before the ring of glyphs is shut, and answers
const GLYPH = [0, 1, 2, 3].map((k) => [`glyph${k}_0`, `glyph${k}_1`]), BLAST = [0, 1, 2].map((k) => [`blast${k}_0`, `blast${k}_1`]);
const SEN = ['The Black Seneschal'], TELL = { swing: 'up', lift: 'low', cleave: 'high' };

// the hall: a dais in the middle, galleries up both sides, higher ones toward the middle where the roof allows
export function layout(W, F0) {
  const m = W >> 1, a = Math.round(W * 0.12), b = Math.round(W * 0.28), o = { dais: [m - 6, m + 5], gal: [[a, b, F0 - 6], [W - 1 - b, W - 1 - a, F0 - 6], [m - 15, m - 9, F0 - 10], [m + 8, m + 14, F0 - 10]] };
  if (F0 - 14 >= 6) o.gal.push([m - 3, m + 2, F0 - 14]);
  return o;
}

export default lean({
  area: 'keep', id: 'keep', name: 'The Three Heralds',
  hp: 400, atk: 8, def: 3, xp: 480, gold: [320, 520], w: 14, h: 88, fly: true, armour: true, touch: 0,
  weak: ['holy'], resist: ['stab'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W, L = layout(W, F0), [d0, d1] = L.dais;
    A.solid(d0, F0 - 1, d1, F0 - 1); A.solid(d0 + 1, F0 - 2, d1 - 1, F0 - 2);
    for (const [x0, x1, y] of L.gal) A.plat(x0, x1, y);
    A.feat('feat0', d0 + 2, F0 - 2); A.feat('feat0', d1 - 2, F0 - 2); A.feat('feat1', d0 - 4, F0); A.feat('feat1', d1 + 4, F0);
    A.feat('feat2', Math.round(W * 0.2), F0 - 8); A.feat('feat2', W - 1 - Math.round(W * 0.2), F0 - 8); A.feat('feat3', Math.round(W * 0.36), F0); A.feat('feat3', W - 1 - Math.round(W * 0.36), F0);
    A.feat('feat4', 8, F0); A.feat('feat5', W - 10, F0);
    A.feat('hang0', Math.round(W * 0.3), 2); A.feat('hang0', W - 1 - Math.round(W * 0.3), 2); A.feat('hang1', W >> 1, 2);
  },

  init(e, F) {
    e.fl = e.y; e.ph = 0; e.st = 'wait'; e.tm = 0; e.fx = []; e.waves = []; e.gh = []; e.face = -1;
    const each = Math.round(e.hpMax / 6), mx = e.x, top = groundAt(F, mx, e.fl - 60) ?? e.fl;
    e.hz = WHO.map((who, i) => ({ who, x: mx + (i - 1) * 120, y: i === 1 ? top : e.fl, hp: each, face: -1, anim: ANIM[who + 'idle'], at: 0, st: 'idle', tm: 0, flash: 0 }));
    e.hz[1].x = mx; e.tgt = e.hz[1]; e.turn = 0; F.anim(e, 'red_idle');
  },

  hit(e, dmg, a, F) {
    if (e.ph === 0) { const h = e.tgt; if (!h || h.fall) return false; const applied = Math.min(dmg, h.hp); h.hp -= dmg; e.hp += dmg - applied; h.flash = 6; if (h.hp <= 0) { F.scatter(e, [h.x-14,h.y-68,28,68]); h.fall = true; h.anim = ANIM[h.who + 'fall']; h.at = 0; F.sfx('groan'); F.shake(5); } else if (h.st === 'idle' || h.st === 'walk') { h.anim = ANIM[h.who + 'hurt']; h.at = 0; h.st = 'hurt'; h.tm = 0; } return; }
    if (e.st === 'enter' || e.st === 'step' && e.tm < 40 || e.st === 'bell' && e.tm < 30) return false;
    if (e.st === 'ward' && e.tm > WARD && !e.wardHit && Math.sign(F.dx(e)) === e.face) { if (a && a.cls !== 'throw' && a.cls !== 'shoot' && !a.projectile && !a.fam && !a.quiet) e.wardHit = e.tm; F.sfx('clang'); F.shake(3); return false; }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const tm = ++e.tm; tickFx(e, F);
    if (e.ph === 0) { heralds(e, F, tm); return; }
    seneschal(e, F, tm);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, t = F.G.tick || e.t;
    if (e.ph === 0 || e.st === 'enter') {   // each herald under his own clock (the entity's own, borrowed for the draw)
      const at = e.at, face = e.face;
      for (const h of e.hz) { if (h.gone) continue; e.at = h.at; e.face = h.face; F.drawAnim(ctx, e, h.x - cx, h.y - cy, h.anim, h.flash === 6 ? 'hit1' : null); }
      e.at = at; e.face = face;
    }
    if (e.ph > 0 && !e.hide && !(e.st === 'enter' && e.tm < 20)) { if (e.heap) F.drawFrame(ctx, e, 'sen_heap', sx, sy, e.face < 0, null); else F.drawAnim(ctx, e, sx, sy); }
    if (e.gh.length) {   // the shades: they flicker in, and out again when they have struck
      const at = e.at, face = e.face; for (const g of e.gh) { if ((g.t < 14 || g.end && g.t > g.end - 14) && g.t & 2) continue; e.at = g.at; e.face = g.face; F.drawAnim(ctx, e, g.x - cx, g.y - cy, `g${g.who}_${g.on ? 'strike' : 'tell'}`, null); } e.at = at; e.face = face; }
    if (e.st === 'ward') for (let i = 0; i < 6; i++) { if (e.tm < 2 + i * 3) break; const live = e.tm > WARD, a = e.tm * (e.wardHit ? 0.2 : 0.05) + i * Math.PI / 3; F.drawFrame(ctx, e, GLYPH[i & 3][live ? 1 : (e.tm >> 2) & 1], e.x + e.face * 56 + Math.cos(a) * 17 - cx, e.y - 66 + Math.sin(a) * 58 - cy, false, live && e.tm < WARD + 4 ? 'hit1' : null); }   // (they kindle one by one, and flash as the ring is shut)
    for (const w of e.waves) F.drawFrame(ctx, e, (w.dark ? 'vwave' : 'wave') + ((w.t >> 2) & 1), w.x - cx, w.y - cy, w.dir < 0, null);
    for (const f of e.fx) {
      if (f.k === 'ring') F.drawFrame(ctx, e, `ring${Math.min(2, f.t >> 3)}_${(f.t >> 2) & 1}`, f.x - cx, f.y - cy, false, null);
      else if (f.k === 'shade') F.drawFrame(ctx, e, `shade${f.r}_${(f.t >> 3) & 1}`, f.x - cx, f.y - cy, false, null);
      else if (f.k === 'glyph') F.drawFrame(ctx, e, GLYPH[f.g][(t >> 3) & 1], f.x - cx, f.y - cy, false, null);
      else { ctx.fillStyle = f.t & 4 ? '#f7d868' : '#a8721c'; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
    }
  },

  die(e, F) {
    killShots(e, F); e.waves.length = 0; e.gh = []; e.fx = e.fx.filter((f) => f.k !== 'glyph');
    e.st = 'dying'; e.tm = 0; e.harmless = true; F.anim(e, 'sen_die', true); F.shake(10); F.sfx('door');
    return true;
  },
  // the armour gives way piece by piece, the dark that wore it goes up out of the collar, the bell rings once more
  dieThink(e, F) {
    const tm = ++e.tm; tickFx(e, F);
    if (tm < 90 && tm % 4 === 0) shade(e, F, e.x + F.rnd(-14, 14), e.y - F.rnd(90, 150), F.irnd(0, 1), -F.rnd(0.4, 1.2));
    if (tm === 32) { F.sfx('thud'); F.shake(8); }
    if (tm === 70) { e.heap = true; F.shake(14); F.freeze(5); F.sfx('thud'); F.sfx('candle'); F.debris(e.x, e.y - 10, 14, ['#08060e', '#2e2638', '#5e5266', '#d9a633']); ring(e, F, e.x + e.face * 100, e.y - 6); }
    if (tm === 100) { F.sfx('candle'); ring(e, F, e.x + e.face * 100, e.y - 6); }
    if (tm > 190) F.gone(e);
  },
}, { atk: (e) => e.ph === 0 ? !!e.tgt && e.tgt.st !== 'idle' && e.tgt.st !== 'walk' && e.tgt.st !== 'hurt' : e.st === 'slam' || e.st === 'step' || e.st === 'edict' || e.st === 'toll' || e.st === 'bell' || e.st === 'enter' || e.st === 'ward' && !e.wardBack || e.st === 'shove' || e.st === 'call', hug: 0.1, hugN: 130, dmg: 0.13, open: 140 });

// ---------------------------------------------------------------- shared
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
function spark(e, x, y, vx, vy, life) { e.fx.push({ k: 'spark', x, y, vx, vy, t: 0, life }); }
function shade(e, F, x, y, r, vy) { e.fx.push({ k: 'shade', r, x, y, vx: F.rnd(-0.3, 0.3), vy, t: 0, life: 40 }); }
function ring(e, F, x, y) { e.fx.push({ k: 'ring', x, y, vx: 0, vy: 0, t: 0, life: 26 }); }
function tickFx(e, F) {
  const st = F.st(e); for (const g of e.gh) ghost(e, F, g, st.atk); e.gh = e.gh.filter((g) => !g.end || g.t < g.end);
  for (const f of e.fx) { f.t++; f.x += f.vx; f.y += f.vy; } e.fx = e.fx.filter((f) => f.t < f.life);
  for (const w of e.waves) { w.t++; w.x += w.dir * (w.v || 3.4); const g = F.floorAt(w.x + w.dir * 10, w.y - 8, w.y + 8, false);
    if (g === null || Math.abs(g - w.y) > 2 || w.t > 110) w.dead = true; else zap(F, w.x - 10, w.y - (w.dark ? 22 : 18), 20, w.dark ? 22 : 18, st.atk, w.x - w.dir * 20); }
  e.waves = e.waves.filter((w) => !w.dead);
}
// one stroke of a dead herald, called up: his tell, the blow, and gone
function ghost(e, F, g, atk) {
  const t = ++g.t, L = 40; g.at++;
  if (t % 5 === 0) shade(e, F, g.x + F.rnd(-14, 14), g.y - F.rnd(4, 40), 0, -0.6);
  if (t === L) { g.on = true; g.at = 0; F.sfx(g.who === 'red' ? 'rise' : g.who === 'vert' ? 'dash' : 'swingHeavy'); g.cx = F.p.x + g.face * 150; }
  if (t < L || g.end) return; const k = t - L;
  if (g.who === 'red') { if (k % 16 === 0 && k < 32) F.shoot(e, { x: g.x + g.face * 66, y: g.y - 32, vx: g.face * 3.2, vy: 0, r: 13, dmg: atk, life: 130, ghost: true, frames: BLAST[k / 16], dur: 4, flip: g.face < 0 }); if (k > 44) g.end = t + 14; }
  else if (g.who === 'vert') { const nx = g.x + g.face * 4.8, y = groundAt(F, nx, g.y - 30); if (y === null || Math.abs(y - g.y) > 4 || nx < 70 || nx > F.G.rw - 70 || (g.face > 0 ? nx > g.cx : nx < g.cx) || k > 110) g.end = t + 14; else { g.x = nx; zap(F, g.x + (g.face > 0 ? 6 : -94), g.y - 46, 88, 34, atk, g.x); } }
  else { if (k > 2 && k < 12) zap(F, g.x + (g.face > 0 ? 6 : -118), g.y - 38, 112, 36, atk, g.x); if (k > 18) g.end = t + 14; }
}
function summon(e, F, side = 1) {
  const p = F.p, who = WHO[e.called = ((e.called ?? F.irnd(0, 2)) + 1) % 3], D = { red: 190, vert: 210, sable: 78 }[who], s = (Math.sign(p.x - e.x) || 1) * side; let x = p.x + s * D; if (x < 80 || x > F.G.rw - 80) x = F.clamp(p.x - s * D, 80, F.G.rw - 80);
  { const w = Math.sign(x - p.x) || s, shut = (q) => Math.abs(q - e.x) < 54 || e.gh.some((g) => !g.end && Math.abs(q - g.x) < 60); for (let i = 0; i < 6 && shut(x); i++) { const q = x + w * 24; if (q < 80 || q > F.G.rw - 80) break; x = q; } }   // (never in another shade, nor in his robes: further off, on the side it rises)
  const y = groundAt(F, x, p.y - 40); if (y === null) return; e.gh.push({ who, x, y, face: Math.sign(p.x - x) || -s, t: 0, at: 0 }); F.rune(x, y, 40, { w: 34 }); F.sfx('cast'); for (let i = 0; i < 8; i++) shade(e, F, x + F.rnd(-18, 18), y - F.rnd(0, 80), F.irnd(0, 1), -0.5);
}
const mark = (e, F, n, d) => { const an = F.an(e), i = F.frame(e), h = an && an.pt && an.pt[n] ? an.pt[n][i] : d; return [e.x + e.face * h[0], e.y + h[1]]; };
const rodTip = (e, F) => { const an = F.an(e), i = F.frame(e), h = an && an.pt && an.pt.tip ? an.pt.tip[i] : [40, -80]; return [e.x + e.face * h[0], e.y + h[1]]; };

// ---------------------------------------------------------------- the heralds
function heralds(e, F, tm) {
  const p = F.p, st = F.st(e), live = e.hz.filter((h) => !h.fall);
  const quick = 1 + (3 - live.length) * 0.12;
  for (const h of e.hz) { h.at += h.st === 'walk' ? quick : 1; if (h.flash > 0) h.flash--; }   // (his stride at the pace he goes)
  // the nearest herald on his feet is the one his blows find
  let best = null, bd = 1e9; for (const h of live) { const d = Math.abs(h.x - p.x) + Math.abs(h.y - 40 - p.y) * 0.5; if (d < bd) { bd = d; best = h; } }
  if (best) e.tgt = best;
  if (e.st === 'wait') { e.st = 'intro'; e.tm = 0; e.harmless = true; F.sfx('door'); for (const h of e.hz) { h.anim = ANIM[h.who + 'tell']; h.at = 0; h.face = Math.sign(p.x - h.x) || -1; } }
  if (e.st === 'intro') { if (tm === 20 || tm === 44) { F.sfx('rise'); F.shake(3); } if (tm > 70) { e.st = 'fight'; e.harmless = false; for (const h of e.hz) { h.anim = ANIM[h.who + 'idle']; h.at = 0; } e.cd = 40; } }
  // the fallen: they go down and fade
  for (const h of e.hz) if (h.fall && !h.gone) { h.ft = (h.ft || 0) + 1; if (h.ft === 1) for (let i = 0; i < 4; i++) shade(e, F, h.x + F.rnd(-8, 8), h.y - F.rnd(20, 70), 0, -0.6); if (h.ft > 48) h.gone = true; }
  if (!live.length) {   // the last is down: the hall goes quiet, and he comes
    if (!e.endT) { e.endT = tm; killShots(e, F); e.harmless = true; }
    if (tm - e.endT > 60) { e.ph = 1; e.st = 'enter'; e.tm = 0; e.hp = Math.round(e.hpMax / 2); e.name = SEN[0]; e.x = F.clamp(p.x + (p.x < F.G.rw / 2 ? 1 : -1) * 170, 90, F.G.rw - 90); e.y = groundAt(F, e.x, e.fl - 60) ?? e.fl; F.face(e); F.anim(e, 'sen_fade'); }
    if (e.tgt) { e.x = e.tgt.x; e.y = e.tgt.y; } e.box = [e.x - 1, e.y - 2, 2, 2];
    return;
  }
  if (e.st !== 'fight') { e.x = e.tgt.x; e.y = e.tgt.y; e.box = [e.x - 12, e.y - 88, 24, 88]; return; }
  // one at a time: whoever's turn it is acts; the rest hold their ground, facing him
  let act = live.find((h) => h.st !== 'idle' && h.st !== 'walk' && h.st !== 'hurt');
  if (!act && !(e.counterArt&&!e.counterArt.cancelled&&e.counterArt.age<e.counterArt.lead+30) && --e.cd <= 0) { const order = live.slice().sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x)); act = order[e.turn++ % order.length]; act.st = 'tell'; act.tm = 0; act.mv = move(act, p); act.anim = ANIM[act.who + (TELL[act.mv] || 'tell')]; act.at = 0; act.face = Math.sign(p.x - act.x) || act.face; F.sfx(act.who === 'red' ? 'rise' : 'swing'); }
  for (const h of live) {
    h.tm++;
    if (h.st === 'hurt') { if (h.tm > 10) { h.st = 'idle'; h.anim = ANIM[h.who + 'idle']; } continue; }
    if (h.st === 'idle' || h.st === 'walk') {   // keep a little apart from him and from each other
      h.face = Math.sign(p.x - h.x) || h.face; const want = h.who === 'sable' ? 70 : h.who === 'red' ? 110 : 130, d = Math.abs(p.x - h.x);
      let mv = d > want + 30 ? h.face : d < want - 30 && h.who !== 'sable' ? -h.face : 0;
      for (const o of live) if (o !== h && Math.abs(o.x - h.x) < 40) mv = Math.sign(h.x - o.x) || 1;
      const nx = h.x + mv * 0.9 * quick, g = groundAt(F, nx, h.y - 30);
      if (mv && g !== null && Math.abs(g - h.y) < 40 && nx > 70 && nx < F.G.rw - 70 && !F.wallAt(nx, g, 10, 60)) { h.x = nx; h.y = g; if (h.st !== 'walk') { h.st = 'walk'; h.anim = ANIM[h.who + 'walk']; } }
      else if (h.st !== 'idle') { h.st = 'idle'; h.anim = ANIM[h.who + 'idle']; }
      continue;
    }
    herald(e, F, h, st, quick);
  }
  e.x = e.tgt.x; e.y = e.tgt.y; e.box = [e.x - 12, e.y - 88, 24, 88];
}
// which of his two blows: the horn swung at a man at his feet; the lance put up at one in the air, or over him; the halberd by turns
function move(h, p) {
  const d = Math.abs(p.x - h.x), up = !p.onGround || p.y < h.y - 40; h.n = (h.n || 0) + 1;
  if (h.who === 'red') return d < 92 && !up ? 'swing' : 'blast';
  if (h.who === 'vert') return d < 120 && (up || h.n % 3 === 0) ? 'lift' : 'charge';
  return h.n % 2 ? 'sweep' : 'cleave';
}
function settle(e, h) { h.st = 'idle'; h.anim = ANIM[h.who + 'idle']; h.at = 0; e.cd = 150; }
function herald(e, F, h, st, quick) {
  const p = F.p, tell = Math.round(40 / quick);
  if (h.mv === 'swing') {   // the horn, up over his shoulder and down
    if (h.tm === tell) { h.anim = ANIM.redswing; h.at = 0; F.sfx('swingHeavy'); }
    if (h.tm === tell + 4) { F.sfx('thud'); F.shake(5); F.debris(h.x + h.face * 84, h.y - 3, 7, ['#24223f', '#4c4f76', '#d9a633']); }
    if (h.tm > tell && h.tm < tell + 8) zap(F, h.x + (h.face > 0 ? 0 : -98), h.y - 96, 98, 96, st.atk, h.x);
    if (h.tm > tell + 30) settle(e, h);
  } else if (h.mv === 'lift') {   // the lance put up at the sky: it goes over a man on his feet
    if (h.tm === tell) { h.anim = ANIM.vertlift; h.at = 0; F.sfx('swing'); }
    if (h.tm > tell && h.tm < tell + 12) zap(F, h.x + (h.face > 0 ? 6 : -92), h.y - 156, 86, 96, st.atk, h.x);
    if (h.tm > tell + 26) settle(e, h);
  } else if (h.mv === 'cleave') {   // the halberd from over his head: it bites the flags and stays there
    if (h.tm < tell - 12 && Math.abs(p.x - h.x) > 80) { const nx = h.x + h.face * 1.1, g = groundAt(F, nx, h.y - 30); if (g !== null && Math.abs(g - h.y) < 4) h.x = nx; }
    if (h.tm === tell) { h.anim = ANIM.sablecleave; h.at = 0; F.sfx('swingHeavy'); }
    if (h.tm === tell + 4) { F.sfx('slam'); F.shake(8); F.debris(h.x + h.face * 104, h.y - 3, 9, ['#24223f', '#4c4f76', '#93a3b8']); F.spawnFx('dust', h.x + h.face * 100, h.y); }
    if (h.tm > tell + 1 && h.tm < tell + 8) zap(F, h.x + (h.face > 0 ? 14 : -122), h.y - 130, 108, 130, st.atk, h.x);
    if (h.tm > tell + 36) settle(e, h);
  } else if (h.who === 'red') {   // the clarion: three rings of sound roll along the hall at his chest
    if (h.tm === tell) { h.anim = ANIM.redblast; h.at = 0; }
    if (h.tm >= tell && (h.tm - tell) % 14 === 0 && h.tm - tell < 42) { F.sfx('rise'); F.shake(2); const k = (h.tm - tell) / 14;
      F.shoot(e, { x: h.x + h.face * 66, y: h.y - 32, vx: h.face * 3.2, vy: 0, r: 13, dmg: st.atk, life: 150, ghost: true, frames: BLAST[k], dur: 4, flip: h.face < 0 }); }
    if (h.tm > tell + 64) settle(e, h);
  } else if (h.who === 'vert') {   // the charge: the lance couched, the length of the hall
    if (h.tm < tell) { if (h.tm % 10 === 0) { F.sfx('step'); spark(e, h.x, h.y - 2, -h.face, -0.6, 12); } return; }
    if (h.tm === tell) { h.anim = ANIM.vertcharge; h.at = 0; F.sfx('dash'); h.cx = p.x + h.face * 180; }
    const nx = h.x + h.face * 4.4 * quick, g = groundAt(F, nx, h.y - 30), stop = g === null || Math.abs(g - h.y) > 4 || nx < 70 || nx > F.G.rw - 70 || (h.face > 0 ? nx > h.cx : nx < h.cx) || h.tm > tell + 120;
    if (!stop) { h.x = nx; zap(F, h.x + (h.face > 0 ? 6 : -94), h.y - 46, 88, 34, st.atk, h.x); if (h.tm % 4 === 0) spark(e, h.x - h.face * 6, h.y - 2, -h.face * 1.4, -0.8, 14); }
    else settle(e, h);
  } else {   // the halberd: walk up to him, draw it back, sweep it low
    if (h.tm < tell && Math.abs(p.x - h.x) > 64) { const nx = h.x + h.face * 1.1, g = groundAt(F, nx, h.y - 30); if (g !== null && Math.abs(g - h.y) < 4) h.x = nx; }
    if (h.tm === tell) { h.anim = ANIM.sablesweep; h.at = 0; F.sfx('swingHeavy'); }
    if (h.tm > tell + 2 && h.tm < tell + 12) zap(F, h.x + (h.face > 0 ? 6 : -118), h.y - 38, 112, 36, st.atk, h.x);
    if (h.tm > tell + 30) settle(e, h);
  }
}

// ---------------------------------------------------------------- the Black Seneschal
function seneschal(e, F, tm) {
  const p = F.p, st = F.st(e), P2 = e.ph === 2, sp = P2 ? 1.3 : 1, go = (s) => { e.st = s; e.tm = 0; }, d = Math.abs(F.dx(e));
  switch (e.st) {
    case 'enter':   // out of the dark at the back of the hall: the shade gathers, he stands in it
      if (tm === 1) { e.harmless = true; F.G.banner = { text: SEN[0].toUpperCase(), t: 0 }; F.sfx('door'); F.shake(6); }
      if (tm < 40 && tm % 2 === 0) shade(e, F, e.x + F.rnd(-30, 30), e.y - F.rnd(10, 150), F.irnd(0, 1), F.rnd(-0.2, 0.4));
      if (tm === 20) F.anim(e, 'sen_hurt', true);
      if (tm === 50) { F.anim(e, 'sen_call', true); F.sfx('rise'); }
      if (tm > 90) { e.harmless = false; F.anim(e, 'sen_idle'); go('walk'); e.dur = 30; }
      break;
    case 'walk':
      F.face(e); if (d > 90) { F.anim(e, 'sen_walk'); const nx = e.x + e.face * 0.9 * sp, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 34) { e.x = nx; e.y = g; e.at += sp - 1; } } else F.anim(e, 'sen_idle');   // (his stride at the pace he goes)
      if (e.ph === 1 && e.hp < e.hpMax * 0.25) { go('bell'); break; }
      if (tm > (e.dur || 50) / sp) { const opts = d < 150 ? ['slam', 'step', 'ward', 'edict', 'call'] : ['edict', 'step', 'call', 'slam'], o = (P2 ? [...opts, 'toll'] : opts).filter((k) => k !== e.last), k = o[Math.floor(Math.random() * Math.min(o.length, d < 150 ? o.length : 3))]; e.last = k; go(k); }
      break;
    case 'slam': {
      const tell = Math.round(36 / sp);
      if (tm === 1) { F.anim(e, 'sen_raise', true); F.face(e); F.sfx('rise'); }
      if (tm < tell) { if (d > 80) { const nx = e.x + e.face * 0.7, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 4) e.x = nx; } if (tm < tell - 10) F.face(e); return; }
      if (tm === tell) { F.anim(e, 'sen_slam', true); F.sfx('swingHeavy'); }
      if (tm === tell + 3) { const t = rodTip(e, F), g = groundAt(F, t[0], e.y - 60) ?? e.y; F.shake(12); F.freeze(4); F.sfx('thud'); zap(F, t[0] - 30, g - 50, 60, 50, st.atk, e.x);
        for (const dir of [-1, 1]) e.waves.push({ x: t[0] + dir * 16, y: g, dir, t: 0 }); F.debris(t[0], g - 4, 10, ['#24223f', '#4c4f76', '#d9a633']); ring(e, F, t[0], g - 4); }
      if (tm > tell + 34) { F.anim(e, 'sen_idle'); go('walk'); e.dur = 40; }
      break;
    }
    case 'step': {   // to shade, and back behind him
      if (tm === 1) { F.anim(e, 'sen_fade', true); F.sfx('cast'); e.harmless = true; }
      if (tm < 16) { shade(e, F, e.x + F.rnd(-20, 20), e.y - F.rnd(20, 140), F.irnd(0, 1), -0.5); return; }
      if (tm === 16) { e.hide = true; }
      if (tm === 34) { const side = p.x < F.G.rw / 2 ? 1 : -1, s = F.dx(e) > 0 ? 1 : -1, x = F.clamp(p.x + s * 80, 80, F.G.rw - 80), g = groundAt(F, x, p.y - 40);
        e.x = g !== null ? x : F.clamp(p.x - s * 80, 80, F.G.rw - 80); e.y = groundAt(F, e.x, p.y - 40) ?? e.y; F.face(e); F.anim(e, 'sen_wind', true); e.hide = false; e.harmless = false; F.sfx('cast'); void side;
        for (let i = 0; i < 8; i++) shade(e, F, e.x + F.rnd(-20, 20), e.y - F.rnd(20, 140), F.irnd(0, 1), -0.4); }
      const wind = Math.round(26 / sp), n = P2 ? 2 : 1;
      if (tm > 34) { const k = tm - 34 - wind; if (k < 0) return;
        const c = k % 36, rep = Math.floor(k / 36);
        if (rep < n) { if (c === 0) { F.anim(e, 'sen_sweep', true); F.sfx('swingHeavy'); if (rep) F.face(e); } if (c > 2 && c < 12) zap(F, e.x + (e.face > 0 ? 10 : -150), e.y - 46, 140, 44, st.atk, e.x); if (c === 24 && rep + 1 < n) { F.anim(e, 'sen_wind', true); F.face(e); } return; }
        F.anim(e, 'sen_idle'); go('walk'); e.dur = 40; }
      break;
    }
    case 'edict': {   // the glyphs kindle round his hand, then fly at him one by one
      const n = P2 ? 6 : 5;
      if (tm === 1) { F.anim(e, 'sen_edict', true); F.face(e); F.sfx('cast'); e.gl = []; }
      if (tm > 4 && tm <= 4 + n * 6 && (tm - 4) % 6 === 0) { const i = (tm - 4) / 6 - 1, a = -Math.PI * 0.85 + (i / (n - 1)) * Math.PI * 0.7, h = mark(e, F, 'far', [60, -128]); const g = { k: 'glyph', g: i & 3, x: h[0] + Math.cos(a) * 46 * e.face, y: h[1] - 4 + Math.sin(a) * 30, vx: 0, vy: 0, t: 0, life: 200 }; e.fx.push(g); e.gl.push(g); F.sfx('tick'); }
      const fire0 = 4 + n * 6 + Math.round(24 / sp);
      if (tm >= fire0 && (tm - fire0) % 10 === 0) { const g = e.gl.shift(); if (g) { g.life = 0; const dx = p.x - g.x, dy = p.y - 30 - g.y, l = Math.hypot(dx, dy) || 1;
        F.shoot(e, { x: g.x, y: g.y, vx: (dx / l) * 3, vy: (dy / l) * 3, r: 6, dmg: st.atk, life: 160, ghost: true, parry: true, frames: GLYPH[g.g], dur: 6 }); F.sfx('shot'); } }
      if (tm > fire0 + n * 10 + 30) { F.anim(e, 'sen_idle'); go('walk'); e.dur = 40; }
      break;
    }
    case 'ward': {   // the law before him: a blow on it is answered
      if (tm === 1) { F.anim(e, 'sen_ward', true); F.face(e); F.sfx('cast'); e.wardHit = 0; } e.wardBack = Math.sign(F.dx(e)) !== e.face;   // (a man who gets round behind it has him open)
      if (e.wardHit) { if (tm === e.wardHit + 1) { F.sfx('tell'); for (let i = 0; i < 6; i++) spark(e, e.x + e.face * 60, e.y - F.rnd(20, 110), e.face * F.rnd(-1, 1.6), F.rnd(-1.4, 0.4), 18); } if (tm > e.wardHit + Math.round(20 / sp)) go('shove'); return; }
      if (tm > (P2 ? 64 : 80)) { F.anim(e, 'sen_idle'); go('walk'); e.dur = 60; }
      break;
    }
    case 'shove':   // the bell in his face
      if (tm === 1) { F.anim(e, 'sen_shove', true); F.sfx('swingHeavy'); F.sfx('toll'); F.shake(6); ring(e, F, e.x + e.face * 146, e.y - 40); }
      if (tm < 9) zap(F, e.x + (e.face > 0 ? 8 : -160), e.y - 74, 152, 60, st.atk, e.x);
      if (tm > 30) { F.anim(e, 'sen_idle'); go('walk'); e.dur = 40; }
      break;
    case 'call': {   // the dead get up for him
      if (tm === 1) { F.anim(e, 'sen_call', true); F.face(e); F.sfx('toll'); F.sfx('groan'); ring(e, F, e.x, e.y - 4); }
      if (tm === 22) summon(e, F); else if (P2 && tm === 64) summon(e, F, -1);   // (one from either side of him)
      if (tm > (P2 ? 124 : 90)) { F.anim(e, 'sen_idle'); go('walk'); e.dur = 40; }
      break;
    }
    case 'toll': case 'bell': {   // the bell: the rod struck on the flags, the toll rolling out both ways in violet
      if (tm === 1) { F.anim(e, 'sen_raise', true); F.face(e); if (e.st === 'bell') { e.harmless = true; F.sfx('groan'); F.shake(6); } else F.sfx('rise'); }
      for (const k of [0, 1]) { const t0 = (e.st === 'bell' ? 40 : Math.round(28 / sp)) + k * 34;
        if (tm === t0) { F.anim(e, 'sen_toll', true); F.sfx('candle'); F.sfx('door'); F.shake(8); const t = mark(e, F, 'butt', [37, 0]), g = groundAt(F, t[0], e.y - 60) ?? e.y; ring(e, F, t[0], g - 4); for (const dir of [-1, 1]) e.waves.push({ x: t[0] + dir * 14, y: g, dir, t: 0, dark: true, v: 3 }); }
        if (tm === t0 + 20 && k === 0) F.anim(e, 'sen_raise', true); }
      if (tm > (e.st === 'bell' ? 40 : 28) + 34 + 40) { if (e.st === 'bell') { e.ph = 2; e.harmless = false; } F.anim(e, 'sen_idle'); go('walk'); e.dur = 30; }
      break;
    }
  }
  e.box = e.hide ? [e.x - 1, e.y - 2, 2, 2] : [e.x - 22 + e.face * 4, e.y - 140, 44, 140];
}
