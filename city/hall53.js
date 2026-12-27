import {make,seq,clay,sun,rust,shade,slate,stone,oak,silver,ivory,sign,shell,bands,base,pier,lintel,diamond} from './hall-common.js';
import {portal,vault} from './hall-gate.js';
export {addPhysics} from './hall-gate.js';
const red='#853228',honey='#eeb260',gilt='#ffd993',green='#303c34';
function crest(f,x,main){
 const y=main?12.78:12.027,w=main?2.54:1.75;
 f.brick(x,11.02,w,y-10.934,clay,-.229,.599);
 f.disc(x,y,w*.409,w*.414,rust,-.179,.58);
 f.arch(x,y,w*.729,w*.36,.167,sun,-.217,.714);
 f.arch(x,y,w*.729+.305,w*.36+.158,.075,slate,-.256,.804);
 for(const d of [-1,1]){
  const u=x+d*(w*.5-.122);
  f.brick(u,11.06,.312,y-11.031,sun,.322,.151);
  f.b(u,y-.175,.396,.193,rust,.282,.242);
  f.b(u,y,.477,.076,slate,-.247,.799);
  const a=x+d*(main?1.69:w*.5),b=x+d*(main?3.994:1.788);
  if(main){
   f.profile([[a,11.031],[a,12.129],[b,11.159],[b,11.031]],-.153,.48,clay,[],0,'brick');
   f.rod(a,12.129,b,11.159,.357,.113,slate);
   f.rod(a,11.869,b-d*.354,11.039,.379,.078,sun)
  }else{
   f.brick((a+b)/2,11.031,Math.abs(b-a),.363,clay,-.082,.405);
   f.profile([[a,11.351],[a,11.905],[a+.15*d,11.656],[b-.11*d,11.473],[b,11.346]],-.082,.405,sun)
  }
 }
 function pin(u,b){
  for(const [dy,v,h,c] of [[0,.61,.12,rust],[.11,.481,.296,clay],[.401,.341,.23,sun],[.62,.492,.078,slate]])
   f.b(u,b+dy,v,h,c,-.183,.547);
  f.add(new f.T.CylinderGeometry(.009,.139,.631,5).translate(u,b+.99,.107),silver)
 }
 pin(x,y+w*.39-.352);
 if(main)for(const d of [-1,1]){
  const u=x+d*2.824;
  f.brick(u,11.437,.526,.382,rust,-.122,.421);
  pin(u,11.812)
 }
 if(f.small)return;
 f.b(x,11.149,w-.752,y-11.228,shade,.373,.057);
 f.brick(x,11.219,w-.911,y-11.361,clay,.423,.053);
 if(main){
  f.loop(x,11.956,.313,.32,.067,shade,.473,.073);
  for(const d of [-1,1])for(const k of [-1,1])f.rod(x+.219*d,11.956+.224*k,x+d*.657,11.956+.543*k,.487,.062,shade);
  f.disc(x,y+.213,.466,.582,shade,.402,.084);
  f.loop(x,y+.213,.444,.55,.097,sun,.488,.104);
  f.disc(x,y+.213,.327,.411,clay,.488,.07)
 }else{
  f.arch(x,y,.984,.361,.054,shade,.411,.077);
  f.b(x,y-.05,1.52,.092,sun,.416,.116)
 }
}
function timber(f,x,w){
 f.b(x,.361,w,2.77,'#97502c',.033,.073);
 f.b(x,3.126,w,.703,honey,.032,.107);
 for(const d of [-1,1]){
  f.b(x+d*w*.246,3.196,w*.438,.554,slate,.139,.015,0,'glass');
  const u=x+d*w*.249;
  f.b(u,.396,w*.486,2.728,honey,.101,.079);
  for(const [y,h] of [[.539,.515],[1.177,1.086],[2.402,.589]]){
   f.b(u,y,w*.371,h,'#bd7735',.172,.046);
   f.b(u,y+.041,w*.371-.074,h-.076,gilt,.214,.022);
   f.b(u,y+.087,w*.371-.155,h-.159,honey,.234,.021)
  }
  f.rod(x+d*.106,1.388,x+d*.106,1.721,.283,.033,'#835130')
 }
 f.b(x,3.077,w+.081,.098,gilt,.129,.113)
}
function balcony(f,x){
 f.b(x,5.092,7.035,.312,'#d7bda0',.18,1.469);
 f.b(x,5.337,7.14,.093,ivory,.144,1.569);
 f.b(x,5.041,6.875,.079,'#a58975',.204,1.368);
 const color='#5f5551';
 for(const d of [-1,1]){
  const u=x+d*2.99-.234;
  f.bar([u,.071,1.467],[u,5.104,1.467],.186,'#e1c6a9',12);
  for(const [y,h,w] of [[.038,.09,.474],[.125,.089,.37],[.218,.17,.29],[.392,.46,.227],[.842,.093,.263],[4.695,.16,.245],[4.861,.113,.344],[4.97,.112,.45]])
   f.bar([u,y,1.467],[u,y+h,1.467],w,'#dbc2a6',10)
 }
 for(const y of [5.47,6.294,6.504])f.b(x,y,6.81,.059,color,1.515,.061);
 if(f.small)return;
 for(let i=0;i<33;i++){
  const u=x+(i-16)*.211;
  if(i<14||i>18)f.b(u,5.43,i%8?.031:.061,1.107,color,1.519,.041);
  else if(i!==16)f.b(u,5.43,.031,1.107,silver,1.521,.045)
 }
 f.loop(x,5.95,.162,.377,.035,ivory,1.558,.038);
 for(const d of [-1,1]){
  const u=x+d*3.395;
  for(let i=0;i<7;i++)f.b(u,5.43,.046,1.103,color,.234+i*.199,.039);
  for(const y of [5.47,6.294,6.504])f.b(u,y,.058,.056,color,.222,1.337)
 }
}
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small),w=f.w,X=p=>(p-15)*w/644,{x,r}=portal(w);
 // A narrow return closes the original survey gap against the end of no. 51.
 f.brick(-.198,.016,.544,10.965,clay,-.647,.842);
 f.b(-.208,10.971,.531,.119,slate,-.652,.957);
 f.b(-.207,.008,.509,.678,stone,.186,.121);
 if(!small){
  for(let i=0;i<20;i++)f.brick(-.184,.699+.494*i,.465,.454,rust,.178,.098);
  for(const y of [5.193,5.417,10.463,10.718])f.b(-.189,y,.502,.134,sun,.182,.238)
 }
 shell(f,s,1,{x,r});vault(f);balcony(f,X(357));
 for(const p of [167,357,548])crest(f,X(p),p===357);
 if(small){
  f.distant(0,x-r,11.03,clay,6,sun,oak);f.distant(x+r,w,11.03,clay,6,sun,ivory);f.b(x,5.183,2*r,5.861,clay);
  return f.finish()
 }
 const holes=[[],[]],up=[];
 const doors=[[x-r,x+r]];
 for(const [p,size,k] of [[59,41],[140,43,'entry'],[196,43,'entry'],[268,42],[400,25,'gate'],[457,28],[490,26,'shutter'],[525,26],[560,25],[598,31,'shutter'],[635,28]]){
  const u=X(p),v=size*w/644,y=k==='entry'?.366:k?.125:.722,h=3.838-y;
  const hole=[[u-v/2,y],[u+v/2,y],[u+v/2,3.838],[u-v/2,3.838]];
  if(k){
   holes[+(u>x)].push(hole);doors.push([u-v/2,u+v/2]);
   if(k==='entry')timber(f,u,v);
   if(k==='shutter'){
    f.b(u,y,v,h,'#752829',.019,.136);
    for(let i=0;i<43;i++)f.b(u,y+h*i/43,v-.057,h/43-.009,'#923535',.154,.025);
    f.b(u,y,v,.082,slate,.111,.084)
   }
   if(k==='gate'){
    f.b(u,y,v,h,'#242329',.02,.051);
    for(let i=0;i<=10;i++)f.b(u-v*.464+v*.0928*i,y,.038,h,green,.097,.083);
    for(const dy of [0,.483,1.37,2.617,3.52])f.b(u,y+dy,v,.091,green,.117,.086)
   }
  }else holes[+(u>x)].push(f.opening(u,y,v,h,0,{trim:false,bars:p<300?1:0,sash:p<300?'#332826':'#482b27',split:.735}));
  if(p!==400){
   f.brick(u,3.852,v+.111,.422,clay,.206,.099);
   for(let i=-2;i<=2;i++)f.profile([[u+i*v*.19-.05,3.869],[u+i*v*.19+.05,3.869],[u+i*v*.216+.061,4.264],[u+i*v*.216-.061,4.264]],.294,.048,i?rust:sun)
  }
 }
 let last=0;
 for(const [l,b] of doors.sort((a,b)=>a[0]-b[0])){base(f,last,l);last=b}
 base(f,last,w);
 for(let i=0;i<3;i++)f.b(X(168),.021+i*.117,7.21-i*.14,.12,i===2?'#735f55':'#4c403b',.038,1.149-i*.295);
 for(const [l,b] of [[0,X(35)],[X(83),X(115)],[X(222),X(244)],[X(292),x-r],[X(415),X(440)],[X(473),X(476)],[X(505),X(510)],[X(540),X(545)],[X(575),X(581)],[X(616),X(619)],[X(651),w]])
  for(let i=0;i<7;i++)f.brick((l+b)/2,.713+i*.493,b-l,.446,clay,.208,.09);
 for(const p of [59,106,151,191,231,270,329,386,444,484,525,560,598,636]){
  const u=X(p),arched=p===329||p===386,y=arched?5.401:5.979,v=(arched?31:p===59||p===106||p===484?29:26)*w/644;
  const h=(arched?9.063:8.489)-y;
  up.push(f.opening(u,y,v,h,arched?.78:0,{trim:false,sash:arched?red:p<300?oak:ivory,bars:1,split:arched?.69:.704}));
  f.b(u,y-.057,v+.196,.076,arched?red:sun,.187,.241);
  for(const d of [-1,1]){
   const j=u+d*(v/2+.087);
   f.brick(j,y,.146,h-(arched?.775:0),sun,.203,.13);
   f.b(j,y,.193,.191,clay,.203,.173)
  }
  if(arched){
   f.arch(u,8.283,v,.777,.132,sun,.206,.205);f.arch(u,8.283,v+.32,.941,.144,rust,.211,.14);
   f.disc(u,9.485,.217,.228,rust,.257,.122);f.loop(u,9.485,.204,.218,.048,sun,.365,.095);
   f.arch(u,8.974,v+.592,.884,.091,sun,.231,.141)
  }else lintel(f,u,8.489,v,![106,231,484,598].includes(p))
 }
 f.wall(0,x-r,.006,5.177,clay,holes[0]);f.wall(x+r,w,.006,5.177,clay,holes[1]);
 f.wall(0,w,5.177,10.971,clay,up);
 for(const [a,b] of [[0,X(291)],[X(423),w]])bands(f,a,b,!a);
 f.b(X(153),4.277,X(291),.066,sun,.208,.116);
 for(const p of [23,298,357,416])pier(f,X(p),p===23?.638:.688,p===357?5.454:5.068,10.736);
 for(const p of [106,231,484,598]){
  const u=X(p);
  f.b(u,9.663,.811,.48,shade,.216,.062);
  f.b(u,9.699,.699,.378,'#282630',.278,.036);
  f.b(u,9.627,.899,.085,sun,.205,.152)
 }
 for(const [y,h,c,d] of [[10.122,.145,sun,.207],[10.289,.123,rust,.339],[10.438,.229,clay,.414],[10.691,.197,sun,.488],[10.889,.137,slate,.548]])
  f.b(X(357),y,X(426)-X(288),h,c,.21,d);
 for(const p of [298,357,416]){
  for(let i=0;i<4;i++)f.brick(X(p),9.705+.209*i,.84+.092*i,.172,sun,.402,.156+.048*i)
 }
 // The enamel signs sit in the clear fascia between the two string courses.
 sign(f,3,X(170),4.804,5.16,.332);
 sign(f,4,X(312),2.884,1.225,.309);
 sign(f,5,X(430),3.051,1.067,.311);
 sign(f,6,X(430),2.518,.841,.31);
 f.drain(w-.105,11.168,silver);
 return f.finish()
}
