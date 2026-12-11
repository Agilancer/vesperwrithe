// The title screen, drawn on the game's own canvas in the game's own pixels: the night sky, the moon and Castle
// Velscour exactly as the Vesper Road first shows them, the name in the display face, and a menu that answers the
// keyboard, a controller or a finger. Nothing here is an image file of its own and nothing is blended.
import { ART, canvasOf, veil } from './assets.js';
import { G } from './state.js';
import { text, textW, title, titleW, raster, hasGlyph } from './font.js';
import { pressed, taps, lastDevice, label } from './input.js';
import { ROOMS } from './rooms.js';
import { sfx } from './audio.js';

const INK = '#140d1f', NIGHT = '#04030c', MOON = '#fffbe6', DIM = '#8f98b5', FAINT = '#6a7095', RED = '#d2433a', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
const NAME = 'Vesperwrithe', DOT = hasGlyph('·') ? ' · ' : '  -  ';
const clock = (t) => { const m = Math.floor(t / 3600); return m >= 60 ? Math.floor(m / 60) + 'H ' + String(m % 60).padStart(2, '0') + 'M' : m + 'M'; };

// The name: the display face set large (every one of its pixels a block of sc x sc), then finished at full resolution:
// a gold ramp that darkens down the letters, a lit top edge and a shaded foot on every stroke, an ink outline, a cast shadow.
const logos = new Map();
function logo(sc) {
  if (logos.has(sc)) return logos.get(sc);
  const rows = raster(NAME, 'display'), h = rows.length, w = rows[0].length, on = (i, j) => j >= 0 && j < h && i >= 0 && i < w && rows[j][i];
  const c = canvasOf(w * sc + 6, h * sc + 8), x = c.getContext('2d'), R = (col, px, py, pw = 1, ph = 1) => { x.fillStyle = col; x.fillRect(px, py, pw, ph); };
  for (const [ox, oy, col] of [[3, 5, NIGHT], [2, 4, NIGHT], [1, 2, INK], [3, 2, INK], [2, 1, INK], [2, 3, INK], [1, 1, INK], [3, 1, INK], [1, 3, INK], [3, 3, INK]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (rows[j][i]) R(col, ox + i * sc, oy + j * sc, sc, sc);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!rows[j][i]) continue;
    for (let k = 0; k < sc; k++) { const yy = j * sc + k, band = yy / (h * sc), base = band < 0.24 ? 5 : band < 0.5 ? 4 : band < 0.78 ? 3 : 2;
      R(GOLD[Math.max(1, Math.min(5, base + (k === 0 && !on(i, j - 1) ? 1 : 0) - (k === sc - 1 && !on(i, j + 1) ? 2 : 0)))], 2 + i * sc, 2 + yy, sc, 1); }
    if (!on(i + 1, j)) R(GOLD[1], 2 + i * sc + sc - 1, 2 + j * sc, 1, sc); if (!on(i - 1, j)) R(GOLD[5], 2 + i * sc, 2 + j * sc, 1, sc - 1); }
  logos.set(sc, c); return c;
}
const DIAMOND = ['..5..', '.545.', '54p45', '.424.', '..2..'], DP = { 5: GOLD[5], 4: GOLD[4], 2: GOLD[2], p: PURPLE };
const gem = (ctx, x, y) => DIAMOND.forEach((r, j) => { for (let i = 0; i < 5; i++) if (DP[r[i]]) { ctx.fillStyle = DP[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } });
const tileX = (ctx, s, x, y) => { if (!s || !s.img) return; const w = s.w; let sx = ((Math.round(x) % w) + w) % w - w; for (; sx < G.vw; sx += w) ctx.drawImage(s.img, sx, Math.round(y)); };

export function makeTitle(onStart) {
  const T = { t: 0, load: 0, ready: false, save: null, sel: 0, sure: false, leave: 0, fresh: false, hot: [], error: '' };
  const items = () => (T.save ? [T.sure ? 'Erase the saved journey?' : 'Return to the Castle', 'New Journey'] : ['Enter the Castle']);
  const choose = (i) => {
    if (T.leave) return; const fresh = T.save ? i === 1 : true;
    if (T.save && i === 1 && !T.sure) { T.sure = true; T.sel = 0; sfx('deny'); return; }       // a new journey erases the saved one: it asks once, and the question takes the first line
    if (T.sure) { if (i === 0) { T.fresh = true; T.leave = 1; sfx('ok'); } else { T.sure = false; T.sel = 1; sfx('tick'); } return; }
    T.fresh = fresh && !T.save ? false : fresh; T.leave = 1; sfx('ok');
  };
  T.setLoad = (k) => { T.load = k; }; T.fail = (m) => { T.error = m; };
  T.setReady = (save) => { T.ready = true; T.save = save; T.t = 0; };
  T.update = () => {
    T.t++;
    if (T.leave) { if (++T.leave > 22) { const f = T.fresh; T.leave = 0; onStart(f); } return; }
    if (!T.ready) return; const n = items().length;
    if (pressed.down || pressed.right) { T.sel = (T.sel + 1) % n; if (n > 1) sfx('tick'); } if (pressed.up || pressed.left) { T.sel = (T.sel + n - 1) % n; if (n > 1) sfx('tick'); }
    if (pressed.dash && T.sure) { T.sure = false; T.sel = 1; sfx('tick'); }
    for (const tp of taps) for (const h of T.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) { T.sel = h.i; return choose(h.i); }
    if (pressed.jump || pressed.attack || pressed.menu) choose(T.sel);
  };
  T.draw = (ctx) => {
    const vw = G.vw, vh = G.vh, S = ART.sky, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, cx = vw >> 1, t = T.t;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, vw, vh);
    if (S.night && S.night.img) {
      ctx.drawImage(S.night.img, 0, 0); if (vw > 512) ctx.drawImage(S.night.img, 512, 0);
      tileX(ctx, S.clouds2, -t * 0.02, 4); tileX(ctx, S.clouds, -t * 0.045, 118);
      tileX(ctx, S.mountains, 0, vh - 150); if (S.castle && S.castle.img) ctx.drawImage(S.castle.img, 200, vh - 262 + Math.round(Math.max(0, 270 - vh) * 0.6));
      tileX(ctx, S.firs_far, -t * 0.006, vh - 132); tileX(ctx, S.firs_near, -t * 0.012, vh - 118);
      ctx.fillStyle = NIGHT; ctx.fillRect(0, vh - 22 - safe.b, vw, 22 + safe.b); ctx.fillStyle = INK; ctx.fillRect(0, vh - 23 - safe.b, vw, 1);   // a plain foot for the hint line
    }
    const sc = titleW(NAME) * 3 + 6 <= vw - 24 - safe.l - safe.r ? 3 : 2, lg = logo(sc), ly = Math.max(safe.t + 10, Math.round(vh * 0.2) - (lg.height >> 1));
    ctx.drawImage(lg, cx - (lg.width >> 1), ly);
    const ry = ly + lg.height + 3, rw = Math.min(lg.width - 30, 220); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - (rw >> 1), ry + 2, rw, 1); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - (rw >> 1), ry + 2, rw >> 1, 1); gem(ctx, cx - 2, ry);
    text(ctx, 'THE ROAD TO CASTLE VELSCOUR', cx, ry + 10, DIM, { align: 0.5 });
    const my = Math.round(vh * 0.62); T.hot = [];
    if (T.error) { text(ctx, 'THE CASTLE WOULD NOT COME', cx, my, RED, { align: 0.5 }); text(ctx, T.error.toUpperCase().slice(0, 60), cx, my + 12, DIM, { align: 0.5 }); }
    else if (!T.ready) { const bw = 120, f = Math.round(bw * T.load); text(ctx, 'SUMMONING THE CASTLE', cx, my, DIM, { align: 0.5 }); ctx.fillStyle = INK; ctx.fillRect(cx - 61, my + 13, bw + 2, 5); ctx.fillStyle = GOLD[0]; ctx.fillRect(cx - 60, my + 14, bw, 3); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - 60, my + 14, f, 1); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - 60, my + 15, f, 2); }
    else {
      const it = items(), sv = T.save;
      { const line = T.sure ? 'THIS CANNOT BE UNDONE' : sv ? 'x' : '', pw = Math.max(textW(T.sure ? 'THIS CANNOT BE UNDONE' : sv ? 'SAVED JOURNEY' + DOT + 'LEVEL ' + sv.lvl + DOT + ROOMS[sv.room].name + DOT + clock(sv.time) : ''), ...it.map((s) => titleW(s))) + 44, ph = 26 + it.length * 21; if (line || it.length) { ctx.fillStyle = INK; ctx.fillRect(cx - (pw >> 1), my - 22, pw, ph); ctx.fillStyle = '#110e20'; ctx.fillRect(cx - (pw >> 1) + 1, my - 21, pw - 2, ph - 2); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - (pw >> 1) + 6, my - 19, pw - 12, 1); ctx.fillStyle = GOLD[1]; ctx.fillRect(cx - (pw >> 1) + 6, my - 22 + ph - 4, pw - 12, 1); } }
      text(ctx, T.sure ? 'THIS CANNOT BE UNDONE' : sv ? 'SAVED JOURNEY' + DOT + 'LEVEL ' + sv.lvl + DOT + ROOMS[sv.room].name + DOT + clock(sv.time) : '', cx, my - 15, T.sure ? RED : DIM, { align: 0.5 });
      it.forEach((s, i) => { const y = my + i * 21, w = titleW(s), on = i === T.sel, warn = T.sure && i === 0;
        title(ctx, T.sure && i === 1 ? 'Keep it' : s, cx, y, warn ? (on ? '#ee7a55' : RED) : on ? GOLD[4] : FAINT, { align: 0.5 });
        if (on) { const ww = T.sure && i === 1 ? titleW('Keep it') : w, bob = (t >> 4) & 1; gem(ctx, cx - (ww >> 1) - 13 - bob, y + 4); gem(ctx, cx + (ww >> 1) + 8 + bob, y + 4); }
        T.hot.push({ x: cx - 110, y: y - 5, w: 220, h: 21, i }); });
      const hint = lastDevice === 'touch' ? 'TAP TO CHOOSE' + DOT + 'PLAY SIDEWAYS' + DOT + 'CONTROLLERS WELCOME' : lastDevice === 'pad' ? label('jump') + ' CHOOSE' + DOT + 'D-PAD MOVE' : 'ARROWS MOVE' + DOT + 'SPACE JUMP' + DOT + 'J STRIKE' + DOT + 'SHIFT BACKDASH' + DOT + 'ENTER BOOK';
      text(ctx, textW(hint) < vw - 12 ? hint : hint.split(DOT).slice(0, 2).join(DOT), cx, vh - 13 - safe.b, FAINT, { align: 0.5 });
    }
    if (T.t < 16 && T.ready) veil(ctx, 0, 0, vw, vh, NIGHT, 16 - T.t);
    if (T.leave) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, T.leave));
  };
  return T;
}
