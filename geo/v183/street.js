// Alagirskaya 24–28. Y up, all lengths in metres, +Z faces the street.
// This module is independent of GIS labels and never changes gameplay records.
import * as T from '../../assets/three-B0k_xZFU.js'
import {fronts,lotRoofs} from './opposite.js'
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
const glasses=['576072','8499a4','716574','545369','527188','896f70','9aabb0','6b7588']
function win(x,y,z,w=1.65,h=1.7,n=2,border=milk,rot=0,sill=true){
 const f=(xx,yy,zz,ww,hh,dd,col)=>cube(x+xx*Math.cos(rot)+zz*Math.sin(rot),y+yy,z-xx*Math.sin(rot)+zz*Math.cos(rot),ww,hh,dd,col,rot)
 f(0,0,.033,w+.17,h+.18,.115,'977964');f(0,0,.1,w,h,.12,border)
 let tint=choose(glasses)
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
 for(let i=x0+1.58;i<x1-1;i+=3.26){
  win(i,gy+2.49,A,1.64,1.6,2)
  cube(i+.14,gy+.57,A+.133,.82,.416,.062,'c1af8f');cube(i+.14,gy+.57,A+.174,.716,.354,.036,dark)
  for(let j=-2;j<=2;j++)cube(i+.145+.118*j,gy+.56,A+.197,.028,.368,.03,'756959')
 }
}
let cx=(join+rEdge)/2,width=rEdge-join
cube(cx,gy+16.06,-.69,width,24.27,15.18,cream)
for(let [y,h,d,col] of [[3.89,.16,.34,'c99353'],[4.04,.17,.51,milk],[4.18,.11,.26,'e2c29e'],[28,.25,.42,milk],[28.25,.25,.7,slate]])cube(cx,gy+y,A,width+.26,h,d,col)
for(let a of [-15.91,-8.25,1.53,8.99,17.74,27.18,32.27])drain(a,A+.274,gy+.26,gy+28.27)
for(let [x,w] of [[-13.77,.5],[-10.15,.42],[10.23,.56],[13.74,.47],[30.07,.62]])cube(x,gy+16.03,A+.37,w,24,.81,'ebd3a6')
for(let j=0;j<8;j++){
 let y=gy+5.66+j*2.99
 for(let x of [-15.26,-6.79,-.08,2.56,7.58,15.04,21.32,28.27,32.17])win(x,y,A,x===2.56||x===15.04?1.12:1.75,1.64,2)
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
cube(gc,gy+3.89,-.68,4.36,.3,15.19,'a6784d')
for(let x of [leftGate+.08,rightGate-.08])cube(x,gy+1.85,A-.17,.16,3.8,.56,walnut)
for(let x of [3.51,4.56]){
 cube(x,gy+.78,A-.26,1.06,1.67,.11,'593e3c');for(let dx of [-.5,.5])cube(x+dx,gy+1.88,A-.22,.092,3.76,.14,'473236')
 for(let t=-2;t<=2;t++)cube(x+t*.158,gy+2.57,A-.22,.028,2.18,.052,metal)
 for(let r of [.22,.282])loop(x,gy+2.67,A-.118,r,gold,.016)
 for(let t of [-1,1])cube(x+t*.051,gy+2.65,A-.112,.024,1.36,.046,gold)
}
cube(gc,gy+3.675,A-.21,4.28,.151,.22,walnut);cube(7.04,gy+1.86,A-1.46,.16,3.67,2.4,'59413f')
textPlate(2.97,gy+3.84,A+.43,1.9,.49,'АЛАГИРСКАЯ 24')
// № 28. Кровля ломаного профиля, два разных навершия и глубокие окна.
const w28=join+33.93,m28=join-w28/2,amber='e8ac48'
cube(m28,low+4.81,-.24,w28,10.77,15.8,amber)
cube(m28,low-.14,-.2,w28,1.1,15.85,'5f5557')
for(let y of [3.34,3.54,9.58,9.76])cube(m28,low+y,L,w28+.17,.128,y>4?.51:.38,milk)
for(let x of [-33.86,-26.89,-17.8])drain(x,L+.23,low+.15,low+10)
for(let z of [-2.5,.87])for(let n=0;n<4;n++)win(-33.93,low+1.98+n*3.13,z,1.14,1.71,2,walnut,-pi/2)
const wideZ=[[-8.23,9.8],[-4.8,13.07],[-.32,14.18],[4.4,13.07],[7.97,9.8]]
let cap=poly(wideZ.map(([z,y])=>[z,low+y]),0,w28,amber);cap.rotation.y=-pi/2;cap.position.x=join
for(let j=1;j<wideZ.length;j++){let [z0,y0]=wideZ[j-1],[z1,y1]=wideZ[j]
 cube(m28,low+(y0+y1)/2+.11,(z0+z1)/2,w28+.58,.23,Math.hypot(y1-y0,z1-z0)+.16,'704853',0,Math.atan2(y0-y1,z1-z0))}
cube(-25.05,low+7.13,L+.46,3.28,7.36,1.07,'f0be65')
for(let y of [5,8.05]){
 for(let ox of [-1.25,1.25])win(-30.11,low+y,L+ox*.04+0.07,.914,2.13,1,walnut)
 win(-30.11,low+y,L+.17,1.23,2.43,2,walnut)
 win(-25.1,low+y,L+.99,1.65,2.45,2,walnut)
 win(-22.17,low+y,L,1.96,2.37,2,walnut)
 win(-19.42,low+y,L,.89,1.82,1,walnut)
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
rod([-26.82,low+13.91,L+.72],[-25.03,low+14.02,L+.72],.27,tile);rod([-25.03,low+14.02,L+.72],[-18.45,low+9.82,L+.72],.27,tile)
solid(new T.b(.721,.721,.16,20),-25.04,low+12.94,L+.72,'564b56',pi/2)
loop(-25.04,low+12.94,L+.86,.738,milk,.087)
cube(-25.04,low+12.98,L+.87,1.44,.073,.064,walnut)
cube(-23.51,low+10.62,L+.8,6.32,1.89,.14,'594149')
cube(-23.51,low+10.03,L+1.36,6.45,.99,.22,'765052')
cube(-23.51,low+11.54,L+.89,6.75,.18,1.48,tile)
for(let x of [-26.49,-23.47,-20.47])cube(x,low+10.65,L+1.39,.082,1.7,.09,walnut)
for(let x of [-27.75,-19.05])air(x,low+6.6,L+.02)
for(let x of [-31.15,-29.2,-27.9,-22.66,-19.4])win(x,low+1.84,L,1.83,1.19,2,walnut)
for(let [x,gl] of [[-30.37,1],[-25.07,0],[-22.26,1]]){
 cube(x,low+1.45,L+.17,1.27,2.67,.27,walnut);cube(x,low+1.44,L+.32,1.08,2.5,.076,gl?'364655':'473637')
 if(gl){cube(x,low+1.61,L+.37,1.14,.095,.058,walnut);cube(x,low+.42,L+.37,1.17,.54,.06,metal)}
 else {loop(x,low+1.81,L+.4,.22,'957757');cube(x,low+1.54,L+.39,.05,1.8,.046,metal)}
 cube(x+.41,low+1.42,L+.41,.038,.34,.06,gold)
 cube(x,low+.164,L+.49,1.71,.19,.91,'c9b398')
 cube(x,low+2.99,L+.22,.4,.14,.26,'edd8a3')
}
air(-26.19,low+2.95,L+.11);textPlate(-18.12,low+3.26,L+.35,.61,.397,'28')
// Courtyard-facing walls. The doors follow the old game's entrance axes,
// not a claim about their location in the real courtyard.
const rear=-8.28, rearLow=-8.14
for (const x of [3.16,6.91]){
 for(let z of [3.55,-4.76]){
  cube(x,gy+3.45,z,.34,.075,.94,'5e4d4a')
  cube(x,gy+3.403,z,.26,.044,.79,'fff1be')
 }
}
for(let z=-7.55;z<6.56;z+=2.8){
 for(let q of [-1,1]){
  const x=q<0?leftGate:rightGate
  cube(x,gy+1.79,z,.094,3.8,.14,'b78964')
  const z0=z-.4,z1=Math.min(A-.34,z+2.39)
  cube(x,gy+.37,(z0+z1)/2,.15,.88,z1-z0,'726555')
  cube(x,gy+3.43,(z0+z1)/2,.12,.17,z1-z0,'e8c99a')
 }
 cube(gc,gy+3.565,z,4.35,.24,.14,'d5b78f')
}
for(let x of [3.53,4.55]){
 for(let it of [-1,1])rod([x-.38,gy+.77+it*.56,A-.16],[x+.38,gy+.77-it*.56,A-.16],.029,'896244')
 for(let j of [1.71,2.03,3.22,3.50])cube(x,gy+j,A-.125,1.08,.04,.05,'9b7351')
}
cube(5.07,gy+1.21,A-.129,.14,.26,.096,'c39658')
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
piece(2.84,7.23,-8.6,10.64,.073,'998883')
for(let z=-7.55;z<6.57;z+=2.79)piece(2.95,7.13,z,z+.034,.086,'766761')
for(let z of [6.4,-7.76]){
 piece(3,7,z,z+.31,.103,'55454a')
 for(let j=0;j<20;j++)piece(3+j*.2,3.054+j*.2,z,z+.31,.117,'a38c7a')
}
for(let [x0,x1] of [[-34,2.72],[7.38,34]]){piece(x0,x1,6.73,10.53,.132,'cfbaad');piece(x0,x1,10.38,10.64,.15,'dfccba')
 for(let x=x0;x<x1;x+=.79){piece(x,x+.02,8,10.41,.148,'a69188')}
 for(let z=8;z<10.5;z+=.8)piece(x0,x1,z,z+.016,.149,'a79186')
 for(let x=x0+.08;x<x1-.2;x+=2.79)piece(x,x+.089,10.7,15.09,.071,'eee4ce')
 for(let x=x0+.46;x<x1-.49;x+=1.17)cube(x,floorAt(x,10.48)+.07,10.49,1.169,.14,.28,'dcc9b4')
}

piece(-51,50,20.64,23.98,.104,'c8b7a5')
piece(-51,50,20.49,20.73,.14,'e6d3bb')
for(let x of [-43.1,-33.5,-21.7,-14,1.01,17.14,31.54,43.73]){
 piece(x-1.26,x+1.26,20.75,22.43,.134,'899058')
}
for(let x of [-48,-30,-6,9,25,48]){let y=floorAt(x,21.76)
 cube(x,y+3.35,21.81,.22,7.16,.21,'887870')
 for(let h of [3.05,5.54,6.05])cube(x,y+h,21.81,.29,.135,.28,metal)
 if(x===-30||x===9){rod([x,y+6.11,21.79],[x,y+7.39,21.24],.091,dark);rod([x,y+7.39,21.24],[x,y+7.85,20.36],.093,dark);cube(x,y+7.82,19.94,.23,.145,.92,'786166');cube(x,y+7.75,19.88,.18,.069,.6,milk)}
}
for(let [u,v] of [[-48,-30],[-30,-6],[-6,9],[9,25],[25,48]])for(let n=0;n<4;n++){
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
   if(Math.abs(u-gate)<2.79)continue
   for(let j=0;j<(h>5?2:1);j++){
    let [x,z]=pt(u,-.055),y=eave-1.77-j*3.13
    win(x,y,z,1.31,1.97,idx===1?3:2,idx===2?'6d463b':'f3dfb9',pi+r)
    bay(u,y+1.18,-.189,1.77,.19,.3,'e5b58a');bay(u,y+1.31,-.158,1.21,.09,.19,'f0d7b6')
    bay(u,y-1.09,-.18,1.63,.18,.29,'e3b18a')
    bay(u,y+.45,-.235,1.3,.063,.101,'ddc297')
    for(let d of [-1,1])bay(u+d*.806,y,-.101,.103,2.13,.14,'e2ad7f')
   }
 }
 if(gate<0)return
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
const styles=[[4.07,'b85b42','70494a',6.9],[7.03,'984e39','745b56',17.72],[3.82,'e7c894','787377',5.49],[3.78,'ba7959','82625d',16.12],[6.62,'934237','754850',15.8]]
fronts.forEach((v,i)=>lowSide(v,...styles[i],i))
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
let road=new T.f();road.setAttribute('position',new T.d(Float32Array.from(pp),3));road.setAttribute('color',new T.d(Float32Array.from(cc),3));road.computeVertexNormals();add(new T.z(road,dye))
let inst=new T.A(new T.u(),paint,boxes.length);boxes.forEach(([mt,col],i)=>{inst.setMatrixAt(i,mt);inst.setColorAt(i,col)});add(inst)
inst.name='Фасады и улица • 18.3';inst.computeBoundingSphere()
root.userData.boxCount=boxes.length
}
