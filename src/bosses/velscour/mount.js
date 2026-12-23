// The third: VELSCOUR THE LARGER STILL. He has sat down in the middle of his hall and does not mean to get up. Six arms, a cup
// of wine in one of them, a mouth across his belly with a night in it; and, if you look, his own two boots, no bigger than they
// ever were, which do not reach the floor. He faces you.
//   the Hammer   a high arm goes up and follows you, a mark lights where it will come down (there are four such places a side,
//                none of them under his belly), and it comes down, and lies there: strike it. A stand of black glass comes up by it
//   the Slap     a middle hand comes across at the height of your chest: duck
//   the Sweep    a low arm is laid out along the floor to its whole length, and dragged in over it: jump
//   the Cup      stand too far off for any of that and he drains his wine, looks at you, and throws the cup: be out of its mark
//   the Gulp     the belly opens and breathes in, and you go with it. The black glass shivers where it stands: strike a stand
//                and it comes loose, and goes down his throat instead of you. He chokes on it, a long time, wide open. Go down
//                it yourself and he bites, and spits you out
import { go, seq, zap, pick, low, raise, standing, chips, dust, fx, gust, motes, clip, inside } from './kit.js';
const { abs, sign, max, min, round, floor, sin } = Math;
const A = 'boss_spire_still', REACH = [128, 170, 212, 250], SLAP = [[0, 12], [1, 26], [2, 6], [3, 13], [4, 5], [5, 5]], SWEEP = [[0, 12], [1, 26], [2, 3], [3, 3], [4, 15], [5, 7]];
// he puts his weight into it: drawn up and away from the side he means, then down on it. s: that side; u: 0 gathering, 1 on it
const heave = (e, s, u) => { e.bd = ['heave', u]; e.hd[2] = u ? s * 8 : s * -7; e.hd[3] = u ? 6 : -3; if (e.hd[0] !== 'h2') e.hd[0] = 'h1'; e.hf = s < 0; };

export const mount = {
  name: 'Velscour, the Larger Still', atlas: A, share: 0.2, tall: 290,
  enter(e, F) { e.x = e.m; e.y = e.fl; e.face = 1; e.oy = 0; e.hide = false; e.last = ''; e.n3 = 0; e.arm = {}; e.cups = []; e.dry = 0; go(e, 'rest'); e.rest = 34; e.fist = null; e.pull = 0; pose(e, F); for (const s of [-1, 1]) raise(e, F, e.m + s * 296, 'b', { warn: 20, life: 3000, most: 6 }); },
  scene(e, F) { e.arm = e.arm || {}; e.y = e.fl; e.fist = null; pose(e, F); if (e.jaw > 3) e.hd[1] = 1; },
  swell(e, t) { pose(e); for (const s of [-1, 1]) for (const k of [0, 1, 2]) e.arm[s * (k + 1)] = ['aout', k]; e.bd = ['choke', (t >> 2) & 1]; e.hd = ['hhurt', 0]; },
  felled(e, t) { mount.swell(e, t); },
  open: (e) => (e.st === 'choke' ? [e.m, e.fl - 60] : e.fistOn && e.fist ? [e.fist[0] + 38, e.fl - 30] : null),
  rate: (e) => (e.st === 'choke' ? 1.6 : e.fistOn ? 1 : 0.4),
  think(e, F, tm) {
    const p = F.p, dx = p.x - e.m, s = dx < 0 ? -1 : 1, rest = (n) => { go(e, 'rest'); e.rest = low(e) ? n * 0.6 : n; }; pose(e, F); e.fistOn = false; e.onGlass = null;
    switch (e.st) {
      case 'rest': if (tm > e.rest) { e.n3++; const k = e.n3 === 3 || (e.n3 > 4 && e.n3 % 4 === 0) ? 'gulp' : abs(dx) > 284 ? 'toss' : abs(dx) < 96 ? pick(e, ['sweep', 'slap', 'hammer']) : pick(e, ['hammer', 'slap', 'hammer', 'sweep']); e.last = k; e.sd = s; e.left = k === 'hammer' ? (low(e) ? 3 : 2) : k === 'toss' && low(e) ? 2 : 1; go(e, k); if (k === 'gulp') F.sfx('groan'); } break;
      case 'hammer': {   // up, over him; the mark; down; it lies
        const u = low(e) ? 34 : 44, a = e.sd; if (tm === 1) { e.at0 = 2; F.sfx('swing'); }
        if (tm < u - 14) { let b = 0; REACH.forEach((r, i) => { if (abs(r - abs(dx)) < abs(REACH[b] - abs(dx))) b = i; }); e.at0 = b; }
        const fx0 = e.m + a * REACH[e.at0]; if (tm === u - 14) { F.rune(fx0, e.fl, 14, { w: 72 }); F.telegraph(e, 'heavy', 14, { hold: false, ring: false }); }
        if (tm < u) { e.arm[a] = ['a0up', tm < 9 ? 0 : tm < 19 ? 1 : 2]; if (tm > 8) heave(e, a, 0); }
        else { const q = tm - u, lie = low(e) ? 40 : 54; e.arm[a] = q < 4 ? ['a0fall', e.at0] : q < lie ? ['a0at', e.at0] : ['a0back', e.at0]; if (q < 12) heave(e, a, 1); if (q === 0) { F.sfx('slam'); F.shake(11); F.freeze(3); fx(e, 'ruin', fx0, e.fl, { s: 1 }); dust(e, fx0, e.fl); chips(e, F, fx0, e.fl - 4, 8, 6, 'lump'); }
          if (q < 4) zap(e, F, [fx0 - 36, e.fl - 76, 72, 76], 0.52, fx0 - a); if (q < lie) { e.fistOn = abs(p.x - fx0) < 96; e.fist = [fx0 - 38, e.fl - 80, 76, 80]; } else e.fist = null;
          if (q === 8 && standing(e).length < 5) { const o = fx0 + a * (e.at0 > 1 ? -84 : 84), g = o + a * 0; raise(e, F, g, 'b', { warn: 34, life: 1500, most: 6, dmg: 0.24, keep: 1 }); }
          if (q >= lie + 8) { if (--e.left > 0) { e.sd = low(e) ? -a : s; go(e, 'hammer'); } else rest(26); } } break; }
      case 'slap': { const [f, q, end] = seq(SLAP, tm - 1), a = e.sd; e.arm[a * 2] = ['a1slap', f]; if (f < 4) heave(e, a, f < 2 ? 0 : 1); if (f === 1 && q === 2) F.telegraph(e, 'glint', 6, { hold: false, ring: false }); if (f === 2) { if (q === 0) { F.sfx('swingHeavy'); F.shake(3); } zap(e, F, a > 0 ? [e.m + 20, e.fl - 92, 236, 48] : [e.m - 256, e.fl - 92, 236, 48], 0.46, e.m); } if (end) { if (low(e) && e.left === 1) { e.left = 0; go(e, 'sweep'); } else rest(22); } break; }
      case 'sweep': { const [f, q, end] = seq(SWEEP, tm - 1), a = e.sd; e.arm[a * 3] = ['a2sweep', f]; if (f < 5) heave(e, a, f < 2 ? 0 : 1); if (f === 1 && q === 2) F.telegraph(e, 'glint', 6, { hold: false, ring: false }); if (f === 2 || f === 3) { if (f === 2 && q === 0) { F.sfx('swingHeavy'); dust(e, e.m + a * 250, e.fl); } if (f === 3 && q === 0) dust(e, e.m + a * 150, e.fl); const n = f === 2 ? 140 : 84, w = 276 - n; zap(e, F, [a > 0 ? e.m + n : e.m - 276, e.fl - 34, w, 32], 0.46, e.m + a * 300); } if (end) { if (low(e) && e.left === 1) { e.left = 0; go(e, 'slap'); } else rest(22); } break; }
      case 'toss': { const a = e.sd, u = e.left < 2 && low(e) && e.again ? 30 : 56; if (tm === 1) e.sip = 0;   // he drains it, and then it is yours; in the second half there is another where that came from
        e.arm[a * 2] = tm < u - 30 ? ['a1sip', tm < 8 ? 0 : 1] : tm < u ? ['a1toss', tm < u - 18 ? 0 : 1] : ['a1toss', tm < u + 5 ? 2 : 3]; if (tm > u - 24) heave(e, a, tm < u ? 0 : 1); if (tm === u - 14) F.telegraph(e, 'glint', 12, { hold: false, ring: false });
        if (tm === u) { const x = e.m + a * 214, y = e.fl - 170, n = 40, X = F.clamp(p.x, 40, F.G.rw - 40), fl = F.floorAt(X, p.y - 8, e.fl + 6, true) ?? e.fl, g = 0.42; F.sfx('swingHeavy'); F.rune(X, fl, n, { w: 72 }); fx(e, 'cup', x, y, { vx: (X - x) / n, vy: (fl - 8 - y) / n - g * n / 2, g, fall: 1, life: 130 }); e.cups.push({ x: X, y: fl, t: n }); e.dry = 90; }
        if (tm > u + 24) { if (--e.left > 0) { e.again = 1; e.sd = s; go(e, 'toss'); } else { e.again = 0; rest(20); } } break; }
      case 'gulp': {   // the belly breathes in
        e.hd = ['hsuck', (tm >> 3) & 1]; e.bd = ['gape', tm < 14 ? 0 : tm < 26 ? 1 : 2 + ((tm >> 2) & 1)]; const live = tm > 30 && tm < 190, mx = e.m, my = e.fl - 84;
        if (tm === 14) F.telegraph(e, 'heavy', 18, { hold: false, ring: false }); if (tm < 30 || tm > 190) { if (tm > 206) { for (const g of e.glass) g.hot = g.shake = 0; rest(20); } break; }
        e.pull = 1; if (tm % 12 === 0) { F.sfx('cast'); F.shake(2); } for (const g of standing(e)) { g.hot = 1; g.shake = 1; }
        e.onGlass = (g) => { if (g.loose) return; g.loose = 0.5; F.sfx('clank'); F.shake(4); chips(e, F, g.x, g.y - 8, 5, 3, 'lump'); };
        for (const g of standing(e)) if (g.loose) { g.loose = min(9, g.loose + 0.35); g.x += sign(mx - g.x) * g.loose; g.y = e.fl - max(0, 60 - abs(g.x - mx)) * 0.9; if (tm % 3 === 0) motes(e, F, g.x, g.y - 20, 1); if (abs(g.x - mx) < 34) { g.st = 'break'; for (const q of e.glass) q.hot = q.shake = 0; go(e, 'choke'); F.sfx('clang'); F.shake(12); F.freeze(6); chips(e, F, mx, my, 10, 5); e.hp = max(2, e.hp - round(e.hpMax * 0.05)); break; } }
        if (e.st !== 'gulp') break; if (live && !p.dead && p.state !== 'hurt') { const v = 0.75 + 0.75 * max(0, 1 - abs(dx) / 420); if (p.onGround) F.nudge(p, -s * v); else if (!F.wallAt(p.x - s * v, p.y, 6, 40)) p.x -= s * v; }
        if (tm % 3 === 0) gust(e, F, mx, my + 22);
        if (inside(F, [mx - 30, e.fl - 150, 60, 150]) && p.inv <= 0) { e.bd = ['gape', 0]; if (zap(e, F, [mx - 40, e.fl - 160, 80, 160], 0.66, mx - s)) { F.sfx('slam'); F.shake(10); for (const g of e.glass) g.hot = g.shake = 0; rest(40); } } break; }
      case 'choke': e.bd = ['choke', (tm >> 3) & 1]; e.hd = ['hchoke', (tm >> 3) & 1]; for (const a of [-1, 1]) for (const k of [0, 1, 2]) e.arm[a * (k + 1)] = k === 2 && (tm >> 4) % 3 ? ['a2', 0] : ['aout', k]; if (tm % 26 === 0) { F.sfx('groan'); chips(e, F, e.m, e.fl - 90, 4, 5); F.shake(4); } if (tm > (low(e) ? 130 : 156)) { chips(e, F, e.m, e.fl - 90, 12, 8); rest(24); } break;
    }
    e.cups = e.cups || []; for (const c of e.cups) { c.t--; if (c.t < 0) { if (c.t > -5) zap(e, F, [c.x - 34, c.y - 46, 68, 46], 0.46, c.x + (c.x < e.m ? 20 : -20)); if (c.t === -1) { F.sfx('clang'); F.shake(6); dust(e, c.x, c.y); fx(e, 'burst', c.x, c.y - 16, { life: 16 }); motes(e, F, c.x, c.y - 14, 10, 22); for (const q of [-24, -8, 9, 25]) fx(e, 'lick', c.x + q, c.y, { life: 26 + abs(q) % 9 }); } } } e.cups = e.cups.filter((c) => c.t > -6); if (e.dry > 0) e.dry--;
    if (e.st !== 'gulp') e.pull = 0; const bx = [e.m - 88, e.fl - 156, 176, 156]; e.box = e.fistOn && e.fist ? e.fist : bx; if (e.st !== 'hammer') e.fist = null;
    // he has hurt you: he drinks to it
    if (F.G.save.hp < e.php && e.st === 'rest') e.sip = 40; e.php = F.G.save.hp; if (e.sip > 0) { e.sip--; e.arm[2] = ['a1sip', e.sip > 30 || e.sip < 8 ? 0 : 1]; }
  },
  draw(e, B, F, tint) {
    const C = (n) => clip(e, F, n, A), at = ([n, i, dx = 0, dy = 0], flip) => B.pose(C(n), i, e.m + dx, e.y + dy, flip, tint, A), arm = (s, k) => e.arm[s * k] && at(e.arm[s * k], s < 0);
    B.put('shade3', e.m, e.y); const low = e.st === 'sweep' && e.arm[e.sd * 3] && e.arm[e.sd * 3][1] > 0 ? e.sd : 0; for (const s of [1, -1]) if (s !== low) arm(s, 3); at(e.bd, false); if (e.pull) hole(e, B);
    at(e.hd, e.hf); for (const k of [1, 2]) for (const s of [1, -1]) arm(s, k); if (low) arm(low, 3);   // (the low arm sweeps in front of him)
  },
  head: (e) => [e.m, e.y - 250],
};
// what he does when he is doing nothing: he breathes, his head follows you, his hands go about their business
function pose(e, F) {
  const t = e.t, br = seq([[0, 12], [1, 10], [2, 14], [3, 10]], t % 46)[0], dx = F ? F.p.x - e.m : 0, d = abs(dx), u = (t >> 4) & 1; e.bd = ['body', br]; e.hd = [d < 60 ? 'h0' : d < 170 ? 'h1' : 'h2', 0]; e.hf = dx < 0;
  for (const s of [1, -1]) { e.arm[s] = ['a0', (u + (s > 0 ? 1 : 0)) & 1]; e.arm[s * 2] = s > 0 && !e.dry ? ['a1', u] : ['a1slap', 3]; e.arm[s * 3] = ['a2', u]; }
}
function hole(e, B) { const t = e.t, x = e.m, y = e.y - 84; for (let i = 0; i < 9; i++) { const a = i * 0.7 + t * 0.12, r = 46 - ((t * 1.4 + i * 9) % 46); B.rect(x + Math.cos(a) * r * 1.5, y + sin(a) * r * 0.7, 3, 2, i & 1 ? '#b85ad0' : '#e09af0'); } }
void floor;
