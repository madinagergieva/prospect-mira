import {sector} from '../v1817/stream.js'
import {streetDetail} from '../scenery.js'
// Алaгирская 24–28. All coordinates in metres in the street frame.
// X follows the row, +Z faces the street. See also Reference/185/placements.json.
import * as T from '../../assets/three-B0k_xZFU.js'
import {decode} from '../districts.js'
import {building} from './street.js'
import {stem} from '../v18/wood.js'
import {remove} from '../v186/swap.js'
import {edges,rearFixture} from './quarter.js'
export async function alagir({scene,land,core,world,phi,sky,sun,daylight,mountain,renderer}){
 const path='./geo/v18/', get=async url=>{let r=await fetch('./geo/'+url);if(!r.ok)throw Error(url);return r}
 const image=new Image();image.src=path+'clouds.png'
 const base=new T.E(),group=new T.E(),C=Math.cos(phi),S=Math.sin(phi)
 const [ox,oz]=world(0,0),height=(x,z)=>land.y(...world(x,z))
 const local=(x,z)=>[(x-ox)*C-(z-oz)*S,(x-ox)*S+(z-oz)*C]
 const placed=[],collision=[]
 let banner={visible:false,wicket:new T.E(),night:new T.E()},started=false
 async function build(){
 base.name='Алагирская • фасады 18.11'
 base.rotation.y=phi;base.position.set(ox,0,oz);base.add(group)
 group.name='№ 24 и № 28 · уличная и дворовая стороны'
 const sign=building(group,height)
 sign.visible=banner.visible;sign.night.visible=banner.night.visible;sign.wicket.rotation.y=banner.wicket.rotation.y;banner=sign
 const sizes=await (await get('v17/sizes.json')).json()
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

 // Pavement, side lane and walk beside the short front.
 rect(-38.77,-33.95,-32.83,6.11,.102,'a7968d')
 rect(-34.11,-31.12,-32.8,-15.91,.083,'b8a497')
 rect(-32.71,-16.73,-17.06,-15.32,.104,'c8b49f')
 rect(-38.78,-38.27,-30.34,-2.14,.161,'ddc8ac')
 for(let z=-30;z<-2;z+=2.8)rect(-38.73,-38.28,z,z+.034,.17,'907d73')
 // The centre is deliberately open. Paving widths and peripheral planting are provisional.
 rect(-35.6,33,-16,-8.65,.043,'baaaa2')
 for(let [x0,x1] of [[-34.2,2.76],[7.32,33.6]])strip(x0,x1,-10.65,-8.26,.084,'cbb3a4')
 for(let a of [[-34,-30.6],[-26.8,-7.1],[-3,2.52],[7.54,23.1],[27.5,33.66]])green(...a,-13.93,-10.9)
 rect(-17.2,28.2,-43.1,-15.99,.021,'91a060')
 rect(-16.76,27,-27.58,-15.76,.062,'c5afa1')
 rect(-13.81,22.9,-26.71,-16.52,.083,'d0bcab')
 for(let j=-12;j<23;j+=3.2)rect(j,j+.034,-26.71,-16.52,.095,'b2a09b')
 for(let j=-25;j<-16.6;j+=2.38)rect(-13.83,22.91,j,j+.032,.096,'b6a297')
 for(let d of [-1,1]){
  let x=5.1+d*8.15
  green(x-3.1,x+3.1,-24.86,-22.87)
  green(x-3.1,x+3.1,-18.62,-17.32)
 }
 rect(-16.85,-13.61,-41.8,-19.45,.068,'bda198')
 rect(22.91,26.86,-42.9,-19.45,.068,'bda198')
 strip(-12.2,22,-36.52,-34.03,.099,'c5a99a')
 rect(27.27,33.6,-31.92,-16.2,.051,'91a060')
 rect(33.58,44.1,-31.92,-23.32,.031,'8b9954')
 rect(-53.1,-36,-40,8.39,.032,'8f9c5e')
 rect(-50.7,-47.6,-40,8.37,.078,'bda198')
 rect(-46.6,-36.4,-12.1,-9.6,.062,'c1a594')
 rect(-35.93,-33.95,-32,7.99,.05,'bda198')
 rect(-38,-35.92,-9.5,8.45,.073,'bda198')
 // Western service lane and return to the northern court. Ends are separate.
 rect(-68.52,-50.75,-66,10.8,.046,'baaba0')
 rect(-62.02,-56.13,-69.15,11.88,.112,'938889')
 rect(-56.15,-53.11,-65.1,10.46,.129,'cbb5a1')
 rect(-53.22,-47.63,-64.54,-30,.062,'96a065')
 rect(-68.48,-62,-58.63,10.82,.118,'baa699')
 for(let x of [-62.14,-56.2])for(let z=-65;z<10;z+=2.11){
  if(z>-41&&z< -33)continue
  rect(x,x+.22,z,z+2.07,.187,'e4cbae')
 }
 rect(-46.4,-3.02,-68.5,-64.13,.109,'cebbac')
 rect(-46.77,-41.85,-66.8,-39,.094,'b99f91')
 rect(-45,-2.43,-48.98,-33.29,.132,'c6ada0')
 rect(-42.12,-4.29,-49.34,-44.71,.155,'d8bfa9')
 rect(-42,-12.1,-41.01,-35.82,.17,'93878a')
 rect(-15.53,-10.16,-46.3,-38.24,.177,'93878a')
 for(let i=0;i<13;i++){
  const t=(i+.5)*.198
  rect(-15.63,-12.58+Math.sqrt(9-t*t),-38.4+t-.1,-38.4+t+.102,.176,'93878a')
 }
 // Lower the kerbs at the three approaches. Retain the blind west end of the lane.
 const kerb=(a,b,z)=>{
  let n=Math.ceil((b-a)/1.21)
  for(let j=0;j<n;j++){
   let x=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n
   rect(x,u-.024,z,z+.185,j===0||j===n-1?.196:.226,'dec5ab','a18275')
  }
 }
 for(const [a,b] of [[-42,-34.01],[-30.76,-15.71]])kerb(a,b,-41.1)
 for(const [a,b] of [[-42,-37.83],[-34.34,-15.67]])kerb(a,b,-35.83)
 // Two short paths run from the landings to the apron.
 for(const [x,z] of [[-32.37,-45.45],[-13.73,-46.04]]){
  const limit=x< -20?-40.83:-41.36
  rect(x-1.61,x+1.61,z,limit,.179,'d0b19a','a58c7b')
  for(let j=0;j<7;j++){
   let t=z+j*(limit-z)/7
   rect(x-1.59,x+1.59,t,t+.021,.188,'a88979')
   for(let i=-1;i<2;i++){
    let u=x+i*.926+(j%2?.231:-.231)
    rect(u,u+.02,t,t+(limit-z)/7,.188,'af9483')
   }
  }
  for(let side of [-1,1]){
   const a=x+side*1.61
   rect(a-.079,a+.079,z+.06,limit-.14,.203,'ead1b4','ba997e')
  }
 }
 rect(-37.83,-34.34,-35.87,-32.72,.172,'be9e89','a48978')
 for(let j=0;j<5;j++)rect(-37.83,-34.34,-35.8+j*.56,-35.768+j*.56,.18,'967d71')
 for(let [a,b] of [[-44.76,-40.12],[-30.34,-18.62]]){
  rect(a,b,-35.416,-33.95,.169,'869455','705e54')
  for(let x=a;x<b;x+=1.221)rect(x,Math.min(x+1.188,b),-35.436,-35.253,.214,'c6a98a','a38975')
 }
 rect(-9.8,27.61,-47.34,-34.2,.04,'96a269')
 rect(-2.87,9.34,-54.88,-42.9,.096,'c0aa97')
 rect(22.83,26.86,-47.34,-41.17,.102,'baa391')
 rect(27.29,58,-32.38,-23.25,.076,'c2ab93')
 rect(28,47,-28.87,-25.72,.117,'a4938a')
 rect(33.49,49.94,-23.31,-4.6,.083,'bda494')
 rect(34.56,40.81,-21.6,-7.41,.104,'92a163')
 for(let [x,z,a,b]of edges)collision.push([(x+a)/2,(z+b)/2,0,1,Math.abs(a-x)/2+.31,Math.abs(b-z)/2+.31])

 // Local paving heights follow the unchanged terrain. Split at steps and gates.
 for(let [a,b,x,r] of [[-65.91,-53.4,54.1,59.42],[-53.4,-41,55.41,59.87],[-41,-33.5,56.04,60.09],[-33.5,-23.05,56.23,61.97],[-23.05,6.99,58.4,62.35]]){
  strip(x,r,a,b,.084,'bda799')
  for(let z=a;z<b;z+=1.46)rect(x,r,z,Math.min(z+.031,b),.095,'a38f83')
 }
 for(let [a,b,x,r] of [[-65,-51.63,57.76,59.42],[-49,-47.48,58.11,59.86],[-40.97,-36.94,58.69,60.02],[-15.98,5.08,60.024,62.23]]){
  strip(x,r,a,b,.117,'889748')
  for(let z=a;z<b-.14;z+=1.22)rect(r-.124,r+.089,z,Math.min(z+1.178,b),.161,'cfbaa1')
  for(let z=a;z<b-.16;z+=.91)rect(x-.1,x+.054,z,Math.min(z+.865,b),.157,'c5b194')
 }
 strip(21.86,53.42,-69.84,-66.42,.09,'b59f93')
 for(let x=22;x<53;x+=1.286)rect(x,x+.03,-69.84,-66.42,.103,'9a867d')
 green(34.56,50.28,-70.98,-69.39)
 for(let x=34.55;x<50.21;x+=1.269)rect(x,x+1.22,-71.1,-70.89,.173,'cfb598')
 green(33.99,56.82,8.981,11.06)
 strip(34.01,58.73,7.19,9.047,.098,'bea89c')
 strip(42,45.21,8.884,11.19,.175,'bea696')
 strip(44.14,56.04,-29.119,-25.976,.12,'9e8d85')
 rect(44.79,54.93,-26.43,-26.05,.132,'b5a796')
 rect(44.79,54.93,-28.86,-28.5,.132,'b5a796')
 green(45.75,52.92,-32.35,-31.37)
 const surf=new T.f()
 surf.setAttribute('position',new T.d(Float32Array.from(pos),3))
 surf.setAttribute('color',new T.d(Float32Array.from(rgb),3))
 surf.computeVertexNormals()
 let mat=new T.H({roughness:1,vertexColors:true,side:2})
 let paving=new T.z(surf,mat);paving.receiveShadow=true;paving.name='Покрытия · 13.0.1 / рельеф 17';base.add(paving)
 const batches=new Map()
 function put(name,x,z,r=0,s=1,dy=.085,tilt=false){
  if(x>2.19&&x<7.77&&z<-10.15&&z>-13.99&&/^(bush-|pink|blue|daisy)/.test(name))return
  // The new west infill replaces a patch of generated lawn. Keep the drive clear.
  if(x>=-50.7&&x<=-36&&z>=-31.4&&z<5.4)return
  if(x> -43&&x< -9.43&&z< -33.45&&z> -46.33&&!(z> -35.21&&z< -33.95&&/^(bush-|pink|blue|daisy)/.test(name)))return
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
 // Reconstruction, limited to two fence beds and outside the through routes.
 for(const [a,n] of [[-44.05,3],[-29.59,8]]){
  for(let j=0;j<n;j++){
   const x=a+j*1.398
   put('bush-'+[0,2,1,3][j%4],x,-34.44,j*.93,.53+.085*(j%3),.172)
   for(let k=0;k<3;k++)put(['pink','daisy','blue'][(j+k)%3],x-.37+k*.381,-35.042+.073*(k%2),j+k,.62,.173)
  }
 }
 // Only parked props change. No traffic entities are created or moved.
 // Static reference cars in the forecourt, positions illustrative.
 ;[0,2,5,6,14,16,17,19].forEach((j,i)=>{
  let u=3.695+j*2.79
  put(['sedan-647488','sedan-f8dfaf','sedan-72999c','sedan-ab493b'][i%4],-99.58+.02496*u-7.37,-43.59+.99969*u+.184,(i%3?pi:0)+.022,.955,.111,true)
 })
 const parked=[[-32.61,'sedan-72999c'],[-27.03,'sedan-f8dfaf'],[-21.45,'vaz2'],[-18.66,'sedan-647488'],[-13.08,'sedan-72999c'],[-10.29,'sedan-ab493b'],[-7.50,'sedan-f8dfaf'],[-1.92,'vaz3'],[8.86,'sedan-647488'],[11.65,'sedan-72999c'],[17.23,'sedan-ab493b'],[20.02,'sedan-647488'],[28.39,'sedan-f8dfaf'],[31.18,'sedan-72999c']]
 parked.forEach(([x,name],i)=>{
  let carAngle=(name.startsWith('vaz')?0:pi/2)+(i%3===0?pi:0)+.017*Math.sin(i*1.77)
  put(name,x,12.95+.09*Math.sin(i*4.23),carAngle,.967,.058,true)
 })
 ;[-43.1,-35.7,-18.55,-14,1.01,17.14,31.54,43.73].forEach((x,i)=>{
  tree([0,2,1,3][i%4],x,21.32,.93+.23*Math.sin(i*8)**2,i*.45,.129)
  for(let q of [-1,1])put('bush-'+(i%4),x+q*.72,21.28,.9*i,.56,.14)
 })
 // Simplified footprint for 28A and clearance at the front steps of the courtyard house.
 collision.push([-44.19,-15.71,0,1,5.84,13.91],[-24.03,-15.82,-.049, .9988,1.63,.88])
 for(let [x,z] of [[-28.73,-8.14],[-5.07,-8.28],[25.35,-8.28]]){
  for(let q of [-1,1])collision.push([x+q*1.22,z-.85,0,1,.13,.73])
 }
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
 // The red wall, its sill and the blue assembly are separate geometry in street.js.
 // Keep the axial line of sight from the passage free. No permanent cars in this test layout.
 put('bench',-2.42,-22.12,0,1,.088,true)
 put('bench',13.28,-22.12,0,1,.088,true)
 put('bin',-.66,-22.14,0,.92,.09,true)
 put('bin',11.52,-22.14,0,.92,.09,true)
 put('lamp',-4.62,-24.39,0,1,.085)
 put('lamp',14.68,-22.55,0,1,.085)
 for(let x of [-3.05,13.25]){
  foliage(x-2.66,x+2.61,-23.86)
  foliage(x-2.53,x+2.54,-18.02)
  tree(3,x+.52,-23.97,.79,1.3,.118)
 }
 for(let [x,z]of [[-8.6,-33.1],[3.1,-37.7],[19.9,-20.65],[13.88,-37.49],[-12.33,-30],[-39.22,.11],[-40.43,7.4],[-39.05,-6.12],[-45.26,-13.4]]){
  put('flowers',x,z,rand()*pi,.93,.025)
  for(let i=0;i<8;i++)put(i%3?'daisy':'tuft',x+rand()*1.9-.94,z+rand()*1.7-.85,rand()*pi,.51+rand()*.49,.023)
 }
 tree(1,31.6,-24.39,1.36,.1)
 tree(0,29.9,-28.76,1.21,.1)
 tree(3,36.98,-27.69,1.22,.6)
 tree(2,31.15,-19.92,1.06,1)
 foliage(27.9,32.72,-17.73)
 tree(0,-33.16,-36.96,1.26,.6)
 tree(1,-18.68,-42.7,1.32,.3)
 tree(2,-16.5,-39.62,1.18,1)
 collision.push([5.53,-27.52,0,1,18.55,.55],[3.48,-29.4,0,1,3.54,1.24])
 for(let x of [-3.05,13.25])for(let [z,d] of [[-23.86,1.08],[-17.97,.76]])collision.push([x,z,0,1,3.19,d])
 for(let x of [-28.73,-5.07,25.35])collision.push([x,-9.04,0,1,1.48,1.08])
 for(let x of [-30.21,-25.08,-22.21])collision.push([x,8.12,0,1,.96,.59])
 for(let [x,z]of [[-52,-13],[-52,-23],[-51.6,-53],[-47.7,-58],[41,-15],[6.62,-38.14],[38,-30.04]])tree(2,x,z,1.04,.6,.11)
 for(let [x,z]of [[-55,-44],[-55,-9],[-43.49,-43.1],[-6.3,-43.2],[32.01,-29.85]])put('lamp',x,z,0,1,.141)
 for(let [x,z]of [[-51.8,-19],[-51.8,-4],[-49,-47],[39.9,-17],[1,-37],[13,-36],[18,-36]])foliage(x-1.42,x+1.53,z)
 // Individually placed plants from the shared v17 library.
 for(let [i,x,z,s] of [[1,59.56,-39.62,.858],[2,58.47,-58.793,.746],[0,38.55,-70.13,.718],[2,47.55,-70.296,.835],[3,54.12,-24.641,.895],[1,38.808,10.016,.656],[0,47.93,10.066,.688]])
   tree(i,x,z,s,.44+i*1.03,.095)
 for(let [x,z,n] of [[49.68,9.917,3],[35.796,10.028,3],[59.3,-53.75,1],[49.1,-31.825,4],[33.6,-68.171,1],[23.036,-68.117,1]]){
  for(let j=0;j<n;j++)put('bush-'+(j%3),x+.759*j,z,j*1.6,.432+.046*j,.124)
 }
 for(let [x,z,h,n]of [[35.827,-70.228,.134,24],[46.92,-31.747,.15,9],[45.411,10.151,.141,16]]){
  for(let i=0;i<n;i++)put(['daisy','pink','tuft'][i%3],x+i*.477,z+.344*Math.sin(i*9.367),i,.594+.192*(i%3),h)
 }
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

 const trunks=Array.from({length:4},(_,k)=>stem(k))
 // Individual stems for the original trees around the three houses.
 const fleet=Object.fromEntries(await Promise.all(['-2_0','-2_-1'].map(async k=>[k,(await sector(k))[2]])))
 for(let k=0;k<4;k++){
  const extra=[]
  for(let key of ['-2_0','-2_-1'])for(let [id,X,Z,ry,s] of fleet[key]||[]){
   if(id!==k+24)continue
   let [x,z]=local(X,Z)
   if(x>-50.7&&x< -38&&z>-31.4&&z< -1.6)continue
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
 }
 await image.decode()
 const tex=new T.p(image);tex.colorSpace=T.$;tex.needsUpdate=true
 const original={bg:scene.background,tone:renderer.toneMapping,exp:renderer.toneMappingExposure,ground:daylight.groundColor.clone(),type:renderer.shadowMap.type,mt:mountain?.visible}
 const edits=new Map()
 let on=false,open=false
 function swing(v){
  open=v
  banner.wicket.rotation.y=v?Math.PI/2:0
 }
 const lights=v=>{banner.night.visible=!!v}
 function apply(value){
  on=value;land.expand(value);streetDetail(value?1810:false);land.pilotCut(value?portal:null);base.visible=value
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
  if(!started&&(dist<535||above>170)){started=true;land.track(build())}
  if(!base.visible)for(const [g,[old]] of edits)if(g.index!==old)g.setIndex(old)
  for(let [key,mask] of [['-4:0',remove],['-4:-1',{"roof": [0, 1, 9, 10, 11, 12, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 100, 101, 102], "facade": [0, 1, 2, 3, 4, 5, 6, 7, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305]}]]){
  const anchor=base.visible&&core.loaded.get(key)
  if(anchor)anchor.traverse(m=>{
   let skip=mask[m.material?.name];if(!skip||!m.geometry?.index)return
   const geom=m.geometry
   if(!edits.has(geom)){
    const expected=m.material.name==='roof'?(key==='-4:0'?453:309):(key==='-4:0'?1386:918)
    if(geom.index.count!==expected)throw Error('Алагирская · несовместимый сектор '+m.material.name)
    let old=geom.index,keep=[]
    for(let i=0;i<old.count;i+=3)if(!skip.includes(i/3))keep.push(old.getX(i),old.getX(i+1),old.getX(i+2))
    edits.set(geom,[old,new T.d(new Uint16Array(keep),1)])
   }
   const next=edits.get(geom)[1];if(geom.index!==next)geom.setIndex(next)
  })
  }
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
  if(x < -93 && x > -111){
    if(collision.some(([u,v,s,c,w,d])=>u< -96&&Math.abs((x-u)*c-(z-v)*s)<w&&Math.abs((x-u)*s+(z-v)*c)<d))return true
    let u=(z+43.59)*.99969+(x+99.58)*.02498,d=-(x+99.58)*.99969+(z+43.59)*.02498
    if(u>0&&u<61.45&&d>=0&&d<1.17)return true
    if(d>=.3&&d<4.64&&[2,5,9].some(j=>Math.abs(u-(j+.5)*5.585)<(j===5?5.77:3.65)))return true
    if(d>=.1&&d<3.51&&Math.abs(Math.abs(u-30.715)-6.67)<1.296)return true
  }
  if(x>-42.82&&x< -5.15&&z>-70&&z< -63){
    let u=-5.35-x,d=-65.637+u*.0342-z
    if(d>0&&(d<.94||d<3.17&&[5.62,11.99,21.02,28.83].some(a=>Math.abs(a-u)<1.87)))return true
  }
  if((x-50.08)**2+(z+69.21)**2<.15)return true
  if(x>29.908&&x<35.39&&z < -66.413&&z> -69.063)return true
  if(x>24.719&&x<27.513&&z < -66.615&&z> -69.231)return true
  if(Math.abs(x)>62||Math.abs(z)>69)return false
  if(z> -33.78&&z< -22.87&&Math.abs(x-(58.419+.2004*(z+23.087)))<.515)return true
  if(x>56.1&&x<59.31&&z> -35.96&&z< -30.62)return true
  if(x>51.92&&x<55.24&&z< -64.84&&z> -67.79&&x-z<121.06)return true
  if(x>58.38&&x<60.45&&z> -19.48&&z< -16.88)return true
  if(x>42.45&&x<45.12&&z>6.98&&z<9.01)return true
  if(rearFixture(x,z))return true
  if([[60.177,5.847],[60.31,-22.455],[59.36,-47.48],[57.618,-67.205],[55.37,9.284],[61.3,1.1],[60.78,-3.692],[60.28,-7.55]].some(([u,v])=>Math.abs(u-x)<.365&&Math.abs(v-z)<.365))return true
  if(z>-8.51&&z<7.28&&x>2.48&&x<7.63){
    if(x<=3.105||x>=6.97)return true
    if(z>6.22&&z<7.17&&x<5.355&&(!open||x>3.9))return true
    if(open&&z>5.51&&z<7.02&&x<3.35)return true
    if(z>3.95&&z<6.91&&x>6.712)return true
  }
  if(x>3.964&&x<7.39&&z> -8.97&&z<6.485)return true
  return collision.some(([u,v,s,c,w,d])=>Math.abs((x-u)*c-(z-v)*s)<w&&Math.abs((x-u)*s+(z-v)*c)<d)
 }
 base.visible=false;scene.add(base)
 return {swing,lights,isOpen:()=>open,get banner(){return banner},apply,frame,obstacle,placed,edits,base,local,portal}
}
