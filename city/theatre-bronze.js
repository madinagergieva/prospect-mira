// Cross sections in the coordinates of the supplied frontal study (height 520).
// Each station is [row, left, right, centre depth, depth radius].
let portrait;
function bronze(T){
 if(portrait)return portrait;
 const img=new Image(),map=new T.CanvasTexture(img);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
 img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-bronze-ready'))};
 img.src=new URL('../textures/theatre-bronze.png',import.meta.url).href;
 portrait=new T.MeshStandardMaterial({map,roughness:.62,metalness:.17,vertexColors:true});
 portrait.onBeforeCompile=p=>{
  p.fragmentShader=p.fragmentShader.replace('#include <map_fragment>',`
   vec4 bronzeDetail=texture2D(map,vMapUv);
   vec3 alloy=vec3(.086,.052,.036);
   diffuseColor.rgb=mix(alloy,bronzeDetail.rgb*1.46+vec3(.009,.006,.004),bronzeDetail.a*vColor.r);
  `).replace('#include <color_fragment>','');
 };
 return portrait
}
export function figure(T){
 const pos=[],uv=[],blend=[],indices=[],scale=4.14/506;
 // Closed, smoothly shaded sections with longitudinal folds on the overcoat.
 function body(rows,N=24,coat=false){
  let first=pos.length/3;
  for(const [i,[y,l,r,z,d]] of rows.entries()){
   for(let k=0;k<N;k++){
    const t=2*Math.PI*k/N,a=Math.sin(t),b=Math.cos(t);
    const folds=coat?Math.max(0,(y-198)/228)*(2*Math.sin(11*t+.004*y)+1.1*Math.sin(17*t)):0;
    const x=(l+r)/2+a*((r-l)/2+folds);
    let depth=z+(d+folds)*b,py=y;
    if(coat&&b>.1){
     const lapel=Math.exp(-(((x-130)/10)**2));
     depth-=lapel*Math.max(0,y-210)*.146*b;
     if(y>408)py-=lapel*(y-408)*.49
    }
    pos.push((x-130)*scale,(518-py)*scale,depth*scale);
    uv.push(x/260,1-py/520);
    const f=Math.max(0,Math.min(1,(b+.015)*3.6));
    blend.push(f,f,f);
    const j=first+i*N+k,next=first+i*N+(k+1)%N;
    if(i)indices.push(j-N,j,next,next,next-N,j-N);
    if(k>0&&k<N-1){
     if(!i)indices.push(first,j,j+1);
     if(i===rows.length-1)indices.push(j-k,j+1,j)
    }
   }
  }
 }
 // Trousers, boots, lower coat, shoulders.
 for(const [x,toe] of [[81,79],[162,171]]){
  body([[301,x-31,x+32,-4,33],[396,x-28,x+30,-3,32],[454,x-28,x+28,-3,30],[483,x-24,x+25,0,25],[494,x-22,x+25,1,27],[499,x-22,x+22,2,22]]);
  body([[482,x-15,x+15,1,16],[496,x-21,x+24,2,26],[504,toe-21,toe+23,16,42],[511,toe-22,toe+26,23,49],[517,toe-22,toe+26,23,49]])
 }
 body([[78,106,150,-6,23],[89,96,161,-5,34],[102,61,192,-6,44],[119,54,202,-5,51],[170,53,195,2,57],[221,57,201,1,52],[267,54,214,0,59],[321,45,223,-3,65],[370,36,231,-5,71],[402,31,235,-6,74],[422,29,234,-7,78],[429,35,222,-7,74]],52,true);
 // Left sleeve and hand holding the cap.
 body([[102,58,75,-8,21],[113,45,78,-6,29],[147,35,72,-3,26],[192,25,66,2,24],[215,21,62,8,21],[244,21,57,17,22],[259,17,56,21,22],[268,16,53,21,21],[276,18,49,21,20]]);
 body([[260,25,47,23,14],[274,19,53,25,21],[294,21,59,23,24],[305,22,61,23,23],[314,26,54,24,18],[319,34,46,23,9]]);
 // Bent elbow, wrist, closed fingers and the rolled paper.
 body([[100,171,191,-4,19],[115,166,210,-1,32],[147,172,226,10,30],[172,183,242,20,29],[189,190,241,27,25],[204,200,233,28,16],[208,209,224,27,10]]);
 body([[128,176,192,69,12],[141,171,201,70,21],[166,184,228,55,23],[184,191,243,41,26],[199,198,234,35,21],[207,210,224,32,12]]);
 body([[88,171,177,68,4],[96,165,181,67,8],[151,145,157,65,7],[163,141,149,66,5]],14);
 body([[105,165,179,74,9],[113,160,189,75,16],[128,157,196,74,17],[143,169,201,68,17],[153,182,196,67,8]]);
 // Neck, skull, ears, cheekbones, nose and beard.
 body([[49,110,148,0,21],[84,106,153,0,25],[98,111,150,0,24]]);
 body([[12,125,133,-3,6],[14,118,138,-3,14],[20,109,147,-3,23],[31,102,152,-4,29],[40,99,153,-4,31],[52,100,153,-3,30],[64,104,154,0,27],[75,110,150,5,21],[82,123,146,12,13]],32);
 body([[31,121,149,18,8],[39,119,153,20,11],[44,120,151,18,11],[51,120,153,19,12],[60,121,153,22,11],[70,125,152,22,12],[76,133,150,20,10]]);
 body([[35,137,144,27,4],[49,138,155,31,7],[52,136,153,31,6],[55,139,148,30,4]],16);
 body([[55,125,153,29,6],[61,122,155,29,9],[67,125,154,28,9],[73,128,152,28,11],[79,134,147,24,9],[82,139,146,24,4]]);
 for(const x of [104,150])body([[42,x-2,x+1,-2,3],[46,x-6,x+5,-1,6],[56,x-5,x+4,-1,6],[61,x-2,x+3,0,4]],12);
 const g=new T.BufferGeometry();
 for(const [name,values,n] of [['position',pos,3],['uv',uv,2],['color',blend,3]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(values),n));
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,bronze(T));mesh.name='bronze-figure';mesh.castShadow=mesh.receiveShadow=true;
 return mesh
}
