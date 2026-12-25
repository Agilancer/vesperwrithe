// The Rampart Wyvern, boss of the Outer Ramparts. Art: tools/art/bosses/ramparts.mjs with _wyvern.mjs, _wyvern_rag.mjs, _wyvern_clips.mjs and _wyvern_kit.mjs; atlases boss_ramparts
// (what it does on the stones), _air (in the air, and over the wall) and _loose (fire, shadow, smoke).
// A boss module: see the contract at the top of src/bosses/index.js.
//
// Velscour's old siege-mount, gone wild on the wall it was stabled on. It still wears the saddle nobody has dared to take off: a cracked war-seat bound in gilt, a rag of blood-red cloth, one
// stirrup. One horn is broken short and shod in iron. It nests on the wall's head, and it is asleep there, chin on its knuckles, when Straker comes in.
// It fights in two places by turns: one blow out of the air, and then it comes down and has it out with him on the stones, two blows or three, and is off again.
//   OUT OF THE AIR
//   the Stoop    it climbs to the top of the sky and screams; its shadow spreads on the stones where he stood; the wings shut, it falls on the place, and the talons come through. Be elsewhere.
//                They go into the stones and STICK: it stands there and tugs at them, open. (From half its life the first tears along the wall-walk and comes about, and the second sticks.)
//   the Breath   it hangs before him and draws a whole breath, and the light climbs its throat plate by plate; then it pours fire on the stones from its own feet outward. Run in under its chin.
//                What it wets burns a while. (From half its life it brings it back again.)
//   the Strafe   (its own from of old) it goes to the end of the wall-walk nearer him and hangs there low with its throat let down to a man's height, drawing the great breath. A blow in the
//                blazing throat sends the fire down the wrong way: it drops on the stones like a thrown coat and lies there winded, open. Left alone it flies the wall from end to end and sets
//                the whole length of it alight: up on the towers, the hoardings or the ledges with you, or in under the planks. It comes in its turn, and at once for a man who has kept three seconds to the foot of a wall
//   over the wall  it goes over the parapet and drops out of sight. Its light runs along behind the merlons after him, and stops. Two hooks come over the coping, and between them the whole of it
//                climbs into the sky, wings and all, and looks down at him with its throat filling; the stones between the hooks grow hot; and down it comes, straight on the walk. Get out from
//                between the hooks. And then STRIKE ONE: it loses its hold, chokes on what is in its mouth, and comes down over the wall on its chin. (From half its life it comes up twice.)
//   ON THE STONES
//   the beak     the neck drawn back in an S, as a heron draws it, and held; out it goes, the length of it, at the height of a man's breast. Get down, or be out of its length
//   the hook     up on its hind legs with one wing thrown wide over its head; down on the stones with the claw, and the claw dragged home. Be off the place; jump the claw as it goes by
//   the tail     for a man behind it: it looks round at him, the barb goes up, and the whole of it comes round flat along the stones. Jump it
//   the screen   the house's guard (src/bosses/responses.js): one wing let down before it like a curtain, and an eye over the top of it
// At half its life it goes up on its haunches and roars, and the timber hoardings take fire for the rest of the fight: no standing on them.
// It is hurt whole by his own blade while it is open (after each of its moves, and as told above); at any other time the hide turns all but a little of a blow. It does not hurt by touch.
// Beaten, it falls (out of the sky, if it was there), and the fire goes out behind its breastbone, plate by plate. It lies there from then on (`remains`).
import { lean, struck } from './openings.js';
import { frameStart } from './_phobos.js';
import { drawJet, drawFall } from '../jetfire.js';
import { layerBit } from '../layerbit.js';

const STONE = 'boss_ramparts', AIR = 'boss_ramparts_air', LOOSE = 'boss_ramparts_loose', TT = 16, { abs, max, min, round, floor, sign, sin, cos, tan, PI, hypot } = Math;
const SKY = /^(hover|fly|climb|wheel|about|cry|dive|talons|inhale|breath|back|hang|pour|mute|choke|keel|topple|fall|reel|loomB|loomF|slip2?B|slip2?F)$/;
const THIRD = /^(stuck|skim|mute|loom|slip)/;   // (what lies on the third sheet)
const at = (F, e, k) => { const an = F.an(e), i = an && an.key ? an.key[k] : undefined; return i === undefined ? 1e9 : frameStart(F, e, i); };   // when a picture of the clip comes up, by the name its painter gave it
const is = (F, e, k) => e.at === max(1, at(F, e, k));   // (the clock has already struck one when a move is first asked)
const pt = (e, F, k) => { const an = F.an(e), q = an && an[k] && an[k][F.frame(e)]; return q || null; };
const place = (e, F, k, or = [0, -80]) => { const q = pt(e, F, k) || or; return [e.x + e.face * q[0], e.y + q[1]]; };
const inView = (e, F, m) => e.x > F.G.cam.x + m && e.x < F.G.cam.x + F.G.ww - m;
const ZB = { x: 0, y: 0, face: 1 };
const zap = (e, F, x, y, w, h, dmg, fromX) => { const lc = e.liveCycle; e.liveCycle = true; ZB.x = fromX; const r = F.strike(ZB, [x - fromX, y, w, h], dmg); e.liveCycle = lc; return r; };   // a box in the world that hurts him (from fromX, for the knock-back)
const SPAN = 63, BAND = 50, FALL = 5.2, FOOT = 34;            // over the wall: how far to either hand its hooks lie, and the fire; how fast that falls. And how far before it its talons come down
const COPE = 60;                       // how high the wall's merlons stand
const BLOWS = /^(climb|cry|dive|skim|away|near|inhale|breath|end|hang|pour|over|stalk|loom|mount|strike|rake|tail)$/;
const SAY = { stoop: 1.4, breath: 1.15, burn: 0.65, strafe: 1.1, loom: 1.15, strike: 1.25, rake: 1.4, drag: 0.95, tail: 1.2, board: 0.7 };   // of its attack

// the wall-walk: two tower tops, two timber hoardings, and (where the sky is high enough) perches above them
export function layout(W, F0) {
  const t1 = Math.round(W * 0.2), h1 = Math.round(W * 0.36), o = { tTop: F0 - 3, hY: F0 - 7, towers: [[t1, t1 + 7], [W - t1 - 8, W - t1 - 1]], hoard: [[h1, h1 + 8], [W - h1 - 9, W - h1 - 1]], high: [], perch: [] };
  if (F0 - 11 >= 6) { o.hiY = F0 - 11; o.high.push([(W >> 1) - 4, (W >> 1) + 3]); }
  if (F0 - 14 >= 6) { o.peY = F0 - 14; o.perch.push([h1 - 7, h1 - 2], [W - h1 + 1, W - h1 + 6]); }
  return o;
}

export default lean({
  area: 'ramparts', id: 'ramparts', name: 'The Rampart Wyvern', atlas: STONE, remains: true, tall: 172,
  hp: 235, atk: 7, def: 2, xp: 420, gold: [280, 460], w: 40, h: 90, fly: true, armour: true, touch: 0,
  weak: ['ice', 'stab'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W, L = layout(W, F0);
    for (const [a, b] of L.towers) { A.solid(a, L.tTop, b, F0 - 1); A.feat('feat0', a + 1, L.tTop); A.feat('feat5', b - 1, L.tTop); }
    for (const [a, b] of L.hoard) A.plat(a, b, L.hY);
    for (const [a, b] of L.high) { A.plat(a, b, L.hiY); A.feat('hang1', (a + b) >> 1, 2); }
    for (const [a, b] of L.perch) A.plat(a, b, L.peY);
    A.feat('feat1', L.towers[1][0] + 4, L.tTop); A.feat('feat2', L.hoard[0][0] + 2, F0); A.feat('feat4', L.hoard[1][1] - 2, F0);
    A.feat('feat3', (W >> 1) - 7, F0); A.feat('feat3', (W >> 1) + 7, F0); A.feat('feat2', W - 8, F0); A.feat('feat0', 7, F0);
    A.feat('hang0', L.hoard[0][0] + 4, 2); A.feat('hang0', L.hoard[1][0] + 4, 2);
  },

  init(e, F) {
    const G = F.G, T = F.TILE || TT; e.fl = e.y; e.ceil = 2 * T; e.lay = layout(round(G.rw / T), round(e.fl / T)); const [a, b] = e.lay.towers;
    // the three lengths of the walk, between the end walls and the towers: where it can stand, and lie
    e.spans = [[16, a[0] * T], [(a[1] + 1) * T, b[0] * T], [(b[1] + 1) * T, G.rw - 16]];
    e.ph = 1; e.st = 'asleep'; e.tm = 0; e.vx = e.vy = 0; e.face = -1; e.fires = []; e.runs = []; e.fx = []; e.last = ''; e.bag = []; e.bout = 0; e.cd = 20; e.burn = 0; e.behind = false; e.sink = 0; e.shade = e.gl = e.heat = e.crack = e.pourT = null; e.hold = 0; e.away = 0; e.wallT = 0; e.n = 0; e.cue = e.cueSafe = null;
    e.box = [e.x - 60, e.y - 60, 120, 58]; put(e, F, 'sleep'); F.need(AIR); F.need(LOOSE);
    if (G.save && G.save.bosses && G.save.bosses[e.area]) { e.remains = e.harmless = e.noBar = true; e.ph = 2; e.st = 'remains'; put(e, F, 'dead'); e.at = 99999; e.box = [e.x, -999, 1, 1]; }
  },

  hit(e, dmg, a, F) { if (e.remains || /^(asleep|intro|roar)$/.test(e.st) || e.behind) return false; void F; },

  think(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; return; }
    if (!F.an(e)) return;
    const p = F.p, G = F.G, P2 = e.ph === 2, sp = P2 ? 1.25 : 1, tm = ++e.tm; world(e, F); e.camX = e.gl ? e.gl.x : e.x;
    if (e.counterArt && !e.counterArt.cancelled && e.st !== 'wait') e.counterArt.cancelled = e.counterArt.age;
    if (e.ph === 1 && e.hp <= e.hpMax * 0.5 && /^(drift|wait)$/.test(e.st)) { e.ph = 2; e.bag = []; if (e.st === 'wait') { e.harmless = true; go(e, F, 'roar'); F.sfx('groan'); } else { e.then = 'roar'; fly(e, F, 'settle', e.anim); } setBox(e, F); return; }
    switch (e.st) {
      case 'asleep': e.harmless = true; if (tm % 38 === 20) fume(e, F); if (inView(e, F, 40) || tm > 240) { if (F.need(AIR)) go(e, F, 'intro', 'wake'); } break;
      case 'intro': if (is(F, e, 'eye')) F.sfx('tick'); if (e.at === at(F, e, 'eye') + 12) { F.sfx('groan'); F.shake(3); } if (F.done(e)) go(e, F, 'roar'); break;
      case 'roar': {   // it goes up on its haunches; and at half its life the hoardings take from it
        e.harmless = true; const c = at(F, e, 'cry'); if (e.at === c) { F.sfx('groan'); F.sfx('rise'); F.shake(10); } if (e.at > c && e.at < at(F, e, 'last') && e.at % 6 === 0) F.shake(4);
        if (P2 && e.at > c - 10 && tm % 3 === 0) for (const [a, b] of e.lay.hoard) coal(e, F.rnd(a * TT, (b + 1) * TT), e.lay.hY * TT - F.rnd(0, 12), F.rnd(-0.5, 0.5), -F.rnd(1, 2.4), 34, F.irnd(0, 2));
        if (P2 && e.at === c + 14) { e.burn = 1; F.sfx('candle'); F.shake(6); } if (is(F, e, 'drop')) { F.shake(8); F.sfx('thud'); dust(e, F, 60); }
        if (F.done(e)) { e.harmless = false; if (!e.woke) { e.woke = 1; e.bag = ['breath', 'loom', 'strafe', 'stoop']; } e.bout = P2 ? 0 : 1; e.cd = 14; go(e, F, 'wait', 'stand'); } break;
      }
      // ---------------------------------------------------------------- on the stones
      case 'wait': wait(e, F, P2); break;
      case 'turn': if (F.frame(e) > (F.an(e).key.half) && !e.fired) { e.fired = 1; e.face = -e.face; F.sfx('step'); } if (F.done(e)) rest(e, F, 3); break;
      case 'strike': strike(e, F, P2); break;
      case 'rake': rake(e, F, P2); break;
      case 'tail': tail(e, F, P2); break;
      case 'stuck':
        if (is(F, e, 'tug') || is(F, e, 'tug2')) { F.shake(2); F.sfx('step'); F.debris(e.x + e.face * 26, e.y - 2, 4, ROCK); }
        if (is(F, e, 'free')) { F.shake(5); F.sfx('hit'); F.debris(e.x + e.face * 26, e.y - 4, 10, ROCK); }
        if (F.done(e)) { if (!onWalk(e, e.x) || e.y < e.fl - 8) leap(e, F); else { e.bout = P2 ? 3 : 2; rest(e, F, 9); } } break;
      case 'land': if (is(F, e, 'touch')) { F.shake(5); F.sfx('land'); dust(e, F, 40); } if (F.done(e)) { if (e.then === 'roar') { e.then = null; e.harmless = true; go(e, F, 'roar'); F.sfx('groan'); } else rest(e, F, 6); } break;
      case 'leap': if (is(F, e, 'off')) { F.sfx('jump'); F.shake(4); dust(e, F, 60); } if (F.done(e)) { e.vy = -4.6; fly(e, F, 'drift', 'climb'); e.dur = P2 ? 34 : 46; e.side = 0; } break;
      case 'crash': if (e.at === 1) { const h = place(e, F, 'head'); burst(e, h[0] + e.face * 12, e.y); burst(e, h[0] - e.face * 34, e.y); }
        if (is(F, e, 'flat')) { F.shake(5); F.sfx('land'); burst(e, e.x, e.y); } if (e.at === 1) { F.shake(14); F.freeze(4); F.sfx('thud'); F.debris(e.x, e.y - 6, 12, ROCK); dust(e, F, 90); } if (F.done(e)) go(e, F, 'down'); break;
      case 'down': if (tm % 16 === 0) fume(e, F); if (tm > (P2 ? 62 : 74)) go(e, F, 'rise'); break;
      case 'rise': if (F.done(e)) { e.bout = P2 ? 2 : 1; rest(e, F, 8); } break;
      // ---------------------------------------------------------------- in the air
      case 'drift': drift(e, F, P2, sp); break;
      case 'settle': settle(e, F, sp); break;
      case 'climb': case 'cry': case 'dive': case 'skim': case 'away': stoop(e, F, P2, sp); break;
      case 'near': case 'inhale': case 'breath': breath(e, F, P2, sp); break;
      case 'end': case 'hang': case 'pour': strafe(e, F, P2, sp); break;
      case 'choke': e.vx *= 0.94; e.x += e.vx; if (e.at % 3 === 0) spit(e, F); if (F.done(e)) { e.vy = -0.6; fly(e, F, 'fall', 'keel'); } break;
      case 'fall': tumble(e, F, () => go(e, F, 'crash')); break;
      case 'over': case 'stalk': case 'loom': case 'slip': case 'mount': overWall(e, F, P2, sp); break;
    }
    if (!e.behind) { e.x = F.clamp(e.x, 70, G.rw - 70); if (/^(settle|drift|near|inhale|breath|climb|cry|away|end|hang|pour)$/.test(e.st)) lift(e, F); } mark(e, F);
    setBox(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    sy += e.sink; const cx = e.x - sx, cy = e.y + e.sink - sy, v = e.counterArt && F.displayFrame(e), an = (v && v.track) || F.an(e), i = v && v.i !== undefined ? v.i : F.frame(e), f = e.face < 0, t = F.G.tick || e.t || 0;   // the camera
    if (e.outline) { if (an && an.frames[i]) F.drawFrame(ctx, e, an.frames[i], sx, sy, f); return; }   // (the crimson rim of a warning is laid by drawing it four times over: itself, and nothing that hangs about it)
    const kit = (n, x, y, flip = false, c = ctx) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(c, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    const whole = (c, m, k, g) => { if (m) for (const n of [m.frames[k], ...((m.more && m.more[k]) || [])]) if (n) F.drawFrame(c, e, n, sx, sy, g); };
    if (e.shade) kit('shade_' + e.shade.k, e.shade.x, e.shade.y);
    if (e.heat) kit('heat_' + e.heat.k, e.heat.x, e.fl);
    if (e.burn) for (const [a, b] of e.lay.hoard) for (let x = a * TT + 16, j = 0; x <= (b + 1) * TT - 8; x += 28, j++) kit((j & 1 ? 'blazeA_' : 'blazeB_') + (((t >> 2) + j * 3) & 3), x, e.lay.hY * TT + 4, (j & 2) > 0);
    for (const q of e.fires) kit((q.t < 9 || q.t > q.life - 22 ? 'low_' : q.k & 1 ? 'burnA_' : 'burnB_') + (((q.t >> 2) + q.k) & 3), q.x, q.y + 2, (q.k & 2) > 0);
    if (e.behind) {   // it is behind the wall: all that stands before it is cut out of it, on a sheet of its own
      const c = sheet(), x0 = round((e.gl ? e.gl.x : e.x) - 260), X = x0 - round(cx), Y = -round(cy), G = F.G;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, SW, SH); c.setTransform(1, 0, 0, 1, -X, -Y);
      if (e.gl) kit('glow_' + min(3, e.gl.k) + ((t >> 3) & 1), e.gl.x, e.fl, false, c);
      if (e.st === 'loom' || e.st === 'slip') { whole(c, clipOf(e, F, e.anim.replace(/F$/, 'B')), i, f); whole(c, an, i, f); } else if (e.st !== 'stalk') whole(c, an, i, f);
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-out'; for (const k of ['back', 'tiles']) layerBit(c, G.art, k, x0, 0, SW, SH, x0, 0); c.globalCompositeOperation = 'source-over';
      ctx.drawImage(c.canvas, X, Y);
      if (e.st === 'loom' || e.st === 'slip') { whole(ctx, an, i, f); }   // (its painter has cut off what of it hangs lower than the crowns of the wall, but for the hands)
    } else whole(ctx, an, i, f);
    if (e.crack) kit('crack_' + (e.crack.t < 1 ? 0 : e.crack.t < 26 ? 1 : 2), e.crack.x, e.crack.y + 1, e.crack.f);
    if (e.pourT) { const q = e.pourT; drawFall(ctx, q.x, q.y, e.fl, BAND, q.t, FALL, q.off, cx, cy, t); }
    const J = (F.G.foeShots || []).filter((s) => s.from === e && !s.dead && s.jet !== undefined); if (J.length && !e.fan) { const g = J.map((s) => ({ x: s.x, y: s.y, t: s.t, n: s.jet })), [ox, oy] = e.jo || [e.x, e.y]; if (e.lips && e.lips[0][2] === e.st && e.tm - e.lipT < 3) { const m = place(e, F, 'mouth'); for (const q of e.lips) g.push({ x: m[0] + (q[1] - e.jo[0]), y: m[1], t: 0, n: q[0] + 1 }); }
      g.sort((a, b) => a.n - b.n); drawJet(ctx, g, 46, cx, cy, ox, oy + 40, e.jf || e.face, t); }
    if (e.st === 'loom' && e.at >= 12 && e.at < at(F, e, 'last')) for (const s of [-1, 1]) glint(ctx, e.x + s * SPAN - cx, e.fl - COPE - 14 - cy, t);
    if (e.st === 'hang') { const m = place(e, F, 'head'); glint(ctx, m[0] - cx, m[1] - 34 - cy, t); }
    for (const q of e.fx) kit(q.k === 'burst' ? 'burst_' + min(5, floor((q.t / q.life) * 6)) : q.k === 'smoke' ? 'smoke_' + min(5, floor((q.t / q.life) * 6)) : q.k === 'fume' ? 'fume_' + min(4, floor((q.t / q.life) * 5)) : 'coal_' + max(0, min(q.r, floor((q.life - q.t) / 6))), q.x, q.y, q.f);
  },

  die(e, F) {
    quiet(e, F); e.camX = null; e.burn = 0; e.harmless = true; e.st = 'dying'; e.tm = 0; e.ph = 2; F.shake(10); F.sfx('groan');
    const up = e.behind || SKY.test(e.anim) || e.y < e.fl - 8 || !onWalk(e, e.x); if (e.behind) { e.behind = false; e.y = min(e.y + e.sink, e.fl - COPE); e.sink = 0; } e.gl = null; e.vx = 0; e.vy = 0;
    if (up) { if (SKY.test(e.anim) && !/^(loom|slip)/.test(e.anim)) swap(e, F, 'reel'); else put(e, F, 'reel'); e.dy = 'reel'; } else { put(e, F, 'die'); e.dy = 'die'; }
    return true;
  },
  // out of the sky: it reels, folds up and falls, to where there is room for it to lie. On the stones: it goes down on its fists, and then its chin. Then the fire goes out of it
  dieThink(e, F) {
    if (!F.an(e)) { e.at = 0; return; }
    const tm = ++e.tm; world(e, F); setBox(e, F);
    if (e.dy === 'reel') { const d = bed(e) - e.x; e.x += F.clamp(d, -3, 3) + sin(tm * 0.9) * 1.2; e.y += sin(tm * 0.31) * 0.6; if (tm % 5 === 0) spit(e, F); if (tm > 44 && abs(bed(e) - e.x) < 60) { e.dy = 'fall'; e.vy = -1; swap(e, F, 'keel'); F.sfx('groan'); } return; }
    if (e.dy === 'fall') { if (e.anim !== 'fall' && F.done(e)) swap(e, F, 'fall'); e.vy = min(9, e.vy + 0.45); e.y += e.vy; e.x += F.clamp(bed(e) - e.x, -1.4, 1.4); if (tm % 4 === 0) smoke(e, F, e.x - e.face * 20, e.y - 90); if (e.y >= e.fl - CHIN) { e.y = e.fl; e.dy = 'crash'; put(e, F, 'crash'); { const h = place(e, F, 'head'); burst(e, h[0] + e.face * 12, e.y); burst(e, h[0] - e.face * 34, e.y); } F.shake(18); F.freeze(6); F.sfx('thud'); F.debris(e.x, e.y - 6, 18, ROCK); dust(e, F, 110); } return; }
    if (e.dy === 'die') { if (is(F, e, 'flat')) { F.shake(14); F.sfx('thud'); dust(e, F, 90); } }
    if (e.dy !== 'dead') { if (F.done(e)) { e.dy = 'dead'; put(e, F, 'dead'); e.tm = 0; F.sfx('gasp'); } return; }
    if (tm < 96 && tm % 12 === 0) fume(e, F); if (tm < 90 && tm % 7 === 0) { const [x, y] = place(e, F, 'breast'); coal(e, x + F.rnd(-40, 60), y - F.rnd(0, 14), F.rnd(-0.4, 0.4), -F.rnd(0.6, 1.6), 40, F.irnd(0, 2)); }
    if (is(F, e, 'out')) { F.sfx('candle'); smoke(e, F, ...place(e, F, 'mouth')); }
    if (F.done(e)) { e.at = 99999; if (tm > 170) { e.box = [e.x, -999, 1, 1]; e.st = 'remains'; e.fx.length = 0; e.remains = e.noBar = e.harmless = true; } }   // (never gone: it lies there from now on)
  },
}, { atk: (e) => BLOWS.test(e.st) && !e.done, reel: (e) => /^(choke|crash|down|stuck)$/.test(e.st) || e.done > 0, hug: 0.09, hugN: 150, dmg: 0.12, open: 58, floor: (e) => e.fl, glint: (e) => [e.x + (e.hd ? e.hd[0] * e.face : 0), e.y + (e.hd ? e.hd[1] : -150) - 30] });

// ---------------------------------------------------------------- helpers
const ROCK = ['#24223f', '#4c4f76', '#8f98b5'], HOSE = 60, SW = 520, SH = 400;
let cut = null; const sheet = () => { if (!cut) { const c = document.createElement('canvas'); c.width = SW; c.height = SH; cut = c.getContext('2d'); cut.imageSmoothingEnabled = false; } return cut; };   // (one, kept)
function put(e, F, clip) { e.atlas = THIRD.test(clip) ? LOOSE : SKY.test(clip) ? AIR : STONE; F.anim(e, clip, true); }
const clipOf = (e, F, n) => { const a = e.anim; e.anim = n; const m = F.an(e); e.anim = a; return m; };
function go(e, F, st, clip = st) { e.st = st; e.tm = 0; e.fired = 0; e.done = 0; e.hitOnce = false; e.vx = 0; put(e, F, clip); }
// from one movement of the air into another: the breast stays where it was, whatever its pictures are measured from
function swap(e, F, clip) { if (e.anim === clip) return; const a = pt(e, F, 'breast'); put(e, F, clip); const b = pt(e, F, 'breast'); if (a && b) { e.x += e.face * (a[0] - b[0]); e.y += a[1] - b[1]; } }
function fly(e, F, st, clip = st) { e.st = st; e.tm = 0; e.fired = 0; e.done = 0; e.hitOnce = false; swap(e, F, clip); }
function rest(e, F, n) { go(e, F, 'wait', 'stand'); e.cd = n; }
function leap(e, F) { go(e, F, 'leap'); F.sfx('step'); }
const spanOf = (e, x) => { let s = e.spans[1]; for (const q of e.spans) if (x >= q[0] && x < q[1]) s = q; return s; };
const stand = (s) => [s[0] + (s[0] < 20 ? 150 : 96), s[1] - 96 - (s[1] - s[0] < 400 ? 0 : 0)].map((v, i, a) => (a[0] > a[1] ? (s[0] + s[1]) / 2 : v));   // where its feet may be in a length of the walk, and all of it on stone
const onWalk = (e, x) => e.spans.some((s) => x > s[0] + 60 && x < s[1] - 60);
const bed = (e) => { const s = spanOf(e, e.x), f = e.face, w = s[1] - s[0], lo = s[0] + (f > 0 ? 180 : 170), hi = s[1] - (f > 0 ? 170 : 180); return lo > hi ? (s[0] + s[1]) / 2 : min(hi, max(lo, e.x + 0 * w)); };
const dmgOf = (e, F, k) => Math.ceil(F.st(e).atk * SAY[k]);
// (the star of a warning sits on what will strike, wherever that is by now)
function mark(e, F) { if (e.tg && e.tgK) { const q = pt(e, F, e.tgK); if (q) e.tg.tip = [q[0] - 7, q[1] - 7, 14, 14]; } }
function setBox(e, F) {
  const f = e.face, a = e.anim; e.hd = pt(e, F, 'head');
  if (e.behind && e.st !== 'loom') e.box = [e.x, -999, 1, 1];
  else if (e.st === 'loom') { const h = pt(e, F, 'head') || [0, -120]; e.box = h[1] > -COPE ? [e.x, -999, 1, 1] : [e.x + f * h[0] - 26, e.y + h[1] - 20, 52, min(74, -COPE + 24 - h[1])]; }
  else if (/^(fly|wheel|dive|talons)$/.test(a)) e.box = [e.x - 62 + f * 24, e.y - 106, 124, 64];
  else if (/^(down|crash|dead|sleep)$/.test(a)) e.box = [e.x - 78 + f * 40, e.y - 48, 156, 46];
  else if (a === 'strike' && e.at >= at(F, e, 'out') && e.at < at(F, e, 'end') + 9) e.box = [e.x + (f > 0 ? -10 : -176), e.y - 100, 186, 92];
  else if (/^(hang|pour|mute|skim)$/.test(a)) { const b = pt(e, F, 'breast') || [0, -110], h = pt(e, F, 'head') || [60, -90], x0 = min(b[0] - 34, h[0] - 20), x1 = max(b[0] + 30, h[0] + 24), y0 = min(b[1] - 44, h[1] - 18), y1 = a === 'skim' ? -8 : max(b[1] + 34, h[1] + 24); e.box = [e.x + (f > 0 ? x0 : -x1), e.y + y0, x1 - x0, y1 - y0]; }   // (its head let right down before it: that is what he is to strike)
  else e.box = [e.x - 40 + f * 22, e.y - 116, 80, 108];
}
function world(e, F) {
  const p = F.p;
  for (const q of e.fires) { q.t++; if (q.t > 10 && q.t < q.life - 16 && q.t % 2 === 0) zap(e, F, q.x - 14, q.y - 18, 28, 18, dmgOf(e, F, 'burn'), q.x); } e.fires = e.fires.filter((q) => q.t < q.life);
  for (const q of e.runs) if (++q.t % 2 === 0) { q.x += q.d * 22; q.n--; if (q.x < 24 || q.x > F.G.rw - 24 || !takes(e, F, q.x)) q.n = 0; else burnAt(e, F, q.x, e.fl, e.ph === 2 ? 150 : 110); } if (e.runs.length) e.runs = e.runs.filter((q) => q.n > 0);   // (fire running along the stones from where it was poured)
  for (const q of e.fx) { q.t++; q.x += q.vx; q.y += q.vy; } e.fx = e.fx.filter((q) => q.t < q.life);
  if (e.crack && e.st !== 'stuck' && ++e.crack.t > 64) e.crack = null;
  if (e.pourT) { const q = e.pourT; q.t++; if (e.st === 'loom' && e.at < at(F, e, 'last') + 5) { const [x, y] = place(e, F, 'mouth'); q.x = x; q.y = y + 2; } else if (++q.off * FALL > e.fl - q.y + 52) e.pourT = null; }
  if (e.fan && !(F.G.foeShots || []).some((s) => s.from === e && !s.dead && s.jet !== undefined)) e.fan = 0;
  // the burning hoardings: no standing on them, no passing through the flames
  if (e.burn) for (const [a, b] of e.lay.hoard) { const m = (a + b + 1) * 8; zap(e, F, a * TT, e.lay.hY * TT - 18, (b - a + 1) * TT, 22, dmgOf(e, F, 'board'), p.x < m ? m + 40 : m - 40); }
}
function burnAt(e, F, x, y, life = e.ph === 2 ? 330 : 200) { for (const q of e.fires) if (abs(q.x - x) < 20 && q.y === y) { q.t = min(max(q.t, 10), 24); q.life = max(q.life, life); return; } if (e.fires.length > 70) return; e.fires.push({ x, y, t: 0, life, k: e.nf = ((e.nf || 0) + 1) & 3 }); }
function coal(e, x, y, vx, vy, life, r = 1) { if (e.fx.length < 70) e.fx.push({ k: 'coal', r, x, y, vx, vy, t: 0, life }); }
function smoke(e, F, x, y) { if (e.fx.length < 70) e.fx.push({ k: 'smoke', x, y, vx: F.rnd(-0.3, 0.3), vy: -F.rnd(0.4, 0.9), t: 0, life: 48, f: F.rnd(0, 1) < 0.5 }); }
function fume(e, F) { const [x, y] = place(e, F, 'mouth'); e.fx.push({ k: 'fume', x: x - e.face * 3, y: y - 8, vx: 0, vy: -0.25, t: 0, life: 46, f: e.face < 0 }); }
// (stone dust, flung out both ways from a place it has struck)
function burst(e, x, y) { if (e.fx.length < 70) e.fx.push({ k: 'burst', x, y, vx: 0, vy: 0, t: 0, life: 24, f: e.face < 0 }); }
function dust(e, F, w) { for (const k of [-1, -0.4, 0.4, 1]) F.spawnFx('dust', e.x + k * w, e.y - 2); }
function spit(e, F) { const [x, y] = place(e, F, 'mouth'); for (let k = 0; k < 4; k++) coal(e, x, y, F.rnd(-2, 2), -F.rnd(0.5, 2.4), F.irnd(16, 30), F.irnd(0, 2)); smoke(e, F, x, y - 6); }
function quiet(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; e.shade = e.heat = null; e.cue = e.cueSafe = null; e.fan = 0; if (e.pourT) e.pourT.off = e.pourT.off || 1; }
function glint(ctx, x, y, t) { const k = (t >> 3) & 1 ? 3 : 2; x = round(x); y = round(y); ctx.fillStyle = ['#fff3a8', '#ffc23c', '#f47a18'][(t >> 3) % 3]; ctx.fillRect(x - 1, y - 2 * k, 2, 4 * k); ctx.fillRect(x - 2 * k, y - 1, 4 * k, 2); ctx.fillStyle = '#fff3a8'; ctx.fillRect(x - 1, y - 1, 2, 2); }   // (strike here: as `lean` marks an opening)
// in the air: toward a place, gathering way and losing it
function glide(e, F, tx, ty, sp, a = 0.18) { const dx = tx - e.x, dy = ty - e.y; e.togo = abs(dx); e.vx = F.clamp(e.vx + sign(dx) * min(a, abs(dx) * 0.02), -sp, sp); e.vy = F.clamp(e.vy + sign(dy) * min(a, abs(dy) * 0.02), -sp, sp); if (abs(dx) < 10) e.vx *= 0.84; if (abs(dy) < 10) e.vy *= 0.84; e.x += e.vx; e.y = min(e.y + e.vy, e.fl); return hypot(dx, dy); }
// which of its movements it goes by: along with its wings laid back, or hung on them; and it comes about in the air by a movement of its own
// (a little way back it goes as it is, facing him)
function wings(e, F, look) {
  if (e.anim === 'wheel' || e.anim === 'about') { if (F.frame(e) > F.an(e).key.half && !e.fired) { e.fired = 1; e.face = -e.face; } if (F.done(e)) { e.fired = 0; swap(e, F, e.anim === 'wheel' ? 'fly' : 'hover'); } return; }
  const way = abs(e.vx) > 1.5 && (e.togo > 84 || sign(e.vx) === e.face) ? sign(e.vx) : look;
  if (way && way !== e.face) { e.fired = 0; swap(e, F, e.anim === 'fly' ? 'wheel' : 'about'); return; }
  if (e.anim === 'climb' ? e.vy > -1.4 : e.anim !== 'fly' && e.anim !== 'hover') swap(e, F, 'hover'); if (e.anim === 'hover' && e.vx * e.face > 2.2) swap(e, F, 'fly'); else if (e.anim === 'fly' && abs(e.vx) < 1.3) swap(e, F, 'hover');
}
const look = (e, F) => sign(F.dx(e)) || e.face;
const hung = (e, F) => e.anim === 'hover' && e.face === look(e, F);

// ---------------------------------------------------------------- in the air, between its moves
const PACK = ['stoop', 'breath', 'loom', 'strafe'];
function drift(e, F, P2, sp) {
  const p = F.p, G = F.G, tm = e.tm; if (!e.side) e.side = p.x < e.x ? 1 : -1; const near = e.openT > 0;
  const ty = F.clamp(p.y - 12, e.ceil + 190, e.fl - 10); glide(e, F, F.clamp(p.x + e.side * (near ? 84 : 160), 130, G.rw - 130), ty, 2.6 * sp); wings(e, F, look(e, F));
  e.wallT = p.onGround && abs(p.y - e.fl) < 20 && (p.x < 150 || p.x > G.rw - 150) ? e.wallT + 1 : 0;
  if (tm < (e.dur || 50) / sp || e.anim === 'wheel' || e.anim === 'about') return;
  const high = p.y < e.fl - 60; if (!e.bag.length) { e.bag = PACK.slice(); for (let i = 3; i > 0; i--) { const j = F.irnd(0, i); [e.bag[i], e.bag[j]] = [e.bag[j], e.bag[i]]; } if (e.bag[0] === e.last) e.bag.push(e.bag.shift()); }
  let k = e.bag.find((q) => !high || q === 'stoop' || q === 'breath') || 'stoop'; if (e.wallT > 180 && e.last !== 'strafe') k = 'strafe'; if (e.force) k = e.force; e.bag = e.bag.filter((q) => q !== k); e.last = k; e.n = 0; e.vy *= 0.5;
  if (k === 'stoop') { e.mk = null; e.side = p.x > G.rw - 330 ? -1 : p.x < 330 ? 1 : e.side; fly(e, F, 'climb', 'climb'); }
  else if (k === 'breath') { e.side = p.x > G.rw - 260 ? -1 : p.x < 260 ? 1 : e.side; fly(e, F, 'near', e.anim); }
  else if (k === 'loom') { e.lx = wallAt(e, p.x); fly(e, F, 'over', e.anim); }
  else { e.side = p.x < G.rw / 2 ? -1 : 1; fly(e, F, 'end', e.anim); }
}
// a wing beaten down throws it up: no tip of it goes through the stones (how far each picture's wings hang below it)
const BD = [0, 0, 0, 24, 44, 12], DOWN = { hover: BD, inhale: BD, breath: BD, back: BD, about: [0, 0, 24, 44], climb: [0, 0, 0, 38, 50, 16], fly: [0, 0, 0, 0, 26], wheel: [0, 0, 0, 26] };
function lift(e, F) { const y0 = e.fl - ((DOWN[e.anim] && DOWN[e.anim][F.frame(e)]) || 0); if (e.y > y0) { e.y = max(y0, e.y - 5); e.vy = min(e.vy, 0); } }
// down onto the length of the walk that he is on, a neck's length off him
function settle(e, F, sp) {
  const p = F.p, s = spanOf(e, p.x), [lo, hi] = stand(s); if (e.tm === 1) e.side = p.x < e.x ? 1 : -1; const tx = F.clamp(p.x + e.side * 130, lo, hi), far = abs(tx - e.x) > 40 && e.tm < 150;
  glide(e, F, tx, far ? min(e.fl - 14, e.lay.tTop * TT - (onWalk(e, e.x) ? -30 : 20)) : e.fl + 6, 2.9 * sp, 0.22); wings(e, F, look(e, F));
  if (!far && e.y >= e.fl - 1 && (hung(e, F) || e.tm > 220) && onWalk(e, e.x)) { e.y = e.fl; e.vy = 0; go(e, F, 'land'); if (!e.then) e.bout = 3; }
}

// ---------------------------------------------------------------- on the stones
function wait(e, F, P2) {
  const p = F.p, dx = F.dx(e), d = abs(dx), ahead = dx * e.face > 0, s = spanOf(e, e.x), [lo, hi] = stand(s), here = p.x > s[0] - 130 && p.x < s[1] + 130, low = p.y > e.fl - 70; if (e.cd > 0) e.cd--;
  if (e.counterArt && !e.counterArt.cancelled) { if (e.anim !== 'stand') put(e, F, 'stand'); return; }   // (the screen is up: it starts nothing)
  e.away = here && low ? 0 : e.away + 1; if (e.force === 'air' || e.away > 40 || (e.bout <= 0 && e.cd <= 0)) { e.away = 0; leap(e, F); return; }
  if (e.wt > 260) { e.wt = 0; leap(e, F); return; } e.wt = (e.wt || 0) + 1;
  if (!ahead) { if (e.cd <= 0 && d > 46 && d < 196 && low && p.y > e.fl - 40 && e.lastB !== 'tail') { blowOf(e, F, 'tail'); return; } if (e.cd <= 4 || d < 40) go(e, F, 'turn'); return; }
  if (e.anim === 'step') { e.x = F.clamp(e.x - e.face * 1.48, lo, hi); if (d > 96 || e.x === lo || e.x === hi || e.tm > 60) put(e, F, 'stand'); else return; }
  if (e.cd <= 0 && inView(e, F, 20)) {
    if (d < 62 && e.x > lo + 4 && e.x < hi - 4 && !e.stepped) { e.stepped = 1; put(e, F, 'step'); e.tm = 0; return; }
    if (d < 176) { const k = d > 128 ? 'strike' : d < 84 ? 'rake' : e.lastB === 'strike' ? 'rake' : e.lastB === 'rake' ? 'strike' : F.rnd(0, 1) < 0.5 ? 'strike' : 'rake'; blowOf(e, F, k); return; }
  }
  const tx = F.clamp(p.x - e.face * 120, lo, hi), go1 = (tx - e.x) * e.face > 14 && d > 130;
  if (go1) { if (e.anim !== 'walk') put(e, F, 'walk'); e.x += e.face * 1.23; if (e.at % 12 === 1) F.sfx('step'); } else { if (e.anim === 'walk') put(e, F, 'stand'); if (d > 176 && e.cd <= 0) { e.away += 1; } }
}
function blowOf(e, F, k) { e.lastB = k; e.wt = 0; e.stepped = 0; e.bout--; go(e, F, k); F.sfx(k === 'rake' ? 'groan' : 'step'); F.telegraph(e, k === 'rake' ? 'heavy' : 'glint', k === 'rake' ? 34 : 26, { hold: false }); e.tgK = k === 'rake' ? 'wristN' : k === 'tail' ? 'barb' : 'mouth'; mark(e, F); }
const hits = (e, F, b, k) => { if (!e.hitOnce && F.strike(e, b, dmgOf(e, F, k))) e.hitOnce = true; };
function strike(e, F, P2) {
  const g = at(F, e, 'go'), o = at(F, e, 'out'), u = at(F, e, 'full'), n = at(F, e, 'end'); if (e.at === g) { F.sfx('swingHeavy'); F.shake(3); }
  if (e.at >= g + 1 && e.at < n + 1) hits(e, F, e.at < o ? [92, -98, 60, 48] : e.at < u ? [116, -76, 56, 40] : [118, -76, 66, 40], 'strike');
  if (e.at === n) e.done = 1; if (F.done(e)) rest(e, F, P2 ? 7 : 13);
}
function rake(e, F, P2) {
  const g = at(F, e, 'go'), h = at(F, e, 'hit'), d = at(F, e, 'drag'), m = at(F, e, 'home'); if (e.at === g) F.sfx('swingHeavy'); if (e.at === h) { burst(e, e.x + e.face * 100, e.y); F.shake(9); F.sfx('thud'); F.freeze(2); F.debris(e.x + e.face * 108, e.y - 3, 9, ROCK); F.spawnFx('dust', e.x + e.face * 108, e.y - 2); e.hitOnce = false; }
  if (e.at === d) { e.hitOnce = false; F.sfx('grind'); } if (e.at > d && e.at < m && e.at % 2 === 0) F.debris(e.x + e.face * (place(e, F, 'wristN')[0] - e.x) * e.face + e.face * 16, e.y - 3, 1, ROCK);
  if (e.at >= g + 1 && e.at < h) hits(e, F, [78, -128, 50, 84], 'rake'); else if (e.at >= h && e.at < h + 4) hits(e, F, [78, -74, 50, 74], 'rake');
  else if (e.at >= d && e.at < m + 2) { const w = pt(e, F, 'wristN') || [70, 0]; hits(e, F, [w[0] - 8, -26, 40, 26], 'drag'); }
  if (e.at === m + 2) e.done = 1; if (F.done(e)) rest(e, F, P2 ? 8 : 15);
}
function tail(e, F, P2) {
  const g = at(F, e, 'go'), o = at(F, e, 'out'), n = at(F, e, 'end'); if (e.at === g) { F.sfx('swingHeavy'); F.shake(3); } if (e.at === o) { F.spawnFx('dust', e.x - e.face * 190, e.y - 2); F.spawnFx('dust', e.x - e.face * 120, e.y - 2); }
  if (e.at >= o && e.at < n) hits(e, F, [-214, -30, 164, 30], 'tail');
  if (e.at === n) e.done = 1; if (F.done(e)) rest(e, F, P2 ? 7 : 12);
}

// ---------------------------------------------------------------- the Stoop
function stoop(e, F, P2, sp) {
  const p = F.p, G = F.G, tm = e.tm, top = F.clamp((e.mk ? e.mk.y : F.floorAt(p.x, p.y - 20, G.rh, false) ?? e.fl) - 80, e.ceil + 120, e.fl - 80);
  if (e.st === 'climb') { glide(e, F, F.clamp(p.x + e.side * 124, 110, G.rw - 110), top, 4.2 * sp, 0.32); if (e.anim !== 'climb' || e.vy > -1) wings(e, F, look(e, F)); if ((abs(e.y - top) < 14 && hung(e, F) && tm > 30) || tm > 110) { e.face = look(e, F); fly(e, F, 'cry'); F.sfx('groan'); F.sfx('rise'); F.shake(4); e.vx = e.vy = 0; const g = F.floorAt(p.x, p.y - 20, G.rh, false) ?? e.fl; e.mk = { x: F.clamp(p.x, 60, G.rw - 60), y: g }; F.rune(e.mk.x, g, round(30 + abs(e.mk.y - e.y) / 5), { w: 60 }); e.shade = { ...e.mk, k: 0 }; } return; }
  if (e.st === 'cry') { e.shade.k = min(2, floor(tm / 11)); if (tm >= 32) { fly(e, F, 'dive'); F.sfx('swingHeavy'); const tx = e.mk.x - e.face * FOOT, ty = e.mk.y - 22, d = hypot(tx - e.x, ty - e.y) || 1, v = 6.2 * sp; e.vx = ((tx - e.x) / d) * v; e.vy = max(1.6, ((ty - e.y) / d) * v); } return; }
  if (e.st === 'dive') {
    e.x += e.vx; e.y += e.vy; const left = e.mk.y - e.y; e.shade.k = left > 60 ? 3 : 4; if (e.anim === 'dive' && left < 66) { swap(e, F, 'talons'); e.vx = F.clamp((e.mk.x - e.face * FOOT - e.x) / 10, -9, 9); e.vy = F.clamp((e.mk.y - e.y) / 10, 2.5, 9); }   // (the legs swung through, and down upon the mark)
    if (e.anim !== 'dive' || F.frame(e) > 0) { const q = e.anim === 'talons' && F.frame(e) > 0 && pt(e, F, 'footN'), h = pt(e, F, 'head') || [70, -30]; hits(e, F, q ? [q[0] - 24, q[1] - 42, 60, 50] : [h[0] - 12, h[1] - 14, 36, 34], 'stoop'); }
    if (e.y >= e.mk.y - 3 || tm > 90) {
      e.shade = null; const twice = P2 && !e.n; if (twice) { put(e, F, 'skim'); e.y = e.mk.y; e.st = 'skim'; e.tm = 0; burst(e, e.x + e.face * FOOT, e.y); e.vx = e.face * 5.2 * sp; e.vy = 0; F.shake(5); F.sfx('dash'); F.debris(e.x + e.face * 24, e.mk.y - 4, 8, ROCK); return; }
      e.y = e.mk.y; e.vy = 0; F.shake(13); F.freeze(4); F.sfx('thud'); F.debris(e.x + e.face * 26, e.y - 4, 14, ROCK); dust(e, F, 60); burst(e, e.mk.x, e.y); go(e, F, 'stuck'); { const a = pt(e, F, 'footN') || [FOOT - 8, 0], b = pt(e, F, 'footF') || [FOOT + 8, 0]; e.crack = { x: round(e.x + e.face * (a[0] + b[0]) / 2), y: e.y, t: 0, f: e.face < 0 }; }
    } return;
  }
  if (e.st === 'skim') { e.x += e.vx; const g = F.floorAt(e.x + e.face * 30, e.y - 60, G.rh, false); if (g !== null && e.y > g) e.y = g; { const q = pt(e, F, 'footN') || [20, 0]; hits(e, F, [q[0] - 28, -46, 70, 46], 'stoop'); } if (tm % 10 === 5) burst(e, e.x + e.face * 12, e.y); if (tm % 3 === 0) { coal(e, e.x + e.face * 40, e.y - 3, -e.face * F.rnd(1, 2), -F.rnd(0.5, 1.6), 18, 1); F.debris(e.x + e.face * 38, e.y - 2, 1, ROCK); } if (tm > 30 || e.x < 90 || e.x > G.rw - 90) { fly(e, F, 'away', 'climb'); e.vy = -3.6; } return; }
  // up out of it, and about, and at him again
  e.x += e.vx; e.vx *= 0.95; e.y += e.vy; if (tm > 26 || e.y < e.fl - 120) { e.n = 1; e.mk = null; e.side = -e.face; if (p.x + e.side * 124 < 110 || p.x + e.side * 124 > G.rw - 110) e.side = -e.side; fly(e, F, 'climb', 'climb'); }
}

// ---------------------------------------------------------------- the Breath: from its own feet outward
function gout(e, F, x, y, vx, vy, jet, k, life = HOSE, end) {
  const lc = e.liveCycle; e.liveCycle = lc || e.at > 1; e.jo = [x, y]; e.jf = e.face; if (e.lipT !== e.tm) { e.lipT = e.tm; e.lips = []; } e.lips.push([jet, x, e.st]);   // (one spray of sparks at its mouth as it opens, not one a gout)
  const s = F.shoot(e, { atlas: LOOSE, x, y, vx, vy, r: 7, dmg: dmgOf(e, F, k), life, own: true, ghost: true, pierce: true, jet, draw: () => {}, think: end }); e.liveCycle = lc; return s;
}
const lands = (e, life) => (s, F) => { if (s.laid) return; if (F.solid(s.x, s.y - 4)) { s.dead = true; return; } const g = F.floorAt(s.x, s.y - 8, s.y + 8, false); if (g !== null && s.t > 6) { s.laid = 1; s.y = g - 3; s.vx *= 0.35; s.vy = 0; s.life = min(s.life, s.t + 7); burnAt(e, F, round(s.x / 8) * 8, g, life); } };
function breath(e, F, P2, sp) {
  const p = F.p, G = F.G, tm = e.tm, hy = F.clamp(p.y - 26, e.ceil + 150, e.fl - 26);
  if (e.st === 'near') { glide(e, F, F.clamp(p.x + e.side * 128, 130, G.rw - 130), hy, 3 * sp, 0.24); wings(e, F, look(e, F)); if ((tm > 34 && hung(e, F) && abs(e.y - hy) < 26 && inView(e, F, 24)) || tm > 130) { e.face = look(e, F); fly(e, F, 'inhale'); F.sfx('cast'); F.sfx('groan'); e.vx *= 0.3; e.vy = 0; } return; }
  if (e.st === 'inhale') { e.vx *= 0.9; e.x += e.vx; if (tm % 4 === 0) { const [x, y] = place(e, F, 'mouth'); coal(e, x + e.face * F.rnd(10, 30), y + F.rnd(-14, 14), -e.face * 1.2, 0, 14, 0); } if (F.done(e)) { fly(e, F, 'breath'); F.sfx('shot'); F.shake(5); e.pass = 0; } return; }
  const q = min(1, (tm - 1) / 63), f = e.pass ? 1 - q : q, ang = ((74 - f * 52) * PI) / 180;
  if (tm <= 64 && tm % 2 === 1) { const [x, y] = place(e, F, 'mouth'); gout(e, F, x, y, cos(ang) * e.face * 5.2, sin(ang) * 5.2, (e.pass * 40) + (tm >> 1), 'breath', HOSE + 20, lands(e)); }
  if (tm % 8 === 0) F.sfx(tm % 16 ? 'swing' : 'candle');
  if (tm >= 64 && P2 && !e.pass) { e.pass = 1; fly(e, F, 'breath', 'back'); e.pass = 1; return; }
  if (tm >= 64 && !e.done) { e.done = 1; swap(e, F, 'hover'); } if (tm > 84) { e.then = null; fly(e, F, 'settle', 'hover'); }
}

// ---------------------------------------------------------------- the Strafe: the whole wall-walk set alight, or the fire put back down its throat
// (it holds its breath as it goes over a tower's top or a hoarding: nothing is let go that would pass through a man stood up there, and the stones under the planks do not take)
const spares = (e, x, y, vx, vy) => { const L = e.lay; for (let k = 0; k <= 13; k++) { const X = x + vx * k, Y = y + vy * k; for (const [M, t] of [[L.towers, L.tTop * TT], [L.hoard, L.hY * TT]]) for (const [a, b] of M) if (X > a * TT - 16 && X < (b + 1) * TT + 16 && Y < t + 4 && Y > t - 70) return true; } return false; };
const upAt = (e, x) => { const c = floor(x / TT), L = e.lay; for (const [a, b] of L.towers.concat(L.hoard)) if (c >= a && c <= b) return true; return false; };
function strafe(e, F, P2, sp) {
  const G = F.G, W = G.rw, tm = e.tm, sx = e.side < 0 ? 150 : W - 150; e.perchT = 0;   // (while it does this, up high is where to be: no bolt is called down on a man for standing there)
  if (e.st === 'end') { glide(e, F, sx, e.fl - 24, 6.4 * sp, 0.36); if (abs(e.x - sx) < 40) e.vx *= 0.8; wings(e, F, -e.side); if ((tm > 26 && abs(e.x - sx) < 26 && e.anim === 'hover' && e.face === -e.side) || tm > 240) { e.face = -e.side; e.x = F.clamp(e.x, 120, W - 120); fly(e, F, 'hang'); F.sfx('cast'); F.sfx('groan'); e.vx = e.vy = 0; } return; }
  if (e.st === 'hang') {
    const m = pt(e, F, 'mouth') || [96, -80], low = e.fl - 52 - m[1]; e.x += F.clamp((sx - e.x) * 0.1, -2, 2); e.y += F.clamp((low - e.y) * 0.12, -3, 3); const [x, y] = place(e, F, 'mouth'); if (tm % 3 === 0) coal(e, x + F.rnd(-6, 6), y + F.rnd(-4, 6), F.rnd(-0.5, 0.5), -F.rnd(0.3, 1), 16, F.irnd(0, 1));
    e.cue = [x, e.fl, e.face]; e.cueSafe = true; const h = place(e, F, 'head');
    if (struck(e, F, [min(x, h[0]) - 22, h[1] - 14, abs(x - h[0]) + 44, y - h[1] + 34], 'throat')) { e.cue = e.cueSafe = null; F.sfx('gore'); F.sfx('candle'); F.shake(10); F.freeze(6); spit(e, F); spit(e, F); fly(e, F, 'choke'); e.vx = -e.face * 1.6; return; }
    if (F.done(e)) { e.cue = e.cueSafe = null; fly(e, F, 'pour'); F.sfx('shot'); F.shake(5); e.vy = -2; e.lit = e.ran = 0; } return;
  }
  const dir = -e.side, ty = e.fl - 118; e.y += F.clamp(ty - e.y, -2.8, 2.8); e.vx = dir * 5 * sp; e.x += e.vx; e.face = dir;
  const [mx, my] = place(e, F, 'mouth'), n = 13, to = (dir * 156 + e.x - mx) / n + e.vx * 0.55, fall = (e.fl - my) / n, shut = spares(e, mx, my, to, fall), jaw = shut && spares(e, mx + e.vx * 9, my, to, fall) ? 'mute' : 'pour';   // (its teeth are shut while it holds its breath, and open nine ticks before the fire comes again)
  if (e.anim !== jaw) { const t = e.at; put(e, F, jaw); e.at = t; } if (jaw === 'mute' && tm % 5 === 0) smoke(e, F, mx, my - 6);
  if (tm % 2 === 1 && tm > 3 && !shut) gout(e, F, mx, my, to, fall, tm >> 1, 'strafe', 26, (s, F2) => { if (s.y > e.fl - 6) { s.dead = true; poured(e, F2, s.x, dir); return; } if (F2.solid(s.x, s.y + 2) || (upAt(e, s.x) && s.y > e.lay.hY * TT - 6 && s.y < e.lay.hY * TT + 12)) s.dead = true; });
  if (tm % 6 === 0) F.sfx(tm % 12 ? 'swing' : 'candle');
  if ((dir > 0 ? e.x >= W - 150 : e.x <= 150) || tm > 420) { e.vy = -1; e.then = null; fly(e, F, 'settle', 'fly'); }
}
// the stones take where the jet strikes them, and not before; the first of it runs back along the walk to the wall behind it, the last of it on to the wall before
const takes = (e, F, x) => F.floorAt(x, e.fl - 8, e.fl + 8, false) !== null && !F.solid(x, e.fl - 8) && !upAt(e, x);
function poured(e, F, x, dir) {
  if (!takes(e, F, x)) return; burnAt(e, F, x, e.fl, e.ph === 2 ? 150 : 110); const W = F.G.rw, end = dir > 0 ? x > W - 190 : x < 190;
  if (!e.lit) e.runs.push({ x, d: -dir, n: 99, t: 0 }); if (end && !e.ran) { e.ran = 1; e.runs.push({ x, d: dir, n: 99, t: 0 }); } if (!e.lit || abs(x - e.lit) > 60) { e.runs.push({ x, d: dir, n: 2, t: 0 }, { x, d: -dir, n: 2, t: 0 }); } e.lit = x;
}
// down like a thrown coat, to where there is stone enough under it
const CHIN = 18;   // (its head goes before it: so far off its own line it has struck)
function tumble(e, F, then) { if (e.anim !== 'fall' && F.done(e)) swap(e, F, 'fall'); e.vy = min(9, e.vy + 0.55); e.y += e.vy; e.x += F.clamp(bed(e) - e.x, -4, 4); if (e.tm % 4 === 0) smoke(e, F, e.x - e.face * 10, e.y - 100); if (e.y >= e.fl - CHIN) { e.y = e.fl; e.vy = 0; then(); } }

// ---------------------------------------------------------------- over the wall
// where it may come up: between the towers, its two hooks each on a merlon (they stand 42 apart)
function wallAt(e, x) { const s = spanOf(e, x), base = s === e.spans[1] ? 634 : s === e.spans[0] ? 139 : 1617, lo = s === e.spans[1] ? s[0] + 116 : s[0] + 90, hi = s === e.spans[1] ? s[1] - 116 : s[1] - 90; let g = base + round((x - base) / 42) * 42; while (g < lo) g += 42; while (g > hi) g -= 42; return g; }
function overWall(e, F, P2, sp) {
  const p = F.p, tm = e.tm;
  if (e.st === 'over') {   // up over the merlons, and down the outside
    if (!e.behind) { glide(e, F, F.clamp(p.x + (e.side || 1) * 130, 200, F.G.rw - 200), e.fl - COPE - 30, 3.4 * sp, 0.26); wings(e, F, look(e, F)); if ((tm > 24 && e.y < e.fl - COPE - 8 && e.anim === 'hover') || tm > 90) { e.behind = true; e.vy = -2.4; e.vx *= 0.4; F.sfx('dash'); } return; }
    e.vy = min(7.5, e.vy + 0.34); e.sink += e.vy; e.x += e.vx; if (e.y + e.sink > e.fl + 250) { e.sink = 0; e.y = e.fl; e.gl = { x: e.x, k: 0, t: 0 }; e.st = 'stalk'; e.tm = 0; e.vy = 0; F.sfx('groan'); } return;
  }
  if (e.st === 'stalk') {   // its light, going along behind the wall after him
    const g = e.gl; g.t++; const tx = wallAt(e, p.x), v = 4.6 * sp; g.x += F.clamp(tx - g.x, -v, v); g.k = g.t > 18 ? 1 : 0; if (g.t % 9 === 0) { F.sfx('step'); F.debris(g.x + F.rnd(-30, 30), e.fl - COPE, 1, ROCK); }
    if (tm > 140 || (tm >= (e.n ? 30 : 40) && abs(tx - g.x) < 3)) { g.x = tx; e.x = tx + 2 * e.face; e.y = e.fl; e.face = 1; e.x = tx; go(e, F, 'loom', 'loomF'); F.sfx('clank'); F.sfx('land'); F.shake(6); for (const s of [-1, 1]) F.debris(tx + s * SPAN, e.fl - COPE, 6, ROCK); } return;
  }
  if (e.st === 'loom') {
    const g = at(F, e, 'go'), l = at(F, e, 'last'), d = at(F, e, 'draw'), h = e.x; e.gl.k = e.at < 12 ? 2 : 3; if (e.at === at(F, e, 'look')) F.sfx('groan'); if (e.at === d) F.sfx('cast');
    e.heat = e.at >= at(F, e, 'look') && e.at < l + 6 ? { x: h, k: min(3, floor((e.at - at(F, e, 'look')) / 9)) } : null; e.cue = null;
    if (e.at >= 10 && e.at < l + 4) for (const s of [-1, 1]) if (struck(e, F, [h + s * SPAN - 20, e.fl - COPE - 22, 40, 48], 'hook' + s)) {
      quiet(e, F); e.heat = null; F.sfx('gore'); F.shake(10); F.freeze(6); F.debris(h + s * SPAN, e.fl - COPE, 10, ROCK); e.gl.k = 2; e.want = s; go(e, F, 'slip', s > 0 ? 'slip2F' : 'slipF'); spit(e, F); return; }
    if (e.at === g) { const [x, y] = place(e, F, 'mouth'); F.sfx('shot'); F.shake(6); e.fan = 1; e.pourT = { x, y: y + 2, t: 0, off: 0 }; }
    if (e.at >= g && e.at < l + 5) { const [x, y] = place(e, F, 'mouth'); if (e.at % 2 === 0) [-1, 0, 1].forEach((k, j) => gout(e, F, x + k * 3, y + 4, k * 1.8 + sin(e.at * 0.5 + j * 2) * 0.4, FALL, 1000 * (j + 1) + (e.at >> 1), 'loom', HOSE, (s, F2) => { if (s.laid) return; if (s.y > e.fl - 8) { s.laid = 1; s.y = e.fl - 5; s.vy = 0; s.vx = sign(s.vx || k) * 0.7; s.life = min(s.life, s.t + 8); } if (abs(s.x - h) > BAND) { s.x = h + sign(s.x - h) * BAND; s.vx = 0; } })); if (e.at % 8 === 0) F.sfx(e.at % 16 ? 'swing' : 'candle'); }
    if (e.at === l) for (const k of [-36, -12, 12, 36]) burnAt(e, F, h + k, e.fl, 70);
    if (F.done(e)) { e.heat = null; e.fan = 0; e.gl.k = 1; if (P2 && !e.n) { e.n = 1; e.st = 'stalk'; e.tm = 0; e.gl.t = 10; put(e, F, 'hover'); } else { e.gl = null; e.y = e.fl; e.sink = 200; e.face = look(e, F); e.st = 'mount'; e.tm = 0; put(e, F, 'climb'); e.vy = -7; F.sfx('dash'); } } return;
  }
  if (e.st === 'slip') { if (e.tm === 6) F.sfx('groan'); if (F.done(e)) { e.behind = false; e.gl = null; e.face = -(e.want || 1); fly(e, F, 'fall', 'topple'); e.vx = 0; e.vy = -2.4; } return; }
  // up from behind it, over their heads, and in
  e.vy = min(-2, e.vy + 0.08); e.sink += e.vy; if (e.sink < -COPE - 34) { e.behind = false; e.y += e.sink; e.sink = 0; e.vy = -0.5; e.done = 1; e.then = null; fly(e, F, 'settle', 'hover'); }
}
void tan;
