// Inset foundation courses and dressed corbels. Painted once on the back
// layer, under the floor and the traversable edge. Never alter the grid.
export function stonework(g,r,sx,p,seed,spec){
  const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x-sx,y,w,h)};
  const [shade,field,shadow,base,edge]=spec[7];
  g.save();
  for(let y=0;y<r.h;y++){
    const Y=y*16;
    for(let x=Math.max(0,(sx>>4)-1);x<Math.min(r.w,(sx>>4)+65);x++){
      const X=x*16,i=y*r.w+x, t=r.g[i];
      if(t===1&&y>1&&r.g[i-r.w]===0){
        fill(X,Y-4,16,4,shadow);fill(X,Y-4,16,1,edge)
      }
      if(t!==2||r.bm?.[i])continue;
      if(r.theme==='conservatory')fill(X,Y-1,16,1,'#88ad7e');
      for(let s of [-1,1]){
        if(r.g[i+s]===2||r.g[i-s]!==2)continue;
        for(let n=0;n<15;n++){
          const w=16-n, a=s===1?X:X+n;
          fill(a,Y+7+n,w,1,n<3?'#151421':'#383141');
          fill(a+(s===1?w-1:0),Y+7+n,1,1,'#6e5b50');
        }
        fill(X+7,Y+12,3,3,'#ae8954')
      }
    }
  }
  if(!r.outdoor){
    for(let j=0;j<r.ch;j++)for(let x=0;x<r.w*16;x+=640){
      if(x+640<=sx||x>sx+1024)continue;
      const y=j*400;
      // Recessed panelling and separating fillets follow the horizontal
      // storeys. Each arch hides the dado behind it.
      for(let u=x;u<x+640;u+=40){
        fill(u,y+300,40,68,shadow);fill(u+3,y+304,34,64,edge);
        fill(u+4,y+305,32,63,base);fill(u+7,y+309,26,55,shadow);
        if(((u/40+seed)&3)===1)fill(u+19,y+315,2,38,edge)
      }
      for(let [h,c] of [[294,shadow],[296,edge],[298,field],[300,shadow],[302,edge]])fill(x,y+h,640,2,c);
      for(let h of [36,40,50,56])fill(x,y+h,640,3,h%8?shadow:edge);
      for(let n=0;n<2;n++){
        const a=x+(n?570:32);
        for(let t=0;t<7;t++){const w=32-t*4;fill(a+2*t,y+55+t*5,w,5,t%2?edge:shadow)}
      }
    }
  }
  g.restore()
}
