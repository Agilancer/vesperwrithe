// The Wharf • Anchor of the drowned fleet
export default function panel({I,W,B,line,poly,star,ring,wheel,chain,dais,bar,both,jewel}){

  wheel(160,408,89,28,W);ring(160,408,73,B[2],3);
  chain(160,284,43);ring(160,346,24,I[0],11);ring(160,346,21,I[4],5);
  bar(160,368,160,494,10,I);bar(93,385,227,385,7,B);
  both((s,x)=>{
    bar(160,500,x(45),482,9,I);bar(x(45),482,x(78),439,8,I);
    poly(I[4],x(56),440,x(87),411,x(94),459,x(78),448);
    line(x(83),420,x(77),443,I[5]);jewel(x(63),385,7)
  });
  for(let i=0;i<6;i++)bar(146,411+8*i,174,400+8*i,3,W);
  star(160,499,4,16,8,B[4]);jewel(160,499,5);dais()
}

