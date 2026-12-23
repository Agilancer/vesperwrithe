// The Pack: larder rats and the rat king, gaunt hounds, grey wolves that hunt in packs, tusk boars, the cave bear, the
// menagerie leopard, the twin-headed dog, the cage ape, the barrow mole, the chained mastiff and the quill hog.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/beasts.mjs -> atlas foe_beasts.
import { begin, playing, firm, open, pays, flight, landed, runs } from './_beats.js';
const names = (b, n) => Array.from({ length: n }, (_, i) => b + '_' + i);
const QUILL = names('quill', 16).map((q) => [q]), ROCK = names('rock', 4), CLOD = names('clod', 3);
const CHAIN = ['#141828', '#5d6c88', '#93a3b8'];
// the index of the frame drawn at a heading (frame i of n faces 360 / n * i degrees clockwise from x+, y down)
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const hitAt = (e, F, key = 'hit') => { const an = F.an(e); return an && an[key] !== undefined ? an[key] : 2; };
const on = (e, F, key) => F.frame(e) === hitAt(e, F, key);            // the frame its blow lands on
const past = (e, F) => F.frame(e) >= hitAt(e, F);
// the pace its legs were drawn for (the walk cycle's own `speed`), so the paws stay planted
const spd = (e, F, d = 1) => { const an = F.an(e); return (an && an.speed) || d; };
// a step forward; a low ledge in the way is hopped, anything taller turns it round. True if it went on.
function stride(e, F, v, hop = 3.6) {
  if (F.walk(e, v)) return true;
  if (!e.ground) return false;
  const st = F.st(e), nx = e.x + e.face * (v + st.w + 1);
  if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) { F.jump(e, hop, e.face * Math.max(1.2, v)); return true; }
  return false;
}
// the mole under the earth meets a step in the floor: it goes on under it and comes out on the level beyond
function burrow(e, F) {
  const st = F.st(e);
  for (const d of [st.w + 6, st.w + 14, st.w + 22]) {
    const nx = e.x + e.face * d; if (nx < st.w + 2 || nx > F.G.rw - st.w - 2) return false;
    for (const y of [e.y - 8, e.y - 24, e.y - 40, e.y + 4, e.y + 20, e.y + 36]) { const f = F.floorAt(nx, y, y + 16); if (f !== null && !F.solid(nx, f - 4) && !F.solid(nx, f - 18)) { e.x = nx; e.y = f; e.ground = true; return true; } }
  }
  return false;
}
// how many of a brood are still about
const alive = (list) => { let n = 0; for (const r of list) if (!r.dead && !r.dying) n++; return n; };
// where each kind takes up again after a flinch (its own code sets the animation every tick)
const AFTER = { rat: 'run', ratking: 'walk', hound: 'run', wolf: 'circle', boar: 'walk', bear: 'walk', cat: 'stalk', twinhound: 'run', ape: 'walk', mole: 'above', mastiff: 'strain', quillhog: 'walk' };

// where it stands among the beasts on its side of him (wolves and hounds, on his floor): n nearer him than it, the
// nearest of those (ahead), and how many stand on its side and on the other
function rankOf(e, F, p, side = Math.sign(e.x - p.x) || 1) {
  const d0 = Math.abs(e.x - p.x); let n = 0, ahead = null, ad = 1e9, same = 1, other = 0;
  for (const o of F.G.enemies) {
    if (o === e || o.dead || o.dying || !(o.kind === 'wolf' || o.kind === 'hound' || o.fam === 'lycans' || (o.fam && F.st(o).was === 'lycans')) || Math.abs(o.y - p.y) > 60 || Math.abs(o.x - p.x) > 260) continue;   // a lycan at his side counts: a wolf takes the ring outside it
    const s = Math.sign(o.x - p.x) || 1, d = Math.abs(o.x - p.x); if (s !== side) { other++; continue; } same++;
    if (d < d0 || (d === d0 && o.t > e.t)) { n++; if (d0 - d < ad) { ad = d0 - d; ahead = o; } }
  }
  return { n, ahead: ad < 60 ? ahead : null, same, other };
}
// where a flanker comes down on his `side`: 44 to 64 px off him on clear floor, not on top of another body
function landX(e, F, p, side) {
  for (const d of [48, 56, 40, 64, 72]) { const x = F.clamp(p.x + side * d, 24, F.G.rw - 24);
    if (!F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && Math.abs(o.x - x) < 22 && Math.abs(o.y - p.y) < 40)) return x; }
  return F.clamp(p.x + side * 52, 24, F.G.rw - 24);
}
// another body on its floor within a stride of it, on the side away from him or level with it
const crowded = (e, F) => F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && o.ground !== false && Math.abs(o.y - e.y) < 20 && Math.abs(o.x - e.x) < 20 && Math.abs(o.x - F.p.x) <= Math.abs(e.x - F.p.x) + 4);
// a hound held back waits on its length: a slow to-and-fro, facing him
function prowl(e, F, p, hold) {
  const sway = Math.sin((e.t + (e.ph ?? (e.ph = F.irnd(0, 99)))) * 0.05) * 10, tx = p.x + (Math.sign(e.x - p.x) || 1) * (hold + sway), d = tx - e.x;
  let m = false; if (Math.abs(d) > 3) { e.face = Math.sign(d); m = F.walk(e, spd(e, F, 1) * 0.6); }
  F.face(e); F.anim(e, m ? 'walk' : 'idle'); return m;
}

// ---- what they do, as scores (_beats.js): a windup that is shown, the blow, and a rest that is his
const quick = (e) => { e.at += 2; };   // its legs keep up with a run its walk was not drawn for
const crash = (e, F) => { F.shake(5); F.sfx('swingHeavy'); F.spawnFx('dust', e.x + e.face * 30, e.y); F.spawnFx('dust', e.x + e.face * 44, e.y); };
const onto = (e, F) => { F.rune(F.p.x, F.floorAt(F.p.x, F.p.y - 30, F.p.y + 60) ?? F.p.y, 60, { w: F.st(e).w * 2 }); };
// the twin-headed dog: a head bites low and the other high, and the glint is on the one that bites first
const LOW = { f: 2, hit: [8, -20, 36, 20], go: (e, F) => { F.walk(e, 2); }, sfx: 'swing' }, HIGH = { f: 4, hit: [8, -56, 36, 20], go: (e, F) => { F.walk(e, 2); }, sfx: 'swing' };
const TWIN = {
  low: [['snarl', 'attack', 24, { f: 1, face: 1, tell: 'glint', tip: [28, -12] }], ['snap', 'attack', 4, LOW], ['snarl', 'attack', 24, { f: 3, tell: 'glint', tip: [24, -44] }], ['snap', 'attack', 5, HIGH], ['spent', 'attack', 26, { f: 5 }]],
  high: [['snarl', 'attack', 24, { f: 3, face: 1, tell: 'glint', tip: [24, -44] }], ['snap', 'attack', 5, HIGH], ['snarl', 'attack', 26, { f: 1, tell: 'glint', tip: [28, -12] }], ['snap', 'attack', 4, LOW], ['spent', 'attack', 26, { f: 5 }]],
  rush: [['snarl', 'attack', 24, { f: 1, face: 1, tell: 'heavy', tip: [28, -12] }], runs('rush', 'run', 54, 3.4, { past: 50, hit: [8, -22, 28, 22] }), ['spent', 'idle', 24]],
};
// the bear: up on its hind legs, held, and down; round on whoever has got behind it; and all its weight flung at one who stands off
const BEAR = {
  maul: [['rear', 'attack', 10, { f: 1, face: 1, sfx: 'groan' }], ['loom', 'attack', 24, { f: 2, tell: 'heavy', tip: [14, -92] }], ['fall', 'attack', 5, { f: 4, hit: [0, -64, 60, 64], dmg: 1.25, in: crash }], ['spent', 'attack', 38, { f: 5 }]],
  round: [['turn', 'attack', 22, { f: 1, face: 1, tell: 'glint', tip: [26, -60] }], ['swat', 'attack', 4, { f: 4, hit: [0, -46, 54, 46], sfx: 'swingHeavy' }], ['spent', 'attack', 24, { f: 5 }]],
  fling: [['gather', 'attack', 28, { f: 0, face: 1, tell: 'heavy', tip: [30, -40], sfx: 'groan', in: onto }], flight('fling', 'jump', 3.5, { max: 3.2, hit: [-20, -44, 54, 44], dmg: 1.1 }), landed('spent', 'land', 44, { shake: 5 })],
};
// the mastiff: the chain is the fight. haul: the lunge, and if the chain fetched it up short, its opening; sweep: across his feet, the chain
// behind it knee high; snap: the ring gives
const along = (e, F) => { quick(e); const d = e.face * 3.4; if (!e.loose && Math.abs(e.x + d - e.x0) > e.chain) { e.jerk = true; return true; } return !!F.step(e, d) || (e.loose && (F.p.x - e.x) * e.face < -70); };
const DOG = {
  haul: [['haul', 'strain', 22, { face: 1, tell: 'glint', tip: [26, -26] }], ['lunge', 'attack', 6, { f: 3, hit: [6, -30, 36, 24], sfx: 'swing', go: (e, F) => { if (e.loose || Math.abs(e.x + e.face * 6 - e.x0) <= e.chain + 4) F.walk(e, 6); else if (!e.jerk) { e.jerk = true; e.jerks = (e.jerks || 0) + 1; F.shake(2); F.sfx('tick'); } } }],
    ['spent', 'land', 44, { f: 0, go: (e, F, t) => t > 14 && !e.jerk }]],
  sweep: [['haul', 'strain', 24, { face: 1, tell: 'heavy', tip: [-14, -6] }], ['sweep', 'walk', 70, { firm: 1, hit: [-46, -15, 66, 15], sfx: 'dash', in: (e, F) => F.trail(e, 50), go: along }], ['spent', 'land', 30, { f: 0 }]],
  snap: [['wrench', 'strain', 34, { face: 1, tell: 'heavy', tip: [-20, -4], sfx: 'groan', go: (e, F, t) => { if (t % 9 === 0) { F.sfx('tick'); F.spawnFx('dust', e.x0, e.y); } } }], ['snap', 'attack', 8, { f: 3, firm: 1, in: (e, F) => { e.loose = true; F.shake(4); F.sfx('thud'); F.debris(e.x0, e.y - 4, 7, CHAIN); }, go: (e, F) => { F.walk(e, 4); }, hit: [6, -30, 34, 24] }], ['pant', 'land', 16, { f: 0 }]],
};
// the rat king: it swells and comes down flat on one who stands at it; it comes on over the floor, all of it at once; it throws one of its own
const KING = {
  flop: [['swell', 'attack', 26, { f: 3, face: 1, tell: 'glint', tip: [0, -46], sfx: 'groan' }], ['flop', 'attack', 6, { f: 4, hit: [-34, -30, 68, 30], in: (e, F) => { F.shake(3); F.sfx('squelch'); F.spawnFx('dust', e.x - 24, e.y); F.spawnFx('dust', e.x + 24, e.y); } }], ['spent', 'attack', 28, { f: 5 }]],
  roll: [['gather', 'attack', 28, { f: 0, face: 1, tell: 'heavy', tip: [18, -20], sfx: 'groan' }], runs('roll', 'walk', 70, 2.8, { past: 46, hit: [-18, -26, 38, 26], go: quick }), ['dazed', 'idle', 44]],
  spit: [['heave', 'attack', 22, { f: 2, face: 1, tell: 'glint', tip: [8, -34], sfx: 'groan' }], ['spit', 'attack', 7, { f: 4, in: (e, F) => pup(e, F, 3.2, e.face * 2.4) }], ['spent', 'attack', 20, { f: 5 }]],
};
function pup(e, F, vy, vx) {
  for (let i = e.kids.length - 1; i >= 0; i--) if (e.kids[i].dead) e.kids.splice(i, 1);
  const q = F.spawn('rat', e.x + e.face * 8, e.y - 16, { lv: e.lv, pup: true }); F.sfx('squelch'); if (q) { q.face = Math.sign(vx) || 1; F.jump(q, vy, vx); q.bite = 20; q.cd = 40; e.kids.push(q); } return q;
}
// the quill hog: rolled up it goes through whatever is on the floor, and lies on its back after; the fan is for one who keeps off
const HOG = {
  roll: [['curl', 'attack', 24, { f: 4, face: 1, tell: 'glint', tip: [10, -20], sfx: 'tick' }], runs('roll', 'attack', 62, 3.1, { f: 6, past: 60, hit: [-12, -24, 26, 24] }), ['spent', 'land', 48, { f: 0 }]],
  fan: [['bristle', 'attack', 24, { f: 3, in: (e, F) => { e.face = -Math.sign(F.dx(e)) || e.face; F.sfx('tick'); }, tell: 'glint', tip: [-10, -24] }], ['fan', 'attack', 8, { f: 5, in: fan }], ['spent', 'attack', 24, { f: 7 }]],
};
// five quills: at his head, over it, and one along the floor; there is room for him between the lowest two
function fan(e, F) {
  const p = F.p, x = e.x - e.face * 10, y = e.y - 16, a0 = Math.atan2(p.y - 30 - y, p.x - x); F.sfx('shot');
  for (let i = -2; i <= 2; i++) { const a = a0 + i * 0.28, vx = Math.cos(a) * 3.4, vy = Math.sin(a) * 3.4 - 0.6; F.shoot(e, { x, y, vx, vy, g: 0.05, frames: QUILL[dirIdx(vx, vy, 16)], dur: 99, r: 4, life: 110, parry: true, think: steerQ }); }
}
// the ape: up, and both fists down; a miss, and it stands and beats its breast. Its stone goes on along the floor where it falls
const APE = {
  slam: [['coil', 'slam', 22, { f: 0, face: 1, tell: 'glint', tip: [16, -40] }], ['up', 'slam', 9, { f: 2, go: (e, F) => { F.walk(e, 1.6); } }], ['slam', 'slam', 4, { f: 3, hit: [-6, -30, 52, 30], dmg: 1.2, in: (e, F) => { F.shake(4); F.sfx('thud'); } }], ['spent', 'slam', 42, { f: 4, go: (e, F, t) => { if (t === 14) F.anim(e, 'idle', true); e.sca = e.anim; return t > 12 && F.p.hurtT > 0; } }]],
  stone: [['stoop', 'attack', 10, { f: 1, face: 1 }], ['aim', 'attack', 18, { f: 2, face: 1, tell: 'glint', tip: [-4, -70] }], ['throw', 'attack', 5, { f: 4, in: hurl }], ['pant', 'attack', 14, { f: 5 }]],
};
function hurl(e, F) {
  const p = F.p, x = e.x + e.face * 30, y = e.y - 52, g = 0.2, T = F.clamp(Math.abs(p.x - x) / 3, 24, 60), vx = (p.x - x) / T, vy = (p.y - 12 - y - 0.5 * g * T * T) / T;
  F.shoot(e, { x, y, vx, vy, g, frames: ROCK, dur: 4, r: 6, life: 150, parry: true, onEnd: bowl }); F.sfx('swingHeavy');
}
function bowl(s, F) {   // it goes on along the floor, a while
  F.spawnFx('dust', s.x, s.y); const f = F.floorAt(s.x, s.y - 16, s.y + 20), d = Math.sign(s.vx) || 1; if (f === null || s.from.dead) return; F.sfx('thud');
  F.shoot(s.from, { x: s.x - d * 4, y: f - 6, vx: d * 1.9, vy: 0, ghost: true, frames: ROCK, dur: 5, r: 5, life: 54, dmg: Math.ceil(F.st(s.from).atk * 0.6), parry: true, think: bowled });
}
function bowled(s, F) { const f = F.floorAt(s.x, s.y - 4, s.y + 16); if (f === null || F.wallAt(s.x, f, 3, 12)) s.life = 0; else s.y = f - 6; }

export default {
  id: 'beasts', name: 'The Pack',
  kinds: {
    rat: { name: 'Larder Rat', areas: ['undercroft', 'aqueduct', 'oubliette', 'menagerie', 'stacks'], hp: 4, atk: 4, xp: 2, gold: [0, 1], w: 7, h: 20, spawn: 'edge', weak: ['fire'], touch: 0.5, reel: 8 },
    ratking: { name: 'Rat King', areas: ['undercroft', 'oubliette', 'aqueduct'], turns: false, hp: 44, atk: 8, xp: 24, gold: [3, 8], w: 18, h: 28, spawn: 'edge', rare: 0.4, weak: ['fire'], touch: 0.6, reel: 4 },
    hound: { name: 'Gaunt Hound', areas: ['undercroft', 'menagerie', 'ossuary', 'ramparts'], hp: 16, atk: 9, xp: 9, gold: [1, 3], w: 14, h: 28, spawn: 'edge', weak: ['fire', 'holy'], touch: 0.5 },
    wolf: { name: 'Grey Wolf', areas: ['woods', 'menagerie', 'ramparts', 'cloister'], hp: 20, atk: 9, xp: 10, gold: [1, 3], w: 14, h: 32, spawn: 'edge', weak: ['fire'], resist: ['ice'], touch: 0.5 },
    boar: { name: 'Tusk Boar', areas: ['woods', 'menagerie', 'cloister', 'ramparts'], hp: 30, atk: 12, def: 1, xp: 15, gold: [1, 5], w: 16, h: 28, spawn: 'edge', weak: ['thrust'], resist: ['crush'], touch: 0.6, reel: 5 },
    bear: { name: 'Cave Bear', areas: ['menagerie', 'undercroft'], turns: false, hp: 66, atk: 16, def: 2, xp: 42, gold: [3, 10], w: 28, h: 54, spawn: 'edge', armour: true, rare: 0.45, weak: ['fire'], resist: ['ice', 'crush'], touch: 0.5 },
    cat: { name: 'Menagerie Leopard', areas: ['menagerie', 'conservatory'], hp: 22, atk: 11, xp: 13, gold: [1, 4], w: 16, h: 28, spawn: 'edge', weak: ['storm'], touch: 0.5 },
    twinhound: { name: 'Twin-Headed Dog', turns: false, areas: ['menagerie', 'ossuary', 'oubliette'], hp: 40, atk: 12, xp: 22, gold: [2, 6], w: 16, h: 38, spawn: 'edge', rare: 0.6, weak: ['holy'], resist: ['fire'], touch: 0.5, reel: 6 },
    ape: { name: 'Cage Ape', turns: false, areas: ['menagerie', 'conservatory'], hp: 36, atk: 12, xp: 20, gold: [2, 6], w: 14, h: 46, spawn: 'edge', weak: ['fire'], touch: 0.5, reel: 6 },
    mole: { name: 'Barrow Mole', areas: ['conservatory', 'menagerie', 'ossuary'], hp: 24, atk: 11, xp: 14, gold: [1, 5], w: 13, h: 22, spawn: 'earth', weak: ['wind', 'storm'], resist: ['earth'], touch: 0.5 },
    mastiff: { name: 'Chained Mastiff', turns: false, areas: ['menagerie', 'keep', 'undercroft', 'ramparts'], hp: 32, atk: 12, xp: 16, gold: [2, 6], w: 15, h: 32, spawn: 'place', touch: 0.5, reel: 4 },
    quillhog: { name: 'Quill Hog', turns: false, areas: ['conservatory', 'menagerie', 'undercroft'], hp: 18, atk: 8, xp: 10, gold: [1, 3], w: 12, h: 20, spawn: 'edge', weak: ['crush', 'fire'], resist: ['thrust', 'stab'], touch: 0.8 },
  },

  init(e, F) {
    e.tm = 0; e.cd = F.irnd(30, 80); e.side = e.side || Math.sign(e.x - F.p.x) || 1;
    switch (e.kind) {
      case 'rat':   // rats come in a run of three or four
        go(e, 'run', F, 'walk'); e.bite = F.irnd(0, 30); e.flee = 0; e.pause = 0;
        if (!e.pup && e.zone) for (let i = 0, n = F.irnd(2, 3); i < n; i++) { const r = F.spawn('rat', e.x - e.face * (12 + i * 14), e.y, { lv: e.lv, pup: true }); if (r) { r.face = e.face; r.cd = F.irnd(10, 60); } }
        break;
      case 'ratking': e.kids = []; go(e, 'walk', F, 'walk'); break;
      case 'wolf':  // a wolf never comes alone: the first brings one or two more, and they share whose turn it is to go in
        if (!e.pack) { e.pack = { m: [e], t: 80, howled: false }; e.lead = true; for (let i = 0, n = F.irnd(1, 2); i < n; i++) F.spawn('wolf', e.x - e.face * (24 + i * 26), e.y, { lv: e.lv, pack: e.pack, side: i ? e.side : -e.side }); }
        else e.pack.m.push(e);
        e.ring = 56 + (e.pack.m.length - 1) * 34 + F.irnd(0, 12); go(e, 'idle', F, 'idle'); break;
      case 'mole': e.hide = [0, 0, 1, 1]; e.harmless = true; e.box = e.hide; go(e, 'under', F, 'tunnel'); e.cd = F.irnd(20, 50); break;
      case 'mastiff': e.x0 = e.x; e.chain = 92; go(e, 'sit', F, 'idle'); break;
      case 'cat': go(e, 'stalk', F, 'walk'); break;
      case 'hound': case 'twinhound': go(e, 'run', F, 'run'); break;
      default: go(e, 'walk', F, 'walk');
    }
  },

  think(e, F) {
    if (!F.an(e)) return;                         // the art is still on its way
    const p = F.p, st = F.st(e), was = e.sc; e.tm++;
    if (playing(e, F)) return;
    if (was) { if (e.kind === 'bear' && was !== BEAR.round && e.state === 'idle' && (p.x - e.x) * e.face < 0 && Math.abs(p.x - e.x) < 66 && Math.abs(p.y - e.y) < 50 && begin(e, F, BEAR.round)) return; e.jerk = false; if (e.anim !== 'hurt') go(e, AFTER[e.kind], F, null); }
    if (e.anim === 'hurt') { if (!F.done(e)) return; e.anim = ''; go(e, AFTER[e.kind], F, null); }
    this[e.kind](e, F, p, st, p.x - e.x);
  },

  // ---- the larder rat: scurries at him in fits and starts, rears up and darts in teeth first, then skitters off
  rat(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'run') {
      if (e.pause > 0) { e.pause--; F.anim(e, 'idle'); return; }
      if (--e.cd <= 0) { e.cd = F.irnd(30, 90); e.pause = F.irnd(6, 22); }
      if (e.flee > 0) e.flee--; else if (ad > 6) e.face = Math.sign(dx);
      F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 1.4), 2.8)) e.face = -e.face;
      if (e.bite > 0) e.bite--;
      else if (e.ground && e.flee <= 0 && ad < 34 && ad > 6 && Math.abs(p.y - e.y) < 24) { e.face = Math.sign(dx) || e.face; go(e, 'bite', F, 'attack'); }
      return;
    }
    if (e.state === 'bite') {
      if (F.frame(e) >= 2 && !e.lunged && e.ground) { e.lunged = true; F.jump(e, 1.6, e.face * 2.6); F.sfx('step'); }
      if (e.lunged && F.frame(e) <= 3) F.strike(e, [0, -10, 14, 10], st.atk);
      if (F.done(e)) { e.lunged = false; e.flee = F.irnd(24, 50); e.bite = F.irnd(40, 80); e.face = -e.face; go(e, 'run', F, 'walk'); }
    }
  },

  // ---- the rat king: a heaving knot of rats that rolls after him. Beside him it swells and comes down flat; from further off it
  // comes on over the floor, all of it at once, and lies in a heap after; and it throws one of its own. Struck while it lies there, a rat comes away
  ratking(e, F, p, st, dx) {
    const ad = Math.abs(dx), level = Math.abs(p.y - e.y) < 40;
    F.face(e); if (ad > 34) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.45), 2.4); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || ad > 260) return;
    const n = alive(e.kids); let S = ad < 48 && level ? KING.flop : (e.turn = !e.turn) && level && ad < 170 ? KING.roll : n < 3 ? KING.spit : level && ad < 170 ? KING.roll : null;
    if (S && (begin(e, F, S) || (S === KING.roll && n < 3 && begin(e, F, KING.spit)))) e.cd = F.irnd(34, 70); else e.cd = Math.max(e.cd, 20);
  },

  // ---- the gaunt hound: runs him down, flattens itself, and springs at his throat; then wheels off and comes again.
  // Two or more hunt together: the one nearest him feints from the front (a flattening and no spring) while the one
  // behind it goes over his head and springs at his back; the rest hold off a length apiece instead of crowding in
  hound(e, F, p, st, dx) {
    const ad = Math.abs(dx), sp = e.rally > F.G.tick ? 1.15 : 1;
    switch (e.state) {
      case 'run': case 'hold': {
        F.face(e); const k = rankOf(e, F, p), mate = k.ahead; e.state = 'run';
        if (mate && ad < 150 && Math.abs(p.y - e.y) < 50 && e.ground && !(e.flankT > F.G.tick) && (mate.state === 'run' || mate.state === 'crouch')) {   // a mate in front of it: over him, to his back
          if (F.vault(e, landX(e, F, p, -Math.sign(dx) || -e.face))) { e.flankT = F.G.tick + 200; e.mv.after = (q) => { q.cd = Math.min(q.cd, 12); F.face(q); }; if (mate.state === 'run' && mate.cd > 0) go(mate, 'feint', F, 'attack'); return; }
        }
        const hold = k.n ? 70 + 34 * k.n : 0;   // the hounds behind keep a length apiece back
        if (ad > hold + 8 || ad > 150) { F.anim(e, ad > 150 ? 'run' : 'walk'); if (!stride(e, F, spd(e, F, 1) * sp)) F.anim(e, 'idle'); }
        else if (!prowl(e, F, p, hold)) e.state = 'hold';   // stood on its length (not a run that is stuck)
        if (e.cd <= 0 && e.ground && ad < 130 && ad > 44 && Math.abs(p.y - e.y) < 60) { if (F.claimToken(e, 1, 120)) go(e, 'crouch', F, 'attack'); else e.cd = F.irnd(14, 26); }
        else if (ad < 26 && e.ground) { e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); }
        return;
      }
      case 'feint':   // the flattening, a snarl, and no spring: it gives ground instead
        F.face(e); if (F.frame(e) >= 2) { e.cd = Math.max(e.cd, F.irnd(30, 50)); e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); F.sfx('groan'); }
        return;
      case 'crouch':
        if (F.frame(e) >= 3 && e.ground) { F.face(e); F.jump(e, 4.4, F.clamp(dx / 34, -4, 4)); go(e, 'pounce', F, 'pounce'); F.sfx('jump'); }
        return;
      case 'pounce':
        F.strike(e, [0, -28, 28, 24], st.atk);
        if (e.ground && e.tm > 2) { go(e, 'land', F, 'land'); F.spawnFx('dust', e.x, e.y); }
        return;
      case 'land':
        if (F.done(e)) { e.cd = F.irnd(50, 100); e.face = -Math.sign(dx) || -e.face; go(e, 'back', F, 'run'); }
        return;
      case 'back':
        F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.6)) || e.tm > 34) go(e, 'run', F, 'walk');
    }
  },

  // ---- the grey wolf: the first to see him howls and the pack fans out round him, each to its own ring on its own side.
  // Its turns: one goes in to bite and runs on through to the far side; or, two together, one feints at his face while
  // the other sprints past him (over him, close to) and bites him in the back
  wolf(e, F, p, st, dx) {
    const P = e.pack, ad = Math.abs(dx);
    if (P && this.leadOf(P) === e && --P.t <= 0) this.turn(P, F, p);
    switch (e.state) {
      case 'idle':
        F.anim(e, 'idle'); F.face(e);
        if (P.howled || (ad < 280 && F.seen(e, 0))) { if (!P.howled) { P.howled = true; go(e, 'howl', F, 'howl'); F.sfx('groan'); } else go(e, 'circle', F, 'walk'); }
        return;
      case 'howl': if (F.done(e)) go(e, 'circle', F, 'walk'); return;
      case 'circle': {
        // its ring: the nearer it stands among the pack on its side, the tighter; it prowls to and fro across it
        if (crowded(e, F)) e.wide = F.G.tick + 40;   // a body at its shoulder: it takes the ring a stride wider a while
        // its orbit: the first two on a side at 60 and 100 px off him, any more a stride further out each, so the pack rings him instead of piling on
        const k = rankOf(e, F, p, e.side), ring = 62 + 36 * Math.min(k.n, 1) + 32 * Math.max(0, k.n - 1) + (e.jit ?? (e.jit = F.irnd(0, 8))) + (e.wide > F.G.tick ? 18 : 0), sway = Math.sin((e.t + (e.ph ?? (e.ph = F.irnd(0, 99)))) * 0.05) * 8;
        if (k.same - k.other >= 2 && k.n === 0 && ad < 120 && F.vault(e, p.x - e.side * ring)) { e.side = -e.side; return; }   // the side is crowded: over him to the other
        const at = Math.sign(e.x - p.x) || e.side;   // its ring is on his far side: over him to it, close to (never through him); or it keeps this side
        if (at !== e.side && ad < 110) { if (!(e.ground && ad > 30 && F.vault(e, F.clamp(p.x + e.side * ring, 24, F.G.rw - 24)))) e.side = at; return; }
        const tx = F.clamp(p.x + e.side * (ring + sway), 24, F.G.rw - 24), d = tx - e.x;
        if (Math.abs(tx - p.x) < ring - 24) { e.side = -e.side; return; }   // no room on this side (the room's end): the other
        if (Math.abs(d) > 2) { e.face = Math.sign(d); F.anim(e, Math.abs(d) > 70 ? 'run' : 'walk'); if (F.navStep(e, e.face * spd(e, F, 1) * (Math.abs(d) > 70 ? 1.6 : 1)) && !e.mv) e.side = -e.side; }
        else { F.face(e); F.anim(e, 'idle'); }
        return;
      }
      case 'rush': {
        e.face = Math.sign(dx) || e.face; F.anim(e, 'run'); stride(e, F, spd(e, F, 2.6) * (e.rally > F.G.tick ? 1.2 : 1));
        if (ad < 44 && Math.abs(p.y - e.y) < 40) go(e, 'bite', F, 'attack'); else if (e.tm > 150) { F.releaseToken(e); go(e, 'circle', F, 'walk'); }
        return;
      }
      case 'feint':   // in at his face, a snap at the air short of him, and a hop back out
        if (e.fk === undefined) { e.face = Math.sign(dx) || e.face; F.anim(e, 'run'); stride(e, F, spd(e, F, 2.4)); if ((ad < 62 && Math.abs(p.y - e.y) < 40) || e.tm > 110) { e.fk = 0; F.anim(e, 'feint', true); F.sfx('groan'); } return; }
        F.face(e); if (F.frame(e) >= 2 && ++e.fk >= 8) { e.fk = undefined; e.side = Math.sign(e.x - p.x) || e.side; go(e, 'circle', F, 'walk'); if (!F.hopBack(e, 1.1)) F.anim(e, 'walk'); }
        return;
      case 'flank':   // the sprint past him: along the floor, over him when it is close, then round on his back
        if (Math.sign(e.x - p.x) !== e.bside || Math.abs(e.x - p.x) < 24) {
          e.face = Math.sign(dx) || e.face; F.anim(e, 'run');
          if (F.navStep(e, e.face * spd(e, F, 2.6) * 1.15)) { if (!e.mv) { F.releaseToken(e); go(e, 'circle', F, 'walk'); } return; }   // the way is shut: back to its ring
          if (e.mv) { e.mv.after = (q) => { q.state = 'flank'; }; return; }   // a ledge or a gap hopped on the way
          if (ad < 64 && e.ground && F.vault(e, landX(e, F, p, e.bside))) { e.mv.after = (q) => { q.state = 'flank'; F.face(q); q.tm = 200; }; return; }
          if (ad < 36 && Math.abs(p.y - e.y) < 40) { go(e, 'bite', F, 'attack'); return; }   // no way over him: it bites where it is
          if (e.tm > 160) { F.releaseToken(e); go(e, 'circle', F, 'walk'); }
          return;
        }
        if (e.tm < 200) e.tm = 200; F.face(e);   // round on him: the bite (its windup holds a glint)
        if (ad < 48 && Math.abs(p.y - e.y) < 40) go(e, 'bite', F, 'attack'); else { F.anim(e, 'run'); stride(e, F, spd(e, F, 2.4)); if (e.tm > 290) { F.releaseToken(e); go(e, 'circle', F, 'walk'); } }
        return;
      case 'bite':
        if (on(e, F)) F.walk(e, 5);                                    // the lunge is the one stretched frame; the held bite stands where it landed
        if (F.frame(e) >= hitAt(e, F) && F.frame(e) <= hitAt(e, F) + 1) F.strike(e, [4, -28, 34, 20], st.atk);
        if (F.done(e)) { e.side = Math.sign(e.x - p.x) || e.side; F.releaseToken(e); go(e, 'circle', F, 'run'); }
    }
  },
  leadOf(P) { for (const w of P.m) if (!w.dead && !w.dying) return w; return null; },
  // whose turn it is: two circling and a token free, a feint from the side he faces and a flanker from the other;
  // else one goes in alone
  turn(P, F, p) {
    P.t = F.irnd(50, 100); const free = P.m.filter((w) => !w.dead && !w.dying && w.state === 'circle' && !w.mv);
    if (!free.length) return;
    const score = (w) => Math.abs(w.x - p.x) - (Math.sign(w.x - p.x) === p.face ? 400 : 0), front = free.slice().sort((a, b) => score(a) - score(b))[0];   // the feint comes at his face if it can
    // the flanker lands on his far side: the side with fewer bodies on it (away from the feint), and one from the pack's
    // side goes, so it crosses over him and comes down clear of its mates, never in among them
    const cnt = (sd) => F.G.enemies.filter((o) => !o.dead && !o.dying && !o.boss && Math.abs(o.y - p.y) < 60 && Math.abs(o.x - p.x) < 180 && (Math.sign(o.x - p.x) || 1) === sd).length;
    const fs = -Math.sign(front.x - p.x) || -p.face, bside = cnt(fs) <= cnt(-fs) ? fs : -fs;
    const fl = front && (free.find((w) => w !== front && (Math.sign(w.x - p.x) || 1) === -bside) || free.find((w) => w !== front));
    const bx = landX(fl || front, F, p, bside), room = bx > 24 && bx < F.G.rw - 24 && F.floorAt(bx, p.y - 30, p.y + 30) !== null;   // room at his back to land in
    if (fl && room && F.claimToken(fl, 1, 260)) { go(front, 'feint', F, 'run'); front.fk = undefined; go(fl, 'flank', F, 'run'); fl.bside = bside; P.t += 40; return; }
    // one goes in alone: the innermost on a side, so it never runs in through a mate's ring (the outer ones close up after)
    const inner = free.filter((w) => !free.some((o) => o !== w && Math.sign(o.x - p.x) === Math.sign(w.x - p.x) && Math.abs(o.x - p.x) < Math.abs(w.x - p.x)));
    const pick = inner[F.irnd(0, inner.length - 1)] || free[0]; if (F.claimToken(pick, 1, 180)) go(pick, 'rush', F, 'run'); else P.t = F.irnd(16, 30);
  },
  // ---- the tusk boar: rakes the floor with a forefoot twice, then charges in a straight line until something
  // stops it; a wall stuns it, open floor only skids it round
  boar(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        if (ad > 44) { F.face(e); F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.8))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground && ad < 300 && ad > 56 && Math.abs(p.y - e.y) < 40) { F.face(e); go(e, 'paw', F, 'attack'); F.sfx('step'); }
        return;
      case 'paw':
        if (e.at % 10 === 5) F.spawnFx('dust', e.x + e.face * 18, e.y);
        if (F.done(e)) { go(e, 'charge', F, 'charge'); F.sfx('dash'); }
        return;
      case 'charge': {
        const v = spd(e, F, 3); F.strike(e, [6, -26, 20, 24], st.atk);
        if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y);
        if (!F.walk(e, v)) {
          if (F.wallAt(e.x + e.face * (v + st.w + 1), e.y, 1, 26)) { go(e, 'stun', F, 'stun'); F.shake(4); F.sfx('thud'); F.debris(e.x + e.face * st.w, e.y - 18, 6, ['#2a2030', '#4a4450', '#857d84']); }
          else go(e, 'skid', F, 'idle');
          return;
        }
        if ((p.x - e.x) * e.face < -80 || e.tm > 160) go(e, 'skid', F, 'idle');
        return;
      }
      case 'skid':
        F.walk(e, Math.max(0, 2.6 - e.tm * 0.16)); if (e.tm % 4 === 0 && e.tm < 14) F.spawnFx('dust', e.x + e.face * 12, e.y);
        if (e.tm > 24) { e.cd = F.irnd(50, 100); go(e, 'walk', F, 'walk'); }
        return;
      case 'stun': F.anim(e, 'stun'); if (e.tm > 84) { e.cd = F.irnd(30, 70); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the cave bear: lumbers after him and, close in, rears up to its full height, stands so, and brings both paws down;
  // whoever got round behind it meanwhile it turns on. One who stands off has the whole of it flung at him, and then it lies there
  bear(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    F.face(e); if (ad > 54) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.8))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || Math.abs(p.y - e.y) > 70) return;
    if (ad < 74 ? begin(e, F, BEAR.maul) : ad > 96 && ad < 190 && begin(e, F, BEAR.fling)) e.cd = F.irnd(40, 76);
  },

  // ---- the menagerie leopard: creeps in low, wiggles its haunches and leaps the whole gap to land on him;
  // a raking swipe if he is close, then it lopes off to come round again
  cat(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'stalk':
        F.face(e); if (ad > 120) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.9)); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground && ad < 180 && ad > 50) go(e, 'gather', F, 'attack');
        else if (e.cd < 30 && e.ground && ad < 36) go(e, 'swipe', F, 'swipe');
        return;
      case 'gather':
        if (F.frame(e) >= 4 && e.ground) { F.face(e); F.jump(e, 5, F.clamp(dx / 40, -4.4, 4.4)); go(e, 'leap', F, 'leap'); F.sfx('jump'); }
        return;
      case 'leap':
        F.strike(e, [0, -28, 30, 24], st.atk);
        if (e.ground && e.tm > 2) { go(e, 'land', F, 'land'); F.spawnFx('dust', e.x, e.y); }
        return;
      case 'land':
        if (F.done(e)) { if (ad < 40) { F.face(e); go(e, 'swipe', F, 'swipe'); } else this.lope(e, F, dx); }
        return;
      case 'swipe':
        if (on(e, F)) F.strike(e, [4, -30, 28, 26], st.atk);
        if (F.done(e)) this.lope(e, F, dx);
        return;
      case 'away': F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.6)) || e.tm > 44) go(e, 'stalk', F, 'walk');
    }
  },
  lope(e, F, dx) { e.cd = F.irnd(50, 100); e.face = -Math.sign(dx) || -e.face; go(e, 'away', F, 'run'); },

  // ---- the twin-headed dog: one head snaps at his legs and the other at his throat, one after the other; which goes first is
  // the one with the light on its teeth. Jump the low one, go down under the high one. From further off it runs straight through him
  twinhound(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'back') { F.anim(e, 'run'); if (!stride(e, F, spd(e, F, 2.4)) || e.tm > 24) go(e, 'run', F, 'walk'); return; }
    F.face(e); F.anim(e, ad > 140 ? 'run' : 'walk'); if (ad > 34 && !stride(e, F, spd(e, F, 1))) F.anim(e, 'idle'); if (ad <= 34) F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || Math.abs(p.y - e.y) > 50) return;
    if (ad < 52) { e.turn = !e.turn; if (begin(e, F, e.turn ? TWIN.low : TWIN.high)) e.cd = F.irnd(44, 80); }
    else if (ad > 84 && ad < 180 && begin(e, F, TWIN.rush)) e.cd = F.irnd(20, 40);
  },

  // ---- the cage ape: keeps its distance and hurls stones in a high arc, and a stone that falls short of him rolls on; if he
  // comes close it leaps and hammers the floor with both fists, and beats its breast when that has found nothing
  ape(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    F.face(e); if (ad > 170) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.6))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground) return;
    if (ad < 80 && Math.abs(p.y - e.y) < 50 ? begin(e, F, APE.slam) : ad < 320 && begin(e, F, APE.stone, 'ranged')) e.cd = F.irnd(40, 80); else e.cd = Math.max(e.cd, 16);
  },

  // ---- the barrow mole: swims under the earth toward him as a moving heap of soil; when it is under his feet the
  // ground shivers and heaves, and it bursts up claws first. It ambles about a while, then digs back down.
  mole(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.harmless) { e.hide[0] = e.x; e.hide[1] = e.y + 800; }   // nothing of it is above the ground to strike
    switch (e.state) {
      case 'under':
        F.anim(e, 'tunnel');
        if (ad > 4) { e.face = Math.sign(dx); if (!F.walk(e, 1.2) && !burrow(e, F)) e.face = -e.face; }
        if (e.tm % 12 === 0) F.spawnFx('dust', e.x, e.y);
        if (--e.cd <= 0 && ad < 10 && Math.abs(p.y - e.y) < 6) go(e, 'erupt', F, 'attack');
        else if (e.tm > 420) go(e, 'erupt', F, 'attack');
        return;
      case 'erupt':
        if (e.tm === 1) { F.rune(e.x, e.y, 26, { w: 30 }); F.sfx('groan'); } if (e.tm < 24 && F.frame(e) > 1) { e.at--; return; }   // the heap stands still and shivers
        if (F.frame(e) >= 3 && e.harmless) {
          e.harmless = false; e.box = null; F.shake(3); F.sfx('thud');
          for (let i = 0; i < 4; i++) F.shoot(e, { x: e.x + (i - 1.5) * 4, y: e.y - 8, vx: i === 1 ? -0.4 : i === 2 ? 0.4 : (i - 1.5) * 1.5, vy: i === 1 || i === 2 ? -3.1 : -4.5, g: 0.22, frames: [CLOD[i % 3]], dur: 99, r: 4, dmg: Math.ceil(st.atk * 0.5), life: 90 });
        }
        if (F.frame(e) >= 4 && F.frame(e) <= 5) F.strike(e, [-14, -42, 28, 42], st.atk);
        if (F.done(e)) go(e, 'above', F, 'idle');
        return;
      case 'above':
        if (ad > 30) { F.face(e); F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.5), 2.6); } else F.anim(e, 'idle');
        if (e.tm > 140) go(e, 'dig', F, 'dig');
        return;
      case 'dig':
        if (F.frame(e) >= 2 && !e.harmless) { e.harmless = true; e.box = e.hide; e.hide[0] = e.x; e.hide[1] = e.y + 800; F.spawnFx('dust', e.x, e.y); }
        if (F.done(e)) { e.cd = F.irnd(40, 90); go(e, 'under', F, 'tunnel'); }
    }
  },

  // ---- the chained mastiff: sits by its ring in the floor until he comes near, then hauls at the end of its chain. It lunges
  // as far as the chain lets it, and where the chain fetches it up short it is his; it crosses in front of its ring at a run with the
  // chain knee high behind it. Twice brought up short, or badly hurt, it wrenches the ring out of the floor, and is loose
  mastiff(e, F, p, st, dx) {
    const near = e.loose || (Math.abs(p.x - e.x0) < e.chain + 100 && Math.abs(p.y - e.y) < 90), ad = Math.abs(dx);
    if (e.loose) e.x0 = F.clamp(e.x0, e.x - 54, e.x + 54);   // the ring drags after it
    switch (e.state) {
      case 'sit': F.anim(e, 'idle'); if (near) { go(e, 'strain', F, 'strain'); F.sfx('groan'); e.cd = Math.min(e.cd, 24); } return;
      case 'strain': {
        const t0 = p.x - Math.sign(dx || 1) * 28, tx = e.loose ? t0 : F.clamp(t0, e.x0 - e.chain, e.x0 + e.chain);
        if (Math.abs(tx - e.x) > 4) { e.face = Math.sign(tx - e.x); F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 1) * (e.loose ? 1.5 : 1.2))) F.anim(e, 'strain'); }
        else { F.face(e); F.anim(e, 'strain'); }
        if (--e.cd > 0 || !e.ground || Math.abs(p.y - e.y) > 50) { if (!near && e.tm > 60) { e.face = Math.sign(e.x0 - e.x) || e.face; go(e, 'home', F, 'walk'); } return; }
        if (!e.loose && (e.jerks >= 2 || e.hp < e.hpMax * 0.5) && ad < 200) { if (begin(e, F, DOG.snap)) e.cd = 20; return; }
        const S = Math.sign(dx) || e.face, run = e.loose ? ad > 60 && ad < 150 : Math.abs(e.x0 + S * e.chain - e.x) > 70 && ad < 110;
        if ((e.turn = !e.turn) && run ? begin(e, F, DOG.sweep) : ad < 74 && begin(e, F, DOG.haul)) e.cd = F.irnd(36, 70); else e.cd = 6;
        return;
      }
      case 'home':
        F.anim(e, 'walk'); if (Math.abs(e.x - e.x0) > 6) { e.face = Math.sign(e.x0 - e.x); stride(e, F, spd(e, F, 1)); } else go(e, 'sit', F, 'idle');
        if (near) go(e, 'strain', F, 'strain');
    }
  },

  // ---- the quill hog: waddles after him; near, it rolls itself up and comes through him, quills out, and is on its back
  // after; at one who keeps his distance it turns its back, rattles its quills up and looses a fan of them. Raised quills prick
  quillhog(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    F.face(e); if (ad > 40) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.5), 2.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || Math.abs(p.y - e.y) > 80) return;
    if (ad < 116 ? begin(e, F, HOG.roll) : ad < 210 && begin(e, F, HOG.fan, 'ranged')) e.cd = F.irnd(40, 80); else e.cd = Math.max(e.cd, 12);
  },

  // a blow lands: the kind's own flinch, unless it is set on what it is doing
  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state;
    if (k === 'mole' && e.harmless) return false;
    if (k === 'quillhog' && /^(bristle|fan|roll)$/.test(s)) { F.hurt(Math.ceil(F.st(e).atk * 0.5), e.x); return false; }   // the quills are up
    pays(e, F, dmg, a); if (k === 'ratking' && open(e) && !(e.shed > F.G.tick) && alive(e.kids) < 4) { e.shed = F.G.tick + 50; const q = pup(e, F, 2.8, -e.face * 2); if (q) q.flee = 40; }
    if (firm(e) || open(e)) return;
    if ((k === 'boar' && (s === 'charge' || s === 'stun')) || (k === 'bear' && s === 'loom') || s === 'pounce' || s === 'leap' || s === 'erupt') return;
    if (k === 'mastiff' && s === 'sit') go(e, 'strain', F, null);
    F.anim(e, 'hurt', true);
  },
  // the dying lie where they fall (and a rat king bursts into the rats it was made of)
  die(e, F) {
    e.harmless = true; e.box = null; F.anim(e, 'death', true);
    if (e.kind === 'ratking') { F.blood(e.x, e.y - 12, 10, 0, 1); for (let i = 0; i < 3; i++) { const r = F.spawn('rat', e.x + F.rnd(-8, 8), e.y - 10, { lv: e.lv, pup: true }); if (r) { r.face = i & 1 ? 1 : -1; F.jump(r, F.rnd(2.4, 3.6), r.face * F.rnd(1, 2.4)); r.flee = 40; } } }
    if (e.kind === 'bear') { F.shake(4); F.sfx('thud'); }
    return true;
  },
  dieThink(e, F) {
    if (!e.ground) { e.vy = Math.min(6, (e.vy || 0) + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; e.ground = true; } else e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); }
    if (F.done(e)) F.gone(e);
  },
  // the mastiff's chain runs from its ring in the floor to its collar, sagging when there is slack
  draw(ctx, e, sx, sy, F) {
    if (e.kind === 'mastiff') {
      const rx = Math.round(sx + e.x0 - e.x), ry = Math.round(sy), sit = e.anim === 'idle', cx = Math.round(sx + e.face * (sit ? 7 : 14)), cy = Math.round(sy - 34);
      // links three pixels long, lit on top and inked underneath so they read on dark stone; slack it hangs in a curve and lies along the floor, hauled on it is a bar
      const d = Math.hypot(cx - rx, cy - ry), slack = Math.max(0, e.chain - d), taut = e.anim === 'strain' || e.anim === 'attack', sag = taut ? Math.min(2, slack * 0.05) : slack * 0.5 + 4, n = Math.max(5, Math.round((d + sag) / 4));
      for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(rx + (cx - rx) * t), y = Math.min(Math.round(sy) - 2, Math.round(ry - 2 + (cy - ry + 2) * t + Math.sin(t * Math.PI) * sag));
        ctx.fillStyle = CHAIN[0]; ctx.fillRect(x - 2, y - 2, 4, 4); ctx.fillStyle = CHAIN[i & 1 ? 1 : 2]; ctx.fillRect(x - 1, y - 1, i & 1 ? 2 : 3, 2); if (!(i & 1)) { ctx.fillStyle = CHAIN[1]; ctx.fillRect(x - 1, y, 3, 1); } }
      ctx.fillStyle = CHAIN[0]; ctx.fillRect(rx - 5, ry - 5, 10, 5); ctx.fillStyle = CHAIN[1]; ctx.fillRect(rx - 4, ry - 4, 8, 3); ctx.fillStyle = CHAIN[2]; ctx.fillRect(rx - 3, ry - 5, 6, 1); ctx.fillStyle = CHAIN[0]; ctx.fillRect(rx - 2, ry - 3, 4, 2);
    }
    F.drawAnim(ctx, e, sx, sy);
  },
};
// a quill turns its picture to face where it flies
function steerQ(s) { s.frames = QUILL[dirIdx(s.vx, s.vy, 16)]; }
