// Shared masonry, joinery and type for the five façades. Local distances in metres.
import {Facade,frame,aperture} from './pilot.js';
import {oval} from './signs.js';
export const cream='#f7e4c9', ivory='#fff4de',iron='#302e32',gold='#d4a654',wood='#493026',slate='#414859';
export const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
export const ring=(x,y,r,s=r,n=20)=>oval(x,y,r,s,n);
const paletteCache=new WeakMap();
export function paradeMaterials(T,m){
 if(paletteCache.has(m))return paletteCache.get(m);
 // A single matte tint for every pane, independent of vertex colours and reflection maps.
 const glass=new T.MeshStandardMaterial({color:'#465567',roughness:1,metalness:0,envMapIntensity:0});
 const out={...m,glass,lit:new T.MeshStandardMaterial({vertexColors:true,roughness:.65})};
 out.lit.onBeforeCompile=p=>p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.76;');
 paletteCache.set(m,out);return out;
}
export class House extends Facade{
 constructor(T,edge,key,m,small,marks){
  super(T,frame(edge),'avenue-'+key,paradeMaterials(T,m));this.small=small;this.marks=marks;
 }
 // Low-detail shells are only visible beyond the streaming threshold.
 distant(l,r,h,wall,count,trim=cream,sash=cream){
   this.b((l+r)/2,0,r-l,h,wall,-.01,.22);
   this.b((l+r)/2,h-.27,r-l,.27,trim,.19,.25);
   this.b((l+r)/2,h*.468,r-l,.134,trim,.19,.23);
   this.b((l+r)/2,0,r-l,.69,'#958378',.21,.04);
   const b=(r-l)/count;
   for(let i=0;i<count;i++){
    const u=l+b*(i+.5);
    for(const j of [0,1]){
     const w=Math.min(2.42,b*(j?.529:.66)),y=j?h*.557:.76,wh=j?h*.242:h*.284;
     this.b(u,y,w,wh,trim,.203,.09);
     this.b(u,y+.084,w-.16,wh-.167,'#90a4b9',.29,.028,0,'glass');
     this.b(u,y+.051,.076,wh-.104,sash,.31,.033);
     this.b(u,y+.68*wh,w,.071,sash,.31,.035)
    }
   }
 }
 b(x,y,w,h,col,z=.21,d=.12,bev=0,kind='stone'){this.block(x,y,w,h,d,col,z,this.small?0:bev,kind)}
 rod(x,y,X,Y,z,D=.035,c=iron){this.bar([x,y,z],[X,Y,z],D,c,7)}
 stroke(path,z,d,c=iron){for(let i=1;i<path.length;i++)this.rod(...path[i-1],...path[i],z,d,c)}
 disc(x,y,w,h,c,z=.34,d=.04,k='stone'){this.profile(ring(x,y,w,h),z,d,c,[],0,k)}
 loop(x,y,w,h,t,c,z=.34,d=.04,k='stone'){this.profile(ring(x,y,w,h),z,d,c,[ring(x,y,w-t,h-t)],0,k)}
 text(id,x,y,w,h,c,z=.39,d=.036,bevel=0,angle=0,kind='sign'){
  const [aspect,parts]=this.marks[id];h=h||w/aspect;
  const co=Math.cos(angle),si=Math.sin(angle);
  const local=loop=>loop.map(([a,b])=>{let u=(a/4096-.5)*w,v=(b/4096-.5)*h;return [x+u*co-v*si,y+v*co+u*si]});
  for(const [shell,...holes] of parts)this.profile(local(shell),z,d,c,holes.map(local),bevel,kind)
 }
 plate(n,x,y,size=.54,col='#782532',z=.35){
  const shape=r=>[[-.5,.36],[-.26,.5],[.26,.5],[.5,.36],[.5,-.32],[0,-.52],[-.5,-.32]].map(([u,v])=>[x+u*size*r,y+v*size*r]);
  this.profile(shape(1),z,.043,col,[],.009);
  this.profile(shape(.96),z+.045,.007,gold,[shape(.92)]);
  this.text(n,x,y,size*.63,size*.43,ivory,z+.055,.014)
 }
 // Arched frame around a cut-out. Window glass and sash are behind the wall.
 opening(x,y,w,h,a=0,options={}){
  const {sash=cream,trim=ivory,rim=.125,split=.68,bars=1,door=false,sill=!door,glass='#aec0d3',dark=false}=options;
  const r=door?.098:.073,outline=aperture(x,y,w,h,a);
  const inside=aperture(x,y+r,w-2*r,h-2*r,a?Math.max(.04,a-r*.55):0);
  this.profile(outline,.064,.094,sash,[inside]);
  this.profile(inside,.03,.021,glass,[],0,'glass');
  if(trim){
    this.profile(aperture(x,y-.07,w+rim*2,h+rim+.07,a?a+rim*.88:0),.216,.118,trim,[outline],this.small?0:.007);
    if(sill)this.b(x,y-.107,w+rim*2+.09,.108,trim,.18,.245,.009);
  }
  if(split)this.b(x,y+split*h-.035,w-.075,.073,sash,.099,.085);
  for(let i=0;i<bars;i++)this.b(x+w*((i+1)/(bars+1)-.5),y+.055,.07,(split||1)*h-.06,sash,.078,.099);
  if(door){
    this.b(x,y+.05,w-.09,.123,sash,.105,.082);
    const u=x+(bars?.11:-w*.32);
    if(dark){
      this.b(x,y+.088,w-.15,h*(split||1)-.10,wood,.052,.058);
      for(const side of [-.22,.22])for(const [v,t] of [[.06,.22],[.34,.35]]){
       this.b(x+side*w,y+v*h,w*.365,h*t,'#674339',.111,.025,.009);
       this.b(x+side*w,y+v*h+.05,w*.365-.09,h*t-.1,wood,.136,.021);
      }
    }
    for(const k of (bars?[-1,1]:[1])){
     const j=x+(u-x)*k;this.rod(j,y+1.00,j,y+1.37,.234,.038,dark?gold:sash);
     for(const v of [1,1.37])this.bar([j,y+v,.123],[j,y+v,.234],.033,dark?gold:sash,6);
    }
    this.steps(x,w,y);
  }
  return outline;
 }
 steps(x,w,h,n=3){for(let i=0;i<n;i++)this.b(x,.035+(h-.035)*i/n,w+.47-i*.095,(h-.035)/n,'#b39c87',.073,.85-.21*i,.009)}
 base(l,r,h,c){
  if(this.small){this.b((l+r)/2,0,r-l,h,c,.206,.047);return}
  const n=Math.ceil((r-l)/.97);
  for(let i=0;i<n;i++)for(let j=0;j<2;j++)this.b(l+(i+.5)*(r-l)/n,j*h/2,(r-l)/n-.009,h/2-.009,c,.207,.061)
 }
 arch(x,y,w,h,t,c,z=.32,d=.09){
  const arc=(a,b)=>seq(17,i=>[x+Math.cos(i*Math.PI/16)*a,y+Math.sin(i*Math.PI/16)*b]);
  this.profile([...arc(w/2+t,h+t),...arc(w/2,h).reverse()],z,d,c)
 }
 ironwork(x,y,w,col=iron,z=1.18,h=.91){
  const n=Math.ceil(w/.249);
  for(const dy of [0,h])this.b(x,y+dy,w,.05,col,z,.056,0,'metal');
  for(let i=0;i<=n;i++)this.b(x+w*(i/n-.5),y,.027,h,col,z+.01,.033,0,'metal');
  for(const side of [-1,1]){
    let u=x+side*w/2;
    for(const dy of [0,h])this.b(u,y+dy,.047,.05,col,.27,z-.23,0,'metal');
    for(let d=.42;d<z;d+=.24)this.b(u,y,.03,h,col,d,.028,0,'metal')
  }
  if(!this.small)for(const v of [-.32,0,.32])this.loop(x+v*w,y+h/2,.132,h*.4,.026,col,z+.051,.024,'metal')
 }
 balcony(x,y,w,c=cream,hood=false){
  this.b(x,y-.175,w,.18,c,.15,1.14,.017);this.b(x,y-.24,w-.25,.07,'#baa189',.23,.94);
  this.ironwork(x,y,w-.09,iron,1.211);
  if(hood){
    this.add(new this.T.BoxGeometry(w+.11,.089,1.25).rotateX(.17).translate(x,y+2.94,.76),slate,'metal');
    for(const s of [-1,1]){
      const u=x+s*(w/2-.14);
      this.bar([u,y+1.94,.28],[u,y+2.81,1.20],.039,iron,8);
      this.b(u,y+2.8,.046,.065,iron,.22,1.13)
    }
  }
 }
 drain(x,h,c='#87524c'){
   this.bar([x,.14,.51],[x,h,.51],.122,c,11);
   this.bar([x,.2,.51],[x,.087,.73],.122,c,11);
   this.disc(x,.09,.056,.055,iron,.728,.01);
   for(const y of [.51,h*.47,h-.38,h-.1])this.bar([x,y,.51],[x,y+.05,.51],.159,c,11);
   this.bar([x,h-.1,.51],[x,h+.01,.51],.225,c,12)
 }
}
export function attach(f,other){
 const obj=other.finish();f.root.updateMatrixWorld(true);
 obj.applyMatrix4(f.root.matrixWorld.clone().invert());f.root.add(obj)
}
