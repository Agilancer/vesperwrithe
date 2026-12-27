// The five of the soldiery who go in full harness (ironsword.mjs, ironhalberd.mjs, boneguard.mjs, risewarden.mjs, sluiceguard.mjs): men on
// the red line's bones (./_guard.mjs) inside plate. What they share is here: the shut helm's stuffs, the breastplate, the lames
// over the hips, the gorget, a tabard, a torn short cape.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, SKIRT, CAPE, PLUME, fold, drawRings, FG, surf, haft, flatOf, board, off, smooth, strand } from './_guard.mjs';
import { Img } from '../../../px.mjs'; import { leg, arm, pauldron, metal, nq } from '../../panoply/body.mjs';
export * from './_guard.mjs';
const { add } = V3;
export const DARK = PAL.PHOBOS.plate, BONE = PAL.PHOBOS.bone, ROYAL = PAL.PHOBOS.royal, FROST = PAL.PHOBOS.frost, FOREST = PAL.PHOBOS.forest, GREY = PAL.PHOBOS.grey, VOID = PAL.PHOBOS.black[0];
export const CUTS = [0.24, 0.74, 0.965];
export const S = { dark: mat(DARK, 3, CUTS), bright: mat(DARK, 4, CUTS), bone: mat(BONE, 3, [0.2, 0.62, 0.95]), blue: mat(FROST, 3, [0.24, 0.72, 0.96]), royal: mat(ROYAL, 3, [0.14, 0.7, 0.97]), forest: mat(FOREST, 3, [0.14, 0.66, 0.96]), grey: mat(GREY, 2, [0.12, 0.66, 0.96]), void: mat([VOID, PAL.PHOBOS.black[1], PAL.PHOBOS.black[2], PAL.PHOBOS.black[3]], 1) };
// a breastplate: a keel down it, a roll at the neck, a lap at the waist, a belt under it. P: its mat, T: [dark, mid, lit] of its edges
export const cuirass = (P, T, o = {}) => ({ u, s, as, full, v }) => {
  if (u < 1.6) return P(v, -2); if (u < 3.9) return as < 1.7 ? GD[u > 2.7 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0);
  if (u > 16.2) return P(v, -1); if (as > full * 0.3) return P(v, -1); if (u > 14.9) return T[v > 0.4 ? 2 : 1];
  if (o.mark) { const q = o.mark(s, u, v); if (q) return q; }
  const lap = 8.2 - as * 0.5; if (Math.abs(u - lap) < 0.45) return P(0, -1); if (o.keel !== 0 && as < 0.55) return P(v + 0.3, u < lap ? 0 : 1); return P(v + (s < 0 ? 0.08 : -0.1), u < lap ? -1 : 0); };
// lames over the hips: hoops of plate, each with a dark lap under it and a lit lip
export const FAULD = (P, T, o = {}) => SKIRT(o.id || 'fauld', { when: (p) => Math.abs(p.lean ?? 0) < 74 || o.keep, a0: -150, a1: 140, n: 10, kn: 4, u: 2.7, rf: 5.6, rs: 7, len: o.len ?? 8.4, flare: 0.5, g: 0.9, paint: (q) => { const l = o.lame ?? 2.9, e = ((q.end % l) + l) % l; if (q.back) return P(q.v, -2); if (q.end < 1.1) return T[q.v > 0.45 ? 2 : 1]; if (e > l - 0.95) return P(0, -1); return P(q.v + (e < 1 ? 0.2 : 0), 0); } });
export const gorget = (P, o = {}) => (c) => drawRings(c.V, c.gf, [[15, 5.2, 6.9, 0.4], [16.8, 4.6, 5.7, 0.2], [18.5, 3.8, 4.5, 0]], (q) => (q.back ? 0 : o.T && q.i < 0.5 ? o.T[q.v > 0.45 ? 2 : 1] : P(q.v, q.i > 1.3 ? 0 : -1)), FG.collar, { bias: o.bias ?? 4 });
// a tabard's skirts, before and behind, a pale hem on each
export const TAB = (C, hem, o = {}) => [SKIRT('tabB', { a0: 122, a1: 220, n: 5, kn: 6, u: 3, rf: 5.6, rs: 7.2, len: o.back ?? 14, flare: 0.5, paint: fold(C, { hem: [1.3, hem], pl: 1.7, dv: -0.2, both: 1 }) }), SKIRT('tabF', { a0: -60, a1: 96, n: 8, kn: 6, u: 3, rf: 6.2, rs: 7.4, len: o.len ?? 16, flare: 0.42, bias: 2, paint: o.paint || fold(C, { hem: [1.3, hem], pl: 1.8, off: 0.4, line: o.line }) })];
// a short cape with a torn hem
export const RAG = (C, o = {}) => CAPE('cape', { a0: 88, a1: 236, rs: 9, flare: 1.5, behind: 7.4, len: o.len ?? 22, rag: (a) => { const t = (a * (o.teeth ?? 4.4)) % 1; return Math.abs(t - 0.5) * (o.deep ?? 7) * (0.6 + 0.4 * Math.sin(a * 17)); }, paint: fold(C, { both: 1, dv: o.dv ?? -0.24, pl: 2, line: C, ...(o.hem ? { hem: [1.2, o.hem] } : {}) }) });
// his legs and arms are the knights' own plates (../../panoply/body.mjs), worn at a man's size: M their steel, T what they are edged in
// (null: nothing), D what is under them; pauld: the shoulder's plates, pauldF: how the far one differs
export const plates = (M, T, D, o = {}) => ({ M, trim: T, under: D, wear: 0, knee: 4.4, toe: 8.4, legG: 0.92, armG: 0.94, tassets: { len: 0.5, r: 5.6 }, ...o,
  legsBy: (c, L, far) => leg(c, L, far),
  armsBy: (c, A, far) => { arm(c, A, far, (far ? c.p.handF : c.p.handN) || (far ? (c.p.both !== undefined || c.s.gripF ? 'fist' : 'open') : c.p.wn === null ? 'open' : 'fist')); pauldron(c, A, far, { r: 5.4, n: 2, len: 2.6, ...(o.pauld || {}), ...(far ? o.pauldF || {} : {}) }); } });
export const GAUNT = (R) => [R[1], R[2], R[3], R[4], R[5]];
export const FEET = { fn: [6.6, 0, 0], ff: [-6.6, 0, 0] };

// ---------------------------------------------------------------- how their clips are told (./_clips.mjs has the way of it)
import { blow, march, backOf, dart, maker, arc, crest, flat } from './_clips.mjs';
export { blow, march, backOf, dart, arc, crest, flat };
// a blow's box may be given as the stretch of the weapon that bites ({ s0, s1, from }): it is then measured off the picture itself
const measured = (C) => { for (const c of Object.values(C)) { const was = c.after; c.after = (a, rig) => { a.X.forEach((x, i) => { if (x.hit && !Array.isArray(x.hit)) x.hit = a.frames[i].hit; }); if (was) was(a, rig); }; } return C; };
export const make = (RIG, CLIPS, shots) => maker(RIG, measured(CLIPS), shots);
// standing: plate settles from the top down and lifts again, the hands a beat behind. at(d, l, i): the key, d how far down he is, l the hands
export const breath = (at, dur = 8, n = 6) => ({ loop: 1, keys: Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [dur, at((1 - Math.cos(a)) / 2, (1 - Math.cos(a - 0.9)) / 2, i), {}]; }) });
// a guard of four clips: down into it, held, a blow taken on it, and up out of it. H: the held key, o: into, hit, out (what differs)
export const guards = (P, H, o = {}) => ({
  guardin: { keys: [[3, o.into || P(), {}], [4, P({ ...H, hip: [H.hip[0] - 0.4, H.hip[1] - 1] }), { ev: 'set', pt: o.at || [10, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => { const d = [0, 0.6, 0.9, 0.5][i]; return [7, P({ ...H, hip: [H.hip[0], H.hip[1] - d], hn: [H.hn[0], H.hn[1] - d, H.hn[2]], ...(H.hf ? { hf: [H.hf[0], H.hf[1] - d, H.hf[2]] } : {}), ...(o.each ? o.each(i, d) : {}) }), {}]; }) },
  guardhit: { keys: [[3, P({ ...H, ...o.hit }), {}], [6, P({ ...H, ...o.hit2 }), {}]] },
  guardout: { keys: [[4, o.out || o.into || P(), {}], [4, P({ hip: [-0.8, 31.6], lean: 3 }), {}]] } });
export const dead = (o) => ({ wn: null, handN: 'open', handF: 'open', ...o });
// a man who turns his back is drawn turned (p.about): his picture the other way round, so that what is before him in the game is behind him here
export const about = (RIG) => { const fig = RIG.figure; RIG.figure = (p, o) => { const q = fig(p, o); if (!p.about) return q; const a = q.img, im = new Img(a.w, a.h); for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) im.d[y * a.w + x] = a.d[y * a.w + a.w - 1 - x]; return { ...q, img: im, ox: a.w - 1 - q.ox }; }; return RIG; };
