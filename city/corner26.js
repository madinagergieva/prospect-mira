import {cream,iron,ivory} from './parade.js';
const blush='#f9dece',sand='#e2ab94',base='#af9485',wine='#963926';
export function cornerBay(f,r){
 const T=f.T,half=Math.PI/2;
 // The two street planes meet on a rounded corner with a single projecting gallery.
 function part(x,z,y,h,top,bot,a,b,col,kind='stone'){
  f.add(new T.CylinderGeometry(top,bot,h,32,1,false,a,b).translate(x,y+h/2,z),col,kind)
 }
 for(const [y,h,off,c] of [[.013,9.309,.246,blush],[.015,.855,.299,base],[.865,.059,.322,cream],[4.744,.207,.536,cream],[8.982,.085,.358,sand],[9.055,.128,.466,blush],[9.176,.108,.54,cream],[9.275,.093,.617,iron]]){
  part(0,-r,y,h,r+off,r+off,-half,half,c)
 }
 const x=.467,z=-.617,R=3.025;
 for(const [y,h,off,c] of [[4.627,.099,-.145,sand],[4.721,.235,0,blush],[4.951,.085,.046,cream],[8.406,.076,.093,iron]]){
  part(x,z,y,h,R+off,R+off,-half,Math.PI,c)
 }
 const point=(a,y,rad=R-.055)=>[x+Math.sin(a)*rad,y,z+Math.cos(a)*rad];
 for(const y of [5.066,5.229,5.986,6.127]){
  for(let j=0;j<28;j++)f.bar(point(-half+j*Math.PI/28,y),point(-half+(j+1)*Math.PI/28,y),.04,iron,6)
 }
 for(let j=0;j<=16;j++){
  const a=-half+j*Math.PI/16;
  f.bar(point(a,5.012),point(a,j%4?6.149:8.429),j%4?.034:.061,iron,7)
 }
 for(const a of [-.817,0,.817]){
  const p=t=>point(a+.104*Math.cos(t),5.584+.338*Math.sin(t));
  for(let j=0;j<16;j++)f.bar(p(j*Math.PI/8),p((j+1)*Math.PI/8),.025,iron,5)
 }
 for(let i=0;i<8;i++){
  const radius=k=>(R+.072)*Math.cos(k*Math.PI/16),height=k=>8.472+.618*Math.sin(k*Math.PI/16);
  part(x,z,height(i),height(i+1)-height(i),radius(i+1),radius(i),-half,Math.PI,wine,'metal');
  if(!f.small)for(let k=0;k<=10;k++){
   const a=-half+k*Math.PI/10;
   f.bar(point(a,height(i)+.016,radius(i)),point(a,height(i+1)+.016,radius(i+1)),.029,'#63342b',6)
  }
 }
 if(!f.small){
  for(const [angle,elevation] of [[-.397,3.407],[-1.209,2.921]]){
  const place=(a,h,d)=>[Math.sin(angle)*(r+d)+a*Math.cos(angle),h,-r+Math.cos(angle)*(r+d)-a*Math.sin(angle)];
  const p=place(0,elevation,.323);
  const shield=new T.Shape();
  for(const [j,[dx,dy]] of [[-.299,-.207],[-.299,.204],[-.161,.326],[.16,.326],[.299,.204],[.299,-.207],[0,-.353]].entries())
   j?shield.lineTo(dx,dy):shield.moveTo(dx,dy);
  shield.closePath();
  const badge=new T.ExtrudeGeometry(shield,{depth:.101,bevelEnabled:true,bevelThickness:.009,bevelSize:.012,bevelSegments:1});
  f.add(badge.translate(0,0,-.053).rotateY(angle).translate(...p),'#752533');
  const lead=f.marks['26'][1];
  for(const [shell,...holes] of lead){
   const loop=l=>l.map(([a,b])=>[(a/4096-.5)*.352,elevation+(b/4096-.5)*.25]);
   const path=l=>{const s=new T.Shape();for(const [i,[a,b]] of loop(l).entries())i?s.lineTo(a,b):s.moveTo(a,b);s.closePath();return s};
   const s=path(shell);s.holes=holes.map(path);
   f.add(new T.ExtrudeGeometry(s,{depth:.021,bevelEnabled:false}).rotateY(angle).translate(...place(0,0,.383)),ivory,'sign')
  }
 }
 }
}
