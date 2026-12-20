// Flags in the wind (src/flags.js) for art baked whole. A painter that bakes a flag or a banner out of doors into a
// room's layers, or into a picture of a tileset, leaves its cloth out while CLOTH.bare is set (its staff, rod or rings
// stay). The bake paints it twice, with the cloth and without, and cuts out what differs: each piece of cloth becomes a
// picture of its own, laid by the game where it was and waved there, and every other pixel stays as it was.
import { Img } from './px.mjs';
import { hangFaults } from '../../src/wave.js';

export const CLOTH = { bare: false };

// the pieces of cloth in which painting a (Img) differs from b (the same without its cloth): 8-connected pixels that
// differ, each as { x, y, img: the cloth as painted, under: what b has in its box }
function piecesOf(a, b, where) {
  const W = a.w, H = a.h, diff = new Uint8Array(W * H), out = [];
  for (let i = 0; i < W * H; i++) if (a.d[i] !== b.d[i]) diff[i] = 1;
  const seen = new Uint8Array(W * H);
  for (let i0 = 0; i0 < W * H; i0++) {
    if (!diff[i0] || seen[i0]) continue;
    const st = [i0], px = []; seen[i0] = 1; let x0 = W, y0 = H, x1 = -1, y1 = -1;
    while (st.length) { const i = st.pop(), x = i % W, y = (i / W) | 0; px.push(i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy, j = Y * W + X; if (X >= 0 && Y >= 0 && X < W && Y < H && diff[j] && !seen[j]) { seen[j] = 1; st.push(j); } } }
    if (px.length < 12) throw new Error(`a piece of cloth of ${px.length} px at ${x0},${y0}${where}: the painter changed more than its cloth`);
    // a pixel of the cloth that happens to match what is behind it is still the cloth's: every hole in the piece (what
    // its box holds that no way from the box's edge reaches without crossing the cloth) is filled from the picture as
    // painted; a notch open to the outside stays open
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, mine = new Uint8Array(bw * bh), out2 = new Uint8Array(bw * bh), st2 = [];
    for (const i of px) mine[(((i / W) | 0) - y0) * bw + (i % W) - x0] = 1;
    for (let Y = 0; Y < bh; Y++) for (let X = 0; X < bw; X++) if ((X === 0 || Y === 0 || X === bw - 1 || Y === bh - 1) && !mine[Y * bw + X] && !out2[Y * bw + X]) { out2[Y * bw + X] = 1; st2.push(Y * bw + X); }
    while (st2.length) { const j = st2.pop(), X = j % bw, Y = (j / bw) | 0; for (const [XX, YY] of [[X - 1, Y], [X + 1, Y], [X, Y - 1], [X, Y + 1]]) { const k = YY * bw + XX; if (XX >= 0 && YY >= 0 && XX < bw && YY < bh && !mine[k] && !out2[k]) { out2[k] = 1; st2.push(k); } } }
    for (let j = 0; j < bw * bh; j++) if (!mine[j] && !out2[j]) { const i = (y0 + ((j / bw) | 0)) * W + x0 + (j % bw); if (a.d[i] >>> 24 && !diff[i]) { px.push(i); seen[i] = 1; } }
    const img = new Img(x1 - x0 + 1, y1 - y0 + 1);
    for (const i of px) img.d[(((i / W) | 0) - y0) * img.w + (i % W) - x0] = a.d[i];
    // the game hangs it from its top and swings it (src/wave.js): a swing with a frame the same as the one before it, a
    // hem held or the cloth as painted twice running stops the bake
    const bad = hangFaults(img.h - 1); if (bad.length) throw new Error(`the cloth at ${x0},${y0}${where} (${img.h} rows) would swing badly: ${bad.join('; ')}`);
    out.push({ x: x0, y: y0, img, under: b.crop(x0, y0, img.w, img.h) });
  }
  return out;
}

// whether what lies under each piece covers every pixel of its cloth, so laying it over the picture takes the cloth out;
// where a cloth hangs over nothing (a pennant off a pole into the air) the picture goes in bare as well (name~b)
const covered = (pieces) => pieces.every((p) => p.img.d.every((c, i) => !(c >>> 24) || p.under.d[i] >>> 24));

// paint() -> { back, tiles, front, ... } (Img layers of one size). Hands back the painting as it always is (its flags
// in it: they hang so where they do not wave), with .cloth = [{ layer, x, y, img, under }]: every piece of cloth, on its
// layer, as painted, and what the painting has in its box without it (laid over the still cloth where it waves).
export function waved(paint) {
  CLOTH.bare = false; const A = paint();
  let B; CLOTH.bare = true; try { B = paint(); } finally { CLOTH.bare = false; }
  const cloth = [];
  for (const layer of ['back', 'tiles', 'front']) { const a = A[layer], b = B[layer]; if (a && b) for (const p of piecesOf(a, b, ' on ' + layer)) cloth.push({ layer, x: p.x, y: p.y, img: p.img, under: p.under }); }
  A.cloth = cloth;
  return A;
}

// One picture of a tileset (paint() -> Img): painted as it always is, and its pieces of cloth (name~c<i>, anchored at
// their own top left), each with what lies under it in the picture painted without them (name~u<i>): the game lays that
// over the picture where a room is out of doors and waves the cloth over it; or, where a cloth hangs over nothing, the
// whole picture without its cloth (name~b, meta.bare). meta.cloth: [x, y] from the picture's anchor to each piece's top
// left. add(name, img, meta) puts a picture in the atlas; meta.ox, meta.oy are its anchor.
function addPieces(add, name, A, B, meta, pieces) {
  if (!pieces.length) { add(name, A, meta); return; }
  const bare = !covered(pieces);
  add(name, A, { ...meta, cloth: pieces.map((p) => [p.x - (meta.ox ?? 0), p.y - (meta.oy ?? 0)]), ...(bare ? { bare: 1 } : {}) });
  if (bare) add(name + '~b', B, { ox: meta.ox ?? 0, oy: meta.oy ?? 0 });
  pieces.forEach((p, i) => { if (!bare) add(name + '~u' + i, p.under, { ox: 0, oy: 0 }); add(name + '~c' + i, p.img, { ox: 0, oy: 0 }); });
}
export function wavedImg(name, paint, metaOf, add) {
  CLOTH.bare = false; const a = paint();
  let b; CLOTH.bare = true; try { b = paint(); } finally { CLOTH.bare = false; }
  const A = a.img || a, B = b.img || b;
  addPieces(add, name, A, B, metaOf(a), piecesOf(A, B, ' in ' + name));
}

// A picture already in an atlas (an Atlas item: { name, img, ox, oy, meta }) dressed with its cloth, and bare, the same
// dressed without it: its meta.cloth is set, and its pieces are handed back as [name, img] to add (anchored at their top
// left) once the atlas is no longer being walked
export function clothItem(it, bare) {
  const pieces = piecesOf(it.img, bare, ' in ' + it.name); if (!pieces.length) return [];
  const out = [], b = !covered(pieces);
  it.meta = { ...(it.meta || {}), cloth: pieces.map((p) => [p.x - it.ox, p.y - it.oy]), ...(b ? { bare: 1 } : {}) };
  if (b) out.push([it.name + '~b', bare, { ox: it.ox, oy: it.oy }]);
  pieces.forEach((p, i) => { if (!b) out.push([it.name + '~u' + i, p.under, { ox: 0, oy: 0 }]); out.push([it.name + '~c' + i, p.img, { ox: 0, oy: 0 }]); });
  return out;
}
// pictures painted together (paint() -> { key: [img, ox, oy] or a function giving one }), with their cloth and
// without, into the atlas
export function wavedAll(atlas, paint) {
  const all = () => Object.fromEntries(Object.entries(paint()).map(([k, v]) => [k, typeof v === 'function' ? v() : v]));
  CLOTH.bare = false; const A = all();
  let B; CLOTH.bare = true; try { B = all(); } finally { CLOTH.bare = false; }
  const add = (k, img, meta) => atlas.add(k, img, meta);
  for (const [k, [img, ox, oy]] of Object.entries(A)) addPieces(add, k, img, B[k][0], { ox, oy }, piecesOf(img, B[k][0], ' in ' + k));
}

// Every picture of an atlas that carries its cloth apart agrees with its pieces: the bare picture (name~b) and what lies
// under each cloth (name~u<i>) are the picture itself wherever the cloth is not (a pass that weathers or dresses the
// atlas after the cloth is cut must leave them alone). Throws on the first that does not.
export function checkCloth(atlas) {
  const by = new Map(atlas.items.map((it) => [it.name, it]));
  const at = (it, x, y) => { const X = x + it.ox, Y = y + it.oy; return X >= 0 && Y >= 0 && X < it.img.w && Y < it.img.h ? it.img.d[Y * it.img.w + X] : 0; };   // (x, y) from the picture's anchor
  for (const it of atlas.items) {
    const cl = it.meta && it.meta.cloth; if (!cl) continue;
    const cloth = new Set();
    cl.forEach(([rx, ry], i) => { const c = by.get(it.name + '~c' + i); if (!c) throw new Error(`${it.name}~c${i} is missing`); for (let y = 0; y < c.img.h; y++) for (let x = 0; x < c.img.w; x++) if (c.img.d[y * c.img.w + x] >>> 24) cloth.add((rx + x - c.ox) + ',' + (ry + y - c.oy)); });
    const bad = (what, n) => { throw new Error(`${what} differs from ${it.name} in ${n} px outside its cloth`); };
    if (it.meta.bare) {
      const b = by.get(it.name + '~b'); if (!b) throw new Error(`${it.name}~b is missing`);
      let n = 0; const x0 = -Math.max(it.ox, b.ox), y0 = -Math.max(it.oy, b.oy), x1 = Math.max(it.img.w - it.ox, b.img.w - b.ox), y1 = Math.max(it.img.h - it.oy, b.img.h - b.oy);
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!cloth.has(x + ',' + y) && at(it, x, y) !== at(b, x, y)) n++;
      if (n) bad(it.name + '~b', n);
    } else cl.forEach(([rx, ry], i) => {
      const c = by.get(it.name + '~c' + i), u = by.get(it.name + '~u' + i); if (!u) throw new Error(`${it.name}~u${i} is missing`);
      let n = 0; for (let y = 0; y < c.img.h; y++) for (let x = 0; x < c.img.w; x++) { const X = rx + x - c.ox, Y = ry + y - c.oy; if (!cloth.has(X + ',' + Y) && at(it, X, Y) !== at(u, x - c.ox, y - c.oy)) n++; }
      if (n) bad(it.name + '~u' + i, n);
    });
  }
  return atlas;
}
