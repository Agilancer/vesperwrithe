// The boss of stacks: The Last Archivist.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/_stacks_archivist.mjs (baked
// by stacks.mjs) -> atlas boss_stacks.
//
// He hangs in the air between the shelf walls, reading what he writes, and drifts from station to station (the robe
// and the leaves under it streaming behind him). Every attack has its tell:
//   FOLIO FLURRY  he rears, swings the Ledger up before his face and riffles it, the spectacles kindling; then the
//                 whole of him snaps forward behind the book and a fan of razor leaves flies at you (a blade knocks
//                 them out of the air)
//   QUILL LANCE   the quill drawn back level past his ear like a javelin, the Ledger shut and held out for the aim,
//                 the nib dripping: the level charge at your own height (when you are up on a gallery). Raised high
//                 with the nib tipped down at the boards: the dive, down at forty-five degrees, the nib driven into
//                 the floor, and he is low and open while he works it loose
//   SHELF-FALL    the Ledger shut and heaved up over his head, a cry; he brings it down like a gavel and dust sifts
//                 from the vault in three columns, then the folios come down where the dust fell
//   THE HUSH      his own: the quill laid in the shut Ledger, one long finger raised to his lips, the reading lamp
//                 turned down. He hangs low and listens, and every NOISE you make is answered: a swing of the blade
//                 that does not find him, a landing from a jump, a dash or a slide. A ring goes out from where the
//                 noise was, his head turns, and a ledger slips its strap on his back and flies at the spot (a line
//                 shows its way; a walking step is silent, so walk out from under it; three noises and he loses
//                 patience and brings the shelves down at once). Go to him on foot and strike him while he listens
//                 and he starts out of the air: the spectacles off his nose, down onto the boards in a heap of robe,
//                 groping for them, open for a long while. After that he listens from higher up (a leap, and the blow
//                 must find him).
// At half his life he tears the Ledger open: its leaves go round him in a ring that cuts (a blade cuts them, and they
// grow back), the spectacles blaze, his tells shorten and he moves faster, the shelves shed books on their own. In the
// hush it is now the leaves of his own ring that answer a noise, one for each: a noise made on purpose strips the ring
// (and the way to him is open). And he learns
//   THE ERASURE   he writes a line of the old hand across the air; the runes kindle, burn white and go off in turn.
//                 The ink is wet until it kindles: a blade through a rune strikes it out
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
// a point the painter marked on a frame (the nib, the near hand, the Ledger, the lens, the lamp), from his hem, facing right
const mark = (e, F, anim, i, name, d) => { const an = F.an({ atlas: e.atlas, kind: e.kind, anim }), q = an && an.pt && an.pt[name] && an.pt[name][i]; return q || d; };
const pt = (e, F, name) => { const q = mark(e, F, e.anim, F.frame(e), name, null); return q ? [e.ax + e.face * q[0], e.ay + q[1]] : null; };
const DOWN = { startle: 1, drop: 1, land: 1, heap: 1 }, LISTEN = { hushGo: 1, hushUp: 1, hush: 1 }, DARK = { hushUp: 1, hush: 1, glare: 1, startle: 1, drop: 1, land: 1, heap: 1, gather: 1, death: 1 };

export default {
  area: 'stacks', id: 'stacks', name: 'The Last Archivist',
  hp: 170, atk: 12, def: 1, xp: 300, gold: [60, 110], w: 20, h: 128, weak: ['fire'], resist: ['dark'], fly: true, armour: true, touch: 0.5, bloodless: true,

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
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE, room = Math.max(0, (G.wh || G.vh) - 200), H = F.clamp(room + 20, 40, 90);   // how high he may hang and still be seen whole: less on a short screen
    if (p.onGround) e.gy = p.y; const gy = e.gy ?? floor;   // the boards he last stood on: the floor or a gallery
    const NIB = mark(e, F, 'lance', 1, 'nib', [104, -92]), HAND = mark(e, F, 'lance', 1, 'hand', [74, -92]), STUCK = mark(e, F, 'stuck', 1, 'nib', [60, 1]);
    if (e.fl > 0) e.fl--;
    // the half-life: he tears the Ledger open (between attacks, never in the middle of one)
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'idle' || e.state === 'drift' || e.state === 'flinch')) { e.p2 = true; go(e, F, 'tear'); F.sfx('groan'); F.shake(6); }
    const toward = (tx, ty, sp) => { const dx = tx - e.ax, dy = ty - e.ay, d = Math.hypot(dx, dy); if (d < 1) { e.vx = e.vy = 0; return true; } const v = Math.min(sp, d * 0.08 + 0.3); e.vx = (dx / d) * v; e.vy = (dy / d) * v; return false; };
    const faceHim = () => { if (Math.abs(p.x - e.ax) > 6) e.face = Math.sign(p.x - e.ax); };
    switch (e.state) {
      case 'flinch': e.vx *= 0.85; e.vy *= 0.85; if (F.done(e)) { e.state = 'drift'; F.anim(e, 'idle'); } break;
      case 'idle': case 'drift': {
        faceHim();
        // a station a few strides off him (where there is room), low enough to be struck from the floor or high by the galleries
        if (e.state === 'idle') { let side = F.rnd() < 0.5 ? -1 : 1; if (p.x + side * 200 > G.rw - WALL || p.x + side * 200 < WALL) side = -side;
          e.st = [F.clamp(p.x + side * F.rnd(110, 190), WALL, G.rw - WALL), Math.min(floor, gy - (F.rnd() < 0.45 ? Math.min(72, room) : Math.min(24, room * 0.4)))]; e.state = 'drift'; }
        toward(e.st[0], e.st[1], e.p2 ? 2.2 : 1.6);
        // under way the trunk leads and the cloth streams; backing off it swings out before him; else he hangs and reads
        const fw = e.vx * e.face, want = fw > 0.6 ? 'glide' : fw < -0.6 ? 'back' : Math.abs(fw) < 0.3 ? 'idle' : e.anim; F.anim(e, want === 'glide' || want === 'back' || want === 'idle' ? want : 'idle');
        if (--e.cd <= 0) {
          const k = pick(e, F); e.vx *= 0.3; e.vy *= 0.3;
          if (k === 'draw') {   // the side with room for the run, the line fixed when the tell ends
            e.dive = p.onGround && gy >= floor - 8; e.dy = gy; const D = e.dive ? H + STUCK[0] : 180;   // on the floor the dive; up on a gallery (or in the air) the level charge
            e.side = p.x - D < WALL ? 1 : p.x + D > G.rw - WALL ? -1 : e.ax < p.x ? -1 : 1; e.face = -e.side;
            go(e, F, 'draw', e.dive ? 'drawDive' : 'draw'); F.sfx('swing');
          } else if (k === 'hush') {
            let side = e.ax < p.x ? -1 : 1; if (p.x + side * 150 > G.rw - WALL || p.x + side * 150 < WALL) side = -side;
            e.st = [F.clamp(p.x + side * 140, WALL, G.rw - WALL), Math.min(floor, gy - Math.min(e.wary ? 64 : 20, room))];
            go(e, F, 'hushGo', 'glide'); e.hk = 0; e.ht = 0;
          } else { go(e, F, k); F.sfx(k === 'summon' ? 'groan' : k === 'write' ? 'cast' : 'tick'); }
        }
        break;
      }
      // ---- the folio flurry
      case 'riffle': e.vx *= 0.9; e.vy *= 0.9; faceHim(); if (e.at % 10 === 5) F.cue('riffle', .7); if (F.done(e)) { go(e, F, 'fling'); F.sfx('dash'); e.vx = e.face * 1.6; } break;
      case 'fling':
        e.vx *= 0.86; e.vy *= 0.9;
        if (e.at === 3) { const b = pt(e, F, 'book') || [e.ax + e.face * 60, e.ay - 100], hx = b[0] + e.face * 8, hy = b[1] - 8, a0 = Math.atan2(p.x - hx, p.y - 30 - hy), n = e.p2 ? 7 : 5, sp = e.p2 ? 3 : 2.5;
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.24; leaf(F, e, hx, hy, Math.sin(a) * sp, Math.cos(a) * sp); } F.sfx('swing'); F.debris(hx, hy, 4, LEAVES); }
        if (F.done(e)) rest(e, F, 36); break;
      // ---- the quill lance: drawn back to its mark, held still, then driven along the line
      case 'draw': {
        e.face = -e.side;
        const D = e.dive ? H + STUCK[0] : 180, tx = F.clamp(p.x + e.side * D, WALL, G.rw - WALL), ty = e.dive ? e.dy - H : Math.min(floor - 4, p.y - 40 - NIB[1]);
        if (e.at < 22) toward(tx, Math.max(9 * TILE, ty), 3.2); else { e.vx *= 0.7; e.vy *= 0.7; }
        if (e.at % 8 === 0) { const n = pt(e, F, 'nib'); if (n) F.debris(n[0], n[1] + 4, 1, INKS); }
        if (e.at >= T2(e, 26) + 14) { const sp = e.p2 ? 6.2 : 5.2; go(e, F, e.dive ? 'dive' : 'lance'); F.sfx('swingHeavy'); e.run = 0;
          if (e.dive) { e.vx = e.face * sp * 0.7071; e.vy = sp * 0.7071; } else { e.vx = e.face * sp; e.vy = 0; } }
        break; }
      case 'lance': case 'dive': {
        e.run++; if (e.at >= 15) e.at = 3;   // the stretch, held while he flies (its two frames in turn: the cloth streaming)
        if (e.run % 3 === 0) F.afterimage(e, 'ghost');
        if (e.dive && e.ay + e.vy >= e.dy) {   // into the boards, if there are boards under the nib; else he pulls up short
          const bx = e.ax + e.face * STUCK[0], y = e.dy; e.ay = y; e.vx = e.vy = 0; e.x = e.ax; e.y = e.ay;
          if (F.floorAt(bx, y - 3, y + 3) === null) { go(e, F, 'recover', 'lanceEnd'); break; }
          go(e, F, 'stuck'); e.stuck = 0; F.shake(6); F.sfx('thud'); F.freeze(3); hitBox(F, e, [bx - 10, y - 26, 20, 26], Math.round(F.st(e).atk * 1.2));
          F.spawnFx('dust', bx, y); F.debris(bx, y - 2, 8, BOARDS); F.debris(bx, y - 4, 5, INKS); e.fx.push({ k: 'blot', x: bx, y, i: F.irnd(0, 2), t: 0 });
          break;
        }
        if (e.ax + e.vx <= WALL || e.ax + e.vx >= G.rw - WALL || e.run > 75) { e.vx *= 0.15; e.vy *= 0.15; go(e, F, 'recover', 'lanceEnd'); break; }
        const n = pt(e, F, 'nib'), h = pt(e, F, 'hand');
        if (n && h) { const m = [(n[0] + h[0]) / 2, (n[1] + h[1]) / 2];   // the nib and the shaft before the fist
          hitBox(F, e, e.dive ? [Math.min(n[0], m[0]) - 4, Math.min(n[1], m[1]) - 4, Math.abs(n[0] - m[0]) + 8, Math.abs(n[1] - m[1]) + 8] : [Math.min(h[0], n[0]), n[1] - 6, Math.abs(n[0] - h[0]), 12], Math.round(F.st(e).atk * 1.2)); }
        break; }
      case 'stuck': e.vx = e.vy = 0; if (e.at >= 28) e.at = 4; if (++e.stuck % 16 === 0) F.debris(e.ax + e.face * STUCK[0], e.ay - 2, 2, BOARDS);
        if (e.stuck > T2(e, 54)) { go(e, F, 'pull'); F.sfx('dash'); } break;
      case 'pull': if (e.at === 6) { F.debris(e.ax + e.face * STUCK[0], e.ay - 6, 4, INKS); F.sfx('swing'); } if (e.at > 6) e.vy = -1.2; if (F.done(e)) rest(e, F, 24); break;
      case 'recover': e.vx *= 0.9; e.vy *= 0.9; if (F.done(e)) rest(e, F, 30); break;
      // ---- the shelf-fall
      case 'summon': e.vx *= 0.85; e.vy *= 0.85; faceHim(); if (F.done(e)) { go(e, F, 'slam'); F.sfx('swingHeavy'); } break;
      case 'slam':
        if (e.at === 3) { F.shake(8); F.sfx('door'); const d = F.rnd(84, 110), xs = [p.x, p.x + d, p.x - d]; if (e.p2) xs.push(p.x + (F.rnd() < 0.5 ? -2 : 2) * d);
          for (const x of xs) if (x > 7 * TILE + 8 && x < G.rw - 7 * TILE - 8) fall(e, x, T2(e, 50), 3, p.y); }
        if (F.done(e)) rest(e, F, 40); break;
      // ---- the half-life: the Ledger torn open, its leaves set going round him
      case 'tear': e.vx *= 0.9; e.vy *= 0.9;
        if (e.at === 9) { F.shake(10); F.freeze(5); F.sfx('gore'); const b = pt(e, F, 'book') || [e.ax, e.ay - 140]; F.debris(b[0], b[1], 14, LEAVES); F.spawnFx('burst_big', b[0], b[1]); for (let i = 0; i < 8; i++) e.orbit.push({ a: (i / 8) * Math.PI * 2, s: null, gone: 0 }); }
        if (F.done(e)) rest(e, F, 30); break;
      // ---- the erasure: a line of runes through where he stands, set off one after another
      case 'write':
        e.vx *= 0.9; e.vy *= 0.9; faceHim();
        if (e.at === 14) { const tilt = F.rnd() < 0.5 ? 0 : F.rnd() < 0.5 ? -1 : 1, y0 = p.y - 30;
          for (let i = 0; i < 7; i++) { const x = p.x + (i - 3) * 34, y = F.clamp(y0 + (i - 3) * 20 * tilt, 4 * TILE, floor - 14); if (x < WALL - 30 || x > G.rw - WALL + 30) continue;
            e.fx.push({ k: 'rune', x, y, i: i & 3, t: -i * 4, fuse: T2(e, 66) }); } }
        if (F.done(e)) rest(e, F, 34); break;
      // ---- the hush: he comes down to hang near him, a finger to his lips, and listens
      case 'hushGo': {   // he comes to hang a few strides off him first
        const near = toward(e.st[0], e.st[1], 3.4) || Math.hypot(e.st[0] - e.ax, e.st[1] - e.ay) < 26; e.face = Math.sign(e.vx) || e.face; F.anim(e, Math.abs(e.vx) > 0.9 ? 'glide' : 'idle');
        if (near || ++e.ht > 110) { faceHim(); go(e, F, 'hushUp'); F.sfx('tick'); e.ht = 0; if (!e.hushes++) G.msg = { text: 'SILENCE IN THE STACKS.', t: 0, x: e.ax, y: e.ay - 100 }; }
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
      case 'heap': e.vx = e.vy = 0; if (++e.down > T2(e, 110)) { go(e, F, 'gather'); F.sfx('rise'); } break;
      case 'gather': e.vx = 0; e.vy = e.at > 14 ? -1.3 : 0; if (e.at === 16) e.harmless = false; if (F.done(e)) { e.harmless = false; rest(e, F, 16); } break;
    }
    // in the air: never into the shelf walls, the vault or the boards
    e.ax = F.clamp(e.ax + e.vx, WALL, G.rw - WALL); e.ay = F.clamp(e.ay + e.vy, 6 * TILE + 128, floor);
    orbit(e, F); effects(e, F);
    if (e.p2 && --e.shed <= 0) { e.shed = F.irnd(200, 300); if (!LISTEN[e.state] && !DOWN[e.state]) fall(e, F.clamp(p.x + F.rnd(-120, 120), 8 * TILE, G.rw - 8 * TILE), 56, 2, p.y); }
    // the body that can be struck: low and forward when the nib is in the boards, a heap when he has fallen
    e.x = e.ax; e.y = e.ay; lift(F, e.ay - (e.state === 'summon' || e.state === 'tear' ? 186 : 164));
    // the body that can be struck lies where the painter put it: about the line from his waist to his lenses
    const b = e.box, fr = F.frame(e), hp = mark(e, F, e.anim, fr, 'hip', [0, -72]), ey = mark(e, F, e.anim, fr, 'eye', [34, -124]);
    if (e.state === 'lance') { b[0] = e.ax - 24 + e.face * 26; b[1] = e.ay - 122; b[2] = 48; b[3] = 60; }
    else if (e.state === 'dive') { b[0] = e.ax - 25 + e.face * 34; b[1] = e.ay - 126; b[2] = 50; b[3] = 76; }
    else { const top = Math.min(ey[1] - 20, hp[1] - 50), bot = Math.min(0, hp[1] + 52), w = DOWN[e.state] || e.state === 'stuck' ? 50 : 40; b[0] = e.ax + e.face * ((hp[0] + ey[0]) / 2 - 6) - w / 2; b[1] = e.ay + top; b[2] = w; b[3] = bot - top; }
  },

  // tearing the Ledger he is not to be touched; struck while he drifts he flinches (not more than once a second and a
  // half); struck while he listens he starts out of the air
  hit(e, dmg, a, F) {
    if (e.state === 'tear' && e.at < 24) return false;
    if ((e.state === 'hush' || (e.state === 'hushUp' && e.at > 12)) && e.hp - dmg > 0) {
      go(e, F, 'startle'); e.harmless = true; e.wary = true; e.fl = 0; F.sfx('squelch'); F.sfx('groan'); F.shake(6); F.freeze(4);
      for (const s of F.G.foeShots || []) if (s.from === e && s.ans) s.dead = true;   // what was coming for the noise is forgotten
      const q = pt(e, F, 'eye') || [e.ax, e.ay - 120]; F.debris(q[0], q[1], 5, ['#d9a633', '#f7d868', '#ffe070']);
      return true;
    }
    if ((e.state === 'idle' || e.state === 'drift') && e.fl <= 0 && e.hp - dmg > 0) { e.fl = 90; e.state = 'flinch'; F.anim(e, 'hurt', true); e.vx = -e.face * 1.4; }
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
    const x = Math.round(e.ax - cx), y = Math.round(e.ay - cy);
    F.drawAnim(ctx, e, x, y);
    // the Ledger torn, his spectacles blaze (not while he listens, nor fallen)
    if (e.p2 && !DARK[e.state]) { const q = mark(e, F, e.anim, F.frame(e), 'eye', null); if (q) F.drawFrame(ctx, e, (e.t >> 3) & 1 ? 'flare_1' : 'flare_0', x + e.face * q[0], y + q[1], false, null); }
    for (const f of e.fx) if (f.k === 'leaf') F.drawFrame(ctx, e, PAGEN[headingOf(f.vx, f.vy, 16)], f.x - cx, f.y - cy, false, null);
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
// what he does next: every blow of the round once, in an order drawn afresh each time (the lance twice, never the
// same thing twice running, the hush never first)
function pick(e, F) {
  if (!e.bag.length) { const L = e.p2 ? ['riffle', 'draw', 'write', 'summon', 'draw', 'write', 'hush'] : ['riffle', 'draw', 'summon', 'draw', 'hush'];
    for (let n = 0; n < 12; n++) { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(F.rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L[L.length - 1] !== e.lastK && L[L.length - 1] !== 'hush' && !L.some((k, i) => i && k === L[i - 1])) break; }
    e.bag = L; }
  return (e.lastK = e.bag.pop());
}

// a razor leaf: drawn at the heading it flies; turns a little toward him for its first moments; a blade knocks it down
function leaf(F, e, x, y, vx, vy) {
  return F.shoot(e, { x, y, vx, vy, r: 5, dmg: Math.round(F.st(e).atk * 0.6), life: 240, parry: true, frames: PAGEF[headingOf(vx, vy, 16)], dur: 99, home: 0.03,
    think(s) { if (s.t > 36) s.home = 0; s.frames = PAGEF[headingOf(s.vx, s.vy, 16)]; } });
}
// dust sifts down over x onto the first boards from about y0 down; after warn ticks the folios follow it, n of them
function fall(e, x, warn, n, y0) { e.fx.push({ k: 'dust', x, y0, t: 0, warn, n, books: 0, land: 0 }); }

// ---- the hush
// what he hears: a swing of the blade, a landing, a dash or a slide. Returns where the noise was made, or null
function listen(e, F, reset) {
  const p = F.p, at = [p.x, p.y - 30]; let nz = null;
  if (!reset && !p.dead) {
    if (p.atk && p.atk !== e.pa) nz = [p.x + p.face * 12, p.y - 30];
    else if (p.onGround && !e.pg && e.air > 8) nz = [p.x, p.y - 8];
    else if ((p.state === 'dash' || p.state === 'slide') && p.state !== e.ps) nz = at;
  }
  e.pa = p.atk; e.ps = p.state; e.air = p.onGround ? 0 : (e.air || 0) + 1; e.pg = p.onGround;
  return nz;
}
// the answer to a noise at (x, y). A leaf of the ring, while there is one (it quivers, then goes); else a ledger off
// his back. A line shows the way it will take; it flies at where the noise WAS
function answer(e, F, x, y) {
  const fly = (s, sp) => { const d = Math.hypot(x - s.x, y - s.y) || 1; s.vx = ((x - s.x) / d) * sp; s.vy = ((y - s.y) / d) * sp; };
  const o = e.p2 && e.orbit.filter((q) => q.s && !q.s.dead).sort((a, b) => Math.hypot(a.s.x - x, a.s.y - y) - Math.hypot(b.s.x - x, b.s.y - y))[0];
  if (o) { const s = o.s; o.s = null; o.gone = 200; s.ans = true; s.wait = 16; s.pierce = false; s.life = s.t + 150; s.vx = s.vy = 0; F.rune(s.x, s.y, 16, { to: [x, y] });
    s.think = (q) => { if (q.wait > 0) { q.x += (q.wait & 2 ? 1 : -1); if (!--q.wait) { fly(q, 4.6); q.frames = PAGEF[headingOf(q.vx, q.vy, 16)]; F.sfx('swing'); } } }; return; }
  const bx = e.ax - e.face * 22, by = e.ay - 104;
  F.rune(bx, by, 18, { to: [x, y] });
  F.shoot(e, { x: bx, y: by, vx: 0, vy: 0, r: 7, dmg: Math.round(F.st(e).atk * 0.8), life: 150, parry: true, ghost: true, ans: true, wait: 18, frames: BOOKA, dur: 3,
    think(s) { if (s.wait > 0) { s.x = e.ax - e.face * 22; s.y = e.ay - 104 - (18 - s.wait) * 0.6; s.vx = s.vy = 0; if (!--s.wait) { fly(s, 5.2); F.sfx('swing'); } } else if (!s.ghostOff && s.t > 26) { s.ghost = false; s.ghostOff = 1; } },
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
        F.shoot(e, { x: f.x + F.rnd(-5, 5), y: top, vx: F.rnd(-0.25, 0.25), vy: 1.2, g: 0.2, r: 7, dmg: Math.round(F.st(e).atk * 0.8), life: 200, frames: f.books & 1 ? BOOKA : BOOKB, dur: 4, ghost: true,
          think(s) { if (s.y + s.vy >= land) { s.y = land - 4; s.dead = true; } },
          onEnd(s, F2) { F2.spawnFx('dust', s.x, land); F2.debris(s.x, land - 4, 5, ['#f4ecd0', '#b6a68e', '#86222e', '#3c4a66']); F2.sfx('thud'); } }); }
      if (f.books >= f.n && f.t > f.warn + 30) f.dead = dead = true;
    } else if (f.k === 'rune') {
      // wet ink until it burns white: a blade through it strikes it out
      if (f.t >= 0 && f.t < f.fuse - 8 && ab && F.overlap(ab, [f.x - 9, f.y - 9, 18, 18])) { f.dead = dead = true; F.sfx('hit'); F.debris(f.x, f.y, 6, INKS); continue; }
      if (f.t === f.fuse) { F.sfx('shot'); F.spawnFx('burst_big', f.x, f.y); F.shoot(e, { x: f.x, y: f.y, r: 13, dmg: Math.round(F.st(e).atk * 0.9), life: 6, ghost: true, draw() {} }); }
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
  const low = e.state === 'land' || e.state === 'heap', cx = e.ax + e.face * 4, cy = e.ay - (low ? 40 : 76), w = e.state === 'stuck' || low ? 0.02 : 0.03;
  for (const o of e.orbit) {
    o.a += w;
    const x = cx + Math.cos(o.a) * 74, y = cy + Math.sin(o.a) * (low ? 34 : 58);
    if (o.s && o.s.dead) { o.s = null; o.gone = 180; }
    if (!o.s) { if (--o.gone > 0) continue; o.s = F.shoot(e, { x, y, r: 5, dmg: Math.round(F.st(e).atk * 0.5), life: 1e9, parry: true, ghost: true, pierce: true, frames: PAGEF[0], dur: 99 }); }
    const s = o.s; s.vx = x - s.x; s.vy = y - s.y; s.frames = PAGEF[headingOf(-Math.sin(o.a), Math.cos(o.a) * 0.8, 16)];
  }
}
