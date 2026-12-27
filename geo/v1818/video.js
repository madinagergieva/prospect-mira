import {three as T} from '../../city/three.js'

// Distance controls affect fine detail, never the walk mask or the building footprint.
const profiles={
 full:{name:'Высокая',note:'Исходная детализация и чёткие тени',ratio:.5,shadow:2048,range:315,trees:300,near:39,fine:true},
 balanced:{name:'Баланс',note:'Для обычной прогулки по городу',ratio:.5,shadow:1024,range:205,trees:215,near:32,fine:true},
 eco:{name:'Экономия',note:'Для слабых компьютеров',ratio:.45,shadow:512,range:138,trees:150,near:25,fine:false},
 mobile:{name:'Мобильная',note:'Для телефона или планшета',ratio:.42,shadow:0,range:96,trees:112,near:19,fine:false}
}
export let profile=profiles.balanced
const coarse=matchMedia('(pointer:coarse)')
function initial(){
 try{const id=localStorage.getItem('mira.graphics.18');if(Object.hasOwn(profiles,id))return id}catch{}
 return coarse.matches?'mobile':navigator.deviceMemory&&navigator.deviceMemory<=4?'eco':'balanced'
}
// Test spheres against the actual projection, including portrait and zoomed cameras.
const matrix=new T.Matrix4(),planes=Array.from({length:6},()=>new Float64Array(4))
function frustum(c){
 const m=matrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).elements
 for(let i=0;i<6;i++){
  const n=i>>1,s=i%2?1:-1,q=planes[i]
  for(let j=0;j<4;j++)q[j]=m[j*4+3]+s*m[j*4+n]
  const d=Math.hypot(q[0],q[1],q[2])
  for(let j=0;j<4;j++)q[j]/=d
 }
}
function outside(x,y,z,r){
 for(const p of planes)if(x*p[0]+y*p[1]+z*p[2]+p[3]<-r)return true
 return false
}
// The regular wall strips are independent indexed quads. Reuse a single index
// buffer and draw call per tile. The immutable copy stays with its geometry.
const wallCache=new WeakMap()
function walls(g,eye,limit){
 let state=wallCache.get(g)
 if(!state){
  const pos=g.attributes.position.array,src=g.index.array.slice(),cells=new Map()
  for(let i=0;i<src.length;i+=6){
   const a=src[i]*3,b=src[i+2]*3
   const x=(pos[a]+pos[b])*.5,y=(pos[a+1]+pos[b+1])*.5,z=(pos[a+2]+pos[b+2])*.5
   const key=Math.floor(x/28)*65536+Math.floor(z/28)
   let cell=cells.get(key)
   if(!cell)cells.set(key,cell={x,y,z,r:0,spans:[],active:null})
   const dx=Math.abs(x-cell.x)+Math.abs(pos[a]-x),dy=Math.abs(y-cell.y)+Math.abs(pos[a+1]-y),dz=Math.abs(z-cell.z)+Math.abs(pos[a+2]-z)
   cell.r=Math.max(cell.r,Math.sqrt(dx*dx+dy*dy+dz*dz)+.2)
   let last=cell.spans.at(-1)
   if(last&&last[1]===i)last[1]+=6
   else cell.spans.push([i,i+6])
  }
  state={src,cells:[...cells.values()]};wallCache.set(g,state)
 }
 let dirty=false
 for(const c of state.cells){
  const active=(c.x-eye.x)**2+(c.z-eye.z)**2<=(limit+c.r)**2&&!outside(c.x,c.y,c.z,c.r)
  if(c.active!==active){c.active=active;dirty=true}
 }
 if(!dirty)return
 const attr=g.index
 let size=0
 for(const c of state.cells)if(c.active)for(const [a,b] of c.spans){
  attr.array.set(state.src.subarray(a,b),size);size+=b-a
 }
 g.setDrawRange(0,size);attr.needsUpdate=true
}
// Store the complete instance list independently of the visible subset.
// A shadow pass must also see the casters behind the player.
const instanceCache=new WeakMap()
function instances(m,refresh){
 const attr=m.instanceMatrix
 let state=instanceCache.get(m)
 if(!state||attr.version!==state.version){
  if(!m.boundingSphere)m.computeBoundingSphere()
  const data=attr.array.slice(0,m.count*16),list=[]
  if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere()
  const {center:{x,y,z},radius}=m.geometry.boundingSphere
  const transform=new T.Matrix4()
  for(let i=0;i<data.length;i+=16){
   transform.fromArray(data,i).premultiply(m.matrixWorld)
   const e=transform.elements
   list.push({i,x:e[0]*x+e[4]*y+e[8]*z+e[12],y:e[1]*x+e[5]*y+e[9]*z+e[13],z:e[2]*x+e[6]*y+e[10]*z+e[14],r:radius*transform.getMaxScaleOnAxis()+.1,active:true})
  }
  state={data,list,version:attr.version};instanceCache.set(m,state)
 }
 let dirty=false
 for(const c of state.list){
  const show=refresh&&m.castShadow||!outside(c.x,c.y,c.z,c.r)
  if(c.active!==show){c.active=show;dirty=true}
 }
 if(!dirty)return
 let n=0
 for(const c of state.list)if(c.active){
  attr.array.set(state.data.subarray(c.i,c.i+16),n);n+=16
 }
 m.count=n/16;attr.needsUpdate=true;state.version=attr.version
}
function visibility(scene,cam,renderer){
 const prev=scene.onBeforeRender,resident=new Set()
 scene.onBeforeRender=function(...args){
  prev.apply(this,args)
  if(args[2]!==cam)return
  // The hand-built block is static. Its CPU source remains available on return.
  for(const node of scene.children)if(node.name.startsWith('Алагирская •')){
   if(node.visible)resident.add(node)
   else if(resident.delete(node)){
    node.traverse(obj=>{
     if(obj.isInstancedMesh)obj.dispose()
     if(obj.isMesh)obj.geometry.dispose()
    })
    renderer.renderLists.dispose()
   }
  }
  frustum(cam)
  const sm=renderer.shadowMap,refresh=sm.enabled&&(sm.needsUpdate||sm.autoUpdate)
  // Only static placements without per-instance colours can be reordered.
  scene.traverseVisible(m=>{
   if(m.isInstancedMesh&&!m.instanceColor&&(m.parent.name.startsWith('Алагирская •')||m.parent.name==='Районы · 17'||m.parent.name==='Mira 16 • городская среда'))instances(m,refresh)
   if(m.name==='Facade'&&m.geometry?.index&&!m.castShadow)walls(m.geometry,cam.position,profile===profiles.full?Infinity:profile.range)
  })
 }
}
export function graphics({scene,camera,renderer,sun,ui,canvas,land,invalidate,manual}){
 visibility(scene,camera,renderer)
 // Drop the outgoing GPU resources on reload. Preserve bfcache pages as-is.
 window.addEventListener('pagehide',event=>{
  if(event.persisted)return
  renderer.setAnimationLoop(null)
  renderer.renderLists.dispose()
  sun.shadow.dispose()
  renderer.dispose()
  renderer.forceContextLoss()
 })
 const style=document.createElement('link')
 style.rel='stylesheet';style.href=new URL('./menu.css',import.meta.url).href;document.head.append(style)
 const toggle=document.createElement('button')
 toggle.id='graphics18';toggle.title='Графика · G';toggle.setAttribute('aria-label','Настройки графики');toggle.setAttribute('aria-haspopup','dialog')
 toggle.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 5h4m4 0h8M2 15h8m4 0h4"/><circle cx="8" cy="5" r="2"/><circle cx="12" cy="15" r="2"/></svg>'
 ui.querySelector('.pilotTools').prepend(toggle)
 const box=document.createElement('dialog');box.id='quality18';box.setAttribute('aria-labelledby','title18')
 box.innerHTML='<header><strong id="title18">Графика</strong><button aria-label="Закрыть" id="exit18">×</button></header>'+
 Object.entries(profiles).map(([id,v])=>'<button class="choice" data-quality="'+id+'"><b>'+v.name+'</b><small>'+v.note+'</small></button>').join('')+
 '<div class="detail"></div><label><input type="checkbox"> Показывать FPS в движении</label>'
 document.body.append(box)
 const meter=document.createElement('output');meter.id='meter18';meter.hidden=true;ui.append(meter)
 const check=box.querySelector('input')
 const button=box.querySelector('#exit18')
 button.onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}}
 function open(){if(box.open)box.close();else{box.showModal();box.querySelector('[aria-pressed=true]').focus()}}
 toggle.onclick=open
 let active,prev=0,sum=0,count=0
 function meterReset(){prev=sum=count=0;meter.textContent='— FPS'}
 check.onchange=()=>{meter.hidden=!check.checked;meterReset()}
 function frame(now,moving){
  if(meter.hidden)return
  if(!moving){if(prev&&now-prev>800)meterReset();return}
  if(prev&&now>prev){count++;sum+=now-prev}
  prev=now
  if(sum>=650){meter.textContent=(1000*count/sum).toFixed(1)+' FPS';sum=count=0}
 }
 function select(id,persist=true){
  if(!Object.hasOwn(profiles,id))return
  active=id;profile=profiles[id]
  if(persist)try{localStorage.setItem('mira.graphics.18',id)}catch{}
  const light=sun.shadow
  if(light.mapSize.x!==profile.shadow||!profile.shadow){
   light.map?.dispose();light.map=null
   light.mapPass?.dispose();light.mapPass=null
   light.mapSize.set(profile.shadow||512,profile.shadow||512)
  }
  if(renderer.getPixelRatio()!==profile.ratio)renderer.setPixelRatio(profile.ratio)
  renderer.shadowMap.enabled=!!profile.shadow;renderer.shadowMap.needsUpdate=true
  land.areas.setFine(profile.fine);land.propsReset()
  for(const opt of box.querySelectorAll('.choice'))opt.setAttribute('aria-pressed',String(opt.dataset.quality===id))
  box.querySelector('.detail').textContent='Детали до '+profile.range+' м  ·  '+(profile.shadow?'Тени '+profile.shadow+' × '+profile.shadow:'Без динамических теней')
  meterReset();invalidate()
 }
 for(const opt of box.querySelectorAll('.choice'))opt.onclick=()=>select(opt.dataset.quality)
 select(initial(),false)
 const stick=document.createElement('div')
 stick.id='pad18';stick.setAttribute('aria-label','Направление движения');stick.innerHTML='<i></i>';ui.append(stick)
 let touch=null,axes=[0,0]
 function stop(){touch=null;axes=[0,0];stick.firstChild.style.transform=''}
 function steer(e){
  if(e.pointerId!==touch)return
  const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  const len=Math.max(1,Math.hypot(x,y)/26)
  axes=Math.hypot(x,y)<4?[0,0]:[x/(26*len),-y/(26*len)]
  stick.firstChild.style.transform='translate('+x/len+'px,'+y/len+'px)'
 }
 stick.onpointerdown=e=>{touch=e.pointerId;stick.setPointerCapture(touch);manual();steer(e)}
 stick.onpointermove=steer;stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=stop
 window.addEventListener('blur',stop)
 return {open,select,frame,get axes(){return axes},get active(){return active},get shown(){return box.open}}
}

