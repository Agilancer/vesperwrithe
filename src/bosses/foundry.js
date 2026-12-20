// The boss of foundry: The Forge Tyrant. Art: tools/art/bosses/foundry.mjs -> atlas boss_foundry.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// A giant in blackened plate with a furnace for a heart and a forge hammer as long as a man. It is slow and it tramps
// after him (at its phase-two pace while he is far off; it wades through the molten pits as if they were water); every
// blow is a big one, and each is shown by where the hammer goes first. Its plate is tempered: outside the one opening
// below a blow bites a fifth (a grey number, a spark off the steel, no flash).
//   Slam       the hammer goes up over its head and stays there, and the floor glows where its head will fall (a mark a
//              haft's length before it, at a standing man's feet: the raised hammer is over the top of a short view). Then
//              it comes down: through a man up before it on its way (a stride off it to the head, a ledge's height up or
//              more), then on the marked floor, and a ripple of fire runs back from the head along the floor, under the
//              Tyrant and out behind it. Be off the mark; a man who ran in under the hammer jumps the fire, a man who
//              stepped back beyond the head is clear of it. At a man on the floor it never puts its head in a pit: it
//              sweeps instead. A man with his back to an end wall it closes on, to bring the head down on his mark.
//   Sweep      the hammer is drawn back low behind it and held, and a crimson ring runs round its feet: then it tears round
//              from behind, through the place it was drawn back to and on before it at a man's knees. Jump it, or be beyond
//              its reach.
//   Belch      it throws its arms wide and its head back, the grate in its breast flaring: then it belches embers in arcs
//              that come down round him (on his own boards when he stands up a ledge) and lie burning as slag a while. A
//              blade does not cut molten iron: walk out from under them, into a gap.
//   THE PIT TAKES THE HAMMER (its own). Over each molten pit runs a gantry, a ledge 64 up whose ends reach a stride past
//              the lips. A man up on the gantry it will not wade to: it stops a stride off the near lip, facing him, and
//              slams across (a longer tell, never shortened). Its hammer sweeps the gantry but for its far end; its head
//              falls short, into the iron. A man who reads the mark in the pit and drops through the gantry's near end
//              (down and jump) lands before it, under the hammer's way; the iron holds the head fast: 100 ticks (90 from
//              half life) it is bowed over the haft, heaving, and every blow of his own blade bites three times over, with
//              the flash and the blood (a spell, a thrown or shot weapon or a familiar bites plain). For the last 30 of
//              them the iron spits (the floor glows over the pit and a stride and a half each side of it, the crimson
//              tell): then it tears the head free and a splash of molten iron goes up there. Get in under the haft, or
//              jump it. A man who stays up is struck on the gantry and the head does not sink; one who runs on along it
//              past the head is clear, and too far off to cut. At a man on the floor across a pit (or beyond the
//              gantry's end) it stands at the lip and belches; tramping to the lip it starts nothing at a man near.
// At half life it slams its hammer down and roars, and the vents in the floor wake (one a stride out from each lip of each
// pit, where a man comes down off the gantry, and one in the middle). From then on it is quicker, and:
//   Quake      every slam that strikes the floor wakes the two vents nearest him: each glows and smokes, then fire roars
//              up out of it as high as the gantry. Off the grates. (A catch wakes none: the spit is its one threat.)
//   Slag hammer  torn free, the head brings the iron up with it and throws it in three gobbets onto the gantry over the
//              pit, where they lie as slag: its near end is spoiled for a while, and he must wait or draw the hammer into
//              the other pit.
// It does not hurt by touch: a man under it is covered by the sweep's front and the slam's ripple. It starts nothing while
// an ember or gobbet of its own is in the air, or while the house's guard is up (Tempered steel: it braces, the pose
// `hurt`, which no tell and no opening of its own uses); the guard waits two seconds after the iron lets it go. Its
// weakness (ice, crush: a mace or hammer breaks plate, its slash is not counted against it) counts a quarter more (both at
// once three tenths), its resistance (fire, slash) a fifth less.
// Numbers at the foundry's depth (17: hp 2688, atk 81) against the hero there (179 life, 25 armour): the slam 35, the
// sweep 30, the splash 25, a vent 25, the ripple 17, an ember 9, slag 6 a touch, a token of the house's volley 16; no five
// of them end him. His practice sword (a slash) bites about 8 on the plate and about 125 on the held Tyrant.
import { WEAPONS } from '../arms.js';

const TELL = { slam: 22, sweep: 18, belch: 24, vent: 44, spit: 30 };
const HELD = [100, 90];          // ticks the iron holds the hammer (phase one, two); for the last TELL.spit of them it spits
const PLATE = 1 / 5, OPEN = 3;   // what a blow bites on the plate; what his own blade bites while the hammer is held
const WEAK = ['ice', 'crush'], RESIST = ['fire', 'slash'];
const DMG = { slam: 0.74, sweep: 0.68, splash: 0.62, vent: 0.62, ripple: 0.52, ember: 0.42, slag: 0.38 };   // of its attack
const REACH = 116;               // the hammer's head comes down this far before it (slam frame 1)
const STOP = 72;                 // a man across a pit: it stops this far off the near lip, so the head falls in the iron
const LIP = 24;                  // the vents: this far out from each pit's lips (where a man comes down off the gantry)
const GANTRY = 64;               // the ledge over each pit stands this high
const ARC = [64, -200, 68, 110], HEAD = [REACH - 26, -44, 52, 44];      // the slam: its way down, and its head on the floor
const SWEEP = [[-110, -58, 86, 46], [-12, -50, 146, 40]];                // the sweep: tearing round from behind, then before it
const IRON = ['#36303c', '#5a1410', '#c4420e', '#ec7a1a'], STEEL = ['#30364c', '#5d6c88', '#c3d1e4'];

export default {
  area: 'foundry', id: 'foundry', name: 'The Forge Tyrant',
  hp: 240, atk: 16, def: 5, xp: 560, gold: [100, 170], w: 30, h: 140, touch: 0, armour: true,
  weak: WEAK, resist: RESIST,
  flame: { anchor: 'gr', rate: 0.5, embers: 0.12, size: 3, cap: 24, at: [[0, -5, 6], [0, -9, 4, 2]] },   // the grate in its breast (src/flames.js)

  // ---- the casting floor: two pits of molten iron, a ledge over each and a higher one beside it; over the middle of
  // the hall the gantries climb in two more tiers, a jump apart
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const x0 = Math.round(W * 0.26) - 2;
    for (const x of [x0, W - 4 - x0]) { A.air(x, F0, x + 3, F0); A.liquid('lava', x, F0, x + 3, F0); }
    L(x0 - 1, 5, F0 - 4);                       // a ledge over each pit
    L(x0 + 7, 5, F0 - 8);                       // and a higher one beside it, inwards
    L(x0 + 16, 5, F0 - 12);                     // the gantries
    if (F0 - 16 - 5 >= 1) { const m = Math.round(W / 2); A.plat(m - 6, m + 5, F0 - 16); }
  },

  init(e, F) {
    const G = F.G, rw = G.rw, T = F.TILE; e.state = 'wait'; e.cd = 60; e.face = -1; e.phase = 1; e.last = []; e.slag = []; e.floor = e.y;
    e.pits = ((G.room && G.room.liquids) || []).filter((l) => l.kind === 'lava').map((l) => ({ x0: l.x0 * T, x1: (l.x1 + 1) * T }));
    if (!e.pits.length) { const W = Math.round(rw / T), x0 = Math.round(W * 0.26) - 2; e.pits = [x0, W - 4 - x0].map((x) => ({ x0: x * T, x1: (x + 4) * T })); }
    e.vents = [...e.pits.flatMap((q) => [q.x0 - LIP, q.x1 + LIP]), Math.round(rw / 2)].map((x) => ({ x, y: e.y, t: 0, on: false }));   // a grate on each lip where a man comes down off the gantry, and one in the middle
    e.box = [e.x - 30, e.y - 140, 60, 140]; e.heldN = 0; e.chips = 0;
  },

  // the plate turns four fifths of a blow; held in the iron, his own blade bites three times over. His weapon counts in a
  // narrow spread
  incoming(e, raw, a) {
    if (!raw) return 0;
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, of = (ts) => ts.reduce((m, t) => m * (!t ? 1 : WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1), 1);
    const m = of([a.cls, kind, a.el]), n = of([kind === 'crush' ? null : a.cls, kind, a.el]);   // (the core gave it m; a hammer or mace breaks plate, it does not cut it: its slash is not counted)
    const want = n >= 2 ? 1.3 : n > 1 ? 1.25 : n < 1 ? 0.8 : 1;   // the narrow spread
    return Math.max(1, Math.round(raw * (want / m) * (open(e) ? (own(a) ? OPEN : 1) : PLATE)));
  },
  hit(e, dmg, a, F) {
    if (open(e) || e.hp <= dmg) return true;   // held: it bites (incoming), with the flash and the blood
    // the plate: a grey number where the blade met it, a spark off the steel, no flash
    e.flash = 0; e.hp -= dmg; e.chips++;
    if (!a.quiet) { const b = e.box, hx = F.clamp(F.p.x + F.p.face * 20, b[0] + 4, b[0] + b[2] - 4), hy = F.clamp(F.p.y - 34, b[1] + 8, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, STEEL); F.spawnFx('spark', hx, hy); }
    return false;
  },

  think(e, F) {
    const p = F.p, P2 = e.phase === 2, k = P2 ? 0.75 : 1;
    setBox(e); tickSlag(e, F); tickVents(e, F); unwedge(F);
    if (/^(held|tear)$/.test(e.state) || busy(e, F) && !e.counterArt) e.replyAt = Math.max(e.replyAt || 0, e.t + 1);   // the house's guard starts in none of it (src/bosses/responses.js)
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover') && !wading(e)) { e.phase = 2; go(e, F, 'roar', 'roar'); F.sfx('groan'); return; }
    switch (e.state) {
      case 'wait': wait(e, F, P2, k); break;
      // the slam: up and held, the floor marked where the head will fall (the tell); then down through all before it
      case 'slamWind': if (F.done(e)) { go(e, F, 'slamHold', 'slamHold'); e.hold = e.hold0; F.sfx('swingHeavy'); } break;
      case 'slamHold': if (--e.hold <= 0) { go(e, F, 'slam', 'slam'); e.struck = false; e.hitOnce = false; } break;
      case 'slam': {
        const i = F.frame(e);
        if (i === 0 && !e.hitOnce && F.strike(e, ARC, blow(e, F, 'slam'))) e.hitOnce = true;   // on its way down (a man on a ledge before it)
        if (!e.struck && i === 1) {
          e.struck = true; const hx = e.x + REACH * e.face;
          if (!e.hitOnce && F.strike(e, HEAD, blow(e, F, 'slam'))) e.hitOnce = true;
          F.shake(10); F.sfx('thud');
          const pit = pitAt(e, hx);
          if (pit && !e.hitOnce && !p.dead) { sink(e, F, pit, hx); break; }   // in the iron: held (the spit is that window's one threat: no vent wakes)
          F.debris(hx, e.y - 6, 8, IRON);
          if (!pit) ripple(e, F, hx, P2 ? 3.8 : 3);
          if (P2) wakeVents(e, F);
        }
        if (F.done(e)) recover(e, F, P2 ? 26 : 40);
        break;
      }
      // ---- the pit takes the hammer: bowed over the haft, heaving; the iron spits; then it tears the head free
      case 'held': {
        e.at = 8; e.hold--;   // (slam frame 1, held)
        const hx = e.hx, pit = e.pit;
        if (e.hold % 10 === 0) { F.shake(2); F.sfx('step'); F.spawnFx('spark', hx + F.rnd(-8, 8), e.floor - 6); F.debris(hx, e.floor - 4, 2, IRON); }   // a heave
        if (e.hold === TELL.spit) { F.telegraph(e, 'heavy', TELL.spit, { hold: false, tip: [REACH - 20, -30, 40, 20] }); F.rune(splashX(pit) + splashW(pit) / 2, e.floor, TELL.spit, { w: splashW(pit) }); F.sfx('rise'); }
        if (e.hold < TELL.spit && e.hold % 4 === 0) { F.debris(F.rnd(pit.x0 + 4, pit.x1 - 4), e.floor - 2, 2, IRON); F.spawnFx('spark', F.rnd(pit.x0, pit.x1), e.floor - F.rnd(4, 20)); }
        if (e.hold <= 0) {
          go(e, F, 'tear', 'slam'); e.at = 19; e.hitOnce = false; F.shake(8); F.sfx('thud'); F.sfx('hit');
          F.spawnFx('burst', hx, e.floor - 10); F.debris(hx, e.floor - 8, 14, IRON);
          if (P2) fling(e, F, pit);
        }
        break;
      }
      case 'tear': {
        const pit = e.pit;
        if (!e.hitOnce && e.at < 24 && F.strike(e, worldBox(e, splashX(pit), e.floor - 56, splashW(pit), 56), blow(e, F, 'splash'))) e.hitOnce = true;
        if (F.done(e)) { e.pit = null; e.replyAt = Math.max(e.replyAt || 0, e.t + 120); recover(e, F, P2 ? 26 : 40); }
        break;
      }
      // the sweep: drawn back low and held, a crimson ring at its feet (the tell); then round from behind and through at his knees
      case 'sweepWind': if (F.done(e)) { go(e, F, 'sweepHold', 'sweepHold'); e.hold = e.hold0; F.sfx('swing'); } break;
      case 'sweepHold': if (--e.hold <= 0) { go(e, F, 'sweep', 'sweep'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'sweep': {
        const i = F.frame(e);
        if (!e.hitOnce && i <= 1 && F.strike(e, SWEEP[i], blow(e, F, 'sweep'))) e.hitOnce = true;
        if (F.done(e)) recover(e, F, P2 ? 22 : 34);
        break;
      }
      // the belch: arms wide and the grate flaring (the tell), then the embers
      case 'belchWind': if (F.done(e)) { go(e, F, 'belchHold', 'belchHold'); e.hold = e.hold0; F.sfx('cast'); } break;
      case 'belchHold': if (e.at % 6 === 0) { const g = anchor(e, F, 'gr'); F.spawnFx('spark', e.x + g[0] * e.face, e.y + g[1]); } if (--e.hold <= 0) { go(e, F, 'belch', 'belch'); e.spat = false; } break;
      case 'belch': if (!e.spat && F.frame(e) === 1) { e.spat = true; embers(e, F, P2); F.sfx('shot'); F.shake(4); } if (F.done(e)) recover(e, F, P2 ? 26 : 40); break;
      case 'roar': {
        if (e.at === 6) { F.shake(10); F.sfx('thud'); }
        if (e.at % 9 === 0 && e.at < 42) { F.shake(5); const g = anchor(e, F, 'gr'); F.spawnFx('spark', e.x + g[0] * e.face, e.y + g[1]); }
        if (e.at === 20) wakeVents(e, F, true);
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(16, 36) : F.irnd(30, 50); } break;
    }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    for (const v of e.vents) { const hot = v.on && (v.t > 12 || (v.t & 2)); F.drawFrame(ctx, e, 'vent_' + (hot ? 1 : 0), v.x - cx, v.y - cy, false, null); if (v.on && v.t < 0) F.drawFrame(ctx, e, 'plume_' + plumeFrame(-v.t), v.x - cx, v.y - cy, (e.t >> 3) & 1, null); }
    for (const q of e.slag) F.drawFrame(ctx, e, 'slag_' + (q.t < 60 ? 0 : q.t < 90 ? 1 : 2), q.x - cx, q.y - cy, false, null);
    F.drawAnim(ctx, e, sx, sy);
    if (e.state === 'held') F.drawFrame(ctx, e, 'slag_0', e.hx - cx, e.floor - cy, e.face < 0, null);   // the iron welling round the sunk head
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0; e.pit = null;
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const v of e.vents) { v.on = false; v.t = 0; }
    return true;
  },
  // its death: it rears and roars, drops the hammer, sinks to its knees, and its fire goes out in bursts of sparks
  dieThink(e, F) {
    e.dt++; tickSlag(e, F);
    if (e.dt < 16 && e.dt % 4 === 0) F.shake(8);
    if (e.dt === 2) F.sfx('groan');
    if (e.dt === 22) { F.shake(10); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 40, e.y - 4); }
    if (e.dt === 38) { F.shake(12); F.sfx('thud'); F.spawnFx('dust', e.x - 30, e.y - 4); F.spawnFx('dust', e.x + 30, e.y - 4); }
    if (e.dt > 30 && e.dt < 100 && e.dt % 7 === 0) { const g = anchor(e, F, 'gr'); F.spawnFx(e.dt % 14 ? 'spark' : 'burst', e.x + g[0] * e.face + F.rnd(-10, 10), e.y + g[1] + F.rnd(-10, 10)); }
    if (e.dt === 64) { F.spawnFx('burst_big', e.x, e.y - 70); F.debris(e.x, e.y - 70, 18, ['#12121e', '#30364c', '#5a1410', '#ec7a1a']); F.sfx('hit'); }
    if (F.done(e) && e.dt > 110) { e.slag.length = 0; F.gone(e); }
  },
};

// ---------------------------------------------------------------- helpers
const own = (a) => !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // his own swung blade
const open = (e) => e.state === 'held';
const wading = (e) => e.y > e.floor + 4;   // down in a pit's iron
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const blow = (e, F, k) => Math.round(F.st(e).atk * DMG[k]);
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [20, -90]; }
function setBox(e) { const low = /^(slam|sweep|sweepHold|held|tear)$/.test(e.state); const h = low ? 112 : 140; e.box[0] = e.x - 30 + e.face * 4; e.box[1] = e.y - h; e.box[3] = h; }
const plumeFrame = (t) => (t < 6 ? 0 : t < 12 ? 1 : t < 32 ? 2 : 3);
// a box in the world (x, y, w, h) as F.strike's box (forward, up, w, h) from its feet, facing its way
const worldBox = (e, x, y, w, h) => [e.face > 0 ? x - e.x : e.x - x - w, y - e.y, w, h];
const pitAt = (e, x) => e.pits.find((q) => x > q.x0 + 6 && x < q.x1 - 6) || null;
const splashX = (q) => q.x0 - 48, splashW = (q) => q.x1 - q.x0 + 96;   // the splash: the pit and a stride of each lip
// one thing at a time: no ember or gobbet of its own in the air, no guard of the house's up
const busy = (e, F) => !!e.counterArt || (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token && s.ember);
// a pit between it and him, with him across it within a haft of the far lip (on its floor, over the pit, or on the ledge
// over it): the near lip L and the way s
function across(e, F) {
  const p = F.p, s = Math.sign(p.x - e.x) || e.face, up = e.floor - p.y;
  if (up > 80 || wading(e)) return null;
  for (const q of e.pits) {
    const L = s > 0 ? q.x0 : q.x1, w = q.x1 - q.x0, d = (p.x - L) * s;
    if ((L - e.x) * s < STOP - 24) continue;                         // it is at or past the lip already
    if (d > -24 && d < w + 200 && !(p.onGround && up < 4 && d < w)) return { q, L, s, reach: up > 40 && d < w + 20 };   // (the haft reaches over the iron for a man on the gantry; at a man on the floor beyond it belches from the lip)
  }
  return null;
}
// ---- waiting: it tramps after him (wading the pits), or stops a stride off a pit for a man across it; then picks a blow
function wait(e, F, P2, k) {
  const p = F.p, dx = F.dx(e), ad = Math.abs(dx), up = p.onGround ? e.floor - p.y : Math.max(0, e.floor - p.y - 40), sp = P2 || ad > 300 ? 1.1 : 0.8;
  const acr = across(e, F); let stand = false, near = false;
  if (wading(e)) {   // in the iron: it wades on out (it does not fight standing in it)
    F.face(e); const moved = F.walk(e, sp * 0.8); F.anim(e, moved ? 'walk' : 'idle'); if (e.t % 6 === 0) F.debris(e.x + F.rnd(-20, 20), e.floor - 2, 1, IRON);
  } else if (acr) {   // a stride off the near lip, facing him across the iron
    const tx = acr.L - acr.s * STOP, d = (tx - e.x) * acr.s;
    if (d > 3) { e.face = acr.s; const moved = F.walk(e, Math.min(d, sp)); F.anim(e, moved ? 'walk' : 'idle'); step(e, F, moved); }
    else if (d < -6) { e.face = -acr.s; const moved = F.walk(e, Math.min(-d, sp)); F.anim(e, moved ? 'walk' : 'idle'); step(e, F, moved); if (!moved) { e.face = acr.s; stand = true; } }   // too near the lip: it turns and steps back
    else { e.face = acr.s; F.anim(e, 'idle'); stand = true; }
  } else {
    F.face(e);
    const want = up > 150 ? 50 : up > 40 ? 96 : walled(e, F) ? REACH : 120;   // under a man up high; a haft off a man on the first ledges; the head on a man at a wall; else a haft off him
    if (ad > want) { const moved = F.walk(e, sp); F.anim(e, moved ? 'walk' : 'idle'); step(e, F, moved); } else { F.anim(e, 'idle'); near = true; }
  }
  if (--e.cd > 0 || busy(e, F)) return;
  let opts;
  if (wading(e)) opts = ['belch'];
  else if (acr) { if (!stand && ad < 280) return; opts = !stand || !acr.reach ? ['belch'] : ['slam', 'slam', 'belch']; }   // (tramping to the lip it belches only at a man far off)
  else if (up > 150) opts = ['belch'];
  else if (up > 40) { if (!near) return; opts = ['slam', 'belch']; }
  else if (walled(e, F) && ad < 150) opts = ['slam', 'slam', 'sweep'];   // his back to a wall: the marked head, mostly
  else opts = ad < 150 ? ['slam', 'sweep', 'sweep', 'belch'] : ['belch', 'belch', 'slam'];
  let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && e.last[1] === c && opts.length > 1) c = opts.find((o) => o !== c);
  if (c === 'slam' && !acr && (ad >= 150 || pitAt(e, e.x + REACH * e.face))) c = up > 40 || ad >= 300 ? 'belch' : 'sweep';   // (a slam lands a haft before it: no use at a man far off; and it puts its head in a pit only reaching across for a man)
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2; if (!acr) F.face(e);
  if (c === 'slam') {
    e.hold0 = acr ? TELL.slam + 6 : Math.round(TELL.slam * k); go(e, F, 'slamWind', 'slamWind');   // (across at the gantry it is longer, and never quicker: he has to come down through it)
    F.rune(e.x + REACH * e.face, e.floor, F.len(e, 'slamWind') + e.hold0 + 3, { w: 52 });   // where the head will fall
    if (acr) F.rune(acr.L + acr.s * 26, e.floor - GANTRY, F.len(e, 'slamWind') + e.hold0 + 3, { w: 68 });   // and the gantry the haft will sweep (a short view, up there, has the pit's floor at its foot)
  } else if (c === 'sweep') {
    e.hold0 = Math.round(TELL.sweep * k); go(e, F, 'sweepWind', 'sweepWind');
    F.telegraph(e, 'heavy', F.len(e, 'sweepWind') + e.hold0, { hold: false, tip: [-100, -64, 30, 16] });
  } else {
    e.hold0 = Math.round(TELL.belch * k); go(e, F, 'belchWind', 'belchWind');
    F.telegraph(e, 'glint', F.len(e, 'belchWind') + e.hold0, { hold: false, tip: [6, -104, 16, 14] });
  }
}
// a man on the floor with his back to the hall's end wall (no gantry or pit to read there): it brings the head down on him
const walled = (e, F) => F.p.onGround && e.floor - F.p.y < 4 && (F.p.x < 90 || F.p.x > F.G.rw - 90);
function step(e, F, moved) { if (moved && e.t % 18 === 0) { F.sfx('step'); F.shake(2); F.spawnFx('spark', e.x + e.face * 60, e.y - 4); } }
// ---- the head in the iron: held
function sink(e, F, pit, hx) {
  go(e, F, 'held'); e.anim = 'slam'; e.at = 8; e.hold = HELD[e.phase === 2 ? 1 : 0]; e.pit = pit; e.hx = hx; e.heldN++;
  F.sfx('rise'); F.sfx('hit'); F.spawnFx('burst', hx, e.floor - 6); F.debris(hx, e.floor - 6, 10, IRON);
}
// ---- the ripple of fire a slam sends back along the floor from its head, under it and out behind it
function ripple(e, F, x, v) {
  const s = -e.face, len = REACH + 80;
  F.shoot(e, { x: x + s * 12, y: e.floor - 9, vx: s * v, vy: 0, r: 9, dmg: blow(e, F, 'ripple'), ghost: true, life: Math.round(len / v),
    think: (q, F2) => { const f = F2.floorAt(q.x, e.floor - 20, e.floor + 4); if (f === null) q.dead = true; },   // it dies at a pit's edge
    draw: (ctx, q, sx, sy, F2) => F2.drawFrame(ctx, q, 'wave_' + ((q.t >> 2) & 3), sx, sy + 9, q.vx < 0, null) });
}
// ---- the embers: lobbed in arcs to come down round him (on his own boards up a ledge); each leaves slag burning there
function embers(e, F, P2) {
  const p = F.p, g = anchor(e, F, 'gr'), x0 = e.x + g[0] * e.face, y0 = e.y + g[1], gr = 0.2, up = p.onGround && e.floor - p.y > 40;
  const n = up ? (P2 ? 5 : 3) : P2 ? 7 : 5, gap = up ? 24 : 30, ty0 = up ? p.y - 2 : e.floor - 2;   // (a close cluster on high arcs: walk out from under it)
  for (let i = 0; i < n; i++) {
    const tx = F.clamp(p.x + (i - (n - 1) / 2) * gap + F.rnd(-4, 4), 40, F.G.rw - 40), T = 58 + i * 2 + F.rnd(0, 4);
    lob(e, F, x0, y0, tx, ty0, T, gr);
  }
}
// one gobbet of molten iron in an arc from (x0, y0) to (tx, ty) in T ticks; it comes down on a floor or ledge there (or
// on the hall's floor if there is none) and lies there as slag. A blade does not cut it
function lob(e, F, x0, y0, tx, ty, T, gr = 0.15) {
  F.shoot(e, { x: x0, y: y0, vx: (tx - x0) / T, vy: (ty - y0 - 0.5 * gr * T * T) / T, g: gr, r: 5, dmg: blow(e, F, 'ember'), ghost: true, life: 220, ember: true, ty, draw: drawEmber,
    think: (q, F2) => { if (q.vy > 0 && q.y >= q.ty) { if (F2.floorAt(q.x, q.ty - 6, q.ty + 6) !== null) { q.y = q.ty; q.dead = true; } else q.ty = e.floor - 2; } },
    onEnd: (q, F2) => { F2.spawnFx('spark', q.x, q.y); if (q.t < q.life && !e.dead && !e.dying) { const f = F2.floorAt(q.x, q.y - 16, q.y + 16); if (f !== null && e.slag.length < 10) e.slag.push({ x: q.x, y: f, t: 0 }); } } });
}
// ---- torn free from half life on: the head throws the iron it brings up onto the gantry over the pit (or the floor, if
// there is none), where it lies as slag
function fling(e, F, pit) {
  const s = e.face, L = s > 0 ? pit.x0 : pit.x1;
  [2, 34, 66].forEach((d, i) => lob(e, F, e.hx, e.floor - 30, L + s * (d + F.rnd(-3, 3)), e.floor - GANTRY - 2, 34 + i * 5, 0.2));
}
function drawEmber(ctx, q, sx, sy, F) { const a = Math.round(Math.atan2(q.vy, q.vx) / (Math.PI / 4)); F.drawFrame(ctx, q, 'ember_' + (((a % 8) + 8) % 8), sx, sy, false, null); }
function tickSlag(e, F) {
  const p = F.p;
  for (const q of e.slag) { q.t++; if (q.t < 90 && !p.dead && p.onGround && Math.abs(p.y - q.y) < 4 && Math.abs(p.x - q.x) < 14) F.hurt(blow(e, F, 'slag'), q.x); }
  e.slag = e.slag.filter((q) => q.t < 110);
}
// ---- the vents (half life on): those nearest him glow and smoke, then fire roars up out of them
function wakeVents(e, F, all) {
  const p = F.p, by = [...e.vents].sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x)), n = all ? e.vents.length : 2;
  by.slice(0, n).forEach((v, i) => { if (!v.on) { v.on = true; v.t = TELL.vent + i * 10; } });
}
function tickVents(e, F) {
  const p = F.p;
  for (const v of e.vents) {
    if (!v.on) continue; v.t--;
    if (v.t > 0 && v.t % 8 === 0) F.spawnFx('dust', v.x + F.rnd(-8, 8), v.y - 4);
    if (v.t === 0) { F.sfx('rise'); F.shake(4); }
    if (v.t < -2 && v.t > -34 && !p.dead && F.overlap(hb(p), [v.x - 12, v.y - 100, 24, 100])) F.hurt(blow(e, F, 'vent'), v.x);
    if (v.t <= -40) { v.on = false; v.t = 0; }
  }
}
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
// knock-back can push the lowest pixels of him into stone: put him clear while it lives
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }
