import {House,iron,ivory as C,gold as G,wood} from './parade.js';
import {aperture} from './pilot.js';
import marks from './type125.js';
const brick='#bf6044', peach='#e69665',blue='#345066',turq='#40a7ac',base='#43434a',white='#fffaee',red='#bc273d',sand='#e0c3a0',pink='#edc6b7';
// Closed, unioned glyphs. Short relief keeps the counterforms visible obliquely.
function sign(f,i,x,y,w,h,c,z,k='sign'){
 if(f.small)return;
 const raised=[7,8,9,12].includes(i),depth=raised?.003:h>.19?.014:.002;
 if(raised)f.text(100+i,x,y,w,h,i===12?'#406887':'#393b48',z,.038,0,0,'sign');
 f.text(i,x,y,w,h,c,z+(raised?.039:0),raised?.003:depth,0,0,raised?'lit':k);
}
function finish(f){
 const group=f.finish();
 for(const child of group.children)if(/-(sign|lit)$/.test(child.name)){child.castShadow=false;child.receiveShadow=false}
 return group
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,marks),W=f.w,H=s.h,R=20.72,holes=[];
 const b=f.b.bind(f),bar=f.bar.bind(f),rod=f.rod.bind(f),disc=f.disc.bind(f);
 const type=(i,x,y,w,h,c=white,z=.38,k='sign')=>{sign(f,i,x,y,w,h,c,z,k)};
 const cyl=(x,y,z,r,h,c,t=r,n=16)=>f.add(new T.CylinderGeometry(t,r,h,n).translate(x,y+h/2,z),c);
 function win(x,y,w,h,c=wood,n=1,door=false,a=0){
  if(small){b(x,y,w,h,c,.23,.06);b(x,y+.09,w-.18,h-.18,blue,.3,.04,0,'glass');return}
  holes.push(f.opening(x,y,w,h,a,{sash:c,trim:null,bars:n,split:.73,door}));
  if(!door)b(x,y-.07,w+.17,.082,c,.177,.179,.01)
 }
 function rail(x,y,w,c=iron,depth=1.38,orn=false){
  b(x,y-.19,w+.18,.19,sand,.18,depth-.12,.022);
  b(x,y-.092,w+.23,.086,C,.19,depth-.065);
  for(const v of [.09,.89])b(x,y+v,w,.062,c,depth,.065);
  if(small)return;
  for(const d of [-1,1]){
   const u=x+d*w/2;bar([u,y+.92,.22],[u,y+.92,depth],.058,c);
   for(let z=.26;z<depth;z+=.25)rod(u,y,u,y+.92,z,.033,c)
  }
  let n=Math.ceil(w/(orn?.68:.237));
  for(let i=0;i<=n;i++){
   let u=x-w/2+i*w/n;rod(u,y,u,y+.92,depth,.037,c);
   if(orn&&i<n){u+=w/n/2;f.loop(u,y+.49,w/n*.43,.328,.032,c,depth,.035);disc(u,y+.49,.055,.055,G,depth,.054);f.stroke([[u-.14,y+.32],[u,y+.49],[u+.14,y+.66]],depth,.032,c)}
  }
 }
 function shield(x,y,id,z=.42){
  if(small)return;
  disc(x,y,.27,.39,iron,z,.056);disc(x,y,.24,.35,'#632738',z+.059,.026);
  b(x,y,.57,.23,iron,z+.077,.04);for(const d of [-1,1])type(id,x+d*.13,y+.111,.139,.11,C,z+.123);
  type(2,x,y-.071,.22,.047,C,z+.114);type(id,x,y-.181,.145,.116,C,z+.112);type(18,x,y-.269,.246,.027,C,z+.112)
 }
 function tower(x){
  const z=-.43;
  cyl(x,0,z,2.25,4.92,C);cyl(x,4.91,z,2.17,6.52,s.wall);cyl(x,11.43,z,1.796,2.42,brick);
  for(const [y,r,h] of [[4.4,2.37,.19],[4.77,2.43,.24],[5.16,2.27,.15],[9.56,2.29,.21],[9.99,2.39,.16],[10.23,2.35,.17],[11.03,2.33,.18],[11.26,2.52,.23],[13.46,1.91,.28],[13.79,2,.17]])cyl(x,y,z,r,h,C);
  for(let i=0;i<8;i++){const a=i*Math.PI/16,d=a+Math.PI/16;cyl(x,13.94+1.085*Math.sin(a),z,1.87*Math.cos(a),1.085*(Math.sin(d)-Math.sin(a)),turq,1.87*Math.cos(d),24)}
  cyl(x,15,z,.048,.48,G);cyl(x,15.42,z,.115,.18,G,.017);
  function radial(a,fn){
   const add=f.add;
   f.add=function(g,...rest){add.call(f,g.rotateY(a).translate(x,0,z),...rest)};fn();f.add=add
  }
  for(let j=-2;j<=3;j++)radial(j*Math.PI/4,()=>{
   for(const [y,r,w,h] of [[5.57,2.146,1.06,3.636],[11.57,1.782,.81,1.67]]){
    f.profile(aperture(0,y,w+.24,h+.17,w*.55),r-.11,.175,C);
    f.profile(aperture(0,y,w,h,w*.47),r+.064,.069,wood);
    f.profile(aperture(0,y+.088,w-.18,h-.192,w*.405),r+.135,.02,blue,[],0,'glass');
    b(0,y+h*.68,w,.063,wood,r+.16,.033);b(0,y+h-.02,.188,.31,C,r+.126,.091)
   }
   cyl(.834,5.25,1.992,.154,4.36,C);for(const y of [5.26,5.61,9.21,9.48])cyl(.834,y,1.992,.199,.127,C)
  });
  if(!small)for(let j=0;j<32;j++)radial(j*Math.PI/16,()=>{b(0,9.73,.178,.326,C,2.1,.254);b(0,10.43,.26,.51,brick,2.132,.093);b(0,13.26,.116,.295,C,1.735,.148)});
  radial(.46,()=>{
   f.profile(aperture(0,.26,2.39,3.87,1.07),1.81,.508,wood);
   b(0,.3,1.96,2.98,iron,2.32,.052);
   for(let i=0;i<3;i++)b(0,.05+i*.123,2.7-i*.185,.124,C,2.07,1.06-i*.25);
   b(0,3.91,2.54,.48,iron,2.26,.136,.047);
   type(4,-.682,4.145,1.041,.299,C,2.453);type(5,.719,4.145,.841,.299,C,2.453);for(let j=0;j<6;j++)disc(.037+.074*Math.sin(j*Math.PI/3),4.15+.074*Math.cos(j*Math.PI/3),.105,.105,red,2.45+j*.002,.033)
  });
  radial(-.34,()=>{disc(0,2.895,.424,.424,red,2.239,.137);type(4,0,3.003,.646,.161,C,2.389);type(5,0,2.788,.469,.163,C,2.389)})
 }
 function ten(){
  const west=s.key.endsWith('wing'),end=west?W:W-3.54,cap=west?5.997:10.66;
  b(W/2,.017,W,1.01,'#bba894',.217,.129);
  for(const [y,t,d,c] of [[4.84,.182,.21,brick],[5.11,.092,.27,peach],[5.33,.26,.26,brick],[5.65,.112,.33,peach],[10.82,.122,.22,brick],[11.02,.198,.32,C],[11.31,.27,.51,C]])b(W/2,y,W,t,c,.2,d);
  if(!small)for(let x=.17;x<end;x+=.36)for(let y of [4.67,10.65])b(x,y,.19,.162,peach,.219,.159);
  for(let i=0;i<3;i++)b(W/2,11.66+i*.196,W,.105,iron,.188,.074);
  for(let x=.24;x<W;x+=1.52)b(x,11.55,.045,.58,iron,.189,.066);
  const bay=(u,p,core,door=false,shut=false)=>{
   const w=Math.min(3.46,p*.659),c=core?C:peach;
   if(shut){b(u,.18,w,4.23,iron,.36,.11);if(!small)for(let y=.36;y<4.37;y+=.123)b(u,y,w,.03,base,.479,.038)}
   else win(u,door?.451:1.04,w,door?3.86:3.26,wood,1,door);
   win(u,6.07,w*.862,3.42,wood,1);
   for(let d of [-1,1]){
    b(u+d*(w*.431+.14),5.97,.227,3.78,c,.218,.173);
    b(u+d*(w*.431+.14),9.217,.346,.166,c,.213,.233)
   }
   b(u,9.53,w*.862+.63,.166,c,.222,.227);
   b(u,4.362,w+.49,.177,c,.214,.149);
   if(!small){
    for(let i=-2;i<=2;i++)b(u+i*w/5,4.343,w*.181,.25,c,.282,.112);
    if(!core){
     f.stroke(Array.from({length:13},(_,i)=>[u+(i-6)*(w*.86+.58)/12,9.733+.286*Math.sin(i*Math.PI/12)]),.371,.09,peach);
     for(const d of [-1,1])b(u+d*p*.412,10.373,.238,.518,C,.207,.222);
     b(u,10.325,.542,.103,peach);b(u,10.183,.125,.383,peach)
    }
   }
  };
  let n=west?1:3;
  for(let j=0;j<n;j++)bay((j+.5)*cap/n,cap/n,true,west);
  n=west?6:3;const p=(end-cap)/n;
  for(let j=0;j<n;j++)bay(cap+(j+.5)*p,p,false,false,!west&&j===n-1);
  for(let j=0;j<=n;j++){
   let x=cap+p*j;b(x,1.016,.38,3.65,brick,.21,.122);
   if(!small)for(let k=0;k<9;k++)b(x,1.07+k*.392,.443,.305,peach,.325,.061)
  }
  const X=cap/2;
  for(let y of [4.64,5.68,9.974,10.27,11.28,12.05])b(X,y,cap+.46,.172,C,.218,.428);
  b(X,11.46,cap,.66,C,-.238,.7);
  for(let i=0;i<=(west?1:3);i++){
   const x=.17+(cap-.34)*i/(west?1:3);
   b(x,.97,.597,4.93,C,.221,.284);
   cyl(x,5.81,.391,.237,4.36,C,.19);
   for(let y of [5.8,6.08,9.67,9.91])cyl(x,y,.39,.305,.17,C);
   b(x,10.12,.54,1.11,C,.305,.426,.031);
   if(!small)for(let j=0;j<9;j++)b(x,1.04+.397*j,.639,.282,white,.496,.093,.017)
  }
  if(!small)for(let i=.45;i<cap;i+=.42){b(i,9.801,.191,.321,C,.271,.317);b(i,10.491,.296,.465,brick,.22,.09);b(i,10.517,.167,.276,peach,.306,.06)}
  f.profile([[X-2.51,11.45],[X,12.605],[X+2.51,11.45]],.389,.228,C);
  f.profile([[X-1.6,11.591],[X,12.317],[X+1.6,11.591]],.614,.025,brick);
  disc(X,11.994,.32,.399,C,.645,.099);
  if(west){
   b(X,5.18,cap,.912,C,.24,2.86,.049);
   for(const d of [-1,1]){const u=X+d*(cap/2-.353);cyl(u,.04,2.738,.18,5.19,C);for(const y of [.04,4.91])cyl(u,y,2.738,.27,.298,C)}
   for(let i=1;i<=3;i++)f.pipe(cap+p*i*2-.21,11.4)
  }else{
   rail(X,6.07,5.34,iron,2.04,true);
   shield(cap+p,3.815,0);b(cap+p,2.417,.548,.78,G,.408,.04);
   b(end-p/2,4.586,1.13,.418,blue,.388,.058);
   type(3,end-p/2,4.91,.887,.104,C,.457);type(2,end-p/2,4.722,.738,.165,C,.457);
   f.pipe(cap+.39,11.53);tower(W-1.39)
  }
 }
 function eight(){
  const U=W-R,ds=U/21,at=i=>R+ds*(i+.5);
  b(R/2,14.72,R,3.55,s.wall,-11.7,11.685);b(R/2,18.251,R,.117,blue,-11.76,11.81);
  b(R/2,14.85,R,3.45,s.wall,-.003,.216);
  // A single continuous plinth and the lower pink street frontage.
  for(const [x,w,h,col,foot] of [[R/2,R,18.32,'#f3dbb3',base],[R+U/2,U,H,pink,'#958f91']]){
   b(x,.019,w,1.08,foot,.214,.104);
   for(let y of [4.404,4.604,h-3.937,h-1.11,h-.46,h-.184])b(x,y,w,y===h-3.937?.351:.148,C,.217,y>h-1.2?.395:.195);
   if(!small)for(let y=1.177;y<4.388;y+=.466){
    // Horizontal joints are cut around the glazing below.
    for(let i=0;i<(w===R?5:21);i++){
     let u=w===R?i*4.144:R+i*ds;
     if(w!==R&&i!==8)b(u,y,.81,.037,'#ce9e92',.222,.023)
    }
   }
   for(let u=x-w/2+.54;u<x+w/2;u+=5.84)b(u,h-.994,.74,1.408,C,.184,.307);
  }
  function pil(u,high){
   const top=high?14.36:10.91;b(u,4.77,.698,top-4.77,C,.222,.12);
   if(!small&&high)for(let y=4.88;y<top-.223;y+=.4)b(u,y,.722,.342,white,.343,.066)
  }
  function loggia(x,y,w,closed,col){
   rail(x,y,w,col,1.514,!closed&&y<9);
   if(closed){
    b(x,y,w,.92,col,.247,1.32);
    b(x,y+.92,w,1.953,blue,.29,1.194,0,'glass');
    for(let i=0;i<=4;i++)b(x+w*(i/4-.5),y+.91,.067,2.01,C,1.473,.095);
    b(x,y+2.874,w+.114,.101,C,.231,1.411)
   }
  }
  // Five-storey corner and stacked winter gardens.
  for(let i=0;i<7;i++){
   let x=[1.89,5.08,7.953,10.971,13.835,16.79,19.344][i];
   for(let j=0;j<4;j++){
    const y=4.834+j*3.342,door=i===0||i===3;
    if(j===3){
     b(x,y+.56,1.6,1.956,C,.217,.092);b(x,y+.644,1.44,1.774,blue,.312,.061,0,'glass');b(x,y+.66,.062,1.76,C,.378,.037);b(x,y+1.981,1.466,.067,C,.38,.04)
    }else win(x,y+(door?.084:.531),door?1.614:1.55,door?2.54:1.981,j===0?wood:C);
    if(door&&i)loggia(x,y,3.171,j===2,j===1?turq:j===0?iron:C);
    if(!i){
     const curved=t=>[x+1.787*t,1.39-.56*t*t];
     for(let q=0;q<10;q++){
      const [a,z]=curved(q/5-1),[u,d]=curved((q+1)/5-1),len=Math.hypot(u-a,d-z);
      function slab(v,h,c,depth,kind='stone'){f.add(new T.BoxGeometry(len+.014,h,depth).rotateY(-Math.atan2(d-z,u-a)).translate((a+u)/2,y+v+h/2,(z+d)/2),c,kind)}
      slab(-.19,.208,C,.222);slab(.883,.058,base,.063);
      b((a+u)/2,y-.174,u-a+.012,.167,C,.165,(z+d)/2-.17);
      if(j%2){slab(.013,.894,C,.165);slab(.925,2.211,blue,.113,'glass');if(q%2===0)b(a,y+.91,.084,2.261,C,z-.088,.17)}
      else {rod(a,y,a,y+.91,z,.043,iron);slab(.062,.059,iron,.067)}
     }
     for(const d of [-1,1])b(x+d*1.72,y,.21,3.34,C,.214,.689)
    }
   }
  }
  for(const x of [.3,3.754,6.51,9.428,12.554,15.322,18.039,20.47])pil(x,true);
  for(let i=0;i<21;i++){
   const x=at(i);
   for(let j=0;j<3;j++){
    const y=4.826+j*3.34,bal=i===8||i===14||(j===2&&[1,6,16,19].includes(i))||(j===0&&[2,12,17].includes(i));
    win(x,y+(bal?.07:.528),1.565,bal?2.621:2.064,j===0&&i>8?wood:C);
    if(bal&&![2,17].includes(i))loggia(x,y,2.719,i===1||i===8&&j===0,i===8&&j===0?'#889198':(i+j)%2?iron:C);
   }
   if(i%2===0||i===9)pil(x-ds/2,false)
  }
  rail(at(3),4.826,ds*3.11,C);rail(at(17),4.826,ds*2.99,iron);
  if(!small)for(let j=-4;j<=4;j++)cyl(at(8)+j*.264,11.785,1.404,.184,.369,'#638256',.146,7);
  for(const x of [3.591,20.668,at(8)-1.723,at(8)+1.721,at(14)-1.73,W-.239])f.pipe(x,x<20.7?18.139:14.81);
  win(1.9,.584,1.336,3.01,iron,1,true);win(6.396,.94,4.969,2.868,iron,2);
  win(10.994,.394,2.783,3.378,C,2,true);win(16.733,.936,5.91,2.87,C,2);
  type(7,5.209,4.112,1.594,.292,white,.269);type(8,7.775,4.112,3.224,.296,white,.269);
  b(3.849,3.914,.817,.444,blue,.398,.082);type(1,3.849,4.251,.125,.146,C,.505);type(14,3.849,4.039,.592,.168,C,.505);
  for(let i=0;i<5;i++){
   const x=i<3?.745:2.986,y=2.81-(i<3?i:i-3)*.361;
   b(x,y-.148,.914,.308,sand,.318,.061,.009);
   if(i===2){type(21,x,y+.05,.809,.064,iron,.389);type(22,x,y-.057,.37,.073,iron,.389)}
   else {let n=[7,15,9,7,16][i];type(n,x,y,i===1?.801:.598,i===1?.076:.11,iron,.389)}
   for(let d of [-1,1])disc(x+d*.409,y,.012,.012,wood,.39,.01)
  }
  b(1.903,3.846,3.12,.084,iron,.239,1.107);
  for(const x of [.41,3.39])bar([x,3.07,.34],[x,3.84,1.3],.042,iron);
  type(10,16.731,1.597,1.32,.206,'#ffd7a3',.199,'lit');
  if(!small){
   let a=[.48,.24],points=[];
   const put=([u,v])=>points.push([16.73+(u-.5)*1.13,2.363+(.5-v)*1.183]);
   put(a);
   const curve=(b,c,d)=>{for(let j=1;j<=16;j++){let t=j/16,q=1-t;put([0,1].map(i=>q*q*q*a[i]+3*q*q*t*b[i]+3*q*t*t*c[i]+t*t*t*d[i]))}a=d};
   curve([.52,.04],[.56,.02],[.64,.025]);curve([.92,.025],[1.08,.56],[.743,.814]);
   curve([.638,.906],[.665,.736],[.812,.561]);curve([.876,.465],[.62,.532],[.55,.499]);
   curve([.47,.477],[.575,.394],[.497,.394]);curve([.416,.394],[.531,.487],[.423,.49]);
   curve([.266,.493],[.154,.493],[.212,.435]);curve([.322,.36],[.48,.081],[.319,.171]);
   curve([-.028,.44],[.1,.957],[.39,.971]);curve([.66,1.037],[.56,.785],[.775,.576]);
   curve([.803,.527],[.605,.549],[.549,.547]);curve([.469,.554],[.579,.644],[.502,.644]);
   curve([.415,.644],[.539,.543],[.42,.542]);curve([.215,.545],[.105,.547],[.203,.447]);
   curve([.31,.356],[.42,.255],[.48,.24]);
   for(let i=1;i<points.length;i++){const [x,y]=points[i-1],[u,v]=points[i];f.add(new T.BoxGeometry(Math.hypot(u-x,v-y)+.006,.021,.012).rotateZ(Math.atan2(v-y,u-x)).translate((x+u)/2,(y+v)/2,.238),'#ffd597','lit')}
  }
  for(let i=0;i<21;i++){
   const x=at(i);
   if([3,8,17].includes(i))continue;
   if(i===10||i===11){
    b(x,.59,1.87,3.323,iron,.229,.072);
    if(!small)for(let y=.746;y<3.86;y+=.124)b(x,y,1.86,.031,base,.31,.033)
   }else win(x,1.18,1.65,2.536,i<8||i>17?C:iron);
   if(i>17&&!small)for(let j=-1;j<=1;j++){
    let u=x+j*.467;f.stroke([[u,1.22],[u-.212,1.844],[u,2.46],[u+.212,3.08],[u,3.65]],.245,.034,white);
    f.stroke([[u,1.22],[u+.212,1.844],[u,2.46],[u-.212,3.08],[u,3.65]],.245,.034,white)
   }
   if(!small&&![10,11].includes(i)){
    b(x,.085,1.96,.28,sand,.19,.61);b(x,.368,1.79,.532,base,.24,.055);
    for(let j=-2;j<=2;j++)bar([x+j*.428,.375,.764],[x+j*.428,.953,.33],.029,iron);
    for(let j=0;j<=2;j++)rod(x-.886,.391+j*.274,x+.886,.391+j*.274,.76-j*.203,.034,iron)
   }
  }
  const fb=at(3),gate=at(8),shop=at(11),cloud=at(17);
  win(fb,.634,1.83,3.152,iron,1,true);win(cloud,.6,1.974,3.033,iron,1,true);
  b(gate,.015,2.84,4.313,'#251f2a',.229,.115);
  for(let i=-7;i<=7;i++)b(gate+i*.182,.05,.042,4.013,base,.368,.052);
  for(let y of [.191,2.86,3.92])b(gate,y,2.803,.082,base,.383,.082);
  shield(gate-1.78,2.922,1);
  for(let i=-4;i<=4;i++)f.add(new T.BoxGeometry(.265,.077,1.195).rotateX(.254).translate(fb+i*.263,3.703,.816),i%2?C:sand);
  for(const d of [-1,1]){disc(fb+d*1.155,d<0?3.03:2.459,.321,.321,wood,.276,.162);type(11,fb+d*1.155,d<0?3.03:2.459,.466,.253,C,.461)}
  for(let j=0;j<5;j++)b(shop,.04+j*.125,4.39-j*.48,.131,base,.237,1.77-.283*j,.026);
  b(shop-2.179,3.891,8.314,.149,iron,.257,1.466);
  for(let j=0;j<3;j++)b(shop-2.179,3.731+.126*j,8.309,.065,G,1.73,.064);
  if(!small){
   let x=shop-3.32;
   const relief=(loop,holes=[])=>{const place=pts=>pts.map(([u,v])=>[x+u,3.85+v]);f.profile(place(loop),1.807,.067,'#edc473',holes.map(place),.004,'sign')};
   for(const d of [-1,1]){
    const reflect=pts=>pts.map(([u,v])=>[u*d,v]);
    relief(reflect([[.505,-.378],[.345,.008],[.347,.241],[.556,.424],[.655,.249],[.66,.038]]),[reflect([[.503,-.16],[.455,.029],[.451,.212],[.553,.298],[.568,.049]])])
   }
   relief([[-.29,.274],[-.182,.135],[-.119,.228],[-.022,.287],[-.022,.06],[-.176,.025],[-.21,-.087],[-.035,-.054],[-.066,-.228],[-.197,-.309],[.139,-.493],[.139,.311],[.231,.194],[.295,.378],[-.222,.305]]);
  }
  type(12,cloud,4.187,2.511,.349,'#eff3ff',.361,'lit');
  b(cloud,3.683,2.981,.237,'#2c79a0',.252,.154,.019);
  type(13,cloud,3.806,2.779,.144,white,.451);
  for(const d of [-1,1])for(let i=0;i<5;i++){
   const x=cloud+d*.777,y=1.16+i*.416;
   f.stroke([[x-.081,y],[x,y-.172],[x+.081,y],[x-.081,y]],.256,.026,G);
   disc(x,y+.067,.096,.088,['#ff8baf','#78cfdf',C][i%3],.246,.038,'lit')
  }
  const cx=cloud+1.975;
  cyl(cx,.022,1.685,.325,.093,iron);cyl(cx,.112,1.685,.082,1.099,'#d68a51',.324,12);
  for(let i=0;i<5;i++)cyl(cx+.034*Math.sin(i*2),1.178+.124*i,1.685,.377-i*.06,.186,white,.317-i*.063);
  for(let i=0;i<2;i++){let x=cx+1.15+i*.862;cyl(x,.066,1.55,.059,.759,i?turq:pink);cyl(x,.794,1.55,.422,.076,i?pink:turq);cyl(x,.049,1.55,.228,.045,base)}
 }
 if(s.key==='mira8')eight();else ten();
 if(small)b(W/2,0,W,H,s.wall,-.008,.218);else if(s.key==='mira8'){
   const ground=holes.filter(q=>q[0][1]<4.47);
   f.panel(0,R,0,4.47,'#f1dab9',ground.filter(q=>q[0][0]<R));
   f.panel(R,W,0,4.47,pink,ground.filter(q=>q[0][0]>=R));
   f.panel(0,W,4.47,H,s.wall,holes.filter(q=>q[0][1]>=4.47))
 }else f.panel(0,W,0,H,s.wall,holes);
 if(s.key==='mira8'){
  const g=new House(T,[[-7.8,-368.907],s.edge[0]],'ariant',m,small,marks),x=g.w/2;
  g.b(x,0,g.w,18.311,s.wall,.24,.177);g.b(x,.043,g.w,1.024,base,.42,.13);
  for(let y of [4.52,14.19,17.29,18.08])g.b(x,y,g.w,.231,C,.362,.48);
  for(let i=0;i<4;i++){
   let u=(i+.5)*g.w/4;
   for(let j=0;j<4;j++){
    let v=5.263+j*3.34;g.b(u,v,1.372,2.106,j?C:wood,.422,.134);g.b(u,v+.077,1.223,1.924,blue,.561,.044,0,'glass');g.b(u,v,.049,2,C,.606,.059);g.b(u,v+1.49,1.34,.056,C,.606,.058)
   }
   g.b(i*g.w/4,4.8,.324,9.421,C,.422,.157)
  }
  for(let u of [1.12,x,g.w-1.12]){let w=u===x?3.45:1.34;g.b(u,.92,w,2.955,iron,.461,.153);g.b(u,1.041,w-.175,2.687,blue,.62,.053,0,'glass');g.b(u,3.214,w,.076,base,.676,.075)}
  g.b(x,4.68,g.w,.279,base,.338,1.04);for(let y of [5.09,5.304,5.52])g.b(x,y,g.w,.086,iron,1.32,.074);
  for(let i=0;i<=8;i++)g.b(i*g.w/8,4.84,.069,.76,base,1.308,.094);
  if(!small){sign(g,7,1.456,4.199,1.755,.301,white,.463);sign(g,9,5.108,4.199,5.076,.303,white,.463)}
  const m8=finish(f);m8.updateMatrixWorld();const wing=finish(g);wing.updateMatrixWorld();m8.attach(wing);return m8
 }
 return finish(f)
}
