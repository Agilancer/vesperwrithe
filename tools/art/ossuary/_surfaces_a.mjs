// The Ossuary Catacombs' surfaces (25: walls 11, floors 8, ceilings 6, no stairs), SURF builder. Roster (key, size, what and why):
// WALLS (the back wall behind him; each mean at 65 or under and p90 at 110 or under, so it stays under the floors' lit tops)
//  os_tufa_pick        64  the signature: golden tufa cut by pick, short tapered gouges in darker bands between soft lift ridges, scallops
//  os_loculi_tiers    128  four tiers of loculi cut in the tufa: tile-sealed, slab-sealed with worn marks, one smashed open on its bones
//  os_arcosolium_run  128  an arched tomb niche cut in the rock: the lunette's faded border, the rock-cut chest with strigils and a tabula
//  os_bone_ends        64  the monks' wall: the ENDS of long bones (femur heads, condyles, broken shafts) packed in 8 px courses
//  os_skull_band      128  bone-end courses broken by one band of skulls laid as building units between two cordons of long bones
//  os_vertebra_garland 128 swags of threaded vertebrae on a lime render, hung from sacrum bosses, a short drop at every boss
//  os_fresco_faded    128  catacomb painting on flaking plaster: red and green linear panels, vine scrolls, doves with a sprig
//  os_lamp_niches     128  small round-headed lamp niches cut in staggered rows, each black with the soot that licked up out of it
//  os_pilgrim_plaster 128  tufa patched with old plaster, the plaster scratched with pilgrims' crosses, palms and illegible names
//  os_stone_ossuaries 128  lidded limestone bone-boxes stacked in 16 px rows: gabled and flat lids, rosettes, marks, one lid off
//  os_spoil_fall      128  a fall of the gallery: tumbled cut blocks of tufa at all angles, bedding tilted, rubble and dust packed between
// FLOORS (the ground in section: row 0 is where he walks; the game shows the top 32 rows)
//  os_floor_channel    64  worn tufa: a polished lip, the foot-channel worn smooth and dark under it, bedded rock below
//  os_floor_formae    128  formae: floor graves under thin cover slabs, two tiers deep in the rock, long bones lying in the cuts
//  os_floor_bonemeal   64  bone-meal: a pale crust of bone dust over laminated sweepings and grit, splinters lying flat in it
//  os_floor_knuckles   64  knucklebone paving: short bones set on end like setts in lime, their worn ends the walking line
//  os_floor_signinum   64  broken tile and pink mortar (opus signinum) skimmed smooth, lamp-oil drips soaked down into it
//  os_floor_seep       64  a seep: a thin skin of water lying level on wet dark tufa, the wet running down in streaks
//  os_floor_cut_lifts  64  the steps' mass: a grey hard-crust tread over golden tufa cut down in stepped lifts by the diggers
//  os_floor_fall       64  the rubble of a fall: angular tufa lumps packed in dust, their tops the uneven but solid walk
// CEILINGS (soffits: the bottom rows meet the room's air; the game shows the bottom 32 rows)
//  os_ceil_barrel      64  the tufa barrel: pick strokes struck upward in fans, sooted toward the crown, a dark rounded lip
//  os_ceil_ribbed      64  a vault on real ribs: roll-moulded tufa ribs in 8 px voussoirs carrying coursed webs
//  os_ceil_smoke       64  the lamp ceiling: tufa black with lamp soot, pilgrims' names written in smoke, hook holes rusted
//  os_ceil_lucernarium 128 a lucernarium: a square shaft up through the rock, moonlight falling down its far wall in thin bands
//  os_ceil_stars       64  a painted vault of faded stars on a dark ground, the plaster flaking to tufa, a red border at the springing
//  os_ceil_bone_coffers 64 coffers framed in long bones, a rosette of finger bones round a vertebra in each, dark between
// Part A: the first five walls.
import { mkI, P, G, rect, idx, hash, lift, shade, blot, tufa, pores, pickBand, pickWall, boneEnd, skull, longBone, marks, crack, tagAt, gougeWall, knee, field, glyph,
  benchFace, lipY, plasterPatch, rampOf, TG, CR, DT, GB, BG, rng, tagSet, tags,
  BI, TF, LM, RU, FS, DP, OC, CP, CPP, HL, EA, BW, BC, BB, GF } from './_surfaces_kit.mjs';

// a rectangular niche cut in the rock (x, y, w, h): the lip over it and its east jamb in shadow, the west jamb lit, the sill lit
export function cutNiche(im, x, y, w, h, fill) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, fill(i, j));
  for (let i = -1; i <= w; i++) { lift(im, x + i, y - 1, -1); lift(im, x + i, y + h, 2); lift(im, x + i, y + h + 1, -1); }
  for (let j = 0; j < h; j++) { lift(im, x - 1, y + j, 1); lift(im, x + w, y + j, -2); }
}
// the shadow every built unit (tag set) throws on the dark gap under it and to its west
export function gapShade(im) { const S = im.w, sh = []; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!tagAt(im, x, y) && (tagAt(im, x, y - 1) || tagAt(im, x + 1, y))) sh.push([x, y]); for (const [x, y] of sh) lift(im, x, y, -1); }

// THE MAIN WALL and its alternate, one course grid: four benches (30, 24, 38, 36 px) whose staggered lips are the same in both, the
// strokes of each bench leaning the other way from the last, the third bench dressed in the coarse first cut (big bites). The two
// share their edge band (14..22 px, wavering) pixel for pixel, so they butt and alternate; inside it they differ: variant 0 keeps a
// damp stain under its third lip, a tide line crusted with lime and lime runs; variant 1 has spalled (a shell of the face come away along the bedding) and
// has a blocked opening rebuilt in small coursed tufa blocks.
const TUFA_YS = [6, 36, 60, 98];
// the rock's beds (strataMap): long, of uneven length, through the tile edges; one duller bed per bench, each at its own x. The
// alternate keeps every bed where it crosses the shared edge band and moves or drops them inside it, so a _a _b run has no period.
const TUFA_BEDS = [[17, 70, 116, 4, 1], [28, 12, 58, 3, -1], [47, 94, 98, 4, 1], [53, 52, 44, 3, -1], [79, 104, 70, 3, -1], [88, 30, 64, 4, 1], [113, 60, 112, 4, 1], [121, 2, 46, 3, -1]];
const TUFA_BEDS_B = [[17, 70, 116, 4, 1], [28, 12, 58, 3, -1], [47, 94, 62, 4, 1], [41, 50, 38, 3, 1, 3], [64, 36, 40, 3, -1], [79, 104, 46, 3, -1], [96, 58, 40, 4, 1, 5], [113, 60, 112, 4, 1], [121, 2, 46, 3, -1]];
function tufaFace(sseed, strata) { const S = 128, im = mkI(S); const r = benchFace(im, { b: 2.35, seed: 7, sseed, strata, ys: TUFA_YS, coarse: 2, dir0: 0, pores: 5, jit: 2.6, lipo: { min: 44, max: 90, step: 3, gaps: 0.3 } }); return [im, r.lips]; }
export function tufaPick(v) {
  const S = 128, [A, lips] = tufaFace(11, TUFA_BEDS), base = A.d.slice(), Fe = field(613, S, 4, 4, 4), edge = (x, y) => Math.min(x, S - 1 - x, y, S - 1 - y) < 17 + Fe(x, y) * 5;
  if (v) { const [B] = tufaFace(29, TUFA_BEDS_B); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!edge(x, y)) A.d[y * S + x] = B.d[y * S + x]; }
  const im = A;
  if (!v) {
    // the damp: water seeps out along the coarse bench and wets the rock under the third lip darker, up to a ragged tide line
    // crusted white with lime; under the crust the wet is darkest, and it fades out downward in a shallow band along the bedding,
    // never a round blot (all inside the shared edge band)
    const Fw = field(631, S, 5, 6, 3), Fv = field(632, S, 5, 8, 8), tide = (x) => { const u = (x - 62) / 36; return Math.abs(u) > 1 ? 999 : 68 + Fw(x, 0) * 3; }, side = (x) => Math.max(0, Math.abs((x - 62) / 36) - 0.8) * 4;
    for (let x = 26; x < 99; x++) { const t = tide(x); if (t > 200) continue; const ty = Math.round(t);
      for (let y = ty; y < S + 8; y++) { const f = (y - ty) / 10 + Fv(x, y) * 0.35 + side(x); if (f > 1) break; lift(im, x, y, f < 0.1 ? -2 : -1); }
      if (hash(x >> 1, 0, 633) < 0.75 - side(x) * 0.7) { P(im, x, ty - 1, idx(TG, hash(x, 1, 633) < 0.5 ? 2 : 2.6)); if (hash(x >> 1, 2, 633) < 0.35) P(im, x, ty - 2, idx(TG, 2)); } }
    for (const [x0, l] of [[41, 9], [66, 14], [85, 6]]) { let x = x0; const t = Math.round(tide(x0)); for (let j = 0; j < l; j++) { P(im, x, t + j, idx(TG, j < l * 0.5 ? 2 : 1.4)); if (hash(j, x0, 634) < 0.25) x += 1; } }
  } else {
    // the spall: a shell of the face come away along the bedding: the scar a step back and smoother (no tool marks), its upper rim
    // a dark overhang, its lower rim lit, its east edge in shadow, crumbs fallen on the lip under it
    const Fs = field(641, S, 5, 5, 5), Ft = field(642, S, 6, 14, 14), sm = (x, y) => { const dx = (x - 70) / 28, dy = (y - 76) / 13; return dx * dx + dy * dy + Fs(x, y) * 0.7 + Ft(x, y) * 0.3 < 1; };
    for (let y = 58; y < 100; y++) for (let x = 36; x < 106; x++) if (sm(x, y)) { P(im, x, y, idx(TF, 1.8 + (Fs(x * 3, y * 2) > 0.3 ? 0.8 : 0) + (y > 82 ? 0.4 : 0)));
      if (!sm(x, y - 1) || !sm(x, y - 2)) P(im, x, y, idx(TF, 0.8)); else if (!sm(x, y - 3)) P(im, x, y, idx(TF, 1.4)); else if (!sm(x, y + 1)) P(im, x, y, idx(TF, 3.6)); else if (!sm(x + 1, y)) P(im, x, y, idx(TF, 1.2)); else if (!sm(x - 1, y)) lift(im, x, y, 1); }
    pores(im, 48, 70, 44, 18, 643, 7);
    for (let y = 56; y < 100; y++) for (let x = 34; x < 108; x++) if (!sm(x, y) && sm(x, y + 1) && hash(x >> 1, y, 644) < 0.6) lift(im, x, y, 1);
    // a blocked opening (an old loculus walled up): small tufa blocks in 8 px courses, mortar joints dark, each block's bed lit
    const bx = 26, by = 24, bw = 30, bh = 23;
    for (let y = by - 1; y < by + bh; y++) for (let x = bx - 1; x < bx + bw + 1; x++) P(im, x, y, idx(TG, 0.8));
    for (let c = 0; c < 3; c++) { let x = bx + (c % 2 ? -4 : -9), k = 0; const y = by + c * 8 - (c === 2 ? 1 : 0), hh = c === 2 ? 7 : 7;
      while (x < bx + bw) { const w = 9 + Math.floor(hash(k, c, 651) * 6), x0 = Math.max(bx, x), x1 = Math.min(bx + bw, x + w - 1), b = 2.4 + (hash(k, c, 652) - 0.5) * 1.2;
        for (let j = 0; j < hh - 1; j++) for (let i = x0; i < x1; i++) P(im, i, y + j, idx(TF, b + (j === 0 ? 1 : j === hh - 2 ? -1 : 0) + (i === x1 - 1 ? 0.5 : i === x0 ? -0.5 : 0)));
        pores(im, x0, y + 1, x1 - x0, 4, 653 + k + c * 9, 14); x += w; k++; } }
    for (let i = -1; i <= bw; i++) { lift(im, bx + i, by + bh, -1); lift(im, bx + i, by + bh + 1, -1); P(im, bx + i, by - 2, idx(TF, 3.4)); }
    for (let j = -1; j < bh; j++) { lift(im, bx - 2, by + j, 1); lift(im, bx + bw + 1, by + j, -1); }
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (edge(x, y)) im.d[y * S + x] = base[y * S + x];                  // the shared band, pixel for pixel
  return im;
}

// ---- BONE WALLING: 8 px courses of long-bone SHAFTS laid lengthwise (16..19 px, knobbed ends, the joints broken course to course,
// a few snapped) alternating with courses of paired-condyle ENDS packed face out (5..8 wide: two knobs under one rounded top, the
// plum notch between them), the bedding dark plum earth; units missing in CLUSTERS (voids where the wall has shed). One light: the
// tops and east sides lit, ivory only on the crowns of the ends and the lit stretch of a shaft's top.
// a long bone lying in a shaft course, its top at row y (6 rows: the knobs fill 1..6, the shaft 2..5): ends 'k' (two knuckles: a
// notch at the tip) or 'h' (a ball head), or 'b' (snapped: a ragged dark break). R a bone ramp; dim sets it a step back.
export function layBone(im, x, y, len, R, o = {}) {
  const ends = o.ends || ['k', 'h'], d = o.dim ? -1 : 0, eL = 4;
  for (let i = 0; i < len; i++) { const L = i < eL, Rt = i >= len - eL, e = L ? ends[0] : Rt ? ends[1] : null, u = L ? i : Rt ? len - 1 - i : eL;   // u: 0 at the tip
    if (e === 'b' && u < 2) { const jag = (u === 0 && (i + y) % 2) ; if (!jag) for (let j = 2; j < 5; j++) { P(im, x + i, y + j, idx(R, j === 3 ? 0 : 1)); tagSet(im, x + i, y + j, 3); } continue; }
    const knob = e && e !== 'b', top = knob ? (u === 0 ? 2 : 1) : 2, bot = knob ? (u === 0 ? 5 : 6) : 4;
    for (let j = top; j <= bot; j++) { let t;
      if (j === top) t = 4 + (i > len * 0.55 && !(knob && u === 0) ? 0.6 : 0) - (i < len * 0.2 ? 0.6 : 0);
      else if (j === bot) t = 1.4; else if (j === top + 1) t = 3; else t = 2.2;
      if (knob && u === 0) t -= 0.7; if (knob && e === 'k' && u === 0 && (j === 3 || j === 4)) t = 1;                       // the notch between two knuckles
      if (knob && e === 'h' && u === 1 && j === bot) t = 1;                                                               // the neck under a ball head
      P(im, x + i, y + j, idx(R, t + d)); tagSet(im, x + i, y + j, 3); } }
  if (o.crown !== false && len > 12) { const cx = x + len - eL - 3; P(im, cx, y + 2, idx(R, 5 + d)); P(im, cx + 1, y + 2, idx(R, 5 + d)); }
}
// the end of a long bone face out (w 5..8, h 5..7, its foot on row y + 7): two knuckles under one rounded top, the plum notch between
// them at the foot, lit upper right, an ivory crown on the lit knuckle
export function layEnd(im, x, y, w, h, R, o = {}) {
  const d = o.dim ? -1 : 0, y0 = y + 7 - h, half = w / 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h;
    const corner = (j === 0 && (i === 0 || i === w - 1)) || (j === h - 1 && (i === 0 || i === w - 1)); if (corner) continue;
    const notch = j >= h - Math.max(2, Math.round(h * 0.4)) && Math.abs(i + 0.5 - half) < (w > 6 ? 1 : 0.6); if (notch) { P(im, x + i, y0 + j, idx(R, 0)); tagSet(im, x + i, y0 + j, 1); continue; }
    const l = u * 0.7 - (v * 2 - 1) * 0.8; let t = l > 0.55 ? 4 : l > -0.1 ? 3 : l > -0.75 ? 2.2 : 1.4;
    if (j === h - 1) t = Math.min(t, 1.6); if (i === 0) t = Math.min(t, 1.6);
    P(im, x + i, y0 + j, idx(R, t + d)); tagSet(im, x + i, y0 + j, 1); }
  if (o.crown !== false) { const cx = x + Math.round(w * 0.6), cy = y0 + 1; P(im, cx, cy, idx(R, 5 + d)); if (w > 5) P(im, cx + 1, cy, idx(R, 5 + d)); }
}
// n courses from row y0 down (wrapping), shafts first unless o.endsFirst; o.void(x, y) -> true where a unit has fallen out; o.R(x, y)
// picks a ramp; o.dim(x, y) sets a unit a step back (pushed in); seed varies lengths and sizes
export function boneCourses(im, y0, n, seed, o = {}) {
  const S = im.w;
  for (let c = 0; c < n; c++) { const y = y0 + c * 8, shaft = (c + (o.endsFirst ? 1 : 0)) % 2 === 0, r = rng(seed * 101 + c * 7 + 3);
    let x = Math.floor(r() * 20) - 20; const xe = x + S;
    if (shaft) while (x < xe) { let len = 15 + Math.floor(r() * 5); const room = xe - x; if (room < 24) len = room - 1 - (room > 20 ? 1 : 0); if (len < 6) break;
        const q = r(), snapped = q < 0.16, cx = x + len / 2, cy = y + 4, gap = r() < 0.25 ? 2 : 1;
        if (!(o.void && o.void(cx, cy))) layBone(im, x, y, len, o.R ? o.R(cx, cy, r()) : r() < 0.26 ? BB : BI, { ends: snapped ? (r() < 0.5 ? ['b', 'h'] : ['k', 'b']) : r() < 0.5 ? ['k', 'h'] : ['h', 'k'], dim: o.dim && o.dim(cx, cy, r()), crown: r() < 0.6 });
        x += len + gap; }
    else while (x < xe) { const sz = r(), w = sz < 0.2 ? 5 : sz < 0.55 ? 6 : sz < 0.85 ? 7 : 8, h = w === 5 ? 5 : w === 8 ? 7 : 5 + Math.floor(r() * 2), gap = r() < 0.3 ? 0 : 1 + (r() < 0.2 ? 1 : 0);
        if (x + w > xe) { if (xe - x >= 5) { const w2 = xe - x - 1; if (w2 >= 5 && !(o.void && o.void(x + w2 / 2, y + 4))) layEnd(im, x, y, w2, 5, BI); } break; }
        const cx = x + w / 2, cy = y + 4; if (!(o.void && o.void(cx, cy))) layEnd(im, x, y, w, h, o.R ? o.R(cx, cy, r()) : r() < 0.26 ? BB : BI, { dim: o.dim && o.dim(cx, cy, r()), crown: r() < 0.75 });
        x += w + gap; } }
}
// the plum earth the bones are bedded in, in soft patches, darker in the courses' joints
export function boneBed(im, seed, rows = () => true) { const S = im.w, F = field(seed, S, 5, 4, 4); for (let y = 0; y < im.h; y++) if (rows(y)) for (let x = 0; x < S; x++) P(im, x, y, F(x, y) > 0.3 ? idx(HL, 2) : F(x, y) < -0.45 ? idx(HL, 0.6) : idx(HL, 1)); }
// voids in clusters: a few blobs where units have fallen out, the hole behind black
export function voidsAt(S, spots) { return (x, y) => spots.some(([cx, cy, rx, ry]) => { let dx = Math.abs(x - cx), dy = Math.abs(y - cy); dx = Math.min(dx, S - dx); dy = Math.min(dy, S - dy); return (dx / rx) ** 2 + (dy / ry) ** 2 < 1; }); }
export function boneWall(v) {
  const S = 128, spots = [[30, 20, 9, 5], [38, 28, 6, 4], [96, 76, 12, 5], [70, 108, 6, 6]], vd = voidsAt(S, spots);
  const one = (seed, extra) => { const im = mkI(S); boneBed(im, 41); boneCourses(im, 0, 16, seed, { void: (x, y) => vd(x, y) || (extra && extra(x, y)), dim: (x, y, q) => q < 0.08 }); return im; };
  const A = one(43), Fe = field(613, S, 4, 4, 4), edge = (x, y) => Math.min(x, S - 1 - x, y, S - 1 - y) < 15 + Fe(x, y) * 4;
  let base = null; if (v) { base = boneWall(0).d; }
  if (v) { const vb = voidsAt(S, [[64, 58, 26, 16]]), B = one(57, vb);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!edge(x, y)) { A.d[y * S + x] = B.d[y * S + x]; if (B.T) tags(A)[y * S + x] = B.T[y * S + x]; } }
  const im = A;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (vd(x, y) && !tagAt(im, x, y)) P(im, x, y, idx(HL, 0));
  if (v) {
    // broken open: a run of the facing has fallen and shows the core behind, earth and loose bones heaped at every angle; the facing
    // round the hole is ragged (units half pulled out), and what fell lies on the course under it
    const F = field(661, S, 5, 6, 6), hole = (x, y) => { const dx = (x - 64) / 24, dy = (y - 58) / 14; return dx * dx + dy * dy + F(x, y) * 0.5 < 1; };
    for (let y = 38; y < 78; y++) for (let x = 34; x < 94; x++) if (hole(x, y)) { P(im, x, y, F(x * 2, y * 3) > 0.25 ? idx(EA, 2) : idx(EA, 1)); tags(im)[y * S + x] = 0; }
    const r = rng(662);
    for (let k = 0; k < 16; k++) { const cx = 46 + r() * 36, cy = 50 + r() * 16, a = (r() - 0.5) * 2.2, L = 7 + Math.floor(r() * 10), R = r() < 0.45 ? BB : r() < 0.5 ? BC : BI, b0 = 2.2 + r() * 1.2;
      for (let i = 0; i < L; i++) { const px = Math.round(cx + Math.cos(a) * (i - L / 2)), py = Math.round(cy + Math.sin(a) * (i - L / 2)), end = i < 2 || i >= L - 2; if (!hole(px, py) || !hole(px, py + 1)) continue;
        P(im, px, py, idx(R, b0 + (end ? 0.6 : 0.2))); P(im, px, py + 1, idx(R, b0 - (end ? 0.4 : 1))); if (end) { P(im, px + 1, py, idx(R, b0)); P(im, px, py - 1, idx(R, b0 + 1)); } lift(im, px - 1, py + 2, -1); } }
    skull(im, 58, 60, { w: 8, jaw: false, R: BB, b: 2.4, chip: true });
    for (let y = 38; y < 78; y++) for (let x = 34; x < 94; x++) if (hole(x, y) && !hole(x, y - 1)) { lift(im, x, y, -1); lift(im, x, y + 1, -1); }
    // rebuilt: a patch re-laid later in smaller grey bone, all ends, close packed, its edge a straight mortar joint
    for (let y = 24; y < 48; y++) for (let x = 22; x < 48; x++) { P(im, x, y, idx(HL, 1)); tags(im)[y * S + x] = 0; }
    for (let c = 0; c < 3; c++) { let x = 22 + (c % 2) * 2; while (x < 43) { const w = 5 + (hash(x, c, 671) < 0.4 ? 1 : 0); layEnd(im, x, 24 + c * 8, w, 5, BG, { crown: hash(x, c, 672) < 0.6 }); x += w + 1; } }
    for (let x = 21; x < 49; x++) if (hash(x >> 2, 0, 673) < 0.7) P(im, x, 48, idx(HL, 0)); for (let y = 23; y < 49; y++) if (hash(y >> 2, 1, 673) < 0.7) P(im, 48, y, idx(HL, 0));
  }
  gapShade(im);
  if (base) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (edge(x, y)) im.d[y * S + x] = base[y * S + x];       // the shared band, pixel for pixel
  return im;
}

// the arcosolium run's rock beds (strataMap), long and uneven through the tile edges, one duller bed per bench each at its own x
const ARCO_BEDS = [[24, 150, 180, 4, 1], [38, 20, 70, 3, -1], [60, 186, 120, 4, 1], [72, 40, 34, 3, -1], [96, 190, 50, 3, -1], [108, 4, 66, 4, 1], [134, 196, 116, 5, 1],
  [158, 14, 52, 3, -1], [184, 118, 66, 3, -1], [194, 6, 160, 4, 1], [218, 140, 150, 4, 1], [224, 58, 52, 3, -1], [244, 34, 124, 4, 1], [252, 196, 64, 3, -1]];
export const ITEMS = [
  // 1. the signature: golden tufa cut by pick. The diggers worked in lifts (soft ridges between), each lift dressed with short tapered
  // gouges all leaning one way, the dressed band a step darker; here and there a scallop where a lump came away whole
  { k: 'os_tufa_pick', title: 'Pick-cut tufa in benches: staggered lips, strokes leaning by bench, a coarse band, a damp tide with lime', kind: 'wall', paint() {
    return tufaPick(0);
  } },

  // 2. loculi: four tiers of burial niches cut in the tufa (18 tall, 38..54 long, 14 of rock between tiers, the rock's benches lipped
  // between the tiers). Sealed with two or three big clay tiles (16..26 wide) set in lime, the joints smeared over and of every width;
  // or with one slab of warm peperino, plain but for a crack and lime runs; two broken open and not alike (a skull rolled on its
  // side with ribs and dust; a tile fallen in, a femur behind it), one half open (one tile left, a long bone's knob behind)
  { k: 'os_loculi_tiers', title: 'Loculi in tiers: two- and three-tile seals, peperino slabs, two broken open differently', kind: 'wall', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 2.6, seed: 21, ys: [24, 56, 88, 120], dir0: 1, pores: 5, macro: false, jit: 1.2, lipo: { min: 50, max: 100, step: 2, gaps: 0.35 } });
    const tiers = [[[2, 50, 'tile'], [62, 42, 'slab']], [[18, 46, 'open'], [74, 50, 'tile']], [[6, 40, 'slab'], [56, 54, 'tile']], [[30, 48, 'tile'], [88, 36, 'half']]];
    const keep = new Set();
    tiers.forEach((row, k) => { const y = k * 32 + 4, h = 18;
      for (const [x, w, kind] of row) { const sd = k * 10 + x;
        if (kind === 'tile' || kind === 'half') {
          cutNiche(im, x, y, w, h, () => idx(LM, 0.4));
          const n = w > 46 ? 3 : 2, ws = []; let rest = w - 2 - (n - 1) * 2; for (let q = 0; q < n; q++) { const v = q === n - 1 ? rest : Math.round(rest / (n - q) + (hash(q, k, 3) - 0.5) * 8); ws.push(v); rest -= v; }
          let tx = x + 1; ws.forEach((tw, q) => { const gap = 1 + Math.floor(hash(q, k, 4) * 2.5), x0 = tx; tx += tw + gap;
            if (kind === 'half' && q > 0) { for (let j = 0; j < h; j++) for (let i = -1; i < tw + gap; i++) P(im, x0 + i, y + j, idx(DP, j < 3 ? 0 : j > h - 4 ? 2 : 1)); return; }
            const R = hash(q, k, 5) < 0.55 ? RU : FS, b = R === RU ? 1.6 : 3.3, chip = hash(q, k, 8), F = field(sd + q, S, 4, 6, 4);
            for (let j = 1; j < h - 1; j++) for (let i = 0; i < tw; i++) { let t = b + (j === 1 ? 0.8 : j === h - 2 ? -0.8 : 0) + (i === tw - 1 ? 0.5 : i === 0 ? -0.6 : 0) + (F(x0 + i, y + j) > 0.45 ? -0.6 : 0);
              if ((chip < 0.35 && i >= tw - 4 && j <= 4 - (tw - 1 - i)) || (chip > 0.7 && i < 4 && j >= h - 5 + i)) { P(im, x0 + i, y + j, idx(LM, 0.4)); continue; }
              P(im, x0 + i, y + j, idx(R, t)); } });
          // the lime smeared over the joints: lumps, never a line
          for (let q = 0; q < 5; q++) { const jx = x + 2 + Math.floor(hash(q, k, 11) * (w - 6)), jy = y + 2 + Math.floor(hash(q, k, 12) * (h - 6)); if (kind === 'half' && jx > x + ws[0]) continue; glyph(im, jx, jy, q % 2 ? ['ab', 'b.'] : ['.ab', 'bb.'], { a: idx(LM, 1.4), b: idx(LM, 0.6) }); }
          if (kind === 'half') { layEnd(im, x + ws[0] + 5, y + h - 9, 7, 6, BB, { dim: true }); for (let i = ws[0] + 4; i < w - 2; i++) P(im, x + i, y + h - 2, idx(EA, 2)); }
        } else if (kind === 'slab') {
          cutNiche(im, x, y, w, h, () => idx(LM, 0.4));
          const F = field(sd, S, 4, 5, 3);
          for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const top = j === 1, foot = j === h - 2 || i === 1, east = i === w - 2, dk = F(x + i, y + j) > 0.4;
            P(im, x + i, y + j, top ? (i > w * 0.3 ? idx(GB, 2) : idx(GB, 1)) : foot ? idx(GB, 0) : east ? idx(GB, 1) : dk ? idx(TG, 1) : idx(GB, 1)); keep.add((y + j) * S + x + i); }
          crack(im, x + 6 + (k * 13) % (w - 14), y + 2, h - 4, sd, { d: -1 });
          for (let q = 0; q < 2; q++) { const lx = x + 3 + Math.floor(hash(q, k, 13) * (w - 8)); for (let j = 2; j < 6 + q * 3; j++) P(im, lx, y + j, idx(GB, 2)); }
        } else {
          cutNiche(im, x, y, w, h, (i, j) => idx(DP, j < 3 ? 0 : j > h - 4 ? 2 : 1));
          for (let j = 1; j < h - 1; j++) { const n = j % 5 === 0 ? 2 : 3; for (let i = 0; i < n; i++) P(im, x + i, y + j, idx(RU, 1.2 + (i === n - 1 ? 0.8 : 0))); }      // the stump of the broken seal
          for (let i = 3; i < w - 1; i++) { P(im, x + i, y + h - 2, idx(EA, 2)); if (hash(i >> 1, k, 14) < 0.5) P(im, x + i, y + h - 3, idx(EA, 1.6)); }   // dust
          skull(im, x + w - 15, y + h - 11, { w: 8, jaw: false, R: BB, b: 2.2, chip: true });
          layBone(im, x + 6, y + h - 8, 14, BB, { ends: ['k', 'b'], dim: true, crown: false });
          for (const [rx, ry] of [[x + 22, y + h - 4], [x + 27, y + h - 5]]) glyph(im, rx, ry, ['.aab.', 'b...c'], { a: idx(BB, 3), b: idx(BB, 2), c: idx(BB, 2.6) });
        } } });
    return shade(im, (x, y) => (keep.has(y * S + x) ? 0 : -1));
  } },

  // 3. an arcosolium run, 256 square: ONE arched tomb cut into the tufa benches per tile (so a run of them stands one tier high with
  // rock between the tiers). Its ring is chamfered (lit where it turns to the light on the west, dark on the east and under the
  // crown); under the arch the soffit's shadow, then the lunette, darker than the wall, plastered and painted with an orant (a
  // figure with raised hands in a long tunic between two young trees), the plaster lost in places to the rock; the mensa slab lit
  // along its top; the chest cut from the living rock, its front fluted with S-strigils (each flute a shadowed groove and a lit
  // ridge, leaning in toward a plain tabula ansata, its corner broken)
  { k: 'os_arcosolium_run', title: 'Arcosolium run: one chamfered arched tomb per 256 tile in tufa benches, orant lunette, strigil chest', kind: 'wall', paint() {
    const S = 256, im = mkI(S); benchFace(im, { b: 2.4, seed: 31, ys: [14, 48, 82, 118, 172, 206, 232], coarse: 4, strata: ARCO_BEDS, dir0: 0, pores: 5, jit: 2.2, lipo: { min: 50, max: 120, step: 3, gaps: 0.3 } });
    const cx = 128, r = 42, ring = 4, spring = 96, x0 = cx - r, x1 = cx + r, mensa = 128, c0 = mensa + 4, c1 = c0 + 32;
    const inOpen = (x, y) => y < mensa && x >= x0 && x < x1 && (y >= spring || Math.hypot(x + 0.5 - cx, y + 0.5 - spring) < r);
    const inRing = (x, y) => !inOpen(x, y) && y < mensa && x >= x0 - ring && x < x1 + ring && (y >= spring || Math.hypot(x + 0.5 - cx, y + 0.5 - spring) < r + ring);
    // the recess, the lunette's plaster and its losses
    const Fp = field(39, S, 5, 6, 6), Fq = field(34, S, 6, 12, 12), lost = (x, y) => (x > cx + 10 + Fq(x, y) * 10 && y < 92 + (x - cx) * 0.5 + Fp(x, y) * 10) || (x < cx - 18 + Fq(x, y) * 6 && y > 113 + Fp(x, y) * 6) || (y < 66 + Fq(x, y) * 5);
    for (let y = 40; y < mensa; y++) for (let x = x0; x < x1; x++) { if (!inOpen(x, y)) continue;
      const dArc = y < spring ? r - Math.hypot(x + 0.5 - cx, y + 0.5 - spring) : Math.min(x - x0, x1 - 1 - x) + (y - spring) * 0.6, sof = dArc < 2 + (cx - Math.abs(x - cx)) / 20;
      let c = lost(x, y) ? idx(TF, Fq(x * 2, y) > 0.2 ? 1.6 : 1.2) : Fp(x * 2, y) > 0.25 ? idx(DT, 2) : idx(TG, 1);
      if (sof) c = y < spring || x > cx ? idx(DP, 0.6) : idx(TF, 1);
      if (!sof && !lost(x, y) && (lost(x, y - 1) || lost(x + 1, y))) c = idx(TG, 1.6);                                  // the plaster's broken edge, lit
      if (!sof && lost(x, y) && (!lost(x, y - 1) || !lost(x + 1, y - 1))) c = idx(TF, 0.6);                         // its shadow on the rock
      P(im, x, y, c); }
    for (let y = spring; y < mensa; y++) { P(im, x0, y, idx(TF, 3)); P(im, x0 + 1, y, idx(TF, 2.4)); P(im, x1 - 1, y, idx(DP, 0.6)); P(im, x1 - 2, y, idx(DP, 1)); }  // the reveals
    // the orant, faded: a long tunic widening to its hem, the head, the arms raised with open hands; two young trees beside
    const paint = (x, y, c) => { if (inOpen(x, y) && !lost(x, y)) { const g = G(im, x, y); if (g !== DP[0] && g !== idx(DP, 0.6) && g !== idx(TF, 1)) P(im, x, y, c); } };
    const fy = 124, oy = fy - 24;
    for (let j = 0; j < 17; j++) { const hw = 2 + Math.round((16 - j) * 0.28); for (let i = -hw; i <= hw; i++) paint(cx + i, fy - j, i === hw ? idx(RU, 1.6) : i === -hw ? idx(RU, 0.6) : idx(RU, 1)); }
    for (let i = -1; i <= 1; i++) for (let j = 0; j < 4; j++) paint(cx + i, oy + j, idx(OC, j === 0 || i === 1 ? 2.4 : 1.8)); paint(cx, oy + 4, idx(OC, 1.4));
    for (const sx of [-1, 1]) { for (let k = 0; k < 7; k++) { const ax = cx + sx * (2 + Math.round(k * 0.8)), ay = oy + 6 - k; paint(ax, ay, idx(RU, 1.4)); paint(ax + sx, ay, idx(RU, 1)); }
      for (const [i, j] of [[8, -1], [8, -2], [9, -2], [7, -2]]) paint(cx + sx * i, oy + j, idx(OC, 2)); }
    for (const sx of [-1, 1]) { const tx = cx + sx * 26; for (let j = 0; j < 16; j++) paint(tx + (j > 10 ? sx * (j - 10 > 2 ? 1 : 0) : 0), fy - j, idx(OC, 1));
      for (const [i, j, w2] of [[0, 15, 4], [sx * 2, 11, 3], [-sx * 2, 9, 3], [0, 19, 3]]) for (let q = -w2; q <= w2; q++) for (let e = 0; e < 2; e++) if (Math.abs(q) < w2 - e) paint(tx + i + q, fy - j - e, e ? idx(GF, 1) : idx(OC, 1)); }
    // the chamfered ring and jambs
    for (let y = 40; y < mensa; y++) for (let x = x0 - ring; x < x1 + ring; x++) { if (!inRing(x, y)) continue;
      const nx = y >= spring ? (x < cx ? 1 : -1) : (cx - x - 0.5), ny = y >= spring ? 0 : (spring - y - 0.5), n = Math.hypot(nx, ny) || 1, l = (nx / n - ny / n) * 0.7071;
      const dIn = y >= spring ? (x < cx ? x0 - 1 - x : x - x1) : Math.hypot(x + 0.5 - cx, y + 0.5 - spring) - r, cham = dIn < 2;
      P(im, x, y, cham ? idx(TF, l > 0.3 ? 4 : l > -0.3 ? 2.6 : 1.2) : idx(TF, l > 0.3 ? 3 : l > -0.3 ? 2.4 : 2)); }
    // the mensa: a slab lit along its top, its front face, its shadow on the chest
    for (let x = x0 - 6; x < x1 + 6; x++) { P(im, x, mensa, idx(TF, x > cx - 20 ? 4.6 : 4)); P(im, x, mensa + 1, idx(TF, 3.4)); P(im, x, mensa + 2, idx(TF, 2.6)); P(im, x, mensa + 3, idx(TF, 1.6)); }
    for (let j = 0; j < 4; j++) { P(im, x0 - 7, mensa + j, idx(TF, 1.2)); P(im, x1 + 6, mensa + j, idx(TF, 1.6)); }
    // the chest: rock-cut, a plain border, two fields of S-strigils leaning in to the tabula
    const Fc = field(35, S, 4, 4, 4);
    for (let y = c0; y < c1; y++) for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - 1 - x, y - c0, c1 - 1 - y); P(im, x, y, idx(TF, (y === c0 ? 1.6 : x === x0 ? 3.4 : x === x1 - 1 ? 1.8 : y === c1 - 1 ? 1.8 : e < 3 ? 2.8 : 2.5) + (Fc(x, y) > 0.45 ? -0.6 : 0))); }
    pores(im, x0, c0, x1 - x0, c1 - c0, 36, 6);
    const tx0 = cx - 15, tx1 = cx + 15, ty0 = c0 + 5, ty1 = c1 - 5;
    for (const [a, b, lean] of [[x0 + 4, tx0 - 6, 1], [tx1 + 6, x1 - 4, -1]]) for (let fx = a; fx + 2 < b; fx += 4) for (let y = c0 + 4; y < c1 - 4; y++) {
      const u = (y - c0 - 4) / (c1 - c0 - 9), off = Math.round(Math.sin(u * Math.PI * 2 - Math.PI / 2) * 2 * lean + (u - 0.5) * 3 * lean);
      P(im, fx + off, y, idx(TF, 1.2)); P(im, fx + off + 1, y, idx(TF, 1.8)); P(im, fx + off + 2, y, idx(TF, 3.6)); }
    for (let y = ty0; y < ty1; y++) for (let x = tx0; x < tx1; x++) { const e = x === tx0 || y === ty0 ? 1.4 : x === tx1 - 1 || y === ty1 - 1 ? 3.8 : 2.8; P(im, x, y, idx(TF, e + (Fc(x * 2, y) > 0.4 ? -0.5 : 0))); }
    for (const sx of [-1, 1]) for (const [i, j] of [[16, 4], [17, 3], [17, 4], [17, 5], [18, 2], [18, 3], [18, 4], [18, 5], [18, 6]]) P(im, cx + sx * i - (sx < 0 ? 1 : 0), ty0 + j + 1, idx(TF, sx > 0 ? (j < 3 ? 3.6 : 2.2) : 1.6));
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6 - j; i++) P(im, tx1 - 1 - i, ty0 + j, idx(TF, i === 0 || j === 0 ? 1.2 : 2));                   // the tabula's corner knocked off
    crack(im, tx0 + 6, ty0 + 3, 9, 37, { d: -1 });
    for (let x = x0 - 2; x < x1 + 2; x++) { P(im, x, c1, idx(TF, 3.2)); P(im, x, c1 + 1, idx(TF, 2)); lift(im, x, c1 + 2, -1); lift(im, x, c1 + 3, -1); }
    return im;
  } },

  // 4. the monks' bone wall: the ENDS of long bones packed face-out in 8 px courses (each end 5..8 wide: a femur's head with its
  // trochanter, its condyles with the notch between, humeral balls, a broken shaft round its marrow), the gaps plum-dark, a few ends
  // pushed back into the dark or fallen out; ivory only on the lit crowns
  { k: 'os_bone_ends', title: 'Bone walling: courses of long-bone shafts (16..19, knobbed, joints broken) alternating with condyle ends', kind: 'wall', paint() {
    return boneWall(0);
  } },

  // 5. the skull band: courses of smaller bone ends, and once in the tile's height a course of skulls laid as building units, face
  // out, no two alike (8..10 wide, jaws on or gone, cracked, chipped, some sat back a step), between two cordons of long bones laid end
  // to end; the band is two courses (16 px). The sockets are the darkest thing in it; nothing is lit but the crowns.
  { k: 'os_skull_band', title: 'Skull band: a course of skulls between long-bone cordons in bone-end coursing', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HL, 1.2), BAND = 76;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 1, 51) < 0.3) P(im, x, y, idx(EA, 2));
    // the fill: the same walling as the bone wall (shaft courses alternating with end courses), its own layout, a cluster of voids
    boneBed(im, 52, (y) => y < BAND || y >= BAND + 16); const vd = voidsAt(S, [[44, 112, 8, 4], [108, 40, 10, 5], [114, 48, 5, 4]]);
    boneCourses(im, BAND + 16, 14, 53, { void: vd, dim: (x, y, q) => q < 0.08, endsFirst: true });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const yy = ((y - BAND - 16) % S + S) % S; if (yy < 112 && vd(x, y) && !tagAt(im, x, y)) P(im, x, y, idx(HL, 0)); }
    // the fill is held a step under the band, so the skulls and their cordons read as the one bright line: only its crowns keep ivory
    for (let y = 0; y < S; y++) { const yy = ((y - BAND - 16) % S + S) % S; if (yy >= 112) continue; for (let x = 0; x < S; x++) { const c = G(im, x, y), i = BI.indexOf(c), j = BB.indexOf(c); if (i === 4 || j === 4) lift(im, x, y, -1); else if (i === 3 && hash(x >> 1, y, 59) < 0.35) lift(im, x, y, -1); } }
    for (const cy of [BAND + 1, BAND + 14]) { for (let x = 0; x < S; x++) for (let j = -1; j < 3; j++) P(im, x, cy + j, idx(HL, 0)); let x = cy > BAND + 5 ? 7 : 0;
      while (x < S + (cy > BAND + 5 ? 7 : 0) - 4) { const len = Math.min(14 + Math.floor(hash(x, cy, 57) * 5), S + (cy > BAND + 5 ? 7 : 0) - x - 1); longBone(im, x, cy, len, 2, hash(x, cy, 58) < 0.7 ? BI : BB, 2.8, { crown: hash(x, cy, 59) < 0.5 }); x += len + 1; } }
    let x = 1, k = 0; while (x < S - 8) { const w = [9, 10, 8, 9, 10, 9, 8, 9, 10, 9, 9, 8, 10, 9][k % 14], jaw = hash(k, 1, 60) < 0.45;
      if (x + w > S) break; skull(im, x, BAND + 3 + (jaw ? 0 : 1) + (hash(k, 2, 60) < 0.2 ? 1 : 0), { w, jaw, R: hash(k, 3, 60) < 0.3 ? BB : BI, b: hash(k, 4, 60) < 0.2 ? 2.4 : 2.9, crack: hash(k, 5, 60) < 0.2 ? 1 : 0, chip: hash(k, 6, 60) < 0.15 });
      x += w + (hash(k, 7, 60) < 0.5 ? 0 : 1); k++; }
    gapShade(im);
    return im;
  } },
];
