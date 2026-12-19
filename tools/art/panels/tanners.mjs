// Tanners’ Steps • The woad drying frame
export default function panel({P,W,B,pick,line,poly,wheel,dais,bar,post,oval,both}){

  both((s,x)=>post(x(78),345,8,171,W));
  for(let y of [355,498])bar(68,y,252,y,6,W);
  const H=P.leather;
  both((s,x)=>{
    for(let i=0;i<8;i++)line(x(76),365+i*17,x(32),376+i*14,B[4]);
    for(let i=0;i<6;i++)line(x(i*12),351,x(i*10),390,B[3]);
    poly(H[3],160,371,x(20),374,x(57),362,x(65),386,x(40),407,x(43),454,x(66),473,x(50),493,x(17),475,160,498);
    for(let i=0;i<25;i++)oval(x(6+pick(32)),385+pick(84),1+pick(4),3+pick(6),H[pick(2)+1]);
    bar(x(73),469,x(42),499,4,W);
  });
  line(160,382,160,486,H[4]);wheel(160,336,24,12,W);dais()
}

