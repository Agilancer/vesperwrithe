// A lord of the Black Procession: The Last Procession (ossuary_3v, the nave the bones are carried through). Art: tools/art/bosses/procession_19.mjs -> atlases
// boss_procession_19 (six men, a bier, and what comes loose), boss_procession_19_two (who is in it).
// A boss module: see the contract at the top of src/bosses/index.js. He is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in his place).
//
// A king died, and would not stay dead, and it was thought best to put him a long way down. Six men took him on their shoulders and set off. They have been going a long time:
// there is nothing in the cowls now but the men who promised. They are not wicked, they are at work, and he is in the way. Every man of them is a figure of his own, and the
// bier another, and the fight puts them together (`e.co`): so each keeps his own step, and any of them can be cut out from under it.
// His hide turns a blade (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing they have done, and whenever it has gone wrong.
//   THE BEARERS    the mechanic of it. Cut at them while they are open and the nearest goes down, and the bier sags where he was; he lies there, gets up, and hurries after it.
//                  Two down at once and they cannot hold it: it goes over on the floor, king and all, and that is a long opening
//   Ram            it goes down to the ends of their arms and they run at him with it, ram's heads foremost. Jump the heads (the rest of it does no harm). Let them run into a pier at the
//                  end of the nave, and they are all on their backs
//   Censer         they rock the bier, and the censer swings, and wider, and up over their heads with its coals alight, and comes over at the height of a man's head: duck, three times. Coals fly out at the end of it, and burn where they fall
//   Hand           the lid lifts. An arm comes out, and it is a long one, and feels about, and comes down flat. Step away; then it is there to be cut
//   Heave          up over their heads with it, and down: be out from under, or in the air. Then they have to sit down for a minute
//   The door shut  (their guard) cut deep in one opening they stand the coffin on its end and get behind it, six cowls peeping round. No blade gets through it. A heavy blow has it over on top of
//                  them; or go round behind, where they are. Left alone with a man before it they let it fall on him: it is a hundred and ninety high
// At half his life the lid comes off. He has had enough of being carried. He stands up like a plank, puts on the pall, and catches the lid as it comes down.
//   Smite          the sceptre, over the top: step back, or be in under his arm
//   Reap           the sceptre round along the floor, behind him and before: jump
//   Kneel          he lifts it upright, and his six men kneel. So kneel: what goes out from it both ways goes over a man who is down, and through one who is not
//   Lie down       he is so tired. The lid goes on the floor, and he goes on the lid, full length, like a tree; and he is asleep, two seconds, with his hands folded
//   Behind the lid (his guard) a crown and four fingers. A heavy blow takes it out of his hands
//   Bring it up    once they have got themselves together at the bier he beats on the floor with the lid, and the six of them come through at a run with it empty: jump. He stands and waits till it is by (`attend`)
// Dying he gives up what he is holding, and looks for his men, and here they come with it. He takes his crown off, shuts his eyes, and falls into it backward. They put the lid on. It is a
// long way down yet, and there is nobody to make them go: so they lie down round him. They are there afterwards.
import { lean, own, his } from './openings.js';
const { abs, sign, min, max, round, floor, sin, cos, PI } = Math;

const ONE = 'boss_procession_19', TWO = 'boss_procession_19_two', T = 16, FIELD = { room: 'ossuary_3v', x: 129.5, y: 19, x0: 107, x1: 156 };
export const WALL = [1712, 2496];   // the faces of the two great piers, that the ram's heads go into
const HALF = 0.55, REACH = 98, LO = WALL[0] + REACH + 4, HI = WALL[1] - REACH - 4;   // REACH: from the middle of the bier to the noses of the rams
const POLE = 50, LOW = 23, HIGH = 65, FLOOR = 3, AT = [54, 4, -46, 32, -18, -66];   // how high its poles are, and where along it each man walks: three on this side, three on that
const TELL = { ram: 34, swing: 34, heave: 32, timber: 30, smite: 27, low: 26, bid: 40, lay: 36, run: 36 };
const DMG = { ram: 0.95, censer: 0.88, coal: 0.55, hand: 0.92, heave: 0.98, timber: 1, smite: 0.98, low: 0.92, bid: 0.85, lay: 1, run: 0.9 };   // shares of his attack
const OPEN = { crash: 128, spill: 122, pinned: 132, sleep: 112 };
const OAK = ['#3a2226', '#6e4438', '#a87850'], WAXC = ['#c9b68a', '#efe2c0'], STONE = ['#5d556c', '#8a8194', '#b9b0b4'], FL = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const ATK = new Set(['ramWind', 'ramHold', 'ram', 'swingWind', 'swingHold', 'swing', 'hand', 'heaveWind', 'heaveHold', 'heave', 'raise', 'stood', 'timberWind', 'timber', 'unraise', 'topple', 'break', 'rise', 'wheel',
  'smiteWind', 'smiteHold', 'smite', 'lowWind', 'lowHold', 'low', 'bidWind', 'bidHold', 'bid', 'layWind', 'layHold', 'lay', 'guard', 'unguard', 'call']);

const boss = {
  area: 'procession_19', id: 'procession_19', name: 'The Last Procession', pages: [TWO], field: FIELD, remains: true, tall: 150,
  hp: 610, atk: 11.2, def: 2, xp: 120, gold: [40, 70], w: 40, h: 96, touch: 0, armour: true, weak: ['crush'], resist: [], bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'wait', cd: 70, ph: 1, lf: -1, last: '', liveCycle: true, fl: e.y, took: 0, cutN: 0, face: e.face || -1, coals: [], fires: [], puffs: [], lid: null, wave: null, bits: [], sinceUp: 0 });
    e.co = { x: e.x, face: e.face, h: POLE, to: POLE, sp: 1, tilt: 0, way: 0, mode: 'carry', open: 0, pic: null, at: 0, turn: -1, up: -1, a: 0, w: 0, len: 34, t: 0 };
    e.men = AT.map((f, i) => ({ i, t: i < 3 ? i : 3, f, r: i < 3 ? 1 : -1, st: 'on', at: i * 9, x: e.x, y: 0, way: 0 }));
    e.atlas = ONE; F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = e.st = 'remains'; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; atRest(e); }
    F.anim(e, 'bier3'); setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') return; if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), c = e.co, fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    company(e, F); loose(e, F); setBox(e, F); e.sinceUp++;
    if (e.ph === 1 && e.hp <= e.hpMax * HALF && (e.state === 'wait' || e.state === 'recover') && F.need(TWO)) { stop(e); go(e, 'break'); }
    switch (e.state) {
      // ================================================================ the six of them
      case 'wait': {
        if (e.ph === 2) { kingWaits(e, F, dx, ad); break; }
        if (c.h !== c.to) break; if (dx * e.face < -30) { go(e, 'wheel'); c.turn = 0; F.sfx('creak'); break; }
        const seen = F.seen(e, 60), want = out(e) ? 0 : !seen || ad > 190 ? 1 : ad < 118 ? -1 : 0, v = 0.62;   // (a man short, they stand there and shake under it)
        if (want && inside(e.x + e.face * want * 4)) move(e, F, e.face * want * v); else c.mode = 'carry';
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad); break;
      }
      case 'wheel': { c.mode = 'wheel'; c.turn = min(1, e.tick / 44); c.a = 0.4 * sin(c.turn * PI) * cos(min(c.turn, 1 - c.turn) * PI); if (e.tick === 22) { e.face = -e.face; c.face = e.face; } if (e.tick % 11 === 5) F.sfx('step'); if (e.tick >= 44) { c.turn = -1; c.a = 0; c.mode = 'carry'; e.state = 'wait'; e.cd = min(e.cd, 10); } break; }

      // ---- with it at the ends of their arms
      case 'ramWind': c.to = LOW; c.sp = 2; if (c.h === LOW) { go(e, 'ramHold'); e.hold = TELL.ram; F.sfx('growl'); F.telegraph(e, 'glint', TELL.ram, { hold: false, tip: [REACH - 4, -LOW] }); } break;
      case 'ramHold': c.mode = 'paw'; if (e.tick % 11 === 3) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * (50 - (e.tick % 3) * 40), e.fl - 2); } if (inside(e.x - e.face * 4) && e.tick < 24) move(e, F, -e.face * 0.5); if (--e.hold <= 0) { go(e, 'ram'); e.v = 1.6; e.ran = 0; e.hitOnce = false; F.sfx('dash'); } break;
      case 'ram': {
        e.v = min(5.4, e.v + 0.34); const nose = e.x + e.face * REACH, wall = WALL[e.face > 0 ? 1 : 0], left = (wall - nose) * e.face;
        if (left <= e.v) { e.x = wall - e.face * REACH; c.x = e.x; crash(e, F, wall); break; }
        move(e, F, e.face * e.v, 'rush'); e.ran += e.v; hitWith(e, F, [66, -LOW - 17, 36, 36], 'ram'); if (e.tick % 7 === 1) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * 70, e.fl - 2); }
        if ((e.x - p.x) * e.face > 70 && e.ran > 170 && left > 110) go(e, 'skid'); break;
      }
      case 'skid': e.v *= 0.9; if (e.v > 0.4 && inside(e.x + e.face * e.v)) move(e, F, e.face * e.v, 'rush'); else { c.mode = 'carry'; } if (e.tick === 2) { F.sfx('creak'); for (const x of [60, 10, -40]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); } if (e.tick > 20) { c.to = POLE; c.sp = 1.4; } if (e.tick > 44) rest(e, F, 40); break;
      case 'crash': c.mode = 'spilt'; if (e.tick === 40 || e.tick === 58) { c.pic = 'bang'; c.at = 0; F.sfx('knock'); } if (--e.hold <= 0) go(e, 'take'); break;

      // ---- the censer
      case 'swingWind': case 'swingHold': {
        const q = e.tick + (e.state === 'swingHold' ? 16 : 0), leg = (x, y, i, j) => x + (y - x) * (0.5 - 0.5 * cos(max(0, min(1, (q - i) / (j - i))) * PI)); if (q === 0) c.a0 = c.a; c.w = 0; c.len = min(40, c.len + 1);
        c.a = q < 11 ? leg(c.a0 || 0, -0.65, 0, 11) : q < 23 ? leg(-0.65, 0.5, 11, 23) : leg(0.5, -2.1, 23, 38) - max(0, q - 38) * 0.008; rock(c, q < 11 ? -3 : q < 23 ? 3 : -7); if (q === 0 || q === 12 || q === 24) F.sfx('creak'); if (q === 38) F.sfx('ting');
        if (e.state === 'swingWind' && e.tick >= 15) { go(e, 'swingHold'); e.tick = -1; F.telegraph(e, 'glint', TELL.swing, { hold: false, tip: [54, -128] }); } else if (e.state === 'swingHold' && e.tick >= TELL.swing) { go(e, 'swing'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      }
      case 'swing': {
        const P0 = 27, n = floor(e.tick / P0), u = (e.tick % P0) / P0, ease = 0.5 - 0.5 * cos(u * PI), s = n % 2 ? -1 : 1; if (n >= 3) { c.w = 0; c.a = 1.2; rock(c, 0); rest(e, F, 38); break; }
        c.a = n ? s * (-1.2 + 2.4 * ease) : -2.2 + 3.4 * ease; rock(c, s > 0 ? 2.6 * sin(u * PI) : -3 * sin(u * PI)); if (n % 2 === 0 && u > 0.1 && u < 0.8 && inside(e.x + e.face * 1.6)) move(e, F, e.face * 1.5);
        if (e.tick % P0 === 1 && n) { e.hitOnce = false; F.sfx('swing'); } if (e.tick % P0 === 24 && n % 2 === 0) cast(e, F, n);
        const q = censerAt(e, F); if (abs(c.a) < 0.95) { const y0 = q[1] - 9; hitWith(e, F, [q[0] - 12, y0, 24, max(4, min(22, -41 - y0))], 'censer'); } break;
      }

      // ---- his hand
      case 'handWind': c.to = 40; c.sp = 1; if (c.h === 40) { go(e, 'hand'); c.pic = 'arm'; c.at = 0; e.hitOnce = false; F.sfx('creak'); } break;
      case 'hand': {
        const A = clipOf(e, F, ONE, 'arm'), i = frameAt(A, c.at), was = frameAt(A, c.at - 1), on = (k) => i !== was && i === A.key[k]; if (on('high')) F.sfx('knock'); if (on('set')) { F.sfx('sigh'); F.telegraph(e, 'glint', 18, { hold: false, tip: [34, -152] }); }
        if (i < A.key.set) { const w = dx * e.face - 124; if (abs(w) > 8 && inside(e.x + e.face * sign(w) * 1.5)) move(e, F, e.face * sign(w) * 1.15); else c.mode = 'carry'; } else c.mode = 'carry';
        if (i === A.key.slap - 1) hitWith(e, F, [92, -112, 46, 66], 'hand'); if (i === A.key.slap) hitWith(e, F, [92, -46, 58, 46], 'hand');
        if (on('slap')) { F.sfx('slam'); F.shake(5); F.spawnFx('dust', e.x + e.face * 116, e.fl - 2); F.spawnFx('dust', e.x + e.face * 138, e.fl - 2); }
        if (c.at >= lenOf(A)) { c.pic = null; c.to = POLE; rest(e, F, 34); } break;
      }

      // ---- up, and down
      case 'heaveWind': c.to = HIGH; c.sp = 1.1; if (e.tick === 1) F.sfx('growl'); if (c.h === HIGH) { go(e, 'heaveHold'); F.telegraph(e, 'heavy', TELL.heave, { hold: false, tip: [0, -HIGH - 6] }); } break;
      case 'heaveHold': { const w = dx * e.face; if (e.tick < 16 && abs(w) > 20 && inside(e.x + e.face * sign(w) * 1.5)) move(e, F, e.face * sign(w) * 1.1); c.shake = (e.tick >> 1) & 1; if (e.tick >= TELL.heave) { c.shake = 0; go(e, 'heave'); e.hitOnce = false; c.to = FLOOR; c.sp = 12; F.sfx('swingHeavy'); } break; }
      case 'heave': c.mode = 'let'; if (c.h === FLOOR && !e.fired) { e.fired = 1; F.sfx('slam'); F.shake(10); F.freeze(3); c.pic = 'bang'; c.at = 0; for (const x of [-84, -40, 6, 50, 92]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); F.debris(e.x, e.fl - 6, 8, OAK); hitWith(e, F, [-88, -44, 180, 44], 'heave'); e.down = e.tick; } if (e.fired && e.tick < e.down + 3) hitWith(e, F, [-88, -40, 180, 40], 'heave'); if (e.fired && e.tick > e.down + 10) go(e, 'puffed'); break;
      case 'puffed': c.mode = 'puffed'; if (e.tick === 24) F.sfx('sigh'); if (e.tick > 74) go(e, 'take'); break;
      case 'take': c.mode = 'carry'; back(e); c.to = POLE; c.sp = e.tick < 10 ? 0 : 1.7; if (e.tick === 10) F.sfx('creak'); if (c.h === POLE) { if (c.out) F.sfx('candle'); c.out = 0; e.state = 'wait'; e.tick = 0; e.cd = F.irnd(24, 40); after(e, F); } break;
      case 'spill': c.mode = 'spilt'; if (e.tick === 46) { c.pic = 'bang'; c.at = 0; F.sfx('knock'); } if (--e.hold <= 0) go(e, 'take'); break;

      // ---- the coffin on its end
      case 'raise': c.mode = 'stand'; c.up = min(6, floor(e.tick / 5)); if (e.tick === 1) { F.sfx('creak'); e.piv = e.x - e.face * 91; } if (e.tick === 11) { c.out = 1; F.sfx('hiss'); const A = clipOf(e, F, ONE, 'up2'); for (let i = 0; i < 4; i++) { const q = A && A['wick' + i] && A['wick' + i][0]; if (q) for (let j = 0; j < 2; j++) puff(e, e.piv + q[0] * e.face, e.fl + q[1] - 3, (j - 0.5) * 0.3, -0.5 - j * 0.25); } } if (e.tick === 30) { F.sfx('slam'); F.shake(4); } if (e.tick >= 36) { go(e, 'stood'); e.hold = 170; e.pecks = 0; } break;
      case 'stood': {
        const w = (p.x - e.piv) * e.face; c.mode = 'stand'; c.up = [6, 6, 6, 5, 6, 6, 7, 6][(e.tick >> 4) & 7]; if (w > 40 && (e.piv + e.face * 2 - WALL[0]) * (WALL[1] - e.piv - e.face * 2) > 0) { e.piv += e.face * 0.3; c.way += 0.3; } if (e.tick % 40 === 20) F.sfx('knock');
        if (w < -26) { e.openT = max(e.openT, 3); if (e.tick % 20 === 4) F.sfx('step'); }   // (nobody is minding their backs)
        if (e.tick > 46 && w > -10 && w < 190 && !p.dead) { go(e, 'timberWind'); F.sfx('creak'); F.telegraph(e, 'heavy', TELL.timber, { hold: false, tip: [0, -190] }); break; } if (--e.hold <= 0) go(e, 'unraise'); break;
      }
      case 'timberWind': c.mode = 'stand'; c.up = e.tick < 10 ? 7 : e.tick < 22 ? 8 : 7; if (e.tick >= TELL.timber) { go(e, 'timber'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'timber': {
        const u = e.tick / 15; c.mode = 'stand'; c.up = max(0, 6 - floor(u * u * 6.4)); if (e.tick === 12) hitPiv(e, F, [60, -118, 116, 74], 'timber');
        if (e.tick === 15) { c.up = 0; F.sfx('slam'); F.shake(12); F.freeze(4); for (const x of [20, 60, 100, 140, 184]) F.spawnFx('dust', e.piv + e.face * x, e.fl - 2); F.debris(e.piv + e.face * 170, e.fl - 6, 9, STONE); }
        if (e.tick >= 15 && e.tick < 18) hitPiv(e, F, [2, -40, 192, 40], 'timber'); if (e.tick > 24) { layDown(e); go(e, 'puffed'); e.tick = 20; } break;
      }
      case 'unraise': c.mode = 'stand'; c.up = max(0, 6 - floor(e.tick / 5)); if (e.tick >= 34) { layDown(e); F.sfx('thud'); go(e, 'take'); } break;
      case 'topple': c.mode = 'topple'; c.up = min(11, 6 + floor((e.tick / 16) ** 1.6 * 5.2)); if (e.tick === 16) { F.sfx('slam'); F.shake(9); F.freeze(4); F.debris(e.piv - e.face * 80, e.fl - 30, 14, OAK); for (const x of [40, 90, 140]) F.spawnFx('dust', e.piv - e.face * x, e.fl - 2); } if (e.tick > 20) { go(e, 'pinned'); e.hold = OPEN.pinned; } break;
      case 'pinned': c.mode = 'pinned'; c.up = 11; if (e.tick % 34 === 12) F.sfx('knock'); if (--e.hold <= 0) go(e, 'heaveoff'); break;
      case 'heaveoff': c.mode = e.tick < 14 ? 'pinned' : 'stand'; c.up = max(0, 11 - floor(e.tick / 4)); if (e.tick === 2) F.sfx('growl'); if (e.tick >= 46) { layDown(e); F.sfx('thud'); go(e, 'take'); } break;

      // ================================================================ the lid comes off
      case 'break': {
        e.openT = 0; back(e); if (e.tick === 1) { c.to = FLOOR; c.sp = 9; F.sfx('creak'); } if (c.h === FLOOR && !e.fired) { e.fired = 1; F.sfx('slam'); F.shake(8); for (const x of [-80, 0, 88]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); }
        c.mode = e.tick < 34 ? 'let' : 'away'; if (e.tick === 40 || e.tick === 56 || e.tick === 66 || e.tick === 74) { c.pic = 'bang'; c.at = 0; F.sfx('knock'); F.shake(3); }
        if (e.tick === 86) {   // away it goes, up out of sight. It will be back
          c.pic = null; c.open = 1; F.sfx('smash'); F.shake(11); F.freeze(7); F.debris(e.x + e.face * 40, e.fl - 44, 18, [...OAK, '#dcae48', '#7c3c90']); e.lid = { x: c.x, y: e.fl - 50, up: 0, a: 0 }; e.crown = { x: c.x + c.face * 38, y: e.fl - 58, vx: -c.face * 1.6, vy: -12.5, t: 0 }; e.pall = { x: c.x, y: e.fl - 52, t: 0, x0: c.x, x1: c.x - c.face * 84 }; for (let i = 0; i < 4; i++) bit(e, 'wax_' + (i & 1), c.x + [-60, 60, -50, 50][i], e.fl - 60, i & 1 ? 2 : -2, -4);
          e.ph = 2; e.called = e.t + 900; e.atlas = TWO; e.face = -c.face; e.x = c.x - c.face * 60; go(e, 'rise'); F.anim(e, 'rise', true); e.lf = -1;
        }
        break;
      }
      case 'rise': {
        const t0 = startOf(F.an(e), K(e, F, 'lidded')), l = e.lid; if (at('flung')) e.pall = null; if (at('crowned')) e.crown = null; if (at('stood')) { F.sfx('creak'); F.shake(3); } if (at('over')) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 24, e.fl - 2); } if (at('reach')) F.sfx('sigh'); if (at('flung')) F.sfx('swing'); if (at('crowned')) F.sfx('ting'); if (e.crown) { const w = startOf(F.an(e), K(e, F, 'crowned')) - e.at, A = F.an(e), q = A.crown && A.crown[K(e, F, 'crowned')]; if (w <= 20 && q) { e.crown.x = e.x + q[0] * e.face; e.crown.y = e.fl + q[1] - w * 13; e.crown.down = 1; } }
        if (l) { if (l.up < 40) { l.up++; l.y -= 13 - l.up * 0.12; l.x += (e.x + e.face * 40 - l.x) * 0.05; l.a += 0.36; } else { const left = t0 - e.at; if (left <= 22) { l.x = e.x + e.face * 38; l.y = e.fl - 74 - left * 17; l.a = 0; l.fall = 1; } if (left <= 0) { e.lid = null; F.sfx('slam'); F.shake(9); F.freeze(4); F.spawnFx('dust', e.x + e.face * 34, e.fl - 2); F.spawnFx('dust', e.x + e.face * 50, e.fl - 2); } } }
        if (F.done(e)) { e.lid = null; wait(e, F, 34); } break;
      }

      // ================================================================ the king
      case 'turn': if (at('half')) { e.face = -e.face; F.sfx('knock'); } if (F.done(e)) { const k = e.next; e.next = null; if (k) start(e, F, k); else wait(e, F, e.cd); } break;
      case 'smiteWind': case 'lowWind': case 'bidWind': case 'layWind': {
        if (e.at === 1) F.sfx(e.state === 'layWind' ? 'creak' : 'growl'); if (e.state === 'layWind' && at('down')) { F.sfx('slam'); F.shake(4); F.spawnFx('dust', e.x + e.face * 70, e.fl - 2); e.lid = { flat: 1, x: e.x + e.face * 64 }; }
        if (F.done(e)) { const m = e.state.slice(0, -4); go(e, m + 'Hold'); F.anim(e, m + 'Hold', true); e.hold = TELL[m]; if (m === 'bid') { F.sfx('orbRise'); F.sfx('step'); e.kneel = 1; } F.telegraph(e, m === 'smite' ? 'glint' : 'heavy', TELL[m], { hold: false, tip: m === 'lay' ? [4, -140] : anchor(e, F, 'mace') }); } break;
      }
      case 'smiteHold': case 'lowHold': case 'bidHold': case 'layHold': if (--e.hold <= 0) { const m = e.state.slice(0, -4); go(e, m); F.anim(e, m, true); e.lf = -1; e.hitOnce = false; F.sfx(m === 'bid' ? 'cast' : 'swingHeavy'); } break;
      case 'smite': {
        const k = K(e, F, 'stroke'); if (at('stroke')) { F.sfx('slam'); F.shake(7); F.spawnFx('dust', e.x + e.face * 132, e.fl - 2); F.debris(e.x + e.face * 132, e.fl - 6, 6, STONE); }
        if (fr === k - 1) hitWith(e, F, [58, -196, 60, 74], 'smite'); if (fr === k) hitWith(e, F, e.at < startOf(F.an(e), k) + 2 ? [84, -150, 62, 150] : [88, -46, 62, 46], 'smite'); if (F.done(e)) rest(e, F, 28); break;
      }
      case 'low': { const k = K(e, F, 'stroke'); if (at('stroke')) F.shake(3); if (fr === k - 1) hitWith(e, F, [-104, -28, 124, 28], 'low'); if (fr === k) hitWith(e, F, [0, -28, 130, 28], 'low'); if (F.done(e)) rest(e, F, 28); break; }
      case 'bid': if (at('thump')) { F.sfx('toll'); F.shake(6); F.freeze(2); F.spawnFx('dust', e.x + e.face * 30, e.fl - 2); e.wave = { x: e.x + e.face * 30, t: 0 }; e.hitOnce = false; } if (F.done(e)) rest(e, F, 34); break;
      case 'lay': {
        const k = K(e, F, 'slam'); if (fr === k - 1) hitWith(e, F, [30, -104, 86, 80], 'lay'); if (fr === k) hitWith(e, F, [2, -42, 132, 42], 'lay'); if (at('slam')) { F.sfx('slam'); F.shake(13); F.freeze(5); for (const x of [0, 40, 90, 130]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); }
        if (F.done(e)) { go(e, 'sleep'); F.anim(e, 'sleep', true); e.hold = OPEN.sleep; } break;
      }
      case 'sleep': if (e.tick % 46 === 22) { F.sfx('sigh'); puff(e, e.x + e.face * 122, e.fl - 34, 0.25 * e.face, -0.5, 1); } if (--e.hold <= 0) { go(e, 'wake'); F.anim(e, 'wake', true); F.sfx('creak'); } break;
      case 'wake': if (at('up')) { e.lid = null; F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 14, e.fl - 2); } if (at('caught')) F.sfx('thud'); if (F.done(e)) rest(e, F, 10); break;
      case 'guard': e.openT = 0; if (at('shut')) { F.sfx('door'); F.spawnFx('dust', e.x + e.face * 30, e.fl - 2); } if (e.pecks >= 4) { e.pecks = 0; start(e, F, 'low'); break; } if (F.done(e) || --e.hold <= 0) { go(e, 'unguard'); F.anim(e, 'unguard', true); } break;
      case 'unguard': if (F.done(e)) wait(e, F, 12); break;
      case 'reel': if (e.tick < 16) { e.x += (e.toX - e.x) * 0.2; if (e.tick === 4 || e.tick === 10) F.spawnFx('dust', e.x + e.face * 6, e.fl - 2); } if (at('down')) { F.sfx('thud'); F.shake(5); } if (at('up')) { e.lid = null; F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 14, e.fl - 2); } if (at('caught')) F.sfx('thud'); if (F.done(e)) rest(e, F, 12); break;
      case 'call': if (at('one') || at('two')) { F.sfx('knock'); F.sfx('thud'); F.shake(5); F.spawnFx('dust', e.x + e.face * 36, e.fl - 2); } if (at('one')) { c.mode = 'hoist'; c.ft = 0; c.rt = 0; e.runHit = false; } if (F.done(e)) { e.state = 'attend'; e.tick = 0; F.anim(e, 'idle'); } break;
      case 'attend': if (!/^(hoist|across)$/.test(c.mode) || (c.mode === 'across' && min((c.x - e.x) * c.face, (c.x - p.x) * c.face) > 120)) wait(e, F, 16); break;   // (he stands back, and lets them through)

      case 'recover': if (--e.hold <= 0) after(e, F, true); break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (own(a) && e.state === 'stood' && F.p) {
      const behind = (p.x - e.piv) * e.face < -26; if (behind || a.cls === 'heavy') { e.pecks += behind ? 1 : 2; if (e.pecks >= 2) { go(e, 'topple'); F.sfx('smash'); F.shake(6); F.freeze(5); } } else { F.sfx('clank'); F.debris(e.piv + e.face * 10, e.fl - 60, 3, OAK); }
    }
    if (own(a) && e.state === 'guard') {
      if (a.cls === 'heavy' && F.frame(e) >= K(e, F, 'shut')) { go(e, 'reel'); F.anim(e, 'reel', true); e.guarded = e.t + 620; F.sfx('smash'); F.shake(8); F.freeze(5); F.debris(e.x + e.face * 34, e.fl - 70, 10, OAK); const to = max(WALL[0] + 124, min(WALL[1] - 124, e.x - e.face * 46)); e.toX = to; e.lid = { x: e.x + e.face * 30, y: e.fl - 76, vx: 0, vy: -4.7, g: 0.42, r: 0.158, a: 2, fly: 1, to: to + e.face * 64 }; } else { e.pecks = (e.pecks || 0) + 1; F.sfx('clank'); F.debris(e.x + e.face * 48, e.fl - 60, 3, OAK); }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the lid comes off before it can be ended
    if (his(a) && e.openT > 0) { e.took += dmg; if (e.ph === 1 && !/^(pinned|topple|stood|crash|spill|break)$/.test(e.state)) { e.cutN += dmg; if (e.cutN > e.hpMax * 0.034) { e.cutN = 0; fell(e, F); } } }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = (e.t || 0) + (e.dt || 0), c = e.co, rim = !!e.outline, Q = { ctx, e, F, cx, cy };
    // the six who are not under it: against the wall, in the dark of it
    if (!rim) for (const m of e.men) if (m.st === 'wall' || m.st === 'walk') { const n = 'd' + (m.i % 3), k = e.kneel ? 'kneel' : m.st === 'walk' ? 'run' : 'stand', A = clipOf(e, F, ONE, n + k); if (A) put(Q, ONE, A, frameAt(A, e.kneel ? min(e.kn || 0, 11) : m.st === 'walk' ? m.way * 0.4 : m.at + tk), m.x, m.y, m.face < 0); }
    if (e.state === 'remains' || e.ph === 1) { drawCompany(Q, tk, rim, e.state !== 'remains'); if (!rim) drawLoose(Q, tk); return; }
    const inIt = (e.state === 'rise' && F.frame(e) < K(e, F, 'over')) || (e.dying && F.frame(e) >= K(e, F, 'off') + 1), lidUnder = e.lid && e.lid.flat, body = () => { const A = F.an(e); if (!A || (e.dying && e.dt > T3)) return; const i = F.frame(e), up = /^(lay|sleep|wake)$/.test(e.state) && A.frames[i] && lidUnder ? 7 : 0; for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy - up); };
    if (rim) { if (!e.untargetable) body(); return; }
    if (lidUnder) one(Q, 'lid_flat', e.lid.x, e.fl, e.face < 0);
    if (inIt) { body(); drawCompany(Q, tk, false, true); } else { drawCompany(Q, tk, false, true); body(); }
    drawLoose(Q, tk);
  },

  die(e, F) {
    F.lordFalls(e); e.coals = []; e.fires = []; e.wave = null; e.next = null; e.hitOnce = true; e.kneel = 0; e.state = 'dying'; e.dt = 0; e.vx = 0; e.lf = -1; e.harmless = true; e.ph = 2; e.atlas = TWO; F.anim(e, 'death', true); F.shake(9); F.sfx('sigh');
    const c = e.co; c.open = 1; c.pic = null; c.up = -1; c.turn = -1; e.crown = e.pall = null; e.toX = max(WALL[0] + 180, min(WALL[1] - 180, e.x)); { const had = e.lid && (e.lid.flat || e.lid.fly) ? e.lid : null; e.lid = had && had.flat ? { flat: 1, x: had.x, to: e.toX + e.face * 84 } : { x: had ? had.x : e.x + e.face * 40, y: e.fl - 74, vx: 0, vy: 0, a: PI / 4 * 1.1, fly: 1, hit: 1, to: e.toX + e.face * 84 }; } c.x0 = c.x; c.h0 = c.h; c.goal = e.toX - e.face * 62; c.face = sign(c.goal - c.x) || c.face; for (const m of e.men) { m.x0 = manX(e, m); m.st = 'called'; m.at = 0; } return true;
  },
  dieThink(e, F) {
    if (e.state === 'remains') return; e.dt++; if (e.toX !== undefined) { const d = e.toX - e.x; e.x += max(-6, min(6, d * 0.24)); if (abs(d) < 0.5) e.x = e.toX; } const t = e.dt, c = e.co, fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr; loose(e, F); bring(e, F, t);
    if (at('bent')) F.sfx('thud'); if (at('look')) F.sfx('sigh'); if (at('in')) { F.sfx('slam'); F.shake(8); F.spawnFx('dust', c.x - 50, e.fl - 2); F.spawnFx('dust', c.x + 50, e.fl - 2); }
    if (t >= END) { e.state = e.st = 'remains'; e.remains = true; e.untargetable = true; atRest(e); }
  },
};

// ---------------------------------------------------------------- what is done next
function choose(e, F, dx, ad) {
  const L = [], c = e.co, w = dx * e.face, room = (e.face > 0 ? e.x - WALL[0] : WALL[1] - e.x), add = (k, n) => { if (n > 0 && k !== e.last) L.push([k, n]); };
  if (e.ph === 1) { add('ram', ad > 140 ? 3.2 : 1); add('swing', ad > 90 && ad < 220 ? 2.8 : 0.6); add('hand', w > 50 && w < 210 ? 2.8 : 0); add('heave', ad < 110 ? 3.4 : 0.3); add('raise', e.sinceUp > 1500 && room > 190 ? 1.6 : 0); }
  else { add('smite', w > 70 && w < 170 ? 3 : 0.6); add('low', ad < 125 ? 3 : 0.4); add('bid', /^(wall|ready)$/.test(c.mode) ? 2 : 0); add('lay', w > 0 && w < 150 ? 1.7 : 0.7); add('call', c.mode === 'ready' ? 5 : 0); }
  if (e.force === 'call' && e.ph === 2 && c.mode !== 'ready') { e.called = 0; e.cd = 2; return; }
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, n] of L) { s -= n; if (s <= 0) { e.last = k; if (e.ph === 2 && w < 0 && k !== 'low' && k !== 'bid' && k !== 'call') { e.next = k; go(e, 'turn'); F.anim(e, 'turn', true); } else start(e, F, k); return; } }
}
function start(e, F, k) {
  if (e.ph === 1) { go(e, k === 'raise' ? 'raise' : k + 'Wind'); if (k === 'raise') e.sinceUp = 0; return; }
  if (k === 'call') { go(e, 'call'); e.called = e.t + 900; } else if (k === 'guard') { go(e, 'guard'); e.hold = 150; e.pecks = 0; e.guarded = e.t + 620; } else go(e, k + 'Wind'); F.anim(e, e.state, true); e.lf = -1;
}
function go(e, s) { e.state = s; e.tick = 0; e.fired = 0; e.lf = -1; if (e.ph === 1) { e.co.shake = 0; if (s !== 'hand' && s !== 'recover') e.co.pic = null; } }
function rest(e, F, n) { go(e, 'recover'); e.hold = n; e.kneel = e.wave ? e.kneel : 0; if (e.ph === 1) { e.co.mode = 'carry'; e.co.pic = null; } else F.anim(e, 'idle'); }
function wait(e, F, n) { go(e, 'wait'); e.cd = n; F.anim(e, 'idle'); }
// what being cut deep has them do
function after(e, F, ask) {
  const deep = e.took > e.hpMax * 0.075; e.took = 0; if (e.ph === 1) { const room = (e.face > 0 ? e.x - WALL[0] : WALL[1] - e.x); if (deep && e.sinceUp > 560 && room > 190 && !out(e) && e.co.h === POLE) { e.sinceUp = 0; go(e, 'raise'); return; } if (ask) { e.state = 'wait'; e.tick = 0; e.cd = F.irnd(26, 44); } return; }
  if (deep && e.t > (e.guarded || 0)) { start(e, F, 'guard'); return; } wait(e, F, F.irnd(14, 28));
}
function stop(e) { const c = e.co; c.pic = null; c.turn = -1; c.a = 0; c.w = 0; e.coals = []; }
function kingWaits(e, F, dx, ad) {
  if (dx * e.face < -20) { go(e, 'turn'); F.anim(e, 'turn', true); return; } const seen = F.seen(e, 60), want = !seen || ad > 136 ? 1 : ad < 74 ? -1 : 0, v = 54 / 56;
  const d = e.face * want; if (want && (d > 0 ? e.x < WALL[1] - 124 : e.x > WALL[0] + 124)) { e.x += e.face * want * v; if (e.anim !== 'walk') F.anim(e, 'walk'); if (want < 0) e.at = max(0, e.at - 2); if (e.lf !== e.wf && F.frame(e) === 0) F.sfx('knock'); e.wf = e.lf; } else F.anim(e, 'idle');
  if (--e.cd > 0 || !seen || F.p.dead) return; choose(e, F, dx, ad);
}

// ---------------------------------------------------------------- small things
const K = (e, F, name) => { const A = F.an(e), k = A && A.key ? A.key[name] : undefined; return k === undefined ? 99 : k; };
const inside = (x) => x > LO && x < HI, share = (e, F, m) => round(F.st(e).atk * DMG[m]);
const clipOf = (e, F, atlas, anim) => F.an({ atlas, kind: e.kind, anim });
const lenOf = (A) => A.dur.reduce((a, b) => a + b, 0), startOf = (A, n) => A.dur.slice(0, n).reduce((a, b) => a + b, 0);
function frameAt(A, t) { if (!A) return 0; const L = lenOf(A); t = A.loop ? ((t % L) + L) % L : max(0, min(L - 1, t)); let i = 0; while (i < A.dur.length - 1 && t >= A.dur[i]) t -= A.dur[i++]; return i; }
function anchor(e, F, k) { const A = F.an(e), i = F.frame(e); return (A && A[k] && A[k][i]) || [60, -70]; }
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
function hitPiv(e, F, b, m) { const x = (e.piv - e.x) * e.face; hitWith(e, F, [b[0] + x, b[1], b[2], b[3]], m); }
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
const out = (e) => e.men.reduce((n, m) => n + (m.st !== 'on' ? 1 : 0), 0), rock = (c, t) => { c.rock = t; };
function setBox(e, F) {
  const b = e.box || (e.box = [0, 0, 0, 0]), c = e.co, put4 = (x0, x1, h) => { b[0] = e.face > 0 ? e.x + x0 : e.x - x1; b[2] = x1 - x0; b[1] = e.fl - h; b[3] = h; };
  if (e.ph === 1) { if (c.up >= 0 && e.piv !== undefined) { const lo = c.up > 8, x = (e.piv - e.x) * e.face; if (c.up < 3) { put4(x + 8, x + 176, 48 + c.up * 24); return; } put4(x - (lo ? 150 : 74), x + (lo ? 4 : 12), lo ? 104 : c.up > 3 ? 176 : 90); return; } put4(-78, 80, min(118, c.h + 48)); return; }
  const s = e.state; if ((s === 'smite' || s === 'low') && F.frame(e) >= K(e, F, 'stroke') - (s === 'low' ? 1 : 0) && F.frame(e) <= K(e, F, 'stroke') + 1) { put4(-20, 62, s === 'low' ? 96 : 112); return; } if (s === 'lay' && F.frame(e) < 3) put4(-4, [58, 92, 122][F.frame(e)], [128, 116, 84][F.frame(e)]); else if (s === 'lay' || s === 'sleep') put4(-4, 128, 52); else if (s === 'guard') put4(-30, 46, 136); else if (/^(low|lowHold|reel)$/.test(s)) put4(-26, 34, 100); else put4(-24, 40, 132); void F;
}

// ---------------------------------------------------------------- the six and what they carry
function move(e, F, d, how = 'walk') { e.x += d; const c = e.co; c.x = e.x; c.way += abs(d); c.mode = how; if (how === 'walk' && floor(c.way / 12) !== floor((c.way - abs(d)) / 12)) F.sfx('step'); }
// where each has got to, tick by tick
function company(e, F) {
  const c = e.co; c.t++; if (e.ph === 1 && e.piv === undefined) c.x = e.x; if (c.pic) c.at++; if (c.pic === 'bang' && c.at >= 13) c.pic = null; if (c.h !== c.to) c.h = c.h < c.to ? min(c.to, c.h + c.sp) : max(c.to, c.h - c.sp);
  if (!/^swing/.test(e.state)) { c.w += -sin(c.a) * 0.011 - (c.vx0 ? 0 : 0); c.w *= 0.985; c.a += c.w; c.len += (34 - c.len) * 0.03; c.rock = (c.rock || 0) * 0.85; }
  // the end of it that has lost a man hangs
  let sag = 0; if (c.h > 12) for (const m of e.men) if (m.st !== 'on') sag += m.f / 60 * 7; c.dip = (c.dip || 0) + ((e.ph === 1 && out(e) && c.h > 40 ? 4 : 0) - (c.dip || 0)) * 0.25; c.tilt += (max(-9, min(9, sag + (c.rock || 0))) - c.tilt) * 0.3;
  if (e.ph === 1) {
    for (const m of e.men) { m.at++; if (m.st === 'fall' && m.at >= 22) { m.st = 'lie'; m.at = 0; } else if (m.st === 'lie' && m.at > 120 && !/^(spill|crash)$/.test(e.state)) { m.st = 'up'; m.at = 0; } else if (m.st === 'up' && m.at >= 23) { m.st = 'back'; m.at = 0; } else if (m.st === 'back') { const g = c.x + c.face * m.f, d = g - m.x; m.face = sign(d) || 1; m.x += sign(d) * min(abs(d), 2.6); m.way = (m.way || 0) + 2.6; if (abs(d) < 3) { m.st = 'on'; m.at = 0; } } }
    if (c.mode === 'away') for (const m of e.men) if (m.st === 'on') { m.st = 'walk'; m.x = c.x + c.face * m.f; m.go = spot(m.i); m.at = 0; }
  }
  for (const m of e.men) if (e.kneel && m.st !== 'wall') continue; else if (m.st === 'walk') { const d = m.go - m.x; m.face = sign(d) || 1; m.x += sign(d) * min(abs(d), 2.5); m.way = (m.way || 0) + 2.5; m.y = min(5, (m.y || 0) + 0.2); if (abs(d) < 1) { m.st = 'wall'; m.at = m.i * 7; } } else if (m.st === 'wall') m.face = sign((e.dying ? c.x : F.p.x) - m.x) || 1;
  if (e.ph === 2 && c.mode === 'away' && e.men.every((m) => m.st === 'wall')) c.mode = 'wall'; if (e.kneel) e.kn = (e.kn || 0) + 1; else e.kn = 0;
  if (e.ph === 2 && !e.dying) across(e, F);
}
const GRAVE = [1761, 1859, 1957, 2251, 2349, 2447], spot = (i) => GRAVE[i];   // (each of them by the one that was cut for him: tools/art/castle/cortegework.mjs)
const back = (e) => { for (const m of e.men) if (m.st !== 'on') { if (m.st === 'lie' || m.st === 'fall') { m.st = 'up'; m.at = 0; } } };
// one of them is cut out from under it
function fell(e, F) {
  const p = F.p, c = e.co, L = e.men.filter((m) => m.st === 'on' && m.r > 0).sort((a, b) => abs(c.x + c.face * a.f - p.x) - abs(c.x + c.face * b.f - p.x)); const m = L[0]; if (!m) return; m.st = 'fall'; m.at = 0; m.x = c.x + c.face * m.f; m.face = sign(p.x - m.x) || c.face; F.sfx('thud'); F.sfx('rattle'); F.shake(3); F.spawnFx('dust', m.x, e.fl - 2);
  if (e.men.filter((q) => q.st !== 'on').length >= 2) { stop(e); c.to = FLOOR; c.sp = 7; go(e, 'spill'); e.hold = OPEN.spill; F.sfx('slam'); F.shake(9); F.freeze(5); F.debris(e.x, e.fl - 30, 12, OAK); for (const x of [-70, 0, 80]) F.spawnFx('dust', e.x + e.face * x, e.fl - 2); }
}
function crash(e, F, wall) {
  const c = e.co; go(e, 'crash'); e.hold = OPEN.crash; c.to = FLOOR; c.sp = 3; F.sfx('slam'); F.sfx('smash'); F.shake(14); F.freeze(7); F.debris(wall, e.fl - 24, 16, STONE); F.spawnFx('dust', wall - e.face * 6, e.fl - 2); for (const m of e.men) if (m.r > 0) { m.st = 'fall'; m.at = -m.i * 5; m.x = c.x + c.face * m.f; m.face = c.face; }
  for (let i = 0; i < 4; i++) bit(e, 'wax_' + (i & 1), e.x + e.face * [40, 70, 62, 30][i], e.fl - 70, e.face * (1 + i * 0.4), -3 - i * 0.4);
}
const layDown = (e) => { const c = e.co; e.x = max(LO, min(HI, e.piv + e.face * 91)); c.x = e.x; c.up = -1; e.piv = undefined; c.h = c.to = FLOOR; c.mode = 'let'; };
// through the nave at a run with it, empty
function across(e, F) {
  const c = e.co; if (c.mode === 'wall' && e.t > (e.called || 0) && !e.kneel && e.state !== 'rise') { c.mode = 'muster'; c.ft = 0; } if (!/^(muster|ready|hoist|across|setdown)$/.test(c.mode)) return; c.ft++; const p = F.p;
  if (c.mode === 'muster') {   // (he will be wanting it: they go and stand by it)
    if (c.ft === 1) { c.face = c.x < (WALL[0] + WALL[1]) / 2 ? 1 : -1; for (const m of e.men) m.st = 'run'; }
    for (const m of e.men) if (m.st === 'run' && !e.kneel) { const g = c.x + c.face * m.f, d = g - m.x; m.face = sign(d) || c.face; m.x += sign(d) * min(abs(d), 3.2); m.way = (m.way || 0) + 3.2; m.y = max(0, m.y - 0.2); if (abs(d) < 3) { m.st = 'on'; m.at = 0; m.y = 0; } }
    if (e.men.every((m) => m.st === 'on')) c.mode = 'ready'; return;
  }
  if (c.mode === 'ready') return;
  if (c.mode === 'hoist') {
    c.to = LOW; c.sp = 1.3; if (c.h !== LOW) return; c.rt++; if (c.rt === 1) { F.sfx('growl'); F.sfx('glint'); F.spawnFx('spark', c.x + c.face * REACH, e.fl - LOW); F.rune(p.x, e.fl, TELL.run, { w: 40 }); }
    if (c.rt % 9 === 4) { F.sfx('step'); F.spawnFx('dust', c.x - c.face * 60, e.fl - 2); F.spawnFx('dust', c.x + c.face * 40, e.fl - 2); } if (c.rt >= TELL.run) { c.mode = 'across'; c.v = 1.4; c.rt = 0; F.sfx('dash'); } return;
  }
  if (c.mode === 'across') {
    const left = (WALL[c.face > 0 ? 1 : 0] - c.x) * c.face - REACH; c.v = min(4.9, c.v + 0.28, max(0.5, left * 0.14)); c.x += c.face * c.v; c.way += c.v; if (c.t % 7 === 1) { F.sfx('step'); F.spawnFx('dust', c.x - c.face * 60, e.fl - 2); }
    const x = c.x + c.face * 84; if (!e.runHit && c.v > 1.6 && !p.dead && F.overlap(hb(p), [x - 18, e.fl - LOW - 17, 36, 36])) { e.runHit = true; F.hurt(share(e, F, 'run'), c.x); }
    if (left < 6) { c.mode = 'setdown'; c.to = FLOOR; c.sp = 1.6; } return;
  }
  if (c.h === FLOOR) { F.sfx('thud'); c.mode = 'away'; for (const m of e.men) { m.st = 'walk'; m.x = c.x + c.face * m.f; m.go = spot(m.i); } }
}
// the last of it: they fetch it, they put it down behind him, they carry the lid over, and they lie down
const T0 = 26, T1 = 132, T2 = 186, T3 = 236, END = 370;
function bring(e, F, t) {
  const c = e.co; c.t++; c.a *= 0.95; if (c.pic) c.pic = null;
  if (t <= T0) { for (const m of e.men) { const g = c.x + c.face * m.f, u = t / T0; m.face = sign(g - m.x0) || c.face; m.x = m.x0 + (g - m.x0) * u; m.way = (m.way || 0) + 4; m.y = (m.y || 0) * 0.9; } if (t === T0) { for (const m of e.men) m.st = 'on'; c.to = 41; c.sp = 2.4; F.sfx('creak'); } }
  else if (t < T1) { c.h = min(41, c.h + 2.4); const u = min(1, (t - T0) / (T1 - 14 - T0)), k = u * u * (3 - 2 * u), x = c.x0 + (c.goal - c.x0) * k, d = abs(x - c.x); c.x = x; c.way += d; c.mode = d > 0.2 ? 'walk' : 'carry'; if (d > 0.6 && t % 9 === 0) F.sfx('step'); if (t > T1 - 14) c.h = max(FLOOR, c.h - 5); }
  else { if (t === T1) { c.h = c.to = FLOOR; c.face = -e.face; F.sfx('thud'); c.mode = 'let'; for (const m of e.men) { m.x = c.x + c.face * m.f; m.st = 'by'; m.at = m.i * 5; m.face = sign(e.x - m.x) || 1; } } c.h = c.to = FLOOR; }
  const l = e.lid; if (t > T2 && t <= T3 && l) { const u = (t - T2) / (T3 - T2), x0 = e.x + e.face * 84, m = e.men[0], n = e.men[2]; if (t === T2 + 1) F.sfx('creak'); l.flat = 0; l.held = 1; const v = min(1, max(0, (u - 0.14) / 0.6)); l.x = x0 + (c.x - x0) * v; l.y = e.fl - (u < 0.14 ? 64 * (u / 0.14) : u < 0.8 ? 64 : 64 - 26 * ((u - 0.8) / 0.2)); for (const [q, o] of [[m, 46], [n, -46]]) { q.st = 'bear'; q.x = l.x + o; q.face = sign(c.x - x0); q.way = (q.way || 0) + (v > 0 && v < 1 ? 2 : 0); } }
  if (t === T3) { e.lid = null; c.open = 2; c.lit = 0; F.sfx('door'); F.shake(5); for (const m of e.men) { m.st = 'by'; m.x = c.x + c.face * m.f; m.face = sign(c.x - m.x) || 1; } }
  for (let i = 0; i < 4; i++) { const m = e.men[[5, 3, 2, 0][i]], s = t - T3 - 12 - i * 10; if (s === -8 && m.st === 'by') m.reach = 1; if (s === 0) { c.lit = i + 1; F.sfx('candle'); } if (s === 6) m.reach = 0; }   // (a light at each corner of him, one after another)
  if (t > T3 + 62) for (const m of e.men) { const s = t - T3 - 62 - m.i * 8; if (s >= 0 && m.st === 'by') { m.st = 'fold'; m.at = 0; F.sfx('step'); } if (m.st === 'fold') m.at++; }
}
function atRest(e) { const c = e.co; c.open = 2; c.lit = 4; c.h = c.to = FLOOR; c.dip = 0; c.tilt = 0; c.up = -1; c.turn = -1; c.pic = null; c.mode = 'let'; e.lid = null; e.coals = []; e.fires = []; for (const m of e.men) { m.st = 'fold'; m.at = 999; m.y = 0; m.x = c.x + c.face * m.f; m.face = sign(-m.f * c.face) || 1; } }

// ---------------------------------------------------------------- what flies about
const bit = (e, n, x, y, vx, vy) => e.bits.push({ n, x, y, vx, vy, t: 0 }), puff = (e, x, y, vx, vy, k = 0) => { if (e.puffs.length < 16) e.puffs.push({ x, y, vx, vy, t: 0, k }); };
function hookAt(e, F) { const c = e.co, A = clipOf(e, F, ONE, pic(e)), h = (A && A.hook && A.hook[0]) || [97, -95]; return [c.x + h[0] * c.face, e.fl + h[1] + (base(e) - c.h) + (c.dip || 0)]; }
function censerAt(e, F) { const c = e.co, h = hookAt(e, F); return [(h[0] - e.x) * e.face + sin(c.a) * c.len, h[1] - e.fl + cos(c.a) * c.len]; }
function cast(e, F, n) {
  const q = censerAt(e, F), x = e.x + q[0] * e.face, y = e.fl + q[1]; F.sfx('hiss'); for (let i = 0; i < 3; i++) { const tx = max(WALL[0] + 14, min(WALL[1] - 14, x + e.face * (46 + i * 54 + (n ? 26 : 0)))), N = 34 + i * 5, g = 0.15; e.coals.push({ x, y, vx: (tx - x) / N, vy: (e.fl - 3 - y) / N - g * N / 2, g, t: 0, k: i }); F.rune(tx, e.fl, N, { w: 22 }); }
}
function loose(e, F) {
  const p = F.p, c = e.co;
  for (const q of e.coals) { q.t++; q.vy += q.g; q.x += q.vx; q.y += q.vy; if (q.y >= e.fl - 3) { q.gone = 1; e.fires.push({ x: q.x, t: 0, k: q.k }); F.spawnFx('spark', q.x, e.fl - 4); if (q.k === 0) F.sfx('candle'); } } e.coals = e.coals.filter((q) => !q.gone);
  for (const q of e.fires) { q.t++; if (q.t > 6 && q.t < 78 && !p.dead && p.y > e.fl - 10 && abs(p.x - q.x) < 13 && !(e.burnt > e.t)) { e.burnt = (e.t || 0) + 40; F.hurt(share(e, F, 'coal'), q.x); } } e.fires = e.fires.filter((q) => q.t < 90);
  for (const q of e.bits) { q.t++; q.vy += 0.2; q.x += q.vx; q.y += q.vy; if (q.y > e.fl - 2) { q.y = e.fl - 2; q.vy *= -0.4; q.vx *= 0.7; } } e.bits = e.bits.filter((q) => q.t < 120);
  const P = e.pall; if (P) { P.t++; const u = min(1, P.t / 34); P.x = P.x0 + (P.x1 - P.x0) * u; P.y = e.fl - 52 + (52 - 34) * u - 330 * u * (1 - u); if (P.t === 34) F.sfx('step'); } const C = e.crown; if (C && !C.down) { C.t++; C.x += C.vx; C.y += C.vy; }
  for (const q of e.puffs) { q.t++; q.x += q.vx; q.y += q.vy; q.vx *= 0.97; } e.puffs = e.puffs.filter((q) => q.t < 54);
  if (e.ph === 1 && c.up < 0 && c.t % (/^swing/.test(e.state) ? 5 : 13) === 0) { const q = censerAt(e, F); puff(e, e.x + q[0] * e.face, e.fl + q[1] - 10, -e.face * 0.12, -0.42); }
  const w = e.wave; if (w) { w.t++; const f = 12 + w.t * 5.1; for (const s of [-1, 1]) if (!e.hitOnce && !p.dead && F.overlap(hb(p), [w.x + s * f - 7, e.fl - 62, 14, 22])) { e.hitOnce = true; F.hurt(share(e, F, 'bid'), w.x); } if (f > 640) { e.wave = null; e.kneel = 0; } }
  const l = e.lid; if (l && l.flat && l.to !== undefined) l.x += max(-6, min(6, (l.to - l.x) * 0.2)); if (l && l.fly) { const k = floor(l.a / (PI / 4)), tall = 8 + 66 * abs(sin((k * 45 + 20) * PI / 180)); l.vy += l.g || 0.28; l.x += l.vx; if (l.to !== undefined && (l.hit || l.vy > 0)) l.x += max(-3, min(3, (l.to - l.x) * 0.12)); l.y += l.vy; l.a += l.hit ? 0.1 : l.r || 0.2; if (l.hit || l.y > e.fl - tall) { l.y = e.fl - tall; if (!l.hit) { l.hit = 1; F.sfx('thud'); F.shake(5); F.spawnFx('dust', l.x, e.fl - 2); } l.vy = 0; l.vx *= 0.8; if (tall < 40) { l.fly = 0; l.flat = 1; F.sfx('knock'); F.shake(3); F.spawnFx('dust', l.x - 50, e.fl - 2); F.spawnFx('dust', l.x + 50, e.fl - 2); } } }
}

// ---------------------------------------------------------------- drawn
function put(Q, atlas, A, i, x, y, flip, tint = null) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = atlas; for (const n of [A.frames[i], ...((A.more && A.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, round(x - cx), round(e.fl + y - cy), flip, tint); e.atlas = a; }
function one(Q, n, x, y, flip = false) { const { ctx, e, F, cx, cy } = Q, a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }
// which picture of the bier it is, and how high its poles are in that picture
function pic(e) {
  const c = e.co; if (c.up >= 0) return 'up' + c.up; if (c.turn >= 0) { const u = min(c.turn, 1 - c.turn) * 2; return u < 0.18 ? 'bier3' : (c.open ? 'bwheel' : 'wheel') + (u < 0.45 ? 0 : u < 0.8 ? 1 : 2); }
  if (c.open === 2) return 'shut' + (c.lit || 0); if (c.open) return 'bare'; if (c.pic) return c.pic; const t = max(0, min(6, 3 + round(c.tilt / 3))); if (t === 3 && (c.mode === 'rush' || c.mode === 'walk')) { const s = sin(c.way * (c.mode === 'rush' ? 0.09 : 0.26)); return s < -0.6 ? 'sway0' : s > 0.6 ? 'sway2' : 'bier3'; } return 'bier' + t;
}
const base = (e) => (e.co.up >= 0 ? 0 : e.co.pic === 'arm' && !e.co.open ? 40 : POLE);
function manX(e, m) { const c = e.co; return m.st === 'on' ? c.x + c.face * m.f : m.x; }
// a man under it: his picture by how high it is and what they are doing
function under(e, m, tk) {
  const c = e.co, h = c.h, n = 'm' + m.t, s = c.mode;
  if (s === 'wheel') return [n + 'walk', tk * 2 + m.i * 9]; if (s === 'puffed') return m.t === 2 || m.i === 0 ? [m.t === 3 ? n + 'stand' : n + 'mop', tk + m.i * 11] : [n + 'stand', tk + m.i * 13]; if (/^(ready|muster)$/.test(s) && e.kneel) return [n + 'kneel', min(e.kn || 0, 11)]; if (s === 'let' || s === 'spilt' || (h < 10 && s !== 'carry')) return [n + (h > 34 ? 'heave' : 'stand'), tk + m.i * 13];
  if (h > 53) return [n + 'heave', h > 63 ? (tk % 10 < 5 ? 15 : 20) : 10]; if (s === 'rush') return [n + 'rush', c.way * 0.16 + m.i * 5]; if (s === 'paw') return [n + 'stoop', tk + m.i * 5]; if (h < 14) return [n + 'lift', 0]; if (h < 33) return [n + 'stoop', tk]; if (h < 46) return [n + 'lift', 20]; if ((c.dip || 0) > 1 && h - c.dip - m.f * sin(c.tilt * PI / 180) < POLE - 2) return [n + 'dip', tk + m.i * 5]; return s === 'walk' ? [n + 'walk', c.way * 2 + [0, 26, 7, 24, 3, 20][m.i]] : [n + 'hold', tk + m.i * 9];
}
function drawMan(Q, m, tk) {
  const { e, F } = Q, c = e.co, bob = 0; let name, at, x = m.x, y = 0, f = m.face || c.face; void bob; const n = 'm' + m.t;
  if (m.st === 'wall' || m.st === 'walk') return;
  if (m.st === 'on') { [name, at] = under(e, m, tk); x = c.x + c.face * m.f; f = c.face; y = m.r < 0 ? -3 : 0;
    if (c.turn >= 0) { const g = min(c.turn, 1 - c.turn) * PI; x = c.x + c.face * (m.f * cos(g) - m.r * 18 * sin(g)); y = round((m.f * sin(g) + m.r * 18 * cos(g)) * 0.07) - 1; }
    if (c.up >= 0 && c.mode === 'stand') { name = n + (m.t === 3 ? 'stoop' : c.up > 3 ? 'push' : 'lift'); at = tk + m.i * 9; const s = min(1, c.up / 6), a = [-60, -78, -96, -52, -70, -88][m.i]; x = e.piv + e.face * ((m.f + 91) * (1 - s) + a * s); f = e.face; }
    if (c.up >= 0 && (c.mode === 'topple' || c.mode === 'pinned')) { x = e.piv - e.face * [64, 96, 128, 80, 112, 140][m.i]; f = -e.face; name = n + (m.t === 3 ? 'fold' : c.up > 9 ? 'pin' : 'fall'); at = c.up > 9 ? tk + m.i * 5 : 6; if (m.t === 3) at = 27; }
  } else if (m.st === 'fall' || m.st === 'lie' || m.st === 'up') { name = n + m.st; at = m.at; } else if (m.st === 'back' || m.st === 'run' || m.st === 'called') { name = n + (e.kneel ? 'kneel' : 'run'); at = e.kneel ? min(e.kn || 0, 11) : m.way * 0.4; }
  else if (m.st === 'by') { name = m.reach && m.t < 3 ? n + 'mop' : n + 'stand'; at = tk + m.i * 9; y = m.r < 0 ? -3 : 1; } else if (m.st === 'bear') { name = n + 'heave'; at = 20; y = 1; } else if (m.st === 'fold') { name = n + 'fold'; at = m.at; y = m.r < 0 ? -3 : 1; }
  const A = clipOf(e, F, ONE, name); if (!A) return; put(Q, ONE, A, frameAt(A, at), x, y, f < 0, m.st === 'on' && !e.dying && e.ph === 1 ? undefined : null);
}
function drawCompany(Q, tk, rim, live) {
  const { ctx, e, F, cx, cy } = Q, c = e.co, name = pic(e), A = clipOf(e, F, ONE, name); if (!A) return; const i = c.pic && name === c.pic ? frameAt(A, c.at) : 0, bob = c.mode === 'walk' && c.up < 0 ? round(sin(c.way * 0.52) * 0.7) : 0, dy = base(e) ? round(base(e) - c.h + bob + (c.shake || 0) + (c.up < 0 ? c.dip || 0 : 0)) : 0, X = c.up >= 0 && e.piv !== undefined ? e.piv : c.x, f = c.up >= 0 ? e.face : c.face;
  const L = [...e.men].sort((a, b) => a.r - b.r || a.i - b.i), front = (m) => (c.turn >= 0 ? m.f * sin(min(c.turn, 1 - c.turn) * PI) + m.r * 18 * cos(min(c.turn, 1 - c.turn) * PI) > 0 : m.r > 0);
  for (const m of L) if (!front(m)) drawMan(Q, m, tk);
  const over = c.mode === 'pinned' || c.mode === 'topple'; if (over) for (const m of L) if (front(m)) drawMan(Q, m, tk);
  put(Q, ONE, A, i, X, dy, f < 0, e.ph === 1 && live && e.state !== 'remains' ? undefined : null); const w = (k) => { const q = A[k] && A[k][i]; return q && [round(X + q[0] * f - cx), round(e.fl + q[1] + dy - cy)]; };
  if (!rim) for (let k = 0; k < 4; k++) { const q = w('wick' + k); if (q && !(c.mode === 'spilt') && !c.out) flame(ctx, q[0], q[1], tk + k * 7, c.mode === 'rush' ? -f * 2 : c.mode === 'walk' ? -f : 0); }
  if (!over) for (const m of L) if (front(m)) drawMan(Q, m, tk);
  if (A.hook) censer(Q, [X + A.hook[i][0] * f, e.fl + A.hook[i][1] + dy], f);
}
function censer(Q, h, f) {
  const { ctx, e, cx, cy } = Q, c = e.co, len = max(8, min(c.len, e.fl - 9 - h[1])), n = max(3, round(len / 5)), X = h[0] + sin(c.a) * len * f, Y = h[1] + cos(c.a) * len; for (let k = 0; k <= n - 2; k++) { const u = k / n, x = round(h[0] + (X - h[0]) * u - cx), y = round(h[1] + (Y - h[1]) * u - cy); ctx.fillStyle = '#140d1f'; ctx.fillRect(x - 2, y - 1, 4, 5); ctx.fillStyle = k & 1 ? '#c18b4a' : '#ffe49a'; ctx.fillRect(x - 1, y, 2, 3); }
  if (/^swing/.test(e.state)) { flame(ctx, round(X - cx) - 3, round(Y - cy) - 8, e.t, 0); flame(ctx, round(X - cx) + 3, round(Y - cy) - 7, e.t + 9, 0); }   // (the coals catch, with the wind of it)
  one(Q, 'censer_' + ((round((c.a * 180 / PI) / 22.5) % 16) + 16) % 16, X, Y + 2 * cos(c.a), f < 0);
}
// a candle's flame, leaning the way the air goes by it
const FLAME = [[1, 2, 1, 1], [2, 3, 2, 1], [2, 2, 3, 1], [1, 3, 2, 2]];
function flame(ctx, x, y, t, ln) { const r = FLAME[(t >> 3) & 3]; ctx.fillStyle = FL[1]; ctx.fillRect(x - 1, y - 2, 3, 3); ctx.fillStyle = FL[2]; ctx.fillRect(x - 1 + (ln > 1 || ln < -1 ? sign(ln) : 0), y - 2 - r[0], 3, r[1]); ctx.fillStyle = FL[3]; ctx.fillRect(x + sign(ln) * (abs(ln) > 1 ? 1 : 0), y - 3 - r[1], 2, r[2] + 2); ctx.fillStyle = FL[4]; ctx.fillRect(x, y - 3, 1, 3); ctx.fillStyle = FL[2]; ctx.fillRect(x + ln, y - 5 - r[2] - r[3], 1, 2 + r[3]); }
const COLS = [3, 6, 8, 10, 9, 7, 4], SMOKE = [[[-1, -1, 2], [-2, 0, 3], [-1, 1, 2]], [[-1, -3, 3], [-2, -2, 2], [-3, -1, 2], [-2, 0, 3], [0, 1, 2]], [[0, -4, 3], [-2, -3, 3], [-3, -2, 2], [-3, -1, 2], [-2, 0, 4], [1, 1, 3], [2, 2, 2]], [[1, -5, 3], [-1, -4, 2], [-3, -2, 2], [-3, -1, 1], [1, 1, 3], [3, 2, 2]]];
function drawLoose(Q, tk) {
  const { ctx, e, cx, cy } = Q;
  for (const q of e.puffs) { const k = q.t / 54, x = round(q.x + sin(q.t * 0.12 + q.x) * 2 - cx), y = round(q.y - cy), S = SMOKE[min(3, floor(k * 4.4))]; if (k > 0.8 && (q.t & 1)) continue; ctx.fillStyle = q.k || k < 0.3 ? '#b9b2c8' : k < 0.62 ? '#8a8194' : '#5d556c'; for (const [a, b, w] of S) ctx.fillRect(x + a, y + b, w, 1); }
  for (const q of e.coals) one(Q, 'coal_' + ((q.t >> 2) + q.k) % 3, q.x, q.y); for (const q of e.bits) if (q.t < 90 || q.t & 2) one(Q, q.n, q.x, q.y);
  for (const q of e.fires) { const u = q.t < 8 ? q.t / 8 : q.t > 72 ? max(0, (90 - q.t) / 18) : 1, x = round(q.x - cx), y = round(e.fl - cy); ctx.fillStyle = '#140d1f'; ctx.fillRect(x - 12, y - 1, 24, 3); ctx.fillStyle = FL[1]; ctx.fillRect(x - 10, y - 1, 20, 2); COLS.forEach((h0, i) => { const h = round((h0 + ((i * 5 + (q.t >> 2) * 3) % 4)) * u), a = x - 10 + i * 3; if (h < 1) return; ctx.fillStyle = FL[1]; ctx.fillRect(a, y - h, 3, h); if (h > 3) { ctx.fillStyle = FL[2]; ctx.fillRect(a, y - h + 2, 3, h - 2); } if (h > 6) { ctx.fillStyle = FL[3]; ctx.fillRect(a, y - h + 5, 3, h - 5); } }); }
  const l = e.lid; if (l && !l.flat) { if (l.held) one(Q, 'lid_flat', l.x, l.y + 6, e.face < 0); else if (l.fall) one(Q, 'lid_up', l.x, l.y, e.face < 0); else one(Q, 'lid_' + (((floor(l.a / (PI / 4)) % 8) + 8) % 8), l.x, l.y); } else if (l && l.flat && e.state === 'reel') { /* (under his feet: laid by draw) */ }
  const P = e.pall; if (P) one(Q, P.t >= 34 ? 'pall_hung' : 'pall_' + min(2, floor(P.t / 12)), P.x, P.y, e.face < 0); const C = e.crown; if (C && C.y > cy - 400) one(Q, C.down ? 'crown_0' : 'crown_' + ((C.t >> 2) % 4), C.x, C.y);
  const w = e.wave; if (w) waveOf(Q, w); void tk;
}
// what goes out from the foot of the sceptre: a thin bow of gold light at the height of a standing man's head, and two more after it, each fainter and more broken than the last
const BOW = [0, 4, 7, 9, 11, 12, 13, 13, 13, 12, 11, 9, 7, 4, 0];
function waveOf(Q, w) {
  const { ctx, e, cx, cy } = Q, f = 12 + w.t * 5.1, y = round(e.fl - 67 - cy), n = BOW.length; for (const s of [-1, 1]) { const X = round(w.x + s * f - cx), bar = (c, x, j, k) => { ctx.fillStyle = c; ctx.fillRect(s > 0 ? X + x - k : X - x, y + j * 2, k, 2); };
    for (const [at, c, need, cut] of [[-20, '#8a6420', 34, 3], [-11, '#c8a038', 20, 5]]) if (f > need) for (let j = 1; j < n - 1; j++) if ((j + (w.t >> 2)) % cut) bar(c, at + BOW[j], j, 2);
    BOW.forEach((d, j) => { const m = min(j, n - 1 - j), k = 2 + min(4, m); bar('#140d1f', d + 1, j, k + 2); bar('#c8a038', d, j, k); if (m > 0) bar('#f0d87a', d, j, k - 1); if (m > 1) bar('#fffadc', d, j, 2); }); }
}

export default lean(boss, { atk: (e) => ATK.has(e.state), reel: (e) => /^(crash|spill|pinned|sleep|reel)$/.test(e.state), hide: 0.06, open: 48, hugN: 1e9, floor: (e) => e.fl, glint: (e) => [e.ph === 1 ? (e.co.up >= 0 && e.piv !== undefined ? e.piv : e.x) : e.x + (e.state === 'sleep' ? e.face * 70 : 0), e.box ? e.box[1] - 14 : e.y - 130] });
void T;
