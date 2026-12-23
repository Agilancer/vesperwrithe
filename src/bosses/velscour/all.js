// The fifth: VELSCOUR, ENTIRELY. He has grown through his own hall. His chin is on the dais and his crown is a ring of towers,
// his shoulders are hills with towns on them, there are faces all over him and all of them are his; and in the pulpit of the
// crown, no bigger than he ever was, stands the man himself, conducting. Whatever the great face does, he has just told it to.
//   the Slam     a hand goes up like a tower and falls on one of three places: be out of its shadow. It lies there: strike it
//   the Rake     an open hand comes down at the hall's end and is drawn in along the floor: jump it
//   the Furnace  the eyes look to one side, and the mouth opens, and that side of the hall is on fire: be on the other, up on a
//                ledge, or right in under his chin
//   the Chorus   the faces speak: words of fire come at you, ME, MINE, MORE and BOW. Cut them down, or be elsewhere
//   the Breath   he breathes in, all of him. The throat is open: run in and strike it, and be out before the teeth shut
// Half gone: both hands together, and they no longer wait for one another.
import { go, seq, zap, pick, low, raise, standing, crackGlass, chips, dust, fx, gust, motes, clip, share, inside, A1, MAN, NIGHT } from './kit.js';
const { abs, sign, max, min, round, floor, sin, cos, PI } = Math;
const A = 'boss_spire_all', REACH = [230, 300, 366], TOP = 736;
// the small faces of him, that talk: [x, y, which, flipped]
const MINI = [[-236, -96, 0], [-168, -58, 1], [-304, -40, 2], [-122, -14, 3], [240, -104, 2, 1], [176, -62, 0, 1], [300, -34, 1, 1], [128, -12, 3, 1], [-344, -8, 1], [350, -6, 0, 1], [-196, -138, 3], [206, -146, 1, 1]];
// he gives every blow its beat before it falls: up, and down on it
const cue = (e, k, a) => { e.cond = ['conduct', k]; if (a) e.condF = a < 0; };
const LIFT = (t) => (t < 5 ? ['lift', 0] : t < 9 ? ['lift', 1] : t < 14 ? ['up', 0] : t < 18 ? ['lift', 2] : ['up', 1]);   // a hand like that does not leap: it is got up
const WORD = ['w_me', 'w_mine', 'w_more', 'w_bow'], WW = [15, 24, 26, 20];

export const all = {
  name: 'Velscour, Entirely', atlas: A, share: 0.28, tall: 520, base: TOP,
  enter(e, F) { e.x = e.m; e.y = TOP; e.face = 1; e.oy = 0; e.hide = false; e.last = ''; e.n5 = 0; e.arm = {}; e.lookX = 0; go(e, 'rest'); e.rest = 40; pose(e, F); },
  scene(e, F) { e.arm = e.arm || {}; e.y = TOP; e.fist = null; pose(e, F); if (e.jaw > 3) { e.fc = e.jaw > 6 ? 2 : 1; e.cry = 1; } },
  swell(e, t) { pose(e); e.fc = 5; void t; },
  felled(e, t) { pose(e); e.fc = t < 40 ? 6 : 7; e.cond = ['conduct_oh', min(3, floor(t / 10))]; for (const s of [-1, 1]) e.arm[s] = ['flat', 4]; },
  open: (e) => (e.st === 'breath' && e.throat ? [e.m, e.fl - 30] : e.fistOn && e.fist ? [e.fist[0] + 46, e.fl - 30] : null),
  rate: (e) => (e.fistOn ? 1 : e.st === 'breath' && e.throat ? 1.6 : e.st === 'furnace' ? 0.7 : 0.5),
  think(e, F, tm) {
    const p = F.p, dx = p.x - e.m, s = dx < 0 ? -1 : 1, hurt = low(e), rest = (n) => { go(e, 'rest'); e.rest = hurt ? n * 0.55 : n; }; pose(e, F); e.fistOn = false; e.fist = null; e.throat = false; e.cry = 0;
    const slam = (a, k, t, u, lie, st) => {   // one hand, up and down: a the side, k where, t its own clock
      const x = e.m + a * REACH[k]; cue(e, t < 10 ? 7 : t < u - 5 ? (t >> 3) & 1 : t < u ? 2 : t < u + 26 ? 3 : 4, a); if (t < u) { e.arm[a] = LIFT(t); if (t === u - 18) { F.rune(x, e.fl, 18, { w: 88 }); F.telegraph(e, 'heavy', 18, { hold: false, ring: false }); } return false; }
      const q = t - u; e.arm[a] = q < 4 ? ['fall', k] : q < lie ? ['at', k] : ['lift', q < lie + 6 ? 1 : 0]; if (q === 0) { F.sfx('slam'); F.shake(14); F.freeze(3); fx(e, 'ruin', x, e.fl, { s: 2 }); dust(e, x + 30, e.fl, false); dust(e, x - 30, e.fl); chips(e, F, x, e.fl - 4, 10, 7, 'lump'); for (const g of standing(e)) if (abs(g.x - x) < 56) crackGlass(e, F, g); }
      if (q < 4) zap(e, F, [x - 44, e.fl - 96, 88, 96], 0.5, x - a); if (q < lie && abs(p.x - x) < 130) { e.fistOn = true; e.fist = [x - 46, e.fl - 90, 92, 90]; } if (q === lie && st) raise(e, F, x, 'a', { warn: 6, life: 480, most: 4 }); return q >= lie + 12; };
    switch (e.st) {
      case 'rest': if (tm > e.rest) { e.n5++; const k = e.n5 === 4 || (e.n5 > 5 && e.n5 % 5 === 4) ? 'breath' : pick(e, abs(dx) < 110 ? ['chorus', 'slam', 'rake'] : ['slam', 'rake', 'furnace', 'chorus']); e.last = k; e.sd = s; e.left = hurt ? 2 : 1; e.k0 = 0; go(e, k); } break;
      case 'slam': { const u = hurt ? 44 : 54, near = () => { let b = 0; REACH.forEach((r, i) => { if (abs(r - abs(p.x - e.m)) < abs(REACH[b] - abs(p.x - e.m))) b = i; }); return b; }; if (tm < u - 18) e.k0 = near(); e.fc = tm > 14 && tm < u ? 3 : 0; if (tm === 2) F.sfx('swing');
        if (slam(e.sd, e.k0, tm, u, hurt ? 46 : 60, true)) { if (e.left-- > 1) { e.sd = p.x < e.m ? -1 : 1; go(e, 'slam'); } else rest(24); } break; }
      case 'rake': { const a = e.sd, u = 40; if (tm === 1) F.sfx('swing'); cue(e, tm < u ? (tm < 12 ? 6 : 7) : tm < u + 24 ? 5 : 4, a); if (tm < u) { e.arm[a] = tm < 5 ? ['lift', 0] : tm < 9 ? ['lift', 1] : ['flat', 0]; e.fc = 3; if (tm === u - 16) { F.telegraph(e, 'glint', 16, { hold: false, ring: false }); F.rune(e.m + a * 322, e.fl, 16, { w: 124 }); } }
        else { const q = tm - u, f = q < 9 ? 1 : 2; e.arm[a] = ['flat', f === 2 && q > 15 ? 3 : f]; if (q > (hurt ? 44 : 60)) e.arm[a] = ['flat', 4]; const x = e.m + a * (f === 1 ? 322 : 214); if (q === 0 || q === 9) { F.sfx('swingHeavy'); F.shake(6); dust(e, x, e.fl); chips(e, F, x + a * 40, e.fl - 4, 5, 5, 'lump'); } if (q < 18) { zap(e, F, [x - 62, e.fl - 40, 124, 40], 0.48, x + a * 60); for (const g of standing(e)) if (abs(g.x - x) < 70) crackGlass(e, F, g); } else if (q < 58) { e.fistOn = abs(p.x - x) < 150; e.fist = [x - 60, e.fl - 60, 120, 60]; } if (q > (hurt ? 50 : 66)) { if (e.left-- > 1) { e.sd = -a; go(e, 'rake'); } else rest(22); } } break; }
      case 'furnace': { const a = e.sd, on = 56, n = hurt ? 100 : 84; e.lookX = a; cue(e, tm < on ? [4, 6][(tm >> 2) & 1] : 5, a); if (tm < on) { e.fc = tm < 6 ? 0 : tm < 26 ? 8 : 9; if (tm === 6) F.sfx('groan'); if (tm === on - 22) F.telegraph(e, 'heavy', 22, { hold: false, ring: false }); if (tm > 14 && tm % 5 === 0) fx(e, 'spit', e.m + F.rnd(-22, 22), TOP - 16, { life: 14 }); if (tm === 20) for (let i = 0; i < 5; i++) F.rune(e.m + a * (170 + i * 104), e.fl, on - 20, { w: 26 }); }
        else if (tm < on + n) { e.fc = 4; const q = tm - on, L = min(620, q * 13), x0 = e.m + a * 22, y0 = TOP - 26; if (q % 9 === 0) { F.sfx('fire'); F.shake(3); }
          if (q < n - 14) for (let i = 0; i < 4; i++) fx(e, 'puff', x0 + a * F.rnd(0, 14), y0 + F.rnd(-6, 8), { vx: a * F.rnd(9, 15), vy: F.rnd(0.4, 2.6), life: 44, n: (tm + i * 3) & 7, roll: 17 + ((tm * 5 + i * 11) % 34) }); if (q % 3 === 0 && L > 150) fx(e, 'spit', e.m + a * F.rnd(130, L), e.fl, { life: 26 }); if (L > 110) zap(e, F, a > 0 ? [e.m + 104, e.fl - 52, L - 104, 52] : [e.m - L, e.fl - 52, L - 104, 52], 0.46, e.m); }
        else { e.fc = 1; if (tm > on + n + 26) { if (hurt && e.left-- > 1) { e.sd = -a; go(e, 'furnace'); e.tm = 14; } else rest(16); } } break; }
      case 'chorus': { e.cry = tm > 20 && tm < 150 ? 1 : 0; e.fc = tm > 20 && tm < 150 ? 1 + ((tm >> 3) & 1) : 0; const gap = hurt ? 24 : 32; if (tm === 8) F.sfx('groan');
        if (tm >= 34 && tm < 150 && (tm - 34) % gap === 0) { const i = ((tm - 34) / gap) | 0, side = i & 1 ? 1 : -1, m = MINI[(i * 5 + (side > 0 ? 4 : 0)) % MINI.length], w = (i + e.n5) & 3, x = e.m + m[0] * 0.98, y = TOP + m[1], a = Math.atan2(p.y - 28 - y, p.x - x), v = 2; F.sfx('cast'); fx(e, 'vpuff', x, y);
          F.shoot(e, { x, y, vx: cos(a) * v, vy: sin(a) * v, r: 9, dmg: share(e, F, 0.3), life: 330, ghost: true, parry: true, atlas: A1, frames: [0, 1, 2, 1].map((j) => WORD[w] + j), dur: 5, home: 0.012, draw: null, onEnd: (q) => { fx(e, 'burst', q.x, q.y, { life: 14 }); motes(e, F, q.x, q.y, 4, WW[w]); } }); }
        if (tm > 184) rest(14); break; }
      case 'breath': {   // the throat stands open
        const on = 30, n = hurt ? 96 : 116; cue(e, tm < on ? 1 : [6, 4, 3][(tm >> 3) % 3]); if (tm < on) { e.fc = 3; if (tm > 6 && tm % 4 === 0) gust(e, F, e.m, TOP - 14, { r0: 150, r1: 390, level: 1 }); if (tm === 6) F.telegraph(e, 'heavy', 24, { hold: false, ring: false }); if (tm === 4) F.sfx('groan'); break; }
        const q = tm - on; if (q < n) { e.throat = true; e.fc = 5; if (q % 12 === 0) { F.sfx('cast'); F.shake(2); } if (abs(dx) > 34 && !p.dead && p.state !== 'hurt') { const v = 0.9; if (p.onGround) F.nudge(p, -s * v); else if (!F.wallAt(p.x - s * v, p.y, 6, 40)) p.x -= s * v; }
          if (tm % 3 === 0) gust(e, F, e.m, TOP - 14, { r0: 150, r1: 390, level: 1 }); if (q > n - 30) { e.fc = (q >> 1) & 1 ? 5 : 2; if (q === n - 30) { F.telegraph(e, 'glint', 24, { hold: false, ring: false }); F.rune(e.m, TOP, 30, { w: 80 }); } } }
        else { e.fc = 0; if (q === n) { F.sfx('clang'); F.sfx('slam'); F.shake(14); chips(e, F, e.m, TOP - 30, 10, 6); } if (q < n + 5) zap(e, F, [e.m - 84, TOP - 80, 168, 80 + 32], 0.6, e.m); if (q > n + 24) rest(18); } break; }
    }
    // in his rage the hand that is idle does not stay idle
    if (hurt && !p.dead && (e.st === 'chorus' || e.st === 'furnace')) { if (e.st2 === undefined || e.st2 <= 0) { e.st2 = 1; e.s2 = s; } } else if (e.st2 > 0 && e.st2 < 30) e.st2 = 0;
    if (e.st2 > 0) { e.st2++; const u = 60; if (e.st2 < u - 18) { let b = 0; REACH.forEach((r, i) => { if (abs(r - abs(dx)) < abs(REACH[b] - abs(dx))) b = i; }); e.k2 = b; } if (slam(e.s2, e.k2 || 0, e.st2, u, 44, false)) e.st2 = 0; }
    e.box = e.fistOn && e.fist ? e.fist : [e.m - 78, TOP - 214, 156, 214]; if (e.throat && inside(F, [e.m - 100, TOP - 90, 200, 124])) e.box = [e.m - 56, TOP - 64, 112, 64];
  },
  draw(e, B, F, tint) {
    const D = e.down; if (D) { const c = B.ctx; c.save(); c.beginPath(); c.rect(-8, -8, 4000, round(e.fl) - B.oy + 8); c.clip(); }   // (coming down: whatever goes under the floor's line is gone)
    const C = (n) => clip(e, F, n, A), at = (n, i, dy = 0, flip = false) => B.pose(C(n), i, e.m, TOP + round(dy), flip, tint, A), br = [0, 0, 1, 1, 1, 0][(e.t >> 4) % 6], t = e.t, fy = (e.fc === 0 || e.fc === 3 ? br : 0) + (e.quake ? (t & 2) - 1 : 0);
    const all1 = () => {
      at('back', D && D.dark ? 1 : 0); at('horns', D && D.horns > 8 ? (D.horns > 46 ? 2 : 1) : 0, D ? D.horns + fy : fy); MINI.forEach(([x, y, w, f], i) => { if (D && i < D.mini) return; const open = e.cry ? ((t >> 2) + i * 3) % 5 < 3 : ((t >> 3) + i * 7) % 37 < 2; B.pose(C('m' + w), open || (D && i === D.mini) ? 1 : 0, e.m + x, TOP + y, !!f, tint, A); });
      for (const s of [1, -1]) { const q = e.arm[s] || ['rest', 0]; at(q[0], q[1], D ? D[s < 0 ? 'l' : 'r'] : 0, s < 0); }
      at('face', e.fc || 0, fy); gaze(e, B, F, fy, tint); at('crown', D ? D.hat : 0, D ? D.crown + fy : fy); };
    if (D && D.slabs) SLABS.forEach((k) => { const [dx, dy] = D.slabs[k]; if (dy > 480) return; const c = B.ctx; c.save(); c.translate(round(dx), round(dy)); c.beginPath(); const L = CRACK[k], Q = CRACK[k + 1], X = e.m - B.ox, Y = TOP - TALL - B.oy, n = L.length; for (let j = 0; j < n; j++) { const x = X + (k ? L[j] : -540); c.lineTo(x, Y + j * ROW); c.lineTo(x, Y + (j + 1) * ROW); } for (let j = n - 1; j >= 0; j--) { const x = X + (k < 8 ? Q[j] : 540); c.lineTo(x, Y + (j + 1) * ROW); c.lineTo(x, Y + j * ROW); } c.clip(); all1(); c.restore(); }); else all1();
    if (D) B.ctx.restore();
    if (e.tops) tops(e, B, F, fy, tint);
    if (!e.noMan) { const c = clip(e, F, e.cond[0], MAN, 'velscour'); if (c) B.put(c.frames[min(c.frames.length - 1, e.cond[1])], e.m, TOP - 244 + fy, e.condF, null, MAN); }
  },
  head: (e) => [e.m, TOP - 270],
};
// at rest: he breathes, his hands are planted, his eyes are on you, the little man beats time
export const tops = (e, B, F, fy = 0, tint = null) => { const c = clip(e, F, 'top', A); if (c) for (const q of e.tops) B.pose(c, q.f, q.x, q.y + (q.up ? fy : 0), q.s < 0, tint, A); };   // (the towers of his crown, on it and off it)
export const FACES = MINI;
// when he comes down he comes down in slabs, the outermost first: the ragged line between slab k and the one before it, row j
const SLABS = [0, 8, 1, 7, 2, 6, 3, 5, 4], TALL = 480, ROW = 4,
  h01 = (a, b) => { const q = Math.sin(a * 91.7 + b * 37.3) * 4375.5; return q - floor(q); },
  // (a crack: it runs from knee to knee, a long one and then a short one back, and is rough all the way)
  CRACK = Array.from({ length: 10 }, (_, k) => { const R = []; let x = 0, to = 0, n = 0; for (let j = 0; j * ROW < TALL + 48; j++) { if (n-- <= 0) { n = 3 + floor(h01(k, j) * 7); to = (h01(j, k + 3) - 0.5) * 46; } x += (to - x) * 0.34; R.push(k * 100 - 450 + round(x + (h01(k + 9, j) - 0.5) * 5)); } return R; });
// his eyes follow you; before the Furnace they go to the side he means, and stay there. (a slit: half its height, column by column)
const SLIT = [4, 7, 9, 7, 4];
function gaze(e, B, F, dy, tint) {
  if (tint || (e.fc > 5 && e.fc !== 8 && e.fc !== 9) || !F.p) return; const lock = e.st === 'furnace' ? e.sd * 11 : null, to = lock ?? max(-9, min(9, (F.p.x - e.m) / 34)), dn = lock === null ? max(-3, min(4, (F.p.y - 30 - (TOP - 125)) / 26)) : 2;
  e.gx = (e.gx ?? 0) + (to - (e.gx ?? 0)) * (lock === null ? 0.12 : 0.3); e.gy = (e.gy ?? 0) + (dn - (e.gy ?? 0)) * 0.12;
  for (const s of [-1, 1]) SLIT.forEach((h, i) => B.rect(e.m + s * 32 + round(e.gx) + i - 2, TOP - 125 + dy + round(e.gy) - h, 1, h * 2, i === 0 || i === 4 ? '#7a2310' : NIGHT));
}
function pose(e, F) { const t = e.t; e.fc = 0; for (const s of [1, -1]) e.arm[s] = ['rest', 0]; e.cond = ['conduct', (t / 6 | 0) % 8]; if (F) { e.lookX = F.p.x < e.m ? -1 : 1; e.condF = e.lookX < 0; } }
void seq; void sign; void round; void max;
