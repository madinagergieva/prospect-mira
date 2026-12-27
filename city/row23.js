// Street-facing elevations, photographs 29–35. Distances are in facade-local metres.
import {House,iron,ivory,gold} from './parade.js';
import marks from './row23-marks.js';
const milk='#fff2dd',white='#fff9eb',mint='#42b6ae',oak='#482c2a',gray='#776f71',brick='#ac5540',base='#c3a28b';
function rails(f,x,y,w,fancy,canopy=false){
 const a=x-w/2,b=x+w/2,z=fancy?1.38:1.19,c=fancy?iron:'#646675';
 f.b(x,y-.19,w+.18,.195,milk,.16,z,.032);
 if(f.small){f.b(x,y,w,.48,c,z,.052);return}
 for(const h of [.075,.69,.875]){
  f.rod(a,y+h,b,y+h,z,.048,c);
  for(const u of [a,b])f.bar([u,y+h,.32],[u,y+h,z],.05,c,6)
 }
 for(const u of [a,b])for(let i=0;i<4;i++)f.rod(u,y,u,y+.88,.36+(z-.36)*i/4,.031,c);
 const count=Math.ceil(w/(fancy?.32:.245)),step=w/count;
 for(let i=0;i<=count;i++){
  const u=a+i*step;
  f.rod(u,y,u,y+.88,z,.034,c);
  if(fancy&&i<count){
   f.loop(u+step/2,y+.38,step*.49,.28,.024,c,z-.019,.034);
   f.disc(u+step/2,y+.38,.042,.042,gold,z+.018,.025)
  }
 }
 if(canopy){
  for(const u of [a,b])f.rod(u,y+.86,u,y+2.42,z,.042,c);
  const canopyWidth=w+.33;
  for(let j=0;j<7;j++){
   const k=(j-3)/3;
   f.add(new f.T.BoxGeometry(canopyWidth/7+.024,.079,1.27).rotateZ(-k*.35).translate(x+k*canopyWidth*3/7,y+2.62-.16*k*k,.86),'#66545a')
  }
 }
}
function seat(f,x){
 for(const u of [x-.65,x+.65]){
  f.b(u,.035,.075,.53,iron,.61,.077);f.b(u,.035,.075,.91,iron,.99,.071);
  f.b(u,.47,.074,.07,iron,.55,.49)
 }
 for(let i=0;i<4;i++){
  f.b(x,.49,1.8,.077,'#89503e',.57+i*.11,.098,.012);
  f.b(x,.58+i*.105,1.8,.085,'#89503e',1,.07,.009)
 }
}
function treeTub(f,x){
 f.b(x,.05,.59,.48,oak,.49,.59,.032);
 f.b(x,.48,.64,.088,brick,.46,.65,.025);
 for(let i=0;i<6;i++){
  const a=i*2.4,r=i===5?0:.18;
  f.add(new f.T.CylinderGeometry(.13,.21,.23,10).translate(x+Math.cos(a)*r,.63+i*.041,.785+Math.sin(a)*r),['#839847','#617e54','#a3ac52'][i%3])
 }
}
export function create(T,s,item,m,small=false){
 const f=new House(T,item.edge,s.key,m,small,marks),W=f.w,H=s.h,L=W/2,coffee=s.key==='midoy',aqua=s.key==='mira14';
 const holes=[],band=(y,h,col,d=.165)=>f.b(L,y,W,h,col,.217,d,.016);
 const win=(x,y,w,h,door=false,sash=milk,bars=1,arc=0,split=.7)=>{
  if(small){f.b(x,y,w,h,gray,.225,.029,0,'glass');return}
  holes.push(f.opening(x,y,w,h,arc,{sash,door,trim:door?null:white,rim:.069,bars,split,sill:!door&&y>4,dark:!!arc}))
 };
 const sign=(id,x,y,w,h,z=.49,c=white)=>{if(!small)f.text(id,x,y,w,h,c,z,.047,0,0,'lit')};
 // Continuous shallow metal roof with standing seams and rounded ridge.
 const col=coffee?'#977069':aqua?'#499b94':'#718e82';
 for(const d of [-1,1]){
  const panel=(x,w,y,t,color)=>f.add(new T.BoxGeometry(w,t,5.91).rotateX(d*.193).translate(x,y,-5.8+d*2.9),color);
  panel(L,W-.024,H+.641,.126,col);
  if(!small)for(let x=.32;x<W;x+=.73)panel(x,.036,H+.724,.055,coffee?'#b98c78':'#93b7a5')
 }
 f.b(L,H+1.18,W,.16,col,-5.94,.28,.033);
 for(const u of [.012,W-.11]){
  const g=new T.Shape();g.moveTo(0,H);g.lineTo(11.6,H);g.lineTo(5.8,H+1.2);g.closePath();
  f.add(new T.ExtrudeGeometry(g,{depth:.097,bevelEnabled:false}).rotateY(Math.PI/2).translate(u,0,0),s.wall)
 }
 if(coffee){
  const pitch=W/4;
  band(3.69,.75,brick,.227);band(4.44,.108,oak,.28);
  if(!small)for(let k=0;k<4;k++)for(let j=0;j<33;j++){
   const x=(j+.5)*W/33;
   f.b(x,3.74+.168*k,W/33-.012,.15,['#944937','#a3533f','#994532','#aa5444'][(j*7+k*3+j*k)%4],.441,.022)
  }
  for(let j=0;j<4;j++){
   const x=(j+.5)*pitch;
   for(const d of [-1,1]){
    win(x+d*pitch*.274,.65,pitch*.295,2.89,false,oak,0,0,0);
    f.b(x+d*pitch*.274,.03,pitch*.37,.59,base,.22,.21,.019);
    if(j===3)sign(7,x+d*pitch*.274,2.05,1.04,.178,.192)
   }
   win(x,.164,1.01,3.376,true,oak,0);
   if(!small){
    for(let i=0;i<15;i++)f.b(x+pitch*((i+.5)/15-.5),3.657,.172,.143,'#833c2a',.431,.073,.008);
    if(j<3)seat(f,x+pitch*.469);
    if(j===3)for(const d of [-1,1])treeTub(f,x+d*1.34);
    if(j<2)sign(j+2,x,4.087,j?2.16:3.88,.333);
    if(j===2){
     sign(4,x+.373,4.087,2.43,.322);
     f.loop(x-1.23,4.09,.329,.328,.04,milk,.49,.05,'lit');
     sign(5,x-1.23,4.158,.477,.094);sign(6,x-1.23,4.02,.468,.092)
    }
   }
   for(let floor=0;floor<2;floor++){
    const y=4.88+floor*3.47;
    for(const d of [-1,1])win(x+d*pitch*.301,y+.57,pitch*.262,1.975,false,white,1,0,.785);
    win(x,y,1.06,2.545,false,white,1);
    rails(f,x,y,1.95,false,floor===1&&j!==0)
   }
  }
  for(let i=0;i<=4;i++){
   const u=i*pitch+(i===0?.146:i===4?-.146:0),w=i===0||i===4?.31:.545;
   f.b(u,.025,w,.62,base,.215,.279,.019);
   f.b(u,.635,w,3.795,brick,.22,.187);
   if(!small)for(let j=0;j<10;j++)f.b(u,.68+j*.362,w+.039,.288,j%2?'#b76049':'#a95341',.403,.093,.017);
   f.b(u,4.56,w,H-4.28,milk,.216,.28,.026);
   f.b(u,H+.25,w+.056,.09,white,.16,.414,.018)
  }
  band(8.017,.134,milk);
 }else{
  const c=aqua?mint:'#e3ae72';
  band(4.4,.15,white,.272);band(4.61,.12,c);band(4.73,.14,milk,.243);
  if(aqua){
   for(const d of [-1,1]){
    const x=L+d*(L-.84);
    win(x,.095,1.216,3.636,true,'#176460',1,.618,.716);
    if(!small)for(let j=0;j<7;j++){
     const a=(j+.5)*Math.PI/7;
     f.add(new T.BoxGeometry(.278,.367,.145).rotateZ(a-Math.PI/2).translate(x+.781*Math.cos(a),3.112+.781*Math.sin(a),.324),j%2?mint:milk)
    }
    const u=L+d*2.55;
    win(u,.66,2.76,2.81,false,white,2);
    f.b(u,.036,2.89,.575,base,.22,.25,.013);
    f.b(u,3.52,2.89,.354,milk,.218,.14,.016);
    for(const v of [-1,1])f.b(u+v*1.012,3.52,.045,.36,mint,.36,.027);
    win(L+d*.526,.17,.895,3.29,true,white,0);
    if(!small)f.b(L+d*1.264,2.14,.344,.47,gold,.23,.118,.016)
   }
   if(!small)f.plate(10,W-.208,3.17,.392,'#783137',.412);
   band(4.04,.098,white);
  }else{
   win(.91,.18,1.106,3.08,true,oak,0);
   for(const d of [-1,1]){
    win(4.08+d*1.31,.68,1.554,2.698,false,oak,0,0,.81);
    f.b(4.08+d*1.31,.032,1.85,.615,base,.22,.246,.018)
   }
   win(4.08,.19,.859,3.194,true,oak,0);
   f.b(4.08,3.03,1.206,.416,iron,.24,.14,.014);
   sign(8,4.08,3.24,1.013,.191,.39);
   win(7.235,.074,1.764,3.386,true,iron,1,0,.703);
   for(let j=0;j<7;j++)f.loop(6.552+j*.227,2.97,.103,.124,.019,gray,.198,.032);
   const x=10.496;
   f.b(x,3.745,3.99,.561,oak,.224,.165,.025);
   for(const d of [-1,1]){
    win(x+d*1.206,.42,1.286,3.279,false,iron,0,0,.87);
    f.b(x+d*1.206,.025,1.4,.36,oak,.221,.278,.022)
   }
   win(x,.136,1.017,3.564,true,iron,0,.0,.78);
   f.b(x+.524,3.02,1.08,1.197,iron,.308,.21,.033);
   sign(0,x+.524,3.886,.798,.407,.533);sign(1,x+.524,3.346,.796,.407,.533);
   if(!small){
    f.plate(9,W-.22,2.644,.395,'#782438',.401);
    f.add(new T.CylinderGeometry(.416,.316,.079,22).translate(9.325,.782,1.026),oak);
    f.bar([9.325,.04,1.026],[9.325,.752,1.026],.095,iron);
    for(const u of [8.688,9.992]){
     f.b(u,.407,.426,.074,oak,.86,.432,.019);
     f.b(u,.035,.078,.405,iron,.985,.083);
     f.b(u,.47,.391,.316,oak,1.247,.066,.016)
    }
   }
  }
  const xs=(aqua?[.065,.19,.279,.368,.46,.55,.64,.742,.828,.932]:[.073,.218,.33,.447,.56,.698,.792,.924]).map(t=>t*W);
  xs.forEach((x,i)=>{
   const door=aqua?(i===4||i===6):i===0||i===7;
   const w=aqua?.732:.946;
   win(x,door?4.98:5.564,w,door?2.858:2.274,false,white,1,0,.726);
   if(!small){
    f.b(x,7.92,w+.168,.133,milk,.217,.168,.012);
    f.b(x,8.084,.178,.133,white,.222,.18,.011);
    if(!door)f.b(x,5.049,w,.265,c,.223,.118,.015);
   }
  });
  const ends=aqua?[.119,.398,.699,.885]:[.143,.626,.854];
  for(const k of ends){
   f.b(W*k,4.891,.186,3.746,white,.22,.137,.016);
   f.b(W*k,8.252,.299,.213,milk,.326,.112,.015)
  }
  for(const u of (aqua?[L+.542]:[xs[0],xs.at(-1)]))rails(f,u,4.978,aqua?3.668:1.807,true);
  for(const u of (aqua?[L+.542]:[xs[0],xs.at(-1)])){
   f.b(u,H-.135,1.787,.397,milk,-.12,.644,.023);
   f.b(u,H+.233,1.873,.14,c,-.17,.726,.024)
  }
  if(aqua&&!small)for(const x of xs){
   for(const u of [-.25,0,.25])f.disc(x+u,8.176,.092,.098,milk,.258,.094);
   f.b(x,8.272,.762,.084,white,.226,.155,.014)
  }
  if(aqua){f.disc(L+.542,H+.31,.452,.355,milk,.22,.232);f.disc(L+.542,H+.31,.19,.14,mint,.459)}
  if(!small)for(let i=0;i<Math.floor(W/.254);i++)f.b(.138+i*.254,H-.53,.123,.163,milk,.236,.188,.009);
  band(H-.674,.116,milk);band(H-.368,.119,c,.259)
 }
 band(H-.222,.236,milk,.329);
 if(small)f.b(L,0,W,H,s.wall,-.011,.231);
 else{f.panel(0,W,0,H,s.wall,holes);f.pipe(.085,H)}
 return f.finish()
}
