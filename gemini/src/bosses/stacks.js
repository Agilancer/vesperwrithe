// The boss of stacks: The Last Archivist.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/stacks.mjs -> atlas boss_stacks.
//
// He hangs in the air between the shelf walls and drifts from station to station. Every attack has its tell:
//   FOLIO FLURRY  he swings the Ledger round before him and riffles it, the spectacles kindling; then flings it open
//                 and a fan of razor leaves flies at you (a blade knocks them out of the air)
//   QUILL LANCE   he draws the quill back past his ear and the nib drips, then holds still on the line he will take.
//                 On the floor you get the dive: down at forty-five degrees, the nib driven into the boards, and he is
//                 low and open while he works it loose. Up on a gallery you get the level charge at your own height.
//   SHELF-FALL    the Ledger shut and lifted high, a cry; he slams it down and dust sifts from the vault in three
//                 columns, then the folios come down where the dust fell
// At half his life he tears the Ledger open: its leaves go round him in a ring that cuts (a blade cuts them, and they
// grow back), his tells shorten and he moves faster, the shelves shed books on their own, and he learns
//   THE ERASURE   he writes a line of the old hand across the air; the runes kindle, burn white and go off in turn
// He dies arched back with his arms flung wide; the robe empties and comes down in a storm of leaves.
const TILE = 16;
const PAGEF = Array.from({ length: 16 }, (_, i) => ['page_' + i]), PAGEN = PAGEF.map((f) => f[0]);
const BOOKA = Array.from({ length: 8 }, (_, i) => 'book_' + i), BOOKB = Array.from({ length: 8 }, (_, i) => 'bookb_' + i);
const RUNEN = [0, 1, 2, 3].map((i) => [0, 1, 2].map((k) => `rune_${i}_${k}`)), BLOTN = ['blot_0', 'blot_1', 'blot_2'];
const DUST = ['#b6a68e', '#dcd0ae', '#8a7a74'];   // pale against the dark of the shelves
const headingOf = (vx, vy, n) => ((Math.round((Math.atan2(vx, vy) * n) / (Math.PI * 2)) % n) + n) % n;   // 0 down, n/4 forward (x+)
// a blow against any box in the world (the core's strike() takes one from the feet, facing)
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));   // tells and rests shorten in the second phase
const WALL = 7 * TILE + 26;                                // how near the shelf walls his middle may come
// where the nib is (from his hem, facing right) at the lance's stretch, in the dive, and driven into the boards;
// read from the atlas once it is in, these until then
const REACH = { nib: [94, -94], hand: [68, -94], dive: [80, -46], stuck: [62, 4] };
const CYCLE1 = ['riffle', 'draw', 'summon', 'draw'], CYCLE2 = ['riffle', 'draw', 'write', 'summon', 'draw', 'write'];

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
    e.ax = e.x; e.ay = e.y - 70; e.face = -1; e.state = 'idle'; e.cd = 80; e.pick = 0; e.fx = []; e.orbit = []; e.shed = 240; e.bob = 0; e.reach = null; e.fl = 0;
    e.box = [e.ax - 20, e.ay - 128, 40, 116];
  },

  think(e, F) {
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE, room = Math.max(0, (G.wh || G.vh) - 190), H = F.clamp(room + 20, 40, 90);   // how high he may hang and still be seen whole: less on a short screen
    if (p.onGround) e.gy = p.y; const gy = e.gy;   // the boards he last stood on: the floor or a gallery
    if (!e.reach) { const R = F.an({ atlas: e.atlas, kind: e.kind, anim: 'reach' }); if (R) e.reach = R; }
    const R = e.reach || REACH;
    e.bob += 0.05; if (e.fl > 0) e.fl--;
    // the half-life: he tears the Ledger open (between attacks, never in the middle of one)
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'idle' || e.state === 'move' || e.state === 'flinch')) { e.p2 = true; go(e, F, 'tear'); F.sfx('groan'); F.shake(6); }
    const toward = (tx, ty, sp) => { const dx = tx - e.ax, dy = ty - e.ay, d = Math.hypot(dx, dy); if (d < 1) { e.vx = e.vy = 0; return true; } const v = Math.min(sp, d * 0.08 + 0.3); e.vx = (dx / d) * v; e.vy = (dy / d) * v; return false; };
    const faceHim = () => { if (Math.abs(p.x - e.ax) > 6) e.face = Math.sign(p.x - e.ax); };
    switch (e.state) {
      case 'flinch': e.vx *= 0.85; e.vy *= 0.85; if (F.done(e)) { e.state = 'move'; F.anim(e, 'idle'); } break;
      case 'idle': case 'move': {
        F.anim(e, 'idle'); faceHim();
        // a station a few strides off him (where there is room), low enough to be struck from the floor or high by the galleries
        if (e.state === 'idle') { let side = F.rnd() < 0.5 ? -1 : 1; if (p.x + side * 200 > G.rw - WALL || p.x + side * 200 < WALL) side = -side;
          e.st = [F.clamp(p.x + side * F.rnd(110, 190), WALL, G.rw - WALL), Math.min(floor, gy - (F.rnd() < 0.45 ? Math.min(72, room) : Math.min(24, room * 0.4)))]; e.state = 'move'; }
        toward(e.st[0], e.st[1] + Math.sin(e.bob) * 6, e.p2 ? 2.2 : 1.6);
        if (--e.cd <= 0) {
          const cyc = e.p2 ? CYCLE2 : CYCLE1, k = cyc[e.pick++ % cyc.length]; e.vx *= 0.3; e.vy *= 0.3;
          if (k === 'draw') {   // the side with room for the run, the line fixed when the tell ends
            e.dive = p.onGround; e.dy = gy; const D = e.dive ? H + R.stuck[0] : 180;
            e.side = p.x - D < WALL ? 1 : p.x + D > G.rw - WALL ? -1 : e.ax < p.x ? -1 : 1; e.face = -e.side;
          }
          go(e, F, k); F.sfx(k === 'summon' ? 'groan' : k === 'draw' ? 'swing' : k === 'write' ? 'cast' : 'tick');
        }
        break;
      }
      // ---- the folio flurry
      case 'riffle': e.vx *= 0.9; e.vy *= 0.9; faceHim(); if (e.at % 10 === 5) F.sfx('step'); if (F.done(e)) { go(e, F, 'fling'); F.sfx('dash'); } break;
      case 'fling':
        e.vx *= 0.9; e.vy *= 0.9;
        if (e.at === 3) { const hx = e.ax + e.face * 40, hy = e.ay - 96, a0 = Math.atan2(p.x - hx, p.y - 30 - hy), n = e.p2 ? 7 : 5, sp = e.p2 ? 3 : 2.5;
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.24; leaf(F, e, hx, hy, Math.sin(a) * sp, Math.cos(a) * sp); } F.sfx('swing'); }
        if (F.done(e)) rest(e, F, 60); break;
      // ---- the quill lance: drawn back to its mark, held still, then driven along the line
      case 'draw': {
        e.face = -e.side;
        const D = e.dive ? H + R.stuck[0] : 180, tx = F.clamp(p.x + e.side * D, WALL, G.rw - WALL), ty = e.dive ? e.dy - H : Math.min(floor - 12, p.y - 30 - R.nib[1]);
        if (e.at < 22) toward(tx, Math.max(9 * TILE, ty), 3.2); else { e.vx *= 0.7; e.vy *= 0.7; }
        if (e.at % 8 === 0) F.debris(e.ax + e.face * 20, e.ay - 100, 1, ['#182252', '#26387a']);
        if (e.at >= T2(e, 26) + 14) { const sp = e.p2 ? 6.2 : 5.2; go(e, F, e.dive ? 'dive' : 'lance'); F.sfx('swingHeavy'); e.run = 0;
          if (e.dive) { e.vx = e.face * sp * 0.7071; e.vy = sp * 0.7071; } else { e.vx = e.face * sp; e.vy = 0; } }
        break; }
      case 'lance': case 'dive': {
        e.run++; if (e.at >= 17) e.at = 2;   // hold the stretch while he flies
        const n = e.dive ? R.dive : R.nib, nx = e.ax + e.face * n[0], ny = e.ay + n[1];
        if (e.dive) hitBox(F, e, [nx - 10, ny - 10, 20, 20], Math.round(F.st(e).atk * 1.2));
        else { const hx = e.ax + e.face * R.hand[0]; hitBox(F, e, [Math.min(hx, nx), ny - 6, Math.abs(nx - hx), 12], Math.round(F.st(e).atk * 1.2)); }
        if (e.dive && e.ay + e.vy >= e.dy) {   // into the boards, if there are boards under the nib; else he pulls up short
          const bx = e.ax + e.face * R.stuck[0], y = e.dy; e.ay = y; e.vx = e.vy = 0;
          if (F.floorAt(bx, y - 3, y + 3) === null) { go(e, F, 'lance'); e.at = 18; e.state = 'recover'; break; }
          go(e, F, 'stuck'); e.stuck = 0; F.shake(6); F.sfx('thud'); F.freeze(3);
          F.spawnFx('dust', bx, y); F.debris(bx, y - 2, 8, ['#45271a', '#653c22', '#8a5a30']); e.fx.push({ k: 'blot', x: bx, y, i: F.irnd(0, 2), t: 0 });
        } else if (e.ax + e.vx <= WALL || e.ax + e.vx >= G.rw - WALL || e.run > 75) { e.vx *= 0.15; e.vy *= 0.15; go(e, F, 'lance'); e.at = 18; e.state = 'recover'; }
        break; }
      case 'stuck': e.vx = e.vy = 0; if (e.at >= 17) e.at = 3; if (++e.stuck % 16 === 0) F.debris(e.ax + e.face * R.stuck[0], e.ay - 2, 2, ['#45271a', '#653c22']);
        if (e.stuck > T2(e, 54)) { go(e, F, 'pull'); F.sfx('dash'); } break;
      case 'pull': if (e.at > 6) e.vy = -1.2; if (F.done(e)) rest(e, F, 40); break;
      case 'recover': e.vx *= 0.9; e.vy *= 0.9; if (F.done(e)) rest(e, F, 50); break;
      // ---- the shelf-fall
      case 'summon': e.vx *= 0.85; e.vy *= 0.85; faceHim(); if (F.done(e)) go(e, F, 'slam'); break;
      case 'slam':
        if (e.at === 3) { F.shake(8); F.sfx('door'); const d = F.rnd(84, 110), xs = [p.x, p.x + d, p.x - d]; if (e.p2) xs.push(p.x + (F.rnd() < 0.5 ? -2 : 2) * d);
          for (const x of xs) if (x > 7 * TILE + 8 && x < G.rw - 7 * TILE - 8) fall(e, x, T2(e, 50), 3, p.y); }
        if (F.done(e)) rest(e, F, 70); break;
      // ---- the half-life: the Ledger torn open, its leaves set going round him
      case 'tear': e.vx *= 0.9; e.vy *= 0.9; if (e.at === 9) { F.shake(10); F.sfx('gore'); F.debris(e.ax, e.ay - 100, 14, ['#f4ecd0', '#dcd0ae', '#b6a68e']); for (let i = 0; i < 8; i++) e.orbit.push({ a: (i / 8) * Math.PI * 2, s: null, gone: 0 }); }
        if (F.done(e)) rest(e, F, 40); break;
      // ---- the erasure: a line of runes through where he stands, set off one after another
      case 'write':
        e.vx *= 0.9; e.vy *= 0.9; faceHim();
        if (e.at === 14) { const tilt = F.rnd() < 0.5 ? 0 : F.rnd() < 0.5 ? -1 : 1, y0 = p.y - 30;
          for (let i = 0; i < 7; i++) { const x = p.x + (i - 3) * 34, y = F.clamp(y0 + (i - 3) * 20 * tilt, 4 * TILE, floor - 14); if (x < WALL - 30 || x > G.rw - WALL + 30) continue;
            e.fx.push({ k: 'rune', x, y, i: i & 3, t: -i * 4, fuse: T2(e, 66) }); } }
        if (F.done(e)) rest(e, F, 50); break;
    }
    // in the air: never into the shelf walls, the vault or the boards
    e.ax = F.clamp(e.ax + e.vx, WALL, G.rw - WALL); e.ay = F.clamp(e.ay + e.vy, 6 * TILE + 128, floor);
    orbit(e, F); effects(e, F);
    if (e.p2 && --e.shed <= 0) { e.shed = F.irnd(200, 300); fall(e, F.clamp(p.x + F.rnd(-120, 120), 8 * TILE, G.rw - 8 * TILE), 56, 2, p.y); }
    // the body that can be struck: low and forward when the nib is in the boards
    e.x = e.ax; e.y = e.ay; lift(F, e.ay - (e.state === 'summon' || e.state === 'tear' ? 172 : 142));
    const b = e.box; if (e.state === 'stuck') { b[0] = e.ax - 26 + e.face * 12; b[1] = e.ay - 76; b[2] = 52; b[3] = 72; } else { b[0] = e.ax - 20 + e.face * 6; b[1] = e.ay - 128; b[2] = 40; b[3] = 114; }
  },

  // tearing the Ledger he is not to be touched; struck while drifting he flinches (not more than once a second and a half)
  hit(e, dmg, a, F) {
    if (e.state === 'tear' && e.at < 24) return false;
    if ((e.state === 'idle' || e.state === 'move') && e.fl <= 0 && e.hp - dmg > 0) { e.fl = 90; e.state = 'flinch'; F.anim(e, 'hurt', true); }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, floor = G.rh - 2 * TILE;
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
    }
    const x = Math.round(e.ax - cx), y = Math.round(e.ay - cy + (e.anim === 'idle' ? Math.sin(e.bob * 2) * 1.5 : 0));
    F.drawAnim(ctx, e, x, y);
    for (const f of e.fx) if (f.k === 'leaf') F.drawFrame(ctx, e, PAGEN[headingOf(f.vx, f.vy, 16)], f.x - cx, f.y - cy, false, null);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.vx = e.vy = 0; e.dt = 0; e.orbit.length = 0; e.fx.length = 0;
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    const floor = F.G.rh - 2 * TILE; e.dt++;
    if (e.dt > 40) e.ay = Math.min(floor, e.ay + 1.2);   // the emptied robe sinks to the boards
    if (e.dt % 6 === 0 && e.dt < 72) { F.spawnFx(e.dt % 18 ? 'burst' : 'burst_big', e.ax + F.rnd(-26, 26), e.ay - F.rnd(30, 120)); F.debris(e.ax + F.rnd(-20, 20), e.ay - F.rnd(40, 110), 5, ['#dcd0ae', '#b6a68e', '#8a7a74', '#26387a']); }
    if (e.dt === 16 || e.dt === 40 || e.dt === 62) { F.shake(e.dt === 62 ? 14 : 9); F.sfx(e.dt === 62 ? 'thud' : 'squelch');
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + e.dt; e.fx.push({ k: 'leaf', x: e.ax + Math.cos(a) * 16, y: e.ay - 80 + Math.sin(a) * 26, vx: Math.cos(a) * F.rnd(1.4, 2.8), vy: Math.sin(a) * 2 - 1.2, t: 0 }); } }
    if (e.dt === 62) { F.spawnFx('dust', e.ax - 24, floor); F.spawnFx('dust', e.ax + 24, floor); }
    effects(e, F); e.x = e.ax; e.y = e.ay; lift(F, e.ay - 150);
    if (F.done(e) && e.dt > 110) F.gone(e);
  },
};

// the view leans up to keep his head in it, as far as it can while the hero stays well inside it (a short phone screen)
function lift(F, top) { const G = F.G, p = F.p, wh = G.wh || G.vh, want = Math.max(0, p.y - wh + 40, Math.min(p.y - wh * 0.66, top - 30)); if (want < G.cam.y) G.cam.y += (want - G.cam.y) * 0.5; }
function go(e, F, state) { e.state = state; F.anim(e, state, true); }
function rest(e, F, n) { e.state = 'idle'; e.cd = T2(e, n + F.irnd(0, 30)); F.anim(e, 'idle'); }

// a razor leaf: drawn at the heading it flies; turns a little toward him for its first moments; a blade knocks it down
function leaf(F, e, x, y, vx, vy) {
  return F.shoot(e, { x, y, vx, vy, r: 5, dmg: Math.round(F.st(e).atk * 0.6), life: 240, parry: true, frames: PAGEF[headingOf(vx, vy, 16)], dur: 99, home: 0.03,
    think(s) { if (s.t > 36) s.home = 0; s.frames = PAGEF[headingOf(s.vx, s.vy, 16)]; } });
}
// dust sifts down over x onto the first boards from about y0 down; after warn ticks the folios follow it, n of them
function fall(e, x, warn, n, y0) { e.fx.push({ k: 'dust', x, y0, t: 0, warn, n, books: 0, land: 0 }); }

function effects(e, F) {
  const G = F.G, floor = G.rh - 2 * TILE; let dead = false;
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
      if (f.t === f.fuse) { F.sfx('shot'); F.spawnFx('burst_big', f.x, f.y); F.shoot(e, { x: f.x, y: f.y, r: 13, dmg: Math.round(F.st(e).atk * 0.9), life: 6, ghost: true, draw() {} }); }
      if (f.t > f.fuse + 2) f.dead = dead = true;
    } else if (f.k === 'blot') { if (f.t > 300) f.dead = dead = true; }
    else if (f.k === 'leaf') { f.vy = Math.min(1.2, f.vy + 0.05); f.vx *= 0.985; f.x += f.vx + Math.sin(f.t * 0.12) * 0.4; f.y += f.vy; if (f.y > floor - 2 || f.t > 150) f.dead = dead = true; }
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
}
// the ring of torn leaves: eight go round him; one cut out of the air grows back after a while
function orbit(e, F) {
  if (!e.orbit.length) return;
  const cx = e.ax + e.face * 4, cy = e.ay - 72, w = e.state === 'stuck' ? 0.02 : 0.03;
  for (const o of e.orbit) {
    o.a += w;
    const x = cx + Math.cos(o.a) * 74, y = cy + Math.sin(o.a) * 58;
    if (o.s && o.s.dead) { o.s = null; o.gone = 180; }
    if (!o.s) { if (--o.gone > 0) continue; o.s = F.shoot(e, { x, y, r: 5, dmg: Math.round(F.st(e).atk * 0.5), life: 1e9, parry: true, ghost: true, pierce: true, frames: PAGEF[0], dur: 99 }); }
    const s = o.s; s.vx = x - s.x; s.vy = y - s.y; s.frames = PAGEF[headingOf(-Math.sin(o.a), Math.cos(o.a) * 0.8, 16)];
  }
}
