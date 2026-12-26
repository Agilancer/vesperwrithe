// The Other Straker (a new kind, the last of the Inverted Keep): the one in the water, who beat the lord of the castle as well, and sat down on his chair for a minute.
// He is Straker, and nobody has drawn him again: every frame is the hero's own (tools/art/hero.mjs: his bones, his keys, his face), in other cloth. His coat has gone pale and his hair
// with it, his scarf is a king's red, there is a crown on him that he has stopped noticing, and he carries the sword that was made in a mirror (Thousandfold Vesper, src/arms.js sword69).
// Only what the hero never does is keyed here: how he sits. His fight is src/foes/redo/other.js. Bake him again when the hero is baked.
import { bakeHero, drawHero, ANGLES } from '../../../hero.mjs';
import { weaponFrame } from '../../../packs/arms.mjs';
import { WEAPONS } from '../../../../../src/arms.js';
import { prepAnim, base } from '../../../straker/moves.mjs';
import { Img } from '../../../px.mjs';
import { ARMS, ENV, FOES_GARRISON as GARRISON, HERO, INK } from '../../../palette.mjs';
const SWORD = 'sword69', W = WEAPONS[SWORD], { floor, round, max, min } = Math;
// ---- his cloth: each ramp of the hero's laid over with another, step for step
const pick = (R, a) => a.map((i) => R[i]), OVER = { coat: [1, 2, 3, 4, 5, 5].map((i) => GARRISON.porcelain[i]), lining: pick(ARMS.crimson, [1, 2, 3]), scarf: pick(ENV.carpet, [1, 2, 3, 4, 5]), shirt: pick(GARRISON.black, [1, 2, 3, 4]), trouser: pick(GARRISON.black, [0, 1, 2, 3]),
  leather: pick(GARRISON.black, [0, 1, 2, 3, 4]), glove: pick(ARMS.crimson, [0, 1, 2, 3]), hair: ARMS.silver, buzz: pick(ARMS.silver, [0, 1, 2]) };
const SWAP = new Map(); for (const [k, to] of Object.entries(OVER)) HERO[k].forEach((c, i) => SWAP.set(c, to[i]));
const reclothe = (img) => { for (let i = 0; i < img.d.length; i++) { const c = SWAP.get(img.d[i]); if (c !== undefined) img.d[i] = c; } return img; };
// ---- the crown: a plain gilt band of four points, a size too large, down over one ear. Laid on the crown of his head, in whole pixels, by where his eye is
const G = HERO.gold, CROWN = ['g...g..g..g', 'gG.gG.gG.gG', 'GLGLGrGLGGd', 'dGGGGGGGGd.'], KEY = { g: G[3], G: G[2], L: G[4], d: G[1], r: ARMS.crimson[3] };
function crown(F, eye, at) { const x0 = F.ox + (at ? at[0] : floor(eye[0]) - 10), y0 = F.oy + (at ? at[1] : floor(eye[1]) - 9); const put = (x, y, c) => F.img.px(x, y, c); CROWN.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; for (const [a, b] of [[1, 0], [-1, 0], [0, -1]]) if (!(F.img.get(x0 + i + a, y0 + j + b) >>> 24)) put(x0 + i + a, y0 + j + b, INK); })); CROWN.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') put(x0 + i, y0 + j, KEY[c]); })); }
const EYE = { level: 0, nod: 0, tuck: 0 };
// ---- one picture of him: the smear behind, the body, the crown, the sword in his hand
const swords = new Map(), sword = (ai) => { if (!swords.has(ai)) { const F = weaponFrame(SWORD, ai); reclothe(F.img); swords.set(ai, F); } return swords.get(ai); };
function whole(H, o) {   // H: the hero's frame (img, ox, oy, anchors); o: { ai, trail, crown }
  const P = 100, im = new Img(H.img.w + P * 2, H.img.h + P * 2), ox = H.ox + P, oy = H.oy + P, F = { img: im, ox, oy }, body = reclothe(H.img.crop(0, 0, H.img.w, H.img.h)), hd = H.anchors.hand;
  const S = o.ai >= 0 ? sword(o.ai) : null, lay = () => { if (S) im.blit(S.img, ox + floor(hd[0]) - S.ox, oy + floor(hd[1]) - S.oy); };
  if (o.trail) im.blit(o.trail.img, ox - o.trail.ox, oy - o.trail.oy); if (o.behind) lay(); im.blit(body, P, P); if (o.cast) crown(F, 0, o.cast); else if (o.crown && H.anchors.eye) crown(F, H.anchors.eye); if (!o.behind) lay(); return F;
}
export function bakeKind() {
  const B = bakeHero(), by = new Map(B.preview.map((p) => [`${p.name}_${p.i}`, p])), trails = new Map(B.atlas.items.filter((q) => /^t_/.test(q.name)).map((q) => [q.name, q])), TS = B.tsets[W.tset], clips = {};
  // a clip of the hero's as this one plays it. d: its lengths; at: which of his frames; w: 1 the sword is in his hand though the hero's is not (it is his fighting hand's, held as `ai`)
  const take = (name, src, o = {}) => { const an = B.anims[src], at = o.at || an.frames.map((_, i) => i), ts = /^(slash|thrust)_/.test(src) ? B.tsets[o.set || W.tset] : null;
    clips[name] = { frames: at.map((i) => { const p = by.get(`${src}_${i}`), ai = o.ai !== undefined ? o.ai : an.wm[i], own = o.trail && o.trail[i], tr = own ? own[0] : ts && ts.trails[src] && ts.trails[src][i], q = tr && trails.get(tr); return whole({ img: p.img, ox: p.ox, oy: p.oy, anchors: { ...p.F.anchors } }, { ai: own ? -1 : ai, trail: q && (own ? { img: q.img, ox: q.ox - own[1], oy: q.oy - own[2] } : q), behind: o.ai >= 0 || (an.wb && an.wb[i]), crown: 1, cast: o.cast && o.cast(i) }); }),
      dur: o.d || at.map((i) => min(60, an.dur[i])), loop: !!o.loop, ...(ts || o.hits ? { hit: Object.fromEntries(at.map((i, k) => [k, (o.hits || ts.hit[src])[i]]).filter(([, v]) => v)) } : {}), ...(o.more || {}) }; };
  const low = 13, held = 22;   // the sword carried: laid back against his shoulder while he stands, trailed behind him when he goes
  take('idle', 'idle', { ai: low, loop: true }); take('walk', 'run', { ai: held, loop: true, d: Array(16).fill(3) }); take('stop', 'stop', { ai: low });
  take('jump', 'jump', { ai: held, d: [16, 5, 5, 5, 60] }); take('fall', 'fall', { ai: held, d: [4, 4, 4, 4, 4, 4], loop: true }); take('land', 'land', { ai: low, d: [4, 4, 5, 5] }); take('back', 'dash', { ai: held });
  take('cut', 'slash_stand', { d: [16, 12, 3, 3, 3, 3, 6, 9, 8] }); take('stab', 'stab_stand', { ai: 0, d: [28, 3, 6, 9, 8], trail: { 1: ['t_thrust42_stand_2', -7, -9] }, hits: { 1: [14, -47, 62, 8], 2: [14, -46, 66, 7] } });   // (at the height of a man's breast: get down)
  take('low', 'thrust_crouch', { set: 'thrust42', d: [16, 12, 3, 4, 7, 8, 7, 6] }); take('rise', 'slash_air', { d: [10, 10, 3, 3, 3, 3, 5, 6, 6] });
  take('slide', 'slide', { ai: 19, d: [20, 4, 4, 4, 4, 60] }); take('heel', 'heel', { ai: -1, d: [3, 3, 3, 3, 60] }); take('duck', 'crouch', { ai: low, loop: true }); take('hurt', 'hurt', { ai: low, d: [4, 6, 10] });
  // (thrown off his feet he loses it: it goes up from his head, and lies behind him while he does)
  take('fly', 'deathAir', { ai: -1, d: [4, 4, 7, 5, 5, 60], cast: (i) => [0, [-26, -66], [-33, -61], [-38, -54], [-42, -46], [-44, -38]][i] }); take('down', 'deathLand', { ai: -1, cast: (i) => [-50, [-20, -4, -8, -4, -4, -4, -4][i]], d: [3, 4, 5, 5, 6, 8, 60] }); take('up', 'crouchOut', { ai: low, d: [10, 8] });
  // ---- how he sits: the origin is the cushion he sits on, his back in one corner of the chair and his boots in the other
  const SIT = { hip: [-9, 5.4], lean: -34, yaw: 48, syF: -3, headK: 'level', fn: [17, 3.4, -14], ff: [7, 3.6, 0], kf: 1, an: [-34, 62], handN: 'open', af: [58, 34], handF: 'open', face: 'n', cw: 30, fl: 0 };
  let coat = null; const seat = (name, keys, o = {}) => { const A = prepAnim(keys.map((k) => ({ ...SIT, ...k })), { ...o, coat: { k: 1, pre: 8, rip: 0, freq: 0, pull: 0, damp: 0.7 } }); coat ||= A.frames[0].cloth; for (const p of A.frames) p.cloth = coat; clips[name] = { frames: A.frames.map((p) => { const H = drawHero(p); return whole({ img: H.img, ox: H.ox, oy: H.oy, anchors: H.anchors }, { ai: -1, crown: 1 }); }), dur: A.dur, loop: !!o.loop }; };
  seat('sit', [{ d: 34 }, { d: 26, lean: -33.4, hip: [-9, 5.6], br: 1 }, { d: 30, lean: -33, hip: [-9, 5.7], br: 2 }, { d: 26, lean: -33.4, hip: [-9, 5.6], br: 1 }], { loop: true });
  seat('sit_talk', [{ d: 10, af: [70, 60], handF: 'splay' }, { d: 14, af: [84, 40], handF: 'splay', br: 1 }, { d: 12, af: [66, 66], handF: 'open', br: 2 }], { loop: true });
  return { clips };
}
