// The townsfolk of Bellmourn other than the smith: eight traders and four of the town's own. Each is a man or a woman of
// the make of Lord Straker (tools/art/folk/: a body in three dimensions on a build of its own, cloth that hangs, a head
// and hands pixelled by hand), and each is a spec here: a build, what he wears, what he holds, and four clips:
//   idle     a breath, a blink, the weight going from leg to leg
//   gesture  his trade's flourish: he gathers for it, does it, and it dies away in his clothes
//   talk     a word, with his head and his hands in it
//   walk     the stroll before the stall, a gait of his own
// The clips' lengths in ticks, their loops and `move` are the game's (src/folk.js): keep them. All face right.
import { clamp, lerp, Img } from './px.mjs';
import { add } from './rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from './palette.mjs';
import { B0, G, ANK, peel, mat, ix, surf, standOf, drawLeg, drawArm, drawTrunk, drawNeck, drawWrap, drawRings, cloths, frameOf, rimOf, norm2 } from './folk/body.mjs';
import { makeHead, holdOf } from './folk/heads.mjs';
import { LOOK } from './folk/look.mjs';
import { IT, stamp, bar } from './folk/props.mjs';
import { clip, idle, stroll, dress } from './folk/moves.mjs';

const GOLD = E.gold, IRON = E.iron, WOOD = E.wood, SILV = A.silver, LIN = A.linen, rnd = Math.round, R2 = (q) => [rnd(q[0]), rnd(q[1])];
const COAL = [F.black[1], F.black[3], F.black[4], F.grey[3], F.grey[4]];   // black cloth, lifted so its planes read against the night

// ---------------------------------------------------------------- stuffs
export const M = {
  skin: mat(H.skin, 2), skinD: mat(F.skinD, 3), skinP: mat(F.skinP, 2), pale: mat(A.ivory, 2), linen: mat(LIN, 3), white: mat(A.ivory, 3), cream: mat(F.cream, 3), brown: mat(E.wood, 2), brownD: mat(E.wood, 1), rust: mat(F.apron, 3), hide: mat(H.leather, 3), hideD: mat(H.leather, 2),
  trouser: mat(H.trouser, 1), grey: mat(F.grey, 2), slate: mat(F.slate, 2), indigo: mat(F.indigo, 2), crimson: mat(A.crimson, 2), grass: mat(E.grass, 3), ochre: mat(F.ochre, 3), teal: mat(F.teal, 3), coal: mat(COAL, 1), horn: mat(A.horn, 2), plum: mat(A.plum, 2), olive: mat(F.olive, 3), steel: mat(H.steel, 2, [0.22, 0.7, 0.96]),
};
// a hanging cloth's folds: wedges of shadow that open towards the hem, a lit lip on the light's side of each. o: { hem: [px, ramp],
// folds (the hem's thread is lit on the folds only), line (the stuff inside), pl (threads to a fold), from (how far down they start) }
export const drape = (S, o = {}) => (q) => {
  const { t, end, jj, v, a } = q; if (q.back) return (o.line || S)(v - 0.25, -1);
  const f = (((jj + (o.off || 0)) / (o.pl || 2)) % 1 + 1) % 1; if (o.folds && end < o.hem[0]) return o.hem[1][f >= 0.42 && f < 0.8 && v > 0.4 ? 3 : 2];
  if (o.hem && end < o.hem[0]) return o.hem[1][q.near || Math.abs(a) > 150 ? (v > 0.5 ? 4 : 3) : 2]; if (o.hem && end < o.hem[0] + 1) return S(v, -1);
  const w = clamp((t - (o.from ?? 0.2)) * 0.62, 0, 0.42); let d = 0; if (f < w) d = -1; else if (f < w + 0.2 && t > 0.3 && v > 0.3) d = 0.5;
  return S(v + (d > 0 ? 0.22 : 0), d < 0 ? -1 : 0);
};

// ---------------------------------------------------------------- the generic figure
export function drawPerson(V, g, p, X, S) {
  if (S.legs) { drawLeg(V, g, g.legF, true, S.legs); drawLeg(V, g, g.legN, false, S.legs); }
  for (const [n, C] of Object.entries(S.cloth || {})) if (!C.skip || !C.skip(p)) cloths(V, p, S, n, C.paint, C.group || G.skirt, { bias: C.bias || 0 });
  drawTrunk(V, g, p, S.trunk);
  const held = (h, r, hand, X) => { for (const it of [].concat(h || [])) { const a = IT[it.k](V, r.at, r.hz, it); if (a && /crystal|lantern/.test(it.k)) X.anchors.glow = R2(a); } };
  const front = p.front ?? S.front;
  if (!p.noF) { const aF = drawArm(V, g, g.armF, true, { ...S.arm, ...S.armF, shape: p.handF || 'open', front, swing: p.swingF, z: p.zF });   // noF: the far arm is behind whoever is held in it
    if (S.held) S.held('F', aF); held(p.holdF, aF, g.armF.hand, X); }
  const aN = drawArm(V, g, g.armN, false, { ...S.arm, ...S.armN, shape: p.handN || 'open', swing: p.swingN, z: p.zN });
  if (S.held) S.held('N', aN); held(p.holdN, aN, g.armN.hand, X);
  if (S.neck !== 0) drawNeck(V, g, S.skin, S.neck);
  headOn(V, g, p, S);
  if (S.collar) S.collar(V, g, p, X);
  if (S.extra) S.extra(V, g, p, X);
  X.anchors.head = R2(add(g.neck, g.up, 8));
}
export function headOn(V, g, p, S) {
  const h = S.head[p.hold || holdOf(p.hd || 0)][p.face || 'n'] || S.head.level.n, le = p.lean || 0, u = norm2([g.up[0] * 0.55, g.up[1] * 0.55 - 0.45]), f = [-u[1], u[0]], nb = [g.neck[0] - Math.max(0, le) * 0.03, g.neck[1]], hb = add(add(nb, u, 3.1 + (S.headU || 0)), f, 0.7 + (S.headF || 0)), x = rnd(hb[0] - h.px), y = rnd(hb[1] - h.py + (p.hy || 0));
  V.sprite(h.im, x, y, p.headZ ?? 8.6, G.head); if (S.maneZ) V.sprite(h.im, x, y, p.maneZ ?? S.maneZ, G.head, null, h.py - 1); return [x, y];   // a mane from the jaw down lies over the shoulder's plate
}
// small things pinned to the trunk: a button, a buckle, a clasp
export const pin = (V, g, u, deg, rows, pal, o = {}) => { const q = surf(g, u, deg, 0.6); if (q[2] < -1) return null; stamp(V, rows, pal, q[0] + (o.dx || 0), q[1] + (o.dy || 0), (o.z ?? q[2]) + 1.2, G.small); return q; };
export const buttons = (V, g, us, deg, c, d) => { for (const u of us) pin(V, g, u, deg, ['a', 'b'], { a: c, b: d ?? c }); };

export const PEOPLE = {};
const LEN = { garrick: 114, stevie: 82, lily: 127, wren: 107, zafir: 108, jamie: 114, fortunato: 82, malakor: 113, bram: 93, jory: 99, silas: 71, dusty: 88 };   // each gesture's length in ticks
// how a spec becomes a person: his head, his pose, his clips, his clothes hung on them. o: { into (the table he goes into), free (his
// clips are as long as they are: only the town's own are held to the lengths above) }. The castle's people: castle_people.mjs
export function person(id, S, o = {}) {
  if (S.robe) S.legs.robe = true;
  S.id = id; S.B = { ...B0, ...S.B }; S.head = makeHead(id, LOOK[id]); S.draw = (V, g, p, X) => drawPerson(V, g, p, X, S);
  const base = { hip: [0, 0], lean: 2, yaw: 38, yawP: 22, fn: [-4.5, ANK, 0], ff: [6.5, ANK, 0], an: [-12, 24], af: [14, 26], hd: 0, face: 'n', ...S.pose }, P = (o) => ({ ...base, ...o });
  const C = { idle: idle(base, S.idle), gesture: clip(S.gesture(base, P), { tb: 3, max: 13 }), talk: clip(S.talk(base, P), { tb: 3, max: 6 }), walk: stroll({ ...base, ...S.walkPose }, { st: S.robe ? 2 : 3, t: S.robe ? 6 : 5, ...S.walk }) };
  if (!o.free) for (const [k, want] of [['idle', 103], ['gesture', LEN[id]], ['talk', id === 'dusty' ? 42 : 44], ['walk', S.robe ? 48 : 40]]) if (C[k].total !== want) throw new Error(`${id} ${k}: ${C[k].total} ticks, not ${want}`);
  if (S.more) Object.assign(C, S.more(base, P));
  S.clips = {}; for (const k of Object.keys(C)) S.clips[k] = dress(S, C[k]);
  (o.into || PEOPLE)[id] = S; return S;
}
// the talk most of them share: two words, the free hand opening on the first and turning over on the second
export const words = (o1, o2, o3) => (b, P) => [[P({ face: 'talk', ...o1 }), 5, 0], [P({ face: 'wide', ...o1, hy: 0 }), 6, 0], [P({ face: 'n', ...o2 }), 5, 0], [P({ face: 'wide', ...o2 }), 6, 0], [P({ face: 'talk', ...o2 }), 5, 0], [P({ face: 'smile', ...(o3 || o2) }), 8, 1, { tb: 4 }], [b, 5, 0]];

// ---------------------------------------------------------------- the traders
// Garrick Ironhand, weaponsmith: built like his own anvil, a linen shirt rolled to the elbow and open at the throat, a rust
// leather apron scorched at the hem, tall boots. He stands with a finished sword point down before him; he lifts it,
// sights along the edge, turns it to see the other, and sets it down.
person('garrick', {
  B: { shr: 8.9, cw: 1.12, cd: 1.1, ww: 1.08, arm: 1.2, leg: 1.08, ua: 9.4, torso: 17.6, hunch: 0.8 }, skin: M.skin,
  legs: { R: M.trouser, boot: M.hide, kind: 'tall' },
  arm: { S: M.linen, kind: 'rolled', skin: M.skin, hand: H.skin },
  cloth: { apron: { n: 9, kn: 7, a0: 112, a1: 244, u: 4.4, rf: 5.4, rs: 7, fl: 0.2, off: 0.6, pull: 0.9, damp: 0.76, drop: () => 23, rip: 0.7, group: G.apron, bias: 0.6, paint: (q) => (q.back ? F.apron[1] : q.edge < 0.22 || q.end < 1 ? F.apron[2] : q.end < 4.4 && q.end > 3.5 ? F.apron[2] : drape(M.rust, { pl: 3, off: 1, from: 0.35 })(q)) } },
  trunk: ({ u, s, as, v }) => { const bib = u > 4 && u < 13 && as < lerp(6.4, 4.2, clamp((u - 5) / 8));
    if (u > 3 && u < 5) return as < 7 ? M.rust(v, u > 4.3 ? 0 : -1) : M.hideD(v, 1);
    if (bib) return u > 12 ? M.rust(v, 1) : as > lerp(5.4, 3.2, clamp((u - 5) / 8)) ? F.apron[2] : M.rust(v);
    if (u >= 13 && Math.abs(as - lerp(3.6, 4.6, clamp((u - 13) / 4))) < 0.8) return M.rust(v, -0);
    if (u > 12.6 && as < (u - 12.4) * 0.62) return M.skin(v - 0.2, u > 16 ? -1 : 0);
    return M.linen(v, u < 6 ? -1 : 0); },
  extra: (V, g) => { pin(V, g, 2.4, 78, ['.kk.', 'aaab', 'bbbc', 'bbbc', 'cccc'], { k: F.grey[4], a: H.leather[4], b: H.leather[3], c: H.leather[1] }); },
  pose: { hip: [-0.8, 0], yaw: 42, hn: [9, -32.6], handN: 'fist', holdN: { k: 'sword', a: 0 }, hf: [10.4, -35.4], handF: 'fist' }, walkPose: { hf: undefined, af: [18, 30] },
  walk: { tw: 9, roll: 7, lean: 3, sw: 14, bob: 1.1, hold: (o, i, c, late) => { o.hn = [9 + c * 0.6, -35 - late]; o.holdN = { k: 'sword', a: 12 + c * 3 }; } },
  gesture: (b, P) => { const S1 = { yaw: 30, hf: [17, -53], handF: 'cup', front: true, face: 'squint' }; return [[b, 5, 1], [P({ hip: [0, -1.6], lean: 6, hd: 9, hn: [8, -30.4], hf: [9.5, -32.8], holdN: { k: 'sword', a: -3 } }), 7, 1], [P({ ...S1, hip: [-0.8, -0.4], lean: 1, hn: [2, -39], hf: [9, -43], holdN: { k: 'sword', a: 62 } }), 3, 1], [P({ ...S1, hip: [-1.4, 0.3], lean: -3, sy: 1, hn: [8, -47], holdN: { k: 'sword', a: 146 } }), 7, 1], [P({ ...S1, hip: [-1.2, 0], lean: -1, sy: 1, hn: [8, -46], holdN: { k: 'sword', a: 140 } }), 22, 0], [P({ ...S1, face: 'blink', hip: [-1.2, 0], lean: -1, sy: 1, hn: [8, -46], holdN: { k: 'sword', a: 140 } }), 4, 0], [P({ ...S1, hip: [-0.8, -0.4], lean: 1, hd: 0, yaw: 34, hn: [8, -45], hf: [17, -52], holdN: { k: 'sword', a: 140 } }), 21, 1], [P({ hip: [-0.4, -0.8], lean: 3, hn: [2, -39], hf: [9, -42], handF: 'cup', front: true, holdN: { k: 'sword', a: 62 } }), 3, 1], [P({ hip: [0, -1.2], lean: 5, hd: 9, hn: [9, -31.6], hf: [10, -34], holdN: { k: 'sword', a: 5 } }), 8, 1], [P({ hip: [-1, 0.2], lean: 1 }), 6, 0], [b, 7, 0]]; },
  talk: words({ hd: 0, lean: 4, hf: [15, -42], handF: 'open', elF: 1 }, { lean: 1, hf: [17, -38], handF: 'cup' }, { lean: 2 }),
});

// Stevie the Stronger, armourer: a tall woman with a smith's shoulders and arms, in the harness she made for herself: a
// plain domed breastplate drawn in to the waist, two pauldrons, a pair of lames over the hips, greaves; over it a blue
// tabard edged with gold, under it a linen shirt rolled to the elbow, for she works in it. Tessariel's star on the kite
// shield at her far arm, a hammer in the near hand. She knocks on the shield's rim, twice, and listens to it ring.
// The clips after the four (`more`) are the dawn's (src/dawn.js): she has put the hammer and the shield down for them.
const BARE = { holdN: null, holdF: null, zF: 0 };
person('stevie', {
  B: { torso: 16.8, shr: 8.3, shu: 2.3, cw: 0.98, cd: 0.94, ww: 0.74, wd: 0.8, hipw: 1.06, hipd: 1.1, bust: 1.7, arm: 1.04, leg: 0.98, thi: 16.6, shi: 15.6, hr: 3.2, foot: 0.94 }, skin: M.skin, neck: 2.2, maneZ: 12.4,
  legs: { R: M.brownD, boot: M.steel, kind: 'greave' },
  arm: { S: M.linen, kind: 'rolled', skin: M.skin, hand: H.skin, plate: M.steel, plateTrim: GOLD, plateOnly: true, plateK: 0.86, strap: M.hideD }, front: true,
  cloth: {
    back: { n: 6, kn: 6, a0: -72, a1: 72, u: 3.4, rf: 5, rs: 6.8, fl: 0.4, off: 1, drop: () => 18, group: G.skirt, bias: 0, paint: drape(M.indigo, { hem: [1.2, GOLD], pl: 2, off: 1 }) },
    tasset: { n: 5, kn: 4, a0: 64, a1: 128, u: 3.6, rf: 5, rs: 6.4, fl: 0.7, off: 1.4, stiff: 2, drop: (a) => 8.6 - Math.abs(a - 98) * 0.04, group: G.cape, bias: 1, paint: (q) => (q.back ? H.steel[1] : q.end < 0.9 ? GOLD[q.v > 0.4 ? 3 : 2] : Math.abs((q.end % 2.8) - 0.4) < 0.45 ? H.steel[1] : M.steel(q.v)) },
    front: { n: 8, kn: 6, a0: 126, a1: 240, u: 3.4, rf: 5.4, rs: 6.6, fl: 0.45, off: 1, drop: () => 19, group: G.apron, bias: 0.8, paint: (q) => (!q.back && q.edge < 0.3 ? GOLD[q.v > 0.4 ? 3 : 2] : drape(M.indigo, { hem: [1.2, GOLD], pl: 2.4, off: 0.3 })(q)) },
  },
  trunk: ({ u, s, as, v }) => { if (u > 3.6 && u < 5.6) return as < 1.5 ? GOLD[u > 4.6 ? 4 : 3] : M.hide(v, u > 4.7 ? 1 : 0);
    if (u <= 3.6) return as < 5 ? M.indigo(v, u > 2.4 ? -1 : 0) : Math.abs(((u + 8) % 2.3) - 0.4) < 0.42 ? H.steel[1] : M.steel(v);
    const w = lerp(3, 4.7, clamp((u - 6) / 6)); if (u < 15 && as < w) { if (as > w - 0.85) return GOLD[v > 0.5 ? 3 : 2]; return M.indigo(v, u < 6.8 ? -1 : 0); }
    if (u > 15.2) return as < 3.4 && u > 16 ? M.skin(v - 0.2, -1) : M.hide(v, 0); return u < 6.7 ? H.steel[v > 0.5 ? 3 : 2] : M.steel(v); },
  extra: (V, g) => { pin(V, g, 11.4, 170, ['..W..', '.gWg.', 'WWWGG', '.gGg.', '..G..'], { W: GOLD[5], G: GOLD[4], g: GOLD[3] }); },
  pose: { hip: [-0.6, 0], lean: 0, yaw: 44, fn: [-4.6, ANK, 0], ff: [6.6, ANK, 0], an: [-18, 34], handN: 'fist', holdN: { k: 'hammer', a: 26 }, hf: [14.5, -36], handF: 'fist', holdF: { k: 'shield', dx: 0, dy: 3 }, zF: -1 },
  walk: { tw: 8, roll: 9, lean: 2, sw: 13, bob: 1.1, lift: 1, st: 3, cw: 12, hold: (o, i, c) => { o.holdN = { k: 'hammer', a: 26 - c * 14 }; } },
  gesture: (b, P) => { const sh = (x, y) => ({ hf: [x, y] }), up = P({ ...sh(15, -39), hip: [-1.2, 0.3], lean: -1, sy: 1, hn: [-5, -53], holdN: { k: 'hammer', a: 198 }, hd: 0, yaw: 54 }), tap = P({ ...sh(14.4, -38.4), hip: [0.2, -0.8], lean: 5, hn: [6.6, -51.4], holdN: { k: 'hammer', a: 82 }, face: 'grin', yaw: 28 });
    return [[b, 5, 1], [P({ hip: [0, -1.2], lean: 4, an: [-34, 40], holdN: { k: 'hammer', a: 40 }, hd: 8 }), 5, 0], [P({ hip: [-0.6, -0.4], lean: 1, an: [-62, 96], holdN: { k: 'hammer', a: 248 }, yaw: 54 }), 3, 0], [up, 7, 0], [P({ ...sh(14.6, -38.6), hip: [-0.2, -0.4], lean: 2, hn: [5, -55], holdN: { k: 'hammer', a: 142 }, yaw: 38 }), 3, 0], [tap, 5, 0], [P({ ...sh(15, -39.4), hip: [0, -0.2], lean: 3, hn: [5.4, -52], holdN: { k: 'hammer', a: 112 }, face: 'grin', yaw: 36 }), 6, 0], [tap, 5, 0], [P({ ...sh(15, -40), hip: [-0.4, 0], lean: 2, hn: [4, -50.4], holdN: { k: 'hammer', a: 108 }, face: 'grin', yaw: 40, hd: -8 }), 18, 2], [P({ hip: [0, -0.8], lean: 4, an: [-14, 40] }), 6, 0], [b, 10, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', hf: [15, -38], lean: 3, hip: [-0.4, 0] }), 5, 0], [P({ face: 'wide', hf: [16, -40], lean: 4, hip: [0, -0.4], yaw: 38 }), 7, 0], [P({ hf: [15.4, -38], lean: 2, hd: 8 }), 5, 0], [P({ face: 'wide', hf: [15.6, -41], lean: -1, hd: -8, hip: [-1.2, 0.2], sy: 1, yaw: 48 }), 7, 0], [P({ face: 'grin', hf: [15, -38], lean: 0, hd: -8 }), 9, 1, { tb: 5 }], [b, 6, 0]],
  more: (b0, P0) => { const { hn, hf, ...rest } = b0, b = { ...rest, ...BARE, an: [-12, 18], af: [13, 24], handN: 'open', handF: 'open' }, P = (o) => { const q = { ...b, ...o }; if (o.hn) delete q.an; if (o.hf) delete q.af; return q; };
    const at = (k, o) => Object.assign(clip(k, { tb: 3, ...o }), {}), lift = (c, L) => { let i = 0; c.frames.forEach((f) => { f.lift = L[i++] ?? 0; }); return c; };
    // bare-handed: standing about, and a word
    const stand = idle(b, { sway: 1 });
    const say = at([[P({ face: 'talk', lean: 2, hf: [13, -40], handF: 'cup' }), 5, 0], [P({ face: 'wide', lean: 3, hf: [15, -42], handF: 'open', hip: [-0.2, -0.3], yaw: 38 }), 7, 0], [P({ lean: 1, hf: [14, -39], handF: 'cup' }), 5, 0], [P({ face: 'wide', lean: -1, hd: -8, hf: [16, -40], handF: 'open', hip: [-1, 0.2], sy: 1 }), 7, 0], [P({ face: 'grin', lean: 0, hf: [13, -36], handF: 'open' }), 9, 1, { tb: 5 }], [b, 6, 0]], { loop: false });
    // she looks anywhere but at him, puts her hair back behind her ear, and looks up
    const tuck = { hold: 'away', lean: 0, hip: [-1, -0.4], yaw: 40, af: [2, 30], elN: -1, zN: 9, handN: 'pinch' };
    const shy = at([[b, 4, 0], [P({ face: 'blink', hold: 'down', lean: 2, hip: [-0.8, -0.5], an: [-10, 40], af: [6, 28] }), 5, 0], [P({ ...tuck, an: [-46, 128], elN: 1, zN: 0, lean: 1 }), 4, 0], [P({ ...tuck, hn: [-1.4, -59] }), 7, 0], [P({ ...tuck, hn: [-3.6, -58.6], sy: 1 }), 5, 0], [P({ ...tuck, face: 'ear', hn: [-5.4, -55.6], sy: 1 }), 13, 0], [P({ ...tuck, face: 'smile', hn: [-6, -52.6], handN: 'open', sy: 1 }), 11, 0], [P({ face: 'n', an: [-40, 84], handN: 'open', lean: 0, hip: [-0.8, 0], af: [8, 28] }), 5, 0], [P({ face: 'glad', an: [-10, 26], lean: 1, hd: 0 }), 6, 0], [P({ face: 'n', lean: 1 }), 10, 0]]);
    // the head goes back and all of it comes out; a hand to her ribs, where the plate stops her
    const ha = (o) => P({ face: 'laugh', hold: 'back', lean: -6, hip: [-1.8, 0.2], hn: [6.4, -38], handN: 'open', af: [30, 50], handF: 'splay', sy: 1, yaw: 34, ...o });
    const laugh = at([[b, 3, 0], [P({ face: 'glad', hd: 8, lean: 6, hip: [-0.4, -1.4], hn: [7, -36], af: [16, 40], yaw: 38 }), 6, 0], [ha({ lean: -4, hip: [-1.4, 0] }), 4, 0], [ha({ lean: -9 }), 6, 0], [ha({ lean: -6, hip: [-1.6, -0.6], sy: 0, hn: [6.4, -37] }), 5, 0], [ha({ lean: -9 }), 6, 0], [ha({ lean: -6, hip: [-1.6, -0.6], sy: 0, hn: [6.4, -37] }), 5, 0], [ha({ lean: -8, af: [24, 44] }), 6, 0], [P({ face: 'glad', lean: 5, hd: 8, hip: [-0.4, -1.2], hn: [7, -36], af: [18, 30], yaw: 40 }), 8, 0], [P({ face: 'grin', lean: 2, hn: [6, -36], af: [14, 26] }), 6, 0], [b, 5, 0]]);
    // a hand, held out flat, and all the time in the world
    const out = { hn: [17.4, -40], handN: 'cup', lean: 3, hip: [0.4, -0.4], yaw: 22, af: [2, 26], face: 'n', zN: 2 };
    const reach = at([[b, 4, 0], [P({ hn: [3, -36], handN: 'open', lean: -1, hip: [-1.4, -0.4], yaw: 48, hold: 'down', face: 'blink' }), 6, 0], [P({ ...out, hn: [11, -37], yaw: 34, lean: 1 }), 4, 0], [P({ ...out, hn: [18.6, -42], lean: 5, hip: [0.8, -0.8] }), 6, 0], [P(out), 10, 0], [P({ ...out, face: 'blink' }), 5, 0], [P({ ...out, hn: [17.6, -39.4], face: 'glad' }), 12, 0]]);
    // she holds him: the man stands facing her, the middle of his feet 13 px before hers, and is not in the picture. Her near
    // arm goes across his back, her cheek to his shoulder; then up he goes. `lift` is how far off the floor he is
    const fold = { noF: true, handN: 'splay', zN: 14, yaw: 12, yawP: 14, face: 'glad', hold: 'down', headZ: 9 }, H = (x, o) => P({ ...fold, fn: [-5 + x, ANK, 0], ff: [5 + x, ANK, 0], ...o });
    const hug = lift(at([[P({ ...fold, hold: 'level', face: 'n', hn: [6, -42], handN: 'open', fn: [-11, ANK, 0], ff: [-1, ANK, 0], hip: [-6, 0], lean: 3 }), 5, 0], [H(0, { hold: 'level', hn: [13, -47], handN: 'open', fn: peel(-9, 24), hip: [-2.6, -0.6], lean: 7 }), 5, 0], [H(0, { hn: [19, -48], hip: [0.4, -1.4], lean: 8 }), 5, 0], [H(0, { hn: [20.4, -46], hip: [1.4, -2], lean: 9 }), 14, 0], [H(0, { hn: [20.4, -45.4], hip: [1.4, -2.4], lean: 10 }), 12, 0],
      [H(0, { hn: [20, -41], hip: [0.6, -5], lean: 11 }), 7, 0], [H(0, { hn: [20, -43], hip: [0.4, -2], lean: 5 }), 4, 0], [H(0, { hn: [19.4, -45.4], hip: [-0.4, 0], lean: -2, sy: 1 }), 4, 0], [H(0, { hn: [19, -47], hip: [-1.4, 0.4], lean: -6, sy: 1.4, hold: 'level' }), 16, 0], [H(0, { hn: [19, -46.6], hip: [-1.2, 0.2], lean: -5, sy: 1, hold: 'level' }), 12, 0], [H(0, { hn: [19, -47], hip: [-1.4, 0.4], lean: -6, sy: 1.4, hold: 'level' }), 12, 0],
      [H(0, { hn: [19.6, -44], hip: [-0.2, -0.4], lean: 0 }), 5, 0], [H(0, { hn: [20.2, -43], hip: [0.8, -2.6], lean: 8 }), 6, 0], [H(0, { hn: [20.4, -46], hip: [1.4, -2], lean: 9 }), 20, 0]]), [0, 0, 0, 0, 0, 0, 2, 5, 7, 6, 7, 3, 0, 0]);
    // at his side: he stands 11 px before her and looks the same way; her hand goes round his arm and her head comes down on his shoulder
    const by = { noF: true, zN: 14, yaw: 26, hn: [12.6, -36], handN: 'open' };
    const leanC = at([[b, 5, 0], [P({ ...by, hn: [8, -34], lean: 2, hip: [0, -0.2] }), 5, 0], [P({ ...by, hn: [13.4, -37], lean: 4, hip: [0.8, -0.4] }), 12, 0], [P({ ...by, lean: 7, hip: [1.4, -0.8], hold: 'level', face: 'blink' }), 6, 0], [P({ ...by, lean: 11, hip: [1.6, -1.2], hold: 'down', face: 'glad' }), 9, 0], [P({ ...by, lean: 12, hip: [1.6, -1.5], hold: 'down', face: 'glad' }), 20, 0]]);
    // and across to him, with nothing in her hands
    const come = stroll({ ...b }, { st: 3, t: 5, tw: 7, roll: 8, lean: 3, sw: 14, bob: 1.1, lift: 1, cw: 11 });
    return { stand, say, shy, laugh, reach, hug, lean: leanC, come }; },
});

// Lily Belle the Veiled, enchanter: slight and straight, a night-blue robe to the ground worked with silver, a deep hood, a
// veil over the lower face; a violet crystal hangs a hand's breadth over her palm. She draws it down, lets it climb, and
// turns the other hand round it.
const NIGHT = M.indigo, SILVER = [SILV[1], SILV[1], SILV[2], SILV[3], SILV[4]], HEM = [SILV[0], SILV[1], SILV[2], SILV[3], SILV[4]];
person('lily', {
  B: { torso: 16.6, thi: 15.2, shi: 14.6, shr: 6.8, cw: 0.86, cd: 0.94, ww: 0.86, wd: 0.92, arm: 0.88, leg: 0.84, ua: 8.6, fa: 8.1, foot: 0.86, hr: 2.7 }, skin: M.skin, robe: true,
  legs: { R: NIGHT, boot: mat(F.indigo, 1), kind: 'shoe' }, front: true,
  arm: { S: NIGHT, kind: 'wide', trim: SILVER, skin: M.skin, under: mat(F.indigo, 3), hand: H.skin, mouth: 3.5, fall: 7.5, cape: { S: NIGHT, l: 5.4, w: 4.4, hem: SILVER } },
  cloth: { robe: { n: 18, kn: 8, ring: true, u: 4, rf: 4.6, rs: 5.9, fl: 0.7, open: 2, off: 1.2, drop: () => 32.4, rip: 1, floor: 1.6, paint: (q) => drape(NIGHT, { hem: [1.5, HEM], pl: 2, folds: true })(q) } },
  trunk: ({ u, s, as, v }) => (u > 3.2 && u < 4.8 ? SILV[v > 0.6 ? 3 : 2] : u < 3.2 ? NIGHT(v, -0) : as < 1.6 ? F.indigo[v > 0.5 ? 4 : 3] : as < 2.5 ? SILV[v > 0.5 ? 3 : 2] : u > 8.6 && u < 9.7 ? SILV[v > 0.45 ? 3 : 1] : u < 8.6 && u > 7.8 ? F.indigo[1] : NIGHT(v)),
  extra: (V, g, p) => { pin(V, g, 14.6, 172, ['.SS', 'SS.', 'Ss.', '.ss'], { S: SILV[4], s: SILV[2] }, { z: 12 });
    const q = surf(g, 3.4, 166, 1), sw = (p.swingN || 0) * 0.3; stamp(V, ['s', 'S', 's', 's', 'S', 's', 's', 'S'], { s: SILV[2], S: SILV[4] }, q[0], q[1] + 4, q[2] + 2.4); stamp(V, ['SSS', 'vVv', 'vVv', 'uvu', '.u.'], { S: SILV[4], v: E.glassV[4], V: E.glassV[5], u: E.glassV[2] }, q[0] + rnd(sw), q[1] + 10, q[2] + 2.4); },
  pose: { hip: [-0.6, 0], lean: 0, yaw: 40, hn: [10, -38], handN: 'cup', holdN: { k: 'crystal' }, hf: [11, -31.5], handF: 'open' },
  idle: { hold: (o, i, b, s) => { o.holdN = { k: 'crystal', lift: rnd(b * 2) }; } },
  walk: { st: 2, tw: 4, roll: 5, lean: 1, bob: 0.4, lift: 0.7, cw: 13, cx: 0.4, hold: (o, i, c, late) => { o.holdN = { k: 'crystal', lift: [1, 1, 0, 0, 1, 1, 0, 0][i] }; } },
  gesture: (b, P) => { const K = (lift) => ({ k: 'crystal', lift }), hi = { hip: [-1, 0.4], lean: -4, sy: 1, hd: -8, yaw: 34, hn: [12, -50] }; return [[b, 5, 1], [P({ hip: [0, -0.8], lean: 4, hd: 8, hn: [9, -35], holdN: K(-2), hf: [14, -36], handF: 'cup' }), 9, 1], [P({ ...hi, holdN: K(3), hf: [15, -45], handF: 'open' }), 9, 1], [P({ ...hi, holdN: K(6), hf: [20, -56], handF: 'palm' }), 11, 1], [P({ ...hi, hn: [12, -51], holdN: K(5), hf: [16, -66], handF: 'splay', hd: -10 }), 11, 1], [P({ ...hi, hn: [12, -51], holdN: K(6), hf: [21, -58], handF: 'splay', hd: -10 }), 11, 0], [P({ ...hi, hn: [12, -50], holdN: K(5), hf: [18, -52], handF: 'palm', face: 'blink' }), 5, 1], [P({ hip: [-0.6, 0], lean: -1, hn: [11, -44], holdN: K(2), hf: [15, -40], handF: 'cup' }), 13, 2, { e: 'in' }], [P({ hip: [0, -0.6], lean: 2, hd: 0, hn: [10, -36.6], holdN: K(-1), hf: [12, -32.6] }), 10, 0], [b, 19, 0]]; },
  talk: words({ lean: 2, hf: [15, -40], handF: 'cup', hn: [10, -39] }, { lean: -1, hf: [17, -36], handF: 'open', hd: -8 }, { lean: 1, hf: [13, -33] }),
});

// Old Mother Wren, alchemist: bent like a hook, a ragged red shawl over a brown gown and a green apron, a rack of small
// bottles at her belt. She shakes her green flask, holds it to her ear, and cackles.
person('wren', {
  B: { torso: 15.8, thi: 13.4, shi: 12.8, shr: 6.8, cw: 0.94, cd: 1, ww: 1.02, wd: 1.06, arm: 0.88, leg: 0.84, ua: 8.4, fa: 7.9, foot: 0.9, hunch: 5, belly: 1.2, hr: 2.8 }, skin: M.skin, robe: true, front: true,
  legs: { R: M.brown, boot: M.hideD, kind: 'shoe' },
  arm: { S: M.brown, kind: 'full', skin: M.skin, under: M.cream, hand: H.skin, cape: { S: M.crimson, l: 7.6, w: 4.7, rag: 1, hem: [A.crimson[0], A.crimson[1], A.crimson[1], A.crimson[1]] } },
  cloth: {
    gown: { n: 16, kn: 7, ring: true, u: 4, rf: 4.8, rs: 6.4, fl: 1.2, open: 4.5, off: 1, drop: (a) => 29.4 + Math.cos((a * Math.PI) / 180) * 1.4, floor: 1.6, paint: (q) => (!q.back && q.end < 2.2 ? M.brown(q.v, -1) : drape(M.brown, { pl: 2, off: 0.5 })(q)) },
    apron: { n: 8, kn: 6, a0: 118, a1: 246, u: 4.2, rf: 5.8, rs: 7, fl: 0.8, open: 3.2, off: 2.2, drop: () => 20, group: G.apron, bias: 3.4, paint: (q) => (q.back ? E.grass[1] : q.edge < 0.2 ? E.grass[2] : q.end < 3.4 && q.end > 2.5 ? E.grass[5] : drape(M.grass, { pl: 2.6 })(q)) },
  },
  trunk: ({ u, s, as, v }) => { const rag = 8.6 + (Math.floor((s + 30) / 2.2) & 1) * 1.3; if (u > rag) return Math.abs(s) < 0.6 && u < 14 ? A.crimson[1] : M.crimson(v); if (u > rag - 1.1) return A.crimson[0]; if (u > 3.2 && u < 4.8) return M.hide(v, 1); return as < 5 ? M.grass(v) : M.brown(v); },
  collar: (V, g) => drawRings(V, g, [[15, 5.4, 7.2, 0], [17, 5, 5.6, 0.4], [18.8, 4.4, 4.6, 1]], (q) => (q.back ? A.crimson[1] : q.t > 0.8 ? A.crimson[4] : M.crimson(q.v, 0)), G.collar, { a0: -128, a1: 128, bias: 0.6 }),
  extra: (V, g) => { [[124, A.crimson], [146, E.glass], [170, A.jade]].forEach(([d, R]) => pin(V, g, 2.6, d, ['.k.', '.w.', 'Rrs', 'rrs', '.s.'], { k: WOOD[4], w: E.glass[5], R: R[4] ?? R[3], r: R[3], s: R[1] }, { z: 9 }));
    const c = surf(g, 13, 174, 1); stamp(V, ['.a.', 'abb', '.b.'], { a: E.bronze[6], b: E.bronze[4] }, c[0], c[1], c[2] + 2); },
  pose: { hip: [-1.6, 0], lean: 17, yaw: 38, yawP: 24, fn: [-4, ANK, 0], ff: [5.4, ANK, 0], hn: [13, -33], handN: 'pinch', holdN: { k: 'flask', dx: 1.4, dy: 1.6 }, hf: [13, -27], handF: 'cup', hold: 'level' },
  walk: { st: 2, tw: 5, roll: 9, lean: 2, bob: 0.8, lift: 0.8, knee: 0.6, cw: 11, nod: 0, cx: 0.5, hold: (o, i) => { o.hy = i % 4 === 0 ? 1 : 0; } },
  gesture: (b, P) => { const K = (dy, dx = 1.4) => ({ k: 'flask', dx, dy }), sh = (x, y, o) => P({ lean: 13, hd: 0, hn: [x, y], holdN: K(1.6), ...o }); return [[b, 5, 1], [sh(12, -39, { hip: [-1.6, 0.4], sy: 1 }), 5, 0], [sh(16, -42, { face: 'squint' }), 4, 0], [sh(12, -39.6, { face: 'squint' }), 4, 0], [sh(16, -42.6, { face: 'squint' }), 4, 0], [sh(12.4, -40, {}), 4, 1], [P({ lean: 10, hip: [-2, 0.4], hn: [4.4, -52], zN: 10, hold: 'down', holdN: K(3.4, 0), sy: 1, hf: [13, -27] }), 9, 0], [P({ lean: 9, hip: [-2, 0.4], hn: [4.4, -52.6], zN: 10, hold: 'down', holdN: K(3.4, 0), sy: 1, face: 'blink', hf: [13, -27] }), 22, 1], [P({ lean: 8, hip: [-2.2, 0.8], hold: 'up', face: 'laugh', hn: [14, -40], sy: 1, hf: [12, -30] }), 6, 0], [P({ lean: 11, hip: [-1.8, 0], hold: 'up', face: 'laugh', hn: [14, -38.6], hf: [12, -29] }), 6, 0], [P({ lean: 8, hip: [-2.2, 0.8], hold: 'up', face: 'laugh', hn: [14, -40], sy: 1, hf: [12, -30] }), 6, 0], [P({ lean: 11, hip: [-1.8, 0], hold: 'up', face: 'laugh', hn: [14, -38.6], hf: [12, -29] }), 6, 0], [P({ lean: 14, face: 'smile', hn: [13.4, -35] }), 7, 1], [b, 7, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', hf: [17, -34], handF: 'point', lean: 14 }), 5, 0], [P({ face: 'wide', hf: [18, -37], handF: 'point', lean: 15 }), 6, 0], [P({ face: 'talk', hf: [16, -33], handF: 'point', lean: 14 }), 5, 0], [P({ face: 'wide', hf: [18.4, -36], handF: 'point', lean: 16 }), 6, 0], [P({ face: 'smile', hf: [16, -31], handF: 'fist', lean: 15 }), 10, 1, { tb: 5 }], [b, 7, 0]],
});

// Zafir the Lapidary: a tall teal turban, a black beard, an ochre coat to the knee with a teal stole and sash; easy on his
// feet, his weight back. He holds a blue stone to the light and turns it over in it.
person('zafir', {
  B: { shr: 7.8, cw: 1.02, ww: 1.08, belly: 1.4, torso: 17.2 }, skin: M.skinD, front: true,
  legs: { R: M.teal, boot: M.hide, kind: 'short' },
  arm: { S: M.ochre, kind: 'wide', trim: GOLD, skin: M.skinD, under: M.cream, hand: F.skinD, mouth: 3.5, fall: 6.5 },
  cloth: { coat: { n: 15, kn: 7, a0: -158, a1: 158, u: 4, rf: 4.9, rs: 6.6, fl: 0.7, off: 0.8, drop: (a) => 24 - (Math.abs(a) / 158) ** 2 * 2, rip: 1.2, paint: (q) => (!q.back && q.edge < 0.42 ? GOLD[q.v > 0.4 ? 3 : 2] : drape(M.ochre, { hem: [1.3, GOLD], pl: 2, line: M.teal })(q)) },
    sash: { n: 3, kn: 6, a0: 150, a1: 166, u: 3.8, rf: 6.4, rs: 7.4, fl: 0.7, off: 2, drop: () => 15, group: G.apron, bias: 2.4, wind: 1.2, paint: (q) => (q.end < 1.6 ? GOLD[q.v > 0.4 ? 4 : 3] : M.teal(q.v + 0.1, q.jj > 1 ? 1 : 0)) } },
  trunk: ({ u, s, as, v }) => { if (u > 2.8 && u < 5.4) return M.teal(v, Math.floor((u + s * 0.22) * 1.1) & 1 ? 0 : 1); const st = Math.abs(s - lerp(-3.4, 3, clamp((u - 5) / 11))); if (u > 5.4 && st < 1.9) return st > 1.3 ? GOLD[v > 0.5 ? 4 : 2] : M.teal(v, 0); if (u > 13 && as < (u - 12.6) * 0.5) return M.skinD(v, -1); return u > 5.4 && Math.abs(s + 0.4) < 0.45 ? F.ochre[2] : M.ochre(v); },
  extra: (V, g) => { [[A.crimson, 132], [E.glass, 110], [A.jade, 88]].forEach(([R, d]) => pin(V, g, 2, d, ['gg', 'Rr', 'rs'], { g: GOLD[4], R: R[4] ?? R[3], r: R[3], s: R[1] }, { z: 9 })); },
  pose: { hip: [-1.2, 0], lean: -2, yaw: 42, hn: [11, -40], handN: 'pinch', holdN: { k: 'gem' }, hf: [9, -30], handF: 'open', fn: [-5, ANK, 0], ff: [7.4, ANK, 0] },
  walk: { tw: 7, roll: 9, lean: 1, bob: 1, cw: 12, hold: (o, i) => { o.holdN = { k: 'gem', turn: i % 4 === 2 ? 1 : 0 }; } },
  gesture: (b, P) => { const hi = { hip: [-1.6, 0.4], lean: -6, sy: 1, hd: -8, yaw: 34, hf: [14, -37], handF: 'cup' }, K = (turn) => ({ k: 'gem', turn }); return [[b, 5, 1], [P({ hip: [-0.6, -1], lean: 2, hd: 8, hn: [10, -37], hf: [11, -32] }), 6, 2, { e: 'in' }], [P({ ...hi, hn: [15, -57], holdN: K(0) }), 10, 0], [P({ ...hi, hn: [15.4, -58], holdN: K(1) }), 7, 0], [P({ ...hi, hn: [15.4, -58], holdN: K(0) }), 12, 0], [P({ ...hi, hn: [15, -57.4], holdN: K(1), hf: [15, -39] }), 7, 0], [P({ ...hi, hn: [15, -57.4], holdN: K(0), hf: [15, -39], face: 'blink' }), 5, 0], [P({ ...hi, hn: [15, -57.4], holdN: K(0), face: 'smile', hf: [15, -39] }), 14, 2, { e: 'in' }], [P({ hip: [-0.8, -0.6], lean: 1, hn: [11, -38.6], face: 'smile' }), 11, 1], [b, 13, 0]]; },
  talk: words({ lean: 0, hf: [15, -38], handF: 'cup', hn: [11, -41] }, { lean: -3, hf: [18, -35], handF: 'open', hd: 0 }, { lean: -2, hf: [13, -33] }),
});

// Jamie the Curator, jeweller: a stooped scholar in a brown hooded robe over cream, gold at its hems, a beard to the
// breastbone, the collection's keys at his rope girdle; a loupe in one hand, a pendant on its chain in the other. He brings
// the two together before his eye.
person('jamie', {
  B: { torso: 16.8, thi: 15.4, shi: 14.8, shr: 7.4, cw: 0.98, ww: 1.02, arm: 0.95, leg: 0.9, hunch: 3, foot: 0.95 }, skin: M.skin, robe: true, front: true,
  legs: { R: M.brown, boot: M.hideD, kind: 'shoe' },
  arm: { S: M.brown, kind: 'wide', trim: GOLD, skin: M.skin, under: M.cream, hand: H.skin, mouth: 3.6, fall: 8, cape: { S: M.brown, l: 5, w: 4.4 } },
  cloth: { robe: { n: 18, kn: 8, ring: true, u: 4, rf: 4.8, rs: 6.3, fl: 0.9, open: 2.4, off: 1.2, drop: () => 33, floor: 1.6, paint: (q) => { const f = Math.abs(Math.abs(q.a) - 180); if (!q.back && f < 24) return f > 19 ? GOLD[q.v > 0.5 ? 3 : 2] : q.end < 2 ? F.cream[1] : M.cream(q.v, Math.abs(f - 9) < 2.4 && q.t > 0.3 ? -1 : 0); return drape(M.brown, { hem: [1.4, GOLD], pl: 2, off: 0.6 })(q); } } },
  trunk: ({ u, s, as, v }) => { if (u > 3.2 && u < 4.8) return LIN[v > 0.55 ? 3 : 2]; if (as < 2.4) return M.cream(v, 0); if (as < 3.3) return GOLD[v > 0.5 ? 3 : 2]; if (u > 9.4 && u < 10.3) return WOOD[0]; return M.brown(v); },
  extra: (V, g, p) => { const q = surf(g, 3.6, 158, 1), sw = rnd((p.swingN || 0) * 0.3); stamp(V, ['LlL', 'lLl', '.L.', '.l.', '.L.', '.l.', '.L.', '.l.', 'lLl', 'l.l'], { L: LIN[4], l: LIN[2] }, q[0] + sw * 0.5, q[1] + 4, q[2] + 2.4);
    const k = surf(g, 3, 112, 1); stamp(V, ['.ii..', 'i..I.', 'i..I.', '.II..', '.g.G.', '.g.GG', '.gg..'], { i: IRON[4], I: IRON[5], g: GOLD[3], G: GOLD[4] }, k[0], k[1] + 3, k[2] + 2.4); },
  pose: { hip: [-1, 0], lean: 5, yaw: 40, hn: [9, -33.5], handN: 'pinch', holdN: { k: 'loupe' }, hf: [18.4, -47], handF: 'fist', holdF: { k: 'chain' } },
  idle: { hold: (o, i, b, s) => { o.holdF = { k: 'chain', sw: rnd(s * 1.2) / 3 }; } },
  walk: { st: 2, tw: 4, roll: 6, lean: 2, bob: 0.5, lift: 0.7, knee: 0.4, cw: 11, cx: 0.4, hold: (o, i, c) => { o.holdF = { k: 'chain', sw: Math.sin((i / 8) * 6.283 * 2) * 0.5 }; } },
  gesture: (b, P) => { const ch = (sw) => ({ k: 'chain', sw }), eye = { hip: [-0.4, 0], lean: 8, hd: 0, hn: [11, -51.5], holdN: { k: 'loupe', near: 3 }, face: 'squint', yaw: 34 }; return [[b, 5, 1], [P({ hip: [-1.4, 0.2], lean: 2, hf: [16, -47], holdF: ch(-0.8), hn: [9, -38], hd: 0 }), 8, 1], [P({ ...eye, hf: [18.4, -57], holdF: ch(0.9) }), 9, 0], [P({ ...eye, hf: [18.4, -58], holdF: ch(-0.6) }), 9, 0], [P({ ...eye, hf: [18.4, -58], holdF: ch(0.5) }), 9, 0], [P({ ...eye, hf: [18.4, -58], holdF: ch(-0.3) }), 12, 0], [P({ ...eye, hf: [18.4, -58], holdF: ch(0), face: 'blink' }), 5, 0], [P({ ...eye, lean: 6, hf: [18.4, -57.4], holdF: ch(0) }), 16, 2, { e: 'in' }], [P({ hip: [-0.8, -0.4], lean: 6, hf: [16, -43], holdF: ch(0.8), hn: [10, -40], hd: 9 }), 14, 1], [b, 12, 0]]; },
  talk: words({ lean: 6, hn: [13, -44], holdN: { k: 'loupe' }, holdF: { k: 'chain', sw: 0.3 } }, { lean: 3, hn: [12, -42], hd: -8, holdF: { k: 'chain', sw: -0.3 } }, { lean: 5, holdF: { k: 'chain', sw: 0.2 } }),
});

// Fortunato, the gambler: slim and quick in a red coat laced with gold, black hose and tall boots, lace at the throat and
// wrists; a fan of cards in one hand, a coin always in the air. He flips it, watches it up, takes it without looking, and
// shows his cards.
const LACE = mat(H.shirt, 2);
person('fortunato', {
  B: { shr: 7.6, cw: 0.98, ww: 0.88, wd: 0.94, arm: 0.94, leg: 0.94, torso: 17, thi: 16.4, shi: 15.4 }, skin: M.skin, front: true,
  legs: { R: M.coal, boot: mat(COAL, 1), kind: 'tall' },
  arm: { S: M.crimson, kind: 'full', cuff: M.crimson, trim: GOLD, under: LACE, hand: H.skin },
  cloth: { coat: { n: 14, kn: 8, a0: -132, a1: 128, u: 4.2, rf: 4.6, rs: 6.1, fl: 0.95, off: 0.8, vent: 6, sew: 3, drop: (a) => 26 - (Math.abs(a) / 132) ** 2 * 5, rip: 1.5, paint: (q) => (!q.back && q.edge < 0.4 ? GOLD[q.v > 0.4 ? 4 : 2] : drape(M.crimson, { hem: [1.3, GOLD], pl: 2, line: mat(A.crimson, 1) })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 4.8) return as < 1.4 ? GOLD[4] : F.black[u > 4 ? 3 : 1]; const op = lerp(1.2, 3.8, clamp((u - 5) / 9)); if (u > 4.8 && as < op) return u > 11 ? H.shirt[Math.floor(u * 1.1) & 1 ? 3 : 2] : F.black[v > 0.6 ? 3 : 2]; if (u > 4.8 && as < op + 1) return GOLD[v > 0.5 ? 4 : 2]; if (as < op + 2.4 && u > 11) return M.crimson(v, 1); return M.crimson(v); },
  collar: (V, g) => { drawRings(V, g, [[16, 4, 5, 0], [18.4, 3.8, 4.4, -0.2], [19.8, 4.2, 4.8, -0.6]], (q) => (q.back ? A.crimson[1] : q.t > 0.82 ? GOLD[3] : M.crimson(q.v)), G.collar, { a0: -120, a1: 120, bias: 0.4 }); const c = surf(g, 15, 178, 1); stamp(V, ['WWw.', 'wWWw', '.Wwd', '.wd.'], { W: H.shirt[3], w: H.shirt[2], d: H.shirt[1] }, c[0], c[1], c[2] + 2); },
  extra: (V, g) => { const q = surf(g, 2, 98, 1); stamp(V, ['.g.', 'aab', 'abc', 'bbc'], { g: GOLD[4], a: H.leather[4], b: H.leather[3], c: H.leather[1] }, q[0], q[1] + 2, q[2] + 2.4); },
  pose: { hip: [-1.4, 0], lean: -3, yaw: 46, yawP: 18, hf: [15, -42], handF: 'fist', holdF: { k: 'cards' }, hn: [7, -34], handN: 'fist', fn: [-5, ANK, 0], ff: [8, ANK, 0], face: 'n' },
  walk: { tw: 11, roll: 10, lean: 3, bob: 1.5, lift: 1.15, heel: 1.2, cw: 15, hold: (o, i, c) => { o.hn = undefined; delete o.hn; o.an = [-12 - c * 20, 40 - c * 10]; o.handN = 'open'; } },
  gesture: (b, P) => { const co = (y, edge) => ({ k: 'coin', at: [11.5, y], edge }), up = { hip: [-1.6, 0.3], lean: -6, sy: 1, yaw: 40, handN: 'cup' }; return [[b, 4, 1], [P({ hip: [-0.8, -1.2], lean: 2, hd: 8, hn: [8, -31], handN: 'fist', hf: [14, -40] }), 5, 0], [P({ ...up, hn: [11, -43], holdN: co(-52, true), hd: -8 }), 3, 0], [P({ ...up, hn: [11, -44], holdN: co(-62, false), hd: -8 }), 4, 0], [P({ ...up, hn: [11, -43], holdN: co(-69, true), hd: -10 }), 4, 0], [P({ ...up, hn: [11, -42], holdN: co(-71, false), hd: -10 }), 5, 0], [P({ ...up, hn: [11, -42], holdN: co(-66, true), hd: -10 }), 4, 0], [P({ ...up, lean: -3, hn: [11, -41], holdN: co(-54, false), hd: 0 }), 4, 0], [P({ hip: [-0.8, -0.8], lean: 2, hn: [11, -38], handN: 'fist', hd: 0, face: 'smile' }), 6, 1], [P({ hip: [-1.6, 0.2], lean: -5, hn: [5, -34], hf: [18, -47], holdF: { k: 'cards', fan: 1.5, a: 150 }, face: 'laugh', hd: 0, yaw: 54 }), 7, 0], [P({ hip: [-1.6, 0], lean: -5, hn: [5, -34], hf: [18, -46], holdF: { k: 'cards', fan: 1.6, a: 150 }, face: 'smile', yaw: 54 }), 14, 2, { e: 'in' }], [b, 10, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', hn: [12, -40], handN: 'cup', lean: 0 }), 5, 0], [P({ face: 'wide', hn: [14, -41], handN: 'cup', lean: 1 }), 6, 0], [P({ face: 'smile', hn: [13, -38], handN: 'open', lean: -2 }), 5, 0], [P({ face: 'wide', hn: [11, -40], handN: 'point', lean: -3, hf: [16, -44], holdF: { k: 'cards', fan: 1.3 } }), 7, 0], [P({ face: 'smile', hn: [9, -37], handN: 'fist', lean: -4, hf: [16, -44], holdF: { k: 'cards', fan: 1.3 } }), 10, 1, { tb: 4 }], [b, 7, 0]],
});

// Malakor the Ash-Wanderer, travelling merchant: bald, grey and worn thin, a long black coat clasped with silver, a mantle
// of horn-brown hide, a plum sash; his whole trade on his back, pots and a lamp swinging from it, and a blackthorn taller
// than he is. He beckons, slowly.
const PACK = (() => { const im = new Img(20, 34), L = H.leather, R = F.grey, C = A.copper; im.rect(3, 6, 12, 18, L[2]); im.rect(11, 6, 4, 18, L[3]); im.rect(3, 6, 2, 18, L[1]); im.rect(2, 5, 13, 3, L[4]); im.rect(2, 8, 13, 1, L[1]); im.rect(4, 13, 10, 1, L[1]); im.rect(4, 14, 10, 5, L[3]); im.rect(4, 14, 10, 1, L[4]); im.rect(8, 15, 2, 2, E.gold[3]);
  im.rect(1, 0, 14, 5, R[2]); im.rect(1, 0, 14, 2, R[3]); im.rect(3, 0, 9, 1, R[4]); im.rect(1, 1, 3, 3, R[1]); im.rect(2, 2, 1, 1, R[3]); im.rect(6, 0, 1, 5, L[1]); im.rect(11, 0, 1, 5, L[1]); im.rect(3, 23, 12, 1, L[1]); void C; return im; })();
const POT = ['...i..', '...i..', '.cccc.', 'cCCCcd', 'cCccdd', '.cddd.'], LAMP = ['.i.', '.i.', 'iIi', 'kfk', 'kFk', 'iIi'];
person('malakor', {
  B: { shr: 7.4, cw: 0.94, ww: 0.86, cd: 0.94, arm: 0.86, leg: 0.84, torso: 17.6, thi: 16.4, shi: 15.8, hunch: 3.4, foot: 0.95 }, skin: M.skinP, robe: true, front: true,
  legs: { R: M.coal, boot: mat(F.black, 2), kind: 'shoe' },
  arm: { S: M.coal, kind: 'full', cuff: M.horn, cuffL: 3.4, under: mat(F.grey, 3), hand: F.skinP, cape: { S: M.horn, l: 7, w: 4.6, rag: 1, hem: [A.horn[0], A.horn[1], A.horn[1], A.horn[1]] } },
  cloth: { coat: { n: 17, kn: 8, a0: -164, a1: 164, u: 4, rf: 4.6, rs: 6, fl: 0.8, open: 2.2, off: 1.1, drop: () => 33.6, floor: 1.4, rip: 1.1, paint: (q) => (q.end < 1.3 && (Math.floor(q.jj * 1.6) & 1) ? 0 : !q.back && q.edge < 0.3 ? COAL[4] : drape(M.coal, { pl: 2.2, line: M.plum })(q)) },
    sash: { n: 3, kn: 7, a0: 124, a1: 140, u: 3.6, rf: 6, rs: 6.8, fl: 0.8, off: 2, drop: () => 19, group: G.apron, bias: 2, wind: 1.3, rip: 2, paint: (q) => (q.end < 2 && Math.floor(q.jj * 3) & 1 ? 0 : M.plum(q.v + 0.15, q.jj > 1 ? 1 : 0)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 5.4) return M.plum(v, 1); const rag = 6.4 + (Math.floor((s + 30) / 2.4) & 1) * 1.2; if (u > rag) return M.horn(v, as < 0.7 && u < 15 ? -1 : 0); if (u > rag - 1) return A.horn[0]; return as < 0.6 ? COAL[1] : M.coal(v); },
  collar: (V, g) => drawRings(V, g, [[15.6, 4.8, 6.2, 0], [18, 4.4, 5, -0.4], [20.4, 5.2, 5.6, -1.4]], (q) => (q.back ? A.horn[1] : q.t > 0.84 ? A.horn[4] : M.horn(q.v)), G.collar, { a0: -118, a1: 118, bias: 0.6 }),
  back: 1,
  extra: (V, g, p) => { const a = g.at(14.4, -4.4, 0), x = rnd(a[0]) - 17, y = rnd(a[1]) - 8, sw = rnd(clamp((p.sway || 0), -1.4, 1.4)); V.sprite(PACK, x, y, 1.4, G.back); stamp(V, POT, { i: IRON[4], c: A.copper[2], C: A.copper[4], d: A.copper[1] }, x + 3 + sw, y + 27, 1.2, G.back); stamp(V, LAMP, { i: IRON[4], I: IRON[5], k: IRON[1], f: E.flame[3], F: E.flame[4] }, x + 11.5 - sw, y + 28, 2, G.back);
    pin(V, g, 12.4, 176, ['.S.', 'SsS', '.S.'], { S: SILV[3], s: A.plum[3] }); },
  pose: { hip: [-1.2, 0], lean: 4, yaw: 40, hf: [21, -39], handF: 'fist', holdF: { k: 'staff', g: G.propF }, an: [-16, 8], handN: 'open' },
  walk: { st: 2, tw: 5, roll: 7, lean: 3, bob: 0.7, lift: 0.8, sw: 10, cw: 12, hold: (o, i, c) => { o.hf = [[20, 18, 16, 14, 12, 10, 13, 17][i], -39 - [0, 0, 0, 0, 0, 0, 3, 3][i]]; o.holdF = { k: 'staff', g: G.propF }; o.sway = Math.sin((i / 8) * 6.283 * 2) * 1.4; } },
  gesture: (b, P) => { const B1 = { hip: [-0.8, -0.2], lean: 6, yaw: 26 }; return [[b, 7, 1], [P({ hip: [-1.4, 0], lean: 1, hn: [8, -38], handN: 'open', sway: -1 }), 9, 1], [P({ ...B1, hn: [13, -50], handN: 'cup', hd: 0, face: 'talk', sway: 1 }), 10, 1], [P({ ...B1, hn: [9.4, -49], handN: 'pinch', lean: 5 }), 11, 1], [P({ ...B1, hn: [13, -49.4], handN: 'cup', sway: -1 }), 10, 1], [P({ ...B1, hn: [9.4, -49], handN: 'pinch', lean: 5 }), 11, 1], [P({ ...B1, hn: [13, -48.6], handN: 'cup', face: 'smile' }), 12, 1], [P({ hip: [-1, -0.2], lean: 5, hn: [9, -36], handN: 'open' }), 9, 0], [b, 13, 0]]; },
  talk: words({ lean: 6, hn: [14, -42], handN: 'cup' }, { lean: 3, hn: [15, -39], handN: 'open', hd: 0 }, { lean: 4, hn: [10, -36], handN: 'open' }),
});

// ---------------------------------------------------------------- the town's own
// Bram Kettle, keeper of the Tolling Bell: a barrel of a man, bald above a grey fringe, a brown waistcoat straining over a
// paunch, sleeves rolled, a long white apron, a towel on his shoulder. He rubs up a tankard and holds it to the lamp.
const SHIRT = mat(F.cream, 2);
person('bram', {
  B: { shr: 8.6, cw: 1.16, cd: 1.12, ww: 1.24, wd: 1.12, belly: 7, arm: 1.16, leg: 1.12, thi: 15.2, shi: 14.6, torso: 17.2, hr: 3.6, foot: 1.05 }, skin: M.skin, neck: 3, front: true, headF: 0.4,
  legs: { R: M.grey, boot: M.hide, kind: 'short' },
  arm: { S: SHIRT, kind: 'rolled', skin: M.skin, hand: H.skin, cape: { S: M.brown, l: 3, w: 4.4 } },
  cloth: { apron: { n: 10, kn: 7, a0: 100, a1: 256, u: 1.8, rf: 11, rs: 8.8, fl: 0.12, off: 1, f0: 0.4, drop: () => 21.7, rip: 0.8, group: G.apron, bias: 0.6, paint: (q) => (q.back ? A.ivory[0] : q.end < 1 ? A.ivory[1] : drape(M.pale, { pl: 2.5, off: 0.4, from: 0.1 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 0.6 && u < 2.2) return A.ivory[v > 0.5 ? 3 : 1]; if (u < 0.6) return M.grey(v); if (as < lerp(0.4, 3.6, clamp((u - 9) / 7))) return u > 14.8 && as < 1.6 ? M.skin(v, -1) : SHIRT(v); if (as < lerp(0.4, 3.6, clamp((u - 9) / 7)) + 0.8) return WOOD[1]; if (u > 14.4 && as > 11) return SHIRT(v); return M.brown(v, 0); },
  extra: (V, g, p) => { buttons(V, g, [6.4, 8.8], 172, GOLD[4], GOLD[2]); const s = g.armN.sh, x = rnd(s[0]) - 3, y = rnd(s[1]) - 4, sw = rnd(clamp((p.swingN || 0) * 0.3, -1, 1)), im = new Img(9, 17); im.rect(1, 0, 6, 3, F.slate[4]); im.rect(0, 2, 6, 3, F.slate[4]); im.rect(4, 2, 2, 3, F.slate[3]); for (let j = 5; j < 16; j++) { const o = j > 9 ? sw + 1 : 1; im.rect(o, j, 5, 1, F.slate[3]); im.px(o, j, F.slate[2]); im.px(o + 3, j, F.slate[4]); if (j === 11 || j === 13) im.rect(o, j, 5, 1, LIN[3]); } V.sprite(im, x, y, 13, G.back); },
  pose: { hip: [-1.4, 0], lean: -4, yaw: 44, hf: [15.4, -41], handF: 'fist', holdF: { k: 'tankard', dx: -1 }, hn: [11.6, -38], handN: 'fist', holdN: { k: 'rag' }, fn: [-5.6, ANK, 0], ff: [6.6, ANK, 0], zN: 2.6, zF: 0 },
  idle: { shift: 1.3 },
  walk: { tw: 9, roll: 11, lean: 0, bob: 1.1, lift: 0.75, cw: 8, shr: 0.5, mid: 0.4, hold: (o, i, c) => { o.hip[0] += 0; } },
  gesture: (b, P) => { const rub = (x, y, o) => P({ lean: -2, hd: 9, hn: [x, y], hf: [15.4, -41], ...o }), up = { hip: [-1.8, 0.2], lean: -7, hd: -8, hf: [20, -56], hn: [11, -34], sy: 0, syF: 1 }; return [[b, 4, 1], [rub(12, -41), 5, 0], [rub(15.4, -37), 5, 0], [rub(12, -41, { hip: [-1.2, -0.3] }), 5, 0], [rub(15.4, -37, { hip: [-1.2, -0.3] }), 5, 0], [rub(12, -40, { face: 'talk' }), 5, 1], [P({ ...up, hf: [20, -55] }), 10, 0], [P({ ...up, face: 'blink' }), 5, 0], [P({ ...up, face: 'squint', yaw: 40 }), 17, 0], [P({ ...up, hf: [20, -55], face: 'smile' }), 10, 1], [P({ hip: [-1, -0.8], lean: -2, hf: [15.4, -39.6], face: 'smile' }), 7, 0], [b, 6, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', hf: [18, -42], lean: -2 }), 5, 0], [P({ face: 'wide', hf: [19, -44], lean: -1 }), 7, 0], [P({ hf: [18, -42], lean: -4 }), 5, 0], [P({ face: 'wide', hf: [18, -41], lean: -6, hn: [15, -42], hd: 0 }), 7, 0], [P({ face: 'talk', lean: -5, hn: [14, -40] }), 8, 1], [b, 9, 0]],
});

// Jory Pell, the night watchman: young, straight-backed and frightened, a felt cap, a slate greatcoat with iron buttons, a
// red scarf; he lifts his lantern and looks into the dark behind it.
person('jory', {
  B: { shr: 7.7, cw: 1, ww: 0.98, arm: 1, leg: 0.96, torso: 17.2, thi: 16, shi: 15.4 }, skin: M.skin, front: true,
  legs: { R: M.grey, boot: M.hide, kind: 'tall' },
  arm: { S: M.slate, kind: 'full', cuff: mat(F.slate, 3), hand: H.glove, cape: { S: M.slate, l: 7, w: 4.5, hem: [F.slate[0], F.slate[1], F.slate[1], F.slate[4]] } },
  rim: rimOf([[F.slate, H.steel[2], F.slate[3]]]),
  cloth: { coat: { n: 14, kn: 8, a0: -154, a1: 154, u: 4.2, rf: 4.8, rs: 6.5, fl: 0.85, off: 0.8, vent: 6, sew: 3, drop: (a) => 28.6 - (Math.abs(a) / 154) ** 2 * 3, rip: 1.3, paint: (q) => (!q.back && q.edge < 0.34 ? F.slate[4] : !q.back && q.end < 1.2 ? F.slate[1] : drape(M.slate, { pl: 2, line: mat(F.grey, 1) })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 5) return as < 1.5 ? IRON[u > 4.2 ? 5 : 4] : M.hide(v, u > 4.4 ? 0 : -1); if (u > 5 && s < 2.8 && s > 2) return F.slate[1]; if (u > 10 && u < 10.9 && as > 4) return F.slate[1]; if (u > 5 && s > -2.6 && s < 2) return M.slate(v, 1); return M.slate(v); },
  collar: (V, g) => { drawWrap(V, g, A.crimson, { h: 0.4 }); },
  extra: (V, g) => { for (const u of [6.6, 9.2, 11.8]) { pin(V, g, u, 157, ['a', 'b'], { a: IRON[5], b: IRON[3] }); } const c = surf(g, 13.6, 196, 1); stamp(V, ['Rr.', 'rRr', '.rR', '.rr', '..d'], { R: A.crimson[3], r: A.crimson[2], d: A.crimson[1] }, c[0] + 1, c[1] - 1, 11);
    const k = surf(g, 2.4, 104, 1); stamp(V, ['.ii.', 'i..I', 'i..I', '.II.', '.i.I', '.i.I', '.ii.', '.i..'], { i: IRON[4], I: IRON[5] }, k[0], k[1] + 3, k[2] + 2.4); },
  pose: { hip: [-0.6, 0], lean: 1, yaw: 40, hn: [12, -36], handN: 'fist', holdN: { k: 'lantern' }, af: [12, 30], handF: 'fist' },
  idle: { hold: (o, i, b, s) => { o.holdN = { k: 'lantern', sw: rnd(s * 0.6) }; } },
  walk: { tw: 7, roll: 6, lean: 3, bob: 1, cw: 13, nod: 0, hold: (o, i, c, late) => { o.holdN = { k: 'lantern', sw: [1, 0, -1, 0, 1, 0, -1, 0][i] }; } },
  gesture: (b, P) => { const K = (sw) => ({ k: 'lantern', sw }), hi = { hip: [-1.4, 0.2], lean: -4, sy: 1, hn: [17, -53], hf: [9, -36], handF: 'open', yaw: 32 }; return [[b, 5, 1], [P({ hip: [0, -0.8], lean: 4, hd: 8, hn: [11, -37], holdN: K(-1) }), 7, 1], [P({ ...hi, hn: [17, -52], holdN: K(1) }), 9, 0], [P({ ...hi, holdN: K(-1) }), 9, 0], [P({ ...hi, holdN: K(0), hd: -8 }), 14, 0], [P({ ...hi, holdN: K(0), face: 'blink' }), 5, 0], [P({ ...hi, holdN: K(0), hd: 9, lean: 1, hip: [-0.6, -0.4], yaw: 24 }), 19, 1], [P({ hip: [-0.4, -0.6], lean: 3, hn: [13, -38], holdN: K(-1) }), 9, 0], [b, 13, 0]]; },
  talk: words({ lean: 4, hf: [15, -39], handF: 'open', holdN: { k: 'lantern', sw: 1 } }, { lean: 0, hf: [16, -43], handF: 'point', holdN: { k: 'lantern', sw: -1 } }, { lean: 1, hf: [12, -34], handF: 'fist' }),
});

// Silas Crane, the undertaker: the tallest man in Bellmourn and the thinnest, a black frock coat, a white stock, white
// gloves folded one on the other, a plum ribbon round a tall hat. He touches the brim, and bows an inch.
const SOOT = mat(COAL, 2);
const GLOVE = [LIN[1], LIN[2], LIN[3], LIN[4], A.ivory[4]];
person('silas', {
  B: { torso: 18, thi: 17, shi: 16.6, shr: 7.2, cw: 0.9, cd: 0.94, ww: 0.84, wd: 0.88, arm: 0.84, leg: 0.82, ua: 9.6, fa: 9.2, hunch: 2, foot: 1 }, skin: M.pale, front: true,
  legs: { R: mat(F.grey, 1), boot: mat(F.black, 2), kind: 'shoe' }, rim: rimOf([[COAL, H.steel[1], F.grey[3]]]),
  arm: { S: SOOT, kind: 'full', under: mat(LIN, 3), hand: GLOVE },
  cloth: { coat: { n: 14, kn: 8, a0: -146, a1: 146, u: 4.2, rf: 4.3, rs: 5.6, fl: 0.7, off: 0.8, vent: 6, sew: 3, drop: (a) => 27 - (Math.abs(a) / 146) ** 2 * 3, rip: 0.8, paint: (q) => (!q.back && q.edge < 0.32 ? COAL[4] : !q.back && q.end < 1 ? COAL[1] : drape(SOOT, { pl: 2, line: M.plum })(q)) } },
  trunk: ({ u, s, as, v }) => { const op = lerp(0.8, 3, clamp((u - 8) / 7)); if (u > 7 && as < op) return u > 13.4 ? LIN[4] : A.plum[v > 0.6 ? 2 : 1]; if (u > 7 && as < op + 1.6) return SOOT(v, 1); if (as < 0.5) return COAL[1]; return SOOT(v); },
  collar: (V, g) => { drawRings(V, g, [[16, 3.6, 4.4, 0], [19.4, 3.4, 4, -0.2]], (q) => (q.back ? COAL[1] : q.t > 0.75 ? COAL[4] : SOOT(q.v)), G.collar, { a0: -112, a1: 112, bias: 0.4 }); const c = surf(g, 16, 180, 1); stamp(V, ['WWWw', 'WWww', '.WWw', '.WWd', '.Ww.', '.wd.'], { W: LIN[4], w: LIN[3], d: LIN[2] }, c[0], c[1] + 1, c[2] + 2); },
  extra: (V, g) => { const a = surf(g, 9, 172, 0.8), b = surf(g, 7.4, 116, 0.8); for (let i = 0; i <= 8; i++) { const t = i / 8, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t) + Math.sin(t * Math.PI) * 2.2; stamp(V, ['a'], { a: SILV[i & 1 ? 2 : 4] }, x, y, 8, G.small); } buttons(V, g, [6], 176, SILV[3], SILV[1]); },
  pose: { hip: [-1, 0], lean: 1, yaw: 44, hn: [6.4, -35], handN: 'fist', hf: [9.4, -33.6], handF: 'fist', fn: [-3.6, ANK, 0], ff: [6, ANK, 0] },
  idle: { shift: 0.6, sway: 0.6, rise: 0 },
  walk: { tw: 4, roll: 4, lean: 2, bob: 0.6, lift: 0.7, heel: 0.8, cw: 9, cx: 0.3 },
  gesture: (b, P) => { const br = (o) => P({ handF: 'pinch', zF: 0, front: true, ...o }); return [[b, 4, 1], [P({ hip: [-1.2, 0.2], lean: -2, hf: [15, -46], handF: 'open' }), 5, 0], [br({ hip: [-1.2, 0.2], lean: -1, hf: [9.6, -61.4], yaw: 38 }), 6, 0], [br({ hip: [-1.8, -0.8], lean: 9, hf: [13.6, -60.4], hold: 'down', yaw: 36 }), 5, 0], [br({ hip: [-2.2, -1.2], lean: 14, hf: [16.4, -58.6], hold: 'down', face: 'blink', yaw: 34 }), 13, 0], [br({ hip: [-1.8, -0.6], lean: 8, hf: [13.4, -60.6], hold: 'down', yaw: 36 }), 6, 0], [br({ lean: 1, hf: [9.8, -61.4], face: 'smile', yaw: 38 }), 8, 1], [P({ lean: 1, hf: [15, -44], handF: 'open', face: 'smile' }), 7, 0], [b, 11, 0]]; },
  talk: words({ lean: 4, hn: [13, -39], handN: 'cup' }, { lean: 2, hn: [14, -37], handN: 'open', hd: 8 }, { lean: 1, hn: [10, -34.5], handN: 'fist' }),
});

// Dusty Bray, the smith's apprentice: a boy still growing into his feet, sandy hair that will not lie down, a leather apron
// too long for him, sweeping the yard with a besom taller than he is.
person('dusty', {
  B: { torso: 14.6, thi: 13, shi: 12.6, ua: 7.9, fa: 7.3, shr: 6.6, cw: 0.88, cd: 0.94, ww: 0.86, wd: 0.92, arm: 0.86, leg: 0.88, foot: 1, hr: 2.7 }, skin: M.skin, front: true,
  legs: { R: M.slate, boot: M.hide, kind: 'short' },
  arm: { S: M.grey, kind: 'rolled', skin: M.skin, hand: H.skin }, armN: { S: mat(F.grey, 3) },
  cloth: { apron: { n: 8, kn: 6, a0: 110, a1: 244, u: 4.2, rf: 4.8, rs: 6, fl: 0.15, off: 0.6, pull: 0.9, damp: 0.76, drop: () => 19, rip: 0.8, group: G.apron, bias: 0.6, paint: (q) => (q.back ? H.leather[1] : q.edge < 0.22 || q.end < 1 ? H.leather[2] : drape(M.hide, { pl: 3, off: 1, from: 0.35 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 4.8) return M.hide(v, -1); if (u > 4.8 && u < 12.6 && as < lerp(5, 3.4, clamp((u - 5) / 7))) return M.hide(v, u > 11.6 ? 1 : 0); if (u >= 12.6 && Math.abs(as - lerp(3, 4, clamp((u - 13) / 4))) < 0.7) return M.hide(v, -1); if (u > 13.4 && as < (u - 13) * 0.6) return M.skin(v, -1); return mat(F.grey, 3)(v); },
  extra: (V, g, p) => { const q = surf(g, 2.8, 62, 1), sw = rnd(clamp((p.swingN || 0) * 0.4, -1, 1)); stamp(V, ['.Rr', 'RRr', 'Rrr', 'rrd', '.rd', '.d.'], { R: A.crimson[3], r: A.crimson[2], d: A.crimson[1] }, q[0] + sw * 0.5, q[1] + 3, q[2] + 1.4); },
  pose: { hip: [-1.2, -0.4], lean: 6, yaw: 36, hn: [6.4, -30], handN: 'fist', hf: [11.4, -22.5], handF: 'fist', holdN: { k: 'broom', a: 37 }, zF: 1.2, fn: [-5, ANK, 0], ff: [6, ANK, 0] },
  idle: { hand: 0 },
  walk: { tw: 8, roll: 8, lean: 2, bob: 1.5, lift: 1.2, cw: 10, hold: (o, i, c) => { o.hn = [6.4 + c * 0.8, -30]; o.hf = [11.4 + c * 0.8, -22.5]; o.holdN = { k: 'broom', a: 37, drag: -1 }; } },
  gesture: (b, P) => { const bk = { hip: [-2.6, 0], lean: 2, yaw: 48, hn: [2, -32], hf: [7.1, -21.8], holdN: { k: 'broom', a: 30, drag: 1 } }, fw = { hip: [1, -1.6], lean: 15, yaw: 20, hn: [13, -30], hf: [18, -22.5], holdN: { k: 'broom', a: 36, drag: -3 }, hd: 8 }, mid = (o) => ({ hip: [-0.8, -0.8], lean: 8, yaw: 34, hn: [7.6, -32], hf: [12.7, -21.8], holdN: { k: 'broom', a: 30, drag: -2 }, ...o }); return [[b, 4, 0], [P(bk), 6, 0], [P({ ...bk, hip: [-2.8, 0.2] }), 4, 0], [P(mid()), 4, 0], [P(fw), 5, 0], [P({ ...fw, hip: [1.2, -1.8], lean: 16 }), 5, 0], [P(mid({ holdN: { k: 'broom', a: 26.6, drag: 2 }, hn: [7.6, -35], hf: [12.7, -24.8] })), 4, 0], [P(bk), 6, 0], [P({ ...bk, hip: [-2.8, 0.2] }), 4, 0], [P(mid()), 4, 0], [P(fw), 5, 0], [P({ ...fw, hip: [1.2, -1.8], lean: 16 }), 5, 0], [P({ hip: [-1.4, 0], lean: 2, hd: -8, face: 'wide', hn: [6.4, -30], hf: [11.4, -22.5] }), 8, 0], [P({ hip: [-1.8, 0.2], lean: -2, hd: -8, face: 'smile', hn: [6.4, -30], hf: [11.4, -22.5], sy: 1 }), 12, 1], [b, 9, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', lean: 2, hd: 0 }), 5, 0], [P({ face: 'wide', lean: 0, hf: [15, -38], handF: 'splay', hd: -8 }), 7, 0], [P({ face: 'smile', lean: 2, hf: [16, -36], handF: 'open' }), 5, 0], [P({ face: 'wide', lean: 3, hf: [16, -34], handF: 'open' }), 6, 0], [P({ face: 'smile', lean: 3, hf: [14, -29], handF: 'open' }), 8, 1], [b, 8, 0]],
});

export const VENDOR_IDS = ['garrick', 'stevie', 'lily', 'wren', 'zafir', 'jamie', 'fortunato', 'malakor'];
export const TOWN_IDS = ['bram', 'jory', 'silas', 'dusty'];
