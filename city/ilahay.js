import {house,door,grid,ledge,triangle,post,fence,gilt,rail,slate,pale} from './west.js';
import {aperture} from './pilot.js';
const sage='#a8a78c',light='#e7d8bd',dark='#6c705c',green='#224633',deep='#143224',stone='#60524a';
function canopy(f,x,w,y,h,d){
 triangle(f,x,y,w,h,'#4d4036',rail,.194,d);
 for(const a of [-1,1]){
  const u=x+a*(w*.5-.16);
  f.bar([u,y-1.024,.312],[u,y-.069,d+.111],.068,rail,7);
  f.b(u,y-1.05,.094,1.091,rail,.231,.193);
  f.b(u,y-.153,.122,.136,rail,.238,d)
 }
}
export function create(T,s,L,m,small){
 const f=house(T,s.edge,s.key,m,small),w=f.w,X=t=>w*t,x=X(.568);
 if(small)f.distant(0,w,s.h,s.wall,7,light);
 else{
  const lo=[],up=[];
  for(const a of [.354,.841]){
   const u=X(a),W=X(.203);
   grid(f,lo,u,.678,W,2.533,3,4,pale);
   f.b(u,3.239,W+.19,.305,rail,.209,.196);
   f.b(u,.587,W+.151,.109,light,.226,.221)
  }
  const b=X(.126),v=X(.586);
  for(const [u,W,t,c] of [[b,X(.139),2.768,'#c7bd96'],[v,X(.17),2.764,'#352926']]){
   door(f,lo,u,W,.174,t,c);
   f.steps(u,W,.174,2);
   for(const a of [-1,1])f.b(u+a*(W/2+.102),.155,.123,3.411,deep,.216,.209)
  }
  lo.push(f.opening(b,3.023,X(.14),.516,.127,{sash:light,trim:pale,rim:.069,split:0}));
  f.b(v,2.998,X(.187),.681,deep,.201,.232);
  for(const a of [3.012,3.65])f.b(v,a,X(.187),.033,gilt,.412,.037);
  for(const a of [-1,1])f.b(v+a*X(.092),3.015,.042,.641,gilt,.412,.038);
  f.text(6,v,3.325,2.836,.469,gilt,.453,.046);
  canopy(f,v,X(.249),3.809,.476,1.01);
  f.panel(-.028,w+.036,.005,3.903,green,lo);
  for(const [a,d] of [[0,.048],[.201,.513],[.694,1]])f.b(X((a+d)/2),.012,X(d-a),.585,stone,.215,.104);
  for(let i=0;i<7;i++){
   const u=i?X(.295+(i-1)*.121):b,W=X(i?.086:.133);
   const y=i?5.592:5.041;
   up.push(f.opening(u,y,W,7.828-y,.099,{trim:light,rim:.112,bars:i?0:1,split:i?.661:.744,sash:pale}));
   f.arch(u,7.734,W+.176,.193,.068,dark,.312,.093);
   if(i){
    f.b(u,4.841,W+.092,.594,light,.209,.146);
    f.b(u,4.951,W-.116,.386,sage,.348,.039)
   }
  }
  f.panel(-.022,w+.027,3.903,9.961,sage,up);
  for(let i=0;i<6;i++)f.b(X(.235+i*.121),4.668,.159,3.529,light,.22,.19);
  for(let i=0;i<8;i++){
   const u=X(.063+.125*i);
   f.b(u,4.092,X(.104),.308,dark,.217,.089);
   f.b(u,8.618,X(.105),.506,light,.21,.091);
   f.b(u,8.701,X(.096),.316,'#8e9076',.3,.049)
  }
  f.b(b,4.709,X(.246),.274,rail,.141,1.28);
  fence(f,b,4.991,X(.224),1.344,.942);
  for(const a of [-1,1])post(f,b+a*X(.108),4.98,3.359,1.327,.049,rail);
  canopy(f,b,X(.245),8.424,.82,1.241);
  for(const a of [.029,.222,.991])f.drain(X(a),a===.029?7.921:9.922,'#4a3934')
 }
 for(const v of [3.912,4.589,8.426,9.573])ledge(f,0,w,v,light,.317);
 f.b(w/2,9.731,w,.257,'#414943',-.061,.308);
 f.b(X(.123),9.826,X(.237),1.006,sage,-.142,.49);
 ledge(f,0,X(.249),10.851,light,.353);
 f.b(X(.124),10.067,X(.185),.496,dark,.336,.067);
 f.b(X(.124),10.141,X(.171),.345,sage,.391,.063);
 // The stepped attic follows the seven-window rhythm below.
 const span=X(.288);
 f.b(x,9.805,span,1.074,sage,-.226,.619);
 triangle(f,x,10.842,span,1.817,sage,light,-.229,.633);
 f.profile([[x-1.021,9.81],[x+1.021,9.81],[x+1.021,10.921],[x,11.917],[x-1.021,10.921]],.422,.101,rail);
 f.profile([[x-.843,9.978],[x+.843,9.978],[x+.843,10.854],[x,11.71],[x-.843,10.854]],.525,.039,'#465567',[],0,'glass');
 for(let i=-2;i<=2;i++){
  const u=x+i*span*.485/2,h=13.064-Math.abs(i)*.738;
  f.b(u,i?9.716:11.693,.482,h-(i?9.716:11.693),light,-.244,.871);
  for(const a of [h-.439,h-.184,h])f.b(u,a,.72,.127,light,-.306,1.012);
  f.b(u,h+.127,.752,.058,slate,-.328,1.052)
 }
 for(let i=-4;i<=4;i++)f.b(x+i*.49,8.314,.168,1.174,light,.281,.245);
 return f.finish()
}
