// The boss of the Ossuary: THE BONE COLOSSUS, the keeper the Ossuary's bones built themselves when its shelves ran out.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/ossuary.mjs -> boss_ossuary (its body) and boss_ossuary_arms.
//
// It stands to the waist in its own heap in the middle of the pit, as high as the top galleries. Its limbs are sheaves of dead men's thigh bones, its
// knuckles and its shoulders their skulls; it wears the great bone chandelier that hung in the middle of the pit for a collar, its candles lit, and the red
// pall its first dead was buried under down its back; a lamp of three skulls burns in its ribs with the cold fire that is in its eyes.
//   THE FIST      it goes up over him and follows him, its shadow on the stone; then it stops (the shadow set dark, its ends blinking), hangs a moment and
//                 comes down where it stopped: be out from under it. One that misses lies where it fell, and grinds on the stone just before it lifts
//   THE RAKE      an open hand comes down flat a good way from him, then drags along the floor through where he stands, no higher than his knees (jump it)
//   THE CAGE      an open hand comes down round him, its fingers in the stone like bars, and holds him; then it shuts. Break it with four blows (three, once it is risen), or
//                 slide out under its thumb (the side toward its body: two gold ticks on the stone). Its five finger marks follow him first, and stop
//   THE BREATH    it rears, the fire in its eyes flares, its cold light falls at his feet, its jaw drops; three fans of splinters (step into the gap of a fan, or knock
//                 the one that would strike him out of the air)
// THE BREAK. Bone is hard: the skull aloft and a hand take a third of a blow. But any hand that lies on the stone comes apart under a few blows of his
// own (three on a fist that missed him; a heavy one counts twice): the bones of its arm fly, its weight was on that arm, and it falls forward into its heap with its
// skull in his reach, where his blows bite in full. Then its bones fly back up into the arm, its candles catch again, and the other hand comes down beside
// him to heave it up. (A slash or a thrust is halved on bone; crush and heavy are not raised, their gain is in the hands.)
// At half its life it heaves itself higher, the heap spills, every small skull on it opens its eyes, and it learns
//   THE DEAD      it throws both fists up beside its head and drives them down into the heap: the earth cracks under him and a stride to either side, and the pit's dead claw up out of it
//   THE BOWL      it takes its own head off and bowls it at him. Where it will land is marked on the stone: stand between the marks and it goes over. It
//                 strikes the wall and lies there, shouting, while the rest of it feels about the floor for it: his blows bite in full until it is found
// Past the reach of its arms (by the walls) the fist and the rake become the dead under him; on a gallery the dead and the bowl become the fist or the breath.
// Risen, or if it was only its cage he broke, it does not fall on one arm: it leans on the other, slams with that, and draws the broken one's bones back in six seconds; break both and it falls.
// It dies as it was made, a piece at a time: the fire goes out, its arms come apart, its ribs give way from the foot up, its skull drops on the heap and the
// chandelier comes down over it like a quoit; its candles go out one by one. That is what is left in the pit afterwards (`remains`).
//
// HOW IT IS HUNG TOGETHER: its body leans, dips and bows on springs (frame()), and everything that hangs on it (its skull, the lamp, the pall, the strings of
// skulls under its arms) follows on springs or weights of its own; an arm is two lengths of bone that never change, set by where its wrist must go (pose()).
import { WEAPONS } from '../arms.js';
import { ART } from '../assets.js';
import { layerBit } from '../layerbit.js';
const TILE = 16, BODY = 'boss_ossuary', ARMS = 'boss_ossuary_arms', { abs, sign, min, max, round, floor, hypot, sin, cos, sqrt, atan2, acos, PI } = Math;
const FOOT = -110, SHX = 116, SHY = -259, HUM = 198, FORE = 186, REACH = HUM + FORE - 4;   // the foot of its ribs over the floor; its shoulders (out, over the floor); its two bones
const FIST = 60, CLAW = 90, OPEN = 118, FLAT = 54, RAKE = 94;                             // how far each hand reaches under its wrist; the flat hand's length
const DMG = { slam: 0.92, heave: 0.9, rake: 0.9, shard: 0.62, dead: 0.85, cage: 0.95, bowl: 0.92 };   // its blows, as shares of its attack
const CHIP = 1 / 3, CRACKS = 3, CAGED = [4, 3], WEAK = ['crush', 'heavy'], RESIST = ['slash', 'thrust'];   // what of a blow bites on bone; what breaks a hand that lies there, and one that holds him (whole, risen); what tells on bone
const HOLD = 24, DOWN = [84, 72], STRUCK = 20, HELD = [118, 100];   // a hand over him stops this long before it falls; how long it lies (whole, risen; after it struck him); how long the cage holds him
const FELL = 24, LIE = [210, 180], KNIT = 360, LOST = [166, 156];   // how far it sinks as it falls; how long it lies; a broken arm's way back; how long its head is lost
const DEAD = 62;   // the dead: from its fists going up to the earth breaking
const AFTER = 90, AIR = 90;                                         // the house's guard waits AFTER an opening; it waits at most AIR on what is in the air
const BOUNCE = 44, BG = 0.496, LAND = [300, 437, 574], HEFT = 89, ball = (a) => 54 + 19 * cos(a) ** 2;   // the bowled skull: the ticks of a bounce, its weight, how far from the middle it strikes the floor (the last at the wall); how far under the wrist it hangs; its half height, turned so
const DUST = ['#4a3e4a', '#726458', '#9c8c74', '#c6b896'], CHIPS = ['#9c8c74', '#c6b896', '#e8dcc0'], SHADE = '#07050c', WISP = ['#10283c', '#1c4c66', '#2e8296', '#62c0c4', '#b2f0e4'], GOLD = '#ffd84a', RED = '#ff5a4a', SMOKE = ['#4a4458', '#2e2a3c'];
const idx = (dx, dy, n) => ((round((atan2(dx, dy) * n) / (PI * 2)) % n) + n) % n, T2 = (e, n) => round(n * (e.p2 ? 0.75 : 1)), dist = (ax, ay, bx, by) => hypot(ax - bx, ay - by), ease = (t) => t * t * (3 - 2 * t);
const frameOf = (at, n) => { const A = ART.atlases[at]; return A && A.frames ? A.frames[n] : null; }, NONE = {}, ptsOf = (at, n) => { const A = ART.atlases[at]; return (A && A.pts && A.pts[n]) || NONE; };
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && (s.token || s.t < 70));   // what of its own is still on its way to him
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); };
const fallen = (e) => e.bow > 1.5, bare = (e) => fallen(e) || !!(e.sk && e.sk.rest);   // its skull in a standing man's reach: down on its heap, or lost
const sideArm = (e, x) => { const a = e.arms[x < e.cx ? 0 : 1]; return a.gone ? e.arms.find((q) => !q.gone) || a : a; };
// a blow against any box in the world. Its blows have pictures of their own: none of the house's marks over them
const strike = (F, e, b, dmg) => { const l = e.liveCycle; e.liveCycle = true; const h = F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); e.liveCycle = l; return h; };

export default {
  area: 'ossuary', id: 'ossuary', name: 'The Bone Colossus', remains: true,
  hp: 225, atk: 13, def: 2, xp: 560, gold: [90, 170], w: 48, h: 110, weak: WEAK, resist: RESIST, immune: ['dark'], fly: true, armour: true, touch: 0, bloodless: true, pages: [ARMS],

  // Galleries climb the pit's walls in steps toward the middle, each a jump above the last, the highest a stride from the
  // skull; the heap and the Colossus stand between them on the earth of the pit floor.
  arena(r, A) {
    const W = A.W, F0 = A.floor, M = (x0, x1, y) => { A.plat(x0, x1, y); A.plat(W - 1 - x1, W - 1 - x0, y); };
    M(5, 12, F0 - 4); M(11, 18, F0 - 8); M(17, 24, F0 - 12); M(23, 30, F0 - 16); M(29, 35, F0 - 20);
    A.feat('feat2', 8, F0 - 4); A.feat('feat4', W - 9, F0 - 4); A.feat('feat1', 20, F0 - 12); A.feat('feat3', W - 21, F0 - 12); A.feat('feat0', 26, F0 - 16); A.feat('feat5', W - 27, F0 - 16);
  },

  init(e, F) {
    const G = F.G, r = G.room; F.need(ARMS);
    e.floor = G.rh - 2 * TILE; e.cx = (r.w * TILE) / 2; e.sink = e.sink0 = 0; e.fire = 1; e.wide = 0; e.breaks = 0; e.falls = 0;
    // its body on springs: lean (-2..2), dip, bow (0..3); its skull's own lag, its look (-3..3), its jaw (0..1); the lamp, the pall
    e.tw = e.twv = e.lean = 0; e.dip = e.dipv = 0; e.bow = 0; e.bx = 0; e.nk = [0, 0, 0, 0]; e.lk = 0; e.jaw = 0; e.jawT = 0; e.clack = 0; e.lamp = e.lampv = 0; e.sway = e.swayv = 0; e.wicks = 12; e.sk = null; e.flinch = 0;
    e.arms = [-1, 1].map((s) => ({ s, w: [e.cx + s * 206, e.floor - CLAW], t: [e.cx + s * 206, e.floor - CLAW], el: [0, 0], sh: [e.cx + s * SHX, e.floor + SHY], v: [0, 0], sp: 0, sw: 1, grip: 0.3, gt: 0.3, hdg: 0, face: null, rake: 0, dir: 1, cr: 0, gone: false, built: 6, knit: 0, knitT: 0, str: null, n: 0 }));
    // the galleries that pass in front of it: their painted boards are laid back over it
    e.plats = []; const c0 = floor(e.cx / TILE) - 14, c1 = floor(e.cx / TILE) + 14;
    for (let y = 0; y < r.h; y++) for (let x = c0; x <= c1; x++) if (r.at(x, y) === 2) { const q = e.plats[e.plats.length - 1]; if (q && q.y === y && q.x1 === x - 1) q.x1 = x; else e.plats.push({ x0: x, x1: x, y }); }
    e.state = 'idle'; e.cd = 70; e.pick = 0; e.fx = []; e.graves = []; e.box = [0, 0, 0, 0]; e.gy = e.floor; e.hand = null; e.cage = false; e.marks = [];
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.state = 'death'; e.noBar = e.harmless = true; e.fire = -1; e.wicks = 0; e.quoit = 0; e.box = [e.cx - 40, e.floor - 60, 80, 60]; place(e, F); return; }
    frame(e); for (const a of e.arms) { rest(e, a); pose(e, a); strung(e, a); } place(e, F);
  },

  // BONE IS HARD: a third of a blade's blow, unless its skull lies in his reach
  incoming(e, raw, a) {
    if (!raw || e.remains) return 0;   // (nothing from what it is immune to: dark)
    // his weapon's kind counts in a narrower spread: crush and heavy are not resisted (a great hammer strikes it no harder than a plain blow; its gain is in the
    // hands: a heavy blow cracks one twice), a slash or thrust is halved. Bone takes a third; the bared skull takes all of his own blow and half of a familiar's
    // (that window is his blade's), and while it is still whole no fall carries it past 40% (it gathers itself to rise)
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; let m = 1;
    for (const t of [a.cls, kind, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const dmg = max(1, round(raw * (min(m, 1) / m) * (bare(e) ? (a.fam ? 0.5 : 1) : CHIP)));
    return fallen(e) && !e.p2 ? min(dmg, max(0, e.hp - Math.ceil(e.hpMax * 0.4))) : dmg;
  },
  hit(e, dmg, a, F) {
    if (e.state === 'rise' || dmg <= 0) { e.flash = 0; return false; }   // (a dark blow does nothing, and breaks nothing)
    if (bare(e) || e.hp <= dmg) { e.flinch = 10; e.nk[2] += (F.p.face || 1) * 2.4; e.clack = 8; return true; }   // the bared skull: the blade bites in full (and a chip may take the last of it)
    // the skull aloft or a hand: a grey number where the blade met the bone, chips of it, no flash
    e.flash = 0; e.hp -= dmg; e.chips = (e.chips || 0) + 1;
    const b = e.box, own = !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile;
    if (!a.quiet) { const hx = F.clamp(F.p.x + F.p.face * 24, b[0] + 6, b[0] + b[2] - 6), hy = F.clamp(F.p.y - 46, b[1] + 8, b[1] + b[3] - 8); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, CHIPS); }
    if (own && e.hand && e.harmless && /^(down|held)$/.test(e.state)) crack(e, e.hand, F, a.cls === 'heavy' ? 2 : 1);   // only his own swung blade breaks a hand
    else if (!a.quiet && !e.hand) e.nk[2] += (F.p.face || 1) * 0.8;
    return false;
  },

  think(e, F) {
    if (e.remains) { place(e, F); return; }
    const p = F.p, atk = F.st(e).atk, A = e.arms, whole = A.filter((a) => !a.gone);
    if (p.onGround) e.gy = p.y;
    if (!e.p2 && e.hp < e.hpMax / 2 && e.state === 'idle' && whole.length === 2) { e.p2 = true; e.state = 'rise'; e.at = 0; F.sfx('groan'); F.shake(10); }
    e.jawT = 0; e.lean = 0; e.nod = 0; e.fire = 1; e.rear = 0;
    switch (e.state) {
      case 'idle': {
        const up = guarded(e);   // the house's guard: both arms crossed before the lamp in its ribs
        for (const a of whole) if (up) { a.gt = 1; a.face = null; a.t[0] = e.cx - a.s * 76; a.t[1] = e.floor + e.sink - 178 + (a.s > 0 ? 8 : 0); go(a, 11); } else { rest(e, a); go(a, 7); }
        e.lean = up ? 0 : F.clamp((p.x - e.cx) / 90, -1.1, 1.1);   // it leans his way, that shoulder dropped
        if (e.cd <= 1 && (up || aloft(e, F)) && (e.air = (e.air || 0) + 1) < AIR) e.cd = 1;   // one thing to read at a time
        else if (--e.cd <= 0) {
          e.air = 0;
          const cyc = e.p2 ? ['slam', 'dead', 'bowl', 'cage', 'breath', 'slam', 'rake', 'dead', 'bowl', 'breath'] : ['slam', 'rake', 'cage', 'breath', 'slam', 'cage', 'rake', 'breath'];
          let k = cyc[e.pick++ % cyc.length]; const up_ = p.onGround && p.y < e.floor - 8, far = abs(p.x - e.cx) > 430;
          if (whole.length < 2 && k !== 'breath') k = 'slam'; if (up_ && k === 'dead') k = 'slam'; if (up_ && k === 'bowl') k = 'breath';   // one-armed it slams with the arm it has (or breathes); the dead only come out of the earth
          if (far && /slam|rake|cage/.test(k)) k = up_ ? 'breath' : 'dead';   // out past the reach of its arms: the dead under him (on a gallery, its breath)
          e.at = 0; e.arm = sideArm(e, p.x); e.second = false; e.heave = false; e.struck = false; e.cage = k === 'cage';
          if (k === 'slam' || k === 'cage') e.state = 'slamUp'; else if (k === 'rake') aimRake(e, F); else if (k === 'breath') e.state = 'breathTell'; else if (k === 'bowl') { e.state = 'bowlTell'; e.bd = p.x < e.cx ? -1 : 1; e.arm = A[e.bd < 0 ? 0 : 1]; } else aimDead(e, F);
        }
        break; }
      // ---- the fist (and the cage) up over him, following him; it stops, hangs, and comes down
      case 'slamUp': {
        const a = e.arm; e.fol = e.heave || e.second ? 18 : e.cage ? T2(e, 36) : T2(e, 30);   // (the heave and the second fist follow as long in both phases: he is coming off his own blows)
        const T = e.fol + HOLD, k = e.at - e.fol; e.lean = -a.s * (k > 0 ? 2 : 1.2); a.gt = e.cage ? 0 : 1; a.cock = a.out = !e.cage; a.face = e.cage ? 0 : null; if (e.at === 1) e.from = [a.w[0], a.w[1]];
        if (e.at <= e.fol) { e.sx = e.heave ? F.clamp(p.x, e.cx - 150, e.cx + 150) : p.x; e.sy = e.heave ? e.floor : e.gy; }
        if (e.at === e.fol) { F.sfx('glint'); F.sfx('grind'); }
        const sy = surface(F, e.sx, e.sy), low = e.cage ? OPEN : FIST, x = reachX(e, a, e.sx, sy - low); e.sx = x; e.ssy = sy;
        const y = min(sy - 224, e.floor - 324) - (e.cage && k > 0 ? min(12, k) : 0) + (k > 0 && k % 4 < 2 ? 1 : 0), q = min(1, e.at / (e.fol + 4));   // (high over him before it stops: every hand falls as far)
        if (e.cage) { a.t[0] = x; a.t[1] = y; go(a, max(8, dist(a.w[0], a.w[1], a.t[0], a.t[1]) / max(1, e.fol + 6 - e.at))); } else bend(a, e.from, [e.cx + a.s * 470, e.floor + e.sink - 250], [x, y], ease(q));
        if (e.at % 6 === 0) F.debris(a.w[0] + F.rnd(-30, 30), a.w[1] - 20, 1, DUST); if (e.at === 6) F.sfx('groan'); e.jawT = k > 0 ? 0.35 : 0;
        if (e.at >= T) { e.state = 'smash'; e.at = 0; a.v[1] = 2; F.sfx('swingHeavy'); }
        break; }
      case 'smash': {
        const a = e.arm, low = e.cage ? OPEN : FIST; a.face = 0; a.out = !e.cage; a.sw = min(1, a.sw + 0.3); e.lean = a.s * 2; e.dip = min(12, e.dip + 1.4); a.v[1] = min(18, a.v[1] + 1.8); a.w[0] += (e.sx - a.w[0]) * 0.3; a.w[1] += a.v[1]; a.t[0] = a.w[0]; a.t[1] = a.w[1];
        if (!e.cage && strike(F, e, [a.w[0] - 30, a.w[1] - 4, 60, FIST + 4], round(atk * (e.heave ? DMG.heave : DMG.slam)))) e.struck = true;
        if (a.w[1] + low >= e.ssy) { a.w[1] = a.t[1] = e.ssy - low; e.at = 0; F.shake(e.cage ? 7 : 11); F.sfx(e.cage ? 'clang' : 'slam'); e.dipv += 3; jolt(e, 5); puff(e, a.w[0], e.ssy); F.debris(a.w[0], e.ssy - 4, 8, DUST);
          if (e.heave) e.state = 'heaveUp';   // the hand planted, it heaves itself up out of the heap
          else { e.hand = a; a.cr = 0; const in_ = e.cage && !p.dead && abs(p.x - a.w[0]) <= 46 && p.y > e.ssy - 70 && p.y <= e.ssy + 8; e.state = in_ ? 'held' : 'down'; e.downT = e.struck ? STRUCK : DOWN[e.p2 ? 1 : 0]; if (in_) { F.sfx('door'); e.jaw = 0.8; } } }
        break; }
      case 'down': { const a = e.arm; e.lean = a.s; a.gt = e.cage ? 0 : 1; if (e.at % 20 === 0) F.debris(a.w[0] + F.rnd(-30, 30), e.ssy - 4, 1, DUST);
        if (e.downT > STRUCK && e.at === e.downT - 20) { F.sfx('grind'); F.debris(a.w[0], e.ssy - 4, 8, DUST); }   // the knuckles grind on the stone: it is about to lift
        if (e.at >= e.downT) lift(e, F);
        break; }
      // ---- caught: its fingers are bars. He may break it, or slide out under its thumb; then it shuts
      case 'held': { const a = e.arm, T = HELD[e.p2 ? 1 : 0], X = a.w[0], out = -a.s; e.lean = a.s * 1.6; e.nod = 1; a.gt = e.at > T - 26 ? 0.1 + 0.1 * ((e.at >> 2) & 1) : 0; e.jawT = (e.at >> 3) % 3 === 0 ? 0.4 : 0.1;
        const free = p.dead || abs(p.x - X) > 74 || p.y < e.ssy - 110 || p.y > e.ssy + 20 || (p.state === 'slide' && (p.x - X) * out > 20);
        if (free) { e.state = 'down'; e.at = max(0, DOWN[e.p2 ? 1 : 0] - 52); e.downT = DOWN[e.p2 ? 1 : 0]; F.sfx('grind'); break; }
        if (abs(p.x - X) > 24 && !(p.state === 'slide' && (p.x - X) * out > 0)) { p.x = X + sign(p.x - X) * max(24, abs(p.x - X) - 5); if (p.vx * (p.x - X) > 0) p.vx = 0; }
        if (p.y - 56 < e.ssy - 84 && p.vy < 0) p.vy = 0;   // (his head meets the palm)
        if (e.at === T - 26) { F.sfx('grind'); F.sfx('glint'); } if (e.at > T - 26 && e.at % 5 === 0) F.debris(X + F.rnd(-44, 44), e.ssy - 3, 1, DUST);
        if (e.at >= T) { e.state = 'shut'; e.at = 0; F.sfx('swingHeavy'); }
        break; }
      case 'shut': { const a = e.arm; a.gt = a.grip = min(1, e.at / 4); a.w[1] = a.t[1] = e.ssy - OPEN + (OPEN - FIST) * min(1, e.at / 5); e.lean = a.s * 2;
        if (e.at >= 2 && e.at <= 6 && !e.struck && strike(F, e, [a.w[0] - 30, e.ssy - 84, 60, 84], round(atk * DMG.cage))) e.struck = true;
        if (e.at === 5) { F.shake(8); F.sfx('smash'); puff(e, a.w[0], e.ssy); } if (e.at >= 16) { e.cage = false; lift(e, F); }
        break; }
      // ---- the break: risen, one broken arm is not enough; it reels on the other, which slams on if the double slam is not done
      case 'reel': e.jawT = 1; e.fire = 2; for (const a of whole) { rest(e, a); go(a, 7); } e.lean = e.at < 14 ? 2 * (whole[0] ? -whole[0].s : 1) : whole[0] ? whole[0].s : 0; e.flinch = 6;
        if (e.at === 2) F.sfx('groan'); if (e.at >= 30) { const o = whole[0]; if (o && !e.second && e.p2) { e.second = true; e.arm = o; e.state = 'slamUp'; e.at = 0; e.struck = false; } else back(e); }
        break;
      case 'fall': { const k = min(1, e.at / 20); e.bow = 3 * k * k; e.sink = e.sink0 + (FELL - e.sink0) * k * k; e.fire = 0; e.jawT = 1; e.lean = e.at < 7 ? (e.side || 0) * 1.6 : 0;
        for (const a of whole) { a.gt = 0.3; a.face = a.s * 40; a.t[0] = e.cx + a.s * 262; a.t[1] = e.floor - 74; go(a, 13); }
        if (e.at >= 20) { e.state = 'lie'; e.at = 0; F.shake(14); F.sfx('slam'); F.sfx('squelch'); jolt(e, 9); e.clack = 16; puff(e, e.cx - 90, e.floor); puff(e, e.cx + 90, e.floor); spill(e, F, e.cx + F.rnd(-120, 120), e.floor - 60, 6); for (let i = 0; i < 8; i++) F.debris(e.cx + F.rnd(-200, 200), e.floor - 4, 3, DUST); }
        break; }
      case 'lie': { const L = LIE[e.p2 ? 1 : 0]; e.bow = 3; e.sink = FELL; e.jawT = 0.55; e.fire = e.at >= L - 24 ? 1 : 0;
        if (e.at < 60 && e.at % 9 === 4 && e.wicks > 2) { e.wicks--; }   // its candles go out as it lies
        for (const a of whole) { a.gt = 0.3; a.face = a.s * 40; a.t[0] = e.cx + a.s * 262; a.t[1] = e.floor - 74 + sin(e.t * 0.05 + a.s) * 2; go(a, 4); }
        if (!e.p2 && e.hp < e.hpMax / 2 && e.at < L - 54) e.at = L - 54;   // past half its life it gathers itself at once (to rise)
        if (e.at === L - 54) for (const a of A) if (a.gone) knit(e, a, F);   // its bones fly back up into the arm
        if (e.at === L - 24) { F.sfx('groan'); F.sfx('candle'); F.shake(4); }   // the fire comes back: it is about to heave
        if (e.at >= L) { e.heave = true; e.cage = false; e.arm = sideArm(e, p.x); e.state = 'slamUp'; e.at = 0; e.struck = false; }
        break; }
      case 'heaveUp': { const k = min(1, e.at / 32), q = 1 - ease(k); e.sink = e.sink0 + (FELL - e.sink0) * q; e.bow = 3 * q; e.jawT = 0.3 * q; e.lean = -e.arm.s * 1.4 * sin(k * PI); e.arm.gt = 1;
        if (e.at % 3 === 0 && e.wicks < 12) { e.wicks++; if (e.wicks % 4 === 0) F.sfx('candle'); } if (e.at % 6 === 0) F.debris(e.cx + F.rnd(-120, 120), e.floor - 30, 2, DUST);
        if (e.at >= 36) { e.sink = e.sink0; e.bow = 0; e.wicks = 12; e.heave = false; e.replyAt = max(e.replyAt || 0, e.t + AFTER); back(e); }
        break; }
      // ---- the rake: an open hand flat at the far end of his ground, then along it
      case 'rakeTell': { const a = e.arm, T = T2(e, 40), far = abs(a.w[0] - e.rx0) > 24, dn = e.at > T - 12; a.rake = 1; a.gt = 0.3; a.t[0] = e.rx0 - (dn ? a.dir * 10 : 0); a.t[1] = e.ry - (far && !dn ? 130 : FLAT);   // (over him, never through him, to where it comes down; it draws back a little before it goes)
        go(a, max(9, dist(a.w[0], a.w[1], a.t[0], a.t[1]) / max(1, T - 14 - e.at))); e.lean = sign(e.rx0 - e.cx) * 1.6;
        if (e.at % 4 === 0) F.debris(a.w[0] + a.dir * F.rnd(30, 90), e.ry - 2, 1, DUST); if (e.at === 10) F.sfx('groan'); if (e.at === T - 12) { F.sfx('thud'); F.sfx('glint'); puff(e, a.t[0] + a.dir * 40, e.ry); }
        if (e.at >= T) { e.state = 'rake'; e.at = 0; F.sfx('swingHeavy'); F.sfx('grind'); } break; }
      case 'rake': { const a = e.arm, sp = min(e.p2 ? 9 : 8, 3 + e.at * 0.5); a.rake = 1 + ((e.at >> 2) & 1); const d = e.rx1 - a.w[0]; a.w[0] += sign(d) * min(abs(d), sp); a.w[1] += (e.ry - FLAT - a.w[1]) * 0.5; a.t[0] = a.w[0]; a.t[1] = a.w[1]; e.lean = a.dir * 2; const x0 = a.w[0], x1 = a.w[0] + a.dir * RAKE;
        strike(F, e, [min(x0, x1), e.ry - 44, abs(x1 - x0), 44], round(atk * DMG.rake)); if (e.at % 3 === 0) F.debris(x1, e.ry - 2, 1, DUST);
        if (abs(a.w[0] - e.rx1) < 2 || e.at > 70) back(e); break; }
      // ---- the breath of splinters
      case 'breathTell': { const T = T2(e, 42), q = min(1, e.at / (T - 8)); for (const a of whole) { rest(e, a); a.t[0] += a.s * 62; go(a, 9); } e.fire = 2; e.jawT = e.at > T * 0.35 ? 1 : 0; e.nod = -1; e.rear = 1; e.dip += (-30 * ease(q) - e.dip) * 0.24; if (e.at === 4) F.sfx('groan'); if (e.at === round(T * 0.4)) F.sfx('hiss');
        if (e.at >= T) { e.state = 'breath'; e.at = 0; e.dipv += 5; } break; }
      case 'breath': { for (const a of whole) { rest(e, a); a.t[0] += a.s * 62; go(a, 7); } e.fire = 2; e.dip += (6 - e.dip) * 0.2; e.jawT = 1; const beat = T2(e, 18), n = e.p2 ? 7 : 5;
        if (e.at % beat === 1 && e.at < beat * 3) { const m = mouth(e), a0 = atan2(p.x - m[0], p.y - 30 - m[1]) + (e.at > beat ? (e.at > 2 * beat ? -0.1 : 0.1) : 0); jolt(e, -3); e.nk[3] += 2;
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17, vx = sin(a) * 3.7, vy = cos(a) * 3.7; F.shoot(e, { x: m[0], y: m[1], vx, vy, r: 5, dmg: round(atk * DMG.shard), life: 220, atlas: ARMS, frames: ['shard_' + idx(vx, vy, 16)], dur: 99, parry: true, onEnd: (s, F2) => F2.debris(s.x, s.y, 2, DUST) }); }
          F.sfx('shot'); }
        if (e.at >= beat * 3 + 10) back(e); break; }
      // ---- risen: it heaves itself higher, and every small skull on it opens its eyes; the dead out of the earth
      case 'rise': e.fire = 2; e.jawT = 1; e.nod = -1; e.wide = e.at > 24 ? 1 : 0; for (const a of A) { a.gt = 1; a.face = 0; a.t[0] = e.cx + a.s * 178; a.t[1] = e.floor - FIST; go(a, 7); } e.lean = sin(e.at * 0.22) * (e.at < 90 ? 1.8 : 0);
        if (e.at > 10 && e.at <= 90) e.sink = -30 * ease((e.at - 10) / 80); if (e.at % 8 === 0) { F.shake(5); spill(e, F, e.cx + F.rnd(-200, 200), e.floor - 40, 2); } if (e.at === 24) { puff(e, e.cx - 150, e.floor); puff(e, e.cx + 150, e.floor); F.sfx('slam'); } if (e.at === 30) F.sfx('roar'); e.lit = min(1, e.at / 90);
        if (e.at >= 110) { e.sink = e.sink0 = -30; back(e); } break;
      case 'deadTell': { const T = T2(e, DEAD), up = e.at < 22; if (e.at === 1) for (const a of whole) a.fr = [a.w[0], a.w[1]];
        for (const a of whole) { a.gt = 1; a.cock = up; a.face = up ? null : 0; if (up) bend(a, a.fr, [e.cx + a.s * 430, e.floor + e.sink - 250], [e.cx + a.s * 168, e.floor + e.sink - 304 + (e.at > 16 ? e.at & 1 : 0)], ease(min(1, e.at / 17))); else haymaker(e, a, e.at - 21); }   // (out round their shoulders, and down)
        e.dip += ((up ? -14 : 10) - e.dip) * 0.2; e.nod = up ? -1 : 1; e.jawT = up ? 0.7 : 0.2; if (e.at === 32) { F.shake(8); F.sfx('slam'); e.dipv += 4; jolt(e, 6); for (const a of whole) { puff(e, a.w[0], e.floor); spill(e, F, a.w[0], e.floor - 60, 2); } } if (e.at > 32 && e.at % 4 === 0) for (const g of e.graves) F.debris(g.x + F.rnd(-8, 8), e.floor - 2, 1, DUST);
        if (e.at >= T) { e.state = 'dead'; e.at = 0; F.sfx('squelch'); F.sfx('rattle'); } break; }
      case 'dead': for (const g of e.graves) { g.t++; if (g.t > 6 && g.t < 46) strike(F, e, [g.x - 12, e.floor - 54, 24, 54], round(atk * DMG.dead)); }
        if (e.at >= 60) { e.graves.length = 0; back(e); } break;
      // ---- the bowl: its own head
      case 'bowlTell': bowlTell(e, F); break;
      case 'bowl': bowl(e, F, atk); break;
      case 'lost': lost(e, F); break;
      case 'back': for (const a of whole) { rest(e, a); go(a, 8); } e.jawT = 0; if (e.at >= 18) { e.state = 'idle'; e.at = 0; e.cd = T2(e, 34 + F.irnd(0, 26)); } break;
    }
    // an arm in pieces draws its bones back in a while if it has not fallen
    for (const a of A) {
      if (a.gone && !fallen(e) && e.state !== 'fall' && a.knitT > 0 && --a.knitT === 54) knit(e, a, F);
      if (a.knit > 0) { a.knit--; const b = min(6, floor((40 - a.knit) / 6)); if (b > a.built) { a.built = b; F.sfx('clank'); F.debris(a.w[0], a.w[1], 2, CHIPS); } if (a.knit === 0) { a.gone = false; a.built = 6; a.cr = 0; a.knitT = 0; a.n = 0; F.sfx('rise'); e.fx = e.fx.filter((f) => f.home !== a); } }
    }
    step(e, F);
    effects(e, F);
    place(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, W = ctx.canvas.width, fl = round(e.floor - cy); if (!frameOf(BODY, 'heap_0') || !frameOf(ARMS, 'eye1R_0')) return;
    if (e.remains) { put(ctx, e, F, BODY, 'heap_0', e.cx - cx, fl + 2); shroud(ctx, e, F, cx, cy, false); quoit(ctx, e, F, cx, cy); return; }
    const X = e.cx + e.bx - cx, Y = e.floor + FOOT + e.sink + e.dip + (e.down || 0) - cy, n = e.crumble, nf = cageName(e, 'front'), nb = cageName(e, 'back'), P = ptsOf(BODY, nf), k = (e.t >> 2) & 3, clip = () => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, fl + 2); ctx.clip(); };
    // behind: the pall, the back of its ribs, its spine and hips, the lamp
    clip(); if (!e.noPall) { const b = P.back || [0, -162]; put(ctx, e, F, ARMS, 'pall_' + (4 + round(F.clamp(e.sway, -4, 4))), X + b[0], Y + b[1]); }
    shroud(ctx, e, F, cx, cy, true);
    if (n === undefined) put(ctx, e, F, BODY, nb, X, Y); else if (n < 4) put(ctx, e, F, BODY, 'cback_' + n, X, Y);
    if (!(n > 3)) { const hx = e.cx - cx, hy = Y + 70, tw = F.clamp(round(e.tw / 2), -1, 1) + 1; put(ctx, e, F, BODY, 'hips', hx, hy); for (let i = 0; i < 4; i++) put(ctx, e, F, BODY, `loin_${i}_${tw}`, hx + (X - hx) * (i / 4) + sin(e.t * 0.05 + i) * 0.4, hy - 14 - i * 15); }
    ctx.restore();
    if (!(n > 1)) { clip(); const c = P.core || [2, -20]; put(ctx, e, F, BODY, `heart_${e.fire < 0 ? 0 : min(2, e.fire)}_${e.fire < 0 ? 0 : k}`, X + c[0] + e.lamp, Y + c[1] + abs(e.lamp) * 0.12); ctx.restore(); }
    clip(); if (n === undefined) { put(ctx, e, F, BODY, nf, X, Y); { const h = head(e); wicks(ctx, e, F, X, Y, nf, nb, h[0] - cx, h[1] - cy); } lit(ctx, e, ptsOf(BODY, nb).eyes, X, Y); lit(ctx, e, P.eyes, X, Y); } else if (n < 4) put(ctx, e, F, BODY, 'cfront_' + n, X, Y); ctx.restore();
    // the galleries in front of it: their boards laid back over it; its heap
    if (!e.dying) for (const q of e.plats) layerBit(ctx, G.art, 'tiles', q.x0 * TILE, q.y * TILE, (q.x1 - q.x0 + 1) * TILE, 22, cx, cy);
    const hp = 'heap_' + (e.wide ? 1 : 0); put(ctx, e, F, BODY, hp, e.cx - cx, fl + 2); lit(ctx, e, ptsOf(BODY, hp).eyes, e.cx - cx, fl + 2); shroud(ctx, e, F, cx, cy, false);
    if (e.quoit !== undefined) quoit(ctx, e, F, cx, cy); else skull(ctx, e, F, cx, cy);
    for (const f of e.fx) loose(ctx, e, f, cx, cy, F);
    ground(ctx, e, F, cx, cy);
    for (const a of e.arms) if (!(e.state === 'held' && e.hand === a)) arm(ctx, e, a, cx, cy, F);
  },
  // a cage's fingers are bars before him
  front(ctx, e, sx, sy, F) { if (e.remains || e.dying || e.state !== 'held' || !e.hand || !frameOf(ARMS, 'eye1R_0')) return; arm(ctx, e, e.hand, e.x - sx, e.y - sy, F); },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.fire = 0; e.graves.length = 0; e.marks.length = 0; e.hand = null; e.heave = false; F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    const d = ++e.dt; e.nod = 0; e.lean = d < 30 ? sin(d * 0.5) * 1.2 : 0; e.jawT = d < 16 ? 1 : 0.5; for (const a of e.arms) { a.gt = 0.3; a.face = null; if (!a.gone) { a.t[0] = e.cx + a.s * 190; a.t[1] = e.floor - 80; go(a, 6); } }
    if (d < 40 && d % 6 === 0) F.debris(e.cx + F.rnd(-90, 90), e.floor + e.sink - F.rnd(60, 280), 2, DUST);
    if (d === 22) { e.fire = -1; F.sfx('hiss'); }
    if (e.sk && !e.sk.up) { const s = e.sk, g = e.floor - ball(s.a); s.rest = true; s.held = null; s.vy = min(9, (s.vy || 0) + 0.34); s.y = min(g, s.y + s.vy); if (s.y >= g) { s.a += sin(-s.a) * 0.08; } }   // (its head was off when it died: it stays where it fell)
    e.arms.forEach((a, i) => { if (d === 34 + i * 16) { F.shake(9); F.sfx('slam'); jolt(e, 6); if (!a.gone) shatter(e, a, F); a.off = true; for (let j = 0; j < 4; j++) bit(e, a.sh[0] + F.rnd(-16, 16), a.sh[1] + F.rnd(-10, 16), F); } });
    // its ribs give way from the foot up, and it comes down a storey at a time; then its skull, then the ring
    if (d === 72 || d === 90 || d === 108) { e.crumble = (d - 72) / 18; if (!e.crumble) { e.ringY = 0; e.ringV = 0; } F.shake(6); F.sfx('squelch'); F.sfx('rattle'); jolt(e, 7); for (let i = 0; i < 6; i++) bit(e, e.cx + F.rnd(-80, 80), e.floor + e.sink - F.rnd(110, 200), F); }
    if (d === 90) e.crumble = 1; if (d === 108) e.crumble = 2; if (d === 122) e.crumble = 3; if (d === 90 || d === 108 || d === 122) cagefall(e, d === 90 ? 0 : d === 108 ? 1 : 2);   // (what gives way falls whole: `cagefall`)
    if (d === 136) { e.crumble = 4; for (let i = 0; i < 8; i++) bit(e, e.cx + F.rnd(-100, 100), e.floor - F.rnd(80, 190), F); F.sfx('squelch'); }
    if (d > 72 && d < 136) e.down = (e.down || 0) + 1.1; if (d > 100) { if (!e.shroud) { e.shroud = 1; e.noPall = true; } else if (e.shroud++ === 26) { F.sfx('squelch'); for (const o of [-70, 40]) puff(e, e.cx + o, e.floor - 30); } }
    if (d === 118) { const h = head(e); if (!e.sk) { e.sk = { x: h[0], y: h[1], vx: 0, vy: -1.5, a: 0, up: 1 }; F.sfx('clank'); } }
    if (d > 118 && e.sk && e.sk.up && e.quoit === undefined) { const s = e.sk, tx = e.cx, ty = e.floor - 104; s.vy = min(9, s.vy + 0.34); s.y += s.vy; s.x += (tx - s.x) * 0.06; if (s.y > ty) { if (s.vy > 3) { F.shake(8); F.sfx('thud'); puff(e, tx, e.floor - 40); e.clack = 12; } s.hit = true; s.y = ty; s.vy *= -0.34; if (abs(s.vy) < 0.8) s.vy = 0; } }
    if (d === 136) { e.ringT = 1; } if (e.ringT) { e.ringV = min(8, (e.ringV || 0) + 0.3); e.ringY = (e.ringY || 0) + e.ringV; const at = e.floor - 252 + e.sink0 + e.ringY; if (at >= e.floor - 74) { e.ringT = 0; e.quoit = 0; F.shake(5); F.sfx('clang'); F.sfx('rattle'); } }
    if (e.quoit !== undefined) { e.quoit++; if (e.quoit > 26 && e.quoit % 11 === 0 && e.wicks > 0) { e.wicks--; F.sfx('candle'); } }
    if (d > 150 && e.fx.length && d % 2 === 0) { const f = e.fx[F.irnd(0, e.fx.length - 1)]; if (f.k === 'bit' || f.k === 'seg') { f.dead = true; F.debris(f.x, f.y, 1, DUST); } }   // the loose bones crumble to dust
    step(e, F); effects(e, F);
    if (e.quoit > 190) { e.remains = true; e.st = 'remains'; e.noBar = e.harmless = true; e.fx.length = 0; e.wide = 0; place(e, F); }
  },
};

// ------------------------------------------------------------------------------------------------ the body, on its springs
const cageName = (e, side) => (round(e.bow) > 0 ? `b${side}_${round(e.bow)}` : `${side}_${F2(round(e.tw))}_${e.rear ? 1 : (e.t >> 5) & 1}`), F2 = (t) => max(0, min(4, t + 2));
// a jolt goes through all of it: the skull nods, the lamp and the pall swing
function jolt(e, v) { e.nk[3] += v * 0.5; e.lampv += v * 0.16 * (e.tw > 0 ? 1 : -1); e.clack = max(e.clack, abs(v) * 1.4); }
// where its shoulders, its neck and the rest are this tick (read off the picture it will be drawn with)
function frame(e) {
  const b = round(e.bow), nm = b > 0 ? 'bfront_' + b : `front_${F2(round(e.tw))}_0`, P = ptsOf(BODY, nm), X = e.cx + e.bx, Y = e.floor + FOOT + e.sink + e.dip + (e.down || 0);
  const L = P.shL || [-SHX, -149], R = P.shR || [SHX, -149], N = P.neck || [0, -174]; e.arms[0].sh[0] = X + L[0]; e.arms[0].sh[1] = Y + L[1]; e.arms[1].sh[0] = X + R[0]; e.arms[1].sh[1] = Y + R[1]; e.neck = [X + N[0], Y + N[1]];
}
// where its skull is drawn: on its neck, or wherever it has been thrown
const head = (e) => { if (e.sk) return [e.sk.x, e.sk.y]; const k = e.bow / 3; return [e.neck[0] + e.nk[0] * (1 - k), e.neck[1] + e.nk[1] + k * (e.floor - 58 - e.neck[1])]; };
function step(e, F) {
  const p = F.p, tw0 = e.tw;
  e.twv = (e.twv + (e.lean + sin(e.t * 0.021) * 0.35 - e.tw) * 0.035) * 0.84; e.tw = F.clamp(e.tw + e.twv, -2.4, 2.4); e.bx = e.tw * 7;
  e.dipv = (e.dipv - e.dip * 0.06) * 0.82; e.dip = F.clamp(e.dip + e.dipv, -30, 18);
  frame(e);
  // the skull hangs behind what carries it, and comes on past it
  const vx = (e.tw - tw0) * 20; e.nk[2] = (e.nk[2] - vx * 0.22 - e.nk[0] * 0.09) * 0.8; e.nk[3] = (e.nk[3] + (e.nod || 0) * 0.8 - e.nk[1] * 0.12) * 0.78; e.nk[0] = F.clamp(e.nk[0] + e.nk[2], -10, 10); e.nk[1] = F.clamp(e.nk[1] + e.nk[3], -8, 9);
  const h = head(e), lk = F.clamp((p.x - h[0]) / 92, -3, 3); e.lk += F.clamp(lk - e.lk, -0.14, 0.14); if (e.flinch > 0) e.flinch--; if (e.clack > 0) e.clack--;
  const jt = e.clack > 0 ? ((e.clack >> 1) & 1) * 0.5 : e.jawT; e.jaw += F.clamp(jt - e.jaw, -0.2, 0.13);
  e.lampv = (e.lampv - vx * 0.13 - e.lamp * 0.02) * 0.965; e.lamp = F.clamp(e.lamp + e.lampv, -13, 13);
  e.swayv = (e.swayv - vx * 0.05 - e.sway * 0.013) * 0.95; e.sway = F.clamp(e.sway + e.swayv, -4.4, 4.4);
  for (const a of e.arms) { a.grip += F.clamp(a.gt - a.grip, -0.12, 0.12); pose(e, a); strung(e, a); if (e.state !== 'rakeTell' && e.state !== 'rake') a.rake = 0; if (e.state !== 'slamUp' && e.state !== 'deadTell') a.cock = false; if (e.state !== 'slamUp' && e.state !== 'smash') a.out = false; if (!/^bowl/.test(e.state)) a.over = false; }
}

// ------------------------------------------------------------------------------------------------ the bowl
// the wrist along a bend from A to C by way of B, q 0..1
const bend = (a, A, B, C, q) => { const u = 1 - q; for (const i of [0, 1]) a.w[i] = a.t[i] = A[i] * u * u + B[i] * 2 * u * q + C[i] * q * q; };
// the skull in its hand: it hangs from the fingers the way the hand points, its crown in the palm
const carry = (e, a) => { const s = e.sk, h = (a.hdg * PI) / 180; if (s && s.held === a) { s.x = a.w[0] + sin(h) * HEFT; s.y = a.w[1] + cos(h) * HEFT; s.a = -h; } };
// a fist thrown over and down into the heap: the arm goes out to its whole length, swings round its shoulder, and folds again as it lands (t 1..11, then it stays)
function haymaker(e, a, t) {
  const dx = (a.w[0] - a.sh[0]) * a.s, dy = a.w[1] - a.sh[1]; if (t === 1) a.fr = [hypot(dx, dy), atan2(dx, -dy)];
  const X = e.cx + a.s * 156 - a.sh[0], Y = e.floor - 74 - a.sh[1], r1 = hypot(X, Y), g1 = atan2(X * a.s, -Y), q = min(1, t / 11), out = ease(min(1, q / 0.36)), fold = ease(max(0, (q - 0.62) / 0.38)), r = a.fr[0] + (REACH - 6 - a.fr[0]) * out + (r1 - REACH + 6) * fold, g = a.fr[1] + (g1 - a.fr[1]) * (0.12 * out + 0.88 * max(0, (q - 0.16) / 0.84) ** 1.5);
  a.w[0] = a.t[0] = a.sh[0] + sin(g) * r * a.s; a.w[1] = a.t[1] = a.sh[1] - cos(g) * r; a.cock = q < 0.34; a.v[1] = 9; if (q > 0.34) a.sw = min(1, a.sw + 0.5);
}
function bowlTell(e, F) {
  const a = e.arm, d = e.bd, t = e.at, T = 88, o = e.arms.find((q) => q !== a), fl = e.floor, H = [e.neck[0] + e.nk[0], e.neck[1] - 108]; rest(e, o); go(o, 8); a.gt = 0.3;
  if (t === 1) { e.marks = LAND.map((x) => e.cx + d * x); e.from = [a.w[0], a.w[1]]; F.sfx('groan'); }
  a.over = t > 38;
  // the arm sweeps out to its side and up over, and the hand comes down on its own crown
  if (t <= 32) { const q = ease(t / 32); a.face = t > 18 ? 0 : null; if (q < 0.5) bend(a, e.from, [e.cx + d * 470, fl - 210], [e.cx + d * 390, fl - 520], q * 2); else bend(a, [e.cx + d * 390, fl - 520], [e.cx + d * 250, fl - 680], [H[0], H[1] - 40], q * 2 - 1); e.lean = d; }
  else if (t <= 40) { a.face = 0; a.w[0] = a.t[0] = H[0]; a.w[1] = a.t[1] = H[1] - 40 + (HEFT + 19 - 68) * min(1, (t - 32) / 5); e.lean = d; }
  else {
    if (!e.sk) { const h = head(e); e.sk = { x: h[0], y: h[1] - 19, vx: 0, vy: 0, a: 0, held: a, rest: false, t: 0, b: 0 }; e.from = [a.w[0], a.w[1]]; F.sfx('clank'); F.shake(4); bit(e, h[0], h[1], F); bit(e, h[0], h[1], F); e.clack = 14; }
    // lifted off, and held out at arm's length beside its own neck, chattering, for him to see; then drawn back in and up a little
    const q = ease(min(1, (t - 40) / 22)), w = max(0, min(1, (t - T + 12) / 12)); bend(a, e.from, [e.cx + d * 170, fl - 590], [e.cx + d * 262, fl - 404 + (t > T - 26 && t % 4 < 2 ? 1 : 0)], q); a.w[0] = a.t[0] -= d * 40 * w; a.w[1] = a.t[1] -= 30 * w; a.face = 0; e.lean = d * (1.6 * q - 3 * w); e.jawT = 0.4; if (t === T - 26) F.sfx('glint'); if (t === T - 14) F.sfx('roar');
  }
  carry(e, a); if (t >= T) { e.state = 'bowl'; e.at = 0; e.from = [a.w[0], a.w[1]]; F.sfx('swingHeavy'); }
}
function bowl(e, F, atk) {
  const a = e.arm, d = e.bd, s = e.sk, o = e.arms.find((q) => q !== a); rest(e, o); go(o, 8); e.lean = d * 2;
  const hits = (b) => { if (!e.struck && strike(F, e, b, round(atk * DMG.bowl))) e.struck = true; };
  if (s.held) {   // over and down past its side, and let go where it strikes the floor first
    const q = min(1, e.at / 15) ** 1.7, to = [e.cx + d * LAND[0], e.floor - ball(0) - HEFT]; bend(a, e.from, [e.cx + d * 420, e.floor - 640], to, q); a.face = q < 0.8 ? d * 14 : 0; if (q > 0.7) a.hdg = 0; carry(e, a);
    if (q > 0.5) hits([s.x - 36, s.y - 44, 72, 88]);
    if (e.at >= 15) { s.held = null; s.a = 0; s.vx = (d * (LAND[1] - LAND[0])) / BOUNCE; s.vy = (-BG * BOUNCE) / 2; s.b = 1; e.dipv += 4; F.shake(9); F.sfx('slam'); puff(e, s.x, e.floor); F.debris(s.x, e.floor - 3, 7, DUST); a.sp = 0; }
    return;
  }
  a.gt = 0.3; a.face = d * 14; a.t[0] = e.cx + d * 244; a.t[1] = e.floor - CLAW + 4; go(a, 6);
  s.a += (s.vx / 58) * (s.b < 3 ? 1.35 : 1); s.x += s.vx; const g = e.floor - ball(s.a), ox = abs(s.x - e.cx);
  if (s.roll) {   // it rolls back off the wall and comes to rest
    s.y = g; const left = ox - 430; s.vx = -d * max(0, min(2.6, left * 0.07 + 0.3)); if (e.at % 9 === 0 && left > 20) F.sfx('step');
    if (left <= 3) { const turn = PI * 2; s.roll = false; s.vx = 0; s.a0 = ((s.a % turn) + turn + PI) % turn - PI; s.rest = true; s.t = 0; e.state = 'lost'; e.at = 0; e.marks.length = 0; } return;
  }
  s.vy += BG; s.y += s.vy; if (s.b < 3) hits([s.x - 36, s.y - 42, 72, 84]);
  if (s.y >= g && s.vy > 0) {
    s.y = g; F.shake(6); puff(e, s.x, e.floor); F.debris(s.x, e.floor - 3, 5, DUST); s.b++;
    if (s.b === 2) { F.sfx('thud'); s.vy = (-BG * BOUNCE) / 2; }
    else if (s.b === 3) { hits(d < 0 ? [0, e.floor - 84, s.x + 36, 84] : [s.x - 36, e.floor - 84, 900, 84]); F.shake(10); F.sfx('slam'); F.debris(s.x + d * 44, s.y - 10, 10, CHIPS); bit(e, s.x + d * 30, s.y, F); e.clack = 20; s.vx = -d * 3; s.vy = -4.2; e.marks.length = 0; }   // the wall: nobody stands behind the last mark
    else { F.sfx('thud'); s.vy = 0; s.roll = true; }
  }
}
// its head lies by the wall and shouts at its own hands, which feel about the floor for it
function lost(e, F) {
  const s = e.sk, d = e.bd, a = e.arm, o = e.arms.find((q) => q !== a), T = LOST[e.p2 ? 1 : 0], t = e.at; s.t++; s.a = s.a0 * max(0, 1 - s.t / 16) ** 2 + 0.22 * sin(s.t * 0.3) * max(0, 1 - s.t / 46); s.y = e.floor - ball(s.a);
  const beat = t % 44; e.lean = d * (t > T - 60 ? 1.8 : sin(t * 0.07) * 1.6); e.jawT = beat < 22 && (beat >> 2) & 1 ? 0.8 : 0.15;
  // the other hand feels at the stump of its neck; this one pats its way outward, short every time, till it touches bone
  o.gt = 0.3; o.face = null; if (!o.gone) { o.t[0] = e.neck[0] - d * 34; o.t[1] = e.neck[1] - 74 + sin(t * 0.2) * 9; go(o, 8); }
  if (t < T - 58) { const hop = t % 26, step_ = floor(t / 26) % 5, x = e.cx + d * (212 + [0, 70, 130, 60, 150][step_]); a.gt = hop < 12 ? 0.3 : 0.45; a.face = 0; a.t[0] = x; a.t[1] = hop < 13 ? e.floor - 150 : e.floor - CLAW; go(a, hop < 13 ? 10 : 16); if (hop === 18) { F.sfx('step'); F.debris(a.w[0], e.floor - 3, 3, DUST); } }
  else if (t < T - 14) { a.gt = 0.3; a.face = 0; const over = t < T - 34; a.t[0] = s.x - (over ? d * 20 : 0); a.t[1] = s.y - (over ? 150 : HEFT); go(a, over ? 14 : 9); if (t === T - 30) F.sfx('glint'); }
  else if (t < T) { if (t === T - 14) F.sfx('clank'); a.t[0] = s.x; a.t[1] = s.y - HEFT; go(a, 9); e.jawT = 1; }
  else {   // found: up and back onto its neck, and the jaw shut with a clack
    if (s.rest) { s.rest = false; s.held = a; e.from = [a.w[0], a.w[1]]; F.sfx('groan'); e.replyAt = max(e.replyAt || 0, e.t + AFTER); }
    const k = min(1, (t - T) / 40), q = ease(k), H = [e.neck[0] + e.nk[0], e.neck[1] - 19 - HEFT], M = [e.cx + d * 400, e.floor - 540]; if (q < 0.5) bend(a, e.from, [e.cx + d * 480, e.floor - 330], M, q * 2); else bend(a, M, [e.cx + d * 220, e.floor - 660], H, q * 2 - 1); a.face = 0; carry(e, a); e.lean = d * 1.6 * (1 - q);
    if (k >= 1) { e.sk = null; e.fire = 2; F.sfx('clank'); F.sfx('thud'); F.shake(5); e.clack = 14; e.dipv += 3; jolt(e, 6); back(e); }
  }
}

// ------------------------------------------------------------------------------------------------ the break
// a blow of his own blade on a hand on the stone: chips fly; the third before it lifts breaks the arm into its bones
function crack(e, a, F, n = 1) {
  const held = e.state === 'held', need = held ? CAGED[e.p2 ? 1 : 0] : CRACKS; a.cr = min(need, a.cr + n); F.sfx('clank'); F.shake(2 + a.cr); F.debris(a.w[0], e.ssy - 30, 3 + a.cr, CHIPS); bit(e, a.w[0] + F.rnd(-16, 16), e.ssy - 40, F); e.flinch = 5;
  if (a.cr < need) return;
  a.gone = true; a.cr = 0; a.knitT = KNIT; e.hand = null; e.cage = false; e.breaks++; shatter(e, a, F, true); F.shake(12); F.freeze(8); F.sfx('smash'); F.sfx('groan');
  e.side = a.s; e.at = 0; e.twv += a.s * 0.5;
  if ((!e.p2 && !held) || e.arms.every((q) => q.gone)) { e.state = 'fall'; e.falls++; }   // its weight was on that arm: it falls into its heap
  else e.state = 'reel';   // risen (or if it was only a cage), it leans on the other
}
// the end of a hand's breath on the stone: it lifts; risen, the other comes down after it
function lift(e, F) {
  e.hand = null; e.replyAt = max(e.replyAt || 0, e.t + AFTER);
  const o = e.arms.find((q) => q !== e.arm && !q.gone), was = e.cage; e.cage = false; void F;
  if (e.p2 && !e.second && o && !was && !e.struck) { e.second = true; e.arm = o; e.state = 'slamUp'; e.at = 0; e.struck = false; } else back(e);
}
// a broken arm's bones fly back up into it, a length at a time
function knit(e, a, F) { a.knit = 40; a.built = 0; const h = hang(e, a); a.w[0] = a.t[0] = h[0] + a.s * 20; a.w[1] = a.t[1] = min(e.floor - CLAW, h[1] + 150); a.gt = 0.3; F.sfx('rise'); for (const f of e.fx) if (f.arm === a) { f.home = a; f.keep = false; f.t = 0; } }

// ------------------------------------------------------------------------------------------------ the arms
// where a hand rests between blows: on the stone at its side, its weight on the fingers
function rest(e, a) { a.gt = 0.3; a.face = a.s * 14; a.t[0] = e.cx + a.s * 212 + e.tw * 2; a.t[1] = e.floor - CLAW + 4; }
// move the wrist toward its target: it gathers way, and slows as it comes there; v the most it does in a tick
function go(a, v) { const dx = a.t[0] - a.w[0], dy = a.t[1] - a.w[1], d = hypot(dx, dy); a.sp = min(v, a.sp + v * 0.2, d * 0.3 + 1); if (d <= a.sp) { a.w[0] = a.t[0]; a.w[1] = a.t[1]; if (d < 0.5) a.sp = 0; } else { a.w[0] += (dx / d) * a.sp; a.w[1] += (dy / d) * a.sp; } }
// the wrist kept within reach, the elbow set by it
function pose(e, a) {
  let dx = a.w[0] - a.sh[0], dy = a.w[1] - a.sh[1], d = hypot(dx, dy);
  if (d > REACH) { dx *= REACH / d; dy *= REACH / d; d = REACH; a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy; } else if (d < 60) { const b = d ? atan2(dy, dx) : PI / 2; dx = 60 * cos(b); dy = 60 * sin(b); d = 60; a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy; }
  // the elbow stands off the line from shoulder to wrist: out and up, or, for what is over its own head, out the other way; between the two it swings round toward the eye (sw 1 .. -1)
  // (a fist cocked over him keeps its elbow out and under it, and one that holds its own head out keeps it over the top; a raking hand's elbow trails: on the near side while it is inside its shoulder)
  const hi = a.sh[1] - a.w[1], up = hi > (a.sw < 0 ? 8 : 34) && (a.w[0] - a.sh[0]) * a.s < hi * (a.sw < 0 ? 0.62 : 0.4) - 6, to = a.cock ? -1 : a.over ? 1 : a.rake ? max(-0.5, min(1, ((a.w[0] - a.sh[0]) * a.s - 24) / 60)) : up ? -1 : 1, v = a.over ? 0.26 : a.cock || a.rake ? 0.12 : 0.17; a.sw += max(-v, min(v, to - a.sw));
  const k = acos(max(-1, min(1, (HUM * HUM + d * d - FORE * FORE) / (2 * HUM * d)))), near = max(0, min(1, (190 - d) / 90)), l = HUM * (cos(k) + (cos(k * a.sw) - cos(k)) * near), h = HUM * (sin(k) * a.sw + (sin(k * a.sw) - sin(k) * a.sw) * near) * a.s; a.el[0] = a.sh[0] + (dx / d) * l + (dy / d) * h; a.el[1] = a.sh[1] + (dy / d) * l - (dx / d) * h;
  // the slam's elbow stays out at its side from the cock to the stone: as near to where it is wanted as its two bones allow, and never in a hurry (`eo`: from the shoulder)
  if (a.out || a.eo) {
    const f = atan2(dy, dx * a.s), w = (-10 + 40 * max(0, min(1, (hi + 150) / 190))) * (PI / 180), g = max(f - k, min(f + k, w)), T = a.out ? [HUM * cos(g) * a.s, HUM * sin(g)] : [a.el[0] - a.sh[0], a.el[1] - a.sh[1]], E = a.eo || (a.eo = [a.el[0] - a.sh[0], a.el[1] - a.sh[1]]);
    const m = hypot(T[0] - E[0], T[1] - E[1]), q = min(1, 16 / (m || 1)); E[0] += (T[0] - E[0]) * q; E[1] += (T[1] - E[1]) * q;
    for (let n = 0; n < 4; n++) { const u = hypot(E[0], E[1]); if (u > HUM) { E[0] *= HUM / u; E[1] *= HUM / u; } const v = hypot(E[0] - dx, E[1] - dy); if (v > FORE) { E[0] = dx + ((E[0] - dx) * FORE) / v; E[1] = dy + ((E[1] - dy) * FORE) / v; } }
    a.el[0] = a.sh[0] + E[0]; a.el[1] = a.sh[1] + E[1]; if (!a.out && m < 16) a.eo = null;
  }
  if (a.gone && !a.knit) { const h = hang(e, a); a.el[0] = h[0]; a.el[1] = h[1]; }
  // (held close, the elbow goes round at its full length; held out, it turns toward the eye)
  // the hand turns after the forearm, unless it is set on something
  let t = a.face === null || a.face === undefined ? (atan2(a.w[0] - a.el[0], a.w[1] - a.el[1]) * 180) / PI : a.face; let g = ((t - a.hdg + 540) % 360) - 180; a.hdg += a.v[1] > 3 ? max(-34, min(34, g * 0.5)) : max(-16, min(16, g * 0.3)); a.hdg = ((a.hdg + 540) % 360) - 180;
}
// its rib cage gives way from the foot in three goes: ribs, then a collarbone and a shoulder blade with more of them, then the rest and the breastbone. Each is seen to fall
function cagefall(e, n) {
  const Y = e.floor + FOOT + e.sink + (e.down || 0), add = (w, x, y, vx, vy, h) => e.fx.push({ k: 'slab', w, x: e.cx + x, y: Y + y, vx, vy, h, t: 0 });
  for (const [x, y, i] of [[[-62, -26, 0], [64, -22, 1]], [[70, -66, 1], [-66, -58, 0]], [[-74, -104, 0], [72, -112, 1], [-58, -130, 0], [54, -86, 1]]][n]) add(2, x, y, sign(x) * (0.7 + (i + 1) * 0.35 + n * 0.25), -1.2 - n * 0.4, i ? 13 : 3);
  if (n) { const s = n === 1 ? 1 : -1; add(0, -s * 60, -146, -s * 1.1, -1.6, 0); add(1, s * 60, -112, s * 1.6, -0.6, 3); } if (n === 2) add(3, 4, -96, 0.5, -1, 4);
}
// a broken arm: what is left of it hangs from the shoulder and swings, its end on the floor if the floor is that near
function hang(e, a) { a.pv = ((a.pv || 0) - (a.pa || 0) * 0.02 - (e.twv || 0) * 0.02) * 0.97; a.pa = (a.pa ?? 0.5) + a.pv; const dy = min(HUM * cos(a.pa * 0.6), e.floor - 14 - a.sh[1]); return [a.sh[0] + a.s * sqrt(max(0, HUM * HUM - dy * dy)), a.sh[1] + dy]; }
// the farthest a hand can go along a line at height y, from that arm's shoulder
function reachX(e, a, x, y) { const shx = e.cx + a.s * SHX, shy = e.floor + e.sink0 + SHY, dy = y - shy, m = sqrt(max(0, (REACH - 14) ** 2 - dy * dy)); return max(shx - m, min(shx + m, x)); }
// a string of skulls hung from its shoulder to its elbow: weights on a cord, that swing when it moves and hang plumb when it does not
const BEADS = 13, CORD = 18.4;
function strung(e, a) {
  if (a.gone || a.off) { if (a.str) { a.str = null; a.n = 0; } return; }
  const x0 = a.sh[0] + a.s * 16, y0 = a.sh[1] + 16, x1 = a.el[0], y1 = a.el[1] + 10; if (!a.str) a.str = Array.from({ length: BEADS }, (_, i) => { const t = i / (BEADS - 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + sin(t * PI) * 40; return [x, y, x, y]; }); a.n = min(BEADS, a.n + 0.5);
  const S = a.str; for (const q of S) { const vx = (q[0] - q[2]) * 0.965, vy = (q[1] - q[3]) * 0.965; q[2] = q[0]; q[3] = q[1]; q[0] += max(-14, min(14, vx)); q[1] += max(-14, min(14, vy)) + 0.42; }
  for (let k = 0; k < 6; k++) { S[0][0] = x0; S[0][1] = y0; S[BEADS - 1][0] = x1; S[BEADS - 1][1] = y1; for (let i = 1; i < BEADS; i++) { const p = S[i - 1], q = S[i], dx = q[0] - p[0], dy = q[1] - p[1], d = hypot(dx, dy) || 1, m = ((d - CORD) / d) * 0.5; if (d <= CORD) continue; p[0] += dx * m; p[1] += dy * m; q[0] -= dx * m; q[1] -= dy * m; } }
  for (const q of S) if (q[1] > e.floor - 8) q[1] = e.floor - 8;
}
// an arm comes apart into its bones (`own`: one broken in the fight: what falls of it waits on the floor to fly back)
function shatter(e, a, F, own) {
  const L = (A, B, j) => [A[0] + ((B[0] - A[0]) * (j + 0.5)) / 3, A[1] + ((B[1] - A[1]) * (j + 0.5)) / 3], ang = (A, B) => (atan2(B[0] - A[0], B[1] - A[1]) * 180) / PI;
  const seg = (nm, q, g, v) => e.fx.push({ k: 'seg', nm, x: q[0], y: q[1], vx: F.rnd(-2.6, 2.6) + v, vy: F.rnd(-5, -2), g, vg: F.rnd(-9, 9), t: 0, arm: own ? a : null, keep: !!own });
  for (const j of [0, 1, 2]) seg('fore' + j, L(a.el, a.w, j), ang(a.el, a.w), a.s); if (!own) for (const j of [1, 2]) seg('up' + j, L(a.sh, a.el, j), ang(a.sh, a.el), a.s); seg(a.s < 0 ? 'clawL' : 'clawR', [a.w[0], a.w[1] + 20], a.hdg, a.s * 1.5);
  for (let i = 0; i < 5; i++) bit(e, a.w[0] + F.rnd(-24, 24), a.w[1] + F.rnd(0, 50), F, own ? a : null); if (a.str) for (let i = 2; i < BEADS; i += 3) bit(e, a.str[i][0], a.str[i][1], F, null, 6 + (i & 1));
}
function bit(e, x, y, F, arm, h) { e.fx.push({ k: 'bit', x, y, vx: F.rnd(-2.4, 2.4), vy: F.rnd(-4, -0.5), h: h ?? F.irnd(0, 7), t: 0, arm: arm || null, keep: !!arm }); }
function spill(e, F, x, y, n) { for (let i = 0; i < n; i++) bit(e, x + F.rnd(-30, 30), y, F); }
const puff = (e, x, y) => e.fx.push({ k: 'dust', x, y, t: 0 });

// ------------------------------------------------------------------------------------------------ aims
function surface(F, x, y) { const f = F.floorAt(x, y - 8, y + 8); return f === null ? F.floorAt(x, y, 4000) ?? y : f; }
// The fingertips lead the hand, and come down 190 px from him: time to see it go and leave the boards. It rakes in toward the heap from outside him if its reach
// allows, else out toward the wall from the heap's side of him (and now and then that way by choice)
function aimRake(e, F) {
  const p = F.p, a = sideArm(e, p.x), ry = e.gy, out = a.s, G = 190 + RAKE, y = ry - FLAT;
  const gap = (d) => abs(reachX(e, a, p.x - d * G, y) + d * RAKE - p.x);   // d: the way it rakes
  let d = -out; if (gap(d) < 180 || (gap(out) >= 180 && F.rnd() < 0.35)) d = out;
  e.arm = a; a.dir = d; e.ry = ry; e.rx0 = reachX(e, a, p.x - d * G, y); e.rx1 = reachX(e, a, p.x + d * 190, y);
  if (abs(e.rx1 - e.rx0) < 120) e.rx1 = reachX(e, a, e.rx0 + d * 240, y);
  e.state = 'rakeTell';
}
// the earth cracks under him and a stride to either side
function aimDead(e, F) {
  const p = F.p, W = F.G.rw; e.graves.length = 0;
  for (const o of [-72, 0, 72]) { const x = p.x + o; if (x > 14 && x < W - 14) e.graves.push({ x, t: -T2(e, DEAD) }); }   // (at the walls too: no rest out of its reach)
  if (!e.graves.some((g) => abs(g.x - p.x) < 1)) e.graves.push({ x: max(14, min(W - 14, p.x)), t: -T2(e, DEAD) });
  e.state = 'deadTell';
}
function back(e) { e.state = 'back'; e.at = 0; e.cage = false; }
const mouth = (e) => { const h = head(e); return [h[0] + e.lk * 9, h[1] + 34]; };
function effects(e, F) {
  let dead = false;
  for (const f of e.fx) {
    f.t++;
    if (f.k === 'dust') { if (f.t >= 28) f.dead = dead = true; continue; }
    if (f.home) { const a = f.home, h = f.k === 'seg' ? [a.el[0] + (a.w[0] - a.el[0]) * 0.5, a.el[1] + (a.w[1] - a.el[1]) * 0.5] : a.el, dx = h[0] - f.x, dy = h[1] - f.y, d = hypot(dx, dy), v = min(d, 5 + f.t * 0.7); if (d < 10) f.dead = dead = true; else { f.x += (dx / d) * v; f.y += (dy / d) * v; f.g = (f.g || 0) + 7; if (f.t % 4 === 0) f.h++; } continue; }   // flying back up into its arm
    const q = f.k === 'seg' && ART.atlases[ARMS] ? frameOf(ARMS, segName(f)) : f.k === 'slab' ? frameOf(BODY, `slab${f.w}_${f.h}`) : null, lie = f.k === 'bit' ? 4 : q ? q.h - q.oy - 2 : 15;   // (it rests on its own lowest edge)
    f.vy = min(8, f.vy + 0.34); f.x += f.vx; f.y += f.vy; if (f.k === 'seg') f.g += f.vg; else if (f.k === 'slab') { const N = f.w > 1 ? 16 : 8; if (f.t % 5 === 0 && !f.hit) f.h = (f.h + (f.vx < 0 ? N - 1 : 1)) % N; else if (f.hit && f.h && f.t % 2 === 0) f.h = (f.h + (f.h > N / 2 ? 1 : N - 1)) % N; } else if (f.t % 6 === 0 && f.h < 6) f.h = (f.h + 1) % 6;
    if (f.y >= e.floor - lie) { if (f.vy > 2.4 && f.k === 'seg') F.sfx('clank'); f.y = e.floor - lie; f.vy *= -0.32; f.vx *= 0.6; if (f.k === 'seg') { const flat = f.nm[0] === 'c' ? (sign(((f.g + 540) % 360) - 180) || 1) * 90 : round((f.g - 90) / 180) * 180 + 90; f.g += (flat - f.g) * 0.5; f.vg *= 0.3; if (abs(f.vy) < 1) f.g = flat; } if (abs(f.vy) < 0.8) { f.vy = 0; f.vx = 0; f.vg = 0; } if (f.k === 'slab') f.hit = 1; }
    if (f.t > (f.k === 'seg' ? 230 + (f.nm.charCodeAt(0) % 5) * 9 : f.life || 260) && !f.keep) {
      f.dead = dead = true; if (f.k !== 'seg') continue;   // a piece of an arm that is not called back goes to loose bones where it lies, and a puff of its dust
      e.fx.push({ k: 'dust', x: f.x, y: e.floor, t: 0 }); for (let i = -2; i < 3; i++) { bit(e, f.x + i * 15, e.floor - 14, F); const q = e.fx.at(-1); q.vx = i * 0.5; q.vy = -1.4 - (i & 1); q.life = 70 + 12 * (i + 2); } F.sfx('rattle');
    }
  }
  if (dead || e.dying) e.fx = e.fx.filter((f) => !f.dead);
  for (const g of e.graves) if (g.t < 0) g.t++;
}
// what he can strike: the skull, or a hand on the stone if he is nearer to that; touching a hand that lies there does no harm
function place(e, F) {
  const p = F.p, b = e.box; if (e.remains) { e.x = e.cx; e.y = e.floor; b[0] = e.cx - 40; b[1] = e.floor - 60; b[2] = 80; b[3] = 60; return; }
  const q = head(e), nx = q[0], ny = q[1] + (e.sk ? 0 : -30), h = e.hand, far = !h || dist(p.x, p.y - 27, nx, ny) < dist(p.x, p.y - 27, h.w[0], h.w[1] + 40);
  if (e.sk && !e.sk.rest) { b[0] = nx - 44; b[1] = ny - 48; b[2] = 88; b[3] = 96; e.harmless = true; }
  else if (far) { b[0] = nx - 46; b[1] = ny - 52; b[2] = 92; b[3] = bare(e) ? max(96, e.floor - 2 - b[1]) : 104; e.harmless = bare(e); } else { const low = e.cage ? OPEN : FIST; b[0] = h.w[0] - (e.cage ? 48 : 36); b[1] = h.w[1] - 4; b[2] = e.cage ? 96 : 72; b[3] = low; e.harmless = true; }
  e.x = b[0] + b[2] / 2; e.y = b[1] + b[3]; e.face = p.x < e.x ? -1 : 1;
}

// ------------------------------------------------------------------------------------------------ how it is drawn
const put = (ctx, e, F, atlas, name, x, y, tint = null) => { const a = e.atlas; e.atlas = atlas; F.drawFrame(ctx, e, name, round(x), round(y), false, tint === 1 ? undefined : tint); e.atlas = a; };
// the eyes of the small skulls on it, once it has risen: cold sparks, no two in step
function lit(ctx, e, P, X, Y, c, n) { if (!P || (!c && !(e.p2 && e.lit > 0)) || e.fire < 0) return; const m = n ?? P.length * (e.lit || 0); for (let i = 0; i < m && i < P.length; i++) { const f = (e.t + i * 23) & 63; if (!c && f < 3) continue; ctx.fillStyle = c || (f < 34 ? WISP[3] : WISP[4]); ctx.fillRect(round(X + P[i][0]) - 1, round(Y + P[i][1]) - 1, 2, 2); } }
// the candles of its collar: their flames lie back when it moves; they go out from the ends (hx, hy: its head: no flame shows through its jaw with its candle hidden behind it)
function wicks(ctx, e, F, X, Y, nf, nb, hx, hy) { const B = ptsOf(BODY, nb).flame || [], C = ptsOf(BODY, nf).flame || [], n = B.length + C.length; [...B, ...C].forEach((q, i) => { if (((i * 5) % n) >= e.wicks || (!e.sk && abs(X + q[0] - hx) < 42 && Y + q[1] > hy - 60 && Y + q[1] < hy + 54)) return; put(ctx, e, F, ARMS, 'wick_' + ((((e.t >> 2) + i * 3) & 3)), X + q[0] - F.clamp(e.twv * 8, -2, 2), Y + q[1], null); }); }
function skull(ctx, e, F, cx, cy, bare_) {
  const s = e.sk, h = head(e), hx = h[0] - cx, hy = h[1] - cy, i = max(0, min(6, round(e.lk) + 3)), j = max(0, min(3, round(e.jaw * 3))); let nm, ang = s && !s.up ? s.a : 0;
  const r = ((round((ang / (PI * 2)) * 16) % 16) + 16) % 16;
  if (s && !s.up && (r !== 0 || (!s.rest && !s.held))) nm = 'roll_' + r;
  else if (s && s.up && s.hit) nm = 'lie_1'; else if (e.bow > 1.5) nm = 'lie_' + (e.lk < -0.8 ? 0 : e.lk > 0.8 ? 2 : 1); else if (e.flinch > 0 && !e.dying) nm = 'flinch_' + (e.lk < -0.8 ? 0 : e.lk > 0.8 ? 2 : 1); else if (e.fire > 1 && e.jaw > 0.5) nm = `roar_${i}_${e.jaw > 0.85 && (e.t >> 2) & 1 ? 1 : 0}`; else nm = `skull_${i}_${j}`;
  const roll = nm[0] === 'r' && nm[2] === 'l', y = s && !s.up && !roll ? hy + 19 : hy; if (e.ringY !== undefined && !bare_) ring(ctx, e, F, cx, cy, 0); put(ctx, e, F, BODY, nm, hx, y, 1);  const P = ptsOf(BODY, nm); if (e.ringY !== undefined && !bare_) ring(ctx, e, F, cx, cy, 1);
  // the fire in its eyes: it looks at him
  if (e.fire >= 0) for (const [q, S] of [[P.eyeR, 'R'], [P.eyeL, 'L']]) if (q) { const ox = F.clamp((F.p.x - h[0]) / 70, -3, 3), oy = F.clamp((F.p.y - 30 - h[1]) / 120, -1, 2), n = e.fire > 1 ? 2 : e.fire; put(ctx, e, F, ARMS, `eye${n}${n === 2 ? S : 'R'}_${((e.t >> 2) + (S === 'L' ? 2 : 0)) & 3}`, hx + q[0] + (roll ? 0 : ox), y + q[1] + (roll ? 0 : oy), null); }
}
// the ring once it has nothing to stand on: falling, then lying round the skull; its candles going out one by one, each with its thread of smoke
// the pall once it has slipped off the ring: it folds up on itself, its foot spreading over the bones, lands full of air, and settles
function shroud(ctx, e, F, cx, cy, behind) { const t = e.shroud || 0; if (e.remains ? !behind : t && behind === t < 27) put(ctx, e, F, BODY, 'shroud_' + (e.remains || t > 38 ? 4 : t > 26 ? 3 : t > 20 ? 2 : t > 12 ? 1 : 0), e.cx - 6 - cx, e.floor - 46 - cy); }
function ring(ctx, e, F, cx, cy, l) { const X = e.cx - cx, Y = e.floor - 252 + e.sink0 + (e.ringY || 0) - cy; put(ctx, e, F, BODY, 'ring_' + l, X, Y); flames(ctx, e, F, X, Y, l); }
function flames(ctx, e, F, X, Y, l) { (ptsOf(BODY, 'ring_' + l).flame || []).forEach((q, i) => { const n = l * 6 + i, on = ((n * 5) % 12) < e.wicks; if (on) put(ctx, e, F, ARMS, 'wick_' + (((e.t >> 2) + n) & 3), X + q[0], Y + q[1], null); else if (e.quoit > 0 && ((n * 5) % 12) === e.wicks) { const t = e.quoit % 11; ctx.fillStyle = SMOKE[t > 5 ? 1 : 0]; ctx.fillRect(round(X + q[0]) - 1, round(Y + q[1] - 4 - t * 2), 2, 3); ctx.fillRect(round(X + q[0]), round(Y + q[1] - 8 - t * 2), 2, 2); } }); }
function quoit(ctx, e, F, cx, cy) { const own = !e.sk || e.sk.up, X = e.cx - cx, Y = e.floor - 74 - cy, k = e.quoit || 0, r = e.remains ? 0 : k < 14 ? round(3 * cos(k * 0.9) * (1 - k / 14)) : 0; put(ctx, e, F, BODY, 'ring_0', X, Y - r); flames(ctx, e, F, X, Y - r, 0); if (own) put(ctx, e, F, BODY, 'lie_1', X, e.floor - 104 - cy); else skull(ctx, e, F, cx, cy, 1); put(ctx, e, F, BODY, 'ring_1', X, Y - r); flames(ctx, e, F, X, Y - r, 1); }
// which picture of a hand: how far it is shut, and the painted way nearest to the way it is held
let WAYS = null; const ways = () => { if (!WAYS) { WAYS = {}; for (const n of Object.keys(ART.atlases[ARMS].frames)) { const m = /^(claw|half|fist|open)([LR])_(\d+)$/.exec(n); if (m) (WAYS[m[1] + m[2]] || (WAYS[m[1] + m[2]] = [])).push(+m[3]); } } return WAYS; };
function handName(a, g = a.hdg) { const S = a.s < 0 ? 'L' : 'R'; if (a.rake) return `rake${S}_${a.dir > 0 ? 1 : 0}_${a.rake - 1}`; const n = (a.grip < 0.17 ? 'open' : a.grip < 0.42 ? 'claw' : a.grip < 0.8 ? 'half' : 'fist') + S, w = (((g / 15) % 24) + 24) % 24; let b = 0, bd = 99; for (const k of ways()[n]) { const q = abs(((k - w + 36) % 24) - 12); if (q < bd) { bd = q; b = k; } } return n + '_' + b; }
const limb = (ctx, e, F, A, B, nm, list, cx, cy) => { const k = idx(B[0] - A[0], B[1] - A[1], 48); for (const j of list) { const t = (j + 0.5) / 3, n = `${nm}${j}_${k}`; put(ctx, e, F, ARMS, frameOf(ARMS, n) ? n : `${nm}${j}_${k < 24 ? 19 : 29}`, A[0] + (B[0] - A[0]) * t - cx, A[1] + (B[1] - A[1]) * t - cy); } };
// the cord the skulls hang on, a pixel at a time: dark, with the light on it every third
function cord(ctx, S, n, cx, cy) { let k = 0; for (let i = 1; i < n - 1; i++) { const x0 = S[i - 1][0] - cx, y0 = S[i - 1][1] - cy, x1 = S[i][0] - cx, y1 = S[i][1] - cy, m = max(1, Math.ceil(max(abs(x1 - x0), abs(y1 - y0)))); for (let j = 0; j < m; j++, k++) { const x = round(x0 + ((x1 - x0) * j) / m), y = round(y0 + ((y1 - y0) * j) / m); ctx.fillStyle = '#140d1f'; ctx.fillRect(x, y - 1, 1, 3); ctx.fillStyle = k % 6 < 3 ? '#9c8c74' : '#726458'; ctx.fillRect(x, y, 1, 1); } } }
function arm(ctx, e, a, cx, cy, F) {
  if (a.off) return; const S = a.s < 0 ? 'L' : 'R', at = (n, q) => { put(ctx, e, F, ARMS, n, q[0] - cx, q[1] - cy); lit(ctx, e, ptsOf(ARMS, n).eyes, q[0] - cx, q[1] - cy); };
  if (a.str) { const n = floor(a.n); cord(ctx, a.str, n, cx, cy); for (let i = 1; i < n - 1; i += 2) { const p = a.str[i - 1], q = a.str[i + 1]; put(ctx, e, F, ARMS, 'link_' + (idx(q[0] - p[0], q[1] - p[1], 16) % 8), a.str[i][0] - cx, a.str[i][1] - cy); } for (let i = 2; i < n - 1; i += 2) { const v = a.str[i][0] - a.str[i][2]; put(ctx, e, F, ARMS, 'bead_' + max(0, min(4, 2 + round(v * 1.2))), a.str[i][0] - cx, a.str[i][1] - cy); } }
  limb(ctx, e, F, a.sh, a.el, 'up', [1, 2, 0], cx, cy); at('shoulder' + S, a.sh);
  const n = a.gone ? (a.knit ? a.built : 0) : 6; if (n > 0) limb(ctx, e, F, a.el, a.w, 'fore', [0, 1, 2].slice(0, n), cx, cy); at('elbow' + S, a.el); if (n < 5) return;
  // the hand; while it lies on the stone and can be broken its knuckles' eyes burn gold, and every blow puts some out; it shivers
  const open = e.hand === a && /^(down|held)$/.test(e.state), sh = open && a.cr && (e.t & 2) ? a.cr : 0, nm = handName(a), hx = a.w[0] - cx + sh, hy = a.w[1] - cy; put(ctx, e, F, ARMS, nm, hx, hy); const E = ptsOf(ARMS, nm).eyes; if (open && E) lit(ctx, e, E, hx, hy, (e.t >> 2) & 1 ? GOLD : '#fff2b0', E.length * (1 - a.cr / CRACKS)); else lit(ctx, e, E, hx, hy);
  if (e.state === 'smash' && e.arm === a && a.v[1] > 7) put(ctx, e, F, ARMS, 'fall_' + min(1, floor(a.v[1] / 14)), hx, hy + 6, null); else if (e.state === 'down' && e.arm === a && e.at < 5) put(ctx, e, F, ARMS, 'fall_2', hx, hy, null);
  if (e.state === 'rake' && e.arm === a && e.at > 2) put(ctx, e, F, ARMS, `drag_${a.dir > 0 ? 1 : 0}_${(e.at >> 2) & 1}`, hx - a.dir * 40, e.ry - cy, null);
}
const segName = (f) => { if (f.nm[0] === 'c') return handName({ s: f.nm === 'clawL' ? -1 : 1, grip: 0.3, rake: 0 }, f.g); let k = ((round(f.g / 7.5) % 48) + 48) % 48; if (!frameOf(ARMS, `${f.nm}_${k}`)) k = (k + 24) % 48; return `${f.nm}_${k}`; };
function loose(ctx, e, f, cx, cy, F) {
  const x = f.x - cx, y = f.y - cy; if (f.k === 'slab') { put(ctx, e, F, BODY, `slab${f.w}_${f.h}`, x, y, null); return; } if (f.k === 'dust') { put(ctx, e, F, ARMS, 'dust_' + min(6, f.t >> 2), x, y + 1, null); return; } if (f.k === 'bit') { put(ctx, e, F, ARMS, 'bit_' + (f.h & 7), x, y, null); return; }
  put(ctx, e, F, ARMS, segName(f), x, y, null);
}
// what is told on the stone: at his feet, because on a phone the rest of it is over the view
function ground(ctx, e, F, cx, cy) {
  const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(round(x), round(y), w, h); };
  // a place on the stone that is about to be struck: a shadow w to either side, and corners standing up at its ends
  const place_ = (X, y, w, c, set) => { for (let q = -w; q < w; q += 2) { const k = abs(q) / w; R(X + q, y - (k < 0.55 ? 3 : k < 0.85 ? 2 : 1), 2, k < 0.55 ? 5 : k < 0.85 ? 4 : 2, SHADE); } for (const d of [-1, 1]) { const x = X + d * w; R(x - 3, y - 11, 5, 13, SHADE); R(x - 2, y - 10, 3, 11, c); R(d < 0 ? x : x - 8, y - 1, 8, 3, SHADE); R(d < 0 ? x : x - 7, y, 7, 1, c); if (set) R(d < 0 ? x : x - 5, y - 10, 5, 2, c); } };
  // the dead: the earth cracked where they will come
  for (const g of e.graves) { const k = g.t < -14 ? 0 : g.t < 0 ? 1 : g.t < 5 ? 2 : g.t < 40 ? 3 + ((g.t >> 3) & 1) : 5, X = g.x - cx, Y = e.floor - cy; put(ctx, e, F, ARMS, `dead_${round(g.x) & 1}_${k}`, X, Y + 1, null); if (g.t < 0) place_(X, Y - 1, 20, g.t & 4 ? WISP[4] : WISP[3], g.t > -20); }
  if (e.state === 'slamUp' || e.state === 'smash') { const up = e.state === 'slamUp', set = !up || e.at > e.fol, y = round(e.ssy - cy) - 1, X = round(e.sx - cx), c = !up || (set && (e.at - e.fol) % 6 < 3) ? RED : GOLD;
    // the cage: five holes where its fingers will stand; the fist: its shadow, closing in on him till it stops
    if (e.cage) [-46, -22, 2, 26, 48].forEach((q, i) => { const x = X + q * (e.arm.s < 0 ? 1 : -1), h = set ? 10 : 7; R(x - 6, y - 1, 12, 3, SHADE); R(x - 4, y - 2, 8, 5, SHADE); R(x - 2, y - h - 1, 4, h + 1, SHADE); R(x - 1, y - h, 2, h, set || (e.at + i * 3) & 4 ? c : WISP[3]); if (set) { R(x - 4, y - 4, 8, 3, SHADE); R(x - 3, y - 3, 6, 1, c); } });
    else place_(X, y, set ? 38 : 38 + round(24 * (1 - e.at / max(1, e.fol))), c, set); }
  // the rake: arrow heads that run along the stone the way the hand will go, from where it comes down to as far as it reaches
  if (e.state === 'rakeTell' && e.at > 4) { const a = e.arm, d = a.dir, T = T2(e, 40), L = abs(e.rx1 - e.rx0) + RAKE, y = e.ry - cy, late = e.at > T - 12, c = late && e.at % 6 < 3 ? RED : GOLD; for (let q = (e.at * 2) % 28; q < L; q += 28) { const x = e.rx0 + d * q - cx; for (let j = 0; j < 4; j++) { R(x + d * j * 2, y - 9 + j, 2, 2, c); R(x + d * j * 2, y - 3 - j, 2, 2, c); } } for (let q = 0; q < L; q += 4) R(e.rx0 + d * q - cx - (d < 0 ? 3 : 0), y - 1, 3, 1, SHADE); }
  // the cage: the way out under its thumb, and the stone flushing red as it is about to shut
  if (e.state === 'held') { const X = e.arm.w[0] - cx, y = e.ssy - cy, d = -e.arm.s, T = HELD[e.p2 ? 1 : 0], k = (e.at >> 2) & 1; for (const i of [0, 1]) { const x = X + d * (34 + i * 9 + (k ? 2 : 0)); for (let j = 0; j < 4; j++) { R(x + d * j - 1, y - 12 + j * 1.5, 2, 2, GOLD); R(x + d * j - 1, y - 2 - j * 1.5, 2, 2, GOLD); } } if (e.at > T - 26 && e.at % 6 < 3) R(X - 44, y - 1, 88, 2, RED); }
  // the bowl: where its skull will land, the nearest first; the shadow under it
  if (e.marks.length && e.state !== 'lost') { const on = e.at % 8 < 4, live = e.state === 'bowl' && e.sk ? e.sk.b || 0 : 0; e.marks.forEach((m, i) => { if (i < live || (e.state === 'bowlTell' && e.at < 6 + i * 7)) return; place_(m - cx, e.floor - cy - 1, 36, on ? RED : GOLD, true); }); }
  if (e.sk && !e.sk.rest && !e.sk.held && !e.sk.up) { const h = e.floor - e.sk.y, w = max(14, 46 - h * 0.12); for (let q = -w; q < w; q += 2) R(e.sk.x - cx + q, e.floor - cy - 1, 2, 2, SHADE); }
  // the sockets flaring before the breath throw their cold light down on the stone where he stands
  if (e.state === 'breathTell' && e.at > 4) { const k = min(1, e.at / T2(e, 36)), w = round(16 + 34 * k), x0 = round(F.p.x - cx), y = round(e.gy - cy); for (let i = -w; i < w; i += 2) { if (((i >> 1) + (e.at >> 2)) % 4 === 0) continue; const m = abs(i) < w * 0.5; R(x0 + i, y - (m ? 5 : 3), 2, m ? 7 : 4, SHADE); R(x0 + i, y - (m ? 4 : 2), 2, m ? 5 : 2, m ? WISP[3] : WISP[2]); }
    // and strokes where the first of its splinters will come down
    const M = mouth(e), a0 = atan2(F.p.x - M[0], F.p.y - 30 - M[1]), n = e.p2 ? 7 : 5; for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17, tx = sin(a) / max(0.2, cos(a)), x = M[0] + tx * (e.gy - M[1]) - cx, on = k > 0.6 && e.at % 6 < 3; if (abs(a) > 1.3) continue; for (let q = 0; q < 6; q++) { R(x - tx * q * 2 - 2, y - 3 - q * 2, 4, 2, SHADE); R(x - tx * q * 2 - 1, y - 3 - q * 2, 2, 2, on ? WISP[4] : q < 3 ? WISP[3] : WISP[2]); } } }
}
