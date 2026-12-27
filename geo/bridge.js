import {three as T} from '../city/three.js'
// Ось OSM way/35079754. Профиль и габариты являются оценочными.
export function crossing(scene,terrain){
 const x=-393.097,z=-291.342,dx=-90.545,dz=22.879,L=Math.hypot(dx,dz),a=dx/L,b=dz/L
 const h0=terrain(x,z),h1=terrain(x+dx,z+dz)
 const top=t=>h0+(h1-h0)*t+4.4*t*(1-t)+.04
 const root=new T.Group();scene.add(root)
 const vertices=[],colors=[]
 function box(s0,s1,l0,l1,v0,v1,hex){
  const pt=(s,l,v)=>[x+a*s-b*l,top(s/L)+v,z+b*s+a*l]
  const points=[...([v0,v1].flatMap(v=>[pt(s0,l0,v),pt(s1,l0,v),pt(s1,l1,v),pt(s0,l1,v)]))]
  const c=new T.Color(hex)
  for(const [u,v,w,r] of [[0,1,2,3],[7,6,5,4],[4,5,1,0],[5,6,2,1],[6,7,3,2],[7,4,0,3]])
   for(const i of [u,v,w,u,w,r]){vertices.push(...points[i]);colors.push(c.r,c.g,c.b)}
 }
 for(let i=0;i<42;i++){
  const m=L*i/42,n=L*(i+1)/42
  box(m,n,-1.18,1.18,-.24,0,i%2?0xa29886:0xa99f8c)
  for(const l of [-1.12,1.12]){
   box(m,n,l-.06,l+.06,.98,1.08,0x354948)
   box(m,n,l-.056,l+.056,.14,.21,0x435857)
   for(let j=0;j<6;j++){let s=m+(n-m)*j/6;box(s,s+.035,l-.032,l+.032,0,1,0x425856)}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(vertices),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(colors),3));g.computeVertexNormals()
 root.add(new T.Mesh(g,new T.MeshStandardMaterial({side:2,vertexColors:true})))
 function level(X,Z){
  const t=((X-x)*a+(Z-z)*b)/L,l=(Z-z)*a-(X-x)*b
  return t>=0&&t<=1&&Math.abs(l)<=1.18?top(t):terrain(X,Z)
 }
 function wall(X,Z){
  const t=((X-x)*a+(Z-z)*b)/L,l=Math.abs((Z-z)*a-(X-x)*b)
  return t>.01&&t<.99&&l>.91&&l<=1.36
 }
 return {level,wall}
}
