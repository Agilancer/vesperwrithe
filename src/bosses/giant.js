// A lord of the Black Procession: The Unburied Giant (approach_6, the hall under the castle road). Art: tools/art/bosses/procession_39.mjs -> atlases boss_procession_39 (his hand)
// and boss_procession_39_two (his face, the wall in front of it, and what comes loose).
// A boss module: see the contract at the top of src/bosses/index.js. He is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in his place).
//
// When the castle road was laid there was a hollow under it, and a giant sitting in the hollow. They asked him whether he would mind it on his shoulders for a day or two, till it had set. He did not mind.
// Then they built the wall. That was four hundred years ago. He can get his hands out by the drain, as far as the wrist, and they have been company for one another. One of them is a little man; he has shoes.
// There is a goose. There is a game that he plays against himself, and loses. There is a hole in the wall, and somebody drew the sun round it once, and he puts his eye to it: somebody has come in at the door.
// He is not used to people. He does not know how hard he pats.
// His skin is as thick as a door (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing he has done, and whenever something has gone wrong for him.
//   The kick       the little man takes a run at it. Step back, or over it. His boot comes off, and goes farther than he meant (duck), and he has to hop after it. A blade can knock it on farther
//   The goose      honks; snaps, twice, at the height of a man's hat (duck); and pecks (step back). It thinks that it has got something, and chews it
//   There, there   a hand over Straker's head, and down, and again. Walk out from under. Then it lies there, pleased, and drums its fingers
//   Marbles        along the floor (jump), or at the height of his head (duck). The last one comes back off the wall (jump), and raps him on the knuckles
//   Shut           (his guard) a fist. No blade does anything to it. A heavy blow on the knuckles does, or a kick from the air: it flies open, and it stings. Left alone it thumps
// At half his life he takes hold of the wall with both hands. Be at one end of the hall. Then he can see out.
//   The game       rock, paper, scissors, both hands, on three. Whoever wins goes and gets the other: the rock along the floor (jump), the scissors at the height of a hat (duck), the paper down on top of the
//                  rock (be somewhere else). Whoever loses sulks
//   Four hundred years of dust, and the wall has come down in it. Ah. Ah. Be off to one side. After it his chin is on the floor
//   Let me see you his hand, held out along the floor. Step up on it, and he lifts Straker to his face, and he has never seen anybody so close; and there is his nose. Off again before he shuts the hand.
//                  If nobody comes to it, it comes to them
//   Where is he    (his guard) both hands over his face, and he is not there. A heavy blow, or a kick, and he is. Left alone he does the other half of it himself
//   The kick, the goose, and there, there, as before
// Dying, the little man thinks that he will go for a walk, now that there is a door. He gets some way. Then he sits down, and puts his shoes side by side. The hand is there afterwards, open. It is a step.
import { lean, own, his, struck, blow } from './openings.js';
const { abs, sign, min, max, round, floor, sin, cos, PI } = Math;

const ONE = 'boss_procession_39', TWO = 'boss_procession_39_two', FIELD = { room: 'approach_6', x: 60, y: 23, x0: 49, x1: 78 };
// the hall as it is painted (tools/art/phobos/giantwork.mjs): its ends, the middle of it, and the drain, which is the way his arms come: an arm has to have dark behind it
export const WALL = [784, 1264], MID = 1024, DRAIN = [804, 1244];
const LO = 852, HI = 1196, FAR = 100, HALF = 0.5, V = 46 / 48, SEAT = [898, 1150];
// how long each tell is held (ticks), and what each blow is of his attack
export const TELL = { kick: 22, snap: 24, snap2: 18, peck: 28, pat: 48, pat2: 42, lo: 20, hi: 20, next: 12, thump: 36, wall: 84, game: 34, slap: 40, itch: 86, close: 32, scoop: 14, boo: 66 };
const DMG = { kick: 1.06, boot: 0.66, snap: 1.04, peck: 1.1, pat: 1.12, mar: 0.84, thump: 1.12, wall: 1.12, rock: 1.06, scis: 1.06, slap: 1.12, choo: 1.1, close: 1.1, scoop: 1.04, boo: 1.1 };
const OPEN = { chew: 88, lie: 84, sting: 90, rap: 70, lose: 90, daze: 96, boo: 44, aloft: 108 };
const GOT = 0.55;   // a blow that found him costs the lord little: it is the man who was not there who gets the whole of the opening
const SHOT = { l: [46, 8], h: [41, 50] };   // where a marble is, on the end of his thumb: [ahead, up]
const TUG = [2, 4, 8];   // how far the wall gives to each pull at it
const LAID = 22, UP = 76;   // how high his palm is, laid on the floor, and how far he lifts it
const STONE = ['#5d556c', '#8a8194', '#b9b0b4'], DUST = ['#6e6276', '#a89a92', '#d8cab0'];
const ATK = new Set(['listen', 'wake', 'sink', 'kickWind', 'kickHold', 'kick', 'gooseUp', 'snapWind', 'snapHold', 'snap', 'peckWind', 'peckHold', 'peck', 'palmUp', 'patHold', 'pat', 'patUp', 'loWind', 'loHold', 'loGo', 'hiWind', 'hiHold', 'hiGo', 'await',
  'fistIn', 'fist', 'thumpWind', 'thumpHold', 'thump', 'sprung', 'grab', 'haul', 'look', 'gameUp', 'count', 'show', 'play', 'itch', 'choo', 'offer', 'held', 'lift', 'closeWind', 'close', 'cupOff', 'lower', 'scoopWind', 'scoopHold', 'scoop', 'cover', 'hid', 'booWind', 'boo', 'flung', 'dressed']);
const REEL = /^(hop|bootOn|chew|lie|sting|lose|daze|aloft)$/, MAN = /^(wait|turn|recover|rise|kickWind|kickHold|kick|hop|bootOn|sink)$/;

const boss = {
  area: 'procession_39', id: 'procession_39', name: 'The Unburied Giant', pages: [TWO], field: FIELD, remains: true, tall: 132,
  hp: 900, atk: 11, def: 2, xp: 120, gold: [40, 70], w: 56, h: 116, touch: 0, armour: true, weak: ['crush'], resist: [], gentle: true, bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'listen', tick: 0, cd: 60, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, face: -1, air: 0, hid: 0, hs: [], mar: [], bits: [], boot: null, falls: null, crack: -1, rune: null, then: '', look: null, bow: 0, lean: 0, gust: -1, pull: 0, shots: [], sinceGuard: 0, n: 0, moves: 0, deck: null });
    F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; e.atlas = ONE; e.anim = 'death'; e.at = 9999; e.face = 1; e.x = 968; step(e); see(e, 'end', 9999, 2); } else play(e, F, 'listen');
    setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n), two = e.ph > 1; e.lf = fr; e.newly = false;
    loose(e, F); setBox(e, F); e.sinceGuard++;
    if (e.thrown > 0) e.thrown--; if (e.thrown > 0 || p.state === 'hurt') { const x = max(WALL[0] + 10, min(WALL[1] - 8, p.x)); if (x !== p.x) { p.x = x; p.vx = 0; } }   // knocked over, he is not thrown out of the hall
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && /^(wait|recover)$/.test(e.state) && F.need(TWO)) change(e, F, 'wall');
    switch (e.state) {
      // ---- he is asleep, and the shoes have been put by. Somebody has come in at the door
      case 'listen': if (at('twitch')) F.sfx('sigh'); if (ad < 226 || e.tick > 420 || e.hp < e.hpMax) { go(e, F, 'wake'); see(e, 'wide', 60); } break;
      case 'wake': if (at('hears')) F.sfx('gasp'); if (at('up')) F.sfx('creak'); if (at('boot') || at('shoe')) F.sfx('step'); if (at('tall')) F.sfx('squeal'); if (F.done(e)) { e.x = clampX(e.x + e.face * 38); wait(e, F, 14); } break;
      case 'wait': {
        if (dx * e.face < -22) { go(e, F, 'turn'); break; } const seen = F.seen(e, 60), pin = p.x < WALL[0] + 80 || p.x > WALL[1] - 80, want = !seen || ad > 140 ? 1 : ad < (pin ? 120 : 66) ? -1 : 0, x = e.x + e.face * want * V;   // (with a man against the wall he gives ground)
        if (want && x > LO && x < HI) { e.x = x; if (e.anim !== 'walk') play(e, F, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) F.sfx('step'); } else if (e.anim !== 'idle') play(e, F, 'idle'); if (e.anim === 'idle' && at('tap')) F.sfx('tick');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('step'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, max(e.cd, 4)); } break;
      // back into the dark, and out of it as something else. (He thinks that nobody can see that part.)
      case 'sink': if (F.done(e)) enter(e, F, e.then); break;
      case 'rise': if (first && fr === 0) F.sfx('step'); if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the kick
      case 'kickWind': if (e.tick === 1) F.sfx('squeal'); if (e.tick > 6 && ad > 84) slide(e, e.face * 1.4); if (F.done(e)) hold(e, F, 'kick', 'tipI'); break;
      case 'kickHold': if (e.hold > 9 && ad > 72) slide(e, e.face * 1.6); if (--e.hold <= 0) { go(e, F, 'kick'); F.sfx('swingHeavy'); } break;
      case 'kick': {
        const k = K(e, F, 'hit'); if (fr <= k) slide(e, e.face * 3); if (fr === k) hitWith(e, F, [8, -56, 62, 56], 'kick');
        if (at('off')) { e.boot = { x: e.x + e.face * 62, y: e.fl - 50, vx: e.face * (e.hitOnce ? 3 : 4.6), vy: -2.2, t: 0, st: 'fly', hit: e.hitOnce, n: 0 }; F.sfx('slip'); if (two) see(e, 'awe', 40, 1); } if (at('land')) { F.sfx('step'); F.spawnFx('dust', e.x, e.fl - 2); } if (F.done(e)) go(e, F, 'hop'); break;
      }
      // after it, on the one foot
      case 'hop': {
        const b = e.boot; if (!b || e.tick > 260) { e.boot = null; go(e, F, 'bootOn'); break; } const d = b.x - e.face * 24 - e.x; if (at('thud')) { F.sfx('step'); F.spawnFx('dust', e.x, e.fl - 2); }
        if (b.st === 'lie' && abs(d) < 7 && e.tick > 54) { e.boot = null; go(e, F, 'bootOn'); F.sfx('squelch'); break; } if (d * e.face < -30 && b.st === 'lie') e.face = -e.face; else if (fr >= 1 && fr <= 3 && abs(d) > 2) slide(e, sign(d) * min(1.9, abs(d)), 1); break;
      }
      case 'bootOn': if (at('in')) F.sfx('knock'); if (at('stamp')) { F.sfx('thud'); F.shake(1); } if (F.done(e)) after(e, F, 1); break;

      // ================================================================ the goose
      case 'gooseUp': if (at('honk')) honk(e, F); if (F.done(e)) { e.n = 0; go(e, F, 'snapWind'); } break;
      case 'snapWind': reachFor(e, 122, 1.5); if (F.done(e)) { hold(e, F, 'snap', 'tipM', 'glint', e.n || two ? TELL.snap2 : TELL.snap); } break;
      case 'snapHold': if (e.hold > 9) reachFor(e, 122, 1.8); if (--e.hold <= 0) { go(e, F, 'snap'); F.sfx('swingHeavy'); } break;
      case 'snap': if (fr === K(e, F, 'hit')) hitWith(e, F, [48, -86, 122, 46], 'snap'); if (at('hit')) { F.sfx('knock'); F.shake(2); } if (F.done(e)) { if (++e.n < 2) go(e, F, 'snapWind'); else go(e, F, 'peckWind'); } break;
      case 'peckWind': if (e.tick === 1) honk(e, F); reachFor(e, 78, 2); if (F.done(e)) { hold(e, F, 'peck', 'tipM', 'heavy'); e.mark = F.rune(e.x + e.face * 76, e.fl, TELL.peck, { w: 60 }); } break;
      case 'peckHold': if (e.hold > 14) reachFor(e, 78, 2); if (e.mark) e.mark.x = e.x + e.face * 76; if (--e.hold <= 0) { go(e, F, 'peck'); F.sfx('swingHeavy'); } break;
      case 'peck': if (fr === K(e, F, 'hit')) hitWith(e, F, [40, -84, 60, 84], 'peck'); if (at('hit')) { F.sfx('slam'); F.shake(6); F.freeze(3); F.spawnFx('dust', e.x + e.face * 78, e.fl - 2); F.debris(e.x + e.face * 80, e.fl - 6, 6, STONE); } if (F.done(e)) open(e, F, 'chew', OPEN.chew); break;
      case 'chew': if (first && fr % 2) F.sfx('knock'); if (--e.hold <= 0) go(e, F, 'gooseDown'); break;
      case 'gooseDown': if (at('honk')) honk(e, F); if (F.done(e)) up(e, F); break;

      // ================================================================ there, there
      case 'palmUp': if (e.tick === 1) F.sfx('sigh'); if (F.done(e)) hover(e, F); break;
      case 'patHold': { const lock = 32, q = e.hold > lock ? p.x : e.at0; if (e.hold === lock) e.at0 = e.x; if (e.hold > lock) { const x = e.x + max(-2.6, min(2.6, (q - e.x) * 0.3)); if (reachable(x, e.face)) e.x = x; } if (e.mark) e.mark.x = e.x; if (--e.hold <= 0) { go(e, F, 'pat'); F.sfx('swingHeavy'); } break; }
      case 'pat': if (fr === K(e, F, 'hit')) hitWith(e, F, [-60, -42, 124, 42], 'pat'); if (at('hit')) { F.sfx('slam'); F.shake(7); F.freeze(3); for (const x of [-48, -16, 16, 48]) F.spawnFx('dust', e.x + x, e.fl - 2); if (two) see(e, 'glee', 26); } if (F.done(e)) { if (++e.n < 2) go(e, F, 'patUp'); else open(e, F, 'lie', OPEN.lie); } break;
      case 'patUp': if (F.done(e)) hover(e, F); break;
      case 'lie': if (at('drum')) F.sfx('knock'); if (--e.hold <= 0) go(e, F, 'lieOff'); break;
      case 'lieOff': if (F.done(e)) up(e, F); break;

      // ================================================================ marbles
      case 'loWind': case 'hiWind': if (F.done(e)) { const m = e.state.slice(0, 2); hold(e, F, m, 'kn', 'glint', e.n ? TELL.next : TELL[m]); } break;
      case 'loHold': case 'hiHold': if (--e.hold <= 0) { go(e, F, e.state.slice(0, 2) + 'Go'); F.sfx('ting'); } break;
      case 'loGo': case 'hiGo': {
        const lo = e.state === 'loGo', q = SHOT[e.state[0]]; if (at('hit')) { const last = e.n >= e.shots.length - 1; e.mar.push({ x: e.x + e.face * q[0], y: e.fl - q[1], vx: e.face * (last ? 6.2 : 5), vy: 0, lo, last, t: 0, hit: 0 }); F.sfx('knock'); } if (F.done(e)) { if (++e.n < e.shots.length) go(e, F, e.shots[e.n] + 'Wind'); else go(e, F, 'await', 'lie'); } break;
      }
      // he waits to see how far it went
      case 'await': if (at('drum')) F.sfx('knock'); if (!e.mar.some((m) => m.last) || e.tick > 200) { if (e.rapped) { e.rapped = 0; F.sfx('knock'); F.sfx('squeal'); F.freeze(4); F.shake(3); F.spawnFx('spark', e.x + e.face * 50, e.fl - 12); go(e, F, 'sprung'); e.then = 'rap'; } else go(e, F, 'lieOff'); } break;

      // ================================================================ shut
      case 'fistIn': e.openT = 0; if (at('shut')) { F.sfx('clank'); F.sfx('thud'); } if (F.done(e)) { go(e, F, 'fist'); e.hold = 160; e.pecks = 0; } break;
      case 'fist': if (at('knock') || at('knock2')) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 14, e.fl - 2); } if (ad > 54 && reachable(e.x + e.face * 0.5, e.face)) e.x += e.face * 0.5; if (--e.hold <= 0 || e.pecks >= 5) go(e, F, 'thumpWind'); break;
      case 'thumpWind': if (F.done(e)) { hold(e, F, 'thump', 'palm', 'heavy'); e.mark = F.rune(e.x - e.face * 8, e.fl, TELL.thump, { w: 68 }); } break;
      case 'thumpHold': if (e.hold > 22) { const x = e.x + max(-3, min(3, p.x + e.face * 8 - e.x)); if (reachable(x, e.face)) e.x = x; } if (e.mark) e.mark.x = e.x - e.face * 8; if (--e.hold <= 0) { go(e, F, 'thump'); F.sfx('swingHeavy'); } break;
      case 'thump': if (fr === K(e, F, 'hit') && e.tick < 6) hitWith(e, F, [-42, -58, 68, 58], 'thump'); if (at('hit')) { F.sfx('slam'); F.shake(9); F.freeze(4); for (const x of [-42, -8, 26]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); F.debris(e.x, e.fl - 6, 8, STONE); } if (F.done(e)) { const got = e.hitOnce; go(e, F, 'sprung'); e.then = got ? 'sore' : 'rap'; } break;
      case 'sprung': if (at('open')) F.sfx('howl'); if (F.done(e)) { const w = e.then; go(e, F, 'sting'); e.hold = w === 'sore' ? 40 : w === 'rap' ? OPEN.rap : OPEN.sting; } break;
      case 'sting': if (at('shake')) F.sfx('squeal'); if (--e.hold <= 0) go(e, F, 'stingOff'); break;
      case 'stingOff': if (F.done(e)) up(e, F); break;

      // ================================================================ the wall
      case 'grab': if (e.tick === 11) { F.sfx('slam'); F.shake(4); } if (e.tick >= 16) { e.state = 'haul'; e.tick = 0; for (const h of e.hs) set(h, 'grip'); F.telegraph(e, 'heavy', TELL.wall, { hold: false }); e.mark = F.rune(MID, e.fl, TELL.wall + LANDS + 4, { w: 268 }); } break;
      case 'haul': {
        const n = min(2, floor(e.tick / 28)), k = e.tick % 28; if (k === 0) for (const h of e.hs) set(h, 'pull'); if (k === 1) F.sfx('groan'); const d = TUG[n]; e.pull = k < 3 ? (n ? TUG[n - 1] * 0.5 : 0) : k < 7 ? d * (k - 2) / 4 : k < 19 ? d - (k & 2 ? 1 : 0) : d * (1 - (k - 18) / 20); for (const h of e.hs) h.air = -round(e.pull);
        if (k === 7) { e.crack = n; F.sfx('smash'); F.shake(3 + n * 2); F.freeze(2); F.debris(MID + F.irnd(-80, 80), e.fl - F.irnd(90, 220), 6 + n * 3, STONE); } if (e.tick % 6 === 0) { F.debris(MID + F.irnd(-110, 110), e.fl - 230, 1, STONE); F.shake(1 + n); }
        if (e.tick >= TELL.wall) { e.ph = 2; e.crack = -1; e.pull = 0; e.falls = { t: 0, done: {} }; for (const h of e.hs) set(h, 'torn'); F.sfx('slam'); F.sfx('smash'); F.sfx('rise'); F.shake(12); F.freeze(5); go(e, F, 'look', 'idle'); see(e, 'squint', 150); } break;
      }
      // there is a room. There is a light in it. It takes him a little time
      case 'look': for (const h of e.hs) h.air = -round(6 + 0.21 * e.tick * e.tick); if (e.tick === 24) e.hs = []; if (e.tick >= LANDS && e.tick < 44) zap(e, F, [MID - 132, e.fl - 90, 264, 90], 'wall', MID); if (e.tick === 86) { see(e, 'awe', 60); F.sfx('gasp'); } if (e.tick > 118) up(e, F, MID + (p.x > MID ? -90 : 90)); break;

      // ================================================================ the game
      case 'gameUp': if (e.tick === 1) see(e, 'hm', 200); if (e.tick >= 17) { e.state = 'count'; e.tick = 0; e.n = 0; for (const h of e.hs) set(h, 'count'); } break;
      case 'count': if (e.tick % 26 === 14) { F.sfx('thud'); F.shake(1); e.n++; } if (e.n >= (e.again ? 2 : 3) && e.tick % 26 === 19) deal(e, F); break;
      case 'show': if (e.tick >= TELL.game) { if (e.win) { e.state = 'play'; e.tick = 0; const w = e.win; if (w.has === 'rock') set(w, 'rockRun'); else if (w.has === 'scissors') { set(w, 'scisRun'); } else { set(w, 'patHold'); w.x0 = w.x; e.mark = F.rune(e.lose.x, e.fl, TELL.slap, { w: 128 }); } F.sfx('dash'); } else { e.again = 1; e.state = 'count'; e.tick = 0; e.n = 0; for (const h of e.hs) set(h, 'count'); F.sfx('squeal'); } } break;
      case 'play': game(e, F); break;
      case 'lose': if (at('sigh')) { F.sfx('sigh'); if (e.hold > 40) see(e, 'glum', 60, 1); } if (--e.hold <= 0) go(e, F, 'handOff'); break;
      case 'handOff': if (F.done(e)) up(e, F); break;

      // ================================================================ four hundred years of dust
      case 'itch': {
        const t = e.tick, T = TELL.itch; if (t === 1) { see(e, 'ah', T, 0); F.sfx('gasp'); F.telegraph(e, 'heavy', T, { hold: false, socket: true, tip: [0, -132] }); F.rune(MID, e.fl, T, { w: 214 }); } if (t === 30) { e.look.i = 1; F.sfx('gasp'); } if (t === 58) { e.look.i = 2; F.sfx('gasp'); } if (t % 5 === 0) e.bits.push({ k: 'mote', x: MID + F.irnd(-130, 130), y: e.fl - F.irnd(20, 90), t: 0, life: 40 });
        if (t > 30 && p.onGround && abs(p.x - MID) < 170 && abs(p.x - MID) > 8) p.x += sign(MID - p.x) * 0.3; if (t >= T) { e.state = 'choo'; e.tick = 0; e.gust = 0; e.hitOnce = false; see(e, 'choo', 40, 0); F.sfx('raspberry'); F.sfx('slam'); F.shake(11); F.freeze(4); for (let i = -3; i <= 3; i++) F.spawnFx('dust', MID + i * 34, e.fl - 2); } break;
      }
      case 'choo': e.gust = e.tick; if (e.tick >= 1 && e.tick < 14) zap(e, F, e.tick < 4 ? [MID - 48, e.fl - 104, 96, 56] : [MID - 98, e.fl - 74, 196, 74], 'choo', MID, 5);   /* (it has to get down to the floor first) */ if (e.tick === 12) e.look.i = 1; if (e.tick >= 24) { e.gust = -1; daze(e, F, OPEN.daze * (e.hitOnce ? GOT : 1), 'sniff'); } break;
      // his chin is on the floor
      case 'daze': e.bow = min(38, e.bow + 5); if (e.bow === 38 && !e.bumped) { e.bumped = 1; F.sfx('thud'); F.shake(4); for (const x of [-40, 40]) F.spawnFx('dust', MID + x, e.fl - 2); } if (e.tick % 50 === 34) F.sfx('groan'); if (--e.hold <= 0) { e.bumped = 0; e.state = 'dressed'; e.tick = 0; see(e, 'wince', 20); } break;
      case 'dressed': e.bow = max(0, e.bow - 3); if (e.tick >= 14) up(e, F, MID + (p.x > MID ? -80 : 80)); break;

      // ================================================================ let me see you
      case 'offer': if (at('laid')) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 40, e.fl - 2); if (e.ph < 3) e.ph = 3; } if (F.done(e)) { go(e, F, 'held'); e.hold = 130; e.high = 0; decked(e, 0); } break;
      case 'held': decked(e, 0); if (at('beckon')) see(e, 'wide', 30); if (on(e, p)) { if (++e.stood > 5) { go(e, F, 'lift'); F.sfx('rise'); see(e, 'awe', 50, 0); } } else e.stood = 0; if (--e.hold <= 0) { e.deck = null; go(e, F, 'scoopWind'); star(e, F, 'heavy', 16 + TELL.scoop, 'tipM'); see(e, 'hm', 60); } break;
      case 'lift': { const u = min(1, e.tick / 44), k = u * u * (3 - 2 * u); decked(e, round(UP * k), p); if (e.tick >= 48) { go(e, F, 'aloft'); e.hold = OPEN.aloft; e.off = 0; see(e, e.face > 0 ? 'near_r' : 'near_l', 999); } break; }
      case 'aloft': decked(e, UP, p); if (e.tick % 60 === 20) F.sfx('sigh'); e.off = on(e, p) || p.y < e.fl - UP - 4 ? 0 : (e.off || 0) + 1; if (e.off > 26) { drop(e, F); see(e, 'glum', 60, 0); break; } if (--e.hold <= 0) { { const w = e.deck; go(e, F, 'closeWind'); e.deck = w; } star(e, F, 'heavy', TELL.close, 'tipL'); F.sfx('creak'); } break;
      case 'closeWind': decked(e, UP, p); if (e.tick >= TELL.close) { const w = e.deck; go(e, F, 'close'); e.deck = w; } break;
      case 'close': if (fr < K(e, F, 'hit')) decked(e, UP, p); if (at('hit')) { const got = abs(p.x - e.x) < 50 && p.y <= e.fl - UP - 10 && p.y > e.fl - UP - 74; e.deck = null; F.sfx('clank'); F.sfx('thud'); if (got && !p.dead) { F.hurt(share(e, F, 'close'), e.x); e.hitOnce = true; } else see(e, 'glum', 60, 0); } if (F.done(e)) drop(e, F); break;
      case 'lower': if (F.done(e)) go(e, F, 'cupOff', 'cupOff'); break;
      case 'cupOff': if (F.done(e)) up(e, F); break;
      case 'scoopWind': if (F.done(e)) { e.state = 'scoopHold'; e.hold = TELL.scoop; } break;
      case 'scoopHold': if (--e.hold <= 0) { go(e, F, 'scoop'); F.sfx('swingHeavy'); } break;
      case 'scoop': { const k = K(e, F, 'hit'); if (fr <= k) { const x = e.x + e.face * 6; if (x > 850 && x < 1198) e.x = x; } if (fr === k) hitWith(e, F, [4, -78, 90, 78], 'scoop'); if (at('hit')) { F.sfx('grind'); F.shake(3); } if (F.done(e)) { const got = e.hitOnce; go(e, F, 'lose'); e.hold = OPEN.lose * (got ? GOT : 0.8); } break; }

      // ================================================================ where is he?
      case 'cover': e.openT = 0; if (e.tick === 1) F.sfx('squeal'); if (e.tick >= 19) { e.state = 'hid'; e.tick = 0; e.hold = 180; e.pecks = 0; for (const h of e.hs) set(h, 'hid'); } break;
      case 'hid': if (e.tick % 86 === 46) { F.sfx('bubble'); } if (--e.hold <= 0 || e.pecks >= 5) { e.state = 'booWind'; e.tick = 0; F.telegraph(e, 'heavy', TELL.boo, { hold: false, socket: true, tip: [0, -190] }); F.rune(MID, e.fl, TELL.boo, { w: 248 }); F.sfx('gasp'); } break;
      case 'booWind': if (e.tick % 8 === 0) F.shake(1); if (e.tick >= TELL.boo) { e.state = 'boo'; e.tick = 0; e.hitOnce = false; for (const h of e.hs) set(h, 'flung'); see(e, 'boo', 60); F.sfx('howl'); F.sfx('slam'); F.shake(11); F.freeze(5); } break;
      case 'boo': if (e.tick >= 1 && e.tick < 10) zap(e, F, [MID - 116, e.fl - 96, 232, 96], 'boo', MID, 5); if (e.tick === 29) e.hs = []; if (e.tick >= 34) { see(e, 'glee', 40, 1); daze(e, F, e.hitOnce ? 20 : OPEN.boo, 'glee'); } break;
      case 'flung': if (e.tick === 24) e.hs = []; if (e.tick >= 26) daze(e, F, OPEN.daze, 'bop'); break;

      case 'recover': if (--e.hold <= 0) after(e, F); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && p && /^(fist|thumpWind|thumpHold|hid|booWind)$/.test(e.state)) {
      if (a.cls === 'heavy' || F.G.byHeel) {
        F.sfx('smash'); F.shake(6); F.freeze(6); F.spawnFx('spark', p.x + p.face * 24, p.y - 30); if (e.mark) { e.mark.t = e.mark.n; e.mark = null; }
        if (/^(hid|booWind)$/.test(e.state)) { e.state = 'flung'; e.tick = 0; for (const h of e.hs) set(h, 'flung'); see(e, 'awe', 26, 1); F.sfx('squeal'); } else { go(e, F, 'sprung'); e.then = ''; }
      } else { e.pecks = (e.pecks || 0) + 1; F.sfx('thud'); if (!p.dead && p.onGround) { p.vx = sign(p.x - e.x || 1) * 3.2; e.thrown = max(e.thrown || 0, 20); } }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the wall comes down before he can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.t - (e.shed || 0) > 8) { e.shed = e.t; e.sore = 14; F.debris(p ? p.x + p.face * 30 : e.x, e.box[1] + e.box[3] * 0.5, 2, DUST); if (e.t - (e.cried || 0) > 40) { e.cried = e.t; F.sfx('groan'); } } }
  },

  // behind everything in the hall: the wall, and what is behind the wall (drawFoesBack in src/foes.js)
  back(ctx, e, sx, sy, F) { if (!F.need(TWO) || F.an({ atlas: TWO, kind: e.kind, anim: 'breach' }) === undefined) return; const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }; if (e.ph > 1 && !(e.falls && e.falls.t < SLIP)) within(Q); else peep(Q); if (e.state === 'remains') { const A = F.an(e); arms(Q, 0); if (A) body(ctx, e, sx, sy, F, A); } },   // (afterwards his hand is a part of the hall, and whoever is about stands in front of it)
  draw(ctx, e, sx, sy, F) {
    if (e.state === 'remains') return; const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }, rim = !!e.outline, A = F.an(e); if (!A) return;
    const two = e.ph > 1, low = e.hs.some((h) => h.air < 0); if (low) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 4000, round(e.fl - Q.cy)); ctx.clip(); } if (!rim) arms(Q, 0); for (const h of e.hs) hand(Q, h, two ? 1 : 0); if (!e.hid && !(two && tucked(A, F.frame(e)))) body(ctx, e, sx, sy - round(e.air || 0), F, A); if (low) ctx.restore(); if (!rim) before(Q);
  },
  // what comes down in front of him
  front(ctx, e, sx, sy, F) { if (!e.falls && e.gust < 0) return; const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }; if (e.gust >= 0) one(Q, 'gust_' + min(4, e.gust >> 2), MID, e.fl + 1); if (e.falls) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 4000, round(e.fl - Q.cy)); ctx.clip(); falling(Q); ctx.restore(); } },

  die(e, F) {
    const was = e.hid ? MID : e.x, man = !e.hid && MAN.test(e.state); F.lordFalls(e); Object.assign(e, { next: null, hitOnce: true, hs: [], mar: [], boot: null, hid: 0, gust: -1, pull: 0, deck: null, mark: null, state: 'dying', dt: 0, vx: 0, lf: -1, newly: true, harmless: true, air: 0, x: man ? max(LO, min(HI, was)) : was < MID ? 930 : 968, face: 1 }); if (e.ph < 2) e.ph = 2; play(e, F, man ? 'death' : 'rise', 1); F.shake(8);   // (whatever his hand was being, it is the little man who goes)
    F.sfx('groan'); see(e, 'glum', 9999, 0);
    e.toX = max(912, min(1090, e.x)); return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; e.x += max(-4, min(4, (e.toX - e.x) * 0.2)); e.bow = max(0, e.bow - 2); const fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false; loose(e, F); if (e.anim === 'rise') { if (F.done(e)) play(e, F, 'death', 1); return; }
    if (at('step') || at('step2')) F.sfx('step'); if (at('looks')) { see(e, 'end', 9999, 0); F.sfx('sigh'); } if (at('sits')) F.sfx('thud'); if (at('down')) { F.sfx('step'); F.spawnFx('dust', e.x, e.fl - 2); } if (at('shoes')) { F.sfx('knock'); see(e, 'end', 9999, 1); } if (at('open')) { F.sfx('sigh'); see(e, 'end', 9999, 2); }
    if (fr >= K(e, F, 'open') && F.done(e)) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; step(e); }
  },
};

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], w = dx * e.face, two = e.ph > 1, add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  add('kick', w > 20 && ad < 220 ? (two ? 1.6 : 3) : 0.4); add('goose', two ? 2 : 2.8); add('pat', two ? 2 : 2.6);
  if (!two) { add('marbles', 2.6); add('guard', e.sinceGuard > 900 ? 2 : 0); } else { add('game', 3); add('sneeze', 2.6); add('see', 2.8); add('guard', e.sinceGuard > 900 ? 2.4 : 0); if (++e.moves === 2) { L.length = 0; L.push(['see', 1]); } }   // (he asks for it himself, the second thing he does)
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; start(e, F, k); return; } }
}
function start(e, F, k) { if (k === 'kick') go(e, F, 'kickWind'); else change(e, F, k); }
function change(e, F, k) { go(e, F, 'sink'); e.then = k; F.sfx('slip'); }
// it comes out again somewhere else: where it is wanted, with its arm the way the drain is
function enter(e, F, k) {
  const p = F.p, in_ = p.x < MID ? -1 : 1;   // (his arm to the middle of the hall, his fingers to the end of it that Straker is at)
  if (k === 'goose') { const L = [1, -1].map((f) => [f, p.x - f * 126]).filter(([, x]) => x > 846 && x < 1202); const [f, x] = L.length > 1 ? L[F.irnd(0, 1)] : L[0] || [in_, MID - in_ * 40]; e.face = f; e.x = x; go(e, F, 'gooseUp'); return; }
  if (k === 'pat') { e.face = in_; e.x = room(p.x, in_); e.n = 0; go(e, F, 'palmUp'); return; }
  if (k === 'marbles') { e.face = in_; e.x = in_ > 0 ? 908 : 1140; e.n = 0; e.rapped = 0; const a = F.irnd(0, 1) ? 'lo' : 'hi'; e.shots = [a, a === 'lo' ? 'hi' : 'lo', 'lo'].slice(a === 'hi' ? 0 : 1); if (e.shots.length < 3) e.shots.unshift('hi'); go(e, F, e.shots[0] + 'Wind'); return; }
  if (k === 'guard') { e.sinceGuard = 0; if (e.ph === 1) { e.face = in_; e.x = room(p.x - in_ * 70, in_); go(e, F, 'fistIn'); return; } both(e, F, 'cover', 'cover', 44); return; }
  if (k === 'wall') { both(e, F, 'grab', 'gripUp', 92); F.sfx('creak'); return; }
  if (k === 'game') { both(e, F, 'gameUp', 'fistIn', 0); e.hs[0].x = SEAT[0]; e.hs[1].x = SEAT[1]; e.again = 0; return; }
  if (k === 'sneeze') { both(e, F, 'itch', '', 0); e.hs = []; return; }
  if (k === 'see') { e.face = in_; e.x = MID + in_ * 70; e.stood = 0; go(e, F, 'offer'); see(e, 'wide', 60); }
}
// two of them, one from either side of him: `e` is his face meanwhile
function both(e, F, s, clip, d) { e.x = MID; e.hid = 1; e.air = 0; e.hs = [1, -1].map((f) => ({ x: MID - f * d, f, clip, t: 0, air: 0 })); e.state = s; e.tick = 0; e.hitOnce = false; play(e, F, 'idle', 1); setBox(e, F); }
function up(e, F, x = e.x) { e.hid = 0; e.hs = []; e.air = 0; e.deck = null; e.x = clampX(x); e.face = sign(F.p.x - e.x) || 1; go(e, F, 'rise'); }
function hover(e, F) { hold(e, F, 'pat', 'palm', 'heavy', e.n ? TELL.pat2 : TELL.pat); e.at0 = e.x; e.mark = F.rune(e.x, e.fl, e.hold, { w: 124 }); }
function open(e, F, s, n) { const got = e.hitOnce; go(e, F, s); e.hold = n * (got ? GOT : 1); }
function daze(e, F, n, l) { e.state = 'daze'; e.tick = 0; e.hold = n; e.hid = 1; e.x = MID; see(e, l, n, 0); setBox(e, F); }
function drop(e, F) { e.deck = null; go(e, F, 'lower'); }
function hold(e, F, m, at, how = 'glint', n = TELL[m]) { go(e, F, m + 'Hold'); e.hold = n; star(e, F, how, n, at); }
function star(e, F, how, n, k) { const A = F.an(e), q = A && A[k] && A[k][0]; F.telegraph(e, how, n, { hold: false, socket: true, ring: false, tip: q ? [q[0], q[1], 0, 0] : undefined }); }
function go(e, F, s, clip = s) { e.state = s; e.tick = 0; e.hitOnce = false; play(e, F, clip, 1); if (e.box) setBox(e, F); }
function play(e, F, n, again) { e.atlas = ONE; if (again || e.anim !== n) { F.anim(e, n, true); e.lf = -1; e.newly = true; } }
function wait(e, F, n) { go(e, F, 'wait', 'idle'); e.cd = n; }
// cut deep, he thinks of his guard
function after(e, F, quick) { const deep = e.took > e.hpMax * 0.075; e.took = 0; if (deep && e.sinceGuard > 520 && (e.ph > 1 || e.hp > e.hpMax * HALF)) { e.last = 'guard'; change(e, F, 'guard'); return; } wait(e, F, quick ? F.irnd(6, 14) : F.irnd(10, 22)); }

// ---- rock, paper, scissors. (He never knows which it will be. That is why it is a good game)
const BEATS = { rock: 'scissors', scissors: 'paper', paper: 'rock' }, KINDS = ['rock', 'paper', 'scissors'];
function deal(e, F) {
  const p = F.p, [a, b] = e.hs, far = abs(p.x - a.x) > abs(p.x - b.x) ? a : b, near = far === a ? b : a, tie = !e.again && F.irnd(0, 4) === 0; let w = KINDS[F.irnd(0, 2)]; if (w === e.lastWin) w = KINDS[(KINDS.indexOf(w) + 1) % 3];
  far.has = w; near.has = tie ? w : BEATS[w]; for (const h of e.hs) set(h, h.has); e.win = tie ? null : far; e.lose = near; if (!tie) e.lastWin = w; e.state = 'show'; e.tick = 0; F.sfx('ting'); see(e, tie ? 'wide' : 'glee', 70, tie ? 0 : 1); if (!tie) { const q = w === 'paper' ? [far.f * 30, -70] : [far.f * (w === 'rock' ? 14 : 66), -50]; e.tipAt = 1; F.telegraph(e, 'glint', TELL.game, { hold: false, socket: true, tip: [far.x - e.x + q[0], q[1], 0, 0], still: true }); e.face = 1; }
}
function game(e, F) {
  const w = e.win, l = e.lose, gap = (l.x - w.x) * w.f, t = e.tick;
  if (w.has === 'paper') {
    const T = TELL.slap; if (t < T) { const u = min(1, t / (T - 10)), k = u * u * (3 - 2 * u); w.x = w.x0 + (l.x - w.x0) * k; w.air = 6 * sin(u * PI); } if (t === T) { set(w, 'pat'); w.air = 16; F.sfx('swingHeavy'); } if (t >= T + 2 && t < T + 6) zap(e, F, [l.x - 64, e.fl - 46, 128, 46], 'slap', l.x);
    if (t === T + 2) { F.sfx('slam'); F.shake(8); F.freeze(4); set(l, 'rock'); l.air = -24; e.hs = [l, w]; for (const x of [-52, -20, 20, 52]) F.spawnFx('dust', l.x + x, e.fl - 2); } if (t > T + 2) l.air = -24 + (t >> 1 & 1); if (t >= T + 24) lost(e, F); return;
  }
  const rock = w.has === 'rock', v = rock ? 5.4 : 5.2, end = rock ? 62 : 104; w.air = rock ? 0 : 12; if (t <= 1) e.bump = 0; if (!e.bump && gap > end) { w.x += w.f * v; if (t % 6 === 1) { F.sfx(rock ? 'grind' : 'tick'); if (rock) F.spawnFx('dust', w.x - w.f * 20, e.fl - 2); } zap(e, F, rock ? bx(w, -30, 26, 46, 46) : bx(w, -14, 78, 84, 42), rock ? 'rock' : 'scis', w.x - w.f * 20); if ((l.x - w.x) * w.f <= end) { e.bump = max(1, t); F.sfx(rock ? 'slam' : 'clank'); F.shake(rock ? 6 : 3); F.freeze(4); F.spawnFx('spark', l.x + l.f * 40, e.fl - 44); } return; }
  if (t < e.bump + 10) { l.x += w.f * (t & 1 ? 2 : -1); return; } lost(e, F);
}
// he has lost. He has also won, but it is the other that he thinks about
function lost(e, F) { const w = e.win, l = e.lose, got = e.hitOnce; set(w, 'handOff'); e.hs = [w]; w.t = -10; w.off = 1; e.hid = 0; e.air = 0; e.x = l.x; e.face = l.f; e.win = e.lose = null; go(e, F, 'lose'); e.hold = OPEN.lose * (got ? GOT : 1); F.sfx('sigh'); }

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]), clampX = (x) => max(LO, min(HI, x)), reachable = (x, f) => (f > 0 ? x >= DRAIN[0] + FAR && x <= HI + 24 : x <= DRAIN[1] - FAR && x >= LO - 24), room = (x, f) => (f > 0 ? max(DRAIN[0] + FAR, min(HI + 24, x)) : max(LO - 24, min(DRAIN[1] - FAR, x)));
const bx = (h, x0, x1, top, tall) => [h.f > 0 ? h.x + x0 : h.x - x1, 368 - top, x1 - x0, tall], set = (h, c) => { h.clip = c; h.t = 0; h.rev = 0; };
const honk = (e, F) => { F.sfx('honk'); };
function slide(e, d) { const x = e.x + d; if (x > LO - 10 && x < HI + 10) e.x = x; }
function reachFor(e, far, v) { const d = (sx(e) - e.x) * e.face - far; if (abs(d) > 5) { const x = e.x + e.face * max(-v, min(v, d)); if (x > 846 && x < 1202) e.x = x; } }
let P = null; const sx = () => (P ? P.x : MID);
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
// a blow that is not from where `e` stands
function zap(e, F, b, m, x, push = 0) { const p = F.p; if (e.hitOnce || p.dead || !F.overlap(hb(p), b)) return; e.hitOnce = true; F.hurt(share(e, F, m), x); if (push && !p.dead && p.state === 'hurt') { p.vx = sign(p.x - x || 1) * push; e.thrown = 40; } }
function see(e, n, t, i) { e.look = { n, t, i }; }
function decked(e, up, p) { const was = e.deck, ride = p && was && on(e, p); e.high = up; const f = e.face; e.deck = { left: f > 0 ? -46 : -54, right: f > 0 ? 54 : 46, height: LAID + up }; if (ride) p.y = e.y - e.deck.height; }
const on = (e, p) => !!(e.deck && !p.dead && p.onGround && abs(p.y - (e.y - e.deck.height)) < 1.5 && p.x >= e.x + e.deck.left && p.x <= e.x + e.deck.right), step = (e) => { e.deck = { left: -46, right: 54, height: LAID }; };
function setBox(e, F) {
  P = F.p; const b = e.box || (e.box = [0, 0, 0, 0]), s = e.state, put4 = (x0, x1, h, lo = 0) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = e.fl - h; b[3] = h - lo; }, none = () => { b[0] = e.x - 1; b[1] = e.fl + 40; b[2] = 2; b[3] = 2; };
  if (s === 'remains' || s === 'dying') { put4(-50, 60, 40); return; } if (s === 'daze') { b[0] = MID - 60; b[2] = 120; b[1] = e.fl - 156 + e.bow; b[3] = 156 - e.bow; return; } if (/^(hid|booWind|cover)$/.test(s)) { b[0] = MID - 78; b[2] = 156; b[1] = e.fl - 184; b[3] = 184; return; }
  if (/^(aloft|closeWind)$/.test(s)) { b[0] = e.face > 0 ? MID - 30 : MID - 78; b[2] = 108; b[1] = e.fl - 168; b[3] = 100; return; } if (e.hid) { none(); return; } if (s === 'sink' ? e.tick > 6 : s === 'rise' && e.tick < 6) { none(); return; }
  if (s === 'wake' || MAN.test(s)) { put4(-34, 34, 120); return; }
  const A = F.an(e), i = F.frame(e), P5 = A ? ['wrist', 'palm', 'back', 'kn', 'tipI', 'tipM', 'tipL', 'tipT'].map((k) => A[k] && A[k][i]).filter(Boolean) : []; if (!P5.length) { put4(-40, 40, 80); return; } const X = P5.map((q) => q[0]), Y = P5.map((q) => -q[1]), lo = max(0, min(...Y) - 14); put4(min(...X) - 14, max(...X) + 6, max(...Y) + 12, lo > 40 ? lo : 0);
}

// ---------------------------------------------------------------- what is loose
function loose(e, F) {
  const p = F.p; P = p; if (e.sore > 0) e.sore--; if (e.look && --e.look.t <= 0) e.look = null; for (const h of e.hs) h.t++; if (e.hs.some((h) => h.off && h.t > 11)) e.hs = e.hs.filter((h) => !(h.off && h.t > 11));
  const want = e.hid && !/^(look|gameUp|count|show|play)$/.test(e.state) ? 0 : max(-12, min(12, (p.x - MID) * 0.08)); e.lean += (want - e.lean) * 0.06;
  const b = e.boot; if (b) {
    b.t++; if (b.st === 'fly') { b.vy += 0.16; b.x += b.vx; b.y += b.vy; if (b.x < 832 || b.x > 1216) { b.x = max(832, min(1216, b.x)); b.vx *= -0.5; b.hit = 1; F.sfx('knock'); } if (!b.hit && !p.dead && F.overlap(hb(p), [b.x - 9, b.y - 8, 18, 15])) { b.hit = 1; F.hurt(share(e, F, 'boot'), b.x - sign(b.vx) * 10); b.vx *= -0.3; b.vy = -2; } if (b.y > e.fl - 9 && b.vy > 0) { b.y = e.fl - 9; F.sfx('step'); if (b.vy > 1.6) { b.vy *= -0.4; b.vx *= 0.5; b.hit = 1; } else { b.st = 'lie'; b.vx = 0; } } }
    else if (b.n < 1 && struck(e, F, [b.x - 14, e.fl - 26, 28, 26], 'boot' + b.n)) { b.n++; b.st = 'fly'; b.hit = 1; b.vx = p.face * 4.6; b.vy = -3.6; b.y = e.fl - 14; F.sfx('smash'); F.freeze(3); F.spawnFx('spark', b.x, e.fl - 12); }
  }
  for (const m of e.mar) {
    m.t++; m.x += m.vx; if (m.lo) { m.vy += 0.3; m.y += m.vy; if (m.y > e.fl - 8) { m.y = e.fl - 8; m.vy = 0; if (m.t % 9 === 1) F.sfx('tick'); } } const r = m.lo ? 6 : 7; if (!m.hit && !p.dead && F.overlap(hb(p), [m.x - r, m.y - r, r * 2, r * 2])) { m.hit = 1; F.hurt(share(e, F, 'mar'), m.x - sign(m.vx) * 10); }
    if (m.x < WALL[0] + 10 || m.x > WALL[1] - 10) { if (m.last && !m.back) { m.back = 1; m.hit = 0; m.vx *= -0.96; m.x += m.vx; F.sfx('knock'); F.sfx('ting'); F.shake(1); } else { m.gone = 1; F.sfx('smash'); F.debris(m.x, m.y, 5, ['#6a90a8', '#a8d0d8', '#e8f4ec']); } } if (m.back && (m.x - e.x) * e.face < 62) { m.gone = 1; e.rapped = 1; }
  } if (e.mar.some((m) => m.gone)) e.mar = e.mar.filter((m) => !m.gone);
  if (e.falls) { const w = e.falls; w.t++; const A = F.an({ atlas: TWO, kind: e.kind, anim: 'chunks' }); if (A) A.home.forEach((h, i) => { if (!w.done[i] && chunkY(w, h, i) > 354) { w.done[i] = 1; if (e.mark) { e.mark.t = e.mark.n; e.mark = null; } F.sfx('thud'); F.spawnFx('dust', h[0], e.fl - 2); F.debris(h[0], e.fl - 6, 5, STONE); if (w.t < 40) F.shake(5); } }); if (w.t > 70) e.falls = null; }
  for (const o of e.bits) { o.t++; if (o.k === 'mote') { const n = [MID, e.fl - 118]; o.x += (n[0] - o.x) * 0.05; o.y += (n[1] - o.y) * 0.05; } } if (e.bits.length) e.bits = e.bits.filter((o) => o.t < o.life);
}
const SLIP = 9, LANDS = 21, chunkY = (w, h, i) => { const d = max(0, w.t - (238 - h[1]) * 0.09 - (h[1] > 215 ? i % 3 : (i * 7) % 11)); return h[1] + 0.21 * d * d; };

// ---------------------------------------------------------------- drawn
// His arm is laid behind his hand; and once he has a face it is behind his beard (but for a neck that stands on the floor), and so is a hand on its way out of the dark, or into it
const tucked = (A, i) => !!(A && A.tuck && A.tuck[i]);
function arms(Q, dark) {
  const { ctx, e, F, cx, cy } = Q, lay = (A, i, x, air, flip) => { const put = (n) => { if (n) F.drawFrame(ctx, e, n, round(x - cx), round(e.fl - air - cy), flip); }; if (A.under && (e.ph < 2 || dark === (A.neck && A.neck[i] && !tucked(A, i) ? 0 : 1))) A.under[i].forEach(put); if (dark && tucked(A, i)) [A.frames[i], ...((A.more && A.more[i]) || [])].forEach(put); };
  from(e, ONE, () => { if (!e.hid) { const A = F.an(e); if (A) lay(A, F.frame(e), e.x, e.air || 0); } for (const h of e.hs) { if (h.hide || !h.clip) continue; const A = F.an({ atlas: ONE, kind: e.kind, anim: h.clip }); if (A) lay(A, frameAt(A, max(0, h.t), h.rev), h.x, h.air || 0, h.f < 0); } });
}
function body(ctx, e, sx, sy, F, A) { const i = F.frame(e); for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy); }
const from = (e, a, fn) => { const was = e.atlas; e.atlas = a; fn(); e.atlas = was; };
function one(Q, n, x, y, flip = false, struck_ = 0) { const { ctx, e, F, cx, cy } = Q; from(e, TWO, () => F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, struck_ ? undefined : null)); }   // (struck_: it goes white when he is hit)
function whole(Q, n, x, y, i = 0, struck_ = 0) { const { e, F } = Q, A = F.an({ atlas: TWO, kind: e.kind, anim: n }); if (A) for (const q of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (q) one(Q, q, x, y, false, struck_); }
function frameAt(A, t, rev) { const n = A.frames.length, T = A.dur.reduce((a, b) => a + b, 0); if (A.loop) t %= T; else if (t >= T) return rev ? 0 : n - 1; if (rev) t = T - 1 - t; for (let i = 0; i < n; i++) { t -= A.dur[i]; if (t < 0) return i; } return n - 1; }
// the other hand
function hand(Q, h, two) { const { ctx, e, F, cx, cy } = Q; if (h.hide || !h.clip) return; const A = F.an({ atlas: ONE, kind: e.kind, anim: h.clip }); if (!A) return; const i = frameAt(A, max(0, h.t), h.rev); if (two && tucked(A, i)) return; from(e, ONE, () => { for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, round(h.x - cx), round(e.fl - (h.air || 0) - cy), h.f < 0); }); }
// where he is looking: which of the pictures of his eyes
function gaze(e, F, x) { const p = F.p, d = p.x - x, far = abs(d) / 170, i = d < -110 ? 0 : d < -40 ? 1 : d < 40 ? 2 : d < 110 ? 3 : 4; return (p.y < e.fl - 40 || far > 0.9 ? 1 : 0) + '' + i; }
const blink = (t) => { const k = (t + 40) % 190; return k < 3 || (k > 5 && k < 9) ? 1 : k <= 5 ? 2 : 0; };
// before: an eye at the hole, and some of his beard in the drain
function peep(Q) {
  const { e, F } = Q, t = F.G.tick || 0, b = blink(t), l = e.look && e.look.n, asleep = e.state === 'listen' || e.asleep, d = e.pull > 0 && e.crack > 0 ? e.pull : 0, A = d && F.an({ atlas: TWO, kind: e.kind, anim: 'chunks' }); if (d) whole(Q, 'breach', MID, e.fl); whole(Q, 'lap', MID, e.fl); one(Q, 'hang_' + [0, 1, 2, 1][(t >> 5) & 3], MID, e.fl);
  if (A) A.home.forEach((h, i) => one(Q, A.frames[i], h[0] + round((h[0] - MID) * 0.006 * d), h[1] + round(d * (h[1] > 190 ? 1 : 0.5))));   // (the wall's own stones, off their beds)
  one(Q, 'peep_' + (asleep ? 'shut' : e.sore ? 'sore' : l === 'wide' ? 'wide' : l === 'glee' ? 'glad' : b === 2 ? 'shut' : b ? 'half' : gaze(e, F, MID)), MID, e.fl + round(d * 0.75)); if (e.crack >= 0) for (let i = 0; i <= e.crack; i++) one(Q, 'crack_' + i, MID, e.fl);
}
// after: him
function within(Q) {
  const { ctx, e, F, cx, cy } = Q, t = F.G.tick || 0, face = /^(daze|aloft|closeWind)$/.test(e.state); whole(Q, 'breach', MID, e.fl); whole(Q, 'bulk', MID, e.fl); arms(Q, 1);
  const l = e.look, n = l ? 'f_' + l.n : 'f_calm', A = F.an({ atlas: TWO, kind: e.kind, anim: n }); if (A) {
    const i = l && l.i !== undefined ? min(l.i, A.frames.length - 1) : frameAt(A, l ? 0 : t), x = MID + round(e.lean) + (e.sore && face ? ((e.sore >> 1) & 1 ? 2 : -2) : 0), dy = round(e.bow || 0), clip = dy > 0; if (clip) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 4000, round(e.fl - cy)); ctx.clip(); }
    whole(Q, n, x, e.fl + dy, i, face); if (!l) { const b = blink(t); one(Q, 'eyes_' + (e.sore ? 'half' : b === 2 ? 'shut' : b ? 'half' : gaze(e, F, x)), x, e.fl); } if (clip) ctx.restore();
  } whole(Q, 'heap', MID, e.fl); void cx;
}
// (his eye is at the hole till the wall goes from in front of it)
function falling(Q) { const { e, F } = Q, w = e.falls, A = F.an({ atlas: TWO, kind: e.kind, anim: 'chunks' }); if (A) A.home.forEach((h, i) => { if (!w.done[i]) one(Q, A.frames[i], h[0], chunkY(w, h, i)); }); if (w.t < SLIP) one(Q, 'peep_wide', MID, e.fl + 8); for (const h of e.hs) hand(Q, h, true); }
function before(Q) {
  const { ctx, e, F, cx, cy } = Q, b = e.boot; if (b) { if (b.st === 'lie') one(Q, 'bootStand', b.x, e.fl + 1, e.face < 0); else one(Q, 'boot_' + ((b.t >> 1) & 7), b.x, b.y, b.vx < 0); }
  if (/^(lo|hi)(Wind|Hold)$/.test(e.state) && !tucked(F.an(e) || {}, F.frame(e))) one(Q, 'mar_0', e.x + e.face * SHOT[e.state[0]][0], e.fl - SHOT[e.state[0]][1], e.face < 0); for (const m of e.mar) one(Q, 'mar_' + ((m.t >> 1) & 3), m.x, m.y, m.vx < 0); for (const o of e.bits) if (o.k === 'mote') { ctx.fillStyle = DUST[o.t & 8 ? 2 : 1]; ctx.fillRect(round(o.x - cx), round(o.y - cy), 3, 2); }
}
void cos; void blow;

export default lean(boss, { atk: (e) => ATK.has(e.state), reel: (e) => REEL.test(e.state), hide: 0.06, open: 38, hugN: 100, floor: (e) => e.fl, glint: (e) => (e.state === 'daze' ? [MID, e.fl - 146] : /^(aloft|closeWind)$/.test(e.state) ? [MID + e.face * 52, e.fl - 176] : [e.x + e.face * ({ chew: 40, lie: 0, sting: 20, lose: -14 }[e.state] ?? 0), e.fl - ({ chew: 118, lie: 58, sting: 120, lose: 112 }[e.state] || 142)]) });
