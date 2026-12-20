import {bench} from './_relics.mjs';
// The boss of the Ossuary: THE BONE COLOSSUS. The pit's dead, heaped for centuries at the bottom of the shaft, have
// stood up as one: a giant skeleton grown out of the bone heap to the waist, a ribcage the height of a house, two long
// arms of fused bone and a skull with a cold blue fire in its sockets.
//
// It faces the viewer, and is a puppet: the game sets the torso (leaning, breathing, at last crumbling), the skull
// (turned a little toward him, the fire low, burning or flaring), the jaw (slung under it and dropped to breathe
// shards), and each arm as a chain of bone pieces from the shoulder to the hand, the pieces painted at 32 headings
// and the hands, a fist and an open claw, at 16. Nothing is a turned bitmap: every heading is painted from geometry.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, ribbon, cyl, dir } from '../rig.mjs';
import { BOSSES_2 as B2, ENV } from '../palette.mjs';
import { tone, lit3, ballShade, construct, Pack, sheetMain } from './stacks.mjs';

const OS = B2.ossein, WI = B2.wisp, EA = ENV.earth, VOID = C('#07050c'), BONE = { bias: -0.2 }, bone3 = (R) => cyl(R, BONE);
const OSF = [OS[0], OS[0], OS[1], OS[2], OS[3], OS[4]];                 // the far side: the same bone a step into the dark
export const HUM = 190, FORE = 176, NA = 32, PIECE = 30, NHAND = 16, HS = 1.5;   // arm bones, headings, the spacing of the pieces
export const SHOULDER = 96, SHY = -266, NECKY = -300, LEANK = 0.06;    // from the pelvis (facing out): shoulders, neck; the lean's shear
const shear = (lean) => (p) => [p[0] - lean * p[1] * LEANK, p[1]];

// ------------------------------------------------------------------------------------------------ the torso
// lean -1..1 (its weight to one side), br 0/1 (the ribs drawn out), crumble 0..3 (the death: the ribs give way)
function torso(lean, br, crumble = 0) {
  const F = new Frame(290, 340, 145, 322), S = shear(lean), P = (p) => F.P(S(p));
  const RIB = (k) => ({ y: -252 + 17 * k, w: (58 + 7 * k) * (1 + br * 0.045) });
  const lost = (k) => crumble > 0 && k >= 7 - crumble * 2;
  // the pelvis: two wings and the sacrum between them, mostly sunk in the heap
  F.part((L) => { for (const s of [-1, 1]) { const c = P([s * 46, -34]), h = P([s * 40, -30]); L.ellipse(c[0], c[1], 36, 26, (x, y, u, v) => { const q = ((x + 0.5 - h[0]) / 21) ** 2 + ((y + 0.5 - h[1]) / 14) ** 2; return q < 1 ? tone(OSF, 0.25 + q * 0.2) : v > 0.55 ? 0 : tone(OSF, lit3(u, v, Math.sqrt(Math.max(0.05, 1 - u * u - v * v))) - 0.05); }); }
    ribbon(L, [P([0, -46]), P([0, -6])], [26, 12], bone3(OS)); }, { sep: OS[0] });
  // the far halves of the ribs, behind the spine
  F.part((L) => { for (let k = 0; k < 7; k++) { if (lost(k)) continue; const { y, w } = RIB(k); for (const s of [-1, 1]) ribbon(L, [P([s * 4, y - 8]), P([s * w * 0.55, y - 14]), P([s * w * 0.95, y - 2])], [6, 6, 7], cyl(OSF, { bias: -0.18 })); } });
  // the spine: a column of vertebrae from the pelvis to the skull
  F.part((L) => { for (let y = -44; y >= -300; y -= 15) { if (crumble >= 3 && y < -280) continue; const c = P([0, y]), w = y < -250 ? 9 : 12; L.ellipse(c[0], c[1], w, 6.5, ballShade(OS, { bias: -0.15 })); L.ellipse(c[0], c[1] - 1, 3, 2, (x, yy, u, v) => (v < 0 ? OS[6] : 0)); } }, { sep: OS[0] });
  // the front ribs, nested arches from the sternum out and down
  for (let k = 0; k < 7; k++) {
    if (lost(k)) continue; const { y, w } = RIB(k);
    F.part((L) => { for (const s of [-1, 1]) ribbon(L, [P([s * 9, y]), P([s * w * 0.45, y - 5]), P([s * w * 0.82, y + 5]), P([s * w, y + 25]), P([s * w * 0.96, y + 46])], [8, 9, 10, 9, 6], bone3(OS)); }, { sep: OS[0] });
  }
  // a broken rib end or two where the crumbling has begun
  if (crumble) F.part((L) => { for (let k = 7 - crumble * 2; k < 7; k++) { const { y, w } = RIB(k); ribbon(L, [P([-9, y]), P([-w * 0.4, y + 1])], [8, 6], bone3(OS)); } });
  // the sternum and the collarbones out to the shoulders
  F.part((L) => { ribbon(L, [P([0, -262]), P([0, -200]), P([0, -164])], [18, 14, 9], bone3(OS));
    for (const s of [-1, 1]) { if (crumble >= 2 && s < 0) continue; ribbon(L, [P([s * 8, -264]), P([s * 50, -276]), P([s * (SHOULDER - 6), SHY])], [12, 11, 14], bone3(OS)); } }, { sep: OS[0] });
  F.finish(); F.anchors = { sl: S([-SHOULDER, SHY]), sr: S([SHOULDER, SHY]), neck: S([0, NECKY]) }; return F;
}

// ------------------------------------------------------------------------------------------------ the skull and jaw
// look -1, 0, 1 (turned toward him); fire -1 (out), 0 (low), 1 (burning), 2 (flaring). Origin: where it sits on the neck.
function skull(look, fire) {
  const F = new Frame(140, 140, 70, 128), cx = look * 5, fx = look * 11;
  F.part((L) => construct(L, [70, 70], 70, 0, (x, yy) => { const y = yy - 58;
    const u = (x - cx) / 47, v = (y + 74) / 52, dome = u * u + v * v < 1 && y < -46;
    const face = y >= -50 && y < -8 && Math.abs(x - fx * 0.7) < 41 - (y + 50) * 0.42;
    if (!dome && !face) return 0;
    // the sockets: deep, with the fire in them
    for (const s of [-1, 1]) {
      const ex = fx + s * 19 * (1 - s * look * 0.22), ey = -58, rx = 13 * (1 - s * look * 0.25), m = ((x - ex) / rx) ** 2 + ((y - ey) / 12.5) ** 2;
      if (m < 1) { if (fire < 0) return VOID; const r = Math.hypot((x - ex) / rx, (y - ey - 2) / 12) * (fire === 2 ? 0.7 : fire === 1 ? 1 : 1.6), lick = y < ey - 2 && Math.abs(x - ex) < 4 - (ey - y) * 0.3;
        return r < 0.3 ? WI[4] : r < 0.55 || (lick && fire > 0) ? WI[3] : r < 0.8 ? WI[2] : r < 0.95 && fire > 0 ? WI[1] : VOID; }
      if (m < 1.35 && y < ey) return OS[2];                                                   // the brow's shadow over it
    }
    // the nose: an upturned heart of dark
    const nx = x - fx * 1.05, ny = y + 34; if (ny > -8 && ny < 7 && Math.abs(nx) < 6 - Math.max(0, ny) * 0.5 + (ny < -3 ? (ny + 3) * 0.6 : 0)) return Math.abs(nx) < 1 && ny < 0 ? OS[2] : VOID;
    // the upper teeth
    if (y >= -18 && y < -8 && Math.abs(x - fx*.85)<25) {
      const tooth=x-fx*.85+25,n=Math.floor(tooth/6),u=tooth%6;
      const edge=[-9,-13,-8,-10,-9,-16,-10,-8,-12][n];
      if(y>edge||u<1||y>edge-2&&u>4)return VOID;
      return u<2?OS[2]:y>edge-2?OS[4]:OS[6];
    }
    // a crack across the crown
    if (y < -90 && y > -118 && Math.abs(x - (cx - 14 + (y + 90) * -0.4 + Math.sin(y * 0.4) * 2)) < 0.8) return OS[1];
    const nz = Math.sqrt(Math.max(0.05, 1 - u * u * 0.9 - Math.max(0, v) * v * 0.6)), cheek = face && Math.abs(x - fx * 0.7) > 26 ? -0.1 : 0;
    return tone(OS, lit3(u * 0.9, v * 0.8, nz) + cheek - (y > -30 ? 0.3 : 0.22));
  }));
  const seal=bench(F.img,[70+cx,46]);
  for(const s of [-1,1]){
    seal.line(OS[1],s*34,-14,s*18,-4,s*14,7,0,18);
    seal.line(OS[6],s*33,-17,s*17,-6,s*12,6,0,15);
    seal.line(OS[2],s*32,-14,s*20,-19,s*12,-32);
    seal.line(OS[0],s*17,12,s*33,8,s*38,14);
    seal.line(OS[5],s*16,10,s*32,5,s*37,10)
  }
  seal.line(OS[1],-8,-34,-3,-27,-6,-24,-4,-18,-11,-15,-9,-11,-16,-7);
  seal.line(OS[2],-5,-25,2,-27,5,-23,9,-25,12,-20);
  seal.line(OS[6],-7,-32,-2,-27,-4,-23);
  seal.jewel(0,-6,6,WI);
  F.finish(); return F;
}

// the jaw, hung from the skull's teeth (origin at the middle of its top edge)
function jaw(look) {
  const F = new Frame(110, 60, 55, 6), fx = look * 9;
  F.part((L) => construct(L, [55, 6], 54, 0, (x, y) => {
    const ax = x - fx, half = 38 - y * 0.55; if (y < 0 || y > 30 || Math.abs(ax) > half) return 0;
    if (y > 24 - Math.abs(ax) * 0.1 + Math.abs(ax) * 0.18) return 0;                            // the chin's curve
    if (y < 8 && Math.abs(ax)<24) {
      const n=Math.floor((ax+24)/6),u=(ax+24)%6;
      if(y<[3,0,5,2,1,3,0,4][n]||u<1)return 0;
      return u<2?OS[2]:y>=6?OS[4]:OS[6]
    }
    if (y < 8 && Math.abs(ax) >= 24 && Math.abs(ax) < 29) return 0;                               // the gap behind them
    return tone(OS, lit3(ax / 40, (y - 14) / 20, 0.8) - 0.05);
  }));
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ the arms
// a piece of a long bone at a heading (laid end to end along the humerus), and of the forearm's two bones
function bone(deg) {
  const F = new Frame(56, 56, 28, 28), u = dir(deg), h = PIECE / 2 + 2;
  F.part((L) => ribbon(L, [F.P([-u[0] * h, -u[1] * h]), F.P([u[0] * h, u[1] * h])], [20, 20], bone3(OS), { flat: true }));
  const {line}=bench(F.img,[28,28],Math.atan2(u[1],u[0]));
  line(OS[2],-h,-3,-3,-4,3,1,7,1,10,4,h,4);
  line(OS[5],-h,-5,-4,-6,3,-1,8,0);
  line(OS[1],-6,-9,-4,-4,-8,1,-5,6);
  line(OS[4],-3,-8,-2,-4,-6,1);

  F.finish({ selout: false }); return F;
}
function fore(deg) {
  const F = new Frame(60, 60, 30, 30), u = dir(deg), n = [-u[1], u[0]], h = PIECE / 2 + 2;
  F.part((L) => { for (const [k, R] of [[-1, OSF], [1, OS]]) { const o = [n[0] * 7 * k, n[1] * 7 * k]; ribbon(L, [F.P([o[0] - u[0] * h, o[1] - u[1] * h]), F.P([o[0] + u[0] * h, o[1] + u[1] * h])], [11, 11], cyl(R), { flat: true }); } });
  F.finish({ selout: false }); return F;
}
function knob(r, k = 1) {
  const F = new Frame(2 * r + 30, 2 * r + 10, r + 15, r + 5);
  F.part((L) => { for (let i = 0; i < k; i++) { const x = F.ox + (k > 1 ? (i ? 1 : -1) * r * 0.55 : 0); L.ellipse(x, F.oy, r * (k > 1 ? 0.75 : 1), r * (k > 1 ? 0.8 : 1), ballShade(OS, { bias: -0.15 })); } });
  const {line,fill}=bench(F.img,[F.ox,F.oy]);
  for(const s of [-1,1]){
    fill(OS[2],s*r,-r*.52,s*(r+7),-6,s*(r+5),r*.42,s*.65*r,r*.83,s*r*.6,-r*.2);
    fill(OS[4],s*r,-r*.52,s*(r+6),-6,s*(r+1),r*.23,s*r*.45,r*.18);
    line(OS[6],s*(r+4),-6,s*r,-r*.48,s*r*.51,-r*.24);
    line(OS[1],s*r*.65,1,s*r*.33,4,s*r*.25,10)
  }
  line(OS[2],-r*.43,-r*.71,-2,-3,2,-4,r*.55,-r*.62);
  F.finish(); return F;
}
// a hand at a heading (from the wrist toward the fingers), open (a claw, fingers spread) or shut (a fist); mirrored by
// the game for the other arm. Origin at the wrist.
function hand(deg, open) {
  const F = new Frame(292, 292, 146, 146), u = dir(deg), n = [-u[1], u[0]], K = HS, at = (s, t) => F.P([u[0] * s * K + n[0] * t * K, u[1] * s * K + n[1] * t * K]), W = (a) => a.map((v) => v * 1.4);
  if (open) {
    F.part((L) => { for (const t of [-15, -5, 5, 15]) ribbon(L, [at(4, t * 0.3), at(34, t)], W([10, 8]), bone3(OSF)); });                  // the palm's bones
    F.part((L) => { for (const t of [-15, -5, 5, 15]) { const sp = t * 0.25; ribbon(L, [at(34, t), at(52, t + sp), at(66, t + sp * 1.8), at(76 - Math.abs(t) * 0.3, t + sp * 2.4)], W([9, 8, 7, 4]), bone3(OS)); for (const s of [34, 52]) { const q = at(s, t + (s > 34 ? sp : 0)); L.ellipse(q[0], q[1], 7, 7, ballShade(OS, { bias: -0.15 })); } } }, { sep: OS[0] });
    F.part((L) => ribbon(L, [at(8, 14), at(26, 26), at(40, 34), at(50, 36)], W([10, 9, 7, 4]), bone3(OS)), { sep: OS[0] });                 // the thumb
  } else {
    F.part((L) => { for (const t of [-15, -5, 5, 15]) ribbon(L, [at(4, t * 0.3), at(34, t)], W([11, 10]), bone3(OSF)); });
    F.part((L) => { for (const t of [-15, -5, 5, 15]) { ribbon(L, [at(34, t), at(46, t), at(40, t + 1), at(28, t + 1)], W([11, 10, 9, 8]), bone3(OS)); const q = at(42, t); L.ellipse(q[0], q[1], 10, 10, ballShade(OS, { bias: -0.15 })); } }, { sep: OS[0] });   // the fingers folded under the knuckles
    F.part((L) => ribbon(L, [at(8, 14), at(22, 22), at(34, 20), at(38, 12)], W([11, 10, 8, 6]), bone3(OS)), { sep: OS[0] });
  }
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ the heap, the pit's earth
// the mound of bones it rises out of: its own pile of the dead, on the earth of the pit's floor (wide: spilled, in the second phase)
function heap(wide) {
  const rx = wide ? 236 : 196, ry = wide ? 52 : 66, F = new Frame(2 * rx + 20, ry + 24, rx + 10, ry + 14), R = (i, k) => hash(i, k, wide ? 77 : 33);
  const inside = (x, y) => (x / rx) ** 2 + (y / ry) ** 2 < 1 && y < 0;
  F.part((L) => { L.ellipse(F.ox, F.oy, rx, ry, (x, y, u, v) => (v > 0 ? 0 : tone(EA, 0.3 - v * 0.2 + (hash(x >> 2, y >> 2, 5) - 0.5) * 0.15))); });
  F.part((L) => {
    for (let i = 0; i < (wide ? 190 : 160); i++) {
      const x = (R(i, 1) * 2 - 1) * rx * 0.95, y = -R(i, 2) * ry * 0.95; if (!inside(x, y - 4)) continue;
      const a = R(i, 3) * Math.PI, l = 10 + R(i, 4) * 18, c = [Math.cos(a) * l * 0.5, Math.sin(a) * l * 0.5], dark = -y / ry < 0.3 ? OSF : OS;
      if (R(i, 5) < 0.12) { const p = F.P([x, y]); L.ellipse(p[0], p[1], 7, 6, ballShade(dark)); L.px(p[0] - 3, p[1], VOID); L.px(p[0] - 2, p[1], VOID); L.px(p[0] + 2, p[1], VOID); L.px(p[0] + 3, p[1], VOID); continue; }   // a skull in the pile
      ribbon(L, [F.P([x - c[0], y - c[1]]), F.P([x + c[0], y + c[1]])], [6, 5], cyl(dark));
      for (const e of [-1, 1]) { const p = F.P([x + e * c[0], y + e * c[1]]); L.ellipse(p[0], p[1], 3.5, 3.5, ballShade(dark)); }
    }
  }, { sep: OS[0] });
  F.finish(); return F;
}
// a splinter of bone it breathes out, at 16 headings
function shard(deg) {
  const F = new Frame(28, 28, 14, 14), u = dir(deg), n = [-u[1], u[0]];
  F.part((L) => construct(L, [14, 14], 13, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * n[0] + y * n[1]; if (s < -9 || s > 9) return 0; const w = s > 0 ? (9 - s) * 0.34 : 2.4 - (s + 9) * 0.02; if (Math.abs(t) > w) return 0; return t < -0.5 ? OS[6] : s > 4 ? OS[7] : OS[4]; }));
  F.finish(); return F;
}
// a small bone thrown loose in the death (and the shake), at 8 headings
function bit(deg) {
  const F = new Frame(36, 36, 18, 18), u = dir(deg), h = 9;
  F.part((L) => { ribbon(L, [F.P([-u[0] * h, -u[1] * h]), F.P([u[0] * h, u[1] * h])], [5, 5], bone3(OS)); for (const e of [-1, 1]) L.ellipse(F.ox + e * u[0] * h, F.oy + e * u[1] * h, 3.5, 3.5, ballShade(OS, { bias: -0.15 })); });
  F.finish(); return F;
}
// one of the pit's dead clawing up out of the earth (k 0..4: the soil breaking, the hand, the arm to the elbow, then sinking)
function grave(k) {
  const F = new Frame(56, 84, 28, 76), up = [0, 14, 34, 46, 30][k];
  F.part((L) => {
    if (up > 0) { const w = [0, 8, 6, 6, 6][k]; ribbon(L, [F.P([0, 2]), F.P([2, -up + 14]), F.P([-1, -up + 4])], [10, 9, 8], bone3(OS));
      for (const t of [-6, -2, 2, 6]) ribbon(L, [F.P([-1 + t * 0.4, -up + 4]), F.P([t, -up - 6]), F.P([t * 1.2 + (k > 2 ? 2 : 0), -up - 13 + Math.abs(t) * 0.4])], [4, 3, 2], bone3(OS)); void w; }
  });
  F.part((L) => { const r = [10, 16, 18, 18, 14][k]; for (let i = 0; i < 7; i++) { const x = (i - 3) * r * 0.32, h = 2 + hash(i, k, 9) * (k === 0 ? 3 : 6); L.ellipse(F.ox + x, F.oy - h * 0.4, 3.2, h * 0.5 + 1, ballShade(EA)); } });   // the soil thrown up round it
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ the pack
export function bake() {
  const P = new Pack('ossuary');
  const T = [];
  for (const lean of [-1, 0, 1]) for (const br of [0, 1]) { const f = torso(lean, br); P.put(`torso_${lean + 1}_${br}`, f, 'torso (lean, breath)'); T.push([lean, f.anchors]); }
  for (let c = 1; c <= 3; c++) P.put(`crumble_${c}`, torso(0, 0, c), 'torso crumbling');
  for (const look of [-1, 0, 1]) for (const fire of [-1, 0, 1, 2]) P.put(`skull_${look + 1}_${fire + 1}`, skull(look, fire), 'skull (look, fire)');
  for (const look of [-1, 0, 1]) P.put(`jaw_${look + 1}`, jaw(look), 'jaw');
  P.angles('bone', NA, (d) => bone(d), 'humerus piece');
  P.angles('fore', NA, (d) => fore(d), 'forearm piece');
  P.put('kshoulder', knob(22), 'joints'); P.put('kelbow', knob(17, 2), 'joints'); P.put('kwrist', knob(13), 'joints');
  P.angles('fist', NHAND, (d) => hand(d, false), 'fist');
  P.angles('claw', NHAND, (d) => hand(d, true), 'open hand');
  P.put('heap_0', heap(false), 'heap'); P.put('heap_1', heap(true), 'heap');
  P.angles('shard', 16, (d) => shard(d), 'shard');
  P.angles('bit', 8, (d) => bit(d), 'loose bone');
  for (let k = 0; k < 5; k++) P.put('grave_' + k, grave(k), 'the dead clawing up');
  P.info('rig', { shoulder: SHOULDER, shy: SHY, necky: NECKY, leank: LEANK, hum: HUM, fore: FORE, piece: PIECE });
  return P.done();
}
sheetMain(import.meta.url, bake, 'The Bone Colossus');
