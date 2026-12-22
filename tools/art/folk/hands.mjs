// The hands of the folk, pixelled by hand: each shape drawn pointing level, on the diagonal and down; the other ways are
// mirror images, never rotations. H h d = lit, mid and shaded; the far hand sits a step down its ramp.
import { grid } from '../px.mjs';

export const HANDS = {
  fist: { d: ['.Hh', 'Hhd', 'hhd', '.d.'], r: ['.HH.', 'HhhH', 'hhdd'], dr: ['.Hh.', 'Hhhh', '.hdd'] },
  open: { d: ['Hhd', 'Hhd', 'hhd', '.hd', '.d.'], r: ['HHHh.', 'hhhhd', '.dd..'], dr: ['Hh..', 'hHh.', '.hhd', '..hd'] },
  splay: { d: ['.Hh.', 'Hhhd', 'h.hd', 'h.d.d'], r: ['.H.H', 'Hhh.', 'hhhh', 'dd.d'], dr: ['Hh.H', 'hhh.', '.hhd', 'H.d.d'] },
  // turned up, the fingers curled a little at the tips: something lies in it
  cup: { d: ['Hh..', 'hhHH', '.hhh', '..dd'], r: ['....H', 'HHhhh', 'hhhd.', '.dd..'], dr: ['Hh...', 'hhh.H', '.hhhh', '..dd.'] },
  // finger and thumb, the rest folded
  pinch: { d: ['Hh.', 'hhd', 'h.h', '..d'], r: ['..HH', 'Hhh.', 'hhhd', '.dd.'], dr: ['Hh..', 'hhhH', '.hh.', '..dd'] },
  point: { d: ['.Hh', 'Hhd', 'hdd', '.h.', '.h.'], r: ['.HH...', 'HhhHHh', 'hhdd..'], dr: ['.Hh..', 'Hhhh.', '.hddh', '....h'] },
  // the smith's great fist
  big: { d: ['.HHh.', 'HHhhd', 'hhhdd', '.hdd.'], r: ['.HHh.', 'HHhhh', 'hhhdd', '.hdd.'], dr: ['.HHh.', 'HHhhh', 'hhhhd', '.hdd.'] },
};
HANDS.grip = HANDS.fist;
const pad = (rows) => { const w = Math.max(...rows.map((r) => r.length)); return rows.map((r) => r.padEnd(w, '.')); };
const flip = (rows, fx, fy) => { let r = pad(rows).map((s) => (fx ? [...s].reverse().join('') : s)); if (fy) r = r.reverse().map((s) => s.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); return r; };
// ux, uy: the way the forearm points; R: the skin's (or the glove's) ramp
export function handImg(shape, ux, uy, far, R) {
  const a = (Math.atan2(uy, ux) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, H = HANDS[shape] || HANDS.fist, level = /cup|pinch/.test(shape);   // 0 = right, 2 = down, 4 = left, 6 = up
  const rows = [flip(H.r), flip(H.dr), flip(H.d), flip(H.dr, 1), flip(H.r, 1), flip(H.dr, 1, !level), level ? flip(H.r) : flip(H.d, 0, 1), level ? flip(H.r) : flip(H.dr, 0, 1)][o], n = R.length, c = (i) => R[Math.max(0, i)];
  return grid(rows, far ? { H: c(n - 3), h: c(n - 4), d: c(n - 5) } : { H: c(n - 2), h: c(n - 3), d: c(n - 4) });
}
