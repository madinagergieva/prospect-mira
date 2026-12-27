import {House,iron,seq} from './parade.js';
import {band,ledge,limestone as cream,white,pale,stone,shadow,modillion,fence,stairs} from './berry-common.js';
import {portal,vault} from './berry-tunnel.js';
import marks from './berry-marks.js';
export {addPhysics} from './berry-tunnel.js';
const yellow='#f8bd58',ivory='#ffefd2',wine='#86132d',berry='#6c0b27',slate='#343845';
function roof(f){
 const {x,r}=portal(f.w),w=f.w;
 f.b(w/2,10.919,w,.163,slate,-11.424,11.641);
 f.b((w+5.057)/2,10.918,w-5.057,.164,slate,-16.216,4.81);
 for(const [u,z,d] of [[.06,-11.386,11.39],[w-.064,-16.196,16.216],[5.16,-16.186,4.894]])f.b(u,.025,.166,11.019,yellow,z,d);
 f.b(2.619,.025,5.261,11.008,yellow,-11.412,.191);
 for(const [l,t] of [[5.125,x-r],[x+r,w]]){
  f.b((l+t)/2,.014,t-l,11.001,'#ebac61',-16.2,.18);
  for(let i=0;i<3;i++)for(const y of [1.32,6.52]){
   const u=l+(i+.5)*(t-l)/3;
   f.b(u,y,1.34,2.39,pale,-16.306,.118);
   f.b(u,y+.08,1.165,2.23,slate,-16.326,.039,0,'glass');
   f.b(u,y,.075,2.37,cream,-16.371,.077)
  }
 }
 f.b(x,4.44,r*2+.01,6.58,'#ebac61',-16.2,.268);
 f.profile([...seq(25,i=>[x+r*(i-12)/12,3.924+.536*(1-((i-12)/12)**2)]),[x+r,4.518],[x-r,4.518]],-16.2,.196,'#ebac61')
}
function upper(f,X,holes){
 for(const p of [49,104,161,237,288,332,382,433,482,536,617,678,739]){
  const x=X(p),mid=p===382,open=p>300&&p<460,w=mid?1.908:open?1.209:1.324;
  const y=open?5.738:6.492,top=8.979,arched=p===104||p===678;
  holes.push(f.opening(x,y,w,top-y,arched?.158:0,{trim:false,sash:white,bars:1,split:1-.673/(top-y)}));
  for(const k of [-1,1])f.b(x+k*(w+.121)/2,y,.111,top-y+.177,cream,.207,.148);
  f.b(x,top,w+.327,.139,ivory,.214,.159);
  if(open)continue;
  ledge(f,x,y,w+.172);
  for(const k of [-1,1]){
   const u=x+k*(w*.5+.115);
   f.b(u,5.747,.392,.629,ivory,.225,.153);
   f.b(u,6.292,.445,.1,white,.232,.199)
  }
  if(arched){
   f.arch(x,9.201,1.226,.558,.218,cream,.214,.197);
   f.arch(x,9.245,.976,.359,.099,pale,.251,.193);
   for(const k of [-1,1]){
    f.b(x+k*.779,9.222,.448,.184,ivory,.218,.193);
    f.b(x+k*.794,9.349,.491,.139,white,.207,.296)
   }
  }else{
   f.b(x,9.142,w+.178,.135,pale,.216,.188);
   f.b(x,9.265,w+.444,.125,ivory,.208,.293);
   f.profile([[x-.889,9.39],[x+.889,9.39],[x+.785,9.516],[x,9.573],[x-.774,9.516]],.227,.202,cream)
  }
 }
}
function balcony(f,X){
 const x=X(380),w=X(147);
 f.b(x,5.25,w,.21,cream,.181,1.658);
 f.b(x,5.443,w+.088,.178,white,.137,1.772);
 f.b(x,5.607,w+.117,.056,iron,.214,1.744);
 fence(f,x,5.655,w-.134,iron,1.781,1.306);
 const top=i=>[x+(i-12)*w/22,10.219-.427*((i-12)/12)**2];
 const outline=seq(25,top);
 f.profile([...outline,...outline.slice().reverse().map(([u,y])=>[u,y+.055])],.128,1.876,'#776855');
 for(const z of [.302,1.995])f.stroke(outline,z,.079,iron);
 for(let i=0;i<=24;i+=4){
  const [u,y]=top(i);
  f.bar([u,y+.04,.184],[u,y+.04,2.028],.046,iron);
 }
 for(const d of [-1,1]){
  const u=x+d*(w/2-.178);
  f.bar([u,5.658,1.768],[u,9.91,1.768],.055,iron);
  f.bar([u,3.435,.235],[u,5.327,1.731],.076,iron);
  f.bar([u,9.498,.266],[u,9.841,1.806],.047,iron);
  f.b(x+d*1.674,9.186,2.216,.223,cream,.21,.139)
 }
 f.arch(x,9.181,1.102,.467,.244,cream,.217,.151);
 f.arch(x,9.218,1.535,.672,.067,white,.238,.208)
}
function flowers(f,u,y,z,k,r){
 const tones=['#dc4e73','#fe9eb8','#c02f50','#ffbd97','#ffeded','#f6778e'];
 const place=(x,h,q,d,b,c)=>f.add(new f.T.CylinderGeometry(d,b,.102,6).rotateX(1.34+.296*Math.cos(8*k)).rotateZ(k*1.77).translate(x,h,q),c);
 place(u,y,z-.084,r*1.254,r*.651,k%3?'#3e5b26':'#729438');
 place(u,y,z,r,.052,tones[k%6]);
 place(u+.01,y+.012,z+.045,r*.494,r*.603,tones[(k+3)%6])
}
function shops(f,X){
 const a=X(478),x=X(701),w=X(139);
 // Keep each of the three traced valance marks within its own third.
 f.add(new f.T.BoxGeometry(w,.075,1.42).rotateX(.488).translate(x,4.282,.842),wine);
 f.b(x,3.575,w,.394,wine,1.439,.104);
 f.b(x,3.547,w+.015,.059,berry,1.432,.131);
 f.b(x,3.947,w,.046,berry,1.432,.125);
 f.b(x,4.584,w+.016,.068,berry,.145,.12);
 for(const d of [-1,1]){
  const u=x+d*(w/2-.133);
  f.bar([u,3.792,.215],[u,3.883,1.473],.064,iron);
  f.bar([u,4.556,.211],[u,3.912,1.468],.044,berry)
 }
 for(const i of [-1,0,1])f.text(5,x+i*w*.304,3.765,w*.224,.211,white,1.548,.023);
 const textW=3.149;
 f.text(4,x,5.305,textW,.47,berry,.358,.096);
 f.text('face',x+.0126,5.3193,textW*1365/1378,.47*170/181,white,.455,.013);
 const u=X(632);
 f.b(u,2.38,.867,1.017,white,.237,.148,.049);
 f.text(6,u,2.9,.532,.773,wine,.438,.033);
 for(let i=0;i<3;i++){
  const d=1.195-i*.266,y=.025+i*.161;
  f.b(x,y,4.838,.16,'#624a46',.124,d);
  f.b(x,y+.134,4.848,.032,'#a1816b',.116,d+.031)
 }
 for(const d of [-1,1]){
  const u=x+d*2.559;
  f.b(u,.035,.498,.894,'#9b4533',.221,1.024);
  f.b(u,.906,.545,.066,'#c8643d',.181,1.13)
 }
 f.add(new f.T.BoxGeometry(1.8,.079,.967).rotateX(.358).translate(a,4.541,.664),slate);
 f.b(a,4.265,1.827,.14,iron,1.038,.106);
 for(const d of [-1,1])f.bar([a+d*.849,3.868,.221],[a+d*.856,4.329,1.088],.052,iron);
 f.b(a-.074,3.782,1.435,.442,slate,.185,.297);
 f.text(3,a-.074,4.014,1.314,.141,'#ffd583',.484,.019,0,0,'lit');
 for(let i=0;i<45;i++)flowers(f,X(499)+.077*Math.sin(i*1.367),.556+i*.07,.431+.023*Math.sin(i*3),i,.113);
 for(let i=0;i<27;i++){
  const t=i*Math.PI*2/27;
  flowers(f,X(515)+.265*Math.cos(t),2.544+.479*Math.sin(t),.414+.023*Math.sin(i),i+2,.093)
 }
}
export function create(T,s,L,m,small){
 const f=new House(T,s.edge,s.key,m,small,marks),w=f.w,X=p=>p*w/784;
 const {x,r}=portal(w),doors=[288,478,667],holes=[[],[]],up=[];
 roof(f);vault(f,yellow);
 // The wide shop landing and the florist's steps have their own profiles.
 const step=f.steps.bind(f);
 f.steps=(u,w,h)=>{if(u<x)step(u,w,h)};
 if(small){
  f.distant(0,x-r,11.06,yellow,5);f.distant(x+r,w,11.06,yellow,5);
  f.b(x,5.451,r*2,5.584,yellow,-.021,.239);
  balcony(f,X);return f.finish()
 }
 for(const p of [50,106,161,237,...doors,542,604,737]){
  const u=X(p),door=doors.includes(p),black=p===667,w0=black?1.506:p===478?1.515:p===288?1.26:p===604?.866:p===542?1.015:p===737?1.312:p===237?1.057:1.291;
  const y=black?.506:p===478?.477:p===288?.204:1.695,h=4.213-y;
  holes[+(u>x)].push(f.opening(u,y,w0,h,0,{sash:black?'#2d2730':white,trim:false,split:black?0:1-.641/h,bars:!door&&p!==737||black?1:0,door}));
  if(!door)ledge(f,u,y,w0);
  else if(black){
   for(const k of [-1,1]){
    f.b(u+k*.356,y+.09,.592,h-.224,'#302831',.062,.039);
    f.b(u+k*.356,y+.26,.466,h-.572,'#423938',.106,.037);
    f.rod(u+.109*k,1.558,u+.109*k,2.011,.255,.034,'#aa784e')
   }
  }else{
   f.b(u,y+.045,w0-.14,.872,cream,.075,.089);
   f.b(u,y+.89,w0-.114,.077,white,.118,.074);
   if(p===478)stairs(f,u,1.854)
  }
 }
 f.panel(-.025,x-r,.008,5.487,yellow,holes[0]);
 f.panel(x+r,w+.039,.008,5.487,yellow,holes[1]);
 upper(f,X,up);f.panel(-.025,w+.039,5.485,11.034,yellow,up);
 for(const [a,b] of [[0,X(271)],[X(306),x-r],[x+r,X(458)],[X(499),X(647)],[X(687),w]]){
  const n=Math.ceil((b-a)/1.16);
  for(let i=0;i<n;i++)f.b(a+(i+.5)*(b-a)/n,.027,(b-a)/n-.012,.586,stone,.215,.066);
  f.b((a+b)/2,.587,b-a,.05,shadow,.207,.131);
  f.b((a+b)/2,1.311,b-a,.287,cream,.212,.118);
  f.b((a+b)/2,1.581,b-a,.055,white,.208,.172)
 }
 for(const [p,wide] of [[12,.731],[199,.823],[574,.822],[774,.584]]){
  const u=X(p);
  for(const [j,Y] of [[1.653,4.87],[5.803,10.223]]){
   const count=Y<5?6:8;
   for(let i=0;i<count;i++){
    const h=(Y-j)/count;
    f.b(u,j+i*h,wide+(i%2?.054:-.083),h-.042,ivory,.214,.134)
   }
  }
  modillion(f,u,5.668,.341)
 }
 for(const [y,h,c,d] of [[4.875,.079,shadow,.161],[4.961,.131,white,.197],[5.085,.46,cream,.135],[5.553,.134,white,.154],[6.243,.086,cream,.107],[10.144,.184,ivory,.156],[10.312,.303,cream,.211],[10.572,.117,white,.316],[10.695,.149,slate,.359],[10.858,.18,'#252936',.439]])band(f,y,h,c,d,.203,.016);
 for(const u of [.067,w-.102])f.drain(u,11.071,'#a69b90');
 balcony(f,X);shops(f,X);return f.finish()
}
