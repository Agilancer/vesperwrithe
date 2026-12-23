// What Velscour's five bodies share (src/bosses/spire.js): how they are drawn, how a blow of his is dealt, the bits that fly,
// the columns of night he comes and goes by, and THE BLACK GLASS: what he raises of it stands in the hall, and each body of
// his pays for it in its own way (he is hung on it, it is sucked down his throat, he bites on it). Nothing here imports the
// game: every helper comes in through F, as in all the boss modules.
const { sin, cos, PI, abs, max, min, round, floor, sign, ceil, hypot } = Math;
export const A1 = 'boss_spire', MAN = 'velscour_man', VIO = ['#2a0a3a', '#5a1470', '#8a2aa6', '#b85ad0', '#e09af0', '#fff0ff'], NIGHT = '#04030c';
const ZB = { x: 0, y: 0, face: 1 };

// ---------------------------------------------------------------- pictures
// the clip `name` of an atlas (its frames, the pieces that go with each, its points), or null while it is on its way
export function clip(e, F, name, atlas = e.atlas, kind = 'spire') { const a = e.atlas, n = e.anim, k = e.kind; e.atlas = atlas; e.anim = name; e.kind = kind; const r = F.an(e); e.atlas = a; e.anim = n; e.kind = k; return r || null; }
// a brush for this frame: everything in the room's own px. put: one named picture; pose: frame i of a clip with all its pieces
export function brush(ctx, e, F, ox, oy) {
  const put = (name, x, y, flip = false, tint = null, atlas = A1) => { const a = e.atlas; e.atlas = atlas; F.drawFrame(ctx, e, name, round(x) - ox, round(y) - oy, flip, tint); e.atlas = a; };
  const pose = (c, i, x, y, flip = false, tint = null, atlas = e.atlas) => { if (!c) return; const j = max(0, min(c.frames.length - 1, i)); put(c.frames[j], x, y, flip, tint, atlas); if (c.more) for (const n of c.more[j]) put(n, x, y, flip, tint, atlas); };
  const rect = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(round(x) - ox, round(y) - oy, round(w), round(h)); };
  return { ctx, put, pose, rect, ox, oy };
}
// which frame of a list [[frame, ticks] ...] tick t falls on: [frame, ticks into it, over?]
export function seq(L, t) { let a = 0; for (const [f, n] of L) { if (t < a + n) return [f, t - a, false]; a += n; } return [L[L.length - 1][0], t - a, true]; }
export const span = (L) => L.reduce((s, q) => s + q[1], 0);
const PATS = {};
export function screen(ctx, col, level) { const k = col + level; if (PATS[k]) return PATS[k]; const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; x.fillStyle = col; for (let i = 0; i < 16; i++) if (B[i] < level) x.fillRect(i & 3, i >> 2, 1, 1); return (PATS[k] = ctx.createPattern(c, 'repeat')); }

// ---------------------------------------------------------------- blows
export const go = (e, st) => { e.st = st; e.tm = 0; };
// a share of his strength; and a box in the room [x, y, w, h] that does it to the man in it (fromX: which way he is thrown)
const HEFT = 1.25;                         // (set against the fight he had before: tools/lord_bots.mjs)
export const share = (e, F, k) => max(1, ceil(F.st(e).atk * k * HEFT));
export const zap = (e, F, b, k, fromX = b[0] + b[2] / 2) => { if (e.harmless) return false; ZB.x = fromX; ZB.y = 0; return F.strike(ZB, [b[0] - fromX, b[1], b[2], b[3]], share(e, F, k)); };
export const inside = (F, b) => { const p = F.p; return !p.dead && p.x + 6 > b[0] && p.x - 6 < b[0] + b[2] && p.y > b[1] && p.y - 50 < b[1] + b[3]; };
export const ground = (e, F, x, y0 = e.fl - 44, y1 = e.fl + 6) => F.floorAt(x, y0, y1, true) ?? e.fl;
export const pick = (e, L) => { const o = L.filter((k) => k && k !== e.last); const k = o[floor(Math.random() * o.length)] || L[0]; e.last = k; return k; };
export const low = (e) => e.hp < e.hpMax * 0.5;

// ---------------------------------------------------------------- what flies
// k: chip, lump (thrown, and lie), gust (a streak of air drawn in to a point: gust()), mote, puff, vpuff, dust, burst, lick, ruin, bat, tb (a bit of the throne)
const LIFE = { gust: 26, chip: 46, lump: 60, mote: 30, puff: 32, vpuff: 26, dust: 20, burst: 20, lick: 30, spit: 14, ruin: 200, tb: 110, cup: 120 };
export function fx(e, k, x, y, o = {}) { const f = { k, x, y, vx: 0, vy: 0, g: 0, t: 0, life: LIFE[k] || 30, n: (e.fxN = (e.fxN || 0) + 1) & 7, ...o }; e.fx.push(f); if (e.fx.length > 220) e.fx.splice(0, e.fx.length - 220); return f; }
export function chips(e, F, x, y, n, v = 4, k = 'chip') { for (let i = 0; i < n; i++) { const a = F.rnd(-PI, 0), q = F.rnd(1, v); fx(e, k, x + F.rnd(-6, 6), y, { vx: cos(a) * q, vy: sin(a) * q - 1.4, g: 0.2, fall: 1 }); } }
export function motes(e, F, x, y, n, w = 10) { for (let i = 0; i < n; i++) fx(e, 'mote', x + F.rnd(-w, w), y + F.rnd(-w, w) * 0.6, { vx: F.rnd(-0.5, 0.5), vy: F.rnd(-1.3, -0.4), life: 22 + ((i * 7) % 18) }); }
// air on its way into a mouth: n streaks out of a ring of it, and the dust along the floor that goes with them
export function gust(e, F, x, y, o = {}) { const { n = 2, r0 = 130, r1 = 330, up = 1, side = 0, level = 0 } = o; for (let i = 0; i < n; i++) { const a = side ? (side > 0 ? 0 : PI) + F.rnd(-0.5, 0.1) * side : (i + e.t) % 3 ? (level ? (F.rnd(0, 1) < 0.5 ? -F.rnd(0, 0.55) : PI + F.rnd(0, 0.55)) : -F.rnd(0.02, PI - 0.02)) : F.rnd(0, 1) < 0.5 ? F.rnd(-0.12, 0.1) : PI + F.rnd(-0.1, 0.12), r = F.rnd(r0, r1), x0 = x + cos(a) * r, y0 = min(e.fl - 5, y + sin(a) * r * up + F.rnd(-8, 30)); fx(e, 'gust', x0, y0, { x0, y0, to: [x, y], arc: 0, len: F.rnd(22, 44), life: 22 + (r * 0.03 | 0) }); } if (e.t % 9 === 0) { const s = side || (e.t % 18 ? 1 : -1), q = x + s * F.rnd(r0 * 0.8, r1); fx(e, 'dust', q, e.fl, { vx: -s * 2.4, flip: s > 0, life: 24 }); } }
export const dust = (e, x, y, both = true) => { fx(e, 'dust', x, y, { vx: 1.1 }); if (both) fx(e, 'dust', x, y, { vx: -1.1, flip: true }); };
export function tickFx(e, F) {
  for (const f of e.fx) { f.t++; f.vy += f.g; f.x += f.vx; f.y += f.vy; if (f.roll && f.y > e.fl - f.roll) { f.y = e.fl - f.roll; f.vy = 0; f.g = -0.012; } if (f.fall && f.vy > 0 && f.y > e.fl) { f.y = e.fl; f.vy *= -0.32; f.vx *= 0.6; if (abs(f.vy) < 0.7) { f.vy = 0; f.g = 0; f.vx = 0; } } if (f.to) { const q = f.t / f.life, w = 1 - (1 - q) ** 2; f.x = f.x0 + (f.to[0] - f.x0) * w; f.y = f.y0 + (f.to[1] - f.y0) * w + sin(q * PI) * f.arc + (f.k === 'gust' ? 0 : sin(f.t * 0.5 + f.n) * 5); } }
  e.fx = e.fx.filter((f) => f.t < f.life);
}
export function drawFx(e, B, front) {
  const step = (f, n) => min(n - 1, floor(f.t / f.life * n)), back = { ruin: 1, lick: 1 };
  for (const f of e.fx) { if (!!back[f.k] === front) continue; const end = f.t > f.life - 12 && (f.t & 2); if (end && f.fall) continue;
    if (f.k === 'gust') { const q = f.t / f.life, L = f.len * min(1, f.t / 7), dx = f.to[0] - f.x0, dy = f.to[1] - f.y0, l = hypot(dx, dy) || 1; for (let i = 0; i < L; i += 3) B.rect(f.x - (dx / l) * i, f.y - (dy / l) * i, 4, i < L * 0.6 ? 3 : 2, VIO[i < L * 0.25 ? 5 : i < L * 0.6 ? 4 : 3]); void q; }
    else if (f.k === 'mote') B.rect(f.x - 1, f.y - 1, f.t > f.life * 0.6 ? 1 : 2, 2, VIO[f.t < f.life * 0.3 ? 5 : f.t < f.life * 0.7 ? 3 : 2]);
    else if (f.k === 'chip') B.put('chip' + ((f.n + (f.vy || f.vx ? f.t >> 2 : 0)) & 7), f.x, f.y);
    else if (f.k === 'lump') B.put('lump' + ((f.n + (f.vy || f.vx ? f.t >> 3 : 0)) % 6), f.x, f.y);
    else if (f.k === 'puff') B.put('puff' + step(f, 8), f.x, f.y, !!(f.n & 1));
    else if (f.k === 'vpuff') B.put('vpuff' + step(f, 6), f.x, f.y, !!(f.n & 1));
    else if (f.k === 'dust') B.put('dust' + step(f, 5), f.x, f.y, !!f.flip);
    else if (f.k === 'burst') B.put('burst' + step(f, 5), f.x, f.y, !!f.flip);
    else if (f.k === 'lick') { if (!(f.t > f.life - 8 && f.t & 1)) B.put('lick' + ((f.t >> 2) + f.n & 3), f.x, f.y); }
    else if (f.k === 'spit') B.put('spit' + ((f.t >> 2) + f.n & 3), f.x, f.y, f.vx < 0);
    else if (f.k === 'cup') B.put('cup' + (f.vx || f.vy ? ((f.t >> 2) * (f.vx < 0 ? 7 : 1)) & 7 : 2), f.x, f.y - (f.vx || f.vy ? 0 : 11));
    else if (f.k === 'ruin') B.put('ruin' + (f.s || 0), f.x, f.y);
    else if (f.k === 'bat') B.put('bat' + ((f.t >> 2) + f.n & 3), f.x, f.y);
    else if (f.k === 'tb') B.put('tb' + f.n % 6, f.x, f.y, f.vx < 0);
  }
}
// a flight of bats from one place to another: what he goes about as, and which way he has gone
export function bats(e, F, x0, y0, x1, y1, n = 7, life = 34) { for (let i = 0; i < n; i++) { const a = x0 + F.rnd(-26, 26), b = y0 + F.rnd(-60, 40); fx(e, 'bat', a, b, { x0: a, y0: b, to: [x1 + F.rnd(-14, 14), y1 + F.rnd(-40, 40)], arc: F.rnd(-46, -6), life: life + i * 2 }); } }

// ---------------------------------------------------------------- the column of night
const OPEN = [[0, 9], [1, 5], [2, 4], [3, 6], [4, 6], [5, 6], [3, 6]], SHUT = [[2, 4], [1, 4], [0, 4]];
export const night = (e, x, y, hold = 12) => { const c = { x, y, t: 0, hold }; e.nights.push(c); return c; };
export const NIGHT_OPEN = 18;   // the tick on which it stands wide enough to hide a man
export function tickNights(e) { for (const c of e.nights) c.t++; const o = span(OPEN), s = span(SHUT); e.nights = e.nights.filter((c) => c.t < o + c.hold + s); }
export function drawNights(e, B) { for (const c of e.nights) { const o = span(OPEN); let f; if (c.t < o) f = seq(OPEN, c.t)[0]; else if (c.t < o + c.hold) f = 3 + ((c.t >> 2) % 3); else f = seq(SHUT, c.t - o - c.hold)[0]; B.put('night' + f, c.x, c.y); } }

// ---------------------------------------------------------------- the black glass
// v: 'a' 'b' 'c' a knee-high stand, 't' a tall one. It is marked, then comes up (and cuts who is on it), then stands
export function raise(e, F, x, v, o = {}) {
  const y = o.y ?? ground(e, F, x); for (const g of e.glass) if (g.st !== 'break' && abs(g.x - x) < (v === 't' ? 46 : 30)) { if (o.keep) return g; crackGlass(e, F, g); }
  const g = { x, y, v, t: 0, warn: o.warn ?? 24, st: 'warn', lit: 0, life: o.life ?? 900, hits: 0, w: v === 't' ? 24 : 20, h: v === 't' ? 92 : 44, dmg: o.dmg ?? 0.3 }; e.glass.push(g); if (g.warn > 0) F.rune(x, y, g.warn, { w: g.w + 4 });
  const live = e.glass.filter((q) => q.st !== 'break'), most = o.most ?? 6; if (live.length > most) crackGlass(e, F, live.find((q) => q !== g && q.st === 'stand') || live[0]); return g;
}
export const standing = (e, v) => e.glass.filter((g) => g.st === 'stand' && (!v || g.v === v));
export function crackGlass(e, F, g, n = 9) { if (g.st === 'break') return; g.st = 'break'; g.t = 0; F.sfx('candle'); chips(e, F, g.x, g.y - g.h * 0.5, g.v === 't' ? n + 8 : n, 5); }
export function tickGlass(e, F) {
  const ab = F.atkBox(), p = F.p;
  for (const g of e.glass) { g.t++; if (g.lit > 0) g.lit--;
    if (g.st === 'warn') { if (g.t >= g.warn) { g.st = 'rise'; g.t = 0; F.sfx('glint'); dust(e, g.x, g.y); } }
    else if (g.st === 'rise') { if (g.t < 9) zap(e, F, [g.x - g.w, g.y - g.h * 0.8, g.w * 2, g.h * 0.8], g.dmg, g.x); if (g.t >= 12) { g.st = 'stand'; g.t = 0; } }
    else if (g.st === 'stand') { if (g.t > g.life) crackGlass(e, F, g); else if (ab && p.atk && g.rung !== p.atk && F.overlap(ab, [g.x - g.w, g.y - g.h, g.w * 2, g.h])) { g.rung = p.atk; g.lit = 8; g.hits++; F.sfx('glint'); chips(e, F, g.x + sign(p.x - g.x) * 8, g.y - 28, 2, 3); if (e.onGlass) e.onGlass(g); } } }
  e.glass = e.glass.filter((g) => g.st !== 'break');
}
export function drawGlass(e, B, t) { for (const g of e.glass) { if (g.st === 'warn') continue; const old = g.st === 'stand' && g.life - g.t < 80 && (t & 4), n = 'gl_' + g.v; B.put(g.st === 'rise' ? (g.t < 4 ? n + '_up0' : g.t < 8 ? n + '_up1' : n + '_hot') : g.lit > 0 || old || (g.hot && (t >> 2) & 1) ? n + '_hot' : n, g.x + (g.shake && (t & 2) ? 1 : 0), g.y); } }

void hypot;
