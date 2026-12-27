import {House,attach,seq} from './parade.js';
import {aperture} from './pilot.js';
import marks,{windows} from './shop-letters.js';
export {attach,seq,aperture};
export {ledge,post,fence,balcony} from './west.js';
export const chalk='#fff4e8',stone='#b19a89',rail='#28232a',cream='#fae1cb',sash='#faf0df';
export const make=(T,edge,key,m,small)=>new House(T,edge,key,m,small,marks);
const enamel=new Map();
export function mark(f,id,x,y,width,z,edge,height=width/marks[id][0]){
 if(f.small)return;
 const T=f.T;
 if(!windows[id]){f.text(id,x,y,width,height,edge,z,.055);return}
 const [i,left,top,w,h,sw,sh]=windows[id];
 if(!enamel.has(id)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshStandardMaterial({map,roughness:.72,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,alphaTest:.46,emissiveMap:map,emissive:'#303030'});
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=new URL('../textures/mira-shops-'+i+'.png',import.meta.url).href;
  enamel.set(id,mat);
 }
 f.text(id,x,y,width,height,edge,z,.043);
 const g=new T.PlaneGeometry(width,height),uv=g.attributes.uv;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(left+uv.getX(j)*w)/sw,1-(top+(1-uv.getY(j))*h)/sh);
 const obj=new T.Mesh(g,enamel.get(id));obj.position.set(x,y,z+.05);obj.name='shop-mark-'+id;
 f.root.add(obj)
}
// Shallow projecting rolls with a closed back. The trim sits clear of the shutter.
export function shutter(f,x,y,w,h,tint,trim){
 f.b(x,y,w,h,new f.T.Color(tint).multiplyScalar(.82),.22,.07);
 const n=Math.ceil(h/.099);
 for(let i=0;i<n;i++)f.b(x,y+i*h/n,w-.067,h/n-.014,tint,.258,.036);
 for(const d of [-1,1])f.b(x+d*w*.496,y,.081,h,trim,.266,.073);
 f.b(x,y+h-.056,w+.136,.132,trim,.212,.244);
 f.b(x,y-.05,w+.078,.082,trim,.209,.191)
}
export function surround(f,x,y,w,h,c,z=.224,t=.066){
 for(const d of [-1,1])f.b(x+d*(w-t)/2,y,t,h,c,z,.081);
 for(const a of [y,y+h-t])f.b(x,a,w-2*t,t,c,z,.081)
}
export function shopGlass(f,holes,x,y,w,h,trim,door=false,a=0,single=false){
 holes.push(f.opening(x,y,w,h,a,{trim,sash:trim||rail,door,split:a?(h-a-.034)/h:0,bars:door&&!single?1:0,sill:!door,rim:.105}))
}
export function plinth(f,l,r,h,doors,c=stone){
 let u=l;
 for(const [x,w] of doors){const v=x-w/2-.117;if(v>u)f.base(u,v,h,c);u=x+w/2+.117}
 if(u<r)f.base(u,r,h,c)
}
export function hood(f,x,y,w,tint=rail,r=.29,z=1.27){
 f.arch(x,y,w,r,.072,tint,.181,z-.17);
 f.arch(x,y,w+.025,r,.101,tint,z,.055);
 for(const d of [-1,1]){
  const u=x+d*(w/2-.11);
  f.bar([u,y-.577,.261],[u,y+.078,z-.043],.041,rail);
  f.b(u,y-.601,.065,.66,rail,.249,.096)
 }
}
export function smallThree(f){
 const w=f.w;
 f.b(w/2,0,w,12.3,'#f5d399',0,.2);
 for(const y of [5,11.98])f.b(w/2,y,w,.241,chalk,.184,.236);
 f.b(w/2,.016,w,4.968,w>35?'#716659':'#edc586',.2,.06);
 const n=Math.max(1,Math.round(w/(w>35?2.29:4.34))),t=w/n;
 for(let i=0;i<n;i++){
  const x=(i+.5)*t;
  for(const y of [5.94,9.084]){
   f.b(x,y,1.396,1.911,chalk,.192,.09);
   f.b(x,y+.06,1.262,1.777,rail,.274,.021,0,'glass')
  }
  f.b(x,.82,t*.73,2.96,rail,.24,.046,0,'glass')
 }
}
