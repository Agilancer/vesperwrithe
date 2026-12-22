// The fourth: ALL FOUR OF HIM. He was told there was only one of him. There are four now, on one heap, on necks like wells, and
// they do not agree. Each has a quarter of its own life and a way of its own:
//   the Calm one      (he has the crown) looks at the floor, and his look crosses it, burning: jump it. It tires him
//   the Cross one     rears over you, and bites where you stood. His teeth stay in the floor
//   the Raging one    leans out and breathes fire down before him: under his chin and behind him it is cool. He coughs after it
//   the Weeping one   hangs over you and weeps black glass; where a tear falls a stand of it comes up. Then he must blow his nose
// A head that bites down on standing glass has the worse of it. When half of them are gone the rest do not wait their turn.
import { go, zap, raise, standing, crackGlass, chips, dust, fx, motes, clip, beam, share, VIO, A1 } from './kit.js';
const { sin, cos, abs, sign, max, min, round, floor, PI, hypot } = Math;
const A = 'boss_spire_four', ROOT = [[-140, -72], [-52, -112], [48, -114], [136, -74]], REST = [[-204, -178], [-80, -244], [84, -250], [212, -172]], N = 4;
const FELL = ['THAT WAS THE CLEVER ONE.', 'HE NEVER LIKED YOU.', 'GOOD. HE SHOUTED.', 'AT LAST, SOME PEACE.'];
const QUIP = { 0: 'I SAID LEFT.', 1: 'MOVE YOUR HEAD, I CANNOT SEE HIM.', 2: 'IT IS MY TURN!', 3: 'NOBODY ASKS ME.' };

export const four = {
  name: 'All Four of Velscour', atlas: A, share: 0.22, tall: 330,
  enter(e, F) { e.x = e.m; e.y = e.fl; e.face = 1; e.oy = 0; e.hide = false; e.crackN = 0; go(e, 'four'); e.wait = 40; e.turn = 0; e.said = 0; e.look = null;
    e.hs = REST.map(([x, y], i) => ({ i, x: e.m + x, y: e.fl + y, vx: 0, vy: 0, hp: e.hpMax / N, st: 'idle', tm: 0, fr: 0, flip: x < 0, dead: false, spent: false })); const q = e.hpMax - (e.hp0 || 0); void q; if (e.hp < e.hpMax) { const k = e.hp / e.hpMax; for (const h of e.hs) h.hp *= k; } },
  scene(e, F) { if (!e.hs) four.enter(e, F); e.look = null; e.hs.forEach((h) => { if (!h.dead) { h.st = 'idle'; h.tm = 0; idle(e, F, h); h.fr = e.jaw > 3 && (e.t >> 4) % N === h.i ? 1 : 0; settle(h, 0.05); } }); },
  swell(e, t) { if (!e.hs) return; e.hs.forEach((h) => { h.fr = 5; h.st = 'idle'; h.tx = e.m + REST[h.i][0] * 0.5; h.ty = e.fl - 150 - 30 * h.i + sin(t * 0.7 + h.i) * 12; settle(h, 0.06); }); },
  felled(e, t) { e.look = null; if (!e.hs) return; e.hs.forEach((h) => { const up = h.said && e.t - h.said < 5; h.fr = h.jaw > 3 ? 1 : up ? 0 : 6; h.tx = e.m + REST[h.i][0] * 1.05; h.ty = e.fl - (up ? 96 : 62); settle(h, up ? 0.05 : 0.03); }); void t; },
  open: (e) => { const h = e.hs && e.hs.find((q) => q.spent && !q.dead); return h ? [h.x, h.y] : null; },
  rate(e) { const h = e.hit; return h && h.spent ? 1.25 : 0.7; },
  hit(e, dmg, F) {   // the head he struck has it; when its quarter is gone it is gone
    const h = e.hit; if (!h) return; const d = min(dmg, h.hp); h.hp -= d; h.hurt = 10; if (h.hp <= 0.5 && !h.dead) { h.dead = true; h.st = 'dead'; h.tm = 0; h.hp = 0; F.sfx('groan'); F.sfx('slam'); F.shake(12); F.freeze(8); chips(e, F, h.x, h.y, 12, 6); if (e.look && e.look.h === h) e.look = null; const left = e.hs.filter((q) => !q.dead); if (left.length) { const w = left[floor(Math.random() * left.length)]; w.fr = 1; say(F, FELL[h.i], w); } }
    return e.hs.reduce((a, q) => a + q.hp, 0);
  },
  think(e, F, tm) {
    const p = F.p, live = e.hs.filter((h) => !h.dead), busy = live.filter((h) => h.st !== 'idle'), few = live.length <= 2; void tm;
    if (--e.wait <= 0 && (busy.length === 0 || (few && busy.length === 1 && busy[0].spent))) { const o = live.filter((h) => h.st === 'idle' && h.i !== e.lastH), h = o.length ? o[floor(Math.random() * o.length)] : live.find((q) => q.st === 'idle'); if (h) { h.st = 'act'; h.tm = 0; h.spent = false; e.lastH = h.i; e.wait = few ? 26 : 40; if (++e.said % 4 === 2 && live.length > 1) say(F, QUIP[h.i], h); } }
    for (const h of e.hs) { h.tm++; if (h.hurt > 0) h.hurt--; if (h.dead) { h.fr = 6; h.tx = e.m + ROOT[h.i][0] * 1.7; h.ty = e.fl - 40; settle(h, 0.03); if (h.y > e.fl - 46 && !h.down) { h.down = 1; F.sfx('thud'); F.shake(6); dust(e, h.x, e.fl); } continue; } if (h.st === 'idle') { idle(e, F, h); settle(h, 0.045); } else ACT[h.i](e, F, h, h.tm, p); if (h.hurt > 4 && h.fr < 3) h.fr = 5; }
    const M = F.G.msg; if (M && M.of && e.hs.includes(M.of)) { M.x = M.of.x; M.y = over(M.of); }   // (what a head says goes about with it)
    // whichever of them his blade is nearest
    let b = null, m = 1e9; for (const h of live) { const d = hypot(h.x - p.x, (h.y - (p.y - 30)) * 1.1) - (h.spent ? 30 : 0); if (d < m) { m = d; b = h; } } e.hit = b; e.box = b ? [b.x - 46, b.y - 52, 92, 108] : [e.m - 60, e.fl - 120, 120, 120]; e.x = e.m;
  },
  draw(e, B, F, tint) {
    const C = (n) => clip(e, F, n, A), nk = C('neck'), nb = C('neckb'), hp = C('heap'), T = (h) => tint || (h.hurt === 10 ? 'hit1' : null); if (!nk || !e.hs) return;
    const c = B.ctx, V = F.G, cut = () => { c.save(); c.beginPath(); c.rect(0, 0, V.ww || V.vw, e.fl + 3 - B.oy); c.clip(); };
    B.put('shade3', e.m, e.fl); cut(); for (const k of [1, 2, 0, 3]) neck(e, B, e.hs[k], nk, nb, tint); c.restore(); B.pose(hp, [0, 1, 0, 1][(e.t >> 4) & 3], e.m, e.fl, false, tint, A);
    // (what hangs under a head that is down lies on the floor: it does not go through the face of it)
    cut();
    for (const h of [...e.hs].sort((a, b) => (b.dead - a.dead) || ((a.st === 'act') - (b.st === 'act')) || ORD[a.i] - ORD[b.i])) B.pose(C('n' + h.i), h.fr, h.x, h.y, h.flip, T(h), A); c.restore();
    if (e.look && e.look.on) { const L = e.look, h = L.h, s = h.flip ? -1 : 1; for (const o of [0, 9]) beam(B, h.x + s * (24 + o), h.y - 2 - o * 0.1, L.x, L.y, 5, [VIO[2], VIO[3], VIO[5]]); } else if (e.look) { const L = e.look, h = L.h, s = h.flip ? -1 : 1; if ((e.t >> 1) & 1) beam(B, h.x + s * 27, h.y + 8, L.x, L.y, 1, [VIO[3]]); }
  },
  head: (e) => [e.hs && e.hs.find((h) => !h.dead) ? e.hs.find((h) => !h.dead).x : e.m, e.fl - 280],
};
const ORD = { 1: 0, 2: 1, 0: 2, 3: 3 };
const over = (h) => h.y - 66;
const say = (F, text, h) => { F.G.msg = { text, t: 0, x: h.x, y: over(h), life: 130, lord: true, of: h }; };
// a head goes where it means to on a spring; k: how hard
function settle(h, k, damp = 0.82) { h.vx = (h.vx + (h.tx - h.x) * k) * damp; h.vy = (h.vy + (h.ty - h.y) * k) * damp; h.x += h.vx; h.y += h.vy; }
function idle(e, F, h) { const [x, y] = REST[h.i], t = e.t * 0.03 + h.i * 1.9; h.tx = e.m + x + sin(t) * 12; h.ty = e.fl + y + sin(t * 1.7) * 8; h.fr = 0; h.flip = F.p.x < h.x - 8; h.spent = false;
  for (const o of e.hs) if (o !== h && !o.dead && o.st !== 'idle') { const d = h.x - o.x; if (abs(d) < 150 && abs(h.y - o.y) < 150) { h.tx += (d < 0 ? -1 : 1) * (150 - abs(d)) * 0.8; h.ty -= 44; } } }   // (they make room for the one whose turn it is)
const free = (h) => { h.st = 'idle'; h.tm = 0; h.spent = false; h.lock = null; };
// spent: it hangs where he can get at it
const droop = (e, F, h, n, t0, fr = 0) => { const t = h.tm - t0; h.spent = true; h.fr = fr; h.tx = F.clamp(h.hx ?? h.x, e.m - 330, e.m + 330); h.ty = e.fl - 80 + sin(t * 0.12) * 4; settle(h, 0.07); if (t > n) free(h); };
const ACT = [
  // the look: a thread of light first, that lies still where it will begin
  (e, F, h, t, p) => { const s = h.dir || (h.dir = p.x < e.m ? 1 : -1); if (t === 1) { h.dir = p.x < h.x ? (Math.random() < 0.5 ? 1 : -1) : (Math.random() < 0.5 ? 1 : -1); h.a = F.clamp(p.x - h.dir * 190, 60, F.G.rw - 60); F.sfx('glint'); }
    h.tx = F.clamp(h.a + h.dir * 60, e.m - 280, e.m + 280); h.ty = e.fl - 216; void s; if (t < 44) { h.fr = 3; h.flip = h.a < h.x; e.look = t > 12 ? { h, x: h.a, y: e.fl - 2 } : null; if (t === 14) { F.rune(h.a, e.fl, 30, { w: 20 }); } settle(h, 0.05); return; }
    if (t < 44 + 116) { const L = e.look || (e.look = { h, x: h.a, y: 0 }); L.on = true; L.h = h; L.x += h.dir * 3.5; L.y = F.floorAt(L.x, e.fl - 40, e.fl + 4, false) ?? e.fl; h.fr = 4; h.flip = L.x < h.x; if ((t - 44) % 5 === 0) { fx(e, 'lick', L.x - h.dir * 10, L.y); F.sfx('candle'); } if (t === 44) { F.sfx('cast'); F.shake(3); } zap(e, F, [L.x - 10, L.y - 30, 20, 30], 0.42, L.x - h.dir * 6); settle(h, 0.03); if (L.x < 30 || L.x > F.G.rw - 30) h.tm = 160; return; }
    if (e.look && e.look.h === h) e.look = null; if (t === 160 || h.hx === undefined) h.hx = F.clamp(p.x + (p.x < e.m ? 40 : -40), e.m - 300, e.m + 300); droop(e, F, h, 84, 160); if (h.st === 'idle') { h.hx = undefined; h.dir = 0; } },
  // the bite
  (e, F, h, t, p) => { if (t < 40) { h.fr = 3; if (t < 26) { h.lock = F.clamp(p.x, e.m - 420, e.m + 420); } h.flip = h.lock < h.x; h.tx = h.lock + (h.lock < e.m ? 90 : -90); h.ty = e.fl - 200; settle(h, 0.07); if (t === 26) { F.rune(h.lock, F.p.y > e.fl - 60 ? e.fl : p.y, 14, { w: 40 }); F.telegraph(e, 'heavy', 14, { hold: false }); h.y1 = p.y < e.fl - 60 ? p.y - 26 : e.fl - 34; } return; }
    if (t < 49) { const q = (t - 39) / 9; h.fr = 4; h.x += (h.lock - h.x) * q; h.y += (h.y1 - h.y) * q; h.vx = h.vy = 0; if (t > 42) zap(e, F, [h.x - 46, h.y - 40, 92, 78], 0.54, h.x); if (t === 48) { h.stuck = 78; F.sfx('slam'); F.shake(10); F.freeze(3); fx(e, 'ruin', h.lock, e.fl, { s: 0 }); chips(e, F, h.x, e.fl - 6, 8, 5, 'lump'); const g = standing(e).find((q2) => abs(q2.x - h.x) < 50); if (g) { crackGlass(e, F, g); h.stuck = 128; h.hp = max(1, h.hp - e.hpMax / N * 0.2); e.hp = max(2, e.hs.reduce((a, q2) => a + q2.hp, 0)); h.hurt = 10; F.sfx('groan'); F.number(h.x, h.y - 70, 'OW', '#e09af0', true); } } return; }
    h.spent = true; h.fr = h.stuck > 100 ? 5 : 4; h.tx = h.lock + sin(t * 0.9) * (t % 30 < 12 ? 4 : 0); h.ty = h.y1; settle(h, 0.2, 0.6); if (t % 30 === 0) { F.sfx('clank'); chips(e, F, h.x, e.fl - 4, 2, 3, 'lump'); } if (t > 49 + h.stuck) free(h); },
  // the fire
  (e, F, h, t, p) => { if (t === 1) { h.sd = p.x < e.m ? -1 : 1; F.sfx('groan'); } h.flip = h.sd < 0; const reach = () => F.clamp(p.x - h.sd * 96, e.m - 380, e.m + 380);
    if (t < 50) { h.fr = 3; h.tx = reach(); h.ty = e.fl - 168; settle(h, 0.05); if (t === 28) F.telegraph(e, 'heavy', 22, { hold: false }); if (t % 5 === 0) motes(e, F, h.x + h.sd * 40, h.y + 20, 2, 12); return; }
    if (t < 50 + 84) { h.fr = 4; h.tx += h.sd * 0.55; h.ty = e.fl - 158; settle(h, 0.04); const x0 = h.x + h.sd * 40, y0 = h.y + 58, L = min(1, (t - 50) / 16); if (t % 9 === 5) { F.sfx('fire'); F.shake(2); } for (let i = 0; i < 2; i++) { const a = F.rnd(0.62, 1.16); fx(e, 'puff', x0, y0, { vx: h.sd * cos(a) * 6.4, vy: sin(a) * 6.4, life: 26, n: (t + i) & 7, roll: 17 + ((t * 7 + i * 5) % 16) }); } if (t % 7 === 0 && L === 1) fx(e, 'lick', h.x + h.sd * F.rnd(60, 170), e.fl);
      zap(e, F, h.sd > 0 ? [h.x + 46, e.fl - 118 * L, 40, 118 * L] : [h.x - 86, e.fl - 118 * L, 40, 118 * L], 0.44, h.x); if (L === 1) zap(e, F, h.sd > 0 ? [h.x + 70, e.fl - 70, 104, 70] : [h.x - 174, e.fl - 70, 104, 70], 0.44, h.x); return; }
    if (t === 134) h.hx = h.x; droop(e, F, h, 80, 134, (t >> 3) & 1); if (h.spent && t % 20 === 0) { F.sfx('step'); fx(e, 'vpuff', h.x + h.sd * 46, h.y + 46, { vx: h.sd, vy: -0.6 }); } },
  // the tears
  (e, F, h, t, p) => { h.flip = p.x < h.x - 30 ? true : p.x > h.x + 30 ? false : h.flip; if (t < 30 + 5 * 30) { h.fr = t < 26 ? 3 : 4; h.tx = F.clamp(p.x + (h.flip ? 26 : -26), e.m - 420, e.m + 420); h.ty = e.fl - 206; h.vx = F.clamp(h.vx, -1.7, 1.7); settle(h, 0.03);
      if (t >= 30 && (t - 30) % 30 === 0) { F.sfx('glint'); const x = h.x + (h.flip ? -34 : 34); F.rune(x, e.fl, 34, { w: 22 }); F.shoot(e, { x, y: h.y + 6, vx: 0, vy: 0.6, g: 0.16, r: 6, dmg: share(e, F, 0.34), life: 200, atlas: A1, frames: ['tear0', 'tear1', 'tear2', 'tear1'], dur: 4, ghost: true, think: (s) => { if (s.y >= e.fl - 6 && !s.dead) { s.dead = true; raise(e, F, s.x, 'abc'[(s.t + t) % 3], { warn: 0, life: 620, dmg: 0.3, most: 7 }); } } }); } return; }
    if (t === 180) h.hx = F.clamp(h.x, e.m - 320, e.m + 320); droop(e, F, h, 84, 180, 0); },
];
// a neck: the wheels of it set along a curve from the heap to the back of the head
function neck(e, B, h, nk, nb, tint) {
  const [rx, ry] = ROOT[h.i], x0 = e.m + rx, y0 = e.fl + ry, x1 = h.x + (h.flip ? 40 : -40), y1 = h.y + 46, d = hypot(x1 - x0, y1 - y0), n = max(5, min(16, round(d / 17))), mx = (x0 + x1) / 2 + (x1 - x0) * -0.1, my = min(y0, y1) - (h.dead ? 20 : 34 + max(0, 90 - d * 0.4)) + (y1 > y0 + 10 ? 10 : 0);
  for (let i = 0; i <= n; i++) { const t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t, x = a * x0 + b * mx + c * x1, y = a * y0 + b * my + c * y1, k = min(4, floor(t * 5)); B.pose(h.spent || h.hurt > 6 ? nb : nk, k, x, y, h.flip, tint, A); }
}
void sign; void PI; void go;
