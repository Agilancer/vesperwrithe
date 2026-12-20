// The Ooze: the cellar slime that splits when struck, the rot carpet, the acid jelly, living tar, the bubbling ooze,
// the vault drip, the sump puddle, quicksilver that bursts into beads and runs together again, the slag heap, the gel
// cube, the ink blot, the gazing ooze.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/slimes.mjs -> atlas foe_slimes.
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
const AFTER = { slime: 'hop', mold: 'crawl', acidjelly: 'hover', tar: 'walk', bubbler: 'walk', drip: 'crawl', puddle: 'lurk', quicksilver: 'idle', slag: 'walk', gelcube: 'walk', inkblot: 'walk', eyeooze: 'walk' };

export default {
  id: 'slimes', name: 'The Ooze',
  kinds: {
    slime: { name: 'Cellar Slime', areas: ['undercroft', 'aqueduct', 'oubliette', 'ossuary', 'lab'], hp: 30, atk: 7, xp: 12, gold: [0, 3], w: 13, h: 22, spawn: 'edge', weak: ['fire', 'ice'], resist: ['thrust', 'stab'], touch: 1, reel: 6, bits: GREEN, bloodless: true },
    mold: { name: 'Rot Carpet', areas: ['undercroft', 'ossuary', 'oubliette'], hp: 22, atk: 9, xp: 10, gold: [0, 3], w: 18, h: 20, spawn: 'place', weak: ['fire'], resist: ['slash', 'earth'], touch: 0.5, reel: 0, bits: ['#2e3c2c', '#5c7046', '#a2b072'], bloodless: true },
    acidjelly: { name: 'Acid Jelly', areas: ['aqueduct', 'lab', 'oubliette'], hp: 14, atk: 8, xp: 10, gold: [0, 3], w: 12, h: 40, fly: true, spawn: 'air', weak: ['storm', 'ice'], resist: ['thrust'], touch: 0.6, bits: ['#2c3070', '#5a7cc0', '#c2cc3a'], bloodless: true },
    tar: { name: 'Living Tar', areas: ['undercroft', 'lab', 'oubliette'], hp: 40, atk: 13, def: 1, xp: 20, gold: [1, 5], w: 14, h: 22, spawn: 'edge', weak: ['fire'], resist: ['slash', 'thrust', 'stab'], touch: 0.6, reel: 3, bits: ['#0c0a12', '#2c2c40', '#6e7890'], bloodless: true },
    bubbler: { name: 'Bubbling Ooze', areas: ['aqueduct', 'lab'], hp: 20, atk: 8, xp: 11, gold: [0, 3], w: 13, h: 20, spawn: 'edge', weak: ['ice', 'storm'], touch: 0.5, reel: 6, bits: ['#285676', '#84bccc', '#c6eaee'], bloodless: true },
    drip: { name: 'Vault Drip', areas: ['undercroft', 'aqueduct', 'ossuary'], hp: 12, atk: 9, xp: 8, gold: [0, 2], w: 9, h: 14, spawn: 'ceiling', weak: ['fire', 'ice'], touch: 0.6, reel: 6, bits: GREEN, bloodless: true },
    puddle: { name: 'Sump Puddle', areas: ['aqueduct', 'undercroft'], hp: 18, atk: 11, xp: 12, gold: [0, 3], w: 16, h: 40, spawn: 'edge', weak: ['storm', 'ice'], resist: ['slash', 'fire'], touch: 0, reel: 0, bits: ['#152850', '#4a86a2', '#c6eaee'], bloodless: true },
    quicksilver: { name: 'Quicksilver', areas: ['lab'], hp: 24, atk: 10, xp: 16, gold: [1, 5], w: 12, h: 20, spawn: 'edge', weak: ['ice', 'crush'], resist: ['fire'], touch: 0.6, reel: 4, bits: ['#4e5c7a', '#b2c0d4', '#ffffff'], bloodless: true },
    slag: { name: 'Slag Heap', flame: { rate: 0.25, embers: 0.06, size: 1, at: [[-6, -22, 3], [6, -13, 6], [-12, -16, 3]] }, areas: ['lab', 'undercroft'], hp: 34, atk: 11, def: 1, xp: 18, gold: [1, 5], w: 16, h: 24, spawn: 'edge', weak: ['ice', 'crush'], immune: ['fire'], touch: 0.8, reel: 4, bits: ['#56200e', '#c45614', '#ffc85a'], bloodless: true },
    gelcube: { name: 'Gel Cube', areas: ['lab', 'oubliette', 'ossuary'], hp: 64, atk: 14, xp: 34, gold: [3, 10], w: 18, h: 36, spawn: 'edge', armour: true, rare: 0.5, weak: ['fire', 'ice'], resist: ['slash', 'thrust', 'stab'], touch: 0.6, bits: ['#24644c', '#5ea474', '#d0ecd0'], bloodless: true },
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
  mold(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'crawl') {
      F.face(e); if (ad > 30 && ad < 220) { F.anim(e, 'crawl'); if (!F.walk(e, spd(e, F, 0.32))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 48 && Math.abs(p.y - e.y) < 30) go(e, 'wave', F, 'attack');
      return;
    }
    if (e.state === 'wave') {
      e.box = F.frame(e) >= 1 && F.frame(e) <= 4 ? [e.x - 18, e.y - 30, 36, 30] : null;
      if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); F.strike(e, [0, -32, 56, 32], st.atk); }
      if (F.done(e)) { e.fired = false; e.box = null; e.cd = F.irnd(60, 100); go(e, 'crawl', F, 'idle'); }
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
  tar(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 36) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.5))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 76 && Math.abs(p.y - e.y) < 40) go(e, 'rear', F, 'attack');
      return;
    }
    if (e.state === 'rear') {
      const f = F.frame(e); e.box = f >= 1 && f <= 3 ? [e.x - 10, e.y - 46, 20, 46] : null;
      if (f === 3) F.strike(e, [6, -40, 30, 30], st.atk);
      if (on(e, F) && !e.fired) { e.fired = true; F.shake(3); F.sfx('thud'); F.strike(e, [0, -24, 76, 24], st.atk); F.spawnFx('dust', e.x + e.face * 60, e.y); }
      if (F.done(e)) { e.fired = false; e.box = null; e.cd = F.irnd(60, 110); go(e, 'walk', F, 'walk'); }
    }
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
  drip(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'hang': e.box = [e.x - 10, e.top, 20, 14]; F.anim(e, 'hang'); if (--e.cd <= 0 && ad < 36 && p.y > e.y) go(e, 'stretch', F, 'stretch'); return;
      case 'stretch': e.box = [e.x - 8, e.top, 16, 30]; if (F.done(e)) { e.hang = false; e.box = null; e.y = e.top + 34; e.vy = 1; go(e, 'fall', F, 'fall'); F.sfx('squelch'); } return;
      case 'fall':
        F.strike(e, [-7, -18, 14, 18], st.atk);
        if (e.ground) { go(e, 'splat', F, 'splat'); F.sfx('squelch'); show(e, F, DSPLAT, e.x, e.y - 4, 4, 12); }
        return;
      case 'splat': if (F.done(e)) go(e, 'crawl', F, 'crawl'); return;
      case 'crawl': e.box = [e.x - 9, e.y - 20, 18, 20]; F.face(e); F.anim(e, 'crawl'); if (ad > 8) F.walk(e, spd(e, F, 0.6));
    }
  },

  // ---- the sump puddle: a dark puddle a light glances off, flat to the flags and all but out of reach. It slides under
  // him and rises up out of itself in a column that slaps down on him, then sinks flat again.
  puddle(e, F, p, st, dx) {
    const ad = Math.abs(dx), up = e.state === 'rise' && F.frame(e) >= 1 && F.frame(e) <= 7;
    e.box = up ? [e.x - 8, e.y - 42, 16, 42] : [e.x - 18, e.y - 20, 36, 20];
    switch (e.state) {
      case 'lurk': F.anim(e, 'idle'); if (--e.cd <= 0 && ad < 160 && Math.abs(p.y - e.y) < 30) go(e, 'slide', F, 'slide'); return;
      case 'slide':
        F.face(e); if (!F.walk(e, 2.4) || e.tm > 120) { e.cd = F.irnd(40, 80); go(e, 'lurk', F, 'idle'); return; }
        if (ad < 14) go(e, 'rise', F, 'attack');
        return;
      case 'rise': {
        const f = F.frame(e); e.harmless = !(f >= 2 && f <= 6);
        if (f === 2 || f === 3) F.strike(e, [-8, -44, 16, 44], st.atk);
        if (on(e, F) && !e.fired) { e.fired = true; F.sfx('squelch'); F.strike(e, [0, -34, 40, 34], st.atk); show(e, F, SPRAY, e.x + e.face * 26, e.y - 6, 4, 12); }
        if (F.done(e)) { e.fired = false; e.harmless = true; e.cd = F.irnd(60, 110); go(e, 'lurk', F, 'idle'); }
      }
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
  slag(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e);
      if (ad > 60) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.35))) F.anim(e, 'idle'); else if (e.tm % 70 === 0) burn(e, F, e.x - e.face * 10, e.y, Math.round(st.atk * 0.5), 140); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 230 && F.seen(e, 0)) go(e, 'spit', F, 'attack');
      return;
    }
    if (e.state === 'spit') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('squelch'); const x = e.x + e.face * 10, y = e.y - 18, g = 0.16, [vx, vy] = lob(F, x, y, g, 2.8);
        F.shoot(e, { x, y, vx, vy, g, frames: GLOB[0], dur: 4, r: 5, life: 140, think: steerGlob, onEnd: (s, F) => burn(s.from, F, s.x, s.y, Math.round(s.dmg * 0.5)) });
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(90, 140); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the gel cube: slides along the floor with what it has swallowed hung inside it. Near him it rears back on
  // itself and lurches forward to engulf him.
  gelcube(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 34) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.5))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 64 && Math.abs(p.y - e.y) < 40) { go(e, 'lurch', F, 'attack'); F.sfx('squelch'); }
      return;
    }
    if (e.state === 'lurch') {
      const f = F.frame(e);
      if (f === 2 || f === 3) { F.walk(e, f === 2 ? 2.4 : 0.6); F.strike(e, [0, -36, 40, 36], st.atk); }
      if (F.done(e)) { e.cd = F.irnd(70, 120); go(e, 'walk', F, 'walk'); }
    }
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
  eyeooze(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 150) { F.anim(e, 'walk'); if (!F.walk(e, spd(e, F, 0.4))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (--e.cd <= 0 && ad < 260 && F.seen(e, 0)) { const a = Math.atan2(e.y - 16 - (p.y - 28), ad) * (180 / Math.PI); e.aim = F.clamp(Math.round(a / 30), 0, 2); go(e, 'gaze', F, 'attack' + e.aim); }
      return;
    }
    if (e.state === 'gaze') {
      if (on(e, F) && !e.fired) {
        e.fired = true; F.sfx('cast'); const r = (e.aim * 30 * Math.PI) / 180, vx = Math.cos(r) * 3 * e.face, vy = -Math.sin(r) * 3;
        F.shoot(e, { x: e.x + e.face * 12, y: e.y - 16 - e.aim * 3, vx, vy, frames: BOLT[dirIdx(vx, vy, 16)], r: 4, life: 120, parry: true });
      }
      if (F.done(e)) { e.fired = false; e.cd = F.irnd(80, 130); go(e, 'walk', F, 'walk'); }
    }
  },

  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state, st = F.st(e);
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
    if (k === 'puddle' && s === 'lurk') { F.anim(e, 'hurt', true); e.cd = 0; return; }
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
