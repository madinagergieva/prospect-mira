import {seq,iron} from './parade.js';
import {frame} from './pilot.js';
const deep=16.2;
export const portal=w=>({x:w*380/784,r:w*54/784});
const curve=(x,r,y)=>seq(25,i=>[x+r*(i-12)/12,y+.536*(1-((i-12)/12)**2)]);
export function vault(f,wall){
 const {x,r}=portal(f.w),a=x-r,b=x+r,top=3.924;
 const cap=[...curve(x,r,top),[b,5.495],[a,5.495]];
 f.profile(cap,-.013,.233,wall);
 f.profile([...curve(x,r,top),...curve(x,r,top+.211).reverse()],-deep,.196+deep,'#856658');
 for(const d of [-1,1]){
  const u=x+d*(r+.093);
  f.b(u,0,.187,4.03,'#a98871',-deep,deep+.199);
  f.b(u,.02,.259,.466,'#715e55',-deep,deep+.195)
 }
 if(f.small)return;
 // Stone paving in the passage, following the gate axis and the shade under the vault.
 f.b(x,.009,2*r,.053,'#71635d',-deep,deep+.221);
 const cols=8,rows=30,tw=2*r/cols,td=(deep+.219)/rows;
 for(let j=0;j<rows;j++){
  const tone=Math.floor(Math.min(4,j,rows-1-j));
  for(let i=0;i<cols;i++){
   const color=['#bd9e8c','#ad9487','#9f8a81','#95847d','#8e7f7a'][tone];
   f.add(new f.T.PlaneGeometry(tw-.013,td-.013).rotateX(-Math.PI/2).translate(a+(i+.5)*tw,.082,-deep+(j+.5)*td),color)
  }
 }
 for(const d of [-1,1]){
  const u=x+d*(r-.022);
  f.b(u,.478,.097,.058,'#bc9f86',-deep,deep+.171);
  f.b(u,3.68,.103,.1,'#dbc0a3',-deep,deep+.163)
 }
 for(let i=0;i<5;i++){
  const z=-i*3.808-.613;
  f.profile([...curve(x,r,top-.155),...curve(x,r,top+.028).reverse()],z,.299,'#ceb294');
  for(const d of [-1,1]){
   const u=x+d*(r-.051);
   f.b(u,.093,.132,3.713,'#c3a78a',z,.286);
   f.b(u,3.631,.208,.166,'#e2cbad',z-.038,.355)
  }
  if(i<4){
   f.b(x,4.338,.455,.14,iron,z-1.855,.354);
   f.b(x,4.32,.37,.036,'#ffe9b2',z-1.814,.265,0,'lit')
  }
 }
 // Hinged wrought-iron leaves fold against the reveals.
 for(const d of [-1,1]){
  const u=x+d*(r-.207),v=x+d*(r-.535);
  const p=(s,y)=>[u+(v-u)*s,y,.132-2.037*s];
  for(let i=0;i<=10;i++)f.bar(p(i/10,.106),p(i/10,3.635+.162*i/10),i%10?.029:.077,iron,7);
  for(const y of [.205,.544,1.305,3.217,3.457,3.632])f.bar(p(0,y),p(1,y+(y>3?.155:0)),.057,iron,8);
  for(let i=0;i<5;i++){
   for(const y of [.387,1.022,3.349])for(let j=0;j<12;j++){
    const pt=k=>p((i+.5+Math.cos(k*Math.PI/6)*.43)/5,y+(y>3?.032*i:0)+(y===1.022?.245:.095)*Math.sin(k*Math.PI/6));
    f.bar(pt(j),pt(j+1),.023,iron,5)
   }
  }
 }
}
// Match only the two full width vertical planes of way/394353589.
// Keep neighbouring buildings, roof, pavement and the rest of the district intact.
const boundaries=[[[-134.615,-1009.362],[-137.997,-1034.769]],[[-150.638,-1007.251],[-154.011,-1032.647]]];
export function openBerricaPassage(p,indices){
 let count=0;const out=new Uint32Array(indices.length);
 for(let i=0;i<indices.length;i+=3){
  const first=3*indices[i];
  if(p[first+2]<-1007&&p[first+2]>-1036&&p[first]<-134&&p[first]>-155){
   const pts=[first,indices[i+1]*3,indices[i+2]*3];
   const same=(k,[a,b])=>Math.abs(p[k]-a)<.002&&Math.abs(p[k+2]-b)<.002;
   if(boundaries.some(e=>pts.every(k=>e.some(pt=>same(k,pt)))&&e.every(pt=>pts.some(k=>same(k,pt)))))continue
  }
  out[count++]=indices[i];out[count++]=indices[i+1];out[count++]=indices[i+2]
 }
 return out.slice(0,count)
}
export function addPhysics(world,shape,s){
 const axis=frame(s.edge),{x,r}=portal(axis.width),theta=Math.atan2(-axis.dz,axis.dx);
 const block=(l,t,z,w,h=4)=>{
  const [a,b]=axis.at((l+t)/2,z);
  world.createCollider(shape.cuboid((t-l)/2,h/2,w/2).setTranslation(a,h/2,b).setRotation({x:0,y:Math.sin(theta/2),z:0,w:Math.cos(theta/2)}))
 };
 for(const v of [-16.045,.037]){
  block(v<0?5.18:0,x-r,v,.278);block(x+r,axis.width,v,.278)
 }
 for(const d of [-1,1]){
  const u=x+d*r;
  block(u-.108,u+.108,-8,16.3);
  block(u-.49,u+.49,-.924,2.079)
 }
 for(const i of [634,769])block(i*axis.width/784-.353,i*axis.width/784+.353,.767,1.18,.966)
}
