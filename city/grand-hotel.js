import {attach,seq} from './parade.js';
import {house,door,grid,ledge,fence,post,cone,crown,sweep,rail,gilt,pale} from './west.js';
const ivory='#f3e7ae',stone='#eddbc7',shade='#cbbd8c',wine='#82232c',red='#a83032',foot='#78524a',dark='#302628';
function cypher(f,x,y,w,z,badge=false){
 if(badge){
  f.loop(x,y,w*.55,w*.55,.034,gilt,z,.041);
  crown(f,x,y+w*.505,w*.49,z)
 }
 // Calligraphic A with a long entry stroke and curled foot.
 for(const path of [
 [[-.45,-.17],[-.51,-.26],[-.47,-.33],[-.35,-.34],[-.24,-.26],[.12,.17],[.31,.34],[.39,.37],[.155,-.22],[.17,-.31],[.257,-.35],[.37,-.31],[.43,-.23]],
 [[-.31,.012],[-.405,.076],[-.395,.137],[-.31,.147],[-.13,.052],[.036,-.006],[.34,.025]],
 [[.31,.328],[.109,-.21],[.077,-.273],[.02,-.315],[-.07,-.295]]])
 f.stroke(path.map(([a,b])=>[x+a*w,y+b*w]),z+.076,.056*w,gilt)
}
function marquise(f,x,w){
 const z=1.173;
 for(const d of [-1,1]){
  const u=x+d*(w*.5-.352);
  post(f,u,.11,3.717,z,.11,rail);
  f.b(u,.018,.403,.68,dark,z-.194,.388);
  f.b(u,.684,.465,.081,rail,z-.226,.452);
  f.bar([u,3.34,z],[u,3.836,.37],.084,rail,9);
  f.bar([u,3.39,z],[u+.27*d,3.842,z],.081,rail,9)
 }
 f.b(x,3.816,w,.175,rail,.147,1.407);
 f.b(x,4.004,w+.115,.087,dark,.097,1.506);
 f.b(x,4.091,w+.199,.058,rail,.084,1.579);
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)
  f.b(x+(i-2)*w*.16,3.785,w*.16-.045,.037,'#ffd699',.276+j*.414,.366,0,'lit')
}
function hotelAwning(f,x,w){
 const y=2.984;
 f.add(new f.T.BoxGeometry(w,.075,1.092).rotateX(.607).translate(x,y+.587,.688),red);
 f.b(x,y,w,.319,wine,1.104,.081);
 for(let i=0;i<17;i++)f.disc(x+w*((i+.5)/17-.5),y,w/34,.072,wine,1.101,.079);
 f.text(5,x,y+.159,Math.min(w*.863,3.98),.22,'#fff0c1',1.188,.02)
}
function pilaster(f,x,w){
 f.b(x,.014,w,.68,foot,.21,.328);
 f.b(x,.696,w,10.122,ivory,.176,.315);
 for(let i=0;i<19;i++)f.b(x,.714+i*.432,w+.061,.409,ivory,.448,.104);
 for(const [y,h,d] of [[8.917,.115,.361],[10.272,.111,.363],[10.384,.363,.389],[10.75,.081,.498]])
  f.b(x,y,w+.096,h,ivory,.172,d);
 f.disc(x,8.94,.179,.182,shade,.556,.049);
 f.disc(x,8.94,.103,.106,pale,.61,.038);
 f.b(x,11.158,w+.08,1.704,ivory,.184,.236);
 for(const d of [-.25,0,.25])f.b(x+d*w,11.373,.056,1.215,shade,.42,.029)
}
function wing(f,side){
 const w=f.w,n=side?3:5,b=w/n,mid=(n-1)/2;
 const holes=[];
 if(f.small){
  f.distant(0,w,14.62,stone,n,ivory,dark);
  for(let i=0;i<n;i++)f.b(b*(i+.5),.69,b*.677,9.3,dark,.336,.06,0,'glass')
 }else{
  for(let i=0;i<n;i++){
   const x=(i+.5)*b,W=b*(i===mid?.721:.686);
   const main=i===mid;
   if(main){
    const dw=Math.min(W*.69,2.52);
    door(f,holes,x,dw,.34,3.451,dark);
    f.steps(x,dw+.593,.34,3);
    marquise(f,x,Math.min(4.64,b*.89))
   }else{
    grid(f,holes,x,.69,W,2.589,2,1,rail);
    hotelAwning(f,x,W+.367);
    f.b(x,.01,b-.027,.642,foot,.201,.127);
    if(side)fence(f,x,.739,W-.071,.369,.66,0)
   }
   const y=main?4.196:3.913,top=10.034,arch=1.008;
   holes.push(f.opening(x,y,W,top-y,arch,{trim:stone,sash:rail,rim:.211,split:0,bars:0}));
   f.arch(x,top-arch,W+.386,arch+.197,.102,ivory,.31,.148);
   for(const v of [5.033,6.859,8.314,9.013])f.b(x,v,W-.058,.034,rail,.121,.043);
   for(const d of [-1,1])f.b(x+d*W/6,y,.045,top-y-.107,rail,.117,.052);
   if(!main){
    fence(f,x,3.954,W,.378,.913,0);
    fence(f,x,7.261,W,.379,.903);
    f.b(x,6.488,W+.099,.733,wine,.169,.273);
    for(const a of [6.481,7.201])f.b(x,a,W+.151,.047,'#411d22',.32,.161);
    if(!side)f.text([1,2,null,3,4][i],x,6.859,Math.min(W*.797,3.012),i===0?.41:.345,gilt,.452,.046);
    else if(i===2){
     const u=.402;
     // Small year plaque on the lane elevation.
     for(const [k,v] of ['2','0','1','2'].entries()){
      const a=x+(k-1.5)*u;
      if(v==='0')f.loop(a,6.849,.132,.179,.043,gilt,.459,.037);
      else {
       const p=v==='1'?[[-.084,.108],[0,.16],[0,-.151]]:[[-.122,.086],[-.097,.143],[0,.171],[.089,.135],[.108,.066],[.083,-.018],[-.106,-.153],[.124,-.153]];
       f.stroke(p.map(([p,q])=>[a+p,6.85+q]),.471,.044,gilt)
      }
     }
    }
    if(side||Math.abs(i-mid)===1)cypher(f,x,4.381,.696,.435,true)
   }else f.b(x,.02,W+.624,3.771,'#3a2925',-.22,.075);
   const count=i%2?(side?4:2):3;
   grid(f,holes,x,11.346,b*.674,1.162,count,1,stone);
   f.b(x,11.223,b*.714,.1,pale,.22,.186)
  }
  f.panel(-.025,w+.025,.003,13.255,stone,holes);
  for(let i=0;i<=n;i++)pilaster(f,i?i===n?w-.288:i*b:.288,(i===0||i===n)?.589:Math.min(b*.219,1.248))
 }
 for(const y of [10.923,12.916,13.303])ledge(f,-.09,w+.09,y,ivory,.517);
 f.b(w/2,13.25,w,1.36,'#47444a',-.336,.391);
 const N=Math.ceil(w/1.056);
 for(let i=0;i<N;i++)f.b((i+.5)*w/N,13.464,w/N-.049,1.067,'#718191',.051,.109);
 f.b(w/2,14.537,w+.12,.105,rail,-.379,.627);
 for(const x of [0,.254,.75,1]){
  const u=.594+x*(w-1.188);
  f.b(u,13.297,1.294,.631,ivory,.13,.338);
  f.arch(u,13.827,1.153,.209,.081,pale,.341,.158);
  for(const d of [-.352,0,.352])f.b(u+d,13.39,.057,.408,shade,.473,.016)
 }
 if(!side){
  const x=w/2,a=w*.172;
  f.profile([[x-a,13.431],[x+a,13.431],...seq(27,i=>[x+a*(1-i/13),13.8+.485*(1-((i-13)/13)**2)])],.167,.253,wine);
  f.stroke(seq(27,i=>[x+a*(1-i/13),13.8+.485*(1-((i-13)/13)**2)]),.439,.056,ivory);
  if(!f.small){
   for(const d of [-1,1])f.text(d<0?1:2,x+d*a*.498,13.769,2.837,d<0?.394:.348,gilt,.431,.057);
   crown(f,x,13.652,.874,.447)
  }
 }
}
function tower(f){
 const x=f.w/2,z=u=>.284+1.23*(1-((u-x)/x)**2);
 sweep(f,-.036,f.w+.031,.006,14.61,z,ivory,32,-1.59);
 for(const [y,h,r,c] of [[.014,.667,.125,foot],[.648,.109,.17,shade],[8.938,.127,.143,shade],[10.58,.39,.137,ivory],[10.93,.232,.419,pale],[11.16,.085,.331,shade],[12.88,.231,.251,pale],[13.199,.263,.426,ivory],[13.43,.109,.271,shade],[14.529,.139,.108,pale]])
  sweep(f,-.068,f.w+.068,y,h,u=>z(u)+r,c);
 for(let i=0;i<19;i++)sweep(f,0,f.w,.711+i*.432,.02,u=>z(u)+.016,shade);
 for(let i=0;i<29;i++){
  const u=.15+(f.w-.3)*i/28;
  f.b(u,11.334,.052,1.337,shade,z(u)-.018,.056);
  f.b(u,13.583,.058,.861,pale,z(u)-.019,.051)
 }
 cone(f,x,14.58,-.496,1.678,1.69,1.229,ivory,32);
 cone(f,x,15.77,-.496,1.747,1.746,.125,pale,32);
 cone(f,x,15.887,-.496,1.141,1.629,.447,ivory,32);
 cone(f,x,16.331,-.496,.706,1.149,.233,ivory,32);
 cone(f,x,16.544,-.496,.613,.675,.123,gilt,24);
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5;
  f.bar([x+.428*Math.sin(a),16.634,-.496+.428*Math.cos(a)],[x+.661*Math.sin(a),17.084,-.496+.661*Math.cos(a)],.074,gilt,7)
 }
 cone(f,x,17.066,-.496,.638,.671,.076,gilt);
 cone(f,x,17.11,-.496,.037,.081,.224,gilt);
 cypher(f,x,15.193,1.302,1.218)
}
export function create(T,s,L,m,small){
 const make=(edge,k)=>house(T,edge,k,m,small),f=make(s.edge,s.key);
 const side=make(L.sides[0],'hotel-lane'),round=make([L.sides[1][0],L.sides[2][1]],'hotel-crown');
 wing(f,false);wing(side,true);tower(round);
 attach(f,side);attach(f,round);return f.finish()
}
