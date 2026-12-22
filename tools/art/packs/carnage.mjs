// node tools/bake_packs.mjs carnage
// One small resident effects sheet, plus lazy, costume-specific death sheets.
// Every drawing is rasterised on its own skeleton, including the detached half.
import { Atlas, C, Img } from '../px.mjs';
import { Frame, ik2, dir, add, ribbon, cyl } from '../rig.mjs';
import { GORE, HERO, ZOMBIE, ENV, INK } from '../palette.mjs';
import { bakeProps } from '../props.mjs';
import { costumeOf, harness } from '../foes/_recast.mjs';
import { designOf, armigerSkin } from '../foes/_armiger.mjs';
import { KNIGHTS } from '../foes/panoply/index.mjs';
import '../foes/knights.mjs';   // (the Iron Garrison's painters register their harness designs as they load)
import '../foes/ironguard.mjs';   // (and its Iron Guard's: the garrison's other seven, on an atlas of their own)
import { KINDS } from '../../../src/foes/index.js';
import { fluids, fluidOf } from '../../../src/blood.js';

const plate = {}, SKINS = {};
for (const id of KNIGHTS.keys()) plate[id] = KNIGHTS.get(id).rig;   // the knights die in the armour they fought in (panoply/)
const guards = {
  redsword: 'falchion', redspear: 'spear', redhalberd: 'axe', redshield: 'tower',
  watchman: 'bill', sergeant: 'mace', ironsword: 'kite', ironhalberd: 'hammer',
  knightcaptain: 'greatsword', blackknight: 'greataxe', skullknight: 'bone',
};
function dress(id) {
  if (plate[id]) return { id, mass: 3 };
  if (!guards[id]) return costumeOf(id);
  const heavy = id.includes('knight') || id.startsWith('iron');
  return { id, mass: heavy ? 3 : 1, face: guards[id], tail: heavy ? 28 : 19,
    metal: id === 'skullknight' ? 'ivory' : id === 'blackknight' ? 'abyss' : 'iron',
    dye: id.startsWith('iron') ? 'grey' : id === 'watchman' || id === 'blackknight' ? 'rag' : 'blood',
    crown: id === 'blackknight' ? 'horns' : heavy ? 'comet' : 'sail', shoulder: heavy ? 'cuir' : 'guard' };
}

// A torn strip, a knuckle of bone or shard, a clot, and a heavier piece.
// Metal and crystal get a sharp fracture and a light-catching edge.
function fragments(atlas, fluid, ramp) {
  const hard = ['oath', 'silver', 'oil', 'frost'].includes(fluid);
  const material = hard ? HERO.steel : fluid === 'blood' ? ZOMBIE.bone : ramp;
  return [5, 4, 3, 7].map((r, j) => {
    const frames = [];
    for (let i = 0; i <= 8; i++) {
      const v = dir(i * 45 + 90), n = [v[1], -v[0]], at = (x,y) => add(add([12,12], v, x), n, y);
      const im = new Img(24,24), strip = (a,b,w,h,pal) => ribbon(im,[at(...a),at(...b)],[w,h],cyl(pal),{ flat:hard });
      if (j === 1 || j === 3) strip([-r-1,1],[r+1,-1],3,2,material);
      if (j === 0 && !hard) {
        ribbon(im,[at(-6,2),at(-3,-2),at(2,1),at(5,-2)],[1.5,4,3,2],cyl(ramp));
      } else {
        strip([-r + 1,0],[r - 1,0],r + 1,hard ? 1 : 3,ramp);
        if (j !== 2) strip([-r + 2,-2],[1,-3],3,2,ramp);
        if (j === 3 && !hard) {
          strip([-4,2],[-2,6],3,1,ramp);
          strip([0,2],[5,4],4,2,ramp);
        }
      }
      im.outline(INK);
      const key = fluid + '_' + j + '_' + i;
      atlas.add(key,im,{ox:12,oy:i === 8 ? im.bounds().y + im.bounds().h : 12});
      frames.push(key);
    }
    return { rest: frames.pop(), frames };
  });
}

function effects(pages) {
  const atlas = new Atlas(), chunks = {}, props = bakeProps().atlas.items;
  for (const [fluid, colors] of Object.entries(fluids)) {
    const ramp = colors.map(C);
    chunks[fluid] = fragments(atlas, fluid, ramp);
    if (fluid === 'blood') continue;
    for (const { name, img, ox, oy } of props) {
      if (!/^(burst|pool|drip|wallsplat)_/.test(name)) continue;
      const variant = Img.from(img);
      variant.d = img.d.map(c => ramp[GORE.blood.indexOf(c)] ?? c);
      atlas.add(fluid + '_' + name, variant, { ox, oy });
    }
  }
  return { name:'carnage', atlas, lazy:false, meta:{ pages, chunks } };
}

// Keys: ticks, hip height, spine angle, near and far fingertips relative to
// the neck (up positive). Wide elbows keep both hands readable in profile.
const flinch = [5,31,-12, -13,-12, 16,-7];
const clutch = [7,30,4, -4,7, 5,8];
const fold = [
  [5,27,17, -7,5, 7,4], [5,21,29, -10,-2, 11,2], [4,15,48, 2,-10, 16,-6],
  [3,10,68, 12,-9, 17,-6], [3,6,87, 14,-2, 16,1], [4,8,80, 11,-4, 16,3],
  [3,6,88, 15,-1, 17,2],
];
const topple = [
  [6,29,-15, -7,8, 10,7], [5,25,-31, -15,3, 4,9], [4,18,-52, -14,-4, 1,13],
  [4,11,-70, -13,-8, -6,10], [3,6,-86, -14,-2, -11,5], [4,8,-78, -10,-5, -12,7],
  [3,6,-88, -15,-2, -16,2],
];
const tracks = {
  // Hands meet over the gap, feel down to the collar, then try again.
  clutch: [flinch,[5,32,-5,-16,0,17,2],[6,32,-2,-12,9,12,9],clutch,
    [7,29,9,-3,2,5,3],[6,31,-4,-8,12,9,11],[6,32,-8,-3,11,4,9],clutch,
    [6,30,10,-6,3,4,6],...fold],
  // The near hand sweeps across first. The far hand overshoots as he reels back.
  sweep: [flinch,[6,30,-6,-12,8,15,-10],[7,30,7,-4,11,14,-10],
    [6,28,13,4,6,14,-6],[5,27,17,7,3,12,6],[6,29,6,-2,5,6,12],
    [8,31,-5,-7,10,2,7],[7,32,-8,-4,5,9,9],[5,31,-9,-9,3,5,3],...topple],
  // Both palms shoot up. Two uneven pats and a slow sink to the knees.
  pat: [[4,27,14,-12,-12,15,-9],[5,31,3,-17,1,17,1],[6,32,-3,-8,13,9,13],
    [5,32,-1,-3,10,4,11],[5,30,7,-4,3,6,7],[5,30,3,-8,9,4,3],
    [5,28,10,-4,4,8,11],[5,26,4,-9,11,5,4],[6,24,10,-5,6,7,9],
    [7,22,12,-4,2,4,5],[9,19,18,-6,3,6,3],...fold.slice(2)],
  waist: [[48,31,0],[5,29,0],[5,24,0],[4,19,0],[4,12,0],[3,6,0],[4,8,0],[3,5,0]],
};

// a knight on the new bones: the same keys told through his own rig, cut where the blow went through (o.cut, body.mjs), the
// wound drawn on the plane of the cut
function paintKnight(s, ramp, mode, key) {
  const [,height,lean,nx,ny,fx,fy] = key, rig = plate[s.id], k = rig.k, h = height * 34 / 31, r = Math.PI / 180, T = 17.6;
  const neck = [Math.sin(lean * r) * T, h + Math.cos(lean * r) * T], slide = Math.max(0, (25 - height) / 19), out = lean < 0 ? 1 : -1;
  const foot = (sign) => [sign * 7 * (1 - slide) + (out * 31 + sign * 1.5) * slide, slide * 0.8, out < 0 ? slide * 72 : -slide * 66];
  const legs = mode === 'waist', upper = mode === 'torso', head = mode === 'head', reach = (x, y, z) => [neck[0] + (x || 0), Math.max(2, neck[1] + (y || 0)), z];
  const p = { hip: [0, h], lean, curl: 0, loom: 0, yaw: 34, eye: 4, wn: null, shield: null, handN: 'open', handF: 'open', hn: reach(nx, ny, 10), hf: reach(fx, fy, 6), fn: foot(1), ff: foot(-1), ...(upper || head ? { air: 1 } : {}) };
  const an = head ? { frames: [{ p }] } : rig.drape({ loop: false, frames: [{ dur: 6, p }] }), F = rig.figure(an.frames[0].p, { cut: legs ? 'legs' : upper ? 'torso' : head ? 'head' : 'neck' });
  const g = F.g, u = dir(180 - lean), side = [-u[1], u[0]], wound = legs || upper ? g.hip : g.neck;
  if (!head) {
    const axis = legs ? [0,-1] : u, normal = legs ? [1,0] : side, P = q => F.P(q), at = (x,y) => P(add(add(wound,normal,x*k),axis,y*k)), w = legs || upper ? 6 : 3.4, L = F.layer(), dn = upper ? -1 : 1;
    ribbon(L,[at(-w,0),at(w,0)],[4*k,3*k],cyl(ramp));
    for (const [x,y] of [[-w+1,4],[1,6],[w-1,3]]) ribbon(L,[at(x,0),at(x,-y*dn)],[2.4,1],cyl(ramp));
    const q = at(-1,1); L.rect(Math.round(q[0]),Math.round(q[1]),3,2,ramp[4]); L.outline(INK);
    if (!upper) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) L.px(x,y,0);
    F.img.blit(L,0,0);
  }
  return {F,wound:[...wound.map(Math.round),...u.map(v=>+v.toFixed(2))]};
}
function paint(s, scale, ramp, mode, key, wind = 0) {
  if (plate[s.id]) return paintKnight(s, ramp, mode, key);
  const [,height,lean,nx,ny,fx,fy] = key, rig = plate[s.id];
  const F = new Frame(192,176,96,136), T = q => F.P(q), flat = Math.abs(lean) > 64 || height <= 8;
  const p = { lean, hn:'open', recast:{ s, wind, flat, dead:true, cast:true } };
  const hip = [Math.round((height - 31) * scale * .18), -Math.round(height * scale)];
  const u = dir(180 - lean), side = [-u[1],u[0]], spine = rig?.B.T ?? 17 * scale;
  const neck = add(hip,u,spine);
  const arm = (x,y,sign) => {
    const sh = add(add(neck,u,-3*scale),side,sign*4*scale);
    const r = ik2(sh,add(neck,[x || 0,-y || 0],scale),9.5*scale,8.5*scale,sign);
    return { sh, el:r.mid, hand:r.end };
  };
  const leg = sign => {
    const root = add(hip,[sign,0],scale), slide = Math.max(0, (25-height)/19);
    const out = lean < 0 ? 1 : -1;
    // Keep knees on the upper side of the folding legs. At rest the two
    // greaves overlap, offset just enough to show both feet.
    const toe = [hip[0]+(sign*7*(1-slide)+(out*29+sign*1.5)*slide)*scale, -(3+slide)*scale];
    const r = ik2(root,toe,15.5*scale,15*scale,slide > .35 ? out : 1);
    if (r.mid[1] > -4*scale) r.mid[1] = -4*scale;
    return {root,knee:r.mid,ankle:r.end,pitch:slide*70};
  };
  const g = {hip,neck,mdl:add(hip,u,spine/2),u1:u,u2:u,f1:side,f2:side,
    armN:arm(nx,ny,-1), armF:arm(fx,fy,1), legN:leg(1), legF:leg(-1)};
  g.shN=g.armN.sh; g.shF=g.armF.sh;
  // a kind in the armiger's harness (tools/art/foes/_armiger.mjs) is cut down in that harness, at his own size
  const D = rig ? null : designOf(s.id);
  if (D) { g.bt = spine; p.eye = 4; }
  const skin = rig ? rig.parts(F,g,p,T) : D ? (SKINS[s.id] ||= armigerSkin(D))(F,g,p,T,{ R:{ k:scale, Z:scale, cfg:{ neck:0.6, helm:null } } }) : harness(F,g,p,T);
  const part = skin.part, upper = mode === 'torso', head = mode === 'head', legs = mode === 'waist';
  const wound = legs || upper ? hip : neck;
  if (!head && !legs) {
    if (!upper) skin.back();
    part(L => skin.arm(L,g.armF,true));
  }
  if (!upper && !head) {
    part(L => skin.leg(L,g.legF,true));
    part(L => skin.leg(L,g.legN,false));
  }
  if (!head) part(L => {
    skin.chest(L);
    const [x,y] = T(hip);
    // Divide the costume at the belt too. Preserve the skirt on the legs.
    if (legs) L.d.fill(0,0,y*L.w);
    if (upper) {
      const b = L.bounds();
      for (let j=b.y;j<b.y+b.h;j++) for (let i=b.x;i<b.x+b.w;i++) {
        if ((i-x)*u[0]+(j-y)*u[1]<0 || j>y+10*scale) L.px(i,j,0);
      }
    }
  });
  if (!head && !legs) part(L => skin.arm(L,g.armN,false));
  if (upper || head) part(L => {
    const q = T(add(neck,u,upper && flat ? 6 : 0));
    if (!flat && ['comet','sail'].includes(s.crown)) {
      L.rect(Math.round(q[0])-3,Math.round(q[1])-17,4,7,HERO.gold[2]);
    }
    (skin.headNow || skin.head)(L,q);
    if (s.id === 'blackknight') {
      for (let i=0;i<L.d.length;i++) {
        const j=ENV.gold.indexOf(L.d[i]);
        if (j>=0) L.d[i]=HERO.steel[Math.min(j,4)];
      }
    }
  });
  if (!upper && !legs && !head && !flat) {
    // Fingers splay above the gorget on the reach, then curl over the rim.
    const glove = s.role === 'bones' ? [...ZOMBIE.bone,ZOMBIE.bone[3]]
      : s.role === 'corpse' ? ZOMBIE.flesh : s.role === 'spirit' ? ZOMBIE.fleshB : s.role ? HERO.skin : HERO.steel;
    for (const [arm,sign] of [[g.armN,1],[g.armF,-1]]) {
      if (arm.hand[1] > neck[1]+1) continue;
      const [x,y] = T(arm.hand).map(Math.round);
      const curl = arm.hand[1] > neck[1]-5 ? 2 : 0;
      part(L => {
        L.rect(x-2,y-2,5,4,glove[2]);
        for (let i=0;i<3;i++) {
          const a = x+(2*i-2)*sign, b = y-4-(i===1 ? 1 : 0)+curl;
          L.line(a,y-1,a+sign,b,glove[i===1 ? 4 : 3]);
          L.px(a+2*sign,b+curl/2,glove[2]);
        }
      });
    }
  }
  if (!head) {
    // A wet cut plane and dangling strands. It follows the spine as it tips.
    const axis = legs ? [0,-1] : u, normal = legs ? [1,0] : side;
    const at = (x,y) => add(add(T(wound),normal,x*scale),axis,y*scale);
    const w = legs || upper ? 6 : 3;
    part(L => {
      ribbon(L,[at(-w,0),at(w,0)],[4*scale,3*scale],cyl(ramp));
      for (const [x,h] of [[-w+1,4],[1,6],[w-1,3]]) ribbon(L,[at(x,0),at(x,-h)],[2.4,1],cyl(ramp));
      const q = at(-1,1); L.rect(Math.round(q[0]),Math.round(q[1]),3,2,ramp[4]);
    });
  }
  F.finish({selout:false});
  if (!upper && !head) F.img.d.fill(0,F.oy*F.w);
  return {F,wound:[...wound.map(Math.round),...u.map(v=>+v.toFixed(2))]};
}

function bakeKind(atlas, id, st) {
  const s = dress(id), ramp = fluids[fluidOf({kind:id,fam:st.family})].map(C);
  const scale = plate[id]?.k ?? Math.min(1.55, Math.max(.79,st.h / (s.role ? 55 : 58)));
  const out = {};
  for (const [mode,poses] of Object.entries(tracks)) {
    const an = out[mode] = {frames:[],dur:[],wounds:[]};
    poses.forEach((key,i) => {
      const {F,wound} = paint(s,scale,ramp,mode,key,Math.round(Math.sin(i)*2));
      const name = id+'_'+mode+i;
      atlas.add(name,F.img,{ox:F.ox,oy:F.oy});
      an.frames.push(name); an.dur.push(key[0]); an.wounds.push(wound);
    });
  }
  for (const mode of ['torso','head']) {
    const frames = [], tilts = mode === 'torso' ? [3,14,32,56,72,86,90] : [-24,8,35,69,90];
    for (const angle of tilts) {
      const {F} = paint(s,scale,ramp,mode,[0,31,angle,angle>50 ? -15 : -10,angle>50 ? -7 : -13,14,-9]);
      const b = F.img.bounds(), key = id+'_'+mode+angle;
      const last = angle === 90;
      atlas.add(key,F.img,{ox:b.x+(b.w>>1),oy:b.y+(last ? b.h : b.h>>1)});
      frames.push(key);
    }
    out[mode] = {rest:frames.pop(),frames};
  }
  return out;
}

export function bakePack({ filter = '' } = {}) {
  if (filter && !'carnage'.includes(filter) && !filter.startsWith('carnage_')) return [];
  const pages = {}, packs = [], defs = {...KINDS,walker:{h:44},mourner:{h:55},guard:{h:62}};
  const groups = {};
  for (const [id,st] of Object.entries(defs)) {
    const s = dress(id);
    if (!s || st.fly || st.h < 38 || id === 'knitbones' || ['spirit','forge','raptor','hell','marsh','frost'].includes(s.role) && id !== 'mourner') continue;
    const group = st.family || 'dead';
    (groups[group] ||= []).push(id);
  }
  for (const [group,ids] of Object.entries(groups)) {
    const name = 'carnage_'+group, atlas = new Atlas(1920), kinds = {};
    for (const id of ids) {
      pages[id] = name;
      if (name.includes(filter)) kinds[id] = bakeKind(atlas,id,defs[id]);
    }
    if (name.includes(filter)) packs.push({name,atlas,meta:{kinds}});
  }
  return [effects(pages),...packs];
}
