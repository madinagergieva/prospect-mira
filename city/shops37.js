import {make,attach,seq,aperture,post,ledge,balcony,surround,shopGlass,plinth,mark,chalk,stone,rail,cream,sash} from './shops-common.js';
const blush='#ea928b', coral='#d87571',ivory='#f6e2d5',apricot='#eabd99',buff='#ecd1b9',claret='#722f3a';
function crown(f,x,w,h,pink=false){
 const v=11.412,t=pink?blush:cream;
 f.b(x,v-.199,w,.441,t,.03,.484);
 f.profile(aperture(x,v,w,.203+h,h),.063,.346,ivory);
 f.arch(x,v+.203,w,h,.118,chalk,.28,.266);
 f.arch(x,v+.203,w-.26,h-.13,.059,buff,.402,.074);
 f.arch(x,v+.197,w+.226,h+.103,.04,pink?'#973635':rail,.159,.334);
 if(pink){
  f.disc(x,v+.337,.402,.391,coral,.407,.071);
  f.loop(x,v+.338,.426,.418,.072,chalk,.458,.128)
 }else{
  f.b(x,v+.033,w*.582,.328,cream,.404,.072);
  surround(f,x,v+.099,w*.59,.336,chalk,.497,.055);
  f.b(x,v+.172,w*.458,.14,ivory,.499,.076);
  for(const d of [-1,1])f.b(x+d*w*.342,v+.187,.141,.231,chalk,.423,.127)
 }
 for(const d of [-1,1]){
  f.b(x+d*w*.464,v-.143,.236,.361,chalk,.283,.271);
  f.b(x+d*w*.464,v+.196,.318,.08,buff,.261,.341)
 }
}
function bands(f,l,r,pink=false){
 const w=r-l,x=(l+r)/2;
 for(const [y,d] of [[5.205,.327],[5.501,.224],[10.113,.214],[10.763,.301],[11.216,.424]])ledge(f,l-.012,r+.012,y,chalk,d);
 f.b(x,11.347,w,.207,pink?'#973739':ivory,.027,.378);
 f.b(x,11.513,w,.083,pink?'#87342f':'#595058',-.106,.569);
 const n=Math.floor(w/.258);
 for(let i=0;i<n;i++)f.b(l+w*(i+.5)/n,10.48,.142,.19,ivory,.218,.153);
 for(let i=0;i<Math.round(w/2.04);i++){
  const t=w/Math.round(w/2.04),u=l+(i+.5)*t;
  f.b(u,10.948,t*.708,.129,pink?coral:buff,.23,.077)
 }
}
function tall(f,holes,x,y,w,round,door=false,flank=false){
 const v=8.973,a=round?.795:.303,top=v+a;
 holes.push(f.opening(x,y,w,top-y,a,{split:(8.53-y)/(top-y),rim:.093,trim:chalk,sash}));
 f.arch(x,v,w+.23,a+.112,.071,cream,.311,.09);
 f.arch(x,v,w+.354,a+.166,.05,chalk,.313,.144);
 for(const d of [-1,1]){
  const u=x+d*(w/2+.116);
  f.b(u,y-.016,.117,v-y,ivory,.254,.116);
  for(const yy of [y+.12,v-.068])f.b(u,yy,.226,.125,chalk,.23,.191);
  f.b(u,v-.279,.087,.198,buff,.325,.059)
 }
 if(flank){
  f.b(x,9.917,w+.626,.135,ivory,.245,.21);
  f.b(x,10.015,w+.804,.085,chalk,.227,.303)
 }
 if(!door){
  f.b(x,5.75,w+.126,.443,flank?buff:'#f3d9bf',.22,.038);
  surround(f,x,5.75,w+.126,.443,chalk,.253)
 }
}
function rostics(f,r){
 const holes=[],upper=[],doors=[];
 const loc=[.074,.159,.243,.36,.445,.529,.614,.697,.805,.875,.946];
 for(let i=0;i<11;i++){
  const x=r*loc[i],round=i<3||i>7;
  tall(f,upper,x,i===5?5.736:6.582,i>7?1.171:1.324,round,i===5);
  const door=i===7||i===10,w=door?(i===7?1.986:1.409):i>7?1.178:1.404;
  if(i<4){
   holes.push(aperture(x,1.001,w,3.027));
   f.b(x,1.001,w,3.027,'#bcd6e2',.021,.038);
   surround(f,x,.938,w+.164,3.166,chalk,.216,.118)
  }else shopGlass(f,holes,x,door?.46:1.001,w,door?3.472:3.027,chalk,door,0,i===10);
  if(door)doors.push([x,w]);
  if(i<4||i===5||i===6)f.b(x,4.075,w+.481,.194,ivory,.222,.086)
 }
 f.panel(-.014,r,.014,5.241,apricot,holes);
 f.panel(-.014,r,5.241,11.552,ivory,upper);
 plinth(f,0,r,.825,doors,'#b99f8b');
 for(let i=0;i<7;i++){
  const y=1+i*.487;
  let u=0;
  for(const [j,t] of loc.entries()){
   const x=r*t,v=(j===7?1.986:j>7&&j!==10?1.178:1.41)*.5+.112;
   f.b((u+x-v)/2,y,x-v-u,.023,'#bd9276',.219,.017);u=x+v
  }
  f.b((r+u)/2,y,r-u,.023,'#bd9276',.219,.017)
 }
 bands(f,0,r);
 for(const t of [.014,.298,.749,.989]){
  const x=t*r;
  f.b(x,5.639,.299,4.498,cream,.219,.119);
  for(const y of [5.696,9.79,10.167])f.b(x,y,.425,.216,chalk,.25,.191)
 }
 for(const t of [.159,.529,.875])crown(f,r*t,t===.529?3.825:2.676,t===.529?1.096:.861);
 balcony(f,r*loc[5],5.694,4.577,1.04,chalk,1);
 mark(f,1,r*loc[7],4.584,4.053,.267,'#9b0622');
 f.drain(.258,11.467,'#817775')
}
function boutique(f,l){
 const w=f.w-l,holes=[],upper=[],doors=[],t=w/5;
 for(let i=0;i<5;i++){
  const x=l+(i+.5)*t;
  for(const d of [-1,1]){
   const u=x+d*t*.187,y=i===2?5.733:6.406;
   upper.push(f.opening(u,y,1.413,9.34-y,.287,{sash:chalk,rim:.113,trim:ivory,split:(8.673-y)/(9.34-y)}));
   f.arch(u,9.053,1.692,.416,.091,chalk,.309,.135);
   f.arch(u,9.053,1.846,.496,.046,cream,.344,.159);
   if(i!==2){
    f.b(u,5.721,1.477,.429,coral,.216,.049);
    surround(f,u,5.725,1.498,.441,chalk,.25,.051)
   }
  }
  const u=l+i*t;
  for(const a of i===4?[u,u+t]:[u]){
   f.b(a,5.661,.19,4.306,ivory,.223,.118);
   f.b(a,9.826,.318,.199,chalk,.24,.186)
  }
 }
 const end=f.w-3.277,step=(end-l)/4;
 for(let i=0;i<4;i++){
  const x=l+(i+.5)*step,d=i===2,sw=step*(d?.577:.769);
  shopGlass(f,holes,x,d?.403:.689,sw,d?3.253:2.967,'#ecd3ca',d);
  if(d)doors.push([x,sw]);
  f.b(x,3.892,step*.842,.866,claret,.23,.229);
  f.b(x,4.729,step*.866,.053,'#aa5960',.254,.26);
  mark(f,4,x,4.324,3.027,.466,chalk);
 }
 for(let i=0;i<=4;i++){
  const x=l+i*step+(i===0?.361:0);
  for(const [y,h] of [[.775,.613],[1.545,2.117],[4.02,.58]]){
   f.b(x,y,i?.696:.498,h,coral,.222,.035);
   surround(f,x,y,i?.716:.517,h,chalk,.247,.057)
  }
 }
 const u=f.w-1.602;
 f.panel(l,end+.377,.014,5.241,blush,holes);
 f.panel(l,f.w+.008,5.241,11.554,blush,upper);
 const inset=[];
 shopGlass(f,inset,u,.344,1.489,3.539,chalk,true,.549,true);
 f.panel(end+.377,f.w+.008,.014,5.241,ivory,inset);
 f.arch(u,3.334,1.788,.717,.099,chalk,.318,.177);
 doors.push([u,1.489]);plinth(f,l,f.w,.57,doors,'#a58178');
 mark(f,5,u,4.547,1.331,.307,rail);
 bands(f,l,f.w,true);
 balcony(f,l+w/2,5.723,4.847,1.139,ivory,1);
 for(const j of [.717,3.64])crown(f,l+t*j,2.239,.827,true);
 for(const j of [0,1.309,2.867,4.929]){
  const x=l+t*j;f.b(x,11.289,.753,.59,ivory,.012,.458);
  f.b(x,11.862,.976,.14,chalk,-.183,.746)
 }
 f.drain(l-.086,11.49,'#985957')
}
function lane(f){
 const w=f.w,l=w-20.237,up=[],lo=[],doors=[];
 for(let i=0;i<6;i++){
  const x=l+3.377+i*2.822;
  tall(f,up,x,6.369,1.531,true,false,true);
  if(i<5)f.stroke(seq(11,k=>[x+1.068+.069*k,9.507+.161*Math.sin(k*Math.PI/10)]),.34,.067,chalk)
 }
 f.profile(aperture(l+1.089,6.443,1.132,3.211,.573),.225,.115,ivory,[aperture(l+1.089,6.538,.947,3.014,.494)]);
 for(let i=0;i<6;i++){
  const x=l*(i+.5)/6;
  tall(f,up,x,6.369,1.531,true,false,true);
  shopGlass(f,lo,x,.932,1.637,3.022,chalk)
 }
 for(const [x,a,y,h] of [[l+3.596,1.571,.526,3.745],[w-6.517,1.741,.873,2.151]]){
  shopGlass(f,lo,x,y,a,h,'#d7c3b0',true,0,true);doors.push([x,a])
 }
 f.panel(-.01,w+.01,.015,5.24,'#edc3a6',lo);
 f.panel(-.01,w+.01,5.24,11.557,ivory,up);
 plinth(f,0,w,.895,doors);bands(f,0,w);
 for(const [x,a] of [[l+1.342,1.478],[l+5.731,1.742],[l+8.66,2.697],[w-2.674,2.746]])surround(f,x,1.108,a,3.4,ivory,.224,.254);
 const x=w-6.817,b=12.273;
 f.b(x,.014,b,.883,stone,.27,1.367);
 f.b(x,.866,b+.171,.094,chalk,.24,1.482);
 for(const d of [-1,1])post(f,x+d*(b/2-.312),.951,2.458,1.507,.061,rail);
 for(let i=0;i<7;i++)f.b(x-b/2+.317+i*.513,.941,.044,.762,rail,1.59,.058);
 f.b(x-b/2+1.854,1.702,3.247,.054,rail,1.571,.082);
 f.add(new f.T.BoxGeometry(b+.061,.105,1.852).rotateX(.426).translate(x,4.487,1.062),'#593347');
 for(const d of [-1,1]){
  const side=new f.T.Shape();side.moveTo(.21,4.104);side.lineTo(.22,4.879);side.lineTo(1.903,4.104);side.closePath();
  f.add(new f.T.ExtrudeGeometry(side,{depth:.048,bevelEnabled:false}).rotateY(-Math.PI/2).translate(x+d*b/2,0,0),'#4d2839')
 }
 f.b(x,3.334,b+.06,.831,'#512537',.21,1.682);
 f.b(x,3.319,b+.099,.068,rail,.256,1.685);
 mark(f,3,x+.24,3.766,4.512,1.903,'#641f2b',.614);
 for(const u of [.213,l-.104,w-.411])f.drain(u,11.213,'#87828a');
 f.b(w-.691,5.822,1.049,1.049,rail,.498,.144);
 mark(f,2,w-.691,6.347,.991,.649,rail)
}
export function create(T,s,L,m,small){
 const f=make(T,s.edge,s.key,m,small),side=make(T,L.sides[0],'marakana',m,small);
 const r=f.w*.521;
 if(small){
  f.distant(0,r,s.h,ivory,11);f.distant(r,f.w,s.h,blush,10);side.distant(0,side.w,s.h,ivory,12)
 }else{rostics(f,r);boutique(f,r);lane(side)}
 attach(f,side);return f.finish()
}
