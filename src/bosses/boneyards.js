// The Row Warden, boss of the Bone Yards in the City State of Phobos (src/phobos.js): the sexton who has dug every grave in them,
// a starved giant in the Lantern Watch's old coat, with the Watch's lantern on a crook at his back. Art:
// tools/art/bosses/boneyards.mjs (each picture is cut up, `more` names its other pieces; he has two bodies and an atlas for
// each). His yard is painted whole (tools/art/phobos/wardensyard.mjs).
// He is found at his work, up to the belt in a grave, and the board at the head of it says STRAKER.
//
// THE GRAVES are what this fight is about. Where his spade goes into the ground the earth is turned, and stays turned (three
// at the most). The dead come up only there; he goes to ground only there. So a man may read the yard: stand off the turned earth.
//   the Chop    both hands, over his head (the tell, and a mark on the ground), and down. It opens a grave. It sticks, too: he has to
//               lever it out. In his second body he wrenches it out, leaps to where a man has got to, and does it again.
//   the Slap    the flat of the spade, drawn back behind him, level with a man's head (the tell), then all the way round: get
//               down under it. In his second body he takes it back again, low, down on
//               his haunches (another tell), and it comes along the ground: jump that.
//   the Clod    his boot on the tread, and a shovelful over at a man who stands off; a mark shows where it lands. Two, later.
//   the Call    the crook comes over and the lantern hangs out before him; it goes green, every grave there is boils (the tell), and
//               the hands of the row come up in them. Do not be stood there. One of the dead gets all the way out, at first.
//   the Under   (his second body) he drives the spade in and goes down after it. The turf runs up in a mound over him and stops
//               beneath a man (the tell: the ground boils): he comes up there, spade first. Then he hangs in the hole, spent.
// THE GRAVE (his own guard): pressed, or when he has a mind to, he steps down into the nearest and digs in, up to the belt, the
// banks of it before him: a blow on him there strikes only earth and iron, and he shovels at a man out of it. The edge glints.
// A heavy blow on the edge, or seven light ones, brings it in on top of him, and he hangs there by his arms, his head at a man's height,
// open for a good while. Left alone he digs himself out and goes on.
// At half his life he breaks the lantern on the ground. What was in it goes into him, the hood goes back, and there is no face there.
// At his end the row takes him. His spade stands where he left it, and does for a headstone; and he rings, once, for whoever may be listening.
import { lean, struck, own } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, WIDE = 80, MAN = 'boss_boneyards', BONE = 'boss_boneyards_bone', SOIL = ['#38262c', '#523a3c', '#1c1218'], LINEN = ['#8a8078', '#5c544e', '#b8ae9e'], SPARK = ['#ffc23c', '#f47a18', '#fff3a8'], COLD = ['#2a8c84', '#5ed2b0', '#d8fff0'];
// (the clips count from named pictures: `key` in the atlas, set in tools/art/bosses/_warden_clips.mjs)
const at = (F, e, name) => { const an = F.an(e), k = an && an.key ? an.key[name] : undefined; return k === undefined ? 1e9 : frameStart(F, e, k); };
const is = (F, e, name) => e.at === at(F, e, name);
const STEP = 10.5, SPOT = 132, HALF = 48, APART = 100, MOST = 3, LIGHT = 7, DUG = 3, CAUGHT = [118, 96], LESS = 34, SPENT = 74, LEAP = 110;   // how far he goes with each picture of his walk; how far out the spade goes in; half a grave; how near two may lie; how many; light blows to bring the edge in; how many shovelfuls he throws before he climbs out; how long he hangs there, and how much less if it was chipped in and not struck in; how long he is spent; the most he leaps

export default lean({
  area: 'boneyards', id: 'boneyards', name: 'The Row Warden', remains: true,
  hp: 660, atk: 10, def: 1, xp: 420, gold: [60, 110], w: 30, h: 214, touch: 0,
  weak: ['holy'], resist: ['dark'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W;
    A.plat(4, 11, F0 - 6); A.plat(W - 12, W - 5, F0 - 6); A.plat(26, 32, F0 - 4); A.plat(W - 33, W - 27, F0 - 4);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.pitCd = 0; e.jar = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - WIDE) >> 1) * TT; e.plots = []; e.clods = []; e.bits = []; e.fx = []; e.ruts = []; e.adds = []; e.souls = [];
    e.standAt = e.crookAt = e.lampAt = e.plateAt = null; e.board = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.atlas = BONE; F.need(MAN); e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.plots = [{ x: e.x, st: 'soft', t: 0 }]; e.standAt = e.x + e.face * -52; e.board = { x: e.x + 74, st: 1 }; e.lampAt = [e.x - 150, 'lantout', false]; e.crookAt = [e.x + 210, 3, false]; }
    else { F.anim(e, 'dig'); e.plots = [{ x: e.x, st: 'pit', t: 0 }]; e.board = { x: e.x + 74, st: 1 }; }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(smash|intro|wait|under)$/.test(e.st)) return false;
    if (e.st === 'grave') {   // dug in: a blow on him does nothing (the edge is asked for in think)
      if (a.quiet) return false; e.jar = 5; e.flash = 0; F.sfx('clank'); burst(e.bits, (F.p.x + e.x) / 2, e.fl - 34, 6, SOIL, { sx: 4, sy: 4 }); burst(e.bits, (F.p.x + e.x) / 2, e.fl - 40, 3, SPARK, { sx: 5, sy: 4 }); return false;
    }
    if (own(a) && !(e.openT > 0)) e.press++;   // he is being pressed while he is shut: he will not stand it long
  },

  think(e, F) {
    if (!F.an(e)) return; if (e.anim === 'dig' && F.done(e)) e.at = 1;   // (the shovelling goes round and round)
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim = s) => { e.st = s; e.tm = 0; e.hitOnce = false; F.anim(e, anim, true); };
    e.viewTop = F.G.cam.y; tickWorld(e, F); if (e.pitCd > 0) e.pitCd--; if (e.jar > 0) e.jar--; if (e.press > 0 && F.G.tick % 90 === 0) e.press--;
    if (!P2 && e.hp < e.hpMax * 0.8) F.need(BONE);
    if (e.st === 'caught' || e.st === 'spent') { e.hugTell = 0; e.hugT = Math.min(e.hugT || 0, 120); }   // (a man may stand against him while he cannot help it: he is not thrown off till he is out)
    const dx = p.x - e.x, ad = Math.abs(dx), up = p.y < e.fl - 40, atk = F.st(e).atk;
    switch (e.st) {
      case 'wait': e.st = 'intro'; e.tm = 0; e.harmless = true; break;
      case 'intro': intro(e, F, tm, go); break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5 && F.need(BONE)) { F.face(e); go('smash'); e.harmless = true; e.openT = 0; e.camX = e.x; F.sfx('groan'); break; }
        if (digIn(e, F, ad, false)) { sink(e, F, go); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        if (e.n % 5 === 0 && digIn(e, F, ad, true)) { sink(e, F, go); break; }
        const r = Math.random(), beds = e.plots.filter((q) => q.st === 'soft'), hot = beds.some((q) => Math.abs(q.x - p.x) < 70);
        let k = up ? (r < 0.6 ? 'fling' : P2 && r < 0.8 ? 'under' : 'walk')
          : hot && r < 0.4 ? 'call'
          : ad < 74 ? (r < 0.66 ? 'slap' : P2 ? 'under' : 'chop')
          : ad < 190 ? (r < 0.46 ? 'chop' : r < 0.82 ? 'slap' : 'fling')
            : P2 && r < 0.36 ? 'under' : r < 0.62 ? 'fling' : r < 0.8 && beds.length > 1 ? 'call' : 'walk';
        if (k === e.last && Math.random() < 0.75) k = k === 'chop' ? 'slap' : k === 'slap' ? 'chop' : k === 'fling' ? (P2 ? 'under' : 'walk') : k === 'call' ? 'chop' : k === 'under' ? 'fling' : 'fling';
        if (k === 'call' && !beds.length) k = 'chop';
        if ((k === 'chop' || k === 'slap') && ad > 200) k = 'walk';
        e.last = k; go(k);
        if (k === 'walk') { e.cd = 46 + F.irnd(0, 26); e.gait = 0; } else F.sfx(k === 'call' ? 'groan' : 'creak');
        break;
      }
      case 'chop': chop(e, F, go, P2, atk); break;
      case 'slap': slap(e, F, go, P2, atk); break;
      case 'fling': fling(e, F, go, P2); break;
      case 'call': call(e, F, go, P2); break;
      case 'sink': {
        const q = e.plot, n = at(F, e, 'in'); if (e.at < at(F, e, 'toss') + 3) { /* he cuts the first of it where he stands */ } else if (e.at < n) e.x += (q.x - e.x) * 0.2; else e.x = q.x;
        if (is(F, e, 'cut')) F.sfx('thud'); if (is(F, e, 'toss')) { F.sfx('swing'); const b = anchor(e, F, 'blade'); e.clods.push({ x: b[0], y: b[1], vx: e.face * 2.6, vy: -4.4, g: 0.24, t: 0, T: 99, idle: true }); }
        if (e.at === n - 5) { q.st = 'pit'; q.t = 0; F.shake(4); F.sfx('thud'); burst(e.bits, q.x, e.fl - 3, 16, SOIL, { sx: 6, sy: 5 }); puff(e, 'dust', q.x, e.fl, 5); }
        if (F.done(e)) { e.st = 'grave'; e.tm = 0; F.anim(e, 'dig', true); e.blows = 0; e.dug = 0; F.face(e); }
        break;
      }
      case 'grave': grave(e, F, go, P2); break;
      case 'caught': case 'spent': {   // the edge has come in on him (or he has come up out of the ground with nothing left): he hangs there by his arms
        const L = e.st === 'spent' ? SPENT : e.hangT || CAUGHT[0], h = at(F, e, 'hang'); if (tm < L && F.done(e)) e.at = h - 1; if (is(F, e, 'pull') && tm < L) { e.jar = 6; F.sfx('creak'); burst(e.bits, e.x + F.rnd(-40, 40), e.fl - 12, 4, SOIL, { sx: 2, sy: 3 }); }
        if (tm >= L) { climb(e, F, go); }
        break;
      }
      case 'climb':
        if (is(F, e, 'lip')) { F.sfx('step'); if (e.plot) { e.plot.st = 'pit'; } burst(e.bits, e.x + e.face * 40, e.fl - 3, 8, SOIL, { sx: 4, sy: 3 }); }
        if (is(F, e, 'out')) { if (e.plot) { e.plot.st = 'soft'; e.plot.t = 0; } e.plot = null; F.sfx('thud'); puff(e, 'dust', e.x, e.fl, 5); }
        if (F.done(e)) { go('idle'); e.cd = P2 ? 8 : 16; F.face(e); }
        break;
      case 'under': under(e, F, tm, go, atk); break;
      case 'smash': smash(e, F, go); break;
    }
    e.y = e.fl; e.x = F.clamp(e.x, e.o + 64, e.o + WIDE * TT - 64);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, fy = fl - cy, i = F.frame(e), an = F.an(e), f = e.face < 0, jx = sx + (e.jar > 0 ? ((e.jar >> 1) & 1 ? 1 : -1) : 0);
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = MAN; F.drawFrame(ctx, e, n, Math.round(x - cx), Math.round(y - cy), flip, null); e.atlas = a; };
    for (const q of e.plots) if (q.st === 'pit' || q.st === 'cave') kit('pit', q.x, fl); else if (q.st === 'boil') kit('boil' + ((q.t >> 2) & 3), q.x, fl); else sod(ctx, q, cx, fy, () => kit('plot', q.x, fl));
    if (e.board) kit(e.board.st ? 'board' : 'boardlie', e.board.x, fl);
    if (e.plateAt) kit('plate' + (e.plateAt.t > 98 ? 4 : (e.plateAt.t >> 2) & 3), e.plateAt.x, e.plateAt.y, e.plateAt.f);
    if (e.crookAt) kit('crook' + e.crookAt[1], e.crookAt[0], fl - (e.crookAt[3] || 0), e.crookAt[2]); if (e.lampAt) kit(e.lampAt[1], e.lampAt[0], fl, e.lampAt[2]);
    if (e.standAt !== null) kit('stand', e.standAt, fl, f);
    // where a blow comes down
    for (const q of e.ruts) kit('rut' + (q.k & 1), q.x, fl + (q.t > 60 ? (q.t - 60) >> 1 : 0), q.f);
    if (e.st === 'chop' && e.warn) mark(ctx, (e.leapX ?? e.x) + e.face * (SPOT - 7) - cx, fy, 88, e.warn > 12, tk);
    if (e.st === 'under' && e.gone && e.runT >= RUN) mark(ctx, e.x - cx, fy, 64, e.runT > RUN + 12, tk);
    for (const c of e.clods) if (!c.idle) mark(ctx, c.tx - cx, c.ty - cy, 44, c.t > c.T - 14, tk);
    // him: below the ground he is seen only as far as the mouth of the grave he is in
    if (an && !e.gone && e.st !== 'remains') {
      const deep = e.deep || /^(sink|grave|caught|spent|climb|under|dying|intro)$/.test(e.st), px = Math.round((e.plot ? e.plot.x : e.x) - cx); ctx.save();
      if (deep) { ctx.beginPath(); ctx.rect(-900, -900, 3600, 900 + Math.round(fy) + 1); ctx.rect(px - HALF + 4, Math.round(fy), 2 * HALF - 8, 60); ctx.clip(); }
      for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, jx, sy, f);
      ctx.restore();
    }
    for (const q of e.plots) { if (q.st === 'pit') kit('lip', q.x, fl); else if (q.st === 'cave') kit('cave' + Math.min(2, q.t >> 2), q.x, fl); if (q.arms) { const t = q.arms; kit(t < 12 ? 'row' + (t / 4 | 0) : t > q.up - 9 ? 'row' + Math.max(0, (q.up - t) / 4 | 0) : 'claw' + ((t >> 3) & 3), q.x, fl); } }
    if (e.taken > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-900, -900, 3600, 900 + Math.round(fy) + 34); ctx.clip(); kit('take' + ((e.taken >> 3) % 3), e.x, fl + Math.round(e.takeY || 0)); ctx.restore(); }
    if (e.rung > 0) { const k = RING.find((q) => e.rung <= q[1]); if (k) { ctx.save(); ctx.beginPath(); ctx.rect(-900, -900, 3600, 900 + Math.round(fy) + 5); ctx.clip(); kit('ring' + k[0], e.x + e.face * 26, fl + (k[2] || 0), e.face < 0); ctx.restore(); } }
    if (e.st === 'under' && e.gone && e.runT > 2 && e.runT < RUN) kit('hump' + ((e.runT >> 2) & 3), e.runX, fl + Math.max(0, 14 - e.runT * 2), e.runD < 0);
    for (const c of e.clods) kit('clod' + ((c.t >> 2) & 3), c.x, c.y, c.vx < 0);
    for (const s of e.souls) kit('soul' + ((s.t >> 2) & 3), s.x, s.y);
    for (const s of e.fx) kit(s.n + Math.min(s.last, s.t / s.per | 0), s.x, s.y, s.flip);
    if (e.st === 'grave' && e.cue) glint(ctx, e.cue[0] - cx, fy - 22, tk);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) { e.tg = null;   // (a tell he never got to)
    const low = /^(grave|caught|spent)$/.test(e.st); e.st = 'dying'; e.tm = 0; e.harmless = true; e.y = e.fl; e.cue = null; e.clods = []; e.warn = 0; e.gone = false; e.sworn = low;
    for (const a of e.adds) if (a && !a.dead) a.hp = Math.min(a.hp, 1);
    if (e.ph === 1) { e.ph = 2; e.lampAt = [e.x - e.face * 120, 'lantout', e.face > 0]; e.crookAt = [e.x - e.face * 170, 3, e.face > 0]; }   // (cut down in one stride past his change)
    e.atlas = BONE; F.need(BONE); F.anim(e, 'death', true); F.shake(9); F.sfx('groan'); e.standAt = e.x + e.face * (low ? 74 : 56);
    if (low) { e.at = at(F, e, 'held'); if (e.plot) e.plot.st = 'pit'; } else { e.plot = bed(e, e.x, true); e.x = e.plot.x; }
    return true;
  },
  // his spade stays where it stood; the light gutters; the ground under him opens, and the row has him by the coat. The last of him is a
  // hand. Then the earth is over him, and one of them pats it down
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e, F);
    if (!F.an(e) && tm < 240) { e.at = 0; return; }   // (his death is on a sheet that may still be on its way)
    if (is(F, e, 'sway')) F.sfx('creak');
    if (e.at === at(F, e, 'drop') - 7) { e.plot.st = 'pit'; F.shake(6); F.sfx('slam'); burst(e.bits, e.x, e.fl - 3, 22, SOIL, { sx: 7, sy: 5 }); puff(e, 'dust', e.x, e.fl, 6); e.fx.push({ n: 'spout', x: e.x, y: e.fl, per: 4, t: 0, life: 20, last: 4 }); }
    if (e.at >= at(F, e, 'drop') && !e.gone) { e.taken = (e.taken || 0) + 1; e.takeY = Math.max(0, 40 - e.taken * 4) + Math.max(0, e.at - at(F, e, 'arm')) * 0.7; if (e.taken % 26 === 1) F.sfx('gore'); }
    if (is(F, e, 'pull')) { F.sfx('groan'); e.jar = 8; } if (is(F, e, 'fist')) F.sfx('creak');
    if ((is(F, e, 'gone') || F.done(e)) && !e.gone) { e.gone = true; e.plot.st = 'cave'; e.plot.t = 0; F.shake(5); F.sfx('thud'); burst(e.bits, e.x, e.fl - 4, 16, SOIL, { sx: 5, sy: 4 }); puff(e, 'dust', e.x, e.fl, 6); e.goneT = tm; }
    if (e.gone) {   // the hands go down after him and the earth falls in on them all; it is quiet; and then the bell
      const t = tm - e.goneT; if (t < 26) { e.taken = (e.taken || 0) + 1; e.takeY = (e.takeY || 0) + 1 + t * 0.26; if (t % 5 === 0) burst(e.bits, e.x + F.rnd(-34, 34), e.fl - 6, 3, SOIL, { sx: 2, sy: 2 }); } else e.taken = 0; if (t === 26) { e.plot.st = 'soft'; e.plot.t = 0; F.sfx('thud'); puff(e, 'dust', e.x, e.fl, 5); }
      e.rung = t > 62 ? t - 62 : 0; if (e.rung === 1) burst(e.bits, e.x + e.face * 26, e.fl - 4, 8, SOIL, { sx: 3, sy: 4 }); if (RING.some((q) => q[3] && e.rung === q[1] - 5)) { F.sfx('clang'); burst(e.bits, e.x + e.face * 26, e.fl - 62, 3, SPARK, { sx: 3, sy: 2 }); }
      if (e.rung > RING[RING.length - 1][1]) { e.rung = 0; e.st = 'remains'; e.remains = true; F.sfx('step'); burst(e.bits, e.x + e.face * 26, e.fl - 3, 6, SOIL, { sx: 2, sy: 3 }); }
    }
  },
}, { hide: 0.06, open: 50, hug: 0.1, hugN: 150, glint: (e) => (e.headAt ? [e.headAt[0], Math.max(e.headAt[1], (e.viewTop || 0) + 26)] : null),   // (on a low screen his head is over the top of it: it hangs where it can be seen)
  reel: (e) => (e.st === 'chop' && e.stuckT > 0) || (e.st === 'caught' && e.tm > 8 && e.tm < (e.hangT || CAUGHT[0]) - 40) || (e.st === 'spent' && e.tm < SPENT - 40), bite: (e) => (e.st === 'caught' ? 1.2 : 0.95), atk: (e) => (/^(chop|slap|fling|call|sink|grave|under|smash)$/.test(e.st) && !(e.st === 'chop' && e.stuckT > 0)) || (e.st === 'climb' && e.tm < 6) });

const RING = [[0, 6, 10], [0, 11], [1, 18], [4, 32], [2, 42, 0, 1], [3, 52, 0, 1], [2, 62, 0, 1], [3, 72, 0, 1], [4, 90], [5, 97], [0, 104], [0, 110, 12]], RUN = 46;   // (which picture of his arm, until when, how far down, and whether the bell strikes; how long he is under way)

// ---------------------------------------------------------------- what is seen
function glint(ctx, x, y, tk) {   // strike here
  x = Math.round(x); y = Math.round(y); const k = [3, 4, 5, 4][(tk >> 2) & 3]; ctx.fillStyle = SPARK[(tk >> 3) % 3]; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2); ctx.fillStyle = SPARK[2]; ctx.fillRect(x - 1, y - 1, 2, 2);
}
// where it will come down: a dark-edged bar on the ground as wide as the blow; hot: it is coming
function mark(ctx, x, y, w, hot, tk) {
  x = Math.round(x); y = Math.round(y); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#1a0810'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5);
  ctx.fillStyle = on ? '#ff7a6a' : hot ? '#d42a2a' : '#a81c2a'; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#1a0810'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? '#ff7a6a' : '#d42a2a'; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
// turned earth: as it is made it comes up, and as it is forgotten it goes down
function sod(ctx, q, cx, fy, paint) { const k = q.st === 'old' ? 1 - q.t / 40 : Math.min(1, (q.t + 4) / 12); if (k >= 1) { paint(); return; } const h = Math.round(44 * Math.max(0, k)); ctx.save(); ctx.beginPath(); ctx.rect(Math.round(q.x - cx) - 60, Math.round(fy) - 10, 120, h); ctx.clip(); paint(); ctx.restore(); }
const puff = (e, n, x, y, per = 4) => e.fx.push({ n, x, y, per, t: 0, flip: false, life: per * 4, last: 3 });
const spout = (e, x, y = e.fl) => e.fx.push({ n: 'spout', x, y, per: 4, t: 0, life: 20, last: 4 });
// the box he is struck in: his whole height while he stands; what is out of the ground when he is in it
function setBox(e, F) {
  if (e.st === 'remains' || (e.st === 'dying' && e.gone)) { e.box = [e.x - 40, e.fl - 12, 80, 12]; return; }
  if (e.gone) { e.box = [e.x - 4, e.fl + 60, 8, 8]; e.headAt = null; return; }
  if (!F.an(e)) { e.box = [e.x - 30, e.y - 210, 60, 210]; return; }
  const c = anchor(e, F, 'crown'), h = anchor(e, F, 'hip'), b = anchor(e, F, 'chest'), low = h[1] > e.fl - 60, y = Math.min(c[1], e.fl - 50) - 2; e.headAt = [c[0] + e.face * 6, y - 14];
  if (low) { const x0 = Math.min(c[0], b[0], e.x - 26) - 14, x1 = Math.max(c[0], b[0], e.x + 26) + 14; e.box = [x0, y, x1 - x0, e.fl - y]; return; }
  const X = [anchor(e, F, 'footN')[0], anchor(e, F, 'footF')[0], b[0] - 20, b[0] + 20, h[0] - 18, c[0]], x0 = Math.min(...X) - 4, x1 = Math.max(...X) + 4; e.box = [x0, y, x1 - x0, e.fl - y];
}

// ---------------------------------------------------------------- the graves
// turned earth at x: the bed that is there already, or a new one (the oldest is forgotten past three). must: whatever happens there is one
function bed(e, x, must = false) {
  const lo = e.o + 5 * TT, hi = e.o + (WIDE - 5) * TT, live = e.plots.filter((q) => q.st !== 'old'), near = live.filter((q) => Math.abs(q.x - x) < APART).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  if (near) { if (!must || Math.abs(near.x - x) < 40) return near; near.st = 'old'; near.t = 0; near.arms = 0; }
  if (!must && (x < lo || x > hi)) return null; const q = { x: Math.round(Math.max(lo - 20, Math.min(hi + 20, x))), st: 'soft', t: 0 }; e.plots.push(q);
  const soft = e.plots.filter((s) => s.st === 'soft' && s !== q); if (soft.length >= MOST) { soft[0].st = 'old'; soft[0].t = 0; soft[0].arms = 0; } return q;
}
// is it time to go to ground? He is shut, the man is against him and has cut at him twice; or he has a mind to
function digIn(e, F, ad, will) { return !(e.pitCd > 0 || (!will && e.openT > 0) || F.p.y < e.fl - 90 || ad > (will ? 400 : 130)) && (will || e.press >= 2); }
function sink(e, F, go) {
  const near = e.plots.filter((q) => q.st === 'soft' && !q.arms && Math.abs(q.x - e.x) < 120).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; e.plot = near || bed(e, e.x, true); e.plot.arms = 0; e.press = 0; go('sink'); F.face(e); F.sfx('creak');
}
function grave(e, F, go, P2) {
  const p = F.p, q = e.plot, s = p.x < q.x ? -1 : 1, edge = q.x + s * (HALF + 2); e.x = q.x; e.cue = [edge + s * 8, e.fl - 20]; e.cueSafe = true;
  if (e.at === 1) { F.face(e); F.sfx('thud'); }
  if (is(F, e, 'throw')) { e.dug++; heave(e, F, p.x, P2 ? 40 : 46); }
  if (struck(e, F, [edge - 26, e.fl - 74, 52, 76], 'edge')) {
    const heavy = p.atk.cls === 'heavy'; e.blows += heavy ? LIGHT : 1; e.jar = 6; F.sfx('knock'); burst(e.bits, edge, e.fl - 10, 9, SOIL, { sx: 5, sy: 4 }); F.shake(2);
    if (e.blows >= LIGHT) { e.cue = null; e.cueSafe = false; e.pitCd = P2 ? 520 : 620; e.hangT = CAUGHT[e.ph - 1] - (heavy ? 0 : LESS); q.st = 'cave'; q.t = 0; go('caught'); e.clods = e.clods.filter((c) => c.t > c.T - 14); for (const o of e.plots) if (o !== q) { if (o.st === 'boil') { o.st = 'soft'; o.t = 20; o.risen = false; } if (o.arms) o.arms = Math.max(o.arms, o.up - 9); } F.shake(8); F.freeze(4); F.sfx('slam'); F.sfx('thud'); spout(e, q.x); burst(e.bits, q.x, e.fl - 10, 22, SOIL, { sx: 7, sy: 6 }); puff(e, 'dust', q.x, e.fl, 6); return; }
  }
  if (e.dug >= DUG && e.at === at(F, e, 'throw') + 8) { e.pitCd = P2 ? 400 : 480; climb(e, F, go); }
}
function climb(e, F, go) { e.cue = null; e.cueSafe = false; go('climb'); F.face(e); F.sfx('creak'); }

// ---------------------------------------------------------------- moves
// at his work, his back to whoever has come. He throws two more out of it, hears him, looks round; and climbs up
function intro(e, F, tm, go) {
  if (e.anim === 'dig') {
    if (tm === 1) { F.face(e); e.face = -e.face; e.board = { x: e.x - e.face * 74, st: 1 }; }
    if (e.at === 1) F.sfx('thud'); if (is(F, e, 'throw')) { F.sfx('swing'); const b = anchor(e, F, 'blade'); e.clods.push({ x: b[0], y: b[1], vx: e.face * 3.4, vy: -3.6, g: 0.22, t: 0, T: 99, idle: true }); }
    if (tm > 60 && e.at < 9) { e.at = Math.min(e.at, 8); e.hold = (e.hold || 0) + 1; if (e.hold === 26) { F.face(e); F.sfx('creak'); } if (e.hold > 26) e.at = 3; if (e.hold === 60) { go('climb'); e.st = 'intro'; e.plot = e.plots[0]; F.sfx('groan'); } else if (e.hold < 60) e.at--; }
    return;
  }
  if (is(F, e, 'lip')) { F.sfx('step'); burst(e.bits, e.x + e.face * 40, e.fl - 3, 8, SOIL, { sx: 4, sy: 3 }); }
  if (is(F, e, 'out')) { e.plots[0].st = 'soft'; e.plots[0].t = 0; e.plot = null; F.shake(4); F.sfx('thud'); puff(e, 'dust', e.x, e.fl, 5); }
  if (F.done(e)) { e.harmless = false; go('idle'); e.cd = 20; }
}
// he goes on exactly as far as each picture of the walk puts the standing foot back, and as it does: it never slips
function walk(e, F, P2) {
  F.anim(e, 'walk'); const T = P2 ? 5 : 6;
  if (e.tm % T === 0) { e.gait = ((e.gait || 0) + 1) % 12; if (e.gait % 6 === 0) { F.sfx('step'); F.face(e); } e.x += e.face * STEP; if (P2 && e.gait % 3 === 0) burst(e.bits, e.x - e.face * 82, e.fl - 2, 2, SPARK, { sx: 2, sy: 2 }); }
  e.at = (e.gait || 0) * T;
  if (Math.abs(F.p.x - e.x) < 150) e.cd = Math.min(e.cd, 2);
}
function chop(e, F, go, P2, atk) {
  const land = (n) => { const h = at(F, e, n); if (e.at === h) { const x = e.x + e.face * SPOT; e.hitOnce = false; e.warn = 0; F.shake(7); F.sfx('slam'); F.sfx('thud'); spout(e, x); puff(e, 'dust', x, e.fl, 5); burst(e.bits, x, e.fl - 3, 14, SOIL, { sx: 6, sy: 6 }); bed(e, x); } if (e.at >= h && e.at < h + 6 && !e.hitOnce && zap(F, e.x + e.face * (SPOT - 7) - 44, e.fl - 84, 88, 84, Math.round(atk * 1.35), e.x)) e.hitOnce = true; };
  if (is(F, e, 'up')) { e.warn = 1; e.leapX = e.x; F.sfx('creak'); F.face(e); } if (e.warn) e.warn++;
  for (const n of ['hit', 'hit2']) if (e.at === at(F, e, n) - 2) F.sfx('swingHeavy');
  // the leap: he comes down where the spade will reach the man (or where he stood, if he has come in close); the mark is there before him
  const s0 = at(F, e, 'step'), s1 = at(F, e, 'up2');
  if (is(F, e, 'free1')) { F.sfx('clank'); burst(e.bits, e.x + e.face * SPOT, e.fl - 4, 8, SOIL, { sx: 4, sy: 5 }); F.face(e); }
  if (e.at === s0) { e.x0 = e.x; e.leapX = F.clamp(e.x + e.face * F.clamp(Math.abs(F.p.x - e.x) - SPOT + 7, 0, LEAP), e.o + 64, e.o + WIDE * TT - 64); e.warn = 1; F.sfx('swing'); puff(e, 'dust', e.x, e.fl, 4); }
  if (e.at > s0 && e.at <= s1) e.x = e.x0 + (e.leapX - e.x0) * (e.at - s0) / (s1 - s0); if (e.at === s1) { F.sfx('thud'); F.shake(3); puff(e, 'dust', e.x, e.fl, 5); }
  land('hit'); land('hit2'); if (is(F, e, 'free')) { F.sfx('clank'); burst(e.bits, e.x + e.face * SPOT, e.fl - 3, 8, SOIL, { sx: 4, sy: 5 }); }
  e.stuckT = (e.at > at(F, e, 'stuck') && e.at < at(F, e, P2 ? 'free1' : 'free')) || (P2 && e.at > at(F, e, 'stuck2') && e.at < at(F, e, 'free')) ? 2 : 0;   // (it is in the ground to the shoulder, and he with it: come in on him)
  if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 30; }
}
function slap(e, F, go, P2, atk) {
  if (is(F, e, 'back')) { F.sfx('tell'); F.face(e); } if (is(F, e, 'low')) { F.sfx('tell'); e.hitOnce = false; } if (e.at === at(F, e, 'hit') - 2 || e.at === at(F, e, 'hit2') - 2) { F.sfx('swingHeavy'); e.hitOnce = false; }
  const h = at(F, e, 'hit'), l = at(F, e, 'hit2'), f = e.face, box = (a, b, top, bot) => zap(F, e.x + (f > 0 ? a : -b), e.fl - top, b - a, top - bot, Math.round(atk * 1.2), e.x);
  if (e.at >= h && e.at < h + 4 && !e.hitOnce && box(0, 197, 78, 37)) e.hitOnce = true;   // (over a man who has got down)
  if (e.at >= l && e.at < l + 4 && !e.hitOnce && box(-30, 196, 28, 0)) e.hitOnce = true;   // (under a man who has jumped)
  if (e.at === l) for (let q = 0; q < 4; q++) burst(e.bits, e.x + f * (30 + q * 44), e.fl - 2, 3, SOIL, { sx: 4, sy: 3 });
  if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 30; }
}
// a shovelful, up and over: it comes down where a man stood as it left the blade
function heave(e, F, tx, T = 46) {
  const p = F.p, b = anchor(e, F, 'blade'), ty = p.onGround && p.y < e.fl - 20 ? p.y : e.fl, g = 0.24; tx = F.clamp(tx, e.o + 30, e.o + WIDE * TT - 30); F.sfx('swingHeavy'); burst(e.bits, b[0], b[1], 7, SOIL, { sx: 4, sy: 3 });
  e.clods.push({ x: b[0], y: b[1], tx, ty, vx: (tx - b[0]) / T, vy: (ty - 10 - b[1] - 0.5 * g * T * T) / T, g, t: 0, T });
}
function fling(e, F, go, P2) {
  const p = F.p; if (is(F, e, 'tread')) F.sfx('creak'); if (is(F, e, 'in')) { F.sfx('thud'); burst(e.bits, e.x + e.face * 76, e.fl - 3, 6, SOIL, { sx: 3, sy: 3 }); } if (is(F, e, 'lift') || is(F, e, 'again')) { F.face(e); F.sfx('tell'); }
  if (is(F, e, 'throw')) heave(e, F, p.x, P2 ? 42 : 48); if (is(F, e, 'throw2')) heave(e, F, p.x + F.clamp((p.vx || 0) * 24, -80, 80), 42);
  if (F.done(e)) { go('idle'); e.cd = P2 ? 18 : 30; }
}
function call(e, F, go, P2) {
  if (is(F, e, 'green')) { F.sfx('toll'); F.sfx('groan'); let far = null; for (const q of e.plots) if (q.st === 'soft' && !q.arms) { q.st = 'boil'; q.t = 0; q.wait = P2 ? 40 : 50; if (!far || Math.abs(q.x - F.p.x) > Math.abs(far.x - F.p.x)) far = q; } if (far && !P2) far.risen = true; }
  if (F.done(e)) { go('idle'); e.cd = P2 ? 22 : 34; }
}
// down after his spade, and up somewhere else
function under(e, F, tm, go, atk) {
  const p = F.p;
  if (e.anim === 'under') {
    if (is(F, e, 'in')) { F.sfx('slam'); F.shake(5); e.plot = bed(e, e.x, true); e.x = e.plot.x; spout(e, e.x); }
    if (e.at === at(F, e, 'in') + 5 && e.plot) e.plot.st = 'pit';
    if (is(F, e, 'gone')) burst(e.bits, e.x, e.fl - 4, 14, SOIL, { sx: 5, sy: 5 });
    if (F.done(e)) { e.gone = true; if (e.plot) { e.plot.st = 'soft'; e.plot.t = 0; } e.plot = null; e.runX = e.x; e.runT = 0; F.anim(e, 'burst', true); e.at = 0; F.sfx('grind'); }
    return;
  }
  if (e.gone) {   // the light goes along under the yard; it stops under him; it comes up
    e.at = 0; const t = ++e.runT, L = RUN; if (t === 1) { e.runD = Math.sign(p.x - e.runX) || 1; e.rutX = e.runX; } if (t < L) { const d = F.clamp(p.x, e.o + 70, e.o + WIDE * TT - 70) - e.runX; if (Math.abs(d) > 9) e.runD = Math.sign(d); e.runX += Math.sign(d) * Math.min(Math.abs(d), 9); while (Math.abs(e.runX - e.rutX) >= 26) { e.rutX += Math.sign(e.runX - e.rutX) * 26; e.ruts.push({ x: Math.round(e.rutX), t: 0, k: e.ruts.length, f: e.runD < 0 }); } if (t % 5 === 0) burst(e.bits, e.runX - e.runD * 20, e.fl - 8, 2, SOIL, { sx: 3, sy: 3 }); if (t % 12 === 0) F.sfx('grind'); }
    if (t === L) { e.plot = bed(e, e.runX, true); e.plot.st = 'boil'; e.plot.t = 0; e.plot.wait = 999; e.x = e.plot.x; F.sfx('tell'); }
    if (t === L + 34) { e.gone = false; e.hitOnce = false; e.plot.st = 'pit'; F.face(e); F.shake(9); F.sfx('slam'); F.sfx('groan'); spout(e, e.x); burst(e.bits, e.x, e.fl - 6, 24, SOIL, { sx: 7, sy: 9 }); burst(e.bits, e.x, e.fl - 6, 12, COLD, { sx: 5, sy: 9 }); puff(e, 'dust', e.x, e.fl, 6); } return;
  }
  const tall = e.at < at(F, e, 'out') ? 170 : 232; if (e.at < at(F, e, 'out') + 5 && !e.hitOnce && (zap(F, e.x - 32, e.fl - 62, 64, 62, Math.round(atk * 1.3), e.x) || zap(F, anchor(e, F, 'blade')[0] - 17, e.fl - tall, 34, tall, Math.round(atk * 1.3), e.x))) e.hitOnce = true;   // (the earth that goes up with him; and the spade, over it)
  if (is(F, e, 'hang')) { e.st = 'spent'; e.tm = 0; e.plot.st = 'cave'; e.plot.t = 0; F.shake(4); F.sfx('thud'); }
}
// the lantern
function smash(e, F, go) {
  if (e.at === at(F, e, 'cast') - 2) F.sfx('swingHeavy');
  if (is(F, e, 'cast')) {   // both hands, and down: it breaks on the ground before him
    const x = F.clamp(e.x + e.face * 168, e.o + 40, e.o + WIDE * TT - 40); e.lampAt = [x, 'lantlit', e.face < 0]; F.shake(9); F.freeze(4); F.sfx('slam'); F.sfx('clang'); F.sfx('orbBurst'); e.fx.push({ n: 'flare', x, y: e.fl, per: 6, t: 0, life: 36, last: 5 }); burst(e.bits, x, e.fl - 10, 20, COLD, { sx: 8, sy: 7 }); burst(e.bits, x, e.fl - 10, 14, SPARK, { sx: 7, sy: 6 });
  }
  if (is(F, e, 'dark')) { e.crookAt = [e.x + e.face * 116, 0, e.face < 0, 84]; e.crookV = 0; }
  if (is(F, e, 'pull') || is(F, e, 'tear')) { const c = anchor(e, F, 'eye'); F.sfx('gore'); F.shake(3); burst(e.bits, c[0] + e.face * 12, c[1] + 8, 9, LINEN, { sx: 6, sy: 4 }); burst(e.bits, c[0], c[1], 6, COLD, { sx: 4, sy: 4 }); }
  if (is(F, e, 'lit')) { F.sfx('orbRise'); for (let i = 0; i < 9; i++) e.souls.push({ x: e.lampAt ? e.lampAt[0] : e.x + e.face * 150, y: e.fl - 14, t: -i * 3, i }); }
  if (is(F, e, 'bare')) { e.ph = 2; F.shake(10); F.sfx('groan'); F.sfx('slam'); F.sfx('toll'); const c = anchor(e, F, 'crown'); burst(e.bits, c[0], c[1] + 20, 26, COLD, { sx: 8, sy: 6 }); e.plateAt = { x: c[0] - e.face * 34, y: c[1] + 40, vx: -e.face * 1.9, vy: -3.4, t: 0, f: e.face < 0 }; for (const q of e.plots) if (q.st === 'soft') { q.st = 'boil'; q.t = 0; q.wait = 22; q.mild = true; } }
  if (F.done(e)) { e.standAt = null; e.camX = null; e.atlas = BONE; e.harmless = false; go('idle'); e.cd = 16; }
}

function tickWorld(e, F) {
  const p = F.p, atk = F.st(e).atk, dead = e.dying || e.st === 'dying' || e.st === 'remains';
  for (const q of e.plots) {
    q.t++;
    if (q.st === 'boil') { if (q.t % 6 === 0) burst(e.bits, q.x + F.rnd(-36, 36), e.fl - 4, 1, SOIL, { sx: 2, sy: 5 }); if (dead) { q.st = 'soft'; q.t = 20; } else if (q.t >= q.wait) { q.st = 'soft'; q.t = 20; q.arms = 1; q.up = q.mild ? 80 : 54; F.sfx('gore'); burst(e.bits, q.x, e.fl - 4, 12, SOIL, { sx: 6, sy: 6 }); if (q.risen) { q.risen = false; e.adds = e.adds.filter((a) => a && !a.dead); if (e.adds.length < 2) { const a = F.spawn('risen', q.x, e.fl, { lv: e.lv }); if (a) e.adds.push(a); } } } }
    if (q.arms) { q.arms++; if (!dead && !q.mild && !e.harmless && q.arms > 5 && q.arms < q.up - 6 && zap(F, q.x - 40, e.fl - 50, 80, 50, Math.round(atk * 0.9), q.x)) q.arms = Math.max(q.arms, q.up - 10); if (q.arms >= q.up || (dead && q.arms < q.up - 9)) { if (dead && q.arms < q.up - 9) q.arms = q.up - 9; else { q.arms = 0; q.mild = false; } } }
  }
  e.plots = e.plots.filter((q) => !(q.st === 'old' && q.t >= 40));
  for (const c of e.clods) {
    c.t++; c.vy += c.g; c.x += c.vx; c.y += c.vy; if (c.t % 5 === 0) burst(e.bits, c.x, c.y, 1, SOIL, { sx: 1, sy: 0 });
    if (c.idle) { if (c.y > e.fl - 6) { c.done = true; F.sfx('step'); burst(e.bits, c.x, e.fl - 4, 8, SOIL, { sx: 4, sy: 3 }); } continue; }
    if (!dead && c.t > 12 && zap(F, c.x - 11, c.y - 11, 22, 22, Math.round(atk * 0.85), c.x - c.vx * 4)) c.t = c.T;
    if (c.t >= c.T) { c.done = true; F.shake(3); F.sfx('thud'); if (!dead) zap(F, c.tx - 22, c.ty - 30, 44, 30, Math.round(atk * 0.85), c.x - c.vx * 4); spout(e, c.x, c.y > c.ty - 24 ? c.ty : c.y + 10); burst(e.bits, c.x, c.y, 12, SOIL, { sx: 6, sy: 5 }); }
  }
  e.clods = e.clods.filter((c) => !c.done);
  if (e.plateAt && e.plateAt.t < 99) { const q = e.plateAt; q.t++; q.vy += 0.3; q.x += q.vx; q.y += q.vy; if (q.y >= e.fl && q.vy > 0) { q.y = e.fl; F.sfx('clang'); burst(e.bits, q.x, e.fl - 5, 4, SPARK, { sx: 4, sy: 3 }); if (q.vy > 5) { q.vy *= -0.32; q.vx *= 0.5; } else q.t = 99; } }
  for (const q of e.ruts) q.t++; e.ruts = e.ruts.filter((q) => q.t < 84);
  if (e.crookAt && e.crookAt[3] > 0) { e.crookV += 0.42; e.crookAt[3] = Math.max(0, e.crookAt[3] - e.crookV); const h = e.crookAt[3]; e.crookAt[1] = h <= 0 ? 3 : h > 52 ? 0 : h > 22 ? 1 : 2; if (h <= 0) { F.sfx('knock'); F.sfx('clank'); } }
  for (const s of e.souls) { s.t++; if (s.t < 1) continue; const h = anchor(e, F, 'eye'), k = Math.min(1, s.t / 30), l = e.lampAt || [s.x], w = Math.sin(k * Math.PI); s.x = l[0] + (h[0] - l[0]) * k + Math.sin(s.i * 2 + s.t * 0.2) * 14 * w; s.y = e.fl - 14 + (h[1] - e.fl + 14) * k * k - 50 * w * (0.4 + (s.i % 3) * 0.3); if (k >= 1) { s.done = true; if (s.i === 8 && e.lampAt) e.lampAt[1] = 'lantout'; } } e.souls = e.souls.filter((s) => !s.done);
  for (const s of e.fx) s.t++; e.fx = e.fx.filter((s) => s.t < s.life);
  stepBits(e.bits, e.fl - 1);
}
