import {make,collision,clay,sun,rust,shade,slate,oak,silver,ivory,sign,shell,bands,base,pier,diamond,lintel,pediment} from './hall-common.js';
import {attach} from './parade.js';
import {frame} from './pilot.js';
const R=5.2,pi=Math.PI,lead='#b4afab',rail='#332d2c',navy='#34343c';
function balcony(f,x,w,solid){
 const y=5.379;
 f.b(x,y-.251,w+.21,.261,solid?lead:'#c7ac90',.182,1.159);
 f.b(x,y-.073,w+.257,.084,ivory,.194,1.188);
 if(solid){
  for(const d of [-1,1])f.b(x+d*(w/2-.039),y,.087,.936,lead,.207,1.058);
  f.b(x,y,w,.942,'#dcd3c7',1.188,.141);
  f.b(x,y+.094,w-.178,.737,'#887f79',1.326,.024);
  f.b(x,y+.139,w-.273,.663,'#b4b1b1',1.35,.037);
  f.b(x,y+.946,w+.076,.069,silver,1.17,.217)
 }else{
  for(const h of [0,.83,1.052]){
   f.b(x,y+h,w,.048,rail,1.229,.053);
   for(const d of [-1,1])f.b(x+d*w/2,y+h,.044,.048,rail,.231,1.056)
  }
  const n=2*Math.ceil(w*2.35);
  for(let i=0;i<=n;i++)if(i!==n/2)f.b(x+w*(i/n-.5),y,i===0||i===n?.052:.028,1.079,rail,1.229,.034);
  for(const d of [-1,1])for(let i=1;i<5;i++)f.b(x+d*w/2,y,.032,1.075,rail,.221+i*.203,.044);
  f.loop(x,y+.465,.153,.391,.03,rail,1.24,.037)
 }
}
function bow(f,x,w){
 f.arch(x,9.066,w,.543,.124,shade,.227,.232);
 f.arch(x,9.107,w+.03,.641,.162,clay,.226,.286);
 f.arch(x,9.124,w+.26,.791,.051,sun,.282,.289);
 f.b(x,9.043,w+.15,.113,sun,.23,.265);
 f.disc(x,9.385,.219,.216,rust,.416,.095);
 f.loop(x,9.385,.198,.203,.044,sun,.483,.077);
 f.disc(x,9.385,.093,.092,clay,.496,.073)
}
function top(f,h,x,w,wood=false,door=false){
 const y=door?5.358:5.969;
 h.push(f.opening(x,y,w,8.489-y,0,{trim:false,sash:wood?oak:ivory,split:door?.775:.716,bars:1}));
 for(const d of [-1,1]){
  f.brick(x+d*(w*.5+.086),y,.144,8.493-y,wood?sun:clay,.203,.124);
  f.b(x+d*(w*.5+.086),8.213,.171,.282,sun,.22,.175)
 }
 f.b(x,y-.091,w+.187,.095,wood?rust:ivory,.108,.269);
 lintel(f,x,8.495,w);
}
function low(f,h,x,w,door=0,narrow=false){
 const y=door?.181:.737;
 h.push(f.opening(x,y,w,3.789-y,0,{trim:false,sash:door===2?oak:door?'#bea99b':'#dfcaba',split:door?.771:narrow?.744:0,bars:0}));
 f.brick(x,3.814,w+.112,.42,clay,.209,.131);
 for(let i=-1;i<=1;i++)f.b(x+i*w*.397,3.833,.068,.361,rust,.332,.036);
 f.b(x,3.756,w+.131,.081,shade,.201,.172);
 f.profile([[x-.084,3.845],[x+.084,3.845],[x+.163,4.183],[x-.163,4.183]],.332,.083,sun);
 if(door){
  f.b(x,.176,w+.414,.062,'#967c6f',.048,.512);
  f.b(x,.042,w+.443,.139,stoneColor,.058,.547);
  const c=door===2?'#663627':'#a8a5a9';
  f.b(x,y,w-.071,2.781,c,.051,.101);
  if(door===2){
   f.b(x,y+.233,w-.273,2.344,slate,.142,.019,0,'glass');
   f.add(new f.T.BoxGeometry(w+.529,.083,1.134).rotateX(.405).translate(x,4.031,.699),navy);
   f.b(x,3.687,w+.522,.16,navy,1.164,.082);
   for(const d of [-1,1])f.bar([x+d*w*.544,3.369,.221],[x+d*w*.544,3.728,1.18],.043,rail)
  }else{
   f.b(x,y,.031,2.779,'#6e6058',.149,.033);
   f.b(x,2.949,w-.02,.088,'#cabeb1',.111,.079)
  }
 }else f.b(x,.691,w+.051,.079,ivory,.136,.181)
}
const stoneColor='#756255';
function face(f,w,side=false){
 const holes=[],upper=[],span=side?3:5;
 const edges=side?[.325,w*.665,w*.814,w-.287]:[.412,5.336,11.081,16.284,21.912,w-.24];
 if(f.small){f.distant(0,w,11.001,clay,side?6:12,sun,ivory);return}
 const cut=[];
 for(let i=0;i<span;i++){
  const a=edges[i],b=edges[i+1],x=(a+b)/2,v=b-a;
  const triple=side?i===0:i%2===1,wood=side?i===2:i===4;
  const count=side?(i===0?4:1):triple?3:2;
  const gap=(v-.71)/count;
  for(let j=0;j<count;j++){
   const u=x+gap*(j-(count-1)/2);
   top(f,upper,u,Math.min(1.524,gap*.777),wood,(triple&&!side&&j===1)||(wood&&side));
   if(j&&side&&i===0)pier(f,u-gap/2,.247,5.732,8.924)
  }
  if(triple)bow(f,x,side?4.7:3.734);
  if(side?wood:triple)balcony(f,x,side?2.185:v-.982,side||i===3);
  const n=side?(i?1:3):3,width=v-.854,gap0=side?.53:.24;
  let p=a+.427;
  for(let j=0;j<n;j++){
   const size=n===1?v-1.024:side?(width-gap0*2)/3:(width-2*gap0)*(j===1?.218:.391);
   const u=n===1?x:p+size/2,door=side?wood?2:0:i===1&&j===2?1:0;
   low(f,holes,u,size,door,j===1&&!side);
   if(door)cut.push([u-size/2,u+size/2]);
   if(!side&&triple&&j===1)pediment(f,u,3.813,2.146);
   p+=size+gap0
  }
  const n0=Math.ceil(v/1.056);
  for(let j=0;j<n0;j++){
   const u=a+v*(j+.5)/n0;
   for(const y of [4.85,5.725,9.837]){
    if(y===4.85&&side&&i===0||y>9&&triple&&Math.abs(u-x)<2.06)continue;
    if(j%2===0)diamond(f,u,y,y>9?.181:.131,y<5?.206:.227);
    else f.brick(u,y-.068,v/n0*.61,.138,rust,.213,.061)
   }
  }
 }
 for(const u of edges){
  pier(f,u,.573);
  for(const y of [4.828,5.925,7.468,9.836]){
   f.b(u,y-.163,.349,.34,rust,.416,.06);
   diamond(f,u,y,.148,.468)
  }
  for(const y of [4.165,8.666,10.205])f.b(u,y,.62,.066,sun,.399,.083)
 }
 let l=0;
 for(const [a,b] of cut){base(f,l,a);l=b}base(f,l,w);
 f.wall(0,w,.006,5.281,clay,holes);
 f.wall(0,w,5.281,10.996,clay,upper);
 bands(f,0,w);
 if(side)f.drain(w*.665,11.184,silver)
}
function turret(f,m){
 const T=f.T,cx=f.w-R,cz=-R,point=(r,a)=>[cx+r*Math.sin(a),cz+r*Math.cos(a)];
 // Build the drum in radial bays. Baked transforms keep ornament and masonry in shared batches.
 function tangent(a,r,fn){
  const g=make(T,[[0,0],[1,0]],'bay',m,f.small),[x,z]=point(r,a),c=Math.cos(a),s=Math.sin(a);
  fn(g);
  for(const [kind,batch] of g.batches){
   if(!f.batches.has(kind))f.batches.set(kind,{position:[],normal:[],color:[]});
   const target=f.batches.get(kind);
   if(batch.room)(target.room??=[]).push(...batch.room);
   for(let i=0;i<batch.position.length;i+=3){
    for(const k of ['position','normal']){
     const p=batch[k],b=k==='position';
     target[k].push((b?x:0)+p[i]*c+p[i+2]*s,p[i+1],(b?z:0)-p[i]*s+p[i+2]*c)
    }
    target.color.push(batch.color[i],batch.color[i+1],batch.color[i+2])
   }
  }
  for(const child of [...g.root.children]){
   const {x:u,z:v}=child.position;child.position.set(x+u*c+v*s,child.position.y,z-u*s+v*c);child.rotation.y=a;f.root.add(child)
  }
 }
 const drum=(y,h,r,t,c)=>f.add(new T.CylinderGeometry(t,r,h,48).translate(cx,y+h/2,cz),c);
 function belt(y,h,r,t,c){
  f.add(new T.CylinderGeometry(t,r,h,32,1,false,0,pi/2).translate(cx,y+h/2,cz),c)
 }
 drum(.005,10.988,R-.243,R-.243,rust);
 belt(0,.71,R+.281,R+.281,stoneColor);
 const r=R+.031;
 for(let i=0;i<4;i++){
  const a=(i+.5)*pi/8,w=2*r*Math.tan(pi/16);
  tangent(a,r,g=>{
   const holes=[];
   if(!f.small)top(g,holes,0,1.456,true,true);
   g.wall(-w/2-.011,w/2+.011,.694,10.998,clay,holes);
   if(!f.small){
    g.brick(-w/2,5.295,.322,5.134,clay,.201,.191);
    for(const y of [5.381,8.164,8.549,9.285,10.209])g.b(-w/2,y,.417,.212,sun,.33,.111);
    g.brick(0,9.588,1.621,.503,rust,.211,.079);
    g.brick(0,9.642,1.502,.378,clay,.272,.058);diamond(g,0,9.839,.14,.326)
   }
  })
 }
 for(const [y,h,off,c] of [[4.635,.171,.387,rust],[4.806,.108,.471,sun],[5.043,.266,1.32,'#d7c3af'],[5.287,.081,1.39,ivory],[8.93,.137,.51,sun],[9.304,.106,.47,rust],[9.41,.131,.53,sun],[10.207,.11,.44,rust],[10.43,.123,.493,sun],[10.55,.21,.587,clay],[10.76,.141,.682,sun],[10.901,.134,.72,slate]])belt(y,h,R+off,R+off,c);
 const path=(a,y,v)=>{const [x,z]=point(v,a);return [x,y,z]};
 for(let i=0;i<=40;i++){
  const a=i*pi/80,b=(i+1)*pi/80;
  if(i<40)for(const y of [5.413,6.295,6.501])f.bar(path(a,y,R+1.252),path(b,y,R+1.252),.05,silver);
  if(i!==20)f.bar(path(a,5.364,R+1.252),path(a,6.524,R+1.252),i%10?.032:.063,silver,6)
 }
 for(const a of [0,pi/2]){
  for(const y of [5.413,6.501])f.bar(path(a,y,R+.251),path(a,y,R+1.27),.049,silver);
  for(let i=0;i<5;i++)f.bar(path(a,5.364,R+.27+i*.188),path(a,6.508,R+.27+i*.188),.039,silver)
 }
 tangent(pi/4,R+1.243,g=>g.loop(0,5.931,.188,.447,.038,ivory,.012,.043));
 // Recessed lantern, two brick courses and shallow metal dome.
 drum(10.98,1.314,4.626,4.626,rust);
 
 drum(12.088,.118,5.087,5.122,shade);
 drum(12.206,.095,5.141,5.067,sun);
 drum(12.301,.084,5.099,5.183,slate);
 drum(12.385,1.431,4.546,4.546,rust);
 drum(13.811,.136,4.977,5.062,shade);
 drum(13.941,.095,5.071,5.103,slate);
 drum(14.035,.311,5.102,3.531,'#45404a');drum(14.345,.209,3.534,.192,'#55525c');
 for(let i=0;i<12;i++){
  const a=(i+.5)*pi/6,w=2*4.691*Math.tan(pi/12);
  tangent(a,4.691,g=>{
   const upper=[],lower=[];
   if(!f.small&&(i<5||i>9)){
    upper.push(g.opening(0,12.436,1.689,1.304,.759,{sash:ivory,trim:false,split:0,bars:0}));
    for(const d of [-1,1])g.b(d*.365,12.493,.061,1.105,ivory,.081,.072);
    g.arch(0,12.981,1.696,.754,.101,sun,.193,.133);
    g.b(0,12.365,1.956,.081,ivory,.201,.176);
    if(i%3===1){
     lower.push(g.opening(0,10.965,1.329,.976,.662,{sash:ivory,trim:false,split:0,bars:0}));
     g.b(0,10.997,.07,.87,ivory,.11,.065);
     g.arch(0,11.279,1.354,.671,.123,sun,.205,.152)
    }
    g.brick(-w*.5,11.044,.427,2.756,clay,.204,.167);
    for(const y of [11.662,12.002,13.314,13.607])g.b(-w*.5,y,.534,.112,sun,.231,.202)
   }
   g.wall(-w/2-.022,w/2+.022,10.927,12.193,clay,lower);
   g.wall(-w/2-.022,w/2+.022,12.335,13.846,clay,upper)
  })
 }
 // Rounded steel vestibule on the bisector of the intersection.
 const [vx,vz]=point(R+.24,pi/4);
 function capsule(y,h,r,t,c){f.add(new T.CylinderGeometry(t,r,h,40).translate(vx,y+h/2,vz),c)}
 capsule(.032,3.968,1.879,1.879,navy);
 capsule(.042,.095,1.939,1.939,'#252328');
 for(let i=0;i<7;i++){
  const t=i*pi/14,b=t+pi/14;
  capsule(4+.597*Math.sin(t),.597*(Math.sin(b)-Math.sin(t)),1.282+.597*Math.cos(t),1.282+.597*Math.cos(b),'#47444a')
 }
 if(f.small)return;
 for(const y of [1.507,3.13,3.983])capsule(y,.027,1.892,1.892,'#211f25');
 for(let i=-5;i<=5;i++){
  const a=pi/4+i*.281;
  const p=(u,y,v)=>[vx+v*Math.sin(a)+u*Math.cos(a),y,vz+v*Math.cos(a)-u*Math.sin(a)];
  f.bar(p(0,.13,1.88),p(0,4.025,1.88),.021,'#23242a',5);
  for(let k=0;k<19;k++)f.bar(p(.061,.208+.202*k,1.871),p(.061,.208+.202*k,1.902),.036,'#a39074',6)
 }
 for(const d of [-1,1]){
  const a=pi/4+d*.779;
  const [u,v]=point(R+.24,pi/4);
  function circle(y,r,t,c){
   f.add(new T.CylinderGeometry(r,r,t,28).rotateX(pi/2).rotateY(a).translate(u+Math.sin(a)*(1.879+t/2),y,v+Math.cos(a)*(1.879+t/2)),c)
  }
  circle(2.917,.316,.044,'#c6af8e');circle(2.917,.277,.056,'#242329');circle(2.917,.234,.067,'#455565')
 }
 tangent(pi/4,R+2.123,g=>{
  g.disc(0,3.548,.322,.322,'#a16029',0,.048);
  g.loop(0,3.548,.306,.306,.033,'#f1bc72',.049,.021);
  for(let j=0;j<8;j++){
   const a=j*pi/4;
   g.rod(0,3.548,.205*Math.cos(a),3.548+.205*Math.sin(a),.067,.046,'#e5a450')
  }
  g.disc(0,3.548,.081,.081,'#f5c379',.068,.022)
 });
 tangent(.139,R+.321,g=>sign(g,7,0,3.221,1.322,.103));
 tangent(.149,R+.331,g=>sign(g,8,0,2.551,1.459,.114))
}
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small);
 shell(f,s,14);face(f,f.w-R);turret(f,m);
 const side=make(T,s.wrappedEdges[0],s.key+'-lane',m,small);
 face(side,side.w,true);attach(f,side);
 return f.finish()
}
export function addPhysics(world,shape,s){
 const w=frame(s.edge).width;
 collision(world,shape,s.edge,(w-R)/2,.1,w-R,.342,5);
 const lane=s.wrappedEdges[0],n=frame(lane).width;
 collision(world,shape,lane,n/2,.113,n,.353,5);
 const arc=s.displayOutline.slice(1,14);
 for(let i=1;i<arc.length;i++){
  const e=[arc[i-1],arc[i]],len=frame(e).width;
  collision(world,shape,e,len/2,.074,len+.068,.489,5)
 }
 const [x,z]=frame(s.edge).at(w-R+(R+.24)*Math.SQRT1_2,-R+(R+.24)*Math.SQRT1_2);
 world.createCollider(shape.cylinder(2.15,1.891).setTranslation(x,2.15,z))
}
