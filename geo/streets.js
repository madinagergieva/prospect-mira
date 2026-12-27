import {three as T} from '../city/three.js'
import earcut from './earcut.js'
export function streets(tile,root,height){
 const xyz=[],rgb=[],top=new T.Color(0xe4d6be),wall=new T.Color(0xa6a09a),steel=new T.Color(0xb9c3c6),dark=new T.Color(0x484644)
 function point(p,up,c){xyz.push(p[0],height(...p)+up,p[1]);rgb.push(c.r,c.g,c.b)}
 function side(a,b,h,c){
  point(a,-.056,c);point(b,-.056,c);point(b,h,c)
  point(a,-.056,c);point(b,h,c);point(a,h,c)
 }
 for(let poly of tile.sidewalks||[]){
  const all=poly.flat(),holes=[];let n=0
  for(const ring of poly){
   if(n)holes.push(n);n+=ring.length
   ring.forEach((v,i)=>side(v,ring[(i+1)%ring.length],.095,wall))
  }
  for(const i of earcut(all.flat(),holes).reverse())point(all[i],.095,top)
 }
 for(const [id,line] of tile.rails||[]){
  let prev
  for(let i=0;i<line.length;i++){
   const a=line[Math.max(0,i-1)],b=line[Math.min(i+1,line.length-1)]
   const dx=b[0]-a[0],dz=b[1]-a[1],s=.045/(Math.hypot(dx,dz)||1)
   const [x,z]=line[i],l=[x-dz*s,z+dx*s],r=[x+dz*s,z-dx*s]
   if(prev){
    const [u,v]=prev;side(u,l,.022,dark);side(r,v,.022,dark)
    for(const p of [u,l,v,v,l,r])point(p,.022,steel)
   }
   prev=[l,r]
  }
 }
 const paint=new T.Color(0xfff9df)
 for(const ring of tile.zebra||[])for(const i of earcut(ring.flat()).reverse())point(ring[i],-.021,paint)
 if(!xyz.length)return
 const g=new T.BufferGeometry()
 for(const [key,data] of [['position',xyz],['color',rgb]])g.setAttribute(key,new T.BufferAttribute(new Float32Array(data),3))
 g.computeVertexNormals()
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({side:2,vertexColors:true,roughness:.89}))
 mesh.name='roads-15.3';root.add(mesh)
}
