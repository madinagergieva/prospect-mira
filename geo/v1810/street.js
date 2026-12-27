import {quarter} from './quarter.js'
// Alagirskaya 24–28. Y up, all lengths in metres, +Z faces the street.
// This module is independent of GIS labels and never changes gameplay records.
import * as T from '../../assets/three-B0k_xZFU.js'
import {fronts,lotRoofs} from '../v185/opposite.js'
import {courtyard} from '../v186/courtyard.js'
const V3=T.pt,pi=Math.PI
export function building(root,floorAt){
const paint=new T.H({roughness:.92}),dye=new T.H({roughness:.94,vertexColors:true,side:2})
const dark='433242',slate='695363',tile='71515a',milk='fff0cf',gold='dea862',metal='58444b',deck='76636a',cream='f2dfb6',ochre='e7ab58',baseGreen='78866a',walnut='684236'
let stateNum=15561
function rand(){stateNum=(Math.imul(1664525,stateNum)+1013904223)>>>0;return stateNum/4294967296}
const choose=s=>s[Math.floor(rand()*s.length)],cl=c=>new T._('#'+c)
const boxes=[],tmp=new T.U()
function add(o){o.castShadow=o.receiveShadow=true;root.add(o);return o}
function cube(x,y,z,w,h,d,c,ry=0,rx=0,rz=0){tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix();boxes.push([tmp.matrix.clone(),cl(c)])}
function solid(geo,x,y,z,c,rx=0,ry=0){let m=add(new T.z(geo,new T.H({color:cl(c),roughness:.9,side:2})));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');return m}
function poly(points,z,depth,c){let shape=new T.nt();for(let i=0;i<points.length;i++){let p=points[i];if(i)shape.lineTo(...p);else shape.moveTo(...p)}shape.closePath();return solid(new T.w(shape,{depth,bevelEnabled:false}),0,0,z,c)}
function rod(a,b,w,c){let v=new V3(...a),d=new V3(...b).sub(v);tmp.position.copy(v.addScaledVector(d,.5));tmp.quaternion.setFromUnitVectors(new V3(0,1,0),d.clone().normalize());tmp.scale.set(w,d.length(),w);tmp.updateMatrix();boxes.push([tmp.matrix.clone(),cl(c)])}
function loop(x,y,z,r,c,w=.023){solid(new T.lt(r,w,5,24),x,y,z,c)}
function textPlate(x,y,z,w,h,top,bot='',col='#235375'){
 let can=document.createElement('canvas');can.width=512;can.height=Math.round(512*h/w);let C=can.getContext('2d');C.fillStyle=col;C.fillRect(0,0,512,can.height);C.strokeStyle='#fef2cc';C.lineWidth=7;C.strokeRect(4,4,504,can.height-8);C.fillStyle='#fffae5';C.textBaseline='middle';C.textAlign='center';C.font='bold '+Math.floor(Math.min(can.height*(bot ? .43 : .73),710/top.length))+'px Arial';C.fillText(top,256,can.height*(bot?.35:.51),473)
 if(bot){C.font='bold '+Math.round(can.height*.19)+'px Arial';C.fillText(bot,256,can.height*.765,469)}
 let tex=new T.p(can);tex.colorSpace=T.$;tex.needsUpdate=true;let m=add(new T.z(new T.q(w,h),new T.H({map:tex,roughness:1})));m.position.set(x,y,z);m.name=top;cube(x,y,z-.047,w+.025,h+.025,.081,dark)}
const litPanes=[[],[],[]]
const glasses=['576072','8499a4','716574','545369','527188','896f70','9aabb0','6b7588']
function win(x,y,z,w=1.65,h=1.7,n=2,border=milk,rot=0,sill=true){
 const f=(xx,yy,zz,ww,hh,dd,col)=>cube(x+xx*Math.cos(rot)+zz*Math.sin(rot),y+yy,z-xx*Math.sin(rot)+zz*Math.cos(rot),ww,hh,dd,col,rot)
 f(0,0,.033,w+.17,h+.18,.115,'977964');f(0,0,.1,w,h,.12,border)
 let tint=choose(glasses)
 if(Math.abs(Math.cos(rot))>.99&&y>gy+3.1&&Math.sin(17*x+2.55*y+.15*z)>.23){
  let group=Math.abs(Math.round(x*1.1+y*4.68))%3
  for(let j=0;j<n;j++){
   let off=-w/2+w*(j+.5)/n
   litPanes[group].push([x+off*Math.cos(rot),y,z+Math.cos(rot)*.18,w/n-.105,h-.171,.015])
  }
 }
 for(let j=0;j<n;j++){let q=-w/2+w*(j+.5)/n;f(q,0,.166,w/n-.088,h-.145,.024,rand()<.3?choose(glasses):tint);if(rand()>.36)f(q-w/n*.29,0,.185,w/n*.17,h-.162,.018,rand()<.47?'c6bab1':'a9a09a');if(h>2.12)f(q,h*.211,.19,w/n-.06,.063,.078,border)}
 if(sill)f(0,-h/2-.07,.095,w+.28,.112,.29,border===milk?'e2cfad':'855b4f')
}
function air(x,y,z,s=.76){cube(x,y,z+.23,s,s*.62,.44,'e7dacc');cube(x-.058,y,z+.46,s*.56,s*.48,.023,'7c7070')
 for(let j=-2;j<3;j++)cube(x-.058,y+j*.061,z+.479,s*.57,.019,.02,'cebdb0');cube(x+s*.36,y+.085,z+.46,.093,.092,.04,'bd5340');rod([x-.25,y-.23,z],[x-.25,y-.23,z+.45],.04,dark)}
function rail(x,y,z,w,brass=true){
 for(let q=-1;q<=1;q+=2)cube(x+q*(w/2-.026),y+.49,z,.046,1,.05,dark)
 for(let j of [.1,.32,.6,.92])cube(x,y+j,z,w,j===.92?.05:.028,.051,dark)
 if(brass){loop(x,y+.49,z+.042,.254,gold,.021);loop(x,y+.49,z+.041,.175,gold,.012);for(let i=-1;i<2;i++)cube(x+i*.067,y+.51,z+.074,.026,1.02,.024,gold)}
}
function drain(x,z,y0,y1){cube(x,(y0+y1)/2,z,.113,y1-y0,.127,'654144');for(let j=y0+.81;j<y1;j+=3.21)cube(x,j,z,.18,.082,.162,dark);rod([x,y0+.2,z],[x,y0-.04,z+.24],.11,metal)}
const gy=floorAt(5,7.3),low=floorAt(-26,7.6),A=6.9,L=7.66,join=-17.5,rEdge=33.9
// Длинная светлая часть. Высота и шаг верхних окон пока рабочие.
const leftGate=2.86,rightGate=7.22
for(let [x0,x1] of [[join,leftGate],[rightGate,rEdge]]){
 let len=x1-x0,cx=(x0+x1)/2
 cube(cx,gy+1.49,-.69,len,5.25,15.18,ochre)
 cube(cx,gy+.13,-.65,len,1.94,15.26,baseGreen)
 for(let i of [1.71,2.4,3.14])cube(cx,gy+i,A+.06,len,.057,.105,'f3d9ac')
 const bays=x0===join?[[-15.72,2],[-12.013,3],[-8.53,2],[-4.973,2],[-1.61,2],[1.527,1]]:[[8.672,2],[11.995,3],[15.393,2],[18.742,2],[22.06,2],[25.402,3],[28.887,2],[32.243,2]]
 for(const [i,n] of bays){
  if(n===1)win(i,gy+2.604,A,.886,1.476,1)
  else for(let j=0;j<n;j++){
   const k=i+(j-(n-1)*.5)*.883
   win(k,gy+2.596,A,.61,1.407,1,milk,0,false)
   cube(k,gy+3.031,A+.198,.592,.056,.04,'e2ddcc')
  }
  cube(i,gy+1.818,A+.179,n*.883+.073,.084,.372,'e2d5bd')
  cube(i+.14,gy+.57,A+.133,.82,.416,.062,'c1af8f');cube(i+.14,gy+.57,A+.174,.716,.354,.036,dark)
  for(let j=-2;j<=2;j++)cube(i+.145+.118*j,gy+.56,A+.197,.028,.368,.03,'756959')
 }
}
let cx=(join+rEdge)/2,width=rEdge-join
cube(cx,gy+16.06,-.69,width,24.27,15.18,cream)
for(let [y,h,d,col] of [[3.89,.16,.34,'c99353'],[4.04,.17,.51,milk],[4.18,.11,.26,'e2c29e'],[28,.25,.42,milk],[28.25,.25,.7,slate]])cube(cx,gy+y,A,width+.26,h,d,col)
for(let a of [-16.89,-8.25,.354,9.81,17.74,27.18,32.27])drain(a,A+.274,gy+.26,gy+28.27)
for(let [x,w] of [[-13.77,.5],[-10.15,.42],[10.23,.56],[13.74,.47],[30.07,.62]])cube(x,gy+16.03,A+.37,w,24,.81,'ebd3a6')
for(let j=0;j<8;j++){
 let y=gy+5.66+j*2.99
 for(let x of [-15.26,-6.79,-.08,2.56,7.58,15.04,21.32,28.27,32.17])win(x,y,A,x===2.56||x===15.04?1.12:1.75,1.64,x===7.58||x===-.08?3:2)
 for(let x of [-11.93,11.98,25.61]){
  let full=j===5||j===6
  if(full){cube(x,y,A+.51,3.53,2.99,1.12,'f1dfbd');win(x,y+.16,A+1.07,3.34,1.96,4);continue}
  for(let i=-2;i<=2;i++){let angle=i*.31
   let dx=1.915*Math.sin(angle),dz=1.915*Math.cos(angle)-.48
   cube(x+dx*.74,y,A+dz-.69,.895,3.0,1.5,'eed7aa',angle)
   cube(x+dx,y,A+dz,.627,3,.13,'f2dbaf',angle)
   if(Math.abs(i)<2)win(x+dx,y+.03,A+dz+.065,.587,1.77,1,milk,angle,false)
   cube(x+dx,y-.923,A+dz+.158,.681,.09,.19,'865657',angle)
  }
 }
 for(let [x,w] of [[-3.52,3.66],[4.97,1.95],[18.27,3.85],[23.36,1.68]]){
  let closed=x===18.27||x===23.36||x===-3.52&&![0,2,4].includes(j)||x===4.97&&[1,2,3,6,7].includes(j)
  cube(x,y-1.28,A+.55,w+.24,.2,1.34,'cda67b')
  cube(x,y-.88,A+1.1,w+.19,.82,.19,j===1&&x<0?'dcbd9b':'f1dbb2')
  for(let q of [-1,1])cube(x+q*w*.5,y-.83,A+.56,.15,.91,1.12,'e6c399')
  if(closed){cube(x,y+.43,A+.56,w+.1,1.92,1.09,'f1dfca');win(x,y+.39,A+1.08,w,1.8,w>3?4:3,milk,0,false);cube(x,y+1.41,A+.51,w+.21,.13,1.49,'8c6864')}
  else{win(x,y+.08,A,w-.24,2.26,2);cube(x,y-.435,A+1.13,w+.22,.062,.242,metal)}
 }
 for(let x of [-8.35,.96,8.8,20.54,30.23])if(rand()<.38)air(x,y-.96,A+.11,.72)
 if([0,2,4,5,7].includes(j)){let x=[8.94,-8.46,14.01,-1.8,0.87,26.88,2,8.91][j];solid(new T.b(.348,.326,.095,14),x,y-.72,A+.69,'eee0c6',1.14,-.38);rod([x,y-1.06,A],[x,y-.8,A+.72],.04,metal)}
}
for(let i=0;i<8;i++)win(join,gy+5.36+i*2.99,-1,.71,1.06,1,walnut,-pi/2)
const top=gy+28.24
for(let q of [-1,1])cube(cx,top+1.21,-.69+q*4.02,width+.98,.24,8.62,'745056',q===1?0:pi,.288)
for(let x of [join,rEdge]){
 let end=poly([[-8.23,top-.22],[-.7,top+2.51],[6.88,top-.22]],0,.12,cream);end.rotation.y=-pi/2;end.position.x=x+.05
 solid(new T.b(.64,.64,.14,18),x-.12,top+.87,-.57,'615465',0,0).rotation.z=pi/2
 let ring=solid(new T.lt(.66,.09,6,24),x-.2,top+.87,-.57,milk);ring.rotation.y=-pi/2
 for(let q of [-1,1])rod([x-.208,top+.87,-.57+q*.6],[x-.208,top+.87,-.57],.075,milk)
}
for(let x of [-11.9,12,25.61]){for(let i=-3;i<=3;i++)cube(x+i*.52,top+.34-.067*i*i,A+.79,.57,.11,2.09,slate,0,0,-.224*i)}
// Проезд прорезан геометрически. Границы движения заданы в block.js.
let gc=(leftGate+rightGate)/2
cube(gc,gy+3.536,-.68,4.36,.784,15.19,'9f7249')
cube(gc,gy+3.535,A,4.40,.785,.161,ochre)
cube(gc,gy+3.15,A,4.428,.042,.252,'af7146')
for(let x of [leftGate+.08,rightGate-.08])cube(x,gy+1.561,A-.17,.16,3.074,.56,walnut)
// Alagirskaya 24. Solid skirt, swept grille and circular ornaments.
const wicket=new T.E()
wicket.name='Калитка · условный проход для осмотра'
wicket.position.set(3.005,0,A-.179)
root.add(wicket)
for(let x of [3.51,4.56]){
 const idx=boxes.length, childIndex=root.children.length
 const z=A-.179
 cube(x,gy+.724,z-.107,1.051,1.571,.099,'533b39')
 for(let d of [-1,1])cube(x+.494*d,gy+1.543,z-.039,.082,3.02,.146,'463136')
 for(let t=-2;t<=2;t++){
  let h=1.316+.053*Math.abs(t)
  cube(x+t*.149,gy+(h+3.016)/2,z,.028,3.016-h,.064,'69504c')
 }
 for(let y of [2.152,2.573])cube(x,gy+y,z+.011,.926,.032,.046,'795c50')
 for(let rad of [.146,.206,.257])loop(x,gy+2.151,z+.063,rad,'cd9d5a',.017)
 for(let t of [-1,0,1])cube(x+t*.069,gy+2.138,z+.105,.024,1.041-.133*Math.abs(t),.042,t?'ac824c':'ddbc7c')
 for(let i=0;i<10;i++){
  let pt=(t,y,h)=>[x-.476+.952*t,gy+y+h*(1-Math.cos(pi*t))/2,z+.043]
  const d=x<4?1:-1
  for(let [y,h] of [[2.769+(1-d)*.121,d*.235],[1.142+(1-d)*.24,d*.475]])rod(pt(i/10,y,h),pt((i+1)/10,y,h),.055,'705050')
 }
 cube(x,gy+.19,z-.034,1.014,.042,.042,'7a5750')
 cube(x-.381,gy+1.141,z+.119,.061,.132,.093,'b99674')
 if(x<4){
  const part=boxes.splice(idx)
  for(let m of root.children.slice(childIndex)){m.position.sub(wicket.position);wicket.add(m)}
  const m=new T.A(new T.u(),paint,part.length)
  part.forEach(([a,col],i)=>{a.elements[12]-=wicket.position.x;a.elements[14]-=wicket.position.z;m.setMatrixAt(i,a);m.setColorAt(i,col)})
  m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();wicket.add(m)
 }
}
cube(gc,gy+3.062,A-.21,4.28,.151,.22,walnut)
cube(7.04,gy+1.546,A-1.46,.16,3.042,2.4,'59413f')
for(let z=4.62;z<6.56;z+=.164)cube(6.948,gy+2.073,z,.043,1.93,.034,'795953')
for(let x of [2.91,5.035]){
 cube(x,gy+3.129,A+.035,.145,.16,.199,'49363a')
 cube(x,gy+3.109,A+.146,.109,.106,.059,'f4e3bb')
}
// Hand-lettered plate reads «ВЪЕЗД НЕ ЗАНИМАТЬ» in the 2024 panorama.
{
 const c=document.createElement('canvas');c.width=1024;c.height=192
 const ctx=c.getContext('2d')
 ctx.fillStyle='#422f32';ctx.fillRect(0,0,1024,192)
 ctx.strokeStyle='#ac8868';ctx.lineWidth=7;ctx.strokeRect(4,4,1016,184)
 ctx.fillStyle='#ff9473';ctx.font='bold 99px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText('ВЪЕЗД НЕ ЗАНИМАТЬ',512,102,936)
 for(let x of [27,997])for(let y of [26,166]){ctx.fillStyle='#d2b798';ctx.fillRect(x-5,y-5,10,10)}
 const tex=new T.p(c);tex.colorSpace=T.$;tex.needsUpdate=true
 const plate=add(new T.z(new T.q(.949,.181),new T.H({map:tex,roughness:.9})))
 plate.name='ВЪЕЗД НЕ ЗАНИМАТЬ';plate.position.set(4.561,gy+1.595,A+.016)
 cube(4.561,gy+1.595,A-.042,.982,.205,.107,'433739')
}
// Address always uses a hand-drawn plaque, separate from the optional historical sign.
function streetName(){
 let a=document.createElement('canvas');a.width=1024;a.height=291
 const q=a.getContext('2d');q.fillStyle='#1d5276';q.fillRect(0,0,1024,291)
 q.fillStyle='#faf1d8';q.fillRect(769,11,245,268)
 q.strokeStyle='#fcf1d8';q.lineWidth=12;q.strokeRect(6,6,1012,279)
 q.textAlign='center';q.textBaseline='middle';q.font='bold 53px Arial';q.fillText('УЛИЦА',389,66)
 q.font='bold 101px Arial';q.fillText('АЛАГИРСКАЯ',390,175,713)
 q.fillStyle='#1d5276';q.font='bold 176px Arial';q.fillText('24',891,150,222)
 let t=new T.p(a);t.colorSpace=T.$;t.needsUpdate=true
 let m=add(new T.z(new T.q(1.635,.465),new T.H({map:t,roughness:.98})))
 m.name='УЛИЦА АЛАГИРСКАЯ 24';m.position.set(2.82,gy+3.554,A+.417)
 cube(2.82,gy+3.549,A+.356,1.668,.496,.105,'3d4259')
}
streetName()

// № 28. Кровля ломаного профиля, два разных навершия и глубокие окна.
const w28=join+33.93,m28=join-w28/2,amber='e8ac48'
cube(m28,low+4.81,-.24,w28,10.77,15.8,amber)
cube(m28,low-.14,-.2,w28,1.1,15.85,'5f5557')
for(let y of [3.34,3.54,9.58,9.76])cube(m28,low+y,L,w28+.17,.128,y>4?.51:.38,milk)
for(let x of [-33.86,-26.89,-17.8])drain(x,L+.23,low+.15,low+10)
for(let z of [-2.17,.275])for(let n=0;n<4;n++)win(-33.93,low+1.98+n*3.13,z,1.14,1.71,2,walnut,-pi/2)
const wideZ=[[-8.23,9.8],[-4.8,13.07],[-.32,14.18],[4.4,13.07],[7.97,9.8]]
let cap=poly(wideZ.map(([z,y])=>[z,low+y]),0,w28,amber);cap.rotation.y=-pi/2;cap.position.x=join
for(let j=1;j<wideZ.length;j++){let [z0,y0]=wideZ[j-1],[z1,y1]=wideZ[j]
 cube(m28,low+(y0+y1)/2+.11,(z0+z1)/2,w28+.58,.23,Math.hypot(y1-y0,z1-z0)+.16,'704853',0,Math.atan2(y0-y1,z1-z0))}
cube(-25.05,low+7.13,L+.46,3.28,7.36,1.07,'f0be65')
for(let y of [5,8.05]){
 for(let ox of [-1.25,1.25])darkWindow(-30.11+ox,low+y,L+.059,.72,2.13,1,.75)
 darkWindow(-30.11,low+y,L+.17,1.277,2.437,2,.75)
 darkWindow(-25.1,low+y,L+.99,1.563,2.443,3,.44)
 darkWindow(-22.17,low+y,L,2.143,2.325,3,.73)
 darkWindow(-19.42,low+y,L,.846,1.902,2,.72)
 for(let [x,w] of [[-30.11,1.79],[-22.15,2.21]]){
  cube(x,low+y-1.22,L+.54,w+.16,.17,1.2,'bd915d');rail(x,low+y-1.16,L+1.11,w)
  for(let t of [-1,1])for(let b of [.18,.52,.93])cube(x+t*(w/2-.022),low+y-1.15+b,L+.6,.055,.04,.99,metal)
 }
}
cube(-30.15,low+10.98,L-.74,4.27,2.54,2.61,amber)
cube(-30.15,low+12.28,L-.44,4.67,.24,3.23,tile)
for(let j=-1;j<2;j++)win(-30.16+j*1.18,low+10.96,L+.58,.91,1.94,1,walnut)
rail(-30.17,low+9.84,L+1.14,1.55)
for(let i=-5;i<=5;i++){let h=12.92-i*i*.021;cube(-30.13+i*.373,low+h,L+.24,.42,.069,2.22,'e8d6bc',0,0,-.112*i);if(i%2===0)rod([-30.14+i*.373,low+12.34,L+1.19],[-30.14+i*.373,low+h,L+1.22],.04,metal)}
poly([[-26.65,low+9.82],[-26.65,low+13.82],[-25.05,low+13.92],[-18.6,low+9.79]],L-4.9,5.55,'e4aa54')
rod([-26.82,low+13.91,L+.72],[-25.03,low+14.02,L+.72],.27,tile);rod([-25.03,low+14.02,L+.72],[-18.55,low+9.82,L+.72],.27,tile)
solid(new T.b(.721,.721,.16,20),-25.04,low+12.94,L+.72,'564b56',pi/2)
loop(-25.04,low+12.94,L+.86,.738,milk,.087)
cube(-25.04,low+12.98,L+.87,1.44,.073,.064,walnut)
cube(-23.51,low+10.62,L+.8,6.32,1.89,.14,'594149')
cube(-23.51,low+10.03,L+1.36,6.45,.99,.22,'65434a')
for(let j=0;j<5;j++)for(let i=0;i<16;i++){
 const x=-26.574+i*.399+.11*(j%2)
 cube(x,low+9.638+j*.195,L+1.481,.391,.181,.045,['825b56','704d4c','76504c','7e5655'][(i*3+j)%4])
}
for(let j=0;j<3;j++)for(let i=0;i<16;i++)cube(-26.61+i*.404,low+11.403,L+1.333-.375*j,.065,.09,.364,'64454b')
for(let k of [-1,1]){
 const ax=-30.14+k*1.46
 rod([ax,low+12.28,L+.772],[ax,low+12.62,L+1.322],.054,'64454b')
}
for(let i=-6;i<7;i++){
 const x=-30.131+.32*i
 cube(x,low+12.943-.01528*i*i,L+.487,.029,.049,1.62,'765552')
 if(i<6)rod([x,low+12.912-.0153*i*i,L+1.335],[x+.32,low+12.912-.0153*(i+1)*(i+1),L+1.335],.046,'60474e')
}
air(-26.129,low+13.146,L+.659,.561)
cube(-23.51,low+11.54,L+.89,6.75,.18,1.48,tile)
for(let x of [-26.49,-23.47,-20.47])cube(x,low+10.65,L+1.39,.082,1.7,.09,walnut)
for(let x of [-27.63,-18.092])air(x,low+5.312,L+.037)
for(let [x,y]of [[-23.063,5.857],[-20.52,8.35],[-16.35,6.323]]){
 solid(new T.b(.34,.318,.107,16),x,low+y,L+.417,'ece0c6',1.22,-.27)
 rod([x,low+y-.391,L-.22],[x,low+y,L+.438],.037,'655259')
 rod([x+.181,low+y-.111,L+.473],[x+.202,low+y-.086,L+.762],.021,'564852')
}
cube(-17.317,low+1.604,7.357,.612,3.34,.353,'614436')
// The three separate street entrances are set into two glazed bays and one recessed lobby.
function darkWindow(x,y,z,w,h,panes,lintel=.73){
 const outer='715042',gl=['485869','4e6472','635a63','4f5161']
 cube(x,y,z+.046,w+.19,h+.18,.135,'bd8849')
 cube(x,y,z+.146,w+.064,h+.098,.115,outer)
 for(let i=0;i<panes;i++){
  const u=x+(i+.5-panes*.5)*w/panes,ww=w/panes-.068
  cube(u,y,z+.212,ww,h-.082,.04,gl[Math.floor(4*rand())])
  cube(u+.21*ww,y,z+.239,ww*.18,h-.09,.019,'938d83')
  if(i===0)cube(u-.32*ww,y,z+.239,.071,h-.084,.019,'c7baa5')
  if(lintel>0)cube(u,y+h*(lintel-.5),z+.263,ww,.064,.057,walnut)
 }
 cube(x,y-h*.5-.06,z+.171,w+.21,.085,.38,'64433c')
 cube(x,y+h*.5+.109,z+.011,w+.26,.104,.38,'f4c578')
}
for(let [x,z,n] of [[-30.21,L,0],[-22.21,L,1]]){
 let w=n?.995:1.034
 cube(x,low+1.529,z+.106,w+.245,2.638,.218,'664233')
 for(let j of [-1,1]){
  const X=x+j*(n?.89:1.046)
  darkWindow(X,low+1.91,z,n?.727:1.02,1.431,1,.75)
  cube(x+j*(w*.5+.034),low+1.53,z+.265,.078,2.58,.176,'563a32')
 }
 cube(x,low+1.51,z+.224,w,2.48,.104,'623c2b')
 for(let [a,b,col] of [[.42,.84,'425464'],[.93,2.276,'344c55'],[2.351,2.73,'58616c']]){
  cube(x,low+(a+b)*.5,z+.286,w-.134,b-a,.055,col)
  cube(x-.19,low+(a+b)*.5,z+.32,.114,b-a,.018,'7f9393')
 }
 for(let y of [.61,1.18,1.25,2.016]){
  const X=x+.104*Math.sin(y*17)
  cube(X,low+y,z+.34,.59,.041,.018,y>1.8?'92877e':'788585')
 }
 cube(x+.33,low+1.37,z+.402,.036,.419,.09,'c5afa1')
 cube(x,low+.165,z+.45,1.46,.17,.771,'a68d75')
 cube(x,low+.25,z+.47,1.45,.05,.79,'ceb595')
 cube(x,low+2.99,z+.29,.263,.27,.15,'76513c')
 cube(x,low+2.987,z+.381,.207,.185,.053,'eddac1')
}
darkWindow(-27.21,low+1.93,L,1.085,1.432,1,.906)
darkWindow(-19.64,low+1.916,L,1.848,1.443,3,0)
for(let t of [0,1,2]){
 let z=L+.91-t*.18
 cube(-25.08,low+.062+t*.088,z-.24,2.428,.115,1.06-t*.35,'ad9172')
 cube(-25.08,low+.116+t*.088,z-.24,2.459,.038,1.09-t*.35,'e1c9a7')
}
let lobby=-25.08
cube(lobby,low+1.576,L+.091,1.28,2.615,.166,'583831')
cube(lobby,low+1.533,L+.196,1.097,2.423,.089,'392e33')
for(let q of [-1,1]){
 cube(lobby+.479*q,low+1.55,L+.268,.058,2.37,.043,'684841')
 for(let i=-1;i<=1;i++)loop(lobby+.112*q,low+1.517+i*.257,L+.289,.129,'997155',.023)
}
for(let y of [.482,2.573,2.708])cube(lobby,low+y,L+.256,1.02,.054,.049,'97684a')
cube(lobby,low+1.546,L+.309,.052,1.424,.047,'a88866')
cube(lobby+.422,low+1.41,L+.357,.039,.288,.101,'c1936d')
cube(lobby+.836,low+1.74,L+.156,.118,.218,.14,'594042')
solid(new T.b(.14,.14,.12,16),lobby,low+3.06,L+.321,'ffedc8',pi/2)
loop(lobby,low+3.06,L+.39,.135,metal,.02)
cube(-25.05,low+3.402,L+.56,3.349,.274,1.39,'f2bf6e')
air(-26.08,low+2.95,L+.094)
textPlate(-17.981,low+3.313,L+.366,.448,.307,'28')
for(let x of [-20.94,-19.8,-18.761]){
 rod([x,low+3.08,L+.084],[x-.135,low+3.154,L+.557],.044,'d8bb93')
 cube(x-.135,low+3.129,L+.549,.157,.109,.137,'f4e3bd')
}
for(let k=0;k<12;k++){
 let w=t=>[-21.08+t*2.424,low+3.048-.19*Math.sin(Math.PI*t),L+.311]
 rod(w(k/12),w((k+1)/12),.018,'846041')
}
for(let x of [-17.496,-17.397,-17.299,-17.201,-17.101])
 cube(x,low+1.593,L-.152,.061,3.063,.107,'533b3a')
// Independent removable lettering, based on the 2024 panorama. No contact data.
const banner=new T.E()
banner.name='№ 28 · вывеска по панораме 2024 года';banner.visible=false;root.add(banner)
function sign28(x,y,z,w,h,lower){
 const a=document.createElement('canvas');a.width=960;a.height=Math.round(960*h/w)
 const q=a.getContext('2d'),H=a.height
 q.fillStyle='#15386a';q.fillRect(0,0,960,H)
 q.lineWidth=7;q.strokeStyle='#92acc6';q.strokeRect(6,6,948,H-12)
 q.fillStyle='#fff5dc';q.textAlign='center';q.textBaseline='middle'
 q.font='bold '+(lower?132:144)+'px Georgia, serif';q.fillText('O X F O R D',480,lower?153:118,853)
 q.fillRect(163,lower?261:196,634,4)
 q.font='bold '+(lower?68:56)+'px Arial';q.fillText('ЦЕНТР РАЗВИТИЯ ДЕТЕЙ',480,lower?350:255,861)
 if(lower){
  q.beginPath();q.arc(480,H*.635,202,0,2*pi);q.lineWidth=14;q.stroke()
  q.beginPath();q.moveTo(480,H*.55);q.lineTo(480,H*.705)
  for(let t of [-1,1]){q.moveTo(480,H*.58);q.lineTo(480+t*136,H*.54);q.lineTo(480+t*136,H*.673);q.lineTo(480,H*.705)}q.stroke()
 }
 let t=new T.p(a);t.colorSpace=T.$;t.needsUpdate=true
 let front=new T.z(new T.q(w,h),new T.H({map:t,roughness:.985}));front.position.set(x,y,z)
 let frame=new T.z(new T.u(),new T.H({color:cl('363651'),roughness:.91}));frame.position.set(x,y,z-.063);frame.scale.set(w+.034,h+.034,.111)
 front.receiveShadow=true;frame.castShadow=true;banner.add(front,frame)
}
sign28(-32.321,low+2.916,L+.399,2.136,.667,false)
sign28(-32.777,low+1.703,L+.289,1.149,1.644,true)

// Courtyard-facing walls. The doors follow the old game's entrance axes,
// not a claim about their location in the real courtyard.
const rear=-8.28, rearLow=-8.14
for (const x of [3.16,6.91]){
 for(let z of [3.55,-4.76]){
  cube(x,gy+2.88,z,.34,.075,.94,'5e4d4a')
  cube(x,gy+2.833,z,.26,.044,.79,'fff1be')
 }
}
for(let z=-7.55;z<6.56;z+=2.8){
 for(let q of [-1,1]){
  const x=q<0?leftGate:rightGate
  cube(x,gy+1.47,z,.094,3.2,.14,'b78964')
  const z0=z-.4,z1=Math.min(A-.34,z+2.39)
  cube(x,gy+.37,(z0+z1)/2,.15,.88,z1-z0,'726555')
  cube(x,gy+2.86,(z0+z1)/2,.12,.17,z1-z0,'e8c99a')
 }
 cube(gc,gy+2.994,z,4.35,.24,.14,'d5b78f')
}

// Low wall outlining a flower garden past the rear opening. Leave the walkable exit clear.
for(let x0 of [-14.45,12.33]){
 const z=-14.12
 for(let b=0;b<4;b++){
  let x=x0+b*.85
  cube(x,floorAt(x,z)+.245,z,.842,.55,.16,'ac6752')
  cube(x,floorAt(x,z)+.55,z,.85,.10,.245,'d7a981')
 }
}
for(let [x,z,bottom] of [[-28.73,rearLow,low],[-5.07,rear,gy],[25.35,rear,gy]]){
 const y=floorAt(x,z-.8)
 cube(x,y+1.61,z-.06,2.22,2.96,.29,'9a785b')
 cube(x,y+1.62,z-.205,1.78,2.57,.14,'3e514f')
 for(let q of [-1,1]){
  cube(x+.38*q,y+2.01,z-.288,.68,1.15,.048,'52677a')
  cube(x+.085*q,y+1.43,z-.38,.044,.37,.09,'bac0bf')
  cube(x+q*.975,y+1.88,z-.34,.088,2.93,.107,'76554c')
 }
 cube(x,y+3.15,z-.71,2.72,.17,1.64,'7c5351',0,-.077)
 cube(x,y+3.01,z-.71,1.04,.061,.32,'f1d392')
 for(let j=0;j<3;j++)cube(x,y+.07+j*.102,z-.82+j*.175,2.6,.147,1.64-j*.35,'cdbca7')
 for(let q of [-1,1]){
  const a=x+q*1.22
  for(let k=0;k<2;k++)cube(a,y+.61+.197*k,z-1.49+k*.95,.052,.91,.052,metal)
  rod([a,y+1.054,z-1.51],[a,y+1.31,z-.21],.07,'614f56')
 }
}
for(let x of [-32.2,-25.52,-22.16,-19.05]){
 for(let f=0;f<3;f++)win(x,low+1.93+3.03*f,rearLow,1.86,1.82,2,walnut,pi)
}
for(let x of [-15.62,-12.15,-8.78,-5.07,-1.7,1.23,4.97,8.52,11.95,15.25,18.79,22.07,25.35,28.59,32.01]){
 const door=x===-5.07||x===25.35, arch=x===4.97
 if(!arch&&!door){
  win(x,gy+2.46,rear,1.62,1.6,2,milk,pi)
  cube(x,gy+.46,rear-.16,.86,.37,.034,slate)
  for(let t=-2;t<=2;t++)cube(x+t*.148,gy+.46,rear-.189,.025,.44,.032,'bca787')
 }
 for(let f=0;f<8;f++){
  const y=gy+5.68+f*2.99, balcony=[-12.15,-1.7,11.95,22.07,28.59].includes(x)
  if(balcony){
   cube(x,y-1.17,rear-.55,3,.19,1.37,'b48d70')
   cube(x,y-.72,rear-1.134,2.94,.76,.16,choose(['ebcd9b','e9c48e','eed2a2']))
   for(let q of [-1,1])cube(x+q*1.41,y-.7,rear-.62,.14,.8,1.07,cream)
   if((f+Math.round(x))%4!==0){
    cube(x,y+.55,rear-.54,2.93,2.07,1.15,cream)
    win(x,y+.6,rear-1.134,2.77,1.73,4,rand()<.26?walnut:milk,pi,false)
   }else{
    win(x,y+.09,rear,1.85,2.21,2,milk,pi);cube(x,y-.27,rear-1.14,3,.086,.2,'806862')
   }
  }else{
   win(x,y+(door?.4:0),rear,door?1.17:1.75,door?2.16:1.69,2,milk,pi)
   if(rand()<.21)airBack(x+.99,y-1.15)
  }
 }
}
function airBack(x,y){
 cube(x,y,-8.55,.69,.49,.43,'e1d8cc')
 cube(x,y,-8.79,.49,.33,.06,'958783')
 for(let j=-1;j<2;j++)cube(x,y+j*.091,-8.84,.49,.028,.052,'ceb7a7')
}
for(let x of [-17.19,-6.84,1.75,10,19.96,33.44]){
 cube(x,gy+14.2,rear-.25,.12,27.61,.12,'765352')
 for(let k=1;k<10;k++)cube(x,gy+k*2.92,rear-.25,.19,.075,.18,'574648')
}
for(let i=0;i<8;i++)win(rEdge,gy+5.51+i*2.99,-1,.91,1.14,1,milk,pi/2)
for(let x of [join+5,join+16,join+32,join+44]){
 cube(x,top+2.11,-2.36,1.42,1.36,.97,'ad7967')
 cube(x,top+2.8,-2.36,1.62,.16,1.16,'5c4853')
 cube(x,top+2.5,-2.88,1.03,.22,.07,'675259')
}
for(let x of [join+2,join+41]){
 cube(x,top+3.64,-.51,.074,2.52,.083,metal)
 for(let j=0;j<3;j++)cube(x,top+4.62-.23*j,-.51,1.19-.24*j,.043,.05,metal)
}
// Roof joins and guttering. The two masses share the historic block anchor.
for(let x=join+.1;x<rEdge;x+=1.18)for(let q of [-1,1])cube(x,top+1.345,-.69+q*4.02,.024,.043,8.58,'885c5b',q===1?0:pi,.288)
cube(cx,top+2.49,-.69,width+.95,.15,.28,'553c4a')
for(let z of [rear-.39,A+.62])cube(cx,top-.026,z,width+.81,.187,.21,slate)

const V=V3
function model(geo,col,x,y,z){return solid(geo,x,y,z,col)}
function box(x,y,z,w,h,d,c,t,a,b,k){cube(x,y,z,w,h,d,c,a||0,b||0,k||0)}
function laundry(x,y,s){
 const height=u=>y-.25-.102*(1-u*u/2.56),D=10.4*s;
 for(let a of [-1,1]){box(x+a*1.6,y-.25,s*10.08,.04,.05,.79,'514455');box(x+a*1.6,y-.16,D,.04,.2,.04,'514455')}
 for(let i=0;i<32;i++){let u=-1.55+i*.1;box(x+u,height(u),D,.104,.012,.012,'342e42',0,0,0,.08*u)}
 function item(u,w,h,type,c,trim){
 let points=[],norms=[],colors=[],idx=[],N=32
 function P(i,j){
 let a=i/N,b=j/N,t=a*2-1;
 let X=u+t*w/2+.065*b*b+.015*Math.sin(b*5+u)*b;
 let Y=height(X)-h*b+.022*b*Math.sin(a*8+u)+.013*b*Math.sin(a*17);
 let Z=D+s*(.038+.016*Math.sin(a*17+2*b+u)*(.55+b)+.007*Math.cos(a*34)+.088*b*b);
 return [x+X,Y,Z]}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
 let t=Math.abs(i-15.5)/16,k=c
 if(type=='tee'){
 if(t>.635&&(j>11||j<(t-.62)*18)||t<.24&&j<3-t*11)continue
 if(t<.28&&j<4-t*10||j>29||t>.84)k=trim
 if(j>11&&j<25&&j%5<2)k=trim
 }else if(type=='pants'){
 if(j>9&&t<(j-9)*.01)continue
 if(j<2||j>29||t>.94)k=trim
 }else if(type=='sock'){if(i>19&&j<22)continue;if(j<4||j>27||i>24)k=trim}
 else if(j==4||j==6||j==27||j==29)k=trim
 let l=points.length/3,cl=new T._('#'+k)
 for(let [I,J] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){points.push(...P(I,J));let normal=new V(...P(I+1,J)).sub(new V(...P(I-1,J))).cross(new V(...P(I,J-1)).sub(new V(...P(I,J+1)))).normalize().multiplyScalar(-1);norms.push(...normal.toArray());let shade=.78+.235*Math.cos(I*.53+J*.06+u)+.078*Math.sin(I*1.07);colors.push(cl.r*shade,cl.g*shade,cl.b*shade)}
 idx.push(l,l+1,l+2,l,l+2,l+3)}
 let geo=new T.f();geo.setAttribute('position',new T.d(new Float32Array(points),3));geo.setAttribute('color',new T.d(new Float32Array(colors),3));geo.setIndex(idx);geo.setAttribute('normal',new T.d(new Float32Array(norms),3));let m=model(geo,'ffffff',0,0,0);m.material.vertexColors=true;m.receiveShadow=false;m.material.onBeforeCompile=sh=>sh.vertexShader=sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,0.,1.);')
 for(let a of type=='sock'?[-1]:[-1,1]){let dx=u+a*w*(type=='tee'?.23:.36);box(x+dx,height(dx)+.012,D+s*.044,.031,.116,.045,a>0?'efac59':'9c5744',0,0,0,a*.12)}
 }
 item(-1.23,.49,.79,'towel','fff4d9','c48374')
 item(-.51,.85,.66,'tee','fff7e6','4e8091')
 item(.28,.48,.87,'pants','53618c','313757')
 item(.76,.19,.38,'sock','ede9d8','b54846');item(.98,.19,.37,'sock','ede9d8','b54846')
 item(1.33,.36,.63,'towel','df7b67','ffcf96')
}

laundry(-12.15,gy+8.8,-1)
laundry(22.07,gy+11.73,-1)
const pp=[],cc=[]
function plane(a,b,c,d,co){let q=cl(co);for(let p of [a,b,c,a,c,d]){pp.push(...p);cc.push(q.r,q.g,q.b)}}
function piece(x1,x2,z1,z2,h,col){let n=Math.ceil((x2-x1)/2),m=Math.ceil((z2-z1)/2);let p=(i,j)=>{let x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*j/m;return [x,floorAt(x,z)+h,z]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)plane(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),col)}

// Follow the actual terrain even under the portal. The parking apron replaces only
// the former flowerbed on the house side. Two separate walks flank the opening.
piece(-50.7,50,8.48,20.78,.036,'8f8488')
piece(-34,34,6.65,15.14,.043,'908589')
piece(-50.7,-34,8.15,11.86,.119,'cdb8a9')
piece(34,50,7.23,11.51,.115,'cdb8a9')
// Depressed drive behind number 24. Depth, slope and the side path are working dimensions.
const deckLevel=(x,z)=>floorAt(x,z)+.081
const lowEnd=-8.57,highEnd=6.35
const incline=(x,z)=>deckLevel(x,z)-Math.max(0,Math.min(1,(highEnd-z)/(highEnd-lowEnd)))*2.62
const drv=(x,z,h=0)=>[x,incline(x,z)+h,z]
piece(2.84,4.24,-8.69,10.64,.073,'bbaea1')
piece(4.21,7.23,6.35,10.64,.073,'91898a')
for(let z=-7.55;z<6.57;z+=1.38)piece(3,4.13,z,z+.016,.086,'89766e')
for(let j=0;j<20;j++){
 const z=lowEnd+(highEnd-lowEnd)*j/20, z1=z+(highEnd-lowEnd)/20
 plane(drv(4.12,z),drv(4.12,z1),drv(7.23,z1),drv(7.23,z),j<4?'3e3843':j<10?'514b52':'73686a')
 for(let x of [4.19,7.13]){
  plane(drv(x,z,-.11),drv(x,z1,-.11),[x,deckLevel(x,z1)+.09,z1],[x,deckLevel(x,z)+.09,z],x<5?'978682':'8a7374')
 }
 for(let x of [4.32,6.91])plane(drv(x,z,.012),drv(x,z1,.012),drv(x+.093,z1,.012),drv(x+.093,z,.012),'9e8a73')
 if(j<19)rod(drv(4.28,z,.018),drv(7.07,z,.018),.028,'493e45')
}
for(let z of [6.39,-8.21]){
 let y=incline(5.58,z)
 cube(5.62,y+.009,z,2.77,.029,.25,'443e45')
 for(let i=0;i<30;i++)cube(4.3+i*.09,y+.034,z,.036,.024,.23,'92837c')
}
const lip=deckLevel(5.62,lowEnd)
cube(5.62,lip-1.34,lowEnd-.075,3.04,2.96,.28,'262230')
cube(5.62,lip-.109,lowEnd+.103,3.1,.398,.42,'77635a')
cube(5.62,lip-1.526,lowEnd+.074,2.8,2.392,.064,'332e38')
for(let i=0;i<14;i++)cube(5.62,lip-.373-i*.166,lowEnd+.117,2.82,.017,.024,'453d44')
for(let x of [4.16,7.12]){
 cube(x,lip-.95,lowEnd+.127,.143,3.45,.31,'a0897d')
 cube(x,lip+.67,lowEnd+.25,.13,.117,.11,'e8ae63')
}
const wrought='393342'
for(let j=0;j<10;j++){
 const z=lowEnd+j*1.48
 let a=deckLevel(4.19,z),b=deckLevel(4.19,z+1.48)
 rod([4.17,a+.097,z],[4.17,b+.097,z+1.48],.166,'d4b8a0')
 if(j<8){
  cube(4.155,a+.478,z,.052,.975,.052,wrought)
  rod([4.155,a+.907,z],[4.155,b+.907,z+1.48],.053,wrought)
  rod([4.155,a+.507,z],[4.155,b+.507,z+1.48],.029,wrought)
  cube(4.155,a+.315,z+.76,.039,.41,.039,wrought)
 }
}
for(let z of [-8.57]){
 const y=lip
 for(let x of [4.15,4.86,5.51,5.6,5.69,6.34,7.11])cube(x,y+.54,z,.03,1.08,.04,wrought)
 for(let h of [.235,.887])cube(5.64,y+h,z,3.02,.04,.055,wrought)
 for(let r of [.194,.273,.352])loop(5.6,y+.541,z+.036,r,'42393b',.018)
 for(let d of [-1,1]){
  cube(5.6+d*.91,y+.492,z,.873,.035,.038,wrought)
  cube(5.6+d*.49,y+.359,z,.034,.291,.04,wrought)
  cube(5.6+d*1.33,y+.688,z,.034,.41,.04,wrought)
  cube(5.6+d*.312,y+.86,z,.61,.077,.068,wrought)
 }
}
// A low transverse wall and the dark blue silhouette above its coping, as seen through the gate.
const backZ=-27.52, oxWall=5.53,baseWall=floorAt(oxWall,backZ),wH=baseWall+2.42
const clay=['b76952','b66550','bc6c51','ad614f','b96b52','c3795a','b46550','b4644c']
for(let j=-7;j<7;j++){
 let x=oxWall+2.61*j, a=x+1.305
 cube(a,wH-1.303,backZ,2.622,2.869,.32,'985749')
 for(let row=0;row<23;row++){
  let h=wH-2.214+row*.0935
  for(let col=0;col<10;col++){
   let bx=x+col*.261+(row%2?.13:0)
   cube(bx,h,backZ+.168,.25,.083,.061,clay[(col*col*3+row*11+j*7+col*13+86)%8])
  }
 }
 for(let t=0;t<11;t++)cube(x+.105+t*.232,wH-.132,backZ+.204,.125,.11,.143,'cd815a')
 cube(a,wH-.031,backZ,2.62,.082,.518,'d68b66')
 cube(a,wH+.022,backZ,2.623,.044,.575,'70515a')
 cube(a,wH-2.446,backZ,2.62,.39,.45,'866959')
 cube(x,wH-1.23,backZ+.17,.204,2.69,.251,'d4875e')
 cube(x,wH-.019,backZ+.14,.244,.139,.42,'e09e79')
 cube(x+.349,wH-.274,backZ+.211,.104,.108,.028,'593b38')
 cube(x-.075,wH-1.23,backZ+.294,.045,2.31,.026,'eca773')
}
cube(oxWall+18.19,wH-1.23,backZ+.17,.19,2.67,.25,'d4875e')
for(let h of [0,.383])rod([3.56,baseWall+.08+h,backZ+.339],[5.49,baseWall+.08+h,backZ+.339],.036,'79493d')
for(let x of [3.58,5.49])cube(x,baseWall+.266,backZ+.338,.044,.519,.047,'855044')
for(let i=0;i<4;i++){
 let x=1.56+i*1.19
 cube(x,wH+.635,backZ-1.86,1.21,.789,1.92,'325482',0,-.085)
 cube(x,wH+.676,backZ-.855,1.045,.648,.069,'37496a')
 for(let j=0;j<8;j++)cube(x-.44+j*.123,wH+.676,backZ-.805,.031,.616,.055,'596989')
 cube(x-.55,wH+.676,backZ-.82,.058,.813,.07,'7693b4')
 cube(x,wH+1.063,backZ-.89,1.21,.053,.27,'8896b8')
}
cube(3.92,wH+.899,backZ-1.25,.211,1.54,.29,'8b473f')
rod([-.69,wH+.067,backZ-1.29],[1.14,wH+.98,backZ-1.29],.327,'446389')
for(let x of [7.03,8.7]){
 cube(x,wH-.71,backZ+.245,.035,1.75,.048,'764434')
 rod([x,wH-.38,backZ+.29],[x,wH-.074,backZ+.85],.042,'64464a')
}
for(let [x0,x1] of [[-34,2.72],[7.38,34]]){piece(x0,x1,6.73,10.53,.132,'cfbaad');piece(x0,x1,10.38,10.64,.15,'dfccba')
 for(let x=x0;x<x1;x+=.79){piece(x,x+.02,8,10.41,.148,'a69188')}
 for(let z=8;z<10.5;z+=.8)piece(x0,x1,z,z+.016,.149,'a79186')
 for(let x=x0+.08;x<x1-.2;x+=2.79)piece(x,x+.089,10.7,15.09,.071,'eee4ce')
 for(let x=x0+.46;x<x1-.49;x+=1.17)cube(x,floorAt(x,10.48)+.07,10.49,1.169,.14,.28,'dcc9b4')
}

piece(-51,50,20.64,23.98,.104,'c8b7a5')
piece(-51,50,20.49,20.73,.14,'e6d3bb')
for(let x of [-43.1,-35.7,-18.55,-14,1.01,17.14,31.54,43.73]){
 piece(x-1.26,x+1.26,20.75,22.43,.134,'899058')
}
for(let x of [-48,-20.71,-6,9,25,48]){let y=floorAt(x,21.76)
 cube(x,y+3.35,21.81,.22,7.16,.21,'887870')
 for(let h of [3.05,5.54,6.05])cube(x,y+h,21.81,.29,.135,.28,metal)
 if(x===-20.71||x===9){rod([x,y+6.11,21.79],[x,y+7.39,21.24],.091,dark);rod([x,y+7.39,21.24],[x,y+7.85,20.36],.093,dark);cube(x,y+7.82,19.94,.23,.145,.92,'786166');cube(x,y+7.75,19.88,.18,.069,.6,milk)}
}
for(let [u,v] of [[-48,-20.71],[-20.71,-6],[-6,9],[9,25],[25,48]])for(let n=0;n<4;n++){
 let at=t=>[u+(v-u)*t,floorAt(u,21.78)*(1-t)+floorAt(v,21.78)*t+5.73+n*.24-4*t*(1-t)*(.53+.09*n),21.72+n*.047]
 for(let j=0;j<12;j++)rod(at(j/12),at((j+1)/12),.026,metal)
}
// Neighbouring lots. Keep the footprints and gaps from the map. The street
// elevation is a visual approximation, deliberately without address labels.
function lowSide(points,h,color,cap,gate,idx){
 let [a,b]=points,dx=b[0]-a[0],dz=b[1]-a[1]
 let w=Math.hypot(dx,dz),r=-Math.atan2(dz,dx),cs=Math.cos(r),sn=Math.sin(r)
 const pt=(u,z)=>[a[0]+u*cs+z*sn,a[1]-u*sn+z*cs]
 const eave=floorAt(...pt(w/2,0))+h
 const bay=(u,y,z,W,H,D,k)=>{let [x,v]=pt(u,z);cube(x,y,v,W,H,D,k,r)}
 const panel=(u0,u1,k)=>{
   const [x0,z0]=u0,[x1,z1]=u1,y0=floorAt(x0,z0)-.44,y1=floorAt(x1,z1)-.44
   plane([x0,y0,z0],[x1,y1,z1],[x1,eave,z1],[x0,eave,z0],k)
 }
 for(let i=0;i<points.length;i++){
  const p=points[i],q=points[(i+1)%points.length];panel(p,q,color)
  const l=Math.hypot(q[0]-p[0],q[1]-p[1])
  cube((q[0]+p[0])*.5,eave-.15,(q[1]+p[1])*.5,l+.18,.26,.33,'dfc094',-Math.atan2(q[1]-p[1],q[0]-p[0]))
 }
 // Roof triangle fan along the true angled frontage, with extensions over rear wings.
 const tail=points.at(-1),depth=Math.min(idx===4?8.21:idx===2?15:28,Math.hypot(tail[0]-a[0],tail[1]-a[1]))
 const pt3=(u,z,off=0)=>{let [x,v]=pt(u,z);return[x,eave+off,v]}
 let A=pt3(-.29,-.36),B=pt3(w+.29,-.36),C=pt3(w+.29,depth+.26),D=pt3(-.29,depth+.26),ha=pt3(w*.23,depth*.49,1.66),hb=pt3(w*.77,depth*.49,1.66)
 plane(A,ha,hb,B,cap);plane(C,hb,ha,D,cap);plane(A,D,ha,A,cap);plane(B,hb,C,B,cap)
 rod(ha,hb,.143,'554853')
 for(let j=1;j<w;j+=1.38){let at=Math.min(1,Math.min(j,w-j)/(w*.23));rod(pt3(j,-.34,.024),pt3(j,depth*.49*at,1.66*at+.04),.043,'876866')}
 // Seal back wings along the original roof triangulation.
 for(let trio of lotRoofs[idx]){
  let f=trio.map(([x,z])=>[x,eave+.025,z]);plane(...f,f[0],cap)
 }
 for(let i of [1.73,w-1.6]){let [x,z]=pt(i,depth*.71);cube(x,eave+1.26,z,.62,1.43,.57,'af7156');cube(x,eave+2.01,z,.78,.13,.71,'685259')}
 bay(w/2,eave-.32,-.094,w+.23,.12,.19,'fbdfb3')
 bay(w/2,eave-h+.08,-.034,w,.97,.18,'865d55')
 for(let u of [.25,w-.25]){
  bay(u,eave-h*.5,-.137,.35,h,.28,'d59b72')
  for(let i=0;i<h-.65;i+=.51)bay(u,eave-.58-i,-.185,.49,.103,.25,'edbb87')
 }
 const n=Math.max(2,Math.floor(w/2.54))
 for(let i=0;i<n;i++){
   const u=(i+.5)*w/n
   if(Math.abs(u-gate)<2.79||idx===2&&u<7.7||idx===4&&w-u<3.6)continue
   if(idx===4){
    bay(u,eave-3.97,-.189,1.255,.779,.16,'e0b48d');bay(u,eave-3.967,-.287,1.019,.661,.125,'52383a');
   }
   for(let j=0;j<(h>5?2:1);j++){
    let [x,z]=pt(u,-.055),y=eave-1.77-j*3.13
    win(x,y,z,1.31,1.97,idx===1?3:2,idx===2?'6d463b':'f3dfb9',pi+r)
    bay(u,y+1.18,-.189,1.77,.19,.3,'e5b58a');bay(u,y+1.31,-.158,1.21,.09,.19,'f0d7b6')
    bay(u,y-1.09,-.18,1.63,.18,.29,'e3b18a')
    bay(u,y+.45,-.235,1.3,.063,.101,'ddc297')
    for(let d of [-1,1])bay(u+d*.806,y,-.101,.103,2.13,.14,'e2ad7f')
   }
 }
 if(gate<0||idx===2||idx===4)return
 let gy=floorAt(...pt(gate,0))
 bay(gate,gy+1.26,-.135,4.35,2.84,.38,'803c39')
 for(let u=-9;u<10;u++)bay(gate+u*.211,gy+1.32,-.345,.146,2.61,.062,u%2?'9d4b44':'93483a')
 for(let d of [-1,1]){
  bay(gate+d*2.15,gy+1.48,-.218,.55,3.16,.65,'b1674e')
  bay(gate+d*2.15,gy+3.01,-.23,.75,.22,.85,'edbb86')
  bay(gate+d*.115,gy+1.34,-.444,.051,2.71,.045,'682f2d')
 }
 for(let i=-9;i<=9;i++){
  let h=2.79+.479*(1-(i/9)**2)
  bay(gate+i*.219,gy+(2.6+h)/2,-.223,.23,h-2.6,.47,'aa6346')
  bay(gate+i*.219,gy+h,-.272,.24,.082,.56,'eaba8c')
 }
}
const styles=[[4.07,'b85b42','70494a',6.9],[7.03,'984e39','745b56',17.72],[3.443,'e4c595','77706c',-1],[3.78,'ba7959','82625d',16.12],[4.361,'954839','6c4852',-1]]
fronts.forEach((v,i)=>lowSide(v,...styles[i],i))
// Short infill on the opposite side, estimated from panorama towards no. 25.
// There is no reliable house-number evidence at this spot.
function oppositeEntrance(){
 const x=-27.323,z=22.414,y=floorAt(x,z)
 const face=(u,v,d,w,h,b,c)=>cube(x+u,y+v,z-d,w,h,b,c)
 face(0,1.36,-.205,3.257,3.09,.488,'a77662')
 for(let j=0;j<13;j++)for(let k=-3;k<=3;k++){
  const u=k*.455+(j%2?.082:-.082),v=.079+j*.227
  if(Math.abs(u)<1.17&&v<2.64-.32*u*u)continue
  face(u,v,.066,.431,.204,.069,['bc8164','b17961','a66e58','cb9476'][(j+k+6)%4])
 }
 face(0,2.973,-.006,3.57,.156,.651,'705252')
 face(0,3.088,-.028,3.684,.084,.701,'99695e')
 for(let k=-10;k<=10;k++){
  let u=k*.106,h=2.485-.365*u*u
  face(u,h*.5,.087,.108,h,.105,k%2?'883d38':'853c39')
  face(u,h+.11,.126,.118,.218,.193,'d2a27d')
  face(u,h+.263,.12,.121,.052,.199,'894f49')
 }
 face(0,1.218,.158,.044,2.461,.079,'652934')
 for(let q of [-1,1]){
  face(q*1.151,1.067,.095,.191,2.15,.22,'d89974')
  for(let j=0;j<10;j++)face(q*1.147,j*.21+.063,.196,.222,.026,.067,'97604f')
  face(q*.112,1.223,.192,.041,.244,.09,'c9905d')
 }
 // Light two-tone street wall, small opening and hipped roof to the left.
 face(4.602,1.68,-.619,5.956,3.62,.273,'efce9e')
 face(4.602,.513,-.427,5.954,1.43,.169,'d59a82')
 face(4.602,3.486,-.437,6.072,.162,.393,'846259')
 const left=[x+1.4,y+3.54,z+.288],right=[x+7.86,y+3.54,z+.288],apex=[x+4.81,y+5.176,z+2.294]
 plane(left,apex,right,left,'95887a')
 for(let j=0;j<=32;j++){
  const t=j/32
  rod([left[0]+t*6.46,left[1]+.017,left[2]],apex,.034,'796e65')
 }
 plane(left,[x+1.422,y+3.51,z+4.559],apex,left,'675958')
 plane(right,apex,[x+7.87,y+3.51,z+4.55],right,'786e62')
 face(2.633,1.991,-.318,1.437,.852,.181,'fff3d4')
 face(2.633,1.991,-.202,1.169,.582,.074,'605556')
 face(2.633,1.991,-.147,.064,.582,.042,'e8d4b8')
 for(let u of [4.215,5.91]){
  face(u,1.747,-.323,1.14,1.89,.187,'f6e0bf')
  face(u,1.747,-.182,.94,1.637,.119,'74675f')
  face(u,1.747,-.086,.072,1.667,.09,'e4cba3')
  face(u,2.254,-.086,.974,.074,.09,'eedebf')
 }
 // Narrow pedestrian door beyond the gate.
 face(-2.431,1.359,-.349,1.251,2.962,1.026,'693d36')
 for(let i=-4;i<=4;i++)face(-2.431+i*.125,1.313,.192,.117,2.694,.066,i%2?'6e5044':'754e41')
 for(let q of [-1,1])face(-2.43+q*.705,1.481,-.083,.204,3.041,.89,'b97555')
 face(-2.434,2.93,.178,1.548,.174,.412,'d69268')
 face(-2.815,1.287,.297,.072,.237,.081,'dcbb85')
}
oppositeEntrance()

let fenceY=floorAt(-42,10);cube(-46.7,fenceY+1.67,8.16,9.6,3.42,.25,'296caf')
for(let x of [-40.73,-37.4]){cube(x,fenceY+1.06,8.13,3.34,2.44,.27,'b5a28c');for(let i=-1;i<=1;i+=2)cube(x+1.53*i,fenceY+1.79,8.1,.38,3.82,.48,'d7ba99')
 for(let i=-5;i<=5;i++){let a=i*.26;cube(x+1.55*Math.sin(a),fenceY+2.65+1.46*Math.cos(a),8.09,.46,.31,.47,'c39776',0,0,-a)}}

for(let i=0;i<17;i++){let x=-47.8+i*.77;cube(x,fenceY+3.73,6.9,.05,.22,2.65,'9f8074',0,-.17)}
for(let i=0;i<5;i++){
 let x=-48+i*2.35;cube(x,fenceY+2.6,6.35,2.37,2.05,1.63,'c1ac89')
 cube(x,fenceY+3.7,6.81,2.38,.14,2.84,'6a5a62',0,.17)}

for(let j=0;j<26;j++){
 let x=-51.32+j*.364
 cube(x,fenceY+1.64,8.31,.048,3.46,.064,'255b98')
}
for(let x of [-51.45,-46.8,-41.96]){
 cube(x,fenceY+1.65,8.34,.105,3.51,.091,'304e70')
 cube(x,fenceY+3.38,8.34,.213,.16,.28,'b0ad9c')
}
for(let x of [-40.73,-37.4]){
 for(let q=-1;q<=1;q+=2){
  cube(x+q*1.52,fenceY+1.66,8.38,.46,3.71,.061,'bc9671')
  for(let y=.26;y<=3.55;y+=.43)cube(x+q*1.52,fenceY+y,8.42,.493,.033,.075,'e0cba6')
 }
 cube(x,fenceY+.359,8.36,3.2,.88,.17,'988777')
 for(let j=-5;j<=5;j++)cube(x+j*.22,fenceY+2.08,8.15,.048,2.21-.032*j*j,.05,metal)
 for(let y of [1.48,2.58])cube(x,fenceY+y,8.15,2.89,.077,.057,metal)
}
// Bake repeated curved pieces into one vertex-colour draw, preserving shaded normals.
function batchCurves(){
 const ps=[],ns=[],cs=[],v=new V3()
 for(const m of [...root.children]){
  if(!m.geometry||m.material.map||m.material.vertexColors)continue
  m.updateMatrix()
  let geo=m.geometry.clone().applyMatrix4(m.matrix),a=geo.attributes.position,n=geo.attributes.normal
  for(let j=0;j<(geo.index?.count||a.count);j++){
   let k=geo.index?geo.index.getX(j):j
   ps.push(a.getX(k),a.getY(k),a.getZ(k)); ns.push(n.getX(k),n.getY(k),n.getZ(k));cs.push(...m.material.color.toArray())
  }
  root.remove(m);geo.dispose();m.geometry.dispose();m.material.dispose()
 }
 let geo=new T.f()
 for(let [key,vals] of [['position',ps],['normal',ns],['color',cs]])geo.setAttribute(key,new T.d(Float32Array.from(vals),3))
 let m=add(new T.z(geo,dye));m.name='Арки, кольца и кровля'
}
batchCurves()
// Local night fixtures. Emissive panes are aligned with the actual mullions of this facade.
const nightGroup=new T.E()
nightGroup.name='Вечерние окна и локальный свет · художественная версия'
root.add(nightGroup);nightGroup.visible=false
const luminous=(col,k=1)=>new T.H({color:cl(col),emissive:cl(col),emissiveIntensity:k,roughness:.7})
function bulbs(arr,material){
 if(!arr.length)return
 const g=new T.A(new T.u(),material,arr.length)
 arr.forEach(([x,y,z,w,h,d],i)=>{tmp.position.set(x,y,z);tmp.rotation.set(0,0,0);tmp.scale.set(w,h,d);tmp.updateMatrix();g.setMatrixAt(i,tmp.matrix)})
 g.computeBoundingSphere();nightGroup.add(g)
}
let lamps=[]
for(let [x,z,h,power,range] of [[-5.07,-9.41,2.98,12.5,6.3],[25.35,-9.41,2.98,12.5,6.3],[5.04,6.93,2.93,8,5.4],[3.58,-4.75,2.72,7.5,6],[-4.62,-24.39,3.93,34,10],[14.68,-22.55,3.93,34,10]]){
 let y=floorAt(x,z)+h
 let light=new T.J(0xffbf7c,power,range,1.45)
 light.position.set(x,y-.15,z);nightGroup.add(light)
 if(z<-19){lamps.push([x,y+.035,z,.251,.26,.27]);cube(x,y+.044,z,.374,.292,.36,'ffcc8d')}
 else if(z>0)lamps.push([x,y,z,.191,.107,.081])
 else lamps.push([x,y,z,.532,.059,.18])
}
courtyard({T,root,cube,plane,rod,nightGroup,litPanes,lamps,low,gy,floorAt})
quarter({T,root,cube,plane,rod,nightGroup,floorAt})
bulbs(lamps,luminous('ffdf98',1.45))
for(let n=0;n<3;n++)bulbs(litPanes[n],luminous(['ffc781','ed9461','ffdeb0'][n],[.94,.69,.79][n]))
banner.night=nightGroup

banner.wicket=wicket
let road=new T.f();road.setAttribute('position',new T.d(Float32Array.from(pp),3));road.setAttribute('color',new T.d(Float32Array.from(cc),3));road.computeVertexNormals();add(new T.z(road,dye))
let inst=new T.A(new T.u(),paint,boxes.length);boxes.forEach(([mt,col],i)=>{inst.setMatrixAt(i,mt);inst.setColorAt(i,col)});add(inst)
inst.name='Фасады и улица • 18.10';inst.computeBoundingSphere()
root.userData.boxCount=boxes.length;return banner
}
