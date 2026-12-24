// The Last Archivist (art: tools/art/bosses/stacks.mjs with _archivist.mjs, _archivist_cloth.mjs, _archivist_clips.mjs and _archivist_kit.mjs; atlases
// boss_stacks while the Ledger is whole, _torn once he has torn it, _loose for the leaves, the thrown ledgers, the script and the dust). The librarian of a
// castle nobody reads in: a very old man in a slate-blue cowl, humped under a pack of books, with a reading lamp on an iron crook over his nose, round gilt
// spectacles, a white beard, a quill as long as he is and the great red Ledger open on his arm. He has no feet that anyone has seen: his robe ends in a
// skirt of loose leaves, and he hangs in the air between the shelf walls and drifts from station to station, writing.
// PAPER AND INK. Aloft a blade only turns his leaves (a third of the blow, a grey number, no flash) and he starts back from it. In full he is struck only when
// he is brought down to the boards: the nib driven into them, his own dust in his spectacles, or startled out of the hush. He does not hurt by touch. He
// turns round as a body does. One thing to read at a time: nothing new while anything of his is still on its way, or the house's guard (he lifts the Ledger
// before his nose and reads; it claps shut as the special goes; torn, a palm held up) is up.
//   THE TURNED LINE  (his own) he dips the quill and rules a line in the air with it, and it stays there: out of the Ledger, level past Straker's head, round, and
//                 back at his shins. Then six leaves of the Ledger go along it nose to tail, as a line is read, and the next one back: duck the first, jump the
//                 second (torn there is a third, at his head again). The leading leaf cut out of the air scatters the whole line
//   THE LEDGER SNAPPED SHUT  (his own) he swoops down beside him till his leaves sweep the boards, the Ledger thrown wide open at arm's length, its brass corners
//                 bared, and holds it so; then he lunges and claps it shut at a standing man's chest: crouch or slide under it, or be out of reach of it. If it
//                 closes on nothing, two hundred years of dust come out of it into his own spectacles, and he hangs there coughing and wiping
//                 them, low, open to a full blow
//   QUILL LANCE   the quill drawn back level past his ear, the shut Ledger held out for the aim, the nib dripping: the level charge at Straker's own height
//                 (when he is up on a gallery). Raised high with the nib tipped down at the boards: the dive. He stops dead, the nib glints and ink spatters the
//                 boards where it will go in (the line is fixed: a stride either way and it misses); then down at forty-five degrees, the nib driven into
//                 the floor, and he is low and open while he works it loose
//   THE FULL STOP a man who keeps under him between his moves: he draws himself bolt upright over him, the quill in both fists, nib straight down, and ink spatters
//                 all the boards under him, from behind his hem to where the nib goes in; then he comes straight down on it. Back off him out of the ink and
//                 strike him while the nib is planted. If it found him it may come again at once; if it missed, it sits out the space after his
//                 next move. The ink never meets a shelf wall: there he first drifts a stride off it
//   THE HUSH      (his own, the heart of the fight) the Ledger hung at his belt, one long finger raised to his lips, the reading lamp turned down. He hangs a leap over the
//                 boards and listens, and every NOISE is answered: a swing of the blade that does not find him, a landing from a jump, a dash or a slide. A
//                 ring goes out from where the noise was, his head turns, he points, and a ledger slips its strap on his back, flies at the spot and drops there
//                 (a line shows its way; a walking step is silent, so walk out from under it; before the Ledger is torn, three noises and he has lost
//                 patience: he comes down with the Ledger open to shut it on whoever made them). The dust under him stirs on the boards as he goes still. Walk in under him and strike him from a
//                 leap while he listens and he starts out of the air (only a blow of Straker's own hand, swung off the boards: a spell, a thrown thing, a
//                 familiar or a blow from the boards only turns his leaves): down in a heap of robe, his spectacles off his nose, feeling about for them,
//                 open for a long while. After that he hears a jump leave the boards too: the leap must find him before what it called down comes
// Before the Ledger is torn no blow takes him under two fifths of his life. At half his life he tears it across: its leaves go round him in a ring (a blade cuts
// them, and they grow back; a leaf cuts only once it is sent), the cowl is off his head, the spectacles blaze, his tells shorten and he moves faster. In the
// hush the whole ring answers a noise, the nearest leaf first, and he hangs bare until it grows back: a noise made on purpose, away from where he will be
// struck, strips him. And he learns two things:
//   THE ERASURE   he writes a line of five runes of the old hand across the air through Straker's chest (or slanting); they kindle from the end nearer
//                 him, burn white and go off in turn. The ink is wet until it kindles: a blade through a rune strikes it out (strike out the one you stand
//                 in and stay there, or walk out of the far end)
//   THE LEAVES CLAP  in the place of the Ledger he has no more: the ring leaves him and stands up on end as two pages, one either side of Straker, from his belt to well
//                 over his head, and they clap to: crouch under them, slide out, or cut a way through one. The ring is spent then
// Dying: struck, he folds, and has one thing left to say: a finger to his lips. The lamp goes out; there is nobody in the robe; it settles on the boards in a heap,
// the pack in the middle of it and the spectacles before it, and stays there.
// The arena: the reading hall, painted whole (tools/art/castle/stacks.mjs), its galleries laid here (arena).
const TILE = 16, WHOLE = 'boss_stacks', TORN = 'boss_stacks_torn', LOOSE = 'boss_stacks_loose';
const LEAVES = ['#f4ecd0', '#dcd0ae', '#b6a68e'], INKS = ['#182252', '#26387a', '#0d1030'], BOARDS = ['#45271a', '#653c22', '#8a5a30'], BRASS = ['#d9a633', '#f7d868', '#ffe070'], BOOKS = ['#f4ecd0', '#b6a68e', '#86222e', '#3c4a66'];
const headingOf = (vx, vy, n = 16) => ((Math.round((Math.atan2(vy, vx) * n) / (Math.PI * 2)) % n) + n) % n;   // 0 forward (x+), then clockwise on the screen
// a blow against any box in the world (the core's strike() takes one from the feet, facing)
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));   // tells and rests shorten once the Ledger is torn
const WALL = 7 * TILE + 26;                                // how near the shelf walls his middle may come
// how high his hem hangs: he keeps it over a man's belt (a man walks under him, a standing blow reaches his leaves); in the hush a jump over him (only a leaping
// blow finds him); how far the dive drops. The same on every screen.
const AIR = 22, HUSHH = 38, H = 72;
// his blows, as shares of his attack (38 at this depth, through the 20 points of armour a hero of it wears, of 123): the nib 1.12 (23), the Ledger 1.05 (20), a
// clapping leaf .95 (16), a rune 1 (18), a ledger sent at a noise .85 (12), a leaf of the line .85 (12), a leaf of his ring .65 (5). No five of them end him.
const NIB = 1.12, SNAP = 1.05, CLAP = 0.95, LEDGER = 0.85, RUNE = 1, LEAF = 0.85, RING = 0.65;
// aloft he is paper and ink on the air: a blade there only turns his leaves. In full only brought to the boards: the nib in them, the dust in his eyes, or struck out of the hush
const OPENS = { stuck: 1, pull: 1, plant: 1, dusted: 1, startle: 1, drop: 1, land: 1, heap: 1 }, AIRBITE = 1 / 3;
// what startles him out of the hush: a blow of Straker's own hand, swung off the boards (no spell, no thrown or shot thing, no familiar, no echo or art's cut)
const leapt = (a, p) => !!a && a === p.atk && a.stance === 'air' && !p.onGround && a.cls !== 'throw' && !a.projectile && !a.fam && !a.soft && !a.echo && !a.quiet && !a.combo;
// the full stop: how long he must keep under him before it comes, its tell (and torn), how long the nib stays in
const UNDER = 12, POISE = 44, POISE2 = 38, PLANT = 22;
// the turned line: how high over the boards each pass goes, how far past him it turns, its tell (whole, torn), how fast it is read, how far apart its leaves
const LINE = { y: [46, 13, 51], past: 116, tell: [52, 42], v: [3.5, 4.1], n: 6, gap: 14 };
// the snap: its tell once he is in place, how far the lunge carries him, the jaws over the boards, how long he is blind. The clap: how far off each page
// stands, its tell, how fast they come to, how high they stand
const SNAPT = { tell: [44, 36], hem: 7, w: 34, lo: 38, hi: 74 }, CLAPT = { off: 104, tell: 46, v: 6.4, y: [44, 60, 76, 92] };
const DOWN = { startle: 1, drop: 1, land: 1, heap: 1 }, FREE = { idle: 1, drift: 1, flinch: 1 }, LOW = { stuck: 1, tug: 1, plant: 1, heap: 1, land: 1 };
const DARK = { hushUp: 1, hush: 1, startle: 1, drop: 1, land: 1, heap: 1, gather: 1, death: 1, tear: 1, dusted: 1 };
// a picture's anchors ([ahead, down] from the lowest leaf of his hem), and the names its painter gave some pictures
const nm = (e, a) => (e.p2 && a !== 'tear' && a !== 'write' && a !== 'death' ? a + '2' : a);
const markOf = (e, F, clip, i, name, d) => { const c = nm(e, clip), an = F.an({ atlas: atlasOf(c), kind: e.kind, anim: c }), q = an && an[name] && an[name][typeof i === 'string' ? an.key[i] : i]; return q || d; };
const ptOf = (e, F, name) => { const an = F.an(e); return (an && an[name] && an[name][F.frame(e)]) || null; };
const pt = (e, F, name) => { const q = ptOf(e, F, name); return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };
const until = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };
const atlasOf = (c) => (/2$|^write$|^death$/.test(c) ? TORN : WHOLE);
const show = (e, F, clip, fresh = true) => { const c = nm(e, clip); if (!fresh && e.anim === c) return; e.atlas = atlasOf(c); F.anim(e, c, true); };
const base = (e) => e.anim.replace(/2$/, '');
function go(e, F, state, clip = state) { if (state !== 'dive') e.pool = null; e.state = state; show(e, F, clip); e.k = 0; e.lf = -1; e.fired = 0; e.flip = 0; e.there = false; }
function rest(e, F, n) { go(e, F, 'idle'); e.cd = T2(e, n + F.irnd(0, 24)); }
// what is not himself: never flashed with him
const still = (ctx, e, F, name, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, name, Math.round(x), Math.round(y), flip, null); e.atlas = a; };
const boards = (F, x, y) => F.floorAt(x, y - 3, y + 3) !== null;

export default {
  area: 'stacks', id: 'stacks', atlas: WHOLE, name: 'The Last Archivist',
  remains: true,   // his robe lies where it settled, the books in it and the spectacles before it (init: beaten)
  hp: 800, atk: 12, def: 1, xp: 300, gold: [60, 110], w: 20, h: 128, tall: 164, weak: ['fire'], resist: ['dark'], fly: true, armour: true, touch: 0, bloodless: true,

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
    const G = F.G; e.floor = G.rh - 2 * TILE; e.y -= 60; e.face = -1; e.atlas = WHOLE; e.anim = 'idle'; e.state = 'idle'; e.k = 0; e.cd = 50; e.vx = e.vy = 0; e.bag = []; e.fx = []; e.orbit = []; e.fl = 0; e.hushes = 0; e.p2 = false;
    F.need(TORN); F.need(LOOSE); e.box = [e.x - 20, e.y - 134, 40, 116];
    // what is left of him in the room once he is gone
    F.shoot(e, { x: G.rw / 2, y: e.floor - 60, r: -999, life: 1e9, ghost: true, room: true, think: (s) => { s.vx = s.vy = 0; }, draw: (ctx, s, sx, sy) => { if (e.dead) figure(ctx, e, F, sx + (e.x - s.x), sy + (e.y - s.y), true); } });
    if (G.save && G.save.bosses && G.save.bosses[e.area]) { e.beaten = true; e.harmless = true; e.p2 = true; e.box = [e.x, -999, 1, 1]; e.y = e.floor; e.state = 'death'; show(e, F, 'death'); e.at = 9999; }
  },

  think(e, F) {
    if (e.beaten) { e.at = 9999; e.box = [e.x, -999, 1, 1]; return; }
    const p = F.p, G = F.G, floor = e.floor, atk = F.st(e).atk, P2 = e.p2 ? 1 : 0; e.hero = p;
    if (p.onGround && p.y > floor - 150) e.gy = Math.min(floor, p.y); const gy = e.gy ?? floor;   // the boards he last stood on: the floor or a gallery
    const STUCK = markOf(e, F, 'plant', 'in', 'nib', [40, 1]), DIVE = markOf(e, F, 'stuck', 'hit', 'nib', [52, 1]);
    e.k++; if (e.pool && --e.pool[2] <= 0) e.pool = null; if (e.fl > 0) e.fl--; if (e.glint > 0) e.glint--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // half his life: he tears the Ledger open (between attacks, never in the middle of one)
    if (!e.p2 && e.hp < e.hpMax / 2 && FREE[e.state]) { go(e, F, 'tear'); e.p2 = true; F.sfx('groan'); F.shake(4); }
    const toward = (tx, ty, sp) => { const dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy); if (d < 1) { e.vx = e.vy = 0; return true; } const v = Math.min(sp, d * 0.08 + 0.3); e.vx = (dx / d) * v; e.vy = (dy / d) * v; return false; };
    const slow = (k) => { e.vx *= k; e.vy *= k; }, behind = () => F.dx(e) * e.face < -8, way = () => {   // how he goes: the quill is swept behind him as he sets off, and before him again as he stops, two keys each way
      const fw = e.vx * e.face, b = base(e), on = b === 'glide' || b === 'setoff'; if (b === 'settle' && !fin) return;
      if (fw > (on ? 0.35 : 0.6)) { if (b === 'setoff') { if (fin) show(e, F, 'glide'); } else if (b !== 'glide') show(e, F, 'setoff'); return; }
      if (on) show(e, F, 'settle'); else if (b !== 'settle' || fin) show(e, F, fw < (b === 'back' ? -0.35 : -0.6) ? 'back' : 'idle', false); },
    calm = () => { const b = base(e); if (b === 'glide' || b === 'setoff') { show(e, F, 'settle'); return false; } return b !== 'settle' || fin; },   // (nothing is begun out of a glide)
    tucked = () => { const b = base(e); if (b !== 'glide' && b !== 'setoff') { show(e, F, 'setoff'); return false; } return b === 'glide' || fin; };
    // a man on the boards under him, within the reach of his hem (he hangs facing him, so in front of him)
    const under = p.onGround && !p.dead && Math.abs(p.x - e.x) < 74 && p.y > e.y + 4 && p.y - e.y < 110;
    e.under = (FREE[e.state] || (e.state === 'turn' && !e.then)) && under ? (e.under || 0) + 1 : Math.max(0, (e.under || 0) - 3);
    // the house's guard: his own answer to it, and he starts nothing of his own until its special has flown
    if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6 && (e.state === 'idle' || e.state === 'drift')) { go(e, F, 'guard'); F.sfx('step'); }
    switch (e.state) {
      case 'flinch': slow(0.85); if (fin) { e.state = 'drift'; show(e, F, 'idle'); } break;
      case 'turn': slow(0.9); if (!e.fired && (fr > K(e, F, 'half') || fin)) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (fin) { const n = e.then; e.then = 0; if (n) begin(e, F, n); else { e.state = 'drift'; show(e, F, 'idle'); } } break;
      case 'guard': {
        slow(0.85); const q = e.counterArt, k = K(e, F, 'ring'), t = until(F.an(e), k);
        if (q && q.cancelled) { go(e, F, 'guardBreak'); F.sfx('deny'); F.shake(4); break; }
        if (!e.fired) { if (q && q.age < q.lead) e.at = Math.min(e.at, t - 1); else { e.fired = 1; e.at = t; F.sfx('door'); } }   // it claps shut as it goes
        if (fin) rest(e, F, 6);
        break;
      }
      case 'guardBreak': slow(0.8); if (fin) rest(e, F, 14); break;
      case 'idle': case 'drift': {
        // a station a few strides off him (where there is room), low enough to be struck from the floor or high by the galleries
        if (e.state === 'idle') { let side = F.rnd() < 0.5 ? -1 : 1; if (p.x + side * 200 > G.rw - WALL || p.x + side * 200 < WALL) side = -side;
          e.post = [F.clamp(p.x + side * F.rnd(110, 180), WALL, G.rw - WALL), Math.min(floor, gy - AIR - F.rnd(0, 6))]; e.state = 'drift'; }
        if (behind()) { slow(0.8); if (calm()) { e.then = 0; go(e, F, 'turn'); } break; }
        // the ink of the full stop (below), were he to lay it now: from behind his hem to where the nib goes in
        const fa = e.x - e.face * 26, fb = e.x + e.face * (STUCK[0] + 14), fl = Math.min(fa, fb), fg = Math.max(fa, fb), x0 = 7 * TILE + 16, x1 = G.rw - 7 * TILE - 16, fits = fl > x0 && fg < x1;
        // a man come in under him: he stops over him, or, where the ink would meet a shelf wall, drifts a stride off it first
        if (e.under > 0 && fits) slow(0.7);
        else if (e.under > 0) toward(e.x + (fl <= x0 ? x0 - fl + 8 : x1 - fg - 8), e.y, 1.2);
        else toward(e.post[0], e.post[1], e.p2 ? 2.2 : 1.6);
        // under way the trunk leads and the cloth streams; backing off it swings out before him; else he hangs and writes
        if (e.cd <= 1) { slow(0.6); if (calm()) show(e, F, 'idle', false); } else way();
        // one thing to read at a time: nothing new while the house guard is up or anything of his is still on its way
        if (e.counterArt || inAir(e, F)) e.cd = Math.max(e.cd, 2);
        // the full stop: a man who keeps under him (out of the hush) has the nib brought straight down on him. It found
        // him: it may come again at once (a man who will not learn has it again); it missed: it sits out the space
        // after his next move. Never with the ink against a shelf wall: there are boards to step onto at both ends
        if (e.under > UNDER && !e.stopRest && !e.counterArt && !inAir(e, F) && fits && F.floorAt(e.x, gy - 3, gy + 3) !== null && calm()) { e.dy = gy; e.vx = e.vy = 0; e.under = 0; e.pfoot = [fl, fg]; go(e, F, 'poise'); F.sfx('swing'); break; }
        if (--e.cd <= 0) { if (!calm()) { e.cd = 1; break; } e.stopRest = Math.max(0, (e.stopRest || 0) - 1); begin(e, F, pick(e, F)); }
        break;
      }
      // ---- the turned line: ruled in the air, and read along
      case 'lineUp': case 'lineHold': {
        slow(0.8); if (e.state === 'lineUp' && fin) { const k = e.k; go(e, F, 'lineHold'); e.k = k; }
        if (e.k === 6) { e.vx = e.vy = 0; rule(e, F, gy); F.sfx('cast'); }
        if (e.k > 6 && e.k < 34 && e.k % 5 === 0) F.sfx('step');
        if (e.line) e.line.n = Math.min(e.line.pts.length, e.line.n + e.line.pts.length / 26);
        if (e.k >= LINE.tell[P2]) { go(e, F, 'line'); F.sfx('dash'); }
        break;
      }
      case 'line':
        slow(0.8); if (e.k === 2) { read(e, F); F.sfx('swing'); const b = pt(e, F, 'book'); if (b) F.debris(b[0], b[1], 4, LEAVES); }
        if (fin) go(e, F, 'lineEnd'); break;
      case 'lineEnd': slow(0.8); if (fin) rest(e, F, 20); break;
      // ---- the Ledger snapped shut
      case 'snapGo': {   // down beside him, his leaves on the boards
        if (behind() && e.turns < 2) { slow(0.8); if (calm()) { e.turns++; e.then = 'snapGo!'; go(e, F, 'turn'); } break; }
        const tx = snapX(e, F, -e.face), ty = gy - SNAPT.hem; toward(tx, ty, e.p2 ? 4.6 : 3.9);
        if (!(e.there ||= Math.hypot(tx - e.x, ty - e.y) < 14 || e.k > 80)) way(); else { if (tucked()) { go(e, F, 'snapUp'); F.sfx('door'); } }
        break;
      }
      case 'snapUp': case 'snapHold': {
        const tell = SNAPT.tell[P2]; if (e.state === 'snapUp' && fin) { const k = e.k; go(e, F, 'snapHold'); e.k = k; }
        if (e.k < tell * 0.45) toward(snapX(e, F, -e.face), gy - SNAPT.hem, 1.8); else { slow(0.6); }
        if (e.k % 9 === 2) F.spawnFx('dust', e.x + (e.k % 2 ? 18 : -18), gy);
        if (e.k === tell - 16) F.telegraph(e, 'heavy', 16, { hold: false });
        if (e.k >= tell) { go(e, F, 'snap'); e.bit = false; F.sfx('swingHeavy'); e.vx = e.face * 3.6; e.vy = 0; }
        break;
      }
      case 'snap': {
        if (fr >= K(e, F, 'shut')) e.vx *= 0.5;
        if (first && fr === K(e, F, 'shut')) { F.sfx('door'); F.sfx('thud'); F.shake(4); }
        if (fr === K(e, F, 'shut') && (e.fk = first ? 0 : (e.fk || 0) + 1) < 3) { const b = pt(e, F, 'book') || [e.x + e.face * 50, gy - 62], hp0 = G.save.hp; hitBox(F, e, [b[0] - SNAPT.w / 2, gy - SNAPT.hi, SNAPT.w, SNAPT.hi - SNAPT.lo], Math.round(atk * SNAP)); if (G.save.hp < hp0) e.bit = true; }
        if (first && fr === K(e, F, 'low') && !e.bit) { const b = pt(e, F, 'book') || [e.x + e.face * 50, gy - 62]; go(e, F, 'dusted'); F.sfx('hiss'); e.fx.push({ k: 'puff', x: b[0], y: b[1] - 4, f: -e.face, t: 0 }); break; }   // on nothing: the dust of it, back into his own eyes
        if (fin) rest(e, F, 26);
        break;
      }
      case 'dusted': slow(0.7); if (first && fr === K(e, F, 'wipe')) F.sfx('groan'); if (e.k % 14 === 9 && fr < K(e, F, 'clear')) { const q = pt(e, F, 'head'); if (q) F.debris(q[0] + e.face * 10, q[1] + 4, 2, LEAVES); } if (fin) rest(e, F, 16); break;
      // ---- the leaves clap (the Ledger torn): the ring stood up as two pages, either side of him
      case 'clapUp': case 'clapHold': {
        slow(0.85); if (e.state === 'clapUp' && fin) { const k = e.k; go(e, F, 'clapHold', 'snapHold'); e.k = k; }
        const c = e.clap; if (e.k < 14) { c.x = p.x; c.gy = gy; } if (e.k === 14) { F.sfx('glint'); F.rune(c.x, c.gy, CLAPT.tell - 14, { w: 30 }); }
        for (const l of c.L) { const tx = c.x + l.s * (CLAPT.off + (e.k > CLAPT.tell - 10 ? 8 : 0)), ty = c.gy - CLAPT.y[l.j]; l.x += (tx - l.x) * 0.17; l.y += (ty - l.y) * 0.17 + (e.k > 22 ? ((e.k + l.j) & 2 ? 0.5 : -0.5) : 0); }
        if (e.k % 8 === 3) F.sfx('step');
        if (e.k >= CLAPT.tell) { go(e, F, 'clap', 'snap'); F.sfx('swingHeavy'); clap(e, F); }
        break;
      }
      case 'clap': slow(0.85); if (fin) rest(e, F, 30); break;
      // ---- the quill lance: drawn back to its mark, held still, then driven along the line
      case 'drawGo': {   // the side with room for the run first
        const tx = F.clamp(p.x + e.side * e.D, WALL, G.rw - WALL), ty = e.dive ? gy - H : Math.min(floor - 4, p.y - 40 - LANCEY(e, F)); toward(tx, Math.max(9 * TILE, ty), 3.6);
        if (!(e.there ||= Math.abs(tx - e.x) < 40 || e.k > 90)) way(); else if (calm()) { e.dy = gy; if (e.face !== -e.side) { e.then = 'draw!'; go(e, F, 'turn'); } else aim(e, F); }
        break;
      }
      case 'draw': {
        const tx = F.clamp(p.x + e.side * e.D, WALL, G.rw - WALL), ty = e.dive ? e.dy - H : Math.min(floor - 4, p.y - 40 - LANCEY(e, F));
        const go0 = T2(e, 30) + 20, fix = go0 - 26;   // he goes at 50 ticks (42 torn); the line is fixed 26 ticks before
        if (fin && !/Hold/.test(e.anim)) show(e, F, e.dive ? 'diveHold' : 'drawHold');
        if (e.k < fix) toward(tx, Math.max(9 * TILE, ty), 3.2); else e.vx = e.vy = 0;
        // the line fixed: ink spatters the boards where the nib will go in (at his feet, a beat before the dive)
        if (e.dive && e.k === fix) { e.nibX = e.x + e.face * (e.dy - e.y + DIVE[0]); e.pool = [e.nibX, e.dy, 46]; e.glint = 16; F.sfx('glint'); }   // he stops dead; the raised nib glints
        if (!e.dive && e.k === fix) { const n = markOf(e, F, 'lance', 0, 'nib', [90, -80]); F.rune(e.x + e.face * n[0], e.y + n[1], 26, { to: [e.x + e.face * (n[0] + 300), e.y + n[1]] }); e.glint = 16; F.sfx('glint'); }
        if (e.dive && e.k > fix && e.k % 5 === 0) F.debris(e.nibX + F.rnd(-8, 8), e.dy - 2, 1, INKS);
        if (e.k % 8 === 0) { const n = pt(e, F, 'nib'); if (n) F.debris(n[0], n[1] + 4, 1, INKS); }
        if (e.k >= go0) { const sp = e.p2 ? 6.2 : 5.2; go(e, F, e.dive ? 'dive' : 'lance'); F.sfx('swingHeavy'); if (e.dive) { e.vx = e.face * sp * 0.7071; e.vy = sp * 0.7071; } else { e.vx = e.face * sp; e.vy = 0; } }
        break;
      }
      case 'lance': case 'dive': {
        if (e.k % 3 === 0) F.afterimage(e, 'ghost');
        if (e.dive && e.y + e.vy >= e.dy) {   // into the boards, if there are boards under the nib; else he pulls up short
          const bx = e.x + e.face * DIVE[0], y = e.dy; e.y = y; e.vx = e.vy = 0;
          if (!boards(F, bx, y)) { go(e, F, 'recover', 'lanceEnd'); break; }
          go(e, F, 'stuck'); e.stuck = 0; F.shake(6); F.sfx('thud'); F.freeze(3); hitBox(F, e, [bx - 10, y - 26, 20, 26], Math.round(atk * NIB));
          F.spawnFx('dust', bx, y); F.debris(bx, y - 2, 8, BOARDS); F.debris(bx, y - 4, 5, INKS); e.fx.push({ k: 'blot', x: bx, y, i: F.irnd(0, 2), t: 0 });
          break;
        }
        if (e.x + e.vx <= WALL || e.x + e.vx >= G.rw - WALL || e.k > 75) { slow(0.15); go(e, F, 'recover', 'lanceEnd'); break; }
        const n = pt(e, F, 'nib'), h = pt(e, F, 'hand');
        if (n && h) { const m = [(n[0] + h[0]) / 2, (n[1] + h[1]) / 2];   // the nib and the shaft before the fist
          hitBox(F, e, e.dive ? [Math.min(n[0], m[0]) - 4, Math.min(n[1], m[1]) - 4, Math.abs(n[0] - m[0]) + 8, Math.abs(n[1] - m[1]) + 8] : [Math.min(h[0], n[0]), n[1] - 6, Math.abs(n[0] - h[0]), 12], Math.round(atk * NIB)); }
        break;
      }
      case 'stuck': e.vx = e.vy = 0; if (fin && base(e) === 'stuck') show(e, F, 'tug'); if (++e.stuck % 16 === 0) F.debris(e.x + e.face * DIVE[0], e.y - 2, 2, BOARDS);
        if (e.stuck > T2(e, 54)) { go(e, F, 'pull'); F.sfx('dash'); } break;
      case 'pull': if (first && fr === K(e, F, 'free')) { F.debris(e.x + e.face * DIVE[0], e.y - 6, 4, INKS); F.sfx('swing'); } e.vy = fr >= K(e, F, 'free') ? -1.4 : 0; if (fin) rest(e, F, 24); break;
      case 'recover': slow(0.9); if (fin) rest(e, F, 30); break;
      // ---- the full stop
      case 'poise': {
        e.vx = e.vy = 0; const [l, r] = e.pfoot, go0 = e.p2 ? POISE2 : POISE; if (fin && !/Hold/.test(e.anim)) show(e, F, 'poiseHold');
        if (e.k === 4) { F.rune((l + r) / 2, e.dy, go0 + 6, { w: Math.round(r - l) }); e.glint = 16; F.sfx('glint'); }
        if (e.k > 4 && e.k % 4 === 0) F.debris(F.rnd(l, r), e.dy - 2, 1, INKS);
        if (e.k % 8 === 0) { const n = pt(e, F, 'nib'); if (n) F.debris(n[0], n[1] + 4, 1, INKS); }
        if (e.k >= go0) { go(e, F, 'plunge'); F.sfx('swingHeavy'); e.vy = 2.5; }
        break;
      }
      case 'plunge': {
        e.vx = 0; e.vy = Math.min(8, e.vy + 0.8); if (e.k % 3 === 0) F.afterimage(e, 'ghost');
        if (e.y + e.vy >= e.dy) {
          const [l, r] = e.pfoot, bx = e.x + e.face * STUCK[0]; e.y = e.dy; e.vy = 0;
          go(e, F, 'plant'); e.stuck = 0; F.shake(7); F.sfx('thud'); F.freeze(3); const hp0 = G.save.hp; hitBox(F, e, [l, e.dy - 34, r - l, 34], Math.round(atk * NIB)); e.stopRest = G.save.hp < hp0 ? 0 : 2;
          F.spawnFx('dust', e.x, e.dy, { front: true }); F.spawnFx('dust', bx, e.dy); F.debris(bx, e.dy - 2, 6, BOARDS); F.debris(bx, e.dy - 4, 4, INKS); e.fx.push({ k: 'blot', x: bx, y: e.dy, i: F.irnd(0, 2), t: 0 });
        }
        break;
      }
      case 'plant': e.vx = e.vy = 0; if (fin) e.at--; if (++e.stuck > T2(e, PLANT)) { go(e, F, 'rise'); F.sfx('dash'); } break;
      case 'rise': e.vy = fr >= K(e, F, 'free') ? -1.5 : 0; if (fin) rest(e, F, 12); break;
      // ---- half his life: the Ledger torn across, its leaves set going round him
      case 'tear': slow(0.9);
        if (first && fr === K(e, F, 'torn')) { F.shake(8); F.freeze(5); F.sfx('door'); F.sfx('swingHeavy'); const b = pt(e, F, 'book') || [e.x, e.y - 120]; F.debris(b[0], b[1], 14, LEAVES); F.spawnFx('burst_big', b[0], b[1]); for (let i = 0; i < 8; i++) e.orbit.push({ a: (i / 8) * Math.PI * 2, up: false, gone: 1, r: 0.1 }); for (let i = 0; i < 9; i++) fling(e, F, b[0], b[1]); }
        if (fin) rest(e, F, 30); break;
      // ---- the erasure: a line of runes through where he stands, set off one after another
      case 'write':
        slow(0.9);
        // five runes a stride apart through his chest (or slanting: one end over his head, the other at his shins); they
        // kindle from the end nearer the Archivist. Strike out the one you stand in and stand where it was, or walk out
        // of the line at the far end before it gets there
        if (first && fr === K(e, F, 'stroke')) { const tilt = F.rnd() < 0.5 ? 0 : F.rnd() < 0.5 ? -1 : 1, y0 = p.y - 30, dir = Math.sign(p.x - e.x) || 1; F.sfx('swing');
          for (let i = 0; i < 5; i++) { const x = p.x + (i - 2) * 34 * dir, y = F.clamp(y0 + (i - 2) * 20 * tilt, 4 * TILE, floor - 14); if (x < WALL - 30 || x > G.rw - WALL + 30) continue;
            e.fx.push({ k: 'rune', x, y, i: i & 3, t: -i * 6, fuse: 64 }); } }
        if (fin) rest(e, F, 34); break;
      // ---- the hush: he comes down to hang near him, a finger to his lips, and listens
      case 'hushGo': {   // he comes to hang a few strides off him first
        const near = toward(e.post[0], e.post[1], 3.4) || Math.hypot(e.post[0] - e.x, e.post[1] - e.y) < 26;
        if (!(e.there ||= near || e.k > 110)) way(); else if (calm()) { if (behind()) { e.then = 'hush!'; go(e, F, 'turn'); } else quiet(e, F, gy); }
        break;
      }
      case 'hushUp': toward(e.post[0], e.post[1], 1.2); if (fin) { go(e, F, 'hush'); listen(e, F, true); } break;
      case 'hush': {
        slow(0.8); if (e.flip && fr > K(e, F, 'half')) { e.flip = 0; e.face = -e.face; } if (base(e) !== 'hush' && fin) show(e, F, base(e) === 'hushTurn' ? 'glare' : 'hush');
        const nz = listen(e, F, false);
        if (nz) { e.hk++; if (e.flip) { e.flip = 0; e.face = -e.face; } if ((nz[0] - e.x) * e.face < -6) { e.flip = 1; show(e, F, 'hushTurn'); } else show(e, F, 'glare'); F.sfx('deny'); e.fx.push({ k: 'hark', x: nz[0], y: nz[1], t: 0 }); answer(e, F, nz[0], nz[1]); }
        if (!e.p2 && e.hk >= 3 && e.k > 0) { begin(e, F, 'snap'); F.sfx('groan'); }                    // his patience is gone: he comes down to shut the Ledger on whoever it is
        else if (e.k > (e.p2 ? 190 : 150)) { F.sfx('tick'); rest(e, F, 6); }
        break;
      }
      // struck in the hush: out of the air, onto the boards, and up again
      case 'startle': e.vx *= 0.8; e.vy = -0.6; if (fin) { go(e, F, 'drop'); e.vy = 0.5; } break;
      case 'drop': {
        e.vx *= 0.9; e.vy = Math.min(6, e.vy + 0.3); const l = F.floorAt(e.x, e.y - 6, e.y + e.vy + 2), land = l === null ? (e.y + e.vy >= floor ? floor : null) : l;
        if (land !== null) { e.y = land; e.vy = 0; go(e, F, 'land'); e.down = 0; F.sfx('thud'); F.shake(7); F.freeze(3); F.spawnFx('dust', e.x - 22, land, { front: true }); F.spawnFx('dust', e.x + 22, land, { front: true }); F.debris(e.x, land - 10, 8, LEAVES); for (let i = 0; i < 6; i++) fling(e, F, e.x, land - 30); }
        break;
      }
      case 'land': e.vx = e.vy = 0; if (fin) go(e, F, 'heap'); break;
      case 'heap': e.vx = e.vy = 0; if (++e.down > T2(e, 80)) { go(e, F, 'gather'); F.sfx('rise'); } break;
      case 'gather': e.vx = 0; e.vy = fr >= K(e, F, 'on') ? -1.3 : 0; if (first && fr === K(e, F, 'on')) { e.harmless = false; F.sfx('glint'); } if (fin) { e.harmless = false; rest(e, F, 16); } break;
    }
    // in the air: never into the shelf walls, the vault or the boards
    e.x = F.clamp(e.x + e.vx, WALL, G.rw - WALL); e.y = F.clamp(e.y + e.vy, 6 * TILE + 128, floor);
    orbit(e, F); effects(e, F);
    // the house guard (his open book) rises only while he hangs between moves, a third of a second after the last
    if (e.state !== 'idle' && e.state !== 'drift') e.replyAt = Math.max(e.replyAt || 0, e.t + 20);
    body(e, F);
  },

  // aloft a blade only turns his leaves: a third (the hush, the nib in the boards, the dust in his eyes and his fall bite in full)
  // (while he listens, only a blow of Straker's own hand swung off the boards finds him whole and startles him)
  incoming(e, raw, a) { e.grey = listening(e) ? !(e.hero && leapt(a, e.hero)) : !OPENS[e.state]; return e.grey ? Math.max(1, Math.round(raw * AIRBITE)) : raw; },

  // tearing the Ledger he is not to be touched; struck from a leap while he listens he starts out of the air; struck aloft the blow
  // only turns his leaves (a grey number, a soft step, no flash) and he flinches back from it (not more than once a
  // second and a half). Before the Ledger is torn no blow takes him under two fifths of his life.
  hit(e, dmg, a, F) {
    const grey = e.grey, low = e.p2 ? 0 : Math.round(e.hpMax * 0.4); e.grey = false;
    if (e.state === 'tear' && e.k < 30) { e.flash = 0; return false; }
    if (!e.p2 && e.hp - dmg < low) e.hp = low + dmg;
    if (grey && !(e.p2 && e.hp - dmg <= 0)) {
      e.flash = 0; e.hp = Math.max(1, e.hp - dmg);
      if (!a.quiet) { const b = e.box || [e.x, e.y - 130, 1, 1]; F.number(e.x, b[1] - 8, dmg, '#8f98b5'); F.sfx('step'); F.debris(e.x + e.face * 6, b[1] + b[3] * 0.6, 2, LEAVES); }
      if ((e.state === 'idle' || e.state === 'drift') && e.fl <= 0) { e.fl = 90; e.state = 'flinch'; show(e, F, 'hurt'); e.vx = e.under > 0 ? 0 : -e.face * 1.4; }   // (over a man under him he holds his place)
      return false;
    }
    if (listening(e) && e.hp - dmg > 0) {
      go(e, F, 'startle'); e.harmless = true; e.wary = true; e.fl = 0; F.sfx('hit'); F.sfx('groan'); F.shake(6); F.freeze(4);
      for (const s of F.G.foeShots || []) if (s.from === e && s.ans) s.dead = true;   // what was coming for the noise is forgotten
      const q = pt(e, F, 'eye') || [e.x, e.y - 110]; F.debris(q[0], q[1], 5, BRASS);
      return true;
    }
    return true;
  },

  draw(ctx, e, sx, sy, F) {
    const X = (x) => sx + (x - e.x), Y = (y) => sy + (y - e.y), q = e.counterArt;
    if (e.line) ruled(ctx, e, X, Y);
    for (const f of e.fx) {   // the blots of the nib, the rings of a noise
      if (f.k === 'blot') still(ctx, e, F, 'blot_' + f.i, X(f.x), Y(f.y));
      else if (f.k === 'hark') still(ctx, e, F, 'hark_' + Math.min(2, Math.floor(f.t / 5)), X(f.x), Y(f.y));
    }
    ring(ctx, e, F, X, Y, false);
    if (q && q.blocked && q.age - q.blocked < 8) e.flash = 0;   // a blow his open book turned does not flash
    figure(ctx, e, F, sx, sy);
    ring(ctx, e, F, X, Y, true);
    // the nib glints as the line is fixed (the lance, the dive, the full stop); the Ledger torn, his spectacles catch the light now and again
    if (e.glint > 0) { const n = pt(e, F, 'nib'); if (n) still(ctx, e, F, e.glint > 8 ? 'flare_1' : 'flare_0', X(n[0]), Y(n[1])); }
    if (e.p2 && !DARK[e.state] && e.t % 88 < 14) { const n = pt(e, F, 'eye'); if (n) still(ctx, e, F, e.t % 88 > 3 && e.t % 88 < 10 ? 'flare_1' : 'flare_0', X(n[0]), Y(n[1])); }
    for (const f of e.fx) if (f.k === 'leaf') still(ctx, e, F, 'page_' + (((f.h + (f.t >> 3)) % 16) + 16) % 16, X(f.x), Y(f.y)); else if (f.k === 'puff') still(ctx, e, F, 'puff_' + Math.min(4, Math.floor(f.t / 7)), X(f.x), Y(f.y), f.f < 0);
    if (e.clap && (e.state === 'clapUp' || e.state === 'clapHold')) for (const l of e.clap.L) still(ctx, e, F, 'sheet_' + (((e.k >> 2) + l.j) & 1 ? 1 : 2), X(l.x), Y(l.y));
  },

  // what must be read stands before Straker, not behind him: the runes of the erasure, and the ink on the boards where the nib will go in
  front(ctx, e, sx, sy, F) {
    const X = (x) => Math.round(sx + (x - e.x)), Y = (y) => Math.round(sy + (y - e.y));
    for (const f of e.fx) if (f.k === 'rune' && f.t >= 0) { const s = f.t < f.fuse - 20 ? 0 : f.t < f.fuse - 8 ? 1 : 2; if (s === 2 && (f.t & 2)) continue; still(ctx, e, F, `rune_${f.i}_${s}`, X(f.x), Y(f.y)); }
    if (e.pool) { const [px, py, n] = e.pool, x = X(px), y = Y(py), w = Math.round(28 * Math.min(1, (50 - n) / 12)), c = (n >> 2) & 1 ? '#ff7a6a' : '#ffd84a', q = (a, b, l, h, k) => { ctx.fillStyle = k; ctx.fillRect(a, b, l, h); };
      q(x - w, y - 3, w * 2, 3, INKS[1]); q(x - w + 3, y - 4, w * 2 - 6, 1, INKS[0]); q(x - w, y - 1, w * 2, 1, c); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q(x + s * w - (s > 0 ? 2 : 0) - s * i * 2, y - 8 + i * 2, 2, 7 - i * 2, i ? c : '#fff7d6'); }
  },

  die(e, F) {
    e.p2 = true; e.line = null; e.clap = null; e.pool = null; e.vx = e.vy = 0; go(e, F, 'death'); e.harmless = true; e.orbit.forEach((o, i) => { if (o.up && i % 2) fling(e, F, o.x, o.y); }); e.orbit.length = 0; e.fx = e.fx.filter((f) => f.k === 'leaf' || f.k === 'blot');
    for (const s of F.G.foeShots || []) if (s.from === e && !s.room) s.dead = true;
    const l = F.floorAt(e.x, e.y - 6, e.floor + 4); e.landY = l === null ? e.floor : l; F.shake(8); F.sfx('groan'); F.sfx('door');
    return true;
  },
  // he folds, and comes down to the boards as he does; a finger to his lips; the lamp goes out; and there is nobody in the robe
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.k++; e.box = [e.x, -999, 1, 1];
    e.y += F.clamp(e.landY - e.y, 0, fr < K(e, F, 'shh') ? 1.6 : fr < K(e, F, 'empty') ? 0.7 : Math.min(5, (e.vy = (e.vy || 1) + 0.2)));
    if (e.y < e.landY - 1) e.at = Math.min(e.at, until(F.an(e), K(e, F, 'falls')) - 1);   // it settles only once it is on the boards
    if (first && fr === K(e, F, 'shh')) F.sfx('tick');
    if (first && fr === K(e, F, 'out')) F.sfx('hiss');
    if (first && fr === K(e, F, 'empty')) { const h = pt(e, F, 'chest') || [e.x, e.y - 90]; F.sfx('cast'); F.sfx('swing'); for (let i = 0; i < 12; i++) { fling(e, F, h[0] + e.face * 6, h[1] - 16); const f = e.fx[e.fx.length - 1], a = -Math.PI * (i + 0.5) / 12, u = F.rnd(0.35, 1); f.vx = Math.cos(a) * 3.8 * u; f.vy = Math.sin(a) * 3 * u - 0.5; } F.debris(h[0], h[1] - 20, 8, LEAVES); }
    if (first && fr === K(e, F, 'falls')) F.sfx('door');
    if (first && fr === K(e, F, 'heap')) { F.sfx('thud'); F.shake(5); F.spawnFx('dust', e.x - 24, e.landY, { front: true }); F.spawnFx('dust', e.x + 26, e.landY, { front: true }); for (let i = 0; i < 6; i++) fling(e, F, e.x, e.landY - 20); }
    effects(e, F); if (F.done(e) && !e.fx.some((f) => f.k === 'leaf')) F.gone(e);
  },
};

// himself, piece by piece (dead: the heap)
function figure(ctx, e, F, sx, sy, dead = false) {
  const a = [e.atlas, e.anim]; if (dead) { e.atlas = TORN; e.anim = 'death'; } const an = F.an(e), i = dead && an ? an.frames.length - 1 : F.frame(e);
  if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) { if (dead) F.drawFrame(ctx, e, n, sx, sy, undefined, null); else F.drawFrame(ctx, e, n, sx, sy); } [e.atlas, e.anim] = a;
}
// the body that can be struck lies where the painter put it: from his belt to over his lenses (aloft, the loose leaves under him are only paper: a blade goes through them)
function body(e, F) {
  const h = pt(e, F, 'head'), w = pt(e, F, 'waist'); if (!h || !w) { e.box = [e.x - 20, e.y - 134, 40, 116]; return; }
  const wide = DOWN[e.state] || LOW[e.state] || e.state === 'dusted' ? 52 : 40, top = Math.min(h[1] - 18, w[1] - 26), bot = Math.min(e.y, w[1] + (/^(snap|dusted)/.test(e.state) || LOW[e.state] || DOWN[e.state] ? (e.state === 'startle' || e.state === 'drop' ? 48 : 66) : 30)), m = (h[0] + w[0]) / 2, hw = Math.max(wide / 2, Math.abs(h[0] - w[0]) / 2 + 12); e.box = [m - hw, top, hw * 2, Math.max(26, bot - top)];
}
const LANCEY = (e, F) => markOf(e, F, 'lance', 0, 'nib', [90, -80])[1];

// ---- what he does next: every blow of the round once, in an order drawn afresh each time (the lance and the hush twice,
// never the same thing twice running, the hush never first)
function pick(e, F) {
  if (!e.bag.length) { const L = e.p2 ? ['line', 'draw', 'write', 'hush', 'clap', 'draw', 'write', 'hush'] : ['line', 'draw', 'hush', 'snap', 'draw', 'hush'];
    for (let n = 0; n < 12; n++) { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(F.rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L[L.length - 1] !== e.lastK && L[L.length - 1] !== 'hush' && !L.some((k, i) => i && k === L[i - 1])) break; }
    e.bag = L; }
  return (e.lastK = e.bag.pop());
}
function begin(e, F, k) {
  const p = F.p, G = F.G, gy = e.gy ?? e.floor; slowed(e);
  if (k === 'draw!') { aim(e, F); return; } if (k === 'hush!') { quiet(e, F, gy); return; }
  if (/Go!$/.test(k)) { go(e, F, k.slice(0, -1), 'idle'); return; }   // turned about: on his way
  if (k === 'clap' && e.orbit.filter((o) => o.up).length < 5) k = 'write';   // (too few leaves left to make two pages)
  if (k === 'draw') {   // the side with room for the run; the line is fixed when the tell ends. On the floor the dive; up on a gallery (or in the air) the level charge
    e.dive = p.onGround && gy >= e.floor - 8; e.dy = gy; e.D = e.dive ? H + markOf(e, F, 'stuck', 'hit', 'nib', [52, 1])[0] : 180;
    e.side = p.x - e.D < WALL ? 1 : p.x + e.D > G.rw - WALL ? -1 : e.x < p.x ? -1 : 1;
    if (e.face !== -e.side) { e.then = 'drawGo!'; go(e, F, 'turn'); return; } go(e, F, 'drawGo', 'idle'); return;
  }
  if (k === 'hush') { let side = e.x < p.x ? -1 : 1; if (p.x + side * 150 > G.rw - WALL || p.x + side * 150 < WALL) side = -side;
    e.post = [F.clamp(p.x + side * 140, WALL, G.rw - WALL), Math.min(e.floor, gy - HUSHH)]; e.hk = 0;
    if (F.dx(e) * e.face < -8) { e.then = 'hushGo!'; go(e, F, 'turn'); return; } go(e, F, 'hushGo', 'idle'); return; }
  if (F.dx(e) * e.face < -8) { e.then = k; go(e, F, 'turn'); return; }   // he turns to him first, as a body does
  if (k === 'snap') { e.turns = 0; go(e, F, 'snapGo', 'idle'); F.sfx('swing'); return; }
  if (k === 'clap') { const up = e.orbit.filter((o) => o.up).sort((a, b) => a.x - b.x), half = up.length >> 1; e.clap = { x: p.x, gy, L: up.map((o, i) => { const s = i < half ? -1 : 1; o.up = false; o.gone = 300; return { s, j: 0, x: o.x, y: o.y }; }) }; for (const s of [-1, 1]) e.clap.L.filter((l) => l.s === s).forEach((l, j) => { l.j = Math.min(3, j); }); go(e, F, 'clapUp', 'snapUp'); F.sfx('cast'); return; }
  if (k === 'line') { e.line = null; go(e, F, 'lineUp'); F.sfx('tick'); return; }
  go(e, F, k); F.sfx('cast');
}
const slowed = (e) => { e.vx *= 0.3; e.vy *= 0.3; };
function aim(e, F) { e.nibX = undefined; go(e, F, 'draw', e.dive ? 'drawDive' : 'draw'); F.sfx('swing'); }
function quiet(e, F, gy) {
  go(e, F, 'hushUp'); F.sfx('tick'); if (!e.hushes++) F.G.msg = { text: 'SILENCE IN THE STACKS.', t: 0, x: e.x, y: e.y - 172 };
  // he goes still and the dust under him stirs on the boards: the hush, read at Straker's height
  if (F.floorAt(e.x, gy - 3, gy + 3) !== null) { F.spawnFx('dust', e.x - 16, gy, { front: true }); F.spawnFx('dust', e.x + 16, gy, { front: true }); }
}
// where he hangs to shut the Ledger on him: its jaws, once he has lunged, about where Straker stands
function snapX(e, F, s) { const b = markOf(e, F, 'snap', 'shut', 'book', [54, -56])[0] + 14; return F.clamp(F.p.x + s * b, WALL - 40, F.G.rw - WALL + 40); }

// ---- the turned line
// ruled out of the Ledger, level past his head, round, and back at his shins to where it came from (torn, round again, and once more at his head)
function rule(e, F, gy) {
  const p = F.p, d = e.face, b = markOf(e, F, 'line', 'cast', 'book', [50, -70]), x0 = e.x + d * b[0], y0 = e.y + b[1], lo = 44, hi = F.G.rw - 44, P = [], end = (s, u) => F.clamp(p.x + s * u, lo, hi);
  const [y1, y2, y3] = LINE.y.map((h) => gy - h), far = end(d, LINE.past), run = Math.max(26, Math.min(90, (p.x - x0) * d - 24)), put = (x, y) => { const q = P[P.length - 1]; if (!q) { P.push([x, y]); return; } const n = Math.max(1, Math.round(Math.hypot(x - q[0], y - q[1]))); for (let i = 1; i <= n; i++) P.push([q[0] + ((x - q[0]) * i) / n, q[1] + ((y - q[1]) * i) / n]); };
  put(x0, y0); for (let i = 1; i <= 12; i++) { const t = i / 12, u = t * t * (3 - 2 * t); put(x0 + d * run * t, y0 + (y1 - y0) * u); }
  const bend = (x, ya, yb, s) => { const r = (yb - ya) / 2; for (let i = 1; i <= 10; i++) { const a = (i / 10) * Math.PI; put(x + s * Math.sin(a) * Math.abs(r), (ya + yb) / 2 - Math.cos(a) * r); } };
  if ((far - (x0 + d * run)) * d > 0) put(far, y1); bend(P[P.length - 1][0], y1, y2, d);
  if (e.p2) { const near = end(-d, LINE.past * 0.8); put(near, y2); bend(near, y2, y3, -d); put(end(d, LINE.past * 1.9), y3); } else { const back = (x0 - p.x) * d < -40 ? x0 + d * 30 : p.x - d * 40; put(back, y2); }
  e.line = { pts: P, n: 0, done: 0, v: LINE.v[e.p2 ? 1 : 0], home: !e.p2 };
}
function read(e, F) {
  const L = e.line; if (!L) return; L.n = L.pts.length; L.all = [];
  for (let i = 0; i < LINE.n; i++) {
    const s = F.shoot(e, { x: L.pts[0][0], y: L.pts[0][1], vx: 0, vy: 0, r: 0, life: 900, ghost: true, line: 1, i, d: -i * LINE.gap, h: 0, dmg: Math.round(F.st(e).atk * LEAF),
      think(q) {
        q.d += L.v; q.vx = q.vy = 0; const j = Math.floor(q.d); if (j < 0) { q.r = -99; return; } q.r = 5;
        if (j >= L.pts.length - 1) {   // read to the end: back into the Ledger, or away
          const b = L.home && !e.dying && !DOWN[e.state] ? pt(e, F, 'book') : null; if (!b) { q.dead = true; fling(e, F, q.x, q.y); return; }
          const dx = b[0] - q.x, dy = b[1] - q.y, l = Math.hypot(dx, dy); q.h = headingOf(dx, dy); q.r = -99; if (l < 9) { q.dead = true; F.sfx('step'); return; } q.x += (dx / l) * 6; q.y += (dy / l) * 6; return;
        }
        const a = L.pts[j], z = L.pts[Math.min(L.pts.length - 1, j + 5)]; q.x = a[0]; q.y = a[1]; q.h = headingOf(z[0] - a[0], z[1] - a[1]); if (q.i === LINE.n - 1) L.done = j;
        const ab = F.atkBox(); if (ab && F.overlap(ab, [q.x - 7, q.y - 6, 14, 12])) {   // cut: the leading leaf takes the whole line with it
          q.dead = true; F.sfx('hit'); F.debris(q.x, q.y, 4, LEAVES); if (q.i === 0) { F.freeze(3); F.sfx('glint'); for (const o of L.all) if (!o.dead && o !== q) { o.dead = true; if (o.d >= 0) fling(e, F, o.x, o.y); } fling(e, F, q.x, q.y); e.line = null; } }
      },
      draw: (ctx, q, sx, sy) => { if (q.d >= 0) still(ctx, e, F, 'page_' + q.h, sx, sy); } });
    if (s) L.all.push(s);
  }
}
// the rule itself: strokes of pale ink that stand in the air, an arrow in every fifth of them; what has been read is gone
function ruled(ctx, e, X, Y) {
  const L = e.line, P = L.pts, n = Math.floor(L.n); if (!P.length || (L.all && L.all.every((s) => s.dead))) { if (L.all) e.line = null; return; }
  for (let i = Math.ceil((L.done || 0) / 9) * 9, c = 0; i < n - 5; i += 9, c++) { const a = P[i], b = P[Math.min(P.length - 1, i + 5)], x = Math.round(X(a[0])), y = Math.round(Y(a[1])), dx = b[0] - a[0], dy = b[1] - a[1]; ctx.fillStyle = LEAVES[1];
    if (Math.abs(dx) > Math.abs(dy)) { ctx.fillRect(dx > 0 ? x : x - 4, y, 5, 1); ctx.fillStyle = INKS[1]; ctx.fillRect(dx > 0 ? x : x - 4, y + 1, 5, 1); if ((i / 9) % 5 === 2) { const s = Math.sign(dx); ctx.fillStyle = LEAVES[0]; for (let k = 0; k < 4; k++) { ctx.fillRect(x + s * (5 - k), y - k, 2, 1); ctx.fillRect(x + s * (5 - k), y + k, 2, 1); } } }
    else { ctx.fillRect(x, dy > 0 ? y : y - 4, 1, 5); ctx.fillStyle = INKS[1]; ctx.fillRect(x + 1, dy > 0 ? y : y - 4, 1, 5); } }
}

// ---- the leaves clap: each page of the ring at the other, over where Straker stood
function clap(e, F) {
  const c = e.clap; e.clap = null; if (!c) return;
  for (const l of c.L) F.shoot(e, { x: l.x, y: c.gy - CLAPT.y[l.j], vx: -l.s * CLAPT.v, vy: 0, r: 7, life: 60, ghost: true, page: 1, dmg: Math.round(F.st(e).atk * CLAP),
    think(q) { const ab = F.atkBox(); if (ab && F.overlap(ab, [q.x - 8, q.y - 9, 16, 18])) { q.dead = true; F.sfx('hit'); F.debris(q.x, q.y, 4, LEAVES); fling(e, F, q.x, q.y); return; } if ((q.x - c.x) * l.s <= 6) { q.dead = true; if (l.j === 0 && l.s > 0) { F.sfx('door'); F.sfx('thud'); F.shake(4); } F.debris(q.x, q.y, 2, LEAVES); fling(e, F, q.x, q.y); } },
    draw: (ctx, q, sx, sy) => still(ctx, e, F, 'sheet_' + (l.s < 0 ? 3 : 0), sx, sy) });
}

// he listens (a blow from a leap startles him): the hush, and the end of his coming into it
function listening(e) { return e.state === 'hush' || (e.state === 'hushUp' && e.k > 10); }
// anything of his still on its way: a missile or a token (not a leaf still going round him), a rune, a line not yet read
function inAir(e, F) { return (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.pierce && !s.room) || e.fx.some((f) => f.k === 'rune'); }
// a leaf let go of: it flutters down
function fling(e, F, x, y) { e.fx.push({ k: 'leaf', x, y, vx: F.rnd(-2.2, 2.2), vy: F.rnd(-2.4, 0.2), h: F.irnd(0, 15), t: F.irnd(0, 7) }); }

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
  const up = e.p2 ? e.orbit.filter((o) => o.up).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)) : [];
  if (up.length) { up.forEach((o, i) => { o.up = false; o.gone = 260; if (!i) F.rune(o.x, o.y, 16 + 4 * up.length, { to: [x, y] });
    F.shoot(e, { x: o.x, y: o.y, vx: 0, vy: 0, r: 5, dmg: Math.round(F.st(e).atk * RING), life: 150 + i * 4, parry: true, ghost: true, ans: true, wait: 16 + i * 4, h: headingOf(-Math.sin(o.a), Math.cos(o.a) * 0.4),
      think(q) { if (q.wait > 0) { q.x += (q.wait & 2 ? 1 : -1); if (!--q.wait) { fly(q, 4.6); q.h = headingOf(q.vx, q.vy); F.sfx('swing'); } } else { drop(q); q.h = headingOf(q.vx, q.vy); } },
      draw: (ctx, q, sx, sy) => still(ctx, e, F, 'page_' + q.h, sx, sy) }); }); return; }
  // a ledger works loose of his pack, goes up over his hood and hangs by the lamp, clear of his face, and is let go from there
  const b = pt(e, F, 'pack') || [e.x - e.face * 22, e.y - 100], d0 = Math.sign(x - e.x) || e.face, bx = b[0] - e.x, by = b[1] - 14 - e.y, tx = d0 * 34, ty = -150;
  F.rune(e.x + tx, e.y + ty, 18, { to: [x, y] });
  F.shoot(e, { x: b[0], y: b[1] - 14, vx: 0, vy: 0, r: 7, dmg: Math.round(F.st(e).atk * LEDGER), life: 150, parry: true, ghost: true, ans: true, wait: 18,
    think(s) { if (s.wait > 0) { const k = (19 - s.wait) / 18, u = k * (2 - k); s.x = e.x + bx + (tx - bx) * k; s.y = e.y + by + (ty - by) * u; s.vx = s.vy = 0; if (!--s.wait) { fly(s, 5.2); F.sfx('swing'); } } else drop(s); },
    draw: (ctx, s, sx, sy) => still(ctx, e, F, 'book_' + ((s.wait > 0 ? 0 : (s.t || 0) >> 2) & 7), sx, sy),
    onEnd(s, F2) { F2.debris(s.x, s.y, 5, BOOKS); F2.spawnFx('dust', s.x, s.y); } });
}

function effects(e, F) {
  const ab = F.atkBox(); let dead = false;
  for (const f of e.fx) {
    f.t++;
    if (f.k === 'rune') {
      // wet ink until it burns white: a blade through it strikes it out
      if (f.t >= 0 && f.t < f.fuse - 8 && ab && F.overlap(ab, [f.x - 9, f.y - 9, 18, 18])) { f.dead = dead = true; F.sfx('hit'); F.debris(f.x, f.y, 6, INKS); continue; }
      if (f.t === f.fuse) { F.sfx('shot'); F.spawnFx('burst_big', f.x, f.y); F.shoot(e, { x: f.x, y: f.y, r: 13, dmg: Math.round(F.st(e).atk * RUNE), life: 6, ghost: true, draw() {} }); }
      if (f.t > f.fuse + 2) f.dead = dead = true;
    } else if (f.k === 'blot') { if (f.t > 300) f.dead = dead = true; }
    else if (f.k === 'hark') { if (f.t > 15) f.dead = dead = true; }
    else if (f.k === 'puff') { if (f.t > 34) f.dead = dead = true; }
    else if (f.k === 'leaf') { f.vy = Math.min(1.1, f.vy + 0.07); f.vx *= 0.975; f.x += f.vx + Math.sin(f.t * 0.11 + f.h) * 0.6; f.y += f.vy; if (f.y > e.floor - 2 || f.t > 150) f.dead = dead = true; }
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
}
// the ring of torn leaves: eight go round him, before him and behind; one cut out of the air (or sent) grows back after a while
function orbit(e, F) {
  if (!e.orbit.length) return;
  const low = LOW[e.state] || DOWN[e.state], q = pt(e, F, 'waist') || [e.x, e.y - 64], w = low ? 0.02 : 0.032, ab = F.atkBox();
  for (const o of e.orbit) {
    o.a += w; o.r += ((low ? 0.8 : 1) - o.r) * 0.06; const c = Math.cos(o.a), s = Math.sin(o.a); o.x = q[0] + c * 78 * o.r; o.y = q[1] - 12 + (s * 20 - c * e.face * 16) * o.r; o.front = s > 0;
    if (!o.up) { if (--o.gone <= 0) { o.up = true; o.r = 0.4; } continue; }
    if (ab && F.overlap(ab, [o.x - 5, o.y - 5, 10, 10])) { o.up = false; o.gone = 180; F.sfx('hit'); F.debris(o.x, o.y, 3, LEAVES); }   // a blade cuts it; it grows back
  }
}
function ring(ctx, e, F, X, Y, front) { for (const o of e.orbit) if (o.up && !!o.front === front) still(ctx, e, F, 'page_' + headingOf(-Math.sin(o.a) * 78, Math.cos(o.a) * 20 + Math.sin(o.a) * e.face * 16), X(o.x), Y(o.y)); }
