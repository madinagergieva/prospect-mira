import {three as T} from '../three.js';
import {s as merge,A as Instances} from '../../assets/three-B0k_xZFU.js';

export const doors=[-4.23,0,4.23];
const signs=[-1,1],pi=Math.PI;
const cream='#ffdfa6',ivory='#ffebc7',green='#11704f',pine='#10513f',stripe='#d33624',
 rubber='#29282b',iron='#454047',bronze='#94643e',brass='#d3a25c',steel='#887f73',leather='#88452e';
const paint=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.45,metalness:.12});
const glass=new T.MeshStandardMaterial({color:'#48627a',transparent:true,opacity:.37,depthWrite:false,side:2,roughness:.22});
const lamp=new T.MeshStandardMaterial({color:'#fff4c2',emissive:'#ffbf50',emissiveIntensity:1.25});
const V=(...a)=>new T.Vector3(...a);
function batch(){
 const parts=[];
 function add(g,c,x=0,y=0,z=0){
  if(g.index)g=g.toNonIndexed();
  g.deleteAttribute('uv');g.translate(x,y,z);
  const rgb=new Float32Array(g.attributes.position.count*3),col=new T.Color(c);
  for(let i=0;i<rgb.length;i+=3)col.toArray(rgb,i);
  g.setAttribute('color',new T.BufferAttribute(rgb,3));parts.push(g);
 }
 function box(c,x,y,z,w,h,d){add(new T.BoxGeometry(w,h,d),c,x,y,z)}
 function rod(c,a,b,r,n=8){
  const p=V(...a),q=V(...b),v=q.clone().sub(p),g=new T.CylinderGeometry(r,r,v.length(),n);
  g.applyMatrix4(new T.Matrix4().lookAt(V(0,0,0),v,V(0,1,0)).multiply(new T.Matrix4().makeRotationX(-pi/2)));
  add(g,c,...p.add(q).multiplyScalar(.5).toArray());
 }
 function surface(c,rows){
  const P=[],I=[],n=rows[0].length;
  rows.forEach((row,j)=>row.forEach((pt,i)=>{
   const k=P.length/3;P.push(...pt);
   if(i&&j)I.push(k-n-1,k-n,k,k-n-1,k,k-1);
  }));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();add(g,c);
 }
 // Rounded panels in the YZ plane.
 function panel(c,x,y,z,w,h,r){
  const path=new T.Shape(),a=w/2,b=h/2;
  path.moveTo(-a+r,-b);path.lineTo(a-r,-b);path.quadraticCurveTo(a,-b,a,-b+r);
  path.lineTo(a,b-r);path.quadraticCurveTo(a,b,a-r,b);path.lineTo(-a+r,b);path.quadraticCurveTo(-a,b,-a,b-r);
  path.lineTo(-a,-b+r);path.quadraticCurveTo(-a,-b,-a+r,-b);
  const xy=path.getPoints(3),p=[];
  for(let i=0;i<xy.length-1;i++)p.push(0,0,0,xy[i].x,xy[i].y,0,xy[i+1].x,xy[i+1].y,0);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.computeVertexNormals();
  g.rotateY(pi/2);add(g,c,x,y,z);
 }
 function mesh(parent,material=paint){
  const result=new T.Mesh(merge(parts,false),material);result.castShadow=material===paint;result.receiveShadow=true;parent.add(result);return result;
 }
 return {add,box,rod,surface,panel,mesh};
}
export function vintage(){
 let leafTemplate,wheelTemplate;
 const root=new T.Group(),shell=batch(),windows=batch(),lights=[],leaves=[],wheels=[];
 root.name='city-tram';
 const {box,rod,surface,panel}=shell;
 // Semi-elliptical cab ends; taper the windscreen back below the roof.
 function end(s,y,w,d){
  return Array.from({length:21},(_,i)=>{
   const a=pi*i/20;return [-s*w*Math.cos(a),y,s*(4.94+d*Math.sin(a))];
  });
 }
 function belt(c,...profile){
  for(const s of signs){
   surface(c,profile.map(([y,w,d])=>end(s,y,w,d)));
   surface(c,profile.map(([y,w])=>[[s*w,y,-4.94*s],[s*w,y,4.94*s]]));
  }
 }
 box(iron,0,.53,0,2.31,.15,9.88);
 box('#997859',0,.632,0,2.34,.06,9.88);
 box(cream,0,2.89,0,2.34,.1,9.88);
 for(const s of signs){
  for(const [y,d] of [[2.872,.55],[.659,.725]]){
   const g=new T.CylinderGeometry(1,1,.035,36);g.scale(1.177,1,d);shell.add(g,y>1?ivory:bronze,0,y,s*4.94)
  }
  const cap=(c,...rows)=>surface(c,rows.map(([y,w,d])=>end(s,y,w,d)));
  cap(green,[.29,.99,.55],[.45,1.16,.68],[.75,1.2,.77]);
  cap(cream,[.75,1.2,.77],[1.68,1.2,.77]);
  cap(stripe,[.755,1.208,.783],[.807,1.208,.783]);
  cap(pine,[.57,1.211,.80],[.69,1.232,.83],[.72,1.218,.80]);
  cap(ivory,[1.635,1.216,.79],[1.705,1.216,.79]);
  windows.surface('#ffffff',[end(s,1.7,1.19,.765),end(s,2.81,1.18,.55)]);
  for(const j of [0,5,15,20]){
   const a=end(s,1.69,1.195,.77)[j],b=end(s,2.82,1.19,.56)[j];
   rod(rubber,a,b,.037);rod(cream,[a[0],a[1],a[2]+s*.024],[b[0],b[1],b[2]+s*.023],.026);
  }
  for(const k of signs){
   rod(rubber,[0,1.71,s*5.731],[k*.47,2.05,s*5.617],.013);
   rod(iron,[k*.43,1.84,s*5.65],[k*.47,2.37,s*5.552],.017);
   rod(iron,[k*.77,1.04,s*5.54],[k*.77,1.28,s*5.54],.078);
   rod('#bd241a',[k*.77,1.04,s*5.59],[k*.77,1.28,s*5.59],.056);
  }
  const disc=(c,r,z,len)=>rod(c,[0,1.21,s*z],[0,1.21,s*(z+len)],r,24);
  disc(iron,.217,5.68,.077);disc(brass,.192,5.75,.041);
  const bulb=new T.Mesh(new T.CylinderGeometry(.149,.149,.04,24).rotateX(pi/2),lamp);
  bulb.position.set(0,1.21,s*5.80);root.add(bulb);lights.push({s,bulb});
  box(iron,0,.382,s*5.76,.145,.136,.61);box(iron,0,.385,s*6.04,.48,.14,.1);
  for(const y of [.205,.42])box(iron,0,y,s*5.94,1.37,.04,.045);
  for(const k of signs)box(iron,k*.66,.31,s*5.94,.04,.26,.045);
 }
 belt(ivory,[2.79,1.21,.58],[2.855,1.22,.595]);
 belt(green,[2.85,1.21,.59],[2.96,1.182,.56],[3.067,1.095,.51],[3.144,.94,.38],[3.19,.685,.25],[3.2,.01,.012]);
 box(green,0,3.176,0,1.35,.041,9.92);
 for(const s of signs){
  for(const k of signs){
   const z=k*2.115;
   box(cream,s*1.165,1.225,z,.092,.96,3.09);
   box(stripe,s*1.218,.781,z,.02,.055,3.09);
   box(green,s*1.162,.711,z,.095,.09,3.09);
   panel(green,s*1.19,.46,k*1.332,1.55,.584,.115);
   panel(pine,s*1.201,.45,k*1.32,1.26,.37,.08);
   panel(green,s*1.213,.45,k*1.32,1.22,.338,.076);
   box(ivory,s*1.21,1.674,z,.04,.056,3.09);
   box(cream,s*1.181,2.755,z,.057,.13,3.09);
   for(const center of [k*1.355,k*2.875]){
    windows.box('#ffffff',s*1.174,2.213,center,.009,1.06,1.46);
    for(const j of signs){
     box(rubber,s*1.198,2.22,center+j*.719,.053,1.067,.049);
     box(iron,s*1.2,2.22+j*.515,center,.043,.04,1.44);
    }
    box(bronze,s*1.207,2.221,center,.038,1.02,.036);
    box(brass,s*1.207,2.441,center,.037,.026,1.44);
    box(cream,s*1.187,2.215,center+k*.76,.08,1.13,.064);
   }
   for(const f of [.94,1.73,2.53,3.29]){
    box(leather,s*.787,.961,k*f,.595,.11,.44);
    box(leather,s*.787,1.256,k*(f+.2),.595,.58,.098);
    box(iron,s*.787,.801,k*f,.083,.32,.11);
    box(brass,s*.787,1.562,k*(f+.2),.59,.036,.045);
   }
   box(iron,s*.92,2.78,z,.032,.036,3.06);
   box(cream,s*1.173,1.697,k*4.854,.08,2.21,.173);
   box(green,s*1.142,.572,k*4.856,.14,.34,.181);
   box(stripe,s*1.219,.78,k*4.861,.014,.052,.165);
  }
  for(const z of doors){
   box(iron,s*1.093,.33,z,.285,.062,1.16);
   box(iron,s*1.01,.485,z,.186,.058,1.16);
   for(const k of signs){
    box(cream,s*1.18,1.56,z+k*.585,.072,2.46,.075);
    rod(brass,[s*.978,.65,z+k*.62],[s*.978,2.87,z+k*.62],.021);
    leaves.push({s,z,k});
    if(s<0||leaves.length>7)continue;
    const b=batch();
    b.box(cream,0,1.55,0,.047,2.42,.542);
    for(const i of signs){
     b.box(rubber,s*.027,1.55,i*.264,.017,2.41,.017);
     for(const [y,h] of [[2.208,1.015],[1.173,.87]]){
      b.panel(rubber,s*.035,y,i*.133,.206,h,.088);
      b.panel('#425054',s*.049,y,i*.133,.165,h-.054,.074);
     }
    }
    leafTemplate=b.mesh(root);
   }
  }
 }
 for(const z of [-4.06,-.59,4.05]){
  const length=z===-.59?2.05:.92;
  box('#d6cfb9',0,3.246,z,1.035,.145,length);
  box(ivory,0,3.323,z,1.001,.037,length-.05);
  for(const s of signs)for(let j=-2;j<=2;j++)box(iron,s*.521,3.25,z+j*.116,.012,.057,.079);
 }
 // Twin hinged diamond pantograph at the contact wire, 5.12 m above paving.
 for(const s of signs){
  for(const k of signs){
   rod(ivory,[s*.43,3.16,2.23+k*.425],[s*.43,3.39,2.23+k*.425],.079);
   rod(bronze,[s*.395,3.405,2.23+k*.09],[s*.395,4.18,2.23+k*1.075],.035);
   rod(bronze,[s*.395,4.18,2.23+k*1.075],[s*.395,4.92,2.23+k*.13],.029);
   rod(iron,[-.447,4.18,2.23+k*1.075],[.447,4.18,2.23+k*1.075],.04);
  }
  box(iron,s*.42,3.414,2.23,.095,.1,1.09);
  box(bronze,s*.721,4.974,2.23,.14,.042,.32);
  rod(bronze,[s*.759,5,2.23],[s*.981,4.91,2.23],.025);
 }
 box(iron,0,4.994,2.23,1.56,.036,.2);
 for(const k of signs){
  box(iron,0,.395,k*3.03,1.62,.25,1.93);
  for(const s of signs){
   box(iron,s*.927,.325,k*3.03,.126,.195,.62);
   box(steel,s*.995,.392,k*3.03,.04,.052,.69);
   for(const j of signs){
    const z=k*3.03+j*.214;
    rod(steel,[s*.992,.192,z],[s*.992,.45,z],.056);
    for(let i=0;i<4;i++)rod(iron,[s*.992,.233+i*.042,z],[s*.992,.253+i*.042,z],.073);
   }
  }
  for(const s of signs){
   box(steel,s*.881,.36,k*3.03,.15,.136,.95);
   for(const j of signs){
    const z=k*3.03+j*.593;
    wheels.push({s,z});
    if(s<0||wheelTemplate)continue;
    const w=batch();
    const disc=(c,x1,x2,r)=>w.rod(c,[x1*s,0,0],[x2*s,0,0],r,20);
    disc(rubber,-.081,.084,.32);disc(steel,.084,.109,.268);disc(iron,.109,.126,.221);disc(bronze,.126,.15,.109);
    w.box(steel,s*.152,.053,0,.018,.097,.036);
    wheelTemplate=w.mesh(root);
   }
  }
 }
 shell.mesh(root);windows.mesh(root,glass);
 const inst= (base,count)=>{
  root.remove(base);
  const instances=new Instances(base.geometry,paint,count);
  instances.castShadow=instances.receiveShadow=true;
  instances.frustumCulled=false;root.add(instances);return instances;
 };
 const leafMesh=inst(leafTemplate,12),wheelMesh=inst(wheelTemplate,8),temp=new T.Group();
 let triangles=0;root.traverse(o=>{if(o.geometry)triangles+=(o.geometry.index||o.geometry.attributes.position).count/3});
 function updateDoors(t){let i=0;for(const {s,z,k} of leaves){
  const f=Math.max(0,Math.min(1,t));
  temp.rotation.set(0,s<0?pi:0,0);temp.position.set(s*(1.222+.06*Math.sin(pi*f)),0,z+k*(.273+.26*f));temp.scale.set(1,1,1-.91*f);temp.updateMatrix();leafMesh.setMatrixAt(i++,temp.matrix);
 }leafMesh.instanceMatrix.needsUpdate=true;}
 function updateWheels(distance,direction=1){
  let i=0;for(const {s,z} of wheels){
   temp.position.set(s*.76,.32,z);temp.scale.setScalar(1);temp.rotation.set(distance/.32,s<0?pi:0,0,'XYZ');temp.updateMatrix();wheelMesh.setMatrixAt(i++,temp.matrix);
  }wheelMesh.instanceMatrix.needsUpdate=true;
  for(const l of lights)l.bulb.visible=l.s===direction;
 }
 updateDoors(0);updateWheels(0);
 return {root,triangles,updateDoors,updateWheels};
}
