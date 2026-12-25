// The coupled gaolers, Long Link and Short Link (two new kinds, always met together): two warders who let a prisoner slip in the night and
// were shackled to one another in the morning till he is found. A long one, stooped, tired to the ends of his moustache, in a waistcoat
// that was made for him by the yard; a short one, all chest and whiskers and temper. Each has an iron cuff on his near wrist, and what
// runs between the cuffs is the game's own (src/foes/redo/_links.js): the chain is drawn live, from the hands these pictures say.
// On the thieves' bones and tools (../thieves/_thieves.mjs, imported and never changed); their faces on Straker's skull (../_visage.mjs).
import { lay, bodyBox, puff, bodyOf, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, lerp, R, INK, PAL, SKIN, LEATHER, BOOT, IRON, LINEN, down, leg, hands, parse, DUST, headOn, k, stride, running, bakeClips, finishTable, HOSE } from '../thieves/_thieves.mjs';
import { seen } from '../thieves/_faces.mjs'; import { visage, eyes } from '../_visage.mjs';
const { PHOBOS: PH, FOES_GARRISON: FG, HERO } = PAL, TEAL = FG.teal, MUST = FG.mustard, STEEL = FG.steel, GREY = FG.linen, RUST = [PH.leather[1], PH.ochre[1], PH.ochre[2], PH.ochre[3], PH.ochre[4]];
const ink = { brow: HERO.hair[0], lip: HERO.skin[1] };
const LONG = visage('longlink', { rise: 1, px: `
  ......BCCCDD.....
  .....BBCCCDDDE...
  .....BCCCCCDDDE..
  ....BBCCCCCDDDD..
  ....tTTTTTTTTTTT.
  .....1123lmrrrr..
  .....112sLmmweL..
  .....111slmmllLl.
  ......11asmmmmLLl
  .......aasmUvVVv.
  ........asuvNMvV.
  ........aUvsmmuv.
  .........uasml.u.
  .........asmm....` }, { skin: HERO.skin, hair: GREY.slice(0, 5), hat: PH.leather.slice(1), trim: [STEEL[4], STEEL[2]], beard: [GREY[1], GREY[2], GREY[3], GREY[4]], ...ink });
const SHORT = visage('shortlink', { px: `
  .......mllLL.....
  .....smmllLLLL...
  ....asmmmllLLLl..
  ....2smmmmmllll..
  ....232smmmrrrr..
  ....2342lLmmweL..
  ....2343slmmlppp.
  .....2344asVVvVp.
  .....23445VVVmNv.
  ......2345VVvvV..
  .......s345Vvvm..
  .......aasmmml...
  ........aasmm....` }, { skin: HERO.skin, hair: RUST, beard: RUST.slice(1), nose: PH.blood[5], ...ink, brow: RUST[0] });
const set = (V) => ({ ...seen(V), squint: V('level', 'squint'), cross: V('down', 'strain'), glee: V('level', 'grin'), daze: V('up', 'blink'), low: V('down', 'squint') });
const HAND = hands(PH.leather, 3, SKIN, 3), FHAND = hands(PH.leather, 2, SKIN, 2);
const TH = parse(`
  -.-.+..+
  -.--.+.+
  --.-.+.+
  -.-.+..+`), SM = parse(`
  -..+..
  .--.+.
  -..+..`);
// ---- the two builds
const MEN = {
  longlink: { K: { w: 8, h: 74 }, B: { TH: 17.4, SH: 17, UA: 12.8, FA: 12.8 }, sN: [-2.8, 19.4], sF: [3.4, 19.6], nk: [1.8, 22], heads: set(LONG), arm: [2.7, 2.9, 2.3], sleeve: LINEN, si: 2,
    leg: { cloth: HOSE, ci: 2, thigh: [[0, 4.2, 4.4], [0.4, 4, 4.2], [0.78, 3.2, 3.2], [1, 3, 3]], tmap: TH, kcap: 2.4, foot: 'soft', boot: BOOT, bi: 3, top: 0.3, shaft: [[0, 3.2, 3], [0.5, 2.9, 2.6], [1, 2.6, 2.5]], smap: SM, cuff: { h: 3, w: 0.8, w1: 1.2, M: LEATHER, i: 3 } },
    trunk(L, m0, sat) {   // the waistcoat, a yard of it, skirted to his thighs (and lying along them when he is sat on the floor); a mustard cloth at his neck
      const m = (x, y) => (sat && y < 0 ? m0(x - y * 0.9, y * 0.3) : m0(x, y * 1.21));
      shape(L, m, [[-4.8, 17.2], [-0.8, 18.8], [3.2, 17.8], [5.6, 14], [6.2, 8], [5.8, 2], [7, -6, 1], [6.6, -10, 1], [-5.6, -10.4, 1], [-5.8, -4], [-4.8, 3], [-5.8, 11]], TEAL, 3, { planes: [[2, [[-7, 19], [-2.4, 19], [-1.8, 8], [-2.6, -11], [-7, -11]]], [1, [[-7, 19], [-4.4, 16], [-3.6, 4], [-4.6, -11], [-7, -11]]], [4, [[4, 13], [6.4, 9], [6.4, 3], [4.6, 5]]]], lines: [[1, [[3, 16], [3.6, 2], [4.2, -10]]], [1, [[-1, -3], [-1.4, -10]]]], under: -1 });
      shape(L, m, [[-5.6, 3.4, 1], [6.4, 2.6, 1], [6.3, 0, 1], [-5.7, 0.8, 1]], LEATHER, 2, { under: -1 }); for (const y of [13.4, 10, 6.6]) { const q = m(4.2, y); L.px(R(q[0]), R(q[1]), MUST[5]); } { const q = m(3.4, 1.6); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, MUST[4]); L.px(R(q[0]), R(q[1]), MUST[1]); }
      shape(L, m, [[-3.4, 18], [1, 20], [4.8, 18.4], [5.2, 15.6], [2.4, 13.6], [-2.6, 15.6]], MUST, 3, { planes: [[2, [[-4, 19], [-0.6, 19], [0, 13], [-4, 14]]]], lines: [[1, [[-1, 16.4], [3.6, 15]]]], under: -1 });
    } },
  shortlink: { K: { w: 9, h: 48 }, B: { TH: 9, SH: 8.8, UA: 8, FA: 8.2 }, sN: [-4.2, 11.8], sF: [5, 12], nk: [1.8, 13.6], heads: set(SHORT), arm: [3.8, 4.2, 3], sleeve: TEAL, si: 3,
    leg: { cloth: HOSE, ci: 2, thigh: [[0, 5, 5.4], [0.4, 5, 5.2], [0.78, 4, 4], [1, 3.6, 3.6]], tmap: TH, kcap: 2.8, foot: 'soft', boot: BOOT, bi: 3, top: 0.3, shaft: [[0, 3.9, 3.6], [0.5, 3.6, 3.2], [1, 3.1, 3]], smap: SM, cuff: { h: 2.6, w: 0.8, w1: 1.2, M: LEATHER, i: 3 } },
    trunk(L, m) {   // the jerkin, which has not met across him these ten years; the shirt between, a belt under it all
      shape(L, m, [[-6.4, 12.4], [-1.4, 14.8], [4.4, 13.8], [8.6, 10], [11, 4.6], [10.8, 0], [8.4, -3.6, 1], [-6.8, -4, 1], [-8.2, 1], [-8.4, 7.4]], MUST, 3, { planes: [[2, [[-10, 15], [-3.4, 15], [-3.6, 5], [-4, -5], [-10, -5]]], [1, [[-10, 13], [-6.2, 11], [-6, -5], [-10, -5]]]], lines: [[1, [[-3, -1], [-2.6, -4]]]], under: -1 });
      shape(L, m, [[2.6, 13.6, 1], [5.6, 13, 1], [9.2, 9], [10.6, 4.4], [10.4, 0.4, 1], [5.6, 0.6, 1], [4.4, 6]], LINEN, 3, { planes: [[2, [[2, 14], [5, 13], [6.4, 6], [6.6, 0], [4, 0]]]], lines: [[1, [[8.2, 9], [8.6, 1]]]], under: -1 });
      shape(L, m, [[-8, 1, 1], [10.8, 1.2, 1], [10.2, -2.2, 1], [-7.6, -2.2, 1]], LEATHER, 2, { under: -1 }); { const q = m(7, -0.5); L.rect(R(q[0]) - 2, R(q[1]) - 2, 5, 4, MUST[5]); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, LEATHER[1]); }
      { const q = m(-3.4, -2.6); for (const [x, y] of [[0, 0], [1, 3], [-2, 3]]) { L.rect(R(q[0]) + x, R(q[1]) + y, 1, 4, STEEL[2]); L.rect(R(q[0]) + x - 1, R(q[1]) + y + 3, 3, 1, STEEL[3]); } }   // his keys, which are no use to him: he has tried them all
    } },
};
// ---- one painter for both
function person(id) {
  const W = MEN[id], { K, B } = W, Y = id === 'longlink', H0 = Y ? 33.6 : 17.4;
  const IDLE = Y ? { hip: [-1, 33.6], lean: 5, curl: 10, head: 'level', hx: 0, hy: 0, an: [16, 34], nh: 'grip', bn: 1, af: [4, 32], fh: 'rest', bf: 1, fn: [6, 0, 0], ff: [-6, 0, 0], tw: 0 }
    : { hip: [-1, 17.4], lean: 3, curl: 0, head: 'cross', hx: 0, hy: 0, an: [15, 19], nh: 'grip', bn: 1, af: [12, 15], fh: 'grip', bf: 1, fn: [7, 0, 0], ff: [-7, 0, 0], tw: 0 };
  const rig = (p, P = (q) => q) => { const m = bodyOf(P, p, Y ? 4 : 3), hip = P([p.hip[0], -p.hip[1]]), SN = m(W.sN[0] + p.tw, W.sN[1]), SF = m(W.sF[0] - p.tw, W.sF[1]); return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(W.nk[0] + p.hx, W.nk[1] + p.hy), lN: legOf(P, hip, Y ? 1 : 2, p.fn, B), lF: legOf(P, hip, Y ? -1 : -2, p.ff, B), tilt: m.tilt }; };
  const [a0, a1, a2] = W.arm;
  function paint(st, f, pose) {
    const p = { ...IDLE, ...pose }, g = rig(p, st.P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, SL = W.sleeve;
    const farArm = () => lay(st, (L) => { tube(L, aF.el, aF.wr, [[0, a2, a2], [1, 2, 2]], SKIN, 2, { cap0: 2 }); tube(L, aF.sh, aF.el, [[0, a0, a0], [0.6, a1, a0], [1, a2 + 0.4, a2 + 0.4]], SL, W.si - 1, { cap0: 2, cap1: 2 }); stamp(L, FHAND[p.fh], aF.wr); }, { sep: INK });
    if (!p.farOver) farArm();
    lay(st, (L) => leg(L, g.lF, W.leg, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, W.leg, 0), { sep: INK });
    lay(st, (L) => W.trunk(L, m, p.hip[1] < 14 && p.lean > -40), { sep: INK });
    headOn(st, W.heads, p, g.nk); if (p.farOver) farArm();
    lay(st, (L) => { tube(L, aN.el, aN.wr, [[0, a2 + 0.2, a2 + 0.2], [0.6, a2, a2], [1, 2.1, 2.1]], SKIN, 3, { cap0: 2.2 }); tube(L, aN.sh, aN.el, [[0, a0 + 0.2, a0 + 0.2], [0.5, a1 + 0.2, a1], [0.88, a0, a0], [1, a0, a0]], SL, W.si, { cap0: 3, cap1: 1.4, mark: ({ s }) => (s > 0.84 ? [SL, W.si + 1] : 0) }); }, { sep: INK });
    // the cuff on his wrist: a broad iron hoop with its lock, and the staple the chain is made fast to
    lay(st, (L) => { stamp(L, HAND[p.nh], aN.wr); const u = sub(aN.wr, aN.el), n = Math.hypot(u[0], u[1]) || 1, q = add(aN.wr, u, -3.4 / n), e = add(aN.wr, u, 0.4 / n); tube(L, q, e, [[0, 3.4, 3.4], [1, 3.2, 3.2]], IRON, 4, { cap0: 0, cap1: 0, mark: ({ s }) => (s < 0.2 || s > 0.8 ? -2 : 0) }); }, { sep: INK });
    return finish(st, { foot: Y ? 40 : 30, bright: 99, body: p.box || bodyBox(K, st, g.nk, W.heads[p.head]), keep: (c) => eyes(c) || MUST.slice(5).includes(c), hold: (c) => LINEN.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
  }
  // ---- what he does. HI and LO: how high he holds the chain, at a man's throat or at his shins
  const HI = 41, LO = 9, h = (y) => H0 + y, back = Y ? -21 : -15;
  const brace = (hi, d) => hi ? { hip: [-4 - d, h(-2)], lean: -12, curl: -4, head: Y ? 'squint' : 'cross', an: [Y ? 14 - d : -15 - d, Y ? HI : 41], bn: Y ? 1 : -1, af: [Y ? 9 - d : 8 - d, Y ? HI - 2 : 30], fh: 'grip', farOver: 1, fn: [8, 0, -14], ff: [-9, 0, 0] }
    : { hip: [-5 - d, Y ? 17 : 11], lean: Y ? 26 : 14, curl: Y ? 26 : 12, head: Y ? 'low' : 'cross', an: [Y ? 15 - d : 14 - d, LO + 1], af: [Y ? 10 - d : 10 - d, LO + 2], fh: 'grip', fn: [9, 0, -10], ff: [-10, 0, 12] };
  const run = (hi) => running(4, Y ? 7.4 : 5, 1, -1, (j, a, b) => ({ hip: [1, h(-1.4) + [0, 1.6, 2, 0.6][j % 4] - (hi ? 0 : Y ? 8 : 3.4)], lean: hi ? (Y ? 15 : 8) : Y ? 46 : 32, curl: hi ? 8 : Y ? 4 : 10, head: hi ? (Y ? 'squint' : 'cross') : 'up', tw: hi ? 1.5 : 1, an: hi ? [Y ? back : -5, Y ? HI : 42] : [Y ? -5 : -6, LO + 2], bn: -1, af: [9 + b * 4, h(5) - a * 3 - (hi ? 0 : Y ? 14 : 4)], fh: 'grip' }));
  const clips = {
    idle: { loop: 1, keys: Y ? [k(20, {}), k(14, { hip: [-1, 33.2], an: [16, 33.4], head: 'wink' }), k(16, { hip: [-1, 33], an: [16, 33], head: 'down' }), k(18, { hip: [-1, 33.3], lean: 3, head: 'up', af: [5, 33] })]
      : [k(10, {}), k(8, { hip: [-1, 17], an: [15, 18.4], af: [12, 14.6] }), k(6, { head: 'level', an: [17, 23], hip: [-1, 17.8] }), k(6, { head: 'cross', an: [16, 17], hip: [-1, 16.6] }), k(8, { hip: [-1, 17.2] })] },
    walk: { loop: 1, speed: Y ? 0.8 : 0.72, keys: stride(Y ? 6 : 5, Y ? 3.8 : 2.9, 0.4, -0.6, 0.9, (j, a, b) => ({ hip: [0, h(-0.6) + [0, -0.4, 0.5, 0.9][j % 4]], lean: (Y ? 9 : 5) + [0, 1, 0, -1][j % 4], tw: -b, an: [15 + b, IDLE.an[1] + Math.abs(b)], af: [(Y ? 4 : 8) - b * 5, IDLE.af[1]], fh: 'rest', head: Y ? 'level' : j === 2 || j === 3 ? 'level' : 'cross' })) },
    turn: { keys: [k(4, { lean: Y ? 2 : 0, an: [9, IDLE.an[1]], tw: 2 }), k(4, { lean: 0, an: [5, IDLE.an[1]], tw: 0 })] },
    // both fists go to where the chain is to be, and stop there: the glint is on the cuff
    tellhi: { tell: [1, 'glint', 26], keys: [k(7, { hip: [-2, h(-3)], lean: 4, an: [12, h(4)], af: [8, h(4)], fh: 'grip', head: 'level' }), k(26, brace(1, 0))] },
    tello: { tell: [1, 'glint', 26], keys: [k(7, { hip: [-2, h(-4)], lean: 16, an: [14, h(-4)], af: [9, h(-4)], fh: 'grip', head: 'down' }), k(26, brace(0, 0))] },
    bracehi: { loop: 1, keys: [k(5, brace(1, 0)), k(5, brace(1, 1))] }, bracelo: { loop: 1, keys: [k(5, brace(0, 0)), k(5, brace(0, 1))] },
    runhi: { loop: 1, speed: 2.7, keys: run(1) }, runlo: { loop: 1, speed: 2.7, keys: run(0) },
    // turning the rope: the fist goes round, and the rest of him with it. Key 0 the fist at the foot of its round, key 4 at the head
    skip: { loop: 1, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const a = (j / 8) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return k(6, { hip: [-3, h(-2.4) - c * 1.4], lean: (Y ? 6 : 2) + s * 3, curl: Y ? 6 : 0, head: Y ? (j === 4 ? 'wink' : 'level') : 'glee', an: [(Y ? 15 : 13) + s * 4, (Y ? 34 : 24) - c * 8], af: [3 - s * 2, h(3)], fh: 'rest', fn: [8, 0, 0], ff: [-8, 0, 0] }); }) },
    // the shackled wrist, backhand, to whoever has come too close
    cuff: { tell: [1, 'glint', 16], hit: { 2: Y ? [4, -56, 32, 32] : [4, -40, 26, 28] }, ev: { 2: 'swing' }, keys: [k(5, { an: [2, h(8)], tw: 3, lean: 0 }), k(16, { hip: [-3, h(-1)], lean: -8, curl: 0, an: [-10, h(14)], bn: -1, tw: 5, head: Y ? 'squint' : 'cross', af: [10, h(3)], fh: 'grip' }), k(5, { hip: [3, h(-3)], lean: 16, an: [Y ? 23 : 18, h(6)], tw: -4, fn: [12, 0, 0], ff: [-8, 0, 20], af: [-6, h(2)], head: Y ? 'level' : 'cross' }), k(9, { hip: [3, h(-3.4)], lean: 18, an: [Y ? 18 : 14, h(-3)], tw: -4, fn: [12, 0, 0], ff: [-8, 0, 16] }), k(7, { hip: [0, h(-1)] })] },
    // alone, with the other's empty cuff at the end of a yard and a half of chain: up behind him, over, and down (sw: where the chain is, degrees from straight ahead, up +)
    lash: { tell: [1, 'glint', 24], sw: [-70, 150, 60, -8, -40, -70], ev: { 2: 'swing', 3: 'crack' }, keys: [k(6, { an: [-4, h(4)], bn: -1, tw: 3, lean: 2 }), k(24, { hip: [-3, h(0)], lean: -12, curl: -4, an: [-8, h(26)], bn: -1, tw: 4, head: Y ? 'up' : 'cross', af: [11, h(6)], fh: 'open' }), k(4, { hip: [1, h(-1)], lean: 6, an: [11, h(26)], tw: 0, af: [6, h(4)] }), k(6, { hip: [4, h(-5)], lean: 24, an: [Y ? 22 : 17, h(-2)], tw: -4, fn: [13, 0, 0], ff: [-9, 0, 24], af: [-8, h(4)], fh: 'open', head: 'down' }), k(10, { hip: [4, h(-5.6)], lean: 26, an: [Y ? 20 : 15, h(-9)], tw: -4, fn: [13, 0, 0], ff: [-9, 0, 20] }), k(8, { hip: [1, h(-2)], lean: 10 })] },
    // the chain has caught: off his feet and after his own wrist
    yank: { loop: 1, keys: [k(5, { hip: [2, h(2)], lean: 40, curl: 6, head: 'daze', an: [Y ? 24 : 19, h(3)], af: [Y ? 14 : 12, h(9)], fh: 'open', fn: [-8, 9, 50], ff: [-15, 7, 60], tw: -3 }), k(5, { hip: [2, h(3)], lean: 46, curl: 8, head: 'daze', an: [Y ? 24 : 19, h(4)], af: [Y ? 10 : 9, h(13)], fh: 'open', fn: [-11, 7, 56], ff: [-12, 10, 50], tw: -3 })] },
    // and down on his seat with both hands to his head
    dazed: { loop: 1, keys: [0, 1, 2, 3].map((j) => { const s = [0, 1, 0, -1][j]; return k(9, { hip: [-8, Y ? 6 : 6.4], lean: 4 + s * 7, curl: 6, head: j === 1 ? 'down' : j === 3 ? 'daze' : 'wince', hx: s, an: [Y ? -19 + s * 2 : -17 + s * 2, Y ? 36 : 25], nh: 'open', bn: -1, af: [Y ? 2 + s * 3 : 3 + s * 2, Y ? 43 : 33], fh: 'open', fn: [Y ? 17 : 13, 1, -34], ff: [Y ? 12 : 9, 0.6, -30] }); }) },
    hurt: { keys: [k(4, { hip: [-4, h(-1)], lean: -12, curl: -6, head: 'shut', an: [10, h(8)], nh: 'open', af: [6, h(16)], fh: 'open', fn: [9, 4, -20], ff: [-8, 0, 0], tw: -1 }), k(6, { hip: [-5, h(-4)], lean: 10, curl: 10, head: 'wince', an: [9, h(0)], af: [9, h(4)], fn: [7, 0, 0], ff: [-11, 0, 6] }), k(5, { hip: [-3, h(-1.4)], head: 'down' })] },
    jump: { keys: [k(6, { hip: [-2, h(-7)], lean: 20, curl: 14, head: 'down', an: [8, h(-4)], af: [10, h(-2)] }), k(8, { hip: [0, h(2)], lean: 4, head: 'up', an: [11, h(12)], af: [10, h(17)], fh: 'open', fn: [8, 9, 6], ff: [-7, 3, 40] }), k(8, { hip: [0, h(2)], lean: 0, head: 'down', an: [10, h(15)], af: [9, h(20)], fh: 'open', fn: [8, 5, -10], ff: [-6, 7, 14] })] },
    land: { keys: [k(5, { hip: [-2, h(Y ? -17 : -6)], lean: 24, curl: 16, head: 'wince', an: [10, h(-10)], af: [12, h(-8)], ff: [-9, 0, 16], dust: [[-13, 4], [14, 4]] }), k(6, { hip: [-2, h(-4)], lean: 14 })] },
    // his knees, his seat, his back; the shackled arm last, let down by the weight on it
    death: { ev: { 3: 'thud' }, keys: [k(5, { hip: [-5, h(-1)], lean: -16, curl: -8, head: 'shut', an: [11, h(12)], nh: 'open', af: [4, h(20)], fh: 'open', fn: [9, 5, -24], ff: [-8, 0, 0] }), k(6, { hip: [-6, h(Y ? -15 : -7)], lean: -8, curl: 4, head: 'daze', an: [9, h(4)], nh: 'open', af: [8, h(6)], fh: 'open', fn: [8, 0, 0], ff: [-9, 0, 24] }),
      k(6, { hip: [-8, Y ? 7 : 7], lean: -26, curl: -6, head: 'daze', an: [8, Y ? 22 : 18], nh: 'open', af: [2, Y ? 26 : 20], fh: 'open', fn: [Y ? 17 : 13, 3, -30], ff: [Y ? 12 : 9, 1, -24], dust: [[-14, 4]] }),
      k(6, { hip: [-9, Y ? 4.6 : 6], lean: -84, curl: 0, head: 'shut', hq: 3, an: [Y ? -10 : -6, Y ? 14 : 15], nh: 'open', af: [Y ? -18 : -16, 12], fh: 'open', bf: -1, fn: [Y ? 18 : 14, 2, -50], ff: [Y ? 13 : 9, 0.6, -40], dust: [[-30, 5], [6, 4]] }), k(34, { hip: [-9, Y ? 4.4 : 6], lean: -86, curl: 0, head: 'shut', hq: 3, an: [Y ? 6 : 4, 3], nh: 'open', af: [Y ? -20 : -16, 9], fh: 'open', bf: -1, fn: [Y ? 18 : 14, 0.6, -56], ff: [Y ? 13 : 9, 0.4, -44] })] },
  };
  for (const c of Object.values(clips)) c.hand = c.keys.map((q) => { const g = rig({ ...IDLE, ...q.p }); return g.aN.wr.map(R); });   // where the chain is made fast, frame by frame
  return { K, IDLE, rig, paint, clips, NAMES: Object.keys(clips), bakeKind: () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g) => g.aN.wr)) }) };
}
export const LINKS = { longlink: person('longlink'), shortlink: person('shortlink') };
void lerp; void dir; void down;
