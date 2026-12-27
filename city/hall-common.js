import {make,seq,collision} from './literary-common.js';
import {frame} from './pilot.js';
import marks,{windows} from './hall-marks.js';
export {make,seq,collision};
export const clay='#c35a37',sun='#db744d',rust='#a3472d',shade='#783523',slate='#34323c',stone='#614d47',ivory='#ffecd1',oak='#6e3026',silver='#c9c0b5';
const labels=new Map();
export function sign(f,id,x,y,width,z=.351){
 if(f.small)return;
 const T=f.T,[i,l,t,w,h,sw,sh]=windows[id],height=width*h/w;
 if(!labels.has(id)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshStandardMaterial({map,roughness:.74,alphaTest:.39,emissiveMap:map,emissive:id===3?'#999999':'#484848'});
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=new URL('../textures/hall-'+i+'.png',import.meta.url).href;labels.set(id,mat);
 }
 if(id!==3){
  for(const d of [-1,1])f.b(x+width*d*.294,y-.037,.087,.074,slate,z-.154,.162)
 }
 f.marks=marks;f.text(id,x,y,width,height,id===6?'#93511a':'#342329',z,.047);
 const plane=new T.PlaneGeometry(width,height),uv=plane.attributes.uv;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(l+uv.getX(j)*w)/sw,1-(t+(1-uv.getY(j))*h)/sh);
 const obj=new T.Mesh(plane,labels.get(id));obj.position.set(x,y,z+.05);obj.name='mira-enamel-'+id;f.root.add(obj)
}
// Roof and inner walls follow the existing courtyard perimeter. Leave the rear exit open.
export function shell(f,s,start,exit){
 const axis=frame(s.edge),points=s.displayOutline.map(([x,z])=>{
  x-=axis.a[0];z-=axis.a[1];return [x*axis.dx+z*axis.dz,z*axis.dx-x*axis.dz]});
 const shape=new f.T.Shape();shape.moveTo(0,0);
 for(const [x,z] of points.slice(1))shape.lineTo(x,-z);
 shape.closePath();f.add(new f.T.ExtrudeGeometry(shape,{depth:.141,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,10.94,0),slate);
 for(let i=start;i<points.length-1;i++){
  const a=points[i],b=points[i+1],axis=frame([a,b]);
  const wall=(l,r,y,h)=>{
   const [u,v]=axis.at((l+r)/2);
   f.add(new f.T.BoxGeometry(r-l+.044,h,.178).rotateY(Math.atan2(axis.nx,axis.nz)).translate(u,y+h/2,v),'#ae573b','brick')
  };
  if(i===9&&exit){
   const {x,r}=exit,l=(x+r-a[0])/axis.dx,t=(x-r-a[0])/axis.dx;
   wall(0,l,0,11);wall(t,axis.width,0,11);wall(l,t,4.35,6.65)
  }else wall(0,axis.width,0,11);
  if(f.small||axis.width<4)continue;
  const n=Math.floor(axis.width/3.2);
  for(let k=0;k<n;k++){
   const j=axis.width*(k+.5)/n,[u,v]=axis.at(j,.102);
   for(const y of [1.01,6.21]){
    if(exit&&i===9&&Math.abs(u-exit.x)<exit.r+.88)continue;
    for(const [size,h,b,c,d,kind] of [[1.29,2.52,0,rust,.041,'stone'],[1.12,2.33,.1,slate,.056,'glass'],[.067,2.33,.1,ivory,.082,'stone'],[1.37,.097,0,sun,.18,'stone']])
     f.add(new f.T.BoxGeometry(size,h,d).rotateY(Math.atan2(axis.nx,axis.nz)).translate(u,y+b+h/2,v),c,kind)
   }
  }
 }
}
export function bands(f,l,r,lettering=false){
 const x=(l+r)/2,w=r-l;
 for(const [y,h,c,d] of [[4.39,.075,rust,.105],[4.47,.085,sun,.141],[4.568,.07,rust,.114],[5.074,.12,shade,.169],[5.19,.087,sun,.235],[5.28,.157,clay,.179],[5.44,.095,rust,.21],[5.535,.092,sun,.251],[5.855,.09,sun,.159],[8.93,.074,rust,.112],[9.004,.108,sun,.167],[9.13,.089,clay,.123],[9.408,.076,rust,.135],[9.485,.114,sun,.204],[10.209,.067,rust,.124],[10.292,.131,sun,.156],[10.51,.121,shade,.247],[10.636,.174,clay,.318],[10.81,.074,sun,.377],[10.893,.123,slate,.405],[11.016,.093,'#544649',.267]]){
  if(lettering&&y<5.28)continue;
  if(!f.small||d>.16)f.b(x,y,w,h,c,.202,d)
 }
 if(f.small)return;
 for(const [y,p,h,c,z] of [[5.337,.246,.105,sun,.412],[10.425,.235,.127,sun,.377],[9.236,.361,.164,rust,.27]]){
  const n=Math.floor(w/p);
  for(let i=0;i<n;i++)f.b(l+w*(i+.5)/n,y,.124,h,c,z-.064,.101)
 }
}
export function base(f,l,r){
 if(r<=l)return;
 const n=Math.ceil((r-l)/1.2);
 for(let i=0;i<n;i++)f.b(l+(i+.5)*(r-l)/n,.005,(r-l)/n-.009,.635,i%3?stone:'#5a4845',.206,.125);
 f.b((l+r)/2,.64,r-l,.063,'#926d5c',.202,.184)
}
export function pier(f,x,w,low=.7,high=10.63){
 f.brick(x,low,w,high-low,rust,.205,.152);
 if(!f.small){
  const n=Math.floor((high-low)/.49);
  for(let i=0;i<n;i++)f.brick(x,low+i*(high-low)/n,w+(i%2?.015:-.031),(high-low)/n-.055,clay,.345,.092);
  for(const [y,h,c,d] of [[4.04,.21,sun,.141],[4.25,.12,shade,.166],[4.37,.15,sun,.201],[5.39,.213,rust,.177],[5.617,.136,sun,.206],[8.39,.149,sun,.191],[8.54,.22,rust,.14],[8.78,.175,sun,.196],[9.29,.17,clay,.153],[9.462,.146,sun,.201],[10.347,.151,sun,.226],[10.5,.161,rust,.266]]){
   if(y>=low&&y+h<high+.05)f.b(x,y,w+.104,h,c,.336,d)
  }
 }
}
export function diamond(f,x,y,k,z=.328){
 const path=r=>[[x-r,y],[x,y+r],[x+r,y],[x,y-r]];
 f.profile(path(k),z,.084,sun,[path(k*.57)]);f.profile(path(k*.46),z,.06,shade)
}
export function lintel(f,x,y,w,round=false){
 f.b(x,y,w+.11,.084,shade,.212,.126);
 if(round){
  f.arch(x,y+.044,w+.1,.194,.151,clay,.227,.179);
  f.arch(x,y+.039,w+.15,.344,.047,sun,.211,.216);
  f.b(x,y+.133,.234,.311,sun,.213,.228)
 }else{
  f.brick(x,y+.08,w+.26,.235,clay,.21,.172);
  f.b(x,y+.301,w+.366,.085,sun,.204,.251);
  for(let i=-1;i<=1;i++)f.b(x+i*w*.449,y+.041,.132,.197,sun,.307,.106)
 }
}
export function pediment(f,x,y,w){
 for(const d of [-1,1]){
  const u=x+d*w/2;
  f.profile([[x,y+.39],[u,y],[u,y+.18],[x,y+.637]],.215,.31,rust);
  f.rod(x,y+.611,u,y+.174,.522,.08,sun)
 }
 f.b(x,y,w+.094,.102,clay,.214,.245)
}
