// Measured street edges from the original survey. Bay rhythms from photos 27–29.
import {House,iron,ivory,gold} from './parade.js';
import {aperture} from './pilot.js';
import marks from './mira20-marks.js';
const dark='#503946',rose='#cb837e',stone='#ab8776',milk='#fff2d6';
function balcony(f,x,w,pink){
 const z=1.86,y=4.57;
 f.b(x,y-.22,w+.15,.21,dark,.19,z-.12,.033);
 f.b(x,y-.075,w+.22,.083,stone,.19,z-.05,.02);
 if(!pink)for(const d of [-1,1]){
  const u=x+d*(w/2-.16);
  f.bar([u,.03,z-.13],[u,y-.16,z-.13],.155,iron,12);
  for(const [a,b,r] of [[0,.22,.17],[.22,.5,.13],[.52,.62,.155],[3.92,4.14,.12],[4.15,4.35,.17]])
   f.add(new f.T.CylinderGeometry(r,r,b-a,12).translate(u,(a+b)/2,z-.13),iron);
 }
 for(const v of [.09,.84,1.04]){
  f.rod(x-w/2,y+v,x+w/2,y+v,z,v===1.04?.078:.045);
  for(const d of [-1,1])f.bar([x+d*w/2,y+v,.28],[x+d*w/2,y+v,z],.05,iron,7);
 }
 const n=pink?10:6;
 for(let i=0;i<=n;i++){
  const u=x-w/2+i*w/n;
  f.rod(u,y,u,y+1.05,z,.048);
  if(i===n)break;
  if(pink){
   f.loop(u+w/n/2,y+.46,w/n*.5,.34,.033,iron,z-.02,.045);
   f.loop(u+w/n/2,y+.46,.076,.085,.028,gold,z,.041);
  }else for(const v of [.09,.84])f.rod(u,y+v,u+w/n,y+.93-v,z,.036);
 }
 for(const d of [-1,1])for(let i=0;i<6;i++)f.rod(x+d*w/2,y,x+d*w/2,y+1.04,.36+i*.25,.043);
}
function gate(f,x,w,pink){
 const a=pink?0:.72,h=pink?3.47:3.72;
 const hole=aperture(x,.045,w,h,a);
 f.profile(hole,.015,.04,'#302530');
 f.profile(aperture(x,.025,w+.32,h+.19,a?a+.13:0),.22,.12,milk,[hole],.012);
 if(a)for(let i=0;i<11;i++){
  const point=(k,r)=>[x+(w/2+.065+r*.36)*Math.cos(k*Math.PI/11),.045+h-a+(.76+r*.61)*Math.sin(k*Math.PI/11)];
  f.profile([point(i+.05,0),point(i+.95,0),point(i+.95,1),point(i+.05,1)],.32,.09,milk,[],.009)
 }
 for(let i=-8;i<=8;i++)f.rod(x+i*w/18,.08,x+i*w/18,3.01,.108,i===0?.077:.027,'#71565a');
 for(const v of [.24,1.42,2.95])f.rod(x-w/2,v,x+w/2,v,.12,.046,'#966f56');
 for(const d of [-1,1])for(const v of [.86,2.02]){
  const u=x+d*w*.21;
  f.loop(u,v,w*.17,.49,.032,'#987560',.13,.036);
  f.loop(u,v,.15,.16,.03,'#987560',.13,.036)
 }
 return hole
}
function canopy(f,x,w){
 const n=25;
 for(let i=0;i<n;i++){
  const u=x-w/2+w*(i+.5)/n,c=i%2?'#fff0d6':'#dc9396';
  f.add(new f.T.BoxGeometry(w/n+.001,.071,1.45).rotateX(.49).translate(u,2.96,1.035),c);
  f.b(u,2.48,w/n,.16,c,1.64,.072);
  f.disc(u,2.48,w/n/2,.081,c,1.64,.072)
 }
}
function baker(f,x){
 f.disc(x,3.88,.43,.43,dark,.39,.064);
 f.disc(x,3.88,.385,.385,'#f1ae73',.46,.03);
 for(const d of [-1,1]){
  f.disc(x+d*.114,3.92,.037,.048,dark,.5);
  f.disc(x+d*.2,3.84,.058,.035,rose,.5);
  f.disc(x+d*.19,4.16,.16,.13,milk,.51)
 }
 f.disc(x,4.22,.17,.14,milk,.51);
 f.stroke([[x-.09,3.8],[x,3.756],[x+.09,3.8]],.52,.028);
 f.b(x,3.44,1.56,.16,'#9b3641',.4,.09,.04);
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,marks),W=f.w,H=s.h,p=s.key==='mira18',
 trim=p?'#ffd7bc':milk,accent=p?rose:'#dda961',mid=W/2,wall=s.wall;
 const xs=(p?[.109,.301,.501,.69,.897]:[.104,.263,.408,.555,.698,.894]).map(t=>t*W);
 const shop=(p?[.149,.365,.544,.725]:[.119,.343,.551,.713]).map(t=>t*W);
 const g=xs.at(-1),gw=p?2.16:3.04;
 const band=(y,h,c,d=.18)=>f.b(mid,y,W,h,c,.21,d,small?0:.015);
 // A shallow standing-seam roof over the street wing only. Keep the courtyard outline.
 const roofColor=p?'#9c5860':'#628884', ridge=H+1.79, slope=1.64/6.56;
 for(const d of [-1,1]){
  const panel=(w,h,x,y,c)=>f.add(new T.BoxGeometry(w,h,Math.hypot(6.56,1.64)).rotateX(d*Math.atan(slope)).translate(x,y,-6.56+d*3.28),c);
  panel(W-.04,.155,mid,H+.97,roofColor);
  if(!small)for(let u=.48;u<W;u+=.81)panel(.036,.054,u,H+1.064,p?'#c27971':'#91b0a1')
 }
 f.b(mid,ridge-.05,W,.19,roofColor,-6.71,.31,.022);
 for(const u of [.012,W-.11]){
  const shape=new T.Shape();
  shape.moveTo(0,H);shape.lineTo(13.12,H);shape.lineTo(6.56,ridge);shape.closePath();
  f.add(new T.ExtrudeGeometry(shape,{depth:.097,bevelEnabled:false}).rotateY(Math.PI/2).translate(u,0,0),wall);
 }
 for(const u of [W*.23,W*.77]){
  f.b(u,H+.05,.59,1.79,wall,-4.32,.68,.028);
  f.b(u,H+1.83,.77,.154,trim,-4.4,.84,.025);
  f.b(u,H+1.99,.53,.053,dark,-4.3,.63)
 }
 if(small){
  f.b(mid,0,W,H,wall,0,.22);
  for(const x of xs)f.b(x,5.25,1.46,2.53,dark,.23,.05,0,'glass');
  for(const x of shop)f.b(x,.32,p?1.86:2.83,2.86,dark,.23,.05,0,'glass');
  f.b(g,.05,gw,3.34,dark,.23,.058);
  f.b(p?xs[3]:g,4.38,p?3.72:4.59,.57,dark,.22,1.62);
  if(!p)f.b(shop[2],2.55,3.84,.55,rose,.25,1.33);
  band(4.44,.28,trim);band(H-.32,.36,trim);return f.finish()
 }
 const holes=[gate(f,g,gw,p)];
 shop.forEach((x,i)=>{
  const door=i===3||(p&&i===1),w=(p?[3,1.14,2.95,1.12]:[3.72,3.73,3.45,1.28])[i];
  const y=p?.48:door?.23:.39;
  holes.push(f.opening(x,y,w,3.31-y,0,{door,trim:milk,rim:.088,bars:door?0:p?0:2,split:p?.89:.76,sash:p?dark:'#8d6245',sill:false}));
  if(!door){
   f.b(x,.035,w+.19,y-.037,p?stone:dark,.209,.198,.018);
   if(p)for(let j=0;j<2;j++)f.b(x,.04+j*.14,w+.31,.14,stone,.25,.58-j*.23,.013)
  }
  f.b(x,3.24,w+.18,.13,p?'#a58075':'#7f7069',.29,.21,.019);
 });
 f.panel(0,W,0,4.54,wall,holes);
 const pillars=p?[.26,3.79,5.58,8.99,10.38,W-.2]:[.29,4.53,8.8,12.92,15.14,W-.23];
 for(const x of pillars){
  for(let i=0;i<8;i++)f.b(x,.53+i*.461,.395,.426,trim,.218,.14,.012);
  f.b(x,.03,.43,.5,stone,.22,.186,.018)
 }
 band(4.28,.116,accent);band(4.405,.185,trim,.31);
 const upper=[];
 xs.forEach((x,i)=>{
  const door=p?i===3:i===5,y=door?4.61:5.31,w=p?1.22:1.55;
  upper.push(f.opening(x,y,w,7.99-y,0,{door:false,sill:!door,trim,rim:.119,sash:ivory,split:.714}));
  f.b(x,8.09,w+.49,.122,trim,.25,.215,.015);
  if(!door){
   f.b(x,4.68,w+.25,.418,trim,.225,.091,.01);
   f.b(x,4.744,w-.06,.289,wall,.319,.025);
   if(p)f.disc(x,4.89,.13,.117,accent,.348)
  }
  if(p||i===0||i===5){
   const path=aperture(x,8.15,w+.53,.39,.332).slice(2);
   f.stroke(path,.405,.11,accent);f.stroke(path,.446,.057,trim)
  }
  if(i===0||i===xs.length-1){
   for(const d of [-1,1]){
    const u=x+d*(p?.916:1.28);
    f.bar([u,4.82,.33],[u,8.59,.33],p?.205:.29,trim,12);
    for(const v of [4.67,4.91,8.29,8.54])f.b(u,v,p?.348:.48,.141,trim,.24,.286,.018)
   }
  }
 });
 f.panel(0,W,4.54,H,wall,upper);
 for(let i=0;i<xs.length-1;i++){
  const u=(xs[i]+xs[i+1])/2;
  f.b(u,4.61,.26,3.98,trim,.226,.103,.015);
  for(const v of [4.67,5.08,8.13,8.44])f.b(u,v,.395,.116,trim,.29,.12,.012);
  if(p)for(const d of [-1,1])f.disc(u+d*.119,4.91,.083,.086,accent,.348);
 }
 for(let j=0;j<Math.floor(W/.54);j++)f.b(.3+j*.54,8.84,.33,.15,trim,.218,.088,.017);
 band(8.67,.11,trim);band(H-.59,.115,accent);band(H-.34,.17,trim,.31);band(H-.13,.205,milk,.46);
 const n=Math.floor(W/.39);
 for(let i=0;i<n;i++)f.b((i+.5)*W/n,H-.48,.184,.146,trim,.26,.226);
 for(const x of [xs[0],g]){
  const w=p?2.39:3.68;
  f.b(x,H-.1,w,.416,trim,-.16,.684,.029);
  f.b(x,H+.29,w+.15,.124,milk,-.22,.83,.021);
  f.disc(x,H+.33,.504,.449,trim,.28,.283);
  f.disc(x,H+.33,.285,.28,accent,.57,.04);
  f.disc(x,H+.33,.196,.192,p?trim:dark,.614,.02)
 }
 balcony(f,p?xs[3]:g,p?3.61:4.43,p);
 f.plate(p?'b':'a',p?W-.25:15.14,2.96,.513,'#76293b',.406);
 if(p){
  f.b(g,3.868,2.47,.34,'#88413a',.302,.086,.02);
  f.text('studio',g,4.04,2.38,.206,'#ff9945',.41,.054,0,0,'lit')
 }else{
  baker(f,shop[0]);canopy(f,shop[2],3.84);
  f.text('bakery',shop[1],3.85,2.67,.43,dark,.359,.099);
  f.text('bakery',shop[1],3.85,2.67,.43,'#ffbb29',.461,.041,0,0,'lit');
  f.text('sweet',shop[2]-.29,3.87,2.57,.289,'#b12268',.36,.097);
  for(const r of [.107,.223,.34])f.loop(shop[2]+1.36,3.87,r,r,.062,'#cb3077',.36,.102);
 }
 f.pipe(W-.12,H);
 return f.finish()
}
