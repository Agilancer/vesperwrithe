// Review sheets for foe art, drawn from the baked atlases (assets/art.json and its packs), the working tree beside a
// Git revision, the way the game draws them (feet at the origin, mirrored about the line of the feet):
//
//   node tools/foe_sheets.mjs <out dir> <base revision> <kind> [kind ...]
//   NEWONLY=1 node tools/foe_sheets.mjs ...   (clips and boxes sheets without the original's rows: half the height)
//   LIVE=tools/art/foes/<family>.mjs node tools/foe_sheets.mjs ...   (bake that family in memory, polish included,
//                                                                    instead of reading assets/: nothing is written)
//
// For each kind, at 1x and at 4x (nearest neighbour), with Straker beside it at the same scale:
//   <kind>_lineup   Straker, the original and the revised idle on one ground line, both facings; rules every 16 px
//   <kind>_rooms    the revised foe facing Straker over the Grand Entrance (dark stone) and the Library (mid wood):
//                   idle, a walk frame, and for every other clip its held wind-up and its first striking frame
//   <kind>_boxes    (3x) every frame of every clip that strikes, shoots or throws, original over revised, with the
//                   origin (gold), the body box w x h (green), the blow's box (red) and an event's point (cyan)
//   <kind>_clips    (2x) every clip frame by frame, original over revised, each frame moved on by the root motion
//                   the clip has carried it (adv, or speed x dur), over a ruler: a planted foot must not creep along it
// and with more than one kind, group_lineup: Straker and every kind's revised idle on one ground line, over the hall
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Img, C } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';
import { label } from './art/foes/_garrison.mjs';

const [out, base, ...kinds] = process.argv.slice(2);
if (!out || !base || !kinds.length) throw new Error('node tools/foe_sheets.mjs <out dir> <base revision> <kind> [kind ...]');
fs.mkdirSync(out, { recursive: true });
const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), A = (f) => path.join(HERE, 'assets', f);
const show = (f) => execFileSync('git', ['show', `${base}:assets/${f}`], { cwd: HERE, maxBuffer: 64 << 20 });
const NOW = JSON.parse(fs.readFileSync(A('art.json'), 'utf8')).atlases, OLD = JSON.parse(show('art.json')).atlases;
const { FAMILIES } = await import(pathToFileURL(path.join(HERE, 'src/foes/index.js')).href);
const imgs = new Map();
if (process.env.LIVE) {
  const m = await import(pathToFileURL(path.resolve(process.env.LIVE)).href), { polish } = await import('./art/foes/_polish.mjs'), r = await m.bake();
  polish(r.atlas, r.meta); const b = r.atlas.build(), name = 'foe_' + path.basename(process.env.LIVE, '.mjs'), src = 'live/' + name;
  NOW[name] = { ...r.meta, src, frames: b.frames }; imgs.set('now:' + src, b.img);
}
function sheetOf(at, old) {
  const key = (old ? 'old:' : 'now:') + at.src; if (imgs.has(key)) return imgs.get(key);
  let file = A(at.src); if (old) { file = path.join(out, '_base_' + path.basename(at.src)); fs.writeFileSync(file, show(at.src)); }
  const im = readPng(file); imgs.set(key, im); return im;
}
// a revision of one kind: its clips, each frame as { img, ox, oy } with the clip's timing, root motion, boxes, events
function kindOf(atlases, kind, old) {
  // its family's atlas first (a kind may linger in another), then the technique clips made from it (arts_<atlas>)
  const fam = Object.values(FAMILIES).find((F) => F.kinds[kind]), own = fam && atlases['foe_' + fam.id] && atlases['foe_' + fam.id].kinds && atlases['foe_' + fam.id].kinds[kind] ? 'foe_' + fam.id : null;
  const name = own || Object.keys(atlases).find((k) => !k.startsWith('arts_') && !k.startsWith('carnage_') && atlases[k].kinds && atlases[k].kinds[kind]) || Object.keys(atlases).find((k) => atlases[k].kinds && atlases[k].kinds[kind]); if (!name) return null;
  const clips = {};
  for (const src of [name, 'arts_' + name]) { if (!atlases[src] || !atlases[src].kinds || !atlases[src].kinds[kind]) continue; const at = atlases[src], sh = sheetOf(at, old);
  for (const [an0, m] of Object.entries(at.kinds[kind])) { const an = src === name ? an0 : 'move ' + an0;   // (a technique clip may share a name with one of his own)
    if (!Array.isArray(m.frames)) continue;
    clips[an] = { ...m, fr: m.frames.map((k) => { const f = at.frames[k]; return { img: sh.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy, key: k }; }), dur: Array.isArray(m.dur) ? m.dur : m.frames.map(() => m.dur) };
    // the Procession's form: `strikes` { key: [live, [slices]] } (shown as the slices' bounds) and `muzzle` { key: point }
    if (m.strikes && Object.keys(m.strikes).length) clips[an].hit = Object.fromEntries(Object.entries(m.strikes).map(([i, [, bs]]) => { const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1])), x1 = Math.max(...bs.map((b) => b[0] + b[2])), y1 = Math.max(...bs.map((b) => b[1] + b[3])); return [i, [x0, y0, x1 - x0, y1 - y0]]; }));
    if (m.muzzle && Object.keys(m.muzzle).length) { clips[an].pt = m.muzzle; if (!clips[an].hit) clips[an].hit = Object.fromEntries(Object.keys(m.muzzle).map((i) => [i, null])); }
    // the elements' form (frost, deep, demons): `hit` a frame or a list of them with one `box`, `at` their points
    if (typeof m.hit === 'number' || Array.isArray(m.hit)) {
      const hs = [].concat(m.hit), ats = m.at && (Array.isArray(m.at[0]) ? m.at : [m.at]);
      clips[an].hit = Object.fromEntries(hs.map((i) => [i, m.box || null]));   // a blow with no box of its own (a missile's frame) marks the frame only delete clips[an].at;
      if (ats) clips[an].pt = Object.fromEntries(hs.map((i, j) => [i, ats[Math.min(j, ats.length - 1)]]));
    }
  } }
  return { atlas: name, clips };
}
const heroAt = NOW.hero, heroSheet = readPng(A(heroAt.src)), heroF = (k) => { const f = heroAt.frames[k]; return { img: heroSheet.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy }; };
const HERO = heroF('idle_0');
// A kind's resting frame: its idle, else (a spider on its thread has none) its hang, else its first clip.
const rest = (clips) => (clips.idle || clips.hang || Object.values(clips)[0]).fr[0];
const statOf = (kind) => { for (const F of Object.values(FAMILIES)) if (F.kinds[kind]) return F.kinds[kind]; return { w: 10, h: 54 }; };

const put = (img, s, x, y, flip = false) => img.blit(s.img, flip ? x - (s.img.w - s.ox) : x - s.ox, y - s.oy, { flip });
const RED = C('#ff3060'), GREEN = C('#40e080'), GOLD = C('#f7d564'), CYAN = C('#40e0ff'), INK = C('#140d1f'), TXT = C('#e8e0f0'), DIM = C('#8a809a');
const rect = (img, x, y, w, h, c) => { for (let i = 0; i < w; i++) { img.px(x + i, y, c); img.px(x + i, y + h - 1, c); } for (let j = 0; j < h; j++) { img.px(x, y + j, c); img.px(x + w - 1, y + j, c); } };
const save = (img, name, s = 1) => { const f = path.join(out, name + '.png'); img.save(f, s); console.log('wrote', f, img.w * s, 'x', img.h * s); };
function backdrop(kind, w, h, floorY) {
  const img = new Img(w, h);
  if (kind === 'hall') { const sky = readPng(A('sky/night.png')), back = readPng(A('rooms/hall_back_0.png')), tiles = readPng(A('rooms/hall_tiles_0.png')); for (let x = 0; x < w; x += sky.w) img.blit(sky, x, -40); const y0 = 432 - floorY; img.blit(back.crop(30, y0, w, h), 0, 0); img.blit(tiles.crop(30, y0, w, h), 0, 0); }
  else { const back = readPng(A('rooms/library_back_0.png')), tiles = readPng(A('rooms/library_tiles_0.png')), y0 = 257 - floorY; img.rect(0, 0, w, h, INK); img.blit(back.crop(60, y0, w, h), 0, 0); img.blit(tiles.crop(60, y0, w, h), 0, 0); }
  return img;
}
// the frames worth stopping on in a clip: its held wind-up (the longest frame before it first strikes or lets go) and
// that first striking frame
function keysOf(c) {
  const hit = c.hit ? Object.keys(c.hit).map(Number) : [], ev = c.ev ? Object.keys(c.ev).map(Number) : [], first = Math.min(...hit, ...ev);
  if (!isFinite(first)) { let b = 0; c.dur.forEach((d, i) => { if (d > c.dur[b]) b = i; }); return [b]; }
  let w = -1; for (let i = 0; i < first; i++) if (w < 0 || c.dur[i] >= c.dur[w]) w = i;
  return w >= 0 ? [w, first] : [first];
}
// an event is a name (the garrison's) or an object of flags (the Phobos form: { tell: 1 })
const evName = (e) => (typeof e === 'object' ? Object.keys(e).join(' ') : e);
const striking = (c) => !!(c.hit || (c.ev && Object.values(c.ev).some((e) => !/^(clang|heap|land|step|draw)$/.test(evName(e)))));

for (const kind of kinds) {
  const now = kindOf(NOW, kind, false), old = kindOf(OLD, kind, true), st = statOf(kind);
  if (!now) { console.log('no kind', kind); continue; }
  // ---- 1. the lineup
  {
    const cols = [['HERO', HERO, false], ...(old && rest(old.clips).img.bounds() ? [['ORIGINAL', rest(old.clips), false]] : []), ['REVISED', rest(now.clips), false], ['REVISED L', rest(now.clips), true], ['HERO L', HERO, true]];
    const wOf = (s) => s.img.w + 16, W = cols.reduce((a, [, s]) => a + wOf(s), 16), up = Math.max(...cols.map(([, s]) => s.oy)), H = up + 34, fy = up + 18;
    const img = new Img(W, H); img.rect(0, 0, W, H, C('#3a3550'));
    for (let y = fy; y > 0; y -= 16) img.hline(0, W - 1, y, C('#47415e'));
    img.hline(0, W - 1, fy - 64, C('#6a5f88'));
    let x = 8; for (const [t, s, fl] of cols) { const cx = x + (fl ? s.img.w - s.ox : s.ox) + 8; put(img, s, cx, fy, fl); label(img, x + 2, fy + 4, t, TXT); label(img, x + 2, fy + 11, `${(s.img.bounds() || { h: 0 }).h}PX`, DIM); x += wOf(s); }
    img.hline(0, W - 1, fy, C('#8a7fae'));
    save(img, `${kind}_lineup`); save(img, `${kind}_lineup_4x`, 4);
  }
  // ---- 2. over the rooms
  {
    const C2 = now.clips, WK = C2.walk || C2.move, list = [['IDLE', rest(C2)], ...(WK ? [['WALK', WK.fr[Math.min(2, WK.fr.length - 1)]]] : [])];
    for (const [an, c] of Object.entries(C2)) { if (/^(idle|walk|move|hurt|death)$/.test(an)) continue; for (const i of keysOf(c)) list.push([`${an} ${i}`, c.fr[i]]); }
    if (C2.hurt) list.push(['HURT', C2.hurt.fr[0]]);
    const step = Math.max(...list.map(([, s]) => s.img.w)) + 6, W = 60 + list.length * step + 10, up = Math.max(110, ...list.map(([, s]) => s.oy)) + 8, Hh = up + 20;
    const img = new Img(W, Hh * 2);
    ['hall', 'library'].forEach((bk, r) => {
      const fy = r * Hh + up, bd = backdrop(bk, W, Hh, up); img.blit(bd, 0, r * Hh);
      put(img, HERO, 30, fy, false);
      list.forEach(([t, s], i) => { const cx = 60 + i * step + (s.img.w - s.ox); put(img, s, cx, fy, true); label(img, 60 + i * step, fy + 5, t, TXT); });
    });
    save(img, `${kind}_rooms`); save(img, `${kind}_rooms_4x`, 4);
  }
  // ---- 3. boxes (3x): every striking clip, original over revised
  {
    const S = 3, rows = [];
    for (const an of Object.keys(now.clips)) { if (!striking(now.clips[an]) && an !== 'idle') continue; if (old && old.clips[an] && !process.env.NEWONLY) rows.push(['ORIG ' + an, old.clips[an]]); rows.push(['NEW ' + an, now.clips[an]]); }
    const lay = rows.map(([t, c]) => { const lw = Math.max(...c.fr.map((f) => f.ox), st.w + 2, ...Object.values(c.hit || {}).filter(Boolean).map((b) => -b[0])), rw = Math.max(...c.fr.map((f) => f.img.w - f.ox), st.w + 2, ...Object.values(c.hit || {}).filter(Boolean).map((b) => b[0] + b[2])), up = Math.max(...c.fr.map((f) => f.oy), st.h, ...Object.values(c.hit || {}).filter(Boolean).map((b) => -b[1])), dn = Math.max(4, ...c.fr.map((f) => f.img.h - f.oy)); return { t, c, lw, cw: lw + rw + 8, up, h: up + dn + 14 }; });
    const W = Math.max(...lay.map((l) => l.c.fr.length * l.cw + 8)), H = lay.reduce((a, l) => a + l.h, 0);
    const img = new Img(W, H); img.rect(0, 0, W, H, C('#2b2840')); let y = 0;
    const marks = [];
    for (const l of lay) { const fy = y + l.up + 2; img.hline(0, W - 1, fy, C('#4a4466')); label(img, 2, y + 1, l.t, TXT);
      l.c.fr.forEach((f, i) => { const ox = 4 + i * l.cw + l.lw; put(img, f, ox, fy); marks.push({ ox, fy, hit: l.c.hit && l.c.hit[i], pt: l.c.pt && l.c.pt[i], ev: l.c.ev && l.c.ev[i] }); label(img, 4 + i * l.cw, fy + 4, `${i}:${l.c.dur[i]}${l.c.hit && l.c.hit[i] ? ' H' : ''}${l.c.ev && l.c.ev[i] ? ' ' + evName(l.c.ev[i]) : ''}`, DIM); });
      y += l.h; }
    const big = img.scale(S);
    for (const m of marks) {
      rect(big, (m.ox - st.w) * S, (m.fy - st.h) * S, st.w * 2 * S, st.h * S, GREEN);
      if (m.hit) rect(big, (m.ox + m.hit[0]) * S, (m.fy + m.hit[1]) * S, m.hit[2] * S, m.hit[3] * S, RED);
      if (m.pt) { const px = (m.ox + m.pt[0]) * S + 1, py = (m.fy + m.pt[1]) * S + 1; for (let d = -4; d <= 4; d++) { big.px(px + d, py, CYAN); big.px(px, py + d, CYAN); } }
      for (let d = -3; d <= 3; d++) { big.px(m.ox * S + d, m.fy * S, GOLD); big.px(m.ox * S, m.fy * S + d, GOLD); }
    }
    save(big, `${kind}_boxes`);
  }
  // ---- 4. every clip, root motion carried (2x)
  {
    const S = 2, rows = [];
    for (const an of Object.keys(now.clips)) { if (old && old.clips[an] && !process.env.NEWONLY) rows.push(['ORIG ' + an, old.clips[an]]); rows.push(['NEW ' + an, now.clips[an]]); }
    const lay = rows.map(([t, c]) => { let go = 0; const at = c.fr.map((_, i) => { const g = Math.round(go); go += c.adv ? c.adv[i] || 0 : (c.speed || 0) * (c.dur[i] || 0); return g; }); const lw = Math.max(...c.fr.map((f) => f.ox)), rw = Math.max(...c.fr.map((f, i) => f.img.w - f.ox + at[i])), up = Math.max(...c.fr.map((f) => f.oy)), dn = Math.max(4, ...c.fr.map((f) => f.img.h - f.oy)); return { t, c, at, lw, cw: lw + rw + 6, up, h: up + dn + 16 }; });
    const perRow = (l) => Math.max(1, Math.min(l.c.fr.length, Math.floor(1100 / l.cw)));
    const W = Math.max(...lay.map((l) => perRow(l) * l.cw + 8)), H = lay.reduce((a, l) => a + l.h * Math.ceil(l.c.fr.length / perRow(l)), 0);
    const img = new Img(W, H); img.rect(0, 0, W, H, C('#2b2840')); let y = 0;
    for (const l of lay) {
      const n = perRow(l);
      for (let r = 0; r < Math.ceil(l.c.fr.length / n); r++) {
        const fy = y + l.up + 2; if (r === 0) label(img, 2, y + 1, l.t + (l.c.adv ? ' ADV ' + l.c.adv.join(' ') : l.c.speed ? ' SPEED ' + +l.c.speed.toFixed(3) : ''), TXT);
        for (let x = 0; x < W; x++) img.px(x, fy, x % 8 === 0 ? C('#8a7fae') : x % 2 === 0 ? C('#4a4466') : 0);
        for (let i = r * n; i < Math.min(l.c.fr.length, (r + 1) * n); i++) { const x0 = 4 + (i - r * n) * l.cw, ox = x0 + l.lw + Math.round(l.at[i]); img.vline(x0 + l.lw, fy + 1, fy + 3, GOLD); put(img, l.c.fr[i], ox, fy); label(img, x0, fy + 6, `${i}:${l.c.dur[i]}${l.c.hit && l.c.hit[i] ? ' H' : ''}${l.c.ev && l.c.ev[i] ? ' ' + evName(l.c.ev[i]) : ''}`, DIM); }
        y += l.h;
      }
    }
    save(img, `${kind}_clips`, S);
  }
}
// ---- the group: every kind beside Straker, over the hall's dark stone (1x and 4x)
if (kinds.length > 1) {
  const list = [['HERO', HERO], ...kinds.map((k) => { const c = kindOf(NOW, k, false); return c && [k, rest(c.clips)]; }).filter(Boolean)];
  const stp = (s) => Math.max(s.img.w, 42) + 8, W = list.reduce((a, [, s]) => a + stp(s), 20), up = Math.max(...list.map(([, s]) => s.oy)) + 10, H = up + 16, img = backdrop('hall', W, H, up);
  let x = 10; for (const [t, s] of list) { put(img, s, x + s.ox, up); label(img, x, up + 5, t.slice(0, 10), TXT); x += stp(s); }
  save(img, 'group_lineup'); save(img, 'group_lineup_4x', 4);
}
