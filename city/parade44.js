import {cream,ivory,iron,attach} from './parade.js';
import {rightWing} from './parade42.js';
import {frontage,base,limestone,pewter} from './lane.js';
import art from './outlines-44.js';

function framed(f,x,b,bal=false){
 const lo=bal?4.681:5.446;
 if(!bal){
  // Only decorative strips frame the cut-out. No solid panel over the glass.
  for(const k of [-1,1])f.b(x+k*(b/2+.102),5.231,.181,2.991,cream,.229,.075);
  f.b(x,7.777,b+.33,.392,cream,.216,.073);
  f.band(x-b/2-.229,x+b/2+.229,8.153,[[.114,.193,cream],[.088,.26,ivory]]);
  f.plaque(x,4.632,b+.317,.61)
 }
 return f.window(x,lo,b,(bal?7.53:7.661)-lo,bal?.813:.696)
}
function flowerbox(f,x,w){
 f.b(x,.938,w,.226,'#42443a',.203,.36,.009);
 f.b(x,1.138,w+.06,.059,'#514e42',.204,.404);
 for(let i=0;i<6;i++){
  const u=x+w*(i/6-.411),v=1.236+.081*Math.sin(i*3.94+x);
  f.disc(u,v,.125,.129,i%2?'#55602a':'#41612e',.284,.286);
  for(let j=0;j<3;j++){
   const h=v+.078+.045*Math.cos(i*3+j),a=u+.056*(j-1);
   f.disc(a,h,.057,.058,j%2?'#fff5cd':'#edda8e',.528+.04*j,.047);
   f.disc(a,h,.021,.022,'#e0a528',.579+.04*j,.016)
  }
 }
}
function front(f,s){
 const w=f.w, X=p=>(p-153)*w/881, cx=X(670),span=X(810)-X(530);
 if(f.small){
  f.distant(0,w,s.h,s.wall,10);
  f.balcony(cx,4.611,span);f.hood(cx,8.04,span+.083,1.203,.813);
  return
 }
 const holes=[];
 for(const px of [222,309,397,480,580,664,752,833,913,985]){
  const mid=px>520&&px<793;
  holes.push(framed(f,X(px),px>=748?1.158:1.291,mid))
 }
 for(const p of [230,320,402])holes.push(f.window(X(p),1.043,1.207,2.584,.712));
 for(const p of [485,573]){
  const x=X(p);
  f.b(x,.988,1.292,2.626,'#876451',.22,.04);
  f.b(x,1.012,1.183,2.449,'#c29364',.261,.025);
  for(let i=0;i<38;i++)f.b(x,1.036+.063*i,1.181,.044,'#d7ad79',.285,.026);
  f.b(x,3.49,1.308,.143,'#936d52',.226,.199,.009)
 }
 for(const p of [661,746,824,934,999]){
  const x=X(p),b=p<760?1.203:.928;
  holes.push(f.window(x,1.114,b,2.525,.762,0));flowerbox(f,x,b-.042)
 }
 const door=X(890);
 holes.push(f.opening(door,.16,1.036,3.492,0,{sash:ivory,trim:cream,bars:0,split:.815,door:true,rim:.054}));
 f.b(door,.904,.982,.076,ivory,.123,.062);
 f.panel(0,w,.015,9.33,s.wall,holes);
 f.base(0,door-.581,.892,base);f.base(door+.581,w,.892,base);
 for(const [a,b] of [[152,201],[260,289],[348,374],[430,455],[515,544],[601,631],[691,720],[774,800],[847,864],[956,977],[1021,1033]]){
  const u=X((a+b)*.5),d=(b-a)*w/881;
  for(let j=0;j<4;j++)f.b(u,.993+j*.795,d,.406,ivory,.223,.071);
  f.b(u,4.006,d,.192,cream,.221,.093)
 }
 for(const p of [319,484,573,661,822,997])f.cellar(X(p),1.351);
 f.lines();
 f.balcony(cx,4.614,span,cream);
 f.hood(cx,8.031,span+.09,1.226,.865);
 for(const k of [-1,0,1])f.rod(cx+k*(span/2-.169),4.617,cx+k*(span/2-.169),8.063,1.264,.044);
 const lx=X(707);
 f.b(lx,6.655,.17,.377,iron,.221,.158);
 f.b(lx,6.729,.121,.194,'#ffb545',.383,.077,0,'lit');
 f.profile([[lx-.136,6.924],[lx,7.03],[lx+.136,6.924]],.247,.227,iron);
 for(const x of [X(523),X(790)])f.drain(x,x>cx?4.326:9.356,pewter);
 f.address('44',X(227),3.941);
 const mark=X(906);
 f.b(mark,3.718,5.056,.566,'#f8e1c4',.229,.115);
 f.text('БУТИК ПИЦЦ',mark,3.976,2.979,.375,'#203853',.345,.052,.003);
}
function angle(f,s){
 const x=f.w/2;
 if(f.small){f.distant(0,f.w,s.h,s.wall,1);f.hood(x,3.798,2.989,1.425,.633);return}
 const hole=framed(f,x,1.245);
 f.panel(0,f.w,.014,9.33,s.wall,[hole]);
 f.lines();
 f.b(x,.029,1.784,1.164,'#522e29',.224,.043);
 f.b(x,.055,1.336,.932,'#632d23',.269,.058);
 f.b(x,1.089,1.853,.146,'#8e725b',.256,.349);
 f.hood(x,3.816,2.985,1.451,.685);
 // Recessed basement entrance, low parapets and a sloping handrail.
 for(const k of [-1,1]){
  const post=x+k*1.122;
  f.b(post,.035,.317,1.042,cream,.174,1.425);
  f.b(post,1.064,.361,.103,ivory,.172,1.451);
  for(const z of [.418,1.491]){
   f.rod(post,1.149,post,3.791,z,.063);
   for(const y of [1.162,3.589])f.b(post,y,.106,.133,iron,z-.056,.111)
  }
 }
 f.bar([x-.974,1.154,1.592],[x+.42,.128,1.596],.074,iron);
 f.rod(x-.921,.042,x-.921,1.117,1.594,.058);
 f.rod(x+.926,.043,x+.926,3.788,1.607,.058);
 for(let i=0;i<4;i++)f.b(x-.759+i*.364,.038,.369,.361-i*.086,'#957e72',.362,1.126);
}
// Both wings use a single coordinate axis, shell, roof and detail switch.
export function create(T,s,L,m,small){
 const [a,b]=L.edge, joint=a.map((v,i)=>v+(b[i]-v)*.488);
 const row=frontage(T,s,{edge:[a,joint],sides:[L.sides[0]]},m,small,art,front,angle);
 const wing={...s,key:'mira42',wall:'#f7c369',ground:'#f9cc80'};
 attach(row,rightWing(T,wing,{edge:[joint,b],sides:[L.sides[1]]},m,small));
 return row.finish()
}

// Both historic plots keep their original colliders. Close the former passage
// between them, plus the two projecting porches, without blocking the alleys.
export function addPorches(world,shape,site){
 function box(edge,along,out,width,depth,height){
  const [a,b]=edge,dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz);
  const x=a[0]+along*dx-out*dz/w, z=a[1]+along*dz+out*dx/w;
  const half=-Math.atan2(dz,dx)/2;
  world.createCollider(shape.cuboid(width/2,height/2,depth/2).setTranslation(x,height/2,z)
    .setRotation({x:0,y:Math.sin(half),z:0,w:Math.cos(half)}));
 }
 box(site.edge,.5,.005,Math.hypot(site.edge[1][0]-site.edge[0][0],site.edge[1][1]-site.edge[0][1]),.46,9.3);
 box(site.wrappedEdges[0],.5,.842,2.526,1.493,1.164);
 box(site.wrappedEdges[1],.5,.841,2.872,1.288,1.47);
}
