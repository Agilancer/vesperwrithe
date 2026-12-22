import { paintStairs, ownTreads, snapRamp } from './stairart.js';
import { masonry, supports, lining } from './craft.js';
import { prepared, furnish, skylineRoof } from './landmarks.js';
// Designed rooms painted from an area's own art library (assets/<area>/<group>/<key>.png + manifest.json, painted by
// tools/art/<area>/; docs/<AREA>_ART.md). A room laid out by hand (src/areas/<area>.js) carries, beside its collision grid:
//   r.skin   { fill, floor, ceil, depth }   surfaces of the masonry he can touch: its body, its walked tops, its soffits
//   r.walls  [{ k, x0, y0, x1, y1, dim }]   the back wall, by region (tiles); where there is none the night shows through
//   r.bands  [{ k, x0, x1, y, dim }]        a parallax strip used as architecture on the back wall, its foot on row y
//   r.par    [{ k, p, y, dim, drift }]      layers behind the room, far to near, sliding at p of the camera's speed
//   r.props  [{ ref, x, y, layer, flip, dim }]   pieces at a point (px): ref = 'group/key' or 'area:group/key'
//   r.pl     { 'x,y': kind }                which of the library's ledges a run of T.PLAT is
// Back layers are held down toward the ink ("two or three steps darker than anything you can touch"). Pieces load one by
// one as rooms want them, and those no room has wanted for two doors are let go (sweepKit), so a phone holds only what is near.
import { propFires, bandFires } from './hearths.js';
import { ART, draw, canvasOf, need, atlasMeta, askPic, askJson } from './assets.js';
import { TILE, T } from './rooms.js';
import { G } from './state.js';
import { drawMoon, roofline, moonShows } from './moon.js';
import { GEN } from './doorkinds.js';
import { waveProps, drawWindStrip } from './flags.js';

const LIBS = {}, INK = '#140d1f';
function libOf(area) {
  let L = LIBS[area]; if (L) return L;
  L = LIBS[area] = { man: null, img: {}, dim: {} };
  askJson(`assets/${area}/manifest.json`).then((m) => { L.man = m.groups; }).catch(() => { L.man = {}; L.lost = true; });
  return L;
}
const split = (ref, area) => { const i = ref.indexOf(':'), a = i < 0 ? area : ref.slice(0, i), [g, k] = (i < 0 ? ref : ref.slice(i + 1)).split('/'); return [a, g, k]; };
// a surface or a parallax picture named by key: 'key' in the room's own library, 'area:key' in another area's
export const sref = (group, k) => { const i = k.indexOf(':'); return i < 0 ? group + '/' + k : k.slice(0, i) + ':' + group + '/' + k.slice(i + 1); };
const plainKey = (k) => k.slice(k.indexOf(':') + 1);
// a grown room the room editor has given a back wall, bands or layers behind it of a library's (src/roomedits.js)
export const handDressed = (r) => !r.kit && !!(r.walls?.length || r.bands?.length || r.par?.length);
// the picture of a piece, or null while it loads; meta(ref) its manifest entry
function pic(ref, area) {
  const [a, g, k] = split(ref, area), L = libOf(a), key = g + '/' + k; let e = L.img[key];
  if (!e) { e = L.img[key] = { im: null, at: visit }; askPic(`assets/${a}/${g}/${k}.png`, (im) => { e.im = im; }, () => { e.im = canvasOf(1, 1); e.lost = true; }); }
  e.at = visit; return e.im;
}
// At every room's door (src/world.js enterRoom): a piece not asked for in this visit or the two before goes, its dimmed
// copies one visit sooner, and one that could not be had is forgotten, to be asked for afresh. `all`: every dimmed copy (a
// browser that dropped its canvases has blanked them).
let visit = 0;
export function sweepKit(all = false) {
  if (!all) visit++;
  for (const a of Object.keys(LIBS)) { const L = LIBS[a];
    for (const [k, c] of Object.entries(L.dim)) if (all || c.at < visit - 1) { delete L.dim[k]; c.width = c.height = 0; }
    for (const [k, e] of Object.entries(L.img)) if (e.lost || (e.im && e.at < visit - 2)) delete L.img[k];
    if (L.lost) delete LIBS[a]; }
}
const meta = (ref, area) => { const [a, g, k] = split(ref, area), L = libOf(a); return L.man && L.man[g] ? L.man[g][k] || null : null; };
function dimmed(ref, area, t) {
  const im = pic(ref, area); if (!im || !t) return im;
  const [a, g, k] = split(ref, area), L = libOf(a), key = g + '/' + k + '|' + t; let c = L.dim[key]; if (c) { c.at = visit; return c; }
  c = canvasOf(im.width, im.height); const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = t; x.fillStyle = INK; x.fillRect(0, 0, c.width, c.height);
  c.at = visit; return (L.dim[key] = c);
}
export const kitPic = dimmed;
export const kitMeta = meta;    // a piece's manifest entry (its size and anchor), for what a scenario stands in a room (src/scenario.js)
// Single, left, right, centre, and alternating middle frames.
export const ledgeFrame = (i, n) => n === 1 ? 5 : i === 0 ? 0 : i === n - 1 ? 4 : n % 2 && i === (n - 1) / 2 ? 3 : i % 2 ? 1 : 2;
// ---- a room's pieces (r.props), shared by the designed rooms below and by the rooms grown from the plan when the room
// editor has set pieces in them (src/world.js composeRoom, src/roomedits.js)
// each piece with its manifest entry and its picture (only those that are in)
export function kitProps(r) { const area = r.theme; return (r.props || []).map((p) => ({ ...p, m: meta(p.ref, area), im: p.dim ? dimmed(p.ref, area, p.dim) : pic(p.ref, area) })).filter((p) => p.m && p.im); }
// where a piece's picture goes: its top left corner
export const propAt = (p) => { const a = p.m.anchor || [p.m.w >> 1, p.m.h], x0 = Math.round(p.x - (p.flip ? p.m.w - a[0] : a[0])), y0 = Math.round(p.at === 'top' ? p.y : p.y - a[1]); return [x0, y0]; };
export const propLayer = (p) => p.layer || p.m.layer || 'back';
// its flames, lit; its fire bed, a live hearth
export function propLights(props, out) {
  for (const p of props) { const [x0, y0] = propAt(p); for (const [fx, fy] of p.m.flames || []) out.lights.push({ x: x0 + (p.flip ? p.m.w - 1 - fx : fx), y: y0 + fy - 12 }); }
  for (const p of props) {
    const bed = propFires[p.ref.split(':').pop()]; if (!bed) continue;
    const [x0, y0] = propAt(p), [dx, dy, w, h, rise] = bed;
    (out.hearths ||= []).push({ x: x0 + (p.flip ? p.m.w - 1 - dx : dx), y: y0 + dy, w, h, rise, ...(p.dim ? { dim: 1 - p.dim } : {}) });   // a piece held down toward the ink burns as dim
  }
}
// a piece painted on a strip of the room that starts at sx (1024 px wide)
export function putProp(c, p, sx) { const [x0, y0] = propAt(p); if (x0 + p.m.w < sx || x0 > sx + 1024) return; if (p.flip) { c.save(); c.translate(x0 - sx + p.m.w, y0); c.scale(-1, 1); c.drawImage(p.im, 0, 0); c.restore(); } else c.drawImage(p.im, x0 - sx, y0); if (p.wave) p.wave(c, sx); }   // (a flag out of doors: src/flags.js)
// A shut gate across a room's floor stands in a cross wall that goes up to the vault: nobody goes over it, from the floor or off a
// stair. x: the column its leaf is moved to (null: where it is); w: how far the wall runs on past it each side.
// tools/check_phobos.mjs walks every such room with its gate shut. head: the mason gives it its lintel (tools/art/mason.mjs)
export function crossWall(r, x = null, w = 1) {
  for (const b of r.bars || []) { if (b.y1 - b.y0 < 4) continue; const set = (v) => { for (let j = b.y0; j <= b.y1; j++) for (let i = b.x0; i <= b.x1; i++) r.bm[j * r.w + i] = v; }, v = r.bm[b.y0 * r.w + b.x0], d = x == null ? 0 : x - b.x0;
    set(0); b.x0 += d; b.x1 += d; set(v); let y = b.y0 - 1; while (y > 1 && !(r.at(b.x0, y) === T.SOLID && y < b.y0 - 5)) y--; r.solid(b.x0 - w, y, b.x1 + w, b.y0 - 1); b.head = 1; }
}
// every piece a room is painted from
function refsOf(r) {
  const s = r.skin || {}, o = [];
  for (const k of [s.fill, s.floor, s.ceil]) if (k) o.push(sref('surfaces', k));
  for (const w of r.walls || []) o.push(sref('surfaces', w.k));
  for (const b of r.bands || []) o.push(sref('parallax', b.k));
  for (const p of r.par || []) o.push(sref('parallax', p.k));
  for (const p of r.props || []) o.push(p.ref);
  for (const k of Object.values(r.pl || {})) if (k[0] !== '#') o.push(sref('plats', k)); if (s.plat) o.push(sref('plats', s.plat));   // ('#…': a grown room's own tileset kinds, src/world.js platKind)
  return o;
}
export function kitReady(r) { const a = r.theme; let ok = prepared(r); if (r.kit) { libOf(a); if (!LIBS[a].man) ok = false; }   // a grown room's area may have no library of its own: it waits only for those its pieces come from
   for (const f of r.feats || []) if (f.atlas && atlasMeta(f.atlas) && !need(f.atlas)) ok = false; for (const ref of refsOf(r)) { if (!pic(ref, a)) ok = false; const [la] = split(ref, a); if (!libOf(la).man) ok = false; } return ok; }

const STR = ['#b8bec8', '#9198aa', '#6f758c', '#393a56', '#25253e'], STRY = [0, 1, 3, 10, 12, 13];
const POLE = ['#30222a', '#8a6a4a', '#5c423e', '#30222a'];
const pats = new WeakMap();
const pattern = (ctx, im) => { let p = pats.get(im); if (!p) { p = ctx.createPattern(im, 'repeat'); pats.set(im, p); } return p; };

// The arch of doorway d of a generated room, on the tiles layer: at the inner face of its end wall (a shaft's walls stand
// in from the room's ends, src/castle.js: there the way runs on dark from the arch to the room's edge, as high as the
// arch's own opening). A bare way (one street into the next) has none.
export function doorArch(t, at, r, d, sx) {
  if (d.bare || r.ownArch) return;   // (ownArch: the room lays its doorways' stone itself, as pieces: the Capstan Bull's)
  const A = ART.atlases[at], west = d.x <= 0, k = west ? 'doorW' : 'doorE', f = A && A.frames[k]; if (!f) return;
  const W = r.w, fl = d.y + d.h, inner = r.inner, wall = west ? (inner ? inner[0] * TILE : TILE) : (inner ? inner[1] * TILE : (W - 1) * TILE);
  const x0 = west ? 0 : wall + TILE, x1 = west ? wall - TILE : W * TILE, deep = ART.palette && ART.palette.ENV && ART.palette.ENV.deep;
  if (x1 > x0 && deep) { const H = GEN.H; t.fillStyle = deep[0]; t.fillRect(x0 - sx, fl - H, x1 - x0, H); t.fillStyle = deep[2]; t.fillRect(x0 - sx, fl - 4, x1 - x0, 4); }
  // under a ceiling lower than the arch's crown there is no arch: the lintel carries the masonry
  const col = Math.floor(wall / TILE) + (west ? 0 : -1), low = r.at(col, Math.floor((fl - GEN.H - 9) / TILE)) === T.SOLID;
  if (low) { t.save(); t.beginPath(); t.rect(0, fl - GEN.H - 8, 1024, GEN.H + 8); t.clip(); }
  draw(t, at, k, wall + (west ? -16 : 16) - sx, fl);
  if (low) t.restore();
}

// A grown room's back wall as the room editor has dressed it (r.walls, r.bands: src/roomedits.js), laid on the tileset's
// back wall and its landmark plate, under its furnishings and props: each region of wall (those marked z last), and each
// band between, painted as a designed room paints them (composeKit below).
export function backdrop(b, r, sx, sw, out) {
  const area = r.theme, wallOn = (z) => { for (const w of r.walls || []) { if (!!w.z !== z) continue; const im = dimmed(sref('surfaces', w.k), area, w.dim ?? r.wallDim ?? 0.6); if (!im) continue; b.fillStyle = pattern(b, im); b.fillRect(w.x0 * TILE, w.y0 * TILE, (w.x1 - w.x0 + 1) * TILE, (w.y1 - w.y0 + 1) * TILE); } };
  b.save(); b.translate(-sx, 0); wallOn(false);
  for (const q of r.bands || []) { const im = dimmed(sref('parallax', q.k), area, q.dim ?? 0.4); if (!im) continue; const y = q.y * TILE - im.height, x0 = q.x0 * TILE, x1 = (q.x1 + 1) * TILE;
    b.save(); b.beginPath(); b.rect(x0, y, x1 - x0, im.height); b.clip();
    for (let x = x0 - (q.dx || 0); x < x1; x += im.width) { b.drawImage(im, x, y);
      for (const [dx, dy, w, h, rise] of bandFires[plainKey(q.k)] || []) { const px = x + dx; if (px >= sx && px < sx + sw && px - w / 2 >= x0 && px + w / 2 <= x1) (out.hearths ||= []).push({ x: px, y: y + dy, w, h, rise, dim: 1 - (q.dim ?? 0.4) }); } }
    b.restore(); }
  wallOn(true); b.restore();
}

export function composeKit(r, canvasFor) {
  const W = r.w, H = r.h, pw = W * TILE, ph = H * TILE, area = r.theme, at = 'tiles_' + area, A = ART.atlases[at], has = (n) => A && A.frames[n], save = G.save;
  const out = { w: pw, h: ph, layers: { back: [], tiles: [], front: [] }, img: { back: [], tiles: [], front: [] }, lights: [], gen: true, kit: true };
  if (!kitReady(r)) out.kitWait = true;
  const gate = (b) => b && save && save.abil[b], locked = new Set();
  for (const b of r.bars || []) if (b.kind === 'fake' && !gate(b.needs)) for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) locked.add(y * W + x);
  const broken = r.crack && save && save.broken && save.broken[r.id];
  const S = (x, y) => { if (x < 0 || x >= W) return true; if (y < 0) return r.g[x] === T.SOLID; if (y >= H) return true; const i = y * W + x, m = r.bm[i]; if (m === 2) return locked.has(i); if (m === 1 || m === 3) return false; if (m === 4 && broken) return false; return r.g[i] === T.SOLID; };
  const slope = (x, y) => x >= 0 && x < W && y >= 0 && y < H && (r.g[y * W + x] === T.UP || r.g[y * W + x] === T.DOWN);
  // the foot of an open flight (its next step has no masonry under it) stands ON the floor: the tile under it is floor
  const foot = (x, y) => { if (!slope(x, y) || !S(x, y + 1)) return false; const d = r.g[y * W + x] === T.UP ? 1 : -1; return !S(x + d, y) && !slope(x + d, y); };
  const Sx = (x, y) => S(x, y) || (slope(x, y) && !foot(x, y));
  const sk = r.skin || {}, depth = sk.depth ?? 2;
  const fillIm = sk.fill && dimmed(sref('surfaces', sk.fill), area, sk.fillDim || 0), floorIm = sk.floor && pic(sref('surfaces', sk.floor), area), ceilIm = sk.ceil && pic(sref('surfaces', sk.ceil), area);
  const props = kitProps(r);
  propLights(props, out);
  waveProps(r, props, out);   // out of doors a flag's cloth waves (src/flags.js): its bare picture goes into the layer
  const own = (r.feats || []).filter((f) => f.atlas && ART.atlases[f.atlas] && ART.atlases[f.atlas].frames[f.k]);
  for (const f of own) for (const [fx, fy] of f.flame || []) out.lights.push({ x: f.x + (f.flip ? -fx : fx), y: f.y + fy - 8 });
  const hasBandFire = r.bands?.some(q => bandFires[plainKey(q.k)]);
  const put = putProp;
  let stairSrc = null, edgeTones = null; r._plates = [];   // the landmark plate's bays, as furnish() lays them (src/landmarks.js)
  for (let sx = 0; sx < pw; sx += 1024) {
    const sw = Math.min(1024, pw - sx), bc = canvasFor(sw, ph), tc = canvasFor(sw, ph), b = bc.getContext('2d'), t = tc.getContext('2d');
    b.imageSmoothingEnabled = t.imageSmoothingEnabled = false; b.clearRect(0, 0, sw, ph); t.clearRect(0, 0, sw, ph);
    // ---- the back wall, region by region, then the strips of architecture standing on it
    b.save(); b.translate(-sx, 0);
    const wallOn = (z, ctx) => { for (const w of r.walls || []) { if (!!w.z !== z) continue; const im = dimmed(sref('surfaces', w.k), area, w.dim ?? r.wallDim ?? 0.6); if (!im) continue; ctx.fillStyle = pattern(ctx, im); ctx.fillRect(w.x0 * TILE, w.y0 * TILE, (w.x1 - w.x0 + 1) * TILE, (w.y1 - w.y0 + 1) * TILE); } };
    wallOn(false, b);
    b.restore();lining(b,r,sx);b.save();b.translate(-sx,0);
    for (const q of r.bands || []) { const im = dimmed(sref('parallax', q.k), area, q.dim ?? 0.4); if (!im) continue; const y = q.y * TILE - im.height, x0 = q.x0 * TILE, x1 = (q.x1 + 1) * TILE;
      b.save(); b.beginPath(); b.rect(x0, y, x1 - x0, im.height); b.clip(); for (let x = x0 - (q.dx || 0); x < x1; x += im.width) {
        b.drawImage(im, x, y);
        for (const [dx, dy, w, h, rise] of bandFires[plainKey(q.k)] || []) {
          const px = x + dx;
          if (px >= sx && px < sx + sw && px - w / 2 >= x0 && px + w / 2 <= x1)
            (out.hearths ||= []).push({ x: px, y: y + dy, w, h, rise, dim: 1 - (q.dim ?? 0.4) });
        }
      }
      b.restore(); }
    // Paint anything in front of a live hearth at the bottom of the tiles
    // layer, so the fire stays behind piers, furniture and hanging tools.
    b.restore();
    let above = hasBandFire ? t : b;
    above.save(); above.translate(-sx, 0); wallOn(true, above); above.restore();
    // In the sexton's court the relief is mounted on the curtain wall.
    const relief = r.id === 'boneyards_f';
    if (!relief) furnish(above, r, sx);
    for (const f of own) if (f.layer !== 'front' && f.layer !== 'over' && f.layer !== 'near') draw(above, f.atlas, f.k, f.x - sx, f.y, !!f.flip);
    if (relief) furnish(above, r, sx, 1);
    for (const q of r.poles || []) { if ((r.stairLands || []).some(([a, c, y]) => q.y0 === y * TILE + 6 && q.x >= a * TILE - 2 && q.x <= (c + 1) * TILE + 2)) continue; const pc = q.c || POLE; pc.forEach((c, k) => { above.fillStyle = c; above.fillRect(q.x + k - sx, q.y0, 1, q.y1 - q.y0); }); for (let y = q.y0 + 20; y < q.y1; y += 48) { above.fillStyle = pc[3]; above.fillRect(q.x - 1 - sx, y, pc.length + 1, 2); } }   // scaffold standards, lashed
    for (const p of props) if ((p.layer || p.m.layer || 'back') !== 'front' && p.layer !== 'mid') {
      const fire = propFires[p.ref.split(':').pop()];
      put(fire ? b : above, p, sx);   // a piece with a live fire stays under it, even where the band fires have lifted the rest
      if (fire) above = t;
    }
    supports(above,r,sx);
    // ---- the masonry: its body, the surface of what is walked on, the soffit of what hangs overhead
    const cx0 = Math.floor(sx / TILE), cx1 = Math.min(W - 1, Math.floor((sx + sw - 1) / TILE));
    const body = (im, x, y, oy) => { if (!im) { t.fillStyle = '#45486e'; t.fillRect(x * TILE - sx, y * TILE, TILE, TILE); return; } const X = x * TILE, Y = y * TILE - oy, w = im.width, h = im.height; t.drawImage(im, ((X % w) + w) % w, ((Y % h) + h) % h, TILE, TILE, X - sx, y * TILE, TILE, TILE); };
    for (let y = 0; y < H; y++) for (let x = cx0; x <= cx1; x++) {
      const g = r.g[y * W + x], X = x * TILE - sx, Y = y * TILE;
      if (r.bm[y * W + x] === 4 && !broken) { if (has('crack')) { body(fillIm, x, y, 0); draw(t, at, 'crack', X, Y); } else body(fillIm, x, y, 0); continue; }
      if (S(x, y)) {
        let top = -1, bot = -1; for (let d = 0; d < depth; d++) if (top < 0 && !Sx(x, y - d - 1) && y - d - 1 >= -1) { let all = true; for (let e = 1; e <= d; e++) if (!S(x, y - e)) all = false; if (all) top = d; }
        if (top < 0 && ceilIm) for (let d = 0; d < 2; d++) if (bot < 0 && y + d + 1 < H && !Sx(x, y + d + 1)) { let all = true; for (let e = 1; e <= d; e++) if (!S(x, y + e)) all = false; if (all) bot = d; }
        if (top >= 0 && floorIm) body(floorIm, x, y, (y - top) * TILE); else if (bot >= 0) body(ceilIm, x, y, (y + bot + 1) * TILE - ceilIm.height); else body(fillIm, x, y, 0);
        const n = !Sx(x, y - 1) && y > 0, s = !Sx(x, y + 1), w = !Sx(x - 1, y), e = !Sx(x + 1, y);
        if (n && r.ownTreads) { const tn = edgeTones || (edgeTones = snapRamp(r.stairTones || STR)); t.fillStyle = tn[0]; t.fillRect(X, Y, TILE, 1); t.fillStyle = tn[2]; t.fillRect(X, Y + 1, TILE, 1); }   // a plain pale stone arris on what is walked, where the area forbids the tileset's brass fillet
        else if (n) draw(t, at, 'eN', X, Y);
        if (s) draw(t, at, 'eS', X, Y); if (w) draw(t, at, 'eW', X, Y); if (e) draw(t, at, 'eE', X, Y);
        if (!r.ownTreads) { if (n && w) draw(t, at, 'cNW', X, Y); if (n && e) draw(t, at, 'cNE', X, Y); } if (s && w) draw(t, at, 'cSW', X, Y); if (s && e) draw(t, at, 'cSE', X, Y);
      } else if (g === T.UP || g === T.DOWN) { r.treads = 4;   // the flight's treads and string, its landings and what carries them: paintStairs (src/stairart.js), below
        if (!ownTreads(r) && has('up')) draw(t, at, g === T.UP ? 'up' : 'dn', X, Y); }
    }
    // ---- the ledges: each run one of the library's kinds
    for (let y = 0; y < H; y++) for (let x = cx0 - 1; x <= cx1; x++) {
      if (x < 0 || r.g[y * W + x] !== T.PLAT || r.bm[y * W + x]) continue;
      let x0 = x, x1 = x; while (x0 > 0 && r.g[y * W + x0 - 1] === T.PLAT) x0--; while (x1 < W - 1 && r.g[y * W + x1 + 1] === T.PLAT) x1++;
      if ((r.stairLands || []).some(([a, b, yy]) => yy === y && a === x0 && b === x1)) continue;   // a stair's landing: paintStairs lays it
      const ownK = (r.pl || {})[x0 + ',' + y], kind = ownK ? (ownK[0] === '#' ? null : ownK) : sk.plat, im = kind && pic(sref('plats', kind), area), m = kind && meta(sref('plats', kind), area), n = x1 - x0 + 1, i = x - x0, X = x * TILE - sx, Y = y * TILE;
      if (im && m) { const f = ledgeFrame(i, n); t.drawImage(im, f * 16, 0, 16, m.h, X, Y, 16, m.h);
        if (m.chain && (i === 0 || i === n - 1) && has('qchain')) { for (let yy = y - 1; yy >= 0; yy--) { if (r.g[yy * W + x] === T.SOLID) break; draw(t, at, 'qchain', X + (i ? 10 : 2), yy * TILE); } } }
      else if (has('pm')) { const l = i > 0, rr = i < n - 1; draw(t, at, l && rr ? 'pm' : l ? 'pr' : rr ? 'pl' : 'p1', X, Y); }
    }
    paintStairs(t, b, r, sx, sw, S, ownTreads(r), stairSrc || (stairSrc = stairSource(r, sk, area, A, has, props)));
    masonry(t,r,sx);
    for (const p of props) if (p.layer === 'mid') put(t, p, sx);   // a piece that stands on the masonry, in front of it (a rail, a cap)
    for (const f of own) if (f.layer === 'over') draw(t, f.atlas, f.k, f.x - sx, f.y, !!f.flip);
    for (const d of r.doors) doorArch(t, at, r, d, sx);
    const i = out.layers.back.length;
    if (props.some((p) => (p.layer || p.m.layer) === 'front') || own.some((o) => o.layer === 'front')) {
      const fc = canvasFor(sw, ph), f = fc.getContext('2d'); f.imageSmoothingEnabled = false; f.clearRect(0, 0, sw, ph);
      for (const p of props) if ((p.layer || p.m.layer) === 'front') put(f, p, sx);
      for (const o of own) if (o.layer === 'front') draw(f, o.atlas, o.k, o.x - sx, o.y, !!o.flip);
      out.img.front[i] = fc; out.layers.front[i] = 'c';
    }
    out.layers.back.push('c'); out.layers.tiles.push('c'); out.img.back.push(bc); out.img.tiles.push(tc);
  }
  return out;
}

// One moon a land: over the city's districts the smoke moon of the Gallowswood's end (woods_moonS, through the Cinder
// Quarter's pall); everywhere else (the castle's courts and roofs, the Castle Approach, the road) the clear cold moon.
const SMOKE_SKY = new Set(['barbican', 'chainmarket', 'cinder', 'rookeries', 'barracks', 'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow']);

// what the stair painter (src/stairart.js) needs to know of a room: the tileset's tread frame and the room's masonry and
// timber to take its tones from; the boxes of the pieces, doors and set pieces its spandrels and posts must keep off;
// the bands of architecture on the wall its rails stop at
function stairSource(r, sk, area, A, has, props) {
  const timberKey = (k) => k && /plank|board|deck|joist|loft|bunk|parquet|scaffold|hull|gangway|staging|beam/.test(k);
  const wall0 = (r.walls || []).reduce((a, w) => (!a || (w.x1 - w.x0 + 1) * (w.y1 - w.y0 + 1) > (a.x1 - a.x0 + 1) * (a.y1 - a.y0 + 1) ? w : a), null);   // the room's main back wall
  const avoid = [], bands = [];
  for (const p of props) { if (propLayer(p) === 'front') continue; const [x0, y0] = propAt(p); avoid.push([x0, y0, x0 + p.m.w, y0 + p.m.h]); }
  for (const d of r.doors || []) avoid.push([d.x - 4, d.y - 12, d.x + d.w + 4, d.y + d.h]);
  for (const f of r.feats || []) { const fr = f.atlas && ART.atlases[f.atlas] && ART.atlases[f.atlas].frames[f.k]; if (fr) avoid.push([f.x - fr.ox, f.y - fr.oy, f.x - fr.ox + fr.w, f.y - fr.oy + fr.h]); }
  // a band of glass is wall art a spandrel or a post keeps off; only one HUNG under the vault (its foot on no floor, its top
  // against the vault over most of its width: a truss, a frieze) also stands in a rail's way
  const wallart = [];
  for (const q of r.bands || []) { const im = dimmed(sref('parallax', q.k), area, q.dim ?? 0.4); if (!im) continue; const y0 = q.y * TILE - im.height, row = Math.floor(y0 / TILE) - 1, rect = [q.x0 * TILE, y0, (q.x1 + 1) * TILE, q.y * TILE];
    if (/glass|clerestor|lights|oculi|window|skylight|rose|lancet|tracer|oriel/.test(q.k)) wallart.push(rect);   // glass on the wall: no pier, post or spandrel stands across it
    let floor = 0, vault = 0, n = 0; for (let x = q.x0; x <= q.x1; x++) { n++; if (q.y < r.h && r.g[q.y * r.w + x] === T.SOLID) floor++; if (row < 0 || r.g[row * r.w + x] === T.SOLID) vault++; }
    if (floor * 2 < n && vault >= n * 0.6) bands.push(rect); }
  const windows = [];
  for (const p of props) { if (!/window|glass|rose|oculus|lancet|light|door|gate|arch|niche/.test(p.ref)) continue; const [x0, y0] = propAt(p); windows.push([x0, y0, x0 + p.m.w, y0 + p.m.h]); }
  for (const d of r.doors || []) windows.push([d.x - 4, d.y - 12, d.x + d.w + 4, d.y + d.h]);
  return { tread: has('up') && A.img ? [A.img, A.frames.up.x, A.frames.up.y, A.frames.up.w, A.frames.up.h] : null, fill: sk.fill && pic(sref('surfaces', sk.fill), area), wantFill: !!sk.fill,
    wood: (timberKey(sk.floor) && pic(sref('surfaces', sk.floor), area)) || (timberKey(sk.plat) && pic(sref('plats', sk.plat), area)) || null, wantWood: !!(timberKey(sk.floor) || timberKey(sk.plat)), avoid, bands, wallart, windows, plates: r._plates,
    wall: wall0 && dimmed(sref('surfaces', wall0.k), area, wall0.dim ?? r.wallDim ?? 0.6), wantWall: !!wall0, floor: sk.floor && pic(sref('surfaces', sk.floor), area) };
}

// what lies behind a designed room: the night, then its layers far to near. A layer's foot stands L.y px over the foot of
// the view when the camera is at the bottom of the room, and sinks as he climbs, by p of the climb.
export function drawKitSky(ctx, cx, cy) {
  const r = G.room, S = ART.sky, N = S.woods_night || S.night;   // the night with no moon in it: the room hangs its own, once
  if (!r.par || !r.par.length || r.fog) { ctx.fillStyle = r.fog || '#0a0814'; ctx.fillRect(0, 0, G.ww, G.wh); }
  if (!r.par || !r.par.length) return;
  if (r.fog) {   // under ground: no night, only the far vaults sliding behind the room
    const lift = G.rh - G.wh - cy, gx = cx + (r.mapX || 0) * 640;
    for (const L of r.par) { const ref = sref('parallax', L.k), im = L.dim ? dimmed(ref, r.theme, L.dim) : pic(ref, r.theme); if (!im) continue; const w = im.width, y = Math.round(G.wh - L.y - im.height + lift * (L.p || 0)); let x = Math.round(-gx * (L.p || 0) + (L.dx || 0)); x = ((x % w) + w) % w - w; for (; x < G.ww; x += w) ctx.drawImage(im, x, y); }
    return;
  }
  for (let x = 0; x < G.ww; x += N.w) ctx.drawImage(N.img, x, 0);
  if (G.wh > N.h) { ctx.fillStyle = '#283264'; ctx.fillRect(0, N.h, G.ww, G.wh - N.h); }
  const lift = G.rh - G.wh - cy, gx = cx + (r.mapX || 0) * 640, t = G.tick, strips = [];
  for (const L of r.par) { const ref = sref('parallax', L.k), im = L.dim ? dimmed(ref, r.theme, L.dim) : pic(ref, r.theme); if (im) strips.push([L, im, Math.round(G.wh - L.y - im.height + lift * (L.p || 0))]); }
  // one moon, and the road's thin cloud crossing it. The moon keeps over the rooflines of the strips and of the district's
  // skyline (src/landmarks.js) as far as the view allows: in a low one (a phone held sideways) its disc stays whole under
  // the top of the view and the far roofs cover its foot.
  { const M = (SMOKE_SKY.has(r.theme) ? S.woods_moonS : S.woods_moon) || S.woods_moon, mo = r.moon || [0.72, 58];
    if (M) { const R = (M.w >> 1) - 51; let roof = skylineRoof(r, G.wh, cy);   // R: the disc's radius (moon() in tools/art/woods_distance.mjs keeps 51 px round it)
      for (const [, im, y] of strips) roof = Math.min(roof, y + roofline(im));
      // but never sliced by the top of the view: in a short one far roofs cover its foot instead, and where they would
      // cover half of it or more (the narrowest phone under a tall skyline) there is no moon, sooner than a sliver of one
      const my = Math.max(Math.min(mo[1] + lift * 0.02, roof - R - 4), R + 6);
      if (moonShows(M, my, roof)) drawMoon(ctx, N, M, Math.round(mo[0] * G.ww - cx * 0.02), Math.round(my)); }
    if (S.clouds2) { const w = S.clouds2.w; let x = Math.round(-gx * 0.03 - t * 0.02); x = ((x % w) + w) % w - w; for (; x < G.ww; x += w) ctx.drawImage(S.clouds2.img, x, 6); } }
  for (const [L, im, y] of strips) { const w = im.width; let x = Math.round(-gx * (L.p || 0) - t * (L.drift || 0) + (L.dx || 0)); x = ((x % w) + w) % w - w;
    const ref = sref('parallax', L.k);
    if (!drawWindStrip(ctx, ref.includes(':') ? ref : r.theme + ':' + ref, im, L.dim, x, y)) {
      for (; x < G.ww; x += w) ctx.drawImage(im, x, y);
    }
    if (L.ground) { ctx.fillStyle = L.ground; ctx.fillRect(0, y + im.height, G.ww, G.wh); } }
}

// ---------------------------------------------------------------- laying a room out by hand
// kit(r): the tools a room's design is written with. Tiles are x across, y down; a prop's y is the row of the floor it
// stands on (its foot is that row's top edge), or the row a hanging thing hangs from the underside of.
export function kit(r) {
  Object.assign(r, { kit: true, walls: [], bands: [], par: [], props: [], pl: {}, spawns: [], skin: {} });
  const K = {
    W: r.w, H: r.h,
    air: (x0, y0, x1, y1) => (r.air(x0, y0, x1, y1), K), solid: (x0, y0, x1, y1) => (r.solid(x0, y0, x1, y1), K),
    plat: (x0, x1, y, kind) => { for (let x = x0; x <= x1; x++) if (r.g[y * r.w + x] === T.AIR) r.set(x, y, T.PLAT); if (kind) { let a = x0; while (a > 0 && r.g[y * r.w + a - 1] === T.PLAT) a--; r.pl[a + ',' + y] = kind; } return K; },
    up: (x, y, n, floor) => (r.up(x, y, n, floor), K), down: (x, y, n, floor) => (r.down(x, y, n, floor), K),
    skin: (fill, floor, ceil, depth, fillDim) => { r.skin = { fill, floor, ceil, depth, fillDim }; return K; },
    wall: (k, x0 = 0, y0 = 0, x1 = r.w - 1, y1 = r.h - 1, dim, z) => (r.walls.push({ k, x0, y0, x1, y1, dim, z }), K),
    platKind: (k) => { r.skin.plat = k; return K; },
    band: (k, x0, x1, y, o = {}) => (r.bands.push({ k, x0, x1, y, ...o }), K),
    par: (k, p, y, o = {}) => (r.par.push({ k, p, y, ...o }), K),
    // a piece standing on (or hung at) tile row y, its middle at tile column x (halves allowed)
    prop: (ref, x, y, o = {}) => (r.props.push({ ref: ref.includes('/') ? ref : 'scenery/' + ref, x: Math.round(x * TILE), y: Math.round(y * TILE) + (o.dy || 0), ...o }), K),
    hang: (ref, x, y, o = {}) => K.prop(ref, x, y, { at: 'top', ...o }),
    foe: (kind, x, y, o = {}) => (r.spawns.push({ kind, x: Math.round(x * TILE) + 8, y: y * TILE, ...o }), K),
    sentry: (kind, x, y, opt) => (r.ents.push({ type: 'foe', kind, x: Math.round(x * TILE) + 8, y: y * TILE, opt }), K),
    ent: (type, x, y, o) => (r.ent(type, x, y, o), K),
    fog: (c = '#0d0a14') => { r.fog = c; return K; },
    tone: (wallDim, stairTones, ownTreads) => { r.wallDim = wallDim; r.stairTones = stairTones; r.ownTreads = ownTreads; return K; },
    pole: (x, y0, y1, c) => ((r.poles = r.poles || []).push({ x: Math.round(x * TILE) + 6, y0: y0 * TILE, y1: y1 * TILE, c }), K),
    candles: (y, ...xs) => { for (const x of xs) r.ent('candle', x, y); return K; },
  };
  return K;
}
