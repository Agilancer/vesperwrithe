// The boss of foundry: The Forge Tyrant. Art: tools/art/bosses/foundry.mjs with _tyrant.mjs, _tyrant_clips.mjs and _tyrant_kit.mjs; atlases
// boss_foundry, _hot (from half his life) and _loose (what leaves him).
// A boss module: see the contract at the top of src/bosses/index.js.
//
// The hearth that got up. The great furnace in the middle of his hall is an iron face in a crown with a fire in its mouth, and it is his face. He is a smith
// as big as a chimney, cased in a walking furnace: a firebox for a belly, a grate in it, a bellows on his back that he fills with his shoulders, half a bell
// for a pauldron, and a sledge as long as a man that he lets trail behind him. He stands in front of it with his fire banked and his chin on his hands, and
// lights when Straker comes in. He is slow; he tramps after Straker (wading the pits as if they were water); every blow is a big one, and every one is told.
// His case is tempered: outside the openings below a blow bites a fifth (a grey number, a spark off the iron, no flash).
//   blow     the sledge goes up over his shoulder till its head hangs down his back, and is held there, and the floor glows where the head will fall, a
//            haft's length before him. Down it comes: through a man who is up before him on its way, then on the mark. And then he HAULS IT HOME: a crimson
//            star on the sunk head and the whole of the haft's length glowing, and he drags it back along the floor to his feet. Be off the mark; a man who
//            ran in under it jumps the head as it comes back. He never puts it in a pit at a man on the floor: he sweeps
//   sweep    wound up low behind him and held, a crimson star on the head: round it tears by the near side, through the place it was drawn back to and on
//            before him at a man's knees. Jump it, or be beyond it
//   breath   he bends down and his lungs open behind him like a peacock's tail, and DRAW: the air of the hall goes in at his grate, and Straker with it,
//            a pace a tick. Then they shut, and it all comes out again as fire, along the floor before him. Close to, go WITH the draught, past him and out
//            behind; far off, walk against it till you are out of its length. It empties him: he hangs there wheezing with his fire down, and while he does
//            a blow of Straker's own bites whole
//   forge    he puts his iron hand in his own fire and takes out a billet, lays it on the floor at his feet, squares it with two taps (that hurt whoever
//            is under them), winds up and with the third stroke, from under, sends it down the hall a red-hot sword: along the floor at a man on the
//            floor (jump it), up in a line at a man on a ledge. It sticks in the wall it meets and goes cold there. STRIKE IT WHILE IT IS HOT: a blade laid on
//            the billet before he has done sends it spinning out from under the hammer; he misses, and reels, and is open
//   THE PIT TAKES THE HAMMER (his own from of old). Over each molten pit runs a gantry, a ledge 64 up whose ends reach a stride past the lips. To a man up
//            on the gantry he will not wade: he stops a stride off the near lip, facing him, and reaches across (a longer tell, never shortened). The
//            sledge sweeps the gantry but for its far end; its head falls short, into the iron. A man who reads the mark in the pit and drops through the
//            gantry's near end (down and jump) lands before him, under the hammer's way; and the iron holds the head fast: 100 ticks (90 from half his life)
//            he is bowed over the haft, heaving, and every blow of Straker's own bites THREE TIMES OVER. For the last 30 the iron spits (the floor
//            glows over the pit and a stride and a half each side of it): then he tears the head free, and up it all goes. Get in under the haft, or jump
//            it. A man who stays up is struck on the gantry and the head does not sink. At a man on the floor across a pit he stands at the lip and forges
//   guard    Tempered steel, the house's (src/bosses/responses.js): the sledge stood on its head before him and both hands on it, till its answer has flown.
//            A heavy blow goes through it, and he reels
// At half his life he reels, his lungs fill till they will hold no more, and the grate bursts: the fangs go out of it red across the floor, his crown catches,
// and the head of the sledge goes white. From then on he is quicker, and:
//   three    three strokes for the one, a stride forward between them, and all three marks glow from the first: read them, and stand where it has been
//   breath   he does not mind which side of him you are: when it has blown he comes about and, if Straker is there, draws again, once
//   forge    two billets of it: he winds up again as soon as the first has gone
// It is over when he drops the sledge. He claws at his own grate to shut it on what is coming out; it comes out; he goes down on his knees, and there he goes
// cold. He is there for good, black iron, his hammer by him (`remains`), in front of the face he was cast from.
// He does not hurt by touch. He starts nothing while a sword of his is still on its way to Straker, or while the house's guard is up. His weakness (ice, crush: a
// mace or hammer breaks plate, its slash is not counted against it) counts a quarter more (both at once three tenths), his resistance (fire, slash) a fifth less.
import { WEAPONS } from '../arms.js';
import { his, struck } from './openings.js';
import { frameStart } from './_phobos.js';

const MAN = 'boss_foundry', HOT = 'boss_foundry_hot', LOOSE = 'boss_foundry_loose';
const HELD = [100, 90], SPIT = 30;   // ticks the iron holds the hammer (whole, and from half his life); for the last SPIT of them it spits
const PLATE = 1 / 5, OPEN = 3, SPENT = 1;   // what a blow bites on the plate; what a blow of his own bites while the hammer is held; and while he is spent
const WEAK = ['ice', 'crush'], RESIST = ['fire', 'slash'];
const DMG = { blow: 0.74, haul: 0.56, sweep: 0.68, splash: 0.62, breath: 0.62, blade: 0.52, tap: 0.42 };   // of his attack
const REACH = 116, STOP = 72, PACE = 46;   // how far before him the head comes down; how far off a lip he stops for a man across the pit; the stride between his three strokes
const GANTRY = 64;                      // the ledge over each pit stands this high
const ARC = [84, -172, 48, 86], HEAD = [REACH - 26, -44, 52, 44], DRAG = [[57, -32, 48, 32], [-2, -32, 48, 32]];   // the blow: its way down, its head on the floor, and the head on its way home
const SWEEP = [[-92, -44, 68, 34], [-12, -50, 146, 40]];   // the sweep: tearing round from behind, then before him
const JET = [44, -60, 150, 60], DRAW = { v: 1, far: 300 }, IRON = 46, TAP = [20, -40, 46, 40];   // his breath; how hard he draws, and how far off it is felt; how far before him the billet lies, and what a tap takes in
const RISE = [0, 14, 28, 42, 56, 70], SPEED = [5.6, 6.2];   // the ways a blade is painted (RISE in _tyrant_kit.mjs); how fast it goes
const MOLTEN = ['#5a1410', '#c4420e', '#ec7a1a', '#ffc23c'], STEEL = ['#30364c', '#5d6c88', '#c3d1e4'], { abs, max, min, round, sign, PI, atan2, cos, sin, hypot } = Math;
const at = (F, e, k) => { const an = F.an(e), i = an && an.key ? an.key[k] : undefined; return i === undefined ? 1e9 : frameStart(F, e, i); };   // when a picture of the clip comes up, by the name its painter gave it
const is = (F, e, k) => e.at === max(1, at(F, e, k));   // (the clock has already struck one when a move is first asked)
const pt = (e, F, k) => { const an = F.an(e), q = an && an[k] && an[k][F.frame(e)]; return q || null; };

export default {
  area: 'foundry', id: 'foundry', name: 'The Forge Tyrant', atlas: MAN, remains: true, tall: 176,
  hp: 240, atk: 16, def: 5, xp: 560, gold: [100, 170], w: 30, h: 140, touch: 0, armour: true,
  weak: WEAK, resist: RESIST,

  // ---- the casting floor: two pits of molten iron, a ledge over each and a higher one beside it; over the middle of
  // the hall the gantries climb in two more tiers, a jump apart
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const x0 = Math.round(W * 0.26) - 2;
    for (const x of [x0, W - 4 - x0]) { A.air(x, F0, x + 3, F0); A.liquid('lava', x, F0, x + 3, F0); }
    L(x0 - 1, 5, F0 - 4);                       // a ledge over each pit
    L(x0 + 7, 5, F0 - 8);                       // and a higher one beside it, inwards
    L(x0 + 16, 5, F0 - 12);                     // the gantries
    if (F0 - 16 - 5 >= 1) { const m = Math.round(W / 2); A.plat(m - 6, m + 5, F0 - 16); }
  },

  init(e, F) {
    const G = F.G, rw = G.rw, T = F.TILE; e.state = 'asleep'; e.cd = 40; e.face = -1; e.ph = 1; e.last = []; e.floor = e.y; e.atlas = MAN; e.fx = []; e.swords = []; e.fangs = []; e.wisps = []; e.sledge = null; e.bar = null; e.next = null; e.furrow = null; e.smoke = []; e.heldN = 0; e.n = 0;
    e.pits = ((G.room && G.room.liquids) || []).filter((l) => l.kind === 'lava').map((l) => ({ x0: l.x0 * T, x1: (l.x1 + 1) * T }));
    if (!e.pits.length) { const W = Math.round(rw / T), x0 = Math.round(W * 0.26) - 2; e.pits = [x0, W - 4 - x0].map((x) => ({ x0: x * T, x1: (x + 4) * T })); }
    e.box = [e.x - 30, e.y - 140, 60, 140]; F.anim(e, 'asleep'); F.need(LOOSE);
    // beaten: he kneels where he went down, cold, and his sledge lies by him
    if (G.save && G.save.bosses && G.save.bosses[e.area]) { e.remains = e.harmless = e.noBar = true; e.ph = 2; e.atlas = HOT; F.need(HOT); e.state = 'remains'; F.anim(e, 'death'); e.at = 99999; e.box = [e.x, -999, 1, 1]; e.sledge = { x: e.x - e.face * 84, y: e.floor, st: 'lie', t: 999, f: e.face < 0 }; }
  },

  // the plate turns four fifths of a blow; held in the iron, a blow of his own (blade, shot or spell) bites three times over. His weapon counts in a
  // narrow spread
  incoming(e, raw, a) {
    if (e.remains) return 0; if (!raw) return 0;
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, of = (ts) => ts.reduce((m, t) => m * (!t ? 1 : WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1), 1);
    const m = of([a.cls, kind, a.el]), n = of([kind === 'crush' ? null : a.cls, kind, a.el]);   // (the core gave it m; a hammer or mace breaks plate, it does not cut it: its slash is not counted)
    const want = n >= 2 ? 1.3 : n > 1 ? 1.25 : n < 1 ? 0.8 : 1;   // the narrow spread
    return max(1, round(raw * (want / m) * (held(e) ? (his(a) ? OPEN : 1) : spent(e) ? (his(a) ? SPENT : 0.4) : PLATE)));
  },
  hit(e, dmg, a, F) {
    if (e.remains || /^(asleep|intro|roar)$/.test(e.state)) return false;
    if (held(e) || spent(e) || e.hp <= dmg) return true;   // open: it bites (incoming), with the flash and the blood
    // the plate: a grey number where the blade met it, a spark off the iron, no flash
    e.flash = 0; e.hp -= dmg;
    if (!a.quiet) { const b = e.box, hx = F.clamp(F.p.x + F.p.face * 20, b[0] + 4, b[0] + b[2] - 4), hy = F.clamp(F.p.y - 34, b[1] + 8, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, STEEL); F.spawnFx('spark', hx, hy); }
    return false;
  },

  think(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; return; }
    if (!F.an(e)) return;
    const p = F.p, P2 = e.ph === 2;
    setBox(e, F); tick(e, F); unwedge(F); e.camX = e.x; e.openT = held(e) || spent(e) ? 20 : 0;   // (the view holds the two of them, so what he winds up is seen on a phone; openT: open, for the test bots)
    if (e.ph === 1 && e.hp < e.hpMax * 0.8) F.need(HOT);
    if (/^(stuck|tear)$/.test(e.state) || busy(e, F) && !e.counterArt) e.replyAt = max(e.replyAt || 0, e.t + 1);   // the house's guard starts in none of it (src/bosses/responses.js)
    if (e.ph === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover') && !wading(e) && F.need(HOT)) { e.ph = 2; e.harmless = true; go(e, F, 'roar'); F.sfx('groan'); F.shake(5); return; }
    switch (e.state) {
      case 'asleep': { e.harmless = true; e.slept = (e.slept || 0) + 1; if (inView(e, F, 50) || e.slept > 240) go(e, F, 'intro'); break; }   // he sits in the mouth of it till he is seen: his getting up is worth seeing, and no blow is begun out of sight
      case 'intro':
        if (is(F, e, 'light')) { F.sfx('rise'); F.shake(4); spray(e, F, 'gr', 0, 6); } if (is(F, e, 'look')) { F.sfx('groan'); F.shake(3); }
        if (F.done(e)) { e.harmless = false; go(e, F, 'wait', 'idle'); e.cd = 26; } break;
      case 'wait': wait(e, F, P2); break;
      case 'turn': if (is(F, e, 'half')) { e.face = -e.face; F.sfx('step'); F.shake(1); } if (F.done(e)) { go(e, F, e.then || 'wait', e.then || 'idle'); if (e.then) begin(e, F, e.then); e.then = null; } break;
      case 'guard': { const q = e.counterArt; if (q && q.cancelled) { go(e, F, 'reel'); F.sfx('groan'); F.shake(5); break; } if (q && q.age < q.lead && e.at >= 28) e.at -= 14; if (F.done(e)) rest(e, F, 8); break; }
      case 'reel': if (is(F, e, 'hit')) { F.shake(5); spray(e, F, 'gr', 0, 4); } if (is(F, e, 'stag')) { F.shake(6); F.sfx('clank'); F.spawnFx('dust', e.x - e.face * 120, e.floor - 4); } if (F.done(e)) rest(e, F, P2 ? 4 : 10); break;
      case 'blow': blow(e, F, P2); break;
      case 'three': three(e, F); break;
      case 'reach': reach(e, F, P2); break;
      case 'stuck': stuck(e, F, P2); break;
      case 'tear': {
        const q = e.pit; if (is(F, e, 'free')) { e.hitOnce = false; F.shake(8); F.sfx('thud'); F.sfx('hit'); F.debris(e.hx, e.floor - 8, 14, MOLTEN); e.fx.push({ n: 'splash_', last: 5, per: 5, t: 0, x: (q.x0 + q.x1) / 2, y: e.floor }); }
        if (!e.hitOnce && e.at >= at(F, e, 'free') + 2 && e.at < at(F, e, 'free') + 8 && F.strike(e, worldBox(e, splashX(q), e.floor - 56, splashW(q), 56), dmg(e, F, 'splash'))) e.hitOnce = true;
        if (F.done(e)) { e.pit = null; e.replyAt = max(e.replyAt || 0, e.t + 120); rest(e, F, P2 ? 14 : 22); } break;
      }
      case 'sweep': {
        if (is(F, e, 'round')) { F.sfx('swingHeavy'); e.hitOnce = false; } const a = at(F, e, 'round'), b = at(F, e, 'thru'), c = at(F, e, 'past');
        if (!e.hitOnce && e.at >= a && e.at < c && F.strike(e, SWEEP[e.at < b ? 0 : 1], dmg(e, F, 'sweep'))) e.hitOnce = true;
        if (F.done(e)) rest(e, F, P2 ? 14 : 24); break;
      }
      case 'breath': breath(e, F, P2); break;
      case 'forge': case 'again': forge(e, F, P2); break;
      // his lungs fill till they will hold no more, and the grate goes
      case 'roar':
        if (is(F, e, 'swell')) F.sfx('rise'); if (e.at > at(F, e, 'swell') - 16 && e.at < at(F, e, 'burst') && e.at % 3 === 0) wisp(e, F, 1);
        if (is(F, e, 'burst')) { F.shake(12); F.sfx('thud'); F.sfx('shot'); F.sfx('groan'); F.freeze(4); spray(e, F, 'gr', 0, 14); F.spawnFx('burst_big', e.x + e.face * 30, e.floor - 104); for (let i = 0; i < 4; i++) e.fangs.push({ x: e.x + e.face * 34, y: e.floor - 112, vx: e.face * (1.6 + i * 1.1), vy: -3.4 + (i & 1) * 1.7, t: 0, k: i % 3, f: e.face < 0 }); }
        if (e.at > at(F, e, 'burst') && e.at % 8 === 0 && e.at < at(F, e, 'burst') + 40) F.shake(4);
        if (F.done(e)) { e.harmless = false; rest(e, F, 16); } break;
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(12, 28) : F.irnd(24, 44); } break;
    }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, i = F.frame(e), an = F.an(e), f = e.face < 0;   // the camera
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    for (const q of e.swords) kit('stuck_' + q.i + (q.t < 26 ? 3 : q.t < 80 ? 2 : q.t < 170 ? 1 : 0), q.x, q.y, q.f);
    if (e.furrow) { const q = e.furrow; kit('gouge_' + (q.t < 5 ? 0 : q.t < 11 ? 1 : q.t < 16 ? 2 : 3), q.x, e.floor, q.f); }
    if (e.next) kit('brand_' + ((e.t >> 2) % 3), e.next.x, e.floor, f);
    if (e.sledge) { const q = e.sledge; if (q.st === 'lie') kit(q.t < 110 ? 'drop_hot' : 'drop_cold', q.x, e.floor, q.f); else kit('drop_' + (q.t < 9 ? 0 : q.t < 17 ? 1 : 2), q.x, q.y, q.f); }
    for (const q of e.fangs) if (q.lie) kit('fang_lie' + q.k, q.x, e.floor, q.f);
    for (const q of e.wisps) kit('wisp_' + q.k, q.x, q.y, q.f);
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy, f);
    if (e.bar) kit('bar_' + e.bar.k, e.x + e.face * IRON, e.floor, f);
    if (held(e)) kit('well_' + ((e.t >> 3) & 3), e.hx, e.floor + 2, f);
    if (e.jet >= 0) { const t = e.jet, n = t < 3 ? 0 : t < 6 ? 1 : t < 30 ? 2 + (((t - 6) >> 2) % 3) : t < 34 ? 5 : 6; kit('jet_' + n, e.x, e.floor, f); }
    for (const q of e.fangs) if (!q.lie) kit('fang_' + q.k + ((q.t >> 2) & 3), q.x, q.y, q.f);
    for (const q of e.smoke) kit('smoke_' + min(5, (q.t / 7) | 0), q.x, q.y, q.f);
    for (const q of e.fx) kit(q.n + min(q.last, (q.t / q.per) | 0), q.x, q.y, !!q.f);
  },

  die(e, F) {
    e.state = 'death'; e.tg = null; e.pit = null; e.bar = null; e.jet = -1; e.harmless = true; e.camX = null; e.ph = 2; e.atlas = HOT; F.need(HOT); F.anim(e, 'death', true); e.dt = 0; e.seen = 0;
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const r of F.G.runes || []) if (r.lord === e) r.t = r.n; e.next = null;
    F.shake(8); F.sfx('groan'); e.sledge = { x: e.x - e.face * 54, y: e.floor - 128, vx: -e.face * 0.9, vy: -1.6, st: 'fall', t: 0, f: e.face < 0 };
    return true;
  },
  dieThink(e, F) {
    if (!F.an(e)) { e.at = 0; return; }   // (his last sheet is on its way)
    e.dt++; tick(e, F); setBox(e, F); const g = pt(e, F, 'gr') || [16, -60], gx = e.x + g[0] * e.face, gy = e.y + g[1], b = at(F, e, 'burst');
    if (e.at > at(F, e, 'claw') && e.at < b) { if (e.at % 7 === 0) { F.spawnFx('spark', gx + F.rnd(-10, 10), gy + F.rnd(-10, 6)); F.debris(gx, gy, 2, MOLTEN); } if (e.at % 14 === 0) { F.shake(3); F.sfx('step'); } }
    if (is(F, e, 'c1')) F.sfx('rise');
    if (is(F, e, 'burst')) { F.shake(14); F.sfx('thud'); F.sfx('shot'); F.sfx('groan'); F.freeze(6); F.spawnFx('burst_big', gx, gy); spray(e, F, 'gr', 0, 20); }
    if (e.at > b && e.at < b + 32 && e.at % 5 === 0) { F.spawnFx(e.at % 10 ? 'spark' : 'burst', gx + F.rnd(-12, 12), gy + F.rnd(-14, 8)); F.debris(gx, gy, 5, MOLTEN); F.shake(4); }
    if (is(F, e, 'knees')) { F.shake(12); F.sfx('thud'); F.spawnFx('dust', e.x - 30, e.y - 4); F.spawnFx('dust', e.x + 30, e.y - 4); }
    if (e.at > at(F, e, 'knees') && e.at < at(F, e, 'cold') && e.at % 9 === 0) F.spawnFx('dust', gx + F.rnd(-8, 8), gy - 8);   // (steam)
    if (is(F, e, 'out')) F.sfx('groan'); if (is(F, e, 'cold')) F.sfx('clank'); if (is(F, e, 'rest')) F.sfx('toll');
    if (F.done(e)) { e.at = 99999; if (e.dt > 250) { e.box = [e.x, -999, 1, 1]; e.remains = e.noBar = true; if (e.sledge) e.sledge.t = 999; } }   // (never gone: he lies there from now on)
  },
};

// ---------------------------------------------------------------- helpers
const held = (e) => e.state === 'stuck';
const spent = (e) => e.state === 'reel' || e.empty > 0;   // he has blown himself out, or been cheated of his iron
const wading = (e) => e.y > e.floor + 4;   // down in a pit's iron
function go(e, F, state, clip = state) { e.state = state; e.atlas = e.ph === 2 ? HOT : MAN; F.anim(e, clip, true); e.hitOnce = false; e.jet = -1; e.empty = 0; if (!/^(blow|three|reach)$/.test(state)) e.next = null; }
function rest(e, F, n) { go(e, F, 'recover', 'idle'); e.hold = n; }
const dmg = (e, F, k) => round(F.st(e).atk * DMG[k]);
function setBox(e, F) { const h = pt(e, F, 'head'), q = pt(e, F, 'hip'); if (!h || !q) { e.box = [e.x - 30, e.y - 140, 60, 140]; return; } const top = F.clamp(-h[1] + 16, 92, 140), cx = e.x + e.face * F.clamp((h[0] + q[0]) / 2 + 4, -14, 30); e.box = [cx - 30, e.y - top, 60, top]; }
// a box in the world (x, y, w, h) as F.strike's box (forward, up, w, h) from its feet, facing its way
const worldBox = (e, x, y, w, h) => [e.face > 0 ? x - e.x : e.x - x - w, y - e.y, w, h];
const pitAt = (e, x) => e.pits.find((q) => x > q.x0 + 6 && x < q.x1 - 6) || null;
const splashX = (q) => q.x0 - 48, splashW = (q) => q.x1 - q.x0 + 96;   // the splash: the pit and a stride of each lip
const rune = (e, F, x, y, n, w) => { const r = F.rune(x, y, n, { w }); r.lord = e; return r; };
const star = (e, F, kind, n, q, r = 9) => F.telegraph(e, kind, n, { hold: false, socket: true, tip: [q[0] - r, q[1] - r, r * 2, r * 2] });
function spray(e, F, k, d = 0, n = 5) { const q = typeof k === 'string' ? pt(e, F, k) : k; if (!q) return; const x = e.x + e.face * q[0], y = e.y + q[1]; e.fx.push({ n: 'spray_', last: 2, per: 4, t: 0, x, y: y + d }); F.debris(x, y, n, MOLTEN); }
// one thing at a time: no sword of his still on its way to Straker, no guard of the house's up
const busy = (e, F) => !!e.counterArt || (F.G.foeShots || []).some((s) => s.from === e && !s.dead && s.sword && (F.p.x - s.x) * s.vx > -20);
// what is loose in the room, one tick of it
function tick(e, F) {
  if (e.next && --e.next.n <= 0) e.next = null; if (e.furrow && ++e.furrow.t > 66) e.furrow = null; for (const q of e.smoke) { q.t++; q.y -= 0.12; } e.smoke = e.smoke.filter((q) => q.t < 42);
  for (const q of e.fx) q.t++; e.fx = e.fx.filter((q) => q.t < (q.last + 1) * q.per); for (const q of e.swords) q.t++; if (e.empty > 0) e.empty--;
  for (const q of e.fangs) { if (q.lie) continue; q.t++; q.vy += 0.24; q.x += q.vx; q.y += q.vy; if (q.y > e.floor - 4 && q.vy > 0) { if (q.vy > 2.4 && !q.b) { q.b = 1; q.vy *= -0.36; q.vx *= 0.6; F.sfx('ting'); F.spawnFx('spark', q.x, e.floor - 4); } else if (!pitAt(e, q.x)) q.lie = 1; else q.y = 1e5, q.lie = 1, q.x = -1e4; } }
  const s = e.sledge; if (s) { s.t++; if (s.st === 'fall') { s.vy += 0.3; s.x += s.vx; s.y += s.vy; if (s.y > e.floor - 24) { s.st = 'lie'; s.t = 0; F.sfx('clang'); F.sfx('thud'); F.shake(8); F.debris(s.x - e.face * 70, e.floor - 6, 8, MOLTEN); F.spawnFx('dust', s.x, e.floor - 4); } } else if (s.t === 110) { F.spawnFx('dust', s.x - e.face * 60, e.floor - 14); F.sfx('hiss'); } }
  for (const w of e.wisps) { w.t++; const dx = w.tx - w.x, dy = w.ty - w.y, l = hypot(dx, dy) || 1, v = min(9, 2.4 + w.t * 0.28); w.x += (dx / l) * v; w.y += (dy / l) * v * (l < 90 ? 1 : 0.5); if (l < 20) w.t = 999; } e.wisps = e.wisps.filter((w) => w.t < 70);
}
const fume = (e, F) => { const g = pt(e, F, 'crown'); if (g) { e.fumes = (e.fumes || 0) + 1; e.smoke.push({ x: e.x + e.face * (g[0] + (e.fumes & 1 ? 5 : -5)), y: e.y + g[1] - 6, t: 0, f: (e.fumes & 1) > 0 }); } };   // (his fire is out: he smokes at the crown like a cold flue)
const wisp = (e, F, n) => { const g = pt(e, F, 'gr'); if (!g || e.wisps.length > 22) return; for (let i = 0; i < n; i++) e.wisps.push({ x: e.x + e.face * F.rnd(110, 290), y: e.floor - F.rnd(6, 92), tx: e.x + e.face * (g[0] + 8), ty: e.y + g[1], k: F.irnd(0, 2), f: e.face < 0, t: 0 }); };

// ---------------------------------------------------------------- waiting: he tramps after Straker (wading the pits), or stops a stride off a pit for a man across it; then picks a blow
// a pit between him and Straker, with him across it within a haft of the far lip (on its floor, over the pit, or on the ledge
// over it): the near lip L and the way s
function across(e, F) {
  const p = F.p, s = sign(p.x - e.x) || e.face, up = e.floor - p.y;
  if (up > 80 || wading(e)) return null;
  for (const q of e.pits) {
    const L = s > 0 ? q.x0 : q.x1, w = q.x1 - q.x0, d = (p.x - L) * s;
    if ((L - e.x) * s < STOP - 24) continue;                         // he is at or past the lip already
    if (d > -24 && d < w + 200 && !(p.onGround && up < 4 && d < w)) return { q, L, s, reach: up > 40 && d < w + 20 };   // (the haft reaches over the iron for a man on the gantry; at a man on the floor beyond he forges from the lip)
  }
  return null;
}
// a man on the floor with his back to the hall's end wall (no gantry or pit to read there): he brings the head down on him
const walled = (e, F) => F.p.onGround && e.floor - F.p.y < 4 && (F.p.x < 90 || F.p.x > F.G.rw - 90);
function tramp(e, F, v) { const m = F.walk(e, v); F.anim(e, m ? 'walk' : 'idle'); if (m && e.t % 20 === 0) { F.sfx('step'); F.shake(2); F.spawnFx('spark', e.x - e.face * 112, e.y - 4); } return m; }   // (the sledge trails, and strikes sparks out of the floor)
const inView = (e, F, m) => e.x > F.G.cam.x + m && e.x < F.G.cam.x + F.G.ww - m;
function wait(e, F, P2) {
  const p = F.p, dx = F.dx(e), ad = abs(dx), up = p.onGround ? e.floor - p.y : max(0, e.floor - p.y - 40), sp = P2 || ad > 300 ? 1.1 : 0.8;
  if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { go(e, F, 'guard'); return; }
  if (wading(e)) { tramp(e, F, sp * 0.8); if (e.t % 6 === 0) F.debris(e.x + F.rnd(-20, 20), e.floor - 2, 1, MOLTEN); return; }   // in the iron: he wades on out (he does not fight standing in it)
  const acr = across(e, F); let stand = false, near = false, want = sign(dx) || e.face, d = 0;
  if (acr) { d = (acr.L - acr.s * STOP - e.x) * acr.s; want = d < -6 && !e.backed ? -acr.s : acr.s; }   // (too near the lip he turns about and steps back)
  if (want !== e.face && (acr || ad > 10)) { go(e, F, 'turn'); return; }
  if (acr) {
    if (want === acr.s) { if (d > 3) tramp(e, F, min(d, sp)); else { F.anim(e, 'idle'); stand = true; } } else if (!tramp(e, F, min(-d + 4, sp))) e.backed = 60;
  } else {
    const gap = up > 150 ? 50 : up > 40 ? 96 : walled(e, F) ? REACH : 120;   // under a man up high; a haft off a man on the first ledges; the head on a man at a wall; else a haft off him
    if (ad > gap) tramp(e, F, sp); else { F.anim(e, 'idle'); near = true; }
  }
  if (e.backed > 0) e.backed--;
  if (--e.cd > 0 || busy(e, F)) return; if (!inView(e, F, 24)) { e.cd = 4; return; }   // (out of sight on a small screen he only comes on)
  let opts;
  if (acr) { if (!stand && ad < 280) return; opts = !stand || !acr.reach ? ['forge'] : ['reach', 'reach', 'forge']; }   // (tramping to the lip he forges only at a man far off)
  else if (up > 150) opts = ['forge'];
  else if (up > 40) { if (!near) return; opts = ['blow', 'forge']; }
  else if (walled(e, F) && ad < 150) opts = P2 ? ['blow', 'three', 'sweep'] : ['blow', 'blow', 'sweep'];   // his back to a wall: the marked head, mostly
  else if (ad < 62 && F.rnd(0, 1) < 0.7) opts = P2 ? ['three', 'sweep', 'blow'] : ['blow', 'sweep'];   // right up against him the fire goes over a man's head
  else if (ad < 150) opts = P2 ? ['three', 'sweep', 'breath', 'blow'] : ['blow', 'sweep', 'sweep', 'breath'];
  else opts = ad < 215 ? ['breath', 'forge', 'breath'] : ['forge'];
  if (opts.length === 1 && ad >= 215 && ad < 460 && !acr && up < 40 && e.last[0] === 'forge') { e.cd = 8; if (e.last[1] === 'forge') { tramp(e, F, sp); if (++e.n < 110) return; } }   // (two swords running, and he comes on to use the hammer)
  let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && (e.last[1] === c || opts.length > 2) && opts.length > 1) c = opts.find((o) => o !== c) || c;
  if (c === 'three' && !clear(e, F)) c = 'blow';
  if (c === 'blow' && (ad >= 150 || pitAt(e, e.x + REACH * e.face))) c = up > 40 || ad >= 300 ? 'forge' : 'sweep';   // (he puts the head in a pit only reaching across for a man)
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2; e.n = 0; go(e, F, c); begin(e, F, c, acr);
}
// room for three strokes: no pit and no wall before him
const clear = (e, F) => { const x1 = e.x + e.face * (REACH + PACE * 2 + 30); return x1 > 40 && x1 < F.G.rw - 40 && !e.pits.some((q) => max(q.x0, min(e.x, x1)) < min(q.x1, max(e.x, x1))); };
// the first tick of a move: what is told, and for how long
function begin(e, F, c, acr) {
  const f = e.face, X = (d) => e.x + d * f, A = (k) => at(F, e, k); F.sfx(c === 'forge' ? 'creak' : 'swing');
  if (c === 'blow') { e.next = { x: X(REACH), n: A('hit') }; rune(e, F, X(REACH), e.floor, A('hit'), 52); star(e, F, 'glint', A('hit'), [-80, -108]); }
  else if (c === 'three') { [1, 2, 3].forEach((n) => rune(e, F, X(REACH + PACE * (n - 1)), e.floor, A('hit' + n), n > 1 ? 22 : 46)); e.next = { x: X(REACH), n: A('hit1') }; star(e, F, 'heavy', A('hit1'), [-80, -108]); }
  else if (c === 'reach') { e.acr = acr; if (!acr) e.next = { x: X(REACH), n: A('hit') }; rune(e, F, X(REACH), e.floor, A('hit'), 52); if (acr) rune(e, F, acr.L + acr.s * 36, e.floor - GANTRY, A('hit'), 50); star(e, F, 'glint', A('hit'), [-80, -108]); }   // the head's mark, and the gantry the haft will sweep (a short view, up there, has the pit's floor at its foot)
  else if (c === 'sweep') star(e, F, 'heavy', A('round'), [-134, -53]);
  else if (c === 'breath') { rune(e, F, X(JET[0] + JET[2] / 2), e.floor, A('gust') + 4, JET[2]); star(e, F, 'glint', A('gust'), [22, -66], 12); }
}
// ---------------------------------------------------------------- the blow, and the hauling of it home
// the head comes down: for three ticks from h, all the way it came (a man on a ledge before him) and where it lands
function fell(e, F, h) { if (e.at >= h && e.at < h + 3 && !e.hitOnce && (F.strike(e, ARC, dmg(e, F, 'blow')) || F.strike(e, HEAD, dmg(e, F, 'blow')))) e.hitOnce = true; }
function blow(e, F, P2) {
  if (is(F, e, 'over')) { F.sfx('swingHeavy'); e.hitOnce = false; } const h = at(F, e, 'hit'), u = at(F, e, 'haul'), m = at(F, e, 'home'), a = at(F, e, 'after');
  fell(e, F, h);
  if (is(F, e, 'hit')) { F.shake(10); F.sfx('thud'); spray(e, F, [REACH, -8], 6, 8); F.spawnFx('dust', e.x + e.face * REACH, e.floor - 4); }
  if (is(F, e, 'down')) { const n = u - e.at; rune(e, F, e.x + e.face * 60, e.floor, n, 112); star(e, F, 'heavy', n, [REACH, -22]); e.hitOnce = false; }
  if (e.at === u) { F.sfx('grind'); F.shake(3); e.furrow = { x: e.x + e.face * 34, t: 0, f: e.face < 0 }; } if (e.at >= u && e.at < a) { if (e.at % 3 === 0) { const t = pt(e, F, 'top'); if (t) { F.debris(e.x + e.face * (t[0] + 14), e.floor - 4, 2, MOLTEN); F.spawnFx('spark', e.x + e.face * (t[0] + 16), e.floor - 5); } } if (!e.hitOnce && F.strike(e, DRAG[e.at < m ? 0 : 1], dmg(e, F, 'haul'))) e.hitOnce = true; }
  if (F.done(e)) rest(e, F, P2 ? 6 : 12);
}
function three(e, F) {
  for (const n of [1, 2, 3]) {
    const o = at(F, e, 'over' + n), h = at(F, e, 'hit' + n); if (e.at === o) { F.sfx('swingHeavy'); e.hitOnce = false; }
    fell(e, F, h);
    if (e.at === h) { F.shake(n < 3 ? 8 : 12); F.sfx('thud'); spray(e, F, [REACH, -8], 6, 8); F.spawnFx('dust', e.x + e.face * REACH, e.floor - 4); }
    if (n < 3) { const l = at(F, e, 'lift' + n); if (e.at >= l && e.at < l + 10) F.walk(e, PACE / 10); if (e.at === l + 9) { F.sfx('step'); F.shake(2); } if (e.at === l + 4) star(e, F, 'heavy', at(F, e, 'hit' + (n + 1)) - e.at, [-80, -108]); if (e.at === l) { const x = e.x + e.face * (REACH + PACE), k = at(F, e, 'hit' + (n + 1)) - e.at; e.next = { x, n: k }; rune(e, F, x, e.floor, k, 46); } }
  }
  if (F.done(e)) rest(e, F, 18);
}
// ---------------------------------------------------------------- across the pit, and what the pit does about it
function reach(e, F, P2) {
  if (is(F, e, 'over')) { F.sfx('swingHeavy'); e.hitOnce = false; } const h = at(F, e, 'hit'); fell(e, F, h);
  if (e.at === h) {
    const hx = e.x + REACH * e.face; F.shake(10); F.sfx('thud'); if (!pitAt(e, hx)) spray(e, F, [REACH, -8], 6, 8); else { F.sfx('hit'); F.spawnFx('burst', hx, e.floor - 6); F.debris(hx, e.floor - 6, 12, MOLTEN); }
  }
  if (e.at === h + 3) {
    const hx = e.x + REACH * e.face, q = pitAt(e, hx);
    if (q && !e.hitOnce && !F.p.dead) { go(e, F, 'stuck'); e.hold = HELD[P2 ? 1 : 0]; e.pit = q; e.hx = hx; e.heldN++; F.sfx('rise'); return; }   // in the iron: held
  }
  if (F.done(e)) rest(e, F, P2 ? 14 : 24);
}
function stuck(e, F, P2) {
  const q = e.pit, hx = e.hx; e.hold--; if (e.at % 34 === 17) { F.shake(3); F.sfx('groan'); F.sfx('creak'); F.spawnFx('spark', hx + F.rnd(-8, 8), e.floor - 6); F.debris(hx, e.floor - 4, 3, MOLTEN); }   // a heave
  if (e.hold === SPIT) { star(e, F, 'heavy', SPIT, [REACH - 4, -20]); rune(e, F, splashX(q) + splashW(q) / 2, e.floor, SPIT, splashW(q)); F.sfx('rise'); }
  if (e.hold < SPIT && e.hold % 4 === 0) { F.debris(F.rnd(q.x0 + 4, q.x1 - 4), e.floor - 2, 2, MOLTEN); F.spawnFx('spark', F.rnd(q.x0, q.x1), e.floor - F.rnd(4, 20)); }
  if (e.hold <= 0) go(e, F, 'tear'); void P2;
}
// ---------------------------------------------------------------- the breath: in, and out
function breath(e, F, P2) {
  const g = at(F, e, 'gust'), s = at(F, e, 'spent'), p = F.p, n = e.at;
  if (n > 6 && n < g - 2) {
    const k = min(1, (n - 6) / 14) * (P2 ? 1.12 : 1), d = (p.x - e.x) * e.face, v = DRAW.v * k * min(1, max(0, (DRAW.far - d) / 60)); if (n % 3 === 0) wisp(e, F, 1); if (n === 8) F.sfx('gasp');
    if (!p.dead && d > 24 && d < DRAW.far && e.floor - p.y < 130 && p.state !== 'ledge') { if (p.onGround) F.nudge(p, -e.face * v); else if (!F.wallAt(p.x - e.face * v, p.y, 6, 40)) p.x -= e.face * v; }
  }
  if (n === g) { F.sfx('shot'); F.sfx('hiss'); F.shake(8); e.hitOnce = false; for (const w of e.wisps) w.t = 999; }
  if (n >= g && n < g + 38) { e.jet = n - g; if (e.jet % 9 === 4 && e.jet < 30) { F.shake(3); F.debris(e.x + e.face * F.rnd(90, 190), e.floor - 6, 2, MOLTEN); } } else e.jet = -1;
  if (n >= g + 3 && n < g + 30 && !e.hitOnce && F.strike(e, n < g + 6 ? [JET[0], JET[1], 74, JET[3]] : JET, dmg(e, F, 'breath'))) e.hitOnce = true;
  // he comes about for whoever went past him, once
  if (P2 && !e.twice && n === g + 38) { const d = (p.x - e.x) * e.face; if (d < -12 && d > -240 && e.floor - p.y < 60 && !p.dead) { e.twice = true; go(e, F, 'turn'); e.then = 'breath'; return; } }
  if (n === s - 4) { e.empty = at(F, e, 'wheeze') + 22 - n; F.sfx('groan'); } if (e.empty > 0 && n % 9 === 0) fume(e, F);
  if (F.done(e)) { e.twice = false; rest(e, F, P2 ? 6 : 12); }
}
// ---------------------------------------------------------------- the iron: laid down, squared, sent
function forge(e, F, P2) {
  const p = F.p, n = e.at, f = e.face, bx = e.x + f * IRON, S = at(F, e, 'strike'), again = e.state === 'again';
  if (!again) {
    if (is(F, e, 'reach')) { F.sfx('cast'); const g = pt(e, F, 'gr'); if (g) F.debris(e.x + e.face * (g[0] + 14), e.y + g[1], 5, MOLTEN); } if (is(F, e, 'up1')) { e.bar = { k: 0 }; F.sfx('clank'); }
    for (const [k, i] of [['tap1', 1], ['tap2', 2]]) { const t = at(F, e, k); if (n === t) { e.bar = e.bar && { k: i }; F.sfx('anvil'); F.shake(3); e.hitOnce = false; spray(e, F, [IRON, -6], 4, 4); } if (n >= t && n < t + 3 && !e.hitOnce && F.strike(e, TAP, dmg(e, F, 'tap'))) e.hitOnce = true; }
  } else if (n === 1) { e.bar = { k: 2 }; F.sfx('clank'); }
  if (is(F, e, 'back')) star(e, F, 'heavy', S - n, [IRON, -8], 8);
  // struck while it is hot: out from under the hammer it goes
  if (e.bar && n < S && struck(e, F, [bx - 24, e.floor - 22, 48, 24], 'iron')) { e.bar = null; F.freeze(4); F.sfx('clang'); F.sfx('hit'); F.shake(4); spray(e, F, [IRON, -8], 4, 10); fling(e, F, bx); e.cheated = (e.cheated || 0) + 1; go(e, F, 'reel'); return; }
  if (n === S) {
    F.sfx('anvil'); F.sfx('swingHeavy'); F.shake(6); spray(e, F, [IRON, -8], 4, 6); const up = e.floor - p.y > 40 && (p.x - bx) * f > 0; let a = 0;
    if (up) a = F.clamp(atan2(e.floor - 12 - (p.y - 30), max(8, abs(p.x - bx))) * 180 / PI, 0, 70); sword(e, F, bx, e.floor - 12, a, SPEED[P2 ? 1 : 0]); e.bar = null;
    if (!e.hitOnce) F.strike(e, TAP, dmg(e, F, 'tap'));
  }
  if (P2 && !again && n === at(F, e, 'after') + 4) { go(e, F, 'again'); return; }
  if (F.done(e)) { e.bar = null; rest(e, F, P2 ? 8 : 14); }
}
// the billet struck away: it goes up spinning between the two of them, comes down and breaks on the floor, and hurts nobody
const fling = (e, F, x) => F.shoot(e, { x, y: e.floor - 14, vx: e.face * 0.3, vy: -8.2, g: 0.3, r: -999, life: 120, ghost: true, dmg: 0, think: (s) => { if (s.vy > 0 && s.y > e.floor - 6) s.dead = true; }, onEnd: (s, F2) => { F2.sfx('clang'); F2.debris(s.x, e.floor - 6, 6, MOLTEN); F2.spawnFx('spark', s.x, e.floor - 6); }, draw: (ctx, s, sx, sy) => loose(ctx, e, F, 'blade_' + [0, 1, 2, 3, 4, 5, 4, 3, 2, 1][(s.t >> 1) % 10] + (s.t & 1), sx, sy, (s.t >> 1) % 20 > 9) });
const loose = (ctx, e, F, n, x, y, flip) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x), round(y), flip, null); e.atlas = a; };
// a sword on its way: a degrees up from level. It goes into the first wall it meets, to a third of its length, and stays
function sword(e, F, x, y, a, v) {
  let i = 0; RISE.forEach((r, k) => { if (abs(r - a) < abs(RISE[i] - a)) i = k; }); const f = e.face, vx = f * cos(a * PI / 180) * v, vy = -sin(a * PI / 180) * v, c = cos(RISE[i] * PI / 180), s0 = sin(RISE[i] * PI / 180);
  F.shoot(e, { x, y, vx, vy, r: 6, dmg: dmg(e, F, 'blade'), life: 400, ghost: true, sword: true,
    think: (s, F2) => { if (s.t % 5 === 0) F2.spawnFx('spark', s.x - vx * 5, s.y - vy * 5); const tx = s.x + f * c * 30, ty = s.y - s0 * 30; if (F2.solid(tx, ty) || tx < 10 || tx > F2.G.rw - 10 || ty < 8) { s.dead = s.home = true; e.swords.push({ x: s.x + f * c * 9, y: s.y - s0 * 9, i, f: f < 0, t: 0 }); if (e.swords.length > 9) e.swords.shift(); F2.sfx('clank'); F2.sfx('thud'); F2.shake(3); F2.debris(tx, ty, 5, MOLTEN); } },
    draw: (ctx, s, sx, sy, F2) => loose(ctx, e, F2, 'blade_' + i + ((s.t >> 2) & 1), sx, sy, f < 0) });
}
// knock-back can push the lowest pixels of him into stone: put him clear while he lives
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }
