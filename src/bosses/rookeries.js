// The Plague Rook, boss of the Rookeries in the City State of Phobos (src/phobos.js): the plague-doctor who walked the
// tenement roofs on stilts when the sickness came, and stayed up there with the rooks after the last house was shut. Art:
// tools/art/bosses/rookeries.mjs (each picture is cut up, `more` names its other pieces; he has two bodies and an atlas for
// each). The roofs are painted whole (tools/art/phobos/rooksridge.mjs).
// He is asleep when a man comes up there, on one leg like a heron, with rooks sat all over him.
//   the Sweep   he draws the crook back behind him, hook low (the tell), and swings it round along the roof: jump it. In his
//               second body the hook turns over out there (the tell) and is hauled home along the boards: jump twice.
//   the Flock   he throws his coat open, arms wide (the tell), and the rooks come out of it; each wheels up, hangs a moment,
//               then dives straight at where a man stands. A blow cuts a rook down.
//   the Stride  he sinks on his stilts (the tell) and leaps; a mark on the boards shows where the points come down (where the
//               man stood when he jumped). In his second body he strides twice.
//   the Stamp   a man right under him: one leg comes up (the tell, and a mark on the boards both sides of him) and down.
//               Step back, or jump it.
//   the Peck    a man a pace off: the head goes up and back like a hammer (the tell, and a mark on the boards), and the beak
//               comes down. It sticks: his head is down there with it a moment, and he is open. In his second body he pecks
//               three times, and it sticks the third.
//   the Pass    (his second body) he lays himself out flat, wings straight back, his beak at the height of a man's head (the
//               tell, and the air drawn along the way he will go), and comes the whole length of the roof like that.
//               Get down: crouch, or slide under him.
// At half his life he tears the coat off and his hat goes with it: what was under them has feathers, and wings. The rooks no
// longer go home. They come at a man by themselves.
// THE STILT (his own): pressed at close quarters, or when he has a mind to, he draws one leg up under him and stands on the
// other, the crook held level across him like a rope walker's pole. Blows on him strike sparks off it. The one stilt he stands on glints: a heavy blow there, or five
// light ones, knocks it out from under him, and he comes down on his hands with his head at a man's height, open for a
// good while. Left alone he stamps (the raised leg, and a mark on the boards both sides of him), and goes on.
import { lean, struck, own } from './openings.js';
import { zap, anchor, frameStart, stepBits, drawBits, burst } from './_phobos.js';

const TT = 16, COAT = 'boss_rookeries', WINGS = 'boss_rookeries_wings', LOW = 'boss_rookeries', WOOD = ['#5a4238', '#7a5c48', '#2a1c20'], FEATH = ['#17142c', '#2c2f58', '#4a3a86'], GOLD = ['#ffc23c', '#f47a18', '#fff3a8'];
const LEDGES = [[6, 11, 4], [14, 18, 4], [20, 28, 8], [33, 37, 4], [42, 46, 4], [51, 59, 8], [61, 65, 4], [68, 73, 4]];

// The frames a blow is counted from (tools/art/bosses/_rook_clips.mjs)
const KEY = { sweep: 4, back: 8, flock: 2, leap: 2, air: 3, peck: 3, stuck: 4, tug: 5, free: 6, guard: 1, raise: 3, stamp: 4, hits: 2, fallen: 3, up: 5, torn: 3, fly: 2 };
const TOPPLE = [16, 27, 36, 43, 49, 54];   // (the crook with nobody at it: when each picture of its fall comes)
const STEP = 10.5, SPOT = 86, STAND = 100, LIGHT = 5, STUCK = [50, 42], FALLEN = [112, 92];   // how far he goes with each picture of his walk; how far out his beak comes down; how long he stands on one leg, and how many light blows it takes to bring him down; how long the beak sticks, and how long he is down (first body, second)

export default lean({
  area: 'rookeries', id: 'rookeries', name: 'The Plague Rook', remains: true,
  hp: 720, atk: 10, def: 0, xp: 280, gold: [90, 170], w: 30, h: 260, touch: 0,
  weak: ['fire'], resist: [], immune: [],

  arena(r, A) {
    const F0 = A.floor, o = (A.W - 80) >> 1;
    for (const [x0, x1, up] of LEDGES) A.plat(o + x0, o + x1, F0 - up);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 50; e.face = -1; e.last = ''; e.n = 0; e.press = 0; e.legCd = 0;
    e.liveCycle = true;                    // (his blows and his guard are his own: the house's layer of them keeps out of it)
    e.o = ((G.rw / TT - 80) >> 1) * TT; e.rooks = []; e.bits = []; e.fx = []; e.off = []; e.leap = null; e.sat = null; e.jar = 0;
    e.coatAt = e.hatAt = e.crookAt = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.atlas = WINGS; F.need(COAT); e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.coatAt = [e.x + 150, true]; e.hatAt = [e.x + 214, false]; e.crookAt = [e.x + e.face * 76, e.face]; e.sat = [[0, 'beak', 0, -1]]; }
    else { F.anim(e, 'heron'); e.at = 12; e.sat = SAT.map((s, i) => [i, ...s]); }
    setBox(e, F);
  },

  hit(e, dmg, a, F) {
    if (/^(tear|intro|wait)$/.test(e.st)) return false;
    if (e.st === 'heron' && e.at >= frameStart(F, e, KEY.guard)) {   // drawn up on one leg, the crook across him: a blow on him does nothing (the stilt is asked for in think)
      if (a.quiet) return false; e.jar = 6; e.flash = 0; F.sfx('clank'); burst(e.bits, (F.p.x + e.x * 2) / 3, Math.max(F.p.y - 46, e.fl - 150), 7, GOLD, { sx: 5, sy: 4 }); return false;
    }
    if (own(a) && !(e.openT > 0)) e.press++;   // he is being pressed while he is shut: he will not stand it long
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F); if (e.legCd > 0) e.legCd--; if (e.jar > 0) e.jar--; if (e.press > 0 && F.G.tick % 90 === 0) e.press--;
    if (!P2 && e.hp < e.hpMax * 0.8) F.need(WINGS);
    if (/^(down|stuck)$/.test(e.st)) { e.hugTell = 0; e.hugT = Math.min(e.hugT || 0, 120); }   // (a man may stand against him while he cannot help it: he is not thrown off till he is up)
    const dx = p.x - e.x, ad = Math.abs(dx), up = p.y < e.fl - 40;
    switch (e.st) {
      case 'wait': e.st = 'intro'; e.tm = 0; e.harmless = true; break;
      case 'intro': intro(e, F, tm, go); break;
      case 'rise': if (F.done(e)) go('idle', 'idle'); break;   // (up off his bent stilts, one at a time)
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5 && F.need(WINGS)) { go('tear', 'tear'); e.harmless = true; e.openT = 0; e.camX = e.x; F.sfx('groan'); break; }
        if (legs(e, F, ad, false)) { leg(e, F, go); break; }
        if (e.rooks.reduce((n, r) => n + (!r.wild && /rise|wait|dive/.test(r.st) ? 1 : 0), 0) > 1) e.cd = Math.max(e.cd, 3);   // (he lets the ones he has sent have their turn)
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F, P2); else { F.anim(e, 'idle'); if (tm % 30 === 0) F.face(e); } break; }
        F.face(e); e.n++;
        const r = Math.random();
        let k = up ? (P2 && p.y > e.fl - 90 && r < 0.3 ? 'pass' : r < 0.6 ? 'flock' : 'stride')
          : ad < 60 ? (r < 0.45 ? 'stamp' : r < 0.72 ? 'stride' : 'sweep')
          : ad < 140 ? (r < 0.6 ? 'peck' : r < 0.8 ? 'sweep' : 'stride')
            : ad < 250 ? (r < 0.6 ? 'sweep' : r < 0.8 ? 'stride' : 'flock')
              : P2 && r < 0.36 ? 'pass' : r < 0.6 ? 'stride' : r < 0.82 ? 'flock' : 'walk';
        if (k === e.last && Math.random() < 0.7) k = k === 'sweep' ? (ad < 60 ? 'stamp' : 'stride') : k === 'stride' ? (ad < 250 && !up ? 'sweep' : 'flock') : k === 'pass' ? 'flock' : r < 0.5 ? 'sweep' : 'stride';
        if (k === 'flock' && e.rooks.length > 4) k = P2 ? 'pass' : 'stride';
        if (e.n % 5 === 0 && legs(e, F, ad, true)) { leg(e, F, go); break; }
        e.last = k; e.hitOnce = false;
        if (k === 'walk') { go('walk', 'walk'); e.cd = 50 + F.irnd(0, 30); }
        else if (k === 'sweep') { go('sweep', 'sweep'); F.sfx('creak'); }
        else if (k === 'flock') { go('flock', 'flock'); F.sfx('groan'); }
        else if (k === 'stamp') { go('stamp', 'heron'); e.raised = 0; F.sfx('creak'); }
        else if (k === 'peck') { go('peck', 'peck'); e.pecks = P2 ? 3 : 1; e.rear = 0; e.wrench = false; F.sfx('creak'); }
        else if (k === 'pass') { go('pass', 'glide'); F.sfx('groan'); F.sfx('tell'); }
        else { go('stride', 'leap'); e.strides = P2 ? 2 : 1; aim(e, F); F.sfx('creak'); }
        break;
      }
      case 'sweep': sweep(e, F, go, P2); break;
      case 'flock': {
        const t0 = frameStart(F, e, KEY.flock), n = P2 ? 6 : 4;
        if (e.at === t0) { F.sfx('caw'); F.sfx('jump'); shed(e, F, 5); }
        if (e.at >= t0 && e.at < t0 + n * 6 && (e.at - t0) % 6 === 0) { e.rooks.push(rook(e, F, (e.at - t0) / 6)); F.sfx('jump'); }
        if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 32 : 50; }
        break;
      }
      case 'peck': peck(e, F, go, P2); break;
      case 'stuck': {   // the beak is in the boards, and his head is down there with it
        const L = STUCK[e.ph - 1], c = tm % 17; if (tm < L) { e.at = frameStart(F, e, c < 11 ? KEY.stuck : KEY.tug) + 1; if (c === 11) { e.jar = 4; F.sfx('creak'); burst(e.bits, e.x + e.face * SPOT, e.fl - 3, 4, WOOD, { sx: 2, sy: 3 }); } break; }
        if (tm === L) { e.at = frameStart(F, e, KEY.free) - 3; F.sfx('knock'); burst(e.bits, e.x + e.face * SPOT, e.fl - 4, 9, WOOD, { sx: 4, sy: 5 }); }
        if (F.done(e)) { go('rise', 'rise'); e.cd = P2 ? 14 : 24; }
        break;
      }
      case 'stride': stride(e, F, go, P2); break;
      case 'pass': pass(e, F, go); break;
      case 'stamp': if (e.at < frameStart(F, e, KEY.raise) && e.at >= frameStart(F, e, KEY.guard)) { e.at = frameStart(F, e, KEY.raise); e.raised = 1; F.sfx('tell'); } stamp(e, F, go, P2 ? 34 : 50); break;   // (a man right under him: he does not trouble to stand on it first)
      case 'heron': heron(e, F, tm, go, P2); break;
      case 'down': {
        const L = FALLEN[e.ph - 1], t0 = frameStart(F, e, KEY.hits); e.x -= e.face * 0;
        if (e.at === t0) { F.shake(9); F.sfx('slam'); F.sfx('thud'); puff(e, 'dust', e.x + e.face * 20, e.fl, 6); burst(e.bits, e.x, e.fl - 3, 16, WOOD, { sx: 6, sy: 4 }); shed(e, F, 5); }
        if (tm < L && e.at >= frameStart(F, e, KEY.up)) e.at = frameStart(F, e, KEY.fallen);   // on his hands and knees, shaking his head
        if (tm === L) { e.at = frameStart(F, e, KEY.up); F.sfx('creak'); }
        if (tm > L && F.done(e)) { go('rise', 'rise'); e.cd = 14; }
        break;
      }
      case 'tear':
        if (e.at === frameStart(F, e, 1)) F.sfx('creak');
        if (e.at === frameStart(F, e, KEY.torn)) {   // the coat goes, and the hat with it, and the wings come out
          e.ph = 2; F.shake(9); F.sfx('caw'); F.sfx('slam'); burst(e.bits, e.x, e.y - 160, 26, FEATH, { sx: 7, sy: 4 }); shed(e, F, 12);
          e.off.push({ n: 'coat', x: e.x - e.face * 10, y: e.fl - 60, vx: -e.face * 3.4, vy: -4.2, t: 0, d: e.face }, { n: 'hat', x: e.x + e.face * 6, y: e.fl - 284, vx: e.face * 2.7, vy: -6.4, t: 0, d: e.face });
          for (let i = 0; i < 6; i++) e.rooks.push(rook(e, F, i, true));
        }
        if (F.done(e)) { e.camX = null; e.atlas = WINGS; e.harmless = false; go('idle', 'idle'); e.cd = 16; }
        break;
    }
    if (e.st !== 'stride' && e.st !== 'pass') e.y = e.fl;
    e.x = F.clamp(e.x, e.o + 70, e.o + 80 * TT - 70);
    // once his coat is off the rooks come at him by themselves
    if (P2 && F.G.tick % 80 === 0 && e.rooks.length < 6 && !/^(down|tear)$/.test(e.st)) e.rooks.push(rook(e, F, 0, false, true));
    if (P2 && F.G.tick % 46 === 0) shed(e, F, 1);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, tk = F.G.tick, fl = e.fl, i = F.frame(e), an = F.an(e), jx = sx + (e.jar > 0 ? ((e.jar >> 1) & 1 ? 1 : -1) : 0), f = e.face < 0;
    const kit = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOW; F.drawFrame(ctx, e, n, Math.round(x - cx), Math.round(y - cy), flip, null); e.atlas = a; };
    if (e.coatAt) kit('coatlie', e.coatAt[0], fl, e.coatAt[1]); if (e.hatAt) kit('hatlie', e.hatAt[0], fl, e.hatAt[1]);
    if (e.crookAt) kit('crook5', e.crookAt[0], fl, e.crookAt[1] < 0); for (const q of e.off) if (q.n === 'crook') kit('crook' + Math.max(0, TOPPLE.findIndex((t) => q.t < t)), q.x, q.y, q.d < 0);   // (behind him, standing and lying)
    // where the blow comes down
    if (e.leap && e.st === 'stride' && e.anim === 'leap') mark(ctx, e.leap.tx - cx, fl - cy, 88, e.leap.t > e.leap.T - 14, tk);
    if (e.st === 'peck' && i < KEY.peck) mark(ctx, e.x + e.face * SPOT - cx, fl - cy, 48, e.at > frameStart(F, e, 2), tk);
    if (e.st === 'pass' && !e.flying && e.anim === 'glide') lane(ctx, sx, fl - cy, e.face, e.tm);
    if (e.raised > 0 && /^(heron|stamp)$/.test(e.st)) mark(ctx, sx + e.face * 24, fl - cy, 164, e.raised > 8, tk);
    if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, jx, sy, f);
    if (e.sat) for (const [k, key, ox, oy] of e.sat) { const at = key === 'floor' ? [e.x + ox, fl + oy] : off(e, F, key, ox, oy); kit('sit' + (e.st === 'intro' && e.tm > 12 ? 2 : ((tk + k * 37) % 150 < 20 ? 0 : 1)), at[0], at[1], k & 1 ? !f : f); }
    for (const q of e.off) if (q.n !== 'crook') kit(q.n === 'coat' ? 'coatfly' + Math.min(2, q.t / 9 | 0) : 'hat' + ((q.t / 6 | 0) & 3), q.x, q.y, q.d < 0);
    for (const r of e.rooks) { const s = Math.abs(r.vy) / (Math.abs(r.vx) + 0.01), slope = s < 0.75 ? 0 : s < 2.1 ? 1 : 2; kit(r.st === 'dive' ? `dive${slope}${(r.t >> 2) & 1}` : 'rook' + (((r.t + r.k * 5) / 5 | 0) & 3), r.x, r.y, r.vx < 0); }
    for (const s of e.fx) { const j = s.t / s.per | 0; if (s.n === 'plume') kit(`plume${s.k & 1 ? 'b' : 'a'}${[0, 1, 0, 2, 3, 2][(s.t / 9 | 0) % 6]}`, s.x + Math.sin(s.t * 0.09 + s.k) * 9, s.y, s.k & 2); else if (s.n === 'slate') kit('slate' + ((s.k + (s.t / 5 | 0)) % 6), s.x, s.y); else kit(s.n + Math.min(3, j), s.x, s.y, s.flip); }
    if (e.st === 'heron' && e.cue) glint(ctx, e.cue[0] - cx, fl - 30 - cy, tk);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.y = e.fl; e.leap = null; e.cue = null;
    if (e.ph === 1) { e.ph = 2; e.off.push({ n: 'coat', x: e.x - e.face * 10, y: e.fl - 60, vx: -e.face * 3.4, vy: -4.2, t: 0, d: e.face }, { n: 'hat', x: e.x, y: e.fl - 290, vx: e.face * 1.7, vy: -4.6, t: 0, d: e.face }); }   // (cut down in one stride past his change)
    e.atlas = WINGS; F.need(WINGS); for (const r of e.rooks) { r.st = 'flee'; r.vy = -1.4 - Math.random(); if (Math.abs(r.vx) < 1) r.vx = r.k & 1 ? 2 : -2; }
    F.anim(e, 'death', true); F.shake(10); F.sfx('caw');
    return true;
  },
  // he is struck back off his stilts and goes over like a felled tree, wings and all; the crook stands a moment without him; the
  // rooks leave him, and one comes back
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e, F);
    if (tm === 14) F.sfx('creak');
    if (tm === frameStart(F, e, 1)) e.off.push({ n: 'crook', x: e.x + e.face * 76, y: e.fl, vx: 0, vy: 0, t: 0, d: e.face });
    if (tm === 20) for (let i = 0; i < 8; i++) e.rooks.push({ ...rook(e, F, i, true), x: e.x + F.rnd(-30, 30), y: e.y - F.rnd(100, 200) });
    if (tm === frameStart(F, e, 3) + 4) { F.shake(14); F.sfx('slam'); F.sfx('thud'); puff(e, 'dust', e.x - e.face * 110, e.fl, 7); puff(e, 'dust', e.x, e.fl, 7); burst(e.bits, e.x - e.face * 110, e.fl - 3, 20, WOOD, { sx: 7, sy: 4 }); shed(e, F, 12); }
    if (tm === 150) { const b = anchor(e, F, 'beak'); e.rooks.push({ x: b[0] + e.face * 210, y: b[1] - 190, vx: 0, vy: 0, t: 0, k: 1, st: 'home', tx: b[0], ty: b[1] - 1, T: 46, x0: b[0] + e.face * 210, y0: b[1] - 190 }); }
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
  },
}, { hide: 0.06, hug: 0.1, hugN: 150, glint: (e) => e.headAt || null, reel: (e) => e.st === 'down' && e.tm > 16 && e.tm < FALLEN[e.ph - 1] - 44, bite: (e) => (e.st === 'down' ? 1.2 : e.st === 'stuck' ? 1.5 : 0.85), atk: (e) => /^(sweep|flock|peck|stamp|heron|pass|stride)$/.test(e.st) });

// ---------------------------------------------------------------- what is seen
// where the rooks sit on him while he sleeps: on his hat, along the crook, on his back
const SAT = [['crown', -4, 2], ['hook', -14, -20], ['chest', -34, -34], ['hook', 6, 4]];
function off(e, F, key, ox, oy) { const a = anchor(e, F, key); return [a[0] + e.face * ox, a[1] + oy]; }
function glint(ctx, x, y, tk) {   // strike here
  x = Math.round(x); y = Math.round(y); const k = [3, 4, 5, 4][(tk >> 2) & 3]; ctx.fillStyle = GOLD[(tk >> 3) % 3]; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2); ctx.fillStyle = GOLD[2]; ctx.fillRect(x - 1, y - 1, 2, 2);
}
// where it will come down: a dark-edged bar on the boards as wide as the blow; hot: it is coming
function mark(ctx, x, y, w, hot, tk) {
  x = Math.round(x); y = Math.round(y); const h = w >> 1, on = hot && (tk >> 2) & 1; ctx.fillStyle = '#1a0810'; ctx.fillRect(x - h - 1, y - 4, w + 2, 5);
  ctx.fillStyle = on ? '#ff7a6a' : hot ? '#d42a2a' : '#7a1220'; ctx.fillRect(x - h, y - 3, w, 3);
  for (let i = -h; i <= h - 3; i += 9) { ctx.fillStyle = '#1a0810'; ctx.fillRect(x + i - 1, y - (hot ? 10 : 7), 5, hot ? 7 : 4); ctx.fillStyle = on ? '#ffd84a' : hot ? '#ff7a6a' : '#a81c2a'; ctx.fillRect(x + i, y - (hot ? 9 : 6), 3, hot ? 6 : 3); }
}
// the way he will fly: the air going before him, at the height of a man's head and over it. A row of strokes at three heights, each longer the nearer the start of it is
function lane(ctx, x, y, d, tm) { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = 60 + ((i * 54 + r * 19 + tm * 7) % 486), w = 10 + ((i * 7 + r * 5) % 4) * 5; ctx.fillStyle = ['#93a3b8', '#5d6c88', '#93a3b8'][r]; ctx.fillRect(Math.round(x + (d > 0 ? a : -a - w)), Math.round(y - 50 - r * 22), w, r === 1 ? 1 : 2); } }
const puff = (e, n, x, y, per = 4, o = {}) => e.fx.push({ n, x, y, per, t: 0, flip: false, life: per * 4, ...o });
// feathers off him: they come down as feathers do
function shed(e, F, n) { const c = anchor(e, F, 'chest'); for (let i = 0; i < n && e.fx.length < 40; i++) e.fx.push({ n: 'plume', k: F.irnd(0, 7), x: c[0] + F.rnd(-60, 60), y: c[1] + F.rnd(-50, 40), vx: F.rnd(-0.5, 0.5) * (n > 3 ? 3 : 1), vy: n > 3 ? -F.rnd(0, 2) : 0, per: 9, t: 0, life: 200 }); }
const slates = (e, F, x, n) => { for (let i = 0; i < n; i++) e.fx.push({ n: 'slate', k: i, x: x + F.rnd(-14, 14), y: e.fl - 4, vx: F.rnd(-3, 3), vy: -F.rnd(2, 5), g: 0.26, per: 5, t: 0, life: 44 }); };
// the box he is struck in: his whole height while he stands; where his head and shoulders are when they are down
function setBox(e, F) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - (e.face > 0 ? 170 : -20), e.fl - 40, 150, 40]; return; }
  const span = (a, b, top, h) => [e.face > 0 ? e.x + a : e.x - b, e.fl - top, b - a, h];
  const h = F.an(e) ? anchor(e, F, 'eye') : [e.x, e.y - 240]; e.headAt = [h[0], Math.min(h[1] - 40, e.fl - 60)];
  if (e.st === 'down' && e.at >= frameStart(F, e, KEY.hits) && e.at < frameStart(F, e, KEY.up)) e.box = span(-70, 84, 104, 104);
  else if (e.st === 'pass' && e.flying) e.box = span(-70, 116, 124, 84);
  else {   // from stilt to stilt, back to beak's root, hat to boards: read off the picture he is showing
    if (!F.an(e)) { e.box = [e.x - 30, e.y - 262, 60, 262]; return; }
    const X = ['footN', 'footF', 'chest', 'eye'].map((k) => anchor(e, F, k)), c = anchor(e, F, 'crown'), hop = e.anim === 'leap', x0 = Math.min(...X.map((q) => q[0]), X[2][0] - 24) - 5, x1 = Math.max(...X.map((q) => q[0]), X[2][0] + 24) + 5, y = Math.min(c[1], X[3][1]) - 6;
    e.box = [x0, y, x1 - x0, Math.max(40, (hop ? Math.max(X[0][1], X[1][1]) : e.y) - y)];
  }
}

// ---------------------------------------------------------------- moves
// asleep on one leg. The rooks see him first; they go up all at once, and he puts his foot down
function intro(e, F, tm, go) {
  if (e.anim === 'heron') {
    if (tm < 40) { e.at = frameStart(F, e, KEY.guard) + 2 + (tm >> 2); if (tm === 13) F.sfx('caw');
      if (tm === 26 && e.sat) { e.sat.forEach(([k, key, ox, oy]) => { const a = off(e, F, key, ox, oy); e.rooks.push({ x: a[0], y: a[1] - 8, vx: (k & 1 ? 1 : -1) * (2.4 + k * 0.5), vy: -1.6 - k * 0.3, t: 0, k, st: 'flee' }); }); e.sat = null; F.sfx('jump'); F.sfx('caw'); shed(e, F, 5); }
      if (tm === 39) { e.at = frameStart(F, e, KEY.raise) + 8; F.face(e); } return; }
    if (e.at === frameStart(F, e, KEY.stamp)) { F.shake(6); F.sfx('slam'); F.sfx('knock'); puff(e, 'dust', e.x + e.face * 30, e.fl, 6); slates(e, F, e.x + e.face * 30, 4); }
    if (F.done(e)) { F.anim(e, 'flock', true); F.sfx('groan'); }
    return;
  }
  if (e.at === frameStart(F, e, KEY.flock)) { F.shake(4); F.sfx('caw'); shed(e, F, 8); for (let i = 0; i < 6; i++) e.rooks.push(rook(e, F, i, true)); }
  if (F.done(e)) { e.harmless = false; go('idle', 'idle'); e.cd = 24; }
}
// he goes on exactly as far as each picture of the walk puts the standing stilt back, and as it does: it never slips
function walk(e, F, P2) {
  F.anim(e, 'walk'); const T = P2 ? 5 : 6, L = P2 ? 4 : 5;
  if (e.tm % T === 0) { e.gait = ((e.gait || 0) + 1) % 16; F.face(e); e.x += e.face * STEP; if (e.gait % 8 === 1) F.sfx('knock'); }
  e.at = (e.gait || 0) * L;
  if (Math.abs(F.p.x - e.x) < 200) e.cd = Math.min(e.cd, 2);
}
function sweep(e, F, go, P2) {
  for (const [k, s] of P2 ? [[KEY.sweep, 1], [KEY.back, -1]] : [[KEY.sweep, 1]]) {
    const t0 = frameStart(F, e, k); if (s < 0 && e.at === t0 - 20) { F.sfx('clank'); F.sfx('tell'); burst(e.bits, e.x + e.face * 254, e.fl - 4, 6, GOLD, { sx: 2, sy: 3 }); }   // (the hook turns over)
    if (e.at === t0) { e.hitOnce = false; F.sfx('swingHeavy'); for (let q = 0; q < 4; q++) burst(e.bits, e.x + e.face * (70 + q * 50), e.fl - 2, 3, WOOD, { sx: 4 * s, sy: 2 }); slates(e, F, e.x + e.face * 230, 3); }
    if (e.at >= t0 && e.at < t0 + 8 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? (s > 0 ? 40 : 98) : s > 0 ? -262 : -250), e.fl - 34, s > 0 ? 222 : 152, 34, Math.round(F.st(e).atk * 1.1), e.x)) e.hitOnce = true;
  }
  if (F.done(e)) { go('rise', 'rise'); e.cd = P2 ? 20 : 38; }
}
const aim = (e, F) => { e.leap = { tx: F.clamp(F.p.x, e.o + 90, e.o + 80 * TT - 90), t: 0, T: e.ph === 2 ? 40 : 48 }; };
function stride(e, F, go, P2) {
  const L = e.leap, ts = frameStart(F, e, KEY.leap);
  if (e.anim === 'leap' && e.at === ts) { L.x0 = e.x; L.t = 0; F.sfx('jump'); puff(e, 'dust', e.x, e.fl, 5); burst(e.bits, e.x, e.fl - 2, 8, WOOD, { sx: 4, sy: 2 }); e.face = Math.sign(L.tx - e.x) || e.face; L.near = Math.abs(L.tx - e.x) < 96; }
  if (e.anim === 'leap' && e.at >= ts) {
    L.t++; const k = Math.min(1, L.t / L.T), g = Math.min(1, k / 0.76), q = k < 0.76 ? 1 - (1 - g) * (1 - g) : 1 - ((k - 0.76) / 0.24) ** 2; e.x = L.x0 + (L.tx - L.x0) * (g * g * (3 - 2 * g)); e.y = e.fl - q * 78;   // (he is over the mark before he drops)
    if (k < 0.7 && !L.near) e.at = Math.min(e.at, frameStart(F, e, KEY.air) - 2); else e.at = frameStart(F, e, KEY.air) + 1;
    if (k >= 1) { e.y = e.fl; e.hitOnce = false; F.anim(e, 'land', true); F.shake(P2 ? 9 : 7); F.sfx('slam'); puff(e, 'dust', e.x, e.fl, 7); slates(e, F, e.x, 5); }
  }
  if (e.anim === 'land') {
    if (e.at < 8 && !e.hitOnce && zap(F, e.x - 44, e.fl - 70, 88, 70, Math.round(F.st(e).atk * 1.2), e.x)) e.hitOnce = true;
    if (F.done(e)) { if (--e.strides > 0) { F.anim(e, 'leap', true); aim(e, F); F.face(e); F.sfx('creak'); } else { e.leap = null; go('rise', 'rise'); e.cd = P2 ? 16 : 34; } }
  }
}
// the head goes up and back, and comes down like a pick
function peck(e, F, go, P2) {
  const t0 = frameStart(F, e, KEY.peck), t1 = frameStart(F, e, 1);
  if (e.at === frameStart(F, e, 2)) F.sfx('caw');
  if (e.at === t0 - 2) F.sfx('swingHeavy');
  if (e.at === t0) { F.shake(5); F.sfx('knock'); F.sfx('slam'); const x = e.x + e.face * SPOT; puff(e, 'dust', x, e.fl, 4); burst(e.bits, x, e.fl - 3, 12, WOOD, { sx: 5, sy: 5 }); slates(e, F, x, 3); }
  if (e.at >= t0 && e.at < t0 + 6 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? SPOT - 24 : -SPOT - 24), e.fl - 66, 48, 66, Math.round(F.st(e).atk * 1.2), e.x)) e.hitOnce = true;
  if (e.wrench) { if (e.at >= frameStart(F, e, KEY.free) + 7) { e.wrench = false; e.at = t1; } return; }
  if (e.pecks === 1 && P2 && e.at === t0 - 4 && ++e.rear < 12) { e.at--; e.jar = 2; return; }   // (the last of the three he holds a moment longer)
  if (e.at < frameStart(F, e, KEY.stuck)) return;
  if (--e.pecks > 0) { F.face(e); e.hitOnce = false; e.wrench = true; e.rear = 0; e.at = frameStart(F, e, KEY.free); F.sfx('creak'); return; }   // (up again, and at him)
  e.st = 'stuck'; e.tm = 0;
}
// the wings go up; then the length of the roof at the height of a man's head
function pass(e, F, go) {
  const p = F.p, t0 = frameStart(F, e, KEY.fly);
  if (e.anim === 'land') { e.y = e.fl; if (F.done(e)) { go('rise', 'rise'); e.cd = 14; F.face(e); } return; }
  if (e.flare > 0) {   // he throws his wings up before him and drops off them onto his stilts
    e.at = frameStart(F, e, KEY.air) + 1; e.x += e.face * e.flare * 0.7; e.y = e.fl - 18 + (9 - e.flare) * 2; if (--e.flare > 0) return;
    e.y = e.fl; F.anim(e, 'land', true); F.shake(6); F.sfx('slam'); puff(e, 'dust', e.x, e.fl, 6); slates(e, F, e.x, 3); return;
  }
  if (e.at === frameStart(F, e, 1)) { F.face(e); F.sfx('caw'); F.telegraph(e, 'heavy', 24, { hold: false }); for (const s of e.fx) if (s.n === 'plume') s.t = Math.max(s.t, s.life - 24); }
  if (e.at < t0) return;
  if (e.at === t0 && !e.flying) { e.flying = true; e.hitOnce = false; e.flT = 0; F.shake(5); F.sfx('dash'); F.sfx('jump'); puff(e, 'dust', e.x, e.fl, 6); shed(e, F, 6); }
  if (F.done(e)) e.at = t0;
  e.flT++; e.x += e.face * Math.min(9, 3 + e.flT); if (e.flT % 10 === 0) F.sfx('swing'); if (e.flT % 7 === 0) shed(e, F, 1);
  if (!e.hitOnce && zap(F, e.x + (e.face > 0 ? -50 : -110), e.fl - 106, 160, 62, Math.round(F.st(e).atk * 1.3), e.x - e.face * 80)) e.hitOnce = true;
  const end = e.face > 0 ? e.o + 80 * TT - 70 : e.o + 70; if ((end - e.x) * e.face <= 0 || ((e.x - p.x) * e.face > 330)) { e.flying = false; e.flare = 9; F.anim(e, 'leap', true); e.at = frameStart(F, e, KEY.air) + 1; F.sfx('swing'); shed(e, F, 3); }
}
// is it time to draw a leg up? He is shut, the man is against him and has cut at him twice; or he has a mind to
function legs(e, F, ad, will) { return !(e.legCd > 0 || (!will && e.openT > 0) || F.p.y < e.fl - 90 || ad > (will ? 420 : 132)) && (will || e.press >= 2); }
function leg(e, F, go) { go('heron', 'heron'); F.face(e); e.press = 0; e.blows = 0; e.raised = 0; e.standT = 0; F.sfx('creak'); }
function heron(e, F, tm, go, P2) {
  const t1 = frameStart(F, e, KEY.guard), t3 = frameStart(F, e, KEY.raise);
  if (e.at < t1) return;
  if (e.at < t3) {
    const s = ++e.standT; e.at = t1 + (s % 47); if (e.blows && s % 16 === 0) e.jar = 2 + e.blows * 2;   // (he shakes on it, and worse with every blow)
    const x = e.x + e.face * STILT; e.cue = [x, e.fl - 20]; e.cueSafe = true;
    if (struck(e, F, [x - 20, e.fl - 78, 40, 78], 'stilt')) {
      const heavy = F.p.atk.cls === 'heavy'; e.blows += heavy ? LIGHT : 1; e.jar = 12; F.sfx('knock'); burst(e.bits, x, e.fl - 26, 7, WOOD, { sx: 5, sy: 3 });
      if (e.blows >= LIGHT) {
        e.cue = null; e.cueSafe = false; e.legCd = P2 ? 560 : 660; go('down', 'down'); F.shake(6); F.sfx('creak'); F.sfx('caw'); F.freeze(4); slates(e, F, x, 4);
        return;
      }
      F.shake(2);
    }
    if (s < STAND) return;
    e.at = t3; e.cue = null; e.cueSafe = false; e.raised = 1; F.sfx('tell'); F.sfx('creak'); return;
  }
  if (stamp(e, F, go, 46)) e.legCd = P2 ? 420 : 520;
}
// the leg he has drawn up comes down, and the boards jump both sides of it
function stamp(e, F, go, cd) {
  const t4 = frameStart(F, e, KEY.stamp);
  if (e.raised > 0 && e.at < t4) { e.raised++; return false; }
  if (e.at === t4) { e.raised = 0; F.shake(7); F.sfx('slam'); F.sfx('knock'); const c = e.x + e.face * 24; for (const d of [-1, 1]) puff(e, 'dust', c + d * 48, e.fl, 5, { flip: d < 0, t: 5, life: 20 }); slates(e, F, c - 60, 3); slates(e, F, c + 60, 3); zap(F, c - 82, e.fl - 28, 164, 28, Math.round(F.st(e).atk * 1.35), e.x); }
  if (!F.done(e)) return false; go('rise', 'rise'); e.cd = cd - 12; return true;
}
const STILT = -5;   // where the stilt he stands on meets the boards

// a rook: out of his coat, up and away to a place over the roofs, a moment there, then a straight dive at him
function rook(e, F, i, free, wild) {
  const c = anchor(e, F, 'chest'), side = i & 1 ? 1 : -1;
  if (wild) return { x: F.clamp(F.p.x + F.rnd(-300, 300), e.o + 30, e.o + 80 * TT - 30), y: 50, vx: 0, vy: 0, t: 0, k: F.irnd(0, 3), st: 'wait', wild: true, hold: 30, gx: 0, gy: 0 };
  const gx = F.clamp(e.x + side * (60 + i * 40), e.o + 30, e.o + 80 * TT - 30), gy = 70 + (i % 3) * 30;
  return free ? { x: c[0], y: c[1], vx: side * F.rnd(2, 4), vy: -F.rnd(1, 2.4), t: 0, k: i, st: 'flee' } : { x: c[0], y: c[1], vx: 0, vy: 0, t: 0, k: i, st: 'rise', gx, gy, hold: 16 + i * 6 };
}
function tickWorld(e, F) {
  const held = /^(stuck|down|peck)$/.test(e.st) || !!e.leap || e.raised > 0;   // (no rook stoops while he is helpless, nor while a man has a mark on the boards to get off)
  const p = F.p, dmg = Math.round(F.st(e).atk * 0.7), dead = e.dying || e.st === 'dying' || e.st === 'remains', ab = p.atk ? F.atkBox() : null;
  for (const r of e.rooks) {
    r.t++;
    if (r.st === 'rise') { r.x += (r.gx - r.x) * 0.08; r.y += (r.gy - r.y) * 0.08; r.vx = r.gx - r.x || 0.1; if (Math.abs(r.gy - r.y) < 6) { r.st = 'wait'; } }
    else if (r.st === 'wait') { r.y += Math.sin(r.t * 0.3) * 0.6; r.vx = p.x - r.x; if (held) r.hold = Math.max(r.hold, 14 + (r.k % 4) * 9); if (--r.hold <= 0) { const tx = p.x, ty = p.y - 30, d = Math.hypot(tx - r.x, ty - r.y) || 1; r.vx = (tx - r.x) / d * 4.6; r.vy = (ty - r.y) / d * 4.6; r.st = 'dive'; F.sfx('dash'); } }
    else if (r.st === 'dive') { r.x += r.vx; r.y += r.vy; if (!dead && zap(F, r.x - 9, r.y - 7, 18, 14, dmg, r.x - r.vx * 4)) r.done = true; if (r.y > e.fl - 6) { r.vy = -Math.abs(r.vy) * 0.8; r.st = 'flee'; } }
    else if (r.st === 'home') { const k = Math.min(1, r.t / r.T), q = 1 - (1 - k) * (1 - k); r.vx = r.tx - r.x0; r.x = r.x0 + (r.tx - r.x0) * q; r.y = r.y0 + (r.ty - r.y0) * k * k; if (k >= 1) { r.done = true; e.sat = [[0, 'beak', 0, -1]]; } }
    else { r.x += r.vx; r.y += r.vy; r.vy = Math.max(-3.4, r.vy - 0.06); }
    // a blow cuts it down
    if (p.atk && r.st !== 'flee' && r.st !== 'home' && ((Math.abs(r.x - (p.x + p.face * 26)) < 30 && r.y > p.y - 70 && r.y < p.y + 4) || (ab && F.overlap(ab, [r.x - 12, r.y - 10, 24, 20])))) { r.done = true; F.sfx('hit'); burst(e.bits, r.x, r.y, 6, FEATH); for (let q = 0; q < 3; q++) e.fx.push({ n: 'plume', k: q + r.k, x: r.x + F.rnd(-8, 8), y: r.y, vx: F.rnd(-1.4, 1.4), vy: -F.rnd(0, 1.6), per: 9, t: 0, life: 110 }); }
    if (r.t > 420 || r.y < -40 || r.x < e.o - 40 || r.x > e.o + 80 * TT + 40) r.done = true;
  }
  e.rooks = e.rooks.filter((r) => !r.done);
  for (const s of e.fx) { s.t++; if (s.n === 'plume') { s.vx *= 0.95; s.vy += (0.8 - s.vy) * 0.05; s.x += s.vx; s.y += s.vy; if (s.y > e.fl - 3) { s.y = e.fl - 3; s.t = Math.max(s.t, s.life - 30); } } else if (s.g) { s.vy += s.g; s.x += s.vx; s.y += s.vy; if (s.y > e.fl - 3) { s.y = e.fl - 3; s.vy *= -0.35; s.vx *= 0.6; } } }
  e.fx = e.fx.filter((s) => s.t < s.life);
  for (const q of e.off) {
    q.t++; if (q.n === 'crook') { if (q.t === TOPPLE[5]) { F.sfx('knock'); F.sfx('clank'); e.crookAt = [q.x, q.d]; q.done = true; } continue; }
    q.vy += q.n === 'coat' ? 0.2 : 0.17; q.vx *= 0.985; q.x = F.clamp(q.x + q.vx, e.o + 60, e.o + 80 * TT - 60); q.y += q.vy;
    if (q.y > e.fl - (q.n === 'hat' ? 14 : 0)) { q.done = true; F.sfx('thud'); puff(e, 'dust', q.x, e.fl, 5); if (q.n === 'coat') e.coatAt = [q.x, q.d < 0]; else e.hatAt = [q.x, q.d < 0]; }
  }
  e.off = e.off.filter((q) => !q.done);
  stepBits(e.bits, e.fl - 1);
}
