import {house,door,grid,ledge,triangle,fence,balcony,cone,badge,pale,rail,gilt} from './west.js';
import {aperture} from './pilot.js';
const wall='#f1dace',stuc='#fff0e2',shadow='#cda995',roof='#514945';
function dormer(f,x,b,i){
 const mid=i===2,y=10.187,h=mid?1.929:1.524,w=b*(mid?.969:.879);
 f.b(x,y,w,h,wall,-.35,.719);
 for(const d of [-1,1]){
  const u=x+d*(w*.5-.132);
  for(const v of [.161,h-.35])f.b(u,y+v,.359,.099,pale,.331,.236);
  f.b(u,y+.317,.246,h-.669,wall,.331,.212)
 }
 f.b(x,y+h-.172,w+.12,.098,shadow,.31,.277);
 f.b(x,y+.061,w-.328,h-.164,stuc,.314,.087);
 const n=mid?2:1;
 for(let j=0;j<n;j++){
  const u=x+(.5+j-.5*n)*.592,d=mid?.473:.728;
  f.profile(aperture(u,y+.17,d,mid?1.216:.965,mid?.25:.046),.42,.09,rail);
  f.profile(aperture(u,y+.252,d-.093,mid?1.093:.842,mid?.194:.012),.509,.046,rail,[],0,'glass');
  f.b(u,y+.112,d+.139,.084,pale,.351,.289)
 }
 triangle(f,x,y+h,w+.048,mid?.774:.619,stuc,roof,-.361,.842);
 triangle(f,x,y+h+.072,w*.741,mid?.557:.385,wall,shadow,.468,.092);
 if(i%2===0){
  f.disc(x,y+h+.185,.24,.24,stuc,.551,.073);
  f.disc(x,y+h+.185,.157,.157,rail,.627,.019)
 }
 for(const d of [-1,1]){
  f.b(x+d*(w/2-.121),y,.156,h-.133,stuc,.28,.238);
  f.b(x+d*(w/2-.121),y+h-.245,.288,.169,pale,.349,.251)
 }
 cone(f,x,y+h+(mid?.801:.656),-.005,.012,.098,.576,gilt)
}
export function create(T,s,L,m,small){
 const f=house(T,s.edge,s.key,m,small),w=f.w,b=w/5;
 if(small)f.distant(0,w,10.221,wall,5,stuc);
 const lo=[],upper=[];
 for(let i=0;i<5;i++){
  const x=b*(i+.5),mid=i===2;
  dormer(f,x,b,i);
  if(small)continue;
  if(!i||mid){
   door(f,lo,x,b*.594,.191,3.219,mid?'#332b29':'#7a432b');
   f.steps(x,b*.618,.191,2)
  }else{
   const W=b*(i===4?.585:.715);
   grid(f,lo,x,1.045,W,2.382,1,1,rail);
   f.b(x,.958,W+.165,.114,pale,.209,.21);
   f.b(x,.106,W+.189,.134,rail,.135,.574);
   fence(f,x,.236,W,.652,.587)
  }
  const u=b*.581,Y=mid?5.476:5.18,h=8.574-Y;
  upper.push(aperture(x,Y,u,h));
  f.b(x,Y,u,h,'#776967',.018,.083);
  f.b(x,Y+.023,u-.081,h-.046,'#d7ceca',.098,.041);
  const N=32;
  for(let j=0;j<N;j++)f.b(x,Y+.039+j*(h-.078)/N,u-.083,(h-.079)/N-.012,'#ede6de',.135,.018);
  f.b(x,8.366,u+.039,.204,'#b3a5a2',.096,.158);
  for(const d of [-1,1])f.b(x+d*(u/2+.052),Y-.042,.117,h+.13,stuc,.172,.143);
  balcony(f,x,mid?5.515:5.209,b*(mid?1.223:.819),mid?1.157:.865,stuc,mid?3:1);
  f.b(x,9.037,b*.82,.498,stuc,.214,.139);
  for(const d of [-1,1]){
   const u=x+d*b*.303;
   f.b(u,8.666,.15,.237,stuc,.254,.198);
   f.b(u,8.881,.269,.093,pale,.241,.256);
   f.b(u,5.045,.22,.141,pale,.25,.19)
  }
  f.b(x,9.121,b*.695,.346,wall,.34,.041);
  for(const d of [-1,1])f.b(x+d*b*.333,9.672,.182,.376,stuc,.211,.242)
 }
 if(!small){
  f.panel(-.023,w+.013,.008,4.239,wall,lo);
  f.panel(-.023,w+.013,4.239,10.327,wall,upper);
  for(let i=0;i<=5;i++){
   const x=i===0?.139:i===5?w-.157:i*b;
   f.b(x,.026,.284,8.951,stuc,.216,.109);
   for(let j=0;j<20;j++)f.b(x,.062+j*.439,.305,.412,stuc,.314,.113);
   f.b(x,8.935,.49,.107,stuc,.23,.232)
  }
  f.b(w/2,3.691,2.978,.894,stuc,.202,.274);
  f.text(7,w/2,4.102,2.459,.619,'#201e1c',.48,.065);
  badge(f,8,w-.391,3.746,.618,.453,'#412f29',.715)
 }
 for(const v of [4.739,9.88,10.211])ledge(f,0,w,v,stuc,.31);
 return f.finish()
}
