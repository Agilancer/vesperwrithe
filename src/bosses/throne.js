// A lord of the Black Procession: The Throne Without a King (spire_9n, the hall before the throne door). Art: tools/art/bosses/procession_20.mjs -> atlases
// boss_procession_20 (nobody in it, and what comes loose), boss_procession_20_two (somebody in it).
// A boss module: see the contract at the top of src/bosses/index.js. It is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in its place).
//
// It is the chair of nine dynasties. Its arms and its feet were carved as arms and hands. Nine kings sat in it and were carried out of it; it has kept their crowns, and the velvet has kept
// the shape of them, and in the dark of that shape there are two eyes. Nobody has sat down in it for a long time. It is very civil, and it would like him to sit.
// Its oak turns a blade (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing it has done, and whenever it has gone wrong.
//   Sit down       one hand held out to him, and the other a long way back: that is the one that comes, at the height of his chest. Duck. If it has him, he is sat down, and held, and squeezed, and thrown out
//   Arise          it takes the sword of state off its own back, and he is knighted: near, far, and near, or the other way about. Be where it has just been
//   The hoop       it takes a crown off its post and bowls it along the floor, with a turn of the wrist, so that it goes out, and stops, and comes home. Jump it twice. Or strike it: it falls
//                  down like a dropped plate, and there is nothing for it but to stop and pick it up, and dust it
//   Be seated      down on its elbows, and up, and down on him with all it weighs. Run out from under. It has to get up again, and it was not made to
//   Tipped back    (its guard) on its two hind hands, with its boards to him, as boys are told not to sit. No blade does anything to boards. A heavy blow, and it goes over on its back, with its crowns
//                  all over the floor and six hands in the air. Left alone, it comes down on both its fore hands
// At half its life it stops asking. It feels about in its own seat, up to the elbows, and pulls out a king.
//   Snap           the seat opens. It has teeth. Step back
//   The carpet     it is rolled out for him: jump the roll. Then it lies there, and it is a tongue. When it shivers, be off it, or in the air: what is on it goes in. If nothing is, it goes down the wrong way
//   Kneel          it has the king hold up the sword. Then it goes round, twice, with the sword at the height of a neck. So kneel
//   Be seated, and Tipped back, as before; but he is in it now, and tipped out of it he is away. So he is if it is cut deep. Then it has to find another
// Dying it lets go. The king gets up, takes off his crown, puts it on the cushion, bows to the man who did it, and goes. It holds a hand out after him. It pats the cushion, twice, at Straker. Then it
// puts its hands where they belong, and shuts its eyes, and is a chair. It is there afterwards.
import { lean, own, his, blow, struck } from './openings.js';
const { abs, sign, min, max, round, floor, sin, PI } = Math;

const ONE = 'boss_procession_20', TWO = 'boss_procession_20_two', FIELD = { room: 'spire_9n', x: 19.5, y: 23, x0: 3, x1: 37 };
export const WALL = [40, 604], LO = 118, HI = 526;   // the ends of its half of the hall; and how far the middle of it goes
const HALF = 0.55, V = 46 / 40;
// how long each tell is held (ticks), and what each blow is of its attack
const TELL = { grasp: 30, near: 26, next: 15, hoop: 26, leap: 28, stamp: 30, bite: 26, carpet: 30, tug: 30, kneel: 30 };
const DMG = { grasp: 0.36, near: 0.84, far: 0.88, hoop: 0.72, crush: 1, stamp: 0.9, bite: 0.98, roll: 0.72, kneel: 0.95 };
const OPEN = { sat: 92, lie: 128, cough: 96, lost: 104 };
const OAK = ['#3a2226', '#6e4438', '#a87850'], GILT = ['#6e4312', '#d9a633', '#f7d868'], STONE = ['#5d556c', '#8a8194', '#b9b0b4'], GREEN = ['#228480', '#56c8ac', '#b6f8e0'];
const ATK = new Set(['graspWind', 'graspHold', 'grasp', 'seize', 'draw', 'nearHold', 'farHold', 'near', 'far', 'toFar', 'toNear', 'hoopWind', 'hoopHold', 'hoop', 'leapWind', 'leapHold', 'leap', 'crush', 'tiltUp', 'tilt', 'stampWind', 'stamp',
  'biteWind', 'biteHold', 'bite', 'carpetWind', 'carpetHold', 'carpet', 'yank', 'kneelWind', 'kneelHold', 'kneel', 'over', 'lose', 'wake', 'sit']);
const BOTH = /^(leapWind|leapHold|up|drop|crush|sat|getup|tiltUp|tilt|stampWind|stamp|over|idle|walk|turn)$/, IN_TWO = /2$|^(pull|bite|biteWind|biteHold|carpet|carpetWind|carpetHold|yank|cough|kneel|kneelWind|kneelHold|lose|lost|death)$|^sh_/;

const boss = {
  area: 'procession_20', id: 'procession_20', name: 'Throne Without a King', pages: [TWO], field: FIELD, remains: true, tall: 168,
  hp: 600, atk: 10, def: 2, xp: 120, gold: [40, 70], w: 40, h: 110, touch: 0, armour: true, weak: ['crush'], resist: [], bloodless: true, gentle: true,

  init(e, F) {
    Object.assign(e, { state: 'sit', tick: 0, cd: 60, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, face: -1, king: 0, air: 0, sh: [], bits: [], crowns: [], hoop: null, rug: null, dust: [], sinceTilt: 0 });
    F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; e.atlas = TWO; e.anim = 'death'; e.at = 9999; } else play(e, F, 'chair');
    setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false;
    loose(e, F); setBox(e, F); e.sinceTilt++; if (e.has && (e.state !== 'seize' || p.dead)) unseat(e, F);
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && (e.state === 'wait' || e.state === 'recover') && !e.hoop && F.need(TWO)) { e.ph = 2; go(e, F, 'pull'); }
    switch (e.state) {
      // ---- a chair, till somebody comes up to it
      case 'sit': if (ad < 204 || e.tick > 420 || e.hp < e.hpMax) { go(e, F, 'wake'); F.sfx('creak'); } break;
      case 'wake': if (at('eyes')) F.sfx('sigh'); if (at('hands')) F.sfx('knock'); if (at('grip')) F.sfx('creak'); if (at('up')) { F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.x + 50, e.fl - 2); F.spawnFx('dust', e.x - 50, e.fl - 2); } if (F.done(e)) wait(e, F, 16); break;
      case 'wait': {
        if (dx * e.face < -26) { go(e, F, 'turn'); break; } const seen = F.seen(e, 60), want = !seen || ad > 150 ? 1 : ad < 84 ? -1 : 0, d = e.face * want * V;
        if (want && e.x + d > LO && e.x + d < HI) { e.x += d; if (!/^walk/.test(e.anim)) play(e, F, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) { F.sfx('step'); } } else if (!/^idle/.test(e.anim)) play(e, F, 'idle');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('knock'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, max(e.cd, 4)); } break;

      // ================================================================ Sit down
      case 'graspWind': if (e.tick === 1) F.sfx('creak'); if (F.done(e)) hold(e, F, 'grasp', 'handN'); break;
      case 'graspHold': if (e.hold > 8 && ad > 142) slide(e, e.face * 1.3); if (--e.hold <= 0) { go(e, F, 'grasp'); F.sfx('swingHeavy'); } break;
      case 'grasp': {
        const k = K(e, F, 'reach'); if (fr === k && !e.hitOnce && !p.dead) { const inv = p.inv > 0; if (F.strike(e, [48, -72, 104, 32], share(e, F, 'grasp'))) { e.hitOnce = true; if (!inv && !p.dead) { go(e, F, 'seize'); F.sfx('slam'); F.shake(6); F.freeze(4); seat(e, F); break; } } }
        if (at('shut')) F.sfx('knock'); if (F.done(e)) rest(e, F, 32); break;
      }
      case 'seize': {
        if (p.dead) { if (F.done(e)) rest(e, F, 20); break; } const l = K(e, F, 'let');
        if (fr < l) { seat(e, F); if (at('sat')) { F.sfx('thud'); F.shake(3); } if (at('shut')) F.sfx('knock'); for (const n of ['press', 'press2']) if (at(n)) { F.sfx('creak'); F.shake(3); p.inv = 0; blow(e, F, 0.035, e.x); if (!p.dead) seat(e, F); } if (at('back')) F.sfx('growl'); if (at('shove')) F.sfx('dash'); }
        if (at('let')) { F.sfx('swingHeavy'); unseat(e, F); if (!p.dead) holdAt(e, F, 'handN', 38, 1, -2); p.inv = 0; blow(e, F, 0.05, e.x); if (!p.dead) { p.state = 'hurt'; p.hurtT = 28; p.vx = e.face * 6; p.vy = -4.6; p.onGround = false; p.inv = 90; e.thrown = 48; } } if (F.done(e)) rest(e, F, 34); break;
      }

      // ================================================================ Arise
      case 'draw': if (at('take')) F.sfx('creak'); if (first && fr === 1) F.sfx('ting'); if (F.done(e)) { if (e.taps[0]) go(e, F, 'toFar'); else tap(e, F, TELL.near); } break;
      case 'toFar': case 'toNear': if (F.done(e)) tap(e, F, e.tapN ? TELL.next : TELL.near); break;
      case 'nearHold': case 'farHold': if (--e.hold <= 0) { go(e, F, e.state.slice(0, -4)); F.sfx('swingHeavy'); } break;
      case 'near': case 'far': {
        const far = e.state === 'far', k = K(e, F, 'hit'); if (fr === k) hitWith(e, F, far ? [106, -86, 82, 86] : [32, -98, 80, 98], e.state);
        if (at('hit')) { F.sfx('slam'); F.shake(6); F.freeze(2); const x = e.x + e.face * (far ? 164 : 90); F.spawnFx('dust', x, e.fl - 2); F.spawnFx('spark', x, e.fl - 6); F.debris(x, e.fl - 6, 5, STONE); }
        if (F.done(e)) { e.tapN++; if (e.tapN >= 3) go(e, F, 'sheath'); else go(e, F, e.taps[e.tapN] ? 'toFar' : 'toNear'); } break;
      }
      case 'sheath': if (at('in')) F.sfx('knock'); if (F.done(e)) rest(e, F, 14); break;

      // ================================================================ the hoop
      case 'hoopWind': if (at('take')) F.sfx('ting'); if (F.done(e)) hold(e, F, 'hoop', 'handN'); break;
      case 'hoopHold': if (--e.hold <= 0) { go(e, F, 'hoop'); F.sfx('swing'); } break;
      case 'hoop': if (at('let')) { e.hoop = { st: 'roll', x: e.x + e.face * 100, y: e.fl - 13, v: 6.3, d: e.face, t: 0, hit: 0 }; F.sfx('ting'); } if (F.done(e)) go(e, F, 'hoopIdle'); break;
      case 'hoopIdle': {
        const h = e.hoop; if (!h) { rest(e, F, 10); break; } if (h.st === 'flat') { if (h.t > 14) { go(e, F, 'stoop'); F.sfx('sigh'); } } else if (h.v < 0) { const w = (h.x - e.x) * h.d - 98; if (w <= -h.v * 5) { go(e, F, 'catch'); e.tick = 0; } } break;
      }
      case 'catch': if (at('got')) { e.hoop = null; F.sfx('ting'); } if (at('on')) F.sfx('knock'); if (F.done(e)) rest(e, F, 16); break;
      case 'stoop': { const h = e.hoop; if (h) h.x += max(-4, min(4, (e.x + e.face * 96 - h.x) * 0.2)); if (at('got')) { e.hoop = null; F.sfx('ting'); } if (at('on')) F.sfx('knock'); if (F.done(e)) rest(e, F, 16); break; }

      // ================================================================ Be seated
      case 'leapWind': if (e.tick === 1) F.sfx('creak'); if (F.done(e)) hold(e, F, 'leap', 'top', 'heavy'); break;
      case 'leapHold': if (--e.hold <= 0) { go(e, F, 'leap', 'up'); e.x0 = e.x; e.tx = clampX(p.x); F.sfx('dash'); F.shake(3); for (const x of [-56, 56]) F.spawnFx('dust', e.x + x, e.fl - 2); } break;
      case 'leap': {
        const t = e.tick, UP = 26, ON = 10, DN = 13; if (t <= UP) { const u = t / UP; e.air = 134 * (1 - (1 - u) ** 2); if (t < UP - 4) e.tx = clampX(p.x); e.x += (e.tx - e.x) * 0.16; } else if (t <= UP + ON) { e.x += (e.tx - e.x) * 0.4; if (t === UP + 1) { play(e, F, 'drop'); F.rune(e.tx, e.fl, ON + DN, { w: 92 }); F.sfx('glint'); } } else { const u = (t - UP - ON) / DN; e.x += (e.tx - e.x) * 0.5; e.air = 134 * (1 - u * u); }
        if (t >= UP + ON + DN) { e.air = 0; go(e, F, 'crush'); setBox(e, F); hitWith(e, F, [-54, -76, 108, 76], 'crush'); gust(e, 34); F.sfx('slam'); F.shake(13); F.freeze(5); for (const x of [-86, -44, 0, 44, 86]) F.spawnFx('dust', e.x + x, e.fl - 2); F.debris(e.x, e.fl - 6, 9, STONE); } break;
      }
      case 'crush': if (e.tick < 4) hitWith(e, F, [-54, -76, 108, 76], 'crush'); if (F.done(e)) { go(e, F, 'sat'); e.hold = OPEN.sat; } break;
      case 'sat': if (e.tick % 41 === 10) F.sfx('creak'); if (at('slip')) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 92, e.fl - 2); } if (--e.hold <= 0) { go(e, F, 'getup'); F.sfx('groan'); } break;
      case 'getup': if (at('half')) F.sfx('knock'); if (F.done(e)) { e.openT = min(e.openT, 14); after(e, F); } break;

      // ================================================================ tipped back
      case 'tiltUp': e.openT = 0; if (e.tick === 1) F.sfx('creak'); if (F.done(e)) { go(e, F, 'tilt'); e.hold = 150; e.pecks = 0; } break;
      case 'tilt': if (e.tick % 40 === 20) F.sfx('creak'); if (ad < 118 && e.tick > 46) e.hold -= 2; if (--e.hold <= 0 || e.pecks >= 4) { go(e, F, 'stampWind'); F.sfx('growl'); F.telegraph(e, 'glint', TELL.stamp, { hold: false, socket: true, tip: [54, -92] }); } break;
      case 'stampWind': if (e.tick >= TELL.stamp) { go(e, F, 'stamp'); F.sfx('swingHeavy'); } break;
      case 'stamp': if (at('hit')) { F.sfx('slam'); F.shake(8); F.freeze(3); for (const x of [70, 92, 110]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); F.debris(e.x + e.face * 90, e.fl - 6, 6, STONE); } if (fr === K(e, F, 'hit') && e.tick < 6) hitWith(e, F, [44, -52, 78, 52], 'stamp'); if (F.done(e)) rest(e, F, 40); break;
      case 'over':
        if (at('gone') && !e.fired) { e.fired = 1; F.sfx('ting'); F.sfx('rattle'); spill(e, F); if (e.king) flee(e, F, -e.face * 20, -92); } if (e.anim === 'over2' && F.done(e)) { play(e, F, 'over', 1); e.at = startOf(F.an(e), K(e, F, 'down')); e.lf = -1; e.newly = true; break; }
        if (at('down') && e.anim === 'over') { gust(e, 40); F.sfx('slam'); F.sfx('smash'); F.shake(12); F.freeze(6); for (const x of [-90, -50, -10, 30]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); F.debris(e.x - e.face * 60, e.fl - 8, 12, [...OAK, ...GILT]); } if (F.done(e)) { go(e, F, 'lie'); e.hold = OPEN.lie; } break;
      case 'lie': if (e.tick % 16 === 6) F.sfx('step'); if (e.tick % 64 === 30) F.sfx('creak'); if (--e.hold <= 0) { go(e, F, 'right'); F.sfx('groan'); } break;
      case 'right': if (at('up')) { F.sfx('thud'); F.shake(3); } { const t0 = startOf(F.an(e), K(e, F, 'c1')) - HOP; for (const c of e.crowns) if (!c.hop && e.at >= t0 + 4 * (c.k < 4 ? c.k * 2 : c.k * 2 - 7)) hop(c); } if (F.done(e)) { e.crowns = []; if (e.ph === 2 && !e.king) go(e, F, 'pull'); else rest(e, F, 8); } break;

      // ================================================================ it finds itself a king
      case 'pull':
        e.openT = max(e.openT, e.pulled ? 2 : 0); if (at('open')) F.sfx('door'); if (at('in')) F.sfx('squelch'); if (first && fr > 2 && fr < 6) F.sfx('rattle'); if (at('got')) { F.sfx('growl'); F.shake(4); } if (at('crown')) { F.sfx('orbRise'); wisps(e, e.x + e.face * 14, e.fl - 78, 8); } if (at('up')) { F.sfx('groan'); wisps(e, e.x + e.face * 10, e.fl - 110, 10); }
        if (at('sat')) { F.sfx('slam'); F.shake(6); e.king = 1; } if (F.done(e)) { e.king = 1; e.pulled = 1; e.took = 0; rest(e, F, 12); } break;

      // ================================================================ Snap
      case 'biteWind': if (e.tick === 1) F.sfx('door'); if (F.done(e)) hold(e, F, 'bite', 'lip', 'heavy'); break;
      case 'biteHold': if (e.hold > 8 && ad > 86) slide(e, e.face * 1.4); if (--e.hold <= 0) { go(e, F, 'bite'); F.sfx('dash'); } break;
      case 'bite': if (at('snap')) { F.sfx('smash'); F.shake(7); F.freeze(3); F.spawnFx('spark', e.x + e.face * 82, e.fl - 34); } if (fr === K(e, F, 'snap') && e.tick < 7) hitWith(e, F, [28, -70, 78, 68], 'bite'); if (at('chew')) F.sfx('knock'); if (F.done(e)) rest(e, F, 34); break;

      // ================================================================ the carpet
      case 'carpetWind': if (e.tick === 1) F.sfx('growl'); if (at('open')) F.sfx('door'); if (F.done(e)) hold(e, F, 'carpet', 'lip'); break;
      case 'carpetHold': if (--e.hold <= 0) { go(e, F, 'carpet'); const x = e.x + e.face * 62; e.rug = { x0: x, n: 0, max: min(270, (e.face > 0 ? WALL[1] - x : x - WALL[0]) - 12), st: 'out', t: 0, v: 7.4, f: e.face }; F.sfx('swingHeavy'); F.sfx('thud'); } break;
      case 'carpet': {
        const r = e.rug; if (!r) { rest(e, F, 20); break; } r.t++;
        if (r.st === 'out') { r.v = max(3.4, r.v - 0.05); r.n = min(r.max, r.n + r.v); const X = r.x0 + r.f * r.n; if (r.t % 6 === 0) F.spawnFx('dust', X, e.fl - 2); if (!e.hitOnce && !p.dead && F.overlap(hb(p), [X - 11, e.fl - 24, 22, 24])) { e.hitOnce = true; F.hurt(share(e, F, 'roll'), X - r.f * 20); } if (r.n >= r.max) { r.st = 'lie'; r.t = 0; F.sfx('thud'); F.shake(2); } }
        else if (r.st === 'lie') { if (r.t >= 34) { r.st = 'tug'; r.t = 0; F.sfx('growl'); F.telegraph(e, 'glint', TELL.tug, { hold: false, tip: [64, -20] }); F.rune(r.x0 + r.f * r.n * 0.5, e.fl, TELL.tug, { w: r.n }); } }
        else if (r.t % 7 === 1) F.sfx('step');
        if (r.st === 'tug' && r.t >= TELL.tug) { r.st = 'in'; r.t = 0; go(e, F, 'yank'); F.sfx('swingHeavy'); F.sfx('dash'); } break;
      }
      case 'yank': {
        const r = e.rug; if (r) { r.t++; const X = (p.x - r.x0) * r.f; if (r.t <= 5 && !r.got && !p.dead && p.inv <= 0 && p.onGround && p.y > e.fl - 8 && X > -34 && X < r.n + 6) { r.got = 1; F.sfx('squelch'); } r.n = max(0, r.n - r.max / 13); if (r.got && !p.dead) { const g = e.x + e.face * 52, u = min(1, r.t / 13); holdHim(F, p.x + (g - p.x) * (0.12 + u * 0.4), e.fl - 26 * u); } if (r.t === 14 && r.got && !p.dead) { p.inv = 0; blow(e, F, 0.125, e.x); F.sfx('smash'); F.shake(9); F.freeze(4); if (!p.dead) { p.state = 'hurt'; p.hurtT = 30; p.vx = e.face * 5.6; p.vy = -4.6; p.onGround = false; p.inv = 90; e.thrown = 48; } } if (r.t >= 14) { e.choke = !r.got; e.rug = null; } }
        if (at('gulp')) F.sfx('squelch'); if (F.done(e)) { if (e.choke) { go(e, F, 'cough'); e.hold = OPEN.cough; } else rest(e, F, 40); } break;
      }
      case 'cough': if (at('hack') || at('hack2')) { F.sfx('groan'); F.sfx('thud'); F.shake(2); for (let i = 0; i < 3; i++) e.bits.push({ n: 'wisp_2', x: e.x + e.face * 60, y: e.fl - 24, vx: e.face * (1 + i), vy: -1.4 - i * 0.5, t: 30 }); } if (--e.hold <= 0) after(e, F); break;

      // ================================================================ Kneel
      case 'kneelWind': if (at('take')) F.sfx('creak'); if (at('up')) { F.sfx('ting'); F.sfx('orbRise'); } if (F.done(e)) hold(e, F, 'kneel', 'tip', 'heavy'); break;
      case 'kneelHold': if (--e.hold <= 0) { go(e, F, 'kneel'); e.turns = 0; F.sfx('swingHeavy'); } break;
      case 'kneel': {
        const r = fr - K(e, F, 'go'); if (r >= 0 && r < 8) { if (first && r === 0) e.hitOnce = false; if (first && r === 5) e.hitOnce = false; if (first && (r === 2 || r === 6)) F.sfx('swing'); if (ad > 60) slide(e, sign(dx) * 1.4); if (r === 2 || r === 3) hitWith(e, F, [16, -68, 122, 26], 'kneel'); if (r === 6 || r === 7) hitWith(e, F, [-138, -68, 122, 26], 'kneel'); }
        if (at('round') && e.turns < 1) { e.turns++; e.at = 0; e.lf = -1; e.newly = true; F.sfx('swingHeavy'); break; } if (at('in')) F.sfx('knock'); if (F.done(e)) rest(e, F, 18); break;
      }

      // ---- and he has got away
      case 'lose': if (at('open')) { F.sfx('smash'); F.shake(8); F.freeze(5); } if (at('off')) flee(e, F, e.face * 12, -96); if (at('down')) { F.sfx('slam'); F.shake(6); } if (F.done(e)) { go(e, F, 'lost'); e.hold = OPEN.lost; } break;
      case 'lost': if (at('grab') || at('grab2')) F.sfx('knock'); if (at('fall')) F.sfx('thud'); if (at('hide')) F.sfx('sigh'); if (--e.hold <= 0) go(e, F, 'pull'); break;

      case 'recover': if (--e.hold <= 0) after(e, F); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && /^(tilt|tiltUp|stampWind)$/.test(e.state) && F.p) {
      if (e.state !== 'tiltUp' && a.cls === 'heavy' && (p.x - e.x) * e.face > -30) { go(e, F, 'over'); e.fired = 0; F.sfx('smash'); F.shake(8); F.freeze(6); F.debris(e.x + e.face * 30, e.fl - 60, 10, OAK); }
      else { e.pecks = (e.pecks || 0) + 1; F.sfx('clank'); F.debris(e.x + e.face * 34, e.fl - 56, 3, OAK); if ((p.x - e.x) * e.face <= -30 && e.state === 'tilt') { go(e, F, 'stamp'); e.hitOnce = true; } }   // (from behind he only helps it down)
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // it finds its king before it can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.king && e.took > e.hpMax * 0.085 && e.t > (e.kept || 0) && /^(recover|wait|sat|cough|getup)$/.test(e.state)) { e.took = 0; e.kept = e.t + 900; go(e, F, 'lose'); } }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, Q = { ctx, e, F, cx, cy }, rim = !!e.outline, A = F.an(e); if (!A) return;
    if (!rim && e.dying) shades(Q, 0);
    const i = F.frame(e), y = sy - round(e.air || 0); for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, y);
    if (rim) return; rug(Q); const h = e.hoop; if (h) { if (h.st === 'roll') one(Q, 'ring_' + (((floor(h.way * 0.42) % 8) + 8) % 8), h.x, h.y + round(abs(sin(h.t * 0.3)) * -1), h.d < 0); else one(Q, h.t < 14 ? 'tum_0_' + ((h.t >> 1) & 3) : 'cr_0', h.x, h.t < 14 ? h.y - 8 : e.fl + 1); }
    for (const c of e.crowns) { const m = (c.hop || (c.t < 40 && !c.still)) ? `tum_${c.k % 3}_${(c.t >> 2) & 3}` : 'cr_' + CR[c.k]; one(Q, m, c.x, c.y - (m[0] === 't' ? 8 : -1)); }
    if (e.dying && e.gift) one(Q, 'cr_0', e.gift[0], e.gift[1]); for (const d of e.dust) one(Q, 'gust_' + min(5, floor(d.t / 4.5)), d.x, e.fl + 1, d.f < 0); if (!e.dying) shades(Q, 0); for (const b of e.bits) one(Q, b.n, b.x, b.y);
  },

  // he is in it: its near arm, the rail and its own arm go by in front of him
  front(ctx, e, sx, sy, F) {
    if (!e.has || e.state !== 'seize' || e.dying) return; const N = F.an({ atlas: ONE, kind: e.kind, anim: 'seizeN' }), i = F.frame(e); if (!N || i >= N.frames.length) return;
    for (const n of [N.frames[i], ...((N.more && N.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy);
  },

  die(e, F) {
    unseat(e, F); F.lordFalls(e); e.hoop = e.rug = null; e.next = null; e.hitOnce = true; e.state = 'dying'; e.dt = 0; e.vx = 0; e.lf = -1; e.newly = true; e.harmless = true; e.ph = 2; e.air = 0; for (const c of e.crowns) hop(c); play(e, F, 'death', 1); F.shake(9); F.sfx('sigh');
    e.toX = clampX(e.x); if (!e.king) { e.at = startOf(F.an(e), K(e, F, 'gone')) - 1; e.dt = e.at; } e.king = 0; e.gift = null; const dx = F.p.x - e.x; if (abs(dx) > 20) e.face = sign(dx); return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; e.x += max(-5, min(5, (e.toX - e.x) * 0.2)); const A = F.an(e), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n), t = e.dt - startOf(A, K(e, F, 'gone')); e.lf = fr; e.newly = false; loose(e, F); setBox(e, F);
    if (at('open')) F.sfx('groan'); if (at('let')) F.sfx('thud'); if (at('looks')) F.sfx('sigh'); if (at('drops')) F.sfx('sigh'); if (at('pat1') || at('pat2')) { F.sfx('step'); F.spawnFx('dust', e.x + e.face * 36, e.fl - 52); } if (at('home')) F.sfx('creak'); if (at('still')) { F.sfx('knock'); F.shake(2); }
    // the king: up, his crown off, and on the cushion with it; a bow; and off, through the wall, in no hurry
    const s = e.sh[0]; if (t === 0) { e.sh = [{ clip: 'sh_rise', at: 0, x: e.x + e.face * 26, y: e.fl - 8, vx: e.face * 1.5, vy: 0.16, f: e.face, last: 1 }]; F.sfx('orbRise'); }
    if (t > 0 && s && s.last) { const go2 = (c, f) => { s.clip = c; s.at = 0; s.f = f; s.vx = s.vy = 0; }; if (t === 34) go2('sh_doff', -e.face); if (t === 70) { F.sfx('ting'); e.gift = [e.x + e.face * 22, e.fl - 54]; s.bare = 1; } if (t === 86) go2('sh_bow', sign(F.p.x - s.x) || e.face); if (t === 128) { go2('sh_go', e.face); s.vx = e.face * 0.7; s.vy = -0.5; F.sfx('sigh'); } if (t > 160 && t % 4 === 0) wisps(e, s.x, s.y - 60 + (t % 50), 1); if (t === 214) { wisps(e, s.x, s.y - 70, 14); e.sh = []; F.sfx('orbRise'); } }
    if (at('after')) e.gift = null; if (fr >= K(e, F, 'still') && F.done(e) && t > 230) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; e.sh = []; e.gift = null; }
  },
};
const CR = [1, 4, 2, 0, 0, 1, 4, 3];

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], w = dx * e.face, add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  if (e.ph === 1) { add('grasp', w > 40 && ad < 190 ? 3.2 : 0.4); add('arise', ad < 200 ? 2.8 : 0.5); add('hoop', ad > 100 && room(e) > 150 ? 2.6 : 0.4); add('leap', ad > 130 ? 2.4 : 1.4); add('tilt', e.sinceTilt > 900 ? 2 : 0); }
  else { add('bite', ad < 130 ? 3 : 0.4); add('carpet', room(e) > 150 ? (ad > 80 ? 3.2 : 1) : 0); add('kneel', ad < 190 ? 2.8 : 0.8); add('leap', ad > 110 ? 2 : 1); add('tilt', e.sinceTilt > 1000 ? 1.6 : 0); }
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; start(e, F, k); return; } }
}
function start(e, F, k) {
  if (k === 'arise') { e.tapN = 0; e.taps = abs(F.dx(e)) > 112 ? [1, 0, 1] : [0, 1, 0]; go(e, F, 'draw'); return; }
  if (k === 'tilt') { e.sinceTilt = 0; go(e, F, 'tiltUp'); return; } go(e, F, k + 'Wind');
}
function tap(e, F, n) { const far = e.taps[e.tapN]; go(e, F, far ? 'farHold' : 'nearHold'); e.hold = n; star(e, F, 'glint', n, 'tip'); }
function hold(e, F, m, at, how = 'glint') { go(e, F, m + 'Hold'); e.hold = TELL[m]; star(e, F, how, TELL[m], at); }
// the star is on the thing itself: the point of the sword, the hand that is coming, its lip
function star(e, F, how, n, k) { const A = F.an(e), q = A && A[k] && A[k][0]; F.telegraph(e, how, n, { hold: false, socket: true, tip: q ? [q[0], q[1], 0, 0] : undefined }); }
// into a state, and the movement of its own name (or `clip`): with its king in it, the one that has him in it
function go(e, F, s, clip = s) { e.state = s; e.tick = 0; e.fired = 0; e.hitOnce = false; if (s !== 'leap' && s !== 'crush') e.air = 0; play(e, F, clip, 1); }
function play(e, F, n, again) { const k = e.king && BOTH.test(n) ? n + '2' : n; e.atlas = IN_TWO.test(k) ? TWO : ONE; if (again || e.anim !== k) { F.anim(e, k, true); e.lf = -1; e.newly = true; } }
function rest(e, F, n) { go(e, F, 'recover', 'idle'); e.hold = n; }
function wait(e, F, n) { go(e, F, 'wait', 'idle'); e.cd = n; }
// cut deep, it tips itself back out of reach
function after(e, F) { const deep = e.took > e.hpMax * 0.07; e.took = 0; if (deep && e.sinceTilt > 520 && !(e.ph === 1 && e.hp <= e.hpMax * HALF)) { start(e, F, 'tilt'); return; } wait(e, F, F.irnd(16, 32)); }

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]), clampX = (x) => max(LO, min(HI, x)), room = (e) => (e.face > 0 ? WALL[1] - e.x : e.x - WALL[0]);
const lenOf = (A) => A.dur.reduce((a, b) => a + b, 0), startOf = (A, n) => A.dur.slice(0, n).reduce((a, b) => a + b, 0);
function frameAt(A, t) { const L = lenOf(A); t = A.loop ? ((t % L) + L) % L : max(0, min(L - 1, t)); let i = 0; while (i < A.dur.length - 1 && t >= A.dur[i]) t -= A.dur[i++]; return i; }
function slide(e, d) { if (e.x + d > LO && e.x + d < HI) e.x += d; }
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
const holdHim = (F, x, y) => { const p = F.p; p.x = max(20, min(F.G.rw - 20, x)); p.y = y; p.vx = p.vy = 0; p.state = 'hurt'; p.hurtT = 20; p.onGround = false; p.atk = null; p.inv = max(p.inv, 6); };
function holdAt(e, F, k, dy, u = 0.6, dx = 0) { const A = F.an(e), q = (A && A[k] && A[k][F.frame(e)]) || [60, -70], p = F.p, gx = e.x + (q[0] + dx) * e.face, gy = e.fl + q[1] + dy; holdHim(F, p.x + (gx - p.x) * u, p.y + (gy - p.y) * u); }
// sat in it: his own legs over the edge of the seat, and he is held by the chest till then. What is on the near side of him is drawn over him (front, below)
const CARRY = { anim: 'hurt', t: 8 }, SIT_UP = { anim: 'heel', t: 4 }, SIT_BACK = { anim: 'slide', t: 0 };
function seat(e, F) {
  const p = F.p, fr = F.frame(e), s = K(e, F, 'sat'); e.has = 1; p.face = e.face; if (e.state !== 'seize' || fr < s || fr === K(e, F, 'shove')) { p.pose = CARRY; holdAt(e, F, 'handN', 40, e.state === 'seize' ? 0.7 : 1); return; }
  const down = fr === s || fr === K(e, F, 'press') || fr === K(e, F, 'press2'); p.pose = down ? SIT_BACK : SIT_UP; holdAt(e, F, 'seat', down ? -5 : 16, 1, 8);
}
function unseat(e, F) { if (e.has) { e.has = 0; if (F.p) F.p.pose = null; } }
function setBox(e, F) {
  const b = e.box || (e.box = [0, 0, 0, 0]), s = e.state, put4 = (x0, x1, h, y = 0) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = e.fl - h - y; b[3] = h; }; void F;
  if (s === 'leap') put4(-46, 48, 120, (e.air || 0) + 10); else if (/^(crush|sat|lost|lose)$/.test(s)) put4(-48, 52, 96); else if (/^(lie|right)$/.test(s) || (s === 'over' && e.tick > 11)) put4(-70, 44, 78); else if (/^(tilt|tiltUp|stampWind|over)$/.test(s)) put4(-60, 50, 118);
  else if (s === 'grasp' || s === 'stoop' || s === 'far' || s === 'hoop' || s === 'catch') put4(-30, 78, 112); else if (s === 'bite') put4(-20, 84, 106); else put4(-46, 50, 122);
}

// ---------------------------------------------------------------- what is loose
const wisps = (e, x, y, n) => { for (let i = 0; i < n && e.bits.length < 40; i++) { const a = i * 2.4 + (e.t || 0); e.bits.push({ n: 'wisp_' + (i & 1), x: x + Math.cos(a) * 14, y: y + sin(a) * 18, vx: Math.cos(a) * 0.7, vy: -0.5 - abs(sin(a)) * 0.8, t: i * 3 }); } };
const gust = (e, d) => { for (const f of [-1, 1]) e.dust.push({ x: e.x + f * d, f, t: 0 }); };
function flee(e, F, x, y) { e.king = 0; e.sh.push({ clip: 'sh_flee', at: 0, x: e.x + x, y: e.fl + y + 70, vx: -e.face * 0.7, vy: -5.2, f: e.face }); wisps(e, e.x + x, e.fl + y, 12); F.sfx('orbRise'); F.sfx('groan'); }
function spill(e, F) { const x = e.x - e.face * 64, y = e.fl - 128; for (let i = 0; i < 8; i++) e.crowns.push({ k: i, x: x + (i - 4) * 4, y: y + (i % 3) * 8, vx: -e.face * (0.6 + (i % 4) * 0.75) * (i % 3 === 2 ? -0.9 : 1), vy: -2.4 - (i % 5) * 0.8, t: i * 3, b: 0 }); void F; }
const HOP = 14, hop = (c) => { c.hop = { t: 0, x: c.x, y: c.y }; c.t = 0; };
function loose(e, F) {
  const p = F.p, h = e.hoop; if (e.thrown > 0 || (p.state === 'hurt' && !p.dead)) { e.thrown = max(0, (e.thrown || 0) - 1); if (p.x < 44 || p.x > F.G.rw - 44) { p.x = max(44, min(F.G.rw - 44, p.x)); p.vx *= -0.3; } }   // (thrown or struck, he comes up against the wall: no blow puts him out of the door)
  if (h) {
    h.t++; if (h.st === 'roll') {
      h.v -= 0.088; h.x += h.d * h.v; h.way = (h.way || 0) + h.v; if (h.v < 0 && !h.turned) { h.turned = 1; h.hit = 0; F.sfx('ting'); F.telegraph(e, 'glint', 14, { hold: false, tip: [(h.x - e.x) * e.face, -30] }); } if (h.t % 22 === 0) F.sfx('step');
      if (h.x < WALL[0] + 12 || h.x > WALL[1] - 6) { h.x = max(WALL[0] + 12, min(WALL[1] - 6, h.x)); if (h.v > 0) { h.v = -h.v * 0.8; F.sfx('clank'); } }
      if (!h.hit && !p.dead && F.overlap(hb(p), [h.x - 9, e.fl - 22, 18, 22])) { h.hit = 1; F.hurt(share(e, F, 'hoop'), h.x - h.d * sign(h.v) * 20); }
      if (e.state === 'hoopIdle' && struck(e, F, [h.x - 16, e.fl - 30, 32, 32], 'hoop')) { h.st = 'flat'; h.t = 0; h.y = e.fl - 20; F.sfx('clang'); F.sfx('ting'); F.freeze(4); F.shake(3); F.spawnFx('spark', h.x, e.fl - 12); }
      if (h.v < -7.5 || (h.v < 0 && (h.x - e.x) * h.d < 40)) { if (e.state !== 'catch') e.hoop = null; }
    } else { const g = e.x + e.face * 96; if (h.t < 14) { h.x += (g - h.x) / (15 - h.t); h.y = e.fl - 4 - 34 * sin(h.t / 14 * PI); } else if (h.t === 14) { F.sfx('ting'); h.y = e.fl; } }
  }
  for (const c of e.crowns) { c.t++; const h = c.hop; if (h) { const A = F.an(e), q = A && A[c.k < 4 ? 'postN' : 'postF'], g = (q && q[F.frame(e)]) || [-34, -150], u = min(1, ++h.t / HOP); c.x = h.x + (e.x + g[0] * e.face - h.x) * u; c.y = h.y + (e.fl + g[1] - h.y) * u - 92 * u * (1 - u); if (u === 1) { c.on = 1; F.sfx('ting'); } continue; } if (c.still) continue; c.vy += 0.24; c.x += c.vx; c.y += c.vy; if (c.x < WALL[0] || c.x > WALL[1]) { c.vx = -c.vx; c.x += c.vx; } if (c.y >= e.fl && c.vy > 0) { c.y = e.fl; c.b++; c.vy *= -0.42; c.vx *= 0.7; if (c.b === 1) F.sfx(c.k % 3 ? 'ting' : 'clank'); if (c.b > 3) { c.still = 1; } } }
  if (e.crowns.some((c) => c.on)) e.crowns = e.crowns.filter((c) => !c.on);
  for (const s of e.sh) { s.at++; s.x += s.vx; s.y += s.vy; if (!s.last) { if (s.at > 26) s.vy = min(-1.4, s.vy + 0.5); if (s.at % 5 === 0) wisps(e, s.x, s.y - 40, 1); if (s.at > 74) { s.gone = 1; wisps(e, s.x, s.y - 60, 10); } } } if (e.sh.some((s) => s.gone)) e.sh = e.sh.filter((s) => !s.gone);
  if (e.dust.length) { for (const d of e.dust) { d.t++; d.x += d.f * max(0, 1.6 - d.t * 0.08); } e.dust = e.dust.filter((d) => d.t < 27); }
  for (const b of e.bits) { b.t++; b.x += b.vx + sin((b.t + b.y) * 0.1) * 0.3; b.y += b.vy; b.vx *= 0.96; if (b.t > 26) b.n = 'wisp_2'; if (b.t > 44) b.n = 'wisp_3'; } e.bits = e.bits.filter((b) => b.t < 60);
}
function put(Q, atlas, A, i, x, y, flip) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = atlas; for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
function one(Q, n, x, y, flip = false) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
function shades(Q) { const { e, F } = Q; for (const s of e.sh) { const A = F.an({ atlas: TWO, kind: e.kind, anim: s.clip }); if (A) put(Q, TWO, A, frameAt(A, s.at), s.x, s.y, s.f < 0); } }
// the carpet: out of the seat, down, and along; the roll of it at the end while it is going out, a fringe when it is out; and a shiver along it before it is pulled
function rug(Q) {
  const { e } = Q, r = e.rug; if (!r) return; const f = r.f, n = round(r.n), at = (d) => r.x0 + f * d, flip = f < 0;
  const end = r.st === 'out' ? n : n - 14, wave = r.st === 'tug' ? r.n - ((r.t * 9) % (r.max + 40)) : r.st === 'in' ? 20 : -99; for (let d = 0; d < end; d += 32) { const w = min(32, end - d), k = d <= wave && wave < d + 32 ? 'wave_' + ((r.t >> 2) & 1) : 'run'; strip(Q, k, at(d), e.fl + 3, w, flip); }
  if (r.st === 'out') { const k = n < r.max * 0.4 ? 0 : n < r.max * 0.75 ? 1 : 2; one(Q, `roll_${k}_${(r.t >> 1) & 3}`, at(n), e.fl + 3, flip); } else if (n > 14) one(Q, 'hem', at(end), e.fl + 3, flip);
  one(Q, 'spill_' + (r.st === 'tug' ? (r.t >> 2) & 1 : 0), r.x0 - f * 50, e.fl + 3, flip);
}
// (as much of a length of it as there is room for)
function strip(Q, n, x, y, w, flip) { const { ctx, cx, cy } = Q; if (w >= 32) { one(Q, n, x, y, flip); return; } ctx.save(); ctx.beginPath(); const X = round(x - cx); ctx.rect(flip ? X - w : X, round(y - cy) - 60, w, 80); ctx.clip(); one(Q, n, x, y, flip); ctx.restore(); }

export default lean(boss, { atk: (e) => ATK.has(e.state) || e.state === 'sit', reel: (e) => /^(sat|lie|lost|cough|stoop)$/.test(e.state), hide: 0.06, open: 62, hugN: 110, floor: (e) => e.fl, glint: (e) => [e.x - (e.state === 'lie' ? e.face * 20 : 0), e.fl - (/^(lie|right)$/.test(e.state) ? 104 : /^(sat|lost|crush)$/.test(e.state) ? 142 : 182)] });
