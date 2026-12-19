// The Rootmaw lives in the bank. Each plate, leg and jaw is drawn at native resolution.
// First draw the far legs, then the overlapping plates, then the hooked front legs.
import { Img, ball, tube } from './_wild.mjs';
import { INK as ink, FOES_BEASTS as P } from '../palette.mjs';

const shell = P.slag, joint = P.scorp, bone = P.quill;
const stone = [ink, P.claw[1], P.claw[2], P.eye[0], P.eye[1], P.eye[2]];
export function bakeRootmaw(atlas) {
  // One ramp step down for the part beneath the roots. Only the creature
  // changes value here, including when the player is inside the tunnel.
  const shade = new Map();
  for(const ramp of [P.spider,shell,joint,bone,P.acid,P.ember,P.thorn,P.pink,stone])
    ramp.forEach((c,i)=>shade.set(c,ramp[Math.max(0,i-1)]));
  const add = (name, paint) => {
    const im = new Img(96,96), at = (x,y) => [48+x,48+y];
    const poly = (c,...points) => im.poly(points.map(p => at(...p)),c);
    const line=(color,x,y,u,v)=>im.line(48+x,48+y,48+u,48+v,color);
    paint(im,at,poly,line);
    atlas.add('rm_'+name, im.outline(ink), {ox:48,oy:48});
    if(name==='glob') return;
    const dark=Img.from(im);
    for(let i=0;i<dark.d.length;i++)dark.d[i]=shade.get(dark.d[i])??dark.d[i];
    atlas.add('rm_'+name+'_shade',dark,{ox:48,oy:48});
  };
  for (const form of ['sleep','live','acid','dead','tunnel']) {
    const dead = form==='dead', low = form==='tunnel', awake = low||form==='live'||form==='acid';
    const R = dead ? stone : awake ? shell : joint;
    const gland = dead ? stone : awake ? P.acid : P.thorn;
    // The last pair of legs sweeps back past two narrowing rings of armour.
    if(!low) add('tail_'+form,(im,p,poly)=>{
      const horn = dead ? stone : bone;
      const curl = dead ? 0 : awake ? 7 : 3;
      tube(im,[p(-8,-1),p(-18,-3),p(-27,-4-curl),p(-35,-3-curl)],[6,5,4,2],R);
      tube(im,[p(-32,-4-curl),p(-38,-1-curl),p(-41,3-curl)],[3,2,1],horn);
      tube(im,[p(-8,1),p(-18,5),p(-27,8),p(-34,7)],[7,5,4,2],R);
      tube(im,[p(-32,7),p(-37,5),p(-39,2)],[3,2,1],horn);
      for(const [x,r] of [[-12,5],[0,7]]) {
        ball(im,p(x,1),8,r,R,{bias:-.16});
        poly(R[2],[x-9,-r-2],[x+1,-r],[x+6,-2],[x-2,3],[x-6,1]);
        poly(R[4],[x-8,-r-1],[x+1,-r],[x+4,-r+3],[x-3,-r+2]);
        ball(im,p(x+1,1),2,2,gland);
      }
    });
    // A segment consists of a dark abdominal fold, a fluted dorsal shield,
    // a lateral spine and an inset breathing slit. The three profiles overlap.
    if(!low) for (let v=0;v<3;v++) add('plate_'+form+v,(im,p,poly,line)=>{
      const crest=awake?[0,-2,5][v]:-2, y=-10-crest;
      poly(P.spider[1],[-10,-4],[-5,-8],[6,-7],[10,0],[7,7],[1,10],[-6,9],[-11,3]);
      poly(P.spider[3],[-9,2],[-1,6],[7,3],[3,8],[-5,7]);
      line(P.spider[4],-5,7,-1,8);
      poly(R[1],[-12,y],[-3,-8],[1,-10],[7,-8],[9,-4],[8,2],[2,7],[-5,4]);
      poly(R[3],[-12,y],[-4,-8],[1,-10],[7,-8],[8,-4],[3,-4],[-4,1],[-6,-3]);
      poly(R[4],[-10,y+1],[-2,-8],[1,-10],[7,-8],[2,-7],[-3,-4]);
      if(v!==1) line(R[5],-11,y+1,-5,-7);
      line(R[5],-3,-8,1,-10);
      poly(R[2],[-7,-6],[0,-6],[6,-8],[4,-5],[-2,-2]);
      line(R[4],-4,-3,2,-6);
      if(v===1)line(R[4],-4,-7,3,-9);
      line(R[4],1,-10,5,-9);
      if(awake)line(R[6],-2,-8,0,-9);
      // Recessed slot with chitin louvres. Tall rings carry a backward hook.
      poly(ink,[-5,1],[2,-4],[7,-4],[5,1],[-3,4]);
      line(gland[awake?4:2],-1,1,4,-2);
      if(awake)line(gland[6],1,0,4,-2);
      line(R[1],0,-2,1,1);
      line(R[3],1,4,6,1);line(R[4],5,2,7,0);
      if(v===2){
        poly(R[2],[1,4],[-5,6],[-13,3],[-8,3],[-10,-3],[-4,0]);
        line(R[4],-9,-2,-4,1);line(R[5],-4,1,-2,1);
      }else{
        line(R[3],-8,-3,-4,3);line(R[4],-6,-2,-4,1);
      }
      if(dead){
        const x=v*3-5;
        line(ink,x,-9,x+2,-6);line(ink,x+2,-6,x-1,-4);line(ink,x-1,-4,x+1,0);
        line(stone[4],x,-4,x+2,-2);
      }
    });
    for (let j=0;j<(awake&&!low?4:1);j++) add('head_'+form+j,(im,p,poly,line)=>{
      const gape=dead?2:j*3, fang=dead?stone:bone;
      // Far claw, soft mouth and two interlocking serrated sabres.
      tube(im,[p(5,1),p(13,2+gape),p(19,1+gape),p(23,-4+gape)],[8,5,3,1],P.spider);
      poly(ink,[3,-8],[14,-6],[20,2],[11,9],[1,6]);
      poly(form==='acid'?P.acid[3]:P.pink[1],[6,-4],[14,-3],[17,1],[13,5],[7,5]);
      const b=5+gape, u=-5-gape;
      poly(fang[2],[3,2],[12,b-2],[19,b-1],[24,b-3],[27,b-8],[26,b-2],[20,b+2],[12,b+3],[6,7]);
      poly(fang[4],[10,b-1],[15,b-3],[14,b],[21,b-1],[24,b-3],[19,b+1],[13,b+1]);
      line(fang[5],23,b-2,26,b-7);line(fang[3],16,b,18,b-4);
      poly(fang[2],[5,-3],[11,u-2],[18,u-3],[23,u],[26,u+4],[25,u+8],[22,u+4],[16,u+3],[10,u+6],[9,-1]);
      poly(fang[4],[9,-5],[13,u-2],[18,u-3],[23,u],[25,u+4],[21,u+1],[15,u],[12,u+3]);
      for(let x=13;x<22;x+=4)poly(fang[3],[x,u+1],[x+3,u+2],[x,u+6]);
      line(fang[5],13,u-2,18,u-3);line(fang[5],19,u-2,22,u);
      // Broad split visor. The heavy cheek swings with the lower jaw.
      poly(R[1],[-18,-6],[-7,-10],[5,-9],[13,-4],[13,4],[5,10],[-7,9],[-15,4]);
      poly(R[3],[-16,0],[-11,1],[-3,5],[8,4],[12,3+j],[9,7+j],[-2,8],[-10,6]);
      line(R[4],-13,1,-5,5);line(R[5],-4,5,1,6);line(R[2],3,6,9,4+j);
      const lift=awake&&!low?4:0;
      poly(R[2],[-22,-10-lift],[-12,-8],[-17,-10-lift*2],[-6,-8],[1,-11],[9,-9],[15,-4],[9,-3],[0,-2],[-5,3],[-14,-1]);
      poly(R[4],[-16,-10-lift*2],[-6,-8],[1,-11],[9,-9],[13,-6],[4,-7],[-5,-4]);
      line(R[5],-16,-10-lift*2,-6,-8);line(R[5],-5,-8,1,-11);
      line(R[5],1,-11,7,-10);line(R[4],-21,-10-lift,-10,-6);
      poly(R[1],[-18,-7],[-6,-4],[5,-8],[-2,-3],[-8,0]);
      line(R[5],-13,-7,-7,-5);line(R[3],-6,-4,-2,-5);
      poly(ink,[-7,-1],[3,-5],[13,-5],[9,1],[3,3],[-4,3]);
      if(awake){
        poly(P.ember[3],[-4,0],[3,-4],[11,-4],[6,0],[1,2]);
        line(P.ember[5],1,0,7,-3);line(ink,4,-3,4,-1);
        line(P.ember[4],-9,1,-7,0);line(P.ember[5],-6,2,-4,1);
        line(R[6],-6,-8,-3,-9);line(R[6],-10,-2,-6,0);
      } else line(R[3],-2,1,8,-3);
      if(dead) {
        poly(ink,[1,-11],[-3,-8],[0,-6],[-6,1],[-2,-6],[-5,-8]);
        line(stone[4],-4,-8,-1,-6);line(ink,2,1,5,9);
      }
      for(const s of [-1,1]){
        const reach=low?10+3*s:awake?17+5*s+j*s:5+4*s;
        const end=dead?5+s:awake?-reach+4+2*s:-reach+3;
        tube(im,[p(6,-7),p(15,-reach),p(22+s*5,-reach-2),p(30+s*7,end-2),p(32+s*7,end)],[3,2,1.5,1,1],R);
        line(R[5],15,-reach,22+s*5,-reach-2);
        line(gland[awake?6:3],31+s*7,end-1,32+s*7,end);
      }
      if(form==='acid'){
        ball(im,p(19,1),5,4,P.acid,{bias:.24});
        line(P.acid[6],16,-1,18,-2);
        tube(im,[p(19,3),p(21,9),p(20,13)],[3,1,2],P.acid);
      }
    });
  }
  // The tarsus rolls off the toe, then hooks back underneath the tibia.
  for (const far of [0,1]) for(let height=10;height<=30;height+=2) for(let stride=-1;stride<=1;stride++) {
    add('leg_'+far+'_'+height+'_'+stride,(im,p,poly,line)=>{
      const s=far?1:-1, x=Math.round(s*(8-(height-10)*.14))+stride*2;
      const y=Math.max(5,Math.round(height*.5)-7)+stride, toe=x+s*3+stride*3;
      const R=far?P.spider:joint;
      tube(im,[p(0,6),p(x,y),p(toe,Math.max(y+1,height-6)),p(toe+1,height-2),p(toe+4,height-1)],[3,3,2,2,1],far?R:P.centi,{bias:-.16});
      poly(R[2],[x-3,y-3],[x+2,y-1],[x+1,y+3],[x-2,y+2]);
      line(R[4],x-3,y-3,x+1,y-1);
      if(!far){
        line(R[5],x-1,y-1,x+1,y);
        if(height>14)line(R[4],x-1,y+2,toe-1,height-6);
        line(bone[3],toe+1,height-2,toe+3,height-1);
      }
    });
  }
  add('rush',(im,p,poly)=>{
    poly(P.slag[3],[-46,-14],[-24,-13],[-11,-15],[-20,-11],[-34,-12]);
    poly(P.slag[5],[-40,-18],[-19,-16],[-11,-18],[-17,-15]);
    poly(P.quill[3],[-32,6],[-9,5],[-5,7]);
  });
  add('claw',(im,p)=>tube(im,[p(2,4),p(-3,6),p(-5,9),p(0,9),p(2,7)],[4,3,2,2,1],stone));
  add('glob',(im,p)=>{
    ball(im,p(0,0),5,5,P.acid,{bias:.18});
    im.rect(48,45,3,2,P.slime[7]);
  });
}
