// The boss of the Throne Spire: LORD VELSCOUR. The last fight (docs/VELSCOUR.md is the plan of it, and of the scenes round it).
//
// Velscour in the flesh is no bigger than Straker: he sits on a throne his feet do not reach the floor from. Somebody says so.
// What follows is five bodies, each bigger than the last because somebody has called him small, and a life for each:
//   I    the Dark Lord        (velscour/lord.js)    gone, and there; three flames; two suns; the reap; the dive
//   II   the Larger           (velscour/beast.js)   four legs and a furnace; the charge his own black glass stops
//   III  the Larger Still     (velscour/mount.js)   six arms and a mouth in the belly; feed it his own glass
//   IV   All Four of Him      (velscour/four.js)    four heads that do not agree, each with a life of its own
//   V    Entirely             (velscour/all.js)     the whole hall is him; and the man himself, conducting, on top
// THE BLACK GLASS STANDS: what he raises of it stays in the hall, and every body of his pays for it (velscour/kit.js).
//
// This file is the shell: who he is now, how he goes from one body to the next, what is drawn of all of it, and his end. What is
// SAID between the fights is a scene (src/throne.js), which this file asks for (e.want: 'intro', 'c1' .. 'c4', 'end') and which
// ticks him while it plays (e.talk; e.jaw: how far his mouth is open; e.man: the man himself, where he stands and what he is
// doing). With no scene to answer (a test, a tool) he goes on without it. Art: tools/art/bosses/spire.mjs, an atlas a body, asked for
// while the body before it still stands; the man is the velscour_man pack.
// A man who has met a body of his before (this sitting) is shown its coming in half the time, and finds the ones he has already
// beaten with half their life.
import { A1, MAN, NIGHT, clip, brush, seq, screen, go, tickFx, drawFx, bats, night, tickNights, drawNights, tickGlass, drawGlass, crackGlass, chips, motes, dust, fx } from './velscour/kit.js';
import { roadLevel } from '../state.js';
import { lord } from './velscour/lord.js';
import { beast } from './velscour/beast.js';
import { mount } from './velscour/mount.js';
import { four } from './velscour/four.js';
import { all, FACES, tops } from './velscour/all.js';
const { abs, sign, max, min, round, floor } = Math;
export const FORMS = [lord, beast, mount, four, all];
// HE MEASURES HIMSELF AGAINST WHOEVER STANDS BEFORE HIM, through his own depth and nothing else: a hero who comes to him over
// the level the road makes one (src/state.js roadLevel) raises his with him, one for every STEP of them, up to MOST.
const STEP = 5, MOST = 4, SEAT = 12;
// THE BODIES A HERO HAS BEEN SHOWN. Those he has beaten come up in half the time, with little more than half their life: kept with the
// journey (`save.velseen`, which a death does not take back: src/state.js), so it is each journey's own and is there when he comes back tomorrow.
// In a trial or a practice fight only the showing is shorter, and only for the sitting: their life is always whole.
let SAT = 0;
const shown = (F) => (F.G.practice ? SAT : F.G.save.velseen || 0), spent = (F, to) => !F.G.practice && shown(F) > to;
function show(F, to) { if (F.G.practice) SAT = max(SAT, to); else if (to > (F.G.save.velseen || 0)) F.G.save.velseen = to; }
const WIDE = [40, 90, 190, 210, 150];      // how far out of the middle a man is moved while the next body comes up
// the fire he changes in: where, which of the three sizes, and how many ticks after the first. The middle is left open: what he is
// going to be is seen in it, black
const PYRES = [[[-52, 0, 0], [50, 1, 4], [-92, 2, 7], [88, 2, 2]], [[-92, 1, 3], [96, 0, 0], [-136, 2, 6], [140, 2, 8]], [[-188, 0, 3], [-250, 1, 0], [-132, 2, 8], [196, 1, 1], [256, 0, 6], [140, 2, 4]], [[-238, 0, 0], [-184, 2, 6], [-300, 1, 4], [232, 1, 1], [178, 2, 9], [294, 0, 5]], [[-392, 1, 3], [-322, 0, 0], [-256, 2, 7], [-198, 1, 5], [398, 0, 4], [330, 1, 1], [264, 0, 8], [204, 2, 6]]], SIZE = ['pyre', 'pyrb', 'pyrc'];
function pyres(e, B, F) { const f = e.form + 1, P = PYRES[f], foot = (x) => (f >= 2 ? e.fl : F.floorAt(e.m0 + x, e.top - 6, e.fl + 6, false) ?? e.fl); P.forEach(([x, k, wait], i) => { const q = e.pyre - wait; if (q > 0) B.put(SIZE[q < 4 ? 2 : q < 8 ? max(1, k) : k] + ((e.pyre + i * 7) >> 2) % 6, e.m0 + x, foot(x), !!(i & 1)); }); const w = max(...P.map(([x]) => abs(x))) + 30; for (let x = -w, i = 0; x <= w; x += 23, i++) if (abs(x) < w * min(1, e.pyre / 12)) B.put('lick' + ((e.pyre >> 2) + i * 3) % 4, e.m0 + x + (i * 7) % 9, foot(x + (i * 7) % 9), !!(i & 1)); }
const SPILL = 0.24;                        // what he lets go of when a body of his falls: this much of the man's life comes back to him

export default {
  area: 'spire', id: 'spire', name: lord.name,
  remains: true, hp: 650, atk: 18, def: 4, xp: 1200, gold: [700, 1000], w: 28, h: 120, fly: true, armour: true, touch: 0,
  weak: ['holy'], resist: ['dark'], immune: [], bloodless: true,

  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1, col = (f) => Math.round(W * f), T = A.T;
    A.solid(m - 6, F0 - 2, m + 5, F0 - 1); A.set(m - 8, F0 - 1, T.UP); A.set(m - 7, F0 - 2, T.UP); A.solid(m - 7, F0 - 1, m - 7, F0 - 1); A.set(m + 6, F0 - 2, T.DOWN); A.set(m + 7, F0 - 1, T.DOWN); A.solid(m + 6, F0 - 1, m + 6, F0 - 1);
    // three ledges up either side (a way over a hand, and up to a face); over them the hall is all height
    for (const [fs, up] of [[[0.12, 0.88], 5], [[0.25, 0.75], 9], [[0.38, 0.62], 13]]) for (const f of fs) { const c = col(f); A.plat(c - 3, c + 2, F0 - up); }
    A.ent('candle', 6, F0); A.ent('candle', W - 7, F0);
  },

  init(e, F) {
    e.liveCycle = true;                    // (his blows are his own: the house's guard-and-volley layer keeps out of it)
    e.fl = F.floorAt(e.x - 170, e.y - 80, e.y + 60, false) ?? e.y; e.top = F.floorAt(e.x, e.y - 80, e.y + 60, false) ?? e.fl; e.m = e.x; e.y = e.top;
    e.form = -1; e.st = 'throne'; e.tm = 0; e.face = -1; e.fx = []; e.glass = []; e.nights = []; e.oy = 0; e.dim = 0; e.blaze = 0; e.throne = 1; e.jaw = 0; e.want = null; e.ph = 0; e.wait = 0;
    e.man = { c: 'sit', t: 0, x: e.m, y: e.top - SEAT, flip: true }; e.untargetable = true; e.harmless = true; e.box = [e.x - 12, e.y - 60, 24, 60]; e.anim = 'idle'; e.shares = FORMS.map((f) => f.share);
    F.need(MAN); F.need(A1);
    if (F.G.save.bosses && F.G.save.bosses.spire && !F.G.practice) { e.st = 'remains'; e.throne = 2; e.man = null; e.crown = e.m - 74; }   // he has been: the wreck of the throne, and a circlet on the floor of the dais
  },

  // what a blow is worth on the body he wears; while its guard is up (the cloak, the hide) it is a grey number and rings
  incoming(e, raw) { const f = FORMS[e.form]; if (!f) return raw; const k = f.rate ? f.rate(e) : 1; e.grey = k < 0.45; return max(1, round(raw * k)); },
  hit(e, dmg, a, F) {
    const f = FORMS[e.form]; if (!f || e.untargetable) { e.flash = 0; return false; }
    if (f.hit) { const left = f.hit(e, dmg, F); e.hp = left + dmg; if (left <= 1) { e.hp = 1 + dmg; fell(e, F); } return; }
    if (e.hp - dmg <= 1) { e.hp = 1 + dmg; fell(e, F); return; }
    if (e.grey) { const b = e.box; e.flash = 0; e.hp -= dmg; F.number(b[0] + b[2] / 2, b[1] - 6, dmg, '#8f98b5'); return false; }
  },

  think(e, F) {
    if (!clip(e, F, 'idle', A1)) { F.need(A1); return; }
    if (e.still) { e.t--; if (e.man) e.man.t++; return; }   // time has stopped, for all of him but the man himself (src/throne.js)
    const tm = ++e.tm, f = FORMS[e.form]; tickFx(e, F); tickNights(e); if (e.blaze > 0) e.blaze--; if (e.man) e.man.t++;
    e.dim += ((e.st === 'change' ? 5 : 0) - e.dim) * 0.08;
    if (e.talk) { e.untargetable = e.harmless = true; if (e.man) face(e, F); else if (f) { if (e.st === 'felled') f.felled(e, 90 + tm); else f.scene(e, F); } }
    else if (e.begin) { e.begin = false; begin(e, F); }
    else if (e.want) { if (++e.wait > 12) { const w = e.want; e.want = null; e.wait = 0; if (w === 'end') collapse(e, F); else if (w === 'c5') begin(e, F); else go(e, 'change'); } }   // nobody to play the scene: on
    else switch (e.st) {
      case 'throne': if (e.lv0 === undefined) { e.lv0 = e.lv || 0; e.lv = e.lv0 + max(0, min(MOST, floor((F.G.save.lvl - roadLevel(e.lv0)) / STEP))); } e.want = 'intro'; e.wait = 0; break;
      case 'change': change(e, F, tm); break;
      case 'roar': roar(e, F, tm); break;
      case 'felled': felled(e, F, tm); break;
      case 'collapse': falling(e, F, tm); break;
      default: tickGlass(e, F); f.think(e, F, tm);
    }
    e.cue = f && f.open && !e.untargetable ? f.open(e) : null; e.openT = e.cue ? 30 : 0;   // (where he can be got at now: what a bot goes by, tools/lord_bots.mjs)
    // the next body's picture is asked for while this one still stands
    if (f && e.form < 4 && e.hp < e.hpMax * 0.6) F.need(FORMS[e.form + 1].atlas);
    e.state = e.st; e.camX = e.form >= 2 || e.man ? e.m : e.hide ? null : e.x; e.tall = f ? f.tall : 200;
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, ox = round(e.x - sx), oy = round(e.y - sy), B = brush(ctx, e, F, ox, oy), f = FORMS[e.form], t = e.t, tint = e.flash === 6 ? 'hit1' : null; if (e.outline) return;
    if (e.dim > 0.6) { ctx.fillStyle = screen(ctx, NIGHT, round(e.dim)); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
    const seat = e.throne === 1 ? 'throne' : e.throne === 2 && (e.form < 2 || e.gone) ? 'throne_ruin' : null; if (seat) B.put(seat, e.m + (e.quake ? (t & 2) - 1 : 0), e.top);
    if (e.gone && e.tops) tops(e, B, F); drawFx(e, B, false); if (!f || !f.over) drawGlass(e, B, t); drawNights(e, B);
    if (e.st === 'change') drawChange(e, B, F); else if (f && !e.gone && !e.man0) f.draw(e, B, F, tint);
    if (e.step !== undefined && !e.gone) B.put('block', e.step, e.fl); if (e.crown) B.put('crown', e.crown, e.top, false, null, MAN);
    if (e.still) { drawFx(e, B, true); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#7f7f7f'; ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#7d7a96'; ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); ctx.restore(); }   // time has stopped: the hall loses its colours, and only the two of them keep theirs
    if (e.man && !(e.st === 'change' && e.shown)) { const c = clip(e, F, e.man.c, MAN, 'velscour'); if (c) { const i = c.loop ? seq(c.dur.map((d, k) => [k, d]), (e.asleep ? t : e.man.t) % c.dur.reduce((a, d) => a + d, 0))[0] : seq(c.dur.map((d, k) => [k, d]), e.man.t)[0]; B.put(c.frames[i], e.man.x, e.man.y, e.man.flip, e.man.tint || (e.st === 'change' && e.S > 38 && (e.S & 4) ? '#fff0ff' : null), MAN); } }
    if (!e.still) drawFx(e, B, true);
    if (e.st === 'change' && e.pyre) pyres(e, B, F);
    if (e.blaze > 0) { ctx.fillStyle = screen(ctx, e.blaze > 4 ? '#fff0ff' : '#e09af0', e.blaze > 4 ? 12 : 6); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
  },

  die(e, F) {   // only ever from his own end (the scene, or collapse without one)
    if (e.lv0 !== undefined) e.lv = e.lv0;   // what he leaves is his room's
    e.st = 'dust'; e.tm = 0; e.harmless = e.untargetable = true; e.x = e.man ? e.man.x : e.m; e.y = e.top; e.gone = true; if (e.man && e.man.c !== 'dust') { e.man.c = 'dust'; e.man.t = 0; F.sfx('cast'); } const b = F.G.banner; if (b && b.gold) { b.text = b.text.replace(e.name.toUpperCase(), 'VELSCOUR, THE DARK LORD'); e.tell = b; F.G.banner = null; } return true;
  },
  dieThink(e, F) {
    const tm = ++e.tm; tickFx(e, F); tickNights(e); if (e.man) e.man.t++; e.dim *= 0.95; if (e.blaze > 0) e.blaze--; if (tm > 1) e.flash = 0; if (tm % 5 === 0 && tm < 70) motes(e, F, e.x, e.y - 30, 1); if (tm === 62) F.sfx('coin'); if (tm === 54 && e.tell) { F.G.banner = e.tell; e.tell = null; }
    if (tm >= 100) { leave(e); F.gone(e); e.over = 1; }   // (e.over: Straker has a word to say over it, src/throne.js)
  },
};

// what is left of it stays: the wreck of the throne, and a circlet on the floor of the dais. The lord himself is gone; this one never wakes
function leave(e) {
  const q = Object.assign(Object.create(Object.getPrototypeOf(e)), e, { st: 'remains', asleep: true, dead: false, dying: false, man: null, crown: e.man ? e.man.x : e.m - 74, fx: e.fx.filter((f) => f.k === 'ruin' || (f.fall && !f.vy)).map((f) => ({ ...f, life: 1e9, t: 0 })), glass: [], nights: [], form: -1, gone: true, dim: 0, blaze: 0, untargetable: true, harmless: true, boss: true, still: false, over: 0 });
  LEFT.push(q);
}
export const LEFT = [];                    // (put into the room by src/throne.js on the next tick: the list of foes is being gone through)
function face(e, F) { const m = e.man; if (m.look !== false && abs(F.p.x - m.x) > 6 && !/^sit|hop|dust/.test(m.c)) m.flip = F.p.x < m.x; }
const clear = (e, F) => { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; };
// a man in the way of what is coming is moved out of it
function shove(e, F, w) { const p = F.p, d = p.x - e.m, s = d < 0 ? -1 : 1; if (p.dead || abs(d) > w) return; const v = 1 + (w - abs(d)) * 0.03, nx = p.x + s * v; if (!F.wallAt(nx, p.y - 2, 6, 40, 20)) { p.x = nx; if (p.onGround) { const g = F.floorAt(p.x, p.y - 20, p.y + 20, true); if (g !== null) p.y = g; } } }

// ---------------------------------------------------------------- a body falls
function fell(e, F) {
  const f = FORMS[e.form]; go(e, 'felled'); e.untargetable = e.harmless = true; clear(e, F); e.look = null; e.pull = 0; if (f.enter && e.oy) e.oy = min(0, e.oy); F.freeze(e.form === 4 ? 14 : 9); F.shake(12); F.sfx('groan'); F.sfx('slam'); e.blaze = 5; for (const g of e.glass) crackGlass(e, F, g); e.glass = []; chips(e, F, e.x, e.y - 60, 14, 6);
}
function felled(e, F, tm) {
  const f = FORMS[e.form], last = e.form === 4; if (e.oy < 0) e.oy = min(0, e.oy + 6); f.felled(e, tm); e.hide = false; if (tm % 6 === 0) motes(e, F, e.x + F.rnd(-40, 40), e.y - F.rnd(20, 120), 2);
  if (tm % 16 === 3 && tm < 60) { F.shake(5); chips(e, F, e.x + F.rnd(-60, 60), e.y - F.rnd(20, 100), 5, 5); }
  if (!last && tm > 14 && tm <= 38 && tm % 3 === 0) { const p = F.p, x0 = e.x + F.rnd(-20, 20), y0 = e.y - F.rnd(40, 110); fx(e, 'mote', x0, y0, { x0, y0, to: [p.x, p.y - 28], arc: -30, life: 26 }); }
  if (!last && tm === 44) { const s = F.G.save, v = min(s.hpMax - s.hp, round(s.hpMax * SPILL)); if (v > 0 && !F.p.dead) { s.hp += v; F.number(F.p.x, F.p.y - 60, '+' + v, '#7fe08a'); F.sfx('rise'); } }
  if (tm === (last ? 26 : 62)) { e.want = last ? 'end' : 'c' + (e.form + 1); e.wait = 0; }
}

// ---------------------------------------------------------------- and the next comes up
const MOVE = 46, SWELL = 52, FLICK = 46;
function change(e, F, tm) {
  const to = e.form + 1, next = FORMS[to], old = FORMS[e.form], quick = shown(F) > to, sw = quick ? 26 : SWELL, fl = quick ? 28 : FLICK;
  if (tm === 1) { clear(e, F); e.untargetable = e.harmless = true; e.glass = []; F.sfx('blackGlass'); F.need(next.atlas); e.away = to >= 2 && !e.man && abs(e.x - e.m) > 24 ? MOVE : 0; e.x0 = e.man ? e.man.x : e.x; e.y0 = e.man ? e.top : e.y; e.pyre = 0; e.S = 0; }
  if (to >= 1) shove(e, F, WIDE[to]);
  if (e.away && tm <= e.away) {   // to the middle of the hall first, in a column of night
    if (tm === 1) { night(e, e.x, e.y, 6); F.sfx('cast'); } if (tm === 18) { e.hide = true; bats(e, F, e.x, e.y - 90, e.m, e.fl - 110, 12); } if (tm === 22) night(e, e.m, e.fl, 10); if (tm === 42) { e.x = e.x0 = e.m; e.y = e.y0 = e.fl; e.hide = false; F.shake(5); F.sfx('thud'); } if (tm < e.away) return;
  }
  if (e.S === sw - 1 && !clip(e, F, Object.keys(KEY)[to], next.atlas)) { F.need(next.atlas); e.S--; }   // its picture is still on the way: he goes on swelling
  const S = ++e.S; e.m0 = to >= 2 ? e.m : e.x0; e.quake = S < sw + fl; if (old) old.swell(e, S); else if (e.man && S === 1) { e.man.c = 'shut'; e.man.t = 0; e.man.look = false; }
  if (S % 14 === 1 && S < sw + fl) { F.shake(3 + to + S * 0.05); F.sfx(S > sw ? 'groan' : 'step'); }
  if (S < sw + fl && S % 2 === 0) { const a = F.rnd(0, 6.28), r = F.rnd(70, 150 + to * 40), x0 = e.m0 + Math.cos(a) * r, y0 = e.y0 - 60 + Math.sin(a) * r * 0.7; fx(e, 'mote', x0, y0, { x0, y0, to: [e.m0, e.y0 - 60 - to * 14], arc: 0, life: 26 }); }
  if (S === sw) { e.pyre = 1; F.sfx('fire'); F.sfx('gluttonIn'); F.shake(8); } if (e.pyre) e.pyre++;
  if (S === sw + (fl >> 1) && to === 1) { e.throne = 2; for (let i = 0; i < 12; i++) fx(e, 'tb', e.m + F.rnd(-50, 50), e.top - F.rnd(20, 160), { n: i, vx: F.rnd(-5, 5), vy: F.rnd(-7, -2), g: 0.26, fall: 1 }); F.sfx('slam'); }
  if (S >= sw + fl) become(e, F, to);
}
function become(e, F, to) {
  const next = FORMS[to]; show(F, to); e.form = to; e.ph = to; e.man = null; e.atlas = next.atlas; e.name = next.name; e.pyre = 0; e.quake = false; if (to > 0) e.throne = 2; e.hide = false; e.oy = 0; e.sip = 0; e.hs = null;
  e.x = to >= 2 ? e.m : e.x0; e.y = to >= 2 ? next.base || e.fl : e.y0; e.hpMax = max(20, round(F.st(e).hp * e.shares[to])); e.hp0 = round(e.hpMax * (spent(F, to) ? 0.55 : 1)); e.hp = 1; next.scene(e, F); go(e, 'roar'); e.blaze = 8; F.freeze(5); F.shake(16); F.sfx('slam'); F.sfx(['lord','beastForm','mountForm','fourForm','entirely'][to]); for (const [x] of PYRES[to]) { chips(e, F, e.x + x, e.y - 40, 6, 7); dust(e, e.x + x, to >= 2 ? e.fl : e.y); } for (const x of PYRES[to]) fx(e, 'ruin', e.x + x * 1.1, to >= 2 ? e.fl : e.y, { s: to > 1 ? 2 : 0 });
}
// he shows himself; the bar fills; and it begins
const KEY = { flames: 0, run: 1, body: 2, n0: 3, crown: 4 };
function roar(e, F, tm) {
  const f = FORMS[e.form], n = shown(F) > e.form ? 34 : 56; if (e.form >= 2) shove(e, F, WIDE[e.form] * 0.8); f.scene(e, F);
  if (e.form === 0) e.P = tm < 34 ? ['taunt', 0] : ['idle', (tm >> 3) & 3]; else if (e.form === 1) e.P = ['roar', tm < 10 ? 0 : 1 + ((tm >> 2) & 1)]; else if (e.form === 2) { e.bd = ['gape', tm < 34 ? 2 + ((tm >> 2) & 1) : 0]; e.hd = ['hchoke', 0]; for (const s of [-1, 1]) for (const k of [1, 2, 3]) e.arm[s * k] = ['aout', k - 1]; } else if (e.form === 3) e.hs.forEach((h) => { h.fr = tm > 6 + h.i * 6 && tm < 44 ? 4 : 0; }); else { e.fc = tm < 40 ? (tm & 4 ? 5 : 2) : 0; e.cry = 1; for (const s of [-1, 1]) e.arm[s] = tm < 40 ? ['hold', 0] : ['up', 0]; }
  if (tm % 8 === 1 && tm < 38) F.shake(6 + e.form); e.hp = max(1, round(e.hp0 * min(1, tm / (n - 8))));
  if (tm === n) { e.hp = e.hp0; if (e.form === 4) { e.want = 'c5'; e.wait = 0; } else begin(e, F); }   // (the last of them has something to say first)
}
function begin(e, F) { e.hp = e.hp0; e.untargetable = e.harmless = false; e.jaw = 0; FORMS[e.form].enter(e, F); }
// the body as it changes, by turns: what it was, one white shape, and what it will be, a hole in the light
function drawChange(e, B, F) {
  const to = e.form + 1, old = FORMS[e.form], next = FORMS[to], S = e.S || 0, quick = shown(F) > to, sw = quick ? 26 : SWELL, fl = quick ? 28 : FLICK, late = S - sw; e.shown = false; if (e.hide) return;
  if (late < 0 || late > fl) { if (old) old.draw(e, B, F, S > sw - 14 && (S & 4) ? '#fff0ff' : null); return; }
  const showNew = late > fl - 12 || (late >> 2) % 3 >= (late < fl / 2 ? 2 : 1); if (!showNew) { if (old) old.draw(e, B, F, '#fff0ff'); return; }
  e.shown = true; ghost(e, B, F, next, to);   // (e.shown: the man himself is not drawn as well)
}
// (a body drawn before it is his: on a stand-in, so nothing of the one he still wears is touched)
let G2 = null;
function ghost(e, B, F, next, to) {
  if (!G2 || G2.e !== e || G2.to !== to) { G2 = { e, to, o: Object.assign(Object.create(null), e, { form: to, fx: [], glass: [], nights: [], x: to >= 2 ? e.m : e.x0, y: to >= 2 ? next.base || e.fl : e.y0, atlas: next.atlas, hs: null, hide: false, oy: 0, arm: {}, jaw: 0, man: null, look: null }) }; next.scene(G2.o, F); if (next === lord) G2.o.P = ['swell', 1]; else if (next === beast) G2.o.P = ['swell', 1]; }
  G2.o.t = e.t; const C2 = brush(B.ctx, G2.o, F, B.ox, B.oy); next.draw(G2.o, C2, F, NIGHT);
}

// ---------------------------------------------------------------- his end, when time runs again: all of it comes down behind the one small man
export function collapse(e, F) { go(e, 'collapse'); e.untargetable = e.harmless = true; if (!e.man) e.man = { c: 'last', t: 0, x: e.m + 60, y: e.top, flip: false }; e.noMan = e.noBar = true; F.sfx('groan'); }
// the end of all of him: the small faces go out one after another and the lights in his windows with them; the towers of the
// crown go over, outward, one at a time; the arms come down, the horns; what is left of the crown (it was always too large for
// him) drops over his eyes and sits there crooked; and he comes down like a street of houses, from the ends to the middle
const TIP = 40, HAT = 112, SINK = 152, OUT = 226, TOWERS = [[98, 8], [-98, 172], [75, 40], [-75, 140], [37, 68], [-37, 112]];
function falling(e, F, tm) {
  const m = e.m, all5 = FORMS[4]; if (!e.gone) all5.felled(e, 60 + tm); e.noMan = true; e.quake = !e.gone; shove(e, F, 120);
  const D = e.down || (e.down = { mini: 0, l: 0, r: 0, horns: 0, crown: 0, hat: 0, dark: 0, slabs: null }), drop = (k, t0, g = 0.16) => { if (tm >= t0) D[k] = max(D[k], 0.5 * g * (tm - t0) ** 2); };
  if (!e.gone && tm > 4 && tm % 6 === 0 && D.mini < FACES.length) { const [x, y] = FACES[D.mini++]; if (D.mini % 3 === 1) fx(e, 'burst', m + x, e.top + y, { life: 16 }); else for (let i = 0; i < 2 + D.mini % 3; i++) fx(e, D.mini % 3 ? 'vpuff' : 'puff', m + x + F.rnd(-12, 12), e.top + y - F.rnd(0, 14), { vy: F.rnd(-1.6, -0.4), life: 18 + i * 6 }); chips(e, F, m + x, e.top + y, 6, 5, D.mini & 1 ? 'lump' : 'chip'); F.sfx(D.mini & 1 ? 'candle' : 'thud'); F.shake(4); }
  if (tm > 26) D.dark = tm > 44 || (tm & 5) === 1 ? 1 : 0;
  // the towers go: each leans, goes over, falls, comes down on the floor of the hall, is thrown up off it once, and lies
  if (tm === TIP - 1) { D.hat = 1; e.tops = TOWERS.map(([x, d], i) => ({ x: m + x, y: e.top - 208 + Math.sin(d * Math.PI / 180) * 9, s: sign(x), t0: TIP + i * 10, f: 0, up: 1, vx: 0, vy: 0 })); }
  for (const q of e.tops || []) { const k = tm - q.t0; if (k < 0) continue; if (k === 0) { F.sfx('groan'); chips(e, F, q.x, q.y, 4, 4, 'lump'); } q.f = q.hit ? 4 : min(3, floor(k / 9)); if (k === 12) { q.up = 0; q.vx = q.s * (1.6 + (q.t0 % 3) * 0.7); q.vy = -0.6; } if (q.up || q.lie) continue; q.vy += 0.3; q.x += q.vx; q.y += q.vy; const fl = e.fl - 8; if (q.y > fl && q.vy > 0) { q.y = fl; F.sfx(q.hit ? 'thud' : 'slam'); F.shake(q.hit ? 4 : 9); dust(e, q.x + q.s * 40, e.fl); dust(e, q.x, e.fl); chips(e, F, q.x + q.s * 30, e.fl - 6, q.hit ? 3 : 8, 5, 'lump'); if (q.hit) { q.lie = 1; q.f = 4; } else { q.hit = 1; q.vy *= -0.34; q.vx *= 0.5; } } }
  drop('l', 34); drop('horns', 74, 0.2); drop('r', 62); for (const [t0, a] of [[34, -1], [62, 1]]) { const q = tm - t0; if (q === 2) { F.sfx('groan'); F.shake(6); } if (q > 14 && q < 58 && q % 4 === 0) { const x = m + a * F.rnd(140, 350); chips(e, F, x, e.fl - 6, 5, 6, 'lump'); dust(e, x, e.fl); dust(e, x + 20, e.fl - 6); if (q % 16 === 0) fx(e, 'puff', x, e.fl - 12, { vy: -0.9, life: 34 }); } if (q === 34) { F.sfx('slam'); F.shake(14); } }
  if (tm >= HAT && tm < SINK) { const q = tm - HAT; D.crown = q < 22 ? min(80, 0.5 * 0.34 * q * q) : q < 27 ? 76 : 80; if (q >= 22) { D.hat = 2; e.fc = 10; } if (q === 22) { F.sfx('clang'); F.sfx('slam'); F.shake(18); F.freeze(5); for (let i = -3; i <= 3; i++) chips(e, F, m + i * 26, e.top - 110, 4, 7, i & 1 ? 'lump' : 'chip'); } }
  if (tm >= SINK) { if (tm === SINK) { F.sfx('groan'); F.sfx('slam'); } e.fc = 10; D.crown = 80; D.hat = 2; D.slabs = Array.from({ length: 9 }, (_, k) => { const o = 4 - abs(k - 4), q = max(0, tm - SINK - o * 7), s = sign(k - 4); return [s * min(30, q * 0.55), 0.5 * 0.3 * q * q - (q > 0 && q < 6 ? 2 : 0)]; }); for (let k = 0; k < 9; k++) { const q = tm - SINK - (4 - abs(k - 4)) * 7; if (q === 1) { F.sfx('groan'); chips(e, F, m + (k - 4) * 100, e.top - 120, 5, 5, 'lump'); } if (q > 14 && q < 44 && q % 5 === 0) { const x = m + (k - 4) * 100 + F.rnd(-40, 40); fx(e, 'puff', x, e.fl - F.rnd(6, 40), { vx: sign(k - 4) * F.rnd(0.4, 1.6), vy: F.rnd(-2.2, -0.8), life: 36 }); } } if (!e.gone && tm % 3 === 0) { for (let i = 0; i < 3; i++) { const x = m + F.rnd(-300, 300); if (i === 0 && tm % 6 === 0) fx(e, 'puff', x, e.fl - F.rnd(4, 30), { vx: F.rnd(-1, 1), vy: F.rnd(-2, -0.8), life: 34 }); fx(e, 'dust', x, e.fl - F.rnd(0, 26), { vx: F.rnd(-2, 2), vy: -0.5, life: 26 }); chips(e, F, x, e.fl - 6, 2, 8, 'lump'); } dust(e, m + F.rnd(-220, 220), e.fl); F.shake(8 + (tm - SINK) * 0.2); if (tm % 9 === 0) F.sfx('thud'); } }
  if (tm === OUT) { e.blaze = 8; F.freeze(6); F.shake(18); F.sfx('slam'); F.sfx('clang'); e.gone = true; e.down = null; e.quake = false; if (e.step !== undefined) { chips(e, F, e.step, e.fl - 16, 10, 5, 'lump'); e.step = undefined; } if (e.tops) e.tops = e.tops.filter((q) => q.hit && abs(q.x - m) > 130); for (let i = -4; i <= 4; i++) { if (abs(i) > 1) fx(e, 'ruin', m + i * 74, e.fl, { s: 2 - (abs(i) % 3), life: 1e9 }); chips(e, F, m + i * 74, e.top - 60, 6, 8, 'lump'); chips(e, F, m + i * 60, e.top - 160, 6, 8); dust(e, m + i * 74, e.fl); } }
  if (tm === OUT + 34 && e.man) { e.man.c = 'dust'; e.man.t = 0; e.x = e.man.x; e.box = [e.x - 11, e.top - 62, 22, 62]; F.sfx('cast'); }   // the small man burns first; his soul is let out of him as he goes; and then the hall is told
  if (tm === OUT + 72) e.endNow = true;
}
void sign;
