import {cream,ivory,iron} from './parade.js';
import {aperture} from './pilot.js';
const butter='#fae2a6',sage='#cbc890',ash='#92867a',pearl='#ffeed9',shade='#d8ac78',
 cloth='#323540',rim='#726961';
export function mark(f,k,x,y,w,h,z=.4,edge=iron){
 f.text(k+'Edge',x,y,w,h,edge,z,.065);
 f.text(k,x,y,w,h,'#fffaf3',z+.066,.023,0,0,'lit');
}
export function plate(f,n,x,y,z=.47){
 const loop=t=>[[-.5,.32],[-.28,.5],[.28,.5],[.5,.32],[.5,-.32],[.28,-.5],[-.28,-.5],[-.5,-.32]].map(([u,v])=>[x+u*t*.59,y+v*t*.745]);
 f.profile(loop(1),z,.06,'#450b17',[],.006);
 f.profile(loop(.94),z+.06,.018,'#962e37');
 f.profile(loop(.89),z+.078,.009,'#690c1a');
 f.text(n,x,y,.59,.745,ivory,z+.088,.011)
}
export function plant(f,x,pot='#bd2733'){
 const cone=(y,h,t,b,c)=>f.add(new f.T.CylinderGeometry(t,b,h,14).translate(x,y+h/2,.74),c);
 cone(.04,.52,.295,.256,pot);cone(.53,.056,.305,.304,pot);
 cone(.58,.056,.27,.27,'#403226');
 // Faceted foliage in staggered clusters around a tapered evergreen core.
 cone(.586,1.045,.024,.283,'#405321');
 const colors=['#38531f','#7d891c','#495f16','#637f25','#405d24'];
 for(let i=0;i<48;i++){
  const t=i/48,ang=i*2.399+x,r=.233*(1-t**1.39),size=.111-.058*t;
  const tuft=new f.T.CylinderGeometry(.009,size,.254-.096*t,5).rotateZ(-.49).translate(r,.684+.879*t,0).rotateY(ang).translate(x,0,.74);
  f.add(tuft,colors[i%5])
 }
}
// A tailored canopy. The top runs out from the wall, the curved face has a narrow welt.
export function awning(f,x,w,y,c,round=false){
 if(round)f.profile(aperture(x,y,w,.835,.59),.285,.794,c,[],.011);
 else{
  // One closed fabric wedge, with a continuous hem and no exposed side seams.
  const path=new f.T.Shape();
  path.moveTo(.24,.746);path.lineTo(.24,.816);path.lineTo(1.079,.24);
  path.lineTo(1.079,0);path.lineTo(1.039,0);path.lineTo(1.039,.21);path.closePath();
  f.add(new f.T.ExtrudeGeometry(path,{depth:w,bevelEnabled:false}).rotateY(-Math.PI/2).translate(x+w/2,y,0),c)
 }
 f.b(x,y,w,.027,'#827477',1.078,.027);
}
export function coffeeWing(f,l,r){
 const X=p=>l+(p-814)*(r-l)/616, W=p=>p*(r-l)/616;
 if(f.small) f.distant(l,r,9.36,butter,7,pearl);
 else{
  const lower=[],upper=[];
  for(const [p,w] of [[875,41],[932,40],[1027,42],[1105,42],[1184,42],[1286,42],[1356,42]]){
   const u=X(p),span=W(w);
   upper.push(f.opening(u,5.29,span,2.10,.14,{sash:ivory,trim:pearl,rim:.105,split:.69}));
   f.arch(u,7.25,span+.18,.211,.097,cream,.335,.08);
   f.profile([[u-.095,7.48],[u+.095,7.48],[u+.14,7.73],[u-.14,7.73]],.315,.146,pearl);
   f.b(u,7.77,span+.4,.104,pearl,.204,.23);
   f.b(u,4.755,span+.11,.374,pearl);
   f.b(u,4.81,span-.075,.227,shade,.327,.025);
   f.b(u,4.857,span-.14,.16,butter,.352,.013)
  }
  for(const p of [829,901,974,990,1064,1076,1143,1156,1228,1244,1320,1399,1415]){
   const u=X(p);
   f.b(u,4.64,.236,3.39,pearl,.212,.15);
   for(const y of [4.73,5.1,7.79,8.01]) f.b(u,y,.32,.107,cream,.218,.212);
   f.b(u,5.31,.109,2.045,cream,.354,.057);
   f.b(u,7.48,.11,.265,shade,.36,.055);
   f.b(u,7.763,.391,.129,pearl,.26,.244);
   f.b(u,5.012,.409,.106,pearl,.26,.244);
   f.disc(u,7.465,.061,.068,cream,.413,.045);
  }
  for(const [p,span,door] of [[890,68,1],[1000,56,0],[1068,56,0],[1135,47,1],[1198,57,0],[1325,116,2]]){
   const u=X(p),w=W(span),y=door===2?.061:door?.33:.84,a=door===2?.397:door&&p===890?.29:0;
   const top=door===2?3.71:p===890?3.5:2.96;
   const hole=aperture(u,y,w,top-y,a); lower.push(hole);
   if(door===2||p===890){
    f.profile(hole,.074,.066,'#554f53');
    f.b(u,y,.032,top-y-.01,iron,.137,.02);
    f.arch(u,top-a,w,a,.212,cream,.216,.14);
    for(const s of [-1,1])f.b(u+s*(w/2+.074),y,.15,top-a-y,cream,.213,.135);
    if(p===890){
     f.profile(aperture(u,3.267,w+.29,.432,.387),.286,.635,cloth);
     f.b(u,3.24,w+.31,.073,iron,.279,.658);
     f.steps(u,w,.33,2)
    }
   }else{
    f.profile(hole,.061,.043,cloth);
    f.profile(aperture(u,y+.074,w-.132,top-y-.113),.108,.022,iron,[],0,'glass');
    if(door)f.steps(u,w,.33,2);
    else f.b(u,y-.074,w+.16,.09,ivory,.18,.224);
    awning(f,u,W(p===1135?59:62),2.61,cloth,p===1068||p===1198)
   }
  }
  f.panel(l,r,.012,4.29,sage,lower);f.panel(l,r,4.29,9.36,butter,upper);
  for(const [a,b] of [[814,855],[925,1111],[1159,1266],[1384,1430]])f.base(X(a),X(b),.762,ash);
  for(const p of [829,950,1244,1410]){
   const x=X(p);
   f.b(x,.01,.8,.795,ash,.212,.193);
   f.b(x,.806,.67,3.414,cream,.214,.175);
   for(let i=0;i<8;i++)f.b(x,.853+i*.416,.73,.329,pearl,.388,.079);
   for(const y of [.845,1.5,3.726,4.09])f.b(x,y,.846,.102,cream,.339,.21);
  }
  plate(f,'22',X(1410),2.765,.486);
  for(const p of [968,1035,1101,1172])plant(f,X(p));
  mark(f,'coffee',X(1111),3.767,2.3,.386,.28);
  const x=X(965);
  f.b(x,3.291,1.82,.669,'#fffaf0',.425,.23,.04,'sign');
  f.b(x-.425,3.44,.68,.297,iron,.214,.23);
  f.text('costa',x,3.628,1.776,.65,'#c71024',.706,.019);
  f.text('cafe',x,3.628,1.776,.65,iron,.706,.019);
  for(const p of [986,1225])f.drain(X(p),9.12,'#b7a99a');
  for(const [a,b] of [[815,981],[991,1220],[1230,1428]]){
   const n=Math.ceil(W(b-a)/.154);
   for(let i=0;i<n;i++) f.b(X(a+(b-a)*(i+.5)/n),3.978,.091,.092,cream,.218,.137)
  }
  for(const [a,b] of [[818,985],[987,1225],[1228,1426]]){
   for(let j=0;j<5;j++){
    const u=X(a+(b-a)*(j+.5)/5);
    f.b(u,8.29,W((b-a)/5-3),.209,'#d29859',.214,.05);
    f.b(u,8.318,W((b-a)/5-5),.164,'#f4d088',.261,.018);
    f.b(u,8.25,.142,.39,pearl,.261,.184)
   }
   f.band(X(a),X(b),8.56,[[.09,.274,cream],[.132,.39,pearl]]);
  }
  f.band(l,r,4.06,[[.079,.19,shade],[.115,.264,ivory],[.095,.327,cream],[.068,.386,rim],[.118,.279,pearl],[.077,.351,cream]]);
  f.band(l,r,7.954,[[.084,.23,cream],[.094,.302,ivory],[.077,.28,cream]]);
 }
 f.band(l,r,8.80,[[.115,.221,cream],[.18,.38,pearl],[.129,.49,cream],[.086,.546,ivory],[.073,.566,'#6c3a35']]);
 for(const p of [897,1304]){
  const x=X(p),w=3.08;
  f.b(x,9.26,w,.5,pearl,-.05,.427);
  f.b(x,9.348,w-.244,.24,butter,.37,.04);
  f.profile(aperture(x,9.69,w-.18,.856,.81),-.045,.356,butter);
  for(const [t,c,z] of [[0,cream,.3],[.137,pearl,.332],[.238,rim,.37]])f.arch(x,9.715,2.38+2*t,.621+t,.117,c,z,.145);
  f.b(x,9.688,w+.164,.103,ivory,.291,.251);
  if(!f.small)for(let j=-6;j<=6;j++)f.disc(x+j*.16,9.731+.46*Math.sqrt(1-(j/6.5)**2),.063,.073,pearl,.309,.061)
 }
 for(const p of [839,971,1238,1407]){
  f.b(X(p),9.275,.597,.35,cream,0,.385);
  f.b(X(p),9.619,.693,.067,rim,-.01,.452)
 }
}
