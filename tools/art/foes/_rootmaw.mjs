// The Rootmaw lives in the bank. Each plate, leg and jaw is drawn at native resolution.
// First draw the far legs, then the overlapping plates, then the hooked front legs.
import { Img, ball, tube } from './_wild.mjs';
import { FOES_BEASTS as P } from '../palette.mjs';

const ink = P.spider[0], shell = P.slag, joint = P.scorp, bone = P.quill;
const stone = [ink, P.claw[1], P.claw[2], P.eye[0], P.eye[1], P.eye[2]];
export function bakeRootmaw(atlas) {
  const add = (name, paint) => {
    const im = new Img(96,96), at = (x,y) => [48+x,48+y];
    const poly = (c,...points) => im.poly(points.map(p => at(...p)),c);
    paint(im,at,poly);
    atlas.add('rm_'+name, im.outline(ink), {ox:48,oy:48});
  };
  for (const form of ['sleep','live','acid','dead']) {
    const dead = form==='dead', awake = form==='live'||form==='acid';
    const R = dead ? stone : awake ? shell : joint;
    const gland = dead ? stone : awake ? P.acid : P.thorn;
    // The last pair of legs sweeps back past two narrowing rings of armour.
    add('tail_'+form,(im,p,poly)=>{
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
    for (let v=0;v<3;v++) add('plate_'+form+v,(im,p,poly)=>{
      const spike = [2,0,4][v];
      ball(im,p(-1,2),10,8,P.spider,{rim:.2});
      ball(im,p(1,0),9,9,R,{bias:-.1});
      // Shingled carapace with a rolled chitin rim, a spine and a recessed spiracle.
      poly(R[1],[-7,3],[-10,-8],[-12,-10-spike],[-4,-9],[3,-9],[8,-6],[6,-2],[-1,6]);
      poly(R[3],[-10,-9-spike],[-3,-8],[1,-9],[7,-6],[5,-4],[-2,-3],[-5,1]);
      poly(R[4],[-8,-9],[-2,-10],[4,-9],[7,-7],[3,-5],[-3,-6]);
      poly(R[5],[-6,-9],[0,-10],[5,-8],[0,-8],[-3,-7]);
      im.line(41,43,43,48,R[2]).line(43,48,47,52,R[3]);
      im.line(49,44,52,43,R[2]).line(52,43,55,42,R[1]);
      ball(im,p(1,0),4,3,P.spider,{bias:-.4});
      ball(im,p(1,-1),2.6,1.7,gland,{bias:awake?.22:-.1});
      im.rect(48,46,1,3,ink);
      if (dead) poly(ink,[-5,-9],[-1,-5],[-3,-3],[2,3],[-1,-3],[1,-5]);
    });
    for (let j=0;j<(awake?4:1);j++) add('head_'+form+j,(im,p,poly)=>{
      const gape = dead ? 4 : j*3;
      // Split mandibles, a toothed lower jaw and a bright venom sac visible in the throat.
      const fang = dead ? stone : bone;
      tube(im,[p(2,4),p(12,6),p(20,4+gape),p(25,-1+gape)],[6,6,4,1],fang);
      ball(im,p(10,1),7,5,form==='acid'?P.acid:P.pink,{bias:form==='acid'?.24:-.26});
      tube(im,[p(6,0),p(14,-4-gape/2),p(22,-3-gape),p(27,2-gape)],[8,6,3,1],fang);
      for(let i=0;i<3;i++)poly(fang[3],[12+i*3,-3-gape*.6],[15+i*3,-4-gape*.6],[13+i*3,1-gape*.55]);
      ball(im,p(-1,0),15,11,R,{bias:-.1,rim:.15});
      poly(R[1],[-14,1],[-21,-10],[-10,-8],[5,-3],[10,1],[-5,7]);
      poly(R[4],[-19,-9],[-9,-8],[-3,-4],[-12,-4]);
      poly(R[3],[-13,-6],[-16,-13],[-6,-10],[1,-13],[11,-8],[15,-3],[9,-4],[-6,1]);
      poly(R[5],[-15,-12],[-7,-9],[1,-12],[10,-8],[0,-10],[-5,-7]);
      poly(ink,[-6,0],[10,-5],[6,1],[1,3]);
      poly(R[2],[-14,-9],[-5,-6],[3,-9],[10,-7],[3,-7],[-5,-2]);
      poly(R[5],[-16,-7],[-8,-5],[-5,-2],[-10,-3]);
      poly(R[4],[-12,0],[-6,4],[-2,5],[-7,6],[-12,4]);
      im.line(39,47,43,50,R[1]).line(44,55,53,53,R[3]);
      for (let k=0;k<3;k++) im.rect(38+k*3,44-k,2,2,R[1]);
      if(awake) {
        poly(P.ember[4],[-2,0],[9,-4],[4,1],[1,2]);
        im.rect(51,47,2,2,P.ember[5]).rect(42,50,2,2,P.ember[3]).rect(48,48,1,2,ink);
      }
      if(dead) {
        poly(ink,[1,-12],[-3,-8],[0,-6],[-6,1],[-2,-6],[-5,-8]);
        im.rect(48,46,5,1,P.claw[3]);
      }
      for(const s of [-1,1]) {
        const lift = awake ? 16+s*4+j : 5+s*3;
        tube(im,[p(7,-6),p(16,-lift),p(24+s*5,-lift-2),p(32+s*6,-lift+4)],[2.6,2,1.2,1],R);
        ball(im,p(32+s*6,-lift+4),1.6,1.6,gland);
      }
      if(form==='acid') {
        ball(im,p(19,1),5,4,P.acid,{bias:.24});
        tube(im,[p(19,3),p(21,9),p(20,13)],[3,1,2],P.acid);
      }
    });
  }
  // Height is measured from the plate centre to the point of contact.
  for (const far of [0,1]) for(let height=10;height<=30;height+=2) for(let stride=-1;stride<=1;stride++) {
    add('leg_'+far+'_'+height+'_'+stride,(im,p)=>{
      const s = far ? 1 : -1, k = 9-(height-10)*.23, toe = s*(k+5)+stride*5;
      const R = far ? P.spider : joint;
      const knee = p(s*k+stride*2,Math.max(3,height*.5-7)+stride);
      tube(im,[p(1,6),knee,p(toe,height-5),p(toe+1,height-2),p(toe+4,height-1)],[4,3,2,2,1],R,{bias:far?-.18:0});
      ball(im,knee,2.4,2.3,R,{bias:far?-.1:.03});
      ball(im,p(1,5),2.7,2.6,R,{bias:-.1});
    });
  }
  add('claw',(im,p)=>tube(im,[p(2,4),p(-3,6),p(-5,9),p(0,9),p(2,7)],[4,3,2,2,1],stone));
  add('glob',(im,p)=>{
    ball(im,p(0,0),5,5,P.acid,{bias:.18});
    im.rect(48,45,3,2,P.slime[7]);
  });
}
