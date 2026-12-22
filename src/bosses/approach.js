// The boss of the Castle Approach in the City State of Phobos: the Gate Captain, who holds the Castle Gate at the top
// of the switchback road. A huge man in blackened plate under the city's blood red, and all of him his gate: a great helm
// with a portcullis for a face and the two flame horns, shoulders like towers, a shield as tall as a door and a bastard
// sword (art: tools/art/bosses/approach.mjs -> boss_approach, and boss_approach_broken from the shield's breaking on;
// his yard: tools/art/packs/phobos_arenas.mjs -> arena_approach). The hardest fight in Phobos.
//   One: behind the shield (blows from the front ring off it while he stands guard). The cleave, from over his right
//     shoulder into the stones ahead; the shove, the shield thrown in the face of a man too near it; the bash, its teeth
//     driven down so a quake runs along the yard; the charge
//     behind the shield (it smashes the pavises); the call, and a volley of crossbow bolts from the wall walk onto the
//     marked stones (a pavise between him and the wall catches them).
//   Two (the shield breaks under the blows): the sword in both hands, faster; the reave, drawn round
//     at the height of a man's head (get under it), and sometimes straight on into the cleave; the leaping cleave; the roar, and the
//     gate's teeth, spiked grilles, drop from the gallery slots across the yard on their shadows; more volleys.
// A boss module: see the contract at the top of src/bosses/index.js.
import { need } from '../assets.js';
const T = 16, AT = 'arena_approach', A1 = 'boss_approach', A2 = 'boss_approach_broken';
// how hard each thing hits, times his atk
const DMG = { cleave: 1.15, land: 1.4, bash: 1.0, shove: 0.7, reave: 1.05, wave: 0.8, charge: 1.15, bolt: 0.55, teeth: 1.0 };
// the gallery slots the gate's teeth drop from (tile columns), and where the pavises stand
const SLOTS = [15, 30, 45, 60, 75, 90, 105];
const PAVISES = [26, 47, 74, 95];

const blocks = (e) => e.ph === 1 && !(e.openT > 0) && (e.state === 'idle' || e.state === 'walk' || e.state === 'charge' || e.state === 'chargeIn');
function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; e.impT = undefined; e.wasStrike = false; F.anim(e, anim, true); }
// the blade's whole length this frame (the points the painter left on it), as boxes: true if it caught him
function blade(e, F, dmg) {
  if (e.hitDone) return false; const an = F.an(e); if (!an || !an.pt || !an.pt.tip) return false;
  const i = F.frame(e), t = an.pt.tip[i], h = an.pt.hand[i]; if (!t || !h) return false;
  for (let k = 0; k <= 6; k++) { const x = h[0] + ((t[0] - h[0]) * k) / 6, y = h[1] + ((t[1] - h[1]) * k) / 6; if (F.strike(e, [x - 13, y - 13, 26, 26], dmg)) { e.hitDone = true; return true; } }
  return false;
}
const frameIn = (e, F, name) => { const an = F.an(e); return an && an[name] && an[name].includes(F.frame(e)); };
const tip = (e, F) => { const an = F.an(e), i = F.frame(e), q = an && an.pt && an.pt.tip && an.pt.tip[i]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 150, e.y]; };

// a quake along the stones: a run of broken flags kicked up, travelling; jump it
function quake(e, F, x, dir, sp = 4.2) {
  const y = e.y, rw = F.G.rw;
  F.shoot(e, { x, y: y - 9, vx: dir * sp, r: 10, life: 200, ghost: true, dmg: Math.round(F.st(e).atk * DMG.wave), q: 0,
    think(s) { if (s.t % 5 === 0) { F.spawnFx('dust', s.x, y, { front: false }); if (s.t % 10 === 0) F.debris(s.x, y - 4, 2, ['#3a3a4a', '#5c5a6c', '#8a8696']); } if (s.x < 3 * T + 10 || s.x > rw - 3 * T - 10) s.dead = true; },
    draw(ctx, s, sx, sy) { const k = Math.floor(s.t / 4) % 3; F.drawFrame(ctx, e, 'ap_rock' + k, sx, sy + 9, s.vx < 0, null); } });
  F.sfx('thud');
}

import { lean } from './openings.js';
export default lean({
  area: 'approach', id: 'approach', name: 'The Gate Captain',
  hp: 260, atk: 7, def: 2, xp: 520, gold: [40, 80], w: 30, h: 196, armour: true, touch: 0,   // no harm in touching him: he can be passed between his feet and struck from behind

  // The gate yard: the curtain wall behind with its wall walk and gallery slots, the gatehouse at the east end (its
  // passage is the east doorway: he goes out through the gate), the road's last bend coming in at the west; two
  // mounting blocks either side and a fighting step under the wall walk, pavises on the flags.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the fighting steps under the wall walk at either end of the yard: a step four rows up, a second four over it
    // (out of reach of his charge)
    A.plat(8, 15, F0 - 4); A.plat(13, 22, F0 - 8); A.plat(W - 16, W - 9, F0 - 4); A.plat(W - 23, W - 14, F0 - 8);
    const f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    // the night over the yard and the Keep beyond it, then the wall, the gatehouse, the road's bend
    for (let x = 0; x < W; x += 16) f('sky', x + 8, 26);
    f('keep', W * 0.42, 26);
    for (let x = 4; x < W - 4; x += 15) f('wall', x + 7.5, F0, { tw: 15, th: 22 });
    f('gatehouse', W - 9, F0, { tw: 16, th: 28 });
    f('bend', 9, F0, { tw: 16, th: 16 });
    for (const x of SLOTS) f('gallery', x + 0.5, F0 - 24);
    for (const x of [8, W / 2 - 22, W / 2 + 22, W - 22]) A.ent('brazier', x, F0);
  },

  init(e, F) {
    e.ph = 1; e.cd = 70; e.volley = 300; e.teethCd = 200; e.leapCd = 120; e.blocked = 0; e.marks = []; e.teeth = [];
    e.fy = e.y; e.atlas = A1; need(A2); e.pav = PAVISES.map((x) => ({ x: x * T + 8, hp: 1 }));
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (blocks(e) && Math.sign(p.x - e.x) === e.face && p.y > e.y - 190) {
      F.spawnFx('spark', e.x + e.face * 40, p.y - 30); e.blocked++;
      if (e.blocked >= 3 && e.state !== 'charge') { e.blocked = 0; go(e, F, 'bash'); }
      return false;
    }
    e.blocked = 0;
  },

  die(e, F) { if (need(A2)) e.atlas = A2; return true; },

  think(e, F) {
    const p = F.p, s = F.st(e), dx = p.x - e.x, ad = Math.abs(dx), rw = F.G.rw; e.st++;
    e.box = [e.x - 34, e.y - 196, 68, 196];
    need(A2);   // (his by the time the shield goes)
    tickHazards(e, F);
    if (e.volley > 0) e.volley--; if (e.teethCd > 0) e.teethCd--; if (e.leapCd > 0) e.leapCd--;
    // the shield gives way at a little over half his life
    if (e.ph === 1 && e.hp <= e.hpMax * 0.55 && e.state !== 'shatter' && e.ground && (e.state === 'idle' || e.state === 'walk' || e.st > 20) && need(A2)) { e.atlas = A2; go(e, F, 'shatter'); F.sfx('slam'); F.shake(8); F.freeze(10); }
    const two = e.ph === 2, idleA = two ? 'idle2' : 'idle', walkA = two ? 'walk2' : 'walk';
    switch (e.state) {
      case 'idle': case 'walk': {
        F.face(e); if (e.cd > 0) e.cd--;
        if (e.cd <= 0 && e.ground) {
          if (e.volley <= 0 && ad > 120) { e.volley = two ? 520 : 640; return go(e, F, 'call', two ? 'call2' : 'call'); }
          if (two && e.teethCd <= 0) { e.teethCd = 560; return go(e, F, 'roar'); }
          if (!two && ad < 96 && Math.sign(dx) === e.face && !e.shoved && F.rnd(0, 1) < 0.55) { e.shoved = true; return go(e, F, 'shove'); }
          e.shoved = false;
          if (ad < 175) return go(e, F, two ? (F.rnd(0, 1) < 0.45 ? 'reave' : 'cleave2') : (Math.random() < 0.6 ? 'cleave' : 'bash'));
          if (two && ad < 560 && e.leapCd <= 0) { e.leapCd = 260; return go(e, F, 'leap'); }
          if (!two && ad > 280 && Math.random() < 0.35) return go(e, F, 'chargeIn');
          if (!two && ad > 200 && ad < 420 && Math.random() < 0.25) return go(e, F, 'bash');
        }
        if (ad > 150) { e.state = 'walk'; F.anim(e, walkA); if (!blockedBy(e, F) && !F.walk(e, two ? 1.25 : 0.9)) { e.state = 'idle'; F.anim(e, idleA); } }
        else { e.state = 'idle'; F.anim(e, idleA); }
        break;
      }
      case 'cleave': case 'cleave2': {
        const strike = frameIn(e, F, 'hit');
        if (strike || (e.impT !== undefined && e.st - e.impT < 6)) blade(e, F, Math.round(s.atk * DMG.cleave));
        if (strike && e.st % 2 === 0) F.sfx('swingHeavy');
        // the blade in the stones: a crack of grit where it lands
        if (!strike && e.wasStrike) { e.impT = e.st; const [tx] = tip(e, F); F.shake(7); F.sfx('slam'); F.spawnFx('dust', tx, e.y); F.debris(tx, e.y - 4, 8, ['#3a3a4a', '#5c5a6c', '#8a8696']); if (two) quake(e, F, tx, e.face, 3.6); }
        e.wasStrike = strike;
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 32 : 48; }
        break;
      }
      case 'shove': {
        const i = F.frame(e);
        if (frameIn(e, F, 'hit')) { const q = F.an(e).pt.sc[i]; F.strike(e, [16, -124, q[0] + 12, 124], Math.round(s.atk * DMG.shove)); if (!e.wasStrike) { F.sfx('swingHeavy'); F.shake(4); F.spawnFx('dust', e.x + e.face * 60, e.y); } F.walk(e, 2.4); e.wasStrike = true; }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 26; }
        break;
      }
      case 'reave': {   // over a man's head if he is down, never over it if he is up
        const strike = frameIn(e, F, 'hit');
        if (strike) { const q = F.an(e).pt.tip[F.frame(e)]; if (!e.hitDone && F.strike(e, [14, -96, Math.max(60, q[0] - 10), 58], Math.round(s.atk * DMG.reave))) e.hitDone = true; if (!e.wasStrike) { F.sfx('swingHeavy'); F.shake(3); } }
        e.wasStrike = strike;
        if (!strike && e.st > 34 && ad < 190 && e.chain === undefined) e.chain = F.rnd(0, 1) < 0.5;
        if (F.done(e) || (e.chain && e.st > 44)) { const on = e.chain; e.chain = undefined; if (on) { F.face(e); return go(e, F, 'cleave2'); } go(e, F, 'idle', idleA); e.cd = 30; }
        break;
      }
      case 'bash': {
        const i = F.frame(e);
        if (frameIn(e, F, 'hit')) { const an = F.an(e), q = an.pt.sc && an.pt.sc[i]; if (q) F.strike(e, [q[0] - 26, q[1] - 60, 52, 120], Math.round(s.atk * DMG.bash)); }
        if (i >= 5 && !e.bashed) { e.bashed = true; F.shake(9); F.sfx('slam'); F.spawnFx('burst', e.x + e.face * 76, e.y - 6); quake(e, F, e.x + e.face * 90, e.face); }
        if (F.done(e)) { e.bashed = false; go(e, F, 'idle', idleA); e.cd = 40; }
        break;
      }
      case 'chargeIn': {
        if (e.st % 8 === 0) F.spawnFx('dust', e.x - e.face * 20, e.y);
        if (e.st === 1) F.sfx('groan');
        if (F.done(e)) { go(e, F, 'charge'); e.runT = 0; }
        break;
      }
      case 'charge': {
        e.runT++; const sp = Math.min(5.2, 1 + e.runT * 0.25);
        if (e.st % 6 === 0) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * 16, e.y); }
        F.strike(e, [20, -104, 70, 104], Math.round(s.atk * DMG.charge));
        for (const v of e.pav) if (v.hp > 0 && Math.abs(v.x - (e.x + e.face * 50)) < 24) smashPavise(e, v, F);
        const moved = !blockedBy(e, F) && F.walk(e, sp, false);
        if (!moved || e.runT > 150 || (Math.sign(p.x - e.x) !== e.face && Math.abs(p.x - e.x) > 140)) { if (!moved) { F.shake(8); F.sfx('slam'); F.spawnFx('burst', e.x + e.face * 60, e.y - 60); } go(e, F, 'hurt'); e.cd = 70; e.stagger = !moved; }
        break;
      }
      case 'call': {
        if (e.st === 14) { F.sfx('tick'); markVolley(e, F, two ? 7 : 5); }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 30; }
        break;
      }
      case 'shatter': {
        if (e.st === 1) { e.ph = 2; F.debris(e.x + e.face * 46, e.y - 110, 26, ['#2a0410', '#7a1420', '#bc3438', '#3a3a4a', '#8a8696']); F.spawnFx('burst_big', e.x + e.face * 46, e.y - 110); }
        if (F.done(e)) { go(e, F, 'idle', 'idle2'); e.cd = 30; e.teethCd = 90; }
        break;
      }
      case 'hurt': case 'hurt2': {
        if (F.done(e)) { go(e, F, 'idle', idleA); }
        break;
      }
      case 'roar': {
        if (e.st === 12) { F.sfx('groan'); F.shake(6); dropTeeth(e, F); }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 20; }
        break;
      }
      case 'leap': {
        if (e.st === 1) F.sfx('groan');
        if (F.done(e)) {
          const tx = Math.max(6 * T, Math.min(rw - 6 * T, p.x - e.face * 60)), t = 56;
          F.jump(e, 7, Math.max(-6.5, Math.min(6.5, (tx - e.x) / t))); F.sfx('jump'); go(e, F, 'air'); e.airT = 0;
        }
        break;
      }
      case 'air': {
        e.airT++;
        if (e.ground && e.airT > 4) { e.vx = 0; go(e, F, 'land'); F.shake(10); F.sfx('slam'); F.spawnFx('burst_big', e.x + e.face * 120, e.y - 6); quake(e, F, e.x + e.face * 140, e.face, 4); quake(e, F, e.x - e.face * 30, -e.face, 3.4); }
        break;
      }
      case 'land': {
        if (frameIn(e, F, 'hit')) blade(e, F, Math.round(s.atk * DMG.land));
        if (F.done(e)) { go(e, F, 'idle', 'idle2'); e.cd = 36; }
        break;
      }
      default: go(e, F, 'idle', idleA);
    }
    // never out of the yard
    e.x = Math.max(3 * T + 34, Math.min(rw - 3 * T - 34, e.x));
  },

  dieThink(e, F) {
    e.st = (e.st || 0) + 1; if (e.state === 'death' && !e.fell) { e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; e.teeth.forEach((t) => (t.up = Math.max(t.up, 1))); e.marks = []; }
    tickHazards(e, F, true);
    e.box = [e.x - 34, e.y - 120, 68, 120];
    if (e.st === 28 || e.st === 64) { F.sfx('thud'); F.shake(5); }
    if (e.st === 74) { F.sfx('slam'); F.shake(12); F.spawnFx('dust', e.x + e.face * 60, e.y); F.spawnFx('dust', e.x - e.face * 40, e.y); F.debris(e.x, e.y - 10, 18, ['#2a0410', '#3a3a4a', '#5c5a6c']); }
    // he stays where he fell; the gate is open once he is down
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    // the pavises, the marks of a volley, the gate's teeth and their shadows
    for (const v of e.pav) F.drawFrame(ctx, e, v.hp > 0 ? 'ap_pavise' : 'ap_pavise_broken', v.x - cx, e.fy - cy, false, null);
    for (const m of e.marks) if (m.t > 0 && (m.t > 24 || (m.t >> 2) & 1)) F.drawFrame(ctx, e, 'ap_mark', m.x - cx, m.y - cy, false, null);
    for (const t of e.teeth) { if (t.warn > 0) F.drawFrame(ctx, e, t.warn > 20 || (t.warn >> 2) & 1 ? 'ap_shadow' : 'ap_shadow2', t.x - cx, t.floor - cy, false, null); F.drawFrame(ctx, e, 'ap_grille', t.x - cx, t.y - cy, false, null); }
    F.drawAnim(ctx, e, sx, sy);
  },
}, { atk: (e) => /^(cleave2?|reave|shove|bash|chargeIn|charge|call|shatter|leap|air|land)$/.test(e.state), reel: (e) => /^hurt2?$/.test(e.state), hug: 0.11, hugN: 130 });

// ---------------------------------------------------------------- the yard's hazards
function blockedBy(e, F) { const nx = e.x + e.face * 46; return e.teeth.some((t) => t.down && Math.abs(t.x - nx) < 26); }
function smashPavise(e, v, F) { v.hp = 0; F.sfx('slam'); F.shake(5); F.debris(v.x, e.fy - 30, 16, ['#2c1a12', '#5a3a22', '#8a5a32', '#7a1420']); }
// the call: marks on the flags round him, then the bolts from the wall walk, down and to the west, onto them
function markVolley(e, F, n) {
  const p = F.p, rw = F.G.rw, sp = 46, x0 = p.x - ((n - 1) * sp) / 2 + F.rnd(-14, 14);
  for (let i = 0; i < n; i++) { const x = Math.max(4 * T, Math.min(rw - 4 * T, x0 + i * sp)); e.marks.push({ x, y: e.y, t: 54 + i * 5 }); }
}
function loose(e, F, m) {
  const vx = -5, vy = 4, k = 110, x = m.x - vx * k, y = m.y - vy * k;   // from up on the wall walk, out of sight
  F.shoot(e, { x, y, vx, vy, r: 4, life: k + 60, ghost: true, stick: 50, dmg: Math.round(F.st(e).atk * DMG.bolt), parry: true,
    think(s) {
      if (s.stuck) return;
      for (const v of e.pav) if (v.hp > 0 && s.x > v.x - 18 && s.x < v.x + 18 && s.y > e.fy - 62) { s.stuck = 60; s.vx = s.vy = 0; s.pierce = true; s.dmg = 0; s.r = 0; F.sfx('knock'); return; }
      if (s.y >= m.y - 2) { s.y = m.y - 2; s.stuck = 50; s.dmg = 0; s.r = 0; F.spawnFx('dust', s.x, m.y); }
    },
    draw(ctx, s, sx, sy) { F.drawFrame(ctx, e, 'ap_bolt', sx, sy, false, null); } });
}
// the roar: three slots over the yard, the nearest over him; shadows, then the teeth come down, then go back up
function dropTeeth(e, F) {
  const p = F.p, near = SLOTS.map((x) => x * T + 8).sort((a, b) => Math.abs(a - p.x) - Math.abs(b - p.x));
  const pick = [near[0], near[2], near[3 + F.irnd(0, 2)]];
  for (const x of pick) if (Math.abs(x - e.x) > 60) e.teeth.push({ x, y: e.fy - 388, floor: e.y, warn: 50, down: false, hold: 0, up: 0 });
  F.sfx('creak');
}
function tickHazards(e, F, ending = false) {
  const p = F.p;
  for (const m of e.marks) if (--m.t === 0 && !ending) { F.sfx('shot'); loose(e, F, m); }
  e.marks = e.marks.filter((m) => m.t > -60 && !(m.t <= 0 && ending));
  for (const t of e.teeth) {
    if (t.warn > 0) { t.warn--; if (t.warn % 9 === 0) F.debris(t.x + F.rnd(-16, 16), t.floor - 300, 1, ['#5c5a6c', '#8a8696']); continue; }
    if (!t.down && !t.up) { t.y += 22; if (t.y >= t.floor) { t.y = t.floor; t.down = true; t.hold = 110; F.shake(7); F.sfx('slam'); F.spawnFx('dust', t.x - 16, t.floor); F.spawnFx('dust', t.x + 16, t.floor); } }
    if (!t.up && !p.dead && p.x > t.x - 30 && p.x < t.x + 30 && p.y > t.y - 176 && p.y - 50 < t.y) {
      if (!t.down || t.hold > 100) F.hurt(Math.round(F.st(e).atk * DMG.teeth), t.x);
      else p.x = p.x < t.x ? t.x - 30 : t.x + 30;   // standing iron: he cannot walk through it
    }
    if (t.down && --t.hold <= 0) { t.down = false; t.up = 1; F.sfx('creak'); }
    if (t.up) { t.y -= 4; if (t.y < t.floor - 388) t.gone = true; }
  }
  e.teeth = e.teeth.filter((t) => !t.gone);
}
