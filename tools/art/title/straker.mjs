// Lord Straker on the crag, for the title (tools/art/title/scene.mjs): out of doors, so there is a wind, and he stands into
// it. His own body, his own head and the game's own scarf (tools/art/straker/, src/scarf.js): nothing of him is drawn again
// here, only posed. Eight frames of six ticks, one breath of the wind; the scarf's wave comes round once in the same time.
import { Img, C as hex } from '../px.mjs';
import { drawHero, ANK } from '../straker/figure.mjs';
import { prepAnim, snapA } from '../straker/moves.mjs';
import { ENV as E, HERO as H0 } from '../palette.mjs';
import { weaponImg } from '../hero.mjs';
import { drawTail, scarfLookOf } from '../../../src/scarf.js';
const { sin, PI, round } = Math;
export const N = 8, D = 6;
// what the scarf's painter writes on
const pen = (I, ox, oy) => ({ fillStyle: '', fillRect(x, y, w, h) { const c = hex(this.fillStyle); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) I.px(x + ox + i, y + oy + j, c); } });
const OWN = scarfLookOf(null, null);
// what is not joined to him goes: a thread of the scarf's end laid at the picture's edge
const whole = (I) => { const { w, h } = I, seen = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (seen[i] || !I.d[i]) continue; const st = [i], q = [i]; seen[i] = 1; while (st.length) { const j = st.pop(), x = j % w, y = (j / w) | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const X = x + u, Y = y + v, k = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && !seen[k] && I.d[k]) { seen[k] = 1; st.push(k); q.push(k); } } } if (q.length < 12) for (const k of q) I.d[k] = 0; } return I; };
// The game lights him by a moon at his back. Here the only light is before him and over him, so that rim comes off his back
// and a colder one goes down his front: on his coat, his sleeves and his boots, never on his head or his hands
const ICE = E.ice, GD = E.gold, COAT = new Map(H0.coat.map((c, i) => [c, i]));
// (dawn: the bead of the sun has broken out up there, and that same edge is gold, and wider; on his boots only a glint here and there)
const rnd = (v) => { const q = Math.sin(v * 127.1 + 3) * 43758.5453; return q - Math.floor(q); };
function relight(I, chin, dawn) { const s = Uint32Array.from(I.d), w = I.w, at = (x, y) => s[y * w + x], gone = (x, y) => !at(x, y), M = new Uint8Array(w * I.h);
  for (let y = chin; y < I.h - 2; y++) for (let x = 2; x < w - 3; x++) { const c = at(x, y); if (!c) continue; if (c === E.stone[2] || (COAT.get(c) >= 3 && (gone(x - 1, y) || gone(x - 2, y)))) I.d[y * w + x] = H0.coat[1]; }
  for (let y = chin; y < I.h - 3; y++) for (let x = 2; x < w - 3; x++) { const c = at(x, y); if (!COAT.has(c) && !H0.leather.includes(c)) continue; if (gone(x + 1, y) || (gone(x + 2, y) && lum(at(x + 1, y)) < 40) || (gone(x, y - 2) && lum(at(x, y - 1)) < 40) || (dawn && (gone(x + 3, y) || gone(x, y - 3)))) M[y * w + x] = 1; }
  for (let y = chin; y < I.h - 3; y++) for (let x = 2; x < w - 3; x++) { const q = y * w + x; const hide = !COAT.has(s[q]); if (hide && dawn && (!gone(x + 2, y) || rnd(y >> 2) < 0.5)) continue; if (M[q] && M[q - 1] + M[q + 1] + M[q - w] + M[q + w] + M[q - w + 1] + M[q + w - 1] + M[q - w - 1] + M[q + w + 1] > 1) I.d[q] = dawn ? (hide ? GD[2] : gone(x + 2, y) || gone(x, y - 2) ? GD[4] : GD[3]) : COAT.has(s[q]) ? ICE[y < chin + 14 ? 3 : 2] : ICE[1]; } }
// the light in front of him falls on his jaw: his stubble a step up its own ramp, the front of his chin skin again;
// and his brow is brown and not black, or here it runs into his eye and looks like dark glasses
const STUB = new Map([[H0.stubble[0], H0.stubble[1]], [H0.stubble[1], H0.stubble[2]], [H0.stubble[2], H0.skin[2]]]);
function jaw(I, F) { const [hx, hy] = F.hat; for (let y = hy; y < hy + 13; y++) for (let x = hx - 2; x < hx + 20; x++) { const X = F.ox + x, Y = F.oy + y, c = STUB.get(I.get(X, Y)); if (c) I.px(X, Y, c);
    if (I.get(X, Y) === H0.hair[0] && H0.skin.includes(I.get(X, Y - 1))) I.px(X, Y, H0.hair[H0.skin.includes(I.get(X - 1, Y - 1)) ? 2 : 1]); } }
const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
// his scarf out behind him: three folds travelling down it, each wider than the last, and the whole of it lifting and sinking
// once a breath. n points `st` apart; the wave goes through once in the N frames, so the last frame runs into the first
const flown = (n, ax, ay, i, o = {}) => Array.from({ length: n }, (_, j) => { const u = j / (n - 1), p = (i / N) * 2 * PI, k = u * (o.k ?? 9.6) - p + (o.ph || 0); return { x: ax - j * (o.st ?? 4.1) * (0.97 + 0.03 * sin(k)), y: ay - u * (o.rise ?? 9) + sin(k) * (0.7 + 6.4 * u ** 0.9) * (o.a ?? 1) + sin(p) * u * 1.6 }; });
export function straker() {
  // his weight back, his chest open, his head level (never 'back': thrown back, his stubble reads as a beard); the off hand
  // open to the wind, and the sword down
  // before him in his fist, clear of his leg
  const keys = Array.from({ length: N }, (_, i) => { const p = (i / N) * PI * 2, b = sin(p); return { d: D, lean: -4 - b * 0.7, yaw: 42 + b, sy: b > 0.4 ? 1 : 0, br: (b + 1) / 2, headK: 'level', fn: [-9, ANK, 0], ff: [8, ANK, 0], an: [22 + b * 1.2, 30 + b * 1.6], af: [-26, 34], handN: 'fist', handF: 'fist', cw: 40 + 8 * sin(p - 0.6), fl: 1.2, w: -52 }; });
  const A = prepAnim(keys, { loop: true, coat: { rip: 3.2, pull: 0.56 } }), W = 170, H = 96, OX = 110, OY = 90, out = [], gold = [];
  for (let i = 0; i < N; i++) { const F = drawHero(A.frames[i]), [ax, ay] = F.anchors.scarf, hand = F.anchors.hand, w = weaponImg('shortsword', snapA(keys[i].w), { gloved: true });
    for (const dawn of [0, 1]) { const I = new Img(W, H), g = pen(I, OX, OY); drawTail(g, flown(10, ax - 1, ay + 2, i, { ph: 1.9, rise: -5, a: 0.8, k: 7 }), 0, 0, 1, OWN, true, 0); drawTail(g, flown(15, ax, ay, i), 0, 0, 1, OWN, false, 0);
      const B = Img.from(F.img); relight(B, F.oy + ay + 2, dawn); jaw(B, F); I.blit(B, OX - F.ox, OY - F.oy);
      const X = OX + round(hand[0]) - w.ox, Y = OY + round(hand[1]) - w.oy, Q = Img.from(w.img); if (dawn) for (let k = 0; k < Q.d.length; k++) if (lum(Q.d[k]) > 150) Q.d[k] = lum(Q.d[k]) > 225 ? GD[5] : GD[4]; I.blit(Q, X, Y);
      // the fist closes over the grip: the glove's own pixels, laid again on top
      for (let y = -3; y <= 2; y++) for (let x = -3; x <= 2; x++) { const c = B.get(F.ox + round(hand[0]) + x, F.oy + round(hand[1]) + y); if (c && H0.leather.includes(c) && Math.hypot(x + 0.5, y + 0.5) < 2.9) I.px(OX + round(hand[0]) + x, OY + round(hand[1]) + y, c); }
      (dawn ? gold : out).push(whole(I)); } }
  return { frames: out, dawn: gold, ox: OX, oy: OY };
}
