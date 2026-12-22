// The Iron Garrison's fourteen (atlas foe_knights), taken through the monster-art directive on 19 December 2026.
// The 18 December designs stand: every kind keeps the metal, dye, helm, crown, cop, mantle and build that
// tools/art/foes/_recast.mjs plans for it (`plan(...)` there is still the man's sheet). What changed is the craft.
//
// What was wrong:
//   - posture: remake() threw away each kind's own authored stance for walk and idle (a fixed forward pitch of up to
//     14 degrees and the hips sunk 1-2 px), so every knight stood hunched and squat beside Straker;
//   - proportions: an 18 px chest mask doubled 3 px over for the heavy, caps 12 px tall centred on the shoulder joint
//     and the helm set on the neck point, so the head sank between the shoulders and the legs read short;
//   - surface: mottled breast and limb masks with no plane to them, no rim, and the mantle hung off the sword shoulder;
//   - the death's loose helm was still the old rig's bright one, a different helm from the one he wore.
//
// What this file does (the recast's own path is untouched: other rosters still read it):
//   garrisonSkin(F, g, p, T)   the same five calls the recast's harness answers (back, leg, chest, head, arm) for the
//                              plate rig (_plate.mjs) and the Bulwark's (_bulwark.mjs), plus loose (the helm knocked
//                              off in the death). The helm, crown, cop and emblem drawings are the recast's own; the
//                              breast and limbs are the Phobos line's `plate` (broad planes, one lit ridge), the
//                              heavy men's breast in clean lames, the gilt men's with the gilt yoke and keel. A
//                              gorget lifts the helm off the shoulders; the mantle hangs from the back of the collar.
//   garrisonPose(...)          called by remake(): outside the technique clips every kind keeps the pose its own
//                              painter authored (hip 31-36, lean 3-4: Straker's 32 / 48), so the walk's counter-swing,
//                              the hurt's recoil and the collapse are the kind's own; cloth and plume lag a beat.
//   rim()                      one light, upper left: the top edge of every part climbs a step of its own ramp.
//   garrisonBox(id, move, i)   the technique clips' blow boxes, held to the 18 December bake (see below).
// Shared tables (`heads`, `suit`, `plate`) are only read, never written.
import { PHOBOS as P, ENV, INK } from '../palette.mjs';
import { heads, suit, plate } from './_harness.mjs';
import { DESIGN } from './_armiger.mjs';

const r = Math.round, rad = Math.PI / 180;
const pt = (a, x, y) => [a[0] + x, a[1] + y];
const rows = (s) => s.split('/');
const widthOf = (m) => Math.max(...m.map((l) => l.length));

// ---------------------------------------------------------------------------------------------------- the drawings
// the recast's helms (its `visor` table), as planned for each kind
const FACE = {
  ...heads,
  raven: rows('......45/....45654/...4553432/..354333322/.35433345554/234444332221/13221kkk***kk/22233221k34554/12123433223345/11223223212/.112122122/..1111211'),
  citadel: rows('..g...h...g/..hi.ihi.ih/..ghiihhhhg/.34555444332/245443333321/2443334455553/33222111kk**k/2312344322343/1123443322332/1124332232322/1123221222121/.12112112121/..111111111'),
  barbute: rows('.....ii/....3ih3/...45ih43/..454hg432/.4533gh3221/34332gh22221/333345555555/23221kkk***k/12332kkk23k/112331kk12k/1122132kk2k/.112112121/..1111111'),
  headsman: rows('...abbcdcc/..bccddcbbb/.bccbbbaaaab/.ccbbakkk*** /bcdbbaakkkk/ccbbbcbaakk/bbabaacbbaa/bbabaaabbbab/baabcbbaaba/aaabcdcbba/.aabcbbba/..aabbba'),
  reliquary: rows('....ghhig/....hijhg/...gghhhhg/..hih33343g/.hih33445432/.ig232233321/.hg32kkkk**k/ghg322343321/hhg332232332/hhg233233232/ghg122232121/.hg12212211/..gg111111'),
  hound: rows('..6......5/..54...554/..454455432/.34543333322/345433222222/234322111kk*/123322k***k/2234321234432/11232212345554/1122211122332/.12121kkk12/..12122221/....11111'),
};
// what rides the crown, and the caps on the shoulder (the recast's `atlas` table)
const CROWN = {
  horns: suit.horns,
  fork: rows('......i.......i/......ih.....hi/.....hih.....hih/....hihg.....ghih/...hihg.......ghih/..hihg.........ghih/.gihg...........ghig/..hihg.........ghih/...ghhhg.....ghhhg/.....gghhggghhgg'),
  sail: rows('.............f/...........eed/.........eefed/.......eefedc/....deeedccb/...decdccbaa/..edccbbaaa/.edcbbba/edcbba/dcbaa/bbaa/aa'),
  comet: rows('.............defed/.........cdefffeedd/.......cdeeedcccdeed/.....cdedccbbbbaacddb/...cddcbbaaa.....accb/..cdccbaa..........ab/.dccba/ccba/cba/aa'),
  veil: rows('....cddedcc/...cdeedcbbb/..cdeedcbbaa/.cddcbbabbaa/.dcbbaababa/cdcba.abaa/cbbaa..bba/bbaaa..aba/bba.a...a/ba..a/a'),
};
const BAND = ['..ghhhhhhgg', '.hihghihghig', 'ghhg.gh.gghg'];   // the gilt band horns and fork spring from
const COP = {
  wing: suit.wing, guard: suit.guard,
  fan: rows('6.........5/55.......54/454.....544/34543345543/.34555444332/.234443333321/..23222111221/...1134554321/...134432221/...12223443/....134432/....12221/.....11'),
  lion: rows('....hiiihhg/...iijhghhig/..hiihghhhihg/.hihhiggggigh/hihhjigkkiikg/ighhhigkgigkg/ghgiigghihiig/.gghhghgkkgg/.ghigggghhg/..ghiihggg/..ghhgggg/...ggg.g'),
  claw: rows('.....45..5/....454.54/..34554543/.455433332/34533211121/232213344321/12134433221/.1344221111/.122223432/..1343221/..132111/...111'),
  cuir: rows('....45665543/...4544333321/..454332222321/.3543211111121/243211344444321/321344554433221/12344333222211/13432211123321/.111234443321/..2344322111/..122233332/...1222211/....1111'),
};
const SPUR = rows('.....4/....54/...5543/..454332/.34543321/3432212221/132244332/123432211/.1222111/..1111');
const STOLE = rows('...hiihhgg/..hidddebhg/.hgeedccbgg/.ghddcbbagh/.ghcdcbbagh/.ghbcdcbagh/.ghabddbagh/.ghabccbagh/.ghacdcbaig/ghbcdcbagh/ghbccbbagh/ghccbbagh/hiedccbhg/hihhihhg/..g..g');
// The breasts, redrawn in planes (rows from the neck to the hip, the back to the left; the last five rows the fauld).
const BREAST = {
  cuirass: plate.cuirass,
  // the heavy men's: the same globose breast cut into lames, each with its lit lip and the shadow it throws
  lames: plate.breast.map((l, j) => (j > 3 && j < 12 && j % 3 === 2 ? l.replace(/[2-6]/g, '1') : j > 3 && j < 12 && j % 3 === 0 ? l.replace(/[2-5]/g, (c) => String(+c + 1)) : l)),
  // the gilt men's: a gilt yoke over the shoulders and a gilt keel down the breast
  basilica: plate.cuirass.map((l, j) => (j < 3 ? l.replace(/[2-6]/g, (c) => 'gghhij'[+c - 1]) : j < 12 && l[7] && l[7] !== '.' ? l.slice(0, 7) + (j % 4 === 3 ? 'i' : 'h') + l.slice(8) : l)),
};
const TIP = ['.343', '.2453', '.23453', '.123454', '...2345', '....123'];   // a sabaton up on its toe

// ---------------------------------------------------------------------------------------------------- the inks
const METAL = {
  iron: P.plate,
  abyss: [P.black[1], P.black[2], P.black[3], P.black[4], P.black[5], P.plate[4], P.plate[6]],
  gild: [ENV.gold[0], ENV.gold[1], ENV.gold[2], ENV.gold[3], ENV.gold[4], ENV.gold[5], P.bone[5]],
  ivory: [P.rag[2], ...P.bone],
};
const IDS = new Set(['axeknight', 'shieldknight', 'halberdier', 'greatknight', 'lancer', 'flailknight', 'crossbowman', 'hollowchamp', 'executioner', 'bannerknight', 'bellwarden', 'squire', 'hammerknight', 'javelineer']);
export const isGarrison = (id) => IDS.has(id);
// every kind in the armiger's harness, of any family: remake() leaves it the pose its own painter keyed
export const ownPose = (id) => IDS.has(id) || !!DESIGN[id];

function inks(s, far) {
  const metal = METAL[s.metal], cloth = P[s.dye], gold = ENV.gold.slice(1), hide = P.leather.slice(1);
  const map = { k: INK, '*': s.metal === 'gild' || s.face === 'headsman' ? P.plate[6] : s.dye === 'blood' ? ENV.flame[4] : ENV.gold[5] };
  const set = (keys, ramp) => [...keys].forEach((c, i) => { map[c] = ramp[Math.max(0, Math.min(ramp.length - 1, i - (far ? 1 : 0)))]; });
  set('0123456', metal); set('abcdef', cloth); set('ghij', gold); set('mno', hide);
  return { map, ramps: [metal, cloth, ENV.gold, P.leather] };
}
function stamp(L, a, m, x, y, map, sway = 0) {
  const x0 = r(a[0]) + x, y0 = r(a[1]) + y;
  m.forEach((row, j) => { const q = r(sway * (j / m.length) ** 2); for (let i = 0; i < row.length; i++) if (map[row[i]]) L.px(x0 + i + q, y0 + j, map[row[i]]); });
}
// a mask in the frame of its bone, one integer sample a pixel: no interpolation, nothing rotated as a bitmap
function fit(L, m, a, b, map, anchor = 0.5) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d < 1) return;
  const u = dx / d, v = dy / d, w = widthOf(m), h = m.length;
  for (let y = Math.floor(Math.min(a[1], b[1])) - w; y <= Math.max(a[1], b[1]) + w; y++)
    for (let x = Math.floor(Math.min(a[0], b[0])) - w; x <= Math.max(a[0], b[0]) + w; x++) {
      const t = (x - a[0]) * u + (y - a[1]) * v; if (t < 0 || t >= d) continue;
      const c = map[m[Math.min(h - 1, Math.floor(t * h / d))][Math.floor((x - a[0]) * v - (y - a[1]) * u + w * anchor)]];
      if (c) L.px(x, y, c);
    }
}
// One light, upper left: a pixel on the top edge of its part climbs a step of its own ramp; the deepest tones on an
// under edge at the front take the cold bounce. Run on each part's own layer, so every plate keeps a lit lip. Black
// steel (lift) takes its rim two steps up, to the moonlit tone: a dark man still shows his head and shoulders.
function rim(L, ramps, lift = 0) {
  const where = new Map(); for (const R of ramps) R.forEach((c, i) => { if (!where.has(c)) where.set(c, [R, i]); });
  const src = new Uint32Array(L.d), w = L.w, h = L.h, A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[y * w + x] >>> 24;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = src[y * w + x]; if (!(c >>> 24)) continue; const at = where.get(c); if (!at) continue; const [R, i] = at;
    if (!A(x, y - 1) && A(x, y + 1) && i > 0 && i < R.length - 1) L.d[y * w + x] = R[R === ramps[0] ? Math.max(i + 1, Math.min(lift, i + 2)) : i + 1];
    else if (!A(x, y + 1) && !A(x + 1, y) && i < 2 && A(x, y - 1)) L.d[y * w + x] = R[i + 1];
  }
}

export function garrisonSkin(F, g, p, T) {
  const art = p.recast, s = art.s, { wind, flat } = art;
  const { map: main, ramps } = inks(s, false), { map: dim } = inks(s, true);
  const shade = {}; for (const c of Object.keys(main)) shade[c] = METAL[s.metal][1];   // a part's cast shadow, one hard step
  const neck = T(g.neck), hip = T(g.hip), heavy = s.mass >= 2, floor = F.oy;
  const lean = Math.atan2(neck[0] - hip[0], hip[1] - neck[1]);   // the spine off the vertical, forward positive
  const lift = s.metal === 'abyss' ? 5 : 0;
  const part = (fn) => F.part((L) => { fn(L); rim(L, ramps, lift); }, { sep: INK });
  const done = (L) => rim(L, ramps, lift);
  F.recast = true;
  // ---- the mantle: it hangs from the back of the collar (not the sword shoulder), drifts behind him as far as the
  // recast set it, and lags the body by a beat; the great men's is lined
  function back() {
    if (flat) return;
    part((L) => {
      const reach = s.tail < 26 ? 0.28 : s.crown === 'comet' ? 0.48 : 0.17, root = pt(neck, -1 - r(Math.sin(lean) * 2), 1), span = s.tail, lined = s.mass === 3 && s.tail > 28;
      for (let j = 0; j < span && root[1] + j < floor - 2; j++) {
        const t = j / span, flap = r((wind + 1) * t * t), x = r(root[0] - 11 - t * s.tail * reach) - flap;
        const row = t < 0.14 ? '..cdedddccbcbb' : t < 0.29 ? 'cdeedccbcbbaaba' : t < 0.57 ? 'cddcbcbaabccbaaa' : t < 0.82 ? 'cdcbabbabcbbabaa' : t < 0.92 ? 'cbbaabaacbbaa.ba' : 'bba..ba.bba...a';
        if (lined) stamp(L, [x + 12, r(root[1]) + j], [t > 0.9 ? 'aaabbbaa' : 'abbcbbaabb'], 0, 0, dim);
        stamp(L, [x, r(root[1]) + j], [row], 0, 0, main);
      }
    });
  }
  function leg(L, l, far) {
    const root = T(l.root), knee = T(l.knee), ankle = T(l.ankle), m = far ? dim : main;
    if (!far && !flat) { fit(L, suit.thigh, pt(root, 1, 1), pt(knee, 1, 1), shade); fit(L, suit.shin, pt(knee, -1, 0), pt(ankle, -1, 0), shade); }
    if (heavy) fit(L, suit.thigh, pt(root, -2, 0), pt(knee, -1, 0), dim);
    fit(L, suit.thigh, root, knee, m); fit(L, suit.shin, knee, ankle, m);
    if (heavy) stamp(L, knee, SPUR, -4, -5, m); else stamp(L, knee, suit.knee, -3, -3, m);
    if (flat) fit(L, plate.sabaton, pt(ankle, -1, 1), pt(ankle, 1, -8), m);
    else if (l.pitch > 28) stamp(L, ankle, TIP, -2, -3, m);
    else stamp(L, ankle, plate.sabaton, -3, -3, m);
    done(L);
  }
  function chest(L) {
    const mask = BREAST[s.mass === 3 ? 'lames' : s.metal === 'gild' || s.crown === 'sail' ? 'basilica' : 'cuirass'];
    if (heavy) fit(L, mask, pt(neck, 2, 0), pt(hip, 1, 0), dim);
    fit(L, mask, neck, hip, main);
    if (!flat) {
      if (s.tail >= 24) stamp(L, hip, suit.skirt, -6, 0, main, -wind * 0.4);
      if (heavy) stamp(L, hip, suit.tasset, -9, 1, main, -wind * 0.2);
      if (s.crown === 'comet' || s.metal === 'gild') stamp(L, hip, STOLE, 0, 0, main, -wind * 0.25);
      stamp(L, hip, suit.waist, -8, -2, main);
      stamp(L, neck, ['..cdddeeedccba', 'ccdeedccbbaaaa', 'bbbccbaaaa', '..aaba'], -7, -2, main);
    }
    done(L);
  }
  // the helm on its neck. q is the rig's own point for the head (its nod and nudge already in it)
  function head(L, q) {
    const m = FACE[s.face], h = m.length, eyes = art.dead || (p.eye || 0) >= 3 ? { ...main, '*': INK } : main;
    if (flat) { fit(L, m, pt(q, 7, 0), pt(q, -6, 0), dim); done(L); return; }
    const tilt = Math.max(-35, Math.min(35, r(((p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0))) / 7) * 7)), on = Math.abs(tilt) > 8;
    const base = pt(q, 1 + r(Math.sin(lean) * 2), -3);
    // where the crown of the helm has gone when it is thrown back or nodded: what rides it goes with it
    const c = on ? pt(base, r(Math.sin(tilt * rad) * (h - 1)), r((1 - Math.cos(tilt * rad)) * (h - 1))) : base;
    // the gorget closes the gap to the breast, in the helm's own shadow: the head stands clear of the shoulders
    if (s.face !== 'headsman') stamp(L, base, heavy ? plate.gorget : plate.aventail, -4, -1, dim);
    if (s.crown === 'horns' || s.crown === 'fork') { stamp(L, c, CROWN[s.crown], -10, -h - 2, main); stamp(L, c, BAND, -6, -h, main); }
    else { const cr = CROWN[s.crown]; stamp(L, c, cr, s.crown === 'comet' ? -17 : s.crown === 'veil' ? -10 : -Math.floor(widthOf(cr) * 0.72), -h - (s.crown === 'veil' ? 0 : 5), main, -wind * 0.5); }
    if (on) fit(L, m, pt(c, widthOf(m) / 2 - 6, 1 - h), pt(base, widthOf(m) / 2 - 6, 1), eyes);
    else stamp(L, base, m, -6, 1 - h, eyes, Math.max(-2, Math.min(2, -(p.lean || 0) * 0.08)));
    done(L);
  }
  // the helm off its gorget (the death), crown and all: in the air it tumbles, at rest it lies on its side, the light out
  function loose(L, q, key, eye) {
    const m = FACE[s.face], h = m.length, w = widthOf(m), eyes = (eye ?? 4) >= 3 ? { ...main, '*': INK } : main;
    if (key === 'air') fit(L, m, pt(q, 5, -h + 3), pt(q, -3, 0), eyes);
    else if (key === 'nod') { if (s.crown === 'horns' || s.crown === 'fork') stamp(L, q, BAND, -6, -h, main); stamp(L, q, m, -6, 1 - h, eyes, 2); }
    else fit(L, m, pt(q, r(h / 2), -r(w / 2) + 1), pt(q, -r(h / 2), -r(w / 2) + 1), eyes);
    done(L);
  }
  function arm(L, j, far) {
    if (!j) return;
    const sh = T(j.sh), el = T(j.el), hand = T(j.hand), m = far ? dim : main;
    if (!far && !flat) { fit(L, plate.upper, pt(sh, 0, 1), pt(el, 0, 1), shade); fit(L, plate.vambrace, pt(el, 0, 1), pt(hand, 0, 1), shade); }
    if (heavy) fit(L, plate.upper, pt(sh, -1, 0), pt(el, -1, 0), m);
    fit(L, plate.upper, sh, el, m); fit(L, plate.vambrace, el, hand, m);
    stamp(L, el, plate.elbow, -3, -2, m);
    if (far || p.hn !== 'none') stamp(L, hand, plate.gauntlet, -3, -2, m);
    // the cop rides the point of the shoulder, not the neck: two fifths of it above the joint
    const cop = far ? suit.guard : COP[s.shoulder], joint = pt(sh, far ? 1 : -2, 1), x = far ? -3 : -Math.floor(widthOf(cop) * 0.65), y = -Math.floor(cop.length * (far ? 0.52 : 0.4));
    if (!far && !flat) stamp(L, joint, cop, x, y + 1, shade);
    stamp(L, joint, cop, x, y, m);
    if (!far && s.mass >= 1) {
      const emblem = s.shoulder === 'lion' ? ['.jhi', 'ihkg', 'hig'] : s.crown === 'sail' ? ['...i', '..ih', '.ihg', 'ghg'] : s.crown === 'comet' ? ['..i', '.hjh', 'hgigh', '.hgh', '..g'] : ['..55', '34543', '23321', '.121'];
      stamp(L, joint, emblem, -4, -1, m);
    }
    done(L);
  }
  return { cloth: false, back, leg, chest, head, arm, loose, part, neck, near: T(g.armN.sh) };
}

// The pose a clip frame is rendered in. `p` is what remake() has made of it, `own` the frame as the kind's painter
// authored it. Outside the technique clips the kind's own pose stands: nothing is pitched forward or sunk.
export function garrisonPose(p, own, n, i, count, action) {
  // a move made of another clip's poses does not keep that clip's own stroke marks (a fan, a head's path, a trail)
  if (action >= 0) { for (const key of ['path', 'fanB', 'headGap', 'trail', 'smear', 'streak', 'echo', 'lines', 'fan']) delete p[key]; return; }
  for (const key of ['lean', 'hip', 'tw', 'ht', 'anT']) { if (own[key] === undefined) delete p[key]; else p[key] = own[key]; }
  const phase = 2 * Math.PI * i / count, walk = /^(walk|run|ready)$/.test(n);
  // cloth and plume a beat behind the body: stronger on the move, thrown forward when he is struck
  p.recast.wind = /hurt/.test(n) ? [-5, 4, 1][i] ?? 0 : r(Math.sin(phase - Math.PI / 3) * (walk ? 3 : 1) + (walk ? 2 : 0));
}

// The technique clips' blow boxes (arts_foe_knights) are traced by _orders.mjs off the drawn frame. The fight was tuned
// on the boxes of the 18 December bake, so they are held here to the pixel; where the trace off the new frame would
// land more than 6 px from one, _orders.mjs draws the arc at the held box instead.
const BOX = {
  axeknight: {hook:{4:[12,-56,19,29],5:[12,-43,22,32],6:[12,-29,20,26]},split:{4:[12,-56,21,30],5:[12,-45,23,32],6:[12,-32,22,29]},hatchet:{4:[11,-50,16,7],5:[32,-47,16,7],6:[53,-39,16,7]}},
  shieldknight: {ram:{4:[12,-50,34,13],5:[12,-44,36,13],6:[12,-50,30,13]},sweep:{4:[12,-65,32,33],5:[12,-55,49,52],6:[12,-44,47,44]},rise:{4:[12,-22,12,19],5:[12,-58,28,35],6:[12,-67,37,38]}},
  halberdier: {pin:{4:[12,-41,62,13],5:[12,-42,64,13],6:[12,-39,61,13]},reap:{4:[12,-68,55,51],5:[12,-55,55,53],6:[12,-25,46,25]},hook:{4:[12,-77,51,47],5:[12,-68,59,55],6:[12,-57,58,53]}},
  greatknight: {split:{4:[12,-57,54,54],5:[12,-39,48,39],6:[12,-25,44,25]},quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},rise:{4:[12,-26,11,23],5:[12,-52,9,22],6:[12,-33,12,24]}},
  lancer: {pin:{4:[12,-43,65,11],5:[12,-46,67,13],6:[12,-44,66,13]},ram:{4:[12,-44,65,13],5:[12,-32,66,13],6:[12,-43,66,13]},lift:{4:[12,-54,58,53],5:[12,-58,44,40],6:[12,-67,40,38]}},
  flailknight: {hook:{4:[12,-70,50,47],5:[12,-37,44,37],6:[12,-25,43,25]},wheel:{4:[12,-39,13,24],5:[12,-49,14,21],6:[12,-52,18,29]},quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  crossbowman: {stock:{4:[12,-37,20,13],5:[12,-31,21,13],6:[12,-32,20,13]},bolt:{4:[11,-31,23,5],5:[32,-32,23,5],6:[53,-30,23,5]},volley:{4:[11,-32,21,7],5:[32,-33,21,7],6:[53,-31,21,7]}},
  hollowchamp: {rise:{4:[12,-30,14,23],5:[12,-35,14,26],6:[12,-66,44,37]},pin:{4:[12,-43,64,13],5:[12,-45,65,13],6:[12,-43,61,13]},wheel:{4:[12,-49,12,19],5:[12,-54,13,20],6:[12,-58,17,25]}},
  executioner: {reap:{4:[12,-30,16,26],5:[12,-33,36,33],6:[12,-23,30,23]},split:{4:[12,-65,32,28],5:[12,-58,43,47],6:[12,-56,48,51]},quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]}},
  bannerknight: {pin:{4:[12,-44,61,13],5:[12,-45,63,13],6:[12,-43,61,13]},rally:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},reap:{4:[12,-55,55,52],5:[12,-42,57,42],6:[12,-27,58,27]}},
  bellwarden: {toll:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},ram:{4:[12,-20,71,13],5:[12,-24,71,13],6:[12,-20,71,13]}},
  squire: {nick:{4:[12,-54,31,33],5:[12,-48,31,34],6:[12,-42,30,38]},rise:{4:[12,-32,9,11],5:[12,-42,9,14],6:[12,-42,10,16]},stock:{4:[12,-36,31,13],5:[12,-38,31,13],6:[12,-36,30,13]}},
  hammerknight: {quake:{4:[10,-10,25,10],5:[26,-24,27,24],6:[42,-18,25,18]},lift:{4:[12,-53,61,53],5:[12,-64,55,53],6:[12,-73,63,57]},ram:{4:[12,-24,61,13],5:[12,-24,63,13],6:[12,-20,61,13]}},
  javelineer: {pin:{4:[12,-48,40,13],5:[12,-50,39,13],6:[12,-50,39,13]},hook:{4:[12,-68,37,37],5:[12,-58,30,34],6:[12,-53,35,41]},javelin:{4:[11,-49,26,4],5:[32,-49,26,4],6:[53,-31,26,4]}},
};
// (21 December 2026: the armours stand taller, tools/art/foes/_armiger.mjs DESIGN[id].Z; a held box grows with its man)
export const garrisonZ = (id) => DESIGN[id]?.Z || 1;
export const garrisonBox = (id, move, i) => { const b = BOX[id]?.[move]?.[i], Z = DESIGN[id]?.Z || 1; return b && b.map((v) => Math.round(v * Z)); };
