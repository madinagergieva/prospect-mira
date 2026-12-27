import {profile} from './v1818/video.js'
import {sector} from './v1817/stream.js'
import {nearLane,grow16} from './v1816/block.js'
import {solid15,tidy15} from './v1815/court.js'
import {elevations} from './v181/elevations.js'
import {district} from './districts.js'
import {buildings,facades} from './architecture16.js'
import {scenery} from './scenery.js'
import {pilot} from './pilot/assemble.js'
import {streets} from './streets.js'
import {crossing} from './bridge.js'
import {three as T} from '../city/three.js'
import earcut from './earcut.js'

import {cleanup,profiles,residence} from './v1814/homes.js'
async function get(url){
 for(let attempt=0;;attempt++){
  try{
   const r=await fetch('./geo/'+url,{cache:attempt?'reload':'default'})
   if(!r.ok)throw Error(url+' '+r.status)
   return r
  }catch(e){if(attempt>=2)throw e;await new Promise(r=>setTimeout(r,150*(1+attempt)))}
 }
}
export async function landscape(scene,core,changed){
 const [cfg,H,route]=await Promise.all([get('config.json').then(r=>r.json()),get('height.bin').then(r=>r.arrayBuffer()).then(b=>new Float32Array(b)),get('route.json').then(r=>r.json())])
 const types=await get('arch/types.json').then(r=>r.json())
 const assembly=await pilot(get,changed)
 const [areas,zones,props]=await Promise.all([district(scene,get,y,changed),get('zones16.json').then(r=>r.json()),scenery(scene,get,y,changed)])
 const newTiles=new Set(await (await get('v181/index.json')).json()),layers=elevations(scene,y)
 let thematic=false,expanded=false,night14=false
 function lighting14(on){
  if(on===night14)return
  night14=on
  for(const t of tiles.values())for(const h of t.homes14)h.userData.light(on)
 }
 function colorize(m){
  if(!m.userData.natural)return
  m.geometry.setAttribute('color',thematic?m.userData.zoning:m.userData.natural)
 }
 function toggle(on){
  thematic=on;assembly.theme(on);for(const t of tiles.values())t.root.traverse(colorize)
  changed()
 }
 const tiles=new Map(),pending=new Set(),done=new WeakSet()
 let loading=0,error='',focus='',waiting=0
 const failed=new Set()
 function track(job){
  waiting++;job.catch(e=>{error=String(e);console.error(e)}).finally(()=>{waiting--;changed()})
 }
 const limits=cfg.boundsXZ
 function y(x,z){
  const a=Math.max(0,Math.min(1199.9999,(x+7600)/10)),b=Math.max(0,Math.min(1199.9999,(z+8400)/10))
  const i=a|0,j=b|0,n=i+j*1201,u=a-i,v=b-j
  return u+v<=1?H[n]+(H[n+1]-H[n])*u+(H[n+1201]-H[n])*v:H[n+1202]+(H[n+1201]-H[n+1202])*(1-u)+(H[n+1]-H[n+1202])*(1-v)
 }
 const rampUniform={value:0}
 function ground(x,z,size,n,url,offset){
  let g=new T.PlaneGeometry(size,size,n,n);g.rotateX(-Math.PI/2);const a=g.attributes.position
  for(let i=0;i<a.count;i++){let px=x+size/2+a.getX(i),pz=z+size/2+a.getZ(i);a.setXYZ(i,px,y(px,pz)+offset,pz)}
  g.computeVertexNormals()
  const image=new Image(),texture=new T.CanvasTexture(image)
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
  image.onload=()=>{texture.needsUpdate=true;changed()}
  image.onerror=()=>{error='Текстура '+url;changed()}
  window.miraTexture(image,'./geo/'+url)
  let m=new T.Mesh(g,new T.MeshStandardMaterial({map:texture,roughness:1}))
  if(x===-800&&z===0&&size===400){
   m.material.onBeforeCompile=shader=>{
    shader.uniforms.cutPilot=rampUniform
    shader.vertexShader='varying vec2 pilot185;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n pilot185=mat2(0.9181779721533267,0.3961681605737704,-0.3961681605737704,0.9181779721533267)*(position.xz-vec2(-665.74,38.47));')
    shader.fragmentShader='uniform float cutPilot; varying vec2 pilot185;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if(cutPilot>0.5 && pilot185.x>4.18 && pilot185.x<7.15 && pilot185.y<6.37 && pilot185.y> -8.63) discard;')
   }
   m.material.customProgramCacheKey=()=>'alagir185'
  }
  m.receiveShadow=true;return m
 }
 const bridge=crossing(scene,y)
 const atlas=ground(-7600,-8400,12000,300,'shaded.webp',-6);scene.add(atlas)
 function houses(rows){
  const m=buildings(rows,y,zones,types,colorize)
  m.castShadow=m.receiveShadow=true
  return m
 }
 function nearby(t,x,z,above){
  if(t.forecourt)t.forecourt.visible=!props.atKosta&&!thematic&&above<260
  if(t.garden)t.garden.visible=!thematic&&above<260
  if(t.laneBeds)t.laneBeds.visible=!accessCut&&!thematic&&above<260
  if(!t.walls)return
  const d=Math.hypot(Math.max(t.x-x,0,x-t.x-400),Math.max(t.z-z,0,z-t.z-400))
  const show=t.root.visible&&!thematic&&above<245&&d<profile.range
  if(show&&!t.front){
   t.front=facades(t.walls);t.front.name='Facade';t.front.receiveShadow=true;t.root.add(t.front)
  }
  if(t.front){
   t.front.visible=show
   if(d>390||above>265){t.root.remove(t.front);assembly.release(t.front);t.front=null}
  }
 }
 function fit(root){
  if(done.has(root))return
  done.add(root);root.updateWorldMatrix(true,true)
  const p=new T.Vector3(),mat=new T.Matrix4()
  root.traverse(m=>{
   if(!m.isMesh)return
   if(m.isInstancedMesh){
    for(let i=0;i<m.count;i++){
     m.getMatrixAt(i,mat);p.setFromMatrixPosition(mat).applyMatrix4(m.matrixWorld)
     mat.elements[13]+=y(p.x,p.z);m.setMatrixAt(i,mat)
    }
    m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();return
   }
   const a=m.geometry.attributes.position
   if(!a)return
   const box=m.geometry;box.computeBoundingBox()
   const bounds=box.boundingBox.clone().applyMatrix4(m.matrixWorld)
   if(bounds.min.x>=-220&&bounds.max.x<=220&&bounds.min.z>=-1220&&bounds.max.z<=220)return
   if(['ground','water','bank','rail','paving','park','road'].includes(m.material?.name)){
    m.visible=false;return
   }
   const inv=m.matrixWorld.clone().invert()
   m.geometry=box.clone();const attr=m.geometry.attributes.position
   for(let i=0;i<attr.count;i++){
    p.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);p.y+=y(p.x,p.z);p.applyMatrix4(inv);attr.setXYZ(i,p.x,p.y,p.z)
   }
   m.geometry.computeBoundingSphere()
  })
 }
 for(const m of core.root.children)if(m.name==='procedural-park-canopies')fit(m)
 for(const m of core.loaded.values())fit(m)
 const tileKey=(x,z)=>Math.floor(x/400)+'_'+Math.floor(z/400)
 let accessCut=null
 function collision(x,z){
  if(solid15(x,z)||bridge.wall(x,z))return 1
  if(x<=-7599||x>=4399||z<=-8399||z>=3599)return 1
  const t=tiles.get(tileKey(x,z));if(!t)return 2
  const n=Math.floor((z-t.z)*2)*800+Math.floor((x-t.x)*2)
  const prior=(t.mask.charCodeAt(n>>3)>>(7-(n&7)))&1
  return areas.collision(x,z)||props.collision(x,z)?1:assembly.collision(tileKey(x,z),n,x,z,prior&&accessCut?.(x,z)?0:prior)
 }
 function discard(t){
  scene.remove(t.root)
  assembly.release(t.root)
 }
 let want=[]
 async function request(q){
  pending.add(q.id);loading++
  try{
   const [a,plus,rows]=await Promise.all([get('tiles/'+q.id+'.json').then(r=>r.json()),newTiles.has(q.id)?get('v181/map/'+q.id+'.json').then(r=>r.json()):null,sector(q.id)])
   if(!want.find(w=>w.id===q.id))return
   areas.tile(a.b)
   const root=new T.Group(),x=q.i*400,z=q.j*400
   const floor=ground(x,z,400,40,'tiles/'+q.id+'.png',-.045)
   root.add(floor);streets(a,root,y)
   const garden=props.garden(q.id,rows);if(garden)root.add(garden)
   const forecourt=q.id==='-2_0'?props.garden(q.id,rows,'forecourt'):null;if(forecourt)root.add(forecourt)
   const laneBeds=q.id==='-2_0'?props.garden(q.id,rows,true):null;if(laneBeds)root.add(laneBeds)
   const homes14=[]
   if(q.id==='-10_-6')tidy15(plus)
   if(plus&&(q.id==='-10_-6'||q.id==='-10_-5')){
    grow16(plus,a.b,profiles)
    for(let n of ['p','t','y','g'])if(plus[n])plus[n]=plus[n].filter(a=>{
     const j=n==='p'||n==='t'?1:0;return !nearLane(a[j],a[j+1],n==='t'?2.6:2.15)
    })
   }
   cleanup(plus)
   for(const b of a.b)if(profiles[b.id]){
    const h=residence(b,y);h.userData.light(night14);homes14.push(h);root.add(h)
   }
   let ext=a.b.filter(b=>!profiles[b.id]&&!b.core&&!assembly.add(root,b,houses))
   let walls=null; if(ext.length){const building=houses(ext);root.add(building);walls=building.userData.wallList}
   layers.add(q.id,plus);scene.add(root);tiles.set(q.id,{homes14,plus,rows,root,x,z,walls,garden,laneBeds,forecourt,mask:atob(a.mask),floor})
  }catch(e){if(want.some(w=>w.id===q.id)){failed.add(q.id);error=String(e);console.error(e)}}
  finally{pending.delete(q.id);loading--;changed();pump()}
 }
 function pump(){
  for(const q of want){
   if(loading>=3)break
   if(!tiles.has(q.id)&&!pending.has(q.id)&&!failed.has(q.id))request(q)
  }
 }
 function update(p,above,yaw,pitch){
  const x=p.x,z=p.z,ix=Math.floor(x/400),iz=Math.floor(z/400)
  const far=above>720,big=above>160
  const f=ix+'_'+iz+'_'+(above>48)+'_'+big+'_'+far
  if(f!==focus){
   focus=f;want=[];if(failed.size){failed.clear();error=''}
   const rad=far?1:big?3:above>48?2:1
   for(let i=Math.max(ix-rad,-19);i<=Math.min(ix+rad,10);i++)
    for(let j=Math.max(iz-rad,-21);j<=Math.min(iz+rad,8);j++)
     want.push({id:i+'_'+j,i,j,d:Math.hypot(i*400+200-x,j*400+200-z)})
   want.sort((a,b)=>a.d-b.d)
   for(const [id,t] of tiles)if(Math.abs(t.x/400-ix)>rad||Math.abs(t.z/400-iz)>rad){layers.drop(id);tiles.delete(id);discard(t)}
   pump()
  }
  for(const t of tiles.values())t.root.visible=!far&&Math.hypot(x-t.x-200,z-t.z-200)<(big?1450:780)
  for(const t of tiles.values())nearby(t,x,z,above)
  const on=expanded&&!thematic&&Math.hypot(x+665.74,z-38.47)>91
  layers.update(p,above,on)
  props.update(p,above,tiles,thematic,on,yaw,pitch);areas.update(p,above,tiles,thematic,on,accessCut?props.inParking:null,props.atKosta)
  const radius=far?0:Math.min(1400,335+above*2.6)
  const dist=c=>Math.hypot(Math.max(0,c.bounds[0]-x,x-c.bounds[2]),Math.max(0,c.bounds[1]-z,z-c.bounds[3]))
  core.updateVisibility(p)
  for(const c of core.manifest.chunks){
   const m=core.loaded.get(c.id)
   if(m)m.visible=dist(c)<radius
  }
  if(!far){
   for(const c of core.manifest.chunks.filter(c=>!core.loaded.has(c.id)&&!core.pending.has(c.id)&&dist(c)<radius+65).sort((a,b)=>dist(a)-dist(b)).slice(0,Math.max(0,3-core.active))){
    core.request(c).then(()=>{fit(core.loaded.get(c.id));changed()}).catch(e=>{error=String(e);changed()})
   }
  }
  core.promenade.root.visible=!far&&Math.abs(x)<600
  atlas.visible=above>60
 }
 return {propsReset:()=>props.reset(),track,lighting14,ramp185(v){rampUniform.value=v?1:0},pilotCut(fn){accessCut=fn},expand(value){expanded=value},areas,assembly,toggle,cfg,y:bridge.level,route,update,collision,info:()=>({...layers.info(),...areas.info(),...assembly.info(),...props.info(),tiles:tiles.size,requested:want.length,loading:loading+waiting,error,glb:core.loaded.size,visible:core.visibleChunks})}
}
