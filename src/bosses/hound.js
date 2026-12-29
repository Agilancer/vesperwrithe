// A lord of the Black Procession: the Cathedral Hound (chapel_15, the narthex of the Royal Chapel). Art: tools/art/bosses/procession_18.mjs -> atlases
// boss_procession_18 (the chapel whole), boss_procession_18_two (the chapel broken).
// A boss module: see the contract at the top of src/bosses/index.js. He is one of the principals of src/foes/procession_cast.js, made again (index.js puts this in his place).
//
// The people ran from the fire, and their chapel, which had been fond of them, got up and went after them. He is an old bloodhound the size of a house with a
// chapel grown out of his back, and he is still waiting for them to come in. Nothing he does is wicked. He plays, and guards, and fetches, and he weighs eleven tons.
// His hide turns a blade (openings.js: a sixteenth, a grey figure); a blow bites in full for a second after a thing he has done, and whenever he has made a fool of himself.
//   FETCH THE BELL his own. For the toll he sits back, chin up, with his eyes shut, and lets the bell down on its rope to swing (it glints). Cut its rope then (two blows of his own blade, or one
//                  heavy one; after the first it hangs by a cord, the wool sprung out of it, `rope`, and stays so till it is cut or hung again) and it goes away over the flags, and he cannot help it: he forgets the man and goes after it, lies down with it between his paws and gnaws the
//                  strap, tail going, wide open for two seconds and more. Then he hangs it back. Struck again while it is still rolling it goes on again (twice), and so does he
//   Toll           let be, he goes in behind it, three strokes along the flags, a stride to a stroke, and no higher than a man's knee: jump, or be out of the way of it
//   Bite           a man under his nose: his head goes back and his mouth opens like a door, and all his length goes after it. Step back, or in under his chest
//   Bounds         he scrapes the floor, goes down on his elbows with his rump in the air (he would like to play), and bounds to and fro over the nave three times. He goes up as high as
//                  a gallery: run under him as he comes
//   The light      he stands square and bows his head, and the great window lights from inside: where its panes lie on the floor they burn, shin high, with dark between them, and they walk. Walk with the dark, or jump
//   Shake          a man at his flank, under his belly or on his back: the shake a dog gives itself, from the nose back, and the slates come off the roof. Be a length away
//   The howl       and the bats come out of the belfry
//   Curl           (his guard) cut deep in one opening he turns round once and goes down with his nose under his tail, and there is nothing to be seen of him but a church with
//                  its doors shut. A heavy blow has him up, and reeling; peck at him and he gets up and shakes; let him be and he gets up by himself
// At half his life he howls, the great window goes, and his steeple comes down in front of him. He looks at it. It is a stick.
//   The stick      he has it up in his jaws and comes after the man with it: over the top, stopping at the height of a man's chest (his head goes up with it: duck), or round along the
//                  floor (he turns his head and draws it back along his flank: jump). Its point in a wall (the chancel's, or the great pier by the west door) and it is stuck, and he
//                  will not let go of it: two seconds. After three strokes he puts it down
//   Crash          up on his hind legs as high as he goes, and down on both fists: go in under him and out behind, or right back
//   and he bounds twice only, but quicker, and what is left of the roof burns.
// Dying he sits, and looks at the door. Nobody comes in at it. He goes round once and lies down with the bell by his paws, and the windows go out. He is there afterwards.
import { lean, struck, own, his, openMark } from './openings.js';
import { drawCrest } from '../jetfire.js';
const { abs, sign, min, max, round, floor, sin, cos, PI } = Math;

const ONE = 'boss_procession_18', TWO = 'boss_procession_18_two', T = 16, FIELD = { room: 'chapel_15', x: 60.5, y: 23, x0: 42, x1: 76 };
export const LO = 744, HI = 1150, WALL = [672, 1244];   // how near each end the middle of him comes; and what the point of a steeple goes into there: the chancel's wall, the great pier
const HALF = 0.55;
const TELL = { bite: 15, scrape: 40, crouch: 15, again: 24, toll: 54, light: 56, shake: 34, crash: 34, stick: 34, low: 34, curl: 130 };
const DMG = { bite: 0.95, bound: 1, toll: 0.9, light: 0.75, shake: 0.85, crash: 1.05, stick: 1, low: 0.95 };   // shares of his attack
const DUCK = 38;   // under this his bite does not come: a man crouched is 34 px high
const OPEN = { chew: [130, 120], jam: 124 };
const COMES = 14;   // of the toll's tell, the last of it: the glint, for by then the bell is coming
const ATK = new Set(['bite', 'scrape', 'crouch', 'crouchHold', 'leap', 'tollWind', 'tollHold', 'toll', 'shineWind', 'shine', 'shakeWind', 'shakeHold', 'shake', 'crashWind', 'crashHold', 'crash', 'stickWind', 'stickHold', 'stick', 'lowWind', 'lowHold', 'low', 'pick', 'toStick', 'carry', 'break', 'look', 'curl']);
const SLATE = ['#3a4560', '#5d6c88', '#93a3b8'], STONE = ['#726458', '#9c8c74', '#c6b896'], GLASS = ['#d8413a', '#3d6cc0', '#f0c440', '#74a8e8'], EMBER = ['#7a1608', '#f47a18', '#ffc23c', '#fff3a8'];
// the light: the panes' colours, dark, broad, lit; how wide one is on the floor, how far from one to the next, how fast they walk
const PANE = [['#5e0c26', '#d8413a', '#f6905a'], ['#7a5210', '#f0c440', '#fff0a0'], ['#24408c', '#3d6cc0', '#c2e2ff']], WIDE = 44, GAP = 104, WALK = 0.62, LONG = 170;

const boss = {
  area: 'procession_18', id: 'procession_18', name: 'Cathedral Hound', pages: [TWO], field: FIELD, remains: true, tall: 200,
  hp: 520, atk: 12, def: 2, xp: 120, gold: [40, 70], w: 46, h: 118, touch: 0, armour: true, weak: ['crush'], resist: [], bloodless: true,

  init(e, F) {
    Object.assign(e, { state: 'wait', cd: 50, ph: 1, lf: -1, last: '', byWay: true, liveCycle: true, fl: e.y, cut: 0, took: 0, brood: 420, fetched: 0, sinceToll: 0, bell: null, stub: 0, wool: [], stp: null, slates: [], glass: 0, face: e.face || -1 });
    e.atlas = ONE; F.need(TWO); e.gone0 = !!(F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]);
    if (e.gone0) { e.state = 'remains'; e.st = 'remains'; e.atlas = TWO; e.ph = 2; e.harmless = true; e.untargetable = true; e.asleep = false; e.anim = 'death'; e.at = 9999; e.bell = { x: e.x + e.face * 116, y: e.fl - 11, a: 0, rest: true }; }
    F.anim(e, e.gone0 ? 'death' : 'idle'); setBox(e, F);
  },

  think(e, F) {
    if (e.state === 'remains') { e.at = 9999; return; } if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = abs(dx), P2 = e.ph === 2, fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    setBox(e, F); unwedge(F); tickBell(e, F); tickSteeple(e, F); tickSlates(e, F); tickWool(e, F); e.sinceToll++; if (e.brood > 0) e.brood--;
    if (!P2 && e.hp <= e.hpMax * HALF && e.ground && (e.state === 'wait' || e.state === 'recover') && F.need(TWO)) { e.ph = 2; clearAll(e); go(e, F, 'break'); return; }
    switch (e.state) {
      case 'wait': {
        if (dx * e.face < -20 && e.t > (e.turnT || 0)) { if (ad < 96 && e.t > (e.shook || 0)) { start(e, F, 'shake'); break; } go(e, F, 'turn'); break; }
        const seen = F.seen(e, 60), want = !seen || ad > 210 ? 1 : ad < 118 ? -1 : 0, sp = P2 ? 1.5 : 1.25, dir = sign(dx) * want;
        if (want && inside(e.x + dir * sp * 4)) { const f0 = e.face; e.face = dir; F.walk(e, sp); e.face = f0; show(e, F, 'walk'); if (first && fr % 4 === 1) { F.sfx('step'); if (fr === 1) F.sfx('ting'); } } else show(e, F, 'idle');
        if (--e.cd > 0 || !seen || p.dead) break; choose(e, F, dx, ad, P2); break;
      }
      case 'turn': if (!e.fired && (fr >= K(e, F, 'half') || F.done(e))) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (F.done(e)) { e.turnT = e.t + 24; const c = e.next; e.next = null; if (c) start(e, F, c); else { e.state = 'wait'; show(e, F, 'idle'); } } break;

      // ---- the bite
      case 'bite': {
        if (e.at === 1) { F.sfx('growl'); F.telegraph(e, 'glint', 22 + e.hold, { hold: false, tip: anchor(e, F, 'mouth') }); }
        if (fr === K(e, F, 'set') && e.hold > 0) { e.hold--; e.at--; }
        const k = K(e, F, 'snap'); if (first && fr === k - 1) { F.sfx('dash'); e.hitOnce = false; } if (at('shut')) { F.sfx('hit'); F.shake(4); F.spawnFx('dust', e.x + e.face * 78, e.fl - 3); }
        if (fr === k - 1 || fr === k) { const b = around(anchor(e, F, 'mouth'), 40, 24, 30, 30); b[3] = min(b[3], -DUCK - b[1]); hitWith(e, F, b, 'bite'); }
        if (F.done(e)) rest(e, F, 30); break;
      }

      // ---- the bounds
      case 'scrape': if (at('rake')) { F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 22, e.fl - 3); F.debris(e.x + e.face * 26, e.fl - 6, 3, STONE); } if (e.tick === 1) { F.sfx('bark'); F.telegraph(e, 'heavy', e.hold + 14, { hold: false, tip: anchor(e, F, 'head') }); } if (--e.hold <= 0) go(e, F, 'crouch'); break;
      case 'crouch': if (F.done(e)) { go(e, F, 'crouchHold'); e.hold = e.nth ? TELL.again : TELL.crouch; } break;
      case 'crouchHold': if (--e.hold <= 0) spring(e, F, 'leap'); break;
      case 'leap': {
        airborne(e, F); const down = e.ground && e.airT > 4;
        if (!down && !e.hitOnce) { const J2 = fr >= K(e, F, 'down') - 1; hitWith(e, F, J2 ? [-30, -96, 150, 82] : [-66, -104, 180, 66], 'bound'); }
        if (down) { e.x = keep(e.x); e.vx = 0; go(e, F, 'land'); F.shake(8); F.sfx('slam'); for (const x of [-30, 58, 86]) F.spawnFx('dust', e.x + e.face * x, e.fl - 3); hitWith(e, F, [-30, -84, 140, 84], 'bound'); e.left--; e.nth++; }
        break;
      }
      case 'land': if (e.at < 4 && !e.hitOnce) hitWith(e, F, [-30, -84, 140, 84], 'bound'); if (F.done(e)) { if (e.left > 0) { if (short(e) || (p.x - e.x) * e.face < -40) { e.face = -e.face; F.sfx('step'); } go(e, F, 'crouch'); } else { F.sfx('pant'); rest(e, F, 46); } } break;

      // ---- the bell
      case 'tollWind': if (F.done(e)) { go(e, F, 'tollHold'); e.hold = TELL.toll; F.sfx('creak'); } reach(e, F); break;
      case 'tollHold': { const b = anchor(e, F, 'bell'); e.cue = [e.x + b[0] * e.face, e.fl + b[1]]; e.cueSafe = true; } if (reach(e, F)) { e.cue = null; break; } if (e.hold % 18 === 0) F.sfx('ting'); if (e.hold === COMES) F.telegraph(e, 'glint', COMES, { hold: false, tip: anchor(e, F, 'bell') }); if (--e.hold <= 0) { e.cue = null; go(e, F, 'toll'); e.left = 3; } break;
      case 'toll': {
        if (e.at === 1) { e.hitOnce = false; F.sfx('swingHeavy'); }
        const k = K(e, F, 'stroke'); if (fr === k - 1 || (fr === k && e.at < 13)) { const v = 1.9; if (inside(e.x + e.face * v)) e.x += e.face * v; }
        if (at('stroke')) { F.sfx('toll'); F.shake(3); const b = anchor(e, F, 'bell'); F.spawnFx('spark', e.x + b[0] * e.face, e.fl + b[1]); }
        if (fr === k - 1) hitWith(e, F, [18, -26, 62, 26], 'toll'); else if (fr === k) hitWith(e, F, [46, -26, anchor(e, F, 'bell')[0] - 30, 26], 'toll');
        if (F.done(e)) { if (--e.left > 0 && (p.x - e.x) * e.face > -20) { go(e, F, 'toll'); } else go(e, F, 'tollEnd'); } break;
      }
      case 'tollEnd': if (F.done(e)) rest(e, F, 30); break;
      // cut loose
      case 'yelp': if (at('where')) { const s = sign(e.bell.x - e.x); if (s) e.face = s; F.sfx('bark'); } if (F.done(e)) chase(e, F); break;
      case 'dash': airborne(e, F); if (e.ground && e.airT > 4) { e.vx = 0; e.x = keep(e.x); F.shake(5); F.sfx('thud'); for (const x of [-30, 70]) F.spawnFx('dust', e.x + e.face * x, e.fl - 3); chase(e, F); } break;
      case 'after': { const s = sign(e.bell.x - e.x) || 1; e.face = s; if (abs(e.bell.x - e.x) > 132 || !e.bell.rest) { if (!F.walk(e, 2.4)) { e.bell.x = e.x + s * 100; } } else chase(e, F); if (e.tick > 200) { e.bell.x = e.x + s * 100; e.bell.rest = true; } break; }
      case 'lie': if (F.done(e)) { go(e, F, 'chew'); e.hold = OPEN.chew[e.fetched > 1 ? 1 : 0] - e.knocks * 10; e.fetched++; F.telegraph(e, 'glint', 20, { hold: false, tip: anchor(e, F, 'head') }); } break;
      case 'chew': { const w = e.x + e.face * 88; e.bell.x += (w - e.bell.x) * 0.3; e.bell.y = e.fl - 11; if (first && fr === 1) F.sfx('ting'); if (first && fr === 0 && e.tick % 3 === 0) F.sfx('pant'); if (--e.hold <= 0) { go(e, F, 'rise'); } break; }
      case 'rise': if (at('hung')) { e.bell = null; e.stub = 0; e.cut = 0; F.sfx('clank'); F.sfx('ting'); } if (F.done(e)) { e.sinceToll = 0; rest(e, F, 16); } break;

      // ---- the light
      case 'shineWind': if (F.done(e)) { go(e, F, 'shine'); light(e, F); } break;
      case 'shine': lit(e, F); break;
      case 'shineEnd': if (F.done(e)) rest(e, F, 40); break;

      // ---- the shake
      case 'shakeWind': if (e.at === 1) F.sfx('growl'); if (F.done(e)) { go(e, F, 'shakeHold'); e.hold = TELL.shake; F.telegraph(e, 'heavy', TELL.shake, { hold: false, tip: [0, -150] }); } break;
      case 'shakeHold': if (--e.hold <= 0) { go(e, F, 'shake'); e.left = 40; e.hitOnce = false; } break;
      case 'shake': {
        if (at('fling') || at('flung')) { F.sfx('rattle'); F.shake(3); throwSlates(e, 5); } if (e.left % 10 === 0) F.sfx('swing');
        if (e.left < 38) hitWith(e, F, [-66, -150, 70 + SHAKE, 150], 'shake');
        if (e.left === 20 && P2 && e.brood <= 0) bats(e, F);
        if (--e.left <= 0) go(e, F, 'shaken'); break;
      }
      case 'shaken': if (F.done(e)) { e.shook = e.t + 200; rest(e, F, 36); } break;

      // ---- the howl
      case 'howl': if (at('cry')) { F.sfx('howl'); F.shake(3); } if (fr > K(e, F, 'cry') && !e.fired) { e.fired = 1; bats(e, F); } if (F.done(e)) rest(e, F, 14); break;

      // ---- curled up
      case 'curl': {
        e.openT = 0; if (at('shut')) { F.sfx('door'); F.spawnFx('dust', e.x + 40, e.fl - 3); F.spawnFx('dust', e.x - 40, e.fl - 3); e.up = 0; }
        if (fr >= K(e, F, 'shut') && F.done(e)) e.at -= 47; e.hold--;
        if (e.pecks >= 4) { e.pecks = 0; F.sfx('growl'); start(e, F, 'shake'); break; } if (e.hold <= 0) go(e, F, 'uncurl'); break;
      }
      case 'uncurl': if (F.done(e)) { e.state = 'wait'; e.cd = 16; show(e, F, 'idle'); } break;
      case 'reel': if (at('down')) { F.sfx('thud'); F.shake(5); } if (F.done(e)) rest(e, F, 14); break;

      // ---- half of it gone
      case 'break': {
        e.openT = 0; if (at('cry')) { F.sfx('howl'); F.sfx('smash'); F.shake(10); F.freeze(6); e.alight = true; const r = anchor(e, F, 'rose'), t = anchor(e, F, 'tower'); F.debris(e.x + r[0] * e.face, e.fl + r[1], 22, GLASS); F.debris(e.x + t[0] * e.face, e.fl + t[1], 14, STONE);
          e.stp = { x: e.x + t[0] * e.face, y: e.fl + t[1], x0: e.x + t[0] * e.face, y0: e.fl + t[1], x1: clampX(e.x + e.face * STUMP), d: e.face, t: 0, fly: 46 }; }
        if (F.done(e)) { go(e, F, 'look'); e.hold = 34; } break;
      }
      case 'look': if (e.tick === 6) F.sfx('whine'); if (--e.hold <= 0) toStick(e, F); break;

      // ---- the stick
      case 'toStick': {
        const s = e.stp; if (!s) { rest(e, F, 1); break; } const w = s.x - s.d * STUMP, far = w - e.x; if (abs(far) < 6) { e.face = s.d; go(e, F, 'pick'); break; }
        const f0 = sign(far) || 1; if (e.face !== f0 && abs(far) > 60) e.face = f0; const d = e.face; e.face = f0; const ok = F.walk(e, min(3, abs(far))); e.face = d; show(e, F, 'walk'); if (first && fr % 4 === 1) F.sfx('step'); if (!ok || e.tick > 220) { s.x = e.x + e.face * STUMP; s.d = e.face; } break;
      }
      case 'pick': if (at('got')) { e.stp = null; e.has = true; F.sfx('rattle'); F.spawnFx('dust', e.x + e.face * STUMP, e.fl - 3); } if (F.done(e)) { e.state = 'carry'; e.tick = 0; e.left = 3; show(e, F, 'carry'); } break;
      case 'carry': {   // he comes to a steeple's length of him, and it goes up or down
        if (dx * e.face < -14 && ad > 20) { e.face = -e.face; F.sfx('step'); } const near = 112, want = ad > near + 8 ? 1 : ad < near - 60 ? -1 : 0, d = e.face * want;
        if (want && inside(e.x + d * 6)) { const f = e.face; e.face = d; F.walk(e, 1.9); e.face = f; show(e, F, 'trot'); if (first && fr % 4 === 1) F.sfx('step'); } else show(e, F, 'carry');
        if (e.tick > 16 && (!want || e.tick > 90)) { const lo = e.lastS === 'stick' ? F.irnd(0, 99) < 68 : F.irnd(0, 99) < 32; e.lastS = lo ? 'low' : 'stick'; go(e, F, lo ? 'lowWind' : 'stickWind'); } break;
      }
      case 'stickWind': case 'lowWind': if (F.done(e)) { const lo = e.state === 'lowWind'; go(e, F, lo ? 'lowHold' : 'stickHold'); e.hold = lo ? TELL.low : TELL.stick; F.sfx('growl'); F.telegraph(e, lo ? 'heavy' : 'glint', e.hold, { hold: false, tip: anchor(e, F, 'tip') }); } break;
      case 'stickHold': case 'lowHold': if (--e.hold <= 0) { go(e, F, e.state === 'lowHold' ? 'low' : 'stick'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'stick': case 'low': {
        const lo = e.state === 'low', k = K(e, F, 'stroke'); if (fr <= k) hitWith(e, F, lo ? [58, -26, max(40, anchor(e, F, 'tip')[0] - 58), 26] : fr < k ? [92, -160, max(40, anchor(e, F, 'tip')[0] - 86), 100] : [90, e.at < 5 ? -112 : -68, max(40, anchor(e, F, 'tip')[0] - 86), e.at < 5 ? 72 : 28], lo ? 'low' : 'stick');
        if (at('stroke')) { const t = anchor(e, F, 'tip'), X = e.x + t[0] * e.face, w = WALL[e.face > 0 ? 1 : 0], in_ = (X - w) * e.face; if (in_ > -14) { e.x -= e.face * (in_ - 9); go(e, F, 'jam'); if (lo) show(e, F, 'jamLow'); e.bit = [w, e.fl + t[1]]; e.hold = OPEN.jam; F.sfx('slam'); F.shake(9); F.freeze(4); F.debris(w, e.fl + t[1], 14, STONE); break; } F.shake(3); }
        if (F.done(e)) { if (--e.left > 0) { e.state = 'carry'; e.tick = 0; show(e, F, 'carry'); } else { go(e, F, 'let'); drop(e, F); } } break;
      }
      case 'jam': if (at('tug')) { F.sfx('creak'); F.shake(2); F.debris(e.bit[0] - e.face * 2, e.bit[1], 3, STONE); } if (e.tick % 44 === 20) F.sfx('growl'); if (--e.hold <= 0) { go(e, F, 'let'); drop(e, F); F.sfx('rattle'); } break;
      case 'let': if (F.done(e)) rest(e, F, 34); break;

      // ---- the crash
      case 'crashWind': if (e.at === 1) F.sfx('growl'); if (F.done(e)) { go(e, F, 'crashHold'); e.hold = TELL.crash; F.telegraph(e, 'heavy', TELL.crash, { hold: false, tip: anchor(e, F, 'head') }); } break;
      case 'crashHold': if (--e.hold <= 0) { go(e, F, 'crash'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'crash': {
        const k = K(e, F, 'slam'); if (at('slam')) { F.sfx('slam'); F.shake(12); F.freeze(3); for (const x of [58, 86, 110]) F.spawnFx('dust', e.x + e.face * x, e.fl - 3); F.debris(e.x + e.face * 88, e.fl - 6, 10, STONE); throwSlates(e, 3); }
        if (fr < k) hitWith(e, F, [56, -128, 66, 100], 'crash'); else if (fr === k) hitWith(e, F, [48, -78, 84, 78], 'crash');
        if (F.done(e)) rest(e, F, 34); break;
      }
      case 'recover': if (--e.hold <= 0) { if (e.took > e.hpMax * 0.085 && !P2 + (e.t > (e.curled || 0)) > 0 && e.t > (e.curled || 0)) { e.took = 0; start(e, F, 'curl'); } else { e.state = 'wait'; e.took = 0; e.cd = P2 ? F.irnd(12, 26) : F.irnd(20, 38); show(e, F, 'idle'); } } break;
    }
    e.tick++;
  },

  hit(e, dmg, a, F) {
    if (e.state === 'curl') {   // a church with its doors shut
      if (own(a)) { if (a.cls === 'heavy' && F.frame(e) >= K(e, F, 'shut')) { go(e, F, 'reel'); e.curled = e.t + 700; F.sfx('smash'); F.shake(7); F.freeze(4); F.debris(e.x, e.fl - 60, 12, STONE); } else { e.pecks = (e.pecks || 0) + 1; F.sfx('clank'); F.debris(e.x + sign(F.p.x - e.x) * 40, e.fl - 40, 3, STONE); } }
    }
    if (e.ph === 1) { const lo = Math.ceil(e.hpMax * HALF) - 1; if (e.hp - dmg < lo) e.hp = lo + dmg; }   // the howl comes before it can be ended
    if (his(a) && e.openT > 0) e.took += dmg;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = (e.t || 0) + (e.dt || 0), one = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; }, an = F.an(e), i = F.frame(e);
    if (e.panes) { floorLight(ctx, e, cx, cy); beams(ctx, e, F, cx, cy); }
    if (e.stp && !(e.stp.fly > 0)) one('steeple_5', e.stp.x, e.fl - 9, e.stp.d < 0);
    if (e.state === 'leap' || e.state === 'dash') { const h = max(0, e.fl - e.y), w = round(92 - h * 0.2), x = round(e.x + e.face * 14 - cx), y = round(e.fl - cy); ctx.fillStyle = '#140d1f'; ctx.fillRect(x - w, y, w * 2, 2); ctx.fillRect(x - w + 9, y + 2, w * 2 - 18, 2); ctx.fillRect(x - w + 24, y + 4, w * 2 - 48, 1); }
    const jam = e.state === 'jam' && e.bit; if (jam) { const X = round(e.bit[0] - cx) + e.face * 2; ctx.save(); ctx.beginPath(); ctx.rect(e.face > 0 ? X - 900 : X, -100, 900, 900); ctx.clip(); }   // (what is in the wall is not seen)
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy);
    if (jam) { ctx.restore(); split(ctx, round(e.bit[0] - cx) + e.face * 2, round(e.bit[1] - cy), e.face); }
    // what is left of the roof burns, till the windows go out
    if (e.alight && an && !e.gone0) { const k = e.dying ? max(0, 1 - max(0, e.dt - 150) / 60) : 1, A = an.roofA && an.roofA[i], B = an.roofB && an.roofB[i]; if (A && B && k > 0.05) { const w = (m) => [e.x + m[0] * e.face, e.y + m[1] + 2]; drawCrest(ctx, [w([B[0] + 9, B[1]]), w(B), w([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 3]), w(A)], 0.62 * k, -e.face * (e.state === 'leap' ? 1.2 : 0.1), e.face, cx, cy, tk >> 1); } }
    if (!e.dying) rope(ctx, e, F, cx, cy, one);
    if (e.state === 'tollHold' && e.hold > COMES) { const q = crown(e, F); if (q) openMark(ctx, round(q[0] - cx), round(q[1] - cy) - 5, e.t, (e.hold - COMES) / (TELL.toll - COMES)); }   // (round the rope, where it is to be cut; when it has shut he is about to swing it)
    if (e.bell) { const b = e.bell; one(b.rest ? 'bell_lie' : 'bell_' + (((floor(b.a) % 8) + 8) % 8), b.x, b.y, e.face < 0); }
    if (e.stp && e.stp.fly > 0) { const u = 1 - e.stp.fly / 46; one('steeple_' + (u < 0.14 ? 0 : u < 0.32 ? 1 : u < 0.52 ? 2 : u < 0.74 ? 3 : 4), e.stp.x, e.stp.y, e.stp.d < 0); }
    for (const q of e.slates) one('slate_' + ((q.t >> 2) + q.k) % 4, q.x, q.y);
    if (e.panes) floorFire(ctx, e, cx, cy);
  },

  die(e, F) {
    F.lordFalls(e); clearAll(e); e.has = false; e.state = 'dying'; e.dt = 0; e.vx = 0; e.lf = -1; e.harmless = true; e.atlas = TWO; F.anim(e, 'death', true); F.shake(9); F.sfx('whine'); for (const c of F.G.enemies) if (c.maker === e) c.dead = true; return true;
  },
  dieThink(e, F) {
    e.dt++; tickBell(e, F); tickSteeple(e, F); tickSlates(e, F); tickWool(e, F); if (e.state === 'remains') { e.at = 9999; return; }
    if (e.y < e.fl) { e.vy = min(7, max(0, e.vy) + 0.3); e.y = min(e.fl, e.y + e.vy); if (e.y >= e.fl) { e.ground = true; e.vy = 0; F.sfx('thud'); F.shake(6); } }
    const fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    if (at('look')) F.sfx('whine'); if (at('round')) { const b = anchor(e, F, 'bell'); e.bell = { x: e.x + e.face * 84, y: e.fl + b[1], vx: e.face * 1.5, vy: 0, a: 1, rest: false, t: 0 }; F.sfx('step'); } if (at('down')) { F.sfx('thud'); F.shake(5); for (const x of [-50, 20, 70]) F.spawnFx('dust', e.x + e.face * x, e.fl - 3); }
    if (at('chin')) F.sfx('sigh'); if (at('still')) F.sfx('candle'); if (F.done(e)) { e.state = 'remains'; e.st = 'remains'; e.remains = true; e.untargetable = true; }
  },
};
const SHAKE = 92, STUMP = 112;

// ---------------------------------------------------------------- what he does next
function choose(e, F, dx, ad, P2) {
  const L = []; const add = (k, w) => { if (w > 0 && k !== e.last) L.push([k, w]); };
  if (!P2) { add('bite', ad < 172 ? 3 : 0); add('bounds', ad > 120 ? 3 : 1.4); add('toll', ad < 260 ? min(4, 1 + e.sinceToll / 260) : 1.4); add('light', e.hp < e.hpMax * 0.93 ? 2.2 : 0.6); add('shake', ad < 100 && e.t > (e.shook || 0) ? 2.4 : 0); add('howl', e.brood <= 0 && !flock(e, F) ? 2 : 0); }
  else { add('bite', ad < 172 ? 2.4 : 0); add('bounds', ad > 120 ? 2.6 : 1); add('crash', ad < 150 ? 3 : 1); add('stick', e.stp ? 3.2 : 0); add('shake', ad < 100 && e.t > (e.shook || 0) ? 2.4 : 0); }
  if (e.force) { L.length = 0; L.push([e.force, 1]); e.force = null; }   // a test can ask for one
  let s = L.reduce((a, q) => a + q[1], 0) * F.irnd(0, 999) / 1000; for (const [k, w] of L) { s -= w; if (s <= 0) { e.last = k; if (dx * e.face < 0 && k !== 'shake') { e.next = k; go(e, F, 'turn'); } else start(e, F, k); return; } }
}
function start(e, F, k) {
  if (k === 'bite') { go(e, F, 'bite'); e.hold = e.ph === 2 ? TELL.bite - 5 : TELL.bite; } else if (k === 'bounds') { e.left = e.ph === 2 ? 2 : 3; e.nth = 0; if (short(e)) e.face = -e.face; go(e, F, 'scrape'); e.hold = e.ph === 2 ? TELL.scrape - 12 : TELL.scrape; }
  else if (k === 'toll') { go(e, F, 'tollWind'); e.sinceToll = 0; } else if (k === 'light') go(e, F, 'shineWind'); else if (k === 'shake') go(e, F, 'shakeWind'); else if (k === 'howl') { go(e, F, 'howl'); e.brood = 1100; }
  else if (k === 'curl') { go(e, F, 'curl'); e.hold = TELL.curl; e.pecks = 0; e.curled = e.t + 620; } else if (k === 'crash') go(e, F, 'crashWind'); else if (k === 'stick') toStick(e, F);
}
function toStick(e, F) { e.state = 'toStick'; e.tick = 0; show(e, F, 'idle'); }
function rest(e, F, n) { e.state = 'recover'; e.hold = n; e.tick = 0; show(e, F, 'idle'); }
const KEEPS = new Set(['idle', 'walk', 'trot', 'carry', 'after']);
const show = (e, F, clip) => { e.atlas = e.ph === 2 ? TWO : ONE; if (!clip) return; F.anim(e, clip, !KEEPS.has(clip)); };
function go(e, F, state) { e.state = state; show(e, F, state === 'look' ? 'idle' : state); e.at = 0; e.tick = 0; e.lf = -1; e.fired = 0; }

// ---------------------------------------------------------------- small things
const clampX = (x) => max(LO - 40, min(HI + 40, x)), keep = (x) => max(LO, min(HI, x)), inside = (x) => x > LO && x < HI;
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };
const share = (e, F, m) => round(F.st(e).atk * DMG[m]);
const hb = (p) => { const h = p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54; return [p.x - 6, p.y - h, 12, h]; };
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [60, -70]; }
const around = (m, b, u, f, d) => [m[0] - b, m[1] - u, b + f, u + d];
function hitWith(e, F, b, m) { if (e.hitOnce || F.p.dead) return; if (F.strike(e, b, share(e, F, m))) e.hitOnce = true; }
const short = (e) => (e.face > 0 ? HI - e.x : e.x - LO) < 130;
function spring(e, F, clip) {   // the bound: past the man, if there is floor for it
  const ad = (F.p.x - e.x) * e.face, room = e.face > 0 ? HI - e.x : e.x - LO, R = min(room, max(150, min(240, (ad > 0 ? ad : 120) + 84)));
  go(e, F, clip); e.hitOnce = false; e.airT = 0; F.jump(e, 7.2, (e.face * R) / 58); F.sfx('jump'); for (const x of [-66, -40]) F.spawnFx('dust', e.x + e.face * x, e.fl - 3);
}
function airborne(e, F) { e.airT++; const d = K(e, F, 'down'), an = F.an(e), t = (n) => an.dur.slice(0, n).reduce((a, b) => a + b, 0); if (e.ground && e.airT > 4) return; e.at = e.vy < -3.4 ? min(e.at, t(1) - 1) : e.vy < 0 ? max(t(1), min(e.at, t(2) - 1)) : e.vy < 3 ? max(t(2), min(e.at, t(d) - 1)) : max(e.at, t(d)); }
function setBox(e, F) {
  const s = e.state, low = /^(chew|lie|curl)$/.test(s) ? 82 : /^(crouch|crouchHold|scrape|land|reel|pick|low|lowHold|jam|rise)$/.test(s) ? 100 : 122, up = s === 'leap' || s === 'dash' ? 30 : 0, b = e.box || (e.box = [0, 0, 0, 0]), m = F.an(e) ? anchor(e, F, 'head') : [70, -90], f = max(60, m[0] + 14), x0 = -64;
  if (/^crash(Wind|Hold)$/.test(s)) { b[0] = e.face > 0 ? e.x - 60 : e.x - 56; b[1] = e.y - 176; b[2] = 116; b[3] = 176; return; }
  b[0] = e.face > 0 ? e.x + x0 : e.x - f; b[1] = e.y - low - up * 0.4; b[2] = f - x0; b[3] = low - up * 0.8;
}
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }
function clearAll(e) { e.panes = null; e.slates = []; e.next = null; e.hitOnce = true; if (e.bell) e.bell = null; }

// ---------------------------------------------------------------- the bell
// the man's own blade at the rope of it, while it hangs for him
function reach(e, F) {
  const b = anchor(e, F, 'bell'), X = e.x + b[0] * e.face, Y = e.fl + b[1]; if (!struck(e, F, [X - 15, Y - 20, 30, 40], 'bell')) return false;
  e.cut += F.p.atk.cls === 'heavy' ? 2 : 1; F.sfx('ting'); F.spawnFx('spark', X, Y - 10);
  if (e.cut < 2) { shed(e, F, 5); F.sfx('creak'); F.freeze(3); return false; }   // (one cord of it is left, and everyone can see so: it stays cut till he has tied it on again)
  e.knocks = 0; const l = e.x - LO, r = HI - e.x, s = (F.p.face || 1) * ((F.p.face || 1) > 0 ? r : l) > 0 && ((F.p.face || 1) > 0 ? r : l) > 90 ? F.p.face || 1 : r > l ? 1 : -1;
  e.bell = { x: X, y: Y, vx: s * 4.4, vy: -4.6, a: 0, t: 0, rest: false }; F.sfx('toll'); F.freeze(6); F.shake(6); shed(e, F, 9); e.cut = 0; e.stub = 1; go(e, F, 'yelp'); F.sfx('whine'); return true;
}
// the wool that comes out of the rope: threads of it, going down slowly from side to side. While it hangs by a cord another lets go now and then
const crown = (e, F, k = 'crown') => { const an = F.an(e), q = an && an[k] && an[k][F.frame(e)]; return q ? [e.x + q[0] * e.face, e.y + q[1]] : null; };
function shed(e, F, n) { const q = crown(e, F) || crown(e, F, 'ring'); if (!q) return; for (let i = 0; i < n && e.wool.length < 16; i++) e.wool.push({ x: q[0] + F.irnd(-5, 5), y: q[1] + F.irnd(-5, 3), vx: F.rnd(-0.9, 0.9), v: F.rnd(0.35, 0.75), t: F.irnd(0, 30), c: i % 2 }); }
function tickWool(e, F) { if (e.cut === 1 && e.ph === 1 && !e.dying && e.t % 34 === 0) shed(e, F, 1); if (!e.wool.length) return; for (const q of e.wool) { q.t++; q.vx *= 0.94; q.x += q.vx + sin(q.t * 0.11) * 0.35; q.y += q.v; } e.wool = e.wool.filter((q) => q.y < e.fl - 1); }
const LEANS = [-24, 0, 24, 60, 86], WOOL = [['#d2433a', '#8c1f2c'], ['#e8dcbc', '#a89878']];
function rope(ctx, e, F, cx, cy, one) {
  if (e.ph === 1 && e.cut === 1) { const q = crown(e, F), r = crown(e, F, 'ring'); if (q && r) { const a = Math.atan2((q[0] - r[0]) * e.face, max(0.01, q[1] - r[1])) * 180 / PI; let k = 0; LEANS.forEach((b, i) => { if (abs(b - a) < abs(LEANS[k] - a)) k = i; }); const h = crown(e, F, 'throat') || r, d = Math.hypot(q[0] - h[0], q[1] - h[1]); if (a > -45) one(`fray_${abs(q[0] - r[0]) + abs(q[1] - r[1]) < 9 || d < 7 ? 's' : (d > 15 ? 'l' : '') + k}${(e.t >> 4) & 1}`, q[0], q[1], e.face < 0); } }   // (at the lean the bell has; swung right back it is behind his chest)
  else if (e.stub && e.bell && e.ph === 1) { const r = crown(e, F, 'throat'); if (r) one('stub_' + ((e.t >> 3) & 1), r[0], r[1] + 14, e.face < 0); }   // (from the collar's edge as it is seen: nothing where his ear hangs before it)
  for (const q of e.wool) { const s = (q.t >> 3) & 3, x = round(q.x - cx), y = round(q.y - cy), [a, b] = WOOL[q.c]; ctx.fillStyle = a; if (s & 1) { ctx.fillRect(x, y, 2, 1); ctx.fillRect(x + (s > 1 ? -2 : 2), y + 1, 2, 1); } else ctx.fillRect(x, y, 1, 3); ctx.fillStyle = b; ctx.fillRect(x, y + 2 + ((s & 1) ? 0 : 1), 1, 1); }
}
function tickBell(e, F) {
  const b = e.bell; if (!b) return; b.t = (b.t || 0) + 1; if (e.state === 'chew' || e.state === 'lie' || e.state === 'rise') return;
  if (b.t > 14 && (b.knocks || 0) < 2 && /^(yelp|dash|after)$/.test(e.state) && struck(e, F, [b.x - 18, b.y - 18, 36, 34], 'loose')) { b.knocks = (b.knocks || 0) + 1; e.knocks = b.knocks; const s = F.p.face || 1, room = s > 0 ? HI + 60 - b.x : b.x - LO + 40; b.vx = (room > 70 ? s : -s) * 4.6; b.vy = -4.8; b.rest = false; F.sfx('toll'); F.shake(4); F.spawnFx('spark', b.x, b.y); }
  if (b.rest) return; b.vy += 0.3; b.x += b.vx; b.y += b.vy; b.a += b.vx * 0.07; if (b.x < WALL[0] + 14) { b.x = WALL[0] + 14; b.vx = abs(b.vx) * 0.6; F.sfx('ting'); } if (b.x > WALL[1] - 14) { b.x = WALL[1] - 14; b.vx = -abs(b.vx) * 0.6; F.sfx('ting'); }
  if (b.y > e.fl - 11) { b.y = e.fl - 11; if (b.vy > 1.2) { b.vy *= -0.5; b.vx *= 0.82; F.sfx(b.vy < -1.4 ? 'clang' : 'ting'); F.spawnFx('spark', b.x, e.fl - 4); } else { b.vy = 0; b.vx *= 0.955; if (abs(b.vx) < 0.35) { b.vx = 0; b.rest = true; } } }
}
// after it: a bound if it is far, a step if it is near, and down on his elbows with it
function chase(e, F) {
  const b = e.bell, d = b.x - e.x, s = sign(d) || e.face; if (abs(d) > 175 && inside(e.x + s * 100)) { e.face = s; const R = min(abs(d) - 88, s > 0 ? HI - e.x : e.x - LO, 250); go(e, F, 'dash'); e.airT = 0; F.jump(e, 6.4, (s * R) / 52); F.sfx('jump'); return; }
  if (!b.rest || abs(d) > 140) { e.face = s; e.state = 'after'; if (e.anim !== 'after') e.tick = 0; show(e, F, 'after'); return; }
  if (abs(d) < 60) { const f = e.x - s * (92 - abs(d)); e.x = keep(f); } e.face = sign(b.x - e.x) || s; go(e, F, 'lie'); F.sfx('thud');
}

// ---------------------------------------------------------------- the steeple
function tickSteeple(e, F) {
  const s = e.stp; if (!s || !(s.fly > 0)) return; s.fly--; const u = 1 - s.fly / 46; s.x = s.x0 + (s.x1 - s.x0) * u; s.y = s.y0 - 26 * sin(u * PI) * (1 - u) + (e.fl - 9 - s.y0) * u ** 2.2;
  if (s.fly <= 0) { s.x = s.x1; F.sfx('slam'); F.shake(12); F.debris(s.x + s.d * 20, e.fl - 8, 16, [...STONE, ...SLATE]); for (const x of [0, 30, 60]) F.spawnFx('dust', s.x + s.d * x, e.fl - 3); }
}
function drop(e, F) { e.has = false; e.stp = { x: e.x + e.face * STUMP, d: e.face, t: 0, fly: 0 }; F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.stp.x + e.face * 30, e.fl - 3); }

// ---------------------------------------------------------------- slates and bats
function throwSlates(e, n) { for (let i = 0; i < n; i++) { const s = (i + e.t) % 2 ? 1 : -1; e.slates.push({ x: e.x - e.face * 8 + s * ((i * 13) % 30), y: e.y - 128, vx: s * (0.5 + ((i * 7 + e.t) % 9) * 0.21), vy: -2.4 - ((i * 5 + e.t) % 7) * 0.32, t: 0, k: i }); } if (e.slates.length > 26) e.slates.splice(0, e.slates.length - 26); }
function tickSlates(e, F) { if (!e.slates.length) return; for (const q of e.slates) { q.t++; q.vy += 0.17; q.x += q.vx; q.y += q.vy; } e.slates = e.slates.filter((q) => q.y < e.fl - 2); }
const flock = (e, F) => F.G.enemies.some((c) => c.maker === e && !c.dead && !c.dying);
function bats(e, F) { e.brood = 1100; F.sfx('flap'); const t = anchor(e, F, 'tower'); for (const s of [-1, 1]) { const c = F.spawn('screecher', e.x + t[0] * e.face + s * 10, e.fl + t[1] - 6 + s * 5, { lv: e.lv }); if (c) c.maker = e; } }

// ---------------------------------------------------------------- the light of the great window
function light(e, F) { const r = anchor(e, F, 'rose'); e.panes = { x: e.x + r[0] * e.face, y: e.fl + r[1], o: F.p.x + GAP / 2 + F.irnd(-14, 14), v: (F.irnd(0, 1) ? 1 : -1) * WALK, t: 0 }; F.sfx('cast'); F.telegraph(e, 'glint', TELL.light, { hold: false, tip: r }); }
// (each pane is known by its number: q.on[i] how long it has lain there, q.up[i] how high its fire stands. One that comes in late, from under him or out of a wall, lies there harmless for LATE ticks before it burns)
const LATE = 34, clear = (q, x) => x > WALL[0] + 4 && x < WALL[1] + 40 && abs(x - q.x) > 40, panesOf = (q) => { const L = []; for (let i = -7; i <= 7; i++) { const x = q.o + i * GAP, up = (q.up && q.up[i]) || 0, ok = clear(q, x); if (ok || up > 0) L.push([x, ((i % 3) + 3) % 3, up, ok, (q.on && q.on[i]) || 0]); } return L; };
function lit(e, F) {
  const q = e.panes; if (!q) { go(e, F, 'shineEnd'); return; } q.t++; const on = q.t > TELL.light, end = q.t > TELL.light + LONG - 10; if (q.t === TELL.light + 1) { F.sfx('orbRise'); F.shake(3); } if (on) q.o += q.v * min(1, (q.t - TELL.light) / 20);
  q.on = q.on || {}; q.up = q.up || {}; for (let i = -7; i <= 7; i++) { const ok = clear(q, q.o + i * GAP); q.on[i] = ok ? (q.on[i] || 0) + 1 : 0; q.up[i] = max(0, min(1, (q.up[i] || 0) + (on && ok && !end && q.on[i] > LATE ? 0.125 : -0.125))); }
  if (on && !F.p.dead && F.p.y > e.fl - 12) for (const [x, , up, ok] of panesOf(q)) if (ok && up > 0.6 && abs(F.p.x - x) < WIDE / 2 + 2) { F.hurt(share(e, F, 'light'), x); break; }
  if (q.t > TELL.light + LONG) { e.panes = null; go(e, F, 'shineEnd'); }
}
// the panes on the flags: at first a bar of colour as long as each will be, dark, and brighter through the last of the wait; then it stands up off the stone in a low white fire, as high as a man's shin, and that is what burns
const FLARE = [3, 5, 8, 10, 11, 12, 12, 12, 11, 10, 8, 5, 3];
function floorLight(ctx, e, cx, cy) {
  const q = e.panes, y = round(e.fl - cy), w = WIDE / 2; for (const [x, c, up, ok, n] of panesOf(q)) { const X = round(x - cx), C = PANE[c], left = q.t > TELL.light ? LATE - n : TELL.light - q.t;
    if (up <= 0) { if (!ok || q.t > TELL.light + LONG - 10) continue; const near = left < 16; ctx.fillStyle = '#140d1f'; ctx.fillRect(X - w - 1, y - 1, w * 2 + 2, 6); ctx.fillStyle = near && (q.t >> 1) & 1 ? C[2] : C[1]; ctx.fillRect(X - w, y, w * 2, 4); if (!near) { ctx.fillStyle = C[0]; ctx.fillRect(X - w + 3, y + 1, w * 2 - 6, 2); } continue; }
    ctx.fillStyle = C[0]; ctx.fillRect(X - w, y, w * 2, 4); ctx.fillRect(X - w + 5, y + 4, w * 2 - 10, 2); ctx.fillStyle = C[1]; for (let i = -2; i <= 2; i++) ctx.fillRect(X + i * 8 - 3, y, 6, 3); }
}
// (the fire of them stands before his paws)
function floorFire(ctx, e, cx, cy) {
  const q = e.panes, y = round(e.fl - cy), w = WIDE / 2, n = FLARE.length, s = (w * 2) / n; for (const [x, c, up] of panesOf(q)) { if (up <= 0) continue; const X = round(x - cx), C = PANE[c];
    for (let i = 0; i < n; i++) { const h = round((FLARE[i] + ((i * 5 + (q.t >> 2)) % 3) - 1) * up), a = round(X - w + i * s), b = round(X - w + (i + 1) * s) - a; if (h < 1) continue; ctx.fillStyle = C[1]; ctx.fillRect(a, y - h, b, h); if (h > 4) { ctx.fillStyle = C[2]; ctx.fillRect(a, y - h + 3, b, h - 3); } if (h > 7) { ctx.fillStyle = '#fffbe6'; ctx.fillRect(a, y - h + 6, b, h - 6); } } }
}
// where the steeple went in: the stone starred round it, the hole black, its broken edges lit from above
const STAR = [[0, 0, -9, -13], [-9, -13, -5, -22], [0, 0, 7, -12], [7, -12, 3, -20], [0, 0, -7, 11], [-7, 11, -13, 17], [0, 0, 6, 12], [6, 12, 4, 21]];
function split(ctx, x, y, f) {
  const px = (c, X, Y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x + (f > 0 ? X : -X - w), y + Y, w, h); }; for (const [a, b, c, d] of STAR) { const n = max(abs(c - a), abs(d - b)); for (let i = 0; i <= n; i++) { const X = round(a + ((c - a) * i) / n), Y = round(b + ((d - b) * i) / n); px('#140d1f', X, Y, 2, 1); if (!(i & 1)) px('#5b5690', X + 2, Y, 1, 1); } }
  px('#140d1f', -1, -8, 6, 16); px('#140d1f', 5, -5, 3, 10); px('#7a78ad', -2, -11, 5, 3); px('#5b5690', 4, -8, 4, 3); px('#7a78ad', -3, 8, 5, 3); px('#5b5690', 3, 6, 4, 3);
}
// the light on its way from the great window to them: a dotted line to where each will lie; once it burns, the two edges of it and a thread between, and no more than that (nobody is hurt by it)
function beams(ctx, e, F, cx, cy) {
  const q = e.panes, X0 = round(q.x - cx), Y0 = round(q.y - cy), Y1 = round(e.fl - cy), n = Y1 - Y0, a0 = ctx.globalAlpha;
  for (const [x, c, up, ok] of panesOf(q)) { const X = x - cx, C = PANE[c]; if (!ok) continue;
    if (up <= 0) { if (q.t > TELL.light + LONG - 10) continue; ctx.fillStyle = C[1]; ctx.globalAlpha = 0.55; for (let y = 10; y < n; y += 6) if (((y / 6 + (q.t >> 2)) | 0) % 3) ctx.fillRect(round(X0 + (X - X0) * (y / n)), Y0 + y, 1, 3); continue; }
    ctx.fillStyle = C[1]; for (let y = 8; y < n - 8; y += 2) { const k = y / n, w = (WIDE - 8) * k / 2, m = X0 + (X - X0) * k; ctx.globalAlpha = 0.34; ctx.fillRect(round(m - w), Y0 + y, 1, 2); ctx.fillRect(round(m + w), Y0 + y, 1, 2); if (y & 4) { ctx.globalAlpha = 0.24; ctx.fillRect(round(m), Y0 + y, 1, 2); } } }
  ctx.globalAlpha = a0;
}

export default lean(boss, { atk: (e) => ATK.has(e.state) || (e.state === 'land' && e.left > 0), reel: (e) => /^(lie|chew|jam|reel)$/.test(e.state), hide: 0.06, open: 62, hugN: 1e9, floor: (e) => e.fl, glint: (e, F) => { const h = anchor(e, F, 'head'); return [e.x + (h[0] - 14) * e.face, e.y + h[1] - 14]; } });   // (on the dark of his own cap: over him it is lost among the window's roundels)
void cos;
