// Vesper Road • Watchers of the broken bridge
import { moulding } from './_atelier.mjs';
export default function panel({N,B,C,box,line,poly,star,ring,chain,bar,post,both}){

  box(0,256,320,288,0);
  both((s,x)=>{
    post(x(66),477,19,67);post(x(66),410,10,69);
    // the watcher's head: a moulded cap and a pinnacle over it, laid course by course (a pale disc and a star stood here,
    // and passed over the moon as a second, darker moon)
    moulding(N,x(66),382,[[1,2,'f'],[6,13,'c'],[7,2,'f'],[13,1,'f'],[15,3,'c'],[15,3,'f'],[13,2,'h'],[12,2,'r']],C,3);
    for(let j=0;j<5;j++){
      poly(C[2],x(64),436,x(110),390+j*8,x(139-j*5),371+j*10,x(96),440+j*4);
      line(x(66),435+j*4,x(130-j*5),382+j*9,C[4]);
    }
    bar(x(62),419,x(35),451,3,C);chain(x(35),452,21);
    ring(x(35),485,12,B[3],3);star(x(35),484,4,10,4,B[5])
  });
  // The bridge's end piers: square piers, each capped with mouldings laid course by course from the one light (upper
  // right): a weathered coping, the corona's drip, a hollow under it, a roll, then the pier's own band. The cap stays
  // under the moon in every view the road is seen in but a phone's (the moon hangs at 32..80 in the night; the cap's top
  // is at 128 on the road, under it while the view is 260 px tall or more). A stone ball sat here, and read as an eclipse
  // of the moon; before that a dark jewel, a second moon.
  return ()=>{box(320,256,320,288,0);post(400,463,15,81);moulding(N,400,448,[[4,1,'f'],[18,5,'c'],[21,4,'f'],[19,2,'h'],[19,3,'r']],C,3)}
}

