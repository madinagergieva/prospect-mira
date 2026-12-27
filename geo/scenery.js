import {profile} from './v1818/video.js'
import {stem} from './v18/wood.js'
let alagir18=false
let east1810=false
export function streetDetail(value){east1810=value===1810;alagir18=east1810?188:value}
import {decode} from './districts.js'
import {beds} from './gardens.js'
import {three as T} from '../city/three.js'
import {A as InstancedMesh} from '../assets/three-B0k_xZFU.js'
export async function scenery(scene,get,y,changed){

 const models=await (await get('fleet/models.json')).json()
 const batches=new Map(),assets=new Map(),wait=new Set(),failed=new Set()
 const material=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.89})
 const root=new T.Group();root.name='Mira 16 • городская среда';scene.add(root)
 let version=0,last='',counts={},obs=[]
 async function acquire(id){
  if(wait.has(id)||failed.has(id))return
  wait.add(id)
  try{
   if(id>=24&&id<=28){
    const buf=await (await get('v17/tree-'+(id-24)+'.bin')).arrayBuffer()
    assets.set(id,decode(buf,buf.byteLength/27));return
   }
   const a=new Int16Array(await (await get('fleet/'+id+'.bin')).arrayBuffer())
   if(!a.length||a.length%18)throw Error('geometry '+id)
   const pos=new Float32Array(a.length/2),col=new Float32Array(a.length/2)
   for(let i=0,j=0;i<a.length;i+=6)for(let k=0;k<3;k++,j++){pos[j]=a[i+k]/1000;col[j]=a[i+k+3]/32767}
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.BufferAttribute(pos,3))
   geometry.setAttribute('color',new T.BufferAttribute(col,3));geometry.computeVertexNormals()
   assets.set(id,geometry)
  }catch(e){failed.add(id);console.warn(e)}
  finally{wait.delete(id);version++;changed()}
 }
 const obj=new T.Group()
 const csRef=Math.cos(.4073397618113286),snRef=Math.sin(.4073397618113286)
 function localStem(x,z){
  const u=(x+665.74)*csRef-(z-38.47)*snRef,v=(x+665.74)*snRef+(z-38.47)*csRef
  return u>=-53&&u<=46&&v>=-42&&v<=23
 }
 function inParking(x,z){
  const u=(x+665.74)*csRef-(z-38.47)*snRef,v=(x+665.74)*snRef+(z-38.47)*csRef
  return u>-49&&u<34&&v>8.5&&v<14
 }
 function forecourt(x,z){
  const u=(x+665.74)*csRef-(z-38.47)*snRef,v=(x+665.74)*snRef+(z-38.47)*csRef
  return u> -119&&u< -97&&v> -43.6&&v<17.99
 }
 const cleared=(x,z)=>inParking(x,z)||forecourt(x,z)
 function update(p,h,tiles,theme,on,yaw,pitch){
  const focus=on&&h>=15&&h<122?Math.min(83,h/Math.max(.4,Math.tan(-pitch))):0
  const gx=p.x+Math.sin(yaw)*focus,gz=p.z-Math.cos(yaw)*focus
  const ix=Math.floor(p.x/400),iz=Math.floor(p.z/400)
  const stamp=[Math.floor(p.x/6),Math.floor(p.z/6),Math.floor(h/10),tiles.size,version,theme,alagir18,east1810,on,Math.floor(gx/6),Math.floor(gz/6)].join('/')
  if(stamp===last)return
  last=stamp
  const byModel=new Map()
  obs=[];counts={trees:0,stems181:0,cars:0,lamps:0,transit:0}
  if(h<420&&!theme)for(let i=ix-2;i<=ix+2;i++)for(let j=iz-2;j<=iz+2;j++){
   const k=i+'_'+j;if(!tiles.has(k))continue
   const extras=on&&tiles.get(k).plus?.t
   for(const [id,x,z,yaw,scale] of (extras?.length?(tiles.get(k).rows[2]||[]).concat(extras):tiles.get(k).rows[2]||[])){
    if((alagir18===186||alagir18===188)&&k==='-2_0'&&id>=24&&id<=28){
     const u=(x+665.74)*csRef-(z-38.47)*snRef,v=(x+665.74)*snRef+(z-38.47)*csRef
     if(alagir18===188&&u> -119&&u< -97&&v> -43.6&&v<17.99)continue
     if(id<=27&&u>-50.7&&u< -38&&v>-31.4&&v< -1.6)continue
    }
    if((alagir18===183||(alagir18===186||alagir18===188))&&k==='-2_0'&&id>=24&&id<=29&&inParking(x,z))continue
    if(east1810&&((id===24&&k==='-2_0')||(id===27&&k==='-2_-1'))){
     const u=(x+665.74)*csRef-(z-38.47)*snRef,v=(x+665.74)*snRef+(z-38.47)*csRef
     if((id===24&&Math.hypot(u-54.24,v-9.66)<.16)||(id===27&&Math.hypot(u-56.3,v+25.91)<.16))continue
    }
    const d=Math.hypot(p.x-x,p.z-z,h*.6)
    if(d>(id<18?127:id<24?245:id===29?Math.min(profile.trees,174):profile.trees))continue
    const lod=id<24?(d<(id<18?34:68)?id:id+40):id<29&&(focus?Math.hypot(gx-x,gz-z)>34:d>(on?profile.near:Math.min(profile.near,29)))&&!(alagir18&&Math.hypot(x+665.74,z-38.47)<56)?id+10:id
    const use=assets.has(lod)?lod:assets.has(id+40)&&id<24?id+40:lod
    if(!assets.has(lod)&&wait.size<5)acquire(lod)
    if(!assets.has(use))continue
    if(!byModel.has(use))byModel.set(use,[])
    const sn=Math.sin(yaw),cs=Math.cos(yaw)
    const span=id<24?models[id].max[2]*.74:0
    const hf=y(x+sn*span,z+cs*span),hb=y(x-sn*span,z-cs*span)
    obj.position.set(x,(hf+hb)*.5+(id>=22&&id<24 ? .035 : id<22 ? -.035 : -.06),z)
    obj.scale.setScalar(scale);obj.rotation.set(span?-Math.atan2(hf-hb,2*span):0,yaw,0,'YXZ')
    obj.updateMatrix();byModel.get(use).push(obj.matrix.clone())
    if(on&&use>=24&&use<=27&&!localStem(x,z)){
     const trunk=100+id
     if(!assets.has(trunk))assets.set(trunk,stem(id-24))
     if(!byModel.has(trunk))byModel.set(trunk,[])
     byModel.get(trunk).push(obj.matrix.clone());counts.stems181++
    }
    counts[id<18?'cars':id<24?'transit':id<29?'trees':'lamps']++
    if(d<27)obs.push([x,z,sn,cs,id<24?models[id].max[0]+.12:.35,id<24?models[id].max[2]+.16:.35])
   }
  }
  for(const [id,m] of batches)m.visible=false
  for(const [id,arr] of byModel){
   let m=batches.get(id)
   if(!m||m.instanceMatrix.count<arr.length){
    if(m){root.remove(m);m.dispose()}
    m=new InstancedMesh(assets.get(id),material,Math.max(4,Math.ceil(arr.length*1.35)))
    m.castShadow=true;m.receiveShadow=true;m.name='object-'+id;root.add(m);batches.set(id,m)
   }
   m.visible=true;m.count=arr.length;arr.forEach((v,j)=>m.setMatrixAt(j,v));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere()
  }
 }
 const collision=(x,z)=>obs.some(([a,b,s,c,w,l])=>Math.abs((x-a)*c-(z-b)*s)<w&&Math.abs((x-a)*s+(z-b)*c)<l)
 return {reset(){last='';version++},get atKosta(){return alagir18===188},get inParking(){return alagir18===188?cleared:inParking},garden:(key,rows,partial=false)=>beds(rows[2].filter(([,x,z])=>key!=='-2_0'||(forecourt(x,z)?'forecourt':inParking(x,z))===partial),y),update,collision,info:()=>({...counts,loadingProps:wait.size,failedProps:[...failed]})}
}
