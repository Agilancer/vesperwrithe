// The Unquiet Wake. Logical pixels, facing right. Straker's crown is 64
// above his soles, head 10 x 12 and upper/lower legs 15.5/15. All the
// cast geometry, articulated contours and lighting are evaluated offline.
import { Img, Atlas } from '../px.mjs';
import { ikp, dir, add } from '../rig.mjs';
import { INK as I, GORE, PHOBOS as P, ENV, BOSSES_1 as B, FOES_DEAD_RAW as D, FOES_ELEMENTS_RAW as E, ZOMBIE } from '../palette.mjs';
import { wakeFamilies, wakeIds } from '../../../src/foes/wake.js';

const gore=GORE.blood, flesh=B.meat, bone=D.bone, brass=ENV.bronze, sun=ENV.gold, iron=P.plate, sea=D.soul;
const R=Math.round, {sin,cos,PI}=Math, mix=(a,b,t)=>a+(b-a)*t;
const pt=(p,x,y)=>[R(p[0]+x),R(p[1]+y)], snap=p=>p.map(R), lerp=(a,b,t)=>a.map((v,i)=>R(mix(v,b[i],t)));
const moss=[D.stoneG[0],...ZOMBIE.flesh.slice(1),D.stoneG[5]];
// Height of pelvis, sternum length, width, resting bend, arm, girth,
// epidermis, clothing, eye light, ticks per step drawing, walk advance.
const builds=[
 [10,15,11,50,13,4,D.stoneG,D.hood,D.gaze,3,2],
 [35,24,13,13,13,5,D.skin,D.sack,D.gaze,4,2],
 [42,28,10,7,15,3,D.parch,D.ghostV,sea,4,2],
 [35,29,18,19,17,7,D.skinR,D.hood,ENV.flame,5,2],
 [28,23,12,33,13,4,P.plague,[...D.bookG,D.ecto[4]],ENV.flame,3,2],
 [45,37,24,12,23,9,moss,D.ebony,D.gaze,5,2],
 [29,24,18,24,14,6,P.drowned,P.frost,sea,4,2],
 [32,24,13,16,12,4,D.stoneG,D.ecto,D.bile,3,2],
 [35,23,11,4,12,3,D.boneAsh,P.blood,D.gaze,4,2],
 [51,32,11,18,22,4,D.boneOld,P.black,ENV.flame,3,3]
];
const palms=['.23332','2344321','34433432','333223332','2322321b2','2b12b1.b1','1c1.c1.a','..b.b'];
const spasm=['..wttww','.trppsrw','wrprrtrw','wrssrrtw','wrrwtww','.wwww'];
const knot=['.gvv','vyyvg','vg.gv','gvgvg','.ggg'];
const skull=['..bcccb','.bdeedcb','bdecdedc','bccdbccb','akkkckkb','bkxkakxb','.bcakbc','..acbca','..cbcbb','...bab'];
const rib=['....bcddccb','..bdeeedccba','.bdcbba...ab','aca........a','ba'];
const entrail=['.wttww..wtttw','wrsppsttrspstw','trstrrsssrrttw','wrwwttwwwrrrsw','wrstw..wrsprt','wtrprsttrrrw','.wtrrssstww','...wwwww'];
const rot=['.23432','3455432','3542111','2321'];
const mottled=['..32','23443','34432','232'];
const sole=['.23332','23443321','23334334332','1233232bcdc','112121aabaa'];
const boots=['.23332','23443321','23334443322','222332223331','111111111111'];
const lift=['.23332','2344432','2333432','12233332','.12233332','...12bcdc','.....aaba'];
const teeth=['bdb.bc.bcb','bc..bb..ab','a....a...a'];
const boil=['..www','.tsprw','wsprrw','wrrtw','.ww'];
const fly=['bb...bb','.db.db','..kyk','..ggk','...k'];
const mite=['.vv','vyyg','ggg'];
const chain=['.nn','oonm','mn.n','mmnm','.mm'];
function colors(r,a){
 return {...r,k:I,a:bone[1],b:bone[2],c:bone[3],d:bone[4],e:bone[5],
  w:gore[0],t:flesh[2],r:gore[2],R:gore[3],s:flesh[3],p:flesh[4],f:flesh[5],
  m:iron[2],n:iron[3],o:iron[5],g:brass[3],v:brass[5],y:sun[4],x:a[4],z:a[5]};
}
const ox=122,oy=182;
function studio(img,light){
 const screen=[0,0], ink=colors(bone,light);
 function plane(u){
   function verts(v){
     const out=[];for(let i=0;i<v.length;i+=2)out.push(u(v[i],v[i+1]));
     return out;
   }
   return {
     f(c,...v){if(!c)throw Error('palette');img.poly(verts(v),c);},
     l(c,...v){if(!c)throw Error('line');const a=verts(v);for(let j=1;j<a.length;j++)img.line(...a[j-1],...a[j],c);},
     m(x,y,mask,r){
       const [X,Y]=u(x,y),pal=r?colors(r,light):ink;
       mask.forEach((row,j)=>{for(let i=0;i<row.length;i++){
         const k=row[i]; if(k==='.')continue;
         if(!pal[k])throw Error('index '+k+' in '+row);
         img.px(X+i,Y+j,pal[k]);
       }});
     }
   };
 }
 const at=(a=screen)=>plane((x,y)=>[ox+R(a[0]+x),oy+R(a[1]+y)]);
 // u runs between the joints. v is distance perpendicular to the link.
 const boneAt=(a,b)=>{
   const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
   return plane((u,v)=>[ox+R(a[0]+dx*u+dy*v/d),oy+R(a[1]+dy*u-dx*v/d)]);
 };
 function cord(list,r,w=2){
   const {l}=at(),flat=list.flat();
   for(let j=-w;j<=w;j++)l(j===-w||j===w?r[0]:j<0?r[4]:j===0?r[3]:r[2],...flat.map((v,i)=>i%2?v+j:v));
 }
 return {at,boneAt,cord};
}
const leanCast=[-26,-16,-21,-26,-16,-18,-10,-24,-9,-29];
const driveCast=[20,18,10,30,16,21,20,14,18,26];

const stepX=[9,7,5,3,1,-1,-3,-5,-7,-9,-12,-12,-7,0,6,9];
const stepY=[0,0,0,0,0,0,0,0,2,5,8,9,9,7,4,2];
// 0-5 anticipation, 6-17 release and 18-21 follow through. The live
// extent and release rhythm are specific to the organ that attacks.
function solve(k,clip,i){
 const [H,L,W,angle,A,q,skin,cloth,light,,adv]=builds[k];
 const walk=clip==='walk',cast=clip==='cast',dead=clip==='death',hurt=clip==='hurt';
 const jump=clip==='jump'||clip==='land',u=cast?i-6:-20;
 const t=i*PI*2/(walk?16:clip==='idle'?12:22)+k*.37;
 const s=sin(t),c=cos(t), phase=i*PI/8, gait=walk?cos(phase-.3):0;
 const load=cast?[.08,.28,.52,.79,.94,1,.44,.1][i]||0:0;
 const drive=cast?[.18,.62,.93,1,1,.95,.87,.78,.77,.83,.82,.69,.52,.32,.12,0][u]||0:0;
 const recoil=hurt?[.8,1,.66,.2][i]:dead?[.65,1,1,.7,.38,.2][i]||0:0;
 const loss=dead?[0,0,0,.02,.07,.14,.24,.37,.52,.69,.88,1,.93,.97,1,1][i]:0;
 // The bell and the cage drag their owners forward. The hollow wax
 // body hangs for a beat before it folds.
 const fall=loss**[.72,1.1,1.65,.72,1.16,1.32,.89,1.08,.77,.85][k];
 const land=clip==='land'?[1,.55,0][i]:clip==='jump'?[1,.12,0][i]:0;
 const compression=walk?[0,-2,-3,-2,0,1,1,1][i%8]:R(1.25*s);
 const height=H+compression-load*H*.11-drive*H*.12-land*H*.23;
 const x=R((walk?sin(phase):0)-5*recoil+drive*W*.42-2*load);
 const hip=[x,-R(mix(height,k===0?4:q+1,fall))];
 const lean=mix(angle+(walk?3*sin(phase*2-.5):2*s)+load*leanCast[k]+drive*driveCast[k]-21*recoil+land*12,88,fall);
 const chest=snap(add(hip,dir(180-lean),L));
 const head=pt(chest,3+W*.16+2*drive+R(s)+5*fall,-6+R(c)+drive*3+fall*8);
 const gut=pt(lerp(hip,chest,.4),W*.15+sin(t-1),R(sin(t-.9))+(walk?R(1.6*sin(2*phase-1)):0));
 const leg=side=>{
   const j=(i+(side<0?8:0))%16;
   const root=pt(hip,side*W*.34,0);
   const rest=side*W*.61;
   let target=walk?[R(stepX[j]*adv/2+side),-3-stepY[j]]:[R(rest),-3];
   if(jump&&clip==='jump'&&i)target=[side*(i===1?8:5),side<0?-9:-14];
   if(dead)target=[R(mix(rest,-H*(side<0?.8:.54),fall)),-3];
   const l=(H-2)*.55,L1=ikp(root,target,l,l*.94,-1),L2=ikp(root,target,l,l*.94,1);
   const bend=side>0?.99:walk?.76+.13*cos(j*PI/8):.36;
   return {root,knee:lerp(L2.mid,L1.mid,bend),end:target,up:walk&&j>=8&&j<=12};
 };
 function arm(side){
   const far=side>0, sh=pt(chest,side*(W*.76-(walk?2*gait:0)),1+side*R(2*s)-load*3);
   const relax=[-44,15,1,-41,-54,-46,-34,-23,-31,-62][k];
   let a=(far?26:relax)+4*s-side*20*gait,b=(far?5:24)+4*c-side*24*cos(phase-.6)*(walk?1:0);
   if(k===2){a=(far?45:-25)-side*10*gait;b=70+9*s;}
   if(k===8&&!far){a=2-gait*5;b=86+s*5;}
   if(k===6&&far){a=44-gait*12;b=65+s*7;}
   if(k===9)b=far?51:16;
   a=mix(a,far?[75,36,111,58,77,75,112,25,111,131][k]:[-84,-70,72,-75,-85,-90,-64,-80,-52,-116][k],load);
   b=mix(b,far?138:24,load);
   let out=far?[47,82,93,52,62,73,76,79,97,53][k]:[-31,-37,37,-66,-39,-65,-67,-32,66,44][k];
   if(k===9&&cast)out+=far?32*sin(u*.55):32*sin(u*.55-2);
   a=mix(a,out,drive); b=mix(b,far?75:k===2?123:k===8?96:k===9?66:-22,drive);
   a=mix(a,side*78,recoil);b=mix(b,side*43,recoil);
   a=mix(a,side*89,fall);b=mix(b,side*83,fall);
   let el=snap(add(sh,dir(a),A)),wrist=snap(add(el,dir(b),A*.93));
   if(!k&&!dead&&!jump){
     const j=walk?(i+(far?0:8))%16:0;
     wrist=[R((far?15:1)+(walk?stepX[j]:0)+drive*9),-5-(walk?stepY[j]:0)];
     el=snap(ikp(sh,wrist,A,A*.93,far?-1:1).mid);
   }
   return {sh,el,wrist};
 }
 return {k,i,t,s,c,W,H,A,q,skin,cloth,light,load,drive,recoil,fall,dead,walk,cast,u,
    hip,chest,head,gut,near:arm(-1),far:arm(1),left:leg(-1),right:leg(1)};
}

// From tendon to belly to bony insertion. The lit strip breaks over the
// muscle, and a separate joint cap hides the inside of the folded elbow.
function link(S,a,b,w,r,far){
 const {f,l}=S.boneAt(a,b),hi=far?3:4;
 f(I,-.11,-w*.7,.17,-w-1,.46,-w-1,.91,-w*.66,1.09,-w*.45,1.08,w*.55,.4,w+1,.03,w);
 f(r[1],-.07,-w*.6,.18,-w,.45,-w,1,-w*.49,1.04,w*.43,.39,w,.04,w*.82);
 f(r[2],0,-w*.7,.35,-w,.7,-w*.57,.99,-w*.36,.76,w*.25,.36,w*.63,.06,w*.47);
 f(r[3],.05,-w*.72,.3,-w*.89,.56,-w*.62,.86,-w*.32,.4,-w*.25,.3,w*.22,.08,0);
 l(r[hi],.12,-w*.71,.29,-w*.8,.47,-w*.65);
 if(w>=5)l(r[1],.42,w*.66,.61,w*.24,.77,w*.22);
}
function legs(S,p,back){
 const {root,knee,end,up}=back?p.right:p.left,{q,k,cloth,skin}=p;
 const r=k===9?bone:k===6?P.drowned:k===5?moss:cloth;
 link(S,root,knee,q+1,r,back);
 link(S,knee,end,q*.8,k===9?bone:skin,back);
 let {f,l,m}=S.at(knee);
 m(-3,-3,['..23332','.2344432','23453331','2333211','1222221','.11111'],k===9?iron:r);
 if(k===9||k===4||k===3)m(-2,-3,['.nno','mnon','mgnm','mmm']);
 if(!back&&q>4)m(-4,-2,boil);
 const boot=[4,7,8].includes(k);
 const size=R(q*.9);
 const foot=S.at(end);
 if(q>4){
   foot.f(r[1],-size,-3,1,-4,5,-1,size+4,0,size+4,3,-size,3);
   foot.l(r[3],-size+1,-2,-3,-3,2,-2);
 }
 foot.m(-3,-2,up?lift:boot?boots:sole,back?[r[0],r[0],r[1],r[2],r[3]]:boot?P.leather:skin);
 const band=S.boneAt(knee,end);
 band.l(k===9?iron[4]:brass[4],.55,-q*.67,.64,0,.58,q*.55);
 band.l(k===9?iron[2]:P.leather[2],.65,-q*.67,.73,0,.67,q*.55);
}
function arm(S,p,far){
 const a=far?p.far:p.near,{q,k,skin:r,cloth}=p;
 const sleeve=[2,4,7,8].includes(k);
 const {sh,el,wrist}=a;
 link(S,sh,el,q+(sleeve?1:0),sleeve?cloth:r,far);
 link(S,el,wrist,q*.91,k===9?D.boneAsh:r,far);
 const {m,f,l}=S.at(sh),w=q+2,c=sleeve?cloth:r;
 f(c[1],-w,-1,-w+2,-w+1,-1,-w,w-1,-w+2,w,2,w-3,w-1,0,w,-w+1,w-2);
 f(c[3],-w+1,-1,-w+3,-w+2,-2,-w+1,w-2,-w+3,2,0,0,3,-w+2,2);
 l(c[4],-w+2,-1,-w+3,-w+3,-1,-w+1,2,-w+2);
 if(!far){
   if(sleeve)m(-3,-3,k===8?knot:mottled,cloth);
   else m(-3,-3,boil);
   if(k===5||k===3||k===9){
     f(bone[2],-w+1,-1,-w-5,-w-5,-w+3,-4,-w+5,-1);
     l(bone[4],-w+1,-2,-w-4,-w-4,-w+2,-4);
   }
 }
 const b=S.boneAt(el,wrist);
 b.f(iron[1],.56,-q,.78,-q-1,.94,-q*.92,.96,q,.62,q);
 b.f(iron[3],.62,-q,.82,-q,.83,0,.71,q-1,.62,0);
 b.l(brass[5],.61,-q,.65,-1,.62,q-1);
 if(q>4)b.m(.72,-2,['.yy','yvg','gg']);
 if(k===6&&far){
   // Sea-glass plates bridge the shaded sleeve and the red pincer.
   b.f(D.ecto[2],.22,-q+1,.88,-q,.95,q-1,.36,q-2);
   b.l(D.ecto[4],.23,-q+1,.83,-q,.96,-q+2);
   b.l(brass[4],.47,-q+1,.53,q-2);
   return
 }
 const hand=S.at(wrist);
 if(q>=6){
   hand.f(r[1],-6,-1,-2,-5,4,-4,8,2,6,9,0,7,-6,6);
   hand.m(-6,-2,palms,r);
   hand.m(-1,-1,palms,r);
 }else hand.m(-3,-2,k===0?['.334432','234433332','23333233222','12122b2bcccb','1111aa1a1aa']:palms,r);
 if(!far&&p.k===1)hand.m(-6,2,chain);
}
function trunk(S,p){
 let {hip,chest,gut,W:w,skin:r,cloth:c,k,fall,t}=p;
 const {f,l}=S.boneAt(chest,hip);
 const robe=[2,4,7,8].includes(k);
 const a=robe?c:r;
 f(I,-.21,-w*.44,-.09,-w,.23,-w-1,.52,-w*.91,.92,-w*.76,1.18,-w*.7,1.18,w*.76,.7,w*.92,.24,w+.5,-.07,w*.94,-.21,w*.53);
 f(a[1],-.16,-w*.4,-.06,-w+1,.2,-w,.6,-w*.8,1.1,-w*.61,1.1,w*.7,.39,w*.95,.04,w*.94,-.09,w*.48);
 f(a[2],-.1,-w*.5,.01,-w+1,.46,-w*.87,.91,-w*.5,.79,w*.58,.47,w*.84,.04,w*.66,-.12,w*.47);
 f(a[3],-.1,-w*.5,.04,-w+2,.52,-w*.7,.61,-w*.25,.24,-w*.32,.21,w*.34,-.04,w*.38);
 f(a[4],-.09,-w*.42,.03,-w*.8,.23,-w*.62,.13,-w*.3,.04,w*.04);
 l(a[4],.14,-w*.74,.26,-w*.8,.46,-w*.72);
 const skirt=S.at(hip),j=R(sin(t-.6)*3),h=R((k===2?34:k===8?17:k===1?16:10)*(1-fall));
 skirt.f(c[0],-w,-7,w*.73,-3,w*.87,h*.78,w*.42,h*.56,3,h+2,-1,h*.72,-6,h+1,-w+j,h*.56,-w*.8,2);
 skirt.f(c[2],-w+1,-5,w*.61,-2,w*.74,h*.58,2,h*.34,2,h,-3,h*.53,-6,h,-w+j+2,h*.4);
 skirt.f(c[3],-w+2,-5,-1,-3,-3,h*.34,-5,h*.67,-6,h*.18,-w+2+j,h*.46);
 skirt.l(c[4],-w+2,-4,-5,-3,-6,h*.36,-7,h*.6);
 skirt.l(brass[3],-w+1,-3,0,-1,w*.76,-3);skirt.m(-2,-4,knot);
 if(robe){
   l(c[4],.16,w*.73,.44,w*.37,.86,w*.55);
   l(c[1],.21,-w*.47,.4,-w*.21,.73,-w*.55);
   l(brass[4],.03,-w*.36,.3,w*.11,.5,w*.7);
 }
 // Raw, stepped tears in the sternum. Ribs stay seated on the chest.
 const u=S.at(chest);
 if(![2,7].includes(k)){
   const dy=k===0?1:3;
   u.f(gore[0],-6,dy+2,-1,dy-1,6,dy+1,9,dy+5,5,dy+11,1,dy+16,-3,dy+9,-6,dy+7);
   u.f(gore[2],-4,dy+4,2,dy+1,5,dy+4,4,dy+8,1,dy+13,-4,dy+9);
   for(let j=0;j<3;j++)u.m(-6+j,dy+j*4,rib);
   u.l(gore[3],4,dy+7,4,dy+11,3,dy+13,3,dy+16);
 }
 if([1,3,5,6].includes(k)){
   const g=S.at(gut),v=R(w*.88);
   g.f(r[1],-v,-6,-v+6,-11,5,-10,v,-6,v+2,3,v-2,10,4,13,-6,12,-v+1,7);
   g.f(r[2],-v+1,-5,-v+5,-9,6,-8,v-1,-4,v,4,7,10,-4,10,-v+3,6);
   g.f(r[3],-v+1,-4,-v+6,-9,5,-7,2,-4,-3,-1,-4,6,-v+4,5);
   g.l(r[4],-v+2,-3,-v+6,-7,-2,-7);
   g.m(-v+4,0,boil);g.m(1,-5,spasm);
   g.m(-2,R(sin(t-1)*1.4),entrail);
   g.l(gore[2],4,5,4,11,5,12,5,14+R(2*sin(t)));
 }
}
// Costume damage and secondary motion. The chains hang from a moving
// belt or shoulder, the stitches and scars move with a single limb.
function trappings(S,p) {
 const {k,t,hip,chest,near,gut,fall,s,drive}=p;
 const a=S.at(chest),b=S.at(hip),g=S.at(gut);
 const drop=(joint,x,y,n,r=chain)=>{
   let last=pt(joint,x,y);
   for(let j=0;j<n;j++){
     const q=pt(last,R((1.4*sin(t-.44*j)+drive*2)*(1-fall)),4);
     S.at(q).m(-2,-2,j%2?['nm','om','nm','mm']:r);last=q;
   }
   return S.at(last);
 };
 if(k===0){
   a.m(-10,-8,['...bbcca','..bddecb','..bcab','..ab','...ab']);
   a.m(-11,-4,spasm);return;
 }
 if(k===1){
   a.m(-12,-6,['.nnnnom','nmnnnmmm','mnggggnn','.mnnnmm','..mnom']);
   b.l(gore[1],-9,1,-7,5,-6,12,-7,15);
   drop(hip,-9,-5,4).m(-2,1,['..oo','..on','..on','ngon','mnmn','.mm']);
 }
 if(k===2||k===8){
   const r=k===8?P.blood:D.ghostV, l=R((k===2?30:19)*(1-fall));
   const x=-12+R(4*sin(t-.5)-drive*6);
   b.f(r[1],-8,-7,-3,-3,x+4,l-4,x-3,l-8,x-7,l,x-5,l*.5);
   b.f(r[3],-8,-6,-5,-4,x+1,l-7,x-4,l-10,x-6,l-4,x-4,l*.5);
   b.l(brass[5],-8,-5,x-3,l*.5,x-5,l-6);
   b.m(x-3,l-13,['..v','ggvvg','.gvv','..g','..g']);
   a.l(brass[3],-7,1,-5,9,2,17,9,11);a.l(brass[5],-8,1,-6,9,1,17);
   a.m(-2,14,['..vv','..vg','.gyvg','vyvyvg','.gvg','..vg','..gg']);
   if(k===2)drop(hip,6,-5,4,knot).m(-2,0,['.cc','.dc','bddc','bcbc','.bb','..a']);
 }
 if(k===3||k===5||k===6){
   const w=R(p.W*.88);
   g.l(p.skin[1],-w+2,5,-w+7,8,-1,9,0,8);
   g.l(p.skin[4],-w+4,4,-w+7,6,-6,7);
   g.m(-w+6,-6,['.tt....bb','wrtrrrtrwa','.bbrwwtrrb','..a...ba']);
   g.m(7,-4,['...ww','..wrprw','wwtrrt','wrrtw','wrww']);
   g.m(9,3,['..rp','wrrrw','wrcprw','wrrtw','.wtw','.wrw','..r','..r']);
   g.l(gore[1],0,5,1,10,5,12,9,8,9,6);
   g.l(flesh[3],1,5,2,10,5,11,8,8,8,5);
   const c=S.at(near.sh);
   c.m(-p.q+1,1,['.bb.......','abbab..ab','..aacccbb','....aaaa']);
   S.at(near.el).m(-3,-4,['..wrt','.wprrw','..wtrw','w..ww','wrrw','.r']);
   if(k===6){
     g.m(-15,-9,['..ccba','.bdwcb','bbwkwca','bcwwba','.abb.cdb','....bwkb','.....abb']);
     drop(hip,-9,-5,3).m(-3,-1,['...n','...o','.mnonm','..mn','o..n..o','nnononn','.mmnmm']);
   }else{
     drop(hip,-p.q,-4,5,k===3?knot:chain).m(-3,-1,skull);
     const leg=S.at(p.left.knee);
     leg.m(-3,4,['...bcb','..bcdb','.wcdcb','wrrbb','wrra','..w']);
     if(k===5){
       a.m(-17,-8,['.www','.wrrw...wrrw','..wrswwrrprw','...wrrrrwrrw','....wtw.ww','.www']);
       for(let j=0;j<4;j++)a.m(-16+j*5,-9+j*2,chain);
       g.m(-5,-5,['.www','wrppww','wrsrtrw','.wrrtw','..rtw']);
       g.m(-9,3,['.wrrtww','wrrprrrw','wrrttwwrrw','wrrw..wrsw','wrprrrrww','..www']);
     }
   }
 }
 if(k===4){
   b.m(-8,-6,['.ggg..ggy','gyyvgvyyvg','ggvvgggvg','..gv...vg','..v....g','..g']);
   drop(hip,-5,-3,3,knot).m(-3,-1,fly);
 }
 if(k===7)drop(hip,-10,-6,3).m(-3,0,['.ggg','.onn','monnm','oxxxn','oxzxn','.nnm']);
 if(k===9){
   a.l(P.leather[1],-6,1,-8,12,4,23,8,24);a.l(P.leather[4],-6,3,-6,11,4,21,8,22);
   a.l(P.leather[3],7,4,5,11,-8,21);a.l(brass[5],7,6,5,12,-7,21);
   a.m(-3,12,knot);b.m(-6,-6,['.nonmmmmnnmn','mnmmngvggmmm','mmmngyvvgnnm','.mmnnngmmmm']);
   drop(hip,-7,-4,6);drop(hip,5,-2,3);
 }
}
const visage=[
 '..233443322','..34555444321','.345433443332','23444323334432','23433212222331',
 '2332kkk1233kk1','1231kxxk134xzk','1231kkk233322','..23443221bcca',
 '..12322twwrrww','..12wtcbacbbca','...1wwwwwwww','....wrrwrsw'];
const jaw=['.a.cb.ab.b','1bccbccaac','12wwwtttw','12334432','..12221'];
const broad=[
 '....23444433221','...3455544433322','..344543234444322','.2344322233333432',
 '234332334443234332','233234554443344543','123222111222331122','12321kkxxk1223kxzk',
 '.1221kxxzk23331kk1','.1233322123444322','..123344332342232',
 '...1233322wwtwwwt','...122wtsscbbcabcb','....1wccab.ba..aa','.....wa...a'];
function face(S,p,q=p.head){
 const {s,skin:r,k,fall,load,drive}=p,L=[3,5,6].includes(k);
 const {m,f,l}=S.at(q),gap=R(1+s+load*3+drive*4);
 if(fall>.78){
   m(-6,-7,['..233443321','.3445432tt1','2344332wrrw','2332121bccca','123kkk22wwt','121kkk1cbbba','.122332wwtw','..1111'],r);
   return;
 }
 f(r[1],-7,-3,2,-6,6,6,-4,12,-9,8);
 m(L?-8:-6,L?-9:-7,L?broad:visage,r);
 m(L?-1:-2,L?5+gap:4+gap,jaw,r);
 m(-5,-6,boil);
 if(k===1||k===5||k===9){
   m(-6,-1,['.wtt','wsprw','wttrw','.rw','.rt','..r']);
   l(gore[3],6,5,7,8,7,12+gap);
 }
 if(k===3||k===5){
   m(-9,1,['.rrww','wrpprw','wtsrrw','.wtww']);
   m(-8,5,['..gvv','vyg.g','vg..v','.gvg']);
 }
}
function blaze(S,pos,t,r=sea,h=14){
 const {f,l}=S.at(pos),a=R(sin(t)*3),b=R(cos(t)*3);
 f(r[1],-5,-1,-5,-6,-3,-4,-4+a,-h+4,-1,-h+7,a,-h-2,3,-8,5+b,-12,5,-3,2,1,-3,1);
 f(r[3],-4,-1,-3,-6,-1,-4,a,-h,2,-6,4,-7,3,-1,0,1);
 f(r[5],-2,-1,0,-7,2,-3,1,0);
 l(r[4],a+1,-h-3,a+2,-h-5);
}
function trail(S,start,end,r,drop,t){
 const path=Array.from({length:17},(_,j)=>{const q=j/16;return pt(lerp(start,end,q),0,sin(PI*q)*(drop+3*sin(11*q+t)));});
 S.cord(path,r,2);return path;
}

// The spinal tail trails behind the stump. The upper and lower traps slide
// on a bloodied ratchet and slam shut around the intruder's shins.
function jawjack(S,p,hit){
 const {chest,t,load,drive,u,fall}=p;
 const jawX=[1,8,20,33,42,40,34,23,14,9,4,1][u]||0;
 const base=pt(chest,7+jawX,-3-5*load+2*drive);
 const {f,l,m}=S.at(base);
 if(jawX)trail(S,chest,base,flesh,3,t);
 const pull=R(10*load+drive*5)+(u>=1&&u<4?8:0);
 const d=R(pull*(1-fall));
 f(gore[0],-10,-6,-4,-10-d,14,-4-d,7,0,15,9,-4,11,-9,6);
 m(-11,-10-d,['....23455443211','..23443455443321','.33443ttwrrts442','23443spwwwwrpt321','23322tttwwts32222',
 '12333444433443332','.12321kkxzk2221kkx','.12222kkxxk12322k1','...12333333224443','....1121tttsrrrww'],p.skin);
 m(-5,-d,['..nnnoooooooooooonnn','mnomnnnnmmmnmmnnnnnnoon','mmnmmmmmmmmmmmnmmmmmmmn','..kcckaacbkbddbccab.bcb','...bb..ab..aba.a.a...a','....a...a...a']);
 m(-5,4,['...a...a...a...a..a','..aba.bca.bca.ab.cb','..cbbacccbccbcbbccba','mmmmmnnmmnnmmnnmmmnnmm','noonnnnnnmmnmnnnnnnmm','..mmmmmmvvvvvvvmm','.....mmmmmmmmm']);
 m(-9,-1,['..nnoon','.nngvgmm','mngyyvgm','mmgvvggm','.mmggmm','..mmmm']);
 l(gore[3],9,1-d,10,3-d,10,5-R(d*.4));m(8,9,spasm);
 if(u>=1&&u<=7){
   hit(base[0]+7,base[1]-d,22,10);hit(base[0]+7,base[1]+6,22,9);
   if(u===4||u===5)for(let j=0;j<4;j++)l(bone[5],13+j*3,2,18+j*3,1-j*3);
 }
}
function tail(S,p){
 const {hip,t}=p, path=trail(S,hip,[-40,-4],flesh,2,t);
 path.forEach(([x,y],i)=>{if(!(i%2))S.at([x,y]).m(-3,-3,['.bccba','cdeccca','.abcb','.bcca','..ab']);});
 S.at(hip).m(-14,-3,entrail);S.at(hip).m(-19,-1,entrail);
}
function gutspool(S,p,hit){
 const {m,f,l}=S.at(p.head),r=P.leather;
 // Slaughterman's laced mask and stained apron.
 f(r[1],-11,3,-9,-7,-6,-11,2,-11,9,-7,10,-4,5,-5,-4,-3,-6,5,-9,8);
 f(r[3],-9,0,-8,-6,-5,-10,3,-10,7,-7,0,-7,-6,-5);
 l(r[5],-9,-4,-6,-9,1,-10);m(-6,-8,['bb..bb.b','.aa..aaa']);
 m(-2,1,['.nnnoonmm','nnmmmmnmnn','mngmmgmmgm','mmnmmnmmnm','.mmnmmnmm','..mmmmmm']);
 const a=S.at(p.hip);
 a.f(D.parch[1],-7,-3,6,-3,10,13,8,18,1,15,-7,18);
 a.f(D.parch[3],-6,-2,4,-3,7,10,4,15,-2,10,-6,14);
 a.m(-5,6,spasm);a.l(gore[2],-1,6,0,11,0,16);
 const reel=S.at(p.gut);
 reel.m(-6,-7,['...mnnnonmm','..mgvvvgggnn','.mgvwrwrwwgm','mgvwtsrtswwgm','mvwtpprrpprwm','nvwsprwwsrrwg','nvwrrwgvgtswg','mgwsrwvygtswg','mgwwrrggwsswg','.mgwtrrssrwg','..mgwwwwwwgm','...mggggggm']);
 const {u,t}=p,ori=pt(p.gut,6,0);
 const out=[5,21,46,74,103,123,128,110,85,65,42,17][u]||0;
 const end=out?[out+8,-R(36-15*sin(u*.52))]:pt(p.gut,12,-1+sin(t)*3);
 const whip=trail(S,ori,end,flesh,out?3:6,t);
 whip.forEach(([x,y],i)=>{if(i%3===2&&out)S.at([x,y]).m(-2,-2,['.trtw','rpssr','wrrw']);});
 const h=S.at(end);
 h.m(-6,-8,['..nnoonnm','....nnooonm','......mnooom','.......mmooom','.........mnom','..ggg.....mnon','.vyvg.....mnon','mngggm....mnom','..nnmm...mnom','...nnnmmmnom','....mnonoonm','.....mmnnm','.......mm']);
 if(out>17){
   hit(end[0],end[1]-2,19,12);
   h.l(gore[3],-13,1,-4,0);h.l(iron[5],-10,-3,1,-6);
 }
}
function candles(S,p){
 const {m,f,l}=S.at(p.head);
 f(D.parch[1],-9,0,-10,-7,-5,-10,6,-9,10,-5,6,-4,4,-1,-4,-2,-6,10,-10,5);
 m(-9,-6,['ccddedddeddddddcb','bccddcbbbccdbccca','bbccdb...bcdb.cb','bcccb.....cc..ca','accb......bc..b','bca........b','bc','bb']);
 m(-4,6,['bccdbcbcccba','accbbbcdccb','..bb.bccca','...b..bcc','......abc','.......b']);
 l(brass[5],-10,7,-5,13,4,15,9,9);
 if(p.fall>.68)return;
 for(const [x,h] of [[-7,14],[0,20],[7,12]]){
   f(D.parch[3],x-2,-5,x-2,-h,x+2,-h+1,x+2,-5);
   l(D.parch[5],x-1,-h+1,x-1,-6);l(D.parch[1],x+1,-h+2,x+1,-6);
   blaze(S,pt(p.head,x,-h),p.t*3+x,sea,9+R(6*p.load));
 }
}
function waxvicar(S,p,hit){
 candles(S,p);
 const {u,t,load}=p;
 for(const hand of [p.far,p.near]){
   if(load>.2||u>=0&&u<9)blaze(S,pt(hand.wrist,3,0),t,sea,10);
 }
 if(!p.cast)return;
 const a=S.at();
 for(let j=0;j<5;j++){
   const x=28+j*25,v=u-2*j;
   if(p.i>=3&&v<0){
     a.l(sea[2],x-8,-2,x-2,-4,x+7,-2);a.l(sea[4],x-3,-2,x+4,-2);
   }
   if(v<0||v>6)continue;
   const h=[9,22,37,40,29,14,6][v];
   blaze(S,[x,-3],v*1.2,sea,h);
   blaze(S,[x-6,-2],v*.7,sea,h*.67);
   blaze(S,[x+6,-2],v*1.4,sea,h*.8);
   if(v<=4)hit(x,-h*.44,18,h*.88);
 }
}
function tollhusk(S,p,hit){
 const {u,t,load,fall}=p,anchor=pt(p.head,1+R(4*sin(t)),-1-6*load);
 const {f,l,m}=S.at(anchor),r=brass;
 f(r[0],-21,5,-15,-2,-13,-16,-8,-23,4,-24,12,-18,15,-5,22,4,21,10,-19,10);
 f(r[2],-19,4,-14,-3,-12,-16,-7,-21,4,-22,10,-17,14,-3,20,6,-18,6);
 f(r[4],-17,4,-13,-6,-11,-15,-7,-20,1,-21,-3,-13,-3,-8,-5,2);
 f(r[5],-13,0,-11,-12,-8,-17,-5,-19,-8,-9,-9,-1);
 l(sun[4],-12,-8,-10,-16,-6,-19);l(r[5],6,-19,9,-15,12,-5);
 for(let j=-2;j<=2;j++)m(j*5-1,-11,['.gv','vyvg','.gg']);
 m(-4,-20,['...vg','..gyvg','..vgvg','.ggggvg','.vgggv','..ggg']);
 l(r[1],8,-16,6,-13,9,-11,6,-7,9,-5);l(r[5],9,-16,7,-13,10,-11);
 for(let j=-2;j<=2;j++)m(j*6-1,-3,['.gv','vyvg','.gg']);
 l(r[1],-13,-5,-3,-6,5,-6,13,-5);
 l(r[6],-14,-4,2,-5,14,-4);l(r[5],-18,2,-4,1,15,1,19,4);
 f(r[1],-19,5,18,5,12,11,-14,11);
 f(I,-16,6,-3,5,17,6,10,9,-11,9);
 m(-5,-29,['...gvvv','..vyggvg','.vg...vvg','.vg...gvv','ggvvvvvvgg','vyyvvvvgvg']);
 m(-4,4,skull);l(gore[3],3,11,4,16,4,18+R(2*sin(t)));
 if(fall<.6){
   l(iron[4],0,13,R(5*sin(t)),19);m(-2+R(5*sin(t)),18,knot);
 }
 if(u<0||u>12)return;
 const x=20+u*11,h=R(16+8*sin(u*.85)),a=S.at([x,-1]);
 for(let j=0;j<3;j++){
   const z=5*j;
   a.f([brass[3],sun[4],sun[2]][j],-z-11,0,-z,-h,-z-4,-h-8,-z+5,-h+1,-z+9,-5,-z+6,0);
   a.l(sun[5],-z-8,-1,-z+1,-h,-z,-h-3);
 }
 a.m(5,-6,mite);a.m(0,-h-10,mite);
 if(u<12)hit(x,-h*.45,18,h*.9);
}

function hive(S,p){
 const pos=pt(p.chest,-12,-7+p.fall*7),{f,l,m}=S.at(pos),r=D.hemp;
 f(r[0],-19,5,-22,-5,-17,-19,-7,-26,5,-25,14,-18,19,-5,16,9,7,20,-10,17);
 f(r[2],-18,4,-21,-6,-16,-18,-7,-25,5,-24,13,-17,17,-5,15,9,5,18,-10,16);
 for(let j=0;j<6;j++){
   const w=[10,15,18,19,16,12][j],y=-22+j*6;
   f(r[1],-w,y+5,-w+3,y-1,w-3,y,w,y+4,w-3,y+7,-w+2,y+7);
   f(r[3],-w,y+4,-w+4,y,w-6,y+1,w-2,y+4,w-9,y+5,-w+1,y+5);
   l(r[5],-w+2,y+3,-w+5,y+1,-2,y+1);
   for(let u=-w+4;u<w-4;u+=7)m(u-2,y+1,['.vggg','vgwwg','gwwwg','.wwg']);
 }
 for(const [x,y]of[[-13,-10],[-7,-15],[-17,1],[-10,-3]])m(x,y,['..vvv','.vgkkg','vgkkkgg','ggkkkg','.gggg']);
 for(let i=0;i<5;i++){
   const angle=p.t*2+i*1.27;
   m(R(23*cos(angle))-4,R(23*sin(angle))-4,fly);
 }
}
function hivesexton(S,p,hit){
 const {u,t}=p,{m,f,l}=S.at(p.head);
 m(-8,-10,['...gggvvvvvvv','..gvvvygvgyvvgg','.ggvyyvvvvggvggg','ggvvgvgmgvgvgvggg','ggvgvvvvvvgggggggggg','gvgvvvvyyyyyyyyyvvvg','gggggggggggggggggggg']);
 m(-6,-3,['baba...ab','b.aa...ba','a.ab...aa','a..a...ba','b..b....a','b..a....b']);
 m(-2,6,fly);
 if(u<0||u>14)return;
 const x=R(-9+u*12),y=R(-39+14*sin(u*.47-.7));
 for(let i=0;i<11;i++){
   const j=t*4+i*2.4,dx=R((9+i)*cos(j)),dy=R((6+i)*sin(j)),a=S.at([x+dx,y+dy]);
   a.m(-3,-3,(u+i)%2?fly:['..bb.ab','..cdcb','kkgygkk','..vgk','...a']);
   if(i<7&&u>=2&&u<14)hit(x+dx,y+dy,8,7);
 }
}
function coffin(S,p){
 const a=pt(p.chest,-16-p.fall*11,0),{f,l,m}=S.at(a),r=D.ebony;
 f(I,-16,18,-26,-35,-16,-49,9,-52,22,-42,23,15,6,31);
 f(r[3],-15,17,-25,-34,-15,-48,9,-51,21,-41,21,14,6,29);
 f(r[1],-11,12,-19,-33,-12,-44,8,-47,17,-38,17,11,6,24);
 l(brass[5],-15,14,-23,-34,-14,-47,9,-49,19,-40,19,-2);
 l(r[5],-19,0,-24,-34,-15,-46);l(brass[2],-9,15,-17,-32,-10,-43,6,-46);
 for(let j=0;j<4;j++)m(-24+2*j,-33+j*11,knot);
 m(-8,-55,['..gvyvg','..gvvvg','gvyvyvvvg','ggvvyvggg','...vvg','...vg','...vg']);
 for(const [x,y] of [[-10,-38],[4,-40],[-3,-26],[-12,-16],[8,-23],[-10,-6]]){
   const dy=R(2*sin(p.t*2+x));m(x-3,y+dy,skull);
   m(x-2,y+10+dy+R(p.load*4),['bcbcba','abbba','.aaa']);
   l(gore[2],x,y+12+dy,x-1,y+15+dy);
 }
 m(-24,-23,palms,D.bone);m(-18,-41,palms,D.bone);m(10,-37,palms,D.bone);
}
function pallchoir(S,p,hit){
 const {u,head,load}=p;
 const {m,l}=S.at(head);
 m(-10,-12,['..nm..nm...nm..nm','..nv..vy...yv..vn','..nvg.gvgggvg.gvg','..ngggvvggvvggvggg','..gvyyvvvvvvvvvyg','..mmmnnnommnnnomm']);
 m(-10,0,['..ggg','..vyv','...v','..gyg','..gvv']);
 if(!p.cast)return;
 for(let j=0;j<3;j++){
   const k=u-2*j, force=[.17,.47,.82,1,1,.87,.52,.18][k]||0;
   const a=pt(p.chest,-19+j*9,-28-j*6);
   // The dead climb out through the mouth of the coffin. Reveal the
   // forearms first and lock the exposed elbow once the hand comes down.
   const show=Math.min(1,(p.i-1)/4,(21-p.i)/4);
   if(show<=0)continue;
   const b=lerp(pt(a,(15+7*load)*show,-(8+7*load)*show),[41+j*31,-17-j*11],force);
   const bent=pt(lerp(a,b,.56),7*show,-10*show-16*force);
   const el=lerp(bent,ikp(a,b,40+j*9,56+j*6,-1).mid,force);
   if(force>.2){
     const q=lerp(el,b,.45);
     S.at(q).m(-4,-2,['..abbc','.abbccc','abccaabb','abwwwabb','..wrrw']);
   }
   link(S,a,el,5,D.boneAsh,false);link(S,el,b,4,bone,false);
   S.at(el).m(-4,-2,spasm);
   const joint=lerp(el,b,.55);
   S.at(joint).m(-3,-2,['...bbc','.abccca','bccbab','aawrrw','..wrr','...r','...r']);
   S.boneAt(el,b).l(gore[2],.08,3,.44,1,.73,2,.89,0);
   const hand=S.at(b);
   hand.m(-4,-4,['..23344332','.34554334432','2344332344331','2332233323221','1221121121211','121bcb1bc1ab1','1b1acb1ac1cb1','1cb1bba.ab.ab','..b..a...a'],D.boneAsh);
   if(force>.36){
     hit(b[0]+2,b[1],17,14);
     hand.l(P.smear[2],-15,-8,-3,-6,5,-5);hand.l(P.smear[1],-10,2,-2,4);
   }
 }
}
function brineclaw(S,p,hit){
 const {u,t,head,far}=p;
 const h=S.at(head);
 h.m(-10,-12,['.....12223333321','..1233444334443321','.123333222223344332','1233221111111233332','1222112222222222221','..gggggggggggggggg','...vvvvvyyyvvvvvvggg','.........11111111111'],P.frost);
 h.m(-9,-6,['.cdb..cdb','bdwdbcdwb','bwwcacwwa','.aba..bb']);
 for(let j=0;j<4;j++){
   const x=2+j*3;
   h.l(D.ecto[2],x,4,x-1,10,x-2+R(2*sin(t+j)),15+j);
   h.l(D.ecto[4],x-1,5,x-2,10,x-3,13+j);
 }
 const a=pt(far.wrist,0,1), {f,l,m}=S.at(a),r=E.crab;
 const gap=R(3+2*p.s+10*p.load+(u>=0&&u<=3?13:0));
 f(r[0],-11,-3,-10,-11,-3,-16,8,-16,16,-9,15,7,7,14,-5,11,-11,5);
 f(r[2],-10,-4,-8,-11,1,-14,9,-13,14,-7,12,5,5,10,-4,9,-10,3);
 f(r[4],-9,-6,-5,-12,4,-13,10,-8,2,-6,-3,1,-7,2);
 l(r[5],-8,-8,-4,-12,3,-12);m(-6,-6,boil);
 for(const side of [-1,1]){
   const y=side*gap;
   m(-4,side*9,['.34432','3455432','243332','.221'],r);
   l(r[1],0,side*2,5,side*5,10,side*5);
   f(r[1],6,side*7,10,y+side*10,23,y+side*9,34,y,24,y+side*4,12,side*2);
   f(r[3],7,side*7,11,y+side*9,22,y+side*8,31,y+side*2,16,y+side*4,13,side*4);
   l(r[5],10,y+side*8,19,y+side*8,29,y+side*3);
   for(let j=0;j<3;j++)f(bone[3],13+5*j,y+side*4,16+5*j,y+side*4,14+j*5,y);
 }
 if(u>=3&&u<=8){
   hit(a[0]+3,a[1],21,21);
   if(u===3||u===4){
     S.boneAt(far.sh,a).f(P.smear[2],-.18,2,.82,-6,1.06,-3,.68,-2);
     for(const j of [.02,.32,.54,.79]){
       const q=lerp(far.sh,a,j);hit(...q,15,14);
     }
   }
   for(const side of [-1,1])hit(a[0]+21,a[1]+side*(gap+4),23,9);
   if(u===4||u===5){l(bone[5],23,0,40,-4);l(P.smear[3],28,1,36,6);}
 }
}
function bubble(S,pos,r){
 const {m}=S.at(pos);
 m(-6,-6,['....344443','..3455444432','.345543334432','.354332233432','34533222223432','34322233222332','34322232222342','34222222222332','.332222332343','.233332223432','..2333344432','....233332'],r);
}
function glasslung(S,p,hit){
 const {head,chest,gut,load,t,u}=p;
 const h=S.at(head),r=D.bile;
 h.m(-10,-13,['...233333322','..23444444321','..34443333321','..23333222221','..gvvvvvvvvgg','122233344444332221','1111122222222221111'],D.ebony);
 h.m(-3,-4,['.mnnmmmnnoonm','mnxxnmnoxzxxnm','mnyxnmmoxxxnnm','.mnnmmmonnmm','..abcdddddcbba','...bccdddddcccbba','....abbbbcccddcccb','.....aaaaaabcccccbb','...........aaabbccb','................abb']);
 const jar=pt(chest,-8,8);
 trail(S,pt(head,2,3),jar,iron,6,t);
 const {m,l,f}=S.at(gut);
 m(-11,-14,['....nnnoooonnnnmm','....mmnnnnnnnmmmm','....gvvvvvvvvvggg','...nnonmmmmmmnnonn','..noo..........monm','.no..............nom','.on...............on','om.................on']);
 f(iron[2],-10,-6,-6,-10,6,-10,11,-5,11,8,5,12,-6,12,-10,7);
 f(r[1],-9,-5,-5,-9,4,-9,9,-5,9,8,4,11,-6,10,-9,5);
 const y=-R(2+5*load+2*sin(t));
 f(r[3],-9,y,0,y-2,9,y+1,8,7,5,10,-6,9,-9,5);
 l(r[5],-8,y,-3,y-1,1,y-1,8,y+1);
 m(-6,0,['...ryy','.wtppprw','wrssprtrw','wrprrwwrw','.wrrrrsw','..wrtrw','...wrr','....w']);
 l(iron[5],-9,3,-9,-5,-6,-8);l(iron[6],-7,1,-7,-3,-5,-5);
 l(brass[5],-9,10,-3,12,6,12,10,9);
 for(let j=0;j<3;j++)m(3+j*2,y-2-R(2*sin(t+j)),['xx','zx']);
 for(let j=0;j<3;j++){
   const a=u-j*2;
   if(a<0||a>10)continue;
   const x=R(23+a*12), y=R(-44-j*2+36*a/10-17*Math.abs(sin(a*.64)));
   const q=[x,y],z=S.at(q);
   if(a===10){for(let n=0;n<5;n++)z.m(12*cos(n*1.28),9*sin(n*1.28),['.xx','xzx','xx']);continue;}
   bubble(S,q,r);hit(x,y,12,11);z.m(-12,-3,['.xx','xzx','xx']);
 }
}

function rednotary(S,p,hit){
 const {chest,near,fall,t,load,u}=p;
 const stump=pt(chest,2,-4),a=S.at(stump);
 a.m(-10,-6,['........wrrw','.......wtcbrw','......wrbcbsrw','....wtsswrwtrrw','..wrrrpprrrtsrrsw','..wwwtrrrrrrwwwww','b..bb.aaabbb..bb..b','cdcbcbdcbbdcbdccbcc','acdccdbcccbccddbcca','..abccdbcccdbccba','....aabcddccba']);
 a.m(-3,6,knot);
 a.l(gore[2],4,0,5,4,5,9);
 const sling=[0,6,20,42,73,98,112,116,111,103,92,73,51,25,8,1][u]||0;
 const resting=pt(near.wrist,15+5*load,3-5*load);
 let pos=sling?lerp(resting,[117,-20-R(15*sin(u*.5))],sling/116):resting;
 if(p.dead)pos=[R(13+p.i*3),-R(8+Math.abs(sin(p.i*.61))*(16-p.i))];
 const path=trail(S,stump,pos,flesh,p.dead?9:6+7*sin(t),t);
 if(!p.dead)path.forEach((q,j)=>{if(j%2===0)S.at(q).m(-1,-1,['.bc','cdb','.ab']);});
 face(S,p,pos);
 const hat=S.at(pos);
 hat.m(-10,-12,['.....2222222222','...23344444433322','..3444544444333321','.23433333333332221','122222211111222221','..ggvvvvvvvvvggggg','...gggggvyyvgggggg'],P.blood);
 hat.m(-10,-16,['..cc','.cddc','..bcdc','...bcdc','...bcbc','....bb']);
 if(sling>15){
   hit(pos[0],pos[1],15,17);
   if(u===2||u===3)for(const q of path.slice(1))hit(...q,8,8);
   hat.l(gore[3],-17,-1,-10,-2,-7,0);
   hat.l(P.smear[1],-14,4,-9,4);
 }
}
function rackwalker(S,p,hit){
 const {head,t,u,load,fall}=p;
 const {l,m,f}=S.at(head);
 f(iron[1],-9,-11,-4,-15,6,-15,10,-11,10,10,-8,11);
 m(-5,-6,visage,p.skin);
 for(let j=-8;j<11;j+=4){
   l(iron[2],j,-11,j+1,9);l(iron[4],j,-11,j,8);
 }
 l(iron[5],-8,-10,-3,-14,6,-14,9,-11);l(brass[5],-9,-9,0,-10,10,-9);
 l(brass[4],-8,8,1,9,10,8);m(-2,-3,['.yy..xx','xx...xy']);
 for(let j=-1;j<=1;j++){
   const x=j*7;
   f(bone[2],x-2,-12,x+j*5,-19-(1-Math.abs(j))*4,x+2,-12);
   l(bone[4],x-1,-13,x+j*5,-18-(1-Math.abs(j))*4);
 }
 for(const [j,arm] of [p.far,p.near].entries()){
   const a=arm.wrist,v=u-j*5;
   const phase=R(12*sin(t+j*3));
   const angle=v>=0&&v<=8?[138,109,86,62,37,18,6,13,23][v]:
     j&&u>=0&&v<0?124+3*u:34+phase+91*load;
   const tip=snap(add(a,dir(angle),j?36:40)),q=S.boneAt(a,tip);
   q.f(iron[1],-.1,-4,.15,-8,.54,-9,.81,-6,1,0,.68,-2,.42,-2,.1,4);
   q.f(iron[4],0,-4,.22,-7,.54,-8,.78,-5,1,0,.76,-3,.48,-4,.26,-3,.11,3);
   q.l(iron[6],.12,-5,.35,-8,.54,-8,.73,-6,.97,-1);
   q.l(gore[3],.48,-3,.67,-3,.87,-1);q.m(.14,-4,boil);
   if(v>=0&&v<=5){
     if(j&&v===4){
       const q=lerp(arm.el,a,.19);
       S.at(q).m(-5,-3,['..nnon','.onnonom','nmmngnnom','.mmmmmm']);
       hit(...q,15,13);
     }
     const list=[],inside=[];
     for(let z=0;z<=12;z++){
       const d=dir(angle+z*4);
       list.push(...snap(add(a,d,39)));inside.unshift(...snap(add(a,d,39-(12-z)*.47)));
     }
     const w=S.at();w.f(P.smear[1],...list,...inside);w.l(P.smear[3],...list);
     for(let n=0;n<4;n++){
       const b=lerp(a,tip,n*.27+.12);
       hit(b[0],b[1],12,12);
     }
   }
 }
}
const actions=[jawjack,gutspool,waxvicar,tollhusk,hivesexton,pallchoir,brineclaw,glasslung,rednotary,rackwalker];
function ruin(S,p,top){
 const {k,i,hip,t,head,light,fall,chest}=p,a=S.at(),end=head[0]+12;
 if(!top){
   if(i<5)return;
   const w=Math.min(50,(i-4)*6);
   a.f(gore[0],-w,0,-w+3,-3,-6,-6,11,-8,w,-5,w+15,-2,w+13,0);
   a.l(gore[2],-w+3,-2,-w+14,-3,10,-3,w+5,-2);a.l(gore[4],w-7,-3,w,-3);
   return;
 }
 if(i>1&&i<12){
   for(let j=0;j<8;j++){
     const age=i-2,dx=(j-3)*age*1.4,dy=-age*(j%4+2)+age*age*.58;
     a.m(chest[0]+dx,chest[1]+dy,j%3?['.rr','rRrt','wrt']:boil);
   }
 }
 if(i>=6){
   a.m(hip[0]-4,-7,entrail);a.m(hip[0]+8,-6,entrail);
   if(k===1||k===5)a.m(hip[0]+21,-8,entrail);
 }
 if(k===1&&i>=5){
   const q=[(i-4)*5,-6-R(Math.abs(sin(i*.67))*(15-i)*2)];
   trail(S,hip,q,flesh,3,t);a.m(q[0]-5,q[1]-3,entrail);
 }
 if(k===6&&i>3&&i<14)for(let j=0;j<4;j++)a.m(chest[0]+16+(j-1)*i*2,-6-R(Math.abs(sin(i*.46+j))*(15-i)*3),['.334','34443','23431','.121'],E.crab);
 if(k===0&&i>=6)for(let j=0;j<5;j++)a.m(head[0]+(j-1)*(i-4),-4-R(Math.abs(sin(i*.5+j))*(16-i)*2),['.on','nnm','bb','a']);
 if(k===4&&i>3)for(let j=0;j<9;j++)a.m(chest[0]+(j-4)*(i-2),-32-(i-3)*(j%3+3),fly);
 if(k===2&&i>=5&&i<15)for(let j=-1;j<=1;j++)blaze(S,[head[0]+j*9,head[1]-(i-5)*4],t+j,sea,18-i);
 if(k===7&&i>3&&i<12)for(let j=0;j<4;j++)bubble(S,[chest[0]+(j-2)*i*2,chest[1]-i*(j%2+1)],D.bile);
 if(k===5&&i>6)for(let j=0;j<3;j++)a.m(-10+j*18+(i-7)*(j-1)*3,-11-R(Math.abs(sin(i*.5+j))*(15-i)*3),skull);
 if((k===3||k===9)&&i>5){
   for(let j=0;j<6;j++){
     const x=hip[0]+(j-2)*(i-3), y=-3-R(Math.abs(sin(i*.5+j))*(16-i)*2);
     a.m(x,y,k===9?chain:knot);
   }
 }
}
export function paint(k,clip,i){
 const img=new Img(346,188),p=solve(k,clip,i),S=studio(img,p.light),boxes=[];
 const hit=(x,y,w,h)=>{
   const top=R(y-h/2),height=Math.min(R(h),-top);
   if(height>0&&!p.dead)boxes.push([R(x-w/2),top,R(w),height]);
 };
 if(p.dead)ruin(S,p,false);
 if(k===0)tail(S,p);
 if(k===4)hive(S,p);
 if(k===5)coffin(S,p);
 arm(S,p,true);
 if(k){legs(S,p,true);legs(S,p,false);}
 trunk(S,p);trappings(S,p);arm(S,p,false);
 if(k!==0&&k!==8)face(S,p);
 actions[k](S,p,hit);
 if(p.dead)ruin(S,p,true);
 const tip=pt(k===1||k===7?p.gut:k===4?pt(p.chest,-11,-11):k===8?p.near.wrist:
   k===6||k===9?p.far.wrist:k===3?pt(p.head,0,-17):k===5?pt(p.chest,13,-44):p.head,7,-4);
 if(p.cast&&i===5){
   const {l,f}=S.at(tip),a=ENV.gold;
   f(a[4],-6,0,-1,-1,0,-7,1,-1,6,0,1,1,0,6,-1,1);
   l(a[5],-3,0,3,0);l(a[5],0,-3,0,3);
 }
 img.d.fill(0,oy*img.w);
 img.outline(I,{only:(x,y)=>y<oy});
 const b=img.bounds();
 if(!b||b.x<1||b.y<1||b.x+b.w>=img.w)throw Error('clipped '+[k,clip,i]);
 const st=wakeFamilies[k>>1].kinds[wakeIds[k]];
 const body=[R((p.chest[0]+p.hip[0])*.5),Math.max(18,st.h+R(-p.hip[1]-p.H+2*p.load-3*p.drive))];
 return {img,ox,oy,boxes,p,body,tip:[tip[0]-2,tip[1]-2,4,4]};
}
export function bakePair(pair){
 const atlas=new Atlas(1450),kinds={};
 for(const k of [pair*2,pair*2+1]){
   const id=wakeIds[k],kind=kinds[id]={_polish:false};
   const [, , , , , , , , ,pace,adv]=builds[k];
   const speed=[3,3,4,4,3,4,3,3,3,3][k];
   const tracks={
     idle:[12,5,true],walk:[16,pace,true],jump:[3,[4,5,5]],land:[3,[3,3,3]],
     cast:[22,[4,4,4,4,4,3,...Array(12).fill(speed),4,4,4,4]],
     hurt:[4,[2,3,3,4]],death:[16,[3,3,4,3,3,3,3,4,3,3,3,3,3,4,6,14]]
   };
   for(const [name,[length,dur,loop=false]] of Object.entries(tracks)){
     const clip=kind[name]={frames:[],dur,loop};
     if(name==='cast')Object.assign(clip,{tell:5,hold:[13,15,18,18,14,20,14,13,15,16][k],strikes:{},body:[]});
     if(name==='walk')Object.assign(clip,{adv:Array(length).fill(adv),contact:{}});
     for(let i=0;i<length;i++){
       const {img,ox,oy,boxes,body,p,tip}=paint(k,name,i),key=id+'_'+name+i;
       atlas.add(key,img,{ox,oy});clip.frames.push(key);
       if(name==='cast'){
         clip.body.push(body);
         if(i===5)clip.tip=tip;
         if(boxes.length)clip.strikes[i]=boxes;
       }
       if(name==='walk'&&(i===0||i===8))clip.contact[i]=k===0?(i?p.near:p.far).wrist[0]:(i?p.left:p.right).end[0];
     }
   }
 }
 return {atlas,meta:{kinds}};
}
