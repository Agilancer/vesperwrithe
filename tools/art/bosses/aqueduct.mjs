// The boss of the Drowned Aqueduct: THE SLUICE LEVIATHAN. An eel as long as the channel is wide, grown blind in the
// dark water of the castle's conduits: a black-green hide with a pale belly, a crest of spines down its back, a milky
// eye, and for a lower jaw the iron sluice gate it tore out of the culvert, riveted and barred, that it drops open to
// bite and to spit.
//
// It is a puppet: the game sets the head, the body discs and the tail along a chain each tick. Every piece is drawn at
// nine headings from straight down, through forward, to straight up (dir() degrees 0, 22.5 ... 180); the game mirrors
// them for the other half of the circle. Nothing is a turned bitmap: each heading is painted from the geometry.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add } from '../rig.mjs';
import { BOSSES_2 as B2, ENV } from '../palette.mjs';
import { tone, lit3, construct, Pack, sheetMain } from './stacks.mjs';

const HD = B2.hide, BY = B2.belly, BL = B2.blind, PL = B2.plate, OX = B2.oxblood, VOID = C('#05070c'), RU = ENV.iron;
export const HK = 1.8, NH = 9, SEGR = [26, 24, 22, 20, 17, 14, 11, 8];   // headings drawn; the body's disc radii from the neck to the tail

// shape space for a heading: s along it (forward), t across it (+t toward the belly); a normal in shape space to the light
const frameOf = (deg) => { const u = dir(deg), n = [-u[1], u[0]]; return { u, n, S: (x, y) => x * u[0] + y * u[1], Tt: (x, y) => x * n[0] + y * n[1], L: (ns, nt, nz) => lit3(ns * u[0] + nt * n[0], ns * u[1] + nt * n[1], nz) }; };

// the head at a heading; open: the sluice jaw dropped on its hinge
// The skull is thick at the back where the neck meets it and runs down to a blunt round snout; the iron gate is slung
// under it for a lower jaw. Shape space: s forward, t toward the belly, in units of HK pixels.
const SB = -34, SF = 38;                                                       // the back of the skull and the tip of the snout
const topOf = (s) => -(3 + 15 * (1 - Math.pow(clamp((s - SB) / (SF - SB)), 1.6)));
function head(deg, open, bare = false) {
  const F = new Frame(184, 184, 92, 92), g = frameOf(deg), ja = open ? 0.55 : 0, cj = Math.cos(ja), sj = Math.sin(ja), K = HK;
  F.part((L) => construct(L, [92, 92], 90, 0, (x, y) => {
    const s = g.S(x, y) / K, t = g.Tt(x, y) / K;
    // the jaw in its own space: turned down about the hinge at (-8, 7)
    const js = (s + 8) * cj + (t - 7) * sj - 8, jt = -(s + 8) * sj + (t - 7) * cj + 7;
    if (!bare && js > -12 && js < 34 && jt > 7 && jt < 19 - Math.max(0, js - 20) * 0.55 - Math.max(0, -6 - js) * 0.8) {
      const k = ((Math.floor(js + 12) % 8) + 8) % 8, bar = k < 2, rv = jt > 14 && jt < 16 && k === 5;
      if (rv) return PL[6]; if (jt > 17.2 - Math.max(0, js - 20) * 0.55) return PL[1]; if (jt < 8.6) return PL[5];
      return bar ? PL[4] : tone(PL, g.L(0, -0.2, 0.9) * 0.5 + 0.12);
    }
    // the gate's bars stand up past its lip as teeth when it drops open; fangs hang from the upper lip
    if (open && !bare && js > -6 && js < 32 && jt > 3.5 && jt <= 7 && (((Math.floor(js + 12) % 8) + 8) % 8) < 2) return PL[6];
    const top = topOf(s), bot = open ? 6.5 : 8, mid = (top + bot) / 2, half = (bot - top) / 2;
    if (open && s > 2 && s < 34 && t >= bot && t < bot + 4.5 - Math.abs((((s - 2) % 7) + 7) % 7 - 3.5) * 1.3) return BY[4];
    let edge = 1, ns = 0;
    if (s > SF - 9) { const u = (s - SF + 9) / 9; edge = Math.sqrt(Math.max(0, 1 - u * u)); ns = u; }
    else if (s < SB + 8) { const u = (SB + 8 - s) / 8; edge = Math.sqrt(Math.max(0, 1 - u * u)); ns = -u; }
    if (s < SB - 0.5 || s > SF || Math.abs(t - mid) > half * edge) {
      // the crest: spines raked back along the top of the skull
      if (s > SB + 2 && s < 6 && t < mid) { const ph = (((s - SB - 2) % 7) + 7) % 7 / 7, h = 8 * (1 - ph) * (1 - (s - SB) / 50); if (t > top - h && t <= top + 1) return ph < 0.3 ? HD[5] : HD[3]; }
      return 0;
    }
    if (open && t > bot - 2.5 && s > -2) return t > bot - 1 ? OX[1] : OX[3];                     // the gullet behind the teeth
    const eye = Math.hypot(s - 15, t + 4); if (eye < 4.2) return eye < 1.5 ? BL[4] : eye < 2.8 ? BL[3] : eye < 3.6 ? BL[2] : BL[0];
    if (Math.hypot(s - 15, t + 4) < 5.6 && t < -4) return HD[1];                                // the brow over it
    // Interlocking gill covers, behind the eye. Rotate with the skull.
    if(s>-24&&s<6&&t>top+2&&t<4){
      const seam=((s+30+Math.sin((t+9)*.19)*3)%6);
      if(seam<.72)return HD[1];
      if(seam<1.7)return t<-4?HD[5]:HD[3];
      if(t>0&&seam>4)return OX[2]
    }
    if (s > -24 && s < -12 && (((s + 24) % 4) + 4) % 4 < 1.2 && t > mid - half * 0.5 && t < mid + half * 0.4) return HD[1];   // gill slits
    const nt = clamp((t - mid) / half, -1, 1) * edge, n2 = clamp(ns * 0.8 - (t < mid ? 0.18 : 0), -1, 1), nz = Math.sqrt(Math.max(0.05, 1 - nt * nt - n2 * n2));
    if (t > mid + half * 0.5) return tone(BY, g.L(n2, nt, nz) - 0.12);                            // the pale lip and throat
    const spot = (((Math.floor(s / 5) * 3 + Math.floor((t + 20) / 4) * 5) % 9) + 9) % 9 === 0 && t < mid && s > -20 && s < 26;
    return tone(HD, g.L(n2, nt, nz) - 0.1, spot ? 1 : 0);
  }));
  F.finish(); return F;
}
// a disc of the body at a heading: a round of hide, pale beneath, the crest's spines on its back
function disc(r, deg, i) {
  const F = new Frame(2 * r + 22, 2 * r + 22, r + 11, r + 11), g = frameOf(deg);
  F.part((L) => construct(L, [F.ox, F.oy], r + 10, 0, (x, y) => {
    const s = g.S(x, y), t = g.Tt(x, y), m = Math.hypot(s / (r * 1.05), t / r);
    if (m < 1) { const nt = t / r, ns = s / (r * 1.05), nz = Math.sqrt(Math.max(0, 1 - nt * nt - ns * ns)); if (t > r * 0.45) return tone(BY, g.L(ns, nt, nz) - 0.1);
      if ((i + Math.floor(s / 4)) % 5 === 0 && t < -r * 0.3 && t > -r * 0.55) return HD[4];
      return tone(HD, g.L(ns, nt, nz) - 0.14); }
    // a spine raked back, standing off the top of the disc
    const st = -t - r, ss = s + st * 0.6; if (st > -1 && st < r * 0.55 && Math.abs(ss) < (r * 0.55 - st) * 0.3) return st > r * 0.3 ? HD[4] : HD[2];
    return 0;
  }));
  F.finish(); return F;
}
// the tail's fan, trailing behind along the heading
function tail(deg) {
  const F = new Frame(80, 80, 40, 40), g = frameOf(deg);
  F.part((L) => construct(L, [40, 40], 38, 0, (x, y) => { const s = -g.S(x, y), t = g.Tt(x, y); if (s < -2 || s > 34) return 0; const w = 6 + s * 0.55; if (Math.abs(t) > w) return 0;
    const ray = Math.abs(((t / w) * 4 + 10) % 1 - 0.5) < 0.16; return ray ? HD[4] : tone(HD, 0.55 - s / 60 - (t > 0 ? 0.12 : 0)); }));
  F.finish(); return F;
}
// a bolt of water out of the sluice: a hard white core in a sheath of spray, at 16 headings
function bolt(deg) {
  const F = new Frame(34, 34, 17, 17), u = dir(deg), n = [-u[1], u[0]];
  F.part((L) => construct(L, [17, 17], 15, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * n[0] + y * n[1]; if (s > 6 || s < -12) return 0; const w = s > 2 ? Math.sqrt(Math.max(0, 16 - (s - 2) ** 2)) : 4 - (2 - s) * 0.22; if (Math.abs(t) > w) return 0;
    return Math.abs(t) < w * 0.4 && s > -6 ? BL[4] : s > -4 ? BL[3] : BL[2]; }));
  F.finish({ selout: false }); return F;
}
// the jaw torn off in the death, falling (four turns)
function gate(k) {
  const F = new Frame(60, 60, 30, 30), a = (k * Math.PI) / 4, ca = Math.cos(a), sa = Math.sin(a);
  F.part((L) => construct(L, [30, 30], 28, 0, (x, y) => { const s = x * ca + y * sa, t = -x * sa + y * ca; if (Math.abs(s) > 20 || Math.abs(t) > 7) return 0; const bar = (Math.floor(s + 20) % 7) < 2;
    return Math.abs(t) > 5.5 ? PL[2] : bar ? PL[5] : t < 0 ? PL[4] : PL[3]; }));
  F.finish(); return F;
}

export function bake() {
  const P = new Pack('aqueduct');
  for (let i = 0; i < NH; i++) { const d = i * 22.5; P.put('head_' + i, head(d, false), 'head shut'); }
  for (let i = 0; i < NH; i++) { const d = i * 22.5; P.put('jaw_' + i, head(d, true), 'head open'); }
  for (let i = 0; i < NH; i++) { const d = i * 22.5; P.put('bare_' + i, head(d, true, true), 'head, the jaw torn off'); }
  SEGR.forEach((r, k) => { for (let i = 0; i < NH; i++) P.put(`seg${k}_${i}`, disc(r, i * 22.5, i + k), 'body ' + k); });
  for (let i = 0; i < NH; i++) P.put('tail_' + i, tail(i * 22.5), 'tail');
  P.angles('bolt', 16, (d) => bolt(d), 'bolt');
  for (let k = 0; k < 4; k++) P.put('gate_' + k, gate(k), 'gate');
  P.info('rig', { segr: SEGR, nh: NH });
  return P.done();
}
sheetMain(import.meta.url, bake, 'The Sluice Leviathan');
