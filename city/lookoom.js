import {attach,seq} from './parade.js';
import {house,door,grid,ledge,triangle,post,fence,balcony,cone,badge,sweep,rail,pale,gilt} from './west.js';
import {plant} from './parade22.js';
const blush='#e2ae98',terra='#c58977',rose='#e8b59f',lip='#995e50',cream='#ffe6cd',wine='#ad3432',base='#83564c',copper='#753d36';
function canopy(f,x,w,wide=false){
 const n=wide?19:w>2?11:7,u=w/n;
 for(let i=0;i<n;i++){
  const a=x-w/2+u*(i+.5),c=i%2?'#ffdda0':wine;
  const s=new f.T.Shape();
  s.moveTo(.23,0);s.lineTo(.23,.887);
  s.bezierCurveTo(.878,.887,1.071,.545,1.071,0);
  s.closePath();
  f.add(new f.T.ExtrudeGeometry(s,{depth:u+.001,bevelEnabled:false,curveSegments:8}).rotateY(-Math.PI/2).translate(a+u/2,3.224,0),c);
  f.b(a,3.088,u,.175,c,1.019,.063);
  f.disc(a,3.086,u*.497,.098,c,1.024,.059);
  f.b(a,3.241,u,.026,'#e4ad73',1.081,.017)
 }
}
function hedge(f,x,w){
 f.b(x,.047,w,.411,'#7e7849',.48,.637);
 f.b(x,.427,w+.067,.074,'#a5a062',.462,.667);
 f.b(x,.5,w-.075,.263,'#465522',.507,.575);
 for(let i=0;i<Math.floor(w*11);i++){
  const u=x+(w-.236)*((i*.618)%1-.5),y=.69+.107*Math.sin(i*12.69+x);
  const c=['#4a641c','#657d24','#869529','#a8a43c','#546b1e'][i%5];
  f.add(new f.T.CylinderGeometry(.123,.164,.265,6).rotateX(i*.632).rotateZ(i*.735).translate(u,y,.814+.141*Math.cos(i*2.7)),c)
 }
}
function upper(f,holes,x,b,wing=false){
 const W=Math.min(2.263,b*(wing?.482:.613)),top=9.229;
 holes.push(f.opening(x,6.634,W,top-6.634,.089,{sash:pale,trim:cream,split:.686,rim:.077}));
 if(wing)return;
 f.profile([[x-.083,9.24],[x+.084,9.24],[x+.241,10.031],[x-.234,10.031]],.223,.185,cream);
 f.b(x,10.014,.563,.082,pale,.251,.21);
 f.b(x,5.808,W+.139,.617,terra,.217,.092);
 for(let k=-1;k<=1;k++){
  const u=x+k*.285;
  for(const d of [-1,1])f.rod(u-.119,6.132-.123*d,u+.119,6.132+.123*d,.349,.064,pale)
 }
 for(const v of [5.733,6.472])f.b(x,v,W+.203,.083,cream,.19,.199);
}
function pillar(f,x,h=10.4){
 if(h>6){
  f.b(x,5.561,.342,4.708,rose,.2,.173);
  for(let i=0;i<11;i++)f.b(x,5.638+i*.392,.376,.362,rose,.351,.119);
  for(const v of [5.607,9.816])f.b(x,v,.445,.069,cream,.307,.234);
  return
 }
 f.b(x,.04,.371,h,rose,.2,.174);
 for(let i=0;i<Math.floor(h/.396);i++)f.b(x,.052+i*.396,.424,.373,rose,.361,.121);
 for(const y of [.024,4.261,5.252,9.91])f.b(x,y,.558,.142,cream,.32,.231)
}
function attic(f,x,w,spire=true){
 f.b(x,10.231,w,.799,blush,-.365,.738);
 for(const d of [-1,1])f.b(x+d*(w/2-.117),5.562,.184,5.078,cream,.194,.193);
 f.disc(x,11.132,.857,.858,rose,.094,.291);
 f.arch(x,11.09,1.539,.798,.12,cream,.317,.177);
 f.disc(x,11.14,.47,.47,cream,.412,.098);
 f.disc(x,11.14,.341,.341,rail,.511,.054, 'glass');
 f.loop(x,11.14,.365,.365,.053,lip,.568,.032);
 f.b(x,11.721,.725,.701,rose,-.4,.849);
 for(const d of [-1,1]){
  f.b(x+d*.344,11.671,.123,.737,cream,.366,.172);
  f.b(x+d*(w/2-.224),10.321,.362,.765,rose,-.309,.772);
  f.b(x+d*(w/2-.224),11.04,.52,.105,pale,-.345,.877)
 }
 ledge(f,x-.552,x+.552,12.396,cream,.429);
 if(spire){
  cone(f,x,12.519,.116,.087,.363,.217,copper);
  cone(f,x,12.733,.116,.016,.093,.691,gilt)
 }
 f.arch(x,9.726,1.258,.557,.12,cream,.244,.157);
 f.arch(x,9.692,.871,.394,.071,cream,.255,.135);
 f.disc(x,10.446,.112,.112,gilt,.359,.109)
}
function ledges(f,w,side){
 for(const [v,c,d] of [[side?4.125:4.353,blush,.241],[5.488,cream,.383],[9.81,blush,.314],[10.61,cream,.449],[10.859,blush,.531]])ledge(f,v>9.7?w*.082:-.03,v>9.7?w*.918:w+.03,v,c,d);
 f.b(w/2,10.23,w,.557,blush,-.153,.406);
 const n=Math.floor(w/.211);
 if(!f.small)for(let i=0;i<n;i++)f.b((i+.5)*w/n,10.297,.113,.238,cream,.233,.133);
}
function entry(f,holes,x,w,shop){
 const h=shop?.578:.365;
 door(f,holes,x,w,h,3.261-h,'#3a3030',!shop);
 f.steps(x,w+(shop?1.291:.31),h,shop?4:3);
 if(shop)for(const d of [-1,1]){
  const u=x+d*(w/2+.563);
  for(let i=0;i<4;i++){
   const z=.42+i*.241,y=.496-i*.113;
   post(f,u,y,.672,z,.097,cream);
   cone(f,u,y+.208,z,.137,.078,.199,pale)
  }
  f.bar([u,1.265,.28],[u,.749,1.273],.154,cream,8);
  f.b(u,.035,.311,.749,cream,1.124,.301)
 }
}
function wing(f,side){
 const w=f.w,lo=[],up=[],a=side?w*.079:2.182,b=(w-2*a)/9;
 if(f.small)f.distant(0,w,10.36,blush,11,cream);
 else{
  // End bays frame three triplets along the avenue, four and five on the lane.
  for(let i=0;i<9;i++)upper(f,up,a+b*(i+.5),b);
  for(const x of [a*.5,w-a*.5])upper(f,up,x,a,true);
  for(const x of [a,a+b*(side?4:3),a+b*6,w-a])pillar(f,x);
  if(!side){
   const x=a+b*4.5;
   balcony(f,x,5.614,b*2.19,1.157,blush,3);
   door(f,lo,a*.5,1.263,.132,2.911,'#795446',false);f.steps(a*.5,1.326,.132,1);
   for(const u of [a*.5-.342,a*.5+.342])grid(f,lo,u,3.47,.426,.703,1,1,rail);
   const ow=(w-a)*.271,mid=w*.5;
   const left=a+.092,right=w-.072,il=a+ow*1.074,ir=2*mid-il;
   for(const [l,r,n] of [[left,il,3],[ir,right,4]]){
    const t=(r-l)/n;
    for(let i=0;i<n;i++){
     const u=l+t*(i+.5);grid(f,lo,u,.686,t*.761,2.518,1,1,rail);
     canopy(f,u,t*.855);hedge(f,u,t*.826);
     f.b(u,.033,t-.02,.617,base,.211,.119)
    }
    f.text(10,(l+r)/2,4.846,Math.min((r-l)*.781,3.047),.43,'#fff7eb',.371,.053)
   }
   entry(f,lo,mid,2.007,false);
   canopy(f,mid,ir-il-.137,true);
   badge(f,9,mid,4.856,Math.min(ir-il-.31,4.29),.423,'#59443b',.646);
   for(const u of [il,ir]){
    f.b(u,.03,.225,5.383,rose,.207,.159);
    f.b(u,4.234,.383,.18,cream,.282,.198)
   }
   for(const d of [-1,1])plant(f,mid+d*1.599,'#d7ad8a')
  }else{
   const split=w*.394,N=3,step=split/N;
   for(let i=0;i<N;i++){
    const u=(i+.5)*step;
    grid(f,lo,u,.697,step*.713,2.483,1,1,rail);
    canopy(f,u,step*.788);
    hedge(f,u,Math.min(2.579,step*.54));
    f.b(u,.039,step-.009,.61,base,.218,.088)
   }
   const x=(w+split)/2,group=w-split;
   entry(f,lo,x,Math.min(3.564,group*.154),true);
   for(const d of [-1,1])for(const offset of [.205,.391]){
    const u=x+d*group*offset,W=group*.146;
    grid(f,lo,u,.74,W,2.882,1,1,rail);
    f.b(u,.622,W+.176,.103,cream,.21,.206);
    f.b(u,.022,W+.833,.593,base,.21,.096)
   }
   // The grocery fascia sits on the lane, over the glazed bays and the stair.
   const aw=4.074,bw=3.831;
   badge(f,11,x-aw*.5-.146,4.799,aw,.429,'#134623');
   badge(f,12,x+bw*.5+.146,4.799,bw,.429,'#16441f');
   for(const u of [split,w-.287])pillar(f,u,5.229)
  }
  f.panel(-.012,w+.021,.009,5.413,blush,lo);
  f.panel(-.012,w+.021,5.413,10.351,rose,up)
 }
 ledges(f,w,side);
 for(const x of [a*.5,w-a*.5])attic(f,x,a,!side||x<w*.5);
 const x=w*.5,span=w*.365;
 f.b(x,10.791,span,.93,rose,-.403,.657);
 ledge(f,x-span/2,x+span/2,11.637,cream,.188);
 for(const i of [-1,0,1]){
  f.b(x+span*i*.294,11.056,span*.264,.378,cream,.248,.097);
  f.b(x+span*i*.294,11.12,span*.242,.24,blush,.34,.044)
 }
 for(const d of [-1,1]){
  const u=x+d*span*.462;
  f.b(u,10.98,.556,1.073,cream,-.342,.771);
  ledge(f,u-.409,u+.409,12.023,rose,.287)
 }
}
function corner(f){
 const w=f.w,x=w/2;
 const z=u=>.639+1.068*(1-((u-x)/x)**2);
 const holes=[];
 if(!f.small){
  grid(f,holes,x,.672,w*.642,2.637,1,1,rail);
  upper(f,holes,x,w,true);
  badge(f,'flower',x,4.812,.834,.864,'#7b3927');
  canopy(f,x,w*.778);
  hedge(f,x,1.688)
 }
 f.panel(-.03,w+.03,.008,10.947,rose,holes);
 f.b(x,10.17,w,.331,rose,.211,.651);
 for(const u of [0,w]){
  f.b(u,.01,.518,10.778,blush,-.13,.732);
  pillar(f,u,10.245)
 }
 f.b(x,4.137,w,1.314,blush,.221,.651);
 for(const [y,h,r,c] of [[.01,.621,-.91,base],[5.271,.164,.024,terra],[5.419,.149,.032,cream],[5.519,.063,.071,rail],[10.291,.452,-.495,blush],[10.731,.14,-.393,cream],[10.873,.09,-.296,copper]])
  sweep(f,-.039,w+.039,y,h,u=>y<1 ? .389 : z(u)+r,c,26,-.97);
 if(!f.small){
  for(let i=0;i<=24;i++){
   const u=w*i/24;
   if(i!==12)f.bar([u,5.599,z(u)],[u,6.551,z(u)],.033,rail,6);
   if(i)for(const v of [5.608,6.517])f.bar([u-w/24,v,z(u-w/24)],[u,v,z(u)],.063,rail,7)
  }
  f.loop(x,6.061,.193,.374,.036,rail,z(x)+.011,.035,'metal')
 }
}
export function create(T,s,L,m,small){
 const f=house(T,s.edge,s.key,m,small),side=house(T,L.sides[0],'fasol',m,small);
 const bow=house(T,[L.sides[1][0],L.sides[2][1]],'tea-corner',m,small);
 wing(f,false);wing(side,true);corner(bow);
 attach(f,side);attach(f,bow);
 return f.finish()
}
