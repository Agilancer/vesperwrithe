// A lord of the Black Procession: The Siege Bride (ramparts_7v, the hall under the leap). Art: tools/art/bosses/procession_37.mjs -> atlases boss_procession_37 (dressed, and what comes loose)
// and boss_procession_37_two (what was under it).
// A boss module: see the contract at the top of src/bosses/index.js. She is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in her place).
//
// She was promised the city. She came for it on the day, with everybody, and the gate was shut; she has been laying siege to it in the dress ever since. The dress is a siege tower. The bouquet is
// five maces and some roses. She has got in now, by the wall, and has set the hall out for it, and stood the groom up, and nobody has come. Then somebody comes.
// Her gown turns a blade (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing she has done, and whenever something has gone wrong for her.
//   The bouquet    up in both hands, and down. Step back
//   The toss       she turns her back to him, and shuts her eyes, and wishes, and throws it over her shoulder. Get out from under. Or strike it as it comes down: he has caught it. She is so pleased
//   The harpoon    level, at the height of his chest, the whole length of the hall. Duck. It has a rope to it, and now she gathers up all three storeys and comes along the rope in her stockings. Stay down: she goes over him.
//                  At the end of it she has to get it out of the wall again
//   The curtsey    the lamps come up in one storey of her gown, and that storey shoots. The lowest: jump. The one over it: duck. Three times, as she pleases
//   Shut up in it  (her guard) she lets herself down into the gown, one storey in another, and looks over the wall. No blade on the ground does anything. From the air, on the crown: it goes down over
//                  her eyes, and the storeys jam. Left alone, she comes up out of it like a thing on a spring
// At half her life one of her own lamps gets at the hide, and all her powder goes at once. After that there is only the frame of it, and her drawers, and her temper.
//   The harpoon    again; and now the last of the kegs are tied on behind her, as they do for a wedding. Duck, and then jump
//   A stone in a stocking   round over her head: it goes at the height of his. Round at her side: it goes along the floor. One of each, in either order
//   The first dance   she has the groom off his foot by a ribbon, and they dance, slowly, in three. One, he goes round low: jump. Two, he goes round high: duck. Three, up, and down on his feet: be
//                  elsewhere. Then the same with the first two changed about. Then she curtseys to him, and the room goes on turning
//   The bouquet and the toss, as before
// Dying she sits down in the middle of it. A hoop comes off a keg and rolls to her, and falls over. She looks at it a while. It fits. She lets down her veil. She is there afterwards.
import { lean, own, his, struck } from './openings.js';
const { abs, sign, min, max, round, floor, sin, cos, PI } = Math;

const ONE = 'boss_procession_37', TWO = 'boss_procession_37_two', FIELD = { room: 'ramparts_7v', x: 19, y: 15, x0: 5, x1: 55 };
export const WALL = [16, 1264], BUTT = [46, 872], LO = 118, HI = 950;   // the ends of the hall; the two butts she has been practising at (tools/art/castle/bridework.mjs); how far the middle of her goes
const HALF = 0.55, V = 44 / 40, RUN = 7, GROOM = 264;
// how long each tell is held (ticks), and what each blow is of her attack
const TELL = { smash: 26, toss: 30, harp: 30, volley: 34, volley2: 30, pop: 30, sling: 30, sling2: 24, dance: 34, beat: 14, alight: 62 };
const DMG = { smash: 1, toss: 0.92, harp: 0.8, run: 0.98, bolt: 0.62, pop: 0.92, bang: 0.8, keg: 0.72, stone: 0.86, one: 0.8, two: 0.84, three: 0.98 };
const OPEN = { glee: 98, haul: 104, jam: 124, dizzy: 96 };
const HIDE = ['#3d332b', '#90887d', '#d8c69a'], STONE = ['#5d556c', '#8a8194', '#b9b0b4'], STRAW = ['#7e4414', '#a8661e', '#cc8e34'], OAKC = ['#45271a', '#8a5a30', '#b3824a'];
const ATK = new Set(['wake', 'sob', 'smashWind', 'smashHold', 'smash', 'tossTurn', 'tossWind', 'tossHold', 'toss', 'hope', 'harpWind', 'harpHold', 'harp', 'go', 'run', 'crash', 'volleyWind', 'low', 'high', 'lowShot', 'highShot', 'sink', 'sunk', 'popWind', 'pop',
  'alight', 'bang', 'slingWind', 'whirl', 'sling', 'reel', 'bowl', 'beckon', 'sway', 'oneWind', 'one', 'twoWind', 'two', 'threeWind', 'three', 'honour', 'unjam', 'gasp', 'free']);
const BOTH = /^(idle|walk|turn|smashWind|smashHold|smash|tossWind|tossHold|toss|hope|back|gasp|glee|sorry|harpWind|harpHold|harp|go|run|crash|haul|free)$/, IN_TWO = /2$|^(bang|slingWind|whirl|sling|reel|bowl|slingUp|beckon|sway|one|oneWind|two|twoWind|three|threeWind|honour|dizzy|death)$/;

const boss = {
  area: 'procession_37', id: 'procession_37', name: 'The Siege Bride', pages: [TWO], field: FIELD, remains: true, tall: 150,
  hp: 660, atk: 10, def: 2, xp: 120, gold: [40, 70], w: 40, h: 110, touch: 0, armour: true, weak: ['crush'], resist: [], gentle: true, bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'sob', tick: 0, cd: 60, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, face: -1, bits: [], booms: [], bolts: [], stones: [], kegs: [], bq: null, spear: null, hoop: null, sinceGuard: 0, groom: { x: GROOM, y: e.y, st: 'stand', t: 0, f: 1 } });
    F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; e.atlas = TWO; e.anim = 'death'; e.at = 9999; e.face = 1; e.bq = { st: 'lie', x: e.x + 118, y: e.fl, t: 99 }; } else play(e, F, 'sob');
    setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n); e.lf = fr; e.newly = false;
    loose(e, F); setBox(e, F); e.sinceGuard++;
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && (e.state === 'wait' || e.state === 'recover') && !e.bq && !e.spear && F.need(TWO)) { go(e, F, 'alight'); F.sfx('hiss'); }
    switch (e.state) {
      // ---- her back to the door
      case 'sob': if (ad < 236 || e.tick > 300 || e.hp < e.hpMax) { go(e, F, 'wake'); F.sfx('sigh'); } break;
      case 'wake': if (at('half')) { e.face = -e.face; F.sfx('flap'); } if (at('glad')) F.sfx('sigh'); if (at('looks')) F.sfx('creak'); if (at('war')) { F.sfx('growl'); F.shake(4); petals(e, e.x + e.face * 10, e.fl - 150, 8); } if (F.done(e)) wait(e, F, 16); break;
      case 'wait': {
        if (dx * e.face < -20) { go(e, F, 'turn'); break; } const seen = F.seen(e, 60), want = e.x < LO ? e.face : e.x > HI ? e.face : !seen || ad > 156 ? 1 : ad < 76 ? -1 : 0, d = e.face * want * V;
        if (want && (e.x + d > LO || d > 0) && (e.x + d < HI || d < 0)) { e.x += d; if (!/^walk/.test(e.anim)) play(e, F, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (first && fr % 4 === 1) F.sfx('step'); } else if (!/^idle/.test(e.anim)) play(e, F, 'idle');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('flap'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, max(e.cd, 4)); } break;

      // ================================================================ the bouquet
      case 'smashWind': if (e.tick === 1) F.sfx('creak'); if (F.done(e)) hold(e, F, 'smash', 'bq', 'heavy'); break;
      case 'smashHold': if (e.hold > 8 && ad > 96) slide(e, e.face * 1.3); if (--e.hold <= 0) { go(e, F, 'smash'); F.sfx('swingHeavy'); } break;
      case 'smash': {
        const k = K(e, F, 'hit'); if (fr < k) slide(e, e.face * 5); if (fr === k) hitWith(e, F, [34, -72, 84, 74], 'smash');
        if (at('hit')) { F.sfx('slam'); F.sfx('ting'); F.shake(8); F.freeze(3); const x = e.x + e.face * 88; for (const d of [-20, 0, 20]) F.spawnFx('dust', x + d, e.fl - 2); F.debris(x, e.fl - 6, 6, STONE); petals(e, x, e.fl - 30, 9); } if (F.done(e)) rest(e, F, 26); break;
      }

      // ================================================================ the toss
      case 'tossTurn': if (at('half')) { e.face = -e.face; F.sfx('flap'); } if (F.done(e)) { go(e, F, 'tossWind'); F.sfx('sigh'); } break;
      case 'tossWind': if (F.done(e)) hold(e, F, 'toss', 'bq'); break;
      case 'tossHold': if (--e.hold <= 0) { go(e, F, 'toss'); F.sfx('swing'); } break;
      case 'toss': if (at('let')) { const f = -e.face, d = max(64, min(330, (p.x - e.x) * f)); e.bq = { st: 'fly', x0: e.x + e.face * -20, y0: 176, x: e.x, y: e.fl - 176, tx: clampW(e.x + f * d), t: 0, T: round(40 + d * 0.05), f }; F.sfx('swingHeavy'); F.rune(e.bq.tx, e.fl, e.bq.T, { w: 48 }); } if (F.done(e)) go(e, F, 'hope'); break;
      case 'hope': { const b = e.bq; if (!b) { rest(e, F, 20); break; } if (b.st === 'caught' && e.tick > 6) { go(e, F, 'gasp'); F.sfx('sigh'); } else if (b.st === 'lie' && b.t > 20) { go(e, F, 'back'); b.st = 'home'; b.t = 0; b.x0 = b.x; F.sfx('flap'); } break; }
      case 'back': if (at('got')) { e.bq = null; F.sfx('knock'); } if (F.done(e)) { e.bq = null; rest(e, F, 26); } break;
      case 'gasp': if (at('half')) { e.face = -e.face; F.sfx('flap'); } if (F.done(e)) { go(e, F, 'glee'); e.hold = OPEN.glee; F.sfx('orbRise'); } break;
      case 'glee': if (at('off')) F.sfx('flap'); if (at('land')) { F.sfx('thud'); F.sfx('creak'); F.shake(3); for (const x of [-54, -24, 24, 54]) F.spawnFx('dust', e.x + x, e.fl - 2); } if (e.tick % 9 === 0) petals(e, e.x + sin(e.tick) * 40, e.fl - 150, 1, 1); if (--e.hold <= 0) go(e, F, 'sorry'); break;
      case 'sorry': if (at('reach') && e.bq) { e.bq.st = 'home'; e.bq.t = 0; e.bq.x0 = e.bq.x; F.sfx('flap'); } if (at('got')) { e.bq = null; F.sfx('knock'); } if (F.done(e)) { e.bq = null; after(e, F); } break;

      // ================================================================ the harpoon, and along the rope
      case 'harpWind': if (at('take')) F.sfx('ting'); if (at('level')) F.sfx('creak'); if (F.done(e)) hold(e, F, 'harp', 'hpTip'); break;
      case 'harpHold': if (--e.hold <= 0) { go(e, F, 'harp'); F.sfx('swingHeavy'); } break;
      case 'harp':
        if (at('let')) { e.spear = { st: 'fly', f: e.face, x: e.x + e.face * 116, y: e.fl - 48, t: 0, hit: 0 }; F.sfx('dash'); F.shake(2); }
        if (F.done(e) && e.spear && e.spear.st === 'in' && e.spear.t > 8) { go(e, F, 'go'); F.telegraph(e, 'heavy', 22, { hold: false, socket: true, tip: [48, -74] }); F.sfx('growl'); if (e.ph === 2) for (let i = 0; i < 3; i++) e.kegs.push({ x: e.x - e.face * (30 + 12 * i), y: e.fl - 10, vx: 0, vy: 0, i, t: 0, way: 0, st: 'tied' }); } break;
      case 'go': if (at('up')) { F.sfx('flap'); F.sfx('knock'); } if (F.done(e)) { go(e, F, 'run'); e.hitOnce = false; e.stop = e.face > 0 ? BUTT[1] - 78 : BUTT[0] + 78; } break;
      case 'run': {
        const left = (e.stop - e.x) * e.face, v = min(RUN, 3 + e.tick * 0.4); e.x += e.face * min(v, max(0, left)); if (first && (fr === 1 || fr === 4)) { F.sfx('step'); F.shake(1); F.spawnFx('dust', e.x - e.face * 10, e.fl - 2); }
        hitWith(e, F, [-14, -126, 74, 86], 'run'); if (left <= v) { e.x = e.stop; go(e, F, 'crash'); F.sfx('slam'); F.shake(9); F.freeze(3); F.debris(e.x + e.face * 74, e.fl - 60, 10, STRAW); for (const k of e.kegs) { k.st = 'loose'; k.vx = e.face * (5.4 - k.i * 0.4); k.fuse = 16 + k.i * 9; } } break;
      }
      case 'crash': if (fr === 1 && first) { F.sfx('thud'); for (const x of [-46, 46]) F.spawnFx('dust', e.x + x, e.fl - 2); } if (F.done(e)) { go(e, F, 'haul'); e.spear = null; e.hold = OPEN.haul; F.sfx('groan'); } break;
      case 'haul': if (at('tug')) { F.sfx('creak'); F.debris(e.x + e.face * 78, e.fl - 50, 2, STRAW); } if (--e.hold <= 0) { go(e, F, 'free'); F.sfx('smash'); F.debris(e.x + e.face * 78, e.fl - 50, 9, STRAW); } break;
      case 'free': if (fr === 0) slide(e, -e.face * 3, 1); if (at('home')) F.sfx('ting'); if (F.done(e)) rest(e, F, 8, 1); break;

      // ================================================================ the curtsey
      case 'volleyWind': if (e.tick === 1) F.sfx('flap'); if (F.done(e)) tier(e, F, TELL.volley); break;
      case 'low': case 'high': if (--e.hold <= 0) { go(e, F, e.state + 'Shot'); const y = e.state === 'lowShot' ? 24 : 49; for (let i = 0; i < 4; i++) e.bolts.push({ x: e.x + e.face * (52 - i * 15), y: e.fl - y + [0, 3, -3, 1][i], v: e.face * 9, hit: 0, t: 0 }); F.sfx('swing'); F.sfx('thud'); F.shake(2); puffs(e, e.x + e.face * 54, e.fl - y, 3); } break;
      case 'lowShot': case 'highShot': if (F.done(e)) { e.shots++; if (e.shots >= e.tiers.length) go(e, F, 'volleyUp'); else tier(e, F, TELL.volley2); } break;
      case 'volleyUp': if (at('cough') || (e.tick === 24)) { F.sfx('groan'); puffs(e, e.x + e.face * 34, e.fl - 124, 2); } if (F.done(e)) rest(e, F, 20); break;

      // ================================================================ down in it, and looking over the wall
      case 'sink': e.openT = 0; if (at('shut')) { F.sfx('knock'); F.sfx('thud'); F.shake(3); for (const x of [-46, 46]) F.spawnFx('dust', e.x + x, e.fl - 2); } if (F.done(e)) { go(e, F, 'sunk'); e.hold = 176; e.pecks = 0; } break;
      case 'sunk': if (e.tick % 77 === 60) F.sfx('creak'); if (ad < 96 && e.tick > 60) e.hold--; if (--e.hold <= 0 || e.pecks >= 6) { go(e, F, 'popWind'); F.sfx('growl'); F.telegraph(e, 'heavy', TELL.pop, { hold: false, socket: true, tip: [8, -74] }); } break;
      case 'popWind': if (e.tick % 5 === 0) F.shake(1); if (e.tick >= TELL.pop) { go(e, F, 'pop'); F.sfx('swingHeavy'); } break;
      case 'pop': if (at('hit')) { F.sfx('smash'); F.shake(8); F.freeze(2); for (const x of [-60, -30, 30, 60]) F.spawnFx('dust', e.x + x, e.fl - 2); petals(e, e.x, e.fl - 190, 10); } if (fr <= K(e, F, 'hit')) hitWith(e, F, [-62, -128, 124, 128], 'pop'); if (at('land')) { F.sfx('slam'); F.shake(3); } if (F.done(e)) rest(e, F, 34); break;
      case 'bop': if (F.done(e)) { go(e, F, 'jam'); e.hold = OPEN.jam; } break;
      case 'jam': if (e.tick % 28 === 6) F.sfx('knock'); if (e.tick % 56 === 20) F.sfx('groan'); if (--e.hold <= 0) go(e, F, 'unjam'); break;
      case 'unjam': if (at('crown')) F.sfx('ting'); if (at('up')) { F.sfx('knock'); F.shake(2); } if (F.done(e)) wait(e, F, 24); break;

      // ================================================================ something is burning
      case 'alight':
        if (at('smells')) F.sfx('sigh'); if (at('sees')) { F.sfx('groan'); F.telegraph(e, 'heavy', TELL.alight, { hold: false, socket: true, tip: [30, -40] }); e.mark = F.rune(e.x, e.fl, TELL.alight, { w: 168 }); } for (let i = 0; i < 4; i++) if (at('pat' + i)) F.sfx('step'); if (e.tick % 5 === 0) puffs(e, e.x + sin(e.tick * 1.7) * 44, e.fl - 30 - (e.tick % 40), 1);
        if (F.done(e)) { e.ph = 2; go(e, F, 'bang'); burst(e, F); } break;
      case 'bang': if (e.tick < 5) hitWith(e, F, [-84, -120, 168, 120], 'bang'); if (at('down')) { F.sfx('slam'); F.shake(4); } if (at('sees')) F.sfx('sigh'); if (at('war')) { F.sfx('growl'); F.shake(5); } if (at('reach') && e.bq) { e.bq.st = 'home'; e.bq.t = 0; e.bq.x0 = e.bq.x; } if (at('got')) { e.bq = null; F.sfx('knock'); } if (F.done(e)) { e.bq = null; e.took = 0; wait(e, F, 14); } break;

      // ================================================================ a stone in a stocking
      case 'slingWind': if (at('stoop')) { F.sfx('knock'); F.debris(e.x + e.face * 48, e.fl - 6, 3, STONE); } if (F.done(e)) { e.shots = 0; e.order = F.irnd(0, 1) ? ['whirl', 'reel'] : ['reel', 'whirl']; round_(e, F, TELL.sling); } break;
      // over her head: it goes at the height of his. Round at her side: it goes along the floor
      case 'whirl': case 'reel': if (first && fr === 2) F.sfx('swing'); if (e.hold > 8 && ad < 110) slide(e, -e.face * 0.8); if (--e.hold <= 0) { go(e, F, e.state === 'reel' ? 'bowl' : 'sling'); F.sfx('swingHeavy'); } break;
      case 'sling': case 'bowl': if (at('let')) { const lo = e.state === 'bowl'; e.stones.push(lo ? { x: e.x + e.face * 66, y: e.fl - 26, vx: e.face * 4.8, vy: 1.4, g: 0.3, hop: -1.9, t: 0, hit: 0 } : { x: e.x + e.face * 70, y: e.fl - 58, vx: e.face * 5.4, vy: 0, g: 0, hop: 0, t: 0, hit: 0 }); F.sfx('dash'); } if (at('empty') && e.shots < 1) { e.shots++; round_(e, F, TELL.sling2 + 12); break; } if (F.done(e)) go(e, F, 'slingUp'); break;
      case 'slingUp': if (e.tick === 2) F.sfx('sigh'); if (F.done(e)) rest(e, F, 22); break;

      // ================================================================ the first dance
      case 'beckon': { const g = e.groom; if (at('tug') && g) { g.st = 'fly'; g.t = 0; g.x0 = g.x; g.f = e.face; F.sfx('flap'); } if (at('got')) { e.groom = null; F.sfx('knock'); F.shake(2); } if (F.done(e)) { e.groom = null; go(e, F, 'sway'); e.hold = TELL.dance; e.beats = ['one', 'two', 'three', 'two', 'one', 'three']; e.beat = 0; F.sfx('orbRise'); F.telegraph(e, 'glint', TELL.dance, { hold: false, socket: true, tip: [40, -100] }); } break; }
      case 'sway': if (--e.hold <= 0) beat(e, F); break;
      case 'oneWind': case 'twoWind': case 'threeWind': if (e.tick === 1) F.sfx(e.state === 'threeWind' ? 'creak' : 'flap'); if (ad > 100 && e.tick < 18) slide(e, e.face * 1.8); if (e.tick >= wind(e.state)) { const k = e.beats[e.beat]; go(e, F, k); F.sfx('swingHeavy'); } break;
      case 'one': case 'two': case 'three': {
        const s = e.state, k = K(e, F, 'hit'); if (fr <= k) slide(e, e.face * 2.6); if (fr === k) hitWith(e, F, s === 'one' ? [26, -30, 98, 32] : s === 'two' ? [26, -80, 102, 40] : [24, -96, 60, 96], s);
        if (at('hit')) { if (s === 'three') { F.sfx('slam'); F.shake(7); F.freeze(2); for (const x of [44, 62, 80]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); F.debris(e.x + e.face * 62, e.fl - 6, 5, STONE); } else if (s === 'one') { F.sfx('step'); F.spawnFx('dust', e.x + e.face * 100, e.fl - 2); } }
        if (F.done(e)) { e.beat++; if (e.beat < e.beats.length) beat(e, F); else { go(e, F, 'honour'); e.groom = { x: e.x + e.face * 58, y: e.fl, st: 'stand', t: 0, f: e.face }; F.sfx('flap'); } } break;
      }
      case 'honour': if (F.done(e)) { go(e, F, 'dizzy'); e.hold = OPEN.dizzy; } break;
      case 'dizzy': if (e.tick % 38 === 6) F.sfx('sigh'); if (--e.hold <= 0) after(e, F); break;

      case 'recover': if (--e.hold <= 0) after(e, F); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && p && /^(sunk|popWind)$/.test(e.state)) {
      if (!p.onGround && p.y < e.fl - 18) { go(e, F, 'bop'); F.sfx('clang'); F.sfx('smash'); F.shake(7); F.freeze(7); petals(e, e.x, e.fl - 80, 8); e.openT = 60; }
      else { e.pecks = (e.pecks || 0) + 1; F.sfx('thud'); F.debris(p.x + p.face * 18, e.fl - 30, 2, HIDE); }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the powder goes before she can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.t - (e.shed || 0) > 8) { e.shed = e.t; petals(e, e.x + e.face * 12, e.fl - 96, 3); } }
  },

  draw(ctx, e, sx, sy, F) {
    const Q = { ctx, e, F, cx: e.x - sx, cy: e.y - sy }, rim = !!e.outline, A = F.an(e); if (!A) return;
    if (!rim) { const g = e.groom; if (g && g.st === 'stand') one(Q, 'groom', g.x, g.y + 1, g.f < 0); behind(Q); }
    body(ctx, e, sx, sy, F, A); if (!rim) before(Q);
  },
  // she goes over him along the rope: the gown is on both sides of him
  front(ctx, e, sx, sy, F) { if (e.dying || !(e.state === 'run' || (e.state === 'crash' && e.tick < 8))) return; const A = F.an(e); if (A) body(ctx, e, sx, sy, F, A); },

  die(e, F) {
    F.lordFalls(e); e.spear = null; e.bolts = []; e.stones = []; e.next = null; e.hitOnce = true; e.kegs = []; e.state = 'dying'; e.dt = 0; e.vx = 0; e.lf = -1; e.newly = true; e.harmless = true; e.ph = 2; play(e, F, 'death', 1); F.shake(9); F.sfx('groan'); petals(e, e.x, e.fl - 110, 14);
    if (!e.groom) e.groom = { x: e.x - e.face * 70, y: e.fl, st: 'stand', t: 0, f: e.face }; e.toX = clampX(e.x); const dx = F.p.x - e.x; if (abs(dx) > 20) e.face = sign(dx); if (!e.bq || e.bq.st === 'home') e.bq = { st: 'drop', x: e.x + e.face * 40, y: e.fl - 90, vx: e.face * 1.8, vy: -2.6, t: 0, f: e.face }; return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; e.x += max(-5, min(5, (e.toX - e.x) * 0.2)); const A = F.an(e), fr = F.frame(e), first = fr !== e.lf || e.newly, at = (n) => first && fr === K(e, F, n), s0 = startOf(A, K(e, F, 'sees')), t = e.dt - s0; e.lf = fr; e.newly = false; loose(e, F); setBox(e, F);
    if (at('looks')) F.sfx('sigh'); if (at('sat')) { F.sfx('slam'); F.sfx('rattle'); F.shake(5); for (const x of [-50, -20, 20, 50]) F.spawnFx('dust', e.x + x, e.fl - 2); petals(e, e.x, e.fl - 60, 10); } if (at('sobs')) F.sfx('sigh');
    // the hoop: along the floor to her, slower and slower, and over
    if (t === -40) { e.hoop = { x: e.x + e.face * 210, y: e.fl - 8, st: 'roll', way: 0, t: 0 }; F.sfx('ting'); } const h = e.hoop; if (h) { h.t++; if (h.st === 'roll') { const g = e.x + e.face * 50, d = (g - h.x) * 0.055; h.x += d; h.way += abs(d); if (h.t % 14 === 0 && abs(d) > 0.8) F.sfx('step'); if (abs(g - h.x) < 5) { h.st = 'down'; h.t = 0; F.sfx('ting'); } } }
    if (at('got')) { e.hoop = null; F.sfx('ting'); } if (at('on')) F.sfx('orbRise'); if (at('smiles')) F.sfx('sigh'); if (at('veil')) F.sfx('flap');
    if (fr >= K(e, F, 'still') && F.done(e)) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; e.hoop = null; }
  },
};

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], w = dx * e.face, r = room(e), add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  add('smash', w > 24 && ad < 176 ? 3 : 0.3); add('toss', ad > 60 ? 2.4 : 1); add('harp', r > 260 && ad > 90 ? 2.8 : r > 260 ? 0.6 : 0);
  if (e.ph === 1) { add('volley', ad > 70 ? 2.6 : 1.2); add('guard', e.sinceGuard > 900 ? 2 : 0); } else { add('sling', ad > 90 ? 2.6 : 0.5); add('dance', ad < 210 ? 3 : 1); }
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; start(e, F, k); return; } }
}
function start(e, F, k) {
  if (k === 'toss') { go(e, F, 'tossTurn', 'turn'); return; } if (k === 'guard') { e.sinceGuard = 0; go(e, F, 'sink'); F.sfx('creak'); return; } if (k === 'dance') { go(e, F, 'beckon'); return; }
  if (k === 'volley') { e.shots = 0; const a = F.irnd(0, 1); e.tiers = a ? ['low', 'high', F.irnd(0, 1) ? 'low' : 'high'] : ['high', 'low', F.irnd(0, 1) ? 'low' : 'high']; go(e, F, 'volleyWind'); return; } go(e, F, k + 'Wind');
}
function round_(e, F, n) { const k = e.order[e.shots]; go(e, F, k); e.hold = n; star(e, F, k === 'reel' ? 'glint' : 'heavy', n, 'slEnd'); }
function tier(e, F, n) { const k = e.tiers[e.shots]; go(e, F, k); e.hold = n; star(e, F, 'glint', n, k === 'low' ? 'slit2' : 'slit1'); F.sfx('ting'); }
const wind = (s) => TELL.beat + (s === 'threeWind' ? 22 : 15);   // (she makes much of the third)
function beat(e, F) { const k = e.beats[e.beat], n = wind(k + 'Wind'); if (F.dx(e) * e.face < -30) e.face = -e.face; go(e, F, k + 'Wind'); F.telegraph(e, k === 'three' ? 'heavy' : 'glint', n, { hold: false, socket: true, tip: k === 'three' ? [20, -178] : k === 'one' ? [-100, -22] : [-94, -108] }); }
function hold(e, F, m, at, how = 'glint') { go(e, F, m + 'Hold'); e.hold = TELL[m]; star(e, F, how, TELL[m], at); }
// the star is on the thing itself: the point of the harpoon, the bouquet, the loop that is going to shoot
function star(e, F, how, n, k) { const A = F.an(e), q = A && A[k] && A[k][0]; F.telegraph(e, how, n, { hold: false, socket: true, tip: q ? [q[0], q[1], 0, 0] : undefined }); }
function go(e, F, s, clip = s) { e.state = s; e.tick = 0; e.hitOnce = false; play(e, F, clip, 1); }
function play(e, F, n, again) { const k = e.ph === 2 && BOTH.test(n) ? n + '2' : n; e.atlas = IN_TWO.test(k) ? TWO : ONE; if (again || e.anim !== k) { F.anim(e, k, true); e.lf = -1; e.newly = true; } }
function rest(e, F, n) { go(e, F, 'recover', 'idle'); e.hold = n; }
function wait(e, F, n) { go(e, F, 'wait', 'idle'); e.cd = n; }
// cut deep, she lets herself down out of the way
function after(e, F) { const deep = e.took > e.hpMax * 0.07; e.took = 0; if (deep && e.ph === 1 && e.sinceGuard > 520 && e.hp > e.hpMax * HALF) { start(e, F, 'guard'); return; } wait(e, F, F.irnd(16, 32)); }

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]), clampX = (x) => max(LO, min(HI, x)), clampW = (x) => max(WALL[0] + 26, min(WALL[1] - 26, x)), room = (e) => (e.face > 0 ? BUTT[1] - e.x : e.x - BUTT[0]);
const startOf = (A, n) => A.dur.slice(0, n).reduce((a, b) => a + b, 0);
function slide(e, d, any) { if (any || (e.x + d > LO && e.x + d < HI)) e.x += d; }
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function setBox(e, F) {
  const b = e.box || (e.box = [0, 0, 0, 0]), s = e.state, put4 = (x0, x1, h) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = e.fl - h; b[3] = h; }; void F;
  if (/^(sunk|popWind|bop)$/.test(s) || (s === 'sink' && e.tick > 9)) put4(-50, 50, 74); else if (s === 'jam') put4(-50, 50, 88); else if (/^(smash|sling|bowl)$/.test(s)) put4(-44, 60, 118); else if (s === 'haul') put4(-48, 54, 116); else put4(-46, 48, 132);
}

// ---------------------------------------------------------------- what is loose
const petals = (e, x, y, n, soft) => { for (let i = 0; i < n && e.bits.length < 70; i++) { const a = i * 2.4 + (e.t || 0) * 0.7; e.bits.push({ k: 'petal', i: (i + (e.t || 0)) % 6, x: x + cos(a) * 12, y: y + sin(a) * 8, vx: soft ? cos(a) * 0.4 : cos(a) * 1.7, vy: soft ? 0.2 : -1.2 - abs(sin(a)) * 1.6, t: 0, life: 110 }); } };
const puffs = (e, x, y, n) => { for (let i = 0; i < n && e.bits.length < 70; i++) e.bits.push({ k: 'puff', x: x + (i % 3 - 1) * 9, y: y - i * 3, vx: (i % 2 ? 0.3 : -0.2), vy: -0.5 - 0.2 * i, t: -i * 2, life: 26 }); };
const boom = (e, F, x) => { e.booms.push({ n: 'boom_', x, y: e.fl, t: 0 }); F.sfx('smash'); F.sfx('slam'); F.shake(9); };
function burst(e, F) {
  e.tg = null; if (e.mark) e.mark.t = e.mark.n; e.mark = null;   // (it has gone off: nothing is left to warn of)
  e.booms.push({ n: 'blast_', x: e.x, y: e.fl, t: 0 }); F.sfx('smash'); F.sfx('slam'); F.shake(15); F.freeze(6); F.debris(e.x, e.fl - 50, 14, [...HIDE, ...OAKC]);
  for (let i = 0; i < 12; i++) { const a = -PI * (0.08 + 0.84 * (i / 11)); e.bits.push({ k: 'scrap', i: i % 6, x: e.x + cos(a) * 36, y: e.fl - 48 + sin(a) * 20, vx: cos(a) * (2.4 + (i % 3)), vy: sin(a) * (4.4 + (i % 4) * 0.7) - 1, t: 0, life: 300, b: 0 }); }
  e.bq = { st: 'drop', x: e.x + e.face * 34, y: e.fl - 90, vx: e.face * 1.7, vy: -3.4, t: 0, f: e.face };
}
function loose(e, F) {
  const p = F.p, b = e.bq, s = e.spear, g = e.groom;
  if (b) {
    b.t++;
    if (b.st === 'fly') {
      const u = min(1, b.t / b.T); b.x = b.x0 + (b.tx - b.x0) * u; const h = b.y0 + (24 - b.y0) * u + 4 * 34 * u * (1 - u); b.y = e.fl - h;
      if (u > 0.5 && h < 104 && struck(e, F, [b.x - 30, b.y - 30, 60, 60], 'toss')) { b.st = 'caught'; b.t = 0; b.vy = -4.4; b.vx = sign(p.x - e.x) * 0.6; F.sfx('clang'); F.sfx('ting'); F.freeze(6); F.shake(4); F.spawnFx('spark', b.x, b.y); petals(e, b.x, b.y, 16); }
      else if (u >= 1) { b.st = 'lie'; b.t = 0; b.y = e.fl; F.sfx('slam'); F.sfx('ting'); F.shake(7); for (const d of [-22, 0, 22]) F.spawnFx('dust', b.x + d, e.fl - 2); F.debris(b.x, e.fl - 6, 6, STONE); petals(e, b.x, e.fl - 26, 9); if (!p.dead && F.overlap(hb(p), [b.x - 27, e.fl - 50, 54, 50])) F.hurt(share(e, F, 'toss'), b.x - b.f * 10); }
    } else if (b.st === 'caught' || b.st === 'drop') { b.vy += 0.26; b.x = clampW(b.x + b.vx); b.y += b.vy; if (b.y >= e.fl - 24 && b.vy > 0) { b.st = 'lie'; b.t = 0; b.y = e.fl; F.sfx('ting'); F.sfx('thud'); F.shake(2); } }
    else if (b.st === 'home') { const u = min(1, b.t / 14), gx = e.x + e.face * 42, gy = e.fl - (/^sorry/.test(e.anim) ? 70 : 108); b.x = b.x0 + (gx - b.x0) * u; b.y = e.fl - 24 + (gy - e.fl + 24) * u - 60 * u * (1 - u) * 2; }
  }
  if (s) { s.t++; if (s.st === 'fly') { for (let i = 0; i < 2 && s.st === 'fly'; i++) { s.x += s.f * 6.5; if (!s.hit && !p.dead && F.overlap(hb(p), [min(s.x, s.x - s.f * 60), s.y - 6, 60, 12])) { s.hit = 1; F.hurt(share(e, F, 'harp'), s.x - s.f * 60); } const w = s.f > 0 ? BUTT[1] : BUTT[0]; if ((s.x - w) * s.f >= 0) { s.x = w; s.st = 'in'; s.t = 0; F.sfx('clank'); F.sfx('knock'); F.shake(4); F.debris(w - s.f * 4, s.y, 7, STRAW); } } } }
  if (g) { g.t++; if (g.st === 'fly') { const u = min(1, g.t / 11), gx = e.x + e.face * 38; g.x = g.x0 + (gx - g.x0) * u; g.y = e.fl - 40 * 4 * u * (1 - u) * 0.5; } }
  for (const o of e.bolts) { o.t++; o.x += o.v; if (!o.hit && !p.dead && F.overlap(hb(p), [o.x - 10, o.y - 3, 20, 6])) { o.hit = 1; for (const q of e.bolts) if (abs(q.x - o.x) < 90) q.hit = 1; F.hurt(share(e, F, 'bolt'), o.x - o.v * 4); o.gone = 1; } if (o.x < WALL[0] + 2 || o.x > WALL[1] - 2) { o.gone = 1; F.sfx('step'); F.debris(o.x, o.y, 2, OAKC); } } if (e.bolts.some((o) => o.gone)) e.bolts = e.bolts.filter((o) => !o.gone);
  for (const o of e.stones) {
    o.t++; o.vy += o.g; o.x += o.vx; o.y += o.vy; if (o.y > e.fl - 9 && o.vy > 0) { o.y = e.fl - 9; o.vy = o.hop; F.sfx('thud'); F.shake(1); F.spawnFx('dust', o.x, e.fl - 2); F.debris(o.x, e.fl - 6, 2, STONE); }
    if (!o.hit && !p.dead && F.overlap(hb(p), [o.x - 9, o.y - 9, 18, 18])) { o.hit = 1; F.hurt(share(e, F, 'stone'), o.x - o.vx * 6); } if (o.x < WALL[0] + 10 || o.x > WALL[1] - 10 || o.t > 260) { o.gone = 1; F.sfx('smash'); F.shake(3); F.debris(o.x, o.y, 12, STONE); }
  } if (e.stones.some((o) => o.gone)) e.stones = e.stones.filter((o) => !o.gone);
  for (const k of e.kegs) {
    k.t++; if (k.st === 'tied') { const gx = e.x - e.face * (112 + 32 * k.i), d = (gx - k.x) * 0.24; k.x += d; k.way += d; k.vy += 0.34; k.y += k.vy; if (k.y > e.fl - 10) { k.y = e.fl - 10; k.vy = e.state === 'run' ? -1.6 - (k.t * 7 + k.i * 5) % 3 * 0.6 : 0; if (e.state === 'run' && k.i === 0) F.sfx('step'); } } else { k.x += k.vx; k.way += k.vx; k.vx *= 0.93; k.y = min(e.fl - 10, k.y + 3); }
    const touch = !p.dead && F.overlap(hb(p), [k.x - 9, k.y - 9, 18, 18]); if ((k.st === 'tied' && touch && e.state === 'run' && p.inv <= 0) || (k.st === 'loose' && --k.fuse <= 0)) { k.gone = 1; boom(e, F, k.x); if (!p.dead && F.overlap(hb(p), [k.x - 32, e.fl - 58, 64, 58])) F.hurt(share(e, F, 'keg'), k.x); }
    if (k.t % 4 === 0) e.bits.push({ k: 'puff', x: k.x, y: k.y - 12, vx: 0, vy: -0.7, t: 0, life: 20 });
  } if (e.kegs.some((k) => k.gone)) e.kegs = e.kegs.filter((k) => !k.gone);
  for (const o of e.booms) o.t++; if (e.booms.some((o) => o.t > 34)) e.booms = e.booms.filter((o) => o.t <= 34);
  for (const o of e.bits) {
    o.t++; if (o.t < 0) continue; if (o.k === 'petal') { o.vx *= 0.96; o.vy = min(0.75, o.vy + 0.07); if (o.y < e.fl - 1) { o.x += o.vx + sin((o.t + o.i * 9) * 0.12) * 0.5; o.y += o.vy; } else o.y = e.fl - 1; } else if (o.k === 'puff') { o.x += o.vx; o.y += o.vy; }
    else { if (o.still) continue; o.vy += 0.22; o.x = clampW(o.x + o.vx); o.y += o.vy; if (o.y > e.fl - 5 && o.vy > 0) { o.y = e.fl - 5; o.vy *= -0.35; o.vx *= 0.5; if (++o.b > 2) o.still = 1; } }
  } if (e.bits.length) e.bits = e.bits.filter((o) => o.t < o.life);
}

// ---------------------------------------------------------------- drawn
function body(ctx, e, sx, sy, F, A) { const i = F.frame(e); for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy); }
function one(Q, n, x, y, flip = false) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
// a cord from one place to another, hanging `sag` in the middle: two tones and an ink under them, laid in level runs
function cord(Q, x0, y0, x1, y1, sag, T) {
  const { ctx, cx, cy } = Q; if (x1 < x0) [x0, y0, x1, y1] = [x1, y1, x0, y0]; const X0 = round(x0 - cx), n = max(1, round(x1 - x0)), Y = (i) => round(y0 - cy + (y1 - y0) * i / n + sag * 4 * (i / n) * (1 - i / n)), R = []; let a = 0; for (let i = 1; i <= n; i++) if (i === n || Y(i) !== Y(a)) { R.push([X0 + a, Y(a), i - a]); a = i; }
  for (const [c, d, h] of [[T[0], -1, 4], [T[1], 0, 1], [T[2], 1, 1]]) { ctx.fillStyle = c; for (const [x, y, w] of R) ctx.fillRect(x, y + d, w, h); }
}
// the lamp behind the loop that is going to shoot: its light falls out along the way the bolts will go
function beam(Q) {
  const { ctx, e, F, cx, cy } = Q, k = e.state === 'low' ? 'slit2' : 'slit1', q = hand(e, F, k, [48, k === 'slit2' ? -24 : -48]), x0 = round(q[0] - cx), y0 = round(q[1] - cy), L = min(1, e.tick / 9) * 96, f = e.face, late = e.hold < 9 && e.hold & 2; ctx.save();
  for (const [c, a, g] of [['#ffc23c', late ? 0.5 : 0.3, 0.13], ['#fff3a8', late ? 0.8 : 0.5, 0.05]]) { ctx.fillStyle = c; ctx.globalAlpha = a; for (let i = 0; i < L; i += 8) { const h = 1 + round(1 + i * g); ctx.fillRect(f > 0 ? x0 + i : x0 - i - 8, y0 - h, 8, h * 2); } } ctx.restore();
}
const ROPE = ['#140d1f', '#d8c69a', '#8a6a4a'], RIBBON = ['#140d1f', '#ea7a66', '#b8383c'];
const hand = (e, F, k, d) => { const A = F.an(e), q = (A && A[k] && A[k][F.frame(e)]) || d; return [e.x + q[0] * e.face, e.fl + q[1]]; };
function behind(Q) {
  const { e, F } = Q, s = e.spear, b = e.bq; if (s) { const t = [s.x - s.f * 106, s.y + (s.st === 'in' && s.t < 14 ? round(sin(s.t * 2) * 2 * (1 - s.t / 14)) : 0)], h = e.state === 'crash' ? [e.x + e.face * 20, e.fl - 60] : hand(e, F, 'handF', [40, -70]), slack = s.st === 'fly' ? 10 : /^(harp)$/.test(e.state) ? 3 : 0; if ((t[0] - h[0]) * s.f > 6) cord(Q, h[0], h[1], t[0], t[1], slack, ROPE); one(Q, s.st === 'in' ? 'spearIn' : 'spear', s.x, t[1], s.f < 0); }
  for (const k of e.kegs) if (k.st === 'tied') cord(Q, e.x - e.face * 26, e.fl - 44, k.x, k.y - 6, 5, RIBBON);
  if (b && b.st === 'lie') one(Q, 'bqDown_' + (b.t < 6 ? 1 : 0), b.x, e.fl + 1, (b.f || 1) < 0); if (b && b.st === 'home') { const h = hand(e, F, 'handN', [40, -100]); cord(Q, h[0], h[1], b.x, b.y, 6, RIBBON); }
  const h = e.hoop; if (h) { if (h.st === 'roll') one(Q, 'hoop_' + (((floor(h.way * 0.16) % 4) + 4) % 4), h.x, h.y, e.face > 0); else one(Q, 'hoopDown', h.x, e.fl); }
  for (const o of e.bits) if (o.k === 'scrap') one(Q, `scrap_${o.i}_${o.still ? 0 : (o.t >> 3) & 1}`, o.x, o.y);
}
function before(Q) {
  const { e, F } = Q, b = e.bq, g = e.groom; if (g && g.st === 'fly') { const h = hand(e, F, 'handN', [50, -110]); cord(Q, h[0], h[1], g.x, g.y - 50, 4, RIBBON); one(Q, 'groomFly_' + (g.t < 6 ? 1 : 0), g.x, g.y - 50, e.face > 0); }
  if (/^(low|high)$/.test(e.state)) beam(Q);
  for (const o of e.bolts) one(Q, 'bolt', o.x, o.y, o.v < 0); for (const o of e.stones) one(Q, 'stone_' + ((o.t >> 2) & 3), o.x, o.y, o.vx < 0); for (const k of e.kegs) { one(Q, 'keg_' + (((floor(k.way * 0.13) % 4) + 4) % 4), k.x, k.y); if ((k.t >> 1) & 1) { Q.ctx.fillStyle = '#ffd94c'; Q.ctx.fillRect(round(k.x - Q.cx) - 1, round(k.y - Q.cy) - 13, 3, 3); } }
  if (b && b.st !== 'lie') one(Q, 'bq_' + ((b.t >> 2) & 7), b.x, b.y, (b.f || 1) < 0);
  for (const o of e.bits) if (o.k !== 'scrap' && o.t >= 0) one(Q, o.k === 'petal' ? 'petal_' + ((o.i + (o.y < e.fl - 1 ? o.t >> 3 : 0)) % 6) : 'puff_' + min(3, floor(o.t / 6.5)), o.x, o.y);
  for (const o of e.booms) if (o.t >= 0) one(Q, o.n + min(6, [0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3][o.t] ?? 4 + floor((o.t - 14) / 7)), o.x, o.y);
}

export default lean(boss, { atk: (e) => ATK.has(e.state), reel: (e) => /^(glee|haul|jam|bop|dizzy)$/.test(e.state), hide: 0.06, open: 62, hugN: 110, floor: (e) => e.fl, glint: (e) => [e.x, e.fl - (/^(jam|bop)$/.test(e.state) ? 116 : /^(haul|dizzy)$/.test(e.state) ? 148 : 164)] });
