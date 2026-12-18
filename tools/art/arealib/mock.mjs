// A mock room from an area's library, at the game's real proportions, with Straker standing in it.
//   node tools/art/arealib/mock.mjs <area> <outDir> [seeds=1,2,3] [scale=2]     seeded random rooms
//   node tools/art/arealib/mock.mjs <area> <outDir> scenes [scale=2]            the hand-composed rooms of tools/art/<area>/scenes.mjs
// A scene is { name, floorY?, wall, floor?, ceil?, dim?, par: [{ k, y?, dx? }], bg: [{ k, x }], plats: [{ k, run, x, y }],
//   props: [{ k, x, y?, group? }], hero: { x, y?, flip? }, w? }. View 640 x 360 (the world canvas at 1080p), floor line y = 296
// by default, so a tile row is 16 px and Straker is 64. Back layers are dimmed a step or two as the game does ("the back wall
// stays two or three steps darker than anything you can touch"): that dimming is for this mock only. Not the game's painter.
import { Img, mix, rng } from '../px.mjs';
import { hero, stand } from './scale.mjs';
import { cutPlat, layPlat, chainTile } from '../plats.mjs';
import { ENV } from '../palette.mjs';

const [area, outDir = '/tmp/arealib', arg3 = '1,2,3', arg4 = '2'] = process.argv.slice(2);
const CHAIN = (await import(`../${area}/plats.mjs`).catch(() => ({}))).chain;
const { load } = await import(`../${area}/index.mjs`);
const lib = {}; for (const g of ['parallax', 'surfaces', 'plats', 'bgobj', 'scenery', 'large']) { try { lib[g] = Object.fromEntries((await load(g)).map((it) => [it.k, it])); } catch (e) { lib[g] = {}; } }
const H = await hero(), INK = 0xff140d1f;
const dimBy = (im, t) => Img.from(im).recolor((c) => mix(c, INK, t));
const cropOf = (img) => { const b = img.bounds() || { x: 0, y: 0, w: img.w, h: img.h }; return img.crop(b.x, b.y, b.w, b.h); };
const paintCache = new Map();
const paint = (g, k) => { const key = g + ':' + k; if (!paintCache.has(key)) { const it = lib[g][k]; if (!it) throw new Error(`no ${g} "${k}" in ${area}`); const r = it.paint(); paintCache.set(key, { it, img: r.img || r, flames: r.flames || [] }); } return paintCache.get(key); };
const flame = (v, x, y) => { const F = ENV.flame; for (let j = 0; j < 6; j++) { const w = j < 2 ? 1 : j < 4 ? 2 : 3; for (let i = -w + 1; i < w; i++) v.px(x + i, y - 1 - j, F[Math.min(5, 1 + (j < 2 ? 3 : j < 4 ? 2 : 1) + (Math.abs(i) > 0 ? -1 : 0))]); } };

function render(s) {
  const W = s.w || 640, Ht = 360, floorY = s.floorY ?? 296, v = new Img(W, Ht); v.rect(0, 0, W, Ht, ENV.deep[1]);
  const tile = (im, x0, y0, x1, y1, t = 0) => { for (let y = y0; y < y1; y += im.h) for (let x = x0; x < x1; x += im.w) v.blit(t ? dimBy(im, t) : im, x, y); };
  // back wall: a surface tiled over the room, held down a step or two
  if (s.wall) tile(paint('surfaces', s.wall).img, 0, floorY % 64 - 64 + 0, W, floorY, s.dim ?? 0.38);
  for (const p of s.par || []) { const im = paint('parallax', p.k).img, y = (p.y ?? floorY) - im.h, d = p.dim ?? 0.22; for (let x = -(p.dx || 0); x < W; x += im.w) v.blit(dimBy(im, d), x, y); }
  if (s.ceil) tile(paint('surfaces', s.ceil).img, 0, 0, W, 32, 0.15);
  for (const b of s.bg || []) { const im = cropOf(paint('bgobj', b.k).img); v.blit(dimBy(im, b.dim ?? 0.12), Math.round(b.x - im.w / 2), (b.y ?? floorY) - im.h); }
  if (s.floor) { tile(paint('surfaces', s.floor).img, 0, floorY, W, Ht, 0); }
  else v.rect(0, floorY, W, Ht - floorY, ENV.stone[2]);
  const ch = chainTile(CHAIN);
  for (const p of s.plats || []) { const kd = lib.plats[p.k], im = layPlat(cutPlat(kd), p.run); if (kd.chain) for (const cx of [p.x + 2, p.x + p.run * 16 - 6]) for (let y = p.y - 16; y > -16; y -= 16) v.blit(ch, cx, y); v.blit(im, p.x, p.y); }
  for (const q of s.props || []) { const g = q.group || (lib.large[q.k] ? 'large' : 'scenery'), { it, img, flames } = paint(g, q.k), c = cropOf(img), at = it.at || 'floor', b = img.bounds() || { x: 0, y: 0 }, fy = q.y ?? floorY;
    const y0 = at === 'ceil' ? (q.y ?? 0) : at === 'wall' ? fy - (q.lift ?? 48) - c.h : fy - c.h, x0 = Math.round(q.x - c.w / 2);
    v.blit(c, x0, y0); for (const [fx, fyy] of flames) flame(v, x0 + fx - b.x, y0 + fyy - b.y); }
  const hr = s.hero || { x: 320 }; stand(v, H, hr.x, hr.y ?? floorY, { flip: hr.flip });
  return v;
}

function randomScene(seed) {
  const R = rng(seed * 7919 + 11), pick = (a) => a[Math.floor(R() * a.length)], keys = (g) => Object.keys(lib[g]), kind = (k) => lib.surfaces[k].kind;
  const walls = keys('surfaces').filter((k) => kind(k) === 'wall'), floors = keys('surfaces').filter((k) => kind(k) === 'floor'), ceils = keys('surfaces').filter((k) => kind(k) === 'ceiling');
  const opaque = keys('parallax').filter((k) => { const i = lib.parallax[k].paint(); return i.a(0, i.h - 1) > 0 && i.a(10, 3) > 0; }), sil = keys('parallax').filter((k) => !opaque.includes(k));
  const floorProps = keys('scenery').filter((k) => (lib.scenery[k].at || 'floor') === 'floor' && lib.scenery[k].layer !== 'front'), largeFloor = keys('large').filter((k) => (lib.large[k].at || 'floor') === 'floor');
  const wallProps = [...keys('scenery'), ...keys('large')].filter((k) => (lib.scenery[k] || lib.large[k]).at === 'wall');
  const sc = { name: 'seed' + seed, wall: pick(walls), floor: pick(floors), ceil: ceils.length ? pick(ceils) : null, par: [], bg: [], plats: [], props: [] };
  if (sil.length && R() < 0.5) sc.par.push({ k: pick(sil), y: 236, dim: 0.35, dx: 40 });
  if (opaque.length) sc.par.push({ k: pick(opaque), dx: Math.floor(R() * 200) });
  sc.bg.push({ k: pick(keys('bgobj')), x: 130 + R() * 380 });
  const xs = [60, 150, 240, 330, 430, 520, 600].sort(() => R() - 0.5);
  for (let i = 0; i < 2; i++) sc.props.push({ k: pick(largeFloor), x: xs.pop(), group: 'large' });
  for (let i = 0; i < 4; i++) sc.props.push({ k: pick(floorProps), x: xs.pop() ?? 300 + i * 40, group: 'scenery' });
  if (wallProps.length) sc.props.push({ k: pick(wallProps), x: 100 + R() * 440, lift: 48 + Math.floor(R() * 2) * 16 });
  const pl = keys('plats'); for (let i = 0; i < 2; i++) sc.plats.push({ k: pick(pl), run: 3 + Math.floor(R() * 3), x: 40 + Math.floor(R() * 30) * 16 + i * 0, y: 296 - 80 - i * 56 });
  sc.hero = { x: 280 + Math.floor(R() * 120) };
  return sc;
}

// the game's dark rooms: black but for a pool of sight round Straker (46 px, 130 with the Lantern); banded here as in play
function darken(v, hx, hy, r) { for (let y = 0; y < v.h; y++) for (let x = 0; x < v.w; x++) { const d = Math.hypot(x - hx, y - hy), t = d <= r * 0.55 ? 0 : d <= r * 0.8 ? 0.4 : d <= r ? 0.7 : 0.93; if (t) { const c = v.d[y * v.w + x]; v.d[y * v.w + x] = mix(c, INK, t) | 0xff000000; } } return v; }
const S = +arg4 || 2;
let scenes;
if (arg3 === 'scenes') scenes = (await import(`../${area}/scenes.mjs`)).SCENES; else scenes = arg3.split(',').map((s) => randomScene(+s));
for (const sc of scenes) { const f = `${outDir}/${area}_mock_${sc.name}.png`; render(sc).save(f, S); console.log(f, sc.wall, sc.floor, (sc.par || []).map((p) => p.k).join('+'));
  if (sc.dark) for (const r of [46, 130]) { const hr = sc.hero || { x: 320 }; darken(render(sc), hr.x, (hr.y ?? sc.floorY ?? 296) - 30, r).save(`${outDir}/${area}_mock_${sc.name}_dark${r}.png`, S); } }
