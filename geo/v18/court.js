// Cylinders lost when the compact y0 asset was made. Source Mira-v13.4.5.
// Restore the missing supports and the two seat groups. Keep original box geometry in y0.
import * as T from '../../assets/three-B0k_xZFU.js'
const V=T.pt
export function metal(){
 const parts=[],pi=Math.PI,tau=2*pi,{sin,cos}=Math,box=()=>{},rand=()=>.5
 function model(g,hex,x,y,z){
  const m=new T.U();m.position.set(x-.064,y+.519,z-35.025);parts.push([g,m,new T._('#'+hex)]);return m
 }
const red='ca4936',blue='278ca0',gold='f5ae32',cream='ffe4ae',steel='a5adb7',ink='453c4b',green='438475',rust='914432',B=box
const cyl=(x,y,z,r,h,c,t=r,n=24)=>model(new T.b(t,r,h,n),c,x,y,z)
function pipe(x,y,z,X,Y,Z,d,c){
 let dir=new V(X-x,Y-y,Z-z),m=model(new T.b(d,d,dir.length()+.017,10),c,(x+X)/2,(y+Y)/2,(z+Z)/2)
 m.quaternion.setFromUnitVectors(new V(0,1,0),dir.normalize())
}
function post(x,z,h,c,r=.055){cyl(x,h/2,z,r,h,c,r,12);cyl(x,.13,z,r*1.6,.18,ink);cyl(x,h,z,r*1.2,.063,cream)}
function ring(x,y,z,r,d,c,n=24){
 for(let i=0;i<n;i++){let a=tau*i/n;B(x+r*sin(a),y,z+r*cos(a),2*r*Math.tan(pi/n)+.009,d,d,c,0,a)}
}
for(let x of [-7,-3]){
 for(let s of [-1,1]){pipe(x,.06,34+s*1.13,x,2.86,34,.073,blue);cyl(x,.13,34+s*1.13,.14,.15,'938487')}
 pipe(x,1.01,33.23,x,1.01,34.77,.05,red)
}
pipe(-7.18,2.84,34,-2.82,2.84,34,.093,red)
for(let x of [-5.94,-4.06]){
  function bar(X,Y,Z,w,h,d,c){let m=model(new T.u(),c,x+X,2.8+Y,34+Z);m.scale.set(w,h,d)}
 for(let s of [-1,1]){
 B(x+s*.38,2.8,34,.117,.26,.23,gold)
 bar(s*.38,-1.16,0,.043,2.32,.043,ink)
 bar(s*.38,-2.29,0,.07,.07,.53,blue)
 bar(s*.38,-2.11,-.205,.044,.46,.046,blue)
 }
 for(let i=-1;i<=1;i++)bar(0,-2.28,i*.154,.75,.062,.141,gold)
 bar(0,-1.98,-.21,.81,.19,.055,red)
}
// slide
for(let s of [-1,1]){
 for(let z of [32.16,33.1])post(s*.5,z,2.62,red)
 pipe(s*.5,2.62,32.16,s*.5,2.62,33.1,.048,red)
 pipe(s*.5,.1,30.96,s*.5,1.93,32.16,.06,blue)
 for(let j=1;j<=4;j++)B(s*.5,2.24,32.16+.19*j,.045,.71,.05,gold)
 for(let [a,b,y,Y] of [[33.1,35.86,1.93,.36],[35.86,36.55,.36,.27]]){
 B(0,(y+Y)/2,(a+b)/2,.94,.068,Math.hypot(Y-y,b-a)+.028,steel,0,0,Math.atan2(y-Y,b-a))
 B(s*.5,(y+Y)/2+.09,(a+b)/2,.081,.235,Math.hypot(Y-y,b-a)+.05,red,0,0,Math.atan2(y-Y,b-a))
 }
 B(s*.44,.17,36.36,.08,.28,.08,blue)
}
for(let j=1;j<=7;j++)B(0,.1+j*.23,30.96+j*.15,1,.074,.21,j%2?gold:blue)
B(0,1.89,32.63,1.06,.1,1.02,blue)
cyl(0,2.97,32.63,1.04,.68,blue,.04,4).rotation.y=pi/4
B(0,3.35,32.63,.19,.22,.19,gold,1)
// roundabout
cyl(4,.21,36,1.39,.17,blue);ring(4,.285,36,1.37,.074,cream);cyl(4,.7,36,.104,1.19,red)
ring(4,1.06,36,.42,.058,gold,18)
for(let i=0;i<6;i++){
 let a=i*pi/3,x=sin(a),z=cos(a),c=i%2?red:gold
 pipe(4,1.05,36,4+x*.42,1.05,36+z*.42,.026,red)
 B(4+x,.52,36+z,.72,.092,.41,c,0,a)
 B(4+x*1.24,.84,36+z*1.24,.73,.185,.049,c,0,a)
 for(let s of [-.3,.3]){
 let X=4+1.24*x+s*z,Z=36+1.24*z-s*x
 pipe(X,.3,Z,X,1,Z,.034,cream)
 pipe(X,.52,Z,X-.4*x,.52,Z-.4*z,.04,ink)
 }
}
// sandpit
B(-2.8,.146,38.52,2.84,.17,2.43,'f2cd88')
for(let s of [-1,1]){
 B(-2.8,.205,38.52+1.21*s,2.98,.282,.1,blue);B(-2.8+s*1.44,.205,38.52,.1,.28,2.35,red)
 for(let k of [-1,1])B(-2.8+s*1.26,.381,38.52+k*1.07,.54,.092,.5,gold)
}
cyl(-2.8,1.14,38.52,.073,2.18,green)
cyl(-2.8,2.43,38.52,1.38,.69,red,.07,16)
for(let i=0;i<16;i++){let a=i*pi/8;B(-2.8+1.35*sin(a),2.079,38.52+1.35*cos(a),.54,.095,.075,cream,0,a)}
for(let i=0;i<10;i++){let a=i*pi/5;B(-2.8+.91*sin(a),2.338,38.52+.91*cos(a),.23,.085,.24,cream,1, a,.46)}
B(-2.8,2.81,38.52,.24,.21,.24,gold,1)
cyl(-2.12,.388,39,.117,.307,red,.165);ring(-2.12,.54,39,.162,.024,gold,12)
for(let j=0;j<12;j++)B(-3.48+rand()*.37,.24,38.84+rand()*.54,.47,.23*rand()+.04,.57,'eabe73',1)
// exercise bars
for(let i=0;i<4;i++){
 let x=3.38+1.47*i,h=2.49-Math.max(0,i-1)*.47
 post(x,30.4,h,blue)
 if(i)pipe(x-1.47,h-.09,30.4,x,h-.09,30.4,.047,red)
}

 const pos=[],rgb=[]
 for(let [g,m,c]of parts){
  m.updateMatrix();g.applyMatrix4(m.matrix)
  const a=g.attributes.position
  for(let i=0;i<g.index.count;i++){let j=g.index.getX(i);pos.push(a.getX(j),a.getY(j),a.getZ(j));rgb.push(c.r,c.g,c.b)}
  g.dispose()
 }
 const geom=new T.f()
 geom.setAttribute('position',new T.d(Float32Array.from(pos),3))
 geom.setAttribute('color',new T.d(Float32Array.from(rgb),3))
 geom.computeVertexNormals();return geom
}
