// The two frontages share course heights, roof details and limestone sections.
import {House,cream,ivory,iron,gold,slate,attach} from './parade.js';
export const limestone='#f3dfc5', base='#977d6c', russet='#934243', pewter='#9e9186';
export class Row extends House {
 address(n,x,y){
  this.b(x,y-.182,1.103,.385,'#152c51',.333,.066,.015);
  this.b(x,y-.151,1.031,.331,'#234673',.406,.01);
  this.text(n,x,y+.015,.882,.206,'#fffdfa',.417,.016)
 }
 lines(accent=slate){
  const w=this.w;
  this.band(0,w,4.244,[[.064,.185,'#a3816e'],[.101,.252,limestone],[.097,.364,ivory],[.05,.405,accent]]);
  this.band(0,w,8.656,[[.082,.182,limestone],[.165,.22,cream],[.113,.294,ivory],[.158,.408,limestone],[.117,.489,ivory],[.082,.536,accent]]);
  this.add(new this.T.BoxGeometry(w,.104,1.789).rotateX(.185).translate(w/2,9.464,-.201),slate,'metal');
  if(!this.small)for(let u=.16;u<w;u+=.643)this.bar([u,9.358,.658],[u,9.679,-1.052],.026,'#756e68',5);
  for(const x of [0,w])this.b(x,4.234,.091,.331,cream,.10,.316)
 }
 cellar(x,w){
  this.b(x,.015,w,.374,base,.179,.566);
  this.add(new this.T.BoxGeometry(w+.062,.053,.745).rotateX(.503).translate(x,.413,.509),'#b99268','metal');
  for(const k of [-1,1])this.bar([x+k*w*.49,.614,.207],[x+k*w*.49,.26,.822],.031,pewter,6);
 }
 window(x,y,b,h,split=.693,bars=1){
  return this.opening(x,y,b,h,0,{sash:ivory,trim:limestone,split,bars,rim:.077})
 }
 plaque(x,y,w,h){
  this.b(x,y,w,h,limestone,.212,.08);
  this.b(x,y+.046,w-.091,h-.09,'#c59865',.293,.026);
  this.b(x,y+.05,w-.109,h-.135,'#f2c588',.321,.018)
 }
 // Four-sided standing-seam hipped canopy with a shallow ridge.
 hood(x,y,w,depth,rise){
  const T=this.T,front=.24+depth,top=[x,y+rise,.523],p=[[x-w/2,y,.223],[x-w/2,y,front],[x+w/2,y,front],[x+w/2,y,.223]];
  const verts=[];
  for(let i=0;i<4;i++){
   let a=p[i],b=p[(i+1)%4];
   verts.push(...a,...b,...top,...top,...b,...a);
   this.bar(a,b,.071,iron,7);this.bar(a,top,.046,iron,6);
   const count=i===1?10:4;
   if(!this.small)for(let j=1;j<count;j++){
    const start=a.map((v,k)=>v+(b[k]-v)*j/count);
    this.bar(start,[x+(start[0]-x)*.21,y+rise*.8,.523+(start[2]-.523)*.21],.021,'#6e6970',5)
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(verts),3));geo.computeVertexNormals();
  this.add(geo,'#535866','metal');
  this.b(x,y-.084,w,.091,iron,.205,depth+.07)
 }
 redDoor(x,b,y,top){
  this.b(x,y,b,top-y,'#5e2a24',.212,.062);
  this.b(x,y+.038,b-.113,top-y-.102,'#90392e',.274,.053,.008);
  this.rod(x-b*.339,y+1.179,x-b*.339,y+1.318,.382,.034,gold);
  this.b(x-b*.284,y+1.24,.146,.039,gold,.323,.078);
  this.steps(x,b,y,2)
 }
}
export function frontage(T,s,L,m,small,art,front,corner){
 const f=new Row(T,L.edge,s.key,m,small,art),c=new Row(T,L.sides[0],s.key+'-angle',m,small,art);
 front(f,s);corner(c,s);
 // Cover the narrow joint where the cut corner meets the long elevation.
 const u=s.key==='mira44'?0:f.w;
 f.b(u,.018,.213,9.24,s.wall,-.145,.393);
 f.b(u,8.81,.242,.427,cream,.194,.305);
 f.b(u,.015,.213,.87,base,.146,.134);
 attach(f,c);return f
}
