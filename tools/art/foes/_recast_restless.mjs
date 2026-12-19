// The restless dead of the technique roster: nine skeletons (atlas foe_bones), six risen bodies (foe_citydead) and
// ten spectres (foe_spectres), taken through the owner's monster-art directive on 19 December 2026.
//
// The 18 December redesigns stay: every kind keeps its rebuilt head, headgear, colours, drapes, shoulder piece, gear
// and weapon (the masks and costume lines in _recast.mjs). What changed is craft.
//   posture     the stance pitch on these kinds' costume lines came down from a 16 to 31 degree crouch to 3 to 17.
//   skeletons   restlessKit() gives eight of them (not the giant, whose bones are too big for these grids) a skeleton
//               under the same costume, in the same ivory: a rib cage of five ribs over a dark hollow with the
//               spine's knobs down its back, a pelvis with its socket, a lumbar column of separate vertebrae, long
//               bones that flare to knuckled ends, knee caps, bony hands and feet. The rib cage and pelvis are
//               hand-pixelled grids set along the spine by whole-pixel shear (rows slide; no bitmap is turned), in
//               place of the mottled rib and femur masks sampled at an angle.
//   spectres    ghostLight() after the outline: a plain ink silhouette and a hard moonlit rim along every upper edge
//               (crown, shoulders, sleeve tops), one tone up the kind's own ramp. No alpha anywhere.
// Shared tables of _recast.mjs are only read (handed in by the hook), never changed. The only lines of shared files
// that changed: in _recast.mjs the stance pitch numbers on these kinds' own costume lines, an import and one hook
// line at the end of harness(); in _orders.mjs an import and two hook lines in orders() (restlessReach,
// restlessHits: technique blow boxes are measured off the paint there, so they are pinned to the base revision's).
//
// Not done (said plainly): the six risen and the giant are the recast drawing with only the posture changed; the
// spectres' bodies are relit, not redrawn, and their tails are solid, not dithered; heads are still large against
// Straker's. No kind's clip, timing or box was touched.
import { clamp } from '../px.mjs';
import { ribbon, cyl, band, dir, add, sub, len, LIGHT } from '../rig.mjs';
import { INK, HERO, FOES_DEAD as FD } from '../palette.mjs';
import { grid } from '../px.mjs';

const BONES = new Set(['bonelobber', 'knitbones', 'bonespear', 'bonearcher', 'boneshield', 'bonegiant', 'bonecrawler', 'bonecantor', 'bonesabre']);
const CORPSES = new Set(['risen', 'ashrisen', 'plaguedead', 'hanged', 'burnt', 'drowned']);
const SPIRITS = new Set(['shade', 'banshee', 'wraith', 'lanternghost', 'headless', 'chorister', 'fettered', 'waltzer', 'shroud', 'inkshade']);
const idOf = (p) => p && p.recast && p.recast.s && p.recast.s.id;
const ALL = new Set([...BONES, ...CORPSES, ...SPIRITS]);

const M = FD.marrow;
const dark = (R, k = 1) => R.map((_, i) => R[Math.max(0, i - k)]);
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const perp = (u) => [-u[1], u[0]];
const R0 = Math.round;
function ball(L, cx, cy, rx, ry, R, o = {}) {
  const lo = o.lo ?? 0, hi = o.hi ?? R.length - 1;
  L.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)), d = u * LIGHT[0] + v * LIGHT[1] + w * LIGHT[2]; const t = clamp((d + 0.25) / 1.15 + (o.bias || 0)); return R[clamp(Math.floor(lo + t * (hi - lo + 0.999)), lo, hi)]; });
}
const GRIDS = new Map();
const spr = (src, pal, key) => { const k = src + '|' + key; let g = GRIDS.get(k); if (!g) { g = grid(src, pal); GRIDS.set(k, g); } return g; };
const stamp = (L, im, at, q, flip = false) => L.blit(im, R0(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), R0(q[1]) - at[1], { flip });

// ------------------------------------------------------------------------------------------------ the skeleton
// The rib cage from the side, the neck at `at`: the spine's knobs down the back, five ribs that leave it level and
// drop a row on their way round to the breast bone, the hollow dark between them.
const RIBS = { at: [3, 0], g: `
    ..2334455...
    .23344455...
    23kkkk44555.
    2334444kkk5.
    13kkkK34455.
    2334444kkk4.
    13kkkK33445.
    2233444kkk4.
    .2kkkK33444.
    .223344kk3..
    ..2kkk3343..` };
// The pelvis from the side, the hip joint at `at`: the crest fanning up behind, the socket, the pubic arch in front
const PELVIS = { at: [4, 3], g: `
    .23344455.
    2334444455
    234kk44454
    .23kK3445.
    ..2333k4..
    ...23344..
    ....233...` };
const HAND = {
  hang: { at: [1, 0], g: `
    .344.
    23445
    2.3.4
    2.3.4` },
  fwd: { at: [0, 1], g: `
    .3445.
    233444
    .2.3.4` },
  up: { at: [1, 3], g: `
    2.4.5
    2.3.4
    23344
    .334.` },
  grip: { at: [1, 1], g: `
    .345
    23344
    .223.` },
  open: { at: [0, 1], g: `
    ..4.5.
    23344.
    2334.5
    .2.3..` },
};
const FOOT = {
  flat: { at: [2, 0], g: `
    .233....
    .23344..
    12233445` },
  tip: { at: [1, 0], g: `
    233..
    2334.
    .2344
    ..345` },
};

// a long bone: a thin shaft (a lit edge, a shadow edge) that flares to a knuckle at each end
function longBone(L, a, b, w, R, ka, kb) {
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  ribbon(L, [a, m, b], [w, w * 0.8, w * 0.94], w > 4 ? cyl(R, { bias: -0.04 }) : band(R, 3, { hi: 0.25, lo: 0.3 }), { flat: true });
  if (ka) ball(L, a[0], a[1], ka, ka, R, { lo: 2, hi: 5 });
  if (kb) ball(L, b[0], b[1], kb, kb, R, { lo: 2, hi: 5 });
}
// A hand-pixelled grid set along a bone WITHOUT turning the bitmap: rows (or, past 45 degrees, columns) keep their
// pixels and slide whole pixels over one another. u is the way the grid's "up" points on the screen (unit, y down).
function shearStamp(L, im, at, q, u) {
  const qx = R0(q[0]), qy = R0(q[1]), upright = Math.abs(u[1]) >= Math.abs(u[0]);
  for (let j = 0; j < im.h; j++) for (let i = 0; i < im.w; i++) {
    const c = im.d[j * im.w + i]; if (!(c >>> 24)) continue;
    const a = at[1] - j, b = i - at[0];   // a: along the spine (up it), b: across it (to the front)
    if (upright) { const sy = u[1] < 0 ? -1 : 1; L.px(qx - b * sy + R0((a * u[0]) / Math.abs(u[1])), qy + sy * a, c); }
    else { const sx = u[0] < 0 ? -1 : 1; L.px(qx + sx * a, qy + b * sx + R0((a * u[1]) / Math.abs(u[0])), c); }
  }
}

// The hook at the end of harness() hands over the recast's own tools and parts (c). Every kind of this roster gets
// its ramps noted on the frame (for ghostLight); the skeletons get the kit below, the rest keep the recast's.
export function restlessKit(c) {
  const { F, g, p, T, s, main, dim, neck, hip, wind, flat, heavy, atlas, plus } = c, id = s.id;
  if (!ALL.has(id)) return null;
  const rampOf = (m, keys) => [...keys].map((k) => m[k]);
  F.restless = { ramps: [rampOf(main, '0123456'), rampOf(main, 'abcdef'), rampOf(dim, '0123456'), rampOf(dim, 'abcdef')] };
  if (!BONES.has(id) || id === 'bonegiant' || !g.at || !g.mid) return null;
  const RN = rampOf(main, '012345'), RD = rampOf(dim, '012345');
  const PAL = (R) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], k: M[1], K: M[0] });
  const hand = (L, RR, el, hd, style, far) => {
    const u = unit(el, hd), ang = (Math.atan2(u[0], u[1]) * 180) / Math.PI; let st = typeof style === 'string' ? style : null, flip = false;
    if (st === 'none') return;
    if (!st || !HAND[st]) { if (Math.abs(ang) <= 40) st = 'hang'; else if (Math.abs(ang) >= 135) st = 'up'; else { st = 'fwd'; flip = ang < 0; } }
    const h = HAND[st]; stamp(L, spr(h.g, PAL(RR), (far ? 'd' : 'n') + id + 'h'), h.at, hd, flip || (st === 'grip' && ang < -20));
  };
  const arm = (L, a, far) => {
    if (!a) return;
    const RR = far ? RD : RN, sh = T(a.sh), el = T(a.el), hd = T(a.hand);
    longBone(L, el, hd, 2.9, RR, 0, 1.5);
    longBone(L, sh, el, 3.4, RR, 2.2, 1.9);
    hand(L, RR, el, hd, far ? p.hf : p.hn, far);
    if (!far) c.stamp(L, sh, atlas[s.shoulder], -10, -7, main);   // the rebuilt shoulder piece
  };
  const leg = (L, a, far) => {
    const RR = far ? RD : RN, root = T(a.root), knee = T(a.knee), ank = T(a.ankle);
    if (flat) longBone(L, ank, plus(ank, -2, -6), 2.4, RR, 0, 1.3);
    else { const f = a.pitch > 14 ? FOOT.tip : FOOT.flat; stamp(L, spr(f.g, PAL(RR), (far ? 'd' : 'n') + id + 'f'), f.at, ank); }
    longBone(L, knee, ank, 3.2, RR, 0, 1.7);
    longBone(L, root, knee, 3.8, RR, 2.1, 2.4);
    const kc = add(knee, [0.6, -0.6]); L.rect(R0(kc[0]), R0(kc[1]), 2, 2, RR[far ? 4 : 5]);   // the knee cap
  };
  const chest = (L) => {
    const R = RN, P = (u, v) => T(g.at(u, v)), midQ = T(g.mid), Tt = len(sub(g.mid, g.hip)) * 2;
    // lumbar column: separate vertebrae, a dark disc between each
    ribbon(L, [P(1, -1), P(Tt * 0.5, -1.4)], [3.4, 3.4], (q, u) => ((u % 2) < 0.7 ? R[1] : R[q > 0.15 ? 4 : q < -0.4 ? 2 : 3]), { flat: true });
    shearStamp(L, spr(PELVIS.g, PAL(R), id + 'p'), PELVIS.at, hip, unit(hip, midQ));
    shearStamp(L, spr(RIBS.g, PAL(R), id + 'r'), RIBS.at, neck, unit(midQ, neck));
    if (!flat && id !== 'bonecrawler') { // the rebuilt drapes, as the recast hangs them
      if (s.tail >= 14) c.bone(L, plus(hip, -2, 0), plus(hip, -wind - 5, Math.min(s.tail, F.oy - hip[1] - 3)), atlas.veil, main);
      c.stamp(L, hip, atlas.baldric, -6, -3, main);
      if (heavy) c.stamp(L, neck, atlas.scarf, -6, -2, main);
    }
  };
  return { cloth: true, back: c.back, leg, chest, head: c.head, arm, part: c.part, neck, near: c.near };
}

// ------------------------------------------------------------------------------------------------ the spectres
// A ghost keeps its body dark so the room shows what it is, and that loses it against dark stone. After the outline:
// every pixel of the upper body that has open air above it (the crown, the shoulders, the tops of the sleeves) steps
// one tone up its own ramp, and the outline is plain ink. Hard edges only; the tail and its dither are left alone.
export function ghostLight(F, ramps, o = {}) {
  const up = new Map();
  for (const R of ramps) if (R) for (let i = 0; i + 1 < R.length; i++) if (!up.has(R[i])) up.set(R[i], R[Math.min(R.length - 1, i + (i < 2 ? 2 : 1))]);
  const img = F.img, w = F.w, h = F.h, src = img.d.slice(), a = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0);
  const solid = (c) => c >>> 24 && c !== INK;
  const floor = o.below ?? h;
  for (let y = 1; y < Math.min(h, floor); y++) for (let x = 0; x < w; x++) {
    const c = src[y * w + x]; if (!solid(c)) continue;
    const above = a(x, y - 1); if (solid(above)) continue;
    // only a real upper edge: ink (the outline) directly above and open air above that, and body beneath to stand on
    if (above !== INK || a(x, y - 2) >>> 24) continue;
    if (!solid(a(x, y + 1)) && !solid(a(x + 1, y)) && !solid(a(x - 1, y))) continue;
    const n = up.get(c); if (n) img.d[y * w + x] = n;
  }
}

// The technique clips take their blow boxes from the painted weapon and fist (effect() in _orders.mjs). These kinds
// were repainted, and a blow box is a contract: these are the boxes of the base revision, kept to the pixel.
const HITS = {bonelobber:{dart:{4:[11,-31,19,4],5:[32,-30,19,4],6:[53,-28,19,4]},hook:{4:[12,-49,14,20],5:[12,-39,16,26],6:[12,-44,18,26]},nick:{4:[12,-45,13,21],5:[12,-43,12,19],6:[12,-44,18,26]}},
  knitbones:{fang:{4:[12,-29,13,10],5:[12,-43,33,13],6:[12,-23,34,13]},clout:{4:[12,-50,13,13],5:[12,-50,30,13],6:[12,-23,34,13]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  bonespear:{pin:{4:[12,-41,41,13],5:[12,-38,40,13],6:[12,-39,44,13]},rise:{4:[12,-26,40,26],5:[12,-33,40,33],6:[12,-46,45,43]},sweep:{4:[12,-66,36,34],5:[12,-58,35,33],6:[12,-52,27,35]}},
  bonearcher:{bolt:{4:[11,-39,23,5],5:[32,-33,23,5],6:[53,-33,23,5]},volley:{4:[11,-41,21,7],5:[32,-45,21,7],6:[53,-44,21,7]},stock:{4:[12,-43,15,13],5:[12,-46,13,13],6:[12,-41,15,13]}},
  boneshield:{ram:{4:[12,-31,30,12],5:[12,-28,36,13],6:[12,-30,35,13]},pin:{4:[12,-30,21,13],5:[12,-27,26,13],6:[12,-28,24,13]},sweep:{4:[12,-51,31,38],5:[12,-48,34,41],6:[12,-34,37,34]}},
  bonegiant:{split:{4:[12,-37,27,34],5:[12,-67,56,53],6:[12,-49,64,49]},quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},lift:{4:[12,-25,9,22],5:[12,-57,33,32],6:[12,-74,64,58]}},
  bonecrawler:{fang:{4:[12,-30,13,12],5:[12,-20,17,13],6:[12,-24,15,12]},nick:{4:[12,-28,13,24],5:[12,-26,19,24],6:[12,-20,16,20]},hook:{4:[12,-34,13,19],5:[12,-26,18,23],6:[12,-24,16,21]}},
  bonecantor:{spell:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},curse:{4:[11,-45,20,7],5:[32,-49,20,7],6:[53,-44,20,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  bonesabre:{rise:{4:[12,-20,22,20],5:[12,-26,19,25],6:[12,-33,22,26]},pin:{4:[12,-35,30,13],5:[12,-34,31,13],6:[12,-33,28,13]},nick:{4:[12,-56,10,22],5:[12,-53,10,17],6:[12,-50,11,22]}},
  risen:{fang:{4:[12,-36,27,13],5:[12,-33,30,13],6:[12,-31,30,13]},clout:{4:[12,-46,27,13],5:[12,-43,30,13],6:[12,-38,31,13]},rise:{4:[12,-43,29,35],5:[12,-48,32,38],6:[12,-49,32,34]}},
  ashrisen:{cinder:{4:[11,-26,19,7],5:[32,-22,19,7],6:[53,-22,19,7]},fang:{4:[12,-44,23,13],5:[12,-48,22,13],6:[12,-47,27,13]},hook:{4:[12,-55,28,31],5:[12,-48,31,36],6:[12,-38,32,35]}},
  plaguedead:{sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},curse:{4:[11,-44,20,7],5:[32,-42,20,7],6:[53,-39,20,7]},sweep:{4:[12,-60,24,27],5:[12,-58,21,32],6:[12,-52,25,34]}},
  hanged:{hook:{4:[12,-57,31,33],5:[12,-48,34,37],6:[12,-44,34,38]},wheel:{4:[12,-50,28,36],5:[12,-57,27,34],6:[12,-63,30,33]},curse:{4:[11,-27,20,7],5:[32,-23,20,7],6:[53,-28,20,7]}},
  burnt:{flare:{4:[11,-40,18,7],5:[32,-37,18,7],6:[53,-33,18,7]},fang:{4:[12,-31,23,13],5:[12,-28,26,13],6:[12,-27,27,13]},cinder:{4:[11,-49,19,7],5:[32,-49,19,7],6:[53,-41,19,7]}},
  drowned:{gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},hook:{4:[12,-56,25,29],5:[12,-57,24,34],6:[12,-46,29,36]},thorn:{4:[14,-31,14,12],5:[34,-34,14,18],6:[54,-37,14,24]}},
  shade:{fang:{4:[12,-39,15,13],5:[12,-43,18,12],6:[12,-44,17,12]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},curse:{4:[11,-28,20,7],5:[32,-26,20,7],6:[53,-27,20,7]}},
  banshee:{gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]}},
  wraith:{hook:{4:[12,-31,18,28],5:[12,-52,21,29],6:[12,-21,21,21]},curse:{4:[11,-48,20,7],5:[32,-49,20,7],6:[53,-41,20,7]},reap:{4:[12,-64,39,39],5:[12,-53,39,38],6:[12,-39,40,39]}},
  lanternghost:{flare:{4:[11,-26,18,7],5:[32,-24,18,7],6:[53,-25,18,7]},wheel:{4:[12,-51,30,32],5:[12,-51,16,28],6:[12,-65,36,37]},cinder:{4:[11,-36,19,7],5:[32,-35,19,7],6:[53,-33,19,7]}},
  headless:{hook:{4:[12,-41,16,21],5:[12,-37,15,23],6:[12,-31,15,21]},dart:{4:[11,-24,19,4],5:[32,-22,19,4],6:[53,-20,19,4]},ram:{4:[12,-42,15,13],5:[12,-44,15,13],6:[12,-31,15,13]}},
  chorister:{nova:{4:[7,-53,21,15],5:[26,-44,21,15],6:[45,-30,21,15]},chime:{4:[14,-43,15,28],5:[32,-43,15,28],6:[50,-43,15,28]},shard:{4:[11,-49,18,6],5:[32,-49,18,6],6:[53,-44,18,6]}},
  fettered:{wheel:{4:[12,-50,38,38],5:[12,-56,38,40],6:[12,-69,54,50]},hook:{4:[12,-67,38,38],5:[12,-58,38,35],6:[12,-48,54,48]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]}},
  waltzer:{rise:{4:[12,-49,13,20],5:[12,-53,11,19],6:[12,-49,11,18]},gale:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},wheel:{4:[12,-37,16,18],5:[12,-42,14,26],6:[12,-38,11,18]}},
  shroud:{curse:{4:[11,-22,20,7],5:[32,-20,20,7],6:[53,-17,20,7]},clout:{4:[12,-28,13,13],5:[12,-20,16,13],6:[12,-20,13,13]},nick:{4:[12,-33,13,21],5:[12,-26,17,23],6:[12,-20,11,18]}},
  inkshade:{dart:{4:[11,-32,19,4],5:[32,-29,19,4],6:[53,-32,19,4]},curse:{4:[11,-46,20,7],5:[32,-49,20,7],6:[53,-42,20,7]},spike:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}}};
export const restlessHits = (id, move) => (HITS[id] ? HITS[id][move] : null);

// Where a repainted blow stops a pixel or two short of its kept box, the strike frame carries the blow's leading
// edge as a hard fleck of the smear's own white (three pixels, no blur) at the box's far side or top, so the box
// never claims air the picture does not show struck.
export function restlessReach(id, move, i, L, X, Y) {
  const box = HITS[id] && HITS[id][move] && HITS[id][move][i]; if (!box) return;
  const b = L.bounds(); if (!b) return;
  const S = HERO.smear, hi = S[S.length - 1], lo = S[S.length - 2], [x, y, w, h] = box, r = X + x + w, t = Y + y, my = Y + y + (h >> 1), mx = X + x + (w >> 1);
  if (b.x + b.w < r) { L.px(r - 1, my, hi); L.px(r - 2, my, hi); L.px(r - 2, my + 1, lo); L.px(r - 3, my + 1, lo); }
  if (b.y > t) { L.px(mx, t, hi); L.px(mx, t + 1, hi); L.px(mx - 1, t + 1, lo); L.px(mx - 1, t + 2, lo); }
}
