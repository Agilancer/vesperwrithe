// The Wing: bats, the brood mother and her young, the vampire bat, the screech bat, the ember bat, the bat cloud,
// gargoyles, rainspout grotesques, chapel cherubs, harpies and carrion crows.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/bats.mjs -> atlas foe_bats.
import { begin, playing, firm, open, pays } from './_beats.js';
const STONE = { weak: ['crush', 'heavy', 'earth'], resist: ['slash', 'thrust', 'stab', 'whip', 'shoot'], bloodless: true, bits: ['#211d29', '#4a4450', '#857d84', '#aaa1a2'] };
const names = (b, n) => Array.from({ length: n }, (_, i) => [b + '_' + i]);
const GUST = names('gust', 8), RING = [0, 1, 2].map((z) => names('ring' + z, 8)), FEATHER = names('feather', 16), ARROW = names('arrow', 16), SPOUT = names('spout', 8);
const OIL = ['oil_0', 'oil_1', 'oil_2'], FIRE = ['oilfire_0', 'oilfire_1', 'oilfire_2', 'oilfire_3'], SPLASH = ['splash_0', 'splash_1', 'splash_2'];
// the index of the frame drawn at a heading (frame i of n faces 360 / n * i degrees clockwise from x+, y down)
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
// which frame of the current animation is showing, and whether it has reached frame i (the meta's `hit`)
const hitAt = (e, F) => { const an = F.an(e); return an && an.hit !== undefined ? an.hit : 2; };
const past = (e, F, i = hitAt(e, F)) => F.frame(e) >= i;
// a harmless shot that only shows (a splash, a puff): its box can never touch him
const show = (e, F, frames, x, y, dur, life) => F.shoot(e, { x, y, frames, dur, life, r: -60, dmg: 0 });
// aim at his chest from (x, y) at speed v
const aim = (F, x, y, v, up = 30) => { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; };
// a missile that turns its picture to face where it flies
const steer = (set) => (s) => { s.frames = set[dirIdx(s.vx, s.vy, set.length)]; };
const steerF = steer(FEATHER), steerA = steer(ARROW), steerS = steer(SPOUT);
const flyBox = [-9, -22, 18, 22], biteBox = [-2, -20, 16, 18];
// the wing's shared beat, one per room: the swoopers (dusk bat, flitter, vampire bat) take turns, each dive at least
// BEAT ticks after the last, and each holds its own slot round him so two never come down on the same frame
const BEAT = 34;
const wing = (F) => { const G = F.G; if (!G.wing || G.wing.room !== G.room) G.wing = { room: G.room, t: -999, n: 0 }; return G.wing; };
const slotOf = (e, F) => { if (e.wslot === undefined) e.wslot = wing(F).n++ % 4; return e.wslot; };
const myTurn = (e, F) => F.G.tick - wing(F).t >= BEAT;
const tookTurn = (F) => { wing(F).t = F.G.tick; };
// a figure of eight about (cx, cy): rx wide, ry tall, a round every 2 pi / w ticks
const eight = (e, F, cx, cy, rx, ry, w, a = 0.08, m = 1.6) => { const u = e.t * w + (e.ph8 ?? (e.ph8 = F.rnd(0, 6))); F.fly(e, cx + Math.sin(u) * rx, cy + Math.sin(u * 2) * ry, a, m); };
// where he stands, or the floor under him when he is in the air
const footOf = (F) => { const p = F.p; return F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y; };
// a shot along the floor at his shins from x: jumped, not ducked
const lowY = (F) => footOf(F) - 9;
// turn [vx, vy] by angle da
const turnV = ([vx, vy], da) => { const c = Math.cos(da), s = Math.sin(da); return [vx * c - vy * s, vx * s + vy * c]; };

// ---- the grotesque's scores (_beats.js): three mouthfuls on a beat, at him, short of him and where he is going; and, for one who
// has come in under it, all that is in the gutter straight down
function spout(e, F, off, lead) {
  const p = F.p, x = e.x + e.face * 14, y = e.y - 22, g = 0.17, tx = p.x + off * e.face + F.clamp((p.vx || 0) * lead, -60, 60), T = F.clamp(Math.abs(tx - x) / 2.6, 26, 60), vx = (tx - x) / T, vy = (p.y - 10 - y - 0.5 * g * T * T) / T;
  F.shoot(e, { x, y, vx, vy, g, frames: SPOUT[0], dur: 99, r: 5, life: 160, think: steerS, onEnd: wet }); F.sfx('squelch');
}
const wet = (s, F) => show(s.from, F, SPLASH, s.x, s.y - 4, 5, 15);
const SPIT = [['gulp', 'attack', 24, { f: 1, tell: 'glint', tip: [12, -24] }], ['spit', 'attack', 7, { f: 4, in: (e, F) => spout(e, F, 0, 0) }], ['gulp', 'attack', 17, { f: 2 }], ['spit', 'attack', 7, { f: 4, in: (e, F) => spout(e, F, -46, 0) }], ['gulp', 'attack', 17, { f: 2 }], ['spit', 'attack', 7, { f: 4, in: (e, F) => spout(e, F, 0, 34) }], ['spent', 'attack', 36, { f: 6 }]];
const POUR = [['swell', 'attack', 28, { f: 2, tell: 'heavy', tip: [14, -20], in: (e, F) => { F.rune(e.x + e.face * 16, F.floorAt(e.x + e.face * 16, e.y - 4, e.y + 160) ?? e.y, 30, { w: 34 }); } }],
  ['pour', 'attack', 9, { f: 4, hit: [-6, -30, 46, 34], in: (e, F) => { F.sfx('squelch'); for (const d of [10, 18]) F.shoot(e, { x: e.x + e.face * d, y: e.y - 12, vx: 0, vy: 2, g: 0.2, frames: SPOUT[2], dur: 99, r: 6, life: 90, ghost: false, think: steerS, onEnd: wet }); } }], ['spent', 'attack', 40, { f: 6 }]];
// oil let fall: where it comes down it burns a while
function oil(e, F, x, vx = 0) {
  const dmg = F.st(e).atk; F.shoot(e, { x, y: e.y + 2, vx, vy: 0.6, g: 0.16, frames: OIL, dur: 4, r: 3, life: 260, stick: 100, dmg, think: burning });
}
function burning(s, F) {
  if (!s.stuck) return; if (!s.lit) { s.lit = true; s.frames = FIRE; const f = F.floorAt(s.x, s.y - 10, s.y + 18); if (f !== null) s.y = f - 4; F.sfx('candle'); }
  const q = F.p; if (s.t % 20 === 0 && Math.abs(q.x - s.x) < 10 && s.y + 4 > q.y - 54 && s.y < q.y + 2) F.hurt(s.dmg, s.x);
}

export default {
  id: 'bats', name: 'The Wing',
  kinds: {
    duskbat: { name: 'Dusk Bat', areas: ['cloister', 'undercroft', 'chapel', 'stacks', 'aqueduct', 'ossuary', 'oubliette', 'clock'], hp: 7, atk: 6, xp: 4, gold: [0, 2], w: 6, h: 20, fly: true, spawn: 'ceiling', weak: ['wind', 'fire'], touch: 0.7, reel: 12 },
    flitter: { name: 'Belfry Flitter', areas: ['cloister', 'chapel', 'clock', 'ramparts', 'keep'], hp: 3, atk: 5, xp: 2, gold: [0, 1], w: 5, h: 14, fly: true, spawn: 'wave', weak: ['wind'], touch: 0.8 },
    broodmother: { name: 'Brood Mother', areas: ['woods', 'aqueduct', 'ossuary', 'oubliette', 'menagerie'], hp: 60, atk: 10, xp: 32, gold: [4, 12], w: 18, h: 44, fly: true, spawn: 'air', rare: 0.5, weak: ['fire', 'storm'], touch: 0.5, reel: 6 },
    vampbat: { name: 'Vampire Bat', areas: ['woods', 'chapel', 'mirrors', 'oubliette', 'keep', 'spire'], hp: 14, atk: 8, xp: 10, gold: [1, 4], w: 7, h: 22, fly: true, spawn: 'air', weak: ['holy', 'fire'], resist: ['blood', 'dark'], touch: 0.5 },
    screecher: { name: 'Screech Bat', areas: ['woods', 'stacks', 'aqueduct', 'ossuary', 'observatory', 'oubliette'], hp: 12, atk: 8, xp: 9, gold: [1, 3], w: 7, h: 22, fly: true, spawn: 'air', weak: ['wind'], touch: 0.5 },
    lanternbat: { name: 'Ember Bat', flame: { rate: 0.15, embers: 0.06, size: 1, at: [[0, -12, 2]] }, areas: ['undercroft', 'foundry', 'oubliette', 'keep'], hp: 17, atk: 9, xp: 10, gold: [1, 4], w: 7, h: 24, fly: true, spawn: 'air', weak: ['ice'], immune: ['fire'], touch: 0.5 },
    batswarm: { name: 'Bat Cloud', areas: ['woods', 'undercroft', 'aqueduct', 'ossuary', 'oubliette', 'clock'], hp: 16, atk: 4, xp: 12, gold: [1, 4], w: 14, h: 28, fly: true, spawn: 'air', weak: ['fire', 'wind', 'storm'], touch: 0.6, reel: 0, bloodless: true },
    gargoyle: { name: 'Gargoyle', areas: ['cloister', 'chapel', 'clock', 'ramparts'], hp: 30, atk: 12, def: 1, xp: 24, gold: [3, 9], w: 10, h: 30, fly: true, spawn: 'place', armour: true, touch: 0.4, ...STONE },
    grotesque: { name: 'Rainspout Grotesque', turns: false, areas: ['cloister', 'chapel', 'aqueduct', 'ramparts'], hp: 30, atk: 9, def: 2, xp: 16, gold: [2, 6], w: 10, h: 30, spawn: 'place', armour: true, touch: 0.3, ...STONE },
    harpy: { name: 'Harpy', areas: ['woods', 'menagerie', 'clock', 'observatory'], hp: 26, atk: 10, xp: 18, gold: [2, 7], w: 9, h: 40, fly: true, spawn: 'air', weak: ['storm', 'fire'], touch: 0.4 },
    cherub: { name: 'Stone Cherub', areas: ['cloister', 'chapel', 'mirrors'], hp: 18, atk: 8, def: 1, xp: 12, gold: [1, 5], w: 8, h: 34, fly: true, spawn: 'air', touch: 0.4, reel: 5, ...STONE },
    crow: { name: 'Carrion Crow', areas: ['woods', 'cloister', 'ossuary', 'menagerie'], hp: 6, atk: 5, xp: 3, gold: [0, 2], w: 6, h: 14, spawn: 'edge', weak: ['wind', 'storm'], touch: 0.4 },
  },

  init(e, F) {
    e.tm = 0; e.cd = F.irnd(40, 90); e.side = Math.random() < 0.5 ? -1 : 1;
    switch (e.kind) {
      case 'duskbat': if (e.spawned === 'ceiling' || e.placed) { e.x0 = e.x; e.y0 = e.y; go(e, 'hang', F, 'hang'); } else go(e, 'flutter', F, 'fly'); e.tm = F.irnd(40, 90); break;
      case 'flitter': e.dir = e.x < F.p.x ? 1 : -1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6); go(e, 'cross', F, 'fly'); break;
      case 'gargoyle': go(e, 'perch', F, 'perch'); break;
      case 'grotesque': go(e, 'sit', F, 'idle'); e.cd = F.irnd(20, 60); break;
      case 'crow': go(e, 'walk', F, 'walk'); break;
      case 'batswarm': { e.m = []; for (let i = 0; i < 8; i++) e.m.push({ a: (i / 8) * Math.PI * 2, s: F.rnd(0.04, 0.07) * (i & 1 ? 1 : -1), ph: F.irnd(0, 12), r: F.rnd(0.7, 1.15), dx: 0, dy: 0, vy: 0, up: (i % 3) - 1 }); e.rad = 16; go(e, 'drift', F, 'fly'); break; }
      case 'lanternbat': go(e, 'hover', F, 'fly'); e.cd = F.irnd(8, 24); { const self = e; F.G.lights.push({ get x() { return self.x; }, get y() { return self.y - 4; }, a: 0.45, ent: { get broken() { return self.dead || self.dying; } } }); } break;
      default: go(e, 'hover', F, 'fly');
    }
  },

  think(e, F) {
    if (!F.an(e)) return;                         // the art is still on its way
    const p = F.p, st = F.st(e); e.tm++;
    if (playing(e, F)) return; if (e.state === 'idle' && e.kind === 'grotesque') go(e, 'sit', F, 'idle');
    if (e.stag > 0) { e.stag--; return; }
    if ((e.anim === 'hurt' || e.anim === 'hurtAir') && !F.done(e)) { if (st.fly || e.hang) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); } return; }
    if (e.anim === 'hurt' || e.anim === 'hurtAir') { e.anim = ''; this.after(e, F); }
    this[e.kind](e, F, p, st);
  },
  staggered(e, F, on) { if (on) F.anim(e, 'hurt', true); else { e.vx = e.vy = 0; e.anim = ''; this.after(e, F); } },   // (src/stagger.js)
  // where each kind picks up after a blow
  after(e, F) {
    const k = e.kind; F.releaseToken(e);
    if (k === 'duskbat') go(e, 'flutter', F, 'fly'); else if (k === 'gargoyle') go(e, e.ground || e.state === 'land' ? 'leap' : 'hover', F, e.ground || e.state === 'land' ? 'leap' : 'idle');
    else if (k === 'grotesque') go(e, 'sit', F, 'idle'); else if (k === 'crow') go(e, e.hang ? 'fly' : 'walk', F, e.hang ? 'fly' : 'walk');
    else if (k === 'flitter') go(e, 'cross', F, 'fly'); else go(e, 'hover', F, 'fly');
  },

  // ---- the dusk bat: roosts in the vault until he walks under it, then swoops through him and flutters about
  duskbat(e, F, p) {
    const s = e.state;
    if (s === 'hang') { F.anim(e, 'hang'); if (Math.abs(p.x - e.x) < 64 && p.y > e.y && p.y - e.y < 420 && e.tm > 20) { go(e, 'wake', F, 'wake'); F.sfx('jump'); } return; }
    if (s === 'wake') { if (F.done(e)) this.swoop(e, F); return; }
    if (s === 'swoop') { if (!this.swooping(e, F)) { F.releaseToken(e); go(e, 'flutter', F, 'fly'); e.tm = -F.irnd(50, 110); e.n = (e.n || 0) + 1; } return; }
    if (s === 'flutter') {
      const ph = slotOf(e, F) * 1.6, tx = p.x + Math.sin(e.t * 0.045 + e.side + ph) * 56, ty = p.y - 74 - (e.wslot & 1) * 18 + Math.sin(e.t * 0.11 + ph) * 12; F.fly(e, tx, ty, 0.12, 1.7); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx); F.anim(e, 'fly');
      if (e.tm >= 0) {
        if (e.n >= 3 && e.y0 !== undefined) go(e, 'home', F, 'fly');
        else if (!myTurn(e, F) || !F.claimToken(e, 1, 140)) e.tm = -F.irnd(8, 18);   // another is diving: wait for the off-beat
        else { tookTurn(F); go(e, 'windup', F, 'attack'); F.face(e); }
      }
      return;
    }
    if (s === 'windup') { e.vx *= 0.86; e.vy = e.vy * 0.86 - 0.04; F.move(e); if (past(e, F)) this.swoop(e, F); return; }
    if (s === 'home') {
      F.fly(e, e.x0, e.y0, 0.14, 1.8); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx);
      if (Math.abs(e.x - e.x0) < 4 && Math.abs(e.y - e.y0) < 4) { e.x = e.x0; e.y = e.y0; e.vx = e.vy = 0; e.n = 0; go(e, 'hang', F, 'hang'); }
      else if (e.tm > 300) { e.n = 0; go(e, 'flutter', F, 'fly'); }
    }
  },
  // a swoop is a curve from where it is, down through his chest and up the far side
  swoop(e, F) {
    const p = F.p, st = F.st(e), tx = p.x, ty = p.y - 26 + st.h / 2, ex = tx + (tx - e.x) * 0.9, ey = Math.min(e.y, ty - 40) - 6;
    e.sx = e.x; e.sy = e.y; e.ex = ex; e.ey = ey; e.cx = 2 * tx - (e.x + ex) / 2; e.cy = 2 * ty - (e.y + ey) / 2;
    e.dur = F.clamp(Math.hypot(tx - e.x, ty - e.y) / 2.3, 26, 64) * 2; e.face = Math.sign(tx - e.x) || e.face; go(e, 'swoop', F, 'swoop'); F.sfx('dash');
  },
  swooping(e, F) {
    const u = Math.min(1, e.tm / e.dur), a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u, nx = a * e.sx + b * e.cx + c * e.ex, ny = a * e.sy + b * e.cy + c * e.ey;
    if (F.solid(nx, ny - 4) || F.solid(nx, ny - F.st(e).h)) { e.vx = e.vy = 0; return false; }
    e.vx = nx - e.x; e.vy = ny - e.y; e.x = nx; e.y = ny; if (u > 0.55) F.anim(e, 'fly'); return u < 1;
  },

  // ---- the belfry flitter: comes across at his height in a wavering line and dips at him as it passes
  flitter(e, F, p) {
    if (e.state === 'cross') {
      e.x += e.dir * 1.25; e.y = e.y0 + Math.sin(e.t * 0.075 + e.ph) * 14; F.anim(e, 'fly');
      const ahead = (p.x - e.x) * e.dir; if (!e.dipped && ahead > 10 && ahead < 70 && Math.abs(p.y - 30 - e.y) < 60 && myTurn(e, F)) { tookTurn(F); go(e, 'dip', F, 'attack'); e.dipped = true; }
      if (F.solid(e.x + e.dir * 6, e.y - 6)) { e.dir = -e.dir; e.face = e.dir; e.dipped = false; }
      if (e.dipped && (p.x - e.x) * e.dir < -90) { e.dir = -e.dir; e.face = e.dir; e.dipped = false; e.y0 += (slotOf(e, F) & 1 ? -1 : 1) * 10; }   // well past him: wheel round for another pass
      return;
    }
    if (e.state === 'dip') {
      if (!past(e, F)) { e.y -= 0.3; e.aimed = false; return; }
      if (!e.aimed) { e.aimed = true; const [vx, vy] = aim(F, e.x, e.y, 2.6, 24); e.vx = Math.abs(vx) < 1 ? e.dir * 1.6 : vx; e.vy = vy; }
      e.x += e.vx; e.y += e.vy; e.vy *= 0.96; e.face = Math.sign(e.vx) || e.dir;
      if (F.done(e)) { e.y0 = e.y; e.dir = e.face; e.vx = 0; go(e, 'cross', F, 'fly'); }
    }
  },

  // ---- the brood mother: hangs high over him beating slowly; throws the air at him and shakes her young loose
  broodmother(e, F, p) {
    if (e.state === 'hover') {
      if (e.t % 240 === 0) e.side = -e.side;
      F.fly(e, p.x + e.side * 70, p.y - 96 + Math.sin(e.t * 0.03) * 8, 0.05, 0.9); F.face(e); F.anim(e, 'fly');
      if (--e.cd <= 0 && F.seen(e, -20)) { const pups = F.G.enemies.filter((o) => o.mom === e && !o.dead).length; if (pups < 3 && Math.random() < 0.45) go(e, 'shed', F, 'shed'); else go(e, 'buffet', F, 'attack'); }
      return;
    }
    e.vx *= 0.9; e.vy *= 0.9; F.move(e);
    if (e.state === 'buffet' && past(e, F) && !e.fired) { e.fired = true; const [vx, vy] = aim(F, e.x, e.y - 18, 2.6, 26); F.shoot(e, { x: e.x, y: e.y - 18, vx, vy, frames: GUST[dirIdx(vx, vy, 8)], dur: 99, r: 9, life: 150, dmg: F.st(e).atk }); F.shake(3); F.sfx('swingHeavy'); }
    if (e.state === 'shed' && past(e, F) && !e.fired) { e.fired = true; this.pups(e, F, 2); }
    if (F.done(e)) { e.fired = false; e.cd = F.irnd(120, 200); go(e, 'hover', F, 'fly'); }
  },
  pups(e, F, n) { for (let i = 0; i < n; i++) { const b = F.spawn('duskbat', e.x + (i ? 5 : -5), e.y - 14, { lv: e.lv, pup: true, mom: e }); if (b) { b.vy = 1.2; b.vx = (i ? 1 : -1) * 0.8; b.tm = -F.irnd(30, 60); } } F.sfx('squelch'); },

  // ---- the vampire bat: darts about him in sharp zigzags, then cloaks itself, throws its wings open and lunges to drink
  vampbat(e, F, p) {
    const st = F.st(e);
    if (e.state === 'hover') {
      if (e.tm % 26 === 1) { const sd = slotOf(e, F) & 1 ? -1 : 1, zig = (e.zig = -(e.zig || 1)); e.tx = p.x + sd * F.rnd(30, 84) * (zig > 0 ? 1 : 0.5); e.ty = p.y - (zig > 0 ? F.rnd(34, 56) : F.rnd(66, 92)); }   // its own side, high and low by turns
      F.fly(e, e.tx ?? p.x, e.ty ?? p.y - 60, 0.16, 2.1); if (Math.abs(e.vx) > 0.3) e.face = Math.sign(e.vx); F.anim(e, 'fly');
      if (--e.cd <= 0 && F.dist(e) < 120) { if (myTurn(e, F) && F.claimToken(e, 1, 120)) { tookTurn(F); go(e, 'cloak', F, 'attack'); F.face(e); } else e.cd = F.irnd(10, 20); }
      return;
    }
    if (e.state === 'cloak') { e.vx *= 0.85; e.vy *= 0.85; F.move(e); if (past(e, F)) { const [vx, vy] = aim(F, e.x, e.y - 11, 3.5, 30); e.vx = vx; e.vy = vy; e.face = Math.sign(vx) || e.face; go(e, 'lunge', F, null); F.sfx('dash'); } return; }
    if (e.state === 'lunge') {
      F.move(e); const hp0 = F.G.save.hp;
      if (F.strike(e, biteBox, st.atk) && F.G.save.hp < hp0) { const d = hp0 - F.G.save.hp; e.hp = Math.min(e.hpMax, e.hp + d); F.number(e.x, e.y - 30, '+' + d, '#7ad46a'); go(e, 'drink', F, 'drink'); F.sfx('squelch'); return; }
      if (e.tm > 26 || F.done(e)) { F.releaseToken(e); e.cd = F.irnd(70, 130); go(e, 'hover', F, 'fly'); }
      return;
    }
    if (e.state === 'drink') { e.x += (p.x - e.face * 6 - e.x) * 0.3; e.y += (p.y - 26 - e.y) * 0.3; if (e.tm > 34) { F.releaseToken(e); e.vx = -e.face * 2; e.vy = -1.6; e.cd = F.irnd(90, 150); go(e, 'hover', F, 'fly'); } }
  },

  // ---- the screech bat: keeps its distance in figures of eight, crossing over him now and then; shouts rings of sound
  // in three beats that open out (one ring at him, two either side of where he is running, two wide), or dives low
  // as if to bite and shouts a ring along the floor that he must jump
  screecher(e, F, p) {
    const s = e.state;
    if (s === 'hover') {
      if (e.tm > (e.pass ?? (e.pass = F.irnd(150, 230)))) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(150, 230); e.tm = 0; }   // over him to the far side
      const sd = e.side, far = Math.abs(e.x - (p.x + sd * 118)) > 60;
      if (far) F.fly(e, p.x + sd * 118, p.y - 112, 0.12, 2.2); else eight(e, F, p.x + sd * 118, p.y - 70, 34, 14, 0.045, 0.1, 1.6);
      F.face(e); F.anim(e, 'fly');
      if (--e.cd <= 0 && !far && F.seen(e, -10)) {
        if (!F.claimToken(e, 1, 110, 'ranged')) { e.cd = F.irnd(16, 30); return; }
        e.feint = !e.feint && Math.random() < 0.4;
        if (e.feint) { go(e, 'feint', F, 'fly'); F.telegraph(e, 'glint', 14, { hold: false }); F.trail(e, 26); F.sfx('jump'); }
        else { go(e, 'shriek', F, 'attack'); e.fired = 0; e.t0 = 0; }
      }
      return;
    }
    if (s === 'feint') {   // down to his height beside him, then a ring along the floor
      const sd = Math.sign(e.x - p.x) || e.side, ty = lowY(F) + 2; F.fly(e, p.x + sd * 74, ty, 0.3, 3); F.face(e); F.anim(e, 'fly');
      if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 40) { go(e, 'low', F, 'attack'); e.fired = 0; }
      return;
    }
    e.vx *= 0.86; e.vy *= 0.86; F.move(e); F.face(e);
    if (s === 'low') {
      if (past(e, F) && !e.fired) { e.fired = 1; const y = lowY(F), vx = e.face * 2.1, set = RING.map((z) => z[dirIdx(vx, 0, 8)]); F.shoot(e, { x: e.x + e.face * 4, y, vx, vy: 0, frames: set[0], dur: 99, r: 5, life: 130, ghost: true, think: (q) => { q.frames = set[Math.min(2, (q.t / 18) | 0)]; } }); F.sfx('cast'); }
      if (F.done(e)) { F.releaseToken(e); e.vy = -2.6; e.cd = F.irnd(90, 140); go(e, 'hover', F, 'fly'); }
      return;
    }
    // the shriek: three beats, 12 ticks apart, the frame held on its last until the third is out
    if (past(e, F) && e.fired < 3 && e.tm >= e.t0) {
      const x = e.x + e.face * 4, y = e.y - 14, k = e.fired, fan = k === 0 ? [0] : k === 1 ? [-0.13, 0.13] : [-0.34, 0.34], base = k === 1 ? F.leadAim(x, y, 2.1, 0.6) : aim(F, x, y, 2.1);
      for (const da of fan) {
        const [vx, vy] = turnV(base, da), set = RING.map((z) => z[dirIdx(vx, vy, 8)]);
        F.shoot(e, { x, y, vx, vy, frames: set[0], dur: 99, r: 6, life: 120, ghost: true, think: (q) => { q.frames = set[Math.min(2, (q.t / 18) | 0)]; q.r = 6 + Math.min(2, (q.t / 18) | 0) * 2; } });
      }
      e.fired++; e.t0 = e.tm + 12; F.sfx('cast');
    }
    if (F.done(e) && e.fired < 3) e.at--;
    if (F.done(e) && e.fired >= 3 && e.tm >= e.t0) { F.releaseToken(e); e.cd = F.irnd(100, 160); e.t0 = 0; go(e, 'hover', F, 'fly'); }
  },

  // ---- the ember bat: floats over him and lets fall burning oil that clings to the floor, and is off to the roof for more; or
  // it stands off to one side with its lamp turned up, then crosses over his head and lays a line of drops, a stride between
  // each and the next. Struck, it lets fall what it has
  lanternbat(e, F, p) {
    const s = e.state, dx = p.x - e.x;
    if (s === 'hover') {
      F.fly(e, p.x + Math.sin(e.t * 0.02) * 40, p.y - 100, 0.07, 1.3); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx); F.anim(e, 'fly');
      if (--e.cd > 0 || !F.seen(e, 0)) return;
      if (e.turn) { if (F.claimToken(e, 1, 200, 'ranged')) { e.turn = false; e.side = -Math.sign(dx) || 1; go(e, 'aside', F, 'fly'); } else e.cd = 16; }
      else if (Math.abs(dx) < 40 && F.claimToken(e, 1, 90, 'ranged')) { e.turn = true; go(e, 'drip', F, 'attack'); e.fired = false; F.rune(e.x + e.vx * 6, F.floorAt(e.x, e.y, e.y + 200) ?? p.y, 34, { w: 20 }); F.telegraph(e, 'glint', 22, { hold: false, tip: [0, -4] }); }
      return;
    }
    if (s === 'aside') {   // off to one side, on a level
      F.fly(e, p.x + e.side * 104, p.y - 88, 0.2, 2.6); F.face(e);
      if ((Math.abs(e.x - p.x - e.side * 104) < 16 && e.tm > 10) || e.tm > 70) { go(e, 'flare', F, 'attack'); F.telegraph(e, 'glint', 24, { hold: false, tip: [0, -4] }); e.vx = e.vy = 0; }
      return;
    }
    if (s === 'flare') { if (e.at > 14) e.at = 14; e.vx *= 0.8; e.vy *= 0.8; F.move(e); if (e.tm >= 24) { go(e, 'cross', F, 'fly'); e.way = -e.side; e.face = e.way; e.x1 = e.x + e.way * 26; F.sfx('dash'); } return; }
    if (s === 'cross') {
      e.vx = e.way * 2.7; e.vy = 0; F.move(e); if ((e.x - e.x1) * e.way >= 0) { oil(e, F, e.x); e.x1 += e.way * 46; }
      if (e.tm > 78 || F.solid(e.x + e.way * 14, e.y - 8)) { F.releaseToken(e); go(e, 'away', F, 'fly'); }
      return;
    }
    if (s === 'away') { F.fly(e, p.x + (Math.sign(e.x - p.x) || 1) * 120, p.y - 128, 0.1, 1.9); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx); if (e.tm > 54) { e.cd = F.irnd(10, 36); go(e, 'hover', F, 'fly'); } return; }
    e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (e.tm < 22 && F.frame(e) > 2) e.at--;
    if (past(e, F) && !e.fired) { e.fired = true; oil(e, F, e.x, e.vx * 0.5); }
    if (F.done(e)) { F.releaseToken(e); go(e, 'away', F, 'fly'); }
  },

  // ---- the bat cloud: a knot of tiny bats that drifts after him, gathers tight, then pours over him
  batswarm(e, F, p) {
    for (const m of e.m) m.a += m.s;
    if (e.state === 'drift') { e.rad += (16 - e.rad) * 0.05; F.fly(e, p.x, p.y - 30, 0.05, 0.9); F.anim(e, 'fly'); if (--e.cd <= 0 && F.dist(e) < 90) go(e, 'gather', F, 'attack'); }
    else if (e.state === 'gather') { e.rad += (5 - e.rad) * 0.12; e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (e.tm > 26) { go(e, 'rush', F, 'attack'); F.sfx('dash'); } }
    else if (e.state === 'rush') { e.rad += (11 - e.rad) * 0.1; F.fly(e, p.x, p.y - 28, 0.34, 2.7); if (e.tm > 50) { e.cd = F.irnd(80, 140); go(e, 'drift', F, 'fly'); } }
    else { e.rad += (16 - e.rad) * 0.05; F.fly(e, p.x, p.y - 40, 0.05, 0.9); if (e.tm > 30) go(e, 'drift', F, 'fly'); }
  },

  // ---- the gargoyle: a statue on its perch until he has gone by it (or has stood under it too long). It leaps, hangs in the
  // air behind him, and stoops on the place it has marked; where it comes down it is stone again, and he may break it. From
  // the second time on it comes down twice, the second hard on the first, before it sets
  gargoyle(e, F, p) {
    const st = F.st(e), s = e.state;
    if (s === 'perch') {
      F.anim(e, 'perch'); const ad = Math.abs(p.x - e.x); if (ad > 170 || Math.abs(p.y - e.y) > 110 || !F.seen(e, 0)) return; e.nearT = (e.nearT || 0) + 1; const by = ad > 20 && p.face === Math.sign(p.x - e.x);
      if ((by && ad < 130) || e.nearT > 80) { go(e, 'wake', F, 'wake'); if (by) e.at = 20; F.face(e); F.sfx('rise'); } return;
    }
    if (s === 'wake') { if (e.at === 30) F.debris(e.x, e.y - 20, 6, st.bits); if (F.done(e)) { go(e, 'leap', F, 'leap'); } return; }
    if (s === 'leap') { if (F.frame(e) >= 2) { e.y -= 2.4 * Math.max(0.2, 1 - e.tm / 30); e.ground = false; } if (F.done(e)) { go(e, 'hover', F, 'idle'); e.tm = e.two ? -8 : -F.irnd(24, 44); } return; }
    if (s === 'hover') {
      const sd = e.tm < 0 && !e.two ? -p.face : Math.sign(e.x - p.x) || 1; F.fly(e, p.x + sd * 64, p.y - 86, 0.12, 2); F.face(e); F.anim(e, 'idle');
      if (e.tm > 0 && F.seen(e, -16)) { if (!F.claimToken(e, 1, 160)) { e.tm = -14; return; } go(e, 'aim', F, 'attack'); e.tx = F.clamp(p.x + F.clamp((p.vx || 0) * 16, -34, 34), 20, F.G.rw - 20); e.ty = F.floorAt(e.tx, p.y - 30, p.y + 70) ?? p.y; F.rune(e.tx, e.ty, 44, { w: 30 }); F.telegraph(e, 'heavy', 28, { hold: false, tip: [16, -20] }); }
      return;
    }
    if (s === 'aim') {
      e.vx *= 0.8; e.vy = e.vy * 0.8 - 0.05; F.move(e); e.face = Math.sign(e.tx - e.x) || e.face; if (e.tm < 28) { if (past(e, F)) e.at--; return; }
      const ax = e.tx - e.x, ay = e.ty - e.y, d = Math.hypot(ax, ay) || 1; e.vx = (ax / d) * 4.6; e.vy = Math.max(1.2, (ay / d) * 4.6); go(e, 'dive', F, 'dive'); F.sfx('dash'); F.trail(e, 24); return;
    }
    if (s === 'dive') {
      F.strike(e, [-4, -24, 22, 24], st.atk);
      const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null;
      if (f !== null || F.solid(e.x + e.vx + Math.sign(e.vx) * st.w, e.y - 8) || e.tm > 70) { if (f !== null) e.y = f; else { const g = F.floorAt(e.x, e.y - 8, e.y + 300); if (g !== null && g - e.y < 30) e.y = g; } e.vx = e.vy = 0; e.ground = true; F.releaseToken(e); e.two = !e.two && !!e.dives; e.dives = (e.dives || 0) + 1; go(e, e.two ? 'land' : 'stuck', F, 'land'); F.shake(4); F.spawnFx('dust', e.x, e.y, { front: false }); F.sfx('thud'); return; }
      e.x += e.vx; e.y += e.vy; return;
    }
    if (s === 'stuck') { if (F.done(e)) F.anim(e, 'perch'); if (e.tm > 78) { F.face(e); F.debris(e.x, e.y - 20, 5, st.bits); go(e, 'leap', F, 'leap'); } return; }   // it sets where it struck
    if (s === 'land') { if (e.tm > 16) { go(e, 'leap', F, 'leap'); F.face(e); } }
  },

  // ---- the grotesque: sits where the builders set it and spits gutter-water at him in long arcs, three to a breath (SPIT);
  // under its chin he has it poured on his head (POUR). It turns about slowly, being stone
  grotesque(e, F, p) {
    const dx = p.x - e.x, ad = Math.abs(dx), below = p.y - e.y;
    if (e.state === 'turn') { if (F.done(e)) { e.face = -e.face; go(e, 'sit', F, 'idle'); e.cd = Math.max(e.cd, 14); } return; }
    F.anim(e, 'idle'); if (Math.sign(dx) !== e.face && ad < 200 && ad > 8) { go(e, 'turn', F, 'turn'); return; }
    if (--e.cd > 0 || ad > 270 || Math.abs(below) > 150 || !F.seen(e, 0)) return;
    if (ad < 46 && below > -40) { if (begin(e, F, POUR)) e.cd = F.irnd(16, 40); } else if (ad > 30 && begin(e, F, SPIT, 'ranged')) e.cd = F.irnd(16, 40);
  },

  // ---- the harpy: wheels over him; flings a fan of pinions, or drops on him talons first
  harpy(e, F, p) {
    const st = F.st(e), s = e.state;
    if (s === 'hover') {
      const sd = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + sd * 74, p.y - 84 + Math.sin(e.t * 0.06) * 8, 0.09, 1.6); F.face(e); F.anim(e, 'fly');
      if (--e.cd <= 0 && F.seen(e, -10)) { e.alt = !e.alt; go(e, e.alt ? 'fan' : 'rise', F, e.alt ? 'attack' : 'talon'); e.fired = false; }
      return;
    }
    if (s === 'fan') {
      e.vx *= 0.88; e.vy *= 0.88; F.move(e); F.face(e);
      if (past(e, F) && !e.fired) { e.fired = true; const [vx, vy] = aim(F, e.x, e.y - 30, 3, 28), a = Math.atan2(vy, vx);
        for (const da of [-0.22, 0, 0.22]) { const ux = Math.cos(a + da) * 3, uy = Math.sin(a + da) * 3; F.shoot(e, { x: e.x + e.face * 6, y: e.y - 30, vx: ux, vy: uy, frames: FEATHER[dirIdx(ux, uy, 16)], dur: 99, r: 4, life: 140, parry: true, think: steerF }); } F.sfx('swing'); }
      if (F.done(e)) { e.cd = F.irnd(70, 120); go(e, 'hover', F, 'fly'); }
      return;
    }
    if (s === 'rise') { e.vx *= 0.88; e.vy = e.vy * 0.88 - 0.06; F.move(e); F.face(e); if (past(e, F)) { const [vx, vy] = aim(F, e.x, e.y - 10, 3.6, 20); e.vx = vx; e.vy = Math.max(1, vy); go(e, 'dive', F, 'dive'); F.sfx('dash'); } return; }
    if (s === 'dive') {
      F.strike(e, [-2, -18, 18, 20], st.atk); e.x += e.vx; e.y += e.vy;
      const f = F.floorAt(e.x, e.y - 4, e.y + 4); if (f !== null || F.solid(e.x + e.vx + Math.sign(e.vx) * 8, e.y - 20) || e.tm > 50) { e.y = Math.min(e.y, f ?? e.y) - 2; e.vy = -2.2; e.cd = F.irnd(60, 110); go(e, 'hover', F, 'fly'); }
    }
  },

  // ---- the cherub: drifts at the edge of the room in slow eights and strafes across over him to the other edge; looses
  // stone arrows in three beats (one at him, a pair about where he is running to, a wide pair), or stoops low and
  // looses one along the floor
  cherub(e, F, p) {
    const s = e.state;
    if (s === 'hover') {
      if (e.tm > (e.pass ?? (e.pass = F.irnd(170, 250)))) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(170, 250); e.tm = 0; }
      const sd = e.side, far = Math.abs(e.x - (p.x + sd * 104)) > 50;
      if (far) F.fly(e, p.x + sd * 104, p.y - 96, 0.08, 1.8); else eight(e, F, p.x + sd * 104, p.y - 50, 22, 10, 0.035, 0.06, 1);
      F.face(e); F.anim(e, 'fly');
      if (--e.cd <= 0 && !far && F.seen(e, -10)) {
        if (!F.claimToken(e, 1, 120, 'ranged')) { e.cd = F.irnd(16, 30); return; }
        e.feint = !e.feint && Math.random() < 0.35;
        if (e.feint) { go(e, 'feint', F, 'fly'); F.telegraph(e, 'glint', 16, { hold: false }); F.trail(e, 24); F.sfx('jump'); }
        else { go(e, 'draw', F, 'attack'); e.fired = 0; e.t0 = 0; }
      }
      return;
    }
    if (s === 'feint') {
      const sd = Math.sign(e.x - p.x) || e.side, ty = lowY(F) + 18; F.fly(e, p.x + sd * 80, ty, 0.24, 2.6); F.face(e); F.anim(e, 'fly');
      if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 44) { go(e, 'low', F, 'attack'); e.fired = 0; }
      return;
    }
    e.vx *= 0.9; e.vy *= 0.9; F.move(e); F.face(e);
    const loose = (x, y, vx, vy) => F.shoot(e, { x, y, vx, vy, frames: ARROW[dirIdx(vx, vy, 16)], dur: 99, r: 3, life: 160, parry: true, think: steerA });
    if (s === 'low') {
      if (past(e, F) && !e.fired) { e.fired = 1; loose(e.x + e.face * 8, lowY(F), e.face * 3.2, 0); F.sfx('shot'); }
      if (F.done(e)) { F.releaseToken(e); e.vy = -2; e.cd = F.irnd(100, 150); go(e, 'hover', F, 'fly'); }
      return;
    }
    if (past(e, F) && e.fired < 3 && e.tm >= e.t0) {
      const x = e.x + e.face * 8, y = e.y - 26, k = e.fired, fan = k === 0 ? [0] : k === 1 ? [-0.07, 0.07] : [-0.24, 0.24], base = k === 1 ? F.leadAim(x, y, 3.4, 0.6) : aim(F, x, y, 3.4);
      for (const da of fan) { const [vx, vy] = turnV(base, da); loose(x, y, vx, vy); }
      e.fired++; e.t0 = e.tm + 14; F.sfx('shot');
    }
    if (F.done(e) && e.fired < 3) e.at--;
    if (F.done(e) && e.fired >= 3 && e.tm >= e.t0) { F.releaseToken(e); e.cd = F.irnd(110, 160); go(e, 'hover', F, 'fly'); }
  },

  // ---- the crow: struts and pecks on the floor; takes wing and stoops at his face, then lands and struts again. A way
  // its feet cannot take (a wall, a drop, him up on a ledge) it takes on the wing
  crow(e, F, p) {
    const st = F.st(e), s = e.state, dx = p.x - e.x;
    if (s === 'walk' || s === 'idle' || s === 'peck') {   // (the stuck-walker watchdog parks it as idle: still a crow afoot)
      if (!e.ground) { F.anim(e, 'fall'); return; }
      const high = F.dy(e) < -40;
      if (Math.abs(dx) > 70) {
        e.state = 'walk'; F.face(e); F.anim(e, 'walk');
        if ((e.at % 16) < 8) { if (F.navStep(e, e.face * 0.9) > 0) e.blk = (e.blk || 0) + 1; else e.blk = 0; }
      } else {   // near him it struts to and fro and pecks while it waits to take wing
        e.state = 'peck'; if (e.tm % 36 === 0) e.face = Math.random() < 0.6 ? -(Math.sign(dx) || 1) : Math.sign(dx) || 1;
        if (e.tm % 36 < 20) { F.anim(e, 'walk'); if (F.step(e, e.face * 0.5) > 0) { e.face = -e.face; F.anim(e, 'idle'); } } else F.anim(e, 'idle');
      }
      if (e.blk > 3 || (high && e.tm > 30) || (--e.cd <= 0 && Math.abs(dx) < 120)) { e.blk = 0; go(e, 'lift', F, 'takeoff'); F.face(e); }
      return;
    }
    if (s === 'lift') { if (F.frame(e) >= 1 || e.tm > 12) { e.hang = true; e.vy = -2.2; e.vx = -e.face * 0.6; } if (e.hang) F.move(e); if (F.done(e) || e.tm > 40) go(e, 'fly', F, 'fly'); return; }
    if (s === 'fly') {
      e.hang = true; const sd = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + sd * 50, p.y - 66, 0.12, 1.8); F.face(e); F.anim(e, 'fly');
      if (e.tm > 40) { if (F.claimToken(e, 1, 90)) go(e, 'stoop', F, 'attack'); else e.tm = 20; }
      return;
    }
    if (s === 'stoop') { e.vx *= 0.85; e.vy *= 0.85; F.move(e); F.face(e); if (past(e, F)) { const [vx, vy] = aim(F, e.x, e.y - 10, 3.3, 44); e.vx = vx; e.vy = Math.max(0.6, vy); go(e, 'dive', F, 'dive'); F.sfx('dash'); } return; }
    if (s === 'dive') {
      F.strike(e, [-2, -14, 14, 12], st.atk); const x0 = e.x, y0 = e.y; F.move(e);
      const f = F.floorAt(e.x, e.y - 3, e.y + Math.max(0, e.vy) + 2);
      if (f !== null) { e.y = f; this.alight(e, F); }
      else if (e.tm > 60 || (Math.abs(e.x - x0) + Math.abs(e.y - y0) < 0.3 && e.tm > 4)) { F.releaseToken(e); e.vx = e.vy = 0; go(e, 'fly', F, 'fly'); e.tm = 10; }   // a wall took the stoop: back on the wing
    }
  },
  // down on the floor: feet again
  alight(e, F) { F.releaseToken(e); e.hang = false; e.ground = true; e.vx = e.vy = 0; e.cd = F.irnd(80, 140); e.blk = 0; go(e, 'walk', F, 'walk'); },

  // a blow lands: the kind's own flinch (stone things barely stagger)
  hit(e, dmg, a, F) {
    const k = e.kind;
    if (k === 'batswarm') { e.rad = 34; return; }
    if (k === 'broodmother' && !e.shedHurt && e.hp - dmg < e.hpMax * 0.5 && e.hp - dmg > 0) { e.shedHurt = true; this.pups(e, F, 3); }
    pays(e, F, dmg, a); if (firm(e) || open(e)) return;
    if (k === 'lanternbat') { if (e.state === 'drip' || e.state === 'flare') return; e.cd = 0; e.turn = false; }   // struck, it lets go what it has as soon as it can
    if (k === 'gargoyle') { if (e.state === 'perch') { F.debris(e.x, e.y - 20, 6, F.st(e).bits); F.sfx('rise'); e.two = true; go(e, 'leap', F, 'leap'); F.face(e); return; } if (e.state === 'wake' || e.state === 'dive') return; F.anim(e, e.state === 'land' || e.state === 'leap' ? 'hurt' : 'hurtAir', true); e.stag = 8; return; }
    if (k === 'grotesque') { F.anim(e, 'hurt', true); e.stag = 6; return; }
    if (k === 'crow' && e.hang) { F.anim(e, 'hurtAir', true); return; }
    if (k === 'duskbat' && e.state === 'hang') { e.y0 = undefined; }
    F.anim(e, 'hurt', true);
  },
  // the dying: fliers drop out of the air and break on the floor; the stone ones crumble where they are
  die(e, F) {
    const st = F.st(e); e.vy = st.fly || e.hang ? Math.min(e.vy || 0, 0) - 0.8 : 0; e.hang = false;
    if (e.kind === 'batswarm') { for (const m of e.m) { m.vy = F.rnd(-1.5, 0); m.dx = Math.cos(m.a) * e.rad * m.r; m.dy = Math.sin(m.a) * e.rad * m.r * 0.6; } F.anim(e, 'death', true); return true; }
    if (e.kind === 'vampbat') { F.anim(e, 'death', true); F.blood(e.x, e.y - 12, 8, 0, 1); return true; }
    if (e.kind === 'grotesque' || (e.kind === 'gargoyle' && (e.ground || e.state === 'perch' || e.state === 'land'))) { F.anim(e, 'death', true); F.debris(e.x, e.y - 16, 12, st.bits); F.shake(3); F.sfx('thud'); return true; }
    F.anim(e, 'fall', true); return true;
  },
  dieThink(e, F) {
    if (e.kind === 'batswarm') { for (const m of e.m) { m.vy += 0.2; m.dy += m.vy; const f = F.floorAt(e.x + m.dx, e.y + m.dy - 6, e.y + m.dy + 2); if (f !== null) { m.dy = f - e.y; m.vy = 0; } } if (e.at > 70) F.gone(e); return; }
    if (e.anim === 'fall') {
      e.vy = Math.min(5, e.vy + 0.22); e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.96;
      const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2); if (f !== null) { e.y = f; F.anim(e, 'death', true); F.sfx('thud'); if (e.kind === 'gargoyle' || e.kind === 'cherub') { F.debris(e.x, e.y - 10, 12, F.st(e).bits); F.shake(3); } return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (F.done(e)) F.gone(e);
  },
  // the bat cloud is drawn member by member; everything else is its animation
  draw(ctx, e, sx, sy, F) {
    if (e.kind !== 'batswarm') { F.drawAnim(ctx, e, sx, sy); return; }
    const an = F.an(e); if (!an) return; const alive = e.dying ? e.m.length : Math.max(1, Math.ceil((e.hp / e.hpMax) * e.m.length)), cy = sy - 14;
    for (let i = 0; i < alive; i++) {
      const m = e.m[i], fr = an.frames[((((e.at + m.ph) / 3) | 0) % an.frames.length)];
      const x = e.dying ? sx + m.dx : sx + Math.cos(m.a) * e.rad * m.r * 1.2, y = e.dying ? sy + m.dy : cy + Math.sin(m.a) * e.rad * m.r * 0.7 + m.up * 3;
      F.drawFrame(ctx, e, fr, x, y, Math.sin(m.a) * m.s > 0);
    }
  },
};
