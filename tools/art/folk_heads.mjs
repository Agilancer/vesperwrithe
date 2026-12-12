// Heads for the folk of Bellmourn, laid out cell by cell from a few rules (a skull, a profile, the hair, a beard, a
// hat), so every townsman shares one build of face and differs in what makes him himself. Each comes out as character
// rows, the same as a hand-pixelled grid, and is turned into images with a legend: hard bands from the one light
// (upper front), no noise. Faces right; the pivot is the neck point.
//
// o = { skin, hair: [style, ramp], beard: [style, ramp], hat: [style, ramp, trim], veil: ramp, brow }
import { grid } from './px.mjs';

const OY = 5;                                    // rows above the skull's top, for hats
export const HEAD_W = 22, HEAD_H = 30, PIVOT = [8, 18 + OY];
const SC = [8.5, 8.5], SR = 6.2;                 // the skull: centre and radius, in head space (y 0 = top of the skull - OY)

// the face's front edge at height y (head space)
function front(y) {
  if (y < 7) { const dy = y - SC[1]; return dy * dy > SR * SR ? -1 : SC[0] + Math.sqrt(SR * SR - dy * dy); }
  if (y < 8.2) return 14.9; if (y < 9.2) return 14.5; if (y < 10) return 15.2; if (y < 11) return 15.7;
  if (y < 11.8) return 14.6; if (y < 12.8) return 14.5; if (y < 13.8) return 14.2; if (y < 15) return 13.6 - (y - 13.8) * 1.6;
  return -1;
}
const inSkull = (x, y) => (x - SC[0]) ** 2 + (y - SC[1]) ** 2 <= SR * SR;
const inFace = (x, y) => x >= SC[0] && y >= 5 && x <= front(y);
const inNeck = (x, y) => y >= 13 && y <= 19.5 && x >= 5.6 && x <= 11.4 - Math.max(0, (y - 16) * 0.2);
const dSk = (x, y) => Math.hypot(x - SC[0], y - SC[1]);

// what covers a cell: returns a code, or '' for nothing
function cell(o, x, y) {
  const [hs] = o.hair || ['bald'], [bs] = o.beard || ['none'], [ts] = o.hat || ['none'];
  const skull = inSkull(x, y), face = inFace(x, y), neck = inNeck(x, y), head = skull || face;
  // hats over everything
  if (ts === 'hood') {
    const d = dSk(x, y), open = x > 10.4 && y > 6.4 && y < 16.5, drape = x > 1.2 + (y - 12) * -0.15 && x < 12.2 - (y - 14) * 0.4 && y >= 11 && y <= 20.5;
    if ((d <= SR + 1.6 && !(open && (face || x > 11))) || (drape && !(open && x > 10.4)) || (y >= 1 && y < 4 && x > 12 && x < 15.4 && d < SR + 2.2)) {
      const lit = (x - SC[0]) * 0.5 - (y - SC[1]) * 0.6 > 3, rim = open && x > 9.4 && x < 10.6 && y > 5 && y < 16;
      return rim ? 'T' : lit ? 'A' : x < 4 || y > 17 ? 'c' : 'a';
    }
  }
  if (ts === 'turban' && y < 8 - Math.max(0, x - 13) * 0.6 && dSk(x, y) <= SR + 1.5) { const band = Math.floor((y + x * 0.5) / 1.5) % 3; return y < 1.2 ? 'A' : band === 0 ? 'c' : (x - SC[0]) * 0.5 - (y - SC[1]) * 0.5 > 3 ? 'A' : 'a'; }
  if (ts === 'turban' && x > 7 && x < 10.5 && y >= 1 && y < 3.4 && x < 9.6 + (y - 1)) return 'T';     // the jewel in front of the fold
  if (ts === 'tophat') { if (y >= 2.4 && y < 3.6 && x >= 2 && x <= 15.2) return y < 3 ? 'A' : 'c'; if (y >= -4.6 && y < 2.4 && x >= 4.2 && x <= 13.2) return y > 1.3 ? 'T' : x > 11 ? 'A' : x < 5.4 ? 'c' : 'a'; }
  if (ts === 'cap' && ((y < 5.4 && dSk(x, y) <= SR + 0.9) || (y >= 4.4 && y < 5.6 && x > 11 && x < 16.4))) return y >= 4.4 && x > 12 ? 'c' : (x - SC[0]) * 0.4 - (y - SC[1]) * 0.6 > 3.5 ? 'A' : 'a';
  if (o.veil && x >= 10.6 && y >= 10.2 && y <= 17.5 + (x - 10) * 0.2 && x <= Math.max(front(Math.min(y, 13.5)) + 0.6, 12)) return y > 15.6 ? 'Y' : (Math.floor(y) & 1) && x > 13 ? 'y' : 'V';
  // beards over the jaw
  if (bs !== 'none') {
    const jaw = x > 8.6 && (face || neck || (bs === 'long' || bs === 'full'));
    const bot = { full: 16.4, long: 21, short: 15, goatee: 15.4, moustache: 0, stubble: 14.6 }[bs] ?? 15;
    if (bs === 'moustache' || bs === 'full' || bs === 'long' || bs === 'goatee') { if (y >= 11.1 && y < 11.9 && x >= 11.6 && x <= 15.4) return 'h'; }
    if (bs !== 'moustache' && jaw && y >= (bs === 'goatee' ? 12.4 : 11.6) && y <= bot && (bs !== 'goatee' || x > 11.5) && x <= (bs === 'long' ? 14.6 - Math.max(0, y - 16) * 0.5 : front(Math.min(y, 13.6)) + (bs === 'full' ? 0.6 : 0)) && !(y < 12.6 && x > 12.4 && x < 13.6)) {
      if (bs === 'stubble') return (x + y) % 2 < 1 ? 'u' : 'U';
      return x > 12.6 && y < 15 ? 'H' : (y > bot - 1.4 && bs === 'long') ? 'g' : (Math.floor(y * 0.7 + x * 0.3) % 2 ? 'h' : 'g');
    }
    if ((bs === 'full' || bs === 'short' || bs === 'long') && x > 8.4 && x < 9.8 && y > 9.4 && y < 12.4 && skull) return 'g';   // the sideburn
  }
  // hair over the skull
  if (hs !== 'bald') {
    const d = dSk(x, y), lit = (x - SC[0]) * 0.5 - (y - SC[1]) * 0.7 > 3.2;
    const tone = () => (lit ? 'H' : x < 4.5 || y > 12 ? 'g' : 'h');
    const crown = y < 5.8 - Math.max(0, x - 11) * 0.4 && d <= SR + 0.8, back = x < 7.2 && y < 12.2 && d <= SR + 0.8;
    if (hs === 'short' && (crown || back)) return tone();
    if (hs === 'fringe' && x < 6.8 && y > 6 && y < 12 && d <= SR + 0.6) return tone();
    if (hs === 'ponytail' && (crown || back || (Math.abs(x - (2.4 - (y - 8) * 0.12)) < 1.3 && y >= 8 && y <= 17.5))) return tone();
    if (hs === 'bun' && (crown || back || Math.hypot(x - 3.2, y - 3.4) <= 2.6)) return Math.hypot(x - 3.2, y - 3.4) <= 2.6 && Math.hypot(x - 2.4, y - 2.6) < 1.4 ? 'H' : tone();
    if (hs === 'wavy' && (crown || (x < 8.4 && y < 17 && d <= SR + 1.4 + Math.max(0, y - 9) * 0.35) || (y < 7.6 && x > 11 && x < 14.4 && d <= SR + 0.6))) return Math.floor((y + (x < 6 ? 1 : 0)) / 2) % 2 && y > 8 ? 'g' : tone();
    if (hs === 'curly' && y < 7.4 && d <= SR + 1.4 + ((Math.floor(x / 2) + Math.floor(y / 2)) % 2) * 0.6) return tone();
    if (hs === 'curly' && back) return tone();
  }
  if (skull || face) {
    if (Math.hypot(x - 7.2, y - 10) < 1.5) return Math.hypot(x - 7.6, y - 10.2) < 0.7 ? 'r' : 'm';     // the ear
    if (y >= 7.6 && y < 8.5 && x >= 11.2 && x <= 13.8) return 'B';                               // brow
    if (y >= 8.5 && y < 9.5 && x >= 12 && x < 13) return 'o';                                      // eye
    if (y >= 8.5 && y < 9.5 && x >= 13 && x < 14) return 'w';
    if (y >= 11.7 && y < 12.5 && x >= 13.2 && x < 14.6) return 'N';                                // mouth
    if (y >= 12.5 && y < 13.3 && x >= 13.4 && x < 14.2) return 'M';
    const L = (x - SC[0]) * 0.55 - (y - SC[1]) * 0.5;
    if (x > 14.6 && y > 9.6 && y < 11) return 'L';                                                 // the nose's tip catches the light
    return L > 3.6 ? 'H0' : L > 1.2 ? 'L' : L > -2.4 ? 'm' : x < 4 ? 'k' : 's';
  }
  if (neck) return x < 7.2 ? 'k' : x < 9 ? 's' : 'm';
  return '';
}

export function makeHead(o) {
  const rows = [];
  for (let r = 0; r < HEAD_H; r++) { let s = ''; for (let c = 0; c < HEAD_W; c++) { const v = cell(o, c + 0.5, r + 0.5 - OY); s += v === 'H0' ? 'S' : v || '.'; } rows.push(s); }
  const K = o.skin, n = K.length, H = (o.hair && o.hair[1]) || K, Bd = (o.beard && o.beard[1]) || H, Ht = (o.hat && o.hat[1]) || K, Tr = (o.hat || [0, K, K])[2] || Ht, V = o.veil || K;
  const hr = (R) => [R[Math.max(0, R.length - 2)], R[Math.max(0, R.length - 3)], R[Math.max(0, R.length - 4)]];
  const [h1, h2, h3] = hr(H), [b1, b2, b3] = hr(Bd);
  const leg = { S: K[n - 1], L: K[n - 2], m: K[n - 3], s: K[n - 4], k: K[Math.max(0, n - 5)], r: K[Math.max(0, n - 5)], B: o.brow || H[1], o: K[0], w: K[n - 2], N: K[Math.max(0, n - 5)], M: K[n - 4],
    H: h1, h: h2, g: h3, U: K[n - 4], u: K[n - 3], A: Ht[Ht.length - 2], a: Ht[Ht.length - 3], c: Ht[Ht.length - 4], T: Tr[Tr.length - 2], V: V[V.length - 2], y: V[V.length - 3], Y: V[V.length - 3] };
  // a beard of its own colour: rows were laid out with H h g; split them where the beard is
  const beardRows = (bs) => rows.map((s, r) => [...s].map((ch, c) => { const x = c + 0.5, y = r + 0.5 - OY; if (!'Hhg'.includes(ch)) return ch; const inB = (o.beard && o.beard[0] !== 'none') && x > 6.3 && y > 8.6 && !(y < 11 && x > 9.5); return inB ? { H: 'E', h: 'e', g: 'f' }[ch] : ch; }).join(''));
  const R2 = beardRows();
  Object.assign(leg, { E: b1, e: b2, f: b3 });
  const img = {
    n: grid(R2, leg),
    blink: grid(R2, { ...leg, o: K[n - 3], w: K[n - 3] }),
    talk: grid(R2, { ...leg, N: K[0], M: K[0] }),
  };
  return { img, pivot: PIVOT, rows: R2 };
}
