// Gallowswood. The wing is an arm with a free thumb, three long fingers and a short fifth ray.
// Keys are projected elevations (degrees above horizontal), then the vertical
// recoil of the sternum, the sweep of the ear and the curl of the hind feet.
import { FOES_BEASTS as P, FOES_DEAD as D, INK } from '../palette.mjs';
import { stamp, ribbon } from './_wild.mjs';

const pt = (q,x,y) => [q[0]+x,q[1]+y];
const mix = (a,b,t) => pt(a,(b[0]-a[0])*t,(b[1]-a[1])*t);
const stroke = (L,c,...v) => { for (let i=1;i<v.length;i++) L.line(...v[i-1],...v[i],c); };
const mask = (L,q,x,y,rows,pal,flip=false) => stamp(L,rows.join('\n'),pal,[x,y],q,flip);
const { ember:fire, tusk:ivory, feather:slate, pink, vamp:red } = P;
const TYPES = {
  vampbat: {arm:[8,12], fingers:[19,17,14], fan:34, web:P.petal, fur:P.wolf, ridge:pink, ear:9, cy:11},
  screecher:{arm:[8,11], fingers:[16,16,13], fan:37, web:P.violet, fur:slate, ridge:D.ghostV, ear:13, cy:11},
  duskbat:{arm:[6,9], fingers:[13,13,11], fan:36, web:P.batSkin, fur:P.moth, ridge:P.grub, ear:7, cy:10},
  broodmother:{arm:[15,23], fingers:[34,34,28], fan:33, web:red, fur:P.moth, ridge:P.grub, ear:17, cy:22},
  // The Ember Bat (set 3 of the beasts, 20 December 2026): soot fur, soot webs that hold a maroon heat in their lit
  // folds, the arm and finger bones running with fire, and the burning gland slung under it like a lantern.
  lanternbat:{arm:[7,10], fingers:[15,15,12], fan:35, web:[P.hound[0],P.hound[0],P.hound[1],P.hound[2],P.slag[1],P.slag[2]],
    fur:[P.hound[0],P.hound[0],P.hound[1],P.hound[2],P.hound[3],P.hound[4],P.hound[5]], ridge:P.slag, ear:6, cy:21}
};
const beat = [
  [12,53,6, 1,1,0], [44,76,32, 2,0,1], [30,59,28, 1,-1,2],
  [-10,28,1, -1,-1,2], [-49,0,-36, -2,1,1], [-31,25,-40, -1,2,0]
];
const heavy = [
  [4,45,0, 1,1,0],[26,60,16, 2,0,1],[48,76,37, 3,-1,1],[42,68,36, 2,-1,2],
  [12,42,22, 0,0,2],[-23,15,-5, -2,1,2],[-46,-2,-36, -3,2,1],[-30,14,-40, -2,2,0]
];
const attack = {
  vampbat: [[-26,62,-55,0,1,2],[-39,73,-62,1,2,2],[-45,78,-64,1,2,2],[42,77,38,2,-2,1],
    [10,48,-4,0,4,2],[5,32,-25,0,3,2]],
  screecher: [[-26,35,-32,0,0,1],[0,58,-8,1,2,1],[32,68,22,2,4,0],[44,74,24,2,5,0],
    [3,32,0,0,5,1],[-23,18,-24,-1,3,2],[4,50,-10,0,4,1],[20,49,6,0,4,1]],
  duskbat: [[-9,35,-16,0,0,0],[20,62,10,1,1,0],[39,74,28,2,2,1],[48,79,32,1,2,2],[-6,23,-23,1,3,2]],
  broodmother: [[19,56,7,1,0,0],[46,72,35,2,2,0],[56,80,46,3,3,1],[12,48,26,1,3,2],
    [-41,0,-24,-2,1,2],[-51,-6,-44,-3,-1,1],[-14,30,-28,-1,0,0]],
  // it hauls its wings up into a V and hangs there straining while the gland swells (the tell), beats down hard as the
  // drop lets go, and rides the stroke back up
  lanternbat: [[26,58,22,0,1,1],[44,72,36,-1,2,2],[54,80,46,-2,3,2],[58,84,50,-2,3,2],[-42,4,-34,3,-1,0],[-12,30,-20,1,0,1]]
};
const extra = {
  hurt: [[-49,18,-65,-2,4,0],[-12,46,-35,0,3,0],[12,56,7,1,0,1]],
  fall: [[49,84,60,0,2,0],[65,78,40,1,4,0]],
  shed: [[-16,43,-23,0,0,1],[16,53,2,1,1,0],[-4,43,-9,-1,1,0],[23,62,11,1,2,0],
    [39,71,20,-2,2,2],[-16,32,-12,0,1,1]],
  drink: [[-20,45,-57,0,3,2],[-10,57,-48,1,2,2]],
  swoop: [[-6,23,-23,1,3,2],[3,29,-17,1,3,2]],

  death: [[15,51,19,0,2,1],[38,71,32,1,3,0],[53,84,53,2,3,0]]
};

function wing(L,root,s,k,key,pose) {
  const {big,dive,reel,fall,smash}=pose;
  const [upper,fore,lead]=key, far=s>0, R=k.web, B=k.ridge;
  // Wrist leads the upstroke. On a dive the far arm foreshortens into depth,
  // the near one sweeps behind the hips. The thumb stays free of the web.
  const angle=far?(dive?0:reel?55:fall?-38:3):reel?-9:0;
  const proj = fall ? 0.71 : far ? 0.94 : 1;
  const bone=(q,a,r)=>pt(q,s*proj*r*Math.cos(a*Math.PI/180),-r*Math.sin(a*Math.PI/180));
  const S=pt(root,s*(big?9:4),big?-3:-1);
  if(dive&&far){
    // The far elbow disappears behind the throat. Only the recessed,
    // backswept outer hand shows over the near shoulder.
    const w=pt(root,-8,-8), t=pt(root,-21,-6);
    L.poly([S,pt(root,-5,1),pt(root,-14,-3),pt(root,-16,-5),t,w],R[2]);
    stroke(L,B[2],pt(root,0,-2),w,t);
    stroke(L,R[3],w,pt(root,-14,-3));
    return;
  }
  const E=bone(S,upper+angle,k.arm[0]), W=bone(E,fore+angle*.5,k.arm[1]);
  const hip=pt(root,s*(big?7:3),big?15:7);
  const digits=k.fingers.map((length,i)=>{
    const a=lead+angle*.42-i*k.fan*(fall ? 0.56 : dive ? 0.66 : 1);
    const knuckle=bone(W,a+9,length*.54);
    return [knuckle,bone(knuckle,a-11,length*.46)];
  });
  // The short fifth ray carries the trailing edge away from the elbow.
  const spur=mix(hip,digits[2][1],.53);
  const tip=pt(spur,0,big?12:6);
  const edge=[...digits.map(d=>d[1]),tip,hip];
  const shade=far?0:1;
  const notch=pt(mix(tip,hip,.55),0,big?-7:-3);
  L.poly([S,E,W,hip],R[2+shade]);
  L.poly([E,W,tip,notch,hip],R[2+shade]);
  L.poly([W,mix(notch,tip,.2),tip],R[3+shade]);
  L.poly([W,mix(notch,tip,.27),mix(notch,tip,.67),mix(W,tip,.5)],R[2+shade]);
  L.poly([E,mix(W,tip,.6),notch,hip],R[2+shade]);
  if(big){
    stroke(L,R[1],hip,notch,tip);
    stroke(L,R[2],mix(E,W,.7),mix(notch,W,.4),notch);
    L.poly([mix(E,W,.9),mix(W,notch,.66),mix(E,notch,.64)],R[3+shade]);
  }
  // Concave trailing bays. Folds run from the carpus to the scallops, with
  // the high rib casting a hard shadow onto the neighbouring panel.
  for(let i=0;i<3;i++){
    const a=edge[i],b=edge[i+1],mid=mix(a,b,.5),pin=i===2?E:W;
    const c=mix(mid,pin,i===2 ? 0.39 : 0.38);
    const left=mix(mix(a,c,.55),pin,.048),right=mix(mix(b,c,.55),pin,.048);
    const m=2+shade+(i===1?1:0);
    L.poly([W,digits[i][0],a,left,c,right,b],R[m]);
    L.poly([W,mix(a,c,.22),left,c,mix(c,W,.4)],R[m-1]);
    L.poly([W,mix(b,c,.24),mix(b,c,.64),mix(c,W,.27)],R[m+1]);
    if(big) {
      L.poly([mix(W,b,.12),mix(b,c,.34),mix(b,c,.46),mix(W,c,.64)],R[m]);
      stroke(L,R[1],mix(a,left,.16),left,c,right,b);
      stroke(L,R[m-1],mix(W,c,.4),mix(c,W,.1));
    }
  }
  stroke(L,B[2+shade],W,mix(tip,W,.4),tip);
  for(const [j,t] of digits){
    stroke(L,R[1],pt(W,0,1),pt(j,0,1),t);
    stroke(L,B[2+shade],W,j,t);
    if(big)stroke(L,B[3+shade],W,mix(W,j,.74));
  }
  const path=[S,E,W,digits[0][0],digits[0][1]];
  ribbon(L,path,big?[7,5,4,2,1]:[3.6,2.7,2.4,1.6,.7],u=>B[Math.abs(u)>.68?1:2+shade]);
  stroke(L,B[3+shade],pt(S,0,-1),pt(E,0,big?-2:-1),pt(W,0,-1),digits[0][0]);
  stroke(L,far?B[3]:B[5],mix(E,W,.45),W);
  mask(L,W,1,big?6:3,big?['...wwu','..wu..','.wu...','.u2...','u32...','4421..','321...']:
    ['.wu','u2.','42.','21.'],{...B,w:ivory[far?2:3],u:ivory[1]},s<0);
  if(smash){
    for(const [j,t] of digits.slice(0,2)){
      const h=pt(t,-s*4,-12);
      L.poly([h,pt(j,0,-1),t],R[3]); stroke(L,B[4],h,pt(t,0,-4));
    }
  }
}

// Stereo pinnae with a turned outer lip, recessed concha and a hooked tragus.
function pinna(L,q,s,k,sweep,pose){
  const {big,cry,dive}=pose, r=k.ear, f=s>0, w=big?5:cry?3.25:2.65;
  const a=pt(q,s*(big?6:3),big?-4:-2);
  const dx=(dive?-1:s)*Math.min(r*.91,r*(cry ? 0.26 : big ? 0.51 : 0.38)+sweep+(f?0:1));
  const dy=-Math.sqrt(r*r-dx*dx);
  const at=(t,v)=>pt(a,dx*t+s*w*v,dy*t);
  const c=k.fur;
  L.poly([at(0,-1),at(.6,-.7),at(1,.48),at(.56,1.35),at(.2,1),at(-.2,.2)],c[2]);
  L.poly([at(.06,-.45),at(.87,.13),at(.48,.63),at(.23,.58)],k.web[4]);
  stroke(L,c[f?4:6],at(.09,-.9),at(.6,-.7),at(1,.48));
  stroke(L,cry?D.ghostV[4]:pink[4],at(.24,-.18),at(.67,.04));
  if(big)stroke(L,c[4],at(.05,.6),at(.38,.59),at(.23,.17));
}

const faces={
  vampbat:['..65..65....','.65456543...','35434435432.','24k22322k32.','12keg2kegk3.','234kk4bkk56.','.1356pbb4kk.','..24wkkkw2..'],
  screecher:['....6.5....','..565643...','.45334543..','23kk24kk32.','12egk3egk2.','234k5b4k43.','.135pbp32..','..2wkkkw2..'],
  duskbat:['...55.....','..654543..','.44222332.','12keg2keg.','234k4bp32.','.134pbbk..','..2wkkw2..'],
  lanternbat:['.4....4..','454..454.','3544543..','24kk3kk42','13eg2egp3','.234bpp2.','..2wkkw..'],
  broodmother:[
    '....66....65.........','...6556..654.5.......','..6544656544543......',
    '.5443445543345432....','343223335323222343...','232kkk23432kkk2332...',
    '23keeegk3kgeeek342...','134kkk45b54kkk4432...','2355445pppb454543....',
    '.23465pbkkbpp6432....','..135wwkbbkkww32.....','...23wkkkkkkw32......']
};
const jaws={
  vampbat:[['...2wkbkw1','....32221'],['...1wkkkw1','....wkrkw','....2bbr1','.....121'],['...kwkkkwk','....wkkkwk','....wkrkkk','....krrrbw','.....23432']],
  screecher:[['...23332'],['...wkkkw','...2kgg2','....343'],['..1wkkkw1','..1kkggk1','..2kgggg2','...2ggg2','....454']],
  duskbat:[['...232'],['..2wkkw','...1rr2'],['...wkkw','...kkk1','...2rb2','....32']],
  lanternbat:[['...232'],['..2wkkw','...1ee2'],['...wkkw','...keek','...2eg2','....32']],
  broodmother:[['....1wkrbrkkw1','.....23344332','......14332'],['....1wkkkkkkw1','....1wkrbbkkw1','.....2wrrbrw2','......344432','.......232'],['....1wkkkkkkw1','....1wkkkkkkw1','....1wkkrrkkk1','....1kkrrrbbk1','.....wrrbbbrw','.....2wrrbrw2','......344432','.......232']]
};
function head(L,q,k,id,p){
  const {big,cry,shut,hot,gape,sweep}=p;
  for(const s of [1,-1])pinna(L,q,s,k,sweep,p);
  const pal={...k.fur,k:INK,w:ivory[3],p:pink[4],b:red[4],r:red[2],
    e:shut?INK:cry?D.soul[3]:fire[3],g:shut?INK:cry?D.soul[5]:fire[5]};
  if(!p.dive)mask(L,q,big?8:id==='duskbat'||id==='lanternbat'?4:5,big?6:id==='duskbat'||id==='lanternbat'?3:4,[...faces[id],...jaws[id][gape]],pal);
  if(id==='vampbat'&&p.dive){
    mask(L,q,5,4,['.55..54......','..454654.....','..34455443...','..12223432...','..24kegk4bbk.','...35k45bppb.','....144wkkkw.','.....12wkkkw.','......1kkkr..','......2wrrbw.','.......2332..'],pal);
  }
  if(id==='duskbat'&&p.dive){
    mask(L,q,5,4,['.55..4......','..545543....','..3422343...','..13keg43bp.','..234k45pbbk','....233wkkw.','.....12kkk..','......1wrb2.','.......221..'],pal);
  }
  if(hot) {
    const x=big?5:id==='duskbat'||id==='lanternbat'?3:2;
    stroke(L,pal.e,pt(q,x-2,0),pt(q,x+4,0));
    stroke(L,pal.g,pt(q,x,-1),pt(q,x,1));
  }
}

const coat=[
  '...56..6..5...','..6545655543..','.654344543432.','54423334323432',
  '34213323212343','22124344331232','1.1243344321.1','..1323232321..',
  '...22333221...','...1213221....','....21221.....','.....211......'];
const mane=[
  '.........665.....655.........','....65..6545666.6543..54.....',
  '...654465434655554334543.....','..65434543334454332344322....',
  '.6543443232343433222334321...','544354322123232221123234321..',
  '4335432123221112132122323432.','32543212443322212343212323432',
  '25342135433233332234321222343','3432135432345443322343212.123',
  '231.244323545654433123321..12','12.233213434454343321.221...1',
  '1..232.34233434323322..12....','..12..242.2342322.1321..1....',
  '.....131.132323123..21.......','.....12..232.222.21..1.......',
  '.....1...21..12...1..........'];
function trunk(L,c,k,p){
  const {big,dive,cry,curl,shed,drop,shut}=p;
  const h=pt(c,dive?-4:big?-2:-1,big?12:dive?2:5);
  const R=k.fur;
  for(const s of [-1,1]){
    const b=pt(h,s*(big?9:4)-(dive?3:0),big?2:1);
    const t=pt(b,(dive?-3:s)*(big?2:1),big?6-curl:3-curl);
    stroke(L,R[2],h,b,pt(t,-1,0));stroke(L,R[4],pt(b,0,-1),t);
    mask(L,t,1,1,big?['.32..','4422.','u2u21','u.u.u']:['32.','u1u'],{...R,u:ivory[2]},s<0);
  }
  if(big){
    mask(L,h,11,13,[
      '...3334455555544332...','..433454434433444332..','.54344534334333443322.',
      '4433543332333233433221','3324432321322322333221','3233332212322112322221',
      '2323321232322321122211','2323212333223322122211','1232123443333432212211',
      '.22123433344333321211.','.21123323433234221211.','..112323342233321211..',
      '...1123323332322111...','....11222332222111....','.....121222221211.....',
      '......1112222111......','........121211........','..........11..........'],R);
    mask(L,c,14,8,mane,R);
    if(!drop)for(const s of [-1,1]){
      const pup=pt(h,s*6,(s>0?2:-2)+shed);
      mask(L,pup,6,6,['.kk......kk..','.k5k....k4k..','.k54k44k43k..','..k465543k...','..34322332...',
        '.k32keg2egk..','.k433k4bp32..','..2423wkw21..','..132332321..','...1123221...','.....1221....'],
        {...P.moth,k:INK,e:shut?INK:fire[3],g:shut?INK:fire[5],b:red[3],p:pink[4],w:ivory[2]},s>0);
      mask(L,pup,s>0?4:5,2,s<0?['.54...','432...','3a12..','2ba12.','12b211','.12ba1','..1211','...11.']:
        ['...34','..432','..3a2','.23b1','13ba1','1211.','.11..'],{...P.batSkin,a:red[2],b:red[3]});
    }
  }else{
    mask(L,c,dive?9:7,3,coat,R);
    if(!cry&&!dive){
      mask(L,c,5,1,['5.4...44.3','4534343432','3453434321','.24242321.','..213221..','....21....'],k.fur);
    }
    if(dive)mask(L,c,4,5,['..4455432..','.453334332.','34222223342','23332323321','..22221211.','...11111...'],k.fur);
    if(cry && p.gape)mask(L,c,4,0,p.gape===2?
      ['.233332.','23455432','34555432','23454321','.233321.','..1211..']:
      ['..232..','.23432.','.23321.','..121..'],D.soul);
  }
}

// Fold across the breast on the three anticipation keys. The exposed strip of
// warm web closes below the eyes before the arms spring out on the fourth.
function wrap(L,c,k,i){
  for(const s of [1,-1]){
    const w=pt(c,s*(8-i),-8-i),a=pt(c,-s*(1+i),7),b=pt(c,s*6,10);
    L.poly([w,pt(c,s*10,0),b,a,pt(c,s*4,-2)],k.web[2]);
    L.poly([w,pt(c,s*8,1),pt(b,-s*2,-3),a],k.web[3]);
    stroke(L,k.ridge[3],w,pt(c,s*4,0),a);
    stroke(L,k.fur[4],w,pt(c,s*9,-1),b);
    stroke(L,ivory[3],w,pt(w,-s,-2),pt(w,-2*s,-2));
  }
}

function fallen(L,c,k,big,i){
  const lift=i===0?(big?9:4):big&&i===1?3:0, r=big?2:1;
  for(const s of [1,-1]){
    const a=pt(c,r*s*5,-3*r),b=pt(c,r*s*11,-4*r-lift),t=pt(c,s*r*21,-1);
    L.poly([a,b,t,pt(c,s*r*4,-1)],k.web[2]);
    stroke(L,k.web[4],a,b,t);stroke(L,k.ridge[3],b,pt(c,s*r*9,-1));
    stroke(L,k.ridge[4],b,pt(b,1,-2));
  }
  if(big){
    mask(L,c,15,14,mane.slice(0,13),k.fur);
    mask(L,c,25,10,['..43......4..','..543..4433..','..34454433...','..23233221...','...122221....','.....11......'],slate);
  }
  if(big){
    const a=pt(c,8,-7);
    mask(L,a,14,12,['4.......54..........3','54.....544...54...34.','354...443..4543.343..','232443344454343433...',
      '.2345543454322342....','..1234343323323443...','...13222kk3332kk432..','...12433454b5454332..','....13465pbbbpp432...',
      '....1234wwkkkww32....','......12wrrrbbw1.....','.......11122211......'],{...k.fur,k:INK,p:pink[4],b:red[3],r:red[2],w:ivory[2]});
    return;
  }
  mask(L,c,6,9,['...65..5......','..65456543..4.','..4434432343..',
    '.4322334332...','3432132kkkb32.','2321344334rb21','.1232232wkkw1.','..1122111111..'],
    {...k.fur,k:INK,w:ivory[2],b:pink[3],r:red[2]});
}

function roost(L,q,k,anim,i){
  const wake=anim==='wake',f=wake?i:0,b=wake?i:i===1?1:0;
  mask(L,q,4,0,['..u...u..','..32.23..','..12321..','.2343321.','.3443332.',
    '343343332','232323232','232232232','123323221','.1223221.'],{...k.fur,u:ivory[2]});
  for(const s of [-1,1]){
    const a=pt(q,s*2,2),w=pt(q,s*(5+4*f),11-b),t=pt(q,s*(2+7*f),17-b);
    const j=pt(q,s*(3+3*f),10),d=pt(q,s*(2+3*f),15-b);
    L.poly([a,w,t,j,d,pt(q,0,11)],k.web[2]);
    L.poly([a,w,j],k.web[3]);
    stroke(L,k.ridge[4],a,w,t);
    stroke(L,k.web[0],a,j,d);
    stroke(L,k.ridge[2],w,j,pt(q,s*2,12));
  }
  mask(L,pt(q,0,11+b),4,2,['..33332..','.34pbb43.','23ek3ke32','142343241','432454234','42.232.23','3.......2'],
    {...k.fur,k:INK,b:red[3],p:pink[4],e:wake||i===3?fire[5]:INK});
}

// The Ember Bat's gland: a bead of burning oil in a cage of dark skin, slung from the belly on a short stalk. It
// swings a beat behind the body, swells white-hot through the tell, and is small and dull when its drop has gone.
const LAMP={
  0:['..kk..','.kook.','koyyok','koyYok','.koyk.','..kk..'],
  1:['..kk..','.koyk.','koyYok','kyYYyk','koyyok','.kook.','..kk..'],
  2:['..kkk..','.koyyk.','koyYYok','kyYWYyk','kyYYYyk','koyYyok','.koyok.','..kyk..'],
  3:['..kkk..','.kyyyk.','kyYWYyk','kYWWWYk','kYWWYyk','kyYYyok','.koyyk.','..kyk..','...y...'],
  spent:['.kk.','k21k','k11k','.kk.']
};
function lantern(L,c,anim,i){
  const atk=anim==='attack', lag=anim==='idle'||anim==='fly'?[0,1,1,0,-1,-1][i%6]:anim==='hurt'?(i?1:-2):anim==='fall'?(i?2:-2):0;
  const g=atk?[1,2,3,3,'spent','spent'][i]:anim==='hurt'?2:anim==='fall'?1:(i%3===1?1:0), rows=LAMP[g];
  const top=pt(c,0,8), q=pt(top,lag,2);
  stroke(L,P.hound[2],top,q);
  mask(L,q,Math.floor(rows[0].length/2),0,rows,{k:P.hound[1],o:fire[2],y:fire[3],Y:fire[4],W:fire[5],1:P.slag[1],2:P.slag[2]});
}

function paint(F,{anim,i},k){
  const id=k.id, big=id==='broodmother',cry=id==='screecher',vamp=id==='vampbat',lamp=id==='lanternbat';
  if(anim==='hang'||(anim==='wake'&&i<3))return F.part((L,T)=>roost(L,T([0,-19]),k,anim,i));
  if(anim==='wake'){
    // Pivot out of the roost under the same soffit. The feet let go first.
    F.part((L,T)=>{
      const a=T([0,-9]),b=i===3;
      for(const s of [-1,1]){
        const w=pt(a,14*s,b?-4:-6),t=pt(a,s*(b?20:26),b?4:0);
        L.poly([a,w,t,pt(w,s*2,4),pt(w,-s,10),pt(a,s*8,3),pt(a,s*4,7)],k.web[3]);
        stroke(L,k.web[1],w,pt(w,-s,10));stroke(L,k.fur[4],a,w,t);
        stroke(L,ivory[2],w,pt(w,s,-2));
      }
      mask(L,a,6,6,coat,k.fur);
      head(L,pt(a,b?3:1,b?2:0),k,id,{sweep:3,gape:1,shut:false});
    });
    return;
  }
  if(anim==='death'&&!vamp){
    F.part((L,T)=>fallen(L,T([0,0]),k,big,i));
    if(lamp)F.part((L,T)=>{const q=T([9,-3]);mask(L,q,2,2,i?['.kk..','k21k.','k112k','.kkk.']:['.ee..','eg2k.','k21ek','.kk..'],{k:P.hound[1],1:P.slag[1],2:P.slag[2],e:fire[2],g:fire[3]});});
    const fade=i-(cry||lamp?1:2);
    if(fade>0)for(let y=0;y<F.oy;y++)for(let x=0;x<F.w;x++){
      const dx=x-F.ox, dy=F.oy-y, r=big?2:1;
      if(Math.abs(dx)>r*(21-6*fade)+Math.sin(dy)*2||dy>r*(11-2.6*fade)+Math.cos(dx*.8)*1.5)F.img.px(x,y,0);
    }
    return;
  }
  const atk=anim==='attack',fall=anim==='fall',reel=anim==='hurt',dead=anim==='death';
  const dive=anim==='swoop'||(atk&&i>=4&&!cry&&!big&&!lamp),drink=anim==='drink',cloak=atk&&vamp&&i<3;
  const key=atk?attack[id][i]:dead?extra.death[Math.min(i,2)]:(extra[anim]||(big?heavy:beat))[i%((extra[anim]||(big?heavy:beat)).length)];
  const [, , ,bob,sweep,curl]=key;
  const pose={big,cry,dive,cloak,fall,reel,curl,sweep,smash:big&&atk&&i===4,
    shut:fall||reel&&i===0||dead,hot:atk&&(i===2||i===3)&&!big&&!lamp,
    gape:fall?0:reel||drink?1:atk?(i<2?i:2):dive||dead||anim==='shed'?2:0,
    shed:anim==='shed'?i:0,drop:anim==='shed'&&i>=4};
  const jolt=anim==='shed'?[0,2,-2,1,0,0][i]:reel&&i===0?-2:0;
  const c=F.P([jolt+(dive?2:0),-k.cy+bob]);
  const face=pt(c,dive?(vamp?6:3):drink?4:big?3:reel?-1:cry&&atk&&i>=4?3:1,
    dive?-1:big?-9:cry&&atk&&i>=4?-5-bob:atk&&i<4?-6:reel?-5:-4);
  if(dive&&i!==5)F.part(L=>{
    const R=k.web;
    L.poly([pt(c,-30,7),pt(c,-13,5),pt(c,-3,2),pt(c,-8,6)],R[4]);
    stroke(L,k.ridge[4],pt(c,-17,7),pt(c,-7,5),pt(c,-4,3));
    stroke(L,R[4],pt(c,-14,9),pt(c,-7,8),pt(c,-4,6));
  });
  if(!cloak)F.part(L=>{for(const s of [1,-1])wing(L,c,s,k,key,pose)});
  if(lamp)F.part(L=>lantern(L,c,anim,i),{sep:INK});
  F.part(L=>trunk(L,c,k,pose),{sep:INK,sepAll:true});
  if(cloak)F.part(L=>wrap(L,c,k,i),{sep:INK});
  F.part(L=>head(L,face,k,id,pose),{sep:INK,sepAll:true});
  if(drink)stroke(F.img,red[5],pt(face,3,4),pt(face,3,6+i));
  if(dead){
    // Bleed out in hooked shreds, shedding the outer membrane first.
    const L=F.img;
    for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if(L.a(x,y)){
      const dx=x-c[0],dy=y-c[1],edge=35-i*9+Math.sin(dy*.54)*3;
      if(Math.abs(dx)>edge||dy>10-i*3) L.px(x,y,0);
      else if(i>0&&L.get(x,y)!==INK)L.px(x,y,red[Math.abs(dx)>edge-3?5:dy<0?3:2]);
    }
    for(let s of [-1,1])for(let j=0;j<3;j++){
      const a=pt(c,s*(9+j*6+i*3),-9+j*8-i*3);
      stroke(L,red[3+j%2],a,pt(a,-s*(6-i),2),pt(a,-s*(8-i),4));
    }
  }
}

const tiny=[
 ['.5...........4.','.45.........43.','.354.4...4.432.','.2a434434343a2.','..1aa2ege2aa1..','..1.1244321.1..','......232......','.......1.......'],
 ['...54.....43...','..4343.4.4342..','.4aa2433342aa2.','3a1122ege2211a2','21...14321...12','......232......'],
 ['.....4...4.....','....4343432....','..5432ege2343..','.4aa2143212aa2.','3aa1..232..1aa2','31.....1.....12','2.............1'],
 ['.....5...4.....','...454434343...','..4322ege2232..','..3a2143212a2..','.4a1..232..1a2.','.31.........12.'],
 ['...34.....','..4232....','.4a12432..','32..14321.','.....2a21.','.....21...']
];
function cloud(F,{anim,i}){
  const dead=anim==='death',hit=anim==='hurt',rush=anim==='attack',n=dead||hit&&i===0?4:i;
  F.part((L,T)=>mask(L,T([0,dead?-4:0]),n===4?5:7,[4,3,2,2,3][n],tiny[n],
    {...slate,a:rush?fire[3]:P.violet[4],e:rush?fire[5]:fire[3],g:rush?ivory[3]:fire[4]}));
  if(rush)F.part((L,T)=>{
    const a=T([0,0]);
    stroke(L,fire[4],pt(a,1,0),pt(a,4,0));
    stroke(L,fire[5],a,pt(a,2,0));
    for(const s of [-1,1])stroke(L,red[5],pt(a,3*s,-1),pt(a,5*s,[-3,-2,0,1][i]));
  });
}

// Keep the Wing's original timeline, including the cloud's one-frame tumble.
// Its members orbit, scatter on hit and fall separately in src/foes/bats.js.
function kind(id,timing){
  const anims={};
  for(const [anim,durations] of Object.entries(timing)){
    const loop=['hang','idle','fly','swoop','drink','fall'].includes(anim)||id==='batswarm'&&(anim==='attack'||anim==='death');
    const frames=durations.map((d,i)=>[d,{anim,i}]);
    anims[anim]={loop,frames};
    if(anim==='shed'||anim==='attack'&&id!=='batswarm')anims[anim].hit=4;
  }
  return {...TYPES[id],id,anims,size:id==='broodmother'?[200,170,100,108]:id==='batswarm'?[24,24,12,12]:[108,104,54,64],
    finish:{selout:false},clip:false,draw:id==='batswarm'?cloud:paint};
}
const flight={idle:[5,5,5,5,5,5],fly:[3,3,3,3,3,3]};
export const vampbat=kind('vampbat',{...flight,attack:[6,6,4,4,10,6],drink:[5,5],hurt:[3,5],fall:[4,4],death:[4,4,5,5,5]});
export const screecher=kind('screecher',{...flight,attack:[6,6,6,4,5,5,5,8],hurt:[3,5],fall:[4,4],death:[3,30,5,5,5]});
export const broodmother=kind('broodmother',{idle:Array(8).fill(6),fly:Array(8).fill(5),attack:[8,10,6,3,4,12,8],
  shed:[4,3,3,3,10,10],hurt:[3,6,5],fall:[5,5],death:[4,5,50,6,6,6]});
export const lanternbat=kind('lanternbat',{...flight,attack:[6,6,6,4,6,8],hurt:[3,5],fall:[4,4],death:[3,30,5,5,5]});
export const duskbat=kind('duskbat',{hang:[30,14,30,10],wake:[6,4,4,5,4],...flight,swoop:[4,4],attack:[5,5,4,4,6],hurt:[3,5,4],fall:[4,4],death:[3,4,30,5,5,5]});
export const swarm=kind('batswarm',{idle:[4,3,4,3],fly:[3,2,3,2],attack:[3,2,3,2],hurt:[4,4],death:[4]});
