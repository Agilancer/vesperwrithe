// The boss of menagerie: The Chimera. Art: tools/art/bosses/menagerie.mjs -> atlases boss_menagerie, boss_menagerie_two.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// The thing the keepers bred and could not hold: lion before, goat behind, a fire-breathing goat's head on its back and a
// viper for a tail. Three heads and one body, and they have never agreed about anything. Each wants him somewhere of its own,
// and the head that has him there leads: the lion a man under its nose, the goat a man far off in front of it or up on a
// gallery, the viper a man behind it or over it.
// Its own: CHOKE THE GOAT. Its hide (mane, fleece and scale) turns a blade: a sixth, a grey figure, no flash. When the goat
// breathes it throws its head back with the fire in its open throat (a flame stands in its mouth, embers rise), and it
// spits twice (three times after half life), throwing the head back before each spit. A cut of his own blade into that
// open throat, coming down on it after a Raven Step over the lion's back (or the Gallows Heel), or dropped onto it from a
// gallery, stops the fire in its throat (a spell, a thrown blade or a familiar does not; a hop from the floor only makes
// the jaws snap shut over his head, spitting embers, and the throat stays open): the fire bursts
// back out of the goat's mouth and bites it (a twenty-fifth of its life, whatever he cut with), the three heads cry out
// and the beast falls onto its forelegs, coughing smoke; down there every blow bites in full (a fire it resists too; one
// it is weak to, two fifths more at most), for two seconds (a little less after half life), and then it gets up. The goat will not breathe again until another head has led.
// And THEY HATE EACH OTHER. A man over its back (on a gallery, or leaping it) is the viper's: it coils and gapes at him over the
// goat's horns, and strikes at where he was. If he is not there, the goat is. It has the goat by the neck, the goat wants its
// neck back, and for a second and a half the lion can do nothing about it: every blow bites in full, as when it is choked.
//   Rake       a man under its nose: the lion rears back with one paw out before it (held: the tell), and rakes it round and
//              down through the height of a standing man: duck it (a crouch or a slide passes under), or step back
//   Pounce     it sinks on its haunches, claws out, tail lashing, and growls: then springs at where he stands (a second
//              in the air, its back up to the lowest gallery) and comes down on it. Be gone from there: run on out of its
//              reach, or slide under it (and be behind it); it cannot turn in the air.
//   Fire       the goat throws its head back (the tell, and the throat open, a second), then spits a fan of fireballs at
//              him; they burn where they fall for a while. Cut them out of the air, get out of the fan, or go in for the
//              throat (the later spits come quicker: only a man already over it gets there). A man up on the highest
//              galleries gets it lobbed up at him: three balls that come down on his head (they cannot be cut: step out
//              from under them; a rune on the boards marks where) and burn where they fall. A man camped at a wall gets
//              one of those with every fan, at his feet.
//   Viper      if he is BEHIND it (past its haunch), the viper coils up over its back and gapes at him, then lashes out
//              behind along the floor (jump it as it coils: the lash is out for a twelfth of a second) or high at a man on
//              a ledge or in the air (keep low, or out of its length).
// It does not hurt by touch; a man standing in it while it waits is shouldered out, and the rake, or the fan spat down at
// him, is the blow for one who stays. It starts nothing new while its fire is in the air or while the
// house's guard (the Mane flare: the lion braced back, the mane up; a blow from the air is turned, a heavy one goes through) is up.
// At half life it rears and roars and all three heads cry out, and the goat's fire takes hold in the lion's mane, and stays. From then on:
//   Charge     a man far off: it paws the floor and lowers its heads, then gallops at him. Get up on a gallery (they stand
//              above its back) or over it (a Raven Step). It strikes once, and having struck him, or once it is past him,
//              it pulls up; but one that meets a wall at the gallop is dazed against it a moment (struck in full there): go
//              over it with a wall at your back.
//   Sweep      the goat throws its head back (the throat open, nearly as long as before a breath), then hoses fire from the floor
//              in front of it up over its head: be beyond its reach, in under its chest, behind it, or at its throat. (A man
//              up in the galleries gets it from the start: it comes in under them and hoses them.)
//   and the viper follows the others: a pounce he ran under, or a breath he went round behind, is answered with the
//   viper at once (its own tell, shorter). It is quicker in everything.
// Dying: the goat's legs go first, then the lion's. The lion looks round at the other two. Then it puts its head down on its paws, the goat lays its chin
// in the mane, and the viper comes round and lies along them both.
import { WEAPONS } from '../arms.js';
import { drawJet, drawCrest, drawBurst } from '../jetfire.js';

const ONE = 'boss_menagerie', TWO = 'boss_menagerie_two', IN2 = { overWind: 1, overHold: 1, over: 1, tangle: 1, untangle: 1, choke: 1, choked: 1, rise: 1, roar: 1, flare: 1, paw: 1, run: 1, skid: 1, slam: 1, dazed: 1, death: 1 };   // which atlas a motion of its is in
const TELL = { pounce: 26, breath: 60, spit: 20, tail: 20, charge: 34, sweep: 56, over: 24 };
const HIDE = 1 / 6, OPEN = { choked: 1, dazed: 1, tangle: 1 };        // what a blow bites on the hide, and where it bites in full
const DMG = { pounce: 0.9, fire: 0.8, patch: 0.5, viper: 0.9, charge: 0.92, sweep: 0.8, rake: 0.85 };   // shares of its attack
const CHOKE = [120, 100], TANGLE = [96, 84], FIRE = ['#7a1608', '#f47a18', '#ffc23c', '#fff3a8'], SMOKE = ['#2a2036', '#4c3e58', '#7a6c84'], HAIR = ['#45271a', '#7c3118', '#b3541e'];

export default {
  area: 'menagerie', id: 'menagerie', name: 'The Chimera', pages: [TWO],
  hp: 270, atk: 12, def: 3, xp: 460, gold: [80, 140], w: 56, h: 96, touch: 0,
  weak: ['thrust', 'ice'], resist: ['fire'],

  // ---- the beast house: a long hall with viewing galleries in three tiers; the lowest stands above the beast's back
  // when it charges (a Raven Step up from the floor), the others a jump apart over the gaps between
  arena(r, A) {
    const F0 = A.floor, W = A.W, at = (f, w, y) => { const x = Math.round(W * f - w / 2); A.plat(x, x + w - 1, y); };
    for (const f of [0.14, 0.32, 0.5, 0.68, 0.86]) at(f, 6, F0 - 7);
    for (const f of [0.23, 0.41, 0.59, 0.77]) at(f, 6, F0 - 11);
    for (const f of [0.32, 0.68]) at(f, 6, F0 - 15);
  },

  init(e, F) {
    e.state = 'wait'; e.cd = 60; e.face = -1; e.phase = 1; e.last = []; e.patches = []; e.smoke = []; e.chokes = 0; e.byWay = true; e.lf = -1; e.overAt = 0;
    e.floor = e.y; e.atlas = ONE; F.need(TWO); setBox(e);
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.75 : 1, fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n); e.lf = fr;
    setBox(e); unwedge(F); if (p.onGround) { e.footY = e.peak = p.y; e.heel = false; } else { if (p.flightMove === 'gallowsHeel') e.heel = true; e.peak = Math.min(e.peak ?? p.y, p.y); }   // where he last stood, how he left it (the hero forgets his leap once he swings), and how high he has been since
    tickPatches(e, F);
    // half life: it rears and roars, and all three heads cry out
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && e.ground && (e.state === 'wait' || e.state === 'recover')) {
      e.phase = 2; go(e, F, 'roar'); F.sfx('groan'); return;
    }
    if (e.state === 'wait' || e.state === 'recover' || e.state === 'guard') shove(e, F);
    if ((e.state === 'breathHold' || (e.state === 'breathWind' && F.frame(e) === 1)) && cut(e, F)) return;
    switch (e.state) {
      case 'wait': {
        const q = e.counterArt; if (q && !q.cancelled && q.age < 6) { go(e, F, 'guard', 'flare'); break; }   // the house's guard: the mane goes up
        if (dx * e.face < 0 && !(ad > 48 && ad < 230) && e.t > (e.turnT || 0)) { go(e, F, 'turn'); break; }   // a man behind it, in the viper's length, is the viper's: it does not turn to him
        // keep a lion's length from him: close in if he is far, back off a little if he is under its nose
        const hi = e.y - p.y > 40, seen = F.seen(e, 40), want = !seen || ad > (hi ? 120 : 236) ? 1 : ad < (hi ? 70 : 118) ? -1 : 0, sp = P2 || !seen ? 1.6 : 1.2;   // (in under a man up in the galleries; and nothing begins till its heads are in his sight: it comes to be seen first)
        if (want) { const f0 = e.face; e.face = Math.sign(dx) * want || e.face; const moved = F.walk(e, sp); e.face = f0; show(e, F, moved ? 'walk' : 'idle'); if (moved && first && fr % 4 === 0) F.sfx('step'); }
        else show(e, F, 'idle');
        if (--e.cd > 0 || !seen || busy(e, F)) break;
        pick(e, F, dx, ad, P2, k);
        break;
      }
      case 'turn': if (!e.fired && (fr >= K(e, F, 'half') || F.done(e))) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (F.done(e)) { e.turnT = e.t + 24; const c = e.next; e.next = null; if (c && !busy(e, F)) start(e, F, c, P2, k); else { e.state = 'wait'; show(e, F, 'idle'); } } break;
      // the guard: held till the house's answer has gone; a heavy blow goes through it and rocks all three of them
      case 'guard': { const q = e.counterArt; if (q && q.cancelled) { go(e, F, 'rocked', 'hurt'); F.sfx('groan'); F.shake(4); F.debris(e.x + e.face * 60, e.y - 90, 6, HAIR); break; } if (q && q.age < q.lead && e.at >= 32) e.at -= 28; if (F.done(e)) { e.state = 'wait'; show(e, F, 'idle'); } break; }
      case 'rocked': if (F.done(e)) recover(e, F, 24); break;
      // the pounce: crouched and growling (the tell), then the spring
      case 'crouch': if (F.done(e)) { go(e, F, 'crouchHold'); e.hold = Math.round(TELL.pounce * k); F.sfx('groan'); const m = anchor(e, F, 'pawN'); F.telegraph(e, 'glint', e.hold, { hold: false, tip: m }); } break;
      case 'crouchHold': if (--e.hold <= 0) {
        const tx = F.clamp(p.x - Math.sign(dx) * Math.min(84, ad), 100, F.G.rw - 100), T = 58, vx = F.clamp((tx - e.x) / T, -5.2, 5.2);   // a second in the air, its back up to the lowest gallery; its claws, and not its belly, come down on him
        F.jump(e, 7.3, vx); go(e, F, 'leap'); F.sfx('jump'); for (const x of [-60, -34]) F.spawnFx('dust', e.x + e.face * x, e.y - 3); e.hitOnce = false; e.airT = 0;
      } break;
      case 'leap': {
        e.airT++; const down = e.ground && e.airT > 4; if (!down) e.at = e.vy < -2.4 ? Math.min(e.at, 4) : e.vy < 2.4 ? F.clamp(e.at, 5, 13) : Math.max(e.at, 14);   // rising, the stretch at the top, reaching down
        const m = anchor(e, F, 'pawN'), dmg = share(e, F, 'pounce');   // the claws, wherever they are, and its breast behind them; and all of it, to the paws, as it comes down
        if (!e.hitOnce && !p.dead) { if (e.airT >= 4 && !down && quiet(e, () => F.strike(e, [m[0] - 26, m[1] - 12, 48, 28], dmg))) e.hitOnce = true; else if (F.overlap(hb(p), down ? [e.face > 0 ? e.x - 50 : e.x - 112, e.y - 88, 162, 88] : [e.x - 56 + e.face * 6, e.y - 88, 112, 58])) { F.hurt(dmg, e.x); e.hitOnce = true; } }
        if (down) { go(e, F, 'land'); F.shake(6); F.sfx('thud'); for (const x of [-34, 60, 96]) F.spawnFx('dust', e.x + e.face * x, e.y - 4); e.vx = 0; }
        break;
      }
      case 'land': if (F.done(e)) { if (!viper(e, F, P2)) recover(e, F, P2 ? 20 : 30); } break;
      // the rake: a paw held out before it (the tell), and round through a standing man
      case 'rake': {
        if (e.at === 1) F.telegraph(e, 'glint', until(F.an(e), K(e, F, 'rake')) - 1, { hold: false, tip: [104, -78] });
        if (at('rake')) { F.sfx('swingHeavy'); e.hitOnce = false; }
        if (fr === K(e, F, 'rake') && !e.hitOnce && quiet(e, () => F.strike(e, RAKE, share(e, F, 'rake')) || F.strike(e, ARM, share(e, F, 'rake')))) e.hitOnce = true;
        if (at('spent')) { F.sfx('step'); F.spawnFx('dust', e.x + e.face * 100, e.y - 3); }
        if (F.done(e)) recover(e, F, P2 ? 18 : 28); break;
      }
      // fire: the goat throws its head back with fire in its throat (the tell; the throat is open), then spits a fan
      case 'breathWind': if (F.done(e)) { go(e, F, 'breathHold'); e.hold = e.spit ? TELL.spit : e.sweep ? TELL.sweep : TELL.breath; } break;   // (the goat takes its time to draw breath, quicker or not)
      case 'breathHold': glow(e, F); if (--e.hold <= 0) { if (e.sweep) { go(e, F, 'sweep'); F.sfx('cast'); } else { go(e, F, 'breath'); e.spat = false; } } break;
      case 'breath': glow(e, F); if (!e.spat) { e.spat = true; if (e.lob) lob(e, F, 3); else { fan(e, F, P2 ? 4 : 3); if (!e.spit && (p.x < LIM || p.x > F.G.rw - LIM)) lob(e, F, 1); } F.sfx('cast'); }   // (a man camped at a wall gets one more, lobbed: it comes down at his feet)
        if (F.done(e)) { if (--e.spits > 0) { e.spit = true; go(e, F, 'breathWind', 'breathMore'); } else { go(e, F, 'spent', 'spent'); e.hold = P2 ? 24 : 34; } } break;
      case 'sweep': glow(e, F); if (e.at % 2 === 0) stream(e, F); if (F.done(e)) { go(e, F, 'spent', 'sweepEnd'); e.hold = 30; } break;
      // its fire spat: the lion keeps his head down till it has gone by over him, and then all of it gets up
      case 'spent': e.hold--; if (F.done(e) && (e.at >= 34 || !(F.G.foeShots || []).some((s) => s.from === e && !s.dead && (s.ball || s.jet !== undefined) && Math.abs((s.x - e.x) * e.face - 60) < 90 && s.y > e.y - 170))) go(e, F, 'unbow'); break;
      case 'unbow': e.hold--; if (F.done(e) && !viper(e, F, P2)) recover(e, F, Math.max(8, e.hold)); break;
      // the goat's fire stopped in its throat: it bursts back out, and the beast goes down on its forelegs, coughing
      case 'choked': {
        e.ck++; if (e.anim === 'choke' && F.done(e)) show(e, F, 'choked'); if (e.ck === 14) { F.sfx('thud'); F.shake(6); for (const x of [50, 96]) F.spawnFx('dust', e.x + e.face * x, e.y - 3); }
        if (e.ck < 30 && e.ck % 5 === 0) { const m = anchor(e, F, 'gm'); F.debris(e.x + m[0] * e.face, e.y + m[1], 3, FIRE); }
        if (e.ck > 24 && e.ck % 18 === 0) { cough(e, F); F.sfx('step'); }
        if (e.phase === 1 && e.hp <= e.hpMax / 2) e.hold = Math.min(e.hold, 1);   // half its life gone: up, and the roar
        if (--e.hold <= 0) { go(e, F, 'rise'); e.sore = true; }
        break;
      }
      case 'rise': if (F.done(e)) recover(e, F, P2 ? 16 : 24); break;
      // the viper: coiled and gaping (the tell), then the lash behind
      case 'tailWind': if (F.done(e)) { go(e, F, 'tailHold', e.hi ? 'tailHoldHi' : 'tailHold'); e.hold = Math.round(TELL.tail * k); F.sfx('groan'); F.telegraph(e, 'glint', e.hold, { hold: false, tip: anchor(e, F, 'sh') }); } break;
      case 'tailHold': if (--e.hold <= 0) { go(e, F, 'tail', e.hi ? 'tailHi' : 'tailLo'); e.hitOnce = false; e.lt = 0; F.sfx('stab'); } break;
      case 'tail': {
        if (fr >= 1) e.lt++;   // the lash is out for five ticks (high: as it comes over, eight), then it is only drawn back
        if (at('lash') && !e.hi) { const s = anchor(e, F, 'sh'); F.spawnFx('dust', e.x + s[0] * e.face, e.y - 3); }
        if (fr >= 1 && e.lt <= (e.hi ? 8 : 5) && !e.hitOnce && !p.dead && lash(e, F)) { F.hurt(share(e, F, 'viper'), e.x); e.hitOnce = true; }
        if (F.done(e)) { e.chain = false; recover(e, F, P2 ? 18 : 28); }
        break;
      }
      // the viper over its own back: gaping at him over the goat's horns (the tell); and if he is not there, the goat is
      case 'overWind': if (F.done(e)) { go(e, F, 'overHold'); e.hold = TELL.over; F.sfx('groan'); F.telegraph(e, 'heavy', e.hold, { hold: false, tip: anchor(e, F, 'sh') }); } break;
      case 'overHold': if (--e.hold <= 0) { go(e, F, 'over'); e.hitOnce = false; e.lt = 0; F.sfx('stab'); } break;
      case 'over': {
        if (fr >= 1) e.lt++; if (fr >= 1 && e.lt <= 6 && !e.hitOnce && !p.dead && lash(e, F, 0.4)) { F.hurt(share(e, F, 'viper'), e.x); e.hitOnce = true; }
        if (at('spent') && !e.hitOnce) { go(e, F, 'tangle'); e.hold = TANGLE[e.phase - 1]; F.sfx('squelch'); F.sfx('groan'); F.shake(6); F.freeze(4); const g = anchor(e, F, 'sh'); F.debris(e.x + g[0] * e.face, e.y + g[1], 8, ['#8f98b5', '#c3c8d8', '#f4f0e0']); break; }
        if (F.done(e)) recover(e, F, P2 ? 18 : 28); break;
      }
      case 'tangle': if (first && fr % 3 === 1) { F.sfx('step'); F.shake(3); const g = anchor(e, F, 'sh'); F.debris(e.x + g[0] * e.face, e.y + g[1], 3, ['#8f98b5', '#c3c8d8', '#f4f0e0']); } if (e.at % 34 === 20) F.sfx('groan');
        if (e.phase === 1 && e.hp <= e.hpMax / 2) e.hold = Math.min(e.hold, 1); if (--e.hold <= 0) go(e, F, 'untangle'); break;
      case 'untangle': if (F.done(e)) recover(e, F, P2 ? 14 : 22); break;
      // the charge (half life on): pawing the floor (the tell), the gallop, the skid; into the wall, or pulled up
      case 'paw': if (at('rake')) { F.sfx('step'); F.spawnFx('dust', e.x + e.face * 60, e.y - 3); } if (e.at === 1 && e.hold > 20) F.telegraph(e, 'heavy', e.hold, { hold: false, tip: anchor(e, F, 'eye') }); if (--e.hold <= 0) { go(e, F, 'run'); e.sp = 1.5; e.hitOnce = false; F.sfx('dash'); } break;
      case 'run': {
        e.sp = Math.min(5.6, e.sp + 0.3); const W = F.G.rw;
        e.x += e.face * e.sp; if (e.t % 8 === 0) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * 50, e.y - 3); }
        if (!e.hitOnce && !p.dead && F.overlap(hb(p), ram(e))) { F.hurt(share(e, F, 'charge'), e.x); e.hitOnce = true; }
        if (e.hitOnce || e.x < LIM + 40 || e.x > W - LIM - 40 || (p.x - e.x) * e.face < -100) { go(e, F, 'skid'); e.slam = false; }   // struck, the wall, or he is past
        break;
      }
      case 'skid': {
        const W = F.G.rw; e.sp = Math.max(0, e.sp - (e.hitOnce ? 0.5 : 0.35)); e.x = F.clamp(e.x + e.face * e.sp, LIM, W - LIM);
        if (e.at % 3 === 0 && e.sp > 0.6) F.spawnFx('dust', e.x + e.face * 92, e.y - 3);
        if (!e.hitOnce && !p.dead && F.overlap(hb(p), ram(e)) && e.sp > 2) { F.hurt(share(e, F, 'charge'), e.x); e.hitOnce = true; }
        if (!e.slam && (e.x <= LIM || e.x >= W - LIM)) {   // into the wall at the gallop: the hall rings, and it is dazed against it
          e.slam = true; F.shake(12); F.sfx('thud'); F.debris(e.x + e.face * 110, e.y - 60, 10, SMOKE); F.spawnFx('dust', e.x + e.face * 112, e.y - 40); F.spawnFx('dust', e.x + e.face * 104, e.y - 4);
          if (!e.hitOnce) { go(e, F, 'dazed', 'slam'); e.hold = 72; break; }
        }
        if (F.done(e) && e.sp <= 0) { e.slam = false; recover(e, F, 24); }
        break;
      }
      case 'dazed': if (e.anim === 'slam') { if (e.at === 8) F.sfx('groan'); if (F.done(e)) { show(e, F, 'dazed'); F.sfx('thud'); F.shake(4); } } if (--e.hold <= 0) go(e, F, 'rise'); break;
      case 'roar': {
        if (at('cry')) { F.sfx('rise'); F.freeze(5); for (let i = 0; i < 4; i++) { const m = anchor(e, F, FLAMES[i]); F.debris(e.x + m[0] * e.face, e.y + m[1], 4, FIRE); } } if (fr >= K(e, F, 'cry')) e.alight = true;
        if (e.at % 10 === 0 && fr >= K(e, F, 'cry') && fr < K(e, F, 'drop')) F.shake(6); if (at('drop')) { F.sfx('thud'); F.shake(6); for (const x of [60, 90]) F.spawnFx('dust', e.x + e.face * x, e.y - 3); }
        if (F.done(e)) { e.alight = true; recover(e, F, 24); }
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(14, 30) : F.irnd(24, 44); show(e, F, 'idle'); } break;
    }
  },

  // the hide turns a blade (a sixth, a grey figure, no flash); down on its forelegs choking, dazed, or at its own throat, a blow bites in full,
  // and what it resists is not turned there either (raw holds the halving: this undoes it); a weakness bites there 1.4 at most
  incoming(e, raw, a) { const k = OPEN[e.state]; e.grey = !k;
    let m = 1; if (k && a) { const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; for (const t of [a.cls, kind, a.el]) if (t) m *= this.weak.includes(t) ? 1.5 : this.resist.includes(t) ? 0.5 : 1; }
    return Math.max(1, Math.round(raw * (k ? k * Math.min(Math.max(m, 1), 1.4) / m : HIDE))); },   // (and a weakness, thrust and ice at once, bites there at most 1.4)
  hit(e, dmg, a, F) {
    if (e.phase === 1) { const low = Math.ceil(e.hpMax / 2) - 1; if (e.hp - dmg < low) e.hp = low + dmg; }   // the roar comes before it can be ended
    if (!e.grey || e.hp - dmg <= 0) { e.grey = false; return true; }
    e.grey = false; e.flash = 0; e.hp = Math.max(1, e.hp - dmg);
    if (!a.quiet) { F.number(e.x + e.face * 16, e.box[1] - 8, dmg, '#8f98b5'); F.sfx('step'); }
    return false;
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, one = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = ONE; F.drawFrame(ctx, e, n, Math.round(x), Math.round(y), flip, null); e.atlas = a; };   // the camera; and a loose piece (never flashed with it)
    for (const q of e.patches) one('patch_' + ((q.t >> 2) % 4), q.x - cx, q.y - cy, (q.t >> 5) & 1);
    // its fire goes past the far side of the lion's head: the hose always, a ball of it till it is clear of his nose
    const J = (F.G.foeShots || []).filter((s) => s.from === e && !s.dead); if (J.length) { drawJet(ctx, J.filter((s) => s.jet !== undefined).map((s) => ({ x: s.x, y: s.y, t: s.t, n: s.jet })), HOSE, cx, cy, e.x + e.face * 50, e.y - 120, e.face, (e.t || 0)); for (const s of J) if (s.ball && past(e, s)) ball(ctx, s, s.x - cx, s.y - cy, F); }
    // in the air: its shadow on the boards, under it, wide and thin while it is high (on a phone the beast itself is half over the top of the picture then)
    if (e.state === 'leap') { const h = Math.max(0, e.floor - e.y), w = Math.round(96 - h * 0.16), x = Math.round(e.x + e.face * 20 - cx), y = Math.round(e.floor - cy); ctx.fillStyle = OUT; ctx.fillRect(x - w, y, w * 2, 2); ctx.fillRect(x - w + 9, y + 2, w * 2 - 18, 2); ctx.fillRect(x - w + 24, y + 4, w * 2 - 48, 1); }
    const an = F.an(e), i = F.frame(e); if (!an) return; for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy);
    const T = (e.t || 0) + (e.dt || 0);
    // the goat's fire has the lion's mane: one blaze along the top of it, and the hair alight under it (laid back by the gallop); it sinks as the beast dies
    if (e.alight && !(e.dying && e.dt > 56)) { const P = FLAMES.map((k) => an[k] && an[k][i]).filter(Boolean).map((m) => [e.x + m[0] * e.face, e.y + m[1]]); if (P.length > 1) drawCrest(ctx, P, e.dying && e.dt > 20 ? 1 - (e.dt - 20) / 36 : 1, -e.face * (e.state === 'run' ? 1.5 : 0.22), e.face, cx, cy, T >> 1); }
    // the fire in the goat's open throat: a flame stands up out of its mouth while the throat can be cut
    if (open(e, F)) { const m = anchor(e, F, 'gm'); one('throat_' + ((T >> 2) % 4), sx + (m[0] - 1) * e.face, sy + m[1] + 2, e.face < 0); }
    // choked: the fire bursts back out of the goat's mouth, where it was cut
    if (e.state === 'choked' && e.ck < 26 && e.burst) drawBurst(ctx, e.burst[0], e.burst[1], e.ck, 26, e.face, cx, cy, T >> 1);
    for (const q of e.smoke) one('smoke_' + Math.min(5, Math.floor(q.t / 8)), q.x - cx + q.d * 24 * (1 - Math.exp(-q.t / 9)) + Math.sin(q.t / 9 + q.x) * 2, q.y - cy - q.t * q.t / 44, q.f);
  },

  die(e, F) {
    e.state = 'death'; show(e, F, 'death'); e.dt = 0; e.vx = 0; e.lf = -1; e.counterArt = null; F.shake(9);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const q of e.patches) F.spawnFx('dust', q.x, q.y - 4); e.patches.length = 0;   // its fire on the floor dies with it
    return true;
  },
  // (it does not lie there for ever: the hunters are waiting next door, and they have it, src/scenes/folk.js)
  // its death: all three heads cry out; the goat's legs go, then the lion's; and the three of them lie down together
  dieThink(e, F) {
    e.dt++; tickPatches(e, F); unwedge(F); if (e.y < e.floor) { e.vy = Math.min(7, Math.max(0, e.vy) + 0.3); e.y = Math.min(e.floor, e.y + e.vy); e.at = Math.min(e.at, 4); if (e.y >= e.floor) { e.ground = true; e.vy = 0; F.sfx('thud'); F.shake(6); dustAt(e, F); } }   // killed in its leap: the house lets a dying lord hang, so it comes down by itself
    const fr = F.frame(e), first = fr !== e.lf, at = (n) => first && fr === K(e, F, n), dust = (...X) => { for (const x of X) F.spawnFx('dust', e.x + e.face * x, e.y - 4); }; e.lf = fr;
    if (e.dt === 2) F.sfx('groan'); if (e.dt < 10 && e.dt % 4 === 0) F.shake(6);
    if (at('legs')) { F.sfx('thud'); F.shake(5); dust(-50, -24); } if (at('down')) { F.sfx('thud'); F.shake(8); dust(-30, 60, 100); } if (at('look')) F.sfx('groan'); if (at('lay')) { F.sfx('step'); dust(80); } if (at('still')) F.sfx('step');
    if (e.alight && e.dt > 20 && e.dt < 60 && e.dt % 9 === 0) cough(e, F, FLAMES[Math.min(3, ((e.dt - 20) / 9) | 0)]);   // the fire in the mane goes out, flame by flame
    if (F.done(e)) { e.patches.length = 0; e.smoke.length = 0; F.gone(e); }
  },
};

// ---------------------------------------------------------------- helpers
function dustAt(e, F) { for (const x of [-40, 10, 60]) F.spawnFx('dust', e.x + e.face * x, e.floor - 4); }
function quiet(e, fn) { const c = e.liveCycle; e.liveCycle = true; const r = fn(); e.liveCycle = c; return r; }   // a blow with no spray of the house's sparks over it
const LIM = 140;   // how near a wall its middle comes at the gallop: the lion's head meets the wall's face
const OUT = '#140d1f', RAKE = [92, -114, 58, 76], ARM = [62, -76, 34, 38], FLAMES = ['ma', 'mb', 'mc', 'md', 'me'];   // where the raking paw goes, ahead and over the floor: from over a standing man down to 38, over a crouching one; and the foreleg behind it
const K = (e, F, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 99 : k; };   // a picture of the clip that plays, by the name its painter gave it
const until = (an, i) => { let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; };
const show = (e, F, clip) => { e.atlas = IN2[clip] ? TWO : ONE; F.anim(e, clip, clip !== 'idle' && clip !== 'walk'); };
function go(e, F, state, clip) { e.state = state; show(e, F, clip || state); e.at = 0; e.lf = -1; e.fired = 0; }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; show(e, F, 'idle'); }
const share = (e, F, m) => Math.round(F.st(e).atk * DMG[m]);
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [0, -100]; }
// its body, for his blade: the goat's haunch to the lion's muzzle (not the tail, nor the goat's head up on its back), lower when it crouches, runs or lies
function setBox(e) {
  const low = /^(crouch|crouchHold|run|paw|skid|land|choked|rise|dazed)$/.test(e.state), up = e.state === 'leap', h = e.state === 'choked' ? 64 : low ? 76 : 88, b = e.box || (e.box = [0, 0, 0, 0]); b[0] = e.face > 0 ? e.x - 60 : e.x - 96; b[1] = e.y - h - (up ? 14 : 0); b[2] = 156; b[3] = up ? h - 22 : h;   // (in the air its legs are gathered under it)
}
// what strikes at the gallop: the lowered heads, the breast and the forelegs
const ram = (e) => [e.face > 0 ? e.x - 40 : e.x - 92, e.y - 76, 132, 76];
// a man in its mass while it waits is shouldered out of it, toward the side he is nearer (only a slide passes)
function shove(e, F) {
  const p = F.p, b = e.box; if (p.dead || !p.onGround || p.state === 'slide') return;
  const x0 = b[0] - 6, x1 = b[0] + b[2] + 6; if (p.x <= x0 || p.x >= x1 || p.y <= b[1] + 8) return;
  const s = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face, v = Math.min(s > 0 ? x1 - p.x : p.x - x0, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  if (!F.nudge(p, s * v)) F.nudge(p, -s * Math.min(4, s > 0 ? p.x - x0 : x1 - p.x));
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}
// the engine's knock-back can sink the lowest of him into a wall (src/player.js): while it lives, a man sunk into stone is
// put back beside it (only the band just over his feet is felt, so nothing a crouch or a slide stands under moves him)
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }
// one thing at a time: nothing new while its fire is in the air or the house's guard is up
const busy = (e, F) => !!e.counterArt || (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token);
// a man over its back, within the viper's reach of it there
const overhead = (e, F) => { const p = F.p, up = e.y - p.y, a = F.dx(e) * e.face; return up > 84 && up < 176 && a > -30 && a < 84; };
function pick(e, F, dx, ad, P2, k) {
  const p = F.p, behind = dx * e.face < 0 && ad > 48 && ad < 230, up = e.y - p.y, above = up > 40, gallery = above && up < 150 && ad < 240;
  let opts;
  if (overhead(e, F) && e.t > e.overAt) opts = ['over'];                                                 // the viper wants a man over its back
  else if (above) opts = gallery ? ['breath', 'pounce', 'sweep'] : up >= 200 ? ['lob', 'sweep', 'lob'] : ['breath', 'sweep', 'sweep'];   // the goat wants a man up in the galleries (its hose reaches the highest, and its fire lobbed falls on him there); the lion reaches the lowest
  else if (behind) opts = ['tail', 'tail', P2 ? 'charge' : 'pounce'];                                    // the viper wants a man behind
  else if (P2) opts = ad > 220 ? ['charge', 'breath', 'charge', 'sweep'] : ad > 150 ? ['pounce', 'breath', 'sweep'] : ['rake', 'rake', 'pounce', 'sweep'];   // the lion's charge wants a man far off
  else opts = ad > 150 ? ['pounce', 'breath', 'breath'] : ['rake', 'rake', 'pounce', 'breath'];          // the goat wants a man far off, the lion one near
  if (e.sore) opts = opts.filter((c) => c !== 'breath' && c !== 'sweep' && c !== 'lob'); if (!opts.length) opts = behind ? ['tail'] : ['pounce'];
  let c = opts[F.irnd(0, opts.length - 1)];
  if (e.last[0] === c && e.last[1] === c) c = opts.find((o) => o !== c) || (c === 'rake' ? 'pounce' : c);
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2;
  if (c !== 'breath' && c !== 'sweep' && c !== 'lob') e.sore = false;
  if (c !== 'tail' && c !== 'over' && dx * e.face < 0) { e.next = c; go(e, F, 'turn'); } else start(e, F, c, P2, k);
}
function start(e, F, c, P2, k) {
  if (c === 'pounce') go(e, F, 'crouch');
  else if (c === 'rake') { go(e, F, 'rake'); F.sfx('groan'); }
  else if (c === 'over') { go(e, F, 'overWind'); e.overAt = e.t + 660; }
  else if (c === 'breath' || c === 'sweep' || c === 'lob') { e.sweep = c === 'sweep'; e.lob = c === 'lob'; e.spit = false; e.spits = c === 'sweep' ? 1 : P2 ? 3 : 2; go(e, F, 'breathWind'); }
  else if (c === 'tail') tail(e, F);
  else { go(e, F, 'paw'); e.hold = Math.round(TELL.charge * k); }
}
function tail(e, F) { const dx = F.dx(e); e.hi = e.y - F.p.y > 40 || !F.p.onGround && e.y - F.p.y > 24; e.face = -Math.sign(dx) || e.face; go(e, F, 'tailWind', e.hi ? 'tailWindHi' : 'tailWind'); }   // (the high one from a coil held down behind, the low one from a height)
// after half life the viper follows the others: a man behind it when a pounce lands or a breath ends gets the viper at once
function viper(e, F, P2) { const dx = F.dx(e); if (!P2 || F.p.dead || dx * e.face >= 0 || Math.abs(dx) > 220) return false; e.chain = true; tail(e, F); return true; }
// the viper's lash: along the snake, from its root on the goat's haunch (or, over its back, from u0 of the way) to its head, on the frame it is out
function lash(e, F, u0 = 0) {
  const P = ['st', 'sa', 'sb', 'sh'].map((k) => anchor(e, F, k)), hbx = hb(F.p);
  for (let i = 0; i <= 12; i++) { const u = i / 12, j = Math.min(2, Math.floor(u * 3)), v = u * 3 - j; if (u < u0) continue; const x = e.x + (P[j][0] + (P[j + 1][0] - P[j][0]) * v) * e.face, y = e.y + P[j][1] + (P[j + 1][1] - P[j][1]) * v, s = i === 12 ? 14 : 8; if (F.overlap(hbx, [x - s, y - s, s * 2, s * 2])) return true; }
  return false;
}
// the goat's throat, open while its head is thrown back with the fire in it
const open = (e, F) => e.state === 'breathHold' || (e.state === 'breathWind' && F.frame(e) === 1);
function throat(e, F) { const m = anchor(e, F, 'gm'), x = e.x + (m[0] + 2) * e.face, y = e.y + m[1] + 4; return [x - 23, y - 23, 46, 46]; }   // (the goat's head, its throat and the flame out of it)
// a cut of his own blade into the open throat (his blade's box this tick: never a spell, a thrown blade or a familiar),
// and only coming DOWN on it by a way over the lion's back: after a Raven Step or the Gallows Heel, or dropped from footing
// over its floor (a gallery). How high he is does not count (boots and a scarf lift a hop): how he got there does. A blade
// that meets it any other way (a hop from the floor) only makes the jaws snap shut on nothing over his head, spitting
// embers down, and the throat stays open
const DROP = 48, LEAP = 72, BURST = 0.04;   // over the floor it stands on: the footing a drop is from, and how high he must have been since he left it (over its head); what the fire bursting back out bites
function cut(e, F) {
  const p = F.p, a = p.atk, ab = F.atkBox(); if (!a || !ab || a.choked || p.dead || p.onGround || !F.overlap(ab, throat(e, F))) return false;
  const way = (p.airJumps > 0 || e.heel || e.y - (e.footY ?? e.y) >= DROP) && e.y - (e.peak ?? p.y) >= LEAP;   // (a twitch of a second jump off the floor is not over its head)
  if (!way) { clack(e, F, a); return false; }
  if (p.vy <= 0) return false;   // (on his way up: the cut is on the way down; the same swing still gets there)
  a.choked = true; e.chokes++;
  go(e, F, 'choked', 'choke'); e.hold = CHOKE[e.phase - 1]; e.ck = 0; e.vx = 0; { const m = anchor(e, F, 'gm'); e.burst = [e.x + m[0] * e.face, e.y + m[1]]; }
  F.shake(10); F.freeze(8); F.sfx('thud'); F.sfx('groan');
  const m = anchor(e, F, 'gm'); F.debris(e.x + m[0] * e.face, e.y + m[1], 14, FIRE); for (let i = 0; i < 4; i++) F.spawnFx('spark', e.x + (m[0] + F.rnd(-10, 10)) * e.face, e.y + m[1] + F.rnd(-10, 6));
  const b = Math.round(e.hpMax * BURST), low = e.phase === 1 ? Math.ceil(e.hpMax / 2) - 1 : 1, bit = Math.max(0, Math.min(b, e.hp - low));   // the burst bites it, whatever he cut with
  if (bit > 0) { e.hp -= bit; F.number(e.x + m[0] * e.face, e.y + m[1] - 10, bit, FIRE[2]); }
  for (const q of e.patches) F.spawnFx('dust', q.x, q.y - 4); e.patches.length = 0;   // its fire on the floor gutters out with it
  return true;
}
// the wrong way in: the goat's jaws snap shut over his head on nothing, and spit embers down at him (once a swing)
function clack(e, F, a) {
  if (a.clack) return; a.clack = true; const m = anchor(e, F, 'gm'), x = e.x + m[0] * e.face, y = e.y + m[1];
  F.sfx('knock'); F.shake(2); F.debris(x, y + 6, 6, FIRE); F.spawnFx('spark', x, y + 8); F.spawnFx('spark', x - 6 * e.face, y + 12);
}
// a puff of black smoke: coughed out of the goat's mouth and away from its face, then up; or where a flame of the mane has gone out
function cough(e, F, k = 'gm') { const m = anchor(e, F, k); e.smoke.push({ x: e.x + m[0] * e.face, y: e.y + m[1] - (k === 'gm' ? 0 : 6), t: 0, f: (e.t >> 1) & 1, d: k === 'gm' ? e.face : 0 }); }
// the fire in the goat's throat: embers drift up out of its mouth
function glow(e, F) { if (e.t % 7 === 0) { const m = anchor(e, F, 'gm'); F.spawnFx('spark', e.x + m[0] * e.face, e.y + m[1]); } }

// ---- fire: a fan of fireballs spat at him; each burns a while where it falls
function fan(e, F, n) {
  const p = F.p, m = anchor(e, F, 'gm'), x0 = e.x + m[0] * e.face, y0 = e.y + m[1];
  const a0 = Math.atan2(p.y - 26 - y0, p.x - x0), sp = 3.4;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i - (n - 1) / 2) * 0.2;
    F.shoot(e, { atlas: ONE, x: x0, y: y0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 0.03, r: 6, dmg: share(e, F, 'fire'), parry: true, life: 200, own: true, ball: true, draw: drawFire,
      onEnd: (s, F2) => { if (s.t < s.life && !s.parried) patch(e, F2, s.x, s.y); F2.spawnFx('spark', s.x, s.y); } });
  }
}
// the lob: at a man up in the highest gallery the goat spits its fire up over him, to fall on him and beside him. Coming
// down on his head, not at his blade, it cannot be cut: step out from under it, or come down
function lob(e, F, n) {
  const p = F.p, m = anchor(e, F, 'gm'), x0 = e.x + m[0] * e.face, y0 = e.y + m[1], g = 0.14, ty = p.y - 8, at = (i) => p.x + (i - (n - 1) / 2) * 24;
  let top = ty - 80; for (let i = 0; i < n; i++) for (let y = ty; y > ty - 96; y -= 4) if (F.solid(at(i), y)) { top = Math.max(top, y + 14); break; }   // well over his head (under the vault), to come down on it
  const vy = -Math.sqrt(2 * g * Math.max(20, y0 - top)), T = Math.round(-vy / g + Math.sqrt(2 * Math.max(4, ty - top) / g));
  F.rune(p.x, p.y, T, { w: (n - 1) * 24 + 16 });   // where it will come down, marked on the boards under him all the way
  for (let i = 0; i < n; i++) {
    const tx = at(i);
    F.shoot(e, { atlas: ONE, x: x0, y: y0, vx: (tx - x0) / T, vy, g, r: 6, dmg: share(e, F, 'fire'), life: 200, own: true, ball: true, draw: drawFire,
      onEnd: (s, F2) => { if (s.t < s.life) patch(e, F2, s.x, s.y); F2.spawnFx('spark', s.x, s.y); } });
  }
}
// the sweep: a hose of fire along the goat's heading, frame by frame from the floor up over its head
function stream(e, F) {
  const an = F.an(e), i = F.frame(e), n = Math.min(an.frames.length - 1, i + 1), t0 = until(an, i), u = Math.min(1, (e.at - t0) / an.dur[i]), mix = (k) => [0, 1].map((q) => an[k][i][q] + (an[k][n][q] - an[k][i][q]) * u);   // (between two pictures of it too: one stream, and no steps in it)
  const m = mix('gm'), g = mix('gd'), l = Math.hypot(g[0], g[1]) || 1, x0 = e.x + m[0] * e.face, y0 = e.y + m[1], sp = 4.2;
  const lc = e.liveCycle; e.liveCycle = lc || e.at > 1;   // (one spray of sparks at its mouth as it opens, not one a gout)
  F.shoot(e, { atlas: ONE, x: x0, y: y0, vx: (g[0] / l) * e.face * sp, vy: (g[1] / l) * sp, r: 6, dmg: share(e, F, 'sweep'), life: HOSE - Math.max(0, e.at - 14) * 1.4 | 0, own: true, jet: e.at >> 1, draw: () => {},
    onEnd: (s, F2) => { if (s.t < s.life) patch(e, F2, s.x, s.y); } }); e.liveCycle = lc;
}
const HOSE = 48, past = (e, s) => (s.x - e.x) * e.face < 134 && s.t < 70;   // how long a gout of the hose lives; is a ball still going by the lion's head
function ball(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 8)); F.drawFrame(ctx, s, 'fire_' + (((a % 16) + 16) % 16) + ((s.t >> 2) & 1 ? 'b' : ''), sx, sy, false, null); }
function drawFire(ctx, s, sx, sy, F) { if (!past(s.from, s)) ball(ctx, s, sx, sy, F); }   // (till then the lord draws it, behind himself)
function patch(e, F, x, y) {
  if (e.dead) return; const f = F.floorAt(x, y - 16, y + 20); if (f === null) return;
  if (e.patches.some((q) => Math.abs(q.x - x) < 20 && q.y === f)) return;
  e.patches.push({ x, y: f, t: 0 }); if (e.patches.length > 8) e.patches.shift();
}
function tickPatches(e, F) {
  if (e.smoke.length) { for (const q of e.smoke) q.t++; e.smoke = e.smoke.filter((q) => q.t < 48); }
  const p = F.p;
  for (const q of e.patches) { q.t++; if (!p.dead && p.onGround && Math.abs(p.y - q.y) < 4 && Math.abs(p.x - q.x) < 16) F.hurt(share(e, F, 'patch'), q.x); }
  e.patches = e.patches.filter((q) => q.t < 150);
}
