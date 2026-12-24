import { initRootmaw, thinkRootmaw, killRootmaw, fallRootmaw, drawRootmaw } from './rootmaw.js';
// The Swarm: the vault spider on its thread, the roller beetle, the pall moth, the spire wasp, the glasshouse mantis,
// the ossuary scorpion, the barrow centipede, the bombardier beetle, the plague locust, the blood tick, the carrion grub
// and the blowfly it becomes, the stag beetle.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/insects.mjs -> atlas foe_insects.
import { begin, playing, firm, open, pays, runs } from './_beats.js';
const names = (b, n) => Array.from({ length: n }, (_, i) => b + '_' + i);
const TAPER = [names('ctaper0',16),names('ctaper1',16)];
const SEG = [names('cseg0', 16), names('cseg1', 16)], HEAD = [names('chead0', 16), names('chead1', 16)], TAIL = names('ctail', 16);
const SCALE = names('scale', 4), BOIL = names('boil', 3), SCALD = names('scald', 3), GOB = names('bilegob', 8).map((g) => [g]), SPLAT = names('bilesplat', 3);
const SILK = '#c6c2cc', SILK2 = '#8a8698', ICHOR = ['#2a2a08', '#4e4c0e', '#7c7616', '#aaa224'];
const dirIdx = (vx, vy, n) => ((Math.round(Math.atan2(vy, vx) / ((Math.PI * 2) / n)) % n) + n) % n;
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const hitAt = (e, F, key = 'hit') => { const an = F.an(e); return an && an[key] !== undefined ? an[key] : 2; };
const on = (e, F, key) => F.frame(e) === hitAt(e, F, key);
const past = (e, F) => F.frame(e) >= hitAt(e, F);
const spd = (e, F, d = 1) => { const an = F.an(e); return (an && an.speed) || d; };
const show = (e, F, frames, x, y, dur, life) => F.shoot(e, { x, y, frames, dur, life, r: -60, dmg: 0 });
// is (x, y) within rx, ry of him (his body is a column 12 wide and about 50 tall above his feet)
const touches = (p, x, y, rx, ry) => !p.dead && Math.abs(p.x - x) < 6 + rx && y > p.y - 50 - ry && y < p.y + ry;
// a lob that lands on him: the velocity from (x, y) under gravity g
const lob = (F, x, y, g, sp = 3) => { const p = F.p, T = F.clamp(Math.abs(p.x - x) / sp, 22, 56); return [(p.x - x) / T, (p.y - 8 - y - 0.5 * g * T * T) / T]; };
function stride(e, F, v, hop = 3) {
  if (F.walk(e, v)) return true;
  if (!e.ground) return false;
  const st = F.st(e), nx = e.x + e.face * (v + st.w + 1);
  if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) { F.jump(e, hop, e.face * Math.max(1.2, v)); return true; }
  return false;
}
const AFTER = { spider: 'climb', roller: 'walk', moth: 'hover', wasp: 'hover', mantis: 'walk', scorpion: 'walk', centipede: 'crawl', bombardier: 'walk', locust: 'cross', tick: 'walk', grub: 'walk', blowfly: 'buzz', stag: 'walk' };

// ---- what some of them do, as scores (_beats.js)
const quick = (e) => { e.at += 2; };
// the stag beetle: the jaws come down on one who stands before it; one who runs or stands off it goes for with its antlers down, and
// a wall that stops it has them fast
const STAG = {
  clamp: [['rear', 'attack', 26, { f: 2, face: 1, tell: 'heavy', tip: [26, -40], sfx: 'groan' }], ['clamp', 'attack', 5, { f: 3, hit: [12, -34, 38, 34], sfx: 'swingHeavy', go: (e, F, t) => { if (t < 3) F.walk(e, 3); } }], ['spent', 'attack', 36, { f: 4, in: (e, F) => { F.shake(3); } }]],
  gore: [['lower', 'attack', 28, { f: 0, face: 1, tell: 'glint', tip: [34, -14], sfx: 'groan' }], runs('gore', 'walk', 84, 3.1, { past: 56, hit: [12, -26, 32, 26], go: quick }), ['stuck', 'attack', 74, { f: 3, go: (e, F, t) => t > 22 && !e.bumped }]],
};
// the bombardier: over its shoulder, three on the floor, far, near and between; or all of it in the face of one who has come up behind it. Then it runs
const gut = (off, k) => (e, F) => { const p = F.p, x = e.x - e.face * 12, y = e.y - 12, T = F.clamp(Math.abs(p.x + off - x) / 3, 26, 54) + k; F.sfx('cast'); F.mortar(e, { x, y, time: T, off, lead: k ? 0.5 : 0.1, g: 0.2, w: 22, frames: BOIL, dur: 4, r: 5, onEnd: boiled }); };
const about = (e, F) => { e.face = -Math.sign(F.dx(e)) || e.face; }, bolt = (e, F) => { e.at += 1; return !F.seen(e, -20) || !F.walk(e, 1.9); };   // (never off the screen: he must see where it is while its shot comes down)
const GUN = {
  three: [['cock', 'attack', 26, { f: 2, in: about, tell: 'glint', tip: [-12, -16], sfx: 'tick' }], ['fire', 'attack', 8, { f: 4, in: gut(38, 0) }], ['cock', 'attack', 10, { f: 3 }], ['fire', 'attack', 8, { f: 4, in: gut(-38, 0) }], ['cock', 'attack', 10, { f: 3 }], ['fire', 'attack', 8, { f: 4, in: gut(0, 8) }], ['scurry', 'walk', 24, { go: bolt }], ['spent', 'idle', 24]],
  blast: [['cock', 'attack', 24, { f: 2, firm: 1, in: about, tell: 'heavy', tip: [-12, -16], sfx: 'tick' }], ['blast', 'attack', 7, { f: 4, hit: [-52, -26, 44, 26], dmg: 1.2, in: (e, F) => { F.sfx('cast'); F.shake(2); for (let i = 1; i < 4; i++) show(e, F, BOIL, e.x - e.face * (8 + i * 12), e.y - 10 - i * 2, 3, 9); } }], ['scurry', 'walk', 30, { go: bolt }], ['spent', 'idle', 30]],
};
function boiled(s, F) { mod.scald(s.from, F, s); }

const mod = {
  id: 'insects', name: 'The Swarm',
  kinds: {
    spider: { name: 'Vault Spider', areas: ['undercroft', 'ossuary', 'oubliette', 'stacks', 'conservatory'], hp: 12, atk: 8, xp: 8, gold: [0, 3], w: 9, h: 22, spawn: 'ceiling', weak: ['fire', 'crush'], touch: 0.5, reel: 6, bits: ICHOR },
    roller: { name: 'Roller Beetle', turns: false, areas: ['conservatory', 'menagerie', 'undercroft'], hp: 20, atk: 10, def: 1, xp: 11, gold: [1, 4], w: 12, h: 20, spawn: 'edge', weak: ['crush', 'heavy'], resist: ['slash'], touch: 0.5, bits: ICHOR },
    moth: { name: 'Pall Moth', areas: ['woods', 'conservatory', 'ossuary', 'oubliette', 'stacks', 'menagerie'], hp: 14, atk: 6, xp: 9, gold: [1, 3], w: 12, h: 30, fly: true, spawn: 'air', weak: ['fire', 'wind'], touch: 0.4, bits: ['#3e3038', '#84685c', '#cfb48e'] },
    wasp: { name: 'Spire Wasp', areas: ['woods', 'conservatory', 'menagerie', 'clock', 'ramparts'], hp: 8, atk: 8, xp: 6, gold: [0, 2], w: 7, h: 18, fly: true, spawn: 'air', weak: ['wind', 'ice'], touch: 0.5, bits: ICHOR },
    mantis: { name: 'Glasshouse Mantis', areas: ['conservatory', 'menagerie'], hp: 26, atk: 12, xp: 15, gold: [1, 5], w: 10, h: 40, spawn: 'edge', weak: ['fire', 'ice'], touch: 0.4, bits: ['#12281c', '#2c602e', '#6ea442'] },
    scorpion: { name: 'Ossuary Scorpion', areas: ['ossuary', 'oubliette', 'undercroft', 'menagerie'], hp: 24, atk: 11, def: 1, xp: 15, gold: [1, 5], w: 16, h: 20, spawn: 'edge', weak: ['crush', 'ice'], resist: ['slash'], touch: 0.5, bits: ['#381a14', '#844c20', '#d29a48'] },
    rootmaw: { name: 'The Rootmaw', areas: ['woods'], named: true, hp: 220, atk: 11, def: 1, xp: 90, gold: [24, 36], w: 16, h: 32, spawn: 'place', weak: ['fire', 'crush'], armour: true, touch: 0, bits: ['#40152e', '#863535', '#94a426', '#c2cc3a'] },
    centipede: { name: 'Barrow Centipede', areas: ['woods', 'ossuary', 'oubliette', 'undercroft', 'conservatory'], hp: 30, atk: 10, xp: 16, gold: [1, 5], w: 10, h: 14, spawn: 'edge', weak: ['fire', 'slash'], touch: 0.4, reel: 0, bits: ['#361016', '#823222', '#cc7a3c'] },
    bombardier: { name: 'Bombardier Beetle', turns: false, areas: ['conservatory', 'menagerie', 'oubliette'], hp: 16, atk: 9, xp: 10, gold: [1, 4], w: 11, h: 20, spawn: 'edge', resist: ['fire'], weak: ['ice', 'crush'], touch: 0.5, bits: ICHOR },
    locust: { name: 'Plague Locust', areas: ['conservatory', 'menagerie', 'ramparts'], hp: 3, atk: 5, xp: 2, gold: [0, 1], w: 6, h: 12, fly: true, spawn: 'wave', weak: ['fire', 'wind'], touch: 0.7, bits: ['#4e4c0e', '#aaa224', '#d6cc44'] },
    tick: { name: 'Blood Tick', areas: ['woods', 'undercroft', 'oubliette', 'ossuary', 'menagerie'], hp: 5, atk: 3, xp: 3, gold: [0, 1], w: 5, h: 20, spawn: 'edge', weak: ['fire'], touch: 0.6, reel: 4 },
    grub: { name: 'Carrion Grub', areas: ['ossuary', 'oubliette', 'undercroft'], hp: 12, atk: 6, xp: 6, gold: [0, 2], w: 11, h: 20, spawn: 'edge', weak: ['fire', 'slash'], touch: 0.4, bits: ['#806454', '#cab08a', '#e8d6b0'] },
    blowfly: { name: 'Blowfly', areas: ['ossuary', 'oubliette'], hp: 10, atk: 7, xp: 7, gold: [0, 2], w: 9, h: 20, fly: true, spawn: 'air', weak: ['wind', 'fire'], touch: 0.5, bits: ICHOR },
    stag: { name: 'Stag Beetle', areas: ['conservatory', 'menagerie'], turns: false, hp: 40, atk: 14, def: 1, xp: 28, gold: [2, 8], w: 22, h: 30, spawn: 'edge', armour: true, rare: 0.5, weak: ['crush', 'heavy'], resist: ['thrust', 'stab'], touch: 0.5, bits: ['#1e1620', '#443034', '#7a5a4c'] },
  },

  init(e, F) {
    if (e.kind === 'rootmaw') return initRootmaw(e, F);
    e.tm = 0; e.cd = F.irnd(30, 80); e.side = Math.random() < 0.5 ? -1 : 1;
    switch (e.kind) {
      case 'spider': {   // its thread runs up to the vault (or as far as a thread can run)
        let top = e.y - 300; for (let y = e.y - F.st(e).h; y > e.y - 320; y -= 4) if (F.solid(e.x, y)) { top = y + 4; break; }
        e.top = top; e.y0 = e.y; e.hang = true; go(e, 'hang', F, 'hang'); break;
      }
      case 'locust':     // they come in a cloud: one brings two or three more behind it
        e.dir = e.x < F.p.x ? 1 : -1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6); go(e, 'cross', F, 'idle');
        if (!e.pup && e.zone) for (let i = 1, n = F.irnd(2, 3); i <= n; i++) F.spawn('locust', e.x - e.dir * (18 * i + F.irnd(0, 10)), e.y + F.rnd(-16, 16), { lv: e.lv, pup: true, dir: e.dir });
        break;
      case 'centipede': {
        e.n = 11; e.gap = 5; e.seg = []; for (let i = 0; i < e.n; i++) e.seg.push([e.x - e.face * i * e.gap, e.y - 4]);
        e.hx = 0; e.hy = -4; e.box = [0, 0, 1, 1]; e.jaw = 0; go(e, 'crawl', F, 'idle'); break;
      }
      case 'grub': e.life = F.irnd(480, 760); go(e, 'walk', F, 'walk'); break;
      case 'moth': case 'wasp': go(e, 'hover', F, 'idle'); break;
      case 'blowfly': e.tx = e.x; e.ty = e.y; go(e, 'buzz', F, 'idle'); break;
      default: go(e, 'walk', F, 'walk');
    }
  },

  think(e, F) {
    if (e.kind === 'rootmaw') return thinkRootmaw(e, F);
    if (!F.an(e)) return;
    const p = F.p, st = F.st(e); e.tm++;
    if (playing(e, F)) return; if (e.state === 'idle' && (e.kind === 'stag' || e.kind === 'bombardier')) go(e, 'walk', F, e.anim === 'hurt' ? null : 'walk');
    if (e.anim === 'hurt' || e.anim === 'hurtG' || e.anim === 'hurtB' || e.anim === 'hurtC') {
      if (st.fly) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
      if (!F.done(e)) return; e.anim = ''; if (e.state === 'roll' || e.state === 'cocoon') F.anim(e, e.state === 'roll' ? 'roll' : 'cocoon'); else if (!(e.kind === 'spider' && !e.hang)) go(e, AFTER[e.kind], F, null); else go(e, 'stalk', F, null);
    }
    this[e.kind](e, F, p, st, p.x - e.x);
    // Solve from this tick's head position so the bite and its visible jaws agree.
    if (e.kind === 'centipede') this.body(e, F);
  },

  // ---- the vault spider: hangs in the dark of the vault until he walks under it, drops on its thread to his height,
  // bites, and climbs back up. Cut loose, it hunts him across the floor.
  spider(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'hang': F.anim(e, 'hang'); if (e.tm > 30 && ad < 48 && p.y > e.y && p.y - e.y < 360) { go(e, 'drop', F, 'drop'); e.vy = 0; F.sfx('tick'); } return;
      case 'drop': {
        e.vy = Math.min(6, e.vy + 0.35); e.y += e.vy; const f = F.floorAt(e.x, e.y - 4, e.y + 2), stop = p.y - 18;
        if (f !== null) { e.y = f; go(e, 'bite', F, 'attack'); } else if (e.y >= stop) { e.y = stop; go(e, 'bite', F, 'attack'); }
        return;
      }
      case 'bite':
        if (on(e, F)) F.strike(e, [-10, -16, 20, 20], st.atk);
        if (F.done(e)) go(e, 'climb', F, 'climb');
        return;
      case 'climb': F.anim(e, 'climb'); e.y -= 1.3; if (e.y <= e.y0) { e.y = e.y0; go(e, 'hang', F, 'hang'); e.tm = -F.irnd(30, 80); } return;
      case 'fall': if (e.ground) { go(e, 'stalk', F, 'walk'); } return;
      case 'stalk':
        F.face(e); if (ad > 20) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 1.1), 2.4); } else F.anim(e, 'idleG');
        if (--e.cd <= 0 && ad < 40 && e.ground) go(e, 'gbite', F, 'bite');
        return;
      case 'gbite': if (on(e, F)) F.strike(e, [0, -14, 22, 14], st.atk); if (F.done(e)) { e.cd = F.irnd(40, 80); go(e, 'stalk', F, 'walk'); }
    }
  },

  // ---- the roller beetle: closes into a ball and comes rolling; the first wall sends it back, and the second leaves it on
  // its back with its legs in the air. Close to, it bounces over his head, and comes back at him along the floor from behind
  roller(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        F.face(e); if (ad > 30) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.7), 2.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && e.ground && ad < 240 && Math.abs(p.y - e.y) < 40) { if (!F.claimToken(e, 1, 240)) { e.cd = 16; return; } e.over = ad < 60; go(e, 'curl', F, 'attack'); e.walls = 0; F.telegraph(e, e.over ? 'heavy' : 'glint', 26, { hold: false, tip: e.over ? [0, -24] : [12, -8] }); }
        return;
      case 'curl':
        if (F.done(e)) e.at--; if (e.tm < 26) return; F.face(e); F.sfx('dash');
        if (e.over) { F.jump(e, 4.3, F.clamp((dx + Math.sign(dx || 1) * 62) / 68, -2.4, 2.4)); go(e, 'bounce', F, 'roll'); } else go(e, 'roll', F, 'roll');
        return;
      case 'bounce':   // over him
        F.strike(e, [-10, -20, 20, 20], st.atk); if (e.ground && e.tm > 4) { F.shake(2); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); go(e, 'turnabout', F, 'roll'); }
        return;
      case 'turnabout': if (e.tm > 18) { F.face(e); e.walls = 1; F.sfx('dash'); go(e, 'roll', F, 'roll'); } return;   // it spins where it is
      case 'roll': {
        F.anim(e, 'roll'); const v = spd(e, F, 3.2); F.strike(e, [-12, -20, 24, 20], st.atk);
        if (e.tm % 10 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y);
        if (!F.walk(e, v, true)) { if (++e.walls >= 2) { F.releaseToken(e); F.shake(3); F.sfx('thud'); go(e, 'dazed', F, 'open'); return; } e.face = -e.face; F.shake(2); F.sfx('thud'); }
        if (e.tm > (e.walls ? 60 : 130) && (p.x - e.x) * e.face < -60) { F.releaseToken(e); go(e, 'open', F, 'open'); }
        return;
      }
      case 'dazed': if (F.frame(e) > 0) e.at--; if (e.tm > 60) go(e, 'open', F, 'open'); return;
      case 'open': if (F.done(e)) { e.cd = F.irnd(40, 80); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the pall moth: drifts above him in slow eights, crossing over him now and then. Wings held high, it beats down
  // three times and each beat lets fall more scale, spread wider (one cloud on where he is running to, a pair, a wide
  // pair); or it stoops low beside him and its beat rolls a cloud along the floor that he must jump
  moth(e, F, p, st, dx) {
    const s = e.state;
    if (s === 'hover') {
      if (e.tm > (e.pass ?? (e.pass = F.irnd(160, 240)))) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(160, 240); e.tm = 0; }
      const far = Math.abs(e.x - (p.x + e.side * 46)) > 50, u = e.t * 0.03 + (e.ph8 ?? (e.ph8 = F.rnd(0, 6)));
      if (far) F.fly(e, p.x + e.side * 46, p.y - 120, 0.07, 1.5); else F.fly(e, p.x + e.side * 46 + Math.sin(u) * 30, p.y - 92 + Math.sin(u * 2) * 12, 0.05, 1);
      F.anim(e, 'idle');
      if (--e.cd <= 0 && !far && Math.abs(dx) < 90 && F.seen(e, -10)) {
        if (!F.claimToken(e, 1, 140, 'ranged')) { e.cd = F.irnd(16, 30); return; }
        e.feint = !e.feint && Math.random() < 0.35; e.n = 0;
        if (e.feint) { go(e, 'stoop', F, 'idle'); F.telegraph(e, 'glint', 16, { hold: false }); F.trail(e, 24); }
        else go(e, 'beat', F, 'attack');
      }
      return;
    }
    if (s === 'stoop') {   // down beside him at his shins
      const sd = Math.sign(e.x - p.x) || e.side, foot = F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y, ty = foot - 4; F.fly(e, p.x + sd * 56, ty, 0.22, 2.4); F.anim(e, 'idle');
      if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 44) { e.face = -sd; go(e, 'roll', F, 'attack'); e.fired = false; }
      return;
    }
    e.vx *= 0.9; e.vy *= 0.9; F.move(e);
    if (s === 'roll') {
      if (on(e, F) && !e.fired) { e.fired = true; const foot = F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y; F.shoot(e, { x: e.x + e.face * 10, y: foot - 10, vx: e.face * 1.5, vy: 0, frames: SCALE, dur: 16, r: 8, life: 90, ghost: true, dmg: st.atk }); F.sfx('cast'); }
      if (F.done(e)) { F.releaseToken(e); e.fired = false; e.vy = -2.2; e.cd = F.irnd(90, 140); go(e, 'hover', F, 'idle'); }
      return;
    }
    if (s === 'beat') {
      if (on(e, F) && !e.fired) {
        e.fired = true; e.vy = -1.2; const k = e.n, x = e.x, y = e.y - 6;
        const [lx] = F.leadAim(x, y, 0.8, 0.7, 0), xs = k === 0 ? [F.clamp(lx * 0.6, -0.5, 0.5)] : k === 1 ? [-0.3, 0.3] : [-0.75, 0.75];
        for (const vx of xs) F.shoot(e, { x: x + vx * 16, y, vx, vy: 0.55, frames: SCALE, dur: 16, r: 8, life: 64, ghost: true, dmg: st.atk });
        F.sfx('cast');
      }
      if (F.done(e)) {
        e.fired = false;
        if (++e.n < 3) go(e, 'beat', F, 'attack');   // the next wingbeat
        else { F.releaseToken(e); e.cd = F.irnd(100, 150); go(e, 'hover', F, 'idle'); }
      }
    }
  },

  // ---- the spire wasp: hangs in the air off to one side, curls its sting under, and darts straight at him
  wasp(e, F, p, st, dx) {
    switch (e.state) {
      case 'hover':
        F.fly(e, p.x + e.side * 72, p.y - 60 + Math.sin(e.t * 0.09) * 8, 0.14, 1.8); e.face = Math.sign(dx) || e.face; F.anim(e, 'idle');
        if (--e.cd <= 0 && F.seen(e, -10)) { go(e, 'aim', F, 'attack'); F.sfx('tick'); }
        return;
      case 'aim':
        e.vx *= 0.8; e.vy *= 0.8; F.move(e); F.face(e);
        if (F.done(e)) { const ax = p.x - e.x, ay = p.y - 28 - e.y, d = Math.hypot(ax, ay) || 1; e.vx = (ax / d) * 4.4; e.vy = (ay / d) * 4.4; go(e, 'dart', F, 'dart'); F.sfx('dash'); }
        return;
      case 'dart':
        F.move(e); F.strike(e, [-4, -22, 18, 16], st.atk);
        if (e.tm > 24 || F.solid(e.x + e.vx * 2, e.y - 10)) { e.side = -e.side; e.cd = F.irnd(50, 100); go(e, 'hover', F, 'idle'); }
    }
  },

  // ---- the glasshouse mantis: sways with its arms folded; close in, it lifts them high and they lash down twice
  mantis(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    if (e.state === 'walk') {
      F.face(e); if (ad > 62) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.85))) F.anim(e, 'idle'); } else F.anim(e, 'idle');
      if (ad < 26 && e.ground && e.cd > 20) { F.jump(e, 3, -e.face * 2.2); go(e, 'hop', F, 'idle'); }
      else if (--e.cd <= 0 && ad < 76 && Math.abs(p.y - e.y) < 50) go(e, 'strike', F, 'attack');
      return;
    }
    if (e.state === 'hop') { if (e.ground && e.tm > 3) { e.cd = Math.min(e.cd, 12); go(e, 'walk', F, 'idle'); } return; }
    if (e.state === 'strike') {
      if (on(e, F, 'hit') || on(e, F, 'hit2')) F.strike(e, [4, -46, 40, 42], st.atk);
      if (F.frame(e) === hitAt(e, F) && !e.swung) { e.swung = true; F.sfx('swing'); }
      if (F.done(e)) { e.swung = false; e.cd = F.irnd(50, 90); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the ossuary scorpion: snaps its claws at him close in, and further out arches its tail over to sting
  scorpion(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        F.face(e); if (ad > 40) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.9), 2.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
        if (--e.cd <= 0 && Math.abs(p.y - e.y) < 50) { if (ad < 44) go(e, 'pinch', F, 'pinch'); else if (ad < 84) go(e, 'sting', F, 'attack'); }
        return;
      case 'pinch': if (on(e, F)) F.strike(e, [10, -18, 26, 16], st.atk); if (F.done(e)) { if (ad < 60 && (e.both = !e.both)) { F.face(e); go(e, 'sting', F, 'attack'); return; } e.cd = F.irnd(30, 60); go(e, 'walk', F, 'walk'); } return;   // (every other time the tail comes over the claws)
      case 'sting': if (on(e, F)) F.strike(e, [6, -44, 40, 38], Math.round(st.atk * 1.3)); if (F.done(e)) { e.cd = F.irnd(50, 90); go(e, 'walk', F, 'walk'); }
    }
  },

  // ---- the barrow centipede: a chain of links that follows its head along the floor; near him the head rears up,
  // sways, and strikes down at him
  centipede(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'crawl':
        F.face(e); F.anim(e, 'idle'); e.hy += (-4 - e.hy) * 0.2; e.hx *= 0.8;
        if (ad > 30) stride(e, F, 1.1, 2.2);
        if (--e.cd <= 0 && ad < 80 && Math.abs(p.y - e.y) < 50) { go(e, 'rear', F, 'idle'); F.sfx('tick'); }
        return;
      case 'rear': { const t = Math.min(1, e.tm / 22); e.hy = -4 - t * 30 + Math.sin(e.tm * 0.4) * 2; e.hx = -t * 8; e.jaw = e.tm > 12 ? 1 : 0; F.face(e); if (e.tm > 30) { go(e, 'bite', F, 'attack'); F.sfx('swing'); } return; }
      case 'bite': {
        const t = Math.min(1, e.tm / 6); e.hx = -8 + t * 38; e.hy = -34 + t * 26; e.jaw = e.tm < 8 ? 1 : 0;
        const hx = e.x + e.face * e.hx, hy = e.y + e.hy, f = e.face; e.face = 1; if (e.tm >= 4 && e.tm <= 10) F.strike(e, [hx - e.x - 7, hy - e.y - 7, 14, 14], st.atk); e.face = f;
        if (e.tm > 26) { e.cd = F.irnd(60, 100); go(e, 'crawl', F, 'idle'); }
      }
    }
  },
  // the links trail the head; the ones near the tail keep to the floor
  body(e, F) {
    const S = e.seg, hx = e.x + e.face * e.hx, hy = e.y + e.hy; S[0][0] = hx; S[0][1] = hy;
    let x0 = hx, y0 = hy, x1 = hx, y1 = hy;
    for (let i = 1; i < e.n; i++) {
      const a = S[i - 1], b = S[i], ddx = b[0] - a[0], ddy = b[1] - a[1], d = Math.hypot(ddx, ddy) || 1;
      b[0] = a[0] + (ddx / d) * e.gap; b[1] = a[1] + (ddy / d) * e.gap;
      if (i > 2) { const fy = e.y - 4; b[1] += (fy - b[1]) * (i > 5 ? 0.5 : 0.18); }
      if (b[0] < x0) x0 = b[0]; if (b[0] > x1) x1 = b[0]; if (b[1] < y0) y0 = b[1]; if (b[1] > y1) y1 = b[1];
    }
    const B = e.box; B[0] = x0 - 5; B[1] = Math.min(y0 - 5, y1 - 16); B[2] = x1 - x0 + 10; B[3] = y1 + 4 - B[1];   // never under 20 tall: his low slash must reach it
  },

  // ---- the bombardier beetle: turns its back on him, cocks its rear, and fires boiling spray over in three arcs that
  // scald the floor where they land; at one who is on top of it, all at once. Then it takes to its legs
  bombardier(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    F.face(e); if (ad > 100) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.8), 2.6)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || ad > 230 || !F.seen(e, -8)) return;
    if (ad < 54 && Math.abs(p.y - e.y) < 40 ? begin(e, F, GUN.blast) : begin(e, F, GUN.three, 'ranged')) e.cd = F.irnd(20, 50); else e.cd = Math.max(e.cd, 14);
  },
  // a boiling patch on the floor: it hurts him if he stands in it, for a little while
  scald(e, F, s) {
    const f = F.floorAt(s.x, s.y - 10, s.y + 20); if (f === null) return; const dmg = Math.ceil(F.st(e).atk * 0.6);
    F.shoot(e, { x: s.x, y: f - 4, frames: SCALD, dur: 5, r: -60, dmg: 0, life: 100, think: (q) => { if (q.t % 16 === 0 && touches(F.p, q.x, q.y + 4, 8, 4)) F.hurt(dmg, q.x); } });
  },

  // ---- the plague locust: a cloud of them goes to and fro over his head; one at a time they drop out of it, hang in the
  // air a moment at his shins or at his face, and dart. The next is at the other height
  locust(e, F, p, st, dx) {
    const foot = F.floorAt(p.x, p.y - 4, p.y + 120) ?? p.y;
    if (e.state === 'cross') {
      if ((e.x - p.x) * e.dir > 96 || F.solid(e.x + e.dir * 8, e.y - 6)) e.dir = -e.dir;
      e.x += e.dir * 1.6; e.y0 += F.clamp(foot - 86 - e.y0, -1.2, 1.2); e.y = e.y0 + Math.sin(e.t * 0.09 + e.ph) * 12; e.face = e.dir; F.anim(e, 'idle');
      if (--e.cd <= 0 && Math.abs(dx) > 50 && Math.abs(dx) < 120 && F.seen(e, 0)) { if (F.claimToken(e, 1, 120)) { const G = F.G; G.locust = (G.locust || 0) + 1; e.low = G.locust & 1; go(e, 'drop', F, 'idle'); } else e.cd = F.irnd(12, 30); }
      return;
    }
    if (e.state === 'drop') { const ty = foot - (e.low ? 10 : 42); e.y += F.clamp(ty - e.y, -3, 3); F.face(e); if (Math.abs(ty - e.y) < 2 || e.tm > 50) { go(e, 'hang', F, 'attack'); F.telegraph(e, 'glint', 22, { hold: false, tip: [8, -6] }); F.sfx('tick'); } return; }
    if (e.state === 'hang') { if (F.frame(e) > 1) e.at--; if (e.tm >= 22) { e.dir = Math.sign(dx) || e.face; e.face = e.dir; go(e, 'dart', F, null); F.sfx('dash'); } return; }
    if (e.state === 'dart') {
      if (F.done(e)) e.at--; e.x += e.dir * 3.6; F.strike(e, [-2, -12, 14, 12], st.atk);
      if (e.tm > 44 || F.solid(e.x + e.dir * 10, e.y - 6)) { F.releaseToken(e); e.y0 = e.y; e.cd = F.irnd(40, 90); go(e, 'cross', F, 'idle'); }
    }
  },

  // ---- the blood tick: creeps up, hops onto him and holds on, drinking and swelling, until it drops off fat. It finds
  // its way over kerbs, gaps and slopes, and a way it cannot creep it hops at him
  tick(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk': case 'idle': case 'wait':   // (the stuck-walker watchdog parks it as idle: still a creeping tick)
        if (!e.ground) { e.state = 'walk'; return; }
        if (e.cd > 0 && ad < 64 && F.weave(e, 22, 60)) { e.state = 'walk'; e.cd--; return; }   // waiting on its leap: scuttles in and out
        F.face(e); F.anim(e, 'walk');
        if (ad > 6) { const r = F.navStep(e, e.face * spd(e, F, 0.6)); e.state = 'walk'; if (r > 0) e.blk = (e.blk || 0) + 1; else e.blk = 0; }
        if (e.blk > 20 && ad < 160) { e.blk = 0; if (F.claimToken(e, 1, 60)) go(e, 'crouch', F, 'attack'); else { F.jump(e, 3.4, -e.face * 1.2); e.cd = F.irnd(20, 40); } return; }   // walled off: leap for him, or hop back
        if (--e.cd <= 0 && ad < 70 && ad > 8) { if (F.claimToken(e, 1, 90)) go(e, 'crouch', F, 'attack'); else e.cd = F.irnd(14, 26); }
        return;
      case 'crouch': if (F.done(e) && e.ground) { F.jump(e, 4, F.clamp(dx / 26, -3, 3)); go(e, 'hop', F, 'hop'); } else if (e.tm > 90) go(e, 'walk', F, 'walk'); return;
      case 'hop':
        if (touches(p, e.x, e.y - 4, 4, 2)) { e.hang = true; e.harmless = true; e.vx = e.vy = 0; e.sw = 0; e.side = Math.sign(e.x - p.x) || 1; go(e, 'latch', F, 'latch'); F.sfx('squelch'); return; }
        if ((e.ground && e.tm > 3) || e.tm > 120) { F.releaseToken(e); e.cd = F.irnd(30, 60); go(e, 'walk', F, 'walk'); }
        return;
      case 'latch':
        e.x = p.x + e.side * 5; e.y = p.y - 26; e.face = -e.side;
        if (e.tm % 50 === 49) { F.hurt(2, e.x); e.sw++; F.anim(e, e.sw >= 2 ? 'latch3' : 'latch2'); F.blood(e.x, e.y - 4, 2, 0, 1); }
        if (e.sw >= 3 || p.dead) { F.releaseToken(e); e.hang = false; e.harmless = false; F.jump(e, 2, e.side * 1.2); go(e, 'fat', F, 'fat'); }
        return;
      case 'fat': F.face(e); F.anim(e, 'fat'); if (e.ground) F.step(e, -e.face * 0.3); if (e.tm > 600) go(e, 'walk', F, 'walk'); return;
      default: go(e, 'walk', F, 'walk');
    }
  },

  // ---- the carrion grub: inches after him spitting bile, and given time spins itself a cocoon; a blowfly comes out
  grub(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    switch (e.state) {
      case 'walk':
        F.face(e); if (ad > 36) { F.anim(e, 'walk'); stride(e, F, spd(e, F, 0.3), 1.8); } else F.anim(e, 'idle');
        if (e.t > e.life && e.ground) { go(e, 'spin', F, 'spin'); return; }
        if (--e.cd <= 0 && ad < 150 && ad > 24) go(e, 'spit', F, 'attack');
        return;
      case 'spit':
        if (on(e, F) && !e.fired) { e.fired = true; const x = e.x + e.face * 10, y = e.y - 12, [vx, vy] = lob(F, x, y, 0.18, 2.4); F.shoot(e, { x, y, vx, vy, g: 0.18, frames: GOB[dirIdx(vx, vy, 8)], dur: 99, r: 4, life: 120, think: (s) => { s.frames = GOB[dirIdx(s.vx, s.vy, 8)]; }, onEnd: (s) => show(e, F, SPLAT, s.x, s.y, 5, 15) }); F.sfx('squelch'); }
        if (F.done(e)) { e.fired = false; e.cd = F.irnd(70, 120); go(e, 'walk', F, 'walk'); }
        return;
      case 'spin': if (F.done(e)) go(e, 'cocoon', F, 'cocoon'); return;
      case 'cocoon': F.anim(e, 'cocoon'); if (e.tm > 200) go(e, 'hatch', F, 'hatch'); return;
      case 'hatch':
        if (F.done(e)) { const f = F.spawn('blowfly', e.x, e.y - 8, { lv: e.lv }); if (f) { f.vy = -1.5; } F.sfx('squelch'); F.debris(e.x, e.y - 10, 6, ['#4a4658', '#8a8698', '#c6c2cc']); if (e.zone) e.zone.alive--; e.zone = null; F.gone(e); }
    }
  },

  // ---- the blowfly: lurches about over him in jerks, then drops on him
  blowfly(e, F, p, st, dx) {
    if (e.state === 'buzz') {
      if (e.tm % 36 === 0) { e.tx = p.x + F.rnd(-70, 70); e.ty = p.y - F.rnd(56, 96); }
      F.fly(e, e.tx, e.ty, 0.22, 2.2); if (Math.abs(e.vx) > 0.3) e.face = Math.sign(e.vx); F.anim(e, 'idle');
      if (--e.cd <= 0 && F.seen(e, -10) && Math.abs(dx) < 120) go(e, 'drop', F, 'attack');
      return;
    }
    if (e.state === 'drop') {
      if (!past(e, F)) { e.vx *= 0.85; e.vy = e.vy * 0.85 - 0.05; F.move(e); F.face(e); return; }
      if (!e.aimed) { e.aimed = true; const ax = p.x - e.x, ay = p.y - 24 - e.y, d = Math.hypot(ax, ay) || 1; e.vx = (ax / d) * 3.6; e.vy = (ay / d) * 3.6; F.sfx('dash'); }
      F.move(e); F.strike(e, [-6, -24, 20, 20], st.atk);
      if (F.done(e) || e.tm > 40) { e.aimed = false; e.cd = F.irnd(60, 110); go(e, 'buzz', F, 'idle'); }
    }
  },

  // ---- the stag beetle: plods at him, rears with its antler jaws spread, and comes down clamping; or puts its antlers down
  // and runs, straight, until a wall has them
  stag(e, F, p, st, dx) {
    const ad = Math.abs(dx);
    F.face(e); if (ad > 54) { F.anim(e, 'walk'); if (!stride(e, F, spd(e, F, 0.7), 2.4)) F.anim(e, 'idle'); } else F.anim(e, 'idle');
    if (--e.cd > 0 || !e.ground || Math.abs(p.y - e.y) > 60) return;
    if (ad < 70 ? begin(e, F, STAG.clamp) : ad > 80 && ad < 220 && begin(e, F, STAG.gore)) e.cd = F.irnd(40, 76);
  },

  hit(e, dmg, a, F) {
    const k = e.kind, s = e.state;
    if (k === 'roller' && s === 'roll') { if (a.cls === 'heavy' || a.cls === 'crush' || a.kind === 'mace') { go(e, 'open', F, 'hurtB'); return; } return false; }   // the shell turns the blade
    if (k === 'spider' && e.hang) { if (e.hp - dmg <= F.st(e).hp * 0.5 && e.hp - dmg > 0) { e.hang = false; go(e, 'fall', F, 'fall'); return; } F.anim(e, 'hurt', true); return; }
    if (k === 'spider') { F.anim(e, 'hurtG', true); return; }
    if (k === 'tick' && s === 'latch') return;
    if (k === 'grub' && (s === 'cocoon' || s === 'spin' || s === 'hatch')) { F.anim(e, 'hurtC', true); e.state = 'cocoon'; return; }
    pays(e, F, dmg, a); if (firm(e) || open(e)) return;
    if (k === 'centipede' || k === 'rootmaw') return;
    F.anim(e, 'hurt', true);
  },
  die(e, F) {
    if (e.kind === 'rootmaw') return killRootmaw(e, F);
    const st = F.st(e); e.harmless = true;
    if (e.kind === 'tick') { F.blood(e.x, e.y - 6, 4 + (e.sw || 0) * 6, 0, 1); e.hang = false; }
    if (e.kind === 'centipede') { F.debris(e.x, e.y - 8, 8, st.bits); F.anim(e, 'death', true); return true; }
    if (e.kind === 'spider' && e.hang) { e.hang = false; F.anim(e, 'fall', true); return true; }
    if (st.fly) { F.anim(e, 'fall', true); e.vy = Math.min(e.vy || 0, 0); return true; }
    if (e.kind === 'grub' && (e.state === 'cocoon' || e.state === 'hatch' || e.state === 'spin')) { F.debris(e.x, e.y - 10, 8, ['#4a4658', '#8a8698', '#c6c2cc']); e.box = null; return false; }
    e.box = null; F.anim(e, 'death', true); return true;
  },
  dieThink(e, F) {
    if (e.kind === 'rootmaw') return fallRootmaw(e, F);
    if (e.anim === 'fall') {
      e.vy = Math.min(5, (e.vy || 0) + 0.22); e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.95;
      const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2); if (f !== null) { e.y = f; e.ground = true; F.anim(e, 'death', true); F.sfx('thud'); return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (!e.ground && e.kind !== 'centipede') { e.vy = Math.min(6, (e.vy || 0) + 0.25); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; e.ground = true; } else e.y += e.vy; }
    if (e.kind === 'centipede' ? e.at > 50 : F.done(e)) F.gone(e);
  },

  draw(ctx, e, sx, sy, F) {
    if (e.kind === 'rootmaw') return drawRootmaw(ctx, e, sx, sy, F);
    const k = e.kind;
    if (k === 'spider' && e.top !== undefined && e.hang) {   // the thread, from the vault to its spinnerets
      const x = Math.round(sx), y0 = Math.round(sy - (e.y - e.top)), y1 = Math.round(sy - F.st(e).h + 2);
      if (y1 > y0) { ctx.fillStyle = SILK2; ctx.fillRect(x, y0, 1, y1 - y0); ctx.fillStyle = SILK; for (let y = y0 + ((e.t >> 2) & 3); y < y1; y += 4) ctx.fillRect(x, y, 1, 2); }
    }
    if (k === 'centipede') {
      const S = e.seg, ox = sx - e.x, oy = sy - e.y, moving = e.state !== 'crawl' || Math.abs(F.p.x - e.x) > 30, cut = e.dying ? Math.floor(e.at / 4) : 0;
      for (let i = e.n - 1; i >= cut; i--) {
        const a = S[Math.max(0, i - 1)], b = S[i], dir = i === 0 ? dirIdx(S[0][0] - S[1][0], S[0][1] - S[1][1], 16) : dirIdx(a[0] - b[0], a[1] - b[1], 16);
        const gait=moving ? ((e.t+i*3)>>2)&1 : i&1;
        const ring=i>=e.n-3 ? TAPER : SEG;
        // The neck curves down faster than the head at ground level.
        const angle=e.y-b[1]<=9 && (dir===1||dir===2||dir===6||dir===7) ? (dir<4?0:8) : dir;
        if(!i && e.state==='bite' && e.tm>=4 && e.tm<=6)
          F.drawFrame(ctx,e,e.tm===5?'cbite_1':'cbite_0',b[0]+ox,b[1]+oy,e.face<0);
        const nm=!i ? HEAD[e.jaw?1:0][angle] : i===e.n-1 ? TAIL[dir] : ring[gait][dir];
        F.drawFrame(ctx, e, nm, b[0] + ox, b[1] + oy, false);
      }
      return;
    }
    F.drawAnim(ctx, e, sx, sy);
  },
};
export default mod;
