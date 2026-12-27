import {collision,make,attach,mark,glass,stripe,terra,burnt,trim,ink,cap,stone,rail,chalk,cream} from './literary-common.js';
import {poets,terrace} from './poets.js';
import {statue,protect} from './bulgakov.js';
const ivory='#ffebde',creamBrick='#c06143';
function upper(f,n,x0,step,width,side){
 const w=f.w,holes=[],h=side?2.708:2.501;
 for(let i=0;i<n;i++){
  const x=x0+i*step,y=6.602,top=y+h;
  glass(f,holes,x,y,width,h,ivory,false,0,.718,1,ivory);
  for(const d of [-1,1]){
   const u=x+d*(width/2+.18);
   f.b(u,y-.03,.172,h+.246,ivory,.222,.218);
   f.b(u+d*.072,top-.639,.131,.849,cream,.229,.278);
   f.b(u,y,.248,.197,chalk,.234,.273);
   f.b(x+d*width*.327,top+.221,.143,.402,ivory,.239,.176)
  }
  for(const [dy,sw,t,c,depth] of [[.126,.651,.121,chalk,.282],[.261,.326,.298,trim,.143],[.504,.44,.121,chalk,.212],[.685,.59,.109,cream,.257],[.791,.807,.099,ivory,.337],[.888,.862,.037,cap,.373]])f.b(x,top+dy,width+sw,t,c,.206,depth);
  for(let j=0;j<13;j++)f.b(x+(width+.436)*(j-6)/13,top+.601,.072,.118,chalk,.284,.168);
  f.b(x,y-.176,width+.603,.153,ivory,.205,.317);
  f.brick(x,5.801,width+.392,.184,burnt);
  f.brick(x,6.314,width+.368,.105,burnt);
  for(const d of [-1,1])f.brick(x+d*(width*.5+.109),5.881,.188,.512,terra)
 }
 f.wall(-.031,w+.029,5.493,11.233,terra,holes);
 for(const [y,h,c,d] of [[5.47,.182,burnt,.246],[5.665,.079,creamBrick,.281],[6.291,.113,burnt,.201],[10.405,.122,burnt,.261],[10.562,.151,ivory,.362],[10.737,.121,creamBrick,.253],[11.112,.157,cap,.338]])stripe(f,-.039,w+.05,y,h,c,d);
 for(const u of [.259,w-.259]){
  f.brick(u,5.663,.544,4.822,burnt,.175,.193);
  f.brick(u,5.777,.346,4.575,terra,.299,.113)
 }
}
function front(f){
 const step=(f.w-1.228)/8,holes=[];
 for(let i=0;i<8;i++){
  const x=.614+step*(i+.5),door=i===2||i===5;
  glass(f,holes,x,door?.41:1.168,1.832,door?3.867:3.109,ivory,door,0,door?.799:0,door?1:0,ivory);
  if(!door){
   f.base(x-step/2,x+step/2,.346,'#bc9c85');
   f.b(x,.996,2.095,.148,ivory,.207,.239)
  }
 }
 f.wall(0,f.w,0,5.51,creamBrick,holes);
 for(let i=0;i<=8;i++){
  const u=.614+step*i;
  for(let j=0;j<11;j++)f.brick(u,.381+j*.364,.434,.275,j%2?terra:'#c76e4d',.203,.19);
  f.b(u,.018,.576,.311,'#c89e84',.208,.156)
 }
 for(const v of [4.447,5.436])stripe(f,0,f.w,v,.101,burnt,.213);
 const x=f.w/2;
 f.drain(x,11.158,'#5d403a');
 mark(f,3,4.682,4.974,7.047,.357,chalk,.803);
 f.b(x,4.628,3.588,.702,'#8e412e',.212,.394);
 mark(f,5,x,4.971,3.346,.618,'#7c3a36');
 mark(f,6,18.384,4.997,7.792,.444,'#fff9ee',1.084);
 // Double-sided projecting pawnshop blade by the corner.
 const tab=make(f.T,[[0,0],[1,0]],'pawn-blade',f.materials,false);
 tab.b(0,-.496,1.096,.992,cap,-.073,.146);
 for(const y of [-.358,.358])f.b(f.w-.26,4.912+y,.114,.068,rail,.212,1.313);
 for(const d of [1,-1]){
  const a=make(f.T,[[0,0],[1,0]],'pawn-logo',f.materials,false);
  mark(a,4,0,0,1.032,.084,chalk);
  const object=a.finish();object.position.set(0,0,0);object.rotation.y=d===1?0:Math.PI;tab.root.add(object)
 }
 const blade=tab.finish();blade.position.set(f.w-.26,4.921,1.014);blade.rotation.y=Math.PI/2;f.root.add(blade);
 upper(f,8,.614+step/2,step,1.325,false)
}
const roofing=new Map();
function shell(f,g,h){
 // Roof planes and back walls follow the separate footprints of Mira 43 and Mayakovskogo 20.
 const roof=(points,y,tint)=>{
  const s=new f.T.Shape();
  points.forEach(([x,z],i)=>{if(!i)s.moveTo(x,-z);else s.lineTo(x,-z)});s.closePath();
  if(!roofing.has(tint))roofing.set(tint,new f.T.MeshStandardMaterial({color:tint,roughness:.86}));
  const mesh=new f.T.Mesh(new f.T.ExtrudeGeometry(s,{depth:.125,bevelEnabled:false}).rotateX(-Math.PI/2),roofing.get(tint));
  mesh.position.y=y;mesh.castShadow=true;mesh.receiveShadow=true;f.root.updateMatrixWorld(true);mesh.applyMatrix4(f.root.matrixWorld.clone().invert());f.root.add(mesh)
 };
 const a=[-124.373,-915.643],b=[-135.041,-914.099],c=[-162.84,-908.845],d=[-161.308,-900.824],e=[-133.517,-906.078],k=[-131.138,-891.125],m=[-120.054,-893.136];
 roof([m,a,b,e,k],11.124,'#743d42');roof([b,c,d,e],7.895,'#655e5b');
 for(const [l,r,H,tint] of [[c,d,7.983,'#285579'],[d,e,7.983,'#335c77'],[e,k,11.22,burnt],[k,m,11.22,burnt],[b,e,11.22,burnt]]){
  const u=make(f.T,[l,r],'back43',f.materials,f.small);
  u.b(u.w*.5,0,u.w+.046,H,tint,-.134,.169);
  u.b(u.w*.5,H-.141,u.w+.112,.156,cap,-.192,.299);
  if(l===d||l===e)for(let i=1;i<u.w/3;i++)for(let y of [1.357,5.192])u.b(i*3,y,1.343,1.822,ink,.028,.083,0,'glass');
  attach(f,u)
 }
}
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small),g=make(T,L.sides[0],'continental',m,small),h=make(T,L.sides[1],'poets',m,small);
 f.b(-.075,.02,.218,6.82,terra,-.38,.615); f.b(-.075,.02,.22,.52,"#8c7665",.233,.083);
 if(small){
  f.distant(0,f.w,s.h,terra,8);g.distant(0,g.w,s.h,terra,4);
  h.b(h.w/2,0,h.w,7.979,'#265585',0,.22)
 }else{
  front(f);upper(g,4,2.118,(g.w-3.601)/3,1.347,true);terrace(g);poets(h);
  const b=statue(T);f.root.updateMatrixWorld(true);b.applyMatrix4(f.root.matrixWorld.clone().invert());f.root.add(b)
 }
 shell(f,g,h);attach(f,g);attach(f,h);return f.finish()
}
export function addPhysics(world,shape,s){
 protect(world,shape,s);
 const [bar,cafe]=s.wrappedEdges;
 collision(world,shape,bar,4.66,.934,6.889,1.695);
 collision(world,shape,cafe,9.646,.78,7.45,1.37);
 collision(world,shape,cafe,13.43,1.47,1.086,.979);
 collision(world,shape,cafe,2,1.031,2.966,1.869)
}
