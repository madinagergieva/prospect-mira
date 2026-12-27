let broomTip=null;export function sweep(v){broomTip={x:v.x,z:v.z,t:time}}
let chaseDog=null;export function puppy(v,run){chaseDog=run?{...v,t:time}:null}
import {three as T} from './city/three.js';
import {at as Sphere,B as Flat,s as merge} from './assets/three-B0k_xZFU.js';
const {sin,cos,PI,hypot}=Math, clamp=x=>Math.min(1,Math.max(0,x));
const plumage=new T.MeshStandardMaterial({vertexColors:true,roughness:.89});
const flock=[],lamps=[];
let time=0,meal=null;
export function feedAt(x,z){meal={x,z,until:time+.21}}
function part(parent,x,y,z,draw){
 const pieces=[];
 function add(c,x,y,z,w,h,d,tilt=0,box=false){
   const geo=box?new T.BoxGeometry(w*2,h*2,d*2):new Sphere(1,9,6).scale(w,h,d);
   geo.rotateX(tilt).translate(x,y,z);
   const tint=new T.Color(c),rgb=new Float32Array(geo.attributes.position.count*3);
   for(let i=0;i<rgb.length;i+=3)tint.toArray(rgb,i);
   geo.setAttribute('color',new T.BufferAttribute(rgb,3));pieces.push(geo);
 }
 draw(add);
 const mesh=new T.Mesh(merge(pieces,false),plumage);
 mesh.castShadow=mesh.receiveShadow=true;mesh.position.set(x,y,z);parent.add(mesh);
 return mesh;
}
function pigeon(scene,i,x,z){
 const root=new T.Group();scene.add(root);root.name='mira-pigeon-'+i;
 const grey=['#93a6c4','#70809c','#b2b7c8','#dad8ce','#8088a5'][i%5],ink='#29314c';
 const body=part(root,0,.235,0,a=>{
   a(grey,0,0,0,.165,.161,.253,-.24);
   a(ink,0,-.015,-.258,.117,.03,.146,-.13,true);
   a('#53617c',0,.007,-.233,.116,.028,.102,-.13,true);
   a('#73578c',0,.088,.12,.137,.116,.137);
   a('#287e80',0,.138,.141,.129,.114,.122);
 });
 const head=part(body,0,.24,.17,a=>{
   a('#414b66',0,0,0,.114,.112,.116);
   a('#ffc480',0,-.018,.132,.036,.023,.058,.17,true);
   for(let s of [-1,1]){
    a('#ffc453',s*.105,.015,.04,.018,.028,.026);
    a('#100f24',s*.119,.017,.041,.009,.018,.015)
   }
 });
 const wings=[],feet=[];
 for(let s of [-1,1]){
   wings.push(part(body,s*.105,.078,.018,a=>{
    a(grey,s*.13,0,-.055,.186,.06,.156);
    a('#475574',s*.326,0,-.088,.183,.034,.128);
    for(let k=0;k<4;k++)a(ink,s*(.432-.026*k),0,-.19+.062*k,.104,.018,.029,0,true);
    for(let k=0;k<2;k++)a(ink,s*(.183+k*.058),.047,-.075,.017,.014,.11,0,true);
   }));
   feet.push(part(root,s*.063,.038,.02,a=>{
    a('#cc5946',0,.028,0,.018,.055,.016,0,true);
    a('#ee8552',0,-.022,.025,.024,.014,.048,0,true)
   }));
 }
 const shade=new T.Mesh(new Sphere(1,10,5).scale(.205,.007,.255),new Flat({color:'#19142e',transparent:true,opacity:.32,depthWrite:false}));
 scene.add(shade);
 root.scale.setScalar(1.13);
 flock.push({root,body,head,wings,feet,shade,x,z,home:z,i,phase:i*2.39,flight:null,cool:0});
}
function start(we){
 const path=we.district.promenade;
 for(const z of [-516,-497,-575,-413,-322,-226,-122,-702,-810,-915,-1045]){
  for(const [u,v] of [[-1.42,.25],[-.32,1.22],[.75,.41],[1.49,-.53],[-.58,-.88]]){
   pigeon(we.scene,flock.length,path.center(z+v)+u,z+v)
  }
 }
 const tex=document.createElement('canvas');tex.width=tex.height=64;
 const c=tex.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
 for(const [p,a] of [[0,1],[.2,.53],[.5,.15],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')');
 c.fillStyle=g;c.fillRect(0,0,64,64);
 const glow=new Flat({map:new T.CanvasTexture(tex),color:'#ffad46',transparent:true,blending:2,depthWrite:false});
 const halo=new T.PlaneGeometry(2.42,2.42);
 for(const l of path.lamps.filter(l=>l.gain===.105)){
  const lamp=new T.Mesh(halo,glow);lamp.position.set(l.x,3.21,l.z);we.scene.add(lamp);lamps.push(lamp);
 }
}
export function updateBirds(we,r,dt){
 if(!flock.length)start(we);
 time+=dt;
 const p=r.avatar.visible?r.position:we.camera.position;
 for(const l of lamps){
   l.visible=we.night>.01&&Math.abs(l.position.z-p.z)<62;
   if(l.visible){l.quaternion.copy(we.camera.quaternion);l.material.opacity=we.night*.77}
 }
 for(const b of flock){
   const {i,phase,root,body,head,feet,shade,wings}=b;
   root.visible=shade.visible=Math.abs(b.z-p.z)<38&&Math.abs(b.x-p.x)<30;
   if(!root.visible){b.flight=null;continue}
   const d=Math.min(hypot(b.x-p.x,b.z-p.z),broomTip&&time-broomTip.t<.15?hypot(b.x-broomTip.x,b.z-broomTip.z)+1.53:100,chaseDog&&time-chaseDog.t<.2?hypot(b.x-chaseDog.x,b.z-chaseDog.z):100);
   if(meal&&time<meal.until&&!b.flight&&d>3&&hypot(b.x-meal.x,b.z-meal.z)<5){const k=1-Math.exp(-dt*1.6);b.x+=(meal.x+.53*cos(phase)-b.x)*k;b.z+=(meal.z+.52*sin(phase)-b.z)*k}
   if(!b.flight&&time>b.cool&&d<2.38+.14*(i%4)){
     let z=b.z+(p.z>b.z?-1:1)*(6.1+i%4);
     if(Math.abs(z-b.home)>12)z=b.home;
     const x=we.district.promenade.center(z)+1.5*sin(phase+.6);
     b.flight={x,z,start:time+.035*(i%4),span:2.1+.14*(i%3)}
   }
   const f=b.flight,u=f?clamp((time-f.start)/f.span):0;
   const lift=sin(PI*u),spread=clamp(lift*5),travel=u*u*(3-2*u);
   const bob=time*3+phase,peck=Math.pow(Math.max(0,sin(bob)),5);
   const x=f?b.x+(f.x-b.x)*travel+.52*sin(phase)*lift:b.x+.12*sin(bob*.38);
   const z=f?b.z+(f.z-b.z)*travel:b.z+.13*cos(bob*.38);
   root.position.set(x,.121+lift*(1.9+.3*(i%4)),z);
   root.rotation.y=f?Math.atan2(f.x-b.x,f.z-b.z):phase+.4*sin(bob*.38);
   body.rotation.x=(1-spread)*peck*.73-spread*.19*cos(PI*u);
   body.position.y=.235+.012*sin(2*bob);
   head.position.z=.17+.026*sin(bob*2)+peck*.04;
   head.rotation.x=(1-spread)*peck*.84;
   head.rotation.y=.27*cos(bob*.71);
   for(let j=0;j<2;j++){
    const s=j?1:-1;
    const w=wings[j];
    w.rotation.order='YXZ';
    w.rotation.y=s*(1-spread)*1.36;w.rotation.z=s*(-.25*(1-spread)+spread*1.12*sin(time*31+phase));
    w.scale.x=.64+.36*spread;w.scale.z=.7+.3*spread;
    feet[j].position.z=.02+s*.038*sin(4*bob)-spread*.09;
    feet[j].position.y=.038+.022*Math.max(0,s*sin(4*bob))+spread*.068;
   }
   shade.position.set(x,.121,z);shade.material.opacity=.32-.23*lift;
   if(u===1){b.x=f.x;b.z=f.z;b.flight=null;b.cool=time+1}
 }
}
export function nearestBird(p){
 let best=4.8,target=null;
 for(const b of flock)if(!b.flight&&b.root.visible){
  const q=b.root.position,d=hypot(q.x-p.x,q.z-p.z);
  if(d<best){best=d;target=q}
 }
 return target
}
