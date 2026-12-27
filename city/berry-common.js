import {seq,iron} from './parade.js';
export const limestone='#fff0d9',white='#fffbf0',pale='#f2daba',shadow='#c89c75',stone='#baa089',metal='#302e32';
export function band(f,y,h,c,d=.16,z=.197,pad=.09){
 f.b(f.w/2,y,f.w+pad*2,h,c,z,d)
}
export function ledge(f,x,y,w,c=limestone){
 f.b(x,y-.092,w+.087,.092,c,.142,.263);
 f.b(x,y-.159,w-.067,.074,pale,.199,.116)
}
export function pane(f,holes,x,y,w,h,top=0,split=.71,bars=1){
 holes.push(f.opening(x,y,w,h,top,{trim:false,sash:white,bars,split}));
 ledge(f,x,y,w)
}
export function fence(f,x,y,w,color,z,h){
 for(const a of [0,.126,h])f.b(x,y+a,w,.048,color,z,.064,0,'metal');
 const n=2*Math.ceil(w/.806)+1;
 for(let i=0;i<=n;i++){
  const u=x+w*(i/n-.5);
  f.b(u,y,i===0||i===n?.06:.031,h,color,z+.012,.038,0,'metal')
 }
 f.loop(x,y+h*.54,w/n*.5,h*.377,.032,color,z+.032,.031,'metal');
 for(const d of [-1,1]){
  const u=x+d*w/2;
  for(const a of [0,.126,h])f.b(u,y+a,.049,.048,color,.18,z-.125,0,'metal');
  for(let v=.4;v<z-.1;v+=.259)f.b(u,y,.03,h,color,v,.032,0,'metal')
 }
}
export function stairs(f,x,w,n=3,rise=.152){
 for(let i=0;i<n;i++){
   const h=.024+i*rise,d=.475+(n-i)*.251;
   f.b(x,h,w-.106*i,rise,'#ac8e76',.136,d);
   f.b(x,h+rise-.041,w-.106*i+.069,.05,'#ddc1a1',.12,d+.053)
 }
}
export function modillion(f,x,y,w,c=limestone){
 f.b(x,y,w,.267,c,.208,.208);
 f.b(x,y-.084,w*.731,.167,pale,.228,.119);
 f.b(x,y+.175,w+.121,.114,white,.226,.255)
}
