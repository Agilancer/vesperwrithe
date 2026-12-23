// The Burnt Chandler, boss of the Cinder Quarter in the City State of Phobos (src/phobos.js): the chandler who would
// not leave his shop when the quarter burned, and came out of the fire grown into his own tallow. Art:
// tools/art/bosses/cinder.mjs (each picture is cut up, `more` names its other pieces; the tallow on him is a layer of its
// own, wax_<anim>; what burns on him is drawn here). The hall is painted whole (tools/art/phobos/chandlery.mjs).
// He stands in the middle of it like a dead candle, every wick out. A man comes in, and he lights.
//   the Fling   he carries the great ladle round behind him, low, and holds it there while what is in it takes fire (the
//               tell), then heaves it round and up and over: gobs of burning tallow arc out at him and round him, and lie
//               burning on the floor for a while.
//   the Smash   he lifts the ladle up over his head and back and holds it (the tell), then the whole weight of it comes down
//               before him. All along the shaft and under the bowl it strikes; in close, under his arms, it does not.
//   the Snuffer he turns the bowl over, holds it out at arm's length over a man's head as one snuffs a candle, and walks
//               after him with it. When it hangs over him (or he tires of it) he stands, a ring shows on the stones under
//               it, and he claps it down, going down on one knee behind it. Get out from under. It puts out whatever burns
//               where it lands. In his second phase he does it twice.
//   the Flare   he stands the ladle on its tail like a sceptre, throws his head back and blazes up (the tell); coals drop
//               from the burnt beams, a ring on the floor under each.
//   the Spill   a man close in: he folds up on himself and seethes (the tell), then it boils off him onto the floor both
//               ways at once. Step back out of it, jump it, or get up on a shelf.
//   the Cast    pressed at close quarters he tips a ladleful over his own head and stands in it while it sets: a candle,
//               burning. Light blows chip it. A heavy blow breaks it off him and he reels, open. Left alone it cracks, he
//               shudders in it (the tell), and it bursts off him: stand back.
// At half his life he reels and the tallow slides off him into a pool, his face in it: what stands up out of it is a
// charred frame with fire in its cracks. He is quicker; he leaves burning drips where he walks; he throws five gobs; his
// Smash sends fire running along the floor both ways (jump it).
// THE LADLE (his own): after the Smash the ladle stays bedded in the ash a moment while he tugs at it, and it glints. A blow
// on its bowl springs it and throws the ash over his head: his flame goes out with a hiss (and the fire in his cracks), which
// takes a sixteenth of his life, and every blow bites half as deep again while he stands dark (150 ticks, 120 in his
// second phase); then he blazes up again with a Flare. Once it has doused him the ladle does not bed in again for ten
// seconds (eight in his second phase).
import { lean, struck, own } from './openings.js';
import { zap, anchor, frameStart, dirIndex, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], WAXC = ['#b8a48c', '#e2d6b6', '#7a6260'], SOOT = ['#141018', '#221c28', '#342c3c'], G_ = 0.3;
const LEDGES = [[8, 12, 4], [67, 71, 4], [14, 24, 8], [55, 65, 8], [33, 37, 4], [42, 46, 4]];

// The frames a blow is counted from. Fling, Smash: held from frame 3, away and down on tick 38. The Snuffer: held out at
// frame 2, clapped down at frame 5, twenty-nine ticks after. The Cast is on him at frame 3.
const HOLD = 3, AWAY = 7, OVER = 2, CLAP = 5, SET = 3;
const REACH = 240, SHELL = 100, CRACK = 26, FIRST = 44, NEXT = 62;   // how far out the bowl hangs; how long his shell stands, and how long it shudders first
const CROWN = { anchor: 'wick', rate: 0.2, embers: 0.12, size: 2, cap: 16, at: [[0, -14, 3]] };
const CHARRED = { anchor: 'skull', rate: 0.7, embers: 0.16, size: 2, cap: 28, at: [[0, -10, 8], [-34, 34, 10], [-22, 62, 10], [-40, 84, 8]] };
export default lean({
  area: 'cinder', id: 'cinder', name: 'The Burnt Chandler', remains: true,
  hp: 720, atk: 9, def: 0, xp: 260, gold: [90, 160], w: 40, h: 220, armour: true, touch: 0,
  weak: ['ice'], resist: ['fire'], immune: [],
  // alight (src/flames.js): sparks off the great wick, then off the fire in the cracks of what is left; the remains are cold
  flame: (e) => (!lit(e) || e.st === 'dying' ? null : bare(e) ? CHARRED : CROWN),

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of LEDGES) A.plat(o + x0, o + x1, F0 - up);
    A.ent('candle', 5, F0); A.ent('candle', A.W - 6, F0);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.castCd = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.globs = []; e.pools = []; e.embers = []; e.fires = []; e.bits = []; e.fx = []; e.waxAt = null; e.dripX = e.x; e.wicks = 9; e.shardsAt = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.waxAt = e.x - e.face * 150; }
    else { F.anim(e, 'dark'); e.wicks = 0; }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (e.st === 'melt' || e.st === 'intro' || e.st === 'wait') return false;
    if (e.st === 'cast' && e.at >= frameStart(F, e, SET)) {   // he stands in his shell: it takes a heavy blow to break it
      const x = e.x + Math.sign(F.p.x - e.x || 1) * 30, y = F.p.y - 40;
      if (a.quiet) return false;
      if (a.cls !== 'heavy' || !own(a)) { e.jar = 10; e.flash = 0; F.sfx('step'); burst(e.bits, x, y, 5, WAXC, { sx: 4, sy: 3 }); return false; }
      shatter(e, F, 1); e.st = 'reel'; e.tm = 0; F.anim(e, 'reel', true); e.openT = 66; e.castCd = 480; F.shake(8); F.sfx('slam'); F.freeze(4); return;
    }
    if (own(a) && !(e.openT > 0)) e.press++;   // he is being pressed while he is shut: he will not stand it long
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F); if (e.dcd > 0) e.dcd--; if (e.castCd > 0) e.castCd--; if (e.jar > 0) e.jar--; if (e.press > 0 && F.G.tick % 90 === 0) e.press--;
    const dx = p.x - e.x, ad = Math.abs(dx);
    switch (e.st) {
      // every wick is out. They catch one after another, up his back, then the great one; and he blazes up
      case 'wait': go('intro', 'dark'); e.harmless = true; break;
      case 'intro':
        if (e.anim === 'dark') { if (tm >= 6 && tm % 6 === 0 && e.wicks < 6) { e.wicks++; F.sfx('candle'); } if (tm === 46) { F.face(e); F.anim(e, 'flare', true); F.sfx('groan'); } break; }
        if (e.at === frameStart(F, e, 2)) { F.shake(6); F.sfx('cast'); }
        if (F.done(e)) { e.wicks = 9; e.harmless = false; go('idle', 'idle'); e.cd = 26; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('melt', 'melt'); e.harmless = true; F.sfx('groan'); break; }
        if (casts(e, F, ad)) { go('cast', 'cast'); F.face(e); e.press = 0; F.sfx('creak'); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        const up = p.y < e.fl - 40, r = Math.random();
        let k = up ? (r < 0.6 ? 'fling' : 'flare')
          : ad < 110 ? (r < 0.62 ? 'spill' : 'smash')
            : ad < 300 ? (r < 0.4 ? 'smash' : r < 0.76 ? 'snuff' : 'fling')
              : (r < 0.5 ? 'fling' : r < 0.74 ? 'snuff' : 'walk');
        if (e.n % 4 === 0) k = 'flare';
        if (k === e.last && Math.random() < 0.7) k = k === 'smash' ? 'snuff' : k === 'snuff' ? 'smash' : k === 'spill' ? 'smash' : k === 'fling' ? (up ? 'flare' : 'snuff') : 'fling';
        e.last = k; e.hitOnce = false;
        if (k === 'walk') { go('walk', P2 ? 'walk2' : 'walk'); e.cd = 50 + F.irnd(0, 30); }
        else if (k === 'fling') { go('fling', 'fling'); F.sfx('creak'); }
        else if (k === 'smash') { go('smash', 'smash'); F.sfx('groan'); }
        else if (k === 'snuff') { go('snuff', 'snuff'); e.claps = P2 ? 2 : 1; e.stalked = false; F.sfx('creak'); }
        else if (k === 'spill') { go('spill', 'spill'); F.sfx('squelch'); }
        else { go('flare', 'flare'); F.sfx('candle'); }
        break;
      }
      case 'fling': fling(e, F, go, P2); break;
      case 'smash': smash(e, F, go, P2); break;
      case 'tug': tug(e, F, tm, go, P2); break;
      case 'stalk': case 'snuff': snuff(e, F, tm, go, P2); break;
      case 'doused':
        if (tm % 10 === 0) e.x += tm & 8 ? 1 : -1;
        if (tm === (P2 ? 112 : 142)) { F.anim(e, 'spill', true); } if (tm > (P2 ? 120 : 150)) { e.wicks = 9; go('flare', 'flare'); F.sfx('candle'); }   // and he blazes up again
        break;
      case 'spill': spill(e, F, tm, go, P2); break;
      case 'cast': cast(e, F, tm, go); break;
      case 'flare':
        if (e.at === frameStart(F, e, 2)) {   // coals from the burnt beams: a bar on the floor under each, then they drop
          F.sfx('cast'); F.shake(3); const n = P2 ? 7 : 5;
          for (let i = 0; i < n; i++) { const x = F.clamp(i === 0 ? p.x : p.x + (i & 1 ? 1 : -1) * Math.ceil(i / 2) * F.rnd(70, 110), e.o + 40, e.o + 80 * TT - 40); e.embers.push({ x, y: 58, vy: 0, t: -16 - i * 5 });  }
        }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 36 : 44; }   // (the last coal is down before he lifts the ladle again)
        break;
      case 'reel': e.x -= e.face * Math.max(0, 1.6 - tm * 0.12); if (F.done(e)) e.at = 10; if (tm > 62) { go('idle', 'idle'); e.cd = 20; } break;
      case 'melt':
        if (e.at === frameStart(F, e, 1)) { F.sfx('squelch'); F.shake(6); burst(e.bits, e.x, e.y - 160, 16, WAXC, { sx: 4, sy: 2 }); }
        if (e.at === frameStart(F, e, 2) || e.at === frameStart(F, e, 3)) { F.sfx('squelch'); F.shake(3); burst(e.bits, e.x, e.y - 80, 12, WAXC, { sx: 5, sy: 2 }); }
        if (e.at === frameStart(F, e, 6)) { e.waxAt = e.x - e.face * 16; F.sfx('groan'); F.sfx('cast'); F.shake(9); burst(e.bits, e.x, e.y - 120, 26, FIRE, { sx: 6, sy: 6, g: 0.05 }); }
        if (F.done(e)) { e.ph = 2; e.harmless = false; go('idle', 'idle'); e.cd = 16; }
        break;
    }
    e.x = F.clamp(e.x, e.o + 70, e.o + 80 * TT - 70);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, put = (n, x, y, flip = false) => F.drawFrame(ctx, e, n, Math.round(x) - cx, Math.round(y) - cy, flip, null);
    if (e.waxAt !== null) put('waxpool', e.waxAt, fl);
    if (e.shardsAt !== null) put('shards', e.shardsAt, fl);
    for (const q of e.pools) if (q.t < q.life - 24 || (q.t >> 2) & 1) put((q.cold ? 'low' : 'pool') + (((tk >> 3) + q.k) & 3), q.x, fl);
    const down = e.st === 'dying' && e.tm > 60, i = frameOf(e, F), jx = sx + (e.jar > 0 ? ((e.jar >> 1) & 1 ? 1 : -1) : 0), f = e.face < 0;
    const pose = (clip) => { const an = trackOf(e, F, clip); if (!an) return; const j = Math.min(i, an.frames.length - 1); for (const n of [an.frames[j], ...an.more[j]]) if (n) F.drawFrame(ctx, e, n, jx, sy, f); };
    const at = (key) => { const an = F.an(e), a = an && an[key] && an[key][i]; return a ? [e.x + e.face * a[0], e.y + a[1]] : null; };
    const burns = lit(e) && !down, big = (e.anim === 'flare' && i > 1) || (e.anim === 'melt' && i === 6), B = bare(e) || (e.anim === 'melt' && i === 6), sk = at('skull');
    if (burns && B && sk) put((big ? 'roar' : 'crown') + ((tk >> 2) & 3), sk[0], sk[1] + 6);   // (behind his crown: its points stand up black in it)
    pose(e.anim);
    if (e.ph === 1 || e.st === 'melt' || (e.anim === 'cast' && i > 1)) pose('wax_' + e.anim);
    if (e.st === 'cast' && e.setT >= FIRST) cracks(ctx, jx, sy, f ? -1 : 1, e.setT < NEXT ? 0.24 : e.setT < SHELL - CRACK ? 0.5 : 0.62 + 0.38 * (e.setT - SHELL + CRACK) / CRACK);
    if (!B && burns) {
      for (let q = 0; q < 5; q++) if (e.wicks > q) { const c = at('c' + q); if (c) put('wick' + (((tk >> 2) + q * 3) & 3), c[0], c[1] + 1); }
      const gone = e.anim === 'melt' && i > 1, w = gone ? sk : at('wick'); if (w && e.wicks > 5) put((big ? 'blaze' : 'great') + ((tk >> 2) & 3), w[0], w[1] + (gone ? 4 : 2));   // (the great candle goes first, and the fire sits in his crown)
    }
    if (e.st === 'doused') { const w = at(e.ph === 2 ? 'skull' : 'wick'); if (w) for (const o of e.ph === 2 ? [-7, 5] : [0]) put('smoke' + (((tk >> 3) + (o & 3)) & 3), w[0] + o, w[1] - 2, o > 0); }
    if (down && e.tm < 130 && sk) put((e.tm < 84 ? 'great' : 'wick') + ((tk >> 2) & 3), sk[0], sk[1] + 3);
    if (e.st === 'dying' && e.tm >= 130 && sk) put('smoke' + ((tk >> 3) & 3), sk[0], sk[1]);
    for (const r of e.fires) put('run' + ((r.t >> 2) & 3), r.x, fl, r.d < 0);
    for (const g of e.globs) put('gob' + dirIndex(g.vx, g.vy, 8), g.x, g.y);
    for (const m of e.embers) if (m.t >= 0) put('coal' + ((m.t >> 2) % 3), m.x, m.y);
    for (const s of e.fx) { const j = s.t / s.per | 0; if (j >= s.wait) put(s.n + (s.n === 'shard' ? s.k : Math.min(3, j)), s.x, s.y, s.flip); }
    if (e.st === 'tug' && e.cue) { const a = tk * 0.16; glint(ctx, e.cue[0] - cx + Math.cos(a) * 25, fl - 32 - cy + Math.sin(a) * 7, tk); }   // (it runs round the bowl's rim: that is the thing to strike)
    for (const m of e.embers) mark(ctx, m.x - cx, fl - cy, 46, m.t > 18, tk);
    if (e.st === 'cast' && e.setT > SHELL - CRACK) mark(ctx, sx, fl - cy, 208, e.setT > SHELL - 16, tk);
    if (e.st === 'spill' && e.tm < (e.ph === 2 ? 40 : 48)) mark(ctx, sx, fl - cy, 248, e.tm > (e.ph === 2 ? 22 : 30), tk);
    if (e.st === 'stalk' || (e.st === 'snuff' && i >= OVER - 1 && i < CLAP)) { const b = at('bowl'); if (b) mark(ctx, e.markT > 0 ? e.x + e.face * 255 - cx : b[0] - cx, fl - cy, 78, e.markT > 0, tk); }
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.fires.length = 0; e.embers.length = 0; e.globs.length = 0; e.pools.length = 0;
    if (e.ph === 1) { e.ph = 2; e.waxAt = e.x - e.face * 16; burst(e.bits, e.x, e.fl - 110, 30, WAXC, { sx: 6, sy: 4 }); }   // (cut down in one stride past his change: the tallow goes with the blow)
    F.anim(e, 'death', true); F.shake(10); F.sfx('groan');
    return true;
  },
  // he is struck back, his knees go, he hangs on the ladle like a man on a staff, slides down it and lies along it, and
  // the fire in him goes down to a wick, and out
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e, F);
    if (tm === 10) F.sfx('thud'); if (tm === 22) { F.shake(6); F.sfx('slam'); }
    if (tm === 46) F.sfx('creak');
    if (tm === 54) { F.shake(10); F.sfx('slam'); F.sfx('squelch'); burst(e.bits, e.x + e.face * 60, e.fl - 4, 20, SOOT, { sx: 6, sy: 3 }); burst(e.bits, e.x + e.face * 60, e.fl - 8, 10, FIRE, { sx: 5, sy: 4 }); }
    if (tm > 60 && tm < 120 && tm % 9 === 0) burst(e.bits, e.x + F.rnd(-60, 80), e.fl - F.rnd(8, 26), 2, FIRE, { sx: 1, sy: 2, g: -0.05 });
    // what burning scraps of him lie about go out by themselves
    const R = F.G.gibs, g = tm > 66 && tm % 5 === 0 ? R.findIndex((q) => q.rest && q.fluid && q.fluid !== 'blood') : -1; if (g >= 0) { puff(e, 'smoke', R[g].x, R[g].y - 4, 7); R.splice(g, 1); }
    if (tm === 130) F.sfx('candle');
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, glint: (e) => (e.ph === 2 && e.skullAt ? [e.skullAt[0], e.skullAt[1] - 44] : null), hug: 0.1, hugN: 110, reel: (e) => e.st === 'doused', bite: (e) => (e.st === 'doused' ? 1.5 : 1), atk: (e) => /^(fling|smash|tug|stalk|snuff|spill|flare)$/.test(e.st) });

// ---------------------------------------------------------------- what he looks like
const lit = (e) => e.st !== 'wait' && e.st !== 'remains' && e.st !== 'doused' && e.wicks > 0, bare = (e) => e.ph === 2 && e.st !== 'melt' && !(e.st === 'cast' && e.at >= 16);
const FALLS = 50;   // (ticks a coal takes from the beams to the floor)
function trackOf(e, F, name) { const a = e.anim; e.anim = name; const an = F.an(e); e.anim = a; return an; }
function frameOf(e, F) { return F.frame(e); }
function glint(ctx, x, y, tk) {   // strike here
  x = Math.round(x); y = Math.round(y); const k = (tk >> 3) & 1 ? 3 : 2; ctx.fillStyle = FIRE[(tk >> 3) % 3]; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2); ctx.fillStyle = FIRE[2]; ctx.fillRect(x - 1, y - 1, 2, 2);
}
// the shell goes: cracks run down it from the top, the fire in him showing in them ([x, height] from his feet, facing right)
// They go down the hollows between the runnels and jump from one to the next, and no two stretches of one are as wide
const SPLIT = [[[13, 160], [12, 144], [17, 138], [16, 116], [4, 110], [5, 84], [11, 78], [10, 58]], [[-31, 156], [-32, 128], [-24, 122], [-25, 98], [-36, 90], [-35, 60]], [[37, 150], [38, 122], [31, 116], [32, 84], [40, 78], [39, 40]], [[4, 110], [-10, 106], [-12, 124], [-24, 122]], [[10, 58], [24, 52], [25, 30], [32, 22]], [[-25, 98], [-10, 88], [-12, 50], [-19, 44], [-18, 14]]];
const WIDE = [2, 4, 1, 3, 5, 2, 3, 1];
function cracks(ctx, sx, sy, f, k) {
  for (let pass = 0; pass < 2; pass++) for (let c = 0; c < SPLIT.length; c++) { const P = SPLIT[c], L = (P.length - 1) * Math.max(0, Math.min(1, k * 1.7 - (c > 2 ? 0.7 : c * 0.2)));
    for (let i = 0; i < L; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), m = Math.min(1, L - i) * n, W = WIDE[(i * 3 + c) & 7], up = Math.abs(y1 - y0) > Math.abs(x1 - x0);
      for (let q = 0; q <= m; q++) { const x = Math.round(sx) + f * Math.round(x0 + (x1 - x0) * q / n), y = Math.round(sy) - Math.round(y0 + (y1 - y0) * q / n), w = Math.max(1, Math.round(W * Math.min(1, 0.4 + q / 5, 0.4 + (n - q) / 5)));
        if (!pass) { ctx.fillStyle = '#302028'; if (up) ctx.fillRect(x - (w >> 1) - 1, y, k > 0.3 ? w + 2 : 2, 1); else ctx.fillRect(x, y - 1, 1, k > 0.3 ? 3 : 1); if (k <= 0.3 && up) { ctx.fillStyle = '#fbffe8'; ctx.fillRect(x - (w >> 1) + 1, y, 1, 1); } } else if (w > 1 || !up) { if (k > 0.3) { ctx.fillStyle = k > 0.6 ? '#f47a18' : '#c83a0c'; if (up) ctx.fillRect(x - (w >> 1), y, w, 1); else ctx.fillRect(x, y, 1, 1); if (k > 0.6 && up && w > 2) { ctx.fillStyle = FIRE[0]; ctx.fillRect(x - (w >> 1) + 1, y, w - 2, 1); } } } } } }
}
// where the bowl will come down: a dark-edged bar on the stones as wide as the bowl, that goes with it; hot: it is coming
function mark(ctx, x, y, w, hot, tk) {
  x = Math.round(x); y = Math.round(y); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#1a0810'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5);
  ctx.fillStyle = on ? '#ff7a6a' : hot ? '#d42a2a' : '#7a1220'; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#1a0810'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? '#ff7a6a' : '#a81c2a'; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
const puff = (e, n, x, y, per = 4, o = {}) => e.fx.push({ n, x, y, per, t: 0, wait: 0, flip: false, life: per * 4, ...o });
// the box he is struck in goes where his head and breast go, down with him when he sinks, and never grows past the old one
function setBox(e, F) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 50 + e.face * 40, e.fl - 50, 110, 50]; return; }
  const h = e.skullAt = F.an(e) ? anchor(e, F, 'skull') : [e.x + e.face * 44, e.fl - 214], r = Math.max(-20, Math.min(46, (h[0] - e.x) * e.face * 0.6 - 16)), t = Math.max(96, Math.min(228, e.fl - h[1] + 14));
  e.box = [e.x - 44 + e.face * r, e.fl - t, 88, t];
}

// ---------------------------------------------------------------- moves
function walk(e, F, P2) {
  const step = P2 ? 5 : 7;
  if (e.at % step === 0) {
    F.face(e); e.x += e.face * 5;
    if (e.at % (step * 6) === 0) { F.shake(1); F.sfx('thud'); }
  }
  drips(e, P2);
  if (Math.abs(F.p.x - e.x) < 180) e.cd = Math.min(e.cd, 3);
}
// what comes after a blow goes by half as fast again once the tallow is off him; what comes before it never does
const hurry = (e, F, P2, k) => { if (P2 && e.at > frameStart(F, e, k) && e.tm % 2 === 0) e.at++; };
function drips(e, P2) { if (P2 && Math.abs(e.x - e.dripX) > 70) { e.dripX = e.x; e.pools.push({ x: e.x - e.face * 30, t: 0, life: 150, k: e.pools.length % 3 }); } }

function fling(e, F, go, P2) {
  const p = F.p;
  if (e.at === frameStart(F, e, HOLD)) F.sfx('vial');
  if (e.at === frameStart(F, e, AWAY)) {   // away: gobs at him and round him
    F.sfx('swingHeavy'); const b = anchor(e, F, 'bowl'), n = P2 ? 5 : 3;
    for (let i = 0; i < n; i++) { const off = i === 0 ? 0 : (i & 1 ? 1 : -1) * Math.ceil(i / 2) * 64, tx = F.clamp(p.x + off, e.o + 40, e.o + 80 * TT - 40), ty = i ? e.fl : Math.min(e.fl, p.y - 8), T = 44 + i * 4; e.globs.push({ x: b[0], y: b[1], vx: (tx - b[0]) / T, vy: (ty - b[1]) / T - 0.5 * G_ * T, t: 0 }); }
  }
  hurry(e, F, P2, AWAY + 1); if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 24 : 40; }
}

function smash(e, F, go, P2) {
  const t0 = frameStart(F, e, AWAY), b = anchor(e, F, 'bowl');
  if (e.at === t0) {
    F.shake(P2 ? 11 : 8); F.sfx('slam'); F.sfx('squelch');
    burst(e.bits, b[0], e.fl - 4, 14, WAXC, { sx: 6, sy: 5 }); puff(e, 'splash', b[0], e.fl, 5);
    for (const d of [-1, 1]) for (let k = 0; k < 2; k++) { const T = 24 + k * 10, tx = b[0] + d * (50 + k * 46); e.globs.push({ x: b[0], y: e.fl - 20, vx: (tx - b[0]) / T, vy: -20 / T - 0.5 * G_ * T, t: 0, small: true }); }
    if (P2) for (const d of [-1, 1]) e.fires.push({ x: b[0], d, t: 0 });
  }
  if (e.at >= t0 && e.at < t0 + 5 && !e.hitOnce) {   // under the bowl, and along the shaft from past his hands; close in, under his arms, it goes over a man
    const x0 = e.x + e.face * 88, x1 = b[0] + e.face * 34; if (zap(F, Math.min(x0, x1), e.fl - 62, Math.abs(x1 - x0), 62, Math.round(F.st(e).atk * 1.15), e.x)) e.hitOnce = true;
  }
  if (e.at === frameStart(F, e, AWAY + 1) + 4 && !(e.dcd > 0)) { e.st = 'tug'; e.tm = 0; }   // it is bedded in the ash (not again for a while once it has doused him)
  hurry(e, F, P2, AWAY + 2); if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 22 : 38; }
}
// he tugs at the ladle: a blow on its bowl springs it and throws the ash it bit into over his head, and his flame goes out
// with a hiss (and the fire in his cracks), which takes a sixteenth of his life, and every blow bites half as deep again
// while he stands dark
function tug(e, F, tm, go, P2) {
  const heave = (tm >> 3) & 1; e.at = frameStart(F, e, AWAY + (heave ? 2 : 1)) + 4;
  const b = anchor(e, F, 'bowl');
  if (tm % 8 === 0) { if (heave) F.sfx('creak'); burst(e.bits, b[0], e.fl - 4, 3, SOOT, { sx: 2, sy: 2 }); }
  e.cue = b; e.cueSafe = true;   // (for the bots: the thing to strike, and he is busy)
  if (struck(e, F, [b[0] - 24, e.fl - 38, 48, 38], 'ladle')) {
    e.cue = null; e.cueSafe = false; go('doused', 'dark'); e.dcd = P2 ? 480 : 600; F.sfx('candle'); F.sfx('slam'); F.shake(6); F.freeze(4);
    { const d = Math.max(1, Math.min(e.hp - 1, Math.round(e.hpMax / 16))); e.hp -= d; F.number(e.x, e.box[1] - 8, d, '#ffc23c'); }   // the ash smothers the fire in him: a sixteenth of his life
    const w = anchor(e, F, P2 ? 'skull' : 'wick'); burst(e.bits, w[0], w[1] - 10, 26, SOOT, { sx: 4, sy: 4 }); burst(e.bits, b[0], e.fl - 10, 12, SOOT, { sx: 3, sy: 5 });
    return;
  }
  if (tm > (P2 ? 40 : 54)) { e.cue = null; e.cueSafe = false; e.st = 'smash'; e.tm = 0; e.at = frameStart(F, e, AWAY + 2) + 1; }
}

// the Snuffer: out over a man's head, after him with it, and down
function snuff(e, F, tm, go, P2) {
  const p = F.p;
  if (e.st === 'stalk') {
    const b = e.x + e.face * REACH, off = (p.x - b) * e.face;
    if (e.at % 6 === 0) { const n = off > 10 ? 1 : off < -10 ? -1 : 0; if (n > 0) e.x += e.face * 7.5; if (e.at % 24 === 0) F.sfx('thud'); drips(e, P2); }
    if (Math.abs(off) < 14 || off < -30 || tm > 64) over(e, F);
    return;
  }
  if (e.markT > 0) e.markT--;
  const h = frameStart(F, e, OVER);
  if (e.at === h && !e.stalked) { e.stalked = true; const off = (p.x - e.x) * e.face - REACH; if (off > 14) { e.st = 'stalk'; e.tm = 0; F.anim(e, 'stalk', true); return; } over(e, F); return; }   // (he need only follow a man who is beyond it)
  if (e.at === frameStart(F, e, CLAP - 1)) F.sfx('swingHeavy');
  const t0 = frameStart(F, e, CLAP), b = anchor(e, F, 'bowl');
  if (e.at === t0) {
    F.shake(P2 ? 9 : 7); F.sfx('slam'); F.sfx('chest'); puff(e, 'puff', b[0], e.fl, 5);
    for (const q of e.pools) if (Math.abs(q.x - b[0]) < 58 && q.t < q.life) { q.t = q.life; puff(e, 'smoke', q.x, e.fl - 6, 7); }   // it puts out what burns there
  }
  if (e.at >= t0 && e.at < t0 + 4 && !e.hitOnce && zap(F, b[0] - 38, e.fl - 58, 76, 58, Math.round(F.st(e).atk * 1.3), e.x)) e.hitOnce = true;
  if (e.at === frameStart(F, e, CLAP + 2) + 4 && --e.claps > 0) { F.face(e); e.hitOnce = false; e.at = frameStart(F, e, OVER - 1); e.stalked = false; F.sfx('creak'); }   // and again
  hurry(e, F, P2, CLAP + 2); if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 22 : 34; }
}
// it hangs over him: he stands, a ring shows under it, and twenty-nine ticks later it comes down
function over(e, F) { e.st = 'snuff'; F.anim(e, 'snuff', true); e.at = frameStart(F, e, OVER) + 1; e.markT = 29; F.sfx('tell'); }

// the Spill: the tallow on him seethes and boils off him onto the floor all round his feet, both ways at once
function spill(e, F, tm, go, P2) {
  const tell = P2 ? 40 : 48, t2 = frameStart(F, e, 2);
  if (tm < tell) { if (e.at >= t2) e.at = 0; if (tm % 3 === 0) burst(e.bits, e.x + F.rnd(-30, 40), e.fl - F.rnd(40, 180), 2, P2 ? FIRE : WAXC, { sx: 1, sy: 2, g: -0.05 }); if (tm % 12 === 0) F.sfx('squelch'); return; }
  if (tm === tell) {
    e.at = t2; F.shake(6); F.sfx('squelch'); F.sfx('candle');
    zap(F, e.x - 124, e.fl - 30, 248, 30, Math.round(F.st(e).atk * 1.2), e.x);
    for (let i = -4; i <= 4; i++) if (i) e.pools.push({ x: e.x + i * 28, t: 0, life: 58 + (i & 1) * 10, k: (i + 8) % 3, cold: true });   // (it goes out by itself, and burns nobody)
    for (const d of [-1, 1]) { puff(e, 'splash', e.x + d * 64, e.fl, 5, { flip: d < 0 }); burst(e.bits, e.x + d * 40, e.fl - 6, 10, P2 ? FIRE : WAXC, { sx: 3 * d, sy: 3 }); }
  }
  if (tm > tell + 26) { go('idle', 'idle'); e.cd = P2 ? 20 : 30; }
}

// is it time to tip it over himself? He is shut, the man is against him, and has cut at him twice (or swings now)
function casts(e, F, ad) {
  if (e.castCd > 0 || e.openT > 0 || ad > 132 || F.p.y < e.fl - 90) return false;
  if (e.press >= 2) return true;
  const a = F.p.atk; if (!a || a === e.sawAtk || !own(a)) return false; e.sawAtk = a; return Math.random() < 0.3;
}
function cast(e, F, tm, go) {
  const t = e.at - frameStart(F, e, SET);
  if (e.at === frameStart(F, e, 2)) { F.sfx('squelch'); e.wicks = 0; }
  if (t === 0) { F.sfx('candle'); e.wicks = 9; e.setT = 0; for (const d of [-1, 1]) puff(e, 'splash', e.x + d * 66, e.fl, 4, { flip: d < 0 }); }
  if (t < 0) return;
  e.at = frameStart(F, e, SET) + 1; const s = ++e.setT;   // (he stands in it by its own clock)
  if (s === FIRST || s === NEXT) { F.sfx('chest'); F.shake(2); e.jar = 8; for (let i = 0; i < 6; i++) burst(e.bits, e.x + F.rnd(-34, 34), e.fl - F.rnd(60, 190), 1, WAXC, { sx: 2, sy: 1 }); }
  if (s === SHELL - CRACK) { F.sfx('groan'); F.sfx('tell'); }
  if (s > SHELL - CRACK) { e.jar = 2 + (s & 3); if (s % 5 === 0) burst(e.bits, e.x + F.rnd(-34, 34), e.fl - F.rnd(30, 200), 2, WAXC, { sx: 1, sy: 1 }); }
  if (s < SHELL) return;
  shatter(e, F, 0); F.shake(6); F.sfx('slam'); zap(F, e.x - 104, e.fl - 60, 208, 60, Math.round(F.st(e).atk * 1.2), e.x);
  e.castCd = 420; go('idle', 'idle'); e.cd = 40;
}
function shatter(e, F, broke) {
  e.shardsAt = e.x; e.jar = 0; e.wicks = 9; burst(e.bits, e.x, e.fl - 110, 26, WAXC, { sx: 7, sy: 6, life: 40 });
  for (let i = 0; i < 14; i++) { const d = i & 1 ? 1 : -1, y = e.fl - 24 - (i / 14) * 190; e.fx.push({ n: 'shard', k: i & 7, x: e.x + d * (26 + F.rnd(0, i % 4 < 2 ? 70 : 26)), y: i % 4 < 2 ? e.fl - F.rnd(10, 54) : y, vx: d * F.rnd(1.6, broke ? 5.6 : 4.6), vy: -F.rnd(1, 5), per: 4, t: 0, wait: 0, life: 70, flip: d < 0 }); }
}

function tickWorld(e, F) {
  const p = F.p, dmg = Math.round(F.st(e).atk * 0.8), burn = Math.round(F.st(e).atk * 0.45), dead = e.dying || e.st === 'dying' || e.st === 'remains'; void p;
  for (const g of e.globs) {
    g.t++; g.vy += G_; g.x += g.vx; g.y += g.vy;
    if (!dead && zap(F, g.x - 8, g.y - 8, 16, 16, g.small ? burn : dmg, g.x - g.vx * 4)) g.done = true;
    if (g.y >= e.fl - 2) { g.done = true; F.sfx('squelch'); e.pools.push({ x: g.x, t: 0, life: g.small ? 90 : 200, k: e.pools.length % 3 }); burst(e.bits, g.x, e.fl - 3, 5, FIRE, { sx: 3, sy: 2 }); }
  }
  e.globs = e.globs.filter((g) => !g.done && g.t < 200);
  for (const q of e.pools) { q.t++; if (!dead && q.t < q.life - 24 && !q.cold && q.t % 20 === 0) zap(F, q.x - 22, e.fl - 14, 44, 14, burn, q.x); }
  e.pools = e.pools.filter((q) => q.t < q.life && !dead);
  for (const m of e.embers) {
    m.t++; if (m.t < 0) continue; if (m.t === 0) F.sfx('candle');
    m.vy = Math.min(8, m.vy + 0.4); m.y += m.vy;
    if (!dead && zap(F, m.x - 8, m.y - 10, 16, 20, dmg, m.x)) m.done = true;
    if (m.y >= e.fl - 4) { m.done = true; e.pools.push({ x: m.x, t: 0, life: 50, k: 1 }); burst(e.bits, m.x, e.fl - 3, 4, FIRE, { sx: 2, sy: 2 }); }
  }
  e.embers = e.embers.filter((m) => !m.done);
  for (const f of e.fires) { f.t++; f.x += f.d * 4; if (zap(F, f.x - 10, e.fl - 26, 20, 26, dmg, f.x - f.d * 20)) f.t = 999; }
  e.fires = e.fires.filter((f) => f.t < 100 && f.x > e.o + 20 && f.x < e.o + 80 * TT - 20);
  for (const s of e.fx) { s.t++; if (s.vx !== undefined) { s.vy += 0.3; s.x += s.vx; s.y += s.vy; if (s.y > e.fl - 6) { s.y = e.fl - 6; s.vy *= -0.3; s.vx *= 0.5; } } }
  e.fx = e.fx.filter((s) => s.t < s.life);
  stepBits(e.bits, e.fl - 1);
}
