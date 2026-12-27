import {seq,collision,slate,ivory} from './hall-common.js';
import {frame} from './pilot.js';
export const portal=w=>({x:w*340/644,r:w*27/644});
const deep=17.487;
export function vault(f){
 const {x,r}=portal(f.w),a=x-r,b=x+r;
 const curve=y=>seq(21,i=>[x+r*(i-10)/10,y+.186*(1-((i-10)/10)**2)]);
 f.profile([...curve(3.887),[b,5.187],[a,5.187]],-.014,.234,'#a9452c',[],0,'brick');
 f.profile([...curve(3.887),...curve(3.997).reverse()],-deep,deep+.202,'#775447');
 f.profile([...curve(3.887),[b,4.597],[a,4.597]],-deep,.215,'#924b34',[],0,'brick');
 f.b(x,4.081,r*2+.013,.57,'#94422c',-deep,.41);
 for(const d of [-1,1]){
  const u=x+d*(r+.09);
  f.b(u,0,.181,4.004,'#9b5039',-deep,deep+.197,0,'brick');
  f.b(u,0,.196,.698,'#574948',-deep,deep+.21)
 }
 if(f.small)return;
 f.b(x,.014,2*r,.051,'#736461',-deep,deep+.23);
 for(let j=0;j<36;j++)for(let i=0;i<6;i++){
  const c=['#c89e87','#b58f7f','#a18577','#93796f','#856f67'][Math.min(4,j,35-j)];
  f.add(new f.T.PlaneGeometry(r/3-.01,.478).rotateX(-Math.PI/2).translate(a+(i+.5)*r/3,.082,-deep+(j+.5)*.49),c)
 }
 for(let i=0;i<5;i++){
  const z=-i*4.095-.509;
  f.profile([...curve(3.79),...curve(3.938).reverse()],z,.214,'#c27a5c');
  for(const d of [-1,1]){
   const u=x+d*(r-.04);
   f.b(u,.062,.123,3.737,'#af654c',z,.216);
   f.b(u,3.681,.215,.131,'#df9f75',z-.027,.276)
  }
  if(i<4){
   f.b(x,3.979,.476,.103,slate,z-1.96,.29);
   f.b(x,3.967,.404,.027,ivory,z-1.921,.219,0,'lit')
  }
 }
}
// Remove only superseded vertical faces, including the two pieces of the old front.
const chains=[[[-137.972,-1035.224],[-138.861,-1044.19],[-142.153,-1067.753],[-139.83,-1067.564],[-143.048,-1093.737],[-144.206,-1097.404],[-146.83,-1099.803],[-150.106,-1100.237],[-167.75,-1096.937]],[[-157.409,-1055.377],[-154.035,-1033.114]]];
const boundaries=chains.flatMap(path=>path.slice(1).map((v,i)=>[path[i],v]));
export function openHallPassage(p,indices){
 let count=0;const out=new Uint32Array(indices.length);
 for(let i=0;i<indices.length;i+=3){
  const first=3*indices[i];
  if(p[first+2]<-1033&&p[first+2]>-1101&&p[first]<-137&&p[first]>-168){
   const pts=[first,indices[i+1]*3,indices[i+2]*3];
   const same=(k,[a,b])=>Math.abs(p[k]-a)<.002&&Math.abs(p[k+2]-b)<.002;
   if(boundaries.some(e=>pts.every(k=>e.some(pt=>same(k,pt)))&&e.every(pt=>pts.some(k=>same(k,pt)))))continue
  }
  out[count++]=indices[i];out[count++]=indices[i+1];out[count++]=indices[i+2]
 }
 return out.slice(0,count)
}
export function addPhysics(world,shape,s){
 const axis=frame(s.edge),{x,r}=portal(axis.width);
 const block=(l,t,z,w,h=4)=>collision(world,shape,s.edge,(l+t)/2,z,t-l,w,h);
 block(-.455,x-r,.085,.318);block(x+r,axis.width,.085,.318);
 const rear=s.displayOutline.slice(9,11),back=frame(rear);
 const atRear=pt=>(pt[0]-axis.a[0])*axis.dx+(pt[1]-axis.a[1])*axis.dz;
 const split=u=>(u-atRear(rear[0]))*back.width/(atRear(rear[1])-atRear(rear[0]));
 for(const [l,t] of [[0,split(x+r)],[split(x-r),back.width]])
  collision(world,shape,rear,(l+t)*.5,0,t-l,.207,4);
 for(const d of [-1,1]){
  const u=x+d*r;
  block(u-.096,u+.096,-8.628,17.425);
  const post=x+d*2.99-.133;
  block(post-.124,post+.124,1.467,.243)
 }
 block(4.02,10.96,.627,1.071,.4)
}
