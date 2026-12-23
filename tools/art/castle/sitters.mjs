// The people in the Long Library's frames (stackwork.mjs portrait): eight who held the Archivist's post or paid for it, painted at the size
// they hang at, from the breast up, turned three quarters, one lamp on them from the right as on everything else. Flat steps of a dozen
// ramps, a face set pixel by pixel; no two share a head.
import { hash, clamp, E, F, A, OAK } from '../mason.mjs';
import { ARMS, FOES_DEAD } from '../palette.mjs';
const { abs, sin, cos, sqrt, hypot, floor, round, min, max, atan2, PI } = Math, SK = FOES_DEAD.skin, LN = ARMS.linen, G = E.gold, H = E.hall, IRN = E.iron;
const at = (R, t) => R[clamp(floor(t * R.length), 0, R.length - 1)];
// body, trim, hair; and what each wears on the head, at the neck, on the breast
export const PEOPLE = [
  { robe: A.plum, hair: [LN[1], LN[2], LN[3]], hat: 'skull', hatR: [E.carpet[0], E.carpet[1], E.carpet[2], E.carpet[3]], beard: 'long', neck: 'fur', gem: 'chain' },            // the first Archivist
  { robe: E.carpet, hair: [OAK[1], OAK[2], OAK[3], OAK[4]], hat: 'piled', neck: 'ruff', gem: 'pearls' },                                            // a lady who gave ninety books
  { robe: IRN, hair: [OAK[0], OAK[1], OAK[2]], hat: 'long', beard: 'point', neck: 'gorget', gem: 'sash' },                                          // a captain, his harness on
  { robe: F.slate, hair: [H[1], H[2]], hat: 'veil', hatR: [H[0], H[1], H[2], E.stone[2]], neck: 'wimple', gem: 'key' },                             // a widow, the keys at her neck
  { robe: F.teal, hair: [OAK[0], OAK[1]], hat: 'brim', hatR: [H[0], H[1], OAK[1], OAK[2]], beard: 'tash', neck: 'square', gem: 'buttons' },         // a scholar under his hat
  { robe: F.olive, hair: [F.ochre[1], F.ochre[2], F.ochre[3], F.ochre[4]], hat: 'page', neck: 'small', gem: 'book' },                               // a boy with his first book
  { robe: E.carpet, hair: [LN[0], LN[1], LN[2]], hat: 'biretta', hatR: [E.carpet[0], E.carpet[1], E.carpet[2], E.carpet[3]], neck: 'ermine', gem: 'none' }, // a judge
  { robe: ARMS.obsidian ?? H, hair: [LN[0], LN[1], LN[2], LN[3]], hat: 'bald', beard: 'full', neck: 'square', gem: 'glasses' },                     // the one who read them all
];
// I the picture, (cx, cy) the middle of the frame, In what lies inside it, d which way they face
export function sitter(I, cx, cy, who, In, d = 1) { const P = PEOPLE[((who % PEOPLE.length) + PEOPLE.length) % PEOPLE.length], X0 = round(cx), Y0 = round(cy), hv = -6, rx = 8, ry = 10.4, put = (u, v, c) => { const x = X0 + (d > 0 ? u : -1 - u), y = Y0 + v; if (c !== undefined && In(x, y)) I.px(x, y, c); };
  const sd = who * 17, el = (u, v, a, b, r, s) => ((u - a) / r) ** 2 + ((v - b) / s) ** 2, L = (u) => u * d;   // (L: how far to the lamp's side)
  const skin = (u, v, a = 0, b = hv, r = rx, s = ry) => { const x = L(u - a) / r, y = (v - b) / s, z = sqrt(max(0, 1 - x * x - y * y)); return SK[clamp(round(0.6 + 4.3 * clamp(0.5 * x - 0.42 * y + 0.74 * z, 0, 1)), 1, 5)]; };
  const robeW = (v) => (v < 7 ? 0 : 8 + 12 * min(1, ((v - 7) / 9) ** 0.55) + (v - 7) * 0.14);
  const robe = (u, v) => { const W = robeW(v), q = u / W, fold = sin(u * 0.72 + sin(v * 0.2 + sd) * 1.1 + sd) * 0.13, t = 0.42 + 0.26 * L(q) + fold - max(0, abs(q) - 0.8) * 0.9 - (v < 9 ? 0.12 : 0); return at(P.robe.slice(0, 5), clamp(t, 0, 0.99)); };
  const hairC = (u, v, k = 0) => at(P.hair, clamp(0.45 + L(u) * 0.045 - (v - hv) * 0.02 + (hash(floor(u * 0.5 + sin(v * 0.35) * 0.9 + 40), sd) - 0.5) * 0.6 + k, 0, 0.99)), hatC = (t) => at(P.hatR, clamp(t, 0, 0.99));
  for (let v = -30; v < 34; v++) for (let u = -26; u < 26; u++) { let c; const hd = el(u + 0.5, v + 0.5, 0, hv, rx, ry), U = u + 0.5, V = v + 0.5;
    // behind the head
    if (P.hat === 'long' && el(U, V, -1, -1, 11, 14) < 1 && V < 12) c = hairC(u, v, -0.15); if (P.hat === 'page' && el(U, V, -0.6, -6, 10.4, 12) < 1 && V < 3) c = hairC(u, v); if (P.hat === 'veil' && (el(U, V, -0.6, -6, 11.4, 14) < 1 || (V > -6 && V < 26 && abs(U + 0.6) < 11 + (V + 6) * 0.3))) c = hatC(0.35 + L(U) * 0.03 + 0.16 * sin(U * 0.9 + V * 0.12));
    // the clothes
    if (V > 6 && abs(U) < robeW(V)) c = robe(U, V);
    if (P.neck === 'gorget') { if (V > 8 && abs(U) < robeW(V)) { const t = 0.36 + 0.3 * L(U) / robeW(V) - (abs(abs(U) - 12.5) < 0.6 ? 0.3 : 0) + (abs(U - 1) < 1 ? 0.24 : 0); c = at(IRN.slice(1), clamp(t, 0, 0.99)); if (V < 10 || (abs(U) > 13 && (v & 3) === 0)) c = V < 10 ? G[L(U) > 0 ? 2 : 1] : IRN[1]; } if (V > 3 && V <= 9 && abs(U) < 6.4 + (V - 3) * 0.5) c = at(IRN.slice(1), clamp(0.4 + L(U) * 0.06, 0, 0.99)); if (V > 11 && V < 34 && abs((U + 10) * 0.8 - (V - 11) * 0.95) < 3) c = at(E.carpet.slice(1, 5), clamp(0.4 + L(U) * 0.02 + ((u + v) % 4 === 0 ? -0.2 : 0), 0, 0.99)); }
    // the neck
    if (V > 0 && V < 9 && abs(U) < 4.4 && P.neck !== 'gorget') c = SK[V < 6 ? (L(U) > 1 ? 2 : 1) : L(U) > 0 ? 3 : 2];
    if (P.neck === 'fur') { const W = robeW(V); if (V > 6 && abs(U) < W && abs(U) > (V - 6) * 0.42 + 1 && abs(U) < (V - 6) * 0.52 + 8.5) c = [OAK[1], OAK[2], OAK[3], F.ochre[3]][clamp(floor(1.4 + L(U) * 0.07 + (hash(u >> 1, v >> 1, sd) - 0.5) * 2), 0, 3)]; if (V > 6 && abs(U) <= (V - 6) * 0.42 + 1) c = [H[1], H[2], E.carpet[1]][L(U) > 0 ? 1 : 0]; }
    if (P.neck === 'ermine') { if (V > 5 && V < 21 && el(U, V, 0, 7, 15.5, 13.5) < 1) { const spot = ((v + 40) % 5 === 1 || (v + 40) % 5 === 2) && ((u + 40 + (floor((v + 40) / 5) & 1) * 3) % 6 === 2); c = spot ? H[1] : LN[clamp(round(2.2 + L(U) * 0.08 - (V - 8) * 0.03), 1, 4)]; } }
    if (P.neck === 'ruff') { const e = el(U, V, 0, 5.4, 15, 6); if (e < 1 && V > 0.4) { const k = floor((atan2((V - 5.4) * 2.4, U) / PI) * 13 + 40); c = LN[clamp((k & 1 ? 2 : 3) + (L(U) > 3 ? 1 : 0) - (e < 0.28 ? 1 : 0) - (V > 9 ? 1 : 0), 0, 4)]; } }
    if (P.neck === 'square') { if (V > 5 && V < 14 && abs(U) < 5 + (V - 5) * 1.1 && !(abs(U - 0.5) < 0.8 && V > 8)) c = LN[clamp(round(2.4 + L(U) * 0.12) - (V > 12 ? 1 : 0), 1, 4)]; }
    if (P.neck === 'small') { if (V > 5 && V < 9.5 && abs(U) < 7 - abs(V - 7) * 0.6) c = LN[L(U) > 0 ? 3 : 2]; if (V > 9 && abs(U) < robeW(V) && abs(abs(U) - 14) < 1.1 && floor(V / 4) % 2) c = F.ochre[4]; }
    if (P.neck === 'wimple' && (el(U, V, 0.4, -4, 9.4, 13.5) < 1 || (V > 4 && V < 15 && abs(U) < 10.5 - abs(V - 9) * 0.35))) c = LN[clamp(round(2 + L(U) * 0.14 + 0.7 * sin(U * 0.8 + V * 0.5)), 0, 4)];
    // the head, and what grows on it
    if (hd < 1 && !(V > 2 && abs(U - 1) > 6.4 - (V - 2) * 0.6)) c = skin(U, V);
    if (P.neck === 'wimple' && hd < 1 && (V < hv - 5.6 || el(U, V, 1.2, hv + 1, 6.4, 9) > 1)) c = LN[L(U) > 0 ? 3 : 2];
    if (P.hat === 'long' && ((hd < 1.12 && V < hv - 5) || (U < -4.6 + (V < hv ? 1.6 : 0) && el(U, V, -4, -3, 7.5, 14) < 1 && V < 12) || (U > 6 && el(U, V, 3, -3, 7.4, 13) < 1 && V < 9))) c = hairC(u, v, V < hv - 7 ? 0.2 : 0);
    if (P.hat === 'page' && ((hd < 1.16 && V < hv - 4.4) || (U < -4.4 && el(U, V, -0.6, -6, 10.4, 12) < 1 && V < 3) || (U > 6.4 && el(U, V, -0.6, -6, 10.4, 12) < 1 && V < 2))) c = hairC(u, v, V < hv - 8 ? 0.22 : 0);
    if (P.hat === 'piled' && ((V < hv - 5 && el(U, V, -0.4, hv - 9, 10, 9) < 1) || (U < -5.4 && V < hv + 3 && el(U, V, -2, hv - 2, 7.6, 9) < 1) || (U > 6.8 && V < hv && el(U, V, 2, hv - 3, 7, 8) < 1))) c = hairC(u, v, V < hv - 12 ? 0.25 : 0.05); 
    if (P.hat === 'bald' && ((U < -5.4 && V > hv - 4 && V < hv + 6 && el(U, V, -5, hv + 1, 5, 6) < 1) || (U > 7 && V > hv - 3 && V < hv + 4 && el(U, V, 6.6, hv, 2.4, 4.4) < 1))) c = hairC(u, v, 0.1);
    if (P.hat === 'skull') { if ((U < -5.4 && V > hv - 5 && V < hv + 6 && el(U, V, -5, hv, 4.6, 7) < 1) || (U > 7 && V > hv - 4 && V < hv + 4 && el(U, V, 6.4, hv, 2.4, 5) < 1)) c = hairC(u, v); if (V < hv - 5 && el(U, V, -0.2, hv - 2, 8.9, 10) < 1) c = V > hv - 6.4 ? G[L(U) > 0 ? 2 : 1] : hatC(0.45 + L(U) * 0.05 - (V - hv + 10) * 0.05); }
    if (P.hat === 'veil' && V < hv - 5.6 && el(U, V, -0.6, hv - 0.4, 11.4, 12.6) < 1) c = hatC(0.5 + L(U) * 0.05);
    if (P.hat === 'brim') { if (V < hv - 5 && V > hv - 17 && abs(U + 0.6) < 7.6 - (hv - 6 - V) * 0.12) c = V > hv - 8.4 ? F.ochre[L(U) > 0 ? 3 : 2] : hatC(0.4 + L(U) * 0.06 - (V < hv - 15 ? -0.2 : 0)); if (abs(V - (hv - 4.6) + U * 0.05) < 1.7 && abs(U) < 15) c = hatC(0.55 + L(U) * 0.03 - (V > hv - 4.4 + -U * 0.05 ? 0.4 : 0)); if (U < -4.6 && V > hv - 4 && V < hv + 5 && el(U, V, -4.4, hv, 4.6, 6) < 1) c = hairC(u, v); }
    if (P.hat === 'biretta') { if (V < hv - 5 && V > hv - 15 && abs(U) < 8.4 + (hv - 6 - V) * 0.24) c = hatC(0.42 + L(U) * 0.05 + (abs(U - 2) < 1 ? 0.24 : 0) - (V > hv - 6.4 ? 0.3 : 0)); if (V <= hv - 14 && V > hv - 17.6 && (abs(U - 2) < 1.4 || abs(abs(U - 0) - 8.6) < 1.6)) c = hatC(0.7 + L(U) * 0.02); if ((U < -5 && V > hv - 4 && V < hv + 3 && el(U, V, -5, hv, 4.4, 5) < 1)) c = hairC(u, v); }
    // beards
    if (P.beard === 'long' && V > hv + 5 && V < 17 && abs(U - 0.8) < (V < 4 ? 7.6 - max(0, hv + 8 - V) * 1.4 : 7.4 - (V - 4) * 0.45) && !(abs(U - 2) < 2 && V > hv + 5 && V < hv + 7)) c = hairC(u * 1.4, v, 0.12 - (V > 12 ? 0.1 : 0)); if (P.beard === 'full' && V > hv + 5 && V < 8 && abs(U - 0.8) < 7.4 - max(0, V - 2) * 0.7 - max(0, hv + 7 - V) * 1.2 && !(abs(U - 2) < 2 && V < hv + 7)) c = hairC(u * 1.4, v, 0.05);
    if (P.beard === 'point' && V > hv + 8 && V < 8 && abs(U - 1.6) < 3.4 - (V - hv - 8) * 0.52) c = hairC(u, v, 0.1);
    if (c !== undefined && c !== null) put(u, v, c); }
  // the face
  const p = (u, v, c) => put(u, hv + v, c), br = P.hair[P.beard === 'long' || P.beard === 'full' || P.hat === 'biretta' ? 1 : 0], dark = H[0], wh = LN[2]; for (let i = -3; i <= 0; i++) p(i, -3 + (i === -3 ? 1 : 0), br); for (let i = 3; i <= 6; i++) p(i, -3 + (i === 6 ? 1 : 0), br);
  for (const [a, w] of [[-3, 4], [3, 3]]) { for (let i = 0; i < w; i++) p(a + i, -1, i ? SK[1] : SK[2]); for (let i = 0; i < w; i++) p(a + i, 0, i === 0 ? wh : i < 3 && (w === 4 || i < 2) ? dark : LN[3]); for (let i = 0; i < w - 1; i++) p(a + i + (w === 3 ? 0 : 1), 1, SK[2]); }
  for (const v of [-1, 0, 1, 2]) p(1, v, SK[d > 0 ? 2 : 4]); p(2, 1, SK[4]); p(2, 2, SK[5]); p(3, 2, SK[4]); p(2, 3, SK[4]); p(1, 3, SK[2]); for (const u of [1, 2, 3]) p(u, 4, SK[u === 2 ? 2 : 1]);
  if (!['long', 'full'].includes(P.beard)) { for (let u = 0; u < 5; u++) p(u, 6, u === 0 || u === 4 ? SK[2] : E.carpet[1]); for (let u = 1; u < 4; u++) p(u, 7, u === 3 ? E.carpet[2] : SK[2]); } else { for (let u = 0; u < 4; u++) p(u, 6, E.carpet[1]); }
  if (P.beard) for (let u = -2; u <= 6; u++) { const v = 5 + (abs(u - 2) > 2 ? 1 : 0); if (u !== 2) p(u, v, P.hair[min(P.hair.length - 1, u > 2 ? 2 : 1)]); }
  // what hangs at the breast
  const q = (u, v, c) => put(u, v, c); if (P.gem === 'chain') for (let i = 0; i <= 26; i++) { const u = -13 + i, v = 9 + round(9 * sin(i / 26 * PI) ** 0.8); q(u, v, G[i & 1 ? 3 : 1]); if (i === 13) for (let a = -2; a <= 2; a++) for (let b = 1; b < 6; b++) if (abs(a) + abs(b - 3) < 4) q(a, v + b, a + b === 3 ? G[4] : abs(a) + abs(b - 3) < 2 ? E.carpet[3] : G[a > 0 ? 3 : 2]); }
  if (P.gem === 'pearls') { for (let i = 0; i <= 10; i++) q(-5 + i, 11 + round(3 * sin(i / 10 * PI)), i & 1 ? LN[4] : LN[2]); for (const [a, b] of [[-4, -17], [0, -19], [4, -18], [7, -14], [-7, -13]]) { q(a, b, LN[4]); q(a - 1, b, LN[2]); } for (let v = 15; v < 30; v++) if (v % 3) q(0, v, G[v % 2 ? 3 : 2]); }
  if (P.gem === 'key') { for (let v = 13; v < 25; v++) q(1, v, G[3]); for (const [a, b] of [[0, 12], [2, 12], [-1, 13], [3, 13], [0, 14], [2, 14], [2, 22], [3, 22], [2, 24], [3, 24]]) q(a, b, G[a > 1 ? 3 : 2]); } if (P.gem === 'buttons') for (let v = 16; v < 30; v += 3) { q(1, v, G[3]); q(0, v, G[1]); }
  if (P.gem === 'book') { for (let v = 15; v < 27; v++) for (let u = -9; u < 5; u++) q(u, v, v === 26 || u === 4 ? LN[v === 26 ? 2 : 3] : u === -9 || v === 15 ? E.carpet[3] : abs(u + 3) < 1.5 && abs(v - 20) < 2 ? G[3] : E.carpet[u < -6 ? 1 : 2]); for (let i = 0; i < 5; i++) { q(5 - (i & 1), 17 + i * 2, SK[4]); q(4 - (i & 1), 17 + i * 2, SK[3]); q(3, 17 + i * 2, SK[3]); q(6, 17 + i * 2, SK[3]); } }
  if (P.gem === 'glasses') { const g = G[2]; for (const [a, w] of [[-4, 5], [2, 5]]) for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) if (i === 0 || i === w - 1 || j === 0 || j === 3) { if (!((i === 0 || i === w - 1) && (j === 0 || j === 3))) p(a + i, -1 + j, g); } p(1, 0, g); p(-5, 0, G[1]); p(-6, -1, G[1]); } }
