// The Cold Stars (atlas foe_frost): what the observatory brought down out of the winter sky. Wraiths of rime, wisps and
// comets of starlight, a golem of old snow, archers and a knight in ice, a crystal spider, a wolf with a mane of
// icicles, the astronomer who called them, and the small cold things that came with them.
import { Pen, E, ENV, HERO, INK, WHITE, biped, quad, ikp, chain, wing, fr, cycle, walkBiped, walkQuad, fade, bakeFamily, HALF,
  add, sub, vlerp, len, unit, perp, ray, loc, bez, down, bipedDeath, mid, band, lerp, clamp, bayer, S, Cc } from './_elements.mjs';
import { bakePlatedAs, unplated } from './_plated.mjs';

const RC = E.rimecloth, SN = E.snow, CR = E.crys, ST = E.star, WO = E.wolf, AU = E.aurora, MO = E.moth, AS = E.astro, GOLD = E.gold, WOOD = ENV.wood;
const arcLen = (pts) => { let t = 0; for (let j = 0; j + 1 < pts.length; j++) t += len(sub(pts[j + 1], pts[j])); return t; };
// a spike of ice from b along deg: l long, w wide at the root
const spike = (k, b, deg, l, w, R = CR, i = 3) => { const u = ray(deg), n = perp(u); k.poly([add(b, n, -w / 2), add(b, u, l), add(b, n, w / 2)], R, { i }); };
// a little four-pointed glint (never a lone pixel)
const glint = (k, q, c) => { k.dot(q, c, 3, 1); k.dot(q, c, 1, 3); };
// a dithered streak trailing from a to b (a tail of light): solid at a, breaking up toward b
function streak(k, a, b, w0, R, i = 3) { const pts = [a, vlerp(a, b, 0.5), b], L = arcLen(pts); k.tube(pts, [w0, w0 * 0.6, 0.6], R, { i, fn: (s, u, t, x, y) => (bayer(x, y) < 1.15 - u / L ? R[clamp(i + (Math.abs(s) < 0.4 ? 1 : 0) - Math.floor((u / L) * 2), 0, R.length - 1)] : 0) }); }

// ------------------------------------------------------------------------------------------------ Ice Wraith
// A hooded robe of rime with nothing in it but two cold eyes; long clawed hands. It drifts, lifts its hands while
// shards of ice gather between them, and flings them at him.
function wraithDraw(k, p) {
  const ph = p.ph || 0, sw = S(ph) * 2, an = p.an || 0, th = p.th || 0, y = -(p.y || 0);
  const pts = [[1, y - 38], [0, y - 30], [-2.5, y - 20], [-5 + sw, y - 10], [-10 + sw * 1.6, y - 2]], L = arcLen(pts);
  const arm = (far) => { const sh = add([far ? -1.5 : 2.5, y - 35], [0, 0]), a = lerp(lerp(62, -62, an), -4, th) + (far ? -8 : 0), el = add(sh, ray(a), 7), h = add(el, ray(a + 14 - th * 12), 7);
    k.tube([sh, el, h], [4.4, 3.6, 2.6], RC, { b: far ? -0.25 : 0, i: 3 }); for (const d of [-16, 0, 16]) k.tube([h, add(h, ray(a + d), 4.5)], [1.4, 0.6], SN, { i: far ? 3 : 4 }); return h; };
  k.part(() => arm(true), { sep: RC[0] });
  k.part(() => { k.tube(pts, [10, 12.5, 11, 7, 1.5], RC, { i: 3, hi: true, fn: (s, u, t, x, yy) => (u / L > 0.62 && bayer(x, yy) < (u / L - 0.62) * 2.2 ? 0 : undefined) });
    for (const [o, d] of [[-3, 0], [0, 0.35], [3, 0.7]]) { const b = add(pts[3], [o, 1]), w = S(ph + d) * 3; k.tube([b, add(b, [-3 + w, 5]), add(b, [-6 + w * 1.5, 9])], [2.2, 1.4, 0.6], RC, { i: 2 }); } }, { sep: RC[0], sepAll: true });
  k.part(() => { const hd = [2.5, y - 42]; k.ball(hd, 6, 6.6, RC, { i: 3, hi: true }); k.poly([add(hd, [1, -2.5]), add(hd, [5.6, -1.5]), add(hd, [6, 3]), add(hd, [2.5, 4.5]), add(hd, [0.5, 1])], AS, { i: 0, rim: false });
    k.glow(add(hd, [4, 0]), 4, SN[4], 0.35); k.dot(add(hd, [3, 0]), SN[5], 2, 1); k.dot(add(hd, [5.5, 0.2]), SN[5], 1, 1);
    for (const [x, a, l] of [[-3, -110, 5], [0, -95, 6.5], [3, -80, 4.5]]) spike(k, add(hd, [x, -5.5]), a, l, 2.4, CR, 4); }, { sep: INK, sepAll: true });
  k.part(() => { const h = arm(false); k.mark('fire', add(h, [3, -2]));
    if (p.gl) { const c = add(h, [2, -6]); k.glow(c, 4 + p.gl * 3, SN[4], 0.5); spike(k, add(c, [-2, 2]), -70, 4 + p.gl * 3, 2.6, SN, 4); spike(k, add(c, [1, 2]), -40, 3 + p.gl * 2, 2.2, CR, 4); }
    if (th > 0.8) k.smear([[-10, y - 40], [0, y - 36], [12, y - 34]], [1, 2, 3]); }, { sep: INK });
}

// ------------------------------------------------------------------------------------------------ Star Wisp
// A spark of starlight with five points, turning; it circles him and then darts, a streak behind it.
function starDraw(k, p) {
  const c = [0, -10], r = p.r || 0, s = p.s ?? 1, st = p.st || 0;
  k.part(() => { k.glow(c, 9 + st * 2, ST[2], 0.45); if (st) streak(k, add(c, [-2, 0]), add(c, [-20 - st * 10, S(r / 72) * 2]), 6, ST, 3);
    if (p.burst !== undefined) { for (let j = 0; j < 8; j++) { const u = ray(j * 45 + 20), q = add(c, u, 4 + p.burst * 14); glint(k, q, ST[4 - (j % 2)]); } return; }
    const pts = []; for (let j = 0; j < 10; j++) pts.push(add(c, ray(r - 90 + j * 36), (j % 2 ? 2.6 : 6.5) * s));
    k.poly(pts, ST, { i: 3, up: 1 }); k.ball(c, 2.2 * s, 2.2 * s, ST, { i: 3, hi: true }); }, { sep: ST[0] });
}

// ------------------------------------------------------------------------------------------------ Comet Head
// A skull of blue ice with a mane of cold fire streaming behind it; they come across in a line, rising and falling.
function cometDraw(k, p) {
  const ph = p.ph || 0, c = [0, -9];
  k.part(() => { for (let j = 0; j < 5; j++) { const a = 180 + (j - 2) * 9 + S(ph + j * 0.2) * 6, l = 26 + ((j * 7) % 5) * 4 + S(ph + j * 0.3) * 5; streak(k, add(c, [-3, (j - 2) * 1.6]), add(c, ray(a), l), 6 - Math.abs(j - 2), j % 2 ? ST : SN, 3); } }, { sep: SN[0] });
  k.part(() => { if (p.crack) { for (let j = 0; j < 6; j++) { const u = ray(j * 60 + 10), q = add(c, u, 3 + p.crack * 10); k.poly([q, add(q, ray(j * 60 + 70), 3), add(q, u, 3)], SN, { i: 4 }); } return; }
    k.ball(c, 7.5, 7, SN, { i: 3, hi: true }); k.poly([add(c, [2, 1]), add(c, [8, 1.5]), add(c, [7, 6]), add(c, [2, 6.5])], SN, { i: 3 });
    k.poly([add(c, [1.5, -3]), add(c, [6, -2.5]), add(c, [5.5, 0.6]), add(c, [2, 0.8])], AS, { i: 0, rim: false }); k.dot(add(c, [4, -1]), ST[4], 2, 1);
    for (const x of [3, 5, 7]) k.line(add(c, [x, 3.5]), add(c, [x, 5.5]), AS[1]); k.line(add(c, [2, 3.8]), add(c, [7.5, 3.8]), AS[1]);
    for (const [x, a] of [[-4, -120], [-1, -100], [2, -85]]) spike(k, add(c, [x, -5.5]), a, 5, 2.4, CR, 4); }, { sep: INK, sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Snow Golem
// Old snow packed hard round stones and ice: two great boulders of body, a small head with coal eyes and an icicle
// beard, fists of blue ice. It tears a lump off itself and hurls it; near, it hammers with both fists.
const GOLEM = {
  d: { T: 20, UA: 11, FA: 11, TH: 8, SH: 8, ANK: 3, NK: 2, shD: 4, shN: -1, shF: 3 },
  tw: [16, 15, 18], aw: [7, 6, 5.6], lw: [8.5, 7.5, 7], R: { body: SN, arm: SN, leg: SN, skin: SN }, sep: SN[0],
  torso: (k, g) => { k.ball(g.at(3, 0), 14, 12, SN, { i: 3, hi: true }); k.ball(g.at(16, 1), 13, 11.5, SN, { i: 3, hi: true });
    for (const [u, v, a, l] of [[16, -9, 200, 7], [9, -12, 190, 6], [21, -6, 230, 6]]) spike(k, g.at(u, v), a, l, 4, CR, 3);
    for (const [u, v] of [[5, 6], [12, 8]]) k.ball(g.at(u, v), 2, 1.6, WO, { i: 1 }); },
  head: (k, g, p) => { const h = add(g.head, [2, -3]); k.ball(h, 7, 6.5, SN, { i: 3, hi: true }); k.line(add(h, [0, -2.5]), add(h, [6.5, -2]), SN[1]);
    for (const x of [2, 5.5]) { k.dot(add(h, [x, -1]), AS[0], 2, 2); } k.dot(add(h, [5.5, -1.5]), ST[4], 1, 1); k.dot(add(h, [2, -1.5]), ST[3], 1, 1);
    for (const [x, l] of [[1, 5], [3.5, 7], [6, 4.5]]) spike(k, add(h, [x, 4]), 95, l, 2.6, CR, 4); for (const [x, a] of [[-3, -115], [1, -95], [4, -75]]) spike(k, add(h, [x, -5.5]), a, 4, 2.4, CR, 4); },
  hand: (k, el, h, far) => { k.ball(h, 4.8, 4.4, CR, { i: far ? 2 : 3, hi: !far }); k.line(add(h, [-2, -1]), add(h, [2, 1]), CR[far ? 1 : 2]); },
  foot: (k, a, pitch, far) => k.ball(add(a, [1.5, -1.5]), 6.5, 3.4, SN, { i: far ? 2 : 3, cut: (u, v) => v > 0.4 }),
  near: (k, g, p) => { const b = add(g.armN.hand, [0, -6]); if (p.ball) k.ball(b, 6, 5.6, SN, { i: 4, hi: true }); k.mark('fire', b); if (p.sm) k.smear(p.sm, [1, 3, 5]); },
};
const golBase = { hip: [0, 19], lean: 6, curl: 4, an: [20, 20], af: [-10, 20], fn: [6, 0, 0], ff: [-6, 0, 0] };

// ------------------------------------------------------------------------------------------------ Rime Archer
// A hooded archer in a frost-stiff cloak, the face gone pale as snow; a bow of blue ice. It keeps its distance, nocks,
// draws to the cheek and looses.
const ARCH = {
  d: { T: 15, UA: 8, FA: 8, TH: 11, SH: 11.5, ANK: 2, NK: 2.5, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [7, 6.5, 8.5], aw: [2.8, 2.4, 2], lw: [3.8, 3.2, 2.6], R: { body: RC, arm: RC, leg: WO, skin: SN }, sep: RC[0],
  back: (k, g, p) => { const s = g.at(14, -3); k.tube([add(s, [-2, -4]), add(s, [-4, 8])], [4, 4], HERO.leather, { i: 2 }); for (const x of [-3.5, -1.5]) spike(k, add(s, [x, -4]), -100, 4, 2, SN, 4);
    const sw = p.sw || 0; k.poly([g.at(15, -4), g.at(15, 3), add(g.at(0, -3), [-3 + sw, 12]), add(g.at(0, -3), [-8 + sw, 11])], RC, { i: 2 }); },
  lower: (k, g, p) => { const f = g.at(1, 0), sw = p.sw || 0; k.poly([add(f, [-4.5, -1]), add(f, [4.5, -1]), add(f, [3.5 + sw, 10]), add(f, [-5 + sw, 10])], RC, { i: 2 }); k.line(add(f, [-4.5, 0]), add(f, [4.5, 0]), WO[3]); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.3); k.ball(L(0.5, -1), 4.4, 4.8, RC, { i: 3, hi: true }); k.poly([L(1.5, -2), L(4.6, -1.5), L(4.6, 2.6), L(1.5, 3)], SN, { i: 3 });
    k.dot(L(3.4, -0.4), AS[0], 2, 1); k.px(L(4, -0.4), SN[5]); k.line(L(-1, -4.6), L(4.5, -3.2), RC[4]); },
  hand: (k, el, h, far) => k.ball(h, 1.4, 1.3, SN, { i: far ? 2 : 3 }),
  near: (k, g, p) => {
    const h = g.armN.hand, s = g.armF.hand, bd = p.dr ? 2.5 : 0, top = add(h, [-3 - bd, -13]), bot = add(h, [-3 - bd, 13]);
    k.tube(bez(top, add(h, [4, 0]), bot, 8), [1.6, 2, 2.4, 2.6, 2.6, 2.4, 2, 1.6, 1.4], CR, { i: 3 });
    if (p.dr) { k.line(top, s, SN[4]); k.line(s, bot, SN[4]); } else k.line(top, bot, SN[3]);
    if (p.ar) { const t = p.dr ? add(h, [7, 0]) : add(s, [14, 0]); k.line(s, t, WOOD[3]); spike(k, t, 0, 4, 2.6, CR, 4); }
    k.mark('fire', add(h, [5, 0]));
  },
};
const arBase = { hip: [0, 23.5], lean: 4, an: [30, 10], af: [-10, 20], fn: [4, 0, 0], ff: [-4, 0, 0] };

// ------------------------------------------------------------------------------------------------ Crystal Spider
// A spider the size of a dog with a body of violet crystal; it hangs from the vault on a thread and lets itself down
// on him, or creeps up along the floor and rears to bite.
function spiderDraw(k, p) {
  const y = -(p.y ?? 0), lift = p.lift || 0, x0 = p.x || 0, ce = [x0 + 6, y - 9 - lift * 0.5], ab = [x0 - 8, y - 12 - lift * 0.2], ph = p.ph || 0;
  const roots = [2, 4.5, 7, 9.5], feet = [-15, -6, 12, 20];
  const leg = (j, far) => { const r = add(ce, [roots[j] - 6, 1]); let f;
    if (p.hang) f = add(r, [(j - 1.5) * 3.5, -6 - Math.abs(j - 1.5) * 1.5]);
    else if (p.dead) f = add(r, [(j - 1.5) * 2.5, -9]);
    else { const up = j >= 2 && lift ? lift * 1.4 : 0, g = (j + (far ? 1 : 0)) % 2, t = ph + g * 0.5; f = [x0 + feet[j] + (far ? -2 : 0) + S(t) * 3 + (j >= 2 ? lift * 1.2 : 0), -Math.max(0, Cc(t)) * 2.5 * (p.walk ? 1 : 0) - up]; }
    const m = vlerp(r, f, 0.5), kn = add(m, [0, -7 - Math.abs(f[0] - r[0]) * 0.25]); k.tube([r, kn, f], [2.4, 1.8, 0.8], CR, { i: far ? 1 : 2, b: far ? -0.2 : 0 }); k.dot(kn, CR[far ? 2 : 4], 2, 1); };
  k.part(() => { for (let j = 0; j < 4; j++) leg(j, true); }, { sep: CR[0] });
  k.part(() => { const P = [[0, -9], [7, -6], [9.5, 1], [6, 7], [-2, 8], [-9, 4], [-9.5, -3]].map((q) => add(ab, q));
    k.poly(P, CR, { i: 3, up: 2, fn: (x, yy, e) => (e === 0 && ((x + yy) % 6 === 0 || (x - yy) % 7 === 0) ? CR[4] : undefined) }); k.glow(add(ab, [0, 0]), 5, CR[5], 0.3);
    k.ball(ce, 5.4, 4.4, CR, { i: 2, hi: true }); for (const [dx, dy] of [[3.5, -1.8], [4.8, -0.6]]) k.dot(add(ce, [dx, dy]), ST[4], 2, 1);
    const fg = p.fg || 0; for (const d of [-1, 1]) k.tube([add(ce, [4.5, 2 + d * 0.6]), add(ce, [6 + fg * 2, 4 + d * fg * 1.5]), add(ce, [5 + fg * 3, 6.5 + d * fg])], [1.6, 1.2, 0.6], SN, { i: 4 });
    k.mark('fire', add(ce, [8, 3])); }, { sep: CR[0], sepAll: true });
  k.part(() => { for (let j = 0; j < 4; j++) leg(j, false); }, { sep: CR[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Rime Wolf
// A grey wolf with a mane of icicles; its breath smokes. It circles, rears its head back to draw breath and blows a
// cone of frost along the floor, or lunges and bites.
function wolfHead(k, q, deg, p) {
  const L = loc(q, deg), J = loc(L(0, 1.2), deg + (p.jaw || 0));
  k.poly([L(-2.5, -2.5), L(-4.5, -8.5), L(-0.5, -3.6)], WO, { i: 3 }); k.poly([J(-1, -0.5), J(8.5, 0.3), J(7.6, 2), J(0, 2.4)], WO, { i: 2 });
  if ((p.jaw || 0) > 6) { k.poly([L(0, 0.8), L(9, 0.6), J(8, -0.2), J(0, 0.4)], AS, { i: 0, rim: false }); k.px(L(8, 1.1), SN[5]); k.px(J(7, -0.5), SN[5]); }
  k.ball(L(0, -1), 4.4, 3.8, WO, { a: deg, i: 3, hi: true }); k.poly([L(0.5, -3), L(5, -2.2), L(9.4, -0.6), L(9.4, 0.9), L(0.5, 1.3)], WO, { i: 3 });
  k.dot(L(9.2, -0.3), AS[0], 2, 1); k.dot(L(3.2, -1.6), AU[4], 2, 1); k.line(L(0.5, 1.5), L(6, 1.6), SN[3]);
  k.mark('fire', L(10, 1.5));
}
const WOLF = {
  d: { BL: 18, BT: 8.5, BS: 8.5, FT: 8.5, FS: 8, NK: 7, side: 2.5, TL: [5, 5, 5, 4], ANK: 1 },
  bw: [9, 8.5, 12], lw: [3.8, 2.8, 2.2], nw: [8, 6], tw: [5, 2], R: { body: WO, leg: WO, tail: WO, belly: SN, claw: SN }, sep: WO[0], bellyAt: 0.5,
  back: (k, g) => { for (let j = 0; j < 6; j++) { const b = add(vlerp(add(g.sh, g.fw, 3), add(g.hip, g.fw, 1), j / 5), g.up, 4); spike(k, b, -120 + j * 4, 7 - j * 0.7, 3, j % 2 ? CR : SN, 4); }
    const nb = vlerp(g.sh, g.head, 0.45); for (let j = 0; j < 3; j++) spike(k, add(nb, [j * 1.6 - 1, -2.5]), -125 + j * 8, 6, 2.6, SN, 4); },
  head: (k, g, p) => { wolfHead(k, g.head, -((p.tilt || 0) + (p.neck ?? 10)) * 0.55 + (p.ha || 0), p); if (p.br) k.glow(add(g.head, [10, 2]), 3 + p.br * 2, SN[4], 0.5); },
};
const wfBase = { hip: [0, 17], tilt: 2, neck: 12, tail: [14, 8, 6, 6], nb: [-1, 0], fb: [-3, 0], nf: [19, 0], ff: [17, 0] };

// ------------------------------------------------------------------------------------------------ Astronomer
// The old man who opened the dome and called them down: a midnight robe sewn with stars, a beard to his belt, a tall
// hat with the moon on it, an orrery on a staff. He lifts the orrery and the sky drops stones on the place he chose.
function orrery(k, top, p) {
  const gl = p.gl || 0; if (gl) k.glow(top, 6 + gl * 4, ST[3], 0.45);
  for (const [rx, ry, a] of [[7, 2.4, -20], [6, 2, 35]]) { const pts = []; for (let j = 0; j <= 16; j++) { const t = (j / 16) * Math.PI * 2, c = Math.cos(t) * rx, s = Math.sin(t) * ry, r = (a * Math.PI) / 180; pts.push(add(top, [c * Math.cos(r) - s * Math.sin(r), c * Math.sin(r) + s * Math.cos(r)])); } for (let j = 0; j < 16; j++) k.line(pts[j], pts[j + 1], GOLD[j < 8 ? 2 : 4]); }
  k.ball(top, 3, 3, ST, { i: 3, hi: true }); k.dot(add(top, [6, -2]), ST[4], 2, 2); k.dot(add(top, [-5, 2]), GOLD[4], 2, 1);
}
const ASTR = {
  d: { T: 15, UA: 8, FA: 8, TH: 11, SH: 11, ANK: 2, NK: 2.5, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [8, 7.5, 9], aw: [3.2, 2.8, 2.2], lw: [3.6, 3, 2.4], R: { body: AS, arm: AS, leg: AS, skin: HERO.skin }, sep: AS[0], legs: false,
  lower: (k, g, p) => { const w = g.at(2, 0), sw = p.sw || 0;
    k.poly([add(w, [-5, -2]), add(w, [5, -2]), [9 + sw, -0.5], [-9 + sw, -0.5]], AS, { i: 3 });
    for (const [x, y] of [[-5, -6], [2, -10], [5, -4], [-2, -15], [-6, -12]]) glint(k, [x + sw * (1 - (-y) / 24), y], ST[3]);
    k.ball([8 + sw, -1], 2.6, 1.4, HERO.leather, { i: 2 }); },
  mid: (k, g) => { k.tube([g.at(4, -4.4), g.at(4, 4.6)], [2, 2], GOLD, { i: 2 }); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.3);
    k.poly([L(1, 1), L(5, 1.5), L(4, 13), L(0.5, 10), L(-1, 3)], SN, { i: 4 }); k.ball(L(1, -1), 3.6, 3.8, HERO.skin, { i: 2 }); k.poly([L(2, -1), L(5.2, -0.2), L(4.4, 3), L(1.5, 3)], SN, { i: 4 });
    k.dot(L(3.6, -1.4), AS[0], 2, 1); k.line(L(2, -2.8), L(5, -2.6), SN[4]);
    k.poly([L(-4.5, -3), L(5.5, -3.5), L(-1, -19)], AS, { i: 3 }); k.tube([L(-5, -3), L(6, -3.4)], [2.2, 2.2], AS, { i: 4 }); k.ball(L(0, -11), 1.8, 1.8, ST, { i: 4, cut: (u) => u > 0.2 }); },
  hand: (k, el, h, far) => k.ball(h, 1.5, 1.4, HERO.skin, { i: far ? 1 : 2 }),
  near: (k, g, p) => { const h = g.armN.hand, top = add(h, [0, -16]); k.shaft(add(h, [1, (p.st ?? 22)]), top, WOOD, { w: 2 }); orrery(k, add(top, [0, -4]), p); k.mark('fire', add(top, [0, -4])); },
};
const asBase = { hip: [0, 22], lean: 6, curl: 6, an: [20, 60], af: [-10, 20] };

// ------------------------------------------------------------------------------------------------ Glacier Knight
// Plate gone to blue ice, crystal growing out of the pauldrons, a kite shield of ice and a lance. It levels the lance
// and thrusts, or puts its head down and skates at him across the floor.
const KNI = {
  d: { T: 17, UA: 9, FA: 9, TH: 12, SH: 12.5, ANK: 2.5, NK: 2.5, shD: 3, shN: -0.5, shF: 2.2 },
  tw: [10, 9.5, 13], aw: [4.6, 3.8, 3.4], lw: [5.2, 4.4, 3.6], R: { body: RC, arm: RC, leg: RC, skin: RC, shin: SN }, sep: RC[0],
  farItem: (k, g, p, when) => { if (when !== 'over') return; const h = g.armF.hand; k.poly([add(h, [-4, -9]), add(h, [8, -9]), add(h, [8, 3]), add(h, [2, 12]), add(h, [-4, 3])], CR, { i: 2, up: 2 }); k.line(add(h, [2, -8]), add(h, [2, 10]), CR[4]); },
  lower: (k, g) => { const f = g.at(0.5, 0); k.poly([add(f, [-5, -1]), add(f, [5, -1]), add(f, [6, 6]), add(f, [-6, 6])], RC, { i: 2 }); },
  mid: (k, g) => { k.tube([g.at(16, -5), g.at(16, 6)], [6, 6], SN, { i: 3, hi: true }); for (const [u, v, a] of [[17, -3, -110], [17, 1, -90], [16, 4, -70]]) spike(k, g.at(u, v), a, 6, 3, CR, 4); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.4); k.ball(L(0.5, -1.5), 4.8, 5.6, SN, { i: 3, hi: true }); k.line(L(1, -1.2), L(5, -1.2), AS[0]); k.dot(L(3.5, -1.4), ST[4], 2, 1);
    for (const [x, a, l] of [[-3, -125, 6], [-0.5, -100, 8], [2, -80, 5]]) spike(k, L(x, -6.5), a, l, 2.6, CR, 4); },
  hand: (k, el, h, far) => k.ball(h, 2.2, 2, SN, { i: far ? 2 : 3 }),
  near: (k, g, p) => { const h = g.armN.hand, u = ray(p.la ?? -18), b = add(h, u, -14), t = add(h, u, 40); k.shaft(b, t, SN, { w: 2.4, i: 3 }); spike(k, t, p.la ?? -18, 12, 4, CR, 4);
    k.poly([add(h, perp(u), -4), add(h, u, 7), add(h, perp(u), 4)], SN, { i: 3 }); k.mark('fire', add(t, u, 10)); if (p.sm) k.smear(p.sm, [1, 2, 3]); },
};
const knBase = { hip: [0, 27], lean: 6, anT: [9, 31], af: [40, 40], fn: [4, 0, 0], ff: [-4, 0, 0], la: -18 };

// ------------------------------------------------------------------------------------------------ Sleet Sprite
// A child-sized thing of ice on four glassy wings; it flits over him and shakes a curtain of sleet down.
function spriteDraw(k, p) {
  // its four wings are glass: pale ice with a darker vein down each and a lit leading edge, all four set behind the
  // body (the near pair paler), so the little figure of ice reads in front of them and not lost in one dark mass
  const y = -(p.y ?? 0), wa = p.wa ?? -60, ar = p.ar || 0, b = [0, y - 22], IC = ENV.ice, GL = IC.slice(3, 7);
  const gwing = (q, a, ch, span, dep, far) => { const w = wing(k, q, a, ch, GL, { kind: 'insect', span, depth: dep, far }); k.tube([q, w.wr, w.tip], [1, 0.8, 0.6], IC, { i: far ? 2 : 3 }); };
  k.part(() => { gwing(add(b, [-1, -2]), wa - 14, 0.8, [5, 7], 7, true); gwing(add(b, [-1, 1]), wa + 40, 0.7, [4, 5], 5, true); }, { sep: IC[2] });
  k.part(() => { gwing(add(b, [0, -2]), wa, 0.9, [6, 8], 8, false); gwing(add(b, [0, 1]), wa + 46, 0.8, [4, 6], 6, false); }, { sep: IC[2] });
  k.part(() => { k.tube([b, add(b, [-1, 9]), add(b, [-3, 15])], [5, 4, 1.2], SN, { i: 3, hi: true }); for (const d of [-1, 1]) { const s = add(b, [0, 2]), a = lerp(70, -50, ar) + d * (20 + ar * 30); k.tube([s, add(s, ray(a), 6)], [1.8, 1.2], SN, { i: d > 0 ? 4 : 3 }); }
    const h = add(b, [1, -4]); k.ball(h, 4, 4, SN, { i: 3, hi: true }); k.dot(add(h, [2, 0]), AS[0], 2, 1); for (const [x, a] of [[-2, -150], [-1, -120], [1, -95]]) spike(k, add(h, [x, -2]), a, 5, 2, CR, 4);
    k.mark('fire', add(b, [0, 8]));
    for (let j = 0; j < 3; j++) glint(k, add(b, [-3 + j * 3, 18 + ((j * 5 + (p.f || 0) * 3) % 7)]), SN[4]); }, { sep: INK, sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Frost Moth
// A grey moth as broad as a shield, rime on its wings and two pale eye-spots; it beats its wings at him and the frost
// on them comes off in a stinging cloud.
function mothWing(k, q, a, l, R, far, spot) {
  const pts = [q, add(q, ray(a - 26), l * 0.6), add(q, ray(a - 10), l), add(q, ray(a + 8), l * 0.95), add(q, ray(a + 30), l * 0.62), add(q, ray(a + 60), l * 0.3)];
  k.poly(pts, R, { i: far ? 1 : 2, fn: (x, y, e) => (e > 0 ? SN[far ? 3 : 4] : undefined) });
  if (spot) { const c = add(q, ray(a + 2), l * 0.6); k.ball(c, 3, 2.6, AU, { i: far ? 2 : 3 }); k.dot(c, AS[0], 2, 1); }
}
function mothDraw(k, p) {
  const y = -(p.y ?? 0), wa = p.wa ?? -60, c = [1, y - 18];
  k.part(() => { mothWing(k, add(c, [-1, -1]), wa - 10, 18, MO, true, true); mothWing(k, add(c, [-2, 1]), wa + 40, 12, MO, true, false); }, { sep: MO[0] });
  k.part(() => { k.tube([add(c, [-1, 0]), add(c, [-7, 2]), add(c, [-12, 4])], [6, 5, 2], MO, { i: 2, fn: (s, u, t, x) => (x % 3 === 0 ? MO[1] : undefined) }); k.ball(c, 4, 3.6, MO, { i: 3, hi: true });
    const h = add(c, [5, -0.5]); k.ball(h, 2.6, 2.4, MO, { i: 2 }); k.dot(add(h, [1.5, -0.3]), ST[4], 2, 1);
    for (const d of [0, 2]) { const a = bez(add(h, [0, -2]), add(h, [4 + d, -9]), add(h, [9 + d, -8 + d]), 4); k.tube(a, [1, 1, 0.8, 0.6, 0.5], MO, { i: 3 }); }
    for (const x of [-2, 1]) k.line(add(c, [x, 3]), add(c, [x + 2, 7]), MO[1]); k.mark('fire', add(c, [6, 8])); }, { sep: MO[0], sepAll: true });
  k.part(() => { mothWing(k, add(c, [0, -1]), wa, 21, MO, false, true); mothWing(k, add(c, [-1, 1]), wa + 46, 13, MO, false, false); if (p.dust) for (let j = 0; j < 6; j++) glint(k, add(c, [6 + j * 3, 6 + ((j * 7) % 9)]), SN[3 + (j % 2)]); }, { sep: MO[0] });
}

// ------------------------------------------------------------------------------------------------ Aurora Serpent
// A ribbon of the northern lights with a serpent's head; it swims through the air in long waves, its body trailing
// after it in pieces of light, and opens its jaws to strike.
function serpHead(k, p) {
  const c = [0, -11], ph = p.ph || 0, J = loc(add(c, [-1, 2]), p.jaw || 0);
  k.part(() => { for (let j = 0; j < 3; j++) { const b = add(c, [-6 + j * 2.5, -3]), a = -150 + j * 12 + S(ph + j * 0.3) * 10; spike(k, b, a, 9 - j * 2, 3, j % 2 ? ST : AU, 4); }
    k.poly([J(0, 0), J(11, 0.5), J(10, 2.6), J(0, 3)], AU, { i: 2 }); if ((p.jaw || 0) > 8) { k.poly([add(c, [0, 2]), add(c, [11, 1.6]), J(10, 0.5), J(0, 0.4)], AS, { i: 0, rim: false }); for (const x of [4, 7, 10]) k.px(add(c, [x, 2]), SN[5]); }
    k.tube([add(c, [-8, 0]), add(c, [0, -0.5]), add(c, [11, 0.6])], [7, 6.4, 3.4], AU, { i: 3, hi: true }); k.dot(add(c, [5, -1.5]), ST[4], 2, 1); k.glow(add(c, [5, -1.5]), 3, ST[3], 0.4);
    for (const d of [0, 1]) k.tube(bez(add(c, [9, 1]), add(c, [4, 6 + d * 2]), add(c, [-4, 6 + d * 4 + S(ph) * 2]), 4), [1, 0.9, 0.8, 0.7, 0.5], ST, { i: 3 });
    k.mark('fire', add(c, [12, 1])); }, { sep: AU[0], sepAll: true });
}
const segShot = (k, a, f) => { const r = [5, 4, 3][f], c = [0, 0]; k.glow(c, r + 3, AU[3], 0.35); k.ball(c, r, r * 0.8, AU, { i: 3, hi: true, fn: (u, v, t, x, y) => (Math.abs(v) > 0.7 && bayer(x, y) < 0.5 ? 0 : undefined) }); spike(k, add(c, [0, -r * 0.6]), -110, r + 2, 2.4, ST, 3); };

// ------------------------------------------------------------------------------------------------ Shardling
// A small beast like a hedgehog whose quills are crystal. It curls into a spiked ball and rolls at him, and when it
// stops it bristles and shoots its quills.
function shardDraw(k, p) {
  const ph = p.ph || 0, br = p.br || 0;
  if (p.roll !== undefined) { k.part(() => { const c = [0, -8]; for (let j = 0; j < 7; j++) spike(k, add(c, ray(p.roll + j * 51.4), 6), p.roll + j * 51.4, 5, 3.6, CR, j % 2 ? 3 : 4); k.ball(c, 7, 7, WO, { i: 2, hi: true }); k.line(add(c, ray(p.roll), 3), add(c, ray(p.roll + 180), 3), WO[1]); }, { sep: CR[0] }); return; }
  const legs = (far) => { for (const [x, o] of far ? [[-6, 0.5], [5, 0]] : [[-4, 0], [7, 0.5]]) { const up = p.walk ? Math.max(0, S(ph + o)) * 2 : 0; k.tube([[x, -4], [x + S(ph + o) * 1.5 * (p.walk ? 1 : 0), -up]], [2.4, 2], WO, { i: far ? 1 : 2 }); } };
  k.part(() => legs(true), { sep: WO[0] });
  k.part(() => { const c = [-1, -7 - br]; for (let j = 0; j < 7; j++) { const a = -170 + j * 22 + br * (j - 3) * 3; spike(k, add(c, ray(a), 5), a, 5 + br * 4 + (j % 2), 3.4, CR, j % 2 ? 3 : 4); }
    k.ball(c, 8.5, 6, WO, { i: 2, hi: true }); k.tube([add(c, [5, 1]), add(c, [11, 3 + br * 0.5])], [5, 2], WO, { i: 3 }); k.dot(add(c, [11.5, 3 + br * 0.5]), AS[0], 2, 1); k.dot(add(c, [7.5, 0]), ST[4], 1, 1); k.dot(add(c, [7, -0.5]), ST[3], 1, 1);
    k.mark('fire', add(c, [0, -9])); }, { sep: WO[0], sepAll: true });
  k.part(() => legs(false), { sep: WO[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ missiles
const shardShot = (R) => (k, a, f) => { const u = ray(a), n = perp(u), c = [0, 0]; k.poly([add(c, u, 9), add(c, n, 2.8), add(c, u, -7), add(c, n, -2.8)], R, { i: 3, up: 2 }); k.line(c, add(c, u, 7), SN[5]); if (f) glint(k, add(c, u, -10), SN[4]); else k.dot(add(c, u, -9), SN[3], 2, 1); };
const arrowShot = (k, a) => { const u = ray(a), n = perp(u), c = [0, 0]; k.line(add(c, u, -9), add(c, u, 5), WOOD[3]); k.line(add(add(c, u, -9), n, 1), add(add(c, u, -6), n, 1), SN[4]); k.line(add(add(c, u, -9), n, -1), add(add(c, u, -6), n, -1), SN[3]); spike(k, add(c, u, 4), a, 5, 3, CR, 4); };
const ballShot = (k, a, f) => { k.ball([0, 0], 5, 4.8, SN, { i: 3, hi: true }); k.dot(f ? [2, 1] : [-2, -1], SN[2], 2, 1); k.dot(f ? [-1, 2] : [1, -2], CR[3], 2, 1); };
const mistShot = (k, a, f) => { const r = 3 + f * 2.4; k.glow([0, 0], r + 3, SN[3], 0.45 - f * 0.06); k.ball([0, 0], r, r * 0.8, SN, { i: 4, fn: (u, v, t, x, y) => (bayer(x, y) < 0.85 - f * 0.18 - (u * u + v * v) * 0.4 ? undefined : 0) }); glint(k, [f - 2, -r * 0.5], SN[5]); };
const meteorShot = (k, a, f) => { const u = ray(a), c = [0, 0]; streak(k, add(c, u, -2), add(c, u, -16 - f * 3), 7, ST, 3); k.ball(c, 4.4, 4.2, WO, { i: 2, hi: true }); k.dot(add(c, u, 2), ST[4], 2, 2); };
const sigilShot = (k, a, f) => { const lvl = (f + 1) / 7, hot = f >= 4; for (let j = 0; j < 24; j++) { const t = (j / 24) * Math.PI * 2, q = [Math.cos(t) * 13, Math.sin(t) * 3.2 - 1]; if (bayer(j, f) < lvl + 0.2) k.dot(q, ST[hot ? 4 : 2 + (j % 2)], 2, 1); }
  k.dot([0, -1], ST[hot ? 4 : 3], 5, 1); k.dot([0, -1], ST[hot ? 4 : 3], 1, 3); if (hot) { k.glow([0, -14], 10, ST[3], 0.4); k.tube([[0, -40], [0, -1]], [3 + (f - 4) * 2, 6], ST, { i: 3 }); } };
const flakeShot = (k, a, f) => { for (let j = 0; j < 6; j++) { const u = ray(f * 15 + j * 60); k.line([0, 0], add([0, 0], u, 3.5), SN[4]); } k.dot([0, 0], SN[5], 2, 2); };
const dustShot = (k, a, f) => { for (let j = 0; j < 14; j++) { const q = [((j * 37) % 17) - 8 + (j % 3) * f * 0.6, ((j * 23) % 13) - 6 + f * 1.2]; if (bayer(j, f) < 1 - f / 7) k.dot(q, (j % 3 ? SN : MO)[3 + (j % 2)], 2, 1); } };
const threadShot = (k) => { for (let y = 0; y < 32; y++) k.dot([0, y], SN[(y >> 1) % 2 ? 3 : 2], 1, 1); };
const spineShot = (k, a) => { const u = ray(a), n = perp(u), c = [0, 0]; k.poly([add(c, u, 7), add(c, n, 1.8), add(c, u, -5), add(c, n, -1.8)], CR, { i: 3, up: 2 }); };

export const KINDS = {
  icewraith: {
    name: 'Ice Wraith', cell: [80, 72, 40, 64], base: { y: 2 }, draw: wraithDraw,
    anims() {
      const mv = cycle(6, 7, (t) => ({ ph: t, y: 2 + S(t) }));
      return {
        move: { loop: true, frames: mv }, idle: { loop: true, frames: mv },
        attack: { hit: 4, frames: [fr(8, { an: 0.5, ph: 0.1 }), fr(10, { an: 1, gl: 0.5, ph: 0.2 }), fr(10, { an: 1, gl: 1, ph: 0.35 }), fr(4, { an: 0.7, th: 0.5, gl: 1, ph: 0.5 }), fr(4, { th: 1, ph: 0.6 }), fr(12, { th: 1, ph: 0.75 }), fr(8, { th: 0.4, ph: 0.9 })] },
        hurt: { frames: [fr(3, { an: 0.6, ph: 0.5, y: 0 }), fr(8, { an: 0.2, ph: 0.7 })] },
        death: { frames: [fr(6, { an: 1, ph: 0.2 }), fr(8, { an: 0.6, ph: 0.4, y: 0 }), ...fade(fr(6, { an: 0.3, ph: 0.6, y: -2 }), 4, 6)] },
      };
    },
    shots: { shard: { angles: HALF, n: 2, dur: 3, cell: [32, 32, 16, 16], draw: shardShot(CR) } },
  },
  starwisp: {
    name: 'Star Wisp', cell: [64, 40, 40, 30], base: {}, draw: starDraw,
    anims() {
      const tw = cycle(5, 4, (t) => ({ r: t * 72, s: 1 + S(t) * 0.08 }));
      return {
        move: { loop: true, frames: tw }, idle: { loop: true, frames: tw },
        attack: { frames: [fr(6, { r: 0, s: 0.8 }), fr(6, { r: 20, s: 0.65 }), fr(8, { r: 40, s: 0.6 }), fr(4, { r: 60, s: 1.2 })] },
        dart: { loop: true, hit: [0, 1], box: [-6, -16, 14, 12], frames: [fr(3, { r: 0, st: 1 }), fr(3, { r: 36, st: 0.8 })] },
        hurt: { frames: [fr(3, { r: 10, s: 0.7 }), fr(6, { r: 30 })] },
        death: { frames: [0, 0.25, 0.5, 0.75, 1].map((b) => fr(4, { burst: b })) },
      };
    },
  },
  comet: {
    name: 'Comet Head', cell: [96, 40, 72, 30], base: {}, draw: cometDraw,
    anims() {
      const mv = cycle(4, 4, (t) => ({ ph: t }));
      return { move: { loop: true, frames: mv }, idle: { loop: true, frames: mv }, hurt: { frames: [fr(4, { ph: 0.5 })] }, death: { frames: [0.2, 0.5, 0.8, 1.1].map((c, j) => ({ ...fr(4, { crack: c, ph: j / 4 }), o: { dissolve: j * 0.2 } })) } };
    },
  },
  snowgolem: {
    name: 'Snow Golem', cell: [128, 112, 56, 100], base: golBase, draw: (k, p) => biped(k, GOLEM, p),
    anims() {
      const b = golBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(14, { hip: [0, H - 0.6], an: [24, 20], af: [-6, 20] }), fr(16, { hip: [0, H - 0.8], an: [26, 18] }), fr(14, { hip: [0, H - 0.3] })] },
        move: walkBiped(b, { stride: 8, lift: 2.5, bob: 1.4, swing: 14, n: 8, dur: 8, sway: 0.8 }),
        attack: { hit: 2, frames: [fr(12, { an: [150, 30], af: [140, 30], ball: 1, lean: -6, hip: [-1, H] }), fr(14, { an: [178, 10], af: [172, 10], ball: 1, lean: -14, curl: -4, hip: [-2, H], fn: [8, 0, 0], ff: [-6, 0, 0] }),
          fr(4, { an: [100, -10], af: [92, -10], lean: 16, fn: [9, 0, 0], ff: [-6, 0, 0], sm: [[-10, -70], [14, -64], [30, -44]] }), fr(16, { an: [70, 0], af: [60, 0], lean: 20, fn: [9, 0, 0], ff: [-6, 0, 0] }), fr(10, { lean: 10 })] },
        slam: { hit: [3, 4], box: [6, -24, 36, 24], frames: [fr(10, { an: [160, 20], af: [150, 20], lean: -6 }), fr(12, { an: [178, 0], af: [176, 0], lean: -12, hip: [-1, H + 1] }), fr(3, { an: [120, -10], af: [116, -10], lean: 14 }),
          fr(4, { anT: [30, 8], afT: [27, 8], lean: 40, curl: 10, hip: [3, H - 4], fn: [10, 0, 0], ff: [-6, 0, 0] }), fr(16, { anT: [30, 6], afT: [27, 6], lean: 42, curl: 12, hip: [3, H - 5], fn: [10, 0, 0], ff: [-6, 0, 0] }), fr(12, { lean: 16, an: [60, 10], af: [50, 10] }), fr(8, {})] },
        hurt: { frames: [fr(3, { lean: -8, ha: -10, an: [50, 30], hip: [-1, H] }), fr(8, { lean: 0, an: [30, 20] })] },
        death: { frames: bipedDeath(H, down({ hip: [2, 8], ha: 10, anT: [28, 3], afT: [25, 3], fn: [-12, 0.5, 0], ff: [-14, 0.5, 0] })) },
      };
    },
    shots: { snowball: { n: 2, dur: 4, cell: [20, 20, 10, 10], draw: ballShot } },
  },
  frostarcher: {
    name: 'Rime Archer', cell: [112, 96, 48, 84], base: arBase, draw: (k, p) => biped(k, ARCH, p),
    anims() {
      const b = arBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(14, { hip: [0, H - 0.4], sw: 0.5 }), fr(16, { hip: [0, H - 0.5], sw: 1 }), fr(14, { sw: 0.4 })] },
        move: walkBiped(b, { stride: 9, lift: 3, bob: 1, swing: 16, n: 8, dur: 6, extra: (t) => ({ sw: S(t) * 1.5 }) }),
        attack: { hit: 3, frames: [fr(10, { an: [60, 10], afT: [6, 36], ar: 1 }), fr(8, { an: [86, 0], afT: [9, 41], ar: 1, lean: 0 }), fr(18, { an: [90, 0], afT: [0, 43], ar: 1, dr: 1, lean: -2, fn: [7, 0, 0], ff: [-6, 0, 0] }),
          fr(3, { an: [92, 0], afT: [-4, 43], lean: -3, fn: [7, 0, 0], ff: [-6, 0, 0] }), fr(14, { an: [90, 0], afT: [-5, 41], lean: -2, fn: [7, 0, 0], ff: [-6, 0, 0] }), fr(10, { an: [50, 10] })] },
        hurt: { frames: [fr(3, { lean: -10, ha: -10, an: [60, 30], hip: [-1, H] }), fr(8, { lean: -2 })] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4.5], fn: [-14, 0.5, 0], ff: [-16, 0.5, 0] })) },
      };
    },
    shots: { arrow: { angles: HALF, n: 1, cell: [32, 32, 16, 16], draw: arrowShot } },
  },
  crystalspider: {
    name: 'Crystal Spider', cell: [80, 56, 40, 44], base: {}, draw: spiderDraw,
    anims() {
      return {
        hang: { loop: true, frames: [fr(20, { hang: 1, y: 2 }), fr(20, { hang: 1, y: 2.5, fg: 0.3 })] },
        drop: { frames: [fr(6, { y: 3, lift: 2 })] },
        idle: { loop: true, frames: [fr(18, {}), fr(14, { fg: 0.4, y: 0.4 })] },
        move: { loop: true, speed: 1.1, frames: cycle(6, 4, (t) => ({ ph: t, walk: 1, y: Math.abs(S(t * 2)) * 0.5 })) },
        attack: { hit: [3, 4], box: [4, -18, 24, 18], frames: [fr(8, { lift: 4, fg: 0.6 }), fr(12, { lift: 7, fg: 1, x: -2 }), fr(6, { lift: 8, fg: 1, x: -3 }), fr(3, { lift: 1, fg: 0, x: 6 }), fr(10, { lift: 0, fg: 0.2, x: 6 }), fr(10, { x: 2 })] },
        hurt: { frames: [fr(3, { lift: 3, x: -2, fg: 1 }), fr(8, {})] },
        death: { frames: [fr(5, { lift: 5, fg: 1 }), fr(30, { dead: 1, y: -2 }), ...fade(fr(5, { dead: 1, y: -2 }))] },
      };
    },
    shots: { thread: { n: 1, cell: [4, 32, 2, 0], draw: threadShot } },
  },
  rimewolf: {
    name: 'Rime Wolf', cell: [128, 72, 52, 60], base: wfBase, draw: (k, p) => quad(k, WOLF, p),
    anims() {
      const b = wfBase, H = b.hip[1], dn = { hip: [0, 5], tilt: -2, neck: -6, hy: 2, jaw: 10, nb: [-5, 0], fb: [-8, 0], nf: [22, 0], ff: [20, 0], tail: [4, 2, 0, 0] };
      return {
        idle: { loop: true, frames: cycle(4, 9, (t) => ({ jaw: t < 0.5 ? 8 : 4, br: t < 0.5 ? 1 : 0, hip: [0, H + S(t) * 0.4] })) },
        move: walkQuad(b, WOLF.d, { stride: 16, lift: 4, n: 6, dur: 4, gallop: true, extra: (t) => ({ tilt: 4 * S(t), neck: 14, jaw: 10, tail: [10, 4, 2, 2] }) }),
        attack: { hit: [3, 4], box: [16, -26, 24, 22], frames: [fr(8, { hip: [-3, 15], tilt: -4, neck: 2, jaw: 6, nf: [16, 0], ff: [14, 0] }), fr(8, { hip: [-4, 14], tilt: -6, neck: 0, jaw: 18, nf: [15, 0], ff: [13, 0] }),
          fr(3, { hip: [4, 17], tilt: 6, neck: 6, jaw: 34, nf: [26, 2], ff: [24, 0], nb: [-6, 0] }), fr(5, { hip: [8, 17], tilt: 4, neck: 4, jaw: 30, nf: [28, 0], ff: [26, 0], nb: [-2, 0], fb: [-5, 0] }), fr(4, { hip: [8, 17], tilt: 2, neck: 6, jaw: 0, nf: [27, 0], ff: [25, 0], nb: [-2, 0], fb: [-5, 0] }), fr(12, { hip: [5, 17], neck: 10, nf: [24, 0], ff: [22, 0], nb: [1, 0], fb: [-1, 0] })] },
        breath: { hit: [2, 3, 4, 5], frames: [fr(10, { neck: 40, tilt: 8, jaw: 6, br: 1, hip: [-2, H] }), fr(12, { neck: 48, tilt: 10, jaw: 4, hip: [-3, H - 1] }), ...[0, 1, 2, 3].map((j) => fr(5, { neck: -4 + (j % 2) * 2, tilt: -4, jaw: 30, br: 2, hip: [1, H - 2] })), fr(12, { neck: 6, jaw: 8 })] },
        hurt: { frames: [fr(3, { tilt: 8, neck: 34, jaw: 26, hip: [-1.5, H] }), fr(8, { tilt: 4, neck: 22, jaw: 10 })] },
        death: { frames: [fr(5, { tilt: 12, neck: 46, jaw: 30 }), fr(6, { hip: [0, 9], tilt: 2, neck: 16, jaw: 20 }), fr(36, dn), ...fade(fr(5, dn))] },
      };
    },
    shots: { frost: { n: 4, dur: 5, cell: [32, 32, 16, 16], draw: mistShot } },
  },
  astronomer: {
    name: 'Mad Astronomer', cell: [96, 112, 48, 100], base: asBase, draw: (k, p) => biped(k, ASTR, p),
    anims() {
      const b = asBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(18, {}), fr(14, { hip: [0, H - 0.4], gl: 0.2 }), fr(18, { hip: [0, H - 0.5], sw: 0.5 }), fr(14, { gl: 0.2 })] },
        move: walkBiped(b, { stride: 6, lift: 0, bob: 0.6, swing: 0, n: 8, dur: 8, extra: (t) => ({ sw: S(t) * 1.6, st: 22 + S(t) * 2 }) }),
        attack: { hit: 2, frames: [fr(10, { an: [80, 40], st: 18 }), fr(14, { an: [150, 10], gl: 0.5, ha: -10, lean: -4, st: 14 }), fr(12, { an: [172, 0], gl: 1, ha: -14, lean: -8, st: 12 }), fr(16, { an: [172, 0], gl: 0.6, ha: -12, lean: -6, st: 12 }), fr(10, { an: [60, 40], st: 20 }), fr(6, {})] },
        hurt: { frames: [fr(3, { lean: -10, ha: -12, an: [60, 30] }), fr(8, { lean: -2 })] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4.5], st: 6 }), { a: { gl: 1 } }) },
      };
    },
    shots: { meteor: { angles: HALF, n: 2, dur: 3, cell: [48, 48, 24, 24], draw: meteorShot }, sigil: { n: 7, dur: 5, cell: [40, 48, 20, 44], draw: sigilShot } },
  },
  glacialknight: {
    name: 'Glacier Knight', cell: [144, 96, 56, 88], base: knBase, draw: (k, p) => biped(k, KNI, p),
    anims() {
      const b = knBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(14, { hip: [0, H - 0.4], la: -17 }), fr(16, { hip: [0, H - 0.5], la: -16 }), fr(14, { la: -17 })] },
        move: walkBiped(b, { stride: 9, lift: 2.5, bob: 1, swing: 0, n: 8, dur: 7, extra: (t) => ({ la: -18 + S(t) * 2 }) }),
        attack: { hit: [2, 3], box: [22, -40, 42, 14], frames: [fr(10, { anT: [2, 31], la: -6, lean: -4 }), fr(10, { anT: [-4, 32], la: -2, lean: -8, fn: [6, 0, 0], ff: [-8, 0, 0] }),
          fr(3, { anT: [22, 33], la: 0, lean: 18, fn: [12, 0, 0], ff: [-8, 0, 0], sm: [[-4, -30], [30, -30], [60, -30]] }), fr(12, { anT: [22, 33], la: 0, lean: 18, fn: [12, 0, 0], ff: [-8, 0, 0] }), fr(12, { anT: [12, 31], la: -8, lean: 8 })] },
        charge: { loop: true, hit: [0, 1], box: [14, -44, 44, 32], frames: [fr(6, { anT: [14, 32], la: 2, lean: 24, fn: [10, 0, 0], ff: [-12, 1, 0], hip: [2, H - 3] }), fr(6, { anT: [14, 31], la: 2, lean: 25, fn: [10, 0, 0], ff: [-13, 2, 0], hip: [2, H - 3.5] })] },
        brace: { frames: [fr(14, { anT: [10, 31], la: -6, lean: 14, fn: [10, 0, 0], ff: [-10, 0, 0], hip: [1, H - 3] })] },
        hurt: { frames: [fr(3, { lean: -8, ha: -10, hip: [-1, H] }), fr(8, { lean: 0 })] },
        death: { frames: bipedDeath(H, down({ hip: [2, 5], la: 10 })) },
      };
    },
  },
  sleetsprite: {
    name: 'Sleet Sprite', cell: [56, 56, 28, 44], base: { y: 4 }, draw: spriteDraw,
    anims() {
      const fl = cycle(4, 3, (t, i) => ({ wa: -70 - 60 * S(t), y: 4 + S(t) * 0.8, f: i }));
      return {
        move: { loop: true, frames: fl }, idle: { loop: true, frames: fl },
        attack: { hit: [2, 3, 4], frames: [fr(8, { wa: -80, ar: 0.5 }), fr(10, { wa: -40, ar: 1 }), ...[0, 1, 2].map((j) => fr(6, { wa: -110 + j * 40, ar: 1, f: j })), fr(8, { ar: 0.2 })] },
        hurt: { frames: [fr(3, { wa: -150, y: 2 }), fr(6, { wa: -60 })] },
        death: { frames: [fr(5, { wa: -150, ar: 1 }), ...fade(fr(5, { wa: -30, ar: 1, y: 1 }), 4, 5)] },
      };
    },
    shots: { flake: { n: 4, dur: 5, cell: [12, 12, 6, 6], draw: flakeShot } },
  },
  frostmoth: {
    name: 'Frost Moth', cell: [80, 64, 40, 52], base: { y: 4 }, draw: mothDraw,
    anims() {
      const fl = cycle(4, 4, (t) => ({ wa: -50 - 50 * Cc(t), y: 4 + S(t) * 1.5 }));
      return {
        move: { loop: true, frames: fl }, idle: { loop: true, frames: fl },
        attack: { hit: [3, 4], frames: [fr(8, { wa: -110 }), fr(10, { wa: -125, y: 6 }), fr(4, { wa: -20 }), fr(5, { wa: 20, dust: 1 }), fr(5, { wa: 30, dust: 1, y: 3 }), fr(10, { wa: -40 })] },
        hurt: { frames: [fr(3, { wa: 10, y: 2 }), fr(6, { wa: -80 })] },
        death: { frames: [fr(5, { wa: -120 }), fr(6, { wa: 20, y: 2 }), ...fade(fr(5, { wa: -10, y: 0 }), 4, 6)] },
      };
    },
    shots: { dust: { n: 6, dur: 6, cell: [32, 32, 16, 16], draw: dustShot } },
  },
  auroraserpent: {
    name: 'Aurora Serpent', cell: [64, 32, 32, 26], base: {}, draw: serpHead,
    anims() {
      const sw = cycle(4, 5, (t) => ({ ph: t }));
      return {
        move: { loop: true, frames: sw }, idle: { loop: true, frames: sw },
        attack: { hit: [2, 3], box: [2, -20, 22, 16], frames: [fr(10, { jaw: 12, ph: 0.2 }), fr(6, { jaw: 30, ph: 0.4 }), fr(4, { jaw: 36, ph: 0.6 }), fr(10, { jaw: 34, ph: 0.8 }), fr(8, { jaw: 4 })] },
        hurt: { frames: [fr(3, { jaw: 24, ph: 0.5 }), fr(6, { jaw: 8 })] },
        death: { frames: [fr(6, { jaw: 36 }), ...fade(fr(5, { jaw: 20 }), 4, 6)] },
      };
    },
    shots: { seg: { n: 3, cell: [24, 24, 12, 12], draw: segShot } },
  },
  shardling: {
    name: 'Shardling', cell: [56, 48, 28, 40], base: {}, draw: shardDraw,
    anims() {
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(14, { br: 0.2 })] },
        move: { loop: true, speed: 0.9, frames: cycle(4, 5, (t) => ({ ph: t, walk: 1 })) },
        curl: { frames: [fr(5, { br: 0.6 }), fr(4, { roll: 0 })] },
        roll: { loop: true, hit: [0, 1, 2, 3], box: [-8, -16, 16, 16], frames: cycle(4, 3, (t) => ({ roll: t * 51.4 })) },
        uncurl: { frames: [fr(6, { roll: 20 }), fr(6, { br: 0.4 })] },
        attack: { hit: 2, frames: [fr(10, { br: 0.6 }), fr(12, { br: 1.2 }), fr(4, { br: 1.6 }), fr(16, { br: 0.3 }), fr(8, {})] },
        hurt: { frames: [fr(3, { br: 1 }), fr(6, {})] },
        death: { frames: [fr(5, { br: 1.6 }), fr(20, { br: 0.2 }), ...fade(fr(5, { br: 0 }))] },
      };
    },
    shots: { spine: { angles: HALF, n: 1, cell: [24, 24, 12, 12], draw: spineShot } },
  },
};

// kinds painted on the plate rig, their clips in this family's form (see bakePlatedAs in _plated.mjs)
export const PLATE = {};
export function bake() { const { atlas, meta } = bakeFamily(unplated(KINDS, PLATE)); bakePlatedAs('fr', PLATE, atlas, meta); return { atlas, meta }; }
