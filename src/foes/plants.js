// The Thorns: what grows in the castle and will not stay put. The mandrake that screams, the snapjaw lily, the thorn
// lash, the walking yew, the puffball, the pitcher plant, the tumble bramble, the seed gourd, the iron flytrap, the
// strangler creeper, the shambling cap, thistledown.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/plants.mjs -> atlas foe_plants.
import { pays } from './_beats.js';
const names = (b, n) => Array.from({ length: n }, (_, i) => b + '_' + i);
const SCREAM = [names('scream0', 4), names('scream1', 4), names('scream2', 4)], CLOUD = names('cloud', 4), SPORE = names('spore', 3);
const ACID = names('acid', 8).map((a) => [a]), SPLASH = names('acidsplash', 3), SEED = names('seed', 16).map((a) => [a]), BARB = names('barb', 16).map((a) => [a]);
const VINE = ['#141e10', '#263a18', '#3e5a22'], SAP = ['#1e3216', '#3e6a26', '#76a83c'];
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const hitAt = (e, F, key = 'hit') => { const an = F.an(e); return an && an[key] !== undefined ? an[key] : 2; };
const on = (e, F, key) => F.frame(e) === hitAt(e, F, key);
// a frame of its clip held: the clip stands there however long the state has run
const pose = (e, F, i) => { const d = F.an(e).dur; let t = 0; for (let k = 0; k <= i; k++) t += d[k]; e.at = t - 1; };
const spd = (e, F, d = 1) => { const an = F.an(e); return (an && an.speed) || d; };
// is (x, y) within rx, ry of him (his body is a column 12 wide and about 50 tall above his feet)
const touches = (p, x, y, rx, ry) => !p.dead && Math.abs(p.x - x) < 6 + rx && y > p.y - 50 - ry && y < p.y + ry;
// a lob that lands on him: the velocity from (x, y) under gravity g
const lob = (F, x, y, g, sp = 3) => { const p = F.p, T = F.clamp(Math.abs(p.x - x) / sp, 24, 60); return [(p.x - x) / T, (p.y - 10 - y - 0.5 * g * T * T) / T]; };
// a choking cloud that hangs where it burst and hurts him while he stands in it
function cloud(e, F, x, y, dmg, life = 72, rx = 20) {
  F.shoot(e, { x, y, vy: -0.12, frames: CLOUD, dur: life >> 2, life, r: -60, dmg: 0, ghost: true, hit: dmg, rx,
    think: (s, F) => { if (s.t % 18 === 6 && touches(F.p, s.x, s.y, s.rx, 14)) F.hurt(s.hit, s.x); } });
}
const steer = (list) => (s) => { s.frames = list[dirIdx(s.vx, s.vy, list.length)]; };
const steerAcid = steer(ACID);
// the fat seed splits where it falls: a thorn along the floor to each side, and three up and over
function burst(s, F) {
  if (s.from.dead) return; F.sfx('squelch'); F.debris(s.x, s.y - 4, 5, ['#6a5418', '#b89a34', '#e8d47a']);
  for (const [vx, vy, g] of THORNS) F.shoot(s.from, { x: s.x, y: s.y - 8, vx, vy, g, frames: BARB[dirIdx(vx, vy, 16)], r: 3, life: 26, ghost: true, think: g ? steerBarb : null });
}
const THORNS = [[2.7, 0, 0], [-2.7, 0, 0], [1.5, -2.6, 0.12], [-1.5, -2.6, 0.12], [0, -3.1, 0.12]];
const steerBarb = steer(BARB);
const AFTER = { mandrake: 'buried', snapper: 'idle', thornvine: 'idle', treant: 'walk', sporepod: 'idle', pitcher: 'idle', bramble: 'roll', seedspitter: 'idle', flytrap: 'idle', creeper: 'hang', shroom: 'walk', thistle: 'drift' };
const HURT = { hurt: 1, hurtUp: 1 };
const ROOT_BOX = [16, -23, 96, 23];   // match the tips and bases in _yew.mjs
function rootGround(e, F) {
  for (let d = ROOT_BOX[0]; d <= ROOT_BOX[0] + ROOT_BOX[2]; d += F.TILE) {
    if (F.floorAt(e.x + e.face * d, e.y - 2, e.y + 2, false) !== e.y) return false;
  }
  return true;
}
function clearRootMark(e, F) {
  if (!e.rootMark) return;
  F.G.runes = F.G.runes.filter(r => r !== e.rootMark);
  e.rootMark = null;
}

export default {
  id: 'plants', name: 'The Thorns',
  kinds: {
    mandrake: { name: 'Mandrake', areas: ['conservatory', 'woods', 'ossuary'], hp: 10, atk: 9, xp: 8, gold: [0, 3], w: 8, h: 20, spawn: 'earth', weak: ['fire', 'slash'], resist: ['earth'], touch: 0, bits: ['#3a2a1c', '#7a5c3a', '#c4a070'], bloodless: true },
    snapper: { name: 'Snapjaw Lily', rooted: true, areas: ['conservatory', 'menagerie'], hp: 24, atk: 11, xp: 12, gold: [1, 4], w: 9, h: 34, spawn: 'place', weak: ['fire', 'slash'], touch: 0.4, reel: 0, bits: SAP, bloodless: true },
    thornvine: { name: 'Thorn Lash', areas: ['conservatory', 'cloister', 'woods'], hp: 20, atk: 10, xp: 10, gold: [0, 3], w: 10, h: 22, spawn: 'place', weak: ['fire', 'slash'], resist: ['thrust', 'stab'], touch: 0.6, reel: 0, bits: VINE, bloodless: true },
    treant: { name: 'Walking Yew', areas: ['conservatory', 'woods', 'cloister'], hp: 70, atk: 16, def: 2, xp: 40, gold: [3, 9], w: 20, h: 76, spawn: 'edge', armour: true, rare: 0.5, weak: ['fire', 'heavy'], resist: ['thrust', 'stab', 'earth'], touch: 0.5, bits: ['#1e1620', '#443034', '#7a5a4c'], bloodless: true },
    sporepod: { name: 'Puffball', areas: ['conservatory', 'ossuary', 'oubliette', 'woods'], hp: 8, atk: 7, xp: 5, gold: [0, 2], w: 9, h: 20, spawn: 'earth', weak: ['fire', 'wind'], touch: 0, reel: 0, bits: ['#6a5418', '#b89a34', '#e8d47a'], bloodless: true },
    pitcher: { name: 'Pitcher Plant', areas: ['conservatory'], hp: 20, atk: 9, xp: 11, gold: [1, 4], w: 9, h: 38, spawn: 'place', weak: ['fire', 'ice'], touch: 0.3, reel: 0, bits: ['#2e1238', '#6a3478', '#b07ac0'], bloodless: true },
    bramble: { name: 'Tumble Bramble', areas: ['conservatory', 'ramparts', 'cloister', 'woods'], hp: 6, atk: 7, xp: 4, gold: [0, 1], w: 10, h: 20, spawn: 'edge', weak: ['fire', 'slash'], touch: 1, reel: 4, bits: ['#30222a', '#5c423e', '#9c785e'], bloodless: true },
    seedspitter: { name: 'Seed Gourd', areas: ['conservatory', 'menagerie'], hp: 14, atk: 7, xp: 8, gold: [0, 3], w: 9, h: 22, spawn: 'place', weak: ['fire', 'crush'], touch: 0.3, reel: 0, bits: ['#6a5418', '#b89a34', '#e8d47a'], bloodless: true },
    flytrap: { name: 'Iron Flytrap', areas: ['conservatory', 'menagerie'], hp: 22, atk: 14, xp: 12, gold: [1, 4], w: 16, h: 8, spawn: 'place', weak: ['fire', 'slash'], resist: ['thrust'], touch: 0, reel: 0, bits: SAP, bloodless: true },
    creeper: { name: 'Strangler Creeper', areas: ['conservatory', 'cloister', 'undercroft'], hp: 18, atk: 9, xp: 10, gold: [0, 3], w: 14, h: 16, spawn: 'ceiling', weak: ['fire', 'slash'], touch: 0.4, reel: 0, bits: SAP, bloodless: true },
    shroom: { name: 'Shambling Cap', areas: ['conservatory', 'undercroft', 'ossuary', 'oubliette', 'woods'], hp: 28, atk: 9, xp: 14, gold: [1, 4], w: 11, h: 44, spawn: 'edge', weak: ['fire', 'slash'], resist: ['earth', 'dark'], touch: 0.5, reel: 6, bits: ['#5a1a14', '#b0402a', '#e8d47a'], bloodless: true },
    thistle: { name: 'Thistledown', areas: ['conservatory', 'ramparts', 'cloister', 'woods'], hp: 4, atk: 6, xp: 3, gold: [0, 1], w: 9, h: 26, fly: true, spawn: 'air', weak: ['fire', 'wind'], touch: 0.3, bits: ['#8a8698', '#c6c2cc', '#a86ab4'], bloodless: true },
  },

  init(e, F) {
    e.tm = 0; e.cd = F.irnd(30, 70);
    switch (e.kind) {
      case 'mandrake': e.harmless = true; go(e, 'buried', F, 'idle'); break;
      case 'sporepod': e.harmless = true; go(e, 'idle', F, 'idle'); break;
      case 'flytrap': e.harmless = true; go(e, 'idle', F, 'idle'); break;
      case 'creeper': { // it hangs from the vault on its own vine: e.top is the vault, e.y the foot of its clump
        const h = F.st(e).h; let top = e.y - h; for (let y = e.y - h; y > e.y - h - 40; y -= 2) if (F.solid(e.x, y)) { top = y + 2; break; }
        e.top = top; e.y0 = e.y = top + h; e.hang = true; e.reach = 0; go(e, 'hang', F, 'idle'); break;
      }
      case 'bramble': e.face = e.x < F.p.x ? 1 : -1; go(e, 'roll', F, 'idle'); break;
      case 'thistle': e.ph = F.rnd(0, 6); go(e, 'drift', F, 'idle'); break;
      case 'treant':
        // Only the Yew at the ford gets the longer duel. The warded and elite
        // Yews in the castle already have their own encounter rules.
        e.ford = F.G.roomId === 'woods_8';
        if (e.ford) e.hp = e.hpMax = Math.round(e.hpMax * 1.2);
        go(e, 'walk', F, 'walk'); break;
      case 'shroom': go(e, 'walk', F, 'walk'); break;
      default: go(e, 'idle', F, 'idle');
    }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, st = F.st(e); e.tm++;
    if (HURT[e.anim]) {
      if (st.fly) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
      if (!F.done(e)) return; e.anim = ''; go(e, e.kind === 'mandrake' && e.state === 'up' ? 'up' : AFTER[e.kind], F, null);
    }
    this[e.kind](e, F, p, st, p.x - e.x);
  },

  // ---- the mandrake: a tuft of leaves in the soil. When he comes near it hauls itself out, a pale forked root with a
  // face, and screams: a ring of sound that hurts all round it. It stays up a while, screams again, and sinks.
  mandrake(e, F, p, st, dx) {
    const ad = Math.abs(dx), near = ad < 76 && Math.abs(p.y - e.y) < 50;
    e.box = e.state === 'buried' || e.state === 'sink' ? [e.x - 9, e.y - 20, 18, 20] : [e.x - 8, e.y - 32, 16, 32];
    switch (e.state) {
      case 'buried': F.anim(e, 'idle'); if (--e.cd <= 0 && near) { F.face(e); go(e, 'scream', F, 'attack'); F.sfx('rise'); } return;
      case 'scream':
        if (on(e, F) && !e.fired) {
          e.fired = true; F.shake(2); F.sfx('groan');
          F.shoot(e, { x: e.x, y: e.y - 22, frames: SCREAM[0], dur: 2, life: 18, r: -60, dmg: 0, ghost: true, think: (s) => { s.frames = SCREAM[Math.min(2, (s.t / 6) | 0)]; } });
          if (near) F.hurt(st.atk, e.x);
        }
        if (F.done(e)) { e.fired = false; e.cd = F.irnd(70, 110); e.up = F.irnd(90, 150); go(e, 'up', F, 'upIdle'); }
        return;
      case 'up':   // up out of the soil, muttering; it screams again if he stays, and sinks if he goes
        F.anim(e, 'upIdle'); F.face(e);
        if (--e.cd <= 0 && near) { go(e, 'scream', F, 'shriek'); return; }
        if (--e.up <= 0 || ad > 160) go(e, 'sink', F, 'sink');
        return;
      case 'sink': if (F.done(e)) { e.cd = F.irnd(50, 90); go(e, 'buried', F, 'idle'); }
    }
  },

  // ---- the snapjaw lily: rooted, its head swaying on a long stalk. It draws its head back low with the jaws gaping,
  // then the stalk straightens and the head flies out a long way and snaps shut. Three ways, in turn: the plain bite; a false
  // one (the head goes back, comes up again as if it thought better of it, and then bites him who came in on that); and two
  // bites running, the second where he has gone. After the last of them its neck lies out along the floor, and it is slow to draw it in.
  snapper(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'idle') {
      F.anim(e, 'idle'); e.box = null; F.face(e);
      if (--e.cd <= 0 && ad < 84 && Math.abs(p.y - e.y) < 40) { e.way = e.did ? ((e.way || 0) + 1) % 3 : 0; e.twice = e.way === 2; go(e, e.way === 1 ? 'draw' : 'bite', F, 'attack'); F.sfx('rise'); }
      return;
    }
    if (e.state === 'draw') {   // the lie: back, and up again
      if (e.tm < 17) return pose(e, F, e.tm < 7 ? 0 : 1);
      if (e.tm === 17) F.anim(e, 'idle', true); if (e.tm > 30) { go(e, 'bite', F, 'attack'); F.face(e); } return;
    }
    if (e.state === 'bite') {
      const w = e.way === 1 ? 20 : 25; if (e.tm < w) { if (e.tm < 12) F.face(e); if (e.tm === 4) F.telegraph(e, 'glint', w - 4, { hold: false, tip: [-6, -26] }); return pose(e, F, e.tm < 7 ? 0 : 1); }
      const f = F.frame(e), out = f === 2 || f === 3 || f === 4;
      e.box = out ? (e.face > 0 ? [e.x - 9, e.y - 40, 82, 40] : [e.x - 73, e.y - 40, 82, 40]) : null;
      if (f === 2) F.strike(e, [26, -42, 34, 22], st.atk);
      if (f === 3) { F.strike(e, [50, -40, 30, 24], st.atk); if (!e.fired) { e.fired = true; F.sfx('stab'); } }
      if (f === 4 && !e.twice) { e.fired = false; go(e, 'spent', F, null); return; }
      if (F.done(e)) { e.fired = false; e.box = null; e.twice = false; go(e, 'bite', F, 'attack'); }   // (the second of two)
      return;
    }
    // its neck out along the floor
    e.box = e.face > 0 ? [e.x - 9, e.y - 40, 82, 40] : [e.x - 73, e.y - 40, 82, 40];
    if (e.tm < 30) return pose(e, F, 4);
    if (F.done(e)) { e.box = null; e.cd = F.irnd(26, 46); go(e, 'idle', F, 'idle'); }
  },

  // ---- the thorn lash: a bramble cane coiled up out of the floor. It rears back over itself and lashes out low, at his
  // knees; he jumps it or takes the thorns. The cane comes back along the floor the way it went, so he jumps twice; every
  // other time it only goes out, and lies there. At a man out of its reach it cracks a thorn off its end: at his knees, then at his breast.
  thornvine(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'idle') {
      F.anim(e, 'idle'); F.face(e); if (--e.cd > 0 || Math.abs(p.y - e.y) >= 30 || !F.seen(e, 0)) return;
      if (ad < 92) { e.way = e.did ? (e.way || 0) + 1 : 0; e.back = false; go(e, 'lash', F, 'attack'); F.sfx('rise'); }
      else if (ad < 200 && F.claimToken(e, 1, 90, 'ranged')) { go(e, 'flick', F, 'attack'); F.sfx('rise'); }
      return;
    }
    const f = F.frame(e), w = 26;
    if (e.tm < w) { if (e.tm < 14) F.face(e); if (e.tm === 5) F.telegraph(e, 'glint', w - 5, { hold: false, tip: [-4, -24] }); return pose(e, F, e.tm < 7 ? 0 : 1); }
    if (e.state === 'lash') {
      if (f === 2) F.strike(e, [8, -24, 46, 24], st.atk);
      if (f === 3 || f === 4) { F.strike(e, [8, -18, 80, 18], st.atk); if (!e.fired) { e.fired = true; e.outT = e.tm; F.sfx('swingHeavy'); } }
      if (f === 5) {   // it lies out at its length; then home, along the floor
        if (e.tm < e.outT + 34) return pose(e, F, 4);
        if (e.way & 1 && !e.back) { e.back = true; F.sfx('swing'); F.strike(e, [8, -18, 80, 18], st.atk); F.spawnFx('dust', e.x + e.face * 60, e.y); }
      }
    } else if (f === 3 && !e.fired) {   // the thorn
      e.fired = true; e.high = !e.high; const vx = e.face * 3.3; F.sfx('shot');
      F.shoot(e, { x: e.x + e.face * 40, y: e.y - (e.high ? 12 : 46), vx, vy: 0, frames: BARB[dirIdx(vx, 0, 16)], r: 4, life: 80, parry: true });
    }
    if (F.done(e)) { F.releaseToken(e); e.fired = false; e.cd = e.state === 'flick' ? F.irnd(34, 60) : F.irnd(28, 50); go(e, 'idle', F, 'idle'); }
  },

  // ---- the walking yew. Below half life at the ford it alternates the overhead
  // blow with a low, jumpable row of roots. Both commit to the facing at windup.
  treant(e, F, p, st, dx) {
    const ad = Math.abs(dx), fierce = e.ford && e.hp * 2 <= e.hpMax;
    if (e.state !== 'slam' && e.state !== 'roots') {
      F.face(e);
      if (ad > 46) {
        F.anim(e, 'walk');
        if (!F.walk(e, spd(e, F, 0.4))) F.anim(e, 'idle');
        else if (e.at % 18 === 0) F.sfx('step');
      } else F.anim(e, 'idle');
      if (--e.cd > 0 || Math.abs(p.y - e.y) >= 50 || ad >= 110) return;
      // Keep the spikes on continuous ground, including when fought back to the ledge.
      // (a yew of the castle does it from the first, at one who stands off from its arms)
      const roots = (fierce || (!e.ford && ad > 50)) && !e.lastRoots && e.ground && rootGround(e, F);
      if (!roots && ad >= 70) return;
      e.fired = false;
      go(e, roots ? 'roots' : 'slam', F, roots ? 'roots' : 'attack');
      F.sfx('groan');
      if (roots) {
        const clip = F.an(e), warn = clip.dur.slice(0, clip.hit).reduce((a, b) => a + b, 0);
        F.telegraph(e, 'heavy', warn, { hold: false });
        e.rootMark = F.rune(e.x + e.face * (ROOT_BOX[0] + ROOT_BOX[2] / 2), e.y, warn, { w: ROOT_BOX[2] });
      }
      return;
    }
    const roots = e.state === 'roots';
    // Hold the apex, leaving the last two ticks free for the downswing.
    if (!roots && !e.tgDone && F.frame(e) === hitAt(e, F) - 2) F.telegraph(e, 'heavy', 20);
    if (on(e, F) && !e.fired) {
      e.fired = true; e.lastRoots = roots; F.shake(4); F.sfx('thud');
      if (roots) {
        clearRootMark(e, F);
        F.strike(e, ROOT_BOX, Math.round(st.atk * 0.65));
        F.spawnFx('dust', e.x + e.face * 94, e.y);
      } else {
        F.strike(e, [0, -80, 76, 80], st.atk);
        F.spawnFx('dust', e.x + e.face * 52, e.y); F.spawnFx('dust', e.x + e.face * 70, e.y);
        // A full backdash from the Yew's stopping distance clears the ford tremor.
        if (e.ford) F.spawnFx('dust', e.x + e.face * 90, e.y);
        const tremor = dx * e.face;   // (only before it: behind the yew there is nothing to fear but the next one)
        if (p.onGround && Math.abs(p.y - e.y) < 6 && tremor >= 76 && tremor < 96) F.hurt(Math.round(st.atk * 0.5), e.x);
      }
    }
    if (F.done(e)) {
      e.cd = fierce ? F.irnd(48, 68) : e.ford ? F.irnd(62, 90) : F.irnd(70, 120);
      go(e, 'walk', F, 'walk');
    }
  },

  // ---- the puffball: a fat pale puffball in a ring of grass. When he comes close it swells, and swells, and bursts in a
  // choking cloud that hangs there; then it lies slumped and slowly fills again.
  sporepod(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'idle': F.anim(e, 'idle'); if (--e.cd <= 0 && ad < 54 && Math.abs(p.y - e.y) < 40) go(e, 'swell', F, 'attack'); return;
      case 'swell':
        if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); cloud(e, F, e.x, e.y - 14, st.atk); F.spawnFx('dust', e.x, e.y); }
        if (F.done(e)) { e.fired = false; go(e, 'grow', F, 'grow'); }
        return;
      case 'grow': if (F.done(e)) { e.cd = F.irnd(40, 80); go(e, 'idle', F, 'idle'); }
    }
  },

  // ---- the pitcher plant: a tall red-veined jug. Its lid lifts, the jug tilts back, and it spits three gobs of acid high
  // over, each on a place it marks: past him, short of him, and then between the two, where he has gone to be out of the way.
  // His blade can knock a gob out of the air. Empty, it stands with its lid up and drinks, and a blow goes deep. One who
  // comes in under its lip has it slop over at its own foot.
  pitcher(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'idle') {
      F.anim(e, 'idle'); F.face(e);
      if (--e.cd <= 0 && ad < 220 && F.seen(e, 0) && F.claimToken(e, 1, 160, 'ranged')) { e.gob = 0; e.near = ad < 40; go(e, 'spit', F, 'attack'); }
      return;
    }
    if (e.state === 'spit') {
      const f = F.frame(e); if (e.gob === 0 && e.tm < 24 && f > 1) return pose(e, F, 1);
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('squelch'); const n = e.gob++, s = Math.sign(dx) || e.face, off = e.near ? [0, 26, 0][n] * s : [40, -40, 0][n] * s;
        F.mortar(e, { x: e.x + e.face * 4, y: e.y - 40, time: e.near ? 34 + n * 8 : 50, off, lead: n === 2 ? 0.5 : 0.2, g: 0.16, w: 24, frames: ACID[0], dur: 4, r: 5, think: steerAcid, onEnd: (q, F) => F.shoot(q.from, { x: q.x, y: q.y - 4, frames: SPLASH, dur: 5, life: 14, r: -60, dmg: 0, ghost: true }) });
      }
      if (f > hitAt(e, F) && e.gob < (e.near ? 2 : 3)) { e.fired = false; pose(e, F, 1); return; }
      if (F.done(e)) { e.fired = false; F.releaseToken(e); go(e, 'spent', F, 'idle'); }
      return;
    }
    if (e.tm < 54) { F.anim(e, 'idle'); if (e.tm === 12) F.sfx('squelch'); } else { e.cd = F.irnd(20, 44); go(e, 'idle', F, 'idle'); }   // it drinks
  },

  // ---- the tumble bramble: a ball of dead thorny canes that bounds along the floor. It squats on landing and, near
  // him, gathers itself and springs straight at him; then rolls on past and comes back.
  bramble(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.landed) { e.landed = false; F.anim(e, 'land', true); F.sfx('step'); }
    if (e.anim === 'land' && !F.done(e)) return;
    switch (e.state) {
      case 'roll':
        F.anim(e, 'idle');
        if (!e.ground) return;
        if (dx * e.face < -90) { e.face = -e.face; }   // gone well past him: come back
        if (!F.walk(e, 1.5, true)) { e.face = -e.face; F.jump(e, 2.4, e.face * 1.2); return; }
        if (e.tm % 34 === 0) F.jump(e, 2.2, e.face * 1.6);
        if (--e.cd <= 0 && ad < 80 && ad > 24 && dx * e.face > 0) { go(e, 'gather', F, 'land'); }
        return;
      case 'gather': if (F.done(e)) { F.jump(e, 3.6, F.clamp(dx / 26, -2.8, 2.8)); F.sfx('jump'); e.cd = F.irnd(60, 100); go(e, 'roll', F, 'idle'); }
    }
  },

  // ---- the seed gourd: a squat gourd on a stem that turns its mouth to him, puffs its cheeks, and spits hard seeds at any
  // angle from level to straight up: two in quick time, and then, after a breath, a fat one high over that is marked where it
  // will fall and splits there into thorns, to either side and up. He has to leave where the first two have put him.
  seedspitter(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'idle': {
        F.anim(e, 'idle'); F.face(e);
        if (--e.cd <= 0 && ad < 240 && F.seen(e, 0) && F.claimToken(e, 1, 150, 'ranged')) {
          const a = Math.atan2(e.y - 14 - (p.y - 28), ad) * (180 / Math.PI); e.aim = F.clamp(Math.round(a / 22.5), 0, 4); e.shots = 3; go(e, 'aim', F, 'aim' + e.aim); F.telegraph(e, 'glint', 22, { hold: false, tip: [10, -16] });
        }
        return;
      }
      case 'aim': if (e.tm >= 22) go(e, 'fire', F, 'fire' + e.aim); else if (F.done(e)) e.at--; return;
      case 'puff': if (F.done(e)) e.at--; if (e.tm >= 24) go(e, 'fire', F, 'fire3'); return;   // its cheeks out, its mouth to the vault
      case 'fire':
        if (e.tm === 1) {
          F.sfx('shot');
          if (e.shots === 1) F.mortar(e, { x: e.x + 4 * e.face, y: e.y - 24, time: 52, lead: 0.5, w: 34, frames: SEED[4], r: 5, onEnd: burst });
          else {
            const r = (e.aim * 22.5 * Math.PI) / 180, vx = Math.cos(r) * 3.4 * e.face, vy = -Math.sin(r) * 3.4;
            F.shoot(e, { x: e.x + Math.cos(r) * 11 * e.face, y: e.y - 14 - Math.sin(r) * 11, vx, vy, frames: SEED[dirIdx(vx, vy, 16)], r: 3, life: 90, parry: true });
          }
        }
        if (F.done(e)) {
          if (--e.shots > 1) go(e, 'fire', F, 'fire' + e.aim); else if (e.shots === 1) go(e, 'puff', F, 'aim3');
          else { F.releaseToken(e); go(e, 'spent', F, 'idle'); }
        }
        return;
      case 'spent': F.anim(e, 'idle'); if (e.tm >= 26) { e.cd = F.irnd(22, 46); go(e, 'idle', F, 'idle'); }
    }
  },

  // ---- the iron flytrap: a flytrap the size of a man trap laid flat in the floor, its spined jaws open. A foot on it and
  // the lobes twitch, twice; then they spring shut on whatever is still standing there. And it is not where it was: when
  // he turns his back on it, it goes after him, a hop at a time, and keeps still when he looks. Beside him, or struck, it
  // gathers itself and springs at his legs with its jaws wide, comes down shut, and lies there shut a good while.
  flytrap(e, F, p, st, dx) {
    const ad = Math.abs(dx), level = Math.abs(p.y - e.y) < 12, on0 = ad < 20 && Math.abs(p.y - e.y) < 8;
    e.box = e.state === 'snap' || e.state === 'spring' ? [e.x - 12, e.y - 26, 24, 26] : [e.x - 16, e.y - 20, 32, 20];
    switch (e.state) {
      case 'idle': {
        F.anim(e, 'idle'); if (!e.ground || --e.cd > 0) return;
        if (on0) { e.jump = false; go(e, 'tense', F, 'tense'); F.sfx('tick'); return; }
        if (!level || !F.seen(e, 0)) return;
        if (ad < 78 && (e.tm > 34 || e.did || e.stung)) { if (F.claimToken(e, 1, 120)) { e.jump = true; e.stung = false; go(e, 'tense', F, 'tense'); F.sfx('tick'); F.telegraph(e, 'glint', 28, { hold: false, tip: [0, -14] }); } return; }
        const back = p.face === Math.sign(dx);   // he looks the other way
        if (ad > 60 && ad < 220 && back && e.tm % 24 === 0) { const s = Math.sign(dx); if (F.floorAt(e.x + s * 30, e.y - 3, e.y + 3) !== null && !F.wallAt(e.x + s * 24, e.y, 12, 14)) { F.jump(e, 1.5, s * 1.1); F.sfx('tick'); } }
        return;
      }
      case 'tense':
        if (e.tm < (e.jump ? 28 : 18)) { if (F.done(e)) e.at = 0; return; }
        if (e.jump) { const d = F.clamp(dx / 26, -3.2, 3.2); e.face = d < 0 ? -1 : 1; F.jump(e, 3.1, d); F.sfx('jump'); go(e, 'spring', F, 'idle'); } else { go(e, 'snap', F, 'attack'); F.sfx('stab'); }
        return;
      case 'spring':   // jaws wide, through the air
        if (e.tm > 6 && F.strike(e, [-13, -20, 26, 20], st.atk)) e.hd = true;
        if (e.ground && e.tm > 3) { F.releaseToken(e); e.shut = !e.hd; e.hd = false; go(e, 'snap', F, 'attack'); F.sfx('stab'); F.spawnFx('dust', e.x, e.y); }
        return;
      case 'snap':
        if (!e.jump && F.frame(e) <= 1) F.strike(e, [-14, -30, 28, 30], st.atk);
        if (F.done(e)) { e.cd = F.irnd(24, 46); go(e, 'idle', F, 'idle'); }
    }
  },

  // ---- the strangler creeper: a mass of creeper hung from the vault. When he passes under, it lets itself down on its
  // vine to just over his head, drops its tendrils on him to grope and drag, and hauls itself back up.
  creeper(e, F, p, st, dx) {
    const ad = Math.abs(dx), hi = p.y - 50 - 34;   // where the clump stops: its tendrils reach his chest from there
    const r = e.state === 'grope' ? [0.1, 0.6, 1, 1, 0.6, 0.25, 0][F.frame(e)] : 0;
    e.box = [e.x - 14, e.y - st.h, 28, st.h + r * 52];
    switch (e.state) {
      case 'hang': F.anim(e, 'idle'); if (--e.cd <= 0 && ad < 44 && p.y > e.y && p.y - e.y < 420) { go(e, 'down', F, 'idle'); F.sfx('rise'); } return;
      case 'down': e.y = Math.min(e.y + 2.6, Math.max(e.y0, hi)); if (e.y >= Math.max(e.y0, hi) - 0.5) go(e, 'grope', F, 'attack'); return;
      case 'grope':
        if (r >= 0.6) F.strike(e, [-18, 0, 36, r * 56], st.atk);
        if (F.done(e)) go(e, 'up', F, 'idle');
        return;
      case 'up': e.y = Math.max(e.y0, e.y - 1.4); if (e.y <= e.y0) { e.cd = F.irnd(50, 100); go(e, 'hang', F, 'idle'); }
    }
  },

  // ---- the shambling cap: a mushroom as tall as his chest on a split stalk. It rears back, bows sharply, and puffs a
  // drift of spores in front of it that hurts to breathe; it sheds spores when struck, too.
  shroom(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 40) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.45))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 64 && Math.abs(p.y - e.y) < 40) go(e, 'puff', F, 'attack');
      return;
    }
    if (e.state === 'puff') {
      if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); for (let i = 0; i < 3; i++) F.shoot(e, { x: e.x + e.face * (14 + i * 8), y: e.y - 34 + i * 6, vx: e.face * (0.5 + i * 0.15), vy: 0.12, frames: SPORE, dur: 18, r: 7, life: 56, ghost: true }); }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(60, 100); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- thistledown: a big thistle head adrift on the air. It floats at him, and close by it swells, its down
  // bristling, and bursts into a ring of barbs. Struck down first, it only scatters.
  thistle(e, F, p, st, dx) {
    if (e.state === 'drift') {
      F.anim(e, 'idle'); e.ph += 0.05;
      F.fly(e, p.x - Math.sign(dx || 1) * 6, p.y - 34 + Math.sin(e.ph) * 14, 0.03, 0.8);
      if (Math.hypot(dx, p.y - 26 - e.y) < 46) go(e, 'swell', F, 'attack');
      return;
    }
    if (e.state === 'swell') {
      e.vx *= 0.9; e.vy *= 0.9; F.move(e);
      if (on(e, F) && !e.fired) {
        e.fired = true; e.harmless = true; F.sfx('shot');
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2, vx = Math.cos(a) * 2.6, vy = Math.sin(a) * 2.6; F.shoot(e, { x: e.x, y: e.y - 16, vx, vy, frames: BARB[dirIdx(vx, vy, 16)], r: 3, life: 36, ghost: true }); }
      }
      if (F.done(e)) F.gone(e);
    }
  },

  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state;
    if (k === 'mandrake') { if (s === 'buried') { F.anim(e, 'hurt', true); e.cd = 0; } else if (s === 'up') F.anim(e, 'hurtUp', true); return; }
    if (k === 'shroom') { const st = F.st(e); F.shoot(e, { x: e.x, y: e.y - 40, vx: F.rnd(-0.4, 0.4), vy: -0.3, frames: SPORE, dur: 18, r: 6, life: 50, ghost: true, dmg: Math.round(st.atk * 0.5) }); }
    if (k === 'treant' && (s === 'slam' || s === 'roots' || e.mv?.k === 'sweep')) return;
    if ((k === 'snapper' && s === 'bite') || (k === 'thornvine' && s === 'lash') || (k === 'flytrap' && s !== 'idle')) return;
    if (k === 'flytrap') { e.stung = true; e.cd = 0; }
    if (/^(draw|spent|flick|puff|aim|fire)$/.test(s) && k !== 'treant') { if (s === 'spent') pays(e, F, dmg, a); return; }
    if ((k === 'sporepod' && s !== 'idle') || (k === 'shroom' && s === 'puff') || k === 'bramble' || (k === 'thistle' && s === 'swell') || (k === 'creeper' && s !== 'hang')) return;
    if (k === 'pitcher' && s === 'spit') return;
    F.anim(e, 'hurt', true);
  },
  die(e, F) {
    const st = F.st(e); e.harmless = true;
    if (e.kind === 'bramble') { F.debris(e.x, e.y - 10, 10, st.bits); e.box = null; F.anim(e, 'death', true); return true; }
    if (e.kind === 'sporepod' && e.state === 'idle') cloud(e, F, e.x, e.y - 12, Math.round(st.atk * 0.6), 48, 14);
    if (e.kind === 'treant') {
      e.tg = null;
      clearRootMark(e, F);
      F.shake(3); F.sfx('thud');
    }
    if (e.kind === 'thistle') { e.vx = 0; e.vy = 0; }
    F.debris(e.x, e.y - Math.min(30, st.h * 0.6), 5, st.bits);
    e.box = null; F.anim(e, 'death', true); return true;
  },
  dieThink(e, F) {
    const st = F.st(e);
    if (!st.fly && !e.hang && !e.ground) { e.vy = Math.min(6, (e.vy || 0) + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; e.ground = true; } else e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },

  draw(ctx, e, sx, sy, F) {
    if (e.kind === 'creeper') {   // its vine from the vault down to its clump, then the clump (its frames hang from their foot)
      const h = F.st(e).h, x = Math.round(sx), y0 = Math.round(sy - (e.y - e.top)), y1 = Math.round(sy - h + 2);
      if (y1 > y0 + 1) { ctx.fillStyle = VINE[0]; ctx.fillRect(x - 2, y0, 4, y1 - y0); ctx.fillStyle = VINE[2]; ctx.fillRect(x - 1, y0, 2, y1 - y0); ctx.fillStyle = VINE[1]; for (let y = y0 + ((Math.round(e.y) >> 1) % 6); y < y1; y += 6) ctx.fillRect(x - 1, y, 2, 2); }
      F.drawAnim(ctx, e, sx, sy - h);
      return;
    }
    F.drawAnim(ctx, e, sx, sy);
  },
};
