// The Blood-red Shield-bearer (kind `redshield`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with legs of his own: the big man of Velscour's blood-red city line in the Barbican, a soldier and not a knight. A
// visored sallet of plain steel; the line's blood-red tabard hemmed in gold over a skirt of mail, steel pauldrons and
// mail sleeves; hose, steel greaves over the shins and leather shoes. He fights behind a TOWER shield as tall as his
// legs: blood red with Velscour's gold V, iron rimmed and studded in brass, curved so its light runs down it in a band;
// a short sword of the line in his other hand, held overhand over the shield's rim, its point at you. He hunches in
// behind the shield with it drawn up to his chest (the tell), steps in and shoves it into you with his whole weight;
// he guards with it grounded before him and his shoulder in it. Struck down, his shield arm goes and the shield slams
// flat on its face before him; he stumbles after it and pitches down across it, the sallet's tail up. Timing, boxes and
// events are the old clips' to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, f, ribbon, add, sub, len, perp, unit, dir, clamp, lerp, local, bar, blend, shear, dot2, VOID, GD } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const PL = PH.plate, B = PH.blood, HO = PH.hose, LT = PH.leather, IR = ENV.iron, WD = ENV.wood, RG = PH.rag;
// the line's steel: plain, its one glint cold; mail a step darker than the plate
const M = [PL[0], PL[1], PL[2], PL[3], PL[4], PL[5], PL[5]];
const MAIL = [PL[0], PL[0], PL[1], PL[2], PL[3], PL[4], PL[5]];
const K = 1.1;

// ---- the sallet, facing forward (right): a round skull drawn back into a short flared tail over the nape, the visor
// down over the face with one dark sight across it; a mail aventail hanging from under it to the shoulders. 0-6 the
// steel, k the sight's dark, m n the mail
const SALLET = { at: [9, 10], mt: [7, 0], shear: 0.18, pal: { k: VOID, m: MAIL[2], n: MAIL[3] }, g: [
  '......122334....',
  '....11223344455.',
  '...112233444455.',
  '...1122334444555',
  '..11222334444555',
  '.112222kkkkkkkk.',
  '1122222233444455',
  '111122223344445.',
  '.0111..nmnmnm...',
  '.......mnmnmn...',
  '........mnmn....'] };

// ---- the tower shield: SW px wide, SHH tall, its top corners cut; an iron rim lit along its top and front, the field
// in four bands of blood red so the curve reads (its lit band toward the front), Velscour's V in gold across its upper
// half, brass studs at the rim's corners. Built as a grid (o i I the iron rim from shadow to lit, b c d e the field from
// shadow to lit, a g G the gold, y the brass) and seen upright, its top tipped at you (fwd) or back, toppling (tip), or
// lying on its face (flat: edge on, the rim over a band of its red)
const SW = 16, SHH = 36, VT = 22;
function shieldRows() {
  const half = (r) => (r === 0 ? 5.6 : r === 1 ? 7.2 : r === SHH - 1 ? 7 : 8);
  const inside = (x, r) => r >= 0 && r < SHH && Math.abs(x + 0.5 - SW / 2) <= half(r);
  const rows = [];
  for (let r = 0; r < SHH; r++) {
    let s = '';
    for (let x = 0; x < SW; x++) {
      if (!inside(x, r)) { s += '.'; continue; }
      const L = !inside(x - 1, r), Rt = !inside(x + 1, r), U = !inside(x, r - 1), D = !inside(x, r + 1);
      if (((x === 1 || x === SW - 2) && (r === 3 || r === SHH - 4)) || (r === 1 && (x === 4 || x === SW - 5))) { s += 'y'; continue; }
      if (U) { s += x > 3 ? 'I' : 'i'; continue; }
      if (Rt) { s += r < SHH * 0.6 ? 'I' : 'i'; continue; }
      if (D || L) { s += 'o'; continue; }
      // the V: two gold bands from the upper corners down to a point low in the middle
      const dx = x + 0.5 - SW / 2, arm = (VT - r) / 2.15;
      if (r > 3 && r <= VT + 0.5) { const e = Math.abs(dx) - arm; if (e > -1.1 && e < 0.9) { s += dx > 0 ? (e < -0.2 ? 'G' : 'g') : e < -0.2 ? 'g' : 'a'; continue; } }
      if (r > VT && r < VT + 1.6 && Math.abs(dx) < 1) { s += 'g'; continue; }
      const t = (x + 0.5) / SW;
      s += t < 0.2 ? 'b' : t < 0.48 ? 'c' : t < 0.64 ? 'd' : t < 0.84 && r < SHH * 0.72 ? 'e' : 'd';
    }
    rows.push(s);
  }
  return rows;
}
const SH0 = { g: shieldRows(), at: [8, 13] };
// lying on its face: seen edge on, the iron rim's lit edge along its top and the red of its curved face in one clean band
// under it, down to the floor
const FLAT = { at: [18, 3], g: [
  '..iIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIi..',
  '.oeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeo.',
  'occcccccccccccccccccccccccccccccccco',
  '.obbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbo.'] };
const SHIELDS = { up: SH0, fwd: shear(SH0, 0.1), back: shear(SH0, -0.1), tip: shear(SH0, 0.6), flat: FLAT };
const SHPAL = { b: B[1], c: B[2], d: B[3], e: B[4], o: IR[1], i: IR[2], I: IR[4], a: GD[1], g: GD[2], G: GD[3], y: GD[3] };

// ---- the short sword of the line: a brass pommel, the grip bound in dark leather, a short gilt cross that stands out
// of the gauntlet, a broad short blade of bright steel with one near-white edge, a fuller down its forte, and a tapered point
const BLADE = 16, GRIPL = 4, WLEN = BLADE + 4;
function sword(L, h, u, p) {
  const n = perp(u), dm = p.far ? 1 : 0, S = (i) => PL[clamp(i - dm, 0, 6)];
  bar(L, add(h, u, 4), u, 0, BLADE, 1.6, (t, s) => {
    const hw = t < BLADE - 6 ? 1.6 : 1.6 * (BLADE - t) / 6 + 0.15; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.8) return S(6);
    if (s < -hw + 0.8) return S(2);
    if (t < BLADE * 0.5 && Math.abs(s) < 0.4) return S(3);
    return s > 0 ? S(5) : S(4);
  });
  bar(L, h, u, -GRIPL, 1.2, 0.8, (t, s) => (Math.abs(t + 2.2) < 0.5 ? LT[0] : LT[s > 0 ? 2 : 1]));
  local(L, add(h, u, -GRIPL - 1.2), u, n, 3, (a, b) => (Math.hypot(a * 1.1, b) < 1.7 ? GD[b > 0.3 ? 4 : b < -0.7 ? 2 : 3] : 0));
  const up = n[1] < 0 ? 1 : -1, c = add(h, u, 3.4);
  for (let i = -2; i <= 2; i++) { const q = add(c, n, i), j = i * up; L.px(Math.floor(q[0]), Math.floor(q[1]), GD[j > 0 ? 4 : j > -1 ? 3 : 2]); }
}

// ---- hose, greaves and shoes: the thigh in the line's dark hose, a round steel cop over the knee, a greave down the
// shin lit along its front, a leather shoe
const SHOE = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '123344....', '1223344443', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343..44', '.244344.', '.23444..', '.1233...', '.111....'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const SHOEI = {}; const shoeImg = (key, far) => SHOEI[key + far] || (SHOEI[key + far] = grid(SHOE[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(3.1, 2.4, t) * K, -lerp(3.5, 2.5, t) * K], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2.2 ? 3 : 2) });
  // the greave: a straight shin, the calf swelling behind it, its top rolled under the knee
  R.piece(L, kn, an, fr, (t) => [lerp(2.7, 2.0, t) * K, -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.3) * K], {
    far, a0: 0.4, a1: 0.9,
    extra: (a, b, t, dl, dd, l) => (a < 1.6 ? (dl < 1.4 ? 4 : 1) : a > l - 0.5 ? 1 : dl < 1 ? 4 : dl < 2 && a > 3 && a < l - 3 ? 5 : dd < 1 ? 1 : dd < 2.2 ? 2 : 3),
  });
  // the knee cop: a round boss with its glint, a dark lip under it
  { const ax = unit(hp, an), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : [-n0[0], -n0[1]];
    local(L, add(kn, n, 1.1 * K), ax, n, 5, (a, b) => { const e = (a / 2.6) ** 2 + (b / 2.2) ** 2; if (e > 1) return 0; const v = -a * 0.5 + b * 0.6; return M[clamp(far ? (v > 0 ? 3 : 2) : a > 1.6 ? 1 : v > 0.9 && e < 0.5 ? 5 : v > -0.2 ? 4 : 2, 0, 6)]; }); }
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = SHOE[key];
  L.blit(shoeImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the shield where it is: on the far fist (at its offset), or loose (toppling, or lying on its face)
function shieldAt(L, T, g, p) {
  if (p.shAt) { const [x, h, key] = p.shAt, S = SHIELDS[key], q = T([x, -h]); L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); return; }
  if (p.sv === null) return;
  const key = p.sv || 'up', S = SHIELDS[key], d = p.sd || [0, 0], q = T(add(g.armF.hand, [d[0], -d[1]]));
  L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1]));
}
// dust kicked up where something heavy lands: a few soft puffs, thinning outward
function dust(L, T, at, n, w) {
  const q = T([at[0], -at[1]]);
  for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * w, dy = -Math.abs(dx) * 0.25 - (i % 2); const x = Math.round(q[0] + dx), y = Math.round(q[1] + dy - 1); L.px(x, y, RG[i % 3 === 0 ? 4 : 3]); if (i % 2 === 0) L.px(x + 1, y, RG[3]); }
}

const R = plateRig({
  M, k: K, wide: 1.14, chest: 1.06, armW: 0.98, rim: 4, helm: SALLET, neck: 0.4, mail: MAIL, pauldron: 0.84, farPauldron: 0.8,
  stand: { hip: [0, 35], lean: 2, curl: 0, anT: [10, 49], w: 98, afT: [10, 34], hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN, leg,
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: sword,
  // the tabard over the plate: blood red, lit down its front, its collar hemmed in gold; the faulds hidden under it.
  // The belt is the rig's own
  torso: ({ u, v, df, db, bl }) => {
    if (u > 16.3 || (u > bl - 0.8 && u < bl + 0.9)) return undefined;
    if (u > 15.4) return GD[df < 2.4 ? 3 : 2];                                               // the collar's gold hem
    if (db < 1) return B[1];
    if (df < 1) return B[4];
    if (Math.abs(v - (u < bl ? 0.6 : 0.2)) < 0.4 && u > 6 && u < 14.6) return B[2];          // the fold down its side
    if (df < 3.2) return B[u > 10 && df < 2 ? 4 : 3];
    return B[db < 2.6 ? 2 : 3];
  },
  // the tabard's skirt over a fringe of mail: the mail a little longer, the cloth split up the front and hemmed in gold,
  // swinging a beat behind the hips
  skirt: (L, { T, g, p }) => {
    if (p.noSkirt) return;
    const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.6, 0.2), ln = p.skl ?? 12;
    const mb = add(a, [0.8 - sw * 0.5, ln + 3]), mm = add(a, [0.5 - sw * 0.15, (ln + 3) * 0.5]);
    ribbon(L, [T(a), T(mm), T(mb)], [9.4, 10.2, 10.8], (s, uu) => (uu < ln - 0.5 ? 0 : (Math.floor(uu) + Math.floor((s + 2) * 4)) % 2 ? MAIL[s < -0.3 ? 4 : 3] : MAIL[s > 0.6 ? 1 : 2]), { flat: true });
    const b = add(a, [0.6 - sw * 0.5, ln]), m = add(a, [0.4 - sw * 0.15, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.6, 10.2, 10.8], (s, uu) => {
      if (uu > ln - 4 && Math.abs(s + 0.1) < (uu - (ln - 4)) * 0.07) return 0;             // split up the front
      if (uu > ln - 1) return GD[s < -0.3 ? 3 : s > 0.5 ? 1 : 2];                           // the gold hem
      if (s > 0.72) return B[1];
      if (s < -0.72) return B[4];
      if (Math.abs(s - 0.2) < 0.12 && uu > 2) return B[2];                                  // a fold
      return B[s < -0.2 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: B[0],
  back: (L, { T, g, p }) => { if (p.shBack) shieldAt(L, T, g, p); },
  backSep: IR[0],
  over: (L, { T, g, p }) => { if (!p.shFront && !p.shBack) shieldAt(L, T, g, p); },
  overSep: IR[0],
  front: (L, { T, g, p }) => {
    if (p.shFront) shieldAt(L, T, g, p);
    if (p.dust) for (const [at, n, w] of p.dust) dust(L, T, at, n, w);
  },
});
const SIMG = Object.fromEntries(Object.entries(SHIELDS).map(([k, v]) => [k, R.G(v.g, SHPAL)]));
// the sallet face down on the floor, drawn for itself: the crown ahead, the back of the skull up and lit along its top in
// one long light, the face on the floor with the sight's end showing on the neck side, the tail laid back over the
// nape along the shoulders, the aventail under it
{ const W = 15, H = 13, cx = 9.4, cy = 6.0, rx = 5.4, ry = 6.0;
  const inS = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return false; const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry; return a * a + b * b <= 1 && y <= 11; };
  const g = Array.from({ length: H }, () => Array(W).fill('.'));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!inS(x, y)) continue;
    const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry, v = a * 0.5 - b * 0.9;
    let t = v > 0.6 ? 5 : v > 0.25 ? 4 : v > -0.15 ? 3 : v > -0.55 ? 2 : 1;
    if (!inS(x, y + 1) || (!inS(x - 1, y) && b > -0.3)) t = Math.min(t, 1);
    g[y][x] = String(t);
  }
  for (let y = 7; y <= 10; y++) if (g[y][6] !== '.') g[y][6] = 'k';
  const tail = { 1: [[2, '3'], [3, '4'], [4, '4']], 2: [[0, '2'], [1, '3'], [2, '3'], [3, '3'], [4, '3']], 3: [[1, '1'], [2, '1'], [3, '2'], [4, '2']] };
  for (const [y, cells] of Object.entries(tail)) for (const [x, c] of cells) g[y][x] = c;
  for (let y = 5; y <= 10; y++) for (let x = 0; x <= 4; x++) if (g[y][x] === '.' && x >= (y > 8 ? 1 : 0)) g[y][x] = (x + y) % 2 ? 'm' : 'n';
  R.HELMS.down = { g: g.map((r) => r.join('')), at: [1, 7] }; }

const { P, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: square behind the tower shield, the short sword overhand over its rim with the point at you; he breathes, the
  // shield and the point settling a pixel and lifting
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, afT: [10, 33], anT: [10, 48] })),
    f(12, P({ hy: -1, afT: [10, 33], anT: [10, 48], w: 100 })),
    f(8, P({ w: 100 })),
  ] };
  // walk: the line's march, each foot planted five frames of eight; the shield and the point ride the steps, the skirt
  // a beat behind
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 4.8, 2.6] }, plant = planter(W);
  const bob = [-1, 0, 0, 0, -1, 0, 0, 0], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 35 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [10 + roll[i], 48 + bob[(i + 7) % 8]], afT: [10 - roll[i], 33 + bob[(i + 7) % 8]],
  }), { adv: 3.25 })) };

  // the bash: he sets himself (a0), then hunches in behind the shield, drawing it up to his chest with its top tipped
  // back, his weight on the back foot and the front one lifting to step (the tell; the sight stays over the rim); he
  // steps in and drives the shield into you with his whole body behind it (a2, held through a3 as it carries on two
  // pixels); the front foot lifts as he draws it back, and he settles behind it again
  const a0 = P({ hip: [-1, 33], lean: 6, curl: 2, anT: [9, 47], w: 100, afT: [9, 34], fn: [6, 0, 0], ff: [-7, 0, 0], ht: 2 });
  const a1 = P({ hip: [-4, 30], lean: 14, curl: 4, tw: -0.4, anT: [-5, 37], anB: 1, w: 300, wBack: 1, afT: [4, 36], sv: 'back', fn: [6, 3, -10], ff: [-7, 0, 0], ht: 2 });
  const a2 = P({ hip: [4, 32], lean: 20, curl: 3, tw: 0.6, anT: [-1, 38], anB: 1, w: 296, wBack: 1, afT: [17, 33], sv: 'fwd', sd: [4, 0], fn: [15, 0, 0], ff: [-6, 1.5, 22], ht: -2 });
  const a3 = P({ hip: [5, 32], lean: 22, curl: 3, tw: 0.6, anT: [0, 38], anB: 1, w: 296, wBack: 1, afT: [19, 33], sv: 'fwd', sd: [4, 0], fn: [15, 0, 0], ff: [-6, 1.8, 26], ht: -2 });
  const a4 = P({ hip: [2, 33], lean: 10, curl: 2, tw: 0.2, anT: [8, 46], w: 112, afT: [12, 33], fn: [12, 3, -8], ff: [-7, 0, 0], ht: 0 });
  const a5 = { ...mix(a4, GUARD, 0.65), w: 98, fn: [6, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(5, a0), f(12, a1, { ev: { tell: 1 } }),
    f(3, { ...a2, dust: [[[-12, 0], 4, 2]] }, { hit: [4, -46, 26, 44] }),
    f(8, a3, { hit: [6, -46, 26, 44] }),
    f(8, a4), f(5, a5),
  ] };

  // block: the shield grounded before him, its top tipped at you so its face reads; he is down behind it with his
  // shoulder in it, the sight just over the rim, the sword drawn back low for the answer; the feet set wide
  const block = { loop: true, frames: [f(6, P({ hip: [-2, 27], lean: 16, curl: 4, tw: -0.3, anT: [-5, 31], anB: 1, w: 292, wBack: 1, afT: [12, 23], sv: 'fwd', fn: [8, 0, 0], ff: [-12, 1.5, 18], ht: 4 }))] };

  // hurt: the blow gets past the shield: rocked back on his heels, the head snapped back, the shield knocked out wide
  // with its top tipped back and the sword arm thrown up; then he settles back behind it
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 34], lean: -9, curl: -6, anT: [4, 54], w: 150, afT: [14, 40], sv: 'back', ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 34], lean: -1, curl: -2, anT: [9, 47], w: 104, afT: [11, 34], ht: -4 })),
  ] };

  // death: the blow puts him back on his heels with the shield knocked wide; his shield arm goes and the shield, its
  // foot on the floor, topples forward away from him as the sword drops from his open hand behind him; it slams flat on
  // its face in a burst of dust, and he sways after it, head hanging and arms gone slack; dead weight, he pitches over
  // it from the hips, his toes the last of him on the floor, and lies on his face across it, one arm flung past it
  const open = { hn: 'open', hf: 'open' };
  const d0 = P({ hip: [-3, 34], lean: -11, curl: -7, anT: [-2, 52], w: 200, wBack: 1, afT: [15, 42], sv: 'back', ht: -14, fn: [7, 3, -18] });
  const d1 = P({ ...open, wn: null, floorW: [-4, 14, 300], hip: [-2, 32], lean: 4, curl: 4, an: [20, 40], af: [10, 30], shAt: [19, 23, 'tip'], sv: null, ht: 10, fn: [6, 0, 0], ff: [-8, 0, 0] });
  const lie = { ...open, wn: null, floorW: [-6, 1.5, 268], shAt: [28, 1, 'flat'], shFront: 1, sv: null };
  const d2 = P({ ...lie, hip: [2, 33], lean: 18, curl: 6, an: [14, 8], af: [8, 8], ht: 12, fn: [8, 0, 0], ff: [-6, 1.5, 16], dust: [[[10, 0], 5, 2], [[46, 0], 5, 2]] });
  const d3 = P({ ...lie, hip: [27, 29], lean: 40, curl: 6, an: [4, 8], af: [-2, 8], ht: 10, fn: [6, 2, 30], ff: [-5, 3, 42] });
  const d4 = P({ ...lie, hip: [33, 14], lean: 80, curl: 3, an: [250, 140], af: [262, 130], helm: 'down', hy: -3, fn: [4, 1.5, 52], ff: [-7, 2.5, 60] });
  const rest = P({ ...lie, hip: [33, 12], lean: 88, curl: 0, an: [300, 0], pz: 1, af: [100, 10], helm: 'down', fn: [2, 2, -76], ff: [-3, 1.5, -70] });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, rest),
    ...[0.3, 0.55, 0.8].map((d) => f(5, rest, { o: { dissolve: d } })),
  ] };
  // the guard-break: he turns side-on and drops his far shoulder in behind the shield, tucked to it, the sword drawn
  // back out of the way, the back foot set far behind him and the helm down (held: the crimson tell); then the back
  // leg drives straight and he hurls his whole weight through the shoulder into you, the shield square and low before
  // him, carried on a step; he comes up off it, the front foot lifting, and settles behind it again
  const g0 = P({ hip: [-2, 33], lean: 8, curl: 2, tw: -0.4, anT: [6, 45], w: 104, afT: [8, 34], fn: [6, 0, 0], ff: [-8, 0, 0], ht: 2 });
  const g1 = P({ hip: [-6, 27], lean: 26, curl: 6, tw: -1.3, anT: [-9, 30], anB: 1, w: 300, wBack: 1, afT: [6, 30], sv: 'fwd', fn: [6, 0, 0], ff: [-15, 0, 18], ht: 7 });
  const g2 = P({ hip: [7, 26], lean: 36, curl: 6, tw: -1.5, anT: [-5, 30], anB: 1, w: 300, wBack: 1, afT: [21, 29], sv: 'fwd', sd: [3, 0], fn: [18, 0, 0], ff: [-9, 1.5, 30], ht: 9 });
  const g3 = P({ hip: [9, 26], lean: 38, curl: 6, tw: -1.5, anT: [-3, 30], anB: 1, w: 300, wBack: 1, afT: [23, 29], sv: 'fwd', sd: [3, 0], fn: [19, 0, 0], ff: [-6, 2, 30], ht: 9 });
  const g4 = P({ hip: [4, 31], lean: 16, curl: 3, tw: -0.4, anT: [6, 43], w: 112, afT: [15, 33], fn: [14, 3, -8], ff: [-6, 0, 0], ht: 2 });
  const gbreak = { loop: false, frames: [
    f(5, g0), f(14, g1, { ev: { tell: 1 } }),
    f(3, { ...g2, dust: [[[-14, 0], 5, 2]] }, { hit: [8, -44, 28, 42] }),
    f(8, g3, { hit: [10, -44, 28, 42] }),
    f(8, g4), f(6, { ...mix(g4, GUARD, 0.6), w: 98, fn: [6, 0, 0], ff: [-7, 0, 0] }),
  ] };
  return { idle, walk, attack, hurt, death, block, gbreak };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.75 }));   // jump and land: tools/art/foes/_plated.mjs
export const redshield = kind;
export const rig = R;
