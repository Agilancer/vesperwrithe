// The Bone Serpent, remade (painted by tools/art/foes/redo/bones/boneserpent.mjs: a skull and three sizes of bone at nine tilts, strung here). As it
// did: it weaves toward him through the air, its bones after its skull; it draws up, jaws wide, and rushes him at the height of his head (under it); every other time it climbs instead, coils
// over a place it has marked, comes straight down, and lies along the floor with its skull in reach. Its bones are hard to the touch; only the
// skull can be hurt. New:
//   rattle  it comes down to the floor before him and stands up on its tail, ribs out like a hood, rattling; then it goes once, low and far along the
//           floor, and lies there spent. Over it
//   guard   it winds itself round its own skull: one light blow is lost on the ribs
import { pays, open } from '../_beats.js';
import { pbox } from '../_dead.js';
import { goes, sgn } from './_own.js';
const N = 9, GAP = 6.6, SKULL = [-10, -14, 24, 16], OLD = ['#49253e', '#79494e', '#a87c5d', '#d1b17b'], ST = 40;
// how each comes to rest: which picture (LAY: tipped, or on its back), how far its middle is off the floor there, and how far it slid (px a tick)
const LAY = [0, 1, 0, 1, 4, 3, 4, 7, 6, 0], REST = [2, 1, -2, 1, 0, -3, 0, -1, -3, -2], SLIDE = [0, 0, 0.14, 0.3, 0.4, 0.46, 0.6, 0.62, 0.6, 0.76];
const BONE = (k) => (k === N ? 'tail' : k < 4 ? 'va' : k < 7 ? 'vb' : 'vc');
// where its bones lie in a shape, from the skull back: [ahead, up] from the skull's middle, one GAP apart along the line
const line = (...P) => { const out = []; let i = 0, x = P[0][0], y = P[0][1]; for (let k = 0; k < N; k++) { let left = GAP; while (i < P.length - 1) { const d = Math.hypot(P[i + 1][0] - x, P[i + 1][1] - y); if (d >= left) { x += ((P[i + 1][0] - x) / d) * left; y += ((P[i + 1][1] - y) / d) * left; break; } left -= d; i++; [x, y] = P[i]; } out.push([x, y]); } return out; };
const RISE = line([-3, 0], [-9, -3], [-12, -10], [-10, -18], [-5, -25], [-4, -29], [-9, -34], [-18, -36.4], [-34, -42.6]), LIE = line([-4, 2], [-11, 5], [-22, 1], [-34, 4], [-48, 0], [-70, 1]);
const WIND = Array.from({ length: N }, (_, i) => { const a = 2.6 + i * 0.74, r = 13.4 - i * 0.2; return [Math.cos(a) * r + 2, Math.sin(a) * r * 0.86]; });
const HOOD = ['', 'ha', 'hb', 'hc', 'hd'], OVER = [6, 7, 8];
const claim = (e, F, ttl) => { if (F.claimToken(e, 1, ttl, 'melee')) return true; e.cd = F.irnd(14, 26); return false; };
const to = (e, s, n = 0) => { e.state = s; e.tm = 0; e.cd = n; e.struck = false; };
const free = (e, F, n) => { F.releaseToken(e); to(e, 'swim', n); };
export default {
  kind: 'boneserpent', stats: { drill: 1 },
  noReel: () => true,
  init(e, F) {
    e.b = new Float32Array(N * 2); for (let i = 0; i < N; i++) { e.b[i * 2] = e.x - e.face * GAP * (i + 1); e.b[i * 2 + 1] = e.y; }
    e.hx = e.face > 0 ? 0 : Math.PI; e.anchored = true; e.ncd = F.irnd(160, 320); e.gcd = 60; to(e, 'swim', F.irnd(50, 90)); e.box = [0, 0, 0, 0]; e.fj = 0; F.anim(e, 'idle');
  },
  think(e, F) {
    const p = F.p, tx = p.x, s = e.state === 'idle' ? (e.state = 'swim') : e.state, ty = p.y - (s === 'coil' || s === 'rush' ? 46 : 30); e.tm++; if (e.ncd > 0) e.ncd--; if (e.gcd > 0) e.gcd--; if (e.fj > 0) e.fj--;
    let want = Math.atan2(ty - e.y, tx - e.x), sp = 1.25, turn = 0.035, shape = null, ease = 0.2; e.harmless = s === 'stuck' || s === 'spent';
    if (s === 'swim') {
      want += Math.sin(e.t * 0.06) * 0.9; const a = p.atk; if (a && a !== e.sawA && e.gcd <= 0 && F.dist(e) < 62 && !p.dead) { e.sawA = a; if (Math.random() < 0.34) { F.releaseToken(e); to(e, 'guard', 34); e.gcd = F.irnd(230, 330); F.sfx('knock'); } }
      if (e.state === 'swim' && --e.cd <= 0 && !p.dead && F.dist(e) < 170) {
        const f = F.floorAt(tx, p.y - 12, p.y + 14); if (e.ncd <= 0 && f !== null && claim(e, F, 260)) { e.ncd = F.irnd(420, 620); e.fl = f; e.sd = sgn(e.x - tx); to(e, 'seek', 90); }
        else if (F.dist(e) < 150 && claim(e, F, 200)) { e.high = !e.high; if (e.high) { to(e, 'coil', 30); F.telegraph(e, 'glint', 28, { hold: false }); } else to(e, 'climb', 70); F.sfx('groan'); }
      }
    } else if (s === 'coil') { sp = 0.35; turn = 0.09; if (--e.cd <= 0) { to(e, 'rush', 34); F.sfx('swing'); F.trail(e, 30); } }
    else if (s === 'rush') { sp = 3.4; turn = 0.02; if (--e.cd <= 0) free(e, F, F.irnd(70, 120)); }
    else if (s === 'climb') { sp = 2.4; turn = 0.13; want = Math.atan2(p.y - 124 - e.y, tx - e.x); if (--e.cd <= 0 || (Math.abs(tx - e.x) < 14 && e.y < p.y - 100)) { to(e, 'coil2', 34); e.tox = tx + F.clamp((p.vx || 0) * 12, -26, 26); e.toy = F.floorAt(e.tox, p.y - 30, p.y + 60) ?? p.y; F.rune(e.tox, e.toy, 40, { w: 26 }); F.telegraph(e, 'heavy', 32, { hold: false }); } }
    else if (s === 'coil2') { sp = 0.5; turn = 0.12; want = Math.atan2(e.toy - e.y, (e.tox - e.x) * 3); if (--e.cd <= 0) { to(e, 'plunge', 50); e.hx = Math.atan2(e.toy - e.y, e.tox - e.x); F.sfx('swing'); F.trail(e, 30); } }
    else if (s === 'plunge') { sp = 4.4; turn = 0; if (--e.cd <= 0 || e.y >= e.toy - 6 || F.solid(e.x + Math.cos(e.hx) * 8, e.y + 6)) { to(e, 'stuck', 52); e.lie = e.toy; e.hx = Math.cos(e.hx) < 0 ? Math.PI : 0; F.shake(3); F.sfx('thud'); F.spawnFx('dust', e.x - 8, e.toy); F.spawnFx('dust', e.x + 8, e.toy); } }
    // down before him, and up on its tail
    else if (s === 'seek') { const gx = tx + e.sd * 84, gy = e.fl - ST; sp = 2.4; turn = 0.16; want = Math.atan2(gy - e.y, gx - e.x); if (Math.hypot(gx - e.x, gy - e.y) < 16) { to(e, 'rear', 46); e.sg = sgn(tx - e.x); e.hx = e.sg > 0 ? 0 : Math.PI; F.telegraph(e, 'heavy', 42, { hold: false }); } else if (--e.cd <= 0) free(e, F, 30); }
    else if (s === 'rear') { sp = 0; turn = 0; shape = RISE; ease = 0.26; e.y += (e.fl - ST - e.y) * 0.2; if (e.tm < 26) { e.sg = sgn(tx - e.x); e.hx = e.sg > 0 ? 0 : Math.PI; } if (e.tm % 6 === 1 && F.seen(e, 20)) F.sfx('tick'); if (--e.cd <= 0) { to(e, 'lash', 25); F.sfx('swingHeavy'); F.trail(e, 26); } }
    else if (s === 'lash') { sp = 4.8; turn = 0; e.hx = e.sg > 0 ? 0 : Math.PI; e.y += (e.fl - 10 - e.y) * 0.4; if (--e.cd <= 0) { to(e, 'spent', 48); e.lie = e.fl; e.hx = e.sg > 0 ? 0 : Math.PI; F.sfx('thud'); } }
    if (s === 'stuck' || s === 'spent') { sp = 0.12; turn = 0; shape = LIE; ease = 0.14; e.y += (e.lie - 6 - e.y) * 0.2; if (--e.cd <= 0) { e.hx = -Math.PI / 2; free(e, F, F.irnd(70, 120)); } }
    if (s === 'guard') { sp = 0; shape = WIND; ease = 0.3; e.hx = F.dx(e) < 0 ? Math.PI : 0; if (--e.cd <= 0) free(e, F, F.irnd(24, 50)); }
    let d = want - e.hx; d = Math.atan2(Math.sin(d), Math.cos(d)); if (turn) e.hx += F.clamp(d, -turn, turn);
    e.vx = Math.cos(e.hx) * sp; e.vy = Math.sin(e.hx) * sp; if (sp) { const x0 = e.x; F.move(e); if (s === 'lash' && Math.abs(e.x - x0) < 1) e.cd = 0; } if (Math.abs(Math.cos(e.hx)) > 0.15) e.face = sgn(Math.cos(e.hx));
    // every bone on the one before it, a GAP behind; or drawn into the shape it is taking
    const b = e.b; let hx = e.x - Math.cos(e.hx) * 5, hy = e.y - Math.sin(e.hx) * 5;
    for (let k = 0; k < N; k++) { const i = k * 2; if (shape) { b[i] += (e.x + e.face * shape[k][0] - b[i]) * ease; b[i + 1] += (e.y - shape[k][1] + (s === 'rear' && k < 4 ? (e.tm & 2 ? 0.7 : -0.7) : 0) - b[i + 1]) * ease; } else { const dx = b[i] - hx, dy = b[i + 1] - hy, l = Math.hypot(dx, dy) || 1; b[i] = hx + (dx / l) * GAP; b[i + 1] = hy + (dy / l) * GAP; if (s === 'lash') b[i + 1] += (e.fl - 9 - b[i + 1]) * 0.3; } hx = b[i]; hy = b[i + 1]; }
    const q = e.box; q[0] = e.x - (e.face > 0 ? 9 : 13); q[1] = e.y - 14; q[2] = 22; q[3] = 16;   // the skull: the only part a blow finds
    if ((s === 'rush' || s === 'plunge' || s === 'lash') && !e.struck && F.strike(e, SKULL)) e.struck = true;
    if (/^(coil|rush|climb|plunge|lash)$/.test(s) || (s === 'swim' && e.tm > 40)) { const P = pbox(F); for (let k = 0; k < N; k++) { const x = b[k * 2], y = b[k * 2 + 1]; if (P[0] < x + 5 && P[0] + P[2] > x - 5 && P[1] < y - 1 && P[1] + P[3] > y - 11) { F.hurt(Math.ceil(F.st(e).atk * 0.5), x); break; } } }
  },
  hit(e, dmg, a, F) {
    a = a || {}; if (e.state === 'guard' && sgn(F.dx(e)) === e.face && !goes(a)) { F.releaseToken(e); e.fj = 8; e.cd = Math.min(e.cd, 1); F.sfx('knock'); F.debris(e.x + e.face * 12, e.y - 6, 2, OLD); return false; }
    pays(e, F, dmg, a); e.fj = 9; if (e.hp - dmg > 0) for (let k = 0; k < N; k++) { e.b[k * 2] += (k & 1 ? 2 : -2); e.b[k * 2 + 1] -= 2; } if (open(e)) return true; return true;
  },
  // the string is cut: every bone of it falls where it is, and lies there
  die(e, F) { F.releaseToken(e); F.sfx('groan'); e.box = null; e.dv = new Float32Array(N + 1); e.df = []; e.tm = 0; e.at = 0; for (let k = 0; k <= N; k++) { const x = k ? e.b[k * 2 - 2] : e.x, y = k ? e.b[k * 2 - 1] : e.y; e.dv[k] = -1.4 - (k % 3) * 0.5; e.df.push(F.floorAt(x, y - 6, y + 460)); } e.hx = e.face > 0 ? 0 : Math.PI; return true; },
  dieThink(e, F) {
    e.tm++; for (let k = 0; k <= N; k++) { const f = e.df[k], g = f === null ? 1e9 : f - REST[k], y = k ? e.b[k * 2 - 1] : e.y; if (e.tm < k || e.dv[k] === 99) continue; if (k) e.b[k * 2 - 2] -= e.face * SLIDE[k]; e.dv[k] = Math.min(6, e.dv[k] + 0.3); let ny = y + e.dv[k]; if (ny >= g && e.dv[k] > 0) { ny = g; if (e.dv[k] > 2.4) { e.dv[k] *= -0.28; if (F.seen(e, 20) && (k % 4) === 0) { F.sfx(k ? 'knock' : 'thud'); F.spawnFx('dust', k ? e.b[k * 2 - 2] : e.x, g); } } else e.dv[k] = 99; } if (k) e.b[k * 2 - 1] = ny; else e.y = ny; }
    if (e.tm > 120 || (e.df[0] === null && e.y > F.G.rh + 40)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    if (e.dying && e.tm > 98 && e.tm & 4) return; const ox = e.x - sx, oy = e.y - sy, s = e.state, A = (n) => F.an({ atlas: e.atlas, kind: 'boneserpent', anim: n });
    const put = (n, x, y, a) => { const an = A(n); if (!an) return; const l = Math.cos(a) < 0, t = Math.atan2(Math.sin(a), Math.abs(Math.cos(a))), i = Math.max(0, Math.min(8, Math.round(t / (Math.PI / 8)) + 4)); F.drawFrame(ctx, e, an.frames[i], x - ox, y - oy + 24, l); };
    const still = (n, i, x, y, l) => { const an = A(n); if (an) F.drawFrame(ctx, e, an.frames[i], x - ox, y - oy + 24, l); }, way = (x, y, nx, ny) => Math.atan2(ny - y, nx - x);
    const hood = !e.dying && s === 'rear' && e.tm > 5, bone = (k) => { const i = k * 2 - 2, x = e.b[i], y = e.b[i + 1], nx = k > 1 ? e.b[i - 2] : e.x, ny = k > 1 ? e.b[i - 1] : e.y;
      if (e.dying && e.dv[k] === 99) { if (LAY[k] >= 0 && k < N) still('lay', LAY[k], x, y, k & 1); else put(BONE(k), x, y, e.face > 0 ? 0 : Math.PI); return; }
      if (hood && k < 5) { put(HOOD[k], x, y, -Math.PI / 2); return; } put(BONE(k), x, y, way(x, y, nx, ny) + (e.dying ? e.tm * 0.05 * (k & 1 ? 1 : -1) : 0)); };
    const ha = e.fj > 4 && !e.dying ? e.hx - e.face * 0.45 : s === 'rear' ? e.hx + e.face * 0.3 : e.hx;
    if (/^(rush|lash|plunge)$/.test(s) && e.tm > 2 && !e.dying) put('gust', sx + ox, sy + oy, ha);   // (behind all of it)
    for (let k = N; k >= 1; k--) bone(k); if (hood) for (let k = 4; k >= 1; k--) { const i = k * 2 - 2; put('hs', e.b[i], e.b[i + 1], way(e.b[i], e.b[i + 1], k > 1 ? e.b[i - 2] : e.x - e.face * 4, k > 1 ? e.b[i - 1] : e.y - 2)); }
    put(e.dying ? 'dead' : e.fj > 0 || /^(rush|coil|coil2|plunge|lash)$/.test(s) ? 'bite' : s === 'rear' && e.tm & 4 ? 'rap' : 'head', sx + ox, sy + oy, ha);
    if (s === 'guard' && !e.dying) for (const k of OVER) bone(k);   // the ribs that lie over its brow and its snout
  },
};
