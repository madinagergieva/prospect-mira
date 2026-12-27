// The portrait and lettering follow the supplied 778 by 2021 elevation.
// The profile, folds, back, shoes, tail and curls are modelled in depth.
const X=-118.54,Z=-923.01, yaw=1.293, S=.00146;
let alloy,plinth;
function material(T){
 if(alloy)return alloy;
 const img=new Image(),map=new T.CanvasTexture(img);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=16;
 img.onload=()=>{map.needsUpdate=true;window.dispatchEvent(new Event('mira-bronze-ready'))};
 img.src=new URL('../textures/bulgakov.png',import.meta.url).href;
 alloy=new T.MeshStandardMaterial({map,roughness:.58,metalness:.18,vertexColors:true,side:2});
 alloy.onBeforeCompile=p=>{
  p.fragmentShader=p.fragmentShader.replace('#include <map_fragment>',`
   vec4 pnt=texture2D(map,vMapUv);
   float weight=pnt.a*vColor.r;
   float mottling=.72+.35*texture2D(map,vec2(.34+.037*sin(vMapUv.x*35.),.35+.073*cos(vMapUv.y*23.))).g;
   vec3 base=vec3(.106,.092,.085)*mottling;
   if(vColor.b>.75) base=vec3(.21,.024,.015);
   else if(vColor.g>.75) base=vec3(.144,.112,.031);
   diffuseColor.rgb=mix(base,pnt.rgb*1.35+vec3(.006,.006,.008),weight);
  `).replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>',`
  totalEmissiveRadiance+=diffuseColor.rgb*.24;
  `)
 };
 return alloy
}
export function statue(T){
 const root=new T.Group();root.name='bulgakov';root.position.set(X,.04,Z);root.rotation.y=yaw;
 const P=[],U=[],C=[],I=[],tau=Math.PI*2;
 function vertex(x,y,z,mix=1,type=0,px=x,py=y){
  P.push((x-389)*S,(1934-y)*S,z*S);U.push(px/778,1-py/2021);C.push(mix,type===1?1:0,type===2?1:0);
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
 function strip(rows,n=12,type=0){
  const base=P.length/3;
  for(let i=0;i<rows.length;i++){
   const [l,a,z,r,b,q,curl=0]=rows[i];
   for(let j=0;j<=n;j++){
    const t=j/n,v=Math.sin(t*Math.PI);
    const p=vertex(l+(r-l)*t,a+(b-a)*t+curl*v,z+(q-z)*t+5*v,1,type);
    if(j&&i)quad(p-n-2,p-1,p,p-n-1)
   }
  }
 }
 // Narrow trousers, ankle folds and shoes.
 for(const d of [-1,1]){
  const u=d<0?237:456,toe=u+d*31;
  lathe([[1231,u-61,u+61,0,66],[1468,u-65,u+65,-9,73],[1544,u-55,u+58,-12,65],[1638,u-51,u+48,-6,57],[1714,u-44,u+49,4,50],[1748,u-54,u+52,6,56],[1760,u-57,u+59,8,59],[1777,u-47,u+46,3,48],[1793,u-51,u+47,9,54],[1828,u-42,u+42,7,48],[1860,u-43,u+43,8,49]],28,3.8);
  lathe([[1795,u-39,u+41,9,44],[1854,u-49,u+46,23,65],[1868,u-48,u+47,33,81],[1887,toe-52,toe+52,58,107],[1906,toe-53,toe+53,60,112],[1919,toe-50,toe+53,60,111],[1926,toe-51,toe+54,60,113],[1935,toe-52,toe+53,60,111]],28)
 }
 lathe([[567,321,426,-7,57],[624,292,443,-8,83],[676,210,524,-4,107],[707,192,551,2,116],[766,206,545,0,132],[887,221,522,0,124],[1045,207,531,0,116],[1112,194,548,0,123],[1220,169,574,-5,137],[1453,159,599,-8,144],[1525,154,605,-13,149],[1550,155,604,-10,150]],72,4,0,(x,y,z,b,a)=>{
  const t=Math.max(0,Math.min(1,(y-987)/288)),gap=(16+37*t);
  if(b<0&&y>712){
   const t=Math.max(0,(y-993)/557);
   z+=b*(Math.cos(a*17)*t*5+Math.cos(a*9)*6)-b*Math.max(0,1-Math.abs(x-370)/12)*6
  }
  if(b>0&&y>1012)z-=Math.max(0,1-Math.abs(x-391)/gap)*t*116;
  return [x,y+(y>1500?13*b+5*Math.cos(a*3):0),z]
 });
 // Sleeves taper into the coat pockets. Alternating stations make the elbow creases.
 lathe([[688,208,262,0,31],[708,178,260,5,72],[783,156,246,11,73],[867,141,245,6,67],[895,129,235,5,74],[922,141,230,9,61],[953,124,224,14,76],[992,138,237,19,64],[1017,145,238,28,66],[1049,137,231,28,74],[1085,156,239,35,62],[1111,145,245,36,64],[1145,162,252,41,57],[1172,179,262,36,45],[1227,192,239,22,33]],28,3.4);
 lathe([[681,468,541,0,57],[710,464,570,5,74],[792,477,593,6,76],[871,503,624,5,66],[902,509,631,11,72],[927,514,612,17,59],[965,518,630,20,76],[999,504,620,19,59],[1027,511,616,25,66],[1084,501,600,29,53],[1108,491,603,35,63],[1138,484,589,39,57],[1184,475,572,32,49],[1217,498,551,14,29]],28,3);
 // Folio, vest, raised lapels and fringed scarf.
 strip([[198,889,103,248,915,135],[245,1086,116,265,1097,131]]);
 strip([[198,889,103,209,883,66],[245,1086,116,249,1089,76]]);
 strip([[207,883,68,248,890,69],[201,891,112,248,916,138]]);
 strip([[286,642,104,356,687,141],[299,702,108,376,773,158],[353,843,137,373,807,149],[356,1050,126,370,1028,139]]);
 strip([[419,677,145,481,641,84],[378,766,153,463,713,119],[377,846,143,432,828,132],[376,1027,136,438,1071,117]]);
 for(let i=0;i<6;i++)ball(394,755+i*49,145-i*2.7,7,7,6,10);
 for(let i=0;i<3;i++)ball(336,1033+i*112,113+i*6,10,10,6,10);
 lathe([[575,332,408,0,48],[621,267,476,-7,95],[660,260,493,-18,100],[709,282,455,-26,87]],32);
 strip([[266,653,41,313,602,18],[283,678,106,353,711,119],[327,725,131,366,767,152]]);
 strip([[422,620,18,484,648,19],[410,693,121,491,651,88],[393,761,147,455,713,112]]);
 for(const [x,y0,y1,z] of [[292,674,974,157],[467,674,1038,149]]){
  const sign=x<360?-1:1;
  strip([[x-36,y0,91,x+38,y0-7,94],[x-33,y0+86,z-5,x+36,y0+82,z-17],[x-21,y1-74,z+3,x+43,y1-81,z-11],[x-16,y1-24,z,x+43,y1-33,z-9]]);
  for(let i=0;i<10;i++){let u=x-14+i*6;lathe([[y1-33,u-3,u+3,z-3,3],[y1-4-i%3*3,u-2,u+3,z-3,3]],7)}
 }
 // Neck, head, chin, hair, ears and the nose turned to the right.
 lathe([[532,321,404,17,47],[614,313,426,11,68],[678,311,427,9,65]]);
 lathe([[446,348,391,-11,32],[454,314,412,-12,55],[475,292,428,-6,77],[502,278,436,3,89],[525,278,442,6,92],[551,283,441,10,85],[571,292,443,15,78],[591,303,447,17,73],[607,316,444,20,70],[620,349,435,31,53],[628,371,419,38,38]],44,0,0,(x,y,z,b)=>[x,y,z+b*Math.max(0,1-Math.abs(x-394)/49)*Math.max(0,1-Math.abs(y-539)/83)*13]);
 lathe([[443,352,382,-11,21],[449,319,400,-13,55],[463,301,412,-19,76],[489,282,413,-23,76],[517,273,378,-25,64],[550,283,353,-32,58],[581,305,363,-37,41]],36,2.7);
 ball(310,550,74,16,24,9);ball(313,552,80,10,15,6);
 lathe([[496,409,420,72,8],[513,409,431,70,19],[539,415,453,67,25],[549,415,450,67,21],[554,418,433,70,13]],20);
 ball(414,590,70,30,16,16);ball(397,514,94,21,6,9);
 ball(357,667,114,23,16,11);ball(408,667,116,23,16,11);ball(383,666,127,11,11,11);
 // Four overlapping bronze leaves. Curled page winds about a horizontal axis.
 strip([[169,578,-79,211,584,-74],[98,651,-90,242,642,-76,4],[114,673,-64,273,670,-89],[192,749,-42,258,741,-56]]);
 strip([[76,401,-38,258,369,-53,2],[86,459,-54,259,432,-74],[89,528,-48,266,503,-65],[76,590,-22,274,601,-19,-10]],30);
 strip([[132,579,-32,241,582,-31],[132,588,-74,241,591,-72]]);
 strip([[146,371,-47,181,383,-50],[146,379,24,181,391,29]]);
 const curl=[];
 for(let i=0;i<=26;i++){
  const t=i/26,a=t*7.03,r=8+t*19;
  curl.push([149+Math.sin(a)*r,230-Math.cos(a)*r,-39+Math.sin(a)*r,229+Math.sin(a)*r,243-Math.cos(a)*r,-37+Math.sin(a)*r])
 }
 // Top of the roll and the swooping lower lip.
 strip([[155,231,-45,227,240,-53],[136,211,-46,240,222,-47],[125,218,3,238,224,1],[126,237,14,240,251,8],[148,254,13,251,260,8],[140,292,-9,249,285,-7],[122,327,-12,237,334,-4],[86,342,17,199,397,19,15],[92,350,28,191,401,36,9]],22);
 strip(curl);
 strip([[159,49,-109,323,8,-141],[178,129,-91,342,104,-127],[205,232,-71,356,226,-83],[221,253,-45,353,224,-63]],20);
 const catStart=P.length;
 // Cat: haunches, forelegs, paws, ears, muzzle, scarf and tail.
 lathe([[1635,595,656,-8,42],[1670,565,691,-8,65],[1748,535,686,-14,89],[1820,528,668,-13,84],[1868,543,653,-6,73],[1880,553,654,-4,63]],32,2);
 ball(570,1810,17,37,71,41);ball(679,1799,6,16,56,28);
 for(const x of [621,654]){
  lathe([[1722,x-21,x+23,45,24],[1808,x-13,x+16,69,21],[1862,x-12,x+11,73,15],[1873,x-16,x+13,76,15]],16);
  ball(x,1879,89,20,10,26);
  for(let i=-1;i<=1;i++)ball(x+9*i,1881,108,5,8,8,10)
 }
 ball(635,1609,24,52,48,49,32);
 for(const [x,d] of [[600,-1],[669,1]]){
  lathe([[1547,x+d*8-2,x+d*8+2,18,3],[1555,x-8,x+9,21,6],[1589,x-14,x+17,21,13]],13);
  ball(637+d*13,1620,69,14,11,10)
 }
 ball(638,1610,75,7,5,6);
 lathe([[1628,590,680,16,42],[1643,579,690,19,53],[1669,581,694,15,58],[1686,592,683,19,45]],28,2,1);
 for(const [x,d] of [[614,-1],[646,1]]){
  lathe([[1643,x-12,x+16,72,13],[1674,x-24,x+19,83,17],[1714,x-21+9*d,x+24+9*d,89,14]],18,1,2);
  lathe([[1705,x-19+d*9,x+22+d*9,88,14],[1758,x-20+d*19,x+21+d*19,93,13]],18,1,1)
 }
 for(let i=0;i<12;i++)ball(565-i*6,1858-57*Math.sin(i/11*2.13),-54,13,13,16,8);
 // Seat the cat on the same level as the shoes while retaining the source UVs.
 for(let k=catStart+1;k<P.length;k+=3)P[k]=(P[k]-48*S)*1.088;
 const g=new T.BufferGeometry();
 for(const [k,a,n] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));
 g.setIndex(I);g.computeVertexNormals();
 const model=new T.Mesh(g,material(T));model.name='writer-and-cat';model.castShadow=true;model.receiveShadow=true;root.add(model);
 plinth??=new T.MeshStandardMaterial({color:'#665d54',roughness:.56,metalness:.23});
 const base=new T.Mesh(new T.BoxGeometry(1.116,.104,.706),plinth);
 base.position.y=.052;base.castShadow=true;base.receiveShadow=true;root.add(base);model.position.y=.105;
 return root
}
export function protect(world,shape,s){
 world.createCollider(shape.cuboid(.531,1.127,.329).setTranslation(X,1.165,Z).setRotation({x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)}))
}
