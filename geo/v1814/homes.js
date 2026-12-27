import {market,approach,lanes16,garden16} from '../v1816/block.js'
import {court,lower,lamps15} from '../v1815/court.js'
// Address overrides. Coordinates are always supplied by the original OSM polygon.
// Edge order is clockwise in X/Z, the local Z of a kit wall points outwards.
import {three as T} from '../../city/three.js'
import earcut from '../earcut.js'
import {colour,paint,glass,clay} from '../v181/elevations.js'
import {profiles} from './profiles.js'
export {profiles}
const oldWalls=new Set(Object.values(profiles).flatMap(d=>d.walls))
export function cleanup(plus){
 if(!plus)return
 if(plus.w)plus.w=plus.w.filter(w=>!oldWalls.has(w[7]+'@'+w[0]+'/'+w[1]))
 if(plus.r)plus.r=plus.r.filter(r=>!Object.values(profiles).some(b=>b.roofs.includes(r[0]+'/'+r[1])))
}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
export function sections(i,p,N){
 if(i===1){
  // Kosta: the 12-storey residential tower and the shop wing share a way.
  return [[12,[p[0],p[1],p[6],p[7]],'tower'],[2,p.slice(1,7),'shop']]
 }
 if(i===2){
  const u=mix(p[3],p[4],.42),v=mix(p[5],p[0],.49)
  return [[10,[p[0],p[1],p[2],p[3],u,v],'low'],[11,[v,u,p[4],p[5]],'high']]
 }
 return [[N,p,'single']]
}
export function residence(b,y){
 const d=profiles[b.id],i=d.i,p=b.rings[0][0]
 const base=Math.max(...p.map(a=>y(...a))),foot=Math.min(...p.map(a=>y(...a)))-base-.25
 const g=new T.Group();g.name='18.14 / '+b.id
 const xyz=[],rgb=[],idx=[],lit=[],roofHeights=[]
 let seed=Number(b.id.split('/')[1]),rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rnd()*a.length)]
 const [body,band,stone]=d.colors,light='f5e6ca',iron='51475a',dark='403b51',roof='696477'
 const trim=paint[d.k>>2][d.k%4],modern=[2,7,8,9].includes(i),brick=[3,5,6,10].includes(i)||(d.block16&&d.n===5)
 function face(a,b,c,e,color,on=false){
  const k=xyz.length/3,h=colour(color)
  xyz.push(...a,...b,...c,...e)
  if(on)lit.push(k)
  for(let n=0;n<4;n++)rgb.push(h.r,h.g,h.b)
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 for(const [N,r,zone] of sections(i,p,d.n)){
  let rise=d.rise,lo=zone==='shop'?3.68:modern?3.5:rise,H=.38+lo+(N-1)*rise
  roofHeights.push(H)
  const indices=earcut(r.flat()),start=xyz.length/3,col=colour(roof)
  for(const [x,z]of r){xyz.push(x,H+base,z);rgb.push(col.r,col.g,col.b)}
  for(let q=0;q<indices.length;q+=3)idx.push(start+indices[q],start+indices[q+2],start+indices[q+1])
  for(let j=0;j<r.length;j++){
   const a=r[j],e=r[(j+1)%r.length],L=Math.hypot(e[0]-a[0],e[1]-a[1])
   const c=(e[0]-a[0])/L,s=(e[1]-a[1])/L
   const pt=(x,h,z)=>[a[0]+x*c-z*s,base+h,a[1]+x*s+z*c]
   // v18.1 strip primitive with optional solid reveals.
   function strip(x,b,w,h,z,col,back,lit=false){
    const l=x-w*.5,u=x+w*.5,t=b+h
    const A=pt(l,b,z),B=pt(u,b,z),C=pt(u,t,z),D=pt(l,t,z)
    face(A,B,C,D,col,lit)
    if(back==null)return
    const E=pt(l,b,back),F=pt(u,b,back),G=pt(u,t,back),J=pt(l,t,back)
    face(E,A,D,J,col);face(B,F,G,C,col);face(D,C,G,J,col);face(E,F,B,A,col)
   }
   const shared=(zone==='tower'&&j===1)||(zone==='shop'&&j===5)||(zone==='high'&&j===0)||(zone==='low'&&j===4)
   if(shared&&(zone==='shop'||zone==='low'))continue
   strip(L/2,foot,L,H-foot,0,body)
   strip(L/2,foot,L,.55-foot,.055,stone)
   strip(L/2,H-.15,L+.13,.34,.18,stone,-.21)
   strip(L/2,H+.16,L+.18,.13,.22,light,-.23)
   if(shared)continue
   if(L>12){
    const n=Math.max(1,Math.floor(L/21))
    for(let k=0;k<n;k++){
     const x=(k+.55)*L/n
     strip(x,H,1.08,.87,-1.23,band,-2.36)
     strip(x,H+.84,1.27,.14,-1.15,iron,-2.42)
     strip(x,H+.42,.64,.22,-1.19,dark)
    }
   }
   if(d.block16&&j===d.door)garden16(d,L,pt,face,y)
   if(d.market){market(j,L,strip,pt,face,foot,H);continue}
   if(d.block16){
    approach(d,j,L,strip,pt,y,base)
    if(d.tall){
     strip(L/2,foot,L,1.02-foot,.092,stone,.01)
     for(let q=1.6;q<L;q+=4.57)if(j!==d.door||!d.centers.some(a=>Math.abs(a-q)<1.9))strip(q,.27,.87,.38,.115,dark)
     for(let q=.12;q<L;q+=3.21)strip(q,.46,.039,H-.59,.037,'95949a')
    }
   }
   if(L<5)continue
   const end=L<16&&!modern&&i!==1,shop=zone==='shop'
   if(i===0){
    // Wide blind piers, paired loggias. Each is a short arc with a recessed bay.
    strip(2.07,0,4.14,H,.085,band,0)
    strip(4.18,0,.16,H,.12,stone,0)
    const cage=(x,b,w,h,top,mode)=>{
     let z=q=>.115+top*(1-Math.pow(q*2-1,4))
     for(let q=0;q<8;q++){
      let m=q/8,n=(q+1)/8,A=x+w*(m-.5),B=x+w*(n-.5)
      const curve=(l,r,Y,D,color,off=0,on=false)=>face(pt(x+w*(l-.5),Y,z(l)+off),pt(x+w*(r-.5),Y,z(r)+off),pt(x+w*(r-.5),Y+D,z(r)+off),pt(x+w*(l-.5),Y+D,z(l)+off),color,on)
      curve(m,n,b,h,mode===0?dark:mode===2?'d4d0c3':'ebe1d7')
      if(mode!==0)curve(m+.007,n-.007,b+.08,h-.15,choose(glass.slice(0,4)),.033,rnd()<.23)
      else if(q%2===0)curve(m,m+.012,b,h,stone,.04)
      curve(m,n,b-.97,.975,choose(['d7c9b9','d3c7b9','e9ddce','d4ccbe']),.015)
      curve(m,n,b-.11,.083,stone,.05)
      curve(m,n,b-.99,.095,'f5e6d7',.055)
      face(pt(A,b-.97,z(m)),pt(A,b-.97,0),pt(B,b-.97,0),pt(B,b-.97,z(n)),stone)
      face(pt(A,b+h,z(m)),pt(B,b+h,z(n)),pt(B,b+h,0),pt(A,b+h,0),body)
     }
    }
    for(let f=0;f<N;f++){
     const marker=[xyz.length,idx.length,lit.length]
     const B=.38+f*rise
     strip(2.05,B,4.1,.035,.095,stone)
     strip(5.18,B+1,.98,1.52,.1,light)
     strip(5.18,B+1.06,.83,1.38,.13,choose(glass.slice(0,4)),null,rnd()<.36)
     for(let k=0;k<2;k++)cage((k?.815:.475)*L,B+1.04,5.6,1.52,.96,!f?2:rnd()<.31?0:1)
     // Keep the 18.14 random sequence and upper storeys identical.
     if(f===0){xyz.length=rgb.length=marker[0];idx.length=marker[1];lit.length=marker[2];lower(j,L,strip)}
    }
    strip(3.12,H,6.17,.92,.11,band,-3.24);strip(3.12,H+.92,6.3,.12,.19,stone,-3.28)
    continue
   }
   const cols=end?2:Math.max(1,Math.round(L/d.pitch)),step=L/cols
   const front=j===d.door&&zone!=='high',entries=front?d.entries:0
   if(brick){
    for(let v=.7;v<H-.25;v+=.38)strip(L/2,v,L-.08,.018,.012,band)
   }
   if(!end&&L>14){
    for(let q=0;q<=cols;q+=modern?3:5){
     strip(Math.min(q*step+.1,L-.08),.53,.125,H-.52,.11,stone,.025)
    }
   }
   for(let f=0;f<N;f++){
    const B=.38+(f?lo+(f-1)*rise:0),height=f?rise:lo
    if(f)strip(L/2,B,L,.074,.09,modern?stone:band)
    if(shop||modern&&!f){
     const count=Math.max(1,Math.round(L/3.6))
     strip(L/2,B,L,height-.08,.12,stone)
     for(let t=0;t<count;t++){
      let w=L/count,x=(t+.5)*w
      strip(x,B+.21,w-.22,height-.54,.18,iron)
      strip(x,B+.36,w-.42,height-.89,.205,choose(['445166','516376','58667c']),null,rnd()<.3)
      strip(x,B+.34,.079,height-.86,.245,stone)
      strip(x,B+height-.97,w-.27,.093,.23,stone)
      if(!f&&t%5===1)strip(x,.08,w-.12,.36,.95,stone,.03)
     }
     strip(L/2,B+height-.26,L,.23,shop?1.24:.84,shop?'dbd3bc':iron,0)
     continue
    }
    for(let t=0;t<cols;t++){
     const x=(t+.5)*step,accent=(t+d.offset)%d.stride
     const bay=!end&&d.bays.includes(accent)
     const balcony=bay&&f>0&&!modern,loggia=bay&&modern
     if(!f&&front&&d.block16&&d.centers.some(u=>Math.abs(x-u)<2.33))continue
     const door=!d.block16&&!f&&entries&&Array.from({length:entries},(_,a)=>Math.floor(cols*(a+.5)/entries)).includes(t)
     if(end&&i!==10&&t===0)continue
     if(modern||i===4||i===1){
      strip(x,B+.02,step-.04,height-.05,.06,loggia?band:modern?body:choose([body,body,trim]))
     }
     if(door){
      strip(x,B-.16,2.1,2.48,.21,stone,.01);strip(x,B-.1,1.74,2.3,.27,dark)
      strip(x,B,1.42,2.15,.3,choose(['576b70','71636b','635653']))
      strip(x,B+1.2,1.22,.7,.34,'41475a');strip(x,B,.07,2.14,.36,band)
      strip(x,B+2.35,2.77,.19,1.51,stone,.01);strip(x,B+2.25,1.13,.09,.43,'fff4d8',null,true)
      for(let u=0;u<3;u++)strip(x,foot,2.46,Math.max(.1,-foot+.1*u),1.25-u*.32,trim,.08)
      continue
     }
     const z=balcony?1.08:loggia?.54:.17
     const w=balcony||loggia?step-.28:Math.min(step*.65,modern?2.16:1.75)
     const bottom=B+.96,hh=modern?1.72:1.52
     if(balcony||loggia){
      strip(x,B+.05,step-.11,.15,z+.21,stone,.035)
      strip(x,B+.2,step-.16,.84,z+.09,modern?band:i===6?choose([body,stone,'9b9b93']):choose([trim,stone,clay[d.k%4]]),.04)
      strip(x,B+1,step-.1,.087,z+.17,iron,.054)
      strip(x,B+height-.09,step-.08,.12,z+.14,stone,.05)
      if(balcony&&rnd()<.31){
       strip(x,bottom,w,hh,.19,dark)
       for(let n=0;n<6;n++)strip(x+(n-2.5)*w/6,B+.28,.048,.73,z+.14,light)
       for(let n of [-1,1])strip(x+n*w*.46,B+1,.077,hh+.23,z+.09,iron,.12)
       continue
      }
      for(let n of [-1,1])strip(x+n*(w-.065)/2,bottom,.089,hh,z,band,.05)
     }
     const panes=balcony||loggia?4:modern?3:2
     strip(x,bottom-.068,w+.14,hh+.146,z,modern?dark:light,balcony||loggia?null:.05)
     const warm=rnd()<.27
     for(let n=0;n<panes;n++){
      const X=x+((n+.5)/panes-.5)*w
      strip(X,bottom+.01,w/panes-.073,hh-.03,z+.028,choose(glass.slice(0,4)),null,warm)
      if(rnd()<.18)strip(X+.14,bottom+.02,.18,hh-.05,z+.042,'b3abac')
     }
     strip(x,bottom+hh*.72,w,.056,z+.056,modern?iron:light)
     strip(x,bottom-.13,w+.22,.093,z+.12,modern?band:light,z-.01)
     if(f>0&&!bay&&rnd()<.105){
      strip(x+.61,B+.24,.7,.46,.54,'e8dfcb',.08);strip(x+.5,B+.3,.31,.31,.56,'777884')
     }
    }
   }
  }
 }
 if(i===0){court(y,face);lanes16(y,face);g.name='18.16 / '+b.id}
 if(d.block16)g.name='18.16 / '+b.id
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(xyz),3));geo.setAttribute('color',new T.BufferAttribute(Float32Array.from(rgb),3));geo.setIndex(idx)
 geo.computeVertexNormals();geo.computeBoundingSphere()
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:2})
 const mesh=new T.Mesh(geo,mat)
 mesh.castShadow=mesh.receiveShadow=true;mesh.name=g.name+' / '+d.label;g.add(mesh)
 g.userData.profile={id:b.id,levels:d.levels,top:roofHeights,windows:lit.length}
 if(i===0||d.market){
  // Small luminous pieces only. No additional light passes or textures.
  const plates=[]
  for(const k of lit){
   const x=xyz[k*3]+3799.03,h=xyz[k*3+1]-base,z=xyz[k*3+2]+2049.11
   if(d.market?(h>2.95&&h<5.7&&z>27):(z< -16&&h>3.9)||(z< -22&&x>13&&h>1.17&&h<2.8)||(x>5&&x<10&&z>8.6&&z<11&&h>2.6&&h<2.78))
    plates.push(k,k+1,k+2,k,k+2,k+3)
  }
  const geoL=new T.BufferGeometry()
  geoL.setAttribute('position',geo.attributes.position)
  geoL.setIndex(plates);geoL.computeVertexNormals()
  const lamp=new T.Mesh(geoL,new T.MeshStandardMaterial({color:0x221814,emissive:d.market?0xffead9:0xffc073,emissiveIntensity:d.market?.42:1.55,side:2,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
  lamp.visible=false;lamp.name='Цоколаева, 12 · освещение';g.add(lamp)
 }
 const attr=geo.attributes.color,day=i===0?attr.array.slice():Float32Array.from(lit.flatMap(k=>[attr.getX(k),attr.getY(k),attr.getZ(k)])),night=new T.Color('#ffcb82')
 g.userData.light=on=>{
  if(i===0||d.market)g.children[1].visible=on
  if(i===0)attr.array.set(day)
  else if(!on)for(let j=0;j<lit.length;j++)for(let k=0;k<4;k++)attr.setXYZ(lit[j]+k,day[j*3],day[j*3+1],day[j*3+2])
  if(on)for(const start of lit)for(let k=0;k<4;k++)attr.setXYZ(start+k,night.r*3.2,night.g*2.7,night.b*2)
  if(i===0&&on)lamps15(geo.attributes.position,attr)
  attr.needsUpdate=true
 }
 return g
}
