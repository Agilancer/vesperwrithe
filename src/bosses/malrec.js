// A lord of the Black Procession: Maestro Malrec (mirrors_5o, the court theatre at the east end of the bridge). Art: tools/art/bosses/procession_40.mjs -> atlases boss_procession_40 (the king, and what
// comes loose) and boss_procession_40_two (the Maestro, and the king without his head). The theatre: tools/art/castle/theatre.mjs.
// A boss module: see the contract at the top of src/bosses/index.js. He is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in his place).
//
// There was a king, and the court came every night to see him, and he died. It was the middle of the season. The Maestro carved another by the morning, with the same nose, and nobody said anything.
// There have been nine. The court has been in its seats since before the last of them, and it is a very good court: it is deal, and he painted it himself. He has never once been down in front of the curtain.
// The hide is wood, and then it is showmanship (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing he has done, and whenever something has gone wrong for him.
// The king, on six strings. (Look up: the string that is going to pull goes tight and bright.)
//   The duel       a thrust, high (duck), and a cut along the boards (jump), in no order; and then he goes farther than there was string, and hangs in a knot
//   The wire       he is taken up at one end, and flies. Duck under the middle of it, or be at an end. The second time there is a pillar
//   The limelight  goes looking for Straker; and stops; and something is let go of, a long way up
//   The sea        three waves, sawn out of deal (hop them), and after them a swan, for kings. It stops before he does
//   The curtain    (his guard) goes across, and he is behind it: there are his shoes. He puts his sword through it at whoever is in front. A heavy blow, or a kick from the air, or three of any kind, and it
//                  comes down on top of him. Left alone he comes out through the middle of it
// At half his life the strings go, one, two. Then somebody comes down to see to it himself.
//   The head       on its string: out and back at the height of a hat (duck), out and back along the boards (jump), and round and round (get away from him). It goes round him as well
//   The strings    come down across the whole of the stage, and he plays them from one end to the other. Stand between two. Then he tunes it. He would like to hear what the house thought
//   Your turn to bow   he goes round with the cross at the height of a man's neck. Duck: and that is a bow. Nobody has bowed to him before. If nobody bows he is hurt, and asks again
//   The duet       the king gets up without his head. He trips; and there is somebody on the other end of him
//   The moon       (his guard) he goes up in it, and lets the head down on people. There has to be something on the other end of the rope: a heavy blow, or a kick, or three
// Dying, he sends for the light: one is always left on in a theatre, after, for whoever is still there. He hangs his face on it.
import { lean, own, his } from './openings.js';
const { abs, sign, min, max, round, floor, sin, cos, sqrt, PI } = Math;

const ONE = 'boss_procession_40', TWO = 'boss_procession_40_two', FIELD = { room: 'mirrors_5o', x: 99.5, y: 23, x0: 81, x1: 117 };
// the stage as it is painted (tools/art/castle/theatre.mjs): its ends, the middle of it, and where the curtain hangs
export const STAGE = [1300, 1884], MID = 1592, ARCH = [1388, 1796];
const LO = 1352, HI = 1832, ENDS = [1370, 1814], HALF = 0.5, V = 40 / 48, V2 = 1.18, PLEATS = 12, PW = 17, PHASE = [0, 4, 9, 13];
// how long each tell is held (ticks), and what each blow is of his attack
export const TELL = { high: 24, low: 24, next: 15, wire: 30, back: 14, lock: 28, lock2: 24, wave: 40, poke: 30, part: 32, land: 54, yo: 22, dog: 22, round: 46, pin: 44, flare: 18, bar: 30, bar2: 24, doll: 34, toss: 28 };
const DMG = { high: 1.0, low: 1.0, wire: 1.0, drop: 1.0, wave: 0.7, poke: 1.06, part: 1.06, land: 1.1, yo: 0.92, round: 1.06, harp: 0.88, bar: 0.94, doll: 0.94, toss: 0.84 };
const OPEN = { tangle: 84, splat: 96, heap: 84, tipped: 96, ghost: 126, wound: 92, hark: 88, bowed: 112, sulk: 46, dragged: 100, flat: 122 };
const GOT = 0.7;   // a blow that found him costs the lord little: it is the man who was not there who gets the whole of the opening
const REST = 196, HIGH = 330, SEAT = 98;   // how far over the boards the cross is held; how far up is out of sight; how high the moon hangs
const ROPE = ['#140d1f', '#d8c69a', '#8a6a4a'], THREAD = ['#6e6276', '#d8cab0', '#fff6e0'], HOT = ['#a8661e', '#ffc23c', '#fff6e0'], CHIPS = ['#6e3423', '#a86a3a', '#d8a060'], RAG = ['#7a1020', '#a81d2b', '#d2433a'], WOODS = ['#6e4326', '#a86a3a', '#d8c69a'];
const ATK = new Set(['listen', 'wake', 'highWind', 'highHold', 'high', 'lowWind', 'lowHold', 'low', 'hoist', 'carry', 'wireHold', 'wire', 'wireTurn', 'lime', 'fall', 'flopUp', 'sea', 'tip', 'shut', 'behind', 'pokeWind', 'poke', 'partHold', 'part', 'cut', 'above', 'descend', 'land',
  'yoWind', 'yoHold', 'yo', 'yoOut', 'yoBack', 'dogWind', 'dogHold', 'dog', 'dogOut', 'round', 'wrap', 'harpUp', 'play', 'retune', 'barWind', 'barHold', 'bar', 'bowBack', 'wag', 'moonUp', 'moon', 'moonThrow', 'moonDown', 'tumble', 'tie', 'duet', 'yank']);
const REEL = /^(tangle|splat|heap|ghost|wound|hark|bowed|sulk|dragged|flat)$/;

const boss = {
  area: 'procession_40', id: 'procession_40', name: 'Maestro Malrec', pages: [TWO], field: FIELD, remains: true, tall: 138,
  hp: 465, atk: 10, def: 2, xp: 120, gold: [40, 70], w: 44, h: 126, touch: 0, armour: true, weak: ['fire'], resist: [], gentle: true, bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'listen', tick: 0, cd: 60, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, face: -1, air: 0, hid: 0, hd: { x: e.x, up: HIGH, a: 0, on: 0, go: 0 }, cut: 0, tug: '', spot: null, waves: [], swan: null, cur: null, bulge: null, dl: null, yo: null, harp: null, moon: null, light: null, bits: [], n: 0, strokes: [], then: '', sinceGuard: 0, moves: 0, asked: 0 });
    F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; e.face = 1; e.x = MID - 40; e.atlas = TWO; e.anim = 'death'; e.at = 9999; e.dl = { x: MID + 104, f: -1, c: 'd_heap', t: 0 }; e.yo = { m: 'lie', x: MID + 62, y: e.y - 22, i: 0, t: 0 }; e.light = { x: MID + 18, up: 1, on: 1, mask: 1, t: 60 }; } else play(e, F, 'listen');
    setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false;
    loose(e, F); setBox(e, F); e.sinceGuard++;
    if (e.thrown > 0) e.thrown--; if (e.thrown > 0 || p.state === 'hurt') { const x = max(STAGE[0] + 12, min(STAGE[1] - 12, p.x)); if (x !== p.x) { p.x = x; p.vx = 0; } }   // knocked over, he is not thrown off the stage
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && /^(wait|recover)$/.test(e.state) && F.need(TWO)) { go(e, F, 'cut'); F.sfx('creak'); }
    switch (e.state) {
      // ---- nobody has hold of him. Then somebody has come in, and the house lights
      case 'listen': if (ad < 210 || e.tick > 420 || e.hp < e.hpMax) go(e, F, 'wake'); break;
      case 'wake': if (e.tick === 1) { e.hd.on = 1; e.hd.x = e.x; e.hd.up = HIGH; e.cut = 6; F.sfx('creak'); } for (const [i, n] of ['one', 'two', 'three', 'four', 'head'].entries()) if (at(n)) { e.cut = i === 4 ? 0 : 5 - i; e.tug = ['hF', 'knF', 'hN', 'knN', 'crown'][i]; e.tugT = 14; F.sfx('ting'); F.sfx(i & 1 ? 'knock' : 'tick'); } if (at('salute')) { F.sfx('swing'); F.sfx('rattle'); } if (F.done(e)) wait(e, F, 14); break;
      case 'wait': {
        if (dx * e.face < -22) { go(e, F, 'turn'); break; } const seen = F.seen(e, 60), two = e.ph > 1, far = two ? 150 : 128, pin = p.x < STAGE[0] + 70 || p.x > STAGE[1] - 70, want = !seen || ad > far ? 1 : ad < (pin ? 108 : 62) ? -1 : 0, x = e.x + e.face * want * (two ? V2 : V);
        if (want && x > LO && x < HI) { e.x = x; if (e.anim !== 'walk') play(e, F, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) F.sfx(two ? 'step' : 'knock'); } else if (e.anim !== 'idle') play(e, F, 'idle');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, max(e.cd, 4)); } break;

      // ================================================================ the duel
      case 'highWind': case 'lowWind': { if (ad > 86 && e.tick > 3) slide(e, e.face * 2); if (F.done(e)) { const m = e.state.slice(0, -4); go(e, F, m + 'Hold'); e.hold = e.n ? TELL.next : TELL[m]; tug(e, F, m === 'high' ? 'hN' : 'knN', e.hold); star(e, F, 'glint', e.hold, 'tip'); } break; }
      case 'highHold': case 'lowHold': if (ad > 86 && e.hold > 7) slide(e, e.face * 1.6); if (--e.hold <= 0) { go(e, F, e.state.slice(0, -4)); F.sfx('swingHeavy'); } break;
      case 'high': case 'low': {
        const hi = e.state === 'high'; if (fr <= K(e, F, 'hit')) slide(e, e.face * 3); if (fr === K(e, F, 'hit')) rel(e, F, hi ? [16, -64, 104, 24] : [18, -26, 94, 26], hi ? 'high' : 'low'); if (at('hit')) { F.sfx('step'); if (!hi) F.spawnFx('dust', e.x + e.face * 70, e.fl - 2); }
        if (F.done(e)) { if (++e.n < e.strokes.length) { if (dx * e.face < -20) e.face = -e.face; go(e, F, e.strokes[e.n] + 'Wind'); } else { F.sfx('creak'); F.sfx('squeal'); open(e, F, 'tangle', OPEN.tangle); } } break;
      }
      case 'tangle': if (first && fr % 4 === 2) F.sfx('creak'); if (--e.hold <= 0) go(e, F, 'untangle'); break;
      case 'untangle': if (at('out')) F.sfx('swing'); if (at('down')) { F.sfx('knock'); F.spawnFx('dust', e.x, e.fl - 2); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ taken up: by the wrists, and then all of him. What for, is in `then`
      case 'hoist': if (at('off')) { e.off = 1; F.sfx('swing'); F.sfx('knock'); } if (e.off) { e.vup = min(9, (e.vup || 0) + 0.5); e.air += e.vup; if (F.done(e) && e.anim === 'hoist') play(e, F, 'hung'); if (e.air >= (e.then === 'wire' ? 124 : HIGH)) { e.vup = 0; aloft(e, F); } } break;

      // ---- the wire
      case 'carry': { const X = ENDS[e.end > 0 ? 1 : 0], d = X - e.x; e.air += (124 - e.air) * 0.2; e.x += max(-6.4, min(6.4, d * 0.16 + sign(d))); if (abs(d) < 4) { e.x = X; e.face = -e.end; e.state = 'wireHold'; e.tick = 0; e.hold = TELL.wire; play(e, F, 'fly', 1); F.telegraph(e, 'heavy', TELL.wire, { hold: false, socket: true, tip: [50, -170] }); F.sfx('creak'); F.sfx('orbChime'); e.n = 0; } break; }
      case 'wireHold': e.air = 124 + 6 * min(1, e.tick / 12); e.x += (ENDS[e.end > 0 ? 1 : 0] - e.face * 8 - e.x) * 0.2; if (--e.hold <= 0) { e.state = 'wire'; e.tick = 0; e.hitOnce = false; F.sfx('dash'); F.sfx('swingHeavy'); } break;
      case 'wire': {
        const T = e.n ? 56 : 62, u = min(1, e.tick / T), A = ENDS[e.end > 0 ? 1 : 0], B = ENDS[e.end > 0 ? 0 : 1], s = 0.5 - 0.5 * cos(u * PI), side = 2 * s - 1, last = e.n === 1; e.x = A + (B - A) * (last ? min(1, u * 0.35 + u * u * 0.65) : s); const q = last ? 2 * (e.x - A) / (B - A) - 1 : side; e.air = last && q > 0 ? 27 * (1 - q) : 27 + 100 * q * q;
        if (!(last && q > 0.62)) zap(e, F, [e.x - (e.face > 0 ? 44 : 74), e.fl - e.air - 98, 118, 82], 'wire', e.x - e.face * 30); if (e.tick % 7 === 3) F.sfx('flap');
        if (u >= 1) { if (last) { e.air = 0; e.x = B - e.face * 2; F.sfx('slam'); F.sfx('squeal'); F.shake(8); F.freeze(6); F.debris(B + e.face * 16, e.fl - 96, 8, CHIPS); F.spawnFx('dust', B, e.fl - 80); open(e, F, 'splat', OPEN.splat); } else { e.state = 'wireTurn'; e.tick = 0; e.hold = TELL.back; } } break;
      }
      case 'wireTurn': if (e.tick === 5) { e.face = -e.face; e.end = -e.end; F.sfx('swing'); } if (--e.hold <= 0) { e.n = 1; e.state = 'wire'; e.tick = 0; e.hitOnce = false; F.sfx('dash'); } break;
      case 'splat': if (at('slides')) F.sfx('squeal'); if (at('down')) { F.sfx('knock'); F.spawnFx('dust', e.x, e.fl - 2); } if (F.done(e)) { const h = e.hold; go(e, F, 'heap'); e.hold = h; } e.hold--; break;

      // ---- the limelight
      case 'lime': {
        const s = e.spot; s.t++; if (e.hold > (e.n ? TELL.lock2 : TELL.lock)) { s.x += max(-2.7, min(2.7, (p.x - s.x) * 0.2)); s.x = max(LO - 20, min(HI + 20, s.x)); } if (e.hold === (e.n ? TELL.lock2 : TELL.lock)) { s.lock = 1; F.sfx('ting'); F.sfx('creak'); e.mark = F.rune(s.x, e.fl, e.hold + 6, { w: 74 }); } if (--e.hold <= 6) { e.x = s.x; e.air = HIGH - 60; e.state = 'fall'; e.tick = 0; e.vup = 8; e.face = sign(p.x - e.x) || e.face; play(e, F, 'fall', 1); F.sfx('howl'); } break;
      }
      case 'fall': e.vup += 2.4; e.air = max(0, e.air - e.vup * 1.9); if (e.air <= 0) { go(e, F, 'flopUp', 'flop'); zap(e, F, [e.x - 36, e.fl - 52, 74, 52], 'drop', e.x, 4); F.sfx('slam'); F.sfx('rattle'); F.shake(9); F.freeze(4); F.debris(e.x, e.fl - 8, 7, CHIPS); for (const x of [-34, 0, 34]) F.spawnFx('dust', e.x + x, e.fl - 2); if (e.spot) e.spot.off = 1; } break;
      case 'flopUp': if (F.done(e)) { if (++e.n < 2) { go(e, F, 'hoist'); e.at = 6; e.vup = 5; e.off = 1; } else { const got = e.hitOnce; go(e, F, 'heap'); e.hold = OPEN.heap * (got ? GOT : 1); } } break;
      case 'heap': if (at('nod')) F.sfx('tick'); if (--e.hold <= 0) go(e, F, 'haul'); break;
      case 'haul': if (e.tick === 1) F.sfx('creak'); if (at('up')) F.sfx('swing'); if (at('down')) F.sfx('knock'); if (F.done(e)) after(e, F, 1); break;

      // ---- the sea
      case 'sea': {
        const T = e.tick, d = e.end; if (T < 10) e.x = ENDS[0]; if (T === 1) { F.sfx('lever'); F.sfx('grind'); } for (let i = 0; i < 3; i++) if (T === 2 + i * 54) { e.waves.push({ x: d > 0 ? 1336 : 1848, v: d * 2.9, up: -TELL.wave, k: i, t: 0 }); F.sfx('drain'); }
        if (T === 136) e.swan = { x: d > 0 ? 1306 : 1878, v: d * 2.5, up: -20, t: 0, f: d }; const s = e.swan; if (s && s.up >= 1) { e.x = s.x - d * 4; e.air = 26 + s.bob; e.face = d; if (e.anim !== 'sail') { play(e, F, 'sail', 1); e.hid = 0; } const gap = (p.x - s.x) * d; if (!s.brake && ((d > 0 ? s.x > 1712 : s.x < 1472) || (abs(s.x - (d > 0 ? 1306 : 1878)) > 40 && gap > 40 && gap < 118))) { s.brake = 1; F.sfx('squeal'); e.mark = F.rune(s.x + d * 88, e.fl, 40, { w: 64 }); } if (s.brake) { s.v = d * 2.5 * max(0.16, 1 - s.brake / 16); if (s.brake % 4 === 1) F.spawnFx('dust', s.x + d * 40, e.fl - 2); } if (s.brake && ++s.brake > 17 && !s.stop) { s.stop = 1; s.v = 0; F.sfx('slam'); F.sfx('honk'); F.shake(5); F.debris(s.x + d * 62, e.fl - 30, 6, CHIPS); e.state = 'tip'; e.tick = 0; e.vup = 3.4; play(e, F, 'fall', 1); F.sfx('squeal'); } } break;
      }
      case 'tip': e.x += e.end * 3.2; e.vup -= 0.42; e.air += e.vup; if (e.air <= 0) { e.air = 0; go(e, F, 'flopUp', 'flop'); e.n = 9; zap(e, F, [e.x - 30, e.fl - 44, 60, 44], 'wave', e.x, 3); F.sfx('thud'); F.sfx('rattle'); F.shake(5); F.debris(e.x, e.fl - 8, 5, CHIPS); F.spawnFx('dust', e.x, e.fl - 2); } break;

      // ================================================================ the curtain
      case 'shut': e.openT = 0; if (e.tick >= 34) { e.state = 'behind'; e.tick = 0; e.hold = 60; e.n = 0; e.air = 0; e.hid = 1; e.x = max(ARCH[0] + 50, min(ARCH[1] - 50, p.x + (p.x > MID ? -90 : 90))); e.bulge = { x: e.x, t: 0, up: 0 }; e.pecks = 0; } break;
      case 'behind': { const X = max(ARCH[0] + 44, min(ARCH[1] - 44, p.x)), d = X - e.x; e.openT = 0; if (abs(d) > 3) { e.x += sign(d) * min(1.5, abs(d)); e.bulge.go = 1; if (e.tick % 16 === 2) F.sfx('step'); } else e.bulge.go = 0; e.bulge.x = e.x; if (--e.hold <= 0) { if (e.n >= 3) { e.state = 'partHold'; e.tick = 0; F.telegraph(e, 'heavy', TELL.part, { hold: false, socket: true, tip: [0, -92] }); F.sfx('creak'); e.face = sign(p.x - e.x) || 1; } else { e.state = 'pokeWind'; e.tick = 0; e.mark = F.rune(e.x, e.fl, TELL.poke, { w: 56 }); F.telegraph(e, 'heavy', TELL.poke, { hold: false, socket: true, tip: [0, -58] }); F.sfx('tell'); } } break; }
      case 'pokeWind': e.bulge.go = 0; if (e.tick >= TELL.poke) { e.state = 'poke'; e.tick = 0; e.hitOnce = false; F.sfx('swingHeavy'); F.sfx('hiss'); } break;
      case 'poke': if (e.tick < 7) zap(e, F, [e.x - 26, e.fl - 86, 52, 86], 'poke', e.x, 3); if (e.tick > 18) { e.n++; e.state = 'behind'; e.tick = 0; e.hold = 26 + F.irnd(0, 16); } break;
      case 'partHold': e.bulge.go = 0; if (e.tick >= TELL.part) { e.cur.st = 'open'; e.bulge = null; e.hid = 0; go(e, F, 'part'); F.sfx('swingHeavy'); F.sfx('flap'); } break;
      case 'part': if (fr === K(e, F, 'hit')) rel(e, F, [-30, -68, 124, 28], 'part'); if (F.done(e)) after(e, F); break;
      // it has come down
      case 'ghost': if (first && fr % 4 === 1) F.sfx('step'); if (e.tick > 20) { const f = floor(e.tick / 46) % 2 ? 1 : -1; e.x = max(ARCH[0] + 40, min(ARCH[1] - 40, e.x + f * 0.5)); } if (--e.hold <= 0) go(e, F, 'bare'); break;
      case 'bare': if (at('off')) { F.sfx('flap'); F.debris(e.x, e.fl - 100, 8, RAG); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the strings go
      case 'cut': for (const [i, n] of ['one', 'two', 'three', 'four', 'five'].entries()) if (at(n)) { e.cut = i + 1; F.sfx('ting'); F.sfx(i === 4 ? 'slam' : 'swing'); F.shake(i === 4 ? 6 : 1); F.freeze(2); if (i === 4) { e.cut = 6; F.debris(e.x, e.fl - 10, 7, CHIPS); F.spawnFx('dust', e.x, e.fl - 2); } } if (F.done(e)) { e.dl = { x: e.x, f: e.face, c: '', t: 0 }; e.state = 'above'; e.tick = 0; e.hid = 1; } break;
      case 'above': e.hid = 1; if (e.tick === 16) { e.hd.go = 1; F.sfx('gasp'); e.bits.push({ k: 'cross', x: e.hd.x, y: e.fl - e.hd.up, vx: e.dl.f * -0.8, vy: 0, t: 0, life: 150 }); } if (e.tick === 34) { e.hd.on = 0; F.sfx('sigh'); } if (e.tick === 62) { const f = e.dl.x > MID ? 1 : -1; e.face = f; e.x = e.dl.x - f * 54; e.mark = F.rune(e.x, e.fl, TELL.land, { w: 118 }); F.telegraph(e, 'heavy', TELL.land, { hold: false, socket: true, tip: [0, -200] }); F.sfx('creak'); } if (e.tick >= 62 + TELL.land - 9) { e.ph = 2; e.hid = 0; e.air = HIGH; e.state = 'descend'; e.tick = 0; play(e, F, 'drop', 1); F.sfx('howl'); } break;
      case 'descend': e.air = max(0, HIGH - 36 * e.tick); if (e.air <= 0) { go(e, F, 'land'); zap(e, F, [e.x - 60, e.fl - 74, 120, 74], 'land', e.x, 5); F.sfx('slam'); F.sfx('rattle'); F.shake(10); F.freeze(5); for (const x of [-54, -18, 18, 54]) F.spawnFx('dust', e.x + x, e.fl - 2); F.debris(e.x, e.fl - 8, 6, WOODS); } break;
      case 'land': if (at('looks')) F.sfx('ting'); if (F.done(e)) { go(e, F, 'take'); F.sfx('step'); } break;
      case 'take': if (at('pop')) { e.dl.c = 'd_heap'; e.dl.t = 0; F.sfx('knock'); F.sfx('squelch'); hang(e, F); e.yo.L = 0; } if (at('up')) F.sfx('gasp'); if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the head
      case 'yoWind': case 'dogWind': if (e.tick === 1) F.sfx('swing'); if (F.done(e)) { const m = e.state.slice(0, -4); go(e, F, m + 'Hold'); e.hold = TELL[m] - (e.n ? 6 : 0); star(e, F, m === 'yo' ? 'glint' : 'heavy', e.hold, 'hN'); } break;
      case 'yoHold': case 'dogHold': if (ad > 150) slide(e, e.face * 1.4); if (--e.hold <= 0) { const m = e.state.slice(0, -4); go(e, F, m); F.sfx('swingHeavy'); e.yo = { m, t: 0, x: 0, y: 0, i: 0, h: 0 }; } break;
      case 'yo': case 'dog': if (F.done(e)) play(e, F, e.state + 'Out', 1), e.state += 'Out'; break;
      case 'yoOut': case 'dogOut': if (!e.yo || e.yo.m === 'hang') { go(e, F, 'yoBack'); F.sfx('knock'); } break;
      case 'yoBack': if (F.done(e)) next(e, F, dx); break;
      case 'round': { const y = e.yo; if (e.tick % 20 === 8) F.sfx('swingHeavy'); if (e.tick >= TELL.round + 60) { e.yo = { m: 'wind', t: 0, x: y.x, y: y.y, i: y.i, a: y.a }; go(e, F, 'wrap'); F.sfx('squeal'); F.sfx('orbIn'); } break; }
      case 'wrap': if (F.done(e)) { e.hitOnce = !!e.hitRound; open(e, F, 'wound', OPEN.wound); F.sfx('gasp'); hang(e, F); } break;
      case 'wound': if (first && fr % 3 === 1) F.sfx('step'); if (--e.hold <= 0) go(e, F, 'unwind'); break;
      case 'unwind': if (at('free')) F.sfx('swing'); if (F.done(e)) after(e, F, 1); break;

      // ================================================================ a string for every seat
      case 'harpUp': if (at('throws')) { F.sfx('swing'); strung(e, F, 0); } if (F.done(e)) { go(e, F, 'play'); } break;
      case 'play': { const h = e.harp; if (!h) { go(e, F, 'retune'); break; } if (h.done) { if (++e.n < 2) { go(e, F, 'retune'); for (const s of h.L) s.up = 1; } else { for (const s of h.L) s.up = 1; open(e, F, 'hark', OPEN.hark); if (h.got) e.hold *= GOT; } } break; }
      case 'retune': if (e.tick === 10) strung(e, F, 1); if (F.done(e)) go(e, F, 'play'); break;
      case 'hark': if (e.hold < OPEN.hark - 24 && e.tick === 50) F.sfx('caw'); if (--e.hold <= 0) { F.sfx('sigh'); after(e, F, 1); } break;

      // ================================================================ your turn to bow
      case 'barWind': if (e.tick === 1) F.sfx('swing'); if (ad > 84) slide(e, e.face * 2.2); if (F.done(e)) { go(e, F, 'barHold'); e.hold = e.n ? TELL.bar2 : TELL.bar; star(e, F, 'heavy', e.hold, 'barA'); } break;
      case 'barHold': if (ad > 84 && e.hold > 6) slide(e, e.face * 2.4); if (--e.hold <= 0) { go(e, F, 'bar'); F.sfx('swingHeavy'); } break;
      case 'bar': {
        if (fr <= K(e, F, 'hit')) { if (fr < K(e, F, 'hit')) slide(e, e.face * 3); else { rel(e, F, [2, -78, 116, 40], 'bar'); if (ad < 190 && dx * e.face > -10 && low(p)) e.bowed = 1; } }
        if (F.done(e)) { if (e.bowed && !e.hitOnce) { go(e, F, 'bowBack'); F.sfx('gasp'); } else { go(e, F, 'wag'); F.sfx('whine'); } } break;
      }
      case 'bowBack': if (at('down')) { F.sfx('rattle'); F.sfx('orbChime'); } if (F.done(e)) { go(e, F, 'bowed'); e.hold = OPEN.bowed; } break;
      case 'bowed': if (--e.hold <= 0) go(e, F, 'unbow'); break;
      case 'unbow': if (F.done(e)) after(e, F, 1); break;
      case 'wag': if (first && fr % 2) F.sfx('tick'); if (F.done(e)) { e.bowed = 0; if (++e.n < 3) { if (dx * e.face < 0) e.face = -e.face; go(e, F, 'barWind'); } else { F.sfx('sigh'); go(e, F, 'sulk', 'wag'); e.hold = OPEN.sulk; } } break;
      case 'sulk': if (F.done(e) && e.anim === 'wag') play(e, F, 'idle'); if (--e.hold <= 0) after(e, F, 1); break;

      // ================================================================ the moon
      case 'moonUp': { const m = e.moon; if (m.air > SEAT - 60) { m.air = max(SEAT - 60, m.air - 9); if (e.anim !== 'idle') play(e, F, 'idle'); if (m.air <= SEAT - 60) { play(e, F, 'moon', 1); e.air = 0; m.sat = 1; F.sfx('thud'); m.t = 0; } } else { m.t++; const u = min(1, m.t / 40), k = u * u * (3 - 2 * u); if (m.t === 1) F.sfx('chainrun'); m.bag = k; e.air = round((SEAT - 6) * k); e.x += (m.x0 - e.x) * 0.08; if (m.t >= 44) { e.state = 'moon'; e.tick = 0; e.hold = 34; e.n = 0; e.pecks = 0; } } e.openT = 0; break; }
      case 'moon': e.openT = 0; rock(e, F); if (--e.hold <= 0 && e.yo.m === 'hang') { if (e.n >= 5) { e.state = 'moonDown'; e.tick = 0; F.sfx('chainrun'); } else { go(e, F, 'moonThrow'); e.yo = { m: 'aim', t: 0, x: e.yo.x, y: e.yo.y, i: 0, tx: max(STAGE[0] + 20, min(STAGE[1] - 20, p.x)) }; e.mark = F.rune(e.yo.tx, e.fl, TELL.toss + 8, { w: 46 }); star(e, F, 'glint', TELL.toss, 'hN'); } } break;
      case 'moonThrow': rock(e, F); e.openT = 0; if (e.yo.m === 'aim' && e.yo.t < 10) { const q = max(STAGE[0] + 20, min(STAGE[1] - 20, p.x)); e.yo.tx = q; if (e.mark) e.mark.x = q; } if (e.yo.m === 'hang') { e.n++; const i = e.at; e.state = 'moon'; e.tick = 0; e.hold = 24; play(e, F, 'moon', 1); void i; } else if (F.done(e)) play(e, F, 'moon', 1); break;
      case 'moonDown': { const u = min(1, e.tick / 40), k = 1 - u * u * (3 - 2 * u); e.air = round((SEAT - 6) * k); e.moon.bag = k; if (u >= 1) { e.air = 0; e.moon.st = 'off'; e.moon.t = 0; e.moon.sat = 0; go(e, F, 'getup'); e.at = 8; } break; }
      case 'tumble': e.vup += 0.62; e.air = max(0, e.air - e.vup); if (e.air <= 0) { F.sfx('slam'); F.sfx('smash'); F.shake(10); F.freeze(6); F.debris(e.x, e.fl - 12, 10, CHIPS); for (const x of [-40, 0, 40]) F.spawnFx('dust', e.x + x, e.fl - 2); e.moon.st = 'broke'; e.moon.t = 0; e.moon.x = e.x; e.yo = { m: 'loose', t: 0, x: e.x + e.face * 34, y: e.fl - 60, i: 3, vx: e.face * 2.6, vy: -3 }; open(e, F, 'flat', OPEN.flat); } break;
      case 'flat': if (first && fr === 2) F.sfx('squeal'); if (--e.hold <= 0) go(e, F, 'getup'); break;
      case 'getup': if (at('sits')) { F.sfx('rattle'); if (e.yo && e.yo.m !== 'hang') e.yo = { m: 'hang', t: 0, x: e.yo.x, y: e.yo.y, i: 0, L: 5 }; } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the duet
      case 'tie': { const d = e.dl; if (at('ties')) F.sfx('tick'); d.tied = 1; const X = e.x + e.face * 74, q = X - d.x; d.f = e.face; if (abs(q) > 3) { d.x += sign(q) * min(6, abs(q)); if (e.tick % 5 === 1) { F.sfx('grind'); F.spawnFx('dust', d.x, e.fl - 2); } } if (at('lifts')) { set(d, 'd_haul'); F.sfx('creak'); e.yo = null; } if (F.done(e)) { play(e, F, 'work', 1); e.state = 'duet'; e.tick = 0; e.hold = 26; e.n = 0; d.st = ''; } break; }
      case 'duet': duet(e, F, p); break;
      case 'yank': { const d = e.dl; if (at('off')) F.sfx('howl'); if (at('down')) { F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.x, e.fl - 2); } slide(e, e.face * 3.4); if (F.done(e)) { e.hitOnce = !!d.got; open(e, F, 'dragged', OPEN.dragged); } break; }
      case 'dragged': if (e.tick < 26) { const v = e.face * 3.2 * (1 - e.tick / 26); slide(e, v); if (e.tick % 6 === 1) { F.sfx('grind'); F.spawnFx('dust', e.x + e.face * 60, e.fl - 2); } } if (e.tick === 30) F.sfx('groan'); if (--e.hold <= 0) { e.dl.tied = 0; hang(e, F); go(e, F, 'getup'); } break;

      case 'recover': if (--e.hold <= 0) after(e, F); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && p && /^(behind|pokeWind|poke|partHold|moon|moonThrow)$/.test(e.state) && !(e.moon && e.moon.k > 0)) {
      const moon = /^moon/.test(e.state), big = a.cls === 'heavy' || F.G.byHeel; e.pecks = big ? 3 : (e.pecks || 0) + 1; F.sfx(big ? 'smash' : 'thud'); F.shake(big ? 6 : 2); F.freeze(big ? 6 : 3); F.spawnFx('spark', p.x + p.face * 24, p.y - 30); if (moon) { e.moon.k = 9; e.moon.sway = 10; }
      if (e.pecks >= 3) {
        if (e.mark) { e.mark.t = e.mark.n; e.mark = null; }
        if (moon) { e.moon.st = 'fall'; e.moon.t = 0; e.vup = 0; e.yo = { m: 'loose', t: 0, x: e.yo.x, y: e.yo.y, i: 0, vx: -e.face * 1.2, vy: -2 }; go(e, F, 'tumble'); F.sfx('chainrun'); F.sfx('howl'); } else { e.cur.st = 'fall'; e.cur.t = 0; e.bulge = null; e.hid = 0; go(e, F, 'ghost'); e.hold = OPEN.ghost; F.sfx('flap'); F.sfx('thud'); }
      }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the strings go before he can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.t - (e.shed || 0) > 8) { e.shed = e.t; F.debris(p ? p.x + p.face * 30 : e.x, e.box[1] + e.box[3] * 0.5, 2, e.ph > 1 ? RAG : CHIPS); F.sfx(e.ph > 1 ? 'tick' : 'knock'); } }
  },

  // behind everything on the stage: the curtain and who is behind it, what is let down, the sea that is farther off, what has been left lying (drawFoesBack in src/foes.js)
  back(ctx, e, sx, sy, F) { const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }; behind(Q); if (e.state === 'remains') { const A = F.an(e); if (A) body(ctx, e, sx, sy, F, A); } },
  draw(ctx, e, sx, sy, F) {
    if (e.state === 'remains') return; const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }, rim = !!e.outline, A = F.an(e); if (!A) return;
    if (!rim) { strings(Q, 0); if (e.dl && e.dl.c && e.dl.tied) doll(Q); if (e.yo && e.yo.far) skull(Q); } if (!e.hid) body(ctx, e, sx, sy - round(e.air || 0), F, A); if (!rim) { if (e.swan && e.state === 'sea' && !e.hid) floored(Q, () => one(Q, 'swanF', ...swanAt(e))); strings(Q, 1); if (e.cur && e.cur.st === 'fall') drape(Q); before(Q); }
  },
  // what is in front of them both: the light
  front(ctx, e, sx, sy, F) { const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }; if (e.spot) limelight(Q); if (e.bulge) { if (e.state === 'poke') one(Q, 'poke_' + (e.tick < 12 ? 1 : 0), e.x, e.fl - 66); else if (e.state === 'pokeWind' && e.tick > 14) one(Q, 'poke_0', e.x, e.fl - 66); } },

  die(e, F) {
    F.lordFalls(e); const f = e.x > MID ? -1 : 1; Object.assign(e, { next: null, hitOnce: true, waves: [], swan: null, harp: null, spot: null, bulge: null, hid: 0, tug: '', mark: null, state: 'dying', dt: 0, vx: 0, lf: -1, newly: true, harmless: true, face: f, vup: 0 }); if (e.cur) e.cur.st = 'open'; if (e.moon && e.moon.st !== 'broke') { e.moon.st = 'off'; e.moon.t = 0; e.moon.sat = 0; } if (e.ph < 2) { e.ph = 2; e.dl = { x: e.x, f: e.face, c: 'd_heap', t: 0 }; } e.hd.on = 0;
    if (e.dl) { e.dl.tied = 0; if (e.dl.c && !/^d_(heap|flop)$/.test(e.dl.c)) set(e.dl, 'd_flop'); } e.toX = max(1430, min(1750, e.dl && abs(e.x + f * 40 - e.dl.x) < 70 ? e.x - f * 60 : e.x)); play(e, F, 'death', 1); F.shake(8); F.sfx('gasp'); const y = e.yo; e.yo = { m: 'loose', t: 0, x: y && y.x ? y.x : e.x + f * 40, y: y && y.y ? y.y : e.fl - 80, i: 0, vx: -f * 1.4, vy: -2.4 }; return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; e.air = max(0, (e.air || 0) - 7); e.x += max(-3, min(3, (e.toX - e.x) * 0.2)); const fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false; loose(e, F);
    if (at('breath')) F.sfx('sigh'); if (at('looks')) { e.light = { x: e.toX + e.face * 58, up: 0, on: 0, mask: 0, t: 0 }; F.sfx('lever'); F.sfx('creak'); } if (at('lights')) { e.light.on = 1; F.sfx('candle'); } if (at('off')) F.sfx('sigh'); if (at('hung')) { e.light.mask = 1; F.sfx('ting'); } if (at('bows')) F.sfx('rattle'); if (at('folds')) { F.sfx('knock'); F.spawnFx('dust', e.x, e.fl - 2); }
    if (fr >= K(e, F, 'end') && F.done(e)) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; }
  },
};

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], w = dx * e.face, two = e.ph > 1, add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  if (!two) { add('duel', w > 20 && ad < 200 ? 3.4 : 1); add('wire', 2.6); add('drop', 2.6); add('sea', 2.4); add('guard', e.sinceGuard > 900 ? 2.2 : 0); }
  else { add('head', w > 20 ? 3.2 : 1.4); add('harp', 2.6); add('bow', 2.8); add('duet', 2.6); add('guard', e.sinceGuard > 900 ? 2.4 : 0); if (++e.moves === 2 && e.last !== 'bow') { L.length = 0; L.push(['bow', 1]); } }   // (he asks for it himself, the second thing he does)
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; start(e, F, k); return; } }
}
function start(e, F, k) {
  const p = F.p; e.n = 0;
  if (k === 'duel') { const a = F.irnd(0, 1), S = ['high', 'low']; e.strokes = e.hp < e.hpMax * 0.75 ? [S[a], S[1 - a], S[F.irnd(0, 1)]] : [S[a], S[1 - a]]; go(e, F, S[a] + 'Wind'); return; }
  if (/^(wire|drop|sea)$/.test(k) || (k === 'guard' && e.ph === 1)) { e.then = k; e.vup = 0; e.off = 0; if (k === 'guard') e.sinceGuard = 0; go(e, F, 'hoist'); tug(e, F, 'all', 20); F.sfx('creak'); return; }
  if (k === 'head') { const S = F.irnd(0, 1) ? ['yo', 'dog'] : ['dog', 'yo']; e.strokes = [...S, 'round']; e.hitRound = 0; go(e, F, S[0] + 'Wind'); return; }
  if (k === 'harp') { go(e, F, 'harpUp'); return; }
  if (k === 'bow') { if (e.ph < 3) e.ph = 3; e.bowed = 0; go(e, F, 'barWind'); return; }
  if (k === 'duet') { e.dl.got = 0; go(e, F, 'tie'); return; }
  if (k === 'guard') { e.sinceGuard = 0; const x = max(ARCH[0] + 70, min(ARCH[1] - 70, e.x)); e.moon = { st: 'on', x0: max(1500, min(1684, x)), x, air: 260, t: 0, bag: 0, k: 0, sway: 0, side: p.x > e.x ? 1 : -1 }; go(e, F, 'moonUp', 'idle'); F.sfx('chainrun'); }
}
// he is up. Out of sight, most of the time
function aloft(e, F) {
  const p = F.p, k = e.then; e.hitOnce = false;
  if (k === 'wire') { e.end = p.x > MID ? -1 : 1; if (abs(e.x - ENDS[0]) < 60) e.end = -1; if (abs(e.x - ENDS[1]) < 60) e.end = 1; e.state = 'carry'; e.tick = 0; play(e, F, 'hung', 1); return; }
  if (k === 'drop') { e.state = 'lime'; e.tick = 0; e.hold = e.n ? 56 : 84; e.spot = e.spot && !e.spot.gone ? e.spot : { x: MID, t: 0 }; e.spot.lock = 0; e.spot.off = 0; F.sfx('lever'); return; }
  if (k === 'sea') { e.state = 'sea'; e.tick = 0; e.end = p.x > MID ? 1 : -1; e.waves = []; e.swan = null; return; }
  e.state = 'shut'; e.tick = 0; e.cur = { st: 'shut', k: 0, t: 0 }; F.sfx('chainrun'); F.sfx('flap');
}
// the next thing that he does with the head
function next(e, F, dx) { if (e.hitOnce) e.hitRound = 1; const k = e.strokes[++e.n]; if (dx * e.face < -20) { e.face = -e.face; } if (k !== 'round') { go(e, F, k + 'Wind'); return; } go(e, F, 'round'); e.yo = { m: 'round', t: 0, a: -PI / 2, r: 22, x: e.x, y: e.fl - 100, i: 0 }; e.mark = F.rune(e.x, e.fl, TELL.round + 4, { w: 228 }); star(e, F, 'heavy', TELL.round, 'hN'); }
function open(e, F, s, n) { const got = e.hitOnce; go(e, F, s); e.hold = n * (got ? GOT : 1); }
function tug(e, F, k, n) { e.tug = k; e.tugT = n; F.sfx('ting'); }
function star(e, F, how, n, k) { const A = F.an(e), q = A && A[k] && A[k][0]; F.telegraph(e, how, n, { hold: false, socket: true, ring: false, tip: q ? [q[0], q[1], 0, 0] : undefined }); }
function go(e, F, s, clip = s) { e.state = s; e.tick = 0; e.hitOnce = false; play(e, F, clip, 1); if (e.box) setBox(e, F); }
function play(e, F, n, again) { e.atlas = e.ph > 1 ? TWO : ONE; if (again || e.anim !== n) { F.anim(e, n, true); e.lf = -1; e.newly = true; } }
function wait(e, F, n) { go(e, F, 'wait', 'idle'); e.cd = n; if (e.ph > 1 && (!e.yo || e.yo.m !== 'hang')) hang(e, F); }
// cut deep, he thinks of his guard
function after(e, F, quick) { const deep = e.took > e.hpMax * 0.075; e.took = 0; if (deep && e.sinceGuard > 520 && (e.ph > 1 || e.hp > e.hpMax * HALF)) { e.last = 'guard'; start(e, F, 'guard'); return; } wait(e, F, quick ? F.irnd(6, 14) : F.irnd(10, 22)); }
// which hand has the string: the one that throws it, or the one he holds up; and when he wants both, it is at his belt
const holds = (e, F) => { const s = e.state, k = /^(harpUp|play|retune|hark|barWind|barHold|bar)$/.test(s) ? 'waist' : /^(yo|dog|round|moon|take|tumble|flat|w[or]|unwind|getup)/.test(s) ? 'fN' : 'fF', h = hand(e, F, k, [54, -100]); return k === 'waist' ? [h[0] - e.face * 12, h[1]] : k === 'fF' ? [h[0], h[1], 1] : h; };
const SITS = [36, 34, 21, 29, 27, 30, 18, 23], LIES = 2;   // how high the middle of the head is, lying on each side of it; which of them it comes to rest on
const hang = (e, F) => { const h = holds(e, F); e.yo = { m: 'hang', t: 0, x: h[0], y: min(e.fl - 38, h[1] + 36), i: 0, L: 5 }; };

// ---- the strings of the house: every one of them in its turn, from one end or from the other
function strung(e, F, half) { const L = [], P = 62, x0 = MID - 4.5 * P + (half ? P / 2 : 0), dir = e.x > MID ? -1 : 1; for (let i = 0; i < 10; i++) { const x = round(x0 + i * P); if (x > STAGE[0] + 14 && x < STAGE[1] - 14) L.push({ x, t: -(dir > 0 ? i : 9 - i) * 2, up: 0, v: 0 }); } if (dir < 0) L.reverse(); e.harp = { L, t: 0, done: 0, got: e.harp ? e.harp.got : 0 }; }
// ---- the two of them
function duet(e, F, p) {
  const d = e.dl, dd = p.x - d.x; d.t++; if (e.anim !== 'work' && !d.st) play(e, F, 'work', 1);
  if (!d.st) {   // it comes on: he has it a little off the boards, so that its feet go but do not do anything
    if (d.c !== 'd_idle' && F.an({ atlas: TWO, kind: e.kind, anim: 'd_haul' }) && d.t > 34) set(d, 'd_idle'); if (d.c === 'd_idle') { if (dd * d.f < -14) d.f = -d.f; if (abs(dd) > 84) { d.x += sign(dd) * 2.1; d.hop = (d.hop || 0) + 1; if (d.hop % 14 === 1) F.sfx('knock'); } else if (abs(dd) < 52) d.x = max(STAGE[0] + 30, min(STAGE[1] - 30, d.x - d.f * 1.5)); else d.hop = 0; } const gap = d.x - e.x; e.face = sign(gap) || e.face; if (abs(gap) > 150) slide(e, sign(gap) * 2.1); else if (abs(gap) < 66) slide(e, -sign(gap) * 1.4);
    if (--e.hold <= 0 && d.c === 'd_idle' && (abs(dd) < 100 || e.hold < -80)) { d.k = e.n === 0 ? (F.irnd(0, 1) ? 'high' : 'low') : e.n === 1 ? (d.k === 'high' ? 'low' : 'high') : F.irnd(0, 1) ? 'high' : 'low'; d.st = 'wind'; set(d, 'd_' + d.k + 'Wind'); go(e, F, 'duet', d.k === 'high' ? 'workHi' : 'workLo'); e.hold = 0; tug(e, F, d.k === 'high' ? 'hN' : 'knN', 38); const A = F.an({ atlas: TWO, kind: e.kind, anim: 'd_' + d.k + 'Hold' }), q = A && A.tip && A.tip[0]; if (q) F.telegraph(e, 'glint', 38, { hold: false, socket: true, ring: false, tip: [(d.x + q[0] * d.f - e.x) * e.face, q[1], 0, 0], still: true }); } return;
  }
  if (d.st === 'wind') { if (d.t === 13) set(d, 'd_' + d.k + 'Hold'), d.t = 13; if (d.t < 34) { if (abs(dd) > 86) d.x += d.f * 1.6; else if (abs(dd) < 48) d.x = max(STAGE[0] + 30, min(STAGE[1] - 30, d.x - d.f * 1.5)); } if (d.t >= 38) { d.st = 'cut'; set(d, 'd_' + d.k); d.got0 = 0; e.hitOnce = false; F.sfx('swingHeavy'); } return; }
  if (d.st === 'cut') { if (d.t < 4) d.x += d.f * 3; if (d.t >= 2 && d.t < 7) { const hi = d.k === 'high', b = hi ? [16, -64, 104, 24] : [18, -26, 94, 26]; if (zap(e, F, [d.f > 0 ? d.x + b[0] : d.x - b[0] - b[2], e.fl + b[1], b[2], b[3]], 'doll', d.x)) d.got = 1; } if (d.t >= 27) { if (++e.n < 3) { d.st = ''; set(d, 'd_idle'); e.hold = 10; play(e, F, 'work', 1); } else { d.st = 'trip'; set(d, 'd_tangle'); d.v = 6.4; d.f = e.face; F.sfx('squeal'); F.sfx('slip'); } } return; }
  if (d.st === 'trip') { d.x = max(STAGE[0] + 40, min(STAGE[1] - 40, d.x + d.f * d.v)); d.v *= 0.93; if (d.t === 12) { set(d, 'd_flop'); d.st = 'down'; F.sfx('slam'); F.shake(4); F.debris(d.x, e.fl - 8, 5, CHIPS); F.spawnFx('dust', d.x, e.fl - 2); go(e, F, 'yank'); } }
}
// what the moon does while he is up in it
function rock(e, F) { const m = e.moon, t = e.t || 0; e.x = m.x0 + round(26 * sin(t * 0.021)); e.air = SEAT - 6 + round(3 * sin(t * 0.05)); if (m.k > 0) m.k--; if (m.sway > 0) m.sway -= 0.2; const f = sign(F.p.x - e.x); if (f && abs(F.p.x - e.x) > 30 && e.yo.m === 'hang' && e.state === 'moon' && f !== e.face) e.face = f; }

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]), set = (d, c) => { d.c = c; d.t = 0; };
function slide(e, d) { const x = e.x + d; if (x > LO - 24 && x < HI + 24) e.x = x; }
const low = (p) => p.state === 'crouch' || p.state === 'slide' || !!(p.atk && p.atk.stance === 'crouch');
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function zap(e, F, b, m, x, push = 0) { const p = F.p; if (e.hitOnce || p.dead || !F.overlap(hb(p), b)) return false; e.hitOnce = true; F.hurt(share(e, F, m), x); if (push && !p.dead && p.state === 'hurt') { p.vx = sign(p.x - x || 1) * push; e.thrown = 40; } return true; }
function rel(e, F, [x, y, w, h], m) { return zap(e, F, [e.face > 0 ? e.x + x : e.x - x - w, e.fl + y, w, h], m, e.x); }
const hand = (e, F, k, d) => { const A = F.an(e), q = (A && A[k] && A[k][F.frame(e)]) || d; return [e.x + q[0] * e.face, e.fl - (e.air || 0) + q[1]]; };
const bagAt = (e) => { const m = e.moon; return [m.x0 + m.side * 118 + round((m.sway || 0) * sin((e.t || 0) * 0.4)), e.fl - 62 - 130 * (1 - (m.bag || 0))]; };
function setBox(e, F) {
  const b = e.box || (e.box = [0, 0, 0, 0]), s = e.state, put4 = (x0, x1, h, lo = 0) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = e.fl - (e.air || 0) - h; b[3] = h - lo; }, none = () => { b[0] = e.x - 1; b[1] = e.fl + 40; b[2] = 2; b[3] = 2; }; void F;
  if (s === 'remains' || s === 'dying') { put4(-50, 60, 40); return; } if (/^(behind|pokeWind|poke|partHold)$/.test(s)) { b[0] = e.x - 32; b[2] = 64; b[1] = e.fl - 134; b[3] = 134; return; } if (/^(moon|moonThrow)$/.test(s)) { const q = bagAt(e); b[0] = q[0] - 15; b[2] = 30; b[1] = q[1] - 2; b[3] = 34; return; }
  if (e.hid || /^(lime|sea|shut|above)$/.test(s) && !(s === 'sea' && e.swan && e.swan.up >= 1)) { none(); return; }
  if (/^(listen|heap|flopUp)$/.test(s)) { put4(-26, 50, 60); return; } if (s === 'flat') { put4(-70, 54, 48); return; } if (s === 'dragged' || (s === 'yank' && e.tick > 4)) { put4(-80, 66, 44); return; } if (s === 'fly' || /^wire/.test(s)) { put4(-46, 60, 104, 20); return; } if (s === 'bowed') { put4(-40, 66, 104); return; } if (s === 'bowBack') { put4(-30, 46, 128); return; } if (s === 'cut') { put4(-34, 44, e.cut > 5 ? 60 : 128); return; } if (s === 'land') { put4(-34, 44, 80); return; }
  if (/^(high|low)$/.test(s)) { put4(-16, 62, s === 'low' ? 100 : 104); return; } if (/^(yo|yoOut|bar)$/.test(s)) { put4(-14, 74, 116); return; } if (/^(dog|dogOut|dogWind|dogHold)$/.test(s)) { put4(-14, 72, 104); return; } if (s === 'part') { put4(-20, 48, 116); return; } if (/^high(Wind|Hold)$/.test(s)) { put4(-36, 26, 126); return; } if (/^low(Wind|Hold)$/.test(s)) { put4(-28, 34, 112); return; } if (s === 'getup') { put4(-34, 50, min(136, 60 + max(0, e.tick - 12) * 6)); return; } if (s === 'haul') { put4(-30, 40, min(128, 60 + e.tick * 5)); return; } if (s === 'tie' && e.tick < 20) { put4(-24, 60, 116); return; }
  put4(-24, e.ph > 1 ? 48 : 34, e.ph > 1 ? 136 : 128);
}

// ---------------------------------------------------------------- what is loose
function loose(e, F) {
  const p = F.p; if (e.tugT > 0 && --e.tugT <= 0) e.tug = '';
  // the hands: over him, and a little before him in all he does
  { const h = e.hd, s = e.state, lead = /^(high|low)$/.test(s) ? 14 : /Hold$|Wind$/.test(s) ? -8 : s === 'tangle' ? 6 * sin(e.tick * 0.3) : 0, X = e.x + e.face * lead, U = !h.on ? HIGH + 40 : s === 'heap' || s === 'flopUp' ? 176 : s === 'splat' ? 190 : REST + (e.air || 0) + (e.anim === 'walk' ? 3 * sin(e.t * 0.24) : 2 * sin(e.t * 0.07)); h.x += (X - h.x) * (abs(X - h.x) > 60 ? 0.3 : 0.2); h.up += (U - h.up) * (e.air > 0 ? 0.6 : 0.14); const A = /^high/.test(s) ? 13 : /^low/.test(s) ? -13 : /^wire/.test(s) ? 9 : s === 'tangle' ? 12 * sin(e.tick * 0.34) : e.anim === 'walk' ? 7 * sin(e.t * 0.16) : /^(hung|hoist)$/.test(e.anim) ? 5 * sin(e.t * 0.2) : 2 * sin(e.t * 0.05); h.a += (A - h.a) * 0.3; }
  if (e.spot) { const s = e.spot; if (s.off) { s.off++; if (s.off > 26 && e.state !== 'lime') { e.spot = null; } } }
  // the sea
  for (const w of e.waves) { w.t++; if (w.up < 0) { w.up++; if (w.up === -20) F.sfx('grind'); } else { w.x += w.v; if (!w.hit && !w.sink && !p.dead && F.overlap(hb(p), [w.x - 20, e.fl - 24, 40, 24])) { w.hit = 1; F.hurt(share(e, F, 'wave'), w.x - sign(w.v) * 10); if (e.swan) e.swan.got = 1; } if (!w.sink && (w.v > 0 ? w.x > 1850 : w.x < 1334)) { w.sink = 1; F.sfx('drain'); } if (w.sink) { w.sink++; if (w.sink > 16) w.gone = 1; } } } if (e.waves.some((w) => w.gone)) e.waves = e.waves.filter((w) => !w.gone);
  if (e.swan) { const s = e.swan; s.t++; s.bob = round(2 * sin(s.t * 0.16)); if (s.up < 1) s.up = min(1, s.up + 0.7); else s.x += s.v; if (s.stop && ++s.stop > 90) { s.down = (s.down || 0) + 2; if (s.down > 96) e.swan = null; } }
  if (e.cur) { const c = e.cur; c.t++; if (c.st === 'shut') c.k = min(1, c.k + 1 / 32); else if (c.st === 'open') { c.k = max(0, c.k - 1 / 18); if (c.k <= 0) e.cur = null; } else if (c.t > 46) e.cur = null; } if (e.bulge) { e.bulge.t++; if (e.bulge.up < 1) e.bulge.up += 0.1; }
  // the head
  const y = e.yo; if (y) {
    y.t++; if (y.m === 'hang') { const h = holds(e, F); const far = h[2] ? 28 : 5; if (y.L < far) y.L = min(far, y.L + 0.8); else if (y.L > far) y.L = max(far, y.L - 1.2); const X = h[0] + (h[2] ? 6 * e.face : 0) + 3 * sin((e.t || 0) * 0.05), Y = min(e.fl - 38, h[1] + 31 + y.L + 2 * sin((e.t || 0) * 0.09)); const q = abs(X - y.x) > 40 ? 0.14 : 0.35; y.x += (X - y.x) * q; y.y += (Y - y.y) * (q + 0.1); y.i = X - y.x > 1.5 ? 0 : X - y.x < -1.5 ? 2 : 1; }
    else if (y.m === 'yo' || y.m === 'dog') { const h = hand(e, F, 'hN', [80, -58]), dog = y.m === 'dog', R = dog ? 172 : 158, T1 = dog ? 30 : 20, T2 = dog ? 12 : 6, T3 = dog ? 30 : 22, t = y.t, u = t < T1 ? 1 - (1 - t / T1) ** 2 : t < T1 + T2 ? 1 : 1 - max(0, (t - T1 - T2) / T3) ** 1.6, d = max(0, R * u); y.a = (y.a || 0) + (dog ? (t < T1 + T2 ? 1 : -1) * (u > 0.97 ? 0.3 : 0.24) : 0.5); y.i = floor((((y.a * e.face) % (2 * PI)) + 2 * PI) / (PI / 4)) & 7; const Y = dog ? e.fl - SITS[y.i & 7] - max(0, 20 - d) : h[1] + 2, X = h[0] + e.face * (dog ? d - 10 : d); y.x = X; y.y = Y; if (dog && t % 8 === 3) { F.sfx('knock'); F.spawnFx('dust', X, e.fl - 2); } if (!dog && t === T1) F.sfx('ting'); if ((t < T1 || d > 30) && zap(e, F, dog ? [X - 15, e.fl - 32, 30, 32] : [X - 15, Y - 17, 30, 34 - max(0, Y + 17 - (e.fl - 40))], 'yo', X - e.face * 12)) e.hitRound = 1; if (t >= T1 + T2 + T3) hang(e, F); }
    else if (y.m === 'round') { const h = hand(e, F, 'fN', [30, -140]), t = y.t; const T0 = TELL.round, k = max(0, min(1, (t - T0) / 9)), px = y.x; y.r = t < T0 ? 20 + 38 * t / T0 : min(108, y.r + 7); y.a += t < T0 ? 0.2 + 0.12 * t / T0 : 0.33; y.x = h[0] * (1 - k) + e.x * k + cos(y.a) * y.r * e.face; y.i = floor(((y.a % (2 * PI)) + 2 * PI) / (PI / 4)) & 7; y.y = (h[1] - 14) * (1 - k) + (e.fl - 62) * k + sin(y.a) * y.r * 0.08; y.far = sin(y.a) < 0; if (t > T0 + 8 && t < T0 + 58 && zap(e, F, [min(px, y.x) - 14, e.fl - 80, abs(px - y.x) + 28, 40], 'round', e.x, 4)) e.hitRound = 1; }
    else if (y.m === 'wind') { const t = y.t; y.a += 0.6; const r = max(18, 90 - t * 7); y.x = e.x + cos(y.a) * r; y.y = e.fl - 62 - min(10, t) + sin(y.a) * r * 0.1; y.far = sin(y.a) < 0; y.i = (t >> 1) & 7; }
    else if (y.m === 'aim') { const h = hand(e, F, 'fN', [54, -78]); if (y.t < TELL.toss) { y.x += (h[0] - y.x) * 0.3; y.y += (h[1] + 26 - y.y) * 0.3; y.i = (y.t >> 2) & 1; } else { y.m = 'toss'; y.t = 0; y.x0 = y.x; y.y0 = y.y; y.h = 0; F.sfx('swingHeavy'); if (e.mark) e.mark.x = y.tx; } }
    else if (y.m === 'toss') { const t = y.t, u = t < 9 ? (t / 9) ** 1.6 : t < 20 ? 1 : max(0, 1 - (t - 20) / 16), h = hand(e, F, 'fN', [54, -78]); if (t >= 20) { y.x0 = h[0]; y.y0 = h[1] + 40; } y.x = y.x0 + (y.tx - y.x0) * u; y.y = y.y0 + (e.fl - SITS[0] - y.y0) * u; y.i = t < 20 ? 0 : (t >> 2) & 7; if (t === 9) { F.sfx('slam'); F.shake(4); F.spawnFx('dust', y.tx, e.fl - 2); e.hitOnce = false; } if (t >= 7 && t < 13 && !y.h && zap(e, F, [y.tx - 20, e.fl - 44, 40, 44], 'toss', y.tx)) y.h = 1; if (t >= 36) hang(e, F); }
    else if (y.m === 'loose') { y.vy += 0.4; y.x += y.vx; y.y += y.vy; y.i = (y.t >> 2) & 7; if (y.y > e.fl - SITS[y.i]) { y.y = e.fl - SITS[y.i]; if (y.vy > 1.4) { y.vy *= -0.4; y.vx *= 0.6; F.sfx('knock'); } else { y.m = 'lie'; y.i = LIES; y.y = e.fl - SITS[LIES]; } } }
  }
  // the strings of the house
  if (e.harp) { const h = e.harp; h.t++; let live = 0; h.L.forEach((s, i) => { s.t++; const T0 = TELL.pin + i * 11; if (s.t === 8) { F.sfx('tick'); F.spawnFx('dust', s.x, e.fl - 2); } s.v = h.t < T0 ? 0 : h.t < T0 + TELL.flare ? 1 : h.t < T0 + TELL.flare + 12 ? 2 : 0; if (h.t === T0 + TELL.flare) { F.sfx('orbChime'); F.sfx('ting'); } if (s.v === 2 && !s.hit && !p.dead && F.overlap(hb(p), [s.x - 10, e.fl - 190, 20, 190])) { s.hit = 1; h.got = 1; F.hurt(share(e, F, 'harp'), s.x); } if (h.t < T0 + TELL.flare + 12) live++; if (s.up) s.up++; }); if (!live) h.done = 1; if (h.L.every((s) => s.up > 16)) e.harp = null; }
  if (e.moon) { const m = e.moon; if (m.st === 'off') { m.t++; m.air = (m.air || 0) + 7; if (m.t > 50) e.moon = null; } else if (m.st === 'broke') { m.t++; if (m.t > 150) e.moon = null; } else if (m.st === 'fall') m.t++; }
  if (e.dl && !/^(tie|duet)$/.test(e.state)) e.dl.t++; if (e.state === 'tie') e.dl.t++;
  if (e.light) { const l = e.light; l.t++; if (l.up < 1) l.up = min(1, l.up + 1 / 34); }
  for (const o of e.bits) { o.t++; o.vy += 0.34; o.x += o.vx; o.y += o.vy; if (o.y > e.fl - 4) { o.y = e.fl - 4; if (o.vy > 1.6) { o.vy *= -0.35; F.sfx('knock'); } else { o.vy = 0; o.vx = 0; } } } if (e.bits.length) e.bits = e.bits.filter((o) => o.t < o.life);
}

// ---------------------------------------------------------------- drawn
function body(ctx, e, sx, sy, F, A) { const i = F.frame(e); for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy); }
function one(Q, n, x, y, flip = false) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
function frameAt(A, t) { const n = A.frames.length, T = A.dur.reduce((a, b) => a + b, 0); if (A.loop) t %= T; else if (t >= T) return n - 1; for (let i = 0; i < n; i++) { t -= A.dur[i]; if (t < 0) return i; } return n - 1; }
function clipAt(Q, atlas, anim, x, y, f, i) { const { ctx, e, F, cx, cy } = Q, A = F.an({ atlas, kind: e.kind, anim }), a = e.atlas; if (!A) return null; const k = i === undefined ? A.frames.length - 1 : frameAt(A, i); e.atlas = atlas; for (const n of [A.frames[k], ...((A.more && A.more[k]) || [])]) if (n) F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), f < 0, null); e.atlas = a; return [A, k]; }
function floored(Q, fn) { const { ctx, e, cy } = Q; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 4000, round(e.fl - cy)); ctx.clip(); fn(); ctx.restore(); }
// a thread: one px of it, in runs. sag: how far it hangs; hot: how near it is to pulling
function thread(Q, x0, y0, x1, y1, sag, T, w = 1) {
  const { ctx, e, cx, cy } = Q, n = max(2, round(max(abs(x1 - x0), abs(y1 - y0)) / 2)); let rx = null, ry = 0, rh = 0; ctx.fillStyle = T; const steep = abs(y1 - y0) >= abs(x1 - x0);
  for (let i = 0; i <= n; i++) { const u = i / n, b = sag * 4 * u * (1 - u), x = round(x0 - cx + (x1 - x0) * u + (steep ? b * (x1 > x0 ? -0.5 : 0.5) : 0)), y = min(round(e.fl - cy), round(y0 - cy + (y1 - y0) * u + (steep ? 0 : b))); if (steep) { if (x === rx) rh = y - ry + 2; else { if (rx !== null) ctx.fillRect(rx, min(ry, y), w, abs(y - ry) + 1); rx = x; ry = y; rh = 2; } } else { if (rx !== null && y === ry) rh = x - rx; else { if (rx !== null) ctx.fillRect(min(rx, x), ry, abs(x - rx) + 1, w); rx = x; ry = y; rh = 1; } } } if (rx !== null) { if (steep) ctx.fillRect(rx, ry, w, rh); else ctx.fillRect(rx, ry, rh + 1, w); }
}
// the hands above, and the strings from the cross to all the places that there is a string to
const TIES = [['hF', -44], ['knF', -26], ['back', -8], ['crown', 8], ['knN', 26], ['hN', 44]], ORDER = ['hF', 'knF', 'knN', 'back', 'hN', 'crown'];
function strings(Q, frontOf) {
  const { e, F } = Q, h = e.hd;
  if (e.ph === 1) {
    if (!h.on && h.up > HIGH + 20) return; const y = e.fl - h.up; if (h.on && !e.hid && !h.go) for (const [k, s] of TIES) {
      if ((k === 'hF' || k === 'knF' || k === 'back') === !!frontOf) continue; const i = ORDER.indexOf(k); if (e.state === 'wake' ? ['hF', 'knF', 'hN', 'knN', 'crown', 'back'].indexOf(k) >= 6 - e.cut : i < e.cut) continue; const q = hand(e, F, k, [0, -60]), a = h.a * PI / 180, X = h.x + s * e.face * cos(a), Y = y - s * sin(a), hot = e.tug === 'all' || e.tug === k ? (e.tugT >> 1) & 1 ? 2 : 1 : 0, limp = /^(listen|heap|flopUp|fall|splat)$/.test(e.state), L = abs(q[1] - Y); thread(Q, X, Y, q[0], q[1], hot ? 0 : limp ? 16 : min(7, max(0, 80 - L) * 0.1 + 2), hot === 2 ? HOT[2] : hot ? HOT[1] : THREAD[frontOf ? 1 : 0], hot ? 2 : 1);
    }
    if (frontOf && !(e.cur && e.cur.st !== 'fall' && e.cur.k > 0.3 && e.state !== 'part')) one(Q, h.go ? 'hands_go' : 'hands_' + max(0, min(4, round(h.a * e.face / 6.5) + 2)), h.x, y); return;
  }
  // and from his fingers to the king again
  const d = e.dl; if (!frontOf || !d || !d.tied || !d.c || e.hid) return; const A = F.an({ atlas: TWO, kind: e.kind, anim: d.c }); if (!A) return; const k = frameAt(A, d.t); for (const [n, from, dy] of [['hN', 'fN', 0], ['knN', 'fN', 5], ['hF', 'fF', 0], ['knF', 'fF', 5], ['back', 'hF', 8]]) { const q = A[n] && A[n][k]; if (!q) continue; const a = hand(e, F, from, [60, -100]), hot = e.tug === n ? 1 : 0; thread(Q, a[0], a[1] + dy, d.x + q[0] * d.f, e.fl + q[1], hot ? 0 : e.state === 'dragged' ? 5 : 9, hot ? HOT[(e.tugT >> 1) & 1 ? 2 : 1] : THREAD[1], hot ? 2 : 1); }
}
function doll(Q) { const { e } = Q, d = e.dl; clipAt(Q, d.c ? TWO : ONE, d.c || 'heap', d.x, e.fl, d.f, d.c ? d.t : 0); }
// the curtain: twelve pleats from either side
function drape(Q) {
  const { e } = Q, c = e.cur, B = e.bulge, fall = c.st === 'fall', u = c.k * c.k * (3 - 2 * c.k), P = 3 + (PW - 3) * u, put = () => { for (const f of [1, -1]) for (let n = 0; n < PLEATS; n++) { const i = f > 0 ? n : PLEATS - 1 - n; const x = f > 0 ? ARCH[0] + i * P : ARCH[1] - PW - i * P, d = fall ? max(0, c.t - abs(x - e.x) * 0.018) : 0, dy = 0.62 * d * d; if (dy < 300) one(Q, 'pl_' + (u < 0.6 && i < PLEATS - 1 ? 1 : 0) + (f > 0 ? i : PLEATS * 2 - 1 - i) % 3, x, e.fl + dy); } };
  if (fall) floored(Q, put); else put(); if (!B || fall) return; const s = e.state, n = s === 'pokeWind' ? (e.tick > 8 ? 3 : 0) : s === 'poke' ? (e.tick < 12 ? 4 : 0) : s === 'partHold' ? 3 : B.go ? 1 + ((B.t >> 3) & 1) : 0; one(Q, 'feet_' + (B.go ? 1 + ((B.t >> 3) & 1) : 0), B.x, e.fl); { const k = n > 2 ? round((B.x - ARCH[0]) / PW) * 4 : round((B.x - ARCH[0]) * 4 / PW); one(Q, 'bulge_' + n + '_' + k % 12, ARCH[0] + (k >> 2) * PW + PHASE[k & 3], e.fl); }
}
const swanAt = (e) => { const s = e.swan; return [s.x, e.fl + (s.up < 1 ? -s.up * 4.4 : 0) + (s.down || 0) - s.bob, s.f < 0]; };
function behind(Q) {
  const { ctx, e, F, cx, cy } = Q;
  if (e.moon) lune(Q); if (e.swan) floored(Q, () => one(Q, 'swan', ...swanAt(e)));
  if (e.cur && e.cur.st !== 'fall') drape(Q);
  if (e.dl && !(e.dl.c && e.dl.tied)) doll(Q);
  if (e.light) { const l = e.light, up = l.up * l.up * (3 - 2 * l.up); floored(Q, () => one(Q, l.mask ? 'lightMask' : 'light', l.x, e.fl + 1 + (1 - up) * 108)); if (l.on) { const t = F.G.tick || 0, x = round(l.x - cx), y = round(e.fl - 87 - cy), k = (t >> 3) % 3; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [r, a] of [[46, 0.05], [30, 0.07], [16, 0.1]]) { ctx.globalAlpha = a; ctx.fillStyle = '#ffc23c'; for (let j = -r; j < r; j += 4) { const w = round(sqrt(max(0, r * r - j * j))); ctx.fillRect(x - w, y - 4 + j, w * 2, 4); } } ctx.restore(); ctx.fillStyle = '#f47a18'; ctx.fillRect(x - 2, y - 3 - k, 4, 5 + k); ctx.fillStyle = '#ffc23c'; ctx.fillRect(x - 1, y - 5 - k, 2, 6 + k); ctx.fillStyle = '#fff6e0'; ctx.fillRect(x - 1, y - 2, 2, 3); } }
  if (e.yo && e.yo.m === 'lie') one(Q, 'head_' + LIES, e.yo.x, e.fl - SITS[LIES], e.dl ? e.dl.f < 0 : false);
  for (const o of e.bits) if (o.k === 'cross') { const k = o.vy === 0 ? 0 : (o.t >> 2) & 3; one(Q, 'cross_' + k, o.x, min(o.y, e.fl - [4, 34, 47, 34][k])); }
}
// the moon, the rope that it is on, and what is on the other end of the rope
function lune(Q) {
  const { e } = Q, m = e.moon, t = m.t, q = bagAt(e), top = e.fl - 330; if (m.st === 'broke') { const dy = t > 110 ? (t - 110) * 3 : 0; floored(Q, () => { one(Q, 'moonA', m.x - 34, e.fl - 32 + dy, e.face < 0); one(Q, 'moonB', m.x + 30, e.fl - 34 + dy, e.face < 0); }); return; }
  const f = e.face, sat = m.sat || m.st === 'fall', X = (sat ? e.x : m.x) - 12 * f, Y = e.fl - 76 - (sat ? e.air || 0 : 0) - (sat ? 0 : m.air - (SEAT - 60)); if (!sat) m.x += (e.x - m.x) * 0.2; const R = m.st === 'fall' ? null : [[X - 18 * f, Y - 42], [X + 42 * f, Y - 12]]; if (R) for (const r of R) cord(Q, r[0], r[1], X + 12 * f, top, 0, ROPE); one(Q, 'moon', X, Y, f < 0);
  if (m.st === 'fall') { const y = q[1] - min(260, t * t * 0.7); cord(Q, q[0], y, q[0], top, 0, ROPE); one(Q, 'bag_1', q[0], y); } else if (m.st !== 'off' || t < 60) { const y = m.st === 'off' ? q[1] - t * 6 : q[1] - (sat ? 0 : m.air - (SEAT - 60)); cord(Q, q[0], y, q[0], top, 0, ROPE); one(Q, 'bag_' + (m.k > 0 ? (m.k >> 1) & 1 ? 0 : 2 : 1), q[0], y); }
}
function cord(Q, x0, y0, x1, y1, sag, T) { thread(Q, x0 - 1, y0, x1 - 1, y1, sag, T[0], 4); thread(Q, x0, y0, x1, y1, sag, T[1], 2); thread(Q, x0, y0, x1, y1, sag, T[2], 1); }
function before(Q) {
  const { ctx, e, F, cx, cy } = Q, y = e.yo;
  for (const w of e.waves) floored(Q, () => { const d = w.up < -20 ? 44 : w.up < 0 ? -w.up * 2.2 : w.sink ? w.sink * 2.8 : 0; if (w.up < -20 && (w.t >> 2) & 1) { ctx.fillStyle = '#fff6e0'; ctx.fillRect(round(w.x - 24 - cx), round(e.fl - 2 - cy), 48, 2); } one(Q, 'wave_' + w.k, w.x, e.fl + d + (w.up >= 0 ? round(1.6 * sin(w.t * 0.3)) : 0), w.v < 0); });
  if (e.harp) for (const s of e.harp.L) { if (s.t < 0) continue; const x = round(s.x - cx), b = round(e.fl - cy), top = b - 340, L = s.up ? max(0, 340 - s.up * 24) : min(340, s.t * 44), y1 = s.up ? top + L : top + L; if (s.v < 2) { ctx.fillStyle = s.v ? HOT[(e.harp.t >> 1) & 1 ? 2 : 1] : THREAD[1]; ctx.fillRect(x + (s.v ? (e.harp.t & 2 ? 1 : 0) : 0), top, s.v ? 2 : 1, y1 - top); } else for (let j = 0; j < 340; j += 5) { const A = 10 * sin(PI * j / 340 * 3) * cos(e.harp.t * 1.9); ctx.fillStyle = HOT[1]; ctx.fillRect(x - round(A) - 1, top + j, 3, 5); ctx.fillStyle = HOT[2]; ctx.fillRect(x + round(A) - 1, top + j, 2, 5); } if (!s.up && s.t >= 8) one(Q, 'eye', s.x, e.fl + 1); }
  if (y && !y.far) skull(Q);
}
function skull(Q) {
  const { ctx, e, F, cx, cy } = Q, y = e.yo;
  if (y && y.m !== 'lie' && !(e.ph < 2)) {
    const h = y.m === 'loose' ? null : y.m === 'hang' ? holds(e, F) : hand(e, F, y.m === 'yo' || y.m === 'dog' ? 'hN' : 'fN', [54, -78]), up = /^(hang|aim)$/.test(y.m) || (y.m === 'toss' && y.t < 20); if (h && y.m !== 'wind') thread(Q, h[0], h[1], up ? y.x : y.x, up ? y.y - 31 : y.y, 0, THREAD[2], y.m === 'round' ? 2 : 1); if (y.m === 'round' && y.t > TELL.round) { ctx.fillStyle = '#d8cab0'; for (let i = 3; i < 15; i++) { const a = y.a - i * 0.09, r = y.r; ctx.fillRect(round(e.x + cos(a) * r * e.face - cx) - 1, round(e.fl - 62 + sin(a) * r * 0.08 - cy) - 1, i < 8 ? 3 : 2, i < 8 ? 3 : 2); } }
    one(Q, up ? 'hang_' + (y.m === 'hang' ? y.i : 1) : 'head_' + (y.i & 7), y.x, y.y, e.face < 0);
  }
}
// a round of light on the boards, and the way that it comes
function limelight(Q) {
  const { ctx, e, cx, cy } = Q, s = e.spot, x = round(s.x - cx), y = round(e.fl - cy), r = s.lock ? 32 : 28 + round(3 * sin(s.t * 0.2)), on = s.off ? max(0, 1 - s.off / 26) : min(1, s.t / 10); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const c = s.lock ? '#ffc23c' : '#fff3a8'; ctx.fillStyle = c;
  for (const [k, a] of [[1, 0.1], [0.7, 0.08]]) { ctx.globalAlpha = a * on * (s.lock && (e.tick >> 2) & 1 ? 1.5 : 1); for (let j = 0; j < 320; j += 4) { const w = round((r * k) * (1 - j / 420)); ctx.fillRect(x - w + round(j * 0.12), y - j - 4, w * 2, 4); } }
  ctx.globalAlpha = 0.34 * on; for (let j = -5; j <= 5; j++) { const w = round(r * sqrt(max(0, 1 - (j / 6) ** 2))); ctx.fillRect(x - w, y + j - 1, w * 2, 1); } ctx.restore();
}

export default lean(boss, { atk: (e) => ATK.has(e.state), reel: (e) => REEL.test(e.state), hide: 0.06, open: 40, hugN: 100, floor: (e) => e.fl, glint: (e) => [e.x + e.face * ({ heap: 10, dragged: 40, bowed: 34, flat: -20 }[e.state] || 0), e.fl - ({ heap: 74, dragged: 56, bowed: 128, flat: 76, tangle: 158, splat: 150 }[e.state] || (e.ph > 1 ? 160 : 150))] });
