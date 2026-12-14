// The Iron Garrison (atlas foe_knights): the castle's sworn armours, walking on the oath that bound them. No one is
// inside; an oath-light burns in the visor slits and, when the plates fall in, it gets out and climbs away.
// Each kind has its own harness, helm, weapon and way of fighting; all share one rig (tools/art/foes/_garrison.mjs).
import {
  FG, ENV, HERO, C, clamp, lerp, hash, bayer, Img, Frame, ribbon, dir, add, sub, len, VOID, WHITE, R, unit, perp, mid, tone, lit, metal, flat, round, solid,
  seg, dot, dotOn, ball, smear, arcSmear, haft, sword, axeHead, f, walk, steps, figure, paintHead, inE, inCap, inPoly, bakeFamily, angles, frames, contact, zoom, dissolve,
} from './_garrison.mjs';
import { Atlas } from '../px.mjs';

const O = FG.oath, GD = ENV.gold, LE = HERO.leather, WD = ENV.wood;
const mt = (M, v) => M[clamp(Math.floor(clamp(v) * (M.length - 0.6)), 0, M.length - 1)];

// ------------------------------------------------------------------------------------------------ the harness
// cfg: M (metal ramp), L (livery ramp, or null), scale, B overrides, helm (paint fn), tabard ('full' | 'half' | 'skirt' |
// null), mail (aventail / mail skirt), pauldron ('round' | 'tall' | 'spiked' | 'none'), weapons, wN / wF defaults
function knight(cfg) {
  const k = cfg.scale || 1, M = cfg.M || FG.steel, Lv = cfg.L, B = {
    T: 18 * k, UA: 9.5 * k, FA: 9 * k, TH: 13.5 * k, SH: 13 * k, ANK: 3, neck: 3 * k,
    tw: [11 * k, 10 * k, 12.6 * k, 13.2 * k], aw: [5.6 * k, 4.8 * k, 4.8 * k, 4.2 * k], lw: [7 * k, 6 * k, 5.6 * k, 4.6 * k], shD: 2 * k, shN: -1.4 * k, shF: 2.4 * k, tv: 0.8 * k, ...(cfg.B || {}),
  };
  const belt = B.T * 0.62, sz = Math.max(160, Math.round(200 * k));
  const look = {
    B, frame: cfg.frame || [sz + 60, Math.round(sz * 0.9), (sz + 60) >> 1, Math.round(sz * 0.9) - 30],
    torso: cfg.torso ? cfg.torso(B, M, Lv) : function (t, s, v) {
      if (cfg.glow && t > belt && t < belt + 2.2) return O[s > 0.2 ? 3 : 2];                              // the oath-light through the waist
      if (t < 2.4 * k) return t < 1 ? M[1] : mt(M, v * 0.7 + 0.05);                                    // gorget
      if (t > belt && t < belt + 2.2) return s > 0.25 && s < 0.6 ? GD[t > belt + 1.1 ? 3 : 4] : LE[s < -0.4 ? 1 : 3];  // sword belt and its buckle
      if (t >= belt + 2.2) { const l = (t - belt - 2.2) % (2.4 * k); return l < 0.9 ? M[1] : mt(M, v * 0.85 + 0.08); } // faulds, lame on lame
      if (cfg.tabard === 'full' && s > -0.55) { const c = s < -0.35 ? Lv[0] : tone(Lv, v * 0.9 + 0.1); return cfg.device && Math.abs(s - 0.3) < 0.16 && t > 5 && t < 10 ? (t < 6.2 ? GD[4] : GD[3]) : c; }
      if (cfg.brig) { const r = ((t | 0) % 4 === 1 && Math.abs(s - 0.1) < 0.7 && ((s * 5 + 9) | 0) % 2 === 0); return r ? GD[2] : tone(cfg.brig, v * 0.9 + 0.05); }   // brigandine: cloth over plates, gilt rivets
      if (Math.abs(s - 0.32) < 0.1 && t > 3) return M[M.length - 2];                                     // the breastplate's ridge
      return mt(M, v);
    },
    arm: cfg.arm ? cfg.arm(B, M) : {
      upper: metal(M), fore: metal(M), upperF: metal(M, { bias: -1 }), foreF: metal(M, { bias: -1 }), hand: [cfg.hand || 'gaunt', M],
      elbow: (L, c, far) => L.ellipse(c[0], c[1], 2.4 * k, 2.4 * k, (x, y, a, b) => M[clamp((far ? 1 : 2) + (a - b > 0.3 ? 2 : a - b < -0.6 ? -1 : 1), 0, M.length - 1)]),
      pauldron: cfg.pauldron === 'none' ? null : (L, c, g, far, p) => {
        const r = (cfg.pauldron === 'tall' ? 5.6 : cfg.pauldron === 'great' ? 6.8 : 4.6) * k, off = far ? -1 : 0;
        for (let j = 2; j >= 0; j--) { const cc = add(add(c, g.u2, -j * 2.2 * k + 1), [0, 0]); L.ellipse(cc[0], cc[1] - 0.5, r - j * 0.6, r * 0.74 - j * 0.4, (x, y, a, b) => b > 0.62 ? M[1 + off + 1] : M[clamp(3 + off + Math.round(a * 1.1 - b * 1.6), 1, M.length - 1)]); }
        if (cfg.pauldron === 'spiked') for (const dd of [-2, 1.5]) { const q = add(c, g.u2, 4 * k); L.line(q[0] + dd, q[1], q[0] + dd * 1.4, q[1] - 5 * k, M[5 + off]); }
        if (cfg.pauldron === 'great') { const q = add(add(c, g.u2, 4 * k), g.f2, -1); for (let s = -r; s <= r * 0.6; s += 0.5) dotOn(L, add(q, g.f2, s), GD[3 + off]); }
      },
    },
    leg: cfg.leg ? cfg.leg(B, M) : {
      thigh: metal(M), shin: metal(M), thighF: metal(M, { bias: -1 }), shinF: metal(M, { bias: -1 }), foot: ['sabaton', M.slice(1), M.slice(0, -1)],
      knee: (L, c, far) => { L.ellipse(c[0] + 0.6, c[1], 2.8 * k, 2.4 * k, (x, y, a, b) => M[clamp((far ? 2 : 3) + Math.round(a * 1.2 - b * 1.4), 0, M.length - 1)]); dot(L, [c[0] + 2 * k, c[1] - 1], M[far ? 4 : 6] ?? M[5]); },
    },
    skirt: cfg.skirt !== undefined ? cfg.skirt : (L, g, T, p) => {
      const sw = p.sway || 0;
      if (cfg.mailSkirt) { const a = g.at(1.6, 0); ribbon(L, [T(add(a, g.f1, 0)), T(add(add(a, g.f1, -sw * 0.25), [0, 7 * k]))], [B.tw[0] + 2, B.tw[0] + 3.4], (s, u, x, y) => (y % 3 === 0 ? cfg.mailSkirt[1] : cfg.mailSkirt[((x >> 1) + (y % 6 < 3 ? 0 : 1)) % 2 + 2]), { flat: true }); }
      if (cfg.tabard === 'full' || cfg.tabard === 'skirt') { // the tabard's tail below the belt, swinging
        const a = g.at(2.5, 2.2 * k), b = [a[0] - sw * 0.9, a[1] + (cfg.tabLen || 13) * k];
        ribbon(L, [T(a), T(mid(a, b, 0.5)), T(b)], [B.tw[0] * 0.62, B.tw[0] * 0.66, B.tw[0] * 0.7], (s, u, x, y) => (u > (cfg.tabLen || 13) * k - 1.5 && hash(x >> 1, 5) > 0.5 ? 0 : s < -0.5 ? Lv[0] : tone(Lv, 0.55 + s * 0.3 - (u > 9 ? 0.12 : 0))), { flat: true });
      }
      // tassets over the near thigh
      const a = g.at(1, 3 * k), d = unit(g.legN.root, g.legN.knee); ribbon(L, [T(a), T(add(a, d, 6.5 * k))], [5.4 * k, 6 * k], (s, u) => (u % (2.4 * k) < 0.8 ? M[1] : M[clamp(3 + Math.round(s * 1.4), 1, 5)]), { flat: true });
    },
    head: { paint: cfg.helm, neck: 1.6 * k, tilt: 0.3 },
    weapons: cfg.weapons || {}, wN: cfg.wN, wF: cfg.wF,
    back: cfg.back, mid: cfg.mid, front: cfg.front, cape: cfg.cape, reach: cfg.reach, tip: cfg.tip,
  };
  return look;
}
// ------------------------------------------------------------------------------------------------ helms
// Built from shapes in the helm's own space (x forward, y down, origin the top of the neck): flat-banded steel with a
// specular stripe from the one light, the visor slit black, the oath-light one glint in it.
const eye = (x, y, ex, ey) => Math.abs(x - ex) < 0.9 && Math.abs(y - ey) < 0.6;
const HELM = {
  // the sallet: a deep round crown, a tail flaring over the nape, a visor slit, the bevor over the chin
  sallet: (M) => (x, y, S) => {
    if (eye(x, y, 3.6, -6.4)) return O[4];
    if (inE(x, y, 2.2, -2.2, 3.8, 2.5) && x > -0.6) return S(M, x, y, 2.2, -2.6, 3.8, 3, -0.05, true);
    if (y > -7.1 && y < -5.7 && x > 0.4 && inE(x, y, 0.6, -7.2, 5.6, 5.4)) return x > 3.8 ? M[1] : VOID;
    if (inE(x, y, 0.6, -7.2, 5.6, 5.4) && y < -3.4) return S(M, x, y, 0.6, -7.6, 5.6, 5.4, 0, true);
    if (inPoly(x, y, [[-4.2, -8], [-8.6, -2.2], [-7.6, -1.2], [-3.2, -3.4], [-1, -4.6]])) return y > -2.6 + (x + 8) * 0.1 ? M[1] : S(M, x, y, -3, -6, 5, 3, -0.1, true);
    return 0;
  },
  // the bascinet: a crown drawn up to a point at the back, a hounskull visor pushed out to a snout, mail at the throat
  bascinet: (M) => (x, y, S) => {
    if (eye(x, y, 3.4, -6.6)) return O[4];
    const snout = inPoly(x, y, [[0.6, -8.6], [7.4, -5], [7.8, -4.2], [1, -1.6]]);
    if (snout) { if (y < -6 && y > -7.2 && x > 1.6) return VOID; if (inE(x, y, 5.2, -3.8, 0.7, 0.7) || inE(x, y, 3.6, -3, 0.7, 0.7)) return M[0]; return S(M, x, y, 3, -5, 5, 4, 0.04, true); }
    if (inPoly(x, y, [[-4.4, -4], [-3.6, -9.5], [-1.6, -13.2], [2.2, -10.4], [3, -6], [0, -3]])) return S(M, x, y, -1, -8.6, 4, 5, 0, true);
    if (inE(x, y, -1, -1.2, 5.4, 3.2) && y > -4.4) return Math.floor(y + 20) % 2 ? M[2] : M[(Math.floor((x + 20) / 2) % 2) + 3];
    return 0;
  },
  // the great helm: a flat-topped drum, a cross of gilt down the face, the sight slit and breaths
  great: (M) => (x, y, S) => {
    if (eye(x, y, 3.2, -6.2)) return O[4];
    if (x > -4.6 && x < 4.6 && y > -12.4 && y < -1.4) {
      if (y < -11.4) return S(M, x, y, 0, -12, 4.6, 1.2, 0.1);
      if (x > 0.4 && x < 4.6 && y > -6.9 && y < -5.6) return VOID;
      if (x > 2.6 && x < 3.8 && y > -11.4) return GD[y < -9 ? 4 : 3];
      if (x > 1.5 && y > -3.6 && y < -2 && ((x * 2) | 0) % 2 === 0) return VOID;
      return S(M, x, y, 0, -7, 4.8, 9, 0, true);
    }
    return 0;
  },
  // the armet: close and round, a visor with a sharp ridge, a tall crest of plume
  armet: (M, P) => (x, y, S) => {
    if (eye(x, y, 3.8, -6.8)) return O[4];
    if (inPoly(x, y, [[-3.6, -12.4], [-1, -16.8], [3.6, -17.6], [6, -15], [3, -12.6]])) return tone(P, 0.25 + (x + 4) * 0.07 + (y < -16 ? 0.2 : 0) - ((x | 0) % 2 ? 0.08 : 0));
    if (inE(x, y, 0.4, -6.6, 5.8, 6)) { if (y > -7.4 && y < -6.1 && x > 1) return VOID; if (inPoly(x, y, [[1, -6.6], [6.4, -6], [4.6, -1.4], [0.4, -2.2]])) return S(M, x, y, 3, -4.2, 3.4, 3, 0.06, true); return S(M, x, y, 0.4, -7, 5.8, 6, 0, true); }
    return 0;
  },
  // the frog-mouth: a tilting helm whose crown juts out over a slit he must lift his chin to see through
  frog: (M) => (x, y, S) => {
    if (eye(x, y, 4.4, -8.6)) return O[4];
    if (inPoly(x, y, [[-4.6, -1.6], [-5.2, -8], [-2.6, -12.4], [2.6, -12.2], [6.6, -9.2], [6.2, -8], [4.4, -8.2], [5.8, -3.6], [3.4, -0.6]])) {
      if (y > -9.4 && y < -7.6 && x > 3.6) return VOID;
      return S(M, x, y, 0, -6.4, 5.6, 6.4, y < -8 ? 0.06 : -0.04, true);
    }
    return 0;
  },
  // the barbute: a close dome to the shoulders, the face open in a T, the dark inside it
  barbute: (M) => (x, y, S) => {
    if (eye(x, y, 3.8, -6.2)) return O[4];
    if (inE(x, y, 0, -6.2, 5, 6.6) || inPoly(x, y, [[-5, -4], [-4.4, 0.4], [4.4, 0.4], [5, -3]])) {
      if (x > 2.4 && ((y > -7 && y < -5.4) || (x > 2.8 && x < 4.4 && y > -6 && y < -0.6))) return VOID;
      if (Math.abs(x + 1.2) < 0.6 && y < -9.6) return M[M.length - 2];
      return S(M, x, y, 0, -6, 5, 6.6, 0, true);
    }
    return 0;
  },
  // the morion: a high comb and a brim that peaks fore and aft, the face under it in shadow
  morion: (M) => (x, y, S) => {
    if (eye(x, y, 3.4, -4.6)) return O[3];
    if (inPoly(x, y, [[-2.6, -9.4], [-1.4, -13.8], [2.4, -13.6], [3, -9.4]])) return S(M, x, y, 0.2, -11.6, 2.8, 2.4, 0.08, true);
    if (inPoly(x, y, [[-7.4, -9.6], [-4.2, -7.4], [4.4, -7.4], [7.6, -10], [7.8, -9], [4.6, -6.6], [-4.6, -6.4], [-7.6, -8.8]])) return y < -8.2 + Math.abs(x) * 0.1 ? M[5] : M[2];
    if (inE(x, y, 0, -8.6, 4.4, 4)) return S(M, x, y, 0, -9, 4.4, 4, 0, true);
    if (inE(x, y, 1.4, -3.6, 3.4, 3.4)) return x > 3.6 ? FG.hide[1] : y > -2 ? FG.hide[0] : VOID;
    return 0;
  },
  // the champion's winged helm: black steel, two swept wings, the oath-light streaming out of the slit
  winged: (M) => (x, y, S) => {
    if (inPoly(x, y, [[4.8, -7.2], [11, -8.6], [12, -7.6], [5.2, -5.8]])) return y < -7.6 ? O[4] : x > 9 ? O[1] : O[3];
    if (inPoly(x, y, [[-3, -10], [-10.6, -17.6], [-9, -13.4], [-11, -12.8], [-6.8, -9.4], [-8.4, -8], [-3.4, -7.4]])) return tone(M, 0.3 + (y + 18) * 0.05 + ((Math.floor(x - y * 0.6) % 3) === 0 ? -0.15 : 0.1));
    if (inE(x, y, 0.4, -6.4, 5.2, 6.4)) { if (y > -7.6 && y < -6 && x > 0.8) return O[2]; return S(M, x, y, 0.4, -7, 5.2, 6.4, 0.02, true); }
    return 0;
  },
  // the headsman's hood: black wool to the shoulders, two eye holes and the oath-light in them
  hood: (Hd) => (x, y, S) => {
    if (inE(x, y, 3.4, -6.4, 0.9, 0.7)) return O[3];
    if (inE(x, y, 2.8, -6.4, 1.6, 1.2)) return VOID;
    if (inPoly(x, y, [[-4, -13], [3.4, -12.6], [5.6, -8], [5.4, -1.8], [6.6, 1.4], [-6.8, 1.8], [-5.8, -6]])) { const f = ((x * 0.9 - y * 0.3) % 3.2 + 3.2) % 3.2; return f < 0.8 && y > -9 ? Hd[0] : S(Hd, x, y, 0, -6, 6, 7, 0.05); }
    return 0;
  },
  // the bell helm: cast like the castle's own bell, lip flared, a cross slit where the clapper would hang
  bell: (M) => (x, y, S) => {
    if (eye(x, y, 3.6, -6.8)) return O[4];
    const w = y < -11 ? 3.2 : y < -4 ? lerp(3.2, 5.4, (y + 11) / 7) : 5.4 + (y + 4) * 0.5;
    if (y > -14.2 && y < -1.4 && Math.abs(x) < w) {
      if (y < -12.6) return Math.abs(x) < 1.2 ? M[5] : M[3];
      if (y > -2.8) return S(M, x, y, 0, -2, 6, 1.4, 0.12);
      if (x > 1 && y > -7.4 && y < -6.2) return VOID;
      if (Math.abs(x - 3) < 0.6 && y > -9.4 && y < -4.4) return VOID;
      return S(M, x, y, 0, -8, w, 6, 0, true);
    }
    return 0;
  },
  // the squire's nasal helm: a cone, a bar down the nose, a boy's face in shadow
  nasal: (M) => (x, y, S) => {
    if(inPoly(x,y,[[-6,-8],[-4,-12],[-9,-10],[-6,-14],[0,-15],[1,-11]]))return FG.moss[y<-13?4:2];
    if(Math.abs(x)<5.8&&y>-8.4&&y<-6.7)return Math.abs(x-1)<1?GD[4]:M[x<0?3:5];
    if(x>-4&&x<4&&y>-4.5&&y<-1)return Math.abs(x%2)<.8?M[1]:M[3];
    if (eye(x, y, 3, -5.4)) return O[3];
    if (x > 3.4 && x < 4.6 && y > -7.6 && y < -3.4) return S(M, x, y, 4, -5.5, 1, 2, 0.1);
    if (inPoly(x, y, [[-4.2, -6.4], [0.4, -12.6], [4.8, -6.6]])) return S(M, x, y, 0.2, -8, 4.6, 4.6, 0, true);
    if (inE(x, y, 0.6, -3.6, 4, 3.6)) return x > 2.6 && y < -1.6 ? (y < -4.6 ? FG.hide[1] : VOID) : FG.hide[x < -1 ? 0 : 1];
    return 0;
  },
  // horned great bascinet for the hammer: ram horns curling forward off the crown
  horned: (M, Hn) => (x, y, S) => {
    if (eye(x, y, 3.6, -6.4)) return O[4];
    const hr = Math.hypot(x + 1.6, y + 8.6); if (x < 3 && hr > 3.6 && hr < 6.2 && !(x > 0 && y > -8)) return tone(Hn, 0.2 + (6.2 - hr) * 0.14 + (((Math.atan2(y + 8.6, x + 1.6) * 4) | 0) % 2 ? 0.1 : 0));
    if (inE(x, y, 0.6, -6.4, 5.4, 6)) { if (y > -7.2 && y < -5.8 && x > 1.2) return VOID; return S(M, x, y, 0.6, -7, 5.4, 6, 0, true); }
    return 0;
  },
  // the javelineer's crested cap: a forward-curling crest, cheek guards, the face hollow
  crest: (M, P) => (x, y, S) => {
    if (eye(x, y, 3.2, -5.8)) return O[3];
    if (inPoly(x, y, [[-4.2, -9], [-2, -13.6], [3.2, -14.4], [6.2, -12], [5, -11], [2.6, -12], [0, -10]])) return tone(P, 0.3 + (y + 14) * 0.08 - ((x | 0) % 2 ? 0.1 : 0));
    if (inE(x, y, 0, -7.4, 4.8, 5)) return S(M, x, y, 0, -7.8, 4.8, 5, 0, true);
    if (inPoly(x, y, [[-4.6, -6], [-4, 0.2], [-1, 0.6], [0.6, -4], [2.6, -4.6], [1.6, -0.8], [3.6, -0.6], [4.8, -6]])) return x > 0.8 && x < 3 && y > -4.4 ? VOID : S(M, x, y, 0, -4, 5, 4, -0.06, true);
    if (inE(x, y, 2.2, -4.4, 2.4, 3)) return VOID;
    return 0;
  },
};
// the circlet for the banner knight: a round close helm with a gilt crown band
HELM.coronet = (M, P) => (x, y, S) => {
  if (eye(x, y, 3.6, -6.2)) return O[4];
  if (inPoly(x, y, [[-4, -11.6], [-3.6, -15], [-2.4, -12.6], [-0.6, -15.4], [0.8, -12.6], [2.6, -15], [3.6, -11.6]]) && y > -15.6) return GD[y < -13 ? 4 : 3];
  if (inPoly(x, y, [[-4.4, -12], [-7.6, -15.6], [-8.6, -14], [-5.6, -10.6]])) return tone(P, 0.5 + (x + 6) * 0.06);
  if (inE(x, y, 0.2, -6.4, 5.2, 6)) { if (y > -7 && y < -5.6 && x > 1.2) return VOID; if (y > -11.8 && y < -10.6) return GD[x > 0 ? 3 : 2]; return S(M, x, y, 0.2, -7, 5.2, 6, 0, true); }
  return 0;
};

// ------------------------------------------------------------------------------------------------ shields
// heater on the far arm: face-on to us, the castle's bell on it in gilt, the rim lit along the top and front
function heater(L, h, raise, M, Lv, k = 1) {
  const c = add(h, [3 * k, -2 - raise]), Wd = 5.6 * k, Hh = 10 * k, pts = [[-Wd, -Hh], [Wd, -Hh], [Wd, Hh * 0.2], [0, Hh * 1.05], [-Wd, Hh * 0.2]].map((q) => add(c, q));
  L.poly(pts, (x, y) => {
    const lx = (x + 0.5 - c[0]) / Wd, ly = (y + 0.5 - c[1]) / Hh, edge = Math.abs(lx) > 0.8 || ly < -0.84 || (ly > 0.15 && Math.abs(lx) > 0.8 - (ly - 0.15) * 0.95);
    if (edge) return ly < -0.84 ? M[5] : lx > 0 ? M[4] : M[2];
    const bell = (Math.abs(lx) < 0.3 - Math.max(0, -ly - 0.1) * 0.35 && ly > -0.5 && ly < 0.22) || (Math.abs(lx) < 0.44 && ly > 0.14 && ly < 0.3) || (Math.abs(lx) < 0.1 && ly < -0.46 && ly > -0.62);
    if (bell) return GD[lx < 0 ? 3 : 4];
    return Lv[clamp(Math.round(2.6 - ly * 0.6 + lx * 0.7), 1, Lv.length - 1)];
  });
}
// a buckler: a small round shield with a boss
const buckler = (L, h, M) => { const c = add(h, [2, -1]); L.ellipse(c[0], c[1], 4.6, 5, (x, y, a, b) => (a * a + b * b > 0.62 ? M[a - b > 0 ? 4 : 2] : M[clamp(3 + Math.round(a - b), 1, 5)])); L.rect(R(c[0]) - 1, R(c[1]) - 1, 2, 2, M[5]); };

// ------------------------------------------------------------------------------------------------ weapons
// h, u, n in pixel space (u along the weapon to its business end, n the edge side: forward when it is raised)
const S = FG.steel, BK = FG.black;
const W = {
  taxe(F, h, u, n) { F.part((L) => { haft(L, h, u, 3, 13, 2, WD, { i: 4 }); axeHead(L, add(h, u, 12), u, n, { size: 1.05 }); }); },
  halberd(F, h, u, n, p) {
    F.part((L) => {
      haft(L, h, u, p.hg ?? 20, 32, 2.2, WD, { i: 4, cap: S[2] });
      const top = add(h, u, 30); axeHead(L, add(top, u, -1), u, n, { size: 1.05 });
      ribbon(L, [add(top, u, -2), add(top, u, 9)], [2.6, 0.6], (s) => S[s > 0 ? 5 : 3], { flat: true });
      ribbon(L, [add(add(top, u, -3), n, -1), add(add(top, u, -1), n, -5.5), add(add(top, u, 1), n, -6)], [2.4, 1.6, 0.6], (s) => S[s > 0 ? 4 : 2], { flat: true });
      for (let i = 0; i < 6; i += 2) { const q = add(top, u, -4 - i); dot(L, add(q, n, 1.3), S[4]); }
    });
  },
  arming(F, h, u, n) { F.part((L) => sword(L, h, u, n, { len: 21, w: 3, guard: 3.5 })); },
  heater(F, h, u, n, p) { F.part((L) => heater(L, h, p.raise || 0, S, FG.nightblue)); },
  greatsword(F, h, u, n) { F.part((L) => sword(L, h, u, n, { len: 36, w: 4.6, guard: 6, grip: 7, R: S, tip: 6 })); },
  lance(F, h, u, n, p) {
    F.part((L) => {
      ribbon(L, [add(h, u, -10), add(h, u, 2), add(h, u, 30), add(h, u, 54)], [2.6, 3.4, 2.6, 0.8], (s, uu) => (uu > 52 ? S[5] : ((uu + 2) % 9) < 4.5 ? FG.wine[s > 0 ? 4 : 2] : (s > 0 ? GD[4] : GD[2])), { flat: true });
      const v0 = add(h, u, 2), v1 = add(h, u, 9); L.poly([add(v0, n, 5.4), add(v1, n, 1.8), add(v1, n, -1.8), add(v0, n, -5.4)], (x, y) => { const d = (x + 0.5 - v0[0]) * n[0] + (y + 0.5 - v0[1]) * n[1]; return d > 2.2 ? S[5] : d > -1 ? S[3] : S[2]; });
      const a = add(h, u, 42), sw = p.flag || 0; L.poly([a, add(a, u, -9), add(add(add(a, u, -14), n, 6), [0, sw]), add(add(add(a, u, -9), n, 4), [0, sw * 0.6]), add(add(add(a, u, -10), n, 8.5), [0, sw]), add(add(a, u, -2), n, 4)], (x, y) => FG.wine[((x + y) >> 2) % 2 ? 3 : 2]);
    });
  },
  flail(F, h, u, n, p, ctx) {
    F.part((L) => {
      haft(L, h, u, 3, 10, 2.6, WD, { i: 3, cap: S[3] }); const t = add(h, u, 10); L.rect(R(t[0]) - 1, R(t[1]) - 1, 3, 3, S[4]);
      const b = ctx.T([p.ball[0], -p.ball[1]]), d = len(sub(b, t)), sag = Math.max(0, 9 - d * 0.3), m = add(mid(t, b), [0, sag]); const N = Math.max(3, Math.round(d / 2));
      for (let i = 1; i < N; i++) { const q = i / N, a = mid(mid(t, m, q), mid(m, b, q), q); L.rect(R(a[0]), R(a[1]), 2, 2, i % 2 ? S[2] : S[4]); }
      ball(L, b, 3.6, BK.slice(1)); for (const [sx, sy] of [[0, -5], [4, -3], [5, 1], [-4, -3], [-1, 5], [3, 4], [-5, 2]]) L.line(b[0] + sx * 0.6, b[1] + sy * 0.6, b[0] + sx, b[1] + sy, BK[5]);
    });
  },
  crossbow(F, h, u, n, p) {
    F.part((L) => {
      ribbon(L, [add(h, u, -9), add(h, u, 16)], [3.4, 2.6], (s) => WD[s > 0.2 ? 5 : s < -0.4 ? 2 : 4], { flat: true });
      const pr = add(h, u, 14), sp = p.span ?? 1, t1 = add(add(pr, n, 8), u, -2 - sp), t2 = add(add(pr, n, -8), u, -2 - sp), nut = add(h, u, p.drawn ? 3 : 10);
      ribbon(L, [t1, add(pr, n, 3), add(pr, n, -3), t2], [1.6, 2.6, 2.6, 1.6], (s) => S[s > 0 ? 4 : 2], { flat: true });
      L.line(t1[0], t1[1], nut[0], nut[1], FG.linen[3]); L.line(t2[0], t2[1], nut[0], nut[1], FG.linen[2]);
      if (p.bolt) { ribbon(L, [add(nut, u, -1), add(nut, u, 13)], [1.6, 1.2], (s) => WD[4], { flat: true }); const tp = add(nut, u, 13); L.line(tp[0], tp[1], tp[0] + u[0] * 2, tp[1] + u[1] * 2, S[5]); }
      dot(L, add(add(h, u, 1), n, -2), S[4]);
    });
  },
  estoc(F, h, u, n) { F.part((L) => sword(L, h, u, n, { len: 32, w: 2.4, guard: 5.5, grip: 4, R: BK.slice(1), guardR: FG.oath, tip: 7 })); },
  headaxe(F, h, u, n) { F.part((L) => { haft(L, h, u, 14, 30, 2.8, WD, { i: 3, cap: BK[3] }); axeHead(L, add(h, u, 29), u, n, { size: 1.55, beard: true, R: BK }); }); },
  banner(F, h, u, n, p) {
    F.part((L) => {
      haft(L, h, u, 14, 40, 2.2, WD, { i: 4 }); const top = add(h, u, 40);
      ribbon(L, [top, add(top, u, 5)], [3, 0.6], (s) => GD[s > 0 ? 4 : 3], { flat: true });
      const ph = p.flag || 0, Wf = 17, Hf = 15, o = add(top, u, -3);
      for (let fx = 0; fx <= Wf; fx += 0.5) for (let fy = 0; fy <= Hf; fy += 0.5) {
        if (fy > Hf - 4 && Math.abs(fx - Wf * 0.5) < (fy - (Hf - 4)) * 1.6) continue;           // the swallowtail
        const wv = Math.sin(fx * 0.42 - ph * 1.57) * 1.6 * (fx / Wf), q = [o[0] - fx, o[1] + fy + wv], sl = Math.cos(fx * 0.42 - ph * 1.57);
        const bell = Math.abs(fx - 8) < 2.6 - Math.max(0, 6 - fy) * 0.25 && fy > 3.6 && fy < 9.4 || (Math.abs(fx - 8) < 3.4 && fy > 8.6 && fy < 9.8);
        L.px(R(q[0]), R(q[1]), fy > Hf - 1.2 - (fy > Hf - 4 ? 3 : 0) && fx < 1 ? GD[3] : bell ? GD[sl > 0 ? 4 : 3] : FG.wine[clamp(2 + Math.round(sl * 1.2), 1, 4)]);
      }
      for (let fx = 0; fx <= Wf; fx += 1) { const q = [o[0] - fx, o[1] + Hf + Math.sin(fx * 0.42 - ph * 1.57) * 1.6 * (fx / Wf)]; if (Math.abs(fx - Wf * 0.5) > 6.4) L.px(R(q[0]), R(q[1]), GD[3]); }
    });
  },
  bellmaul(F, h, u, n) {
    F.part((L) => {
      haft(L, h, u, 6, 22, 2.4, WD, { i: 3 }); const c = add(h, u, 23), B2 = ENV.bronze;
      const at = (a, b) => add(add(c, n, a), u, b);   // a along the strike (mouth at +a), b along the haft
      L.poly([at(-5, -1.6), at(-4.4, 1.6), at(2, 4.4), at(4.6, 5.4), at(4.6, -5.4), at(2, -4.4), at(-4.4, -1.6)], (x, y) => { const d = sub([x + 0.5, y + 0.5], c), a = d[0] * n[0] + d[1] * n[1], b = d[0] * u[0] + d[1] * u[1]; return a > 3.6 ? B2[2] : b > 1.5 ? B2[6] : b > -1 ? B2[5] : B2[3]; });
      L.rect(R(at(-6, 0)[0]) - 1, R(at(-6, 0)[1]) - 1, 2, 2, B2[4]);
    });
  },
  shortsword(F, h, u, n) { F.part((L) => sword(L, h, u, n, { len: 13, w: 2.8, guard: 3, grip: 2.5, fuller: false })); },
  buckler(F, h) { F.part((L) => buckler(L, h, S)); },
  warhammer(F, h, u, n) {
    F.part((L) => {
      haft(L, h, u, 16, 30, 2.6, WD, { i: 3, cap: BK[4] }); const t = add(h, u, 30);
      const at = (a, b) => add(add(t, n, a), u, b);
      L.poly([at(-2.5, -3.4), at(6.4, -4), at(6.4, 4), at(-2.5, 3.4)], (x, y) => { const d = sub([x + 0.5, y + 0.5], t), a = d[0] * n[0] + d[1] * n[1], b = d[0] * u[0] + d[1] * u[1]; return a > 5.2 ? BK[6] : b > 2 ? BK[5] : b < -2.4 ? BK[2] : BK[4]; });
      ribbon(L, [at(-2, 0), at(-9, -1.5)], [3, 0.6], (s) => BK[s > 0 ? 5 : 3], { flat: true });
      ribbon(L, [at(1.5, 3.4), at(1.5, 8)], [2.4, 0.6], (s) => BK[s > 0 ? 5 : 3], { flat: true });
    });
  },
  javelin(F, h, u, n) { F.part((L) => { haft(L, h, u, 10, 17, 1.6, WD, { i: 4 }); const t = add(h, u, 17); L.poly([add(t, n, 1.6), add(t, u, 6), add(t, n, -1.6), add(t, u, -1)], (x, y) => S[(x + y) % 3 ? 5 : 3]); }); },
};
const REACH = { taxe: 15, halberd: 38, arming: 22, greatsword: 38, lance: 54, flail: 14, crossbow: 16, estoc: 34, headaxe: 36, banner: 44, bellmaul: 26, shortsword: 14, warhammer: 34, javelin: 22 };

// ------------------------------------------------------------------------------------------------ poses shared by the garrison
const STAND = { hip: [0, 28], lean: 3, curl: 2, an: [14, 34], af: [-6, 30], fn: [4, 0, 0], ff: [-4, 0, 0], w: 120 };
const sc = (p, k) => ({ ...p, hip: [p.hip[0] * k, p.hip[1] * k], fn: p.fn && [p.fn[0] * k, p.fn[1] * k, p.fn[2] || 0, p.fn[3]], ff: p.ff && [p.ff[0] * k, p.ff[1] * k, p.ff[2] || 0, p.ff[3]] });
const idleOf = (base, o = {}) => ({ loop: true, frames: [f(o.d ?? 15, base), f(o.d ?? 13, { ...base, hip: [base.hip[0], base.hip[1] - 0.4], sway: 1, ...(o.a || {}) }), f(o.d ?? 15, { ...base, hip: [base.hip[0], base.hip[1] - 0.7], curl: (base.curl || 0) + 1.5, ht: 4, ...(o.b || {}) }), f(o.d ?? 13, { ...base, hip: [base.hip[0], base.hip[1] - 0.3], sway: -1, ...(o.c || {}) })] });
const hurt = (base, o = {}) => ({ loop: false, frames: [
  f(3, { ...base, hip: [-2, base.hip[1] - 0.5], lean: base.lean - 12, curl: -6, ht: -18, sway: 3, ...o.a }),
  f(6, { ...base, hip: [-3, base.hip[1] - 1.5], lean: base.lean - 7, curl: -2, ht: -8, sway: 4, ...o.b }),
  f(6, { ...base, hip: [-1, base.hip[1] - 0.5], lean: base.lean + 2, ht: 4, sway: -1, ...o.c }),
] });
// the plates fall in: a stagger, the knees go, he kneels, the helm drops off the gorget, the oath-light climbs out and
// what is left lies in a heap and is gone
function collapse(base, o = {}) {
  const h = base.hip[1], k = o.k || 1;
  const kneel = { ...base, hip: [-1, h * 0.55], lean: 22, curl: 18, fn: [7 * k, 0, 0], ff: [-9 * k, 0.6, 0, 1], an: [22, 10], af: [10, 12], ht: 24, sway: 2, ...o.kneel };
  const heap = { ...base, hip: [-3, h * 0.26], lean: 64, curl: 26, fn: [9 * k, 0, 0], ff: [-12 * k, 0, 0], an: [70, 30], af: [40, 40], sway: 0, both: undefined, ...o.heap };
  const wisp = (t) => ({ fx: [(L, T, g) => { const q = T(add(g.neck, [2 + t * 3, -4 - t * 18 * k])); const r = 2.6 - t; if (r > 0.5) L.ellipse(q[0], q[1], r + 1, r + 2, (x, y, a, b) => (b < -0.3 ? O[4] : O[(Math.abs(a) < 0.5 ? 3 : 2)])); }] });
  const helm = (x, y, d) => ({ helmOff: { x: x * k, y: y * k, d } }), hy = o.hy ?? 5.5;
  return { loop: false, frames: [
    f(4, { ...base, hip: [-2, h - 0.5], lean: base.lean - 14, curl: -6, ht: -22, sway: 4, ...o.recoil }),
    f(7, { ...base, hip: [-3, h - 2], lean: base.lean - 6, ht: -10, sway: 3, ...o.recoil2 }),
    f(5, { ...base, hip: [-2, h * 0.78], lean: 10, curl: 10, fn: [6 * k, 0, 0], ff: [-6 * k, 0, 20], ht: 12, sway: 1, ...o.buckle }),
    f(10, kneel),
    f(4, { ...kneel, ...helm(4, 48, 20), ...wisp(0) }, { o: { noHead: 1 }, ev: 'clang' }),
    f(4, { ...kneel, hip: [-2, h * 0.42], lean: 40, curl: 22, ...helm(9, 32, 70), ...wisp(0.15) }, { o: { noHead: 1 } }),
    f(4, { ...heap, ...helm(13, hy, 110), ...wisp(0.3) }, { o: { noHead: 1 }, ev: 'heap' }),
    f(5, { ...heap, hip: [-3, h * 0.24], ...helm(16, hy + 1.5, 150), ...wisp(0.45) }, { o: { noHead: 1 } }),
    f(6, { ...heap, ...helm(17, hy + 0.5, 180), ...wisp(0.62) }, { o: { noHead: 1 } }),
    f(8, { ...heap, ...helm(17, hy + 0.5, 180), ...wisp(0.8) }, { o: { noHead: 1 } }),
    f(30, { ...heap, ...helm(17, hy + 0.5, 180) }, { o: { noHead: 1 } }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heap, ...helm(17, hy + 0.5, 180) }, { o: { noHead: 1, dissolve: d } })),
  ] };
}

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const def = (id, cfg, anims, more = {}) => { const look = knight({ weapons: W, reach: REACH, ...cfg }); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => draw(look, p, o), ...more }; };
// draw: the figure, then a helm knocked off and lying where its pose says
function draw(look, p, o = {}) {
  const F = figure(look, p, { ...o, dissolve: 0 });
  if (p.helmOff) {
    const G = new Frame(F.w, F.h, F.ox, F.oy); G.part((L) => paintHead(L, [G.ox + p.helmOff.x, G.oy - p.helmOff.y], p.helmOff.d, (x, y, S2) => look.head.paint(x, y, S2, {}, 'level'))); G.finish({ selout: false });
    F.img.blit(G.img, 0, 0, { under: true });
  }
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  return F;
}
const cyc = (ph) => Math.cos(ph * 6.2832), syc = (ph) => Math.sin(ph * 6.2832);

// ---- Axe Knight: sallet and wine tabard, a brace of throwing axes at the belt; lobs one high or skims one low
def('axeknight', { M: S, L: FG.wine, tabard: 'full', device: true, helm: HELM.sallet(S), pauldron: 'round', wN: 'taxe', wF: null,
  mid: (F, c) => F.part((L) => { for (const [u, v, a] of [[c.B.T * 0.3, -3.5, 200], [c.B.T * 0.32, -1, 194]]) { const q = c.T(c.g.at(u, v)), uu = dir(a); haft(L, q, uu, 0, 9, 2, WD, { i: 3 }); axeHead(L, add(q, uu, 8), uu, perp(uu), { size: 0.75 }); } }, { sep: VOID }) }, (lk) => {
  const base = { ...STAND, w: 150 };
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 20, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ an: [14 - cyc(ph) * 14, 30], w: 150 - cyc(ph) * 10, af: [-6 + cyc(ph) * 12, 28], sway: syc(ph) * 2 }) });
  // the high lob: the axe drawn back low behind the hip, swung up over the shoulder, let go above the head
  const hi = { loop: false, frames: [
    f(6, { ...base, hip: [-1, 27.5], lean: -2, an: [-30, 40], w: 200, af: [20, 30], sway: 1 }),
    f(8, { ...base, hip: [-2, 26.5], lean: -8, curl: -4, an: [-52, 30], w: 230, af: [40, 40], fn: [5, 0, 0], ff: [-6, 0, 20], ht: -8, sway: 2 }),
    f(6, { ...base, hip: [-2, 26.4], lean: -9, curl: -5, an: [-56, 28], w: 236, af: [44, 40], fn: [5, 0, 0], ff: [-6, 0, 20], ht: -10, sway: 2 }),
    f(2, { ...base, hip: [1, 27.5], lean: 4, curl: 0, an: [150, -10], w: 170, af: [10, 30], fn: [6, 0, 0], ff: [-5, 0, 22], ht: -12, sway: -1 }, { sm: 5 }),
    f(4, { ...base, hip: [2, 28], lean: 8, curl: 4, an: [168, -20], w: 160, wn: null, hn: 'open', af: [0, 20], fn: [7, 0, 0], ff: [-5, 0, 24], ht: -14, sway: -2 }, { ev: 'throwHi', pt: 'hand' }),
    f(6, { ...base, hip: [2, 27], lean: 14, curl: 6, an: [120, 10], wn: null, hn: 'open', af: [-10, 20], fn: [7, 0, 0], ff: [-5, 0, 22], ht: 0, sway: -3 }),
    f(10, { ...base, hip: [1, 27.4], lean: 8, an: [40, 30], wn: null, hn: 'open', af: [-6, 26], fn: [6, 0, 0], ff: [-5, 0, 0], sway: -1 }),
    f(8, { ...base, an: [20, 34], wn: null, hn: 'fist', ff: [-4, 0, 0] }, { ev: 'draw' }),
  ] };
  // the low skim: a side-arm sweep from behind, released at the hip, the body turning through
  const lo = { loop: false, frames: [
    f(6, { ...base, hip: [-1, 26.5], lean: 8, an: [-40, 60], w: 260, af: [30, 20], fn: [6, 0, 0], ff: [-6, 0, 0], sway: 1 }),
    f(9, { ...base, hip: [-3, 24.5], lean: 14, curl: 4, an: [-70, 60], w: 280, af: [60, 10], fn: [7, 0, 0], ff: [-8, 0, 16], ht: 4, sway: 2 }),
    f(5, { ...base, hip: [-3, 24.3], lean: 15, curl: 5, an: [-74, 62], w: 284, af: [62, 10], fn: [7, 0, 0], ff: [-8, 0, 16], ht: 4, sway: 2 }),
    f(2, { ...base, hip: [1, 24.5], lean: 16, an: [40, 50], w: 120, af: [-10, 30], fn: [8, 0, 0], ff: [-6, 0, 22], sway: -1 }, { sm: 5 }),
    f(5, { ...base, hip: [2, 24.5], lean: 18, an: [80, 10], wn: null, hn: 'open', af: [-24, 30], fn: [8, 0, 0], ff: [-6, 0, 24], sway: -2 }, { ev: 'throwLo', pt: 'hand' }),
    f(12, { ...base, hip: [1, 26], lean: 10, an: [60, 20], wn: null, hn: 'open', af: [-10, 30], fn: [7, 0, 0], ff: [-6, 0, 0], sway: -1 }),
    f(8, { ...base, an: [20, 30], wn: null, hn: 'fist' }, { ev: 'draw' }),
  ] };
  const cat = { loop: false, frames: [f(4, { ...base, an: [90, 20], wn: null, hn: 'open', lean: -2, hip: [-1, 27] }), f(4, { ...base, an: [80, 40], w: 160, lean: 0, hip: [-2, 26.5] }), f(8, base)] };
  return { idle: idleOf(base), walk: wk, throwHi: hi, throwLo: lo, catch: cat, hurt: hurt(base), death: collapse({ ...base, wn: null }) };
});

// ---- Bulwark Knight: great helm, heater with the bell, an arming sword; nothing gets past the shield from the front
def('shieldknight', { M: S, L: FG.nightblue, tabard: 'skirt', helm: HELM.great(S), pauldron: 'round', wN: 'arming', wF: 'heater' }, (lk) => {
  const base = { ...STAND, an: [20, 50], w: 150, af: [40, 50], wfFront: 1, lean: 5 };
  const wk = walk({ ...base, lean: 8 }, { n: 8, stride: 16, lift: 3, bob: 0.8, dur: 7, fx: (ph) => ({ an: [20 - cyc(ph) * 6, 50], w: 150 - cyc(ph) * 6, sway: syc(ph) * 2 }) });
  // the classic cut: the sword up over the shoulder behind the helm, whipped over, held level at full stretch
  const cut = { loop: false, frames: [
    f(5, { ...base, hip: [-1, 28], an: [150, 60], w: 210, af: [44, 50] }),
    f(10, { ...base, hip: [-2, 27.5], lean: -2, curl: -4, an: [176, 60], w: 236, af: [44, 50], ff: [-5, 0, 16], ht: -6, sway: 2 }),
    f(2, { ...base, hip: [2, 27], lean: 8, an: [140, -30], w: 150, af: [36, 50], fn: [8, 0, 0], ff: [-4, 0, 20], sway: -1 }, { adv: 3, sm: 5, hit: true }),
    f(8, { ...base, hip: [3, 26], lean: 12, curl: 4, an: [90, 0], w: 90, af: [30, 50], fn: [9, 0, 0], ff: [-6, 0, 20], sway: -2 }, { hit: true, sm: 4 }),
    f(8, { ...base, hip: [2, 26.5], lean: 10, an: [80, 10], w: 96, af: [34, 50], fn: [8, 0, 0], ff: [-5, 0, 0], sway: -1 }),
    f(8, { ...base, fn: [5, 0, 0], ff: [-4, 0, 0] }),
  ] };
  const bash = { loop: false, frames: [
    f(7, { ...base, hip: [-2, 27], lean: -2, af: [10, 60], raise: 1, an: [10, 40] }),
    f(3, { ...base, hip: [3, 26], lean: 14, af: [80, 0], raise: 4, an: [-10, 40], fn: [9, 0, 0], ff: [-5, 0, 22] }, { adv: 4, hit: [8, -46, 16, 36] }),
    f(10, { ...base, hip: [2, 26.5], lean: 10, af: [70, 10], raise: 3, fn: [8, 0, 0], ff: [-5, 0, 0] }),
    f(8, base),
  ] };
  const block = { loop: false, frames: [f(3, { ...base, hip: [-2, 27.5], lean: 0, af: [60, 30], raise: 2, ht: -4 }), f(8, { ...base, hip: [-1, 27.6], af: [52, 36], raise: 1 })] };
  return { idle: idleOf(base), walk: wk, cut, bash, block, hurt: hurt(base), death: collapse({ ...base, wfFront: 0 }, { heap: { af: [80, 10] } }) };
});

// ---- Halberdier: bascinet and aventail, brigandine; a long thrust, or the blade swept down in a great arc
def('halberdier', { M: S, brig: FG.moss, tabard: null, mailSkirt: S, helm: HELM.bascinet(S), pauldron: 'none', wN: 'halberd' }, (lk) => {
  const base = { ...STAND, an: [30, 60], w: 168, both: -11, hg: 22, lean: 3 };
  const wk = walk({ ...base, lean: 5 }, { n: 8, stride: 18, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ w: 168 + syc(ph) * 3, sway: syc(ph) * 2 }) });
  const thrust = { loop: false, frames: [
    f(6, { ...base, an: [20, 70], w: 100, both: -12, hip: [-1, 27] }),
    f(12, { ...base, hip: [-4, 26], lean: -4, an: [-10, 90], w: 96, both: -12, fn: [4, 0, 0], ff: [-7, 0, 16], ht: -4 }),
    f(2, { ...base, hip: [2, 25.5], lean: 10, an: [60, 30], w: 92, both: -12, fn: [10, 0, 0], ff: [-5, 0, 20] }, { adv: 4, hit: true }),
    f(9, { ...base, hip: [4, 25], lean: 14, an: [84, 6], w: 90, both: -12, fn: [11, 0, 0], ff: [-6, 0, 22], sway: -2 }, { hit: true }),
    f(8, { ...base, hip: [2, 26], lean: 8, an: [50, 40], w: 94, both: -12, fn: [9, 0, 0], ff: [-5, 0, 0] }),
    f(8, { ...base, fn: [6, 0, 0] }),
  ] };
  const sweep = { loop: false, frames: [
    f(6, { ...base, an: [150, 20], w: 200, both: -12, hip: [-1, 27.5] }),
    f(14, { ...base, hip: [-3, 27], lean: -8, curl: -6, an: [172, 10], w: 222, both: -12, ff: [-6, 0, 16], ht: -10, sway: 2 }),
    f(2, { ...base, hip: [1, 26], lean: 6, an: [150, -30], w: 150, both: -11, fn: [8, 0, 0], ff: [-5, 0, 20], sway: -1 }, { sm: 6, hit: true }),
    f(3, { ...base, hip: [3, 24], lean: 16, curl: 6, an: [100, -10], w: 104, both: -11, fn: [10, 0, 0], ff: [-6, 0, 22], sway: -2 }, { hit: true, sm: 6 }),
    f(10, { ...base, hip: [3, 23.5], lean: 20, curl: 8, an: [80, 0], w: 96, both: -11, fn: [10, 0, 0], ff: [-6, 0, 22], sway: -3 }),
    f(10, { ...base, hip: [1, 26], lean: 8, an: [50, 30], w: 120, both: -11, fn: [8, 0, 0], ff: [-5, 0, 0] }),
    f(8, base),
  ] };
  return { idle: idleOf(base), walk: wk, thrust, sweep, hurt: hurt(base), death: collapse({ ...base, both: undefined, an: [40, 20] }, { heap: { w: 98 } }) };
});

// ---- Great Knight: black steel, an armet with a red crest, a great sword in both fists; heavy, and the blows don't stop it
def('greatknight', { M: BK, L: FG.wine, tabard: 'skirt', tabLen: 14, scale: 1.3, helm: HELM.armet(BK, FG.plume), pauldron: 'great', wN: 'greatsword' }, (lk) => {
  const k = 1.3, base = sc({ ...STAND, an: [26, 70], w: 160, both: -4.5, lean: 4, fn: [5, 0, 0], ff: [-5, 0, 0] }, k);
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 18, lift: 3, bob: 1.4, dur: [10, 8, 7, 8], fx: (ph) => ({ w: 160 + syc(ph) * 4, sway: syc(ph) * 2, ht: cyc(ph * 2) * 3 }) });
  // cleave: the blade carried right back over the far shoulder, then over the top and down in front in one long arc
  const cleave = { loop: false, frames: [
    f(8, { ...base, hip: [-1, 36], an: [160, 40], w: 205, both: -4.5 }),
    f(18, { ...base, hip: [-4, 35], lean: -10, curl: -8, an: [178, 30], w: 238, both: -4.5, fn: [6, 0, 0], ff: [-8, 0, 16], ht: -12, sway: 3 }),
    f(3, { ...base, hip: [2, 34], lean: 8, an: [150, -20], w: 165, both: -4.5, fn: [10, 0, 0], ff: [-6, 0, 22], sway: -1 }, { sm: 7, hit: true, adv: 4 }),
    f(3, { ...base, hip: [5, 31], lean: 20, curl: 8, an: [96, -6], w: 100, both: -4.5, fn: [13, 0, 0], ff: [-8, 0, 22], sway: -3 }, { sm: 7, hit: true, ev: 'thud' }),
    f(14, { ...base, hip: [5, 30.5], lean: 24, curl: 10, an: [72, 0], w: 74, both: -4.5, fn: [13, 0, 0], ff: [-8, 0, 22], sway: -3, ht: 8 }),
    f(10, { ...base, hip: [3, 33], lean: 12, an: [50, 30], w: 110, both: -4.5, fn: [10, 0, 0], ff: [-6, 0, 0] }),
    f(10, base),
  ] };
  // the rising cut: from low behind the far leg up through the air in front, for a man jumping at him
  const rise = { loop: false, frames: [
    f(8, { ...base, hip: [-2, 33], lean: 14, curl: 6, an: [-30, 50], w: 330, both: -4.5, fn: [7, 0, 0], ff: [-8, 0, 0] }),
    f(14, { ...base, hip: [-4, 30], lean: 22, curl: 10, an: [-50, 50], w: 312, both: -4.5, fn: [8, 0, 0], ff: [-10, 0, 16], ht: 8, sway: 2 }),
    f(3, { ...base, hip: [2, 34], lean: 0, curl: -4, an: [100, 30], w: 110, both: -4.5, fn: [10, 0, 0], ff: [-7, 0, 22], sway: -1 }, { sm: 7, hit: true }),
    f(3, { ...base, hip: [3, 36], lean: -10, curl: -10, an: [170, -10], w: 170, both: -4.5, fn: [10, 0, 0], ff: [-7, 0, 22], ht: -14, sway: -2 }, { sm: 7, hit: true }),
    f(14, { ...base, hip: [2, 36], lean: -8, curl: -8, an: [176, -16], w: 196, both: -4.5, fn: [10, 0, 0], ff: [-6, 0, 10], ht: -10, sway: -2 }),
    f(12, { ...base, hip: [1, 35], an: [100, 40], w: 170, both: -4.5, fn: [8, 0, 0] }),
    f(8, base),
  ] };
  return { idle: idleOf(base, { d: 18 }), walk: wk, cleave, rise, hurt: { loop: false, frames: [f(4, { ...base, hip: [-1, 35.5], lean: 0, ht: -10, sway: 2 }), f(8, { ...base, lean: 2, ht: 2 })] }, death: collapse({ ...base, both: undefined, an: [40, 30] }, { k, hy: 7, heap: { w: 95 } }) };
});

// ---- Lancer: a frog-mouthed tilting helm, a long lance with the pennon; lowers it, and runs at you
def('lancer', { M: S, L: FG.nightblue, tabard: 'full', helm: HELM.frog(S), pauldron: 'tall', wN: 'lance' }, (lk) => {
  const base = { ...STAND, an: [0, 30], w: 178, lean: 2 };
  const wk = walk({ ...base, lean: 4 }, { n: 8, stride: 18, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ w: 178 - syc(ph) * 3, flag: ph * 4, sway: syc(ph) * 2 }) });
  const couch = { an: [40, 64], w: 92, lean: 18, curl: 4, af: [30, 40], ht: -6 };
  // lowering the lance: the point comes down, he settles into it, a scrape of the foot
  const ready = { loop: false, frames: [
    f(6, { ...base, an: [30, 40], w: 140, flag: 1 }), f(6, { ...base, ...couch, w: 110, hip: [-1, 27], flag: 2 }),
    f(10, { ...base, ...couch, hip: [-3, 25], fn: [6, 0, 0], ff: [-8, 0, 20], flag: 3 }), f(6, { ...base, ...couch, hip: [-3.5, 24.6], fn: [6, 0, 0], ff: [-9, 1.5, 30], flag: 4 }), f(6, { ...base, ...couch, hip: [-3, 25], fn: [6, 0, 0], ff: [-8, 0, 20], flag: 5 }),
  ] };
  // the charge: a long-striding run with the lance level and the pennon streaming
  const run = { loop: true, frames: steps(walk({ ...base, ...couch, lean: 24 }, { n: 6, stride: 36, lift: 7, bob: 2, dur: 4, sink: 2, fx: (ph) => ({ flag: 6 + ph * 3, sway: -3, af: [20 + syc(ph) * 20, 50] }) }).frames, 3), hit: true };
  run.frames.forEach((fr) => { fr.hit = true; });
  // the stop: heels dug in, sliding, the lance tipped up
  const skid = { loop: false, frames: [
    f(6, { ...base, ...couch, hip: [-3, 25], lean: -6, fn: [10, 0, -14], ff: [-6, 0, 0], w: 104, flag: 2, sway: 4 }, { adv: 3 }),
    f(8, { ...base, ...couch, hip: [-4, 25.5], lean: -10, fn: [10, 0, -14], ff: [-6, 0, 0], w: 120, flag: 1, sway: 3 }, { adv: 2 }),
    f(14, { ...base, hip: [-2, 27], lean: -4, fn: [7, 0, 0], ff: [-5, 0, 0], w: 160, sway: 1 }),
    f(8, base),
  ] };
  return { idle: idleOf({ ...base, flag: 0 }, { b: { flag: 1 }, c: { flag: 2 } }), walk: wk, ready, run, skid, hurt: hurt(base), death: collapse({ ...base, an: [30, 20] }, { heap: { w: 96 } }) };
});

// ---- Flail Knight: barbute, black steel and wine; whirls the ball round overhead, then lashes it out on its chain
def('flailknight', { M: BK, L: FG.wine, tabard: 'skirt', helm: HELM.barbute(BK), pauldron: 'spiked', wN: 'flail' }, (lk) => {
  const base = { ...STAND, an: [16, 40], w: 120, ball: [12, 6] };
  const wk = walk({ ...base, lean: 5 }, { n: 8, stride: 16, lift: 4, bob: 1, dur: 7, fx: (ph) => ({ w: 130 - cyc(ph) * 10, ball: [11 - cyc(ph) * 3, 5 + Math.abs(syc(ph)) * 2], sway: syc(ph) * 2 }) });
  // the whirl: handle held up, the ball going round over the helm; eight places on the circle, drawn, not turned
  const spin = (i) => { const a = (i / 8) * Math.PI * 2, c = [2, 62]; return { ...base, an: [160, -10], w: 175, hip: [-1, 27.6], lean: -2, ball: [c[0] + Math.cos(a) * 15, c[1] + Math.sin(a) * 6], sway: Math.round(Math.cos(a) * 2) }; };
  const whirl = { loop: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => f(3, spin(i))) };
  const windup = { loop: false, frames: [f(6, { ...base, an: [100, 20], w: 150, ball: [16, 12] }), f(5, { ...base, an: [140, 0], w: 170, ball: [-6, 40] }), f(4, spin(4))] };
  const lash = { loop: false, frames: [
    f(5, { ...spin(4), ball: [-18, 56], an: [176, -20], w: 200, lean: -8, curl: -4, ht: -8 }),
    f(3, { ...base, hip: [2, 27], lean: 10, an: [130, -20], w: 150, ball: [8, 82], fn: [8, 0, 0], ff: [-5, 0, 20] }, { hit: [-4, -96, 30, 30] }),
    f(3, { ...base, hip: [4, 26], lean: 18, curl: 6, an: [100, -10], w: 100, ball: [44, 40], fn: [10, 0, 0], ff: [-6, 0, 22] }, { hit: [18, -60, 36, 34], ev: 'swish' }),
    f(10, { ...base, hip: [4, 25.5], lean: 20, curl: 6, an: [84, 0], w: 86, ball: [50, 5], fn: [10, 0, 0], ff: [-6, 0, 22], sway: -2 }, { hit: [34, -16, 24, 18], ev: 'slam' }),
    f(10, { ...base, hip: [2, 26.5], lean: 12, an: [60, 20], w: 100, ball: [38, 4], fn: [9, 0, 0], ff: [-5, 0, 0] }),
    f(8, { ...base, ball: [20, 6] }),
  ] };
  return { idle: idleOf(base, { a: { ball: [12.5, 6] }, b: { ball: [12, 5.6] } }), walk: wk, windup, whirl, lash, hurt: hurt(base, { a: { ball: [16, 8] }, b: { ball: [8, 5] } }), death: collapse(base, { kneel: { ball: [16, 4] }, heap: { ball: [24, 4] } }) };
});

// ---- Arbalest Knight: morion and night-blue brigandine; kneels, aims, looses a bolt, then cranks the bow back
def('crossbowman', { M: S, brig: FG.nightblue, mailSkirt: S, helm: HELM.morion(S), pauldron: 'none', wN: 'crossbow' }, (lk) => {
  const base = { ...STAND, an: [30, 50], w: 120, both: 9, bolt: 1, drawn: 1 };
  const wk = walk({ ...base, lean: 5 }, { n: 8, stride: 18, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ w: 122 + syc(ph) * 4, sway: syc(ph) * 2 }) });
  const kneelP = (w) => ({ ...base, hip: [-1, 16], lean: 6, curl: -2, fn: [8, 0, 0], ff: [-9, 0, 0, 1], an: [w > 100 ? -10 : 10, 120], w, both: 10, ht: -4 });
  // three elevations: level, a little up, steeply up (the bolt leaves at that angle)
  const aim = (w) => ({ loop: false, frames: [f(6, { ...base, hip: [0, 24], lean: 8, w: 110 }), f(8, kneelP(w)), f(16, { ...kneelP(w), hx: 0.5 }), f(2, { ...kneelP(w), hip: [-2, 16], lean: 0, bolt: 0, drawn: 0, span: 2 }, { ev: 'fire', pt: 'tip' }), f(10, { ...kneelP(w), hip: [-1.5, 16], bolt: 0, drawn: 0 }), f(6, { ...kneelP(90), bolt: 0, drawn: 0, w: 60 })] });
  // spanning: the bow's nose to the floor, the goat's-foot lever hauled back twice, a bolt laid in
  const span = { loop: false, frames: [
    f(8, { ...base, hip: [0, 24], lean: 24, curl: 8, an: [40, 20], w: 12, both: 6, bolt: 0, drawn: 0 }),
    f(10, { ...base, hip: [-1, 23], lean: 30, curl: 10, an: [10, 60], w: 4, both: 6, af: [60, 40], afT: undefined, bolt: 0, drawn: 0, ht: 10 }),
    f(10, { ...base, hip: [-1, 23.5], lean: 26, curl: 8, an: [-30, 80], w: 4, both: 6, bolt: 0, drawn: 1, ht: 8 }),
    f(8, { ...base, hip: [-1, 23], lean: 30, curl: 10, an: [10, 60], w: 4, both: 6, bolt: 0, drawn: 1, ht: 10 }),
    f(10, { ...base, hip: [0, 25], lean: 12, an: [30, 60], w: 100, both: 9, bolt: 1, drawn: 1 }),
  ] };
  span.frames.forEach((fr) => { if (fr.p.afT === undefined) delete fr.p.afT; });
  const pt = (g, p) => add(g.armN.hand, dir(p.w), 22);
  KINDS.crossbowman.look.tip = pt;
  return { idle: idleOf(base), walk: wk, aim0: aim(90), aim1: aim(112), aim2: aim(134), span, hurt: hurt(base), death: collapse({ ...base, both: undefined, an: [40, 30] }, { heap: { w: 90, bolt: 0 } }) };
});

// ---- the Hollow Champion: black steel winged helm, a torn wine cloak, an estoc; the oath-light pours from every joint.
// He duels: steps back out of reach, then lunges the length of a room; leaps on a man above him; and the first time
// he falls, the plates drag themselves back together
const cloak = (L, g, T, p) => { const a = g.at(17, -4), sw = p.sway || 0, n = 6, pts = [a]; let q = a; for (let i = 0; i < n; i++) { q = add(q, dir(-(8 + i * (3 + sw * 1.6) + sw * 4)), 5.4); pts.push([q[0], Math.min(q[1], -1)]); } ribbon(L, pts.map(T), [6, 9, 11, 12, 13, 13, 12], (s, u, x, y) => { if (u > 26 && hash(x >> 1, 13) * 8 > 34 - u) return 0; if (hash(x >> 2, y >> 2, 4) > 0.86 && u > 10) return 0; return s < -0.45 ? FG.wine[0] : FG.wine[clamp(1 + Math.round(Math.sin(u * 0.35 + s * 3 + sw) * 0.9 + 0.5), 0, 3)]; }, { flat: true }); };
def('hollowchamp', { M: BK, L: FG.wine, tabard: null, glow: true, helm: HELM.winged(BK), pauldron: 'tall', wN: 'estoc', cape: cloak }, (lk) => {
  const base = { ...STAND, hip: [0, 27], lean: 6, an: [40, 40], w: 104, af: [-30, 60], fn: [7, 0, 0], ff: [-7, 0, 0] };
  const wk = walk({ ...base, lean: 8 }, { n: 8, stride: 18, lift: 3, bob: 0.8, dur: 6, fx: (ph) => ({ w: 104 + syc(ph) * 4, sway: syc(ph) * 2 + 1 }) });
  const back = { loop: false, frames: [f(4, { ...base, hip: [-2, 25], lean: 2, fn: [6, 0, 0], ff: [-8, 0, 20], sway: 2 }), f(6, { ...base, hip: [-4, 32], lean: -4, fn: [4, 6, 20], ff: [-6, 4, 20], sway: 5, air: 1 }, { adv: -6 }), f(6, { ...base, hip: [-4, 31], lean: -2, fn: [3, 4, 10], ff: [-7, 2, 20], sway: 4, air: 1 }, { adv: -6 }), f(6, { ...base, hip: [-1, 24], lean: 10, fn: [7, 0, 0], ff: [-8, 0, 0], sway: -1 }, { adv: -2, ev: 'land' })] };
  // the lunge: sinks back over the far leg, the point drawn back by the ear, then the whole length of him behind it
  const lunge = { loop: false, frames: [
    f(6, { ...base, hip: [-3, 25], lean: -2, an: [100, 90], w: 96, af: [-60, 40], fn: [7, 0, 0], ff: [-9, 0, 20], sway: 2 }),
    f(14, { ...base, hip: [-5, 23], lean: -6, curl: -4, an: [110, 110], w: 94, af: [-80, 20], fn: [7, 0, 0], ff: [-11, 0, 20], ht: -6, sway: 3 }),
    f(3, { ...base, hip: [6, 23], lean: 24, curl: 4, an: [86, 4], w: 90, af: [-110, 0], fn: [18, 0, 0], ff: [-8, 0, 30], sway: -4 }, { adv: 14, hit: true, sm: 5 }),
    f(3, { ...base, hip: [10, 21], lean: 30, curl: 4, an: [88, 0], w: 90, af: [-120, 0], fn: [20, 0, 0], ff: [-10, 0, 40], sway: -5 }, { adv: 12, hit: true, sm: 4 }),
    f(10, { ...base, hip: [10, 21], lean: 30, curl: 4, an: [88, 0], w: 90, af: [-120, 0], fn: [20, 0, 0], ff: [-10, 0, 40], sway: -3 }, { hit: true }),
    f(10, { ...base, hip: [4, 24], lean: 14, an: [60, 30], w: 96, af: [-40, 50], fn: [12, 0, 0], ff: [-6, 0, 0], sway: -1 }, { adv: 4 }),
    f(8, { ...base }),
  ] };
  // the leap: a crouch, up, the estoc brought over in the air, and down
  const leap = { loop: false, frames: [
    f(8, { ...base, hip: [-1, 20], lean: 16, curl: 8, an: [150, 40], w: 200, fn: [8, 0, 0], ff: [-8, 0, 0], sway: 2 }),
    f(5, { ...base, hip: [0, 34], lean: 2, an: [176, 20], w: 220, fn: [6, 2, 20], ff: [-6, 6, 30], sway: 4, air: 1 }, { ev: 'jump' }),
    f(30, { ...base, hip: [0, 32], lean: -6, curl: -6, an: [178, 30], w: 236, fn: [7, 10, 10], ff: [-4, 6, 30], sway: 5, ht: -8, air: 1 }, { ev: 'air' }),
    f(3, { ...base, hip: [2, 32], lean: 16, an: [120, -10], w: 130, fn: [8, 8, 0], ff: [-6, 4, 20], sway: -3, air: 1 }, { sm: 6, hit: true }),
    f(30, { ...base, hip: [3, 30], lean: 24, curl: 6, an: [70, -6], w: 60, fn: [9, 6, 0], ff: [-6, 4, 20], sway: -4, air: 1 }, { hit: true, ev: 'fall' }),
    f(12, { ...base, hip: [3, 18], lean: 26, curl: 10, an: [60, 0], w: 50, fn: [10, 0, 0], ff: [-8, 0, 0, 1], sway: -2 }, { ev: 'land' }),
    f(8, base),
  ] };
  const death = collapse({ ...base, an: [40, 30] }, { heap: { w: 94, sway: 0 } });
  const reform = { loop: false, frames: [...death.frames.slice(3, 11).reverse().map((fr) => ({ ...fr, dur: Math.max(4, Math.round(fr.dur * 0.6)), ev: undefined })), f(10, { ...base, ht: -10, sway: 3 }), f(6, base)] };
  reform.frames[0] = { ...reform.frames[0], dur: 20 };
  return { idle: idleOf(base, { d: 12 }), walk: wk, back, lunge, leap, hurt: hurt(base), death, reform };
});

// ---- the Headsman: a black hood with the oath-light in its eye holes, leather over black mail, the great bearded axe.
// One chop, from high over his head, so hard it bites into the floor and he must wrench it free
const leather = (B, M) => (t, s, v) => { if (t < 2) return FG.hide[1]; const belt = B.T * 0.62; if (t > belt && t < belt + 2.4) return s > 0.3 && s < 0.6 ? GD[3] : LE[s < -0.3 ? 1 : 3]; if (Math.abs(s - 0.05 - t * 0.02) < 0.14 && t < belt) return LE[2]; if (t > belt + 2.4) return tone(BK, v * 0.8 + 0.05); return tone(FG.hide, v * 0.85 + 0.1); };
def('executioner', { M: BK, helm: HELM.hood(FG.black), tabard: null, pauldron: 'none', wN: 'headaxe', B: { tw: [12.4, 11.6, 14.4, 14.6] }, torso: leather,
  arm: (B, M) => ({ upper: metal(BK, { bias: -1 }), fore: flat(FG.hide, 3), upperF: metal(BK, { bias: -2 }), foreF: flat(FG.hide, 2), hand: ['mitt', FG.hide] }),
  leg: (B, M) => ({ thigh: flat(FG.hide, 2), shin: flat(LE, 3), thighF: flat(FG.hide, 1), shinF: flat(LE, 2), foot: ['boot', LE, LE.slice(0, -1)] }),
  skirt: (L, g, T, p) => { const a = g.at(3, 1), b = add(a, [-(p.sway || 0) * 0.7, 12]); ribbon(L, [T(a), T(b)], [13, 14.6], (s, u, x) => (u > 10.5 && hash(x >> 1, 3) > 0.5 ? 0 : s < -0.5 ? FG.hide[0] : tone(FG.hide, 0.45 + s * 0.25)), { flat: true }); } }, (lk) => {
  const base = { ...STAND, hip: [0, 28], an: [150, -60], w: 214, both: 10, lean: 4 };
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 16, lift: 3, bob: 1.2, dur: 8, fx: (ph) => ({ w: 214 + syc(ph) * 3, sway: syc(ph) * 2 }) });
  const chop = { loop: false, frames: [
    f(8, { ...base, an: [170, -10], w: 190, both: -12, hip: [-1, 28.5], lean: -2 }),
    f(20, { ...base, hip: [-3, 28], lean: -12, curl: -8, an: [176, 4], w: 214, both: -12, fn: [6, 0, 0], ff: [-7, 0, 16], ht: -14, sway: 3 }),
    f(3, { ...base, hip: [2, 26], lean: 12, an: [150, -30], w: 150, both: -12, fn: [9, 0, 0], ff: [-6, 0, 20], sway: -1 }, { sm: 7, hit: true }),
    f(3, { ...base, hip: [4, 21], lean: 30, curl: 12, an: [80, -10], w: 70, both: -12, fn: [11, 0, 0], ff: [-8, 0, 22], sway: -3, ht: 10 }, { sm: 7, hit: true, ev: 'bite' }),
  ] };
  const stuck = { hip: [4, 21], lean: 30, curl: 12, an: [80, -10], w: 70, both: -12, fn: [11, 0, 0], ff: [-8, 0, 22] };
  const wrench = { loop: false, frames: [
    f(16, { ...base, ...stuck, ht: 14 }), f(10, { ...base, ...stuck, hip: [0, 23], lean: 6, curl: 2, an: [100, 10], w: 64, ht: -6, sway: 2 }), f(8, { ...base, ...stuck, hip: [-1, 23.5], lean: 0, curl: -2, an: [104, 14], w: 62, ht: -10, sway: 3 }),
    f(10, { ...base, ...stuck, hip: [0, 23], lean: 6, curl: 2, an: [100, 10], w: 64, ht: -6, sway: 2 }), f(4, { ...base, hip: [-2, 27], lean: -8, an: [150, 0], w: 160, both: -12, fn: [8, 0, 0], ff: [-6, 0, 0], sway: 4 }, { ev: 'free' }), f(12, { ...base, hip: [-1, 27.5] }),
  ] };
  return { idle: idleOf(base, { d: 16 }), walk: wk, chop, wrench, hurt: hurt(base), death: collapse({ ...base, both: undefined, an: [50, 20], w: 96 }, { heap: { w: 92 } }) };
});

// ---- Banner Knight: a gilt circlet on his helm and the castle's bell on his banner; while it flies over the garrison,
// every knight near him strikes harder. Raises it to rally them; jabs with its finial
def('bannerknight', { M: S, L: FG.wine, tabard: 'full', device: true, helm: HELM.coronet(S, FG.plume), pauldron: 'round', wN: 'banner', wF: null }, (lk) => {
  const base = { ...STAND, an: [10, 70], w: 184, lean: 2, flag: 0 };
  const wk = walk({ ...base, lean: 4 }, { n: 8, stride: 16, lift: 4, bob: 1, dur: 7, fx: (ph) => ({ w: 184 - syc(ph) * 3, flag: ph * 4, sway: syc(ph) * 2 }) });
  const idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(9, { ...base, hip: [0, 28 - (i % 3 === 1 ? 0.4 : 0)], flag: i * (4 / 6), sway: i % 2 ? 1 : 0 })) };
  const rally = { loop: false, frames: [
    f(8, { ...base, an: [90, 40], w: 176, flag: 1 }), f(6, { ...base, hip: [0, 29], lean: -6, curl: -4, an: [164, -10], w: 180, flag: 2, ht: -10 }),
    ...[3, 4, 5, 6, 7, 8].map((i) => f(6, { ...base, hip: [0, 29], lean: -6, curl: -4, an: [166 + (i % 2) * 6, -8], w: 180 + (i % 2 ? 14 : -14), flag: i, ht: -12 }, i === 4 ? { ev: 'rally' } : {})),
    f(10, { ...base, flag: 9 }),
  ] };
  const jab = { loop: false, frames: [
    f(8, { ...base, an: [30, 80], w: 110, hip: [-2, 27], flag: 1 }), f(8, { ...base, an: [0, 100], w: 104, hip: [-4, 26], lean: -4, ff: [-7, 0, 16], flag: 2 }),
    f(3, { ...base, hip: [3, 26], lean: 14, an: [80, 0], w: 94, fn: [10, 0, 0], ff: [-5, 0, 20], flag: 3 }, { adv: 3, hit: true, sm: 4 }),
    f(10, { ...base, hip: [3, 26], lean: 14, an: [84, 0], w: 94, fn: [10, 0, 0], ff: [-5, 0, 20], flag: 4 }, { hit: true }),
    f(10, { ...base, flag: 5 }),
  ] };
  return { idle, walk: wk, rally, jab, hurt: hurt(base), death: collapse({ ...base, an: [30, 30], w: 120 }, { heap: { w: 96 } }) };
});

// ---- Bell Warden: armour cast in bell-bronze, a helm like the castle's bell, a maul whose head is a little bell.
// Strikes the floor with it and the toll goes out along the ground in rings
def('bellwarden', { M: FG.burnish, L: FG.wine, tabard: 'skirt', helm: HELM.bell(FG.burnish), pauldron: 'round', wN: 'bellmaul', scale: 1.1 }, (lk) => {
  const k = 1.1, base = sc({ ...STAND, an: [20, 40], w: 160, lean: 3 }, k);
  const wk = walk({ ...base, lean: 5 }, { n: 8, stride: 16, lift: 3, bob: 1.2, dur: 8, fx: (ph) => ({ w: 160 + syc(ph) * 5, sway: syc(ph) * 2 }) });
  const toll = { loop: false, frames: [
    f(8, { ...base, an: [130, 20], w: 196, both: -8, hip: [-1, 30.5] }),
    f(16, { ...base, hip: [-2, 30], lean: -8, curl: -6, an: [174, 10], w: 214, both: -8, ht: -10, sway: 2 }),
    f(3, { ...base, hip: [2, 28], lean: 12, an: [130, -20], w: 140, both: -8, fn: [8, 0, 0], ff: [-6, 0, 20], sway: -1 }, { sm: 6 }),
    f(4, { ...base, hip: [4, 24], lean: 28, curl: 10, an: [76, -14], w: 60, both: -8, fn: [10, 0, 0], ff: [-7, 0, 22], sway: -3, ht: 8 }, { sm: 6, ev: 'toll', pt: 'tip', hit: true }),
    f(16, { ...base, hip: [4, 24.4], lean: 26, curl: 10, an: [76, -14], w: 60, both: -8, fn: [10, 0, 0], ff: [-7, 0, 22], sway: -2, ht: 6 }),
    f(10, { ...base, hip: [2, 28], lean: 10, an: [60, 30], w: 120, fn: [8, 0, 0] }),
    f(8, base),
  ] };
  lk.tip = (g, p) => add(g.armN.hand, dir(p.w), 25);
  return { idle: idleOf(base, { d: 16 }), walk: wk, toll, hurt: hurt(base), death: collapse({ ...base, an: [40, 30] }, { k, heap: { w: 96 } }) };
});

// ---- Squire: a boy's harness too big for him, a nasal helm, a short sword and a buckler; darts in, stabs, darts out
def('squire', { M: S, L: FG.moss, tabard: 'full', scale: 0.84, helm: HELM.nasal(S), mailSkirt: S, pauldron: 'round', wN: 'shortsword', wF: 'buckler', hand: 'fist' }, (lk) => {
  const k = 0.84, base = sc({ ...STAND, an: [40, 40], w: 100, af: [50, 40], wfFront: 1, lean: 8 }, k);
  const idle = { loop: true, frames: [f(8, base), f(8, { ...base, hip: [0, base.hip[1] - 1], ht: 3 }), f(8, base), f(8, { ...base, hip: [0, base.hip[1] - 1], ht: -3 })] };
  const run = walk({ ...base, lean: 14 }, { n: 6, stride: 24, lift: 5, bob: 1.5, dur: 4, sink: 1, fx: (ph) => ({ an: [40 + cyc(ph) * 20, 50], af: [50 - cyc(ph) * 20, 40], sway: syc(ph) * 3 }) });
  const stab = { loop: false, frames: [
    f(6, { ...base, hip: [-2, 21], lean: 4, an: [-10, 90], w: 96, fn: [6, 0, 0], ff: [-6, 0, 16] }),
    f(3, { ...base, hip: [5, 20], lean: 22, an: [80, 6], w: 90, fn: [12, 0, 0], ff: [-4, 0, 30] }, { adv: 8, hit: true, sm: 4 }),
    f(10, { ...base, hip: [5, 20.5], lean: 20, an: [84, 4], w: 92, fn: [12, 0, 0], ff: [-4, 0, 30] }, { hit: true }),
    f(8, { ...base }, { adv: -2 }),
  ] };
  const hop = { loop: false, frames: [f(4, { ...base, hip: [-1, 18], lean: 0, fn: [5, 0, 0], ff: [-5, 0, 0] }), f(8, { ...base, hip: [-2, 30], lean: -6, fn: [3, 8, 20], ff: [-6, 6, 20], air: 1 }, { adv: -12 }), f(8, { ...base, hip: [-1, 26], lean: -2, fn: [4, 3, 10], ff: [-5, 2, 10], air: 1 }, { adv: -8 }), f(6, { ...base, hip: [0, 19], fn: [5, 0, 0], ff: [-5, 0, 0] }, { ev: 'land' })] };
  return { idle, walk: run, stab, hop, hurt: hurt(base), death: collapse({ ...base, wfFront: 0 }, { k, hy: 4.6 }) };
});

// ---- Hammer Knight: broad, horned, black steel; the war hammer comes down on the flags and a shock runs along the floor
def('hammerknight', { M: BK, L: FG.moss, tabard: 'skirt', helm: HELM.horned(BK, FG.porcelain.slice(1)), pauldron: 'great', wN: 'warhammer', scale: 1.15, B: { tw: [14, 13.4, 16.8, 17.4] } }, (lk) => {
  const k = 1.15, base = sc({ ...STAND, an: [40, 30], w: 176, both: -12, lean: 4, fn: [5, 0, 0], ff: [-5, 0, 0] }, k);
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 16, lift: 3, bob: 1.4, dur: [9, 8, 7, 8], fx: (ph) => ({ w: 176 + syc(ph) * 4, sway: syc(ph) * 2 }) });
  const pound = { loop: false, frames: [
    f(8, { ...base, an: [150, 20], w: 200, hip: [-1, 32] }),
    f(20, { ...base, hip: [-3, 32.5], lean: -12, curl: -8, an: [176, 4], w: 226, fn: [6, 0, 0], ff: [-7, 0, 16], ht: -14, sway: 3 }),
    f(3, { ...base, hip: [2, 30], lean: 12, an: [150, -30], w: 150, fn: [9, 0, 0], ff: [-6, 0, 20], sway: -1 }, { sm: 7, hit: true }),
    f(4, { ...base, hip: [4, 24], lean: 30, curl: 12, an: [80, -10], w: 60, fn: [11, 0, 0], ff: [-8, 0, 22], sway: -3, ht: 10 }, { sm: 7, hit: true, ev: 'quake', pt: 'tip' }),
    f(18, { ...base, hip: [4, 24.5], lean: 28, curl: 12, an: [80, -10], w: 60, fn: [11, 0, 0], ff: [-8, 0, 22], sway: -2, ht: 8 }),
    f(12, { ...base, hip: [2, 30], lean: 10, an: [80, 20], w: 140, fn: [8, 0, 0] }),
    f(8, base),
  ] };
  lk.tip = (g, p) => add(g.armN.hand, dir(p.w), 34);
  return { idle: idleOf(base, { d: 17 }), walk: wk, pound, hurt: { loop: false, frames: [f(4, { ...base, lean: -2, ht: -10, sway: 2 }), f(8, { ...base, lean: 2, ht: 3 })] }, death: collapse({ ...base, both: undefined, an: [40, 30] }, { k, hy: 6.5, heap: { w: 96 } }) };
});

// ---- Javelineer: a crested cap, moss livery, a quiver of javelins on his back; throws them in long arcs, prods if close
const quiver = (F, c) => F.part((L) => { const a = c.T(c.g.at(c.B.T * 0.85, -4)), u = dir(-160); for (let i = 0; i < 3; i++) { const q = add(a, [i * 1.6 - 1.6, 0]); haft(L, q, u, 2, 12, 1.4, WD, { i: 4 }); const t = add(q, u, -3); L.rect(R(t[0]), R(t[1]) - 2, 2, 3, S[4]); } ribbon(L, [add(a, u, 1), add(a, u, 10)], [4.4, 4], (s) => LE[s > 0 ? 4 : 2], { flat: true }); });
def('javelineer', { M: S, L: FG.moss, tabard: 'full', helm: HELM.crest(S, FG.plume), pauldron: 'round', wN: 'javelin', back: quiver }, (lk) => {
  const base = { ...STAND, an: [16, 40], w: 150 };
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 20, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ an: [16 - cyc(ph) * 12, 40], w: 150 - cyc(ph) * 8, af: [-6 + cyc(ph) * 12, 28], sway: syc(ph) * 2 }) });
  const thr = { loop: false, frames: [
    f(6, { ...base, an: [120, 60], w: 100, af: [40, 30], lean: 0 }),
    f(14, { ...base, hip: [-3, 27], lean: -10, curl: -6, an: [-120, 130], w: 104, af: [80, 10], fn: [7, 0, 0], ff: [-8, 0, 16], ht: -10, sway: 2 }),
    f(3, { ...base, hip: [2, 27], lean: 12, curl: 4, an: [160, -40], w: 112, af: [-20, 20], fn: [9, 0, 0], ff: [-5, 0, 24], sway: -2 }, { sm: 4 }),
    f(4, { ...base, hip: [3, 26], lean: 18, an: [120, -10], wn: null, hn: 'open', af: [-40, 30], fn: [9, 0, 0], ff: [-5, 0, 26], sway: -3 }, { ev: 'throw', pt: 'hand' }),
    f(12, { ...base, hip: [2, 27], lean: 10, an: [60, 20], wn: null, hn: 'open', fn: [8, 0, 0], ff: [-5, 0, 0], sway: -1 }),
    f(8, { ...base, an: [-30, 60], w: 210, lean: 4 }), f(6, base),
  ] };
  const poke = { loop: false, frames: [f(6, { ...base, an: [10, 90], w: 96, hip: [-2, 27] }), f(3, { ...base, an: [80, 4], w: 90, hip: [3, 26], lean: 12, fn: [9, 0, 0], ff: [-5, 0, 20] }, { hit: true, adv: 3, sm: 3 }), f(10, { ...base, an: [84, 4], w: 92, hip: [3, 26], lean: 12, fn: [9, 0, 0], ff: [-5, 0, 20] }, { hit: true }), f(8, base)] };
  return { idle: idleOf(base), walk: wk, throw: thr, poke, hurt: hurt(base), death: collapse(base, { heap: { w: 96 } }) };
});

// ------------------------------------------------------------------------------------------------ missiles
// drawn afresh at every angle, never turned as a bitmap
const axeSpin = angles(8, (L, c, u) => { const n = perp(u), h = add(c, u, -6); haft(L, h, u, 0, 12, 2, WD, { i: 4 }); axeHead(L, add(h, u, 11), u, n, { size: 1.05 }); }, 36);
const bolt = angles(16, (L, c, u) => { const n = perp(u), a = add(c, u, -6), b = add(c, u, 6); ribbon(L, [a, b], [1.4, 1.4], () => WD[4], { flat: true }); L.line(b[0], b[1], b[0] + u[0] * 2, b[1] + u[1] * 2, S[5]); for (const s of [-1, 1]) L.line(a[0] + n[0] * s, a[1] + n[1] * s, a[0] + n[0] * s * 0.4 + u[0] * 2, a[1] + n[1] * s * 0.4 + u[1] * 2, FG.linen[3]); }, 24);
const jav = angles(16, (L, c, u) => { const n = perp(u), h = add(c, u, -4); haft(L, h, u, 8, 9, 1.6, WD, { i: 4 }); const t = add(h, u, 9); L.poly([add(t, n, 1.6), add(t, u, 6), add(t, n, -1.6), add(t, u, -1)], (x, y) => S[(x + y) % 3 ? 5 : 3]); }, 40);
// the shock along the floor: a ridge of broken flags thrown up and falling back
const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
// the toll: rings of bronze sound going out, broken where they fade
const toll = frames(5, (L, c, i) => { const r = 6 + i * 7; for (let a = 0; a < 360; a += 2) { const rr = (a * Math.PI) / 180, x = c[0] + Math.cos(rr) * r, y = c[1] + Math.sin(rr) * r * 0.62; if (y > c[1] + 2) continue; if (i > 2 && hash(a >> 3, i) < (i - 2) * 0.3) continue; L.rect(R(x), R(y), 2, 1, i < 2 ? ENV.bronze[6] : ENV.bronze[5]); } }, 80, { oy: 60, outline: true });

export function bake() {
  return bakeFamily('kn', KINDS, new Atlas(1024), { shots: { axe: axeSpin, bolt, jav, quake, toll } });
}
if (process.argv[1] && process.argv[1].endsWith('knights.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_knights${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
