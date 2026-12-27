// Цоколаева, 12. Dimensions in metres. Only the front entrance marker is numbered.
// Refer to Reference/1815/review.json for measured points and inferred features.
export const id15='way/125481081'
const X=-3799.03,Z=-2049.11,ink='413846',cream='ffe9be',tin='797382',edge='57505b'
const letters={'П':'75555','И':'55775','Р':'65744','О':'25552','Г':'74444','1':'26227','2':'61647'}
function type(str,x,h,w,H,draw){
 const d=w/(str.length*4-1)
 ;[...str].forEach((ch,n)=>[...letters[ch]].forEach((line,r)=>{
  for(let i=0;i<3;i++)if(line&(4>>i))draw(x-w/2+(4*n+i+.5)*d,h+(4-r)*H/5,d*1.01,H/5*1.01)
 }))
}
export function lower(j,L,s){
 s(L/2,-.08,L,1.08,.14,'76626a',0)
 s(L/2,.95,L,.12,.19,'c6ada1',0)
 for(let x=1;x<L;x+=2.06){
  s(x,.26,.79,.34,.15,ink)
  for(let v=-1;v<=1;v++)s(x+.19*v,.26,.035,.34,.17,tin)
 }
 for(let x of [5.18,7.44,10,13.85,16.56]){
  if((j===0&&x<6)||(j===2&&x===10))continue
  let w=x<6?.9:1.9
  s(x,1.19,w+.28,1.72,.16,'ac9184',.01)
  s(x,1.23,w+.14,1.63,.18,'f2e4d4')
  s(x,1.31,w,1.46,.195,x===13.85?'605d68':'667182',null,(x===10||x===16.56)&&j!==3)
  s(x+.1,1.3,.065,1.5,.215,cream)
  s(x,2.38,w,.058,.22,cream)
  s(x,1.16,w+.34,.085,.38,'d7c7b9',.04)
  if(x===7.44||x===13.85)for(let i=-3;i<4;i++)s(x+.24*i,1.32,.031,1.42,.25,edge)
 }
 if(j===0||j===2){
  // Projected onto the original footprint. No second apartment entrance inferred.
  const x=j===0?6.93:10.94,main=j===0
  if(!main){
   s(x,.05,1.32,2.42,.29,edge,0);s(x,.13,1.16,2.22,.31,'6a7470')
   for(let v=0;v<5;v++)s(x,1.68+v*.08,.8,.036,.34,ink)
   s(x,.08,1.59,.18,.7,tin,0);s(x,2.44,1.78,.11,.73,tin,0);return
  }
  s(x,0,3.98,3.1,.29,'a18678',.06)
  for(let k=0;k<8;k++)s(x,.62+k*.29,3.9,.024,.31,'816e6b')
  s(x,.39,1.94,2.34,.4,ink,.18)
  s(x,.44,1.68,2.16,.43,'385459')
  s(x+.53,.43,.045,2.17,.46,ink)
  s(x-.19,1.46,.74,.85,.45,'72858b',null,true)
  for(let t=-1;t<=1;t++)s(x-.19+t*.18,1.46,.035,.85,.46,ink)
  s(x+.32,1.23,.07,.45,.54,cream,.42)
  s(x+.73,1.33,.16,.28,.48,ink);s(x+.73,1.49,.1,.047,.5,'ffcd88',null,true)
  for(let k=0;k<3;k++){
   let z=2.14-.35*k
   s(x,-.3,3.15,.45+k*.15,z,'998987',0);s(x,.11+k*.15,3.16,.058,z+.03,'dbc8b2',z-.38)
  }
  for(let u of [-1,1]){
   let a=x+1.48*u
   for(let k=0;k<5;k++)s(a,.14,.053,1.04,.81+k*.31,'39555b',.76+k*.31)
   s(a,1.17,.08,.08,2.11,'596d6a',.6)
   s(a,.43,.14,2.44,1.26,'75726a',1.14)
  }
  s(x,2.78,4.35,.24,1.92,'bbaea6',.01);s(x,3,4.47,.1,2.03,'514957',0)
  s(x,2.72,.79,.072,1.31,'ffe4ac',.92,true)
  s(x-1.42,1.73,.78,.62,.34,'254360',.26)
  type('12',x-1.42,1.85,.56,.39,(a,b,w,h)=>s(a,b,w,h,.365,cream))
 }
}
// Local U points east, garage front faces north. Each solid is shared by render and collision.
const bays=Array.from({length:7},(_,i)=>[-14+i*3.55,-31.25+.13*(i%3),3.51,5.64])
const kiosk=[12.15,-24.4,5.48,3.58]
export function solid15(x,z){
 x-=X;z-=Z
 if(Math.abs(x)>23||z>19||z< -37)return false
 if([...bays,kiosk].some(([a,b,w,d])=>Math.abs(x-a)<w/2+.24&&Math.abs(z-b)<d/2+.24))return true
 const u=(x-.2736)*.6968-(z-13.3129)*.7173,v=(x-.2736)*.7173+(z-13.3129)*.6968
 return Math.abs(u-6.93)<1.76&&v>0&&v<2.32
}
export function tidy15(p){
 if(!p)return
 for(const key of ['p','t','y'])if(p[key])p[key]=p[key].filter(row=>{
  const i=key==='y'?0:1,x=row[i]-X,z=row[i+1]-Z
  return !(x> -17&&x<8&&z> -53&&z< -27)
 })
 if(p.t)for(let [x,z,r]of [[-18,-31,.92],[-15,-24,1.12],[-9,-19,.87],[3,-19,.85],[17,-15,.94],[16,0,.81],[-17,-7,1.02],[0,16,.91],[-19,-39,.86]]){
  if(!p.t.some(q=>q[1]===X+x&&q[2]===Z+z))p.t.push([25,X+x,Z+z,2.1,r])
 }
}
export function lamps15(pos,attr){
 const lights=[[-15,-36,5.25],[8,-35,5.25],[1,-17,5.25],[6.5,9.3,2.6],[12.52,-26.4,2.2]]
 for(let k=0;k<attr.count;k++){
  const x=pos.getX(k)-X,z=pos.getZ(k)-Z,h=pos.getY(k)+33.4
  if(h>8)continue
  let q=0
  for(const [a,b,y] of lights)q+=Math.max(0,1-Math.hypot(x-a,z-b,.63*(y-h))/(y>4?8:4))**2
  if(q>0)attr.setXYZ(k,attr.getX(k)+q*1.52,attr.getY(k)+q*.63,attr.getZ(k)+q*.22)
 }
}
export function court(y,face){
 const floor=(x,z)=>y(X+x,Z+z)
 function frame(x,z,c=1,s=0,h=floor(x,z)){
  let p=(a,b,d)=>[X+x+a*c-d*s,h+b,Z+z+a*s+d*c]
  function box(u,v,w,W,H,D,color,on=false){
   let a=u-W/2,b=u+W/2,l=w-D/2,r=w+D/2,t=v+H
   let A=p(a,v,l),B=p(b,v,l),C=p(b,v,r),E=p(a,v,r),F=p(a,t,l),G=p(b,t,l),I=p(b,t,r),J=p(a,t,r)
   face(E,C,I,J,color,on);face(B,A,F,G,color,on);face(A,E,J,F,color,on);face(C,B,G,I,color,on)
   face(F,J,I,G,color,on);face(A,B,C,E,color)
  }
  return [box,p]
 }
 function paving(x,z,w,d,col,h=.037,angle=0){
  let c=Math.cos(angle),s=Math.sin(angle)
  let p=(u,v)=>{let a=x+c*u-s*v,b=z+s*u+c*v;return [a+X,floor(a,b)+h,b+Z]}
  face(p(-w/2,d/2),p(w/2,d/2),p(w/2,-d/2),p(-w/2,-d/2),col)
 }
 for(let i=0;i<8;i++)for(let j=0;j<4;j++)paving(-14.65+i*3.6,-41.25+j*3.5,3.605,3.502,'928c89')
 paving(-3,-44.3,28,2.9,'958e87',.039)
 paving(12,-36.7,6,6.6,'98918a',.038)
 paving(-2.6,-16.3,22,10,'969556',.031)
 paving(-13,-16,10.5,16,'899352',.046,.34)
 paving(11,-12.3,8.35,15.2,'929951',.054,.3)
 paving(15.7,-3.3,5.1,10.1,'969756',.065,.6)
 paving(-13,-9.6,4.7,9.5,'88914c',.049,-.69)
 paving(12.4,4.53,7.88,3.45,'84934e',.061,-.8)
 paving(-.03,15.08,5.65,3.76,'939951',.067,-.8)
 for(let i=0;i<11;i++)paving(4+i*.8,-19+i*.28,1.22,.81,'b1a391',.081,.32)
 for(let i=0;i<10;i++)paving(-13+i*2.7,-43.1,2.48,.152,'b3a995',.059)
 
 paving(11,-29,11,13,'99948e',.044)
 paving(-1,-23,23,11,'90935e')
 paving(-6,-18,3.2,21,'b5a590',.061,.61)
 paving(7,-18,12.5,2.65,'b5a590',.069,-.45)
 for(let i=0;i<17;i++)paving(-14+i*1.62,-41+((i*3)%7),.76+i%4*.69,.28+i%3*.25,i%3?'a7a097':'716e72',.077,.08)
 let hues=['864c46','a7664e','905245','b4612c','ad502e','944838','83534a']
 bays.forEach(([x,z,w,d],i)=>{
  let [b,p]=frame(x,z,-1,0),h=2.16+.066*(i%3),m=hues[i],skin=i%2?'82584a':'865347'
  b(0,-.29,0,w,h+.29,d,skin)
  b(0,.01,2.84,3.36,h-.04,.08,ink)
  for(let side of [-1,1]){
   b(.813*side,.06,2.9,1.591,h-.16,.085,m)
   for(let k of [.31,1.7])b(1.55*side,k,2.96,.099,.19,.08,edge)
   b(1.68*side,-.11,0,.1,h+.14,5.8,'6f4a43')
   for(let v of [-1,1]){
    let A=p(0,h+.39,3*v),B=p(1.85*side,h-.02,3*v)
    if(v===1)face(A,B,p(side*1.85,h-.12,3),p(0,h-.12,3),skin)
   }
   const q=(u,v)=>p(u*side,h+.415-.222*u,v)
   face(q(0,-3),q(0,3),q(1.87,3),q(1.87,-3),i%2?'7a605d':'6b5659')
   for(let k=0;k<6;k++)b(side*(.15+.31*k),h+.38-.069*k,0,.037,.036,6.12,'9c8074')
  }
  b(0,h+.39,0,.13,.08,6.1,'604950')
  b(.08,1.04,2.99,.28,.071,.11,ink);b(.04,.94,3.02,.105,.15,.08,'b0936f')
  if(i===2||i===5){
   b(-1.08,.13,2.96,.93,1.83,.063,'6a3d3b');b(-1.08,.165,3,.84,1.74,.052,'925340')
   for(let n=0;n<4;n++)b(-1.08,1.56+n*.064,3.04,.67,.031,.05,ink)
  }
 })
 // Separate kiosk seen from the NE, with projecting exhaust, canopy and lettering.
 const [a,p]=frame(12.15,-24.4,-1,0)
 a(0,-.22,0,5.48,2.95,3.58,'d4b28c')
 a(0,2.7,0,5.97,.16,4.14,'705852')
 a(0,.02,1.81,5.53,.28,.1,'82665c')
 a(-.37,.79,1.86,1.55,1.5,.16,cream)
 for(let k of [-.71,-.03])a(k,.88,1.96,.58,1.31,.05,'565867',true)
 a(-.37,.74,2,1.81,.08,.42,cream)
 a(-1.94,1.81,1.86,1.58,.63,.13,'b63727')
 type('ПИРОГИ',-1.94,1.93,1.42,.4,(u,v,w,h)=>a(u,v,1.94,w,h,.034,'ffd775',true))
 a(1.18,1.96,2.18,.27,2.58,.27,'a6a6b0');a(1.18,1.93,1.97,.32,.28,.58,tin)
 for(let n of [2.26,3.6,4.37])a(1.18,n,2.18,.32,.07,.32,edge)
 a(1.18,4.57,2.18,.46,.085,.46,tin)
 a(-3.45,2.51,0,1.67,.11,3.86,'ac7352')
 for(let w of [-1.6,1.6])a(-4.18,-.21,w,.08,2.8,.08,edge)
 a(-2.76,.08,.15,.07,2.1,1.07,edge)
 // Entrance apron, curb, garden beds and slatted seat
 const c=.6968,s=-.7173
 const [seat]=frame(12.25,4.35,c,s)
 paving(7.18,10.21,11.9,3.54,'aca59d',.079,-.8)
 for(let n of [-1,1])seat(.85*n,-.25,0,.14,.75,.49,edge)
 for(let k=0;k<4;k++)seat(0,.44,.155*k-.21,2.08,.09,.13,'ad724e')
 for(let n of [-1,1])seat(n,.36,-.27,.086,.68,.09,edge)
 for(let k=0;k<3;k++)seat(0,.61+k*.16,-.25,2.17,.14,.08,'ad724e')
 for(let [x,z,len,ang] of [[11.7,4.34,6,-.8],[.8,15.78,4.9,-.8],[-1,-23,15,0],[-13,-14,8,-.81]]){
  let c=Math.cos(ang),s=Math.sin(ang)
  paving(x,z,len,2.2,'788849',.123,ang)
  for(let i=.5;i<len;i++){
   let u=i-len/2,[b]=frame(x+u*c,z+u*s,c,s)
   b(0,-.1,1.12,.98,.31,.16,'c8b7a5')
   if(z===4.34&&Math.abs(u)<1.56)continue
   let h=.36+(i%3)*.116
   b(0,.13,0,.92,h,.81,i%2<1?'6b823e':'74843e');b(.06,h+.07,0,.67,.19,.6,'8e9b4f')
   for(let k=0;k<3;k++)b(.3*k-.29,h+.24,.21,.122,.11,.131,['ffc36f','d97260','fff1cd'][k])
  }
 }
 for(const [x,z]of [[-15,-36],[8,-35],[1,-17]]){
  const [b]=frame(x,z)
  b(0,-.2,0,.18,5.97,.18,'847475');b(0,5.5,0,1.16,.08,.13,edge);b(.36,5.23,0,.62,.27,.39,'ffdba6',true)
 }
 for(let n=0;n<2;n++)for(let k=0;k<32;k++){
  let pt=(t,h)=>{let x=-15+23*t,z=-36+t;return [X+x,floor(x,z)+5.49-.55*4*t*(1-t)+h+n*.19,Z+z]}
  face(pt(k/32,0),pt((k+1)/32,0),pt((k+1)/32,.043),pt(k/32,.043),ink)
 }
}
