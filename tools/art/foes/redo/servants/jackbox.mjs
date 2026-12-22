// The Jack-in-the-Box (the Household), remade from scratch. Shut, a low painted tin box: wine panels in tarnished gold
// borders, harlequin lozenges in mustard and pale blue, a crank at its back that turns by itself. Sprung, a leering
// jester's head on a long steel coil: a chalk face, a hooked nose and chin, uneven teeth, a two-horned cap with a bell
// swinging from each horn.
// The head is hand-pixelled seven times over (HEADS): level and grinning, grinning wider, stretched on the rise, thrown
// back with the jaw agape, jaws open and shut in the lunge, and on its side; nothing is turned as a bitmap. The coil
// (coil() below) keeps its turns whatever it does: they open and close, they never drop out.
import { clip, sculpt, joint, add, sub, dir, mix, grid, R, PAL, min, max, hypot, sin, cos, PI } from '../_kit.mjs';
import { T, puff } from './_doll.mjs';

const K = { w: 10, h: 22 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const TIN = G.wine, BRASS = G.brass, BLUE = G.frost, MUST = G.mustard, STEEL = G.steel, BLK = G.black, PO = G.porcelain, BONE = D.bone, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const EYE = MUST[5], GLOW = new Set([EYE, BRASS[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// W w the wine horn, B b the bone one, k the dark line, 5 4 3 the chalk (lit to shadow), o the rouge, r the lips, t the
// teeth, y Y the eyes; `at`: the neck; `tips`: where the bells hang from
const HP = { W: TIN[3], V: TIN[4], w: TIN[2], B: BONE[4], b: BONE[2], k: BLK[0], 3: PO[2], 4: PO[3], 5: PO[4], o: D.rosy[3], r: G.motley[3], q: G.motley[1], t: BONE[5], y: EYE, Y: MUST[4], z: PO[1] };
const LEVEL = (v) => [
  '......VWWW....BBb.......', '....VVWWWWW.BBBBBBb.....', '...VWWWWWWWBBBBBBBBb....', '..WWWW.wWWWBBBB..BBBb...', '.WWW...wWWWBBBB...bBBb..', '.WW...kkkkkkkkkkk..bBb..',
  '.w...k4455555555k...bB..', '.....k445k55555k5k..b...', '.....k45yyk555kyy5k.....', '.....k455Yyk55kYy55k....', '.....k4555555555555k....', '.....k45o55555555555kk..',
  '.....k4555555555555555k.', '.....k445555555554444k..', '.....k4krrrrrrrrrrk5k...', '.....k4ktktttkttktk4k...', '.....k44kkkkkkkkkk44k...', v ? '......k4kkkkkkkkkk45kk..' : '......k4krtttktrrk45kk..',
  '......k44krrrrrk445555k.', '.......k4444444445555k..', '........kk3444443kkkk...', '..........k3443k........'];
const HEADS = {
  grin: { px: LEVEL(0), at: [13, 21], tips: [[1, 7], [20, 8]] },
  wide: { px: LEVEL(1), at: [13, 21], tips: [[1, 7], [20, 8]] },
  // on the rise: the horns streaming down past his cheeks, the eyes round, the jaw left behind
  rise: { px: [
    '........VWWBBb..........',
    '......VVWWWBBBBB........',
    '.....VWWWWWBBBBBBb......',
    '....VWWWWWWBBBBBBBB.....',
    '...VWWkkkkkkkkkkkBBb....',
    '...WWk4455555555k.BBb...',
    '..WWwk45kk5555kk5kbBBb..',
    '..WW.k4kyyk55kyyk5k.BBb.',
    '..WW.k4kyyk55kyyk55k.Bb.',
    '..Ww.k455kk5555kk555kBb.',
    '..Ww.k45o55555555555k.b.',
    '..w..k45555555555555555k',
    '.....k445555555555544kk.',
    '.....k44rrrrrrrrrr44k...',
    '.....k4rrttkttkttrr4k...',
    '.....k4rkkkkkkkkkkr4k...',
    '.....k4rkkkkkkkkkkr4k...',
    '.....k4rkkkqqqqkkkr4k...',
    '.....k44rkqqqqqqkrk45k..',
    '......k4rkttkttkkrk455k.',
    '......k44rrrrrrrrk45555k',
    '.......k4444rr444455kkk.',
    '........kk4444444kkk....',
    '..........k3443k........'], at: [13, 23], tips: [[2, 12], [23, 11]] },
  // thrown back: the crown behind him, the eyes to the ceiling, the whole mouth open to the hero
  back: { px: [
    '.........BBBBBb...........',
    '.......BBBBBBBBBb.........',
    '......BBBBBBBbbBBb........',
    '......BBBBb....bBb........',
    '...VV.BBBBkkkkk.bb........',
    '.VVWWWWBBk55555kkkkk......',
    'VWWWWWWBk555kk555555kk....',
    'WWWwWWWk555kyyk55555544k..',
    'WWw.wWk5555kyY555555kkkk..',
    'WW...kk55555kk5555rrrk.kk.',
    'Ww...k45kk555555rrttkkk5k.',
    'w....k4kyyk5555rrtkkkkk55k',
    'w....k4kyY55555rtkkqqkkt5k',
    '.....k445k5555rrtkqqqqkt5k',
    '......k4555555rtkkqqqqkr5k',
    '......k44o5555rrkkqqqktr4k',
    '.......k445555rrtkkkkttr4k',
    '.......k4445555rrtkkttrr4k',
    '........kk44555srrrrrr44k.',
    '.........k444455srrr444k..',
    '..........kk444444444kk...',
    '............kk3444433k....',
    '..............kk34kk......'].map((r) => r.replace(/s/g, '4')), at: [16, 22], tips: [[0, 13], [17, 5]] },
  // the lunge: in profile, the horns streaming out behind him, the jaws as wide as they go ...
  bite: { px: [
    '.......BBBBBb.............',
    '..BBBBBBBBBBBBb...........',
    '.bbbBBBBBBBBWWVk..........',
    '.......bBBBWWWWVkkkkk.....',
    '..VWWWWWWWWWWkkk55555kkk..',
    '.WWWWWWWWWkkk5555555555kkk',
    '.wwwwwwWk4555kkk5555555544k',
    '.......k445555yykk5555kkkk.',
    '......k44555555yyYk5554rk..',
    '......k445555555555554rtk..',
    '......k44o555555555rrrttk..',
    '......k4455555555rrttkkk...',
    '......k445555555rrtkkkk....',
    '......k44555555rrkkkkk.....',
    '......k44455555rkkqqkk.....',
    '......k44455555rrkqqqkk....',
    '.......k44445555rrkkkkttk..',
    '.......k4444455555rrkktttk.',
    '........k44444555555rrrrr5k',
    '.........kk4444455555rr555k',
    '...........kkk33444445555k.',
    '..............kkkkkkkkkkk..'], at: [6, 13], tips: [[1, 3], [1, 7]] },
  // ... and shut
  snap: { px: [
    '.......BBBBBb.............',
    '..BBBBBBBBBBBBb...........',
    '.bbbBBBBBBBBWWVk..........',
    '.......bBBBWWWWVkkkkk.....',
    '..VWWWWWWWWWWkkk55555kkk..',
    '.WWWWWWWWWkkk5555555555kkk',
    '.wwwwwwWk4555kkkk555555544k',
    '.......k44555kyyyk5555kkkk.',
    '......k44555555kkk5554k....',
    '......k44555555555555rrrk..',
    '......k44o555555rrrrrttttk.',
    '......k445555rrrtttkttkktk.',
    '......k445555krktktttktrrk.',
    '......k4445555rrrkkrrrrr5k.',
    '......k44445555555rrr5555k.',
    '.......k444445555555555kk..',
    '........kk44444444555kk....',
    '..........kkk33344kkk......',
    '.............kkkkk.........'], at: [6, 12], tips: [[1, 3], [1, 7]] },
  // on his side: spent (the lids half down), and dead (they are crosses)
  side: { px: [
    '..............wWWw........',
    '................WWWw......',
    '.................WWWw.....',
    '......kkkkkkkkk...WWW.....',
    '....kk444444444kk.WWWV....',
    '...k444555555555kWWWWV....',
    '..k4kk5555555555kWWWWV....',
    '.k44kttr55kk5k555kWWWV....',
    '.k4krkkr555ykk555kWWBB....',
    'k44krtktr55ykk555kBBBB....',
    'k44rtkkr555kk5555kBBBBB...',
    '344rtktr555555555kBBBBB...',
    '344rtkkr555555555kBBBBB...',
    '344rkktr55555kk55k..BBB...',
    '344rrktr5555ykk5k...BBBb..',
    '.344rkkr5555ykkk....bBBb..',
    '.k444rrr5555kk5k...bBBb...',
    '..k44kk44455555k..bBBb....',
    '..k5555k4455kkk..bBb......',
    '...kk555k55k..............',
    '.....kkk55k...............',
    '........kk................'], at: [1, 12], tips: [[14, 0], [17, 18]] },
  // folded down into the box: the horns pressed up together, the brow and the eyes over the rim
  peek: { px: [
    '.....VW...Bb....',
    '....VWWw.BBBb...',
    '....WWWw.BBBb...',
    '...VWWWWBBBBBb..',
    '...WWWWWBBBBBb..',
    '..kkkkkkkkkkkkk.',
    '..k445555555555k',
    '..k4kk55555kk55k',
    '..k4yykk5kkyy5kk',
    '..k4Yyyy5yyyY5kk',
    '..k455555555555k',
    '..k445555555555k',
    '..k45o555555555kk',
    '..k4555555555555k',
    '..k445555555544kk',
    '..k44rrrrrrrr44k.',
    '..k44kkkkkkkk44k.'], at: [8, 11], tips: [[6, 0], [11, 0]] },
};
HEADS.dead = { ...HEADS.side, px: HEADS.side.px.map((r, y) => (y >= 7 && y <= 16 ? r.replace(/y/g, 'k') : r)) };
const cache = new Map();
// a head, its rows leant over by `k` px at the crown (the rows slide on the neck, a whole pixel at a time)
function head(which, k = 0) {
  const id = which + k; let g = cache.get(id); if (g) return g; const h = HEADS[which], off = (y) => R(((h.at[1] - y) / 21) * k), pad = 4;
  g = grid(h.px.map((r, y) => ('.'.repeat(pad + off(y)) + r).padEnd(36, '.')).join('\n'), HP);
  g.pivot = [h.at[0] + pad, h.at[1]]; g.tips = h.tips.map(([x, y]) => [x - h.at[0] + off(y), y - h.at[1]]); cache.set(id, g); return g;
}
const LOZ = '..ab.. ..ab.. .aabb. aaabbb bbbccc .bbcc. ..bc.. ..bc..'.split(' ');   // a lozenge cut like a gem: lit from the left, the foot of it in shadow
const lozenge = (L, x, y, Rp, chip) => LOZ.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.' && !(chip && i > 2 && j > 4)) L.px(x + i, y + j, Rp[{ a: 2, b: 1, c: 0 }[c]]); }));
const GILT = [MUST[2], MUST[3], MUST[4]], FROST = [STEEL[2], STEEL[3], STEEL[4]];

// ---------------------------------------------------------------- the coil
// NT turns of steel wire along the curve q (four control points, world): each turn a dark stroke round the back and a
// lit one across the front, nearer the eye and so lower; u0..u1: the part of it to draw
const NT = 7;
function coil(L, Q, q, u0 = 0, u1 = 1, r = 4.6) {
  const at = (t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * q[0][i] + 3 * u * u * t * q[1][i] + 3 * u * t * t * q[2][i] + t * t * t * q[3][i]); };
  const N = NT * 40, len = [0]; let p = at(0); for (let i = 1; i <= 60; i++) { const w = at(i / 60); len.push(len[i - 1] + hypot(...sub(w, p))); p = w; }
  const even = (u) => { const d = u * len[60]; let i = 1; while (i < 60 && len[i] < d) i++; return (i - 1 + (d - len[i - 1]) / (len[i] - len[i - 1] || 1)) / 60; };   // the turns lie evenly along it
  const flat = Math.min(0.34, (len[60] / NT) * 0.045), W = (u) => { const t = even(u), a = at(max(0, t - 0.01)), b = at(min(1, t + 0.01)), v = sub(b, a), l = hypot(...v) || 1, T1 = [v[0] / l, v[1] / l], n = [-T1[1], T1[0]], f = u * NT * 2 * PI + 0.4, e = u < 0.04 || u > 0.96 ? 0.7 : 1; return { p: add(add(at(t), n, r * e * cos(f)), T1, -r * flat * (0.2 + 0.8 * Math.abs(T1[1])) * sin(f)), front: sin(f) > 0, lit: cos(f), o: Math.abs(T1[0]) > Math.abs(T1[1]) ? [-Math.sign(T1[0]), 0] : [0, 1] }; };
  for (const front of [false, true]) { let prev = null; for (let i = 0; i <= N; i++) { const u = i / N; if (u < u0 || u > u1) { prev = null; continue; } const w = W(u), x = Q(w.p).map(R); if (w.front === front && prev) {
    if (front) { L.line(prev[0] + w.o[0], prev[1] + w.o[1], x[0] + w.o[0], x[1] + w.o[1], STEEL[2]); L.line(prev[0], prev[1], x[0], x[1], STEEL[Math.abs(w.lit) > 0.86 ? 4 : Math.abs(w.lit + 0.1) < 0.45 ? 6 : 5]); } else L.line(prev[0], prev[1], x[0], x[1], STEEL[1]); } prev = w.front === front ? x : null; } }
}

// ---------------------------------------------------------------- one key
// p: lid (degrees open), free ([x, y, degrees]: the lid torn off, its hinge edge there), eyes (0 none, 1 narrow, 2 wide,
// 3 looking his way: in the dark of the box), h (which head), H (its neck), bend ([c1, c2] of the coil), over (from where along it the coil
// lies over the box's lip), axis (the way his neck points: 180 up), lean, crank (eighths of a turn), sq, off
const X0 = -13, X1 = 8, DX = 4, DY = -3, LID = 22;
const base = () => ({ lid: 0, h: null, H: null, crank: 0, sq: 0, off: [0, 0], axis: 180, lean: 0, eyes: 0 });
function paint(st, f, p, was) {
  const { P } = st, j = f.j, o = p.off, Q = (q) => P(add(q, o)), top = -20 + p.sq, H = p.H;
  const ln = (L, a, b, c) => { const A = Q(a).map(R), B = Q(b).map(R); L.line(A[0], A[1], B[0], B[1], c); }, quad = (L, pts, c) => L.poly(pts.map(Q), c);
  // the lid as a plate hinged along the box's left edge: its painted top, or the blue lining, whichever the eye is on
  const lid = (L, hg, deg) => {
    const a = (deg * PI) / 180, d = [cos(a), -sin(a)], v = [DX, DY], e = add(hg, d, LID), n = [d[1], -d[0]], outer = d[0] * v[1] - d[1] * v[0] < 0;
    quad(L, [hg, e, add(e, v), add(hg, v)], outer ? TIN[4] : STEEL[2]);
    if (outer) { ln(L, add(hg, v), add(e, v), BRASS[6]); ln(L, add(add(hg, v, 0.5), d, 3), add(add(e, v, 0.5), d, -3), TIN[3]); } else { ln(L, add(hg, v), add(e, v), BRASS[3]); ln(L, add(add(hg, v, 0.55), d, 3), add(add(e, v, 0.55), d, -3), STEEL[4]); }
    ln(L, e, add(e, v), BRASS[outer ? 4 : 5]);
    for (const [k, c] of [[0, BRASS[5]], [1, TIN[2]]]) ln(L, add(hg, n, -k), add(e, n, -k), c);   // its near edge, two px of tin and gilt
    const kb = Q(add(mix(hg, e, 0.62), n, 1.6)).map(R); if (outer && deg < 30) { L.rect(kb[0] + 1, kb[1] - 3, 3, 2, BRASS[5]); L.px(kb[0] + 2, kb[1] - 3, BRASS[6]); }
  };
  const HG = [X0, top - 1], shut = p.lid < 26 && !p.free, q4 = H ? [[-1, top + 1], ...(p.bend || [mix([-1, top], H, 0.33), mix([-1, top], H, 0.66)]), H] : null;

  // ---- behind: the open lid; the dark mouth of the box, its back rim
  if (!shut && !p.free) st.part((L) => lid(L, HG, p.lid), { sep: BLK[0] });
  st.part((L) => {
    quad(L, [[X0, top], [X1, top], [X1 + DX, top + DY], [X0 + DX, top + DY]], BLK[0]);
    if (shut && p.lid > 0) { const a = (p.lid * PI) / 180, e = add(HG, [cos(a), -sin(a)], LID); quad(L, [[X0, top], [X1, top], [X1, e[1]], e, HG], BLK[0]); quad(L, [[X1, top], [X1 + DX, top + DY], add(e, [DX, DY]), [X1, e[1]]], BLK[0]); }
    else if (!shut) { ln(L, [X0 + DX, top + DY], [X1 + DX, top + DY], BRASS[3]); ln(L, [X0 + DX, top + DY + 1], [X1 + DX - 1, top + DY + 1], TIN[1]); ln(L, [X0, top], [X0 + DX, top + DY], BRASS[4]); }
  });
  // ---- the coil, up out of the mouth; the head while it is still down in the box
  const inBox = p.h === 'peek';
  if (H && !inBox) st.part((L) => coil(L, Q, q4, 0, 1), { sep: BLK[0] });
  // the bells, each on its thong: left behind sideways, thrown up as he drops (and as he comes up out of the box)
  const bells = (L, g, at) => { const v = was ? sub(H, was) : [0, 0], up = inBox || v[1] > 6, sx = max(-1.6, min(1.6, -v[0] * 0.16));
    for (const t of g.tips) { const d = p.lying ? [0.2, 1] : [inBox ? 0 : t[0] > 0 ? max(-0.3, sx) : min(0.3, sx), up ? -1 : 1], l = hypot(...d), a = Q(add(at, t)).map(R), b = [R(a[0] + (d[0] / l) * 3), min(R(a[1] + (d[1] / l) * 3), st.frame.oy - 2)]; L.line(a[0], a[1], b[0], b[1], BONE[1]); L.rect(b[0] - 1, b[1] - 1, 3, 3, BRASS[4]); L.rect(b[0], b[1] - 1, 2, 2, BRASS[5]); L.px(b[0], b[1] - 1, BRASS[6]); L.px(b[0], b[1] + 1, BRASS[1]); } };
  const wear = (L, q) => { const g = head(p.h, p.lean); st.stamp(L, g, g.pivot, add(q, o)); };
  if (inBox) { st.part((L) => { const g = head('peek', p.lean); st.stamp(L, g, g.pivot, add(H, o)); }, { sep: BLK[0] }); st.part((L) => bells(L, head('peek', p.lean), H), { sep: BLK[0] }); }

  // ---- the crank at its back, turning toward you and away; the box
  const crank = (L) => { const ax = [X0 - 4, -10], a = (p.crank * PI) / 4, y = R(-6 * cos(a)), fr = sin(a) > -0.2; ln(L, [X0, -10], ax, BRASS[4]); ln(L, [X0, -9], add(ax, [0, 1]), BRASS[2]); ln(L, ax, add(ax, [0, y]), STEEL[fr ? 5 : 3]); ln(L, add(ax, [-1, 0]), add(ax, [-1, y]), STEEL[fr ? 3 : 2]); const k = Q(add(ax, [0, y])).map(R); L.rect(k[0] - 5, k[1] - 1, 5, 3, BONE[fr ? 3 : 2]); L.rect(k[0] - 5, k[1] - 1, 5, 1, BONE[fr ? 5 : 3]); L.px(k[0] - 5, k[1] + 1, BONE[1]); };
  st.part(crank, { sep: BLK[0] });
  st.part((L) => {
    quad(L, [[X1, top], [X1 + DX, top + DY], [X1 + DX, -4], [X1, -1]], TIN[1]); ln(L, [X1 + DX, top + DY], [X1 + DX, -4], TIN[0]); ln(L, [X1 + 1, top], [X1 + DX, top + DY], BRASS[3]); ln(L, [X1 + 1, -2], [X1 + DX, -5], BRASS[1]);   // its side, in shadow
    for (const y of [-14, -7]) { const c = Q([X1 + 2, y]).map(R); L.rect(c[0], c[1] - 3, 1, 5, MUST[1]); L.rect(c[0] + 1, c[1] - 2, 1, 3, MUST[1]); }
    sculpt(L, [[X0, top], [X1, top], [X1, -1], [X0, -1]].map(Q), TIN, { bevel: 2, base: 0.5, contrast: 0.6 });
    for (const y of [top, -2]) { ln(L, [X0, y], [X1, y], BRASS[5]); ln(L, [X0, y + 1], [X1, y + 1], BRASS[2]); } for (const x of [X0, X1 - 1]) { ln(L, [x, top], [x, -1], BRASS[x < 0 ? 5 : 3]); ln(L, [x + 1, top], [x + 1, -1], BRASS[x < 0 ? 3 : 2]); }
    for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) { const q = Q([X0 + 2 + c * 6, top + 2 + r * 8]).map(R); lozenge(L, q[0], q[1], (c + r) & 1 ? FROST : GILT, c === 2 && r === 1); }   // harlequin; one has flaked
    for (const [x, y] of [[X0, top], [X1 - 1, top], [X0, -2], [X1 - 1, -2]]) { const q = Q([x, y]).map(R); L.rect(q[0], q[1], 2, 2, BRASS[4]); L.px(q[0], q[1], BRASS[6]); }
  }, { sep: BLK[0] });
  // ---- shut or rattling: the lid on it, and what looks out from under
  if (shut) { st.part((L) => lid(L, HG, p.lid), { sep: BLK[0] }); if (p.eyes) st.part((L) => { const h = p.eyes > 1 ? 3 : 2; for (const x of [0, 5]) { const q = Q([x + (p.eyes > 2 ? 1 : 0), top - 1]).map(R), y = q[1] - h + (h > 2 && x < 3 ? 1 : 0), n = h > 2 && x < 3 ? 2 : h; L.rect(q[0], y, 3, n, EYE); L.px(q[0] + (x < 3 ? 2 : 0), y, BLK[0]); } }); }
  if (H && p.over !== undefined) st.part((L) => coil(L, Q, q4, p.over, 1), { sep: BLK[0] });

  // ---- the lid torn off
  if (p.free) st.part((L) => lid(L, [p.free[0], p.free[1]], p.free[2]), { sep: BLK[0] });
  // thrown: two hard streaks off the cap, back along the way it came
  if (p.streak) st.part((L) => { for (const [x, y, n, c] of [[-4, -16, 27, BONE], [-5, -11, 30, TIN]]) for (let i = 0; i < n; i++) { const q = P([H[0] + x - i, H[1] + y - (i * i) / 130]).map(R), t = i / n; L.rect(q[0], q[1], 1, t < 0.55 ? 2 : 1, c[t < 0.35 ? 4 : t < 0.75 ? 3 : 2]); } }, { sep: BLK[0] });
  // ---- his ruff and his head
  if (H && !inBox) {
    st.part((L) => { const J = joint(P(add(add(H, o), dir(p.axis), p.axis < 120 ? -1.4 : 0)), p.axis, 5); for (let i = 0; i < 6; i++) { const t = -7.5 + i * 3; L.poly(J.pts([[2, t - 1.7], [2, t + 1.7], [-1.4, t + 1.7], [-4.2, t], [-1.4, t - 1.7]]), i & 1 ? TIN[3] : BONE[4]); const e = J.at(-3, t).map(R); L.px(e[0], e[1], i & 1 ? TIN[2] : BONE[2]); } }, { sep: BLK[0] });
    st.part((L) => wear(L, H), { sep: BLK[0] }); st.part((L) => bells(L, head(p.h, p.lean), H), { sep: BLK[0] });
  }
  if (p.dust) st.part((L) => puff(L, P([p.dust, -1]), 6, j, DUST));
  if (f.live && p.hit) st.hit(p.hit[0], p.hit[1], 10); else st.aim(H ? add(H, [0, -10]) : [2, top - 2]);
  return st.done({ keep: (c) => GLOW.has(c) });
}

function poseOf(f) {
  const p = base(), { name, j } = f; p.crank = j;
  if (name === 'idle') { p.lid = [0, 0, 0, 0, 0, 5, 1, 0][j]; }
  else if (name === 'walk') { p.lid = [0, 8, 2, 9, 0, 7, 2, 10][j]; p.sq = j & 1 ? 0 : 1; }
  else if (name === 'pop') {   // the lid lifted, dropped, lifted higher, with eyes in the dark under it; thrown half back, the cap and the brow over the rim; and out
    p.lid = T([10.5, 2, 18.5, 4, 21, 70, 88, 112, 120, 114], j); p.eyes = T([1, 0, 2, 0, 3, 0], j); p.sq = T([0, 1, 0, 1, 0, 0, 1, 2, 0], j); p.crank = j * 2;
    p.off = T([[0, 0], [0, 0], [1, -1], [0, 0], [-1, -2], [1, -3], [0, 0]], j);   // (the whole box jumps with it)
    if (j === 5 || j === 6) { p.h = 'peek'; p.H = [0, j === 5 ? -23 : -27]; } if (j > 6) { p.h = ['rise', 'rise', 'wide'][j - 7]; p.H = [[1, -50], [2, -66], [0, -59]][j - 7]; }
  } else if (name === 'out') {   // he sways on it, the coil leading and the head a beat behind
    const a = (j * PI) / 6; p.lid = 114 + R(2 * sin(a)); p.H = [8 * sin(a), -61 - 4 * cos(2 * a)]; p.lean = R(-2.4 * cos(a - 0.5)); p.h = j % 6 < 3 ? 'grin' : 'wide'; p.bend = [[-1 + 5 * sin(a + 1.1), -34], [6.5 * sin(a + 0.6), -48]]; p.crank = j / 1.5;
  } else if (name === 'snap') {   // he coils down behind the box, thrown back, the mouth wide (held); is thrown the length of it, jaws open, and they shut; lies spent
    p.lid = T([120, 142, 158, 161, 134, 112, 108, 116, 113, 114, 114], j); p.h = ['wide', 'back', 'back', 'back', 'bite', 'snap', 'snap', 'side', 'side', 'side', 'grin'][j];
    p.H = [[-5, -54], [-11, -42], [-14, -35], [-13, -34], [20, -30], [27, -27], [29, -16], [25, -11], [25, -13], [25, -11], [7, -50]][j]; p.lean = j ? 0 : -3; p.off = [T([0, 0, 0, 0, -2, -1, 0], j), 0];   // (the box kicks back from the throw)
    if (j > 0 && j < 4) p.bend = [[-3, -29], [-12, -27]];
    if (j > 3 && j < 10) { p.axis = [100, 95, 70, 80, 80, 80][j - 4]; p.bend = [[[-2, -46], [8, -40]], [[-3, -40], [12, -36]], [[-2, -40], [16, -40]], [[0, -42], [18, -40]], [[1, -39], [18, -36]], [[0, -41], [18, -39]]][j - 4]; p.over = 0.3; p.lying = j > 6; p.streak = j === 4; }
  } else if (name === 'sink') { p.lid = T([106, 72, 0, 4], j); p.sq = T([0, 1, 2, 0], j); if (j === 0) { p.h = 'wide'; p.H = [0, -40]; p.lean = 1; } if (j === 1) { p.h = 'peek'; p.H = [0, -20]; } }
  else if (name === 'hurt') { p.off = [T([-2, 1], j), 0]; p.lid = T([12, 3], j); p.eyes = j ? 0 : 1; }
  else if (name === 'death') {   // the coil lets go for good: the lid torn off its hinge and tumbling, the head flung over the side of the box; the coil quivers, and is still
    p.crank = min(j, 4); p.lid = 96; if (j > 0) p.free = [[-19, -38, 140], [-24, -41, 176], [-30, -22, 262], [-38, -2, 0], [-38, -2, 9], [-38, -2, 0], [-38, -2, 0], [-38, -2, 0], [-38, -2, 0]][j - 1];
    p.h = ['rise', 'rise', 'back', 'bite', 'dead', 'dead', 'dead', 'dead', 'dead', 'dead'][j]; p.H = [[0, -34], [1, -64], [16, -52], [23, -32], [25, -11], [26, -15], [25, -11], [25, -11], [25, -11], [25, -11]][j]; p.sq = j > 3 ? 1 : 0;
    if (j > 1) { const w = [0, 0, 0, 0, -4, 5, -4, 3, -2, 0][j]; p.axis = [180, 180, 150, 110, 80, 80, 80, 80, 80, 80][j]; p.bend = j === 2 ? [[-2, -40], [6, -46]] : [[-1 + w * 0.5, -42 + w * 0.4], [17 + w, -40 - w * 0.7]]; p.over = j > 2 ? 0.3 : undefined; p.lying = j > 3; } p.dust = j === 4 ? 36 : 0;
  }
  if (f.live) p.hit = name === 'snap' ? (j === 4 ? [[8, -32], [31, -32]] : [[8, -30], [36, -29]]) : [[0, -24], [p.H[0], p.H[1] - 12]];
  return p;
}
const LOOP = { out: 12 };
const key = (st, f) => { const n = LOOP[f.name], b = f.j || n ? poseOf({ ...f, live: 0, j: n ? (f.j + n - 1) % n : f.j - 1 }) : null; return paint(st, f, poseOf(f), b && b.H); };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 4, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      pop: clip(K, 'pop', 10, [5, 3, 5, 3, 6, 4, 8, 3, 3, 4], key, { live: [7, 8, 9], ev: { 7: 'boing' } }),
      out: clip(K, 'out', 12, 2, key, { loop: true, live: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }),
      snap: clip(K, 'snap', 11, [3, 5, 5, 5, 3, 4, 5, 5, 5, 5, 4], key, { live: [4, 5] }),
      sink: clip(K, 'sink', 4, [4, 4, 3, 3], key),
      hurt: clip(K, 'hurt', 2, [3, 6], key),
      death: clip(K, 'death', 10, [4, 5, 4, 4, 6, 5, 5, 5, 5, 12], key, { ev: { 1: 'boing' } }),
    },
  };
}
