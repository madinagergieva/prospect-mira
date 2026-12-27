import {make,attach,seq,aperture,post,mark,lights,stripe,collision,glass,terra,burnt,ink,cap,stone,rail} from './literary-common.js';
const clay='#a34835',ruddy='#b75039',soot='#2c2730',cream='#f4ecde';
function cornice(f,l,r,portal=false){
 for(const [v,h,d,c] of [[5.034,.112,.29,clay],[5.173,.094,.368,ruddy],[5.573,.098,.218,clay],[5.711,.157,.293,ruddy],[6.682,.163,.323,clay],[6.823,.112,.374,cap]]){
  if(portal&&v>6.6)continue;
  stripe(f,l,r,v,h,c,d);
  if([5.173,5.711,6.682].includes(v))lights(f,l+.131,r-.13,v+.051,.234+d)
 }
 for(let x=l+.195;x<r-.04;x+=.342)f.brick(x,5.309,.17,.252,terra,.217,.113);
 if(portal)return;
 for(let x=l+.28;x<r-.17;x+=1.844){
  f.brick(x,5.969,.249,.664,terra,.204,.137);
  f.b(x,6.484,.461,.117,ruddy,.229,.215)
 }
}
function pier(f,x,w=.746){
 f.brick(x,.27,w,4.783,ruddy,.212,.133);
 f.b(x,.028,w+.088,.506,'#c7af97',.175,.248);
 for(let i=0;i<8;i++){
  const y=.706+i*.54;
  f.brick(x,y,w+.044,.407,terra,.322,.127);
  f.b(x,y+.383,w+.093,.046,clay,.413,.085);
  lights(f,x-w*.45,x+w*.45,y+.23,.471,false,.198,.031)
 }
}
function awning(f,x,w){
 const s=new f.T.Shape();
 s.moveTo(.199,3.575);s.lineTo(.199,4.836);s.lineTo(.496,4.836);
 s.bezierCurveTo(1.025,4.823,1.271,4.616,1.271,4.032);
 s.lineTo(1.271,3.575);s.closePath();
 f.add(new f.T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false,curveSegments:9}).rotateY(-Math.PI/2).translate(x+w/2,0,0),ink);
 const n=Math.round(w/.38);
 for(let i=0;i<n;i++)f.disc(x+w*((i+.5)/n-.5),3.593,w/n*.5,.118,ink,1.213,.068);
 f.b(x,3.623,w+.01,.034,'#574951',1.25,.04);
 mark(f,2,x,3.939,Math.min(w*.61,1.995),1.294,cream,.434)
}
function bays(f,l,r,n,shop){
 const w=(r-l)/n,holes=[],side=shop==='side',store=shop!=='rear';
 for(let i=0;i<n;i++){
  const x=l+w*(i+.5),door=shop==='main'&&i===2,sw=w-(store?.913:1.425),y=door?.611:1.013;
  glass(f,holes,x,y,sw,3.718-y,rail,door);
  if(!door){
   f.brick(x,.811,sw+.28,.166,terra,.2,.239);
   if(store)lights(f,x-sw/2,x+sw/2,.886,.465);
   f.base(x-sw/2-.121,x+sw/2+.121,.299,stone)
  }else{
   for(let k=0;k<4;k++)f.b(x,.026+k*.147,sw+1.702-k*.273,.148,'#cfbca9',.257,1.041-k*.202)
  }
  if(store){
   for(const d of [-1,1])lights(f,y+.054,3.429,x+d*(sw*.5+.074),.388,true,.187,.034);
   awning(f,x,sw+.357)
  }
 }
 f.wall(l,r,.014,6.874,clay,holes);
 for(let i=0;i<=n;i++)pier(f,i===0?l+.234:i===n?r-.234:l+w*i,i===0||i===n?.467:.627);
 cornice(f,l,r);
 if(side)f.drain(l+.107,6.866,'#4c3933')
}
function entrance(f){
 const x=f.w/2,w=f.w,holes=[];
 glass(f,holes,x,.321,1.857,3.992,rail,true,0,.748,0);
 f.wall(-.074,w+.074,.013,7.573,clay,holes);
 for(const d of [-1,1]){
  const u=x+d*1.324;
  f.brick(u,.014,.714,1.321,terra,.149,1.601);
  f.b(u,1.291,.794,.112,'#ebc4a0',.156,1.652);
  f.brick(u,1.37,.515,3.263,clay,1.13,.554);
  for(const side of [-1,1])lights(f,1.449,4.507,u+side*.215,1.717,true);
  f.brick(u,5.765,.328,1.761,terra,.217,.281);
  lights(f,5.941,7.339,u,.528,true)
 }
 for(const [y,h,c,d] of [[4.553,.109,rail,1.901],[4.653,.445,soot,1.834],[5.049,.116,rail,1.919]]){
  stripe(f,-.318,w+.318,y,h,c,d,-.013);
  if(c===rail)lights(f,-.271,w+.265,y+.044,d+.014,false,.191,.054)
 }
 cornice(f,-.062,w+.062,true);
 stripe(f,-.064,w+.064,6.195,.132,ruddy,.37);
 lights(f,.055,w-.055,6.241,.608);
 for(const d of [-1,1]){
  const u=x+d*1.021;
  for(const z of [-1,1]){
   f.brick(u+z*.294,6.431,.093,.814,ruddy,.257,.16);
   f.brick(u-.004,6.803+z*.377,.653,.103,ruddy,.257,.16)
  }
 }
 stripe(f,-.07,w+.07,7.524,.13,terra,.344);
 f.profile(aperture(x,7.432,2.1,.813,.749),.013,.32,terra,[],0,'brick');
 f.arch(x,7.498,2.08,.718,.099,burnt,.246,.215);
 f.arch(x,7.503,2.318,.812,.062,cap,.179,.269);
 for(let i=0;i<=17;i++){
  const t=i*Math.PI/17;
  f.disc(x+1.161*Math.cos(t),7.51+.812*Math.sin(t),.039,.039,'#ffe0a6',.447,.039,'lit')
 }
 f.disc(x,6.988,.386,.385,ink,.355,.053);
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10;
  f.profile([0,.288].flatMap((q,j)=>[j?.548:.371,j?.371:.548].map(r=>[x+Math.cos(a+q)*r,6.988+Math.sin(a+q)*r])),.378,.141,i%2?terra:'#c4603c')
 }
 for(const d of [-1,1])lights(f,x+d*1.462-.202,x+d*1.462+.202,7.501,.592);
}
function marquee(f){
 const x=f.w*.538,w=11.687;
 f.brick(x,6.614,w,1.431,clay,-.149,.538);
 f.b(x,7.996,w+.166,.123,cap,-.174,.61);
 f.profile(aperture(x,7.854,3.487,.853,.736),.008,.433,clay,[],0,'brick');
 f.arch(x,7.971,3.489,.736,.122,cap,.127,.361);
 for(const d of [-1,1])f.brick(x+d*(w*.5-.224),6.996,.327,1.012,terra,.359,.127);
 for(const d of [-1,1])lights(f,x+d*w*.458-.36,x+d*w*.458+.36,7.89,.487);
 mark(f,1,x,7.862,9.506,.501,'#4c281d',2.136)
}
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small),h=make(T,L.sides[0],'club-side',m,small),p=make(T,L.sides[1],'club-door',m,small);
 if(small){
  for(const a of [f,p,h]){
   a.brick(a.w/2,0,a.w,6.894,clay,0,.224);
   const n=Math.ceil(a.w/5.1);
   for(let i=0;i<n;i++)a.b(a.w*(i+.5)/n,.677,a.w/n*.748,3.151,rail,.224,.036,0,'glass')
  }
 }else{
  bays(f,0,f.w,4,'main');
  bays(h,0,h.w-15.577,6,'rear');bays(h,h.w-15.577,h.w,3,'side');entrance(p);
  f.drain(f.w-.102,6.843,'#5a3c35')
 }
 marquee(f);attach(f,h);attach(f,p);return f.finish()
}
export function addPhysics(world,shape,s){
 const e=s.wrappedEdges[1],x=Math.hypot(...e[0].map((k,i)=>e[1][i]-k))*.5;
 for(const d of [-1,1])collision(world,shape,e,x+d*1.324,.968,.665,1.564)
}
