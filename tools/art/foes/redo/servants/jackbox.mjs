// The Jack-in-the-Box (the Household), remade from scratch. Shut, a low painted tin box: wine panels in tarnished gold
// borders, a pale blue lozenge, a crank at its back that turns by itself. Sprung, a leering jester's head on a long
// steel spring: a chalk face, a hooked nose and chin, uneven teeth, a two-horned cap. The cap's two tails and their
// bells are cloth the game hangs on it (src/foes/redo/jackbox.js).
import { clip, sculpt, add, dir, mix, grid, R, PAL } from '../_kit.mjs';
import { T, puff, turn, turnPivot } from './_doll.mjs';

const K = { w: 10, h: 22 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const TIN = G.wine, BRASS = G.brass, BLUE = G.frost, STEEL = G.steel, BLK = G.black, PO = G.porcelain, BONE = D.bone, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const HP = { g: BRASS[6], G: BRASS[4], W: TIN[3], w: TIN[2], B: BONE[4], b: BONE[2], k: BLK[0], 3: PO[2], 4: PO[3], 5: PO[4], o: D.rosy[3], r: G.motley[3], t: BONE[5], y: G.mustard[5], Y: G.mustard[4] };
const ROWS = (v) => [
  '......wWWW....BBb.......', '....wWWWWWW.BBBBBBb.....', '...wWWWWWWWBBBBBBBBb....', '..wWWW.wWWWBBBB..BBBb...', '.wWW...wWWWBBBB...bBBb..', '.wW...kkkkkkkkkkk..bBb..',
  'gGw..k4455555555k...bB..', 'gG...k445k55555k5k..gG..', '.....k45yyk555kyy5k.gG..', '.....k455Yyk55kYy55k....', '.....k4555555555555k....', '.....k45o55555555555kk..',
  '.....k4555555555555555k.', '.....k445555555554444k..', '.....k4krrrrrrrrrrk5k...', '.....k4ktktttkttktk4k...', '.....k44kkkkkkkkkk44k...', v ? '......k4kkkkkkkkkk45kk..' : '......k4krtttktrrk45kk..',
  '......k44krrrrrk445555k.', '.......k4444444445555k..', '........kk3444443kkkk...', '..........k3443k........'];
const HEADS = [0, 1].map((v) => grid(ROWS(v).join('\n'), HP)), LYING = turn(HEADS[0], 1), LPIV = turnPivot(HEADS[0], [13, 21], 1), FACE = grid(['..44444..', '.4445444.', '44k444k44', '444444444', '4r44444r4', '.4rrrrr4.', '..44444..'].join('\n'), { 4: PO[3], 5: PO[4], k: BLK[0], r: G.motley[3] });

// p: lid (degrees open), head ([x, y] of its neck, or null: in the box), mouth, crank (0..3), sq, off, lie, lidOff
const base = () => ({ lid: 0, head: null, mouth: 0, crank: 0, sq: 0, off: [0, 0] });
function paint(st, f, p) {
  const { P } = st, j = f.j, o = p.off, Q = (q) => P(add(q, o)), top = -19 + p.sq, H = p.head;
  const ln = (L, a, b, c) => { const A = Q(a).map(R), B = Q(b).map(R); L.line(A[0], A[1], B[0], B[1], c); };
  if (H) st.part((L) => {   // the spring: a zigzag of steel from the box's mouth to the neck
    const a = [0, top + 2], n = Math.max(3, Math.round(Math.hypot(H[0] - a[0], H[1] - a[1]) / 4.5)), d = [H[0] - a[0], H[1] - a[1]], m = Math.hypot(d[0], d[1]) || 1, nx = -d[1] / m, ny = d[0] / m; let prev = a;
    for (let i = 1; i <= n; i++) { const c = mix(a, H, i / n), q = i === n ? H : add(c, [nx, ny], i & 1 ? 4 : -4); ln(L, prev, q, STEEL[i & 1 ? 5 : 3]); ln(L, add(prev, [0, 1]), add(q, [0, 1]), STEEL[i & 1 ? 4 : 2]); prev = q; }
  });
  st.part((L) => {   // the crank at its back, and the box
    const ax = [-12, -10], h = add(ax, [[-3, -6, -3, 0][p.crank & 3], [-6, 0, 6, 0][p.crank & 3]]); for (const d of [0, 1]) { ln(L, [-10, -10 + d], add(ax, [0, d]), STEEL[3]); ln(L, add(ax, [d, 0]), add(h, [d, 0]), STEEL[5 - d * 2]); } const k = Q(h).map(R); L.rect(k[0] - 4, k[1] - 1, 5, 3, BONE[3]); L.rect(k[0] - 4, k[1] - 1, 5, 1, BONE[5]); L.px(k[0] - 4, k[1] + 1, BONE[1]); const xq = Q(ax).map(R); L.rect(xq[0] - 1, xq[1] - 1, 3, 3, BRASS[4]); L.px(xq[0] - 1, xq[1] - 1, BRASS[6]);
    L.poly([[6, top], [10, top - 3], [10, -4], [6, -1]].map(Q), TIN[1]); ln(L, [10, top - 3], [10, -4], TIN[0]); ln(L, [8, top - 1], [8, -3], TIN[0]);   // its side, in shadow
    sculpt(L, [[-10, top], [6, top], [6, -1], [-10, -1]].map(Q), TIN, { bevel: 2, base: 0.56, contrast: 0.66 });
    for (const y of [top, -2]) { ln(L, [-10, y], [6, y], BRASS[4]); ln(L, [-10, y + 1], [6, y + 1], BRASS[2]); } for (const x of [-10, 5]) { ln(L, [x, top], [x, -1], BRASS[x < 0 ? 5 : 3]); ln(L, [x + 1, top], [x + 1, -1], BRASS[x < 0 ? 3 : 2]); }
    const c = Q([-2, (top - 1) / 2]).map(R); L.blit(FACE, c[0] - 4, c[1] - 3); L.rect(c[0] + 2, c[1] - 3, 3, 2, TIN[1]); L.px(c[0] + 1, c[1] - 2, STEEL[3]); L.rect(c[0] - 4, c[1] + 2, 2, 2, TIN[1]); L.px(c[0] - 2, c[1] + 3, STEEL[3]); L.px(c[0] + 3, c[1] + 1, TIN[2]);   // a painted face, peeling
    for (const [x, y] of [[-7, top + 3], [3, top + 3], [-7, -4], [3, -4]]) { const q = Q([x, y]).map(R); L.px(q[0], q[1], BRASS[6]); }
    if (p.lid > 10 || p.lidOff) L.poly([[-9, top], [5, top], [8, top - 3], [-6, top - 3]].map(Q), BLK[0]);
    else { const up = p.lid > 0 ? 1 : 0; L.poly([[-10, top - up], [6, top - up], [10, top - 3 - up], [-6, top - 3 - up]].map(Q), TIN[4]); ln(L, [-10, top - up], [6, top - up], BRASS[5]); ln(L, [-6, top - 3 - up], [10, top - 3 - up], BRASS[6]); ln(L, [6, top - up], [10, top - 3 - up], BRASS[3]); const kb = Q([1, top - 3 - up]).map(R); L.rect(kb[0], kb[1] - 2, 2, 2, BRASS[6]); }
  }, { sep: BLK[0] });
  st.part((L) => {   // the lid, on its hinge at the back (or off, on the floor)
    if (p.lidOff) { sculpt(L, [[-34, -4], [-15, -4], [-15, -1], [-34, -1]].map(P), TIN, { bevel: 1.5 }); const a = P([-34, -4]).map(R); L.rect(a[0], a[1], 19, 1, BRASS[5]); return; }
    if (p.lid <= 10) return; const hg = [-7, top - 3], d = [Math.cos((p.lid * Math.PI) / 180), -Math.sin((p.lid * Math.PI) / 180)], e = add(hg, d, 20), n = [d[1], -d[0]];
    sculpt(L, [hg, e, add(e, n, 3), add(hg, n, 3)].map(Q), TIN, { bevel: 1.5, base: 0.56, contrast: 0.66 }); ln(L, add(hg, n, 2.4), add(e, n, 2.4), BRASS[5]); ln(L, hg, e, BRASS[2]); const kb = Q(add(mix(hg, e, 0.5), n, 3.4)).map(R); L.rect(kb[0] - 1, kb[1] - 1, 2, 2, BRASS[6]);
  }, { sep: BLK[0] });
  if (H) st.part((L) => {   // his ruff and his head
    const q = add(H, o);
    if (p.lie) { st.stamp(L, LYING, LPIV, q); return; }
    for (let i = -3; i <= 3; i++) { const c = P(add(q, [i * 3 + 1, 1])).map(R); L.poly([[c[0] - 2, c[1] - 2], [c[0] + 2, c[1] - 2], [c[0], c[1] + 2]], i & 1 ? TIN[3] : BONE[4]); L.px(c[0] - 1, c[1] - 2, BONE[5]); }
    st.stamp(L, HEADS[p.mouth], [13, 21], q);
  }, { sep: BLK[0] });
  if (p.dust) st.part((L) => puff(L, P([p.dust, -1]), 6, j, DUST));
  const hc = H ? add(add(H, o), [1, -11]) : [0, -12];
  if (f.live && H) st.hit(add([0, top - 4], o), hc, 11); else st.aim(hc);
  return st.done({ anch: { capA: H && !p.lie ? add(add(H, o), [-12, -13]) : [0, -10], capB: H && !p.lie ? add(add(H, o), [8, -12]) : [0, -10] } });
}

function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { p.crank = j; p.lid = j === 2 ? 5 : 0; p.off = [0, 0]; }
  else if (name === 'pop') { p.crank = j; p.lid = T([7, 0, 70, 112, 118, 114], j); p.sq = T([0, 2, 0, 0, 0, 0], j); p.head = T([null, null, [0, -32], [1, -58], [2, -70], [0, -62]], j); p.mouth = j >= 3 ? 1 : 0; }
  else if (name === 'out') { const a = (j * Math.PI) / 3; p.lid = 114; p.head = [R(9 * Math.sin(a)), R(-61 - 4 * Math.cos(2 * a))]; p.mouth = j & 1; p.crank = j; }
  else if (name === 'snap') {   // he draws right back on his spring, his mouth wide (held); and is thrown the length of it at him
    p.lid = 114; p.head = T([[-4, -64], [-10, -62], [-13, -58], [30, -30], [36, -27], [32, -13], [30, -11], [8, -48]], j); p.mouth = j >= 1 && j <= 4 ? 1 : 0; p.crank = j;
  } else if (name === 'sink') { p.lid = T([110, 60, 0], j); p.head = T([[0, -42], [0, -27], null], j); p.sq = j === 2 ? 1 : 0; }
  else if (name === 'hurt') { p.off = [T([-1, 1], j), 0]; p.lid = 6; }
  else if (name === 'death') {   // the spring lets go for good: the lid off, his head on the floor on the end of it
    const k = Math.min(j, 7); p.lid = T([30, 118, 118, 0, 0, 0, 0, 0], k); p.lidOff = k >= 3; p.head = T([[0, -30], [0, -68], [15, -52], [25, -30], [26, -13], [26, -12], [26, -12], [26, -12]], k); p.mouth = k < 3 ? 1 : 0; p.lie = k >= 4; p.sq = k >= 3 ? 2 : 0; p.dust = k === 4 ? 34 : 0;
  }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 4, 8, key, { loop: true }),
      walk: clip(K, 'walk', 4, 8, (st, f) => key(st, { ...f, name: 'idle' }), { loop: true }),
      pop: clip(K, 'pop', 6, [5, 5, 4, 3, 3, 4], key, { live: [3, 4, 5], ev: { 3: 'boing' } }),
      out: clip(K, 'out', 6, 4, key, { loop: true, live: [0, 1, 2, 3, 4, 5] }),
      snap: clip(K, 'snap', 8, [3, 5, 10, 3, 4, 10, 10, 4], key, { live: [3, 4] }),
      sink: clip(K, 'sink', 3, [4, 4, 6], key, { ev: { 2: 'bang' } }),
      hurt: clip(K, 'hurt', 2, [3, 6], key),
      death: clip(K, 'death', 8, [4, 5, 4, 4, 6, 7, 8, 17], key, { ev: { 1: 'boing' } }),
    },
  };
}
