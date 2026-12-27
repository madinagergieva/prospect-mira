import {House,cream,iron,ivory,gold,seq,slate,wood} from './parade.js';
import art from './outlines-38.js';
const aqua='#48bfc3',deep='#157b83',sand='#eac8a7',stone='#b0937e';
function bay(f,x,b,center){
 const T=f.T, y0=center?4.25:.74;
 function volume(y,h,width,z,r,c,k='stone'){
  const a=width/2,p=new T.Shape();
  p.moveTo(-a,.18);p.lineTo(a,.18);p.lineTo(a,z-r);p.quadraticCurveTo(a,z,a-r,z);
  p.lineTo(-a+r,z);p.quadraticCurveTo(-a,z,-a,z-r);p.closePath();
  f.add(new T.ExtrudeGeometry(p,{bevelEnabled:false,depth:h,curveSegments:5}).rotateX(Math.PI/2).translate(x,y+h,0),c,k);
 }
 function cap(y,w,d,h){
  volume(y,.09,w+.12,d+.035,.5,deep);
  const n=f.small?3:9;
  for(let i=0;i<n;i++){
   let edge=Math.cos((i+.5)*Math.PI/2/n);
   volume(y+.09+i*h/n,h/n+.001,w-.84*(1-edge),d-.49*(1-edge),.21+.26*edge,aqua,'metal')
  }
  f.b(x,y+.09+h,w-.84,.07,deep,.19,d-.64);
  f.b(x,y+.16+h,w-.74,.055,aqua,.19,d-.59);
  if(!f.small)for(let u=x-w/2+.5;u<=x+w/2-.48;u+=.315){
   const curve=seq(8,i=>[u,y+.09+Math.sin(i*Math.PI/14)*h,d-.46+.5*Math.cos(i*Math.PI/14)]);
   for(let j=1;j<curve.length;j++)f.bar(curve[j-1],curve[j],.022,'#8bdad4',5)
  }
 }
 if(!center){
  volume(0,.74,b+.13,1.016,.46,sand);
  for(const a of [.28,.665])volume(a,.066,b+.19,1.058,.48,cream)
 }
 volume(y0,6.65-y0,b,.96,.46,'#86b4cd','glass');
 volume(5.96,.68,b+.01,.975,.46,'#6291b5','glass');
 if(!center)volume(3.64,.66,b+.013,.987,.46,'#1c344b');
 for(const y of (center?[4.32,5.92,6.58]:[.73,2.7,3.62,4.27,5.92,6.58])) volume(y,.064,b+.076,1.015,.48,aqua);
 const n=center?3:6;
 for(let i=0;i<=n;i++){
  const u=x+(i/n-.5)*(b-.87);
  f.b(u,y0,.061,6.64-y0,aqua,.937,.106,0,'metal');
  if(i<n&&!f.small){
   const j=u+(b-.87)/n;
   f.b((u+j)/2,4.9,j-u,.043,cream,.97,.031);
   if(i%3===1)f.b((u+j)/2,4.31,.04,1.59,cream,.971,.037)
  }
 }
 for(const s of [-1,1])for(const [v,z] of [[.11,.8],[.018,.55]])f.b(x+s*(b/2-v),y0,.063,6.64-y0,aqua,z-.08,.165);
 const count=Math.round((b-.87)/.285);
 for(let i=1;i<count;i++)f.b(x+(i/count-.5)*(b-.87),5.97,.044,.64,aqua,.975,.047);
 cap(6.65,b+.08,1.026,.615);
 if(center){
  cap(3.72,b+.54,1.35,.46);
  for(const s of [-1,1])f.bar([x+s*b*.493,3.01,.26],[x+s*b*.493,3.76,1.14],.067,deep);
 }
}
function swag(f,x,y,b,h){
 const path=seq(17,i=>[x+b*(i/16-.5),y-h*Math.pow(Math.sin(i*Math.PI/16),.68)]);
 f.stroke(path,.355,.092,'#a67b51');
 if(!f.small)path.forEach(([u,v],i)=>{
  f.disc(u,v,.084,.085,cream,.389,.072);
  if(i%2)f.rod(u-.053,v+.105,u+.05,v-.08,.47,.049,gold)
 });
 for(const u of [x-b/2,x+b/2]){f.disc(u,y,.142,.144,cream,.27,.12);f.disc(u,y,.084,.087,gold,.4,.05)}
}
export function create(T,s,L,m,small){
 const f=new House(T,L.edge,s.key,m,small,art),w=f.w,a=.161*w,c=w/2;
 if(small){
  f.distant(0,a,9.87,sand,1);f.distant(w-a,w,9.87,sand,1);
  f.b(c,0,w-2*a,9.105,sand,-.01,.23);
  f.profile([[a,9.09],[c,10.368],[w-a,9.09]],-.32,.543,sand);
  for(const k of [-1,0,1]){
   const u=c+k*.203*w,b=k?.248*w:.116*w;
   f.b(u,.281,b,6.53,'#6b9eb6',.195,.786,0,'glass');
   for(let v of [.43,3.64,5.96,6.63])f.b(u,v,b,v===6.63?.766:.119,aqua,.196,.865);
   for(let i=0;i<=4;i++)f.b(u+(i/4-.5)*b,.32,.073,6.39,aqua,.921,.097)
  }
  return f.finish()
 }
 for(const right of [false,true]){
  const l=right?w-a:0,x=l+a/2,holes=[f.opening(x,4.32,1.36,2.21,0,{rim:.073,split:.61})];
  f.b(x,6.02,1.28,.05,ivory,.13,.057);
  for(const u of [x-.34,x+.34])f.b(u,6,.05,.472,ivory,.1,.07);
  f.arch(x,7.02,1.59,.32,.073,cream,.23);
  f.loop(x,6.89,.59,.22,.025,cream,.234);
  for(const k of [-1,1]){
   f.b(x+k*.83,5.34,.075,1.68,cream,.235,.087);
   let u=x+k*(a/2-.409);
   f.b(u,0,.808,9.1,sand,.18,.146);
   for(let i=0;i<30;i++)f.b(u,.79+i*.278,.795,.255,'#efd1b1',.306,.092);
   for(let j of [-.21,.21])f.b(u+j,8.5,.165,.57,cream,.38,.16);
   swag(f,x+k*.414,8.31,.82,.295);
  }
  f.disc(x,8.27,.13,.189,cream,.37,.11);
  f.band(l,l+a,9,[[.13,.31,cream],[.17,.423,sand],[.1,.52,cream],[.056,.53,slate]]);
  for(let k of [-1,1])f.b(x+k*(a/2-.41),9.44,.78,.402,sand,.06,.36);
  f.b(x,9.83,a,.075,slate,.06,.426);
  f.base(l,x-1.09,.79,stone);f.base(x+1.09,l+a,.79,stone);
  if(right){
    f.b(x,.185,2.22,3.05,'#777482',.21,.06);
    for(let i=0;i<48;i++)f.b(x,.19+i*.063,2.18,.042,'#a7a4ad',.27,.034);
    f.b(x,3.22,2.36,.213,'#98969b',.186,.322,.016);f.steps(x,2,.21,1);
    f.text("take",x+.025,3.786,1.932,.55,"#875e48",.221,.015);
    f.text('take',x,3.835,1.9,.51,"#ffffff",.239,.118,.008);
    f.b(l+.405,3.121,.585,.302,'#182f56',.401,.062,.015);f.text('38',l+.405,3.27,.351,.208,ivory,.465);
    for(let k of [-1,1])f.b(x+k*1.584,2.45,.104,.38,iron,.392,.11)
  }else{
    holes.push(f.opening(x,.245,2.03,3.1,0,{door:true,sash:wood,trim:'#c6a188',bars:2,split:.686}));
    f.b(x,.35,1.95,.408,wood,.112,.061);f.b(x,3.51,2.32,.16,wood,.21,.78);
    for(const k of [-1,1]){
     let u=x+k*1.5;
     f.b(u,2.08,.54,.39,gold,.397,.044,.009);
     f.bar([u,2.79,.43],[u+k*.33,4.52,.98],.049,iron);
     for(const [j,color] of (k<0?[ivory,'#254ab3','#d32837']:[ivory,'#db1e24','#f8ca26']).entries()){
      const v=4.47-.34*j,t=u+(.313-.065*j)*k;
      f.profile([[t,v],[t-.49*k,v-.31],[t-.556*k,v-.664],[t-.065*k,v-.34]],.87,.057,color)
     }
    }
  }
  f.panel(l,l+a,.018,9.87,sand,holes)
 }
 const holes=[f.opening(c,.412,2.76,2.7,0,{door:true,bars:3,split:.72,sash:deep,trim:aqua,rim:.082})];
 for(let y of [.76,1.23,1.76,2.69])f.b(c,y,2.72,.046,aqua,.137,.054);
 f.b(c,3.13,2.78,.616,iron,.22,.058);
 for(let k of [-1,1])for(let i=0;i<3;i++)f.loop(c+k*(.48+i*.34),3.437,.202,.253,.023,'#98764d',.29);
 f.disc(c,3.44,.41,.264,iron,.321,.046);f.loop(c,3.44,.391,.24,.02,gold,.37);
 f.text('1870',c,3.445,.555,.178,'#ffcc6d',.42);
 f.panel(a,w-a,.017,8.69,'#e8c9b0',holes);
 const top=[[a,8.69],[a,8.72],[a+1.12,8.72],[a+1.12,9.04],[c-3,9.64],[c-3,9.88],[c-1.74,9.88],[c-1.74,10.06],[c,10.4]];
 top.push(...top.slice(0,-1).reverse().map(([u,v])=>[w-u,v]));
 f.profile(top,-.44,.66,'#e8c9b0');f.stroke(top,.225,.137,cream);f.stroke(top,.243,.047,slate);
 for(const k of [-1,1]){
  bay(f,c+k*.203*w,.248*w,false);f.drain(c+k*(c-a-.17),8.06,deep);
  swag(f,c+k*2,9.47,1.52,.685);
 }
 swag(f,c,9.49,2.46,.937);f.loop(c,9.39,.76,.296,.071,cream,.261,.142);
 f.stroke([[c-.53,9.39],[c,9.58],[c+.53,9.39],[c,9.2],[c-.53,9.39]],.321,.05,cream);
 bay(f,c,.116*w,true);return f.finish()
}
