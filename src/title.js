// The title screen, drawn on the game's own canvas in the game's own pixels: the night sky, the moon and Castle
// Velscour exactly as the Vesper Road first shows them, the name in the display face, and a menu that answers the
// keyboard, a controller or a finger. Nothing here is an image file of its own and nothing is blended.
import { ART, canvasOf, veil } from './assets.js';
import { G, wipeSave } from './state.js';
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

// Three journeys, each in its own slot. An empty slot asks for a name: typed on a keyboard, or picked letter by letter
// from a grid with a controller or a finger. A kept slot can be taken up again, or erased (it asks once).
const NAMEMAX = 10;
const KEYROWS = ['ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ0123', "456789 -'."].map((r) => [...r].filter((c) => c === ' ' || hasGlyph(c))).concat([['DEL', 'DONE']]);
const TYPED = new Set(KEYROWS.slice(0, -1).flat());
const where = (sv) => (ROOMS[sv.room] ? ROOMS[sv.room].name : '').toUpperCase();
export function makeTitle(onStart) {
  const T = { t: 0, load: 0, ready: false, saves: [null, null, null], mode: 'slots', sel: 0, slot: 0, leave: 0, go: null, hot: [], error: '', name: '', kx: 0, ky: 0, gone: false };
  const menu = () => (T.mode === 'slot' ? ['Return to the Castle', 'Erase this Journey', 'Back'] : T.mode === 'erase' ? ['Erase it', 'Keep it'] : null);
  const leave = (fresh) => { T.go = [T.slot, fresh, T.name.trim() || 'STRAKER']; T.leave = 1; sfx('ok'); };
  const back = () => { if (T.mode === 'erase') { T.mode = 'slot'; T.sel = 1; } else { T.mode = 'slots'; T.sel = T.slot; } sfx('tick'); };
  const choose = (i) => {
    if (T.leave) return;
    if (T.mode === 'slots') { T.slot = i; if (T.saves[i]) { T.mode = 'slot'; T.sel = 0; } else { T.mode = 'name'; T.name = ''; T.kx = 0; T.ky = 0; } sfx('tick'); return; }
    if (T.mode === 'slot') { if (i === 0) leave(false); else if (i === 1) { T.mode = 'erase'; T.sel = 1; sfx('deny'); } else back(); return; }
    if (T.mode === 'erase') { if (i === 0) { wipeSave(T.slot); T.saves[T.slot] = null; T.mode = 'slots'; T.sel = T.slot; sfx('door'); } else back(); }
  };
  // one key of the name: a letter, DEL (or back out when there is nothing to delete), DONE
  const key = (c) => {
    if (T.leave) return;
    if (c === 'DEL') { if (T.name) { T.name = T.name.slice(0, -1); sfx('tick'); } else back(); return; }
    if (c === 'DONE') { T.name = T.name.trim() || 'STRAKER'; leave(true); return; }
    if (T.name.length < NAMEMAX && !(c === ' ' && (!T.name || T.name.endsWith(' ')))) { T.name += c; sfx('tick'); } else sfx('deny');
  };
  // a keyboard types the name straight in (and its letters then do not also jump or strike)
  addEventListener('keydown', (e) => {
    if (T.gone || T.mode !== 'name' || T.leave || !T.ready) return;
    const u = e.key.length === 1 ? e.key.toUpperCase() : '', c = e.key === 'Backspace' ? 'DEL' : e.key === 'Enter' ? 'DONE' : TYPED.has(u) ? u : null;
    if (c === null && e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation(); if (c) key(c); else back();
  }, true);
  T.setLoad = (k) => { T.load = k; }; T.fail = (m) => { T.error = m; };
  T.setReady = (saves) => { T.ready = true; T.saves = saves; T.t = 0; let best = -1; saves.forEach((sv, i) => { if (sv && (best < 0 || (sv.saved || 0) > (saves[best].saved || 0))) best = i; }); T.sel = T.slot = Math.max(0, best); };
  T.update = () => {
    T.t++;
    if (T.leave) { if (++T.leave > 22) { T.gone = true; T.leave = 0; onStart(...T.go); } return; }
    if (!T.ready) return;
    for (const tp of taps) for (const h of T.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return h.fn();
    if (T.mode === 'name') {
      const R = KEYROWS, ny = R.length;
      const was = T.ky; if (pressed.up) { T.ky = (T.ky + ny - 1) % ny; sfx('tick'); } if (pressed.down) { T.ky = (T.ky + 1) % ny; sfx('tick'); }
      if (T.ky !== was) T.kx = T.ky === ny - 1 ? (T.kx < R[0].length / 2 ? 0 : 1) : Math.min(was === ny - 1 ? T.kx * 5 + 2 : T.kx, R[T.ky].length - 1);   // DEL sits under the left half, DONE under the right
      const nx = R[T.ky].length; if (pressed.left) { T.kx = (T.kx + nx - 1) % nx; sfx('tick'); } if (pressed.right) { T.kx = (T.kx + 1) % nx; sfx('tick'); }
      if (pressed.jump || pressed.attack) key(R[T.ky][T.kx]); else if (pressed.dash) key('DEL'); else if (pressed.menu) key('DONE');
      return;
    }
    const n = T.mode === 'slots' ? 3 : menu().length;
    if (pressed.down || pressed.right) { T.sel = (T.sel + 1) % n; sfx('tick'); } if (pressed.up || pressed.left) { T.sel = (T.sel + n - 1) % n; sfx('tick'); }
    if (pressed.dash && T.mode !== 'slots') back();
    else if (pressed.jump || pressed.attack || pressed.menu) choose(T.sel);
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
    const sc = titleW(NAME) * 3 + 6 <= vw - 24 - safe.l - safe.r && vh >= 230 ? 3 : 2, lg = logo(sc), ly = Math.max(safe.t + 10, Math.round(vh * 0.2) - (lg.height >> 1));
    ctx.drawImage(lg, cx - (lg.width >> 1), ly);
    const ry = ly + lg.height + 3, rw = Math.min(lg.width - 30, 220); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - (rw >> 1), ry + 2, rw, 1); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - (rw >> 1), ry + 2, rw >> 1, 1); gem(ctx, cx - 2, ry);
    // the menu's top: under the tagline when there is room (a phone held sideways is only about 195 px high)
    const need = !T.ready || T.error ? 30 : T.mode === 'slots' ? 92 : T.mode === 'name' ? 101 : 98, y0 = Math.max(ry + 6, Math.min(ry + 22, vh - 25 - safe.b - need));
    if (y0 >= ry + 20) text(ctx, 'THE ROAD TO CASTLE VELSCOUR', cx, ry + 10, DIM, { align: 0.5 });
    const my = Math.round(vh * 0.62); T.hot = [];
    if (T.error) { text(ctx, 'THE CASTLE WOULD NOT COME', cx, my, RED, { align: 0.5 }); text(ctx, T.error.toUpperCase().slice(0, 60), cx, my + 12, DIM, { align: 0.5 }); }
    else if (!T.ready) { const bw = 120, f = Math.round(bw * T.load); text(ctx, 'SUMMONING THE CASTLE', cx, my, DIM, { align: 0.5 }); ctx.fillStyle = INK; ctx.fillRect(cx - 61, my + 13, bw + 2, 5); ctx.fillStyle = GOLD[0]; ctx.fillRect(cx - 60, my + 14, bw, 3); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - 60, my + 14, f, 1); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - 60, my + 15, f, 2); }
    else {
      const pw = Math.min(330, vw - 30 - safe.l - safe.r), px = cx - (pw >> 1), bob = (t >> 4) & 1;
      // one journey's page: its name, level, where he stands and how long he has walked, or an empty page
      const slotRow = (i, y, on, hot) => {
        const sv = T.saves[i]; veil(ctx, px, y, pw, 28, INK, on ? 15 : 11);
        ctx.fillStyle = on ? GOLD[3] : '#2c2142'; ctx.fillRect(px, y, pw, 1); ctx.fillRect(px, y + 27, pw, 1); ctx.fillRect(px, y, 1, 28); ctx.fillRect(px + pw - 1, y, 1, 28);
        title(ctx, String(i + 1), px + 9, y + 9, on ? GOLD[4] : FAINT);
        if (sv) { title(ctx, sv.name || 'STRAKER', px + 24, y + 3, on ? GOLD[4] : DIM); const info = 'LEVEL ' + sv.lvl + DOT + where(sv) + DOT + clock(sv.time); text(ctx, textW(info) < pw - 32 ? info : 'LEVEL ' + sv.lvl + DOT + clock(sv.time), px + 24, y + 18, on ? DIM : FAINT); }
        else { title(ctx, 'New Journey', px + 24, y + 3, on ? GOLD[4] : FAINT); text(ctx, 'AN EMPTY PAGE', px + 24, y + 18, FAINT); }
        if (on) { gem(ctx, px - 10 - bob, y + 11); gem(ctx, px + pw + 5 + bob, y + 11); }
        if (hot) T.hot.push({ x: px, y, w: pw, h: 28, fn: () => { T.sel = i; choose(i); } });
      };
      if (T.mode === 'slots') for (let i = 0; i < 3; i++) slotRow(i, y0 + i * 32, i === T.sel, true);
      else if (T.mode === 'name') {
        text(ctx, 'JOURNEY ' + (T.slot + 1) + DOT + 'WHAT IS THIS JOURNEY CALLED?', cx, y0, DIM, { align: 0.5 });
        const nm = T.name + (T.name.length < NAMEMAX && (t >> 4) & 1 ? '_' : ''), fw = 120; title(ctx, nm || ' ', cx, y0 + 12, GOLD[4], { align: 0.5 });
        ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - (fw >> 1), y0 + 27, fw, 1);
        const cw = 16, ch = 13, gx = cx - ((KEYROWS[0].length * cw) >> 1), gy = y0 + 34;
        KEYROWS.forEach((row, r) => row.forEach((c, k) => {
          const last = r === KEYROWS.length - 1, w = last ? (KEYROWS[0].length * cw) / 2 - 4 : cw, x = last ? gx + k * (w + 8) : gx + k * cw, y = gy + r * ch + (last ? 3 : 0), on = r === T.ky && k === T.kx;
          if (on) { veil(ctx, x, y - 1, w - 1, ch - 1, GOLD[1], 16); ctx.fillStyle = GOLD[4]; ctx.fillRect(x, y + ch - 3, w - 1, 1); }
          text(ctx, c === ' ' ? 'SP' : c, x + (w >> 1), y + 2, on ? GOLD[5] : last ? DIM : FAINT, { align: 0.5 });
          T.hot.push({ x, y: y - 1, w, h: ch, fn: () => { T.ky = r; T.kx = k; key(c); } });
        }));
      } else {
        slotRow(T.slot, y0, false, false);
        if (T.mode === 'erase') text(ctx, 'THIS CANNOT BE UNDONE', cx, y0 + 34, RED, { align: 0.5 });
        menu().forEach((s, i) => { const y = y0 + 46 + i * 19, w = titleW(s), on = i === T.sel, warn = T.mode === 'erase' && i === 0;
          title(ctx, s, cx, y, warn ? (on ? '#ee7a55' : RED) : on ? GOLD[4] : FAINT, { align: 0.5 });
          if (on) { gem(ctx, cx - (w >> 1) - 13 - bob, y + 4); gem(ctx, cx + (w >> 1) + 8 + bob, y + 4); }
          T.hot.push({ x: cx - 110, y: y - 4, w: 220, h: 19, fn: () => { T.sel = i; choose(i); } }); });
      }
      const name = T.mode === 'name', sub = T.mode !== 'slots';
      const hint = lastDevice === 'touch' ? (name ? 'TAP THE LETTERS' + DOT + 'DONE WHEN IT IS RIGHT' : 'TAP TO CHOOSE' + DOT + 'PLAY SIDEWAYS' + DOT + 'CONTROLLERS WELCOME')
        : lastDevice === 'pad' ? (name ? label('jump') + ' WRITE' + DOT + label('dash') + ' DELETE' + DOT + label('menu') + ' DONE' : label('jump') + ' CHOOSE' + DOT + (sub ? label('dash') + ' BACK' : 'D-PAD MOVE'))
        : name ? 'TYPE A NAME' + DOT + 'ENTER DONE' + DOT + 'BACKSPACE DELETE' : 'ARROWS MOVE' + DOT + 'SPACE CHOOSE' + DOT + (sub ? 'SHIFT BACK' : 'J STRIKE' + DOT + 'SHIFT DODGE');
      text(ctx, textW(hint) < vw - 12 ? hint : hint.split(DOT).slice(0, 2).join(DOT), cx, vh - 13 - safe.b, FAINT, { align: 0.5 });
    }
    if (T.t < 16 && T.ready) veil(ctx, 0, 0, vw, vh, NIGHT, 16 - T.t);
    if (T.leave) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, T.leave));
  };
  return T;
}
