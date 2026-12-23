// The Wardwright, Magister of the Rise, boss of the Mages' Rise in the City State of Phobos (src/phobos.js): the mage who rules the lines
// the city's magic keeps to, and sold them to the Chain Duke (he wears the Duke's sash, and the Duke's chain with the lock on it). He does
// not care to touch the floor. Art: tools/art/bosses/magesrise.mjs (each picture is cut up, `more` names its other pieces; an atlas for each
// half of the fight, and one for what is loose in it). The Drawing Floor is painted whole (tools/art/phobos/wrightsfloor.mjs).
//
// WHAT HE DRAWS, BURNS. He carries a pair of compasses as tall as a door, and four ward-stones go round him. Every mark he makes is the
// exact shape of what is coming; and while his stones are away from him holding a line, or coming home from it, he has nothing round him:
// that is when he can be hurt.
//   the Snip    the compasses levelled at a man and opened like shears (the tell), and shut. Be out past the points, in past his hands, or
//               over them. Then they are stuck shut and he has to work them.
//   the Stride  he sets them up, opened, and pricks off his way over the floor (the marks), and walks it, swung round from point to point.
//               Stand between the marks. The last one goes in deep.
//   the Round   a point down under him, the other out, and himself carried bodily round with it. What is inside the circle burns.
//   the Rule    two stones either side of a man and a cord between them; he looks past his plumb line, and lets it go. Low: over it.
//               High: under it. He rules one along a ledge as well as the floor.
//   the Cell    four stones round a man: one side of it, the top, the other side. Leave by the side that is not drawn yet.
//   the Ward    (his guard) pressed, he shuts himself in his own stones. A heavy blow breaks it in on him; if not, it goes off in his face
//               and everyone's within the ring. He is spent either way.
// At half his life the porcelain cracks. Under it is a bald old man who has drawn himself a third eye, and opened it. Two more stones.
//   (the eye)   more strides, and every hole he pricks stands burning a while; the Round may burn all that is OUTSIDE it (be in with him, or
//               jump); the cord is hung slantwise, or there are two; and there is
//   the Eye     a line out of his brow, down off one stone and up off the next, all along the floor. Stand under the stones that hang high.
// At his end he comes down to the floor for the first time, and draws one last circle, and it will not close.
import { lean, own } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';
import { screen } from '../assets.js';

const TT = 16, WIDE = 80, MAN = 'boss_magesrise', EYE = 'boss_magesrise_eye', LOOSE = 'boss_magesrise_loose';
// the ward-fire (FIRE in tools/art/bosses/_wright.mjs): the Rise's cold one, and rune violet once the mask is off
const HUE = { c: ['#0c2c3c', '#145252', '#20806e', '#40b494', '#8ee8c4', '#e4fff0'], r: ['#3a0e4a', '#5a1c68', '#7a2a8a', '#c25ac4', '#f0a6ee', '#fff0fc'] }, HOT = ['#3a0e0e', '#5a1a1a', '#8a2a22', '#d2433a', '#ff7a6a', '#ffd84a'], V3 = ['', 'b', 'c'], PORC = ['#8d859b', '#c7bfcb', '#ede7e4'], DUST = ['#6a7095', '#8f98b5', '#4c4f76'], SPARK = ['#ffc23c', '#fff3a8', '#e4fff0'];
const LEDGES = [[6, 5], [-13, 5], [19, 9], [-26, 9]];   // [first column (from the east wall if < 0), rows over the floor]; each seven tiles long
const PACE = 95, RADIUS = 104, RALLY = 0.4, BURST = 128;   // a stride of the compasses; what the Round takes in; what of his life is left him till the mask goes; how far his ward goes when it goes
// (the clips count from named pictures: `key` in the atlas, set in tools/art/bosses/_wright_clips.mjs)
const at = (F, e, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 1e9 : frameStart(F, e, k); };
const is = (F, e, name) => e.at === Math.max(1, at(F, e, name));   // (the clock has already struck one when a move is first asked)
const col = (e) => (e.ph === 2 ? 'r' : 'c'), { abs, cos, sin, PI, round, max, min, floor, hypot, sign } = Math;

export default lean({
  area: 'magesrise', id: 'magesrise', name: 'The Wardwright', remains: true, outdoor: true,
  hp: 640, atk: 11, def: 1, xp: 430, gold: [70, 120], w: 34, h: 240, armour: true, touch: 0,
  weak: ['dark'], resist: ['holy'], immune: [],

  // what is laid here are the ledges of the Drawing Floor, four stones of it that the wards hold up
  arena(r, A) { r.cellKind = Array(r.cw).fill('open'); for (const [c, up] of LEDGES) { const x0 = c < 0 ? A.W + c : c; A.plat(x0, x0 + 6, A.floor - up); } },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.guardCd = 160; e.stuckT = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - WIDE) >> 1) * TT; e.bits = []; e.fx = []; e.cords = []; e.posts = []; e.jets = []; e.ring = e.cell = e.ray = e.pts = e.arc = e.blast = null; e.loose = []; e.divAt = null; F.need(LOOSE);
    e.stones = []; for (let i = 0; i < 4; i++) e.stones.push({ k: i, x: e.x + (i - 1.5) * 60, y: e.fl, m: 'lie', t: i * 7 });
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.atlas = EYE; F.need(EYE); e.st = 'remains'; e.harmless = true; e.ph = 2; F.anim(e, 'death'); e.at = 9999; e.stones = [-212, -350, 246, 352, -384, 396].map((d, k) => ({ k, x: e.x + d, y: e.fl, m: 'dead', t: 0 })); e.loose = strewn(e); e.divAt = { x: e.x + e.face * 17, i: 4, f: e.face < 0 }; e.arc = { x: e.x + e.face * 62, R: 54, f: 286, dead: true }; }
    else { F.anim(e, 'intro'); e.at = 0; }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(intro|wait|crack)$/.test(e.st)) return false;
    if (e.st === 'ward') { if (own(a) && a.cls === 'heavy') e.broken = true; else if (!a.quiet) { F.sfx('clank'); e.lit = 6; } return false; }
    if (own(a)) e.press += e.openT > 0 ? 0.6 : 1;   // he is being pressed: he will not stand it long
    if (e.ph === 1) { const fl = Math.ceil(e.hpMax * RALLY); if (e.hp - dmg < fl) e.hp = fl + dmg; }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, atk = F.st(e).atk, go = (s, anim = s) => { e.st = s; e.tm = 0; e.hitOnce = false; e.zone = null; e.broken = e.bare = false; F.anim(e, anim, true); };
    e.viewTop = F.G.cam.y; tickWorld(e, F, atk); if (e.ring || e.pts || e.cords.length || e.cell || e.ray || e.st === 'ward') e.perchT = min(e.perchT || 0, 296);   // (never two marks at once under one man)
    if (e.guardCd > 0) e.guardCd--; if (e.press > 0 && F.G.tick % 110 === 0) e.press = max(0, e.press - 1); if (e.stuckT > 0) e.stuckT--; if (e.lit > 0) e.lit--;
    if (!P2 && e.hp < e.hpMax * 0.8) F.need(EYE);
    if (e.stuckT > 0 || /^(spent|broken|ward|burst|round)$/.test(e.st)) { e.hugTell = 0; e.hugT = min(e.hugT || 0, 90); }   // (a man may stand against him while he cannot help it, and while he is seeing to it himself)
    const dx = p.x - e.x, ad = abs(dx), up = p.onGround && p.y < e.fl - 40, away = dx * e.face < -14;
    switch (e.st) {
      case 'wait': go('intro'); e.harmless = true; break;
      case 'intro':
        if (e.at === 1) e.arc = { x: e.x + e.face * 78, R: 36, f: 0, t: 0 }; if (e.arc && e.at < at(F, e, 'look')) { e.arc.f = min(360, 360 * e.at / 48); if (e.at < 50 && e.at % 8 === 0) F.sfx('tick'); }
        if (is(F, e, 'look')) F.sfx('tell'); if (is(F, e, 'rise')) { F.sfx('orbRise'); F.shake(4); e.arc = null; ring(e, e.x + e.face * 78, e.fl, HUE.c); for (const s of e.stones) { home(s, 26 + s.k * 6); burst(e.bits, s.x, e.fl - 3, 5, DUST, { sx: 3, sy: 4 }); } }
        if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 44; } break;
      case 'idle': case 'glide': {
        if (!P2 && e.hp < e.hpMax * 0.5 && F.need(EYE)) { clear(e); e.atlas = EYE; go('crack'); e.harmless = true; e.openT = 0; F.sfx('groan'); F.shake(6); break; }
        if (guard(e, F, ad)) { F.face(e); go('ward'); e.press = 0; F.sfx('tell'); e.stones.forEach((s) => { s.m = 'ward'; }); break; }
        if (e.st === 'glide' && --e.cd > 0) { if (away) { go('turn'); e.cd = 3; break; } const v = (P2 ? 2 : 1.5) * min(1, (e.tm + 4) / 16); e.x += e.face * v; if (ad < 150) e.cd = min(e.cd, 2); break; }
        if (away) { go('turn'); break; } if (--e.cd > 0) { if (e.anim !== 'idle') F.anim(e, 'idle'); e.st = 'idle'; break; }
        if (!e.stones.every((s) => s.m === 'orbit') && e.cd > -30) break;   // (he does nothing till they are round him again)
        e.n++; const r = Math.random(); let k;
        if (P2 && e.n % 4 === 0) k = 'eye'; else if (e.n % 3 === 0 || up) k = r < 0.5 ? 'rule' : 'cell';
        else if (ad < 74) k = r < 0.66 ? 'round' : 'cell'; else if (ad < 205) k = r < 0.5 ? 'snip' : r < 0.78 ? 'round' : 'setup'; else k = r < 0.62 ? 'setup' : r < 0.84 ? 'rule' : 'glide';
        if (k === e.last && Math.random() < 0.75) k = { snip: ad > 120 ? 'setup' : 'round', round: ad > 74 ? 'snip' : 'cell', rule: 'cell', cell: 'rule', setup: ad < 205 ? 'snip' : 'rule', glide: 'setup', eye: 'rule' }[k];
        if (k === 'setup' && !strides(e, P2)) k = ad > 205 ? 'rule' : 'round';
        if (k === 'glide') { go('glide'); e.cd = 70; break; } e.last = k; go(k); F.sfx('creak'); { const M = F.G.msg; if (M && M.lord) M.t = max(M.t, (M.life || 230) - 12); } break;   // (his line comes down before his hand does)
      }
      case 'turn': if (is(F, e, 'half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const c = e.cd; go('idle'); e.cd = min(c, 3); } break;
      case 'snip': snip(e, F, go, P2, atk); break;
      case 'setup': case 'stride': case 'stick': stride(e, F, go, P2, atk); break;
      case 'round': around(e, F, go, P2); break;
      case 'rule': rule(e, F, go, P2); break;
      case 'cell': cell(e, F, go, P2); break;
      case 'ward': case 'burst': ward(e, F, go, tm, atk); break;
      case 'eye': eye(e, F, go); break;
      case 'broken': if (F.done(e)) { go('spent'); e.rest = 74; } break;
      case 'spent': if (tm % 38 === 20) F.sfx('groan'); if (tm > e.rest) { go('up'); } break;
      case 'up': if (F.done(e)) { go('idle'); e.cd = 8; } break;
      case 'crack': crack(e, F, go); break;
    }
    e.y = e.fl; if (e.st !== 'stride' && e.st !== 'stick') e.x = F.clamp(e.x, e.o + 60, e.o + WIDE * TT - 60);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, i = F.frame(e), an = F.an(e), f = e.face < 0, c = col(e), H = HUE[c], Y = fl - cy;
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    const stone = (s) => { if (s.m === 'lie') return; if (s.m === 'dead') return kit('wdead' + (s.k & 1), s.x, fl, s.k % 3 === 0); kit('ws_' + c + (((s.t >> (s.m === 'at' ? 1 : 3)) + s.k) & 3), s.x, s.y); };
    // what is lying about, under everything he draws
    for (const q of e.loose) kit(q.n + (q.lie ? '_lie' : q.d === undefined ? (q.t >> 2) & 3 : q.i | 0), q.x, q.lie ? fl : q.y, !!q.f); if (e.divAt) kit('div' + e.divAt.i, e.divAt.x, fl, e.divAt.f);
    // the circle he rides over, while his stones are round him
    if (e.ward && !/^(dying|remains|wait|intro)$/.test(e.st)) oval(ctx, e.x - cx, Y + 1, 42, 5, 360, tk % 40 < 20 ? H[3] : H[2], 2, tk >> 3);
    // what he has drawn, on the floor
    if (e.arc) { const A = e.arc; oval(ctx, A.x - cx, Y + 1, A.R, A.R * 0.12, A.f, A.dead ? HUE.r[1] : H[4], 2); if (A.f < 360 && !A.dead) { const g = (A.f / 180) * PI; ctx.fillStyle = H[5]; ctx.fillRect(round(A.x - cx + cos(g) * A.R) - 1, round(Y + sin(g) * A.R * 0.12) - 2, 3, 3); } }
    if (e.ring) circle(ctx, e, cx, cy, tk, H, kit, c); if (e.zone) for (const z of e.zone) mark(ctx, z.x - cx, z.y - cy, z.w, z.hot, tk, H);
    if (e.pts) for (const q of e.pts) if (!q.done) mark(ctx, q.x - cx, Y, 34, q.hot, tk, H);
    if (e.bolt) mark(ctx, e.bolt.x - cx, e.bolt.y - cy, 52, e.bolt.t > 12, tk, H); if (e.st === 'ward') { const k = min(1, e.tm / 70), hot = e.tm > 50; mark(ctx, e.x - cx, Y, BURST * 2, hot, tk, H); lozenge(ctx, e, cx, cy, tk, H, k); }
    for (const s of e.stones) if (!s.front || s.m === 'dead') stone(s);
    const eyeAt = e.ray && an ? anchor(e, F, 'eye') : null;
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy, f);
    // the lines between his stones
    for (const q of e.cords) { const a = e.stones[q.a], b = e.stones[q.b]; if (!a || !b || q.done) continue; if (q.on > 0) beam(ctx, a.x - cx, a.y - cy, b.x - cx, b.y - cy, H, tk, q.on > 10 ? 1 : q.on > 8 ? 2 : 3); else if (q.t > 4) cord(ctx, a.x - cx, a.y - cy, b.x - cx, b.y - cy, H, tk, q.left < 12); }
    if (e.blast) { const B = e.blast, n = B.t < 2 ? 0 : B.t > 18 ? 5 : B.t > 14 ? 4 : -1; for (let q = -BURST + 14, j = 0; q < BURST - 8; q += 24, j++) kit('fl_' + c + (n >= 0 ? n : 1 + (((B.t >> 2) + j) % 3)) + V3[j % 3], B.x + q, fl); }
    if (e.cell) box4(ctx, e, cx, cy, tk, H, kit, c);
    if (e.ray && eyeAt) { const R = e.ray, P = [[eyeAt[0], eyeAt[1]], ...R.k.map((k) => [e.stones[k].x, e.stones[k].y])]; for (let j = 0; j < P.length - 1; j++) { const [a, b] = [P[j], P[j + 1]]; if (R.on > 0) beam(ctx, a[0] - cx, a[1] - cy, b[0] - cx, b[1] - cy, H, tk, R.on < 3 ? 1 : R.on > 13 ? 1 : 3); else if (R.t > 4 + j) cord(ctx, a[0] - cx, a[1] - cy, b[0] - cx, b[1] - cy, H, tk, R.left < 12); } }
    for (const s of e.stones) if (s.front && s.m !== 'dead') stone(s);
    for (const q of e.posts) kit('fl_' + c + (q.t < 4 ? 0 : q.t > 40 ? 5 : q.t > 35 ? 4 : 1 + ((q.t >> 2) % 3)) + V3[(q.x / PACE & 3) % 3], q.x, fl); for (const q of e.jets) for (const [d, v] of [[-14, 'b'], [13, 'c'], [0, '']]) kit('fl_' + c + (q.t < 2 ? 0 : q.t > 17 ? 5 : q.t > 13 ? 4 : 1 + ((q.t >> 2) % 3)) + v, q.x + d, q.y);
    for (const s of e.fx) kit(s.n + min(s.last, (s.t / s.per) | 0), s.x, s.y, s.flip);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.tg = null; e.cue = null; e.zone = null; e.stuckT = 0; e.tm = 0; e.harmless = true; e.y = e.fl; clear(e); F.need(EYE);
    if (e.ph === 1) { e.ph = 2; e.loose = strewn(e); } e.x = F.clamp(e.x, e.o + 60, e.o + WIDE * TT - 60); e.st = 'dying'; e.atlas = EYE; F.anim(e, 'death', true); F.shake(9); F.sfx('groan'); e.ward = false;
    e.stones.forEach((s, i) => { s.m = 'fall'; s.t = -i * 7; s.vx = F.rnd(-1.4, 1.4); s.vy = -1; }); return true;
  },
  // his stones go out one after another and drop; he comes down to the floor; a last circle, and it will not close; his compasses go from him, and he bows over it
  dieThink(e, F) {
    e.tm++; tickWorld(e, F, 0); setBox(e, F); const a = at(F, e, 'draw'), b = at(F, e, 'stop'), X = e.x + e.face * 62;
    if (is(F, e, 'down')) { F.sfx('thud'); F.shake(4); puff(e, F, e.x - e.face * 14); } if (is(F, e, 'kneel')) F.sfx('creak');
    if (e.at >= a && e.at <= b + 30) { e.arc = { x: X, R: 54, f: 286 * min(1, (e.at - a) / (b - a)) }; if (e.at < b && e.at % 14 === 0) F.sfx('tick'); } else if (e.arc && e.at > b + 30) e.arc.dead = true;
    if (is(F, e, 'slip')) F.sfx('creak'); if (is(F, e, 'gone')) e.divAt = { x: e.x + e.face * 17, i: 0, t: 0, f: e.face < 0 };
    if (e.divAt && e.divAt.i < 4) { const d = e.divAt; d.t++; d.i = d.t < 6 ? 0 : d.t < 12 ? 1 : d.t < 17 ? 2 : d.t < 21 ? 3 : 4; if (d.i === 4) { F.sfx('clang'); F.shake(5); burst(e.bits, d.x + e.face * 190, e.fl - 6, 9, SPARK, { sx: 5, sy: 4 }); puff(e, F, d.x + e.face * 170); } }
    if (is(F, e, 'bow')) F.sfx('groan'); if (is(F, e, 'rest')) { F.sfx('toll'); e.loose.push({ n: 'case', x: e.x - e.face * 6, y: e.fl - 90, d: 0, v: 1, t: 0, lie: false, f: e.face < 0 }); }
    if (F.done(e)) { e.at = 9999; if (e.tm > 300) { e.st = 'remains'; e.remains = true; } }
  },
}, { hide: 0.06, open: 50, hug: 0.1, hugN: 150, perch: 300, glint: (e) => (e.headAt ? [e.headAt[0], max(e.headAt[1], (e.viewTop || 0) + 26)] : null),   // (on a low screen his head is over the top of it: it hangs where it can be seen)
  reel: (e) => (e.st === 'broken' && e.tm > 4) || e.st === 'spent' || e.stuckT > 0, bite: (e) => (e.st === 'spent' || e.st === 'broken' ? 1.05 : 0.95),
  atk: (e) => /^(snip|setup|stride|stick|round|rule|cell|eye|ward|burst|crack)$/.test(e.st) && !(e.stuckT > 0) && !e.bare });   // (`bare`: it has gone off, and his stones are not home yet)

// ---------------------------------------------------------------- what is seen
// where it will come down: a bar on the stones as wide as the blow; hot: it is coming
function mark(ctx, x, y, w, hot, tk, H) {
  x = round(x); y = round(y); w = round(w); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#0a0a16'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5); ctx.fillStyle = on ? '#ff7a6a' : hot ? H[4] : H[3]; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#0a0a16'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? H[5] : H[4]; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
// a circle lying on the floor, as much of it as has been drawn (f degrees)
function oval(ctx, x, y, rx, ry, f, c, w = 2, skip = 0) { ctx.fillStyle = c; const n = Math.ceil((rx * 6.3 * f) / 360 / 3); for (let i = 0; i < n; i++) { if (skip && (i + skip) % 5 === 0) continue; const g = (i / n) * (f / 180) * PI; ctx.fillRect(round(x + cos(g) * rx) - 1, round(y + sin(g) * ry) - 1, 3, w); } }
// a cord drawn tight: a bright thread, beads running along it; `hot`, it hums
function cord(ctx, x0, y0, x1, y1, H, tk, hot) {
  const L = hypot(x1 - x0, y1 - y0), n = max(1, round(L / 2)), P = []; for (let i = 0; i <= n; i++) { const u = i / n, hum = hot ? round(sin(u * PI * 7 + tk * 1.9) * 2 * sin(u * PI)) : 0; P.push([round(x0 + (x1 - x0) * u), round(y0 + (y1 - y0) * u) + hum]); }
  const on = hot && (tk >> 2) & 1; ctx.fillStyle = '#0a0a16'; for (const [x, y] of P) ctx.fillRect(x - 2, y - 2, 5, 5); ctx.fillStyle = on ? '#ff7a6a' : hot ? H[5] : H[4]; for (const [x, y] of P) ctx.fillRect(x - 1, y - 1, 3, hot ? 3 : 2);
  ctx.fillStyle = on ? '#ffd84a' : H[5]; for (let i = (tk >> 1) % 16; i <= n; i += 16) { const [x, y] = P[i]; ctx.fillRect(x - 2, y - 1, 5, 3); ctx.fillRect(x - 1, y - 2, 3, 5); }
}
// and let go: it burns from stone to stone. w 1 to 3: how much of it there is
function beam(ctx, x0, y0, x1, y1, H, tk, w) {
  const L = hypot(x1 - x0, y1 - y0), n = max(1, round(L / 4)), ux = (x1 - x0) / (L || 1), uy = (y1 - y0) / (L || 1), T = [null, [[5, H[3]], [3, H[5]]], [[11, H[2]], [7, H[4]], [3, H[5]]], [[17, H[1]], [13, H[3]], [8, H[4]], [4, H[5]]]][w];
  for (const [s, c] of T) { ctx.fillStyle = c; for (let i = 0; i <= n; i++) { const j = (((i * 7 + (tk >> 1) * 5) % 11) - 5) * 0.16 * (s > 4 ? 1 : 0.4), q = s + ((i + (tk >> 1)) % 3 === 0 && s > 6 ? 3 : 0); ctx.fillRect(round(x0 + ux * i * 4 - uy * j * 3 - q / 2), round(y0 + uy * i * 4 + ux * j * 3 - q / 2), q, q); } }
  ctx.fillStyle = H[4]; for (let i = 0; i < L / 46; i++) { const a = ((i * 67 + tk * 7) % max(1, floor(L))), h = 9 + ((i * 13 + tk) % 9), s = i & 1 ? -1 : 1; ctx.fillRect(round(x0 + ux * a - uy * h * s) - 1, round(y0 + uy * a + ux * h * s) - 1, 2, 3); }
}
// the Round: the ring as far as he has gone round it, what is to burn hatched, and the burning
function circle(ctx, e, cx, cy, tk, H, kit, c) {
  const R = e.ring, x = R.x - cx, Y = e.fl - cy, hot = R.left < 16 && !R.on, on = hot && (tk >> 2) & 1; if (R.f > 0) { oval(ctx, x, Y + 1, RADIUS + 1, 11, R.f, H[1], 4); oval(ctx, x, Y, RADIUS, 10, R.f, on ? '#ff7a6a' : H[4], 2); }
  const Z = R.k === 'in' ? [[-RADIUS, RADIUS]] : [[e.o - R.x + 16, -RADIUS], [RADIUS, e.o + WIDE * TT - R.x - 16]];
  if (!R.on) { for (const [a, b] of Z) { ctx.fillStyle = '#0a0a16'; ctx.fillRect(round(x + a), Y - 4, round(b - a), 5); ctx.fillStyle = on ? '#ff7a6a' : hot ? H[5] : H[3]; ctx.fillRect(round(x + a), Y - 3, round(b - a), 3); for (let q = a; q < b - 4; q += 12) { ctx.fillStyle = '#0a0a16'; ctx.fillRect(round(x + q) - 1, Y - (hot ? 15 : 10), 5, hot ? 12 : 7); ctx.fillStyle = on ? '#ffd84a' : hot ? H[5] : H[4]; ctx.fillRect(round(x + q), Y - (hot ? 14 : 9), 3, hot ? 11 : 6); } } return; }
  const n = R.on < 3 ? 0 : R.on > 17 ? 5 : R.on > 14 ? 4 : 0; for (const [a, b] of Z) for (let q = a + 14, j = 0; q < b - 8; q += 24, j++) if (abs(x + q - 480) < 700) kit((R.k === 'in' ? 'fl_' : 'fs_') + c + (n || (R.on < 3 ? 0 : 1 + (((R.on >> 2) + j) % 3))) + V3[j % 3], R.x + q, e.fl);
}
// the Cell, as much of it as he has drawn; the way out of it left open; then all of it
function box4(ctx, e, cx, cy, tk, H, kit, c) {
  const C = e.cell, x0 = C.x0 - cx, x1 = C.x1 - cx, y0 = C.y0 - cy, y1 = C.y1 - cy, a = C.sd > 0 ? x1 : x0, b = C.sd > 0 ? x0 : x1; if (C.on > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(round(x0), round(y0), round(x1 - x0), round(y1 - y0) + 2); ctx.clip(); const n = C.on < 3 ? 0 : C.on > 13 ? 5 : C.on > 10 ? 4 : 0; for (let q = 10, j = 0; q < C.x1 - C.x0; q += 20, j++) kit('fl_' + c + (n || (C.on < 3 ? 0 : 1 + (((C.on >> 1) + j) % 3))) + V3[j % 3], C.x0 + q, C.y1 + 1); ctx.restore(); if (C.on < 12) for (const [p, q, r, s] of [[x0, y1, x0, y0], [x0, y0, x1, y0], [x1, y0, x1, y1]]) beam(ctx, p, q, r, s, H, tk, 1); return; }
  if (C.left < 12 && !((C.left >> 2) & 1)) H = HOT; const wall = (p, q, r, s, on, u) => (on ? beam(ctx, p, q, p + (r - p) * u, q + (s - q) * u, H, tk, 1) : cord(ctx, p, q, r, s, H, tk, false)), u = (n) => (C.n > n ? 1 : min(1, C.t / 6)); if (C.age < 8) return;
  wall(a, y1, a, y0, C.n >= 1, u(1)); wall(a, y0, b, y0, C.n >= 2, u(2)); if (C.n >= 3) wall(b, y0, b, y1, true, u(3)); else { ctx.fillStyle = (tk >> 3) & 1 ? H[5] : H[3]; for (let y = y0 + 6; y < y1 - 4; y += 14) ctx.fillRect(round(b) - 1, round(y), 2, 5); }
  if (C.n >= 1) { ctx.fillStyle = screen(H[3], C.n + 1); ctx.fillRect(round(x0), round(y0), round(x1 - x0), round(y1 - y0)); }
}
// the Ward: the lines from stone to stone round him, and what is held in them
function lozenge(ctx, e, cx, cy, tk, H, k) { const S = e.stones; for (let i = 0; i < S.length; i++) { const a = S[i], b = S[(i + 1) % S.length]; if (e.tm > 8) cord(ctx, a.x - cx, a.y - cy, b.x - cx, b.y - cy, H, tk, e.lit > 0 || k > 0.72); } }

const strewn = (e) => [['maskL', 276], ['maskR', -236], ['hood', -292], ['lock', 312], ...(e.remains ? [['case', -164]] : [])].map(([n, d]) => ({ n, x: e.x + e.face * d, y: e.fl, lie: true, t: 0, f: n === 'case' && e.face < 0 }));
const puff = (e, F, x) => { F.spawnFx('dust', x, e.fl); void e; }, ring = (e, x, y, H) => { for (let i = 0; i < 14; i++) { const g = (i / 14) * 2 * PI; e.bits.push({ x: x + cos(g) * 20, y: y - 4, vx: cos(g) * 3.4, vy: -1 - abs(sin(g)) * 2, g: 0.1, t: 0, life: 22, c: H[3 + (i % 3)] }); } }, nip = (e, x, y) => e.fx.push({ n: 'nip_' + col(e), x, y, per: 3, t: 0, last: 3, life: 12 });
// the box he is struck in: his whole height, but not his compasses
function setBox(e, F) {
  if (e.st === 'remains' || e.st === 'dying') { e.box = [e.x - 60, e.fl - 60, 120, 60]; return; } if (!F.an(e)) { e.box = [e.x - 32, e.y - 230, 64, 230]; return; }
  const c = anchor(e, F, 'crown'), h = anchor(e, F, 'hip'), b = anchor(e, F, 'chest'), m = anchor(e, F, 'hem'), y = min(c[1], e.fl - 140) - 2, X = [b[0] - 24, b[0] + 24, h[0] - 24, h[0] + 24, m[0] - 26, m[0] + 26, c[0]], x0 = min(...X), x1 = max(...X); e.headAt = [c[0], y - 12]; e.box = [x0, y, x1 - x0, e.fl - 8 - y];
}

// ---------------------------------------------------------------- his stones
const orbit = (e, F, s) => { const n = e.stones.length, a = F.G.tick * (e.ph === 2 ? 0.036 : 0.027) + (s.k / n) * 2 * PI; return [e.x + cos(a) * 100, e.fl - 128 + sin(a) * 44 + sin(F.G.tick * 0.05 + s.k * 2) * 5, sin(a) > 0]; };
const send = (s, x, y) => { s.m = 'at'; s.tx = x; s.ty = y; s.t = 0; s.front = true; }, home = (s, n = 46) => { s.m = 'home'; s.n = n; }, allHome = (e) => { e.stones.forEach((s, i) => { if (s.m !== 'orbit') home(s, (e.ph === 2 ? 34 : 44) + i * 3); }); };
const LOZ = { 4: [[0, 292], [70, 140], [0, 10], [-70, 140]], 6: [[0, 294], [66, 206], [66, 82], [0, 10], [-66, 82], [-66, 206]] };
function clear(e) { e.cords = []; e.cell = e.ray = e.ring = e.pts = e.arc = e.blast = null; e.posts = []; e.jets = []; for (const s of e.stones) if (s.m !== 'lie') home(s, 30); }
const groundAt = (e, x, y) => { let g = e.fl; for (const [c, up] of LEDGES) { const x0 = e.o + (c < 0 ? WIDE + c : c) * TT, h = e.fl - up * TT; if (x > x0 - 5 && x < x0 + 117 && y <= h + 4) g = min(g, h); } return g; }, under = (e, p) => (p.onGround ? p.y : groundAt(e, p.x, p.y));
// a man in the way of a line: his own box at the height the line has where he stands
function across(F, x0, y0, x1, y1, r, dmg, fromX) { const p = F.p, a = max(min(x0, x1), p.x - 7), b = min(max(x0, x1), p.x + 7); if (b < a) return false; const h = (x) => y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1), p0 = h(a), p1 = h(b), t = min(p0, p1) - r; return zap(F, a, t, max(2, b - a), max(p0, p1) + r - t, round(dmg), fromX); }

// the case, down his back and the skirt of him and out over the floor, until it stops and the plans run out of it
const WAY = [[-6, 90], [-40, 78], [-106, 11], [-178, 10]], WL = WAY.slice(1).map((p, i) => hypot(p[0] - WAY[i][0], p[1] - WAY[i][1])), DOWN = WL[0] + WL[1];
function slide(e, F, h) {
  h.t++; const was = h.d; h.v = h.d < DOWN ? min(4.4, h.v + 0.13) : h.v * 0.92; h.d = min(DOWN + WL[2], h.d + h.v); let d = h.d, k = 0; while (k < 2 && d > WL[k]) d -= WL[k++]; const u = d / WL[k], a = WAY[k], b = WAY[k + 1], X = a[0] + (b[0] - a[0]) * u;
  h.x = e.x + e.face * X; h.y = e.fl - a[1] - (b[1] - a[1]) * u; h.i = h.d < WL[0] * 0.6 ? 0 : h.d < DOWN - 10 ? 1 : h.d < DOWN + 7 ? 2 : 3; if (was < DOWN && h.d >= DOWN) { F.sfx('thud'); puff(e, F, h.x); }
  if (h.d > DOWN && h.v < 0.25) { h.lie = true; h.x += e.face * 14; h.y = e.fl; F.sfx('step'); }
}

// ---------------------------------------------------------------- every tick: the stones, and what has been drawn
function tickWorld(e, F, atk) {
  const live = atk > 0, lo = e.o + 20, hi = e.o + WIDE * TT - 20;
  for (const s of e.stones) {
    s.t++; const [ox, oy, fr] = orbit(e, F, s);
    if (s.m === 'orbit') { s.x += (ox - s.x) * 0.3; s.y += (oy - s.y) * 0.3; s.front = e.st === 'snip' ? s.front && abs(s.x - e.x) < 50 : fr; }   // (none of them goes by in front of his hands while the shears are out)
    else if (s.m === 'at') { s.x += (s.tx - s.x) * 0.5; s.y += (s.ty - s.y) * 0.5; if (abs(s.tx - s.x) < 1) { s.x = s.tx; s.y = s.ty; } }
    else if (s.m === 'home') { s.front = fr; const k = 1 / max(1, s.n--); s.x += (ox - s.x) * k; s.y += (oy - s.y) * k; if (s.n <= 0) { s.m = 'orbit'; } }
    else if (s.m === 'ward') { const q = LOZ[e.stones.length][s.k] || [0, 140]; s.front = q[0] !== 0 ? s.k % 2 === 1 : s.k > 0; s.x += (e.x + q[0] - s.x) * 0.24; s.y += (e.fl - q[1] - s.y) * 0.24; }
    else if (s.m === 'flung') { s.vy += 0.24; s.x = F.clamp(s.x + s.vx, lo, hi); s.y += s.vy; if (s.y > e.fl - 26) { s.y = e.fl - 26; s.vy *= -0.4; s.vx *= 0.6; if (s.t > 40) home(s, 50); } }
    else if (s.m === 'fall' && s.t > 0) { s.vy += 0.3; s.x = F.clamp(s.x + s.vx, lo, hi); s.y += s.vy; if (s.y > e.fl - 14) { s.m = 'dead'; s.y = e.fl; F.sfx('thud'); F.shake(2); burst(e.bits, s.x, e.fl - 6, 7, [...DUST, HUE.r[4]], { sx: 4, sy: 3 }); puff(e, F, s.x); } }
  }
  e.ward = e.stones.every((s) => s.m === 'orbit');
  // cords: `left` ticks till it is let go, then ten of burning
  for (const q of e.cords) { q.t++; if (q.left > 0) { if (--q.left === 0) { q.on = 1; F.sfx('cast'); F.shake(4); const a = e.stones[q.a], b = e.stones[q.b]; nip(e, a.x, a.y); nip(e, b.x, b.y); } } else if (q.on > 0) { q.on++; const a = e.stones[q.a], b = e.stones[q.b]; if (live && q.on < 9 && !q.hit && across(F, a.x, a.y, b.x, b.y, 5, atk * 1.05, a.x)) q.hit = true; if (q.on > 12) { q.done = true; for (const k of [q.a, q.b]) home(e.stones[k], 34); } } }
  if (e.cords.length && e.cords.every((q) => q.done)) e.cords = [];
  if (e.cell) { const C = e.cell; C.t++; C.age++; const p = F.p, a = C.sd > 0 ? C.x1 : C.x0, b = C.sd > 0 ? C.x0 : C.x1, h = C.y1 - C.y0; if (C.on > 0) { C.on++; if (live && C.on < 13 && !C.hit && zap(F, C.x0 + 4, C.y0, C.x1 - C.x0 - 8, h, round(atk * 1.15), p.x - 1)) C.hit = true; if (C.on > 16) { e.cell = null; allHome(e); } } else if (live && !C.bit && C.t > 6) { if ((C.n >= 1 && zap(F, a - 3, C.y0, 6, h, round(atk * 0.7), (C.x0 + C.x1) / 2)) || (C.n >= 3 && zap(F, b - 3, C.y0, 6, h, round(atk * 0.7), (C.x0 + C.x1) / 2))) C.bit = true; } }
  if (e.ring) { const R = e.ring; if (R.on > 0) { R.on++; if (live && R.on < 16 && !R.hit) { if (R.k === 'in' ? zap(F, R.x - RADIUS + 4, e.fl - 70, RADIUS * 2 - 8, 70, round(atk * 1.3), R.x) : (zap(F, e.o, e.fl - 34, R.x - RADIUS - 4 - e.o, 34, round(atk * 1.2), F.p.x + 1) || zap(F, R.x + RADIUS + 4, e.fl - 34, e.o + WIDE * TT - R.x - RADIUS - 4, 34, round(atk * 1.2), F.p.x - 1))) R.hit = true; } if (R.on > 20) e.ring = null; } }
  for (const q of e.posts) { q.t++; if (live && !q.hit && q.t > 3 && q.t < 36 && zap(F, q.x - 11, e.fl - 66, 22, 66, round(atk * 0.8), q.x)) q.hit = true; } e.posts = e.posts.filter((q) => q.t < 44);
  if (e.bolt) e.boltAt = { x: e.bolt.x, y: e.bolt.y, t: e.bolt.t }; else if (e.boltAt) { if (e.boltAt.t > 26 && live) e.jets.push({ x: e.boltAt.x, y: e.boltAt.y, t: 0 }); e.boltAt = null; } for (const q of e.jets) q.t++; e.jets = e.jets.filter((q) => q.t < 21);   // (what answers a man who keeps out of it altogether: it comes up under him as the rest of it does)
  if (e.blast) { const B = e.blast; B.t++; if (live && B.t > 1 && B.t < 13 && !B.hit && zap(F, B.x - BURST + 3, e.fl - 78, BURST * 2 - 6, 78, round(atk * 1.25), B.x)) B.hit = true; if (B.t > 22) e.blast = null; }
  if (e.ray) { const R = e.ray; R.t++; if (R.on > 0) { R.on++; const a = anchor(e, F, 'eye'), P = [[a[0], a[1]], ...R.k.map((k) => [e.stones[k].x, e.stones[k].y])]; if (live && R.on < 15 && !R.hit) for (let j = 0; j < P.length - 1; j++) if (across(F, P[j][0], P[j][1], P[j + 1][0], P[j + 1][1], 5, atk * 1.2, P[j][0])) { R.hit = true; break; } if (R.on > 16) { e.ray = null; allHome(e); } } else if (R.left > 0) R.left--; }
  for (const h of e.loose) if (h.d !== undefined && !h.lie) slide(e, F, h); else if (!h.lie) { h.t++; h.vy += 0.2; h.x = F.clamp(h.x + h.vx, lo, hi); h.y += h.vy; if (h.y > e.fl - 8) { h.y = e.fl; h.lie = true; F.sfx(h.n === 'lock' ? 'clang' : h.n === 'hood' ? 'step' : 'clank'); if (h.n !== 'hood') burst(e.bits, h.x, e.fl - 3, 5, h.n === 'lock' ? SPARK : PORC, { sx: 3, sy: 3 }); } }
  for (const s of e.fx) s.t++; e.fx = e.fx.filter((s) => s.t < s.life); stepBits(e.bits, e.fl - 1); if (e.bits.length > 150) e.bits.splice(0, e.bits.length - 150);
}

// ---------------------------------------------------------------- what he does
const guard = (e, F, ad) => !(e.guardCd > 0) && !(e.openT > 0 && e.cd > 1) && e.press >= 3 && ad < 170 && F.p.y > e.fl - 90;
const swept = (e, F, a, b, top, bot, dmg) => zap(F, e.x + (e.face > 0 ? a : -b), e.fl - top, b - a, top - bot, round(dmg), e.x);
function snip(e, F, go, P2, atk) {
  const h = at(F, e, 'hit'); if (is(F, e, 'open')) F.sfx('tell'); if (e.at === h - 9) F.sfx('grind'); e.zone = e.at >= at(F, e, 'open') && e.at < h ? [{ x: e.x + e.face * 121, y: e.fl, w: 148, hot: e.at > h - 12 }] : null;
  if (e.at === h - 2) F.sfx('swingHeavy'); if (e.at === h) { F.sfx('clang'); F.shake(6); const x = e.x + e.face * 190; nip(e, x, e.fl - 4); burst(e.bits, x, e.fl - 3, 9, SPARK, { sx: 6, sy: 5 }); burst(e.bits, x, e.fl - 3, 12, DUST, { sx: 4, sy: 6 }); puff(e, F, x); }
  if (e.at >= h && e.at < h + 4 && !e.hitOnce && swept(e, F, 48, 195, 50, 0, atk * 1.25)) e.hitOnce = true;
  if (e.at > h + 6 && e.at < at(F, e, 'free')) e.stuckT = 2; if (is(F, e, 'tug') || e.at === at(F, e, 'tug') + 15) { F.sfx('creak'); burst(e.bits, e.x + e.face * 190, e.fl - 2, 4, DUST, { sx: 2.4, sy: 3 }); } if (is(F, e, 'free')) F.sfx('clank'); if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 30; }
}
// how many strides there is room for
const strides = (e, P2) => { const w = e.face > 0 ? e.o + WIDE * TT - 40 - e.x : e.x - e.o - 40; return min(P2 ? 5 : 3, floor((w - 96) / PACE)); };
function stride(e, F, go, P2, atk) {
  const an = F.an(e);
  if (e.st === 'setup') {
    if (is(F, e, 'held')) { F.sfx('tell'); const t = [anchor(e, F, 'tipP')[0], anchor(e, F, 'tipQ')[0]], x = e.face > 0 ? max(...t) : min(...t), n = strides(e, P2); e.pivot = x; e.step = 0; e.pts = Array.from({ length: n }, (_, i) => ({ x: x + e.face * PACE * (i + 1), hot: i === 0 })); for (const q of e.pts) burst(e.bits, q.x, e.fl - 2, 2, HUE[col(e)].slice(3), { sx: 2, sy: 3 }); }
    if (F.done(e)) { go('stride'); e.gait = 0; }
    else return;
  }
  if (e.st === 'stride') {   // he goes round on the point that is down, exactly: it never slips
    const T = P2 ? 17 : 22, g = e.gait++, k = min(0.999, g / (T - 4)), i = floor(k * 8), tip = an.tipP && an.tipQ ? (an.tipP[0][0] > an.tipQ[0][0] ? 'tipP' : 'tipQ') : null; if (g === 0) F.sfx('creak'); if (g === floor(T * 0.45)) F.sfx('swingHeavy');
    e.at = frameStart(F, e, i); if (tip) e.x = e.pivot - e.face * an[tip][i][0]; if (g < T) return;
    const q = e.pts && e.pts[e.step]; e.pivot += e.face * PACE; e.step++; e.gait = 1; e.at = 0; if (tip) e.x = e.pivot - e.face * an[tip][0][0]; if (q) { q.done = true; const n = e.pts[e.step]; if (n) n.hot = true; }
    F.sfx('slam'); F.shake(5); burst(e.bits, e.pivot, e.fl - 3, 9, [...DUST, ...HUE[col(e)].slice(3)], { sx: 5, sy: 6 }); nip(e, e.pivot, e.fl - 4); if (zap(F, e.pivot - 18, e.fl - 74, 36, 74, round(atk * 1.15), e.x)) e.hitOnce = true; if (P2) e.posts.push({ x: e.pivot, t: 0 });
    if (!e.pts || e.step >= e.pts.length) { e.pts = null; go('stick'); F.shake(7); } return;
  }
  if (e.at > 4 && e.tm < 50) e.stuckT = 2; if (is(F, e, 'tug') || e.tm === 32) F.sfx('creak'); if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 30; }
}
function around(e, F, go, P2) {
  const a = at(F, e, 'go') - 2, b = at(F, e, 'done'); if (is(F, e, 'open')) { F.sfx('tell'); e.ring = { x: e.x, f: 0, k: P2 && Math.random() < 0.5 ? 'out' : 'in', on: 0, left: 99 }; }
  const R = e.ring; if (R && !R.on) { R.x = e.x; R.f = 360 * F.clamp((e.at - a) / (b - a), 0, 1); R.left = b + 3 - e.at; if (e.at > a && e.at < b && e.at % 7 === 0) F.sfx('swing'); if (e.at > a && e.at < b) { const g = (R.f / 180) * PI; burst(e.bits, R.x + e.face * cos(g) * RADIUS, e.fl + sin(g) * 9 - 2, 1, HUE[col(e)].slice(3), { sx: 1.4, sy: 3 }); } if (R.left <= 0) { R.on = 1; F.sfx('cast'); F.sfx('slam'); F.shake(8); } }
  if (R && R.on > 12) e.bare = true; if (F.done(e)) { go('idle'); e.cd = P2 ? 26 : 38; }
}
// a cord between two stones either side of a man. y: over what he stands on
function rule(e, F, go, P2) {
  const p = F.p; if (is(F, e, 'up')) {
    F.sfx('tell'); const y = under(e, p), pl = at(F, e, 'pluck') - e.at, lo = e.o + 30, hi = e.o + WIDE * TT - 30, x0 = max(lo, p.x - 160), x1 = min(hi, p.x + 160), S = e.stones, r = Math.random(), k = P2 ? (r < 0.34 ? 'slant' : r < 0.68 ? 'pair' : r < 0.84 ? 'low' : 'high') : (e.lastRule === 'low' ? r < 0.3 : r < 0.7) ? 'low' : 'high'; e.lastRule = k;
    const lay = (i, h0, h1, left) => { send(S[i], x0, y - h0); send(S[i + 1], x1, y - h1); e.cords.push({ a: i, b: i + 1, t: 0, left, on: 0 }); }; if (k === 'low') lay(0, 15, 15, pl); else if (k === 'high') lay(0, 46, 46, pl); else if (k === 'slant') { const d = r < 0.17; lay(0, d ? 12 : 108, d ? 108 : 12, pl); } else { const d = r < 0.51; lay(0, d ? 15 : 46, d ? 15 : 46, pl); lay(2, d ? 46 : 15, d ? 46 : 15, pl + 26); }
  }
  if (is(F, e, 'pluck')) F.sfx('swing'); if (e.at > at(F, e, 'pluck') + 6 && !(e.cords.length > 1)) e.bare = true; if (F.done(e)) { go('idle'); e.cd = P2 ? 26 : 34; }
}
// a box round a man, one side at a time
function cell(e, F, go, P2) {
  const p = F.p; if (is(F, e, 's0')) { F.sfx('tell'); const y = under(e, p), x0 = F.clamp(p.x - 59, e.o + 24, e.o + WIDE * TT - 142), sd = Math.random() < 0.5 ? 1 : -1; e.cell = { x0, x1: x0 + 118, y0: y - 104, y1: y, sd, n: 0, t: 0, age: 0, on: 0 }; [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b], i) => send(e.stones[i], a ? x0 + 118 : x0, b ? y - 22 : y - 104)); }
  const C = e.cell; if (C && !C.on) { [1, 2, 3].forEach((n) => { if (C.n < n && e.at >= at(F, e, 's' + n)) { C.n = n; C.t = 0; F.sfx('swing'); F.sfx('tick'); } }); C.left = at(F, e, 'fist') - e.at; if (C.left <= 0) { C.on = 1; F.sfx('cast'); F.shake(6); } }
  if (e.at > at(F, e, 'fist') + 12) e.bare = true; if (F.done(e)) { go('idle'); e.cd = P2 ? 24 : 34; }
}
function ward(e, F, go, tm, atk) {
  if (e.st === 'burst') { if (F.done(e)) { go('spent'); e.rest = 34; } return; } const a = at(F, e, 'w0'); if (e.at > a) e.at = a + (tm % 18); if (tm % 16 === 0) F.sfx('tick');
  if (e.broken) { F.sfx('slam'); F.sfx('clang'); F.shake(9); F.freeze(5); for (const s of e.stones) { s.m = 'flung'; s.t = 0; s.vx = F.rnd(-5, 5); s.vy = F.rnd(-5, -2); burst(e.bits, s.x, s.y, 5, HUE[col(e)].slice(2), { sx: 5, sy: 4 }); } e.guardCd = 420; go('broken'); return; }
  if (tm >= 74) { F.sfx('cast'); F.sfx('slam'); F.shake(9); e.guardCd = 460; e.blast = { x: e.x, t: 0 }; for (const s of e.stones) { nip(e, s.x, s.y); s.m = 'flung'; s.t = 0; s.vx = sign(s.x - e.x || (s.k & 1 ? 1 : -1)) * F.rnd(3, 6); s.vy = F.rnd(-4, -1); } ring(e, e.x, e.fl - 90, HUE[col(e)]); ring(e, e.x, e.fl, HUE[col(e)]); go('burst'); }
}
// out of his brow, down off one stone and up off the next. The peaks of it are the way out
function eye(e, F, go) {
  const w = at(F, e, 'ray') - 2; if (e.at === w && (e.held = (e.held || 0) + 1) < 9) e.at--; else if (e.at > w) e.held = 0;
  const p = F.p; if (is(F, e, 'aim')) { F.sfx('tell'); F.sfx('orbRise'); const d = e.face, S = 86, y = e.fl, near = e.x + d * 74; let x = p.x; while ((x - near) * d > 2 * S) x -= d * 2 * S; while ((x - near) * d < 0) x += d * 2 * S; const k = []; for (let i = 0; i < e.stones.length; i++) { const X = x + d * S * i; if (X < e.o + 24 || X > e.o + WIDE * TT - 24) break; send(e.stones[i], X, y - (i % 2 ? 112 : 10)); k.push(i); } e.ray = { k, t: 0, on: 0, left: at(F, e, 'ray') - e.at + 8 }; }
  if (is(F, e, 'ray') && e.ray) { e.ray.on = 1; F.sfx('cast'); F.sfx('slam'); F.shake(8); for (const k of e.ray.k) nip(e, e.stones[k].x, e.stones[k].y); } if (is(F, e, 'dim')) { F.sfx('groan'); e.bare = true; } if (F.done(e)) { go('idle'); e.cd = 24; }
}
// at half his life
function crack(e, F, go) {
  if (e.tm === 1) for (const s of e.stones) { s.m = 'flung'; s.t = -30; s.vx = F.rnd(-4, 4); s.vy = -3; } for (const k of ['hand', 'c1', 'c2']) if (is(F, e, k)) { F.sfx('clank'); F.shake(3); const h = anchor(e, F, 'face'); burst(e.bits, h[0], h[1], 6, PORC, { sx: 3, sy: 3 }); }
  if (is(F, e, 'off')) { e.ph = 2; const h = anchor(e, F, 'head'), d = e.face; F.sfx('slam'); F.sfx('groan'); F.shake(10); F.freeze(6); for (const [n, x, vx, vy] of [['maskL', 14, 2.4, -3.4], ['maskR', 12, -1.2, -4.6], ['hood', -14, -3.4, -4], ['lock', 10, 3.2, -1.2]]) e.loose.push({ n, x: h[0] + d * x, y: h[1] + (n === 'lock' ? 44 : 0), vx: d * vx, vy, t: 0, lie: false }); burst(e.bits, h[0], h[1], 18, [...HUE.r.slice(2), ...PORC], { sx: 7, sy: 5 });
    for (let i = e.stones.length; i < 6; i++) { const s = { k: i, x: F.clamp(e.x + (i & 1 ? 132 : -132), e.o + 40, e.o + WIDE * TT - 40), y: e.fl - 26, m: 'home', n: 66, t: 0, front: true }; e.stones.push(s); nip(e, s.x, s.y); burst(e.bits, s.x, e.fl - 3, 8, DUST, { sx: 4, sy: 5 }); } }
  if (is(F, e, 'opens')) F.sfx('orbRise'); if (is(F, e, 'wide')) { F.sfx('tell'); F.shake(6); const h = anchor(e, F, 'eye'); nip(e, h[0], h[1]); allHome(e); } if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 10; e.n = 3; e.last = ''; }
}
