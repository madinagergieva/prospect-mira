import {nearLane} from './v1816/block.js'
import {metal} from './v18/court.js'
import {three as T} from '../city/three.js'
import {A as Instances} from '../assets/three-B0k_xZFU.js'
const srgb=Float32Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4)
import {profiles} from './v1814/profiles.js'
export function decode(buffer,expected){
 if(buffer.byteLength!==expected*27)throw Error('Размер модели')
 const view=new DataView(buffer),pos=new Float32Array(expected*9),colors=new Float32Array(pos.length)
 for(let i=0,k=0;i<buffer.byteLength;i+=9)for(let j=0;j<3;j++,k++){
  pos[k]=view.getInt16(i+2*j,true)*.002
  colors[k]=srgb[view.getUint8(i+6+j)]
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();g.computeBoundingSphere()
 return g
}
export async function district(scene,get,y,changed){
 const [sizes,design]=await Promise.all(['sizes','design'].map(n=>get('v17/'+n+'.json').then(r=>r.json())))
 const loaded=new Map(),pending=new Set(),failed=new Set(),groups=new Map(),root=new T.Group()
 root.name='Районы · 17';scene.add(root)
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.89})
 const obj=new T.Group(),bases=new Map()
 let revision=0,last='',info={},obs=[],fine=true
 async function request(name){
  if(loaded.has(name)||pending.has(name)||failed.has(name)||pending.size>=6)return
  pending.add(name)
  try{
   const r=await get('v17/'+name+'.bin')
   loaded.set(name,decode(await r.arrayBuffer(),sizes[name][3]))
  }catch(e){failed.add(name);console.error(name,e)}
  finally{pending.delete(name);revision++;changed()}
 }
 function tile(rows){
  for(const b of rows){
   const d=design[b.id];if(!d)continue
   b.design=d;b.height=d[1]
   let h=-Infinity
   for(const poly of b.rings)for(const ring of poly)for(const p of ring)h=Math.max(h,y(...p))
   bases.set(b.id,h)
  }
  revision++
 }
 function update(p,h,tiles,theme,on,lot=null,forecourt=false){
  let ix=Math.floor(p.x/400),iz=Math.floor(p.z/400)
  const stamp=[Math.floor(p.x/3),Math.floor(p.z/3),Math.floor(h/5),revision,theme,fine,on,!!lot,forecourt,tiles.size].join('/')
  if(stamp===last)return
  last=stamp
  const queue=[],batches=new Map()
  info={facades:0,yards:0,props17:0,props181:0,metal181:0,triangles17:0,detail17:fine}
  obs=[]
  for(const g of groups.values())g.visible=false
  if(theme||h>236)return
  for(let i=ix-1;i<=ix+1;i++)for(let j=iz-1;j<=iz+1;j++){
   const k=i+'_'+j
   if(!tiles.has(k))continue
   for(const row of tiles.get(k).rows[0]||[]){
    if(profiles[row[7]])continue
    const [name,x,z]=row,d=Math.hypot(x-p.x,z-p.z,h*.4)
    if(d<(fine?158:89)+Math.min(49,sizes[name][0]*.5))queue.push([d*.77,row,1])
   }
   if(on)for(const row of tiles.get(k).plus?.p||[]){
    const [name,x,z]=row,d=Math.hypot(x-p.x,z-p.z,h*.41)
    const range=name==='lamp'?83:/^(bush|flowers)/.test(name)?54:30
    if(d<range*(fine?1:.64))queue.push([d+.15,row,0,true])
   }
   for(const row of tiles.get(k).rows[1]||[]){
    if(k.startsWith('-10_')&&/^y\d+$/.test(row[0])&&nearLane(row[1],row[2],8.3))continue
    if(k==='-10_-6'&&row[0]==='y1'&&row[1]===-3803.5&&row[2]===-2088.5)continue
    const [name,x,z]=row,d=Math.hypot(x-p.x,z-p.z,h*.55)
    if(forecourt&&k==='-2_0'&&/^(blue|daisy|pink)/.test(name)&&x< -732&&lot(x,z))continue
    if(lot&&k==='-2_0'&&/^(bush-|tuft)/.test(name)&&lot(x,z))continue
    const range=name.startsWith('y')?102:/^(bush|blue|tuft|daisy|pink)/.test(name)?42:81
    if(d<range*(fine?1:.64))queue.push([d,row,0])
   }
  }
  queue.sort((a,b)=>a[0]-b[0])
  for(const [d,row,face,newProp] of queue){
   let [name,x,z,yaw,sx,sy,sz,id]=row
   let [w,H,depth,tris]=sizes[name]
   const yard=name.startsWith('y')
   if(info.triangles17+tris>(fine?(on?1080000:890000):380000)&&d>24)continue
   info.triangles17+=tris
   let base=y(x,z)
   if(face){
    base=bases.get(id)??base
    if(name[0]==='g'){
     sx/=w;sy/=H;sz/=depth
     x+=Math.sin(yaw)*.065;z+=Math.cos(yaw)*.065;yaw+=Math.PI
    }else{
     x+=Math.sin(yaw)*.124;z+=Math.cos(yaw)*.124
    }
   }else{
    sy=sz=sx
    if(yard)base-=(on?.392:.255)*sx
    if(newProp)base+=.041
    if(d<23&&!yard&&!/^(bush|blue|tuft|daisy|pink|ball|flowers)/.test(name)){
     let length=depth*sx*.5,width=w*sx*.5
     if(name.startsWith('gate'))length=.31
     if(/^s\d/.test(name))length=.24
     obs.push([x,z,Math.sin(yaw),Math.cos(yaw),width+.12,length+.12])
    }
   }
   if(!loaded.has(name)){request(name);continue}
   obj.position.set(x,base,z);obj.rotation.set(0,yaw,0,'YXZ')
   if(on&&yard){
    const c=Math.cos(yaw),s=Math.sin(yaw),a=w*sx*.45,b=depth*sx*.45
    obj.rotation.x=-Math.atan2(y(x+b*s,z+b*c)-y(x-b*s,z-b*c),2*b)
    obj.rotation.z=Math.atan2(y(x+a*c,z-a*s)-y(x-a*c,z+a*s),2*a)
   }
   obj.scale.set(sx,sy,sz);obj.updateMatrix()
   if(on&&name==='y0'){
    if(!loaded.has('support'))loaded.set('support',metal())
    if(!batches.has('support'))batches.set('support',[])
    batches.get('support').push(obj.matrix.clone());info.metal181++
   }
   if(!batches.has(name))batches.set(name,[])
   batches.get(name).push(obj.matrix.clone())
   info[face?'facades':yard?'yards':newProp?'props181':'props17']++
  }
  for(const [name,arr] of batches){
   let g=groups.get(name)
   if(!g||g.instanceMatrix.count<arr.length){
    if(g){root.remove(g);g.dispose()}
    g=new Instances(loaded.get(name),mat,Math.max(3,arr.length*2));g.name='17/'+name;g.receiveShadow=true;g.castShadow=!/^(h|c|bush|blue|tuft|pink|daisy)/.test(name)
    root.add(g);groups.set(name,g)
   }
   g.visible=true;g.count=arr.length;arr.forEach((v,j)=>g.setMatrixAt(j,v));g.instanceMatrix.needsUpdate=true;g.computeBoundingSphere()
  }
 }
 return {tile,update,setFine(value){if(value!==fine){fine=value;last="";changed()}},quality(){fine=!fine;changed();return fine},collision(x,z){return obs.some(([a,b,s,c,w,l])=>Math.abs((x-a)*c-(z-b)*s)<w&&Math.abs((x-a)*s+(z-b)*c)<l)},info:()=>({...info,loading17:pending.size,errors17:[...failed]})}
}
