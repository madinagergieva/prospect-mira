import {exposedPaving} from './environment/weather.js';
import {House} from './parade.js';
import {three as T} from './three.js';
import {createMaterials} from './materials.js';
import {figure} from './theatre-bronze.js';
import art from './theatre-art.js';
const ox=-97.85,oz=-618.7,axis=[[ox,oz],[ox,oz-1]];
const firs=[[10.86,-10.02,9.83],[15.25,-4.16,11.39],[14.92,-16.6,9.77]];
const raised=[[14.24,11.23,.193],[13.49,10.47,.337],[12.72,9.71,.481]];
const random=i=>{const n=Math.sin(i*1731.36+215.11)*2547.21;return n-Math.floor(n)};
const make=(m,key)=>new House(T,axis,key,m,false,art);
function monument(m){
 const f=new House(T,[[0,0],[1,0]],'lenin',m,false,art),rock='#483b37',band='#635148',rim='#352b2b';
 const disk=(y,h,b,t,c)=>f.add(new T.CylinderGeometry(t,b,h,56).translate(0,y+h/2,0),c);
 f.b(0,.479,2.895,.143,rim,-1.448,2.896,.008);
 f.add(new T.CylinderGeometry(1.736,2.045,.527,4).rotateY(Math.PI/4).translate(0,.878,0),rock);
 f.b(0,1.14,2.462,.088,band,-1.23,2.46,.011);
 const steps=[[1.229,.131,1.18,1.156,rock],[1.36,.101,1.17,1.112,band],[1.461,.092,1.081,1.06,rim],[1.553,.147,1.112,1.052,band],[1.7,.175,1.006,.959,rock],[1.875,.068,1.05,1.01,band],[1.943,.067,1.006,.967,rim],[2.01,3.08,.965,.913,rock],[5.09,.079,.93,.96,band],[5.169,.104,.966,1.012,rim],[5.273,.081,1.061,1.072,band],[5.354,.081,1.057,1.104,rim],[5.435,.121,1.124,1.116,band],[5.556,.101,1.063,1.01,rock],[5.657,.151,.91,.868,rock],[5.808,.084,.825,.83,rim]];
 for(const a of steps)disk(...a);
 const radius=y=>.965-(y-2.01)*.052/3.08;
 for(const y of [2.989,3.898,4.682])disk(y,.023,radius(y)+.009,radius(y)+.009,'#786558');
 f.text('dedication',0,4.281,1.067,.397,'#f3bd73',.006,.014,0,0,'sign');
 // Curve the raised metal letters around the granite shaft, including their normals.
 const b=f.batches.get('sign');
 for(let j=0;j<b.position.length;j+=3){
  const a=b.position[j]/.928,r=radius(b.position[j+1])+b.position[j+2],u=Math.sin(a),v=Math.cos(a);
  b.position[j]=r*u;b.position[j+2]=r*v;
  const x=b.normal[j],z=b.normal[j+2];b.normal[j]=v*x+u*z;b.normal[j+2]=v*z-u*x
 }
 const statue=figure(T);statue.position.y=5.885;f.root.add(statue);
 for(let i=0;i<32;i++)flower(f,random(i)*.59-.295,1.491+random(137+i)*.213,.52,.121+random(19+i)*.186,'#b60e21',i);
 const o=f.finish();o.position.set(0,0,0);o.name='square-monument';return o
}
function flower(f,x,z,y,h,col,i){
 const geo=new T.CylinderGeometry(.022,.038,h,5).translate(x,y+h*.5,z);
 f.add(geo,i%2?'#425717':'#768631');
 const blossom=new T.CylinderGeometry(.058,.039,.068,6).rotateZ((random(i)-.5)*1.52).translate(x,y+h,z);
 f.add(blossom,col)
}
function beds(f){
 const dirt='#594436',foliage='#47562b',colors=['#df4934','#ffd35a','#db2821','#ffe6a6','#e28a24'];
 function run(x,z,w,d,seed){
  f.b(x,.062,w,.118,dirt,z-d/2,d);
  f.b(x,.171,w-.042,.054,foliage,z-d/2+.021,d-.042);
  const n=Math.floor(w*d*52);
  for(let i=0;i<n;i++){
   const j=i+seed;
   flower(f,x+(random(j)-.5)*(w-.097),z+(random(j*9+2)-.5)*(d-.087),.192,.057+random(j*3)*.144,colors[Math.floor(random(j*13)*colors.length)],j)
  }
 }
 for(const s of [-1,1]){
  run(7.37*s,0,.487,11.25,200+53*s);run(5.68*s,5.849,3.873,.461,950+97*s)
 }
}
function fir(f,x,z,h,seed){
 const cone=(y,height,rt,rb,n)=>new T.CylinderGeometry(rt,rb,height,n).translate(0,y,0);
 f.add(cone(h*.47,h*.935,.051,.164,9).translate(x,0,z),'#664432');
 const colors=['#1f4243','#325c55','#3c635b','#275053','#426959'];
 for(let j=0;j<16;j++){
  const q=j/16,r=(1-q)**.85*h*.204,py=1.261+(h-1.45)*q;
  f.add(cone(py+.27,.91,.018,r*.705,9).translate(x,0,z),colors[j%4]);
  for(let i=0;i<10;i++){
   const t=seed+10*j+i,l=r*(.78+.345*random(t)),a=i*.62832+j*1.116+seed,drop=.13+.36*(1-q);
   const b=new T.CylinderGeometry(.013,l*.238+.054,l*1.12,6).scale(1,1,.643).rotateZ(-Math.PI/2-drop).translate(l*.529,.068,0).rotateY(a);
   f.add(b.translate(x,py+random(t+12)*.212,z),colors[Math.floor(5*random(t*3))]);
   const tip=new T.CylinderGeometry(.004,l*.118,.494*l,5).rotateZ(-1.33).translate(l*.889,.062-Math.sin(drop)*l*.429,0).rotateY(a);
   f.add(tip.translate(x,py,z),colors[(i+2*j)%5])
  }
 }
}
function bench(f,x,z){
 const pine='#905438',metal='#302c2b';
 for(let j=0;j<5;j++){
  f.b(x,.49,2.41,.061,j%2?'#ad7140':pine,z-.29+j*.114,.099,.007);
  f.b(x,.58+j*.107,2.41,.086,j%2?pine:'#a7673c',z-.302-j*.021,.062,.006)
 }
 for(const u of [x-.956,x+.956]){
  for(const s of [-1,1])f.bar([u,.071,z+.31*s],[u,.46,z+.191*s],.069,metal,7);
  f.bar([u,.451,z-.312],[u,.451,z+.301],.078,metal,8);
  f.bar([u,.397,z-.315],[u,1.121,z-.412],.064,metal,7);
  f.bar([u,.512,z+.178],[u,.702,z+.185],.052,metal,7);
  f.bar([u,.702,z+.185],[u,.726,z-.301],.052,metal,7)
 }
}
function surface(f,w,d,y,map,offset=0){
 const g=new T.PlaneGeometry(w,d).rotateX(-Math.PI/2).translate(0,y,offset),p=g.attributes.position;
 for(let i=0;i<p.count;i++)g.attributes.uv.setXY(i,(ox+.024+p.getZ(i))/8,(oz-p.getX(i))/8);
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({map,roughness:.96,color:offset?'#fff6ed':'#d2c6be'}));
 exposedPaving(mesh.material);mesh.receiveShadow=true;f.root.add(mesh)
}
export function square(map){
 const m=createMaterials(T),f=make(m,'lenin-square');
 surface(f,32,54,.077,map,-10.33);
 for(const [w,d,y] of raised){
  f.b(0,.072,w,y-.075,'#786962',-d/2,d);
  f.b(0,y-.04,w+.025,.035,'#ab9281',-d/2-.0125,d+.025);
  surface(f,w,d,y,map)
 }
 beds(f);
 for(const s of [-1,1]){
  for(const [i,[x,z,h]] of firs.entries())fir(f,x*s,z,h+(s===1?.349:0),71*i+s);
  bench(f,11.86*s,-5.561);
  f.b(11.964*s,.075,5.112,.924,'#46552a',-8.312,1.303);
  for(let i=0;i<88;i++){
   const l=random(i)*4.951-2.475;
   f.add(new T.CylinderGeometry(.138,.29,.324,6).rotateZ((random(i*7)-.5)*.77).translate(11.964*s+l,.947+random(93+i)*.081,-8.309+random(7+i)*1.29),i%2?'#587333':'#597029')
  }
 }
 const group=f.finish();group.name='lenin-square';group.add(monument(m));return group
}
export function addSquarePhysics(world,shape){
 const put=(x,y,z,w,h,d)=>world.createCollider(shape.cuboid(w/2,h/2,d/2).setTranslation(ox+z+.024,y,oz-x));
 for(const [w,d,y] of raised)put(0,y/2,0,w,y,d);
 put(0,2.99,0,2.85,5.02,2.85);
 for(const sign of [-1,1]){
  for(const [x,z] of firs)put(sign*x,1.44,z,.37,2.88,.37);
  put(sign*11.86,.581,-5.561,2.392,1.016,.761);
  put(sign*11.964,.535,-7.661,5.112,.946,1.303)
 }
}
