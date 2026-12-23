// The Gatewarden (art: tools/art/bosses/hall.mjs, atlas boss_hall, and boss_hall_bare once the shield is thrown). The empty suit of gate-armour that kneels on the
// carpet of the Grand Entrance, between the chandeliers, the castle's bell on its tabard, on its tower shield, hung in
// the belfry on its sallet and, in bronze, on the end of its flail. Nothing is in it but soulfire. It stands when
// Straker walks onto the ground floor and fights him there alone: the hall's own dead keep off its ground while it
// stands (their places west of the stair are empty until it falls, and none come in from the edges).
//   the shield   while it waits, walks or winds up, a blow from in front rings off the shield (the shield alone
//                flashes; a jumping blow at the helm goes over it). It turns to him only once he has been behind it a
//                moment. The suit is a mass of iron: a man on his feet is put back out of it (only a slide goes under)
//   the plate    is empty: a blade on it only dents it (a third of the blow, a small grey figure, a dull clank and no
//                flash; a dent never takes the last of it). It goes home whole only where the suit is caught out:
//                overrun after the bash, or thrown back on its heels hauling the bell up after the toll. The fire is
//                what can be hurt, and the bell is the way to it
//   slam         the bell whirled round over the helm on its chain (the tell: the whirling bell itself strikes anyone
//                above it, on a chandelier or in the air; its last turn quickens), then brought over from behind and
//                down a long stride ahead. The bell lies on the carpet a long moment while it heaves on the chain
//   sweep        it drops low with the bell drawn back along the carpet behind it, then whips it round low, from a
//                stride behind it to well ahead: jump
//   bash         it sets itself behind the shield, the haft shouldered and the bell hung at its back (off the carpet:
//                only the sweep lays it down before it comes), then runs at him: go at once, and he outruns it (it
//                never bashes a man without the floor behind him), or slide under it. It stops, and the bell carries on
//                under and past it and comes down on the carpet a stride ahead: the suit overrun, the shield arm flung
//                wide, a staggered step. That moment the plate is whole AND the bell can be rung: cut, or ring. Close
//                in, the same set is short and the lunge behind it half a stride (the shove, never twice running):
//                back off at once, or slide under it; it ends the same way
//   the knock    (while it has the shield) it stands the shield on the carpet, swings the bell back over its shoulder and
//                into the back of it, twice: the shield rings, and each time a crest of cold fire runs off its foot along
//                the carpet. Jump them; or be behind it, where there is only its back. The bell never lies down for it,
//                so it does this wary of its bell as well
//   the wheel    (both hands on the haft) the bell drawn back at its shoulder, then taken right round it twice at the height
//                of a man's head while it walks him down: stoop under it (as the low sweep is jumped). It cannot stop
//                it: the bell drags it back on its heels, and the plate is whole (as after the toll)
//   at the wall  no bash at a man with no floor behind him and no shove at a man with his back to the wall: there the
//                slam is brought down where he stands, or close in, the bell at his feet. The wall is no refuge
//   in under its arms  its plate does not hurt to touch, but a man who stands in under it is answered: the bell at
//                his feet (the sweep), the shield and the shoulder driven through him (the shove), or, once it has
//                both hands on the haft, the haft brought down on him (the toll)
//   the gate barred (its prepared guard, src/bosses/responses.js): at rest it plants the shield and lays the haft
//                across its top like a door's bar (without the shield, the haft barred across its chest in both
//                fists): a blow from before it is turned; then the volley (the bell's clapper flung, or the second
//                toll), each piece of which his blade can strike down. A blow from behind breaks it. It starts
//                nothing of its own while it prepares one, and lets the volley fly before it moves again
//   THE KNELL    while the bell lies on the carpet before it, his blade can RING it: the bell hums (broken crescents of
//                sound stand over it). The empty suit rings with it: it shudders, the fire is shaken out through the
//                sight, and the armour is on its knee again, dark, as it knelt for a hundred years. The fire hangs
//                bare before it, a wisp of it back to the sight: every blow on the bare fire bites twice as deep, and
//                no shield turns it. Four blows, or a few seconds, and it pours back in and the suit stands (nothing
//                touches it while it shudders or rises). Then it is wary of its bell: its next three blows do not lay
//                it on the carpet (it sweeps, or comes in to sweep). Each blow on its back takes one off that
//                (round it with a slide): the plate there is only dented, but it unsettles it. Its bell brought down
//                on its own fallen shield (the second half) rings by itself
// At half its life the fire roars up out of the helm, it tears the shield off its arm and HURLS it at him (it turns end
// over end and comes down where he stood: be elsewhere) and takes the flail in both hands. No more shield; it is
// quicker, and its slam comes twice: the bell wrenched up out of the carpet, it turns on him and shuffles to bring the
// second down where he is now (move again). And:
//   toll         the haft in both hands, the hands going up first and the bell swung up before it and over to hang
//                down its back, then over and straight down before it. The bell stands mouth down where it struck
//                and the fire runs out of the suit DOWN THE CHAIN INTO IT (three seconds of it heaving on the haft):
//                the sight goes dark, the links light one by one, the lip glows and spits. Then it bursts out round
//                the lip (close: be away from the bell) and runs back up into the suit, and the bell stands humming
//   the knell, now   rung while the fire is in the bell (before it bursts), the knell shakes the fire out of the BELL,
//                caught and dazed: it hangs there to be cut, four blows, twice as deep, while the empty suit kneels,
//                and the suit rises with no wariness (it never saw the blade). Rung at any other time the fire shaken
//                out of the suit HUNTS: it draws off, sights along a line (the line shows), and flings itself high
//                (duck it or jump it) or low (jump it), as it likes, three times. A blade that meets it in flight or
//                spent strikes it down (twice as deep, as before), and it breaks away at once, untouchable until its
//                next line shows; struck three times it flees back into the suit
// Its numbers (depth 0; the hall is depth 5, where it has 2080 and strikes for 26): hp 520, atk 12, no contact. The
// slam and the toll bite 1.35 times, the sweep 1.3, the bash, the shove, the hurled shield and the darting fire 1.2, the
// whirl and the burst 1; its volley 1.1 (the hero of that depth, 95 life and 15 defence, a blade of 28 to 30: a slam
// takes 20 of him, a sweep 19, a bash 16, the whirl 11, a clapper he does not knock down 14; he dents the plate for 10,
// cuts the caught-out suit for 29, the bare fire for 58). The life is for the knell: four blows on the bare fire are
// worth about 230, eight or nine knells win it. Measured on the hero who stands to strike (two weapons), with bots
// kept 170 px off the walls: one who learns it wins in 69 to 84 s (six seeds, eight or nine knells, one or two of them
// caught out, two to four hunting it); one who misreads a tell dies in 29 to 68 s with it at a quarter to three fifths;
// one who only hits the plate dies in 14 s having dented it 1 to 2 hundredths.
// The box is 40 wide over the wider plate.
// Dying: the fire gutters and goes up out of the helm, the helm drops off and rolls, the plate comes down in a heap.
import { need } from '../assets.js';

const T = 16, LO = 6 * T, HI = 57 * T;                  // the ground floor, clear of the road door and the great stair
const PLATE = ['#171a2a', '#262c42', '#3a4660', '#566886', '#8094b0'], STONE = ['#201224', '#321c30', '#4a2a3c', '#683f48'];
const GILT = ['#a8721c', '#d9a633', '#f7d868'], SOUL = ['#1e7c86', '#4cb8b0', '#9ae8d4', '#e8fff4'];
const GUARD = { wake: 1, roar: 1, rise: 1, reel: 1 };    // nothing gets through while it stands up, howls, or the fire goes out of it and comes back
const BLOCK = { idle: 1, walk: 1, whirlUp: 1, whirl: 1, brace: 1, charge: 1, shove: 1, shoveRun: 1, sweepUp: 1, sweepHold: 1, knock: 1 };   // the shield is up
const A1 = 'boss_hall', A2 = 'boss_hall_bare';           // two atlases: with the shield, and without it (fetched as he wakes)
const FAST = { walk: 1, whirlUp: 1, whirl: 1, slam: 1, rip: 1, slamBack: 1, sweepUp: 1, sweep: 1, poundUp: 1, pound: 1, rise: 1, tollBack: 1 };
const HOLLOW = { slack: 1, hollow: 1 };                  // the suit with the fire out of it
const DMG = { whirl: 1, slam: 1.35, sweep: 1.3, bash: 1.2, hurl: 1.2, toll: 1.35, burst: 1, dart: 1.2, wave: 0.95, wheel: 1.15 };

const nm = (e, a) => (e.shield ? a : a + '2');           // every clip is keyed twice: with the shield, and without it
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 6 * T && z.y === 27 * T);
const slotsOf = (F) => { const z = zoneOf(F); return z ? (F.G.slots || []).filter((s) => s.zone === z && s.x > LO - 40 && s.x < HI + 40) : []; };
const CLIP = { shove: 'brace' };                         // states that play another's clip
const TOLLED = { reel: 1, slack: 1, hollow: 1, rise: 1 };   // after a toll these have the bell left standing where it struck (T); out of the overrun, reel brings the flung shield arm round (O)
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, (CLIP[state] || state) + (!TOLLED[state] ? '' : e.tolled && !e.shield ? 'T' : e.overrun && e.shield && state === 'reel' ? 'O' : '')), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n, cols = STONE) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, cols); };
const hit = (e, F, k) => Math.round(F.st(e).atk * DMG[k]);
// the bell lies on the carpet in these (state, frame)s: it can be rung. In the toll, before it bursts, the fire is in it
const lies = (e, fr) => (e.state === 'slam' && fr >= 3) || e.state === 'slamStuck' || (e.state === 'slamBack' && fr === 0) || (e.state === 'chargeEnd' && fr >= 1 && fr <= 3) || (e.state === 'pound' && fr === 2) || e.state === 'tollFill' || e.state === 'tollHum';
const standing = (e, fr) => (e.state === 'pound' && fr === 2) || e.state === 'tollFill' || e.state === 'tollHum';   // the toll's bell, mouth down
const caught = (e, fr) => (e.state === 'pound' && fr === 2) || e.state === 'tollFill';
// a blade on the empty plate only dents it (a third of the blow, a dull clank and no flash). It goes home whole only
// where the suit is caught out: overrun and spent after the bash (the bell on the carpet a stride ahead as well: cut the
// suit or ring the bell), or thrown back on its heels hauling the bell up after the toll
const SHARE = 1 / 3;
const open = (e) => (e.state === 'chargeEnd' && e.fr >= 1 && e.fr <= 3) || (e.state === 'tollBack' && e.fr <= 1);
const WARY = 3;                                           // blows it will not lay the bell down for, after a knell

function body(e, F) {
  const s = e.soul; if (s) { e.box = [s.x - 12, s.y - 38, 24, 38]; return; }
  const h = pt(e, F, 'helm'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 18, e.y - 140, 36, 140]; return; }
  const top = Math.min(e.y - 10, h[1] - 30), x0 = Math.min(h[0], hp[0]) - 16, x1 = Math.max(h[0], hp[0]) + 16, cx = (x0 + x1) / 2, hw = Math.max(20, (x1 - x0) / 2);   // from the hips to the helm, however far it leans
  e.box = [cx - hw, top, hw * 2, e.y - top];
}
// the suit is a mass of iron: a man on his feet is put back out of it each tick, to the side he came from (only a
// slide goes under it). It does not hurt to touch; it is simply there
function push(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying || e.soul || e.state === 'dormant' || e.state === 'wake') { e.pside = 0; return; }
  const x0 = b[0] - 6, x1 = b[0] + b[2] + 6, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY || p.state === 'slide') { if (!inX || p.state === 'slide') e.pside = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; const v = Math.min(s > 0 ? x1 - p.x : p.x - x0, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}
// the shield, torn off and hurled: it turns end over end and comes down where he stood
function hurl(e, F) {
  const p = F.p, h = pt(e, F, 'sh') || [e.x + e.face * 40, e.y - 96], fy = e.y, n = 44, tx = F.clamp(p.x, LO, HI);
  F.shoot(e, { x: h[0], y: h[1], vx: F.clamp((tx - h[0]) / n, -6.5, 6.5), vy: -3.4, g: 0.25, r: 15, life: 300, ghost: true, dmg: hit(e, F, 'hurl'), face: e.face, shield: true,
    think: (s) => { if (s.t % 9 === 1) F.sfx('swing'); if (s.y >= fy - 12 && s.vy > 0) { s.dead = true; e.shx = F.clamp(s.x, LO, HI); e.shf = s.face; F.sfx('thud'); F.sfx('deny'); F.shake(5); dust(F, s.x, fy, 8, PLATE); } },
    draw: (ctx, s, sx, sy) => { const i = Math.floor(s.t / 3) % 8, hw = Math.round(8 + Math.min(1, s.t / n) * 12), gx = Math.round(sx + (tx - s.x)), gy = Math.round(sy + (fy - s.y));
      ctx.fillStyle = '#120a16'; for (let j = 0; j < 3; j++) for (let k = -hw + j * 2; k < hw - j * 2; k++) if (((k + j) & 1) === 0) ctx.fillRect(gx + k, gy - 1 - j, 1, 1);   // where it will come down
      F.drawFrame(ctx, e, 'shieldfly_' + i, sx, sy, s.face < 0, null); } });
}
// the knock: a crest of cold fire off the foot of the ringing shield, along the carpet till it is spent: jump it
function wave(e, F, i) {
  const q = pt(e, F, 'sh') || [e.x + e.face * 44, e.y - 60], x = q[0] + e.face * 14, d = e.face;
  F.sfx(i ? 'toll' : 'clang'); F.sfx('cast'); F.shake(4); F.spawnFx('spark', q[0] + d * 10, q[1]); dust(F, x, e.y, 3); F.debris(x, e.y - 8, 5, SOUL);
  F.shoot(e, { x, y: e.y - 9, vx: d * 3.1, r: 9, life: 84, ghost: true, dmg: hit(e, F, 'wave'), q: 0,
    think: (s) => { if (s.t % 6 === 1) F.debris(s.x - d * 12, e.y - 3, 1, SOUL); if (s.x < LO - 20 || s.x > HI + 20) s.dead = true; },
    draw: (ctx, s, sx, sy) => { if (s.t < 74 || (s.t & 2)) F.drawFrame(ctx, e, 'wave_' + ((s.t >> 2) % 3), sx, sy + 9, d < 0, null); } });
}
// the bell rung under it: the fire is shaken out (of the bell itself, if the toll had driven it in there)
function knell(e, F, q, inBell) {
  F.sfx('toll'); F.sfx('deny'); F.shake(inBell ? 8 : 6); F.freeze(inBell ? 8 : 6); F.debris(q[0], q[1], 8, GILT); F.spawnFx('spark', q[0], q[1] - 6);
  if (inBell) { F.debris(q[0], e.y - 10, 10, SOUL); F.spawnFx('burst', q[0], e.y - 16); }
  e.ring = { x: q[0], y: e.y - 12, t: 0 }; e.second = 0; e.harmless = true; e.inBell = inBell ? { x: q[0], y: e.y } : null; e.tolled = standing(e, F.frame(e)); e.overrun = e.state === 'chargeEnd'; go(e, F, 'reel');
}
// the fire by itself. Dazed, it hangs before the kneeling suit (or where the bell shook it out); after the roar it hunts
function soulThink(e, F) {
  const s = e.soul, p = F.p, atk = hit(e, F, 'dart'); s.t++; s.k++;
  const to = (x, y, k) => { s.x += (x - s.x) * k; s.y += (y - s.y) * k; };
  if (s.hurt > 0) { s.hurt--; s.x = F.clamp(s.x + s.kx, LO, HI); s.kx *= 0.8; }
  if (s.t % 7 === 0) F.debris(s.x, s.y - 30, 1, SOUL);
  switch (s.mode) {
    case 'out': to(s.hx, s.hy, 0.14); if (s.k > 18) { s.mode = e.p2 && !s.dazed ? 'aim' : 'hang'; s.k = 0; s.n = 0; } break;
    case 'hang':   // dazed: it hangs and gutters, and can be cut
      to(s.hx, s.hy + Math.sin(s.t * 0.13) * 3, 0.2);
      if (s.hits >= s.max || s.k > 170) { s.mode = 'back'; s.k = 0; }
      break;
    case 'aim': {  // it draws off to his far side or its own, sights along a line and holds (and after a cut it breaks away so)
      // high or low as it likes (never three the same running); untouchable while it draws off, until its line shows
      if (s.k === 1) { const L = s.lows || (s.lows = []); s.low = L.length >= 2 && L[0] === L[1] ? !L[0] : Math.random() < 0.5; L.unshift(s.low); L.length = Math.min(L.length, 2); s.side = Math.sign(s.x - p.x) || -e.face; const ax = F.clamp(p.x + s.side * 120, LO + 10, HI - 10); s.ax = ax; s.ay = e.y - (s.low ? 2 : 38); s.side = Math.sign(ax - p.x) || s.side; }
      to(s.ax, s.ay, 0.16);
      if (s.k === 10) { s.dir = -s.side; s.tx = F.clamp(p.x + s.dir * 54, LO, HI); F.rune(s.ax, s.ay - 18, 20, { to: [s.tx, s.ay - 18] }); F.sfx('cast'); }   // it spends itself a little past him: turn on it
      if (s.k > 30) { s.mode = 'dart'; s.k = 0; F.sfx('dash'); }
      break;
    }
    case 'dart':   // flung down the line: a blade that meets it strikes it down (the core's own blow on its box)
      s.x += s.dir * 6.4; if (s.k % 3 === 0) F.debris(s.x - s.dir * 14, s.y - 18, 1, SOUL);
      if (!s.hurt) strikeW(e, F, [s.x - 12, s.y - 30, 24, 24], atk);
      if ((s.x - s.tx) * s.dir >= 0 || s.x <= LO || s.x >= HI || s.k > 70) { s.mode = 'rest'; s.k = 0; }
      break;
    case 'rest':   // spent a moment: the opening to cut it
      to(s.x, e.y - 30 + Math.sin(s.t * 0.2) * 2, 0.2);
      if (s.k > 32) { s.n++; s.k = 0; s.mode = s.n >= 3 || s.hits >= 3 ? 'back' : 'aim'; }
      break;
    case 'back': { // it pours back into the helm
      const q = pt(e, F, 'eye') || [e.x, e.y - 70]; to(q[0], q[1] + 20, 0.18);
      if (s.k > 20) { e.soul = null; go(e, F, 'rise'); F.sfx('rise'); F.sfx('cast'); F.shake(3); }
      break;
    }
  }
}

// the belfry off its helm: up, over, and down behind it, ringing as it lands; it rolls, and lies there
function belfry(e, F) {
  const b = e.bf; b.t++; if (b.still) return; b.vy += 0.3; b.x = F.clamp(b.x + b.vx, LO, HI); b.y += b.vy; b.r += b.vx * 0.9;
  if (b.y >= e.y - 9) { b.y = e.y - 9; if (b.vy > 1.4) { b.vy *= -0.42; b.vx *= 0.7; F.sfx('clang'); F.debris(b.x, e.y - 4, 4, GILT); } else { b.vy = 0; b.vx *= 0.9; if (Math.abs(b.vx) < 0.08) { b.vx = 0; if (b.t % 4 === 0) { const i = ((Math.round(b.r / 9) % 8) + 8) % 8; if (i % 4 === 2) b.still = true; else b.r = (Math.round(b.r / 9) + (i % 4 < 2 && i % 4 !== 0 || i === 0 ? 1 : -1)) * 9; } } } }   // (it topples on to its side, and lies)
}

export default {
  area: 'hall', id: 'hall', name: 'The Gatewarden',
  hp: 450, atk: 12, def: 0, xp: 90, gold: [6, 12], w: 20, h: 140, armour: true, touch: 0, weak: ['crush', 'storm'], bloodless: true, bits: PLATE,
  field: { room: 'hall', x0: 14, x1: 57, x: 32.5, y: 27 },

  init(e, F) {
    e.atlas = A1; need(A2); e.state = 'dormant'; e.anim = 'dormant'; e.face = -1; e.shield = true; e.harmless = true; e.k = 0; e.p2 = false; e.last = []; e.behind = 0; e.block = 0; e.soul = null; e.ring = null;
    // the hall's dead keep off its ground while it stands: the places the room gave them west of the stair are empty
    // (whoever stood there is gone before he sees the floor), and stay so until it falls
    for (const s of slotsOf(F)) { if (s.e) { s.e.dead = true; s.e = null; } s.armed = false; s.wait = -1e9; s.warden = true; }
  },

  think(e, F) {
    const p = F.p, z = zoneOf(F);
    if (z) z.timer = Math.max(z.timer, 9999);            // and none come in from the edges
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.block > 0) e.block--; if (e.backT > 0) e.backT--; if (e.ring && ++e.ring.t > 15) e.ring = null;
    // the gate barred (src/bosses/responses.js) turned the blow: the guard takes it, not the plate
    const q0 = e.counterArt; if (q0 && q0.blocked === q0.age && e.flash === 6) e.flash = 0;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.fr = fr;
    // it turns to him only once he has been behind it a moment (so getting round it is worth something)
    const turn = () => { const s = Math.sign(p.x - e.x); if (s && s !== e.face) { if (++e.behind > (e.p2 ? 10 : 22)) { e.face = s; e.behind = 0; } } else e.behind = 0; };
    // the knell: his blade on the bell while it lies on the carpet
    if (lies(e, fr)) { const q = pt(e, F, 'fh'), ab = F.atkBox(); if (q && ab && F.overlap(ab, [q[0] - 16, e.y - 36, 32, 36])) { knell(e, F, q, caught(e, fr)); body(e, F); return; } }
    switch (e.state) {
      case 'dormant': go(e, F, 'wake'); F.sfx('rise'); F.shake(3); break;
      case 'wake': if (first && fr === 1) F.sfx('cast'); if (first && fr === 3) { F.sfx('thud'); F.shake(4); dust(F, e.x, e.y, 0); } if (fin) { e.harmless = false; go(e, F, 'idle', 24); } break;
      case 'idle': {
        turn();
        // the gate barred: while it readies a volley it starts nothing else, and once the volley is loosed it lets it
        // fly before it moves again (no blow of its own lands while its tokens are on their way to him)
        const q = e.counterArt; if (q && !q.fired && !q.cancelled) { e.cd = Math.max(e.cd, 2); break; }
        if ((F.G.foeShots || []).some((s) => s.from === e && s.token && !s.dead && s.t < 46)) { e.cd = Math.max(e.cd, 2); break; }
        if (e.cd <= 0) choose(e, F);
        break;
      }
      case 'walk': {
        turn(); const d = Math.abs(F.dx(e)), sp = (e.p2 ? 0.81 : 0.6), nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(1); }
        if (d < (e.closeTo || 140) || e.k > 120 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the knock: the bell into the back of the standing shield, twice, and the fire along the carpet
      case 'knock':
        if (first && (fr === 0 || fr === 4)) F.sfx('swing');
        if (first && (fr === 2 || fr === 5)) wave(e, F, fr === 5);
        if (fin) go(e, F, 'idle', 26);
        break;
      // ---- the wheel: the bell right round it, twice, at a man's head: stoop under it
      case 'wheelUp': if (e.k === 1) { F.sfx('candle'); const s = Math.sign(p.x - e.x); if (s) e.face = s; } if (fin) { go(e, F, 'wheel'); F.sfx('swingHeavy'); } break;
      case 'wheel': {   // (a stooping man is under it by a hand; a standing one is not)
        const nx = e.x + e.face * 1.15; if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx;
        if (e.k % 24 === 12) { F.sfx('swingHeavy'); dust(F, e.x + e.face * 40, e.y, 0); }
        const q = pt(e, F, 'fh'); if (q && Math.abs(q[0] - e.x) > 20) { const a = Math.min(e.x, q[0] - 16), b = Math.max(e.x, q[0] + 16); strikeW(e, F, [a, e.y - 84, b - a, 46], hit(e, F, 'wheel')); }
        if (e.k >= 48) { go(e, F, 'tollBack'); F.sfx('step'); }
        break;
      }
      // ---- the whirl and the slam
      case 'whirlUp': if (fin) go(e, F, 'whirl'); break;
      case 'whirl': {
        turn(); if (e.k % 12 === 1) F.sfx('swing');
        // its last turn quickens, and it is brought over from the back of the circle (the frame the slam starts from)
        // (frame 7, the slam's exit phase, always stands its whole three ticks: held there, never skipped by the quickening)
        const lim = e.p2 ? 30 : 40; e.f7 = fr === 7 ? (e.f7 || 0) + 1 : 0;
        if (e.k > lim - 10 && fr !== 7) e.at += 0.4;
        if (e.k > lim && fr === 7) { if (e.f7 > 3) { go(e, F, 'slam'); F.sfx('swingHeavy'); break; } const an = F.an(e); if (an) { const T7 = an.dur.reduce((n, v) => n + v, 0); e.at = Math.min(e.at, Math.floor(e.at / T7) * T7 + T7 - 1.5); } }
        const q = pt(e, F, 'fh'); if (q) strikeW(e, F, [q[0] - 13, q[1] - 12, 26, 24], hit(e, F, 'whirl'));   // the whirling bell is no place to be
        break;
      }
      case 'rip': {   // the second slam is aimed again: it wrenches the bell up, turns to him and shuffles to bring it down on him
        if (first && fr === 0) { F.sfx('swingHeavy'); dust(F, e.x + e.face * 120, e.y, 3); }
        if (e.k === 1) { const s = Math.sign(p.x - e.x); if (s && s !== e.face && Math.abs(p.x - e.x) > 20) e.face = s; e.ripTo = F.clamp(p.x - e.face * 120, LO, HI); }
        const dx = F.clamp(e.ripTo - e.x, -3.5, 3.5); if (Math.abs(dx) > 0.5 && !F.wallAt(e.x + dx, e.y, 18, 40)) e.x = F.clamp(e.x + dx, LO, HI);
        if (fin) { go(e, F, 'slam'); e.second = 1; }
        break;
      }
      case 'slam': {
        const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'), dmg = hit(e, F, 'slam');
        if (fr === 1 && h && q) strikeW(e, F, segBox(h, q, 10), dmg);
        if (fr === 2 && q) strikeW(e, F, [q[0] - 24, e.y - 44, 48, 44], dmg);
        if (fr === 2 && first && q) { F.sfx('thud'); F.sfx('door'); F.shake(7); F.freeze(2); dust(F, q[0], e.y, 8); F.debris(q[0], e.y - 6, 4, GILT);
          // brought down on its own fallen shield, the bell rings itself
          if (e.shx !== undefined && Math.abs(q[0] - e.shx) < 44) { e.shx = F.clamp(e.shx + e.face * 10, LO, HI); knell(e, F, q, false); body(e, F); return; } }
        if (fin) { if (e.p2 && !e.second) go(e, F, 'rip'); else { e.second = 0; go(e, F, 'slamStuck'); } }
        break;
      }
      case 'slamStuck': if (e.k > (e.p2 ? 34 : 56)) { go(e, F, 'slamBack'); F.sfx('step'); } break;
      case 'slamBack': if (first && fr === 0) dust(F, (pt(e, F, 'fh') || [e.x])[0], e.y, 2); if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      // ---- the low sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 24)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-90, -24, 208, 24], hit(e, F, 'sweep'));   // low along the carpet, a stride behind it to well ahead: jump it (the bell rising out of it after is spent)
        if (first && fr === 0) dust(F, e.x + e.face * 40, e.y, 3);
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24);
        break;
      // ---- the shield bash
      case 'brace': if (e.k === 1) F.sfx('candle'); if (e.k > 30) { go(e, F, 'charge'); e.run = 0; F.sfx('dash'); } break;
      case 'charge': {
        const sp = 3.2, nx = e.x + e.face * sp; e.run += sp;
        if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx; else e.run = 999;
        if (first && (fr & 1) === 0) { F.sfx('step'); F.shake(2); dust(F, e.x - e.face * 10, e.y, 0); }
        if (e.run > 150) { go(e, F, 'chargeEnd'); dust(F, e.x + e.face * 26, e.y, 4); F.sfx('step'); break; }
        const s = pt(e, F, 'sh'); if (s && strikeW(e, F, [s[0] - 20, e.y - 118, 40, 118], hit(e, F, 'bash'))) e.run = 999;
        break;
      }
      case 'chargeEnd': if (fin) go(e, F, 'idle', 18); break;
      // ---- the shove: at close quarters the same set behind the shield, short, and a lunge of a stride behind it
      case 'shove': if (e.k === 1) F.sfx('candle'); if (e.k > (e.p2 ? 14 : 22)) { e.state = 'shoveRun'; F.anim(e, nm(e, 'charge'), true); e.k = 0; e.run = 0; F.sfx('dash'); } break;
      case 'shoveRun': {
        if (e.run > 28) { go(e, F, 'chargeEnd'); dust(F, e.x + e.face * 26, e.y, 3); F.sfx('step'); break; }
        const sp = 3.6, nx = e.x + e.face * sp; e.run += sp;
        if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx; else e.run = 999;
        if (e.k === 1) { F.sfx('step'); F.shake(2); dust(F, e.x - e.face * 10, e.y, 0); }
        const s = pt(e, F, 'sh'); if (s && strikeW(e, F, segBox([e.x + e.face * 4, e.y - 118], [s[0] + e.face * 12, e.y], 0), hit(e, F, 'bash'))) e.run = 999;   // the shield and the shoulder behind it: a man in under its guard too
        break;
      }
      // ---- half its life: the fire roars and it hurls the shield
      case 'roar':
        if (first && fr === 1) { F.sfx('cast'); F.sfx('groan'); F.shake(6); F.freeze(4); F.debris(e.x, e.y - 150, 8, SOUL); need(A2); const q = pt(e, F, 'helm') || [e.x, e.y - 110]; e.bf = { x: q[0], y: q[1] - 34, vx: -e.face * 1.7, vy: -6.2, r: 0, t: 0 }; F.sfx('clang'); }   // and the belfry is blown off its crown
        if (first && fr === 3 && e.shield) { hurl(e, F); e.shield = false; F.sfx('swingHeavy'); F.shake(3); }
        if (fin && !need(A2)) { e.at -= 1; break; }
        if (fin) { e.atlas = A2; e.shield = false; e.p2 = true; e.wantP2 = false; go(e, F, 'idle', 8); }
        break;
      // ---- the toll: down on the carpet, the fire down the chain into the bell, the burst, the humming bell
      case 'poundUp': if (fin) go(e, F, 'poundHold'); break;
      case 'poundHold': if (e.k % 8 === 1) F.sfx('candle'); if (e.k > 18) { go(e, F, 'pound'); F.sfx('swingHeavy'); } break;
      case 'pound': {
        const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'), dmg = hit(e, F, 'toll');
        if (fr === 0 && h && q) strikeW(e, F, segBox(h, q, 10), dmg);
        if (fr === 1 && q) { strikeW(e, F, [q[0] - 22, e.y - 46, 44, 46], dmg); if (h) { strikeW(e, F, segBox(h, q, 8), dmg); strikeW(e, F, segBox([e.x + e.face * 6, e.y], [h[0] + e.face * 6, h[1] - 6], 0), dmg); } }   // and the arms and haft come down on a man in under them
        if (fr === 1 && first && q) { F.sfx('toll'); F.sfx('thud'); F.shake(8); F.freeze(3); dust(F, q[0], e.y, 10); e.ring = { x: q[0], y: e.y - 12, t: 0 }; }
        if (fin) { go(e, F, 'tollFill'); F.sfx('cast'); }
        break;
      }
      case 'tollFill': {   // the sight darkens and the links light: the fire is going down into the bell
        const q = pt(e, F, 'fh'); if (q && e.k % 5 === 0) F.debris(q[0] + F.rnd(-12, 12), e.y - 4, 1, SOUL);
        if (first) F.sfx('candle');
        if (fin) { go(e, F, 'tollBurst'); e.bx = q ? q[0] : e.x + e.face * 66; F.sfx('cast'); F.sfx('door'); F.shake(6); F.debris(e.bx, e.y - 12, 10, SOUL); }
        break;
      }
      case 'tollBurst':    // out round the lip, close: then back up the chain into the suit
        if (e.k <= 9) strikeW(e, F, [e.bx - 34, e.y - 24, 68, 24], hit(e, F, 'burst'));
        if (fin) go(e, F, 'tollHum');
        break;
      case 'tollHum': if (e.k > (e.p2 ? 40 : 46)) { go(e, F, 'tollBack'); F.sfx('step'); } break;
      case 'tollBack': if (fin) go(e, F, 'idle', 14); break;
      // ---- the knell: the suit shudders, the fire leaves it, it kneels empty until the fire comes back
      case 'reel':
        if (first && fr === 1) { F.sfx('groan'); F.debris(e.x + e.face * 20, e.y - 120, 6, SOUL); }
        if (fin) {
          const b = e.inBell, q = b ? [b.x, b.y - 30] : pt(e, F, 'eye') || [e.x, e.y - 110];
          e.soul = { x: q[0], y: b ? b.y - 10 : q[1] + 20, hx: b ? F.clamp(b.x + e.face * 18, LO, HI) : F.clamp(e.x + e.face * 80, LO, HI), hy: e.y - 26, mode: 'out', t: 0, k: 0, hits: 0, hurt: 0, kx: 0, n: 0, dazed: !!b, max: 4 };
          e.caughtOut = !!b; e.inBell = null; e.harmless = true; go(e, F, 'slack'); F.sfx('cast');
        }
        break;
      case 'slack': if (first && fr === 2) { F.sfx('thud'); F.shake(4); dust(F, e.x, e.y, 4, PLATE); } if (fin) go(e, F, 'hollow'); break;
      case 'hollow': break;
      case 'rise': if (first && fr === 2) { F.sfx('step'); F.shake(2); } if (fin) { e.harmless = false; e.wary = e.caughtOut ? 0 : WARY; e.caughtOut = false; e.tolled = false; e.overrun = false; go(e, F, 'idle', e.p2 ? 6 : 12); } break;   // wary of its bell a while (not after it was caught in the bell: it never saw the blade)
    }
    if (e.bf) belfry(e, F);
    if (e.soul) soulThink(e, F);
    body(e, F); push(e, F);
  },

  // what a blow that gets through does: twice as deep on the bare fire, whole while it is caught out, else the plate's share
  incoming(e, dmg) { return e.soul ? dmg * 2 : open(e) ? dmg : Math.max(1, Math.round(dmg * SHARE)); },

  hit(e, dmg, a, F) {
    const p = F.p, s = e.soul;
    // a blow that does not get through does not light him (the core flashes whatever it touched before asking)
    if (GUARD[e.state]) { e.flash = 0; return false; }
    if (s) {   // the bare fire: no plate, no shield; every blow bites twice as deep
      if (s.mode === 'back' || s.mode === 'out' || (s.mode === 'aim' && s.k < 10)) { e.flash = 0; return false; }
      s.hits++; s.hurt = 10; s.kx = (Math.sign(s.x - p.x) || 1) * 3; F.debris(s.x, s.y - 20, 5, SOUL);
      // the hunting fire, cut, breaks away at once and draws off to sight again (one cut a dart, not three)
      if (e.p2 && !s.dazed) { s.mode = s.hits >= 3 ? 'back' : 'aim'; s.k = 0; F.freeze(4); F.shake(3); }
      if (!e.p2 && dmg < e.hpMax && e.hp - dmg <= 0) e.hp = dmg + 1;      // it always throws its shield before it falls
      if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
      return true;
    }
    if (HOLLOW[e.state]) { e.flash = 0; return false; }
    // a blade on the bell lying on the carpet rings it (think): it does not dent the plate behind it in the same stroke
    if (lies(e, F.frame(e))) { const q = pt(e, F, 'fh'), ab = F.atkBox(); if (q && ab && F.overlap(ab, [q[0] - 16, e.y - 36, 32, 36])) { e.flash = 0; return false; } }
    // the shield turns it: the shield alone flashes (its own frame laid over him, src: tools/art/bosses/hall.mjs <frame>s)
    if (e.shield && BLOCK[e.state] && Math.sign(p.x - e.x) === e.face && p.y > e.y - 46) { e.block = 7; e.flash = 0; const q = pt(e, F, 'sh'); if (q) F.spawnFx('spark', q[0] + e.face * 14, q[1] - 10); return false; }
    if (!e.p2 && dmg < e.hpMax && e.hp - dmg <= 0) e.hp = dmg + 1;
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    // a dent: the plate does not light and the blade does not bite. It takes its third (a small grey figure), it clanks
    // dull and a chip of plate flies; it never takes the last of it (only the fire or the caught-out suit can). One on
    // its back (round the shield, behind its arms) unsettles it: it is the less wary of its bell by a blow
    if (!open(e) && !a.quiet) {
      const b = e.box || [e.x - 18, e.y - 140, 36, 140], sd = Math.sign(p.x - e.x) || -e.face, x = sd > 0 ? b[0] + b[2] : b[0], y = F.clamp(p.y - 30, b[1] + 6, b[1] + b[3] - 6);
      e.hp = Math.max(1, e.hp - dmg); e.flash = 0; F.number(e.x, b[1] - 8, dmg, '#8f98b5'); F.debris(x, y, 2, PLATE); F.sfx('clank');
      if (sd !== e.face && e.wary > 0 && !e.backT) { e.wary--; e.backT = 16; F.debris(e.x - e.face * 10, e.y - 90, 3, PLATE); }
      return false;
    }
    return true;
  },

  die(e, F) {
    const knelt = HOLLOW[e.state] || !!e.soul, s = e.soul;
    if (e.shield) { e.shield = false; e.shx = F.clamp(e.x + e.face * 46, LO, HI); e.shf = e.face; }
    if (need(A2)) e.atlas = A2; e.soul = null; e.ring = null; e.inBell = null; F.anim(e, 'death2', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    if (knelt) { const an = F.an(e); if (an) { e.at = an.dur.slice(0, 4).reduce((n, d) => n + d, 0); e.lf = 3; } if (s) { F.spawnFx('burst', s.x, s.y - 18); F.debris(s.x, s.y - 18, 10, SOUL); } }   // already on its knee: the fire dies where it hangs
    for (const q of F.G.foeShots || []) if (q.from === e) { if (q.shield && !q.dead) { e.shx = F.clamp(q.x, LO, HI); e.shf = q.face; } q.dead = true; }   // a shield still in the air comes down where it is
    const z = zoneOf(F); if (z) z.timer = 240;
    for (const q of F.G.slots || []) if (q.warden && !q.e) { q.armed = false; q.wait = 0; q.warden = false; }   // the hall's dead come back to their places, out of his sight
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) { F.sfx('thud'); dust(F, e.x + e.face * 58, e.y, 3); }
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); dust(F, e.x, e.y, 4, PLATE); }
    if (first && fr === 4) { const q = pt(e, F, 'eye') || [e.x, e.y - 60]; e.ash = { x: q[0], y: q[1] + 16, t: 0 }; F.sfx('cast'); }   // the fire goes up out of it
    if (first && fr === 5) { const q = pt(e, F, 'helm') || [e.x, e.y - 60]; e.hx = q[0] + e.face * 10; e.hy = q[1] - 10; e.hvx = e.face * 2.2; e.hvy = -1.6; e.hr = 0; F.sfx('hit'); }
    if (first && fr >= 6) { F.sfx('thud'); F.sfx('hit'); F.shake(fr === 6 ? 6 : 3); dust(F, e.x + e.face * (fr - 6) * 14, e.y, 6, PLATE); }
    if (e.ash) { const g = e.ash; g.t++; g.y -= 1.1; if (g.t % 4 === 0) F.debris(g.x, g.y - 20, 1, SOUL); if (g.t > 34) { F.debris(g.x, g.y - 16, 10, SOUL); e.ash = null; } }
    if (e.hx !== undefined) {   // the helm: it drops, bounces once and rolls
      e.hvy += 0.3; e.hy += e.hvy; if (e.hy >= e.y - 13) { e.hy = e.y - 13; if (e.hvy > 1.6) { e.hvy *= -0.4; F.sfx('hit'); } else e.hvy = 0; e.hvx *= 0.965; }
      if (Math.abs(e.hvx) > 0.06) { e.hx = F.clamp(e.hx + e.hvx, LO, HI); e.hr += Math.abs(e.hvx); }
    }
    if (F.done(e)) { for (let i = 0; i < 3; i++) dust(F, e.x + e.face * (i * 24 - 10), e.y, 8, PLATE); F.spawnFx('burst', e.x + e.face * 20, e.y - 16); F.debris(e.x + e.face * 20, e.y - 20, 8, GILT); F.sfx('squelch'); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0, tint) => F.drawFrame(ctx, e, n, x, y, flip, tint), s = e.soul, t = e.t || 0;
    if (e.shx !== undefined) still('shield_down', sx + (e.shx - e.x), sy, e.shf < 0, null);
    if (e.bf) still('belfry_' + (((Math.floor(e.bf.r / 9) % 8) + 8) % 8), sx + Math.round(e.bf.x - e.x), sy + Math.round(e.bf.y - e.y), false, null);
    // the suit: with the fire out of it, a blow on the fire does not light the plate
    F.drawAnim(ctx, e, sx, sy, e.anim, s || HOLLOW[e.state] ? null : undefined);
    // a blow has rung off the shield: the part of the shield this frame shows flashes, and nothing else
    if (e.shield && e.block > 0) { const d = F.displayFrame(e), an = F.an(e), name = d && d.track ? d.track.frames[d.i] : an && an.frames[F.frame(e)]; if (name) still(name + 's', sx, sy, e.face < 0, e.block > 3 ? 'hit1' : 'hit2'); }
    // the bell on the carpet hums: it can be rung (a few broken strokes of sound thrown off its lip along the carpet,
    // longer on its mouth's side). None while the fire runs down into it: the lit links and the lip carry that
    const fill = e.state === 'tollFill' || (e.state === 'pound' && F.frame(e) === 2);
    if (!e.dying && !fill && lies(e, F.frame(e))) { const an = F.an(e), q = an && an.pt && an.pt.fh && an.pt.fh[F.frame(e)]; if (q) still('hum_' + ((t >> 3) % 3), Math.round(sx + e.face * q[0]), sy, e.face < 0, null); }
    // the toll's fire bursting out round the lip of the standing bell
    if (e.state === 'tollBurst' && !e.dying) still('burst_' + Math.min(2, Math.floor(e.k / 4)), sx + (e.bx - e.x), sy, false, null);
    // the rings of sound off a struck bell
    if (e.ring && e.state !== 'tollFill') { const r = e.ring; still('knell_' + Math.min(2, Math.floor(r.t / 5)), sx + (r.x - e.x), sy, e.face < 0, null); }
    // the fire out of the suit
    if (s) { const x = sx + (s.x - e.x), y = sy + (s.y - e.y);
      if (s.mode === 'dart') still('dart_' + ((t >> 2) & 1), x, y - 18, s.dir < 0);
      else if (s.mode === 'aim' && s.k > 10 && (t & 2)) still('soul_' + ((t >> 1) & 3), x - (s.dir || 0) * 3, y, s.dir < 0, 'hit1');   // drawn off and bright: about to fly
      else still('soul_' + ((t >> 3) & 3), x, y, (s.dir || e.face) < 0);
      // while it hangs out of the suit a wisp of it trails back to the sight it came out of
      if (s.mode === 'hang' || s.mode === 'rest') { const q = pt(e, F, 'eye'); if (q) for (let i = 1; i <= 3; i++) { const u = i / 4 + ((t >> 2) % 4) * 0.02, wx = s.x + (q[0] - s.x) * u, wy = s.y - 34 + (q[1] - s.y + 34) * u + Math.sin(t * 0.15 + i * 2) * 3;
        still('wisp_' + ((i + (t >> 3)) % 3), sx + Math.round(wx - e.x), sy + Math.round(wy - e.y), false, null); } } }
    if (e.ash && (e.ash.t < 22 || (t & 2))) still('soul_' + ((t >> 2) & 3), sx + (e.ash.x - e.x), sy + (e.ash.y - e.y), false, null);   // it gutters as it goes
    if (e.hx !== undefined && e.dying) still('helm_' + (((Math.floor(e.hr / 9) * (e.hvx < 0 || e.face < 0 ? -1 : 1)) % 8 + 8) % 8), sx + (e.hx - e.x), sy + (e.hy - e.y), false, null);
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random(), up = p.y < e.y - 60;
  if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  const ahead = Math.sign(F.dx(e)) === e.face, room = F.dx(e) > 0 ? HI - p.x : p.x - LO, wary = e.wary > 0, L = e.last, over = up && d < 110;
  let pick;
  if (over) pick = 'whirlUp';                             // overhead, on a chandelier: the whirl reaches him
  else if (d < 40) pick = r < 0.62 || (!e.p2 && !ahead) ? 'sweepUp' : e.p2 ? 'poundUp' : 'shove';   // in under its arms: the bell at his feet (jump), or the shield driven through him (back off), or the haft brought down on him
  else if (d < 86) pick = e.p2 ? (r < 0.55 ? 'sweepUp' : 'poundUp') : ahead ? (r < 0.55 ? 'sweepUp' : 'shove') : r < 0.6 ? 'sweepUp' : 'whirlUp';
  else if (d < 180) pick = e.p2 ? (r < 0.45 ? 'whirlUp' : r < 0.8 ? 'poundUp' : 'sweepUp') : (r < 0.5 ? 'whirlUp' : r < 0.8 ? 'brace' : 'sweepUp');
  else if (d < 330) pick = e.p2 ? (r < 0.35 ? 'poundUp' : 'walk') : (r < 0.45 ? 'brace' : 'walk');
  else pick = 'walk';
  // the wheel, when he is near enough to be walked down; the knock, when he stands off before it (the bell lies down for neither)
  if (e.p2 && !over && d < 170 && L[0] !== 'wheelUp' && Math.random() < 0.26) pick = 'wheelUp';
  if (!e.p2 && ahead && !up && d > 80 && d < 300 && L[0] !== 'knock' && Math.random() < (wary ? 0.45 : 0.24)) pick = 'knock';
  if (!e.opened && !e.p2 && d >= 40 && pick !== 'walk') pick = 'whirlUp';   // its first blow is the slam: the bell is laid down to be rung at once
  // just rung, it is wary of its bell: for its next three blows it lays the bell on the carpet neither in the slam, the
  // toll nor the bash's end (unless he is up over it, where only the whirl reaches): it sweeps, or comes in to sweep
  const layer = (k) => k === 'whirlUp' || k === 'poundUp' || k === 'brace';
  if (wary && !over && layer(pick)) pick = d < 120 ? 'sweepUp' : 'walk';
  // never the same blow three times running (unless, wary, the sweep is all it has), and never the shove twice
  if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'sweepUp' ? (wary ? (d < 86 && !e.p2 && ahead && room >= 56 ? 'shove' : 'sweepUp') : d < 40 ? (e.p2 ? 'poundUp' : ahead ? 'shove' : 'whirlUp') : 'whirlUp') : 'sweepUp';
  if (pick === 'shove' && L[0] === 'shove') pick = 'sweepUp';
  // at the wall: no bash at a man without the floor behind him to get out of its way (he outruns it if he goes at once),
  // and no shove at a man with his back to the wall (he could not back off out of its reach). Its answer there is the
  // slam, brought down where he stands (the wall is no refuge), or close in, the bell at his feet
  if (pick === 'brace' && room < 150) pick = d < 86 ? 'sweepUp' : 'whirlUp';
  if (pick === 'shove' && room < 56) pick = 'sweepUp';
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = wary ? 'sweepUp' : 'whirlUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); if (wary) e.wary--; e.opened = true; }   // only a blow begun counts against the wariness
  e.closeTo = pick === 'walk' && wary && d < 200 ? 100 : 140;   // wary, it comes in close enough to sweep
  go(e, F, pick);
}
