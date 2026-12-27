// Wall kit for the uncovered elevations in v17. Local axes: +Z out, +Y up, metres.
// Glazing, clay balcony bands, sills and doors derive from v13.0.1 (v18/alagir.js).
// Cell counts follow actual edge length and building height. No extruded copy of a whole house.
import {three as T} from '../../city/three.js'
const tone=new Map()
function colour(hex){
 if(!tone.has(hex))tone.set(hex,new T.Color('#'+hex))
 return tone.get(hex)
}
const panels=['ecd1b6','e4c3ae','ecd0bd','dfbfaf','eac6aa']
const glass=['505275','665a73','708198','8294a0','efaa6e','47435e','56647b','7e8494']
const paint=['b96f54 c67e58 b87152 ca8059','e9c799 ddbb98 e2bd98 dfb68f','edc597 e9cb9d e2b98e e9c38b','dbb999 e2c2a8 eac8a9 d9beab',panels.join(' '),'d1c6be e3d3c6 c1bcc4 ccc4bc','cb8965 d09a71 c19074 bb835d','e2c29d e0bc99 e7c49c e0c6a9'].map(row=>row.split(' '))
export {colour,paint,glass,clay}
const clay=['bf715f','ca8064','da9270','b8695d'],shutter=['547477','6b625e','79574f','515b71']
const dark='493d59',light='fff0cf'
function build(rows,beds,paths,roofs,y){
 let P=[],C=[],I=[]
 function quad(a,b,c,d,hex){
  let k=P.length/3,h=colour(hex)
  P.push(...a,...b,...c,...d)
  for(let i=0;i<4;i++)C.push(h.r,h.g,h.b)
  I.push(k,k+1,k+2,k,k+2,k+3)
 }
 for(let [X,Z,r,L,base,H,key,seed,space] of rows){
  const s=Math.sin(r),c=Math.cos(r),v=key%4,kind=key>>2,tall=space>1.5
  const p=(x,h,d)=>[X+x*c+d*s,base+h,Z-x*s+d*c]
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rnd()*a.length)]
  const courses=Math.max(1,Math.min(24,Math.round(H/(kind===2?3.5:3.1)))),rise=H/courses
  const cols=Math.max(1,Math.round(L/(kind===5?3.05:kind===6?3.05:3.38))),step=L/cols
  function strip(x,b,w,h,d,col,back){
   let a=x-w*.5,e=x+w*.5,U=b+h
   const A=p(a,b,d),B=p(e,b,d),D=p(a,U,d),F=p(e,U,d)
   quad(A,B,F,D,col)
   if(back==null)return
   const G=p(a,b,back),J=p(e,b,back),K=p(e,U,back),M=p(a,U,back)
   quad(G,A,D,M,col);quad(B,J,K,F,col);quad(D,F,K,M,col);quad(G,J,B,A,col)
  }
  const main=paint[kind][v],trim=kind===6?shutter[v]:kind===5?'566374':'ffe1b7'
  const start=Math.min(y(X-L*.5*c,Z+L*.5*s),y(X+L*.5*c,Z-L*.5*s))-base-.14
  strip(0,start,L,.54-start,.195,'796276',.01)
  strip(0,.29,L,H-.29,.155,kind===4?'a77770':main,.01)
  strip(0,H-.22,L+.025,.18,.26,kind===5?'4e5268':'efc597',.03)
  strip(0,H-.042,L+.035,.12,.31,dark,.03)
  if([0,1,2,6,7].includes(kind)){
   for(let k of [-1,1])strip(k*(L*.5-.16),.32,.19,H-.54,.235,trim,.153)
   if(kind===0||kind===6)for(let f=.48;f<H-.35;f+=.37)strip(0,f,L-.5,.021,.164,kind===0?'975341':'ad7459')
   if(kind===1||kind===2)for(let a=-L*.5+.35;a<L*.5-.16;a+=.53)strip(a,H-.39,.22,.16,.246,light,.17)
  }
  let phase=seed%5
  for(let j=0;j<courses;j++){
   let b=rise*j
   if(j>0)strip(0,b-.05,L,.084,.198,kind===4?'a77770':trim)
   for(let i=0;i<cols;i++){
    let x=(i+.5-cols/2)*step
    const balcony=tall&&j>0&&i!==0&&i<cols-1&&[1,4,5].includes((i+phase)%8)
    const door=tall&&!j&&(i===Math.floor(cols/2)||(cols>10&&i%9===1))
    if([3,4,5].includes(kind))strip(x,b+.046,step-.054,rise-.088,.174,pick(paint[kind]))
    if(kind===5&&i%4===0)strip(x+step*.5-.16,b,.19,rise,.216,'6a5a66')
    if(door){
     const u=Math.min(step-.17,2.77),d=Math.min(rise*.86,2.67)
     strip(x,.06,2.04,d,.31,dark,.17);strip(x,.18,1.8,d-.22,.34,'547477')
     strip(x,d*.5,1.48,d*.39,.36,'384259');strip(x,.21,.091,d-.29,.37,'d39270')
     strip(x,d+.08,u,.21,1.58,'a26355',.165);strip(x,d-.018,.92,.084,1.41,'ffdb87')
     const gap=Math.min(1.75,Math.max(0,base-y(X+x*c+s,Z-x*s+c)))
     for(let q=0;q<3;q++)strip(x,-gap-.12,u,gap+.22+q*.087,1.46-q*.27,'dabfa8',.15)
     continue
    }
    const w=balcony?step-.29:Math.min(step*.58,kind===6?1.31:1.75)
    const h=Math.min(rise*.54,kind===2?2.12:1.73),lo=b+rise*.57-h*.47
    let d=.238
    if(balcony){
     d=1.28
     let tint=kind===5?'596379':kind===3?['aa7265','758181','b0775d','816671'][v]:pick(clay)
     strip(x,b+.154,step-.062,rise-.36,1.25,tint,.162)
     strip(x,b+.05,step-.016,.14,1.43,'865354',.162)
     strip(x,b+rise-.23,step-.01,.14,1.45,'985848',.162)
     for(let l=-1;l<=1;l++)strip(x+l*w*.29,b+.29,.05,Math.max(.26,lo-b-.46),1.27,'f0ad84')
    }
    strip(x,lo-.096,w+.19,h+.18,d,'8b635e')
    strip(x,lo-.03,w+.06,h+.06,d+.018,rnd()<.84?light:shutter[v])
    const panes=balcony?4:2
    for(let n=0;n<panes;n++){
     let a=x+((n+.5)/panes-.5)*w
     strip(a,lo+.045,w/panes-.078,h-.09,d+.045,pick(glass))
     if(rnd()<.32)strip(a+w/panes*.2,lo+.057,w/panes*.24,h-.115,d+.062,pick(panels))
    }
    if(kind===0||kind===1||kind===6||kind===2){
     strip(x,lo+h*.75,w,.067,d+.07,light)
     strip(x,lo+h+.085,w+.32,.1,.325,trim,.191)
     if(kind===6&&step>2.42)for(let u of [-1,1])strip(x+u*(w*.5+.175),lo-.062,.235,h+.12,.287,shutter[v])
    }
    strip(x,lo-.105,w+.27,.1,d+.118,balcony?'ecac86':'fae1bf',d-.055)
    if(tall&&!balcony&&j>0&&rnd()<.105){
     strip(x+.7,lo-.72,.74,.47,.67,'eddcca',.177)
     strip(x+.56,lo-.65,.32,.32,.69,'807780')
    }
   }
  }
 }
 for(const [x,z,r,w,k] of beds){
  const c=Math.cos(r),s=Math.sin(r),point=(u,v,h)=>{let a=x+u*c+v*s,b=z-u*s+v*c;return [a,y(a,b)+h,b]}
  const edge=(a,b,f,l,h,col,thick)=>{
   let A=point(a,f,h),B=point(a,l,h),D=point(b,l,h),E=point(b,f,h)
   quad(A,B,D,E,col)
   if(thick)for(let [p,q]of [[A,B],[B,D],[D,E],[E,A]])quad(q,p,[p[0],p[1]-.17,p[2]],[q[0],q[1]-.17,q[2]],'a68879')
  }
  const n=Math.ceil(w/1.6)
  for(let i=0;i<n;i++){
   let a=w*(i/n-.5),b=w*((i+1)/n-.5)
   edge(a,b,-.8,.8,.046,['8a9859','8d9f5a','91a060','99a85f'][k])
   for(let v of [-.8,.8])edge(a+.006,b-.006,v-.065,v+.065,.113,'ddc5a5',true)
  }
  for(let a of [-w*.5,w*.5])edge(a-.047,a+.047,-.8,.8,.108,'d1b798',true)
 }
 for(const [x,z,r,w,k] of paths){
  const c=Math.cos(r),s=Math.sin(r)
  function pt(u,v,h){let a=x+u*c+v*s,b=z-u*s+v*c;return [a,y(a,b)+h,b]}
  const n=Math.max(2,Math.ceil(w/1.53))
  function fill(a,b,u,v,h,col){
   quad(pt(a,u,h),pt(a,v,h),pt(b,v,h),pt(b,u,h),col)
  }
  for(let i=0;i<n;i++){
   let a=w*(i/n-.5),b=w*((i+1)/n-.5)
   fill(a,b,-2.06,2.06,.021,'ab9083')
   fill(a+.012,b-.012,-2.05,-.56,.055,['c4aca0','cbb0a0','c5afa6','c8ac9b'][(i+k)%4])
   fill(a,b,-.55,2.02,.051,['97a667','95a561','8c9b57','85995e'][k])
   for(let v of [-.54,2.01]){
    fill(a+.008,b-.008,v-.055,v+.055,.105,'dec6a6')
    for(let d of [v-.055,v+.055])quad(pt(a,d,.103),pt(b,d,.103),pt(b,d,-.07),pt(a,d,-.07),'ac8d82')
   }
   for(let j=0;j<3;j++){
    const u=a+(.17+.31*j)*(b-a),v=.19+(i+j)%3*.48
    fill(u-.31,u+.31,v-.26,v+.26,.069,'899b59')
   }
  }
  for(let a of [-w*.5,w*.5])fill(a-.068,a+.068,-.56,2.045,.09,'d2b798')
 }
 // Roof access boxes and vents from Alagirskaya 13.0.1. The footprint of each
 // group was tested against the parent roof polygon, including interior holes.
 for(const [x,z,r,y0,key,i] of roofs){
  const c=Math.cos(r),s=Math.sin(r)
  const p=(u,v,h)=>[x+c*u+s*v,y0+h,z-s*u+c*v]
  function box(u,v,y,w,h,d,col){
   let a=u-w/2,b=u+w/2,f=v-d/2,l=v+d/2,U=y+h
   const A=p(a,f,y),B=p(b,f,y),D=p(a,l,y),E=p(b,l,y),F=p(a,f,U),G=p(b,f,U),J=p(a,l,U),K=p(b,l,U)
   quad(F,J,K,G,col);quad(A,D,J,F,col);quad(D,E,K,J,col);quad(B,A,F,G,col);quad(E,B,G,K,col)
  }
  const clay=['c69782','b2887e','cea38a','c69782'][key%4]
  if(key>=16 || (i+key)%2===0){
   box(0,0,-.04,4.52,2.1,3.54,clay)
   box(0,0,2.04,4.94,.18,3.91,'584859')
   box(1.02,1.8,.03,.93,1.72,.083,'79596a')
   if((key+i)%3!==1){
    box(.81,.8,2.2,.073,1.94,.073,'493d59')
    box(.81,.8,3.92,1.82,.065,.065,'493d59')
   }
   for(let a of [-1,1])box(a*3.09,-1.23,-.025,1.11,1.13,.91,'af8473')
  }else for(let a of [-1,0,1]){
   box(a*2.7,.15,-.06,1.33,1.19,.96,'af8473')
   box(a*2.7,.15,1.08,1.62,.12,1.17,'815b65')
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(P),3));g.setAttribute('color',new T.BufferAttribute(Float32Array.from(C),3))
 g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere()
 return g
}
export function elevations(scene,y){
 const material=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.96})
 const chunks=new Map()
 let seen=0,stamp='',stats={}
 function add(key,data){
  if(!data)return
  let boxes=new Map()
  for(let type of ['w','g','y','r'])for(let a of data[type]||[]){
   let x=Math.floor(a[0]/40)*40+20,z=Math.floor(a[1]/40)*40+20,n=x+','+z
   if(!boxes.has(n))boxes.set(n,{x,z,w:[],g:[],y:[],r:[],reach:28})
   let b=boxes.get(n);b[type].push(a)
   if(type==='w')b.reach=Math.max(b.reach,Math.min(85,a[3]/2+24))
  }
  chunks.set(key,boxes);seen++
 }
 function free(b){if(b.m){scene.remove(b.m);b.m.geometry.dispose();b.m=null}}
 function drop(k){if(chunks.has(k)){chunks.get(k).forEach(free);chunks.delete(k);seen++}}
 function update(p,h,on){
  let t=[on,seen,Math.floor(p.x/4),Math.floor(p.z/4),Math.floor(h/5)].join(':')
  if(stamp===t)return
  stamp=t;stats={walls181:0,gardens181:0,roofs181:0}
  const dist=on&&h<216?115+(h>25?23:0):0
  for(let cluster of chunks.values())for(let b of cluster.values()){
   const d=Math.hypot(p.x-b.x,p.z-b.z)-b.reach
   if(dist>0&&d<dist){
    if(!b.m){
     const m=b.m=new T.Mesh(build(b.w,b.g,b.y,b.r,y),material)
     m.name='18.1 / дворовые фасады';m.receiveShadow=m.castShadow=true;scene.add(m)
    }
    b.m.visible=true;stats.roofs181+=b.r.length;stats.walls181+=b.w.length;stats.gardens181+=b.g.length+b.y.length
   }else if(b.m){b.m.visible=false;if(d>181)free(b)}
  }
 }
 return {add,drop,update,info:()=>stats}
}
