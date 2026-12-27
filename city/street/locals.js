import {three as T} from '../three.js';

// Use the same centreline as the pavers, leaving the lawns and crossings clear.
export function withLocals(data,center){
 const points=[];
 for(let z=-1099;z<=-889;z+=2) points.push([center(z),0.006,z]);
 const route={id:'linden-walk',points,closed:false,laneClearance:1.28};
 const locals=[.093,.052,.154].map((fraction,look)=>({
  id:['curly','scarf','silver'][look],look,route:route.id,kind:'pedestrian',
  seed:60+look,fraction,direction:look===1?1:-1,speed:[1.32,1.14,1.02][look]
 }));
 return {...data,routes:[...data.routes,route],actors:[...data.actors,...locals],
 settings:{...data.settings,budgets:{...data.settings.budgets,maxPedestrians:data.settings.budgets.maxPedestrians+3}}};
}
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88});
function contact(root){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32);
 g.addColorStop(0,'rgba(31,20,19,.49)');g.addColorStop(1,'rgba(31,20,19,0)');
 ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 const mesh=new T.Mesh(new T.PlaneGeometry(.76,.88),new T.MeshStandardMaterial({
  map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,roughness:1
 }));
 mesh.rotation.x=-Math.PI/2;mesh.position.y=.008;root.add(mesh);
}
const pi=Math.PI,sides=[-1,1];
function joint(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
// Bake all coloured pieces of each rigid body segment into a single draw.
function segment(node,paint){
 const pos=[],rgb=[],idx=[];
 function loft(c,rows,n=16,power=1){
  // Corner cutting preserves the silhouette and softens abrupt profile changes.
  if(n>=12 && rows.length>=3 && rows[0][1]>3){
   n=Math.max(n,24);
   const curve=[rows[0]];
   for(let k=1;k<rows.length;k++){
    const a=rows[k-1],b=rows[k];
    for(const t of [.19,.81])curve.push(Array.from({length:5},(_,i)=>(a[i]||0)*(1-t)+(b[i]||0)*t));
   }
   curve.push(rows.at(-1));rows=curve;
  }
  const base=pos.length/3,color=new T.Color(c);
  rows.forEach(([y,w,d,x=0,z=0],j)=>{
   for(let i=0;i<n;i++){
    const a=2*pi*i/n,k=base+j*n+i,l=k+(i===n-1?1-n:1);
    const q=v=>Math.sign(v)*Math.pow(Math.abs(v),power);pos.push(x+w*q(Math.sin(a)),y,z+d*q(Math.cos(a)));rgb.push(color.r,color.g,color.b);
    if(j)idx.push(k-n,l-n,k,k,l-n,l);
   }
  });
  const top=base+n*(rows.length-1);
  // Separate planar caps keep the side normals independent of the cap fan.
  for(const ring of [base,top]){
   const start=pos.length/3;
   for(let i=0;i<n;i++){
    const k=(ring+i)*3;pos.push(pos[k],pos[k+1],pos[k+2]);rgb.push(color.r,color.g,color.b);
   }
   for(let i=1;i<n-1;i++)ring===base?idx.push(start,start+i+1,start+i):idx.push(start,start+i,start+i+1);
  }
 }
 function oval(c,x,y,z,w,h,d,n=12){
  loft(c,[-.999,-.94,-.76,-.45,0,.45,.76,.94,.999].map(t=>{
   const r=Math.sqrt(1-t*t);return [y+h*t,r*w,r*d,x,z]}),n);
 }
 function band(c,x,y,z,X,Y,Z,w,d=w){
  loft(c,[[y,w,d,x,z],[Y,w,d,X,Z]],8);
 }
 function stroke(c,fn,r){
  const color=new T.Color(c);
  for(let j=0;j<=16;j++){
   const t=j/16,[x,y,z]=fn(t),a=fn(t-.001),b=fn(t+.001);
   const theta=Math.atan2(b[1]-a[1],b[0]-a[0]);
   for(let i=0;i<10;i++){
    const u=i*pi/5,k=pos.length/3,l=k+(i===9?-9:1),v=r*Math.cos(u);
    pos.push(x-v*Math.sin(theta),y+v*Math.cos(theta),z+r*Math.sin(u));
    rgb.push(color.r,color.g,color.b);if(j)idx.push(k-10,l-10,k,l-10,l,k);
   }
  }
  for(const t of [0,1])oval(c,...fn(t),r,r,r,10);
 }
 paint(loft,oval,band,stroke);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
 g.setAttribute('color',new T.BufferAttribute(new Float32Array(rgb),3));
 g.setIndex(idx);g.computeVertexNormals();
 const mesh=new T.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;node.add(mesh);return g;
}
// Model coordinates follow the turnaround sheets, in pixels up from the soles.
// +Z is forward. Mirror accessories in the rear view via actual geometry.
export function local(parent,id){
 const girl=id===1,man=id===2,root=joint(parent),rig=joint(root),body=joint(rig),head=joint(body,0,225,0);
 contact(root);
 root.name=['curly','scarf','silver'][id];
 rig.scale.setScalar([1.77/854,1.67/827,1.86/843][id]);
 const skin=['#f7ad71','#f8ae76','#f0a263'][id],hair=['#552918','#632b1b','#402b25'][id],
 shirt=['#535528','#b8492a','#30334e'][id],pants=['#d7a675','#323950','#ce996b'][id],
 cream='#ffeace',ink='#392119',bag=girl?'#df8223':'#50372e';
 const width=man?106:girl?77:92;
 segment(body,(L,O,B)=>{
  L(pants,[[-31,52,38],[-23,75,51],[-7,90,65],[38,84,60],[51,76,53]]);
  L(skin,[[151,28,27],[252,28,26]]);
  if(girl){
   L(skin,[[37,60,51],[67,57,51]]);
   L('#292f45',[[25,83,61],[43,80,58]]);
  }
  const hem=man?9:girl?47:-15;
  L(shirt,[[hem,width+(id===0?9:0),id===0?88:74],[hem+3,width+(id===0?10:1),id===0?89:76],[92,width-5,69],[149,width-3,62],[184,width-13,53],[199,40,39],[201,30,32]],20,.81);
  if(!man){
   const bottom=girl?58:13;
   L(cream,[[bottom,29,13,0,girl?65:77],[bottom+3,30,14,0,girl?65:77],[100,27,17,0,57],[151,23,14,0,53],[181,26,11,0,41],[193,25,7,0,34]],16,.55);
   for(const s of sides){
    L(shirt,[[hem,15,11,43*s,id===0?77:65],[hem+4,17,14,43*s,id===0?77:65],[96,16,13,40*s,59],[157,13,12,34*s,54],[188,10,10,34*s,39]],12,.6);
   }
  }else L('#292c46',[[104,12,4,0,68],[155,11,6,0,61],[180,12,6,0,48]],10,.48);
  L(shirt,[[172,49,45],[199,43,41],[212,36,34]],16);
  for(const s of sides)L(shirt,[[141,2,3,s*48,62],[169,22,10,s*36,56],[194,17,10,s*28,40],[211,6,6,s*30,27]],10,.6);
  if(!man){
   // Flat strap follows both surfaces of the jacket around the shoulder.
   for(const side of sides){
    const z=side===1?1:-1;
    L(bag,[[-6,12,5,-92,84],[7,12,5,-99,side===1?84:15],[20,12,5,-87,side===1?89:-50],[38,12,5,-66,side===1?89:-69],[63,12,5,-43,side===1?87:-74],[106,12,5,-14,(side===1?78:69)*z],[152,12,5,17,(side===1?74:62)*z],[180,12,5,35,(side===1?67:51)*z],[197,12,5,46,46*z],[211,12,6,47,16*z],[212,12,6,47,0]],12,.38);
   }
   L(bag,[[-48,26,19,-74,88],[-44,37,26,-74,88],[-34,43,30,-74,88],[20,43,30,-74,88],[32,37,26,-74,88],[36,28,18,-74,88]],16,.55);
   if(girl)L('#ef932d',[[-6,30,6,-74,117],[1,40,10,-74,116],[26,39,10,-74,111],[34,32,5,-74,106]],16,.55);
  }
 });
 segment(head,(L,O,B,stroke)=>{
  const shift=girl?-10:0;
  const face=(c,rows)=>L(c,rows.map(([y,...r])=>[y+shift,...r]),24,.88);
  face(skin,[[10,24,32,0,20],[16,45,53,0,18],[30,65,69,0,16],[49,79,80,0,11],[72,86,87,0,7],[111,89,89,0,5],[151,88,86,0,3],[186,72,70],[206,48,52],[212,26,31]]);
  for(const s of sides){
   O(skin,88*s,77+shift,0,25,30,19);
   O(ink,s*37,101+shift,88,8.1,16.5,5);
   stroke(hair,t=>[s*(23+30*t),138+shift+6*Math.sin(pi*t)-2*t,93-15*t],5.1);
   stroke(man?'#ffc18b':'#773b23',t=>[s*17*t,49+shift+5*t*t,man?102-t*t:92-1.8*t*t],2.5);
  }
  L('#ee9d5e',[[65+shift,3,3,0,98],[70+shift,13,14,0,101],[74+shift,12,14,0,102],[105+shift,2,4,0,93]],4);
  if(man){
   L('#44302a',[[9,25,30,0,31],[16,50,54,0,23],[31,70,74,0,16],[54,83,89,0,10],[62,83,88,0,9]],20,.85);
   O('#988172',0,23,81,21,9,7);
   for(const s of sides){
    B('#44302a',s*57,48,51,s*80,87,8,15,29);
    O('#422b22',s*19,63,94,25,8,7);
   }
   L('#a69181',[[77,91,63,0,-27],[97,99,80,0,-21],[151,103,91,0,-15],[172,89,89,0,-11]],20);
   L(hair,[[39,49,23,0,-69],[70,75,52,0,-62],[116,100,72,0,-49],[161,109,97,0,-12],[203,98,89,0,2],[229,68,69,0,7],[241,29,40,0,7]],20);
   L(hair,[[157,44,33,-48,42],[173,76,59,-34,43],[201,89,69,-20,42],[225,77,58,0,43],[243,47,44,19,46],[254,18,23,32,44]],16);
   O(hair,66,190,30,40,36,62);
  }else if(girl){
   O(hair,0,119,-42,103,104,86,20);
   for(const s of sides)L(hair,[[86,6,11,s*87,24],[110,17,33,s*85,32],[143,35,64,s*73,36],[166,48,67,s*56,32],[194,42,57,s*40,25],[211,32,39,s*27,13],[218,16,26,s*20,7]],16);
   O('#c64d28',0,214,-75,55,36,64);
   L(hair,[[0,13,16,-19,-181],[8,36,41,-22,-187],[29,55,59,-24,-192],[53,59,67,-17,-189],[95,60,54,-9,-176],[146,64,62,-5,-166],[192,61,64,0,-153],[230,51,51,0,-139],[265,34,35,0,-132],[276,12,16,0,-127]],18);
   L(hair,[[15,13,16,-47,-215],[27,30,32,-54,-222],[45,36,32,-65,-229],[58,18,17,-87,-246],[65,3,4,-99,-258]]);
  }else{
   O(hair,0,122,-49,108,113,82);
   for(const s of sides){
    O(hair,s*84,138,2,19,55,43);
    O(hair,s*88,176,13,47,52,64);
    O(hair,s*67,222,-4,47,44,53);
    O(hair,s*67,105,-72,41,54,43);
    O(hair,s*60,168,-88,54,55,46);
    O(hair,s*65,192,63,44,50,42);
   }
   O(hair,0,76,-80,62,60,49);
   O(hair,0,151,-95,74,59,59);
   O(hair,0,224,-60,62,49,66);
   O(hair,0,228,23,61,55,62);
   O(hair,-2,209,73,58,46,45);
  }
 });
 const legs=sides.map(s=>{
  const thigh=joint(rig,s*45),shin=joint(thigh,0,-143),foot=joint(shin,0,-141);
  const w=girl?47:man?44:42;
  // One trouser leg across the knee. Continuous, blended rotations avoid a
  // visible seam or a projecting edge when the lower leg folds backwards.
  const cloth=segment(thigh,L=>L(pants,[
   [-281,w+(girl?10:0),57],[-277,w+(girl?12:1),60],[-241,w+(girl?9:0),59],
   [-205,w+1,57],[-178,w,55],[-157,w,54],[-143,w,54],[-126,w,55],
   [-102,w,56],[-79,w,57],[-55,44,58],[-22,43,55],[0,40,49],[26,34,43]],16,.82));
  const attr=cloth.attributes.position,rest=attr.array.slice();
  const flex=angle=>{
   const arr=attr.array;
   for(let k=0;k<arr.length;k+=3){
    const y=rest[k+1]+143,z=rest[k+2];
    if(y>76)continue;
    const u=Math.min(1,(76-y)/152),a=angle*u*u*(3-2*u);
    arr[k+1]=y*Math.cos(a)-z*Math.sin(a)-143;
    arr[k+2]=y*Math.sin(a)+z*Math.cos(a);
   }
   attr.needsUpdate=true;cloth.computeVertexNormals();
  };
  segment(shin,L=>L(skin,[[-152,26,30],[-94,27,29]]));
  segment(foot,L=>{
   L(man?'#603921':'#ead1ad',[[-66,51,81,0,30],[-62,56,86,0,30],[-36,55,85,0,30],[-34,55,85,0,30]],16,.7);
   L(man?'#76472c':cream,[[-34,55,85,0,30],[-32,55,85,0,30],[-21,53,78,0,27],[-11,48,67,0,18],[3,41,53,0,6],[12,30,36]],16,.8);
  });
  const arm=joint(body,s*(width-4),154),elbow=joint(arm,0,-123);
  segment(arm,L=>{
   L(skin,[[-146,25,28],[-107,31,33],[-49,31,34]]);
   L(shirt,[[girl?-160:-98,39,41],[girl?-156:-95,40,42],[-28,38,42],[4,34,39],[22,21,27],[28,7,13]]);
  });
  segment(elbow,(L,O)=>{
   L(skin,[[-132,23,21],[-101,23,23],[-40,30,30],[1,30,32],[18,26,27]]);
   L(skin,[[-174,8,10],[-168,21,24],[-155,28,31],[-128,28,33],[-106,22,22]]);
   O(skin,-s*19,-143,22,11,23,13);
   if(man&&s===1)L('#452e23',[[-104,28,28],[-102,30,30],[-85,30,30],[-83,28,28]]);
  });
  return {s,thigh,shin,foot,arm,elbow,flex};
 });
 return {root,pose(p,walked,stride,iso){
  root.position.set(p.x,p.y+.09,p.z);root.rotation.y=p.yaw;root.scale.setScalar(iso?1.82:1);
  // A cycle covers two steps. During support the sole moves in local
  // coordinates by exactly the distance travelled by the character.
  const cycle=[1.06,1.02,1.115][id],period=cycle/rig.scale.x;
  const phase=walked/cycle,beat=phase*2*pi,swing=Math.cos(beat-.11)*stride;
  const height=348-stride*(4+35*Math.cos(beat+.10)**2);
  body.position.y=height;body.position.x=5*stride*Math.sin(beat);
  body.rotation.y=.105*swing;body.rotation.z=-.027*stride*Math.sin(beat);
  head.rotation.y=-.104*swing+.07*Math.sin(beat*.22+id)*stride;
  head.rotation.x=.018*Math.sin(beat*2-.6)*stride;
  const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
  for(const {s,thigh,shin,foot,arm,elbow,flex} of legs){
   const t=(phase+(s<0?.5:0))%1,stance=.54;
   const u=Math.max(0,(t-stance)/(1-stance));
   const roll=t<stance ? .33*smooth((t-.385)/.155)-.12*(1-smooth(t/.12)):
     .33+.11*Math.sin(pi*u)-.45*smooth((u-.15)/.67);
   const pitch=roll*stride;
   const lift=[45,48,40][id]*stride*Math.sin(pi*u)**2;
   // Roll about the planted heel or toe, keeping the lowest sole point clear.
   const pivot=pitch>0?111:-51;
   const forward=period*(stance/2-t+smooth(u))*stride+
     pivot*(1-Math.cos(pitch))-66*Math.sin(pitch);
   const down=height-(66*Math.cos(pitch)+pivot*Math.sin(pitch)+lift);
   const span=Math.min(283.99,Math.hypot(down,forward));
   const bend=Math.acos((span*span-143*143-141*141)/(2*143*141));
   const hip=-Math.atan2(forward,down)-Math.atan2(141*Math.sin(bend),143+141*Math.cos(bend));
   thigh.position.y=height;thigh.rotation.x=hip;thigh.rotation.z=s*.052;
   shin.rotation.x=bend;flex(bend);
   foot.rotation.x=pitch-hip-bend;foot.rotation.z=-s*.052;
   arm.rotation.z=s*(.39-.125*stride);arm.rotation.x=s*swing*.33+.022;
   elbow.rotation.x=-.055-.16*stride-.09*s*swing;
  }
 }};
}
