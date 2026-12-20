import { PI, mix, dist, arg, polar, local } from './_engrave.mjs';
// Cubic spine with a perpendicular coordinate for scale rows and fins.

export function arc(a,b,c,d){
 function at(t){
   let v=mix(b,c,t);
   return mix(mix(mix(a,b,t),v,t),mix(v,mix(c,d,t),t),t)
 }
 return (t,h=0)=>h?polar(at(t),arg(at(t-.01),at(t+.01))+PI/2,h):at(t)
}

export function crystal(g,a,b,w,C){
 let {poly,line}=g,Q=local(a,arg(a,b)),L=dist(a,b);
 poly(C[0],Q(0,-w*.6),Q(.66*L,-w),b,Q(.71*L,w),Q(0,w*.6));
 poly(C[3],Q(0,-w*.52),Q(.66*L,-w),b,Q(.75*L,.22*w),Q(1,.31*w));
 poly(C[4],Q(.66*L,-w),b,Q(.72*L,.2*w));
 line(C[5],Q(0,-w*.54),Q(.66*L,-w),b);line(C[2],Q(.71*L,w),Q(.72*L,.2*w),Q(0,.24*w))
}
