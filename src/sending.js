// WHAT LORD VELSCOUR'S PROJECTOR SHOWS: the pieces every scene of his is made of, wherever it is thrown (the prologue, src/prologue.js;
// the castle's, src/castlescenes.js). The first two, over the moat and at the castle's gate, draw their own (src/gatescene.js,
// src/keepgate.js) and these are drawn as they are.
//
//   THE MAN, by the wrong lens: a clip of the pack `velscour_man` on six steps of red light, in scan lines.  const m = man('idle'); as(m, 'talk', flip);
//     sendTick(Q) each tick; drawMan(w, m, x, y): his soles at (x, y) in the view. m.in 0..1 he is drawn in from his boots up, m.out 0..1 he breaks up.
//   THE GREAT HEAD, by the right one: Q = sending(); drawHead(w, Q, x, y, flip): its corner; it looks west, or east with flip. mouthOf(x, y, flip)
//   Q.jawT, Q.mood ('calm' | 'hard' | 'rage' | 'shut'), Q.tear, Q.shut, Q.head as in src/gatescene.js; ring(Q, loud) what a shout throws off.
//   THE MACHINE ITSELF, brass and black iron on three legs (pack `prologue`'s m_off, m_on, m_next): Gribb's, who is never seen.
import { G, clamp } from './state.js';
import { ART, need, draw, veil, canvasOf } from './assets.js';
import { sfx, voice } from './audio.js';
import { VELSCOUR } from './cine.js';
import { drawSending } from './gatescene.js';

export const RED = [[23, 8, 26], [86, 14, 34], [138, 22, 40], [210, 67, 58], [238, 122, 85], [255, 226, 190]];
export const GRIBB = { name: 'GRIBB', voice: 'gribb', col: '#c8c0a6', rule: '#5a5f82', dim: '#8f98b5', small: '#a9a08c', pace: 0.52, lean: 0.5 };
export const HEADW = 184, HEADH = 270, MOUTH = [46, 198];
export const sending = () => ({ head: 0, rays: 0, tear: 0, shut: 0, jaw: 0, jawT: 0, mood: 'calm', rings: [], nod: 0, lunge: 0, flare: 0, man: null });
export const crackle = (n = 1) => { for (let i = 0; i < n; i++) voice.noise(0.05, 0.12, 1800 + Math.random() * 3000, 600, 5, 'bandpass', i * 0.05); };
export const ring = (Q, loud = 1) => { if (Q && Q.head > 0) { Q.lunge = 8 + 5 * loud; Q.rings.push({ r: 14, v: 3.2 + loud, max: 120 + loud * 60 }); } };
export const wake = () => { sfx('tell'); voice.tone('sine', 220, 440, 0.5, 0.12); crackle(4); };                                // the wrong lens warms
export const wakeBig = () => { sfx('tell'); voice.tone('sine', 55, 220, 1.5, 0.16, { a: 0.5 }); voice.tone('sawtooth', 110, 331, 1.5, 0.03, { a: 0.6 }); voice.noise(1.4, 0.07, 500, 4200, 5, 'bandpass'); };
export const die = () => { sfx('glint'); voice.tone('sawtooth', 620, 40, 0.34, 0.2); voice.noise(0.3, 0.32, 5200, 300, 2, 'bandpass'); };   // either goes out
export const fingers = () => { voice.noise(0.02, 0.5, 2600, 1500, 3, 'bandpass'); voice.tone('triangle', 1500, 420, 0.05, 0.22); voice.noise(0.16, 0.1, 1200, 500, 1, 'bandpass', 0.02); };   // a snap of them
export const chunk = () => { sfx('leverHome'); voice.noise(0.05, 0.3, 1900, 500, 4, 'bandpass'); voice.noise(0.05, 0.26, 900, 300, 3, 'bandpass', 0.12); };   // the next slide goes home

// ---------------------------------------------------------------- the man
export const man = (c = 'idle', flip = false) => ({ c, t: 0, flip, in: 1, out: 0, x: 0, to: null, then: c, look: flip });
export function as(m, c, flip) { if (!m) return; m.then = c; if (flip !== undefined) m.look = flip; if (m.to === null || Math.abs(m.to - m.x) < 1.5) { if (m.c !== c) { m.c = c; m.t = 0; } m.flip = m.look; } }
export const goTo = (m, x, c, flip) => { m.to = x; if (c) m.then = c; if (flip !== undefined) m.look = flip; };
const STEP = 1;   // how fast he walks: a whole pixel a tick, so that he never hangs (his own stroll is 3 px in 5 ticks: his legs go as much quicker)
const clipOf = (c) => { const A = ART.atlases.velscour_man || null; return A ? A.kinds.velscour[c] || A.kinds.velscour.idle : null; };
export function manTick(m) {
  if (!m) return; m.t += m.c === 'walk' ? STEP / 0.6 : 1;
  if (m.to !== null) { const d = m.to - m.x; if (Math.abs(d) < 1.2) { m.x = m.to; m.to = null; if (m.c !== m.then) { m.c = m.then; m.t = 0; } m.flip = m.look; } else { if (m.c !== 'walk') { m.c = 'walk'; m.t = 0; } m.flip = d < 0; const was = m.x; m.x += Math.sign(d) * STEP; if (Math.floor(m.x / 26) !== Math.floor(was / 26) && m.heel) m.heel(); } }
}
export function frameAt(c, t) { if (!c) return 0; const sum = c.dur.reduce((a, d) => a + d, 0); t = c.loop ? t % sum : t; let i = 0; while (i < c.dur.length - 1 && t >= c.dur[i]) t -= c.dur[i++]; return i; }
export const lenOf = (c) => { const k = clipOf(c); return k ? k.dur.reduce((a, d) => a + d, 0) : 0; };
export const evAt = (m) => { const c = clipOf(m.c); return c && c.ev ? c.ev[frameAt(c, m.t)] : 0; };
// His own tones set out on the light by WHAT they are, so that he reads at once: the face, the hands and the eye brightest, his hair and his brow black
// against them, the crown in hot gold (the only thing on him that is not red), the horns between, the cloak dark. By brightness alone they all ran together.
// A few frames are kept (he paces, and turns)
const HOT = [[122, 22, 8], [200, 58, 12], [244, 122, 24], [255, 194, 60], [255, 243, 168]], BY = new Map();
const lay = (hexes, tones) => hexes.split(' ').forEach((h, i) => { const n = parseInt(h, 16); if (!BY.has(n)) BY.set(n, tones[i]); });
lay('4a3a58 726284 a090ac cabcd2 ece4ee', [RED[2], RED[3], RED[4], [250, 182, 140], RED[5]]);            // skin
lay('6e4312 a8721c d9a633 f7d868 fff6c4', [HOT[1], HOT[2], HOT[3], HOT[4], HOT[4]]);                  // gold
lay('ffc23c fff3a8 f47a18 c83a0c 7a1608', [RED[1], HOT[1], HOT[2], HOT[1], RED[2]]);                  // the eye (dark, with a coal in it: his face is the bright thing), and the stone of the crown
lay('07060c 0f0e18 1a1826 282638 3c3a50 4f4e62 6c6b80', [RED[0], RED[0], RED[0], RED[1], RED[1], RED[2], RED[2]]);   // hair, brow, black cloth
lay('140a10 2c1618 4a2a22 6e4430 946642 b8a48c e2d6b6', [RED[0], RED[1], RED[2], RED[2], RED[3], RED[4], RED[4]]);   // horn
lay('12061a 220a2e 361244 4e1c5c 6a2a74 8a3e8c ae5aa6', [RED[0], RED[0], RED[1], RED[1], RED[2], RED[3], RED[3]]);   // the cloak
lay('22040f 480a1c 76122a a41f30 cc3c3c ec7058', [RED[1], RED[1], RED[2], RED[3], RED[3], RED[4]]);   // its lining
// the same man in the water (src/scenes/water.js): every tone of the lens's light has a cold one
export const COLD = { name: 'HIS REFLECTION', col: '#c2e2ff', hot: '#ffffff', rule: '#3d6cc0', rule2: '#74a8e8', dim: '#74a8e8', small: '#8cb6d8' };
const ICE = new Map([...RED, ...HOT, [250, 182, 140]].map(([r, g, b], i) => [(r << 16) | (g << 8) | b, [[10, 16, 44], [22, 44, 92], [38, 78, 142], [84, 142, 204], [150, 204, 236], [234, 248, 255], [38, 78, 142], [61, 108, 192], [116, 168, 232], [194, 226, 255], [255, 255, 255], [194, 226, 255]][i]]));
const PIC = new Map(); export const letGo = () => { for (const c of PIC.values()) c.width = c.height = 0; PIC.clear(); };
function manPic(m) {
  const c = clipOf(m.c); if (!c || !need('velscour_man')) return null; const n = c.frames[frameAt(c, m.t)], k = n + (m.flip ? '|f' : '') + (m.cold ? '|c' : ''); let q = PIC.get(k); if (q) { PIC.delete(k); PIC.set(k, q); return q; }
  if (PIC.size >= 12) { const [k0, o] = PIC.entries().next().value; PIC.delete(k0); q = o; } else q = canvasOf(160, 120);
  const g = q.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, 160, 120); draw(g, 'velscour_man', n, 80, 112, m.flip); const im = g.getImageData(0, 0, 160, 120), d = im.data, clear = (i) => i < 0 || i >= d.length || !d[i + 3], edge = [];
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; if (clear(i - 4) || clear(i + 4) || clear(i - 640) || clear(i + 640)) edge.push(i);
    const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255, C = BY.get((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]) || RED[l > 0.7 ? 5 : l > 0.5 ? 4 : l > 0.32 ? 3 : l > 0.18 ? 2 : l > 0.08 ? 1 : 0]; d[i] = C[0]; d[i + 1] = C[1]; d[i + 2] = C[2]; d[i + 3] = 255; }
  for (const i of edge) if (d[i] < 90) { d[i] = RED[2][0]; d[i + 1] = RED[2][1]; d[i + 2] = RED[2][2]; }   // light has an edge: his outline burns a step up, and stands him off the dark
  quill(d); if (m.cold) for (let i = 0; i < d.length; i += 4) { const q = d[i + 3] && ICE.get((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); if (q) { d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; } }
  for (let y = 67; y < 112; y += 3) for (let i = y * 640; i < (y + 1) * 640; i++) if (i % 4 < 3) d[i] = d[i] * (i % 4 ? 0.62 : 0.8);   // the lens's own line, every third row, a shade down; never over his face
  g.putImageData(im, 0, 0); PIC.set(k, q); return q;
}
// the gold at the back of his collar stood up behind his head like a pen: any gold up there that is not joined to the crown is only light
function quill(d) {
  const gold = (i) => d[i + 3] && d[i] > 190 && d[i + 1] > 50 && d[i + 2] < 175 && d[i] - d[i + 2] > 60 && d[i + 1] !== RED[3][1] && d[i + 1] !== RED[4][1] && d[i + 1] !== 182, seen = new Set(), C = [];
  for (let y = 20; y < 66; y++) for (let x = 40; x < 120; x++) { const s = (y * 160 + x) * 4; if (seen.has(s) || !gold(s)) continue; const q = [s], o = []; seen.add(s); while (q.length) { const i = q.pop(); o.push(i); for (const e of [4, -4, 640, -640, 644, 636, -644, -636]) if (!seen.has(i + e) && i + e > 0 && i + e < d.length && gold(i + e)) { seen.add(i + e); q.push(i + e); } } C.push(o); }
  const X = (i) => (i >> 2) % 160, Y = (i) => (i >> 2) / 160 | 0, crown = C.filter((o) => o.length > 14).sort((a, b) => Math.min(...a.map(Y)) - Math.min(...b.map(Y)))[0]; if (!crown) return; const a = Math.min(...crown.map(X)), b = Math.max(...crown.map(X)), foot = Math.max(...crown.map(Y));
  for (const o of C) if (o !== crown && o.length > 3 && o.every((i) => (X(i) < a + 1 || X(i) > b - 1) && Y(i) > foot - 4 && Y(i) < foot + 24)) for (const i of o) { d[i] = RED[2][0]; d[i + 1] = RED[2][1]; d[i + 2] = RED[2][2]; }
}
// He is steady: every row of him is there, and none of them moves by itself. He comes in from his boots up (m.in), goes out in rows (m.out), and only
// m.shake (0..1: the machine knocked) breaks him up
export function drawMan(w, m, x, y) {
  const im = m && manPic(m); if (!im) return; const T = G.tick, X = Math.round(x) - 80, Y = Math.round(y) - 112, show = Math.round(clamp(m.in, 0, 1) * 112), out = clamp(m.out || 0, 0, 1), sh = m.shake || 0;
  if (!out && m.in >= 1 && !sh) w.drawImage(im, 0, 0, 160, 114, X, Y, 160, 114);
  else for (let r = 112 - show; r < 114; r++) { if (out && r % Math.max(1, Math.round(1 + out * 8))) continue; const b = Math.floor(r / 6), j = (m.in < 1 && r < 112 - show + 10) || out > 0.3 || Math.sin(b * 91.7 + (T >> 2) * 7.3) < sh * 2 - 1 ? Math.round(Math.sin(b * 13 + T) * (5 + (out + sh) * 14)) : 0; w.drawImage(im, 0, r, 160, 1, X + j, Y + r, 160, 1); }
  if (m.in > 0.2 && !out) veil(w, Math.round(x) - 26, Math.round(y), 52, 2, m.cold ? '#3d6cc0' : '#7a1124', 8);
}
// the wrong lens's beam: from (x1, y1), its eye, to a man's height at (x, y)
export function manRay(w, x, y, x1, y1) { const L = x1 < x, xa = L ? x1 : x + 14, xb = L ? x - 14 : x1, lv = 2; if (xb - xa < 4) return; for (let q = Math.max(0, xa); q < Math.min(G.ww, xb); q += 2) { const t = (q - xa) / (xb - xa), k = L ? t : 1 - t, a = y1 - 2 + (y - 72 - y1 + 2) * k, b = y1 + 2 + (y - y1 - 2) * k; veil(w, Math.round(q), Math.round(a), 2, Math.max(1, Math.round(b - a)), '#7a1124', lv); } }

// ---------------------------------------------------------------- the great head
export function sendTick(Q) {
  Q.jaw += (Q.jawT - Q.jaw) * 0.45; Q.jawT = Math.max(0, Q.jawT - 0.7); Q.nod *= 0.9; Q.lunge *= 0.88; Q.flare = Math.max(0, Q.flare - 0.04); for (const r of Q.rings) r.r += r.v; Q.rings = Q.rings.filter((r) => r.r < r.max); manTick(Q.man);
}
export const mouthOf = (x, y, flip) => [flip ? x + HEADW - MOUTH[0] : x + MOUTH[0], y + MOUTH[1]];
export function drawHead(w, Q, x, y, flip = false) {
  if (!flip) { drawSending(w, 0, 0, Q, { x, y, w: HEADW, h: HEADH, mouth: MOUTH }, null); return; }
  w.save(); w.translate(G.ww, 0); w.scale(-1, 1); drawSending(w, 0, 0, Q, { x: G.ww - x - HEADW, y, w: HEADW, h: HEADH, mouth: MOUTH }, null); w.restore();
}
// how he is cast. at(): where his words hang from
export const manCast = (at, head, o = {}) => ({ ...VELSCOUR, voice: 'v', pace: 0.6, lean: 0.4, at, head, ...o });
export const headCast = (Q, at, o = {}) => ({ ...VELSCOUR, voice: 'V', pace: 0.46, side: 'left', max: 208, at, jaw: (k) => { Q.jawT = Math.max(Q.jawT, k); if (k > 5) Q.nod += 0.6; }, shout: (l) => { ring(Q, l || 1); G.shake = Math.max(G.shake, 2 + l); }, ...o });
