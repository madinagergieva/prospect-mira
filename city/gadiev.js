// Seka Gadiev at the Nikitina corner. Coordinates below are in the
// 786 × 2001 supplied portrait. Only forward-facing surfaces take its patina.
import {evening} from './environment/illuminations.js';
const X=-127.98,Z=-973.32,yaw=2.134,S=.00156;
let bronze;
function material(T){
 if(bronze)return bronze;
 const img=new Image(),map=new T.CanvasTexture(img);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
 img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-bronze-ready'))};
 img.src=new URL('../textures/gadiev/0.png',import.meta.url).href;
 bronze=new T.MeshStandardMaterial({map,roughness:.65,metalness:.14,vertexColors:true,side:2});
 bronze.onBeforeCompile=p=>{
  p.uniforms.uDusk=evening;
  p.fragmentShader='uniform float uDusk;\n'+p.fragmentShader.replace('#include <map_fragment>',`
   vec4 pigment=texture2D(map,vMapUv);
   vec3 base=vec3(.075,.078,.079);
   if(vColor.g>.75)base=vec3(.096,.065,.060);
   if(vColor.b>.75)base=vec3(.123,.100,.069);
   diffuseColor.rgb=mix(base,pigment.rgb*1.3+vec3(.003),pigment.a*vColor.r);
  `).replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>',`
   totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.34)+uDusk*vec3(.63,.42,.24));
  `)
 };
 return bronze
}
export function statue(T){
 const root=new T.Group();root.name='seka-gadiev';root.position.set(X,.042,Z);root.rotation.y=yaw;
 const P=[],U=[],C=[],I=[],tau=Math.PI*2;
 function vertex(x,y,z,mix=1,type=0,px=x,py=y){
  P.push((x-393)*S,(1980-y)*S,z*S);U.push(px/786,1-py/2001);C.push(mix,type===1?1:0,type===2?1:0);
  return P.length/3-1
 }
 function quad(a,b,c,d){I.push(a,b,d,b,c,d)}
 // y down the reference, min and max x, centre depth, front-to-back radius
 function lathe(rows,n=24,fold=0,type=0,mod=null){
  const k=P.length/3;
  for(let i=0;i<rows.length;i++){
   const [y,l,r,z,d]=rows[i];
   for(let j=0;j<n;j++){
    const a=tau*j/n,q=Math.sin(a),b=Math.cos(a);
    const wave=fold*(Math.sin(11*a+y*.002)*.68+Math.cos(17*a-y*.003)*.32);
    let x=(r+l)/2+q*((r-l)/2+wave),pz=z+b*(d+wave);
    let v=[x,y,pz];
    if(mod)v=mod(x,y,pz,b,a);
    const w=vertex(...v,Math.min(1,Math.max(0,(b+.04)*3.3)),type);
    if(i){const t=j+1===n?w-n+1:w+1;quad(w-n,w,t,t-n)}
   }
   if(!i||i===rows.length-1)for(let j=1;j<n-1;j++){
    const a=k+i*n;
    if(!i)I.push(a,a+j,a+j+1);else I.push(a,a+j+1,a+j)
   }
  }
 }
 function ball(x,y,z,w,h,d,n=16,type=0){
  lathe(Array.from({length:11},(_,i)=>{const a=(i+.006)*Math.PI/10.012,c=Math.sin(a);return [y-h*Math.cos(a),x-w*c,x+w*c,z,d*c]}),n,0,type)
 }
 // Tapered granite pedestal. Preserve the inscription on the sloping plane.
 const tiers=[[1502,282,202],[1947,371,283],[1980,371,283]];
 function face(corners,front){
  const indices=corners.map(([x,y,z],i)=>vertex(x+393,y,z,1,1,
    front?393+x:132+(i%3===0?0:62),front?y:(i<2?1530:1874)));
  quad(...indices)
 }
 for(let j=0;j<2;j++){
  const [y,a,b]=tiers[j],[Y,c,d]=tiers[j+1];
  face([[-a,y,b],[-c,Y,d],[c,Y,d],[a,y,b]],true);
  face([[a,y,-b],[c,Y,-d],[-c,Y,-d],[-a,y,-b]]);
  for(const s of [-1,1])face([[s*a,y,-b],[s*c,Y,-d],[s*c,Y,d],[s*a,y,b]])
 }
 face([[-282,1502,-202],[-282,1502,202],[282,1502,202],[282,1502,-202]]);
 lathe([[1443,162,634,0,164],[1468,145,646,0,182],[1504,148,641,0,182]],40,3);
 for(const d of [-1,1]){
  const u=d<0?283:505,t=u+29*d;
  lathe([[1181,u-48,u+48,-13,62],[1304,u-44,u+44,-10,52],[1330,u-39,u+39,-6,51],[1345,u-46,u+46,-2,53],[1359,u-41,u+41,2,49],[1389,u-42,u+42,13,57],[1417,t-59,t+59,47,94],[1444,t-61,t+61,48,96],[1456,t-60,t+60,48,96]],20,2)
 }
 // Flared cherkeska, belt, cowl and cartridge cases.
 lathe([[213,345,444,-2,51],[251,279,513,-9,80],[287,232,561,-9,98],[340,223,575,-7,119],[426,234,568,0,121],[498,258,541,-5,107],[557,272,526,-6,99],[583,263,533,-7,107],[677,239,551,0,126],[803,225,566,0,136],[1055,195,596,-6,152],[1223,181,624,-10,166],[1251,180,625,-10,168]],72,8,0,(x,y,z,b,a)=>[x,y+(y>1200?5*Math.cos(a*3):0),z]);
 lathe([[537,263,535,-5,107],[550,262,536,-5,112],[562,263,535,-5,111]],32,0,2);
 lathe([[189,342,440,-5,51],[236,337,451,-5,63],[270,320,463,-5,77]]);
 for(let j=0;j<3;j++){
  const r=107+j*25,h=218+j*17;
  lathe([[h,394-r,394+r,-5,82+j*17],[h+14,382-r,406+r,-5,88+j*17],[h+23,389-r,399+r,-5,83+j*17]],32,3,0,(x,y,z,b)=>[x,y+39*b*b,z])
 }
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const x=394+s*(48+13*i),y=330+5*i,z=118-5*i;
  lathe([[y,x-6,x+6,z,7],[y+11,x-7,x+7,z,8],[y+73,x+22*s-6,x+22*s+6,z-8,7]],9,0,2)
 }
 lathe([[475,373,397,111,12],[542,399,420,112,11],[582,409,438,121,15],[846,508,523,121,9],[860,514,524,124,5]],12,0,2);
 // Jaw, nose, ears and swept-back hair.
 lathe([[16,373,412,0,18],[26,350,428,-2,54],[47,334,443,-4,69],[75,318,455,1,83],[103,319,453,9,83],[135,325,454,18,79],[162,332,449,26,69],[191,350,439,39,55],[206,367,427,56,39],[213,385,414,62,20]],40,1.4,0,(x,y,z,b)=>[x,y,z+Math.max(0,b)*Math.max(0,1-Math.abs(x-402)/21)*Math.max(0,1-Math.abs(y-128)/39)*23]);
 ball(320,125,4,13,21,15);ball(453,121,3,11,22,15);
 ball(403,125,98,11,14,16);
 // Relaxed right arm and extended hand.
 lathe([[277,239,276,0,37],[300,212,296,0,60],[371,184,282,0,67],[456,172,267,3,61],[498,158,259,5,62],[525,151,257,17,68],[540,144,256,27,64],[570,134,247,38,61],[618,112,237,64,69],[670,99,235,77,69],[693,107,208,83,61]],19,3);
 lathe([[595,114,234,57,67],[627,102,241,68,73],[664,97,233,85,76],[695,90,221,94,69]],24,3);
 lathe([[659,117,185,101,39],[695,104,181,133,35],[714,83,174,157,31],[742,74,158,181,29],[765,79,151,191,22]],16);
 for(let i=0;i<4;i++){
  const x=87+20*i,u=x-15+i*3;
  lathe([[744,x-12,x+11,180,17],[784,u-9,u+9,194,12],[i===1?838:823,u-13,u,207,8]],10)
 }
 lathe([[695,94,123,159,18],[718,66,103,183,17],[731,54,76,197,11],[737,57,70,202,5]],12);
 // Left sleeve, papakha and fingers over its rim.
 lathe([[282,506,552,0,32],[322,494,590,0,67],[428,519,608,0,66],[514,533,634,6,59],[549,543,638,10,63],[574,536,643,18,61],[669,558,655,42,59],[723,576,661,49,56]],20,3);
 lathe([[654,550,668,45,68],[715,562,679,55,72],[734,571,678,53,71]],22,3);
 lathe([[748,611,657,52,47],[781,563,682,42,83],[875,561,721,32,93],[926,573,705,30,85],[964,611,665,38,45]],42,6);
 ball(628,745,99,43,38,32);
 for(let i=0;i<4;i++)ball(601+18*i,768+6*Math.cos(i),123,10,29,13,10);
 const g=new T.BufferGeometry();
 for(const [k,a,n] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));
 g.setIndex(I);g.computeVertexNormals();
 const mesh=new T.Mesh(g,material(T));mesh.name='ГÆДИАТЫ СЕКЪА 1855 - 1915';
 mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return root
}
export function protect(world,shape){
 world.createCollider(shape.cuboid(.575,1.46,.44).setTranslation(X,1.5,Z).setRotation({x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)}))
}
