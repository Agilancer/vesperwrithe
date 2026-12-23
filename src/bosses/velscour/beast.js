// The second: VELSCOUR THE LARGER. Down on all fours, a furnace in his ribs. He goes about on foot, and it is his own black
// glass that beats him:
//   the Rake     a hand goes back by his crown and comes round level, at the height of a man's chest: duck, or be behind him
//   the Sweep    a hand goes back across him and round over the floor: jump
//   the Breath   the cage swells and lights, the head goes back; then the furnace comes along the floor before him: be past
//                it, behind him, or up on a ledge
//   the Bound    he sinks on his elbows, a mark lights where he will come down, and he comes down on it; and a tall stand of
//                black glass comes up out of the floor beyond him
//   the Charge   he paws the marble, roaring, and runs the hall from end to end. Stand so that the tall glass is between you:
//                he runs himself onto it, and hangs there, open, a long time. (Or be on a ledge, or over him.)
import { go, seq, zap, pick, low, raise, standing, crackGlass, chips, dust, fx, gust, clip } from './kit.js';
const { abs, sign, max, min, round, sin } = Math;
const A = 'boss_spire_larger', RAKE = [[0, 12], [1, 26], [2, 6], [3, 15], [4, 9]], SWEEP = [[0, 12], [1, 26], [2, 6], [3, 22]], CROUCH = [[0, 12], [1, 22]], SETTLE = [[4, 9], [5, 18]], PAW = [[0, 10], [1, 9], [0, 9], [1, 9], [0, 8]];
// he is too big for the dais: he goes about on the floor of the hall, before it. A man who stands on it has his chest and his
// shins that much higher, and what comes at them comes there
const ground = (e) => e.fl, up = (e, F) => { const g = F.p.onGround ? F.p.y : F.floorAt(F.p.x, F.p.y - 4, e.fl + 6, true) ?? e.fl; return e.fl - g > 0 && e.fl - g < 40 ? g - e.fl : 0; };
const step = (e, F, v) => { const x = e.x + v, w = F.G.rw; if (x < 96 || x > w - 96) { e.x = F.clamp(x, 96, w - 96); return false; } e.x = x; const g = ground(e, F, x); e.y += F.clamp(g - e.y, -3, 3); return true; };
const fwd = (e, a, b, y0, y1) => [e.face > 0 ? e.x + a : e.x - b, e.y + y0, b - a, y1 - y0];

export const beast = {
  name: 'Velscour, the Larger', atlas: A, share: 0.2, tall: 220,
  enter(e, F) { e.P = ['idle', 0]; e.oy = 0; e.hide = false; e.y = ground(e, F, e.x); e.last = ''; go(e, 'rest'); e.rest = 30; e.n2 = 0; e.wk = 0; const m = e.m; if (!standing(e, 't').length) { raise(e, F, m - 330, 't', { warn: 20, life: 2400 }); raise(e, F, m + 330, 't', { warn: 20, life: 2400 }); } },
  scene(e, F) { e.oy = 0; F.face(e); e.P = ['idle', (e.t >> 3) % 4]; if (e.jaw > 3) e.P = ['roar', 0]; },
  swell(e, t) { e.P = ['swell', t < 26 ? 0 : 1]; },
  felled(e, t) { e.oy = 0; e.P = ['stuck', t < 26 ? 1 : 2]; },
  open: (e) => (e.st === 'stuck' ? [e.x, e.y - 30] : null),
  rate: (e) => (e.st === 'stuck' ? 1.6 : 0.85),
  think(e, F, tm) {
    const p = F.p, d = abs(F.dx(e)), P = (c, i) => { e.P = [c, i]; }, rest = (n) => { go(e, 'rest'); e.rest = low(e) ? n * 0.65 : n; };
    switch (e.st) {
      case 'rest': {   // he comes on, a cat's walk, till he is in reach (a planted paw goes back 52 px in six tenths of the cycle: 10.83 a frame)
        F.face(e); if (d > 128) { step(e, F, e.face * 1.05); e.wk += 1.05; P('walk', Math.floor(e.wk / 10.83) % 8); } else P('idle', (e.t >> 3) % 4);
        if (tm > e.rest) { e.n2++; const up = p.y < e.fl - 50, k = e.n2 === 2 || (e.n2 > 5 && e.n2 % 5 === 0) ? 'charge' : up ? pick(e, ['bound', 'charge', 'bound', 'breath']) : d < 180 ? pick(e, ['rake', 'sweep', 'breath', 'rake', 'bound']) : pick(e, ['bound', 'charge', 'breath']); e.last = k; go(e, k); if (k === 'charge') F.telegraph(e, 'heavy', 34, { hold: false }); }
        break; }
      case 'rake': { const [f, q, end] = seq(RAKE, tm - 1); P('rake', f); if (f < 1) F.face(e); if (f === 1 && q === 2) F.telegraph(e, 'glint', 6, { hold: false }); if (f === 1 && d > 120) step(e, F, e.face * 1.2);
        if (f === 2) { if (q === 0) { F.sfx('swingHeavy'); F.shake(3); } zap(e, F, fwd(e, 34, 176, -112 + up(e, F), -40 + up(e, F)), 0.5, e.x); } if (end) { if (low(e) && !e.combo) { e.combo = 1; go(e, 'sweep'); } else { e.combo = 0; rest(30); } } break; }
      case 'sweep': { const [f, q, end] = seq(SWEEP, tm - 1); P('sweep', f); if (f < 1) F.face(e); if (f === 1 && q === 2) F.telegraph(e, 'glint', 6, { hold: false });
        if (f === 2) { if (q === 0) { F.sfx('swingHeavy'); dust(e, e.x + e.face * 140, e.y, false); } zap(e, F, fwd(e, 20, 176, -34 + up(e, F), -2), 0.46, e.x); } if (end) { if (low(e) && !e.combo) { e.combo = 1; go(e, 'rake'); } else { e.combo = 0; rest(28); } } break; }
      case 'breath': {
        if (tm < 50) { P('breath', tm < 18 ? 0 : 1); if (tm < 30) F.face(e); if (tm === 4) F.sfx('groan'); if (tm > 8 && tm % 3 === 0) gust(e, F, e.x + e.face * 84, e.y - 150, { side: e.face, r0: 90, r1: 210 }); if (tm === 26) F.telegraph(e, 'heavy', 22, { hold: false }); }
        else if (tm < 122) { P('breath', 2 + ((tm >> 2) & 1)); const L = min(300, (tm - 50) * 8), m = clip(e, F, 'breath', A), at = m && m.mouth ? m.mouth[2] : [120, -40], x0 = e.x + e.face * at[0], y0 = e.y + at[1]; if (tm === 50) F.shake(4); if (tm % 9 === 0) { F.sfx('fire'); F.shake(2); }
          if (tm < 112) for (let i = 0; i < 2; i++) fx(e, 'puff', x0, y0, { vx: e.face * F.rnd(6.4, 8.6), vy: F.rnd(3.2, 5.4), life: 36, n: (tm + i) & 7, roll: 17 + ((tm * 7 + i * 5) % 14) });
          if (tm % 6 === 0 && L > 60) fx(e, 'lick', x0 + e.face * F.rnd(50, max(60, L - 20)), e.fl, {}); if (L > 40) zap(e, F, [e.face > 0 ? x0 + 34 : x0 - L, e.fl - 44, L - 34, 44], 0.42, e.x); }
        else { P('idle', (e.t >> 3) % 4); if (tm > 150) rest(18); } break; }
      case 'bound': { const L = 34;
        if (tm <= L) { P('bound', seq(CROUCH, tm - 1)[0]); if (tm < 22) F.face(e); if (tm === 22) { e.tx = F.clamp(p.x + (p.vx || 0) * 10, 110, F.G.rw - 110); if (abs(e.tx - e.x) < 60) e.tx = e.x + e.face * 60; F.rune(e.tx, ground(e, F, e.tx), 50, { w: 70 }); } if (tm === L) { e.x0 = e.x; F.sfx('swing'); dust(e, e.x, e.y); } }
        else { const n = 40, q = (tm - L) / n; e.x = e.x0 + (e.tx - e.x0) * min(1, q); e.y = ground(e, F, e.x); e.oy = -sin(min(1, q) * Math.PI) * 150; P('bound', q < 0.5 ? 2 : 3); if (q >= 1) { e.oy = 0; go(e, 'land'); F.sfx('slam'); F.shake(12); F.freeze(3); dust(e, e.x + 60, e.y, false); dust(e, e.x - 60, e.y); fx(e, 'ruin', e.x + e.face * 70, e.y, { s: 2 }); chips(e, F, e.x + e.face * 60, e.y - 4, 9, 6, 'lump'); const s = e.x < 330 ? 1 : e.x > F.G.rw - 330 ? -1 : e.face; raise(e, F, F.clamp(e.x + s * 210, 210, F.G.rw - 210), 't', { warn: 26, life: 2400, most: 4 }); } } break; }
      case 'land': { const [f, , end] = seq(SETTLE, tm - 1); P('bound', f); if (tm < 5) zap(e, F, [e.x - 86, e.y - 60, 186, 60], 0.5, e.x); if (end) rest(24); break; }
      case 'charge':
        if (tm < 46) { P('paw', seq(PAW, tm - 1)[0]); if (tm < 40) F.face(e); if (tm % 18 === 10) { F.sfx('step'); dust(e, e.x + e.face * 40, e.y, false); } if (tm === 40) { F.sfx('groan'); } e.dir = e.face; }
        else { P('run', Math.floor((tm - 46) / 5) % 4); e.face = e.dir; const ok = step(e, F, e.dir * min(6.4, 2 + (tm - 46) * 0.3)); if (tm % 10 === 0) { F.sfx('step'); F.shake(3); dust(e, e.x - e.dir * 40, e.y); }
          zap(e, F, fwd(e, 48, 160, -62, 0), 0.5, e.x); const nose = e.x + e.dir * 120, g = standing(e, 't').find((q) => abs(q.x - nose) < 18);
          if (g) { e.gl = g; g.life = g.t + 400; e.x = g.x - e.dir * 122; go(e, 'stuck'); F.sfx('clang'); F.sfx('groan'); F.shake(14); F.freeze(8); chips(e, F, g.x, g.y - 60, 14, 6); g.hot = 1; e.hp = max(2, e.hp - round(e.hpMax * 0.06)); F.number(g.x, g.y - 130, 'OW', '#e09af0', true); }
          else if (!ok) { go(e, 'wall'); F.sfx('slam'); F.shake(10); chips(e, F, e.x + e.dir * 90, e.y - 40, 6, 5, 'lump'); } } break;
      case 'wall': P('bound', tm < 14 ? 4 : 5); if (tm > 46) rest(10); break;
      case 'stuck': { P('stuck', tm < 8 ? 0 : [1, 2, 2, 3][(tm / 7 | 0) % 4]); if (tm % 28 === 14) { F.shake(3); dust(e, e.x - e.face * 80, e.y, false); } if (tm % 28 === 0) { F.sfx('clank'); chips(e, F, e.gl.x, e.gl.y - 50, 2, 4); } if (tm > (low(e) ? 116 : 140)) { crackGlass(e, F, e.gl); e.gl = null; F.shake(5); rest(14); } break; }
    }
    if (e.box) e.box = null; const air = (e.oy || 0) - (e.P[0] === 'bound' && (e.P[1] === 2 || e.P[1] === 3) ? 52 : 0); e.box = [e.face > 0 ? e.x - 84 : e.x - 112, e.y + air - 128, 196, 128]; if (e.st === 'stuck' || e.st === 'charge') e.box = [e.face > 0 ? e.x - 84 : e.x - 150, e.y - 128, 234, 128];   // (his head is down before him)
  },
  draw(e, B, F, tint) { B.put('shade1', e.x + e.face * 8, e.fl); B.pose(clip(e, F, e.P[0], A), e.P[1], e.x, e.y + (e.oy || 0), e.face < 0, tint, A);
    if (e.st === 'stuck' && e.gl) B.put('gl_t' + ((e.t >> 3) & 1 ? '_hot' : ''), e.gl.x + (e.P[1] === 2 && (e.t & 2) ? 1 : 0), e.gl.y); },   // (his brow is in it to the crown)
  head: (e) => [e.x + e.face * 92, e.y + (e.oy || 0) - 170],
};
void sign;
