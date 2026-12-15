// The hero animator: every animation of Jamie's, drawn by the bake's own painter (tools/art/hero.mjs) from the same
// skeleton, with that skeleton laid over it to be pulled about frame by frame, and the weapon of the attack in his hand.
// Edits stay in the page (and in localStorage) until Save, which downloads them as one .json; that file is applied to the
// repo with `node tools/anim_import.mjs <file>` and a bake (docs/ANIMATOR.md).
import { buildAnims, RAW, ORIG, prepAnim, drawHero, solve, ANGLES, floorSafe, floorPad, lashCells, lashStreak, ATTACK, TR, HIP_K } from '../art/hero.mjs';
import { weaponFrame } from '../art/packs/arms.mjs';
import { bowShape, lashLine } from '../art/arms_parts.mjs';
import { Frame, add, ang } from '../art/rig.mjs';
import { HERO, INK } from '../art/palette.mjs';
import { Img } from '../art/px.mjs';
import { WEAPONS, TYPES, TYPE_IDS } from '../../src/arms.js';

const FORMAT = 'vesperwrithe-hero-anim', VERSION = 1, STORE = 'vesperwrithe-animator-v1';
const $ = (id) => document.getElementById(id);
const clone = (o) => JSON.parse(JSON.stringify(o));
const r1 = (v) => Math.round(v * 10) / 10;
const norm = (a) => { a = ((a + 180) % 360 + 360) % 360 - 180; return r1(a); };

// ---------------------------------------------------------------- the animations
buildAnims();
const NAMES = Object.keys(RAW);
const BASE = {}; for (const n of NAMES) BASE[n] = { frames: clone(RAW[n].f), loop: !!RAW[n].o.loop };
const CODE = {}; for (const n of NAMES) CODE[n] = { frames: clone(ORIG[n].f), loop: !!ORIG[n].o.loop };
let EDIT = {};                         // name -> { frames, loop, reset? }: only animations that have been touched
const work = (n) => EDIT[n] || BASE[n];
const touch = (n) => (EDIT[n] = EDIT[n] || clone(BASE[n]));
const isMod = (n) => !!EDIT[n] && (EDIT[n].reset || JSON.stringify(EDIT[n].frames) !== JSON.stringify(BASE[n].frames) || EDIT[n].loop !== BASE[n].loop);
const procCache = new Map();
function proc(n) {
  const w = work(n), key = n + '|' + JSON.stringify(w);
  let p = procCache.get(n); if (p && p.key === key) return p.an;
  const an = prepAnim(clone(w.frames), { ...RAW[n].o, loop: w.loop }); procCache.set(n, { key, an }); return an;
}

const GROUPS = [
  ['Ground', ['idle', 'idleTurn', 'runStart', 'run', 'turn', 'stop', 'dash']],
  ['Jump', ['jump', 'apex', 'fall', 'preland', 'land', 'landSoft', 'landRun']],
  ['Crouch', ['crouchIn', 'crouch', 'crouchOut']],
  ['Hurt and death', ['hurt', 'hurtLand', 'flinch', 'deathAir', 'deathLand']],
  ['Magic', ['cast']],
];
const CLASSES = ['slash', 'crush', 'heavy', 'thrust', 'stab', 'whip', 'throw', 'shoot', 'bow'];
const CLASS_NOTE = { slash: 'swords, sabres, katanas', crush: 'maces, axes, hammers, rods', heavy: 'two-handed', thrust: 'rapiers, spears, halberds', stab: 'daggers, knives, fists', whip: 'whips, chains', throw: 'thrown', shoot: 'pistols, crossbows', bow: 'bows' };
const STANCES = [['stand', 'stand'], ['crouch', 'crouch'], ['air', 'jump']];

// ---------------------------------------------------------------- state
const S = { autoZoom: true, name: 'idle', fi: 0, playing: false, t: 0, zoom: 6, clip: null, clipAnim: null, undo: [], redo: [], weapon: {}, drag: null, hover: null };
const opt = () => ({ sprite: $('cSprite').checked, rig: $('cRig').checked, weapon: $('cWeapon').checked, onion: $('cOnion').checked, grid: $('cGrid').checked });
const clsOf = (n) => (ATTACK.test(n) ? n.split('_')[0] : null);
const frames = () => work(S.name).frames;
const raw = () => frames()[S.fi];

// weapons by the animation that swings them, grouped by kind
const BYCLS = {}; for (const [id, w] of Object.entries(WEAPONS)) (BYCLS[w.anim] = BYCLS[w.anim] || []).push(id);
const tyIx = (id) => TYPE_IDS.indexOf(WEAPONS[id].type);
for (const c of Object.keys(BYCLS)) BYCLS[c].sort((a, b) => tyIx(a) - tyIx(b) || WEAPONS[a].tier - WEAPONS[b].tier || (WEAPONS[a].name < WEAPONS[b].name ? -1 : 1));
for (const c of CLASSES) S.weapon[c] = (BYCLS[c] || []).find((id) => WEAPONS[id].legacy) || (BYCLS[c] || [])[0];
const curWeapon = () => { const c = clsOf(S.name); return c ? WEAPONS[S.weapon[c]] && { id: S.weapon[c], ...WEAPONS[S.weapon[c]] } : null; };
const bucket = (w) => (w.reach > 45 ? 56 : w.reach > 34 ? 45 : 34);

// ---------------------------------------------------------------- undo
function snapshot() { return { name: S.name, fi: S.fi, edit: EDIT[S.name] ? clone(EDIT[S.name]) : null }; }
function pushUndo() { S.undo.push(snapshot()); if (S.undo.length > 300) S.undo.shift(); S.redo.length = 0; }
function undo() { const sn = S.undo.pop(); if (!sn) return; S.name = sn.name; S.redo.push(snapshot()); if (sn.edit) EDIT[sn.name] = sn.edit; else delete EDIT[sn.name]; S.fi = Math.min(sn.fi, frames().length - 1); changed(true); }
function redo() { const sn = S.redo.pop(); if (!sn) return; S.name = sn.name; S.undo.push(snapshot()); if (sn.edit) EDIT[sn.name] = sn.edit; else delete EDIT[sn.name]; S.fi = Math.min(sn.fi, frames().length - 1); changed(true); }
// mutate the current animation (one undo step)
function edit(fn, o = {}) { if (!o.noUndo) pushUndo(); const w = touch(S.name); delete w.reset; fn(w); changed(o.full ?? true); }

let saveT = 0;
function changed(full) {
  clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(STORE, JSON.stringify({ name: S.name, edit: Object.fromEntries(Object.entries(EDIT).filter(([n]) => isMod(n))) })); } catch (e) { /* storage full or blocked: the Save button still works */ } }, 300);
  if (full) { buildList(); buildTimeline(); buildInspector(); } else { refreshTimelineCell(S.fi); refreshInspectorValues(); }
  draw();
}

// ---------------------------------------------------------------- drawing the hero and his weapon
const heroCache = new Map();
function heroFrame(pose) {
  const key = JSON.stringify(pose); let F = heroCache.get(key);
  if (!F) { F = drawHero(pose); if (heroCache.size > 800) heroCache.clear(); heroCache.set(key, F); F.canvas = toCanvas(F.img); }
  return F;
}
function toCanvas(img) {
  const c = document.createElement('canvas'); c.width = img.w; c.height = img.h;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(img.d.buffer.slice(0)), img.w, img.h), 0, 0); return c;
}
const wCache = new Map();
function cached(key, make) { let v = wCache.get(key); if (!v) { const F = make(); v = { canvas: toCanvas(F.img), ox: F.ox, oy: F.oy }; if (wCache.size > 400) wCache.clear(); wCache.set(key, v); } return v; }
function glove(L, h, u, n) { const G = HERO.glove; for (const [s, c] of [[1.3, G[3]], [0.3, G[3]], [-0.7, G[2]], [-1.7, G[1]]]) L.px(...add(add(h, n, s), u, 0.2), c); L.px(...add(add(h, n, 0.4), u, 1.2), G[2]); L.px(...add(add(h, n, 0.4), u, -0.9), G[2]); }
// the weapon as the game draws it on this frame: sprites with their origin on the floored grip pixel
function weaponSprites(w, pose, F) {
  const hand = F.anchors.hand, hd = [Math.floor(hand[0]), Math.floor(hand[1])], out = [];
  if (w.anim === 'bow') {
    const pull = pose.bow === 'draw' ? [Math.floor(F.anchors.handF[0]) - hd[0], Math.floor(F.anchors.handF[1]) - hd[1]] : null;
    out.push({ ...cached(`b|${w.id}|${pose.wi}|${pose.bow}|${pull}`, () => { const G = new Frame(176, 176, 88, 88), u = ANGLES[pose.wi].u, n = [u[1], -u[0]], h = [G.ox + 0.5, G.oy + 0.5]; G.part((L) => { bowShape(L, w, h, u, n, 1, pull && [G.ox + 0.5 + pull[0], G.oy + 0.5 + pull[1]], pose.bow === 'draw' || pose.bow === 'nock'); glove(L, h, u, n); }); G.finish({ selout: false }); return G; }), at: hd });
    return { out, ai: pose.wi };
  }
  const ai = floorSafe(pose, hand, bucket(w), floorPad(S.name, w.type));
  out.push({ ...cached(`w|${w.id}|${ai}`, () => weaponFrame(w.id, ai)), at: hd });
  if (w.cls === 'whip' && pose.lash) {
    const img = new Img(480, 320), O = [240, 260];
    const lc = lashCells([O[0] + hd[0] + 0.5, O[1] + hd[1] + 0.5], pose, w.lash, O[1] - 2); lashLine(img, lc, w, INK, pose.crack, TR); if (pose.streak) lashStreak(img, lc);
    out.unshift({ canvas: toCanvas(img), ox: O[0], oy: O[1], at: [0, 0] });
  }
  return { out, ai };
}

// ---------------------------------------------------------------- stage
const cv = $('stage'), ctx = cv.getContext('2d');
let VW = 0, VH = 0, DPR = 1, CX = 0, CY = 0;
function resize() { const r = cv.getBoundingClientRect(); DPR = window.devicePixelRatio || 1; VW = r.width; VH = r.height; if (S.autoZoom && VH) { S.zoom = Math.max(2, Math.min(12, Math.floor((VH * 0.7) / 72))); $('rZoom').value = S.zoom; } cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR); draw(); }
const Z = () => S.zoom;
const w2s = (q) => [CX + q[0] * Z(), CY + q[1] * Z()];
const s2w = (x, y) => [(x - CX) / Z(), (y - CY) / Z()];
function blitWorld(c, ox, oy, at, alpha = 1, filter = null) {
  ctx.save(); ctx.globalAlpha = alpha; if (filter) ctx.filter = filter; ctx.imageSmoothingEnabled = false;
  const [x, y] = w2s([at[0] - ox, at[1] - oy]); ctx.drawImage(c, Math.round(x), Math.round(y), c.width * Z(), c.height * Z()); ctx.restore();
}

function poseAt(i) { const an = proc(S.name); return an.frames[Math.max(0, Math.min(an.frames.length - 1, i))]; }
function draw() {
  if (!VW) return;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#211c33'; ctx.fillRect(0, 0, VW, VH);
  CX = Math.round(VW * 0.42); CY = Math.round(VH * 0.74);
  const o = opt(), an = proc(S.name), n = an.frames.length, pose = an.frames[S.fi], F = heroFrame(pose), w = curWeapon();
  // the floor and the pixel grid
  if (o.grid && Z() >= 4) { ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1; ctx.beginPath(); const [x0, y0] = s2w(0, 0); for (let x = Math.floor(x0); x < x0 + VW / Z(); x++) { const s = w2s([x, 0])[0] + 0.5; ctx.moveTo(s, 0); ctx.lineTo(s, VH); } for (let y = Math.floor(y0); y < y0 + VH / Z(); y++) { const s = w2s([0, y])[1] + 0.5; ctx.moveTo(0, s); ctx.lineTo(VW, s); } ctx.stroke(); }
  ctx.fillStyle = '#2c2540'; ctx.fillRect(0, CY, VW, VH - CY); ctx.strokeStyle = '#5a4f7d'; ctx.beginPath(); ctx.moveTo(0, CY + 0.5); ctx.lineTo(VW, CY + 0.5); ctx.stroke();
  ctx.strokeStyle = '#3b3356'; ctx.beginPath(); ctx.moveTo(CX + 0.5, CY - 60 * Z()); ctx.lineTo(CX + 0.5, CY + 8); ctx.stroke();
  // onion skins
  if (o.onion && n > 1) {
    const pi = an.loop ? (S.fi + n - 1) % n : S.fi - 1, ni = an.loop ? (S.fi + 1) % n : S.fi + 1;
    if (pi >= 0 && pi !== S.fi) { const P = heroFrame(an.frames[pi]); blitWorld(P.canvas, P.ox, P.oy, [0, 0], 0.3, 'sepia(1) hue-rotate(-40deg) saturate(3)'); }
    if (ni < n && ni !== S.fi) { const N = heroFrame(an.frames[ni]); blitWorld(N.canvas, N.ox, N.oy, [0, 0], 0.22, 'sepia(1) hue-rotate(180deg) saturate(3)'); }
  }
  // weapon (behind nothing: the game draws it over the body)
  let wd = null;
  if (o.sprite) blitWorld(F.canvas, F.ox, F.oy, [0, 0]);
  if (w && o.weapon) {
    wd = weaponSprites(w, pose, F); const hidden = pose.smear || pose.gone;
    for (const s of wd.out) blitWorld(s.canvas, s.ox, s.oy, s.at, hidden ? 0.25 : 1);
  }
  if (o.rig) drawRig(pose, F, w, wd);
  // what this frame does
  const tags = []; if (pose.hit) tags.push('HIT'); if (pose.smear) tags.push('SMEAR (weapon hidden in game)'); if (pose.rem) tags.push(S.fi >= 2 && an.frames[S.fi - 1].smear ? 'remnant' : 'remnant ignored: the frame before has no smear'); if (pose.gone) tags.push('thrown (weapon gone)'); if (pose.crack) tags.push('crack'); if (pose.bow) tags.push('bow: ' + pose.bow); if (pose.air) tags.push('in the air');
  ctx.fillStyle = '#ffb347'; ctx.font = '12px system-ui'; ctx.fillText(tags.join('  ·  '), 10, 18);
  ctx.fillStyle = '#7f7598'; ctx.fillText(`frame ${S.fi + 1}/${n}   ${pose.d >= 99 ? 'held until the game moves on' : pose.d + ' ticks'}${an.loop ? '   (loops)' : ''}`, 10, 34);
  $('fLabel').textContent = `frame ${S.fi + 1} / ${n}`;
}

// ---------------------------------------------------------------- the rig: lines and the handles that move it
const COL = { spine: '#f2eefc', near: '#ffa040', far: '#58b4ff', leg: '#ffa040', legF: '#58b4ff', weapon: '#ffd84a', lash: '#ff7ad9', aux: '#9d93b8' };
let HANDLES = [];
function line(a, b, col, wdt = 2, dash = null) { const A = w2s(a), B = w2s(b); ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([]); }
function dot(q, col, r = 4, ring = false) { const A = w2s(q); ctx.beginPath(); ctx.arc(A[0], A[1], r, 0, Math.PI * 2); if (ring) { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#140d1f'; ctx.lineWidth = 1.5; ctx.stroke(); } }
function rigGeom(pose, F, w) {
  const g = solve(pose), toe = (lg) => { const a = (lg.pitch * Math.PI) / 180; return add(lg.ankle, [Math.cos(a), Math.sin(a)], 6.4); };
  const head = add(add(g.neck, g.up, 3.3), g.fr, 0.6), grip = F.anchors.hand, wo = pose.wo || [0, 0], fist = [grip[0] - wo[0], grip[1] - wo[1]];
  const G = { g, toeN: toe(g.legN), toeF: toe(g.legF), head, grip, fist };
  if (w) { const ai = w.anim === 'bow' ? pose.wi : floorSafe(pose, grip, bucket(w), floorPad(S.name, w.type)), u = ANGLES[ai].u, len = w.cls === 'whip' ? 8 : w.anim === 'bow' ? 16 : w.cls === 'throw' || w.cls === 'shoot' ? 12 : w.reach; G.ai = ai; G.tip = add(grip, u, len); G.len = len; const k = (pose.w * Math.PI) / 180; G.key = add(grip, [Math.cos(k), -Math.sin(k)], len); }
  return G;
}
function drawRig(pose, F, w) {
  const G = rigGeom(pose, F, w), { g } = G, h = [];
  // far limbs first
  const limb = (a, col) => { line(a.sh, a.el, col, 3); line(a.el, a.hand, col, 3); };
  line(g.legF.root, g.legF.knee, COL.legF, 3); line(g.legF.knee, g.legF.ankle, COL.legF, 3); line(g.legF.ankle, G.toeF, COL.legF, 2);
  line(g.neck, g.armF.sh, COL.far, 2); limb(g.armF, COL.far);
  line(g.hip, g.neck, COL.spine, 3); line(g.neck, G.head, COL.spine, 2); line(g.legN.root, g.legF.root, COL.spine, 2);
  line(g.legN.root, g.legN.knee, COL.leg, 3); line(g.legN.knee, g.legN.ankle, COL.leg, 3); line(g.legN.ankle, G.toeN, COL.leg, 2);
  line(g.neck, g.armN.sh, COL.near, 2); limb(g.armN, COL.near);
  dot(G.head, COL.spine, 5, true);
  // weapon
  if (w && G.tip) {
    if (Math.hypot(G.fist[0] - G.grip[0], G.fist[1] - G.grip[1]) > 0.05) line(G.fist, G.grip, COL.weapon, 1, [3, 3]);
    line(G.grip, G.key, 'rgba(255,216,74,0.45)', 1, [4, 4]);
    line(G.grip, G.tip, COL.weapon, 3);
    if (pose.smear && Array.isArray(pose.smear)) {   // the sweep the smear paints, from the last frame's hand
      const prev = S.fi > 0 ? heroFrame(poseAt(S.fi - 1)).anchors.hand : G.grip, [a0, a1] = pose.smear; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.setLineDash([2, 4]); ctx.lineWidth = 2; ctx.beginPath();
      for (let s = 0; s <= 24; s++) { const t = s / 24, a = ((a0 + (a1 - a0) * t) * Math.PI) / 180, hh = [prev[0] + (G.grip[0] - prev[0]) * Math.min(1, t * 1.15), prev[1] + (G.grip[1] - prev[1]) * Math.min(1, t * 1.15)], p = w2s(add(hh, [Math.cos(a), -Math.sin(a)], w.reach)); s ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    if (w.cls === 'whip' && pose.lash) {
      const hc = [Math.floor(G.grip[0]) + 0.5, Math.floor(G.grip[1]) + 0.5]; let prevP = hc;
      pose.lash.forEach(([x, y], k) => { const q = [hc[0] + x * w.lash, hc[1] + y * w.lash]; line(prevP, q, COL.lash, 1.5, [3, 3]); prevP = q; h.push({ id: 'lash' + k, at: q, col: COL.lash, k }); });
    }
    h.push({ id: 'tip', at: G.tip, col: COL.weapon }, { id: 'grip', at: G.grip, col: COL.weapon, r: 4 });
  }
  const locked = !!pose.both;
  h.push({ id: 'handN', at: g.armN.hand, col: COL.near }, { id: 'elN', at: g.armN.el, col: COL.near, r: 4 });
  if (!locked) h.push({ id: 'handF', at: g.armF.hand, col: COL.far }, { id: 'elF', at: g.armF.el, col: COL.far, r: 4 });
  h.push({ id: 'toeN', at: G.toeN, col: COL.leg, r: 3.5 }, { id: 'ankN', at: g.legN.ankle, col: COL.leg }, { id: 'kneeN', at: g.legN.knee, col: COL.leg, r: 4 });
  h.push({ id: 'toeF', at: G.toeF, col: COL.legF, r: 3.5 }, { id: 'ankF', at: g.legF.ankle, col: COL.legF }, { id: 'kneeF', at: g.legF.knee, col: COL.legF, r: 4 });
  h.push({ id: 'neck', at: g.neck, col: COL.spine }, { id: 'hip', at: g.hip, col: COL.spine, r: 6 });
  // draw back to front so the first in the list (picked first) is on top
  for (const k of h.slice().reverse()) { const hot = S.hover === k.id || (S.drag && S.drag.id === k.id); dot(k.at, hot ? '#ffffff' : k.col, (k.r || 5) + (hot ? 2 : 0)); }
  if (locked) { const A = w2s(g.armF.hand); ctx.fillStyle = COL.far; ctx.font = '11px system-ui'; ctx.fillText('two-handed grip', A[0] + 8, A[1] + 14); }
  HANDLES = h;
  const lab = HANDLES.find((k) => k.id === (S.drag ? S.drag.id : S.hover)); if (lab) { const A = w2s(lab.at); ctx.fillStyle = '#fff'; ctx.font = '11px system-ui'; ctx.fillText(HELP[lab.id.replace(/\d+$/, '')] || lab.id, A[0] + 10, A[1] - 10); }
}
const HELP = { hip: 'hip (Shift: feet too)', neck: 'lean', handN: 'sword hand (IK)', elN: 'sword elbow (turns the upper arm)', handF: 'far hand (IK)', elF: 'far elbow', ankN: 'near foot', ankF: 'far foot', toeN: 'near toe (pitch)', toeF: 'far toe (pitch)', kneeN: 'near knee (bend side)', kneeF: 'far knee (bend side)', grip: 'weapon grip (offset from the fist)', tip: 'weapon angle (snaps to the drawable angles)', lash: 'lash point' };
function pick(x, y) { for (const k of HANDLES) { const A = w2s(k.at); if (Math.hypot(A[0] - x, A[1] - y) <= (k.r || 5) + 5) return k; } return null; }

// one drag step: write the pose field the handle stands for
function dragTo(id, m, shift) {
  const p = touch(S.name).frames[S.fi], pose = poseAt(S.fi), F = heroFrame(pose), g = solve(pose), w = curWeapon();
  const fk = (side) => { const a = side === 'N' ? g.armN : g.armF; return [norm(ang(a.sh, a.el)), norm(ang(a.el, a.hand) - ang(a.sh, a.el))]; };
  switch (id) {
    case 'hip': {
      const nh = [r1(m[0]), r1(Math.max(1, -m[1] / HIP_K))];   // hips are keyed in the old figure's numbers (tools/art/hero.mjs HIP_K)
      if (shift) { const d = [nh[0] - pose.hip[0], nh[1] - pose.hip[1]]; for (const k of ['fn', 'ff']) { const f = pose[k]; p[k] = [r1(f[0] + d[0]), r1(pose.air ? f[1] + d[1] * HIP_K : f[1]), f[2] || 0]; } }
      p.hip = nh; break;
    }
    case 'neck': p.lean = norm(Math.atan2(m[0] - g.hip[0], -(m[1] - g.hip[1])) * 180 / Math.PI); break;
    case 'handN': case 'handF': { const s = id === 'handN' ? 'N' : 'F', sh = s === 'N' ? g.armN.sh : g.armF.sh; p[s === 'N' ? 'hn' : 'hf'] = [r1(m[0] - sh[0]), r1(m[1] - sh[1])]; delete p[s === 'N' ? 'an' : 'af']; break; }
    case 'elN': case 'elF': { const s = id === 'elN' ? 'N' : 'F', a = s === 'N' ? g.armN : g.armF, [, bend] = fk(s); p[s === 'N' ? 'an' : 'af'] = [norm(ang(a.sh, m)), bend]; delete p[s === 'N' ? 'hn' : 'hf']; break; }
    case 'ankN': case 'ankF': { const k = id === 'ankN' ? 'fn' : 'ff', f = pose[k]; p[k] = [r1(m[0]), r1(Math.max(pose.air ? -40 : 0, -m[1])), f[2] || 0]; break; }
    case 'toeN': case 'toeF': { const k = id === 'toeN' ? 'fn' : 'ff', lg = id === 'toeN' ? g.legN : g.legF, f = pose[k]; let a = Math.atan2(m[1] - lg.ankle[1], m[0] - lg.ankle[0]) * 180 / Math.PI; a = Math.max(-90, Math.min(90, a)); p[k] = [f[0], f[1], Math.round(a)]; break; }
    case 'kneeN': case 'kneeF': { const lg = id === 'kneeN' ? g.legN : g.legF, d = [lg.ankle[0] - lg.root[0], lg.ankle[1] - lg.root[1]], l = Math.hypot(...d) || 1, s = ((m[0] - lg.root[0]) * -d[1] + (m[1] - lg.root[1]) * d[0]) / l; p[id === 'kneeN' ? 'kn' : 'kf'] = s >= 0 ? 1 : -1; break; }
    case 'grip': { const wo = pose.wo || [0, 0], fist = [F.anchors.hand[0] - wo[0], F.anchors.hand[1] - wo[1]], v = [r1(m[0] - fist[0]), r1(m[1] - fist[1])]; if (v[0] || v[1]) p.wo = v; else delete p.wo; break; }
    case 'tip': { const gp = F.anchors.hand; p.w = Math.round(Math.atan2(-(m[1] - gp[1]), m[0] - gp[0]) * 180 / Math.PI); break; }
    default: if (id.startsWith('lash') && w && pose.lash) { const k = +id.slice(4), gp = F.anchors.hand, hc = [Math.floor(gp[0]) + 0.5, Math.floor(gp[1]) + 0.5]; p.lash = clone(pose.lash); p.lash[k] = [Math.round(((m[0] - hc[0]) / w.lash) * 100) / 100, Math.round(((m[1] - hc[1]) / w.lash) * 100) / 100]; }
  }
}
cv.addEventListener('pointerdown', (e) => {
  const r = cv.getBoundingClientRect(), k = pick(e.clientX - r.left, e.clientY - r.top); if (!k) return;
  stop(); pushUndo(); touch(S.name); delete EDIT[S.name].reset; S.drag = { id: k.id }; cv.setPointerCapture(e.pointerId); e.preventDefault();
});
cv.addEventListener('pointermove', (e) => {
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (S.drag) { dragTo(S.drag.id, s2w(x, y), e.shiftKey); changed(false); return; }
  const k = pick(x, y), id = k ? k.id : null; if (id !== S.hover) { S.hover = id; cv.style.cursor = id ? 'grab' : 'crosshair'; draw(); }
});
const endDrag = () => { if (!S.drag) return; S.drag = null; changed(true); };
cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);
cv.addEventListener('wheel', (e) => { e.preventDefault(); setZoom(S.zoom + (e.deltaY < 0 ? 1 : -1)); }, { passive: false });
function setZoom(z) { S.autoZoom = false; S.zoom = Math.max(2, Math.min(12, z)); $('rZoom').value = S.zoom; draw(); }

// ---------------------------------------------------------------- playback
let raf = 0, last = 0;
function stop() { if (!S.playing) return; S.playing = false; cancelAnimationFrame(raf); $('bPlay').textContent = '▶ Play'; $('bPlay').classList.remove('on'); changed(true); }
function play() {
  if (S.playing) return stop(); S.playing = true; $('bPlay').textContent = '❚❚ Pause'; $('bPlay').classList.add('on');
  const an = proc(S.name); S.t = an.dur.slice(0, S.fi).reduce((s, d) => s + Math.min(d, 45), 0); last = performance.now();
  const step = (now) => {
    if (!S.playing) return; const dt = Math.min(100, now - last); last = now; const w = curWeapon();
    S.t += (dt / 1000) * 60 * +$('sSpeed').value * ($('cWspeed').checked && w ? w.speed || 1 : 1);
    const a = proc(S.name), durs = a.dur.map((d) => Math.min(d, 45)), total = durs.reduce((s, d) => s + d, 0);   // a held frame (99) shows for 45 ticks
    if (S.t >= total) { if ($('cRepeat').checked) S.t %= total; else { S.t = total - 0.01; S.playing = false; $('bPlay').textContent = '▶ Play'; $('bPlay').classList.remove('on'); } }
    let acc = 0, i = 0; for (; i < durs.length; i++) { acc += durs[i]; if (S.t < acc) break; }
    const fi = Math.min(i, durs.length - 1); if (fi !== S.fi) { S.fi = fi; markTimeline(); refreshInspectorValues(true); }
    draw(); if (S.playing) raf = requestAnimationFrame(step); else changed(true);
  };
  raf = requestAnimationFrame(step);
}
function go(i) { stop(); const n = frames().length; S.fi = ((i % n) + n) % n; markTimeline(); buildInspector(); draw(); }

// ---------------------------------------------------------------- the list of animations
function select(name) { stop(); S.name = name; S.fi = 0; buildList(); buildTimeline(); buildInspector(); buildWeaponPick(); draw(); }
function buildList() {
  const nav = $('list'), done = new Set(); nav.innerHTML = '';
  const a = (n, label) => { const el = document.createElement('a'); el.textContent = label || n; el.title = n; el.className = (n === S.name ? 'cur ' : '') + (isMod(n) ? 'mod' : ''); el.onclick = () => select(n); done.add(n); return el; };
  const h = (t) => { const e = document.createElement('h4'); e.textContent = t; nav.appendChild(e); };
  for (const [g, ns] of GROUPS) { h(g); for (const n of ns) if (RAW[n]) nav.appendChild(a(n)); }
  h('Attacks');
  for (const c of CLASSES) {
    const d = document.createElement('div'); d.className = 'cls'; d.textContent = c; d.title = CLASS_NOTE[c]; nav.appendChild(d);
    const row = document.createElement('div'); row.className = 'row'; for (const [st, lab] of STANCES) { const n = `${c}_${st}`; if (RAW[n]) row.appendChild(a(n, lab)); } nav.appendChild(row);
  }
  const rest = NAMES.filter((n) => !done.has(n)); if (rest.length) { h('Other'); for (const n of rest) nav.appendChild(a(n)); }
  $('animTitle').textContent = S.name + (isMod(S.name) ? '  (edited)' : '');
  $('cLoop').checked = work(S.name).loop;
}
function buildWeaponPick() {
  const c = clsOf(S.name), box = $('weaponPick'); box.hidden = !c; if (!c) return;
  const sel = $('sWeapon'); sel.innerHTML = ''; let og = null, ty = null;
  for (const id of BYCLS[c] || []) { const w = WEAPONS[id]; if (w.type !== ty) { ty = w.type; og = document.createElement('optgroup'); og.label = (TYPES[ty] && TYPES[ty].plural) || ty; sel.appendChild(og); } const o = document.createElement('option'); o.value = id; o.textContent = `${w.name}  (reach ${w.reach}, tier ${w.tier})`; og.appendChild(o); }
  sel.value = S.weapon[c]; weaponInfo();
}
function weaponInfo() { const w = curWeapon(); $('wInfo').textContent = w ? `${w.type} · ${w.cls} · reach ${w.reach} · speed ${w.speed || 1}` : ''; }
$('sWeapon').onchange = (e) => { S.weapon[clsOf(S.name)] = e.target.value; weaponInfo(); buildTimeline(); draw(); };

// ---------------------------------------------------------------- the timeline
function thumb(i) {
  const pose = poseAt(i), F = heroFrame(pose), c = document.createElement('canvas'); c.width = 110; c.height = 76;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#2c2540'; x.fillRect(0, 70, 110, 6);
  const at = [45, 70], w = curWeapon();
  x.drawImage(F.canvas, at[0] - F.ox, at[1] - F.oy);
  if (w && !pose.smear && !pose.gone) for (const s of weaponSprites(w, pose, F).out) x.drawImage(s.canvas, at[0] + s.at[0] - s.ox, at[1] + s.at[1] - s.oy);
  return c;
}
function buildTimeline() {
  const tl = $('timeline'); tl.innerHTML = ''; const an = proc(S.name);
  an.frames.forEach((p, i) => { const d = document.createElement('div'); d.className = 'cell' + (i === S.fi ? ' cur' : ''); d.onclick = () => go(i); d.appendChild(thumb(i)); const m = document.createElement('div'); m.className = 'meta'; d.appendChild(m); tl.appendChild(d); fillMeta(m, p, i); });
}
function fillMeta(m, p, i) { m.innerHTML = `<b>${i + 1}</b> · ${p.d >= 99 ? 'hold' : p.d + 't'}${p.hit ? ' <span class="tag">hit</span>' : ''}${p.smear ? ' <span class="tag">smear</span>' : ''}${p.gone ? ' <span class="tag">gone</span>' : ''}`; }
function refreshTimelineCell(i) { const c = $('timeline').children[i]; if (!c) return buildTimeline(); c.replaceChild(thumb(i), c.firstChild); fillMeta(c.lastChild, poseAt(i), i); }
function markTimeline() { [...$('timeline').children].forEach((c, i) => c.classList.toggle('cur', i === S.fi)); const c = $('timeline').children[S.fi]; if (c) c.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }

// ---------------------------------------------------------------- the inspector: every field of the frame
const SEL = { headK: ['', 'back', 'level', 'nod', 'tuck', 'lie'], face: ['', 'n', 'atk', 'hurt', 'dead', 'blink'], hand: ['', 'grip', 'fist', 'open', 'splay'], bend: ['', '1', '-1'], bow: ['', 'nock', 'draw', 'rest'] };
const FIELDS = [
  ['Timing', [['d', 'num', 'ticks at 60/s; 99 = held until the game moves on']]],
  ['Body', [['hip', 'vec', ['x', 'height']], ['lean', 'num', '° + forward'], ['tw', 'num', 'chest twist to camera'], ['open', 'num', 'chest square to camera 0..1.5'], ['sy', 'num', 'shoulder lift'], ['br', 'num', 'breath 0..1'], ['air', 'bool', 'feet may leave the floor'], ['pk', 'num', 'coat front kick']]],
  ['Head', [['headK', 'sel', SEL.headK, 'blank = from the lean'], ['hd', 'num', 'head angle added'], ['ha', 'num', 'head angle (blank = lean × 0.6 + hd)'], ['hy', 'num', 'head drop px'], ['face', 'sel', SEL.face], ['bun', 'num', 'bun bounce px']]],
  ['Sword arm (near)', [['an', 'vec', ['upper°', 'bend°'], 'FK: angles (0 = down, + = ahead)'], ['hn', 'vec', ['x', 'y'], 'IK: hand from the shoulder (wins over an)'], ['elN', 'bool', 'elbow bends the other way (IK)'], ['handN', 'sel', SEL.hand]]],
  ['Far arm', [['af', 'vec', ['upper°', 'bend°']], ['hf', 'vec', ['x', 'y']], ['elF', 'bool'], ['afFront', 'bool', 'drawn in front of the body'], ['handF', 'sel', SEL.hand]]],
  ['Legs', [['fn', 'vec', ['x', 'height', 'pitch'], 'near foot: ankle and toe pitch (+ = toes down)'], ['ff', 'vec', ['x', 'height', 'pitch'], 'far foot'], ['kn', 'sel', SEL.bend, 'near knee bend (blank = -1)'], ['kf', 'sel', SEL.bend, 'far knee bend']]],
  ['Weapon', [['w', 'num', '° 0 = level ahead, 90 = up (snapped)'], ['wo', 'vec', ['x', 'y'], 'grip offset from the fist, px'], ['grip2', 'bool', 'both hands on the grip'], ['hit', 'bool', 'deals damage this frame'], ['smear', 'json', '1, or [from°, to°]: the swing smear'], ['rem', 'bool', 'smear remnant'], ['gone', 'bool', 'thrown: not in the hand'], ['crack', 'bool', 'whip crack'], ['bow', 'sel', SEL.bow], ['lash', 'json', 'whip: [[x, y], ...] × lash length']]],
  ['Coat', [['cw', 'num', 'sweep ° (+ streams behind)'], ['scab', 'num', 'scabbard swing (blank = auto)'], ['coatA', 'json', 'tail angles (blank = auto)'], ['panA', 'json', 'front panel angles (blank = auto)']]],
];
const ALLKEYS = FIELDS.flatMap(([, fs]) => fs.map((f) => f[0]));
let INPUTS = [];
function setField(k, v) { edit((w) => { const p = w.frames[S.fi]; if (v === undefined) delete p[k]; else p[k] = v; if (k === 'hn' && v) delete p.an; if (k === 'hf' && v) delete p.af; }, { full: false }); }
function buildInspector() {
  const box = $('insp'); box.innerHTML = ''; INPUTS = [];
  const head = document.createElement('div'); head.className = 'help'; head.innerHTML = 'Blank = the default (shown faintly). Drag joints on the stage, or type here.'; box.appendChild(head);
  for (const [title, fs] of FIELDS) {
    const h = document.createElement('h3'); h.textContent = title; box.appendChild(h);
    for (const [k, type, a, b] of fs) {
      const row = document.createElement('div'); row.className = 'f'; const lab = document.createElement('span'); lab.textContent = k; row.appendChild(lab);
      const v = document.createElement('span'); v.className = 'v'; row.appendChild(v); const note = type === 'sel' || type === 'vec' ? b : a;
      if (type === 'num') { const i = num(); i.onchange = () => setField(k, i.value === '' ? undefined : +i.value); v.appendChild(i); INPUTS.push({ k, type, els: [i] }); }
      else if (type === 'vec') { const els = a.map((t) => { const i = num(); i.title = t; i.onchange = () => { const vals = els.map((e) => e.value); if (vals.every((s) => s === '')) return setField(k, undefined); const cur = poseAt(S.fi)[k] || []; setField(k, vals.map((s, j) => (s === '' ? +(cur[j] || 0) : +s))); }; v.appendChild(i); return i; }); INPUTS.push({ k, type, els }); }
      else if (type === 'bool') { const i = document.createElement('input'); i.type = 'checkbox'; i.onchange = () => setField(k, i.checked ? (k === 'air' ? true : 1) : undefined); v.appendChild(i); INPUTS.push({ k, type, els: [i] }); }
      else if (type === 'sel') { const s = document.createElement('select'); for (const o of a) { const e = document.createElement('option'); e.value = o; e.textContent = o || '(auto)'; s.appendChild(e); } s.onchange = () => setField(k, s.value === '' ? undefined : k === 'kn' || k === 'kf' ? +s.value : s.value); v.appendChild(s); INPUTS.push({ k, type, els: [s] }); }
      else if (type === 'json') { const i = document.createElement('input'); i.className = 'txt'; i.onchange = () => { if (i.value.trim() === '') return setField(k, undefined); try { setField(k, JSON.parse(i.value)); i.classList.remove('bad'); } catch { i.classList.add('bad'); } }; v.appendChild(i); INPUTS.push({ k, type, els: [i] }); }
      if (note) { const n = document.createElement('span'); n.className = 'note'; n.textContent = note; v.appendChild(n); }
      if (k === 'an' || k === 'af') { const s = k === 'an' ? 'N' : 'F', bt = document.createElement('button'); bt.textContent = '→ IK'; bt.title = 'Hold this arm by its hand position (hn / hf) instead of its angles'; bt.onclick = () => { const g = solve(poseAt(S.fi)), a2 = s === 'N' ? g.armN : g.armF; setField(s === 'N' ? 'hn' : 'hf', [r1(a2.hand[0] - a2.sh[0]), r1(a2.hand[1] - a2.sh[1])]); buildInspector(); }; v.appendChild(bt); }
      box.appendChild(row);
    }
  }
  const h = document.createElement('h3'); h.textContent = 'Raw frame (JSON)'; box.appendChild(h);
  const ta = document.createElement('textarea'); ta.id = 'rawTa'; box.appendChild(ta);
  const bt = document.createElement('button'); bt.textContent = 'Apply JSON'; bt.onclick = () => { try { const v = JSON.parse(ta.value); if (!v || typeof v !== 'object' || Array.isArray(v)) throw 0; edit((w) => { w.frames[S.fi] = v; }); ta.classList.remove('bad'); } catch { ta.classList.add('bad'); } }; box.appendChild(bt);
  const other = Object.keys(raw() || {}).filter((k) => !ALLKEYS.includes(k)); if (other.length) { const n = document.createElement('div'); n.className = 'help'; n.textContent = 'Other fields on this frame: ' + other.join(', '); box.appendChild(n); }
  refreshInspectorValues();
}
function num() { const i = document.createElement('input'); i.type = 'number'; i.step = 'any'; return i; }
const fmt = (v) => (typeof v === 'number' ? String(r1(v)) : v === undefined ? '' : String(v));
function refreshInspectorValues(light) {
  const p = raw(), pose = poseAt(S.fi); if (!p) return;
  for (const { k, type, els } of INPUTS) {
    const v = p[k], eff = pose[k];
    if (type === 'num') { els[0].value = v === undefined ? '' : fmt(v); els[0].placeholder = fmt(eff); }
    else if (type === 'vec') els.forEach((e, j) => { e.value = v === undefined ? '' : fmt(v[j]); e.placeholder = eff ? fmt(eff[j]) : ''; });
    else if (type === 'bool') els[0].checked = !!v;
    else if (type === 'sel') els[0].value = v === undefined ? '' : String(v);
    else if (type === 'json') { if (document.activeElement !== els[0]) els[0].value = v === undefined ? '' : JSON.stringify(v); els[0].placeholder = eff !== undefined ? JSON.stringify(eff.map ? eff.map((x) => (Array.isArray(x) ? x : r1(x))) : eff) : ''; }
  }
  if (!light) { const ta = $('rawTa'); if (ta && document.activeElement !== ta) ta.value = JSON.stringify(p, null, 1); }
}

// ---------------------------------------------------------------- frame tools
const UPPER = ['lean', 'tw', 'open', 'sy', 'br', 'hd', 'ha', 'headK', 'hy', 'face', 'bun', 'an', 'hn', 'af', 'hf', 'elN', 'elF', 'handN', 'handF', 'afFront', 'w', 'wo', 'grip2', 'smear', 'hit', 'rem', 'gone', 'crack', 'bow', 'lash'];
const LOWER = ['hip', 'fn', 'ff', 'kn', 'kf', 'air', 'pk'];
const WEAPON = ['w', 'wo', 'grip2', 'smear', 'lash', 'bow'];
function pasteInto(dst, src) {
  const f = $('sFilter').value; if (f === 'all') return clone(src);
  const keys = f === 'upper' ? UPPER : f === 'lower' ? LOWER : WEAPON, out = { ...dst };
  for (const k of keys) { delete out[k]; if (src[k] !== undefined) out[k] = clone(src[k]); } return out;
}
function copyFrame() { S.clip = clone(raw()); flash('Frame copied'); }
function pasteHere() { if (!S.clip) return flash('Nothing copied yet'); edit((w) => { w.frames[S.fi] = pasteInto(w.frames[S.fi], S.clip); }); }
function pasteNext() { if (!S.clip) return flash('Nothing copied yet'); edit((w) => { const i = S.fi + 1; w.frames[i] = pasteInto(w.frames[i] || clone(w.frames[S.fi]), S.clip); S.fi = i; }); markTimeline(); }
function insertAfter() { if (!S.clip) return flash('Nothing copied yet'); edit((w) => { w.frames.splice(S.fi + 1, 0, pasteInto(clone(w.frames[S.fi]), S.clip)); S.fi++; }); }
function dup() { edit((w) => { w.frames.splice(S.fi + 1, 0, clone(w.frames[S.fi])); S.fi++; }); }
function del() { if (frames().length < 2) return flash('An animation needs at least one frame'); edit((w) => { w.frames.splice(S.fi, 1); S.fi = Math.min(S.fi, w.frames.length - 1); }); }
function move(d) { const j = S.fi + d; if (j < 0 || j >= frames().length) return; edit((w) => { const f = w.frames.splice(S.fi, 1)[0]; w.frames.splice(j, 0, f); S.fi = j; }); }
function copyAnim() { S.clipAnim = clone(frames()); flash(`Copied ${S.clipAnim.length} frames of ${S.name}`); }
function pasteAnim() { if (!S.clipAnim) return flash('No animation copied yet'); edit((w) => { const f = $('sFilter').value; w.frames = f === 'all' ? clone(S.clipAnim) : S.clipAnim.map((src, i) => pasteInto(w.frames[i] || clone(w.frames[w.frames.length - 1]), src)); S.fi = Math.min(S.fi, w.frames.length - 1); }); }
function revert() {
  if (!isMod(S.name) && JSON.stringify(BASE[S.name]) === JSON.stringify(CODE[S.name])) return flash('Nothing to revert');
  pushUndo();
  if (isMod(S.name)) delete EDIT[S.name];                                                    // back to what the repo has
  else EDIT[S.name] = { ...clone(CODE[S.name]), reset: true };                                // the repo's saved edits: back to the code's own keys
  S.fi = Math.min(S.fi, frames().length - 1); changed(true); flash(EDIT[S.name] ? 'Back to the frames keyed in code (Save to drop the saved edits)' : 'Edits thrown away');
}
let flashT = 0; function flash(t) { const b = $('banner'); b.hidden = false; b.textContent = t; clearTimeout(flashT); flashT = setTimeout(() => { b.hidden = true; resize(); }, 2200); resize(); }

// ---------------------------------------------------------------- save and open
function exportObj() {
  const anims = {}; for (const n of NAMES) if (isMod(n)) { const w = EDIT[n]; anims[n] = w.reset ? { reset: true } : { loop: w.loop, frames: w.frames }; }
  return { format: FORMAT, version: VERSION, about: 'Hero animation edits from the Vesperwrithe animator (tools/animator/index.html). To apply them to the repo: node tools/anim_import.mjs <this file>, then node tools/bake.mjs. Each entry replaces that animation\'s frames; field meanings are in docs/ANIMATOR.md.', savedAt: new Date().toISOString(), anims };
}
// Saved through the page's own download feature when the animator runs as a hosted claude.ai page (where plain
// downloads are blocked), else as an ordinary download; if neither is allowed, the JSON is offered to copy.
async function save() {
  const o = exportObj(), n = Object.keys(o.anims).length; if (!n) return flash('No animation has been changed yet');
  const text = JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]{}]*?)\s+\]/g, (m, s) => '[' + s.replace(/\s*\n\s*/g, ' ') + ']') + '\n';
  const d = new Date(), pad = (v) => String(v).padStart(2, '0'), filename = `vesperwrithe-hero-anims-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.json`;
  const done = `Saved ${n} animation${n > 1 ? 's' : ''}: ${Object.keys(o.anims).join(', ')}`;
  if (window.claude && window.claude.use) {
    let dl = null; try { dl = await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]); } catch { dl = null; }
    if (dl) { try { await dl.save({ filename, data: text }); return flash(done); } catch { /* declined or refused: offer it to copy */ } }
    return offerCopy(text, filename);
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); flash(done);
}
function offerCopy(text, filename) {
  clearTimeout(flashT); const b = $('banner'); b.hidden = false; b.textContent = `The download did not go through. Copy the JSON and save it as ${filename}: `;
  const c = document.createElement('button'); c.textContent = 'Copy JSON';
  c.onclick = async () => { try { await navigator.clipboard.writeText(text); c.textContent = 'Copied'; } catch { ta.hidden = false; ta.select(); c.textContent = 'Press Ctrl+C'; } };
  const x = document.createElement('button'); x.textContent = 'Close'; x.onclick = () => { b.hidden = true; resize(); };
  const ta = document.createElement('textarea'); ta.value = text; ta.hidden = true; ta.style.cssText = 'display:block;width:100%;height:120px;margin-top:6px';
  b.append(c, x, ta); resize();
}
function load(o, quiet) {
  if (!o || o.format !== FORMAT || !o.anims) return flash('That file is not a hero animation export');
  pushUndo(); const skip = [];
  for (const [n, v] of Object.entries(o.anims)) { if (!RAW[n]) { skip.push(n); continue; } EDIT[n] = v.reset ? { ...clone(CODE[n]), reset: true } : { frames: clone(v.frames), loop: v.loop ?? BASE[n].loop }; }
  changed(true); if (!quiet) flash(`Opened ${Object.keys(o.anims).length - skip.length} animations` + (skip.length ? ` (skipped, not in the game: ${skip.join(', ')})` : ''));
}
$('bLoad').onclick = () => $('fileIn').click();
$('fileIn').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { load(JSON.parse(await f.text())); } catch { flash('Could not read that file as JSON'); } e.target.value = ''; };

// ---------------------------------------------------------------- wiring
$('bPrev').onclick = () => go(S.fi - 1); $('bNext').onclick = () => go(S.fi + 1); $('bPlay').onclick = play;
$('bUndo').onclick = undo; $('bRedo').onclick = redo; $('bSave').onclick = save;
$('bCopy').onclick = copyFrame; $('bPaste').onclick = pasteHere; $('bPasteNext').onclick = pasteNext; $('bInsert').onclick = insertAfter;
$('bDup').onclick = dup; $('bDel').onclick = del; $('bLeft').onclick = () => move(-1); $('bRight').onclick = () => move(1);
$('bCopyAnim').onclick = copyAnim; $('bPasteAnim').onclick = pasteAnim; $('bRevert').onclick = revert;
$('cLoop').onchange = (e) => edit((w) => { w.loop = e.target.checked; });
$('rZoom').oninput = (e) => setZoom(+e.target.value);
for (const id of ['cSprite', 'cRig', 'cWeapon', 'cOnion', 'cGrid']) $(id).onchange = draw;
addEventListener('keydown', (e) => {
  const t = e.target; if (t && (t.tagName === 'INPUT' && t.type !== 'checkbox' && t.type !== 'range' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
  const c = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (k === 'arrowleft') go(S.fi - 1); else if (k === 'arrowright') go(S.fi + 1); else if (k === ' ') play();
  else if (c && k === 'z') e.shiftKey ? redo() : undo(); else if (c && k === 'y') redo();
  else if (c && k === 'c') copyFrame(); else if (c && k === 'v') e.shiftKey ? pasteNext() : pasteHere();
  else if (c && k === 's') save();
  else return;
  e.preventDefault();
});
addEventListener('resize', resize);
addEventListener('beforeunload', (e) => { if (NAMES.some(isMod)) { e.preventDefault(); e.returnValue = ''; } });

// unsaved work from the last visit
try {
  const st = JSON.parse(localStorage.getItem(STORE) || 'null');
  if (st && st.edit && Object.keys(st.edit).length) {
    const b = $('banner'); b.hidden = false; b.innerHTML = `Unsaved edits from your last visit (${Object.keys(st.edit).join(', ')}). `;
    const y = document.createElement('button'); y.textContent = 'Restore'; y.onclick = () => { b.hidden = true; load({ format: FORMAT, anims: Object.fromEntries(Object.entries(st.edit).map(([n, v]) => [n, v])) }, true); S.undo.length = 0; if (RAW[st.name]) select(st.name); resize(); };
    const n = document.createElement('button'); n.textContent = 'Discard'; n.onclick = () => { b.hidden = true; localStorage.removeItem(STORE); resize(); };
    b.append(y, n);
  }
} catch { /* nothing stored */ }
window.__animator = { S, EDIT, select, go, exportObj, load, dragTo, raw, poseAt, changed };
select('idle'); resize();
