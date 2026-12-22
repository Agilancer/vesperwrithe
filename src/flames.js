// Fire on the foes that are alight: tongues of flame that leave the body, rise, shrink and go out, and a few embers
// that drift up and cool. Cosmetic only (no light, no damage, nothing the fight reads). A kind opts in with one line:
//
//   flame: { at: [[dx, dy, spread?, size?], ...], rate, embers, size, cap, anchor, smoulder }
//     at        where it burns, in px from its feet facing right (mirrored with it), each with a half-width to scatter in (2)
//               and, if it differs from the body's, its own size
//     rate      tongues a tick over the whole body (0.3);  embers  embers a tick (0.05)
//     size      1 a wick or a coal, 2 a burning body (the default), 3 a blaze
//     cap       the most of its particles alive at once (14; never over 32)
//     anchor    the name of a per-frame point in its animation ([x, y] from the feet): `at` is then measured from it
//     smoulder  true: embers only, nothing flames
//     wicks     the name of a per-frame list of points in its animation: each burns, in place of `at` (spread: 1)
//   or a function (e) => such a table or null, for a body that burns differently as the fight goes (a boss's phases).
//
// The look is the hearths' (src/hearths.js): their ramp, hard pixels, no blending, nothing turned or scaled. The store
// is one fixed pool of typed arrays (a ring: nothing is allocated while the game runs), POOL particles for the whole
// room. Nothing is lit for a foe outside the view (the foes held still off screen are all outside it).
import { G } from './state.js';
import { FLAME } from './hearths.js';

const POOL = 320, CAP = 14, CAPMAX = 32;
const px = new Float32Array(POOL), py = new Float32Array(POOL), vx = new Float32Array(POOL), vy = new Float32Array(POOL);
const age = new Uint8Array(POOL), life = new Uint8Array(POOL), kind = new Uint8Array(POOL), seed = new Uint8Array(POOL);   // kind 0 free, 1..3 a tongue of that size, 4 an ember
const owner = new Array(POOL).fill(null);
let cur = 0, live = 0, rs = 0x2f6e2b1;
// its own dice: the game's (Math.random) roll the fight, and how a flame flickers must never move a blow
const rand = () => { rs = (Math.imul(rs, 1664525) + 1013904223) | 0; return (rs >>> 8) / 16777216; };

// A tongue's four ages, each a hard cluster: rows of [dx, dy, w, h] by tone (0 the red-brown tip .. 3 the straw core),
// its foot at (0, 0), growing up from it. A tone's rows lie over the darker tones' (drawn dark to light).
const R = (...a) => Int8Array.from(a);
const NONE = R();
const TONGUE = [null,
  [ // size 1: a wick's flame
    [NONE, R(-1, -3, 2, 3), R(-1, -2, 2, 2), R(-1, -1, 1, 1)],
    [NONE, R(-1, -3, 2, 3), R(-1, -1, 2, 1), NONE],
    [R(0, -3, 1, 1), R(-1, -2, 2, 2), NONE, NONE],
    [R(0, -2, 1, 2), NONE, NONE, NONE],
  ],
  [ // size 2: a burning body's
    [R(0, -6, 1, 1), R(-1, -5, 2, 2, -2, -3, 4, 3), R(-1, -3, 3, 3), R(-1, -2, 2, 2)],
    [R(0, -6, 1, 2), R(-1, -4, 3, 4), R(-1, -3, 2, 3), R(-1, -1, 1, 1)],
    [R(0, -5, 1, 2), R(-1, -3, 2, 3), R(-1, -2, 1, 2), NONE],
    [R(0, -4, 1, 2), R(-1, -2, 2, 2), NONE, NONE],
  ],
  [ // size 3: a blaze
    [R(0, -9, 1, 2, 1, -7, 1, 1), R(-1, -7, 2, 2, -2, -5, 4, 2, -3, -3, 6, 3), R(-2, -4, 4, 4, -1, -5, 2, 1), R(-1, -3, 3, 3)],
    [R(-1, -9, 1, 2, 1, -7, 1, 1), R(-1, -7, 2, 3, -2, -4, 5, 4), R(-1, -4, 3, 4), R(-1, -2, 2, 2)],
    [R(0, -8, 1, 2), R(-1, -6, 2, 2, -2, -4, 4, 4), R(-1, -3, 2, 3), NONE],
    [R(0, -6, 1, 2), R(-1, -4, 2, 3, -1, -1, 3, 1), NONE, NONE],
  ],
];
const EMBER = [4, 3, 3, 2, 2, 1, 1, 0];   // an ember cools down the ramp as it climbs

export function clearFlames() { if (!live) return; kind.fill(0); for (let i = 0; i < POOL; i++) { if (owner[i]) owner[i].flN = 0; owner[i] = null; } live = 0; }

function put(e, k, x, y, ux, uy, n) {
  if (live >= POOL) return;
  let i = cur; while (kind[i]) i = i + 1 === POOL ? 0 : i + 1;
  cur = i + 1 === POOL ? 0 : i + 1; live++; e.flN = (e.flN || 0) + 1; owner[i] = e;
  kind[i] = k; px[i] = x; py[i] = y; vx[i] = ux; vy[i] = uy; age[i] = 0; life[i] = n; seed[i] = (rand() * 256) | 0;
}
const specOf = (e, st) => (typeof st.flame === 'function' ? st.flame(e) : st.flame);
// wicks: the name of a per-frame LIST of points in its animation ([[x, y], ...] from the feet, facing right): every one
// of them burns, in place of `at` (candles borne on a rack that turns). Each clip's tables are made once and kept.
function wicked(e, f, F) {
  const an = F.an(e), L = an && an[f.wicks], fr = F.frame(e), pts = L && L[fr]; if (!pts || !pts.length) return null;
  const m = f._w || (f._w = new Map()); let per = m.get(an); if (!per) m.set(an, (per = []));
  return per[fr] || (per[fr] = { ...f, wicks: null, _w: null, at: pts.map((p) => [p[0], p[1], f.spread ?? 1]) });
}
// where a burning point is this tick, into (qx, qy)
let qx = 0, qy = 0, qs = 2;
function point(e, f, i, sink, an) {
  const a = f.at[i]; let x = a[0], y = a[1];
  if (an) { x += an[0]; y += an[1]; }
  const r = a[2] ?? 2; qx = e.x + e.face * x + (rand() * 2 - 1) * r; qy = e.y + (an ? y : y * sink); qs = a[3] || f.size || 2;
}
const anchorOf = (e, f, F) => { if (!f.anchor) return null; const an = F.an(e), a = an && an[f.anchor]; return (a && a[F.frame(e)]) || null; };
const tongue = (e, f, i, sink, an, hot) => { point(e, f, i, sink, an); const s = qs; put(e, hot && s < 3 ? s + 1 : s, qx, qy, (rand() - 0.5) * 0.24, -(0.34 + rand() * 0.3) * (s === 1 ? 0.75 : 1), 9 + ((rand() * 8) | 0) + s * 2); };
const ember = (e, f, i, sink, an) => { point(e, f, i, sink, an); put(e, 4, qx, qy - 2, (rand() - 0.5) * 0.5, -(0.4 + rand() * 0.45), 26 + ((rand() * 22) | 0)); };

// One burning foe, one tick (src/foes.js updateFoes, for a kind with `flame`). A blow makes it flare; struck down it
// flares once, then the fire sinks with the body and is out in about a second.
export function burnFoe(e, st, F) {
  if (e.dying) e.flD = (e.flD || 0) + 1;
  if (e.flD > 64 || !F.seen(e, 48)) return;
  let f = specOf(e, st); if (f && f.wicks) f = wicked(e, f, F); if (!f) return;
  const d = e.flD || 0, cap = Math.min(CAPMAX, f.cap || CAP), n = f.at.length;
  const k = d ? (d < 8 ? 2.4 : Math.max(0, 1 - (d - 8) / 50)) : e.flash > 0 ? 2.2 : 1, sink = d ? 1 - Math.min(1, d / 40) * 0.7 : 1;
  const an = anchorOf(e, f, F);
  if (!f.smoulder) { e.flA = (e.flA || 0) + (f.rate ?? 0.3) * k;
    while (e.flA >= 1) { e.flA--; if ((e.flN || 0) >= cap) break; e.flK = ((e.flK || 0) + 1 + ((rand() * 2) | 0)) % n; tongue(e, f, e.flK, sink, an, k > 2); } if (e.flA > 3) e.flA = 0; }
  e.flE = (e.flE || 0) + (f.embers ?? 0.05) * (k > 1 ? k * 1.5 : k);
  while (e.flE >= 1) { e.flE--; if ((e.flN || 0) >= cap) break; ember(e, f, (rand() * n) | 0, sink, an); } if (e.flE > 3) e.flE = 0;
}
// A burning foe that is gone at the blow (no death played out): its fire goes up in one puff.
export function burstFoe(e, st, F) {
  let f = specOf(e, st); if (f && f.wicks) f = wicked(e, f, F); if (!f || !F.seen(e, 48)) return; const n = f.at.length, an = anchorOf(e, f, F);
  for (let i = 0; i < 8; i++) { if (i < 5 && !f.smoulder) tongue(e, f, i % n, 1, an, true); ember(e, f, i % n, 1, an); }
}

// Every particle, one tick: it climbs, wavers in the draught and ages out.
export function stepFlames() {
  if (!live) return;
  for (let i = 0; i < POOL; i++) {
    const k = kind[i]; if (!k) continue;
    if (++age[i] >= life[i]) { kind[i] = 0; live--; const o = owner[i]; if (o) { o.flN--; owner[i] = null; } continue; }
    const t = age[i] + seed[i];
    if (k === 4) { px[i] += vx[i] + ((t >> 3) & 1 ? 0.22 : -0.22); py[i] += vy[i]; vx[i] *= 0.96; vy[i] *= 0.985; }
    else { px[i] += vx[i] + ((t >> 2) & 1 ? 0.3 : -0.3); py[i] += vy[i]; }
  }
}

export function drawFlames(ctx, cx, cy) {
  if (!live) return;
  const x1 = G.ww + 12, y1 = G.wh + 12;
  for (let tone = 0; tone < 5; tone++) {
    ctx.fillStyle = FLAME[tone];
    for (let i = 0; i < POOL; i++) {
      const k = kind[i]; if (!k) continue;
      const x = Math.round(px[i] - cx), y = Math.round(py[i] - cy); if (x < -12 || x > x1 || y < -4 || y > y1) continue;
      const a = age[i] / life[i];
      if (k === 4) { if (EMBER[(a * 8) | 0] === tone) ctx.fillRect(x, y, 1, a < 0.3 ? 2 : 1); continue; }
      if (tone > 3) continue;
      const r = TONGUE[k][(a * 4) | 0][tone];
      for (let j = 0; j < r.length; j += 4) ctx.fillRect(x + r[j], y + r[j + 1], r[j + 2], r[j + 3]);
    }
  }
}
export const flameCount = () => live;   // for the tests
