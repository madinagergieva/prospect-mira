import {metal} from '../v18/court.js'
import {streetDetail} from '../scenery.js'
// Алaгирская 24–28. All coordinates in metres in the street frame.
// X follows the row, +Z faces the street. See also Reference/184/placements.json.
import * as T from '../../assets/three-B0k_xZFU.js'
import {decode} from '../districts.js'
import {building} from './street.js'
import {stem} from '../v18/wood.js'
import {remove} from './swap.js'
export async function alagir({scene,land,core,world,phi,sky,sun,daylight,mountain,renderer}){
 const path='./geo/v18/', get=async url=>{let r=await fetch('./geo/'+url);if(!r.ok)throw Error(url);return r}
 const image=new Image();image.src=path+'clouds.png'
 const base=new T.E(),group=new T.E(),C=Math.cos(phi),S=Math.sin(phi)
 const [ox,oz]=world(0,0),height=(x,z)=>land.y(...world(x,z))
 const local=(x,z)=>[(x-ox)*C-(z-oz)*S,(x-ox)*S+(z-oz)*C]
 base.name='Алагирская • пилот 18.4'
 base.rotation.y=phi;base.position.set(ox,0,oz);base.add(group)
 group.name='№ 24 и № 28 · уличная и дворовая стороны'
 const banner=building(group,height)
 const placed=[],collision=[],sizes=await (await get('v17/sizes.json')).json()
 // The footways, planting strips and court lanes follow the 17 height field.
 const rgb=[],pos=[],tmp=new T.U()
 function rect(x0,x1,z0,z1,h,hex,side){
  let col=new T._('#'+hex),edge=new T._('#'+(side||hex))
  const at=(x,z)=>[x,height(x,z)+h,z]
  function quad(a,b,c,d,k){for(let q of [a,b,c,a,c,d]){pos.push(...q);rgb.push(k.r,k.g,k.b)}}
  const wall=(a,b)=>{if(side)quad([a[0],a[1]-.28,a[2]],a,b,[b[0],b[1]-.28,b[2]],edge)}
  let nx=Math.max(1,Math.ceil((x1-x0)/2)),nz=Math.max(1,Math.ceil((z1-z0)/2))
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   let x=x0+(x1-x0)*i/nx,xx=x0+(x1-x0)*(i+1)/nx,z=z0+(z1-z0)*j/nz,zz=z0+(z1-z0)*(j+1)/nz
   let a=at(x,z),b=at(x,zz),c=at(xx,zz),d=at(xx,z)
   quad(a,b,c,d,col)
   if(!i)wall(a,b);if(!j)wall(d,a);if(i===nx-1)wall(c,d);if(j===nz-1)wall(b,c)
  }
 }
 function strip(l,r,z1,z2,h,c){rect(l,r,z1,z2,h,c,'9f8079')}
 const green=(a,b,c,d)=>{strip(a,b,c,d,.111,'929f55');strip(a,b,c,c+.086,.161,'dbc8a7');strip(a,b,d-.086,d,.161,'dbc8a7')}

 // Soviet court. Keep the two existing service entrances open.
 rect(-36,33,-16,-8.02,.043,'b9a29c')
 strip(-34.2,2.77,-10.65,-8.26,.084,'c9afa1');strip(7.32,33,-10.65,-8.26,.084,'c9afa1')
 for(let a of [[-34,-30.6],[-26.8,-7.1],[-3,2.52],[7.54,23.1],[27.5,33.66]])green(...a,-13.93,-10.9)
 rect(-17.2,28.2,-43.1,-15.99,.021,'91a060')
 rect(-16.99,28,-19.45,-15.48,.065,'aa938f')
 rect(-16.85,-13.61,-41.8,-19.45,.068,'bda198')
 rect(22.91,26.86,-42.9,-19.45,.068,'bda198')
 strip(-12.2,22,-36.52,-34.03,.099,'c5a99a')
 strip(14.55,17.31,-34,-19.48,.099,'cfb5a2')
 strip(-6.43,-3.96,-34,-19.48,.099,'cfb5a2')
 strip(-3.9,14.48,-21.2,-19.48,.099,'c4a490')
 strip(-3.91,14.49,-34,-32.12,.099,'c4a490')
 rect(-53.1,-36,-40,8.39,.032,'8f9c5e')
 rect(-50.7,-47.6,-40,8.37,.078,'bda198')
 rect(-46.6,-36.4,-12.1,-9.6,.062,'c1a594')
 rect(-35.93,-33.95,-32,7.99,.05,'bda198')
 rect(-38,-35.92,-9.5,8.45,.073,'bda198')
 const surf=new T.f()
 surf.setAttribute('position',new T.d(Float32Array.from(pos),3))
 surf.setAttribute('color',new T.d(Float32Array.from(rgb),3))
 surf.computeVertexNormals()
 let mat=new T.H({roughness:1,vertexColors:true,side:2})
 let paving=new T.z(surf,mat);paving.receiveShadow=true;paving.name='Покрытия · 13.0.1 / рельеф 17';base.add(paving)
 const batches=new Map()
 function put(name,x,z,r=0,s=1,dy=.085,tilt=false){
  if(x>2.42&&x<7.77&&z<-10.15&&z>-13.99&&/^(bush-|pink|blue|daisy)/.test(name))return
  const tree=name.startsWith('tree-')
  let [w,H,d]=sizes[name]||[2.07,1.44,4.27]
  const posY=height(x,z)+dy
  const ca=Math.cos(r),sa=Math.sin(r)
  tmp.position.set(x,posY,z);tmp.scale.setScalar(s)
  let pitch=0,roll=0
  if(tilt){
   pitch=-Math.atan2(height(x+sa,z+ca)-height(x-sa,z-ca),2)
   roll=Math.atan2(height(x+ca,z-sa)-height(x-ca,z+sa),2)
  }
  tmp.rotation.set(pitch,r,roll,'YXZ');tmp.updateMatrix()
  let key=name
  if(!batches.has(key))batches.set(key,[])
  batches.get(key).push(tmp.matrix.clone())
  if(tree)collision.push([x,z,0,1,.28*s,.28*s])
  else if(/^(set|bin|lamp|bench|bed|planter|g[012]|vaz|sedan|gazebo)/.test(name))collision.push([x,z,sa,ca,w*s*.5+.09,d*s*.5+.09])
  placed.push([key,x,z,r,s,dy])
 }
 const tree=(k,x,z,s=1,r=0,h=.04)=>put('tree-'+k,x,z,r,s,h)
 const pi=Math.PI
 // Only parked props change. No traffic entities are created or moved.
 const parked=[[-32.61,'sedan-72999c'],[-27.03,'sedan-f8dfaf'],[-21.45,'vaz2'],[-18.66,'sedan-647488'],[-13.08,'sedan-72999c'],[-10.29,'sedan-ab493b'],[-7.50,'sedan-f8dfaf'],[-1.92,'vaz3'],[8.86,'sedan-647488'],[11.65,'sedan-72999c'],[17.23,'sedan-ab493b'],[20.02,'sedan-647488'],[28.39,'sedan-f8dfaf'],[31.18,'sedan-72999c']]
 parked.forEach(([x,name],i)=>{
  let carAngle=(name.startsWith('vaz')?0:pi/2)+(i%3===0?pi:0)+.017*Math.sin(i*1.77)
  put(name,x,12.95+.09*Math.sin(i*4.23),carAngle,.967,.058,true)
 })
 ;[-43.1,-35.7,-18.45,-14,1.01,17.14,31.54,43.73].forEach((x,i)=>{
  tree([0,2,1,3][i%4],x,21.32,.93+.23*Math.sin(i*8)**2,i*.45,.129)
  for(let q of [-1,1])put('bush-'+(i%4),x+q*.72,21.28,.9*i,.56,.14)
 })
 // Street furniture and gate leaves have independent collisions.
 for(let x of [-48,-20.71,-6,9,25,48])collision.push([x,21.81,0,1,.34,.34])
 collision.push([-27.323,22.435,0,1,1.858,.501],[-29.75,22.43,0,1,1.07,.6],[-22.721,22.97,0,1,3.05,.29])
 collision.push([-43.42,8.17,0,1,8.39,.51],[-42.13,6.42,0,1,6.03,1.26])
 for(let x of [-13.17,13.61])collision.push([x,-14.12,0,1,1.98,.33])
 const trees=[ [0,-9,-23.9,1.27],[2,-11.3,-32.1,1.21],[3,19.65,-22.75,1.08],[1,20.62,-27.35,1.19],[0,20,-32.5,1.21],
 [2,-32,-12.45,1.25],[0,-21.35,-12.44,1.16],[1,-10.55,-12.36,1.21],[3,1.76,-12.46,1.09],[2,14.22,-12.32,1.19],[3,29.52,-12.21,1.08],
 [0,-39.76,3.8,1.45],[3,-43.4,-3.08,1.39],[1,-40.7,-7.18,1.38],[2,-45.45,-17.67,1.21],[0,-39.27,-27.2,1.29],[3,-37.46,-34.75,1.41],
 [3,-7.57,-39.83,1.44],[0,2.4,-39.9,1.16],[2,10.8,-39,1.43],[3,17.9,-38.47,1.37]]
 trees.forEach(([k,x,z,s],i)=>tree(k,x,z,s,i*.73,Math.abs(z+12.4)<1?.081:.003))
 let seed=1273;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function foliage(a,b,z,side=1){
  for(let x=a;x<b;x+=1.2+rand()*.45){
   put('bush-'+Math.floor(rand()*4),x,z,rand()*pi,.69+rand()*.21,.108)
   for(let j=0;j<3;j++)put(j? 'daisy':(rand()>.42?'blue':'pink'),x+rand()*.85-.4,z+side*(.62+rand()*.17),rand()*6.2,.56+rand()*.26,.106)
  }
 }
 // Preserve the deterministic courtyard placements of 18.1 except at the access path.
 // Advance only the street's random sequence, without drawing the former beds.
 for(let [a,b]of [[-47,-38],[-34,-31.2],[-26.25,-8.06],[-2.2,22.62],[28,33.66],[36.3,44]])
 for(let x=a;x<b;x+=1.2+rand()*.45)for(let k=0;k<14;k++)rand()
 for(let [a,b]of [[-33,-31],[-26,-7.65],[-2.4,22.95],[28.4,33.1]])foliage(a,b,-12.2,-1)
 // Court with carousel and slide from 13.4.5. Actual floor is at +0.58 m inside y0.
 put('y0',5.31,-26.73,pi,1,-.402,true)
 put('set',-20.34,-14.67,pi,1,.047,true)
 put('set',9.54,-14.7,pi,1,.046,true)
 put('bench',-10.61,-14.65,pi,1,.041,true)
 put('bin',-12.31,-14.59,0,1,.047,true)
 put('lamp',-3.52,-21.17,0,1,.082)
 put('lamp',17.95,-33.91,0,1,.02)
 put('bed',19.96,-29.97,0,1,.026,true)
 put('bed',-9.85,-20.97,0,1,.026,true)
 put('sedan-ab493b',-15.04,-26.83,pi/2,1,.067,true)
 put('sedan-f8dfaf',19.29,-17.91,pi,1,.068,true)
 for(let [x,z]of [[-8.6,-33.1],[3.1,-37.7],[19.9,-20.65],[13.88,-37.49],[-12.75,-22.7],[-12.33,-30],[-39.22,.11],[-40.43,7.4],[-39.05,-6.12],[-45.26,-13.4]]){
  put('flowers',x,z,rand()*pi,.93,.025)
  for(let i=0;i<8;i++)put(i%3?'daisy':'tuft',x+rand()*1.9-.94,z+rand()*1.7-.85,rand()*pi,.51+rand()*.49,.023)
 }
 // Planted edge below the south-east service wing
 rect(27.27,33.6,-31.92,-16.2,.051,'91a060')
 rect(33.58,44.1,-31.92,-23.32,.031,'8b9954')
 tree(1,31.6,-24.39,1.36,.1)
 tree(0,29.9,-28.76,1.21,.1)
 tree(3,36.98,-27.69,1.22,.6)
 tree(2,31.15,-19.92,1.06,1)
 foliage(27.9,32.72,-17.73)
 tree(0,-33.16,-36.96,1.26,.6)
 tree(1,-18.68,-42.7,1.32,.3)
 tree(2,-16.5,-39.62,1.18,1)
 rect(-35.55,-17.41,-46.61,-33.83,.038,'8d9d59')
 rect(-31.59,-15.99,-40.65,-34.64,.071,'ad9995')
 for(let [k,x] of [['g1',-29.54],['g0',-25.89],['g2',-22.24]])put(k,x,-43.07,0,1,.038,true)
 // Main paths remain walkable. Obstacles inside y0 are local to the carousel and slide.
 for(let [x,z,w,d] of [[5.38,-25.5,.75,2.89],[1.37,-27.72,1.5,1.5],[8.2,-30.22,1.62,1.38],[10.37,-25.7,2.34,1.2],[-.18,-22.11,2.45,.19]])collision.push([x,z,0,1,w,d])
 for(let x of [-28.73,-5.07,25.35])collision.push([x,-9.04,0,1,1.48,1.08])
 for(let x of [-30.21,-25.08,-22.21])collision.push([x,8.12,0,1,.96,.59])
 async function fetchMesh(key){
  if(key.startsWith('vaz')){
   const b=new Int16Array(await (await get('fleet/'+key.slice(3)+'.bin')).arrayBuffer())
   const xyz=new Float32Array(b.length/2),col=new Float32Array(xyz.length)
   for(let i=0,j=0;i<b.length;i+=6)for(let k=0;k<3;k++,j++){xyz[j]=b[i+k]/1000;col[j]=b[i+k+3]/32767}
   let g=new T.f();g.setAttribute('position',new T.d(xyz,3));g.setAttribute('color',new T.d(col,3));g.computeVertexNormals();return g
  }
  const b=await (await get('v17/'+key+'.bin')).arrayBuffer();return decode(b,sizes[key][3])
 }
 function instances(g,key,list,cast=true){
  let m=new T.A(g,mat,list.length);list.forEach((v,i)=>m.setMatrixAt(i,v))
  m.receiveShadow=true;m.castShadow=cast;m.name=key;base.add(m)
 }
 instances(metal(),"13.4.5 / y0 · опоры",batches.get("y0"))
 const trunks=Array.from({length:4},(_,k)=>stem(k))
 // Individual stems for the original trees around the three houses.
 const fleet=await(await get('fleet/places.json')).json()
 for(let k=0;k<4;k++){
  const extra=[]
  for(let key of ['-2_0','-2_-1'])for(let [id,X,Z,ry,s] of fleet[key]||[]){
   if(id!==k+24)continue
   let [x,z]=local(X,Z)
   if(x<-53||x>46||z<-42||z>23||x>-49&&x<34&&z>8.5&&z<14)continue
   tmp.position.set(x,height(x,z)-.06,z);tmp.rotation.set(0,ry-phi,0);tmp.scale.setScalar(s);tmp.updateMatrix()
   extra.push(tmp.matrix.clone())
  }
  if(extra.length)instances(trunks[k],'13.2.5 / 17 • ствол '+k,extra)
 }
 await Promise.all([...batches].map(async([key,list])=>{
  instances(await fetchMesh(key),key,list,!/^(blue|tuft|daisy|pink)/.test(key))
  if(/^tree-[0-3]$/.test(key))instances(trunks[+key.at(-1)],'13.2.5 / '+key,list)
 }))
 await image.decode()
 const tex=new T.p(image);tex.colorSpace=T.$;tex.needsUpdate=true
 const original={bg:scene.background,tone:renderer.toneMapping,exp:renderer.toneMappingExposure,ground:daylight.groundColor.clone(),type:renderer.shadowMap.type,mt:mountain?.visible}
 const edits=new Map()
 let on=false
 function apply(value){
  on=value;land.expand(value);streetDetail(value?183:false);land.pilotCut(value?portal:null);base.visible=value
  if(!on)for(let [geom,[old]] of edits)geom.setIndex(old)
  sky.mesh.visible=!value;if(mountain)mountain.visible=value?false:original.mt
  scene.background=value?tex:original.bg;renderer.toneMapping=value?0:original.tone
  renderer.toneMappingExposure=value?1:original.exp;renderer.shadowMap.type=value?0:original.type
  daylight.groundColor.copy(original.ground)
  if(value){
   sun.color.set(0xffdbbc);sun.intensity=3.8
   daylight.color.set(0xebe6ff);daylight.groundColor.set(0xd1b7df);daylight.intensity=1.98
   scene.fog.color.set(0xe4b6c3)
  }
  const d=value?68:95
  Object.assign(sun.shadow.camera,{left:-d,right:d,bottom:-d,top:d,near:value?1:.5,far:value?210:230})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=value?.04:.08;sun.shadow.bias=value?-.00015:-.0001
 }
 function frame(yaw,pitch,above,p){
  if(!on)return
  const dist=Math.hypot(p.x-ox,p.z-oz),home=dist<=91
  base.visible=dist<480||above>170
  if(!base.visible)for(const [g,[old]] of edits)if(g.index!==old)g.setIndex(old)
  const anchor=base.visible&&core.loaded.get('-4:0')
  if(anchor)anchor.traverse(m=>{
   let skip=remove[m.material?.name];if(!skip||!m.geometry?.index)return
   const geom=m.geometry
   if(!edits.has(geom)){
    const expected=m.material.name==='roof'?453:1386
    if(geom.index.count!==expected)throw Error('Алагирская · несовместимый сектор '+m.material.name)
    let old=geom.index,keep=[]
    for(let i=0;i<old.count;i+=3)if(!skip.includes(i/3))keep.push(old.getX(i),old.getX(i+1),old.getX(i+2))
    edits.set(geom,[old,new T.d(new Uint16Array(keep),1)])
   }
   const next=edits.get(geom)[1];if(geom.index!==next)geom.setIndex(next)
  })
  sun.intensity=home?3.8:3.01
  const x=home?ox:Math.floor(p.x/3)*3+1.5,z=home?oz:Math.floor(p.z/3)*3+1.5,h=home?-2.31:land.y(x,z)
  sun.position.set(x+C*66+S*59,49+h,z-S*66+C*59);sun.target.position.set(x,h,z)
  const span=home?68:above<26?70:108
  if(sun.shadow.camera.right!==span){
   Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span})
   sun.shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
  }
  scene.fog.near=48+above*.42;scene.fog.far=282+above*1.6
  if(above>135){scene.fog.near=110+above*1.1;scene.fog.far=442+above*3.1}
  tex.repeat.set(.62,.90);tex.offset.set(.18+Math.sin(-yaw-phi)*.16,-.27+pitch*.45);tex.updateMatrix()
 }
 // Cut only the old building occupancy cells, never bridge, prop or unloaded-tile checks.
 function portal(X,Z){
  if(Math.abs(X-ox)>18||Math.abs(Z-oz)>18)return false
  let [x,z]=local(X,Z)
  return x>3.105&&x<6.97&&z>-10.08&&z<10.0
 }
 function obstacle(X,Z){
  if(!on)return false
  let [x,z]=local(X,Z)
  if(Math.abs(x)>62||Math.abs(z)>56)return false
  if(z>-8.51&&z<7.28&&x>2.48&&x<7.63){
    if(x<=3.105||x>=6.97)return true
    if(z>6.22&&z<7.12&&x<5.355)return true
    if(z>3.95&&z<6.91&&x>6.712)return true
  }
  return collision.some(([u,v,s,c,w,d])=>Math.abs((x-u)*c-(z-v)*s)<w&&Math.abs((x-u)*s+(z-v)*c)<d)
 }
 base.visible=false;scene.add(base)
 return {banner,apply,frame,obstacle,placed,edits,base,local,portal}
}
