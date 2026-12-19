// The Coven (24 spellcasters of foe_casters, foe_magi and the lich of foe_lords), taken through the art directive.
// 19 December 2026. The 18 December designs stand: each kind's face, headpiece, shoulder piece, collar, belt, dye,
// trim, hem length, build and tool (the rows of costume('robe') in _recast.mjs). What was wrong was the rendering:
// every one stood in a 5 to 25 degree stoop, and cassock, train and sleeves were noise masks sampled along the bones,
// so the cloth read as mottled bark and the figure as a lump at 1x.
//   posture    the stance column of the 24 rows is each kind's own stand now (the crones still stoop, less)
//   covenKit   called by harness() for role 'robe' with the harness's own kit: head, headpiece, shoulder piece, collar
//              and belt are kept as drawn. The cassock, the skirt, the mantle, the stole and the bishop sleeves are
//              redrawn here as cloth: lit in hard steps on the kind's own dye (front lit, back in shadow), the skirt
//              built row by row round both legs so its folds follow the stride, the hem, the mantle, the stole and the
//              sleeve's hanging point lagging a beat behind (wind).
//   CUT        each kind's own hem and front piece, on its own dye and trim, so the blue and red robes are told apart
//   covenPose  hurt is a real recoil: thrown back off the front foot, the cloth still going forward.
//   boxes      the technique clips' blow boxes are measured off the drawing by _orders.mjs, so the base's are kept
//              here (COVEN_BOXES) and handed back through rosters[id].keep.
// Shared files: _recast.mjs has one import, one line before the last return of harness(), one line after
// garrisonPose in remake(), and the stance column of the 24 costume('robe') rows; _orders.mjs has three lines at its end.
// Still short: a deep crouch makes the skirt a box; deaths and walks are the old clips' poses in the new cloth; the
// spell effects themselves (_orders.mjs effect()) are untouched.
import { PHOBOS as P, HERO, ENV, INK } from '../palette.mjs';
import { ribbon, LIGHT } from '../rig.mjs';
const LEA = P.leather;
const at = (R, i) => R[Math.max(0, Math.min(R.length - 1, i))];
const litv = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
// a lit form in hard steps: shadow, body, light (and a rim where asked)
const cel = (R, i, o = {}) => (s, u, x, y, nx, ny) => { const v = litv(s, nx, ny) + (o.bias || 0); return at(R, i + (v > (o.hi ?? 0.74) ? 1 : 0) + (o.rim && v > 0.87 ? 1 : 0) - (v < (o.lo ?? 0.44) ? 1 : 0)); };
const limb = (L, a, b, w0, w1, R, i, o = {}) => ribbon(L, [a, b], [w0, w1], cel(R, i, o), o);
const mixp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const BUILD = [0.92, 1, 1.07, 1.15], r = Math.round;
// Each kind's own cut, on its own dye and trim: the hem (plain band, fur, dags, rags, a zigzag, a wide orphrey, a
// harlequin's checks) and what hangs down the front (the two-band stole, a broad panel, a leather apron).
const CUT = {
  cultist: { hem: 'fur' }, hexer: { hem: 'rag' }, alchemist: { front: 'apron' }, astrologer: { hem: 'wide' }, lichpriest: { hem: 'dags', front: 'panel' },
  rimescholar: { hem: 'fur' }, thurifer: { hem: 'wide', front: 'panel' }, stormcaller: { hem: 'zig' }, haemomancer: { hem: 'dags' }, illusionist: { hem: 'check' },
  augur: { hem: 'wide', front: 'panel' }, emberadept: { hem: 'dags' }, rimemagus: { hem: 'dags', front: 'panel' }, stormmagus: { hem: 'zig' }, wardweaver: { hem: 'wide' },
  necromancer: { hem: 'rag' }, bonewitch: { hem: 'rag', front: 'none' }, blindaugur: { hem: 'check', front: 'panel' }, lich: { hem: 'wide', front: 'panel' }, apprentice: { front: 'none' }, blinker: { front: 'none' },
};
const RAG = [0, 1, 0, 2, 1, 0, 3, 1, 0, 0, 2, 1], FUR = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0];
// the hem: how far a column is cut short of the foot, and the colour of a cell k rows up from that column's own foot
const hemCut = (kind, c) => (kind === 'dags' ? [0, 1, 2, 3, 2, 1][c % 6] : kind === 'rag' ? RAG[c % 12] : kind === 'fur' ? FUR[c % 13] : 0);
function hemInk(kind, k, c, m, cloth, lit) {
  if (kind === 'rag') return k === 0 ? at(cloth, 1) : null;
  if (kind === 'fur') return k > 3 + FUR[(c + 5) % 13] ? null : k === 0 ? m.g : k >= 3 ? m.i : (c + k) % 4 === 0 ? m.g : lit ? m.i : m.h;
  if (kind === 'dags') return k === 0 ? m.h : k === 1 ? m.g : null;
  if (kind === 'zig') { const z = 1 + Math.abs((c % 8) - 4); return k === 0 ? m.g : k === z ? m.i : k === z + 1 ? m.g : null; }
  if (kind === 'wide') return k === 0 ? m.g : k === 1 || k === 5 ? m.h : k === 2 || k === 4 ? (lit ? m.i : m.h) : k === 3 ? at(cloth, 1) : null;
  if (kind === 'check') return k === 0 ? m.g : k < 5 ? (((c >> 1) + ((k - 1) >> 1)) & 1 ? (lit ? m.i : m.h) : at(cloth, 1)) : k === 5 ? m.h : null;
  return k === 0 ? m.g : k < 3 ? (lit ? m.i : m.h) : null;
}
export const isCoven = (s) => s.role === 'robe';
export function covenKit(kit0, { F, g, p, T, s, wind, flat, atlas, main, dim, stamp }) {
  const w = BUILD[s.mass], cloth = P[s.dye] || HERO[s.dye], d1 = (far) => (far ? -1 : 0), cast = p.recast.cast;
  const neck = kit0.neck, hip = T(g.hip || g.H), cut = CUT[s.id] || {};
  const legPts = (l) => [T(l.root), T(l.knee), T(l.ankle || l.ank)];
  const legX = (q, y) => { if (y <= q[0][1]) return q[0][0]; for (let i = 0; i < 2; i++) if (y <= q[i + 1][1] && q[i + 1][1] > q[i][1]) return q[i][0] + ((q[i + 1][0] - q[i][0]) * (y - q[i][1])) / (q[i + 1][1] - q[i][1]); return q[2][0]; };
  const hemOf = () => Math.min(s.tail, F.oy - r(hip[1]) - (s.id === 'lich' ? 6 : 3));
  // the mantle: hung from the collar, its foot a beat behind him
  function back() {
    if (flat || !(s.mass || s.tail >= 20)) return;
    kit0.part((L) => {
      const len = s.id === 'witch' ? 20 : Math.min(s.tail * 0.68 + (hip[1] - neck[1]), F.oy - neck[1] - 5), deep = s.mass >= 2 ? 2 : 0;
      for (let j = 0; j < len; j++) {
        const t = j / len, cx = neck[0] - 4 - t * (s.tail * 0.2 + 3) - wind * t * t, hw = 3.5 + (5 + deep) * Math.sqrt(t), x0 = r(cx - hw), x1 = r(cx + hw), y = r(neck[1]) + j;
        const edge = j >= len - 1;
        for (let x = x0; x <= x1; x++) {
          const q = (x - x0) / Math.max(1, x1 - x0);
          L.px(x, y, edge ? main.h : at(cloth, q < 0.14 ? 2 : (q > 0.3 && q < 0.4 && t > 0.2) ? 0 : (q >= 0.4 && q < 0.52 && t > 0.3) ? 2 : (q > 0.7 && q < 0.78 && t > 0.45) ? 0 : (j < 2 ? 2 : 1)));
        }
      }
    });
  }
  function leg(L, l, far) {
    const [root, knee, an] = legPts(l), m = far ? dim : main, d = d1(far);
    limb(L, root, knee, 7 * w, 5.6 * w, cloth, 2 + d);
    if (flat && s.tail >= 20) { const q = mixp(knee, an, 0.6); limb(L, knee, q, 6.4 * w, 7 * w, cloth, 2 + d, { flat: true }); limb(L, q, an, 4.4 * w, 4.2 * w, LEA, 3 + d); }   // fallen: the skirt lies over the shins
    else limb(L, knee, an, 5.4 * w, 4.4 * w, LEA, 3 + d);
    if (flat) limb(L, an, [an[0] - 2, an[1] - 6], 4.4, 3.6, LEA, 3 + d); else stamp(L, an, atlas.foot, -3, -3, m);
    // a long skirt closes over the near leg too (the city rig lays that leg over the body): only what is under the hem shows
    if (!far && !flat && g.H && s.tail) { const top = r(hip[1]) + hemOf() - 1; for (let y = 0; y < top; y++) for (let x = 0; x < F.w; x++) if (L.a(x, y)) L.px(x, y, 0); }
  }
  function arm(L, j, far) {
    if (!j) return;
    const sh = T(j.sh || (far ? g.shF : g.shN)), el = T(j.el), hand = T(j.hand || j.fist || j.wr), m = far ? dim : main, d = d1(far);
    const cuff = mixp(el, hand, 0.8), midf = mixp(el, hand, 0.34);
    if (!flat && s.tail >= 22) { // the sleeve's hanging point, a beat behind the hand
      const tip = [cuff[0] - 2 - wind * (far ? 0.6 : 1), cuff[1] + (far ? 8 : 11)];
      ribbon(L, [mixp(el, cuff, 0.5), mixp(mixp(el, cuff, 0.6), tip, 0.55), tip], [7, 5.4, 1.4], (q) => at(cloth, (q > 0.25 ? 2 : 1) + d), { flat: true });
    }
    limb(L, sh, el, 6.6 * w, 5.6 * w, cloth, 3 + d, { rim: !far });
    limb(L, el, midf, 5.6 * w, 6.8 * w, cloth, 3 + d);
    limb(L, midf, cuff, 6.8 * w, 8.6 * w, cloth, 3 + d, { flat: true });
    { const e = mixp(el, hand, 0.92); ribbon(L, [cuff, e], [8.6 * w, 8.6 * w], (q) => (q > 0.3 ? m.i : q < -0.45 ? m.g : m.h), { flat: true }); }   // the cuff's band
    { const c = mixp(sh, el, 0.9), u = [el[0] - sh[0], el[1] - sh[1]], n = Math.hypot(u[0], u[1]) || 1; for (let v = -2; v <= 1; v++) L.px(r(c[0] - (u[1] / n) * v), r(c[1] + (u[0] / n) * v), at(cloth, 1 + d)); } // the crook of the elbow
    stamp(L, hand, cast ? atlas.palm : atlas.fist, -3, -3, m);
    const cap = far ? null : atlas[s.shoulder];
    if (cap) stamp(L, sh, cap, -Math.floor(Math.max(...cap.map((l) => l.length)) * 0.68), -Math.floor(cap.length * 0.43), m);
  }
  function chest(L) {
    const dv = [hip[0] - neck[0], hip[1] - neck[1]], len = Math.hypot(dv[0], dv[1]) || 1, u = [dv[0] / len, dv[1] / len], n = [u[1], -u[0]];
    const A = (t, v) => [neck[0] + u[0] * t + n[0] * v, neck[1] + u[1] * t + n[1] * v], px = (q, c) => L.px(r(q[0]), r(q[1]), c);
    if (!flat && s.id === 'witch') { // she rides: the skirt streams out behind the broom
      const tip = [hip[0] - 19 - wind, hip[1] + 9 + Math.abs(wind) * 0.5], mid = [hip[0] - 9 - wind * 0.4, hip[1] + 3];
      ribbon(L, [[hip[0] + 2, hip[1] - 1], mid, tip], [12, 13, 10], (q, uu) => (uu > 21 ? (uu > 23 ? main.g : q > 0 ? main.h : main.i) : at(cloth, q > 0.5 ? 1 : q > 0.1 ? 2 : q > -0.25 ? (uu > 5 ? 1 : 2) : q > -0.7 ? 3 : 4)), { flat: true });
    } else if (!flat && s.tail && g.legN && g.legF) {
      const N = legPts(g.legN), Fr = legPts(g.legF), hy = r(hip[1]), hem = hemOf();
      const folds = [[0.2, 0.18], [0.46, 0.3], [0.7, 0.12]];
      for (let j = -2; j <= hem; j++) {
        const y = hy + j, t = Math.max(0, j) / hem, a = legX(N, y), b = legX(Fr, y), lag = wind * t * t;
        let lo = Math.min(a, b) - 3.4 * w - 1.6 * t, hi = Math.max(a, b) + 3.4 * w + 1.4 * t;
        lo = Math.min(lo, hip[0] - 5.6 * w - 2.6 * t) - Math.max(-1, lag * 0.9); hi = Math.max(hi, hip[0] + 5.2 * w + 1.2 * t) - Math.max(-1, lag * 0.35);
        const x0 = r(lo), x1 = r(hi), wd = Math.max(1, x1 - x0), fx = folds.map(([q, t0]) => (t > t0 ? x0 + r(wd * q - lag * 0.5) : -99));
        const gap = Math.abs(a - b) > 5 && t > 0.2, gl = Math.min(a, b) + 2.5, gh = Math.max(a, b) - 2.5;
        for (let x = x0; x <= x1; x++) {
          const q = (x - x0) / wd, c = x - r(hip[0] - lag) + 40, k = hem - j - hemCut(cut.hem, c) - (fx.includes(x - 1) ? 0 : fx.includes(x) ? 1 : 0);
          if (k < 0) continue;
          let i = q < 0.16 ? 1 : q < 0.5 ? 2 : q < 0.9 ? 3 : 4;
          if (gap && x > gl && x < gh) i = x > gh - 2 ? 0 : x > gh - 4 ? 1 : 2;                 // the cloth sagging between the knees
          if (fx.includes(x)) i = Math.max(0, i - 2); else if (fx.includes(x - 1) && q > 0.3) i = Math.min(4, i + 1);
          if (j < 1) i = Math.min(i, 1); else if (j < 3 && q < 0.7) i = Math.min(i, 2);          // under the girdle
          L.px(x, y, hemInk(cut.hem, k, c, main, cloth, q > 0.45) || at(cloth, i));
        }
      }
      const sl = Math.min(hem - 6, r(hem * 0.72)), front = cut.front || 'stole';
      for (let j = 0; j < sl && front !== 'none'; j++) {
        const t = j / sl, x = r(hip[0] + 1.5 * w + t * 1.5 - wind * t * t * 0.7), y = hy + 1 + j, end = j >= sl - 2;
        if (front === 'apron') { for (let e = -3; e < 5; e++) L.px(x + e, y, at(LEA, j === sl - 1 || e === -3 ? 2 : e > 2 ? 5 : j === r(sl * 0.45) && e > -2 && e < 3 ? 2 : 4)); continue; }   // the alchemist's leather apron, a pocket's seam
        if (front === 'panel') { for (let e = -1; e < 6; e++) L.px(x + e, y, e === -1 || e === 5 ? main.g : end ? main.i : e === 0 || e === 4 ? main.h : j % 6 === 3 && e === 2 ? main.i : at(cloth, e > 2 ? 5 : 4)); if (j === sl - 1) for (let e = -1; e < 6; e += 2) L.px(x + e, y + 1, main.h); continue; }
        // the stole: two bands down the front from the girdle, its foot swinging late
        L.px(x, y, main.h); L.px(x + 1, y, end ? main.i : at(cloth, 4)); L.px(x + 2, y, end ? main.i : at(cloth, 2)); L.px(x + 3, y, main.g);
        if (j === sl - 1) { L.px(x, y + 1, main.g); L.px(x + 3, y + 1, main.g); }
      }
    }
    if (flat && s.tail >= 20 && g.legN && g.legF) { // fallen: the skirt lies in one piece over the legs
      const N = legPts(g.legN), Fr = legPts(g.legF), k = mixp(N[1], Fr[1], 0.5), e = mixp(mixp(N[1], Fr[1], 0.5), mixp(N[2], Fr[2], 0.5), 0.62);
      ribbon(L, [hip, k, e], [11 * w, 11.5 * w, 12.5 * w], cel(cloth, 3, { hi: 0.78, lo: 0.47 }), { flat: true });
      ribbon(L, [mixp(k, e, 0.86), e], [12.5 * w, 12.5 * w], () => main.h, { flat: true });
    }
    // the cassock: shoulders, a drawn-in waist, the placket's trim down the breast
    ribbon(L, [A(1.2, -0.3), A(len * 0.55, -0.2), A(len + 0.5, 0)], [12.6 * w, 10.6 * w, 11.6 * w], cel(cloth, 3, { hi: 0.8, lo: 0.56 }));
    for (let t = len * 0.3; t < len - 1; t += 0.7) px(A(t, -2.6 * w - (t / len) * 0.8), at(cloth, 1));                       // the fold under the arm
    for (let t = 3; t < len - 2; t += 0.7) px(A(t, 2.4 * w), (r(t) % 4 === 1) ? main.i : main.h);                          // the placket
    if (s.mass >= 2) for (let t = 4; t < len - 2; t += 0.7) px(A(t, 2.4 * w - 1.4), main.g);
    if (cut.front === 'panel') for (let t = 4; t < len - 1; t += 0.7) for (let v = 0.2; v < 4.4 * w; v += 0.7) px(A(t, v), v < 0.9 ? main.g : v < 1.6 ? main.h : at(cloth, v > 3 ? 5 : 4));
    if (cut.front === 'apron') for (let t = len * 0.42; t < len; t += 0.7) for (let v = -1.5; v < 4.8 * w; v += 0.7) px(A(t, v), at(LEA, t < len * 0.42 + 1 ? 5 : v > 3.4 ? 5 : 4));
    for (let v = -4.5 * w; v < 3; v += 0.7) px(A(2.2, v), at(cloth, 1));                                                   // the head's shadow on the shoulders
    if (flat) return;
    stamp(L, hip, ['..nnoonnnmmmn', '.onmmnnghihhgn', 'mnnnmmmgijhgm', '..mmmmmmghgm'], -7, -2, main);
    stamp(L, neck, atlas.collar, -7, -4, main);
  }
  return { ...kit0, back, leg, arm, chest };
}
export const COVEN_BOXES = {
 witch: {curse:{4:[11,-39,20,7],5:[32,-38,20,7],6:[53,-39,20,7]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},shard:{4:[11,-39,18,6],5:[32,-38,18,6],6:[53,-39,18,6]}},
 cultist: {cinder:{4:[11,-47,19,7],5:[32,-45,19,7],6:[53,-35,19,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},nick:{4:[12,-54,14,17],5:[12,-53,10,17],6:[12,-42,15,26]}},
 hexer: {curse:{4:[11,-47,20,7],5:[32,-49,20,7],6:[53,-45,20,7]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 alchemist: {flare:{4:[11,-47,18,7],5:[32,-45,18,7],6:[53,-35,18,7]},dart:{4:[11,-47,19,4],5:[32,-45,19,4],6:[53,-45,19,4]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
 astrologer: {nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},shard:{4:[11,-47,18,6],5:[32,-45,18,6],6:[53,-45,18,6]},chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]}},
 lichpriest: {spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},curse:{4:[11,-49,20,7],5:[32,-47,20,7],6:[53,-37,20,7]},spell:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 rimescholar: {shard:{4:[11,-47,18,6],5:[32,-45,18,6],6:[53,-35,18,6]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
 scribe: {dart:{4:[11,-47,19,4],5:[32,-45,19,4],6:[53,-35,19,4]},spell:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},curse:{4:[11,-47,20,7],5:[32,-49,20,7],6:[53,-35,20,7]}},
 thurifer: {wheel:{4:[12,-50,19,24],5:[12,-54,14,26],6:[12,-59,23,27]},cinder:{4:[11,-47,19,7],5:[32,-45,19,7],6:[53,-45,19,7]},toll:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 stormcaller: {gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},shard:{4:[11,-47,18,6],5:[32,-45,18,6],6:[53,-45,18,6]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]}},
 haemomancer: {sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},curse:{4:[11,-37,20,7],5:[32,-41,20,7],6:[53,-35,20,7]}},
 illusionist: {shard:{4:[11,-47,18,6],5:[32,-45,18,6],6:[53,-35,18,6]},curse:{4:[11,-47,20,7],5:[32,-49,20,7],6:[53,-45,20,7]},flare:{4:[11,-47,18,7],5:[32,-45,18,7],6:[53,-35,18,7]}},
 apprentice: {flare:{4:[11,-43,18,7],5:[32,-41,18,7],6:[53,-33,18,7]},dart:{4:[11,-44,19,4],5:[32,-42,19,4],6:[53,-42,19,4]},spell:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 augur: {toll:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},curse:{4:[11,-47,20,7],5:[32,-45,20,7],6:[53,-45,20,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
 emberadept: {cinder:{4:[11,-40,19,7],5:[32,-35,19,7],6:[53,-37,19,7]},flare:{4:[11,-40,18,7],5:[32,-35,18,7],6:[53,-37,18,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
 rimemagus: {shard:{4:[11,-43,18,6],5:[32,-35,18,6],6:[53,-40,18,6]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 stormmagus: {gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},bolt:{4:[11,-43,23,5],5:[32,-35,23,5],6:[53,-40,23,5]}},
 blinker: {nick:{4:[12,-52,35,36],5:[12,-57,34,36],6:[12,-44,37,41]},dart:{4:[11,-29,19,4],5:[32,-27,19,4],6:[53,-28,19,4]},curse:{4:[11,-29,20,7],5:[32,-27,20,7],6:[53,-28,20,7]}},
 wardweaver: {rally:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]}},
 necromancer: {spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},curse:{4:[11,-42,20,7],5:[32,-34,20,7],6:[53,-37,20,7]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
 bonewitch: {shard:{4:[11,-34,18,6],5:[32,-28,18,6],6:[53,-30,18,6]},curse:{4:[11,-26,20,7],5:[32,-23,20,7],6:[53,-22,20,7]},hook:{4:[12,-60,27,30],5:[12,-59,38,40],6:[12,-46,41,43]}},
 blindaugur: {nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]},flare:{4:[11,-43,18,7],5:[32,-35,18,7],6:[53,-41,18,7]}},
 bloodacolyte: {sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},nick:{4:[12,-54,20,25],5:[12,-57,31,34],6:[12,-50,34,40]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
 lich: {curse:{4:[11,-49,20,7],5:[32,-46,20,7],6:[53,-47,20,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},toll:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
};
export function covenPose(p, rig, id, n, i, count, action, rest) {
  const city = rig.mode === 'city', down = city || rig.mode === 'wing';
  if (action >= 0) { p.recast.coven = { i, action, high: Number(p.recast.s.actions[action].split(' ')[2]) > 105 }; return; }
  if (/hurt|reel/.test(n) && p.hip && id !== 'witch') { // thrown back off the front foot, the arms flung out, the cloth still going forward
    const k = [1, 0.55, 0.2][Math.min(i, 2)];
    p.lean = (rig.p.lean || 0) - 22 * k; p.hip = [rig.p.hip[0] - 4 * k, rig.p.hip[1] + (down ? 1 : -1) * 2 * k];
    p.ht = (p.ht || 0) - 14 * k; p.recast.wind = -r(6 * k);
    if (city) { if (Array.isArray(p.hn)) p.hn = [p.hn[0] + 5 * k, p.hn[1] - 9 * k]; if (Array.isArray(p.hf)) p.hf = [p.hf[0] - 6 * k, p.hf[1] - 4 * k]; }
    else { delete p.anT; delete p.afT; p.an = [20 + 60 * k, 60 + 50 * k]; if (!p.both) p.af = [-20 - 40 * k, 10]; }
  }
}
