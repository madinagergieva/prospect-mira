import {House,cream,iron,ivory,seq} from './parade.js';
import {aperture} from './pilot.js';
import marks,{windows} from './outlines-west.js';
export const gilt='#ffc351',rail='#211f20',pale='#fff0d6',oak='#3d2923',slate='#49464b';
export const house=(T,edge,key,m,small)=>new House(T,edge,key,m,small,marks);
const textures=new Map();
// Coloured badges retain their original transparent artwork on top of a solid relief.
export function badge(f,key,x,y,w,z,edge,h=w/marks[key][0]){
 const [i,l,t,W,H,sw,sh]=windows[key],T=f.T;
 if(!textures.has(i)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshStandardMaterial({map,roughness:.72,alphaTest:.43,emissiveMap:map,emissive:'#303030'});
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=new URL('../textures/west-'+i+'.png',import.meta.url).href;
  textures.set(i,mat)
 }
 f.text(key,x,y,w,h,edge,z,.047);
 const plane=new T.PlaneGeometry(w,h),uv=plane.attributes.uv;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(l+uv.getX(j)*W)/sw,1-(t+(1-uv.getY(j))*H)/sh);
 const obj=new T.Mesh(plane,textures.get(i));obj.position.set(x,y,z+.051);obj.name='west-enamel-'+key;
 f.root.add(obj)
}
export function ledge(f,l,r,y,c=pale,depth=.46){
 for(const [dy,h,d,t] of [[-.121,.085,depth*.53,c],[-.038,.1,depth*.78,c],[.06,.07,depth,c],[.13,.027,depth+.023,slate]])
  f.b((l+r)*.5,y+dy,r-l,h,t,.16,d)
}
export function door(f,holes,x,w,y,h,color=oak,panels=true){
 holes.push(aperture(x,y,w,h));
 f.b(x,y,w,h,'#201e1c',.015,.076);
 for(const d of [-1,1]){
  const u=x+d*(w*.25-.017);
  f.b(u,y+.041,w*.5-.061,h-.085,color,.088,.048);
  if(panels)for(const [v,a] of [[.056,.26],[.363,.566]]){
   f.b(u,y+h*v,w*.5-.18,h*a,'#241e1b',.131,.037);
   f.b(u,y+h*v+.053,w*.5-.29,h*a-.102,color,.16,.037)
  }
  const p=x+d*.106;
  f.rod(p,y+1.01,p,y+1.39,.245,.031,'#c38b44');
  for(const a of [1.01,1.39])f.bar([p,y+a,.132],[p,y+a,.246],.025,gilt,6)
 }
 for(const d of [-1,1])f.b(x+d*(w/2+.033),y,.101,h,color,.15,.142);
 f.b(x,y+h-.035,w+.174,.113,color,.128,.189)
}
export function grid(f,holes,x,y,w,h,cols,rows,frame=pale){
 holes.push(f.opening(x,y,w,h,0,{sash:frame,trim:false,split:0,bars:cols-1}));
 for(let i=1;i<rows;i++)f.b(x,y+h*i/rows-.031,w-.075,.062,frame,.121,.062)
}
export function fence(f,x,y,w,z,h=.88,ovals=1){
 const n=Math.max(4,Math.round(w/.23));
 for(let k=0;k<=n;k++){
  const u=x+w*(k/n-.5);
  if(k&&k<n&&seq(ovals,i=>Math.abs(u-x-w*((i+.5)/ovals-.5))).some(v=>v<.17))continue;
  f.b(u,y,k&&k<n?.027:.048,h,rail,z,.038,0,'metal')
 }
 for(const a of [0,h])f.b(x,y+a,w+.066,.056,rail,z-.012,.067,0,'metal');
 for(let i=0;i<ovals;i++)f.loop(x+w*((i+.5)/ovals-.5),y+h/2,.177,h*.43,.031,rail,z+.011,.035,'metal');
 for(const d of [-1,1]){
  const u=x+d*w/2;
  for(const a of [0,h])f.b(u,y+a,.048,.052,rail,.24,z-.188);
  for(let v=.44;v<z-.06;v+=.21)f.b(u,y,.03,h,rail,v,.031)
 }
}
export function balcony(f,x,y,w,depth=.86,c=pale,n=1){
 f.b(x,y-.182,w,.18,c,.15,depth-.075);
 f.b(x,y-.039,w+.074,.076,rail,.19,depth-.068);
 for(const d of [-.35,.35]){
  f.b(x+d*w,y-.52,.206,.37,c,.22,(depth-.14)*.53);
  f.b(x+d*w,y-.324,.267,.16,c,.184,(depth-.14)*.86)
 }
 fence(f,x,y,w-.066,depth,.925,n)
}
export function crown(f,x,y,w,z,c=gilt){
 const p=[[-.34,0],[.34,0],[.5,.4],[.245,.24],[.021,.54],[-.22,.252],[-.5,.4]];
 f.profile(p.map(([a,b])=>[x+a*w,y+b*w]),z,.046,c);
 f.b(x,y-.089*w,.72*w,.059*w,c,z,.062);
 for(const [a,b] of [p[2],p[4],p[6]])f.disc(x+a*w,y+b*w,w*.048,w*.048,c,z+.029,.04)
}
export function triangle(f,x,y,w,h,c,edge,z=.25,d=.28){
 f.profile([[x-w/2,y],[x+w/2,y],[x,y+h]],z,d,c);
 f.stroke([[x-w/2-.052,y],[x,y+h+.053],[x+w/2+.052,y]],z+d,.088,edge);
 f.b(x,y-.088,w+.15,.092,edge,z,d+.073)
}
export function post(f,x,y,h,z,r,c){
 f.bar([x,y,z],[x,y+h,z],r*2,c,14);
 for(const a of [0,.151,h-.235,h-.092])f.bar([x,y+a,z],[x,y+a+.092,z],r*2.83,c,14)
}
export function cone(f,x,y,z,rt,rb,h,c,n=18){
 f.add(new f.T.CylinderGeometry(rt,rb,h,n).translate(x,y+h*.5,z),c)
}
// Horizontal cornices swept around the curved return in local XZ.
export function sweep(f,l,r,y,h,z,c,n=24,back=-.12){
 const s=new f.T.Shape();s.moveTo(l,back);s.lineTo(r,back);
 for(let i=n;i>=0;i--){const u=l+(r-l)*i/n;s.lineTo(u,z(u))}
 s.closePath();
 f.add(new f.T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(Math.PI/2).translate(0,y+h,0),c)
}
