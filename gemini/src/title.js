// The title screen, drawn on the game's own canvas in the game's own pixels: the name (the owner's logo: gold
// blackletter under a cracked bell in black ironwork) standing alone in the night, a cold light behind it and fog
// drifting round it. It waits for any button, and only then shows the journeys: a menu that answers the keyboard, a
// controller or a finger. Its pictures are its own (assets/title/, painted by tools/art/title.mjs) and are loaded
// here, ahead of everything else, so the name is up while the castle is still being fetched. Nothing is blended.
import { veil, screen, canvasOf } from './assets.js';
import { G, wipeSave } from './state.js';
import { text, textW, title, titleW, hasGlyph } from './font.js';
import { pressed, taps, lastDevice, label } from './input.js';
import { ROOMS } from './rooms.js';
import { sfx } from './audio.js';

const INK = '#140d1f', NIGHT = '#04030c', MOON = '#fffbe6', DIM = '#8f98b5', FAINT = '#6a7095', RED = '#d2433a', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
const DOT = hasGlyph('·') ? ' · ' : '  -  ', SKY1 = '#080818';
const clock = (t) => { const m = Math.floor(t / 3600); return m >= 60 ? Math.floor(m / 60) + 'H ' + String(m % 60).padStart(2, '0') + 'M' : m + 'M'; };

// The pictures: drawn once each has come (the first frames may be bare night).
const PIC = {};
const FOGS = ['fog_far', 'fog_mid', 'fog_near', 'fog_wisp', 'bank_l', 'bank_r', 'bank_low'];   // each has a `_lit` twin: the same fog in moon teal
for (const n of ['logo', 'logo_lit', 'logo_s', 'logo_s_lit', 'glow', 'fog_mask', ...FOGS, ...FOGS.map((f) => f + '_lit'), 'glint0', 'glint1', 'glint2']) { const im = new Image(); im.onload = () => { PIC[n] = im; }; im.src = 'assets/title/' + n + '.png'; }
// where the gold catches the light (fractions of the logo's box): the bell's shoulder, letter heads, the middle stone
const GLINTS = [[0.497, 0.2], [0.075, 0.42], [0.335, 0.5], [0.655, 0.47], [0.93, 0.36], [0.5, 0.905], [0.2, 0.62], [0.8, 0.6]];
const DIAMOND = ['..5..', '.545.', '54p45', '.424.', '..2..'], DP = { 5: GOLD[5], 4: GOLD[4], 2: GOLD[2], p: PURPLE };
const gem = (ctx, x, y) => DIAMOND.forEach((r, j) => { for (let i = 0; i < 5; i++) if (DP[r[i]]) { ctx.fillStyle = DP[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } });

// Three journeys, each in its own slot. An empty slot asks for a name: typed on a keyboard, or picked letter by letter
// from a grid with a controller or a finger. A kept slot can be taken up again, or erased (it asks once).
const NAMEMAX = 10, TURN = 30, HALF = 12;   // the turn from the name to the journeys: the bell tolls, the name goes, the smaller one comes
const HOT = [224, 78];   // the hot core of the glow picture (tools/art/title.mjs): it sits behind the bell
const PLATE = '#3a2c55';
// a picture with only `level` of every 16 of its pixels left (an ordered screen, never a blend): how the name comes and goes
let scratch = null, lightC = null;
function dissolved(im, level) { if (level >= 16) return im; scratch = scratch || canvasOf(1, 1); if (scratch.width !== im.width || scratch.height !== im.height) { scratch.width = im.width; scratch.height = im.height; }
  const x = scratch.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, im.width, im.height); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'destination-out'; x.fillStyle = screen('#000', 16 - level); x.fillRect(0, 0, im.width, im.height); return scratch; }
const KEYROWS = ['ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ0123', "456789 -'."].map((r) => [...r].filter((c) => c === ' ' || hasGlyph(c))).concat([['DEL', 'DONE']]);
const TYPED = new Set(KEYROWS.slice(0, -1).flat());
const where = (sv) => (ROOMS[sv.room] ? ROOMS[sv.room].name : '').toUpperCase();
export function makeTitle(onStart) {
  const T = { t: 0, load: 0, ready: false, saves: [null, null, null], mode: 'press', turn: 0, at: 0, any: false, padWas: true, sel: 0, slot: 0, leave: 0, go: null, hot: [], error: '', name: '', kx: 0, ky: 0, gone: false };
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
  // any key at all answers "press any button" (the game's own keys, a pad and a finger are read in update)
  addEventListener('keydown', (e) => { if (!T.gone && T.mode === 'press' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) T.any = true; });
  const padDown = () => { try { for (const p of navigator.getGamepads ? navigator.getGamepads() : []) if (p && p.buttons.some((b) => b.pressed || b.value > 0.5)) return true; } catch (e) { /* blocked */ } return false; };
  // The keyboard is read here, key by key, in the order the keys went down (never through the game's once-a-tick
  // `pressed`, which loses a key pressed and let go between two ticks, and a letter typed while the page still turns
  // or before the slot just chosen has asked for its name). Its keys then do not also jump, strike or open the book.
  const NEXT = new Set(['ArrowDown', 'ArrowRight', 'KeyS', 'KeyD']), PREV = new Set(['ArrowUp', 'ArrowLeft', 'KeyW', 'KeyA']);
  const PICK = new Set(['Space', 'Enter', 'NumpadEnter', 'KeyJ', 'KeyK', 'KeyZ', 'KeyX']), BACK = new Set(['Escape', 'Backspace', 'ShiftLeft', 'ShiftRight', 'KeyL', 'KeyC']);
  const ARROW = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  const keyQ = [];
  addEventListener('keydown', (e) => {
    if (T.gone || T.mode === 'press' || T.leave || !T.ready || e.metaKey || e.ctrlKey || e.altKey) return;
    const u = e.key && e.key.length === 1 ? e.key.toUpperCase() : '', enter = e.key === 'Enter' || e.code === 'NumpadEnter', k = { key: e.key, code: e.code, u, enter };
    const later = T.turn > HALF || keyQ.length;   // still turning (or keys already waiting): kept, in order, for when it can be read
    const forName = enter || e.key === 'Backspace' || e.key === 'Escape' || !!ARROW[e.key] || TYPED.has(u), forMenu = NEXT.has(e.code) || PREV.has(e.code) || PICK.has(e.code) || BACK.has(e.code) || enter;
    if (!(later ? forName || forMenu : T.mode === 'name' ? forName : forMenu)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.repeat && (enter || T.mode !== 'name')) return;   // a held key chooses once (and the key that woke the title does not run down the journeys)
    if (!later) typed(k); else if (keyQ.length < 32) keyQ.push(k);
  }, true);
  // the cursor of the letters on the page (a pad's d-pad, the arrow keys)
  const move = (dx, dy) => {
    const R = KEYROWS, ny = R.length, was = T.ky;
    if (dy) { T.ky = (T.ky + ny + dy) % ny; sfx('tick'); }
    if (T.ky !== was) T.kx = T.ky === ny - 1 ? (T.kx < R[0].length / 2 ? 0 : 1) : Math.min(was === ny - 1 ? T.kx * 5 + 2 : T.kx, R[T.ky].length - 1);   // DEL sits under the left half, DONE under the right
    const nx = R[T.ky].length; if (dx) { T.kx = (T.kx + nx + dx) % nx; sfx('tick'); }
  };
  const typed = (k) => {
    if (T.mode === 'name') {
      if (k.enter) key('DONE'); else if (k.key === 'Backspace') key('DEL'); else if (k.key === 'Escape') back();
      else if (ARROW[k.key]) move(...ARROW[k.key]); else if (TYPED.has(k.u)) key(k.u);
      return;
    }
    const n = T.mode === 'slots' ? 3 : menu().length;
    if (NEXT.has(k.code)) { T.sel = (T.sel + 1) % n; sfx('tick'); } else if (PREV.has(k.code)) { T.sel = (T.sel + n - 1) % n; sfx('tick'); }
    else if (BACK.has(k.code)) { if (T.mode !== 'slots') back(); } else if (PICK.has(k.code) || k.enter) choose(T.sel);
  };
  T.setLoad = (k) => { T.load = k; }; T.fail = (m) => { T.error = m; };
  T.setReady = (saves) => { T.ready = true; T.saves = saves; T.at = T.t; let best = -1; saves.forEach((sv, i) => { if (sv && (best < 0 || (sv.saved || 0) > (saves[best].saved || 0))) best = i; }); T.sel = T.slot = Math.max(0, best); };
  T.update = () => {
    T.t++;
    if (T.leave) { if (++T.leave > 22) { T.gone = true; T.leave = 0; onStart(...T.go); } return; }
    if (T.turn) T.turn--;
    if (!T.ready) { T.any = false; return; }
    if (T.mode === 'press') {   // the name alone, until any button, key or finger
      const pad = padDown(), go = T.any || taps.length || Object.values(pressed).some(Boolean) || (pad && !T.padWas); T.any = false; T.padWas = pad;
      if (go && T.t - T.at > 12) { T.mode = 'slots'; T.turn = TURN; sfx('toll'); }
      return;
    }
    if (T.turn > HALF) return;   // the page is still turning
    if (keyQ.length) { while (keyQ.length && !T.leave) typed(keyQ.shift()); keyQ.length = 0; }
    for (const tp of taps) for (const h of T.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return h.fn();
    if (T.mode === 'name') {
      const R = KEYROWS;
      move((pressed.right ? 1 : 0) - (pressed.left ? 1 : 0), (pressed.down ? 1 : 0) - (pressed.up ? 1 : 0));
      if (pressed.jump || pressed.attack) key(R[T.ky][T.kx]); else if (pressed.dash) key('DEL'); else if (pressed.menu) key('DONE');
      return;
    }
    const n = T.mode === 'slots' ? 3 : menu().length;
    if (pressed.down || pressed.right) { T.sel = (T.sel + 1) % n; sfx('tick'); } if (pressed.up || pressed.left) { T.sel = (T.sel + n - 1) % n; sfx('tick'); }
    if (pressed.dash && T.mode !== 'slots') back();
    else if (pressed.jump || pressed.attack || pressed.menu) choose(T.sel);
  };
  T.draw = (ctx) => {
    const vw = G.vw, vh = G.vh, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, cx = vw >> 1, t = T.t, touchy = lastDevice === 'touch';
    // Two pages: the name alone, and the journeys under a smaller name (under a finger, the page that asks for a name
    // has no logo at all: the letters to tap need the room). Each says where its logo stands; the light and the fog
    // follow the bell, and slide from one page's place to the other's while the page turns.
    const room = vw - 12 - safe.l - safe.r;
    const page = (press) => { const bare = !press && T.mode === 'name' && touchy, big = press && PIC.logo && PIC.logo.width <= room && PIC.logo.height + 46 <= vh - safe.t - safe.b, lg = bare ? null : big ? PIC.logo : PIC.logo_s;
      const lw = lg ? lg.width : 233, lh = bare ? 0 : lg ? lg.height : 96, ly = press ? Math.max(safe.t + 4, Math.round((vh - safe.b + safe.t) * 0.44) - (lh >> 1) - 6) : safe.t + (vh >= 250 ? 8 : 3);
      return { bare, big, lg, lit: big ? PIC.logo_lit : PIC.logo_s_lit, lw, lh, lx: cx - (lw >> 1), ly, by: bare ? safe.t + 30 : ly + Math.round(lh * 0.17), fy: press ? Math.max(ly + lh + 4, vh - 56) : vh - 36 - safe.b }; };
    const press = T.mode === 'press' || T.turn > HALF, A = page(true), B = page(false), P = press ? A : B;
    const f0 = T.mode === 'press' ? 0 : 1 - Math.min(1, T.turn / (TURN - 6)), f = f0 * f0 * (3 - 2 * f0), mixy = (k) => Math.round(A[k] + (B[k] - A[k]) * f);
    const by = mixy('by'), dy = by - P.by, { lg, lit, lw, lh, lx } = P, ly = P.ly + dy, my = by + 48;
    const level = press ? (T.mode === 'press' ? 16 : Math.min(16, Math.round(((T.turn - HALF) / 12) * 16))) : Math.round((1 - T.turn / HALF) * 16);
    // the night, the far fog, the cold light behind the bell, the fog the name stands in
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, vw, vh); veil(ctx, 0, my - 70, vw, 150, SKY1, 8); veil(ctx, 0, my - 36, vw, 84, SKY1, 16);
    const bob = (k, ph) => Math.round(Math.sin(t / k + ph) * 3), sway = (k, ph, a = 12) => Math.round(Math.sin(t / k + ph) * a);
    // Fog is laid twice: in the night's tones everywhere, and in moon teal where the light behind the bell reaches (the
    // lit twin cut by `fog_mask`, a screen that is whole at the bell and thins with distance), so a skein brightens as
    // it drifts through the light. Layers are ordered screens too: they show through one another and churn.
    const mx = cx - HOT[0], mk = by - HOT[1], M = PIC.fog_mask;
    const fog = (name, x, y, tiled) => { const im = PIC[name], li = PIC[name + '_lit']; if (!im) return; x = Math.round(x); y = Math.round(y);
      const lay = (c, ox, oy, w) => (im2) => { if (!tiled) { c.drawImage(im2, x - ox, y - oy); return; } const iw = im2.width; let sx = ((x % iw) + iw) % iw - iw - ox; while (sx + iw <= 0) sx += iw; for (; sx < w; sx += iw) c.drawImage(im2, sx, y - oy); };
      lay(ctx, 0, 0, vw)(im); if (!li || !M || y > mk + M.height || y + im.height < mk) return;
      lightC = lightC || canvasOf(M.width, M.height); const lc = lightC.getContext('2d'); lc.globalCompositeOperation = 'source-over'; lc.clearRect(0, 0, M.width, M.height); lay(lc, mx, mk, M.width)(li);
      lc.globalCompositeOperation = 'destination-in'; lc.drawImage(M, 0, 0); ctx.drawImage(lightC, mx, mk); };
    fog('fog_far', -t * 0.03, my - 104 + bob(260, 0), true); fog('fog_far', 190 + t * 0.022, my - 4 + bob(310, 2), true);
    if (PIC.glow) ctx.drawImage(PIC.glow, mx, mk);
    fog('fog_mid', t * 0.06, my - 70 + bob(200, 1), true); fog('fog_wisp', 300 - t * 0.09, by - 36 + bob(170, 5), true); fog('fog_mid', 260 - t * 0.045, my + 18 + bob(240, 4), true);
    if (lg && level > 0) {
      ctx.drawImage(dissolved(lg, level), lx, ly);
      if (level >= 16 && lit) {
        // the bell struck: it flashes as it tolls
        if (T.turn > TURN - 7) { const bw = Math.round(lw * 0.14), bx = (lw - bw) >> 1, bh = Math.round(lh * 0.37); ctx.drawImage(lit, bx, 0, bw, bh, lx + bx, ly, bw, bh); }
        // a sheen crosses the gold now and then: a slanted band cut from the lit logo, two rows at a time
        const st = t % 330 - 40, bx = Math.round(-30 + (st / 70) * (lw + 60));
        if (st >= 0 && st < 70) for (let y = 0; y < lh; y += 2) { const sx = bx - (y >> 1), w0 = Math.max(0, sx), w1 = Math.min(lw, sx + 16); if (w1 > w0) ctx.drawImage(lit, w0, y, w1 - w0, 2, lx + w0, ly + y, w1 - w0, 2); const e0 = Math.max(0, sx - 9), e1 = Math.min(lw, sx - 5); if (e1 > e0) ctx.drawImage(lit, e0, y, e1 - e0, 2, lx + e0, ly + y, e1 - e0, 2); }
        // and glints, one at a time, where it is brightest
        const gt = t % 64, gi = Math.floor(t / 64) % GLINTS.length, gs = gt < 4 ? 0 : gt < 8 ? 1 : gt < 14 ? 2 : gt < 18 ? 1 : gt < 22 ? 0 : -1, gp = gs >= 0 && PIC['glint' + gs];
        if (gp) ctx.drawImage(gp, lx + Math.round(GLINTS[gi][0] * lw) - (gp.width >> 1), ly + Math.round(GLINTS[gi][1] * lh) - (gp.height >> 1));
      }
    }
    // the fog in front: banks that lap the name's two flanks and the ends of its rule (its middle stays clear), and
    // the bank that lies along the foot of the page
    if (lg) { const put = (n, x, y) => { const im = PIC[n]; if (im) fog(n, x - im.width / 2, y - im.height / 2, false); }, off = P.big ? 58 : 76;
      put('bank_l', lx - off - 34 + sway(410, 0, 8), ly + lh * 0.76 + bob(230, 1)); put('bank_r', lx + lw + off + 2 + sway(370, 2), ly + lh * 0.46 + bob(190, 3));   // never across a letter: the fog is solid
      if (press) { put('bank_low', lx + lw * 0.1 - 84 + sway(330, 4), ly + lh * 0.93 + bob(260, 2)); put('bank_low', lx + lw * 0.9 + 88 + sway(390, 1), ly + lh * 0.9 + bob(210, 5)); } }
    if (PIC.fog_near) { const fy = mixy('fy') - 14 + bob(220, 2); fog('fog_near', -t * 0.1, fy, true); fog('fog_wisp', 140 + t * 0.2, fy - 6 + bob(130, 4), true); ctx.fillStyle = '#2a3560'; ctx.fillRect(0, fy + PIC.fog_near.height, vw, vh); }
    T.hot = [];
    if (press) {
      const py = Math.min(vh - safe.b - 22, P.ly + lh + 12);
      if (T.error) { text(ctx, 'THE CASTLE WOULD NOT COME', cx, py, RED, { align: 0.5 }); text(ctx, T.error.toUpperCase().slice(0, 60), cx, py + 11, DIM, { align: 0.5 }); }
      else if (!T.ready) { const bw = 120, f = Math.round(bw * T.load); text(ctx, 'SUMMONING THE CASTLE', cx, py - 2, MOON, { align: 0.5 }); ctx.fillStyle = INK; ctx.fillRect(cx - 61, py + 9, bw + 2, 5); ctx.fillStyle = GOLD[0]; ctx.fillRect(cx - 60, py + 10, bw, 3); ctx.fillStyle = GOLD[4]; ctx.fillRect(cx - 60, py + 10, f, 1); ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - 60, py + 11, f, 2); }
      else if (T.mode === 'press') { const ph = t % 72, s = 'Press any button to start', w = titleW(s);   // it breathes: bright, dimmer, a beat away
        if (ph < 58) { title(ctx, s, cx, py, ph < 44 ? GOLD[5] : GOLD[3], { align: 0.5 }); gem(ctx, cx - (w >> 1) - 12, py + 4); gem(ctx, cx + (w >> 1) + 7, py + 4); } }
      if (T.leave) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, T.leave));
      return;
    }
    const ry = P.bare ? safe.t + 4 : P.ly + lh - 2, plate = (x, y, w, h, on) => { ctx.fillStyle = INK; ctx.fillRect(x, y, w, h); ctx.fillStyle = on ? GOLD[3] : PLATE; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x, y, 1, h); ctx.fillRect(x + w - 1, y, 1, h); };
    // the menu's top: under the tagline when there is room (a phone held sideways is only about 230 px high)
    const need = T.mode === 'slots' ? 92 : T.mode === 'name' ? (P.bare ? 150 : 104) : 98, y0 = P.bare ? Math.max(ry + 6, ((vh - 20 - safe.b + safe.t - 154) >> 1) + 6) : Math.max(ry + 4, Math.min(ry + 22, vh - 25 - safe.b - need));
    if (!P.bare && y0 >= ry + 21) text(ctx, 'THE ROAD TO CASTLE VELSCOUR', cx, ry + 6, DIM, { align: 0.5 });
    {
      const pw = Math.min(330, vw - 30 - safe.l - safe.r), px = cx - (pw >> 1), bob = (t >> 4) & 1;
      // one journey's page: its name, level, where he stands and how long he has walked, or an empty page
      const slotRow = (i, y, on, hot) => {
        const sv = T.saves[i]; plate(px, y, pw, 28, on);
        title(ctx, String(i + 1), px + 9, y + 9, on ? GOLD[4] : DIM);
        if (sv) { title(ctx, sv.name || 'STRAKER', px + 24, y + 3, on ? GOLD[4] : DIM); const info = 'LEVEL ' + sv.lvl + DOT + where(sv) + DOT + clock(sv.time); text(ctx, textW(info) < pw - 32 ? info : 'LEVEL ' + sv.lvl + DOT + clock(sv.time), px + 24, y + 18, on ? DIM : FAINT); }
        else { title(ctx, 'New Journey', px + 24, y + 3, on ? GOLD[4] : DIM); text(ctx, 'AN EMPTY PAGE', px + 24, y + 18, on ? DIM : FAINT); }
        if (on) { gem(ctx, px - 10 - bob, y + 11); gem(ctx, px + pw + 5 + bob, y + 11); }
        if (hot) T.hot.push({ x: px, y, w: pw, h: 28, fn: () => { T.sel = i; choose(i); } });
      };
      // on a screen too short for three pages and the hint under them, the pages close up and the hint gives way
      const tight = T.mode === 'slots' && y0 + 92 > vh - 16 - safe.b, pitch = tight ? 29 : 32;
      if (T.mode === 'slots') for (let i = 0; i < 3; i++) slotRow(i, y0 + i * pitch, i === T.sel, true);
      else if (T.mode === 'name') {
        const cw = P.bare ? 26 : 16, ch = P.bare ? 21 : 13, gw = KEYROWS[0].length * cw;   // under a finger every letter is a key a thumb can hit
        const ask = 'JOURNEY ' + (T.slot + 1) + DOT + 'WHAT IS THIS JOURNEY CALLED?', pw2 = Math.max(gw + 24, textW(ask) + 20);
        plate(cx - (pw2 >> 1), y0 - 6, pw2, 34 + KEYROWS.length * ch + 15, false);
        text(ctx, ask, cx, y0, DIM, { align: 0.5 });
        const nm = T.name + (T.name.length < NAMEMAX && (t >> 4) & 1 ? '_' : ''), fw = 120; title(ctx, nm || ' ', cx, y0 + 12, GOLD[4], { align: 0.5 });
        ctx.fillStyle = GOLD[2]; ctx.fillRect(cx - (fw >> 1), y0 + 27, fw, 1);
        const gx = cx - (gw >> 1), gy = y0 + 34;
        KEYROWS.forEach((row, r) => row.forEach((c, k) => {
          const last = r === KEYROWS.length - 1, w = last ? gw / 2 - 4 : cw, x = last ? gx + k * (w + 8) : gx + k * cw, y = gy + r * ch + (last ? 4 : 0), on = r === T.ky && k === T.kx, ty = y + ((ch - 9) >> 1);
          if (last) plate(x, y - 1, w, ch, on);   // DEL and DONE are keys with an edge
          if (on) { veil(ctx, x + (last ? 1 : 0), y - 1 + (last ? 1 : 0), w - 1 - (last ? 1 : 0), ch - 1 - (last ? 1 : 0), GOLD[1], 16); ctx.fillStyle = GOLD[4]; ctx.fillRect(x + (last ? 1 : 0), y + ch - 3, w - 1 - (last ? 1 : 0), 1); }
          text(ctx, c === ' ' ? 'SP' : c, x + (w >> 1), ty, on ? GOLD[5] : last ? MOON : DIM, { align: 0.5 });
          T.hot.push({ x, y: y - 1, w, h: ch, fn: () => { T.ky = r; T.kx = k; key(c); } });
        }));
      } else {
        slotRow(T.slot, y0, false, false); plate(cx - 112, y0 + 31, 224, 70, false);
        if (T.mode === 'erase') text(ctx, 'THIS CANNOT BE UNDONE', cx, y0 + 36, RED, { align: 0.5 });
        menu().forEach((s, i) => { const y = y0 + 47 + i * 17, w = titleW(s), on = i === T.sel, warn = T.mode === 'erase' && i === 0;
          title(ctx, s, cx, y, warn ? (on ? '#ee7a55' : RED) : on ? GOLD[4] : DIM, { align: 0.5 });
          if (on) { gem(ctx, cx - (w >> 1) - 13 - bob, y + 4); gem(ctx, cx + (w >> 1) + 8 + bob, y + 4); }
          T.hot.push({ x: cx - 110, y: y - 3, w: 220, h: 17, fn: () => { T.sel = i; choose(i); } }); });
      }
      const name = T.mode === 'name', sub = T.mode !== 'slots';
      const hint = lastDevice === 'touch' ? (name ? 'TAP THE LETTERS' + DOT + 'DONE WHEN IT IS RIGHT' : 'TAP TO CHOOSE' + DOT + (innerHeight > innerWidth ? 'PLAY SIDEWAYS' + DOT : '') + 'CONTROLLERS WELCOME')
        : lastDevice === 'pad' ? (name ? label('jump') + ' WRITE' + DOT + label('dash') + ' DELETE' + DOT + label('menu') + ' DONE' : label('jump') + ' CHOOSE' + DOT + (sub ? label('dash') + ' BACK' : 'D-PAD MOVE'))
        : name ? 'TYPE A NAME' + DOT + 'ENTER DONE' + DOT + 'BACKSPACE DELETE' : 'ARROWS MOVE' + DOT + 'SPACE CHOOSE' + (sub ? DOT + 'SHIFT BACK' : '');
      if (!tight) text(ctx, textW(hint) < vw - 12 ? hint : hint.split(DOT).slice(0, 2).join(DOT), cx, vh - 13 - safe.b, DIM, { align: 0.5 });
    }
    if (T.leave) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, T.leave));
  };
  return T;
}
