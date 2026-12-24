// The Homunculus Choir (art: tools/art/bosses/lab.mjs with _choir.mjs, _choir_clips.mjs and _choir_kit.mjs; atlases boss_lab with the glass whole,
// _cracked once it is not, _loose for the legs, the music, what is spat and spilt, and the end). A flask of green liquor the size of a cart walks the
// laboratory on three bronze lion's legs. Three homunculi hang in it, a bass, a tenor and a soprano, and sing through the little organ on its neck: a
// bellows behind, a rank of pipes, a great brass horn before. A pan of coals swings under it to keep the liquor warm. The legs are a puppet (each paw keeps
// its place on the boards and steps in its turn, the vessel rocks and jolts over them); the vessel is a set of baked pictures. It turns round as a body does,
// the organ first and its paws after.
// THE GLASS IS THICK. While the three sing, a blade only skates on it: a fifth of the blow (a grey number, a chip of glass, no flash, and never the last of
// its life). Braced low on a paw it has just stamped down it is struck square: half. In full it is struck only when the song is drowned:
//   THE DISCORD   a blow on a leg does it no harm, but the brass RINGS, and goes on ringing for a few seconds (the three clap their hands to their ears). Set all
//                 three legs ringing at once (the third stands behind the other two: the way to it is under the belly) and it hangs slumped on its legs, the three
//                 floating senseless, the glass in reach of a standing man, till they come to and scream it upright. The brass will not ring again for a
//                 while after (a blow on it clanks dull: a grey NO)
// Its music, and what else it does. One thing to read at a time: nothing new while a note, a glob or the house's volley is still on its way.
//   THE SCORE     (its own) the bellows spread, the horn tucks under, and out of it comes the music, WRITTEN: a stave unrolls down and along under the horn with
//                 the notes hung on it. A low note is brass and rolls along the boards (jump it), a high one is glass and flies at a standing man's chest (crouch
//                 or slide under it). It is all there to be read before any of it is sung; then the note nearest him lights and goes, and the next a beat
//                 after. A note that lands on him carries the rest past him. And a high note, being glass and light, can be struck back, on the wing or still on
//                 the page: it flies home and sets a leg ringing that was not
//   THE GREAT BREATH  (its own) the horn levels at him, and it breathes in: the bellows open behind it like a peacock's tail, the dust runs along the boards into the
//                 horn, and he with it. What it will reach is written on the boards, a crescendo. Then all three at once, as loud as they can. Run in under
//                 the horn, or out past the end of the mark; or run right under and put a blade in the swollen bellows from behind: they burst, with a noise nobody
//                 in the choir will own to, and it is as senseless as in the discord
//   THE SPIT      the coals blaze, the liquor boils, the horn is thrown back; then the whole vessel snaps forward and lobs the liquor where he will be. It burns where
//                 it lands (a puddle that burns him is spent); where each will come down is marked on the boards. With him underfoot it first shuffles back off him
//   THE STAMP     near it, it leans off one leg, lifts it high and follows him with it; the paw stops, and comes down where it stopped, on the mark on the boards. His own
//                 blade skating on the singing glass stings it: each skate brings the next stamp sooner
//   THE FLARE     a man who lingers under the belly has the pan of coals tipped on him: it sits down to it, the pan swings back, the three crane over the edge
//                 to look, and its hind chain is hauled up: the coals go straight down
// At half its life the soprano goes for a note that is not there, and the glass cracks. It leaks (the drips burn on the boards), it moves and sings faster,
// the score is three notes, then four, and they learn
//   THE CHORUS    arms up, the horn straight up; rings on the boards under him and to either side, and organ pipes of sound go up out of them. Stand a stride off it and one
//                 of its own comes up under its belly: the glass rings with it, cracks a little more, and it is the discord again
// The house's guard is a curtain: they bow, it is let down inside the glass, and goes up as the special flies.
// Its end: the cracks run, the three look at them, and at one another, and it comes to them what that means. The glass goes, the organ falls off its neck, the
// legs fold under the empty collar; and the three sit on the boards in the wet, out, for the first time. They bow to him. They are still there when he comes
// back (remains). Its numbers at the lab (depth 10: hp 3080, atk 41) on the hero of that depth (130 life, 20 armour): stamp 21, its shock 13, a note 19,
// the breath 19, a glob 15, a puddle 3, the flare 23, a pillar 24; no five of them end him. His blade on the glass: 8 singing, 20 braced, 40 in the discord.
const TILE = 16, WHOLE = 'boss_lab', CRACKED = 'boss_lab_cracked', LOOSE = 'boss_lab_loose';
// the rig, as tools/art/bosses/_choir_kit.mjs draws it: the vessel's middle hangs HIGH over the boards
const THIGH = 58, SHIN = 66, NA = 64, STEP = (Math.PI * 2) / NA, RB = 46, RV = 41, ANKLE = 10, STRIDE = 34, HIGH = 116, FELL = 65;   // (FELL: how far it has sunk when the empty collar is on the boards)
const LEGS = [{ k: 'mid', side: 0, far: true }, { k: 'a', side: -1 }, { k: 'b', side: 1 }];   // the far leg first: it is drawn behind the glass
const idx = (dx, dy, n) => ((Math.round(Math.atan2(dx, dy) / ((Math.PI * 2) / n)) % n) + n) % n;   // 0 down, n/4 forward
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.72 : 1));
// a blow against any box in the world (the core's strike() takes one from the feet, facing). Its blows have pictures of their own: none of the house's marks over them
const hitBox = (F, e, b, dmg) => { const l = e.liveCycle; e.liveCycle = true; const h = F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); e.liveCycle = l; return h; };
const LIQ = ['#2a6a34', '#4c923c', '#8cbc4c', '#d0e888'], GLASS = ['#3a7a86', '#76b2b0', '#c8ecdc'], BRASS = ['#6b4421', '#b58d3e', '#dcbf6c'], EMBER = ['#c83a0c', '#f47a18', '#ffc23c'], RING = ['#8fb4ee', '#cfeeff', '#ffffff'], BOARDS = ['#45271a', '#653c22', '#8f662a'], HOT = ['#ffd84a', '#ff7a6a', '#fff7d6'];
// how low it rides by what it is doing (the score is drawn for 0, the breath for 26)
const SINK = { spit: 20, spat: 0, lift: 5, stamp: 15, set: 26, chorus: -4, discord: 40, inhale: 26, taut: 26, blast: 26, curtain: 4, shriek: -4 };
const QUIET = { shriek: 1, discord: 1, rouse: 1, death: 1, tune: 1, curtain: 1 };   // states in which the legs will not be rung, nor the coals flare
// its blows, as shares of its attack; and what reaches the glass of a blade's blow (singing; braced on a set paw; in the discord)
const DMG = { stamp: 1.0, shock: 0.8, note: 0.95, blast: 0.95, glob: 0.85, puddle: 0.55, flare: 1.05, pillar: 1.07 };
const SKATE = 0.2, SQUARE = 0.5, AIR = 90, AFTER = 90, SPUR = 40;   // SPUR: his blade skating on the glass brings its next stamp this much sooner
// the score: ticks between the notes as they reach him (whole, cracked), how much more where a jump must land before he ducks, and the whole of it where it must land and he jump AGAIN (he is 51 in the air); how fast they come; how long they
// hang there first; it sings at no man nearer than SONG. The page as tools/art/bosses/_choir_kit.mjs draws it: where the hindmost note hangs, how far apart, how high
const BEAT = [42, 36], LAND = 6, AGAIN = 58, FAST = [3, 3.6], READ = [44, 34], SONG = 165, PAGE = { x: 86, y: 157, at: 40, dx: 28, low: 16, high: 50 };
const PLANS = [[['lo', 'hi'], ['hi', 'lo'], ['lo', 'lo'], ['hi', 'hi']], [['lo', 'hi', 'lo'], ['hi', 'lo', 'hi'], ['lo', 'lo', 'hi'], ['hi', 'hi', 'lo']], [['lo', 'hi', 'lo', 'hi'], ['hi', 'lo', 'lo', 'hi'], ['lo', 'hi', 'hi', 'lo'], ['hi', 'lo', 'hi', 'lo']]];
// the great breath: from where to where along the boards it reaches, how high, how long it is held, how hard it draws him
const REACH = [138, 262, 104], HOLD = [24, 18], DRAW = 1.15;
const ROUND = [['score', 'spit', 'score', 'breath'], ['score', 'chorus', 'spit', 'breath', 'score', 'chorus']];
// what of its own is still on its way to Straker: a token of the house's volley, a glob not yet down, a note not yet past him
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.room && (s.token || s.g || ((F.p.x - s.x) * s.vx > 0 && Math.abs(F.p.x - s.x) < 320)));
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); };
// a picture's anchors ([ahead, down] from the vessel's middle) and the names its painter gave some pictures
const ptOf = (e, F, name) => { const an = F.an(e); return (an && an[name] && an[name][F.frame(e)]) || null; };
const pt = (e, F, name, d = [0, 0]) => { const q = ptOf(e, F, name) || d; return [e.x + e.face * q[0], e.by + q[1]]; };
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };
const until = (an, i) => { let t = 0; if (an) for (let k = 0; k < Math.min(i, an.frames.length); k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };
const show = (e, F, clip, fresh = true) => { if (!fresh && e.anim === clip) return; e.atlas = e.p2 ? CRACKED : WHOLE; F.anim(e, clip, true); };
// what is not the vessel: never flashed with it
const still = (ctx, e, F, name, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, name, Math.round(x), Math.round(y), flip, null); e.atlas = a; };

export default {
  area: 'lab', id: 'lab', atlas: WHOLE, name: 'The Homunculus Choir',
  remains: true,   // the empty collar, the organ on the boards, and the three of them, who live there now (init: beaten)
  hp: 440, atk: 12, def: 2, xp: 380, gold: [70, 130], w: 44, h: 80, weak: ['crush', 'heavy'], resist: ['fire'], fly: true, armour: true, touch: 0, bloodless: true,

  // Benches by the doors and shelves of glassware over them, climbing in two lanes on each side; a catwalk across the
  // vault, high over the Choir's helm, joins the top shelves. The floor between is its own: it walks there.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    for (const n of [4, 8, 12, 16]) { if (F0 - n < 5) break; const x0 = n % 8 === 4 ? 6 : 12; A.plat(x0, x0 + 4, F0 - n); A.plat(W - 1 - x0 - 4, W - 1 - x0, F0 - n); }
    if (F0 - 16 >= 5) A.plat(19, W - 20, F0 - 16);
    A.feat('feat1', 9, F0); A.feat('feat5', W - 10, F0); A.feat('feat0', 8, F0 - 4); A.feat('feat4', W - 9, F0 - 4); A.feat('feat2', 14, F0 - 8); A.feat('feat3', W - 15, F0 - 8);
    if (F0 - 16 >= 5) { A.feat('feat0', 26, F0 - 16); A.feat('feat2', W >> 1, F0 - 16); A.feat('feat4', W - 27, F0 - 16); }
  },

  init(e, F) {
    const G = F.G, floor = G.rh - 2 * TILE;
    e.hipH = Math.min(92, floor - 24 - 2 * TILE - 108); e.bx = e.x; e.ox = 0; e.oxT = 0; e.base = e.by = floor - e.hipH - 24; e.sink = 0; e.jolt = 0; e.face = -1; e.vx = 0; e.atlas = WHOLE; e.anim = 'idle';
    e.legs = LEGS.map((d) => ({ ...d, fx: e.bx + restOf(e, d), fy: floor - ANKLE, up: 0, step: 0, from: 0, to: 0, hum: 0 }));
    e.fx = []; e.pud = []; e.bag = []; e.last = ''; e.cd = 24; e.scd = 0; e.box = [0, 0, 0, 0]; e.leak = 60; e.still = 0; e.under = 0; e.flr = 0; e.flrCd = 0; e.landT = 0; e.song = 0; e.score = null; e.rem = null; e.bk = 0; e.aim = []; e.pw = e.pv = e.hv = 0; e.hx = e.x; e.ph = 1; e.h = -33;   // (h: what it says is hung at its feet, not across the glass: src/lore.js bossSays)
   
    F.need(CRACKED); F.need(LOOSE); go(e, F, 'tune'); place(e); for (const L of e.legs) solve(e, L);
    // what is left of it in the room once it is gone, and the three of them
    F.shoot(e, { x: G.rw / 2, y: floor - 60, r: -999, life: 1e9, ghost: true, room: true, dmg: 0, think: (s) => { s.vx = s.vy = 0; if (e.rem) after(e, F, floor); }, draw: (ctx, s, sx, sy) => { if (e.dead && e.rem) left(ctx, e, F, s.x - sx, s.y - sy); } });
    if (G.save && G.save.bosses && G.save.bosses[e.area]) {
      e.beaten = true; e.p2 = true; e.harmless = true; e.state = 'death'; e.bx = e.x = F.clamp(e.x, 24 * TILE, G.rw - 24 * TILE); e.sink = FELL; place(e); e.box = [e.x, -999, 1, 1]; ruin(e, F, floor, true);
      for (const L of e.legs) { L.fx = e.bx + splay(L, 1); solve(e, L); }
    }
  },

  think(e, F) {
    if (e.beaten) { e.box = [e.x, -999, 1, 1]; return; }
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE, atk = F.st(e).atk, P2 = e.p2 ? 1 : 0;
    // half its life: the glass cracks (between attacks, never in the middle of one)
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'walk' || e.state === 'hurt') && F.need(CRACKED)) { e.p2 = true; e.ph = 2; e.bag = []; go(e, F, 'shriek'); F.sfx('groan'); }
    const dx = p.x - e.bx, ad = Math.abs(dx), sp = e.p2 ? 1.25 : 0.9, lo = 21 * TILE, hi = G.rw - 21 * TILE, fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    const on = (name) => first && fr === K(e, F, name);
    let want = 0; e.n++; e.oxT = 0;
    switch (e.state) {
      case 'tune': if (first && fr >= 2 && fr < 5) F.sfx('sing' + (fr - 2)); if (fin) rest(e, F, 0, 16); break;
      case 'hurt': if (fin) rest(e, F, 0, e.cd); break;
      case 'turn': e.at = Math.max(0, e.n < 12 ? e.n : 23 - e.n); if (e.n === 12) { e.face = -e.face; F.sfx('step'); } if (e.n >= 23) { const c = e.cd; rest(e, F, 0, c); } break;
      case 'walk': {
        // it keeps a few strides off him to sing and spit; up close it stamps
        const keep = 175; want = ad > keep + 40 ? Math.sign(dx) : (ad < keep - 60 && e.scd > 0) || e.shy > 0 ? -Math.sign(dx) : 0;
        if (e.shy > 0) { want *= 1.5; e.shy--; if (e.shyNote && ad >= SONG) { e.shy = 0; e.cd = Math.min(e.cd, 1); } }   // (backing off to sing, it sings as soon as it has its distance)
        if (e.scd > 0) e.scd--;
        if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { go(e, F, 'curtain'); F.sfx('door'); break; }
        if (e.flr > 0) { want = 0; e.cd = Math.max(e.cd, 8); break; }   // tipping the coals: it stands to it, and nothing else is begun
        e.bk = dx * e.face < -24 ? e.bk + 1 : 0;
        if (e.cd <= 1 && (guarded(e) || aloft(e, F) || e.score) && (e.air = (e.air || 0) + 1) < AIR) e.cd = 1;   // one thing to read at a time
        else if (--e.cd <= 0) {
          if (ad < 150 && e.scd <= 0) {   // (either way about: it has a leg on both sides)
            e.air = 0; e.leg = e.legs[dx > 0 ? 2 : 1]; if (e.leg.step) { e.leg.fx = e.leg.to; e.leg.step = 0; } e.leg.up = 1; go(e, F, 'lift', e.leg.side === e.face ? 'liftF' : 'liftB'); e.scd = T2(e, 180); F.sfx('groan'); break; }
          if (dx * e.face < 0) { e.cd = 1; e.bk += 8; } else { e.air = 0; if (begin(e, F, ad)) break; }
        }
        if (e.bk > 7) { e.bk = 0; e.tf = e.face; go(e, F, 'turn'); F.sfx('step'); }
        break; }
      // ---- the score: a breath, and the music comes out of the horn written; then it is sung off the page, the note nearest him first
      case 'score':
        if (on('breath')) F.sfx('gasp');
        if (on('out')) { const n = e.plan.length; e.score = { x: e.x, d: e.face, n, t: 0, end: 0, by: READ[P2], notes: e.plan.map((h, j) => ({ hi: h === 'hi', i: n - 1 - j, j, x: e.x + e.face * (PAGE.at + (n - 1 - j) * PAGE.dx), y: floor - (h === 'hi' ? PAGE.high : PAGE.low), on: true })) }; F.sfx('swing'); F.shake(3); }
        if (fin && e.anim === 'cue') show(e, F, 'bob'); if (fin && /^pip/.test(e.anim)) show(e, F, 'bob');
        if (e.score && !e.score.end) sung(e, F, floor);
        if (e.score && e.score.end > 9 && e.anim === 'bob') rest(e, F, 28); else if (!e.score && e.n > 60) rest(e, F, 28);
        break;
      // ---- the great breath
      case 'inhale': case 'taut': {
        const k = e.state === 'taut' ? 1 : Math.min(1, Math.max(0, e.n - 6) / 16);
        if (e.state === 'inhale' && first && fr < 3) F.sfx('gasp');
        if (ad > 118 && ad < REACH[1] + 30 && dx * e.face > 0 && !p.dead) { const v = -e.face * DRAW * k * (p.onGround ? 1 : 1.2), nx = p.x + v, s = Math.sign(v); if (!F.solid(nx + 6 * s, p.y - 8) && !F.solid(nx + 6 * s, p.y - 40)) p.x = nx; }
        if (e.t % 3 === 0 && k > 0) { const m = pt(e, F, 'mouth', [77, -63]), x = e.x + e.face * F.rnd(170, REACH[1] + 20); e.fx.push({ k: 'wisp', i: F.irnd(0, 2), x0: x, y0: floor - (e.t % 2 ? F.rnd(4, 16) : F.rnd(20, 86)), x1: m[0], y1: m[1], t: 0, n: F.irnd(18, 26) }); }
        if (e.state === 'inhale' && fin) go(e, F, 'taut'); if (e.state === 'taut' && e.n === HOLD[P2] - 12) F.sfx('tick');
        if (pricked(e, F)) break;
        if (e.state === 'taut' && e.n >= HOLD[P2]) { go(e, F, 'blast'); e.jolt = -3; F.sfx('choir'); F.sfx('swingHeavy'); F.shake(11); e.vx = -e.face * 1.2; }
        break; }
      case 'blast':
        if (e.n >= 4 && e.n < 16) { const blow = (a, b, up) => hitBox(F, e, [e.face > 0 ? e.x + a : e.x - b, floor - REACH[2], b - a, REACH[2] - up], Math.round(atk * DMG.blast)); if (e.n < 9) blow(REACH[0], REACH[0] + 30, 36); blow(REACH[0] + 30, e.n < 9 ? REACH[0] + 88 : REACH[1], 0); }   // (it opens downward: close in under the horn it goes over a man who crouches)
        if (e.n === 6 || e.n === 10) for (const k of e.n < 9 ? [150, 190, 235] : [212, 236, REACH[1] - 6]) F.spawnFx('dust', e.x + e.face * k, floor);   // (the dust goes as far as the blow does)
        if (fin) rest(e, F, 34); break;
      // ---- the spit
      case 'spit': if (e.n === 1) { e.aim = []; e.let = false; e.jit = [0, 1, 2, 3, 4].map(() => F.rnd(-6, 6)); } if (e.n > 7) aims(e, F); if (fin) { go(e, F, 'spat'); e.vx = -e.face * 1.6; e.jolt = -4; } break;
      case 'spat':
        if (on('spat')) { const [mx, my] = pt(e, F, 'mouth', [100, -79]); if (!e.aim.length) aims(e, F); e.let = true;
          for (const m of e.aim) { m.at = flight(F, mx, my, m.x, floor); m.t = m.at[2]; lob(e, F, mx, my, m.at[3], m.at[4], m.at[5]); }
          F.sfx('shot'); F.debris(mx, my, 4, LIQ); }
        if (fin) rest(e, F, 36); break;
      // ---- the stamp: the leg up and following him, then down
      case 'lift': {
        const L = e.leg, track = 24, hold = 18;   // (cracked, it stamps more often, but the paw follows and hangs as long)
        e.oxT = -L.side * 8;
        const tx = F.clamp(p.x, Math.min(e.bx + L.side * 24, e.bx + L.side * 130), Math.max(e.bx + L.side * 24, e.bx + L.side * 130)), ty = e.by + 8;
        if (e.n <= track) { L.fx += (tx - L.fx) * 0.12; L.fy += (ty - L.fy) * 0.15; L.fx += Math.sin(e.n * 1.3) * 0.8; }
        if (e.n === track) { F.sfx('tick'); F.telegraph(e, 'heavy', hold + 4, { hold: false }); }
        if (e.n > track + hold) { e.state = 'stamp'; show(e, F, e.anim === 'liftF' ? 'dropF' : 'dropB'); e.lf = -1; L.vy = 2; L.y0 = L.fy; F.sfx('swingHeavy'); }
        break; }
      case 'stamp': {
        const L = e.leg; L.vy = Math.min(14, L.vy + 2.4); L.fy += L.vy; const gy = floor - ANKLE;
        hitBox(F, e, [L.fx - 18, L.fy - 6, 36, 22], Math.round(atk * DMG.stamp));
        if (L.fy >= gy) { L.fy = gy; L.up = 0; go(e, F, 'set', L.side === e.face ? 'braceF' : 'braceB'); e.jolt = 5; F.shake(9); F.sfx('thud'); F.spawnFx('dust', L.fx - 12, floor); F.spawnFx('dust', L.fx + 12, floor); F.debris(L.fx, floor - 2, 6, BOARDS);
          hitBox(F, e, [L.fx - 28, floor - 16, 56, 16], Math.round(atk * DMG.shock)); }
        break; }
      case 'set': if (e.n > T2(e, 50)) { e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); rest(e, F, 24); } break;
      // ---- the curtain: the house's guard. It goes up as the special flies
      case 'curtain': {
        const q = e.counterArt, t = until(F.an(e), K(e, F, 'rise'));
        if (q && q.cancelled) { go(e, F, 'hurt'); e.cd = Math.max(e.cd, 20); F.sfx('deny'); F.shake(4); break; }
        if (!e.fired) { if (q && q.age < q.lead) e.at = Math.min(e.at, t - 1); else { e.fired = 1; e.at = t; F.sfx('door'); } }
        if (fin) rest(e, F, 6); break; }
      // ---- the glass cracks
      case 'shriek':
        if (on('high')) { F.sfx('sing4'); F.sfx('rise'); }
        if (on('crack')) { const c = pt(e, F, 'crack'); F.shake(9); F.freeze(6); F.sfx('smash'); F.debris(c[0], c[1], 14, GLASS); F.debris(c[0], c[1] + 6, 8, LIQ); }
        if (on('heard')) { F.sfx('choir'); F.shake(6); } if (fin) rest(e, F, 20); break;
      case 'chorus': {
        const fuse = T2(e, 56); if (fin && e.anim === 'chorus') show(e, F, 'sung');
        if (e.n === fuse) { F.shake(6); F.sfx('choir'); }
        if (e.n === fuse + 4 && e.fx.some((f) => f.k === 'mark' && Math.abs(f.x - e.x) < 34)) { discord(e, F, true); break; }   // its own pillar, under its own glass
        for (const f of e.fx) if (f.k === 'mark' && e.n >= fuse + 4 && e.n < fuse + 34) hitBox(F, e, [f.x - 13, f.y - 200, 26, 200], Math.round(atk * DMG.pillar));
        if (e.n > fuse + 40) { for (const f of e.fx) if (f.k === 'mark') { f.k = 'planks'; f.t = 0; } rest(e, F, 40); }
        break; }
      // ---- the discord: slumped and senseless, then roused
      case 'discord':
        if (fin && e.anim !== 'out') show(e, F, 'out'); for (const L of e.legs) if (e.loud) L.hum = 2;
        if (on('down')) { e.jolt = 5; F.sfx('thud'); F.shake(4); }
        if (e.n % 20 === 0) F.debris(e.x + F.rnd(-30, 30), e.by - 30, 1, RING);
        if (e.n > e.len) { go(e, F, 'rouse'); F.sfx('groan'); }
        break;
      case 'rouse': if (on('scream')) { F.shake(6); F.sfx('choir'); } if (fin) { e.harmless = false; e.still = 300; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); for (const L of e.legs) L.hum = 0; rest(e, F, 16); } break;
    }
    if (e.landT > 0) e.landT--; if (e.still > 0) e.still--;
    // the body walks; the paws follow it a step at a time. It rides low or high by what it is doing, and jolts
    if (!want && Math.abs(e.vx) < 0.06) e.vx = 0;
    e.vx += (want * sp - e.vx) * 0.08; if (e.state !== 'walk') e.vx *= 0.8;
    e.bx = F.clamp(e.bx + e.vx, lo, hi);
    const st = SINK[e.state] || 0, cap = Math.max(0, e.hipH - 46), sk = st > 0 ? Math.min(st, cap) : st;
    e.sink += F.clamp((e.flr > 0 && e.flr < 58 && e.state === 'walk' ? 10 : sk) - e.sink, e.state === 'spat' ? -3 : -1.3, e.state === 'discord' || e.state === 'set' || e.state === 'stamp' ? 3.5 : 1.6); e.jolt *= 0.72;
    legs(e, F, floor);
    if (e.state === 'walk') {   // its picture as it walks: by which paw is off the boards and how far it has got; its hands to its ears while the brass rings
      const st = e.legs.find((L) => L.step > 0), goes = st || e.landT > 0 || Math.abs(e.vx) > 0.03 || Math.abs(e.ox - e.oxT) > 0.3;
      if (e.flr > 0) show(e, F, 'peek', false); else if (e.legs.some((L) => L.hum > 0)) show(e, F, 'wince', false);
      else if (goes) { show(e, F, 'walk', false); e.at = 6 * (st ? (st.far ? 1 : st.side === e.face ? 0 : 2) * 4 + Math.min(3, Math.floor((st.step / (e.p2 ? 11 : 14)) * 4)) : e.landT > 0 ? K(e, F, 'land') : K(e, F, 'rest')) + 1; }
      else show(e, F, 'idle', false);
      if (st && !st.far) e.oxT = -st.side * 3;
    }
    e.ox = Math.abs(e.oxT - e.ox) < 0.3 ? e.oxT : e.ox + (e.oxT - e.ox) * 0.18;
    place(e); for (const L of e.legs) solve(e, L);
    if (!QUIET[e.state]) { rung(e, F); coals(e, F, floor); } else { e.flr = 0; e.under = 0; } swing(e, F);
    for (const m of e.aim) if (m.t > 0) m.t--; if (e.aim.length && e.state !== 'spit' && e.state !== 'spat' && e.aim.every((m) => !(m.t > 0))) e.aim = [];
    // the leak: drips from the crack that burn where they fall (it drips as it walks and sings; slumped or braced it hangs still)
    if (e.p2 && !QUIET[e.state] && e.state !== 'set' && --e.leak <= 0) { e.leak = F.irnd(34, 54); const c = pt(e, F, 'crack', [-6, -24]); e.fx.push({ k: 'drip', x: c[0] + F.rnd(-9, 9), y: e.by + 34, vy: 0 }); }
    effects(e, F, floor);
  },

  // THE GLASS IS THICK: what of a blade's blow reaches it (in the discord all of it; braced on a set paw half; singing a fifth)
  incoming(e, raw) { return e.state === 'discord' || e.state === 'shriek' ? raw : Math.max(1, Math.round(raw * (e.state === 'set' ? SQUARE : SKATE))); },

  hit(e, dmg, a, F) {
    if (e.state === 'shriek') { e.flash = 0; return false; }
    if (e.state === 'discord' || e.state === 'set') return true;   // the song drowned, or struck square on its set paw: the blade bites
    if (e.state === 'walk' && !e.flr && !a.quiet && e.t > (e.hurtT || 0) && F.rnd() < 0.3) { e.hurtT = e.t + 150; go(e, F, 'hurt'); e.vx = -Math.sign(F.p.x - e.x || 1) * 1.4; e.jolt = 3; }   // it still flinches back a step now and then
    // singing, the blade only skates on the glass: a grey number, a chip of glass, no flash (and it never breaks it)
    e.flash = 0; e.hp = Math.max(1, e.hp - dmg); if (!a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile) e.scd = Math.max(0, e.scd - SPUR);   // (and his own swung blade stings it: the next stamp comes sooner)
    if (!a.quiet) { const hx = F.clamp(F.p.x + F.p.face * 24, e.x - RB + 6, e.x + RB - 6), hy = F.clamp(F.p.y - 50, e.by - RV + 12, e.by + RV - 12); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, GLASS); }   // (where the blade met the glass, low enough to read on a phone)
    return false;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, floor = G.rh - 2 * TILE, S = e.score, put = (n, x, y, f) => still(ctx, e, F, n, x - cx, y - cy, f);
    if (e.rem) { left(ctx, e, F, cx, cy); return; }
    for (const f of e.pud) put('pud_' + f.i + ((f.t >> 3) & 1 ? 'b' : ''), f.x, f.y);
    for (const f of e.fx) if (f.k === 'mark') { const n = e.n, fuse = T2(e, 56); if (n < fuse) put('mark_' + (((n * n) / 260) % 3 | 0), f.x, f.y); else { const t = n - fuse, lo = t < 4 ? 150 - t * 50 : t < 34 ? 0 : (t - 33) * (t - 33) * 5; if (lo < 200) { ctx.save(); ctx.beginPath(); ctx.rect(Math.round(f.x - cx) - 20, Math.round(f.y - cy) - 210, 40, 210); ctx.clip(); put('pipe', f.x, f.y + lo); ctx.restore(); } put('planks_' + (t < 4 ? 1 : t < 36 ? 2 : 3), f.x, f.y); if (t >= 4 && t < 34) put('toot_' + ((t >> 2) % 3), f.x, f.y - 202); } }
    for (const L of e.legs) solve(e, L);
    leg(ctx, e, F, e.legs[0], cx, cy);
    const J = e.flr > 27 && e.flr < 58 && lip(e, F); if (J) { const y0 = Math.round(J[1] - cy), y1 = Math.round(floor - cy); ctx.save(); ctx.beginPath(); ctx.rect(Math.round(J[0] - cx) - 20, y0, 40, Math.min(y1 - y0, (e.flr - 27) * 12)); ctx.clip(); put('pour_' + ((e.flr >> 2) % 3), J[0], J[1]); ctx.restore(); if (e.flr > 30) put('douse_' + ((e.flr >> 2) % 3), J[0], floor); }
    const an = F.an(e), i = F.frame(e), x = Math.round(e.x - cx), y = Math.round(e.by - cy);
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, x, y);
    coalpan(ctx, e, F, cx, cy);
    if (e.flr > 0 && e.flr <= 26) { const q = pt(e, F, 'hook', [0, 44]); for (let i = 0; i < 4; i++) { const t = (e.flr * 3 + i * 17) % 44; ctx.fillStyle = EMBER[(i + e.flr) % 3]; ctx.fillRect(Math.round(q[0] - cx) - 9 + ((i * 7 + e.flr) % 17), Math.round(q[1] - cy) + 22 + t, 2, 3); } }
    leg(ctx, e, F, e.legs[1], cx, cy); leg(ctx, e, F, e.legs[2], cx, cy);
    if (S) {   // the page, and what hangs on it: the next to be sung lit
      const k = S.end ? 3 - (S.end >> 2) : Math.min(3, S.t >> 2); if (k >= 0) put(`stave${S.n}_${k}`, S.x + S.d * PAGE.x, floor - PAGE.y, S.d < 0);
      if (!S.end && S.t > 9) for (const q of S.notes) if (q.on) { const t = S.t - 9 - q.i * 2; if (t < 0) continue; const lit = q === S.next && S.by - S.t < 11; put((q.hi ? 'high_' : 'low_') + (lit ? 3 : 0), q.x, q.y - (t < 4 ? 4 - t : lit && (S.t >> 1) & 1 ? 1 : 0), S.d < 0); }
    }
    if (e.state === 'blast' && e.n < 24) { const m = pt(e, F, 'mouth', [93, -28]); put('ff_' + (e.n < 4 ? 0 : e.n < 9 ? 1 : e.n < 17 ? 2 : 3), m[0], m[1], e.face < 0); }
    bits(ctx, e, F, cx, cy);
  },

  // what must be read on the boards stands before Straker, not behind him: where the paw will come down, where the coals will, and how far the breath reaches
  front(ctx, e, sx, sy, F) {
    if (e.rem || e.dying) return; const G = F.G, floor = G.rh - 2 * TILE, X = (x) => Math.round(sx + x - e.x), Y = Math.round(sy + floor - e.y), r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
    const mark = (x, w, hot) => { const c = HOT[hot && (e.t >> 1) & 1 ? 1 : 0]; r(X(x) - w, Y - 1, w * 2, 2, c); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) r(X(x) + s * w - (s > 0 ? 2 : 0) - s * i * 2, Y - 7 + i * 2, 2, 6 - i * 2, i ? c : HOT[2]); };
    if (e.state === 'lift' && e.n > 6) mark(e.leg.fx, Math.min(28, 8 + e.n), e.n > 24);
    if (e.flr > 0 && e.flr < 58) mark(e.x, 16, e.flr > 8);
    for (const m of e.aim) if (m.at && (e.state === 'spit' ? e.n > 11 : m.t > 0 || (e.state === 'spat' && !e.let))) { const x = X(m.at[0]), y = Math.round(sy + m.at[1] - e.y), w = 11, c = HOT[e.state !== 'spit' && (e.t >> 1) & 1 ? 1 : 0]; r(x - w, y - 1, w * 2, 2, c); for (const s of [-1, 1]) r(x + s * w - (s > 0 ? 2 : 0), y - 5, 2, 4, HOT[2]); }
    if (e.state === 'inhale' || e.state === 'taut') {   // a crescendo, written on the boards from under the horn to where the breath gives out
      const u = e.state === 'taut' ? 1 : Math.min(1, e.n / 30), hot = e.state === 'taut' && (e.t >> 1) & 1, a = REACH[0], n = Math.round((REACH[1] - a) * u / 4), c = HOT[hot ? 1 : 0];
      for (let i = 0; i < n; i++) { const q = X(e.x + e.face * (a + i * 4)) - (e.face < 0 ? 4 : 0), h = Math.round((i * 4) / 8); r(q, Y - 3, 4, 2, c); r(q, Y - 5 - h, 4, 2, c); if (i % 6 === 5) r(q + 1, Y - 3 - h, 1, h, HOT[0]); }
      r(X(e.x + e.face * a) - 1, Y - 8, 3, 8, HOT[2]); if (u === 1) r(X(e.x + e.face * REACH[1]) - 1, Y - 24, 3, 24, HOT[2]);
    }
  },

  die(e, F) {
    e.p2 = true; e.state = 'death'; show(e, F, 'death'); e.dt = 0; e.lf = -1; e.vx = 0; e.flr = 0; e.harmless = true; e.fx = e.fx.filter((f) => f.k === 'drip'); if (e.score && !e.score.end) shut(e); for (const L of e.legs) { L.hum = 0; L.up = 0; L.step = 0; }
    for (const s of F.G.foeShots || []) if (s.from === e && !s.room) s.dead = true;
    F.shake(10); F.sfx('groan'); return true;
  },
  // the cracks run; the three look at them, and at one another; and it comes to them what that means
  dieThink(e, F) {
    const G = F.G, floor = G.rh - 2 * TILE, fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.dt++; e.box = [e.x, -999, 1, 1];
    if (!e.rem) {
      const look = until(F.an(e), K(e, F, 'look') + 1), joy = until(F.an(e), K(e, F, 'joy')), last = until(F.an(e), K(e, F, 'last') + 1);
      if (e.dt < 58 && e.at >= look) e.at = look - 1; else if (e.dt < 100 && e.at >= last) e.at = joy;   // (a good look; and arms up till it goes)
      if (first && fr === K(e, F, 'joy')) F.sfx('sing3');
      if (e.dt % (e.dt < 24 ? 5 : 13) === 0) { const c = pt(e, F, 'crack', [-6, -24]); F.debris(c[0] + F.rnd(-24, 24), c[1] + F.rnd(-6, 40), 4, GLASS); F.debris(e.x + F.rnd(-30, 30), e.by + 20, 2, LIQ); F.shake(e.dt < 24 ? 4 : 2); F.sfx('tick'); }
      e.sink = Math.min(18, e.sink + 0.5); e.jolt *= 0.7; e.ox *= 0.9;
      if (e.dt >= 100) ruin(e, F, floor);
    } else if (e.rem.t > 5 && e.sink < FELL) { e.rem.v += 0.34; e.sink += e.rem.v; if (e.sink >= FELL) { e.sink = FELL; e.jolt = -5; F.shake(9); F.sfx('thud'); F.sfx('clank'); for (const s of [-46, 0, 46]) F.spawnFx('dust', e.x + s, floor); F.debris(e.x, floor - 6, 8, BRASS); } } else e.jolt *= 0.8;   // the legs go out from under what is left, and it comes down on the boards
    legs(e, F, floor); place(e); e.box = [e.x, -999, 1, 1]; for (const L of e.legs) solve(e, L); effects(e, F, floor);
    if (e.rem && e.dt > 236) F.gone(e);
  },
};

function go(e, F, s, anim = s) { e.state = s; show(e, F, anim === 'score' ? 'cue' : anim); e.n = 0; e.lf = -1; e.fired = 0; }
function rest(e, F, n, cd) { e.state = 'walk'; e.cd = cd ?? T2(e, n + F.irnd(0, 24)); show(e, F, 'idle'); }
const restOf = (e, L) => (L.side ? L.side * 72 : 20);   // (the far leg stands and bends the one way whichever way it faces: its knee would jump across as it turned)
function place(e) { e.x = e.bx + e.ox; e.by = e.base + e.sink + e.jolt; e.y = e.by + RV; const b = e.box; b[0] = e.x - RB + 4; b[1] = e.by - RV + 4; b[2] = 2 * RB - 8; b[3] = 2 * RV - 6; }

// ---- what it does next: its round in an order drawn afresh each time, never the same thing twice running; and what the distance allows
function begin(e, F, ad) {
  if (!e.bag.length) { e.bag = ROUND[e.p2 ? 1 : 0].map((k) => [F.rnd(), k]).sort((a, b) => a[0] - b[0]).map((q) => q[1]); for (let i = 0; i < e.bag.length; i++) if (e.bag[i] === (i ? e.bag[i - 1] : e.last)) { const j = e.bag.findIndex((k, j) => j > i && k !== e.bag[i]); if (j > 0) [e.bag[i], e.bag[j]] = [e.bag[j], e.bag[i]]; } }
  let k = e.bag[0]; if (k === 'breath' && (ad < 120 || ad > REACH[1] + 24)) k = ad < 120 ? 'spit' : 'score';
  if (((k === 'score' && ad < SONG) || (k === 'spit' && ad < 90)) && !e.shied) { const n = k === 'score' ? 90 : 50; e.shied = true; e.shyNote = k === 'score'; e.shy = n; e.cd = n; return false; }   // too near to sing to, or underfoot: it backs off him first
  e.shied = false; if ((k === 'chorus' && ad < 60) || (k === 'score' && ad < SONG)) k = 'spit';   // and if he has followed, the horn spits down on him (a note would be on him before he saw it go)
  e.bag.shift(); e.last = k; e.shy = 0;
  if (k === 'score') { e.song++; e.plan = F.pickOf(PLANS[e.p2 ? (e.hp < e.hpMax * 0.25 ? 2 : 1) : 0]); }
  go(e, F, k === 'breath' ? 'inhale' : k); F.sfx(k === 'spit' ? 'squelch' : k === 'chorus' ? 'rise' : 'groan'); if (k === 'chorus') marks(e, F); return true;
}

// ---------------------------------------------------------------- the score
// sung off the page: the note next to go lights, and goes; the one after it so much later that they reach him a beat apart
function sung(e, F, floor) {
  const S = e.score, P2 = e.p2 ? 1 : 0, v = FAST[P2]; S.t++; S.next = S.notes.find((q) => q.on);
  if (!S.next) { S.end = 1; return; }
  if (S.t === 9) F.sfx('ting');
  // a high one can be struck off the page
  const p = F.p, ab = F.atkBox(); if (ab && p.atk && S.t > 14 && e.rb !== p.atk) for (const q of S.notes) if (q.on && q.hi && F.overlap(ab, [q.x - 9, q.y - 16, 18, 26])) { q.on = false; e.rb = p.atk; homeward(e, F, q.x, q.y); break; }
  if (S.t < S.by || !S.next.on) return;
  const q = S.next, up = S.notes.find((o) => o.on && o !== q); q.on = false; note(e, F, q.x, q.y, S.d, q.hi, e.song); e.fx.push({ k: 'puff', x: q.x, y: q.y, t: 0, d: S.d });
  show(e, F, q.hi ? 'pipHi' : 'pipLo'); e.lf = -1; F.sfx('sing' + (q.hi ? 2 + (q.j & 1) : q.j & 1)); F.shake(2);
  if (up) S.by = S.t + (!q.hi && !up.hi ? AGAIN : BEAT[P2] + (!q.hi ? LAND : 0)) - Math.round((Math.abs(q.x - up.x)) / v);
}
// the page rolled up again; whatever still hangs on it drops off
function shut(e) { const S = e.score; for (const q of S.notes) if (q.on) { q.on = false; e.fx.push({ k: 'drop', hi: q.hi, x: q.x, y: q.y, vx: S.d * 0.5, vy: -1.4, t: 0, d: S.d }); } S.end = 1; }
function note(e, F, x, y, d, hi, song) {
  F.shoot(e, { x, y, vx: d * FAST[e.p2 ? 1 : 0], vy: 0, r: hi ? 7 : 10, dmg: Math.round(F.st(e).atk * DMG.note), life: 320, hi, song, own: true,
    think(s) { if (!s.hi || s.dead) return; const p = F.p, ab = F.atkBox(); if (ab && p.atk && F.overlap(ab, [s.x - 10, s.y - 14, 20, 24])) { s.dead = true; s.struck = true; p.atk.parried = true; homeward(e, F, s.x, s.y); } },
    onEnd(s) { const p = F.p; if (!s.struck && e.carry !== s.song && s.t < s.life && Math.abs(s.x - p.x) < 24 && Math.abs(s.y - (p.y - 27)) < 38) carry(e, F, s.song); },
    draw: (ctx, s, sx, sy) => blown(ctx, e, F, s, sx, sy) });
}
// a note on the wing: it nods as it goes, and draws a little of the stave after it
function blown(ctx, e, F, s, sx, sy) {
  const d = Math.sign(s.vx) || 1, x = Math.round(sx), y = Math.round(sy); for (let i = -1; i <= 1; i++) { const l = 9 + ((s.t + i * 5) & 7), X = x - d * (12 + (i ? 0 : 3)); ctx.fillStyle = (s.hi ? GLASS : BRASS)[i ? 1 : 2]; ctx.fillRect(d > 0 ? X - l : X, y + i * 5, l, 1); }
  still(ctx, e, F, (s.hi ? 'high_' : 'low_') + [0, 1, 0, 2][(s.t >> 2) & 3], x, y, d < 0);
}
// a note that lands on him carries the rest of its song past him: no more of it is let go, and what is still on its way
// runs on through him and does no harm
function carry(e, F, song) {
  e.carry = song; if (e.score && !e.score.end && e.song === song) shut(e);
  for (const s of F.G.foeShots || []) if (s.from === e && s.song === song && !s.dead) { s.dead = true; e.fx.push({ k: 'pass', x: s.x, y: s.y, vx: s.vx, hi: s.hi, t: s.t }); }
}
// a high note struck: it flies home, to the nearest leg that is not ringing yet
function homeward(e, F, x, y) {
  F.sfx('ting'); F.freeze(3); F.debris(x, y, 5, GLASS); if (e.dying || e.state === 'discord') return;
  let to = null, bd = 1e9; for (const L of e.legs) { const d = Math.abs(L.fx - x) + (L.hum > 0 ? 9e3 : 0); if (d < bd) { bd = d; to = L; } } e.fx.push({ k: 'home', x, y, L: to, t: 0, vx: Math.sign(to.fx - x) || 1, hi: true });
}

// ---------------------------------------------------------------- the great breath: the swollen bellows can be reached from behind it
function pricked(e, F) {
  const p = F.p, ab = F.atkBox(), full = e.state === 'taut' || F.frame(e) >= 2; if (!ab || !p.atk || !full) return false;
  const q = pt(e, F, 'bellows', [-83, 13]); if (!F.overlap(ab, [q[0] - 28, q[1] - 32, 56, 64])) return false;
  e.rb = p.atk; discord(e, F, false, 'burst'); e.len = e.p2 ? 100 : 125; F.sfx('raspberry'); F.debris(q[0], q[1], 14, ['#86222e', '#b03a3a', '#dcbf6c']); for (let i = 0; i < 4; i++) F.spawnFx('dust', q[0] - e.face * i * 14, q[1] + 20 - i * 8);
  e.vx = e.face * 2.4; return true;
}

// the paws: each keeps its place on the boards until the body has gone too far past it, then steps (one at a time, the
// one furthest out of place first)
function legs(e, F, floor) {
  const gy = floor - ANKLE; let stepping = false, worst = null, wd = STRIDE;
  for (const L of e.legs) {
    if (e.leg === L && (e.state === 'lift' || e.state === 'stamp')) { stepping = true; continue; }
    if (e.leg === L && e.state === 'set') { L.fy = gy; L.up = 0; continue; }   // (it stands where it came down until he has got his breath: the leg to hit)
    const home = e.bx + restOf(e, L);
    if (e.state === 'death') { const u = e.rem ? F.clamp((e.sink - 18) / (FELL - 18), 0, 1) : 0, rx = e.bx + (e.rem ? splay(L, u) : restOf(e, L)); if (e.rem && Math.abs(rx - L.fx) > 3 && e.t % 4 === 0) F.debris(L.fx, floor - 2, 2, BOARDS); L.fx += F.clamp((rx - L.fx) * (e.rem ? 0.6 : 0.1), e.rem ? -7 : -2, e.rem ? 7 : 2); L.fy = Math.min(gy, L.fy + 6); L.up = 0; L.step = 0; continue; }
    if (e.state === 'turn') {   // coming about: each paw picked up and set down again the other way, one after another, the leading one first
      const j = L.far ? 1 : L.side === (e.tf ?? -e.face) ? 0 : 2, u = (e.n - 1 - j * 6.5) / 8; L.tn = u < 0.3 ? 0 : u < 0.72 ? 1 : 2;
      if (!L.step) { L.fy = u > 0 && u < 1 ? gy - Math.sin(u * Math.PI) * 9 : gy; L.up = 0; if (L.on && u >= 1) { e.jolt += 1.4; F.sfx('step'); if (!L.far && F.seen(e, 60)) F.spawnFx('dust', L.fx, floor); } L.on = u > 0 && u < 1; continue; }
    }
    if (L.fy < gy && !L.step) { L.fy = Math.min(gy, L.fy + 6); L.up = L.fy < gy ? 1 : 0; }   // a leg left in the air (the discord took it mid-stamp) is set down
    if (L.step > 0) {
      stepping = true; L.step++; const n = e.p2 ? 11 : 14, t = Math.min(1, L.step / n), s = t * t * (3 - 2 * t); L.fx = L.from + (L.to - L.from) * s; L.fy = gy - Math.sin(t * Math.PI) * 22; L.up = t > 0.12 && t < 0.9 ? 1 : 0;
      if (t >= 1) { L.step = 0; L.up = 0; L.fy = gy; e.jolt += 2.5; e.landT = 5; F.sfx('step'); if (!L.far) { F.debris(L.fx, floor - 2, 2, BOARDS); if (F.seen(e, 60)) F.spawnFx('dust', L.fx, floor); } }
    } else { const d = Math.abs(L.fx - home); if (d > wd) { wd = d; worst = L; } }
  }
  if (!stepping && worst && e.state !== 'discord') { const home = e.bx + restOf(e, worst); worst.step = 1; worst.from = worst.fx; worst.to = home + Math.sign(e.vx || home - worst.fx) * (Math.abs(e.vx) > 0.2 ? (worst.far ? 18 : 26) : 0); }
}
// the leg from the planted foot up: the shin at one of the headings there are pictures for, the thigh from that knee, the
// pair (of the nearest few) whose hip comes nearest the socket in the collar
function solve(e, L) {
  const hx = e.x + (L.side ? L.side * 34 : 4), hy = e.by + (L.side ? 27 : 30), fx = L.fx, fy = L.fy;
  let dx = hx - fx, dy = hy - fy, d = Math.hypot(dx, dy) || 1; const dmax = THIGH + SHIN - 1, dmin = Math.abs(SHIN - THIGH) + 1;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) d = dmin;
  const a = Math.acos(Math.max(-1, Math.min(1, (SHIN * SHIN + d * d - THIGH * THIGH) / (2 * SHIN * d)))), base = Math.atan2(dy, dx), out = L.side || 1;
  const k1 = [fx + SHIN * Math.cos(base + a), fy + SHIN * Math.sin(base + a)], k2 = [fx + SHIN * Math.cos(base - a), fy + SHIN * Math.sin(base - a)];
  const kn = (k1[1] - k2[1]) * 0.6 + (k2[0] - k1[0]) * out * 0.2 < 0 ? k1 : k2, c = idx(kn[0] - fx, kn[1] - fy, NA); let best = 1e9;
  for (const o of [0, -1, 1]) { const i2 = (c + o + NA) % NA, kx = fx + SHIN * Math.sin(i2 * STEP), ky = fy + SHIN * Math.cos(i2 * STEP), i1 = idx(hx - kx, hy - ky, NA), er = Math.hypot(kx + THIGH * Math.sin(i1 * STEP) - hx, ky + THIGH * Math.cos(i1 * STEP) - hy) - (i2 === L.i2 ? 0.7 : 0);
    if (er < best) { best = er; L.n2 = i2; L.n1 = i1; L.kx = kx; L.ky = ky; } }
  L.i2 = L.n2; L.i1 = L.n1; L.hx = L.kx + THIGH * Math.sin(L.i1 * STEP); L.hy = L.ky + THIGH * Math.cos(L.i1 * STEP);
}
function leg(ctx, e, F, L, cx, cy) {
  const fl = e.face < 0, m = (i) => (fl ? (NA - i) % NA : i), far = L.far ? 'F' : '', j = L.hum > 0 ? ((e.t >> 1) & 1 ? 1 : -1) : 0, fx = L.fx + j - cx, fy = L.fy - cy, kx = L.kx + j - cx, ky = L.ky - cy;
  if (e.leg === L && (e.state === 'stamp' || (e.state === 'set' && e.n < 6))) { const g = L.fy - (L.y0 ?? L.fy); if (g > 20) still(ctx, e, F, 'sweep_' + (e.state === 'set' ? 3 : g > 60 ? 2 : g > 40 ? 1 : 0), fx, fy, fl); }   // (the way the paw has just come)
  still(ctx, e, F, `shin${far}_${m(L.i2)}`, fx, fy, fl);
  still(ctx, e, F, `thigh${far}_${m(L.i1)}`, kx, ky, fl);
  still(ctx, e, F, 'knee' + far, kx, ky, fl);
  if (!L.far && !e.rem) still(ctx, e, F, 'hip', L.hx - cx, L.hy - cy, fl);
  const T = e.state === 'turn', o = e.tf ?? -e.face; still(ctx, e, F, (T && L.tn === 1 ? 'footT' : L.up && !(e.leg === L && e.state === 'stamp' && L.fy > e.gy - ANKLE - 16) ? 'footUp' : 'foot') + far, fx, fy, T ? (L.tn === 0 ? o < 0 : L.tn === 2 ? o > 0 : fl) : fl);
  if (L.hum > 0) still(ctx, e, F, 'hum_' + (L.hum > 150 ? 2 : L.hum > 60 ? 1 : 0), (L.fx + L.kx) / 2 - cx, (L.fy + L.ky) / 2 - cy + ((e.t >> 2) & 1 ? 6 : -6));
}
// THE DISCORD. A blow on a leg rings it; all three ringing at once drowns the song
function rung(e, F) {
  const p = F.p, ab = F.atkBox(), atk = p.atk;
  for (const L of e.legs) if (L.hum > 0) L.hum--;
  if (!ab || !atk || e.rb === atk) return;   // one blow rings one leg: the paw and the shin over it, whichever is nearest the blade
  let hit = null, bd = 1e9; const ax = ab[0] + ab[2] / 2;
  for (const L of e.legs) { if (!F.overlap(ab, [L.fx - 13, L.fy - 38, 26, 48])) continue; const d = Math.abs(L.fx - ax); if (d < bd) { bd = d; hit = L; } }
  if (!hit) return; e.rb = atk; ring(e, F, hit, F.clamp(ax, hit.fx - 8, hit.fx + 8), F.clamp(ab[1] + ab[3] / 2, hit.fy - 34, hit.fy));
}
function ring(e, F, L, x, y) {
  if (e.still > 0) { e.fx.push({ k: 'ting', x, y, t: 0, dull: 1 }); F.sfx('clank'); F.number(x, y - 10, 'NO', '#8f98b5'); F.debris(x, y, 2, [BOARDS[0], BRASS[0]]); return; }   // the brass is sung still: it will not ring yet
  L.hum = e.p2 ? 210 : 270; e.fx.push({ k: 'ting', x, y, t: 0 }); F.sfx('anvil'); F.freeze(2); F.debris(x, y, 3, BRASS);
  if (e.legs.every((q) => q.hum > 0)) discord(e, F, false);
}
function discord(e, F, own, clip = 'discord') {
  if (e.leg && e.leg.up) e.leg.up = 0; if (e.score && !e.score.end) shut(e); e.fx = e.fx.filter((f) => f.k !== 'mark' && f.k !== 'puff'); e.flr = 0; e.vx = 0; e.harmless = true; e.loud = clip === 'discord'; e.len = e.p2 ? 125 : 165;
  go(e, F, 'discord', clip); for (const L of e.legs) { L.hum = e.loud ? 2 : 0; L.step = 0; }
  F.shake(10); F.freeze(8); if (e.loud) { e.fx.push({ k: 'ring', x: e.x, y: e.by, t: 0 }); F.sfx('toll'); F.sfx('groan'); F.debris(e.x, e.by, 10, RING); }
  if (own) { const d = Math.min(e.hp - 1, Math.round(e.hpMax * 0.05)); if (d > 0) { e.hp -= d; F.number(e.x, e.by - RV - 8, d, '#ffd84a', true); } e.flash = 6; F.debris(e.x, e.by, 10, GLASS); }
}
// THE FLARE: the pan of coals under the belly is tipped on whoever lingers there (only as it walks: never on top of something else it is doing)
function coals(e, F, floor) {
  const p = F.p, under = Math.abs(p.x - e.x) < 24 && p.y > e.by + 46 && e.state !== 'set' && e.state !== 'stamp';
  if (e.flrCd > 0) e.flrCd--;
  if (e.flr > 0) { e.flr++; if (e.flr === 27) { F.sfx('hiss'); F.shake(3); } if (e.flr > 30 && e.flr < 58) { hitBox(F, e, [e.x - 16, e.by + 58, 32, floor - e.by - 58], Math.round(F.st(e).atk * DMG.flare)); if (e.flr % 5 === 0) F.debris(e.x + F.rnd(-12, 12), floor - 3, 1, EMBER); } if (e.flr > 61) { e.flr = 0; e.flrCd = 150; e.under = 0; e.pw = -e.face * 28; e.pv = 0; if (e.state === 'walk') show(e, F, 'idle', false); } return; }
  e.under = under ? e.under + 1 : Math.max(0, e.under - 2);
  if (e.under > 44 && e.flrCd <= 0 && e.sink < 12 && e.state === 'walk') { e.flr = 1; F.sfx('tick'); F.sfx('candle'); }
}
// the pan swings from its hook as a weight on a chain does, by how the hook is thrown about (pw: how far out, deg, toward +x)
function swing(e, F) {
  const h = pt(e, F, 'hook', [0, 44])[0], v = F.clamp(h - e.hx, -5, 5), a = (v - e.hv) * 0.3; e.hx = h; e.hv += a;
  if (e.flr > 0) { const to = -e.face * 28; e.pw += (to - e.pw) * 0.3; if (e.flr > 9 && e.flr < 20) e.pw = to + ((e.t >> 1) & 1 ? 2.6 : -2.6); e.pv = 0; return; }
  e.pv += -0.03 * e.pw - 0.045 * e.pv - a * 5.5; e.pw = F.clamp(e.pw + e.pv, -30, 30);
}
const LIP = [4, 17], lip = (e, F) => { const h = pt(e, F, 'hook', [0, 44]); return [h[0] + e.face * LIP[0], h[1] + LIP[1]]; };
function coalpan(ctx, e, F, cx, cy) {
  const h = pt(e, F, 'hook', [0, 44]), f = e.flr, b = (e.t >> 3) & 1 ? 'b' : '', hot = f > 0 || e.state === 'spit' || e.state === 'spat' ? 2 : e.state === 'discord' ? 0 : 1;
  const n = f > 20 ? 'tip_' + (f < 23 || f > 60 ? 0 : f < 26 || f > 58 ? 1 : 2) + b : `pan${hot}_${Math.round((F.clamp(-e.face * e.pw, -30, 30) + 30) / 5)}${hot ? b : ''}`; still(ctx, e, F, n, h[0] - cx, h[1] - cy, e.face < 0);
}
// the spit: where each of them is meant for, a man on the move led (he sees it on the boards; it is settled when the horn goes)
function aims(e, F) {
  const p = F.p, n = e.p2 ? 5 : 3, mx = e.x + e.face * 100, toG = Math.sign(e.x - p.x) || 1; let ahead = F.clamp((p.vx || 0) * F.clamp(Math.abs(p.x - mx) / 3.2, 40, 64) * 0.7, -70, 70);
  if (p.atk && p.onGround) ahead = 0; else if (ahead * toG > 0) ahead = toG * Math.min(Math.abs(ahead), Math.max(0, Math.abs(e.x - p.x) - 46));   // (where he stands to swing, and one closing on the glass stops at it)
  for (let i = 0; i < n; i++) { const to = p.x + ahead + (i - (n - 1) / 2) * 46 + (i === (n - 1) / 2 ? 0 : e.jit[i]), m = e.aim[i] || (e.aim[i] = { x: to, t: 0 }); m.x += (to - m.x) * 0.4; m.at = flight(F, mx, e.base - 70, m.x, e.base + HIGH); }   // (the middle one true)
}
// how it is thrown to come down there, and what it comes down on
const flight = (F, mx, my, x, floor) => { const T = F.clamp(Math.abs(x - mx) / 3.2, 40, 64), g = 0.16, vx = (x - mx) / T, vy = (floor - 4 - my - 0.5 * g * T * T) / T; return [...down(F, mx, my, vx, vy, g), vx, vy, g]; };
const down = (F, x, y, vx, vy, g) => { for (let t = 1; t < 200; t++) { vy += g; x += vx; y += vy; if (vy > 0) { const f = F.floorAt(x, y, y + vy + 1); if (f !== null) return [x, f, t]; } } return [x, y, 60]; };
// a glob lobbed out of the horn: drawn at the heading it flies; it lands on any boards and leaves a burning puddle
function lob(e, F, x, y, vx, vy, g) {
  F.shoot(e, { x, y, vx, vy, g, r: 5, dmg: Math.round(F.st(e).atk * DMG.glob), life: 200, own: true,
    think(s, F2) { if (s.vy > 0) { const f = F2.floorAt(s.x, s.y, s.y + s.vy + 1); if (f !== null) { s.y = f; s.dead = true; } } },
    onEnd(s, F2) { const f = F2.floorAt(s.x, s.y - 12, s.y + 24); F2.debris(s.x, s.y - 2, 5, LIQ); F2.sfx('squelch'); if (f !== null) e.pud.push({ x: s.x, y: f, i: F2.irnd(0, 2), t: 0, life: 100 }); },
    draw: (ctx, s, sx, sy) => still(ctx, e, F, 'glob_' + idx(s.vx, s.vy, 16), sx, sy) });
}
// the chorus: three rings on the boards round him, the pillars go up out of them
function marks(e, F) {
  const p = F.p, G = F.G, floor = G.rh - 2 * TILE, d = F.rnd(70, 84);
  for (const x of [p.x, p.x - d, p.x + d]) if (x > 6 * TILE && x < G.rw - 6 * TILE) e.fx.push({ k: 'mark', x, y: floor });
}
function effects(e, F, floor) {
  // a puddle that burns him is spent on him, and goes out
  for (const f of e.pud) { f.t++; if (!f.harmless && f.t > 6 && f.t < f.life - 20 && hitBox(F, e, [f.x - 12 - f.i * 3, f.y - 5, 24 + f.i * 6, 5], Math.round(F.st(e).atk * DMG.puddle))) f.life = Math.min(f.life, f.t + 24); if (f.t % 40 === 0 && f.t < f.life - 30) F.debris(f.x, f.y - 2, 1, LIQ); }
  if (e.pud.some((f) => f.t > f.life)) e.pud = e.pud.filter((f) => f.t <= f.life);
  if (e.score && e.score.end && ++e.score.end > 15) e.score = null;
  const add = []; let dead = false; const off = (f) => { f.dead = dead = true; };
  for (const f of e.fx) {
    if (f.k === 'mark') continue; if (f.k !== 'drip') f.t++;
    if (f.k === 'drip') { f.vy = Math.min(5, f.vy + 0.25); f.y += f.vy; if (f.y >= floor - 1) { off(f); if (!e.dying) e.pud.push({ x: f.x, y: floor, i: 0, t: 0, life: 110 }); } }
    else if (f.k === 'shard') { f.vy += 0.2; f.x += f.vx; f.y += f.vy; if (f.y > floor - 3) { f.y = floor - 3; if (Math.abs(f.vy) > 1.2) F.sfx('tick'); f.vx *= 0.6; f.vy *= -0.3; if (Math.abs(f.vy) < 0.5) f.lie = true; } if (f.t > 150 + f.a * 9) off(f); }
    else if (f.k === 'drop') { f.vy += 0.25; f.x += f.vx; f.y += f.vy; if (f.y > floor - 7) { off(f); F.sfx(f.hi ? 'ting' : 'clank'); F.debris(f.x, floor - 5, 4, f.hi ? GLASS : BRASS); } }
    else if (f.k === 'home') { const tx = f.L.fx, ty = f.L.fy - 24, d = Math.hypot(tx - f.x, ty - f.y) || 1, v = Math.min(9, 3 + f.t * 0.5); if (d <= v + 4 || f.t > 70) { off(f); if (!QUIET[e.state]) ring(e, F, f.L, tx, ty); } else { f.vx = ((tx - f.x) / d) * v; f.x += f.vx; f.y += ((ty - f.y) / d) * v; } }
    else if (f.k === 'pass') { f.x += f.vx; if (f.t > 300 || f.x < -60 || f.x > F.G.rw + 60) off(f); }
    else if (f.t > ({ wisp: f.n, puff: 7, splash: 26, planks: 22, ting: f.dull ? 16 : 6, ring: 14 }[f.k] ?? 60)) off(f);
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead); if (add.length) e.fx.push(...add);
}
function bits(ctx, e, F, cx, cy) {
  for (const f of e.fx) {
    const x = f.x - cx, y = f.y - cy, X = Math.round(x), Y = Math.round(y);
    if (f.k === 'drip') { ctx.fillStyle = LIQ[0]; ctx.fillRect(X - 1, Y, 4, 5); ctx.fillStyle = LIQ[2]; ctx.fillRect(X, Y, 2, 4); ctx.fillStyle = LIQ[3]; ctx.fillRect(X, Y + 1, 1, 2); }
    else if (f.k === 'shard') still(ctx, e, F, (f.s ? 'sliver_' : 'shard_') + (f.lie ? f.a & 4 : (f.a + (f.t >> 2) * f.sp) & 7), x, y);
    else if (f.k === 'drop') still(ctx, e, F, (f.hi ? 'high_' : 'low_') + (1 + ((f.t >> 3) & 1)), x, y, f.d < 0);
    else if (f.k === 'pass' || f.k === 'home') blown(ctx, e, F, f, x, y);
    else if (f.k === 'splash') still(ctx, e, F, 'splash_' + (f.t < 6 ? 0 : f.t < 17 ? 1 : 2), x, y);
    else if (f.k === 'planks') { if (f.t < 14 || (f.t >> 1) & 1) still(ctx, e, F, 'planks_3', x, y); }
    else if (f.k === 'puff') still(ctx, e, F, 'puff_' + (f.t > 3 ? 1 : 0), x, y, f.d < 0);
    else if (f.k === 'ting') still(ctx, e, F, f.dull || f.t < 3 ? 'ting_0' : 'ting_1', x, y);
    else if (f.k === 'ring') still(ctx, e, F, 'ring_' + Math.min(2, Math.floor(f.t / 5)), x, y);
    else if (f.k === 'wisp') { const u = (f.t / f.n) ** 1.6; still(ctx, e, F, 'wisp_' + f.i, f.x0 + (f.x1 - f.x0) * u - cx, f.y0 + (f.y1 - f.y0) * u * u - cy, f.x1 > f.x0); }
  }
}

// ---------------------------------------------------------------- after it: the glass gone, the organ on the boards, and the three of them out of it at last
// was: he has come back to the room, and it is all as it was left
const splay = (L, u) => (L.side ? L.side * (72 + 76 * u) : 20 + 66 * u);   // how far out its paws have slid as the collar comes down (u: 1 on the boards)
function ruin(e, F, floor, was = false) {
  const G = F.G, d = e.face, spot = (x) => F.clamp(x, 6 * TILE, G.rw - 6 * TILE), one = (k, x, y, vx, to) => ({ k, x: e.x + d * x, y: was ? floor : e.by + y, vx: d * vx, vy: 0, st: was ? 'stay' : 'hang', t: 0, f: d, to: spot(e.x + d * to), h: 0 });
  e.rem = { t: 0, v: 0, x: e.x, organ: { x: e.x + d * (was ? 132 : 0), y: was ? floor : e.by - 42, vx: d * 2.5, vy: -3.6, s: was ? 6 : 0, t: 0 }, pan: { x: e.x + d * (was ? -66 : 0), y: was ? floor : e.by + 66, vx: -d * 1.5, vy: -0.6, on: was }, L: [one('B', -20, 41, -1.5, -122), one('T', 3, 31, 0.6, 34), one('S', 23, 37, 1.7, 80)] };
  if (was) { for (const q of e.rem.L) q.x = q.to; return; }
  e.jolt = 0; e.ox = 0; F.shake(16); F.freeze(6); F.sfx('smash'); F.sfx('squelch'); F.sfx('door');
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, v = F.rnd(3.4, 7.4); e.fx.push({ k: 'shard', s: i % 3 ? 1 : 0, a: F.irnd(0, 7), sp: F.rnd() < 0.5 ? 1 : 7, x: e.x + Math.cos(a) * 40, y: e.by + Math.sin(a) * 36, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.4, t: 0 }); }
  e.fx.push({ k: 'splash', x: e.x, y: floor, t: 0 }); for (const [x, i] of [[0, 2], [-36, 1], [40, 2], [-74, 0], [82, 1]]) e.pud.push({ x: e.x + x, y: floor, i, t: 0, life: 400, harmless: true }); F.debris(e.x, e.by, 16, LIQ);
}
const POSE = { hang: (q) => 'hang_' + (q.t < 7 ? 0 : 1), fall: (q) => 'fall_' + (q.vy < 2.6 ? 0 : 1), flop: () => 'flop_0', sit: (q) => 'sit_' + ((q.t >> 4) & 1), up: (q) => 'up_' + (q.t % 170 > 163 || (q.t > 8 && q.t < 14) ? 1 : 0), gape: () => 'gape_0', joy: (q) => 'joy_' + ((q.t >> 3) & 1), bow: (q) => 'bow_' + (q.t < 8 || q.t > 38 ? 0 : 1), go: (q) => 'go_' + ((q.t >> 3) & 3), sing: (q) => 'sing_' + (q.m ? 1 : 0) };
const NEXT = { sit: [40, 'up'], up: [24, 'gape'], gape: [52, 'joy'], joy: [56, 'bow'], bow: [46, 'go'] };
function after(e, F, floor) {
  const R = e.rem, O = R.organ, p = F.p; R.t++; if (R.t === 118 && !e.beaten) F.lordFalls({ area: e.area, x: e.x, y: floor + 40 });   // (once they have picked themselves up)
  // the organ: over it goes and on to its corner; it jumps once, rocks back, and lies there with the wind going out of it
  O.t++; const land = (n, k) => { O.y = floor; O.s = n; O.t = 0; F.shake(k); F.sfx('clang'); F.spawnFx('dust', O.x - 40, floor); F.spawnFx('dust', O.x + 44, floor); F.debris(O.x + e.face * 30, floor - 4, k, BRASS); };
  if (O.s < 3) { O.vy += 0.26; O.x += O.vx; O.y += O.vy; O.s = O.vy < -1 ? 0 : O.vy < 2.4 ? 1 : 2; if (O.y >= floor) land(3, 9); }
  else if (O.s === 3) { if (O.t > 4) { O.s = 4; O.vy = -2.3; } }
  else if (O.s === 4) { O.vy += 0.26; O.x += O.vx * 0.45; O.y += O.vy; if (O.y >= floor) land(5, 5); }
  else if (O.s === 5 && O.t > 7) { O.s = 6; O.t = 0; F.sfx('raspberry'); F.spawnFx('dust', O.x - e.face * 60, floor); }
  const U = R.pan; if (!U.on) { U.vy += 0.26; U.x += U.vx; U.y += U.vy; if (U.y >= floor) { U.y = floor; if (U.vy > 2) { U.vy *= -0.36; U.vx *= 0.7; F.sfx('clank'); F.debris(U.x, floor - 4, 6, EMBER); } else U.on = true; } }
  // they sing when he has been there a while: nobody asked them to
  const song = R.t % 1500, near = Math.abs(p.x - R.x) < 260 && R.L.every((q) => q.st === 'stay' || q.st === 'sing');
  if (near && song === 700) for (const q of R.L) { q.st = 'sing'; q.t = 0; q.f = Math.sign(p.x - q.x) || 1; }
  R.L.forEach((q, i) => {
    q.t++; const see = () => { if (Math.abs(p.x - q.x) > 12) q.f = Math.sign(p.x - q.x); };
    if (q.st === 'hang') { if (q.t > 13 + i * 2) { q.st = 'fall'; q.t = 0; if (!i) F.sfx('gasp'); } return; }   // the glass has gone and they have not noticed; they look down
    if (q.st === 'fall') { q.vy += 0.26; q.x += q.vx; q.y += q.vy; if (q.y >= floor) { q.y = floor; q.st = 'flop'; q.t = 0; F.sfx('squelch'); F.shake(2); F.debris(q.x, floor - 3, 5, LIQ); F.spawnFx('dust', q.x, floor); } return; }
    if (q.st === 'flop') { q.h = q.t < 12 ? Math.max(0, Math.sin((q.t / 12) * Math.PI)) * 5 : 0; if (q.t > 24 + i * 8) { q.st = 'sit'; q.t = -i * 6; q.h = 0; } return; }
    if (q.st === 'gape') { const o = R.L[(i + (q.t < 26 ? 1 : 2)) % 3]; q.f = Math.sign(o.x - q.x) || 1; }
    if (q.st === 'joy') { q.h = Math.abs(Math.sin((q.t * Math.PI) / 16)) * 5; if (q.t === 1 && !i) F.sfx('choir'); } else q.h = 0;
    if (q.st === 'bow' && q.t === 1) see();
    if (q.st === 'go') { const d = q.to - q.x; if (Math.abs(d) < 1) { q.st = 'stay'; q.t = i * 50; } else { q.f = Math.sign(d); q.x += q.f * Math.min(0.55, Math.abs(d)); } }
    if (q.st === 'stay' && q.t % 40 === 0 && Math.abs(p.x - q.x) < 240) see();
    if (q.st === 'sing') { const b = Math.floor(q.t / 18); q.m = b % 3 === i || b > 8; if (q.t % 18 === 0 && b % 3 === i && b <= 8) F.sfx('sing' + i); if (q.t === 164 && !i) F.sfx('choir'); if (q.t > 210) { q.st = 'bow2'; q.t = 0; } }
    if (q.st === 'bow2' && q.t > 46) { q.st = 'stay'; q.t = i * 50; }
    const n = NEXT[q.st]; if (n && q.t > n[0] + i * 4) { q.st = n[1]; q.t = 0; }
  });
}
function left(ctx, e, F, cx, cy) {
  const R = e.rem, O = R.organ, G = F.G, floor = G.rh - 2 * TILE, put = (n, x, y, f) => still(ctx, e, F, n, x - cx, y - cy, f);
  for (const f of e.pud) if (!e.dead) put('pud_' + f.i + ((f.t >> 3) & 1 ? 'b' : ''), f.x, f.y);
  leg(ctx, e, F, e.legs[0], cx, cy); put('wreck', e.x, e.by, e.face < 0); leg(ctx, e, F, e.legs[1], cx, cy); leg(ctx, e, F, e.legs[2], cx, cy);
  put('panlie', R.pan.x, R.pan.y, e.face < 0); put('organ_' + O.s, O.x, O.y, e.face < 0);
  for (const q of R.L) put(`${q.k}_${(POSE[q.st === 'stay' ? 'up' : q.st === 'bow2' ? 'bow' : q.st] || POSE.up)(q)}`, q.x, q.y - q.h, q.f < 0);
  if (!e.dead) bits(ctx, e, F, cx, cy);
}
