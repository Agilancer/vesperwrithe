// The Rampart Wyvern, boss of the Ramparts. It nests on the castle's walls and hunts the wall-walk by night: a long
// black-green wyvern with oxblood wings, fire behind the plates of its chest. Art: tools/art/bosses/ramparts.mjs (the
// body and the wings are separate frames; the wings beat at their own pace, near before and far behind the body).
// The fight, under the open sky (Straker has the Bat Wing by now, so the air is his as well):
//   the Stoop      it climbs to the top of the sky and screeches, a mark glows on the stones where he stands; then it
//                  dives on the mark, talons first, and skims on along the wall-walk. Run back under it, or be elsewhere.
//   the Breath     it hangs in the air and draws breath; the fire shows through its chest. Then it pours fire on the
//                  stones before it, sweeping out and away; the stones burn a while. Get under it, behind its head.
//   the Stamp      it rears high with its wings spread, drops on the stones and sends a shock along them both ways
//                  (jump it); it stands a while (strike it then), and if he is behind it the tail is drawn up and lashed
//                  low across the stones behind it (jump that too).
// At half its life it roars and the timber hoardings catch fire for the rest of the fight (no standing on them), the
// stoop comes twice, the breath sweeps out and back, the burning lasts longer, and it learns the Rain: from the top
// of the sky it spits fireballs that arc up and come down on glowing marks round him.
//   the Strafe (its own) it flies to the end of the wall-walk nearer him, comes down low and hangs there drawing
//                  breath, the fire showing in its throat and chest at a man's reach (the tell). A blow there chokes the
//                  fire back into it: it falls on the stones and lies winded, open. Left alone it flies the length of the
//                  wall-walk, wall to wall, setting the stones alight behind it: nowhere on them is safe but up on the
//                  battlements (the tower tops, the hoardings while they stand, the ledges). It comes in its turn, and at
//                  once for a man who has kept three seconds to the foot of a wall.
const TT = 16, ZB = { x: 0, y: 0, face: 1 };
// a world-space box that hurts him (from fromX, for the knock-back)
const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);
// how high its wings reach above its feet at the top of the beat, and the beat kept low under a near sky
const WTOP = 238, LOWBEAT = [1, 2, 3, 4, 3, 2], WN = [0, 1, 2, 3, 4, 5].map((i) => 'wingN' + i), WF = WN.map((n) => n.replace('N', 'F'));
const FB = Array.from({ length: 16 }, (_, i) => [`fb${i}_0`, `fb${i}_1`]), PATCH = [0, 1, 2, 3].map((i) => 'patch' + i), BLAZE = PATCH.map((n) => n.replace('patch', 'blaze'));
import { lean, struck } from './openings.js';
const ATTACKS = [['swoop', 'breath', 'stamp', 'strafe'], ['swoop', 'breath', 'stamp', 'rain', 'strafe']];

// the wall-walk: two tower tops, two timber hoardings, and (where the sky is high enough) perches above them
export function layout(W, F0) {
  const t1 = Math.round(W * 0.2), h1 = Math.round(W * 0.36), o = { tTop: F0 - 3, hY: F0 - 7, towers: [[t1, t1 + 7], [W - t1 - 8, W - t1 - 1]], hoard: [[h1, h1 + 8], [W - h1 - 9, W - h1 - 1]], high: [], perch: [] };
  if (F0 - 11 >= 6) { o.hiY = F0 - 11; o.high.push([(W >> 1) - 4, (W >> 1) + 3]); }
  if (F0 - 14 >= 6) { o.peY = F0 - 14; o.perch.push([h1 - 7, h1 - 2], [W - h1 + 1, W - h1 + 6]); }
  return o;
}

export default lean({
  area: 'ramparts', id: 'ramparts', name: 'The Rampart Wyvern',
  hp: 160, atk: 7, def: 2, xp: 420, gold: [280, 460], w: 40, h: 90, fly: true, armour: true, touch: 0,
  weak: ['ice', 'stab'], resist: ['fire'], immune: [],

  arena(r, A) {
    const F0 = A.floor, W = A.W, L = layout(W, F0);
    for (const [a, b] of L.towers) { A.solid(a, L.tTop, b, F0 - 1); A.feat('feat0', a + 1, L.tTop); A.feat('feat5', b - 1, L.tTop); }
    for (const [a, b] of L.hoard) A.plat(a, b, L.hY);
    for (const [a, b] of L.high) { A.plat(a, b, L.hiY); A.feat('hang1', (a + b) >> 1, 2); }
    for (const [a, b] of L.perch) A.plat(a, b, L.peY);
    A.feat('feat1', L.towers[1][0] + 4, L.tTop); A.feat('feat2', L.hoard[0][0] + 2, F0); A.feat('feat4', L.hoard[1][1] - 2, F0);
    A.feat('feat3', (W >> 1) - 7, F0); A.feat('feat3', (W >> 1) + 7, F0); A.feat('feat2', W - 8, F0); A.feat('feat0', 7, F0);
    A.feat('hang0', L.hoard[0][0] + 4, 2); A.feat('hang0', L.hoard[1][0] + 4, 2);
  },

  init(e, F) {
    e.fl = e.y; e.ceil = 2 * TT; e.lay = layout(Math.round(F.G.rw / TT), Math.round(e.fl / TT));
    e.ph = 1; e.st = 'wait'; e.tm = 0; e.vx = 0; e.vy = 0; e.wf = 0; e.wing = 'Fold'; e.fires = []; e.marks = []; e.waves = []; e.fx = []; e.last = ''; e.burn = 0;
    e.face = -1; F.anim(e, 'stand');
  },

  hit(e, dmg, a, F) { if (e.st === 'intro' || e.st === 'roar') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, sp = P2 ? 1.25 : 1, go = (s) => { e.st = s; e.tm = 0; };
    tickWorld(e, F);
    switch (e.st) {
      case 'wait': go('intro'); e.harmless = true; F.anim(e, 'rear'); e.wing = 'Raise'; F.sfx('groan'); F.shake(6); break;
      case 'intro':
        if (tm === 40) { F.anim(e, 'screech', true); F.sfx('rise'); F.shake(8); }
        if (tm > 80) { e.harmless = false; F.anim(e, 'hover'); e.wing = 'beat'; e.vy = -3; go('drift'); e.dur = 40; }
        break;
      case 'drift': {
        // cruise to a point a little off him, above his head, facing the way it flies and then turning to him
        if (tm === 1) e.tx = F.clamp(p.x + (p.x < e.x ? 1 : -1) * F.rnd(130, 190), 90, F.G.rw - 90);
        if (e.openT > 0) { e.tx = F.clamp(p.x + (p.x < e.x ? 1 : -1) * 62, 90, F.G.rw - 90); e.y = Math.min(e.y + F.clamp(F.clamp(p.y - 36, e.ceil + 120, e.fl - 20) - e.y, -3, 3), e.fl); }   // open: he comes down to the hero's shoulder, within his swing
        steer(e, F, e.tx, e.openT > 0 ? e.y : cruiseY(e, F), 2.6 * sp); e.wing = 'beat';
        if (Math.abs(e.vx) > 1.2) { e.face = Math.sign(e.vx); F.anim(e, 'fly'); } else { F.face(e); F.anim(e, 'hover'); }
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('roar'); break; }
        // a man who keeps to the foot of a wall (out of its swoops) gets the strafe
        e.wallT = p.onGround && Math.abs(p.y - e.fl) < 20 && (p.x < 150 || p.x > F.G.rw - 150) ? (e.wallT || 0) + 1 : 0;
        if (tm > (e.dur || 60) / sp) { const list = ATTACKS[e.ph - 1].filter((k) => k !== e.last), k = e.wallT > 180 && e.last !== 'strafe' ? 'strafe' : list[Math.floor(Math.random() * list.length)]; e.last = k; e.n = 0; go(k); }
        break;
      }
      case 'swoop': swoop(e, F, tm, go, sp); break;
      case 'breath': breath(e, F, tm, go, sp); break;
      case 'stamp': stamp(e, F, tm, go, sp); break;
      case 'rain': rain(e, F, tm, go, sp); break;
      case 'strafe': strafe(e, F, tm, go, sp); break;
      case 'grounded': grounded(e, F, tm, go, sp); break;
      case 'roar':   // half its life: it rears and roars, and the hoardings go up in flames
        if (tm === 1) { e.harmless = true; F.anim(e, 'hurt', true); e.wing = roomy(e) ? 'Raise' : 'beat'; F.sfx('groan'); e.vx *= 0.3; e.vy = 0; }
        if (tm === 20) { F.anim(e, 'screech', true); F.sfx('rise'); F.shake(10); }
        if (tm > 20 && tm < 70 && tm % 4 === 0) for (const [a, b] of e.lay.hoard) spark(e, F.rnd(a * TT, (b + 1) * TT), e.lay.hY * TT - F.rnd(0, 10), F.rnd(-0.5, 0.5), -F.rnd(1, 2.4), 30, 'ember');
        if (tm === 50) { e.burn = 1; F.sfx('candle'); F.shake(6); }
        if (tm > 90) { e.harmless = false; e.ph = 2; e.wing = 'beat'; F.anim(e, 'hover'); go('drift'); e.dur = 30; }
        break;
    }
    e.x = F.clamp(e.x, 70, F.G.rw - 70);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, t = F.G.tick || e.t;
    for (const m of e.marks) F.drawFrame(ctx, e, 'ember' + ((m.t >> 3) & 1), m.x - cx, m.y - cy, false, null);
    for (const f of e.fires) F.drawFrame(ctx, e, PATCH[((f.t >> 2) + f.ph) & 3], f.x - cx, f.y - cy, f.ph & 1 ? true : false, null);
    if (e.burn) for (const [a, b] of e.lay.hoard) for (let x = a; x <= b; x++) F.drawFrame(ctx, e, BLAZE[((t >> 2) + x * 3) & 3], x * TT + 8 - cx, e.lay.hY * TT + 4 - cy, (x & 1) === 1, null);
    // the far wing, the body, the near wing (both wings at the shoulder of whatever frame the body shows)
    const visual=e.counterArt&&F.displayFrame(e);
    const an = visual?.track || F.an(e), i = visual?.i ?? F.frame(e), sh = an && an.sh ? an.sh[i] : [10, -72], wx = sx + e.face * sh[0], wy = sy + sh[1];
    const [wn, wf] = wingNames(e, F, e.fl-e.y-sh[1]);
    if (wf) F.drawFrame(ctx, e, wf, wx - e.face * 5, wy - 3);
    F.drawAnim(ctx, e, sx, sy);
    if (wn) F.drawFrame(ctx, e, wn, wx, wy);
    for (const w of e.waves) F.drawFrame(ctx, e, 'shock' + ((w.t >> 2) & 1), w.x - cx, w.y - cy, w.dir < 0, null);
    for (const f of e.fx) {
      if (f.k === 'smoke') F.drawFrame(ctx, e, `smoke${f.r}_${(f.t >> 3) & 1}`, f.x - cx, f.y - cy, false, null);
      else { ctx.fillStyle = f.t & 4 ? '#ffc23c' : f.k === 'ember' ? '#c83a0c' : '#f47a18'; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
    }
  },

  die(e, F) {
    killShots(e, F); e.marks.length = 0; e.waves.length = 0; e.burn = 0;
    e.st = 'dying'; e.tm = 0; e.harmless = true; F.anim(e, 'hurt', true); e.wing = 'beat'; F.shake(10); F.sfx('groan');
    return true;
  },
  // it reels in the air, folds and falls, hits the wall-walk, and the fire in it burns it out from within
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); setBox(e);
    if (tm < 44) { e.x += Math.sin(tm * 0.9) * 1.5; e.y += Math.sin(tm * 0.31) * 0.6; e.wf += 0.5; if (tm % 5 === 0) burst(e, F, e.x + F.rnd(-40, 40), e.y - F.rnd(40, 90), 4); return; }
    if (!e.down) {
      if (tm === 44) { F.anim(e, 'fall'); e.wing = 'Drape'; e.vy = -1; F.sfx('groan'); }
      e.vy = Math.min(7, e.vy + 0.3); e.y += e.vy; e.x += e.face * 0.8;
      const g = groundAt(F, e.x, e.y - 30); if (tm % 4 === 0) smoke(e, F, e.x - e.face * 20, e.y - 60, 1);
      if (g !== null && e.y >= g) { e.y = g; e.down = tm; F.anim(e, 'crash', true); e.wing = 'Spill'; F.shake(18); F.freeze(6); F.sfx('thud'); F.sfx('gore');
        F.debris(e.x, e.y - 6, 18, ['#17152a', '#353558', '#6a7095', '#2f5a44']); for (let k = -3; k <= 3; k++) smoke(e, F, e.x + k * 26, e.y - 10, k & 1 ? 2 : 1); }
      return;
    }
    const t = tm - e.down;
    if (t < 70 && t % 6 === 0) spark(e, e.x + F.rnd(-60, 70), e.y - F.rnd(10, 40), F.rnd(-0.6, 0.6), -F.rnd(0.6, 1.8), 40, 'ember');
    if (t === 70) { F.anim(e, 'burn', true); F.sfx('candle'); }
    if (t > 70 && t < 120 && t % 3 === 0) { smoke(e, F, e.x + F.rnd(-90, 90), e.y - F.rnd(10, 40), F.irnd(0, 2)); spark(e, e.x + F.rnd(-90, 90), e.y - F.rnd(0, 30), 0, -F.rnd(1, 2.5), 34, 'ember'); }
    if (t === 104) { F.shake(6); F.sfx('squelch'); }
    if (t > 150) F.gone(e);
  },
}, { atk: (e) => e.st === 'swoop' || e.st === 'breath' || e.st === 'stamp' || e.st === 'rain' || e.st === 'roar' || e.st === 'strafe', reel: (e) => e.st === 'grounded' && e.tm > 10, hug: 0.09, hugN: 150, dmg: 0.12, open: 85 });

// ---------------------------------------------------------------- moving and the world it leaves behind
const roomy = (e) => e.y > e.ceil + WTOP;
const cruiseY = (e, F) => F.clamp(F.p.y - 42, e.ceil + 192, e.fl - 40);
function steer(e, F, tx, ty, sp, a = 0.16) {
  const dx = tx - e.x, dy = ty - e.y; e.vx = F.clamp(e.vx + Math.sign(dx) * Math.min(a, Math.abs(dx) * 0.02), -sp, sp); e.vy = F.clamp(e.vy + Math.sign(dy) * Math.min(a, Math.abs(dy) * 0.02), -sp, sp);
  if (Math.abs(dx) < 8) e.vx *= 0.85; if (Math.abs(dy) < 8) e.vy *= 0.85; e.x += e.vx; e.y = Math.min(e.y + e.vy, e.fl);
}
function wingNames(e, F, clearance) {
  if (e.wing === 'beat') { let i = roomy(e) ? Math.floor(e.wf) % 6 : LOWBEAT[Math.floor(e.wf) % 6];
    if(i===2&&clearance<123||i===3&&clearance<150)i=4;
    return [WN[i], WF[i & ~1]]; }
  if (e.wing === 'Raise' && !roomy(e)) return ['wingN1', 'wingF0'];
  if (e.wing === 'Spill') return [e.anim === 'burn' ? (F.frame(e) ? 'wingNSpill2' : 'wingNSpill1') : 'wingNSpill', null];
  return ['wingN' + e.wing, 'wingF' + e.wing];
}
// its body, for his blows and its touch: long and low in flight, tall when it hangs in the air or stands
function setBox(e) {
  const f = e.face, a = e.anim;
  if (a === 'fly' || a === 'dive' || a === 'skim') e.box = [e.x - 60 + f * 22, e.y - 92, 120, 64];
  else if (a === 'crash' || a === 'burn') e.box = [e.x - 70 + f * 20, e.y - 44, 140, 40];
  else e.box = [e.x - 34 + f * 18, e.y - 112, 68, 104];
}
function tickWorld(e, F) {
  const p = F.p, st = F.st(e);
  e.wf += e.st === 'swoop' ? 0.26 : 0.18;
  for (const f of e.fires) { f.t++; if (f.t < f.life && f.t % 2 === 0) zap(F, f.x - 14, f.y - 18, 28, 18, Math.ceil(st.atk * 0.5), f.x); }
  e.fires = e.fires.filter((f) => f.t < f.life);
  for (const m of e.marks) m.t++; e.marks = e.marks.filter((m) => m.t < m.life);
  for (const w of e.waves) { w.t++; w.x += w.dir * 3.4; const g = F.floorAt(w.x + w.dir * 8, w.y - 6, w.y + 6, false);
    if (g === null || Math.abs(g - w.y) > 2 || w.t > 90) w.dead = true; else zap(F, w.x - 10, w.y - 18, 20, 18, st.atk, w.x - w.dir * 20); }
  e.waves = e.waves.filter((w) => !w.dead);
  for (const f of e.fx) { f.t++; f.x += f.vx; f.y += f.vy; f.vy += f.g || 0; } e.fx = e.fx.filter((f) => f.t < f.life);
  // the burning hoardings: no standing on them, no passing through the flames
  if (e.burn) for (const [a, b] of e.lay.hoard) zap(F, a * TT, e.lay.hY * TT - 18, (b - a + 1) * TT, 22, Math.ceil(st.atk * 0.6), p.x < (a + b + 1) * 8 ? (a + b + 1) * 8 + 40 : (a + b + 1) * 8 - 40);
}
function fire(e, F, x, y) {
  for (const f of e.fires) if (Math.abs(f.x - x) < 22 && f.y === y) { f.t = Math.min(f.t, 20); return; }
  e.fires.push({ x, y, t: 0, life: e.ph === 2 ? 330 : 200, ph: e.fires.length & 3 });
}
function spark(e, x, y, vx, vy, life, k = 'spark') { e.fx.push({ k, x, y, vx, vy, t: 0, life }); }
function smoke(e, F, x, y, r) { e.fx.push({ k: 'smoke', r, x, y, vx: F.rnd(-0.3, 0.3), vy: -F.rnd(0.4, 0.9), t: 0, life: 50 }); }
function burst(e, F, x, y, n = 8) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; spark(e, x, y, Math.cos(a) * 2.2, Math.sin(a) * 2.2 - 0.6, 22); } smoke(e, F, x, y - 4, 1); }
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
const anchor = (e, F, k) => { const an = F.an(e), i = F.frame(e), h = an && an[k] ? an[k][i] : [60, -60]; return [e.x + e.face * h[0], e.y + h[1]]; };

// ---------------------------------------------------------------- the Stoop: up into the sky, the screech, the dive on the mark, the skim
function swoop(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e), top = e.ceil + 190;
  if (tm === 1) { e.side = p.x < e.x ? 1 : -1; if ((e.side > 0 && p.x > F.G.rw - 300) || (e.side < 0 && p.x < 300)) e.side = -e.side; e.wing = 'beat'; F.anim(e, 'hover'); }
  if (tm < 50) { steer(e, F, F.clamp(p.x + e.side * 230, 90, F.G.rw - 90), top, 3.2 * sp, 0.24); F.face(e); return; }
  if (tm === 50) { F.anim(e, 'screech', true); e.wing = 'Raise'; F.sfx('groan'); F.shake(3); e.vx = e.vy = 0;
    const g = groundAt(F, p.x, p.y - 20) ?? e.fl; e.mk = { x: p.x, y: g, t: 0, life: 60 }; e.marks.push(e.mk); }
  if (tm < 80) { F.face(e); return; }
  if (tm === 80) { F.anim(e, 'dive'); e.wing = 'Tuck'; F.sfx('swingHeavy'); const tx = e.mk.x - e.face * 30, ty = e.mk.y - 34, d = Math.hypot(tx - e.x, ty - e.y) || 1, v = 6.2 * sp; e.face = Math.sign(tx - e.x) || e.face; e.vx = ((tx - e.x) / d) * v; e.vy = ((ty - e.y) / d) * v; }
  if (e.anim === 'dive') {
    e.x += e.vx; e.y += e.vy; zap(F, e.x + (e.face > 0 ? 10 : -100), e.y - 70, 90, 70, st.atk, e.x);
    const g = groundAt(F, e.x, e.y - 40); if ((g !== null && e.y >= g - 34) || tm > 150) { F.anim(e, 'skim'); e.wing = 'beat'; e.wf = 2; e.vy = 0; e.vx = e.face * 5.2 * sp; e.sk = tm; F.shake(4); F.sfx('dash'); }
    return;
  }
  if (e.anim === 'skim') {
    e.x += e.vx; const g = groundAt(F, e.x + e.face * 40, e.y - 60); if (g !== null && e.y > g - 30) e.y = g - 30;
    zap(F, e.x + (e.face > 0 ? -10 : -100), e.y - 40, 110, 46, st.atk, e.x);
    if (tm % 3 === 0) spark(e, e.x + e.face * 6, e.y + 4, -e.face * F.rnd(1, 2), -F.rnd(0.5, 1.5), 16);
    if (tm - e.sk > 34 || e.x < 80 || e.x > F.G.rw - 80) { F.anim(e, 'fly'); e.vy = -3.4; }
    return;
  }
  // climbing out; in the second phase it turns and comes again
  e.x += e.vx * 0.97; e.vx *= 0.985; e.y += e.vy; e.vy = Math.min(e.vy + 0.06, 0);
  if (e.y < cruiseY(e, F) - 10 || tm > 260) { if (e.ph === 2 && !e.n) { e.n = 1; e.tm = 1; e.side = -e.face; return; } go('drift'); e.dur = 50; }
}

// ---------------------------------------------------------------- the Breath: it draws breath, then pours fire on the stones, sweeping away
function breath(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e), P2 = e.ph === 2, hy = F.clamp(p.y - 110, e.ceil + 190, e.fl - 60);
  if (tm === 1) { e.side = p.x < e.x ? 1 : -1; if ((e.side > 0 && p.x > F.G.rw - 200) || (e.side < 0 && p.x < 200)) e.side = -e.side; F.anim(e, 'hover'); e.wing = 'beat'; }
  if (tm < 45) { steer(e, F, F.clamp(p.x + e.side * 110, 90, F.G.rw - 90), hy, 3 * sp, 0.22); F.face(e); return; }
  if (tm === 45) { F.anim(e, 'inhale', true); F.sfx('cast'); e.vx *= 0.3; e.vy = 0; }
  const fire0 = 45 + Math.round(40 / sp), sweep = 66, n = P2 ? 2 : 1;
  if (tm < fire0) { e.vx *= 0.9; e.x += e.vx; if (tm % 4 === 0) spark(e, ...anchor(e, F, 'mouth'), F.rnd(-0.4, 0.4), -0.6, 14); return; }
  const k = tm - fire0;
  if (k < sweep * n) {
    // the heading sweeps from steep (just before it) to shallow (far out), and in the second phase back again
    const q = k % sweep, out = Math.floor(k / sweep) % 2 === 0, f = out ? q / sweep : 1 - q / sweep, ang = 74 - f * 52, j = ang > 60 ? 2 : ang > 36 ? 1 : 0;
    F.anim(e, 'breath' + j); if (k === 0) { F.sfx('shot'); F.shake(4); }
    if (k % 3 === 0) {
      const m = anchor(e, F, 'mouth'), a = (ang * Math.PI) / 180, ux = Math.cos(a) * e.face, uy = Math.sin(a), v = 4.6;
      const s = F.shoot(e, { x: m[0] + ux * 6, y: m[1] + uy * 6, vx: ux * v, vy: uy * v, r: 7, dmg: Math.ceil(st.atk * 0.8), life: 90, ghost: true, frames: ['puff0_0', 'puff1_0', 'puff2_1', 'puff2_0', 'puff1_1'], dur: 5, glow: 22,
        think: (s, F) => { if (F.solid(s.x, s.y - 4)) { s.dead = true; return; } const g = F.floorAt(s.x, s.y - 8, s.y + 8, false); if (g !== null) { s.dead = true; fire(e, F, Math.round(s.x / 8) * 8, g); } } });
    }
    if (k % 4 === 0) F.sfx(k % 8 ? 'swing' : 'candle');
    return;
  }
  if (k === sweep * n) { F.anim(e, 'hover'); }
  if (k > sweep * n + 30) { go('drift'); e.dur = 50; }
}

// ---------------------------------------------------------------- the Stamp: it rears, drops, shakes the stones, stands, lashes behind
function stamp(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e);
  if (tm === 1) { F.anim(e, 'hover'); e.wing = 'beat'; e.landed = 0; e.lash = 0; e.lx = F.clamp(p.x + (p.x < e.x ? 1 : -1) * F.rnd(70, 110), 100, F.G.rw - 100); }
  if (tm < 40) { steer(e, F, e.lx, e.ceil + 192, 3 * sp, 0.24); F.face(e); return; }
  if (tm === 40) { F.anim(e, 'rear'); e.wing = 'Raise'; F.sfx('groan'); e.vx *= 0.2; e.vy = 0; const g = groundAt(F, e.x, e.y); e.mk = { x: e.x, y: g ?? e.fl, t: 0, life: 40 }; e.marks.push(e.mk); }
  if (tm < 40 + Math.round(30 / sp)) { F.face(e); e.y -= 0.3; return; }
  if (!e.landed) {
    F.anim(e, 'crouch'); e.wing = 'Fold'; e.vy = Math.min(9, (e.vy || 0) + 0.7); e.y += e.vy;
    const g = groundAt(F, e.x, e.y - 40);
    if (g !== null && e.y >= g) { e.y = g; e.landed = tm; e.vy = 0; F.anim(e, 'slam', true); F.shake(12); F.freeze(4); F.sfx('thud'); F.sfx('land');
      for (const d of [-1, 1]) e.waves.push({ x: e.x + d * 30, y: g, dir: d, t: 0 }); F.debris(e.x, g - 4, 10, ['#24223f', '#4c4f76', '#8f98b5']); }
    return;
  }
  const t = tm - e.landed, stay = Math.round(136 / sp);
  if (t === 16) F.anim(e, 'stand');
  // he is behind it: the tail comes up, quivers, and lashes low across the stones behind
  if (t > 16 && !e.lash && t < stay - 30 && F.dx(e) * e.face < 0 && Math.abs(F.dx(e)) < 190 && Math.abs(F.dy(e)) < 60) { e.lash = t; F.anim(e, 'coil'); F.sfx('groan'); }
  if (e.lash) {
    const l = t - e.lash; if (l < 22) { e.x += (l & 2 ? 1 : -1) * 0.5; return; }
    if (l === 22) { F.anim(e, 'lash', true); F.sfx('swingHeavy'); }
    if (l >= 22 && l < 34) zap(F, e.face > 0 ? e.x - 200 : e.x + 40, e.y - 34, 160, 34, st.atk, e.x);
    if (l === 40) F.anim(e, 'stand');
  }
  if (t > stay) { F.anim(e, 'crouch'); if (t > stay + 10) { e.landed = 0; e.lash = 0; e.vy = -4.4; e.wing = 'beat'; F.anim(e, 'hover'); F.sfx('jump'); go('drift'); e.dur = 30; } }
}

// ---------------------------------------------------------------- the Strafe: the whole wall-walk set alight
// It flies to the end of the wall-walk nearer him, comes down low and hangs there drawing breath, the fire showing in its
// throat and chest (the tell, at a man's reach). A blow in the blazing throat or chest chokes the fire back into it: it falls on
// the stones and lies winded, open. Left alone it climbs and flies the length of the wall-walk, wall to wall, pouring
// fire behind it on the stones: nowhere on them is safe but up on the battlements (the tower tops, the hoardings while
// they stand, the ledges over them), where it lifts its head
const STRAFE_TELL = 56;
function upAt(e, x) { const c = Math.floor(x / TT), L = e.lay; for (const [a, b] of L.towers.concat(L.hoard)) if (c >= a && c <= b) return true; return false; }
function strafe(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e), W = F.G.rw, tell = Math.round(STRAFE_TELL / sp);
  if (tm === 1) { e.side = p.x < W / 2 ? -1 : 1; e.sx = e.side < 0 ? 96 : W - 96; e.wing = 'beat'; F.anim(e, 'hover'); e.front = null; e.tt = 0; }
  const m0 = anchor(e, F, 'mouth'), low = e.fl - 74 - (m0[1] - e.y);   // the height at which its throat hangs at a man's reach
  if (!e.tt) { steer(e, F, e.sx, F.clamp(low, e.ceil + 120, e.fl - 10), 5.6 * sp, 0.34); e.face = Math.abs(e.vx) > 1 ? Math.sign(e.vx) : -e.side; if ((tm >= 30 && Math.abs(e.x - e.sx) < 30) || tm > 240) { e.tt = tm; F.anim(e, 'inhale', true); F.sfx('cast'); F.sfx('groan'); e.vx *= 0.2; e.vy = 0; } return; }
  const t0 = e.tt;
  if (tm < t0 + tell) {
    e.face = -e.side; e.x += F.clamp((e.sx - e.x) * 0.1, -2, 2); e.y += F.clamp((F.clamp(low, e.ceil + 120, e.fl - 10) - e.y) * 0.1, -2, 2);
    const m = anchor(e, F, 'mouth'); if (tm % 3 === 0) spark(e, m[0] + F.rnd(-4, 4), m[1] + F.rnd(-3, 6), F.rnd(-0.5, 0.5), -F.rnd(0.3, 1), 14);
    e.cue = [m[0], m[1] + 44, e.face]; e.cueSafe = true;
    // (the throat and the chest below it, where the fire shows)
    if (struck(e, F, [m[0] - 26, m[1] - 12, 52, 76], 'throat')) { e.cue = e.cueSafe = null; F.sfx('gore'); F.sfx('candle'); F.shake(10); F.freeze(6); burst(e, F, m[0], m[1], 12); e.tt = 0; go('grounded'); }
    return;
  }
  e.cue = e.cueSafe = null;
  if (tm === t0 + tell) { F.anim(e, 'breath2'); F.sfx('shot'); F.shake(4); e.vy = -2.4; e.front = e.side < 0 ? 24 : W - 24; }
  // the run: up over the battlements' heads, and along to the far wall
  const ty = F.clamp(e.fl - 150, e.ceil + 120, e.fl - 10), dir = -e.side;
  e.y += F.clamp(ty - e.y, -2.6, 2.6); e.vx = dir * 5 * sp; e.x += e.vx; e.face = dir; e.wing = 'beat';
  const reach = e.x + dir * 30;   // the fire lands a little ahead of its body
  while (e.front !== null && (dir > 0 ? e.front < reach && e.front < W - 24 : e.front > reach && e.front > 24)) {
    const x = e.front, g = F.floorAt(x, e.fl - 8, e.fl + 8, false);
    if (g !== null && !F.solid(x, e.fl - 8)) { let dup = false; for (const f of e.fires) if (Math.abs(f.x - x) < 14 && f.y === g) { f.t = Math.min(f.t, 20); dup = true; } if (!dup) e.fires.push({ x, y: g, t: 0, life: e.ph === 2 ? 150 : 110, ph: e.fires.length & 3 }); }
    if (!upAt(e, x) && (x >> 4) % 2 === 0) { const m = anchor(e, F, 'mouth'); F.shoot(e, { x: m[0], y: m[1], vx: (x - m[0]) / 14, vy: (e.fl - m[1]) / 14, r: 6, dmg: Math.ceil(st.atk * 0.8), life: 16, ghost: true, frames: ['puff0_0', 'puff1_0', 'puff2_1', 'puff2_0', 'puff1_1'], dur: 4, glow: 22, think: (s, F) => { if (F.solid(s.x, s.y - 4) || s.y > e.fl - 6) s.dead = true; } }); }
    e.front += dir * 20;
  }
  if (tm % 6 === 0) F.sfx(tm % 12 ? 'swing' : 'candle');
  if ((dir > 0 ? e.x >= W - 90 : e.x <= 90) || tm > t0 + tell + 400) { F.anim(e, 'fly'); e.vy = -2; e.tt = 0; go('drift'); e.dur = 46; }
}
// choked: it drops onto the stones, lies winded on its side, and rises again
function grounded(e, F, tm, go, sp) {
  if (tm === 1) { F.anim(e, 'fall'); e.wing = 'Drape'; e.vx *= 0.2; e.vy = 0; }
  if (!e.gdown) { e.vy = Math.min(7, e.vy + 0.5); e.y += e.vy; const g = groundAt(F, e.x, e.y - 30);
    if (g !== null && e.y >= g) { e.y = g; e.gdown = tm; F.anim(e, 'crash', true); e.wing = 'Spill'; F.shake(12); F.freeze(4); F.sfx('thud'); F.debris(e.x, e.y - 6, 12, ['#17152a', '#353558', '#6a7095', '#2f5a44']); for (let k = -2; k <= 2; k++) smoke(e, F, e.x + k * 26, e.y - 10, k & 1 ? 2 : 1); }
    if (tm < 60) return; e.gdown = tm; e.y = Math.min(e.y, e.fl); }
  const t = tm - e.gdown;
  if (t % 10 === 0) smoke(e, F, e.x + e.face * 40, e.y - 30, 1);
  if (t > 90) { e.gdown = 0; F.anim(e, 'stand'); e.wing = 'beat'; e.vy = -4.4; F.anim(e, 'hover'); F.sfx('jump'); go('drift'); e.dur = 30; }
}

// ---------------------------------------------------------------- the Rain (second phase): fireballs up into the night and down on marks
function rain(e, F, tm, go, sp) {
  const p = F.p, st = F.st(e), n = 6;
  if (tm === 1) { F.anim(e, 'hover'); e.wing = 'beat'; e.side = p.x < e.x ? 1 : -1; }
  if (tm < 40) { steer(e, F, F.clamp(p.x + e.side * 150, 90, F.G.rw - 90), e.ceil + 190, 3 * sp, 0.24); F.face(e); return; }
  if (tm === 40) { F.anim(e, 'screech', true); F.sfx('rise'); e.vx = e.vy = 0;
    e.drops = []; for (let i = 0; i < n; i++) { const x = F.clamp(p.x + (i - (n - 1) / 2) * 44 + F.rnd(-10, 10), 80, F.G.rw - 80), g = groundAt(F, x, p.y - 60); if (g !== null) { e.drops.push({ x, y: g }); e.marks.push({ x, y: g, t: 0, life: 130 }); } } }
  const k = tm - 52;
  if (k >= 0 && k % 9 === 0 && k / 9 < e.drops.length) {
    const d = e.drops[k / 9], m = anchor(e, F, 'mouth'), T = 62 - k / 3, g = 0.2, vx = (d.x - m[0]) / T, vy = (d.y - m[1] - 0.5 * g * T * T) / T;
    F.sfx('shot'); const s = F.shoot(e, { x: m[0], y: m[1], vx, vy, g, r: 6, dmg: st.atk, life: 200, ghost: true, glow: 18, parry: true, frames: ['fb0_0'], dur: 99,
      think: (s, F) => { s.frames[0] = FB[dirIndex(s.vx, s.vy, 16)][(s.t >> 2) & 1]; if (s.vy > 0 && s.y >= s.ty) { s.dead = true; fire(e, F, s.x, s.ty); burst(e, F, s.x, s.ty - 6, 6); F.sfx('candle'); } } });
    s.ty = d.y;
  }
  if (k > 9 * n + 50) { go('drift'); e.dur = 40; }
}
