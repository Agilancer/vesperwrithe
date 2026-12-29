// The boss of oubliette: The Gaoler. Art: tools/art/bosses/oubliette.mjs with _gaoler.mjs, _gaoler_clips.mjs and _gaoler_kit.mjs; atlases boss_oubliette, _hot (from half
// his life) and _loose (what leaves him).
// A boss module: see the contract at the top of src/bosses/index.js. A lean lord (src/bosses/openings.js): a blow of Straker's own bites whole only in the windows after a move and while he is down.
//
// The keeper of the pit. He was put down there himself once: the irons are still on his wrists. He is bent double under a hunchback with a birdcage strapped on it, a rat in the
// cage and a candle by it to read his keys by; there is a stove where his belly was. The Oubliette is black but for the pool of sight round Straker, so everything he does carries its own light
// (e.glows and the shots' s.glow, read by darkPools in src/main.js): the lantern, his eyes, the grate, the light a hung cage throws on the flags under it, the candles in the cages, the oil.
//   flail    he whirls the lantern over his head on its chain (the light goes round the room: that is the warning), then brings it over and down on the flags a long stride before him, where it
//            lies a moment. Be out of its reach, or in under it. A man in the air is struck by the lantern going round
//   hook     the meat hook wound right round behind him, held, and thrown at the chest: duck it or jump it. If it bites he hauls Straker in and there is a flail after it, short
//   cages    both arms up into the dark, and he hangs his weight on the chains: barred lights come up on the flags and gibbet cages come down on them. They stand a while, and go back up
//   grab     three blows running in his face while he is shut (a crimson tell; the hook let drop, the hand low and open and drawn back): a scoop along the flags before him. What he gets he holds up to the light
//            to see who it is, winds up, and throws down the room. Then not again for some seconds. Back off, jump it, or be behind him
//   LOCK-UP  one cage let down on its wheel, a candle in it, and it runs along the beam after Straker, not quite as fast as he runs, while the Gaoler pays out the chain with his face turned up to watch it.
//            It stops; its light comes up bright on the flags; it comes down. Caught, he is shut in: three blows from inside break it, or the Gaoler comes and knocks it to pieces with him in it.
//            It goes where Straker goes, and the Gaoler does not look where he is standing: stand under his own nose and it comes down over HIS head (`jam`), and he blunders about in it with his arms full,
//            open to everything till he has it off
//   guard    Cage lock, the house's (src/bosses/responses.js): a cage fetched down between the two of them, his fist in the bars. A heavy blow knocks it back into him, and he reels
// THE SNAG (his own undoing from of old): a cage stands where it fell a while. A hook thrown past one (stand behind it) catches in its bars; he digs his heels in and hauls, the cage holds, and the
// chain has him off his feet onto his face before it: every blow bites whole while he lies there and works it loose.
// At half his life he breaks the lantern on the flags: the oil burns where it went (light, and fire to keep off), the iron round his stove goes red, he is quicker, the flail is what is left of the
// lantern with a red wick in it, and he learns the furnace: he throws the stove open, puts his hand in, and bowls what he has along the flags, three times (jump them).
// It is over when he goes to his knees and holds out the keys. Nobody takes them. He goes down on his face, the stove goes out, and the door of the cage on his back comes open: the rat sits there a
// moment, and goes. He is there for good (`remains`).
import { lean, own, blow } from './openings.js';
import { frameStart, zap, dirIndex } from './_phobos.js';

const MAN = 'boss_oubliette', HOT = 'boss_oubliette_hot', LOOSE = 'boss_oubliette_loose', { abs, min, max, round, sign, sin, cos, hypot, sqrt, PI } = Math;
const at = (F, e, k) => { const an = F.an(e), i = an && an.key ? an.key[k] : undefined; return i === undefined ? 1e9 : frameStart(F, e, i); }, is = (F, e, k) => e.at === max(1, at(F, e, k));   // when a picture comes up, by the name its painter gave it
const pt = (e, F, k, d) => { const an = F.an(e), q = (an && an[k] && an[k][F.frame(e)]) || d || [30, -70]; return [e.x + e.face * q[0], e.y + q[1]]; };   // (always somewhere: a clip still loading, or one with no such hand, must not stop the game)
const FALL = [[-84, 190], [-52, 256], [34, 286], [118, 246], [172, 164], [180, 80], [166, 14]];   // the lantern's outer edge as it comes over and down: x before him, height (the smear in _gaoler_kit.mjs is drawn on the same points)
const LAN = 34, HANG = 22, ROUND = 62, LAND = 156, TURN = 48;   // the lantern from ring to foot; the chain it hangs by, and is whirled on; how far before him it lands; ticks of the clip to a turn
const UP = 312, HUNG = 172, FALLG = 0.34, CAGEH = 88, CAGEW = 19;     // the beam's underside over the floor; where a cage hangs (its floor's y from the top: e.fl - 218); how a cage falls; its size
const RIDE = 1.62, SHUT = 260, STAND = 380;                       // how fast the wheel runs (he runs at 2); how long a man can be shut in; how long a cage stands
const SNAG = 28, SPARK = ['#ffc23c', '#f47a18', '#d8480f'], RUST = ['#30364c', '#5d6c88', '#c4420e'];
const ENDS = [0.34, 0.5, 0.67, 0.84, 1], smearOf = (u) => { let k = -1; for (let i = 0; i < 5; i++) if (ENDS[i] <= u + 0.03) k = i; return k; };   // the light behind it ends where it is
const BELT = /^(cages|lock|guard|furnace|jam|intro)$/;   // both his hands are wanted: the lantern hangs on his belt
const FLAILS = [[72, 1.1, 1], [72, 1.5, 1], [24, 1.4, 0.7]];      // how far it goes round before it comes over (in ticks of the clip), how fast, and how much faster by the end: whole, from half his life, and after the hook

// the pit: stone shelves up both walls and over the middle, higher ones where the vault allows
export function layout(W, F0) {
  const a = Math.round(W * 0.12), b = Math.round(W * 0.26), o = { shelf: [[a, b, F0 - 5], [W - 1 - b, W - 1 - a, F0 - 5], [(W >> 1) - 4, (W >> 1) + 3, F0 - 9]] };
  if (F0 - 13 >= 6) o.shelf.push([b - 3, b + 2, F0 - 13], [W - 3 - b, W + 2 - b, F0 - 13]);
  if (F0 - 17 >= 6) o.shelf.push([(W >> 1) - 3, (W >> 1) + 2, F0 - 17]);
  return o;
}

const ATK = /^(flail|hook|cages|lock|grab|fling|furnace|smash)$/;
export default lean({
  area: 'oubliette', id: 'oubliette', name: 'The Gaoler', atlas: MAN, remains: true, tall: 168,
  hp: 420, atk: 9, def: 3, xp: 440, gold: [300, 480], w: 30, h: 128, armour: true, touch: 0,
  weak: ['holy', 'stab'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W, L = layout(W, F0);
    for (const [a, b, y] of L.shelf) A.plat(a, b, y);
    A.feat('feat0', Math.round(W * 0.18), F0 - 5); A.feat('feat0', W - 1 - Math.round(W * 0.18), F0 - 5);
    A.feat('feat3', 8, F0); A.feat('feat1', W - 9, F0); A.feat('feat2', W >> 1, F0); A.feat('feat4', (W >> 1) - 9, F0); A.feat('feat5', (W >> 1) + 10, F0);
    A.feat('hang1', Math.round(W * 0.34), 2); A.feat('hang1', W - 1 - Math.round(W * 0.34), 2); A.feat('hang0', (W >> 1) - 1, 2);
  },

  init(e, F) {
    const G = F.G; e.fl = e.y; e.ph = 1; e.st = 'asleep'; e.tm = 0; e.face = -1; e.last = ''; e.n = 0; e.cd = 20; e.atlas = MAN; clear(e); e.broken = false; e.grabT = 0; e.lockT = 260; e.faceN = 0;
    e.glows = e.gl = Array.from({ length: 22 }, () => [0, 0, 0]); e.light = 1; e.box = [e.x - 30, e.y - 100, 60, 100]; F.anim(e, 'asleep'); F.need(LOOSE);
    if (G.save && G.save.bosses && G.save.bosses[e.area]) { e.remains = e.harmless = e.noBar = true; e.ph = 2; e.atlas = HOT; F.need(HOT); e.st = 'remains'; F.anim(e, 'death'); e.at = 99999; e.keys = { x: e.x + e.face * 134 }; e.broken = true; e.lan.mode = 'drop'; set(e.lan.r, e.x - e.face * 96, e.fl - 12); set(e.lan.b, e.x - e.face * 130, e.fl - 9); e.glows = null; e.box = [e.x, -999, 1, 1]; }
  },

  hit(e, dmg, a, F) {
    if (e.remains || /^(asleep|intro)$/.test(e.st)) return false;
    // blows in his face while he is shut: three running (none more than a second and a half apart) and he reaches for whoever it is
    if (own(a) && !(e.openT > 0) && !/^(grab|fling|snag|flat|jam)$/.test(e.st) && sign(F.p.x - e.x) === e.face) { const t = F.G.tick; e.faceN = t - (e.faceT || -999) < 90 ? e.faceN + 1 : 1; e.faceT = t; if (e.faceN >= 3 && !(e.grabT > 0)) e.wantGrab = true; }
  },

  think(e, F) {
    if (e.remains) { e.at = 99999; e.box = [e.x, -999, 1, 1]; return; }
    if (!F.an(e)) return;
    const P2 = e.ph === 2, tm = ++e.tm; e.camX = e.x; if (e.grabT > 0) e.grabT--; if (e.lockT > 0) e.lockT--;
    if (e.ph === 1 && e.hp < e.hpMax * 0.8) F.need(HOT);
    world(e, F);
    switch (e.st) {
      case 'asleep': e.harmless = true; if (inView(e, F, 40) || tm > 240) go(e, F, 'intro'); else if (tm % 26 === 0) F.sfx('ting'); break;   // he sits on the flags by his stove, telling over his keys
      case 'intro': if (is(F, e, 'look')) F.sfx('groan'); if (is(F, e, 'rise')) { F.sfx('step'); F.shake(3); } if (is(F, e, 'up')) { F.sfx('clank'); F.shake(3); } if (F.done(e)) { e.harmless = false; rest(e, F, 14); } break;
      case 'fight': fight(e, F, P2); break;
      case 'turn': if (is(F, e, 'half')) { e.face = -e.face; F.sfx('step'); F.shake(1); } if (F.done(e)) { e.st = 'fight'; F.anim(e, 'idle', true); } break;
      case 'flail': flail(e, F, P2); break;
      case 'hook': hook(e, F, P2); break;
      case 'cages': cages(e, F, P2); break;
      case 'lock': lock(e, F, P2); break;
      case 'grab': grab(e, F, P2); break;
      case 'fling': fling(e, F, P2); break;
      case 'furnace': furnace(e, F, P2); break;
      case 'smash': smash(e, F); break;
      case 'snag': snag(e, F); break;
      case 'flat': {
        const s = e.face; if (tm < 9) { const nx = e.x + s * 3.4; if (abs(e.snag.x - nx) > 96 && !F.wallAt(nx + s * 40, e.y, 30, 60)) e.x = nx; }
        if (is(F, e, 'down')) { F.shake(12); F.freeze(4); F.sfx('thud'); F.sfx('clank'); F.spawnFx('dust', e.x + s * 80, e.fl, { front: true }); F.spawnFx('dust', e.x - s * 30, e.fl); F.debris(e.x + s * 40, e.fl - 6, 10, SPARK); }
        if (tm > 30 && tm % 38 === 0) { F.sfx('door'); if (e.snag.c) e.snag.c.rat = 10; }
        if (F.done(e)) { if (e.snag.c) { e.snag.c.rat = 14; e.snag.c.life = min(e.snag.c.life, e.snag.c.t + 60); } e.hb = { x: e.snag.x, y: e.snag.y }; e.snag = null; F.sfx('clank'); go(e, F, 'rise'); } break;
      }
      case 'rise': home(e, F, 14); if (F.done(e)) rest(e, F, 16); break;
      case 'jam': jam(e, F); break;
      case 'reel': if (is(F, e, 'hit')) { F.shake(5); F.sfx('clang'); } if (is(F, e, 'stag')) { F.sfx('step'); F.shake(3); } if (e.at < at(F, e, 'slip')) F.nudge(e, -e.face * 0.7); if (F.done(e)) rest(e, F, 12); break;
      case 'guard': { const q = e.counterArt; if (is(F, e, 'down')) { F.sfx('door'); F.shake(3); F.spawnFx('dust', e.x + e.face * 72, e.fl); } if (q && q.cancelled) { e.fx.push({ n: 'wreck', k: 5, per: 4, t: 0, x: e.x + e.face * 62, y: e.fl, f: e.face > 0 }); go(e, F, 'reel'); F.sfx('groan'); break; } if (q && q.age < q.lead && e.at >= 28) e.at -= 14; if (F.done(e)) rest(e, F, 10); break; }
    }
    lantern(e, F); setBox(e, F); lights(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const an = F.an(e), i = F.frame(e), f = e.face < 0, body = () => { if (an) for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, e, n, sx, sy, f); };
    if (e.outline) { body(); return; }   // (the crimson rim is his, and not his cages')
    const cx = e.x - sx, cy = e.y - sy, t = F.G.tick || e.t || 0, K = (n, x, y, flip = false) => { const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, n, round(x - cx), round(y - cy), flip, null); e.atlas = a; };
    for (const c of e.cages) { const k = lit(c); if (k >= 0) K('mark' + k, c.x, e.fl + 1); }
    if (e.pool) K('pool' + (e.pool.k * 2 + ((t >> 3) & 1)), e.pool.x, e.fl + 1);
    if (e.shards) K('shards' + (e.shards.t < 150 ? 0 : 1), e.shards.x, e.fl); if (e.keys) K('keys', e.keys.x, e.fl, f);
    for (const o of e.oil) if (o.t >= 0) K((o.life - o.t < 90 ? 'low' : 'oil') + (((t >> 2) + o.ph) & 3), o.x, o.y, (o.ph & 1) === 1);
    // the cages and what they hang by come out from behind the beam
    const pull = /^(cages|lock)$/.test(e.st) && chainsUp(e, F); if (e.cages.length || pull) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, round(e.fl - UP - cy), 4096, UP + 40); ctx.clip();
      if (pull) for (const [x, y] of pull) plumb(K, x, e.fl - UP, y);
      for (const c of e.cages) cage(K, c, e, t); ctx.restore(); for (const c of e.cages) if (c.lock && /^(in|ride|drop)$/.test(c.st)) K('trolley' + ((c.x / 7) & 1), c.x, e.fl - UP - 4);
    }
    const L = e.lan, near = L.mode === 'round' && sin(L.a) > 0; if (L.show && !near) this.lamp(ctx, e, F, K, cx, cy, t);
    body();
    if (L.show && near) this.lamp(ctx, e, F, K, cx, cy, t);
    // the hook, wherever it has got to
    if (e.hb || e.snag) { const h = pt(e, F, 'handN'), q = e.snag || e.hb; chain(K, h[0], h[1], q.x, q.y, e.snag && e.st === 'snag' ? 0 : e.pull > 0 ? 2 : min(40, max(0, e.fl - 6 - max(h[1], q.y)))); K('hook' + dirIndex(e.snag ? q.x - h[0] : -(h[0] - q.x), e.snag ? q.y - h[1] : 3, 16), q.x, q.y); }
    for (const q of e.fx) if (q.t >= 0) K(q.n + min(q.k - 1, (q.t / q.per) | 0), q.x, q.y, !!q.f);
    if (e.rat) { const r = e.rat; K('rat' + (r.sit > 0 ? 4 : (r.t >> 2) & 3), r.x, r.y, r.d < 0); }
  },
  lamp(ctx, e, F, K, cx, cy, t) {
    const L = e.lan, h = fist(e, F), b = e.broken; if (L.mode === 'drop') { const d = sign(L.r.x - L.b.x) || 1; for (let i = 0; i < 4; i++) K('link' + (i & 1) + '_' + (i === 2 ? 1 : 0), L.r.x + d * (5 + i * 6), min(e.fl - 3, L.r.y + i * 4)); } else chain(K, h[0], h[1], L.r.x, L.r.y, L.mode === 'hang' ? max(0, HANG - hypot(L.r.x - h[0], L.r.y - h[1])) * 0.7 : 0);
    if (L.mode === 'round') { const k = (((L.a / (2 * PI)) * 16 + 0.5) | 0) & 15; K((b ? 'barc' : 'arc') + k, h[0], h[1], e.face < 0); K((b ? 'bw' : 'lw') + k, L.r.x, L.r.y, e.face < 0); return; }
    if (L.mode === 'slam' && L.smear >= 0) K((b ? 'bslam' : 'slam') + L.smear, e.x, e.fl, e.face < 0);
    K((b ? 'brk' : 'lan') + dirIndex(L.b.x - L.r.x, L.b.y - L.r.y, 16) + '_' + ((t >> 3) & 1), L.r.x, L.r.y);
  },
  // and before Straker: the near bars of the cage he is in
  front(ctx, e, sx, sy, F) { const c = e.cages && e.cages.find((q) => q.st === 'shut'); if (!c || e.atlas === undefined) return; const a = e.atlas; e.atlas = LOOSE; F.drawFrame(ctx, e, 'fore' + tilt(c), round(c.x - e.x + sx), round(c.y - e.y + sy), false, null); e.atlas = a; },

  die(e, F) {
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; const p = F.p; void p;
    for (const c of e.cages) { if (c.st === 'shut') burst(e, F, c); else if (c.st !== 'down') { c.st = 'up'; c.vy = -1; } } e.cages = e.cages.filter((c) => !c.gone);
    e.pool = null; e.snag = null; e.hb = null; e.pull = 0; e.has = false; e.counterArt = null; e.st = 'dying'; e.tm = 0; e.harmless = true; e.camX = null; e.ph = 2; e.atlas = HOT; F.need(HOT); F.anim(e, 'death', true); F.shake(9); F.sfx('groan');
    if (e.lan.show) { e.lan.mode = 'drop'; const v = e.face * 1.6; for (const q of [e.lan.r, e.lan.b]) { q.px = q.x - v; q.py = q.y + 2.4; } }
    return true;
  },
  dieThink(e, F) {
    if (!F.an(e)) { e.at = 0; return; } const tm = ++e.tm; world(e, F); lantern(e, F); e.box = [e.x - 40, e.fl - 90, 80, 90]; const s = e.face;
    if (is(F, e, 'knees')) { F.shake(8); F.sfx('thud'); F.spawnFx('dust', e.x, e.fl); } if (is(F, e, 'keys')) F.sfx('ting');
    if (is(F, e, 'down')) { F.shake(13); F.freeze(5); F.sfx('thud'); F.sfx('clank'); F.spawnFx('dust', e.x + s * 80, e.fl, { front: true }); F.spawnFx('dust', e.x - s * 40, e.fl); F.spawnFx('dust', e.x + s * 118, e.fl, { front: true }); F.spawnFx('dust', e.x - s * 84, e.fl, { front: true }); e.keys = { x: e.x + s * 134 }; }
    if (is(F, e, 'out')) F.sfx('hiss'); e.light = 1 - F.clamp((tm - at(F, e, 'down')) / max(1, at(F, e, 'open') - at(F, e, 'down')), 0, 1) * 0.5;
    if (is(F, e, 'open')) { F.sfx('door'); const q = pt(e, F, 'lamp'); e.rat = { x: q[0], y: q[1] + 12, sit: 46, t: 0, d: s, vy: -2.4 }; }
    if (is(F, e, 'rest')) { const q = pt(e, F, 'lamp'); e.fx.push({ n: 'smoke', k: 4, per: 9, t: 0, x: q[0], y: q[1] }); F.sfx('candle'); }
    lights(e, F); if (F.done(e)) { e.at = 99999; if (tm > 330 && !e.rat) { e.box = [e.x, -999, 1, 1]; e.st = 'remains'; e.fx.length = 0; e.cages.length = 0; e.oil.length = 0; e.glows = null; e.lan.show = e.lan.mode === 'drop'; e.remains = e.noBar = true; } }   // (never gone: he lies there from now on)
  },
}, { atk: (e) => ATK.test(e.st), reel: (e) => e.st === 'flat' || e.st === 'jam' || e.st === 'reel', hug: 0.12, hugN: 110, dmg: 0.13, glint: (e) => (e.head ? [e.head[0], e.head[1] - 26] : null) });

// ---------------------------------------------------------------- helpers
function clear(e) { e.pool = null; e.cages = []; e.oil = []; e.fx = []; e.hk = e.hb = e.snag = e.shards = e.keys = e.rat = null; e.pull = 0; e.has = false; e.lan = { mode: 'hang', show: true, a: 0, smear: -1, r: { x: e.x, y: e.y - 60, px: e.x, py: e.y - 60 }, b: { x: e.x, y: e.y - 30, px: e.x, py: e.y - 30 } }; }
function go(e, F, st, clip = st) { e.st = st; e.tm = 0; e.atlas = e.ph === 2 ? HOT : MAN; F.anim(e, clip, true); e.hitOnce = false; e.pool = null; if (st !== 'flail') e.lan.mode = 'hang'; }
function rest(e, F, n) { go(e, F, 'fight', 'idle'); e.cd = n; }
const inView = (e, F, m) => e.x > F.G.cam.x + m && e.x < F.G.cam.x + F.G.ww - m;
const spark = (F, x, y, n = 6) => { F.debris(x, y, n, SPARK); };
const along = (Q, t) => { const n = Q.length - 1, f = min(n - 1e-6, max(0, t) * n), i = f | 0, u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
function setBox(e, F) {
  const h = pt(e, F, 'head', [25, -114]), q = pt(e, F, 'hip', [-10, -71]); e.head = h;
  if (e.st === 'flat') { const a = e.face > 0 ? e.x - 50 : e.x - 96; e.box = [a, e.y - 64, 146, 64]; return; }
  const c = pt(e, F, 'crown', [27, -133]), y = pt(e, F, 'eye', [31, -112]), u = pt(e, F, 'hump', [-18, -140]), s = e.face, a = min(s * (q[0] - e.x) - 24, max(s * (u[0] - e.x) - 12, -52)), b = F.clamp(max(s * (y[0] - e.x) + 5, s * (q[0] - e.x) + 32) + (e.st === 'jam' ? 14 : 0), a + 60, 82), top = F.clamp(e.y - min(c[1], u[1] + 6), 96, 146);   // from his near shoulder to his brow, and up to the crown of the hood: what is seen of him is what can be struck
  e.box = [s > 0 ? e.x + a : e.x - b, e.y - top, b - a, top];
}
// links laid from one place to another, seven px apart; sag: how far the middle of it hangs below the line
function chain(K, x0, y0, x1, y1, sag = 0) {
  const l = hypot(x1 - x0, y1 - y0), n = max(1, round((l + sag * 0.6) / 6.5)); let X = x0, Y = y0;
  for (let i = 1; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t), a = ((Math.atan2(y - Y, x - X) / PI) * 16 + 32.5) & 15; K('link' + (i & 1) + '_' + a, (X + x) / 2, (Y + y) / 2); X = x; Y = y; }
}
const plumb = (K, x, y0, y1) => { for (let y = y1 - 98; y > y0 - 98; y -= 98) K('rope', x, y); };   // chain hanging plumb down to y1, in lengths of 98 (cut off at the beam)
const tilt = (c) => (c.rat > 0 ? (c.rat >> 1) & 1 ? 0 : 2 : 1);
const lit = (c) => (/^(down|shut|up)$/.test(c.st) ? -1 : c.st === 'fall' ? 3 : c.lock ? (c.st === 'drop' ? min(3, 1 + ((c.t / 8) | 0)) : c.st === 'ride' ? 0 : -1) : c.t < 6 ? -1 : min(3, (c.t / 18) | 0));   // the light it throws under it: 0 dim .. 3 bright
function cage(K, c, e, t) {
  const f = (t >> 3) & 1, lean = c.lean || 0, x = c.x - lean * 14; if (!/^(shut)$/.test(c.st)) plumb(K, c.x, e.fl - UP, c.y - CAGEH); else plumb(K, c.x, e.fl - UP, c.y - CAGEH);
  if (c.st === 'shut') K('back' + tilt(c) + '_' + f, c.x, c.y); else if (c.st === 'down') { if (c.rat > 0) { K('back' + tilt(c) + '_' + f, c.x, c.y); K('fore' + tilt(c), c.x, c.y); } else K('stand' + f, c.x, c.y); } else K('hang' + (1 + lean) + '_' + f, x, c.y);
}
// where his two hands have hold of the chains, for the ones he hangs on and the one he pays out
function chainsUp(e, F) { if (e.st === 'cages' && (e.at < at(F, e, 'take') || e.at > at(F, e, 'look') + 26)) return null; const n = pt(e, F, 'handN'), f = pt(e, F, 'handF'); return e.st === 'cages' ? [[n[0], n[1] + 14], [f[0], f[1] + 14]] : e.anim === 'lock' ? [[(n[0] + f[0]) / 2, e.fl - 26]] : null; }

// ---------------------------------------------------------------- what is loose in the room, one tick of it
function world(e, F) {
  const st = F.st(e), p = F.p; for (const c of e.cages) cageTick(e, F, c, st, p); e.cages = e.cages.filter((c) => !c.gone);
  for (const o of e.oil) { o.t++; if (o.t > 4 && o.t < o.life - 60 && o.t % 2 === 0 && !e.dying) zap(F, o.x - 15, o.y - 14, 30, 14, Math.ceil(st.atk * 0.5), o.x); } e.oil = e.oil.filter((o) => o.t < o.life);
  for (const q of e.fx) q.t++; e.fx = e.fx.filter((q) => q.t < q.k * q.per + (q.stay || 0)); if (e.shards && ++e.shards.t > 520) e.shards = null;
  if (e.rat) { const r = e.rat; r.t++; if (r.sit > 0) r.sit--; else { r.x += r.d * 2.3; r.vy += 0.3; r.y += r.vy; if (r.y > e.fl) { r.y = e.fl; r.vy = 0; } if (r.x < 30 || r.x > F.G.rw - 30 || r.t > 420) e.rat = null; } }
  if (e.pull > 0) { e.pull--; const s = sign(e.x - p.x), k = p.x + s * 4.2; if (abs(e.x - p.x) > 142 && !F.wallAt(k + s * 6, p.y, 6, 40)) p.x = k; else e.pull = 0; if (e.hb) { e.hb.x = p.x; e.hb.y = p.y - 34; } }
}
function cageTick(e, F, c, st, p) {
  c.t++; if (c.rat > 0) c.rat--; const hi = e.fl - 368 + HUNG;
  if (c.st === 'in') { c.y += (hi - c.y) * 0.16 + 0.6; if (c.y > hi) c.y = hi; if (c.lock && c.t > 26) { c.st = 'ride'; c.t = 0; } if (!c.lock && c.t >= 56) { c.st = 'fall'; c.t = 0; c.vy = 0; F.sfx('door'); } return; }
  if (c.st === 'ride') { const d = p.x - c.x, w = F.clamp(d * 0.12, -1, 1) * RIDE * (e.ph === 2 ? 1.08 : 1); c.vx = (c.vx || 0) + F.clamp(w - (c.vx || 0), -0.07, 0.07); c.x = F.clamp(c.x + c.vx, 40, F.G.rw - 40); c.lean = c.vx > 0.7 ? 1 : c.vx < -0.7 ? -1 : 0; if (c.t % 14 === 0 && abs(c.vx) > 0.4) F.sfx('tick'); return; }
  if (c.st === 'drop') { c.vx = (c.vx || 0) * 0.8; c.x += c.vx; c.lean = c.t < 7 && abs(c.vx) > 0.4 ? sign(c.vx) : (c.t >> 2) % 3 - 1; if (c.t >= (e.ph === 2 ? 28 : 32)) { c.lean = 0; c.st = 'fall'; c.t = 0; c.vy = 0; F.sfx('door'); } return; }
  if (c.st === 'fall') {
    c.vy += FALLG; c.y += c.vy; const s = e.face;
    if (c.lock && e.st === 'lock' && !e.dying && c.y > e.fl - 152 && c.y < e.fl - 100 && abs(c.x - e.x - s * 14) < 36) { c.gone = true; go(e, F, 'jam'); F.sfx('clang'); F.sfx('groan'); F.shake(9); F.freeze(5); F.debris(e.x + s * 24, e.fl - 140, 10, RUST); return; }
    const trap = c.lock && abs(p.x - c.x) < 18 && p.y > e.fl - 60; if (!e.dying && !trap && c.y < e.fl) zap(F, c.x - CAGEW, c.y - 80, CAGEW * 2, 80, st.atk, c.x);
    if (c.y >= e.fl) { c.y = e.fl; c.t = 0; c.vy = 0; F.shake(6); F.sfx('thud'); F.sfx('clank'); F.spawnFx('dust', c.x - 18, e.fl); F.spawnFx('dust', c.x + 18, e.fl); c.life = STAND; c.st = 'down'; if (trap && !p.dead && !e.dying) { c.st = 'shut'; c.n = 3; c.atk = p.atk; c.rat = 8; F.sfx('door'); } else if (!e.dying) zap(F, c.x - CAGEW, c.y - 40, CAGEW * 2, 40, st.atk, c.x); }
    return;
  }
  if (c.st === 'shut') {   // he is in it: he can turn round, and strike at the bars
    p.x = F.clamp(p.x, c.x - 9, c.x + 9); if (p.y < e.fl - 14) { p.y = e.fl - 14; if (p.vy < 0) p.vy = 0; } if (/^(slide|dash|dive|grapple)$/.test(p.state)) p.vx = 0;
    if (p.atk && p.atk !== c.atk && p.atk.t > 7) { c.atk = p.atk; c.n -= p.atk.cls === 'heavy' ? 2 : 1; c.rat = 10; F.sfx('clang'); F.shake(3); F.debris(c.x + p.face * 18, p.y - 36, 5, RUST); }
    if (c.n <= 0) burst(e, F, c); else if (c.t > SHUT || p.dead) { c.st = 'up'; c.vy = 0; F.sfx('door'); } return;
  }
  if (c.st === 'down') { if (c.t > c.life) { c.st = 'up'; c.vy = 0; c.rat = 0; F.sfx('door'); } return; }
  if (c.st === 'up') { c.vy = max(-5, (c.vy || 0) - 0.14); c.y += c.vy; if (c.y < e.fl - UP - 4) c.gone = true; }
}
// it goes to pieces, whoever broke it
function burst(e, F, c) { c.gone = true; c.st = 'up'; F.sfx('clang'); F.sfx('thud'); F.shake(7); F.freeze(3); F.debris(c.x, e.fl - 40, 14, RUST); e.fx.push({ n: 'wreck', k: 5, per: 6, t: 0, stay: 110, x: c.x, y: e.fl }); }

// where it hangs from: his far fist, or his belt behind him
function fist(e, F) { const h = pt(e, F, 'handF', [90, -96]), k = e.belt || 0; if (!k) return h; const q = pt(e, F, 'hip', [-10, -71]); return [h[0] + (q[0] + e.face * 34 - h[0]) * k, h[1] + (q[1] - 8 - h[1]) * k]; }
// the lantern: hung from his fist, or going round over his head, or on its way down, or lying where it fell
function lantern(e, F) {
  const L = e.lan, r = L.r, b = L.b; if (!L.show) return; const h = fist(e, F), HG = HANG * (1 - 0.6 * (e.belt || 0)); e.belt = F.clamp((e.belt || 0) + (BELT.test(e.st) && !(e.st === 'intro' && e.at > at(F, e, 'up') - 8) ? 0.14 : -0.14), 0, 1);
  if (L.mode === 'round') { const c = cos(L.a), s = sin(L.a), l = hypot(c, 0.2 + 0.28 * s, s), dx = (c / l) * e.face, dy = (0.2 + 0.28 * s) / l; set(r, h[0] + dx * ROUND, h[1] + dy * ROUND); set(b, r.x + dx * LAN, r.y + dy * LAN); return; }
  if (L.mode === 'slam') { const [fx, fh] = along(FALL, L.u), x = e.x + e.face * fx, y = e.fl - fh, l = hypot(x - h[0], y - h[1]) || 1, dx = (x - h[0]) / l, dy = (y - h[1]) / l; const by = min(y - dy * 4, e.fl - 10); set(b, x - dx * 8, by); set(r, b.x - dx * LAN, min(b.y - dy * LAN, e.fl - 13)); return; }
  if (L.mode === 'hang' && h[1] > e.fl - 34) { const s = e.face; r.x += (h[0] + s * HANG * 0.9 - r.x) * 0.16; b.x += (r.x + s * LAN - b.x) * 0.16; if ((b.x - r.x) * s < 6) { b.y = min(b.y, r.y - 16); b.x += s * 3; } }   // (his hand is on the flags: it lies out beyond it, still lit)
  if (hypot(r.x - h[0], r.y - h[1]) > 260 && L.mode === 'hang') { set(r, h[0], h[1] + HANG); set(b, h[0], h[1] + HANG + LAN); }
  for (const q of [r, b]) { const vx = (q.x - q.px) * (q.y > e.fl - 13 ? 0.7 : 0.94), vy = (q.y - q.py) * 0.94; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + 0.46; }
  if (L.mode === 'hang' && hypot(r.x - h[0], r.y - h[1]) < HANG + 12) { r.y = max(r.y, min(h[1] + HG * 0.62, r.y + 5)); b.y = max(b.y, min(r.y + LAN * 0.7, b.y + 7)); }   // (it is forty pounds of iron: it swings from his fist, and never stands up over it)
  for (let k = 0; k < 10; k++) { if (L.mode === 'hang') { const l = hypot(r.x - h[0], r.y - h[1]); if (l > HG) { r.x = h[0] + ((r.x - h[0]) / l) * HG; r.y = h[1] + ((r.y - h[1]) / l) * HG; } } const l = hypot(b.x - r.x, b.y - r.y) || 1, d = ((l - LAN) / l) * 0.5; r.x += (b.x - r.x) * d; r.y += (b.y - r.y) * d; b.x -= (b.x - r.x) * d; b.y -= (b.y - r.y) * d; r.y = min(r.y, e.fl - 12); b.y = min(b.y, e.fl - 9); }
}
const set = (q, x, y) => { q.px = q.x; q.py = q.y; q.x = x; q.y = y; };
const mid = (L) => [(L.r.x + L.b.x * 1.4) / 2.4, (L.r.y + L.b.y * 1.4) / 2.4];

// the pools of light he carries: (re)written in place every tick. What matters most goes in first
function lights(e, F) {
  const G = e.gl, k = e.light ?? 1, t = F.G.tick || e.t, fl = (t >> 2) & 1; let n = 0; const put = (x, y, r) => { if (n < G.length && r > 0) { G[n][0] = x; G[n][1] = y; G[n][2] = r; n++; } };
  const P2 = e.ph === 2, ey = pt(e, F, 'eye', [31, -112]), g = pt(e, F, 'gr', [16, -74]), l = pt(e, F, 'lamp', [-34, -147]), tell = ATK.test(e.st) && e.tm < 44; e.hot = (e.hot || 0) + ((tell ? 1 : 0) - (e.hot || 0)) * 0.08;
  if (e.pool) put(e.pool.x, e.fl - 5, 34 + e.pool.k * 6); if (e.lan.show) { const m = mid(e.lan); put(m[0], m[1], e.lan.mode === 'drop' ? 34 : (e.broken ? 50 : 84) + fl * 4); }
  for (const h of [pt(e, F, 'handN'), pt(e, F, 'handF')]) if (h[1] < e.y - 128) { put(h[0], h[1] + 8, 48 * k); put((h[0] + e.x) / 2, (h[1] + e.y - 110) / 2, 52 * k); }   // (an arm he lifts out of the light is seen all the way up)
  put(g[0], g[1], ((P2 ? 66 : 44) + e.hot * (P2 ? 30 : 12)) * k); put(ey[0], ey[1], 26 * k); put(l[0], l[1], 40 * k);
  for (const c of e.cages) { const m = lit(c); if (m >= 0) put(c.x, e.fl - 4, 24 + m * 5); put(c.x - 6, c.y - 20, c.st === 'down' || c.st === 'shut' ? 48 : 38); }
  if (e.hk && !e.hk.dead) put(e.hk.x, e.hk.y, 22); else if (e.hb) put(e.hb.x, e.hb.y, 18); if (e.shards) put(e.shards.x, e.fl - 10, 30); if (e.rat) put(e.rat.x, e.rat.y - 8, 24); if (e.keys) put(e.keys.x, e.fl - 8, 26);
  for (const o of e.oil) if (o.t >= 0) put(o.x, o.y - 10, 44 * min(1, (o.life - o.t) / 70)); for (let i = n; i < G.length; i++) G[i][2] = 0;
}

// ---------------------------------------------------------------- he lumbers at Straker, and at the right distance picks a move
function fight(e, F, P2) {
  const p = F.p, dx = F.dx(e), d = abs(dx), shut = e.cages.find((c) => c.st === 'shut'), sp = P2 ? 0.95 : 0.75; if (e.hb) home(e, F, 10);
  if (e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 6) { go(e, F, 'guard'); F.sfx('door'); return; }
  if (d > 8 && sign(dx) !== e.face) { go(e, F, 'turn'); return; }
  const far = shut ? 160 : 118; let m = false; if (d > far) m = F.walk(e, sp); F.anim(e, m ? 'walk' : 'idle'); if (m && e.t % 36 === 0) { F.sfx('step'); F.shake(1); }
  if (e.ph === 1 && e.hp < e.hpMax * 0.5 && !shut && F.need(HOT)) { e.wantGrab = false; go(e, F, 'smash'); F.sfx('groan'); return; }
  if (e.wantGrab) { e.wantGrab = false; e.faceN = 0; if (!shut && d < 130) { begin(e, F, 'grab'); return; } }
  if (e.counterArt || e.hb || --e.cd > 0) return; if (!inView(e, F, 10)) { e.cd = 4; return; }
  if (shut) { if (d < 118) begin(e, F, 'grab'); else if (d < 184) begin(e, F, 'flail'); return; }   // (he has somebody: he comes and knocks on it)
  let o; const down = e.cages.filter((c) => c.st === 'down').length, low = p.y > e.fl - 40;
  if (d < 190) o = P2 ? ['flail', 'furnace', 'cages', 'flail'] : ['flail', 'flail', 'cages']; else if (d < 400) o = P2 ? ['hook', 'furnace', 'cages', 'hook'] : ['hook', 'hook', 'cages']; else o = ['cages', 'hook'];
  if (down && d > 130 && d < 400) o.push('hook', 'hook'); if (down > 2) o = o.filter((k) => k !== 'cages'); if (!(e.lockT > 0) && low) o.push('lock', 'lock');
  if (d >= 400 && e.last === 'cages') { e.cd = 30; e.last = ''; return; } let k = o[F.irnd(0, o.length - 1)]; if (k === e.last && !(k === 'flail' && e.n < 1)) k = o.find((q) => q !== k) || k; if (e.force) { k = e.force; e.force = null; }
  if (k === 'hook' && d >= 430) { e.cd = 6; return; } begin(e, F, k);
}
function begin(e, F, k) { e.hb = null; e.n = k === e.last ? e.n + 1 : 0; e.last = k; e.quick = false; go(e, F, k === 'flail' ? 'flail' : k, k === 'flail' ? 'heft' : k); F.face(e); if (k === 'grab') { F.telegraph(e, 'heavy', at(F, e, 'go'), { hold: false }); F.sfx('groan'); } if (k === 'cages') F.sfx('groan'); if (k === 'lock') { e.lockT = 900; F.sfx('groan'); e.cages.push({ x: F.clamp(e.x + e.face * 40, 40, F.G.rw - 40), y: e.fl - UP - 6, st: 'in', t: 0, lock: 1, lean: 0 }); } if (k === 'furnace') F.sfx('cast'); }

// ---------------------------------------------------------------- the flail: the whirl over his head, the blow on the flags
function flail(e, F, P2) {
  const L = e.lan, st = F.st(e); e.pool = null;
  if (e.anim === 'heft') { L.mode = 'hang'; if (F.done(e)) { F.anim(e, 'whirl', true); e.wp = 0; L.mode = 'round'; L.a = 0; F.sfx('swing'); } return; }
  if (e.anim === 'whirl') {
    const [n, v, dv] = FLAILS[e.quick ? 2 : P2 ? 1 : 0], w0 = (e.wp / 24) | 0; e.wp += v + dv * (e.wp / n); if (((e.wp / 24) | 0) !== w0) F.sfx('swing'); if (e.wp < n - 14) F.face(e);
    if (e.wp >= n) { F.anim(e, 'slam', true); L.mode = 'slam'; L.u = 0; L.smear = -1; F.sfx('swingHeavy'); return; } e.at = max(1, (e.wp % TURN) | 0); L.a = (e.wp / TURN) * 2 * PI; const m = mid(L);
    // its light goes round the flags under it, and for the last third of a second lies where the blow will
    { const w = e.x + e.face * LAND, u = F.clamp((e.wp - (n - 38)) / 12, 0, 1); e.pool = { x: round(m[0] + (w - m[0]) * u * u * (3 - 2 * u)), k: u >= 1 ? 2 : sin(L.a) > 0 ? 1 : 0 }; } zap(F, m[0] - 12, m[1] - 12, 24, 24, st.atk, e.x); return;
  }
  const hit = at(F, e, 'hit') + 1, t = e.at;
  if (t < hit) e.pool = { x: e.x + e.face * LAND, k: 2 };
  if (t <= hit) { L.u = (t / hit) ** 1.25; L.smear = smearOf(L.u); const [fx, fh] = along(FALL, L.u); if (t < hit) zap(F, e.x + e.face * (fx - 6) - 14, e.fl - max(12, fh) - 14, 28, 28, st.atk, e.x);
    if (t === hit) { const x = e.x + e.face * LAND; F.shake(9); F.sfx('thud'); F.sfx('candle'); F.freeze(2); const c = e.cages.find((q) => q.st === 'shut' && abs(q.x - x) < 50); if (c) { burst(e, F, c); if (F.p.inv <= 0) blow(e, F, 0.12, e.x); } else zap(F, x - 26, e.fl - 34, 52, 34, Math.ceil(st.atk * 1.22), e.x); e.fx.push({ n: 'blaze', k: 5, per: 4, t: 0, x: x + e.face * 6, y: e.fl }); spark(F, x, e.fl - 8, 8); F.spawnFx('dust', x, e.fl); } return; }
  L.smear = t < hit + 2 ? 4 : t < hit + 6 ? 5 : -1; if (t >= hit + 5 && L.mode === 'slam') { L.mode = 'lie'; } if (L.mode === 'lie' && e.at >= at(F, e, 'haul')) { L.mode = 'hang'; F.sfx('clank'); }
  if (L.mode === 'hang') { const h = pt(e, F, 'handF'), d = hypot(L.r.x - h[0], L.r.y - h[1]); if (d > HANG) { const k = max(HANG, d - 7) / d; L.r.x = h[0] + (L.r.x - h[0]) * k; L.r.y = h[1] + (L.r.y - h[1]) * k; } }
  if (F.done(e)) rest(e, F, P2 ? 43 : 49);
}

// ---------------------------------------------------------------- the hook: wound round behind him, thrown at the chest, hauled home (with Straker on it, if it bit)
function hook(e, F, P2) {
  const p = F.p, st = F.st(e);
  if (e.anim === 'hook') {
    const t0 = at(F, e, 'go'); if (e.at < t0 - 6) F.face(e); if (is(F, e, 'back')) F.sfx('swing');
    if (e.at === t0 - 1) { const h = [e.x, e.fl]; e.fx.push({ n: 'castarc', k: 1, per: 6, t: 0, x: h[0], y: h[1], f: e.face < 0 }); }
    if (e.at === t0) {
      F.sfx('swingHeavy'); const h = pt(e, F, 'handN'), ty = p.y - 38, tx = p.x, d = hypot(tx - h[0], ty - h[1]) || 1, v = 7.5; let vx = ((tx - h[0]) / d) * v, vy = ((ty - h[1]) / d) * v; if (vx * e.face < v * 0.7) { vx = e.face * v * 0.96; vy = v * 0.28; }
      e.hk = F.shoot(e, { x: h[0], y: h[1], vx, vy, r: 6, dmg: st.atk, life: 60, ghost: false, own: true, glow: 22,
        think: (s) => { for (const c of e.cages) if (c.st === 'down' && s.x > c.x - 20 && s.x < c.x + 20 && s.y > c.y - 86 && s.y < c.y) { s.dead = true; s.life = 0; e.snag = { x: round(c.x - sign(s.vx) * 14), y: round(F.clamp(s.y, c.y - 74, c.y - 20)), c }; c.life = c.t + 400; c.rat = 12; break; } },
        draw: (ctx, s, sx, sy, F2) => { const h2 = pt(e, F2, 'handN'), cx = s.x - sx, cy = s.y - sy, K = (n, x, y) => { const a = e.atlas; e.atlas = LOOSE; F2.drawFrame(ctx, e, n, round(x - cx), round(y - cy), false, null); e.atlas = a; }; const q = hypot(s.vx, s.vy) || 1, x = s.x - (s.vx / q) * 20, y = s.y - (s.vy / q) * 20; chain(K, h2[0], h2[1], x, y, 0); K('hook' + dirIndex(s.vx, s.vy, 16), x, y); },
        onEnd: (s, F2) => { e.bit = s.t < s.life && F2.p.inv >= 50 && !e.snag; e.hb = { x: s.x - (s.vx / 7.5) * 20, y: s.y - (s.vy / 7.5) * 20, vy: 0 }; } });
    }
    if (e.at < t0 || (e.hk && !e.hk.dead)) { if (e.hk && !e.hk.dead && F.done(e)) e.at = 70; return; }
    e.hk = null; if (e.snag) { e.hb = null; go(e, F, 'snag'); F.sfx('clang'); F.shake(3); F.debris(e.snag.x, e.snag.y, 6, RUST); return; }
    F.anim(e, 'reel_in', true); e.hw = 0; if (e.bit) { e.pull = 60; F.sfx('squelch'); } else F.sfx('clank'); return;
  }
  e.hw++; if (e.pull > 0) return; if (e.bit) { e.bit = false; e.hb = null; begin(e, F, 'flail'); e.quick = true; return; }
  if (home(e, F, 9) || e.hw > 90) { e.hb = null; rest(e, F, P2 ? 39 : 45); }
}
// the hook on its way home along the flags; true once he has it
function home(e, F, v) { const q = e.hb; if (!q) return true; const h = pt(e, F, 'handN'), d = h[0] - q.x; if (abs(d) > 46) { q.vy = min(8, (q.vy || 0) + 0.5); q.y = min(e.fl - 5, q.y + q.vy); q.x += sign(d) * min(v, abs(d)); if (e.t % 9 === 0 && q.y > e.fl - 8) { F.sfx('tick'); F.debris(q.x, e.fl - 3, 1, SPARK); } } else { q.x += d * 0.35; q.y += (h[1] + 6 - q.y) * 0.35; if (hypot(d, h[1] + 6 - q.y) < 9) { e.hb = null; return true; } } return false; }

// ---------------------------------------------------------------- the snag: it is fast in one of his own cages. He digs his heels in and hauls, and it holds
function snag(e, F) { const S = e.snag; if (!S) { rest(e, F, 10); return; } if (e.tm === 1) { const s = sign(S.x - e.x); if (s) e.face = s; } if (e.tm % 7 === 0) { S.c.rat = 6; F.sfx('door'); F.shake(1); } if (e.tm >= SNAG) { go(e, F, 'flat'); F.sfx('groan'); F.shake(5); } }

// ---------------------------------------------------------------- the cages: his weight on the chains in the dark, and barred lights come up on the flags
function cages(e, F, P2) {
  const p = F.p, n = P2 ? 4 : 3;
  if (is(F, e, 'yank')) { F.sfx('door'); F.sfx('clank'); F.shake(3); for (let i = 0; i < n; i++) { const x = F.clamp(p.x + (i - (n - 1) / 2) * 78 + F.rnd(-12, 12), 60, F.G.rw - 60); if (F.solid(x, e.fl + 4)) e.cages.push({ x, y: e.fl - UP - 4, st: 'in', t: 0, vy: 0, lean: 0 }); } }
  if (e.at === at(F, e, 'yank') + 20) F.sfx('door'); if (F.done(e)) rest(e, F, P2 ? 39 : 45);
}

// ---------------------------------------------------------------- the lock-up: one cage on its wheel, run along the beam after him
function lock(e, F, P2) {
  const c = e.cages.find((q) => q.lock && /^(in|ride|drop|fall)$/.test(q.st)), p = F.p;
  if (e.anim === 'lock') {
    if (!c) { rest(e, F, 20); return; } if (c.st === 'ride') { const d = abs(p.x - c.x); c.on = d < 16 ? (c.on || 0) + 1 : 0; if (c.on > 9 || c.t > (P2 ? 190 : 170)) { c.st = 'drop'; c.t = 0; F.sfx('clank'); F.sfx('door'); } } if (e.t % 12 === 0) F.sfx('tick');
    if (c.st === 'fall') { F.anim(e, 'letgo', true); F.sfx('swing'); } return;
  }
  if (F.done(e) || (!c && e.at > 30 && e.cages.some((q) => q.st === 'shut'))) rest(e, F, 24);
}
// and when it has come down on himself
function jam(e, F) {
  for (const k of ['a', 'b']) if (is(F, e, k)) { F.sfx('clang'); F.shake(3); } if (e.at % 22 === 0 && e.at < at(F, e, 'loose')) { F.sfx('door'); F.debris(e.x + e.face * 26, e.fl - 120, 3, RUST); } if (e.at > 24 && e.at < at(F, e, 'loose')) F.nudge(e, sin(e.at * 0.14) * 0.9);
  if (is(F, e, 'off')) { F.sfx('clank'); F.sfx('groan'); } if (is(F, e, 'hurl')) { F.sfx('clang'); F.sfx('thud'); F.shake(7); F.freeze(3); const x = e.x + e.face * 92; e.fx.push({ n: 'wreck', k: 5, per: 6, t: 0, stay: 90, x, y: e.fl, f: e.face < 0 }); F.debris(x, e.fl - 14, 10, RUST); F.spawnFx('dust', x, e.fl, { front: true }); } if (F.done(e)) { e.lockT = 1100; rest(e, F, 14); }
}

// ---------------------------------------------------------------- the grab: a scoop along the flags; what he gets he holds up, and throws down the room
const holdHim = (F, x, y) => { const p = F.p; p.x = F.clamp(x, 14, F.G.rw - 14); p.y = y; p.vx = p.vy = 0; p.state = 'hurt'; p.hurtT = 20; p.onGround = false; p.atk = null; p.inv = max(p.inv, 6); };
function grab(e, F, P2) {
  const p = F.p, h0 = at(F, e, 'hit'), a = at(F, e, 'go'); if (e.at < a - 8) F.face(e); if (is(F, e, 'go')) F.sfx('swingHeavy');
  if (e.at === h0 - 1) e.fx.push({ n: 'swipe', k: 1, per: 6, t: 0, x: e.x, y: e.fl, f: e.face < 0 });
  if (e.at >= h0 - 1 && e.at < h0 + 4 && !e.hitOnce) {
    const x0 = e.face > 0 ? e.x + 6 : e.x - 104, c = e.cages.find((q) => q.st === 'shut' && q.x + 18 > x0 && q.x - 18 < x0 + 98); const got = p.inv <= 0 && !c && F.strike(e, [6, -56, 98, 56], Math.ceil(F.st(e).atk * 0.3));
    if (c) { e.hitOnce = true; burst(e, F, c); if (p.inv <= 0) blow(e, F, 0.12, e.x); F.shake(8); } else if (got) { e.hitOnce = true; if (!p.dead) { e.grabT = P2 ? 330 : 420; go(e, F, 'fling'); F.shake(6); F.freeze(4); F.sfx('squelch'); carry(e, F); return; } }
  }
  if (e.at === h0 + 1) { F.shake(3); F.sfx('step'); F.spawnFx('dust', e.x + e.face * 92, e.fl); } if (F.done(e)) { e.grabT = max(e.grabT, 150); rest(e, F, P2 ? 28 : 34); }
}
const carry = (e, F) => { const h = pt(e, F, 'handN'); holdHim(F, h[0] + e.face * 2, min(e.fl, h[1] + 30)); };
function fling(e, F, P2) {
  const p = F.p; if (p.dead) { if (F.done(e)) rest(e, F, 20); return; } if (e.at < at(F, e, 'let')) { carry(e, F); if (is(F, e, 'back')) F.sfx('groan'); if (is(F, e, 'round')) F.sfx('swingHeavy'); return; }
  if (is(F, e, 'let')) { carry(e, F); p.inv = 0; blow(e, F, 0.11, e.x); if (!p.dead) { p.state = 'hurt'; p.hurtT = 30; p.vx = e.face * 6.4; p.vy = -4.4; p.onGround = false; p.inv = 90; } F.shake(6); F.sfx('thud'); }
  if (F.done(e)) rest(e, F, P2 ? 28 : 36);
}

// ---------------------------------------------------------------- the furnace (from half his life): the stove thrown open, and what is in it bowled along the flags
function furnace(e, F) {
  const st = F.st(e); if (is(F, e, 'latch')) F.sfx('door'); if (is(F, e, 'wide')) { F.sfx('shot'); F.shake(5); const g = pt(e, F, 'gr'); spark(F, g[0], g[1], 12); }
  for (const n of [1, 2, 3]) { if (e.at === at(F, e, 'dip' + n) - 2) F.face(e); if (is(F, e, 'dip' + n)) { F.sfx('hiss'); const g = pt(e, F, 'gr'); spark(F, g[0], g[1], 5); }
    if (e.at === at(F, e, 'bowl' + n)) { F.sfx('swingHeavy'); F.shake(3); const h = pt(e, F, 'handF'), f = e.face; for (const [i, big] of [[0, 1], [1, 0]]) F.shoot(e, { x: h[0] - f * i * 20, y: e.fl - (big ? 7 : 5), vx: f * 3.4, vy: 0, r: big ? 6 : 5, dmg: Math.ceil(st.atk * 0.8), life: 150, ghost: true, own: true, glow: 30, think: (s, F2) => { if (F2.solid(s.x + s.vx * 2, s.y - 8)) { s.dead = true; F2.debris(s.x, s.y, 4, SPARK); } if (s.t % 7 === 0) F2.debris(s.x - f * 6, s.y, 1, SPARK); },
      draw: (ctx, s, sx, sy, F2) => { const a = e.atlas; e.atlas = LOOSE; F2.drawFrame(ctx, e, (big ? 'coal' : 'coals') + ((s.t >> 2) & 3), round(sx), round(sy), f < 0, null); e.atlas = a; } }); } }
  if (is(F, e, 'shut')) { F.sfx('door'); F.shake(2); } if (F.done(e)) rest(e, F, 34);
}

// ---------------------------------------------------------------- half his life: the lantern broken on the flags, and the oil alight
function smash(e, F) {
  const L = e.lan, h = at(F, e, 'hit'); if (e.tm === 1) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; e.hb = null; F.face(e); }
  if (is(F, e, 'mid')) { L.mode = 'slam'; F.sfx('swingHeavy'); } if (L.mode === 'slam') { L.u = F.clamp(0.4 + (e.at - at(F, e, 'mid')) * 0.15, 0, 1); L.smear = e.at <= h + 2 ? smearOf(L.u) : e.at < h + 7 ? 5 : -1; if (e.at > h + 8) L.mode = 'lie'; }
  if (e.at === h + 1) { const x = e.x + e.face * LAND; L.u = 1; F.shake(14); F.freeze(6); F.sfx('thud'); F.sfx('candle'); F.sfx('gore'); e.broken = true; e.shards = { x: x + e.face * 14, t: 0 }; e.fx.push({ n: 'blaze', k: 5, per: 5, t: 0, x, y: e.fl }); spark(F, x, e.fl - 8, 18); zap(F, x - 26, e.fl - 34, 52, 34, F.st(e).atk, e.x);
    for (let i = -2; i <= 2; i++) { const q = x + i * 36; if (q > 24 && q < F.G.rw - 24 && !F.solid(q, e.fl - 8)) e.oil.push({ x: q, y: e.fl, t: -abs(i) * 7, life: 640 + F.irnd(0, 160), ph: i & 3 }); } }
  if (is(F, e, 'roar')) { L.mode = 'hang'; F.sfx('groan'); F.sfx('cast'); F.shake(6); const g = pt(e, F, 'gr'); spark(F, g[0], g[1], 14); } if (F.done(e)) { e.ph = 2; rest(e, F, 22); }
}
