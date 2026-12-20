// The Rampart Wyvern, boss of the Ramparts. A wyvern that nests on the castle's walls and hunts the wall-walk by
// night: black-green scale with a verdigris sheen on the lit side, ochre belly plates, oxblood wings, bone horns swept
// back and a barbed spade on the end of a long tail. When it draws breath the fire shows through the plates of its
// chest. About 240 px from snout to tail in flight, and well over twice Straker's height when it rears.
// The wings are drawn apart from the body (a near and a far wing at every beat of the stroke), so the game can beat
// them at their own pace whatever the body is doing; the body frames carry the shoulder, the mouth and the talons.
//   node tools/art/bosses/ramparts.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, glow, DIRS, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';

const ID = 'ramparts', HIDE = B4.wyvHide, BELLY = B4.wyvBelly, WING = B4.wyvWing, FIRE = E.flame, STONE = E.stone;
const HORN = [BELLY[1], BELLY[2], BELLY[3], BELLY[4], BELLY[5]], CLAW = E.marble.slice(3), SMOKE = E.cloud;
const FW = 404, FH = 210, OX = 264, OY = 188;     // a body frame: origin on the ground between the feet (the game's e.y)

const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const heading = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
// a point along a polyline at arc length u, with the heading there
function along(pts, u) {
  let acc = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const l = len(sub(pts[i + 1], pts[i])) || 0.001; if (acc + l >= u || i === pts.length - 2) { const t = clamp((u - acc) / l); return { q: mid(pts[i], pts[i + 1], t), d: unit(pts[i], pts[i + 1]), i, t }; } acc += l; }
}
const total = (pts) => { let s = 0; for (let i = 0; i + 1 < pts.length; i++) s += len(sub(pts[i + 1], pts[i])); return s; };

// hide: the cylinder light, scales laid like brick in curved rows, a verdigris sheen on the lit edge; past `belly` (the
// underside of the strip) ochre plates, and the chest fire showing through them when it draws breath
const hide = (o = {}) => (s, u, x, y, nx, ny) => {
  const v = lit(s, nx, ny) + (o.bias || 0) - 0.2, uu = u + (o.u0 || 0);
  if (o.belly !== undefined && s > o.belly) {
    const seam = uu % 6 < 1.3; let c = tone(BELLY, v + 0.1 - (seam ? 0.2 : 0));
    if (o.glow) { const d = Math.hypot(x - o.gc[0], y - o.gc[1]), k = o.glow * (1 - d / o.gr); if (k > 0.12) c = FIRE[clamp(Math.round(k * 4.6) - (seam ? 1 : 0), 0, 5)]; }
    return c;
  }
  const rows = o.rows || 4, r = (s + 1) * rows, row = Math.floor(r), f = (((uu / 5 + row * 0.5 + (r - row - 0.5) ** 2 * 0.7) % 1) + 1) % 1;
  return tone(HIDE, v - (f < 0.2 ? 0.13 : 0), s < -0.84 ? 1 : 0);
};
// bone spikes along the back of a strip (its -normal side), raked back
function spikes(L, pts, ws, from, to, step, h, bias = 0) {
  for (let u = from; u < Math.min(to, total(pts)); u += step) {
    const { q, d, i, t } = along(pts, u), w = lerp(ws[i], ws[i + 1], t) / 2, n = [-d[1], d[0]], base = add(q, n, -w + 1.5), hh = h * (0.7 + 0.3 * Math.sin(u * 0.4)), tip = add(add(base, n, -hh), d, -hh * 0.6);
    L.poly([add(base, d, -3), add(base, d, 2.6), tip], (x, y) => { const a = (x - base[0]) * d[0] + (y - base[1]) * d[1]; return HORN[clamp(Math.round(2.6 + a * 0.4 + bias * 4), 0, 4)]; });
  }
}

// ------------------------------------------------------------------------------------------------ the head
// hb: the back of the skull, ha: the heading of the snout (deg, 0 forward, + down), jaw: how far it hangs open (deg)
const HS = 1.3;
function head(L, T, hb, ha, jaw, o = {}) {
  const hd = heading(ha), n = perp(hd), P = (a, b) => T(add(add(hb, hd, a * HS), n, b * HS)), bias = o.bias || 0, W = (ws) => ws.map((v) => v * HS);
  ribbon(L, [P(1, -5), P(-9, -10), P(-20, -11), P(-26, -7)], W([5, 3.4, 2, 1]), () => HORN[1], { flat: true });      // the far horn
  const jd = rot(hd, jaw), jn = perp(jd), J = add(add(hb, hd, 2 * HS), n, 4.5 * HS), JP = (a, b) => T(add(add(J, jd, a * HS), jn, b * HS));
  if (jaw > 3) {   // the mouth: gums and the dark, or the fire in it
    const fire = o.fire, c0 = P(2, 2), m = [P(1, 2.5), P(27, 3.5), JP(23, -1), JP(3, -1)];
    L.poly(m, (x, y) => { if (!fire) return WING[(x + y) & 4 ? 1 : 0]; const d = Math.hypot(x - c0[0], y - c0[1]); return FIRE[clamp(5 - Math.floor(d / 6), 1, 5)]; });
  }
  ribbon(L, [JP(0, 0), JP(12, 0.5), JP(24, 0)], W([9, 7, 3.4]), hide({ belly: 0.25, bias: bias - 0.05, rows: 2 }));    // the lower jaw
  for (let a = 7; a < 23; a += 4) { const q = JP(a, -3.4); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 1, 2, CLAW[3]); }
  ribbon(L, [P(-5, 0), P(5, -1.2), P(17, 0), P(31, 2.2)], W([17, 15, 11, 6]), hide({ bias: bias + 0.04, rows: 3 }));   // skull and snout
  if (jaw > 3) for (let a = 6; a < 28; a += 4) { const q = P(a, 4.2 + a * 0.04); L.rect(Math.round(q[0]), Math.round(q[1]), 1, 2, CLAW[3]); }
  L.line(...P(6, -6.4).map(Math.round), ...P(16, -5).map(Math.round), HIDE[1]);                                    // the brow ridge
  const ey = P(11, -3.4).map(Math.round);
  if (o.shut) L.rect(ey[0] - 2, ey[1], 4, 1, HIDE[1]); else { L.rect(ey[0] - 2, ey[1] - 1, 5, 2, FIRE[o.fire ? 5 : 4]); L.rect(ey[0] - 2, ey[1] - 1, 1, 1, FIRE[2]); L.rect(ey[0] + 1, ey[1] - 1, 1, 2, FIRE[0]); }
  const ns = P(27, -2).map(Math.round); L.rect(ns[0], ns[1], 2, 1, HIDE[0]);
  ribbon(L, [P(2, -5), P(-10, -10.5), P(-22, -11), P(-29, -6)], W([6.4, 4.2, 2.4, 1]), (s, u) => HORN[clamp(Math.round(3.6 - s * 1.2 - u * 0.05), 0, 4)], { flat: true });   // the near horn
  for (const [a, b, l] of [[-2, 5, 7], [3, 7, 6]]) { const base = P(a, b), d = unit(P(0, 0), P(-10, 10)); L.poly([add(base, perp(d), -1.6), add(base, perp(d), 1.6), add(base, d, l)], HORN[2]); }   // cheek spurs
}

// ------------------------------------------------------------------------------------------------ the hind legs
// hj: the hip joint, foot: where the foot is set (stand), mode: stand | tuck | grab | hang | crouch
function leg(L, T, hj, foot, mode, bias) {
  const A = { stand: add(foot, [-7, -15]), crouch: add(foot, [-10, -11]), tuck: add(hj, [-26, 12]), grab: add(hj, [17, 26]), hang: add(hj, [-3, 31]), limp: add(hj, [-18, 20]) }[mode];
  const ball = { stand: add(foot, [3, -2]), crouch: add(foot, [3, -2]), tuck: add(A, [-9, 5]), grab: add(A, [7, 6]), hang: add(A, [2, 9]), limp: add(A, [-6, 7]) }[mode];
  const r = ikp(hj, A, 21, 20, -1), H = HIDE;
  seg(L, T(r.mid), T(A), 8.5, 6.5, H, bias - 0.04);
  seg(L, T(A), T(ball), 6.5, 5.5, H, bias - 0.02);
  // the toes and their talons: three forward, one back
  const fw = unit(A, ball), toes = mode === 'stand' || mode === 'crouch' ? [[0, 8], [-14, 7], [178, 4]] : mode === 'grab' ? [[-40, 8], [-5, 9], [30, 8], [150, 5]] : [[30, 7], [60, 7], [200, 4]];
  for (const [a, l] of toes) {
    const d = mode === 'stand' || mode === 'crouch' ? heading(a) : rot(fw, a), tip = add(ball, d, l), cd = rot(d, 55);
    seg(L, T(ball), T(tip), 4, 3, H, bias); ribbon(L, [T(tip), T(add(tip, d, 3)), T(add(add(tip, d, 4), cd, 3))], [2.6, 2, 1], (s) => CLAW[s < 0 ? 3 : 1], { flat: true });
  }
  orb(L, ...T(add(hj, [1, 2])), 12, 15, HIDE, bias + 0.02, (x, y, u, v, c) => (Math.abs(((u * 5 + v * 3 + 9) % 2) - 1) < 0.12 ? HIDE[Math.max(0, HIDE.indexOf(c) - 1)] : c));   // the haunch
  seg(L, T(add(hj, [2, 4])), T(r.mid), 13, 9, H, bias);
  return T(ball);
}

// ------------------------------------------------------------------------------------------------ the body
// pose: pitch (deg, nose up +), lift (px the hip rides above the feet, beyond standing), neck: [c1, c2, head] off the
// neck's root, ha / jaw (the head), tail: [a, curl, wave, ph], legs, glow (the chest fire 0..1), fire (fire in the mouth)
function wyvern(p) {
  const F = new Frame(FW, FH, OX, OY), T = (q) => F.P(q), pi = p.pitch || 0, lift = p.lift || 0;
  const hip = [-10, -46 - lift], B = (v) => add(hip, rot(v, -pi));
  const tr = B([-22, -2]), ch = B([34, -8]), nb = B([50, -13]), sh = B([28, -24]);
  const nk = p.neck || [[12, -14], [4, -36], [18, -50]], hb = add(nb, nk[2]);
  const neck = []; for (let i = 0; i <= 8; i++) neck.push(bez(nb, add(nb, nk[0]), add(nb, nk[1]), hb, i / 8));
  // the tail: eleven joints off the root, each turned by the curl and a travelling wave
  const [ta, tc, tw, tph] = p.tail || [12, 4, 6, 0], tail = [tr]; let a = 180 - pi + ta;
  for (let i = 0; i < 11; i++) { a += tc + Math.sin(i * 0.75 + tph) * tw * (i / 10); tail.push(add(tail[i], heading(a), 12)); }
  const legs = p.legs || 'stand', fN = p.footN || [4, 0], fF = p.footF || [-20, 0], bias = p.bias || 0;
  // far leg, tail, body, neck, head, near leg
  F.part((L) => leg(L, T, B([-8, 6]), fF, legs, bias - 0.3), { sep: HIDE[0] });
  F.part((L) => {
    const pts = tail.slice().reverse().map(T), ws = [3, 4, 5, 6.5, 8, 9.5, 11, 13, 15, 17, 19, 21];
    ribbon(L, pts, ws, hide({ belly: 0.42, bias: bias - 0.04 }));
    spikes(L, pts, ws, 18, 128, 9, 5, bias);
    // the barbed spade at the tip
    const t0 = tail[11], d = unit(tail[10], tail[11]), n = perp(d), q = (a, b) => T(add(add(t0, d, a), n, b));
    L.poly([q(-3, 0), q(2, -6), q(10, -2), q(15, 0), q(10, 2), q(2, 6)], (x, y) => { const k = (x - T(t0)[0]) * n[0] + (y - T(t0)[1]) * n[1]; return HORN[k < 0 ? 3 : 1]; });
  }, { sep: HIDE[0] });
  F.part((L) => {
    const pts = [T(tr), T(hip), T(B([12, -6])), T(ch), T(nb)], ws = [21, 33, 38, 39, 27];
    ribbon(L, pts, ws, hide({ belly: 0.38, bias, glow: p.glow, gc: T(ch), gr: 34 }));
    spikes(L, pts, ws, 6, 70, 8, 7, bias);
  }, { sep: HIDE[0] });
  F.part((L) => {
    const pts = neck.map(T), ws = [29, 26, 23, 20.5, 19, 18, 17.5, 17.5, 18];
    ribbon(L, pts, ws, hide({ belly: 0.35, bias, glow: p.glow, gc: T(nb), gr: 44, u0: 3 }));
    spikes(L, pts, ws, 6, total(pts) - 6, 7, 5, bias);
  }, { sep: HIDE[0] });
  F.part((L) => head(L, T, hb, p.ha ?? 10, p.jaw || 0, { fire: p.fire, shut: p.shut, bias }), { sep: HIDE[0], sepAll: true });
  let talon; F.part((L) => { talon = leg(L, T, B([-6, 8]), fN, legs, bias); }, { sep: HIDE[0], sepAll: true });
  F.finish();
  const hd = heading(p.ha ?? 10), mouth = add(add(hb, hd, 30 * HS), perp(hd), 4 * HS);
  if (p.fire) glow(F.img, ...T(mouth), 9, [FIRE[1], FIRE[2], FIRE[3]], { k: 0.8 });
  if (p.smoke) dissolve(F.img, p.smoke, 3);
  Object.assign(F, { sh, mouth, hb, ch, tip: tail[11], talon: sub(talon, [OX, OY]), md: hd });
  return F;
}

// ------------------------------------------------------------------------------------------------ the wings
// A wing is the arm: shoulder, elbow, wrist with its hooked thumb, and four long fingers with the skin between them,
// running back to the flank. It turns about the body's long axis: theta 0 straight up, 90 toward the eye, 180 straight
// down; seen a little from above (so a wing held level still shows). fold 0 is spread, 1 folded along the arm.
const SPREAD = { E: [-6, 34], W: [16, 64], F: [[4, 118], [-36, 110], [-70, 86], [-92, 50]], B: [-66, 4] };
const FOLDED = { E: [-16, 20], W: [4, 40], F: [[-24, 50], [-40, 40], [-54, 28], [-62, 14]], B: [-52, 3] };
const CAM = (24 * Math.PI) / 180, WS = 1.3;
function wing(theta, fold, far, o = {}) {
  const F = new Frame(330, 340, 200, 170), T = (q) => F.P([q[0] * WS, q[1] * WS]), th = (theta * Math.PI) / 180, z = far ? -1 : 1, sw = o.sweep || 0;
  const pt = (ab) => { const a = ab[0] + sw * ab[1], b = ab[1], y3 = -b * Math.cos(th), z3 = b * Math.sin(th) * z; return [a, y3 * Math.cos(CAM) + z3 * Math.sin(CAM)]; };
  const lp = (k) => (Array.isArray(SPREAD[k][0]) ? SPREAD[k].map((q, i) => [lerp(q[0], FOLDED[k][i][0], fold), lerp(q[1], FOLDED[k][i][1], fold)]) : [lerp(SPREAD[k][0], FOLDED[k][0], fold), lerp(SPREAD[k][1], FOLDED[k][1], fold)]);
  const S = [0, 0], El = pt(lp('E')), Wr = pt(lp('W')), Fi = lp('F').map(pt), Bd = pt(lp('B'));
  // the membrane's light: its normal, turned to the eye; the side away from the light glows through, darker and redder
  const n3 = [0, -Math.sin(th) * z, -Math.cos(th)], cam = [0, -Math.sin(CAM), Math.cos(CAM)], fl = n3[1] * cam[1] + n3[2] * cam[2] < 0 ? -1 : 1;
  const k = (n3[1] * LIGHT[1] + n3[2] * LIGHT[2]) * fl, base = 0.34 + k * 0.34 + (far ? -0.2 : 0) + (o.bias || 0);
  F.part((L) => {
    const edge = [S, El, Wr, Fi[0]]; for (let i = 0; i < 3; i++) { const m = mid(Fi[i], Fi[i + 1]); edge.push(add(m, unit(m, Wr), len(sub(Fi[i], Fi[i + 1])) * 0.3)); edge.push(Fi[i + 1]); }
    const m = mid(Fi[3], Bd); edge.push(add(m, unit(m, S), len(sub(Fi[3], Bd)) * 0.16)); edge.push(Bd);
    const pts = edge.map(T), w0 = T(Wr), reach = Math.max(...Fi.map((f) => len(sub(f, Wr)))) || 1;
    L.poly(pts, (x, y) => { const d = Math.hypot(x - w0[0], y - w0[1]) / reach; return tone(WING, base + 0.16 - d * 0.36 + (bayer(x >> 1, y >> 1) - 0.5) * 0.1); });
    for (const f of Fi) ribbon(L, [T(Wr), T(mid(Wr, f, 0.5)), T(f)], [3.4, 2.6, 1.4], (s) => tone(HIDE, base - 0.12 - s * 0.12 * fl), { flat: true });   // the finger bones
    rib(L, [T(S), T(El)], [12, 9], HIDE, base - 0.62); rib(L, [T(El), T(Wr)], [9, 6.5], HIDE, base - 0.62);                              // the arm
    const tu = unit(El, Wr), cd = rot(tu, -70), q = add(Wr, tu, 3);                                                                       // the thumb claw
    ribbon(L, [T(q), T(add(q, tu, 4)), T(add(add(q, tu, 5), cd, 4))], [3.4, 2.4, 1], (s) => CLAW[s < 0 ? 3 : 1], { flat: true });
  }, { sep: HIDE[0] });
  F.finish();
  return F;
}

// ------------------------------------------------------------------------------------------------ fire and stone
// a ball of flame: a hot core, ragged tongues (two pixels wide) licking back from the way it goes
function flame(r, f, u = [0, -1], tailLen = 0) {
  const S = Math.ceil(r * 2 + tailLen + 12), img = new Img(S, S), c = [S / 2 + u[0] * tailLen * 0.45, S / 2 + u[1] * tailLen * 0.45];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const q = sub([x + 0.5, y + 0.5], c), a = q[0] * u[0] + q[1] * u[1], b = q[0] * -u[1] + q[1] * u[0];
    const behind = a < 0 ? -a : 0, rr = r * (1 - Math.min(1, behind / (tailLen + r * 1.2 + 0.01)) * 0.85), jag = (hash((x >> 1) + f * 7, y >> 1, 4) - 0.5) * 2.2;
    const d = Math.hypot(a > 0 ? a : a * (r / (tailLen + r) || 1), b) / (rr + jag * 0.5); if (d > 1) continue;
    const heat = (1 - d) * 1.4 - behind / (tailLen + r * 2 + 0.01) * 0.5; if (behind > 0 && bayer(x + f, y) > 1 - behind / (tailLen + r + 0.01) * 0.6 + 0.4) continue;
    img.px(x, y, FIRE[clamp(Math.floor(heat * 5.2), 0, 5)]);
  }
  return img;
}
// fire on the ground: tongues of different heights swaying with the frame
function patch(f, w = 30) {
  const img = new Img(w + 4, 28), base = 26;
  for (let x = 0; x < w; x += 2) {
    const t = x / w, h = (6 + 12 * Math.sin(t * Math.PI) * (0.6 + 0.4 * hash(x >> 2, f, 3))) * (0.8 + 0.2 * Math.sin(f * 1.7 + x * 0.5));
    for (let y = 0; y < h; y++) { const k = 1 - y / h; img.rect(x + 2, base - y, 2, 1, FIRE[clamp(Math.floor(k * 4.6 + (x % 6 === 0 ? 0.5 : 0)), 0, 5)]); }
  }
  for (let x = 2; x < w + 2; x += 2) img.rect(x, base + 1, 2, 1, (x >> 1) & 1 ? FIRE[2] : FIRE[1]);
  return img;
}
function ember(f) { const img = new Img(26, 8); img.ellipse(13, 4, 12, 3, (x, y, u, v) => { const d = Math.hypot(u, v); if (d < 0.75 && d > 0.45 - f * 0.15) return FIRE[2 + f]; if (d >= 0.75) return bayer(x, y) < 0.5 ? FIRE[1] : 0; return 0; }); return img; }
function shock(f) {
  const img = new Img(28, 22), base = 21;
  for (let x = 0; x < 28; x += 2) { const h = Math.round((f ? 14 : 9) * Math.sin(((x + 2) / 30) * Math.PI) * (0.7 + 0.3 * hash(x >> 1, f, 5))); for (let y = 0; y < h; y++) img.rect(x, base - y, 2, 1, y > h - 3 ? STONE[6] : STONE[y > h / 2 ? 4 : 3]); }
  for (const [x, y] of [[4, 4 - f * 2], [12, 1], [21, 5 - f * 3]]) img.rect(x, y, 3, 2, STONE[5]);
  img.outline(E.sky[1]); return img;
}
function smoke(r, f) { const img = new Img(r * 2 + 4, r * 2 + 4), c = r + 2; img.ellipse(c, c, r, r, (x, y, u, v) => { const d = Math.hypot(u, v); if (bayer(x + f, y) > (1 - d) * 1.8) return 0; return SMOKE[v < -0.2 ? 3 : d > 0.6 ? 1 : 2]; }); return img; }
function blaze(f) { const img = new Img(16, 26); for (let x = 0; x < 16; x += 2) { const h = 10 + 9 * Math.abs(Math.sin(x * 0.7 + f * 1.3)) + hash(x, f, 2) * 4; for (let y = 0; y < h; y++) img.rect(x, 25 - y, 2, 1, FIRE[clamp(Math.floor((1 - y / h) * 4.8), 0, 5)]); } return img; }

// ------------------------------------------------------------------------------------------------ poses
const FLY = { pitch: 0, lift: 0, legs: 'tuck', neck: [[14, -6], [22, -16], [34, -14]], ha: 14, tail: [6, 1, 9, 0] };
const HOVER = { pitch: 26, lift: 0, legs: 'hang', neck: [[10, -10], [8, -26], [22, -30]], ha: 24, tail: [52, -4, 8, 0] };
const STAND = { pitch: 14, lift: 0, legs: 'stand', neck: [[12, -14], [4, -36], [20, -48]], ha: 16, tail: [26, -2.6, 3, 0] };
const fr = (p, dur) => { const F = wyvern(p); return { F, dur, sh: F.sh, mouth: F.mouth, tip: F.tip, talon: F.talon, hb: F.hb }; };

export function build() {
  const P = new Pack(ID), keys = ['sh', 'mouth', 'tip', 'talon', 'hb'];
  P.anim('fly', [0, 1, 2, 3].map((i) => fr({ ...FLY, tail: [6, 1, 9, (i * Math.PI) / 2], neck: [[14, -6 + (i & 1)], [22, -16], [34, -14 + (i === 1 ? 1 : i === 3 ? -1 : 0)]] }, 8)), true, keys);
  P.anim('hover', [0, 1].map((i) => fr({ ...HOVER, tail: [52, -4, 8, i * Math.PI], lift: i * 1.5 }, 14)), true, keys);
  // the screech: it rears, the neck thrown up, the jaws wide (the swoop's warning)
  const SCREECH = { ...HOVER, pitch: 38, neck: [[6, -14], [-2, -36], [10, -50]], ha: -48, jaw: 34, tail: [66, -5, 6, 0] };
  P.anim('screech', [fr({ ...HOVER, pitch: 32, neck: [[8, -12], [2, -30], [14, -40]], ha: -20, jaw: 14 }, 5), fr(SCREECH, 6)], false, keys);
  // the breath: drawn back, the chest lit through its plates; then the head thrown out along the stream (three headings)
  const INHALE = { ...HOVER, pitch: 30, neck: [[2, -12], [-8, -28], [4, -40]], ha: -8, jaw: 6 };
  P.anim('inhale', [0.5, 1].map((g, i) => fr({ ...INHALE, glow: g, neck: [[2, -12], [-8 - i, -28 - i], [4 - i, -40 - i]] }, i < 1 ? 14 : 16)), false, keys);
  [24, 48, 72].forEach((ha, k) => {
    const nk = [[14, -6], [26 - k * 4, -10 + k * 8], [32 - k * 6, -6 + k * 14]];
    P.anim('breath' + k, [fr({ ...HOVER, pitch: 22 - k * 6, neck: nk, ha, jaw: 30, fire: true, glow: 0.85, tail: [50, -4, 8, 1] }, 8)], true, keys);
  });
  // the stoop: nose down, talons thrown forward, wings swept back (and skimming the wall-walk)
  P.anim('dive', [fr({ ...FLY, pitch: -30, legs: 'grab', neck: [[14, -2], [26, 2], [38, 6]], ha: 30, jaw: 12, tail: [-8, 2, 5, 1] }, 8)], true, keys);
  P.anim('skim', [fr({ ...FLY, pitch: -4, legs: 'grab', neck: [[14, -6], [26, -8], [38, -4]], ha: 20, jaw: 16, tail: [4, 1, 8, 1] }, 8)], true, keys);
  // on the wall-walk: standing, the crouch before the leap and the slam of the landing, the tail drawn up behind and lashed
  P.anim('stand', [0, 1].map((i) => fr({ ...STAND, lift: i, tail: [26, -2.6, 3, i * Math.PI], neck: [[12, -14], [4, -36 + i], [20, -48 + i]] }, 16)), true, keys);
  const CROUCH = { ...STAND, pitch: 4, lift: -10, legs: 'crouch', neck: [[14, -8], [12, -22], [26, -26]], ha: 24, jaw: 8, tail: [14, -1, 3, 0] };
  P.anim('crouch', [fr(CROUCH, 8)], true, keys);
  P.anim('slam', [fr({ ...CROUCH, lift: -14, pitch: -2, jaw: 30, ha: 10, neck: [[16, -6], [22, -14], [36, -14]] }, 16)], false, keys);
  P.anim('gale',[0,.3,.7,1].map(g=>fr({...STAND, pitch:14+7*g, ha:16-21*g,
    jaw:6+28*g, glow:g, neck:[[12,-14],[4,-36-g*4],[20+4*g,-48-g*7]],tail:[26,-2.6,3,2*g]},8)),false,keys);
  P.anim('rear', [fr({ ...STAND, pitch: 34, lift: 6, neck: [[8, -16], [-2, -40], [10, -56]], ha: -42, jaw: 38, tail: [40, -4, 4, 2] }, 8)], true, keys);
  const COIL = { ...STAND, pitch: 8, lift: -4, legs: 'crouch', ha: 30, neck: [[14, -10], [10, -28], [24, -34]], jaw: 10 };
  P.anim('coil', [fr({ ...COIL, tail: [-54, 14, 3, 0] }, 8)], true, keys);
  P.anim('lash', [fr({ ...COIL, tail: [-10, 6, 4, 0] }, 3), fr({ ...COIL, tail: [64, -9, 3, 1] }, 10), fr({ ...COIL, tail: [40, -5, 3, 2] }, 10)], false, keys);
  // hit hard: the head snapped back
  P.anim('hurt', [fr({ ...HOVER, pitch: 34, neck: [[4, -14], [-10, -28], [-2, -40]], ha: -30, jaw: 26, shut: true }, 8)], false, keys);
  // the fall: it folds up in the air, hits the stones, and the fire in it goes out
  const FALL = { ...HOVER, pitch: -16, legs: 'limp', neck: [[14, 0], [22, 6], [34, 8]], ha: 40, jaw: 22, shut: true, tail: [-20, 5, 10, 0] };
  const DEAD = { pitch: -2, lift: -28, legs: 'tuck', neck: [[16, 10], [28, 16], [46, 18]], ha: 8, jaw: 14, shut: true, tail: [-4, 0.6, 2, 0] };
  P.anim('fall', [fr(FALL, 8)], true, keys);
  P.anim('crash', [fr({ ...DEAD, lift: -24, jaw: 30, ha: -6, shut: false, neck: [[16, 4], [26, 2], [42, -6]] }, 12), fr(DEAD, 40)], false, keys);
  P.anim('burn', [0.3, 0.65].map((s) => fr({ ...DEAD, smoke: s }, 16)), false, keys);
  // the wings: eight beats of the stroke (the downstroke spread, the upstroke folded half in), near and far
  const BEAT = [[24, 0.1], [70, 0], [118, 0], [146, 0.04], [100, 0.36], [52, 0.3]];
  BEAT.forEach(([t, f], i) => { P.frame('wingN' + i, wing(t, f, false), 'wings near'); if (!(i & 1)) P.frame('wingF' + i, wing(t - 12, f, true), 'wings far'); });
  for (const [name, t, f, sw] of [['Raise', 10, 0, -0.12], ['Tuck', 34, 0.88, -0.5], ['Fold', 18, 1, 0], ['Drape', 118, 0.55, -0.2]]) {
    P.frame('wingN' + name, wing(t, f, false, { sweep: sw }), 'wing poses'); P.frame('wingF' + name, wing(t - 10, f, true, { sweep: sw }), 'wing poses');
  }
  // spilled over the stones when it lies dead, and burning away with it
  for (let k = 0; k < 3; k++) { const W = wing(80, 0.6, false, { sweep: -0.3 }); if (k) dissolve(W.img, 0.3 + k * 0.3, 3); P.frame('wingNSpill' + (k || ''), W, 'wing poses'); }
  // fire: the breath (three sizes, two flickers), the fireball at sixteen headings, fire on the stones, the marks
  [5, 8, 11].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = flame(r, f); P.put(`puff${i}_${f}`, im, im.w >> 1, im.h >> 1, 'breath'); } });
  DIRS(16).forEach((u, i) => { for (let f = 0; f < 2; f++) { const im = flame(6, f, u, 14); P.put(`fb${i}_${f}`, im, (im.w >> 1) + Math.round(u[0] * 14 * 0.45), (im.h >> 1) + Math.round(u[1] * 14 * 0.45), 'fireball'); } });
  for (let f = 0; f < 4; f++) P.put('patch' + f, patch(f), 17, 27, 'fire on the stones');
  for (let f = 0; f < 4; f++) P.put('blaze' + f, blaze(f), 8, 25, 'the hoardings burn');
  for (let f = 0; f < 2; f++) P.put('ember' + f, ember(f), 13, 4, 'marks');
  for (let f = 0; f < 2; f++) P.put('shock' + f, shock(f), 14, 21, 'shockwave');
  [4, 7, 10].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = smoke(r, f); P.put(`smoke${i}_${f}`, im, im.w >> 1, im.h >> 1, 'smoke'); } });
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('ramparts.mjs')) {
  const out = (process.argv[2] || process.env.OUT || '/tmp/out').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
export const bake = () => build().bake();
