// People (and things made like people) on the garrison's rig: the household's servants and dolls, the coven's casters.
// person(cfg) builds a look for figure() (tools/art/foes/_garrison.mjs) out of cloth instead of plate; the anim helpers
// below give every kind the same grammar of standing, flinching and falling. Skipped by the pack baker (leading _).
import { FG, ENV, HERO, clamp, lerp, hash, ribbon, dir, add, mid, unit, R, tone, lit, round, flat, seg, dot, inE, inPoly, f, VOID, paintHead, Frame, Img, dissolve, figure } from './_garrison.mjs';

const mt = (M, v) => M[clamp(Math.floor(clamp(v) * (M.length - 0.6)), 0, M.length - 1)];
export const cloth = (M, o = {}) => (s, u, x, y, nx, ny) => tone(M, lit(s, nx, ny) * (o.k ?? 0.9) + (o.bias ?? 0.05));

// ------------------------------------------------------------------------------------------------ the body
// cfg: k (scale), coat (torso ramp), shirt (the front strip), vest, apron, belt, sleeve, skin (hands and face), glove,
// legs (trouser ramp), foot [style, ramp], dress { R, ... } (a robe to the floor), tails (coat tails ramp), head (paint)
export function person(cfg) {
  const k = cfg.k || 1, B = {
    T: 17 * k, UA: 8.6 * k, FA: 8.2 * k, TH: 12.6 * k, SH: 12.2 * k, ANK: 3, neck: 2.4 * k,
    tw: [9.4 * k, 8.2 * k, 10.4 * k, 11 * k], aw: [4.2 * k, 3.6 * k, 3.6 * k, 3.2 * k], lw: [5.6 * k, 4.8 * k, 4.2 * k, 3.6 * k], shD: 1.6 * k, shN: -1.2 * k, shF: 2 * k, tv: 0.6 * k, ...(cfg.B || {}),
  };
  const Co = cfg.coat, belt = B.T * 0.62, sz = Math.max(150, Math.round(190 * k));
  const look = {
    B, frame: cfg.frame || [sz + 60, Math.round(sz * 0.9), (sz + 60) >> 1, Math.round(sz * 0.9) - 30],
    torso: cfg.torso || function (t, s, v) {
      if (cfg.collar && t < 2.2 * k) return cfg.collar[s > 0 ? 3 : 2];
      if (cfg.belt && t > belt && t < belt + 2) return s > 0.2 && s < 0.5 ? ENV.gold[4] : cfg.belt[s < -0.3 ? 1 : 2];
      if (cfg.apron && s > -0.1 && t > (cfg.apronFrom ?? 3) * k) return tone(cfg.apron, v * 0.7 + 0.3);
      if (cfg.shirt && s > 0.15 && s < 0.62 && t < (cfg.shirtTo ?? 9) * k) return cfg.shirt[t < 1.2 ? 2 : Math.abs(s - 0.4) < 0.08 && t > 2 ? 1 : 3];
      if (cfg.vest && s > -0.2 && t < belt + 1) return (cfg.buttons && Math.abs(s - 0.55) < 0.09 && (t | 0) % 3 === 1) ? ENV.gold[4] : tone(cfg.vest, v * 0.85 + 0.1);
      if (cfg.buttons && !cfg.vest && Math.abs(s - 0.5) < 0.09 && (t | 0) % 3 === 1 && t < B.T) return ENV.gold[4];
      return mt(Co, v * 0.9 + 0.05);
    },
    arm: {
      upper: cloth(cfg.sleeve || Co), fore: cloth(cfg.sleeve || Co), upperF: cloth(cfg.sleeve || Co, { bias: -0.2 }), foreF: cloth(cfg.sleeve || Co, { bias: -0.2 }),
      hand: [cfg.hand || 'open', cfg.glove || cfg.skin, 0.8], cuff: cfg.cuff ? (L, a, b, far) => { const q = add(b, unit(a, b), -1.2); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, cfg.cuff[far ? 2 : 3]); } : null,
    },
    leg: { thigh: cloth(cfg.legs || Co), shin: cloth(cfg.shins || cfg.legs || Co), thighF: cloth(cfg.legs || Co, { bias: -0.2 }), shinF: cloth(cfg.shins || cfg.legs || Co, { bias: -0.2 }), foot: cfg.foot || ['shoe', HERO.leather.slice(0, 4), HERO.leather.slice(0, 3)] },
    skirt: cfg.skirt || (cfg.tails ? (L, g, T, p) => {   // coat tails, swinging behind
      const sw = p.sway || 0, a = g.at(1, -2.4 * k), b = [a[0] - 3 * k - sw, a[1] + 15 * k];
      ribbon(L, [T(a), T(mid(a, b)), T(b)], [B.tw[0] * 0.5, B.tw[0] * 0.5, B.tw[0] * 0.36], (s) => cfg.tails[s < -0.3 ? 0 : s > 0.4 ? 2 : 1], { flat: true });
    } : null),
    robe: cfg.dress || null,
    head: { paint: cfg.head, neck: 1.4 * k, tilt: 0.3 },
    neckSh: cfg.neck === false ? null : round(cfg.skin),
    weapons: cfg.weapons || {}, wN: cfg.wN, wF: cfg.wF,
    back: cfg.back, mid: cfg.mid, mid0: cfg.mid0, chest: cfg.chest, front: cfg.front, cape: cfg.cape, reach: cfg.reach, tip: cfg.tip, headOver: cfg.headOver,
  };
  return look;
}

// ------------------------------------------------------------------------------------------------ heads
// head space: x forward, y down, origin the top of the neck; the skull's centre about (0.8, -6.2), 4.6 x 5.4 at k 1.
// head(o): the skull lit by the one light, a nose, an eye, an ear; o.hair (ramp) and o.cut ('crop' | 'bun' | 'wig' | 'long'
// | 'bob' | 'none'), o.eye ('dot' | 'button' | 'glow' + o.eyeC | 'none' | 'slit'), o.over(x, y, S) painted first (hats,
// masks), o.mouth, o.cheek (porcelain blush), o.crack
export function head(o) {
  const k = o.k || 1, Sk = o.skin, Hr = o.hair, cx = 0.8 * k, cy = -6.2 * k, rx = 4.6 * k, ry = 5.4 * k;
  return (x, y, S, p, hk) => {
    if (o.over) { const c = o.over(x, y, S, p, hk); if (c) return c; if (c === null) return 0; }
    const inH = inE(x, y, cx, cy, rx, ry) || (inE(x, y, cx + 2.4 * k, cy + 3.2 * k, 2.6 * k, 2.4 * k) && o.jaw !== false), nose = o.nose !== false && inE(x, y, cx + rx - 0.2, cy + 1 * k, 1.3, 1.1);
    if (Hr && o.cut !== 'none') {
      const top = y < cy - ry * 0.35 + (x < cx ? 0 : (x - cx) * 0.36), back = x < cx - rx * 0.3 && y < cy + ry * (o.cut === 'long' || o.cut === 'bob' ? 0.9 : 0.4);
      if (o.cut === 'bun' && inE(x, y, cx - rx * 0.95, cy - ry * 0.75, 2.2 * k, 2 * k)) return S(Hr, x, y, cx - rx, cy - ry, 2.4, 2.2, 0.05);
      if (o.cut === 'wig' && (inE(x, y, cx - 0.6, cy - 0.6, rx + 1.2, ry + 0.6) && (top || x < cx - 0.5)) ) return (((x + y * 0.4) * 0.8 | 0) & 1) ? S(Hr, x, y, cx, cy - 2, rx + 1, ry, 0.12) : S(Hr, x, y, cx, cy - 2, rx + 1, ry, -0.04);
      if (o.cut === 'wig' && inE(x, y, cx - rx * 0.6, cy + ry * 0.7, 1.8, 1.8)) return S(Hr, x, y, cx - rx * 0.6, cy + ry * 0.7, 2, 2, 0);
      if (o.cut === 'long' && x < cx - 1 && y > cy && y < cy + ry * 1.7 && x > cx - rx - 1.4) return S(Hr, x, y, cx - 2, cy + 3, 3, 6, -0.05);
      if (o.cut === 'bob' && inE(x, y, cx - 0.8, cy, rx + 1, ry + 0.4) && (top || (x < cx + 0.6 && y < cy + ry * 0.75))) return S(Hr, x, y, cx, cy - 1, rx + 1, ry, 0.02);
      if (inH && (top || back)) return S(Hr, x, y, cx, cy - 1, rx, ry, 0.04);
    }
    if (!inH && !nose) return 0;
    const ex = cx + rx * 0.58, ey = cy - 0.4 * k;
    if (o.eye !== 'none') {
      if (o.eye === 'glow' && Math.abs(x - ex) < 1 && Math.abs(y - ey) < 0.7) return o.eyeC[o.eyeC.length - 1];
      if (o.eye === 'button' && inE(x, y, ex - 0.2, ey, 1.2, 1.2)) return o.eyeC ? o.eyeC[1] : VOID;
      if (o.eye === 'slit' && Math.abs(y - ey) < 0.5 && x > ex - 1.4 && x < ex + 1) return VOID;
      if ((o.eye || 'dot') === 'dot' && Math.abs(x - ex) < 0.6 && y > ey - 0.9 && y < ey + 0.7) return VOID;
    }
    if (o.crack && Math.abs((x - cx) * 0.6 + (y - cy) - 0.8 + Math.sin(x * 1.7) * 0.6) < 0.35 && x > cx - 1 && y < cy + 2) return Sk[1];
    if (o.cheek && inE(x, y, ex - 0.6, ey + 2.4, 1.2, 0.8)) return o.cheek;
    if (o.mouth && Math.abs(y - (cy + 3.4 * k)) < 0.5 && x > cx + 1.6 && x < cx + rx - 0.4) return o.mouth;
    if (o.ear !== false && inE(x, y, cx - 0.6, cy + 0.4, 0.9, 1.3)) return Sk[Math.max(0, Sk.length - 4)];
    return S(Sk, x, y, cx, cy, rx, ry, o.bias ?? 0.04, !!o.shine);
  };
}

// ------------------------------------------------------------------------------------------------ the anim grammar
export const STANDF = { hip: [0, 26.5], lean: 2, curl: 1, an: [12, 30], af: [-6, 26], fn: [3.5, 0, 0], ff: [-3.5, 0, 0], w: 120 };
export const idleOf = (base, o = {}) => ({ loop: true, frames: [f(o.d ?? 14, base), f(o.d ?? 12, { ...base, hip: [base.hip[0], base.hip[1] - 0.4], sway: 1, ...(o.a || {}) }), f(o.d ?? 14, { ...base, hip: [base.hip[0], base.hip[1] - 0.7], curl: (base.curl || 0) + 1.5, ht: 4, ...(o.b || {}) }), f(o.d ?? 12, { ...base, hip: [base.hip[0], base.hip[1] - 0.3], sway: -1, ...(o.c || {}) })] });
export const hurtOf = (base, o = {}) => ({ loop: false, frames: [
  f(3, { ...base, hip: [-2, base.hip[1] - 0.5], lean: base.lean - 14, curl: -6, ht: -20, sway: 3, an: [-10, 50], af: [-30, 40], ...o.a }),
  f(6, { ...base, hip: [-3, base.hip[1] - 1.5], lean: base.lean - 8, curl: -2, ht: -8, sway: 4, ...o.b }),
  f(6, { ...base, hip: [-1, base.hip[1] - 0.5], lean: base.lean + 2, ht: 4, sway: -1, ...o.c }),
] });
// a fall: struck back, the knees go, down on the back; lies, and breaks up (o.burst: the frame events for the kind)
export function fallOf(base, o = {}) {
  const h = base.hip[1];
  const down = { ...base, hip: [-10, 5.4], lean: -84, curl: -6, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0], ht: -10, sway: 3, ...o.down };
  return { loop: false, frames: [
    f(4, { ...base, hip: [-2, h - 0.5], lean: base.lean - 16, curl: -8, ht: -24, sway: 4, an: [-20, 60], af: [-40, 50], ...o.a }),
    f(8, { ...base, hip: [-4, h - 2], lean: base.lean - 22, curl: -8, ht: -16, sway: 4, an: [-30, 40], af: [-50, 40], ff: [-7, 0, 20], ...o.b }),
    f(6, { ...base, hip: [-6, h * 0.62], lean: -36, curl: -10, ht: -10, an: [-60, 30], af: [-70, 20], fn: [6, 0, 0], ff: [-4, 0, 10], sway: 3, ...o.c }, { ev: o.ev1 }),
    f(5, { ...base, hip: [-8, Math.max(8, h * 0.3)], lean: -62, curl: -8, ht: -8, an: [120, 30], af: [150, 20], fn: [9, 2, 0], ff: [4, 4, 0], sway: 2, ...o.d }),
    f(6, down, { ev: o.ev2 ?? 'thud' }),
    f(o.lie ?? 34, { ...down, ht: -4 }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...down, ht: -4 }, { o: { dissolve: d } })),
  ] };
}
// the figure with a knocked-off part (a hat, a head) lying where the pose says: p.off = { x, y, d, paint }
export function drawWith(look, p, o = {}) {
  const F = figure(look, p, { ...o, dissolve: 0 });
  if (p.off) { const G = new Frame(F.w, F.h, F.ox, F.oy); G.part((L) => paintHead(L, [G.ox + p.off.x, G.oy - p.off.y], p.off.d, p.off.paint || ((x, y, S2) => look.head.paint(x, y, S2, {}, 'level')))); G.finish({ selout: false }); F.img.blit(G.img, 0, 0, { under: !p.offOver }); }
  if (o.mirror) { const im = Img.from(F.img); for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, im.get(2 * F.ox - x, y)); }
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  return F;
}
export const cyc = (ph) => Math.cos(ph * 6.2832), syc = (ph) => Math.sin(ph * 6.2832);
// scaled pose (for a kind drawn bigger or smaller than the harness's k 1 numbers)
export const sc = (p, k) => ({ ...p, hip: [p.hip[0] * k, p.hip[1] * k], fn: p.fn && [p.fn[0] * k, p.fn[1] * k, p.fn[2] || 0, p.fn[3]], ff: p.ff && [p.ff[0] * k, p.ff[1] * k, p.ff[2] || 0, p.ff[3]] });
