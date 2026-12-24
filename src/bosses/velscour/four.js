// The fourth: ALL FOUR OF HIM. He was told there was only one of him. There are four now, on one heap, on necks like wells, and
// they do not agree. Each has a quarter of its own life and a way of its own:
//   the Calm one      (he has the crown) looks at the floor, and his look crosses it, burning: jump it. It tires him
//   the Cross one     rears to the lamps over you, and bites where you stood. His teeth stay in the floor
//   the Raging one    leans out and breathes fire down before him: under his chin and behind him it is cool. He coughs after it
//   the Weeping one   hangs over you and weeps black glass; where a tear falls a stand of it comes up. Then he must blow his nose
// A head that bites down on standing glass has the worse of it. When half of them are gone the rest do not wait their turn.
// WHOSE TURN IT IS: he comes forward and is lit; the others draw back out of his way and go a step darker (o0 .. o3, neckd).
import { go, zap, raise, standing, crackGlass, chips, dust, fx, clip, share, VIO, A1 } from './kit.js';
import { linger } from '../../state.js';
const { sin, cos, abs, sign, max, min, round, floor, PI, hypot } = Math;
const A = 'boss_spire_four', ROOT = [[-140, -72], [-52, -112], [48, -114], [136, -74]], REST = [[-204, -178], [-80, -244], [84, -250], [212, -172]], N = 4;
const FELL = ['THAT WAS THE CLEVER ONE.', 'HE NEVER LIKED YOU.', 'GOOD. HE SHOUTED.', 'AT LAST, SOME PEACE.'];
const QUIP = { 0: 'I SAID LEFT.', 1: 'MOVE YOUR HEAD, I CANNOT SEE HIM.', 2: 'IT IS MY TURN!', 3: 'NOBODY ASKS ME.' };

export const four = {
  name: 'All Four of Velscour', atlas: A, share: 0.22, tall: 330,
  enter(e, F) { e.x = e.m; e.y = e.fl; e.face = 1; e.oy = 0; e.hide = false; e.crackN = 0; go(e, 'four'); e.wait = 40; e.turn = 0; e.said = 0; e.look = null;
    e.hs = REST.map(([x, y], i) => ({ i, x: e.m + x, y: e.fl + y, vx: 0, vy: 0, hp: e.hpMax / N, st: 'idle', tm: 0, fr: 0, flip: x < 0, dead: false, spent: false })); const q = e.hpMax - (e.hp0 || 0); void q; if (e.hp < e.hpMax) { const k = e.hp / e.hpMax; for (const h of e.hs) h.hp *= k; } },
  scene(e, F) { if (!e.hs) four.enter(e, F); e.look = null; e.hs.forEach((h) => { h.hot = 0; if (!h.dead) { h.st = 'idle'; h.tm = 0; idle(e, F, h); h.fr = e.jaw > 3 && (e.t >> 4) % N === h.i ? 1 : 0; settle(h, 0.05); } }); },
  swell(e, t) { if (!e.hs) return; e.hs.forEach((h) => { h.fr = 5; h.st = 'idle'; h.tx = e.m + REST[h.i][0] * 0.5; h.ty = e.fl - 150 - 30 * h.i + sin(t * 0.7 + h.i) * 12; settle(h, 0.06); }); },
  felled(e, t) { e.look = null; if (!e.hs) return; e.hs.forEach((h) => { h.hot = 0; const up = h.said && e.t - h.said < 5; h.fr = h.jaw > 3 ? 1 : up ? 0 : 6; h.tx = e.m + REST[h.i][0] * 1.05; h.ty = e.fl - (up ? 96 : 62); settle(h, up ? 0.05 : 0.03); }); void t; },
  open: (e) => { const h = e.hs && e.hs.find((q) => q.spent && !q.dead); return h ? [h.x, h.y] : null; },
  rate(e) { const h = e.hit; return h && h.spent ? 1.25 : 0.7; },
  hit(e, dmg, F) {   // the head he struck has it; when its quarter is gone it is gone
    const h = e.hit; if (!h) return; const d = min(dmg, h.hp); h.hp -= d; h.hurt = 10; if (h.hp <= 0.5 && !h.dead) { h.dead = true; h.st = 'dead'; h.tm = 0; h.hp = 0; F.sfx('groan'); F.sfx('slam'); F.shake(12); F.freeze(8); chips(e, F, h.x, h.y, 12, 6); if (e.look && e.look.h === h) e.look = null; const left = e.hs.filter((q) => !q.dead); if (left.length) { const w = left[floor(Math.random() * left.length)]; w.fr = 1; say(F, FELL[h.i], w); } }
    return e.hs.reduce((a, q) => a + q.hp, 0);
  },
  think(e, F, tm) {
    const p = F.p, live = e.hs.filter((h) => !h.dead), busy = live.filter((h) => h.st !== 'idle'), few = live.length <= 2; void tm;
    if (--e.wait <= 0 && (busy.length === 0 || (few && busy.length === 1 && busy[0].spent))) { const o = live.filter((h) => h.st === 'idle' && h.i !== e.lastH), h = o.length ? o[floor(Math.random() * o.length)] : live.find((q) => q.st === 'idle'); if (h) { h.st = 'act'; h.tm = 0; h.spent = false; e.lastH = h.i; e.wait = few ? 26 : 40; if (++e.said % 4 === 2 && live.length > 1) say(F, QUIP[h.i], h); } }
    room(e); for (const h of e.hs) { h.tm++; if (h.hurt > 0) h.hurt--; if (h.dead) { h.fr = 6; h.tx = e.m + ROOT[h.i][0] * 1.7; h.ty = e.fl - 40; settle(h, 0.03); if (h.y > e.fl - 46 && !h.down) { h.down = 1; F.sfx('thud'); F.shake(6); dust(e, h.x, e.fl); } continue; } if (h.st === 'idle') { idle(e, F, h); settle(h, 0.045); } else ACT[h.i](e, F, h, h.tm, p); if (h.hurt > 4 && h.fr < 3) h.fr = 5; }
    const M = F.G.msg; if (M && M.of && e.hs.includes(M.of)) { M.x = M.of.x; M.y = over(M.of); }   // (what a head says goes about with it)
    // whichever of them his blade is nearest
    let b = null, m = 1e9; for (const h of live) { const d = hypot(h.x - p.x, (h.y - (p.y - 30)) * 1.1) - (h.spent ? 30 : 0); if (d < m) { m = d; b = h; } } e.hit = b; e.box = b ? [b.x - 46, b.y - 52, 92, 108] : [e.m - 60, e.fl - 120, 120, 120]; e.x = e.m;
  },
  draw(e, B, F, tint) {
    const C = (n) => clip(e, F, n, A), nk = C('neck'), nb = C('neckb'), hp = C('heap'), T = (h) => tint || (h.hurt === 10 ? 'hit1' : null); if (!nk || !e.hs) return;
    const c = B.ctx, V = F.G, cut = () => { c.save(); c.beginPath(); c.rect(0, 0, V.ww || V.vw, e.fl + 3 - B.oy); c.clip(); };
    const act = e.hs.some((h) => !h.dead && h.st === 'act'), off = (h) => act && h.st === 'idle' && !h.dead && h.fr < 2 && !tint, no = C('neckd'), nh = C('neckh');
    B.put('shade3', e.m, e.fl); cut(); for (const k of [1, 2, 0, 3]) { const h = e.hs[k]; neck(e, B, h, off(h) ? no : h.spent || h.hurt > 6 ? nb : nk, nh, tint, C('n' + k)); } c.restore(); B.pose(hp, [0, 1, 0, 1][(e.t >> 4) & 3], e.m, e.fl, false, tint, A);
    // (what hangs under a head that is down lies on the floor: it does not go through the face of it)
    cut();
    for (const h of [...e.hs].sort((a, b) => (b.dead - a.dead) || ((a.st === 'act') - (b.st === 'act')) || ORD[a.i] - ORD[b.i])) B.pose(C((off(h) ? 'o' : 'n') + h.i), h.fr, h.x, h.y, h.flip, T(h), A); c.restore();
    if (e.look) { const L = e.look, h = L.h, q = C('n0'), g = q && q.eye ? q.eye[h.fr] : [30, -8], ex = h.x + (h.flip ? -g[0] : g[0]), ey = h.y + g[1], n = max(1, round(hypot(L.x - ex, L.y - ey) / 5)), t = e.t;
      // a thread of light, broken, from the iris to the floor: it is not that which burns, it is where it falls
      for (let i = 0; i < n; i++) if ((i + (t >> 1)) % 5 < (L.on ? 4 : 3)) { const k = i / n, w = L.on ? 2 : 1; B.rect(ex + (L.x - ex) * k, ey + (L.y - ey) * k, w, 4, VIO[L.on ? 4 : 3]); }
      B.rect(ex - 2, ey - 2, 4, 4, VIO[5]); if (L.on) { for (const [d, k] of [[-9, 0], [9, 1], [0, 2]]) B.put('lick' + ((t >> 2) + k & 3), L.x + d, L.y, !!(k & 1)); B.rect(L.x - 13, L.y - 5, 26, 4, VIO[4]); B.rect(L.x - 9, L.y - 8, 18, 6, VIO[5]); } }
  },
  head: (e) => [e.hs && e.hs.find((h) => !h.dead) ? e.hs.find((h) => !h.dead).x : e.m, e.fl - 280],
};
const ORD = { 1: 0, 2: 1, 0: 2, 3: 3 };
const over = (h) => h.y - 66;
const say = (F, text, h) => { F.G.msg = { text, t: 0, x: h.x, y: over(h), life: linger(text.length, 130), lord: true, of: h }; };
// a head goes where it means to on a spring; k: how hard
function settle(h, k, damp = 0.82) { h.vx = (h.vx + (h.tx - h.x) * k) * damp; h.vy = (h.vy + (h.ty - h.y) * k) * damp; h.x += h.vx; h.y += h.vy; }
function idle(e, F, h) { const [x, y] = REST[h.i], t = e.t * 0.03 + h.i * 1.9; h.tx = e.m + x + sin(t) * 12; h.ty = e.fl + y + sin(t * 1.7) * 8; h.fr = 0; h.flip = F.p.x < h.x - 8; h.spent = false;
  if (h.rx !== undefined) { h.tx = h.rx + sin(t) * 5; h.ty -= h.ry; } }   // (they make room for the one whose turn it is)
// where the ones whose turn it is not have to be so as to be clear of the one whose turn it is: each on the side it was on, so
// far off him, and so far from one another; over the top of him to the other side if there is no more room on its own
function room(e) {
  const a = e.hs.find((h) => !h.dead && h.st !== 'idle'), L = e.hs.filter((h) => !h.dead && h.st === 'idle'); if (!a) { for (const h of L) h.rx = h.sd2 = undefined; return; }
  const w = a.spent ? 196 : 184, base = (h) => e.m + REST[h.i][0]; for (const h of L) if (!h.sd2) h.sd2 = base(h) < a.x ? -1 : 1;
  for (const s of [-1, 1]) { let lim = a.x + s * w; for (const h of L.filter((q) => q.sd2 === s).sort((p, q) => s * (base(p) - base(q)))) { const x = s < 0 ? min(base(h), lim) : max(base(h), lim); if (abs(x - e.m) > 440) { h.sd2 = -s; continue; } h.rx = x; h.ry = abs(x - a.x) < 250 ? 40 : 0; lim = x + s * 118; } }
}
const free = (h) => { h.hot = 0; h.st = 'idle'; h.tm = 0; h.spent = false; h.lock = null; };
// spent: it hangs where he can get at it
const droop = (e, F, h, n, t0, fr = 0) => { const t = h.tm - t0; h.spent = true; h.fr = fr; h.tx = F.clamp(h.hx ?? h.x, e.m - 330, e.m + 330); h.ty = e.fl - 80 + sin(t * 0.12) * 4; settle(h, 0.07); if (t > n) free(h); };
const ACT = [
  // the look: a thread of light first, that lies still where it will begin
  (e, F, h, t, p) => { const s = h.dir || (h.dir = p.x < e.m ? 1 : -1); if (t === 1) { h.dir = p.x < h.x ? (Math.random() < 0.5 ? 1 : -1) : (Math.random() < 0.5 ? 1 : -1); h.a = F.clamp(p.x - h.dir * 190, 60, F.G.rw - 60); F.sfx('glint'); }
    if (t === 1) h.lead = h.dir > 0 ? (h.a - 104 >= e.m - 330 ? 1 : -1) : h.a + 104 <= e.m + 330 ? 1 : -1; const at = e.look && e.look.h === h ? e.look.x : h.a; h.tx = F.clamp(at - h.dir * h.lead * 104, e.m - 330, e.m + 330); h.ty = e.fl - 200; h.flip = h.dir * h.lead < 0; void s; if (t < 44) { h.fr = 3; e.look = t > 12 ? { h, x: h.a, y: e.fl - 2 } : null; if (t === 14) { F.rune(h.a, e.fl, 30, { w: 20 }); } settle(h, 0.05); return; }
    if (t < 44 + 116) { const L = e.look || (e.look = { h, x: h.a, y: 0 }); L.on = true; L.h = h; L.x += h.dir * 3.5; L.y = F.floorAt(L.x, e.fl - 40, e.fl + 4, false) ?? e.fl; h.fr = 4; if ((t - 44) % 5 === 0) { fx(e, 'lick', L.x - h.dir * 10, L.y); F.sfx('candle'); } if (t === 44) { F.sfx('cast'); F.shake(3); } zap(e, F, [L.x - 11, L.y - 30, 22, 30], 0.42, L.x - h.dir * 6); settle(h, 0.05); if (L.x < 30 || L.x > F.G.rw - 30) h.tm = 160; return; }
    if (e.look && e.look.h === h) e.look = null; if (t === 160 || h.hx === undefined) h.hx = F.clamp(p.x + (p.x < e.m ? 40 : -40), e.m - 300, e.m + 300); droop(e, F, h, 84, 160); if (h.st === 'idle') { h.hx = undefined; h.dir = 0; } },
  // the bite
  (e, F, h, t, p) => { if (t < 40) { h.fr = 3; if (t < 26) { h.lock = F.clamp(p.x, e.m - 420, e.m + 420); } h.flip = h.lock < e.m; h.tx = h.lock + (h.flip ? 74 : -74); h.ty = e.fl - 268; settle(h, 0.07); if (t === 26) { F.rune(h.lock, F.p.y > e.fl - 60 ? e.fl : p.y, 14, { w: 88 }); F.telegraph(e, 'heavy', 14, { hold: false, ring: false }); h.y1 = (p.y < e.fl - 60 ? p.y : e.fl) - 76; h.x1 = h.lock + (h.flip ? -1 : 1) * 4; } return; }
    if (t < 49) { const q = (t - 39) / 9; h.fr = t < 48 ? 4 : 7; h.x += (h.x1 - h.x) * q; h.y += (h.y1 - h.y) * q; h.vx = h.vy = 0; if (t > 42) zap(e, F, [h.lock - 46, h.y + 2, 92, 76], 0.54, h.x); if (t === 48) { h.stuck = 78; F.sfx('slam'); F.shake(10); F.freeze(3); fx(e, 'ruin', h.lock, e.fl, { s: 0 }); chips(e, F, h.lock, e.fl - 6, 8, 5, 'lump'); const g = standing(e).find((q2) => abs(q2.x - h.lock) < 50); if (g) { crackGlass(e, F, g); h.stuck = 128; h.hp = max(1, h.hp - e.hpMax / N * 0.2); e.hp = max(2, e.hs.reduce((a, q2) => a + q2.hp, 0)); h.hurt = 10; F.sfx('groan'); F.number(h.x, h.y - 70, 'OW', '#e09af0', true); } } return; }
    h.spent = true; h.fr = h.stuck > 100 && t < 64 ? 5 : t % 30 > 20 ? 4 : 7; h.tx = h.x1 + sin(t * 0.9) * (t % 30 < 12 ? 4 : 0); h.ty = h.y1; settle(h, 0.2, 0.6); if (t % 30 === 0) { F.sfx('clank'); chips(e, F, h.lock, e.fl - 4, 2, 3, 'lump'); } if (t > 49 + h.stuck) free(h); },
  // the fire
  (e, F, h, t, p) => { if (t === 1) { h.sd = p.x < e.m ? -1 : 1; F.sfx('groan'); } h.flip = h.sd < 0; const reach = () => F.clamp(p.x - h.sd * 96, e.m - 380, e.m + 380);
    if (t < 50) { h.fr = t < 20 ? 3 : t < 34 ? 7 : 8; h.hot = t > 12 ? min(4, (t - 12) >> 3) : 0; h.tx = reach(); h.ty = e.fl - 176; settle(h, 0.05); if (t === 28) F.telegraph(e, 'heavy', 22, { hold: false, ring: false }); if (t > 14 && t < 40 && t % 4 === 0) fx(e, 'spit', h.x + h.sd * F.rnd(34, 52), h.y + F.rnd(26, 44), { life: 12, vy: -0.5, vx: h.sd * 0.6 }); return; }
    if (t < 50 + 84) { h.fr = 4; h.hot = 4; h.tx += h.sd * 0.55; h.ty = e.fl - 158; settle(h, 0.04); const x0 = h.x + h.sd * 40, y0 = h.y + 58, L = min(1, (t - 50) / 16); if (t % 9 === 5) { F.sfx('fire'); F.shake(2); } for (let i = 0; i < 2; i++) { const a = F.rnd(0.62, 1.16); fx(e, 'puff', x0, y0, { vx: h.sd * cos(a) * 6.4, vy: sin(a) * 6.4, life: 26, n: (t + i) & 7, roll: 17 + ((t * 7 + i * 5) % 16) }); } if (t % 5 === 0 && L === 1) fx(e, 'spit', h.x + h.sd * F.rnd(60, 176), e.fl, { life: 26 });
      zap(e, F, h.sd > 0 ? [h.x + 46, e.fl - 118, 40, 118 * L] : [h.x - 86, e.fl - 118, 40, 118 * L], 0.44, h.x); if (L === 1) zap(e, F, h.sd > 0 ? [h.x + 70, e.fl - 70, 104, 70] : [h.x - 174, e.fl - 70, 104, 70], 0.44, h.x); return; }
    h.hot = 0; if (t === 134) h.hx = h.x; droop(e, F, h, 80, 134, (t >> 3) & 1); if (h.spent && t % 20 === 0) { F.sfx('step'); fx(e, 'vpuff', h.x + h.sd * 46, h.y + 46, { vx: h.sd, vy: -0.6 }); } },
  // the tears
  (e, F, h, t, p) => { h.flip = p.x < h.x - 30 ? true : p.x > h.x + 30 ? false : h.flip; if (t < 30 + 5 * 30) { h.fr = t < 26 ? 3 : 4; h.tx = F.clamp(p.x + (h.flip ? 26 : -26), e.m - 420, e.m + 420); h.ty = e.fl - 182; h.vx = F.clamp(h.vx, -1.7, 1.7); settle(h, 0.03);
      if (t >= 30 && (t - 30) % 30 === 0) { F.sfx('glint'); const x = h.x + (h.flip ? -34 : 34); F.rune(x, e.fl, 34, { w: 22 }); F.shoot(e, { x, y: h.y + 6, vx: 0, vy: 0.6, g: 0.16, r: 6, dmg: share(e, F, 0.34), life: 200, atlas: A1, frames: ['tear0', 'tear1', 'tear2', 'tear1'], dur: 4, ghost: true, think: (s) => { if (s.y >= e.fl - 6 && !s.dead) { s.dead = true; raise(e, F, s.x, 'abc'[(s.t + t) % 3], { warn: 0, life: 620, dmg: 0.3, most: 7 }); } } }); } return; }
    if (t === 180) h.hx = F.clamp(h.x, e.m - 320, e.m + 320); droop(e, F, h, 84, 180, 0); },
];
// a neck: the wheels of it set along a curve from the heap to the nape, coming at the nape from behind the head whichever way
// it looks. nh: the wheels with fire in them, for the last few while he fills (h.hot: how many)
function neck(e, B, h, nk, nh, tint, head) {
  const [rx, ry] = ROOT[h.i], n0 = head && head.nape ? head.nape[min(h.fr, head.nape.length - 1)] : [-30, 40], s = h.flip ? -1 : 1, x0 = e.m + rx, y0 = e.fl + ry, x3 = h.x + s * n0[0], y3 = h.y + n0[1], d = hypot(x3 - x0, y3 - y0);
  const x1 = x0 + (x3 - x0) * 0.1, y1 = y0 - (h.dead ? 16 : 30 + max(0, 80 - d * 0.3)), turned = (x3 - x0) * s < 0, x2 = x3 - s * (turned ? 60 : 26), y2 = h.dead ? y3 : min(e.fl - 14, y3 + (turned ? 84 : 20)), n = max(6, min(18, round((d + (turned ? 40 : 0)) / 15)));
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, q = t * t * t, k = min(4, floor(t * 5)), hot = h.hot && nh && i > n - 1 - h.hot * 2; B.pose(hot ? nh : nk, k, a * x0 + b * x1 + c * x2 + q * x3, a * y0 + b * y1 + c * y2 + q * y3, h.flip, tint, A); }
}
void sign; void PI; void go;
