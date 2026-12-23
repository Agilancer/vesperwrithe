// The Slough Hermit, boss of the Drowned Wharf in the City State of Phobos (src/phobos.js): a hermit crab that crept into the mud under
// the wharf no bigger than a man's thumb, and has had to find a bigger house every year since. Art: tools/art/bosses/wharf.mjs (each
// picture is cut up, `more` names its other pieces; it has an atlas for each house, and one for what it is without). The slip it
// lives in is painted whole (tools/art/phobos/hermitslip.mjs).
// It is not found at all: there is half a barge lying on the slip, with a lamp still burning at her stern. Then the barge looks round.
//
// ITS HOUSE is what this fight is about. The house takes the blows, and it is what it strikes with.
//   the Thrust  the great claw drawn back beside its face, gaping (the tell), then all of it goes in after the claw, low along the
//               boards: jump it. In the bell it may turn and do it over again.
//   the Slam    up on its hind feet, both claws over its head (the tell, and a mark on the boards), and down. The black ends of
//               them go into the planking, and it has to work them out: come in on it.
//   the Grab    for a man who has got up on the staging: the claw goes up under him, opens (the tell), and shuts.
//   the Round   it gets up as high as its legs go (the tell), and then down and level with it, and brings the barge right round it,
//               over the head of anyone who has got down. It is giddy after it.
//   the Toll    (in the bell) the bell goes up on the end of its tail like a scorpion's sting (the tell, and a mark), and over, and
//               comes down on its crown. It rings, and it is stuck, with all of its tail out in the air.
// SHUT (its own guard): pressed, or when it has a mind to, it backs right in and the great claw is the door. A blow on the door
// clanks, and three bring the claw out. But it cannot bear not to know who is there: the eyes come out over the top to see. Strike
// then and it comes out of the front door all at once, with its legs anyhow. In the bell it lets the bell down over the whole of
// itself: every blow tolls, and the third shakes it out; leave it alone and it lifts the rim, and both claws go out along the
// boards both ways (jump). A heavy blow breaks either. Left, it comes out by itself.
// At half its life the barge goes to pieces on its back, and there it is, soft and bare. It runs for the old tide bell with a
// claw waving over its head, and it can be hurt all the way there. Then it puts the bell on.
// At its end it draws itself in for the last time. The lamp off the barge is lying where it fell. That is a good house, for somebody.
import { lean, struck, own } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, WIDE = 80, BARGE = 'boss_wharf', BELL = 'boss_wharf_bell', LOOSE = 'boss_wharf_loose', WATER = ['#72b0d2', '#c4ecee', '#3474a4'], WOOD = ['#80706e', '#5a4c50', '#3c3038'], SPARK = ['#ffc23c', '#f47a18', '#fff3a8'], BRASS = ['#dea848', '#4aa88c', '#8a5a22'];
const OUT = /^(peep|daze|break|run|back|turn|turnbare|swing)$/;   // (what it does half out of the barge, or right out of it, or going round with it, is in the atlas of loose pieces)
// (the clips count from named pictures: `key` in the atlas, set in tools/art/bosses/_hermit_clips.mjs)
const at = (F, e, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 1e9 : frameStart(F, e, k); };
const is = (F, e, name) => e.at === at(F, e, name);
const play = (e, F, name, again = true) => { e.atlas = e.house === 2 ? BELL : OUT.test(name) ? LOOSE : BARGE; F.anim(e, name, again); };
const WHEEL = { x: 944, y: 206 };   // the axle of the sluice's wheel, in the room (tools/art/phobos/hermitslip.mjs)
const STEP = 12.95, CLANKS = 3, STAGE = 144, HANG = 40 * TT;   // how far it goes with each picture of its walk; how many blows on its door bring the claw out, or shake it out of the bell; how high the middle staging is, and where the bell stands under it

export default lean({
  area: 'wharf', id: 'wharf', name: 'The Slough Hermit', remains: true, outdoor: true,
  hp: 650, atk: 10, def: 2, xp: 380, gold: [100, 180], w: 90, h: 170, armour: true, touch: 0,
  weak: ['crush'], resist: ['ice'], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - WIDE) >> 1;
    for (const [x0, x1, up] of [[6, 13, 6], [67, 74, 6], [34, 46, 9]]) A.plat(o + x0, o + x1, F0 - up);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.shutCd = 200; e.jar = 0; e.house = 1; e.rings = [];
    e.liveCycle = true;                    // (its blows and its guard are its own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - WIDE) >> 1) * TT; e.bits = []; e.fx = []; e.staves = []; e.wreck = []; e.heapAt = e.lampAt = e.mite = null; e.bellAt = e.o + HANG; F.need(LOOSE);
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; e.ph = 2; e.house = 2; F.need(BELL); play(e, F, 'death'); e.at = 9999; e.bellAt = null; e.heapAt = e.x - 230; e.mite = { t: 0, live: true, x0: e.x + 120 }; }
    else { play(e, F, 'shut'); e.at = 30; e.x -= 130; }   // half a barge, lying a little west of the middle
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(break|don|intro|wait)$/.test(e.st)) return false;
    if (e.st === 'shell') {   // (a blow on the door does nothing: whether it was the door is asked in think)
      if (a.quiet) return false; e.flash = 0; F.sfx('clank'); burst(e.bits, e.x + (F.p.x - e.x) * 0.55, e.fl - 60, 4, SPARK, { sx: 5, sy: 4 }); return false;
    }
    if (own(a) && !(e.openT > 0)) e.press++;   // it is being pressed while it is shut
  },

  think(e, F) {
    if (!F.an(e)) { if (e.st !== 'wait') return; }
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim = s) => { e.st = s; e.tm = 0; e.hitOnce = false; e.warn = 0; play(e, F, anim); };
    e.viewTop = F.G.cam.y; tickWorld(e, F); if (e.shutCd > 0) e.shutCd--; if (e.jar > 0) e.jar--; if (e.press > 0 && F.G.tick % 90 === 0) e.press--;
    if (!P2 && e.hp < e.hpMax * 0.8) F.need(BELL);
    if (/^(daze|run|back)$/.test(e.st) || e.stuckT > 0) { e.hugTell = 0; e.hugT = Math.min(e.hugT || 0, 90); }   // (a man may stand against it while it cannot help it)
    const dx = p.x - e.x, ad = Math.abs(dx), high = p.onGround && p.y < e.fl - 70, atk = F.st(e).atk;
    switch (e.st) {
      case 'wait': e.st = 'intro'; e.tm = 0; e.harmless = true; F.sfx('creak'); break;
      case 'intro': intro(e, F, tm, go); break;
      case 'idle': case 'walk': {
        if (!P2 && e.hp < e.hpMax * 0.5 && F.need(BELL)) { go('break'); e.harmless = true; e.openT = 0; F.sfx('creak'); break; }
        if (shutIn(e, F, ad, false)) { shut(e, F, go); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { if (e.anim !== 'idle') play(e, F, 'idle'); if (tm % 20 === 0 && away(e, F)) go('turn'); } break; }
        if (away(e, F)) { go('turn'); break; }
        e.n++;
        if (e.n % 5 === 0 && shutIn(e, F, ad, true)) { shut(e, F, go); break; }
        const r = Math.random(); let k = high ? (ad < 236 ? 'grab' : 'walk') : ad < 110 ? (P2 ? (r < 0.5 ? 'thrust' : 'slam') : r < 0.55 ? 'swing' : 'thrust') : ad < 280 ? (P2 ? (r < 0.36 ? 'toll' : r < 0.7 ? 'thrust' : 'slam') : r < 0.38 ? 'thrust' : r < 0.72 ? 'slam' : 'swing') : ad < 330 && P2 && r < 0.4 ? 'toll' : 'walk';
        if (k === e.last && k !== 'grab' && k !== 'walk' && Math.random() < 0.7) k = k === 'thrust' ? 'slam' : k === 'slam' ? (P2 ? 'toll' : 'swing') : 'thrust';
        e.last = k; if (k === 'walk') { if (e.st !== 'walk') { e.gait = 0; go('walk'); } e.cd = 44 + F.irnd(0, 26); } else { e.again = P2 && k === 'thrust' && Math.random() < 0.5; go(k); F.sfx(k === 'slam' ? 'groan' : 'creak'); }
        break;
      }
      case 'turn': turn(e, F); if (F.done(e)) { go('idle'); e.cd = 4; } break;
      case 'thrust': thrust(e, F, go, P2, atk); break;
      case 'slam': slam(e, F, go, P2, atk); break;
      case 'grab': grab(e, F, go, P2, atk); break;
      case 'swing': swing(e, F, go, atk); break;
      case 'toll': toll(e, F, go, atk); break;
      case 'shell': (P2 ? bell : door)(e, F, tm, go, ad, atk); break;
      case 'daze':
        if (is(F, e, 'up')) { F.sfx('squelch'); } if (is(F, e, 'down')) { F.shake(5); F.sfx('slam'); splash(e, e.x + e.face * 150); burst(e.bits, e.x + e.face * 60, e.fl - 90, 8, SPARK, { sx: 6, sy: 4 }); }
        if (F.done(e)) { e.shutCd = P2 ? 520 : 600; go('idle'); e.cd = P2 ? 14 : 20; } break;
      case 'break': breakUp(e, F, tm, go); break;
      case 'run': run(e, F, tm, go); break;
      case 'back': if (is(F, e, 'up')) F.sfx('squelch'); if (F.done(e)) { e.house = 2; e.ph = 2; e.bellAt = null; e.harmless = true; e.openT = 0; go('don'); F.sfx('clang'); } break;
      case 'don':
        if (is(F, e, 'heave')) { F.sfx('creak'); e.jar = 6; } if (is(F, e, 'up')) { F.shake(8); F.sfx('toll'); F.sfx('groan'); peal(e, F); burst(e.bits, e.x - e.face * 40, e.fl - 90, 14, BRASS, { sx: 7, sy: 5 }); }
        if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 16; } break;
    }
    e.y = e.fl; e.x = F.clamp(e.x, e.o + 118, e.o + WIDE * TT - 118);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, fy = fl - cy, i = F.frame(e), an = F.an(e), f = e.face < 0, jx = sx + (e.jar > 0 ? ((e.jar >> 1) & 1 ? 1 : -1) : 0);
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, Math.round(x - cx), Math.round(y - cy), flip, null); e.atlas = a; }, hang = e.o + HANG;
    // the great wheel in the east arch, and the water that turns it: read off the clock, so they go on when it is beaten
    { const t = F.G.tick, wx = e.o + WHEEL.x, wy = fl - 368; kit('wheel' + (Math.floor(t / 11) % 12), wx, wy + WHEEL.y); kit('fall' + (Math.floor(t / 4) % 6), wx + 70, wy + 100); }
    // the bell on its baulks, and the chain up to the staging it was hung from
    if (e.bellAt !== null) { for (let y = STAGE - 8; y > 140; y -= 14) kit('chain', hang, fl - y); kit('bellrest', e.bellAt, fl); } else { kit('baulks', hang, fl); kit('chainend', hang, fl - STAGE + 8); }
    if (e.heapAt !== null) kit('heap', e.heapAt, fl);
    for (const w of e.wreck) kit(w.n + Math.min(w.last, w.t / w.per | 0), w.x, w.y, w.f);
    if (e.lampAt && !e.lampAt.taken) kit(e.lampAt.lie ? 'lamplie' : 'lampfall' + ((e.lampAt.t >> 2) & 3), e.lampAt.x, e.lampAt.lie ? fl : e.lampAt.y - 14, e.lampAt.f);
    if (e.lampAt && !e.lampAt.taken && e.lampAt.lie) { const l = e.lampAt, X = Math.round(l.x - cx + (l.f ? -10 : 5)), Y = Math.round(e.fl - cy), lit = (tk >> 4) % 5; ctx.fillStyle = '#c83a0c'; ctx.fillRect(X - 1, Y - 5, 6, 2); ctx.fillStyle = lit === 2 ? '#fff3a8' : '#f47a18'; ctx.fillRect(X + 1, Y - 5, 3, 2); if (lit < 3) ctx.fillRect(X + 1, Y - 6, 2, 1); }   // (there is an ember in it yet)
    if (an && !(e.st === 'wait' && !e.atlas)) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, jx, sy, f);
    // (where it will come down, over whatever of it lies there)
    if (e.warn && e.st === 'slam') mark(ctx, e.x + e.face * 176 - cx, fy, 172, e.warn > 12, tk);
    if (e.warn && e.st === 'toll') mark(ctx, e.x + e.face * 228 - cx, fy, 136, e.warn > 12, tk);
    if (e.warn && e.st === 'shell') { mark(ctx, e.x + e.face * 130 - cx, fy, 124, e.warn > 12, tk); mark(ctx, e.x - e.face * 86 - cx, fy, 44, e.warn > 12, tk); }
    for (const q of e.staves) kit((q.s ? 'stave' : 'plank') + ((q.t / 4 | 0) % 6), q.x, q.y, q.vx < 0);
    for (const s of e.fx) kit(s.n + Math.min(s.last, s.t / s.per | 0), s.x, s.y);
    if (e.mite) little(e, F, kit);
    for (const r of e.rings) ringOut(ctx, r.x - cx, r.y - cy, r.t);
    if (e.st === 'shell' && e.cue) glint(ctx, e.cue[0] - cx, e.cue[1] - 20 - cy, tk);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.tg = null; e.cue = null; e.warn = 0; e.stuckT = 0; e.tm = 0; e.harmless = true; e.y = e.fl; F.need(BELL);
    if (e.house !== 2) { if (e.house === 1) apart(e, F); e.house = 2; e.ph = 2; e.bellAt = null; }   // (cut down in one stride past its change)
    e.st = 'dying'; play(e, F, 'death'); F.shake(9); F.sfx('groan'); F.sfx('toll'); peal(e, F); return true;
  },
  // the bell cracks; its legs go; it draws itself in and leaves its claw lying on the step. Then, when it is quiet, there is
  // something very small coming along the boards to see about the lamp
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e, F); if (e.jar > 0) e.jar--;
    if (is(F, e, 'struck')) { F.sfx('crack'); F.sfx('clang'); burst(e.bits, e.x - e.face * 40, e.fl - 100, 12, BRASS, { sx: 6, sy: 5 }); } if (is(F, e, 'sway')) F.sfx('clang');
    if (is(F, e, 'drop')) { F.shake(8); F.sfx('slam'); F.sfx('toll'); splash(e, e.x); wash(e, e.x); e.jar = 8; } if (is(F, e, 'creep')) F.sfx('squelch'); if (is(F, e, 'in')) { F.sfx('thud'); F.sfx('knock'); lampClear(e, F); }
    if (tm >= 150 && !e.mite && e.lampAt && e.lampAt.lie) { const lx = e.lampAt.x, s = lx < e.x ? -1 : 1, on = lx + s * 70; e.mite = { t: 0, live: false, lx, d: -s, g: on > e.o + 176 && on < e.o + WIDE * TT - 176 ? s : -s }; }   // (it comes in on bare boards, and goes off over them again)
    if (e.mite && !e.mite.live) { const m = e.mite, t = ++m.t; if (t === M.at) F.sfx('step'); if (t === M.on) { e.lampAt.taken = true; F.sfx('clank'); } if (t === M.lit) { F.sfx('orbRise'); burst(e.bits, m.lx, e.fl - 26, 7, SPARK, { sx: 3, sy: 4 }); } if (t === M.go) { F.sfx('step'); m.d = m.g; } if (t > M.end) { e.st = 'remains'; e.remains = true; m.live = true; m.x0 = m.lx + m.d * (t - M.go) * 0.5; m.t0 = F.G.tick; e.dead = false; } }
    else if (tm > 900) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, hug: 0.1, hugN: 150, glint: (e) => (e.headAt ? [e.headAt[0], Math.max(e.headAt[1], (e.viewTop || 0) + 26)] : null),
  reel: (e) => (e.st === 'daze' && e.tm > 8 && e.tm < 56) || e.stuckT > 0 || ((e.st === 'run' || e.st === 'back') && !e.harmless), bite: (e) => (e.st === 'daze' ? 1.05 : e.st === 'run' || e.st === 'back' ? 1 : 0.85),
  atk: (e) => (/^(thrust|slam|grab|swing|toll|shell|break|don)$/.test(e.st) && !(e.stuckT > 0)) });

const M = { at: 150, look: 156, on: 206, lit: 236, up: 240, go: 286, end: 420 };   // the small one: when it has come to the lamp; looks at it; is in it; has it lit; is pleased; goes

// ---------------------------------------------------------------- what is seen
function glint(ctx, x, y, tk) {   // strike here
  x = Math.round(x); y = Math.round(y); const k = [3, 4, 5, 4][(tk >> 2) & 3]; ctx.fillStyle = SPARK[(tk >> 3) % 3]; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2); ctx.fillStyle = SPARK[2]; ctx.fillRect(x - 1, y - 1, 2, 2);
}
// where it will come down: a dark-edged bar on the boards as wide as the blow; hot: it is coming
function mark(ctx, x, y, w, hot, tk) {
  x = Math.round(x); y = Math.round(y); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#1a0810'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5);
  ctx.fillStyle = on ? '#ff7a6a' : hot ? '#d42a2a' : '#a81c2a'; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#1a0810'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? '#ff7a6a' : '#d42a2a'; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
// the bell's voice: two short arcs going out from it each side, three pixels thick and broken
function ringOut(ctx, x, y, t) {
  for (let k = 0; k < 2; k++) { const r = 66 + t * 4 - k * 18; if (r < 60 || t - k * 4 > 22) continue; ctx.fillStyle = t < 9 ? '#fff3a8' : t < 16 ? '#dea848' : '#8a5a22'; for (const s of [-1, 1]) for (let a = -5; a <= 5; a++) { if (t > 12 && a % 2) continue; const g = a * 0.11; ctx.fillRect(Math.round(x + s * Math.cos(g) * r) - 1, Math.round(y + Math.sin(g) * r) - 3, t < 14 ? 3 : 2, 6); } }
}
const peal = (e, F, x = e.x - e.face * 60, y = e.fl - 84) => { void F; e.rings.push({ x, y, t: 0 }); };
const splash = (e, x) => { e.fx.push({ n: 'spout', x, y: e.fl, per: 5, t: 0, life: 25, last: 4 }); burst(e.bits, x, e.fl - 6, 12, WATER, { sx: 6, sy: 7 }); };
const wash = (e, x) => e.fx.push({ n: 'wash', x, y: e.fl, per: 4, t: 0, life: 16, last: 3 });
// as the great claw comes down for the last time the lamp is jolted out from where it lies, if it lies by him or under him: what
// comes for it must be seen against the dark, not against him
function lampClear(e, F) {
  const lo = e.o + 250, hi = e.o + WIDE * TT - 250, f = e.face, l = e.lampAt || (e.lampAt = { x: e.x + f * 90, y: e.fl, t: 0, lie: true, f: false }), a = e.x + f * 242, b = e.x - f * 178; if (l.x < Math.min(a, b) || l.x > Math.max(a, b)) return;
  const ok = [a, b].filter((x) => x >= lo && x <= hi).sort((p, q) => Math.abs(p - l.x) - Math.abs(q - l.x)), to = ok.length ? ok[0] : F.clamp(a, lo, hi), d = to - l.x, far = Math.abs(d) > 90; l.lie = false; l.vy = far ? -5.4 : -3.6; l.vx = d / (far ? 43 : 24); F.sfx('clank');
}
// the small one. It walks in, looks at the lamp, tries it on, and it is lit; and it goes about the slip in it for good
function little(e, F, kit) {
  const m = e.mite, fl = e.fl, legs = (F.G.tick >> 2) & 3;
  if (m.live) { const L = e.o + 170, W = WIDE * TT - 340, t = (F.G.tick - (m.t0 || 0)) * 0.5, u = (((m.x0 - L) * (m.d < 0 ? -1 : 1) + (m.d < 0 ? 2 * W : 0) + t) % (2 * W) + 2 * W) % (2 * W), back = u > W; kit('mitelit' + legs, L + (back ? 2 * W - u : u), fl, back); return; }
  const t = m.t, f = m.d < 0, x = m.lx - m.d * 14; if (t < M.at) kit('mite' + legs, x - m.d * (M.at - t) * 0.9, fl, f); else if (t < M.on) kit(((t - M.at) >> 3) % 3 === 1 ? 'mite0' : 'mitelook', x, fl, f); else if (t < M.lit) kit('miteon', m.lx, fl, f); else if (t < M.go) kit('miteup', m.lx, fl, f); else kit('mitelit' + legs, m.lx + m.d * (t - M.go) * 0.5, fl, f);
}
// the box it is struck in: as big as the old one was, whatever is on its back
function setBox(e, F) {
  const f = e.face, B = (a, b, h) => { e.box = [f > 0 ? e.x + a : e.x - b, e.fl - h, b - a, h]; }, an = F.an(e), c = an ? anchor(e, F, 'face') : [e.x, e.fl - 80]; e.headAt = [c[0], Math.min(c[1] - 44, e.fl - 118)];
  if (e.st === 'dying' || e.st === 'remains') { B(-110, 110, 60); return; }
  if (e.house === 1) { B(-88, 112, 170); return; } if (e.house === 0) { B(-56, 104, 104); return; }
  if (e.st === 'shell') { B(-64, 64, 126); return; } if (e.st === 'toll' || (e.st === 'daze')) { B(-40, 120, 120); return; } B(-84, 112, 136);
}

// ---------------------------------------------------------------- how it goes on
function intro(e, F, tm, go) {   // half a barge. Then two eyes, over the top of a door that was not there before
  if (e.anim === 'shut') { e.at = Math.min(e.at, 30); if (tm === 14) { F.sfx('creak'); e.jar = 8; } if (tm === 34) { play(e, F, 'peep'); F.sfx('squelch'); } return; }
  if (e.anim === 'peep') { if (is(F, e, 'look')) F.sfx('step'); if (F.done(e)) { play(e, F, 'open'); F.sfx('creak'); } return; }
  if (e.anim === 'open') { if (F.done(e)) { play(e, F, 'slam'); F.sfx('groan'); } return; }
  if (e.anim === 'slam' && is(F, e, 'hit')) { F.shake(8); F.sfx('slam'); splash(e, e.x + e.face * 200); wash(e, e.x + e.face * 200); }
  if (e.at >= at(F, e, 'pull')) { e.harmless = false; go('idle'); e.cd = 26; }
}
// it goes on exactly as far as each picture of the walk puts the standing feet back: they never slip
// is he behind it? (a man right under it is not: it would only go round and round)
const away = (e, F) => (F.p.x - e.x) * e.face < -24;
// it goes round with its house coming by behind it, and at the half of it it is the other way about
function turn(e, F) {
  if (e.at <= 1) { e.turned = false; if (e.at === 1) F.sfx('creak'); } if (is(F, e, 'half') && !e.turned) { e.face = -e.face; e.turned = true; F.sfx('step'); burst(e.bits, e.x, e.fl - 2, 4, WATER, { sx: 4, sy: 2 }); } if (F.done(e)) e.turned = false;
}
function walk(e, F, P2) {
  const T = P2 ? 5 : 6; if (e.tm % T === 0) { e.gait = ((e.gait || 0) + 1) % 8; if (e.gait % 4 === 0) F.sfx('step'); if (e.gait % 2 === 0) burst(e.bits, e.x + e.face * (e.gait % 4 ? 20 : 120), e.fl - 2, 2, WATER, { sx: 2, sy: 2 }); e.x += e.face * STEP; }
  e.at = (e.gait || 0) * T; if (Math.abs(F.p.x - e.x) < 190 || away(e, F)) e.cd = Math.min(e.cd, 2);
}
const box = (e, F, a, b, top, bot, dmg) => zap(F, e.x + (e.face > 0 ? a : -b), e.fl - top, b - a, top - bot, Math.round(dmg), e.x);
function thrust(e, F, go, P2, atk) {
  if (is(F, e, 'back')) F.sfx('tell'); const h = at(F, e, 'hit'); if (e.at === h - 2) { F.sfx('swingHeavy'); F.shake(3); wash(e, e.x + e.face * 90); }
  if (e.at >= h && e.at < h + 7 && !e.hitOnce && box(e, F, 50, 292, 48, 0, atk * 1.2)) e.hitOnce = true;
  if (is(F, e, 'shut')) { F.sfx('clank'); burst(e.bits, anchor(e, F, 'tipN')[0], e.fl - 30, 5, SPARK, { sx: 4, sy: 3 }); }
  if (e.again && away(e, F)) e.again = false; if (e.again && e.at > at(F, e, 'shut') + 9) { e.again = false; e.hitOnce = false; play(e, F, 'thrust'); F.sfx('creak'); return; }
  if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 34; }
}
function slam(e, F, go, P2, atk) {
  if (is(F, e, 'up')) { e.warn = 1; F.sfx('tell'); } if (e.warn) e.warn++; const h = at(F, e, 'hit'), out = at(F, e, 'free'); if (e.at === h - 3) F.sfx('swingHeavy');
  if (e.at === h) { e.warn = 0; F.shake(P2 ? 9 : 8); F.sfx('slam'); F.sfx('thud'); splash(e, e.x + e.face * 214); wash(e, e.x + e.face * 214); burst(e.bits, e.x + e.face * 236, e.fl - 5, 10, WOOD, { sx: 6, sy: 6 }); }
  if (e.at >= h && e.at < h + 5 && !e.hitOnce && box(e, F, 90, 262, 56, 0, atk * 1.45)) e.hitOnce = true;
  e.stuckT = e.at > h + 4 && e.at < out ? 1 : 0; if (is(F, e, 'pull') || is(F, e, 'pull2')) { e.jar = 7; F.sfx('creak'); burst(e.bits, e.x + e.face * 246, e.fl - 5, 4, WOOD, { sx: 3, sy: 4 }); } if (e.at === out) { F.sfx('knock'); burst(e.bits, e.x + e.face * 246, e.fl - 5, 8, WOOD, { sx: 4, sy: 6 }); }
  if (F.done(e)) { e.stuckT = 0; go('idle'); e.cd = P2 ? 20 : 34; }
}
function grab(e, F, go, P2, atk) {
  if (is(F, e, 'up')) F.sfx('tell'); const h = at(F, e, 'hit'); if (e.at === h - 2) F.sfx('swingHeavy');
  if (e.at >= h && e.at < h + 7 && !e.hitOnce && box(e, F, 96, 236, 270, 126, atk * 1.1)) e.hitOnce = true; if (is(F, e, 'shut')) { F.sfx('clank'); const c = anchor(e, F, 'tipN'); burst(e.bits, c[0], c[1], 5, SPARK, { sx: 4, sy: 3 }); }
  if (F.done(e)) { go('idle'); e.cd = P2 ? 16 : 28; }
}
// right round: whatever of the barge there is to a side at that moment is what strikes; a man who has got down is under it
function swing(e, F, go, atk) {
  if (is(F, e, 'up')) { F.sfx('tell'); F.sfx('creak'); } const a = at(F, e, 'go'), z = at(F, e, 'home') + 3; if (e.at === a - 1) { F.sfx('swingHeavy'); F.shake(4); } if (is(F, e, 'front')) { F.sfx('swing'); F.shake(3); }
  if (e.at >= a && e.at < z && !e.hitOnce) { const s = anchor(e, F, 'stern', true), d = s[0] - e.x, l = Math.max(56, Math.abs(d) - 8), b = d < 0 ? [e.x - l, e.x + 40] : [e.x - 40, e.x + l]; if (zap(F, b[0], e.fl - 200, b[1] - b[0], 156, Math.round(atk * 1.25), e.x)) e.hitOnce = true; }
  if (e.at > a && e.at < z && e.at % 4 === 0) { const s = anchor(e, F, 'stern'); burst(e.bits, s[0], e.fl - 90, 3, WATER, { sx: 5, sy: 2 }); }
  if (is(F, e, 'dizzy')) { F.sfx('thud'); F.shake(5); wash(e, e.x); } e.stuckT = e.at >= at(F, e, 'dizzy') && e.at < at(F, e, 'dizzy2') + 12 ? 1 : 0;
  if (F.done(e)) { e.stuckT = 0; go('idle'); e.cd = 30; }
}
function toll(e, F, go, atk) {
  if (is(F, e, 'up')) { e.warn = 1; F.sfx('tell'); } if (e.warn) e.warn++; const h = at(F, e, 'hit'), out = at(F, e, 'free'); if (e.at === h - 5) F.sfx('swingHeavy');
  if (e.at === h) { e.warn = 0; F.shake(11); F.freeze(3); F.sfx('slam'); F.sfx('toll'); const x = e.x + e.face * 250; splash(e, x); wash(e, x); burst(e.bits, x, e.fl - 5, 12, WOOD, { sx: 7, sy: 6 }); burst(e.bits, x, e.fl - 8, 8, BRASS, { sx: 6, sy: 6 }); peal(e, F, e.x + e.face * 214, e.fl - 66); }
  if (e.at >= h && e.at < h + 5 && !e.hitOnce && box(e, F, 160, 296, 150, 0, atk * 1.5)) e.hitOnce = true;
  e.stuckT = e.at > h + 4 && e.at < out - 4 ? 1 : 0; if (e.stuckT && (e.at - h) % 9 === 0) { e.jar = 5; if ((e.at - h) % 18 === 0) F.sfx('clang'); } if (e.at === out - 6) { F.sfx('creak'); burst(e.bits, e.x + e.face * 250, e.fl - 5, 6, WOOD, { sx: 4, sy: 6 }); }
  if (F.done(e)) { e.stuckT = 0; go('idle'); e.cd = 20; }
}

// ---------------------------------------------------------------- shut
// is it time? It is not open, the man is against it and has cut at it twice; or it has a mind to
const shutIn = (e, F, ad, will) => !(e.shutCd > 0 || (!will && e.openT > 0) || F.p.y < e.fl - 90 || ad > (will ? 420 : 190)) && (will || e.press >= 2);
function shut(e, F, go) { go('shell', 'shut'); e.press = 0; e.clanks = 0; e.looks = 0; e.lone = 0; e.eyes = 0; F.sfx('creak'); }
const beaten = (e, F, reach, h) => (struck(e, F, [e.x - reach, e.fl - h, reach * 2, h], 'door') ? (F.p.atk.cls === 'heavy' ? 2 : 1) : 0);
// in the barge: the claw is the door, and the eyes come out over it
function door(e, F, tm, go, ad, atk) {
  void atk; const s = e.anim, startle = () => { e.cue = null; e.cueSafe = false; e.eyes = 0; go('daze'); F.shake(7); F.freeze(4); F.sfx('groan'); F.sfx('squelch'); burst(e.bits, e.x + e.face * 60, e.fl - 130, 12, SPARK, { sx: 6, sy: 5 }); };
  if (is(F, e, 'shut') && s === 'shut') { F.sfx('slam'); F.shake(4); wash(e, e.x); splash(e, e.x - e.face * 60); }
  const live = s !== 'shut' || e.at >= at(F, e, 'shut'), out = s === 'peep' && e.at >= at(F, e, 'out') && e.at < at(F, e, 'back'); e.eyes = out ? 1 : 0; const k = anchor(e, F, 'palmN'); e.cue = out ? [e.x + e.face * 70, k[1] - 44] : null; e.cueSafe = true;
  if (live && s !== 'open') { const b = beaten(e, F, 116, 176); if (b === 2 || (b && out)) { startle(); return; } if (b) { e.clanks++; e.jar = 6; F.shake(2); F.sfx('knock'); if (e.clanks >= CLANKS) { e.cue = null; e.cueSafe = false; e.shutCd = 460; go(away(e, F) ? 'swing' : 'thrust'); F.sfx('groan'); return; } play(e, F, 'knock'); } }
  if (s === 'shut' && e.at >= at(F, e, 'hold') + 26) { play(e, F, 'peep'); F.sfx('squelch'); } if (s === 'peep' && is(F, e, 'look')) F.sfx('step');
  if (s === 'knock' && F.done(e)) { play(e, F, 'shut'); e.at = at(F, e, 'hold'); }
  if (s === 'peep' && F.done(e)) { e.looks++; if (e.looks >= 2 || ad > 380) { play(e, F, 'open'); F.sfx('creak'); } else { play(e, F, 'shut'); e.at = at(F, e, 'hold'); } }
  if (s === 'open' && F.done(e)) { e.cue = null; e.cueSafe = false; e.shutCd = 520; go('idle'); e.cd = 8; }
}
// in the bell: all of it is under there. It rings; and it cannot stand it
function bell(e, F, tm, go, ad, atk) {
  const s = e.anim, shaken = () => { e.cue = null; e.cueSafe = false; e.warn = 0; go('daze'); F.shake(9); F.freeze(5); F.sfx('groan'); F.sfx('toll'); peal(e, F, e.x); };
  if (s === 'shut' && is(F, e, 'shut')) { F.sfx('slam'); F.sfx('clang'); F.shake(6); wash(e, e.x); }
  const live = (s === 'shut' && e.at >= at(F, e, 'shut')) || s === 'knock' || (s === 'claws' && e.at < at(F, e, 'hit')); e.cue = live ? [e.x + (F.p.x < e.x ? -1 : 1) * 66, e.fl - 50] : null; e.cueSafe = true;
  if (live) { const b = beaten(e, F, 74, 130); if (b) { e.clanks += b === 2 ? CLANKS : 1; e.jar = 9; F.shake(3); F.sfx('toll'); peal(e, F, e.x, e.fl - 66); burst(e.bits, e.x + (F.p.x < e.x ? -46 : 46), e.fl - 60, 7, BRASS, { sx: 6, sy: 4 }); if (e.clanks >= CLANKS) { shaken(); return; } if (s !== 'claws') { play(e, F, 'knock'); e.lone = 0; } } }
  if (s === 'knock' && F.done(e)) { play(e, F, 'shut'); e.at = at(F, e, 'hold'); }
  if (s === 'shut' && e.at >= at(F, e, 'hold')) { e.at = Math.min(e.at, at(F, e, 'hold') + 30); if (++e.lone > 62) { if (ad < 330) { play(e, F, 'claws'); if (away(e, F)) e.face = -e.face; e.hitOnce = false; F.sfx('creak'); F.sfx('tell'); e.warn = 1; } else { play(e, F, 'lift'); F.sfx('creak'); } } }
  if (s === 'claws') { if (e.warn) e.warn++; const h = at(F, e, 'hit'); if (e.at === h) { e.warn = 0; F.sfx('swingHeavy'); F.shake(5); wash(e, e.x); } if (e.at >= h && e.at < h + 6 && !e.hitOnce && box(e, F, -108, 192, 42, 0, atk * 1.2)) e.hitOnce = true; if (is(F, e, 'snap')) F.sfx('clank'); }
  if ((s === 'claws' || s === 'lift') && F.done(e)) { e.cue = null; e.cueSafe = false; e.shutCd = 460; go('idle'); e.cd = 14; }
}

// ---------------------------------------------------------------- the barge goes
// she parts: the after end goes over backward, the fore end falls in, the boards go everywhere, and the lamp off her stern goes out
function apart(e, F) {
  const f = e.face; F.shake(12); F.freeze(5); F.sfx('crack'); F.sfx('slam'); F.sfx('groan'); e.house = 0; e.wreck.push({ n: 'fore', x: e.x - f * 6, y: e.fl, t: 0, per: 5, life: 15, last: 2, f: f < 0 }, { n: 'aft', x: e.x - f * 12, y: e.fl, t: 0, per: 6, life: 24, last: 3, f: f < 0, vx: -f * 2.6 });
  for (let i = 0; i < 15; i++) e.staves.push({ x: e.x - f * (10 + i * 9), y: e.fl - 50 - (i * 37 % 70), vx: (i % 2 ? 1 : -1) * (1 + (i * 7 % 5) * 0.8) - f * 0.8, vy: -4 - (i * 5 % 7) * 0.8, t: i * 3, s: i % 3 !== 0 });
  e.heapAt = F.clamp(e.x - f * 110, e.o + 190, e.o + WIDE * TT - 190); if (Math.abs(e.heapAt - e.o - HANG) < 240) e.heapAt = e.o + HANG + (e.heapAt < e.o + HANG ? -240 : 240);
  e.lampAt = { x: e.x - f * 120, y: e.fl - 160, vx: F.clamp((F.clamp(e.x - f * 190, e.o + 400, e.o + 880) - e.x + f * 120) / 48, -4, 4), vy: -4.6, t: 0, lie: false, f: f < 0 }; burst(e.bits, e.x - f * 50, e.fl - 70, 26, WOOD, { sx: 9, sy: 7 }); burst(e.bits, e.x - f * 50, e.fl - 40, 14, WATER, { sx: 8, sy: 6 }); splash(e, e.x - f * 70); splash(e, e.x - f * 140); wash(e, e.x - f * 90);
}
function breakUp(e, F, tm, go) {
  if (is(F, e, 'struck')) { F.sfx('crack'); F.shake(4); burst(e.bits, e.x - e.face * 60, e.fl - 90, 10, WOOD, { sx: 6, sy: 5 }); e.jar = 6; } if (is(F, e, 'crack') || is(F, e, 'crack2')) { F.sfx('creak'); F.shake(3); e.jar = 6; burst(e.bits, e.x - e.face * 40, e.fl - 110, 8, WOOD, { sx: 6, sy: 4 }); }
  if (is(F, e, 'burst')) apart(e, F); if (is(F, e, 'bare')) F.sfx('squelch');
  if (F.done(e)) {   // to the bell. If it is standing next to it, it runs the wrong way first
    const b = e.o + HANG, d = b - e.x; e.legs = Math.abs(d) < 230 ? [F.clamp(b + (d > 0 ? -1 : 1) * 250, e.o + 130, e.o + WIDE * TT - 130)] : []; e.harmless = false; go('run'); e.runT = 0; F.sfx('groan');
  }
}
function run(e, F, tm, go) {
  if (e.anim === 'turnbare') { turn(e, F); if (F.done(e)) play(e, F, 'run'); return; }
  const b = e.o + HANG, want = Math.sign(e.legs.length ? e.legs[0] - e.x : e.runS || b - e.x) || e.face; if (want !== e.face) { play(e, F, 'turnbare'); return; } if (e.legs.length) { const d = e.legs[0] - e.x; e.x += F.clamp(d, -5.4, 5.4); if (Math.abs(e.legs[0] - e.x) < 6) e.legs.shift(); }
  else { const s = e.runS || (e.runS = Math.sign(b - e.x) || 1), to = b + s * 50; e.x += F.clamp(to - e.x, -5.4, 5.4); if (Math.abs(to - e.x) < 1) { e.x = to; go('back'); F.sfx('creak'); return; } }
  if (tm % 6 === 0) { F.sfx('step'); burst(e.bits, e.x, e.fl - 2, 3, WATER, { sx: 4, sy: 3 }); } if (F.done(e)) e.at = 1;
}
function tickWorld(e, F) {
  for (const w of e.wreck) { w.t++; if (w.vx) w.x += w.vx; if (w.t === w.life && w.n === 'aft') { F.shake(7); F.sfx('slam'); splash(e, w.x); wash(e, w.x); burst(e.bits, w.x - 30, e.fl - 30, 14, WOOD, { sx: 8, sy: 6 }); } } e.wreck = e.wreck.filter((w) => w.t < w.life);
  for (const q of e.staves) { q.t++; q.vy += 0.3; q.x += q.vx; q.y += q.vy; if (q.y > e.fl - 6) { q.gone = true; burst(e.bits, q.x, e.fl - 3, 3, WOOD, { sx: 3, sy: 2 }); if (q.t % 3 === 0) F.sfx('knock'); } } e.staves = e.staves.filter((q) => !q.gone);
  const l = e.lampAt; if (l && !l.lie) { l.t++; l.vy += 0.3; l.x = F.clamp(l.x + l.vx, e.o + 40, e.o + WIDE * TT - 40); l.y += l.vy; if (l.y >= e.fl && l.vy > 0) { l.y = e.fl; F.sfx('clank'); burst(e.bits, l.x, e.fl - 6, 4, SPARK, { sx: 3, sy: 3 }); if (l.vy > 4) { l.vy *= -0.35; l.vx *= 0.6; } else l.lie = true; } }
  for (const s of e.fx) s.t++; e.fx = e.fx.filter((s) => s.t < s.life); for (const r of e.rings) r.t++; e.rings = e.rings.filter((r) => r.t < 27);
  stepBits(e.bits, e.fl - 1);
}
