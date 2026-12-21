// The scarves' review sheets, drawn with the game's own painter (src/scarf.js) on tails hung by the game's own chain,
// no browser:   node tools/outfit_sheets.mjs <out dir> scarves <checkout of the old revision>
//   scarves_compare_*   every scarf made before, OLD beside NEW, on him (standing, running) over the Grand Entrance;
//                       scarves_compare_lib_* a third of them over the Library
//   scarves_new_*       the second forging, in tier order
//   scarves_flat_*      every scarf's near tail laid out straight at 4x and 8x beside its icon
//   scarves_motion_*    chosen scarves standing, running, falling and thrown over on a turn, facing right and left
//   scarves_living_*    every living look through its phases
//   scarves_sets_*      each set's scarves in tier order
//   scarves_own         his own purple scarf, OLD against NEW, with the count of pixels that differ (it must be 0)
//   scarves_list.txt    which cell is which
// Every sheet is written at 1x and at 4x. It also gives the ensemble sheets wrapOf() and drawTails().
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { load, put, backdrop, num, save, Img, C, HERE } from './_lib.mjs';

const NEW = await import(pathToFileURL(path.join(HERE, 'src/scarf.js')).href);
const { chain, settleScarf, kick, SWING, TAIL_A, TAIL_B } = NEW;
const isOld = (R) => !fs.existsSync(path.join(R.root, 'src/scarf.js'));

// ---------------------------------------------------------------- a target the painters can draw on
const COLS = new Map(), col = (h) => { let c = COLS.get(h); if (c === undefined) { c = C(h); COLS.set(h, c); } return c; };
export const target = (img) => ({ fillStyle: '#000000', fillRect(x, y, w, h) { img.rect(x, y, w, h, col(this.fillStyle)); } });

// ---------------------------------------------------------------- the tails, hung by the game's chain in a pose
// -> { a, b (the near and far tails' nodes about his feet at 0, 0), face }
const frameAt = (an, t) => { const n = an.frames.length, d = (i) => (Array.isArray(an.dur) ? an.dur[i] : an.dur); let total = 0; for (let i = 0; i < n; i++) total += d(i); let u = an.loop === false ? Math.min(t, total - 1) : t % total; for (let i = 0; i < n; i++) { if (u < d(i)) return i; u -= d(i); } return n - 1; };
const gust = (t) => 0.9 + 0.5 * Math.sin(t * 0.013) + 0.3 * Math.sin(t * 0.031 + 1);
const SIMS = new Map();
export function tails(R, pose, flip = false, tick = 40) {
  const key = R.root + '|' + pose + '|' + flip + '|' + tick; let s = SIMS.get(key); if (s) return s;
  const face = flip ? -1 : 1, A = R.anims, p = { x: 0, y: 0, vx: 0, vy: 0, face, swingT: 0, onGround: true, scarf: TAIL_A.map(() => ({ x: 0, y: 0, px: 0, py: 0 })), scarf2: TAIL_B.map(() => ({ x: 0, y: 0, px: 0, py: 0 })) };
  const step = (sc, t) => { const ax = p.x + p.kx, ay = p.y + sc[1], wind = [-p.face * gust(t) - p.vx * 1.3, -p.vy * 0.5]; chain(p.scarf, p, ax, ay, sc[0], wind, t, 0); chain(p.scarf2, p, ax - p.face, ay + 2, sc[0] - 1, wind, t, 2.1); if (p.swingT > 0) p.swingT--; };
  const hang = (sc) => { p.kx = sc[0] * p.face; settleScarf(p, p.x + p.kx, p.y + sc[1], sc[0]); };
  let turned = null;
  if (pose === 'idle' || pose.startsWith('turn')) {
    const sc = A.idle.sc[0]; hang(sc); const n = 150 + (tick % 90); for (let t = 0; t < n; t++) step(sc, t);
    if (pose.startsWith('turn')) {   // he turns round: the tails are thrown over (src/player.js turnScarf), the knot carried behind his neck
      const k = +pose.slice(4) || 6; p.face = -face; p.swingT = SWING; kick(p, -p.face * 3.8, -0.3);
      for (let t = 0; t < k; t++) { const kt = sc[0] * p.face; p.kx = Math.abs(kt - p.kx) <= 3 ? kt : p.kx + Math.max(-2.5, Math.min(2.5, kt - p.kx)); step(sc, n + t); }
      turned = p.face;
    }
  } else if (pose === 'run') {
    const an = A.run, i3 = an.frames.indexOf('run_3'); hang(an.sc[i3]); p.vx = 2 * face; let t = 0;
    for (; t < 400; t++) { const fi = frameAt(an, t); if (t > 150 + (tick % 40) && fi === i3) break; p.x += p.vx; p.kx = an.sc[fi][0] * p.face; step(an.sc[fi], t); }
  } else if (pose === 'fall') {
    const an = A.fall, i1 = Math.max(0, an.frames.indexOf('fall_1')), sj = (A.jump || A.fall).sc[0]; hang(sj); p.onGround = false;
    for (let t = 0; t < 46; t++) { p.vy = Math.min(6.4, p.vy + 0.215); p.y += p.vy; p.kx = an.sc[i1][0] * p.face; step(an.sc[i1], t + (tick % 7)); }
  } else throw new Error('no such pose ' + pose);
  const off = (nodes) => nodes.map((q) => ({ x: q.x - p.x, y: q.y - p.y }));
  s = { a: off(p.scarf), b: off(p.scarf2), face: turned ?? face }; SIMS.set(key, s); return s;
}
export const POSE_FRAME = { idle: 'idle_0', run: 'run_3', fall: 'fall_1' };

// ---------------------------------------------------------------- the OLD painter (src/player.js as it was before the
// scarves were redone, kept to the letter so the sheets can show what a scarf used to look like; the tick is passed in)
const OLD_SCARF = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'], OLD_INK = '#140d1f';
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function oldScarfPx(L, S, A, d, D, j, w, lit, front, back, tick) {
  let R = S;
  switch (L.pattern) {
    case 'stripes': if (((d >> 1) & 3) === 0) R = A; break;
    case 'chevrons': if ((((d + Math.abs(2 * j - (w - 1))) >> 1) & 3) === 0) R = A; break;
    case 'checks': if (((d >> 1) + (j >> 1)) & 1) R = A; break;
    case 'ombre': if (BAY[(j & 3) | ((d & 3) << 2)] < (d / D) * 22 - 3) R = A; break;
    case 'embroidery': if ((d >= 8 && d < 11) || (D - d >= 6 && D - d < 9)) return (d + j) & 1 ? A[4] : A[2]; break;
    case 'dotted': if ((j === 0 || j === w - 1) && d % 3 === 0) return A[3]; break;
    case 'knotted': if ((j === 0 || j === w - 1) && d % 5 === 0) return A[1]; break;
    case 'fringe': if (D - d < 4) { if (j & 1) return null; R = A; } break;
  }
  switch (L.texture) {
    case 'silk': if (lit && !back && (d + (tick >> 2)) % 18 < 2) return S[4]; break;
    case 'frayed': if (D - d < 6 && (j + d) % 3 === 0) return null; break;
    case 'beaded': if ((front || back) && d % 4 === 2) return A[4]; break;
    case 'runes': if (!front && !back && d % 9 === 4 && ((tick >> 4) + ((d / 9) | 0)) % 3) return A[4]; break;
  }
  return front ? R[lit ? 3 : 1] : back ? R[lit ? 1 : 0] : R[lit ? 2 : 1];
}
function oldDrawScarf(ctx, nodes, widths, cx, cy, face, S, A, L, tick) {
  const n = nodes.length, plain = L.pattern === 'plain' && L.texture === 'wool'; let D = 0, d = 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < n; i++) {
    const a = nodes[i], b = nodes[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const c = i > 0 ? (a.x - nodes[i - 1].x) * dy - (a.y - nodes[i - 1].y) * dx : 0, lit = c * face <= 0.6, last = i === n - 2;
    for (let k = 0; k < len; k++) {
      const t = k / len, x = Math.round(a.x + dx * t - cx), y = Math.round(a.y + dy * t - cy), w = Math.round(widths[i] + (widths[i + 1] - widths[i]) * t), h = w >> 1, fork = last && k >= len - 2 && w >= 3;
      if (pass === 0) { D++; ctx.fillStyle = OLD_INK; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); continue; }
      d++;
      if (!plain) {
        for (let jj = 0; jj < w; jj++) {
          const front = steep ? (face > 0 ? jj === w - 1 : jj === 0) : jj === 0, back = steep ? (face > 0 ? jj === 0 : jj === w - 1) : jj === w - 1;
          const col = fork && jj === w >> 1 ? OLD_INK : oldScarfPx(L, S, A, d, D, steep ? (face > 0 ? w - 1 - jj : jj) : jj, w, lit, front, back, tick); if (!col) continue;
          ctx.fillStyle = col; if (steep) ctx.fillRect(x - h + jj, y, 1, 1); else ctx.fillRect(x, y - h + jj, 1, 1);
        }
        continue;
      }
      const body = S[lit ? 2 : 1], crest = S[lit ? 3 : 1], under = S[lit ? 1 : 0];
      if (steep) { const front = face > 0 ? x - h + w - 1 : x - h, back = face > 0 ? x - h : x - h + w - 1; ctx.fillStyle = body; ctx.fillRect(x - h, y, w, 1); ctx.fillStyle = crest; ctx.fillRect(front, y, 1, 1); ctx.fillStyle = under; ctx.fillRect(back, y, 1, 1); if (fork) { ctx.fillStyle = OLD_INK; ctx.fillRect(x - h + (w >> 1), y, 1, 1); } }
      else { ctx.fillStyle = body; ctx.fillRect(x, y - h, 1, w); ctx.fillStyle = crest; ctx.fillRect(x, y - h, 1, 1); ctx.fillStyle = under; ctx.fillRect(x, y - h + w - 1, 1, 1); if (fork) { ctx.fillStyle = OLD_INK; ctx.fillRect(x, y - h + (w >> 1), 1, 1); } }
    }
  }
}
const OLD_LOOKS = new Map();
function oldLook(R, id) {
  const key = R.root + '|' + id; let L = OLD_LOOKS.get(key); if (L) return L;
  const it = id ? R.gear.ITEM(id) : null, q = it && it.look, own = !q || (q.dye === 'purple' && q.pattern === 'plain' && q.texture === 'wool'), look = own ? null : q;
  const rampOf = (k) => { const [g, m] = R.kit.DYES[k] || R.kit.DYES.purple, Rr = R.art.palette[g][m] || OLD_SCARF; return Rr.length === 5 ? Rr : [0, 1, 2, 3, 4].map((n) => Rr[Math.round((n * (Rr.length - 1)) / 4)]); };
  const S = look ? rampOf(look.dye) : OLD_SCARF, A = look ? rampOf(look.alt) : OLD_SCARF;
  L = { key: look ? id : 'purple', S, A, S2: [S[0], S[0], S[1], S[2], S[3]], A2: [A[0], A[0], A[1], A[2], A[3]], pattern: look ? look.pattern : 'plain', texture: look ? look.texture : 'wool' };
  OLD_LOOKS.set(key, L); return L;
}

// ---------------------------------------------------------------- what the ensemble sheets ask for
const NEW_LOOKS = new Map();
export function lookOf(R, id) { const key = R.root + '|' + id; let L = NEW_LOOKS.get(key); if (!L) { L = NEW.scarfLookOf(id, id ? R.gear.ITEM(id) : null, R.art.palette); NEW_LOOKS.set(key, L); } return L; }
// the five colours of the scarf wound at his neck (dark to light) for scarf `id`, or null for his own purple
export function wrapOf(R, id) { if (isOld(R)) { const L = oldLook(R, id); return L.key === 'purple' ? null : L.S; } const L = lookOf(R, id); return L.own ? null : L.wrap; }
// both tails of scarf `id` (null: his own) in a pose ('idle' | 'run' | 'fall', and 'turn<ticks>' for the sheets here), his
// feet at (x, y): draw them FIRST, then blit the dressed frame over them, as the game does
export function drawTails(img, R, id, pose, x, y, flip = false, tick = 40) {
  const s = tails(R, pose, flip, tick), ctx = target(img);
  if (isOld(R)) { const L = oldLook(R, id); oldDrawScarf(ctx, s.b, TAIL_B, -x, -y, s.face, L.S2, L.A2, L, tick); oldDrawScarf(ctx, s.a, TAIL_A, -x, -y, s.face, L.S, L.A, L, tick); return; }
  const L = lookOf(R, id); NEW.drawTail(ctx, s.b, -x, -y, s.face, L, 1, tick); NEW.drawTail(ctx, s.a, -x, -y, s.face, L, 0, tick);
}
// him in a pose wearing scarf `id` (and, for the ensembles, a coat and boots look): tails first, the figure over them
export function wear(img, R, id, pose, x, y, { flip = false, tick = 40, CL = null, BL = null } = {}) {
  drawTails(img, R, id, pose, x, y, flip, tick);
  const turn = pose.startsWith('turn'), s = turn ? tails(R, pose, flip, tick) : null;
  put(img, R.frame(turn ? 'idle_0' : POSE_FRAME[pose], { wrap: wrapOf(R, id), CL, BL, tick, flip: turn ? s.face < 0 : flip }), x, y);
}

// ---------------------------------------------------------------- the sheets
const tierOfOld = { roadcloak: 0, mourning: 3, ravenmantle: 6, embercoat: 9, vespercloak: 12, pall: 15 };
export async function sheets(out, oldRoot) {
  const N = await load(HERE), O = oldRoot ? await load(path.resolve(oldRoot)) : null;
  const S = N.gear.SCARVES, tier = (id) => S[id].tier ?? tierOfOld[id] ?? 0, ids = Object.keys(S).sort((a, b) => tier(a) - tier(b) || (a < b ? -1 : 1));
  const made = ids.filter((id) => O && O.gear.SCARVES[id]), fresh = ids.filter((id) => !O || !O.gear.SCARVES[id]);
  const want = process.env.SHEETS ? process.env.SHEETS.split(',') : null, on = (k) => !want || want.includes(k);
  // a contact sheet over a room: cells of w x h, the floor fy down; draw(img, id, x0, y0, floorY) fills one
  const contact = (name, list, { cw, ch, cols, per, bg = 'hall', fy = ch - 8 }, draw) => {
    for (let k = 0, f = 0; k < list.length; k += per, f++) {
      const part = list.slice(k, k + per), rows = Math.ceil(part.length / cols), img = new Img(cw * cols, ch * rows), strip = backdrop(bg, cw * cols, ch, fy, HERE);
      for (let r = 0; r < rows; r++) img.blit(strip, 0, r * ch);
      part.forEach((id, n) => { const x0 = (n % cols) * cw, y0 = Math.floor(n / cols) * ch; draw(img, id, x0, y0 + fy); img.rect(x0, y0, 1, ch, C('#140d1f')); img.rect(x0, y0, cw, 1, C('#140d1f')); num(img, ids.indexOf(id) + 1, x0 + 3, y0 + 3); });   // (every sheet numbers a scarf as scarves_list.txt does)
      save(img, out, `${name}_${f}`);
    }
  };
  if (on('compare') && O) {
    const cmp = (img, id, x0, fy) => { wear(img, O, id, 'idle', x0 + 30, fy); wear(img, O, id, 'run', x0 + 82, fy); img.rect(x0 + 118, fy - 70, 1, 78, C('#140d1f')); wear(img, N, id, 'idle', x0 + 152, fy); wear(img, N, id, 'run', x0 + 204, fy); };
    contact('scarves_compare', made, { cw: 238, ch: 84, cols: 2, per: 10 }, cmp);
    contact('scarves_compare_lib', made.filter((_, i) => i % 3 === 0), { cw: 238, ch: 84, cols: 2, per: 10, bg: 'library' }, cmp);
  }
  if (on('new') && fresh.length) contact('scarves_new', fresh, { cw: 122, ch: 84, cols: 4, per: 20 }, (img, id, x0, fy) => { wear(img, N, id, 'idle', x0 + 34, fy); wear(img, N, id, 'run', x0 + 88, fy); });
  // a tail laid out straight (the knot at the left, the crest uppermost), near tail over far, by the game's painter
  const flat = (R, id, tick = 40) => { const img = new Img(52, 22), ctx = target(img), L = lookOf(R, id), line = (n, y) => Array.from({ length: n }, (_, i) => ({ x: 2 + i * 3, y }));
    NEW.drawTail(ctx, line(TAIL_A.length, 6), 0, 0, -1, L, 0, tick); NEW.drawTail(ctx, line(TAIL_B.length, 16), 0, 0, -1, L, 1, tick); return img; };
  const iconOf = async () => (await import(pathToFileURL(path.join(HERE, 'tools/art/packs/kit.mjs')).href)).kitIcon;
  if (on('flat')) {
    const kitIcon = await iconOf(), cw = 184, ch = 46, cols = 2, per = 20;
    for (let k = 0, f = 0; k < ids.length; k += per, f++) {
      const part = ids.slice(k, k + per), img = new Img(cw * cols, ch * Math.ceil(part.length / cols)); img.rect(0, 0, img.w, img.h, C('#24223f'));
      part.forEach((id, n) => { const x0 = (n % cols) * cw, y0 = Math.floor(n / cols) * ch, it = S[id]; img.rect(x0, y0, cw, ch, (n + Math.floor(n / cols)) & 1 ? C('#2b2840') : C('#34314c'));
        try { img.blit(kitIcon(N.kit.KIT[id] || { slot: 'scarf', look: it.look }), x0 + 3, y0 + 12); } catch (e) { /* an icon not yet painted */ }
        const fl = flat(N, id); img.blit(fl, x0 + 22, y0 + 12); img.blit(fl.scale(2), x0 + 76, y0 + 1); num(img, k + n + 1, x0 + 3, y0 + 3); });
      save(img, out, `scarves_flat_${f}`);
    }
  }
  if (on('sets')) {   // each set's scarves in tier order: standing, running, and the tail laid flat
    const sets = Object.keys(N.kit.SETS), per = 4; let f = 0;
    for (let k = 0; k < sets.length; k += per, f++) { const part = sets.slice(k, k + per), most = Math.max(...part.map((st) => ids.filter((id) => S[id].set === st).length)), cw = 122, ch = 92, img = new Img(cw * most, ch * part.length), strip = backdrop('hall', cw * most, ch, ch - 8, HERE);
      part.forEach((st, y) => { img.blit(strip, 0, y * ch); ids.filter((id) => S[id].set === st).forEach((id, x) => { const x0 = x * cw, fy = y * ch + ch - 8; wear(img, N, id, 'idle', x0 + 34, fy); wear(img, N, id, 'run', x0 + 88, fy); img.blit(flat(N, id).crop(0, 0, 52, 12), x0 + 20, y * ch + 2); img.rect(x0, y * ch, 1, ch, C('#140d1f')); img.rect(x0, y * ch, cw, 1, C('#140d1f')); num(img, ids.indexOf(id) + 1, x0 + 3, y * ch + 3); }); });
      save(img, out, `scarves_sets_${f}`); }
  }
  if (on('living')) {   // every living look through its phases: the near tail flat (eight moments of it), and on him
    const live = ids.filter((id) => { const L = lookOf(N, id); return !L.own && (L.fx || L.tabs[0].length > 1); }), cw = 470, ch = 30, per = 14;
    for (let k = 0, f = 0; k < live.length; k += per, f++) { const part = live.slice(k, k + per), img = new Img(cw, ch * part.length); img.rect(0, 0, img.w, img.h, C('#24223f'));
      part.forEach((id, y) => { const L = lookOf(N, id), y0 = y * ch, n = L.tabs[0].length, stepT = n > 1 ? L.rate * Math.max(1, Math.round(n / 8)) : L.sheen ? L.sheen[0] * 8 : 9; img.rect(0, y0, cw, ch, y & 1 ? C('#2b2840') : C('#34314c'));
        for (let x = 0; x < 8; x++) { const im = new Img(52, 12), ctx = target(im); NEW.drawTail(ctx, Array.from({ length: TAIL_A.length }, (_, i) => ({ x: 2 + i * 3, y: 6 })), 0, 0, -1, L, 0, x * stepT); img.blit(im, 20 + x * 55, y0 + 2); img.blit(im.scale(1), 20 + x * 55, y0 + 2); }
        num(img, ids.indexOf(id) + 1, 2, y0 + 2); });
      save(img, out, `scarves_living_${f}`); }
    // and the same on him, standing, four moments each
    const cw2 = 216, ch2 = 84, per2 = 10;
    for (let k = 0, f = 0; k < live.length; k += per2, f++) { const part = live.slice(k, k + per2), rows = Math.ceil(part.length / 2), img = new Img(cw2 * 2, ch2 * rows), strip = backdrop('hall', cw2 * 2, ch2, ch2 - 8, HERE);
      for (let r = 0; r < rows; r++) img.blit(strip, 0, r * ch2);
      part.forEach((id, n) => { const L = lookOf(N, id), x0 = (n % 2) * cw2, y0 = Math.floor(n / 2) * ch2, fy = y0 + ch2 - 8, nph = L.tabs[0].length, stepT = nph > 1 ? L.rate * Math.max(1, Math.round(nph / 4)) : L.sheen ? L.sheen[0] * 12 : 9;
        for (let x = 0; x < 4; x++) wear(img, N, id, 'idle', x0 + 38 + x * 50, fy, { tick: 40 + x * stepT }); img.rect(x0, y0, 1, ch2, C('#140d1f')); img.rect(x0, y0, cw2, 1, C('#140d1f')); num(img, ids.indexOf(id) + 1, x0 + 3, y0 + 3); });
      save(img, out, `scarves_living_worn_${f}`); }
  }
  if (on('motion')) {   // chosen scarves standing, running, falling and thrown over on a turn, facing right and then left
    const pick = (process.env.MOTION ? process.env.MOTION.split(',') : ['roadcloak', 'mourning', 'ravenmantle', 'vespercloak', 'pall', 'scarf24', 'scarf36', 'scarf60', 'scarf67', 'scarf104', 'scarf121', 'scarf125', 'scarf129', 'scarf130']).filter((id) => S[id]);
    const poses = ['idle', 'run', 'fall', 'turn3', 'turn7', 'turn12'], cw = 64, ch = 96, per = 2;
    for (let k = 0, f = 0; k < pick.length; k += per, f++) { const part = pick.slice(k, k + per), W = cw * poses.length + 8, img = new Img(W, ch * part.length * 2), strip = backdrop('hall', W, ch, ch - 8, HERE);
      part.forEach((id, y) => { for (const flip of [false, true]) { const y0 = (y * 2 + (flip ? 1 : 0)) * ch, fy = y0 + ch - 8; img.blit(strip, 0, y0); poses.forEach((ps, x) => wear(img, N, id, ps, 36 + x * cw, fy - (ps === 'fall' ? 10 : 0), { flip })); img.rect(0, y0, W, 1, C('#140d1f')); if (!flip) num(img, ids.indexOf(id) + 1, 3, y0 + 3); } });
      save(img, out, `scarves_motion_${f}`); }
  }
  if (on('own') && O) {   // his own purple scarf, old painter against new, on him and laid flat: the pixels that differ are counted (and must be none)
    const cw = 60, ch = 96, poses = ['idle', 'run', 'fall', 'turn3', 'turn7', 'turn12'], mk = (R, flip) => { const img = new Img(cw * poses.length, ch); img.blit(backdrop('hall', img.w, ch, ch - 8, HERE), 0, 0); poses.forEach((ps, x) => wear(img, R, null, ps, 32 + x * cw, ch - 8 - (ps === 'fall' ? 10 : 0), { flip })); return img; };
    let diff = 0; const img = new Img(cw * poses.length, ch * 4 + 6); img.rect(0, 0, img.w, img.h, C('#140d1f'));   // rows: old, new (facing right); old, new (facing left)
    [false, true].forEach((flip, y) => { const a = mk(O, flip), b = mk(N, flip); for (let i = 0; i < a.d.length; i++) if (a.d[i] !== b.d[i]) diff++; img.blit(a, 0, y * (ch * 2 + 4)); img.blit(b, 0, y * (ch * 2 + 4) + ch + 2); });
    for (const id of ['roadcloak', null]) for (const ps of poses) for (const flip of [false, true]) for (const tick of [3, 40, 77]) { const a = new Img(90, 100), b = new Img(90, 100); drawTails(a, O, id, ps, 50, 90, flip, tick); drawTails(b, N, id, ps, 50, 90, flip, tick); for (let i = 0; i < a.d.length; i++) if (a.d[i] !== b.d[i]) diff++; }
    save(img, out, 'scarves_own'); console.log(`scarves_own: his own scarf, old painter against new: ${diff} pixels differ`); if (diff) process.exitCode = 1;
  }
  // the workshop: what scarves are made of, each on a made-up piece (not for review: for whoever works on src/scarf.js)
  if (want && on('lab')) {
    const mk = (name, look, tier, extra = {}) => NEW.scarfLookOf('lab:' + name + JSON.stringify(look) + tier + JSON.stringify(extra), { name, look, tier, ...extra }, N.art.palette);
    const flatL = (L, tick = 40) => { const img = new Img(52, 22), ctx = target(img), line = (n, y) => Array.from({ length: n }, (_, i) => ({ x: 2 + i * 3, y })); NEW.drawTail(ctx, line(TAIL_A.length, 6), 0, 0, -1, L, 0, tick); NEW.drawTail(ctx, line(TAIL_B.length, 16), 0, 0, -1, L, 1, tick); return img; };
    const grid = (name, rows, colsN, cell) => { const img = new Img(colsN * 108 + 4, rows.length * 46); img.rect(0, 0, img.w, img.h, C('#24223f')); rows.forEach((row, y) => { for (let x = 0; x < colsN; x++) { const L = cell(row, x); if (L) img.blit(flatL(L, 40 + x * 0).scale(2), 4 + x * 108, y * 46 + 1); } num(img, y + 1, 1, y * 46 + 1); }); save(img, out, name); };
    const TIERS = [2, 7, 12, 16], P = N.kit.PATTERNS, X = N.kit.TEXTURES;
    grid('lab_patterns_scarf', P, 4, (pt, x) => mk('Scarf', { dye: 'coat', alt: 'gold', pattern: pt, texture: 'wool' }, TIERS[x]));
    grid('lab_patterns_stole', P, 4, (pt, x) => mk('Stole', { dye: 'blood', alt: 'ivory', pattern: pt, texture: 'wool' }, TIERS[x]));
    grid('lab_cloths', X, 4, (tx, x) => mk(x & 1 ? 'Stole' : 'Scarf', { dye: x < 2 ? 'moss' : 'wine', alt: 'ochre', pattern: x < 2 ? 'plain' : 'stripes', texture: tx }, x < 2 ? 7 : 12));
    grid('lab_cuts', ['Scarf', 'Muffler', 'Sash', 'Stole', 'Rag', 'Pennon', 'Tippet', 'Veil', 'Cord'], 4, (nm, x) => mk(nm, { dye: ['ember', 'sea', 'ivory', 'night'][x], alt: ['night', 'gold', 'blood', 'silver'][x], pattern: ['plain', 'stripes', 'tipped', 'halved'][x], texture: 'wool' }, TIERS[x]));
    grid('lab_sets', Object.keys(N.kit.SETS), 4, (set, x) => mk(x & 1 ? 'Stole' : 'Scarf', { dye: 'ash', alt: 'ash', pattern: ['plain', 'stripes', 'bordered', 'plain'][x], texture: ['wool', 'wool', 'silk', 'velvet'][x] }, [3, 9, 13, 16][x], { set }));
    const kinds = ['burn', 'grave', 'candle', 'bleed', 'drip', 'frost', 'stars', 'ghost', 'gild', 'moon', 'petal', 'smoke', 'rune', 'feather', 'spark', 'spore', 'flake', 'dust'];
    { const img = new Img(8 * 108 + 4, kinds.length * 24); img.rect(0, 0, img.w, img.h, C('#24223f')); kinds.forEach((kind, y) => { const L = mk('Scarf', { dye: { burn: 'ember', grave: 'moss', candle: 'ivory', bleed: 'blood', drip: 'sea', frost: 'silver', stars: 'night', ghost: 'linen', gild: 'gold', moon: 'silver', petal: 'wine', smoke: 'horn', rune: 'coat', feather: 'ebony', spark: 'copper', spore: 'moss', flake: 'rust', dust: 'rag' }[kind], alt: 'gold', pattern: 'plain', texture: kind === 'rune' ? 'runes' : kind === 'feather' ? 'feather' : 'wool', fx: kind }, 16);
        for (let x = 0; x < 8; x++) { const im = new Img(52, 12), ctx = target(im); NEW.drawTail(ctx, Array.from({ length: TAIL_A.length }, (_, i) => ({ x: 2 + i * 3, y: 6 })), 0, 0, -1, L, 0, x * L.rate); img.blit(im.scale(2), 4 + x * 108, y * 24); } num(img, y + 1, 1, y * 24 + 1); }); save(img, out, 'lab_living'); }
  }
  // every icon, in the order of the list (the workshop's again)
  if (want && on('icons')) { const kitIcon = await iconOf(), cols = 17, img = new Img(cols * 18, Math.ceil(ids.length / cols) * 18); img.rect(0, 0, img.w, img.h, C('#2b2840'));
    ids.forEach((id, n) => { const x0 = (n % cols) * 18, y0 = Math.floor(n / cols) * 18; img.rect(x0, y0, 18, 18, (n + Math.floor(n / cols)) & 1 ? C('#2b2840') : C('#34314c')); img.blit(kitIcon(N.kit.KIT[id] || { slot: 'scarf', look: S[id].look }), x0 + 1, y0 + 1); }); save(img, out, 'lab_icons'); img.save(path.join(out, 'lab_icons_8x.png'), 8); }
  if (on('list')) {
    const lines = ids.map((id, n) => { const it = S[id], L = lookOf(N, id), q = it.look || {}; return `${String(n + 1).padStart(3)} ${id.padEnd(12)} t${String(tier(id)).padEnd(3)} ${it.name.padEnd(26)} ${[q.dye, q.alt, q.pattern, q.texture].join(' ').padEnd(34)} ${(L.cut || '').padEnd(8)} ${(it.set || '').padEnd(9)} ${it.rare ? 'RELIC ' : '      '}${L.fx ? (L.fx.full ? '** ' : '* ') + L.fx.kind : ''}`; });
    fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'scarves_list.txt'), lines.join('\n') + '\n'); console.log('wrote scarves_list.txt', lines.length, 'scarves');
  }
}
