// Vargan the Crownless (art: tools/art/bosses/alpha.mjs, atlases boss_alpha, boss_alpha_two, boss_alpha_end). The optional lord of the Menagerie's
// treasure den (the Chimera keeps its own arena, save flag and reward): he was king of the Moonfang when he still walked home as a man in the
// mornings. The Menagerie took him alive, put an iron collar on him and, for the crowds, set his own crown back on his head. He wakes when Straker walks
// into the den, and howls. Coordinates are the den's own (the floor is where he stood).
//   rend     he coils low, the near claw drawn back long along his flank and held (the tell), raked across at a man's
//            chest (31 to 77 px up, too high to jump: slide under it, or stand off). Then he crouches with the far claw
//            held low behind him (the second tell, a third of a second) and sweeps it along the boards before him (3 to 32
//            px up) where a slide under the first rake comes up: jump it, or slide on through him. Stand off and both miss
//   crush    he sinks, locks his fists and cocks them back behind his head (held: the tell) and brings them over and down on
//            the boards before him. His claws bite into the planks (the furrows stay) and he heaves them out: the long punish
//   maul     the head down, the jaws gaping (the tell), a lunge that throws his weight sixty pixels behind the bite. Jump it
//   uppercut the claw down by the boards (the tell), ripped up through the air before him: his answer to a man above him
//   a man who stands inside his reach (under his chest) gets the rend or the crush, never a blow that reaches past him
//   rush     down on all fours, a claw drawn back (the tell), a long low lunge across the boards, the near claw scything
//            at a man's shins: jump it
//   spring   crowded, he springs back out of it on all fours and slides to a stop (he is open while he slides), and most times comes straight on again
//   the wall he gallops to the nearer wall (the far one if Straker stands under the near, or if only the far one can be
//            seen with Straker in a phone's narrow view), scuttles up the stone and hangs
//            there picking his spot (a rune on the boards shows it), then launches himself at it claws first
//   TEAR HIM DOWN  while he clings to the stone his tail hangs in reach of a jump: a blow that meets him there tears his
//            claws out of the wall and he pitches onto his face on the boards, winded for two seconds; blows bite double
//   THE PACK'S JUDGEMENT  three times (at four fifths, half and a quarter of his life, or when the den has gone quiet too
//            long) he rears and howls his pack up: a lunar seal in the colour of the wolf that answers rises over the
//            rune where the wolf will come.
//            Let the howl ring out and a wolf of the Moonfang comes out of the dark at the rune and fights at his side.
//            Strike him while he howls and the note breaks into a yelp: the wolf that answers heard its crownless lord
//            fail, and goes for HIM. It springs onto his back; he staggers and wrestles it, its teeth in his neck (every
//            bite takes a fiftieth of his life, and every blow of Straker's bites double while he is busy with it), until
//            he tears it off and flings it dead across the den. The wolf on his back is his fight: Straker's blade passes
//            it by. The price of the cut: twice while he wrestles he wrenches his free claw back (the tell) and lashes it
//            out before him, so the double blows are struck from behind him (slide through) or between the lashes.
//            And a wolf that sees its lord torn off the wall and lying on his face goes for him too
//   THE HACKLES  (his answer, src/bosses/responses.js) his hackles rise and he holds his ground, turning
//            one blow from the front (a heavy one goes through and staggers him), until the moon-bite has run along the boards at Straker
//            or the pack's ghosts have come at him from both sides: parry them; a breath later he comes on again
// At half his life he takes the crown off his own brow and dashes it down on the boards: the Crownless, the beast, his mantle
// in rags. He no longer prowls but gallops, every tell is quicker, and:
//   frenzy   the jaws wide and the hackles up (the tell), then four claws one after another as he comes on, always in
//            this order: a hook and a backhand at a man's chest (over 30 px up: slide through him under
//            them), then two scythes along the boards at his shins (under 24 px: jump them), and a snap of the jaws.
//            Backing away does not outrun the first hook; after it he comes on slower than a running man
//   ricochet he springs onto a wall and bounds from wall to wall across the den: where he clings is where he flies (a
//            line across the den shows it): high, at a standing man's head (crouch or slide), or low, at his knees (jump).
//            One or two bounds, then he pounces on the rune. Catch him on the stone between bounds and he comes down on his face
//   HIS CROWN  lies where he threw it, and he cannot leave it there. Strike it and it goes spinning over the boards; he breaks off, goes after it
//            and stoops with his hand over it, his back to nobody in particular: the best opening there is. Twice. The third time he picks it up, looks at it,
//            and flings it away behind him, and it is no use as a bait after that
// Dying: his knees go, he crawls after his crown, and lies down; the pelt slides off him, and what kneels in it is an old man in a
// torn crimson mantle. The crown comes rolling to his hand by itself. It fits him. That is what is in the den ever after (`remains`).
// THE PELT (his numbers): a blow that finds him closed bites a third (see HIDE below).
// HIS MASS: a man who walks into his trunk is held off it; only a slide passes (a man under his chest gets the rend or
// the crush).
const PACK = ['gorehide', 'rimehowl', 'duskrend'], HOOK = (w, F) => { const an = F.an(w); if (an) w.at = until(an, an.frames.length - 1) + 1; };   // (and how one of them hangs on him: the last picture of its `air`, both paws low and hooked over)
const CAPE = [0, 5, 10, 15, 20, 26, 32, 36, 40, 44, 60];                   // his torn mantle on its way down: the ticks of its pictures (tools/art/bosses/_vargan_kit.mjs)
const SEAL = [['#62183e', '#b13f41', '#e4bb68'], ['#3474a0', '#b4e4ee', '#f4ffff'], ['#4a3a9a', '#b4b4f8', '#ecf0ff']];
const PELT = ['#3a3f5c', '#565d7c', '#727a96', '#9ba4b8'], GOLD = ['#995f3f', '#e4bb68', '#ffe49a'], WOOD = ['#2b1814', '#45271a', '#653c22'];
const HIM = 'boss_alpha', BARE = 'boss_alpha_two', END = 'boss_alpha_end', ENDS = { crownless: 1, stoop: 1, squeeze: 1, death: 1 };   // which atlas a motion of his is in
const INSET = 52;                                                  // on a wall his origin stands this far out from the stone
const STEP = 60 / 56, RUN = 84 / 24;                               // how far a tick of his walk and of his gallop carries him (tools/art/bosses/_vargan_clips.mjs)
const GUARD = { wake: 1, crownless: 1 };                           // what no blow touches
const STONE = { mount: 1, climb: 1, perch: 1, cling: 1 };          // on the wall: a blow tears him down
const BUSY = { jumped: 1, wrestle: 1, fall: 1, downed: 1 };        // every blow bites double
const FAST = { rend: 1, crush: 1, maul: 1, uppercut: 1, rush: 1, howl: 1, impact: 1, perch: 1 };
// THE PELT: the Moonfang's guard hair turns a blade. A blow that finds him closed (prowling, galloping, coiled in a
// tell) glances: it bites a third, shaves a tuft off him and draws no blood, with a dull number and the house's ring.
// He is OPEN once a blow of his is spent (from the picture of that name on), while he lands from the leap, on the stone,
// howling, staggered, stooped over his crown, wrestling a wolf, or on his face (those last bite double)
const HIDE = 0.34;
const OPEN = { fall: 1, downed: 1, jumped: 1, wrestle: 1, getup: 1, throw: 1, yelp: 1, brace: 1, hurt: 1, impact: 1, mount: 1, climb: 1, perch: 1, cling: 1, stoop: 1 };
const SPENT = { rend: 'spent', crush: 'stuck', maul: 'spent', uppercut: 'spent', rush: 'spent', frenzy: 'spent', spring: 'skid' };
// his numbers, in shares of his attack; and where a blow is: [from, to] ahead of his feet, [from, to] over the boards
const DMG = { rend: 0.85, crush: 1.05, maul: 0.95, uppercut: 0.9, rush: 0.9, claws: 0.6, snap: 0.8, leap: 1, impact: 1.05, bound: 0.85, lash: 0.7 };
const HIT = { hi: [14, 108, 32, 90], lo: [26, 108, 2, 30], over: [30, 96, 70, 150], down: [44, 100, 0, 118], up: [24, 100, 4, 160], c1: [14, 112, 32, 96], c2: [14, 112, 32, 104], c3: [14, 108, 0, 24], c4: [14, 108, 0, 24], lash: [26, 106, 30, 78] };
// the glint that marks a blow as it is set: [picture, kind, where on him, the picture it comes on]
const TELL = { rend: [['set', 'glint', 'claw', 'hi'], ['lowset', 'glint', 'claw', 'lo']], crush: [['set', 'heavy', 'hand', 'over']], maul: [['set', 'glint', 'jaw', 'lunge']], uppercut: [['set', 'glint', 'claw', 'up']], rush: [['set', 'glint', 'claw', 'go']], frenzy: [['set', 'heavy', 'claw', 'c1']], wrestle: [['set', 'glint', 'clawF', 'lash']] };
const BAITS = 3, BOB = 26, LOW = [16, 13, 9, 8, 6, 9, 14, 16];      // LOW: how far each picture of the spinning crown reaches under its middle, so that it strikes the boards and not the stone under them
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };   // a picture of the clip that plays, by the name its painter gave it
const until = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };
const isOpen = (e, F, fr) => !!(OPEN[e.state] || (SPENT[e.state] && fr >= K(e, F, SPENT[e.state])) || (e.state === 'howl' && fr >= K(e, F, 'rise') && fr <= K(e, F, 'end')) || (e.state === 'squeeze' && fr < K(e, F, 'toss')));
const nm = (e, a) => (e.p2 && !ENDS[a] && a !== 'frenzy' ? a + '2' : a);
const show = (e, F, clip) => { e.atlas = ENDS[clip] ? END : /2$|^frenzy$/.test(clip) ? BARE : HIM; F.anim(e, clip, true); };
const ptOf = (e, F, name) => { const an = F.an(e); return (an && an[name] && an[name][F.frame(e)]) || null; };
const pt = (e, F, name) => { const q = ptOf(e, F, name); return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd, anim) { e.state = state; show(e, F, nm(e, anim || state)); e.k = 0; e.lf = -1; e.hitOn = -1; e.fired = 0; if (cd !== undefined) e.cd = cd; }
const around = (q, rx, ry = rx) => [q[0] - rx, q[1] - ry, rx * 2, ry * 2];
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const dust = (F, x, y, n, c = PELT) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, c); };
// what is not the wolf (his crown, the moon, a lock of him): never flashed with him
const still = (ctx, e, F, name, x, y, flip = false) => { const a = e.atlas; e.atlas = END; F.drawFrame(ctx, e, name, Math.round(x), Math.round(y), flip, null); e.atlas = a; };
// his answer is in the air: the guard is up or the volley is still coming at Straker (he holds till it has passed him)
const volley = (e, F) => !!(e.counterArt && !e.counterArt.cancelled) || (F.G.foeShots || []).some((q) => !q.dead && q.from === e && q.token && Math.sign(q.vx || 0) === Math.sign(F.p.x - q.x) && Math.abs(F.p.x - q.x) < 360);
const walls = (F) => [16 + INSET, F.G.rw - 16 - INSET];
const atk = (F, e, k) => Math.round(F.st(e).atk * k);
// the body box: over the head, the nape and the hip, wherever the pose has put them
function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip'), n = pt(e, F, 'nape');
  if (!h || !hp) { e.box = [e.x - 26, e.y - 120, 52, 120]; return; }
  const xs = [h[0], hp[0], n ? n[0] : hp[0]], ys = [h[1], hp[1], n ? n[1] : hp[1]];
  const x0 = Math.min(...xs) - 16, x1 = Math.max(...xs) + 16, y0 = Math.min(...ys) - 18, y1 = STONE[e.state] || e.state === 'bound' || e.state === 'leap' || e.state === 'fall' ? Math.max(...ys) + 26 : e.y;
  e.box = [x0, y0, x1 - x0, Math.max(30, y1 - y0)];
}


// his mass: a man who walks into his trunk and haunches is held off them (only a slide passes); under the chest he
// may stand, and gets the rend or the crush. Not while he is off the boards (the wall, the leap, the bounds), asleep or dying
const WALLED = { mount: 1, climb: 1, perch: 1, cling: 1, bound: 1, leap: 1 };
const KEEPS = { toWall: 1, toCrown: 1, stoop: 1, squeeze: 1 };   // the view goes with him
const AIRY = { sleep: 1, wake: 1, mount: 1, climb: 1, perch: 1, cling: 1, leap: 1, bound: 1, fall: 1, toWall: 1, toCrown: 1, spring: 1 };
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying || AIRY[e.state]) { e.pside = 0; return; }
  const hp = pt(e, F, 'hip') || [e.x, e.y - 50], n = pt(e, F, 'nape') || hp;
  const x0 = Math.min(hp[0], n[0]) - 18, x1 = Math.max(hp[0], n[0]) + 18, mid = (x0 + x1) / 2, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY || p.state === 'slide') { if (!inX || p.state === 'slide') e.pside = Math.sign(p.x - mid) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - mid) || -e.face; const v = Math.min(s > 0 ? x1 - p.x : p.x - x0, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => p.x + d > 34 && p.x + d < F.G.rw - 34 && (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));   // never out through the den's door
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}

// ---------------------------------------------------------------- the pack
// one of the Moonfang, called out of the dark at x
function callWolf(e, F, x) {
  const w = F.spawn(PACK[e.calls], x, e.floor, { lv: Math.floor(e.lv * 0.55), scen: true });
  if (w) { w.cd = 48; w.face = Math.sign(F.p.x - x) || 1; }
  F.spawnFx('dust', x, e.floor, { front: true }); F.sfx('rise');
  return w;
}
// a wolf that has turned on its lord: it is the module's to move (its own drill is held while it is stunned)
function turncoat(e, F, w, from) { if (!w) return; e.tc = { w, t: 0, x0: w.x, y0: w.y, st: from || 'spring' }; w.stun = 9999; w.vx = w.vy = 0; w.face = e.face; F.anim(w, 'jump', true); }
function puppet(e, F) {
  const tc = e.tc; if (!tc) return; const w = tc.w;
  if (!w || w.dead || !F.G.enemies.includes(w) || w.hp <= 0) { e.tc = null; return; }
  tc.t++; w.stun = 9999;
  if (tc.st !== 'run' && F.p.atk && F.p.atk.hits) F.p.atk.hits.add(w);   // on his back it is his to fight: Straker's blade passes it by
  const nape = pt(e, F, 'nape') || [e.x, e.y - 100];
  if (tc.st === 'run') {   // a wolf that saw him go down: it runs to where he lies
    const dx = nape[0] - w.x; w.face = Math.sign(dx) || w.face; if (w.anim !== 'run') F.anim(w, 'run', true); w.x += Math.sign(dx) * Math.min(Math.abs(dx), 4); w.y = e.floor;
    if (Math.abs(dx) < 50) { tc.st = 'spring'; tc.t = 0; tc.x0 = w.x; tc.y0 = w.y; F.anim(w, 'jump', true); }
    return;
  }
  if (tc.st === 'spring') {   // it springs onto his back
    const down = e.state === 'downed' || e.state === 'fall', k = Math.min(1, tc.t / 14), tx = down ? nape[0] + e.face * 4 : nape[0] - e.face * 38, ty = down ? e.floor : nape[1] + 42;
    w.x = tc.x0 + (tx - tc.x0) * k; w.y = tc.y0 + (ty - tc.y0) * k - Math.sin(k * Math.PI) * 30; w.face = e.face;
    if (tc.t === 7) F.anim(w, 'air', true); if (tc.t > 7) HOOK(w, F);
    if (k >= 1) { tc.st = 'ride'; tc.t = 0; F.anim(w, down ? 'bite' : 'air', true); F.sfx('squelch'); F.shake(4); if (!BUSY[e.state] && e.state !== 'downed') go(e, F, 'jumped'); }
    return;
  }
  if (tc.st === 'ride') {   // its teeth in his neck: every bite takes a fiftieth of his life
    if (e.state === 'downed' || e.state === 'getup') { w.x = nape[0] + e.face * 4; w.y = e.floor; w.face = -e.face; } else { const g = tc.t % 30, by = g > 11 && g < 20 ? (g < 14 ? -3 : 4) : 0; w.x = nape[0] - e.face * (38 - by); w.y = nape[1] + 42 + (by > 0 ? 2 : 0); w.face = e.face; if (w.anim !== 'air') F.anim(w, 'air', true); HOOK(w, F); }   // over him where he lies, or hanging on his back by its claws, its hind feet in the air
    if (tc.t % 30 === 15) { if (e.state === 'downed') F.anim(w, 'bite', true); const d = Math.max(1, Math.round(e.hpMax * 0.02)); e.hp = Math.max(1, e.hp - d); e.flash = 6; F.number(nape[0], nape[1] - 10, d, '#ffb35a'); F.sfx('squelch'); F.blood(nape[0], nape[1], 6, -e.face, 1); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true; }
    return;
  }
  if (tc.st === 'fly') {   // flung off him, dead before it lands
    w.vy += 0.3; w.x += w.vx; w.y += w.vy;
    if (w.x < 20 || w.x > F.G.rw - 20) { w.vx = -w.vx * 0.3; w.x = F.clamp(w.x, 20, F.G.rw - 20); }
    if (w.y >= e.floor && w.vy > 0) { w.y = e.floor; w.stun = 0; w.dying = true; w.state = 'death'; F.anim(w, 'death', true); F.sfx('thud'); F.shake(5); dust(F, w.x, e.floor, 6, SEAL[w.kind === 'rimehowl' ? 1 : w.kind === 'duskrend' ? 2 : 0]); e.tc = null; }
  }
}
function fling(e, F) { const tc = e.tc; if (!tc || tc.st !== 'ride') return; tc.st = 'fly'; const w = tc.w; w.vx = e.face * 3.2; w.vy = -3.8; w.face = -e.face; F.anim(w, 'reel', true); F.sfx('swingHeavy'); }
// every wolf of his still in the den that sees him lying on his face turns on him (the first one gets there)
function judged(e, F) {
  if (e.tc) return;
  const w = (e.pack || []).find((q) => q && !q.dead && !q.dying && F.G.enemies.includes(q) && Math.abs(q.x - e.x) < 420);
  if (w) { turncoat(e, F, w, 'run'); F.anim(w, 'run', true); F.sfx('rise'); }
}

// ---------------------------------------------------------------- the crown on the boards
// st: down (it lies), spin (in the air), rock (settling), roll (to his hand, at the end), had (it is in his hand, or on his head)
const kick = (F, c, vx, vy) => { c.st = 'spin'; c.vx = vx; c.vy = vy; c.t = 0; F.sfx('coin'); F.debris(c.x, c.y - 8, 4, GOLD); };
function crown(e, F) {
  const c = e.crownAt; if (!c) return; c.t++; if (c.cd > 0) c.cd--;
  if (c.st === 'spin') {
    c.vy += 0.34; c.x += c.vx; c.y += c.vy; if (c.x < 34 || c.x > F.G.rw - 34) { c.x = F.clamp(c.x, 34, F.G.rw - 34); c.vx *= -0.6; F.sfx('coin'); }
    if (c.vy > 0 && c.y >= e.floor) { c.y = e.floor; if (c.vy > 2.4) { c.vy *= -0.42; c.vx *= 0.6; F.sfx('coin'); } else { c.st = 'rock'; c.t = 0; c.vx = c.vy = 0; F.sfx('coin'); } }
    return;
  }
  if (c.st === 'rock') { if (c.t > 22) c.st = 'down'; return; }
  if (c.st !== 'down' || e.dying || c.cd > 0 || e.state === 'stoop' || e.state === 'squeeze') return;
  const ab = F.atkBox(); if (!ab || !F.overlap(ab, [c.x - 15, c.y - 28, 30, 28])) return;
  c.cd = 30; const s = Math.sign(c.x - F.p.x) || F.p.face || 1; kick(F, c, s * 4.6, -4.2); F.sfx('hit'); F.freeze(3);
  if ((e.baits || 0) < BAITS && e.p2) e.want = 110;
}
const locks = (e, F, n, x, y, s) => { for (let i = 0; i < n; i++) e.tufts.push({ x: x + (Math.random() - 0.5) * 16, y: y + (Math.random() - 0.5) * 12, vx: s * (0.4 + Math.random() * 1.4), vy: -0.8 - Math.random() * 1.2, k: Math.floor(Math.random() * 6), t: Math.floor(Math.random() * 20) }); while (e.tufts.length > 10) e.tufts.shift(); };
function drift(e) { const m = e.cape; if (m && ++m.t < 33) m.x -= m.f * 0.7; for (const q of e.tufts) { q.t++; if (q.on) { q.on++; continue; } q.vy = Math.min(1.9, q.vy + 0.12); q.vx *= 0.96; q.x += q.vx + Math.sin(q.t * 0.16) * 0.4; q.y += q.vy; if (q.y >= e.floor) { q.y = e.floor; q.on = 1; } } if (e.tufts.length) e.tufts = e.tufts.filter((q) => !(q.on > 90)); }

// ---------------------------------------------------------------- the moves
function choose(e, F) {
  const d = Math.abs(F.dx(e)), up = F.p.y < e.y - 60, r = Math.random(), [WL, WR] = walls(F);
  if (e.wantP2 && !e.p2) { e.wantP2 = false; F.face(e); go(e, F, 'crownless'); e.harmless = true; return; }
  // the howl wants room; a man who will not give him any gets it anyway three seconds on
  const due = e.calls < PACK.length && (e.hp / e.hpMax <= [0.8, 0.52, 0.26][e.calls] || e.quiet > (e.calls ? 840 : 600));
  if (!due) e.dueAt = null; else if (e.dueAt == null) e.dueAt = e.t;
  if (due && (d > 60 || e.t - e.dueAt > 180)) { F.face(e); summon(e, F); return; }
  const back = e.face > 0 ? e.x - WL : WR - e.x;
  if (d < 56 && !up && back > 120 && e.t > (e.springAt || 0) && Math.random() < 0.4) { e.springAt = e.t + 420; F.face(e); go(e, F, 'spring'); return; }
  let pick;
  if (up && d < 130) pick = 'uppercut';
  else if (d < 40) pick = r < 0.58 ? 'rend' : 'crush';            // under his chest: the claw raked down it, or the fists
  else if (!e.p2) {
    if (d < 90) pick = r < 0.42 ? 'rend' : r < 0.72 ? 'crush' : d > 46 ? 'maul' : 'rend';
    else if (d < 175) pick = r < 0.36 ? 'maul' : r < 0.56 ? 'rush' : r < 0.78 ? 'wall' : 'walk';
    else pick = r < 0.4 ? 'rush' : r < 0.75 ? 'wall' : 'walk';
  } else {
    if (d < 90) pick = r < 0.4 ? 'frenzy' : r < 0.62 ? 'rend' : r < 0.82 ? 'crush' : 'maul';
    else if (d < 175) pick = r < 0.3 ? 'frenzy' : r < 0.52 ? 'maul' : r < 0.76 ? 'ricochet' : 'rush';
    else pick = r < 0.45 ? 'ricochet' : r < 0.8 ? 'rush' : 'walk';
  }
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'wall' || pick === 'ricochet' ? 'rush' : e.p2 ? 'ricochet' : 'wall';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  F.face(e);
  if (pick === 'wall' || pick === 'ricochet') {
    // the nearer wall, unless Straker stands under it, or the view cannot hold it with him (a phone's is 422 px of the
    // den's 640) and can hold the other
    const G = F.G, M = Math.max(0, G.rw - G.ww), sees = (x) => x >= F.clamp(F.p.x + 70 - G.ww, 0, M) && x <= F.clamp(F.p.x - 70, 0, M) + G.ww, ok = (x) => Math.abs(F.p.x - x) >= 90;
    let wx = Math.abs(e.x - WL) < Math.abs(e.x - WR) ? WL : WR; const o = wx === WL ? WR : WL;
    if (!ok(wx) || (!sees(wx) && sees(o) && ok(o))) wx = o;
    e.wallX = wx; e.ric = pick === 'ricochet' ? (Math.random() < 0.5 ? 1 : 2) : 0; go(e, F, 'toWall', undefined, 'run'); return;
  }
  if (pick === 'walk') { go(e, F, 'walk', undefined, e.p2 ? 'run' : 'walk'); return; }
  go(e, F, pick);
}
function summon(e, F) {
  const [WL, WR] = walls(F), spots = [WL + 20, F.G.rw / 2, WR - 20], score = (x) => Math.min(Math.abs(x - F.p.x), Math.abs(x - e.x) * 1.3);
  e.den = spots.sort((a, b) => score(b) - score(a))[0]; e.cut = false; e.quiet = 0;
  go(e, F, 'howl'); F.rune(e.den, e.floor, 74, { w: 56 }); F.sfx('rise');
}
// a blow of one of the boxes in HIT, on the pictures from `a` for `n` of them
function rake(e, F, fr, a, n, box, k) {
  const i = K(e, F, a); if (fr < i || fr >= i + n) return; if (e.hitOn !== i) { e.hitOn = i; F.sfx('swingHeavy'); }
  const [x0, x1, y0, y1] = HIT[box]; F.strike(e, [x0, -y1, x1 - x0, y1 - y0], atk(F, e, k));
}
const bite = (e, F, r, h, k) => { const j = pt(e, F, 'jaw'); if (!j) return; if (e.hitOn !== 1) { e.hitOn = 1; F.sfx('swingHeavy'); } strikeW(e, F, around(j, r, h), atk(F, e, k)); };
const along = (e, F, v) => { const [WL, WR] = walls(F), nx = e.x + e.face * v; if (nx > WL - 8 && nx < WR + 8) e.x = nx; };
// his mind is on it: he drops what he was about to do and goes after it
function after(e, F) { const c = e.crownAt; if (!(e.want > 0) || !c || !e.p2) return false; e.want = 0; const s = Math.sign(c.x - e.x) || 1; e.face = s; go(e, F, 'toCrown', undefined, 'run'); return true; }

export default {
  area: 'alpha', id: 'alpha', name: 'Vargan the Crownless', remains: true, pages: [BARE, END],
  field: { room: 'menagerie_5k', x0: 1, x1: 35, x: 12, y: 23 },
  hp: 660, atk: 10, def: 3, xp: 390, gold: [85, 150], w: 26, h: 120, tall: 150,
  touch: 0, armour: true, fly: true, weak: ['silver', 'holy'],
  bits: ['#3a3f5c', '#565d7c', '#9ba4b8', '#8a1e2c', '#e4bb68'],

  init(e, F) {
    e.floor = e.y; e.face = 1; e.state = 'sleep'; e.anim = 'idle'; e.k = 0; e.calls = 0; e.pack = []; e.last = []; e.quiet = 0; e.cd = 0; e.p2 = false; e.tufts = []; e.gouges = []; e.baits = 0; e.want = 0; e.atlas = HIM; F.need(BARE); F.need(END);
    // beaten: he kneels where he knelt down, his crown on his head
    if (F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]) { e.remains = e.p2 = e.harmless = e.noBar = true; show(e, F, 'death'); e.state = 'death'; e.at = 99999; e.box = [e.x, -999, 1, 1]; e.crownAt = { st: 'had' }; }
  },

  think(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; return; }
    if (!F.an(e)) return;
    const p = F.p, [WL, WR] = walls(F);
    if (e.p2 && FAST[e.state]) e.at += 0.3;
    e.k++; if (e.cd > 0) e.cd--; if (e.want > 0) e.want--; e.quiet++;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    puppet(e, F); crown(e, F); drift(e);
    if (first && TELL[e.state]) for (const [a, kind, tip, b] of TELL[e.state]) if (fr === K(e, F, a)) F.telegraph(e, kind, until(F.an(e), K(e, F, b)) - until(F.an(e), fr), { hold: false, tip: ptOf(e, F, tip) });
    switch (e.state) {
      case 'sleep': F.face(e); go(e, F, 'wake', undefined, 'howl'); e.harmless = true; F.sfx('links'); break;
      case 'wake': if (at('cry')) { F.shake(5); F.sfx('bloodMoon'); } if (fin) { e.harmless = false; go(e, F, 'idle', 30); } break;
      case 'idle': {   // hackles up: he holds till the volley has flown, and gives a man who parried it time to recover
        if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { F.face(e); go(e, F, 'guard', undefined, 'hackles'); break; }
        if (after(e, F)) break;
        if (F.dx(e) * e.face < -10) { go(e, F, 'turn'); break; }
        if (volley(e, F)) { e.held = true; break; }
        if (e.held) { e.held = false; e.cd = Math.max(e.cd, 16); }
        if (e.cd <= 0) choose(e, F); break;
      }
      case 'turn': if ((fr >= K(e, F, 'half') || fin) && !e.fired) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (fin) go(e, F, 'idle'); break;
      // the house's guard (responses.js): the hackles up till it lets fly; a heavy blow goes through them
      case 'guard': { const q = e.counterArt; if (q && q.cancelled) { go(e, F, 'hurt'); F.sfx('groan'); F.shake(4); break; } if (q && q.age < q.lead && e.at >= 28) e.at -= 18; if (fin) go(e, F, 'idle', e.p2 ? 6 : 12); break; }
      case 'walk': {   // he prowls in (or, the beast, gallops) until he is in reach
        if (after(e, F)) break;
        if (F.dx(e) * e.face < -10) { go(e, F, 'turn'); break; } const nx = e.x + e.face * (e.p2 ? RUN : STEP);
        if (nx > WL && nx < WR) e.x = nx;
        if (first && fr % 4 === 0) F.sfx('step');
        if (Math.abs(F.dx(e)) < 100 || e.k > 150 || nx <= WL || nx >= WR) go(e, F, 'idle', 0);
        break;
      }
      // ---- the claws
      case 'rend': rake(e, F, fr, 'hi', 1, 'hi', DMG.rend); rake(e, F, fr, 'lo', 1, 'lo', DMG.rend); if (at('lo')) dust(F, e.x + e.face * 60, e.floor, 3, WOOD); if (fin) go(e, F, 'idle', e.p2 ? 10 : 22); break;
      case 'crush': {
        rake(e, F, fr, 'over', 1, 'over', DMG.crush); rake(e, F, fr, 'down', 1, 'down', DMG.crush);
        if (at('down')) { const x = e.x + e.face * 80; F.sfx('thud'); F.shake(7); dust(F, x, e.floor, 8, WOOD); dust(F, x - e.face * 18, e.floor, 0); e.gouges.push({ x, f: e.face }); if (e.gouges.length > 5) e.gouges.shift(); }
        if (at('out')) { F.sfx('step'); F.debris(e.x + e.face * 70, e.floor - 4, 5, WOOD); }   // the claws wrenched out of the planks
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 26); break;
      }
      case 'maul': {
        const a = K(e, F, 'lunge'); if (fr >= a && fr <= K(e, F, 'bite')) { along(e, F, fr === a ? 7 : 5); bite(e, F, 18, 16, DMG.maul); }
        if (at('bite')) { F.sfx('squelch'); F.shake(3); }
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      }
      case 'uppercut': rake(e, F, fr, 'up', 1, 'up', DMG.uppercut); if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      case 'rush': {
        const a = K(e, F, 'go'), b = K(e, F, 'land'); if (fr >= a && fr <= b) { along(e, F, 7.5); if (e.hitOn !== 1) { e.hitOn = 1; F.sfx('swingHeavy'); } const c = pt(e, F, 'claw'); if (c) { const x = (c[0] - e.x) * e.face; F.strike(e, [x - 34, -32, 46, 32], atk(F, e, DMG.rush)); } }
        if (at('spent')) { F.sfx('step'); dust(F, e.x + e.face * 50, e.floor, 4); }
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      }
      case 'spring': {   // back out of it, and most times straight on again
        const off = K(e, F, 'off'), sk = K(e, F, 'skid'); if (fr >= off) along(e, F, fr < sk ? -6 : fr === sk ? -3 : -1);
        if (at('off')) { F.sfx('jump'); dust(F, e.x, e.floor, 3); } if (at('skid')) { F.sfx('thud'); F.shake(3); } if (fr === sk && e.k % 4 === 0) dust(F, e.x + e.face * 40, e.floor, 1);
        if (fin) { if (Math.random() < 0.6 && Math.abs(F.dx(e)) > 80 && F.dx(e) * e.face > 0) { e.last.unshift('rush'); e.last.length = Math.min(2, e.last.length); go(e, F, 'rush'); } else go(e, F, 'idle', 8); } break;
      }
      case 'frenzy': {
        const s = K(e, F, 'spent'), c1 = K(e, F, 'c1'); if (fr >= c1 && fr < s) along(e, F, 1.3);   // slower than a running man: give ground and he falls short
        for (const c of ['c1', 'c2', 'c3', 'c4']) rake(e, F, fr, c, 1, c, DMG.claws);   // high: the hook and the backhand, over a slide; low: the two scythes, under a jump
        if (fr === K(e, F, 'snap')) { bite(e, F, 16, 14, DMG.snap); if (first) F.sfx('squelch'); }
        if (fin) go(e, F, 'idle', 14); break;
      }
      // ---- his crown, on the floor
      case 'toCrown': {
        const c = e.crownAt, l = c.x < WL + 60 ? 1 : c.x > WR - 60 ? -1 : 0, s = l ? -l : Math.sign(c.x - e.x) || e.face, tx = F.clamp(c.x - s * 52, WL - 20, WR + 20), dx = tx - e.x;
        if (Math.abs(dx) > 4) { e.face = Math.sign(dx); e.x += Math.sign(dx) * Math.min(Math.abs(dx), 4.6); e.at += 0.31; if (e.k % 9 === 0) F.sfx('step'); if (e.k > 200) go(e, F, 'idle', 10); break; }
        if (c.st === 'spin') { e.at -= 1; break; }
        e.face = Math.sign(c.x - e.x) || s; if (++e.baits >= BAITS) go(e, F, 'squeeze'); else go(e, F, 'stoop'); F.sfx('groan'); break;
      }
      case 'stoop': if (at('have')) F.sfx('coin'); if (fin) go(e, F, 'idle', 8); break;
      case 'squeeze': {
        const c = e.crownAt; if (at('have')) F.sfx('coin'); if (at('lift')) c.st = 'had'; if (at('snarl')) F.sfx('groan');
        if (at('toss')) { const h = pt(e, F, 'hand') || [e.x, e.y - 110]; c.x = h[0]; c.y = h[1]; kick(F, c, -e.face * 4.4, -3.4); F.sfx('swingHeavy'); }
        if (at('roar')) { F.sfx('rise'); F.shake(6); } if (fin) go(e, F, 'idle', 8); break;
      }
      // ---- the walls
      case 'toWall': {
        const dx = e.wallX - e.x; if (Math.abs(dx) > 5) { e.face = Math.sign(dx); e.x += Math.sign(dx) * Math.min(Math.abs(dx), 5); e.at += 0.43; if (e.k % 9 === 0) F.sfx('step'); if (e.k > 200) { go(e, F, 'idle', 10); } break; }
        e.x = e.wallX; e.face = e.x < F.G.rw / 2 ? 1 : -1; go(e, F, 'mount'); F.sfx('jump'); dust(F, e.x - e.face * 30, e.floor, 4); break;
      }
      case 'mount': {
        const t = Math.min(1, e.k / 13); e.y = e.floor - 22 - Math.round(34 * t * (2 - t));   // (up onto the stone in one bound)
        if (fin) { if (e.ric) { cling(e, F); } else go(e, F, 'climb'); } break;
      }
      // hand over hand: he is hauled up nine px at each pull, twice round
      case 'climb': if (first && fr % 3) { e.y -= 9; if (fr % 3 === 1) F.sfx('thud'); } if (e.k >= 24) { go(e, F, 'perch'); e.target = F.clamp(p.x, WL + 30, WR - 30); e.rune = F.rune(e.target, e.floor, 40, { w: 92 }); } break;
      case 'perch': if (fin) { go(e, F, 'leap'); e.lx0 = e.x; e.ly0 = e.y; F.sfx('jump'); F.sfx('swingHeavy'); dust(F, e.x - e.face * 50, e.y - 20, 4); } break;
      case 'leap': {   // off the stone, fast, slowing into the plunge on the rune
        const t = Math.min(1, e.k / 26), tx = e.target - e.face * 30;
        e.x = e.lx0 + (tx - e.lx0) * t * (1 + 0.5 * (1 - t)); e.y = e.ly0 + (e.floor - e.ly0) * t * t - Math.sin(t * Math.PI) * 24; e.face = Math.sign(tx - e.lx0) || e.face;
        if (t > 0.55) { const c = pt(e, F, 'claw'); if (c) strikeW(e, F, around(c, 22, 18), atk(F, e, DMG.leap)); }
        if (t >= 1) { e.y = e.floor; e.x = F.clamp(e.x, WL - 8, WR + 8); go(e, F, 'impact'); F.sfx('thud'); F.shake(8); dust(F, e.x - 20, e.floor, 6); dust(F, e.x + e.face * 60, e.floor, 6); e.gouges.push({ x: e.x + e.face * 66, f: e.face }); if (e.gouges.length > 5) e.gouges.shift(); }
        break;
      }
      // the landing strikes the rune's span, from behind his hip to his claws (a man whose feet are off the rune is clear)
      case 'impact': if (fr === 0) { const c = pt(e, F, 'claw') || [e.x + e.face * 56, e.floor], xa = e.x - e.face * 16, xb = c[0] - e.face * 6; strikeW(e, F, [Math.min(xa, xb), e.floor - 44, Math.abs(xb - xa), 44], atk(F, e, DMG.impact)); } if (fin) go(e, F, 'idle', e.p2 ? 12 : 22); break;
      // ---- the ricochet (the beast's): cling, bound across at the height he clings at, cling, bound back, then pounce
      case 'cling': {
        if (e.k === 1) { const y = e.floor - (e.bound === 'hi' ? 62 : 24), x1 = e.x < F.G.rw / 2 ? WR : WL; F.rune(e.x + e.face * 20, y, BOB, { to: [x1 - e.face * 20, y] }); }
        if (e.k > (e.left === e.ric ? 22 : 20)) { if (e.left > 0) { go(e, F, 'bound', undefined, 'leap'); e.lx0 = e.x; e.lx1 = e.x < F.G.rw / 2 ? WR : WL; F.sfx('jump'); F.sfx('swingHeavy'); } else { go(e, F, 'perch'); e.target = F.clamp(p.x, WL + 30, WR - 30); F.rune(e.target, e.floor, 30, { w: 92 }); } }
        break;
      }
      case 'bound': {
        const dir = Math.sign(e.lx1 - e.lx0), hi = e.bound === 'hi', y = hi ? e.floor - 16 : e.floor + 24; e.face = dir; e.y += (y - e.y) * 0.5; e.x += dir * 14;
        strikeW(e, F, [e.x + dir * 24 - 52, e.floor - (hi ? 84 : 44), 104, hi ? 44 : 44], atk(F, e, DMG.bound));
        if (e.k % 6 === 0) F.sfx('swing');
        if ((dir > 0 && e.x >= e.lx1) || (dir < 0 && e.x <= e.lx1)) { e.x = e.lx1; e.face = -dir; e.left--; F.sfx('thud'); F.shake(4); dust(F, e.x - e.face * INSET, e.floor - 40, 4); cling(e, F); }
        break;
      }
      // ---- torn off the wall: he falls and lies on his face
      case 'fall': e.vy = (e.vy || 0) + 0.45; e.y = Math.min(e.floor, e.y + e.vy); e.x += e.face * 2.2; if (e.y >= e.floor) { e.y = e.floor; e.vy = 0; go(e, F, 'downed', undefined, 'flat'); F.sfx('thud'); F.sfx('groan'); F.shake(9); F.freeze(4); dust(F, e.x - 20, e.floor, 8); dust(F, e.x + 30, e.floor, 8); judged(e, F); } break;
      case 'downed': if (/^flat/.test(e.anim)) { if (first && fr === 3) { F.sfx('step'); dust(F, e.x - 40, e.floor, 3); dust(F, e.x + e.face * 60, e.floor, 3); } if (fin) show(e, F, nm(e, 'downed')); } if (e.k > 100) go(e, F, 'getup'); break;
      case 'getup': if (fin) go(e, F, e.tc && e.tc.st === 'ride' ? 'throw' : 'idle', 10); break;
      // ---- the howl and the pack
      case 'howl': {
        if (at('cry')) { F.sfx('bloodMoon'); F.shake(4); }
        if (e.cut) { e.cut = false; go(e, F, 'yelp'); F.sfx('yip'); F.shake(3); F.debris(e.den, e.floor - 70, 10, SEAL[e.calls]); e.turnNext = true; break; }
        if (fin) { const w = callWolf(e, F, e.den); if (w) { e.pack.push(w); F.sfx('packAnswer'); } e.calls++; go(e, F, 'idle', 30); }
        break;
      }
      case 'yelp': if (fin) { const bx = F.clamp(e.x - e.face * 110, WL - 30, WR + 30), w = callWolf(e, F, bx); e.calls++; e.turnNext = false; if (w) turncoat(e, F, w, 'spring'); go(e, F, 'brace', undefined, 'idle'); } break;
      case 'brace': if (!e.tc) go(e, F, 'idle', 10); else if (e.k > 40) { e.tc = null; go(e, F, 'idle', 10); } break;
      case 'jumped': if (fin) go(e, F, 'wrestle'); break;
      case 'wrestle': if (!e.tc) { go(e, F, 'idle', 6); break; } if (at('back')) F.sfx('groan'); rake(e, F, fr, 'lash', 1, 'lash', DMG.lash); if (first && fr === 0) e.hitOn = -1; if (e.k > 62) go(e, F, 'throw'); break;   // twice round: his free claw wrenched back, then lashed out before him
      case 'throw': if (at('fling')) fling(e, F); if (fin) go(e, F, 'idle', 16); break;
      case 'hurt': if (fin) go(e, F, 'idle', 8); break;
      // ---- half his life: the crown taken off and dashed down
      case 'crownless':
        if (at('grip')) { F.sfx('groan'); F.shake(3); } if (at('off')) { F.sfx('coin'); F.shake(4); e.cape = { x: e.x, f: e.face, t: 0 }; }
        if (at('dash')) { e.crownAt = { x: F.clamp(e.x + e.face * 92, 40, F.G.rw - 40), y: e.floor - 8, cd: 40 }; kick(F, e.crownAt, e.face * 2.6, -3.4); F.sfx('thud'); F.shake(8); dust(F, e.x + e.face * 84, e.floor, 6, WOOD); }
        if (at('roar')) { F.sfx('alpha'); F.shake(8); F.freeze(4); }
        if (fin) { e.p2 = true; e.harmless = false; go(e, F, 'idle', 6); }
        break;
    }
    e.open = isOpen(e, F, F.frame(e)); e.camX = WALLED[e.state] || KEEPS[e.state] ? e.x : null;   // on the stone the view holds him with Straker (a phone's narrow view)
    body(e, F); shove(e, F);
  },

  // the hero's blows: on the stone they tear him down; while he howls they break the note; while he is busy with a
  // wolf or lies on his face they bite double
  incoming(e, raw) { if (e.remains) return 0; return BUSY[e.state] || e.state === 'getup' && e.k < 6 ? raw * 2 : e.open ? raw : Math.max(1, Math.round(raw * HIDE)); },
  hit(e, dmg, a, F) {
    if (GUARD[e.state] || e.remains) return false;
    if (STONE[e.state]) { go(e, F, 'fall'); e.vy = 0; e.x += e.face * 30; F.sfx('deny'); F.sfx('groan'); F.shake(5); F.debris(e.x - e.face * INSET, e.y - 40, 6, WOOD); }
    if (e.state === 'howl' && e.open) e.cut = true;
    if (a.cls === 'heavy' && (e.state === 'idle' || e.state === 'walk') && e.t >= (e.poise || 0)) { e.poise = e.t + 150; go(e, F, 'hurt'); F.sfx('groan'); }
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;                 // he always takes the crown off before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    if (!e.open && e.hp - dmg > 0) {   // the blade glances off the pelt: a third bites, a tuft flies, a dull number, no wound (the house rings it off)
      const b = e.box || [e.x - 26, e.y - 120, 52, 120], s = Math.sign(F.p.x - e.x) || -e.face;
      e.hp -= dmg; e.flash = 2; F.number(e.x, b[1] - 8, dmg, PELT[3]); locks(e, F, 1, e.x + s * 16, F.clamp(F.p.y - 30, b[1] + 8, b[1] + b[3] - 8), s); F.debris(e.x + s * 16, F.clamp(F.p.y - 30, b[1] + 8, b[1] + b[3] - 8), 3, PELT); F.freeze(2);
      return false;
    }
    return true;
  },

  die(e, F) {
    e.camX = null; const [WL, WR] = walls(F);
    if (e.tc && e.tc.w && !e.tc.w.dead) { e.tc.w.stun = 0; e.tc = null; }
    e.y = Math.min(e.y, e.floor); e.vy = 0; e.harmless = true; e.want = 0; e.k = 0;
    if (!e.crownAt) e.crownAt = { x: F.clamp(e.x + e.face * 150, WL, WR), y: e.floor, st: 'down' };
    show(e, F, 'death'); e.lf = -1; F.sfx('chuff2'); F.shake(7);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  dieThink(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; return; }
    crown(e, F); drift(e); e.box = [e.x, -999, 1, 1]; const c = e.crownAt, f = e.face;
    if (e.y < e.floor) { e.y = Math.min(e.floor, e.y + 6); e.at = 0; return; }
    e.x += Math.sign(F.clamp(e.x, 96, F.G.rw - 96) - e.x) * 0.5;   // (never so near the wall that there is no floor for the crown to come by)
    const fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n), an = F.an(e); e.lf = fr; if (!an) return;
    if (at('knees')) { F.sfx('thud'); F.shake(5); dust(F, e.x + f * 10, e.floor, 5); dust(F, e.x - f * 26, e.floor, 0); } if (at('crawl')) F.sfx('step');
    if (at('down')) { F.sfx('thud'); F.shake(7); dust(F, e.x - f * 40, e.floor, 4); dust(F, e.x + f * 50, e.floor, 6); }
    if (at('last')) F.sfx('varganFall');
    for (let i = 0; i < 6; i++) if (at('shed' + i)) { if (i % 2 === 0) F.sfx('step'); for (const x of i % 2 ? [-46] : [40]) locks(e, F, 1, e.x + f * x, e.floor - 44 + i * 5, i % 2 ? 1 : -1); }
    // and by itself, out of wherever it was, the crown comes to him: rolling on its rim, slowing, to his hand
    const to = e.x + f * 52, hand = K(e, F, 'reach');
    if (at('look') && c.st !== 'had') { c.st = 'roll'; c.y = e.floor; c.d = 0; c.v = 0; F.sfx('crownRoll'); }
    if (c.st === 'roll') { const d = to - c.x, m = Math.abs(d); c.v = Math.min(3.4, c.v + 0.08, 0.7 + m * 0.05); const s = Math.sign(d) * Math.min(m, c.v); c.x += s; c.d += s; if (m > 20 && Math.floor(c.d / 26) !== Math.floor((c.d - s) / 26)) F.sfx('key2'); if (m < 0.6) { c.st = 'rock'; c.t = 0; F.sfx('coin'); } }
    if (fr === hand && c.st !== 'down' && c.st !== 'had') e.at = Math.min(e.at, until(an, hand) + 4);   // he waits for it
    if (at('take')) { c.st = 'had'; F.sfx('coin'); } if (at('on')) F.sfx('orbChime'); if (at('rest')) F.sfx('step');
    if (F.done(e) && !e.tufts.some((q) => !q.on)) { e.tufts.length = 0; e.remains = e.noBar = e.harmless = true; }
  },

  draw(ctx, e, sx, sy, F) {
    const c = e.crownAt, wx = sx - e.x, wy = sy - e.y;
    for (const g of e.gouges || []) still(ctx, e, F, 'gouge', g.x + wx, e.floor + wy, g.f < 0);
    const cape = () => { let i = CAPE.length - 1; while (i && e.cape.t < CAPE[i]) i--; still(ctx, e, F, 'cape_' + i, Math.round(e.cape.x) + wx, e.floor + wy, e.cape.f < 0); }; if (e.cape && e.cape.t >= 44) cape();   // (down past his near side, and then it lies behind his heels)
    const him = () => { const an = F.an(e), i = F.frame(e); if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy); };
    if (c && c.st && c.st !== 'had') {
      const n = c.st === 'spin' ? 'crown_spin_' + (Math.floor(c.t / 3) % 8) : c.st === 'roll' ? 'crown_roll_' + (((Math.floor(c.d / 1.7) % 6) + 6) % 6) : c.st === 'rock' && Math.floor(c.t / 5) % 2 === 0 && c.t < 16 ? 'crown_rock' : 'crown_down';
      still(ctx, e, F, n, c.x + wx, c.y + wy - (c.st === 'spin' ? LOW[Math.floor(c.t / 3) % 8] : 0), c.st === 'spin' && c.vx < 0);
      if (c.st === 'down' && !e.dying && (e.baits || 0) < BAITS) glint(ctx, Math.round(c.x + wx + 5), Math.round(c.y + wy - 13), c.t % 84);   // it shines there, as if it were waiting for somebody
    }
    const low = e.state === 'bound' && e.y > e.floor; if (low) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, Math.round(e.floor + wy) + 1); ctx.clip(); }   // (skimming the boards, his chain drags along them and not through them)
    him(); if (low) ctx.restore(); if (e.cape && e.cape.t < 44) cape();
    for (const q of e.tufts || []) still(ctx, e, F, 'tuft_' + (q.on ? 6 + (q.k & 1) : (q.k + (q.t >> 3)) % 6), q.x + wx, q.y + wy);
    // the moon he howls to, over the rune where the wolf will come, in the colour of the wolf that answers
    if (e.state === 'howl' && !e.dying && e.den != null) { const k = Math.min(1, e.k / 30); if (e.k % 4 < 3 || k < 1) still(ctx, e, F, 'seal_' + Math.min(2, e.calls), e.den + wx, e.floor + wy - 58 - Math.round(k * 16)); }
  },
};
function glint(ctx, x, y, t) { if (t > 14) return; const n = t < 4 || t > 10 ? 1 : t < 6 || t > 8 ? 2 : 4; ctx.fillStyle = GOLD[2]; ctx.fillRect(x - n, y, n * 2 + 1, 1); ctx.fillRect(x, y - n, 1, n * 2 + 1); ctx.fillStyle = '#fff7d6'; ctx.fillRect(x - (n >> 1), y - (n >> 1), (n >> 1) * 2 + 1, (n >> 1) * 2 + 1); }
function cling(e, F) {
  e.left = e.left === undefined || e.state === 'mount' ? e.ric : e.left; e.bound = Math.random() < 0.5 ? 'hi' : 'lo';
  e.y = e.bound === 'hi' ? e.floor - 94 : e.floor - 60; go(e, F, 'cling');
}
