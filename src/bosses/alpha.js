// Vargan the Crownless (art: tools/art/bosses/alpha.mjs, atlas boss_alpha). The optional lord of the Menagerie's treasure
// den (the Chimera keeps its own arena, save flag and reward): the old wolf-lord of the Moonfang, kept as the
// Menagerie's beast with its collar on his neck and the remnant of his crown hung from it. He wakes when Straker walks
// into the den, and howls. Coordinates are the den's own (the floor is where he stood).
//   rend     he coils low, the near claw drawn back long along his flank and held (the tell), raked across at a man's
//            chest (31 to 77 px up, too high to jump: slide under it, or stand off). Then he crouches with the far claw
//            held low behind him (the second tell, a third of a second) and sweeps it along the boards before him (3 to 32
//            px up) where a slide under the first rake comes up: jump it, or slide on through him. Stand off and both miss
//   crush    he sinks, locks his fists and cocks them back behind his shoulder (held: the tell) and brings them over and down on
//            the boards before him. His claws bite into the planks and he heaves them out: the long punish
//   maul     the head down, the jaws gaping (the tell), a lunge that throws his weight sixty pixels behind the bite. Jump it
//   uppercut the claw down by the boards (the tell), ripped up through the air before him: his answer to a man above him
//   a man who stands inside his reach (under his chest) gets the rend or the crush, never a blow that reaches past him
//   rush     down on all fours, claws drawn back (the tell), a long low lunge across the boards, the near claw scything
//            at a man's shins: jump it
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
//            one blow from the front, until the moon-bite has run along the boards at Straker or the pack's ghosts have
//            come at him from both sides: parry them; a breath later he comes on again
// At half his life he tears the Menagerie's mock diadem off his brow, the crown's remnant on its chain with it, and dashes
// them down on the boards (they lie there for the rest of the fight): the Crownless, the beast. He no longer prowls but gallops, every tell is quicker, and:
//   frenzy   the jaws wide and the hackles up (the tell), then four claws one after another as he comes on, always in
//            this order: a hook and a backhand at a man's chest (25 to 88 and 41 to 134 px up: slide through him under
//            them), then two scythes along the boards at his shins (-10 to 21 px up: jump them), and a snap of the jaws.
//            Backing away does not outrun the first hook (it reaches 122 px); after it he comes on slower than a running man
//   ricochet he springs onto a wall and bounds from wall to wall across the den: where he clings is where he flies (a
//            line across the den shows it): high, at a standing man's head (crouch or slide), or low, at his knees (jump).
//            Two bounds, then he pounces on the rune. Catch him on the stone between bounds and he comes down on his face
// Dying: he staggers to his knees and over onto his face, and the curse goes out of him: the pelt sloughs away in tufts,
// and what lies in the den is an old man in a torn crimson mantle, his hand out toward his broken crown.
// THE PELT (his numbers): a blow that finds him closed bites a third (see HIDE below). His life is 380 (1.8 times what it
// was) because of it; his attack is 12. Measured at the den's depth with bots in ?practice=alpha on the hero who strikes
// standing still: one who has learned him wins in three quarters of a minute to a minute and a half (most near a minute),
// one who swings at everything is dead inside twenty seconds, one who misreads a tell in three mostly dies inside a minute.
// HIS MASS: a man who walks into his trunk is held off it; only a slide passes (a man under his chest gets the rend or
// the crush).
const PACK = ['gorehide', 'rimehowl', 'duskrend'];
const SEAL = [['#62183e', '#b13f41', '#e4bb68'], ['#3474a0', '#b4e4ee', '#f4ffff'], ['#4a3a9a', '#b4b4f8', '#ecf0ff']];
const PELT = ['#23264f', '#4b5486', '#7282a8', '#a3b9cb'], GOLD = ['#995f3f', '#e4bb68', '#ffe49a'];
const INSET = 52;                                                  // on a wall his origin stands this far out from the stone
const GUARD = { wake: 1, crownless: 1 };                           // what no blow touches
const STONE = { mount: 1, climb: 1, perch: 1, cling: 1 };          // on the wall: a blow tears him down
const BUSY = { jumped: 1, wrestle: 1, fall: 1, downed: 1 };        // every blow bites double
const FAST = { rend: 1, crush: 1, maul: 1, uppercut: 1, rush: 1, howl: 1, impact: 1, perch: 1 };
// THE PELT: the Moonfang's guard hair turns a blade. A blow that finds him closed (prowling, galloping, coiled in a
// tell) glances: it bites a third, shaves a tuft off him and draws no blood, with a dull number and the house's ring.
// He is OPEN once a blow of his is spent (from the frame named here on), while he lands from the leap, on the stone,
// howling, staggered, wrestling a wolf, or on his face (those bite double)
const HIDE = 0.34;
const OPEN = { fall: 1, downed: 1, jumped: 1, wrestle: 1, getup: 1, throw: 1, yelp: 1, brace: 1, hurt: 1, impact: 1, mount: 1, climb: 1, perch: 1, cling: 1 };
const SPENT = { rend: 6, crush: 4, maul: 5, uppercut: 4, rush: 5, frenzy: 10 };
const isOpen = (e, fr) => !!(OPEN[e.state] || (SPENT[e.state] !== undefined && fr >= SPENT[e.state]) || (e.state === 'howl' && fr >= 1 && fr <= 4));
const nm = (e, a) => (e.p2 && a === 'idle' ? 'idle2' : a);
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd, anim) { e.state = state; F.anim(e, nm(e, anim || state), true); e.k = 0; e.lf = -1; e.hitOn = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const around = (q, rx, ry = rx) => [q[0] - rx, q[1] - ry, rx * 2, ry * 2];
const span = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n, c = PELT) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, c); };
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
const AIRY = { sleep: 1, wake: 1, mount: 1, climb: 1, perch: 1, cling: 1, leap: 1, bound: 1, fall: 1, toWall: 1 };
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
    const down = e.state === 'downed' || e.state === 'fall', k = Math.min(1, tc.t / 14), tx = down ? nape[0] + e.face * 4 : nape[0] - e.face * 18, ty = down ? e.floor : nape[1] + 36;
    w.x = tc.x0 + (tx - tc.x0) * k; w.y = tc.y0 + (ty - tc.y0) * k - Math.sin(k * Math.PI) * 30; w.face = e.face;
    if (tc.t === 7) F.anim(w, 'air', true);
    if (k >= 1) { tc.st = 'ride'; tc.t = 0; F.anim(w, 'bite', true); F.sfx('squelch'); F.shake(4); if (!BUSY[e.state] && e.state !== 'downed') go(e, F, 'jumped'); }
    return;
  }
  if (tc.st === 'ride') {   // its teeth in his neck: every bite takes a fiftieth of his life
    if (e.state === 'downed' || e.state === 'getup') { w.x = nape[0] + e.face * 4; w.y = e.floor; w.face = -e.face; } else { w.x = nape[0] - e.face * 18; w.y = nape[1] + 36; w.face = e.face; }   // over him where he lies, or on his back
    if (tc.t % 30 === 15) { F.anim(w, 'bite', true); const d = Math.max(1, Math.round(e.hpMax * 0.02)); e.hp = Math.max(1, e.hp - d); e.flash = 6; F.number(nape[0], nape[1] - 10, d, '#ffb35a'); F.sfx('squelch'); F.blood(nape[0], nape[1], 6, -e.face, 1); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true; }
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

// ---------------------------------------------------------------- the moves
function choose(e, F) {
  const d = Math.abs(F.dx(e)), up = F.p.y < e.y - 60, r = Math.random(), [WL, WR] = walls(F);
  if (e.wantP2 && !e.p2) { e.wantP2 = false; F.face(e); go(e, F, 'crownless'); e.harmless = true; return; }
  // the howl wants room; a man who will not give him any gets it anyway three seconds on
  const due = e.calls < PACK.length && (e.hp / e.hpMax <= [0.8, 0.52, 0.26][e.calls] || e.quiet > (e.calls ? 840 : 600));
  if (!due) e.dueAt = null; else if (e.dueAt == null) e.dueAt = e.t;
  if (due && (d > 60 || e.t - e.dueAt > 180)) { F.face(e); summon(e, F); return; }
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
// a claw blow on the frames that are live: on a frame with a smear, the whole part of the smear and the claw; on a
// frame after it, the claw where it is (`over`: the box stops that far above the boards, so a slide passes under;
// `cap`: it reaches no higher than that above them, so a jump clears it)
function rake(e, F, fr, live, ptn, k, over = 0, cap = 0, ahead = null, tip = false) {
  if (!live.includes(fr)) return;
  const q = pt(e, F, ptn); if (!q) return; const a = pt(e, F, 'sa'), b = pt(e, F, 'sb');
  if (e.hitOn !== fr) { e.hitOn = fr; F.sfx('swingHeavy'); }
  let r;
  if (a && b) { const x0 = Math.min(a[0], b[0], q[0] - 10), x1 = Math.max(a[0], b[0], q[0] + 10), y0 = Math.min(a[1], b[1], q[1] - 10), y1 = Math.max(a[1], b[1], q[1] + 10); r = [x0, y0, x1 - x0, y1 - y0]; }
  else r = around(q, 14, 14);
  if (over) r[3] = Math.max(6, Math.min(r[1] + r[3], e.floor - over) - r[1]);
  if (cap && r[1] < e.floor - cap) { r[3] = Math.max(6, r[1] + r[3] - (e.floor - cap)); r[1] = e.floor - cap; }
  // only before him: the arc's union box over-reaches behind his own back
  // tip: the box ends at the claw's tip (the hook does not reach past what is drawn)
  if (tip) { if (e.face > 0) r[2] = Math.max(6, Math.min(r[0] + r[2], q[0]) - r[0]); else if (r[0] < q[0]) { r[2] = Math.max(6, r[0] + r[2] - q[0]); r[0] = q[0]; } }
  if (ahead != null) { const x = e.x + e.face * ahead; if (e.face > 0 && r[0] < x) { r[2] = Math.max(6, r[0] + r[2] - x); r[0] = x; } else if (e.face < 0 && r[0] + r[2] > x) r[2] = Math.max(6, x - r[0]); }
  strikeW(e, F, r, atk(F, e, k));
}

export default {
  area: 'alpha', id: 'alpha', name: 'Vargan the Crownless',
  field: { room: 'menagerie_5k', x0: 1, x1: 35, x: 12, y: 23 },
  hp: 380, atk: 12, def: 3, xp: 390, gold: [85, 150], w: 26, h: 120, tall: 150,
  touch: 0, armour: true, fly: true, weak: ['silver', 'holy'],
  bits: ['#23264f', '#4b5486', '#a3b9cb', '#7a234d', '#e4bb68'],

  init(e, F) {
    e.floor = e.y; e.face = 1; e.state = 'sleep'; e.anim = 'idle'; e.k = 0; e.calls = 0; e.pack = []; e.last = []; e.quiet = 0; e.cd = 0; e.p2 = false;
    e.crowned = true; e.lastPt = {};
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, [WL, WR] = walls(F);
    if (e.p2 && FAST[e.state]) e.at += 0.3;
    e.k++; if (e.cd > 0) e.cd--; e.quiet++;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    puppet(e, F);
    switch (e.state) {
      case 'sleep': F.face(e); go(e, F, 'wake', undefined, 'howl'); e.harmless = true; F.sfx('rise'); break;
      case 'wake': if (first && fr === 2) { F.shake(5); F.sfx('groan'); } if (fin) { e.harmless = false; go(e, F, 'idle', 30); } break;
      case 'idle': {   // hackles up: he holds till the volley has flown, and gives a man who parried it time to recover
        F.face(e); if (volley(e, F)) { e.held = true; break; }
        if (e.held) { e.held = false; e.cd = Math.max(e.cd, 16); }
        if (e.cd <= 0) choose(e, F); break;
      }
      case 'walk': {   // he prowls in (or, the beast, gallops) until he is in reach
        F.face(e); const sp = e.p2 ? 3.3 : 1, nx = e.x + e.face * sp;
        if (nx > WL && nx < WR) e.x = nx;
        if (first && fr % 4 === 0) F.sfx('step');
        if (Math.abs(F.dx(e)) < 100 || e.k > 150 || nx <= WL || nx >= WR) go(e, F, 'idle', 0);
        break;
      }
      // ---- the claws
      case 'rend': rake(e, F, fr, [3], 'claw', 0.9); rake(e, F, fr, [5], 'clawF', 0.9, 0, 40); if (first && fr === 3) dust(F, e.x + e.face * 40, e.floor, 0); if (fin) go(e, F, 'idle', e.p2 ? 10 : 22); break;
      case 'crush': {
        rake(e, F, fr, [3], 'claw', 1.35, 0, 0, 2);
        if (first && fr === 4) { const a = pt(e, F, 'claw') || [e.x + e.face * 60, e.floor]; F.sfx('thud'); F.shake(7); dust(F, a[0], e.floor, 8, ['#2b1814', '#45271a', '#653c22']); dust(F, a[0] - e.face * 16, e.floor, 0); }
        if (first && fr === 7) { F.sfx('step'); F.debris(e.x + e.face * 56, e.floor - 4, 5, ['#2b1814', '#45271a', '#653c22']); }   // the claws wrenched out of the planks
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 26); break;
      }
      case 'maul': {
        if (fr === 3 || fr === 4) { e.x = F.clamp(e.x + e.face * 7, WL - 8, WR + 8); const j = pt(e, F, 'jaw'); if (j) { if (e.hitOn !== 3) { e.hitOn = 3; F.sfx('swingHeavy'); } strikeW(e, F, around(j, 18, 16), atk(F, e, 1.15)); } }
        if (first && fr === 4) { F.sfx('squelch'); F.shake(3); }
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      }
      case 'uppercut': rake(e, F, fr, [3, 4], 'claw', 1); if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      case 'rush': {
        if (fr >= 2 && fr <= 4) { const nx = e.x + e.face * 7.5; if (nx > WL - 8 && nx < WR + 8) e.x = nx; rake(e, F, fr, [2, 3, 4], 'claw', 1); F.afterimage && F.afterimage(e, 'ghost', 8); }
        if (first && fr === 5) { F.sfx('step'); dust(F, e.x + e.face * 30, e.floor, 4); }
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      }
      case 'frenzy': {
        const an = F.an(e), adv = an.adv && an.adv[fr]; if (adv) { const nx = e.x + e.face * 0.6 * adv / (an.dur[fr] || 1); if (nx > WL - 8 && nx < WR + 8) e.x = nx; }   // slower than a running man: give ground and he falls short
        rake(e, F, fr, [2], 'claw', 0.7, 30, 0, null, true); rake(e, F, fr, [4], 'clawF', 0.7, 30, 0, null, true);    // high: the hook and the backhand, over a slide
        rake(e, F, fr, [6], 'claw', 0.7, 0, 40); rake(e, F, fr, [8], 'clawF', 0.7, 0, 40);   // low: the two scythes, under a jump
        if (fr === 9) { const j = pt(e, F, 'jaw'); if (j) { if (e.hitOn !== 9) { e.hitOn = 9; F.sfx('squelch'); } strikeW(e, F, around(j, 16, 14), atk(F, e, 0.9)); } }
        if (fin) go(e, F, 'idle', 14); break;
      }
      // ---- the walls
      case 'toWall': {
        const dx = e.wallX - e.x; if (Math.abs(dx) > 5) { e.face = Math.sign(dx); e.x += Math.sign(dx) * Math.min(Math.abs(dx), 5); e.at += 0.5; if (e.k % 9 === 0) F.sfx('step'); if (e.k > 200) { go(e, F, 'idle', 10); } break; }
        e.x = e.wallX; e.face = e.x < F.G.rw / 2 ? 1 : -1; go(e, F, 'mount'); F.sfx('jump'); dust(F, e.x - e.face * 30, e.floor, 4); break;
      }
      case 'mount': {
        const t = Math.min(1, e.k / 13); e.y = e.floor - Math.round(56 * t * (2 - t));
        if (fin) { if (e.ric) { cling(e, F); } else go(e, F, 'climb'); } break;
      }
      // a reach, then two pulls a side: he is hauled up nine px at the start of each pull
      case 'climb': if (first && fr % 3) { e.y -= 9; if (fr % 3 === 1) F.sfx('thud'); } if (e.k >= 24) { go(e, F, 'perch'); e.target = F.clamp(p.x, WL + 30, WR - 30); e.rune = F.rune(e.target, e.floor, 40, { w: 92 }); } break;
      case 'perch': if (fin) { go(e, F, 'leap'); e.lx0 = e.x; e.ly0 = e.y; F.sfx('jump'); F.sfx('swingHeavy'); dust(F, e.x - e.face * 50, e.y - 20, 4); } break;
      case 'leap': {   // off the stone, fast, slowing into the plunge on the rune
        const t = Math.min(1, e.k / 26), tx = e.target - e.face * 30;
        e.x = e.lx0 + (tx - e.lx0) * t * (1 + 0.5 * (1 - t)); e.y = e.ly0 + (e.floor - e.ly0) * t * t - Math.sin(t * Math.PI) * 24; e.face = Math.sign(tx - e.lx0) || e.face;
        if (t > 0.55) { const c = pt(e, F, 'claw'); if (c) strikeW(e, F, around(c, 22, 18), atk(F, e, 1.2)); }
        if (t >= 1) { e.y = e.floor; e.x = F.clamp(e.x, WL - 8, WR + 8); go(e, F, 'impact'); F.sfx('thud'); F.shake(8); dust(F, e.x - 20, e.floor, 6); dust(F, e.x + 30, e.floor, 6); }
        break;
      }
      // the landing strikes the rune's span, from behind his hip to his claws (a man whose feet are off the rune is clear)
      case 'impact': if (fr === 0) { const c = pt(e, F, 'claw') || [e.x + e.face * 56, e.floor], xa = e.x - e.face * 16, xb = c[0] - e.face * 6; strikeW(e, F, [Math.min(xa, xb), e.floor - 44, Math.abs(xb - xa), 44], atk(F, e, 1.3)); } if (fin) go(e, F, 'idle', e.p2 ? 12 : 22); break;
      // ---- the ricochet (the beast's): cling, bound across at the height he clings at, cling, bound back, then pounce
      case 'cling': {
        if (e.k === 1) { const y = e.bound === 'hi' ? e.floor - 58 : e.floor - 18, x1 = e.x < F.G.rw / 2 ? WR : WL; F.rune(e.x + e.face * 20, y, 26, { to: [x1 - e.face * 20, y] }); }
        if (e.k > (e.left === e.ric ? 22 : 20)) { if (e.left > 0) { go(e, F, 'bound', undefined, 'leap'); F.anim(e, 'leap', true); e.at = 4; e.lx0 = e.x; e.lx1 = e.x < F.G.rw / 2 ? WR : WL; F.sfx('jump'); F.sfx('swingHeavy'); } else { go(e, F, 'perch'); e.target = F.clamp(p.x, WL + 30, WR - 30); F.rune(e.target, e.floor, 30, { w: 92 }); } }
        break;
      }
      case 'bound': {
        const dir = Math.sign(e.lx1 - e.lx0), y = e.bound === 'hi' ? e.floor + 4 : e.floor + 44; e.face = dir; e.y += (y - e.y) * 0.5; e.x += dir * 14;
        strikeW(e, F, [e.x - 46, e.y - 82, 92, 40], atk(F, e, 0.9));
        if (e.k % 6 === 0) F.sfx('swing');
        if ((dir > 0 && e.x >= e.lx1) || (dir < 0 && e.x <= e.lx1)) { e.x = e.lx1; e.face = -dir; e.left--; F.sfx('thud'); F.shake(4); dust(F, e.x - e.face * INSET, e.floor - 40, 4); cling(e, F); }
        break;
      }
      // ---- torn off the wall: he falls and lies on his face
      case 'fall': e.vy = (e.vy || 0) + 0.45; e.y = Math.min(e.floor, e.y + e.vy); e.x += e.face * 1.2; if (e.y >= e.floor) { e.y = e.floor; e.vy = 0; go(e, F, 'downed'); F.sfx('thud'); F.sfx('groan'); F.shake(9); F.freeze(4); dust(F, e.x - 20, e.floor, 8); dust(F, e.x + 30, e.floor, 8); judged(e, F); } break;
      case 'downed': if (e.k > 100) go(e, F, 'getup'); break;
      case 'getup': if (fin) go(e, F, e.tc && e.tc.st === 'ride' ? 'throw' : 'idle', 10); break;
      // ---- the howl and the pack
      case 'howl': {
        if (first && fr === 2) { F.sfx('rise'); F.shake(4); }
        if (e.cut) { e.cut = false; go(e, F, 'yelp'); F.sfx('deny'); F.sfx('groan'); F.shake(3); F.debris(e.den, e.floor - 70, 10, SEAL[e.calls]); e.turnNext = true; break; }
        if (fin) { const w = callWolf(e, F, e.den); if (w) e.pack.push(w); e.calls++; go(e, F, 'idle', 30); }
        break;
      }
      case 'yelp': if (fin) { const bx = F.clamp(e.x - e.face * 110, WL - 30, WR + 30), w = callWolf(e, F, bx); e.calls++; e.turnNext = false; if (w) turncoat(e, F, w, 'spring'); go(e, F, 'brace', undefined, 'idle'); } break;
      case 'brace': if (!e.tc) go(e, F, 'idle', 10); else if (e.k > 40) { e.tc = null; go(e, F, 'idle', 10); } break;
      case 'jumped': if (fin) go(e, F, 'wrestle'); break;
      case 'wrestle': if (!e.tc) { go(e, F, 'idle', 6); break; } if (first && fr === 2) F.sfx('groan'); rake(e, F, fr, [3], 'clawF', 0.8); if (e.k > 54) go(e, F, 'throw'); break;   // twice round: his free claw wrenched back, then lashed out before him
      case 'throw': if (first && fr === 1) fling(e, F); if (fin) go(e, F, 'idle', 16); break;
      case 'hurt': if (fin) go(e, F, 'idle', 8); break;
      // ---- half his life: the crown torn off and dashed down
      case 'crownless':
        if (first && fr === 2) { F.sfx('coin'); F.shake(3); }
        if (first && fr === 3) { e.crowned = false; const h = pt(e, F, 'claw') || [e.x + e.face * 50, e.floor]; e.crownAt = { x: F.clamp(h[0] + e.face * 20, WL - 30, WR + 30), y: e.floor }; F.sfx('thud'); F.sfx('coin'); F.shake(6); F.debris(e.crownAt.x, e.floor - 6, 8, GOLD); }
        if (first && fr === 5) { F.sfx('rise'); F.shake(8); F.freeze(4); }
        if (fin) { e.p2 = true; e.harmless = false; go(e, F, 'idle', 6); }
        break;
    }
    // what the claw's points were on this frame (a blow runs from where the claw was to where it is)
    for (const n of ['claw', 'clawF']) { const q = pt(e, F, n); if (q) e.lastPt[n] = q; }
    e.open = isOpen(e, F.frame(e)); e.camX = WALLED[e.state] ? e.x : null;   // on the stone the view holds him with Straker (a phone's narrow view)
    body(e, F); shove(e, F);
  },

  // the hero's blows: on the stone they tear him down; while he howls they break the note; while he is busy with a
  // wolf or lies on his face they bite double
  incoming(e, raw) { return BUSY[e.state] || e.state === 'getup' && e.k < 6 ? raw * 2 : e.open ? raw : Math.max(1, Math.round(raw * HIDE)); },
  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    if (STONE[e.state]) { go(e, F, 'fall'); e.vy = 0; F.sfx('deny'); F.sfx('groan'); F.shake(5); F.debris(e.x - e.face * INSET, e.y - 40, 6, ['#2b1814', '#45271a', '#653c22']); }
    if (e.state === 'howl' && F.frame(e) >= 1 && F.frame(e) <= 4) e.cut = true;
    if (a.cls === 'heavy' && (e.state === 'idle' || e.state === 'walk') && e.t >= (e.poise || 0)) { e.poise = e.t + 150; go(e, F, 'hurt'); F.sfx('groan'); }
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;                 // he always tears the crown off before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    if (!e.open && e.hp - dmg > 0) {   // the blade glances off the pelt: a third bites, a tuft flies, a dull number, no wound (the house rings it off)
      const b = e.box || [e.x - 26, e.y - 120, 52, 120], s = Math.sign(F.p.x - e.x) || -e.face;
      e.hp -= dmg; e.flash = 2; F.number(e.x, b[1] - 8, dmg, PELT[2]); F.debris(e.x + s * 16, F.clamp(F.p.y - 30, b[1] + 8, b[1] + b[3] - 8), 4, PELT); F.freeze(2);
      return false;
    }
    return true;
  },

  die(e, F) {
    e.camX = null;
    if (e.tc && e.tc.w && !e.tc.w.dead) { e.tc.w.stun = 0; e.tc = null; }
    e.y = Math.min(e.y, e.floor); e.vy = 0; e.harmless = true;
    F.anim(e, 'death', true); e.lf = -1; F.sfx('groan'); F.shake(7);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  dieThink(e, F) {
    if (e.y < e.floor) { e.y = Math.min(e.floor, e.y + 6); e.at = 0; return; }
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) { F.sfx('thud'); F.shake(4); dust(F, e.x + e.face * 10, e.floor, 5); F.blood(e.x + e.face * 26, e.floor - 74, 8, e.face, 1); }
    if (first && fr === 3) { F.sfx('thud'); F.shake(7); dust(F, e.x + e.face * 30, e.floor, 8); F.debris(e.x + e.face * 40, e.floor - 30, 6, GOLD); F.blood(e.x + e.face * 44, e.floor - 16, 10, e.face, 1); }
    if (first && fr >= 5 && fr <= 8) { F.debris(e.x - e.face * 10 + (fr - 6) * 14, e.floor - 14, 8, PELT); F.sfx('squelch'); }
    if (F.done(e)) { dust(F, e.x, e.floor, 6, PELT); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0) => F.drawFrame(ctx, e, n, x, y, flip);
    if (e.crownAt) F.drawFrame(ctx, e, 'crown_down', sx + (e.crownAt.x - e.x), sy + (e.crownAt.y - e.y), false, null);
    F.drawAnim(ctx, e, sx, sy);
    // while he still wears it: the crown's remnant and its chain, laid over the same frame
    if (e.crowned && !e.dying) { const an = F.an(e), disp = F.displayFrame(e), key = disp ? disp.track.frames[disp.i] : an && an.frames[F.frame(e)]; if (key) still(key + 'c', sx, sy); }
    // the lunar seal over the rune where the wolf will come while he howls, in the colour of the wolf that answers
    if (e.state === 'howl' && !e.dying && e.den != null) { const k = Math.min(1, e.k / 30); if (e.k % 4 < 3 || k < 1) still('seal_' + e.calls, sx + (e.den - e.x), sy + (e.floor - e.y) - 58 - Math.round(k * 16), false); }
  },
};
function cling(e, F) {
  e.left = e.left === undefined || e.state === 'mount' ? e.ric : e.left; e.bound = Math.random() < 0.5 ? 'hi' : 'lo';
  e.y = e.bound === 'hi' ? e.floor - 46 : e.floor - 4; go(e, F, 'cling', undefined, 'perch');
}
