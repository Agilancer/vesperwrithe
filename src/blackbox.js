// What the game was at when the browser fell over. The owner plays on a console, which has no developer's tools and says only "Out of Memory"
// (docs/MEMORY.md). So every few seconds a line is kept in the browser's own storage: how long the page has been open, the rooms he has come
// through, the music. A page that is closed says so; one that fell over could not, and the next page to open finds its line and keeps it
// among the last FEW. The address with ?report at its end shows them, and what this browser calls itself. Nothing is sent anywhere.
import { G } from './state.js';
import { LEAN } from './assets.js';
import { musicNow } from './audio.js';

const NOW = 'vesperwrithe-box', FELL = 'vesperwrithe-falls', FEW = 6, EVERY = 5000, ROOMS_KEPT = 8;
const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* no storage: nothing is kept */ } };
const build = () => new Date(document.lastModified).toISOString().slice(0, 16).replace('T', ' ');   // when this copy of the game was published, by its page's own date

// called once as the page opens (src/main.js boot)
export function boxStart() {
  const was = get(NOW); if (was && was.open) put(FELL, [was, ...(get(FELL) || [])].slice(0, FEW));
  const box = { open: true, at: new Date().toISOString().slice(0, 16).replace('T', ' '), build: build(), min: 0, rooms: 0, last: [], music: null, lean: LEAN }, t0 = performance.now();
  const note = () => { box.min = Math.round((performance.now() - t0) / 6000) / 10; box.music = musicNow(); const id = G.roomId; if (id && id !== box.last[0]) { box.rooms++; box.last = [id, ...box.last].slice(0, ROOMS_KEPT); } put(NOW, box); };
  note(); setInterval(note, EVERY);
  addEventListener('pagehide', () => { box.open = false; note(); }); addEventListener('pageshow', (e) => { if (e.persisted) { box.open = true; note(); } });
}
// ?report: read off a television, so in large plain letters
export function report() {
  const q = performance.memory, L = ['VESPERWRITHE: WHAT THE BROWSER SAYS', '', 'BROWSER  ' + navigator.userAgent, 'THIS COPY  ' + build() + '   SHORT MEASURES  ' + (LEAN ? 'ON' : 'OFF'),
    `SCREEN  ${innerWidth} x ${innerHeight} at ${devicePixelRatio}   MEMORY  ${navigator.deviceMemory || '?'} GB   SCRIPT LIMIT  ${q ? Math.round(q.jsHeapSizeLimit / 1048576) + ' MB' : '?'}`, ''];
  const falls = get(FELL) || [], was = get(NOW); if (was && was.open) falls.unshift(was);
  L.push(falls.length ? 'PAGES THAT ENDED WITHOUT BEING CLOSED, THE LATEST FIRST' : 'NO PAGE HAS ENDED WITHOUT BEING CLOSED.');
  for (const f of falls) L.push('', `${f.at}   ${f.min} MINUTES   ${f.rooms} ROOMS   MUSIC ${f.music || 'NONE'}   SHORT MEASURES ${f.lean ? 'ON' : 'OFF'}   COPY ${f.build}`, '   ' + (f.last.length ? f.last.join(' < ') : 'AT THE TITLE'));
  document.body.replaceChildren(Object.assign(document.createElement('pre'), { textContent: L.join('\n') }));
  document.body.firstChild.style.cssText = 'margin:0;padding:32px;font:20px/1.5 monospace;white-space:pre-wrap;color:#dfe6f2;background:#04030c;min-height:100vh;box-sizing:border-box;overflow:auto';
}
