import {House,attach,seq} from './parade.js';
import {aperture} from './pilot.js';
import marks,{windows} from './literary-letters.js';
export {attach,seq,aperture};
export {ledge,post,fence,balcony} from './west.js';
export const chalk='#fff4e8',stone='#b19a89',rail='#28232a',cream='#fae1cb',sash='#faf0df';

const enamel=new Map();
export function mark(f,id,x,y,width,z,edge,height=width/marks[id][0]){
 if(f.small)return;
 const T=f.T;
 if(!windows[id]){f.text(id,x,y,width,height,edge,z,.055);return}
 const [i,left,top,w,h,sw,sh]=windows[id];
 if(!enamel.has(id)){
  const img=new Image(),map=new T.CanvasTexture(img);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
  const mat=new T.MeshStandardMaterial({map,roughness:.72,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,alphaTest:.46,emissiveMap:map,emissive:i===1?'#b5a793':'#383838'});
  img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-west-ready'))};
  img.src=new URL('../textures/literary-'+i+'.png',import.meta.url).href;
  enamel.set(id,mat);
 }
 f.text(id,x,y,width,height,edge,z,.043);
 const g=new T.PlaneGeometry(width,height),uv=g.attributes.uv;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(left+uv.getX(j)*w)/sw,1-(top+(1-uv.getY(j))*h)/sh);
 const obj=new T.Mesh(g,enamel.get(id));obj.position.set(x,y,z+.05);obj.name='literary-mark-'+id;
 f.root.add(obj)
}
export const terra='#bd5a40', burnt='#a14935', trim='#ecd9c8',ink='#292831',cap='#493539';
let bricks;
function clay(T){
 if(bricks)return bricks;
 const c=document.createElement('canvas');c.width=1024;c.height=512;
 const a=c.getContext('2d');let seed=958;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 a.fillStyle='#a67e6c';a.fillRect(0,0,1024,512);
 for(let j=0;j<8;j++)for(let i=-1;i<8;i++){
  const x=i*128+j%2*64,y=j*64,b=r()*20;
  a.fillStyle='rgb('+(220+b)+','+(204+b)+','+(192+b)+')';a.fillRect(x+1,y+1,126,60);
  a.fillStyle='rgb('+(199+b)+','+(191+b)+','+(187+b)+')';a.fillRect(x+3,y+5,122,56);
  a.fillStyle='#41333042';a.fillRect(x+3,y+58,123,3)
 }
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 bricks=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.93});
 return bricks
}
class Mason extends House{
 wall(l,r,y,Y,c,holes=[]){this.profile([[l,y],[r,y],[r,Y],[l,Y]],-.015,.235,c,holes,0,'brick')}
 brick(x,y,w,h,c=terra,z=.206,d=.141){this.b(x,y,w,h,c,z,d,0,'brick')}
 finish(){
  const o=super.finish();
  for(const a of o.children)if(a.isMesh&&a.name.endsWith('-brick')){
   const g=a.geometry,p=g.attributes.position,n=g.attributes.normal,uv=[];
   for(let i=0;i<p.count;i++){
    const u=Math.abs(n.getX(i))>.65?p.getZ(i):p.getX(i);
    uv.push(u/2.5,(Math.abs(n.getY(i))>.65?p.getZ(i):p.getY(i))/1.25)
   }
   g.setAttribute('uv',new this.T.BufferAttribute(new Float32Array(uv),2))
  }
  return o
 }
}
export function make(T,e,k,m,small){
 const f=new Mason(T,e,k,m,small,marks);
 f.materials={...f.materials,brick:clay(T)};
 return f
}
export function glass(f,holes,x,y,w,h,c,door=false,a=0,split=0,bars=1,trim=false){
 holes.push(f.opening(x,y,w,h,a,{trim,sash:c,door,split,bars,sill:!door,rim:.084}))
}
export function stripe(f,l,r,y,h,c,d=.24,z=.21){f.b((l+r)/2,y,r-l,h,c,z,d)}
export function lights(f,l,r,y,z,vertical=false,spacing=.207,size=.044){
 if(f.small)return;
 const n=Math.max(1,Math.round((r-l)/spacing));
 for(let i=0;i<=n;i++){
  const v=l+(r-l)*i/n,x=vertical?y:v,b=vertical?v:y;
  f.add(new f.T.CylinderGeometry(size*.77,size,size,7).rotateX(Math.PI/2).translate(x,b,z),'#ffe3a2','lit')
 }
}
export function collision(world,shape,edge,u,d,width,depth,h=1.1){
 const [[x,z],[a,b]]=edge,len=Math.hypot(a-x,b-z),dx=(a-x)/len,dz=(b-z)/len,ang=Math.atan2(-dz,dx);
 world.createCollider(shape.cuboid(width/2,h/2,depth/2).setTranslation(x+dx*u-dz*d,h/2,z+dz*u+dx*d).setRotation({x:0,y:Math.sin(ang/2),z:0,w:Math.cos(ang/2)}))
}
