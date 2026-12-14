// Bellmourn: the storey and the stack. A storey is a plastered timber frame (or a stone wall) of bays between posts; a stack puts storeys
// on top of each other with jetties, joist ends and the shadow under an overhang. Everything is a flat front, light from the upper right.
import * as K from './_bgobj_kit.mjs';
import { boards } from './_bgobj_parts.mjs';
const { at, hash, lit, shadow, beamH, beamV, brace, plaster, ashlar, rubble, slab, win, shutters, flowerBox, opening, stoop, stoneDoor, WASH, rampOf, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Wx } = K;
const BOARDS = [Gr, 1.9];

// goods behind a shop window (dark-warm silhouettes that stand on the shelf), drawn over the lit panes
export const GOODS = {
  loaves(T, x0, y0, x1, y1) { const sy = y1 - 4; for (let x = x0 + 2; x < x1 - 4; x += 9) { const h = 5 + (hash(x, 1, 9) < 0.4 ? 1 : 0); for (let j = 0; j < h; j++) for (let i = 0; i < 8; i++) { const e = Math.hypot((i - 3.5) / 4, (j - h) / (h + 0.6)); if (e < 1) T.px(x + i, sy - h + j + 1, at(Wd, 3.3 + (j < 2 ? 0.7 : -0.2) + (i > 5 ? 0.3 : 0))); } }
    for (let x = x0; x < x1; x++) T.px(x, y1 - 3, at(Wd, 1.7)); },
  cloth(T, x0, y0, x1, y1) { const cols = [[Cp, 3], [Gl, 3.2], [Hl, 4.6], [Gr, 3], [Cp, 2]]; let k = 0; for (let x = x0 + 2; x < x1 - 4; x += 7, k++) { const [R, b] = cols[k % cols.length], top = y0 + 4 + (hash(k, 3, 4) < 0.5 ? 0 : 5); for (let y = top; y < y1 - 2; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, at(R, b + (i === 5 ? 0.6 : i === 0 ? -0.8 : 0) + ((y - top) % 5 === 4 ? -0.4 : 0))); } },
  candles(T, x0, y0, x1, y1) { for (let x = x0 + 2; x < x1 - 3; x += 6) { const h = 8 + Math.floor(hash(x, 2, 6) * 8); for (let y = y1 - 3 - h; y < y1 - 3; y++) for (let i = 0; i < 3; i++) T.px(x + i, y, at(Wx, i === 2 ? 1.8 : i === 0 ? 0.4 : 1.2)); } for (let x = x0; x < x1; x++) T.px(x, y1 - 3, at(Wd, 1.7)); },
  bottles(T, x0, y0, x1, y1) { for (let x = x0 + 2; x < x1 - 3; x += 6) { const h = 8 + Math.floor(hash(x, 3, 6) * 6), c = hash(x, 4, 5) < 0.5 ? Gl : Gr; for (let y = y1 - 3 - h; y < y1 - 3; y++) for (let i = 0; i < 4; i++) { if (y < y1 - 3 - h + 4 && (i === 0 || i === 3)) continue; T.px(x + i, y, at(c, 2 + (i === 3 ? 0.6 : i === 0 ? -0.6 : 0))); } } for (let x = x0; x < x1; x++) T.px(x, y1 - 3, at(Wd, 1.7)); },
  hams(T, x0, y0, x1, y1) { for (let x = x0 + 4; x < x1 - 4; x += 11) { for (let y = y0 + 1; y < y0 + 5; y++) T.px(x + 2, y, at(Ir, 2)); for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) { if (Math.hypot((i - 2.5) / 3, (j - 6) / 6.2) < 1) T.px(x + i, y0 + 5 + j, at(Hl, 3.6 + (i > 3 ? 0.8 : i < 1 ? -0.8 : 0))); } } },
  spools(T, x0, y0, x1, y1) { for (let x = x0 + 2; x < x1 - 5; x += 8) for (let y = y1 - 8; y < y1 - 3; y += 5) { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) T.px(x + i, y + j, at(j === 0 || j === 3 ? Wd : (hash(x, y, 3) < 0.5 ? Cp : Gl), j === 0 || j === 3 ? 3 : 3 + (i > 3 ? 0.5 : 0))); } for (let x = x0; x < x1; x++) { T.px(x, y1 - 3, at(Wd, 1.7)); T.px(x, y1 - 9, at(Wd, 1.7)); } },
  herbs(T, x0, y0, x1, y1) { for (let x = x0 + 3; x < x1 - 3; x += 8) { T.px(x, y0 + 1, at(Wd, 2)); T.px(x, y0 + 2, at(Wd, 2)); for (let j = 0; j < 9; j++) { const hw = Math.max(1, 3 - Math.floor(j / 3)); for (let i = -hw; i <= hw; i++) T.px(x + i, y0 + 3 + j, at(j % 4 === 3 ? Gr : Lf0, j % 4 === 3 ? 3.4 : 1.8 + (i > 0 ? 0.8 : 0))); } } },
};
const Lf0 = K.Lf;

// one storey. o: S (scale), ground, wash, stone ('ashlar'|'rubble'), plinth, bays[], litP (chance a window is lit), shut, boxes, braces, seed, head
// returns { x1, y0, y1, doors: [[x0, x1]], wins: [[cx, y]] }
export function storey(T, x0, y0, y1, o = {}) {
  const S = o.S ?? 1, r = (v) => Math.round(v * S), stone = !!o.stone, pw = stone ? 0 : r(7), pt = stone ? 0 : r(o.pt ?? 7), sbh = stone ? 0 : r(o.sb ?? 6), wash = o.wash || WASH.cream, sd = o.seed ?? 3;
  const bays = o.bays.map((b) => ({ ...b, w: b.w ?? r(o.bayW ?? 44) })); const tot = bays.reduce((s, b) => s + b.w, 0) + (stone ? 0 : (bays.length + 1) * pw), x1 = x0 + tot, plinth = o.plinth ? r(o.plinth) : 0;
  if (stone) { (o.stone === 'rubble' ? rubble : ashlar)(T, x0, y0, x1, y1, o.sb3 ?? 3.5, { seed: sd, bh: r(10), bw: r(22) }); for (let x = x0; x < x1; x++) { T.px(x, y0, at(St, 5.2)); } for (let y = y0; y < y1; y++) { T.px(x1 - 1, y, at(St, 4.6)); T.px(x0, y, at(St, 2.4)); } }
  else if (o.boards) boards(T, x0, y0, x1, y1, 2.2);
  else plaster(T, x0, y0, x1, y1, wash, { seed: sd, damp: o.damp ? y1 - r(30) : 0 });
  if (plinth) { ashlar(T, x0, y1 - plinth, x1, y1, 3.2, { seed: sd + 1, bh: r(8), bw: r(18) }); for (let x = x0; x < x1; x++) T.px(x, y1 - plinth, at(St, 5)); }
  const out = { x1, y0, y1, doors: [], wins: [] }; let x = x0 + pw; const sill = r(o.sill ?? (o.ground ? 40 : 38)), top = y0 + pt, bot = y1 - plinth - sbh;
  bays.forEach((b, i) => {
    const bx0 = x, bx1 = x + b.w, cx = (bx0 + bx1) / 2 | 0;
    if (b.k === 'blank') { const n = b.studs ?? 1; if (!stone) { for (let k = 1; k <= n; k++) beamV(T, bx0 + Math.round(b.w * k / (n + 1)) - 2, top, r(4), bot, 2.4);
        if (b.brace) { if (b.brace > 0) brace(T, bx0, top, bx1 - r(4), bot, r(5), 2.4); else brace(T, bx1 - r(4), top, bx0, bot, r(5), 2.4); } } }
    else if (b.k === 'win' || b.k === 'hay') {
      const ww = b.ww ?? r(26), wh = b.wh ?? r(34), wy = b.wy ?? (y1 - sill - wh), lt = b.lit ?? (hash(i + 3, y0, sd + 8) < (o.litP ?? 0.6));
      if (!stone) { /* timber surround: sill rail already beam; head under the plate */ beamH(T, bx0, wy - r(5), bx1, r(5), 2.2); beamH(T, bx0, wy + wh + r(3), bx1, r(4), 2.2); }
      win(T, cx, wy, ww, wh, { lit: lt, S, arch: b.arch, head: stone ? (o.head ?? 'stone') : undefined, sillR: St, seed: sd + i, f: S < 0.9 ? 1 : 2, cols: b.cols });
      if (b.shut) { const lw = Math.min(Math.round((ww + 2) / 2), Math.floor((b.w - ww - 2) / 2) - (stone ? 0 : 1)); if (b.shut === 'closed') shutters(T, cx, wy, ww + 4, wh, { closed: true, R: b.shR || Gr, b: b.shB ?? 1.9 }); else if (lw >= 4) shutters(T, cx, wy, 2 * lw, wh, { R: b.shR || Gr, b: b.shB ?? 1.9, lw, gap: ww + 2 }); }
      if (b.box) flowerBox(T, cx, wy + wh + 4, ww + 2, { flower: b.flower });
      out.wins.push([cx, wy]);
    } else if (b.k === 'door') {
      const oh = r(72), lt = r(10);
      if (stone) { stoneDoor(T, bx0 + (b.m ?? 8), bx1 - (b.m ?? 8), y1, { S, arch: b.arch, glow: b.glow, oh: b.oh }); }
      else { opening(T, bx0, y1 - oh, bx1, y1, { glow: b.glow }); beamH(T, bx0 - pw, y1 - oh - lt, bx1 + pw, lt, 2.5); shadow(T, bx0, y1 - oh, bx1, y1 - oh + 3, 0.8); stoop(T, bx0 - pw - r(6), bx1 + pw + r(6), y1, b.stoop ?? r(4)); }
      out.doors.push([stone ? bx0 + (b.m ?? 8) : bx0, stone ? bx1 - (b.m ?? 8) : bx1]);
    } else if (b.k === 'loft') {
      const lw = b.ww ?? r(28), lh = b.wh ?? r(34), ly = b.wy ?? (y1 - r(30) - lh), lx0 = cx - (lw >> 1);
      for (let y = ly - 3; y < ly + lh + 3; y++) for (let xx = lx0 - 3; xx < lx0 + lw + 3; xx++) T.px(xx, y, at(Wd, y === ly - 3 ? 3.4 : xx === lx0 - 3 ? 1.3 : xx === lx0 + lw + 2 ? 3.2 : 1.8));
      for (let y = ly; y < ly + lh; y++) for (let xx = lx0; xx < lx0 + lw; xx++) { const lx = xx - lx0, half = lw >> 1; let t = 2.5 + ((lx % 5 === 0) ? -0.9 : 0) + (lx > half ? 0.2 : 0); if (lx === half || lx === half - 1) t = 1.2; T.px(xx, y, at(Wd, t)); }
      for (const yy of [ly + 5, ly + lh - 8]) for (let xx = lx0; xx < lx0 + lw; xx++) { T.px(xx, yy, at(Ir, 3)); T.px(xx, yy + 1, at(Ir, 1.8)); }
      out.wins.push([cx, ly]);
    } else if (b.k === 'shop') {
      const ww = b.ww ?? Math.min(b.w - 6, r(52)), wh = b.wh ?? r(38), ssill = r(b.sill ?? 30), wy = y1 - ssill - wh;
      // stall riser: green plank dado with a rail and panels
      const ry0 = wy + wh + 3, ry1 = y1 - plinth; if (!stone) for (let y = ry0; y < ry1; y++) for (let xx = bx0; xx < bx1; xx++) { const lx = (xx - bx0) % r(12), k = Math.floor((xx - bx0) / r(12)); let t = (b.dado?.[1] ?? 1.9) + (hash(k, 2, 8) < 0.25 ? -0.4 : 0); if (lx === 0) t -= 1.1; else if (lx === r(12) - 1) t += 0.4; if (y === ry0) t = 3; else if (y === ry0 + 1) t = 1; T.px(xx, y, at(b.dado?.[0] ?? Gr, t)); }
      win(T, cx, wy, ww, wh, { lit: b.lit ?? true, S, cols: b.cols ?? 3, trans: Math.round(wh * 0.62), glow: 0.5, seed: sd + i, f: 2, head: 'timber' });
      if (b.goods) GOODS[b.goods](T, cx - ww / 2 + 2, wy + 2, cx + ww / 2 - 2, wy + wh - 2);
      { const lw = Math.min(Math.round((ww + 2) / 4), Math.floor((b.w - ww - 2) / 2) - 1); if (b.shut && lw >= 4) shutters(T, cx, wy, 2 * lw, wh, { R: b.shR || Gr, b: b.shB ?? 1.9, lw, gap: ww + 2 }); }
      out.wins.push([cx, wy]);
    }
    x = bx1 + pw;
  });
  if (!stone) {
    beamH(T, x0, y0, x1, pt, 2.4); beamH(T, x0, y1 - plinth - sbh, x1, sbh, 2.4);
    let px = x0; for (let i = 0; i <= bays.length; i++) { beamV(T, px, y0, pw, y1 - plinth, 2.4); if (i < bays.length) px += pw + bays[i].w; }
    // the shadow a proud timber throws: left of each post, under the top plate
    px = x0; for (let i = 0; i <= bays.length; i++) { if (px > x0) shadow(T, px - 2, y0 + pt, px, y1 - plinth - sbh, 1, (c) => wash.R.includes(c)); if (i < bays.length) px += pw + bays[i].w; }
    shadow(T, x0, y0 + pt, x1, y0 + pt + 3, 1, (c) => wash.R.includes(c)); shadow(T, x0, y1 - plinth - sbh - 2, x1, y1 - plinth - sbh, 1, (c) => wash.R.includes(c));
  } else { for (let xx = x0; xx < x1; xx++) { T.px(xx, y1 - 1, at(St, 1.6)); } }
  return out;
}

// stack storeys from the ground (yb) up, centred on xc. floors: [{h, jet?, ...storey options}]. Returns {x0, x1, top, doors, floors}
export function stack(T, xc, yb, floors, o = {}) {
  const S = o.S ?? 1, r = (v) => Math.round(v * S);
  // fit: every upper storey is as wide as the one below plus its jetty (the flexible bays - windows, blanks - take up the difference)
  const lay = []; let prevW = 0;
  floors.forEach((f, i) => { const bays = f.bays.map((b) => ({ ...b, w: b.w ?? r(f.bayW ?? o.bayW ?? 44) })), pw = f.stone ? 0 : r(7), nat = bays.reduce((s, b) => s + b.w, 0) + (f.stone ? 0 : (bays.length + 1) * pw);
    let tot = nat; if (i > 0 && f.fit !== false) { tot = prevW + 2 * (f.jet ?? 0); const flex = bays.filter((b) => b.k === 'win' || b.k === 'blank' || b.k === 'hay'); let d = tot - nat; if (flex.length && d !== 0) { const each = Math.trunc(d / flex.length); flex.forEach((b) => { b.w += each; }); d -= each * flex.length; for (let k = 0; d !== 0; k = (k + 1) % flex.length) { flex[k].w += Math.sign(d); d -= Math.sign(d); } tot = bays.reduce((s, b) => s + b.w, 0) + (f.stone ? 0 : (bays.length + 1) * pw); } }
    lay.push({ bays, tot }); prevW = tot; });
  let y = yb; const res = { floors: [], doors: [] };
  floors.forEach((f, i) => {
    const h = r(f.h ?? (i === 0 ? 92 : 84)), y1 = y, y0 = y - h, jet = f.jet ?? 0, { bays, tot } = lay[i], x0 = Math.round(xc - tot / 2);
    const so = { S, ground: i === 0, wash: o.wash, seed: (o.seed ?? 3) + i * 5, litP: o.litP, ...f, bays, h: undefined };
    const rs = storey(T, x0, y0, y1, so); res.floors.push({ ...rs, x0 }); if (i === 0) res.doors = rs.doors;
    if (i > 0) { const lo = res.floors[i - 1];
      if (jet > 0 || f.joists) for (let xx = lo.x0 + 4; xx < lo.x1 - 6; xx += r(14)) for (let yy = y1; yy < y1 + r(7); yy++) for (let i2 = 0; i2 < r(5); i2++) T.px(xx + i2, yy, at(Wd, 1.0 + (i2 === r(5) - 1 ? 0.8 : 0) + (yy === y1 ? -0.4 : 0)));
      shadow(T, lo.x0, y1, lo.x1, y1 + r(11), 1.4, (c) => !!rampOf(c)); }
    y = y0;
  });
  const bd = res.floors[res.floors.length - 1], b0 = res.floors[0]; res.x0 = Math.min(...res.floors.map((q) => q.x0)); res.x1 = Math.max(...res.floors.map((q) => q.x1)); res.top = y; res.bx0 = b0.x0; res.bx1 = b0.x1; res.tx0 = bd.x0; res.tx1 = bd.x1;
  return res;
}
