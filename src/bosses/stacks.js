// The boss of stacks: The Last Archivist.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/_stacks_archivist.mjs (baked
// by stacks.mjs) -> atlas boss_stacks.
//
// He hangs in the air between the shelf walls, reading what he writes, and drifts from station to station (the robe
// and the leaves under it streaming behind him), his hem a head over Straker's. Aloft he is paper and ink on the air: a
// blade only turns his leaves (a third of the blow, a grey number, no flash) and he flinches back from it (over a
// man under him he holds his place). He is struck in full only on the boards: with the nib driven into them, or
// startled out of the hush. He does not hurt by touch. One thing to read at a time: nothing new while anything of his
// is still on its way or the house's guard (the Ledger held shut, the quill laid forward over it) is up. His tells:
//   FOLIO FLURRY  he rears, swings the Ledger up before his face and riffles it, the spectacles kindling; then the
//                 whole of him snaps forward behind the book and a fan of razor leaves flies straight at you (one
//                 stroke of the blade knocks the middle of the fan out of the air)
//   QUILL LANCE   the quill drawn back level past his ear like a javelin, the Ledger shut and held out for the aim,
//                 the nib dripping: the level charge at your own height (when you are up on a gallery). Raised high
//                 with the nib tipped down at the boards: the dive. He stops dead, the raised nib glints and ink
//                 spatters the boards where it will go in (the line is fixed, a stride either way and it misses); then
//                 down at forty-five degrees, the nib driven into the floor, and he is low and open while he works it
//                 loose
//   THE FULL STOP a man who keeps under him between his moves: he stops over him, the quill raised high with the nib
//                 tipped down, the nib glints and ink spatters all the boards under him, from behind his hem to where
//                 the nib goes in; then he comes straight down on it. Back off him out of the ink and strike him while
//                 the nib is planted. If it found you it may come again at once; if it missed, it sits out the space
//                 after his next move. The ink never meets a shelf wall: there he first drifts a stride off it
//   SHELF-FALL    the Ledger shut and heaved up over his head, a cry; he brings it down like a gavel and dust sifts
//                 from the vault in three columns (four once the Ledger is torn), then the folios come down where the
//                 dust fell
//   THE HUSH      his own: the quill laid in the shut Ledger, one long finger raised to his lips, the reading lamp
//                 turned down. He hangs a leap over the boards and listens, and every NOISE you make is answered: a
//                 swing of the blade that does not find him, a landing from a jump, a dash or a slide. A ring goes out
//                 from where the noise was, his head turns, and a ledger slips its strap on his back, flies at the
//                 spot and drops there (a line shows its way; a walking step is silent, so walk out from under it;
//                 before the Ledger is torn, three noises and he loses patience and brings the shelves down at once).
//                 The dust under him stirs on the boards as he goes still. Walk in under him and strike him from a
//                 leap while he listens and he starts out of the air (only a blow of your own hand, swung off the
//                 boards: a spell, a thrown thing, a familiar or a blow from the boards only turns his leaves): the
//                 spectacles off his nose, down onto the boards in a heap of robe, groping for them, open for a long
//                 while. After that he hears a jump leave the boards too: the leap must find him before what it called
//                 down comes.
// Before the Ledger is torn no blow takes him under two fifths of his life. At half his life he tears the Ledger open:
// its leaves go round him in a ring (a blade cuts them, and they grow back; a leaf cuts only once it is sent), the
// spectacles blaze, his tells shorten and he moves faster, the shelves shed books on their own while he hangs between
// moves. In the hush the whole ring answers a noise, the nearest leaf first, and he hangs bare until it grows back (a
// noise with no leaf left is answered by a ledger): a noise made on purpose, away from where he will be struck, strips
// him. And he learns
//   THE ERASURE   he writes a line of five runes of the old hand across the air through your chest (or slanting);
//                 they kindle from the end nearer him, burn white and go off in turn. The ink is wet until it
//                 kindles: a blade through a rune strikes it out (strike out the one you stand in and stay there, or
//                 walk out of the far end)
// He dies arched back with his arms flung wide; the Ledger and the quill go from his hands, the face goes from the
// cowl, and the empty robe sinks to the boards and comes apart in leaves.
const TILE = 16;
const PAGEN = Array.from({ length: 16 }, (_, i) => 'page_' + i), PAGEF = PAGEN.map((n) => [n]);
const BOOKA = Array.from({ length: 8 }, (_, i) => 'book_' + i), BOOKB = Array.from({ length: 8 }, (_, i) => 'bookb_' + i);
const RUNEN = [0, 1, 2, 3].map((i) => [0, 1, 2].map((k) => `rune_${i}_${k}`)), BLOTN = ['blot_0', 'blot_1', 'blot_2'];
const DUST = ['#b6a68e', '#dcd0ae', '#8a7a74'], LEAVES = ['#f4ecd0', '#dcd0ae', '#b6a68e'], INKS = ['#182252', '#26387a', '#0d1030'], BOARDS = ['#45271a', '#653c22', '#8a5a30'];
const headingOf = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) * n) / (Math.PI * 2)) % n) + n) % n;   // 0 forward (x+), then clockwise on the screen
// a blow against any box in the world (the core's strike() takes one from the feet, facing)
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));   // tells and rests shorten in the second phase
const WALL = 7 * TILE + 26;                                // how near the shelf walls his middle may come
// how high he hangs: his hem a head over Straker's (a man walks under him, a standing blow reaches his lowest leaves);
// in the hush a jump over him (only a leaping blow finds him); how far the dive drops. The same on every screen.
const AIR = 48, HUSHH = 72, H = 72;
// his blows, as shares of his attack (atk 38 at this depth, through the 20 points of armour the hero wears: what is left
// of 123): the nib 1.12 (23), a folio 1 (18), a rune 1 (18), a ledger sent at a noise .85 (12), a razor leaf .85 (12),
// a leaf of his ring .65 (5). The nib is the same in the dive and the full stop. No five of them end him.
const NIB = 1.12, FOLIO = 1, LEDGER = 0.85, RUNE = 1, LEAF = 0.85, RING = 0.65;
// aloft he is paper and ink on the air: a blade there only turns his leaves (a third, a grey number, no flash). In full
// only brought to the boards: the nib in them, or struck out of the hush (by the blow that strikes him out of it)
const OPENS = { stuck: 1, pull: 1, plant: 1, startle: 1, drop: 1, land: 1, heap: 1 }, AIRBITE = 1 / 3;
// what startles him out of the hush: a blow of Straker's own hand, swung off the boards (no spell, no thrown or shot
// thing, no familiar, no echo or art's cut of a blow)
const leapt = (a, p) => !!a && a === p.atk && a.stance === 'air' && !p.onGround && a.cls !== 'throw' && !a.projectile && !a.fam && !a.soft && !a.echo && !a.quiet && !a.combo;
// the full stop: how long he must keep under him before it comes, its tell (and torn), how long the nib stays in
const UNDER = 12, POISE = 44, POISE2 = 38, PLANT = 22;
// a point the painter marked on a frame (the nib, the near hand, the Ledger, the lens, the lamp), from his hem, facing right
const mark = (e, F, anim, i, name, d) => { const an = F.an({ atlas: e.atlas, kind: e.kind, anim }), q = an && an.pt && an.pt[name] && an.pt[name][i]; return q || d; };
const pt = (e, F, name) => { const q = mark(e, F, e.anim, F.frame(e), name, null); return q ? [e.ax + e.face * q[0], e.ay + q[1]] : null; };
const DOWN = { startle: 1, drop: 1, land: 1, heap: 1 }, LISTEN = { hushGo: 1, hushUp: 1, hush: 1 }, DARK = { hushUp: 1, hush: 1, glare: 1, startle: 1, drop: 1, land: 1, heap: 1, gather: 1, death: 1 };

export default {
  area: 'stacks', id: 'stacks', name: 'The Last Archivist',
  hp: 720, atk: 12, def: 1, xp: 300, gold: [60, 110], w: 20, h: 128, weak: ['fire'], resist: ['dark'], fly: true, armour: true, touch: 0, bloodless: true,

  // Two walls of shelving stand over the doors and run up into the vault; between them the galleries of a reading
  // room climb the whole height in staggered tiers: lanes eleven tiles apart, a tier every five rows, each lane taking
  // every other tier, so no gallery has another over its head and each is a jump and a Raven Step from the next.
  // The floor is left clear for the dive.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    A.solid(1, 2, 6, F0 - 6); A.solid(W - 7, 2, W - 2, F0 - 6);           // the shelf walls over the doorways
    const lanes = []; for (let x = 7; x + 6 <= W - 8; x += 11) lanes.push(x);
    const off = ((W - 8) - (lanes[lanes.length - 1] + 6)) >> 1;          // the lanes centred between the walls
    for (let k = 0, y = F0 - 4; y >= 8; k++, y -= 5) lanes.forEach((x, i) => { if ((k + i) % 2 === 0) A.plat(x + off, x + off + 6, y); });
    // the room's furnishings first, so they take their places before the builder's own: tall cases on the floor under
    // the lanes whose first gallery is high, lecterns, globes and book piles up on the galleries
    lanes.forEach((x, i) => { const cx = x + off + 3;
      if (i % 2) A.feat(i % 4 === 1 ? 'feat0' : 'feat1', cx, F0); else A.feat('feat2', cx + 1, F0);
      for (let k = 0, y = F0 - 4; y >= 8; k++, y -= 5) if ((k + i) % 2 === 0 && (k * 3 + i) % 4 === 1) A.feat(['feat3', 'feat4', 'feat2', 'feat5'][(k + i) % 4], cx, y); });
  },

  init(e, F) {
    e.ax = e.x; e.ay = e.y - 70; e.face = -1; e.state = 'idle'; e.cd = 50; e.bag = []; e.fx = []; e.orbit = []; e.shed = 240; e.fl = 0; e.hushes = 0;
    e.box = [e.ax - 20, e.ay - 134, 40, 120];
  },

  think(e, F) {
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE;
    if (p.onGround) e.gy = p.y; const gy = e.gy ?? floor;   // the boards he last stood on: the floor or a gallery
    const NIBP = mark(e, F, 'lance', 1, 'nib', [104, -92]), HAND = mark(e, F, 'lance', 1, 'hand', [74, -92]), STUCK = mark(e, F, 'stuck', 1, 'nib', [60, 1]);
    if (e.fl > 0) e.fl--; if (e.glint > 0) e.glint--;
    // the half-life: he tears the Ledger open (between attacks, never in the middle of one)
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'idle' || e.state === 'drift' || e.state === 'flinch')) { e.p2 = true; go(e, F, 'tear'); F.sfx('groan'); F.shake(6); }
    const toward = (tx, ty, sp) => { const dx = tx - e.ax, dy = ty - e.ay, d = Math.hypot(dx, dy); if (d < 1) { e.vx = e.vy = 0; return true; } const v = Math.min(sp, d * 0.08 + 0.3); e.vx = (dx / d) * v; e.vy = (dy / d) * v; return false; };
    const faceHim = () => { if (Math.abs(p.x - e.ax) > 6) e.face = Math.sign(p.x - e.ax); };
    e.hero = p;
    // a man on the boards under him, within the reach of his hem (he hangs facing him, so in front of him)
    const under = p.onGround && !p.dead && Math.abs(p.x - e.ax) < 76 && p.y > e.ay + 16 && p.y - e.ay < 120;
    e.under = (e.state === 'idle' || e.state === 'drift' || e.state === 'flinch') && under ? (e.under || 0) + 1 : Math.max(0, (e.under || 0) - 3);
    switch (e.state) {
      case 'flinch': e.vx *= 0.85; e.vy *= 0.85; if (F.done(e)) { e.state = 'drift'; F.anim(e, 'idle'); } break;
      case 'idle': case 'drift': {
        faceHim();
        // a station a few strides off him (where there is room), low enough to be struck from the floor or high by the galleries
        if (e.state === 'idle') { let side = F.rnd() < 0.5 ? -1 : 1; if (p.x + side * 200 > G.rw - WALL || p.x + side * 200 < WALL) side = -side;
          e.st = [F.clamp(p.x + side * F.rnd(110, 190), WALL, G.rw - WALL), Math.min(floor, gy - AIR - F.rnd(0, 10))]; e.state = 'drift'; }
        // the ink of the full stop (below), were he to lay it now: from behind his hem to where the nib goes in, facing him
        const dir = Math.abs(p.x - e.ax) > 6 ? Math.sign(p.x - e.ax) : e.face, fa = e.ax - dir * 10, fb = e.ax + dir * (STUCK[0] + 12);
        const fl = Math.min(fa, fb), fr = Math.max(fa, fb), x0 = 7 * TILE + 16, x1 = G.rw - 7 * TILE - 16, fits = fl > x0 && fr < x1;
        // a man come in under him: he stops over him, or, where the ink would meet a shelf wall, drifts a stride off it first
        if (e.under > 0 && fits) { e.vx *= 0.7; e.vy *= 0.7; }
        else if (e.under > 0) toward(e.ax + (fl <= x0 ? x0 - fl + 8 : x1 - fr - 8), e.ay, 1.2);
        else toward(e.st[0], e.st[1], e.p2 ? 2.2 : 1.6);
        // under way the trunk leads and the cloth streams; backing off it swings out before him; else he hangs and reads
        const fw = e.vx * e.face, want = fw > 0.6 ? 'glide' : fw < -0.6 ? 'back' : Math.abs(fw) < 0.3 ? 'idle' : e.anim; F.anim(e, want === 'glide' || want === 'back' || want === 'idle' ? want : 'idle');
        // one thing to read at a time: nothing new while the house guard is up or anything of his is still on its way
        if (e.counterArt || inAir(e, F)) e.cd = Math.max(e.cd, 2);
        // the full stop: a man who keeps under him (out of the hush) has the nib brought straight down on him. It found
        // him: it may come again at once (a man who will not learn has it again); it missed: it sits out the space
        // after his next move. Never with the ink against a shelf wall: there are boards to step onto at both ends
        if (e.under > UNDER && !e.stopRest && !e.counterArt && !inAir(e, F) && fits && F.floorAt(e.ax, gy - 3, gy + 3) !== null) {
          faceHim(); e.dy = gy; e.vx = e.vy = 0; e.under = 0; e.pfoot = [fl, fr];
          go(e, F, 'poise', 'drawDive'); F.sfx('swing'); break;
        }
        if (--e.cd <= 0) {
          const k = pick(e, F); e.vx *= 0.3; e.vy *= 0.3; e.stopRest = Math.max(0, (e.stopRest || 0) - 1);
          if (k === 'draw') {   // the side with room for the run, the line fixed when the tell ends
            e.dive = p.onGround && gy >= floor - 8; e.dy = gy; const D = e.dive ? H + STUCK[0] : 180;   // on the floor the dive; up on a gallery (or in the air) the level charge
            e.side = p.x - D < WALL ? 1 : p.x + D > G.rw - WALL ? -1 : e.ax < p.x ? -1 : 1; e.face = -e.side;
            e.nibX = undefined; go(e, F, 'draw', e.dive ? 'drawDive' : 'draw'); F.sfx('swing');
          } else if (k === 'hush') {
            let side = e.ax < p.x ? -1 : 1; if (p.x + side * 150 > G.rw - WALL || p.x + side * 150 < WALL) side = -side;
            e.st = [F.clamp(p.x + side * 140, WALL, G.rw - WALL), Math.min(floor, gy - HUSHH)];
            go(e, F, 'hushGo', 'glide'); e.hk = 0; e.ht = 0;
          } else { go(e, F, k); F.sfx(k === 'summon' ? 'groan' : k === 'write' ? 'cast' : 'tick'); }
        }
        break;
      }
      // ---- the folio flurry
      case 'riffle': e.vx *= 0.9; e.vy *= 0.9; faceHim(); if (e.at % 10 === 5) F.sfx('step'); if (F.done(e)) { go(e, F, 'fling'); F.sfx('dash'); e.vx = e.face * 1.6; } break;
      case 'fling':
        e.vx *= 0.86; e.vy *= 0.9;
        if (e.at === 3) { const b = pt(e, F, 'book') || [e.ax + e.face * 60, e.ay - 100], hx = b[0] + e.face * 8, hy = b[1] - 8, a0 = Math.atan2(p.x - hx, p.y - 30 - hy), n = e.p2 ? 7 : 5, sp = e.p2 ? 3 : 2.5;
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.2; leaf(F, e, hx, hy, Math.sin(a) * sp, Math.cos(a) * sp); } F.sfx('swing'); F.debris(hx, hy, 4, LEAVES); }
        if (F.done(e)) rest(e, F, 36); break;
      // ---- the quill lance: drawn back to its mark, held still, then driven along the line
      case 'draw': {
        e.face = -e.side;
        const D = e.dive ? H + STUCK[0] : 180, tx = F.clamp(p.x + e.side * D, WALL, G.rw - WALL), ty = e.dive ? e.dy - H : Math.min(floor - 4, p.y - 40 - NIBP[1]);
        const go0 = T2(e, 30) + 20, fix = go0 - 26;   // he goes at 50 ticks (42 torn); the line is fixed 26 ticks before
        if (e.at < fix) toward(tx, Math.max(9 * TILE, ty), 3.2); else e.vx = e.vy = 0;
        // the line fixed: ink spatters the boards where the nib will go in (at his feet, a beat before the dive)
        if (e.dive && e.at === fix) { e.nibX = e.ax + e.face * (e.dy - e.ay + STUCK[0]); F.rune(e.nibX, e.dy, 46, { w: 26 }); e.glint = 16; F.sfx('glint'); }   // he stops dead; the raised nib glints
        if (e.dive && e.at > fix && e.at % 5 === 0) F.debris(e.nibX + F.rnd(-8, 8), e.dy - 2, 1, INKS);
        if (e.at % 8 === 0) { const n = pt(e, F, 'nib'); if (n) F.debris(n[0], n[1] + 4, 1, INKS); }
        if (e.at >= go0) { const sp = e.p2 ? 6.2 : 5.2; go(e, F, e.dive ? 'dive' : 'lance'); F.sfx('swingHeavy'); e.run = 0;
          if (e.dive) { e.vx = e.face * sp * 0.7071; e.vy = sp * 0.7071; } else { e.vx = e.face * sp; e.vy = 0; } }
        break; }
      case 'lance': case 'dive': {
        e.run++; if (e.at >= 15) e.at = 3;   // the stretch, held while he flies (its two frames in turn: the cloth streaming)
        if (e.run % 3 === 0) F.afterimage(e, 'ghost');
        if (e.dive && e.ay + e.vy >= e.dy) {   // into the boards, if there are boards under the nib; else he pulls up short
          const bx = e.ax + e.face * STUCK[0], y = e.dy; e.ay = y; e.vx = e.vy = 0; e.x = e.ax; e.y = e.ay;
          if (F.floorAt(bx, y - 3, y + 3) === null) { go(e, F, 'recover', 'lanceEnd'); break; }
          go(e, F, 'stuck'); e.stuck = 0; F.shake(6); F.sfx('thud'); F.freeze(3); hitBox(F, e, [bx - 10, y - 26, 20, 26], Math.round(F.st(e).atk * NIB));
          F.spawnFx('dust', bx, y); F.debris(bx, y - 2, 8, BOARDS); F.debris(bx, y - 4, 5, INKS); e.fx.push({ k: 'blot', x: bx, y, i: F.irnd(0, 2), t: 0 });
          break;
        }
        if (e.ax + e.vx <= WALL || e.ax + e.vx >= G.rw - WALL || e.run > 75) { e.vx *= 0.15; e.vy *= 0.15; go(e, F, 'recover', 'lanceEnd'); break; }
        const n = pt(e, F, 'nib'), h = pt(e, F, 'hand');
        if (n && h) { const m = [(n[0] + h[0]) / 2, (n[1] + h[1]) / 2];   // the nib and the shaft before the fist
          hitBox(F, e, e.dive ? [Math.min(n[0], m[0]) - 4, Math.min(n[1], m[1]) - 4, Math.abs(n[0] - m[0]) + 8, Math.abs(n[1] - m[1]) + 8] : [Math.min(h[0], n[0]), n[1] - 6, Math.abs(n[0] - h[0]), 12], Math.round(F.st(e).atk * NIB)); }
        break; }
      case 'stuck': e.vx = e.vy = 0; if (e.at >= 28) e.at = 4; if (++e.stuck % 16 === 0) F.debris(e.ax + e.face * STUCK[0], e.ay - 2, 2, BOARDS);
        if (e.stuck > T2(e, 54)) { go(e, F, 'pull'); F.sfx('dash'); } break;
      case 'pull': if (e.at === 6) { F.debris(e.ax + e.face * STUCK[0], e.ay - 6, 4, INKS); F.sfx('swing'); } if (e.at > 6) e.vy = -1.2; if (F.done(e)) rest(e, F, 24); break;
      case 'recover': e.vx *= 0.9; e.vy *= 0.9; if (F.done(e)) rest(e, F, 30); break;
      // ---- the full stop: he stops dead over him, the quill raised high with the nib tipped down, and ink spatters all
      // the boards under him (his hem to where the nib goes in); then he comes straight down on it. Back off him, out of
      // the ink, and strike him while the nib is planted
      case 'poise': {
        e.vx = e.vy = 0; const [l, r] = e.pfoot, go0 = e.p2 ? POISE2 : POISE;
        if (e.at === 4) { F.rune((l + r) / 2, e.dy, go0 + 6, { w: Math.round(r - l) }); e.glint = 16; F.sfx('glint'); }
        if (e.at > 4 && e.at % 4 === 0) F.debris(F.rnd(l, r), e.dy - 2, 1, INKS);
        if (e.at % 8 === 0) { const n = pt(e, F, 'nib'); if (n) F.debris(n[0], n[1] + 4, 1, INKS); }
        if (e.at >= go0) { go(e, F, 'plunge', 'dive'); F.sfx('swingHeavy'); e.vy = 2.5; }
        break; }
      case 'plunge': {
        e.vx = 0; e.vy = Math.min(8, e.vy + 0.8); if (e.at >= 15) e.at = 3; if (e.at % 3 === 0) F.afterimage(e, 'ghost');
        if (e.ay + e.vy >= e.dy) {
          const [l, r] = e.pfoot, bx = e.ax + e.face * STUCK[0]; e.ay = e.dy; e.vy = 0; e.x = e.ax; e.y = e.ay;
          go(e, F, 'plant', 'stuck'); e.stuck = 0; F.shake(7); F.sfx('thud'); F.freeze(3); const hp0 = G.save.hp; hitBox(F, e, [l, e.dy - 34, r - l, 34], Math.round(F.st(e).atk * NIB)); e.stopRest = G.save.hp < hp0 ? 0 : 2;
          F.spawnFx('dust', e.ax, e.dy, { front: true }); F.spawnFx('dust', bx, e.dy); F.debris(bx, e.dy - 2, 6, BOARDS); F.debris(bx, e.dy - 4, 4, INKS); e.fx.push({ k: 'blot', x: bx, y: e.dy, i: F.irnd(0, 2), t: 0 });
        }
        break; }
      case 'plant': e.vx = e.vy = 0; if (e.at >= 28) e.at = 4; if (++e.stuck > T2(e, PLANT)) { go(e, F, 'rise', 'pull'); F.sfx('dash'); } break;
      case 'rise': if (e.at > 6) e.vy = -1.4; if (F.done(e)) rest(e, F, 12); break;
      // ---- the shelf-fall
      case 'summon': e.vx *= 0.85; e.vy *= 0.85; faceHim(); if (F.done(e)) { go(e, F, 'slam'); F.sfx('swingHeavy'); } break;
      case 'slam':
        if (e.at === 3) { F.shake(8); F.sfx('door'); const d = F.rnd(84, 110), xs = [p.x, p.x + d, p.x - d]; if (e.p2) xs.push(p.x + (F.rnd() < 0.5 ? -2 : 2) * d);
          for (const x of xs) if (x > 7 * TILE + 8 && x < G.rw - 7 * TILE - 8) fall(e, x, T2(e, 50), 3, p.y); }
        if (F.done(e)) rest(e, F, 40); break;
      // ---- the half-life: the Ledger torn open, its leaves set going round him
      case 'tear': e.vx *= 0.9; e.vy *= 0.9;
        if (e.at === 9) { F.shake(10); F.freeze(5); F.sfx('gore'); const b = pt(e, F, 'book') || [e.ax, e.ay - 140]; F.debris(b[0], b[1], 14, LEAVES); F.spawnFx('burst_big', b[0], b[1]); for (let i = 0; i < 8; i++) e.orbit.push({ a: (i / 8) * Math.PI * 2, up: false, gone: 1 }); }
        if (F.done(e)) rest(e, F, 30); break;
      // ---- the erasure: a line of runes through where he stands, set off one after another
      case 'write':
        e.vx *= 0.9; e.vy *= 0.9; faceHim();
        // five runes a stride apart through his chest (or slanting: one end over his head, the other at his shins); they
        // kindle from the end nearer the Archivist. Strike out the one you stand in and stand where it was, or walk out
        // of the line at the far end before it gets there
        if (e.at === 14) { const tilt = F.rnd() < 0.5 ? 0 : F.rnd() < 0.5 ? -1 : 1, y0 = p.y - 30, dir = Math.sign(p.x - e.ax) || 1;
          for (let i = 0; i < 5; i++) { const x = p.x + (i - 2) * 34 * dir, y = F.clamp(y0 + (i - 2) * 20 * tilt, 4 * TILE, floor - 14); if (x < WALL - 30 || x > G.rw - WALL + 30) continue;
            e.fx.push({ k: 'rune', x, y, i: i & 3, t: -i * 6, fuse: 64 }); } }
        if (F.done(e)) rest(e, F, 34); break;
      // ---- the hush: he comes down to hang near him, a finger to his lips, and listens
      case 'hushGo': {   // he comes to hang a few strides off him first
        const near = toward(e.st[0], e.st[1], 3.4) || Math.hypot(e.st[0] - e.ax, e.st[1] - e.ay) < 26; e.face = Math.sign(e.vx) || e.face; F.anim(e, Math.abs(e.vx) > 0.9 ? 'glide' : 'idle');
        if (near || ++e.ht > 110) { faceHim(); go(e, F, 'hushUp'); F.sfx('tick'); e.ht = 0; if (!e.hushes++) G.msg = { text: 'SILENCE IN THE STACKS.', t: 0, x: e.ax, y: e.ay - 100 };
          // he goes still and the dust under him stirs on the boards: the hush, read at Straker's height
          if (F.floorAt(e.ax, gy - 3, gy + 3) !== null) { F.spawnFx('dust', e.ax - 16, gy, { front: true }); F.spawnFx('dust', e.ax + 16, gy, { front: true }); } }
        break; }
      case 'hushUp': faceHim(); toward(e.st[0], e.st[1], 1.2); if (F.done(e)) { go(e, F, 'hush'); listen(e, F, true); } break;
      case 'hush': {
        e.vx *= 0.8; e.vy *= 0.8; e.ht++; if (e.anim === 'glare' && F.done(e)) F.anim(e, 'hush', true);
        const nz = listen(e, F, false);
        if (nz) { e.hk++; e.face = Math.sign(nz[0] - e.ax) || e.face; F.anim(e, 'glare', true); F.sfx('deny'); e.fx.push({ k: 'hark', x: nz[0], y: nz[1], t: 0 }); answer(e, F, nz[0], nz[1]); }
        else if (e.anim !== 'glare') faceHim();
        if (!e.p2 && e.hk >= 3) { go(e, F, 'summon'); e.at = 6; F.sfx('groan'); }                     // his patience is gone: the shelves come down at once
        else if (e.ht > (e.p2 ? 190 : 150)) { F.sfx('tick'); rest(e, F, 6); }
        break; }
      // struck in the hush: out of the air, onto the boards, and up again
      case 'startle': e.vx *= 0.8; e.vy = -0.6; if (F.done(e)) { go(e, F, 'drop'); e.vy = 0.5; } break;
      case 'drop': {
        e.vx *= 0.9; e.vy = Math.min(6, e.vy + 0.3); const l = F.floorAt(e.ax, e.ay - 6, e.ay + e.vy + 2), land = l === null ? (e.ay + e.vy >= floor ? floor : null) : l;
        if (land !== null) { e.ay = land; e.vy = 0; go(e, F, 'land'); e.down = 0; F.sfx('thud'); F.shake(7); F.freeze(3); F.spawnFx('dust', e.ax - 22, land, { front: true }); F.spawnFx('dust', e.ax + 22, land, { front: true }); F.debris(e.ax, land - 10, 8, LEAVES); }
        break; }
      case 'land': e.vx = e.vy = 0; if (F.done(e)) go(e, F, 'heap'); break;
      case 'heap': e.vx = e.vy = 0; if (++e.down > T2(e, 80)) { go(e, F, 'gather'); F.sfx('rise'); } break;
      case 'gather': e.vx = 0; e.vy = e.at > 14 ? -1.3 : 0; if (e.at === 16) e.harmless = false; if (F.done(e)) { e.harmless = false; rest(e, F, 16); } break;
    }
    // in the air: never into the shelf walls, the vault or the boards
    e.ax = F.clamp(e.ax + e.vx, WALL, G.rw - WALL); e.ay = F.clamp(e.ay + e.vy, 6 * TILE + 128, floor);
    orbit(e, F); effects(e, F);
    // the house guard (his closed book) rises only while he hangs between moves, a third of a second after the last
    if (e.state !== 'idle' && e.state !== 'drift') e.replyAt = Math.max(e.replyAt || 0, e.t + 20);
    if (e.p2 && --e.shed <= 0) { e.shed = F.irnd(200, 300); if ((e.state === 'idle' || e.state === 'drift') && e.cd > 40 && !e.counterArt && !inAir(e, F)) fall(e, F.clamp(p.x + F.rnd(-120, 120), 8 * TILE, G.rw - 8 * TILE), 56, 2, p.y); }
    // the body that can be struck: low and forward when the nib is in the boards, a heap when he has fallen
    e.x = e.ax; e.y = e.ay; lift(F, e.ay - (e.state === 'summon' || e.state === 'tear' ? 186 : 164));
    // the body that can be struck lies where the painter put it: about the line from his waist to his lenses
    const b = e.box, fr = F.frame(e), hp = mark(e, F, e.anim, fr, 'hip', [0, -72]), ey = mark(e, F, e.anim, fr, 'eye', [34, -124]);
    if (e.state === 'lance') { b[0] = e.ax - 24 + e.face * 26; b[1] = e.ay - 122; b[2] = 48; b[3] = 60; }
    else if (e.state === 'dive') { b[0] = e.ax - 25 + e.face * 34; b[1] = e.ay - 126; b[2] = 50; b[3] = 76; }
    else { const top = Math.min(ey[1] - 20, hp[1] - 50), bot = Math.min(0, hp[1] + 52), w = DOWN[e.state] || e.state === 'stuck' || e.state === 'plant' ? 50 : 40; b[0] = e.ax + e.face * ((hp[0] + ey[0]) / 2 - 6) - w / 2; b[1] = e.ay + top; b[2] = w; b[3] = bot - top; }
  },

  // aloft a blade only turns his leaves: a third (the hush, the nib in the boards and his fall bite in full)
  // (while he listens, only a blow of Straker's own hand swung off the boards finds him whole and startles him)
  incoming(e, raw, a) { e.grey = listening(e) ? !(e.hero && leapt(a, e.hero)) : !OPENS[e.state]; return e.grey ? Math.max(1, Math.round(raw * AIRBITE)) : raw; },

  // tearing the Ledger he is not to be touched; struck from a leap while he listens he starts out of the air; struck aloft the blow
  // only turns his leaves (a grey number, a soft step, no flash) and he flinches back from it (not more than once a
  // second and a half). Before the Ledger is torn no blow takes him under two fifths of his life.
  hit(e, dmg, a, F) {
    const grey = e.grey, low = e.p2 ? 0 : Math.round(e.hpMax * 0.4); e.grey = false;
    if (e.state === 'tear' && e.at < 24) { e.flash = 0; return false; }
    if (!e.p2 && e.hp - dmg < low) e.hp = low + dmg;
    if (grey && !(e.p2 && e.hp - dmg <= 0)) {
      e.flash = 0; e.hp = Math.max(1, e.hp - dmg);
      if (!a.quiet) { const b = e.box || [e.ax, e.ay - 130, 1, 1]; F.number(e.ax, b[1] - 8, dmg, '#8f98b5'); F.sfx('step'); F.debris(e.ax + e.face * 6, b[1] + b[3] * 0.6, 2, LEAVES); }
      if ((e.state === 'idle' || e.state === 'drift') && e.fl <= 0) { e.fl = 90; e.state = 'flinch'; F.anim(e, 'hurt', true); e.vx = e.under > 0 ? 0 : -e.face * 1.4; }   // (over a man under him he holds his place)
      return false;
    }
    if (listening(e) && e.hp - dmg > 0) {
      go(e, F, 'startle'); e.harmless = true; e.wary = true; e.fl = 0; F.sfx('squelch'); F.sfx('groan'); F.shake(6); F.freeze(4);
      for (const s of F.G.foeShots || []) if (s.from === e && s.ans) s.dead = true;   // what was coming for the noise is forgotten
      const q = pt(e, F, 'eye') || [e.ax, e.ay - 120]; F.debris(q[0], q[1], 5, ['#d9a633', '#f7d868', '#ffe070']);
      return true;
    }
    return true;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G;
    // behind him: dust sifting from the vault where the folios will fall, the blots of the dive, the runes of the erasure
    for (const f of e.fx) {
      if (f.k === 'dust') { const top = Math.max(2 * TILE, G.cam.y) - cy, bot = f.land - cy, h = bot - top; if (h <= 0 || f.t > f.warn + 24) continue;
        // a sifting column (thickening as the fall comes), and a little heap growing on the boards where it lands
        const n = Math.min(22, 6 + (f.t >> 2));
        for (let i = 0; i < n; i++) { const yy = top + ((f.t * (1.4 + (i % 3) * 0.5) + i * 47) % h), xx = f.x - cx + ((i * 5) % 13) - 6 + Math.sin(f.t * 0.08 + i * 1.9) * 2; ctx.fillStyle = DUST[i % 3]; ctx.fillRect(Math.round(xx), Math.round(yy), 2, i % 4 ? 2 : 3); }
        const heap = Math.min(6, 1 + Math.floor(f.t / 8)), hx = Math.round(f.x - cx), hy = Math.round(bot);
        ctx.fillStyle = DUST[2]; ctx.fillRect(hx - heap * 2, hy - 1, heap * 4, 1); ctx.fillStyle = DUST[0]; ctx.fillRect(hx - heap - 2, hy - 2, heap * 2 + 4, 1); ctx.fillStyle = DUST[1]; if (heap > 2) ctx.fillRect(hx - heap + 1, hy - 3, heap * 2 - 2, 1); }
      else if (f.k === 'blot') F.drawFrame(ctx, e, BLOTN[f.i], f.x - cx, f.y - cy, false, null);
      else if (f.k === 'rune' && f.t >= 0) { const s = f.t < f.fuse - 20 ? 0 : f.t < f.fuse - 8 ? 1 : 2; if (s === 2 && (f.t & 2)) continue; F.drawFrame(ctx, e, RUNEN[f.i][s], f.x - cx, f.y - cy, false, null); }
      else if (f.k === 'hark') F.drawFrame(ctx, e, 'hark_' + Math.min(2, Math.floor(f.t / 5)), f.x - cx, f.y - cy, false, null);
    }
    const x = Math.round(e.ax - cx), y = Math.round(e.ay - cy), q = e.counterArt;
    if (q && q.blocked && q.age - q.blocked < 8) e.flash = 0;   // a blow his closed book turned does not flash
    F.drawAnim(ctx, e, x, y);
    // the raised nib glints as the line is fixed (the dive, the full stop)
    if (e.glint > 0) { const n = mark(e, F, e.anim, F.frame(e), 'nib', null); if (n) F.drawFrame(ctx, e, e.glint > 8 ? 'flare_1' : 'flare_0', x + e.face * n[0], y + n[1], false, null); }
    // the Ledger torn, his spectacles blaze (not while he listens, nor fallen)
    if (e.p2 && !DARK[e.state]) { const q = mark(e, F, e.anim, F.frame(e), 'eye', null); if (q) F.drawFrame(ctx, e, (e.t >> 3) & 1 ? 'flare_1' : 'flare_0', x + e.face * q[0], y + q[1], false, null); }
    for (const f of e.fx) if (f.k === 'leaf') F.drawFrame(ctx, e, PAGEN[headingOf(f.vx, f.vy, 16)], f.x - cx, f.y - cy, false, null);
    for (const o of e.orbit) if (o.up) F.drawFrame(ctx, e, PAGEN[headingOf(-Math.sin(o.a), Math.cos(o.a) * 0.8, 16)], Math.round(o.x - cx), Math.round(o.y - cy), false, null);   // his ring (not shots: only a leaf sent at a noise cuts)
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.vx = e.vy = 0; e.dt = 0; e.orbit.length = 0; e.fx.length = 0; e.harmless = true;
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  // arched back in the air; then the face goes from the cowl and the empty robe sinks to the boards under it, and
  // there it comes apart in leaves
  dieThink(e, F) {
    const floor = F.G.rh - 2 * TILE, fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.dt++; e.box = [e.ax, -999, 1, 1];
    const leaves = (n, y) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + e.dt; e.fx.push({ k: 'leaf', x: e.ax + Math.cos(a) * 16, y: e.ay - y + Math.sin(a) * 26, vx: Math.cos(a) * F.rnd(1.4, 2.8), vy: Math.sin(a) * 2 - 1.2, t: 0 }); } };
    if (first && fr === 1) { F.shake(9); F.sfx('squelch'); leaves(10, 100); const b = [e.ax - e.face * 30, e.ay - 130]; F.debris(b[0], b[1], 8, ['#7a1124', '#a81d2b', '#d9a633', '#f4ecd0']); F.debris(e.ax + e.face * 44, e.ay - 140, 6, LEAVES); }
    if (first && fr === 2) { F.sfx('gore'); F.debris(e.ax + e.face * 20, e.ay - 124, 8, ['#d2c6b0', '#a8988e', '#d9a633', '#26387a']); F.spawnFx('burst', e.ax + e.face * 20, e.ay - 124); }
    if (fr >= 2) {   // the emptied robe sinks; it is held as it is until it lies on the boards
      const l = F.floorAt(e.ax, e.ay - 6, floor + 4), land = l === null ? floor : l;
      if (e.ay < land) { e.vy = Math.min(5, (e.vy || 0) + 0.2); e.ay = Math.min(land, e.ay + e.vy); if (fr === 3) e.at = Math.min(e.at, 30); if (e.ay >= land) { F.sfx('thud'); F.shake(8); F.spawnFx('dust', e.ax - 24, land); F.spawnFx('dust', e.ax + 24, land); } }
    }
    if (first && fr >= 4) { F.shake(fr === 7 ? 10 : 4); if (fr === 4) F.sfx('gore'); leaves(8, 20 + (7 - fr) * 22); F.debris(e.ax + F.rnd(-20, 20), e.ay - F.rnd(10, 90), 6, ['#dcd0ae', '#b6a68e', '#8a7a74', '#26387a']); }
    effects(e, F); e.x = e.ax; e.y = e.ay; lift(F, e.ay - 164);
    if (F.done(e)) {   // the heap lies a moment under the last of the leaves, and is gone
      if (!e.end) { e.end = e.dt; F.spawnFx('burst_big', e.ax, e.ay - 24); leaves(12, 30); F.debris(e.ax, e.ay - 20, 12, LEAVES); F.sfx('thud'); }
      if (e.dt > e.end + 40) { F.spawnFx('dust', e.ax, e.ay); F.gone(e); }
    }
  },
};

// the view leans up to keep his head in it, as far as it can while the hero stays well inside it (a short phone screen)
function lift(F, top) { const G = F.G, p = F.p, wh = G.wh || G.vh, want = Math.max(0, p.y - wh + 40, Math.min(p.y - wh * 0.66, top - 30)); if (want < G.cam.y) G.cam.y += (want - G.cam.y) * 0.5; }
function go(e, F, state, anim = state) { e.state = state; F.anim(e, anim, true); }
function rest(e, F, n) { e.state = 'idle'; e.cd = T2(e, n + F.irnd(0, 24)); F.anim(e, 'idle'); }
// what he does next: every blow of the round once, in an order drawn afresh each time (the lance and the hush twice,
// never the same thing twice running, the hush never first)
function pick(e, F) {
  if (!e.bag.length) { const L = e.p2 ? ['riffle', 'draw', 'write', 'hush', 'summon', 'draw', 'write', 'hush'] : ['riffle', 'draw', 'hush', 'summon', 'draw', 'hush'];
    for (let n = 0; n < 12; n++) { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(F.rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L[L.length - 1] !== e.lastK && L[L.length - 1] !== 'hush' && !L.some((k, i) => i && k === L[i - 1])) break; }
    e.bag = L; }
  return (e.lastK = e.bag.pop());
}

// a razor leaf: drawn at the heading it flies, straight along the fan (the middle ones close together at his chest,
// so one stroke of the blade cuts them out of the air)
function leaf(F, e, x, y, vx, vy) {
  return F.shoot(e, { x, y, vx, vy, r: 5, dmg: Math.round(F.st(e).atk * LEAF), life: 240, parry: true, frames: PAGEF[headingOf(vx, vy, 16)], dur: 99 });
}
// he listens (a blow from a leap startles him): the hush, and the end of his coming into it
function listening(e) { return e.state === 'hush' || (e.state === 'hushUp' && e.at > 12); }
// anything of his still on its way: a missile or a token (not a leaf still going round him), a column of dust, a rune
function inAir(e, F) { return (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.pierce) || e.fx.some((f) => (f.k === 'dust' && f.books < f.n) || f.k === 'rune'); }
// dust sifts down over x onto the first boards from about y0 down; after warn ticks the folios follow it, n of them
function fall(e, x, warn, n, y0) { e.fx.push({ k: 'dust', x, y0, t: 0, warn, n, books: 0, land: 0 }); }

// ---- the hush
// what he hears: a swing of the blade, a landing, a dash or a slide (and once he has been startled, a jump leaving the
// boards: a leap must find him before what it called down comes). Returns where the noise was made, or null
function listen(e, F, reset) {
  const p = F.p, at = [p.x, p.y - 30]; let nz = null;
  if (!reset && !p.dead) {
    if (p.atk && p.atk !== e.pa) nz = [p.x + p.face * 12, p.y - 30];
    else if (p.onGround && !e.pg && e.air > 8) nz = [p.x, p.y - 8];
    else if ((p.state === 'dash' || p.state === 'slide') && p.state !== e.ps) nz = at;
    else if (e.wary && e.pg && !p.onGround && p.vy < 0) nz = [p.x, p.y - 8];   // once startled, he hears a jump leave the boards too
  }
  e.pa = p.atk; e.ps = p.state; e.air = p.onGround ? 0 : (e.air || 0) + 1; e.pg = p.onGround;
  return nz;
}
// the answer to a noise at (x, y). While his ring stands, the whole ring: every leaf quivers, then goes, the nearest
// first, and he hangs bare until they grow back (so a noise made on purpose, away from where he will stand, strips
// him); else a ledger off his back. A line shows the way; it flies at where the noise WAS, and there it drops onto the
// boards (a step off the spot is enough)
function answer(e, F, x, y) {
  const land = F.floorAt(x, y - 4, y + 90) ?? y + 30;
  const fly = (s, sp) => { const d = Math.hypot(x - s.x, y - s.y) || 1; s.vx = ((x - s.x) / d) * sp; s.vy = ((y - s.y) / d) * sp; s.left = Math.ceil(d / sp); };
  const drop = (s) => { if (s.left > 0 && !--s.left) { s.vx *= 0.15; s.vy = 2.4; } if (s.left === 0 && s.y >= land - 4) s.dead = true; };
  const ring = e.p2 ? e.orbit.filter((o) => o.up).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)) : [];
  if (ring.length) { ring.forEach((o, i) => { o.up = false; o.gone = 260; if (!i) F.rune(o.x, o.y, 16 + 4 * ring.length, { to: [x, y] });
    F.shoot(e, { x: o.x, y: o.y, vx: 0, vy: 0, r: 5, dmg: Math.round(F.st(e).atk * RING), life: 150 + i * 4, parry: true, ghost: true, ans: true, ring: true, wait: 16 + i * 4, frames: PAGEF[headingOf(-Math.sin(o.a), Math.cos(o.a) * 0.8, 16)], dur: 99,
      think(q) { if (q.wait > 0) { q.x += (q.wait & 2 ? 1 : -1); if (!--q.wait) { fly(q, 4.6); q.frames = PAGEF[headingOf(q.vx, q.vy, 16)]; F.sfx('swing'); } } else { drop(q); q.frames = PAGEF[headingOf(q.vx, q.vy, 16)]; } } }); }); return; }
  const bx = e.ax - e.face * 22, by = e.ay - 104;
  F.rune(bx, by, 18, { to: [x, y] });
  F.shoot(e, { x: bx, y: by, vx: 0, vy: 0, r: 7, dmg: Math.round(F.st(e).atk * LEDGER), life: 150, parry: true, ghost: true, ans: true, wait: 18, frames: BOOKA, dur: 3,
    think(s) { if (s.wait > 0) { s.x = e.ax - e.face * 22; s.y = e.ay - 104 - (18 - s.wait) * 0.6; s.vx = s.vy = 0; if (!--s.wait) { fly(s, 5.2); F.sfx('swing'); } } else drop(s); },
    onEnd(s, F2) { F2.debris(s.x, s.y, 5, ['#f4ecd0', '#b6a68e', '#86222e', '#3c4a66']); F2.spawnFx('dust', s.x, s.y); } });
}

function effects(e, F) {
  const G = F.G, floor = G.rh - 2 * TILE, ab = F.atkBox(); let dead = false;
  for (const f of e.fx) {
    f.t++;
    if (f.k === 'dust') {
      if (!f.land) { const l = F.floorAt(f.x, f.y0 - 40, floor + 4); f.land = l === null ? floor : l; }   // the first boards at about his height or under it
      if (f.t >= f.warn && f.books < f.n && (f.t - f.warn) % 10 === 0) { f.books++;
        const land = f.land, top = Math.max(3 * TILE, Math.min(land - 120, G.cam.y - 12));
        F.shoot(e, { x: f.x + F.rnd(-5, 5), y: top, vx: F.rnd(-0.25, 0.25), vy: 1.2, g: 0.2, r: 7, dmg: Math.round(F.st(e).atk * FOLIO), life: 200, frames: f.books & 1 ? BOOKA : BOOKB, dur: 4, ghost: true,
          think(s) { if (s.y + s.vy >= land) { s.y = land - 4; s.dead = true; } },
          onEnd(s, F2) { F2.spawnFx('dust', s.x, land); F2.debris(s.x, land - 4, 5, ['#f4ecd0', '#b6a68e', '#86222e', '#3c4a66']); F2.sfx('thud'); } }); }
      if (f.books >= f.n && f.t > f.warn + 30) f.dead = dead = true;
    } else if (f.k === 'rune') {
      // wet ink until it burns white: a blade through it strikes it out
      if (f.t >= 0 && f.t < f.fuse - 8 && ab && F.overlap(ab, [f.x - 9, f.y - 9, 18, 18])) { f.dead = dead = true; F.sfx('hit'); F.debris(f.x, f.y, 6, INKS); continue; }
      if (f.t === f.fuse) { F.sfx('shot'); F.spawnFx('burst_big', f.x, f.y); F.shoot(e, { x: f.x, y: f.y, r: 13, dmg: Math.round(F.st(e).atk * RUNE), life: 6, ghost: true, draw() {} }); }
      if (f.t > f.fuse + 2) f.dead = dead = true;
    } else if (f.k === 'blot') { if (f.t > 300) f.dead = dead = true; }
    else if (f.k === 'hark') { if (f.t > 15) f.dead = dead = true; }
    else if (f.k === 'leaf') { f.vy = Math.min(1.2, f.vy + 0.05); f.vx *= 0.985; f.x += f.vx + Math.sin(f.t * 0.12) * 0.4; f.y += f.vy; if (f.y > floor - 2 || f.t > 150) f.dead = dead = true; }
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
}
// the ring of torn leaves: eight go round him; one cut out of the air (or sent after a noise) grows back after a while
function orbit(e, F) {
  if (!e.orbit.length) return;
  const low = e.state === 'land' || e.state === 'heap', cx = e.ax + e.face * 4, cy = e.ay - (low ? 40 : 76), w = e.state === 'stuck' || e.state === 'plant' || low ? 0.02 : 0.03, ab = F.atkBox();
  for (const o of e.orbit) {
    o.a += w; o.x = cx + Math.cos(o.a) * 74; o.y = cy + Math.sin(o.a) * (low ? 34 : 58);
    if (!o.up) { if (--o.gone <= 0) o.up = true; continue; }
    if (ab && F.overlap(ab, [o.x - 5, o.y - 5, 10, 10])) { o.up = false; o.gone = 180; F.sfx('hit'); F.debris(o.x, o.y, 3, LEAVES); }   // a blade cuts it; it grows back
  }
}
