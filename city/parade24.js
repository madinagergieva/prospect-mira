import {House,attach,cream,iron,ivory,seq} from './parade.js';
import {aperture} from './pilot.js';
import {coffeeWing,mark,plate,plant,awning} from './parade22.js';
import art from './outlines-24.js';
const rose='#b96155',light='#f7d8b7',biscuit='#edc8a3',stone='#b9957f',lip='#a66752',
 pale='#ffebce',red='#b30d20',cap='#652f32',espresso='#3b211f',rail='#35282b';
const cyl=(f,x,y,h,t,b,c,z=.37)=>f.add(new f.T.CylinderGeometry(t,b,h,14).translate(x,y+h/2,z),c);
function crown(f,x,w,y,tall=false){
 const a=tall?1.29:.811;
 f.b(x,y-.21,w,.735,light,-.214,.613);
 f.profile(aperture(x,y+.398,w-.178,a+.04,a),-.209,.589,rose);
 for(const [i,c] of [cream,biscuit,pale,cap].entries()){
  const d=i*.098;
  f.arch(x,y+.438,w-.8+2*d,a-.319+d,.105,c,.32+i*.035,.19)
 }
 f.b(x,y+.386,w+.127,.082,cream,.23,.252);
 const cy=y+(tall?.498:.259),r=tall?.585:.325;
 f.disc(x,cy,r+.111,r+.111,cream,.462,.067);
 f.disc(x,cy,r,r,tall?iron:rose,.53,.044);
 f.loop(x,cy,r+.039,r+.039,.046,lip,.58,.034);
 if(tall)for(const s of [-1,1]) f.rod(x+s*.49,cy+.371,x+s*1.12,y-.101,.527,.112,pale)
}
function cornice(f,l,r){
 f.band(l,r,8.736,[[.061,.193,lip],[.095,.257,cream],[.127,.329,biscuit],[.101,.412,pale],[.108,.517,light],[.071,.564,iron],[.073,.431,cap]]);
 if(f.small)return;
 f.band(l,r,4.098,[[.058,.224,lip],[.068,.293,pale],[.123,.217,light],[.089,.316,ivory],[.063,.379,lip],[.087,.307,cream]]);
 f.band(l,r,5.105,[[.096,.179,light],[.061,.243,cream]]);
 f.band(l,r,7.94,[[.115,.222,cream],[.064,.288,ivory],[.095,.175,lip],[.073,.247,light]]);
 const n=Math.floor((r-l)/.209);
 for(let i=0;i<n;i++)f.b(l+(i+.5)*(r-l)/n,8.619,.104,.161,cream,.218,.15);
}
function pier(f,x,w,y,h){
 f.b(x,y,w-.093,h,biscuit,.212,.124);
 const n=Math.round(h/.416);
 for(let i=0;i<n;i++)f.b(x,y+i*h/n,w,h/n-.063,pale,.266,.173);
 for(const dy of [0,h-.094])f.b(x,y+dy,w+.094,.091,cream,.263,.217);
}
function archTop(f,x,w,y,h){
 f.profile(aperture(x,y,w,h+.03,h),.217,.134,'#803c33');
 f.arch(x,y,w,h,.104,light,.317,.113);
 f.arch(x,y,w+.21,h+.103,.089,cream,.375,.14);
 f.b(x,y-.078,w+.493,.102,pale,.27,.233);
}
function upstairs(f,holes,x,w,kind=''){
 const grand=kind==='portico',blind=kind==='closed',y=grand?5.017:5.299;
 const top=7.551;
 if(blind){
  f.b(x,y,w,top-y,light,.214,.101);
  f.b(x,y+.041,w-.147,top-y-.117,'#c67665',.311,.066);
  for(const s of [-1,1])f.b(x+s*(w/2+.031),y,.091,top-y,cream,.218,.217);
 }else holes.push(f.opening(x,y,w,top-y,grand?.071:0,{sash:cream,trim:grand?light:biscuit,rim:.1,split:.709}));
 if(grand){
  for(const s of [-1,1]){
   const u=x+s*(w/2+.268);
   cyl(f,u,5.01,2.651,.185,.209,cream);
   for(const [v,r] of [[5.017,.256],[5.18,.218],[7.289,.209],[7.529,.241]])cyl(f,u,v,.087,r,r,light);
   f.b(u,7.626,.508,.158,pale,.192,.452);
  }
  f.b(x,7.736,w+.994,.446,light,.209,.32);
  archTop(f,x,w+.878,8.129,.384)
 }else{
  f.b(x,4.603,w+.121,.444,'#97483f',.211,.077);
  f.b(x,4.682,w-.076,.25,light,.28,.071);
  f.b(x,4.724,w-.164,.154,pale,.347,.034);
  f.b(x,7.697,w+.305,.172,light,.213,.199);
  f.b(x,8.346,w+.118,.228,'#833732',.21,.094);
  f.b(x,8.355,w,.176,rose,.305,.036);
  const n=Math.floor(w/.155);
  for(let i=0;i<n;i++)f.b(x+w*((i+.5)/n-.5),7.863,.074,.073,ivory,.309,.071);
 }
}
function gate(f,holes,x,w,y,h,type){
 const arch=type==='arch'?.282:0;
 const tint=type==='shut'||type==='blind'?biscuit:type==='wood'?'#74372e':iron;
 const path=aperture(x,y,w,h,arch);
 holes.push(path); f.profile(path,.031,.064,tint,[],0,type==='glass'||type==='arch'?'glass':'stone');
 f.profile(aperture(x,y-.045,w+.216,h+.167,arch?arch+.06:0),.209,.122,light,[path]);
 if(type==='shut'){
  f.profile(path,.1,.042,'#432421');
  const n=Math.round(h/.09);
  for(let j=0;j<n;j++)f.b(x,y+j*h/n,w-.064,h/n-.019,'#673c31',.139,.046,0,'metal')
 }
 if(type==='blind'){
  f.b(x,y,w,.001+h,'#f0d3b8',.088,.031);
  f.b(x,y-.087,w+.27,.093,pale,.15,.259)
 }
 if(type==='arch'||type==='glass'||type==='wood'){
  if(type==='arch')f.b(x,y+h-.748,w,.068,cream,.083,.073);
  if(type!=='wood')f.steps(x,w,y);
  if(type==='wood')f.rod(x-w*.407,y+1.13,x-w*.407,y+1.426,.125,.031,lip)
 }
}
function storefront(f,holes,x,w,n){
 const y=.752,h=2.68;
 holes.push(f.opening(x,y,w,h,0,{sash:'#372526',trim:light,bars:n-1,split:.765,rim:.089}));
 for(let i=0;i<n;i++)f.b(x+w*((i+.5)/n-.5),y+h*.765+.037,w/n-(n===1?.157:.089),.521,red,.076,.076,0,'sign');
}
function stack(f,x){
 for(const [y,h,w,col] of [[9.28,.535,.631,light],[9.791,.137,.733,cream],[9.925,.061,.773,cap]]){
  f.b(x,y,w,h,col,-.405,.686)
 }
}
function portico(f,x,w){
 f.b(x,4.538,w,.294,'#914643',.132,1.335);
 f.b(x,4.799,w+.061,.082,pale,.173,1.335);
 f.b(x,4.497,w+.048,.081,espresso,.192,1.307);
 f.ironwork(x,4.882,w-.113,rail,1.419,1.024)
}
function columns(f,x){
 cyl(f,x,.034,4.479,.074,.079,'#592a28',1.33);
 for(const [y,h,r] of [[.045,.574,.122],[.598,.142,.16],[.748,.137,.116],[1.263,.093,.13],[4.04,.115,.103],[4.163,.219,.123],[4.356,.163,.189]])cyl(f,x,y,h,r,r,'#6a322c',1.33);
 f.b(x,.043,.281,.134,'#472729',1.186,.29);
}
function avenue(f,r){
 const X=p=>(p-160)*r/654,W=p=>p*r/654;
 cornice(f,0,r);
 for(const p of [177,278,397,574,694,798])stack(f,X(p));
 crown(f,X(487),3.062,9.42);
 if(f.small){f.distant(0,r,9.35,rose,7);return}
 const upper=[],lower=[];
 for(const p of [214,301,383,488,588,670,752])upstairs(f,upper,X(p),W(47),p===488?'portico':'');
 for(const p of [168,257,342,427,545,629,712,798])pier(f,X(p),.572,4.584,3.589);
 f.panel(0,r,4.315,9.36,rose,upper);
 storefront(f,lower,X(297),W(224),4);
 gate(f,lower,X(488),W(47),.435,2.556,'glass');
 archTop(f,X(488),2.214,3.61,.412);
 f.profile([[X(488)-.092,3.112],[X(488)+.092,3.112],[X(488)+.19,3.55],[X(488)-.19,3.55]],.224,.206,rose);
 for(const p of [585,671,757]){
  const y=p===671?.517:.79;
  gate(f,lower,X(p),W(62),y,3.29-y,'shut');
  if(p===671)f.steps(X(p),W(65),y);
 }
 f.panel(0,r,.013,4.315,biscuit,lower);
 for(const p of [169,430,537,628,714,799])pier(f,X(p),p===169?.58:.468,.768,2.801);
 f.base(0,X(460),.737,stone);
 f.base(X(516),X(637),.739,'#86695f');f.base(X(705),r,.739,'#86695f');
 portico(f,X(531),W(205));
 for(const u of [437,535])columns(f,X(u));
 mark(f,'burger',X(302),3.813,5.065,.626,.269,espresso);
 f.b(X(671),3.294,W(241),.257,espresso,.218,.216);
 f.b(X(671),3.394,4.21,.537,espresso,.215,.214);
 mark(f,'churchill',X(671),3.57,3.394,.886,.447,'#251c1f');
 plate(f,'24',X(165),2.761,.453);
 f.drain(r-.089,9.27,rail);
}
function lane(f){
 const X=p=>(p-30)*f.w/1244,W=p=>p*f.w/1244;
 cornice(f,0,f.w);
 for(const p of [56,153,240,409,545,657,710,826,879,996,1095,1206,1266])stack(f,X(p));
 for(const p of [320,773])crown(f,X(p),p===320?2.91:2.47,9.405);
 if(f.small){f.distant(0,f.w,9.36,rose,15);return}
 const upper=[],lower=[];
 for(const p of [94,155,216,320,427,507,587,668,773,879,963,1046,1130,1215]){
  upstairs(f,upper,X(p),W(p<240?37:47),p<240?'closed':p===320||p===773?'portico':'')
 }
 for(const p of [54,124,185,263,376,467,547,627,719,830,921,1005,1088,1172,1261]){
  pier(f,X(p),W(p===54?24:18),4.578,3.66)
 }
 f.panel(0,f.w,4.315,9.36,rose,upper);
 for(const p of [92,155]){
  const u=X(p);
  lower.push(f.opening(u,.746,W(42),2.636,0,{sash:rail,bars:0,split:0,trim:light}));
  awning(f,u,W(46),2.51,'#872335');plant(f,u,'#473d39')
 }
 gate(f,lower,X(320),W(55),.057,3.172,'wood');
 archTop(f,X(320),2.185,3.426,.449);
 for(const p of [427,507,587,668])gate(f,lower,X(p),W(46),.759,2.561,'blind');
 gate(f,lower,X(773),W(55),.523,3.091,'arch');
 for(const p of [894,974,1055,1229])storefront(f,lower,X(p),W(43),1);
 f.panel(0,f.w,.013,4.315,light,lower);
 for(const [a,b] of [[30,289],[351,744],[802,1274]])f.base(X(a),X(b),.708,stone);
 for(const [a,b] of [[40,68],[117,130],[179,249],[264,285],[354,378],[389,399],[455,480],[535,559],[615,639],[696,706],[716,738],[807,832],[845,867],[920,947],[1001,1028],[1082,1202],[1256,1269]]){
  pier(f,X((a+b)/2),W(b-a),.748,2.705)
 }
 for(const p of [92,155,216,427,507,587,668])f.b(X(p),3.742,W(p<240?42:49),.297,rose,.218,.087);
 for(const p of [37,253,384,710,838,1270])f.drain(X(p),9.304,rail);
 f.b(X(773),4.705,3.026,.192,pale,.164,1.165);
 f.ironwork(X(773),4.895,2.873,iron,1.26,.899);
 for(const d of [-1,1])f.b(X(773)+d*1.05,4.358,.186,.397,biscuit,.202,.819);
 mark(f,'burger',X(1049),3.817,5.588,.625,.273,espresso);
 const u=X(44),y=3.812,w=1.332;
 f.b(u,y-.115,.154,.27,rail,.204,.451);
 f.disc(u,y,.714,.714,'#600d1a',.559,.139);
 f.disc(u,y,.647,.647,'#ffeed8',.7,.017);
 for(const [i,[k,c]] of [['siria','#21171a'],['green','#48750d'],['red','#bc0427'],['orange','#f8a30b']].entries()){
  f.text(k,u,y,w,w,c,.72+i*.012,.012)
 }
}
function turret(f){
 const w=f.w,x=w/2;
 cornice(f,0,w);crown(f,x,3.422,9.441,true);
 if(f.small){f.distant(0,w,9.36,rose,1);return}
 const low=[],high=[];
 gate(f,low,x,1.73,.463,2.738,'glass');
 archTop(f,x,2.292,3.654,.379);
 upstairs(f,high,x,1.544,'portico');
 f.panel(0,w,.014,4.315,biscuit,low);
 f.panel(0,w,4.315,9.36,rose,high);
 for(const u of [.213,w-.213])pier(f,u,.538,.018,8.623);
 for(const u of [0,w]){
  cyl(f,u,.006,9.34,.265,.265,light,.187);
  for(const [v,h,r,c] of [[.014,.732,.301,stone],[4.118,.329,.347,cream],[8.896,.363,.446,cream],[9.267,.083,.47,cap]])cyl(f,u,v,h,r,r,c,.159)
 }
 // The gallery bows outward across the chamfer. Only one door and one railing on the corner.
 const z=u=>1.582-.671*((u-x)/x)**2;
 const contour=[[0,.139],[w,.139],...seq(25,i=>[w*(1-i/24),z(w*(1-i/24))])];
 for(const [y,d,c] of [[4.739,.21,biscuit],[4.819,.081,cream],[4.883,.064,rail]]){
  const s=new f.T.Shape();contour.forEach(([u,v],i)=>i?s.lineTo(u,v):s.moveTo(u,v));s.closePath();
  f.add(new f.T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).rotateX(Math.PI/2).translate(0,y,0),c)
 }
 for(let i=0;i<=22;i++){
  const u=w*i/22,v=z(u)-.051;
  f.bar([u,4.88,v],[u,5.923,v],i%11?.029:.05,rail,7);
  if(i)for(const y of [4.914,5.857,5.928])f.bar([u-w/22,y,z(u-w/22)-.051],[u,y,v],.039,rail,7);
  if(!i||i===22){
   for(const y of [4.914,5.857,5.928])f.bar([u,y,.28],[u,y,v],.046,rail,7);
   for(const a of [.41,.63])f.bar([u,4.89,a],[u,5.91,a],.033,rail,6)
  }
 }
 for(const u of [x-.971,x,x+.971])f.loop(u,5.362,.185,.371,.026,rail,z(u)-.016,.032,'metal')
}
export function create(T,s,L,m,small){
 const house=(edge,k)=>new House(T,edge,k,m,small,art);
 const f=house(L.edge,s.key),side=house(L.sides[0],'mira24-side'),corner=house(L.sides[1],'mira24-corner');
 const joint=18.876;
 avenue(f,joint);coffeeWing(f,joint,f.w);lane(side);turret(corner);
 attach(f,side);attach(f,corner);return f.finish()
}
