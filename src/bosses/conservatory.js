// The boss of conservatory: Mother Nettle. Art: tools/art/bosses/conservatory.mjs -> atlas boss_conservatory.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// She is rooted in the glasshouse's central bed and never moves; the fight is about reading her arms, and about the vine
// she leaves lying on the floor.
//   Low lash   the near arm swings back and DOWN with the vine coiled in the fist (the coil on the floor at her side, held
//              38 ticks): the arm comes down over her root mound and the vine cracks out along the floor, from her mound to
//              300 px out. Jump it: standing in at her feet is no shelter, the arm comes down there first.
//   THE TREAD (her own). A low vine that has cracked falls slack along the floor and lies there 40 ticks (30 in phase two)
//              before she draws it in. Come down on it out of a jump and it is pinned under his boots: she heaves on it every
//              third of a second (the bloom shudders) and it does not come, and she hangs bent over her bed by the caught
//              arm while he walks in along it. Only then is her bark open: his own blade bites deep. Three blows of his own
//              blade (and she reels, cut), 150 ticks (120), or his feet off the vine for 8 ticks, and she tears it free. Only a
//              landing pins it: a man who stands where it fell (a masher struck at her feet) pins nothing. A high vine never
//              lies.
//   High lash  (from half life) the arm goes UP over her hood with the coil: the vine cracks out level at a standing man's
//              head, from her mound outward. Crouch. Jumping it is a hit in the air.
//   Root spikes  both arms rise and are driven into the bed: the earth heaves in a line running out to him and one mound
//              under his feet, 40 ticks, then thorned roots burst up where it heaved. Step off the heaving ground.
//   Seed volley  she rears and the bloom at her breast swells and opens: barbed seeds arc out and come down round him
//              (three, five in phase two) on marks set on his floor while they fly (the one aimed at him wider than his boots,
//              two posts rising either side of him as it falls), each as hard as a spike. A blade does not
//              turn them: step out from under them, into a gap. Those that land split and walk at him as sprouts (one blow
//              kills one; three at most). A man on a ledge, a gallery or a ring gets the seeds and nothing else: they come
//              down on his own boards, and the sprouts walk them.
// Bark: outside the strain a blow bites a tenth (a grey number, a chip of bark, no flash); on the strained arm his own blade
// bites double. His weapon counts in a narrow spread: a weakness (fire, slash) a quarter more (fire on a blade .4 more), a
// resistance (earth, thrust) a quarter less. A familiar, a spell, a thrown or a shot weapon bites half on the strained arm
// and never counts toward the tear.
// At half life she roars and the bramble bed grows over the glasshouse floor from both walls in two and a half seconds:
// the thorns hurt whoever stands in them (and throw him back towards her), so the fight moves in to the clear ground
// either side of her, where a vine can still be trodden, onto the ledges and the rings, or out to the foot of the walls.
// She does not hurt by touch, and a man cannot walk through her mound: he is put back out to the side he came from. She
// starts nothing while a seed or a token of the house's volley is in the air, or while its guard (Briar shell: she stoops
// over her bed, the pose `unplunge`) is up, and the guard waits two seconds after she tears a vine free.
// Numbers at the glasshouse's depth (14: hp 3619, atk 57) against the hero there (158 life, 30 armour): lash 21, spike 27,
// seed 27, sprout 4, bramble 5, token 10; no five of them end him. His practice sword (a slash) bites 6 on bark and about
// 115 on the strained arm, so the fight is about seven treads.
import { WEAPONS } from '../arms.js';

const FLOOR_TELL = 40;   // ticks the earth heaves before a spike breaks it
const BARK = 1 / 10;     // what a blow bites outside the strain
const LASH = 0.9;       // a lash's weight (of her attack): the commonest blow, a little under the spikes and the seeds
const OPEN = 2;          // what his own blade bites on the strained arm: the bark is split, it goes in deep
const WEAK = ['fire', 'slash'], RESIST = ['earth', 'thrust'];
const TEARS = 3;         // blows of his own blade on the strained arm before she tears the vine free
const STRAIN = [150, 120], SLACK = [40, 30], OFF = 8;   // ticks: the strain at most, the vine lying slack, his feet off it
const TREAD = [30, 296]; // the slack vine along the floor, px out from her middle (the foot of her mound to its tip)
const BARKC = ['#35212a', '#4a2f31', '#63433a', '#2c6a36'], LEAVES = ['#1a4a32', '#2c6a36', '#4e8c3c'];

export default {
  area: 'conservatory', id: 'conservatory', name: 'Mother Nettle',
  hp: 350, atk: 13, def: 2, xp: 420, gold: [70, 130], w: 26, h: 112, touch: 0, armour: true,
  weak: WEAK, resist: RESIST,

  // ---- the glasshouse: potting galleries climbing both walls of the dome in a stagger, a jump apart; a gallery each side
  // reaching in towards her bed, with a grapple ring above its end to swing over her and over the thorns; the bed itself
  // in the middle
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const a = Math.round(W * 0.06), b = Math.round(W * 0.18);
    for (let i = 1; i <= 8 && F0 - 4 * i >= 8; i++) L(i % 2 ? a : b, 6, F0 - 4 * i);   // the climb up the glass
    const c = Math.round(W * 0.31); L(c, 5, F0 - 10);                                  // the galleries reaching in
    const g = Math.round(W * 0.4), up = F0 - 17; A.ring(g, up); A.ring(W - 1 - g, up);   // the rings, over the bed's edge
  },

  init(e, F) {
    e.state = 'wait'; e.cd = 70; e.face = -1; e.phase = 1; e.spikes = []; e.bramble = 0; e.last = []; e.vine = null; e.bag = []; e.marks = [];
    e.pins = 0; e.tears = 0; e.pAir = false; e.pside = 0;
    const r = F.G.room; e.x = Math.round(r.w * F.TILE / 2); e.floor = e.y;
    e.box = [e.x - 26, e.y - 132, 52, 112];
  },

  // BARK: a tenth of a blow, unless the vine is pinned and she strains on it
  incoming(e, raw, a) {
    if (!raw) return 0;
    const kind = a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind; let m = 1;
    for (const t of [a.cls, kind, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const want = m >= 2 ? 1.4 : m > 1 ? 1.25 : m < 1 ? 0.75 : 1;   // the narrow spread (the core gave it m)
    return Math.max(1, Math.round(raw * (want / m) * (open(e) ? (own(a) ? OPEN : 0.5) : BARK)));
  },
  hit(e, dmg, a, F) {
    if (open(e)) { if (own(a)) e.tears++; return true; }   // the strained arm: it bites deep (incoming)
    if (e.hp <= dmg) return true;
    // bark: a grey number where the blade met her, a chip of bark, no flash
    e.flash = 0; e.hp -= dmg; e.chips = (e.chips || 0) + 1;
    if (!a.quiet) { const b = e.box, hx = F.clamp(F.p.x + F.p.face * 20, b[0] + 6, b[0] + b[2] - 6), hy = F.clamp(F.p.y - 40, b[1] + 10, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, BARKC); }
    return false;
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.72 : 1, ph = P2 ? 1 : 0;
    e.box[0] = e.x - 26; e.box[1] = e.y - 132;
    tickSpikes(e, F); tickBramble(e, F); shove(e, F); unwedge(e, F);
    for (const m of e.marks) m.t++; e.marks = e.marks.filter((m) => m.t < m.n);
    const landed = p.onGround && e.pAir; e.pAir = !p.onGround;
    e.t2 = (e.t2 || 0) + 1;
    // half life: the roar, and the bramble bed begins to grow
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover')) { e.phase = 2; go(e, F, 'roar', 'roar'); F.sfx('groan'); F.shake(8); e.vine = null; e.bag = []; return; }
    switch (e.state) {
      case 'wait': {
        F.face(e); F.anim(e, 'idle');
        // one thing to read at a time: nothing new while a seed or a token is in the air, or while the guard is up
        if (e.cd <= 1 && (guarded(e) || aloft(e, F)) && (e.air = (e.air || 0) + 1) < 300) { e.cd = 1; break; }
        if (--e.cd > 0) break;
        e.air = 0;
        const high = p.onGround ? p.y < e.floor - 24 : p.y < e.floor - 96;   // on a ledge, a gallery, a ring
        let pick;
        if (high) pick = 'bloom';
        else if (ad >= 300) pick = e.last[0] === 'plunge' ? 'bloom' : 'plunge';   // past the vine's reach
        else { if (!e.bag.length) e.bag = (P2 ? ['lashLo', 'lashHi', 'lashLo', 'plunge', 'lashHi', 'bloom', 'lashLo', 'lashHi'] : ['lashLo', 'lashLo', 'plunge', 'lashLo', 'bloom']).sort(() => F.rnd() - 0.5); pick = e.bag.shift(); }
        if (!high && e.last.length >= 2 && e.last[0] === pick && e.last[1] === pick) pick = pick === 'plunge' ? 'bloom' : 'plunge';
        if (e.force) { pick = e.force; e.force = null; }   // a test can ask for one
        e.last.unshift(pick); e.last.length = 2; F.face(e);
        if (pick === 'lashLo' || pick === 'lashHi') { e.lo = pick === 'lashLo'; go(e, F, 'lashWind', e.lo ? 'lashLoWind' : 'lashHiWind'); e.hold = Math.round(16 * k); }
        else if (pick === 'plunge') { go(e, F, 'plungeWind', 'plungeWind'); e.hold = Math.round(14 * k); }
        else { go(e, F, 'bloomWind', 'bloomWind'); e.hold = Math.round(12 * k); }
        break;
      }
      // the tell: the wind-up plays, then is held; the arm says which lash is coming
      case 'lashWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'lash', e.lo ? 'lashLo' : 'lashHi'); F.sfx('swingHeavy'); e.vine = { t: 0, lo: e.lo, dir: e.face, hit: false }; } break;
      case 'lash': {
        const v = e.vine; v.t++;
        const reach = vineReach(v.t);
        if (reach > 0 && v.t < 16 && !v.hit && !p.dead) {
          // it runs from her mound out to the vine's head, a hand off the floor (jump) or at a man's head (crouch)
          const hd = anchor(e, F, 'hn'), x0 = e.x + 26 * v.dir, x1 = e.x + (hd[0] + reach) * v.dir, y = e.floor, box = v.lo ? [y - 20, 20] : [y - 58, 20];
          if (F.overlap(hb(p), [Math.min(x0, x1), box[0], Math.abs(x1 - x0), box[1]])) { F.hurt(Math.round(F.st(e).atk * LASH), e.x); v.hit = true; }
        }
        if (v.t === 9) { F.sfx('hit'); F.shake(3); }
        if (v.lo && v.t === 16) { v.slack = true; v.st = SLACK[ph]; e.state = 'slack'; e.at = 12; F.sfx('step'); F.spawnFx('dust', e.x + v.dir * 170, e.floor, { front: true }); break; }
        if (F.done(e)) { e.vine = null; recover(e, F, 26); }
        break;
      }
      // the low vine lies slack along the floor: come down on it and it is pinned
      case 'slack': {
        const v = e.vine; e.at = 12;   // (held bent over, the arm along the floor)
        if (landed && onVine(e, p)) { pin(e, F); break; }
        if (--v.st <= 0) { drawIn(e, F); }
        break;
      }
      // pinned: she strains on it, bent over her bed; her bark is open
      case 'strain': {
        const v = e.vine, tug = e.strainT % 20; e.strainT++;
        e.at = tug < 6 ? 3 : 12;   // she heaves on it every third of a second (the bloom shudders), then hangs bent again
        if (onVine(e, p)) e.off = 0; else e.off++;
        if (tug === 0) { F.shake(2); F.debris(e.x + v.dir * 20, e.y - 90, 2, LEAVES); F.sfx('step'); }
        if (e.tears >= TEARS || e.off > OFF || e.strainT >= STRAIN[ph]) tear(e, F);
        break;
      }
      case 'draw': {   // the vine drawn in (or torn free): her arm comes back up, the vine whips home
        const v = e.vine; if (v) { v.t++; if (vineReach(v.t) <= 0) e.vine = null; }
        if (F.done(e)) { e.vine = null; if (e.reel) { e.reel = false; go(e, F, 'reel', 'hurt'); } else recover(e, F, 26); }
        break;
      }
      case 'reel': if (F.done(e)) recover(e, F, 18); break;   // torn open by his three cuts, she reels back
      case 'plungeWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'plunge', 'plunge'); } break;
      case 'plunge': {
        if (e.at === 4) { F.shake(6); F.sfx('thud'); spikeLine(e, F, P2); }
        if (F.done(e)) { F.anim(e, 'plungeHold'); e.state = 'plungeHold'; e.hold = FLOOR_TELL + 40; }
        break;
      }
      case 'plungeHold': if (--e.hold <= 0) { go(e, F, 'unplunge', 'unplunge'); } break;
      case 'unplunge': if (F.done(e)) recover(e, F, 26); break;
      case 'bloomWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'bloomSpit', 'bloomSpit'); F.sfx('cast'); seeds(e, F, P2 ? 5 : 3); } break;
      case 'bloomSpit': if (F.done(e)) recover(e, F, 30); break;
      case 'roar': {
        if (e.at % 12 === 0) F.shake(5);
        if (e.at === 14) { e.bramble = 1 / 150; F.sfx('rise'); }
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(26, 48) : F.irnd(44, 72); } break;
    }
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    drawBramble(ctx, e, F, cx, cy);
    for (const s of e.spikes) F.drawFrame(ctx, e, 'spike_' + spikeFrame(s), s.x - cx, s.y - cy, s.flip, null);
    if (!e.dying) for (const m of e.marks) {   // the seed coming down on him: two posts either side of his boots, rising as it falls
      const k = Math.min(1, m.t / Math.max(1, m.n * 0.6)), h = 4 + Math.round(10 * k), c = (m.t >> 2) & 1 ? '#ff7a6a' : '#ffd84a';
      for (const d of [-16, 14]) { const x = Math.round(m.x - cx + d), y = Math.round(m.y - cy); ctx.fillStyle = c; ctx.fillRect(x, y - h, 2, h); ctx.fillStyle = '#fff7d6'; ctx.fillRect(x, y - h - 1, 2, 1); }
    }
    F.drawAnim(ctx, e, sx, sy);
    const v = e.vine; if (v && (v.slack || v.pinned || vineReach(v.t) > 0)) {
      const hd = anchor(e, F, 'hn'), f = v.slack || v.pinned ? 4 : vineFrame(v.t);   // (slack: the vine lying along the floor)
      F.drawFrame(ctx, e, 'vine_' + (v.lo ? 'lo' : 'hi') + '_' + f, sx + hd[0] * e.face, sy + hd[1], e.face < 0, null);
    }
    if (e.dying && e.leaves) for (const l of e.leaves) F.drawFrame(ctx, e, 'leaf_' + ((l.t >> 3) & 3), l.x - cx, l.y - cy, l.vx < 0, null);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.vine = null; e.spikes.length = 0; e.dt = 0; e.leaves = [];
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // her death: a shudder and a shriek, the leaves come off her as she sags over the root, the brambles wither with her
  dieThink(e, F) {
    e.dt++;
    if (e.dt < 14 && e.dt % 3 === 0) F.shake(7);
    if (e.dt % 5 === 0 && e.dt < 90) { const b = e.box; e.leaves.push({ x: e.x + F.rnd(-40, 40), y: e.y - F.rnd(40, 140), vx: F.rnd(-0.6, 0.6), vy: F.rnd(0.2, 0.6), t: F.irnd(0, 30) }); if (e.dt % 15 === 0) F.spawnFx('burst', e.x + F.rnd(-24, 24), b[1] + F.rnd(10, 90)); }
    if (e.dt === 30 || e.dt === 60) { F.sfx('squelch'); F.debris(e.x, e.y - 80, 14, ['#1a4a32', '#2c6a36', '#4e8c3c', '#c8466e']); }
    if (e.dt === 50) { F.shake(10); F.sfx('thud'); }
    for (const l of e.leaves) { l.t++; l.x += l.vx + Math.sin(l.t * 0.08) * 0.4; l.y += l.vy; }
    e.leaves = e.leaves.filter((l) => l.y < e.y);
    if (e.bramble > 0) e.bramble = Math.max(0, e.bramble - 0.012);
    if (F.done(e) && e.dt > 120) F.gone(e);
  },
};

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const open = (e) => e.state === 'strain';
const own = (a) => !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // his own swung blade
const guarded = (e) => { const q = e.counterArt; return !!(q && !q.fired && !q.cancelled); };
const aloft = (e, F) => (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.sprout && (s.token || !s.stuck));
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
// a point carried in the art's meta for this frame (hand, bloom), relative to her feet, facing right
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [60, -40]; }
// the lash cracks out: px of vine past her hand at tick t of the strike, and the drawn frame
const VR = [0, 0, 60, 60, 60, 130, 130, 130, 200, 236, 236, 236, 236, 236, 236, 236, 150, 150, 150, 60, 60];
const vineReach = (t) => (t < VR.length ? VR[t] : 0);
const vineFrame = (t) => (t < 5 ? 0 : t < 8 ? 1 : t < 9 ? 2 : t < 13 ? 3 : t < 16 ? 4 : t < 19 ? 5 : 0);

// ---- the tread: his feet on the slack vine, on the floor
function onVine(e, p) { const v = e.vine, d = (p.x - e.x) * (v ? v.dir : 0); return !!v && p.onGround && !p.dead && Math.abs(p.y - e.floor) < 4 && d >= TREAD[0] && d <= TREAD[1]; }
function pin(e, F) {
  const v = e.vine, p = F.p; v.slack = false; v.pinned = true; e.state = 'strain'; e.strainT = 0; e.tears = 0; e.off = 0; e.pins++;
  F.freeze(4); F.shake(5); F.sfx('thud'); F.spawnFx('dust', p.x, e.floor, { front: true }); F.debris(p.x, e.floor - 2, 5, LEAVES);
}
function tear(e, F) {   // she rips it out from under him and rights herself
  const v = e.vine; v.pinned = false; v.slack = false; v.t = 15; e.state = 'draw'; e.at = 21; e.replyAt = e.t + 120; e.reel = e.tears >= TEARS;
  F.sfx('squelch'); F.shake(4); F.debris(e.x + v.dir * 60, e.floor - 6, 6, LEAVES);
}
function drawIn(e, F) { const v = e.vine; v.slack = false; v.t = 15; e.state = 'draw'; e.at = 21; }

// she is a mound of root and stem: a man is put back out of it each tick, to the side he came from
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying) { e.pside = 0; return; }
  const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY) { if (!inX) e.pside = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - (b[0] + b[2] / 2)) || e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}
// a blow's knock-back can push his feet into the glasshouse wall (a fault of the core's): while she lives he is put clear
function unwedge(e, F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }

// ---- the root spikes: the earth heaves where each will come, then it breaks
function spikeLine(e, F, both) {
  const p = F.p, G = F.G, dirs = both ? [-1, 1] : [Math.sign(p.x - e.x) || e.face];
  for (const d of dirs) for (let k = 0; k < 9; k++) { const x = e.x + d * (78 + k * 46); if (x < 40 || x > G.rw - 40) break; addSpike(e, F, x, k * 7); }
  addSpike(e, F, F.clamp(p.x, 40, G.rw - 40), 10);   // and one under his feet
}
function addSpike(e, F, x, delay) {
  if (e.spikes.some((s) => Math.abs(s.x - x) < 22)) return;
  const y = F.floorAt(x, e.floor - 8, e.floor + 8, false); if (y === null) return;
  e.spikes.push({ x, y, t: -delay, flip: Math.random() < 0.5, hit: false });
}
const spikeFrame = (s) => (s.t < FLOOR_TELL - 12 ? 0 : s.t < FLOOR_TELL ? 1 : s.t < FLOOR_TELL + 3 ? 2 : s.t < FLOOR_TELL + 6 ? 3 : s.t < FLOOR_TELL + 32 ? 4 : 5);
function tickSpikes(e, F) {
  const p = F.p;
  for (const s of e.spikes) {
    s.t++; if (s.t === FLOOR_TELL) { F.sfx('rise'); F.debris(s.x, s.y - 2, 6, ['#241720', '#35212a', '#4a2f31', '#63433a']); }
    if (s.t >= FLOOR_TELL + 2 && s.t < FLOOR_TELL + 32 && !s.hit && !p.dead && F.overlap(hb(p), [s.x - 8, s.y - 44, 16, 44])) { F.hurt(F.st(e).atk, s.x); s.hit = true; }
  }
  e.spikes = e.spikes.filter((s) => s.t < FLOOR_TELL + 40);
}

// ---- the seed volley: barbed seeds thrown in arcs to fall round him; those that land become sprouts
function seeds(e, F, n) {
  const p = F.p, bl = anchor(e, F, 'bl'), x0 = e.x + bl[0] * e.face, y0 = e.y + bl[1], g = 0.3, fl = p.onGround ? p.y : (F.floorAt(p.x, p.y - 8, e.floor + 4) ?? e.floor);
  for (let i = 0; i < n; i++) {
    let tx = F.clamp(p.x + (i - (n - 1) / 2) * 60 + F.rnd(-4, 4), 40, F.G.rw - 40), fy = F.floorAt(tx, fl - 8, fl + 8);
    while (fy === null && Math.abs(tx - p.x) > 8) { tx += Math.sign(p.x - tx) * 8; fy = F.floorAt(tx, fl - 8, fl + 8); }   // (on his own boards)
    // lobbed high, so that each comes down almost straight onto its mark
    const ty = (fy ?? fl) - 6, top = Math.min(y0, ty) - 96 - ((i * 7) % 20), vy = -Math.sqrt(2 * g * (y0 - top)), T = Math.round(-vy / g + Math.sqrt(2 * (ty - top) / g)), vx = (tx - x0) / T;
    // where it will come down, marked while it flies; the one aimed at him wider than his boots, posts rising either side
    if (i === (n - 1) / 2) { F.rune(tx, (fy ?? fl) - 1, T + 2, { w: 28 }); e.marks.push({ x: Math.round(tx), y: Math.round((fy ?? fl) - 1), t: 0, n: T + 2 }); } else F.rune(tx, (fy ?? fl) - 1, T + 2, { w: 12 });
    F.shoot(e, { x: x0, y: y0, vx, vy, g, r: 4, dmg: F.st(e).atk, stick: 34, life: 400, draw: drawSeed, think: (s) => { if (s.stuck) s.landed = true; }, onEnd: (s, F2) => { if (s.landed) sprout(e, F2, s.x, s.y); } });
  }
}
function drawSeed(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 4)); F.drawFrame(ctx, s, 'seed_' + ((a % 8) + 8) % 8, sx, sy, false, null); }
function sprout(e, F, x, y) {
  if (e.dying || e.dead) return;
  const f = F.floorAt(x, y - 12, y + 16); if (f === null) return;
  if ((F.G.foeShots || []).filter((s) => s.sprout && !s.dead).length >= 3) return;
  F.spawnFx('burst', x, f - 6);
  F.shoot(e, { x, y: f - 8, vx: 0, vy: 0, r: 7, dmg: Math.round(F.st(e).atk * 0.6), parry: true, ghost: true, sprout: true, life: 540, dir: Math.sign(F.p.x - x) || 1,
    think: (s, F2) => {
      const p = F2.p; if (s.t % 40 === 0) s.dir = Math.sign(p.x - s.x) || s.dir;
      const nx = s.x + s.dir * 0.7, fl = F2.floorAt(nx, s.y - 4, s.y + 14); if (fl === null || F2.solid(nx + s.dir * 6, s.y - 4)) s.dir = -s.dir; else { s.x = nx; s.y = fl - 8; }
    },
    draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'sprout_' + ((s.t >> 3) & 3), sx, sy + 8, s.dir < 0, null),
    onEnd: (s, F2) => { F2.spawnFx('burst', s.x, s.y); F2.debris(s.x, s.y, 5, ['#2c6a36', '#4e8c3c', '#c8466e']); } });
}

// ---- the bramble bed (half life on): grows in from both walls; standing in it hurts
const BRAMBLE = [[0.07, 0.35], [0.65, 0.93]];   // fractions of the room's width
function tickBramble(e, F) {
  if (!e.bramble) return; e.bramble = Math.min(1, e.bramble + 1 / 150);
  const p = F.p, W = F.G.rw; if (p.dead || !p.onGround || p.y < e.floor - 2) return;
  for (const [a, b] of BRAMBLE) {
    const x0 = a * W, x1 = b * W, wall = a < 0.5 ? x0 : x1, reach = (x1 - x0) * e.bramble, lo = a < 0.5 ? x0 : x1 - reach, hi = a < 0.5 ? x0 + reach : x1;
    if (p.x > lo && p.x < hi) { F.hurt(Math.ceil(F.st(e).atk * 0.6), wall); return; }
  }
}
function drawBramble(ctx, e, F, cx, cy) {
  if (!e.bramble) return; const W = F.G.rw;
  for (const [a, b] of BRAMBLE) {
    const x0 = a * W, x1 = b * W, left = a < 0.5, reach = (x1 - x0) * e.bramble, n = Math.floor(reach / 32);
    for (let i = 0; i < n; i++) { const x = left ? x0 + i * 32 : x1 - (i + 1) * 32; if (x - cx < -40 || x - cx > F.G.ww + 8) continue; F.drawFrame(ctx, e, 'bramble_' + (i === 0 ? (left ? 3 : 2) : (i & 1)), x - cx, e.floor - cy, false, null); }
    if (reach < x1 - x0 - 1) { const x = left ? x0 + n * 32 : x1 - (n + 1) * 32; F.drawFrame(ctx, e, 'bramble_4', x - cx, e.floor - cy, !left, null); }
  }
}
