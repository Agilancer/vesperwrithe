// HUD, banners, the pause book (status, arms, relics, the castle map, the touch controls' settings), the notice of a
// relic found, the death screen and the touch controls.
// Everything here is pixel art drawn at runtime onto small cached canvases from the master palette: no image files,
// no alpha blends (things appear and leave as ordered-dither wipes; the touch controls alone are see-through, as far
// as the player asks), nothing scaled.
import { PLACES as HUNT_PLACES, placeName, pageOf, statsOf, bounties, soreWords, huntPic, dropHunt, pagesFilled, PAGES_ALL, PAID, pays } from './hunt.js';
import { HUNTBOOK } from './huntbook.js';
import { crossing, cornerState, stillUnder, cornersOf, cornerCount, hasPosts, ALOFT, CLEAN } from './feats.js';
import { atkOf } from './heft.js';
import { ART, draw, canvasOf, screen, veil, need, swept } from './assets.js';
import { G, WEAPONS, DRAUGHT, xpFor, storeSave, clamp } from './state.js';
import { text, textW, title, titleW, wrap, read, readW, sentence, titled, trimText } from './font.js';
import { number, motes } from './fx.js';
import { SET, TOP, SHAKES, turn as setTurn, putBack, asItCame } from './settings.js';
import { pressed, held, label, lastDevice, touchUI, touchActive, taps, TOUCH_KEYS, TOUCH_ALPHA, TOUCH_SIZE, touchCfg, setTouchCfg, saveTouch, isDefaultTouch, clearInput } from './input.js';
import { atkPower, heroAs, scarfLook } from './player.js';
import { coatLookOf, bootLookOf, lookWords as harnessWords } from './coat.js';
import { scarfWords } from './scarf.js';
import { shownId, OUTFIT } from './coatfx.js';
import { SLOTS, ITEM, SPELLS, FAMILIARS, kindOf, ALL_IDS } from './gear.js';
import { TYPES, TYPE_IDS, typeOf, AFFLICT, TECHS } from './arms.js';
import { MEETS, meetOf } from './afflict.js';
import { AFF_RAMP } from './afframps.js';
import { thirstOf, ageOf, edgeOf } from './techs.js';
import { famLevel, famPow, movesAt, MOVES, UNLOCK, xpForLevel } from './famkin.js';
import { SETS } from './kit.js';
import { iconOf, equip, wornIn, stat, gift, defence, spellPower, setCount, packOf, change } from './magic.js';
import { ROOMS, TILE } from './rooms.js';
import { AREA } from './castle.js';
import { forSale, toSell, buy, sell, buyPrice, sellPrice, worn as isWorn, MAX_DRAUGHTS } from './shop.js';
import { VENDORS } from './vendors.js';
import { sfx } from './audio.js';
import { MECH, LOOK, HOW, infoOf, iconFrame, whereFound, allKept, keptBy, isCity } from './relics.js';
import { drawMarks, markIcon } from './marks.js';
import { PLAQUES, LETTERS, PORTENTS, WAKE, LORDS } from './lore.js';
import { BOSSES } from './bosses/index.js';
import { barredList, barredCount } from './barred.js';
import { charted, CHARTS, CHART_IDS, areaOf, chartCount } from './charts.js';

// ---- colours, copied from tools/art/palette.mjs (dark -> light)
export const INK = '#140d1f', NIGHT = '#04030c';
const IRON = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
export const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
export const RED = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'];
export const BLUE = ['#0c1030', '#16215a', '#24408c', '#3d6cc0', '#74a8e8', '#c2e2ff'];
export const PURPLE = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'];
export const DEEP = ['#0a0814', '#110e20', '#1a1730', '#252342', '#333358', '#45486e'];
export const STONE = ['#0d0b18', '#17152a', '#24223f', '#353558', '#4c4f76', '#6a7095', '#8f98b5', '#b9c4d6'];
const HALL = ['#120a16', '#201224', '#321c30', '#4a2a3c', '#683f48', '#8a5a55', '#b07e66', '#d6aa80'];
export const MOON = '#fffbe6', PALE = '#ecebd2', DIM = '#8f98b5', FAINT = '#6a7095';
const NOSAFE = { l: 0, r: 0, t: 0, b: 0 };

// ---- pixel tools
export const R = (c, col, x, y, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
// paint a character grid; pal maps each character to a colour ('.' and anything unmapped is left clear)
export function grid(c, x, y, rows, pal, fx = false, fy = false) {
  const h = rows.length, w = rows[0].length;
  for (let j = 0; j < h; j++) { const row = rows[fy ? h - 1 - j : j]; for (let i = 0; i < w; i++) { const col = pal[row[fx ? w - 1 - i : i]]; if (col) R(c, col, x + i, y + j); } }
}
swept(trimText);
const memo = new Map();
export const cached = (key, w, h, paint) => { let c = memo.get(key); if (!c) { if (memo.size > 240) memo.clear(); c = canvasOf(w, h); paint(c.getContext('2d'), w, h); memo.set(key, c); } return c; };
export const GP = { o: INK, 0: GOLD[0], 1: GOLD[1], 2: GOLD[2], 3: GOLD[3], 4: GOLD[4], 5: GOLD[5], p: PURPLE[2], P: PURPLE[4], k: PURPLE[0], i: IRON[2], I: IRON[4], n: NIGHT };
// a framed plate: ink outline with nipped corners, a gold band lit from the upper left, an ink line, a dark inset
export function plate(c, x, y, w, h, fill = IRON[0]) {
  R(c, INK, x + 1, y, w - 2, h); R(c, INK, x, y + 1, w, h - 2);
  R(c, GOLD[2], x + 1, y + 1, w - 2, h - 2); R(c, GOLD[4], x + 1, y + 1, w - 3, 1); R(c, GOLD[3], x + 1, y + 2, 1, h - 4);
  R(c, GOLD[1], x + 2, y + h - 2, w - 3, 1); R(c, GOLD[1], x + w - 2, y + 2, 1, h - 3);
  R(c, INK, x + 2, y + 2, w - 4, h - 4); R(c, fill, x + 3, y + 3, w - 6, h - 6);
}
// an octagonal slab (a rectangle with its corners cut by `cut` pixels), shrunk by `inset` on every side
function oct(c, col, x, y, w, h, cut, inset = 0) {
  c.fillStyle = col; const k = Math.max(0, cut - Math.ceil(inset * 0.42));
  for (let j = inset; j < h - inset; j++) { const d = Math.max(0, k - (j - inset), k - (h - 1 - inset - j)); c.fillRect(x + inset + d, y + j, w - 2 * (inset + d), 1); }
}
function disc(c, col, cx, cy, r) { c.fillStyle = col; for (let j = -r; j <= r; j++) { const hw = Math.round(Math.sqrt(r * r + r * 0.8 - j * j)); c.fillRect(cx - hw, cy + j, hw * 2 + 1, 1); } }
// centre a frame of an atlas in a box, cropping (never scaling) anything that is too big for it
function iconIn(ctx, atlas, name, x, y, w, h) {
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f) return;
  const sw = Math.min(w, f.w), sh = Math.min(h, f.h);
  ctx.drawImage(a.img, f.x + ((f.w - sw) >> 1), f.y + ((f.h - sh) >> 1), sw, sh, x + ((w - sw) >> 1), y + ((h - sh) >> 1), sw, sh);
}

// ---- the BELL of Velscour, the castle's device. Small, for ornaments:
const BELL_S = ['....3....', '...3.3...', '...454...', '..45332..', '..45332..', '.4553322.', '.4533322.', '.4533322.', '455333221', '.1111111.', '....3....', '...343...'];
// and large, cast in gold with a dark field for the hero's level, for the head of the HUD
function bigBell(c, ox, oy) {
  const hw = [2, 3, 3, 3, 5, 7, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 11, 12, 13, 13, 12, 1, 2, 2, 1], cx = ox + 14;
  for (let pass = 0; pass < 2; pass++) hw.forEach((w, j) => {
    const y = oy + 1 + j;
    if (!pass) { R(c, INK, cx - w - 1, y - 1, w * 2 + 2, 3); return; }
    for (let i = -w; i < w; i++) {
      const t = (i + w + 0.5) / (2 * w); let k = t < 0.1 ? 2 : t < 0.26 ? 4 : t < 0.36 ? 5 : t < 0.62 ? 3 : t < 0.84 ? 2 : 1;
      if (j === 22) k = Math.min(5, k + 1); if (j === 24 || j === 6 || j === 18) k = Math.max(0, k - 2); if (j >= 25) k = Math.max(1, k - 1);
      R(c, GOLD[k], cx + i, y);
    }
  });
  R(c, INK, cx - 1, oy + 2, 2, 2);                                   // the eye of the crown
  R(c, INK, cx - 8, oy + 8, 16, 11); R(c, PURPLE[0], cx - 7, oy + 9, 14, 9); R(c, PURPLE[1], cx - 7, oy + 17, 14, 1); // the field
}
const slotArt = (sel) => cached('slot' + sel, 28, 28, (c) => {
  R(c, INK, 1, 0, 26, 28); R(c, INK, 0, 1, 28, 26);
  R(c, sel ? GOLD[4] : GOLD[2], 1, 1, 26, 26); R(c, sel ? GOLD[5] : GOLD[3], 1, 1, 25, 1); R(c, sel ? GOLD[5] : GOLD[3], 1, 1, 1, 25); R(c, sel ? GOLD[2] : GOLD[1], 2, 26, 25, 1); R(c, sel ? GOLD[2] : GOLD[1], 26, 2, 1, 25);
  R(c, sel ? DEEP[3] : DEEP[1], 2, 2, 24, 24); R(c, INK, 2, 2, 24, 1); R(c, INK, 2, 2, 1, 24); R(c, sel ? DEEP[4] : DEEP[2], 3, 25, 23, 1);
  for (const [x, y] of [[1, 1], [26, 1], [1, 26], [26, 26]]) R(c, GOLD[5], x, y);
  if (sel) for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) grid(c, fx ? 20 : 3, fy ? 20 : 3, ['55555', '5....', '5....', '5....', '5....'], GP, !!fx, !!fy);
});

// ---- dither wipes. A plate appears from its middle outwards and leaves the same way, 4 px columns at a time
let wipeCv = null;
export function wipeDraw(ctx, src, x, y, k) {
  if (k >= 1) { ctx.drawImage(src, x, y); return; } if (k <= 0) return;
  if (!wipeCv || wipeCv.width < src.width || wipeCv.height < src.height) wipeCv = canvasOf(Math.max(src.width, 320), Math.max(src.height, 64));
  const w = src.width, h = src.height, c = wipeCv.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.drawImage(src, 0, 0); c.globalCompositeOperation = 'destination-out';
  for (let sx = 0; sx < w; sx += 4) { const d = Math.abs(sx + 2 - w / 2) / (w / 2), lv = Math.round(16 * clamp(k * 2 - d, 0, 1)); if (lv >= 16) continue; c.fillStyle = lv <= 0 ? '#000' : screen('#000', lv, true); c.fillRect(sx, 0, 4, h); }
  ctx.drawImage(wipeCv, 0, 0, w, h, x, y, w, h);
}
const inOut = (t, tin, life, tout) => (t < tin ? t / tin : t > life - tout ? Math.max(0, (life - t) / tout) : 1);

// ---- HUD. One reliquary frame: the bell carries the level, the plate behind the bars is a dark inset so life, mana and
// experience read over any wall, the equipped weapons hang in slots at the end.
const HUD_W = 162, HUD_H = 34, BAR_X = 31, HP_W = 96, MP_W = 60;
const hudArt = () => cached('hud', HUD_W, HUD_H, (c) => {
  for (let x = 38; x < 156; x += 14) grid(c, x, 0, ['..o..', '.o4o.', 'o424o'], GP);          // a ridge of small finials
  plate(c, 20, 3, 142, 30);
  for (const x of [26, 157]) { R(c, GOLD[5], x, 4); R(c, GOLD[0], x, 31); }
  for (const [y, w, h, col] of [[8, HP_W, 6, IRON[1]], [17, MP_W, 4, IRON[1]], [24, HP_W, 3, GOLD[0]]]) { R(c, IRON[2], BAR_X - 1, y - 1, w + 2, h + 2); R(c, NIGHT, BAR_X - 1, y - 1, w + 1, h + 1); R(c, col, BAR_X, y, w, h); }
  bigBell(c, 0, 2);
});
const BANDS = { 6: [3, 2, 2, 1, 1, 0], 4: [3, 2, 1, 0], 3: [2, 1, 0] };
function bar(ctx, x, y, w, h, v, max, tones, step, lag) {
  const fw = v > 0 ? Math.max(1, Math.round((w * clamp(v, 0, max)) / max)) : 0, lw = Math.round((w * clamp(lag ?? v, 0, max)) / max);
  if (lw > fw) R(ctx, MOON, x + fw, y, lw - fw, h);
  BANDS[h].forEach((t, j) => R(ctx, tones[t], x, y + j, fw, 1)); if (fw > 1 && fw < w) R(ctx, tones[3], x + fw - 1, y, 1, h - 1);
  // tick marks: cut into the fill, standing in the empty trough
  while ((w * step) / max < 6) step *= 2;
  for (let k = step; k < max; k += step) { const tx = x + Math.round((w * k) / max); if (tx < x + fw - 1) R(ctx, tones[0], tx, y + 1, 1, h - 1); else if (tx >= x + Math.max(fw, lw)) R(ctx, IRON[3], tx, y + h - Math.max(1, h >> 1), 1, Math.max(1, h >> 1)); }
}
let hpLag = 0;
// game-tick side of the HUD: called from update(), so nothing here depends on the frame rate
export function tickHud() {
  const s = G.save; hpLag = hpLag < s.hp ? s.hp : Math.max(s.hp, hpLag - 0.35);
  tickSip();
  if (G.banner && ++G.banner.t > lifeOf(G.banner)) G.banner = null;
  // what he finds drops from the top edge one tab at a time (beside any banner, never waiting on one); a tab that has
  // been read makes way for the next
  if (G.get && ++G.get.t > getLife(G.get)) G.get = null;
  const q = G.gets; if (q && q.length) { const b = G.get; if (!b) G.get = q.shift(); else if (b.t > 60 && b.t < getLife(b) - TAB_OUT) b.t = getLife(b) - TAB_OUT; }
  if (G.msg && (!G.banner || G.msg.lord || G.msg.board)) { const m = G.msg; const life = m.life || MSG_LIFE; if (m.sign && G.tick - m.near > 3 && m.t < life - 50) m.t = life - 50; if (++m.t > life) G.msg = null; }   // (a lord's line has its own time: src/lore.js sayBoss)   // a sign he has walked away from is gone within a second
}
const BANNER_LIFE = 112, CARD_LIFE = 180, MSG_LIFE = 190;
const lifeOf = (b) => b.life || (b.gold && b.sub ? 200 : BANNER_LIFE), getLife = (b) => (b.item && ITEM(b.item) && ITEM(b.item).rare ? 270 : CARD_LIFE);   // a relic is given its time
// A draught is drunk in play, on its own key (Q; the left bumper; the flask on a touch screen), never from the book.
// It is a swallow, not a switch: the life comes back over half a second, he walks slower while he drinks (src/player.js
// reads G.sip), a blow knocks the rest out of his hand, and the flask will not come up again for a breath after.
const SIP = 30, SIP_LOCK = 72, GREEN = '#7fe08a', GREEN_D = '#2f8a4a';
const sipWait = () => clamp(1 - (G.tick - (G.quaffAt ?? -999)) / SIP_LOCK, 0, 1);
export function quaff() {
  const s = G.save, p = G.player; if (sipWait() > 0) return;
  if (s.vials < 1 || s.hp >= s.hpMax) { sfx('deny'); G.quaffNo = G.tick; return; }
  const v = Math.min(DRAUGHT.of(s), s.hpMax - s.hp); s.vials--; G.quaffAt = G.tick; G.sip = { left: v, per: v / SIP, acc: 0, hp: s.hp }; hpLag = s.hp; sfx('vial');
  number(p.x, p.y - 70, '+' + v, GREEN, true); motes(p.x, p.y - 20, 16, [RED[4], RED[5], GOLD[5]]);
}
function tickSip() {
  const q = G.sip, s = G.save; if (!q) return;
  if (s.hp < q.hp || G.player.dead) { G.sip = null; return; }                      // struck as he drinks: the rest is spilt
  q.acc += q.per; const n = Math.min(q.left, Math.floor(q.acc + 1e-6)); q.acc -= n; q.left -= n; s.hp = Math.min(s.hpMax, s.hp + n); q.hp = s.hp;
  if (q.left <= 0 || s.hp >= s.hpMax) G.sip = null;
}
export function drawHud(ctx) {
  const s = G.save, safe = G.safe || NOSAFE, x = 4 + safe.l, y = 3 + safe.t;
  ctx.drawImage(hudArt(), x, y);
  text(ctx, s.lvl, x + 14, y + 12, MOON, { align: 0.5 });
  const low = s.hp < s.hpMax * 0.3 && (G.tick >> 3) & 1;
  bar(ctx, x + BAR_X, y + 8, HP_W, 6, s.hp, s.hpMax, low ? [RED[2], RED[3], RED[4], RED[5]] : [RED[1], RED[3], RED[4], RED[5]], 10, hpLag);
  text(ctx, s.hp, x + 157, y + 7, low ? RED[5] : MOON, { align: 1, shadow: null });
  if (G.sip) { const a = Math.round((HP_W * s.hp) / s.hpMax), b = Math.round((HP_W * Math.min(s.hpMax, s.hp + G.sip.left)) / s.hpMax); if (b > a) { R(ctx, GREEN_D, x + BAR_X + a, y + 8, b - a, 6); R(ctx, GREEN, x + BAR_X + a, y + 8, b - a, 2); } }   // the life a swallow still owes him, in green: damage leaves a pale ghost, healing never does
  bar(ctx, x + BAR_X, y + 17, MP_W, 4, s.mp, s.mpMax, [BLUE[1], BLUE[2], BLUE[3], BLUE[4]], 5);
  bar(ctx, x + BAR_X, y + 24, HP_W, 3, s.xp, xpFor(s.lvl), [GOLD[1], GOLD[2], GOLD[4], GOLD[5]], xpFor(s.lvl) / 4);
  iconIn(ctx, 'props', 'coin_0', x + 95, y + 15, 8, 8); text(ctx, s.gold, x + 104, y + 15, GOLD[4], { shadow: null });
  { const no = G.tick - (G.quaffNo ?? -99) < 12, jog = no && (G.tick >> 1) & 1 ? 1 : 0;   // the flask: it shakes when it cannot help; its tally is dim only when there is none
    iconIn(ctx, 'props', 'vial', x + 136 + jog, y + 14, 8, 9); text(ctx, s.vials, x + 157, y + 15, s.vials ? MOON : FAINT, { align: 1, shadow: null }); }
  let handX = x + 161;
  for (const id of [s.equip, s.equip2]) {
    if (!id) continue;
    ctx.drawImage(slotArt(G.player?.atk?.id === id ? 1 : 0), handX, y + 4);
    const [at, fr] = iconOf(id); iconIn(ctx, at, fr, handX + 2, y + 6, 24, 24);
    handX += 29;
  }
  const hudR = handX + (s.eq.spell ? 20 : 0);
  if (s.eq.spell) { const sp = SPELLS[s.eq.spell], ok = s.mp >= sp.mp, bx = handX + 2; ctx.drawImage(tinySlot(ok ? 1 : 0), bx, y + 8); const [at, fr] = iconOf(s.eq.spell); iconIn(ctx, at, fr, bx + 1, y + 9, 16, 16); if (!ok) veil(ctx, bx + 1, y + 9, 16, 16, NIGHT, 8); text(ctx, sp.mp, bx + 9, y + 27, ok ? BLUE[4] : FAINT, { align: 0.5 }); }
  miniMap(ctx, G.vw - 4 - safe.r, 4 + safe.t);
  // One fixed reading position. The caption, prompt and objective never
  // chase the camera. Keep the top row for status, pickups and the map.
  const mid = Math.round((G.vw + safe.l - safe.r) / 2), width = G.vw - safe.l - safe.r - 12;
  const get = G.get && !G.got ? drawFound(ctx, hudR, safe) : null;
  const banner = G.got ? null : G.banner, active = G.scen?.phase === 'run';
  const boss = G.boss && !G.boss.asleep && !G.boss.dead && !G.boss.noBar && !G.banner;
  const blocked = { get };
  let row = safe.t + (boss ? 62 : 39);
  const place = (kind, art, k = 1) => {
    const x = mid - (art.width >> 1);
    // Leave the lane in place during jumps. Briefly clear the text if
    // his sprite crosses it. No swapping sides or following his feet.
    const v = G.view, p = G.player;
    const px = v.wx + (p.x - G.cam.x) * v.k, py = v.wy + (p.y - G.cam.y) * v.k;
    if (!G.msg?.board && py + 3 >= row && py - 64 * v.k < row + art.height + 3 &&
        px + 15 * v.k > x && px - 15 * v.k < x + art.width) return;
    blocked[kind] = [x - 2, row - 1, art.width + 4, art.height + 2];
    if (k >= 1) ctx.drawImage(art, x, row);
    else wipeDraw(ctx, art, x, row, k);
    row += art.height + 1;
  };
  if (banner?.scenario) {
    const a = challengeArt(banner, width);
    place('banner', a, inOut(banner.t, 12, lifeOf(banner), 12));
    if (blocked.banner && banner.t >= 12 && banner.t <= lifeOf(banner) - 12) {
      const [x, y] = blocked.banner;
      crestLight(ctx, x + 2, y + 1, a.width, banner.t);
    }
  } else if (banner && (!G.msg?.board || active)) {
    const a = bannerArt(banner);
    place('banner', a.width <= width ? a : capArt({ text: [banner.text, banner.sub].filter(Boolean).join('. ') }, width - 42),
      inOut(banner.t, 12, lifeOf(banner), 14));
  }
  if (G.note && !banner) {
    const a = noteArt(G.note);
    place('note', a.width <= width ? a : narrowNote(G.note, width));
  }
  const m = G.msg;
  if (m && !banner?.scenario && !(active && isName(m) && !m.board) && (!blocked.banner || m.lord)) {
    place('caption', capArt(m, Math.min(322, width - 44)), inOut(m.t, 8, m.life || MSG_LIFE, 10));
  }
  const ask = G.prompt?.text;
  if (ask && !m?.board && !G.got && !(blocked.caption && blocked.banner)) {
    const prompt = ask === 'UP' ? '↑ OPEN' : /^(READ|TRADE|TRAVEL|TAKE THE CHART)$/.test(ask) ? '↑ ' + ask : ask;
    place('prompt', promptArt(prompt));
  } else if (!m && !banner && !G.got && !active) {
    const route = crossing();
    if (route) place('prompt', promptArt(route));
  }
  if (G.scen && !G.got) drawMarks(ctx, blocked);
  // Short combat words and personal restores have their own fixed slot.
  const feedback = G.nums.length ? G.nums.filter(q => q.hud).slice(-2) : G.nums;
  if (feedback.length && !G.got && !m && !banner) {
    const words = feedback.map(q => q.n).join('   ');
    if (textW(words) < width - 12) place('feedback', promptArt(words));
  }
}
const promptArt = (s) => cached('prompt|' + s, textW(s) + 12, 15, (c, w, h) => { plate(c, 0, 0, w, h, DEEP[1]); text(c, s, 6, 4, GOLD[4], { shadow: null }); });
// Fixed reading slips under the status row.
const LOZ = ['..o..', '.o4o.', 'o454o', '.o2o.', '..o..'], DOT = ['.4.', '4p4', '.2.'];
function slip(c, w, h) {
  for (let j = 0; j < h; j++) { const ins = Math.round((Math.abs(j + 0.5 - h / 2) / (h / 2)) * 7); R(c, INK, ins, j, w - ins * 2, 1); if (j > 0 && j < h - 1) R(c, DEEP[0], ins + 2, j, w - ins * 2 - 4, 1); }
  rules(c, 11, w - 22, 1, h - 2);
}
// a pair of gold hairlines, the same at rest from either end: bright over the middle third, a step down toward the points
function rules(c, x, w, y0, y1) { const t = Math.round(w / 3); R(c, GOLD[1], x, y0, w, 1); R(c, GOLD[3], x + t, y0, w - 2 * t, 1); R(c, GOLD[0], x, y1, w, 1); R(c, GOLD[1], x + t, y1, w - 2 * t, 1); }
const isName = (m) => !!m.sign && !/[.!?:,]/.test(m.text);
function capArt(m, ww) {
  const heading = !touchActive() && G.vh >= 240 && m.board?.lesson, plate = isName(m), body = plate ? titled(m.text) : sentence(m.text), lines = plate ? [body] : wrap(body, ww, readW);
  const tw = Math.max(heading ? textW(heading) : 0, ...lines.map(plate ? titleW : readW)), w = (tw + (plate ? 60 : 40)) & ~1, h = plate ? 22 : lines.length * 11 + 7 + (heading ? 11 : 0);
  return cached('cap|' + (heading || '') + '|' + ww + '|' + plate + '|' + m.text, w, h + 2, (c) => {
    c.translate(0, 2); slip(c, w, h); grid(c, (w >> 1) - 2, -2, LOZ, GP);
    if (heading) text(c, heading.toUpperCase(), w / 2, 5, GOLD[4], { align: 0.5 });
    if (plate) { title(c, body, w / 2, 5, GOLD[4], { align: 0.5 }); for (const fx of [0, 1]) grid(c, fx ? (w >> 1) + Math.ceil(tw / 2) + 7 : (w >> 1) - Math.ceil(tw / 2) - 10, 8, DOT, GP); }
    else lines.forEach((l, i) => read(c, l, w / 2, (heading ? 16 : 5) + i * 11, PALE, { align: 0.5 }));
  });
}
// The seal splits open along the gold rule. A pair of hooked feathers frames
// a bloodstone, with one glint travelling out along each blade.
const PINION = [
  '......................ooo',
  '..................oooo54o',
  '..............oooo55441o.',
  '..........oooo5544311oo..',
  '......oooo55443111oo4o...',
  '...ooo55443111oooo431o...',
  '.oo5443111oooo44311oo....',
  'o53111oooo443111ooo......',
  '.ooooo443111oooo41o......',
  '....o211oooo4431oo.......',
  '.....ooo44311ooo.........',
  '.......o11ooo............',
  '........oo...............',
];
const RUBY = ['....o....','...o5o...','..o54go..','.o54dd1o.','o4hddrr1o',
  '.ogdrr1o.','..o3r1o..','...o2o...','....o....'];
const ENAMEL = { ...GP, h: RED[5], g: GOLD[3], d: RED[4], r: RED[2] };
function challengeArt(b, width) {
  const name = titled(b.text), goal = sentence(b.sub);
  const tag = textW('SCENARIO') + 10, show = titleW(name) + tag + 84 <= width;
  const head = titleW(name) + (show ? tag : 0);
  const lines = wrap(goal, width - 44, readW);
  const side = Math.max(90, Math.ceil(head / 2) + 41, ...lines.map(l => Math.ceil(readW(l) / 2) + 22));
  const w = Math.min(width & ~1, side * 2), h = 23 + lines.length * 11;
  return cached('scenario|' + w + '|' + name + '|' + goal, w, h, (c) => {
    slip(c, w, h);
    const tx = w >> 1, d = Math.min(tx - 33, Math.ceil(head / 2) + 6);
    for (const east of [false, true]) {
      const x = east ? tx + d : tx - d;
      grid(c, east ? x : x - 25, 3, PINION, GP, !east);
      grid(c, x - 4, 6, RUBY, ENAMEL);
    }
    if (show) text(c, 'SCENARIO', tx - (head >> 1), 7, RED[5]);
    title(c, name, tx + (show ? tag >> 1 : 0), 4, GOLD[4], { align: 0.5 });
    lines.forEach((l, j) => read(c, l, tx, 19 + 11 * j, PALE, { align: 0.5 }));
  });
}
function crestLight(c, x, y, w, t) {
  if (SET.shake === 0) return;
  const phase = (t - 12) % 68;
  if (phase >= 26) return;
  const d = Math.round((w / 2 - 15) * phase / 26);
  for (const dir of [-1, 1]) {
    const sx = x + w / 2 + dir * d;
    R(c, GOLD[4], sx - 3, y + 1, 7, 1);
    R(c, GOLD[5], sx, y, 1, 3);
  }
}
// Very narrow screens keep every counter on a second line.
function narrowNote(n, width) {
  if (typeof n === 'string') return capArt({ text: n }, width - 44);
  const goal = capArt({ text: n.text.split(/\s{3,}/)[0] }, width - 44);
  const stats = noteArt({ ...n, text: '', tally: n.tally || n.text.split(/\s{3,}/)[1] });
  const a = canvasOf(Math.max(goal.width, stats.width), goal.height + stats.height);
  const c = a.getContext('2d');
  for (const src of [goal, stats]) c.drawImage(src, (a.width - src.width) >> 1, src === goal ? 0 : goal.height);
  return a;
}
// what a scenario asks of him, and how far along he is: the same slip, at the head of the screen. Its goal; after a point
// its tally (the wave); the time left by an hourglass (red in the last ten seconds); then, after a plain gap, what is
// left to deal with, each count beside the mark the thing wears on screen (src/marks.js: a gold lozenge for things to
// do, a red barb for foes; none at nought); and, for what he keeps or hunts, its life as a short bar.
// n: { text, tally, timer: seconds, do, kill, bar: [v, max], barK: 'kill' for a foe's } (a bare string is taken as the text)
const HOUR = ['33333', '.444.', '..4..', '.4.4.', '33333'], HOUR_RED = { o: INK, 3: RED[3], 4: RED[5] };
function noteArt(n) {
  if (typeof n === 'string') n = { text: n };
  const [goal, said] = n.text.split(/\s{3,}/), tally = n.tally || said, g = sentence(goal), gw = readW(g), tl = tally ? sentence(tally) : '', tw = tally ? readW(tl) + 13 : 0;
  const tm = n.timer != null ? String(n.timer) : '', late = tm && n.timer <= 10, mw = tm ? 8 + 8 + textW(tm) : 0;
  const chips = [['do', n.do], ['kill', n.kill]].filter(([k, v]) => v > 0 && !(k === 'kill' && v === 1 && n.barK === 'kill')).map(([k, v]) => [k, String(v)]);
  const cw = chips.length ? 8 + chips.reduce((w, [, v]) => w + 10 + textW(v), 0) + 6 * (chips.length - 1) : 0;
  const bf = n.bar ? clamp(Math.round((24 * n.bar[0]) / Math.max(1, n.bar[1])), 0, 24) : -1, bw = n.bar ? 8 + 26 : 0, w = (gw + tw + mw + cw + bw + 44) & ~1, h = 18;
  return cached('note|' + n.text + '|' + (tally || '') + '|' + tm + '|' + chips.join(',') + '|' + bf + (n.barK || ''), w, h + 2, (c) => {
    c.translate(0, 2); slip(c, w, h); grid(c, (w >> 1) - 2, -2, LOZ, GP); read(c, g, 22, 5, PALE);
    let x = 22 + gw;
    if (tally) { grid(c, x + 5, 7, DOT, GP); read(c, tl, x + 13, 5, GOLD[4]); x += tw; }
    if (tm) { x += 8; grid(c, x, 6, HOUR, late ? HOUR_RED : GP); text(c, tm, x + 8, 5, late ? RED[5] : GOLD[4], { shadow: null }); x += 8 + textW(tm); }
    if (chips.length) x += 8;
    chips.forEach(([k, v], i) => { if (i) x += 6; const ic = markIcon(k); c.drawImage(ic.c, x + 3 - ic.ox, (k === 'do' ? 12 : 10) - ic.oy); text(c, v, x + 9, 5, k === 'do' ? GOLD[4] : RED[5], { shadow: null }); x += 10 + textW(v); });
    if (n.bar) { const B = n.barK === 'kill' ? RED : GOLD; x += 8; R(c, IRON[3], x, 6, 26, 5); R(c, IRON[0], x + 1, 7, 24, 3); if (bf > 0) { R(c, B[3], x + 1, 7, bf, 3); R(c, B[4], x + 1, 7, bf, 1); } }   // a foe's life in red, the life of what he keeps in gold
  });
}
// ---- something FOUND: a slim tab that drops from the top edge of the screen, in the gap between the HUD and the
// minimap, so nothing of the room is covered: the thing itself in a small well, its name in the display face, and the
// one fact that matters in the reading face (weighed against what he has in his hand). Where the gap is too narrow the
// facts go first; then the name is set in the reading face, then on two lines of it (the last cut to the room left).
const low = (t) => { t = String(t).toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };
function cardFacts(id) {   // [words, colour, set close to the one before]
  const s = G.save; if (!id) return [[s.vials + ' carried', PALE]];
  const it = ITEM(id), k = kindOf(id);
  if (k === 'weapon') { const d = atkOf(it) - atkOf(WEAPONS[s.equip]), o = [['Attack ' + (it.oath ? atkOf(it) + edgeOf(id) : atkOf(it)), PALE]]; if (id !== s.equip && d) o.push([(d > 0 ? '▲' : '▼') + Math.abs(d), d > 0 ? GREEN : RED[5], true]); return o; }
  if (k === 'spell') return [['Mana ' + it.mp, BLUE[4]], ...(it.kind === 'ward' || it.kind === 'haste' ? [] : [['Power ' + spellPower(it), PALE]])];
  if (k === 'fam') return [[low(FAM_NOTE[it.kind]), PALE]];
  if (k === 'chart') { const c = chartCount(id); return [['+' + (c.rooms - c.walked) + ' rooms', GREEN]]; }
  const on = berth(id), d = G.save.eq[on] && G.save.eq[on] !== id ? change(on, id) : null, o = [];   // each gift, and how it stands to what he wears there
  for (const [g, nm, suf] of GIFTS.filter(([g]) => typeof it[g] === 'number' && it[g]).slice(0, 2)) { o.push([low(nm + ' +' + it[g] + (suf || '')), PALE]); if (d && d[g]) o.push([(d[g] > 0 ? '▲' : '▼') + Math.abs(d[g]), d[g] > 0 ? GREEN : RED[5], true]); }
  return o;
}
const TAB_H = 24, TAB_IN = 8, TAB_OUT = 10, WELL = 5, NAME_X = 29, TAB_PAD = 9;
const tabIns = (j) => Math.round((j * 4) / (TAB_H - 1));   // its sides lean in toward the foot: a tab hung from the edge
const cutRead = (t, w) => { if (readW(t) <= w) return t; while (t.length > 3 && readW(t + '.') > w) t = t.slice(0, -1); return t.trimEnd() + '.'; };
// the book of the tale, for a tab that says the Codex has something new in it: a purple binding, a gold band, the page edges
const CODEX_ICON = ['.oooooooooo.', 'o3PPPPPPPPPo', 'o3pppppppppo', 'o3pp4444pppo', 'o3pp2222pppo', 'o3pppppppppo', 'o3pppppppppo', 'o3pppppppppo', 'o3pppppppppo', 'o3kkkkkkkkko', 'o355555555so', '.oooooooooo.'];
const WAY_ICON = ['.......w......', '...w...i..w...', '...i..w...i...', 'oo.....i....oo', 'o4o.i....i.o4o', '.o4oiiiiiio4o.', '.o3444444443o.', '..o23iwwi32o..', '...oo2ii2oo...', '....odddddo...', '..oooooooooo..'];
// a hunting horn on its cord (the Hunter's Book); a room's square with one corner gold
const HUNT_ICON = ['.....oooo.....', '...oorrrroo...', '..orro..orro..', '.oro......oro.', '.oqo......oqo.', '.oqo......ooo.', 'o44o.....o55o.', 'o33oo...o544o.', '.os5oooo4433o.', '.osss54443ro..', '..oss544s2o...', '...oosssoo....', '.....ooo......'];
const CORNER_ICON = ['oooooooooooo..', 'o5555555kkko..', 'o54444444kko..', 'o544oooookko..', 'o54okkkkkkko..', 'o54okkkkkkko..', 'o54okkkkkkko..', 'okkkkkkkkkko..', 'okkkkkkkkkko..', 'okkkkkkkkkko..', 'oooooooooooo..'];
function codexTab(b, room) {
  const N = b.note, full = N ? N[1] : b.way ? titled(b.way).replace(/^The /, '') : b.codex, left = (h) => room - NAME_X - TAB_PAD - 1 - readW(h) - 5, head = N ? N[0] : !b.way ? 'Codex updated:' : readW(full) <= left('Wayring woken:') ? 'Wayring woken:' : 'Woken:', nm = cutRead(full, Math.max(40, left(head))), w = (NAME_X + readW(head) + 5 + readW(nm) + TAB_PAD + 1) & ~1, h = TAB_H, a = canvasOf(w, h), c = a.getContext('2d');
  for (let j = 0; j < h; j++) { const ins = tabIns(j); R(c, INK, ins, j, w - ins * 2, 1); if (j < h - 1) R(c, DEEP[1], ins + 1, j, w - ins * 2 - 2, 1); }
  { const ins = tabIns(h - 3), rw = w - ins * 2 - 4, t = Math.round(rw / 3); R(c, GOLD[1], ins + 2, h - 3, rw, 1); R(c, GOLD[3], ins + 2 + t, h - 3, rw - 2 * t, 1); }
  R(c, INK, WELL + 1, 1, 18, 20); R(c, INK, WELL, 2, 20, 18); R(c, DEEP[3], WELL + 1, 2, 18, 18); R(c, DEEP[2], WELL + 1, 2, 18, 1); R(c, DEEP[2], WELL + 1, 2, 1, 18);
  if (N) grid(c, WELL + 3, 4, N[2] === 'corner' ? CORNER_ICON : HUNT_ICON, { ...GP, s: STONE[6], r: RED[3], q: RED[1] }); else if (b.way) grid(c, WELL + 3, 6, WAY_ICON, { ...GP, i: '#5296b4', w: '#cceeee', d: '#2e6c94' }); else grid(c, WELL + 4, 5, CODEX_ICON, { ...GP, s: STONE[6] });
  read(c, head, NAME_X, 8, DIM); read(c, nm, NAME_X + readW(head) + 5, 8, GOLD[4]);
  return { img: a, ready: true };
}
function tabArt(b, room) {
  if (b.codex || b.way || b.note) return codexTab(b, room);
  const id = b.item || null, it = id ? ITEM(id) : null, k = id ? kindOf(id) : 'draught', rare = !!(it && it.rare), grand = rare || k === 'spell' || k === 'fam';
  const name = id ? (k === 'chart' ? it.name.replace(/ Chart$/i, '') : it.name) : DRAUGHT.name, gap = (f, i) => (i ? (f[2] ? 3 : 11) : 0), fw = (fs) => fs.reduce((n, f, i) => n + readW(f[0]) + gap(f, i), 0);
  const wOf = (nw, fs = []) => (NAME_X + nw + (fs.length ? 14 + fw(fs) : 0) + TAB_PAD + 1) & ~1, nameRoom = room - NAME_X - TAB_PAD - 1;
  const facts = cardFacts(id); while (facts.length && wOf(titleW(name), facts) > room) facts.pop();
  let lines = null;   // set in the reading face: one line, or two
  if (wOf(titleW(name)) > room) { if (readW(name) <= nameRoom) lines = [name]; else { const ws = wrap(name, Math.max(24, nameRoom), readW); lines = ws.length > 2 ? [ws[0], cutRead(ws.slice(1).join(' '), nameRoom)] : ws; } }
  const w = lines ? wOf(Math.max(...lines.map(readW))) : wOf(titleW(name), facts), h = TAB_H, a = canvasOf(w, h), c = a.getContext('2d');
  for (let j = 0; j < h; j++) { const ins = tabIns(j); R(c, INK, ins, j, w - ins * 2, 1); if (j < h - 1) R(c, DEEP[1], ins + 1, j, w - ins * 2 - 2, 1); }
  { const ins = tabIns(h - 3), rw = w - ins * 2 - 4, t = Math.round(rw / 3); R(c, rare ? GOLD[2] : GOLD[1], ins + 2, h - 3, rw, 1); R(c, rare ? GOLD[4] : GOLD[3], ins + 2 + t, h - 3, rw - 2 * t, 1); }   // a gold hairline along its foot, bright over the middle third
  R(c, INK, WELL + 1, 1, 18, 20); R(c, INK, WELL, 2, 20, 18); R(c, DEEP[3], WELL + 1, 2, 18, 18); R(c, DEEP[2], WELL + 1, 2, 18, 1); R(c, DEEP[2], WELL + 1, 2, 1, 18);   // the well, its floor a step lighter so a dark thing still shows
  const [at, fr] = id ? iconOf(id) : ['props', 'vial']; iconIn(c, at, fr, WELL + 1, 2, 18, 18);
  const col = grand ? GOLD[4] : MOON;
  if (lines) { lines.forEach((l, i) => read(c, l, NAME_X, lines.length > 1 ? 2 + i * 10 : 8, col)); return { img: a, ready: !!ART.atlases[at] }; }
  title(c, name, NAME_X, 6, col);
  let fx = NAME_X + titleW(name);
  facts.forEach((f, i) => { if (!i || !f[2]) { grid(c, fx + 5, 10, DOT, GP); fx += 11; } else fx += 3; read(c, f[0], fx, 9, f[1]); fx += readW(f[0]); });
  return { img: a, ready: !!ART.atlases[at] };   // an icon whose atlas is still on its way is painted again once it comes
}
// it catches the light as it comes down: the well flares, a glint runs its gold hairline, and a relic keeps twinkling
function tabShine(ctx, b, x, y, w) {
  const t = b.t - TAB_IN; if (t < 0) return;
  if (t < 6) { R(ctx, MOON, x + WELL + 1, y + 1, 18, 1); R(ctx, MOON, x + WELL + 1, y + 20, 18, 1); R(ctx, MOON, x + WELL, y + 2, 1, 18); R(ctx, MOON, x + WELL + 19, y + 2, 1, 18); }
  if (t < 24) { const ins = tabIns(TAB_H - 3), gx = x + ins + 2 + Math.round(((w - ins * 2 - 12) * t) / 24); R(ctx, GOLD[5], gx, y + TAB_H - 3, 8, 1); R(ctx, MOON, gx + 3, y + TAB_H - 3, 3, 1); }
  const it = b.item && ITEM(b.item); if (!it || !it.rare) return;
  [[WELL + 1, 2], [WELL + 18, 19], [w - 10, TAB_H - 3]].forEach(([dx, dy], i) => { const ph = ((G.tick >> 2) + i * 5) % 14; if (ph === 1) grid(ctx, x + dx - 2, y + dy - 2, ['..5..', '..5..', '55m55', '..5..', '..5..'], { 5: GOLD[5], m: MOON }); else if (ph === 0 || ph === 2) grid(ctx, x + dx - 1, y + dy - 1, ['.5.', '5m5', '.5.'], { 5: GOLD[4], m: GOLD[5] }); });
}
const tabCache = new WeakMap();
function tabOf(b, room) { let a = tabCache.get(b); if (!a || a.room !== room || !a.ready) { a = { room, ...tabArt(b, room) }; tabCache.set(b, a); } return a.img; }
// where it hangs: the room between the HUD's last slot and the minimap, at the very top of the screen
function drawFound(ctx, hudR, safe) {
  const b = G.get, L = hudR + 4, Rr = G.vw - 4 - safe.r - (5 * CW + 9) - 4, a = tabOf(b, Rr - L), w = a.width;
  const x = Math.max(L, L + ((Rr - L - w) >> 1)), life = getLife(b), k = b.t < TAB_IN ? b.t / TAB_IN : b.t > life - TAB_OUT ? Math.max(0, (life - b.t) / TAB_OUT) : 1;
  const y = safe.t - Math.round(TAB_H * (1 - k) * (1 - k));   // it drops from the edge and goes back up into it
  ctx.drawImage(a, x, y); if (k >= 1) tabShine(ctx, b, x, y, w);
  return [x - 2, safe.t, w + 4, TAB_H + 2];
}
// the title plate: a dark bar with spear-point ends and gold rules; room names wear the bell above the name
const bannerCache = new WeakMap();
function bannerArt(b) {
  let a = bannerCache.get(b); if (a) return a;
  const sub2 = b.sub ? sentence(b.sub) : '', head = titled(b.text), ic = b.icon ? 32 : 0, tw = Math.max(titleW(head), b.sub ? readW(sub2) : 0), w = (tw + ic + 56) & ~1, bh = b.sub ? 36 : 22, crown = !b.sub && !b.icon ? 7 : 0, h = bh + crown;
  a = canvasOf(w, h); const c = a.getContext('2d'), y0 = crown, mid = y0 + (bh >> 1);
  for (let j = 0; j < bh; j++) { const d = Math.abs(j + 0.5 - bh / 2), ins = Math.round((d / (bh / 2)) * 9); R(c, INK, ins, y0 + j, w - ins * 2, 1); if (j > 0 && j < bh - 1) R(c, DEEP[1], ins + 2, y0 + j, w - ins * 2 - 4, 1); }
  R(c, GOLD[2], 12, y0 + 2, w - 24, 1); R(c, GOLD[4], 12, y0 + 2, (w - 24) >> 1, 1); R(c, GOLD[1], 12, y0 + bh - 3, w - 24, 1); R(c, DEEP[2], 12, y0 + 3, w - 24, 1);
  for (const fx of [0, 1]) grid(c, fx ? w - 13 : 6, mid - 3, ['...o...', '..o4o..', '.o452o.', 'o45p21o', '.o221o.', '..o1o..', '...o...'], GP, !!fx);
  if (crown) { R(c, INK, w / 2 - 7, 0, 14, 12); R(c, DEEP[1], w / 2 - 6, 1, 12, 10); R(c, GOLD[2], w / 2 - 6, y0 + 2, 1, 1); R(c, GOLD[2], w / 2 + 5, y0 + 2, 1, 1); grid(c, w / 2 - 5, 0, BELL_S, GP); }
  const tx = w / 2 + ic / 2, ty = y0 + (b.sub ? 4 : 5) + (crown ? 1 : 0);
  if (ic) { c.drawImage(slotArt(1), tx - tw / 2 - 34, y0 + 3); iconIn(c, 'props', b.icon, tx - tw / 2 - 32, y0 + 5, 24, 24); }
  title(c, head, tx, ty, b.gold ? GOLD[4] : MOON, { align: 0.5 });
  if (b.sub) read(c, sub2, tx, y0 + 22, b.gold ? PALE : DIM, { align: 0.5 });
  bannerCache.set(b, a); return a;
}

// ---- the castle map: one cell per screen, room walls drawn round the cells you have walked, gaps where the doors are
export const CW = 8, CH = 6;
export const cellOf = () => { const r = G.room, p = G.player; return [r.mapX + clamp(Math.floor(p.x / ((r.w * TILE) / r.mapW)), 0, r.mapW - 1), r.mapY + clamp(Math.floor((p.y - 20) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1)]; };
export const markSeen = () => { const [cx, cy] = cellOf(); G.save.seen[cx + ',' + cy] = 1; };
// what a chart has laid down and he has not walked yet (src/charts.js) is in a colour of its own: `ghost`, its lit row, its walls
export const MINI = { fill: BLUE[1], lit: BLUE[2], wall: STONE[7], seam: BLUE[0], ghost: GOLD[0], glit: GOLD[1], gwall: GOLD[2] }, CHART = { fill: HALL[4], lit: HALL[5], wall: INK, seam: HALL[3], ghost: '#e0b858', glit: '#f8e09a', gwall: GOLD[2] };
// view = [x0, y0, x1, y1] in cells: only rooms that cross it are drawn (the castle has over a thousand)
// `hot`: an area drawn lit up, with K.hot, K.hlit and K.hwall in place of the rest (the Wayrings' map: src/waychart.js)
export function drawMap(ctx, ox, oy, s, K, view = null, hot = null, own = null) {   // hot: an area to light; own: a room to draw whether he has walked it or not
  const w = CW * s, h = CH * s, t = s >= 3 ? 2 : 1, seen = G.save.seen;   // every land lies on one grid, from Bellmourn's gate to the throne
  for (const r of Object.values(ROOMS)) { if (!r.mapW) continue; if (view && (r.mapX > view[2] || r.mapY > view[3] || r.mapX + r.mapW < view[0] || r.mapY + r.mapH < view[1])) continue;
    const drawn = charted(r), lit = hot && areaOf(r) === hot, ink = drawn && G.ink && G.ink.t0 !== undefined && G.ink.area === areaOf(r) ? (G.tick - G.ink.t0) * 0.5 : 1e9, was = (i, j) => r.id === own || seen[r.mapX + i + ',' + (r.mapY + j)], has = (i, j) => i >= 0 && j >= 0 && i < r.mapW && j < r.mapH && (was(i, j) || (drawn && (ink > 60 || Math.abs(r.mapX + i - G.ink.x) + Math.abs(r.mapY + j - G.ink.y) * 1.4 < ink))), wallOf = (i, j) => (!was(i, j) ? (lit ? K.hgwall : K.gwall) : lit ? K.hwall : K.wall);
    for (let j = 0; j < r.mapH; j++) for (let i = 0; i < r.mapW; i++) { if (!has(i, j)) continue; const x = ox + (r.mapX + i) * w, y = oy + (r.mapY + j) * h, g = !was(i, j);
      if (g && KEYED) keyed('ghost', x, y); R(ctx, g ? K.ghost : lit ? K.hot : K.fill, x, y, w + 1, h + 1); R(ctx, g ? K.glit : lit ? K.hlit : K.lit, x + t, y + t, w - t, 1);
      if (s > 1) { if (has(i + 1, j)) for (let k = 2; k < h; k += 4) R(ctx, K.seam, x + w, y + k, 1, 2); if (has(i, j + 1)) for (let k = 2; k < w; k += 4) R(ctx, K.seam, x + k, y + h, 2, 1); }
    }
    // walls go on after every floor of the room, so a neighbour never paints over them
    for (let j = 0; j < r.mapH; j++) for (let i = 0; i < r.mapW; i++) { if (!has(i, j)) continue; const x = ox + (r.mapX + i) * w, y = oy + (r.mapY + j) * h, W = wallOf(i, j);
      if (i === 0) R(ctx, W, x, y, t, h + 1); if (i === r.mapW - 1) R(ctx, W, x + w + 1 - t, y, t, h + 1); if (j === 0) R(ctx, W, x, y, w + 1, t); if (j === r.mapH - 1) R(ctx, W, x, y + h + 1 - t, w + 1, t);
      // the ragged edge of what has not been walked yet
      if (i > 0 && !has(i - 1, j)) for (let k = 0; k <= h; k += 2) R(ctx, W, x, y + k); if (i < r.mapW - 1 && !has(i + 1, j)) for (let k = 0; k <= h; k += 2) R(ctx, W, x + w, y + k);
      if (j > 0 && !has(i, j - 1)) for (let k = 0; k <= w; k += 2) R(ctx, W, x + k, y); if (j < r.mapH - 1 && !has(i, j + 1)) for (let k = 0; k <= w; k += 2) R(ctx, W, x + k, y + h);
    }
    const floorOf = (i, j) => (!was(i, j) ? K.ghost : lit ? K.hot : K.fill);
    if (r.gen) {   // doorways and hatches from the plan (a room's tiles are only laid out once he walks into it)
      for (const l of r.links) { if (!has(l.i, l.j)) continue; const x = ox + (r.mapX + l.i) * w, y = oy + (r.mapY + l.j) * h;
        if (l.dir === 'W' || l.dir === 'E') { const xx = l.dir === 'W' ? x : x + w + 1 - t; R(ctx, floorOf(l.i, l.j), xx, y + (h >> 1) - s + 1, t, 2 * s - 1); }
        else { const yy = l.dir === 'N' ? y : y + h + 1 - t; R(ctx, floorOf(l.i, l.j), x + (w >> 1) - s, yy, 2 * s, t); } }
      const mk = r.kind === 'warp' ? MARK.warp : r.kind === 'save' ? MARK.save : r.kind === 'boss' ? (G.save.bosses && G.save.bosses[r.area] ? K.wall : MARK.boss) : r.kind === 'relic' ? MARK.relic : null;
      if (mk && !(hot && mk !== MARK.save)) for (let j = 0; j < r.mapH; j++) for (let i = 0; i < r.mapW; i++) if (was(i, j) || (has(i, j) && (mk === MARK.save || mk === MARK.warp))) pin(ctx, mk, ox + (r.mapX + i) * w + (w >> 1), oy + (r.mapY + j) * h + (h >> 1) + 1, s, mk === MARK.warp && !(G.save.warps || {})[r.id]);
      continue;
    }
    for (const e of r.ents) if (e.type === 'npc' || (e.type === 'folk' && VENDORS[e.who]) || e.type === 'save' || (e.type === 'warp' && !hot)) { const i = clamp(Math.floor(e.x / ((r.w * TILE) / r.mapW)), 0, r.mapW - 1), j = clamp(Math.floor((e.y - 8) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1); if (has(i, j)) pin(ctx, MARK[e.type === 'npc' || e.type === 'folk' ? 'shop' : e.type], ox + (r.mapX + i) * w + (w >> 1), oy + (r.mapY + j) * h + (h >> 1) + 1, s); }   // the librarian
    for (const d of r.doors) { const left = d.x <= 0, i = left ? 0 : r.mapW - 1, j = clamp(Math.floor((d.y + d.h / 2) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1); if (!has(i, j)) continue;
      const x = ox + (r.mapX + (left ? 0 : r.mapW)) * w, y = oy + (r.mapY + j) * h + (h >> 1) - s; R(ctx, floorOf(i, j), left ? x : x + 1 - t, y + 1, t, 2 * s - 1); }
  }
  // the gold corners (src/feats.js), over the pins: won, or in iron on the book's map where a room's posts are still open
  for (const r of Object.values(ROOMS)) { if (!r.mapW || (view && (r.mapX > view[2] || r.mapY > view[3] || r.mapX + r.mapW < view[0] || r.mapY + r.mapH < view[1]))) continue; const c = cornersOf(r.id), open = K === CHART && !hot && hasPosts(r.id) && !(c & ALOFT); if (!c && !open) continue; const was = (i) => seen[r.mapX + i + ',' + r.mapY], y = oy + r.mapY * h;
    if (c & CLEAN && was(0)) gilt(ctx, ox + r.mapX * w, y, 1, true, s < 3 && K === MINI); if ((c & ALOFT || open) && was(r.mapW - 1)) gilt(ctx, ox + (r.mapX + r.mapW) * w, y, -1, !open, s < 3 && K === MINI); }
  // the ways he could not pass (src/barred.js), over everything: a shut lock, or an open one in gold once he has what it wants (the Wayrings' map shows only those: where it is worth going back to)
  for (const q of barredList()) if ((!hot || q.open) && (!view || (q.x >= view[0] && q.x <= view[2] && q.y >= view[1] && q.y <= view[3]))) { const x = ox + q.x * w + (w >> 1) - 2, y = oy + q.y * h + (h >> 1) - 3, k = G.inkLock && G.inkLock.id === q.r.id ? G.tick - G.inkLock.t : 99; if (k > 40 || (k >> 2) & 1) lock(ctx, x, y, q.open); }
}
// a corner of a room's square turned gold: the left one for a room gone through without a scratch, the right for one crossed off its floor (dull: it could be)
function gilt(ctx, x, y, d, won, bare = false) {   // bare: on the wall's own line, for the small map
  const X = (n, k) => (d > 0 ? x + n : x - n - k + 1), a = won ? GOLD[4] : IRON[5]; if (bare) { R(ctx, a, X(0, 5), y, 5, 1); R(ctx, a, X(0, 1), y, 1, 5); return; }
  R(ctx, INK, X(0, 5), y, 5, 1); R(ctx, INK, X(0, 1), y, 1, 5); R(ctx, a, X(1, 4), y + 1, 4, 1); R(ctx, a, X(1, 1), y + 1, 1, 4); if (won) { R(ctx, GOLD[5], X(1, 2), y + 1, 2, 1); R(ctx, a, X(2, 1), y + 2, 1, 1); }
}
// a lock, 7 x 7 with its ink: shut and iron, or sprung and gold (it catches the light now and then)
const LOCK = ['.ooooo.', '.oaaao.', '.oaoao.', 'obbbbbo', 'obbkbbo', 'obbbbbo', 'ooooooo'], SPRUNG = ['ooooo..', 'oaaao..', 'oaooooo', 'obbbbbo', 'obbkbbo', 'obbbbbo', 'ooooooo'];
export function lock(ctx, x, y, open) { const lit = open && ((G.tick >> 3) & 7) === 0; grid(ctx, x - 1, y, open ? SPRUNG : LOCK, open ? { o: INK, a: lit ? MOON : GOLD[5], b: lit ? MOON : GOLD[4], k: INK } : { o: INK, a: IRON[5], b: '#c8d2dc', k: INK }); }
// what the map marks: places to rest, warp stones, shops (the librarian, the folk of Bellmourn), bosses not yet beaten, relics not yet taken
const MARK = { save: '#5fb0ff', warp: '#b06ef0', shop: '#7fe08a', boss: '#d42a2a', relic: '#f7d564' };
// a mark on the map, never smaller than three pixels and rimmed in ink so it reads on the parchment
let KEYED = null; const keyed = (col, x, y) => { const k = KEYED; if (k && x >= k.x && y >= k.y && x < k.x + k.w && y < k.y + k.h) k.on.add(col); };   // the marks that show on the book's page, for its key
function pin(ctx, col, x, y, s, asleep = false) { keyed(col, x, y); const r = Math.max(2, s + 1) + (asleep ? 1 : 0); R(ctx, INK, x - r, y - r, 2 * r, 2 * r); R(ctx, col, x - r + 1, y - r + 1, 2 * r - 2, 2 * r - 2); if (asleep) R(ctx, INK, x - r + 2, y - r + 2, 2 * r - 4, 2 * r - 4); }   // (a Wayring he has not stood on is hollow)
export function marker(ctx, x, y, big) {
  const on = (G.tick >> 3) & 1;
  if (!big) { R(ctx, INK, x - 2, y - 1, 5, 3); R(ctx, INK, x - 1, y - 2, 3, 5); R(ctx, on ? MOON : '#ffc23c', x - 1, y, 3, 1); R(ctx, on ? MOON : '#ffc23c', x, y - 1, 1, 3); return; }
  grid(ctx, x - 4, y - 4, ['....o....', '...oao...', '..oabao..', '.oabbbao.', 'oabbcbbao', '.oabbbao.', '..oabao..', '...oao...', '....o....'], { o: INK, a: on ? RED[5] : RED[3], b: on ? MOON : RED[4], c: on ? MOON : RED[5] });
}
// the corner map: the five screens by three round him, whatever rooms they belong to
function miniMap(ctx, right, top) {
  const NW = 5, NH = 3, w = NW * CW + 9, h = NH * CH + 9, x = right - w, y = top, [pcx, pcy] = cellOf(), vx = pcx - 2, vy = pcy - 1;
  ctx.drawImage(cached('mini' + w + 'x' + h, w, h, (c) => { plate(c, 0, 0, w, h, NIGHT); for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) R(c, DEEP[3], 4 + i * CW + 4, 4 + j * CH + 3); }), x, y);
  if (G.ink && G.ink.t0 === undefined) { G.ink.t0 = G.tick; G.ink.x = pcx; G.ink.y = pcy; } else if (G.ink && G.tick - G.ink.t0 > 130) G.ink = null;   // a chart he has just come by draws itself on, outward from where he is
  ctx.save(); ctx.beginPath(); ctx.rect(x + 3, y + 3, w - 6, h - 6); ctx.clip();
  drawMap(ctx, x + 4 - vx * CW, y + 4 - vy * CH, 1, MINI, [vx - 1, vy - 1, vx + NW + 1, vy + NH + 1]);
  ctx.restore();
  for (const [i, j] of stillUnder()) { const X = x + 4 + Math.round((i - vx) * CW), Y = y + 4 + Math.round((j - vy) * CH); if (X > x + 4 && X < x + w - 6 && Y > y + 4 && Y < y + h - 6) { R(ctx, INK, X - 1, Y - 1, 4, 4); R(ctx, (G.tick >> 4) & 1 ? IRON[5] : STONE[7], X, Y, 2, 2); } }   // a foe still under the earth, in a room he has not been touched in
  marker(ctx, x + 4 + 2 * CW + 4, y + 4 + CH + 3, false);
  // what this room may still win him, at the head of the plate: the left corner while he is unhurt and its foes stand, the right in a room with posts; red as it is lost, bright once won
  cornerState().forEach((k, i) => { if (!k || (k === 2 && (G.tick >> 2) & 1)) return; const X = (n, l) => (i ? x + w - n - l : x + n), c = k === 3 ? GOLD[5] : k === 2 ? RED[4] : IRON[5], e = k === 3 ? GOLD[4] : k === 2 ? RED[3] : IRON[3]; R(ctx, INK, X(0, 9), y, 9, 4); R(ctx, INK, X(0, 4), y, 4, 9); R(ctx, c, X(1, 7), y + 1, 7, 1); R(ctx, e, X(1, 7), y + 2, 7, 1); R(ctx, c, X(1, 1), y + 1, 1, 7); R(ctx, e, X(2, 1), y + 2, 1, 6); });
}

// ---- the pause book
const PAGES = ['Status', 'Equipment', 'Outfit', 'Relics', 'Map', 'Codex', 'Hunt', 'Settings'], OUTFIT_PAGE = 2, RELIC_PAGE = 3, MAP_PAGE = 4, CODEX_PAGE = 5, HUNT_PAGE = 6, SETTINGS_PAGE = 7, CONTROLS_PAGE = 8;
const pages = () => (touchUI.on ? [...PAGES, 'Controls'] : PAGES);   // the touch controls' page, on a screen that has them
const setMenu = (m) => { if (!m) dropHunt(); G.menu = m; document.body.classList.toggle('menu', !!(m || G.got)); };
// the book opens on its first page, or (from the notice of a relic just found) on the Relics page with that relic chosen
export function openMenu(page = 0, relic = null) { setMenu({ page, slot: 0, focus: 'slots', sel: 0, cols: 8, hot: [], rsel: relic ? Math.max(0, allKept().indexOf(relic)) : 0 }); taps.length = 0; sfx('folioOpen'); }
// what he has that fits a place on him, in the order the list is sorted; every place but the first weapon may also be
// left empty (null, always first). The sorted list is kept until what he owns or the order changes.
const SORTS = { weapon: ['BY TYPE', 'BY ATTACK', 'NEWEST'], other: ['BY KIND', 'BEST FIRST', 'NEWEST'] };
const weaponSlot = (slot) => slot === 'weapon' || slot === 'weapon2';
const sortsOf = (slot) => (weaponSlot(slot) ? SORTS.weapon : SORTS.other);
const TYPE_AT = new Map(TYPE_IDS.map((t, i) => [t, i]));
const kindKey = (it) => (it.type ? String(TYPE_AT.get(it.type)).padStart(2, '0') : it.parts ? String(it.parts.shape || it.parts.setting || it.parts.pendant || it.parts.pattern || '') : String(it.kind || it.el || ''));
const FAM_ID = new Map(Object.entries(FAMILIARS).map(([k, v]) => [v, k])), famLvOf = (it) => famLevel((G.save.famXp || {})[FAM_ID.get(it)]);   // a familiar's power is the power of its level
const powerOf = (it) => (it.atk && it.type ? atkOf(it) : it.atk) || (it.pow && famPow(it.pow, famLvOf(it))) || (it.def || 0) * 2 + GIFTS.reduce((n, [k]) => n + (k !== 'def' && typeof it[k] === 'number' ? Math.min(6, it[k]) : 0), 0);
function choices(slot, mode = 0) {
  const s = G.save, S = SLOTS.find((q) => q.id === slot), own = s[S.own], m = G.menu, key = slot + '/' + mode + '/' + own.length;
  if (m && m.lc && m.lc.key === key) return m.lc.list;
  const ids = own.filter((id) => S.from[id]), at = new Map(own.map((id, i) => [id, i]));
  if (mode === 2) ids.sort((a, b) => at.get(b) - at.get(a));
  else ids.sort((a, b) => { const A = S.from[a], B = S.from[b]; if (mode === 0) { const ka = kindKey(A), kb = kindKey(B); if (ka !== kb) return ka < kb ? -1 : 1; } return powerOf(B) - powerOf(A) || (A.name < B.name ? -1 : 1); });
  const list = slot === 'weapon' ? ids : [null, ...ids]; if (m) m.lc = { key, list }; return list;
}
// a held direction repeats: once, a pause, then steadily, then fast
const repeat = (m, d) => pressed[d] || (held[d] && m.hold > 14 && (m.hold > 60 || (m.hold & 3) === 0));
// ---- the Outfit page: for his scarf, his coat and his boots, a piece he owns may be SHOWN in place of the one he
// wears: its look alone, none of its gifts. The choices for a place: what he wears (null), as he set out ('own'), then
// every piece of that kind he owns.
const lookWords = (slot, id) => (slot === 'scarf' ? scarfWords(id, ITEM(id)) : harnessWords(slot, id));   // what a look does, in a few words (a scarf's: src/scarf.js)
const PLACES = [...OUTFIT, 'fx'], OUT_NAME = { scarf: 'SCARF', armour: 'COAT', boots: 'BOOTS', fx: 'EFFECTS' };
const tierOf = (slot, id) => (slot === 'armour' ? coatLookOf(id) : slot === 'boots' ? bootLookOf(id) : null)?.tier ?? ITEM(id).tier ?? -1;
// in the order the road gives them: the plain first, the living last
const outChoices = (slot) => { if (slot === 'fx') return [null, 'quiet']; const s = G.save, S = SLOTS.find((q) => q.id === slot), ids = s.items.filter((id) => S.from[id]); ids.sort((a, b) => tierOf(slot, a) - tierOf(slot, b) || (S.from[a].name < S.from[b].name ? -1 : 1)); return [null, 'own', ...ids]; };
const outLabel = (slot, v) => (slot === 'fx' ? (v ? 'QUIET' : 'FULL') : v === 'own' ? 'PLAIN' : v ? ITEM(v).name : 'AS WORN');
const outLooks = (pick) => { const id = (k) => (pick && k in pick ? (pick[k] === 'own' ? null : pick[k] || G.save.eq[k] || null) : shownId(k)); return [scarfLook(id('scarf')), coatLookOf(id('armour')), bootLookOf(id('boots'))]; };
export function updateMenu() {
  const m = G.menu, s = G.save; let act = null;
  for (const t of taps) for (const h of m.hot) if (t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h) act = h;
  const inList = (m.page === 1 && m.focus === 'list') || (m.page === OUTFIT_PAGE && m.ofocus === 'list') || ((m.page === CONTROLS_PAGE || m.page === SETTINGS_PAGE) && m.cf >= 0);
  if (pressed.menu || (pressed.dash && !inList) || (act && act.close)) { setMenu(null); storeSave(); sfx('folioClose'); return; }
  if (m.page === MAP_PAGE) { m.pan = m.pan || [0, 0]; if (G.tick % 3 === 0) { if (held.up) m.pan[1]--; if (held.down) m.pan[1]++; const by = m.scale > 1 ? 1 : 2; if (held.attack && held.left) m.pan[0] -= by; if (held.attack && held.right) m.pan[0] += by; } if (act && act.slide) { m.pan[0] += act.slide[0]; m.pan[1] += act.slide[1]; sfx('tick'); } }   // up and down slide the chart; strike held, left and right do (a finger has the arrows)
  const order = pressed.attack2 || (pressed.spell && lastDevice !== 'pad');   // (on a pad the bumper that casts turns the page)
  const turn = (d) => { const n = pages().length; m.page = (m.page + d + n) % n; m.cf = -1; m.focus = 'slots'; m.ofocus = 'slots'; if (m.page === 1) m.slot = d > 0 ? 0 : SLOTS.length - 1; if (m.page === OUTFIT_PAGE) m.oslot = d > 0 ? 0 : PLACES.length - 1; sfx('bookPage'); };
  // on the equipment page left and right walk the row of places first, and only turn the page from its ends
  const was = m.page;
  if (pressed.pageL || pressed.pageR) { const sl = m.slot, os = m.oslot; turn(pressed.pageR ? 1 : -1); m.slot = sl; m.oslot = os; m.sure = null; return; }   // two keys that turn it from anywhere, and leave each page as it stood
  if (m.page !== 1 && m.page !== OUTFIT_PAGE && m.page !== RELIC_PAGE && m.page !== CODEX_PAGE && m.page !== HUNT_PAGE && !(m.page === MAP_PAGE && held.attack) && !((m.page === CONTROLS_PAGE || m.page === SETTINGS_PAGE) && m.cf >= 0)) { if (pressed.right) turn(1); else if (pressed.left) turn(-1); }
  if (act && act.page !== undefined && act.page !== m.page) { m.page = act.page; m.focus = 'slots'; m.ofocus = 'slots'; m.cf = -1; sfx('bookPage'); }
  else if (m.page === SETTINGS_PAGE && was === SETTINGS_PAGE) setSettings(m, act);
  else if (m.page === CONTROLS_PAGE && was === CONTROLS_PAGE) {
    // the touch controls: how see-through, how big, and where (the editor). Up and down choose; left and right set a
    // value; a change here is kept at once
    m.cf = m.cf ?? -1; const go = (k) => { if (k === 'move') { openTouchEdit(); return; } if (k === 'reset') { if (m.sure !== 'reset') { m.sure = 'reset'; sfx('tick'); return; } m.sure = null; setTouchCfg(null); saveTouch(); sfx('ok'); return; } if (nudge(k[0], k[1] === '+' ? 1 : -1)) saveTouch(); };
    if (act && act.tc) { m.cf = act.row ?? m.cf; if (act.tc !== 'reset') m.sure = null; go(act.tc); }
    else if (m.cf < 0) { if (pressed.down || pressed.jump || pressed.attack) { m.cf = 0; sfx('tick'); } }
    else {
      if (pressed.down && m.cf < 3) { m.cf++; m.sure = null; sfx('tick'); } else if (pressed.up) { m.cf--; m.sure = null; sfx('tick'); }
      else if (m.cf < 2 && (pressed.left || pressed.right)) go((m.cf ? 's' : 'a') + (pressed.right ? '+' : '-'));
      else if (m.cf >= 2 && (pressed.jump || pressed.attack)) go(m.cf === 2 ? 'move' : 'reset');
      else if (pressed.dash) { m.cf = -1; m.sure = null; sfx('tick'); }
    }
    if (G.menu !== m) return;
  }
  else if (m.page === OUTFIT_PAGE && was === OUTFIT_PAGE) {
    m.hold = held.up || held.down ? (m.hold || 0) + 1 : 0; m.oslot = m.oslot || 0; m.ofocus = m.ofocus || 'slots';
    const slot = PLACES[m.oslot], list = outChoices(slot), n = list.length, rows = m.orows || 6, cur = Math.max(0, list.indexOf(s.outfit[slot] ?? null));
    const open = () => { m.ofocus = 'list'; m.osel = cur; m.otop = cur - (rows >> 1); sfx('tick'); };
    const show = () => { const v = list[m.osel]; if ((s.outfit[slot] ?? null) === v) { sfx('tick'); return; } s.outfit[slot] = v; storeSave(); sfx('ok'); };
    if (act && act.oslot !== undefined) { m.oslot = act.oslot; const l2 = outChoices(PLACES[m.oslot]); m.ofocus = 'list'; m.osel = Math.max(0, l2.indexOf(s.outfit[PLACES[m.oslot]] ?? null)); m.otop = m.osel - (rows >> 1); sfx('tick'); }
    else if ((act && act.oreset) || order) { for (const k of OUTFIT) s.outfit[k] = null; if (m.ofocus === 'list') m.osel = 0; storeSave(); sfx('ok'); }   // everything as he wears it again
    else if (act && act.oitem !== undefined) { if (m.ofocus === 'list' && m.osel === act.oitem) show(); else { m.ofocus = 'list'; m.osel = act.oitem; sfx('tick'); } }
    else if (act && act.oshow) show();
    else if (act && act.oscroll) { m.ofocus = 'list'; m.osel = clamp((m.osel || 0) + act.oscroll * rows, 0, n - 1); m.otop = (m.otop || 0) + act.oscroll * rows; sfx('tick'); }
    else if (m.ofocus === 'slots') {
      if (pressed.right) { if (m.oslot < PLACES.length - 1) { m.oslot++; sfx('tick'); } else turn(1); }
      else if (pressed.left) { if (m.oslot > 0) { m.oslot--; sfx('tick'); } else turn(-1); }
      else if (pressed.down || pressed.jump || pressed.attack) open();
    } else {
      if (repeat(m, 'down') && m.osel < n - 1) { m.osel++; sfx('tick'); } else if (repeat(m, 'up')) { if (m.osel > 0) { m.osel--; sfx('tick'); } else if (pressed.up) { m.ofocus = 'slots'; sfx('tick'); } }
      if (pressed.right && m.osel < n - 1) { m.osel = clamp(m.osel + rows, 0, n - 1); sfx('tick'); } if (pressed.left && m.osel > 0) { m.osel = clamp(m.osel - rows, 0, n - 1); sfx('tick'); }
      if (pressed.jump || pressed.attack) show(); if (pressed.dash) { m.ofocus = 'slots'; sfx('tick'); }
    }
    if (m.ofocus === 'list') m.osel = clamp(m.osel || 0, 0, n - 1);
  }
  else if (m.page === CODEX_PAGE && was === CODEX_PAGE) {
    // left and right walk the four sections and turn the page from the ends; up and down walk the entries
    m.hold = held.up || held.down ? (m.hold || 0) + 1 : 0; m.cx = m.cx || 0; const n = codexOf(m.cx).length, was2 = m.csel || 0;
    if (act && act.ctab !== undefined) { if (m.cx !== act.ctab) { m.cx = act.ctab; m.csel = 0; m.ctop = 0; sfx('tick'); } }
    else if (act && act.centry !== undefined) m.csel = act.centry;
    else if (act && act.cscroll) { m.csel = clamp((m.csel || 0) + act.cscroll * (m.crows || 8), 0, n - 1); m.ctop = (m.ctop || 0) + act.cscroll * (m.crows || 8); }
    else if (pressed.left) { if (m.cx === 0) turn(-1); else { m.cx--; m.csel = 0; m.ctop = 0; sfx('tick'); } }
    else if (pressed.right) { if (m.cx === CODEX_TABS.length - 1) turn(1); else { m.cx++; m.csel = 0; m.ctop = 0; sfx('tick'); } }
    else if (repeat(m, 'down') && (m.csel || 0) < n - 1) m.csel = (m.csel || 0) + 1;
    else if (repeat(m, 'up') && (m.csel || 0) > 0) m.csel--;
    if (m.page === CODEX_PAGE) { m.csel = clamp(m.csel || 0, 0, Math.max(0, codexOf(m.cx).length - 1)); if (m.csel !== was2) sfx('tick'); }
  }
  else if (m.page === HUNT_PAGE && was === HUNT_PAGE) {
    // left and right walk the places and turn the page from the ends; up and down walk the kinds
    m.hold = held.up || held.down ? (m.hold || 0) + 1 : 0; huntAt(m); const n = huntOf(m.hx).length, was2 = m.hsel, go = (d) => { m.hx = clamp(m.hx + d, 0, HUNT_PLACES.length - 1); m.hsel = 0; m.htop = 0; sfx('tick'); };
    if (act && act.hplace) { if (HUNT_PLACES[m.hx + act.hplace]) go(act.hplace); }
    else if (act && act.hentry !== undefined) m.hsel = act.hentry;
    else if (act && act.hscroll) { m.hsel = clamp(m.hsel + act.hscroll * (m.hrows || 8), 0, n - 1); m.htop = (m.htop || 0) + act.hscroll * (m.hrows || 8); }
    else if (pressed.left) { if (m.hx === 0) turn(-1); else go(-1); }
    else if (pressed.right) { if (m.hx === HUNT_PLACES.length - 1) turn(1); else go(1); }
    else if (repeat(m, 'down') && m.hsel < n - 1) m.hsel++;
    else if (repeat(m, 'up') && m.hsel > 0) m.hsel--;
    if (m.hsel !== was2) sfx('tick');
  }
  else if (m.page === RELIC_PAGE && was === RELIC_PAGE) {
    // the arrows walk the grid of relics (every place in it, found or not); left and right turn the page from its ends
    const { cells } = relicGrid(), cur = cells[clamp(m.rsel || 0, 0, cells.length - 1)], was2 = m.rsel || 0;
    const at = (r, c) => cells.findIndex((q) => q.r === r && q.c === c), len = (r) => cells.filter((q) => q.r === r).length;
    m.hold = held.up || held.down ? (m.hold || 0) + 1 : 0;
    if (act && act.relic !== undefined) m.rsel = act.relic;
    else if (repeat(m, 'down') || repeat(m, 'up')) { const r = cur.r + (held.down ? 1 : -1); if (len(r)) m.rsel = at(r, Math.min(cur.c, len(r) - 1)); }
    else if (pressed.left) { if (cur.c === 0) turn(-1); else m.rsel = at(cur.r, cur.c - 1); }
    else if (pressed.right) { if (cur.c === len(cur.r) - 1) turn(1); else m.rsel = at(cur.r, cur.c + 1); }
    m.rsel = clamp(m.rsel || 0, 0, cells.length - 1); if (m.rsel !== was2) sfx('tick');
  }
  else if (m.page === 1 && was === 1) {
    m.hold = held.up || held.down ? (m.hold || 0) + 1 : 0;
    const slot = SLOTS[m.slot].id, modes = sortsOf(slot), mode = (m.sort && m.sort[slot]) || 0, list = choices(slot, mode), n = list.length, rows = m.rows || 6;
    const open = () => { m.focus = 'list'; m.sel = Math.max(0, list.indexOf(wornIn(slot))); m.top = m.sel - (rows >> 1); };
    const wear = () => { const id = list[m.sel]; if (id === wornIn(slot)) { sfx('tick'); return; } equip(slot, id); if (id !== wornIn(slot)) { sfx('deny'); return; } sfx(id ? 'equip' : 'tick'); };
    const sort = () => { const id = list[m.sel]; m.sort = m.sort || {}; m.sort[slot] = (mode + 1) % modes.length; m.sel = Math.max(0, choices(slot, m.sort[slot]).indexOf(id)); m.top = m.sel - (rows >> 1); sfx('tick'); };
    // by type, left and right leap to the next kind of weapon; otherwise a page at a time
    const leap = (d) => { if (mode !== 0 || !weaponSlot(slot)) return clamp(m.sel + d * rows, 0, n - 1); const kd = (i) => typeOf(list[i]); let i = m.sel; if (d > 0) { while (i < n - 1 && kd(i) === kd(m.sel)) i++; return i; } if (i > 0 && kd(i - 1) !== kd(i)) i--; const k = kd(i); while (i > 0 && kd(i - 1) === k) i--; return i; };
    if (act && act.slot !== undefined) { if (m.slot !== act.slot || m.focus !== 'list') { m.slot = act.slot; m.sel = 0; m.top = 0; m.focus = 'slots'; G.menu.lc = null; const l2 = choices(SLOTS[m.slot].id, (m.sort && m.sort[SLOTS[m.slot].id]) || 0); m.focus = 'list'; m.sel = Math.max(0, l2.indexOf(wornIn(SLOTS[m.slot].id))); m.top = m.sel - (rows >> 1); } sfx('tick'); }
    else if (act && act.item !== undefined) { if (m.focus === 'list' && m.sel === act.item) wear(); else { m.focus = 'list'; m.sel = act.item; sfx('tick'); } }
    else if (act && act.equip) wear();
    else if (act && act.sort) sort();
    else if (act && act.scroll) { m.focus = 'list'; m.sel = clamp(m.sel + act.scroll * rows, 0, n - 1); m.top += act.scroll * rows; sfx('tick'); }
    else if (order) sort();
    else if (m.focus === 'slots') {
      if (pressed.right) { if (m.slot < SLOTS.length - 1) { m.slot++; sfx('tick'); } else turn(1); }
      else if (pressed.left) { if (m.slot > 0) { m.slot--; sfx('tick'); } else turn(-1); }
      else if (pressed.down || pressed.jump || pressed.attack) { open(); sfx('tick'); }
    } else {
      if (repeat(m, 'down') && m.sel < n - 1) { m.sel++; sfx('tick'); } else if (repeat(m, 'up')) { if (m.sel > 0) { m.sel--; sfx('tick'); } else if (pressed.up) { m.focus = 'slots'; sfx('tick'); } }
      if (pressed.right && m.sel < n - 1) { m.sel = leap(1); sfx('tick'); } if (pressed.left && m.sel > 0) { m.sel = leap(-1); sfx('tick'); }
      if (pressed.jump || pressed.attack) wear(); if (pressed.dash) { m.focus = 'slots'; sfx('tick'); }
    }
    m.sel = clamp(m.sel, 0, Math.max(0, n - 1));
  }
}

// The book's cover: gold moulding, a band of riveted iron, a hairline, and a cast corner guard at each corner
// (drawn once for the top left and mirrored). The guard is an L that flares into a boss at the elbow.
function cornerGuard(c, fx, fy, W, H) {
  const N = 30, boss = (i, j) => Math.hypot(i - 8, j - 8), inside = (i, j) => i >= 0 && j >= 0 && i < N && j < N && i + j >= 2 && (i * j < 96 || boss(i, j) < 8.4), P = (col, i, j) => R(c, col, fx ? W - 1 - i : i, fy ? H - 1 - j : j);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (!inside(i, j)) continue;
    const edge = !inside(i + 1, j) || !inside(i, j + 1) || !inside(i - 1, j) || !inside(i, j - 1) || !inside(i + 1, j + 1), lip = !inside(i + 2, j) || !inside(i, j + 2) || !inside(i + 2, j + 2), b = boss(i, j);
    let col = GOLD[3];
    if (edge) col = INK; else if (i === 1 || j === 1) col = GOLD[5]; else if (lip) col = GOLD[1];
    else if (b < 3.4) col = i + j < 14 ? PURPLE[4] : i + j < 17 ? PURPLE[2] : PURPLE[1];           // the gem
    else if (b < 4.5) col = i + j < 16 ? GOLD[1] : GOLD[5];                                        // its setting
    else if ((j === 4 && i > 16) || (i === 4 && j > 16)) col = GOLD[1]; else if ((j === 3 && i > 16) || (i === 3 && j > 16)) col = GOLD[4];   // a chased line down each arm
    else if (i === 2 || j === 2) col = GOLD[4];
    P(col, i, j);
  }
  P(MOON, 7, 6); P(MOON, 6, 7);
}
const bookArt = (W, H) => cached('book' + W + 'x' + H, W, H, (c) => {
  R(c, INK, 2, 0, W - 4, H); R(c, INK, 0, 2, W, H - 4); R(c, INK, 1, 1, W - 2, H - 2);
  R(c, GOLD[2], 2, 1, W - 4, H - 2); R(c, GOLD[2], 1, 2, W - 2, H - 4);
  R(c, GOLD[4], 2, 1, W - 5, 1); R(c, GOLD[4], 1, 2, 1, H - 5); R(c, GOLD[1], 3, H - 2, W - 5, 1); R(c, GOLD[1], W - 2, 3, 1, H - 5);
  R(c, GOLD[2], 3, 2, W - 6, 1); R(c, GOLD[2], 2, 3, 1, H - 6); R(c, GOLD[0], 3, H - 3, W - 6, 1); R(c, GOLD[0], W - 3, 3, 1, H - 6);
  R(c, INK, 3, 3, W - 6, H - 6);
  R(c, IRON[2], 4, 4, W - 8, H - 8); R(c, IRON[3], 4, 4, W - 8, 1); R(c, IRON[3], 4, 4, 1, H - 8); R(c, IRON[1], 4, H - 6, W - 8, 2); R(c, IRON[1], W - 6, 4, 2, H - 8);   // the iron band
  for (let x = 34; x < W - 30; x += 16) { for (const y of [5, H - 6]) { R(c, IRON[4], x, y); R(c, IRON[0], x + 1, y); } }
  for (let y = 34; y < H - 30; y += 16) { for (const x of [5, W - 6]) { R(c, IRON[4], x, y); R(c, IRON[0], x, y + 1); } }
  R(c, INK, 7, 7, W - 14, H - 14); R(c, GOLD[1], 8, 8, W - 16, H - 16); R(c, DEEP[1], 9, 9, W - 18, H - 18);
  // the page: a faint diaper of small lozenges, darker under the head
  for (let y = 42, k = 0; y < H - 12; y += 9, k++) for (let x = 16 + (k & 1) * 9; x < W - 14; x += 18) grid(c, x - 1, y - 1, ['.#.', '#.#', '.#.'], { '#': DEEP[2] });
  R(c, DEEP[0], 9, 9, W - 18, 22); R(c, GOLD[1], 9, 31, W - 18, 1); R(c, INK, 9, 32, W - 18, 1); R(c, DEEP[0], 9, 33, W - 18, 1);
  for (const x of [26, W - 29]) grid(c, x, 30, ['.4.', '454', '.2.'], GP);
  for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) cornerGuard(c, fx, fy, W, H);
  for (const [x, y] of [[W >> 1, H - 5], [4, H >> 1], [W - 5, H >> 1]]) grid(c, x - 3, y - 3, ['..ooo..', '.o454o.', 'o45p32o', 'o4ppp2o', 'o3pp21o', '.o221o.', '..ooo..'], GP);
});
// a sunk panel on the page
export function panel(ctx, x, y, w, h) {
  ctx.drawImage(cached('panel' + w + 'x' + h, w, h, (c) => {
    R(c, DEEP[3], 1, 0, w - 2, h); R(c, DEEP[3], 0, 1, w, h - 2); R(c, DEEP[0], 1, 1, w - 2, h - 2); R(c, INK, 1, 1, w - 2, 1); R(c, INK, 1, 1, 1, h - 2); R(c, DEEP[4], 2, h - 1, w - 4, 1); R(c, DEEP[4], w - 1, 2, 1, h - 4);
    for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) grid(c, fx ? w - 4 : 0, fy ? h - 4 : 0, ['.ggg', 'gg..', 'g...', 'g...'], { g: GOLD[1] }, !!fx, !!fy);
  }), x, y);
}
// a pointed-arch niche in cold stone, for the hero to stand in
const nicheArt = (w, h) => cached('niche' + w + 'x' + h, w, h, (c) => {
  R(c, INK, 0, 0, w, h); R(c, STONE[3], 1, 1, w - 2, h - 2); R(c, STONE[5], 1, 1, w - 2, 1); R(c, STONE[4], 1, 2, 1, h - 3); R(c, STONE[1], w - 2, 2, 1, h - 3); R(c, STONE[1], 2, h - 2, w - 3, 1);
  const iw = w - 10, span = iw, x0 = 5, top = 5, base = h - 9;
  for (let i = 0; i < iw; i++) {   // an equilateral arch: each side is struck from the opposite springing
    const dx = i < iw / 2 ? iw - i - 0.5 : i + 0.5, rise = Math.sqrt(Math.max(0, span * span - dx * dx)), ay = Math.max(top, Math.round(top + span * 0.87 - rise));
    R(c, INK, x0 + i, ay - 1, 1, base - ay + 1); R(c, DEEP[1], x0 + i, ay, 1, base - ay);
    R(c, i < iw / 2 ? STONE[6] : STONE[1], x0 + i, ay - 2, 1, 1);
  }
  R(c, INK, x0 - 1, top + Math.round(span * 0.87) - 2, 1, base - top - Math.round(span * 0.87) + 2); R(c, INK, x0 + iw, top + Math.round(span * 0.87) - 2, 1, base - top - Math.round(span * 0.87) + 2);
  // light from the upper left falls across the back of the niche in two hard bands
  c.save(); c.beginPath(); for (let i = 0; i < iw; i++) { const dx = i < iw / 2 ? iw - i - 0.5 : i + 0.5, ay = Math.max(top, Math.round(top + span * 0.87 - Math.sqrt(Math.max(0, span * span - dx * dx)))); c.rect(x0 + i, ay, 1, base - ay); } c.clip();
  for (let j = top; j < base; j++) { const e = x0 + Math.round((j - top) * 0.55); R(c, DEEP[2], e - 8, j, Math.round(iw * 0.5), 1); R(c, DEEP[3], e, j, Math.round(iw * 0.22), 1); }
  c.fillStyle = screen(DEEP[0], 8); c.fillRect(x0, base - 14, iw, 14); R(c, DEEP[0], x0, base - 5, iw, 5);
  c.restore();
  // the plinth he stands on
  R(c, INK, 3, base - 1, w - 6, 1); R(c, STONE[6], 3, base, w - 6, 1); R(c, STONE[4], 3, base + 1, w - 6, 2); R(c, STONE[2], 4, base + 3, w - 8, 3); R(c, INK, 3, base + 3, 1, 3); R(c, INK, w - 4, base + 3, 1, 3);
  for (let x = 8; x < w - 8; x += 7) R(c, STONE[1], x, base + 3, 1, 3);
});
// parchment for the castle map: clusters of foxing, a burnt edge, a deckle
const parchArt = (w, h) => cached('parch' + w + 'x' + h, w, h, (c) => {
  let seed = 7 + w * 31 + h; const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) >>> 8) / 16777216;
  R(c, HALL[7], 1, 0, w - 2, h); R(c, HALL[7], 0, 1, w, h - 2);
  const BLOT = [['.##..', '####.', '.####', '..##.'], ['.###...', '######.', '.######', '..###..'], ['##.', '###', '.##'], ['..##....', '.#####..', '########', '.######.', '...###..']];
  for (let i = 0; i < (w * h) / 2600; i++) grid(c, Math.floor(rnd() * (w - 10)) + 1, Math.floor(rnd() * (h - 8)) + 1, BLOT[Math.floor(rnd() * BLOT.length)], { '#': HALL[6] }, rnd() < 0.5, rnd() < 0.5);
  // the edge: a burnt band whose depth wanders in runs, then nicks out of the outline itself
  const edge = (len, put) => { let d = 2, run = 0; for (let i = 0; i < len; i++) { if (--run < 0) { d = 1 + Math.floor(rnd() * 3); run = 3 + Math.floor(rnd() * 9); } put(i, d); } };
  edge(w, (i, d) => { R(c, HALL[6], i, 0, 1, d + 2); R(c, HALL[5], i, 0, 1, d); }); edge(w, (i, d) => { R(c, HALL[6], i, h - d - 2, 1, d + 2); R(c, HALL[5], i, h - d, 1, d); });
  edge(h, (i, d) => { R(c, HALL[6], 0, i, d + 2, 1); R(c, HALL[5], 0, i, d, 1); }); edge(h, (i, d) => { R(c, HALL[6], w - d - 2, i, d + 2, 1); R(c, HALL[5], w - d, i, d, 1); });
  for (let i = 0; i < (w + h) / 26; i++) { const along = rnd() < w / (w + h), far = rnd() < 0.5, p = 6 + Math.floor(rnd() * ((along ? w : h) - 16)), n = 2 + Math.floor(rnd() * 4); if (along) { c.clearRect(p, far ? h - 1 : 0, n, 1); R(c, HALL[4], p - 1, far ? h - 2 : 1, n + 2, 1); } else { c.clearRect(far ? w - 1 : 0, p, 1, n); R(c, HALL[4], far ? w - 2 : 1, p - 1, 1, n + 2); } }
  c.clearRect(0, 0, 2, 1); c.clearRect(0, 0, 1, 2); c.clearRect(w - 2, 0, 2, 1); c.clearRect(w - 1, 0, 1, 2); c.clearRect(0, h - 1, 2, 1); c.clearRect(0, h - 2, 1, 2); c.clearRect(w - 2, h - 1, 2, 1); c.clearRect(w - 1, h - 2, 1, 2);
});
// a button the book draws for touch and mouse; on a keyboard or pad the same place names the key instead
export function action(ctx, m, s, x, y, act, live = true, W = 0, H = 15, quiet = false) {   // quiet: an outline alone, for the lesser of two
  const w = Math.max(W, textW(s) + 14);
  ctx.drawImage(cached('act' + s + live + quiet + w + 'x' + H, w, H, (c) => { oct(c, INK, 0, 0, w, H, 3); oct(c, quiet ? GOLD[1] : live ? GOLD[3] : IRON[3], 0, 0, w, H, 3, 1); oct(c, quiet ? DEEP[1] : live ? PURPLE[1] : IRON[1], 0, 0, w, H, 3, 2); if (!quiet) R(c, live ? PURPLE[2] : IRON[2], 4, 2, w - 8, 1); text(c, s, w >> 1, (H >> 1) - 3, quiet ? DIM : live ? MOON : FAINT, { align: 0.5 }); }), x, y);
  m.hot.push({ x: x - 3, y: y - 4, w: w + 6, h: H + 8, ...act }); return w;
}
const row = (ctx, k, v, x, y, w, col = MOON) => { text(ctx, k, x, y, DIM); text(ctx, v, x + w, y, col, { align: 1 }); for (let dx = x + textW(k) + 4; dx < x + w - textW(v) - 4; dx += 4) R(ctx, DEEP[3], dx, y + 6); };

// what a thing is and does: its name, its facts and gifts, its story (the arms page and the librarian's desk)
const EL_NOTE = { fire: 'FIRE', ice: 'ICE: IT SLOWS', storm: 'STORM: IT STUNS', holy: 'HOLY', dark: 'DARK', blood: 'BLOOD: IT DRAINS', wind: 'WIND: IT THROWS BACK', earth: 'EARTH: IT THROWS BACK' };
// (an affliction's word is followed by what it MEETS: the afflictions it sets off on a foe that holds them, src/afflict.js)
function specials(w) {
  const o = []; if (w.aff) o.push(AFFLICT[w.aff].word + (MEETS[w.aff] ? ' (MEETS ' + MEETS[w.aff] + ')' : '')); else if (w.el) o.push(EL_NOTE[w.el] || w.el.toUpperCase());
  if (w.tech) o.push('UP+STRIKE: ' + TECHS[w.tech].name + ' (' + TECHS[w.tech].mp + ' MP)');
  if (w.oath) o.push('A SWORN BLADE, UNBOUND', 'KEEN AS THE DEPTHS HE HAS SEEN');
  if (w.echo) o.push('ECHOES ' + (w.echo > 1 ? 'TWICE' : 'ONCE')); if (w.thirst) o.push('THIRST +' + thirstOf(Object.keys(WEAPONS).find((k) => WEAPONS[k] === w))); if (w.souls) o.push('KILLS RISE AS SOULS');
  if (w.brink) o.push('FIERCER AT THE BRINK'); if (w.vigil) o.push('KEENER WHILE HE IS WHOLE'); if (w.age) o.push('GROWS WITH EACH LORD SLAIN +' + ageOf()); if (w.kindle) o.push('ITS KILLS SPREAD IT');
  if (w.crit) o.push('CRIT +' + w.crit + '%'); if (w.drain) o.push('DRAINS ' + w.drain); if (w.slow) o.push('SLOWS'); if (w.stun) o.push('STUNS ' + w.stun + '%'); if (w.knock) o.push('THROWS BACK');
  if (w.pierce) o.push('PIERCES ARMOUR'); if (w.mana) o.push('MANA +' + w.mana + ' A HIT'); if (w.leech) o.push('LIFE +' + w.leech + ' A KILL'); if (w.gold) o.push('GOLD +' + w.gold + '%'); if (w.xp) o.push('EXP +' + w.xp + '%');
  for (const k of ['lck', 'str', 'def']) if (w[k]) o.push(k.toUpperCase() + ' +' + w[k]);
  return o;
}
const giftWords = (g) => GIFTS.filter(([k]) => typeof g[k] === 'number' && g[k]).map(([k, nm, suf]) => nm + ' +' + g[k] + (suf || ''));
const reachWord = (w) => (w.cls === 'throw' || w.cls === 'shoot' ? 'AFAR' : w.cls === 'whip' ? (w.lash > 70 ? 'VERY LONG' : 'LONG') : w.reach < 25 ? 'SHORT' : w.reach < 40 ? 'FAIR' : w.reach < 53 ? 'LONG' : 'VERY LONG');
const speedWord = (w) => (w.speed > 1.12 ? 'QUICK' : w.speed > 1.03 ? 'BRISK' : w.speed < 0.86 ? 'SLOW' : w.speed < 0.95 ? 'HEAVY' : 'STEADY');
// what would be different with this on instead of what he has there: [word, better?] each. slot: the place (a trader's desk: the one it would most likely take)
const berth = (id) => { const k = kindOf(id), e = G.save.eq; return k !== 'ring' ? k : !e.ring1 ? 'ring1' : !e.ring2 ? 'ring2' : powerOf(ITEM(e.ring2)) < powerOf(ITEM(e.ring1)) ? 'ring2' : 'ring1'; };
function unlike(slot, id) {
  const was = G.save.eq[slot], A = was && ITEM(was), B = id && ITEM(id), o = []; if (!was || was === id) return null;
  const put = (nm, v, suf = '', good = v > 0) => { if (v) o.push([(v > 0 ? '▲' : '▼') + Math.abs(v) + suf + ' ' + nm, good]); };
  if (slot === 'spell') { if (B) { const pw = (q) => (q.kind === 'ward' || q.kind === 'haste' ? 0 : spellPower(q)); if (pw(A) && pw(B)) put('POWER', pw(B) - pw(A)); put('MANA', B.mp - A.mp, '', B.mp < A.mp); } return o; }
  if (slot === 'fam' && A.pow && B && B.pow) { const pw = (q, i) => famPow(q.pow, famLevel((G.save.famXp || {})[i])); put('POWER', pw(B, id) - pw(A, was)); }
  const d = change(slot, id); for (const [k, nm, suf] of GIFTS) if (d[k]) put(nm, d[k], suf || '');
  return o;
}
function describe(ctx, id, px, py, pw, yMax, worn, slot = null) {
  const it = ITEM(id), kind = id ? kindOf(id) : null, s = G.save; let ly = py + 12;
  const words = (list, col) => { let gx = px; for (const g of list) { if (gx > px && gx + textW(g) > px + pw) { gx = px; ly += 9; } if (ly + 8 > yMax) return; text(ctx, g, gx, ly, col); gx += textW(g) + 8; } ly += 9; };
  const differs = (sl, head) => { const L = unlike(sl, id); if (!L) return; if (head) { if (ly + 8 > yMax) return; text(ctx, fit('INSTEAD OF ' + ITEM(s.eq[sl]).name.toUpperCase(), pw), px, ly, DIM); ly += 9; } if (!L.length) return words(['NO DIFFERENCE'], DIM);
    let gx = px; for (const [w, good] of L) { if (gx > px && gx + textW(w) > px + pw) { gx = px; ly += 9; } if (ly + 8 > yMax) return; text(ctx, w, gx, ly, good ? GREEN : RED[5]); gx += textW(w) + 8; } ly += 9; };
  if (!it) { text(ctx, 'NOTHING', px, py, GOLD[4]); text(ctx, 'LEAVE THIS PLACE EMPTY.', px, py + 12, DIM); if (slot && !slot.startsWith('weapon')) { ly = py + 24; differs(slot); } return; }
  text(ctx, fit(it.name, pw), px, py, it.rare ? GOLD[5] : GOLD[4]); R(ctx, it.rare ? GOLD[3] : GOLD[1], px, py + 9, pw, 1);
  if (kind === 'weapon') {
    need(packOf(id));   // its pictures are fetched while he reads about it, so the first swing after he takes it up is never an empty hand
    const T = TYPES[it.type]; words([T ? T.label : it.cls.toUpperCase(), 'ATTACK ' + (it.oath ? atkOf(it) + edgeOf(id) : atkOf(it))], PURPLE[4]);   // (a sworn blade's edge is the live one: it follows the depths he has reached)
    if (worn && id !== worn) { const d = atkOf(it) - atkOf(WEAPONS[worn]), t = d ? (d > 0 ? '▲' : '▼') + Math.abs(d) : '='; text(ctx, t, px + pw, py + 12, d > 0 ? GREEN : d ? RED[5] : DIM, { align: 1 }); }
    words(['REACH ' + reachWord(it), 'SPEED ' + speedWord(it), it.rare ? 'RELIC' : 'DEPTH ' + (it.tier || 0)], DIM);
    const sp = specials(it); if (it.aff && sp.length) words([sp.shift()], AFF_RAMP[it.aff][3]); if (sp.length) words(sp, BLUE[4]);   // (its affliction in the affliction's own colour)
    for (const [oid, o] of [[s.equip, WEAPONS[s.equip]], [s.equip2, WEAPONS[s.equip2]], [s.eq.fam, ITEM(s.eq.fam)]]) { const m = o && oid !== id && meetOf(it.aff, o.aff); if (m) words(['WITH ' + o.name.toUpperCase() + ': ' + m], GOLD[3]); }   // what it makes with what else he bears (src/afflict.js)
  } else {
    const facts = kind === 'chart' ? [] : kind === 'spell' ? [it.el + ' ' + it.kind, 'MANA ' + it.mp, ...(it.kind === 'ward' || it.kind === 'haste' ? [] : ['POWER ' + spellPower(it)])] : kind === 'fam' ? [FAM_NOTE[it.kind], ...(it.aff ? [AFFLICT[it.aff].word] : []), 'LEVEL ' + famLevel((s.famXp || {})[id]), ...(it.pow ? ['POWER ' + famPow(it.pow, famLevel((s.famXp || {})[id]))] : [])] : [SUB_NAME[kind] || '', ...(it.tier !== undefined ? [it.rare ? 'RELIC' : 'DEPTH ' + it.tier] : [])];
    if (kind === 'chart') { const c = chartCount(id), left = c.rooms - c.walked; words([c.rooms + ' ROOMS', c.walked ? c.walked + ' WALKED' : 'NONE WALKED'], PURPLE[4]); words([c.rings + (c.rings === 1 ? ' WAYRING' : ' WAYRINGS'), c.fonts + (c.fonts === 1 ? ' WEEPING SUN' : ' WEEPING SUNS'), ...(c.shops ? [c.shops + ' SHOP' + (c.shops > 1 ? 'S' : '')] : [])], BLUE[4]); if (!left) words(['NOTHING LEFT TO SHOW'], RED[5]); } else words(facts, PURPLE[4]);
    if (kind === 'fam' && it.moves) {   // what it does now, and what it learns as it grows: a move a level, by the reckoning in famkin
      const lv = famLevel((s.famXp || {})[id]), known = movesAt(it.moves, lv);
      words(known.map((m) => MOVES[m] || m.toUpperCase()), BLUE[4]);
      if (lv < 50) { const x = (s.famXp || {})[id] || 0, a = xpForLevel(lv), b = xpForLevel(lv + 1); words(['TO LEVEL ' + (lv + 1) + ': ' + Math.floor(((x - a) / Math.max(1, b - a)) * 100) + '%'], DIM); }
      for (const [oid, o] of [[s.equip, WEAPONS[s.equip]], [s.equip2, WEAPONS[s.equip2]]]) { const mt = o && meetOf(it.aff, o.aff); if (mt) words(['WITH ' + o.name.toUpperCase() + ': ' + mt], GOLD[3]); }
      const next = it.moves[known.length]; if (next) words(['AT LEVEL ' + UNLOCK[Math.min(known.length, UNLOCK.length - 1)] + ' ' + (MOVES[next] || next.toUpperCase())], FAINT);
      if (it.kind === 'blade' && WEAPONS['oath_' + id]) words([s.weapons.includes('oath_' + id) ? 'OATH KEPT: HIS TO WIELD' : 'AT LEVEL 50: HIS TO WIELD'], s.weapons.includes('oath_' + id) ? GOLD[3] : FAINT);
    }
    const g = giftWords(it); if (g.length) words(g, BLUE[4]);
    if (kind !== 'chart') differs(slot || berth(id), !slot);
    const set = it.set && SETS[it.set];
    if (set) { const n = setCount(it.set); words([set.name + ' ' + n + '/4'], PURPLE[4]); words(['2: ' + giftWords(set.two).join(' '), '4: ' + giftWords(set.four).join(' ')], n >= 2 ? BLUE[4] : FAINT); }
  }
  ly += 2;
  for (const l of wrap(sentence(it.text), pw, readW)) { if (ly + 9 > yMax) return; read(ctx, l, px, ly, PALE); ly += 10; }   // its story is read, so it is set in the reading face
  const note = kind === 'weapon' && (TYPE_NOTE[it.type] || TYPE_NOTE[it.cls]);
  const nl = note ? wrap(sentence(note), pw, readW) : null; if (nl && ly + 1 + nl.length * 10 <= yMax) { ly += 1; for (const l of nl) { read(ctx, l, px, ly, DIM); ly += 10; } }   // the note whole, or not at all
}

const TYPE_NOTE = { sword: 'ONE HAND. FROM OVER THE SHOULDER, OUT AT FULL STRETCH.', sabre: 'ONE HAND. A CURVED CUT FROM THE SHOULDER.', katana: 'ONE HAND. A LONG, CLEAN DRAWING CUT.', rapier: 'LONG AND LEVEL. IT KEEPS THEM OFF YOU.', estoc: 'A STIFF POINT, DRIVEN STRAIGHT IN.',
  dagger: 'SHORT REACH AND NO WIND-UP.', knife: 'SHORT REACH AND NO WIND-UP.', mace: 'ONE HAND. HEAVED OVER THE SHOULDER. IT BREAKS THEM APART.', morningstar: 'ONE HAND. BROUGHT DOWN OVER THE SHOULDER, SPIKES FIRST.', hammer: 'ONE HAND. BROUGHT DOWN OVER THE SHOULDER.',
  axe: 'ONE HAND. CHOPPED DOWN FROM OVER THE SHOULDER.', greatsword: 'BOTH HANDS. SLOW TO RAISE, WIDE AS A DOOR.', greataxe: 'BOTH HANDS. HEAVED OVERHEAD AND BROUGHT DOWN.', greathammer: 'BOTH HANDS. HEAVED OVERHEAD. NOTHING STANDS UNDER IT.',
  spear: 'DRIVEN LEVEL. IT KEEPS THEM OFF YOU.', halberd: 'THE LONGEST REACH, DRIVEN LEVEL.', whip: 'CRACKED OUT AHEAD. THE LASH DOES THE WORK.', chain: 'SWUNG OUT ON ITS LINKS.', throw: 'THROWN FROM OVER THE SHOULDER.',
  colossal: 'BOTH HANDS AND ALL HIS WEIGHT. NOTHING IN FRONT OF IT STANDS.', glaive: 'THROWN, IT WHEELS THROUGH THEM AND COMES HOME.', javelin: 'THROWN HARD AND FLAT. IT GOES THROUGH A FILE OF THEM.', flask: 'THROWN IN AN ARC. IT BREAKS AND WHAT IT HOLDS SPREADS.',
  pistol: 'RAISED LEVEL AND FIRED.', crossbow: 'RAISED LEVEL AND LOOSED.', fist: 'WORN ON THE HAND. A QUICK JAB.', rod: 'ONE HAND. BROUGHT DOWN LIKE A CLUB.', bow: 'THE STRING DRAWN TO THE JAW, THE ARROW LOOSED.',
  slash: 'ONE HAND. FROM OVER THE SHOULDER, OUT AT FULL STRETCH.', crush: 'ONE HAND. HEAVED OVER THE SHOULDER.', stab: 'SHORT REACH AND NO WIND-UP.', thrust: 'LONG AND LEVEL.', heavy: 'SLOW TO RAISE, WIDE AS A DOOR.' };
const SUB_NAME = { helm: 'HELM', armour: 'ARMOUR', scarf: 'SCARF', boots: 'BOOTS', ring: 'RING', amulet: 'AMULET' };
const FAM_NOTE = { blade: 'IT FIGHTS ON ITS OWN', strike: 'IT DIVES ON THEM', shoot: 'IT LOOSES BOLTS', ground: 'IT RUNS AT HIS HEEL', aid: 'IT DOES NOT FIGHT' };
const GIFTS = [['atk', 'ATTACK'], ['def', 'DEF'], ['str', 'STR'], ['con', 'CON'], ['lck', 'LCK'], ['int', 'INT'], ['speed', 'SWIFT'], ['jump', 'LEAP'], ['regen', 'MANA REGEN'], ['mend', 'MENDING'], ['leech', 'LEECH'], ['gold', 'GOLD', '%'], ['xp', 'EXP', '%'], ['thorns', 'THORNS'], ['firm', 'FIRM', '%'], ['stun', 'STUN'], ['crit', 'CRIT', '%'], ['quick', 'QUICK', '%']];
const fit = (t, w) => { if (textW(t) <= w) return t; while (t.length > 3 && textW(t + '.') > w) t = t.slice(0, -1); return t.trimEnd() + '.'; };
// an 18 x 18 socket for a 16 x 16 icon: 0 plain, 1 marked, 2 chosen
const tinySlot = (k = 0) => cached('tslot' + k, 18, 18, (c) => { R(c, INK, 1, 0, 16, 18); R(c, INK, 0, 1, 18, 16); R(c, k === 2 ? GOLD[4] : k === 1 ? GOLD[1] : DEEP[4], 1, 1, 16, 16); R(c, k === 2 ? PURPLE[0] : DEEP[1], 2, 2, 14, 14); R(c, INK, 2, 2, 14, 1); R(c, INK, 2, 2, 1, 14); });
// a 20 x 20 socket for an icon: 0 plain, 1 marked, 2 chosen
const socket = (k = 0) => cached('sock' + k, 20, 20, (c) => { R(c, INK, 1, 0, 18, 20); R(c, INK, 0, 1, 20, 18); R(c, k === 2 ? GOLD[4] : k === 1 ? GOLD[1] : DEEP[4], 1, 1, 18, 18); R(c, k === 2 ? PURPLE[0] : DEEP[1], 2, 2, 16, 16); R(c, INK, 2, 2, 16, 1); R(c, INK, 2, 2, 1, 16); });
// the box that keeps his own scarf, ticked in the scarf's purple
const tickBox = (on, hot) => cached('tick' + on + hot, 11, 11, (c) => { R(c, INK, 0, 0, 11, 11); R(c, hot ? GOLD[4] : GOLD[2], 1, 1, 9, 9); R(c, DEEP[0], 2, 2, 7, 7); if (on) grid(c, 2, 2, ['......4', '.....43', '4...43.', '34.43..', '.343...', '..3....', '.......'], { 3: PURPLE[3], 4: PURPLE[4] }); });
const PLURAL = { weapon: 'WEAPONS', weapon2: 'WEAPONS', helm: 'HELMS', armour: 'ARMOUR', scarf: 'SCARVES', boots: 'BOOTS', ring1: 'RINGS', ring2: 'RINGS', amulet: 'AMULETS', spell: 'SPELLS', fam: 'FAMILIARS' };
const groupOf = (it) => (!it ? '' : it.type || (it.parts && (it.parts.shape || it.parts.setting || it.parts.pendant || it.parts.pattern)) || it.kind || it.el || '');
// the two words at the right of a row: a weapon's kind and attack; a piece's defence or its best gift
function rowTag(it) {
  if (!it) return ['', ''];
  if (it.atk && it.type) return [TYPES[it.type] ? TYPES[it.type].label : '', String(it.oath ? atkOf(it) + edgeOf('oath_' + it.oath) : atkOf(it))];
  if (it.mp !== undefined) return ['MP', String(it.mp)];
  if (it.pow) return ['LV ' + famLvOf(it) + ' POW', String(famPow(it.pow, famLvOf(it)))];
  if (it.def) return ['DEF', String(it.def)];
  for (const [k, nm, suf] of GIFTS) if (typeof it[k] === 'number' && it[k]) return [nm.split(' ')[0], '+' + it[k] + (suf || '')];
  return ['', ''];
}
const PENNANT = ['ooooooo', 'oPPpppo', 'oPppppo', 'opppppo', '.oppko.', '..oko..', '...o...'];
export function drawMenu(ctx) {
  const m = G.menu, s = G.save, safe = G.safe || NOSAFE, touch = lastDevice === 'touch';
  const W = Math.min(G.vw - 8 - safe.l - safe.r, 428) & ~1, H = Math.min(G.vh - 8 - safe.t - safe.b, 206), x = safe.l + ((G.vw - safe.l - safe.r - W) >> 1), y = safe.t + ((G.vh - safe.t - safe.b - H) >> 1);
  veil(ctx, 0, 0, G.vw, G.vh, NIGHT, 12); ctx.drawImage(bookArt(W, H), x, y); m.hot = [];
  // page names across the head; the castle's bell hangs between them and the way out
  let tx = x + 30;
  // the page names share the head with the way out: as many pages as there are, a little closer when they must be
  const pg = pages(), wide = pg.reduce((n, p) => n + titleW(p), 0), roomy = (t) => W - 30 - textW(t) - 24, shut = label('menu') + (touch || roomy(label('menu') + ' CLOSE') >= wide + pg.length * 6 ? ' CLOSE' : ''), room = touch ? W - 80 : shut === label('menu') ? W - 40 : roomy(shut), gap = clamp(Math.floor((room - wide) / pg.length), 6, 24);
  // more of them than the head can hold (a small phone): they run along behind it, the open one kept in the middle, an arrow at an end that has more
  const over = wide + (pg.length - 1) * gap - room, runs = over > 0; if (runs) { let at = 0; for (let i = 0; i < m.page; i++) at += titleW(pg[i]) + gap; const off = clamp(at + (titleW(pg[m.page]) >> 1) - (room >> 1), 0, over); tx -= off; const Y0 = y + 17; if (off > 0) grid(ctx, x + 19, Y0, ['...4', '..44', '.444', '..44', '...4'], GP); if (off < over) grid(ctx, x + 30 + room + 5, Y0, ['4...', '44..', '444.', '44..', '4...'], GP); ctx.save(); ctx.beginPath(); ctx.rect(x + 26, y + 6, room + 7, 30); ctx.clip(); }
  pg.forEach((p, i) => { const on = i === m.page, w = titleW(p); title(ctx, p, tx, y + 14, on ? GOLD[4] : FAINT); if (on) { R(ctx, GOLD[4], tx - 3, y + 31, w + 6, 1); grid(ctx, tx + (w >> 1) - 2, y + 29, ['..5..', '.545.', '54p45', '.424.', '..2..'], GP); if (gap >= 13) grid(ctx, tx - 9, y + 17, ['.4.', '4p4', '.2.'], GP); } { const a = Math.max(x + 14, tx - (gap >> 1)), b = Math.min(tx + w + gap - (gap >> 1), x + 30 + room + 12); if (!runs || b - a > 8) m.hot.push({ x: runs ? a : tx - (gap >> 1), y: y + 4, w: runs ? b - a : w + gap, h: 30, page: i }); } tx += w + gap; });
  if (runs) ctx.restore();
  if (touch) { ctx.drawImage(cached('close', 21, 17, (c) => { oct(c, INK, 0, 0, 21, 17, 3); oct(c, GOLD[3], 0, 0, 21, 17, 3, 1); oct(c, RED[1], 0, 0, 21, 17, 3, 2); R(c, RED[2], 4, 2, 13, 1); text(c, '×', 8, 5, MOON); }), x + W - 36, y + 12); m.hot.push({ x: x + W - 46, y, w: 46, h: 34, close: true }); }
  else if (shut !== label('menu')) text(ctx, shut, x + W - 16, y + 17, FAINT, { align: 1 });   // (no room for the whole of it: it is said at the foot)
  { const bx = runs ? 0 : Math.min(x + W - 16 - (touch ? 30 : textW(shut) + 8) - 12, Math.max(tx, x + (W >> 1) - 4)); if (bx >= tx - gap + 2) grid(ctx, bx, y + 13, BELL_S, GP); }   // the bell, where the page names leave it room
  const X = x + 14, Y = y + 38, Wc = W - 28, Hc = H - 38 - 13 - (touch ? 0 : 10), pitch = Hc >= 150 ? 10 : 9;
  const TURN = '    ' + label('pageL') + ' ' + label('pageR') + ': TURN THE PAGE' + (shut === label('menu') ? '    ' + shut + ': CLOSE' : '');
  if (!touch) text(ctx, m.page === SETTINGS_PAGE ? (m.cf >= 0 ? '↑ ↓ CHOOSE    ← → SET    ' + label('dash') + ': BACK' : '↓ CHOOSE' + TURN) : m.page === CONTROLS_PAGE ? (m.cf >= 0 ? '↑ ↓ CHOOSE    ← → SET    ' + label('jump') + ': DO IT    ' + label('dash') + ': BACK' : '↓ CHOOSE' + TURN) : m.page === RELIC_PAGE ? '↑ ↓ ← → CHOOSE' + TURN : m.page === CODEX_PAGE ? '↑ ↓ CHOOSE    ← → A SECTION' + TURN : m.page === HUNT_PAGE ? '↑ ↓ CHOOSE    ← → A PLACE' + TURN : m.page === OUTFIT_PAGE ? (m.ofocus === 'list' ? '↑ ↓ CHOOSE    ' + label('jump') + ': SHOW IT    ' + label('dash') + ': BACK' : '← → CHOOSE    ↓ OPEN    ' + label('attack2') + ': ALL AS WORN' + TURN) : m.page === MAP_PAGE && m.frame && (m.frame.s === 1 || m.pan?.[0] || m.pan?.[1]) ? '↑ ↓ SLIDE    ' + label('attack') + ' + ← →: SLIDE' + TURN : m.page !== 1 ? TURN.trim() : m.focus === 'list' ? '↑ ↓ CHOOSE    ← → ' + (weaponSlot(SLOTS[m.slot].id) && !m.sort?.[SLOTS[m.slot].id] ? 'NEXT KIND' : 'A PAGE') + '    ' + label('dash') + ': BACK' : m.focus === 'check' ? label('jump') + ': TICK OR CLEAR    ← → MOVE' : '← → CHOOSE    ↓ OPEN    ' + label('attack2') + ': ORDER' + TURN, x + W / 2, y + H - 21, FAINT, { align: 0.5 });
  if (m.page === 0) {
    // the hero in his niche
    const hf = (ART.atlases.hero && ART.atlases.hero.frames.idle_0) || { w: 33, h: 66 }, nw = Math.max(54, hf.w + 22), nh = Math.min(Hc - 13, hf.h + 34);
    ctx.drawImage(nicheArt(nw, nh), X, Y); heroAs(ctx, 'idle_0', X + (nw >> 1) + 1, Y + nh - 9, false, ...outLooks(), Math.floor(performance.now() / 16.7));
    ctx.drawImage(cached('name' + nw, nw, 11, (c) => { oct(c, INK, 0, 0, nw, 11, 2); oct(c, GOLD[1], 0, 0, nw, 11, 2, 1); oct(c, DEEP[0], 0, 0, nw, 11, 2, 2); text(c, 'STRAKER', nw / 2, 2, GOLD[4], { align: 0.5, shadow: null }); }), X, Y + nh + 2);
    const ax = X + nw + 8, aw = clamp(Math.round((Wc - nw - 16) * 0.44), 124, 160); let ry = Y + 6;
    panel(ctx, ax, Y, aw, Hc);
    for (const r of [['LEVEL', s.lvl, GOLD[4]], ['LIFE', s.hp + ' / ' + s.hpMax, RED[5]], ['MANA', s.mp + ' / ' + s.mpMax, BLUE[4]], 0, ['STRENGTH', stat('str')], ['CONSTITUTION', stat('con')], ['INTELLECT', stat('int')], ['LUCK', stat('lck')], 0, ['ATTACK', atkPower()], ['DEFENCE', defence()], 0, ['EXPERIENCE', s.xp], ['NEXT LEVEL', xpFor(s.lvl) - s.xp]]) { if (!r) { R(ctx, DEEP[2], ax + 6, ry + 1, aw - 12, 1); ry += 5; continue; } row(ctx, r[0], r[1], ax + 7, ry, aw - 14, r[2]); ry += pitch; }
    { const bw = aw - 14, fw = Math.round((bw * s.xp) / xpFor(s.lvl)); if (ry + 6 < Y + Hc) { R(ctx, INK, ax + 6, ry, bw + 2, 5); R(ctx, GOLD[0], ax + 7, ry + 1, bw, 3); R(ctx, GOLD[4], ax + 7, ry + 1, fw, 1); R(ctx, GOLD[2], ax + 7, ry + 2, fw, 2); for (let k = 1; k < 4; k++) R(ctx, fw > (bw * k) / 4 ? GOLD[1] : GOLD[1], ax + 7 + Math.round((bw * k) / 4), ry + 2, 1, 2); } }
    // The two attack buttons, the draught and the tally.
    const bx = ax + aw + 6, bw = X + Wc - bx;
    panel(ctx, bx, Y, bw, 76 + (touch ? 6 : 0)); panel(ctx, bx, Y + 80 + (touch ? 6 : 0), bw, Hc - 80 - (touch ? 6 : 0));
    let by = Y + 5;
    for (const slot of SLOTS.slice(0, 2)) {
      const id = wornIn(slot.id), w = WEAPONS[id];
      ctx.drawImage(socket(w ? 1 : 0), bx + 6, by);
      if (w) { const [at, fr] = iconOf(id); iconIn(ctx, at, fr, bx + 7, by + 1, 18, 18); }
      text(ctx, fit(w ? w.name : 'WEAPON 2 EMPTY', bw - 36), bx + 30, by + 1, w ? GOLD[4] : FAINT);
      text(ctx, label(slot.action) + (w ? '    ATTACK +' + atkOf(w) : '    EQUIPMENT'), bx + 30, by + 11, DIM);
      by += 23;
    }
    ctx.drawImage(socket(1), bx + 6, by); iconIn(ctx, 'props', 'vial', bx + 7, by + 1, 18, 18);
    text(ctx, DRAUGHT.name + ' × ' + s.vials, bx + 30, by + 1, s.vials ? RED[5] : FAINT);
    text(ctx, label('potion') + '    DRINK +' + DRAUGHT.of(G.save) + ' LIFE', bx + 30, by + 11, s.vials ? GOLD[3] : FAINT);
    by = Y + 86 + (touch ? 6 : 0); const t = Math.floor(s.time / 60);
    for (const r of [['GOLD', s.gold, GOLD[4]], ['THINGS FOUND', (s.weapons.length + s.items.length + s.spells.length + s.fams.length) + ' / ' + (Object.keys(WEAPONS).length + ALL_IDS.length - Object.keys(WEAPONS).length)], ['RELICS', keptBy(s).length + ' / ' + allKept().length, PURPLE[4]], ['SLAIN', s.kills], ['TIME', String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')]]) { if (by + 9 > Y + Hc) break; row(ctx, r[0], r[1], bx + 7, by, bw - 14, r[2]); by += pitch; }
  } else if (m.page === 1) {
    // across the head the equipment slots and the selected weapon's control; below, what he owns that fits the
    // chosen place (a list that scrolls, in the order chosen), and beside it what the chosen thing is and does
    const slotId = SLOTS[m.slot].id, modes = sortsOf(slotId), mode = (m.sort && m.sort[slotId]) || 0, list = choices(slotId, mode), n = list.length, worn = wornIn(slotId), SP = 21;
    SLOTS.forEach((S, i) => { const sx = X + i * SP, id = wornIn(S.id), on = i === m.slot;
      ctx.drawImage(socket(on ? (m.focus === 'slots' ? 2 : 1) : 0), sx, Y);
      if (id) { const [at, fr] = iconOf(id); iconIn(ctx, at, fr, sx + 1, Y + 1, 18, 18); } else text(ctx, S.action ? '2' : S.name[0], sx + 10, Y + 6, DEEP[4], { align: 0.5, shadow: null });
      m.hot.push({ x: sx - 1, y: Y - 3, w: SP, h: 25, slot: i }); });
    const selected = SLOTS[m.slot];
    if (selected.action) {
      const control = label(selected.action), caption = selected.name + '    ' + control;
      text(ctx, textW(caption) <= Wc - SLOTS.length * SP - 4 ? caption : control, X + Wc - 4, Y + 6, GOLD[4], { align: 1 });
    }
    const By = Y + 23, Hb = Hc - 23, lw = clamp(Math.round(Wc * 0.53), 176, 214), RH = 16, ry0 = By + 15, rows = Math.max(3, Math.floor((Hb - 17) / RH)); m.rows = rows;
    panel(ctx, X, By, lw, Hb);
    const sel = m.focus === 'list' ? clamp(m.sel, 0, n - 1) : Math.max(0, list.indexOf(worn));
    let top = m.focus === 'list' ? (m.top || 0) : sel - (rows >> 1); if (sel < top) top = sel; if (sel >= top + rows) top = sel - rows + 1; top = clamp(top, 0, Math.max(0, n - rows)); if (m.focus === 'list') m.top = top;
    // the head of the list: what it holds, how many, and the order (a tap, or the spell key, changes it)
    text(ctx, PLURAL[slotId] + ' ' + (n - (list[0] === null ? 1 : 0)), X + 7, By + 4, GOLD[4]);
    { const sl = (touch ? '' : label('attack2') + ': ') + modes[mode], sw = textW(sl); text(ctx, sl, X + lw - 8, By + 4, touch ? PURPLE[4] : DIM, { align: 1 }); if (touch) R(ctx, PURPLE[2], X + lw - 8 - sw, By + 12, sw, 1); m.hot.push({ x: X + lw - sw - 14, y: By - 2, w: sw + 14, h: 16, sort: true }); }
    R(ctx, GOLD[1], X + 4, By + 12, lw - 8, 1);
    // the rows, in two passes: the bars and rules first, so an icon a pixel taller than its row is never cut by the next
    for (let k = 0; k < rows && top + k < n; k++) { const i = top + k, ry = ry0 + k * RH;
      if (i === sel) { R(ctx, m.focus === 'list' ? PURPLE[1] : DEEP[2], X + 2, ry, lw - 13, RH); R(ctx, m.focus === 'list' ? GOLD[4] : GOLD[1], X + 2, ry, 1, RH); }
      else if (mode === 0 && k > 0 && i - 1 !== sel && list[i - 1] && groupOf(ITEM(list[i])) !== groupOf(ITEM(list[i - 1]))) for (let dx = X + 6; dx < X + lw - 14; dx += 2) R(ctx, GOLD[1], dx, ry);   // a dotted rule between kinds
      m.hot.push({ x: X, y: ry, w: lw - 12, h: RH, item: i }); }
    for (let k = 0; k < rows && top + k < n; k++) { const i = top + k, id = list[i], it = ITEM(id), ry = ry0 + k * RH, on = i === sel;
      const first = mode !== 0 || k === 0 || groupOf(it) !== groupOf(ITEM(list[i - 1]));   // by kind, a weapon's kind is named once, where its run begins
      if (id) { const [at, fr] = iconOf(id); iconIn(ctx, at, fr, X + 5, ry - 1, 18, 18); if (id === worn) grid(ctx, X + 17, ry - 2, PENNANT, GP); }
      else R(ctx, FAINT, X + 9, ry + 8, 10, 1);
      const [tg, val] = rowTag(it), tag = first || !(it && it.type) ? tg : '', vw = val ? textW(val) : 0, gw = tag ? textW(tag) + 5 : 0, right = X + lw - 14;
      if (val) text(ctx, val, right, ry + 4, on ? MOON : PALE, { align: 1 }); if (tag) text(ctx, tag, right - vw - 5, ry + 4, FAINT, { align: 1 });
      text(ctx, it ? fit(it.name, right - vw - gw - X - 32) : wornIn(slotId) ? (slotId === 'fam' ? 'SEND IT AWAY' : 'TAKE IT OFF') : 'NOTHING', X + 27, ry + 4, it ? (id === worn ? GOLD[4] : it.rare ? GOLD[3] : on ? MOON : PALE) : FAINT); }
    // the scroll: a slot down the right edge with a gold bead for where the list stands; its ends turn a page
    { const sx = X + lw - 9, th = rows * RH - 2;
      R(ctx, INK, sx, ry0, 5, th); R(ctx, DEEP[2], sx + 1, ry0 + 1, 3, th - 2);
      if (n > rows) { const bh = Math.max(7, Math.round((th * rows) / n)), by = ry0 + Math.round(((th - bh) * top) / (n - rows)); R(ctx, GOLD[1], sx + 1, by, 3, bh); R(ctx, GOLD[3], sx + 1, by, 3, 1); R(ctx, GOLD[3], sx + 1, by, 1, bh - 1); }
      if (top > 0) grid(ctx, sx, ry0 - 3, ['..4..', '.444.', '44444'], GP); if (top + rows < n) grid(ctx, sx, ry0 + th, ['44444', '.444.', '..4..'], GP);
      m.hot.push({ x: sx - 4, y: By, w: 13, h: (Hb >> 1), scroll: -1 }, { x: sx - 4, y: By + (Hb >> 1), w: 13, h: Hb - (Hb >> 1), scroll: 1 }); }
    // what the chosen thing is and does
    const dx = X + lw + 4, dw = X + Wc - dx, id = list[sel], px = dx + 7, pw = dw - 14;
    panel(ctx, dx, By, dw, Hb); describe(ctx, id, px, By + 5, pw, By + Hb - (touch ? 20 : 12), worn, slotId);
    if (OUTFIT.includes(slotId) && s.outfit[slotId] && shownId(slotId) !== worn) text(ctx, 'THE OUTFIT PAGE SHOWS ANOTHER', px, By + Hb - (touch ? 30 : 21), PURPLE[4]);
    const ay = By + Hb - 18;
    if (m.focus === 'list') {
      const other = selected.action && id && id === (slotId === 'weapon' ? s.equip2 : s.equip);
      if (id === worn) {
        if (id) { grid(ctx, px + pw - textW('IN USE') - 11, ay + 5, PENNANT, GP); text(ctx, 'IN USE', px + pw, ay + 6, PURPLE[4], { align: 1 }); }
      } else if (other && !s.equip2) text(ctx, 'IN USE AS WEAPON 1', px + pw, ay + 6, FAINT, { align: 1 });
      else {
        const verb = other ? 'SWAP' : id ? 'USE THIS' : 'TAKE OFF';
        if (touch) action(ctx, m, verb, px + pw - textW(verb) - 14, ay, { equip: true });
        else text(ctx, label('jump') + ': ' + verb, px + pw, ay + 6, GOLD[4], { align: 1 });
      }
    } else if (!touch && m.focus === 'slots') text(ctx, label('jump') + ': CHOOSE', px + pw, ay + 6, FAINT, { align: 1 });
  } else if (m.page === OUTFIT_PAGE) drawOutfit(ctx, m, s, X, Y, Wc, Hc, touch);
  else if (m.page === RELIC_PAGE) drawRelics(ctx, m, s, X, Y, Wc, Hc, touch);
  else if (m.page === CODEX_PAGE) drawCodex(ctx, m, s, X, Y, Wc, Hc, touch);
  else if (m.page === HUNT_PAGE) drawHunt(ctx, m, s, X, Y, Wc, Hc);
  else if (m.page === SETTINGS_PAGE) drawSettingsPage(ctx, m, X, Y, Wc, Hc);
  else if (m.page === CONTROLS_PAGE) drawControlsPage(ctx, m, X, Y, Wc, Hc);
  else {
    // the chart of the castle, a grid of screens inked on parchment
    // the whole of it will not go on one page: the chart is centred on him, and the arrows slide it about, out of one land and into the next.
    // While what he knows is little it is drawn large, as large as still shows him all of it
    const fr = m.frame ||= chartFrame((Wc - 24) / 2, (Hc - 53) / 2), sc = m.scale = fr.s, cw = CW * sc, ch = CH * sc, [mx, my] = cellOf(), pcx0 = fr.x, pcy0 = fr.y;
    m.pan = m.pan || [0, 0]; const pcx = pcx0 + m.pan[0], pcy = pcy0 + m.pan[1], land = m.pan[0] || m.pan[1] ? landAt(pcx) : landOf(G.room), all = Object.values(ROOMS).filter((r) => landOf(r) === land);
    const ox = X + Math.round(Wc / 2 - (pcx + 0.5) * cw), oy = Y + 23 + Math.round((Hc - 43) / 2 - (pcy + 0.5) * ch);
    ctx.drawImage(parchArt(Wc, Hc), X, Y);
    // the neatline, ticked off in screens, and the surveyor's lattice inside it
    const nx = X + 7, ny = Y + 23, nw = Wc - 14, nh = Hc - 43;
    R(ctx, HALL[4], nx, ny, nw, 1); R(ctx, HALL[4], nx, ny + nh - 1, nw, 1); R(ctx, HALL[4], nx, ny, 1, nh); R(ctx, HALL[4], nx + nw - 1, ny, 1, nh);
    for (let gx = ox - Math.floor((ox - nx - 2) / cw) * cw; gx < nx + nw - 2; gx += cw) { R(ctx, HALL[4], gx, ny + 1, 1, 2); R(ctx, HALL[4], gx, ny + nh - 3, 1, 2); for (let gy = oy - Math.floor((oy - ny - 4) / ch) * ch; gy < ny + nh - 3; gy += ch) R(ctx, HALL[5], gx, gy); }
    for (let gy = oy - Math.floor((oy - ny - 2) / ch) * ch; gy < ny + nh - 2; gy += ch) { R(ctx, HALL[4], nx + 1, gy, 2, 1); R(ctx, HALL[4], nx + nw - 3, gy, 2, 1); }
    ctx.save(); ctx.beginPath(); ctx.rect(nx + 3, ny + 3, nw - 6, nh - 6); ctx.clip();
    const vw = Math.ceil(nw / cw / 2) + 1, vh = Math.ceil(nh / ch / 2) + 1;
    const key = KEYED = { x: nx + 3, y: ny + 3, w: nw - 6, h: nh - 6, on: new Set() }; drawMap(ctx, ox, oy, sc, CHART, [pcx - vw, pcy - vh, pcx + vw, pcy + vh]); KEYED = null;
    marker(ctx, ox + mx * cw + (cw >> 1), oy + my * ch + (ch >> 1), true);
    ctx.restore();
    // where what he knows runs on past an edge, an arrow stands on it: the chart slides that way (under a finger the arrow is a key, and slides it half a page)
    const half = [Math.max(1, Math.floor(nw / cw / 2)), Math.max(1, Math.floor(nh / ch / 2))], AT = touch ? 19 : 0;
    for (const [on, dx, dy, art] of [[ox + fr.box[0] * cw < nx, -1, 0, SLIDE.l], [ox + (fr.box[2] + 1) * cw > nx + nw, 1, 0, SLIDE.r], [oy + fr.box[1] * ch < ny, 0, -1, SLIDE.u], [oy + (fr.box[3] + 1) * ch > ny + nh, 0, 1, SLIDE.d]]) if (on) {
      const aw = art[0].length, ah = art.length, bw = AT || aw, bh = AT || ah, bx = dx < 0 ? nx + 3 : dx > 0 ? nx + nw - 3 - bw : nx + ((nw - bw) >> 1), by = dy < 0 ? ny + 3 : dy > 0 ? ny + nh - 3 - bh : ny + ((nh - bh) >> 1);
      if (AT) ctx.drawImage(cached('slide', AT, AT, (c) => { oct(c, INK, 0, 0, AT, AT, 3); oct(c, HALL[4], 0, 0, AT, AT, 3, 1); oct(c, HALL[6], 0, 0, AT, AT, 3, 2); }), bx, by);
      grid(ctx, bx + ((bw - aw) >> 1), by + ((bh - ah) >> 1), art, { o: INK, r: RED[3] }); m.hot.push({ x: bx - 6, y: by - 6, w: bw + 12, h: bh + 12, slide: [dx * half[0], dy * half[1]] }); }
    title(ctx, land, X + 9, Y + 6, INK, { shadow: HALL[6] });
    text(ctx, G.room.name, X + Wc - 9, Y + 10, HALL[3], { align: 1, shadow: null });
    let seen = 0, total = 0; for (const r of all) for (let j = 0; j < (r.mapH || 0); j++) for (let i = 0; i < (r.mapW || 0); i++) { total++; if (s.seen[r.mapX + i + ',' + (r.mapY + j)]) seen++; }
    text(ctx, 'EXPLORED ' + Math.round((seen / total) * 100) + '%', X + Wc - 9, Y + Hc - 14, INK, { align: 1, shadow: null });
    grid(ctx, X + 9, Y + Hc - 17, BELL_S, { 1: HALL[4], 2: HALL[4], 3: HALL[3], 4: HALL[3], 5: HALL[4] }); marker(ctx, X + 30, Y + Hc - 11, true); text(ctx, 'YOU', X + 38, Y + Hc - 14, HALL[3], { shadow: null });
    { let lx = X + 38 + textW('YOU') + 9; if (key.on.has('ghost')) { R(ctx, CHART.gwall, lx - 1, Y + Hc - 15, 8, 7); R(ctx, CHART.ghost, lx, Y + Hc - 14, 6, 5); R(ctx, CHART.glit, lx, Y + Hc - 14, 6, 1); text(ctx, 'UNEXPLORED', lx + 10, Y + Hc - 14, HALL[3], { shadow: null }); lx += 10 + textW('UNEXPLORED') + 9; }
      const B = barredCount(s, (r) => landOf(r) === land);   // the ways he could not pass in this land, and those he could now
      for (const [n, open, nm] of [[B.open, true, 'CAN OPEN '], [B.shut, false, 'BARRED ']]) if (n) { lock(ctx, lx + 1, Y + Hc - 15, open); text(ctx, nm + n, lx + 10, Y + Hc - 14, open ? INK : HALL[3], { shadow: null }); lx += 10 + textW(nm + n) + 9; }
      { const n = cornerCount(s); if (n) { gilt(ctx, lx, Y + Hc - 15, 1, true); text(ctx, 'CORNERS ' + n, lx + 8, Y + Hc - 14, INK, { shadow: null }); lx += 8 + textW('CORNERS ' + n) + 9; } }
      for (const [k, label] of [['save', 'REST'], ['warp', 'WAYRING'], ['shop', 'SHOP'], ['boss', 'BOSS'], ['relic', 'RELIC']]) { if (!key.on.has(MARK[k])) continue; if (lx + 8 + textW(label) > X + Wc - 20 - textW('EXPLORED 100%')) break; R(ctx, INK, lx - 1, Y + Hc - 15, 7, 7); R(ctx, MARK[k], lx, Y + Hc - 14, 5, 5); text(ctx, label, lx + 8, Y + Hc - 14, HALL[3], { shadow: null }); lx += 8 + textW(label) + 9; } }
  }
}

const SLIDE = { l: ['...oo', '..oro', '.orro', 'orrro', '.orro', '..oro', '...oo'], r: ['oo...', 'oro..', 'orro.', 'orrro', 'orro.', 'oro..', 'oo...'], u: ['...o...', '..oro..', '.orrro.', 'orrrrro', 'ooooooo'], d: ['ooooooo', 'orrrrro', '.orrro.', '..oro..', '...o...'] };
// how the chart lies on its page: { s: three, two or one, the most that still shows every screen of this land he has walked, or has a chart of; x, y: the cell in the middle }.
// What fits is set in the middle; what does not is centred on him, and never slid so far that the page shows blank parchment while rooms run off its other edge
function chartFrame(hw, hh) {
  const [px, py] = cellOf(), box = [px, py, px, py], land = landOf(G.room), far = (x, y) => { if (landAt(x) !== land) return; box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); };
  for (const k of Object.keys(G.save.seen)) { const [x, y] = k.split(','); far(+x, +y); }
  for (const r of Object.values(ROOMS)) if (r.mapW && charted(r)) { far(r.mapX, r.mapY); far(r.mapX + r.mapW - 1, r.mapY + r.mapH - 1); }
  const w = box[2] - box[0] + 1, h = box[3] - box[1] + 1, s = [3, 2].find((q) => w * CW * q <= hw * 2 && h * CH * q <= hh * 2) || 1;
  const set = (p, a, b, half) => (b - a + 1 <= half * 2 ? (a + b) / 2 : clamp(p, a + half - 0.5, b - half + 0.5)); return { s, box, x: Math.round(set(px, box[0], box[2], hw / CW / s)), y: Math.round(set(py, box[1], box[3], hh / CH / s)) };
}

// ---- the Settings page: how loud the music and the rest of it are, and how hard the picture shakes (src/settings.js). Every pip can be tapped
const SETTINGS = [['music', 'MUSIC'], ['sfx', 'EFFECTS'], ['warnings', 'ENEMY ATTACK CUE'], ['shake', 'SCREEN SHAKE']];
const pip = (on, hot) => cached('pip' + on + hot, 11, 11, (c) => { grid(c, 0, 0, ['.....o.....', '....oro....', '...orbro...', '..orbbbro..', '.orbabbbro.', 'orbbbbbbbro', '.orbbbbdro.', '..orbbdro..', '...ordro...', '....oro....', '.....o.....'], on ? { o: INK, r: hot ? GOLD[4] : GOLD[2], a: MOON, b: PURPLE[3], d: PURPLE[1] } : { o: INK, r: hot ? GOLD[1] : DEEP[4], a: DEEP[1], b: DEEP[1], d: DEEP[0] }); });
// (the title's journeys page opens it too, on its own panel: m.home, with a way back beside the last key: src/title.js)
export function drawSettingsPage(ctx, m, X, Y, Wc, Hc) {
  const T = touchActive(), bh = T ? 23 : 15, bw = T ? 27 : 18, w = Math.min(Wc, 320), x = X + ((Wc - w) >> 1), x0 = x + (T ? 12 : 22), rx = x + w - (T ? 9 : 14), gap = Math.min(30, Math.floor((Hc - 6) / 5)); let y = Y + (T ? 4 : 6); if (!m.home) panel(ctx, x, Y, w, Hc);   // (under a thumb: no headings, and every key as big as a thumb wants)
  const mark = (i) => { if (m.cf === i && lastDevice !== 'touch') grid(ctx, x0 - 11, y + 4 + ((bh - 15) >> 1), DOT, GP); }, ink = (i) => (m.cf === i ? MOON : DIM);
  SETTINGS.forEach(([k, name], i) => {
    if (!T && (k === 'music' || k === 'shake')) { title(ctx, k === 'music' ? 'Sound' : 'Picture', x0, y, GOLD[4]); if (!i) text(ctx, 'KEPT ON THIS DEVICE', rx, y + 5, FAINT, { align: 1 }); y += 19; }
    mark(i); text(ctx, name, x0, y + 4 + ((bh - 15) >> 1), ink(i));
    if (k === 'shake' || k === 'warnings') { const labels = k === 'shake' ? SHAKES : ['OFF', 'ON']; let bx = rx; for (let n = labels.length - 1; n >= 0; n--) { const sw = T ? 46 : 40; bx -= sw; action(ctx, m, labels[n], bx, y, { set: k, to: n, row: i }, SET[k] === n, sw, bh, SET[k] !== n); bx -= 5; } y += T ? gap : 20; return; }
    const v = SET[k], pw = TOP * 13, px = rx - bw - 5 - pw; action(ctx, m, '-', px - bw - 5, y, { set: k, d: -1, row: i }, v > 0, bw, bh);
    for (let n = 1; n <= TOP; n++) { const bx = px + (n - 1) * 13; ctx.drawImage(pip(n <= v, m.cf === i), bx + 1, y + (bh >> 1) - 5); m.hot.push({ x: bx, y: y + (bh >> 1) - 12, w: 13, h: 24, set: k, to: n, row: i }); }
    action(ctx, m, '+', rx - bw, y, { set: k, d: 1, row: i }, v < TOP, bw, bh); y += T ? gap : 20;
  });
  const bh1 = T ? 19 : 15, bk = m.home ? 74 : 0; mark(4); action(ctx, m, 'PUT THEM AS THEY CAME', x0, y, { set: 'back', row: 4 }, !asItCame(), rx - x0 - bk, bh1);
  if (bk) { action(ctx, m, 'BACK', rx - bk + 6, y, { home: 1, row: 5 }, true, bk - 6, bh1); if (m.cf === 5 && lastDevice !== 'touch') { R(ctx, GOLD[4], rx - bk + 6, y - 2, bk - 6, 1); R(ctx, GOLD[4], rx - bk + 6, y + bh1 + 1, bk - 6, 1); } }
}
export function setSettings(m, act) {
  m.cf = m.cf ?? -1; const go = (k, d) => { if (k === 'back') { if (asItCame()) sfx('deny'); else { putBack(); sfx('ok'); } } else sfx(setTurn(k, d) ? 'tick' : 'deny'); };
  if (act && act.set) { m.cf = act.row; go(act.set, act.to === undefined ? act.d : act.to - SET[act.set]); return; }
  if (m.cf < 0) { if (pressed.down || pressed.jump || pressed.attack) { m.cf = 0; sfx('tick'); } return; }
  if (m.home && m.cf >= 4 && (pressed.left || pressed.right)) { m.cf = 9 - m.cf; sfx('tick'); return; }
  if (pressed.down && m.cf < (m.home ? 5 : 4)) { m.cf++; sfx('tick'); } else if (m.home && !m.cf && pressed.up) { m.cf = 5; sfx('tick'); } else if (pressed.up || pressed.dash) { m.cf = pressed.dash ? -1 : m.cf - 1; sfx('tick'); }
  else if (m.cf < 4 && (pressed.left || pressed.right)) go(SETTINGS[m.cf][0], pressed.right ? 1 : -1); else if (m.cf === 4 && (pressed.jump || pressed.attack)) go('back');
}

// ---- the Controls page (a touch screen's): the screen in small with every control where it stands, and beside it how
// see-through they are, how big, the editor that moves them, and the way back to how they came
function drawControlsPage(ctx, m, X, Y, Wc, Hc) {
  const T = touchUI, k = Math.min((Wc * 0.5 - 10) / G.vw, (Hc - 30) / G.vh), mw = Math.round(G.vw * k), mh = Math.round(G.vh * k), sf = G.safe || NOSAFE;
  panel(ctx, X, Y, mw + 10, mh + 10); const ox = X + 5, oy = Y + 5;
  R(ctx, DEEP[1], ox, oy, mw, mh); R(ctx, DEEP[2], ox + Math.round(sf.l * k), oy + Math.round(sf.t * k), mw - Math.round((sf.l + sf.r) * k), mh - Math.round((sf.t + sf.b) * k));
  R(ctx, GOLD[1], ox + Math.round((4 + sf.l) * k), oy + Math.round((4 + sf.t) * k), Math.round(HUD_W * k), Math.max(2, Math.round(HUD_H * k)));   // the HUD and the minimap, for where they stand
  R(ctx, GOLD[1], ox + mw - Math.round((53 + sf.r) * k), oy + Math.round((4 + sf.t) * k), Math.round(49 * k), Math.max(2, Math.round(27 * k)));
  { const P = T.dpad, cx = ox + Math.round(P.cx * k), cy = oy + Math.round(P.cy * k), r = Math.max(3, Math.round(P.r * k)), a = Math.max(1, Math.round(P.arm * k));
    for (const [col, g] of [[INK, 1], [GOLD[3], 0], [IRON[2], -1]]) { R(ctx, col, cx - r - g, cy - a - g, 2 * (r + g) + 1, 2 * (a + g) + 1); R(ctx, col, cx - a - g, cy - r - g, 2 * (a + g) + 1, 2 * (r + g) + 1); } }
  for (const key of TOUCH_KEYS) { const b = T.btn[key], cx = ox + Math.round(b.cx * k), cy = oy + Math.round(b.cy * k), r = Math.max(2, Math.round(b.r * k)); disc(ctx, INK, cx, cy, r + 1); disc(ctx, ACCENT[key][3], cx, cy, r); disc(ctx, IRON[1], cx, cy, Math.max(0, r - 2)); }
  text(ctx, isDefaultTouch() ? 'AS THEY CAME' : 'AS YOU SET THEM', X + (mw + 10) / 2, Y + mh + 15, DIM, { align: 0.5 });
  // the settings
  const x0 = X + mw + 22, rx = X + Wc - 4; let y = Y + 4;
  const mark = (row, yy) => { if (m.cf === row && lastDevice !== 'touch') grid(ctx, x0 - 9, yy + 4, DOT, GP); };
  const step = (row, key, name, v) => {
    mark(row, y); text(ctx, name, x0, y + 4, m.cf === row ? MOON : DIM);
    const px = rx - 18; action(ctx, m, '+', px, y, { tc: key + '+', row }, true, 18); text(ctx, v, px - 17, y + 4, MOON, { align: 0.5 }); action(ctx, m, '-', px - 52, y, { tc: key + '-', row }, true, 18);
    y += 24;
  };
  title(ctx, 'Touch Controls', x0, y, GOLD[4]); y += 18;
  step(0, 'a', 'OPACITY', pct(T.alpha)); step(1, 's', 'SIZE', pct(T.size));
  mark(2, y); action(ctx, m, 'MOVE THE CONTROLS', x0, y, { tc: 'move', row: 2 }, true, rx - x0); y += 24;
  mark(3, y); action(ctx, m, m.sure === 'reset' ? 'TAP AGAIN: PUT THEM BACK' : 'PUT THEM AS THEY CAME', x0, y, { tc: 'reset', row: 3 }, m.sure === 'reset' || !isDefaultTouch(), rx - x0); y += 24;
  if (y + 8 <= Y + Hc) text(ctx, 'KEPT ON THIS DEVICE', x0, y, FAINT);
}

// ---- the Outfit page: him as he will be seen (standing, and at a run and a leap so the cloth shows what it does), the
// places that may show another piece (and whether the air round him is kept quiet), and for the chosen place what he
// owns that could be shown there. The figure wears whatever the list is pointing at before it is chosen.
function drawOutfit(ctx, m, s, X, Y, Wc, Hc, touch) {
  const oslot = m.oslot || 0, slot = PLACES[oslot], list = outChoices(slot), n = list.length, cur = Math.max(0, list.indexOf(s.outfit[slot] ?? null)), inList = m.ofocus === 'list', sel = inList ? clamp(m.osel || 0, 0, n - 1) : cur;
  const nw = 112, A = ART.atlases.hero.anims, now = Math.floor(performance.now() / 16.7), trying = inList && sel !== cur && slot !== 'fx', looks = outLooks(trying ? { [slot]: list[sel] } : null);
  // the second figure runs, then leaps and falls, and runs again
  const beat = now % 300, mv = beat < 190 ? A.run.frames[Math.floor(beat / 5) % A.run.frames.length] : beat < 215 ? A.jump.frames[Math.min(A.jump.frames.length - 1, Math.floor((beat - 190) / 8))] : beat < 240 ? A.apex.frames[0] : A.fall.frames[Math.floor((beat - 240) / 8) % A.fall.frames.length], lift = beat < 190 ? 0 : Math.round(26 * Math.sin(((beat - 190) / 110) * Math.PI));
  ctx.drawImage(nicheArt(nw, Hc - 15), X, Y); heroAs(ctx, 'idle_0', X + 23, Y + Hc - 24, false, ...looks, now); heroAs(ctx, mv, X + 78, Y + Hc - 24 - lift, false, ...looks, now);
  ctx.drawImage(cached('oname' + nw + trying, nw, 12, (c) => { oct(c, INK, 0, 0, nw, 12, 2); oct(c, trying ? PURPLE[3] : GOLD[1], 0, 0, nw, 12, 2, 1); oct(c, DEEP[0], 0, 0, nw, 12, 2, 2); text(c, trying ? 'TRYING IT ON' : 'AS HE IS SEEN', nw / 2, 2, trying ? PURPLE[4] : GOLD[4], { align: 0.5, shadow: null }); }), X, Y + Hc - 13);
  // the places
  const px = X + nw + 6, pw = X + Wc - px, SP = Math.floor(pw / PLACES.length);
  PLACES.forEach((k, i) => { const sx = px + i * SP, on = i === oslot, id = k === 'fx' ? null : shownId(k), o = s.outfit[k];
    ctx.drawImage(socket(on ? 1 : 0), sx, Y); if (on && !inList) { R(ctx, GOLD[4], sx + 1, Y + 1, 18, 1); R(ctx, GOLD[4], sx + 1, Y + 18, 18, 1); R(ctx, GOLD[4], sx + 1, Y + 1, 1, 18); R(ctx, GOLD[4], sx + 18, Y + 1, 1, 18); }   // (a dark bed even when chosen: a purple one hides his purple scarf)
    if (id) { const [at, fr] = iconOf(id); iconIn(ctx, at, fr, sx + 1, Y + 1, 18, 18); } else if (k === 'fx') grid(ctx, sx + 6, Y + 5, o ? ['.....', '.....', '22222', '.....', '.....'] : ['..5..', '.545.', '54p45', '.424.', '..2..'], GP); else text(ctx, OUT_NAME[k][0], sx + 10, Y + 6, DEEP[4], { align: 0.5, shadow: null });
    text(ctx, OUT_NAME[k], sx + 24, Y + 1, on ? GOLD[4] : DIM); text(ctx, k === 'fx' ? (o ? 'QUIET' : 'FULL') : o === 'own' ? 'PLAIN' : o ? 'CHOSEN' : 'AS WORN', sx + 24, Y + 11, o ? PURPLE[4] : FAINT);
    m.hot.push({ x: sx - 1, y: Y - 3, w: SP, h: 25, oslot: i }); });
  // what could be shown there
  const By = Y + 23, Hb = Hc - 23, RH = 16, ry0 = By + 15, rows = Math.max(3, Math.floor((Hb - 17 - (touch ? 18 : 11)) / RH)); m.orows = rows;
  panel(ctx, px, By, pw, Hb);
  let top = inList ? (m.otop || 0) : sel - (rows >> 1); if (sel < top) top = sel; if (sel >= top + rows) top = sel - rows + 1; top = clamp(top, 0, Math.max(0, n - rows)); if (inList) m.otop = top;
  text(ctx, slot === 'fx' ? 'WHAT HIS HARNESS SHEDS' : 'ITS LOOK ALONE, NOT ITS GIFTS', px + 7, By + 4, GOLD[4]);
  if (touch) { const any = OUTFIT.some((k) => s.outfit[k]); if (any) { const sw = textW('ALL AS WORN'); text(ctx, 'ALL AS WORN', px + pw - 14, By + 4, PURPLE[4], { align: 1 }); R(ctx, PURPLE[2], px + pw - 14 - sw, By + 12, sw, 1); m.hot.push({ x: px + pw - sw - 20, y: By - 2, w: sw + 20, h: 16, oreset: true }); } }
  else if (slot !== 'fx') text(ctx, PLURAL[slot] + ' ' + (n - 2), px + pw - 14, By + 4, DIM, { align: 1 });
  R(ctx, GOLD[1], px + 4, By + 12, pw - 8, 1);
  for (let k = 0; k < rows && top + k < n; k++) { const i = top + k, ry = ry0 + k * RH; if (i === sel) { R(ctx, inList ? PURPLE[1] : DEEP[2], px + 2, ry, pw - 13, RH); R(ctx, inList ? GOLD[4] : GOLD[1], px + 2, ry, 1, RH); } m.hot.push({ x: px, y: ry, w: pw - 12, h: RH, oitem: i }); }
  for (let k = 0; k < rows && top + k < n; k++) { const i = top + k, v = list[i], it = slot !== 'fx' && v && v !== 'own' ? ITEM(v) : null, ry = ry0 + k * RH, on = i === sel, right = px + pw - 14;
    if (it) { const [at, fr] = iconOf(v); iconIn(ctx, at, fr, px + 5, ry - 1, 18, 18); } else R(ctx, v ? PURPLE[3] : FAINT, px + 9, ry + 8, 10, 1);
    const tag = i === cur ? 'SHOWN' : it && v === s.eq[slot] ? 'WORN' : ''; if (tag) text(ctx, tag, right, ry + 4, i === cur ? PURPLE[4] : FAINT, { align: 1 });
    const fxm = it && lookWords(slot, v) ? (lookWords(slot, v).startsWith('A TOUCH') ? 1 : 2) : 0; if (fxm) grid(ctx, px + 27, ry + 5, fxm > 1 ? ['.5.', '5p5', '.5.'] : ['...', '.4.', '...'], GP);   // a mark by a piece whose look does something
    text(ctx, fit(outLabel(slot, v), right - (tag ? textW(tag) + 5 : 0) - px - 32 - (fxm ? 6 : 0)), px + 27 + (fxm ? 6 : 0), ry + 4, i === cur ? GOLD[4] : it && it.rare ? GOLD[3] : on ? MOON : PALE); }
  { const sx = px + pw - 9, th = rows * RH - 2; R(ctx, INK, sx, ry0, 5, th); R(ctx, DEEP[2], sx + 1, ry0 + 1, 3, th - 2);
    if (n > rows) { const bh = Math.max(7, Math.round((th * rows) / n)), by = ry0 + Math.round(((th - bh) * top) / (n - rows)); R(ctx, GOLD[1], sx + 1, by, 3, bh); R(ctx, GOLD[3], sx + 1, by, 3, 1); }
    if (top > 0) grid(ctx, sx, ry0 - 3, ['..4..', '.444.', '44444'], GP); if (top + rows < n) grid(ctx, sx, ry0 + th, ['44444', '.444.', '..4..'], GP);
    m.hot.push({ x: sx - 4, y: By, w: 13, h: (Hb >> 1), oscroll: -1 }, { x: sx - 4, y: By + (Hb >> 1), w: 13, h: Hb - (Hb >> 1), oscroll: 1 }); }
  // what the piece under the cursor does on him, and the deed
  const ay = By + Hb - (touch ? 18 : 11), v = list[sel], btn = touch && inList && sel !== cur;
  const say = slot === 'fx' ? (v ? 'NOTHING SHED, NO TRAILS. THE CLOTH STILL MOVES.' : 'EMBERS, TRAILS AND LIGHT, AS MADE.') : v === 'own' ? 'AS HE SET OUT FROM BELLMOURN.' : !v ? 'WHATEVER HE HAS ON.' : lookWords(slot, v) || (ITEM(v).text.split('. ')[0].replace(/\.$/, '') + '.').toUpperCase();
  text(ctx, fit(say, pw - (btn ? 100 : 16)), px + 7, ay + (touch ? 6 : 1), PURPLE[4]);
  if (btn) action(ctx, m, 'SHOW THIS', px + pw - textW('SHOW THIS') - 22, ay, { oshow: true });
}

// ---- the Relics page: every relic there is, in sockets in the order the journey finds them (the city's keys a row, the
// castle's relics two); the ones not found yet are empty sockets. Beside the grid the chosen one large: what it is, what
// it does, how (with the keys he plays on) and where it was found.
const RC = 8, RCW = 22;
function relicGrid() {
  const all = allKept(), city = all.filter(isCity), cr = Math.ceil(city.length / RC);
  return { cr, cells: all.map((k, i) => (i < city.length ? { k, r: Math.floor(i / RC), c: i % RC } : { k, r: cr + Math.floor((i - city.length) / RC), c: (i - city.length) % RC })) };
}
const box1 = (ctx, c, x, y, w, h) => { R(ctx, c, x, y, w, 1); R(ctx, c, x, y + h - 1, w, 1); R(ctx, c, x, y, 1, h); R(ctx, c, x + w - 1, y, 1, h); };
function drawRelics(ctx, m, s, X, Y, Wc, Hc, touch) {
  const { cells, cr } = relicGrid(), n = cells.length, have = cells.filter((q) => s.abil[q.k]).length, lw = RC * RCW + 14, gx = X + 8;
  const CH = clamp(Math.floor((Hc - 44) / 3), 23, 30), rowY = (r) => (r < cr ? Y + 25 + r * CH : Y + 37 + r * CH);
  panel(ctx, X, Y, lw, Hc);
  text(ctx, 'RELICS', X + 7, Y + 5, GOLD[4]); text(ctx, have + ' / ' + n, X + lw - 8, Y + 5, PURPLE[4], { align: 1 });
  R(ctx, GOLD[1], X + 4, Y + 13, lw - 8, 1);
  text(ctx, 'OF THE CITY OF PHOBOS', gx, Y + 16, DIM); text(ctx, 'OF CASTLE VELSCOUR', gx, rowY(cr) - 10, DIM);
  const sel = clamp(m.rsel || 0, 0, n - 1); m.rsel = sel;
  cells.forEach((q, i) => {
    const x = gx + q.c * RCW, y = rowY(q.r), got = !!s.abil[q.k], on = i === sel, w = RCW - 2, h = CH - 3;
    R(ctx, INK, x, y, w, h); R(ctx, on ? PURPLE[1] : got ? DEEP[2] : DEEP[0], x + 1, y + 1, w - 2, h - 2); R(ctx, got ? DEEP[3] : DEEP[1], x + 1, y + h - 2, w - 2, 1);
    if (got) { const ic = iconFrame(q.k); if (ic) iconIn(ctx, ic[0], ic[1], x + 1, y + 1, w - 2, h - 2); }
    else text(ctx, '?', x + (w >> 1), y + (h >> 1) - 3, on ? DIM : FAINT, { align: 0.5, shadow: null });
    if (on) box1(ctx, GOLD[4], x - 1, y - 1, w + 2, h + 2);
    m.hot.push({ x: x - 1, y: y - 1, w: RCW, h: CH, relic: i });
  });
  // the chosen relic
  const dx = X + lw + 4, dw = X + Wc - dx, px = dx + 8, pw = dw - 16; panel(ctx, dx, Y, dw, Hc);
  const key = cells[sel].k, got = !!s.abil[key], info = infoOf(key), ic = iconFrame(key); let y = Y + 7;
  ctx.drawImage(slotArt(1), px, y);
  if (got && ic) iconIn(ctx, ic[0], ic[1], px + 2, y + 2, 24, 24); else if (!got) text(ctx, '?', px + 14, y + 10, FAINT, { align: 0.5 });
  { const nm = got ? wrap(info.name.toUpperCase(), pw - 36).slice(0, 2) : ['? ? ?']; nm.forEach((l, i) => text(ctx, l, px + 36, y + (nm.length > 1 ? 4 : 6) + i * 10, got ? GOLD[4] : FAINT)); text(ctx, isCity(key) ? 'OF THE CITY OF PHOBOS' : 'OF CASTLE VELSCOUR', px + 36, y + (nm.length > 1 ? 24 : 17), PURPLE[4]); }
  y += 36; R(ctx, DEEP[3], px, y - 2, pw, 1); y += 3;
  if (!got) { wrap('NOT YET FOUND. ' + (have ? 'WHAT YOU PICK UP THAT OPENS A WAY, OR TEACHES YOU ONE, IS KEPT HERE.' : 'THE RELICS OF THE CASTLE, AND THE KEYS AND TOKENS OF THE LORDS OF PHOBOS, ARE KEPT HERE AS YOU FIND THEM.'), pw).forEach((l, i) => text(ctx, l, px, y + i * 10, FAINT)); return; }
  const how = HOW[key] ? HOW[key](label) : null, foot = Y + Hc - 26, stop = how ? foot - 12 : foot;
  if (LOOK[key]) for (const l of wrap(LOOK[key], pw)) { if (y + 8 > stop) break; text(ctx, l, px, y, DIM); y += 10; }
  y += 4; for (const l of wrap(info.text, pw)) { if (y + 8 > stop) break; text(ctx, l, px, y, MOON); y += 10; }
  if (how) { text(ctx, 'HOW', px, foot - 8, FAINT); text(ctx, fit(how, pw - textW('HOW') - 6), px + textW('HOW') + 6, foot - 8, GOLD[4]); }
  const w = whereFound(key, s); if (w) { text(ctx, 'FOUND IN', px, foot + 4, FAINT); text(ctx, fit(w.toUpperCase(), pw), px, foot + 14, PALE); }
}

// ---- the Codex: what the book keeps of the tale (src/lore.js), in four sections. The Chronicle (the stones he has read,
// the keys and tokens of Phobos), the Forty Portents and the Unquiet Wake (each once slain), the Lords (each once fallen)
// and the castle's relics. An entry not yet come to is a row of question marks, with where it is to be looked for.
const placeOf = (room) => { const r = ROOMS[room]; return ((r && r.area && AREA[r.area] && AREA[r.area].name) || (r && r.name) || '').toUpperCase(); };
const CODEX_TABS = [
  { name: 'CHRONICLE', list: () => [...PLAQUES.map((q) => ({ k: 'plaques', id: q.id, name: q.name, text: q.text, where: placeOf(q.room) })), ...Object.entries(LETTERS).map(([id, l]) => ({ k: 'letters', id, name: l.name, text: l.text, where: 'THE CITY STATE OF PHOBOS' }))] },
  { name: 'PORTENTS', list: () => Object.entries(PORTENTS).map(([id, v]) => ({ k: 'portents', id, name: v.name, text: v.text, where: v.where })) },
  { name: 'UNQUIET WAKE', list: () => Object.entries(WAKE).map(([id, v]) => ({ k: 'wakes', id, name: v.name, text: v.text, where: v.where })) },
  { name: 'LORDS', list: () => [...Object.keys(LORDS).filter((a) => BOSSES[a]).map((a) => ({ k: 'bosses', id: a, name: titled(BOSSES[a].name), text: LORDS[a], where: (AREA[a] && AREA[a].name ? AREA[a].name : placeOf(a)).toUpperCase() || 'THE VESPER ROAD' })),
    ...allKept().filter((k) => !isCity(k)).map((k) => ({ k: 'relic', id: k, name: titled(infoOf(k).name), text: (LOOK[k] ? LOOK[k] + ' ' : '') + infoOf(k).text, where: 'CASTLE VELSCOUR' }))] },
];
let codexMemo = null;
const codexOf = (i) => { if (!codexMemo) codexMemo = CODEX_TABS.map((t) => t.list()); return codexMemo[clamp(i | 0, 0, CODEX_TABS.length - 1)]; };
const knows = (s, q) => (q.k === 'relic' ? !!s.abil[q.id] : !!(s.codex && s.codex[q.k] && s.codex[q.k].includes(q.id)));
function drawCodex(ctx, m, s, X, Y, Wc, Hc, touch) {
  const cx = clamp(m.cx || 0, 0, CODEX_TABS.length - 1); m.cx = cx;
  // the four sections across the top, each with how much of it is filled
  let tx = X + 4;
  CODEX_TABS.forEach((t, i) => {
    const l = codexOf(i), have = l.filter((q) => knows(s, q)).length, on = i === cx, lab = t.name, num = have + '/' + l.length, w = textW(lab) + 5 + textW(num) + 10;
    if (on) { R(ctx, INK, tx, Y, w, 12); R(ctx, PURPLE[1], tx + 1, Y + 1, w - 2, 10); R(ctx, GOLD[4], tx + 1, Y + 11, w - 2, 1); }
    text(ctx, lab, tx + 5, Y + 3, on ? GOLD[4] : DIM, { shadow: null }); text(ctx, num, tx + 5 + textW(lab) + 5, Y + 3, on ? PURPLE[4] : FAINT, { shadow: null });
    m.hot.push({ x: tx, y: Y - 2, w, h: 15, ctab: i }); tx += w + 4;
  });
  const L = codexOf(cx), n = L.length, top = Y + 16, h = Hc - 16, lw = clamp(Math.floor(Wc * 0.36), 112, 150), rows = Math.max(3, Math.floor((h - 8) / 11)); m.crows = rows;
  const sel = clamp(m.csel || 0, 0, n - 1); m.csel = sel;
  m.ctop = clamp(m.ctop ?? 0, Math.max(0, sel - rows + 1), Math.min(sel, Math.max(0, n - rows)));
  panel(ctx, X, top, lw, h);
  for (let r = 0; r < rows && m.ctop + r < n; r++) {
    const i = m.ctop + r, q = L[i], k = knows(s, q), y = top + 4 + r * 11, on = i === sel;
    if (on) { R(ctx, PURPLE[1], X + 3, y - 1, lw - 6, 11); R(ctx, GOLD[3], X + 3, y - 1, 1, 11); }
    const nm = k ? q.name : '? ? ?', cut = (t) => { if (readW(t) <= lw - 16) return t; while (t.length > 3 && readW(t + '.') > lw - 16) t = t.slice(0, -1); return t.trimEnd() + '.'; };
    read(ctx, cut(nm), X + 8, y, on ? GOLD[4] : k ? PALE : FAINT);
    m.hot.push({ x: X, y: y - 1, w: lw, h: 11, centry: i });
  }
  if (m.ctop > 0) { grid(ctx, X + lw - 11, top + 2, ['..4..', '.444.', '44444'], GP); m.hot.push({ x: X + lw - 18, y: top - 2, w: 18, h: 14, cscroll: -1 }); }
  if (m.ctop + rows < n) { grid(ctx, X + lw - 11, top + h - 6, ['44444', '.444.', '..4..'], GP); m.hot.push({ x: X + lw - 18, y: top + h - 12, w: 18, h: 14, cscroll: 1 }); }
  // the chosen entry
  const dx = X + lw + 4, dw = X + Wc - dx, px = dx + 8, pw = dw - 16, q = L[sel], k = knows(s, q); panel(ctx, dx, top, dw, h);
  let y = top + 6;
  if (k) { if (titleW(q.name) <= pw) { title(ctx, q.name, px, y, GOLD[4]); y += 16; } else { for (const l of wrap(q.name, pw, readW).slice(0, 2)) { read(ctx, l, px, y, GOLD[4]); y += 11; } y += 3; } }
  else { text(ctx, '? ? ?', px, y + 3, FAINT); y += 16; }
  text(ctx, q.where || '', px, y, PURPLE[4]); y += 10; R(ctx, DEEP[3], px, y, pw, 1); y += 5;
  const body = k ? sentence(q.text) : sentence(q.k === 'plaques' ? 'NOT YET READ. A STONE WAITS TO BE READ THERE.' : q.k === 'letters' ? 'NOT YET HELD. A KEY OR TOKEN OF THE CITY, TAKEN FROM ITS LORD OR WON FROM ITS WORKS.' : q.k === 'bosses' ? 'NOT YET FALLEN.' : q.k === 'relic' ? 'NOT YET FOUND.' : 'NOT YET MET. IT KEEPS TO THAT PLACE, AND IS WRITTEN HERE ONCE IT IS SLAIN.');
  for (const l of wrap(body, pw, readW)) { if (y + 10 > top + h - 4) break; read(ctx, l, px, y, k ? PALE : FAINT); y += 11; }
}

// ---- the Hunter's Book (src/hunt.js): a page for every kind of foe, place by place. Its picture, what it is worth, what it cannot bear (once one has been felled), its three
// bounties. One he has never felled is a row of question marks and a shape in ink.
const huntOf = (i) => Object.keys(HUNTBOOK[HUNT_PLACES[clamp(i | 0, 0, HUNT_PLACES.length - 1)]]);
const huntAt = (m) => { if (m.hx === undefined) { m.hx = Math.max(0, HUNT_PLACES.indexOf(G.room.area || G.room.theme || G.room.id)); m.hsel = 0; } m.hsel = clamp(m.hsel || 0, 0, huntOf(m.hx).length - 1); };
const TICK = ['......o', '.....oa', 'o...oao', 'ao.oao.', 'oaoao..', '.oao...', '..o....'];
let inked = null;   // the shape of one he has not met: its picture filled with ink, kept while it is the one shown
function shapeOf(im, k, q) { if (inked && inked.k === k) return inked.c; const c = canvasOf(q[4], q[5]), g = c.getContext('2d'); g.drawImage(im, q[2], q[3], q[4], q[5], 0, 0, q[4], q[5]); g.globalCompositeOperation = 'source-in'; g.fillStyle = DEEP[0]; g.fillRect(0, 0, q[4], q[5]); inked = { k, c }; return c; }
function drawHunt(ctx, m, s, X, Y, Wc, Hc) {
  huntAt(m); const a = HUNT_PLACES[m.hx], L = huntOf(m.hx), n = L.length, H = s.hunt || {}, paid = (k) => !!(H[k] && H[k][1] & PAID), done = L.filter(paid).length;
  // the place, between its two arrows, and how the whole book stands
  { const nm = placeName(a), num = done + '/' + n, w = textW(nm) + 6 + textW(num), x = X + 14; if (m.hx > 0) { grid(ctx, X + 3, Y + 3, ['...4', '..44', '.444', '..44', '...4'], GP); m.hot.push({ x: X - 4, y: Y - 4, w: 18, h: 20, hplace: -1 }); } if (m.hx < HUNT_PLACES.length - 1) { grid(ctx, x + w + 6, Y + 3, ['4...', '44..', '444.', '44..', '4...'], GP); m.hot.push({ x: x + w, y: Y - 4, w: 20, h: 20, hplace: 1 }); }
    text(ctx, nm, x, Y + 3, GOLD[4]); text(ctx, num, x + textW(nm) + 6, Y + 3, done === n ? GOLD[4] : PURPLE[4]); const all = pagesFilled(s); text(ctx, (Wc > 330 ? 'PAGES ' : '') + all + '/' + PAGES_ALL + '   RANK ' + Math.floor(all / 10) + (Wc > 330 ? ', THE NEXT AT ' + (Math.floor(all / 10) + 1) * 10 : ''), X + Wc - 4, Y + 3, DIM, { align: 1 }); }
  const top = Y + 14, h = Hc - 14, lw = clamp(Math.floor(Wc * 0.38), 118, 160), rows = Math.max(3, Math.floor((h - 8) / 11)), sel = m.hsel; m.hrows = rows; m.htop = clamp(m.htop ?? 0, Math.max(0, sel - rows + 1), Math.min(sel, Math.max(0, n - rows))); panel(ctx, X, top, lw, h);
  const cut = (t, w) => { if (readW(t) <= w) return t; while (t.length > 3 && readW(t + '.') > w) t = t.slice(0, -1); return t.trimEnd() + '.'; };
  for (let r = 0; r < rows && m.htop + r < n; r++) { const i = m.htop + r, k = L[i], v = H[k] || [0, 0], y = top + 4 + r * 11, on = i === sel; if (on) { R(ctx, PURPLE[1], X + 3, y - 1, lw - 6, 11); R(ctx, GOLD[3], X + 3, y - 1, 1, 11); }
    read(ctx, v[0] ? cut(statsOf(k).name.replace(/^The /, ''), lw - 38) : '? ? ?', X + 8, y, on ? GOLD[4] : v[0] ? PALE : FAINT); for (let j = 0; j < 3; j++) { const on3 = v[1] & (1 << j), bx = X + lw - 24 + j * 6; R(ctx, INK, bx, y + 2, 5, 5); R(ctx, on3 ? GOLD[4] : DEEP[4], bx + 1, y + 3, 3, 3); if (on3) R(ctx, GOLD[5], bx + 1, y + 3, 2, 1); else R(ctx, DEEP[1], bx + 2, y + 4, 1, 1); } m.hot.push({ x: X, y: y - 1, w: lw, h: 11, hentry: i }); }
  if (m.htop > 0) { grid(ctx, X + (lw >> 1) - 2, top + 1, ['..4..', '.444.', '44444'], GP); m.hot.push({ x: X + (lw >> 1) - 12, y: top - 4, w: 24, h: 14, hscroll: -1 }); }
  if (m.htop + rows < n) { grid(ctx, X + (lw >> 1) - 2, top + h - 5, ['44444', '.444.', '..4..'], GP); m.hot.push({ x: X + (lw >> 1) - 12, y: top + h - 10, w: 24, h: 14, hscroll: 1 }); }
  // its page
  const k = L[sel], q = pageOf(k), st = statsOf(k), v = H[k] || [0, 0], met = v[0] > 0, dx = X + lw + 4, dw = X + Wc - dx, B = bounties(k); panel(ctx, dx, top, dw, h);
  const lines = B.map((t, i) => wrap(sentence(t) + (i === 0 && !(v[1] & 1) ? ' (' + Math.min(v[0], q[1]) + ')' : ''), dw - 32, readW).slice(0, 2)), low = lines.reduce((t, l) => t + l.length * 10 + 2, 0) + 5, ph = Math.max(40, h - low - 8), pw = Math.min(100, dw >> 1), px = dx + 5, py = top + 5, im = huntPic(a);
  R(ctx, INK, px, py, pw, ph); R(ctx, DEEP[4], px + 1, py + 1, pw - 2, ph - 2); R(ctx, DEEP[3], px + 2, py + 2, pw - 4, ph - 4); R(ctx, DEEP[2], px + 2, py + ph - 9, pw - 4, 7); R(ctx, DEEP[4], px + 2, py + ph - 9, pw - 4, 1);   // the plate it is drawn on
  if (im) { const w = Math.min(q[4], pw - 4), hh = Math.min(q[5], ph - 7), sx = q[2] + ((q[4] - w) >> 1), x = px + ((pw - w) >> 1), y = py + (st.fly || hh > ph - 14 ? Math.max(3, (ph - hh) >> 1) : ph - 5 - hh); if (met) ctx.drawImage(im, sx, q[3], w, hh, x, y, w, hh); else ctx.drawImage(shapeOf(im, k, q), (q[4] - w) >> 1, 0, w, hh, x, y, w, hh); }
  let ty = py + 1; const tx = px + pw + 7, tw = dx + dw - 7 - tx; if (met && titleW(st.name) <= tw) { title(ctx, st.name, tx, ty - 2, GOLD[4]); ty += 13; } else for (const l of wrap(met ? st.name : '? ? ?', tw, readW).slice(0, 2)) { read(ctx, l, tx, ty, met ? GOLD[4] : FAINT); ty += 11; } R(ctx, DEEP[4], tx, ty + 1, tw, 1); ty += 6;
  if (met) { text(ctx, 'FELLED ' + v[0], tx, ty, PALE); ty += 10; if (!(v[1] & PAID)) { text(ctx, 'PAYS ' + pays(k) + ' GOLD', tx, ty, GOLD[3]); ty += 10; } const w = soreWords(k); if (w && ty + 20 < py + ph) { text(ctx, 'CANNOT BEAR', tx, ty, DIM); ty += 9; for (const l of wrap(sentence(w), tw, readW)) { if (ty + 9 > py + ph) break; read(ctx, l, tx, ty, PURPLE[4]); ty += 10; } } } else for (const l of wrap('Not yet felled.', tw, readW)) { read(ctx, l, tx, ty, FAINT); ty += 10; }
  let y = top + h - low; lines.forEach((l, i) => { const on = v[1] & (1 << i); R(ctx, INK, px, y, 11, 11); R(ctx, on ? GOLD[3] : DEEP[4], px + 1, y + 1, 9, 9); R(ctx, DEEP[0], px + 2, y + 2, 7, 7); if (on) grid(ctx, px + 2, y + 1, TICK, { o: GOLD[1], a: GOLD[5] }); l.forEach((t, j) => read(ctx, t, px + 16, y + 1 + j * 10, on ? GOLD[4] : PALE)); y += l.length * 10 + 2; });
}

// ---- the notice of a thing found. The world stops; a plate says what he has picked up and what it does, and how to
// see it again (the book's Relics page, which the menu key opens on it). A machine he has worked (MECH: the winch, the
// sluice wheel) says what it did instead.
export function openGot(k, kind = 'relic') { G.got = { k, kind, t: 0, hot: [] }; document.body.classList.add('menu'); taps.length = 0; }
const closeGot = () => { G.got = null; document.body.classList.toggle('menu', !!G.menu); };
const GOT_READ = 24;   // ticks before it can be put away, so a button still held from the pickup does not throw it away unread
export function updateGot() {
  const g = G.got; g.t++; let act = null, tapped = taps.length > 0;
  for (const t of taps) for (const h of g.hot) if (t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h) act = h;
  if (g.t < GOT_READ) return;
  if (g.kind === 'relic' && (pressed.menu || (act && act.book))) { closeGot(); openMenu(RELIC_PAGE, g.k); return; }
  if (pressed.jump || pressed.attack || pressed.dash || pressed.up || pressed.menu || tapped) { closeGot(); sfx('tick'); }
}
function gotArt(g, W, lines, head, name, touch) {
  const H = 50 + lines.length * 10 + (touch ? 34 : 16); const c0 = canvasOf(W, H), c = c0.getContext('2d');
  plate(c, 0, 0, W, H, DEEP[0]);
  // the head: what happened, between two gold points
  { const hw = textW(head); R(c, DEEP[1], 3, 3, W - 6, 13); text(c, head, W >> 1, 6, PURPLE[4], { align: 0.5, shadow: null }); for (const s of [-1, 1]) { const ex = (W >> 1) + s * ((hw >> 1) + 10); grid(c, ex - 2, 7, ['.4.', '4p4', '.2.'], GP); for (let x = ex + s * 5; s > 0 ? x < W - 14 : x > 14; x += s * 2) R(c, GOLD[1], x, 9); } R(c, GOLD[1], 3, 16, W - 6, 1); }
  c.drawImage(slotArt(1), 10, 22); const ic = iconFrame(g.k); if (ic) iconIn(c, ic[0], ic[1], 12, 24, 24, 24);
  const nx = 46, nw = W - nx - 10;
  if (titleW(name) <= nw) title(c, name, nx, 24, GOLD[4]); else text(c, fit(name.toUpperCase(), nw), nx, 26, GOLD[4]);
  R(c, GOLD[1], nx, 37, nw, 1);
  lines.forEach((l, i) => text(c, l, nx, 42 + i * 10, PALE));
  return c0;
}
export function drawGot(ctx) {
  const g = G.got, touch = lastDevice === 'touch', deed = g.kind === 'deed', M = MECH[g.k], info = deed ? { name: M.title, text: M.did } : infoOf(g.k);
  const W = Math.min(G.vw - 24, 320) & ~1;
  if (!g.art || g.art.touch !== touch || g.art.W !== W) { const lines = wrap(info.text, W - 56); g.art = { touch, W, img: gotArt(g, W, lines, deed ? M.done : isCity(g.k) ? 'TAKEN UP' : 'RELIC FOUND', info.name, touch) }; }
  const a = g.art.img, x = (G.vw - W) >> 1, y = Math.max(8, ((G.vh - a.height) >> 1) - 16);
  veil(ctx, 0, 0, G.vw, G.vh, NIGHT, Math.min(8, g.t >> 1));
  wipeDraw(ctx, a, x, y, Math.min(1, g.t / 10)); g.hot = [];
  if (g.t < 10) return;
  const live = g.t >= GOT_READ, fy = y + a.height - (touch ? 30 : 13);
  if (touch) { const ok = 64, bx = x + W - 10 - ok; action(ctx, g, 'OK', bx, fy, { ok: true }, live, ok, 22); if (!deed) { const bw = textW('SEE IT IN THE BOOK') + 18; action(ctx, g, 'SEE IT IN THE BOOK', bx - 10 - bw, fy, { book: true }, live, bw, 22); } }
  else { text(ctx, label('jump') + ': OK', x + W - 12, fy, live ? GOLD[4] : FAINT, { align: 1 }); if (!deed) text(ctx, label('menu') + ': SEE IT IN THE BOOK (RELICS)', x + 12, fy, live ? DIM : FAINT); }
}

// the land a room lies in names the chart: a room or its area may say (Bellmourn, the Wilds, City State of Phobos); the castle is the default
// the land that a column of the map lies in (they lie west to east: Bellmourn, the wood, the city, the castle)
let spans = null; const landAt = (cx) => { if (!spans) { const by = new Map(); for (const r of Object.values(ROOMS)) if (r.mapW) { const l = landOf(r), b = by.get(l) || [1e9, -1e9]; by.set(l, [Math.min(b[0], r.mapX), Math.max(b[1], r.mapX + r.mapW)]); } spans = [...by]; } let best = null, bd = 1e9; for (const [l, [a, b]] of spans) { const d = cx < a ? a - cx : cx >= b ? cx - b + 1 : 0; if (d < bd) { bd = d; best = l; } } return best; };
export const landOf = (r) => (r && (r.land || (r.area && AREA[r.area] && AREA[r.area].land))) || 'Castle Velscour';

// ---- death: the screen closes in as a blood-dark dither, then the castle has its say
export function drawDeath(ctx) {
  const p = G.player; if (!p || !(p.dead > 60)) return;
  // two solid bands close in from above and below; the scene between them stays clean
  const band = Math.min(Math.round(G.vh * 0.17), Math.round((p.dead - 60) * 0.9));
  R(ctx, INK, 0, 0, G.vw, band); R(ctx, INK, 0, G.vh - band, G.vw, band); R(ctx, RED[2], 0, band, G.vw, 1); R(ctx, RED[2], 0, G.vh - band - 1, G.vw, 1);
  if (p.dead <= 110) return;
  const s = 'The Castle Keeps You', w = (titleW(s) + 80) & ~1, a = cached('death', w, 40, (c) => {
    for (let j = 0; j < 30; j++) { const ins = Math.round((Math.abs(j + 0.5 - 15) / 15) * 12); R(c, INK, ins, 10 + j, w - ins * 2, 1); if (j > 0 && j < 29) R(c, RED[0], ins + 2, 10 + j, w - ins * 2 - 4, 1); }
    R(c, RED[3], 16, 13, w - 32, 1); R(c, RED[2], 16, 36, w - 32, 1);
    R(c, INK, w / 2 - 7, 0, 14, 14); R(c, RED[0], w / 2 - 6, 1, 12, 12); grid(c, w / 2 - 5, 1, BELL_S, { 1: RED[2], 2: RED[3], 3: RED[4], 4: RED[5], 5: MOON });
    title(c, s, w / 2, 19, RED[4], { align: 0.5 });
  });
  wipeDraw(ctx, a, Math.round(G.vw / 2 - w / 2), Math.round(G.vh / 2) - 30, clamp((p.dead - 110) / 16, 0, 1));
  if (p.dead > 150 && (G.tick >> 4) & 1) {
    const action = G.practice ? 'RISE AGAIN' : G.save.heart ? 'RETURN TO THE WEEPING SUN' : 'RETURN TO THE START';
    text(ctx, (lastDevice === 'touch' ? 'TAP ' : 'PRESS ') + label('jump') + ' TO ' + action, G.vw / 2, Math.round(G.vh / 2) + 16, MOON, { align: 0.5 });
  }
}

// ---- touch controls: a D-pad and small round keys, see-through (as much as the player asks: touchUI.alpha; the one
// place this HUD is blended), in the HUD's iron with each key's own colour on its rim. Pressed, a key lights and comes
// up to full strength.
const ACCENT = { jump: BLUE, attack: RED, attack2: RED, dash: PURPLE, menu: GOLD, spell: BLUE, potion: RED };
const tone = (A, i) => A[Math.min(i, A.length - 1)];
const keyBody = (a, r, on) => cached('tk' + a + r + on, r * 2 + 3, r * 2 + 3, (c) => {
  const m = r + 1, A = ACCENT[a];
  disc(c, INK, m, m, r + 1); disc(c, on ? tone(A, 3) : A[2], m, m, r);
  c.save(); c.beginPath(); c.rect(0, 0, m * 2 + 1, m); c.clip(); disc(c, on ? tone(A, 5) : A[3], m, m, r); c.restore();   // the rim, lit from above
  disc(c, INK, m, m, r - 2); disc(c, on ? A[1] : IRON[1], m, m, r - 3);
  c.save(); c.beginPath(); c.rect(0, 0, m * 2 + 1, m - (r >> 1)); c.clip(); disc(c, on ? A[2] : IRON[2], m, m, r - 3); c.restore();
});
// the pad: a cross of iron in a gold rim, an arrow on each arm; the arms held are lit (mask: 1 up, 2 right, 4 down, 8 left)
const padArt = (rad, arm, mask) => cached('tpad' + rad + '|' + arm + '|' + mask, rad * 2 + 3, rad * 2 + 3, (c) => {
  const D = rad * 2 + 1, o = 1, c0 = rad - arm, aw = arm * 2 + 1;
  const plus = (col, i) => { c.fillStyle = col; c.fillRect(o + i, o + c0 + i, D - 2 * i, aw - 2 * i); c.fillRect(o + c0 + i, o + i, aw - 2 * i, D - 2 * i); };
  plus(INK, -1); plus(GOLD[2], 0);
  c.fillStyle = GOLD[4]; c.fillRect(o + c0, o, aw, 1); c.fillRect(o, o + c0, c0 + 1, 1); c.fillRect(o + c0 + aw - 1, o + c0, c0 + 1, 1); c.fillRect(o, o + c0, 1, aw); c.fillRect(o + c0, o, 1, c0 + 1); c.fillRect(o + c0, o + c0 + aw - 1, 1, c0 + 1);   // lit from the upper left
  c.fillStyle = GOLD[1]; c.fillRect(o + c0, o + D - 1, aw, 1); c.fillRect(o + D - 1, o + c0, 1, aw); c.fillRect(o, o + c0 + aw - 1, c0 + 1, 1); c.fillRect(o + c0 + aw - 1, o + c0 + aw - 1, 1, c0 + 1); c.fillRect(o + c0 + aw - 1, o, 1, c0 + 1); c.fillRect(o + c0 + aw - 1, o + c0 + aw - 1, c0 + 1, 1);
  plus(INK, 2); plus(IRON[1], 3);
  const L = c0 - 3, lit = [[1, o + c0 + 3, o + 3, aw - 6, L], [2, o + c0 + aw, o + c0 + 3, L, aw - 6], [4, o + c0 + 3, o + c0 + aw, aw - 6, L], [8, o + 3, o + c0 + 3, L, aw - 6]];
  for (const [bit, x, y, w, h] of lit) if (mask & bit) R(c, IRON[3], x, y, w, h);
  disc(c, IRON[0], o + rad, o + rad, Math.max(2, arm >> 1)); disc(c, IRON[2], o + rad, o + rad, Math.max(1, (arm >> 1) - 2));
  const th = Math.max(3, Math.round(arm * 0.42)), mid = Math.round(3 + L / 2);   // the arrows, half way along each arm
  for (let j = 0; j < th; j++) {
    const w = 2 * j + 1, n = mid - (th >> 1) + j;
    R(c, mask & 1 ? MOON : GOLD[3], o + rad - j, o + n, w, 1); R(c, mask & 4 ? MOON : GOLD[3], o + rad - j, o + D - 1 - n, w, 1);
    R(c, mask & 8 ? MOON : GOLD[3], o + n, o + rad - j, 1, w); R(c, mask & 2 ? MOON : GOLD[3], o + D - 1 - n, o + rad - j, 1, w);
  }
});
const KEY_NAME = { jump: 'J', attack: 'A1', attack2: 'A2', dash: 'D', spell: 'S', menu: 'M' };
// how a control is drawn: its body at the player's strength, its letter a little stronger so it reads over any wall;
// a key with nothing behind it (no second weapon, no spell) is fainter still
function drawKey(ctx, a, b, on, k) {
  const al = touchUI.alpha * k, s = G.save;
  ctx.globalAlpha = on ? Math.min(1, al + 0.35) : al; ctx.drawImage(keyBody(a, b.r, on ? 1 : 0), b.cx - b.r - 1, b.cy - b.r - 1);
  ctx.globalAlpha = on ? 1 : Math.min(1, al + 0.3);
  if (a !== 'potion') { const w = textW(KEY_NAME[a]); text(ctx, KEY_NAME[a], b.cx + 1 - ((w + 1) >> 1), b.cy - 3 + (on ? 1 : 0), on ? MOON : PALE); return; }
  // the flask: the draught itself, and how many are left on a tab at its foot. Empty, it is put out; while a swallow
  // goes down it fills again from the foot
  const n = String(s.vials), ix = b.cx - 4, iy = b.cy - 7 + (on ? 1 : 0), wait = sipWait();
  iconIn(ctx, 'props', 'vial', ix, iy, 9, 10);
  if (!s.vials) veil(ctx, ix, iy, 9, 10, IRON[1], 8); else if (wait > 0) veil(ctx, ix, iy, 9, Math.ceil(10 * wait), IRON[1], 10);
  const tw = textW(n), tx = b.cx + 1 - ((tw + 1) >> 1), ty = b.cy + Math.max(3, b.r - 7);
  R(ctx, INK, tx - 2, ty - 1, tw + 4, 9); text(ctx, n, tx, ty, s.vials ? MOON : FAINT, { shadow: null });
}
export function drawTouch(ctx) {
  const T = touchUI; if (T.edit) { drawTouchEdit(ctx); return; }
  if (!touchActive()) return; T.live = true; drawControls(ctx, 1);
}
function drawControls(ctx, k) {
  const T = touchUI, P = T.dpad, d = P.dirs, s = G.save, mask = (d.up ? 1 : 0) | (d.right ? 2 : 0) | (d.down ? 4 : 0) | (d.left ? 8 : 0);
  ctx.save();
  ctx.globalAlpha = P.on ? Math.min(1, T.alpha * k + 0.2) : T.alpha * k; ctx.drawImage(padArt(P.r, P.arm, mask), P.cx - P.r - 1, P.cy - P.r - 1);
  for (const a of TOUCH_KEYS) drawKey(ctx, a, T.btn[a], T.down(a) && !T.edit, k * ((a === 'attack2' && !s.equip2) || (a === 'spell' && !s.eq.spell) || (a === 'potion' && !s.vials) ? 0.55 : 1));
  ctx.restore();
}
// ---- the layout editor, opened from the book's Controls page: every control stands where it is and may be carried
// off with a finger (or the mouse); a plate of keys sets how see-through and how big they are, puts them all back,
// and keeps or throws away what was done. The game waits behind it.
const STEP = { a: 0.1, s: 0.1 };
export function openTouchEdit() { setMenu(null); touchUI.edit = { sel: null, drag: null, hot: [], acts: [], was: touchCfg(), t: 0 }; clearInput(); sfx('ok'); }
function closeTouchEdit(keep) {
  const E = touchUI.edit; if (!E) return; if (keep) saveTouch(); else setTouchCfg(E.was);
  touchUI.edit = null; clearInput(); openMenu(CONTROLS_PAGE); sfx(keep ? 'ok' : 'tick');
}
// a change of strength or size, from the editor or the book (saved at once from the book; the editor saves on SAVE)
function nudge(k, d) {
  const T = touchUI, was = k === 'a' ? T.alpha : T.size, [lo, hi] = k === 'a' ? TOUCH_ALPHA : TOUCH_SIZE, v = Math.round(clamp(was + d * STEP[k], lo, hi) * 100) / 100;
  if (v === was) { sfx('deny'); return false; }
  const c = touchCfg(); c[k === 'a' ? 'alpha' : 'size'] = v; setTouchCfg(c); sfx('tick'); return true;
}
export function updateTouchEdit() {
  const E = touchUI.edit; E.t++;
  for (const a of E.acts.splice(0)) {
    if (a === 'save') return closeTouchEdit(true); if (a === 'cancel') return closeTouchEdit(false);
    if (a === 'reset') { setTouchCfg(null); E.sel = null; sfx('ok'); } else nudge(a[0], a[1] === '+' ? 1 : -1);
  }
  if (pressed.menu || pressed.jump) closeTouchEdit(true); else if (pressed.dash) closeTouchEdit(false);   // on a keyboard or a pad
}
const pct = (v) => Math.round(v * 100) + '%';
function drawTouchEdit(ctx) {
  const T = touchUI, E = T.edit, safe = G.safe || NOSAFE, blink = (G.tick >> 3) & 1;
  T.live = false; drawControls(ctx, 1);
  // each control in gold corners, the one in hand bright
  const CORNER = ['ooooo', 'o333o', 'o3ooo', 'o3o..', 'ooo..'];
  for (const k of ['dpad', ...TOUCH_KEYS]) {
    const c = k === 'dpad' ? T.dpad : T.btn[k], on = E.sel === k, col = on ? (blink || E.drag ? GOLD[5] : GOLD[4]) : GOLD[2], x0 = c.x - 4, y0 = c.y - 4, x1 = c.x + c.w - 1, y1 = c.y + c.h - 1;
    for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) grid(ctx, fx ? x1 : x0, fy ? y1 : y0, CORNER, { o: INK, 3: col }, !!fx, !!fy);
  }
  // the plate: where the controls are not (the middle of the screen, else its head, else its foot)
  const SW = (name) => textW(name) + 6 + 18 + 30 + 18, pw = 10 + SW('OPACITY') + 16 + SW('SIZE') + 10, ph = 70, px = Math.round((G.vw - pw) / 2);
  const boxes = ['dpad', ...TOUCH_KEYS].map((k) => (k === 'dpad' ? T.dpad : T.btn[k]));
  const free = (y) => !boxes.some((c) => c.x - 4 < px + pw && c.x + c.w + 4 > px && c.y - 4 < y + ph && c.y + c.h + 4 > y);
  const ys = [Math.round((G.vh - ph) / 2), safe.t + 40, G.vh - safe.b - ph - 6], py = ys.find(free) ?? ys[0];
  ctx.drawImage(cached('tedit' + pw + 'x' + ph, pw, ph, (c) => { plate(c, 0, 0, pw, ph, DEEP[0]); }), px, py);
  E.hot = [];
  text(ctx, E.drag ? 'LET GO WHERE IT SHOULD STAND' : 'DRAG A CONTROL TO MOVE IT', px + pw / 2, py + 8, GOLD[4], { align: 0.5 });
  // a setting: its name, then less, how much, more
  const step = (k, name, v, x, y) => {
    text(ctx, name, x, y + 4, DIM); const vx = x + textW(name) + 6;
    action(ctx, E, '-', vx, y, { act: k + '-' }, true, 18); text(ctx, v, vx + 18 + 15, y + 4, MOON, { align: 0.5 }); action(ctx, E, '+', vx + 48, y, { act: k + '+' }, true, 18);
    return x + SW(name);
  };
  step('s', 'SIZE', pct(T.size), step('a', 'OPACITY', pct(T.alpha), px + 10, py + 22) + 16, py + 22);
  let bx = px + 10; const by = py + 47;
  bx += action(ctx, E, 'RESET', bx, by, { act: 'reset' }, !isDefaultTouch()) + 8; action(ctx, E, 'CANCEL', bx, by, { act: 'cancel' });
  const sw = textW('SAVE') + 28; action(ctx, E, 'SAVE', px + pw - 10 - sw, by, { act: 'save' }, true, sw);
}

// ---- the librarian's desk: a second book, with BUY and SELL for its pages
const SHOP_TABS = ['Buy', 'Sell'];
const SAY = {
  hello: ['BOOKS, DRAUGHTS, THE ODD RING.', 'I BUY WHAT THE DEAD DROP.', 'MIND THE CANDLES. WHAT DO YOU NEED?', 'LORD STRAKER. WHAT WILL IT BE?'],
  bought: ['A FAIR TRADE.', 'IT WAS GATHERING DUST.', 'USE IT WELL.'],
  sold: ['IT GOES ON THE SHELF.', 'I WILL FIND IT A READER.', 'SHOULD YOU WANT IT BACK, IT IS HERE.'],
  poor: ['NOT ENOUGH GOLD. I DO NOT LEND.'], full: ['YOU CANNOT CARRY MORE THAN ' + MAX_DRAUGHTS + '.'], inhand: ['UNEQUIP THAT WEAPON FIRST.'],
  empty: ['YOU HAVE NOTHING I WANT.'], bare: ['THE SHELVES ARE BARE FOR YOU.'],
};
const say = (k, who = G.shop && G.shop.who) => { const V = VENDORS[who], a = (V && V.say[k]) || SAY[k]; return a[G.tick % a.length]; };
const shopList = (m) => (m.tab ? toSell() : forSale(m.who));
// who keeps the stall: a Bellmourn trader, or the librarian; a bust of them, cut from their standing frame (never scaled)
const keeper = (who) => VENDORS[who] || { name: 'Master Aldric Pell', title: 'Keeper of the Long Library', he: 'HE' };   // the librarian these forty years (src/lore.js)
function bust(ctx, who, x, y, h) {
  const [at, fr] = VENDORS[who] ? (who === 'homunculus' ? ['folk_smith', 'homunculus_wait_0'] : ['folk_town', who + '_idle_0']) : ['npc', 'librarian_0'];
  if (!need(at)) return; const A = ART.atlases[at], f = A && A.frames[fr]; if (!f) return;
  const hh = Math.min(f.h, h), lx = VENDORS[who] ? Math.max(0, f.ox - 11) : 0; ctx.drawImage(A.img, f.x, f.y, f.w, hh, x - lx, y, f.w, hh);   // his face in the middle: a robe's train goes off the edge
}
const nameOf = (id) => (id === 'draught' ? DRAUGHT.name : ITEM(id).name);
export function openShop(who) { G.shop = { who, tab: 0, sel: 0, top: 0, hot: [], sure: null, say: say('hello', who), t: 0 }; taps.length = 0; sfx('ok'); }
export function updateShop() {
  const m = G.shop; m.t++; if (m.t < 6) return;                 // the press that opened the desk is not a choice
  let act = null; for (const t of taps) for (const h of m.hot) if (t.x >= h.x && t.x < h.x + h.w && t.y >= h.y && t.y < h.y + h.h) act = h;
  if (pressed.menu || pressed.dash || (act && act.close)) { G.shop = null; storeSave(); sfx('tick'); return; }
  const turn = (tab) => { if (tab === m.tab) return; m.tab = tab; m.sel = 0; m.top = 0; m.sure = null; m.say = shopList(m).length ? m.say : say(tab ? 'empty' : 'bare'); sfx('tick'); };
  if (act && act.tab !== undefined) turn(act.tab); else if (pressed.left || pressed.pageL) turn(0); else if (pressed.right || pressed.pageR) turn(1);
  let list = shopList(m);
  const deal = () => {
    const id = list[m.sel]; if (!id) { sfx('deny'); return; }
    if (!m.tab) { const r = buy(id); if (r === 'ok') { sfx(id === 'draught' ? 'vial' : 'purchase'); m.say = say('bought'); } else { sfx('deny'); m.say = say(r === 'full' ? 'full' : 'poor'); } return; }
    if (m.sure !== id) { m.sure = id; sfx('tick'); m.say = sellPrice(id) + ' GOLD FOR THAT. SAY YES AND IT IS MINE.'; return; }
    const r = sell(id); m.sure = null; if (r === 'ok') { sfx('purchase'); m.say = say('sold'); } else { sfx('deny'); m.say = say(r === 'inhand' ? 'inhand' : 'empty'); }
  };
  if (act && act.item !== undefined) { if (act.item === m.sel) deal(); else { m.sel = act.item; m.sure = null; sfx('tick'); } }
  else if (act && act.deal) deal();
  else if (pressed.jump || pressed.attack) deal();
  else if (pressed.down && m.sel < list.length - 1) { m.sel++; m.sure = null; sfx('tick'); }
  else if (pressed.up && m.sel > 0) { m.sel--; m.sure = null; sfx('tick'); }
  list = shopList(m); m.sel = clamp(m.sel, 0, Math.max(0, list.length - 1));
}
export function drawShop(ctx) {
  const m = G.shop, s = G.save, safe = G.safe || NOSAFE, touch = lastDevice === 'touch', list = shopList(m);
  const W = Math.min(G.vw - 8 - safe.l - safe.r, 428) & ~1, H = Math.min(G.vh - 8 - safe.t - safe.b, 206), x = safe.l + ((G.vw - safe.l - safe.r - W) >> 1), y = safe.t + ((G.vh - safe.t - safe.b - H) >> 1);
  veil(ctx, 0, 0, G.vw, G.vh, NIGHT, 12); ctx.drawImage(bookArt(W, H), x, y); m.hot = [];
  let tx = x + 30;
  SHOP_TABS.forEach((p, i) => { const on = i === m.tab, w = titleW(p); title(ctx, p, tx, y + 14, on ? GOLD[4] : FAINT); if (on) { R(ctx, GOLD[4], tx - 3, y + 31, w + 6, 1); grid(ctx, tx + (w >> 1) - 2, y + 29, ['..5..', '.545.', '54p45', '.424.', '..2..'], GP); grid(ctx, tx - 9, y + 17, ['.4.', '4p4', '.2.'], GP); } m.hot.push({ x: tx - 12, y: y + 4, w: w + 24, h: 30, tab: i }); tx += w + 24; });
  // his gold, and the way out
  const gx = x + W - (touch ? 46 : textW(label('menu') + ' LEAVE') + 24), gs = String(s.gold);
  if (touch) { ctx.drawImage(cached('close', 21, 17, (c) => { oct(c, INK, 0, 0, 21, 17, 3); oct(c, GOLD[3], 0, 0, 21, 17, 3, 1); oct(c, RED[1], 0, 0, 21, 17, 3, 2); R(c, RED[2], 4, 2, 13, 1); text(c, '×', 8, 5, MOON); }), x + W - 36, y + 12); m.hot.push({ x: x + W - 46, y, w: 46, h: 34, close: true }); }
  else text(ctx, label('menu') + ' LEAVE', x + W - 16, y + 17, FAINT, { align: 1 });
  text(ctx, gs, gx, y + 17, GOLD[4], { align: 1 }); iconIn(ctx, 'props', 'coin_0', gx - textW(gs) - 12, y + 15, 9, 10);
  const X = x + 14, Y = y + 38, Wc = W - 28, Hc = H - 38 - 13 - (touch ? 0 : 10);
  if (!touch) text(ctx, '← → BUY OR SELL    ↑ ↓ CHOOSE    ' + label('jump') + (m.tab ? ': SELL' : ': BUY'), x + W / 2, y + H - 21, FAINT, { align: 0.5 });
  // the shelf (or his pack) on the left
  const lw = clamp(Math.round(Wc * 0.52), 150, 210), rh = 19, rowsV = Math.max(3, Math.floor((Hc - 6) / rh));
  if (m.sel < m.top) m.top = m.sel; if (m.sel >= m.top + rowsV) m.top = m.sel - rowsV + 1; m.top = clamp(m.top, 0, Math.max(0, list.length - rowsV));
  panel(ctx, X, Y, lw, Hc);
  if (!list.length) text(ctx, m.tab ? 'NOTHING TO SELL' : 'NOTHING FOR YOU HERE', X + lw / 2, Y + Hc / 2 - 4, FAINT, { align: 0.5 });
  for (let k = 0; k < rowsV; k++) { const i = m.top + k, id = list[i]; if (!id) break; const ry = Y + 3 + k * rh, on = i === m.sel, price = m.tab ? sellPrice(id) : buyPrice(id), can = m.tab || s.gold >= price;
    if (on) { R(ctx, PURPLE[1], X + 2, ry, lw - 4, rh - 1); R(ctx, GOLD[4], X + 2, ry, 1, rh - 1); }
    ctx.drawImage(tinySlot(), X + 5, ry); if (id === 'draught') iconIn(ctx, 'props', 'vial', X + 6, ry + 1, 16, 16); else { const [at, fr] = iconOf(id); iconIn(ctx, at, fr, X + 6, ry + 1, 16, 16); }
    const ps = String(price), pw2 = textW(ps) + 12, nm = id === 'draught' && m.tab ? nameOf(id) + ' ×' + s.vials : nameOf(id);
    text(ctx, fit(nm, lw - 34 - pw2), X + 27, ry + 5, on ? GOLD[4] : PALE);
    if (m.tab && isWorn(id)) grid(ctx, X + 15, ry - 2, PENNANT, GP);
    text(ctx, ps, X + lw - 7, ry + 5, can ? GOLD[4] : RED[4], { align: 1 }); iconIn(ctx, 'props', 'coin_0', X + lw - 9 - textW(ps) - 9, ry + 4, 9, 10);
    m.hot.push({ x: X, y: ry, w: lw, h: rh, item: i }); }
  if (m.top > 0) grid(ctx, X + lw - 10, Y - 2, ['..4..', '.444.', '44444'], GP); if (m.top + rowsV < list.length) grid(ctx, X + lw - 10, Y + Hc - 3, ['44444', '.444.', '..4..'], GP);
  // on the right: what it is, then the desk: the price, the deal, and what he says
  const dx = X + lw + 6, dw = X + Wc - dx, dh = 49, id = list[m.sel], kp = keeper(m.who);
  panel(ctx, dx, Y, dw, Hc - dh - 4); panel(ctx, dx, Y + Hc - dh, dw, dh);
  { ctx.save(); ctx.beginPath(); ctx.rect(dx + 2, Y + Hc - dh + 2, 34, dh - 4); ctx.clip(); bust(ctx, m.who, dx + 3, Y + Hc - dh + 3, dh - 6); ctx.restore(); }
  const nmx = x + W / 2 + 10; text(ctx, fit(kp.name.toUpperCase(), 150), nmx, y + 11, GOLD[4], { align: 0.5 }); text(ctx, fit(kp.title.toUpperCase(), 150), nmx, y + 21, DIM, { align: 0.5 });
  const px = dx + 7, pw = dw - 14;
  if (id === 'draught') { text(ctx, DRAUGHT.name, px, Y + 6, GOLD[4]); R(ctx, GOLD[1], px, Y + 15, pw, 1); text(ctx, '+' + DRAUGHT.of(G.save) + ' LIFE', px, Y + 18, BLUE[4]); text(ctx, 'YOU CARRY ' + s.vials + ' OF ' + MAX_DRAUGHTS, px + textW('+' + DRAUGHT.of(G.save) + ' LIFE') + 8, Y + 18, MOON); let ly = Y + 30; for (const l of wrap('Distilled under the chapel. One swallow closes a wound.', pw, readW)) { read(ctx, l, px, ly, PALE); ly += 10; } }
  else if (id) describe(ctx, id, px, Y + 6, pw, Y + Hc - dh - 8, s.equip);
  const by = Y + Hc - dh + 5;
  if (id) { const price = m.tab ? sellPrice(id) : buyPrice(id), can = m.tab || s.gold >= price, verb = m.tab ? (m.sure === id ? 'YES, SELL' : 'SELL') : 'BUY';
    text(ctx, (m.tab ? kp.he + ' OFFERS ' : 'PRICE ') + price, px + 32, by + 4, can ? GOLD[4] : RED[4]);
    if (touch) action(ctx, m, verb, px + pw - textW(verb) - 14, by, { deal: true }, can); else text(ctx, label('jump') + ': ' + verb, px + pw, by + 4, can ? GOLD[4] : FAINT, { align: 1 }); }
  wrap('"' + sentence(m.say) + '"', pw - 32, readW).slice(0, 2).forEach((l, i) => read(ctx, l, px + 32, by + 17 + i * 10, PALE));
}
