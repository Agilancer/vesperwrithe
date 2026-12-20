// The boss of the tanners district of the City State of Phobos (src/phobos.js): The Lantern Provost, who keeps the steps
// for the Lantern Watch against the Quiet Watch. A huge officer of the Watch in its black and red, the broad-brimmed hat
// and the muffled face, a watchman's bill his own size and the Watch's lantern on a crook over his back. Art:
// tools/art/bosses/tanners.mjs -> boss_tanners (the man until the ambush, and every prop) and boss_tanners2 (the man
// after it); the yard of the Dye Works: arena_tanners (both baked by tools/art/packs/tanners.mjs).
//   One:
//     the Chop    close in, the bill heaved up over his shoulder and held (the tell), then down edge first: it bites into
//                 the cobbles and stays there while he wrenches it free.
//     the Reap    further off, crouched, the bill drawn back low, its hook trailing on the stones (the tell), then swept
//                 forward along the ground at the shins to its full reach (jump it); he is left overreached.
//     the Hook    up on a landing: the bill lowered at it (the tell), then ripped up and over; if the hook takes him it
//                 hauls him down off the landing into the yard.
//     the Signal  every third move, he lifts the lantern off its crook and swings it: up in the loft his man rocks the
//                 vat over where Straker stands, slopping lime on the stones under it (the tell), then tips it. The lime
//                 comes down in a sheet, splashes out along the stones (jump it) and lies steaming a while.
//   Two (at half his life): the Quiet Watch, up in the loft too, tip their vat of woad on him. The hat goes, the lantern
//     drowns, his coat and livery come out blue. He is quicker; his chop throws woad out along the stones both ways (jump
//     it), his reap lunges, every fourth move he bellows his men on with a fist up (their vats rock for less time now),
//     and from afar he levels the bill and stamps, the dust showing the lane he will run (the tell), then rushes, spike
//     low (jump it, or get up on a landing), and drives it into the stones at the end of the run; or, one time in three,
//     pulls up short and reaps.
// He cannot be cut down before the woad: in one his life stops at RALLY of it until the drench.
// A boss module: see the contract at the top of src/bosses/index.js.
import { lean } from './openings.js';
import { zap, frameStart } from './_phobos.js';

const T = 16, AT = 'arena_tanners', A2 = 'boss_tanners2';
const DMG = { chop: 1.0, reap: 1.0, hook: 0.9, rush: 1.0, lime: 0.9, run: 0.6, burn: 0.35, woad: 0.7 };
const LOFT = 140, RALLY = 0.35, ROCK = [46, 30];   // the rocking vat's tell, one and two (ticks)                                  // the top of the loft's boards, where his men's vats stand (px)
const VATS = [10, 20, 30, 40, 50, 60, 70];         // where they stand (tiles)
const LIMEC = ['#e2dccc', '#bdb6b4', '#fcf8ea'], WOADC = ['#2c4cb6', '#4e78d8', '#94b8f2'], STONE = ['#24223f', '#353558', '#4c4f76'];

function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; e.impDone = false; F.anim(e, anim, true); }
const frameIn = (e, F, name) => { const an = F.an(e); return !!(an && an[name] && an[name].includes(F.frame(e))); };
// the first tick of a frame named in the anim's extra list (the moment a thing happens)
const onFrame = (e, F, name, k = 0) => { const an = F.an(e); return !!(an && an[name] && an[name][k] !== undefined && e.at === frameStart(F, e, an[name][k])); };
const LANE = ['#8e8692', '#5a5262'], ARC = ['#bdb6b4', '#8e8692'], DRIP = '#fcf8ea';
const lim = (e, F) => [5 * T + 40, F.G.rw - 5 * T - 40];
// the bill: boxes along it from part way down the haft (q0 of the way from his fist to the tip) out past the head
function bill(e, F, dmg, q0 = 0.45, sz = 34) {
  if (e.hitDone) return false; const an = F.an(e); if (!an || !an.pt || !an.pt.tip) return false;
  const i = F.frame(e), t = an.pt.tip[i], h = an.pt.hand[i]; if (!t || !h) return false;
  for (let k = 0; k <= 6; k++) { const q = q0 + ((1.12 - q0) * k) / 6, x = h[0] + (t[0] - h[0]) * q, y = h[1] + (t[1] - h[1]) * q; if (F.strike(e, [x - sz / 2, y - sz / 2, sz, sz], dmg)) { e.hitDone = true; return true; } }
  return false;
}
const tip = (e, F) => { const an = F.an(e), i = F.frame(e), q = an && an.pt && an.pt.tip && an.pt.tip[i]; return q ? [e.x + e.face * q[0], e.y + Math.min(0, q[1])] : [e.x + e.face * 200, e.y]; };
// a run of liquor thrown along the stones from x (jump it)
function runner(e, F, x, d, kind, sp = 3.4, life = 34) { e.runs.push({ x, d, kind, sp, t: 0, life }); }
// draw a frame out of the first atlas (the props), whichever atlas the man is in now
function prop(ctx, e, F, name, x, y, flip = false) { const a = e.atlas; e.atlas = e.A1; F.drawFrame(ctx, e, name, x, y, flip, null); e.atlas = a; }

export default lean({
  area: 'tanners', id: 'tanners', name: 'The Lantern Provost', outdoor: true,   // the yard of the Dye Works, under the sky
  hp: 300, atk: 11, def: 1, xp: 430, gold: [60, 110], w: 30, h: 210, armour: true, touch: 0,
  weak: ['fire'], resist: ['blood'], immune: [],

  // The yard of the Dye Works at the foot of the Steps: the tanneries' fronts across the back with their drying lofts
  // and stacks, the street's flight of steps climbing away between them in the middle, frames of hides and the tan vats
  // along the walls, the Quiet Watch's woad vat on its trestle; a stair-landing on its arch at each end and a higher one
  // over it against the wall (the ledges); up across the top, the loft gallery where the Watch keep their vats.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    A.plat(13, 20, F0 - 4); A.plat(4, 11, F0 - 8); A.plat(W - 21, W - 14, F0 - 4); A.plat(W - 12, W - 5, F0 - 8);
    const f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    for (let x = 0; x < W; x += 16) f('sky', x + 8, 26);
    f('keep', W / 2 + 2, 12);
    for (const x of [22, W - 21]) f('stack', x, 9.5);
    [5.5, 16.5, 27.5, W - 27.5, W - 16.5, W - 5.5].forEach((x, i) => f('house' + (i & 1), x, F0, { flip: i >= 3, tw: 11, th: 19 }));
    f('steps', W / 2, F0, { tw: 9, th: 16 });
    f('trestle', W / 2, F0, { atlas: A2, tw: 8, th: 6 });
    for (const [x, v] of [[25, 0], [31, 1], [W - 31, 0], [W - 25, 1]]) f('rack' + v, x, F0, { tw: 8, th: 8 });
    for (const x of [8, W - 8]) f('tubs', x, F0, { tw: 13, th: 3 });
    for (let x = 6; x < W - 6; x += 8) f('gallery', x, (LOFT + 18) / T);
    f('land8', 8, F0, { tw: 8, th: 8 }); f('land4', 17, F0, { tw: 8, th: 4 }); f('land4', W - 17, F0, { tw: 8, th: 4, flip: true }); f('land8', W - 8, F0, { tw: 8, th: 8, flip: true });
    for (const x of [24, W - 25]) A.ent('candle', x, F0);
  },

  init(e, F) {
    e.ph = 1; e.cd = 60; e.n = 0; e.fy = e.y; e.A1 = e.atlas; e.last = '';
    e.vats = VATS.map((x) => ({ x: x * T, st: 'full', t: 0 })); e.amb = null;
    e.pours = []; e.puddles = []; e.runs = []; e.drips = []; e.hat = null; e.lamp = null; e.billDown = null;
    e.lit = { x: 0, y: 0, cy: 0, draw: (ctx, l, cx, cy) => halo(ctx, e, F, cx, cy) };   // his lantern's light, laid with the room's
  },

  // the woad coming down on him: he is under it, not to be struck through it
  // in one he is not cut down before the woad comes: his life holds at RALLY of it until the drench
  hit(e, dmg, a, F) { if (e.state === 'doused') return false; if (e.ph === 1) { const fl = Math.ceil(e.hpMax * RALLY); if (e.hp - dmg < fl) e.hp = fl + dmg; } },

  think(e, F) {
    if (!F.an(e)) return;   // his second atlas not in yet (it is the yard's too, so this is a moment at most)
    const p = F.p, s = F.st(e), dx = p.x - e.x, ad = Math.abs(dx), two = e.ph === 2, [x0, x1] = lim(e, F); e.st++;
    e.box = [e.x - 32, e.y - (two ? 200 : 210), 64, two ? 200 : 210];
    tickWorld(e, F);
    { const L = F.G.lights; if (L && !L.includes(e.lit)) L.push(e.lit); }
    if (e.ph === 1 && e.hp <= e.hpMax * 0.5 && (e.state === 'idle' || e.state === 'walk')) return go(e, F, 'doused');
    const idleA = two ? 'idle2' : 'idle', walkA = two ? 'walk2' : 'walk', A = (n) => (two ? n + '2' : n);
    switch (e.state) {
      case 'idle': case 'walk': {
        F.face(e); if (e.cd > 0) e.cd--;
        const high = p.y < e.fy - 50 && !p.dead;
        if (e.cd <= 0 && e.ground) {
          const full = e.vats.some((v) => v.st === 'full'), pick = (k, anim = k) => { e.n++; e.last = k; return go(e, F, k, anim); };
          if (full && (two ? e.n % 4 === 3 : e.n % 3 === 2 || (ad > 380 && e.last !== 'signal'))) return pick('signal', A('signal'));
          if (high) { if (ad < 130) return pick('chop', A('chop')); if (ad < 250) return pick('hook', A('hook')); }
          else {
            if (ad < 170) return pick('chop', A('chop'));
            if (ad < 360) { if (Math.random() < 0.2) { e.stepIn = 100; return pick('chop', A('chop')); } return pick('reap', A('reap')); }   // one in five he closes in under the chop's wind-up instead
            if (two && ad < 720 && e.last !== 'rush') return pick('rset');
          }
        }
        const want = high ? 200 : 150;
        if (ad > want) { e.state = 'walk'; F.anim(e, walkA); if (!F.walk(e, two ? 1.3 : 0.9)) { e.state = 'idle'; F.anim(e, idleA); } }
        else { e.state = 'idle'; F.anim(e, idleA); }
        break;
      }
      case 'chop': {
        if (e.stepIn && !frameIn(e, F, 'hit') && !frameIn(e, F, 'bit') && e.at < frameStart(F, e, F.an(e).hit[0])) { if (ad > 140 && e.stepIn > 0) { e.x += e.face * 2.4; e.stepIn -= 2.4; } else e.stepIn = 0; }   // striding in, the bill up (100 px at most)
        if (frameIn(e, F, 'hit')) e.stepIn = 0;
        if (frameIn(e, F, 'hit')) { if (e.at === frameStart(F, e, F.an(e).hit[0])) F.sfx('swingHeavy'); bill(e, F, Math.round(s.atk * DMG.chop), 0.4); }
        if (onFrame(e, F, 'bit')) {   // it bites into the cobbles
          const [hx] = tip(e, F); F.shake(two ? 9 : 7); F.sfx('slam'); F.spawnFx('dust', hx, e.fy); F.debris(hx, e.fy - 4, 10, STONE);
          if (two) { runner(e, F, hx, 1, 'w', 3.8, 60); runner(e, F, hx, -1, 'w', 3.8, 60); F.debris(hx, e.fy - 6, 8, WOADC); }
        }
        if (frameIn(e, F, 'bit') && e.at - frameStart(F, e, F.an(e).bit[0]) < 5) bill(e, F, Math.round(s.atk * DMG.chop), 0.4);
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 12 : 20; }
        break;
      }
      case 'reap': {
        const an = F.an(e), t0 = frameStart(F, e, an.hit[0]), t1 = frameStart(F, e, an.hit[1]);
        if (e.at === t0) { F.sfx('swingHeavy'); F.spawnFx('dust', e.x + e.face * 120, e.fy, { front: false }); }
        if (two && e.at >= t0 && e.at < t0 + 6) { const nx = Math.max(x0, Math.min(x1, e.x + e.face * 7)); e.x = nx; }   // two: he lunges into it
        if (e.at >= t0 && e.at < t1 + 8) bill(e, F, Math.round(s.atk * DMG.reap), 0.55, 24);
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 12 : 20; }
        break;
      }
      case 'hook': {
        const was = p.inv;
        if (frameIn(e, F, 'hit') && !e.hitDone) { if (bill(e, F, Math.round(s.atk * DMG.hook), 0.35, 40) && was <= 0 && p.y < e.fy - 30) e.hooked = true; }
        if (frameIn(e, F, 'hit') && e.at === frameStart(F, e, F.an(e).hit[0])) F.sfx('swingHeavy');
        if (onFrame(e, F, 'haul') && e.hooked) {   // the hook hauls him down off the landing, toward the yard in front of him
          e.hooked = false; F.sfx('knock'); p.vx = -e.face * 2.6; p.vy = 3; p.dropT = 16; p.y += 2; p.onGround = false;
        }
        if (F.done(e)) { e.hooked = false; go(e, F, 'idle', idleA); e.cd = two ? 11 : 18; }
        break;
      }
      case 'signal': {   // the lantern swung: his man in the loft rocks the vat over where Straker stands, then tips it
        if (onFrame(e, F, 'sw')) {
          let best = null; for (const v of e.vats) if (v.st === 'full' && (!best || Math.abs(v.x - p.x) < Math.abs(best.x - p.x))) best = v;
          if (best) { best.st = 'rock'; best.t = 0; best.rk = ROCK[two ? 1 : 0]; F.sfx('creak'); }
        }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 26; }
        break;
      }
      case 'doused': {   // the Quiet Watch's woad
        if (e.st === 1) { e.amb = { x: e.x, t: 0 }; F.sfx('creak'); }
        if (onFrame(e, F, 'hit')) {
          F.sfx('squelch'); F.shake(6);
          e.hat = { x: e.x + e.face * 8, y: e.y - 214, vx: -e.face * 1.8, vy: -2.6, t: 0, face: e.face };
          e.lamp = { x: e.x - e.face * 70, y: e.y - 180, vy: 0, face: e.face };
          e.puddles.push({ x: e.x, t: 0, life: 260, kind: 'w', k: 0 });
          for (const d of [-1, 1]) runner(e, F, e.x + d * 30, d, 'w', 3, 40);
        }
        if (onFrame(e, F, 'roar')) { F.sfx('groan'); F.shake(6); }
        if (F.done(e)) { e.ph = 2; e.atlas = A2; e.amb = null; go(e, F, 'idle', 'idle2'); e.cd = 20; for (const v of e.vats) if (v.st === 'rock') v.st = 'full'; }
        break;
      }
      case 'rset': {   // the bill levelled, spike low; he stamps (the tell)
        if (e.st === 1) { F.sfx('groan'); e.rushFrom = e.x; e.rushTo = Math.max(x0, Math.min(x1, p.x + e.face * 160)); }   // the lane, shown in dust
        if (e.st % 16 === 8) { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 20, e.fy, { front: false }); F.shake(2); }
        if (F.done(e)) { e.feint = Math.random() < 0.35; e.feintTo = e.x + (e.rushTo - e.x) * 0.45; go(e, F, 'rush'); }
        break;
      }
      case 'rush': {
        const to = e.feint ? e.feintTo : e.rushTo, nx = Math.max(x0, Math.min(x1, e.x + e.face * 5.6)), end = nx === e.x || (e.face > 0 ? nx >= to : nx <= to) || e.st > 110; e.x = nx;
        if (e.st % 10 === 0) { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 20, e.fy, { front: false }); }
        bill(e, F, Math.round(s.atk * DMG.rush), 0.6, 30);
        if (end && e.feint) { e.rushTo = null; F.sfx('step'); F.spawnFx('dust', e.x + e.face * 10, e.fy); F.face(e); e.n++; e.last = 'reap'; go(e, F, 'reap', 'reap2'); break; }   // the feint: pulled up short, into a reap
        if (end) { e.rushTo = null; go(e, F, 'rstop'); const [hx] = tip(e, F); F.shake(9); F.sfx('slam'); F.debris(hx, e.fy - 4, 10, STONE); F.spawnFx('dust', hx, e.fy); }
        break;
      }
      case 'rstop': if (F.done(e)) { go(e, F, 'idle', 'idle2'); e.cd = 26; } break;
      default: go(e, F, 'idle', idleA);
    }
    e.x = Math.max(x0, Math.min(x1, e.x));
  },

  die(e, F) { e.atlas = A2; for (const v of e.vats) if (v.st === 'rock') v.st = 'full'; e.amb = null; return true; },
  // the bill falls out of his fist; down on his knees; over on his face on the stones
  dieThink(e, F) {
    if (e.state === 'death' && !e.fell) { e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; F.sfx('groan'); }
    e.st = (e.st || 0) + 1; tickWorld(e, F);
    e.box = [e.x - 40, e.y - 120, 80, 120];
    if (onFrame(e, F, 'drop')) e.billDown = { x: e.x + e.face * 30, face: e.face, t: 0 };
    if (onFrame(e, F, 'knees')) { F.sfx('thud'); F.shake(6); F.spawnFx('dust', e.x, e.fy); }
    if (onFrame(e, F, 'fall')) { F.sfx('slam'); F.shake(12); F.freeze(6); F.spawnFx('dust', e.x + e.face * 70, e.fy); F.debris(e.x + e.face * 40, e.fy - 8, 16, STONE); }
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, at = (x, y) => [x - cx, y - cy];
    // the loft's vats: full, rocking (his man's lantern by it), tipped, empty
    for (const v of e.vats) {
      const k = v.st === 'full' ? 0 : v.st === 'rock' ? (((v.t >> 3) & 1) ? 1 : 2) : v.st === 'pour' ? (v.t < 6 ? 3 : 4) : 'e';
      if (v.st === 'rock' || (v.st === 'pour' && v.t < 30)) prop(ctx, e, F, 'watch' + ((G.tick >> 3) & 1), ...at(v.x - 38, LOFT));
      prop(ctx, e, F, 'vat_l' + k, ...at(v.x, LOFT));
    }
    if (e.amb) prop(ctx, e, F, 'vat_w' + (e.state === 'doused' && frameIn(e, F, 'hit') ? 4 : (e.amb.t >> 3) & 1 ? 1 : 2), ...at(e.amb.x, LOFT));
    for (const q of e.puddles) prop(ctx, e, F, `puddle_${q.kind}${((G.tick >> 4) + q.k) % 3}`, ...at(q.x, e.fy));
    // lime slopping over the rocking vat's lip and spattering the stones under it (the tell); white just before it tips
    for (const d of e.drips) { ctx.fillStyle = d.c; ctx.fillRect(Math.round(d.x - cx), Math.round(d.y - cy), d.big ? 4 : 3, d.big ? 8 : 6); }
    // the rush's lane: dust along the stones from his feet to where the run will end, filling out ahead as he stamps
    if (e.state === 'rset' && e.rushTo != null) { const an = F.an(e), tot = an ? an.dur.reduce((a, b) => a + b, 0) : 40, k = Math.min(1, e.st / (tot * 0.6)), L = (e.rushTo - e.rushFrom) * k;
      for (let d = 24; d < Math.abs(L); d += 12) { ctx.fillStyle = LANE[((d >> 2) + (G.tick >> 2)) & 1]; ctx.fillRect(Math.round(e.rushFrom + Math.sign(L) * d - cx) - 4, Math.round(e.fy - cy) - 3, 8, 3); } }
    // the reap, as it begins: a low arc of dust thrown along the floor where the bill will sweep (read on a small screen)
    if (e.state === 'reap' && e.st < 10) for (let i = 0; i <= 14; i++) { const q = i / 14, x = e.x + e.face * (50 + q * 180), y = e.fy - 3 - Math.sin(q * Math.PI) * 10; ctx.fillStyle = ARC[i & 1]; ctx.fillRect(Math.round(x - cx) - 3, Math.round(y - cy), 7, 3); }
    for (const v of e.vats) if (v.st === 'rock' && (G.tick >> 2) & 1) prop(ctx, e, F, 'splash_l0', ...at(v.x + 20, e.fy));
    // the moment before it tips, up high where a thumb on a phone can't hide it: lime spilling white over the lip and a
    // thread of it already falling past head height over where the sheet will come down
    for (const v of e.vats) if (v.st === 'rock' && v.t >= (v.rk || ROCK[0]) - 12) {
      if ((G.tick >> 2) & 1) prop(ctx, e, F, 'splash_l0', ...at(v.x + 20, LOFT + 14));
      ctx.fillStyle = DRIP; const x = Math.round(v.x + 20 - cx) - 1, y1 = e.fy - 70; for (let y = LOFT + 10 + ((G.tick * 3) % 12); y < y1; y += 12) ctx.fillRect(x, Math.round(y - cy), 3, 7);
    }
    if (e.lamp) prop(ctx, e, F, 'lamp_down', ...at(e.lamp.x, e.lamp.y), e.lamp.face < 0);
    if (e.billDown) prop(ctx, e, F, 'bill_down', ...at(e.billDown.x, e.fy), e.billDown.face < 0);
    F.drawAnim(ctx, e, sx, sy);
    // the sheets of lime (and the woad on him), over everything
    for (const q of e.pours) { const fr = `pour_${q.kind}${(G.tick >> 2) & 1}`, y1 = q.y1; for (let y = q.y0; y < y1; y += 32) prop(ctx, e, F, fr, ...at(q.x, Math.min(y, y1 - 32))); if (q.t > 2) prop(ctx, e, F, `splash_${q.kind}${Math.min(2, q.t >> 3)}`, ...at(q.x, y1 + 2)); }
    if (e.state === 'doused' && e.amb && frameIn(e, F, 'hit')) { for (let y = LOFT; y < e.y - 196; y += 32) prop(ctx, e, F, `pour_w${(G.tick >> 2) & 1}`, ...at(e.amb.x + 20, Math.min(y, e.y - 228))); prop(ctx, e, F, 'splash_w2', ...at(e.x + 4, e.y - 190)); }
    for (const r of e.runs) prop(ctx, e, F, `run_${r.kind}${(r.t >> 2) & 1}`, ...at(r.x, e.fy), r.d < 0);
    if (e.hat) prop(ctx, e, F, e.hat.t < 0 ? 'hat_down' : 'hat' + ((e.hat.t >> 3) & 3), ...at(e.hat.x, e.hat.y), e.hat.face < 0);
  },
}, { hide: 0.06, hug: 0.1, hugN: 150, atk: (e) => !/^(wait|intro|idle|walk|break|tear|melt|stride|doused|rstop|rset|dying|remains|roar)$/.test(e.state || 'idle') });

// the loft's vats, the pours and what they leave, the runs of liquor, his falling hat and lantern
function tickWorld(e, F) {
  const p = F.p, s = F.st(e), fy = e.fy, dead = e.dying;
  for (const v of e.vats) {
    v.t++;
    if (v.st === 'rock') {
      const rk = v.rk || ROCK[0], late = v.t >= rk - 12;
      if (v.t % (late ? 2 : 3) === 0) e.drips.push({ x: v.x + 12 + ((v.t * 7) % 16), y: LOFT + 4, vy: 2, c: late ? DRIP : LIMEC[(v.t >> 2) % 3], big: late });
      if (v.t >= rk) { v.st = 'pour'; v.t = 0; F.sfx('squelch'); e.pours.push({ x: v.x + 20, y0: LOFT + 4, y1: fy, t: 0, life: 30, kind: 'l' }); }
    } else if (v.st === 'pour' && v.t > 40) v.st = 'empty';
  }
  for (const d of e.drips) { d.vy += 0.3; d.y += d.vy; }
  e.drips = e.drips.filter((d) => d.y < fy);
  for (const q of e.pours) {
    q.t++;
    if (!dead && q.t > 3 && zap(F, q.x - 15, q.y0, 30, fy - q.y0, Math.round(s.atk * DMG.lime), q.x)) q.hit = true;
    if (q.t === 8) { F.shake(4); F.spawnFx('dust', q.x, fy); runner(e, F, q.x - 12, -1, 'l'); runner(e, F, q.x + 12, 1, 'l'); e.puddles.push({ x: q.x, t: 0, life: 160, kind: 'l', k: e.puddles.length % 3 }); }
  }
  e.pours = e.pours.filter((q) => q.t < q.life);
  for (const q of e.puddles) { q.t++; if (!dead && q.kind === 'l' && q.t % 24 === 0) zap(F, q.x - 28, fy - 10, 56, 10, Math.max(1, Math.round(s.atk * DMG.burn)), q.x); }
  e.puddles = e.puddles.filter((q) => q.t < q.life);
  for (const r of e.runs) { r.t++; r.x += r.d * r.sp; if (!dead && zap(F, r.x - 12, fy - 14, 24, 14, Math.round(s.atk * (r.kind === 'w' ? DMG.woad : DMG.run)), r.x - r.d * 20)) r.t = r.life; if (r.x < 4 * T || r.x > F.G.rw - 4 * T) r.t = r.life; }
  e.runs = e.runs.filter((r) => r.t < r.life);
  if (e.amb) e.amb.t++;
  if (e.hat && e.hat.t >= 0) { const h = e.hat; h.t++; h.vy += 0.25; h.x += h.vx; h.y += h.vy; if (h.y >= fy - 4) { h.y = fy - 4; h.t = -1; F.sfx('thud'); } }
  if (e.lamp && e.lamp.y < fy) { e.lamp.vy += 0.3; e.lamp.y = Math.min(fy, e.lamp.y + e.lamp.vy); if (e.lamp.y >= fy) { F.sfx('thud'); F.debris(e.lamp.x, fy - 6, 5, ['#5d6c88', '#94b8f2']); } }
}

// his lantern's light, laid on the wall behind everything like a candle's (src/fx.js drawLights): a disc of flame-ramp
// pixels in an ordered checker keyed to the world grid; on the crook a small steady one, and in the Signal a great one
// that flares hard every few ticks while he swings it (the tell)
const DISCS = new Map();
function disc(R, hot, par) {
  const key = R + (hot ? 'h' : 'l') + par; let c = DISCS.get(key); if (c) return c;
  const S = R * 2 + 1; c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const d = Math.hypot(i - R, j - R) / R; if (d > 1 || ((i + j + par) & 1)) continue;
    x.fillStyle = hot ? (d < 0.55 ? '#ffc23c' : '#f47a18') : d < 0.55 ? '#f47a18' : '#c83a0c'; x.fillRect(i, j, 1, 1); }   // two rings, never more
  DISCS.set(key, c); return c;
}
function halo(ctx, e, F, cx, cy) {
  if (e.ph !== 1 || e.dying || e.asleep || e.state === 'doused') return;
  const an = F.an(e), q = an && an.pt && an.pt.lamp && an.pt.lamp[F.frame(e)]; if (!q) return;
  const sig = e.state === 'signal', fl = sig && ((F.G.tick >> 2) & 1), R = sig ? (fl ? 34 : 24) : 11;
  const lx = Math.round(e.x + e.face * q[0]), ly = Math.round(e.y + q[1]), x = lx - R, y = ly - R;
  ctx.drawImage(disc(R, sig && fl, (x + y) & 1), x - cx, y - cy);
}
