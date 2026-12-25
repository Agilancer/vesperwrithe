// The Kite-knight (a new kind; painted by tools/art/foes/redo/kiteknight/kiteknight.mjs). He is moored by a long line to a winch on
// the stones and hangs on the wind under a war-kite, off to one side of you and out of reach. Up there a blade only rings off his lance
// and swings him out on his line; a spell or a shot finds him, and a blade too, in the moment he goes by you level. What brings him down is the Heel: a boot on the sail breaks
// the cross-spar (so does fire), and he comes down in it and is a man on one knee in a net, open to everything, until he gets the
// sail up over his head again and the wind has him back.
//   stoop   he hangs back on the strap, the kite's nose up and his lance drawn (held, with its glint); then he lies along the wind and comes
//           down across you, level at the height of your shins, and up on the far side. Go over the lance: the sail is right behind it, at the
//           height of a jump. Hurt, he comes round and straight back again, once, with the same tell
//   gale    when you are under him: he hauls the sail square, holds it, and beats the wind out of it at you. It hurts nobody. It moves you, off a
//           ledge if you let it, to where the stoop will be; crouch and it goes over you
import { fresh, boxes } from './_lycans.js';

const LINE = 300, HOVER = 46, SAIL = ['#8c1c2c', '#5c1426', '#c23b3b', '#8a6436'], ROPE = '#7a5038', DARK = '#140d1f';
const FREE = /^(idle|turn)$/, AIR = /^(idle|turn|aim|dive|flare|skim|pull|rise|over|gale|clang)$/, LOW = /^(crash|down|reel|gather)$/;
const play = (e, F, anim) => { e.state = anim; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); };
const since = (e) => e.t - (e.st0 || 0);
const free = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; e.run = null; play(e, F, 'idle'); };
const loose = (e, k = 0.86) => { e.vx *= k; e.vy *= k; };
// where there is air for him: nothing solid at his boots, his belt or the head of the kite
const open = (F, x, y) => x > 26 && x < F.G.rw - 26 && !F.solid(x, y - 4) && !F.solid(x, y - 50) && !F.solid(x - 14, y - 110) && !F.solid(x + 14, y - 110);
const moored = (e, x, y) => { const p = e.post; if (!p) return [x, y]; const dx = x - p.x, dy = y - 40 - p.y, d = Math.hypot(dx, dy); return d <= LINE ? [x, y] : [p.x + (dx / d) * LINE, p.y + 40 + (dy / d) * LINE]; };
function go(e, F, x, y, a = 0.09, m = 1.9) { const [tx, ty] = moored(e, x, y), d = Math.hypot(tx - e.x, ty - e.y); if (d < 5) { loose(e, 0.8); F.move(e); } else F.fly(e, tx, ty, a, Math.min(m, 0.35 + d / 26)); }
const height = (e, F) => { const p = F.p, g = F.floorAt(p.x, p.y - 4, p.y + 90); return Math.min(p.y, g ?? p.y) - HOVER; };

// ---- the stoop: the way of it worked out before he goes: down to the stones you stand on, level across you, up on the far side
function plan(e, F) {
  const p = F.p, yb = F.floorAt(p.x, p.y - 6, p.y + 60); if (yb === null) return null;
  const s = Math.sign(p.x - e.x) || e.face, R = Math.max(104, Math.min(190, Math.abs(p.x - e.x))), H = Math.max(24, yb - e.y), x0 = e.x, xb = x0 + s * R, at = (x) => { const u = Math.min(1.15, Math.abs(x - xb) / R), q = Math.max(0, (u - 0.24) / 0.76); return yb - H * q ** 1.35; };
  for (let k = 0.1; k <= 1.75; k += 0.12) { const x = x0 + s * R * k, y = at(x); if (F.solid(x, y - 20) || F.solid(x, y - 46) || F.solid(x + s * 40, y - 20)) { if (k < 1.02) return null; } }
  return { s, R, xb, yb, at, far: x0 + s * R * 2 };
}
// how he lies, from the dive to the climb, and how far below his own feet the point is in each (the painter's `tip`)
const POSE = [['dive', -1], ['flare', 0], ['flare', 1], ['flare', 2], ['flare', 3], ['skim', -1], ['pull', 0], ['pull', 1], ['pull', 2], ['rise', -1]], TIPS = [25, 18, 10, 1, -8];
function stoop(e, F) {
  const r = e.run, u = ((e.x - r.xb) * r.s) / r.R, v = Math.min(4.2, 2 + since(e) * 0.12 + (e.sped || 0)), nx = e.x + r.s * v, ny = r.at(nx), slope = (ny - e.y) / v;
  // his lance is laid by his height: as steep as keeps its point off the stones, level along the bottom, and up after him; a step at a time
  const up = r.yb - ny; let w = 5; if (slope > 0.12) { for (w = 0; w < 5; w++) if (TIPS[w] + 8 <= up) break; } else if (slope < -0.05) w = Math.min(9, 5 + Math.ceil((Math.atan(-slope) * 57.3) / 9));
  r.w = r.w === undefined ? 0 : w > r.w ? r.w + 1 : w < r.w ? r.w - 1 : r.w; const [clip, fr] = POSE[r.w]; if (e.anim !== clip) { const at = e.at; F.anim(e, clip, true); e.at = at % 12; if (clip === 'skim') F.sfx('dash'); } if (fr >= 0) e.at = fr * 4;
  if (F.solid(nx + r.s * 22, ny - 24)) return level(e, F); e.vx = r.s * v; e.vy = ny - e.y; e.x = nx; e.y = ny;
  if (clip === 'skim' && e.t % 3 === 0) F.spawnFx('dust', e.x - r.s * 16, r.yb);
  const b = F.an(e).strikes; if (b && !e.hd && F.p.state !== 'heel') for (const q of b[F.frame(e)] || []) if (F.strike(e, q)) { e.hd = true; break; }
  if (u > 0.92 || since(e) > 150) level(e, F);
}
function level(e, F) { e.vx *= 0.7; e.vy *= 0.5; play(e, F, 'over'); }
function aim(e, F) { e.face = Math.sign(F.dx(e)) || e.face; play(e, F, 'aim'); F.sfx('creak'); }

// ---- the gale
function gale(e, F) {
  const i = F.frame(e), p = F.p; go(e, F, e.x, e.y, 0.05, 0.6); if (fresh(e, F) === 2) { F.sfx('dash'); F.shake(2); } if (i < 2 || i > 5) return;
  const d = (p.x - e.x) * e.face, dy = p.y - 26 - (e.y - 50); if (d < -14 || d > 210 || Math.abs(dy) > 110 || p.dead) return;
  const flat = p.state === 'crouch' || p.state === 'slide', v = e.face * (1.9 - d / 210) * (flat ? 0 : p.onGround ? 1 : 0.5), nx = p.x + v; if (v && !F.solid(nx + 7 * e.face, p.y - 8) && !F.solid(nx + 7 * e.face, p.y - 40)) p.x = nx;
}

// ---- the sail goes
function snap(e, F) { F.releaseToken(e); e.tg = null; e.run = null; e.falls = (e.falls || 0) + 1; e.vx = -e.face * 0.6; e.vy = -1.2; play(e, F, 'snap'); F.sfx('squeal'); F.sfx('knock'); F.shake(3); F.debris(e.x, e.y - 96, 12, SAIL); }
// down through the air to the first floor under him, or out of the room
function plummet(e, F, then) {
  e.vy = Math.min(6.4, e.vy + 0.3); const y = e.y + e.vy, f = F.floorAt(e.x, e.y - 6, y + 2); if (e.vx && !F.solid(e.x + e.vx * 6, e.y - 20)) e.x += e.vx;
  if (f !== null) { e.y = f; e.vx = e.vy = 0; then(); return; } e.y = y; if (e.y > F.G.rh + 180) F.gone(e);
}

export default {
  kind: 'kiteknight', name: 'Kite-knight',
  fresh: { name: 'Kite-knight', family: 'sky', areas: ['ramparts'], hp: 40, atk: 12, def: 2, xp: 30, gold: [6, 16], w: 12, h: 60, fly: true, spawn: 'place', touch: 0.4, weak: ['fire', 'storm'], resist: ['wind'], turns: false, straight: true },
  stats: { bits: SAIL },
  init(e, F) {
    e.anchored = true; const f = F.floorAt(e.x, e.y - 24, e.y + 330); e.post = f === null ? null : { x: e.x, y: f, turn: 0 }; e.y = Math.min(e.y, (f ?? e.y) - HOVER); e.cd = F.irnd(50, 90); e.galeCd = F.irnd(120, 240); e.side = F.dx(e) > 0 ? -1 : 1; boxes(e, F);
    // up in the air the sail is a part of him too: a boot on it counts
    const body = Object.getOwnPropertyDescriptor(e, 'box').get, both = [0, 0, 0, 0];
    Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { const b = body(), an = F.an(e), s = an && an.sail && an.sail[F.frame(e)]; if (!s || e.dying) return b; const x0 = e.x + (e.face > 0 ? s[0] : -s[0] - s[2]), y0 = e.y + s[1]; both[0] = Math.min(b[0], x0); both[1] = Math.min(b[1], y0); both[2] = Math.max(b[0] + b[2], x0 + s[2]) - both[0]; both[3] = Math.max(b[1] + b[3], y0 + s[3]) - both[1];
      if (e.state === 'stoop' && F.p.state === 'heel') { if (e.face > 0) both[2] = Math.max(both[2], e.x + 58 - both[0]); else { const r = both[0] + both[2]; both[0] = Math.min(both[0], e.x - 58); both[2] = r - both[0]; } } return both; } });   // (and a boot on the lance as he comes: it drives the point into the stones, and that does it too)
    play(e, F, 'idle');
  },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state, done = F.done(e); if (e.galeCd > 0) e.galeCd--; const d0 = e.post ? Math.hypot(e.x - e.post.x, e.y - e.post.y) : 0;
    e.harmless = !/^stoop$/.test(s);
    if (s === 'snap') { plummet(e, F, () => { play(e, F, 'crash'); F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x - 12, e.y); F.spawnFx('dust', e.x + 14, e.y); }); if (e.state === 'snap' && e.anim === 'snap' && done) F.anim(e, 'drop', true); }
    else if (s === 'crash') { if (done) { e.up = e.t + Math.max(120, 190 - e.falls * 14); play(e, F, 'down'); } }
    else if (s === 'down' || s === 'reel') { if (s === 'reel' && done) play(e, F, 'down'); if (e.t >= e.up) { F.face(e); play(e, F, 'gather'); F.sfx('creak'); } }
    else if (s === 'gather') { const i = fresh(e, F); if (i === 2) { F.sfx('dash'); F.spawnFx('dust', e.x, e.y); } if (i === 3) { e.vy = -3.2; } if (done) { e.vy = -2.6; free(e, F, F.irnd(70, 100)); } }
    else if (s === 'aim') {
      const i = fresh(e, F); { const y = (F.floorAt(p.x, p.y - 6, p.y + 60) ?? p.y) - 78; go(e, F, e.x - e.face * 14, open(F, e.x, y) ? y : e.y, 0.12, 1.5); } if (i === 1) F.telegraph(e, 'heavy', 22, { hold: false, tip: [24, -52] }); if (i === 3) { e.run = plan(e, F); if (!e.run) return free(e, F, 24); }
      if (done) { e.run = e.run || plan(e, F); if (!e.run) return free(e, F, 24); play(e, F, 'dive'); e.state = 'stoop'; F.sfx('swingHeavy'); }
    }
    else if (s === 'stoop') stoop(e, F);
    else if (s === 'over') { loose(e, 0.9); F.move(e); if (done) { e.side = Math.sign(e.x - p.x) || e.face; F.releaseToken(e); if (e.hp < e.hpMax * 0.5 && !e.again && Math.abs(F.dx(e)) > 80 && !p.dead && plan(e, F) && F.claimToken(e, 1, 200, 'melee')) { e.again = 1; aim(e, F); } else { e.again = 0; free(e, F, F.irnd(84, 130)); } } }
    else if (s === 'gale') { gale(e, F); if (e.state === 'gale' && done) { free(e, F, 8); e.galeCd = F.irnd(260, 380); } }
    else if (s === 'clang') { loose(e, 0.92); F.move(e); if (done) free(e, F, Math.min(e.cd || 0, 36)); }
    else hang(e, F);
    if (e.post && !LOW.test(e.state)) { const d1 = Math.hypot(e.x - e.post.x, e.y - e.post.y); e.post.turn += d1 - d0; }
  },
  hit(e, dmg, a, F) {
    if (!a || a.quiet) return;
    if (AIR.test(e.anim)) {
      const boot = F.p.state === 'heel' && a.cls === 'crush' && !a.el; if (boot || a.el === 'fire') { if (e.hp > dmg) snap(e, F); return; }
      if (a.el || a.cls === 'shoot' || a.cls === 'throw' || a.soft || a.echo) return;
      if (e.state === 'stoop' && /^(flare|skim|pull)$/.test(e.anim)) return;   // as he goes by he is a man lying along the ground, and a blade that meets him bites
      if (e.state !== 'stoop') { e.vx = (Math.sign(e.x - F.p.x) || 1) * 3; e.vy = -1.4; if (FREE.test(e.state)) play(e, F, 'clang'); } e.rung = (e.rung || 0) + 1; if (e.rung === 2 && !F.G.msg) F.teach('sail', 'A BLADE ONLY SWINGS HIM ON HIS LINE. JUMP, AND IN THE AIR DOWN + ' + F.label('jump') + ': A BOOT ON THE SAIL BRINGS HIM DOWN.'); F.sfx('clang'); return false;   // steel on ash: he swings out on his line
    }
    if (e.state === 'down') play(e, F, 'reel'); if (e.up) e.up -= 9;   // (beaten on, he is up the sooner)
  },
  die(e, F) {
    F.releaseToken(e); e.harmless = true; const air = !LOW.test(e.anim); e.vx = 0;
    // the kite goes away down the wind without him
    const s = -e.face; F.shoot(e, { x: e.x - 6 * e.face, y: e.y - (air ? 66 : 20), vx: s * 0.5, vy: -0.9, r: -99, dmg: 0, life: 170, ghost: true, pierce: true, token: true, flip: e.face < 0, frames: [0, 1, 2].map((i) => `rd_kiteknight_s_loose_${i}`), dur: 7, think(q) { q.vx += s * 0.016; q.vy = -0.9 + Math.sin(q.t * 0.06) * 0.5 - q.t * 0.004; } });
    if (air) { e.vy = -1; e.low = false; F.anim(e, 'drop', true); } else { e.low = true; F.anim(e, 'death', true); e.at = 11; } return true;
  },
  dieThink(e, F) {
    if (!e.low) { plummet(e, F, () => { e.low = true; F.anim(e, 'death', true); e.at = 11; F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x, e.y); }); return; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    const q = e.post; if (q) {
      const px = Math.round(sx + q.x - e.x), py = Math.round(sy + q.y - e.y), an = F.an(e), r = an && an.ring && an.ring[F.frame(e)]; F.drawFrame(ctx, { atlas: e.atlas, kind: e.kind, face: 1, x: q.x, y: q.y }, `rd_kiteknight_s_winch_${(((Math.round(q.turn / 7)) % 4) + 4) % 4}`, px, py);
      if (r && !e.dying) line(ctx, px, py - 19, Math.round(sx + r[0] * e.face), Math.round(sy + r[1]), Math.max(2, Math.min(34, (LINE - Math.hypot(e.x - q.x, e.y - q.y)) * 0.16)) * (LOW.test(e.anim) ? 0.4 : 1));
    }
    F.drawAnim(ctx, e, sx, sy);
    if (e.anim === 'gale' && F.frame(e) >= 2 && F.frame(e) <= 5) wind(ctx, e, sx, sy);
  },
};
// on the wind, off to one side of you: he keeps his place, turns when you have gone by, and picks his moment
function hang(e, F) {
  const p = F.p; if (e.anim === 'turn') { loose(e); F.move(e); if (F.done(e)) { e.face = -e.face; play(e, F, 'idle'); } return; }
  if (p.dead || !F.seen(e, 60)) { const h = e.post; go(e, F, h ? h.x : e.x, (h ? h.y : e.y) - HOVER, 0.05, 0.9); return; }
  if ((p.x - e.x) * e.face < -14) { play(e, F, 'turn'); return; }
  let x = p.x + e.side * 128; const y = height(e, F) + Math.sin(e.t * 0.05) * 5, [mx] = moored(e, x, y); if (!open(F, x, y) || Math.abs(mx - x) > 60) { const o = p.x - e.side * 128, [ox] = moored(e, o, y); if (open(F, o, y) && Math.abs(ox - o) <= 60) { e.side = -e.side; x = o; } } go(e, F, x, y);
  if (--e.cd > 0) return; const d = Math.abs(p.x - e.x), off = e.post && Math.abs(p.x - e.post.x) > LINE + 40; if (off) { e.cd = 20; return; }
  if (d < 100 && e.galeCd <= 0 && p.onGround && p.y > e.y - 80 && F.claimToken(e, 1, 90, 'ranged')) { F.face(e); play(e, F, 'gale'); F.telegraph(e, 'glint', 20, { hold: false, tip: [6, -96] }); return; }
  if (d > 54 && d < 230 && p.onGround && plan(e, F) && F.claimToken(e, 1, 200, 'melee')) return aim(e, F); e.cd = 12;
}
// the line: a pixel of hemp and its dark, hanging as slack as there is of it to spare
function line(ctx, x0, y0, x1, y1, sag) {
  const low = Math.max(y0 + 17, y1);   // (it lies along the stones the winch stands on)
  const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.1 + sag)), run = []; let r = null; for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.min(low, Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t))); if (r && r[1] === y) { r[0] = Math.min(r[0], x); r[2] = Math.max(r[2], x); } else run.push(r = [x, y, x]); }
  ctx.fillStyle = DARK; for (const [a, y, b] of run) ctx.fillRect(a, y + 1, b - a + 2, 1); ctx.fillStyle = ROPE; for (const [a, y, b] of run) ctx.fillRect(a, y, b - a + 1, 1);
}
// what he beats out of the sail: long strokes low and high, each with its own pace, thinning as they go
const GUST = ['#8f98b5', '#cfd6e6', '#5c6484'];
function wind(ctx, e, sx, sy) { const t = since(e) - 23; for (let i = 0; i < 11; i++) { const j = (i * 7) % 11, k = t * (6.2 + (i % 3) * 1.2) - j * 12.4; if (k < 0) continue; const q = k % 200, l = Math.round(30 - q * 0.1), y = Math.round(sy - 98 + i * 11 + q * 0.09); if (l < 5) continue; const x = Math.round(sx + e.face * (10 + q)); ctx.fillStyle = GUST[q > 130 ? 2 : i % 2]; ctx.fillRect(e.face > 0 ? x : x - l, y, l, 1); ctx.fillStyle = GUST[q > 90 ? 2 : 0]; ctx.fillRect(e.face > 0 ? x + 7 : x - l + 7, y + 1, l - 14, 1); } }
