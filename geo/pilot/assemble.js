import {three as T} from '../../city/three.js'
import {o as Loader,t as decoder} from '../../assets/three-B0k_xZFU.js'
import {makePlanner} from './placement.js'
function release(root){
 root.traverse(m=>{if(m.isMesh){
  m.geometry.dispose()
  for(const a of [].concat(m.material)){for(const v of Object.values(a))if(v?.isTexture)v.dispose();a.dispose()}
 }})
}
function check(root,b){
 root.updateMatrixWorld(true)
 const v=new T.Vector3(),lo=new T.Vector3(Infinity,Infinity,Infinity),hi=new T.Vector3(-Infinity,-Infinity,-Infinity)
 root.traverse(m=>{
  if(m.isLine||m.isPoints||m.isLight||m.isSkinnedMesh||m.isInstancedMesh||m.morphTargetInfluences)throw Error('Требуется статичная модель')
  if(!m.isMesh)return
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   lo.min(v);hi.max(v)
  }
 })
 const [w,d]=b.fit
 if(![...lo.toArray(),...hi.toArray()].every(Number.isFinite)||Math.abs(lo.y)>.002||
 Math.max(-lo.x,hi.x)>w/2+.001||Math.max(-lo.z,hi.z)>d/2+.001||
 Math.abs(hi.y/b.height-1)>.15||hi.x-lo.x<.75*w||hi.z-lo.z<.75*d)throw Error('Габарит или опора вне допуска')
}
export async function pilot(get,changed){
 const sites=await get('pilot/sites.json').then(r=>r.json()),byId=new Map(sites.map(b=>[b.osm,b]))
 let plan,bindings={},error=''
 try{
  const lib=await get('pilot/library.json').then(r=>r.json())
  plan=makePlanner(lib.catalog,sites.filter(b=>b.hits.length).map(b=>b.id));bindings=lib.bindings||{}
 }catch(e){error=String(e)}
 const live=new Map(), buckets=new Map()
 for(const b of sites)for(const tile in b.releaseCells){
  if(!buckets.has(tile))buckets.set(tile,[])
  buckets.get(tile).push(b)
 }
 function collision(key,n,x,z,old){
  if(!on||theme)return old
  let value=old
  for(const b of buckets.get(key)||[]){
   if(!live.get(b.id)?.new.visible)continue
   const dx=x-b.pivot[0],dz=z-b.pivot[2],c=Math.cos(b.yaw),s=Math.sin(b.yaw)
   const u=Math.max(0,Math.abs(dx*c-dz*s)-b.fit[0]/2),v=Math.max(0,Math.abs(dx*s+dz*c)-b.fit[1]/2)
   if(u*u+v*v<=.32*.32)return 1
   if(value&&b.releaseCells[key].some(([start,end])=>n>=start&&n<end))value=0
  }
  return value
 }
 let on=true,selected,theme=false
 function sync(a){
  const show=!theme&&on&&a.ready&&!a.b.hits.length&&!a.failed
  a.old.visible=!show;a.new.visible=show;a.marker.visible=false
 }
 function apply(index,enabled){
  selected=sites[index];on=enabled
  for(const a of live.values())sync(a)
  changed()
 }
 function add(root,row,houses){
  const b=byId.get(row.id)
  if(!b||row.core||b.core||b.protectedZone||b.original.length||b.action!=='candidate')return false
  const old=houses([row]),group=new T.Group(),marker=new T.Group()
  const [x,,z]=b.pivot,[w,d]=b.fit,h=b.height
  const a={b,old,new:group,marker,status:b.hits.length?'Проверка':'Макет'}
  live.set(b.id,a);root.add(group,marker,old)
  for(const g of [group,marker]){g.position.set(x,b.baseY,z);g.rotation.y=b.yaw}
  function box(g,width,height,depth,y,color,z=0,x=0){
   const m=new T.Mesh(new T.BoxGeometry(width,height,depth),new T.MeshStandardMaterial({color}))
   m.position.set(x,y,z);g.add(m)
  }
  const tone=b.hits.length?0xda5529:0x007e76
  for(const i of [-1,1]){
   box(marker,w,.32,.38,h+1.1,tone,i*d/2)
   box(marker,.38,.32,d,h+1.1,tone,0,i*w/2)
  }
  box(marker,Math.min(w*.45,12),.35,1.35,h+1.1,0xf6b331,-d/2)
  if(!b.hits.length){
   const base=b.baseY-b.bottomY
   box(group,w,base,d,-base/2,0x446368)
   const mock=new T.Group();group.add(mock)
   box(mock,w,h-.15,d-.06,(h-.15)/2,0x49a799,.03)
   box(mock,w,.15,d,h-.075,0xb7e6cb)
   for(let i=1;i<b.levels;i++)box(mock,w*.99,.19,.06,h*i/b.levels,0x175c5f,-d/2+.03)
   const id=bindings[b.id]
   if(id){
    const proposal=plan?.({...b,modelId:id})
    if(!proposal){a.failed=true;a.status='Отказ подбора'}
    else{
     a.status='Загрузка';a.failed=true
     new Loader().setMeshoptDecoder(decoder).loadAsync('./geo/pilot/'+proposal.file).then(({scene})=>{
      if(live.get(b.id)!==a){release(scene);return}
      try{check(scene,b)}catch(e){release(scene);throw e}
      group.remove(mock);release(mock);scene.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});group.add(scene);a.ready=true;a.failed=false;a.status='Модель установлена';sync(a);changed()
     }).catch(e=>{a.status='Отказ загрузки или размера';console.warn(b.id,e);changed()})
    }
   }
  }
  root.addEventListener('removed',()=>{if(live.get(b.id)===a)live.delete(b.id)});sync(a);return true
 }
 return {theme(t){theme=t;for(const a of live.values())sync(a)},collision,sites,add,apply,release,info:()=>({pilot:live.size,installed:[...live.values()].filter(a=>a.new.visible).length,rejected:[...live.values()].filter(a=>a.failed&&a.status!=="Загрузка").length,selected:selected?.id,state:error||live.get(selected?.id)?.status||'Ожидание участка',preview:on})}
}
