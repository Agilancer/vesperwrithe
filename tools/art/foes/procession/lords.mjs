// The six court monsters. Every joint below is measured in Straker pixels from
// the moving origin at the floor. Weapons report their own contact segments.
import {studio,S,K,G,A,W,B,V,T,O,F,C,H,L,J,P,Y,M,ENV,HERO,INK,at,add,dir,angOf,ikp,along,R,sin,cos,PI,abs} from './kit.mjs';
import {FOES_DEAD as D,BOSSES_4} from '../../palette.mjs';
import {lungeFoot} from './timing.mjs';
import {joint,haft,blade,crack,lathe} from '../../bosses/_forge.mjs';
const {brass:Z,copper,rose}=M;
const bone=D.bone,ghost=D.soul,plum=BOSSES_4.velCloak,night=BOSSES_4.seerRobe, silt=BOSSES_4.wyvHide;
const two=[-1,1],end=(a,d,n)=>add(a,dir(d),n);
const stride=(f,o=0,m=1)=>{
 const j=(f.j+o)%8;
 return f.walk?[(2-Math.min(j,8-j))*f.stride*m,[0,0,0,0,0,5,9,6][j]*m]:[0,0];
};
function court(k,f){
 const s=studio(k,f),{dot,line,cut,stem,gem,ink,l,pt}=s;
 const trace=(a,c,...v)=>{let p;for(let j=0;j<v.length;j+=2){const q=at(a,v[j],v[j+1]);if(p)line(p,q,c);p=q}};
 const inlay=(q,r,n=3)=>{gem(q,n+1,Z);gem(q,n,r);dot(at(q,-1,-1),W[5])};
 const trim=(a,b,r=Z)=>{line(a,b,r[2]);line(at(a,0,-1),at(b,0,-1),r.at(-2))};
 // Recessed rivets with a shadow under the head and a small lit ledge.
 const stud=(q,r=Z)=>{
   trace(q,r[0],-1,0,0,1,1,0,0,-1);
   dot(q,r.at(-2));dot(at(q,-1,-1),r.at(-1));
 };
 // The light travels down a weapon during its anticipation and flares
 // at full draw. Keep the star inside the existing blade silhouette.
 const flash=(q,r,n)=>{
   line(at(q,-n,0),at(q,n,0),r.at(-2));
   line(at(q,0,-n-1),at(q,0,n+1),r.at(-2));
   trace(q,r.at(-1),-1,0,0,1,1,0,0,-1,-1,0);dot(q,W[5]);
 };
 const mail=(a,b,u,v,r,d=0)=>{
   stem(a,b,u,v,r,d);const j=angOf(a,b),p=along(a,b,.72);
   if(u>=5){
     const top=along(a,b,.22);
     line(end(top,j-90,u*.54),end(p,j-90,v*.58),r[1]);
     line(end(top,j-90,u*.3),end(p,j-90,v*.28),r.at(d<0?-3:-2));
     line(end(top,j+90,u*.52),end(p,j+90,v*.65),r[1]);
   }
   stem(end(p,j-90,v),end(p,j+90,v),1.5,1.5,Z,d);
 };
 // Small radial fittings, asymmetric clasp, different profiles for shin and forearm.
 const couter=(q,r,e,n=1)=>{
   cut(q,[[-10*n,1],[-6*n,-5*n],[0,-7*n],[6*n,-3*n],[7*n,2*n],[1,7*n],[-5*n,5*n]],r);
   cut(q,[[-9*n,0],[1,-4*n],[4*n,1],[0,5*n]],Z);
   gem(q,n*3,e);
   if(n>=1){stud(at(q,-6*n,0));trace(q,r[1],2*n,4*n,5*n,1,4*n,-3*n)}
 };
 const arm=(q,e,n,u,r,bend=1,d=0)=>{
   const {mid:p,end:g}=ikp(q,e,n,n*.94,bend);
   stem(q,p,u*.9,u*.76,r,d);mail(p,g,u,u*.69,r,d);
   gem(p,u*.79,Z,d);gem(g,u*.74,r,d);return g;
 };
 const skull=(q,r=bone,c=F)=>{
   cut(q,[[-7,-3],[-5,-7],[1,-9],[6,-6],[6,-1],[8,2],[6,3],[7,7],[1,8],[-3,4],[-6,4]],r);
   ink(q,[[0,-2],[6,-4],[5,0],[2,1]],INK);
   trace(q,c.at(-2),2,-1,4,-2);dot(at(q,4,-2),c.at(-1));
   trace(q,r[0],-5,1,-2,3,0,5,6,5);for(let i of [1,3,5])line(at(q,i,4),at(q,i,6),r[1]);
   trace(q,r[1],-1,-7,-2,-6,0,-4,-1,-2);trace(q,r[4],-4,1,-1,0,1,2,4,2);
   dot(at(q,6,2),INK);
 };
 const crown=(q,r=Z,e=C)=>{
   cut(q,[[-11,-9],[-5,-4],[-3,-13],[1,-6],[6,-15],[8,-6],[11,-10],[9,1],[2,3],[-8,1]],r);
   trim(at(q,-8,1),at(q,8,1),r);inlay(at(q,3,-2),e,2);
   trace(q,r.at(-1),-5,-3,-4,-6,-4,-8);stud(at(q,-4,-2),e);
 };
 // Tapered articulated fingers. Fold toward the palm in the closing beat.
 function reach(p,a,n,r,curl=0){
   const b=end(p,a,n*.28);
   stem(p,b,n*.14,n*.19,r);let tip=b;
   for(let i of [3,2,0,1]){
     const u=end(b,a+90,(i-1.5)*n*.098),b1=end(u,a+(i-1)*8+curl*21,n*(.31-.04*abs(i-1))),b2=end(b1,a+(i-1)*9+curl*65+9,n*(.23-.03*abs(i-1))),b3=end(b2,a+curl*91+23,n*.13);
     stem(u,b1,n*.066,n*.048,r);stem(b1,b2,n*.055,n*.042,r);
     stem(b2,b3,n*.047,.5,bone);if(i===1)tip=b3;
   }
   const t=end(p,a+39,n*.35);stem(p,t,n*.07,n*.063,r);stem(t,end(t,a-15,n*.22),n*.06,1.4,r);
   return tip;
 }
 const rod=(q,a,n,r,w=2,start=-7)=>haft(l,joint(pt(q),a),start,n,w,r,{bands:[start+1,6,n-4,n-1],bandR:Z,bandW:1});
 const gait=(f.walk?f.a:0);
 // Walking torso, shoulder and knee solver for the knight and the king.
 function boots(hip,n,u,r,c,sep){
   for(const sign of two){
     const far=sign<0,d=far?-1:0,[x,h]=stride(f,far?0:4);
     const [push,lift]=k.n===37||k.n===38?lungeFoot(f,sign):[0,0];
     const ax=f.walk?x+sign*3:sign*sep+push;
     const a=[ax,-u*.64-h-f.dodge*12-lift];
     const kn=ikp(at(hip,sign*3,0),a,n*.51,n*.5,-1).mid;
     stem(at(hip,sign*3,0),kn,u*.97,u*.7,r,d);
     mail(kn,a,u*.84,u*.54,r,d);
     couter(kn,r,c,u/9);
     cut(a,[[-u*.6,-u*.65],[u*.2,-u*.65],[u,.09],[u*1.8,u*.48],[u*.75,u*.62],[-u*.59,u*.6]],r,90-h*1.8,d);
     const instep=at(a,.62*u,0);
     trace(instep,r[0],-4,2,0,-2,4,0);trace(instep,r.at(-2),-2,2,1,-1,5,1);
     if(u>=8){trace(a,r[1],-4,-3,2,-2,4,0);stud(at(a,-3,-1),A)}
     trim(at(a,-u*.51,u*.4),at(a,1.35*u,u*.45),A);
   }
 }
 return Object.assign(s,{f,k,trace,stud,flash,inlay,trim,mail,couter,arm,skull,crown,reach,rod,boots,gait});
}

// The cleft mount: its mane rises in blue fire along the two halves of the neck.
function steed(s,solo){
 const {f,link,cut,stem,gem,trim,inlay,couter,trace,line,ink,hit,trail,cloth,stud,flash}=s;
 const {a,name,load:p,fire:h,bob:b,hurt,dodge}=f,rear=name==='rear',charge=name==='charge';
 const rise=rear?p:0,kick=rear?h:0,run=charge?h:0;
 const x=R(-6*p+6*h-6*hurt),y=R(-54-b*1.7+4*p+2*h+7*hurt-dodge*13-12*rise),c=[x,y];
 const neck=at(c,25,-9-17*rise+4*run),head=at(neck,22-9*rise+3*h,-20+3*b+run*17+p*4);
 const hide=K;
 // Three separate locks; their tails follow the change of gait.
 for(let i=0;i<3;i++){
   const r=at(c,-26,-7+i*3),t=R(7*sin(a-.65*i)+8*run);
   cut(r,[[0,-4],[-18,-6],[-28,3-t],[-39,19-t],[-54+4*i,23-t+6*i],[-35,26-t+5*i],[-15,10-t/2],[4,6]],i===1?T:K,90,-i*.5);
   trace(r,O[i===1?3:1],-2,0,-15,0,-30,16-t,-42,21-t+i*3);
   trace(r,i===1?T[1]:K[1],-22,12-t,-29,20-t+2*i,-35,22-t+3*i);
 }
 function legs(far){
   for(const z of two){
     const front=z>0,d=far?-1:0,[dx,lift]=stride(f,(far?4:0)+(front?2:0));
     const lean=front?rise*24+run*16+kick*18:-run*13;
     const root=at(c,z*24,-rise*16*z+4);
     const foot=[z*29+(far?-12:5)+dx+lean,-5-lift-dodge*13-(front?rise*44+kick*9:0)-run*(far?3:9)];
     // Quartering gallop, with the far hoof trailing the near across
     // the suspension key. Front toe takes the weight on beat seven.
     if(charge&&f.j>=5&&f.j<=8){
       const j=f.j-5;
       foot[0]=z*29+(far?-12:5)+(front?[5,19,16,0]:[-16,-17,-6,3])[j];
       foot[1]=-5-(front?[19,14,0,0]:[0,9,17,11])[j]-(far&&j<3?3:0);
     }
     const fet=at(foot,front?-4:-6,-9),knee=ikp(root,fet,22,20,front?1:-1).mid;
     const hock=front?along(root,knee,.6):at(along(knee,fet,.48),-10,0);
     stem(root,front?knee:hock,10,4.5,hide,d);
     if(!front)stem(root,knee,10,5,hide,d);
     const top=front?knee:hock;
     stem(top,fet,4.5,3,S,d);stem(fet,foot,3.4,3.5,hide,d);
     couter(top,K,O,.61);
     line(at(fet,-3,-2),at(fet,2,-2),K[0]);line(at(fet,-3,-1),at(fet,1,-1),Z[4]);
     cut(foot,[[-4,-3],[2,-4],[7,2],[8,4],[4,5],[-5,4]],S,90,d);
     trim(at(foot,-4,2),at(foot,5,2),Z);
     if(front){if(rear){hit(top,at(foot,6,1),7);trail(neck,57,82,18,6)}}
   }
 }
 legs(true);
 cut(c,[[-40,-2],[-36,-14],[-22,-19],[-7,-14],[13,-17],[26,-17-rise*15],[38,-6],[31,11],[14,17],[-12,19],[-31,11],[-38,13]],hide);
 cut(c,[[-40,-2],[-33,-15],[-16,-17],[-13,-3],[-20,6],[-35,3]],S);
 for(let i=0;i<5;i++)stem(at(c,-16+6*i,-4),at(c,-15+6*i,14-abs(2-i)*2),2.5,1.5,bone,-.7);
 cut(neck,[[-17,5],[-10,-19],[5,-32+13*run],[19,-32+12*run],[25,-14+11*run],[13,14],[3,22]],K);
 for(let i=0;i<5;i++){
   const q=along(at(neck,1,2),at(head,-6,-10),i*.21);
   const wick=R(3*sin(a*2-i)),sweep=run*9;
   cut(q,[[-6,4],[-20-4*b-sweep,-8+wick],[-10,-7],[-16-sweep,-16-4*b-wick],[2,-8],[9,4]],i%2?T:O,90,-.5);
   trace(q,i%2?T[1]:O[1],-11-sweep,-12-wick,-3,-5,-8,-6,1,0);
 }
 for(let i=2;i>=0;i--){
   const q=at(neck,2+i*3,-i*7);
   cut(q,[[-12,-5],[8,-7],[18,-1],[13,7],[3,11],[-10,3]],S);
   trace(q,Z[4],-10,3,4,10,13,6);
 }
 legs(false);
 // Fluted metal barding with a gap to reveal the bleached ribs.
 const front=at(neck,-2,11);
 for(const [q,d] of [[at(c,-26,-4),-1],[front,1]]){
   cut(q,[[-14,-4],[-9,-14],[2,-15],[12,-10],[15,1],[10,11],[0,22],[-13,13]],K);
   for(let i=-1;i<=1;i++)cut(at(q,0,7*i),[[-14,-5],[-1,-1],[14,-6],[11,2],[0,9],[-12,1]],i===-1?S:K);
   trace(q,Z[5],-12,7,-1,15,11,8);inlay(at(q,1,-6),O);
   for(let i of two){
     stud(at(q,9*i,-7));stud(at(q,10*i,5),S);
     trace(q,S[4],2*i,10,5*i,7,4*i,9,8*i,5);
   }
   trace(q,K[0],-8,0,0,5,8,0);trace(q,O[3],-4,1,0,3,5,0);
   trace(q,O[1],-3,5,0,12,3,5);
 }
 link(at(c,-19,-4),at(c,15,-8),O,12);
 const skirt=at(c,-18-4*b-12*run,12-6*run);
 cloth(at(c,-18,-17),at(c,14,-17),skirt,at(c,6,17),T,4);
 trim(at(skirt,0,-1),at(c,6,16),Z);
 const device=at(along(skirt,at(c,6,17),.5),0,-12);
 for(let z of two){
   trace(device,T[0],z*7,-5,z*5,0,z*2,2,0,6);trace(device,O[3],z*7,-7,z*5,-2,z*2,0,0,4);
   trace(device,Z[4],z*8,-1,z*5,3,z*2,4);
 }
 trace(device,O[4],0,-7,0,4);stud(device);
 if(solo){
   cut(c,[[-22,-19],[-23,-24],[-13,-19],[6,-18],[13,-23],[16,-17],[8,-10],[-14,-11]],H);
   trace(c,Z[5],-21,-20,-14,-16,6,-15,13,-19);
   const stir=at(c,-12+6*sin(a-.8)-10*run,10-4*run);
   trim(at(c,-11,-14),stir,H);trace(stir,Z[1],0,0,-4,6,-4,9,4,9,3,5,0,0);
   trace(stir,Z[5],0,0,-3,5,-3,8,3,8);stud(at(c,-11,-13));
 }
 cut(head,[[-12,-7],[-9,-23],[-4,-16],[1,-19],[0,-10],[12,-5],[23,10],[21,16],[12,18],[8,12],[-5,9],[-12,2]],bone);
 cut(head,[[-11,-10],[0,-14],[12,-6],[19,2],[11,7],[3,3],[-9,5]],K);
 cut(head,[[5,-10],[21,-21+6*run],[13,-5],[22,7],[14,5]],S);
 ink(head,[[-2,-4],[10,-3],[6,1],[-2,1]],INK);trace(head,O[3],0,-3,6,-2,3,0);
 trace(head,S[4],-7,-5,-1,-8,7,-7);trace(head,S[1],14,3,11,-5,15,-10);
 trace(head,bone[1],-3,5,3,5,9,9,12,9);trace(head,bone[5],12,6,14,8,17,8);
 if(p>.6)flash(at(head,4,-2),O,2);
 trace(head,INK,9,9,15,11,22,10);gem(at(head,17,7),1,K);
 for(let i=0;i<4;i++)line(at(head,12+2*i,10),at(head,12+2*i,13),K[2]);
 trim(at(head,7,-3),at(head,6,11));stud(at(head,6,7));
 link(at(head,6,12),at(c,-5,solo?-17:-25),Z,solo?19+4*b:14);
 if((solo&&!rear)||charge)hit(at(head,8,2),at(head,22,14),10);
 return c;
}
export function charger(k,f){
 const s=court({...k,elite:true},f),c=steed(s,true);
 return s.finish([c[0]-32,c[1]-18,68,37]);
}
function odran(s){
 const {f,boots,hit,trail,cut,line,trace,ink,link,couter,cloth,gem,inlay,stem,arm,sword,rod,trim,finish,mail,stud,flash}=s;
 const {second:off,load:p,fire:h,bob:b,dodge,hurt,a,atk}=f;
 const cent=off?null:steed(s,false),hip=off?[R(-4*p+6*h-hurt*6),R(-40-b+4*p+3*hurt-13*dodge)]:at(cent,-4,-21);
 const neck=at(hip,R(2+p*-7+h*9-hurt*4),-23+b),head=at(neck,4,-12);
 const whip=R(8*sin(a-.6)+9*h+5*dodge);
 const tail=at(hip,-38-b*6+(off?3:-16)-h*9,off?28-8*h-whip:-8+6*b-whip);
 cloth(at(neck,-10,-2),at(neck,4,-3),tail,at(hip,-5,off?34:10),night,5,7);
 if(off){
   line(along(tail,neck,.18),at(hip,-6,27),K[4]);
   line(along(tail,neck,.23),at(hip,-6,25),night[1]);
 }
 if(off)boots(hip,41,6.3,K,O,13);
 else{
   const kn=at(hip,17,12),toe=at(hip,7,34);
   mail(hip,kn,7,6,K);mail(kn,toe,6,3.5,S);couter(kn,S,O,.9);
   cut(toe,[[-5,-3],[4,-3],[15,3],[9,6],[-5,5]],K);
   link(at(hip,-4,1),at(toe,1,5),A,1);
 }
 const far=arm(at(neck,8,4),at(neck,23-10*p+10*h,16-7*h),14,5.3,S,1,-1);
 if(off){
   const a=116-23*h+29*p,e=end(far,a,34);
   rod(far,a,31,K,2.8);cut(e,[[-6,-4],[0,-5],[6,-2],[0,0],[7,3],[-7,4]],S,a);
   if(atk===3)hit(far,e,5);
 }
 cut(hip,[[-8,3],[-11,-13],[neck[0]-hip[0]-13,-23],[neck[0]-hip[0]+7,-26],[neck[0]-hip[0]+14,-16],[10,2],[2,6]],K);
 for(let i=0;i<3;i++)cut(at(hip,1,-i*5),[[-11,-6],[4,-2],[12,-7],[10,-1],[4,3],[-10,0]],S,90,-1);
 link(at(neck,-9,2),at(hip,8,0),O,1);
 // Beaked hounskull. The split is luminous from the visor to the hip.
 cut(head,[[-9,-1],[-7,-8],[-1,-10],[7,-8],[10,-1],[9,9],[0,13],[-8,8]],K);
 cut(head,[[-3,3],[13,0],[7,11],[4,13]],S);
 trace(head,S[2],5,6,6,9);trace(head,S[2],8,5,8,7);
 cut(head,[[-6,-8],[-24-h*9,-19+4*b+whip*.38],[-19,-11],[-27-h*12,-13+whip*.6],[-10,0],[-3,-3]],T);
 cut(head,[[-11,-11],[-19-9*h,-21+2*b+whip*.33],[-4,-12],[2,-6],[-1,-4]],O);
 trace(head,O[1],-15-6*h,-17+whip*.24,-8,-11,-4,-9);
 trim(at(head,-8,-4),at(head,9,-5));trace(head,O[3],3,-8,1,-3,5,3,3,7,5,11);
 ink(head,[[-4,-1],[10,-3],[11,1],[-2,4]],K[0]);
 trace(head,O[2],2,1,9,-1);trace(head,O[4],5,0,8,-1);
 stud(at(head,-4,0));trace(head,K[1],0,4,3,9,5,11);
 if(p>.65)flash(at(head,8,-1),O,2);
 const root=at(neck,-6,5),e=at(root,19+14*h-12*p,off?14-9*p-2*h:16+7*p+2*h);
 const hand=arm(root,e,14,5,K);
 for(let i=0;i<2;i++)cut(at(root,0,-6*i),[[-16,6],[-11,-4],[1,-8],[9,-3],[12,6],[0,10]],i?S:K);
 trace(root,K[1],-13,0,0,3,11,0);trace(root,Z[4],-13,3,-2,6,10,3);
 trace(root,S[2],-9,-9,-2,-11,4,-9,7,-5,7,-2);stud(at(root,6,-3));
 couter(at(root,-4,-4),K,O,.8);
 if(off){
   const a=atk===3?55+62*p+38*h:atk===4?115+16*p-19*h:133+74*p-82*h;
   const tip=sword(hand,a,52,4.6,S);trail(hand,49,a+(atk===3?-44:43),a,7);
   if(p>.1)flash(end(hand,a,14+31*p),O,p>.85?4:2);
   hit(hand,tip,5);
 }else{
   const a=133+9*hurt+(atk===1?28*p-77*h:atk===0?-32*p-66*h:16*p-17*h);
   const tip=end(hand,a,96);
   rod(hand,a,79,K,3,-22);
   cut(end(hand,a,15),[[-8,-10],[5,-6],[48,-3],[63,0],[45,3],[3,6],[-8,10]],S,a);
   cut(end(hand,a,70),[[-4,-5],[5,-7],[26,0],[5,7],[-4,5],[2,0]],O,a);
   trim(end(hand,a,22),tip,O);
   const etch=(u,v)=>end(end(hand,a,u),a-90,v);
   for(let z of two){
     line(etch(12,z*6),etch(47,z*2),K[2]);line(etch(11,z*5),etch(35,z*2),Z[5]);
     line(etch(73,z*5),etch(84,z),O[1]);
   }
   inlay(etch(23,0),O,2);stud(etch(74,0));
   if(p>.14)flash(etch(22+p*61,0),O,p>.8?5:2);
   if(atk===0||atk===1){hit(end(hand,a,47),tip,6);trail(hand,92,a+29,a,7)}
 }
 gem(hand,4,K);trim(at(hand,-3,-3),at(hand,2,-3));
 return off?finish([hip[0]-14,neck[1]-12,31,hip[1]-neck[1]+42]):finish([cent[0]-30,head[1]-5,65,cent[1]-head[1]+23]);
}

export function draw(k,f,prev){
 const s=court(k,f);
 switch(k.n){
 case 17:return odran(s);
 case 18:return cathedral(s);
 case 19:return procession(s);
 case 20:return throne(s);
 case 37:return bride(s);
 case 38:return diver(s);
 default:throw Error('unknown lord '+k.n);
 }
}

// Six-legged nave. The rose window and steeple fall with the first phase,
// leaving the bronze bell swinging between the shoulder bones.
function cathedral(s){
 const {f,cut,stem,gem,line,trace,trim,inlay,hit,trail,ink,dot,couter,finish,link,stud,flash}=s;
 const {a,name,atk,second:husk,load:p,fire:h,bob:b,hurt,dodge}=f;
 const crash=atk===4, bite=atk===5, rush=atk===0;
 // Hind feet pay out the first 13px of the charge. The body and the
 // remaining paws pass through suspension before the front pair catch.
 const bound=rush?[0,0,0,0,0,3,8,4,0,0,0,0,0,0][f.j]:0;
 const leap=dodge*21+bound+(crash?[0,0,0,0,7,23,14,0,0,0,0,0,0,0][f.j]:0);
 const c=[R(7*h-9*p-9*hurt),R(-58-leap+b*2+4*hurt+5*p+(crash?16*h:0))];
 const sing=atk===1||atk===2,cast=sing?Math.min(1,h+p):0;
 const head=at(c,56+9*h-10*p,-4+2*b-(bite?19*p:0)+h*(bite?24:rush?21:4)-cast*(atk===1?18:10));
 const nave=at(c,-7,-19);
 const tail=at(c,-38,-8);
 for(let i=0;i<3;i++){
   const lag=R(8*sin(a-i*.7)-12*h+9*p),q=at(tail,0,i*3);
   cut(q,[[0,-3],[-17,-9],[-26,-4],[-40,8+4*i+lag],[-56+5*i,10+4*i+lag],[-43,18+i*3+lag],[-14,2],[0,6]],i===0?A:i===1?C:K);
   trace(q,i===1?Z[4]:A[2],-8,-1,-18,-2,-34,10+i*3+lag,-43,13+i*3+lag);
 }
 function legs(far){
   const d=far?-1:0;
   for(let i=0;i<3;i++){
     const root=at(c,-33+i*34,3-i),front=i!==0;
     const [x,up]=stride(f,(i*3+(far?4:0))%8);
     let swing=(front?1:-1)*h*7,lift=up+leap;
     if(rush){
       const j=f.j;
       swing=([ [0,-13,-11, -4, 0], [0,-8, 2, 7, 0], [0,  5, 9,13, 0] ][i])[j-4]||0;
       lift=([ [0,  0, 10, 12, 0], [0,11,19, 9, 0], [0, 14,12, 0, 0] ][i])[j-4]||0;
       if(far&&j>4&&j<8)lift+=5;
     }
     const paw=[-43+i*44+x+(far?-8:5)+swing,-6-lift];
     const kn=ikp(root,at(paw,0,-10),25,23,front?1:-1).mid;
     const hock=at(along(kn,paw,.67),front?-2:-8,1);
     stem(root,kn,11,6,S,d);stem(at(root,0,-6),kn,7,3,K,d);
     for(const side of two)stem(at(kn,3*side,0),at(hock,side*2,-2),3.1,2.5,bone,d);
     couter(kn,A,C,.72);stem(hock,paw,5,4,A,d);
     cut(paw,[[-6,-6],[3,-7],[13,-1],[16,4],[10,6],[-6,4]],K,90,d);
     trace(paw,S[far?2:4],-4,-4,0,-5,7,-2);stud(at(paw,-3,0),far?K:A);
     for(let t=0;t<3;t++)cut(at(paw,2+t*4,0),[[0,-2],[3,-1],[6,6],[0,4]],bone,90,d);
     if(!far&&i===2&&(crash||rush)){hit(kn,at(paw,12,2),10);if(crash)trail(paw,17,168,78,6)}
   }
 }
 legs(true);
 cut(c,[[-49,-8],[-40,-19],[-15,-16],[27,-23],[48,-18],[58,-2],[45,15],[25,20],[-9,10],[-36,14],[-48,8]],K);
 for(let i=0;i<8;i++){
   const v=at(c,i*10-39,-14);
   cut(v,[[-5,-2],[7,-4],[8,12],[4,21],[1,28],[-3,19],[1,12]],husk?bone:A,90,i%2?-.4:0);
 }
 const spire=(q,n,high)=>{
   const roof=at(q,0,-n);
   cut(q,[[-9,0],[-10,-n],[-5,-n-5],[8,-n],[9,0]],K);
   cut(roof,[[-13,1],[-8,-4],[-6,-12],[0,-high],[8,-5],[13,1]],S);
   for(let z of two){
     line(at(roof,0,4-high),at(roof,z*5,-1),z===1?K[1]:S[5]);
     for(let j=1;j<=2;j++)trace(at(roof,0,-j*6),z===1?K[2]:S[3],z*2,0,z*(8-j*1.8),2);
   }
   trace(roof,S[4],-8,-3,-1,-3,7,-2);trace(roof,K[1],-8,-2,-2,-2,7,-1);
   trim(at(roof,-12,1),at(roof,12,1),Z);
   const tip=at(roof,0,-high);
   line(tip,at(tip,0,-7),Z[4]);line(at(tip,-3,-5),at(tip,3,-5),Z[5]);
   for(let i of [-4,3]){
     const v=at(roof,i,4);
     ink(v,[[-2,3],[0,0],[2,3],[2,12],[-2,12]],INK);
     trace(v,atk===2&&p>.5?O[4]:F[3],-1,11,-1,5,0,3,1,6,1,11);line(at(v,-2,8),at(v,2,8),Z[0]);
     trace(v,K[4],-3,9,-3,3,0,0,2,2);dot(at(v,0,6),F[5]);
   }
   trim(at(roof,-10,17),at(roof,10,17));
 };
 for(let i of two){
   const q=at(nave,i*28,1);
   if(!husk)spire(q,i<0?26:33,i<0?18:23);
   else{
     cut(q,[[-12,4],[-11,-12],[-6,-17],[0,-10],[3,-28],[8,-14],[10,-6],[17,5]],A);
     trace(q,bone[1],3,-21,2,-12,5,-9,0,-6);trace(q,bone[4],4,-18,7,-10,5,-7);
     ink(q,[[-7,-12],[-2,-6],[-6,-4]],INK);
   }
 }
 if(!husk){
   spire(nave,39,33);
   cut(nave,[[-26,0],[-23,-19],[-25,-20],[0,-41],[25,-20],[23,-12],[25,0]],A);
   cut(nave,[[-26,-16],[-25,-22],[0,-43],[27,-21],[26,-16],[0,-38]],Z);
   for(let z of two){
     trace(nave,Z[1],0,-40,z*20,-22,z*24,-20);
     trace(nave,Z[6],0,-42,z*14,-30);
     trace(nave,K[0],z*15,-7,z*15,-20,z*18,-24,z*21,-21,z*21,-7);
     trace(nave,Z[4],z*17,-9,z*17,-19,z*18,-21,z*19,-19,z*19,-9);
     for(let i=0;i<3;i++)line(at(nave,z*18,-16+3*i),at(nave,z*23,-16+3*i),K[2]);
   }
   const win=at(nave,0,-19),lit=p>.6&&atk===2||atk===2&&f.live,glass=lit?O:rose;
   if(lit)for(let i=0;i<8;i++){
     const a=i*45+f.j*4;
     cut(win,[[11,0],[16,-1],[27+(i%2)*5,0],[16,1]],O,a);
   }
   gem(win,16,K);gem(win,14,Z);gem(win,12,K);
   for(let i=0;i<8;i++) {
     const a=i*45,q=end(win,a,7),r=i%2?glass:O;
     cut(q,[[-4,0],[-1,-2],[2,-2],[4,0],[1,2],[-1,2]],r,a);
     const hot=atk===2&&(p>.2||f.live)&&i<1+8*(p+h);
     line(end(win,a,6),end(win,a,9),hot?W[5]:r[3]);
     dot(end(win,a,8),r.at(-1));stud(end(win,a+22,13),Z);
   }
   inlay(win,glass);if(atk===2)hit(win,win,3);
   if(lit)flash(win,O,5);
   if(lit)for(let i=0;i<8;i++){
     const a=i*45+f.j*4;
     line(end(win,a,4),end(win,a,13),O[4]);
   }
 }
 for(let i=-3;i<=3;i++){
   const q=at(nave,i*13+1,husk?R((p*5+2)*sin(a+i)):0);
   cut(q,[[-7,-6],[-4,-9],[6,-8],[8,1],[-1,7],[-7,5]],husk?bone:S);
   if(!husk){
     trace(q,K[2],-5,2,-4,-5,1,-7,4,-4,4,0,1,4,-4,3);
     trace(q,S[5],-4,1,-3,-4,0,-5);stud(q,Z);
   }else{
     trace(q,bone[1],-4,-4,1,-1,-1,2,2,4);trace(q,bone[4],-1,-5,2,-2,1,0);
   }
 }
 legs(false);
 // A rolling bell moves across the foreground from the chain at the shoulder.
 const pin=at(c,12,-5),aa=11*cos(a)+(atk===1?59*(h-p):0);
 const bell=end(pin,aa,32);
 link(pin,bell,Z,0);
 cut(bell,[[-8,-7],[-4,-11],[4,-11],[8,-6],[9,6],[13,11],[-14,11],[-9,6]],Z,90+aa);
 const emboss=(u,v)=>end(end(bell,aa,v),aa+90,u);
 for(let t of [-6,4]){
   line(emboss(-7,t),emboss(7,t),Z[1]);line(emboss(-7,t-1),emboss(6,t-1),Z[5]);
 }
 inlay(bell,atk===1?F:K,2);
 const clapper=end(bell,aa*1.36,13);
 trim(end(end(bell,aa,8),aa+90,10),end(end(bell,aa,8),aa-90,10));
 gem(clapper,3,atk===1?F:S);
 if(atk===1){
   hit(bell,clapper,4);
   if(p>.6||f.live)for(const d of two){
     trace(bell,F[3],d*14,-1,d*16,2,d*14,7);
     trace(bell,G[3],d*18,-3,d*21,2,d*18,9);
   }
 }
 for(const u of [-33,30]){
   let v=at(c,u,-6);
   cut(v,[[-14,2],[-11,-9],[2,-12],[13,-6],[16,3],[8,13],[0,22],[-9,11]],K);
   trace(v,Z[4],-13,1,0,15,13,2);trace(v,A[4],-10,-3,0,9,11,-3);inlay(v,husk?F:O,4);
   for(let z of two){trace(v,K[1],z*11,0,z*10,-5,z*5,-6);stud(at(v,z*9,-2));trace(v,A[4],z*7,11,0,19)}
 }
 stem(at(c,31,-8),head,17,14,K);
 for(let j=0;j<4;j++){
   const v=at(head,-15,j*5-9),bristle=R(3*sin(a-j*.88)-6*p+3*h);
   cut(v,[[-8,-6],[-22,-14+bristle],[-17,-2],[-26,-3+bristle],[-11,6],[4,6]],j<2?S:A);
   trace(v,K[1],-18,-8+bristle,-11,-3,-16,-4,-10,1,-4,3);
   trace(v,A[5],-21,-1+bristle,-12,3,-6,3);
 }
 for(let z of [-2,8]){
   const ear=at(head,z,-5),flick=R(3*sin(a+z*.2)+12*h-4*p);
   cut(ear,[[-9,1],[-21,-23+flick],[-10,-20+flick*.55],[1,-12],[6,2]],K);
   trace(ear,K[1],-16,-19+flick,-8,-10+flick*.5,-5,-4);
   trace(ear,A[4],-15,-19+flick,-10,-16+flick*.5,-4,-9);
 }
 const jaw=at(head,0,7),open=4+R((bite?13:5)*p+3*h+2*b+10*cast+(atk===3?11*(p+h):0));
 ink(jaw,[[-2,-5],[16,-2],[24,2],[18,open+1],[10,open],[0,7]],INK);
 trace(jaw,C[2],1,2,8,6,13,open,22,open+2);
 if(open>9)trace(jaw,C[5],7,5,13,open-2,21,open-1);
 cut(jaw,[[-7,0],[13,0],[30,open],[27,open+6],[12,open+7],[-8,7]],bone);
 trace(jaw,bone[2],-2,3,10,open+4,17,open+5,26,open+4);
 for(let u=0;u<5;u++)cut(at(jaw,9+4*u,open+3),[[-1,-4-u%2*3],[3,0],[0,2]],W);
 cut(head,[[-17,-5],[-6,-15],[8,-16],[17,-7],[31,-4],[34,3],[31,8],[19,6],[11,4],[7,8],[-11,9]],bone);
 trace(head,bone[2],12,-3,20,1,27,2);trace(head,bone[5],13,-4,20,-2,24,-2);
 trace(head,bone[1],6,6,10,3,15,4,26,5);trace(head,bone[1],22,-4,21,-2,23,0,22,2);
 for(let u=0;u<6;u++)cut(at(head,9+4*u,5),[[-1,-1],[4,0],[1,u===1||u===4?9:5]],bone);
 cut(head,[[-15,-8],[-4,-19],[11,-15],[19,-9],[11,-5],[1,2],[-9,7],[-16,3]],K);
 trace(head,Z[5],-12,-10,2,-12,16,-9);
 trace(head,K[2],-9,-13,-4,-16,4,-15,9,-12);stud(at(head,-8,-6));
 trace(head,S[4],-10,-3,-6,1,-5,4);trace(head,K[1],-7,-4,-4,-2,1,-5,9,-7);
 cut(head,[[0,-4],[11,-6],[5,0],[-2,0]],F);trace(head,F.at(-1),2,-2,7,-4);
 if(p>.58||h>.8)flash(at(head,5,-3),F,p>.8?4:2);
 ink(head,[[26,-5],[34,-3],[34,1],[30,1]],K[1]);
 if(bite||rush||atk===3){hit(at(head,4,4),at(head,32,5),10);trail(head,34,125,77,5)}
 return finish([c[0]-40,c[1]-(husk?27:46),head[0]-c[0]+69,Math.max(husk?48:68,head[1]-c[1]+(husk?27:46)+21)]);
}


// Six porters, one thurifer and the seventh lord. The carried lid is a
// shield on the risen king, identifiable by its double studs and ruby boss.
function procession(s){
 const {f,boots,arm,skull,crown,hit,trail,cut,ink,trace,line,rod,link,gem,stem,cloth,trim,couter,inlay,reach,finish,stud,flash}=s;
 const {a,atk,load:p,fire:h,bob:b,dodge,second,hurt,death}=f;
 const lift=R(-12*dodge+4*hurt),ram=atk===0;
 const c=[R(-7*p+10*h-6*hurt),R(-60+b*1.8+lift+(ram?10*h+4*p:0))];
 function bearer(x,i,far,leader=false){
   const profile=leader?1:(i/2-1+(far?1:0))%3;
   const r=leader?C:far?K.slice(0,5):plum;
   const stagger=ram&&f.j>=5&&f.j<=8;
   const pump=stagger?(f.j%2?2:-2):0;
   const hip=[x,-29+lift+b+pump],head=[x+R(3-4*p+7*h)+b,-54+lift+2*b+pump*.5+(profile-1)*2];
   let hand;
   for(let side of two){
     const [dx,up]=stride(f,(i+8+(side===1?0:4))%8),t=[x+dx+side*6,-4-up+lift*.5];
     // Four short running steps. Planted toes recede 11 and 10 pixels
     // against the corresponding root advances; alternate soles recover.
     if(stagger){
       const front=side===(far?-1:1);
       const j=f.j-5;
       t[0]=x+(front?[-5,1,3,6]:[-2,5,-6,-4])[j];
       t[1]=-4-(front?[0,8,7,0]:[7,0,0,8])[j];
     }
     const knee=ikp(hip,t,14.5,15,-1).mid;
     stem(hip,knee,4,3,r,far?-1:0);stem(knee,t,3.5,2.2,K);
     cut(t,[[-3,-3],[2,-3],[7,0],[9,3],[-3,3]],far?K:A,90,far?-1:0);
   }
   const neck=at(head,0,7),lag=R(3*sin(a+profile*1.8)-8*h+4*p);
   const train=at(hip,-12-2*b+lag,15+2*profile),tab=at(hip,8,20-profile*2);
   cloth(at(neck,-7,-3),at(neck,5,1),train,tab,r,4,3);
   if(!far){
     line(at(train,1,-3),at(tab,-1,-3),r[1]);line(at(train,1,-4),at(tab,-1,-4),leader?Z[5]:rose[3]);
     line(at(hip,3,0),at(tab,-4,-5),r[1]);line(at(hip,1,0),at(tab,-6,-5),r[4]);
     trace(neck,r[1],-5,3,1,8,2,13);trace(neck,r[4],-5,1,3,7,4,12);
   }
   cut(head,[[-9,4],[-8,-5],[-7+profile*4+lag*.6,-13-profile*3],[3,-11+profile],[8,-4],[8,5],[12,11],[3,8],[-10,13]],r,90,far?-1:.2);
   trace(head,r[1],-6,-4,-5,0,-8,5,-2,3,2,7);
   trace(head,far?K[3]:rose[4],-6,8,-1,5,4,8,8,8);
   ink(head,[[0,-4],[6,-4],[9,1],[4,6],[-1,3]],INK);
   trace(head,far?K[4]:Z[4],-1,2,0,-4,4,-6,7,-4);
   trace(head,K[3],3,2,5,3,8,1);stud(at(head,-4,6),far?K:Z);
   line(at(head,3,-1),at(head,6,-2),F[4]);
   trim(at(hip,-6,1),at(hip,6,1));
   if(!far)stud(at(hip,0,1));
   if(!leader){
     const q=[head[0]+[4,9,6][profile],c[1]+[4,10,6][profile]];
     const elbow=at(head,[-5,-4,2][profile],[16,15,20][profile]);
     stem(at(neck,-4,1),elbow,4,3,r);stem(elbow,q,3.2,2,far?K:profile===1?A:bone,far?-1:0);
     if(!far){stud(elbow,A);stud(along(elbow,q,.65),Z)}
     gem(q,3,Z);line(at(q,-3,1),at(q,2,3),Z[1]);
   }else{
     const t=at(neck,13-12*p+11*h,8-21*p+2*h);
     hand=arm(neck,t,11,4,r);
   }
   return hand;
 }
 if(!second){
   for(let i=-1;i<=1;i++)bearer(i*32-11,4+2*i,true);
   cut(c,[[-59,-15],[-50,-26],[36,-25],[56,-16],[50,5],[39,12],[-48,9]],H);
   cut(c,[[-60,-13],[-49,-29],[35,-28],[57,-16],[54,-13]],plum);
   trace(c,plum[2],-50,-17,-46,-24,31,-24,47,-17,-50,-17);
   trace(c,rose[4],-45,-25,17,-25,28,-24);
   for(let side of two){
     const v=at(c,side*23-6,-21);
     trace(v,plum[0],-12,2,-4,1,-1,-1,2,1,13,2);
     trace(v,Z[4],-7,0,-3,-1,0,-3,4,0,9,1);stud(v,C);
   }
   for(let j of [-10,-7,-1,2])line(at(c,-49,j),at(c,48,j),j%2?H[1]:H[4]);
   trim(at(c,-59,-13),at(c,57,-13));trim(at(c,-54,5),at(c,54,5));
   for(let i=-2;i<=2;i++){
     let q=at(c,22*i,-5);
     cut(q,[[-7,-4],[0,-8],[7,-4],[8,5],[0,9],[-8,6]],A);inlay(q,C);
     if(i<2)link(at(q,0,1),at(q,22,1),Z,4);
   }
   for(let z of [-48,-27,20,42]){
     stem(at(c,z,-25),at(c,z,-11),2.1,2.7,Z);
     stud(at(c,z,-16),Z);stud(at(c,z,-21),A);
   }
   const finial=at(c,-6,-28-R((10*p+4*h)*(atk===2?1:.5)+2*b));
   gem(at(c,-6,-28),4,Z);crown(finial,Z,C);
   if(p>.6)flash(at(finial,3,-2),C,4);
   for(let i=-1;i<=1;i++)bearer(i*33+1,4+i*2,false);
   const hand=bearer(66,1,false,true),cast=atk===1;
   const t=end(hand,cast?(-35*p+64*h):7*b,31);
   link(hand,t,Z,4);cut(t,[[-8,0],[-5,-7],[0,-9],[7,-4],[9,2],[4,9],[-5,9]],Z);
   for(let z of [-4,0,4]){
     trace(t,Z[1],z,-4,z,-2);trace(t,Z[2],z,4,z,6);trace(t,F[4],z,0,z,1);
   }
   trace(t,F[4],-5,-1,6,-1);trim(at(t,-8,3),at(t,8,3));
   for(let i=0;i<4;i++)stem(at(t,-2+2*sin(a+i)-i*h*3,-9-i*5),at(t,-6+4*cos(a+i)-(i+1)*h*3,-17-i*5-4*p),1.7,1,cast&&p>.5?F:L,-.5);
   if(cast)hit(t,t,6);
   else if(atk===2){
     const u=Math.min(1,2*(p+h)),q=at(c,12,-23);
     const e=at(q,16-12*p+22*h,-19-24*p+24*h),palm=at(e,20-10*p+10*h,3-11*p+29*h);
     ink(c,[[-10,-23],[2,-31],[28,-26],[42,-19]],INK);
     const high=at(q,0,-14*u),v=along(q,e,u),g=along(high,palm,u);
     if(u>.16)stem(q,v,9,7,J);
     if(u>.25)stem(v,g,9,6,J);
     if(u>.56)couter(v,Z,C,.75);
     const tip=reach(g,158-61*u+31*p-44*h,38,J,.44*h+1-u);
     hit(e,tip,8);trail(e,57,109,53,8);
   }else{hit(at(c,39,-18),at(c,60,2),11);hit(hand,t,6);trail(c,62,118,69,5)}
   return finish([c[0]-49,c[1]-21,99,73]);
 }
 const raised=atk===3,guard=atk===5;
 const d=R(6*p+7*h+lift+12*death),hip=[c[0],-48+d],neck=at(hip,4-8*p+7*h,-30+b),head=at(neck,5,-12);
 const train=[-49-6*b-15*h,-8+lift-12*h],hem=[8,-9+lift];
 cloth(at(neck,-17,-5),at(neck,9,3),train,hem,plum,6,7);
 for(let i of [0,1]){
   line(along(train,neck,.12+i*.04),along(hem,neck,.12+i*.04),i?rose[3]:plum[1]);
 }
 boots(hip,46,8,Z,C,16);
 const shield=arm(at(neck,11,4),at(neck,22+17*(guard?h:0)-14*p,22-10*h),19,7,A);
 cut(shield,[[-14,27],[-15,-22],[-5,-34],[7,-32],[14,-23],[12,30],[0,39]],Z);
 cut(shield,[[-11,22],[-11,-22],[-2,-29],[5,-28],[11,-21],[9,24],[0,33]],H);
 trace(shield,H[1],-6,21,-6,-19,-1,-26,7,-19,7,22,0,29,-6,21);
 for(let i of [-1,1]){
   trace(shield,Z[4],0,i*16,-8,i*6,0,0,8,i*6,0,i*16);
   stud(at(shield,0,i*13),C);
 }
 for(let i of [-18,15]){trim(at(shield,-12,i),at(shield,12,i));for(let dx of [-7,7])gem(at(shield,dx,i),2,Z)}
 inlay(shield,C,6);
 if(guard){hit(at(shield,7,-21),at(shield,7,25),9);trail(shield,18,164,27,7)}
 cut(hip,[[-13,-2],[-20,-30],[0,-36],[22,-26],[14,2],[0,10]],J);
 for(let i=0;i<4;i++){
   const q=at(hip,5,-25+i*6);
   for(let z of two) cut(q,[[0,0],[z*10,-2],[z*13,1],[z*5,3],[0,3]],bone)
 }
 link(at(neck,-17,0),at(neck,14,0),Z,10);inlay(at(neck,0,10),C);
 cloth(at(hip,-11,-4),at(hip,11,-4),at(hip,-17,26),at(hip,8,29),C);
 trace(hip,Z[4],-10,5,-13,22,1,25,6,22,7,4);
 trace(hip,C[1],-5,6,-6,21,1,16,4,19,4,5);stud(at(hip,-2,12));
 trim(at(hip,-14,-2),at(hip,13,-2));inlay(hip,C);
 cut(head,[[-12,0],[-10,-10],[3,-10],[6,6],[4,25],[-8,9],[-22,11]],L);
 skull(head,bone,ghost);crown(at(head,0,-6),Z,C);
 if(p>.65)flash(at(head,4,-2),ghost,3);
 const root=at(neck,-11,3),q=arm(root,at(root,21-14*p+19*h,23-39*p-8*h),19,6.2,J);
 couter(root,Z,C,1.4);
 const aa=raised?53+18*p+66*h:137+58*p-71*h,tip=end(q,aa,54);
 rod(q,aa,54,K,3,-13);
 for(let z of two)cut(tip,[[-12,0],[-3,z*9],[6,z*13],[2,z*4],[9,0]],Z,aa);
 inlay(tip,C,5);gem(q,5,J);
 if(p>.35)flash(tip,C,2+R(4*p));
 if(!guard){hit(q,tip,8);trail(q,56,aa+(raised?-48:52),aa,8)}
 return finish([hip[0]-16,head[1]-5,38,-head[1]-3]);
}


// Upholstered beast. A hollow seat in the first act. The ghost in the
// second act is animated a half beat behind the seat and its ever-open maw.
function throne(s){
 const {f,cut,ink,stem,gem,line,trace,trim,inlay,crown,hit,trail,reach,sword,arm,finish,cloth,link,skull,flash,stud}=s;
 const {atk,second,load:p,fire:h,a,bob:b,dodge,hurt,death}=f;
 const bite=atk===5,slam=atk===4,grab=atk===0;
 const x=R(-10*p+12*h-5*hurt),y=R(-45+2*b-22*dodge+5*hurt+(slam?14*h-12*p:0)-(second?11+4*cos(a):0)+death*8);
 const q=[x,y],head=at(q,-2,-54-4*b),crest=at(head,1,-10-8*p);
 // Crooked rear hands in shadow, open front palms with spread fingers.
 for(const i of [1,3,4,0,2,5]){
   const far=i===1||i===3||i===4,side=i<3?-1:1;
   const [dx,dy]=stride(f,(i*3)%8),r=far?K.slice(0,5):L;
   const root=at(q,(i-2.5)*9,8),heel=[[-44,-26,-6,8,24,43][i]+dx,-11-dy-24*dodge];
   const el=ikp(root,heel,26,24,far?side:-side).mid;
   stem(root,el,5,4,r,-1);stem(el,heel,4.6,3.9,r);
   if(!far){
     line(at(el,-2,0),at(heel,-2,0),L[1]);
     line(at(el,0,-1),at(heel,-1,-2),L[4]);stud(el,A);
     stem(at(heel,-4,-2),at(heel,4,-3),1.8,1.8,Z,-1);
   }
   reach(heel,side*(far?41:54),17,r,-.4+.1*sin(a*2+i));
 }
 for(const z of two){
   const slot=at(q,-17+z*7,-37),r=at(q,z*36-11,-27-18*p+6*h);
   cut(slot,[[-15,46],[-24,-14],[-19,-47],[-12,-55],[-4,-49],[1,-32],[4,45]],Z);
   stem(slot,r,7,5,bone);
   const grasp=grab&&z===1,drag=grasp?0:R(5*sin(a+z)-9*p+9*h);
   const palm=at(r,z*13+(z===1?31*h:-10*h)+drag,20-17*p+8*h-drag);
   stem(r,palm,7,5,L);inlay(r,C,3);
   line(at(r,-3,2),at(palm,-3,-1),L[1]);line(at(r,-1,2),at(palm,-2,-2),L[4]);
   const cuff=along(r,palm,.8),bend=angOf(r,palm);
   stem(end(cuff,bend+90,6),end(cuff,bend-90,6),2,2,Z);stud(cuff,C);
   const tip=reach(palm,z===1?59+46*p-24*h:-57+17*b,34,L,grasp?1-h:.67+.27*sin(a*2+z));
   if(grab&&z===1){hit(palm,tip,7);trail(palm,32,98,25,5)}
 }
 // Curved gilt rail and pierced acanthus scrolls.
 cut(q,[[-32,8],[-46,-62],[-40,-88],[-25,-103],[-5,-98],[8,-80],[12,2]],Z);
 cut(q,[[-26,-4],[-41,-67],[-37,-85],[-24,-96],[-9,-92],[4,-77],[8,-9]],C,90,-1);
 trace(q,Z[1],-43,-67,-39,-86,-25,-100,-7,-96,6,-79,8,-35);
 trace(q,Z[6],-41,-75,-38,-87,-25,-99,-16,-97);
 trace(q,Z[4],1,-34,0,-74,-10,-90,-22,-93,-35,-84);
 trace(q,C[1],-37,-69,-34,-83,-22,-91,-11,-88,-2,-75,0,-33);
 inlay(at(q,-23,-96),C,2);
 // Puckered diamonds close in around each tack instead of a flat lattice.
 for(let i=0;i<6;i++){
   let v=at(q,-34+i*1.3,-83+i*10);
   for(let j=0;j<3;j++){
     const u=at(v,j*10+4*(i%2),0);
     trace(u,C[1],-3,-3,0,0,4,-4);trace(u,C[0],-4,5,0,0,6,5);
     trace(u,C[4],-1,3,0,2,3,5);stud(u,Z);
     if(p>.45&&i<=p*6&&j===1)flash(u,second?O:C,2);
   }
 }
 for(let i=0;i<4;i++){
   const v=at(q,-44+i*2,-86+i*22);
   cut(v,[[9,9],[-3,6],[-14,-6],[-14,-12],[-7,-5],[2,-3],[7,-9]],Z);inlay(v,C,2);
   trace(v,Z[2],-11,-7,-7,-2,-4,0);trace(v,Z[5],-9,-4,-7,-1,-4,1);
   trace(v,Z[1],-4,5,-1,7,4,6);
 }
 cut(q,[[-33,-12],[25,-14],[40,-6],[35,11],[23,18],[-25,14],[-38,6]],Z);
 trace(q,H[2],-29,10,-17,13,21,14,29,10);trace(q,Z[5],-18,12,22,12,27,10);
 for(let i=-2;i<=2;i++){
   const v=at(q,i*9,9);
   trace(v,H[1],-4,-2,-1,2,2,2,4,-2);stud(v,Z);
 }
 cut(q,[[-30,-12],[27,-15],[38,-8],[36,4],[-30,6]],C);
 trace(q,C[1],-28,3,25,2,34,-2);trace(q,Z[4],-28,4,25,3,34,-1);
 if(!second){
   for(let i=-2;i<=2;i++){
     const v=at(q,i*10,-1);
     trace(v,C[1],-5,-4,0,1,5,-4);trace(v,C[4],-4,-2,-1,1);stud(at(v,0,-2),Z);
   }
 }
 const gape=bite?R(4+21*p+5*h):2;
 if(second||bite){
   ink(q,[[-18,-11],[42,-11-gape],[39,3],[-14,1]],INK);
   for(let i=0;i<9;i++){
     const m=at(q,-11+6*i,1);
     cut(m,[[-2,0],[1,-4-i%3],[3,1]],bone);
     cut(at(m,1,-11-gape),[[-3,0],[-1,6+i%2*3],[3,0]],bone);
   }
 }
 cut(at(q,0,-gape),[[-28,-14],[-14,-22],[26,-23],[40,-16],[37,-9],[-20,-10]],C);
 const piping=at(q,0,-gape);
 trace(piping,C[1],-23,-14,-14,-12,31,-12,36,-14);
 trace(piping,Z[5],-19,-11,29,-11,36,-13);
 trace(piping,rose[4],-16,-19,11,-19,26,-21);
 if(bite){hit(at(q,17,-8),at(q,43,-9),11);trail(q,43,114,75,6)}
 if(second){
   cloth(at(head,-6,13),at(head,6,14),at(q,-17,-14-gape),at(q,19,-12-gape),T,5);
   for(let j=0;j<4;j++)cut(at(head,-8,15+j*7),[[-6,0],[17,4],[24,1],[18,6],[0,3]],ghost,90,-1);
   cut(head,[[-13,4],[-8,-8],[2,-11],[9,-4],[8,8],[3,15],[-2,19],[-10,10]],T);
   ink(head,[[-5,1],[2,-5],[9,-3],[5,11],[-2,10]],ghost[0]);
   trace(head,T[1],-10,5,-8,-3,-5,-5,-4,-7,1,-8);
   trace(head,T[4],-9,4,-7,-2,-2,-6,3,-7);
   trace(head,ghost[3],-4,5,-4,1,1,-4,6,-4);trace(head,O[4],0,3,4,2);
   trace(head,T[5],-6,6,-4,11,2,13,6,10);
   if(p>.55)flash(at(head,3,2),O,3);
   for(let z of two){
     const r=at(head,z*10,16),el=at(r,z*16+9,13-p*12),palm=at(el,9+5*h,18-30*p+3*sin(a+z));
     stem(r,el,5,4,T);stem(el,palm,3,2.2,ghost);gem(r,6,Z);stud(r,C);reach(palm,69+72*p,11,ghost);
   }
 }
 // The near armrest becomes a massive, hinged cudgel.
 const hinge=at(q,-25,-27),d=slam?90+54*p-26*h:89+4*b;
 const muzzle=end(hinge,d,66);
 stem(hinge,muzzle,6,7,Z);trim(at(hinge,0,-3),at(muzzle,0,-3));
 line(at(hinge,0,3),at(muzzle,0,3),H[2]);
 for(let j=0;j<5;j++){
   const v=along(hinge,muzzle,.08+.12*j);
   const e=(l,t)=>end(end(v,d,l),d-90,t);
   line(e(-3,0),e(0,2),H[1]);line(e(0,2),e(4,-1),H[2]);
   line(e(-3,1),e(0,3),Z[5]);
 }
 stem(at(q,24,4),muzzle,5,5,Z);
 for(let i of [0,1,2])inlay(along(hinge,muzzle,.2+i*.24),C,2);
 cut(muzzle,[[-10,1],[-9,-8],[-1,-13],[10,-5],[13,4],[6,9],[5,18],[-5,10]],Z);
 skull(muzzle,bone,C);
 if(slam){hit(hinge,muzzle,10);trail(hinge,74,d+41,d,10)}
 const throwBlades=atk===1||atk===3;
 if(throwBlades){
   for(let i of two){
     const p0=at(crest,11+i*(34+p*19)+h*28,16+i*19+8*b);
     sword(p0,122-p*10-30*h,34,3,second?Z:O);
   }
 }
 crown(crest,Z,second?O:C);
 if(p>.7)flash(at(crest,3,-2),second?O:C,4);
 if(throwBlades||atk===2)hit(crest,crest,5);
 return finish([q[0]-32,q[1]-59,68,80]);
}


// Bridal harness. The bow pivots down on a shoulder yoke. Released from
// the yoke in act two, that same bow is a striking head on a long haft.
function bride(s){
 const {f,boots,arm,skull,hit,trail,cut,ink,trace,line,rod,link,gem,stem,cloth,trim,couter,inlay,reach,finish,sword,mail,stud,flash}=s;
 const {name,atk,load:p,fire:h,bob:b,a,dodge,second,hurt,death}=f;
 const shoot=atk===0||atk===2,swirl=atk===1||atk===5,down=atk===3,volley=atk===2;
 const step=swirl?R(h*8):0;
 const u=R(-5*p+9*h-7*hurt),v=R(-59+5*p+step+6*hurt-16*dodge+15*death);
 const hip=[u,v],neck=at(hip,3+10*h-9*p-5*hurt,-36+b+4*h),head=at(neck,3,-13+b);
 // Long pearl hem, ragged and moving several keys behind the body.
 const hem=at(hip,-67-4*b-step,52-24*h-12*dodge-14*death-5*sin(a-.6));
 const pin=at(head,-2,-9);
 cloth(at(pin,-7,1),at(pin,3,2),hem,at(hip,-23,21),Y,7,4);
 // A flying silk knot with two tails lagging behind each change of direction.
 for(let i of [0,1]){
   const w=R(6*sin(a-1.5*i)+9*p-7*h),tip=at(pin,-45+8*i-13*h,3+15*i+w);
   const fold=at(pin,-26-i*3,3+12*i-w*.5);
   cut(pin,[[0,-3],[-13,-6],[-26-3*i,12*i-w*.5],[tip[0]-pin[0],tip[1]-pin[1]],[-30-3*i,9+12*i-w*.5],[-14,4+7*i]],i?C:W);
   line(at(pin,-11,i*6),fold,i?C[1]:W[2]);line(fold,at(tip,2,1),i?C[5]:W[4]);
 }
 const lace=at(hip,-23,21);
 for(let i=0;i<6;i++){
   const v=along(hem,lace,.11+i*.14);
   trace(v,W[1],-2,-6,0,-4,3,-8);stud(at(v,0,-6),W);
 }
 link(at(pin,-5,0),at(hip,-38,10),A,7);
 trim(along(hem,pin,.14),along(lace,pin,.14));
 boots(hip,57,8.6,S,C,18);
 const near=at(neck,-11,7),far=at(neck,10,8);
 const elbow=arm(far,at(far,17+13*h,30-17*p),22,7,S,1,-1);
 if(!second){
   const tip=sword(elbow,61+41*p+(swirl?22*h:0),59,4.5,W);
   if(swirl&&p>.2)flash(along(elbow,tip,p*.85),C,R(2+3*p));
   if(swirl){hit(elbow,tip,6);trail(elbow,55,52,98,5)}
 }
 // Two torsion arms curve back to a wire whose hooks tighten at full draw.
 function engine(q,ang,loaded){
   const pt=(x,y=0)=>end(end(q,ang,x),ang-90,y),pull=loaded?(p*15-12*h):0;
   for(let z of two){
     const cross=pt(-12-pull,z*31);
     stem(pt(9,0),pt(2,z*17),5,3.5,A);stem(pt(2,z*17),cross,4,1.8,W);
     line(pt(8,0),pt(0,17*z),A[1]);line(pt(3,z*17),at(cross,1,0),W[2]);
     line(pt(10,0),pt(4,16*z),W[5]);line(pt(4,z*17),at(cross,1,-1),Z[4]);
     const drum=pt(2,z*17);
     gem(drum,5,Z);inlay(drum,C,2);gem(cross,2,C);
     const screw=ang+z*(115*p-64*h);
     line(end(drum,screw,-2),end(drum,screw,2),W[5]);
     line(cross,pt(-25-pull),Y[4]);line(cross,pt(-23-pull),H[1]);
     cut(cross,[[-8,0],[-2,-5],[11,0],[-4,4]],W,ang);
   }
   cut(q,[[-30,-5],[-17,-8],[13,-6],[27,0],[10,7],[-21,8]],K,ang);
   stem(pt(-24,0),pt(18),4,3,Z);
   for(let z of two){
     line(pt(-23,5*z),pt(11,4*z),A[4]);line(pt(-23,4*z),pt(12,3*z),Z[1]);
     stud(pt(-17,z*5));stud(pt(10,z*4));
   }
   inlay(q,C,4);
   if(p>.5)flash(q,C,R(2+3*p));
   if(loaded){
     const bolt=pt(-17-pull),endPt=pt(35-pull);
     if(!f.live||f.j===6){
       stem(bolt,endPt,1.9,1.5,S);
       cut(endPt,[[-9,-6],[11,0],[-9,6],[-4,0]],S,ang);
       line(pt(29-pull,0),pt(42-pull,0),W[5]);
       if(p>.25)flash(endPt,rose,R(2+3*p));
     }
     if(shoot)hit(pt(35),pt(35),5);
   }
 }
 if(!second){
   const bow=at(near,-25,-7);
   const angle=129+2*b;
   if(!shoot)engine(bow,angle,true);
 }
 // Nested ivory tassets. Each shard swings on a riveted, gilded pivot.
 const wind=swirl?h:0;
 for(let i=0;i<8;i++){
   const t=(i-4)/4+wind*.24,top=at(hip,15*t,-3),d=t*25-8+wind*(t*34+13*sin(i+f.a))+b*3;
   const n=46+6*cos(i*1.6)-5*abs(t),edge=end(top,d,n);
   cut(top,[[-2,-4],[11,-6],[27,-9],[n,-7],[n+4,0],[n-10,8],[11,5]],i%2?Y:W,d);
   stem(end(top,d,8),end(top,d,n-6),1.7,1,Z);
   const stitch=(u,v)=>end(end(top,d,u),d-90,v);
   for(let z of two){
     line(stitch(22,4*z),stitch(n-9,5*z),W[2]);
     line(stitch(n-9,5*z),stitch(n,0),Z[3]);
     line(stitch(n-15,0),stitch(n-9,4*z),Z[4]);
   }
   inlay(end(top,d,n-8),C,2);
   if(swirl&&p>.38)flash(stitch(n-8,0),C,2+R(1.5*p));
   if(swirl&&i>4){hit(along(top,edge,.63),edge,6);if(i===7)trail(top,n,-13,d,6)}
 }
 // Running central panel of rose satin and mail waist.
 const left=at(hip,-16-18*wind,42-14*wind),right=at(hip,9,47-12*wind);
 cloth(at(hip,-11,0),at(hip,8,2),left,right,C,3,3);
 line(at(hip,-9,1),at(left,3,-6),Z[4]);line(at(hip,6,1),at(right,-2,-6),Z[4]);
 line(at(left,2,-5),at(right,-2,-5),C[1]);line(at(left,2,-6),at(right,-2,-6),Z[5]);
 const rosebud=along(along(left,right,.56),hip,.45);
 for(let z of two){
   trace(rosebud,C[1],0,10,z*5,3,z*6,-3,0,-5);
   trace(rosebud,rose[5],0,8,z*4,2,z*4,-2,0,2);
   trace(rosebud,Z[5],0,-1,z*2,-5,0,-10);
 }
 inlay(rosebud,C,2);
 cut(hip,[[-12,0],[-10,-14],[-19,-29],[neck[0]-u-8,-36],[neck[0]-u+12,-34],[21,-22],[12,-8],[13,3],[4,9]],W);
 for(let i=0;i<4;i++){
   let q=at(hip,1,-i*5);
   cut(q,[[-12,-4],[6,0],[14,-4],[10,2],[5,6],[-11,2]],i===0?Z:S);
   trace(q,i?S[2]:Z[2],-8,0,5,4,10,1);stud(at(q,-6,0));stud(at(q,9,0));
 }
 inlay(at(hip,4,2),C,4);
 link(at(neck,-11,2),at(neck,10,4),Z,12);inlay(at(neck,5,14),C);
 // Sable hood, hinged visor and rose circlet.
 cut(head,[[-13,-5],[-8,-13],[3,-15],[11,-8],[12,0],[5,12],[-9,10],[-15,18]],K);
 if(second)skull(at(head,3,1),bone,F);
 else{
   cut(head,[[-7,-7],[2,-11],[12,-4],[16,-1],[8,4],[8,12],[0,13],[-6,5]],W);
   trace(head,Z[3],-3,-2,9,-5,13,-2);trace(head,INK,-3,0,11,-3);
   trace(head,INK,-2,1,11,-2);trace(head,C[5],5,-1,9,-2);trace(head,W[1],-3,2,1,3,10,0,13,-1);
   for(let i=0;i<3;i++)trace(head,A[1],1+3*i,5,2+3*i,8);
   trace(head,Z[4],-4,6,1,11,7,10);stud(at(head,-4,1));
 }
 if(p>.63)flash(at(head,7,-2),C,3);
 for(let i=0;i<5;i++){
   const q=at(head,-9+i*4,-6-4*sin(i*.8));
   cut(q,[[-3,-2],[-4,-9-i%2*3],[4,-4],[2,0]],Z);
   gem(q,3.2,i%2?rose:C);gem(q,1,G);
 }
 for(let i=0;i<3;i++){
   const pearl=at(head,-11-i+i*(2*sin(a-.5*i)-3*h),-1+i*5);
   if(i)line(at(head,-11,-2),pearl,Z[5]);gem(pearl,3,C);stud(pearl,rose);
 }
 // The white near arm grasps the yoke or wields the whole bow.
 const grip=arm(near,at(near,26-18*p+16*h,25-36*p+(down?3:-11)*h),21,7.7,W);
 if(second){
   const angle=down?117+67*p-69*h:swirl?140-69*p-61*h:123+43*p-62*h;
   rod(grip,angle,54,K,4,-17);
   const hammer=end(grip,angle,53);
   engine(hammer,angle-74,false);link(at(near,-4,0),end(grip,angle,-17),Z,12);
   hit(along(grip,hammer,.5),end(hammer,angle,18),11);trail(grip,70,angle+(swirl?-76:58),angle,11);
 }else if(shoot){
   const q=at(near,-25+48*h+36*p,-7+25*h+13*p);
   const ang=132+(volley?25:-57)*Math.min(1,h+p*1.3)+2*b;
   engine(q,ang,true);
 }
 for(let i=0;i<3;i++){
   let q=at(near,-2,-5*i);
   cut(q,[[-21,6],[-11,-5],[0,-7],[11,-2],[14,5],[1,10],[-10,8]],W);
   trace(q,Z[5],-20,5,-6,7,0,9,13,4);
   trace(q,W[2],-15,3,-6,5,0,7,10,3);stud(at(q,-12,4));stud(at(q,9,3));
 }
 trace(near,W[1],-16,-9,-6,-14,1,-14,9,-10);
 trace(near,Z[4],-14,-9,-7,-12,2,-12,6,-10);
 for(let i of two)trace(near,rose[3],-3+i*5,-9,-3+i*8,-7,-3+i*5,-7,-3+i*4,-5);
 inlay(at(near,-3,-9),C,4);gem(grip,5,W);trim(at(grip,-4,-1),at(grip,4,-1));
 return finish([hip[0]-20,head[1]-8,43,hip[1]-head[1]+49]);
}


// The drowned bell. The porthole is layered water, fish, spokes and glints.
// Every cable in the wrecked version is replaced by an articulated arm.
function diver(s){
 const {f,boots,arm,skull,hit,trail,cut,ink,trace,line,rod,link,gem,stem,cloth,trim,couter,inlay,reach,finish,sword,mail,dot,stud,flash}=s;
 const {atk,name,load:p,fire:h,bob:b,a,dodge,second,hurt,death}=f;
 const recoil=R(-10*p+12*h-9*hurt),squat=R(5*p+3*h+5*hurt+13*death-15*dodge);
 const hip=[recoil,-57+squat];
 const stern=at(hip,3+5*h-4*p,-34+2*b),head=at(stern,0,-30+2*b+4*h);
 const eye=at(head,10,-1),cable=atk===2,lash=atk===5,grab=atk===3;
 const beast=BOSSES_4.wyvWing;
 // Length-preserving tentacle chain with independent curl and sucker accents.
 function tube(q,angle,d,w,r,armNo,contact){
   const seed=a*(contact?.7:1)+armNo*1.8;
   let prev=q,ang=angle;
   for(let i=0;i<9;i++){
     const radius=w*(1-.09*i);
     const k=contact?1-h*.84:1;
     if(prev[1]>-16&&Math.cos(ang*PI/180)>.15)ang=ang<0?-95:95;
     const dest=end(prev,ang,d/9);
     stem(prev,dest,radius,radius*.97,r,-(armNo%2));
     const v=end(along(prev,dest,.5),ang-90,radius*.74);
     if(second){
       line(end(prev,ang+90,radius*.56),end(dest,ang+90,radius*.51),r[1]);
       line(end(prev,ang+90,radius*.33),end(dest,ang+90,radius*.31),r.at(-2));
       if(i%2===0){
         gem(v,Math.max(1,radius*.38),rose);
         dot(v,rose[0]);dot(at(v,-1,-1),rose[5]);
         if(contact&&p>.34&&i<=p*8)flash(v,O,2);
       }
     }else if(i%2===0)stud(v,Z);
     if(contact&&i>=4)hit(prev,dest,Math.ceil(radius+1));
     prev=dest;
     ang+=(sin(seed+i*.65)*(contact?19:19+p*8)-(i>5?23:0))*k;
   }
   return prev;
 }
 for(let side of two){
   if(second){
     tube(at(stern,side*19,4),side*42,47,8,beast,side+2,false);
     tube(at(head,side*16,-9),side*125,47,7,T,side+7,false);
   }else{
     const q=at(stern,side*28,0);
     cut(q,[[-8,-22],[2,-27],[10,-21],[13,17],[7,23],[-6,24],[-11,19]],copper);
     for(let j of [-14,2,14]){
       trim(at(q,-8,j),at(q,10,j),Z);line(at(q,-8,j+1),at(q,9,j+1),copper[1]);stud(at(q,6,j));
     }
     link(at(head,side*14,-9),at(q,side*7,-21),K,8);
   }
 }
 boots(hip,54,12,copper,ghost,21);
 for(let side of two){
   const v=at(hip,side*15,1);
   cut(v,[[-13,-9],[10,-8],[15,7],[10,16],[0,21],[-12,12]],Z);
   trim(at(v,-11,9),at(v,9,13),A);
   trace(v,H[2],-10,-3,-7,6,5,9,10,6);trace(v,Z[5],-9,-3,-6,5,4,8);
   stud(at(v,-4,2),A);stud(at(v,7,4),A);
 }
 const far=at(stern,25,2),t=arm(far,at(far,13+19*h-10*p,33-27*p),26,10,copper,1,-.5);
 if(!second||atk===4){
   const point=tube(t,59+44*p+12*h,cable?56:36,6,K,3,cable);
   gem(point,6,Z);inlay(point,O);
   if(cable)trail(t,50,133,70,6);
 }
 cut(hip,[[-19,4],[-29,-19],[-28,-35],[-16,-47],[19,-42],[31,-33],[26,-6],[13,7]],silt);
 for(let i=0;i<3;i++){
   let v=at(hip,1,-9*i);
   cut(v,[[-23,-11],[0,-6],[22,-13],[24,-4],[12,3],[-14,6],[-24,1]],copper);
   trace(v,Z[4],-20,1,0,4,20,-1);
   trace(v,copper[1],-20,-7,-1,-4,19,-9,20,-5);
   trace(v,copper[5],-20,-6,-1,-3,16,-7);
   for(let z of [-18,-11,11,18])stud(at(v,z,z>0?-4:-2),Z);
 }
 inlay(at(hip,2,-13),O,7);link(at(hip,-18,-7),at(hip,19,-7),A,12);
 // The cast bronze casting, inscription bands and surfacing eyelet.
 const hoop=at(head,-3,-27);
 if(!second){
   cut(hoop,[[-9,-6],[-2,-13],[6,-11],[8,-1],[-1,6],[-8,3]],Z);
   gem(at(hoop,-1,-6),4,K);
   cut(head,[[-34,20],[-29,9],[-26,-12],[-22,-21],[-9,-29],[7,-29],[21,-23],[27,-12],[30,14],[37,23],[33,26],[-32,26]],Z);
   trace(head,Z[2],-30,17,-24,5,-22,-13,-18,-20,-8,-26);
   trace(head,Z[6],-30,13,-26,6,-25,-9,-22,-16);
   trace(head,copper[1],-30,18,-20,17,-14,10,-12,-14,-10,-21);
   trace(head,Z[5],-29,19,-19,18,-13,12,-11,-14);
   for(let t of [-23,-19,17])trim(at(head,-22,t),at(head,21,t),copper);
   cut(head,[[-25,-12],[-19,-23],[2,-28],[16,-22],[18,-17],[-2,-18],[-19,-9]],A,90,-.6);
   trace(head,A[2],-22,-14,-16,-20,0,-25,12,-21);trace(head,A[5],-20,-14,-14,-19,-4,-22);
   for(let z of [-18,-12,-6,0,6,12,18])stud(at(head,z,-20+2*sin(z*.09)),Z);
   for(let i of [-2,-1,0,1]){
     const v=at(head,-20,i*5+4);
     trace(v,H[1],-3,0,2,-1,3,0);trace(v,T[4],-2,1,3,0);
   }
   gem(eye,21,K);gem(eye,19,Z);gem(eye,16,T);
   for(let i=0;i<8;i++)gem(end(eye,i*45,18),1.7,S);
   const water=R(2*sin(a-.5)-4*p+3*h);
   trace(eye,T[1],-13,water,-4,water-2,6,water,13,water-3);
   trace(eye,O[3],-13,water-1,-4,water-3,6,water-1,13,water-4);
   skull(at(eye,1,b),bone,ghost);
   for(let j=0;j<4;j++){
     const v=at(eye,j%2?9:-8,10-((f.t*22+j*5)%22));
     trace(v,T[4],-1,0,0,1,1,0,0,-1);dot(at(v,0,-1),W[5]);
   }
   for(let i of [0,1,2]){
     const fish=at(eye,9*sin(a+i*2),i*8-8);
     ink(fish,[[-5,-1],[-2,0],[1,-2],[4,0],[1,1],[-3,0],[-5,2]],i===1?F[3]:O[2]);
     dot(at(fish,2,-1),W[5]);
   }
   trace(eye,O[3],-13,1,-11,-6,-6,-11,2,-12);
   trace(eye,Y[4],-12,-5,-9,-8,-6,-9);line(at(eye,8,9),at(eye,11,6),O[3]);
   if(p>.18)flash(end(eye,210-p*83,13),O,R(2+4*p));
   stem(at(head,-16,0),at(head,-34,0),7,7,A);gem(at(head,-34,0),6,Z);
   inlay(at(head,-34,0),T,3);
   tube(at(head,-33,1),-29,39,4,K,5,false);
 }else{
   const top=at(head,-1,-3);
   const pulse=R(2*sin(a*2)+4*p-3*h);
   cut(top,[[-21,11],[-23-pulse,-8],[-16-pulse,-24],[-5,-30+pulse],[9,-26+pulse],[17+pulse,-17],[19+pulse,-6],[13,5],[17,19],[-11,22]],beast);
   trace(top,beast[1],-18,-13,-12,-21,-5,-25+pulse,5,-23+pulse,11,-17);
   trace(top,beast[4],-18,-15,-15,-21,-9,-25+pulse);
   trace(top,beast[1],-4,-22+pulse,-6,-15,0,-7,5,-13,4,-19+pulse);
   trace(top,beast[4],-4,-18+pulse,-3,-14,0,-10,2,-14);
   for(let z of two){
     for(let j=0;j<3;j++){
       const v=at(top,z*(11-j*2+pulse*.45),-13-j*4);
       gem(v,1.8,beast);dot(v,p>.5?F[3]:rose[4]);
     }
     trace(top,beast[1],z*2,2,z*4,6,z*11,8,z*16,5);
   }
   for(let z of two){
     const p0=at(top,z*9,-1);
     cut(p0,[[-8,-2],[-1,-7],[9,-5],[7,2],[2,6],[-6,5]],F);
     ink(p0,[[-2,-4],[3,-5],[6,1],[1,5]],INK);dot(at(p0,3,-2),W[5]);
     trace(p0,beast[2],-8,-3,-2,-8+p*3,6,-7+2*p,9,-5);
     trace(p0,F[2],-5,2,-1,4,1,4);trace(p0,F[4],-5,-2,-4,-4,-2,-5);
     if(p>.65)flash(at(p0,4,-2),F,3);
     cut(at(head,z*24,10),[[-7,16],[-8,-9],[1,-1],[4,-15],[8,-6],[12,16]],Z);
     tube(at(top,z*8,8),z*29,46,5,T,z+4,false);
   }
   cut(at(top,0,13),[[-8,-5],[3,-8],[10,0],[4,11],[-1,4],[-6,2]],K);
   trace(top,S[4],-6,9,2,7,7,12,4,18);trace(top,S[1],-5,13,2,13,4,20);
 }
 cut(stern,[[-37,-10],[-16,-6],[22,-9],[36,-13],[42,-4],[30,1],[3,4],[-34,0]],Z);
 for(let i=-3;i<=3;i++)gem(at(stern,i*10,-5),2,K);
 if(atk===1||atk===4)hit(eye,eye,6);
 const q=at(stern,-24,3);
 const hand=arm(q,at(q,28-13*p+29*h,31-32*p-8*h),28,12,copper);
 for(let i=0;i<2;i++)cut(at(q,0,-8*i),[[-19,4],[-11,-10],[2,-15],[14,-9],[17,5],[8,15],[-14,13]],i?Z:K);
 trace(q,H[2],-17,-4,-10,-16,1,-20,11,-14,14,-6);
 trace(q,Z[6],-16,-6,-10,-17,0,-21,6,-18);
 trace(q,H[2],-14,1,-11,4,8,5,14,0);
 for(let i of two){stud(at(q,i*12,-9),A);stud(at(q,i*9,3),Z)}
 couter(at(q,0,-5),K,O,1.72);
 if(!second){
   const angle=atk===0?79+72*p-30*h:70+4*b;
   const fluke=end(hand,angle,39);
   const point=(x,y)=>end(end(fluke,angle,x),angle-90,y);
   rod(hand,angle,39,S,4,-13);
   for(let z of two){
     cut(fluke,[[-5,0],[6,-6*z],[8,-15*z],[4,-23*z],[-8,-31*z],[-13,-21*z],[-6,-23*z],[0,-14*z],[-3,-6*z]],S,angle);
     line(point(5,15*z),point(1,21*z),S[1]);line(point(1,21*z),point(-7,27*z),S[1]);
     line(point(3,15*z),point(-6,25*z),S[5]);
     if(p>.5&&!cable)flash(point(-6,26*z),O,3);
     gem(point(1,17*z),2,Z);
   }
   inlay(fluke,T,5);
   stem(end(hand,angle-90,16),end(hand,angle+90,16),3.2,3.2,A);
   link(at(q,-5,14),end(hand,angle,-13),K,17);gem(hand,7,Z);
   if(atk===0){hit(point(-5,-22),point(-5,23),8);trail(hand,45,angle+52,angle,9)}
 }else{
   for(let i of [0,1]){
     const palm=i?hand:t,go=i?grab:lash;
     const base=i?49:118;
     const d=go?(i?51:72)*p+(i?29:-44)*h:0;
     const tip=tube(palm,base+d,go?76:41,9,i?beast:T,i+1,go);
     if(go){
       hit(tip,tip,5);
       const ang=angOf(palm,tip),dist=Math.hypot(tip[0]-palm[0],tip[1]-palm[1]);
       trail(palm,dist,ang+(i?-22:26),ang,7)
     }
   }
 }
 return finish([hip[0]-29,head[1]-21,61,hip[1]-head[1]+65]);
}
