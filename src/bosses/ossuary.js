// The boss of ossuary: The Bone Colossus.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/ossuary.mjs -> atlas boss_ossuary.
//
// The pit's dead, heaped at the bottom of the shaft, have stood up as one: a giant skeleton grown to the waist out of its
// own bone heap in the middle of the pit floor, its skull as high as the top galleries. Galleries climb the pit's walls
// in steps toward it, the highest a stride from its skull. It is drawn from its pieces each tick: the torso, the skull
// and jaw, and each arm a chain of bone from the shoulder to the hand, set by reaching for where the hand must go.
//   THE SLAM      a fist goes up over him and follows him, its shadow on the stone under it; then it stops (the crimson
//                 rim, the shadow set dark, its ends blinking crimson and gold at his feet), hangs a moment and comes
//                 down where it stopped: keep moving while it follows, be out from under it when it stops. A fist that
//                 misses lies where it fell (its knuckles grind on the stone just before it lifts); one that strikes
//                 him lifts at once
//   THE RAKE      an open hand comes down flat on his floor or gallery a good way from him, fingers scraping; then it
//                 rakes along it through where he stands at the height of his knees (jump it, or be elsewhere)
//   THE BREATH    the fire in its sockets flares (its cold light falls on the stone at his feet) and the jaw drops slowly;
//                 it breathes out splinters of bone in three fans (step into the gap of a fan, or knock the splinter that
//                 would strike him out of the air)
// THE BREAK (its own). Bone is hard: the skull aloft (from the top galleries) and a fist take a third of a blow (a grey
// number, chips of bone, no flash). His weapon's kind counts in a narrow spread: a slash or a thrust is halved, crush and
// heavy are not raised (its weakness to them is in the fists). A fist that missed him and lies where it fell can be
// broken: three blows of his own swung blade on it before it lifts (two heavy ones; a spell, a thrown blade or a familiar
// only chips it) and the arm comes apart into its bones. Its weight was on that arm: the Colossus falls forward into its
// heap, the fire in its sockets guttering, and its skull lies on the bones in a standing man's reach, where his own blows
// bite in full (a familiar's at half). Then its bones fly back up into the arm, the fire comes back, and the other hand
// comes over and plants beside its skull (it follows him, stops with the crimson rim and comes down) to heave itself up
// out of the heap. Before it has risen, no blow on the fallen skull takes it under 40% (the blade is turned), and once it
// is under half it gathers itself at once.
// At half its life it heaves itself higher out of the heap with a roar, and the heap spills across the floor; it moves
// faster, a fist that missed lifts and the other comes down after it, and it learns
//   THE DEAD      it drives both hands down into the heap; the earth of the pit floor cracks under him and a stride to
//                 either side (the marks blink), and the pit's dead claw up out of the earth there (only out of the
//                 earth: on a gallery he is above them, and it does not call them while he stands on one)
// Out past the reach of its arms (by the walls), in both halves, the slam and the rake become the dead under him (on a
// gallery there, the breath). Risen, it no longer falls on one broken arm: it leans on the other, slams with that one
// (or breathes), and draws the broken one's bones back in six seconds. Break the second while the first is in pieces
// (the second fist is the chance) and it falls.
// It is immune to dark: a dark blow does nothing to it and breaks nothing. It does not hurt by touch: what stands under
// it is met by the slam, the rake, the breath and the dead. It starts nothing new while a splinter or a token of the
// house's volley is on its way to him, nor while the house's guard (the Finger cage: both hands raised before its ribs,
// read there and not at the skull) is up; the guard starts only when it stands idle with both arms whole, and never
// soon after a fist lifts or it heaves itself up.
// It dies with the fire going out: the jaw drops away, the arms come apart into their bones, the ribs give way and what
// is left goes down into its heap and the heap into the earth.
// Its numbers at the pit (depth 12: hp 1845, atk 50) on the hero of that depth (144 life, 21 armour, a blade of 46 that
// bone resists to 22): slam 25, heave 24, rake 24, a splinter 10, a dead hand 22, a token of the answer 19; no five of
// them end him. His blade: 7 on bone, 22 on the fallen skull.
import { WEAPONS } from '../arms.js';
const TILE = 16;
const SH = 96, SHY = -266, NECKY = -300, LEANK = 0.06, HUM = 190, FORE = 176, PIECE = 30, REACH = HUM + FORE - 4;
const name = (s, n) => Array.from({ length: n }, (_, i) => s + i);
const BONE = name('bone_', 32), FOREP = name('fore_', 32), FIST = name('fist_', 16), CLAW = name('claw_', 16), SHARD = name('shard_', 16).map((n) => [n]), BIT = name('bit_', 8), GRAVE = name('grave_', 5);
const TORSO = [0, 1, 2].map((l) => [0, 1].map((b) => `torso_${l}_${b}`)), SKULL = [0, 1, 2].map((l) => [0, 1, 2, 3].map((f) => `skull_${l}_${f}`)), JAW = ['jaw_0', 'jaw_1', 'jaw_2'];
const DUST = ['#4a3e4a', '#726458', '#9c8c74', '#c6b896'], CHIPS = ['#9c8c74', '#c6b896', '#e8dcc0'], SHADE = '#07050c', WISP = ['#10283c', '#1c4c66', '#2e8296', '#62c0c4', '#b2f0e4'];   // (the wisp ramp: the fire in its sockets)
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
// its blows, as shares of its attack; what of a blade's blow reaches bone it stands behind (the skull aloft, a fist)
const DMG = { slam: 0.92, heave: 0.9, rake: 0.9, shard: 0.62, dead: 0.85 };
const CHIP = 1 / 3, CRACKS = 3, WEAK = ['crush', 'heavy'], RESIST = ['slash', 'thrust'];
const HOLD = 24;                         // the fist stops over him (the crimson rim) and hangs this long before it falls (both phases)
const DOWN = [84, 72], STRUCK = 20;      // a fist that missed him lies where it fell (whole, risen; its knuckles grind 20 ticks before it lifts); one that struck him lifts at once
const FELL = 200, SKULLY = 54;           // the fall into its heap: how far the body sinks, and the skull onto the bones
const LIE = [210, 180], KNIT = 360;      // it lies fallen (whole, risen); risen, a broken arm draws its bones back in KNIT if the other holds
const AFTER = 90, AIR = 90;              // the house's guard waits AFTER a punish window; it waits at most AIR on what is in the air
// what of its own is still on its way to Straker: a token of the house's volley, a splinter not long out of its jaw
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && (s.token || s.t < 70));
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); };
const fallen = (e) => e.sink > e.sink0 + 40;   // down in its heap, the skull in a standing man's reach
const sideArm = (e, x) => { const a = e.arms[x < e.cx ? 0 : 1]; return a.gone ? e.arms.find((q) => !q.gone) || a : a; };   // the arm on his side, or the one it has

export default {
  area: 'ossuary', id: 'ossuary', name: 'The Bone Colossus',
  hp: 225, atk: 13, def: 2, xp: 560, gold: [90, 170], w: 48, h: 110, weak: WEAK, resist: RESIST, immune: ['dark'], fly: true, armour: true, touch: 0, bloodless: true,

  // Galleries climb the pit's walls in steps toward the middle, each a jump above the last, the highest a stride from the
  // skull; the heap and the Colossus stand between them on the earth of the pit floor.
  arena(r, A) {
    const W = A.W, F0 = A.floor, M = (x0, x1, y) => { A.plat(x0, x1, y); A.plat(W - 1 - x1, W - 1 - x0, y); };
    M(5, 12, F0 - 4); M(11, 18, F0 - 8); M(17, 24, F0 - 12); M(23, 30, F0 - 16); M(29, 35, F0 - 20);
    A.feat('feat2', 8, F0 - 4); A.feat('feat4', W - 9, F0 - 4); A.feat('feat1', 20, F0 - 12); A.feat('feat3', W - 21, F0 - 12); A.feat('feat0', 26, F0 - 16); A.feat('feat5', W - 27, F0 - 16);
  },

  init(e, F) {
    const G = F.G, r = G.room;
    e.floor = G.rh - 2 * TILE; e.cx = (r.w * TILE) / 2; e.sink = e.sink0 = 30; e.lean = 0; e.look = 0; e.fire = 1; e.jaw = 0; e.wide = 0; e.breaks = 0; e.falls = 0;
    e.arms = [-1, 1].map((s) => ({ s, w: [e.cx + s * 240, e.floor - 40], t: [e.cx + s * 240, e.floor - 40], el: [0, 0], sh: [0, 0], hand: CLAW, hd: 0, v: [0, 0], cr: 0, gone: false, knit: 0, knitT: 0 }));
    for (const a of e.arms) rest(e, a);
    // the galleries that pass in front of it: their painted boards are laid back over it
    e.plats = []; const c0 = Math.floor(e.cx / TILE) - 14, c1 = Math.floor(e.cx / TILE) + 14;
    for (let y = 0; y < r.h; y++) for (let x = c0; x <= c1; x++) if (r.at(x, y) === 2) { const q = e.plats[e.plats.length - 1]; if (q && q.y === y && q.x1 === x - 1) q.x1 = x; else e.plats.push({ x0: x, x1: x, y }); }
    e.state = 'idle'; e.cd = 70; e.pick = 0; e.fx = []; e.graves = []; e.box = [0, 0, 0, 0]; e.gy = e.floor; e.hand = null; place(e, F);
  },

  // BONE IS HARD: a third of a blade's blow, unless it has fallen into its heap
  incoming(e, raw, a) {
    if (!raw) return 0;   // (nothing from what it is immune to: dark)
    // his weapon's kind counts in a narrower spread: crush and heavy are not resisted (a great hammer strikes it no harder
    // than a plain blow, not 2.25 times; its weakness is in the fists: a heavy blow cracks one twice), a slash or thrust
    // is halved. Bone takes a third; the skull on its heap takes all of his own blow and half of a familiar's (that window
    // is his blade's), and in its first half no fall carries it past 40% (it gathers itself to rise)
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; let m = 1;
    for (const t of [a.cls, kind, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const dmg = Math.max(1, Math.round(raw * (Math.min(m, 1) / m) * (fallen(e) ? (a.fam ? 0.5 : 1) : CHIP)));
    return fallen(e) && !e.p2 ? Math.min(dmg, Math.max(0, e.hp - Math.ceil(e.hpMax * 0.4))) : dmg;   // (one fall does not carry it past its rise)
  },
  hit(e, dmg, a, F) {
    if (e.state === 'rise' || dmg <= 0) { e.flash = 0; return false; }   // (a dark blow does nothing, and breaks nothing)
    if (fallen(e) || e.hp <= dmg) return true;   // the skull on its heap: the blade bites in full (and a chip may take the last of it)
    // the skull aloft or a fist: a grey number where the blade met the bone, chips of it, no flash
    e.flash = 0; e.hp -= dmg; e.chips = (e.chips || 0) + 1;
    const b = e.box, own = !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile;
    if (!a.quiet) { const hx = F.clamp(F.p.x + F.p.face * 24, b[0] + 6, b[0] + b[2] - 6), hy = F.clamp(F.p.y - 46, b[1] + 8, b[1] + b[3] - 8); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, CHIPS); }
    if (own && e.state === 'down' && e.harmless && e.hand) crack(e, e.hand, F, a.cls === 'heavy' ? 2 : 1);   // only his own swung blade breaks a fallen fist (a heavy blow cracks it twice)
    return false;
  },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk, A = e.arms, whole = A.filter((a) => !a.gone);
    if (p.onGround) e.gy = p.y;
    if (!e.p2 && e.hp < e.hpMax / 2 && e.state === 'idle' && whole.length === 2) { e.p2 = true; e.state = 'rise'; e.at = 0; F.sfx('groan'); F.shake(10); }
    e.look = p.x < e.cx - 110 ? -1 : p.x > e.cx + 110 ? 1 : 0;
    switch (e.state) {
      case 'idle': {
        e.fire = 1; e.jaw = Math.max(0, e.jaw - 1); e.lean = 0;
        const cage = guarded(e);   // the house's guard, the Finger cage: both hands raised before its ribs
        for (const a of whole) if (cage) { a.hand = CLAW; a.hd = 180; a.t[0] = e.cx + a.s * 46; a.t[1] = e.floor + e.sink - 150; go(a, 5); } else rest(e, a);
        if (e.cd <= 1 && (cage || aloft(e, F)) && (e.air = (e.air || 0) + 1) < AIR) e.cd = 1;   // one thing to read at a time
        else if (--e.cd <= 0) {
          e.air = 0;
          const cyc = e.p2 ? ['slam', 'dead', 'breath', 'slam', 'rake', 'dead', 'slam', 'breath'] : ['slam', 'rake', 'slam', 'breath', 'slam', 'rake', 'breath'];
          let k = cyc[e.pick++ % cyc.length];
          if ((whole.length < 2 && k !== 'breath') || (k === 'dead' && p.onGround && p.y < e.floor - 8)) k = 'slam';   // one-armed it slams with the arm it has (or breathes); the dead only come out of the earth
          if (Math.abs(p.x - e.cx) > 410 && (k === 'slam' || k === 'rake')) k = p.onGround && p.y < e.floor - 8 ? 'breath' : 'dead';   // out past the reach of its arms: the dead under him (on a gallery, its breath)
          e.at = 0; e.arm = sideArm(e, p.x); e.second = false; e.heave = false; e.struck = false;
          if (k === 'slam') e.state = 'slamUp'; else if (k === 'rake') aimRake(e, F); else if (k === 'breath') e.state = 'breathTell'; else aimDead(e, F);
        }
        break; }
      // ---- the slam: the fist up over him, following him, its shadow on the stone; it stops (the crimson rim), hangs, and comes down
      case 'slamUp': {
        const a = e.arm; e.fol = e.heave || e.second ? 18 : T2(e, 30);   // (the heave and the second fist follow as long in both phases: he is coming off his own blows)
        const T = e.fol + HOLD; e.lean = a.s; a.hand = FIST; a.hd = 180;
        if (e.at <= e.fol) { e.sx = e.heave ? F.clamp(p.x, e.cx - 150, e.cx + 150) : p.x; e.sy = e.heave ? e.floor : e.gy; }
        if (e.at === e.fol) F.telegraph(e, 'heavy', HOLD, { hold: false });
        const sy = surface(F, e.sx, e.sy), x = reachX(e, a, e.sx, sy - 66); e.sx = x; e.ssy = sy;
        a.t[0] = x; a.t[1] = Math.min(sy - 230, e.floor - 330); go(a, Math.max(7, dist(a.w[0], a.w[1], a.t[0], a.t[1]) / Math.max(1, e.fol + 8 - e.at)));   // (high over him before it stops: every fist falls as far)
        if (e.at % 6 === 0) F.debris(a.w[0] + F.rnd(-30, 30), a.w[1] - 20, 1, DUST); if (e.at === 6) F.sfx('groan');
        if (e.at >= T) { e.state = 'smash'; e.at = 0; a.v[1] = 2; F.sfx('swingHeavy'); }
        break; }
      case 'smash': {
        const a = e.arm; a.hd = 0; a.v[1] = Math.min(18, a.v[1] + 1.8); a.w[0] += (e.sx - a.w[0]) * 0.3; a.w[1] += a.v[1]; a.t[0] = a.w[0]; a.t[1] = a.w[1];
        if (strike(F, e, [a.w[0] - 40, a.w[1], 80, 80], Math.round(atk * (e.heave ? DMG.heave : DMG.slam)))) e.struck = true;
        if (a.w[1] + 66 >= e.ssy) { a.w[1] = a.t[1] = e.ssy - 66; e.at = 0; F.shake(11); F.sfx('thud'); F.debris(a.w[0], e.ssy - 4, 10, DUST);
          if (e.heave) e.state = 'heaveUp';   // the hand planted, it heaves itself up out of the heap
          else { e.state = 'down'; e.hand = a; a.cr = 0; e.downT = e.struck ? STRUCK : DOWN[e.p2 ? 1 : 0]; } }
        break; }
      case 'down': { const a = e.arm; if (e.at % 20 === 0) F.debris(a.w[0] + F.rnd(-30, 30), e.ssy - 4, 1, DUST);
        if (e.downT > STRUCK && e.at === e.downT - 20) { F.sfx('grind'); F.debris(a.w[0], e.ssy - 4, 8, DUST); }   // the knuckles grind on the stone: it is about to lift
        if (e.at >= e.downT) lift(e, F);
        break; }
      // ---- the break: risen, one broken arm is not enough; it reels on the other, which slams on if the double slam is not done
      case 'reel': e.jaw = Math.min(12, e.jaw + 1); e.fire = 2; for (const a of whole) { rest(e, a); go(a, 6); }
        if (e.at === 2) F.sfx('groan'); if (e.at >= 30) { const o = whole[0]; if (o && !e.second && e.p2) { e.second = true; e.arm = o; e.state = 'slamUp'; e.at = 0; e.struck = false; } else back(e); }
        break;
      case 'fall': { const k = Math.min(1, e.at / 18); e.sink = e.sink0 + FELL * k * k; e.skullY = SKULLY * k; e.fire = 0; e.jaw = Math.min(12, e.jaw + 1);
        for (const a of whole) { a.hand = CLAW; a.hd = a.s * 60; a.t[0] = e.cx + a.s * 290; a.t[1] = e.floor - 34; go(a, 12); }
        if (e.at >= 18) { e.state = 'lie'; e.at = 0; F.shake(14); F.sfx('thud'); F.sfx('squelch'); spill(e, F, e.cx + F.rnd(-120, 120), e.floor - 40, 4); for (let i = 0; i < 8; i++) F.debris(e.cx + F.rnd(-200, 200), e.floor - 4, 3, DUST); }
        break; }
      case 'lie': { const L = LIE[e.p2 ? 1 : 0]; e.jaw = 12; e.fire = e.at >= L - 24 ? 1 : 0;
        for (const a of whole) { a.hand = CLAW; a.hd = a.s * 60; a.t[0] = e.cx + a.s * 290; a.t[1] = e.floor - 34 + Math.sin(e.t * 0.05 + a.s) * 2; go(a, 4); }
        if (!e.p2 && e.hp < e.hpMax / 2 && e.at < L - 54) e.at = L - 54;   // past half its life it gathers itself at once (to rise)
        if (e.at === L - 54) for (const a of A) if (a.gone) knit(e, a, F);   // its bones fly back up into the arm
        if (e.at === L - 24) { F.sfx('groan'); F.shake(4); }                 // the fire comes back: it is about to heave
        if (e.at >= L) { e.heave = true; e.arm = sideArm(e, p.x); e.state = 'slamUp'; e.at = 0; e.struck = false; }
        break; }
      case 'heaveUp': { const k = Math.min(1, e.at / 30); e.sink = e.sink0 + FELL * (1 - k) * (1 - k); e.skullY = SKULLY * (1 - k); e.fire = 1; e.jaw = Math.max(0, e.jaw - 0.5);
        if (e.at % 6 === 0) F.debris(e.cx + F.rnd(-120, 120), e.floor - 30, 2, DUST);
        if (e.at >= 34) { e.sink = e.sink0; e.skullY = 0; e.heave = false; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); back(e); }
        break; }
      // ---- the rake: an open hand flat at the far end of his ground, then along it
      case 'rakeTell': { const a = e.arm, T = T2(e, 40), far = Math.abs(a.w[0] - e.rx0) > 24; a.hand = CLAW; a.hd = a.dir > 0 ? 90 : 270; a.t[0] = e.rx0; a.t[1] = e.ry - (far ? 110 : 22);   // (over him, never through him, to where it comes down)
        go(a, Math.max(8, dist(a.w[0], a.w[1], a.t[0], a.t[1]) / Math.max(1, T - 16 - e.at))); e.lean = a.s;
        if (e.at % 4 === 0) F.debris(a.w[0] + a.dir * F.rnd(40, 110), e.ry - 2, 1, DUST); if (e.at === 10) F.sfx('groan');
        if (e.at >= T) { e.state = 'rake'; e.at = 0; F.sfx('swingHeavy'); } break; }
      case 'rake': { const a = e.arm, sp = Math.min(e.p2 ? 9 : 8, 3 + e.at * 0.5); a.t[0] = e.rx1; go(a, sp); const x0 = a.w[0], x1 = a.w[0] + a.dir * 118;   // (it gathers speed as it drags)
        strike(F, e, [Math.min(x0, x1), e.ry - 46, Math.abs(x1 - x0), 46], Math.round(atk * DMG.rake)); if (e.at % 3 === 0) F.debris(x1, e.ry - 2, 1, DUST);
        if (Math.abs(a.w[0] - e.rx1) < 2 || e.at > 70) back(e); break; }
      // ---- the breath of splinters
      case 'breathTell': e.fire = 2; e.jaw = Math.min(14, e.at * 0.35); if (e.at === 4) F.sfx('groan'); if (e.at % 5 === 0) F.debris(mouth(e, 0) + F.rnd(-10, 10), mouth(e, 1), 1, DUST);
        if (e.at >= T2(e, 42)) { e.state = 'breath'; e.at = 0; } break;
      case 'breath': { e.fire = 2; e.jaw = 14; const beat = T2(e, 18), n = e.p2 ? 7 : 5;
        if (e.at % beat === 1 && e.at < beat * 3) { const mx = mouth(e, 0), myy = mouth(e, 1), a0 = Math.atan2(p.x - mx, p.y - 30 - myy) + (e.at > beat ? (e.at > 2 * beat ? -0.1 : 0.1) : 0);
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17, vx = Math.sin(a) * 3.7, vy = Math.cos(a) * 3.7; F.shoot(e, { x: mx, y: myy, vx, vy, r: 5, dmg: Math.round(atk * DMG.shard), life: 220, frames: SHARD[idx(vx, vy, 16)], dur: 99, parry: true, onEnd: (s, F2) => F2.debris(s.x, s.y, 2, DUST) }); }
          F.sfx('shot'); }
        if (e.at >= beat * 3 + 10) back(e); break; }
      // ---- phase two: it heaves itself higher; the dead out of the earth
      case 'rise': e.fire = 2; e.jaw = Math.min(16, e.jaw + 1); e.wide = 1; for (const a of A) { a.t[0] = e.cx + a.s * 200; a.t[1] = e.floor - 30; go(a, 4); }
        if (e.at > 10 && e.at <= 90) e.sink = 30 - (e.at - 10) * 0.5; if (e.at % 8 === 0) { F.shake(5); spill(e, F, e.cx + F.rnd(-200, 200), e.floor - 30, 2); } if (e.at === 30) F.sfx('groan');
        if (e.at >= 110) { e.sink = e.sink0 = -10; back(e); } break;
      case 'deadTell': for (const a of whole) { a.hand = CLAW; a.hd = 0; a.t[0] = e.cx + a.s * 130; a.t[1] = e.floor - 26; go(a, 7); }
        if (e.at === 14) { F.shake(8); F.sfx('thud'); } if (e.at > 14 && e.at % 4 === 0) for (const g of e.graves) F.debris(g.x + F.rnd(-8, 8), e.floor - 2, 1, DUST);
        if (e.at >= T2(e, 50)) { e.state = 'dead'; e.at = 0; F.sfx('squelch'); } break;
      case 'dead': for (const g of e.graves) { g.t++; if (g.t > 6 && g.t < 46) strike(F, e, [g.x - 12, e.floor - 54, 24, 54], Math.round(atk * DMG.dead)); }
        if (e.at >= 60) { e.graves.length = 0; back(e); } break;
      case 'back': for (const a of whole) { rest(e, a); go(a, 6); } e.jaw = Math.max(0, e.jaw - 1); if (e.at >= 18) { e.state = 'idle'; e.at = 0; e.cd = T2(e, 34 + F.irnd(0, 26)); } break;
    }
    // risen, an arm in pieces draws its bones back in a while if it has not fallen
    for (const a of A) {
      if (a.gone && e.p2 && !fallen(e) && e.state !== 'fall' && a.knitT > 0 && --a.knitT === 54) knit(e, a, F);
      if (a.knit > 0 && --a.knit === 0) { a.gone = false; a.cr = 0; a.knitT = 0; const h = hang(e, a); a.w[0] = h[0]; a.w[1] = h[1]; rest(e, a); F.sfx('rise'); F.debris(h[0], h[1], 6, CHIPS); for (const f of e.fx) if (f.home === a) f.dead = true; e.fx = e.fx.filter((f) => !f.dead); }
    }
    for (const a of A) { if (e.state === 'idle' && !guarded(e)) go(a, 3); pose(e, a); }
    effects(e, F);
    place(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, bx = e.cx - cx, by = e.floor + e.sink - cy, lean = e.lean, br = (e.t >> 5) & 1, A = e.arms;
    const clip = (e.dying && e.down > 0) || e.sink > e.sink0 + 20; if (clip) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, Math.round(e.floor - cy) + 2); ctx.clip(); }
    const dn = e.down || 0;
    F.drawFrame(ctx, e, e.crumble ? `crumble_${e.crumble}` : TORSO[lean + 1][br], bx, by + dn, false);
    const nx = bx - lean * NECKY * LEANK, ny = by + NECKY + dn + (e.skullY || 0) + (br ? 1 : 0);
    if (!e.jawGone) F.drawFrame(ctx, e, JAW[e.look + 1], nx + e.look * 2, ny - 8 + Math.round(e.jaw), false);
    F.drawFrame(ctx, e, SKULL[e.look + 1][e.fire + 1], nx, ny, false);
    // the galleries in front of it: their boards laid back over the torso
    const art = G.art && G.art.img && G.art.img.tiles;
    if (art && !e.dying) for (const q of e.plats) { const x0 = q.x0 * TILE, w = (q.x1 - q.x0 + 1) * TILE, y0 = q.y * TILE, h = 22;
      for (let i = Math.floor(x0 / 1024); i <= Math.floor((x0 + w - 1) / 1024) && i < art.length; i++) { const a = Math.max(x0, i * 1024), b = Math.min(x0 + w, (i + 1) * 1024); ctx.drawImage(art[i], a - i * 1024, y0, b - a, h, Math.round(a - cx), Math.round(y0 - cy), b - a, h); } }
    F.drawFrame(ctx, e, e.wide ? 'heap_1' : 'heap_0', bx, e.floor + 4 - cy + Math.round(e.heapDown || 0), false);
    if (clip) ctx.restore();
    // the dead clawing up out of the earth, and the shadow of a fist that is coming down (set dark once it stops over him)
    for (const g of e.graves) { const k = g.t < 0 ? 0 : g.t < 6 ? 1 : g.t < 12 ? 2 : g.t < 40 ? 3 : 4; if (g.t < 0 && (g.t & 4)) continue; F.drawFrame(ctx, e, GRAVE[k], g.x - cx, e.floor - cy, g.x < e.cx, null); }
    if (e.state === 'slamUp') { const set = e.at > e.fol, w = 20 + Math.min(40, e.at), y = Math.round(e.ssy - cy) - 2; ctx.fillStyle = SHADE; for (let i = -w; i < w; i += 2) { const h = set ? (Math.abs(i) < w * 0.7 ? 3 : 2) : Math.abs(i) < w * 0.6 ? 2 : 1; if (set || (i >> 1) & 1 || Math.abs(i) < w * 0.5) ctx.fillRect(Math.round(e.sx - cx) + i, y - h + 1, 2, h); }
      // once it stops, the shadow's ends blink crimson and gold with the rim above (on a phone the fist is over the view; this is at his feet)
      if (set) { const on = (e.at - e.fol) % 6 < 3, x0 = Math.round(e.sx - cx); ctx.fillStyle = on ? '#ff7a6a' : '#ffd84a'; ctx.fillRect(x0 - w - 2, y - 6, 2, 8); ctx.fillRect(x0 + w, y - 6, 2, 8); if (on) ctx.fillRect(x0 - w, y + 1, 2 * w, 1); } }
    // the sockets flaring before the breath throw their cold light down on the stone where he stands (on a phone the skull is over the view)
    if (e.state === 'breathTell' && e.at > 6) { const k = Math.min(1, e.at / T2(e, 42)), w = Math.round(12 + 30 * k), x0 = Math.round(F.p.x - cx), y = Math.round(e.gy - cy);
      for (let i = -w; i < w; i += 2) { if (((i >> 1) + (e.at >> 2)) % 3 === 0) continue; ctx.fillStyle = Math.abs(i) < w * 0.45 ? WISP[3] : WISP[2]; ctx.fillRect(x0 + i, y - 2, 2, Math.abs(i) < w * 0.45 ? 2 : 1); }
      if (k > 0.5 && e.at % 6 < 3) { ctx.fillStyle = WISP[4]; ctx.fillRect(x0 - w - 2, y - 5, 2, 5); ctx.fillRect(x0 + w, y - 5, 2, 5); } }
    if (!e.armsGone) for (const a of A) drawArm(ctx, e, a, cx, cy, F);
    for (const f of e.fx) if (f.k === 'bit') F.drawFrame(ctx, e, BIT[f.h & 7], f.x - cx, f.y - cy, false, null);
    if (e.jawGone && e.jawf) F.drawFrame(ctx, e, JAW[1], e.jawf.x - cx, e.jawf.y - cy, false, null);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.fire = 0; e.graves.length = 0; e.hand = null; F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    e.dt++; const d = e.dt;
    if (d === 20) { e.fire = -1; e.jawGone = true; e.jawf = { x: e.x + e.look * 2, y: e.floor + e.sink + NECKY + 4 + e.jaw + (e.skullY || 0), vy: -1 }; F.sfx('door'); }
    if (e.jawf) { const j = e.jawf; j.vy = Math.min(8, j.vy + 0.3); j.y = Math.min(e.floor - 4, j.y + j.vy); }
    if (d === 40) { e.armsGone = true; F.shake(10); F.sfx('thud'); for (const a of e.arms) if (!a.gone) breakArm(e, a, F); }
    if (d === 60 || d === 80 || d === 100) { e.crumble = (e.crumble || 0) + 1; F.shake(6); F.sfx('squelch'); for (let i = 0; i < 6; i++) loose(e, e.cx + F.rnd(-80, 80), e.floor + e.sink - F.rnd(150, 260), F); }
    if (d > 100) { e.skullY = Math.min(250, (e.skullY || 0) + Math.max(0, d - 100) * 0.12); }
    if (d > 130) { e.down = (e.down || 0) + 0.9; if (d > 170) e.heapDown = (e.heapDown || 0) + 0.6; if (d % 9 === 0) F.debris(e.cx + F.rnd(-180, 180), e.floor - 4, 3, DUST); if (d % 30 === 0) F.shake(4); }
    if (d > 200 && e.fx.length && d % 2 === 0) { const f = e.fx[F.irnd(0, e.fx.length - 1)]; f.dead = true; F.debris(f.x, f.y, 1, DUST); e.fx = e.fx.filter((q) => !q.dead); }   // the loose bones crumble to dust
    if (d < 40 && d % 6 === 0) F.debris(e.cx + F.rnd(-90, 90), e.floor + e.sink - F.rnd(60, 280), 2, DUST);
    for (const a of e.arms) pose(e, a);
    effects(e, F);
    if (d > 290) F.gone(e);
  },
};

// ------------------------------------------------------------------------------------------------ the break
// a blow of his own blade on a fallen fist: chips fly; the third before it lifts breaks the arm into its bones
function crack(e, a, F, n = 1) {
  a.cr = Math.min(CRACKS, a.cr + n); F.sfx('clank'); F.shake(2 + a.cr); F.debris(a.w[0], a.w[1] + 40, 3 + a.cr, CHIPS); loose(e, a.w[0] + F.rnd(-16, 16), a.w[1] + 30, F);
  if (a.cr < CRACKS) return;
  a.gone = true; a.cr = 0; a.knitT = KNIT; e.hand = null; e.breaks++; breakArm(e, a, F, a); F.shake(12); F.freeze(8); F.sfx('gore'); F.sfx('groan');
  e.lean = a.s; e.at = 0;
  if (!e.p2 || e.arms.every((q) => q.gone)) { e.state = 'fall'; e.falls++; }   // its weight was on that arm: it falls into its heap
  else e.state = 'reel';                                                        // risen, it leans on the other
}
// the end of a fallen fist's breath on the stone: it lifts; risen, the other comes down after it
function lift(e, F) {
  e.hand = null; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER);
  const o = e.arms.find((q) => q !== e.arm && !q.gone);
  if (e.p2 && !e.second && o) { e.second = true; e.arm = o; e.state = 'slamUp'; e.at = 0; e.struck = false; } else back(e);
}
// a broken arm's bones fly back up into it
function knit(e, a, F) { a.knit = 40; const h = hang(e, a); a.w[0] = a.t[0] = h[0]; a.w[1] = a.t[1] = h[1]; F.sfx('rise'); for (const f of e.fx) if (f.arm === a) { f.home = a; f.keep = false; f.t = 0; } }

// ------------------------------------------------------------------------------------------------ the arms
// where an arm's hand rests between blows: on the heap at its side, fingers down, swaying a little
function rest(e, a) { a.hand = CLAW; a.hd = a.s * 25; a.t[0] = e.cx + a.s * 236; a.t[1] = e.floor - 44 + Math.sin(e.t * 0.04 + a.s) * 4; }
// move the wrist toward its target at speed v
function go(a, v) { const dx = a.t[0] - a.w[0], dy = a.t[1] - a.w[1], d = Math.hypot(dx, dy); if (d <= v) { a.w[0] = a.t[0]; a.w[1] = a.t[1]; } else { a.w[0] += (dx / d) * v; a.w[1] += (dy / d) * v; } }
// the shoulder from the torso's lean; the wrist kept within reach; the elbow out to the side and up
function pose(e, a) {
  const by = e.floor + e.sink + (e.down || 0); a.sh[0] = e.cx + a.s * SH - e.lean * SHY * LEANK; a.sh[1] = by + SHY;
  let dx = a.w[0] - a.sh[0], dy = a.w[1] - a.sh[1], d = Math.hypot(dx, dy);
  if (d > REACH) { dx *= REACH / d; dy *= REACH / d; d = REACH; a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy; } else if (d < 60) {
      const bearing = d ? Math.atan2(dy, dx) : Math.PI / 2;
      dx = 60 * Math.cos(bearing); dy = 60 * Math.sin(bearing); d = 60;
      a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy;
    }
  const k = Math.acos(Math.max(-1, Math.min(1, (HUM * HUM + d * d - FORE * FORE) / (2 * HUM * d)))), b = Math.atan2(dy, dx);
  const x1 = a.sh[0] + HUM * Math.cos(b + k), y1 = a.sh[1] + HUM * Math.sin(b + k), x2 = a.sh[0] + HUM * Math.cos(b - k), y2 = a.sh[1] + HUM * Math.sin(b - k);
  const s1 = a.s * (x1 - a.sh[0]) - (y1 - a.sh[1]) * 0.6, s2 = a.s * (x2 - a.sh[0]) - (y2 - a.sh[1]) * 0.6;
  // The upper arm cannot flip to the opposite solution mid-stroke.
  // Pick the bend side at spawn and keep both bone lengths fixed.
  if (a.outward == null) a.outward = s1 >= s2;
  if (a.outward) { a.el[0] = x1; a.el[1] = y1; } else { a.el[0] = x2; a.el[1] = y2; }
}
// a broken arm: the upper arm hangs from the shoulder, its elbow on the floor if the floor is that near
function hang(e, a) { const dy = Math.max(-HUM * 0.5, Math.min(HUM * 0.9, e.floor - 14 - a.sh[1])); return [a.sh[0] + a.s * Math.sqrt(HUM * HUM - dy * dy), a.sh[1] + dy]; }
// the farthest a hand can go along a line at height y, from that arm's shoulder
function reachX(e, a, x, y) { const shx = e.cx + a.s * SH, shy = e.floor + e.sink + SHY, dy = y - shy, m = Math.sqrt(Math.max(0, (REACH - 10) ** 2 - dy * dy)); return Math.max(shx - m, Math.min(shx + m, x)); }
function drawArm(ctx, e, a, cx, cy, F) {
  if (a.gone && !(a.knit > 0 && a.knit < 12)) { const h = hang(e, a); seg(ctx, e, F, a.sh, h, HUM, BONE, cx, cy); F.drawFrame(ctx, e, 'kshoulder', a.sh[0] - cx, a.sh[1] - cy, false); F.drawFrame(ctx, e, 'kelbow', h[0] - cx, h[1] - cy, false); return; }
  seg(ctx, e, F, a.sh, a.el, HUM, BONE, cx, cy); seg(ctx, e, F, a.el, a.w, FORE, FOREP, cx, cy);
  F.drawFrame(ctx, e, 'kshoulder', a.sh[0] - cx, a.sh[1] - cy, false); F.drawFrame(ctx, e, 'kelbow', a.el[0] - cx, a.el[1] - cy, false); F.drawFrame(ctx, e, 'kwrist', a.w[0] - cx, a.w[1] - cy, false);
  // the hand at its heading: the left arm's hands are the right's, mirrored; a cracked fist shivers where it lies
  const i = Math.round((((a.hd % 360) + 360) % 360) / 22.5) % 16, k = a.s > 0 ? i : (16 - i) % 16, sh = e.hand === a && a.cr && (e.t & 2) ? a.cr - 1 || 1 : 0;
  F.drawFrame(ctx, e, a.hand[k], a.w[0] - cx + sh, a.w[1] - cy, a.s < 0);
}
function seg(ctx, e, F, A, B, L, P, cx, cy) {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, n = Math.max(1, Math.ceil(d / PIECE)), f = P[idx(dx, dy, 32)];
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; F.drawFrame(ctx, e, f, A[0] + dx * t - cx, A[1] + dy * t - cy, false); }
}
// an arm comes apart into its bones (`own`: an arm broken in the fight, whose bones wait on the floor to fly back)
function breakArm(e, a, F, own) {
  for (const [A, B] of [[a.sh, a.el], [a.el, a.w]]) for (let t = 0.1; t < 1; t += 0.2) if (!own || A === a.el) loose(e, A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, F, own);
  for (let i = 0; i < 4; i++) loose(e, a.w[0] + F.rnd(-20, 20), a.w[1] + F.rnd(0, 40), F, own);
}
function loose(e, x, y, F, arm) { e.fx.push({ k: 'bit', x, y, vx: F.rnd(-2, 2), vy: F.rnd(-3, 0), h: F.irnd(0, 7), t: 0, arm: arm || null, keep: !!arm }); }

// ------------------------------------------------------------------------------------------------ aims and effects
function surface(F, x, y) { const f = F.floorAt(x, y - 8, y + 8); return f === null ? F.floorAt(x, y, 4000) ?? y : f; }
// The fingertips lead the hand, and come down 190 px from him: time to see it go and leave the boards. It rakes in toward
// the heap from outside him if its reach allows, else out toward the wall from the heap's side of him (and now and then
// that way by choice).
function aimRake(e, F) {
  const p = F.p, a = sideArm(e, p.x), ry = e.gy, out = a.s, G = 190 + 118, y = ry - 22;
  const gap = (d) => Math.abs(reachX(e, a, p.x - d * G, y) + d * 118 - p.x);   // d: the way it rakes
  let d = -out; if (gap(d) < 180 || (gap(out) >= 180 && F.rnd() < 0.35)) d = out;
  e.arm = a; a.dir = d; e.ry = ry; e.rx0 = reachX(e, a, p.x - d * G, y); e.rx1 = reachX(e, a, p.x + d * 190, y);
  if (Math.abs(e.rx1 - e.rx0) < 120) e.rx1 = reachX(e, a, e.rx0 + d * 240, y);
  e.state = 'rakeTell';
}
// the earth cracks under him and a stride to either side
function aimDead(e, F) {
  const p = F.p, W = F.G.rw; e.graves.length = 0;
  for (const o of [-72, 0, 72]) { const x = p.x + o; if (x > 14 && x < W - 14) e.graves.push({ x, t: -T2(e, 50) }); }   // (at the walls too: no rest out of its reach)
  if (!e.graves.some((g) => Math.abs(g.x - p.x) < 1)) e.graves.push({ x: Math.max(14, Math.min(W - 14, p.x)), t: -T2(e, 50) });
  e.state = 'deadTell';
}
function back(e) { e.state = 'back'; e.at = 0; e.lean = 0; }
const mouth = (e, k) => (k ? e.floor + e.sink + NECKY - 4 + e.jaw : e.cx - e.lean * NECKY * LEANK + e.look * 8);
function spill(e, F, x, y, n) { for (let i = 0; i < n; i++) loose(e, x + F.rnd(-10, 10), y, F); }
function strike(F, e, b, dmg) { return F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); }
function effects(e, F) {
  let dead = false;
  for (const f of e.fx) {
    f.t++;
    if (f.home) { const a = f.home, h = a.gone ? hang(e, a) : a.el, dx = h[0] - f.x, dy = h[1] - f.y, d = Math.hypot(dx, dy), v = Math.min(d, 6 + f.t * 0.05); if (d < 8) f.dead = dead = true; else { f.x += (dx / d) * v; f.y += (dy / d) * v; if (f.t % 4 === 0) f.h++; } continue; }   // flying back up into its arm
    f.vy = Math.min(7, f.vy + 0.3); f.x += f.vx; f.y += f.vy; if (f.t % 6 === 0) f.h++;
    if (f.y >= e.floor - 3) { f.y = e.floor - 3; f.vy *= -0.35; f.vx *= 0.6; if (Math.abs(f.vy) < 0.6) { f.vy = 0; f.vx = 0; } }
    if (f.t > 260 && !f.keep) f.dead = dead = true;
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
  for (const g of e.graves) if (g.t < 0) g.t++;
}
// what he can strike: the skull, or the fist lying where it fell if he is nearer to that; touching a fallen fist does no harm
function place(e, F) {
  const p = F.p, nx = e.cx - e.lean * NECKY * LEANK, ny = e.floor + e.sink + NECKY - 70 + (e.skullY || 0), b = e.box;
  const h = e.hand, far = !h || dist(p.x, p.y - 27, nx, ny) < dist(p.x, p.y - 27, h.w[0], h.w[1] + 40);
  if (far) { b[0] = nx - 48; b[1] = ny - 52; b[2] = 96; b[3] = 104; e.harmless = false; } else { b[0] = h.w[0] - 42; b[1] = h.w[1] + 4; b[2] = 84; b[3] = 76; e.harmless = true; }
  e.x = b[0] + b[2] / 2; e.y = b[1] + b[3]; e.face = p.x < e.x ? -1 : 1;
}
