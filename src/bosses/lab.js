// The boss of lab: The Homunculus Choir.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/lab.mjs -> atlas boss_lab.
//
// A cucurbit of green glass the size of a cart walks the laboratory on three bronze legs; three homunculi hang in its
// liquor and sing through the horn on its helm. Its body (the glass) is what a blade can hurt, and it is carried high:
// the legs are brass, and a blade only rings off them. The legs are a puppet (the feet keep their place on the boards
// and step one at a time; the glass rocks, dips and jolts over them), the body a set of baked poses.
//   THE NOTE      the Bass comes to the glass, the vessel rocks back and then pitches forward with the horn hooked down
//                 at the boards and kindled: rings of sound run along the floor (jump them)
//   THE DESCANT   the Soprano comes to the glass, the vessel dips and then stretches up with the horn thrust out level:
//                 hoops of sound fly at a standing man's chest (crouch or slide under them). A song's notes reach him a
//                 beat apart (40 ticks whole, 34 cracked), so a jump lands before the next note is on him; a note that
//                 lands on him carries the rest of its song past him. It sings at no man nearer than 140 px (a note
//                 would be on him before he saw it go): it backs off him first, up to a second and a half, and sings as
//                 soon as it has its distance; if he follows, it spits instead
//   THE SPIT      the coals blaze, the liquor boils up the neck and a swelling climbs the lifted beak; then the whole
//                 glass snaps forward and lobs globs of the liquor where he will be (a man on the move is led, one
//                 closing on the glass is met where he stops to swing, one swinging where he stands) that burn
//                 where they land and leave burning puddles (a puddle that burns him is spent and goes out). With him
//                 underfoot it first shuffles back off him
//   THE STAMP     near it, it leans its weight off one leg, lifts it high and follows you with it, trembling; then the
//                 foot stops (the crimson rim) and hangs a moment, and comes down where it stopped: keep moving while it
//                 follows (cracked it stamps more often, but the foot follows and hangs as long). Braced low on the foot
//                 it has set, the glass is struck square (half a blow). His own swung blade skating on the singing glass
//                 stings it: each skate brings the next stamp two-thirds of a second sooner (a burn, a spell, a thrown
//                 blade or a familiar does not), so a man who stands and hacks at the glass is stamped
//   THE FLARE     linger under its belly and the pan of coals hung there spits sparks, then lets go a jet of fire
//                 straight down onto the boards: the way under it is a way through, not a place to stand
//   THE DISCORD   (its own) a blow on a leg does no harm, but the brass RINGS, and goes on ringing for a few seconds
//                 (rings of his blade's blue round the shin, dying away; the three clap their hands to their heads).
//                 Set all three legs ringing at once (the third is behind the other two: the way to it is under the
//                 belly) and the discord drowns the song: whatever it was doing stops, the horn falls, and it hangs
//                 slumped low on its legs with the three floating senseless, the glass in reach of a standing man,
//                 until they come to and scream it upright. The brass will not ring again for a while after (a blow
//                 on it then clanks dull: a grey NO at the shin).
// At half its life the glass cracks and they shriek. It moves and sings faster, it leaks (burning drips fall from the
// crack wherever it walks, so the boards under it burn), every song is a CANON (three notes, high and low in turn, the
// horn whipped from one to the other: jump, duck, jump), and they learn
//   THE CHORUS    arms up, eyes lit, the horn straight up; rings glow on the boards under you and a stride to either
//                 side, then pillars of sound go up. It will not sing them with you underfoot, but stand a stride off
//                 and one of its own pillars comes up under its belly: the glass rings with it, cracks a little more,
//                 and it is the discord again
// It dies with the cracks running all over it: it thrashes in its collar and blazes white, the glass bursts, the helm
// drops, the three slide out onto the boards and melt, and the legs fold under the empty collar.
// THE GLASS IS THICK. While the three sing, a blade only skates on the cucurbit: a fifth of the blow (a grey number, a
// chip of glass, no flash, no blood, and never the last of its life). Braced low on a foot it has just set down after a
// stamp, it is struck square: half. Only in the discord, the song drowned, does a blade bite the glass in full: the
// discord is where the fight is won. There is no touch: the way between the legs and under the belly is open, and what
// stands there is met by the stamp (anywhere in a leg's reach), the flare (under the pan) and the spit. It starts nothing
// new while a note, a glob or a token of the house's volley is still on its way to him (a second and a half at most), nor
// while the house's guard (Glass reflux, pose `recover`) is up.
// Its numbers at the lab (depth 10: hp 3080, atk 41) on the hero of that depth (130 life, 20 armour, a blade of 41):
// stamp 21, its shock 13, a note 19, a glob 15, a puddle 3, the flare 23, a pillar 24, a token of the answer 13; no five
// of them end him. His blade on the glass: 8 singing, 20 braced, 40 in the discord.
const TILE = 16;
// the rig, as tools/art/bosses/lab.mjs draws it
const THIGH = 58, SHIN = 66, NA = 64, STEP = (Math.PI * 2) / NA, RB = 46, RV = 41, ANKLE = 10, STRIDE = 34;
const LEGS = [{ k: 'mid', side: 0, far: true }, { k: 'a', side: -1 }, { k: 'b', side: 1 }];   // the far leg first: it is drawn behind the glass
const name = (s, n) => Array.from({ length: n }, (_, i) => s + i);
const TH = name('thigh_', NA), SH = name('shin_', NA), THF = name('thighF_', NA), SHF = name('shinF_', NA);
const GLOB = name('glob_', 16).map((n) => [n]), WAVE = name('wave_', 3), HOOP = name('hoop_', 3), SHARD = name('shard_', 8), PIL = name('pillar_', 4);
const idx = (dx, dy, n) => ((Math.round(Math.atan2(dx, dy) / ((Math.PI * 2) / n)) % n) + n) % n;   // dir(): 0 down, n/4 forward
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.72 : 1));
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const LIQ = ['#2a6a34', '#4c923c', '#8cbc4c', '#d0e888'], GLASS = ['#3a7a86', '#76b2b0', '#c8ecdc'], BRASS = ['#6b4421', '#b58d3e', '#dcbf6c'], EMBER = ['#c83a0c', '#f47a18', '#ffc23c'], RING = ['#8fb4ee', '#cfeeff', '#ffffff'];
const CANON = [['lo', 'hi', 'lo'], ['hi', 'lo', 'hi'], ['lo', 'lo', 'hi'], ['hi', 'hi', 'lo']];
const SINK = { sing: 4, descant: -5, spit: 8, spat: -5, lift: 5, set: 26, chorus: -4, discord: 40 };
const QUIET = { shriek: 1, discord: 1, rouse: 1, death: 1 };   // states in which the legs will not be rung, nor the coals flare
// its blows, as shares of its attack; and what reaches the glass of a blade's blow (singing; braced on a set foot; in the discord)
const DMG = { stamp: 1.0, shock: 0.8, note: 0.95, glob: 0.85, puddle: 0.55, flare: 1.05, pillar: 1.07 };
const SKATE = 0.2, SQUARE = 0.5, AIR = 90, AFTER = 90, BEAT = [40, 34];   // ticks between the notes of a song (whole, cracked)
const SPUR = 40, SONG = 140;   // his blade skating on the glass brings its next stamp this much sooner; it sings at no man nearer than SONG (it backs off to it, 90 ticks at most)
// what of its own is still on its way to Straker: a token of the house's volley, a glob not yet down, a note not yet past him
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && (s.token || s.g || ((F.p.x - s.x) * s.vx > 0 && Math.abs(F.p.x - s.x) < 320)));
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); };

export default {
  area: 'lab', id: 'lab', name: 'The Homunculus Choir',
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
    e.hipH = Math.min(92, floor - 24 - 2 * TILE - 108); e.bx = e.x; e.ox = 0; e.oxT = 0; e.base = e.by = floor - e.hipH - 24; e.sink = 0; e.jolt = 0; e.face = -1; e.vx = 0;
    e.legs = LEGS.map((d) => ({ ...d, fx: e.bx + restOf(e, d), fy: floor - ANKLE, up: 0, step: 0, from: 0, to: 0, hum: 0 }));
    e.fx = []; e.pud = []; e.state = 'walk'; e.cd = 60; e.pick = 0; e.scd = 0; e.mouth = null; e.box = [0, 0, 0, 0]; e.leak = 60; e.still = 0; e.under = 0; e.flr = 0; e.flrCd = 0; e.landT = 0; e.hiRun = 0;
    F.anim(e, 'idle'); place(e); for (const L of e.legs) solve(e, L);
  },

  think(e, F) {
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE, M = e.mouth || (e.mouth = F.an({ atlas: e.atlas, kind: e.kind, anim: 'mouth' })) || { spit: [70, -100], song: [64, -20], descant: [96, -60] };
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'walk' || e.state === 'hurt')) { e.p2 = true; go(e, F, 'shriek'); F.sfx('groan'); }
    const dx = p.x - e.bx, ad = Math.abs(dx), sp = e.p2 ? 1.25 : 0.9, lo = 21 * TILE, hi = G.rw - 21 * TILE, fin = F.done(e), fr = F.frame(e), first = fr !== e.lf || e.anim !== e.la; e.lf = fr; e.la = e.anim;
    let want = 0; e.n++; e.oxT = 0;
    switch (e.state) {
      case 'hurt': if (fin) rest(e, F, 0, e.cd); break;
      case 'recover': if (fin) rest(e, F, e.after); break;
      case 'walk': {
        if (ad > 20) e.face = Math.sign(dx);
        // it keeps a few strides off him to sing and spit; up close it stamps
        const keep = 170; want = ad > keep + 40 ? Math.sign(dx) : (ad < keep - 60 && e.scd > 0) || e.shy > 0 ? -Math.sign(dx) : 0;
        if (e.shy > 0) { want *= 1.5; e.shy--; if (e.shyNote && ad >= SONG) { e.shy = 0; e.cd = Math.min(e.cd, 1); } }   // (backing off to sing, it sings as soon as it has its distance)
        if (e.scd > 0) e.scd--;
        if (e.cd <= 1 && (guarded(e) || aloft(e, F)) && (e.air = (e.air || 0) + 1) < AIR) e.cd = 1;   // one thing to read at a time
        else if (--e.cd <= 0) {
          e.air = 0;
          if (ad < 150 && e.scd <= 0) { e.leg = e.legs[dx > 0 ? 2 : 1]; if (e.leg.step) { e.leg.fx = e.leg.to; e.leg.step = 0; } e.leg.up = 1; go(e, F, 'lift', e.leg.side === e.face ? 'liftF' : 'liftB'); e.scd = T2(e, 180); F.sfx('groan'); }
          else { const cyc = e.p2 ? ['note', 'spit', 'chorus', 'spit', 'note', 'chorus'] : ['note', 'spit']; let k = cyc[e.pick++ % cyc.length];
            if (((k === 'note' && ad < SONG) || (k === 'spit' && ad < 90)) && !e.shied) { const n = k === 'note' ? 90 : 50; e.shied = true; e.shyNote = k === 'note'; e.shy = n; e.cd = n; e.pick--; break; }   // too near to sing to, or underfoot: it backs off him first
            e.shied = false; if ((k === 'chorus' && ad < 60) || (k === 'note' && ad < SONG)) k = 'spit';   // and if he has followed, the beak spits down on him (a note would be on him before he saw it go)
            if (k === 'note') { e.song = (e.song || 0) + 1; e.plan = e.p2 ? F.pickOf(CANON) : (e.hiRun < 2 && (e.hiRun <= -2 || F.rnd() < 0.5) ? ['hi', 'hi'] : ['lo', 'lo']); e.hiRun = e.plan[0] === 'hi' ? Math.max(1, e.hiRun + 1) : Math.min(-1, e.hiRun - 1); k = e.plan[0] === 'hi' ? 'descant' : 'sing'; }
            go(e, F, k); F.sfx(k === 'spit' ? 'squelch' : k === 'chorus' ? 'rise' : 'groan'); if (k === 'chorus') marks(e, F); }
        }
        break; }
      // ---- the note and the descant: one tell each; then the notes of the plan, a puff of sound from the horn to where each sets off
      case 'sing': case 'descant': if (fin) { go(e, F, 'song', e.plan[0] === 'hi' ? 'descantSong' : 'song'); e.ni = 0; e.n = BEAT[e.p2 ? 1 : 0] - 6; } break;
      case 'song': {
        // the notes reach him a beat apart (time for a jump to land and a crouch or a second jump to be set): a hoop sets off
        // further out than a ring, so after a ring it is let go that much later, and a ring after a hoop that much sooner
        const now = e.plan[e.ni], prv = e.plan[e.ni - 1], lead = Math.round(((M.descant[0] + 26) - (M.song[0] + 6)) / (e.p2 ? 3.6 : 3));
        const every = BEAT[e.p2 ? 1 : 0] + (prv === 'lo' && now === 'hi' ? lead : prv === 'hi' && now === 'lo' ? -lead : 0);
        if (fin && (e.anim === 'canonUp' || e.anim === 'canonDown')) F.anim(e, now === 'hi' ? 'descantSong' : 'song');
        if (now && e.n >= every) { e.n = 0; const m = now === 'hi' ? M.descant : M.song, x0 = e.x + e.face * m[0], y0 = e.by + m[1];
          e.fx.push({ k: 'puff', hi: now === 'hi', x0, y0, x1: x0 + e.face * (now === 'hi' ? 26 : 6), y1: now === 'hi' ? floor - 50 : floor - 16, t: 0, d: e.face, song: e.song }); F.sfx('cast'); F.shake(3);
          const nx = e.plan[++e.ni]; if (nx && nx !== now) F.anim(e, nx === 'hi' ? 'canonUp' : 'canonDown', true); }
        if (!now && e.n > 14) recover(e, F, 30);
        break; }
      // ---- the spit
      case 'spit': if (fin) { go(e, F, 'spat'); e.vx = -e.face * 1.6; e.jolt = -4; } break;
      case 'spat':
        if (first && fr === 0) { const mx = e.x + e.face * M.spit[0], my = e.by + M.spit[1], n = e.p2 ? 5 : 3;
          let ahead = F.clamp((p.vx || 0) * F.clamp(Math.abs(p.x - mx) / 3.2, 40, 64) * 0.7, -70, 70);   // it spits where a man on the move will be:
          const toG = Math.sign(e.x - p.x) || 1; if (p.atk && p.onGround) ahead = 0; else if (ahead * toG > 0) ahead = toG * Math.min(Math.abs(ahead), Math.max(0, Math.abs(e.x - p.x) - 46));   // (where he stands to swing, and one closing on the glass stops at it)
          for (let i = 0; i < n; i++) { const mid = i === (n - 1) / 2, tx = p.x + ahead + (i - (n - 1) / 2) * 46 + (mid ? 0 : F.rnd(-6, 6)), T = F.clamp(Math.abs(tx - mx) / 3.2, 40, 64), g = 0.16, ty = floor - 4;   // (the middle one true)
            lob(e, F, mx, my, (tx - mx) / T, (ty - my - 0.5 * g * T * T) / T, g); }
          F.sfx('shot'); F.debris(mx, my, 4, LIQ); }
        if (fin) rest(e, F, 36); break;
      // ---- the stamp: the leg up and following him, then down
      case 'lift': {
        const L = e.leg, track = 24, hold = 18;   // (cracked, it stamps more often, but the foot follows and hangs as long)
        e.oxT = -L.side * 8;
        const tx = F.clamp(p.x, Math.min(e.bx + L.side * 24, e.bx + L.side * 130), Math.max(e.bx + L.side * 24, e.bx + L.side * 130)), ty = e.by + 8;
        if (e.n <= track) { L.fx += (tx - L.fx) * 0.12; L.fy += (ty - L.fy) * 0.15; L.fx += Math.sin(e.n * 1.3) * 0.8; }
        if (e.n === track) { F.sfx('tick'); F.telegraph(e, 'heavy', hold + 4, { hold: false }); }
        if (e.n > track + hold) { e.state = 'stamp'; L.vy = 2; F.sfx('swingHeavy'); }
        break; }
      case 'stamp': {
        const L = e.leg; L.vy = Math.min(14, L.vy + 2.4); L.fy += L.vy; const gy = floor - ANKLE;
        hitBox(F, e, [L.fx - 18, L.fy - 6, 36, 22], Math.round(F.st(e).atk * DMG.stamp));
        if (L.fy >= gy) { L.fy = gy; L.up = 0; go(e, F, 'set', 'brace'); e.jolt = 5; F.shake(9); F.sfx('thud'); F.spawnFx('dust', L.fx - 12, floor); F.spawnFx('dust', L.fx + 12, floor); F.debris(L.fx, floor - 2, 6, ['#45271a', '#653c22', '#8f662a']);
          hitBox(F, e, [L.fx - 28, floor - 16, 56, 16], Math.round(F.st(e).atk * DMG.shock)); }
        break; }
      case 'set': if (e.n > T2(e, 50)) { e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); rest(e, F, 24); } break;
      // ---- phase two
      case 'shriek':
        if (first && fr === 1 && e.anim === 'shriek') { e.crk = true; F.shake(8); F.freeze(5); F.sfx('gore'); F.debris(e.x - e.face * 22, e.by + 2, 14, GLASS); }
        if (fin && e.anim === 'shriek') F.anim(e, 'shriekLoop'); if (e.n % 12 === 0) F.shake(4); if (e.n > 50) rest(e, F, 20); break;
      case 'chorus': {
        const fuse = T2(e, 56); if (fin && e.anim === 'chorus') F.anim(e, 'chorusLoop');
        if (e.n === fuse) { F.shake(6); F.sfx('rise'); }
        if (e.n === fuse + 4 && e.fx.some((f) => f.k === 'mark' && Math.abs(f.x - e.x) < 34)) { discord(e, F, true); break; }   // its own pillar, under its own glass
        for (const f of e.fx) if (f.k === 'mark' && e.n >= fuse + 4 && e.n < fuse + 34) hitBox(F, e, [f.x - 13, f.y - 200, 26, 200], Math.round(F.st(e).atk * DMG.pillar));
        if (e.n > fuse + 40) { e.fx = e.fx.filter((f) => f.k !== 'mark'); recover(e, F, 36); }
        break; }
      // ---- the discord: slumped and senseless, then roused
      case 'discord':
        if (fin && e.anim === 'discord') F.anim(e, 'discordLoop'); for (const L of e.legs) L.hum = 2;
        if (e.n % 20 === 0) F.debris(e.x + F.rnd(-30, 30), e.by - 30, 1, RING);
        if (e.n > (e.p2 ? 125 : 165)) { go(e, F, 'rouse'); F.sfx('groan'); }
        break;
      case 'rouse': if (first && fr === 1) { F.shake(5); F.sfx('rise'); } if (fin) { e.harmless = false; e.still = 300; e.replyAt = Math.max(e.replyAt || 0, e.t + AFTER); for (const L of e.legs) L.hum = 0; rest(e, F, 16); } break;
    }
    if (e.landT > 0) e.landT--; if (e.still > 0) e.still--;
    // the body walks; the feet follow it a step at a time. It rides low or high by what it is doing, and jolts
    if (!want && Math.abs(e.vx) < 0.06) e.vx = 0;
    e.vx += (want * sp - e.vx) * 0.08; if (e.state !== 'walk') e.vx *= 0.8;
    e.bx = F.clamp(e.bx + e.vx, lo, hi);
    const st = SINK[e.state === 'song' ? (e.anim === 'descantSong' || e.anim === 'canonUp' ? 'descant' : 'sing') : e.state] || 0, cap = Math.max(0, e.hipH - 46), sk = st > 0 ? Math.min(st, cap) : st;
    e.sink += F.clamp(sk - e.sink, -1.3, e.state === 'discord' || e.state === 'set' ? 3.5 : 1.6); e.jolt *= 0.72;
    legs(e, F, floor);
    if (e.state === 'walk') {   // the pose it rests in: the walk's frames by which foot is in the air, a wince while the brass rings
      const st = e.legs.find((L) => L.step > 0);
      if (e.legs.some((L) => L.hum > 0)) F.anim(e, 'wince');
      else if (st || e.landT > 0 || Math.abs(e.vx) > 0.03 || Math.abs(e.ox - e.oxT) > 0.3) { e.anim = 'walk'; e.at = 6 * (st ? (st.far ? 1 : st.side === e.face ? 0 : 2) : e.landT > 0 ? 4 : 3) + 1; }
      else F.anim(e, 'idle');
      if (st && !st.far) e.oxT = -st.side * 3;
    }
    e.ox = Math.abs(e.oxT - e.ox) < 0.3 ? e.oxT : e.ox + (e.oxT - e.ox) * 0.18;
    place(e); for (const L of e.legs) solve(e, L);
    if (!QUIET[e.state]) { rung(e, F); coals(e, F, floor); } else { e.flr = 0; e.under = 0; }
    // the leak: drips from the crack that burn where they fall
    if (e.p2 && !QUIET[e.state] && e.state !== 'set' && --e.leak <= 0) {   // (it drips as it walks and sings; slumped or braced it hangs still)
      e.leak = F.irnd(34, 54); e.fx.push({ k: 'drip', x: e.x - e.face * 22 + F.rnd(-9, 9), y: e.by + 30, vy: 0 }); }
    effects(e, F, floor);
  },

  // THE GLASS IS THICK: what of a blade's blow reaches it (in the discord all of it; braced on a set foot half; singing a quarter)
  incoming(e, raw) { return e.state === 'discord' || e.state === 'shriek' ? raw : Math.max(1, Math.round(raw * (e.state === 'set' ? SQUARE : SKATE))); },

  hit(e, dmg, a, F) {
    if (e.state === 'shriek') { e.flash = 0; return false; }
    if (e.state === 'discord' || e.state === 'set') return true;   // the song drowned, or struck square on its set foot: the blade bites
    if (e.state === 'walk' && !a.quiet && e.t > (e.hurtT || 0) && F.rnd() < 0.3) { e.hurtT = e.t + 150; e.state = 'hurt'; F.anim(e, 'hurt', true); e.vx = -Math.sign(F.p.x - e.x || 1) * 1.4; e.jolt = 3; }   // it still flinches back a step now and then
    // singing, the blade only skates on the glass: a grey number, a chip of glass, no flash (and it never breaks it)
    e.flash = 0; e.hp = Math.max(1, e.hp - dmg); e.skated = (e.skated || 0) + 1; if (!a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile) e.scd = Math.max(0, e.scd - SPUR);   // (and his own swung blade stings it: the next stamp comes sooner)
    if (!a.quiet) { const hx = F.clamp(F.p.x + F.p.face * 24, e.x - RB + 6, e.x + RB - 6), hy = F.clamp(F.p.y - 50, e.by - RV + 12, e.by + RV - 12); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, GLASS); }   // (where the blade met the glass, low enough to read on a phone)
    return false;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, floor = G.rh - 2 * TILE;
    for (const f of e.pud) F.drawFrame(ctx, e, 'pud_' + f.i + ((f.t >> 3) & 1 ? 'b' : ''), f.x - cx, f.y - cy, false, null);
    for (const f of e.fx) if (f.k === 'mark') { const n = e.n, fuse = T2(e, 56); if (n < fuse) F.drawFrame(ctx, e, n % 10 < 5 ? 'mark_0' : 'mark_1', f.x - cx, f.y - cy, false, null);
      else { const t = n - fuse, k = t < 4 ? 0 : t < 32 ? 1 + ((t >> 2) & 1) : 3; F.drawFrame(ctx, e, PIL[k], f.x - cx, f.y - cy, false, null); } }
    if (e.flr > 26) F.drawFrame(ctx, e, 'flare_' + ((e.flr >> 2) % 3), e.x - cx, floor - cy, false, null);
    for (const L of e.legs) solve(e, L);
    leg(ctx, e, F, e.legs[0], cx, cy);
    const x = Math.round(e.x - cx), y = Math.round(e.by - cy);
    if (!e.burst) {
      F.drawAnim(ctx, e, x, y);
      if (e.crk && e.state !== 'death') { const an = F.an(e); if (an && an.frames) F.drawFrame(ctx, e, an.frames[F.frame(e)] + 'k', x, y); }
      if (e.flr > 0 && e.flr <= 26) { ctx.fillStyle = EMBER[(e.flr >> 1) % 3]; ctx.fillRect(x - 5, y + 45, 12, 3); for (let i = 0; i < 4; i++) { const t = (e.flr * 3 + i * 17) % 40; ctx.fillStyle = EMBER[(i + e.flr) % 3]; ctx.fillRect(x - 9 + ((i * 7 + e.flr) % 19), y + 52 + t, 2, 2); } }
    } else F.drawFrame(ctx, e, 'wreck', x, y, e.face < 0, null);
    leg(ctx, e, F, e.legs[1], cx, cy); leg(ctx, e, F, e.legs[2], cx, cy);
    for (const f of e.fx) {
      if (f.k === 'drip') { ctx.fillStyle = LIQ[2]; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 3); ctx.fillStyle = LIQ[3]; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy) + 2, 2, 1); }
      else if (f.k === 'shard') F.drawFrame(ctx, e, SHARD[idx(f.vx, f.vy, 8)], f.x - cx, f.y - cy, false, null);
      else if (f.k === 'hom') F.drawFrame(ctx, e, 'hom' + f.c + '_' + f.s, f.x - cx, f.y - cy, f.vx < 0, null);
      else if (f.k === 'helm') F.drawFrame(ctx, e, f.s ? 'helm_1' : 'helm_0', f.x - cx, f.y - cy, f.d < 0, null);
      else if (f.k === 'splash') F.drawFrame(ctx, e, 'splash_' + Math.min(2, Math.floor(f.t / 6)), f.x - cx, f.y - cy, false, null);
      else if (f.k === 'puff') { const u = f.t / 8; F.drawFrame(ctx, e, 'puff_' + (f.t > 3 ? 1 : 0), f.x0 + (f.x1 - f.x0) * u - cx, f.y0 + (f.y1 - f.y0) * u - cy, f.d < 0, null); }
      else if (f.k === 'ting') F.drawFrame(ctx, e, f.dull || f.t < 3 ? 'ting_0' : 'ting_1', f.x - cx, f.y - cy, false, null);
      else if (f.k === 'ring') F.drawFrame(ctx, e, 'ring_' + Math.min(2, f.t >> 2), f.x - cx, f.y - cy, false, null);
      else if (f.k === 'pass') F.drawFrame(ctx, e, (f.hi ? HOOP : WAVE)[(f.t >> 2) % 3], f.x - cx, f.y - cy + (f.hi ? 0 : 16), f.vx < 0, null);
    }
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0; e.vx = 0; e.flr = 0; e.harmless = true; e.fx = e.fx.filter((f) => f.k === 'drip'); for (const L of e.legs) { L.hum = 0; L.up = 0; }
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(10); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    const G = F.G, floor = G.rh - 2 * TILE; e.dt++;
    if (e.dt < 44) { if (e.dt % 6 === 0) { F.debris(e.x + F.rnd(-30, 30), e.by + F.rnd(-30, 20), 4, GLASS); F.debris(e.x + F.rnd(-30, 30), e.by + 20, 2, LIQ); F.shake(3); } e.sink = Math.min(18, e.sink + 0.5); e.jolt = e.dt % 8 < 4 ? 1.5 : -1.5; e.ox = e.dt % 16 < 8 ? 2 : -2; }
    if (e.dt === 44) {   // the glass goes
      e.burst = true; e.jolt = 0; e.ox = 0; F.shake(16); F.freeze(6); F.sfx('squelch'); F.sfx('door'); F.spawnFx('burst_big', e.x, e.by); F.spawnFx('burst_big', e.x - 20, e.by + 10);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; e.fx.push({ k: 'shard', x: e.x + Math.cos(a) * 30, y: e.by + Math.sin(a) * 28, vx: Math.cos(a) * F.rnd(1.5, 4), vy: Math.sin(a) * F.rnd(1.5, 4) - 2, t: 0 }); }
      ['t', 'b', 's'].forEach((c, i) => e.fx.push({ k: 'hom', c, x: e.x + (i - 1) * 22, y: e.by + 6, vx: (i - 1) * 1.5 + F.rnd(-0.4, 0.4), vy: -2.2 - i * 0.5, s: 0, t: 0 }));
      e.fx.push({ k: 'helm', x: e.x + e.face * 2, y: e.by - 40, vx: e.face * 1.1, vy: -3.4, s: 0, d: e.face }, { k: 'splash', x: e.x, y: e.by + 44, t: 0 });
      e.pud.push({ x: e.x, y: floor, i: 1, t: 0, life: 400, harmless: true }, { x: e.x - 30, y: floor, i: 0, t: 0, life: 400, harmless: true }, { x: e.x + 34, y: floor, i: 2, t: 0, life: 400, harmless: true });
      F.debris(e.x, e.by, 16, LIQ);
    }
    if (e.burst) e.sink = Math.min(e.hipH - 12, e.sink + 2.2);   // the legs fold under what is left
    legs(e, F, floor); place(e); effects(e, F, floor);
    if (e.dt > 230) F.gone(e);
  },
};

function go(e, F, s, anim = s) { e.state = s; F.anim(e, anim, true); e.n = 0; e.lf = -1; }
function rest(e, F, n, cd) { e.state = 'walk'; e.cd = cd ?? T2(e, n + F.irnd(0, 24)); F.anim(e, 'idle'); }
function recover(e, F, n) { go(e, F, 'recover'); e.after = n; }
const restOf = (e, L) => (L.side ? L.side * 72 : e.face * 18);
function place(e) { e.x = e.bx + e.ox; e.by = e.base + e.sink + e.jolt; e.y = e.by + RV; const b = e.box; b[0] = e.x - RB + 4; b[1] = e.by - RV + 4; b[2] = 2 * RB - 8; b[3] = 2 * RV - 6; }

// the feet: each keeps its place on the boards until the body has gone too far past it, then steps (one at a time, the
// one furthest out of place first)
function legs(e, F, floor) {
  const gy = floor - ANKLE; let stepping = false, worst = null, wd = STRIDE;
  for (const L of e.legs) {
    if (e.leg === L && (e.state === 'lift' || e.state === 'stamp')) { stepping = true; continue; }
    const home = e.bx + restOf(e, L);
    if (e.state === 'death') { const rx = e.bx + restOf(e, L) * (e.burst ? 1.22 : 1); L.fx += (rx - L.fx) * 0.1; L.fy = gy; L.up = 0; L.step = 0; continue; }
    if (L.fy < gy && !L.step) { L.fy = Math.min(gy, L.fy + 6); L.up = L.fy < gy ? 1 : 0; }   // a leg left in the air (the discord took it mid-stamp) is set down
    if (L.step > 0) {
      stepping = true; L.step++; const n = e.p2 ? 11 : 14, t = Math.min(1, L.step / n), s = t * t * (3 - 2 * t); L.fx = L.from + (L.to - L.from) * s; L.fy = gy - Math.sin(t * Math.PI) * 22; L.up = 1;
      if (t >= 1) { L.step = 0; L.up = 0; L.fy = gy; e.jolt += 2.5; e.landT = 5; F.sfx('step'); if (!L.far) { F.debris(L.fx, floor - 2, 2, ['#45271a', '#653c22']); if (F.seen(e, 60)) F.spawnFx('dust', L.fx, floor); } }
    } else { const d = Math.abs(L.fx - home); if (d > wd) { wd = d; worst = L; } }
  }
  if (!stepping && worst && e.state !== 'discord') { const home = e.bx + restOf(e, worst); worst.step = 1; worst.from = worst.fx; worst.to = home + Math.sign(e.vx || home - worst.fx) * (Math.abs(e.vx) > 0.2 ? 26 : 0); }
}
// the leg from the planted foot up: the shin at one of the headings there are pictures for, the thigh from that knee, the
// pair (of the nearest few) whose hip comes nearest the socket in the collar
function solve(e, L) {
  const hx = e.x + (L.side ? L.side * 34 : e.face * 4), hy = e.by + (L.side ? 24 : 30), fx = L.fx, fy = L.fy;
  let dx = hx - fx, dy = hy - fy, d = Math.hypot(dx, dy) || 1; const dmax = THIGH + SHIN - 1, dmin = Math.abs(SHIN - THIGH) + 1;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) d = dmin;
  const a = Math.acos(Math.max(-1, Math.min(1, (SHIN * SHIN + d * d - THIGH * THIGH) / (2 * SHIN * d)))), base = Math.atan2(dy, dx), out = L.side || e.face;
  const k1 = [fx + SHIN * Math.cos(base + a), fy + SHIN * Math.sin(base + a)], k2 = [fx + SHIN * Math.cos(base - a), fy + SHIN * Math.sin(base - a)];
  const kn = (k1[1] - k2[1]) * 0.6 + (k2[0] - k1[0]) * out * 0.2 < 0 ? k1 : k2, c = idx(kn[0] - fx, kn[1] - fy, NA); let best = 1e9;
  for (const o of [0, -1, 1]) { const i2 = (c + o + NA) % NA, kx = fx + SHIN * Math.sin(i2 * STEP), ky = fy + SHIN * Math.cos(i2 * STEP), i1 = idx(hx - kx, hy - ky, NA), er = Math.hypot(kx + THIGH * Math.sin(i1 * STEP) - hx, ky + THIGH * Math.cos(i1 * STEP) - hy) - (i2 === L.i2 ? 0.7 : 0);
    if (er < best) { best = er; L.n2 = i2; L.n1 = i1; L.kx = kx; L.ky = ky; } }
  L.i2 = L.n2; L.i1 = L.n1; L.hx = L.kx + THIGH * Math.sin(L.i1 * STEP); L.hy = L.ky + THIGH * Math.cos(L.i1 * STEP);
}
function leg(ctx, e, F, L, cx, cy) {
  const fl = e.face < 0, m = (i) => (fl ? (NA - i) % NA : i), far = L.far ? 'F' : '', j = L.hum > 0 ? ((e.t >> 1) & 1 ? 1 : -1) : 0, fx = L.fx + j - cx, fy = L.fy - cy, kx = L.kx + j - cx, ky = L.ky - cy;
  F.drawFrame(ctx, e, (L.far ? SHF : SH)[m(L.i2)], fx, fy, fl, null);
  F.drawFrame(ctx, e, (L.far ? THF : TH)[m(L.i1)], kx, ky, fl, null);
  F.drawFrame(ctx, e, 'knee' + far, kx, ky, fl, null);
  if (!L.far && !e.burst) F.drawFrame(ctx, e, 'hip', L.hx - cx, L.hy - cy, fl, null);
  F.drawFrame(ctx, e, (L.up ? 'footUp' : 'foot') + far, fx, fy, fl, null);
  if (L.hum > 0) F.drawFrame(ctx, e, 'hum_' + (L.hum > 150 ? 2 : L.hum > 60 ? 1 : 0), (L.fx + L.kx) / 2 - cx, (L.fy + L.ky) / 2 - cy + ((e.t >> 2) & 1 ? 6 : -6), false, null);
}
// THE DISCORD. A blow on a leg rings it; all three ringing at once drowns the song
function rung(e, F) {
  const p = F.p, ab = F.atkBox(), atk = p.atk;
  for (const L of e.legs) if (L.hum > 0) L.hum--;
  if (!ab || !atk || e.rb === atk) return;   // one blow rings one leg: the foot and the shin over it, whichever is nearest the blade
  let hit = null, bd = 1e9; const ax = ab[0] + ab[2] / 2;
  for (const L of e.legs) { if (!F.overlap(ab, [L.fx - 13, L.fy - 38, 26, 48])) continue; const d = Math.abs(L.fx - ax); if (d < bd) { bd = d; hit = L; } }
  if (!hit) return; e.rb = atk; const hx = F.clamp(ax, hit.fx - 8, hit.fx + 8), hy = F.clamp(ab[1] + ab[3] / 2, hit.fy - 34, hit.fy);
  if (e.still > 0) { e.fx.push({ k: 'ting', x: hx, y: hy, t: 0, dull: 1 }); F.sfx('clank'); F.number(hx, hy - 10, 'NO', '#8f98b5'); F.debris(hx, hy, 2, ['#45271a', BRASS[0]]); return; }   // the brass is sung still: it will not ring yet
  hit.hum = e.p2 ? 210 : 270; e.fx.push({ k: 'ting', x: hx, y: hy, t: 0 }); F.sfx('anvil'); F.freeze(2); F.debris(hx, hy, 3, BRASS);
  if (e.legs.every((q) => q.hum > 0)) discord(e, F, false);
}
function discord(e, F, own) {
  if (e.leg && e.leg.up) e.leg.up = 0; e.fx = e.fx.filter((f) => f.k !== 'mark' && f.k !== 'puff'); e.flr = 0; e.vx = 0; e.harmless = true;
  go(e, F, 'discord'); for (const L of e.legs) { L.hum = 2; L.step = 0; }
  e.fx.push({ k: 'ring', x: e.x, y: e.by, t: 0 }); F.shake(10); F.freeze(8); F.sfx('toll'); F.sfx('groan'); F.debris(e.x, e.by, 10, RING);
  if (own) { const d = Math.min(e.hp - 1, Math.round(e.hpMax * 0.05)); if (d > 0) { e.hp -= d; F.number(e.x, e.by - RV - 8, d, '#ffd84a', true); } e.flash = 6; F.debris(e.x, e.by, 10, GLASS); }
}
// THE FLARE: the pan of coals under the belly lets go at whoever lingers there
function coals(e, F, floor) {
  const p = F.p, under = Math.abs(p.x - e.x) < 24 && p.y > e.by + 46 && e.state !== 'set' && e.state !== 'stamp';
  if (e.flrCd > 0) e.flrCd--;
  if (e.flr > 0) { e.flr++; if (e.flr === 27) { F.sfx('hiss'); F.shake(3); } if (e.flr > 30 && e.flr < 58) hitBox(F, e, [e.x - 16, e.by + 58, 32, floor - e.by - 58], Math.round(F.st(e).atk * DMG.flare)); if (e.flr > 60) { e.flr = 0; e.flrCd = 150; e.under = 0; } return; }
  e.under = under ? e.under + 1 : Math.max(0, e.under - 2);
  if (e.under > 44 && e.flrCd <= 0 && e.sink < 12) { e.flr = 1; F.sfx('tick'); F.sfx('candle'); }
}
// the note: a ring of sound along the floor, or a hoop of it at a standing man's chest
function note(e, F, x, y, dirn, hi, song) {
  F.shoot(e, { x, y, vx: dirn * (e.p2 ? 3.6 : 3), vy: 0, r: 10, dmg: Math.round(F.st(e).atk * DMG.note), life: 300, hi, song,
    onEnd(s) { const p = F.p; if (e.carry !== s.song && s.t < s.life && Math.abs(s.x - p.x) < 24 && Math.abs(s.y - (p.y - 27)) < 38) carry(e, F, s.song); },
    draw: hi ? (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, e, HOOP[(s.t >> 2) % 3], sx, sy, s.vx < 0, null) : (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, e, WAVE[(s.t >> 2) % 3], sx, sy + 16, s.vx < 0, null) });
}
// a note that lands on him carries the rest of its song past him: no more of it is let go, and what is still on its way
// runs on through him and does no harm
function carry(e, F, song) {
  e.carry = song; if (e.state === 'song' && e.song === song) e.plan = e.plan.slice(0, e.ni);
  for (const s of F.G.foeShots || []) if (s.from === e && s.song === song && !s.dead) { s.dead = true; e.fx.push({ k: 'pass', x: s.x, y: s.y, vx: s.vx, hi: s.hi, t: s.t }); }
}
// a glob lobbed out of the beak: drawn at the heading it flies; it lands on any boards and leaves a burning puddle
function lob(e, F, x, y, vx, vy, g) {
  F.shoot(e, { x, y, vx, vy, g, r: 5, dmg: Math.round(F.st(e).atk * DMG.glob), life: 200, frames: GLOB[idx(vx, vy, 16)], dur: 99,
    think(s, F2) { s.frames = GLOB[idx(s.vx, s.vy, 16)]; if (s.vy > 0) { const f = F2.floorAt(s.x, s.y, s.y + s.vy + 1); if (f !== null) { s.y = f; s.dead = true; } } },
    onEnd(s, F2) { const f = F2.floorAt(s.x, s.y - 12, s.y + 24); F2.debris(s.x, s.y - 2, 5, LIQ); F2.sfx('squelch'); if (f !== null) e.pud.push({ x: s.x, y: f, i: F2.irnd(0, 2), t: 0, life: 100 }); } });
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
  let dead = false;
  for (const f of e.fx) {
    if (f.k === 'drip') { f.vy = Math.min(5, f.vy + 0.25); f.y += f.vy; if (f.y >= floor - 1) { f.dead = dead = true; e.pud.push({ x: f.x, y: floor, i: 2, t: 0, life: 110 }); } }
    else if (f.k === 'shard') { f.t++; f.vy += 0.2; f.x += f.vx; f.y += f.vy; if (f.y > floor - 3) { f.y = floor - 3; f.vx *= 0.6; f.vy *= -0.3; } if (f.t > 150) f.dead = dead = true; }
    else if (f.k === 'hom') { f.t++; if (f.y < floor) { f.vy += 0.22; f.x += f.vx; f.y = Math.min(floor, f.y + f.vy); if (f.y >= floor) { F.sfx('squelch'); F.debris(f.x, floor - 2, 3, LIQ); f.s = 1; f.t = 0; } } else f.s = f.t < 50 ? 1 : f.t < 95 ? 2 : 3; }
    else if (f.k === 'helm') { if (!f.s) { f.vy += 0.3; f.x += f.vx; f.y += f.vy; if (f.y >= floor) { f.y = floor; f.s = 1; F.sfx('clang'); F.shake(5); F.spawnFx('dust', f.x, floor); F.debris(f.x, floor - 4, 5, BRASS); } } }
    else if (f.k === 'puff') { if (++f.t >= 8) { f.dead = dead = true; if (e.carry === f.song) e.fx.push({ k: 'pass', x: f.x1, y: f.y1, vx: f.d * (e.p2 ? 3.6 : 3), hi: f.hi, t: 0 }); else note(e, F, f.x1, f.y1, f.d, f.hi, f.song); } }
    else if (f.k === 'pass') { f.t++; f.x += f.vx; if (f.t > 300 || f.x < -60 || f.x > F.G.rw + 60) f.dead = dead = true; }
    else if (f.k === 'splash') { if (++f.t > 20) f.dead = dead = true; }
    else if (f.k === 'ting') { if (++f.t > (f.dull ? 16 : 6)) f.dead = dead = true; }
    else if (f.k === 'ring') { if (++f.t > 11) f.dead = dead = true; }
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
}
