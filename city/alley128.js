import {addTrees} from './environment/trees.js';
export function alley(T,parent){
 const trees=[];
 for(let i=0;i<14;i++){
 const x=-52-i*4.4;
 for(const k of [-1,1])trees.push({x,z:-173.8-(x+36.43)*.13+k*5.5,size:1.04+.22*Math.sin(i*1.25)})
 }
 const group=new T.Group();group.name='park128-alley';
 addTrees.call({root:group,manifest:{decorations:{trees}}});
 const coords=[],normals=[];
 for(const p of trees){
 const v=new T.CylinderGeometry(.102*p.size,.234*p.size,p.size*5,7).translate(p.x,p.size*2.5,p.z);
 const geo=v.toNonIndexed();coords.push(...geo.attributes.position.array);normals.push(...geo.attributes.normal.array);v.dispose();geo.dispose()
 }
 const trunk=new T.BufferGeometry();
 trunk.setAttribute('position',new T.BufferAttribute(new Float32Array(coords),3));trunk.setAttribute('normal',new T.BufferAttribute(new Float32Array(normals),3));
 const mat=new T.MeshStandardMaterial({color:'#664637'});group.add(new T.Mesh(trunk,mat));parent.add(group)
}
