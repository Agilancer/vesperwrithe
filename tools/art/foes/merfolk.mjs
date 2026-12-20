import { shoal, dorsal, fishHead } from './_riverkin.mjs';
// The three river folk of Gallowswood. The Nix swells its luminous throat
// to spit, the Grindylow leaps out on webbed feet, and the Warden throws
// a barbed leister. The waterline clips the two swimmers at y = 0.
import { E, kin, bareFoot, fromBiped, planes, HB0, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, vlerp, ray, perp, S, HALF, hash, clamp } from './_elements.mjs';
import { ENV, FOES_GARRISON as G } from '../palette.mjs';
import { heroAnim } from '../humanoid.mjs';

const KELP = E.kelp, WAT = E.water, WOOD = ENV.wood, IRON = G.steel;

// ------------------------------------------------------------------------------------------------ the parts
// the leister: an eel-spear, a long ash shaft bound with cord into an iron socket, and three tines springing from it, the
// outer two splayed, every one barbed back down its inner edge (a fork to hold what it sticks, not to dig with)
function leister(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), butt = add(h, u, -(o.back ?? 31)), top = add(h, u, o.fwd ?? 33);
  k.shaft(butt, top, WOOD, { w: 2, i: 3 });
  k.shaft(add(top, u, -5), add(top, u, 1), IRON, { w: 3.4, i: 2 });
  k.shaft(add(top, u, -7.4), add(top, u, -5.6), KELP, { w: 3, i: 3 });
  for (const d of [-1, 0, 1]) { const b = add(add(top, u, 0.6), n, d * 1.2), m = add(add(top, u, 5), n, d * 4.6), t = add(add(top, u, d ? 12 : 14), n, d * 4.6), s2 = d > 0 ? -1 : 1;
    k.shaft(b, m, IRON, { w: 1.6, i: 2 }); k.shaft(m, t, IRON, { w: 1.5, i: 3 });
    k.shaft(add(t, u, -0.6), add(add(t, u, -4.4), n, s2 * 2.6), IRON, { w: 1.2, i: 3 });   // the barb
    if (!d) k.shaft(add(t, u, -4), add(add(t, u, -7.4), n, -2.4), IRON, { w: 1.2, i: 3 }); }
  k.line(add(top,u,-5),top,G.brass[4]);
  k.line(add(top,u,9),add(top,u,14),IRON[6]);
  k.px(add(top,u,-1),G.brass[6]);
  return add(top, u, 14);
}
// a ring of water round it where it breaks the surface (p.ring: how wide), drawn on top
function surface(k, p) {
  const w = p.ring || 0; if (!w) return;
  k.poly([[-w, 0], [-w * 0.6, -1.6], [0, -2.2], [w * 0.6, -1.6], [w, 0]], WAT, { i: 2 });
  for (let j = 0; j < 4; j++) k.dot([-w + 2 + j * (w / 2), -1 - (j & 1)], WAT[4], 2, 1);
  if (p.drip) for (let j = 0; j < 5; j++) k.dot([-w * 0.8 + hash(j, 2, 5) * w * 1.6, -3 - hash(j, 4, 6) * p.drip * 10], WAT[3], 1, 2);
}

// A wide, plated chest, webbed digits and swept-back fins.
const river = (id, o = {}) => {
  const {skin:R,fin:F2}=shoal[id], BL=E.belly, z=o.z??1, n=R.length, wd=o.wd??0, WB=o.web||F2, si=3;
  return {
  B: { ...HB0, torso: 17 * z, ua: 8.5 * z, fa: 8 * z, th: 15 * z, sh: 14.5 * z, shN: 4.6 * z, shF: 5.2 * z, shDrop: 2.4 * z, wd, k: (o.lk ?? 0.9) * z, tk: z, ...(o.build || {}) },
  R: { skin: R, web: WB, claw: F2 }, si, sep: R[0], leg: 'man',
  mid: (k,g,p)=>{
    // The shaft sits behind the cheek during the hold. On the release tick
    // the missile owns the spear, with the very same hand-to-tip distance.
    if(o.leister && p.wa!=null && p.hip[1]>-14) {
      if(p.cast) k.mark('tip',add(g.armN.hand,ray(p.wa),47));
      else leister(k,g.armN.hand,p.wa);
    }
    fishHead(k,g,p,id);
  }, hand: () => 'web', handOff: 1.8,
  foot: (k, T, l, far, p, i) => bareFoot(k, T, l, far, R, i, { len: o.footL ?? 5.4, web: WB }),
  // the trunk: the hide in his planes, the pale belly down the front, a pike's scales in rows where it has them
  torso: (c) => {
    if (c.v > c.e + 0.4 && c.u < 15.2) return BL[clamp(BL.length - 3 + (c.v > c.front - 1.1 ? -1 : c.u > 11.5 ? 1 : 0), 0, BL.length - 1)];
    if (o.scales && c.u > 1 && c.u < 15 && c.v < c.e - 0.6 && c.v > c.back + 1.6 && (c.u % 3) < 1 && ((c.v + (Math.floor(c.u / 3) & 1) * 1.6) % 3.2) < 1.7) return R[n - 5];
    return planes(R, c, si); },
  back: (k,g,p)=>dorsal(k,g,p,id), backSep: R[0],
  // a fin off the back of the forearm
  armOver: (k, a, u, far) => { const nn = [-u[1], u[0]], bk = nn[0] <= 0 ? 1 : -1, q = add(vlerp(a.el, a.hand, 0.2), nn, bk * 1.6 * z); k.poly([add(q, u, -2), add(add(q, nn, bk * 4.4 * z), u, 1), add(q, u, 5 * z)], F2, { i: far ? 1 : 2 });
    // a frog's hand: three long fingers splayed wide, the skin between them stretched pale (drawn under the pixelled palm)
    if (o.fan) { const h = add(a.hand, u, 1.2), L = o.fan, tips = [-1, 0, 1].map((d) => add(add(h, u, L * (d ? 0.82 : 1)), nn, d * L * 0.62));
      k.poly([add(h, nn, -1.6), tips[0], tips[1], tips[2], add(h, nn, 1.6)], WB, { i: WB.length - (far ? 4 : 3) });
      for (const t of tips) k.tube([h, t], [1.5, 1], R, { i: clamp(si + (far ? 0 : 1), 0, n - 2) }); } },
  near: o.leister ? (k,g,p)=>{
    if(p.wa==null || p.hip[1]<=-14) return;
    const h=g.armN.hand, u=ray(p.wa);
    if(p.cast){
      for(const dy of [-2,0,2])k.line(h,add(h,[5-Math.abs(dy),dy]),R[5]);
    }else{
      k.shaft(add(h,u,-3),add(h,u,3),WOOD,{w:2,i:3});
      for(const d of [-1,1])k.line(add(add(h,u,d),perp(u),-1),add(add(h,u,d),perp(u),1),R[4]);
    }
  } : undefined,
  front: (k,g,p)=>{
    if(p.rake) {
      const end=add(g.armN.hand,[3,-1]);
      if(p.rake===1) {
        k.smear([[19,-4],[28,-10],[32,-18],[32,-25],end],[.5,1,2,3,2]);
        k.smear([[25,-9],[28,-16],[29,-22],end],[.5,1,1.6,1]);
      }else k.smear([[32,-20],[32,-27],[29,-32],end],[.5,1,2,1]);
    } else if(p.sm) arcSmear(k,g.armN.sh,p.sm,20*z);
    surface(k,p);
  },
}; };

// up out of the water: hip below the surface (everything under y = 0 is cut away)
function riverAnims(s, o) {
  const X = (v) => v * s, H = o.H, up = (h, x = {}) => ({ hip: [0, X(h)], ring: X(9), ...x });
  const dn = { hip: [0, X(H - 8)], lean: 30, curl: 10, ha: 30, jaw: 20, an: [120, 30], af: [140, 30], ring: X(10), drip: 0.4 };
  return {
    under: { loop: true, frames: [fr(20, up(-30, { ring: 0 }))] },
    // 32 ticks: the tell is long enough to see coming and step back from
    rise: { frames: [fr(8, up(H - 22, { ring: X(5), drip: 1, ha: -30, hs: 1 })), fr(7, up(H - 16, { ring: X(8), drip: 1, ha: -24, hs: 1 })), fr(6, up(H - 8, { ring: X(10), drip: 0.8, ha: -10 })), fr(5, up(H + 1, { ring: X(10), drip: 0.4 })), fr(6, up(H, {}))] },
    idle: { loop: true, frames: cycle(4, 10, (t) => up(H + S(t) * 0.8, { hs: S(t), jaw: t < 0.5 ? 4 : 0 })) },
    sink: { frames: [fr(5, up(H + 1, { ha: -10 })), fr(5, up(H - 8, { ring: X(10), ha: -24, hs: -1 })), fr(5, up(H - 18, { ring: X(8), ha: -30, hs: -1, drip: 0.6 })), fr(6, up(H - 30, { ring: X(5) }))] },
    hurt: { frames: [fr(3, up(H + 1, { lean: -10, curl: -8, ha: -30, jaw: 24, an: [80, 40], af: [60, 40], drip: 0.6 })), fr(8, up(H - 2, { lean: 4, ha: -10, jaw: 10 }))] },
    death: { frames: [fr(5, up(H + 1, { lean: -14, curl: -10, ha: -40, jaw: 30, an: [150, 30], af: [130, 30], drip: 1 })), fr(8, { ...dn }), fr(8, { ...dn, hip: [0, X(H - 16)], ha: 40, ring: X(8) }), fr(8, { ...dn, hip: [0, X(H - 26)], ring: X(6) }), ...fade(fr(5, { ...dn, hip: [0, X(H - 34)], ring: X(4) }), 3, 5)] },
    ...o.extra(X, H, up),
  };
}

const splash = { n: 5, dur: 4, cell: [48, 40, 24, 32], draw: (k, a, f) => {
  const h = [6, 14, 18, 12, 6][f], w = 4 + f * 3;
  for (const sd of [-1, 0, 1]) { const b = [sd * w * 0.6, 0], t = [sd * (w + 2), -h * (sd ? 0.7 : 1)]; k.tube([b, vlerp(b, t, 0.6), t], [3 - f * 0.4, 2, 1], WAT, { i: f > 2 ? 2 : 3 }); }
  if (f > 1) for (let j = 0; j < 4 + f; j++) k.dot([(hash(j, f, 3) - 0.5) * w * 3, -h * hash(j, 7, f) - 2], WAT[j % 2 ? 4 : 3], 1, 2);
  k.poly([[-w - 3, 0], [-w, -2], [w, -2], [w + 3, 0]], WAT, { i: 3 }); } };
const glob = { n: 3, dur: 4, cell: [24, 24, 12, 12], draw: (k, a, f) => { k.ball([0, 0], 3.4 + (f === 1 ? 0.5 : 0), 3 - (f === 1 ? 0.5 : 0), WAT, { i: 2, hi: true }); k.ball([-2.6 + f, 1.6], 1.4, 1.2, KELP, { i: 3 }); k.px([1, -1], WAT[4]); } };
// The missile pivots about its collision point at the centre tine, exactly as held.
const spear = { angles: HALF, n: 1, cell: [168, 168, 84, 84], draw: (k, a) => { const u = ray(a); leister(k, add([0, 0], u, -47), a); } };

const sized = (A, bs) => { for (const an of Object.values(A)) if (an.box) an.box = an.box.map((v) => Math.round(v * bs)); return A; };
// Both the regular animations and the special techniques use the same fish rig.
const draw = (K, cs, o = {}) => (k, {recast,...pose}) => {
  if (recast) k.F.recast = true;
  return kin(k,K,fromBiped(pose,cs,{level:20,nod:.4,leg:26,...o}),{noHead:true});
};
// the hero's throw, for the Warden: his hand's keys from the shoulder (humanoid.mjs heroAnim), on the Warden's longer arm
const TH = heroAnim('throw_stand').map((h) => h.pose), thr = (i, z) => ({ hn: [TH[i].hn[0] * z, TH[i].hn[1] * z], heroIK: true, lean: TH[i].lean });
export const KINDS = {
  nix: { name: 'River Nix', cell: [128, 112, 64, 88], base: { hip: [0, 1], lean: 8, curl: 6, an: [16, 100], af: [6, 104], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0 },
    draw: draw(river('nix',{ wd: 1, lk: 1.1, scales:true, fan:4 }),1.3),
    anims: () => riverAnims(1, { H: 1, extra: (X, H, up) => ({
      // the throat fills, the head goes back, and it spits: the gob leaves the open mouth
      attack: { hit: 3, frames: [fr(8, up(H, { ha: -10, jaw: 2, an: [60, 50], af: [40, 50] })), fr(10, up(H - 1, { lean: -4, curl: -8, ha: -30, jaw: 4, inhale:true, an: [-12, 48], af: [70, 60], hs: -1 })),
        fr(4, up(H + 1, { lean: 16, curl: 12, ha: 4, jaw: 26, an: [40, 40], af: [30, 40], hs: 1 })), fr(4, up(H + 1, { lean: 20, curl: 14, ha: 6, jaw: 30, an: [30, 40], af: [20, 40], hs: 1 })), fr(12, up(H, { lean: 12, jaw: 8 })), fr(6, up(H))] },
    }) }),
    shots: { glob, splash } },
  grindylow: { name: 'Grindylow', cell: [144, 112, 64, 96], base: { hip: [0, 10], lean: 40, curl: 18, an: [40, 50], af: [26, 50], fn: [6, 0, 0], ff: [-6, 0, 0], ha: 0, jaw: 2 },
    draw: draw(river('grind',{z:.78, wd:1.8, lk:1.38, scales:true, fan:5, footL:6, build:{ua:8,fa:9,th:10,sh:10}}),1.25,{level:46,nod:.5,deep:4}),
    anims() {
      const H = 10, crouch = { hip: [-1, 6], lean: 50, curl: 16, ha: -16, an: [20, 40], af: [10, 40], fn: [7, 0, -10], ff: [-6, 0, -10], jaw: 6 };
      const fly = { hip: [0, 14], lean: 40, curl: 4, ha: -8, jaw: 24, an: [68, -8], af: [74, 2], claw: 1.4, fn: [-7, 5, 30], ff: [-10, 3, 30], drip: 0.6, air: true };
      const hop = { loop: true, speed: 1.4, frames: [fr(6, crouch), fr(5, { ...fly, hip: [1, 13], fluke:0, jaw: 6, claw: 0, an: [60, 30], af: [50, 30], drip: 0 }), fr(5, { ...fly, hip: [2, 12], fluke:4, jaw: 4, claw: 0, an: [40, 40], af: [30, 40], fn: [3, 1, 0], ff: [-4, 1, 0], drip: 0 }), fr(5, { hip: [1, 8], fluke:7, lean: 46, curl: 16 })] };
      return sized({
        idle: { loop: true, frames: cycle(4, 10, (t) => ({ hip: [0, H + S(t) * 0.4], jaw: t < 0.5 ? 6 : 2, ha: S(t) * 4, fluke:2 + S(t)*2 })) },
        move: hop,
        // only the eyes and the crown of the head above the water: the tell before it leaps
        lurk: { loop: true, frames: cycle(4, 8, (t) => ({ hip: [0, -13.5 + S(t) * 0.5], lean: 10, curl: 0, ha: -4, ring: 7 })) },
        under: { loop: true, frames: [fr(20, { hip: [0, -40] })] },
        crouch: { frames: [fr(6, { ...crouch, hip: [-1, 8] }), fr(8, crouch)] },
        air: { loop: true, hit: [0, 1], box: [-2, -26, 24, 24], frames: [fr(5, fly), fr(5, { ...fly, an: [78, -8], af: [80, 0], jaw: 30 })] },
        pland: { frames: [fr(4, { ...crouch, hip: [1, 5], lean: 60, anT: [14, 0, 1], afT: [11, 0, 1] }), fr(8, { ...crouch, hip: [0, 7] }), fr(6, {})] },
        // the traversal leap, a frog's: down on its hocks, the arms back; up with the knees tucked and the webbed hands
        // before it; falling, arms up and the long feet reaching down. Landing: knuckles down, then up
        jump: { frames: [fr(6, { ...crouch, hip: [-1, 5.4], lean: 52, an: [-30, 40], af: [-20, 40] }), fr(6, { ...fly, hip: [0, 15], lean: 34, jaw: 10, claw: 0, an: [96, 10], af: [80, 16], fn: [4, 8, 50], ff: [-3, 6, 70], drip: 0.4 }),
          fr(6, { ...fly, hip: [0, 12.5], lean: 22, curl: 8, jaw: 8, claw: 0, an: [140, -20], af: [120, -10], fn: [5, 1, -12], ff: [-4, 3, 12], drip: 0.6 })] },
        land: { frames: [fr(4, { ...crouch, hip: [1, 5], lean: 60, anT: [14, 0, 1], afT: [11, 0, 1] }), fr(6, { ...crouch, hip: [0, 8], lean: 46 })] },
        // the spring-rake, the river imp's own: it gathers itself into a low coil, knees up, arms tucked to its chest, eyes on
        // him (the tell, held), then uncoils upward and the long arm rakes up from the ground in one smear; it hangs at the
        // top of the blow at full stretch before it drops back on to its knuckles. The ticks are the old ones.
        attack: { hit: [2, 3], box: [4, -28, 22, 28], frames: [fr(8, { hip: [-1, 8], lean: 46, curl: 18, ha: -10, jaw: 4, an: [-6, 124], af: [2, 120], fn: [7, 0, -6], ff: [-6, 0, -8] }), fr(10, { hip: [-3, 5.2], lean: 56, curl: 24, ha: -24, jaw: 8, an: [-18, 142], af: [-8, 136], fn: [7, 0, -10], ff: [-5, 0, -12] }),
          fr(3, { hip: [3, 12], lean: 30, curl: 2, ha: -6, jaw: 30, an: [112, 12], af: [60, 40], claw: 1.4, fn: [8, 0, 16], ff: [-5, 1, 30], rake: 1 }), fr(6, { hip: [4.4, 12.8], lean: 24, curl: -4, ha: -8, jaw: 22, rake: 2, an: [136, 6], af: [50, 40], claw: 1.4, fn: [9, 0, 8], ff: [-4, 0.6, 24] }), fr(10, { hip: [2, 9], lean: 46, jaw: 6, an: [60, 30], fn: [8, 0, 0] }), fr(6, {})] },
        hurt: { frames: [fr(3, { hip: [-1.5, 10.5], lean: 14, curl: -8, ha: -24, jaw: 24, an: [80, 40], af: [60, 40] }), fr(8, { hip: [-2, 10], lean: 30, ha: -10, jaw: 10 }), fr(5, {})] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4], ha: 12, jaw: 20, anT: [20, 1], afT: [17, 1], fn: [-12, 0.5, 0], ff: [-14, 0.5, 0] }), { a: { jaw: 30, ha: -30 } }) },
      }, 1.3);
    },
    shots: { splash } },
  weirwarden: { name: 'Weir Warden', cell: [192, 176, 88, 128], base: { hip: [0, -2], lean: 4, curl: 4, anT: [-9, 12], af: [8, 100], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0, wa: -116 },
    draw: draw(river('warden',{z:1.22, wd:1.6, lk:1.1, leister:true, scales:true, fan:4}),1.25),
    anims: () => riverAnims(1.3, { H: -1.5, extra: (X, H, up) => ({
      // the leister comes back to its ear (the tell, held), then the hero's throw: over, and the spear leaves the hand
      attack: { hit: 2, from: 'tip', frames: [fr(8, up(H, { anT: undefined, ...thr(1, 1.1), lean: 0, wa: -40 })), fr(16, up(H - 0.5, { anT: undefined, ...thr(0, 1.22), wa: -14, ha: -6, jaw: 6 })),
        fr(3, up(H + 0.5, { anT: undefined, ...thr(2, 1.22), wa: -4, cast: true, jaw: 20, sm: [-150, -40] })), fr(3, up(H + 0.5, { anT: undefined, ...thr(3, 1.22), wa: undefined, jaw: 24 })), fr(14, up(H, { anT: undefined, ...thr(4, 1.22), wa: undefined, jaw: 6 })), fr(10, up(H, { anT: undefined, ...thr(5, 1.22), wa: undefined })), fr(8, up(H))] },
    }) }),
    shots: { spear, splash } },
};

export function bake() {
  const { atlas, meta } = bakeFamily(KINDS);
  // The river folk already carry hand-painted scales, gill slits and wet highlights.
  for (const kind of Object.values(meta.kinds)) kind._relief = false;
  return { atlas, meta };
}
