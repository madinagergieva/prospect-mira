import {three as T} from '../city/three.js'
// Short grass and planting beds share the surveyed terrain height function.
export function beds(rows,y){
 const pos=[],rgb=[]
 for(const [id,x,z,yaw,scale] of rows){
  if(id<24||id>28)continue
  const radius=(id===25?1.12:1.55)*Math.min(1,scale)
  const seed=Math.abs(Math.sin(x*63+z*13))
  const turf=new T.Color(seed>.6?0x879959:0x91a961),shade=new T.Color(0x697f4b)
  function vert(a,b,h,c){pos.push(a,y(a,b)+h,b);rgb.push(c.r,c.g,c.b)}
  for(let n=0;n<10;n++){
   const a=yaw+n*Math.PI/5,b=a+Math.PI/5
   const X=x+radius*Math.sin(a),Z=z+radius*Math.cos(a)
   const U=x+radius*Math.sin(b),V=z+radius*Math.cos(b)
   vert(x,z,.025,shade);vert(X,Z,.018,turf);vert(U,V,.018,turf)
   const d=.45+.21*Math.sin(n*57+seed),p=x+(X-x)*d,q=z+(Z-z)*d
   for(let j=0;j<3;j++){
    const dx=.065*Math.sin(a+j),dz=.065*Math.cos(a+j)
    vert(p-dx,q-dz,0,shade);vert(p+dx,q+dz,0,shade);vert(p+dx*2,q+dz*2,.24+.12*Math.sin(a+j),turf)
   }
  }
 }
 if(!pos.length)return null
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(rgb),3));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:1}));m.receiveShadow=true;return m
}
