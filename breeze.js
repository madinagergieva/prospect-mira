import {three as T} from './city/three.js';
import {A as Instances,B as Flat} from './assets/three-B0k_xZFU.js';
const {sin,cos,PI}=Math;
export const clock={value:0}, walker={value:0}, trees=[];
const eye={value:new T.Vector3(0,0,1)};
export const windGL='float wave(vec2 p,float t){return pow(.5+.5*sin(t*1.52-dot(p,vec2(.31,.21))),4.);}';
export function shadePath(mat){
 mat.onBeforeCompile=s=>{
  s.uniforms.airTime=clock;
  s.vertexShader='varying vec2 tileP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntileP=position.xz;');
  s.fragmentShader='varying vec2 tileP;uniform float airTime;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 pD=tileP*3.+vec2(.36,.19)*sin(airTime*1.6-tileP.y*.2);
    float dapple=sin(pD.x+cos(pD.y*1.42))*cos(pD.y+sin(pD.x*.77));
    diffuseColor.rgb*=1.-.145*smoothstep(.22,.58,dapple);`);
 };
}
// Inject after the material's own shader hook, including streamed scenery.
globalThis.miraCut=(mat,s)=>{
 if(!(mat.isMeshStandardMaterial||mat.isMeshBasicMaterial||mat.isMeshLambertMaterial||mat.isMeshPhongMaterial)||mat.depthTest===false)return;
 s.uniforms.miraEye=eye;
 s.vertexShader='varying vec3 miraView;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nmiraView=mvPosition.xyz;');
 s.fragmentShader='varying vec3 miraView; uniform vec3 miraEye;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 if(miraEye.z<0. && miraView.z>miraEye.z+1.36 && dot(miraView,viewMatrix[1].xyz)+cameraPosition.y>.23){
   vec2 delta=(miraView.xy*(miraEye.z/miraView.z)-miraEye.xy)*vec2(.88,.7);
   float hole=1.-smoothstep(.85,1.93,length(delta));
   vec2 cell=floor(gl_FragCoord.xy/3.);
   float level=fract(dot(mod(cell,4.),vec2(.5,.75))+dot(floor(mod(cell,4.)*.5),vec2(.125,.1875)));
   if(level<hole*.97) discard;
 }`);
};
let batch,seed=992,ghost=new T.Group();
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function build(scene){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,0,-.25,.48,0,.54,.35,0,1,0,0,.12,-.46,0,0,0,.25]),3));
 g.setIndex([0,1,5,1,2,5,2,3,5,3,4,5,4,0,5]);
 batch=new Instances(g,new Flat({side:2,toneMapped:false}),1600);
 batch.frustumCulled=false;batch.name='mira-breeze';scene.add(batch);
 for(const a of trees)a.bits=Array.from({length:36},()=>[rnd()*6.28,rnd(),rnd(),rnd()]);
}
export function air(we,r,third,p){
 const t=clock.value=we.skyTime;
 if(third){eye.value.copy(r.position);eye.value.y+=.21;eye.value.applyMatrix4(we.camera.matrixWorldInverse)}
 else eye.value.set(0,0,1);
 walker.value=we.reduceMotion?0:r.runAmount||0;
 if(!batch)build(we.scene);
 batch.visible=!we.reduceMotion;
 if(!batch.visible)return;
 let n=0;
 const dim=we.mode==='night'?.38:we.mode==='sunset'?.84:1;
 const tint=new T.Color();
 function bit(x,y,z,w,h,ang,roll,color,light=dim){
  if(n>=1600||w<.001)return;
  ghost.position.set(x,y,z);ghost.scale.set(w,h,h);ghost.rotation.set(roll,ang*.34,ang);ghost.updateMatrix();
  batch.setMatrixAt(n,ghost.matrix);batch.setColorAt(n++,tint.set(color).multiplyScalar(light));
 }
 const range=we.quality==='low'?20:35;
 for(const a of trees){
  const {x,y,z}=a;if(Math.abs(p.z-z)>range||Math.abs(p.x-x)>range)continue;
  const phase=t*1.52-x*.31-z*.21, gust=(.5+.5*sin(phase))**4;
  const gold=cos(z*3)>.36;
  for(let j=0;j<a.bits.length;j++){
   const [q,u,v,b]=a.bits[j],f=t*(2+u)+q;
   const col=gold?(v>.5?0xffbc4d:0xe67830):(v>.5?0xc1cc57:0x96af37);
   if(j<24){
    const d=1.7+u*1.15;
    bit(x+d*cos(q)+.21*gust,y-2.95+v*1.85+.075*sin(f),z+d*sin(q),.13,.14,q+.45*sin(f),.8*sin(f),col);
   }else if(j<30&&we.weather.mode!=='snow'){
    const life=(t*(.105+.052*b)+u)%1;
    const h=(y-2)*(1-life);
    bit(x+2*cos(q)+life*3+.52*sin(f*.71)+.31*gust,.16+h,z+2*sin(q)+life*1.7+.51*cos(f*.6),.112*Math.min(1,h*4),.117,f*.7,f*1.32,col);
   }else if(we.weather.mode==='clear'){
    const w=.026*Math.max(0,sin(f*.74))**2;
    bit(x+4*cos(q)+.48*sin(f*.56),.48+v*3+.35*sin(f*.5),z+3*sin(q),w,w*1.7,q,t,0xffedac,1.7);
   }
  }
  if(gust>.72&&a.bits[0][1]>.42){
   for(let j=0;j<13;j++){
    const u=j/12,d=(u-.5)*1.6-cos(phase)*3;
    bit(x+d,1.85+.19*sin(phase+u*3),z+d*.58,.082,.026*sin(PI*u)*(gust-.72)*3.57,.3*cos(phase+u*3),.3,0xffedbd);
   }
  }
 }
 if(we.mode!=='day')for(const l of we.district.promenade.lamps){
  if(l.gain!==.105||Math.abs(l.z-p.z)>range)continue;
  for(let k=0;k<8;k++){
   const f=t*1.3+k*2.39+l.z,w=.036*(.5+.5*cos(f*1.5));
   bit(l.x+.58*sin(f),2.8+.68*cos(f*.7+k),l.z+.63*cos(f),w,w*1.6,f,t,0xffce65,2.1);
  }
 }
 batch.count=n;batch.instanceMatrix.needsUpdate=true;if(n)batch.instanceColor.needsUpdate=true;
}
let shot=null;
export function frameSubject(dialog,pos,talk=false){
 shot={dialog,pos,talk,time:0};
}
export function cameraMove(r,dt,speed,playing){
 const smooth=(rate)=>1-Math.exp(-rate*dt);
 r.runAmount=(r.runAmount||0)+(Math.min(1,speed/3.6)-(r.runAmount||0))*smooth(8);
 if(!r.follow||r.follow.distanceTo(r.position)>2)r.follow=r.position.clone();
 r.follow.lerp(r.position,r.reducedMotion?1:smooth(11));
 r.pull=(r.pull||0)+((playing&&!r.reducedMotion?Math.min(1,speed/6):0)-(r.pull||0))*smooth(3.2);
 if(shot&&!shot.dialog.open)shot=null;
 if(shot&&playing)shot=null;
 if(shot&&!r.reducedMotion){
  shot.time+=dt;
  const dx=shot.pos.x-r.position.x,dz=shot.pos.z-r.position.z;
  const aim=Math.hypot(dx,dz)>.35?Math.atan2(-dx,-dz):r.yaw;
  const arc=shot.talk?0:.46*Math.sin(Math.min(1,shot.time/4)*Math.PI);
  const delta=aim+arc-r.yaw;
  r.shotAngle=Math.atan2(Math.sin(delta),Math.cos(delta));
  r.shotHeight=shot.talk?7.3:15;
  r.shotPitch=shot.talk?.39:.57;
  r.shotCenter=new T.Vector3(r.position.x+dx*.49,shot.talk?1.26:2.6,r.position.z+dz*.49);
 }
 r.blend=(r.blend||0)+((shot&&!r.reducedMotion?1:0)-(r.blend||0))*smooth(shot?3:6);
 if(r.blend<.001)r.blend=0;
}
