// A long sitting, played: node tools/mem_soak.mjs <what> [<seconds>] [<checkout to serve>]
// (needs no server; tools/mem_walk.mjs says what a ROOM holds, this what PLAYING does to it.) A stand-in for the player who cannot die
// walks, fights, casts and goes from room to room, and as he does so this prints what is alive (canvases and how many, pictures, sound,
// the script's own heap and its raw buffers), how much was made and thrown away since the last line (a console is not quick to take it back), and what the browser's processes really hold.
//   what: walk[:<area>,<area>...]  through every room of those areas (all) by turns, fighting in each
//         stay:<room>              one room, its foes stood up again as they fall
//         doors:<room>,<room>...   in and out of these and nothing else, as fast as the screen allows
//         book:<room>              the book, page after page, open and shut
// QUERY=lean=0 plays without the short measures (docs/MEMORY.md). WHO=1 lists who made the canvases that are alive at the end. ROWS=<n> how many lines. TICKS=<n> ticks a room.
// GPU=1 draws its canvases through the graphics process, as a console's browser does (in software here: slower, but its pictures are held the same way).
// DUMP=1 ends with the browser's own account of the page's memory (its allocators, in MB: Chromium's memory-infra).
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync) || 'chromium';
const HOME = fileURLToPath(new URL('..', import.meta.url)), [what = 'walk', secs = '50', root = HOME] = process.argv.slice(2), ROOT = resolve(root), [mode, arg = ''] = what.split(':');
const TYPE = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
const srv = createServer(async (q, s) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  try {
    const b = await readFile(join(ROOT, p === '/' ? 'index.html' : p)).catch(() => readFile(join(HOME, p))), R = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), H = { 'content-type': TYPE[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
    if (R) { const a = +R[1], z = R[2] ? +R[2] : b.length - 1; s.writeHead(206, { ...H, 'content-range': `bytes ${a}-${z}/${b.length}` }); return s.end(b.subarray(a, z + 1)); }
    s.writeHead(200, H); s.end(b);
  } catch { s.writeHead(404); s.end(); }
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
// The browser is driven by hand, not by Playwright: that turns on the browser's network inspector, which keeps a copy of what is fetched (hundreds
// of MB of it in a long walk) and is taken for a leak.
const prof = mkdtempSync(join(tmpdir(), 'soak-')), child = spawn(CHROME, ['--headless=new', '--no-sandbox', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--window-size=1920,1080', '--autoplay-policy=no-user-gesture-required', '--js-flags=--expose-gc', '--enable-precise-memory-info', ...(process.env.GPU ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const at = await new Promise((ok, no) => { let t = ''; child.stderr.on('data', (d) => { t += d; const m = /DevTools listening on (ws:\S+)/.exec(t); if (m) ok(m[1]); }); child.on('exit', () => no(new Error('no browser: ' + t.slice(-400)))); });
const ws = new WebSocket(at), wants = new Map(), ears = []; let mid = 0; await new Promise((r) => { ws.onopen = r; });
ws.onmessage = (m) => { const d = JSON.parse(m.data), w = wants.get(d.id); if (w) { wants.delete(d.id); d.error ? w[1](new Error(d.error.message)) : w[0](d.result); } else for (const f of ears) f(d); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { wants.set(++mid, [ok, no]); ws.send(JSON.stringify({ id: mid, method, params, sessionId })); });
const { targetInfos } = await send('Target.getTargets'), { sessionId } = await send('Target.attachToTarget', { targetId: targetInfos.find((t) => t.type === 'page').targetId, flatten: true }), errs = [];
ears.push((d) => { if (d.method === 'Runtime.exceptionThrown') errs.push((d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).slice(0, 300)); });
await send('Runtime.enable', {}, sessionId); await send('Page.enable', {}, sessionId);
const run = async (f, ...a) => { const r = await send('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true, userGesture: true }, sessionId); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
// the browser's processes, by what they are for, in MB of their own (pss: what is shared is shared out)
const tree = (pid) => { const kids = {}; for (const d of readdirSync('/proc')) if (/^\d+$/.test(d)) try { const s = readFileSync(`/proc/${d}/stat`, 'utf8'), pp = +s.slice(s.lastIndexOf(')') + 2).split(' ')[1]; (kids[pp] ||= []).push(+d); } catch { } const out = []; const go = (p) => { out.push(p); (kids[p] || []).forEach(go); }; go(pid); return out; };
const real = () => { const o = { page: 0, gpu: 0, rest: 0 }; for (const p of tree(child.pid)) try { const c = readFileSync(`/proc/${p}/cmdline`, 'utf8'), m = +/^Pss:\s+(\d+)/m.exec(readFileSync(`/proc/${p}/smaps_rollup`, 'utf8'))[1] / 1024; o[/type=renderer/.test(c) ? 'page' : /type=gpu/.test(c) ? 'gpu' : 'rest'] += m; } catch { } for (const k in o) o[k] = Math.round(o[k]); return o; };
const hooks = (WHO) => {
  const C = [], I = [], A = [], N = [], X = [], mk = document.createElement.bind(document), Im = window.Image, M = (window.__made = { cv: 0, cvMB: 0, pics: 0, snd: 0, nodes: 0, reads: 0 }), at = new WeakMap();
  const where = () => { const L = new Error().stack.split('\n').slice(3).map((l) => (/src\/(.+?)\?*:(\d+):\d+/.exec(l) || [])).filter((m) => m[1] && !/^assets\.js$/.test(m[1])); return L.slice(0, 2).map((m) => m[1] + ':' + m[2]).join(' < ') || 'assets.js'; };
  document.createElement = (t, o) => { const e = mk(t, o); if (/^canvas$/i.test(t)) { C.push(new WeakRef(e)); M.cv++; if (WHO) at.set(e, where()); } return e; };
  for (const k of ['width', 'height']) { const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, k); Object.defineProperty(HTMLCanvasElement.prototype, k, { ...d, set(v) { d.set.call(this, v); if (k === 'height') M.cvMB += this.width * this.height * 4e-6; } }); }
  window.Image = function (w, h) { const e = new Im(w, h); I.push(new WeakRef(e)); e.addEventListener('load', () => { M.pics += e.naturalWidth * e.naturalHeight * 4e-6; }); return e; };
  const cb = window.createImageBitmap; window.createImageBitmap = (...a) => cb.apply(window, a).then((e) => { I.push(new WeakRef(e)); return e; });   // (made from an <img>, which has been counted)
  const D = BaseAudioContext.prototype.decodeAudioData; BaseAudioContext.prototype.decodeAudioData = function (buf, ok, no) { return D.call(this, buf, (a) => { A.push(new WeakRef(a)); M.snd += a.length * a.numberOfChannels * 4e-6; ok && ok(a); }, no); };
  for (const k of ['createGain', 'createOscillator', 'createBufferSource', 'createBiquadFilter']) { const f = BaseAudioContext.prototype[k]; BaseAudioContext.prototype[k] = function () { const n = f.call(this); N.push(new WeakRef(n)); M.nodes++; return n; }; }
  const gi = CanvasRenderingContext2D.prototype.getImageData; CanvasRenderingContext2D.prototype.getImageData = function (...a) { const d = gi.apply(this, a); X.push(new WeakRef(d)); M.reads += d.data.length * 1e-6; return d; };
  const G = WebGLRenderingContext.prototype, G2 = WebGL2RenderingContext.prototype; window.__tex = 0; for (const p of [G, G2]) { const ct = p.createTexture, dt = p.deleteTexture; p.createTexture = function () { window.__tex++; return ct.call(this); }; p.deleteTexture = function (t) { if (t) window.__tex--; return dt.call(this, t); }; }
  const live = (L) => { let j = 0; const o = []; for (const r of L) { const e = r.deref(); if (e) { L[j++] = r; o.push(e); } } L.length = j; return o; }, sum = (L, f) => L.reduce((s, e) => s + f(e), 0);
  window.__alive = async () => { for (let i = 0; i < 3; i++) { gc(); await new Promise((r) => setTimeout(r, 12)); } const c = live(C);
    return { cvs: c.length, cv: sum(c, (e) => e.width * e.height * 4e-6), pic: sum(live(I), (e) => (e.naturalWidth ?? e.width) * (e.naturalHeight ?? e.height) * 4e-6), snd: sum(live(A), (a) => a.length * a.numberOfChannels * 4e-6), nodes: live(N).length, px: sum(live(X), (d) => d.data.length * 1e-6), heap: performance.memory.usedJSHeapSize * 1e-6, tex: window.__tex, dom: document.getElementsByTagName('*').length }; };
  window.__who = () => { const o = {}; for (const e of live(C)) { const k = at.get(e) || '?', q = (o[k] ||= [0, 0]); q[0]++; q[1] += e.width * e.height * 4e-6; } return Object.entries(o).sort((a, b) => b[1][0] - a[1][0]).slice(0, 30).map(([k, [n, m]]) => String(n).padStart(6) + ' canvases ' + m.toFixed(1).padStart(7) + ' MB  ' + k).join('\n'); };
};
await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${hooks})(${!!process.env.WHO})` }, sessionId);
await send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html?play=new&abil=all${process.env.QUERY ? '&' + process.env.QUERY : ''}` }, sessionId);
for (let i = 0; !(await run(() => !!(window.__game && window.__game.G.player)).catch(() => false)); i++) { if (i > 300) throw new Error('the game never began'); await new Promise((r) => setTimeout(r, 200)); }
await run(() => window.__game.stop());
await run(async (mode, arg, TICKS) => {
  const { ROOMS } = await import('/src/rooms.js'), { G, step, go } = window.__game, all = Object.values(ROOMS), wait = (n) => new Promise((r) => setTimeout(r, n));
  const areas = arg && mode === 'walk' ? arg.split(',') : [...new Set(all.map((r) => r.area || r.id))], L = mode === 'walk' ? areas.flatMap((a) => all.filter((r) => (r.area || r.id) === a).map((r) => r.id)) : arg.split(',');
  const key = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code })), KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyJ', 'KeyU', 'Space', 'KeyL', 'KeyI'];
  const off = () => KEYS.forEach((k) => key(k, false)); const S = (window.__soak = { rooms: 0, ticks: 0, i: -1, on: true, at: '' });
  const { SPELLS } = await import('/src/gear.js'), spells = Object.keys(SPELLS || {}); try { G.save.spells = [...new Set([...(G.save.spells || []), ...spells])]; } catch { /* as he is */ }
  const calm = () => { G.menu = mode === 'book' ? G.menu : null; G.shop = G.cine = G.got = null; G.warpSel = null; G.save.hp = G.save.hpMax; G.save.mp = G.save.mpMax; if (G.player.dead) { G.player.dead = 0; G.player.hp = G.save.hpMax; } };
  const bot = (t) => {
    const p = G.player; off(); let best = null, bd = 1e9; for (const e of G.enemies) { if (e.dead || e.dying) continue; const d = Math.abs(e.x - p.x) + Math.abs(e.y - p.y) * 2; if (d < bd) { bd = d; best = e; } }
    const dx = best ? best.x - p.x : Math.sin(t / 90), near = Math.abs(dx), k = Math.floor(t / 8) % 16;
    if (near > 34 || !best) key(dx > 0 ? 'ArrowRight' : 'ArrowLeft', true); if (best && bd < 120 && k % 2 === 0) key(k % 6 === 0 ? 'KeyU' : 'KeyJ', true); if (k === 5 || k === 11) key('Space', true); if (k === 9) key('KeyL', true); if (k === 13) key('KeyI', true); if (k === 3 && best) key('ArrowUp', true);
  };
  (async () => {
    while (S.on) {
      const id = L[++S.i % L.length]; S.at = id; S.rooms++; if (!ROOMS[id]) continue;
      if (mode !== 'book' || S.i === 0) { G.lock = null; G.cut = null; calm(); G.save.room = id; go(id); }
      if (mode === 'book') { const m = S.i % 24; if (m === 0) { key('Enter', true); step(1); key('Enter', false); step(2); } else { key('KeyE', true); step(1); key('KeyE', false); step(1); for (const q of ['ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowDown']) { key(q, true); step(1); key(q, false); step(1); } } if (m === 23) { G.menu = null; step(2); } S.ticks += 10; await wait(0); continue; }
      const n = mode === 'doors' ? 40 : TICKS; if (spells.length) try { G.save.spell = spells[S.i % spells.length]; } catch { /* none */ }
      for (let t = 0; t < n && S.on && G.roomId; t += 4) { calm(); bot(t); step(2); step(2); S.ticks += 4; if (t % 16 === 0) await wait(0); if (t < 40) await wait(8); }
      off();
    }
    S.done = true;
  })();
}, mode, arg, +process.env.TICKS || 480);
let top = null; const peek = setInterval(() => { const o = real(), n = o.page + o.gpu + o.rest; if (!top || n > top[0]) top = [n, o]; }, 700);   // the most there was at once, between the lines too: it is a peak that a console refuses
const N = +process.env.ROWS || 8, rows = [], t0 = Date.now(), f = (v, n) => String(Math.round(v)).padStart(n);
console.log('   s  rooms  play min | alive: canvases (MB)  pictures  sound  read px  heap  bufs  nodes  tex | made a play minute: canvases (MB)  pictures  sound  read px | processes: page  gpu  rest');
let was = null;
for (let i = 1; i <= N; i++) {
  await new Promise((r) => setTimeout(r, Math.max(0, t0 + (i * 1000 * +secs) / N - Date.now())));
  const os = real(), r = await run(async () => { const made = { ...window.__made }, a = await window.__alive(), s = window.__soak; return { ...a, made, rooms: s.rooms, ticks: s.ticks, at: s.at }; }); r.bufs = ((await send('Runtime.getHeapUsage', {}, sessionId)).backingStorageSize || 0) * 1e-6;
  const min = r.ticks / 3600, dm = was ? min - was.min : min, d = (k) => (r.made[k] - (was ? was.made[k] : 0)) / Math.max(0.01, dm); rows.push({ ...r, min, os });
  console.log(`${f((Date.now() - t0) / 1000, 4)} ${f(r.rooms, 6)} ${min.toFixed(1).padStart(9)} | ${f(r.cvs, 15)} ${('(' + Math.round(r.cv) + ')').padStart(6)} ${f(r.pic, 9)} ${f(r.snd, 6)} ${f(r.px, 8)} ${f(r.heap, 5)} ${f(r.bufs, 5)} ${f(r.nodes, 6)} ${f(r.tex, 4)} | ${f(d('cv'), 28)} ${('(' + Math.round(d('cvMB')) + ')').padStart(6)} ${f(d('pics'), 9)} ${f(d('snd'), 6)} ${f(d('reads'), 8)} | ${f(os.page, 15)} ${f(os.gpu, 4)} ${f(os.rest, 5)}  ${r.at}`);
  was = { ...r, min };
}
clearInterval(peek); console.log(`the most at once: ${top[0]} MB (page ${top[1].page}, gpu ${top[1].gpu}, rest ${top[1].rest})`);
if (process.env.DUMP) {
  await run(() => { window.__soak.on = false; }); const ev = []; let done; const over = new Promise((r) => { done = r; }); ears.push((d) => { if (d.method === 'Tracing.dataCollected') ev.push(...d.params.value); if (d.method === 'Tracing.tracingComplete') done(); });
  await send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['disabled-by-default-memory-infra'], excludedCategories: ['*'], memoryDumpConfig: { triggers: [] } } });
  await send('Tracing.requestMemoryDump', { levelOfDetail: 'detailed' }); await send('Tracing.end'); await over;
  const name = {}; for (const e of ev) if (e.name === 'process_name') name[e.pid] = e.args.name; const by = {};
  for (const e of ev) { const A = e.args?.dumps?.allocators; if (!A) continue; const o = (by[(name[e.pid] || '') + ' ' + e.pid] ||= {}); for (const [k, v] of Object.entries(A)) { const n = parseInt(v.attrs?.effective_size?.value || v.attrs?.size?.value || '0', 16) / 1048576, q = k.replace(/0x[0-9a-f]+/gi, '*').split('/').slice(0, 3).join('/'); if (n && k.split('/').length <= 3) o[q] = (o[q] || 0) + n; } }
  for (const [p, o] of Object.entries(by)) { const L = Object.entries(o).filter(([, v]) => v > 4).sort((x, y) => y[1] - x[1]).slice(0, 36); if (L.length) console.log(p + '\n' + L.map(([k, v]) => v.toFixed(0).padStart(6) + ' MB  ' + k).join('\n')); }
}
if (process.env.WHO) console.log(await run(() => window.__who()));
await run(() => { window.__soak.on = false; });
console.log(errs.length ? `ERRORS (${errs.length}):\n` + [...new Set(errs)].slice(0, 8).join('\n') : 'no page errors');
ws.close(); child.kill(); srv.close(); await new Promise((r) => { child.on('exit', r); setTimeout(r, 3000); }); try { rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the browser is still writing its last: a few files are left in the system's temporary folder */ } process.exit(0);
