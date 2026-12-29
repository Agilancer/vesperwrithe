// A lord of the Black Procession: The Bell Diver (aqueduct_2w, the salvage men's landing). Art: tools/art/bosses/procession_38.mjs -> atlases boss_procession_38 (the man, and what comes loose)
// and boss_procession_38_two (who has been looking out of him).
// A boss module: see the contract at the top of src/bosses/index.js. He is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in his place).
//
// When the river took the lower town it took seven bells. He went down for them one at a time, with a bell over his own head for the air that was in it, and three men at the windlass. He had six up.
// For the seventh the rope was too short, by a fathom, and he untied it. Something down there had been ringing that bell for years, for company, and nobody had ever come. The three men hauled up
// what had hold of the rope. It is wearing him because he was civil to it, and it goes on with the work, as he showed it. It thinks that everything ought to have a bell on.
// His canvas and his copper turn a blade (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing he has done, and whenever something has gone wrong for him.
//   The anchor     up behind him, and over. Step back. It goes a hand's breadth into the floor, and he has to have it out
//   The bell       off his back, and down over whoever is there, as one puts out a candle; and then he rings it. Step back: he has caught something, he is nearly sure. He knocks. He listens. He looks
//   The rope's end he pays out rope, puts his head down, and comes, bell first. The rope is too short. Be past the chalk line where it ends, or over him. It has him off his feet
//   Little bells   he rings, and they come: two crabs that have been given bells to wear, one from either end. They run, and stop to look where they have got to, and run. Jump; or kick them: they give a man a spring
//   Blown up       (his guard) he lets the air in and not out, till he is off the floor. No blade does anything to a balloon. A heavy blow does, or a kick from the air: he goes all round the room by himself, and
//                  comes down flat. Left alone he lets it out over Straker's head
// At half his life the window goes, and it is out, by the sleeves and the collar and one leg, with the bell on for a hat.
//   The lash       one arm along the floor: jump. The anchor round at the height of his head: duck. One of each, as it pleases
//   The clapper    it takes its hat off, and it has two bells, and somebody to put between them. Duck. It has rung itself
//   The drains     an arm down one drain, and up another. It is a long arm, and the water comes up first. Be off the grating. The last time, it cannot get it back
//   Little bells, as before
//   Three bells    (its guard) ink; and when it has cleared there is nobody in the suit, and three bells on the floor, and one of them moves of itself. They change places. Strike the right one. In a wrong one there is a crab.
//                  Left alone, it comes out of it by itself, all ways at once
// Dying it gets out of the suit, and looks at it, and nobody is in it. It lets the bell down over itself. After a while an arm comes out, and takes hold of his sleeve. It is there afterwards.
import { lean, own, his, struck, blow } from './openings.js';
const { abs, sign, min, max, round, floor, sin, cos, hypot, PI } = Math;

const ONE = 'boss_procession_38', TWO = 'boss_procession_38_two', FIELD = { room: 'aqueduct_2w', x: 19, y: 23, x0: 4, x1: 37 };
// the hall as it is painted (tools/art/castle/aqueduct.mjs, aqueduct_2w): its ends, the pulley over the middle of it, how far his rope lets him go (the chalk lines), and the drains
export const WALL = [40, 612], SHEAVE = [312, 292], CHALK = [122, 502], DRAINS = [88, 200, 312, 424, 536];
const LO = 132, HI = 492, LO2 = 96, HI2 = 540, HALF = 0.55, V = [42 / 48, 42 / 40], RUN = 5.6, SLOT = 114;
// how long each tell is held (ticks), and what each blow is of his attack
const LIFT = 42;   // (his pictures going round the room are painted this far off the floor, for the ones where he is upside down)
const TELL = { anchor: 26, bell: 24, ram: 32, flop: 30, low: 26, high: 26, next: 20, clap: 30, drain: 34, boo: 50, burst: 62, crab: 34 };
const DMG = { anchor: 1.08, ram: 1.08, crab: 0.62, flop: 1.05, burst: 0.98, low: 0.98, high: 1.02, clap: 1.08, drain: 0.98, boo: 1.05 };
const OPEN = { tug: 90, sat: 108, flat: 112, rung: 88, stuck: 104, bare: 124 };
const GOT = 0.55;   // a blow that found him costs the lord little: it is the man who was not there who gets the whole of the opening
const STONE = ['#5d556c', '#8a8194', '#b9b0b4'], WET = ['#228480', '#56c8ac', '#b6f8e0'], CLOTH = ['#5a4028', '#8a6a34', '#c0a05a'];
const ATK = new Set(['listen', 'wake', 'anchorWind', 'anchorHold', 'anchor', 'free', 'bellWind', 'bellHold', 'bell', 'toll', 'ramWind', 'ramHold', 'ram', 'jerk', 'ring', 'puffUp', 'float', 'flopWind', 'flop', 'whizz', 'splat', 'rise', 'out',
  'lowWind', 'lowHold', 'low', 'highWind', 'highHold', 'high', 'clapWind', 'clapHold', 'clap', 'seek', 'drainWind', 'drain', 'drainOut', 'ink', 'cups', 'booWind', 'boo', 'crawl', 'dress']);
const BOTH = /^(idle|walk|turn|ring)$/, IN_TWO = /2$|^(out|low|lowWind|lowHold|high|highWind|highHold|clap|clapWind|clapHold|rung|hatOn|drain|drainWind|stuck|drainOut|bare|crawl|boo|ink|heap|dress|death)$/;

const boss = {
  area: 'procession_38', id: 'procession_38', name: 'The Bell Diver', pages: [TWO], field: FIELD, remains: true, tall: 152,
  hp: 710, atk: 10, def: 2, xp: 120, gold: [40, 70], w: 40, h: 110, touch: 0, armour: true, weak: ['crush'], resist: [], gentle: true, bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'listen', tick: 0, cd: 60, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, face: -1, air: 0, has: 0, bits: [], crabs: [], arms: [], rings: [], cups: null, sunk: [], suit: 0, inkT: -1, slab: null, rope: 1, sinceGuard: 0, n: 0 });
    F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.rope = 0; e.harmless = true; e.untargetable = true; e.asleep = false; e.atlas = TWO; e.anim = 'death'; e.at = 9999; e.face = 1; } else play(e, F, 'listen');
    setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false;
    loose(e, F); setBox(e, F); e.sinceGuard++; if (e.has && (!/^(bell|toll)$/.test(e.state) || p.dead)) letGo(e, F);
    if (e.thrown > 0) e.thrown--; if (e.thrown > 0 || p.state === 'hurt') { const x = max(WALL[0] - 14, min(WALL[1] - 8, p.x)); if (x !== p.x) { p.x = x; p.vx = 0; } }   // shaken out of a bell or knocked over, he is not thrown out of the room
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && (e.state === 'wait' || e.state === 'recover') && F.need(TWO)) { go(e, F, 'out'); F.sfx('creak'); }
    switch (e.state) {
      // ---- he is asking a bell whether there is anybody in it
      case 'listen': if (at('knock') || at('knock2')) F.sfx('knock'); if (ad < 226 || e.tick > 420 || e.hp < e.hpMax) { go(e, F, 'wake'); F.sfx('drain'); } break;
      case 'wake': if (at('looks')) F.sfx('creak'); if (at('eye')) { F.sfx('bubble'); if (dx * e.face < 0) e.face = -e.face; } if (at('takes')) F.sfx('clank'); if (at('up')) F.sfx('ting'); if (at('on')) F.sfx('knock'); if (at('war')) { toll(e, F, e.x, e.fl - 120, 1); F.sfx('step'); F.shake(5); for (const x of [-24, 24]) F.spawnFx('dust', e.x + x, e.fl - 2); } if (F.done(e)) wait(e, F, 14); break;
      case 'wait': {
        if (dx * e.face < -22) { go(e, F, 'turn'); break; } const two = e.ph === 2, lo = two ? LO2 : LO, hi = two ? HI2 : HI, seen = F.seen(e, 60), pin = p.x < WALL[0] + 80 || p.x > WALL[1] - 80, want = e.x < lo || e.x > hi ? e.face : !seen || ad > 150 ? 1 : ad < (pin ? 128 : 70) ? -1 : 0,   // (with a man against the wall he gives ground)
          d = e.face * want * V[two ? 1 : 0];
        if (want && (e.x + d > lo || d > 0) && (e.x + d < hi || d < 0)) { e.x += d; if (!/^walk/.test(e.anim)) play(e, F, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) { F.sfx(two && fr > 4 ? 'squelch' : 'step'); if (!two) F.shake(1); } } else if (!/^idle/.test(e.anim)) play(e, F, 'idle');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, max(e.cd, 4)); } break;

      // ================================================================ the anchor
      case 'anchorWind': if (e.tick === 1) F.sfx('clank'); if (F.done(e)) hold(e, F, 'anchor', 'anFoot', 'heavy'); break;
      case 'anchorHold': if (e.hold > 8 && ad > 96) slide(e, e.face * 1.2); if (--e.hold <= 0) { go(e, F, 'anchor'); F.sfx('swingHeavy'); } break;
      case 'anchor': {
        const k = K(e, F, 'hit'); if (fr < k) slide(e, e.face * 4); if (fr === k) hitWith(e, F, [34, -92, 84, 92], 'anchor');
        if (at('hit')) { F.sfx('slam'); F.sfx('clang'); F.shake(9); F.freeze(4); const x = e.x + e.face * 98; e.slab = { x, f: e.face, t: 0 }; for (const d of [-16, 0, 16]) F.spawnFx('dust', x + d, e.fl - 2); F.spawnFx('spark', x, e.fl - 6); F.debris(x, e.fl - 6, 9, STONE); } if (F.done(e)) { const got = e.hitOnce; go(e, F, 'tug'); e.hold = OPEN.tug * (got ? GOT : 1); } break;
      }
      case 'tug': if (at('pull')) { F.sfx('creak'); F.debris(e.x + e.face * 98, e.fl - 6, 2, STONE); } if (at('look')) F.sfx('bubble'); if (--e.hold <= 0) { go(e, F, 'free'); } break;
      case 'free': if (at('out')) { F.sfx('smash'); F.shake(3); F.debris(e.x + e.face * 96, e.fl - 6, 8, STONE); } if (fr === K(e, F, 'out')) slide(e, -e.face * 2.4); if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the bell, over his head
      case 'bellWind': if (at('take')) F.sfx('ting'); if (F.done(e)) { hold(e, F, 'bell', 'bell'); e.mark = F.rune(e.x + e.face * 70, e.fl, TELL.bell, { w: 60 }); } break;
      case 'bellHold': if (e.hold > 7 && ad > 76) slide(e, e.face * 1.7); if (e.mark) e.mark.x = e.x + e.face * 70; if (--e.hold <= 0) { go(e, F, 'bell'); F.sfx('swingHeavy'); } break;
      case 'bell': {
        const k = K(e, F, 'down'); if (fr < k) slide(e, e.face * 2);
        if (fr === k && !e.hitOnce && !p.dead) { const inv = p.inv > 0; if (F.strike(e, [40, -62, 60, 62], 1)) { e.hitOnce = true; if (!inv && !p.dead) { e.has = 1; p.inv = 0; } } }
        if (at('down')) { F.sfx('clang'); F.shake(5); F.freeze(2); for (const d of [44, 96]) F.spawnFx('dust', e.x + e.face * d, e.fl - 2); } if (e.has) under(e, F); if (F.done(e)) { const h = e.has; go(e, F, h ? 'toll' : 'knock'); e.has = h; } break;
      }
      // somebody in it
      case 'toll':
        if (p.dead) { if (F.done(e)) rest(e, F, 20); break; } if (fr < K(e, F, 'let') && e.has) { under(e, F); if (at('dong') || at('dong2')) { toll(e, F, e.x + e.face * 72, e.fl - 28, 1); F.shake(6); F.freeze(3); p.inv = 0; blow(e, F, 0.05, e.x); if (!p.dead) under(e, F); } }
        if (at('let') && e.has) { letGo(e, F); F.sfx('swingHeavy'); p.x = clampW(e.x + e.face * 92); p.y = e.fl - 40; p.inv = 0; blow(e, F, 0.055, e.x); if (!p.dead) { p.state = 'hurt'; p.hurtT = 28; const far = (e.face > 0 ? WALL[1] - p.x : p.x - WALL[0]) - 30; p.vx = e.face * max(0.4, min(5.4, far / 34)); p.vy = far < 90 ? -5.6 : -4.6; p.onGround = false; p.inv = 90; e.thrown = 48; } } if (at('on')) F.sfx('knock'); if (F.done(e)) rest(e, F, 26); break;
      // nobody in it. He cannot think why
      case 'knock': if (at('knock') || at('knock2')) F.sfx('knock'); if (at('ear')) F.sfx('creak'); if (at('peep')) F.sfx('bubble'); if (at('scratch')) F.sfx('rattle'); if (at('on')) { F.sfx('knock'); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the rope's end
      case 'ramWind': if (at('haul') || at('haul2')) { F.sfx('chainrun'); F.shake(1); } if (F.done(e)) { hold(e, F, 'ram', 'crown', 'heavy'); } break;
      case 'ramHold': if (at('paw')) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * 20, e.fl - 2); } if (--e.hold <= 0) { go(e, F, 'ram'); F.sfx('dash'); } break;
      case 'ram': {
        const stop = e.face > 0 ? CHALK[1] - 74 : CHALK[0] + 74, left = (stop - e.x) * e.face, v = min(RUN, 2.4 + e.tick * 0.4); e.x += e.face * min(v, max(0, left)); if (first && (fr === 1 || fr === 4)) { F.sfx('step'); F.shake(2); F.spawnFx('dust', e.x - e.face * 14, e.fl - 2); }
        hitWith(e, F, [0, -78, 76, 74], 'ram'); if (left <= v) { e.x = stop; go(e, F, 'jerk'); F.sfx('clang'); F.shake(7); F.freeze(7); F.debris(SHEAVE[0], e.fl - SHEAVE[1] + 10, 5, CLOTH); } break;
      }
      case 'jerk': if (fr >= 1 && fr <= 2) slide(e, -e.face * 3.4, 1); if (at('up')) F.sfx('swing'); if (at('land')) { toll(e, F, e.x, e.fl - 70, 1); F.sfx('slam'); F.shake(8); F.freeze(3); for (const x of [-46, -16, 16, 46]) F.spawnFx('dust', e.x + x, e.fl - 2); } if (F.done(e)) { go(e, F, 'sat'); e.hold = OPEN.sat; } break;
      case 'sat': if (e.tick % 64 === 8) F.sfx('ting'); if (--e.hold <= 0) go(e, F, 'getup'); break;
      case 'getup': if (at('half')) F.sfx('clank'); if (F.done(e)) after(e, F, 1); break;

      // ================================================================ little bells
      case 'ring': for (const n of ['ting', 'ting2', 'ting3']) if (at(n)) { F.sfx('ting'); if (n === 'ting') call(e, F); } if (F.done(e)) rest(e, F, 8); break;

      // ================================================================ blown up
      case 'puffUp': e.openT = 0; if (at('wheel')) F.sfx('creak'); for (const n of ['p1', 'p2', 'p3']) if (at(n)) { F.sfx('gasp'); F.sfx('hiss'); } if (F.done(e)) { go(e, F, 'float'); e.hold = 210; e.pecks = 0; } break;
      case 'float': {
        const top = 30 + 5 * sin(e.tick * 0.07); e.air += (top - e.air) * 0.06; if (ad > 24) slide(e, sign(dx) * 0.55); if (e.tick % 50 === 20) F.sfx('creak'); if (--e.hold <= 0 || e.pecks >= 5) { go(e, F, 'flopWind', 'float'); e.hold = TELL.flop; F.telegraph(e, 'heavy', TELL.flop, { hold: false, socket: true, tip: [0, -70] }); } break;
      }
      // over his head, and out with the plug
      case 'flopWind': e.air += (76 - e.air) * 0.12; if (e.hold > 10) slide(e, max(-4.6, min(4.6, (clampX(p.x, e) - e.x) * 0.2)), 1); if (e.hold === 14) { F.rune(e.x, e.fl, 26, { w: 124 }); F.sfx('glint'); } if (--e.hold <= 0) { go(e, F, 'flop'); e.fall = 0; F.sfx('raspberry'); } break;
      case 'flop': if (fr >= 1) { e.fall += 0.9; e.air = max(0, e.air - e.fall); } if (e.air <= 0 && fr >= 1) { e.air = 0; e.fall = 0; go(e, F, 'splat'); e.fell = 1; setBox(e, F); down(e, F); } break;
      case 'whizz': {
        const t = e.tick, u = t / 84, a = t * 0.17; e.x = min(WALL[1] - 60, max(WALL[0] + 60, e.x0 + sin(a) * 150 * (1 - u * 0.6))); e.air = max(38, 62 + 44 * sin(a * 1.7 + 0.4) * (1 - u * 0.4) + 14 * (1 - u)) - LIFT; if (t % 9 === 0) F.sfx(t % 18 ? 'hiss' : 'raspberry'); if (t % 3 === 0) puff(e, e.x, e.fl - e.air - 60, 1); if (t % 30 === 12) F.sfx('ting');
        if (t >= 84) { e.fall = (e.fall || 0) + 1.1; e.air -= e.fall; if (e.air <= -LIFT) { e.air = 0; e.fall = 0; go(e, F, 'splat'); e.fell = 0; down(e, F); } } break;
      }
      case 'splat': if (e.fell && e.tick < 4) hitWith(e, F, [-62, -46, 124, 46], 'flop'); if (F.done(e)) { const w = e.fell, got = e.hitOnce; go(e, F, 'flat'); e.hold = got ? 36 : w ? 62 : OPEN.flat; } break;
      case 'flat': if (at('twitch')) F.sfx('squeal'); if (--e.hold <= 0) go(e, F, 'rise'); break;
      case 'rise': if (at('p1') || at('p2')) F.sfx('gasp'); if (at('half')) F.sfx('clank'); if (F.done(e)) wait(e, F, 20); break;

      // ================================================================ the window goes
      case 'out':
        if (at('crack')) { F.sfx('tick'); F.telegraph(e, 'heavy', TELL.burst, { hold: false, socket: true, tip: [22, -128] }); e.mark = F.rune(e.x, e.fl, TELL.burst, { w: 176 }); } if (at('crack2')) { F.sfx('tick'); F.sfx('bubble'); } if (at('crack3')) { F.sfx('tick'); F.sfx('bubble'); F.shake(3); } if (fr > K(e, F, 'crack2') && fr < K(e, F, 'burst') && e.tick % 3 === 0) squirt(e, 1);
        if (at('burst')) { e.ph = 2; e.rope = 0; if (e.mark) e.mark.t = e.mark.n; e.mark = null; F.sfx('smash'); F.sfx('flood'); F.shake(12); F.freeze(6); squirt(e, 26); shards(e); F.debris(e.x + e.face * 26, e.fl - 124, 12, WET); } { const k = K(e, F, 'burst'); if (fr >= k + 1 && fr <= k + 2) hitWith(e, F, [-84, -150, 168, 150], 'burst'); }
        if (at('free')) F.sfx('howl'); if (at('hat')) { toll(e, F, e.x, e.fl - 130, 1); F.shake(3); } if (F.done(e)) { e.took = 0; wait(e, F, 12); } break;

      // ================================================================ the lash
      case 'lowWind': case 'highWind': if (e.tick === 1) F.sfx(e.state === 'lowWind' ? 'squelch' : 'clank'); if (F.done(e)) { const m = e.state.slice(0, -4); go(e, F, m + 'Hold'); e.hold = e.n ? TELL.next : TELL[m]; star(e, F, 'glint', e.hold, m === 'low' ? 'tip0' : 'anFoot'); } break;
      case 'lowHold': case 'highHold': if (e.hold > 8 && ad > 116) slide(e, e.face * 1.5); if (--e.hold <= 0) { go(e, F, e.state.slice(0, -4)); F.sfx('swingHeavy'); } break;
      case 'low': case 'high': {
        const lo = e.state === 'low', k = K(e, F, 'hit'); if (fr === k) hitWith(e, F, lo ? [30, -20, 130, 20] : [30, -86, 146, 44], e.state); if (at('hit')) { F.sfx(lo ? 'slam' : 'swing'); F.shake(lo ? 4 : 2); if (lo) for (const d of [70, 110, 150]) F.spawnFx('dust', e.x + e.face * d, e.fl - 2); }
        if (!e.n && fr > k + 1) { e.n = 1; go(e, F, (lo ? 'high' : 'low') + 'Wind'); break; } if (F.done(e)) rest(e, F, 36); break;
      }

      // ================================================================ the clapper
      case 'clapWind': if (at('take')) F.sfx('ting'); if (at('off')) F.sfx('squelch'); if (F.done(e)) hold(e, F, 'clap', 'bellC', 'heavy'); break;
      case 'clapHold': { const d = dx * e.face - 76; if (e.hold > 8 && abs(d) > 6) slide(e, e.face * max(-1.7, min(1.7, d))); if (--e.hold <= 0) { go(e, F, 'clap'); F.sfx('swingHeavy'); } break; }
      case 'clap': if (fr === K(e, F, 'clash')) hitWith(e, F, [34, -100, 84, 58], 'clap'); if (at('clash')) { toll(e, F, e.x + e.face * 75, e.fl - 70, 2); F.shake(10); F.freeze(6); F.spawnFx('spark', e.x + e.face * 75, e.fl - 70); } if (F.done(e)) { const got = e.hitOnce; go(e, F, 'rung'); e.hold = OPEN.rung * (got ? GOT : 1); } break;
      case 'rung': if (e.tick % 32 === 6) F.sfx('ting'); if (e.tick % 64 === 30) F.sfx('groan'); if (--e.hold <= 0) go(e, F, 'hatOn'); break;
      case 'hatOn': if (at('on')) { F.sfx('clank'); F.shake(1); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the drains
      case 'seek': {
        const g = DRAINS[e.drain], to = g - e.face * 56, d = to - e.x; if (abs(d) < 3 || e.tick > 150) { e.x = to; go(e, F, 'drainWind'); F.sfx('squelch'); break; } e.x += sign(d) * min(2, abs(d)); if (!/^walk/.test(e.anim)) play(e, F, 'walk'); if (d * e.face < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) F.sfx('step'); break;
      }
      case 'drainWind': if (at('in')) { F.sfx('flood'); F.shake(3); F.debris(DRAINS[e.drain], e.fl - 4, 6, WET); squirtAt(e, DRAINS[e.drain], 6); } if (F.done(e)) { go(e, F, 'drain'); e.shots = 0; e.hold = 10; } break;
      case 'drain': if (e.tick % 18 === 9) F.sfx('squelch'); if (--e.hold <= 0) { if (e.shots >= 4) { go(e, F, 'stuck'); e.hold = OPEN.stuck; F.sfx('groan'); break; } reach(e, F); e.shots++; e.hold = e.shots >= 4 ? TELL.drain + 34 : 46; } break;
      case 'stuck': if (at('pull')) { F.sfx('creak'); squirtAt(e, e.x + e.face * 56, 2); } if (at('look')) F.sfx('bubble'); if (--e.hold <= 0) go(e, F, 'drainOut'); break;
      case 'drainOut': if (at('out')) { F.sfx('squelch'); F.sfx('smash'); F.shake(3); squirtAt(e, e.x + e.face * 40, 9); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ three bells
      case 'ink': e.openT = 0; if (at('breath')) F.sfx('gasp'); if (at('ink')) { e.inkT = 0; e.inkX = e.x; F.sfx('raspberry'); F.sfx('flood'); F.shake(4); } if (at('gone')) deal(e, F); if (at('heap')) { F.sfx('thud'); F.spawnFx('dust', e.x, e.fl - 2); } if (F.done(e)) { go(e, F, 'cups', 'heap'); e.suit = 1; } break;
      case 'cups': cups(e, F); break;
      case 'booWind': if (e.tick % 6 === 0) { const c = e.cups && e.cups.L[e.cups.in]; if (c) c.rock = 6; F.sfx('ting'); } if (e.tick >= TELL.boo) { const c = e.cups.L[e.cups.in]; e.x = c.x; toss(e, F, c); e.cups = null; go(e, F, 'boo'); F.sfx('howl'); } break;
      case 'boo': if (fr === K(e, F, 'hit')) hitWith(e, F, [-88, -74, 176, 74], 'boo'); if (at('hit')) { F.sfx('swingHeavy'); F.shake(6); } if (at('land')) { F.sfx('squelch'); F.spawnFx('dust', e.x, e.fl - 2); } if (F.done(e)) { go(e, F, 'bare'); e.hold = 44; } break;
      case 'bare': if (e.tick % 32 === 6) F.sfx('ting'); if (--e.hold <= 0) go(e, F, 'crawl'); break;
      case 'crawl': { const d = e.suitX - e.x; if (abs(d) < 4) { e.x = e.suitX; e.suit = 0; go(e, F, 'dress'); F.sfx('squelch'); break; } e.x += sign(d) * min(3.6, abs(d)); e.face = sign(d); if (first && fr % 2) F.sfx('squelch'); break; }
      case 'dress': if (at('pop')) { F.sfx('raspberry'); F.shake(2); } if (at('on')) { F.sfx('clank'); F.shake(2); } if (F.done(e)) { e.sinceGuard = 0; e.took = 0; wait(e, F, 18); } break;

      case 'recover': if (--e.hold <= 0) after(e, F); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && p && /^(float|flopWind)$/.test(e.state)) {
      if (a.cls === 'heavy' || F.G.byHeel) { go(e, F, 'whizz'); e.x0 = e.x; e.fall = 0; F.sfx('smash'); F.sfx('raspberry'); F.shake(6); F.freeze(6); F.debris(e.x + sign(p.x - e.x) * 24, e.fl - e.air - 66, 6, CLOTH); }
      else { e.pecks = (e.pecks || 0) + 1; F.sfx('thud'); F.sfx('creak'); if (!p.dead && p.onGround) { p.vx = sign(p.x - e.x || 1) * 3.4; e.thrown = max(e.thrown || 0, 20); } }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the window goes before he can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.t - (e.shed || 0) > 8) { e.shed = e.t; F.sfx('ting'); if (e.ph === 1) puff(e, e.x + sign(p.x - e.x) * 16, e.box[1] + e.box[3] * 0.5, 1); else squirtAt(e, e.x + sign(p.x - e.x) * 14, 2, e.box[3] * 0.5); } }
  },
  // the Heel: a crab gives a man a spring
  heelBox(e, F, x0, x1, y0, y1) { for (const c of e.crabs) if (c.st !== 'over' && c.t > 0 && x1 > c.x - 15 && x0 < c.x + 15 && y1 > e.fl - 26 && y0 < e.fl) { e.heelC = c; return true; } return false; },
  heeled(e, F) { if (e.heelC) tip(e.heelC, F); e.heelC = null; },

  draw(ctx, e, sx, sy, F) {
    const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }, rim = !!e.outline, A = F.an(e); if (!A) return;
    if (!rim) behind(Q); if (!/^(cups|booWind)$/.test(e.state)) body(ctx, e, sx, sy - round(e.air || 0), F, A); if (!rim) before(Q);
  },
  // what comes down over him, and what comes up by him, is in front of him
  front(ctx, e, sx, sy, F) { if (e.dying) return; const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }; if (e.has && F.an(e)) body(ctx, e, sx, sy, F, F.an(e)); for (const a of e.arms) if (a.t >= TELL.drain) arm(Q, a); if (e.inkT >= 0) cloud(Q); },

  die(e, F) {
    letGo(e, F); F.lordFalls(e); e.next = null; e.hitOnce = true; e.crabs = []; e.arms = []; e.cups = null; e.sunk = []; e.bits = e.bits.filter((o) => o.k !== 'cup'); if (e.suit) e.x = e.suitX; e.suit = 0; e.air = 0; e.rope = 0; e.state = 'dying'; e.dt = 0; e.vx = 0; e.lf = -1; e.newly = true; e.harmless = true; e.ph = 2; play(e, F, 'death', 1); F.shake(9); F.sfx('groan'); toll(e, F, e.x, e.fl - 110, 1);
    e.toX = max(LO, min(HI, e.x)); const dx = F.p.x - e.x; if (abs(dx) > 20) e.face = sign(dx); return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; e.x += max(-5, min(5, (e.toX - e.x) * 0.2)); const fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false; loose(e, F);
    if (at('droop')) F.sfx('sigh'); if (at('slip')) { F.sfx('squelch'); F.sfx('thud'); } if (at('out')) F.sfx('bubble'); if (at('reach')) F.sfx('ting'); if (at('down')) { F.sfx('clank'); F.shake(3); for (const x of [-30, 30]) F.spawnFx('dust', e.x + e.face * 62 + x, e.fl - 2); } if (at('arm')) F.sfx('squelch'); if (at('holds')) F.sfx('sigh');
    if (fr >= K(e, F, 'holds') && F.done(e)) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; toll(e, F, e.x + e.face * 62, e.fl - 30, 1); }
  },
};

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], w = dx * e.face, run = e.face > 0 ? CHALK[1] - 74 - e.x : e.x - CHALK[0] - 74, add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  add('ring', e.crabs.length ? 0 : ad > 80 ? 2 : 1);
  if (e.ph === 1) { add('anchor', w > 20 && ad < 170 ? 3 : 0.4); add('bell', w > 20 && ad < 170 ? 2.8 : 0.6); add('ram', run > 110 ? 2.8 : 0); add('guard', e.sinceGuard > 900 ? 2 : 0); }
  else { add('lash', ad < 210 ? 3 : 1); add('clap', ad < 190 ? 2.8 : 0.8); add('drains', e.crabs.length ? 0 : 2.4); add('guard', e.sinceGuard > 900 && !e.crabs.length ? 2.4 : 0); }
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; start(e, F, k); return; } }
}
function start(e, F, k) {
  if (k === 'guard') { e.sinceGuard = 0; go(e, F, e.ph === 1 ? 'puffUp' : 'ink'); return; } if (k === 'ring') { go(e, F, 'ring'); return; } if (k === 'lash') { e.n = 0; go(e, F, F.irnd(0, 1) ? 'lowWind' : 'highWind'); return; }
  if (k === 'drains') { let b = 0; DRAINS.forEach((g, i) => { const s = (j) => { const x = DRAINS[j] - e.face * 56; return abs(x - e.x) + (x < LO2 || x > HI2 ? 900 : 0); }; if (s(i) < s(b)) b = i; void g; }); e.drain = b; go(e, F, 'seek', 'walk'); return; } go(e, F, k + 'Wind');
}
function hold(e, F, m, at, how = 'glint') { go(e, F, m + 'Hold'); e.hold = TELL[m]; star(e, F, how, TELL[m], at); }
function star(e, F, how, n, k) { const A = F.an(e), q = A && A[k] && A[k][0]; F.telegraph(e, how, n, { hold: false, socket: true, tip: q ? [q[0], q[1], 0, 0] : undefined }); }
function go(e, F, s, clip = s) { e.state = s; e.tick = 0; e.hitOnce = false; play(e, F, clip, 1); if (e.box) setBox(e, F); }
function play(e, F, n, again) { const k = e.ph === 2 && BOTH.test(n) ? n + '2' : n; e.atlas = IN_TWO.test(k) ? TWO : ONE; if (again || e.anim !== k) { F.anim(e, k, true); e.lf = -1; e.newly = true; } }
function rest(e, F, n) { go(e, F, 'recover', 'idle'); e.hold = n; }
function wait(e, F, n) { go(e, F, 'wait', 'idle'); e.cd = n; }
// cut deep, he thinks of his guard
function after(e, F, quick) { const deep = e.took > e.hpMax * 0.075; e.took = 0; if (deep && e.sinceGuard > 520 && (e.ph === 2 || e.hp > e.hpMax * HALF) && !e.crabs.length) { start(e, F, 'guard'); return; } wait(e, F, quick ? F.irnd(8, 20) : F.irnd(16, 32)); }

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]), clampX = (x, e) => (e.ph === 2 ? max(LO2, min(HI2, x)) : max(LO, min(HI, x))), clampW = (x) => max(WALL[0] + 20, min(WALL[1] - 20, x));
function slide(e, d, any) { const x = e.x + d, lo = e.ph === 2 ? LO2 : LO, hi = e.ph === 2 ? HI2 : HI; if (any ? x > 90 && x < 560 : x > lo && x < hi) e.x = x; }
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function setBox(e, F) {
  const b = e.box || (e.box = [0, 0, 0, 0]), s = e.state, y = e.fl - (e.air || 0), put4 = (x0, x1, h) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = y - h; b[3] = h; }; void F;
  if (s === 'cups' || s === 'booWind') { const c = e.cups && e.cups.L[e.cups.in]; b[0] = (c ? c.x : e.x) - 20; b[1] = e.fl - 50; b[2] = 40; b[3] = 50; } else if (/^(bare|crawl|boo)$/.test(s)) put4(-40, 40, 66); else { const A = F.an(e), i = F.frame(e), q = (k) => A && A[k] && A[k][i], c = q('chest'), h = q('crown'), g = q('glass'); if (s === 'whizz' && c && h) { const P = [c, h, [-h[0] * 0.6, -100 - (h[1] + 100) * 0.6]], x = P.map((v) => v[0]), t = P.map((v) => v[1]), w = max(80, max(...x) - min(...x) + 26), m = (max(...x) + min(...x)) / 2 * e.face, n = max(72, max(...t) - min(...t) + 26); b[0] = e.x + m - w / 2; b[2] = w; b[1] = y + (max(...t) + min(...t)) / 2 - n / 2; b[3] = n; return; } const o = /^(clap|rung)/.test(s) && q('head'); if (c && o) { put4(min(c[0] - 34, o[0] - 26), max(c[0] + 24, o[0] + 16), max(-o[1] + 32, h && abs(h[0] - o[0]) < 24 ? -h[1] : 0)); return; } if (!c || !h || !g) { put4(-36, 40, s === 'dress' && !h ? (e.tick > 15 ? 104 : 90) : 128); return; } const fat = /^(float|flopWind)$/.test(s) ? 12 : 0, x0 = min(c[0] - 34, h[0] - 14, g[0] - 40, /^(splat|flat)$/.test(s) ? -66 : 99) - fat, x1 = max(c[0] + 24, h[0] + 12, g[0] + 4) + fat; put4(x0, x1, max(46, -min(h[1] - 1, g[1] - 14, c[1] - 26) + (/^ram/.test(s) && s !== 'ramWind' ? 14 : 0))); }
}
// he is under the bell: nothing of him is to be seen, and nothing else can get at him
function under(e, F) { const p = F.p, gx = e.x + e.face * 70; e.has = 1; p.gone = true; p.x += (gx - p.x) * 0.6; p.y = e.fl; p.vx = p.vy = 0; p.state = 'hurt'; p.hurtT = 20; p.onGround = false; p.atk = null; p.inv = max(p.inv, 6); }
function letGo(e, F) { if (e.has) { e.has = 0; if (F.p) F.p.gone = false; } }
const toll = (e, F, x, y, n) => { F.sfx('bellgold'); if (n > 1) F.sfx('clang'); for (let i = 0; i < n + 1; i++) e.rings.push({ x, y, t: -i * 7 }); };
const puff = (e, x, y, n) => { for (let i = 0; i < n && e.bits.length < 80; i++) e.bits.push({ k: 'bub', i: (e.t + i) % 3, x: x + ((e.t * 7 + i * 13) % 17) - 8, y, vx: ((e.t * 5 + i) % 7 - 3) * 0.16, vy: -0.7, t: 0, life: 34 }); };
const squirt = (e, n) => { for (let i = 0; i < n && e.bits.length < 90; i++) { const a = (e.t * 1.7 + i * 2.4) % 1.6 - 0.9, v = 2.4 + (i * 7 + e.t) % 5 * 0.7; e.bits.push({ k: 'drop', x: e.x + e.face * 30, y: e.fl - 126, vx: e.face * cos(a) * v, vy: sin(a) * v - 1, t: 0, life: 70 }); } };
const squirtAt = (e, x, n, h = 4) => { for (let i = 0; i < n && e.bits.length < 90; i++) { const a = -PI * (0.2 + 0.6 * (((i * 5 + e.t * 3) % 11) / 10)); e.bits.push({ k: 'drop', x: x + ((i * 7 + e.t) % 13) - 6, y: e.fl - h, vx: cos(a) * 1.8, vy: sin(a) * (2.6 + (i % 3)), t: 0, life: 60 }); } };
const shards = (e) => { for (let i = 0; i < 10; i++) { const a = -0.9 + i * 0.17; e.bits.push({ k: 'glass', i: i % 4, x: e.x + e.face * 30, y: e.fl - 126, vx: e.face * cos(a) * (3 + i % 3), vy: sin(a) * 4 - 1, t: 0, life: 160, b: 0 }); } for (let i = 0; i < 3; i++) e.bits.push({ k: 'chime', i, x: e.x - 10 + i * 10, y: e.fl - 60, vx: (i - 1) * 1.6 + 0.4, vy: -4 - i * 0.5, t: 0, life: 240, b: 0 }); };
function down(e, F) { toll(e, F, e.x, e.fl - 24, 1); F.sfx('slam'); F.shake(9); F.freeze(4); for (const x of [-64, -32, 0, 32, 64]) F.spawnFx('dust', e.x + x, e.fl - 2); F.debris(e.x, e.fl - 6, 6, STONE); }
// two of them, one from either end; the second a while after the first
function call(e, F) { const s = F.irnd(0, 1) ? 1 : -1, n = e.ph === 2 ? 3 : 2; for (let i = 0; i < n; i++) { const f = i & 1 ? -s : s, x = f > 0 ? WALL[0] + 14 : WALL[1] - 14; e.crabs.push({ x, f, t: -TELL.crab - i * 62, st: 'run', n: 0, way: 0, look: F.irnd(150, 330), hit: 0 }); } }
function tip(c, F) { if (c.st === 'over') return; c.st = 'over'; c.n = 0; c.vy = -3.6; c.y = 0; F.sfx('ting'); F.sfx('squeal'); F.freeze(2); F.spawnFx('spark', c.x, F.p.y - 6); }
function reach(e, F) {
  const p = F.p; let L = DRAINS.map((x, i) => [i, abs(x - p.x - (p.vx || 0) * 14)]).filter(([i]) => i !== e.drain && !e.arms.some((a) => a.g === i && a.t < TELL.drain + 20)).sort((a, b) => a[1] - b[1]); const put = (i) => { e.arms.push({ g: i, x: DRAINS[i], t: 0, hit: 0, f: F.irnd(0, 1) ? 1 : -1 }); F.rune(DRAINS[i], e.fl, TELL.drain, { w: 44 }); };
  if (L.length) put(L[0][0]); if (e.shots >= 2 && L.length > 1) put(L[1][0]); F.sfx('bubble');
}
// ---- the three bells
function deal(e, F) { e.suitX = e.x; const s0 = F.irnd(0, 1) ? 1 : -1, c = [s0, -s0, 3 * s0, -3 * s0].map((k) => e.x + k * SLOT / 2).find((x) => x >= WALL[0] + SLOT + 34 && x <= WALL[1] - SLOT - 34) ?? 326; e.cups = { L: [0, 1, 2].map((i) => ({ x: e.x, to: c + (i - 1) * SLOT, rock: 0, spent: 0 })), in: F.irnd(0, 2), st: 'out', t: 0, n: 0, sw: null, wrong: 0 }; F.sfx('clank'); }
function cups(e, F) {
  const C = e.cups; if (!C) { go(e, F, 'crawl'); return; } C.t++; for (const c of C.L) if (c.rock > 0) c.rock--;
  if (C.st === 'out') { if (C.t < 20) return; const u = min(1, (C.t - 20) / 18); for (const c of C.L) c.x = e.suitX + (c.to - e.suitX) * (1 - (1 - u) ** 2); if (C.t === 38) F.sfx('clank'); if (C.t >= 46) { C.st = 'show'; C.t = 0; F.sfx('bubble'); } return; }
  if (C.st === 'show') { if (C.t === 24) F.sfx('ting'); if (C.t >= 62) { C.st = 'mix'; C.t = 0; swap(C, F); } return; }
  if (C.st === 'mix') { const s = C.sw, u = min(1, C.t / s.T), k = u * u * (3 - 2 * u), a = C.L[s.a], b = C.L[s.b]; a.x = s.xa + (s.xb - s.xa) * k; b.x = s.xb + (s.xa - s.xb) * k; if (C.t % 7 === 1) F.sfx('grind'); if (u >= 1) { C.n++; if (C.n >= 5) { C.st = 'pick'; C.t = 0; F.sfx('ting'); } else swap(C, F); C.t = 0; } return; }
  // his to strike. It is not good at keeping still
  if (C.t % 96 === 70) { F.sfx('bubble'); C.L[C.in].rock = 10; } for (let i = 0; i < 3; i++) { const c = C.L[i]; if (c.spent || !struck(e, F, [c.x - 27, e.fl - 62, 54, 62], 'cup' + i)) continue;
    if (i === C.in) { toll(e, F, c.x, e.fl - 40, 2); F.sfx('squeal'); F.shake(8); F.freeze(7); e.x = c.x; toss(e, F, c); e.cups = null; if (F.p.x !== e.x) e.face = sign(F.p.x - e.x); go(e, F, 'bare'); e.hold = OPEN.bare; e.openT = 60; return; }
    c.spent = 1; c.rock = 16; toll(e, F, c.x, e.fl - 40, 1); F.sfx('squeal'); F.shake(4); const f = sign(F.p.x - c.x) || 1; e.crabs.push({ x: c.x + f * 20, f, t: -16, st: 'run', n: 0, way: 0, look: 9999, hit: 0 }); }
  if (C.t > 250) { const c = C.L[C.in]; go(e, F, 'booWind', 'heap'); F.telegraph(e, 'heavy', TELL.boo, { hold: false }); F.rune(c.x, e.fl, TELL.boo, { w: 176 }); }
}
function swap(C, F) { const near = C.L.map((c, i) => [i, c.x]).sort((a, b) => a[1] - b[1]).map((q) => q[0]), k = C.sw ? (C.sw.same || F.irnd(0, 2) ? 1 - C.sw.k : C.sw.k) : F.irnd(0, 1), [a, b] = [near[k], near[k + 1]]; C.sw = { k, same: C.sw && C.sw.k === k, a, b, xa: C.L[a].x, xb: C.L[b].x, T: 26 - C.n * 2 }; F.sfx('dash'); }   // (two that are side by side, and the third stands still)
function toss(e, F, c) { e.bits.push({ k: 'cup', x: c.x, y: e.fl - 30, vx: (F.p.x > c.x ? -1 : 1) * 3, vy: -6.4, t: 0, life: 9999, b: 0 }); F.sfx('clang'); if (e.cups) for (const o of e.cups.L) if (o !== c) e.sunk.push({ x: o.x, t: -8 }); }
// the bell he was found in: an arm has the lip of it while he makes for his suit, and as he comes up out of the collar it is swung over his head
function drag(e, F) {
  const o = e.bits.find((q) => q.k === 'cup'); if (!o) return; if (e.state === 'crawl' && e.tick > 6) { if (!o.drag) { o.drag = max(46, abs(o.x - e.x)); o.still = 1; o.y = e.fl - 28; o.vx = -e.face; } o.drag = max(46, o.drag - 2.6); if ((e.x - o.x) * e.face > o.drag) { o.x = e.x - e.face * o.drag; if (e.tick % 9 === 0) F.sfx('step'); } }
  else if (e.state === 'dress') { if (!o.drag) o.drag = 46; if (e.tick === 6) { o.still = 0; o.up = 0; o.x0 = o.x; o.vx = o.x > e.x ? -1 : 1; F.sfx('chainrun'); } if (o.up !== undefined) { const u = min(1, ++o.up / 14); o.x = o.x0 + (e.x + e.face * 2 - o.x0) * u; o.y = e.fl - 28 - 118 * sin(u * PI / 2); } if (e.tick >= 20) o.t = o.life; } else if (!/^(bare|boo|crawl)$/.test(e.state)) o.t = o.life;
}

// ---------------------------------------------------------------- what is loose
function loose(e, F) {
  const p = F.p; if (e.inkT >= 0 && ++e.inkT > 96) e.inkT = -1; if (e.slab && !/^(anchor|tug|free)$/.test(e.state) && ++e.slab.t > 50) e.slab = null;
  for (const c of e.crabs) {
    c.t++; if (c.t < 0) { if (c.t === -TELL.crab + 1 || c.t === -15) { F.sfx('rattle'); F.rune(c.x, e.fl, min(TELL.crab, -c.t), { w: 34 }); } continue; } c.n++;
    if (c.st === 'over') { c.vy += 0.3; c.y = min(0, c.y + c.vy); if (c.n > 80) c.gone = 1; continue; }
    if (c.st === 'peep') { if (c.n > 26) { c.st = 'run'; c.look = 9999; F.sfx('ting'); } } else { const v = c.look > 9000 ? 4.4 : 3.4; c.x += c.f * v; c.way += v; if (c.n % 12 === 1) F.sfx('tick'); if (c.way > c.look && abs(c.x - p.x) > 90) { c.st = 'peep'; c.n = 0; F.sfx('bubble'); } if (c.x < WALL[0] || c.x > WALL[1]) c.gone = 1; }
    const b = [c.x - 11, e.fl - 24, 22, 24]; if (struck(e, F, [c.x - 15, e.fl - 28, 30, 28], c)) { tip(c, F); continue; } if (!c.hit && !p.dead && !e.has && c.st === 'run' && F.overlap(hb(p), b)) { c.hit = 1; F.hurt(share(e, F, 'crab'), c.x - c.f * 10); }
  } if (e.crabs.some((c) => c.gone)) e.crabs = e.crabs.filter((c) => !c.gone);
  for (const a of e.arms) { const T = TELL.drain; a.t++; if (a.t < T && a.t % 5 === 0) puff(e, a.x, e.fl - 4, 1); if (a.t === T) { F.sfx('flood'); F.sfx('squelch'); F.shake(4); squirtAt(e, a.x, 7); } if (a.t >= T + 2 && a.t <= T + 20 && !a.hit && !p.dead && F.overlap(hb(p), [a.x - 14, e.fl - 100, 28, 100])) { a.hit = 1; F.hurt(share(e, F, 'drain'), a.x - 6 * (p.x < a.x ? -1 : 1)); } } if (e.arms.some((a) => a.t > TELL.drain + 32)) e.arms = e.arms.filter((a) => a.t <= TELL.drain + 32);
  for (const c of e.sunk) c.t++; if (e.sunk.some((c) => c.t > 30)) e.sunk = e.sunk.filter((c) => c.t <= 30); drag(e, F);
  for (const r of e.rings) r.t++; if (e.rings.some((r) => r.t > 26)) e.rings = e.rings.filter((r) => r.t <= 26);
  for (const o of e.bits) {
    o.t++; if (o.k === 'bub') { o.x += o.vx + sin(o.t * 0.3) * 0.3; o.y += o.vy; } else if (o.k === 'drop') { o.vy += 0.24; o.x += o.vx; o.y += o.vy; if (o.y > e.fl - 1) o.t = o.life; }
    else { if (o.still || o.up !== undefined) continue; o.vy += 0.26; o.x = clampW(o.x + o.vx); o.y += o.vy; const h = o.k === 'cup' ? 28 : 3; if (o.y > e.fl - h && o.vy > 0) { o.y = e.fl - h; if (o.k === 'cup' && !o.b) { F.sfx('clang'); F.shake(4); } o.vy *= -0.34; o.vx *= 0.5; if (++o.b > 1) o.still = 1; } }
  } if (e.bits.length) e.bits = e.bits.filter((o) => o.t < o.life);
}

// ---------------------------------------------------------------- drawn
function body(ctx, e, sx, sy, F, A) { const i = F.frame(e); for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy); }
function one(Q, n, x, y, flip = false) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
// a cord from one place to another, hanging `sag` in the middle: steep or flat, in runs
function cord(Q, x0, y0, x1, y1, sag, T, w = 2) {
  const { ctx, cx, cy } = Q, n = max(1, round(max(abs(x1 - x0), abs(y1 - y0)))), R = []; let px = null, py = null;
  for (let i = 0; i <= n; i += 2) { const u = i / n, x = round(x0 - cx + (x1 - x0) * u + sag * 4 * u * (1 - u) * (x1 > x0 ? -0.3 : 0.3)), y = round(y0 - cy + (y1 - y0) * u + sag * 4 * u * (1 - u)); if (px !== null) R.push([min(px, x), min(py, y), abs(x - px) + w, abs(y - py) + w]); px = x; py = y; }
  ctx.fillStyle = T[0]; for (const [x, y, a, b] of R) ctx.fillRect(x - 1, y - 1, a + 2, b + 2); ctx.fillStyle = T[2]; for (const [x, y, a, b] of R) ctx.fillRect(x, y, a, b); ctx.fillStyle = T[1]; for (const [x, y, , b] of R) ctx.fillRect(x, y, 1, b);
}
const INKY = ['#080a1e', '#1a2a5a'], LIMB = ['#140d1f', '#801830', '#b8383c', '#ea7a66', '#e2ae98'];
// one of his own arms, drawn as it goes: thick where it leaves him and thin at the end of it, hanging in the middle, lit from over it, suckers under, the tip hooked round what it has hold of
function limb(Q, x0, y0, x1, y1, sag) {
  const { ctx, cx, cy } = Q, n = max(8, round(hypot(x1 - x0, y1 - y0) / 3)), P = [], f = x1 > x0 ? 1 : -1; for (let i = 0; i <= n; i++) { const u = i / n; P.push([x0 + (x1 - x0) * u - cx, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u) - cy, 5 - 2.6 * u]); }
  for (let i = 1; i <= 6; i++) { const a = -PI / 2 + i * 0.72; P.push([x1 - cx + f * cos(a) * 5, y1 - cy + 5 + sin(a) * 5, 2.4 - i * 0.2]); }
  const dot = (x, y, r) => { const R = max(1, round(r)), h = max(1, round(r * 0.6)), X = round(x), Y = round(y); ctx.fillRect(X - R, Y - h, R * 2, h * 2); ctx.fillRect(X - h, Y - R, h * 2, R * 2); };
  for (const [c, k, dy] of [[0, 1.2, 0], [1, 0, 0], [2, -0.8, -0.8], [3, -2.4, -1.6]]) { ctx.fillStyle = LIMB[c]; for (const [x, y, r] of P) if (r + k > 0.4) dot(x, y + dy, r + k); }
  ctx.fillStyle = LIMB[4]; for (let i = 2; i < n; i += 2) { const [x, y, r] = P[i]; if (r > 2.6) ctx.fillRect(round(x) - 1, round(y + r * 0.5), 2, 2); }
}
const ROPE = ['#140d1f', '#d8c69a', '#8a6a4a'], HOSE = ['#140d1f', '#b0603a', '#6e3423'];
const hand = (e, F, k, d) => { const A = F.an(e), q = (A && A[k] && A[k][F.frame(e)]) || d; return [e.x + q[0] * e.face, e.fl - (e.air || 0) + q[1]]; };
function behind(Q) {
  const { e, F } = Q, sx = SHEAVE[0], sy = e.fl - SHEAVE[1];
  // his rope, and the hose his air comes down: up to the wheel over the middle of the hall. After it is torn off, the end of it
  if (e.rope && !e.dying) { const c = hand(e, F, 'crown', [0, -152]), h = hand(e, F, 'hose', [-16, -130]), far = abs(c[0] - sx) / 190, taut = /^(ram|jerk)$/.test(e.state) ? 0 : max(0, 1 - far); cord(Q, h[0], h[1], sx - 7, sy + 4, 22 * taut + 10, HOSE); cord(Q, c[0], c[1], sx + 5, sy + 4, 16 * taut, ROPE); }
  else { const w = round(sin((F.G.tick || 0) * 0.02) * 2); cord(Q, sx + 5, sy + 4, sx + 6 + w, sy + 58, 0, ROPE); cord(Q, sx - 7, sy + 4, sx - 8 - w, sy + 38, 0, HOSE); }
  // where the rope will run out: the chalk line comes up bright while he is paying it out
  if (/^ram/.test(e.state)) { const { ctx, cx, cy } = Q, x = round(CHALK[e.face > 0 ? 1 : 0] - cx), y = round(e.fl - cy), on = e.state === 'ram' || (e.tick >> 3) & 1; ctx.fillStyle = '#140d1f'; ctx.fillRect(x - 3, y - 15, 6, 16); ctx.fillStyle = on ? '#fff6e0' : '#b8ab96'; ctx.fillRect(x - 2, y - 14, 4, 15); }
  if (/^(cups|booWind|bare|crawl|boo)$/.test(e.state) && e.suit) heap(Q);
  for (const o of e.bits) if (o.k === 'cup') { if (o.drag && e.state !== 'bare') limb(Q, e.x - e.face * 6, e.fl - (o.up === undefined ? 24 : 34 + min(50, o.up * 4)), o.x + (o.up === undefined ? sign(e.x - o.x) * 17 : sign(e.x - o.x) * 8), o.up === undefined ? e.fl - 40 : o.y - 4, o.up === undefined ? 14 : -12); one(Q, o.still ? 'cupDown' : 'cupFly_' + ((o.t >> 2) & 3), o.x, o.still ? e.fl : o.y, o.vx < 0); }
}
function heap(Q) { const { ctx, e, F, cx, cy } = Q, A = F.an({ atlas: TWO, kind: e.kind, anim: 'heap' }), a = e.atlas; if (!A) return; e.atlas = TWO; for (const n of [A.frames[0], ...((A.more && A.more[0]) || [])]) if (n) F.drawFrame(ctx, e, n, round(e.suitX - cx), round(e.fl - cy), e.suitF < 0); e.atlas = a; }
function arm(Q, a) { const t = a.t - TELL.drain, i = t < 2 ? 0 : t < 4 ? 1 : t < 9 ? 2 : t < 15 ? 3 : t < 21 ? 4 : t < 26 ? 5 : 6; one(Q, 'up_' + i, a.x, Q.e.fl + 1, a.f < 0); }
function cloud(Q) { const t = Q.e.inkT, i = t < 3 ? 0 : t < 7 ? 1 : t < 38 ? 2 : t < 52 ? 3 : t < 66 ? 4 : t < 80 ? 5 : 6; one(Q, 'ink_' + i, Q.e.inkX, Q.e.fl); }
function before(Q) {
  const { ctx, e, cx, cy } = Q, C = e.cups;
  if (C && !(e.state === 'ink' || (C.st === 'out' && C.t < 20))) { const L = C.L.map((c, i) => [c, i]), s = C.sw; if (s && C.st === 'mix') L.sort((a, b) => (a[1] === s.b) - (b[1] === s.b) || (b[1] === s.a) - (a[1] === s.a)); const tipAt = C.st === 'show' ? C.t > 8 && C.t < 54 : C.st === 'pick' && C.t % 96 > 62 && C.t % 96 < 84; for (const [c, i] of L) { if (tipAt && i === C.in) one(Q, 'tip_' + [0, 1, 2, 1][(C.t >> 3) & 3], c.x + 26, e.fl + 1); one(Q, c.rock > 0 ? ((c.rock >> 2) & 1 ? 'cup_l' : 'cup_r') : 'cup', c.x, e.fl + 1); } }
  if (e.slab) one(Q, 'slab', e.slab.x, e.fl, e.slab.f < 0);
  // a bell nobody is in goes down into a pool of his ink, and the pool closes over it
  for (const c of e.sunk) { const y = round(e.fl - cy), x = round(c.x - cx), d = c.t < 0 ? 0 : round(c.t * c.t * 0.13), w = c.t < 0 ? 26 + c.t * 2 : c.t < 22 ? 30 : max(4, 30 - (c.t - 22) * 4); if (d < 72) { ctx.save(); ctx.beginPath(); ctx.rect(x - 60, y - 120, 120, 121); ctx.clip(); one(Q, 'cup', c.x, e.fl + 1 + d); ctx.restore(); } ctx.fillStyle = INKY[0]; ctx.fillRect(x - w - 4, y, w * 2 + 8, 3); ctx.fillRect(x - w, y - 2, w * 2, 6); ctx.fillRect(x - w + 6, y - 4, max(2, w * 2 - 12), 9); ctx.fillStyle = INKY[1]; ctx.fillRect(x - round(w * 0.7), y - 2, round(w * 0.8), 1); ctx.fillRect(x + round(w * 0.2), y, round(w * 0.5), 1); }
  for (const c of e.crabs) if (c.t >= 0 && !(c.st === 'over' && c.n > 58 && c.n & 2)) one(Q, c.st === 'over' ? 'crabOver_' + ((c.n >> 3) & 1) : c.st === 'peep' ? 'crabPeep_' + (c.n > 8 && c.n < 20 ? 1 : 0) : 'crab_' + ((c.n >> 1) & 3), c.x, e.fl + 1 + (c.st === 'over' ? round(c.y) : 0), c.f < 0);
  for (const o of e.bits) { if (o.k === 'bub') one(Q, 'bub_' + (o.t > o.life - 6 ? 3 : o.i), o.x, o.y); else if (o.k === 'glass') one(Q, 'glass_' + ((o.i + (o.still ? 0 : o.t >> 2)) & 3), o.x, o.y); else if (o.k === 'chime') one(Q, 'chime_' + ((o.i + (o.still ? 0 : o.t >> 2)) & 3), o.x, o.y - 3); else if (o.k === 'drop') { ctx.fillStyle = o.t & 4 ? WET[2] : WET[1]; ctx.fillRect(round(o.x - cx), round(o.y - cy), 2, 3); } }
  // what a bell says: a ring of it, going out in arcs
  for (const r of e.rings) if (r.t >= 0) { const R = 14 + r.t * 4.4, x = r.x - cx, y = r.y - cy; ctx.fillStyle = r.t < 8 ? '#fff3a8' : r.t < 17 ? '#ffc23c' : '#a8661e'; const n = round(R * 0.62); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; if ((i % 9) > 9 - r.t * 0.32) continue; ctx.fillRect(round(x + cos(a) * R), round(y + sin(a) * R * 0.7), 2, 2); } }
}

export default lean(boss, { atk: (e) => ATK.has(e.state), reel: (e) => /^(tug|knock|sat|flat|rung|stuck|bare)$/.test(e.state), hide: 0.06, open: 48, hugN: 100, floor: (e) => e.fl, glint: (e) => [e.x + (/^(tug|knock)$/.test(e.state) ? e.face * 24 : 0), e.fl - ({ flat: 66, bare: 86, sat: 122, knock: 138, tug: 140, rung: 132, stuck: 140 }[e.state] || 172)] });
