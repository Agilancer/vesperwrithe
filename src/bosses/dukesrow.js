// Duke Ormolu, boss of Dukes' Row in the City State of Phobos (src/phobos.js): the richest man in it, and the best fed. He keeps his garden
// for Velscour while the city goes hungry, and clips it himself, because nobody else gets the hounds right. (Ormolu is gilt that is not gold.)
// Beating him gives the Gilded Key. Art: tools/art/bosses/dukesrow.mjs (each picture is cut up, `more` names its other pieces; an atlas for
// each half of the fight, one for what goes between them and after, one for what is loose in it). His garden is painted whole
// (tools/art/phobos/ormolugarden.mjs).
//
// A MAN WHO HAS NEVER HAD TO HURRY. All of it is what he does in his garden of a morning; the marks lie on the grass for a low cut (over it)
// and hang in the air for a high one (under it).
//   the Mow       bent to the turf, three bites, a step to each: jump every one, or be out of it. The last goes in the ground and stays there
//   the Topping   the shears under his eye, wide open; then out with them level at a man's head. Duck. He tops a man on a ledge too
//   the Whistle   a hound of clipped box shakes itself on its plinth, and comes. Over it, or cut it down (his own shears will do)
//   the Largesse  a fistful of ducats across the grass, and see how good he is. Nobody is meant to pick one up. Pick one up and he comes at a
//                 run and brings the shears down on the place, and has them stuck in it a good while: the best chance there is of him
//   the Bump      a man too close to him: he draws his belly in, and lets it go
//   the Snuff     (his guard) pressed, he has a moment, if you please: blows bounce off his waistcoat while he takes his snuff, and then he
//                 sneezes. Be behind him, or out of the way of it. A heavy blow puts the box in his face, and there is no end to it
// At half his life one of his own hounds has his wig off him, and keeps it; and he pulls the shears in two.
//   (bald)        the Lunge, as his fencing master taught it (over the point, or out past it); the Reaping, low, high and low, a step to each;
//                 the Fetch, a blade thrown flat at head height, which a hound brings him back along the ground, crosswise in its mouth; the
//                 Clash, both blades rung over his head, and two hounds from either hand
// At his end he looks round for his chair, and it is not there, and he sits down on the grass. One moment. The hound brings him back his wig.
import { lean, own, struck } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, WIDE = 80, MAN = 'boss_dukesrow', BALD = 'boss_dukesrow_bald', FALL = 'boss_dukesrow_fall', LOOSE = 'boss_dukesrow_loose';
const GOLD = ['#a8721c', '#d9a633', '#f7d868', '#fff6c4'], LEAF = ['#10281e', '#1a3a26', '#285030', '#3c6a3a'], POWDER = ['#c5b59a', '#ebe1c2', '#fffaea'], TURF = ['#1a3a26', '#285030', '#3c6a3a', '#5a4028'], CHINA = ['#8d859b', '#c7bfcb', '#ede7e4'], SNUFF = ['#5c3018', '#844c20', '#ac6e2e'];
const LEDGES = [[4, 9, 6], [-13, 9, 6], [17, 5, 3], [-22, 5, 3]];   // [first column (from the east wall if < 0), how many, rows over the grass]
// the hounds' plinths, and how high they stand: the garden's painter draws them there, he keeps the hounds
export const PLINTHS = [416, 512, 768, 864], PH = 40;
const STEP = 96, RALLY = 0.4, LINE = 46;   // the ground one turn of his walk covers; what of his life is left him till the wig goes; a line hung this high is a head's
// which foot is down, and from when: he is moved over it, and it stays where it is. (Keys of the clips: tools/art/bosses/_ormolu_clips.mjs)
const FEET = { mow: [['b1', 'N'], ['o2', 0], ['b2', 'F'], ['o3', 0], ['tug', 'N']], top: [['held', 'F'], ['after', 'N']], toph: [['held', 'F'], ['hit', 'N']], chop: [['held', 'F'], ['stuck', 'N']], lunge: [['', 'N'], ['held', 'F'], ['out', 'N']], reap: [['b1', 'N'], ['hi', 0], ['b2', 'F'], ['lo2', 0], ['stuck', 'N']], hurl: [['held', 'F'], ['after', 'N']], sneeze: [['', 'F'], ['choo', 'N']], bump: [['', 'N'], ['drawn', 'F'], ['hit', 'N']] };
const at = (F, e, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 1e9 : frameStart(F, e, k); };
const is = (F, e, name) => e.at === Math.max(1, at(F, e, name));   // (the clock has already struck one when a move is first asked)
const { abs, round, max, min, floor, sign, hypot, sin, cos, PI } = Math;

export default lean({
  area: 'dukesrow', id: 'dukesrow', name: 'Duke Ormolu', remains: true, outdoor: true,
  hp: 600, atk: 11, def: 1, xp: 430, gold: [90, 160], w: 34, h: 240, armour: true, touch: 0,
  weak: ['fire'], resist: ['dark'], immune: [],

  // what is laid here are the ledges of his garden: a terrace at each end, and the plinth of an urn before each
  arena(r, A) { r.cellKind = Array(r.cw).fill('garden'); for (const [c, n, up] of LEDGES) { const x0 = c < 0 ? A.W + c : c; A.plat(x0, x0 + n - 1, A.floor - up); } },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.guardCd = 200; e.stuckT = 0; e.wob = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - WIDE) >> 1) * TT; e.bits = []; e.zone = null; e.blast = null; e.shoots = []; e.fly = []; e.money = []; e.loose = []; e.thief = null; e.thiefCd = 0; e.blade = null; F.need(LOOSE);
    e.hounds = PLINTHS.map((c, i) => { const x = e.o + c; return { i, home: x, x, y: e.fl - PH, d: x < e.x ? 1 : -1, st: 'sit', t: i * 40 }; }); e.seat = { x: e.x - e.face * 16, f: e.face < 0 }; e.stood = e.x + e.face * 84;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.atlas = FALL; F.need(FALL); e.st = 'remains'; e.harmless = true; e.ph = 2; F.anim(e, 'death'); e.at = 9999; e.stood = null; ending(e, F, true); }
    else { e.atlas = FALL; F.need(FALL); F.anim(e, 'intro'); e.at = 0; }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(intro|wait|rage)$/.test(e.st)) return false;
    if (e.st === 'snuff') { if (own(a) && a.cls === 'heavy') e.broken = true; else if (!a.quiet) { F.sfx('thud'); e.wob = 10; } return false; }
    if (own(a)) e.press += e.openT > 0 ? 0.6 : 1;   // he is being pressed: he will not stand it long
    if (e.ph === 1) { const fl = Math.ceil(e.hpMax * RALLY); if (e.hp - dmg < fl) e.hp = fl + dmg; }
  },

  think(e, F) {
    shelf(e); if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, atk = F.st(e).atk, go = (s, anim = s) => { e.st = s; e.tm = 0; e.hitOnce = false; e.zone = null; e.broken = false; e.gait = 0; F.anim(e, anim, true); e.pic = 0; };
    tickWorld(e, F, atk); if (e.zone || e.blade) e.perchT = min(e.perchT || 0, 260);   // (never two marks at once under one man)
    if (e.guardCd > 0) e.guardCd--; if (e.thiefCd > 0) e.thiefCd--; if (e.wob > 0) e.wob--; if (e.press > 0 && F.G.tick % 110 === 0) e.press = max(0, e.press - 1); if (e.stuckT > 0) e.stuckT--;
    if (!P2 && e.hp < e.hpMax * 0.8) { F.need(BALD); F.need(FALL); }
    e.hugT = 0; e.hugTell = 0;   // (he sees to a man who stands against him himself: the Bump)
    const dx = p.x - e.x, ad = abs(dx), h = p.onGround ? e.fl - p.y : 0, away = dx * e.face < -14;
    switch (e.st) {
      case 'wait': go('intro'); e.harmless = true; break;
      case 'intro': intro(e, F, go); break;
      case 'idle': case 'walk': {
        if (!P2 && e.hp < e.hpMax * 0.5 && F.need(BALD) && F.need(FALL)) { clear(e); go('rage'); e.atlas = FALL; F.anim(e, 'rage', true); e.harmless = true; e.openT = 0; F.sfx('groan'); rob(e, F); break; }
        if (guard(e, F, ad)) { F.face(e); go('snuff'); e.press = 0; break; }
        if (e.thief && e.thiefCd <= 0) { go('storm'); F.face(e); F.sfx('groan'); F.sfx('tell'); break; }
        if (e.st === 'walk' && --e.cd > 0) { walk(e, F, P2 ? 5 : 4, P2 ? 8 : 16); if (e.gait % (P2 ? 4 : 8) === 0 && away) { go('turn'); e.cd = 3; } else if (ad < 150) e.cd = min(e.cd, 2); break; }
        if (away) { go('turn'); break; } if (--e.cd > 0) { if (e.anim !== 'idle') F.anim(e, 'idle'); e.st = 'idle'; break; }
        e.n++; let k = choose(e, F, P2, ad, h); if (k === 'walk') { go('walk'); e.cd = 80; break; } e.last = k; if (k !== 'whistle' && k !== 'purse' && k !== 'clash') F.sfx('creak'); go(k);
        { const M = F.G.msg; if (M && M.lord) M.t = max(M.t, (M.life || 230) - 12); } break;   // (his line comes down before his hand does)
      }
      case 'turn': if (is(F, e, 'half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const c = e.cd; go('idle'); e.cd = min(c, 3); } break;
      case 'mow': mow(e, F, go, atk); break;
      case 'top': case 'toph': top(e, F, go, atk); break;
      case 'whistle': case 'clash': whistle(e, F, go, P2); break;
      case 'purse': purse(e, F, go); break;
      case 'storm': case 'chop': chop(e, F, go, atk, ad, away); break;
      case 'bump': bump(e, F, go, P2, atk); break;
      case 'snuff': case 'sneeze': case 'fit': snuff(e, F, go, P2); break;
      case 'spent': if (tm % 38 === 20) F.sfx('groan'); if (tm > e.rest) go('up'); break;
      case 'up': if (F.done(e)) { go('idle'); e.cd = 8; } break;
      case 'rage': rage(e, F, go); break;
      case 'lunge': lunge(e, F, go, atk); break;
      case 'reap': reap(e, F, go, atk); break;
      case 'hurl': case 'stand': case 'fetchit': case 'pick': hurl(e, F, go, atk, h); break;
    }
    shelf(e); plant(e, F); e.y = e.fl; e.x = F.clamp(e.x, e.o + 70, e.o + WIDE * TT - 70);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, i = F.frame(e), an = F.an(e), f = e.face < 0;
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    // what is his and is not in his hands, under everything
    if (e.seat && !(e.st === 'intro' && e.at < at(F, e, 'rise') + 9) && e.st !== 'wait') kit('chair', e.seat.x, fl, e.seat.f);
    if (e.stood && (e.st === 'wait' || (e.st === 'intro' && e.at < at(F, e, 'rise') + 9))) kit('stood', e.stood, fl, e.face < 0);
    for (const q of e.loose) kit(q.n + (q.lie ? q.lies ?? '' : q.n === 'cup' ? (q.t >> 2) % 3 : q.n === 'drop' ? q.i : ''), q.x, q.y, !!q.f);
    for (const m of e.money) if (m.lie && (m.t < 560 || (tk >> 2) & 1)) kit('ducats' + ((tk + m.x) % 90 < 30 ? floor(((tk + m.x) % 90) / 6) : 5), m.x, fl); else if (!m.lie) kit('coin' + ((m.t >> 1) & 3), m.x, m.y);
    for (const q of e.hounds) if (!q.front) dog(q, kit);
    // where it is coming
    if (e.zone && e.st !== 'bump') for (const z of e.zone) mark(ctx, z.x - cx, z.y - cy, z.w, z.hot, tk, z.up);
    if (e.bolt) mark(ctx, e.bolt.x - cx, e.bolt.y - cy, 52, e.bolt.t > 12, tk, 0);
    if (e.blade && e.blade.st === 'stuck') kit('stuck', e.blade.x, e.blade.y, e.blade.d < 0); if (e.blade && e.blade.st === 'lie') kit('in0', e.blade.x, fl, e.blade.d < 0);
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy + (e.wob > 0 && e.st === 'snuff' ? (e.wob >> 1) & 1 : 0), f);
    for (const q of e.shoots) if (q.t < 26) kit(q.t < 3 || q.t > 21 ? 'shoot0' : 'shoot1', q.x, q.y);
    for (const q of e.hounds) if (q.front) dog(q, kit);
    if (e.blade && e.blade.st === 'fly') kit('spin' + ((e.blade.t >> 1) & 7), e.blade.x, e.blade.y, e.blade.d < 0);
    if (e.zone && e.st === 'bump') for (const z of e.zone) mark(ctx, z.x - cx, z.y - cy, z.w, z.hot, tk, z.up);   // (over his shoes: he is standing on it)
    if (e.blast) { const B = e.blast; kit('choo' + min(5, B.t < 3 ? 0 : B.t < 7 ? 1 : B.t < 13 ? 2 : B.t < 18 ? 3 : B.t < 23 ? 4 : 5), B.x, fl, B.d < 0); }
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.tg = null; e.cue = null; e.zone = null; e.stuckT = 0; e.tm = 0; e.harmless = true; e.y = e.fl; clear(e); F.need(FALL); e.ph = 2; e.fell = false;
    e.x = F.clamp(e.x, e.o + 170, e.o + WIDE * TT - 170); e.st = 'dying'; e.atlas = FALL; F.anim(e, 'death', true); F.shake(9); F.sfx('groan'); for (const h of e.hounds) if (!/^(sit|gone|wig)$/.test(h.st)) leaves(e, F, h, 0);
    if (!e.hounds.some((h) => h.st === 'wig')) { e.hounds[0].st = 'wig'; e.hounds[0].x = e.hounds[0].home; } if (e.st === 'dying') for (const [d, x] of [[-1, -52], [1, 66]]) e.loose.push({ n: 'drop', x: e.x + e.face * x, y: e.fl - 180, vx: e.face * d * 2.2, vy: -2.4, t: 0, i: 0, f: d * e.face < 0, lies: d > 0 ? 0 : 1 }); return true;
  },
  // everything goes from his hands; he looks round for his chair; he sits down on the grass. One moment. And the hound comes with his wig, and lies down by him, and is a bush
  dieThink(e, F) {
    e.tm++; tickWorld(e, F, 0); setBox(e, F); if (e.st === 'remains') return;
    if (is(F, e, 'feel')) F.sfx('groan'); if (is(F, e, 'sat')) { F.sfx('slam'); F.shake(11); for (const d of [-30, 0, 30]) F.spawnFx('dust', e.x + d, e.fl); for (let i = 0; i < 9; i++) e.money.push({ x: e.x + e.face * 14, y: e.fl - 34, vx: F.rnd(-3.4, 3.4), vy: F.rnd(-5.4, -2.6), t: 0, dead: true }); e.loose.push({ n: 'pouch', x: e.x + e.face * 6, y: e.fl - 30, vx: -e.face * 1.4, vy: -2, t: 0 }); }
    if (is(F, e, 'wait')) F.sfx('tell'); if (is(F, e, 'droop')) F.sfx('groan');
    const w = e.hounds.find((h) => h.st === 'wig'); if (w && e.at >= at(F, e, 'rest')) { F.sfx('step'); w.st = 'home'; w.t = 0; w.d = sign(e.x - w.x) || 1; w.to = e.x + (w.x < e.x ? -1 : 1) * 118; }
    if (e.hounds.some((h) => h.st === 'bush') || e.tm > 900) { e.st = 'remains'; e.remains = true; e.at = 9999; } else if (F.done(e)) e.at = 9999;
  },
}, { hide: 0.06, open: 50, hugN: 1e9, perch: 280, glint: (e) => e.headAt, reel: (e) => e.st === 'fit' || e.st === 'spent' || e.stuckT > 0, bite: (e) => (e.st === 'fit' || e.st === 'chop' ? 1.05 : 0.95),
  atk: (e) => /^(mow|top|toph|whistle|clash|storm|chop|bump|snuff|sneeze|lunge|reap|hurl|stand|fetchit|pick|rage)$/.test(e.st) && !(e.stuckT > 0) });

// ---------------------------------------------------------------- what is seen
// where it will come: a bar on the grass with its teeth up for a low cut; hung at a man's head with its teeth down for a high one; hot: it is coming
function mark(ctx, x, y, w, hot, tk, up) {
  x = round(x); y = round(y); w = round(w); const h = w >> 1, on = hot && (tk >> 2) & 1, a = on ? '#ff7a6a' : hot ? '#d2433a' : '#a81d2b', b = on ? '#ffd84a' : hot ? '#ff7a6a' : '#d2433a', n = hot ? 6 : 3; ctx.fillStyle = '#14080c'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5); ctx.fillStyle = a; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#14080c'; ctx.fillRect(x + i - 1, up ? y : y - 4 - n, 5, n + 1); ctx.fillStyle = b; ctx.fillRect(x + i, up ? y : y - 3 - n, 3, n); }
}
function dog(q, kit) {
  const t = q.t, fl = q.d < 0; let n = null, dx = 0; switch (q.st) {
    case 'sit': n = 'sit'; break; case 'wig': n = 'sitw'; break; case 'stir': n = 'stir' + ((t >> 2) & 1); dx = (t >> 1) & 1 ? 1 : -1; break; case 'crouch': n = 'crouch'; break;
    case 'gone': if (t > 420) n = t < 470 ? 'shoot0' : t < 520 ? 'shoot1' : 'sit'; break;
    case 'air': n = q.has === 'wig' ? 'runw4' : q.vy < 1 ? 'leap' : 'fall'; break; case 'on': n = 'tug' + (q.pull ?? 0); break;
    case 'home': case 'run': n = (q.has === 'wig' || q.st === 'home' ? 'runw' : q.has === 'blade' ? 'runb' : 'run') + (q.hold > 0 ? (q.hold >> 2) & 1 : floor(t / (q.st === 'home' ? 6 : 4)) % 6); break;
    case 'give': n = t < 20 ? 'standw' : t < 44 ? 'bow' : 'stand'; break; case 'lie': n = t < 26 ? 'lie0' : 'lie1'; break; case 'bush': n = 'bush'; break; } if (n) kit(n, q.x + dx, q.y, fl);
}
// the box he is struck in: himself, and not his shears, nor all of his wig
function setBox(e, F) {
  if (e.st === 'remains' || e.st === 'dying') { e.box = [e.x - 50, e.fl - 90, 100, 90]; return; } if (!F.an(e)) { e.box = [e.x - 38, e.y - 226, 76, 226]; return; }
  const c = anchor(e, F, 'crown'), h = anchor(e, F, 'hip'), b = anchor(e, F, 'chest'), m = (h[0] + b[0]) / 2 + e.face * 6, y = min(c[1] + 16, e.fl - 120); e.headAt = [c[0], min(c[1], e.fl - 150) - 10]; e.box = [m - 38, y, 76, e.fl - y];
}

// ---------------------------------------------------------------- how he goes
const THERE = /^(snuff|sneeze|fit|spent|up|rage|death)$/, shelf = (e) => { if (e.ph === 2 || e.st === 'rage') e.atlas = THERE.test(e.anim) ? FALL : BALD; else e.atlas = e.anim === 'intro' ? FALL : MAN; };   // (which atlas a motion of his is in, the wig once gone)
function plant(e, F) {
  const L = FEET[e.anim], an = F.an(e); if (!L || !an) { e.pic = null; return; } const i = F.frame(e); if (e.pic == null || e.pic >= an.frames.length) { e.pic = i; return; } if (i === e.pic) return;
  let k = 0; for (const [n, q] of L) if (!n || e.at >= at(F, e, n)) k = q; const T = k && an['foot' + k]; if (T && T[i] && T[e.pic]) e.x += e.face * (T[e.pic][0] - T[i][0]); e.pic = i;
}
function walk(e, F, T, n = 8) { if (e.tm % T === 0) { e.gait = ((e.gait || 0) + 1) % n; e.x += e.face * STEP / n; if (e.gait % (n / 2) === 0) F.sfx('step'); } e.at = (e.gait || 0) * T + 1; }
const guard = (e, F, ad) => !(e.guardCd > 0) && !(e.openT > 0 && e.cd > 1) && e.press >= 3 && ad < 170 && F.p.y > e.fl - 90;
const swept = (e, F, a, b, top0, bot, dmg) => zap(F, e.x + (e.face > 0 ? a : -b), e.fl - top0, b - a, top0 - bot, round(dmg), e.x);
const zoned = (e, a, b, hot, up = 0) => [{ x: e.x + e.face * (a + b) / 2, y: e.fl - up, w: b - a, hot, up: up > 0 }];
const sitting = (e) => e.hounds.filter((h) => h.st === 'sit'), sprig = (e, x, n = 8) => burst(e.bits, x, e.fl - 3, n, TURF, { sx: 4, sy: 5 });
function clear(e) { e.zone = null; e.blade = null; e.thief = null; e.money = e.money.filter((m) => m.lie); }
function choose(e, F, P2, ad, h) {
  const r = Math.random(), dogs = sitting(e).length, swap = (k, m) => (k === e.last && Math.random() < 0.8 ? m[k] || k : k);
  if (ad < 58 && h < 60 && e.last !== 'bump') return 'bump';
  if (P2) {
    if (e.n % 4 === 0 && dogs > 1) return 'clash'; if (h > 30) return ad > 130 ? 'hurl' : dogs ? 'clash' : 'walk'; if (ad > 360) return r < 0.5 ? 'hurl' : dogs > 1 && r < 0.75 ? 'clash' : 'walk';
    return swap(ad > 230 ? (r < 0.62 ? 'lunge' : 'hurl') : r < 0.5 ? 'reap' : 'lunge', { lunge: ad > 230 ? 'hurl' : 'reap', reap: 'lunge', hurl: 'lunge' });
  }
  if (h > 80) return ad > 56 && ad < 208 ? 'toph' : dogs && r < 0.4 ? 'whistle' : 'walk'; if (e.n % 6 === 2 && !e.money.length) return 'purse'; if (e.n % 4 === 0 && dogs) return 'whistle';
  if (h > 30) return ad > 80 && ad < 220 ? 'top' : 'walk'; if (ad > 250) return dogs && r < 0.3 && e.last !== 'whistle' ? 'whistle' : 'walk';
  return swap(ad > 190 ? (r < 0.65 ? 'mow' : 'top') : r < 0.5 ? 'mow' : 'top', { mow: 'top', top: 'mow' });
}

// ---------------------------------------------------------------- his hounds
const leaves = (e, F, h, wait = 0) => { burst(e.bits, h.x, h.y - 18, 22, LEAF, { sx: 5, sy: 6 }); F.sfx('step'); F.sfx('swing'); h.st = 'gone'; h.t = -wait; h.has = null; h.front = false; };
const loose = (e, h, d, sp = 5) => { h.st = 'stir'; h.t = 0; h.d = d; h.sp = sp; h.pass = 0; h.hit = false; };
function stepHound(e, F, h, atk) {
  const lo = e.o + 34, hi = e.o + WIDE * TT - 34, p = F.p; h.t++;
  switch (h.st) {
    case 'stir': if (h.t % 6 === 1) burst(e.bits, h.x, h.y - 20, 2, LEAF, { sx: 2.4, sy: 3 }); if (h.t === (h.wait || 34) - 9) h.st = 'crouch'; break;
    case 'crouch': if (h.t >= (h.wait || 34)) { h.st = 'air'; h.vx = h.d * h.sp; h.vy = -4.2; h.front = true; h.wait = 0; F.sfx('swing'); burst(e.bits, h.x, h.y - 6, 8, LEAF, { sx: 3, sy: 3 }); } break;
    case 'air': h.vy += 0.34; h.x += h.vx; h.y += h.vy; { const T = h.up ? e.fl - PH : e.fl; if (h.vy > 0 && h.y >= T) { h.y = T; F.sfx('step'); burst(e.bits, h.x, h.y - 2, 4, LEAF, { sx: 2.4, sy: 2.4 }); if (h.up) { h.up = false; h.x = h.home; h.st = h.has === 'wig' ? 'wig' : 'sit'; h.front = false; h.d = h.x < e.o + WIDE * TT / 2 ? 1 : -1; h.has = null; } else { h.st = 'run'; h.t = 0; } } } break;
    case 'run': {
      if (h.t % 12 === 0) F.sfx('step'); const B = e.blade, WX2 = B && B.d < 0 ? e.o + 20 : e.o + WIDE * TT - 20;
      if (h.job === 'get' && B) { const gx = WX2 - B.d * 96; h.d = sign(gx - h.x) || h.d; h.x += h.d * min(h.sp, abs(gx - h.x)); if (abs(gx - h.x) < h.sp + 2 && B.st === 'stuck') { h.job = 'give'; h.has = 'blade'; h.hold = 14; B.st = 'held'; h.sp = 7; h.hit = false; h.d = sign(e.x - h.x) || 1; F.sfx('clank'); burst(e.bits, h.x + h.d * 10, h.y - 30, 6, GOLD, { sx: 3, sy: 3 }); } break; }
      if (h.job === 'give') { h.d = sign(e.x - h.x) || h.d; if (h.hold > 0) { h.hold--; if (h.hold === 0) F.sfx('swing'); break; } h.x += h.d * h.sp; if (abs(e.x - h.x) < 172) { h.hold = 99; h.hit = true; if (B) B.st = 'here'; } break; }   // (he holds it out by the haft till a hand is on it)
      h.x += h.d * h.sp;
      // done with it: up on its own plinth as it goes by
      if ((h.pass > 0 || h.has === 'wig') && (h.home - h.x) * h.d > 40 && (h.home - h.x) * h.d < 62) { h.st = 'air'; h.up = true; h.vy = -6.6; h.vx = (h.home - h.x) / 27; break; }
      if (h.x < lo || h.x > hi) { h.x = F.clamp(h.x, lo, hi); h.d = -h.d; h.pass++; h.hit = false; burst(e.bits, h.x, h.y - 3, 6, TURF, { sx: 3, sy: 3 }); if (h.pass > 3) leaves(e, F, h); }
    } break;
    case 'on': { const c = anchor(e, F, 'crown'), g = e.at - at(F, e, 'land'); h.pull = g < 6 ? 0 : g < 11 ? 1 : g < 16 ? 0 : 2; h.d = e.face; h.x = c[0] - e.face * 36; h.y = c[1] + 34; } break;   // on his shoulders, his teeth in it
    case 'gone': if (h.t > 560) { h.st = 'sit'; h.x = h.home; h.y = e.fl - PH; } else h.x = h.home, h.y = e.fl - PH; break;
    case 'home': if (h.y < e.fl) { h.vy = (h.vy || -3) + 0.34; h.y = min(e.fl, h.y + h.vy); h.x += h.d * 2.4; } else { h.d = sign(h.to - h.x) || h.d; h.x += h.d * 2.4; if (h.t % 18 === 0) F.sfx('step'); if (abs(h.to - h.x) < 3) { h.st = 'give'; h.t = 0; h.d = sign(e.x - h.x) || 1; h.front = true; } } break;
    case 'give': if (h.t === 20) { e.loose.push({ n: 'wigk', x: h.x + h.d * 34, y: e.fl, lie: true, f: h.d < 0 }); F.sfx('step'); burst(e.bits, h.x + h.d * 30, e.fl - 8, 8, POWDER, { sx: 3, sy: 3 }); } if (h.t > 66) { h.st = 'lie'; h.t = 0; } break;
    case 'lie': if (h.t > 60) { h.st = 'bush'; h.t = 0; burst(e.bits, h.x, h.y - 10, 10, LEAF, { sx: 2.4, sy: 3 }); F.sfx('step'); } break;
  }
  // in his way: over it, or through it with a blade; and the Duke's own cut both ways
  if (!atk || !/^(air|run)$/.test(h.st) || h.up || h.has === 'wig') return; const b = [h.x - 22, h.y - (h.st === 'air' ? 42 : 36), 44, 36];
  if (struck(e, F, b, 'h' + h.i)) { const B = e.blade; if (h.has === 'blade' && B) { B.st = 'lie'; B.x = h.x; B.d = h.d; F.sfx('clang'); } h.job = null; leaves(e, F, h); F.freeze(2); return; }
  if (h.job === 'get' || h.hold > 0) return;   // (he has eyes for nothing but the blade, till he has it)
  if (!h.hit && (h.has === 'blade' ? zap(F, h.x - 74, h.y - 40, 148, 32, round(atk * 0.95), h.x) : zap(F, b[0] + 4, b[1] + 6, b[2] - 8, b[3] - 6, round(atk * 0.9), h.x))) h.hit = true;
}
const reapHounds = (e, F, a, b) => { const x0 = e.x + (e.face > 0 ? a : -b), x1 = x0 + b - a; for (const h of e.hounds) if (/^(run|air)$/.test(h.st) && !h.has && !h.up && h.x > x0 && h.x < x1 && h.y > e.fl - 30) leaves(e, F, h); };

// ---------------------------------------------------------------- every tick: his hounds, his money, and what is in the air
function tickWorld(e, F, atk) {
  const lo = e.o + 24, hi = e.o + WIDE * TT - 24, p = F.p; for (const h of e.hounds) stepHound(e, F, h, atk);
  for (const m of e.money) { m.t++; if (m.lie) { if (atk && !m.dead && !p.dead && p.onGround && abs(p.x - m.x) < 15 && p.y > e.fl - 12) { m.gone = true; e.thief = { x: m.x }; const s = F.G.save; if (s && (e.paid = (e.paid || 0) + 1) < 13) { s.gold += 3; F.number(m.x, e.fl - 60, '+3', '#f7d564'); } F.sfx('coin'); burst(e.bits, m.x, e.fl - 6, 5, GOLD, { sx: 2.4, sy: 4 }); } if (m.t > 620 && !m.dead) m.gone = true; } else { m.vy += 0.24; m.x = F.clamp(m.x + m.vx, lo, hi); m.y += m.vy; if (m.y > e.fl - 4) { m.lie = true; m.y = e.fl; F.sfx('coin'); } } } e.money = e.money.filter((m) => !m.gone);
  for (const q of e.loose) if (!q.lie) { q.t++; q.vy += 0.26; q.x = F.clamp(q.x + q.vx, lo, hi); q.y += q.vy; if (q.n === 'drop') q.i = min(4, floor(q.t / 8)); if (q.y > e.fl - (q.n === 'drop' ? 44 : 6)) { q.lie = true; q.y = e.fl; if (q.n === 'drop') { q.n = 'in'; q.x += q.f ? -16 : 16; F.sfx('stab'); F.sfx('clang'); F.shake(3); sprig(e, q.x, 9); } else if (q.n === 'cup') { q.dead = true; F.sfx('candle'); burst(e.bits, q.x, e.fl - 3, 9, CHINA, { sx: 3, sy: 3 }); } } } e.loose = e.loose.filter((q) => !q.dead);
  const B = e.blade, WX = B && B.d < 0 ? e.o + 20 : e.o + WIDE * TT - 20; if (B && B.st === 'fly') { B.t++; B.x += B.d * 9; if (B.t === 1 && !e.hounds.some((q) => q.job)) { const q = sitting(e).sort((a, b) => abs(a.x - WX) - abs(b.x - WX))[0]; if (q) { F.sfx('orbRise'); loose(e, q, B.d, 10); q.wait = max(16, min(40, floor((WX - B.x) * B.d / 9) - 12)); q.job = 'get'; } } if (B.t % 6 === 0) F.sfx('swing'); if (atk && !B.hit && zap(F, B.x - 60, B.y - 9, 120, 16, round(atk * 1.1), B.x - B.d * 30)) B.hit = true; if ((WX - B.x) * B.d < 60) { B.x = WX; B.st = 'stuck'; B.t = 0; F.sfx('stab'); F.sfx('clang'); F.shake(4); burst(e.bits, WX - B.d * 6, B.y, 10, [...LEAF, ...CHINA], { sx: 4, sy: 4 }); } }
  if (e.blast) { const Q = e.blast; Q.t++; if (Q.t === 1) Q.x = anchor(e, F, 'mouth')[0];   // (from his nose, where his step has left it)
    const w = Q.t < 7 ? 114 : 140; if (atk && Q.t > 2 && Q.t < 13 && !Q.hit && zap(F, Q.d > 0 ? Q.x - 22 : Q.x - w, e.fl - 104, w + 22, 104, round(atk * 1.2), Q.x)) Q.hit = true; if (Q.t > 28) e.blast = null; }
  // (what answers a man who keeps out of it altogether: a bush of his comes up under him)
  if (e.bolt) e.boltAt = { x: e.bolt.x, y: e.bolt.y, t: e.bolt.t }; else if (e.boltAt) { if (e.boltAt.t > 26 && atk) { e.shoots.push({ x: e.boltAt.x, y: e.boltAt.y, t: 0 }); burst(e.bits, e.boltAt.x, e.boltAt.y - 10, 16, LEAF, { sx: 4, sy: 7 }); } e.boltAt = null; } for (const q of e.shoots) q.t++; e.shoots = e.shoots.filter((q) => q.t < 28);
  stepBits(e.bits, e.fl - 1); if (e.bits.length > 150) e.bits.splice(0, e.bits.length - 150);
}

// ---------------------------------------------------------------- what he does
function intro(e, F, go) {
  { const M = F.G.msg; if (M && M.lord) M.x = e.x + e.face * 190; }   // (his line hangs before him, not across his face)
  if (is(F, e, 'wait')) F.sfx('tell'); if (is(F, e, 'last')) F.sfx('step');
  if (is(F, e, 'rise')) { const h = anchor(e, F, 'handF'); F.sfx('creak'); e.loose.push({ n: 'cup', x: h[0], y: h[1] - 30, vx: -e.face * 3.2, vy: -4.6, t: 0 }); } if (is(F, e, 'take')) { F.sfx('clank'); sprig(e, e.stood, 6); } if (is(F, e, 'lift')) F.sfx('swingHeavy');
  if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 34; }
}
// three bites and a step to each; the last goes in the ground
function mow(e, F, go, atk) {
  for (const [o, h, b] of [['open', 'h1', 'b1'], ['o2', 'h2', 'b2'], ['o3', 'h3', 'b3']]) { const t = at(F, e, b), t0 = at(F, e, o); if (e.at === max(1, t0)) { F.sfx(b === 'b1' ? 'tell' : 'creak'); e.hitOnce = false; } if (e.at >= t0 && e.at < t) e.zone = zoned(e, 56, 192, e.at > t - 13); void h;
    if (e.at === t - 2) F.sfx('swingHeavy'); if (e.at === t) { e.zone = null; F.sfx('clang'); F.shake(4); sprig(e, e.x + e.face * 170, 14); sprig(e, e.x + e.face * 120, 6); reapHounds(e, F, 40, 196); } if (e.at >= t && e.at < t + 4 && !e.hitOnce && swept(e, F, 58, 190, 44, 0, atk * 1.1)) e.hitOnce = true; }
  if (is(F, e, 'b3')) { F.sfx('slam'); F.shake(6); } if (e.at > at(F, e, 'b3') + 6 && e.at < at(F, e, 'free')) e.stuckT = 2; if (is(F, e, 'tug') || is(F, e, 'tug2') || e.at === at(F, e, 'tug') + 18) { F.sfx('creak'); sprig(e, e.x + e.face * 190, 3); } if (is(F, e, 'free')) { F.sfx('clank'); sprig(e, e.x + e.face * 180, 8); }
  if (F.done(e)) { go('idle'); e.cd = 26; }
}
// level, at a man's head; or at the head of a man on a ledge
function top(e, F, go, atk) {
  const hi = e.st === 'toph', h = at(F, e, 'hit'), a = hi ? 78 : 92, b = hi ? 212 : 228, y = hi ? 96 : 0; if (is(F, e, 'aim')) F.sfx('tell'); if (e.at >= at(F, e, 'aim') && e.at < h) e.zone = zoned(e, a, b, e.at > h - 13, y + LINE); if (e.at === h - 2) F.sfx('swingHeavy');
  if (e.at === h) { e.zone = null; F.sfx('clang'); F.shake(5); burst(e.bits, e.x + e.face * 190, e.fl - y - 58, 7, GOLD, { sx: 5, sy: 3 }); } if (e.at >= h && e.at < h + 5 && !e.hitOnce && swept(e, F, a, b, y + (hi ? 60 : 72), y + (hi ? 37 : LINE - 2), atk * 1.2)) e.hitOnce = true; if (F.done(e)) { go('idle'); e.cd = 28; }
}
// two fingers to his lips; or both blades over his head, and two of them
function whistle(e, F, go, P2) {
  const p = F.p, call = (h, wait) => { if (!h) return; loose(e, h, sign(p.x - h.x) || 1, P2 ? 5.4 : 4.8); h.wait = wait; };
  if (!P2 && is(F, e, 'blow')) { F.sfx('orbRise'); const L = sitting(e).filter((h) => abs(h.x - p.x) > 90).sort((a, b) => abs(a.x - p.x) - abs(b.x - p.x)); call(L[min(L.length - 1, Math.random() < 0.6 ? 0 : 1)] || sitting(e)[0], 40); } if (!P2 && is(F, e, 'there')) F.sfx('tell');
  if (P2 && is(F, e, 'up')) F.sfx('tell'); if (P2 && is(F, e, 'ring')) { F.sfx('clang'); F.sfx('slam'); F.shake(6); const h = anchor(e, F, 'crown'); burst(e.bits, h[0], h[1] - 40, 12, GOLD, { sx: 6, sy: 5 }); const S = sitting(e), L = S.filter((q) => q.x < p.x - 90).pop(), R = S.find((q) => q.x > p.x + 90); call(L || S[0], 34); const o = R || S[S.length - 1]; if (o && o !== (L || S[0])) call(o, 58); }
  if (F.done(e)) { go('idle'); e.cd = P2 ? 66 : 46; }
}
// money on the grass
function purse(e, F, go) {
  if (is(F, e, 'dip')) F.sfx('coin'); if (is(F, e, 'throw')) { F.sfx('swing'); F.sfx('coin'); const h = anchor(e, F, 'handN'), d = e.face; for (let i = 0; i < 5; i++) { const X = F.clamp(e.x + d * (70 + i * 74 + [0, 15, -11, 12, -9][i]), e.o + 40, e.o + WIDE * TT - 40), T = 44 + i * 4; e.money.push({ x: h[0], y: h[1], vx: (X - h[0]) / T, vy: (e.fl - 4 - h[1] - 0.12 * T * T) / T, t: 0 }); } }
  if (F.done(e)) { go('idle'); e.cd = 12; }
}
// somebody has picked it up
function chop(e, F, go, atk, ad, away) {
  if (e.st === 'storm') { if (away) F.face(e); if (ad > 176 && e.tm < 110) { walk(e, F, 4); if (e.gait % 4 === 0 && e.tm % 4 === 0) F.shake(2); return; } e.thief = null; e.thiefCd = 150; go('chop'); return; }
  const h = at(F, e, 'hit'); if (is(F, e, 'up')) F.sfx('tell'); if (e.at >= at(F, e, 'up') && e.at < h) e.zone = zoned(e, 100, 216, e.at > h - 13); if (e.at === h - 2) F.sfx('swingHeavy');
  if (e.at === h) { e.zone = null; F.sfx('slam'); F.sfx('clang'); F.shake(9); F.spawnFx('dust', e.x + e.face * 200, e.fl); sprig(e, e.x + e.face * 200, 20); reapHounds(e, F, 90, 220); } if (e.at >= h && e.at < h + 5 && !e.hitOnce && swept(e, F, 96, 214, 96, 0, atk * 1.35)) e.hitOnce = true;
  if (e.at > h + 6 && e.at < at(F, e, 'free')) { e.stuckT = 2; if ((e.at - h) % 19 === 2) { F.sfx('creak'); sprig(e, e.x + e.face * 204, 4); } } if (is(F, e, 'free')) { F.sfx('clank'); sprig(e, e.x + e.face * 200, 10); } if (F.done(e)) { go('idle'); e.cd = 20; }
}
// in with it, and out
function bump(e, F, go, P2, atk) {
  const h = at(F, e, 'hit'); if (is(F, e, 'drawn')) F.sfx('tell'); if (e.at < h) e.zone = zoned(e, -8, 62, e.at > h - 11); if (e.at === h) { e.zone = null; F.sfx('thud'); F.sfx('slam'); F.shake(5); F.spawnFx('dust', e.x + e.face * 40, e.fl); } if (e.at >= h && e.at < h + 4 && !e.hitOnce && swept(e, F, -8, 60, 150, 0, atk * 1.05)) e.hitOnce = true; if (F.done(e)) { go('idle'); e.cd = P2 ? 12 : 20; }
}
// a moment, if you please
function snuff(e, F, go, P2) {
  if (e.st === 'snuff') {
    if (is(F, e, 'box')) F.sfx('clank'); if (is(F, e, 'sniff') || e.at === at(F, e, 'sniff') + 16) F.sfx('swing'); if (is(F, e, 'ah')) F.sfx('tell'); if (is(F, e, 'ahh')) F.sfx('groan'); if (e.at >= at(F, e, 'ah') - 8) e.zone = zoned(e, 54, 222, e.at > at(F, e, 'ahh') - 2);
    if (e.broken) { const h = anchor(e, F, 'mouth'); F.sfx('slam'); F.sfx('clang'); F.shake(8); F.freeze(5); burst(e.bits, h[0], h[1], 26, SNUFF, { sx: 5, sy: 5 }); burst(e.bits, h[0], h[1], 5, GOLD, { sx: 5, sy: 6 }); e.guardCd = 480; go('fit'); return; }
    if (F.done(e)) { e.guardCd = 460; go('sneeze'); e.zone = zoned(e, 54, 222, true); F.sfx('cast'); } return;
  }
  if (e.st === 'sneeze' && e.at < at(F, e, 'choo')) e.zone = zoned(e, 54, 222, true);
  if (e.st === 'sneeze' && is(F, e, 'choo')) { e.zone = null; e.blast = { x: anchor(e, F, 'mouth')[0], d: e.face, t: 0 }; F.sfx('slam'); F.shake(10); }
  if (e.st === 'fit') { if (e.anim === 'fit' && F.an(e).frames.length > 5) { const g = F.an(e).key.choo, n = F.an(e).frames[g]; if (F.an(e).frames[F.frame(e)] === n && e.was !== n) { F.sfx('swing'); F.shake(2); const h = anchor(e, F, 'mouth'); burst(e.bits, h[0], h[1], 7, P2 ? SNUFF : [...POWDER, ...SNUFF], { sx: 4, sy: 3 }); } e.was = F.an(e).frames[F.frame(e)]; } if (F.done(e)) { go('idle'); e.cd = 10; } return; }
  if (F.done(e)) { go('spent'); e.rest = 44; }
}

// ---------------------------------------------------------------- without his wig
// the nearest of them has it off him
function rob(e, F) { const h = e.hounds.slice().sort((a, b) => abs(a.home - e.x) - abs(b.home - e.x))[0]; for (const q of e.hounds) if (q !== h && /^(stir|crouch|air|run)$/.test(q.st)) leaves(e, F, q); Object.assign(h, { st: 'run', x: h.home, y: e.fl - PH, t: 0, has: null, job: 'rob', pass: 0, up: false, front: false, hit: true, sp: 0 }); e.robber = h; }
function rage(e, F, go) {
  const h = e.robber, land = at(F, e, 'land'), off = at(F, e, 'theft'); void go;
  if (h && h.job === 'rob') { h.d = sign(e.x - h.x) || 1; const n = land - 20 - e.at; h.sp = 0; if (n > 0) { h.x += (e.x - h.d * 66 - h.x) / n; if (h.y < e.fl) h.y = min(e.fl, h.y + 2.6); } else if (e.at < land) { const k = 1 - (land - e.at) / 20, c = anchor(e, F, 'crown'); h.front = true; h.x += (c[0] - e.face * 36 - h.x) / max(1, land - e.at); h.y = e.fl + (c[1] + 34 - e.fl) * (1 - (1 - k) * (1 - k)) - 44 * Math.sin(k * PI); } else if (e.at === land) { h.job = null; h.st = 'on'; F.sfx('thud'); F.shake(4); const c = anchor(e, F, 'crown'); burst(e.bits, c[0], c[1], 12, POWDER, { sx: 3, sy: 4 }); } }
  if (e.at === off && h) { h.st = 'air'; h.has = 'wig'; h.job = null; h.d = sign(h.home - e.x) || 1; h.vx = h.d * 4.4; h.vy = -3.4; h.sp = 4.6; h.t = 0; h.pass = 1; F.sfx('swing'); burst(e.bits, h.x, h.y, 16, POWDER, { sx: 4, sy: 4 }); }
  if (is(F, e, 'pat') || is(F, e, 'pat2')) F.sfx('step'); if (is(F, e, 'roar')) { F.sfx('groan'); F.sfx('slam'); F.shake(8); } for (const k of ['grip', 'w1', 'w2', 'w3']) if (is(F, e, k)) { F.sfx('creak'); F.shake(2); }
  if (is(F, e, 'pop')) { const a = anchor(e, F, 'chest'); F.sfx('slam'); F.sfx('clang'); F.shake(11); F.freeze(6); burst(e.bits, a[0] + e.face * 34, a[1] - 60, 18, GOLD, { sx: 7, sy: 6 }); }
  if (F.done(e)) { e.ph = 2; e.atlas = BALD; e.harmless = false; e.st = 'idle'; e.tm = 0; F.anim(e, 'idle', true); e.cd = 8; e.n = 1; e.last = ''; e.press = 0; }
}
// the point drawn back, and the whole of him behind it
function lunge(e, F, go, atk) {
  const h = at(F, e, 'hit'); if (is(F, e, 'back')) F.sfx('tell'); if (e.at < h && e.at >= at(F, e, 'back')) e.zone = zoned(e, 96, 266, e.at > h - 13); if (e.at === h - 2) { F.sfx('dash'); F.sfx('stab'); } if (e.at === h) { e.zone = null; F.shake(4); F.spawnFx('dust', e.x - e.face * 40, e.fl); reapHounds(e, F, 90, 270); }
  if (e.at >= h && e.at < h + 6 && !e.hitOnce) { const a = anchor(e, F, 'boltN'), b = anchor(e, F, 'tipN'); for (let k = 0; k <= 8 && !e.hitOnce; k++) { const x = a[0] + (b[0] - a[0]) * k / 8, y = a[1] + (b[1] - a[1]) * k / 8; if (zap(F, x - 10, y - 7, 20, 15, round(atk * 1.2), e.x)) e.hitOnce = true; } }
  if (e.at > at(F, e, 'out') + 4 && e.at < at(F, e, 'back2')) e.stuckT = 2; if (F.done(e)) { go('idle'); e.cd = 18; }
}
// low, high, low
function reap(e, F, go, atk) {
  for (const [o, b, hi] of [['lo1', 'b1', 0], ['hi', 'b2', 1], ['lo2', 'b3', 0]]) { const t = at(F, e, b), t0 = at(F, e, o); if (e.at === max(1, t0)) { F.sfx(b === 'b1' ? 'tell' : 'creak'); e.hitOnce = false; } if (e.at >= t0 && e.at < t) e.zone = zoned(e, 52, hi ? 254 : 246, e.at > t - 13, hi ? LINE : 0); if (e.at === t - 2) F.sfx('swingHeavy');
    if (e.at === t) { e.zone = null; F.shake(4); if (!hi) { sprig(e, e.x + e.face * 220, 12); reapHounds(e, F, 40, 250); } } if (e.at >= t && e.at < t + 4 && !e.hitOnce && (hi ? swept(e, F, 56, 252, 84, LINE - 2, atk * 1.1) : swept(e, F, 56, 244, 44, 0, atk * 1.1))) e.hitOnce = true; }
  if (is(F, e, 'b3')) { F.sfx('slam'); F.sfx('clang'); F.shake(7); } if (e.at > at(F, e, 'b3') + 6 && e.at < at(F, e, 'free')) e.stuckT = 2; if (is(F, e, 'tug') || e.at === at(F, e, 'tug') + 16) { F.sfx('creak'); sprig(e, e.x + e.face * 232, 4); } if (is(F, e, 'free')) { F.sfx('clank'); sprig(e, e.x + e.face * 220, 8); } if (F.done(e)) { go('idle'); e.cd = 20; }
}
// thrown flat at head height; and one of them fetches
function hurl(e, F, go, atk, h) {
  const p = F.p, B = e.blade; void atk;
  if (e.st === 'hurl') {
    const t = at(F, e, 'loose'); if (is(F, e, 'whirl')) F.sfx('tell'); if (e.at < t && e.at % 9 === 0) F.sfx('swing'); if (e.at === at(F, e, 'held') || e.aimY === undefined) e.aimY = h > 30 ? h : 0; if (e.at >= at(F, e, 'whirl') && e.at < t) { const X = e.face > 0 ? e.o + WIDE * TT - 24 : e.o + 24; e.zone = [{ x: (e.x + e.face * 122 + X) / 2, y: e.fl - e.aimY - LINE, w: abs(X - e.x - e.face * 122), hot: e.at > t - 13, up: true }]; }
    if (e.at === t) { e.zone = null; F.sfx('swingHeavy'); F.shake(3); e.blade = { st: 'fly', x: e.x + e.face * 176, y: e.fl - e.aimY - 58, d: e.face, t: 0 }; e.aimY = undefined; } if (F.done(e)) { go('stand', 'wait'); e.free = 130; } return;
  }
  if (e.st === 'stand') {
    if (e.free > 0 && !(B && B.st === 'held')) { e.free--; e.stuckT = 2; } if (e.tm % 14 === 0) F.sfx('step'); if (!B) { go('idle'); e.cd = 10; return; }
    if (B.st === 'stuck' && !e.hounds.some((q) => q.job)) B.st = 'fallen';
    if (B.st === 'fallen') { B.st = 'lie'; B.x -= B.d * 90; F.sfx('clang'); } if (B.st === 'lie') { go('fetchit', 'stomp'); e.face = sign(B.x - e.x) || 1; return; } if (B.st === 'here') { go('pick'); return; }
    if (B.st === 'held') e.face = sign(e.hounds.find((q) => q.job === 'give')?.x - e.x) || e.face; if (e.tm > 420) { B.st = 'lie'; } void p; return;
  }
  if (e.st === 'fetchit') { if (B) e.face = sign(B.x - e.x) || e.face; if (!B || abs(B.x - e.x) < 64 || e.tm > 320) { go('pick'); return; } walk(e, F, 5); return; }
  if (is(F, e, 'got')) { F.sfx('clank'); for (const q of e.hounds) if (q.job === 'give') { q.has = null; q.job = null; q.hold = 0; q.pass = 9; q.hit = true; } e.blade = null; } if (e.at < at(F, e, 'got') + 9) e.stuckT = 2; if (F.done(e)) { go('idle'); e.cd = 12; }
}
// how he is left
function ending(e, F, done) { const f = e.face; e.loose = [{ n: 'in', lies: 1, x: e.x - f * 162, y: e.fl, lie: true, f: f > 0 }, { n: 'in', lies: 0, x: e.x + f * 186, y: e.fl, lie: true, f: f < 0 }, { n: 'pouch', x: e.x - f * 44, y: e.fl, lie: true }, { n: 'wigk', x: e.x + f * 78, y: e.fl, lie: true, f: f > 0 }]; e.money = [-96, 58, 128, -70, 170].map((d) => ({ x: e.x + f * d, y: e.fl, t: 9, lie: true, dead: true })); const h = e.hounds[0]; Object.assign(h, { st: 'bush', x: e.x + f * 124, y: e.fl, d: -f, t: 0, front: true }); void done; }
void hypot; void sin; void cos; void PI;
