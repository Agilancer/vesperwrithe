// Twin Regent. Both hands are solved separately. The sun sword is nearest
// the camera, the moon sword thrusts over the far shoulder.
import { Atlas } from '../px.mjs';
import { INK } from '../palette.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { ENV } from '../palette.mjs';
import { plateRig, collapse, FG, HERO, f, add, sub, len, lerp, unit, perp, dir, snapU, clamp, fanOf, on, bayer } from './_plate.mjs';
import { forgeHelm, profile } from './_helmforge.mjs';
import { drape, CHAINS } from './_drape.mjs';

const M = FG.black, S = FG.steel, G = FG.brass, W = FG.wine, I = FG.linen;
const F = FG.frost, E = FG.ember, O = FG.oath;
// the harness a step up the black ramp (a glint of steel at its crown), so the plate holds its shape against a dark wall
const PLATE = [M[1], ...M.slice(2), S[6]];
// A sallet, its tail swept long behind the neck, a gilt circlet with three fleurons round the skull, the sight a
// slit under it lined in black, a gilt ridge down the visor to the bevor's lames.
const helm = forgeHelm({ w: 30, rows: 26, at: [13, 25], shear: .15, pal: { k:INK, b:G[2], g:G[4], G:G[5], A:G[6], w:M[1] },
  edge: profile([[4,10,18],[6,7,21],[9,5,23],[12,3,24],[14,.5,24.5],[15,0,24.2],[16,3,23.6],[18,6,24],[21,7,22.5],[24,9,19.5],[25,11,17]]),
  bulge: (y) => y < 10 ? (10 - y) / 6.5 : y > 20 ? -(y - 20) / 6 : 0,
  feat(x, y, q) {
    const cx = x + .5;
    // three fleurons standing on the circlet
    if (y >= 5 && y <= 7) for (const fx of [10.5, 15.5, 20.5]) { const d = Math.abs(cx - fx); if (d < (y - 4) * .9) return d < .6 ? 'A' : cx > fx ? 'G' : 'g'; }
    if (q.out) return null;
    // the circlet
    if (y === 8) return cx > 17 ? 'A' : cx > 6 ? 'G' : 'g';
    if (y === 9) return cx > 6 ? 'g' : 'b';
    // the tail's lower edge, in shadow
    if (y === 15 && cx < 9) return '1';
    // the sight, lined in black, the oath in it
    if (y === 12 && cx > 11) return 'k';
    if (y === 13 && cx > 11) return cx < 13 ? 'k' : cx < 15 ? 'c' : cx < 20 ? 'e' : cx < 23 ? 'E' : 'k';
    if (y === 14 && cx > 12) return cx > 21 ? '6' : 'w';
    // the visor's ridge, gilt, to the bevor
    if (y > 14 && y < 24 && Math.abs(cx - (21.6 - (y - 15) * .3)) < .7) return y < 19 ? 'G' : 'g';
    // the bevor's lames
    if ((y === 19 || y === 22) && cx > 8) return '2';
    return null;
  } });
const sab = {
  flat:{ at:[5,3], g:['..23455432.......','..234455543......','.12233455443.....','.1233234556542...','12333223445655543','01111122233344432'] },
  tip:{ at:[5,3], g:['..245543........','..2345543.......','..12345554......','...123345564....','....123344565...','......123344555.','........12333443','..........112222'] },
  heel:{ at:[5,3], g:['..2345543...4556','..2345543456543.','.12344555443....','.123344433......','12333321........','011111..........'] },
};
function pen(layer,q,u=[1,0],v=[0,1]) {
  const at = (x,y) => add(add(q,u,x),v,y);
  const fill = (color,...points) => layer.poly(points.map(a => at(...a)),color);
  const line = (color,x,y,a,b) => layer.line(...at(x,y),...at(a,b),color);
  return { at,fill,line };
}

const reach = 68;
function sword(layer,hand,u,p) {
  const moon = p.far, edge = moon ? F : S, trim = moon ? S : G;
  const gem = moon ? O : E, v = perp(u);
  const { fill,line,at } = pen(layer,hand,u,v);
  fill(M[1],[-15,0],[-10,-3],[9,-2],[9,2],[-10,3]);
  line(trim[4],-11,-1,8,-1);
  for (let i=-8;i<6;i+=4) line(trim[3],i,-2,i+2,1);
  fill(trim[5],[-15,0],[-11,-4],[-7,0],[-11,4]);
  line(gem[3],-12,0,-10,0);
  // The sun sword is a flamberge, its edges waving together down to the point, a gilt sun for a guard; the moon sword
  // a falchion, its back straight and its cold edge bellied out toward the point, a silver crescent for a guard.
  const wv = (x) => moon ? 0 : .95 * Math.sin((x - 12) / 4.6);
  const hw = (x) => moon ? 0 : 3.1 - (x - 12) / 56 * 1.5;
  const steps = []; for (let x = 12; x <= 64; x += 2) steps.push(x);
  for (const d of [-1,1]) {
    const lit = (v[1]+v[0]*.55)*d < 0;
    let edgeOut;
    if (moon) edgeOut = d < 0 ? steps.map((x) => [x, -2]) : steps.map((x) => { const t = (x - 12) / 56; return [x, 2 + 4.2 * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 1.3]; });
    else edgeOut = steps.map((x) => [x, d * hw(x) + wv(x)]);
    const tip = moon ? [reach, -2] : [reach, 0];
    fill(edge[lit ? edge.length-2 : 2], [11, 0], ...edgeOut, tip, ...steps.slice().reverse().map((x) => [x, wv(x)]));
    for (let i = 0; i < edgeOut.length - 1; i++) line(edge[lit ? edge.length-1 : 3], ...edgeOut[i], ...edgeOut[i + 1]);
    line(edge[lit ? edge.length-1 : 3], ...edgeOut[edgeOut.length - 1], ...tip);
  }
  // the fuller, and the guard: rays of a sun about the sun's gem; the moon's guard a crescent
  for (let i = 0; i < steps.length - 6; i++) line(M[2], steps[i], wv(steps[i]) + (moon ? 1 : 0), steps[i + 1], wv(steps[i + 1]) + (moon ? 1 : 0));
  if (moon) { fill(trim[3],[3,-9],[8,-6],[10,0],[8,6],[3,9],[7,4],[8,0],[7,-4]); line(trim[6],4,-8,8,-5); line(trim[5],8,-4,9,0); }
  else for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = [8 + Math.cos(a) * 3, Math.sin(a) * 3], e2 = [8 + Math.cos(a) * 8, Math.sin(a) * 8], q2 = [-Math.sin(a) * 1.4, Math.cos(a) * 1.4];
    fill(k % 2 ? trim[3] : trim[5], [c[0] + q2[0], c[1] + q2[1]], e2, [c[0] - q2[0], c[1] - q2[1]]); }
  line(moon ? O[3] : G[5],14,wv(14),30,wv(30));
  fill(trim[6],[3,0],[9,-5],[15,0],[9,5]);
  fill(gem[3],[5,0],[9,-4],[13,0],[9,4]);
  line(moon ? O[4] : G[6],8,-2,10,0);
  // A glint walks up each blade while he waits, the moon's a beat ahead of the sun's.
  if (p.sheen != null && !p.lying) {
    const s = 18 + ((p.sheen + (moon ? 0 : 2)) % 4) * 10;
    line(I[4],s,-2,s+4,2);
    line(moon ? F[5] : G[6],s+2,-2,s+6,2);
  }
  if (!p.lying && (moon ? p.cold : p.hot)) {
    const [x,y] = at(62,0);
    layer.line(x-7,y,x+7,y,moon ? O[3] : G[5]);
    layer.line(x,y-8,x,y+8,I[4]);
    layer.line(x-1,y-1,x+1,y+1,I[4]);
  }
}

// The light a blade leaves: a crescent about the fist that is full against the
// blade and thins to the point's own path at its tail. Hard bands, no dither; the sun sword burns gold, the moon sword cold.
const SUN = [G[3],G[4],G[5],G[6],I[4]], MOON = [F[1],F[2],F[3],F[4],F[5]];
function crescent(layer,fan,T,R) {
  const c=T(fan.c), { a0,a1,r0,r1 }=fan, ccw=a1<a0, tau=Math.PI*2;
  for (let y=Math.floor(c[1]-r1-1); y<=Math.ceil(c[1]+r1+1); y++) for (let x=Math.floor(c[0]-r1-1); x<=Math.ceil(c[0]+r1+1); x++) {
    const dx=x+.5-c[0], dy=y+.5-c[1], r=Math.hypot(dx,dy); if (r>r1) continue;
    let an=Math.atan2(dy,dx);
    if (ccw) { while (an>a0) an-=tau; while (an<a0-tau) an+=tau; } else { while (an<a0) an+=tau; while (an>a0+tau) an-=tau; }
    const t=(an-a0)/(a1-a0); if (t<0 || t>1) continue;
    const rin=r1-(r1-r0)*t**1.6; if (r<rin) continue;
    const d=(r-rin)/Math.max(1,r1-rin), edge=r1-r;
    let tone;
    if (edge<1.6) tone = t>.5 ? 4 : t>.22 ? 3 : 2;
    else if (t>.9) tone = d>.25 ? 4 : 3;
    else if (t>.74) tone = 3;
    else if (edge<4.2 && t>.3) tone = 2;
    else if (t>.5) tone = d>.45 ? 2 : 1;
    else if (t>.26) tone = d>.4 ? 1 : 0;
    else tone = t>.1 ? 0 : -1;
    if (tone>=0) layer.px(x,y,R[tone]);
  }
}

// The regent's crest: a sun of beaten gold behind his head, held off the sallet's tail on a gilt bracket. Its ring is
// hammered, not drawn with a compass: a little out of round, notched between the rays and broken where the bracket takes
// it, the two ends rolled back. Its rays go straight and wavy in turn, the straight ones long blades of light, the wavy
// ones flames, each lit on the side toward the moon. lag: the spring's sway; depth squashes it when the helm lies.
function plume(layer,root,lag,lift,depth=1) {
  const c=[root[0]+Math.round(lag*.4),root[1]+Math.round(lift*.3)], lt=(a)=>Math.cos(a+.75);
  const Q=1.16, GAP=2.35, at=(a,r,o=0)=>[c[0]+(Math.cos(a)*r-Math.sin(a)*o)*Q,c[1]+(Math.sin(a)*r+Math.cos(a)*o)*Q*depth];
  // the bracket: a gilt arm from the sallet's tail up into the break in the ring, a collar where it takes the ring
  const b0=at(GAP,6), b1=at(GAP,13.5);
  layer.poly([at(GAP,5,-1.6),at(GAP,14,-1.4),at(GAP,14,1.4),at(GAP,5,1.6)],G[2]);
  layer.line(Math.round(b0[0]),Math.round(b0[1]),Math.round(b1[0]),Math.round(b1[1]),G[4]);
  layer.poly([at(GAP,11,-2.4),at(GAP,13,-2.4),at(GAP,13,2.4),at(GAP,11,2.4)],G[3]);
  for(let k=0;k<12;k++) {
    const a=k*Math.PI/6+.13; if(Math.abs(((a-GAP+Math.PI*3)%(Math.PI*2))-Math.PI)<.3) continue;
    const l=lt(a), lit=l>.35, mid=l>-.3;
    if(k%2===0) {
      // a straight ray: a tapered blade of light, its lit edge a step up
      const r1=k%4?21:24, w=2.5;
      layer.poly([at(a,12,-w),at(a,r1,0),at(a,12,w)],lit?G[5]:mid?G[4]:G[3]);
      layer.poly([at(a,12,-w),at(a,r1,0),at(a,12,-.4)],lit?G[6]:mid?G[5]:G[4]);
    } else {
      // a wavy ray: a flame that weaves out from the ring and thins to a point
      const r1=19.5, n=9;
      for(let i=0;i<n;i++) {
        const t0=i/n, t1=(i+1)/n, o0=Math.sin(t0*Math.PI*2.2)*1.7*(1-t0*.4), o1=Math.sin(t1*Math.PI*2.2)*1.7*(1-t1*.4);
        const w0=2.1*(1-t0)+.5, w1=2.1*(1-t1)+.5, r0=12+(r1-12)*t0, rr=12+(r1-12)*t1;
        layer.poly([at(a,r0,o0-w0),at(a,rr,o1-w1),at(a,rr,o1+w1),at(a,r0,o0+w0)],lit?G[5]:mid?G[4]:G[3]);
        if(i<n-2) layer.poly([at(a,r0,o0-w0),at(a,rr,o1-w1),at(a,rr,o1-w1*.2),at(a,r0,o0-w0*.2)],lit?G[6]:mid?G[5]:G[4]);
      }
    }
  }
  // the ring: hammered out of round, a groove round it, notched between the rays, broken at the bracket
  for(let y=-19;y<=19;y++) for(let x=-19;x<=19;x++) {
    const yy=(y+.5)/depth/Q, xx=(x+.5)/Q, a=Math.atan2(yy,xx), r=Math.hypot(xx,yy)*(1+.04*Math.cos(2*a-.6));
    if(r<11.5||r>14.6) continue;
    const off=Math.abs(((a-GAP+Math.PI*3)%(Math.PI*2))-Math.PI);
    if(off<.24) continue;
    const ph=((a-.13)/(Math.PI/6)%1+1)%1;
    if(r>13.2 && Math.abs(ph-.5)<.07) continue;                       // a notch in the rim between two rays
    const l=lt(a);
    let t = r>13.8 ? G[2] : Math.abs(r-12.7)<.45 ? (l>.35?G[4]:G[3]) : l>.35 ? G[6] : l>-.3 ? G[5] : G[4];
    if(off<.42) t = r>12.9 ? G[3] : G[5];                              // the ends rolled back at the break
    layer.px(c[0]+x,c[1]+y,t);
  }
}

// ---- cloth with weight (tools/art/foes/_drape.mjs). The mantle, the tabard, the sun on its bracket and the chain of
// office keep their own painters; nothing of them is posed by hand any more. The mantle and the tabard each hang on a
// chain of points that the simulation carries through every clip (gravity, drag, the body in the way, root motion and
// all), and the painter's shapes ride that chain: STOOD is how each chain hangs while he stands, which is the pose the
// shapes were drawn in, so a point of a shape is found along the standing chain by its height and laid where that
// place on the chain is now, turned as the chain has turned there. Standing, nothing moves; in a lunge the mantle is
// left behind, swings past and settles, and the tabard rides the thigh that pushes it out.
const HANG = { cape: { len: 43, n: 10 }, tabard: { len: 23, n: 6 }, plume: { n: 4, seg: 3 } };
const ROOT = { cape: 'neck', tabard: 'hip' };
let STOOD = null;
function stood() {
  if (STOOD) return STOOD;
  const an = { loop: true, frames: [f(30, rig.P({}))] }; drape(an, 'stand', rig, 'twinregent', HANG);
  const p = an.frames[0].p, g = rig.solve(p), from = {};
  for (const c of Object.keys(ROOT)) from[c] = sub(CHAINS[c].anchor(g, rig), g[ROOT[c]]);
  return (STOOD = { sim: p.sim, from });
}
// where a point of a shape drawn for the standing chain goes now. o: the shape's origin in the frame (the neck, the
// hip); hold [y0, y1]: the shape is fast to the body above y0 under its origin and free below y1; bones: the links at
// which the cloth may bend (a mantle bends at every link, a stiff embroidered panel swings as two boards), each run
// between them turned as one by as much as the chain has turned over it
function ride(c, o, g, p, { hold, bones, most = 1.1 } = {}) {
  const S = stood(), ref = S.sim[c], now = (p.sim && p.sim[c]) || ref, v0 = S.from[c], v1 = sub(CHAINS[c].anchor(g, rig), g[ROOT[c]]), n = ref.length;
  const A0 = ref.map((d) => [o[0] + v0[0] + d[0], o[1] + v0[1] + d[1]]), N1 = now.map((d) => [o[0] + v1[0] + d[0], o[1] + v1[1] + d[1]]);
  const plumb = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]), cut = bones || A0.map((_, i) => i), ds = new Array(n - 1);
  for (let b = 0; b + 1 < cut.length; b++) { let d = plumb(N1[cut[b]], N1[cut[b + 1]]) - plumb(A0[cut[b]], A0[cut[b + 1]]); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; for (let i = cut[b]; i < cut[b + 1]; i++) ds[i] = clamp(d, -most, most); }
  const dn = ds.map((d, i) => (i ? (ds[i - 1] + d) / 2 : 0)); dn.push(ds[n - 2]);
  // the chain as the shape follows it: the standing chain's own links, each turned by its run
  const A1 = [N1[0]]; for (let i = 0; i + 1 < n; i++) { const d = sub(A0[i + 1], A0[i]), cs = Math.cos(ds[i]), sn = Math.sin(ds[i]); A1.push([A1[i][0] + d[0] * cs + d[1] * sn, A1[i][1] - d[0] * sn + d[1] * cs]); }
  const ys = A0.map((q) => q[1]); for (let i = 1; i < n; i++) ys[i] = Math.max(ys[i], ys[i - 1] + 0.5);
  return (q) => {
    let i = 0; while (i < n - 2 && q[1] > ys[i + 1]) i++;
    const t = clamp((q[1] - ys[i]) / (ys[i + 1] - ys[i])), a = lerp(dn[i], dn[i + 1], t), cs = Math.cos(a), sn = Math.sin(a);
    const dx = q[0] - lerp(A0[i][0], A0[i + 1][0], t), dy = q[1] - lerp(ys[i], ys[i + 1], t);
    const r = [lerp(A1[i][0], A1[i + 1][0], t) + dx * cs + dy * sn, lerp(A1[i][1], A1[i + 1][1], t) - dx * sn + dy * cs];
    if (!hold) return r; const w = clamp((q[1] - o[1] - hold[0]) / (hold[1] - hold[0])); return [lerp(q[0], r[0], w), lerp(q[1], r[1], w)];
  };
}
// a pen whose shapes are bent by `map`: every edge is walked in short steps, so a straight fold follows the chain
function bent(layer, o, map) {
  const at = (x, y) => [o[0] + x, o[1] + y];
  const walk = (pts, shut) => { const out = [], m = pts.length - (shut ? 0 : 1);
    for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (let j = 0; j < k; j++) out.push(map([lerp(a[0], b[0], j / k), lerp(a[1], b[1], j / k)])); }
    if (!shut) out.push(map(pts[pts.length - 1])); return out; };
  const fill = (color, ...points) => layer.poly(walk(points.map((a) => at(...a)), true), color);
  const line = (color, x, y, a, b) => { const P = walk([at(x, y), at(a, b)], false); for (let i = 0; i + 1 < P.length; i++) layer.line(...P[i], ...P[i + 1], color); };
  return { fill, line, at: (x, y) => map(at(x, y)) };
}
// the air (the hops, drops and vaults the game plays `jump` and `land` over): the body is carried up and let fall by
// the game, not by the clip, so the cloth is run over the same poses lifted along a hop's own arc and each frame keeps
// what the cloth was doing there: drawn down the back on the way up, filling over the shoulders on the way down, and
// coming down after him as he lands
const raised = (p, h) => { const q = { ...p, hip: [p.hip[0], p.hip[1] + h] }; for (const k of ['fn', 'ff', 'anT', 'afT']) if (Array.isArray(p[k])) q[k] = [p[k][0], p[k][1] + h, ...p[k].slice(2)]; return q; };
function weigh(an, name, R, id, D, keep = []) {
  if (name !== 'air') return drape(an, name, R, id, D);
  const F = an.frames, jump = F.length > 2;
  // [the pose, ticks, how high it starts]; `take`: which of these each frame of the clip keeps
  const arc = jump ? [[0, 6, 0], [1, 6, 0], [1, 8, 17], [1, 6, 37], [2, 6, 44], [2, 8, 40], [2, 8, 22], [2, 4, 0]] : [[1, 8, 46], [1, 8, 24], [0, 4, 0], [1, 6, 0], [1, 4, 0]];
  const take = jump ? [0, 2, 6] : [2, 3];
  const sh = { loop: false, frames: arc.map(([i, d, h]) => f(d, raised(F[i].p, h))) }; drape(sh, name, R, id, D);
  take.forEach((j, i) => { const s = sh.frames[j].p, q = { ...F[i].p, sim: s.sim }; for (const k of keep) if (s[k] !== undefined) q[k] = s[k]; F[i].p = q; });
  return an;
}
const rig = plateRig({selout:"ramp",hardSmear:true,fine:true,
  frame:[360,275,165,222], k:2, wide:2.28, armW:1.28, chest:1.2, pauldron:1.27,
  shN:-4, shF:4, neck:2, helm, sab, M:PLATE, mail:S, trim:G, pauldronTrim:G, smearUnder:true,
  weapon:sword, wlen:reach,
  stand:{ hip:[0,58], lean:5, fn:[16,0,0], ff:[-16,0,0],
    anT:[-12,59], afT:[31,68], w:-61, wf:128 },
  sim:(an,name,R) => weigh(an,name,R,'twinregent',HANG,['chn']),
  // the chain of office: its jewel is a weight on a short chain from the collar
  swing:[{ len:9, drag:.9, anchor:(g) => [g.neck[0]+5,g.neck[1]+12], out:(d) => ({ chn:+clamp(d[0]*.3,-3,3).toFixed(1) }) }],
  // Gilt on the harness: a strap under each knee and over each ankle, a
  // rondel on the poleyn, a bracelet on each vambrace.
  leg(L,T,g,lg,far) {
    rig.limbs.leg(L,T,g,lg,far);
    const kn=T(lg.knee), an=T(lg.ankle), u=unit(kn,an), v=perp(u), l=len(sub(an,kn));
    const band=(a,c1,c2) => { for(let s=-9;s<=9;s+=.5) { on(L,add(add(kn,u,a),v,s),c1); on(L,add(add(kn,u,a+1),v,s),c2); } };
    band(11,G[far?3:5],G[far?2:3]);
    band(l-5,G[far?3:4],G[far?2:3]);
    const hi=T(lg.root), ax=unit(hi,kn), n0=perp(ax), n=n0[0]>0 ? n0 : [-n0[0],-n0[1]], c=add(kn,n,2);
    for(let y=-2;y<=2;y++) for(let x=-2;x<=2;x++) if(Math.abs(x)+Math.abs(y)<=2)
      on(L,[c[0]+x,c[1]+y],Math.abs(x)+Math.abs(y)===2 ? G[far?3:4] : x+y<0 ? G[far?4:6] : far ? G[3] : W[3]);
  },
  arm(L,T,a,g,far,o) {
    rig.limbs.arm(L,T,a,g,far,o);
    const el=T(a.el), hd=T(a.hand), u=unit(el,hd), v=perp(u), l=len(sub(hd,el));
    for(let s=-6;s<=6;s+=.5) { on(L,add(add(el,u,l*.48),v,s),G[far?4:5]); on(L,add(add(el,u,l*.48+1),v,s),G[far?2:3]); }
  },
  torso({u,v,df}) {
    const seam = u+Math.abs(v)*.65;
    if (u>7 && (Math.abs(seam-18)<.95 || Math.abs(seam-24)<.7)) return G[df<4?5:3];
  },
  back(layer,{T,g,p}) {
    if (p.heap) return;
    const N = T(g.neck), { fill,line } = bent(layer,N,ride('cape',N,g,p));
    // (drawn as it hangs while he stands, to a hand over the flags; the simulated chain carries it from there)
    const x = -47, y = 86;
    // the mantle of state: wine, falling in three folds to the calves, its edge turned back to show a lining of ermine
    // (ivory, its tails black in threes), a gilt border on the turn
    fill(W[0],[-6,-3],[-18,6],[x,y-2],[x+26,y+2],[-2,y-8],[6,9]);
    fill(W[1],[-9,3],[x+3,y-3],[x+11,y],[-3,14]);
    fill(W[2],[-4,1],[x+12,y],[x+19,y+1],[1,10]);
    fill(W[3],[-1,0],[x+20,y+1],[x+23,y+1],[3,6]);
    fill(I[3],[-16,6],[-19,13],[x+1,y-3],[x+6,y-1],[-13,15]);
    fill(I[2],[-18,11],[x+1,y-3],[x+3,y-2],[-16,14]);
    for (let i=0;i<4;i++) { const t=(i+.5)/4, tx=-17+(x+3+17)*t, ty=10+(y-2-10)*t; fill(M[1],[tx,ty],[tx+2,ty],[tx+2,ty+3],[tx,ty+3]); }
    line(G[5],-13,15,x+6,y-1); line(G[4],x+6,y-1,x+26,y+2);
  },
  skirt(layer,{T,g,p}) {
    if (p.heap) return;
    const B = T(g.hip), { fill,line } = bent(layer,B,ride('tabard',B,g,p,{ hold:[0,9],bones:[0,3,5],most:.6 }));
    // the tabard, per pale: the near half wine with a gilt sun, the far half black with a silver moon. It is narrow at
    // the belt and falls wider, in two folds a half, to a hem cut in points with a gilt edge. Fast under the faulds,
    // it hangs on its own chain below them and is pushed out by whichever thigh comes forward.
    const t = 0, h = 38;
    const hem = (x0,x1,c) => { fill(c,[x0,h-2],[x0+3,h+1],[x0+6,h-2],[x0+9,h+1],[x1,h-2],[x1,h-6],[x0,h-6]); };
    fill(M[3],[-11,-3],[-1,-1],[t-1,h-2],[t-14,h-2]);
    fill(M[2],[-11,-3],[-8,-2],[t-11,h-2],[t-14,h-2]);
    fill(M[2],[-5,-2],[-4,-2],[t-5,h-2],[t-8,h-2]);
    line(M[4],-4,0,t-4,h-4);
    fill(W[2],[-1,-1],[10,0],[t+13,h-2],[t-1,h-2]);
    fill(W[1],[2,0],[3,0],[t+4,h-2],[t+1,h-2]);
    line(W[3],4,0,t+5,h-4);
    fill(W[3],[7,0],[10,0],[t+13,h-2],[t+9,h-2]);
    hem(t-14,t-1,M[2]); hem(t-1,t+13,W[1]);
    for (let k=0;k<27;k+=3) { const x=t-14+k, up=(k/3)%2===0; line(x<t-1?G[3]:G[5],x,up?h-2:h+1,x+3,up?h+1:h-2); }
    line(G[4],10,0,t+13,h-2);
    // the sun: rays straight and wavy in turn about a gilt boss
    const sx=t+5, sy=15;
    for (let k=0;k<8;k++) { const a=k*Math.PI/4+.2, r=k%2?5.5:7.5, o=k%2?1:0; fill(k%2?G[3]:G[5],[sx+Math.cos(a-.28)*2.5,sy+Math.sin(a-.28)*2.5],[sx+Math.cos(a+.08*o)*r,sy+Math.sin(a+.08*o)*r],[sx+Math.cos(a+.28)*2.5,sy+Math.sin(a+.28)*2.5]); }
    fill(G[4],[sx-2,sy-2],[sx+2,sy-2],[sx+2,sy+2],[sx-2,sy+2]); fill(G[6],[sx-1,sy-2],[sx+2,sy-2],[sx+2,sy+1]);
    // the moon
    fill(F[4],[t-10,11],[t-6,10],[t-4,14],[t-6,19],[t-10,18],[t-7,16],[t-7,13]);
    line(F[5],t-9,11,t-6,11);
  },
  crest(layer,{head,p}) {
    // the bracket gives: the sun rides a stiff sprung stem (the plume's chain), a little behind the helm and back to it
    const a=p.sim&&p.sim.plume, b=stood().sim.plume, n=b.length-1;
    const sx=a ? Math.round(clamp((a[n][0]-b[n][0])*.5,-3,3)) : 0, sy=a ? Math.round(clamp((a[n][1]-b[n][1])*.5,-2,2)) : 0;
    plume(layer,[head.x+11+sx,head.y+10+sy],0,0);
  },
  looseCrest(layer,{at,hh,key}) {
    const x=at[0]+hh.at[0], y=at[1]+hh.at[1];
    if (key==='side') plume(layer,[x-2,y-14],-4,3,.62);
    else plume(layer,[x-2,y-15],key==='rest' ? 1 : -5,1,key==='rest' ? .68 : 1);
  },
  over(layer,{T,g,p}) {
    if (p.heap) return;
    const { fill,line }=pen(layer,T(g.neck));
    // Chain of office with alternating links; its jewel swings on it (p.chn, simulated: a weight on a short chain).
    const s=p.chn||0, j=Math.round(s);
    for(let i=-3;i<=4;i++) {
      const x=3+i*3+Math.round(s*(1-Math.abs(i-.5)/4.5)), y=18-Math.round(i*i*.45);
      line(G[i%2 ? 5 : 4],x,y,x+2,y-Math.sign(i));
    }
    fill(G[5],[j,21],[5+j,15],[10+j,21],[5+j,28]);
    fill(W[3],[2+j,21],[5+j,17],[8+j,21],[5+j,25]);
    line(G[6],4+j,19,5+j,18);
  },
  front(layer,{T,g,p}) {
    if (p.moonArc) crescent(layer,p.moonArc,T,MOON);
    if (p.sunArc) crescent(layer,p.sunArc,T,SUN);
    if (p.heap) {
      sword(layer,T([p.slide ?? 35,-8]),[1,0],{far:1,lying:1});
      // The cloak slides off the empty harness and pools behind it.
      const h=Math.round(p.hip[1]*1.6+8), m=Math.round(h*.45), { fill,line }=pen(layer,T([0,0]));
      fill(W[0],[5,-1],[3,-h+3],[-6,-h-1],[-15,-h+4],[-23,-m-1],[-35,-7],[-45,-5],[-50,-1]);
      fill(W[1],[4,-1],[2,-h+4],[-6,-h],[-14,-h+5],[-22,-m],[-34,-6],[-44,-4],[-48,-1]);
      fill(W[2],[-1,-1],[-2,-h+5],[-7,-h+2],[-13,-h+7],[-17,-m+1],[-20,-1]);
      fill(W[3],[-4,-3],[-5,-h+6],[-8,-h+4],[-11,-m-2],[-10,-3]);
      line(W[4],-7,-h+3,-5,-h+6);
      line(W[0],-21,-m,-24,-2);
      line(W[0],-33,-6,-36,-2);
      line(W[2],-26,-m+4,-30,-3);
      line(G[5],-48,-1,-25,-1);
      line(G[4],-24,-1,-12,-1);
      line(G[5],-44,-4,-48,-1);
      return;
    }
    // the near pauldron's raised neck guard: a plate standing up beside the bevor, its rolled edge gilt, rays
    // engraved down it from the edge
    const { fill,line }=pen(layer,T(g.shN));
    fill(INK,[-9,-3],[-8,-12],[-3,-15],[4,-15],[7,-11],[6,-5]);
    fill(PLATE[3],[-8,-4],[-7,-11],[-3,-14],[4,-14],[6,-11],[5,-5]);
    fill(PLATE[4],[-3,-13],[4,-13],[5,-11],[1,-9],[-4,-10]);
    fill(PLATE[2],[-8,-5],[-7,-9],[-4,-7],[5,-6],[5,-5]);
    line(G[5],-7,-12,-3,-15); line(G[6],-3,-15,4,-15); line(G[5],4,-15,7,-11);
    line(PLATE[2],-5,-12,-1,-7); line(PLATE[5],-4,-13,0,-8);
    for(const arm of [g.armF,g.armN]) {
      const hand=pen(layer,T(arm.hand));
      hand.fill(M[3],[-5,-3],[2,-4],[4,0],[2,4],[-4,3]);
      hand.line(S[5],-4,-3,1,-4);
      hand.line(G[5],-4,-2,-3,2);
      hand.line(S[4],0,-2,1,1);
      hand.line(S[4],2,-2,3,0);
    }
  }
});

const {P,solve,stepFoot} = rig;
const clip = (...frames) => ({loop:false,frames});
const key = (d,p={},o) => f(d,P(p),o);
const moonTip = p => add(solve(p).armF.hand,snapU(dir(p.wf)),reach);
// a cut's box: what was given, grown to hold its smear's bulk (the outer half of the fan, from a third of the way along
// to the blade), cut off at the floor
function fanBox(hit,...fans) {
  let [x0,y0,x1,y1]=[hit[0],hit[1],hit[0]+hit[2],hit[1]+hit[3]];
  for (const q of fans) for (let i=0;i<=24;i++) for (const k of [.55,1]) {
    const t=.33+.67*i/24, a=q.a0+(q.a1-q.a0)*t, x=q.c[0]+Math.cos(a)*q.r1*k, y=Math.min(0,q.c[1]+Math.sin(a)*q.r1*k);
    x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y);
  }
  return [Math.floor(x0),Math.floor(y0),Math.ceil(x1-x0),Math.ceil(y1-y0)];
}
function thrust(d,p) {
  const pose=P(p), [x,y]=moonTip(pose);
  pose.streak={ at:[x-4,y-6],u:[1,0],len:49 };
  return f(d,pose,{ hit:[19,Math.round(y)-6,Math.round(x)-19,13] });
}
function crossing(d,a,b,hit,sweep=1.25,r0=.3) {
  const g=solve(b), sunArc=fanOf(g.armN.hand,rig.tipOf(a),rig.tipOf(b),-1,sweep,r0), moonArc=fanOf(g.armF.hand,moonTip(a),moonTip(b),1,sweep,r0);
  return f(d,{ ...b,sunArc,moonArc },{hit:fanBox(hit,sunArc,moonArc)});
}
function clips() {
  const idle={ loop:true, frames:[
    key(14,{ tail:0,sheen:3 }),key(11,{ hy:1,anT:[-12,60],afT:[31,69],tail:2,bill:1,sheen:0 }),
    key(13,{ hy:1,anT:[-11,60],afT:[32,70],w:-59,eye:1,tail:3,bill:2,sheen:1 }),
    key(11,{ anT:[-11,59],afT:[32,69],tail:1,bill:1,sheen:2 })
  ] };
  const foot=i=>stepFoot(i,{adv:6,x0:12,lift:[4,8,4]});
  const walk={loop:true,frames:Array.from({length:8},(_,i)=>{
    const bob=[-2,0,1,0][i%4], roll=[4,3,0,-3,-4,-3,0,3][i];
    return f(8,P({ hip:[0,57+bob], lean:8, fn:foot(i),ff:foot(i+4),
      anT:[-9+roll,60+bob],afT:[32-roll,67+bob],w:-62+roll,wf:122-roll,tw:roll/5
    }),{adv:6});
  })};
  const point=clip(
    key(8,{ hip:[-2,56],lean:1,anT:[-15,60],afT:[26,62],wf:110 }),
    key(8,{ hip:[-6,51],lean:-6,anT:[-21,66],afT:[13,60],wf:93,w:-80 }),
    key(16,{ hip:[-9,49],lean:-11,anT:[-27,67],afT:[4,58],wf:90,w:-86,cold:1,eye:1 }),
    key(3,{ lean:14,hip:[2,51],afT:[34,55],wf:90,anT:[-12,59],w:-75,bill:9 }),
    thrust(5,{ hip:[8,47],lean:33,curl:5,tw:-1,afT:[54,52],wf:90,anT:[2,55],w:-65,bill:21 }),
    thrust(5,{ hip:[7,48],lean:31,tw:-1,afT:[50,52],wf:90,anT:[1,54],w:-58,bill:16 }),
    key(12,{ hip:[4,51],lean:23,afT:[39,54],wf:92,anT:[-6,55],w:-52,bill:8 }),
    key(10,{ lean:12,afT:[34,60],wf:108,anT:[-9,57] }),key(7)
  );
  const guard=P({ hip:[-4,53],lean:0,anT:[-16,58],afT:[29,84],w:-40,wf:149 });
  const wide=P({ hip:[-5,51],lean:-3,anT:[-13,71],afT:[29,85],w:-21,wf:156,hot:1,cold:1,eye:1 });
  const start=P({ hip:[1,50],lean:12,anT:[9,52],afT:[36,82],w:48,wf:126,bill:7 });
  const meet=P({ hip:[5,48],lean:24,tw:1,anT:[29,46],afT:[42,77],w:115,wf:65,bill:16 });
  const end=P({ hip:[5,50],lean:22,tw:1,anT:[30,53],afT:[37,76],w:131,wf:50,bill:11 });
  const cleave=clip(
    f(10,guard),f(18,wide),f(3,start),
    crossing(5,start,meet,[22,-88,82,70]),
    crossing(4,start,end,[26,-96,67,66],.8,.64),f(10,end),
    key(8,{ lean:15,anT:[18,55],afT:[37,70],w:78,wf:95 }),
    key(7,{ lean:9,anT:[5,61],afT:[34,67],w:42,wf:118 }),
    key(7,{ anT:[-8,64],w:-31 })
  );
  const reel=P({ hip:[-7,54],lean:-20,ht:-23,anT:[-24,65],afT:[8,79],w:-85,wf:113,eye:2 });
  const hurt=clip(f(5,reel),key(7,{ hip:[-5,51],lean:-12,anT:[-20,60],afT:[16,57],w:-58,wf:76 }),key(6,{ lean:0,w:-48,wf:101 }));
  const heap=P({ heap:1, wn:null,wf:undefined,hip:[0,10],lean:84,an:[-63,17],af:[70,11],
    fn:[-22,4,-72],ff:[-32,3,-70],floorW:[-5,8,-90] });
  const death=collapse({
    reel,stagger:P({ hip:[0,47],lean:11,anT:[-6,54],afT:[31,54],w:-51,wf:70 }),
    buckle:P({ hip:[0,30],lean:22,anT:[-3,36],afT:[34,38],w:-65,wf:67 }),
    kneel:P({ ...heap,hip:[0,22],lean:36,slide:29,floorW:[1,15,-83],helmOff:{x:12,h:73,k:'air'} }),
    sink:[{ ...heap,hip:[0,17],lean:55,slide:32 },{ ...heap,lean:70,slide:34 }],heap,
    helm:[[-16,44,'air'],[-31,15,'side'],[-49,0,'side'],[-54,6,'rest'],[-57,0,'rest']],
    wisp:[14,20],pts:[[1,-17],[41,-10]]
  });
  // The flurry: both blades raised (sun up behind, moon over the far shoulder, the sheen running on both), then four
  // cuts walking in, sun and moon in turn, the last a thrust of the moon.
  const fl0=P({ hip:[-4,54],lean:-2,anT:[-14,74],w:200,afT:[30,78],wf:150,eye:1 });
  const fl1=P({ hip:[-6,52],sq:.05,lean:-6,anT:[-16,80],w:212,afT:[26,84],wf:160,hot:1,cold:1,eye:1 });
  // (the feet: planted where they stood as the body is carried on, 4, 4 and 3 px, then the front foot steps out under
  // the thrust and the back one comes up after it)
  const c1=P({ hip:[3,52],lean:18,tw:1,anT:[24,56],w:64,afT:[30,78],wf:154,bill:8,fn:[16,0,0],ff:[-16,0,0] });
  const c2=P({ hip:[5,51],lean:22,anT:[10,58],w:96,afT:[44,62],wf:54,bill:12,fn:[12,0,0],ff:[-20,0,0] });
  const c3=P({ hip:[5,52],lean:14,tw:1,anT:[26,72],w:150,afT:[36,64],wf:70,bill:9,fn:[8,0,0],ff:[-24,0,0] });
  const c4=P({ hip:[8,48],lean:30,curl:4,tw:-1,anT:[6,58],w:120,afT:[54,54],wf:90,bill:18,fn:[18,6,20],ff:[-27,0,0] });
  const sunCut=(d,a,b,dirn,hit,adv,echo,ev)=>{ const sunArc=fanOf(solve(b).armN.hand,rig.tipOf(a),rig.tipOf(b),dirn,1.9,.3); return f(d,{ ...b,echo,sunArc },{ hit:fanBox(hit,sunArc),adv,ev }); };
  const moonCut=(d,a,b,dirn,hit,adv,ev)=>{ const moonArc=fanOf(solve(b).armF.hand,moonTip(a),moonTip(b),dirn,1.9,.3); return f(d,{ ...b,moonArc },{ hit:fanBox(hit,moonArc),adv,ev }); };
  const t4=moonTip(c4);
  const flurry=clip(
    f(8,fl0),f(14,fl1,{ ev:'tell' }),
    sunCut(4,fl1,c1,1,[20,-118,74,98],4,[150,106]),
    moonCut(4,c1,c2,1,[24,-104,76,84],4,'cut'),
    sunCut(4,c2,c3,-1,[18,-128,64,80],3,[92,122],'cut'),
    f(5,{ ...c4,streak:{ at:[t4[0]-4,t4[1]-6],u:[1,0],len:46 } },{ hit:[19,Math.round(t4[1])-6,Math.round(t4[0])-19,13],adv:5,ev:'cut' }),
    key(12,{ hip:[4,51],lean:20,afT:[40,56],wf:94,anT:[-4,56],w:-40,bill:7,fn:[16,0,0],ff:[-32,0,0] }),
    key(9,{ lean:10,anT:[-9,58],afT:[33,64],wf:112,fn:[16,0,0],ff:[-20,4,12] })
  );
  // The leap: he sinks, springs, both blades go up over the plume, and he comes down with them crossed into the flags;
  // the floor breaks both ways from where they bite.
  const crouch=P({ hip:[-4,44],sq:.12,lean:14,anT:[-18,48],afT:[22,50],w:-80,wf:100,eye:1,hot:1,cold:1,fn:[18,0,0],ff:[-18,0,0] });
  // (in the air the near knee is tucked up and the far leg trails; both blades go up over the plume)
  const apex=P({ hip:[4,84],lean:6,anT:[2,140],afT:[28,142],w:196,wf:178,fn:[16,40,40],ff:[-14,22,-20],tail:-5,lift:22 });
  const fall=P({ hip:[6,68],lean:20,anT:[20,96],afT:[40,98],w:150,wf:140,fn:[18,18,10],ff:[-10,12,-10],tail:4,lift:10 });
  const bite=P({ hip:[6,40],sq:.12,lean:34,curl:6,anT:[34,38],afT:[48,42],w:58,wf:54,bill:18,fn:[20,0,0],ff:[-16,0,0],ht:6 });
  const leap=clip(
    key(8,{ hip:[-3,52],sq:.06,lean:8,anT:[-14,54],afT:[26,58],w:-70,wf:110 }),
    f(14,crouch,{ ev:'tell' }),
    f(4,P({ hip:[2,72],sq:-.05,lean:0,anT:[-4,120],afT:[24,122],w:188,wf:168,fn:[14,26,30],ff:[-10,18,20],tail:-7,lift:10 }),{ adv:20 }),
    f(6,apex,{ adv:24 }),
    f(3,fall,{ adv:20 }),
    (()=>{ const sunArc=fanOf(solve(bite).armN.hand,rig.tipOf(fall),rig.tipOf(bite),1,1.6,.34), moonArc=fanOf(solve(bite).armF.hand,moonTip(fall),moonTip(bite),1,1.6,.34); return f(5,{ ...bite,sunArc,moonArc },{ hit:fanBox([40,-96,78,96],sunArc,moonArc),ev:'quake',pt:[88,-1] }); })(),
    f(14,{ ...bite,sq:.09 }),
    key(10,{ hip:[3,50],lean:16,anT:[16,52],afT:[38,60],w:30,wf:80,bill:8 }),
    key(8,{ lean:8,anT:[-6,58],afT:[32,66] })
  );
  return {idle,walk,thrust:point,cleave,flurry,leap,hurt,death};
}

const knight=rig.air(rig.kindOf(clips),{ tuck:.53,sq:.65 });
const tones=new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat()]);
export const twinregent={
  ...knight,
  draw(p,o) {
    const frame=knight.draw(p,o), pixels=frame.img.d;
    for(let i=0;i<pixels.length;i++) if(!tones.has(pixels[i])) pixels[i]=INK;
    return frame;
  },
};
// the floor breaking where the blades bite and running on both ways: a ridge of flags thrown up and falling back
const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
export function bake() {
  return keepTones(bakeFamily('rg',{twinregent},new Atlas(1024),{ shots:{ quake } }));
}
