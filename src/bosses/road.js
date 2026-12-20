// The Sexton of the Vesper Road (art: tools/art/bosses/road.mjs, atlas boss_road). The road's gravedigger, dead and still
// digging. He waits under a fresh mound in the graveyard below the mausoleum, his spade stood in the earth beside it, and
// comes up out of it when Straker walks onto his ground. The first lord a new hero meets, and the one who teaches the
// rest: every blow is shown well before it lands, every one leaves him open after it, and a blow thrown into one of his
// wind-ups is answered at once. Wait for the blow, step out of it (or in under it), punish what it leaves. The road's
// own dead lie still under his ground until he calls them.
//   chop    the spade heaved up over his head and HELD there for a long or a short while (no count to learn: watch it);
//           the last moment before it falls he flushes crimson (the house's heavy tell). It comes down blade-first a long
//           stride ahead of him, the haft and his hands through all the road between, and sticks: hit him while he tugs
//           it free (two blows and he wrenches it out: its bite of earth is thrown up into the face of a man still over
//           it, and its haft comes up across him, turning blows). A man hard against his shins is under it all; a man
//           down in a grave at his feet is not: for him the spade goes up the same way and is driven straight down into it
//   sweep   down on his haunches with the spade drawn back low behind him, held the same way, then scythed flat along
//           the road behind and before him and up: jump it (or be down in a grave: it passes over a man who crouches there)
//   COILED  struck while he heaves either of those up or holds it back, he lets it go at once (after the crimson flush);
//           and if the man who struck him stands hard against his shins, the chop becomes a stab straight down at his feet
//   jab     crowded (struck three times running while he stands, or stood against for half a second): once the swing
//           that filled the count is over, he draws the haft back level with a glint at the crutch for a quarter of a
//           second (a dodge back clears it), and rams it into Straker's chest, his shoulder behind it,
//           from inside his own reach out to its end, throwing him back out where the spade reaches (up and back over
//           it). The blows he took while he rammed are spent with it, and so are the blows of a stuck spade wrenched free
//   dig     blade into the road at his feet, boot on its tread, a load of grave heaved at Straker: clods that come down
//           where he stands and either side of him (move, or strike them out of the air). What he lifts out leaves an
//           OPEN GRAVE in the road before him: a real hole, four tiles long and two deep, its spoil heaped at its far end,
//           that anyone can fall into. He opens them other ways too: the stuck spade wrenched free and dragged back to him
//           ploughs one between them (where the road will take one), and the brace's flick levers one open before him.
//           He keeps two open; the older caves in when he digs a third. Never under Straker's feet, nor under a candle
//   hop     he will not walk into a grave: he gathers himself and hops it, and comes down heavily
//   brace   the house's guard (src/bosses/responses.js, 'Spade brace'): when Straker keeps his distance he stands the
//           spade in the road before his shins and leans on it, watching (a mark on the road where each answer will
//           come down); every blow on the ground from in front rings off the blade. A cut that LEAPS over the blade, or
//           a blow from behind, breaks the brace: the answer is never thrown and he reels. A man who goes round behind
//           him and only stands there gets the back half of the sweep. Unbroken, GRAVESOIL (he flicks two clods off the
//           blade) or the PASSING BELL (he rings the grave-bell twice and the earth heaves up under Straker each time):
//           both come down where Straker stood and a stride beyond it, each for his whole attack. Not again for fifteen
//           seconds (twelve after the toll)
//   THE GRAVE IS HIS, TOO. He walks up to the lip of a grave to chop at a man across it (or down in its far end), and
//           his stamping foot breaks the lip (or the blade finds no earth under it): he goes in after it, onto whoever is
//           down there, and is on his knees in the pit hauling at the lip, helpless, until it caves in and he climbs out.
//           While he is down there the spoil heaped at the grave's far end shudders and runs, a glint held over it:
//           strike it and it comes down on him. Buried to the chest in his own grave, choking, he stays open longer and
//           every blow bites half as deep again, until he claws his way out
// At half his life he throws his head back and howls, stands the spade in the ground and tolls the grave-bell; the
// candle on his hat burns grave-teal from then on. The graveyard wakes to it: the road's dead claw up out of the earth
// near Straker, one at a time, fifteen seconds apart and three in all (never while he is down in the earth). He is
// quicker after it (shorter holds) and warier of his own graves (he would rather sweep across one, or hop it, than chop
// across it), and he has a new way in:
//   dive    (at any range: whenever it is ready again, and straight after he claws up out of a grave)
//           down into his ground; a hump of earth runs at Straker (a little faster than he walks) and stops under him;
//           the ground shudders, and the earth turns any blow. For its last third of a second the blade's point is up
//           through the road, opened by a spurt of red clay with a glint on its crest: strike it then and he is beaten up out of the earth, buried to the
//           chest and choking, as in his grave; stand on it and he bursts up spade first. A grave in the hump's way takes it: it
//           breaks in and he is tumbled into the bottom of his own grave
// A blow that lands while he stands (once between his own blows), tugs at the stuck spade or is down in the earth rocks
// him: a frame of its own, and a beat lost.
// Dying: he drives the spade into the road and slides down it to his knees, bleeding (the core's death burst is his
// fluid, blood), takes off his hat and hangs it on the grip, bows his bare head, and the earth takes him. The spade and
// the hat stand over him a moment. Every grave caves in.
//
// NUMBERS (depth 0; the road is depth 5: hp x4, atk x2.2 -> 2560 and 26): hp 640, atk 12, no touch (his coat does not
// hurt; he shoves a man who walks into him, and the jab, the stab and the sweep cover a man inside his reach). Chop 1.6
// atk (the stab the same), sweep 1.3, jab 1.25, clods 0.8, the wrenched blade's earth 0.8, the hop's landing 1.0, the
// burst out of the earth 1.7, his body falling into a grave onto a man in it 1.0; the house's answer volley 1.0
// (responses.js). hp 640 because the openings are as generous as they read and most of them are his graves: in
// ?practice=road, with the hero who stands to strike, a bot that reads every tell wins in about eighty-five seconds and
// some sixty-five blows, three in four of them dealt while he is down in a grave or buried in it, and meets the dive
// three times a phase; one that misreads a third of the tells is cut down in most fights; one that stands in and mashes
// dies in about fourteen seconds.
const T = 16, LO = 15 * T, HI = 43 * T;                 // his ground on the road, in px (the graveyard, all of it earth)
const AIR = 0, SOLID = 1, PW = 4, PD = 2;               // tile kinds (src/rooms.js T); a grave is PW tiles long, PD deep
const REACH = 128;                                      // how far ahead of his feet the chop's blade comes down
const LIP = 40;                                         // a grave whose near lip is this close ahead of his feet gives way under the chop's stamp
const EARTH = ['#2a1a14', '#45271a', '#653c22', '#8a5a30'];
const GUARD = { grave: 1, rise: 1, roar: 1, under: 1, tremble: 1 };
const FAST = { walk: 1, chopUp: 1, chopDown: 1, chopStab: 1, chopBack: 1, sweepUp: 1, sweep: 1, flingDig: 1, fling: 1, sink: 1, erupt: 1, hopCrouch: 1, hopLand: 1, climbOut: 1, digOut: 1 };
const DOWN = { pitCrash: 1, inGrave: 1, graveHurt: 1, chokeUp: 1, choke: 1, chokeHurt: 1 };   // on his knees in the earth: no harm in touching him
const CHOKE = { chokeUp: 1, choke: 1, chokeHurt: 1 };   // buried to the chest: every blow bites half as deep again
const FLINCH = { idle: 'hurt', walk: 'hurt', chopStuck: 'stuckHurt', inGrave: 'graveHurt', choke: 'chokeHurt' };
const COILED = { chopUp: 1, chopHold: 1, sweepUp: 1, sweepHold: 1 };   // struck while he heaves a blow up or holds it back, he lets it go at once
const BITE = 1.5;
const HUMP = 2.6, TREMBLE = 40, OPEN = 18;            // the dive: the hump's speed (px a tick); the shudder, and its last ticks when the blade shows
const DIVE = { sink: 1, under: 1, tremble: 1, erupt: 1 };
// a blow on the hump that is not yet open: the earth turns it (once a swing)
function whiff(e, F) { const ab = F.atkBox(); if (ab && F.overlap(ab, [e.x - 26, e.gy - 34, 52, 38])) { if (!e.wf) { e.wf = 1; F.sfx('deny'); F.spawnFx('dust', e.x, e.gy, { front: true }); F.debris(e.x, e.gy - 4, 3, EARTH); } } else e.wf = 0; }                                        // what a blow on him buried in the earth is worth

const ptOf = (e, F, name, anim) => { const a0 = e.anim; if (anim) e.anim = anim; const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; e.anim = a0; return q || null; };
const pt = (e, F, name) => { const q = ptOf(e, F, name); return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 14 * T && z.y === 16 * T);
const slotsOf = (F) => { const z = zoneOf(F); return z ? (F.G.slots || []).filter((s) => s.zone === z) : []; };
function go(e, F, state, cd) { e.state = state; F.anim(e, state, true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
// a world box -> F.strike's [forward, up, w, h] from his feet
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
// the spade as it swings: boxes laid along the haft from the hand to the tip (the blade's the widest), not one box round
// the empty air between them
function spadeStrike(e, F, h, t, dmg, k = [0, 0.4, 0.7, 1]) {
  let hit = false;
  for (const f of k) { const x = h[0] + (t[0] - h[0]) * f, y = h[1] + (t[1] - h[1]) * f, r = f >= 1 ? 16 : f ? 10 : 13; if (strikeW(e, F, [x - r, y - r, r * 2, r * 2], dmg)) hit = true; }
  return hit;
}
// the chop as it lands: the hands and the haft come down through the space before him to the blade in the road (a man
// hard against his shins is under it all: he has his own answer for that, below)
function chopLands(e, F, h, t, dmg) {
  let hit = spadeStrike(e, F, h, t, dmg, [0.45, 0.75, 1]);
  if (strikeW(e, F, [h[0] - 13, h[1] - 6, 26, e.y - h[1] + 6], dmg)) hit = true;
  return hit;
}
function earth(F, x, y, n, big) { F.spawnFx('dust', x, y, { front: true }); F.debris(x, y - 4, n, EARTH); if (big) F.spawnFx('dust', x + F.rnd(-14, 14), y, { front: false }); }

// ---------------------------------------------------------------- the graves
const pitAt = (e, x, pad = 0) => e.pits.find((q) => x > q.x0 - pad && x < q.x1 + pad) || null;
// the first grave in his way within `far` px of his feet, going the way he faces
const ahead = (e, q) => (e.face > 0 ? q.x0 - e.x : e.x - q.x1);
const pitAhead = (e, far) => e.pits.find((q) => ahead(e, q) > -4 && ahead(e, q) < far) || null;
// the spoil heaped at a grave's far end (from where he stood to dig it): a blade there brings it down on whoever is in it
const heapBox = (q, gy) => [q.heapX - 22, gy - 30, 44, 30];
// he lifts a grave out of the road before him (the tiles are cut out of the room's floor; fillGrave puts them back)
// (where the road before him is taken, by a candle, his mound or another grave, he digs it a little further on)
function digGrave(e, F, near) { for (const k of [0, 1, 2, 3]) { const q = digAt(e, F, (near ?? e.x + e.face * 20) + e.face * k * T, true); if (q) return q; } return null; }
function digAt(e, F, edge, notUnder) {
  const r = F.G.room, f = e.face, gr = Math.round(e.gy / T), tx = f > 0 ? Math.ceil(edge / T) : Math.floor(edge / T) - PW;
  if (tx < 17 || tx + PW - 1 > 42) return null;
  for (let x = tx - 1; x <= tx + PW; x++) for (let y = gr; y <= gr + PD; y++) if (r.at(x, y) !== SOLID) return null;                                  // whole road under it and at both ends
  for (const q of e.pits) if (tx < q.tx + PW + 3 && q.tx < tx + PW + 3) return null;                                                                   // clear of his other graves (and their spoil)
  const x0 = tx * T, x1 = (tx + PW) * T;
  if (x1 > e.gx - 24 && x0 < e.gx + 24) return null;                                                                                                   // not through his own mound
  for (const o of F.G.ents || []) if (o.x > x0 - 4 && o.x < x1 + 4 && Math.abs(o.y - e.gy) < 12) return null;                                          // nor under a candle (beside one, on the lip, is well)
  if (notUnder && F.p.x > x0 - 10 && F.p.x < x1 + 10) return null;                                                                                  // nor under Straker's feet
  while (e.pits.length >= 2) fillGrave(e, F, e.pits[0]);
  for (let x = tx; x < tx + PW; x++) for (let y = gr; y < gr + PD; y++) r.set(x, y, AIR);
  const q = { tx, x0, x1, cx: (x0 + x1) / 2, flip: f < 0, heapX: f > 0 ? x1 + 22 : x0 - 22 }; e.pits.push(q); r.sexGraves = e.pits;
  for (let i = 0; i < PW; i++) earth(F, x0 + 8 + i * 16, e.gy, 4, i === 1); F.shake(4); F.sfx('thud');
  return q;
}
// a grave caves in: the road is whole again, and whoever and whatever was down in it is lifted out
function fillGrave(e, F, q, quiet) {
  const r = F.G.room, gr = Math.round(e.gy / T), p = F.p, inside = (o) => o.x > q.x0 - 2 && o.x < q.x1 + 2 && o.y > e.gy;
  for (let x = q.tx; x < q.tx + PW; x++) for (let y = gr; y < gr + PD; y++) r.set(x, y, SOLID);
  if (inside(p)) { p.y = e.gy; p.vy = 0; }
  for (const o of F.G.enemies) if (o !== e && !o.dead && inside(o)) { o.y = e.gy; o.vy = 0; }
  for (const d of F.G.drops || []) if (inside(d)) { d.y = e.gy; d.vy = 0; }
  e.pits.splice(e.pits.indexOf(q), 1);
  if (!quiet) { for (let i = 0; i < PW; i++) earth(F, q.x0 + 8 + i * 16, e.gy, 5, i === 1); F.sfx('thud'); F.shake(3); }
}
// what lies in a grave is not left there: a coin that comes to rest on its floor hops back out
function tidy(e, F) { for (const d of F.G.drops || []) if (d.rest && d.y > e.gy + 4) { const q = pitAt(e, d.x, 2); if (q) { d.rest = false; d.y = e.gy + 6; d.vy = -3.4; d.vx = (d.x < q.cx ? -1 : 1) * 1.5; } } }
// the spoil comes down on him in his grave: he is buried to the chest where it was
function caveIn(e, F, q) {
  fillGrave(e, F, q, true); e.pit = null; e.y = e.gy; e.vy = 0; e.x = q.cx; e.back = null; e.fl = 0;
  go(e, F, 'chokeUp'); e.buried = 1;
  F.sfx('slam'); F.sfx('gore'); F.shake(9); F.freeze(6);
  for (let i = 0; i < 6; i++) earth(F, q.x0 + 6 + i * 11, e.gy, 6, i % 2 === 0);
  F.debris(q.heapX, e.gy - 10, 10, EARTH); F.spawnFx('burst_big', q.heapX, e.gy - 8);
}

// his body for blows and for touch: from the crown of his hat to his feet, following the head as he leans
function body(e, F) {
  if (DOWN[e.state]) { const h = pt(e, F, 'head'), hp = pt(e, F, 'hip'), top = (CHOKE[e.state] ? e.y : e.y - 32) - 50;
    if (h && hp) { const x0 = Math.min(h[0], hp[0]) - 12, x1 = Math.max(h[0], hp[0]) + 12, t0 = Math.min(h[1] - 22, e.y - 20); e.box = [x0, t0, x1 - x0, e.y - t0]; return; }
    e.box = [e.x - 16 + e.face * 8, top, 40, e.y - top]; return; }
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 15, e.y - 120, 30, 120]; return; }
  const top = Math.min(e.y - 8, h[1] - 26), x0 = Math.min(h[0], hp[0]) - 8, x1 = Math.max(h[0], hp[0]) + 8;   // bent over the spade, his head is well out before his hips
  e.box = [x0, top, x1 - x0, e.y - top];
}

// a load of grave earth, thrown to come down at (tx, ty) after n ticks; it tumbles as it flies (8 angles, never rotated)
function clod(e, F, x, y, tx, ty, n, bone) {
  const g = 0.18, vx = (tx - x) / n, vy = (ty - y) / n - 0.5 * g * n, nm = bone ? 'bone_' : 'clod_';
  F.shoot(e, { x, y, vx, vy, g, r: 6, life: 200, dmg: Math.round(F.st(e).atk * 0.8), parry: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => nm + i), dur: 3,
    onEnd: (s) => { F.spawnFx('dust', s.x, s.y + 4, { front: true }); F.debris(s.x, s.y, 4, EARTH); } });
}
// a held blow: how long he holds it this time (long, short: no count to learn), and the crimson flush before it goes
const holdFor = (e) => { const r = Math.random(); return e.p2 ? (r < 0.4 ? 12 : r < 0.75 ? 22 : 32) : r < 0.3 ? 16 : r < 0.7 ? 30 : 44; };
function coiled(e, F, next, sound) {
  if (!e.hold) e.hold = holdFor(e);
  if (e.spring === 1 && e.hold > e.k + 9) { e.hold = e.k + 9; e.spring = 2; }    // struck: it comes at once (after its flush)
  if (e.k === e.hold - 9) F.telegraph(e, 'heavy', 9, { hold: false });            // the flush: the last moment before it falls
  if (e.k >= e.hold) {
    // struck while he held the spade up, with Straker hard against his shins under the chop's reach: he drives it
    // straight down at his own feet instead
    const hug = next === 'chopDown' && (e.stab || e.spring === 2 && (F.p.x - e.x) * e.face > -12 && Math.abs(F.p.x - e.x) < 34);
    e.hold = 0; e.spring = 0; e.stab = 0; go(e, F, hug ? 'chopStab' : next); if (sound) F.sfx(sound);
  }
}

// a star of the house's glint colours, for a thing to strike (the ripe heap, the blade through the road)
// he is a man's mass, not a ghost: standing, he keeps a man who walks into him out of it, on the side he came from (a
// dodge or a slide passes; nothing pushes a man down in a grave at his feet, or him down in the earth)
const NOSHOVE = { grave: 1, rise: 1, under: 1, tremble: 1, pitfall: 1, pitCrash: 1, inGrave: 1, graveHurt: 1, climbOut: 1, chokeUp: 1, choke: 1, chokeHurt: 1, digOut: 1, hopAir: 1 };
function shove(e, F) {
  const p = F.p, b = e.box;
  if (!b || p.dead || e.dying || e.dead || NOSHOVE[e.state] || (e.state === 'sink' && F.frame(e) >= 2) || e.y > e.gy + 4) { e.pside = 0; return; }
  const c = e.x, x0 = c - 13, x1 = c + 13, inX = p.x > x0 && p.x < x1, inY = p.y > e.y - 90 && p.y <= e.y + 6;
  if (!inX || !inY || p.state === 'slide' || p.state === 'dash') { if (!inX || p.state === 'slide' || p.state === 'dash') e.pside = Math.sign(p.x - c) || -e.face; return; }
  let sd = e.pside || Math.sign(p.x - c) || -e.face; const need = sd > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(sd * v)) { sd = -sd; e.pside = sd; move(sd * Math.min(4, sd > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -sd) p.vx = 0;
}
function cue(ctx, x, y, t, big = 0) {   // the house's glint star (foes.js star); big: arms two pixels thick, half as long again
  const n = [2, 3, 4, 3][(t >> 2) & 3] + big * 2, c = (t >> 3) & 1 ? '#fff7d6' : '#ffd84a', b = big ? 1 : 0;
  ctx.fillStyle = c; ctx.fillRect(x - n, y - b, n * 2 + 1 + b, 1 + b); ctx.fillRect(x - b, y - n, 1 + b, n * 2 + 1 + b); ctx.fillStyle = '#fff7d6'; ctx.fillRect(x - b, y - b, 1 + b, 1 + b);
}

export default {
  area: 'road', id: 'road', name: 'The Sexton of the Vesper Road',
  hp: 640, atk: 12, def: 0, xp: 60, gold: [4, 8], w: 15, h: 120, armour: true, touch: 0, weak: ['holy'], bits: EARTH,
  field: { room: 'road', x0: 18, x1: 44, x: 31.5, y: 16 },

  init(e, F) {
    e.state = 'grave'; e.anim = 'rise'; e.gx = e.x; e.gy = e.y; e.face = -1; e.harmless = true; e.k = 0; e.p2 = false; e.diveCd = 0; e.addCd = 0; e.last = []; e.pits = []; e.fl = 0; e.back = null; e.hold = 0; e.spring = 0;
    // graves left open by a fight he did not finish are filled in; the road's dead lie still until the bell
    const r = F.G.room; if (r.sexGraves) { e.pits = r.sexGraves; while (e.pits.length) fillGrave(e, F, e.pits[0], true); } r.sexGraves = e.pits;
    for (const s of slotsOf(F)) if (!s.e) { s.armed = false; s.wait = -1e9; }
  },

  think(e, F) {
    const p = F.p, sp = e.p2 ? 1.3 : 1, atk = F.st(e).atk;
    // a blow that lands while he stands, tugs at the spade or is down in the earth rocks him: its own frame, a beat lost
    if (e.fl) { e.fl = 0; const to = FLINCH[e.state]; if (to) { e.back = [e.state, e.anim, e.at, e.k, to]; e.state = to; F.anim(e, to, true); } }
    if (e.back && e.state === e.back[4] && F.done(e)) { const b = e.back; e.back = null; e.state = b[0]; e.anim = b[1]; e.at = b[2]; e.k = b[3] + F.len(e, b[4]); e.lf = F.frame(e); }
    // after the bell the road's dead claw up near Straker, one at a time
    if (e.p2 && !DIVE[e.state] && (e.adds || 0) < 3 && --e.addCd <= 0) { const S = slotsOf(F); if (!S.some((s) => s.e && !s.e.dead)) { const s = S.find((q) => !q.e); if (s) { let x = p.x + (Math.random() < 0.5 ? -1 : 1) * F.rnd(70, 130); if (x < LO || x > HI) x = F.clamp(2 * p.x - x, LO, HI); if (!pitAt(e, x, 14) && Math.abs(x - e.x) > 30) { s.x = Math.round(x); s.y = e.gy; s.armed = true; s.wait = 0; e.addCd = 900; e.adds = (e.adds || 0) + 1; } } } }
    if (e.p2 && FAST[e.state]) e.at += 0.3;
    e.k++; if (e.cd > 0) e.cd--; if (e.diveCd > 0) e.diveCd--; if (e.braceCd > 0) e.braceCd--;
    { const fx = (p.x - e.x) * e.face; e.hug = (e.state === 'idle' || e.state === 'walk' || e.state === 'hurt') && fx > -14 && fx < 32 && Math.abs(p.y - e.y) < 30 ? (e.hug || 0) + 1 : Math.max(0, (e.hug || 0) - 2); }
    tidy(e, F); e.harmless = !!DOWN[e.state] || e.state === 'chopStuck' || e.state === 'stuckHurt' || e.state === 'pitfall' || e.state === 'climbOut' || e.state === 'digOut' || e.state === 'under' || e.state === 'tremble' || (e.state === 'sink' && F.frame(e) >= 2) || e.state === 'rise' || e.state === 'grave' || e.state === 'braceBreak';
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // he has come to stand in a grave (a hop that fell short, the earth opening under him): he is down in it
    if ((e.state === 'idle' || e.state === 'walk' || e.state === 'hopLand') && e.ground && e.y > e.gy + 8) { const q = pitAt(e, e.x, 4); if (q) { e.pit = q; e.x = q.cx; go(e, F, 'pitCrash'); F.sfx('thud'); F.shake(5); earth(F, e.x, e.y, 8, true); body(e, F); return; } }
    if (e.ground && !e.hang && e.y < e.gy - 4) { e.dropT = F.G.tick + 30; e.ground = false; }   // never left standing on a tomb lid
    switch (e.state) {
      case 'grave': go(e, F, 'rise'); F.sfx('rise'); F.shake(3); earth(F, e.gx, e.y, 8, true); break;
      case 'rise':
        if (first && fr <= 6) { earth(F, e.x + e.face * F.rnd(-20, 20), e.y, 4); F.shake(2); if (fr === 3 || fr === 6) F.sfx('rise'); }
        if (first && fr === 8) { F.sfx('groan'); F.shake(5); earth(F, e.x + e.face * 34, e.y, 6); }
        if (fin) go(e, F, 'idle', 24);
        break;
      case 'idle':
        F.face(e);
        // the house's guard has begun (responses.js): he stands the spade before him and leans on it
        if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { const q = e.counterArt; go(e, F, q.second ? 'braceBell' : 'brace'); e.behind = 0;
          for (const [o, d] of q.second ? [[0, 0], [45, 24]] : [[0, 0], [34, 9]]) F.rune(q.tx + q.sign * o, e.gy, q.lead - q.age + d + 6, { w: 18 });
          break; }
        // Straker down in a grave at his feet (under the jab, inside the chop): the spade goes up as for the chop and is
        // driven straight down into the grave at him
        { const dy = p.y - e.y, fx = (p.x - e.x) * e.face; if (e.cd <= 0 && dy > 16 && dy < 64 && fx > -8 && fx < 52) { e.rocked = false; e.hold = 0; e.spring = 0; go(e, F, 'chopUp'); e.stab = 1; break; } }
        // crowded (struck again and again, or hard against his shins too long): he rams the crutch of the haft into
        // Straker's chest and throws him off, out where the spade reaches
        if ((e.hs >= 3 || e.hug > 30) && Math.abs(F.dx(e)) < 60 && Math.abs(F.dy(e)) < 20) {
          e.jabArm ??= F.G.tick;   // the count is full: the tell waits for the end of the swing that filled it, so it is seen
          if (!p.atk || F.G.tick - e.jabArm >= 14) { e.hs = 0; e.hug = 0; e.jabArm = null; go(e, F, 'jab'); F.telegraph(e, 'glint', 15, { hold: false, tip: [16, -70, 10, 8] }); }
          break;
        }
        e.jabArm = null;
        if (e.cd <= 0) choose(e, F);
        break;
      case 'jab':
        // the haft's crutch rammed out level at his chest, and his own shoulder behind it: from inside his reach to its end
        if (fr === 2 && F.strike(e, [-12, -72, 76, 32], Math.round(atk * 1.25))) { p.vx = e.face * 4.2; p.vy = -2.6; p.onGround = false; }
        if (first && fr === 2) { F.sfx('swingHeavy'); F.sfx('knock'); }
        if (fin) { e.hs = 0; e.hug = 0; go(e, F, 'idle', e.p2 ? 10 : 18); }   // the blows taken while he rammed are spent: he does not ram again for them
        break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), nx = e.x + e.face * 0.78 * sp, gap = pitAhead(e, 12);
        if (!gap && nx > LO && nx < HI) F.walk(e, 0.78 * sp);
        if ((fr === 0 || fr === 4) && first) F.sfx('step');
        if (d < REACH - 10 || e.k > 120 || gap || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 || gap ? 0 : 4);
        break;
      }
      // ---- the guard (the house's response): set, leaning, then the flick or the bell
      case 'brace': case 'braceBell': {
        const q = e.counterArt;
        if (q && !q.cancelled) {
          const L = F.len(e, e.state), sync = e.state === 'brace' ? BRACE_AT : BELL_AT;   // the flick (the first ring) falls on the volley's release
          if (q.age <= q.lead) e.at = Math.min(L - 1, Math.round((q.age / q.lead) * sync));
          if (q.blocked && !e.rang) { e.rang = 1; e.flash = 0; const b = pt(e, F, 'blade') || [e.x + e.face * 30, e.y - 20]; F.spawnFx('spark', b[0], b[1]); F.sfx('clang'); F.shake(2); }
          if (e.state === 'braceBell' && first && (fr === BELL_RING[0] || fr === BELL_RING[1])) { F.sfx('toll'); F.shake(2); }
          if (e.state === 'brace' && first && fr === BRACE_FLICK) { F.sfx('swingHeavy'); const t = pt(e, F, 'tip'); if (t) F.debris(t[0], t[1], 5, EARTH); digGrave(e, F); }   // the flick levers a grave open before him
          // a man who has got round behind him and stands there is answered with the sweep's back half
          const bx = (p.x - e.x) * e.face; e.behind = bx < -6 && bx > -80 && Math.abs(p.y - e.y) < 30 ? (e.behind || 0) + 1 : 0;
          if (e.behind > 12 && q.age < q.lead) { e.behind = 0; e.counterArt = null; e.replyAt = e.t + 200; e.rang = 0; e.braceCd = e.p2 ? 700 : 900; e.hold = 0; go(e, F, 'sweepUp'); e.spring = 1; F.sfx('deny'); break; }
        }
        if (q && q.cancelled) { e.rang = 0; go(e, F, 'braceBreak'); F.sfx('deny'); F.shake(4); const t = pt(e, F, 'tip'); earth(F, t ? t[0] : e.x + e.face * 30, e.y, 6, true); break; }
        if (fin || !q) { e.rang = 0; e.braceCd = e.p2 ? 700 : 900; go(e, F, 'idle', e.p2 ? 6 : 12); }
        break;
      }
      case 'braceBreak': if (fin) { e.braceCd = e.p2 ? 700 : 900; e.hs = 0; go(e, F, 'idle', e.p2 ? 10 : 16); } break;
      // ---- the chop
      case 'chopUp': if (fin || (e.spring && fr >= 1)) { const sp = e.spring; go(e, F, 'chopHold'); e.spring = sp ? 2 : 0; if (sp) e.hold = 9; F.sfx('swingHeavy'); } break;
      case 'chopHold': coiled(e, F, 'chopDown'); break;
      case 'chopDown': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip');
        if (fr === 0 && h && t) spadeStrike(e, F, h, t, Math.round(atk * 1.6));
        if (fr === 1 && first) {
          // his stamp breaks the lip of a grave just before him, or the blade comes down over one and finds no earth:
          // either way his weight goes after it and he goes in
          const lip = pitAhead(e, LIP), q = lip || pitAt(e, e.x + e.face * REACH, -1);
          if (q) { e.pit = q; go(e, F, 'pitfall'); F.sfx('swing'); F.sfx('groan'); earth(F, e.face > 0 ? q.x0 : q.x1, e.gy, 8, true); break; }
          F.sfx('thud'); F.shake(5); earth(F, t ? t[0] : e.x, e.y, 7, true);
        }
        if (fr === 1 && h && t) chopLands(e, F, h, t, Math.round(atk * 1.6));
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStab':
        if (fr <= 1) F.strike(e, [2, -74, 44, 90], Math.round(atk * 1.6));             // down past his feet: into a grave there
        if (first && fr === 1) { F.sfx('thud'); F.shake(5); const t = pt(e, F, 'tip'); earth(F, t ? t[0] : e.x + e.face * 30, e.y, 7, true); }
        if (fin) go(e, F, 'idle', e.p2 ? 10 : 16);
        break;
      case 'chopStuck': if (e.k % 12 === 6) { const t = pt(e, F, 'tip'); if (t) F.debris(t[0], e.y - 2, 2, EARTH); } if (e.k > (e.p2 ? 30 : 40) || e.hs >= 2) { e.hs = 0; go(e, F, 'chopBack'); F.sfx('step'); } break;
      case 'chopBack':
        // the blade torn up out of the road throws its bite of earth up into the face of a man still stood over it
        if (fr === 0 && e.k < 5) { const t = pt(e, F, 'tip'); if (t) strikeW(e, F, [t[0] - 22, e.y - 44, 44, 44], Math.round(atk * 0.8)); }
        if (first && fr === 0) { earth(F, e.x + e.face * (REACH - 8), e.y, 5, true); digGrave(e, F, e.x + e.face * 24); }   // the blade dragged back to him out of the road ploughs a grave between them
        if (fin) { e.hs = 0; go(e, F, 'idle', e.p2 ? 14 : 22); }   // the blows he took tugging at it are spent with it
        break;
      // ---- into his own grave
      case 'pitfall': {
        const q = e.pit, tx = q.cx - e.face * PIT_AT;                          // the second frame is drawn with the grave's middle that far ahead of his feet
        if (fr === 1) e.x = tx;
        if (fin) { e.x = q.cx; e.y = e.gy + PD * T; e.vy = 0; go(e, F, 'pitCrash'); F.sfx('thud'); F.sfx('gore'); F.shake(8); F.freeze(4); earth(F, e.x, e.y, 10, true); earth(F, q.x0, e.gy, 4); earth(F, q.x1, e.gy, 4); F.strike(e, [-24, -44, 48, 44], atk); }
        break;
      }
      case 'pitCrash': if (fin) go(e, F, 'inGrave'); break;
      case 'inGrave': {
        const q = pitAt(e, e.x, 4) || e.pit;
        if (e.k % 14 === 7) F.debris(e.x + e.face * 22, e.gy - 2, 2, EARTH);
        if (q && e.k % 9 === 3) F.debris(q.heapX + F.rnd(-6, 6), e.gy - 14, 1, EARTH);   // the spoil trickles: it would come down at a touch
        if (e.k > (e.p2 ? 48 : 64)) { if (q && e.pits.includes(q)) fillGrave(e, F, q); e.pit = null; e.y = e.gy; e.vy = 0; go(e, F, 'climbOut'); F.sfx('rise'); }
        break;
      }
      case 'climbOut': case 'digOut':
        if (first && fr === 1) { earth(F, e.x - e.face * 14, e.y, 5); F.sfx('step'); }
        if (first && fr === 2) { earth(F, e.x + e.face * 14, e.y, 6, true); F.sfx('groan'); }
        if (fin) { e.buried = 0; e.hs = 0; e.dug = e.p2 ? 1 : 0; go(e, F, 'idle', e.p2 ? 10 : 16); }   // the blows he took down there are not a crowd
        break;
      // ---- the sweep
      case 'sweepUp': if (fin || (e.spring && fr >= 1)) { const sp = e.spring; go(e, F, 'sweepHold'); e.spring = sp ? 2 : 0; if (sp) e.hold = 9; } break;
      case 'sweepHold': coiled(e, F, 'sweep', 'swingHeavy'); break;
      case 'sweep':
        // flat along the road, a hand's breadth over it: a man crouched down in a grave is under it
        if (fr === 0) F.strike(e, [-104, -22, 236, 19], Math.round(atk * 1.3));
        if (fr === 1) F.strike(e, [36, -34, 108, 31], Math.round(atk * 1.3));
        if (fr === 0 && first) { F.debris(e.x + e.face * 40, e.y - 2, 4, EARTH); F.debris(e.x - e.face * 50, e.y - 2, 3, EARTH); }
        if (fin) go(e, F, 'idle', e.p2 ? 16 : 24);
        break;
      // ---- the dig and the fling
      case 'flingDig': if (first && fr >= 1) { const t = pt(e, F, 'tip'); earth(F, t ? t[0] : e.x, e.y, 3); F.sfx('step'); if (fr === 2) F.shake(2); } if (fin) go(e, F, 'fling'); break;
      case 'fling':
        if (fr === 0 && first) F.sfx('swingHeavy');
        if (fr >= 1 && !e.fired) {
          e.fired = 1; const b = pt(e, F, 'blade') || [e.x, e.y - 150], tx = F.clamp(p.x, e.x - 320, e.x + 320);
          const offs = e.p2 ? [-72, -36, 0, 36, 72] : [-40, 0, 44];
          offs.forEach((o, i) => clod(e, F, b[0] + F.rnd(-4, 4), b[1] + F.rnd(-4, 4), tx + o + F.rnd(-6, 6), p.y - 20, 50 + i * 6 + F.irnd(0, 6), e.p2 && i % 2 === 1));
          F.sfx('shot'); F.debris(b[0], b[1], 6, EARTH); digGrave(e, F);
        }
        if (fin) go(e, F, 'idle', e.p2 ? 18 : 26);
        break;
      // ---- over a grave
      case 'hopCrouch':
        if (fin) { const q = e.pit, land = q ? (e.face > 0 ? q.x1 + 22 : q.x0 - 22) : e.x + e.face * 80; e.pit = null; go(e, F, 'hopAir'); F.jump(e, 3.8, (land - e.x) / 30.4); e.dropT = F.G.tick + 60; F.sfx('jump'); earth(F, e.x, e.y, 4); }
        break;
      case 'hopAir': if (e.ground && e.k > 6) { go(e, F, 'hopLand'); F.sfx('thud'); F.shake(6); earth(F, e.x - 14, e.y, 5, true); earth(F, e.x + 14, e.y, 5); } break;
      case 'hopLand': if (fr === 0) F.strike(e, [-22, -34, 48, 34], Math.round(atk * 1.0)); if (fin) go(e, F, 'idle', e.p2 ? 8 : 14); break;
      // ---- half his life: the howl and the bell
      case 'roar': if (first && fr === 1) { F.sfx('groan'); F.sfx('rise'); F.shake(7); F.freeze(4); } if (fin) go(e, F, 'toll'); break;
      case 'toll': {
        const an = F.an(e);
        if (first && an && an.ring && an.ring.includes(fr)) { e.lit = true; F.sfx('toll'); F.sfx('candle'); F.shake(3); for (let i = 0; i < 3; i++) earth(F, F.clamp(p.x + F.rnd(-160, 160), LO, HI), e.gy, 2); }
        if (fin) { e.p2 = true; e.wantP2 = false; e.addCd = 150; e.diveCd = 50; go(e, F, 'idle', 16); }
        break;
      }
      // ---- the dive
      case 'sink': if (first && fr === 2) { F.sfx('rise'); earth(F, e.x, e.y, 8, true); e.hang = true; } if (fin) { go(e, F, 'under'); e.box = [e.x, -999, 1, 1]; } break;
      case 'under': {
        e.box = [e.x, -999, 1, 1]; e.y = e.gy; const d = p.x - e.x, nx = F.clamp(e.x + Math.sign(d) * Math.min(Math.abs(d), HUMP), LO, HI);
        if (Math.abs(d) > 1) e.face = Math.sign(d);
        // a grave in its way: the hump breaks into it and he is tumbled out into the bottom of his own grave
        const gq = pitAt(e, nx + e.face * 10, 0);
        if (gq && e.k > 4) { e.hang = false; e.pit = gq; e.x = gq.cx; e.y = e.gy + PD * T; e.vy = 0; go(e, F, 'pitCrash'); F.sfx('thud'); F.sfx('gore'); F.shake(8); F.freeze(4); earth(F, gq.cx, e.gy, 10, true); earth(F, gq.x0, e.gy, 5); earth(F, gq.x1, e.gy, 5); break; }
        e.x = nx;
        if (e.k % 6 === 0) { F.spawnFx('dust', e.x - e.face * 12, e.y, { front: true }); F.sfx('step'); }
        whiff(e, F);   // a blow on the running hump is turned by the earth
        if (Math.abs(d) < 3 || e.k > 130 || nx <= LO || nx >= HI) { go(e, F, 'tremble'); e.anim = 'sink'; F.sfx('rise'); }
        break;
      }
      case 'tremble': {
        e.box = [e.x, -999, 1, 1]; F.shake(1);
        if (e.k % 6 === 0) { F.spawnFx('dust', e.x + F.rnd(-16, 16), e.y, { front: true }); F.debris(e.x, e.y - 2, 2, EARTH); }
        // the last OPEN ticks the blade's point is through the road (drawn): strike it then and he is beaten up out
        // of the earth, buried to the chest; any sooner, the earth turns the blow
        if (e.k >= TREMBLE - OPEN) { const ab = F.atkBox(); if (ab && F.overlap(ab, [e.x - 26, e.gy - 34, 52, 38])) { e.hang = false; go(e, F, 'chokeUp'); e.buried = 1; F.sfx('deny'); F.sfx('gore'); F.shake(8); F.freeze(6); earth(F, e.x, e.y, 14, true); earth(F, e.x - 18, e.y, 5); earth(F, e.x + 18, e.y, 5); break; } }
        else whiff(e, F);
        if (e.k === TREMBLE - OPEN) { F.sfx('glint'); F.debris(e.x, e.gy - 4, 4, EARTH); }
        if (e.k > TREMBLE) { e.hang = false; go(e, F, 'erupt'); F.sfx('gore'); F.shake(7); earth(F, e.x, e.y, 14, true); earth(F, e.x - 18, e.y, 4); earth(F, e.x + 18, e.y, 4); }
        break;
      }
      case 'erupt': {
        const dmg = Math.round(atk * 1.7);
        if (fr <= 1) { const t = pt(e, F, 'tip'); if (t) strikeW(e, F, [t[0] - 14, t[1] - 4, 28, e.y - t[1] + 4], dmg); if (fr === 0) F.strike(e, [-40, -26, 80, 26], dmg); }
        else if (fr === 2) { const h = pt(e, F, 'hand'), t = pt(e, F, 'tip'); if (h && t) spadeStrike(e, F, h, t, dmg, [0.5, 1]); }
        if (fin) go(e, F, 'idle', 22);
        break;
      }
      case 'chokeUp': if (fin) go(e, F, 'choke'); break;
      case 'choke':
        if (e.k % 10 === 5) F.debris(e.x + e.face * F.rnd(-10, 24), e.gy - 6, 2, EARTH);
        if (e.k > (e.p2 ? 64 : 80)) { go(e, F, 'digOut'); F.sfx('rise'); }
        break;
    }
    // while he is down in a grave its spoil can be brought down on him
    if ((e.state === 'pitCrash' || e.state === 'inGrave' || e.state === 'graveHurt') && e.pit && e.pits.includes(e.pit)) {
      const ab = F.atkBox(); if (ab && F.overlap(ab, heapBox(e.pit, e.gy))) caveIn(e, F, e.pit);
    }
    if (e.state !== 'under' && e.state !== 'tremble' && e.state !== 'grave') body(e, F);
    shove(e, F);
  },

  // buried to the chest he cannot turn a blow: it bites half as deep again
  incoming(e, dmg) { return CHOKE[e.state] ? Math.round(dmg * BITE) : dmg; },

  hit(e, dmg, a, F) {
    if (GUARD[e.state] || (e.state === 'sink' && F.frame(e) >= 2)) { e.flash = 0; return false; }   // turned by the earth: no flash, as no blood
    // braced: every grounded blow from in front rings off the blade until the volley is away (the house guard takes the
    // first); a cut that leaps over the blade, or a blow from behind, breaks the brace (even after it has rung): the
    // volley is never thrown and he reels
    const q = e.counterArt;
    if ((e.state === 'brace' || e.state === 'braceBell') && q && !q.cancelled && q.age < q.lead) {
      const front = (F.p.x - e.x) * e.face > -6;
      if (front && F.p.onGround) { const b = pt(e, F, 'blade') || [e.x + e.face * 30, e.y - 20]; F.spawnFx('spark', b[0], b[1]); F.sfx('clang'); e.flash = 0; return false; }
      q.cancelled = q.age; e.replyAt = e.t + 165;
    }
    // wrenching the spade up out of the road he has its haft across him: a blow from in front rings off it
    if (e.state === 'chopBack' && (F.p.x - e.x) * e.face > -6) { const b = pt(e, F, 'blade') || [e.x + e.face * 30, e.y - 30]; F.spawnFx('spark', b[0], b[1]); F.sfx('clang'); e.flash = 0; return false; }
    if (COILED[e.state] && !e.spring) e.spring = 1;                                                             // struck while coiled: it comes at once
    e.hs = F.G.tick - (e.hsT ?? -999) < 50 ? (e.hs || 0) + 1 : 1; e.hsT = F.G.tick;                              // a run of blows
    if (FLINCH[e.state] && !((e.state === 'idle' || e.state === 'walk') && e.rocked)) { e.fl = 1; e.rocked = true; }   // standing, once between his own blows
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    while (e.pits.length) fillGrave(e, F, e.pits[0]);
    e.hang = false; e.y = e.gy; e.back = null; e.fl = 0; e.pit = null; e.tg = null;
    F.anim(e, 'death', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const s of slotsOf(F)) if (!s.e) { s.armed = false; s.wait = 0; }
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    // he bleeds as he went down bleeding (the core's death burst is his fluid, blood): a gout from the chest as he drops
    // onto the spade, then from the mouth as he folds over it; the rest of him goes into the earth
    const away = Math.sign(e.x - F.p.x) || -e.face, mid = (a, b) => a && b ? [e.x + e.face * (a[0] + b[0]) / 2, e.y + (a[1] + b[1]) / 2] : null;
    if (first && fr === 1) { F.sfx('thud'); F.shake(4); earth(F, e.x + e.face * 30, e.y, 6, true); const c = mid(ptOf(e, F, 'head'), ptOf(e, F, 'hip')); if (c) F.blood(c[0], c[1], 9, away, 0.9); }
    if (first && fr === 2) { F.sfx('thud'); F.shake(3); earth(F, e.x - e.face * 10, e.y, 4); const h = pt(e, F, 'head'); if (h) F.blood(h[0] + e.face * 4, h[1] + 6, 5, e.face, 0.4); }
    if (first && fr === 4) F.sfx('candle');
    if (fr >= 6 && fr <= 8 && first) { F.sfx('rise'); F.shake(4); earth(F, e.x + e.face * F.rnd(-16, 16), e.y, 8, true); }
    if (fr === 9 && e.at % 9 === 0) F.debris(e.x + e.face * F.rnd(-10, 14), e.y - 2, 2, EARTH);
    if (F.done(e)) { earth(F, e.x + e.face * 30, e.y, 10, true); earth(F, e.x, e.y, 8, true); F.sfx('thud'); F.shake(4); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    if (e.outline) { F.drawAnim(ctx, e, sx, sy); return; }                       // the heavy tell's rim: the body alone
    const gy = sy + ((e.gy ?? e.y) - e.y), gx = sx + (e.gx - e.x), still = (n, x, flip = false, y = gy) => F.drawFrame(ctx, e, n, x, y, flip, null);
    const ripe = (q) => e.pit === q && (e.state === 'pitCrash' || e.state === 'inGrave' || e.state === 'graveHurt');
    for (const q of e.pits || []) {
      const hx = sx + (q.heapX - e.x); still('pit', sx + (q.cx - e.x), q.flip); still(ripe(q) ? 'heap_' + (1 + ((e.t >> 2) & 1)) : 'heap_0', hx, q.flip);
      // ripe: the spoil shudders and runs, its earth pouring down onto its crest from a glint held over it, above the
      // head of a man stood on it and above a phone's buttons
      if (ripe(q)) { const x = Math.round(hx), y = Math.round(gy), k = e.t % 24; cue(ctx, x, y - 80, k);
        ctx.fillStyle = '#653c22'; for (let i = 0; i < 5; i++) { const yy = y - 74 + ((e.t * 2 + i * 9) % 46); ctx.fillRect(x - 2 + (i & 1) * 3, yy, 2, 2); } }
    }
    if (e.asleep || e.state === 'grave') { still('grave', gx); still('spade', gx + e.face * 34, e.face < 0); return; }
    if (e.state === 'under' || e.state === 'tremble') {
      still('grave_open', gx);
      const tr = e.state === 'tremble'; still('furrow_' + (tr ? 2 : (e.t >> 3) & 1), sx + (tr ? ((e.t >> 1) & 1) * 2 - 1 : 0), e.face < 0);
      // the last ticks of the shudder: the blade's point comes up through the road, and a dust column stands over it
      if (tr && e.k >= TREMBLE - OPEN) {
        const w = e.k - (TREMBLE - OPEN), j = Math.min(2, (w / 6) | 0), x = Math.round(sx), g = Math.round(gy);
        still('tip_' + j, sx + e.face * 2, e.face < 0);
        // the window opens with a spurt: a column of red clay (the master `clay` ramp) ten pixels wide bursts up out of
        // the road over the point (the arch is grey stone: nothing behind it is this warm), stands, and falls back as
        // clods; its crest carries the glint, high over his head and a phone's buttons
        const h = w < 4 ? 24 + w * 14 : w < 9 ? 76 : Math.max(0, 76 - (w - 8) * 9);
        if (h > 0) {
          ctx.fillStyle = '#62333d'; ctx.fillRect(x - 5, g - h + 3, 10, h - 3); ctx.fillRect(x - 4, g - h, 8, 3);
          ctx.fillStyle = '#864e44'; ctx.fillRect(x - 4, g - h + 1, 5, h - 4); ctx.fillRect(x - 7, g - 12, 3, 12); ctx.fillRect(x + 5, g - 7, 2, 7);
          ctx.fillStyle = '#a66d4e'; ctx.fillRect(x - 3, g - h + 1, 2, h - 9);
          ctx.fillStyle = '#c49064'; ctx.fillRect(x - 3, g - h, 3, Math.min(6, h - 6));
          for (let i = 0; i < 4; i++) { const cx = x - 8 + ((i * 7 + (w << 1)) % 16), cy = g - h - 2 - ((i * 5 + w * 3) % 9); ctx.fillStyle = i & 1 ? '#864e44' : '#62333d'; ctx.fillRect(cx, cy, 3, 2); ctx.fillRect(cx + 1, cy - 1, 1, 1); }
        }
        cue(ctx, x, (h > 0 ? Math.min(g - 80, g - h - 8) : g - 80) - j * 3, e.k, 1); ctx.fillStyle = '#8a5a30'; for (let i = 0; i < 4; i++) ctx.fillRect(x - 1, g - 72 + ((e.t * 3 + i * 11) % 44), 2, 2);
      }
      else if (tr || (e.t >> 2) & 1) { ctx.fillStyle = '#8a5a30'; for (let i = 0; i < 3; i++) ctx.fillRect(Math.round(sx) - 8 + i * 7, Math.round(gy) - 22 - ((e.t + i * 5) % 18), 2, 2); }
      return;
    }
    if (e.state !== 'rise') still('grave_open', gx);
    F.drawAnim(ctx, e, sx, sy);
    // the jab's tell, over the house glint: a big star on the crutch's end while the haft comes down level at him
    if (e.state === 'jab' && F.frame(e) < 2 && !e.dying) cue(ctx, Math.round(sx + e.face * 22), Math.round(sy - 66), e.k, 1);
    // down in a grave: its ends and lips stand in front of him, so he is seen to be IN the road
    if (DOWN[e.state] && !CHOKE[e.state] && e.pit && e.pits.includes(e.pit)) still('pit_lip', sx + (e.pit.cx - e.x), e.pit.flip);
    const w = ptOf(e, F, 'wick'), q = ptOf(e, F, 'eye'), lit = e.p2 || e.lit;
    if (e.state === 'rise') still('grave_open', gx);
    // the candle on his hat; grave light once the bell has rung, and then the eye burns with it
    if (w && sy + w[1] < gy - 1) F.drawFrame(ctx, e, (lit ? 'soul_' : 'flame_') + ((e.t >> 2) % 3), sx + e.face * w[0], sy + w[1], e.face < 0);
    if (lit && !e.dying && q && sy + q[1] < gy - 1) {
      const x = Math.round(sx + e.face * q[0]) - 1, y = Math.round(sy + q[1]) - 1;
      ctx.fillStyle = '#4cb8b0'; ctx.fillRect(x - 1, y, 4, 2); ctx.fillStyle = (e.t >> 2) & 1 ? '#e8fff4' : '#9ae8d4'; ctx.fillRect(x, y, 2, 2);
    }
  },
};
// frames of the clips the module reads (tools/art/bosses/road.mjs: brace, braceBell, pitfall)
const BRACE_AT = 49, BELL_AT = 49, BRACE_FLICK = 5, BELL_RING = [5, 7], PIT_AT = 44;

function choose(e, F) {
  const p = F.p, dx = F.dx(e), d = Math.abs(dx), up = p.y < e.gy - 30, r = Math.random();
  e.rocked = false; e.hold = 0; e.spring = 0; e.stab = 0; e.hs = 0; if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  // a grave of his own between them: Straker across it (or down in it). Near enough, he chops at him across it (and
  // the lip gives way); beyond his reach he hops it, if there is road to land on
  const gap = pitAhead(e, d + 8), across = gap && (e.face > 0 ? p.x > gap.x0 - 4 : p.x < gap.x1 + 4);
  const land = gap ? (e.face > 0 ? gap.x1 + 22 : gap.x0 - 22) : 0, canHop = gap && land > LO && land < HI && !pitAt(e, land, 18);
  const atLip = gap && ahead(e, gap) < LIP - 6;
  let pick;
  const dug = e.dug; e.dug = 0;
  if (e.p2 && !across && (e.diveCd <= 0 || (dug && e.diveCd <= 180))) pick = 'sink';   // at any range: up out of his grave and straight back down
  else if (across && atLip && d < REACH + 40) pick = e.p2 ? (r < 0.35 ? 'chopUp' : r < 0.75 ? 'sweepUp' : canHop ? 'hopCrouch' : 'flingDig') : r < 0.8 ? 'chopUp' : 'sweepUp';
  else if (across && !atLip) pick = d < REACH + 70 && !canHop ? 'flingDig' : canHop && (e.p2 ? d > REACH + 30 || r < 0.5 : d > REACH + 90 && r < 0.4) ? 'hopCrouch' : 'walk';   // before the toll he walks up to the lip
  else if (up) pick = d < REACH && r < 0.4 ? 'chopUp' : 'flingDig';
  else if (d < 76) pick = r < 0.6 ? 'sweepUp' : 'chopUp';
  else if (d < REACH + 26) pick = r < 0.45 ? 'chopUp' : r < 0.75 ? 'sweepUp' : 'flingDig';
  else if (d < 260) pick = r < 0.55 ? 'flingDig' : 'walk';
  else pick = r < 0.35 ? 'flingDig' : 'walk';
  if (pick === 'walk' && gap && atLip) pick = canHop ? 'hopCrouch' : 'flingDig';
  const L = e.last; if (pick !== 'walk' && pick !== 'hopCrouch' && L.length >= 2 && L[0] === pick && L[1] === pick) pick = pick === 'chopUp' ? 'sweepUp' : pick === 'flingDig' ? (canHop ? 'hopCrouch' : 'chopUp') : 'chopUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  if (pick === 'sink') e.diveCd = 480;
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = 'flingDig';
  if (pick === 'hopCrouch') e.pit = gap;
  go(e, F, pick);
}
