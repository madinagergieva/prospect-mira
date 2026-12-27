import {three as T} from '../city/three.js'
import earcut from './earcut.js'
const warm=[0xd5a27e,0xe2c895,0xca8b6a,0xd3c5a9,0xc0b196,0xb6b8a2,0xe7d0ac,0xe6b580]
const roofs=[0x915a47,0x855244,0x637371,0x9d6450,0x65727a,0x856659,0x997565,0x6a7266]
const paint=(n,v=1)=>new T.Color(n).multiplyScalar(v)
const edge=paint(0x584c45),cream=paint(0xf7dfb3),frame=paint(0xe9dfca),shop=paint(0x38625c)
const windows=[0x395366,0x507384,0x677975,0x355265,0x4d6370].map(x=>paint(x))
export function buildings(rows,y,zones,types,colorize){
 const xyz=[],colors=[],tints=[],details=[]
 let tint
 function push(p,h,c){xyz.push(p[0],h,p[1]);colors.push(c.r,c.g,c.b);const rgb=tint||c;tints.push(rgb.r,rgb.g,rgb.b)}
 function tri(a,b,c,ha,hb,hc,color){push(a,ha,color);push(b,hb,color);push(c,hc,color)}
 for(const b of rows){
  const k=b.design?.[2]||zones[b.id],seed=(Number(b.id.split('/').pop())||311)%100003
  const keep=k==='keep',industry=k==='industrial'||k==='utility'||k==='garage',home=k==='house'||k==='residential',commercial=k==='commerce'
  tint=types[b.id]?paint(types[b.id]):null
  const roof=paint(industry?0x7d8786:roofs[seed%8],.85+(seed%5)*.045)
  const model=b.design?.[0]||''
  const style=model[0]==='h'?Math.floor(+model.slice(1)/4):-1
  const cladding=[0xbe7450,0xdbbca0,0xe6bb83,0xdec19c,0xcab8ab,0xb7afb0,0xc8936e,0xdbc29c]
  const wall=paint(industry?0xbab4a3:k==='education'?0xe2bf9e:k==='health'?0xd1dad0:cladding[style]||warm[(seed*13+3)%8],.86+(seed%7)*.035),base=wall.clone().multiplyScalar(.64)
  for(const rings of b.rings){
   const pts=rings.flat(),holes=[];let n=0
   for(const r of rings){if(n)holes.push(n);n+=r.length}
   const floor=Math.max(...pts.map(p=>y(...p))),high=floor+b.height
   const r=rings[0],len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
   const longest=Math.max(...r.map((v,i)=>len(v,r[(i+1)%r.length])))
   let pitched=false
   if(!keep&&!industry&&rings.length===1&&r.length===4&&b.height<10&&longest<48&&longest>4){
    const turns=r.map((v,i)=>{const a=r[(i+1)%4],q=r[(i+2)%4];return Math.sign((a[0]-v[0])*(q[1]-a[1])-(a[1]-v[1])*(q[0]-a[0]))})
    if(turns.every(x=>x===turns[0])){
     const [a,c,d,e]=len(r[0],r[1])>=len(r[1],r[2])?r:[r[1],r[2],r[3],r[0]]
     const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
     const l=mix(a,e,.5),h=mix(c,d,.5),u=mix(l,h,.19),v=mix(l,h,.81)
     const peak=high+Math.min(2.2,len(a,e)*.23)
     tri(a,c,v,high,high,peak,roof);tri(a,v,u,high,peak,peak,roof)
     tri(c,d,v,high,high,peak,roof);tri(d,e,u,high,high,peak,roof)
     tri(d,u,v,high,peak,peak,roof);tri(e,a,u,high,high,peak,roof)
     pitched=true
    }
   }
   if(!pitched)for(const i of earcut(pts.flat(),holes).reverse())push(pts[i],high,roof)
   for(const ring of rings){
    const direction=Math.sign(ring.reduce((s,p,i)=>{const q=ring[(i+1)%ring.length];return s+p[0]*q[1]-q[0]*p[1]},0))*(ring===r?1:-1)
    ring.forEach((p,i)=>{
     const q=ring[(i+1)%ring.length],h1=y(...p)-.55,h2=y(...q)-.55
     push(p,h1,base);push(q,h2,base);push(p,high,wall);push(q,h2,base);push(q,high,wall);push(p,high,wall)
     const w=len(p,q)
     if(k==='garage'||keep||w<2.1||b.height<2.25||w>420)return
     details.push({style,p,q,w,floor,high,direction,seed:seed+i,front:ring===r&&w===longest,home,industry,commercial})
    })
   }
  }
 }
 const mesh=make(xyz,colors)
 mesh.userData.natural=mesh.geometry.attributes.color
 mesh.userData.zoning=new T.BufferAttribute(new Float32Array(tints),3)
 colorize(mesh)
 mesh.userData.wallList=details
 return mesh
}
function make(pos,rgb,indices){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3))
 g.setAttribute('color',new T.BufferAttribute(new Float32Array(rgb),3))
 if(indices)g.setIndex(indices)
 g.computeVertexNormals()
 if(indices){
  const n=g.attributes.normal.array,a=new Int16Array(n.length)
  for(let i=0;i<n.length;i++)a[i]=Math.round(n[i]*32767)
  g.setAttribute('normal',new T.BufferAttribute(a,3,true))
 }
 return new T.Mesh(g,new T.MeshStandardMaterial({side:2,vertexColors:true,roughness:.93}))
}
export function facades(walls){
 const pos=[],rgb=[],idx=[]
 for(const {style,p,q,w,floor,high,direction,seed,front,home,industry,commercial} of walls){
  const dx=(q[0]-p[0])/w,dz=(q[1]-p[1])/w
  const levels=Math.min(24,Math.max(1,Math.round((high-floor)/3.1))),rise=(high-floor)/levels
  const cols=Math.min(65,Math.max(1,Math.floor(w/(industry?5.4:home?3.5:3.05)))),step=w/cols
  function strip(a,b,h,H,c,t){
   const x=p[0]+dz*direction*t,z=p[1]-dx*direction*t
   const A=x+a*dx,B=x+b*dx,C=z+a*dz,D=z+b*dz
   const n=pos.length/3;pos.push(A,h,C,B,h,D,B,H,D,A,H,C)
   idx.push(n,n+1,n+2,n,n+2,n+3)
   for(let j=0;j<4;j++)rgb.push(c.r,c.g,c.b)
  }
  if(style===4||style===5)for(let j=0;j<cols;j+=style===4?1:3)strip(j*step,j*step+(style===4?.062:.26),floor,high,style===4?frame:edge,.033)
  if([0,1,2].includes(style))for(let j=0;j<2;j++){let off=j?w-.23:0;strip(off,off+.23,floor,high,cream,.048)}
  strip(0,w,floor-.2,floor+.37,edge,.024)
  strip(0,w,high-.23,high-.08,cream,.028);strip(0,w,high-.08,high+.04,edge,.034)
  for(let f=0;f<levels;f++){
   const h=floor+f*rise
   if(f>0&&!home)strip(0,w,h-.08,h+.025,frame,.025)
   for(let i=0;i<cols;i++){
    const a=step*(i+.5),door=front&&!f&&i===Math.floor(cols/2),wide=commercial&&!f
    const l=Math.min(step*.39,door?.76:wide?1.4:industry?1.65:.76)
    const b=door?h:h+rise*(wide?.15:industry?.52:.29),top=h+rise*.78
    strip(a-l-.09,a+l+.09,b-.09,top+.105,frame,.035)
    strip(a-l,a+l,b,top,door?edge:windows[(seed+f*7+i*13)%5],.055)
    if(!door){
     strip(a-.038,a+.038,b,top,frame,.074)
     strip(a-l,a+l,top-.36,top-.31,frame,.072)
     strip(a-l-.15,a+l+.15,b-.11,b,cream,.10)
    }
    if(wide||door)strip(a-l-.14,a+l+.14,top+.13,top+.34,shop,.12)
   }
  }
 }
 return make(pos,rgb,idx)
}
