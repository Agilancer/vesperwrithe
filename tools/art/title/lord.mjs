// Lord Velscour as he would like to be seen (tools/art/title/scene.mjs): the size of the sky, standing up out of the fog
// behind his city with the sun he put out caught between his horns, and the game's own name hung in front of him. It is the
// one face he has at any size (tools/art/bosses/_velscour.mjs), long and beaked, turned a little toward the man on the crag
// and held high. Solid forms on the lords' engine, but not lit as they are. There are three lamps here: the dead sun's ring,
// behind him and over his head, which only ever draws a cold edge (how many pixels a form is lit in from its rim toward the
// ring); his city on fire under him, which lights whatever of him looks down; and his own eyes, when they are open.
// Space: the sun's middle is 0, 0; x right, y down, z toward the eye.
import { Img, clamp } from '../px.mjs';
import { ENV as E, INK } from '../palette.mjs';
import { V, ell, cone, stage, frameOf } from '../bosses/_solid.mjs';
import { face } from '../bosses/_velscour.mjs';

const S = E.sky, ICE = E.ice, FL = E.flame, EM = E.firestone;
const { max, min, hypot, floor, round, abs, sin, cos } = Math;
export const W = 640, H = 270, OX = 320, OY = 90;
// the edge, from the farthest from the ring to the nearest
export const COLD = [S[3], S[4], ICE[1], ICE[2], ICE[3], ICE[4], ICE[5], ICE[6]];
const WARMED = [E.gold[0], E.gold[0], E.gold[1], E.gold[1], E.gold[2], E.gold[3], E.gold[4], E.gold[5]];   // the same edge when the sun breaks out
// each stuff in its own dark: shade, body, its turn to the sky
const STUFF = { horn: [S[0], S[1], S[2]], cloth: [S[0], S[0], S[1]], collar: [S[0], S[0], S[1]], lock: [S[0], S[0], S[1]], plate: [S[0], S[1], S[2]], hair: [S[0], S[0], S[1]], skin: [S[0], S[1], S[2]], iron: [S[0], S[0], S[1]] };
const both = (f) => [1, -1].flatMap((s) => f(s));
// a bent spike: [x, y, z, r] by three points
const thorn = (P, s, n = 7) => { const L = []; let a = null; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, b = [0, 1, 2, 3].map((q) => u * u * P[0][q] + 2 * u * t * P[1][q] + t * t * P[2][q]); if (a) L.push(cone([a[0] * s, a[1], a[2]], [b[0] * s, b[1], b[2]], max(0.4, a[3]), max(0.4, b[3]), 0.4)); a = b; } return L; };
// his eyes, by hand: slits under an angry lid, the inner corner low, the far one (left) foreshortened; a fire stands off the
// outer corner of each. Three flickers of them open, then the two embers they are when he is not looking, then the first look,
// then two of his lids closing (he blinks: `blink` in src/titlescene.js)
const EYE = [[
  '..1.............................1...',
  '...1...........................12...',
  '.1.221.......................1232...',
  '..23321.....................1233321.',
  '...34432.................11233444321',
  '....45543...............12445555543.',
  '.....2443................2345555432.',
  '......12..................1123321...',
], [
  '................................1...',
  '..1.............................21..',
  '..1.21.......................12221..',
  '..123321....................1233321.',
  '...34432.................11233444321',
  '....45543...............12445555543.',
  '.....2443................2345555432.',
  '......12..................1123321...',
], [
  '.1..............................1...',
  '..1............................12...',
  '...221.......................12331..',
  '..23321.....................1233321.',
  '...34432.................11233444321',
  '....45543...............12445555543.',
  '.....2443................2345555432.',
  '......12..................1123321...',
], [
  '....................................',
  '....................................',
  '....................................',
  '....1...........................11..',
  '....221.....................112221..',
  '.....232................1122332221..',
  '......21.................122211.....',
  '....................................',
], [
  '..1.............................1...',
  '..12...........................121..',
  '...232.......................12321..',
  '..344431....................1344431.',
  '..2455542................11345555432',
  '...455555...............245555555543',
  '....34553................35555555432',
  '......23..................12344321..',
], [   // the lids coming down: half, and a line of fire between them
  '....................................',
  '....................................',
  '....................................',
  '....................................',
  '....2321.................12233332...',
  '....35443...............13444444321.',
  '.....2332................2344443321.',
  '......12..................1122211...',
], [
  '....................................',
  '....................................',
  '....................................',
  '....................................',
  '....................................',
  '....12221................1122222211.',
  '......122................11222211...',
  '....................................',
]];
export const EYEW = 44, EYEH = 8, EYEN = EYE.length;   // (a cell's middle is the middle of him)
// each eye stands where his turned head carries it: to the west as drawn; square to us and half turned, the near one and its own
// mirror; to the east the west's, mirrored
export function eyes(ph = 0, pose = 0) { const G = EYE[ph], C = [0, EM[3], FL[2], FL[3], FL[4], FL[5]], I = new Img(EYEW, EYEH), M = EYEW >> 1, flip = pose > 2, q = flip ? 4 - pose : pose, put = (x, y, c) => { if (c) I.px(M + (flip ? -1 - x : x), y, C[c]); };
  for (let y = 0; y < EYEH; y++) for (let i = 0; i < 36; i++) { const c = +G[y][i] || 0, x = i - 19; if (!q) put(x, y, c); else if (i > 20) { put(x + (q === 1 ? 2 : 3), y, c); put(-1 - x - 3, y, c); } } return I; }
export const EYES_AT = [-EYEW / 2, 109];   // where that picture goes, from the sun's middle

// his nose, a great hooked beak: the ridge his own eyes catch down it (RIDGE); the bulb of its end; and the dark line round the far
// side of it, that comes under the end to the nostril (UNDER). Between the ridge and that line is its far side, in his deepest brown
// One for each way he looks (POSES): turned to the west as he was first painted, half turned, and square to us, where the ridge
// is a straight blade, both its sides are dark and the line runs under both wings; to the east they are the same, mirrored
const NOSES = [
  { ridge: [[-0.5, 107], [-4, 114], [-8, 121], [-10.5, 126]], tip: [-11, 127.4, 3.6, 3], under: [[[-13.6, 122.5], [-15.6, 126], [-15.2, 129.4], [-12.4, 131.6], [-8.4, 131.8], [-5.4, 130.4]]], far: [4.6, 0] },
  { ridge: [[-0.3, 107], [-2.2, 114], [-4.4, 121], [-5.8, 126]], tip: [-6, 127.6, 3.8, 3], under: [[[-9, 123], [-11, 126.4], [-10.4, 129.6], [-7, 131.8], [-3, 131.9], [0, 130.6], [1.6, 128.2]]], far: [4.4, 2] },
  { ridge: [[0, 107], [0, 114], [0, 121], [0, 126]], tip: [0, 127.8, 4, 3], under: [[[-5.4, 124], [-7.2, 127.4], [-6.2, 130.4], [-3.2, 131.2], [0, 132.4], [3.2, 131.2], [6.2, 130.4], [7.2, 127.4], [5.4, 124]]], far: [4, 4] },
];
const turned = (N) => ({ ridge: N.ridge.map(([x, y]) => [-x, y]), tip: [-N.tip[0], ...N.tip.slice(1)], under: N.under.map((L) => L.map(([x, y]) => [-x, y])), far: [N.far[1], N.far[0]] });
// the ways he looks, west to east: the degrees his head is turned (90 is square to us)
export const POSES = [112, 101, 90, 79, 68], FRONT = 2;
const noseOf = (p) => (p <= 2 ? NOSES[p] : turned(NOSES[4 - p]));
const along = (L, x, y) => { let b = 99; for (let i = 0; i + 1 < L.length; i++) { const [ax, ay] = L[i], [bx, by] = L[i + 1], u = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); b = min(b, hypot(x - ax - (bx - ax) * u, y - ay - (by - ay) * u)); } return b; };
const ridgeX = (L, y) => { for (let i = 0; i + 1 < L.length; i++) { const [ax, ay] = L[i], [bx, by] = L[i + 1]; if (y <= by || i + 2 === L.length) return ax + (bx - ax) * clamp((y - ay) / (by - ay)); } return 0; };
// k: his face lit by his own open eyes (0: only by what burns under him; between, his eyes half open)
const LINING = [E.blood[0], E.blood[0], E.blood[1]], SKIN = [S[0], EM[0], EM[1], EM[2], EM[3], EM[4]];
const CASTS = new Map();   // (the same forms, whatever lights them)
export function lord(k = 0, pose = FRONT, jaw = 0) { const yaw = POSES[pose], NO = noseOf(pose), way = Math.sign(90 - yaw), aside = abs(90 - yaw) / 22, UP = V.mul([0.5 * way * aside, 0.6, 0.62], 1 / hypot(0.5 * aside, 0.6, 0.62)), near = 11 * (1 - aside);   // way: -1 he looks west, 1 east. The fires stand to both sides of him: whichever way he turns, that side of his face has the more of it
  const G = [], add = (name, solids, m, x = {}) => { if (solids.length) G.push({ name, solids, m: typeof m === 'string' ? m : null, eps: 0.9, ...x }); };
  const K = 3.75, fr = frameOf([-12 * way * aside, 119, 34], yaw, -7);
  const F = face((n, s, m, x) => { if (/eye|ear/.test(n)) return; if (n === 'skull') s.push(cone(fr.at(7.2 * K, -1.5 * K, -5 * K), fr.at(-0.6 * K, 0.6 * K, -7.7 * K), 1.7 * K, 1.5 * K, 1.6 * K));   // (his other cheekbone: the forge gives him one)
    if (/teeth/.test(n)) s = s.filter((_, i) => !(i & 1)); if (/hair/.test(n)) s = s.filter(({ c }) => { const x = way ? -c[0] * way : abs(c[0]); return way && aside < 0.9 && x < -30 && c[1] > 96 ? false : aside > 0.9 ? !(x < -16 || (x < -4 && c[1] > 116) || (x > 40 && c[1] > 150)) : !(abs(c[0]) < 24 && c[1] > 112) && !(abs(c[0]) > 40 && c[1] > 150); });   // (drawn back off his far cheek: his own jaw is his outline)
    const hoop = /hoop|points|stone/.test(n); add(n, s, hoop ? 'iron' : /hair/.test(n) ? 'hair' : /brows/.test(n) ? 'brow' : /maw|teeth/.test(n) ? n.slice(-3) : 'skin', { ...x, mat: m, rim: hoop ? 2 : /hair/.test(n) ? 2 : 0 }); }, fr, K, { mood: 'rage', jaw, horn: 0, hair: 1.05, crown: 1, ears: 0, ridge: 1.15, nose: [12.7, 0, 17, -4.6, 1], chin: [9.2, -12.8, 1] });
  // the horns: out from under the crown, wide, and up and in round the sun; ringed all the way
  const P = [[28, 82, 16, 13], [64, 80, 6, 14.6], [101, 60, -6, 13.6], [121, 24, -12, 11.4], [117, -8, -14, 8.4], [101, -30, -14, 5], [83, -39, -14, 1.2]], N = 34, cr = (q, i, u) => { const g = (j) => P[clamp(j, 0, P.length - 1)][q], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u); };
  const pt = (t) => { const f = t * (P.length - 1), i = min(P.length - 2, floor(f)); return [0, 1, 2, 3].map((q) => cr(q, i, f - i)); };
  for (const s of [1, -1]) { const L = []; for (let i = 0; i < N; i++) { const a = pt(i / N), b = pt((i + 1) / N); const c = cone([a[0] * s, a[1], a[2]], [b[0] * s, b[1], b[2]], max(0.5, a[3]), max(0.4, b[3]), 0.5); c.t0 = i / N; L.push(c); } add('horn' + s, L, 'horn', { rings: L, rim: 4 }); }
  // the collar of his cloak standing up round his head: a broad blade a side, lined in red (its outer points were taken for wreckage in the fires)
  add('collar0', both((s) => thorn([[44, 172, 8, 24], [60, 134, 2, 16], [84, 92, -8, 0.5]], s)), 'collar', { rim: 2 });
  // his hair on the near side falls out over the collar in three locks, no two of a length
  for (const b of way ? [-way] : [1, -1]) { add('lock0' + b, thorn([[50 - near, 98, 16, 9], [63 - near, 118, 13, 6.4], [77 - near, 131, 6, 0.6]], b), 'lock', { rim: aside > 0.9 ? 1 : 0, side: b }); add('lock1' + b, thorn([[49 - near, 116, 26, 10], [62 - near, 143, 24, 8], [83 - near, 157, 14, 0.7]], b), 'lock', { rim: aside > 0.9 ? 1 : 0, side: b }); add('lock2' + b, thorn([[46 - near / 2, 136, 32, 11], [55 - near / 2, 164, 30, 9.4], [66 - near / 2, 194, 24, 1]], b), 'lock', { rim: aside > 0.9 ? 1 : 0, side: b }); }
  add('neck', [cone([12, 164, 14], [6, 200, 8], 19, 26, 4)], 'cloth', { rim: 0 });
  // great pauldrons: a dome, and two lames under it
  const lame = (x, y, z, a, b, c, t) => both((s) => [ell([x * s, y, z], [a, b, c], { F: [cos(t), sin(t) * s, 0], U: [sin(t) * s, -cos(t), 0], N: [0, 0, 1] }, 0)]);
  add('lame2', lame(176, 192, 2, 76, 27, 30, 0.5), 'plate', { rim: 4 }); add('lame1', lame(154, 176, 8, 70, 27, 34, 0.42), 'plate', { rim: 5 }); add('dome', lame(122, 158, 12, 60, 27, 36, 0.3), 'plate', { rim: 7 });
  // the cloak falling away from him like hills
  add('chest', [ell([0, 226, -20], [112, 84, 40], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 20)], 'cloth', { rim: 0 });
  add('cloak', both((s) => [cone([150 * s, 234, -20], [240 * s, 244, -26], 44, 40, 20), cone([220 * s, 244, -26], [340 * s, 282, -34], 42, 40, 16)]), 'cloth', { rim: 2 });
  const key = pose + '|' + jaw, Pic = stage(W, H, OX, OY), pic = CASTS.get(key) || new Pic().cast(G), I = new Img(W, H), step = new Int8Array(W * H).fill(-1), edge = new Int8Array(W * H).fill(-1);
  CASTS.set(key, pic); const tooth = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = y * W + x, id = pic.g[q]; if (!id) continue; const g = G[id - 1], n = [pic.nx[q], pic.ny[q], pic.nz[q]], p = [x + 0.5 - OX, y + 0.5 - OY, pic.z[q]], d = hypot(p[0], p[1]);
    const sky = n[1] * -0.55 + n[2] * 0.4 - abs(n[0]) * 0.1, up = max(0, V.dot(n, UP)); let i = sky > 0.62 ? 2 : sky > 0.3 ? 1 : 0;
    if (g.m === 'cloth') { const f = sin(p[0] / 13 + sin(p[0] / 31) * 1.9 + (p[1] - 120) * 0.012 * Math.sign(p[0])); i = f > 0.7 ? 2 : f > -0.2 ? 1 : 0; }
    // the collar's lining, deep red, in pleats that run up into its points: only the side of it that looks in at his head
    if (g.m === 'collar') { const b = Math.sign(p[0]), pl = sin((p[0] * b - (p[1] - 172) * -0.42) * 0.62); if (n[0] * b < 0.12) edge[q] = pl > 0.45 ? 32 : pl > -0.5 ? 31 : 30; else i = pl > 0.5 ? 1 : 0; }
    if (g.rings) { let b = 1e9, t = 0; for (const c of g.rings) { const w = V.sub(p, c.a), u = clamp(V.dot(w, c.d) / c.l2), e = hypot(w[0] - c.d[0] * u, w[1] - c.d[1] * u, w[2] - c.d[2] * u); if (e < b) { b = e; t = c.t0 + u / N; } } const r = t * 19 % 1; if (t < 0.93) i = r < 0.2 ? 0 : r < 0.5 ? max(i, 2) : i; }
    if (g.m === 'maw') i = 0; else if (g.m === 'eth') { const r = F.inv(p)[2] / 3.3 * 3.5 + 3.5, gap = abs(r - round(r)) > 0.36; tooth.set(q, gap ? 0 : k > 0.3 ? 4 : 2); }   // (his mouth, open, is the dark; the upper teeth stand in it, a dark line between each and the next)
    // what looks down is lit by the burning city: his chin, his lip, the wings of his nose, the undersides of his brow
    if (g.m === 'skin' || g.m === 'brow' || g.m === 'hair' || (g.m === 'iron' && g.mat)) { let own = 0; if (k) for (const e of F.eyes) { const v = V.sub(V.add(e, V.mul(fr.F, 11)), p), l = hypot(...v); own = max(own, max(0, V.dot(n, V.mul(v, 1 / l))) * 27 / (l + 10)); }
      const m = g.mat(p, n, 0.5), cut = m.d && m.d < 0 ? m.d : 0; let line = 0, v = up ** 1.5 * (0.5 + 0.36 * k) + own * 0.62 * k; if (g.m === 'hair') { v *= 0.62; } else if (g.m === 'iron') v *= g.name === 'stone' ? 1.5 : 0.72; else if (g.m === 'brow') v = v * 0.24 + (sin(abs(p[0] - NO.ridge[0][0]) * 0.62 - p[1] * 0.5) > 0.35 ? 0.3 + 0.34 * k : 0); else if (p[1] > 100 && p[1] < 134) { const e = along(NO.ridge, p[0], p[1]), TIP = NO.tip, t = hypot((p[0] - TIP[0]) / TIP[2], (p[1] - TIP[1]) / TIP[3]), far = ridgeX(NO.ridge, p[1]) - p[0];
        if (e < 2.3) v += (e < 1.2 ? 0.62 : 0.34) * (0.5 + 0.5 * k); else if (((far > 0 && far < NO.far[0]) || (far < 0 && -far < NO.far[1])) && p[1] > 105 && p[1] < 126) v = max(v, 0.2 + 0.2 * k); if (t < 1) v = max(v, t < 0.5 && (way ? (p[0] - TIP[0]) * way > -1.5 : p[1] < TIP[1] + 1) ? 0.42 + 0.46 * k : 0.3 + 0.34 * k); else if (NO.under.some((L) => along(L, p[0], p[1]) < 0.85)) { v = 0; line = 1; } }
      if (jaw && g.m === 'skin') { const [, u, r] = F.inv(p); if (g.name === 'skull' && u < -5.3 && abs(r) < 4.6) v *= 0.5; else if (abs(r) > 4.3 && u < -4 && u > -9) v = min(v, 0.3); }   // (as he talks his lip is dark over his teeth, and the hinge of his jaw keeps out of the light)
      let j = line ? 0 : v > 1.04 ? 5 : v > 0.84 ? 4 : v > 0.6 ? 3 : v > 0.38 ? 2 : v > 0.18 ? 1 : 0; if (cut && g.m !== 'iron') j = max(0, j + (cut < -1 && !(!way && F.inv(p)[1] < -5.6) ? -2 : -1)); if (j > 0) edge[q] = 20 + j; else if (g.m !== 'hair') i = min(i, g.m === 'iron' ? 1 : 0); }
    // and so, dully, are the undersides of all he wears
    if ((g.m === 'cloth' || g.m === 'plate' || g.m === 'lock' || (g.m === 'iron' && !g.mat)) && p[1] > 118) { const v = up * min(1, (p[1] - 100) / 60); if (v > 0.86) edge[q] = 22; else if (v > 0.68) edge[q] = 21; }
    if (g.m === 'lock') { const out = (d) => { const o = pic.g[q + d]; return o !== id && !(o && /lock|hair/.test(G[o - 1].name) && pic.z[q + d] > pic.z[q]); }; if (out(g.side)) edge[q] = 23; else if (out(2 * g.side)) edge[q] = 22; else if (sin(p[0] * 0.9 - p[1] * 0.34) > 0.86) edge[q] = 21; }
    step[q] = i;
    // the ring's light: how far in from this form's own rim, going toward the sun
    if (g.rim && !(g.m === 'skin') && !(g.m === 'hair' && p[1] > 108)) { const ux = -p[0] / d, uy = -p[1] / d; let r = 0; const out = (X, Y) => { const o = Y >= 0 && X >= 0 && X < W ? pic.g[Y * W + X] : 0; return !o || (o !== id && pic.z[Y * W + X] < pic.z[q] - 2); }; if ((uy < -0.06 && out(x, y - 1)) || (uy > 0.06 && g.rings && out(x, y + 1)) || (abs(ux) > 0.06 && out(x + Math.sign(ux), y))) r = 1; else for (let s = 2; s <= g.rim; s++) { if (out(round(x + ux * s), round(y + uy * s))) { r = s; break; } }
      if (r) { const t = (r - 1) / max(1, g.rim), v = 7.6 - t * 6.4 - (d > 120 ? (d - 120) / 38 : 0) - (g.m === 'collar' ? 2.4 + max(0, p[1] - 112) / 14 : g.m === 'cloth' ? 2.6 : g.m === 'hair' ? 3 : g.m === 'lock' ? 2.2 + max(0, p[1] - 118) / 16 : g.m === 'iron' ? (g.name === 'points' ? 0.4 : 3.2) : g.m === 'plate' ? 1.6 : 0) - (uy > 0.2 && !g.rings ? 9 : 0); if (v > 0) edge[q] = min(7, floor(v)); } } }
  // no scattered pixels: a tone alone among its neighbours takes theirs
  for (const A of [step, edge]) for (let t = 0; t < 3; t++) { const c0 = Int8Array.from(A); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const q = y * W + x; if (!pic.g[q]) continue; let same = 0; const cnt = {}; for (const o of [-1, 1, -W, W, -W - 1, -W + 1, W - 1, W + 1]) { if (pic.g[q + o] !== pic.g[q]) { same += 0.5; continue; } if (c0[q + o] === c0[q]) same++; cnt[c0[q + o]] = (cnt[c0[q + o]] || 0) + 1; } if (same < (A === edge && c0[q] < 20 ? 2 : 3)) { const b = Object.entries(cnt).sort((a, e) => e[1] - a[1])[0]; if (b && b[1] > 2) A[q] = +b[0]; } } }
  // and an edge is a line: a scrap of it shorter than six pixels goes back into the dark; so does a scrap of firelight
  for (const hot of [0, 1]) { const seen = new Uint8Array(W * H), on = (j) => (hot ? edge[j] >= 20 : edge[j] >= 0 && edge[j] < 20); for (let i = 0; i < W * H; i++) { if (seen[i] || !on(i)) continue; const st = [i], cl = []; seen[i] = 1; while (st.length) { const q = st.pop(); cl.push(q); for (const o of [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1]) { const j = q + o; if (j >= 0 && j < W * H && !seen[j] && on(j) && pic.g[j] === pic.g[q]) { seen[j] = 1; st.push(j); } } } if (cl.length < (hot ? 9 : 6)) for (const q of cl) edge[q] = -1; } }
  for (const [q, j] of tooth) { edge[q] = j ? 20 + j : -1; step[q] = 0; }
  const gold = new Img(W, H), dim = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = y * W + x, id = pic.g[q]; if (!id) continue; const g = G[id - 1]; if (edge[q] >= 0 && edge[q] < 8) { gold.px(x, y, WARMED[edge[q]]); if (/horn|iron/.test(g.m) && y - OY > 24 && y - OY < 92) dim.px(x, y, COLD[max(0, edge[q] - 5)]); }
    let col = edge[q] >= 30 ? LINING[edge[q] - 30] : edge[q] >= 20 ? SKIN[edge[q] - 20] : edge[q] >= 0 ? COLD[edge[q]] : (STUFF[g.m] || STUFF.skin)[max(0, step[q])];
    if (edge[q] < 5 && g.m !== 'maw') for (const o of [-1, 1, -W, W]) { const u = pic.g[q + o]; if (u && u !== id && pic.z[q + o] - pic.z[q] > 3) col = INK; } I.px(x, y, col); }
  return { img: I, gold, dim, ox: OX, oy: OY, eyes: F.eyes };
}
