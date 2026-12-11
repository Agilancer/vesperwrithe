// Preview of the generated-room tilesets. Builds every theme's atlas, composes a sample 2 x 1 cell room (60 x 17 tiles)
// with the composer's rules, and saves a contact sheet plus one image per theme.
//   node tools/art/tiles_preview.mjs [outDir] [theme ...]
// Rules: back tiled from the world origin, then columns and floor dressing; on the tiles layer every SOLID cell gets
// fill (tiled from the world origin), an edge strip on each open side, an outer corner cap where two open sides meet.
// Cells outside the room are SOLID. Slope cells count as solid for their neighbours' edges (see SLOPE_SOLID).
import fs from 'node:fs';
import zlib from 'node:zlib';
import { Img, rng } from './px.mjs';
import { bakeTiles, bakeGates, THEMES } from './tiles.mjs';
import { sky } from './env.mjs';

const args = process.argv.slice(2), out = (args[0] || '/tmp/claude-0/s/590596291414/scratchpad').replace(/\/$/, '') + '/', only = args.slice(1);
const SLOPE_SOLID = process.env.SLOPE_SOLID !== '0';
const TS = 16, RW = 60, RH = 17, AIR = 0, SOLID = 1, PLAT = 2, UP = 3, DN = 4, CRK = 5, CRM = 6;

// ---------------------------------------------------------------- the sample room
function sampleRoom() {
  const g = new Uint8Array(RW * RH), set = (x, y, t) => { if (x >= 0 && y >= 0 && x < RW && y < RH) g[y * RW + x] = t; }, box = (x0, y0, x1, y1, t) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, t); };
  box(0, 0, RW - 1, 1, SOLID); box(0, 15, RW - 1, 16, SOLID);       // ceiling and floor
  box(0, 2, 0, 14, SOLID); box(RW - 1, 2, RW - 1, 14, SOLID);       // end walls
  box(0, 11, 0, 14, AIR); box(RW - 1, 11, RW - 1, 14, AIR);         // their doorways
  set(18, 14, UP); set(19, 13, UP); set(19, 14, SOLID);             // the dais: up, top, down
  box(20, 13, 27, 14, SOLID); set(28, 13, DN); set(29, 14, DN); set(28, 14, SOLID);
  box(6, 11, 9, 11, PLAT); set(13, 11, PLAT); box(40, 11, 43, 11, PLAT); // one-way ledges
  box(45, 14, 46, 14, SOLID);                                       // a block step
  box(35, 2, 37, 6, SOLID);                                         // a pillar hung from the vault
  set(50, 15, CRK);                                                 // a cracked floor block
  box(53, 15, 56, 16, AIR); box(53, 15, 56, 15, CRM);               // a rotten span over a pit
  return { g, at: (x, y) => (x < 0 || y < 0 || x >= RW || y >= RH ? SOLID : g[y * RW + x]) };
}

// ---------------------------------------------------------------- png in (the hero, for scale)
function readPng(file) {
  const buf = fs.readFileSync(file); let p = 8, W = 0, H = 0; const idat = [];
  while (p < buf.length) { const len = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8), data = buf.subarray(p + 8, p + 8 + len); if (type === 'IHDR') { W = data.readUInt32BE(0); H = data.readUInt32BE(4); } if (type === 'IDAT') idat.push(data); p += 12 + len; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), img = new Img(W, H), st = W * 4, prev = Buffer.alloc(st), cur = Buffer.alloc(st);
  for (let r = 0; r < H; r++) { const f = raw[r * (st + 1)]; raw.copy(cur, 0, r * (st + 1) + 1, (r + 1) * (st + 1));
    for (let i = 0; i < st; i++) { const a = i >= 4 ? cur[i - 4] : 0, b = prev[i], c = i >= 4 ? prev[i - 4] : 0; let v = cur[i];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1; else if (f === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } cur[i] = v & 255; }
    for (let i = 0; i < W; i++) img.d[r * W + i] = cur.readUInt32LE(i * 4); cur.copy(prev); }
  return img;
}
let HERO = null;
try { const art = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')), f = art.atlases.hero.frames.idle_0, a = readPng('assets/' + art.atlases.hero.src); HERO = { img: a.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy }; } catch { /* no hero yet */ }

// ---------------------------------------------------------------- compose one theme
const NIGHT = sky(512, 288);
function compose(t) {
  const { img: A, frames: F } = t.atlas.build(), room = sampleRoom(), at = room.at, W = RW * TS, H = RH * TS;
  const fr = (n) => F[n], draw = (dst, n, X, Y) => { const f = F[n]; if (!f) return false; dst.blit(A.crop(f.x, f.y, f.w, f.h), X - f.ox, Y - f.oy); return true; };
  const tileFrom = (dst, n, x0, y0, w, h) => { const f = F[n], src = A.crop(f.x, f.y, f.w, f.h); for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const c = src.d[(y % f.h) * f.w + (x % f.w)]; if (c >>> 24) dst.px(x, y, c); } };
  const solidE = (x, y) => { const k = at(x, y); return k === SOLID || k === CRK || (SLOPE_SOLID && (k === UP || k === DN)); };
  const isAir = (x, y) => x >= 0 && y >= 0 && x < RW && y < RH && at(x, y) === AIR;
  // back layer
  const back = new Img(W, H);
  if (t.meta.outdoor) for (let y = 0; y < H; y += NIGHT.h) for (let x = 0; x < W; x += NIGHT.w) back.blit(NIGHT, x, y);
  tileFrom(back, 'back', 0, 0, W, H);
  const used = new Uint8Array(RW);
  for (const bx of [4, 31, 48]) { let fl = 14; while (fl > 2 && isAir(bx - 1, fl) && isAir(bx, fl)) fl--; let cy = fl + 1; let fy = 14; if (!(isAir(bx - 1, 14) && isAir(bx, 14))) continue;
    const yTop = (cy) * TS, yBot = 15 * TS; draw(back, 'colTop', bx * TS - 16, yTop); for (let y = yTop + 16; y < yBot - 16; y += 16) draw(back, 'col', bx * TS - 16, y); draw(back, 'colBase', bx * TS - 16, yBot - 16); used[bx - 1] = used[bx] = 1; }
  const r = rng(7), feats = Object.keys(F).filter((k) => /^feat\d$/.test(k)).sort();
  let k = 0;
  for (const [x0, x1, floorRow] of [[2, 17, 15], [20, 27, 13], [30, 52, 15]]) { let x = x0;
    while (x < x1 && feats.length) { const n = feats[k % feats.length], f = F[n], wT = Math.ceil(f.w / TS), hT = Math.ceil(f.h / TS); let ok = x + wT <= x1;
      for (let i = x; i < x + wT && ok; i++) { if (used[i] || !solidE(i, floorRow)) ok = false; for (let j = floorRow - hT; j < floorRow && ok; j++) if (!isAir(i, j) && at(i, j) !== PLAT) ok = false; }
      if (ok) { draw(back, n, x * TS + (wT * TS) / 2, floorRow * TS); for (let i = x; i < x + wT; i++) used[i] = 1; x += wT + 1 + Math.floor(r() * 2); k++; } else x++; } }
  for (const [n, tx] of [['hang0', 12], ['hang1', 47]]) if (F[n] && isAir(tx, 2)) draw(back, n, tx * TS + 8, 2 * TS);
  // tiles layer
  const tl = new Img(W, H);
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) { const kd = at(x, y), X = x * TS, Y = y * TS;
    if (kd === SOLID) { tileFrom(tl, 'fill', X, Y, TS, TS);
      const n = !solidE(x, y - 1), s = !solidE(x, y + 1), w = !solidE(x - 1, y), e = !solidE(x + 1, y);
      if (n) draw(tl, 'eN', X, Y); if (s) draw(tl, 'eS', X, Y); if (w) draw(tl, 'eW', X, Y); if (e) draw(tl, 'eE', X, Y);
      if (n && w) draw(tl, 'cNW', X, Y); if (n && e) draw(tl, 'cNE', X, Y); if (s && w) draw(tl, 'cSW', X, Y); if (s && e) draw(tl, 'cSE', X, Y); }
    else if (kd === CRK) draw(tl, 'crack', X, Y);
    else if (kd === UP) draw(tl, 'up', X, Y); else if (kd === DN) draw(tl, 'dn', X, Y);
    else if (kd === CRM) draw(tl, 'crumble', X, Y);
    else if (kd === PLAT) { const l = at(x - 1, y) === PLAT, rr = at(x + 1, y) === PLAT; draw(tl, l && rr ? 'pm' : l ? 'pr' : rr ? 'pl' : 'p1', X, Y); } }
  draw(tl, 'doorW', 0, 15 * TS); draw(tl, 'doorE', W, 15 * TS);
  const img = Img.from(back); img.blit(tl, 0, 0);
  if (HERO) { img.blit(HERO.img, 10 * TS - HERO.ox, 15 * TS - HERO.oy); img.blit(HERO.img, 24 * TS - HERO.ox, 13 * TS - HERO.oy); img.blit(HERO.img, 41 * TS - HERO.ox, 11 * TS - HERO.oy); }
  return { img, atlas: A };
}

// ---------------------------------------------------------------- go
const all = bakeTiles(only.length ? only : undefined), rooms = [];
for (const id of THEMES) { const t = all[id]; if (!t) continue; const { img, atlas } = compose(t); img.save(`${out}room_${id}.png`); atlas.save(`${out}atlas_${id}.png`, 2); rooms.push([id, img]); console.log(id, 'atlas', atlas.w + 'x' + atlas.h); }
if (rooms.length) { const cols = 2, cw = RW * TS + 8, ch = RH * TS + 8, sheet = new Img(cols * cw, Math.ceil(rooms.length / cols) * ch).clear(0xff0a0608);
  rooms.forEach(([, im], i) => sheet.blit(im, (i % cols) * cw + 4, Math.floor(i / cols) * ch + 4)); sheet.save(out + 'tiles_sheet.png'); console.log('sheet ->', out + 'tiles_sheet.png'); }
if (typeof bakeGates === 'function' && !only.length) { try { const g = bakeGates().atlas.build(); g.img.save(out + 'gates.png', 4); console.log('gates', g.img.w + 'x' + g.img.h); } catch (e) { console.log('gates:', e.message); } }
