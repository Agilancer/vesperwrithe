// The fourteen wardens and champions (19 December 2026 art pass, after the Phobos eleven).
//
// Kinds: charnelknight (foe_citydead), barnacleknight (foe_deep), hellknight (foe_demons), glacialknight (foe_frost),
// hollowplate (foe_spectres), skylancer (foe_sky), boneguard, sluiceguard, risewarden, redbow, wallarcher
// (foe_soldiery), standardbearer, chainchampion, duellistduke (foe_lords), and their technique clips in arts_<pack>.
//
// What lives here, and how it is bound:
//   wardenSkin(F, g, p, T, art)   called first thing by harness() in _recast.mjs: for these fourteen it returns the
//                                 whole body (back, leg, chest, head, arm) and the shared recast drawings are not used.
//                                 Any other kind gets null and paints exactly as before.
//   wardenPose(p, rig, ...)       called by remake() just before the native rig renders: undoes the roster's stance
//                                 pitch and hip drop (the men stand at their rigs' own height, which is Straker's:
//                                 hip 30..32, neck 47..50), stands the three soldiery kinds on Straker's legs, and
//                                 sets the head, cloth and recoil numbers the skin reads (p.wd).
//   wardenFinish(F, id)           after the rig's outline: the one light's rim along the top of plate and cloth.
//   wardenBuild(b, pose)          _phobos.mjs paint(): Straker's leg lengths for boneguard, sluiceguard, risewarden
//                                 (their city build stood them at hip 27; they now stand at 31.5).
//   wardenBox(hit, id, move, i)   _orders.mjs, after a technique frame's box is measured: puts back the box that
//                                 frame had before this pass (PIN at the foot of this file).
//
// The designs are the roster's of 18 December and stay: each kind's metal, dye, helm, crest, pauldron, mantle length
// and build are read from its plan (PLAN below repeats the fourteen plan() lines of _recast.mjs) and its helm, crest
// and pauldron are the roster's own drawings. What this pass changes is craft:
//   posture   upright at the rig's own height instead of the roster's crouch and stance pitch;
//   limbs     lit tubes rasterised per pixel (never a turned bitmap, so the light stays put when an arm swings), in
//             hard bands: a lit ridge near the front edge, a wide half tone, a core shadow and a cold edge, with
//             plate seams and their lit lips, in place of the mottled limb drawings;
//   breast    the Phobos line's plate (cuirass / breast, fauld, hem, gorget, cops, gauntlets, sabatons from
//             _harness.mjs, read only), the gilt of the old basilica breast kept as a ridge and a band;
//   mantle    hung in rows from the shoulder seam, the hem trailing with the wind;
//   light     the rim along the top of plate and cloth (wardenFinish).
// Letters as _harness.mjs: 0..6 metal, a..f cloth, g..j gilt, m..o leather, k ink, * the slit's light.
// Nothing here writes to a shared table.
//
// Not changed: clip names, frame counts, timings, events, hit boxes, weapons, shields, wings, the plate rig's native
// hooks (back / skirt / over / front) and every native death (the shatter, the dissolve, the helm knocked loose).
// Poses changed on purpose: idle and walk stand at the rig's own lean (at most 9 degrees); hurt recoils harder (head
// snapped back, weapon hand thrown); hollowplate `ram` leans into the blow with the fist at the box's height; the
// chain champion's ball comes down off the whirl on technique frames 4 and 5 (where those frames' boxes are).
// Left as found (report of 19 December): the technique clips' choreography is the roster's (source frames resampled),
// so some wind-ups and follow-throughs are stiff; fallen bodies are the standing drawings laid along their bones;
// the sluice guard, Rise warden and bone guard strike 4 px above boxes tuned at their old height.
// Scratch viewers used for this pass are not in the repository; `node tools/foe_sheets.mjs` reads only the first
// atlas a kind is in (the arts_ pack), so to see base clips give it a copy that merges both atlases.
import { PHOBOS as P, HERO, ENV, INK } from '../palette.mjs';
import { plate, suit, heads } from './_harness.mjs';

const r = Math.round, rows = (s) => s.split('/');
const pt = (a, x, y) => [a[0] + x, a[1] + y];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.55, LY = -0.83;   // the one light: upper front

// ------------------------------------------------------------------------------------------------ drawings
// The 18 December designs, kept: each kind's helm, crest, pauldron, metal and dye are the roster's own (the rows below
// are the roster's drawings from _recast.mjs and _harness.mjs, copied so that no shared table is read or written).
const HELM = {
 raven:rows('......45/....45654/...4553432/..354333322/.35433345554/234444332221/13221kkk***kk/22233221k34554/12123433223345/11223223212/.112122122/..1111211'),
 citadel:rows('..g...h...g/..hi.ihi.ih/..ghiihhhhg/.34555444332/245443333321/2443334455553/33222111kk**k/2312344322343/1123443322332/1124332232322/1123221222121/.12112112121/..111111111'),
 barbute:rows('.....ii/....3ih3/...45ih43/..454hg432/.4533gh3221/34332gh22221/333345555555/23221kkk***k/12332kkk23k/112331kk12k/1122132kk2k/.112112121/..1111111'),
 headsman:rows('...abbcdcc/..bccddcbbb/.bccbbbaaaab/.ccbbakkk*** /bcdbbaakkkk/ccbbbcbaakk/bbabaacbbaa/bbabaaabbbab/baabcbbaaba/aaabcdcbba/.aabcbbba/..aabbba'),
 hound:rows('..6......5/..54...554/..454455432/.34543333322/345433222222/234322111kk*/123322k***k/2234321234432/11232212345554/1122211122332/.12121kkk12/..12122221/....11111'),
 bone: heads.bone, spear: heads.spear, bill: heads.bill, mace: heads.mace, greatsword: heads.greatsword,
};
const KIT = {
 fan:rows('6.........5/55.......54/454.....544/34543345543/.34555444332/.234443333321/..23222111221/...1134554321/...134432221/...12223443/....134432/....12221/.....11'),
 lion:rows('....hiiihhg/...iijhghhig/..hiihghhhihg/.hihhiggggigh/hihhjigkkiikg/ighhhigkgigkg/ghgiigghihiig/.gghhghgkkgg/.ghigggghhg/..ghiihggg/..ghhgggg/...ggg.g'),
 claw:rows('.....45..5/....454.54/..34554543/.455433332/34533211121/232213344321/12134433221/.1344221111/.122223432/..1343221/..132111/...111'),
 cuir:rows('....45665543/...4544333321/..454332222321/.3543211111121/243211344444321/321344554433221/12344333222211/13432211123321/.111234443321/..2344322111/..122233332/...1222211/....1111'),
 fork:rows('......i.......i/......ih.....hi/.....hih.....hih/....hihg.....ghih/...hihg.......ghih/..hihg.........ghih/.gihg...........ghig/..hihg.........ghih/...ghhhg.....ghhhg/.....gghhggghhgg'),
 sail:rows('.............f/...........eed/.........eefed/.......eefedc/....deeedccb/...decdccbaa/..edccbbaaa/.edcbbba/edcbba/dcbaa/bbaa/aa'),
 comet:rows('.............defed/.........cdefffeedd/.......cdeeedcccdeed/.....cdedccbbbbaacddb/...cddcbbaaa.....accb/..cdccbaa..........ab/.dccba/ccba/cba/aa'),
 veil:rows('....cddedcc/...cdeedcbbb/..cdeedcbbaa/.cddcbbabbaa/.dcbbaababa/cdcba.abaa/cbbaa..bba/bbaaa..aba/bba.a...a/ba..a/a'),
 stole:rows('...hiihhgg/..hidddebhg/.hgeedccbgg/.ghddcbbagh/.ghcdcbbagh/.ghbcdcbagh/.ghabddbagh/.ghabccbagh/.ghacdcbaig/ghbcdcbagh/ghbccbbagh/ghccbbagh/hiedccbhg/hihhihhg/..g..g'),
 wing: suit.wing, guard: suit.guard, horns: suit.horns,
};
const ELBOW = plate.elbow, GAUNT = plate.gauntlet, KNEE = suit.knee, SPUR = rows('.....4/....54/...5543/..454332/.34543321/3432212221/132244332/123432211/.1222111/..1111'), SABATON = plate.sabaton;
const FAULD = plate.fauld, HEM = plate.hem, WAIST = suit.waist, SKIRT = suit.skirt;
const COLLAR = rows('..cdddeeedccba/ccdeedccbbaaaa/bbbccbaaaa/..aaba');
const GORGET = plate.gorget;

// ------------------------------------------------------------------------------------------------ the fourteen
// mass, metal, dye, helm, pauldron, crest, mantle length: the roster's plan for each kind, as it was.
const steel = P.plate;
const METALS = {
 frost: [...P.frost, P.plate[6]], iron: P.plate,
 abyss: [P.black[1], P.black[2], P.black[3], P.black[4], P.black[5], P.plate[4], P.plate[6]],
 gild: [ENV.gold[0], ENV.gold[1], ENV.gold[2], ENV.gold[3], ENV.gold[4], ENV.gold[5], P.bone[5]],
 ivory: [P.rag[2], ...P.bone],
};
const PLAN = {
 charnelknight: [3, 'ivory', 'rag', 'bone', 'claw', 'fork', 34], barnacleknight: [3, 'frost', 'forest', 'hound', 'fan', 'sail', 27],
 hellknight: [3, 'abyss', 'ember', 'barbute', 'lion', 'horns', 43], glacialknight: [2, 'frost', 'grey', 'spear', 'fan', 'fork', 31],
 hollowplate: [2, 'iron', 'violet', 'raven', 'wing', 'veil', 33], skylancer: [1, 'gild', 'royal', 'raven', 'wing', 'sail', 25],
 boneguard: [1, 'ivory', 'blood', 'bone', 'claw', 'comet', 17], sluiceguard: [2, 'iron', 'forest', 'hound', 'cuir', 'sail', 29],
 risewarden: [2, 'frost', 'royal', 'citadel', 'guard', 'comet', 34], redbow: [1, 'abyss', 'blood', 'bill', 'guard', 'veil', 23],
 wallarcher: [1, 'iron', 'grey', 'barbute', 'claw', 'sail', 19], standardbearer: [2, 'iron', 'ochre', 'mace', 'lion', 'comet', 38],
 chainchampion: [3, 'abyss', 'ochre', 'headsman', 'cuir', 'horns', 19], duellistduke: [1, 'gild', 'violet', 'greatsword', 'wing', 'comet', 44],
};
const WARD = Object.fromEntries(Object.entries(PLAN).map(([id, [mass, metal, dye, face, shoulder, crown, tail]]) => [id, {
 mass, metal, face, shoulder, crown, tail, M: METALS[metal], C: P[dye] || HERO[dye], G: ENV.gold.slice(1),
 slit: metal === 'gild' || face === 'headsman' ? P.plate[6] : dye === 'blood' ? ENV.flame[4] : ENV.gold[5],
}]));
const CITY = new Set(['boneguard', 'sluiceguard', 'risewarden']);
export const wardenIds = Object.keys(WARD);

// ------------------------------------------------------------------------------------------------ inks
function inks(W, d = 0) {
 const map = { k: INK, '*': W.slit };
 const put = (keys, R) => [...keys].forEach((c, i) => { map[c] = R[clamp(i - d, 0, R.length - 1)]; });
 put('0123456', W.M); put('abcdef', W.C); put('ghij', W.G); put('mno', P.leather.slice(1)); put('pqrst', HERO.skin);
 return map;
}
const stamp = (L, m, a, x, y, pal, sway = 0) => {
 const x0 = r(a[0]) + x, y0 = r(a[1]) + y;
 m.forEach((row, j) => { const q = r(sway * (j / m.length) ** 2); for (let i = 0; i < row.length; i++) if (pal[row[i]]) L.px(x0 + i + q, y0 + j, pal[row[i]]); });
};
// a drawing laid along a bone, one sample a pixel (torso and fallen pieces only)
function fit(L, m, a, b, pal, anchor = 0.5) {
 const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, w = Math.max(...m.map((q) => q.length)), h = m.length;
 for (let y = Math.floor(Math.min(a[1], b[1]) - w); y <= Math.max(a[1], b[1]) + w; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - w); x <= Math.max(a[0], b[0]) + w; x++) {
  const s = (x - a[0]) * ux + (y - a[1]) * uy; if (s < 0 || s >= d) continue;
  const c = pal[m[Math.min(h - 1, Math.floor(s * h / d))][Math.floor((x - a[0]) * uy - (y - a[1]) * ux + w * anchor)]];
  if (c) L.px(x, y, c);
 }
}
// across a limb from its lit edge to its dark one, by how many pixels wide it is there
const BANDS = {
 metal: [[4], [5, 2], [5, 4, 2], [4, 5, 3, 2], [4, 5, 4, 3, 2], [4, 5, 4, 3, 2, 3], [4, 5, 5, 4, 3, 2, 3], [4, 5, 5, 4, 3, 3, 2, 3], [4, 5, 5, 4, 4, 3, 3, 2, 3]],
 cloth: [[3], [4, 2], [4, 3, 1], [4, 3, 2, 1], [4, 4, 3, 2, 1], [3, 4, 3, 2, 1, 1], [3, 4, 4, 3, 2, 1, 1], [3, 4, 4, 3, 2, 2, 1, 1], [3, 4, 4, 3, 3, 2, 2, 1, 1]],
 skin: [[2], [3, 1], [3, 2, 1], [3, 3, 2, 1], [4, 3, 2, 2, 1], [3, 4, 3, 2, 1, 1], [3, 4, 3, 3, 2, 1, 1], [3, 4, 4, 3, 2, 2, 1, 1], [3, 4, 4, 3, 3, 2, 2, 1, 1]],
};
// A limb: a tapered tube from a to b, w0 wide at a and w1 at b, in the ramp R. o.kind metal | mail | cloth | skin |
// leather, o.d a step darker (the far side), o.cuts where plates meet (0..1 along it), o.swell a bulge at o.at.
function tube(L, a, b, w0, w1, R, o = {}) {
 const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
 let nx = uy, ny = -ux; const k = nx * LX + ny * LY; if (k < 0) { nx = -nx; ny = -ny; }
 const along = ux * LX + uy * LY, kind = o.kind || 'metal', tab = BANDS[kind === 'mail' ? 'metal' : kind === 'leather' ? 'cloth' : kind], top = R.length - 1, dd = o.d || 0;
 const pad = Math.ceil(Math.max(w0, w1) / 2) + 1;
 for (let y = Math.floor(Math.min(a[1], b[1])) - pad; y <= Math.ceil(Math.max(a[1], b[1])) + pad; y++) for (let x = Math.floor(Math.min(a[0], b[0])) - pad; x <= Math.ceil(Math.max(a[0], b[0])) + pad; x++) {
  const px = x + 0.5 - a[0], py = y + 0.5 - a[1], t = px * ux + py * uy, s = px * nx + py * ny, tt = clamp(t / d, 0, 1);
  let hw = (w0 + (w1 - w0) * tt) / 2; if (o.swell) hw += o.swell * Math.max(0, 1 - Math.abs(tt - (o.at ?? 0.3)) * 3.2);
  if (t < 0 ? Math.hypot(t, s) > hw : t > d ? Math.hypot(t - d, s) > hw : Math.abs(s) > hw) continue;
  const n = clamp(Math.round(hw * 2), 1, 9), j = clamp(Math.floor((hw - s) / (2 * hw) * n), 0, n - 1);
  let i = tab[n - 1][j];
  // the end that faces the light is a step up, the end that faces away a step down (a raised arm is lit from above)
  if (Math.abs(along) > 0.5 && j > 0) { const e = (tt - 0.5) * along; if (e > 0.3) i++; else if (e < -0.34) i--; }
  if (kind === 'mail') { if ((Math.floor(t) & 1) === 0) i = Math.max(1, i - 2); }
  else if (o.cuts) for (const c of o.cuts) { const q = t - c * d; if (q >= 0 && q < 1) i = 1; else if (q >= 1 && q < 2 && j < n - 1) i++; }
  L.px(x, y, R[clamp(i - dd, kind === 'metal' ? 1 : 0, top)]);
 }
}

// ------------------------------------------------------------------------------------------------ the skin
export function wardenSkin(F, g, p, T, art) {
 const s = art.s, W = WARD[s.id]; if (!W) return null;
 const { wind, flat } = art, wd = p.wd || {}, main = inks(W), far = inks(W, 1);
 const neck = T(g.neck || g.N), hip = T(g.hip || g.H), heavy = W.mass >= 2;
 const k = [0.94, 0.96, 1.04, 1.12][W.mass], sep = INK;
 const part = (fn) => F.part(fn, { sep });
 F.recast = true;
 const aN = g.armN || g.aN, shN = T(aN?.sh || g.shN || g.neck || g.N);
 const up = [neck[0] - hip[0], neck[1] - hip[1]], ul = Math.hypot(...up) || 1, ux = up[0] / ul, uy = up[1] / ul;   // the spine
 const head = flat ? pt(neck, 5 * ux, 5 * uy) : pt(neck, 2 + (wd.hx || 0), -2 + (wd.hy || 0));
 const helm = HELM[W.face], hh = helm.length;
 // the mantle: the roster's length for each kind, hung from the shoulder seam in rows, the hem trailing with the wind
 function back() {
  if (flat) return;
  part((L) => {
   const span = Math.min(W.tail, F.oy - shN[1] - 3), drift = W.crown === 'comet' ? 12 : W.mass === 3 ? 10 : 7;
   for (let j = 0; j < span; j++) {
    const t = j / span, flap = r((wind + 4) * t * t), x = r(shN[0] - 4 - t * drift) - flap;
    const row = t < 0.14 ? '..cdedddccbcbb' : t < 0.29 ? 'cdeedccbcbbaaba' : t < 0.57 ? 'cddcbcbaabccbaaa' : t < 0.82 ? 'cdcbabbabcbbabaa' : t < 0.92 ? 'cbbaabaacbbaa.ba' : 'bba..ba.bba...a';
    stamp(L, [W.tail < 22 ? row.slice(0, 11) : row], [x, r(shN[1]) + j], 0, 0, main);
    if (W.mass === 3 && W.tail > 28) stamp(L, [t > 0.9 ? 'aaabbbahhg' : 'abbcbbaabbba'], [x + 14, r(shN[1]) + j], 0, 0, far);
   }
  });
 }
 function leg(L, l, isFar) {
  const root = T(l.root), knee = T(l.knee), ank = T(l.ankle || l.ank), m = isFar ? far : main, d = isFar ? 1 : 0;
  tube(L, root, knee, 7 * k, 5.4 * k, W.M, { d, cuts: [0.8] });
  tube(L, knee, ank, 5.6 * k, 4.2 * k, W.M, { d, swell: 0.7, at: 0.28, cuts: [0.14, 0.86] });
  if (heavy) stamp(L, SPUR, knee, -4, -5, m); else stamp(L, KNEE, knee, -3, -3, m);
  const drop = r(F.oy - 6 - ank[1]);
  if (flat) fit(L, SABATON, pt(ank, -1, 1), pt(ank, 1, -6), m);
  else stamp(L, SABATON, ank, -3, drop >= 0 && drop <= 2 ? -3 + drop : -3, m);
 }
 function chest(L) {
  const body = W.mass === 3 ? plate.breast : plate.cuirass, gilt = W.metal === 'gild' || W.crown === 'sail';
  if (W.mass === 3) fit(L, body, pt(neck, -2, 0), pt(hip, -1, 0), main);
  if (heavy) fit(L, body, pt(neck, 2, 0), pt(hip, 1, 0), far);
  if (!flat) {
   const swing = -wind * 0.5;
   if (W.tail >= 24) stamp(L, SKIRT, hip, -6, 1, main, swing);
   if (heavy) stamp(L, HEM, hip, -6, 6, far, swing * 0.5);
   stamp(L, FAULD, hip, -6, 1, main, -wind * 0.2);
   if (W.crown === 'comet' || W.metal === 'gild') stamp(L, KIT.stole, hip, 0, 0, main, -wind * 0.25);
  }
  fit(L, body, neck, hip, main);
  if (!flat) {
   // the basilica breast's gilt: a ridge down the front and a band under the gorget
   if (gilt) { fit(L, rows('h/i/h/h/g/h/h/g'), pt(neck, 1, 3), pt(hip, 1, -2), main); stamp(L, ['ghhihhg', '.gghgg'], neck, -3, 1, main); }
   stamp(L, WAIST, hip, -8, -2, main);
   stamp(L, COLLAR, neck, -7, -2, main);
  }
 }
 function headPart(L) {
  const pal = art.dead ? { ...main, '*': INK } : main;
  if (flat) { fit(L, helm, pt(head, 6 * ux, 6 * uy), pt(head, -7 * ux, -7 * uy), pal); return; }
  if (W.face !== 'headsman' && W.face !== 'bone') stamp(L, GORGET, head, -3, -2, pal);
  const sway = clamp(-(wd.tilt || 0) * 0.14, -2, 2), q = pt(head, 1, 0), c = KIT[W.crown];
  if (W.crown === 'horns' || W.crown === 'fork') {
   stamp(L, c, q, -10, -hh - 1, pal, sway);
   stamp(L, ['..ghhhhhhgg', '.hihghihghig', 'ghhg.gh.gghg'], q, -6, -hh + 1, pal, sway);
  } else stamp(L, c, q, W.crown === 'comet' ? -17 : W.crown === 'veil' ? -10 : -Math.floor(Math.max(...c.map((l) => l.length)) * 0.72), -hh - (W.crown === 'veil' ? -1 : 4), pal, -wind * 0.5 + sway);
  stamp(L, helm, q, -6, 1 - hh, pal, sway);
 }
 function arm(L, j, isFar) {
  if (!j) return;
  const sh = T(j.sh || (isFar ? g.shF : g.shN)), el = T(j.el), hand = T(j.hand || j.wr || j.fist), m = isFar ? far : main, d = isFar ? 1 : 0;
  tube(L, sh, el, 5.4 * k, 4.6 * k, W.M, { d, cuts: [0.62] });
  tube(L, el, hand, 4.8 * k, 4 * k, W.M, { d, cuts: [0.18, 0.8] });
  stamp(L, ELBOW, el, -3, -2, m);
  stamp(L, GAUNT, hand, -3, -2, m);
  if (flat) return;
  if (isFar) { stamp(L, KIT.guard, pt(sh, 1, 1), -3, -4, m); return; }
  const cap = KIT[W.shoulder], joint = pt(sh, -2, 1);
  stamp(L, cap, joint, -Math.floor(Math.max(...cap.map((l) => l.length)) * 0.65), -Math.floor(cap.length * 0.52), m);
  if (W.mass >= 1) {
   const emblem = W.shoulder === 'lion' ? ['.jhi', 'ihkg', 'hig'] : W.crown === 'sail' ? ['...i', '..ih', '.ihg', 'ghg'] : W.crown === 'comet' ? ['..i', '.hjh', 'hgigh', '.hgh', '..g'] : null;
   if (emblem) stamp(L, emblem, joint, -4, -2, m);
  }
 }
 return { ward: true, cloth: false, back, leg, chest, head: headPart, arm, part, neck, near: shN };
}

// ------------------------------------------------------------------------------------------------ the pose
// Straker's legs for the three kinds on the city rig (their own build stands them at hip 27).
const CITY_HIP = 31.5 / 27;
export function wardenBuild(b, pose) {
 const id = pose?.recast?.s.id; if (!CITY.has(id)) return b;
 return { ...b, th: 15, sh: 14, ank: 4, T: 17.5 };
}
export function wardenPose(p, rig, id, n, i, count, action, rest) {
 const W = WARD[id]; if (!W || !p.hip) return;
 const city = rig.mode === 'city', phase = 2 * Math.PI * i / count, native = rig.p;
 const walk = /^(walk|move|run|charge)$/.test(n), still = /^(idle|hover|wait|brace)$/.test(n), hurt = /hurt|reel/.test(n);
 const wd = (p.wd = {});
 if ((walk || still) && action < 0) {
  // their rigs' own stance, not the roster's crouch: the weight over the hips, the head up
  p.lean = (/run|charge/.test(n) ? native.lean || 0 : Math.min(native.lean || 0, 9)) + (walk ? r(Math.sin(phase) * 1.2) : 0);
  p.hip = [...native.hip];
  if (walk) { wd.hy = Math.abs(Math.sin(phase)) > 0.8 ? 1 : 0; wd.tilt = Math.sin(phase - 1) * 6; }
 } else if (hurt) {
  // the blow snaps the head back, then he folds over it
  wd.hx = i ? 1 : -3; wd.hy = i ? 2 : -1; wd.tilt = i ? 6 : -16;
  if (!city && !i) { p.lean = (p.lean || 0) - 5; if (Array.isArray(p.anT)) p.anT = [p.anT[0] - 3, p.anT[1] + 3]; }
 } else if (action >= 0) {
  if (id === 'hollowplate' && n === 'ram') { p.lean = [0, -4, -9, -6, 10, 15, 11, 4, 0][i]; if (Array.isArray(p.anT)) p.anT = [p.anT[0] + (i > 3 && i < 7 ? 4 : 0), i > 3 ? 33 : 36]; }
  // the champion's ball: on the two frames before the great blow it comes down off the whirl and swings low past
  // his knees (where those frames' boxes are), instead of still turning over his helm
  if (id === 'chainchampion' && (i === 4 || i === 5) && p.ball) {
   p.anT = [10 + (i - 4) * 2, 34 - (i - 4)]; p.ball = [16 + (i - 4) * 3, 19 - (i - 4) * 2]; p.taut = 1; p.spin = i & 1; p.lean = 8 + (i - 4) * 4;
   delete p.wBack; delete p.trail; delete p.lag; delete p.dust;
  }
  wd.hx = [0, -1, -2, -1, 1, 2, 2, 1, 0][i]; wd.hy = [0, 0, -1, 0, 1, 1, 1, 0, 0][i]; wd.tilt = [0, -4, -10, -6, 6, 10, 6, 2, 0][i];
 }
 if (city) p.hip = [p.hip[0], p.hip[1] * CITY_HIP];
}

// ------------------------------------------------------------------------------------------------ the rim
// One light: the top of every silhouette edge of plate or cloth climbs one step of its own ramp, and the deepest
// tones along the under edge take the cold bounce. Runs on the finished frame, reading through the outline.
const RIMS = {};
export function wardenFinish(F, id) {
 const W = WARD[id]; if (!W) return;
 let where = RIMS[id];
 if (!where) { where = RIMS[id] = new Map(); for (const R of [W.M, W.C]) R.forEach((c, i) => { if (!where.has(c)) where.set(c, [R, i]); }); }
 const im = F.img, w = im.w, h = im.h, src = new Uint32Array(im.d);
 const body = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return false; const c = src[y * w + x]; return c >>> 24 > 0 && c !== INK; };
 const open = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !(src[y * w + x] >>> 24);
 for (let y = 1; y < h - 1; y++) for (let x = 0; x < w; x++) {
  const c = src[y * w + x], at = where.get(c); if (!at) continue;
  const [R, i] = at;
  if (!body(x, y - 1) && open(x, y - 2) && body(x, y + 1) && i > 0 && i < R.length - 1) im.d[y * w + x] = R[i + 1];
  else if (!body(x, y + 1) && open(x, y + 2) && !body(x + 1, y) && body(x, y - 1) && i > 0 && i < 2) im.d[y * w + x] = R[i + 1];
 }
}

// ------------------------------------------------------------------------------------------------ the blows' boxes
// The technique clips' boxes (frames 4, 5, 6) as they were tuned on the old bodies. _orders.mjs measures a box from
// the drawn frame, so a new body would move them: these keep every blow exactly where the fight has it.
const PIN = {
 charnelknight: {hook: [[12,-61,46,44],[12,-46,44,44],[12,-33,46,33]], reap: [[12,-56,41,43],[12,-39,39,39],[12,-27,41,27]], spike: [[10,-10,25,10],[26,-24,27,24],[42,-18,25,18]]},
 barnacleknight: {lift: [[12,-50,19,29],[12,-54,46,51],[12,-68,50,48]], hook: [[12,-58,20,25],[12,-41,47,41],[12,-25,44,25]], gale: [[9,-55,23,31],[27,-56,16,50],[37,-44,17,44]]},
 hellknight: {split: [[12,-68,37,36],[12,-59,37,38],[12,-25,42,25]], cinder: [[11,-49,19,7],[32,-49,19,7],[53,-28,19,7]], quake: [[10,-10,25,10],[26,-24,27,24],[42,-18,25,18]]},
 glacialknight: {shard: [[11,-38,18,6],[32,-39,18,6],[53,-37,18,6]], pin: [[12,-39,54,13],[12,-39,56,13],[12,-37,55,13]], spike: [[10,-10,25,10],[26,-24,27,24],[42,-18,25,18]]},
 standardbearer: {rally: [[10,-10,25,10],[26,-24,27,24],[42,-18,25,18]], pin: [[12,-50,71,13],[12,-50,71,13],[12,-49,71,13]], reap: [[12,-64,69,61],[12,-48,69,48],[12,-33,71,33]]},
 chainchampion: {hook: [[12,-28,12,19],[12,-25,13,22],[12,-55,48,51]], wheel: [[12,-24,12,21],[12,-26,9,19],[12,-72,48,46]], ram: [[12,-25,13,13],[12,-24,13,13],[12,-49,46,13]]},
 duellistduke: {pin: [[12,-48,69,13],[12,-49,71,13],[12,-48,70,13]], nick: [[12,-71,47,40],[12,-61,49,48],[12,-51,48,48]], rise: [[12,-54,54,51],[12,-60,46,44],[12,-78,62,52]]},
 skylancer: {pin: [[12,-39,51,13],[12,-40,53,13],[12,-38,52,13]], gale: [[9,-55,23,31],[27,-56,16,50],[37,-44,17,44]], lift: [[12,-51,29,31],[12,-58,33,37],[12,-69,42,40]]},
 boneguard: {pin: [[12,-43,58,13],[12,-39,64,13],[12,-41,62,13]], rise: [[12,-52,41,45],[12,-58,37,39],[12,-75,51,48]], reap: [[12,-58,55,54],[12,-43,58,43],[12,-32,59,32]]},
 sluiceguard: {hook: [[12,-54,54,51],[12,-40,52,40],[12,-27,55,27]], sweep: [[12,-69,63,57],[12,-52,68,52],[12,-37,64,37]], ram: [[12,-41,62,13],[12,-31,67,13],[12,-35,63,13]]},
 risewarden: {stock: [[12,-50,28,13],[12,-47,33,13],[12,-48,28,13]], bolt: [[11,-37,23,5],[32,-33,23,5],[53,-30,23,5]], volley: [[11,-37,21,7],[32,-39,21,7],[53,-30,21,7]]},
 redbow: {bolt: [[11,-39,23,5],[32,-42,23,5],[53,-18,23,5]], stock: [[12,-46,23,13],[12,-39,24,13],[12,-20,14,13]], dart: [[11,-39,19,4],[32,-42,19,4],[53,-18,19,4]]},
 wallarcher: {volley: [[11,-47,21,7],[32,-49,21,7],[53,-47,21,7]], nick: [[12,-48,10,22],[12,-27,20,25],[12,-22,20,22]], bolt: [[11,-49,23,5],[32,-49,23,5],[53,-49,23,5]]},
 hollowplate: {wheel: [[12,-49,14,20],[12,-55,17,28],[12,-56,15,24]], ram: [[12,-44,17,13],[12,-39,19,13],[12,-41,17,13]], rise: [[12,-51,27,35],[12,-58,29,33],[12,-60,26,28]]},
};
export function wardenBox(hit, id, move, i, L, X, Y) {
 const b = PIN[id]?.[move]?.[i - 4]; if (!b) return;
 hit[i] = [...b];
 // The drawn blow must reach its box: where the new body's smear stops a pixel or more short of the box's far or top
 // edge, a hard speed line carries it there (three flat tones of steel, brightest at the leading end).
 const q = L.bounds(); if (!q) return;
 const right = X + b[0] + b[2], top = Y + b[1], my = clamp(q.y + (q.h >> 1), top + 2, Y + b[1] + b[3] - 3);
 let y0 = my; for (let y = Math.max(top, 0); y < Y + b[1] + b[3]; y++) if (L.a(q.x + q.w - 1, y)) { y0 = y; break; }
 if (q.x + q.w < right) for (let x = q.x + q.w - 1; x < right; x++) { const t = right - 1 - x; L.px(x, y0, P.plate[t < 2 ? 6 : 5]); L.px(x, y0 + 1, P.plate[t < 1 ? 5 : 4]); }
 if (q.y > top) for (let x = right - 4; x < right; x++) { L.px(x, top, P.plate[6]); L.px(x, top + 1, P.plate[5]); }
}
