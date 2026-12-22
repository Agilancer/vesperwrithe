// Review sheets for a boss, filmed from the game itself (its own arena, its own think and draw), the working tree
// beside a Git revision:
//
//   node tools/boss_sheets.mjs <out dir> <area> [<base revision>]      (TICKS=3600 the length of the filmed fight;
//                                                                       ONLY=<regex> keeps the strip to those clips;
//                                                                       SEED=<n> another fight: the dice are seeded)
//
// It serves the working tree (and a checkout of the base revision) on free ports by itself, sets Straker in the boss's
// room, wakes the boss and fights it to the death with a scripted hero who cannot die: he stands near, at mid range,
// far off, behind and overhead in turn so every blow is chosen, and the boss is cut down in even steps so every phase
// is seen; in close he swings his own sword, so guards and things a blade can break are met. Every call of F.strike
// is recorded. Written, for the revised boss (and `old_...` for the base revision):
//   <area>_lineup       Straker, the original and the revised boss at rest on one ground line, both facings (rules
//                       every 16 px, Straker's 64 marked), the two hit flashes, 1x and _4x. The mirrored frame is
//                       compared with the flipped one pixel by pixel (the report says how far they differ)
//   <area>_arena_<n>    frames of the real fight at 1x (the world as the game draws it, 640 x 360): at rest, and for
//                       every clip its first frame (the wind-up) and its first striking tick. _4x of the first
//   <area>_strip_<n>    (2x) every frame of every clip the fight showed, in the clip's order, with the origin (gold
//                       cross), the body box (green) and every F.strike box the frame carried (red)
//   <area>_play_<name>  (1x) each move filmed every third tick from its first frame until he is at rest again: the
//                       playback, with the boxes on it, for judging weight, timing and feet
//   <area>_report.txt   clips and frames seen, the largest frame, the atlas, strike boxes that never touch the
//                       frame's own pixels, how far a planted frame slid, and the flip check
import fs from 'node:fs';
import os from 'node:os';
import net from 'node:net';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { Img, C } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';
import { label } from './art/bosses/_kit1.mjs';

const [out, area, base] = process.argv.slice(2);
if (!out || !area) throw new Error('node tools/boss_sheets.mjs <out dir> <area> [<base revision>]');
fs.mkdirSync(out, { recursive: true });
const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), TICKS = +process.env.TICKS || 3600, ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null;
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(fs.existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(fs.existsSync);

// ---------------------------------------------------------------- serving a tree
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const servers = [];
async function serve(dir) {
  const port = await freePort(), pr = spawn('python3', [path.join(dir, 'tools/serve.py'), String(port)], { stdio: 'ignore' }); servers.push(pr);
  for (let i = 0; i < 60; i++) { try { await fetch(`http://127.0.0.1:${port}/index.html`); return port; } catch { await new Promise((r) => setTimeout(r, 100)); } }
  throw new Error('no server for ' + dir);
}
function baseTree(rev) {
  const sha = execFileSync('git', ['rev-parse', rev], { cwd: HERE }).toString().trim(), dir = path.join(os.tmpdir(), 'vw_base_' + sha.slice(0, 12));
  if (!fs.existsSync(path.join(dir, 'index.html'))) { fs.rmSync(dir, { recursive: true, force: true }); execFileSync('git', ['worktree', 'prune'], { cwd: HERE }); execFileSync('git', ['worktree', 'add', '--detach', dir, sha], { cwd: HERE, stdio: 'ignore' }); }
  return dir;
}

// ---------------------------------------------------------------- the film (in the page)
async function film(port, tag) {
  const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } }), errs = [];
  page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.stop());
  const res = await page.evaluate(async ({ area, TICKS }) => {
    const FO = await import('/src/foes.js'), AS = await import('/src/assets.js'), { ROOMS } = await import('/src/rooms.js'), W = await import('/src/world.js'), M = await import('/src/main.js').catch(() => ({}));
    const B = FO.BOSSES[area], F = FO.F, G = window.__game.G; if (!B) return { error: 'no boss ' + area };
    // its room: the field it waits in, or the arena of its land
    let rid = B.field && B.field.room; if (!rid) for (const id in ROOMS) if (ROOMS[id].kind === 'boss' && ROOMS[id].area === area) rid = id;
    return { rid };
  }, { area, TICKS });
  if (res.error) throw new Error(res.error);
  await page.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all&${res.rid ? 'room=' + res.rid : 'arena=' + area}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.stop());
  const data = await page.evaluate(async ({ area, TICKS, SEED }) => {
    const FO = await import('/src/foes.js'), AS = await import('/src/assets.js'), IN = await import('/src/input.js'), F = FO.F, B = FO.BOSSES[area], G = window.__game.G, p = G.player, step = window.__game.step;
    { let sd = SEED >>> 0; Math.random = () => { sd = (sd + 0x6d2b79f5) >>> 0; let q = sd; q = Math.imul(q ^ (q >>> 15), q | 1); q ^= q + Math.imul(q ^ (q >>> 7), q | 61); return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }   // the same fight every time
    const atl = FO.atlasOf(B); for (let i = 0; i < 400 && !AS.need(atl); i++) await new Promise((r) => setTimeout(r, 25));
    step(2);
    let e = G.enemies.find((z) => z.boss && z.area === area), spawned = false;
    if (!e) { e = FO.spawnBoss(area, p.x + 200, p.y, 3); spawned = true; }
    if (!e) return { error: 'no boss entity' };
    const world = document.getElementById('world');
    // ---- recording
    const strikes = []; const s0 = F.strike;
    F.strike = function (en, bx, dmg) { strikes.push({ own: en === e, x: en.face > 0 ? en.x + bx[0] : en.x - bx[0] - bx[2], y: en.y + bx[1], w: bx[2], h: bx[3] }); return s0.call(F, en, bx, dmg); };
    const OW = 1200, OH = 760, OX = 600, OY = 560, oc = document.createElement('canvas'); oc.width = OW; oc.height = OH; const ox = oc.getContext('2d', { willReadFrequently: true }); ox.imageSmoothingEnabled = false;
    const cc = document.createElement('canvas'), cx2 = cc.getContext('2d');
    const WIN = Math.min(OX, Math.max(300, (B.w || 8) * 2 + 240));   // things it draws further off than this (a plinth left behind) are not part of the frame
    function sprite(face, flash) {
      const f0 = e.face, fl0 = e.flash; if (face) e.face = face; if (flash !== undefined) e.flash = flash;
      ox.clearRect(0, 0, OW, OH); try { if (B.draw) B.draw(ox, e, OX, OY, F); else F.drawAnim(ox, e, OX, OY); } catch (er) { e.face = f0; e.flash = fl0; return null; }
      const face1 = e.face; e.face = f0; e.flash = fl0;
      const d = ox.getImageData(0, 0, OW, OH).data; let x0 = OW, y0 = OH, x1 = -1, y1 = -1;
      for (let y = 0; y < OH; y++) for (let x = OX - WIN; x < OX + WIN; x++) if (d[(y * OW + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) return null; cc.width = x1 - x0 + 1; cc.height = y1 - y0 + 1; cx2.clearRect(0, 0, cc.width, cc.height); cx2.drawImage(oc, x0, y0, cc.width, cc.height, 0, 0, cc.width, cc.height);
      let soft = 0; for (let i = 3; i < d.length; i += 4) if (d[i] && d[i] < 255) soft++;
      return { url: cc.toDataURL(), ox: OX - x0, oy: OY - y0, face: face1, soft };
    }
    const shot = () => { const c = document.createElement('canvas'); c.width = world.width; c.height = world.height; c.getContext('2d').drawImage(world, 0, 0); return { url: c.toDataURL(), cx: Math.round(G.cam.x), cy: Math.round(G.cam.y), ex: e.x, ey: e.y, px: p.x, py: p.y }; };
    const crop = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const sx = Math.round(e.x - G.cam.x - w / 2), bb = FO.box(e), sy = Math.round(Math.min(e.y, bb[1] + bb[3]) - G.cam.y - h + 46); c.getContext('2d').drawImage(world, sx, sy, w, h, 0, 0, w, h); return { url: c.toDataURL(), wx: sx + Math.round(G.cam.x), wy: sy + Math.round(G.cam.y) }; };
    const REST = /^(idle|walk|drift|hover|fly|glide|float|stand|prowl|swim|wait|pace|follow|mirror|run|guard)/i;
    const stateOf = () => String(e.dying ? 'death' : typeof e.st === 'string' ? e.st : e.state ?? e.anim ?? '?'), animOf = () => (F.an(e) ? e.anim : null);
    const caps = new Map(), order = [], arena = [], plays = {}, seenClip = {}, seenStrike = {}, slide = {};
    let play = null, moving = false, fell = false, lastState = '', stTicks = 0, rest = null, floorY = e.y, lastKey = '', lastX = e.x, lineup = null;
    e.asleep = false; p.x = e.x - 150; if (!spawned) p.y = e.y; floorY = p.y;
    const SCRIPT = [[-90, 0, 1], [-170, 0, 0], [-300, 0, 0], [90, 0, 1], [-120, 1, 0], [-60, 0, 1], [240, 0, 0], [-220, 0, 1]];   // where he stands (from the boss, x; overhead?; swinging?)
    const hitEvery = Math.max(60, Math.floor(TICKS / 13)); let dead = false, endT = 0, p2 = false;
    const open = () => { if ('openT' in e) e.openT = 60; };   // the film's own cuts land in his opening (src/bosses/openings.js): shut, he would lose a scratch and never his last point
    for (let t = 0; t < TICKS + 900; t++) {
      // the scripted hero
      p.hp = p.hpMax = 99999; p.dead = false;
      const sc = SCRIPT[Math.floor(t / 170) % SCRIPT.length];
      if (!e.dying && t % 170 === 0) { p.x = Math.max(40, Math.min(G.rw - 40, e.x + sc[0])); p.vx = 0; }
      if (!e.dying && sc[1]) { p.y = floorY - 84; p.vy = 0; }
      // in close he fights for real: he faces the boss and swings his own sword (so guards, parries and things that a
      // blade can break are met as a player meets them); every other bout he jumps as he swings (things hung overhead)
      if (IN.force) { const sw = !e.dying && sc[2] && t % 26 < 3, jp = !e.dying && sc[2] && Math.floor(t / 170) % 2 === 1 && t % 78 < 5; IN.force({ attack: sw, jump: jp }); if (sc[2] && Math.abs(e.x - p.x) > 4) p.face = Math.sign(e.x - p.x); }
      if (!e.dying && t > 60 && t % hitEvery === 0 && t <= TICKS) { open(); FO.hitFoe(e, { dmg: Math.ceil(e.hpMax * 0.055), cls: 'slash', kind: 'sword', hits: new Set() }, p, () => {}); G.freeze = 0; }
      if (t > TICKS && !e.dying && !e.dead && e.hp > 0 && (t - TICKS) % 30 === 1) { open(); FO.hitFoe(e, { dmg: 9999999, cls: 'slash', kind: 'sword', hits: new Set() }, p, () => {}); G.freeze = 0; }
      strikes.length = 0; G.shake = 0;
      try { step(1); } catch (er) { return { error: 'tick ' + t + ': ' + String(er && er.stack || er).slice(0, 600) }; }
      if (e.dead || !G.enemies.includes(e) || (e.remains === true && e.dying) || e.st === 'remains') { dead = true; endT = t; break; }   // (some lords stay lying in their room)
      if (e.hp <= e.hpMax / 2) p2 = true;
      const st = stateOf(), an = animOf(), fr = an ? F.frame(e) : 0;
      if (st !== lastState) { lastState = st; stTicks = 0; } else stTicks++;
      const clip = (an || st) + (e.dying && an !== 'death' && !/death|die|fall|crumble/.test(an || '') ? '' : ''), key = an ? `${an}:${fr}` : `${st}:${Math.min(11, Math.floor(stTicks / 10))}`;
      const own = strikes.filter((s) => s.own), zaps = strikes.filter((s) => !s.own);
      // every new frame of every clip, once
      if (!caps.has(key)) { const s = sprite(); if (s) { const bb = FO.box(e); caps.set(key, { key, clip: an || st, fr: an ? fr : Math.min(11, Math.floor(stTicks / 10)), state: st, t, ...s, box: [s.face > 0 ? bb[0] - e.x : e.x - bb[0] - bb[2], bb[1] - e.y, bb[2], bb[3]], strikes: [], p2 }); order.push(key); } }
      const cap = caps.get(key);
      if (cap) for (const s of own) { const r = [Math.round(cap.face > 0 ? s.x - e.x : e.x - s.x - s.w) * (e.face === cap.face ? 1 : 1), Math.round(s.y - e.y), s.w, s.h], k = r.join(','); if (e.face === cap.face && !cap.strikes.some((q) => q.join(',') === k) && cap.strikes.length < 6) cap.strikes.push(r); }
      // a planted clip must not slide: how far the boss moved while one frame of a rest clip showed
      if (key === lastKey && an && /idle|stuck|hold|wind/i.test(an)) slide[an] = Math.max(slide[an] || 0, Math.abs(e.x - lastX)); lastKey = key; lastX = e.x;
      // at rest: the lineup's frames
      if (!lineup && t > 40 && !e.dying && an && /idle|hover|fly|float/.test(an) && !own.length) { lineup = { r: sprite(1), l: sprite(-1), h1: sprite(1, 6), h2: sprite(1, 2), box: (() => { const bb = FO.box(e); return [e.face > 0 ? bb[0] - e.x : e.x - bb[0] - bb[2], bb[1] - e.y, bb[2], bb[3]]; })() }; arena.push({ name: 'at rest', ...shot() }); }
      // the fight itself: the first frame of every clip, and its first striking tick
      const ck = (an || st) + (p2 ? ' (2)' : '');
      if (!seenClip[ck] && !REST.test(an || st) && arena.length < 60) { seenClip[ck] = 1; arena.push({ name: ck + ' starts', ...shot() }); }
      if (strikes.length && !seenStrike[ck] && arena.length < 60) { seenStrike[ck] = 1; arena.push({ name: ck + ' strikes', boxes: strikes.map((s) => [s.x, s.y, s.w, s.h, s.own ? 1 : 0]), ...shot() }); }
      // the playback of each move: every third tick from its first frame until he is at rest again
      const resting = REST.test(st) && !e.dying;
      if (resting) moving = false;
      else if (!moving || (e.dying && !fell)) { moving = true; fell = e.dying; const name = st + (p2 ? '_2' : ''); if (!plays[name] && Object.keys(plays).length < 40) play = plays[name] = { name, frames: [], t0: t }; }
      if (play) {
        if ((t - play.t0) % 3 === 0 && play.frames.length < 60) { const bb = FO.box(e), c = crop(380, 250); play.frames.push({ ...c, t: t - play.t0, lab: (an || st) + (an ? ' ' + fr : ''), ex: e.x, ey: e.y, box: [bb[0], bb[1], bb[2], bb[3]], boxes: strikes.map((s) => [s.x, s.y, s.w, s.h, s.own ? 1 : 0]) }); }
        if (resting || t - play.t0 > 330) play = null;
      }
    }
    F.strike = s0; if (IN.force) IN.force(null);
    const A = AS.ART.atlases[atl], fr = A ? Object.values(A.frames) : [];
    // clips the fight never showed: their frames straight from the atlas (no boxes: nothing struck)
    const K = A && A.kinds && A.kinds[B.id];
    if (K) for (const [an, m] of Object.entries(K)) { if (!Array.isArray(m.frames)) continue; m.frames.forEach((fn, i) => { const key = `${an}:${i}`; if (caps.has(key) || !A.frames[fn]) return;
      ox.clearRect(0, 0, OW, OH); AS.draw(ox, atl, fn, OX, OY, false); const f = A.frames[fn]; cc.width = f.w; cc.height = f.h; cx2.clearRect(0, 0, f.w, f.h); cx2.drawImage(oc, OX - f.ox, OY - f.oy, f.w, f.h, 0, 0, f.w, f.h);
      caps.set(key, { key, clip: an, fr: i, state: an, t: -1, url: cc.toDataURL(), ox: f.ox, oy: f.oy, face: 1, soft: 0, box: [-(B.w || 8), -(B.h || 40), (B.w || 8) * 2, B.h || 40], strikes: [], unseen: true }); order.push(key); }); }
    return { caps: order.map((k) => caps.get(k)), arena, plays: Object.values(plays), lineup, dead, endT, slide, stats: { w: B.w || 8, h: B.h || 40, name: B.name, hp: B.hp, atlas: A ? [A.img.width, A.img.height, fr.length] : null, big: fr.reduce((m, f) => (f.w * f.h > m[0] * m[1] ? [f.w, f.h] : m), [0, 0]), room: G.roomId, view: [world.width, world.height] } };
  }, { area, TICKS, SEED: +process.env.SEED || 7 });
  await b.close();
  if (data.error) throw new Error(tag + ': ' + data.error);
  data.errs = errs; return data;
}

// ---------------------------------------------------------------- composing the sheets
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bs_'));
let seq = 0; const png = (url) => { const f = path.join(tmp, `i${seq++}.png`); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); const im = readPng(f); fs.rmSync(f); return im; };
const RED = C('#ff3060'), ORANGE = C('#ff9a30'), GREEN = C('#40e080'), GOLD = C('#f7d564'), TXT = C('#e8e0f0'), DIM = C('#8a809a'), BG = C('#2b2840'), BG2 = C('#34314c');
const rect = (img, x, y, w, h, c) => { for (let i = 0; i < w; i++) { img.px(x + i, y, c); img.px(x + i, y + h - 1, c); } for (let j = 0; j < h; j++) { img.px(x, y + j, c); img.px(x + w - 1, y + j, c); } };
const save = (img, name, s = 1) => { const f = path.join(out, name + '.png'); img.save(f, s); console.log('wrote', f, img.w * s, 'x', img.h * s); };
const heroAt = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/art.json'), 'utf8')).atlases.hero, heroSheet = readPng(path.join(HERE, 'assets', heroAt.src));
const HERO = (() => { const f = heroAt.frames.idle_0; return { img: heroSheet.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy }; })();
const put = (img, s, x, y, flip = false) => img.blit(s.img, flip ? x - (s.img.w - s.ox) : x - s.ox, y - s.oy, { flip });

function strips(D, pre) {
  const S = 2, rows = new Map();
  for (const c of D.caps) { if (ONLY && !ONLY.test(c.clip)) continue; c.img = png(c.url); if (!rows.has(c.clip)) rows.set(c.clip, []); rows.get(c.clip).push(c); }
  const lay = [...rows.entries()].map(([clip, fr]) => {
    fr.sort((a, b) => a.fr - b.fr);
    const ext = (f) => { let l = f.ox, r = f.img.w - f.ox, u = f.oy, d = f.img.h - f.oy; const m = [l + 60, r + 60, u + 40, d + 20]; for (const q of [f.box, ...f.strikes]) { const x0 = f.face > 0 ? q[0] : -(q[0] + q[2]); l = Math.max(l, Math.min(m[0], -x0 + 2)); r = Math.max(r, Math.min(m[1], x0 + q[2] + 2)); u = Math.max(u, Math.min(m[2], -q[1] + 2)); d = Math.max(d, Math.min(m[3], q[1] + q[3] + 2)); } return { l, r, u, d }; };
    const E = fr.map(ext), lw = Math.max(...E.map((q) => q.l)) + 4, cw = lw + Math.max(...E.map((q) => q.r)) + 4, up = Math.max(...E.map((q) => q.u)) + 9, dn = Math.max(...E.map((q) => q.d)) + 9, per = Math.max(1, Math.floor(1000 / cw));
    return { clip, fr, cw, lw, up, h: up + dn, per, nr: Math.ceil(fr.length / per) };
  });
  // pages no taller than 950 px (1900 at 2x)
  const pages = [[]]; let hh = 0; for (const l of lay) { const h = l.h * l.nr; if (hh + h > 950 && pages[pages.length - 1].length) { pages.push([]); hh = 0; } pages[pages.length - 1].push(l); hh += h; }
  pages.forEach((pg, pi) => {
    if (!pg.length) return;
    const W = Math.max(...pg.map((l) => Math.min(l.fr.length, l.per) * l.cw)) + 4, H = pg.reduce((a, l) => a + l.h * l.nr, 0), img = new Img(W, H); img.rect(0, 0, W, H, BG); const marks = []; let y = 0;
    for (const l of pg) for (let r = 0; r < l.nr; r++) {
      const fy = y + l.up; img.hline(0, W - 1, fy, C('#4a4466')); if (r === 0) label(img, 2, y + 1, l.clip + (l.fr.every((q) => q.unseen) ? ' (NOT SEEN IN THE FIGHT)' : ''), TXT);
      for (let i = r * l.per; i < Math.min(l.fr.length, (r + 1) * l.per); i++) { const f = l.fr[i], cx = (i - r * l.per) * l.cw + l.lw; if (((i + r) & 1)) img.fill(cx - l.lw, y, cx - l.lw + l.cw - 1, y + l.h - 1, (x, yy) => (yy === fy ? 0 : BG2)); img.hline(cx - l.lw, cx - l.lw + l.cw - 1, fy, C('#4a4466')); put(img, f, cx, fy); label(img, cx - l.lw + 2, y + l.h - 7, `${f.fr}${f.strikes.length ? ' H' : ''}${f.face < 0 ? ' L' : ''}${f.unseen ? ' -' : ''}`, DIM); marks.push({ cx, fy, f }); }
      y += l.h;
    }
    const big = img.scale(S);
    for (const { cx, fy, f } of marks) {
      const bx = (q) => (f.face > 0 ? q[0] : -(q[0] + q[2]));
      rect(big, (cx + bx(f.box)) * S, (fy + f.box[1]) * S, f.box[2] * S, f.box[3] * S, GREEN);
      for (const q of f.strikes) rect(big, (cx + bx(q)) * S, (fy + q[1]) * S, q[2] * S, q[3] * S, RED);
      for (let d = -4; d <= 4; d++) { big.px(cx * S + d, fy * S, GOLD); big.px(cx * S, fy * S + d, GOLD); }
    }
    save(big, `${pre}${area}_strip_${pi + 1}`);
  });
}
function arenas(D, pre) {
  const [vw, vh] = D.stats.view, list = D.arena.filter((a) => !ONLY || ONLY.test(a.name) || a.name === 'at rest');
  for (let i = 0; i < list.length; i += 4) {
    const part = list.slice(i, i + 4), img = new Img(vw * 2 + 2, (vh + 9) * Math.ceil(part.length / 2)); img.rect(0, 0, img.w, img.h, C('#140d1f'));
    part.forEach((a, k) => { const x = (k % 2) * (vw + 2), y = ((k / 2) | 0) * (vh + 9), im = png(a.url); img.blit(im, x, y + 8); label(img, x + 2, y + 1, a.name, TXT);
      for (const q of a.boxes || []) rect(img, x + Math.round(q[0] - a.cx), y + 8 + Math.round(q[1] - a.cy), q[2], q[3], q[4] ? RED : ORANGE); if (i === 0 && k === 0) { const cx = Math.max(0, Math.min(vw - 240, Math.round((a.ex + a.px) / 2 - a.cx - 120))), cy = Math.max(0, Math.min(vh - 150, Math.round(a.ey - a.cy - 130))); save(im.crop(cx, cy, 240, 150), `${pre}${area}_arena_4x`, 4); } });
    save(img, `${pre}${area}_arena_${i / 4 + 1}`);
  }
}
function plays(D, pre) {
  for (const pl of D.plays) {
    if (ONLY && !ONLY.test(pl.name)) continue; if (pl.frames.length < 2) continue;
    const cw = 380, ch = 250, per = 5, n = pl.frames.length, img = new Img(per * (cw + 1), Math.ceil(n / per) * (ch + 8)); img.rect(0, 0, img.w, img.h, C('#140d1f'));
    pl.frames.forEach((f, i) => { const x = (i % per) * (cw + 1), y = ((i / per) | 0) * (ch + 8), im = png(f.url); img.blit(im, x, y + 7); label(img, x + 2, y + 1, `T${f.t} ${f.lab}`, TXT);
      const R = (q, c) => { const x0 = Math.round(q[0] - f.wx), y0 = Math.round(q[1] - f.wy); if (x0 > -q[2] && x0 < cw && y0 > -q[3] && y0 < ch) for (let k = 0; k < q[2]; k++) { if (x0 + k >= 0 && x0 + k < cw) { if (y0 >= 0) img.px(x + x0 + k, y + 7 + y0, c); if (y0 + q[3] - 1 < ch) img.px(x + x0 + k, y + 7 + y0 + q[3] - 1, c); } } for (let k = 0; k < q[3]; k++) { if (y0 + k >= 0 && y0 + k < ch) { if (x0 >= 0 && x0 < cw) img.px(x + x0, y + 7 + y0 + k, c); if (x0 + q[2] - 1 >= 0 && x0 + q[2] - 1 < cw) img.px(x + x0 + q[2] - 1, y + 7 + y0 + k, c); } } };
      R(f.box, GREEN); for (const q of f.boxes) R(q, q[4] ? RED : ORANGE); });
    save(img, `${pre}${area}_play_${pl.name.replace(/[^\w]+/g, '_')}`);
  }
}
function lineup(NEW, OLD) {
  const L = NEW.lineup; if (!L || !L.r) { console.log('no frame at rest for the lineup'); return ''; }
  const im = (s) => s && { img: png(s.url), ox: s.ox, oy: s.oy }, r = im(L.r), l = im(L.l), h1 = im(L.h1), h2 = im(L.h2), o = OLD && OLD.lineup && im(OLD.lineup.r);
  const cols = [['HERO', HERO, false], ...(o ? [['ORIGINAL', o, false]] : []), ['REVISED', r, false], ['FACING LEFT', l, false], ['HERO L', HERO, true], ['HIT 1', h1, false], ['HIT 2', h2, false]].filter((c) => c[1]);
  const wOf = (s) => Math.max(s.img.w, 40) + 14, W = cols.reduce((a, [, s]) => a + wOf(s), 16), up = Math.max(...cols.map(([, s]) => s.oy)) + 12, H = up + 22, fy = up;
  const img = new Img(W, H); img.rect(0, 0, W, H, C('#3a3550'));
  for (let y = fy; y > 0; y -= 16) img.hline(0, W - 1, y, C('#47415e')); img.hline(0, W - 1, fy - 64, C('#6a5f88'));
  const marks = []; let x = 8; for (const [t, s, fl] of cols) { const cx = x + 7 + (fl ? s.img.w - s.ox : s.ox); put(img, s, cx, fy, fl); label(img, x + 2, fy + 4, t, TXT); label(img, x + 2, fy + 11, `${s.img.h} PX`, DIM); if (t === 'REVISED' || t === 'FACING LEFT') marks.push([cx, t]); x += wOf(s); }
  img.hline(0, W - 1, fy, C('#8a7fae'));
  for (const [cx, t] of marks) { const q = L.box, x0 = t === 'REVISED' ? q[0] : -(q[0] + q[2]); rect(img, cx + x0, fy + q[1], q[2], q[3], GREEN); }
  save(img, `${area}_lineup`); save(img, `${area}_lineup_4x`, 4);
  // the flip: the frame drawn facing left against the right-facing frame mirrored about the feet
  let diff = 0, n = 0; const A = r, Bm = l; for (let y = -A.oy; y < A.img.h - A.oy; y++) for (let xx = -(A.img.w - A.ox) - 2; xx < A.ox + 2; xx++) { const a = A.img.get(A.ox - xx - 1, y + A.oy), bq = Bm.img.get(xx + Bm.ox, y + Bm.oy); if ((a >>> 24) || (bq >>> 24)) { n++; if (a !== bq) diff++; } }
  return `flip: facing left differs from the mirrored right-facing frame in ${diff} of ${n} pixels${diff ? ' (a boss that draws world-fixed things, or an asymmetric origin)' : ' (exact)'}\n`;
}
function report(D, tag) {
  let s = `${tag}: ${D.stats.name} in ${D.stats.room}; body box ${D.stats.w * 2} x ${D.stats.h}; atlas ${D.stats.atlas ? D.stats.atlas.slice(0, 2).join(' x ') + ', ' + D.stats.atlas[2] + ' frames' : '?'}; largest frame ${D.stats.big.join(' x ')}\n`;
  s += `  fight: ${D.dead ? 'died at tick ' + D.endT : 'NOT DEAD at the end of the film'}; ${D.caps.length} frames of ${new Set(D.caps.map((c) => c.clip)).size} clips seen; ${D.errs.length ? 'CONSOLE ERRORS:\n    ' + [...new Set(D.errs)].slice(0, 8).join('\n    ') : 'no console errors'}\n`;
  const clips = {}; for (const c of D.caps) (clips[c.clip] = clips[c.clip] || []).push(c);
  const un = Object.entries(clips).filter(([, v]) => v.every((c) => c.unseen)).map(([k]) => k); if (un.length) s += `  never played in this fight (try another SEED, or the move is dead code): ${un.join(', ')}\n`;
  s += '  clips: ' + Object.entries(clips).map(([k, v]) => `${k} ${v.length}${v.some((c) => c.strikes.length) ? 'H' : ''}`).join(', ') + '\n';
  const soft = D.caps.filter((c) => c.soft > 0); if (soft.length) s += `  SOFT PIXELS (alpha between 0 and 255) in ${soft.length} frames, e.g. ${soft.slice(0, 5).map((c) => c.key + ' x' + c.soft).join(', ')}\n`;
  // a strike box that never meets the frame's own pixels is a blow from thin air
  const air = []; for (const c of D.caps) for (const q of c.strikes) { const im = c.img || (c.img = png(c.url)); const x0 = (c.face > 0 ? q[0] : -(q[0] + q[2])) + c.ox, y0 = q[1] + c.oy; let hit = 0; for (let y = Math.max(0, y0); y < Math.min(im.h, y0 + q[3]) && !hit; y++) for (let x = Math.max(0, x0); x < Math.min(im.w, x0 + q[2]); x++) if (im.a(x, y)) { hit = 1; break; } if (!hit) air.push(`${c.key} [${q.join(' ')}]`); }
  if (air.length) s += `  STRIKE BOXES CLEAR OF THE FRAME'S PIXELS (${air.length}): ${air.slice(0, 10).join('; ')}\n`;
  const sl = Object.entries(D.slide).filter(([, v]) => v > 0.01); if (sl.length) s += `  slid while a held frame showed: ${sl.map(([k, v]) => `${k} ${v.toFixed(2)} px/tick`).join(', ')}\n`;
  return s;
}

try {
  const port = await serve(HERE), NEW = await film(port, 'revised');
  let OLD = null; if (base) { try { OLD = await film(await serve(baseTree(base)), 'original'); } catch (er) { console.log('the base revision could not be filmed:', String(er).slice(0, 200)); } }
  let rep = lineup(NEW, OLD);
  strips(NEW, ''); arenas(NEW, ''); plays(NEW, ''); rep = report(NEW, 'REVISED') + rep;
  if (OLD) { strips(OLD, 'old_'); rep += report(OLD, 'ORIGINAL'); }
  fs.writeFileSync(path.join(out, `${area}_report.txt`), rep); console.log(rep);
} finally { for (const s of servers) s.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
