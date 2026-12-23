// The Ooze: the cellar slime that splits when struck, the rot carpet, the acid jelly, living tar, the bubbling ooze,
// the vault drip, the sump puddle, quicksilver that bursts into beads and runs together again, the slag heap, the gel
// cube, the ink blot, the gazing ooze.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/slimes.mjs -> atlas foe_slimes.
import { begin, playing, firm, open, pays, flight, landed, runs, show as hold } from './_beats.js';
const names = (b, n) => Array.from({ length: n }, (_, i) => b + '_' + i);
const DROP = names('drop', 2), DSPLAT = names('dropsplat', 3), BUBBLE = names('bubble', 4), POP = names('pop', 3), BURN = names('burn', 3);
const GLOB = names('glob', 8).map((a) => [a]), INK = names('inkdrop', 8).map((a) => [a]), ISPLAT = names('inksplat', 3), BOLT = names('bolt', 16).map((a) => [a]), SPRAY = names('spray', 3);
const GREEN = ['#164a36', '#3a8e44', '#a8d672'];
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const hitAt = (e, F, key = 'hit') => { const an = F.an(e); return an && an[key] !== undefined ? an[key] : 2; };
const on = (e, F, key) => F.frame(e) === hitAt(e, F, key);
const spd = (e, F, d = 1) => { const an = F.an(e); return (an && an.speed) || d; };
const touches = (p, x, y, rx, ry) => !p.dead && Math.abs(p.x - x) < 6 + rx && y > p.y - 50 - ry && y < p.y + ry;
const lob = (F, x, y, g, sp = 3) => { const p = F.p, T = F.clamp(Math.abs(p.x - x) / sp, 22, 58); return [(p.x - x) / T, (p.y - 10 - y - 0.5 * g * T * T) / T]; };
const show = (from, F, frames, x, y, dur, life) => F.shoot(from, { x, y, frames, dur, life, r: -60, dmg: 0, ghost: true });
const steerGlob = (s) => { s.frames = GLOB[dirIdx(s.vx, s.vy, 8)]; }, steerInk = (s) => { s.frames = INK[dirIdx(s.vx, s.vy, 8)]; };
// a patch of fire on the floor where molten slag fell: it burns him while he stands in it
function burn(from, F, x, y, dmg, life = 110) {
  const f = F.floorAt(x, y - 20, y + 40); if (f === null) return;
  F.shoot(from, { x, y: f - 6, frames: BURN, dur: 5, life, r: -60, dmg: 0, ghost: true, hit: dmg, think: (s, F) => { if (s.t % 20 === 4 && touches(F.p, s.x, s.y + 6, 9, 6)) F.hurt(s.hit, s.x); } });
}
// the slime's three sizes: box half-width and height, the spring of its hop
// box heights never under 20, so his low slash reaches the smallest
const SW = [6, 9, 13], SH = [20, 20, 22], SPRING = [2.6, 3.2, 3.8];
// ---- the moves written as scores (_beats.js)
// the rot carpet: it humps itself up, held, and runs flat along the floor at his shins (jump it), and lies there spread thin
const SURGE = [['swell', 'attack', 32, { f: 2, tell: 'heavy', face: 1 }], runs('surge', 'crawl', 36, 2.7, { hit: [-8, -13, 32, 13], past: 46 }), ['spent', 'idle', 46]];
// the vault drip on the floor: gathers, springs, and is flat a while
const HOPS = [['gather', 'jump', 24, { f: 0, tell: 'glint', face: 1 }], flight('spring', 'jump', 3.1, { rise: 1, fall: 2, hit: [-9, -20, 18, 20] }), landed('stuck', 'land', 28, { shake: 0, snd: 'squelch' })];
// the tar: hauls itself off the floor whole and comes down on him, and is stuck to the flags
const PLUNGE = [['gather', 'jump', 36, { f: 0, tell: 'heavy', face: 1 }], flight('plunge', 'jump', 3.7, { rise: 1, fall: 2, hit: [-16, -22, 32, 24] }), landed('stuck', 'land', 52, { shake: 3, snd: 'squelch' })];
// the puddle: a shiver, and it washes clean through him along the floor and boils up at his back
const WASH = [['shiver', 'slide', 28, { f: 0, tell: 'heavy', face: 1 }], runs('wash', 'slide', 40, 3.3, { hit: [-14, -11, 28, 11], past: 42 })];
// the slag: up it goes, and splashes fire to either side of where it falls; then it is crusted over a while, and can be broken
const splash = (e, F) => { for (const d of [-30, 30]) burn(e, F, e.x + d, e.y, Math.round(F.st(e).atk * 0.5), 100); };
const DUMP = [['gather', 'jump', 36, { f: 0, tell: 'heavy', face: 1 }], flight('plunge', 'jump', 3.2, { rise: 1, fall: 2, hit: [-16, -24, 32, 26], max: 2.6 }), landed('spent', 'idle', 58, { shake: 3, in: splash })];
const COOL = [['dazed', 'hurt', 90, { f: 1 }]];   // frost on it: a heap of stone for a breath and a half
// the gel cube: it stretches up, drops its whole weight, and a ripple of it runs out along the floor both ways
const ripple = (e, F) => { for (const d of [-1, 1]) { const s = F.shoot(e, { x: e.x + d * 18, y: e.y - 7, vx: d * 2.5, r: 6, frames: SPRAY, dur: 4, life: 60, flip: d < 0, dmg: Math.round(F.st(e).atk * 0.6) }); s.think = floorRun; } };
const floorRun = (s, F) => { const f = F.floorAt(s.x, s.y - 4, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 6, s.y)) s.dead = true; else s.y = f - 7; };
const FLOP = [['gather', 'jump', 40, { f: 0, tell: 'heavy', face: 1 }], flight('plunge', 'jump', 2.9, { rise: 1, fall: 2, hit: [-18, -36, 36, 36], max: 1.4 }), landed('spent', 'idle', 60, { shake: 5, in: ripple })];
const LURCH2 = [['quiver', 'attack', 24, { f: 1, tell: 'heavy', face: 1 }], ['lurch', 'attack', 18, { in: (e) => { e.at = 16; }, firm: 1, go: (e, F, t) => { F.walk(e, t < 5 ? 2.6 : 0.6); }, hit: [0, -36, 42, 36] }], ['spent', 'idle', 56]];
// the gazing ooze: he is on top of it: it squats, and drops on him
const SQUAT = [['gather', 'jump', 28, { f: 0, tell: 'glint', face: 1 }], flight('plunge', 'jump', 2.8, { rise: 1, fall: 2, hit: [-15, -24, 30, 24], max: 1.6 }), landed('stuck', 'land', 40, { snd: 'squelch' })];
// what each is when it is doing nothing: the core gives it back 'idle' after a hop of its own, and it must find its way home from that
const HOME = { mold: 'crawl', tar: 'walk', puddle: 'lurk', slag: 'walk', gelcube: 'walk', eyeooze: 'walk' };
const AFTER = { slime: 'hop', mold: 'crawl', acidjelly: 'hover', tar: 'walk', bubbler: 'walk', drip: 'crawl', puddle: 'lurk', quicksilver: 'idle', slag: 'walk', gelcube: 'walk', inkblot: 'walk', eyeooze: 'walk' };

export default {
  id: 'slimes', name: 'The Ooze',
  kinds: {
    slime: { name: 'Cellar Slime', areas: ['undercroft', 'aqueduct', 'oubliette', 'ossuary', 'lab'], hp: 30, atk: 7, xp: 12, gold: [0, 3], w: 13, h: 22, spawn: 'edge', weak: ['fire', 'ice'], resist: ['thrust', 'stab'], touch: 1, reel: 6, bits: GREEN, bloodless: true },
    mold: { name: 'Rot Carpet', areas: ['undercroft', 'ossuary', 'oubliette'], hp: 22, atk: 9, xp: 10, gold: [0, 3], w: 18, h: 20, spawn: 'place', weak: ['fire'], resist: ['slash', 'earth'], touch: 0.5, reel: 0, bits: ['#2e3c2c', '#5c7046', '#a2b072'], bloodless: true },
    acidjelly: { name: 'Acid Jelly', areas: ['aqueduct', 'lab', 'oubliette'], hp: 14, atk: 8, xp: 10, gold: [0, 3], w: 12, h: 40, fly: true, spawn: 'air', weak: ['storm', 'ice'], resist: ['thrust'], touch: 0.6, bits: ['#2c3070', '#5a7cc0', '#c2cc3a'], bloodless: true },
    tar: { name: 'Living Tar', areas: ['undercroft', 'lab', 'oubliette'], hp: 32, atk: 13, def: 1, xp: 20, gold: [1, 5], w: 14, h: 22, spawn: 'edge', weak: ['fire'], resist: ['slash', 'thrust', 'stab'], touch: 0.6, reel: 3, bits: ['#0c0a12', '#2c2c40', '#6e7890'], bloodless: true },
    bubbler: { name: 'Bubbling Ooze', areas: ['aqueduct', 'lab'], hp: 20, atk: 8, xp: 11, gold: [0, 3], w: 13, h: 20, spawn: 'edge', weak: ['ice', 'storm'], touch: 0.5, reel: 6, bits: ['#285676', '#84bccc', '#c6eaee'], bloodless: true },
    drip: { name: 'Vault Drip', areas: ['undercroft', 'aqueduct', 'ossuary'], hp: 12, atk: 9, xp: 8, gold: [0, 2], w: 9, h: 14, spawn: 'ceiling', weak: ['fire', 'ice'], touch: 0.6, reel: 6, bits: GREEN, bloodless: true },
    puddle: { name: 'Sump Puddle', areas: ['aqueduct', 'undercroft'], hp: 18, atk: 11, xp: 12, gold: [0, 3], w: 16, h: 40, spawn: 'edge', weak: ['storm', 'ice'], resist: ['slash', 'fire'], touch: 0, reel: 0, bits: ['#152850', '#4a86a2', '#c6eaee'], bloodless: true },
    quicksilver: { name: 'Quicksilver', areas: ['lab'], hp: 24, atk: 10, xp: 16, gold: [1, 5], w: 12, h: 20, spawn: 'edge', weak: ['ice', 'crush'], resist: ['fire'], touch: 0.6, reel: 4, bits: ['#4e5c7a', '#b2c0d4', '#ffffff'], bloodless: true },
    slag: { name: 'Slag Heap', flame: { rate: 0.25, embers: 0.06, size: 1, at: [[-6, -22, 3], [6, -13, 6], [-12, -16, 3]] }, areas: ['lab', 'undercroft'], hp: 34, atk: 11, def: 1, xp: 18, gold: [1, 5], w: 16, h: 24, spawn: 'edge', weak: ['ice', 'crush'], immune: ['fire'], touch: 0.8, reel: 4, bits: ['#56200e', '#c45614', '#ffc85a'], bloodless: true },
    gelcube: { name: 'Gel Cube', areas: ['lab', 'oubliette', 'ossuary'], hp: 46, atk: 14, xp: 34, gold: [3, 10], w: 18, h: 36, spawn: 'edge', armour: true, rare: 0.5, weak: ['fire', 'ice'], resist: ['slash', 'thrust', 'stab'], touch: 0.6, bits: ['#24644c', '#5ea474', '#d0ecd0'], bloodless: true },
    inkblot: { name: 'Ink Blot', areas: ['lab', 'stacks', 'oubliette'], hp: 18, atk: 8, xp: 11, gold: [0, 3], w: 12, h: 20, spawn: 'edge', weak: ['holy', 'fire'], resist: ['dark'], touch: 0.5, reel: 6, bits: ['#0a0c1a', '#1a2244', '#3a4c80'], bloodless: true },
    eyeooze: { name: 'Gazing Ooze', areas: ['oubliette', 'lab', 'ossuary'], hp: 26, atk: 9, xp: 15, gold: [1, 4], w: 15, h: 24, spawn: 'edge', weak: ['holy', 'slash'], resist: ['dark'], touch: 0.5, reel: 6, bits: ['#4e4c0e', '#aaa224', '#f2ead8'], bloodless: true },
  },

  init(e, F) {
    e.tm = 0; e.cd = F.irnd(30, 70);
    switch (e.kind) {
      case 'slime': if (e.sz === undefined) e.sz = 2; go(e, 'hop', F, 'idle' + e.sz); break;
      case 'mold': go(e, 'crawl', F, 'idle'); break;
      case 'acidjelly': e.side = Math.random() < 0.5 ? -1 : 1; go(e, 'hover', F, 'idle'); break;
      case 'drip': { const h = F.st(e).h; e.top = e.y - h; e.hang = true; go(e, 'hang', F, 'hang'); break; }
      case 'puddle': e.harmless = true; go(e, 'lurk', F, 'idle'); break;
      case 'quicksilver': if (e.bead) go(e, 'bead', F, 'bead'); else go(e, 'idle', F, 'idle'); break;
      default: go(e, 'walk', F, 'walk');
    }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, st = F.st(e); e.tm++;
    if (playing(e, F)) { e.untargetable = false; e.harmless = e.kind === 'puddle'; e.fired = false; if (e.kind !== 'puddle') e.box = null; return; }
    if (e.kind !== 'puddle' && !e.hang) e.harmless = false;
    if (e.state === 'idle') { if (e.kind === 'drip') e.state = e.hang ? 'hang' : 'crawl'; else if (HOME[e.kind]) e.state = HOME[e.kind]; e.fired = false; e.box = null; }
    if (e.anim.startsWith('hurt')) {
      if (st.fly) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
      if (!F.done(e)) return; e.anim = '';
      go(e, e.kind === 'drip' && e.hang ? 'hang' : e.kind === 'quicksilver' && e.bead ? 'bead' : e.kind === 'puddle' && e.state === 'lurk' ? 'lurk' : AFTER[e.kind], F, null);
    }
    this[e.kind](e, F, p, st, p.x - e.x);
  },

  // ---- the cellar slime: hops after him in little springs; near him it sinks into itself and leaps on him. Struck, it
  // splits in two, and the halves split again, down to slimes no bigger than a fist.
  slime(e, F, p, st, dx) {
    const z = e.sz, ad = Math.abs(dx); e.box = [e.x - SW[z], e.y - SH[z], SW[z] * 2, SH[z]];
    if (e.landed) { e.landed = false; F.anim(e, 'land' + z, true); F.sfx('squelch'); if (e.state === 'leap') go(e, 'hop', F, null); }
    if (!e.ground) { if (!e.anim.startsWith('land')) F.anim(e, 'air' + z); return; }
    if (e.anim.startsWith('land') && !F.done(e)) return;
    if (e.state === 'hop') {
      F.anim(e, 'idle' + z); F.face(e);
      if (--e.cd <= 0) {
        if (ad < 90 + z * 20 && Math.abs(p.y - e.y) < 50) go(e, 'crouch', F, 'crouch' + z);
        else { F.jump(e, SPRING[z] * 0.55, e.face * (1 + z * 0.2)); e.cd = F.irnd(30, 60); }
      }
      return;
    }
    if (e.state === 'crouch' && F.done(e)) { F.jump(e, SPRING[z], F.clamp(dx / 30, -2.4, 2.4)); F.sfx('jump'); e.cd = F.irnd(50, 90); go(e, 'leap', F, 'air' + z); }
  },

  // ---- the rot carpet: a sheet of mold creeping along the flags. Near him it rears up into a curling wave and breaks
  // over him.
  // He keeps off: it humps up and runs flat along the floor at his shins. He goes over it: it breaks the other way.
  mold(e, F, p, st, dx) {
    const ad = Math.abs(dx), level = Math.abs(p.y - e.y) < 30; e.harmless = e.state === 'wave';   // (rearing it is bigger; it is the fall of it that hurts)
    if (e.state === 'crawl') {
      F.face(e); if (ad > 26 && ad < 260) { F.anim(e, 'crawl'); if (!F.walk(e, 0.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd > 0 || !level) return;
      if (ad < 46) { go(e, 'wave', F, 'attack'); e.again = 0; } else if (ad < 130 && p.onGround && F.seen(e)) { if (begin(e, F, SURGE)) e.cd = F.irnd(50, 80); }
      return;
    }
    if (e.state === 'wave') {
      e.box = F.frame(e) >= 1 && F.frame(e) <= 4 ? [e.x - 18, e.y - 30, 36, 30] : null;
      if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); F.strike(e, [0, -32, 56, 32], st.atk); }
      if (F.done(e)) {
        e.fired = false; e.box = null;
        if (!e.again && ad < 46 && level && dx * e.face < 0) { e.again = 1; F.face(e); go(e, 'wave', F, 'attack'); return; }   // he has gone over it
        e.cd = F.irnd(40, 70); go(e, 'crawl', F, 'idle');
      }
    }
  },

  // ---- the acid jelly: drifts on the damp air over him, pulsing; it clenches hard and lets fall drops of acid
  acidjelly(e, F, p, st, dx) {
    if (e.state === 'hover') {
      if (e.t % 240 === 0) e.side = -e.side;
      F.fly(e, p.x + e.side * 30 + Math.sin(e.t * 0.02) * 24, p.y - 104 + Math.sin(e.t * 0.06) * 8, 0.04, 0.8); F.anim(e, 'idle');
      if (--e.cd <= 0 && Math.abs(dx) < 50 && F.seen(e, -10)) go(e, 'clench', F, 'attack');
      return;
    }
    if (e.state === 'clench') {
      e.vx *= 0.9; e.vy *= 0.9; F.move(e);
      if (on(e, F) && !e.fired) {
        e.fired = true; e.vy = -1.4; F.sfx('squelch');
        for (let i = -1; i <= 1; i++) F.shoot(e, { x: e.x + i * 6, y: e.y - 4, vx: i * 0.2, vy: 0.4, g: 0.14, frames: DROP, dur: 6, r: 4, life: 140, onEnd: (s, F) => show(s.from, F, DSPLAT, s.x, s.y - 3, 5, 14) });
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(70, 120); go(e, 'hover', F, 'idle'); }
    }
  },

  // ---- living tar: drags itself along; near him it hauls itself up into a column twice his knee height, holds it,
  // and topples forward to slam the floor.
  // It does not stop at one: it flows along to where its head fell and hauls itself up again there, and so it comes on
  // end over end, twice or three times, until he is past it. Then it lies slack. From far off it throws itself whole.
  tar(e, F, p, st, dx) {
    const ad = Math.abs(dx), level = Math.abs(p.y - e.y) < 40;
    if (e.state === 'walk') {
      F.face(e); if (ad > 36) { F.anim(e, 'walk'); if (!F.walk(e, 0.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd > 0 || !level) return;
      if (ad < 84) { e.rolls = e.hung = 0; go(e, 'rear', F, 'attack'); } else if (ad < 190 && F.seen(e) && begin(e, F, PLUNGE)) e.cd = F.irnd(50, 80);
      return;
    }
    if (e.state === 'rear') {
      const f = F.frame(e); if (f === 2 && (e.hung = (e.hung || 0) + 1) < (e.rolls ? 14 : 8)) e.at--; e.box = f >= 1 && f <= 3 ? [e.x - 10, e.y - 46, 20, 46] : null;
      if (f === 3) F.strike(e, [6, -40, 30, 30], st.atk);
      if (on(e, F) && !e.fired) { e.fired = true; F.shake(3); F.sfx('thud'); F.strike(e, [0, -24, 68, 24], st.atk); F.spawnFx('dust', e.x + e.face * 60, e.y); }
      if (F.done(e)) {
        e.fired = false; e.box = null; e.rolls++; const on2 = dx * e.face > 20 && ad < 150 && level && e.rolls < 2 + (e.hp < e.hpMax * 0.5);
        if (on2) { for (let i = 0; i < 10; i++) if (F.step(e, e.face * 4)) break; e.hung = 0; go(e, 'rear', F, 'attack'); return; }
        e.cd = F.irnd(40, 70); go(e, 'spent', F, 'idle'); e.rest = 44;
      }
      return;
    }
    if (e.state === 'spent') { if (--e.rest <= 0) go(e, 'walk', F, 'walk'); }
  },

  // ---- the bubbling ooze: swells a bubble out of the vent on its crown and lets it go to drift after him
  bubbler(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 110) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.45))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 220 && F.seen(e, 0)) go(e, 'blow', F, 'attack');
      return;
    }
    if (e.state === 'blow') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('squelch');
        F.shoot(e, { x: e.x + e.face * 8, y: e.y - 26, vx: e.face * 0.8, vy: -0.35, home: 0.035, frames: BUBBLE, dur: 8, r: 6, life: 230, parry: true, flip: e.face < 0, onEnd: (s, F) => show(s.from, F, POP, s.x, s.y, 4, 12) });
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(90, 150); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the vault drip: a lump of ooze on the vault. When he passes under it draws itself out into a drop and falls on
  // him; then it creeps after him across the floor.
  // It is after him from the first: it slides along under the vault to be over him, letting fall a drop of itself where he
  // stands (the place marked), three of them, and then all of it comes down. On the floor it creeps, and springs.
  drip(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'hang': {
        e.box = [e.x - 10, e.top, 20, 14]; F.anim(e, 'hang'); e.cd--; if (p.dead || ad > 230 || p.y < e.y || !F.seen(e, 10)) return;
        const s = Math.sign(dx), nx = e.x + s * 0.55; if (ad > 6 && F.solid(nx + s * 8, e.top - 3) && !F.solid(nx + s * 8, e.top + 8)) e.x = nx;
        if (e.cd > 0 || ad > 34) return; const f = F.floorAt(e.x, e.top + 20, e.top + 420); if (f === null) return;
        const last = (e.drops = (e.drops || 0) + 1) > 3; F.rune(e.x, f, last ? 40 : 34, { w: last ? 24 : 12 }); go(e, last ? 'swell' : 'bead', F, 'stretch'); return;
      }
      case 'bead':   // one drop
        e.box = [e.x - 8, e.top, 16, 24]; hold(e, F, e.tm < 14 ? 0 : 1); if (e.tm < 22) return;
        F.shoot(e, { x: e.x, y: e.top + 24, vy: 0.6, g: 0.16, frames: DROP, dur: 6, r: 4, life: 160, dmg: Math.round(st.atk * 0.6), onEnd: (s, F) => show(s.from, F, DSPLAT, s.x, s.y - 3, 5, 14) });
        F.sfx('squelch'); e.cd = F.irnd(20, 34); go(e, 'hang', F, 'hang'); return;
      case 'swell': e.box = [e.x - 8, e.top, 16, 30]; if (e.tm < 26) { hold(e, F, e.tm >> 3); return; } e.hang = false; e.box = null; e.y = e.top + 34; e.vy = 1; go(e, 'plunge', F, 'fall'); F.sfx('squelch'); return;
      case 'plunge':
        if (!e.fired && F.strike(e, [-8, -18, 16, 20], st.atk)) e.fired = true;
        if (e.ground) { e.fired = false; go(e, 'stuck', F, 'splat'); F.sfx('squelch'); show(e, F, DSPLAT, e.x, e.y - 4, 4, 12); }
        return;
      case 'stuck': if (e.tm > 34) { e.cd = F.irnd(20, 40); go(e, 'crawl', F, 'crawl'); } else if (F.done(e)) e.at--; return;
      case 'crawl':
        e.box = [e.x - 9, e.y - 20, 18, 20]; F.face(e); F.anim(e, 'crawl'); e.cd--; if (e.cd <= 0 && ad < 84 && Math.abs(p.y - e.y) < 40 && begin(e, F, HOPS)) { e.cd = F.irnd(40, 70); return; }
        if (ad > (e.cd > 12 ? 40 : 8)) F.walk(e, spd(e, F, 0.6)); else if (e.cd > 12 && F.step(e, -e.face * 0.6)) e.cd = 12;
    }
  },

  // ---- the sump puddle: a dark puddle a light glances off, flat to the flags and all but out of reach. It slides under
  // him and rises up out of itself in a column that slaps down on him, then sinks flat again.
  // It stops under him and boils before it stands up (the place marked: step off it), now and then a little way on from where
  // it seemed to stop; every third time it does not stop at all, but washes through him at the ankles and boils up at his back.
  puddle(e, F, p, st, dx) {
    const ad = Math.abs(dx), up = e.state === 'rise' && F.frame(e) >= 1 && F.frame(e) <= 7, level = Math.abs(p.y - e.y) < 30;
    e.box = up ? [e.x - 8, e.y - 42, 16, 42] : [e.x - 18, e.y - 20, 36, 20]; e.harmless = true; e.untargetable = e.state === 'slide' || e.state === 'boil';   // running, it is water: a blade goes through it
    switch (e.state) {
      case 'lurk':
        F.anim(e, 'idle'); if (ad > 40 && ad < 230) { F.face(e); F.walk(e, 0.5); } if (e.washed) { e.washed = 0; if (level && ad < 60) { go(e, 'boil', F, 'slide'); return; } }
        if (--e.cd > 0 || ad > 190 || !level) return; e.turns = (e.turns || 0) + 1;
        if (e.turns % 3 === 0 && ad > 40 && ad < 150 && begin(e, F, WASH)) { e.washed = 1; e.cd = 6; return; } go(e, 'slide', F, 'slide'); return;
      case 'slide':
        F.face(e); if (!F.walk(e, 2.4) || e.tm > 120) { e.cd = F.irnd(30, 60); go(e, 'lurk', F, 'idle'); return; }
        if (ad < 10) { e.sly = Math.random() < 0.35 ? (p.vx ? Math.sign(p.vx) : e.face) : 0; go(e, 'boil', F, 'slide'); }
        return;
      case 'boil': hold(e, F, e.tm >> 2 & 1); if (e.sly && e.tm < 12) F.step(e, e.sly * 2.6); else if (!e.marked) { e.marked = 1; F.rune(e.x, e.y, 28, { w: 26 }); F.telegraph(e, 'glint', 26, { hold: false }); } if (e.tm > (e.sly ? 38 : 27)) { e.marked = e.sly = 0; F.face(e); go(e, 'rise', F, 'attack'); } return;
      case 'rise': {
        const f = F.frame(e);
        if (f === 2 || f === 3) F.strike(e, [-8, -44, 16, 44], st.atk);
        if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); F.strike(e, [0, -34, 40, 34], st.atk); show(e, F, SPRAY, e.x + e.face * 26, e.y - 6, 4, 12); }
        if (F.done(e)) { e.fired = false; e.cd = F.irnd(50, 90); go(e, 'spent', F, 'idle'); }
        return;
      }
      case 'spent': if (e.tm > 30) go(e, 'lurk', F, 'idle');
    }
  },

  // ---- quicksilver: a blob of living mercury. It gathers itself and runs at him faster than he can; struck, it bursts
  // into beads that roll apart and then run together again, and three beads together are the blob once more.
  quicksilver(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.bead) {
      e.box = [e.x - 5, e.y - 20, 10, 20]; F.anim(e, 'bead');
      if (e.tm < 70) return;
      let o = null, best = 1e9;   // the nearest other bead
      for (const q of F.G.enemies) if (q !== e && !q.dead && !q.dying && q.kind === 'quicksilver' && q.bead) { const d = Math.abs(q.x - e.x) + Math.abs(q.y - e.y) * 2; if (d < best) { best = d; o = q; } }
      if (!o) { if (e.tm > 160) { e.bead = false; e.box = null; go(e, 'idle', F, 'skid'); } return; }
      e.face = o.x > e.x ? 1 : -1; F.walk(e, 1.4, true);
      if (Math.abs(o.x - e.x) < 5 && Math.abs(o.y - e.y) < 8 && e.tm > o.tm - 1) {
        e.n = (e.n || 1) + (o.n || 1); e.hp += o.hp; o.dead = true; F.sfx('squelch');
        if (e.n >= 3) { e.bead = false; e.n = 1; e.box = null; go(e, 'idle', F, 'skid'); }
      }
      return;
    }
    switch (e.state) {
      case 'idle': F.anim(e, e.anim === 'skid' && !F.done(e) ? 'skid' : 'idle'); F.face(e); if (--e.cd <= 0 && ad < 200 && Math.abs(p.y - e.y) < 40) go(e, 'gather', F, 'attack'); return;
      case 'gather': if (F.done(e)) { go(e, 'rush', F, 'rush'); F.sfx('dash'); } return;
      case 'rush':
        F.strike(e, [-8, -16, 24, 16], st.atk);
        if (!F.walk(e, spd(e, F, 3.6), true) || e.tm > 50 || (p.x - e.x) * e.face < -50) { e.cd = F.irnd(50, 90); go(e, 'idle', F, 'skid'); }
    }
  },

  // ---- the slag heap: a heap of molten slag that drags itself along leaving fire behind it, heaves back and spits a
  // glob of melt that burns where it lands. Fire does not touch it; frost cracks it.
  // Beside it he gets two short gobs, one to either side; between, it heaves itself up and drops in its own fire, and is crusted
  // over for a second after: break it then. Frost does the same to it at once.
  slag(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e);
      if (ad > 44) { F.anim(e, 'walk'); if (!F.walk(e, 0.45)) F.anim(e, 'idle'); else if (e.tm % 60 === 0) burn(e, F, e.x - e.face * 10, e.y, Math.round(st.atk * 0.5), 140); } else F.anim(e, 'idle');
      if (--e.cd > 0 || ad > 230 || !F.seen(e, 0)) return; const level = Math.abs(p.y - e.y) < 30;
      if (e.dumpT !== 1 && level && ad > 34 && ad < 120 && begin(e, F, DUMP)) { e.dumpT = 1; e.cd = F.irnd(50, 80); return; }
      e.dumpT = 0; go(e, 'spit', F, 'attack'); e.wide = ad < 46 && level;
      return;
    }
    if (e.state === 'spit') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('squelch'); const x = e.x + e.face * 10, y = e.y - 18, g = 0.16;
        for (const t of e.wide ? [30, -44] : [0]) { let [vx, vy] = lob(F, x, y, g, 2.8); if (e.wide) { const T = 34; vx = (e.x + e.face * t - x) / T; vy = (e.y - 6 - y - 0.5 * g * T * T) / T; } F.shoot(e, { x, y, vx, vy, g, frames: GLOB[0], dur: 4, r: 5, life: 140, think: steerGlob, onEnd: (s, F) => burn(s.from, F, s.x, s.y, Math.round(s.dmg * 0.5)) }); }
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(80, 120); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the gel cube: slides along the floor with what it has swallowed hung inside it. Near him it rears back on
  // itself and lurches forward to engulf him.
  // Still beside it after the first lurch he gets another, held back a moment; from further off it stretches up and drops, and a ripple of
  // it runs out along the floor both ways: jump. After either it sags, and a blow goes in to the hilt.
  gelcube(e, F, p, st, dx) {
    const ad = Math.abs(dx), level = Math.abs(p.y - e.y) < 40;
    if (e.state === 'walk') {
      F.face(e); if (ad > 34) { F.anim(e, 'walk'); if (!F.walk(e, 0.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd > 0 || !level) return;
      if (ad < 64) { go(e, 'lurch', F, 'attack'); F.sfx('squelch'); } else if (ad < 170 && F.seen(e) && begin(e, F, FLOP)) e.cd = F.irnd(50, 80);
      return;
    }
    if (e.state === 'lurch') {
      const f = F.frame(e);
      if (f === 2 || f === 3) { F.walk(e, f === 2 ? 2.4 : 0.6); F.strike(e, [0, -36, 40, 36], st.atk); }
      if (f >= 4) { if (ad < 66 && level) { go(e, 'walk', F, 'walk'); if (begin(e, F, LURCH2)) { e.cd = F.irnd(50, 80); return; } } e.cd = F.irnd(50, 80); e.rest = 40; go(e, 'spent', F, 'idle'); }
      return;
    }
    if (e.state === 'spent') { if (--e.rest <= 0) go(e, 'walk', F, 'walk'); }
  },

  // ---- the ink blot: rears up and flings a fan of ink at him; if he closes on it, it hops away
  inkblot(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'hop') { if (e.ground && e.tm > 4) go(e, 'walk', F, 'walk'); return; }
    if (e.state === 'walk') {
      F.face(e);
      if (ad < 36 && e.ground && Math.abs(p.y - e.y) < 30 && e.cd < 40) { F.jump(e, 3.2, -e.face * 2.2); go(e, 'hop', F, 'hop'); F.sfx('jump'); return; }
      if (ad > 120) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.6))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 200 && F.seen(e, 0)) go(e, 'fling', F, 'attack');
      return;
    }
    if (e.state === 'fling') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('squelch'); const x = e.x + e.face * 6, y = e.y - 26, g = 0.15;
        for (let i = 0; i < 3; i++) { const [vx, vy] = lob(F, x, y, g, 2.2 + i * 0.7); F.shoot(e, { x, y, vx: vx * (0.75 + i * 0.25), vy, g, frames: INK[0], dur: 4, r: 4, life: 140, think: steerInk, onEnd: (s, F) => show(s.from, F, ISPLAT, s.x, s.y - 4, 8, 24) }); }
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(80, 130); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the gazing ooze: a mound of bile with eyes adrift in it. The great eye rolls to fix him, burns, and looses a
  // bolt of bile, level or up at him as he jumps.
  // The eye comes round to him slowly: get behind it. Every other time it does not stop at one bolt but rolls on, from the floor up:
  // three of them, a fan opened one by one. He is on top of it: it squats, and drops on him.
  eyeooze(e, F, p, st, dx) {
    const ad = Math.abs(dx), way = Math.sign(dx) || e.face;
    if (e.state === 'walk') {
      if (way !== e.face) { if ((e.lag = (e.lag || 0) + 1) < 30) { F.anim(e, 'idle'); return; } e.face = way; } e.lag = 0;
      const creep = (e.looks || 0) % 3 === 2;   // a look down one line, a look in a fan; then it comes creeping in to spring
      if (ad > (creep ? 48 : 110)) { F.anim(e, 'walk'); if (!F.walk(e, 0.55)) F.anim(e, 'idle'); } else if (!creep && ad < 70 && e.cd > 14 && !F.step(e, -e.face * 0.55)) F.anim(e, 'walk'); else F.anim(e, 'idle');
      if (--e.cd > 0 || ad > 260 || !F.seen(e, 0)) return;
      if (ad < 60 && Math.abs(p.y - e.y) < 40 && begin(e, F, SQUAT)) { e.cd = F.irnd(50, 80); if (creep) e.looks = 0; return; }
      if (creep && e.cd > -110) return;
      const a = Math.atan2(e.y - 16 - (p.y - 28), ad) * (180 / Math.PI); e.looks = ((e.looks || 0) % 3) + 1; e.roll = !e.roll; e.aim = e.roll ? 0 : F.clamp(Math.round(a / 30), 0, 2); go(e, 'gaze', F, 'attack' + e.aim);
      return;
    }
    if (e.state === 'gaze') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('cast'); const r = (e.aim * (e.roll ? 20 : 30) * Math.PI) / 180, vx = Math.cos(r) * 3 * e.face, vy = -Math.sin(r) * 3;
        F.shoot(e, { x: e.x + e.face * 12, y: e.y - 16 - e.aim * 3, vx, vy, frames: BOLT[dirIdx(vx, vy, 16)], r: 4, life: 120, parry: true });
      }
      if (e.roll && e.aim < 2 && e.fired && F.frame(e) > 3) { e.fired = false; e.aim++; go(e, 'gaze', F, 'attack' + e.aim); e.at = 8; return; }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(70, 110); go(e, 'walk', F, 'walk'); }
    }
  },

  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state, st = F.st(e);
    pays(e, F, dmg, a, k === 'gelcube' ? 1 : 0.6); if (k === 'slag' && a.el === 'ice' && e.hp - dmg > 0) { F.releaseToken(e); e.tg = null; e.fired = false; e.sc = COOL; e.si = 0; e.sct = 0; e.state = 'dazed'; F.anim(e, 'hurt', true); e.sca = 'hurt'; F.sfx('tick'); return; }
    if (firm(e) || open(e)) return;
    if (k === 'slime') {
      if (e.sz > 0 && e.hp - dmg > 1) {   // it splits: two of the next size down share what it has left
        const rem = e.hp - dmg, z = e.sz - 1, o = F.spawn('slime', e.x, e.y, { lv: e.lv, sz: z });
        e.sz = z; e.hp = Math.ceil(rem / 2) + dmg; F.sfx('squelch'); F.debris(e.x, e.y - SH[z], 4, st.bits);
        if (o) { if (a.hits) a.hits.add(o); o.hp = Math.max(1, Math.floor(rem / 2)); o.face = -e.face; F.jump(o, 3, (a.dir || F.p.face || 1) * 1.6); o.cd = F.irnd(40, 70); go(o, 'leap', F, 'air' + z); }
        F.jump(e, 2.6, -(a.dir || F.p.face || 1) * 0.8); go(e, 'leap', F, 'air' + z); return;
      }
      F.anim(e, 'hurt' + e.sz, true); return;
    }
    if (k === 'quicksilver' && !e.bead && e.hp - dmg > 2) {   // it bursts into three beads
      const rem = e.hp - dmg; e.bead = true; e.n = 1; e.hp = Math.ceil(rem / 3) + dmg; F.sfx('squelch');
      for (const v of [-1.8, 1.8]) { const o = F.spawn('quicksilver', e.x, e.y, { lv: e.lv, bead: true, n: 1 }); if (o) { if (a.hits) a.hits.add(o); o.hp = Math.max(1, Math.floor(rem / 3)); F.jump(o, 2.6, v); } }
      go(e, 'bead', F, 'bead'); F.jump(e, 2, 0); return;
    }
    if (k === 'puddle' && s === 'lurk') { F.anim(e, 'hurt', true); e.cd = 0; return; } if (e.kind === 'drip' && (s === 'bead' || s === 'swell' || s === 'plunge')) return;
    if (k === 'drip' && e.hang) { F.anim(e, 'hurtHang', true); return; }
    if ((k === 'mold' && s === 'wave') || (k === 'tar' && s === 'rear') || (k === 'gelcube' && s === 'lurch') || (k === 'quicksilver' && (s === 'rush' || e.bead)) || (k === 'puddle' && s !== 'lurk')) return;
    if ((k === 'drip' && (s === 'fall' || s === 'splat')) || (k === 'acidjelly' && s === 'clench') || (k === 'slag' && s === 'spit') || (k === 'inkblot' && s === 'hop')) return;
    F.anim(e, 'hurt', true);
  },
  die(e, F) {
    const st = F.st(e); e.harmless = true; e.box = null;
    F.debris(e.x, e.y - Math.min(20, st.h * 0.5), 6, st.bits);
    if (e.kind === 'slime') { F.anim(e, 'death' + e.sz, true); return true; }
    if (e.kind === 'quicksilver' && e.bead) { F.anim(e, 'beadDeath', true); return true; }
    if (e.kind === 'drip' && e.hang) { F.anim(e, 'deathHang', true); return true; }
    if (e.kind === 'slag') burn(e, F, e.x, e.y, Math.round(st.atk * 0.5), 90);
    if (st.fly) { F.anim(e, 'fall', true); e.vy = Math.min(e.vy || 0, 0); return true; }
    F.anim(e, 'death', true); return true;
  },
  dieThink(e, F) {
    if (e.anim === 'fall') {
      e.vy = Math.min(5, (e.vy || 0) + 0.2); e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.95;
      const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2); if (f !== null) { e.y = f; e.ground = true; F.anim(e, 'death', true); F.sfx('squelch'); return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (!e.hang && !e.ground && !F.st(e).fly) { e.vy = Math.min(6, (e.vy || 0) + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; e.ground = true; } else e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },

  draw(ctx, e, sx, sy, F) {
    if (e.kind === 'drip' && e.hang) { F.drawAnim(ctx, e, sx, sy - (e.y - e.top)); return; }   // its hang frames hang from the vault
    F.drawAnim(ctx, e, sx, sy);
  },
};
