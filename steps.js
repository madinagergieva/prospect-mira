import {three as T} from './city/three.js';
import {B as Flat} from './assets/three-B0k_xZFU.js';
const marks=[],last=new T.Vector3();
let side=1,slot=0,active=false;
function prepare(scene){
 const canvas=document.createElement('canvas');canvas.width=8;canvas.height=12;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';
 ctx.fillRect(2,0,4,1);ctx.fillRect(1,1,6,5);ctx.fillRect(2,6,4,1);ctx.fillRect(2,8,4,3);
 const tex=new T.CanvasTexture(canvas);tex.magFilter=tex.minFilter=1003;
 const shape=new T.PlaneGeometry(.225,.335);shape.rotateX(-Math.PI/2);
 for(let i=0;i<24;i++){
  const m=new T.Mesh(shape,new Flat({color:'#344574',map:tex,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
  m.visible=false;scene.add(m);marks.push(m)
 }
}
export function steps(scene,player,dt,winter){
 if(!marks.length)prepare(scene);
 const pos=player.avatar.position;
 if(!winter||!player.avatar.visible){for(const m of marks)m.visible=false;active=false;return}
 for(const m of marks)if(m.visible){m.material.opacity-=dt*.05;if(m.material.opacity<=0)m.visible=false}
 const dx=pos.x-last.x,dz=pos.z-last.z,len=Math.hypot(dx,dz);
 if(!active||len>2){last.copy(pos);active=true;return}
 if(player.motion?.up||len<.52)return;
 const m=marks[slot];slot=(slot+1)%marks.length;
 m.position.set(pos.x+side*.135*dz/len,Math.max(.14,pos.y+.115),pos.z-side*.135*dx/len);
 m.rotation.y=Math.atan2(-dx,-dz)+.07*side;
 m.material.opacity=.39;m.visible=true;side=-side;last.copy(pos);
}
