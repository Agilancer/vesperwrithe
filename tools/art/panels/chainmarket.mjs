// Chainmarket • The dishonest balance
export default function panel({B,G,pick,line,star,ring,chain,dais,bar,post,oval,both,jewel}){

  chain(160,289,65);ring(160,354,43,B[2],2);ring(160,354,38,B[3]);
  post(160,363,9,151,B);post(160,486,22,28,B);
  bar(73,349,247,377,4);bar(85,348,160,326,2);bar(235,373,160,326,2);
  both((s,x)=>{
    const y=363+s*13;
    jewel(x(80),y,5);chain(x(80),y+5,27);
    for(let i of [-1,0,1])line(x(80),y+29,x(80)+i*30,y+91,B[4]);
    for(let i=0;i<11;i++)oval(x(80),y+91+i,30-i*2,4,B[i===0?5:i<6?3:2]);
    for(let i=0;i<(s>0?17:2);i++)oval(x(80)+pick(29)-14,y+88-Math.floor(i/3)*3,6,2,G[2+pick(3)])
  });
  star(160,363,12,23,16,B[3]);jewel(160,363,12);dais()
}

