// The dark of a room painted whole (the Oubliette: tools/art/castle/oubliette.mjs), which is never quite black: one sheet of it over
// the view, let into wherever a light is seen to reach (the painter's `air.glow`, the live candles, what he carries), each pool
// opened in three hard rings whose edges are broken by a dither. A sheet and a disc for each size of pool: some thirty pictures
// drawn a frame, where laying the same dark row by row took two thousand rects (src/main.js drawDark still does, for the pit).
const INK = '#04030c', B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], STEP = 8, MOST = 14;
let sheet = null, sg = null; const discs = new Map();
// what a pool of radius r takes out of the dark: all of it within, then two rings
function disc(r) { const k = Math.max(2, Math.round(r / STEP)) * STEP; let c = discs.get(k); if (c) { discs.delete(k); discs.set(k, c); return c; } if (discs.size >= MOST) { const old = discs.keys().next().value; discs.get(old).width = 0; discs.delete(old); }
  const R = k + 22, n = R * 2; c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), D = g.createImageData(n, n), P = D.data;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const d = Math.hypot(x + 0.5 - R, y + 0.5 - R) + ((B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5) * 11, q = (y * n + x) * 4; P[q + 3] = d < k - 8 ? 255 : d < k + 4 ? 170 : d < k + 16 ? 80 : 0; } g.putImageData(D, 0, 0); discs.set(k, c); return c; }
// pools: [x, y, r, ...] in view px, n numbers of it; dark: how much of the picture the dark takes, 0..1
export function gloom(ctx, w, h, pools, n, dark) { if (!sheet) { sheet = document.createElement('canvas'); sg = null; } if (sheet.width !== w || sheet.height !== h) { sheet.width = w; sheet.height = h; sg = null; } sg ||= sheet.getContext('2d');
  sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, w, h); sg.fillStyle = INK; sg.fillRect(0, 0, w, h); sg.globalCompositeOperation = 'destination-out'; for (let i = 0; i < n; i += 3) { const c = disc(pools[i + 2]), R = c.width >> 1; sg.drawImage(c, Math.round(pools[i]) - R, Math.round(pools[i + 1]) - R); }
  ctx.globalAlpha = dark; ctx.drawImage(sheet, 0, 0); ctx.globalAlpha = 1; }
// a room that is not dark keeps none of it
export function dropGloom() { if (sheet) { sheet.width = 0; sheet = sg = null; } for (const c of discs.values()) c.width = 0; discs.clear(); }
