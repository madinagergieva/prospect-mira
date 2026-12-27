import { Facade, frame, palette } from './pilot.js';
import { addPetrovskyMark, restaurantBadge } from './petrovsky-marks.js';

const limestone='#d7b58d', edge='#4e4b46', graphite='#413c38', sill='#66635f';
const ash=['#d9b88e','#d1ac82','#dbb991','#d4b28c','#deb992','#d5b48f'];
const ribbons=[[4.70,6.65],[7.73,9.65],[10.67,12.58],[13.62,15.39]];
const windowColors=['#526b81','#5b7085','#5f768a','#597184','#55677a','#678192'];

function stoneBand(f,a,b,y,h,depth=.224,compact=false) {
  if(b-a<.02||h<=.02) return;
  f.block((a+b)/2,y,b-a,h,depth,limestone,0);
  if(compact) return;
  const count=Math.ceil((b-a)/1.31);
  const height=h>1.3?h/Math.ceil(h/.68):h,hRows=Math.round(h/height);
  for(let row=0;row<hRows;row++) {
    for(let i=0;i<=count;i++) {
      const pitch=(b-a)/count, shift=row%2*.5;
      const left=Math.max(a,a+(i-shift)*pitch),right=Math.min(b,a+(i+1-shift)*pitch);
      if(right-left<.01) continue;
      f.block((left+right)/2,y+row*height+.006,right-left-.008,height-.012,.028,ash[(i*7+row*3)%ash.length],depth-.002);
    }
  }
}

function ribbon(f,a,b,bottom,top,row,compact=false) {
  const w=b-a,u=(a+b)/2,h=top-bottom, silver=row===3;
  const cross=silver?'#c5bcaf':graphite;
  const sillDepth=.276;
  const count=Math.max(4,Math.round(w/(silver?.73:1.55)));
  const bay=w/count;
  f.block(u,bottom+.036,w-.055,h-.075,.056,'#25313d',.045,0,'metal');
  for(let i=0;i<count;i++) {
    const x=a+(i+.5)*bay;
    f.block(x,bottom+.064,bay-.044,h-.129,.032,windowColors[(i+2*row)%windowColors.length],.104,0,'glass');
    if(!compact&&row!==0&&row!==3&&(i+(row===1?2:0))%5===1) {
      const width=bay*.82, y=bottom+.088, inset='#d5c9b9',windowHeight=h*.76;
      for(const xx of [x-width/2,x,x+width/2]) f.block(xx,y,.035,windowHeight,.032,inset,.169);
      for(const yy of [y,y+windowHeight*.69,y+windowHeight-.035]) {
        f.block(x,yy,width+.024,.035,.038,inset,.168);
      }
    }
    f.block(a+i*bay,bottom,.061,h,.108,cross,.132,0,'metal');
  }
  f.block(b,bottom,.061,h,.108,cross,.132,0,'metal');
  for(const yy of [bottom,top-.064,top-(silver?.38:.44)]) f.block(u,yy,w,.064,.115,cross,.134,0,'metal');
  f.block(u,bottom-.068,w+.13,.066,sillDepth+.075,sill,.162);
}

function fascia(f,a,b) {
  const x=(a+b)/2,w=b-a;
  f.block(x,3.54,w,.55,.219,graphite,.27,.012,'metal');
  for(let i=0;i<4;i++) f.block(x,3.606+i*.096,w-.015,.035,.055,'#b67a46',.482,.007,'metal');
  f.block(x,4.087,w+.06,.117,.309,sill,.24,.011,'metal');
}

function door(f,x,left,right) {
  const w=right-left,bottom=.18,top=2.92;
  f.block(x,bottom,w-.09,top-bottom,.047,'#536879',.093,0,'glass');
  for(const at of [left+.08,x,right-.08]) f.block(at,bottom,.072,top-bottom,.112,graphite,.13,0,'metal');
  for(const y of [bottom,2.38,top-.038]) f.block(x,y,w-.09,.074,.113,graphite,.13,0,'metal');
  for(const d of [-.11,.11]) {
    const u=x+d;
    f.bar([u,1.14,.28],[u,1.48,.28],.036,'#bd986c',9);
  }
}

function storefront(f,a,b,front,compact=false) {
  const span=b-a,x=(a+b)/2;
  const windows=Math.max(4,Math.round(span/1.53)), counters=span/windows;
  const doors=front?[Math.floor(windows*.33),Math.floor(windows*.42)]:[];
  f.block(x,.13,span,3.47,.051,'#313b41',-.037,0,'metal');
  for(let i=0;i<windows;i++) {
    const left=a+i*counters,right=a+(i+1)*counters,u=(left+right)/2;
    if(doors.includes(i)) door(f,u,left,right);
    else {
      f.block(u,.32,counters-.087,3.18,.042,windowColors[(i*3)%windowColors.length],.100,0,'glass');
      f.block(u,2.91,counters-.075,.063,.095,graphite,.127,0,'metal');
      f.block(u,.14,counters-.029,.211,.116,sill,.139);
      if(!compact&&i%6===2) {
        f.block(u,.379,counters*.65,2.49,.039,'#7c7970',.075);
        for(let q=1;q<=5;q++) f.block(u-.34+q*.111,.43,.013,2.39,.044,'#ada79c',.086);
      }
    }
    f.block(left,.13,.076,3.43,.107,graphite,.135,0,'metal');
  }
  f.block(b,.13,.073,3.43,.104,graphite,.135,0,'metal');
  fascia(f,a,b);
}

function groundDetails(f,span) {
  const x=span*.38, w=span*.289;
  for(let i=0;i<4;i++) f.block(x,.084+i*.093,w-i*.142,.094,1.71-i*.305,ash[i],.20,.012);
  const start=span*.055,end=span*.247;
  const A=[start,.13,1.36], B=[end,.44,1.36];
  const geometry=new f.T.BoxGeometry(end-start,.105,1.08).rotateZ(Math.atan2(.31,end-start))
    .translate((start+end)/2,.23,.823);
  f.add(geometry,'#b19b7f');
  for(const z of [.32,1.39]) {
    for(const dy of [.34,.75]) f.bar([A[0],A[1]+dy,z],[B[0],B[1]+dy,z],.044,'#665444',8);
    for(let i=0;i<5;i++) {
      const u=start+(end-start)*i/4,y=.13+.31*i/4;
      f.bar([u,y,z],[u,y+.75,z],.036,'#665444',8);
    }
  }
}

function patio(f,span) {
  const orange='#ab6137', dark='#4d5042';
  for(let i=0;i<4;i++) {
    const u=span*(.61+i*.097), z=2.29+(i%2)*.24;
    f.block(u,.10,.55,.57,.53,i%2?dark:orange,z-.265,.026);
    f.block(u,.66,.48,.037,.46,'#675741',z-.228);
    f.bar([u,.68,z],[u,1.43,z],.061,'#7c5c37',8);
    for(const [x,y,d,r] of [[-.19,1.24,.03,.24],[.14,1.41,.006,.238],[0,1.58,-.06,.245],[.09,1.30,.16,.185]]) {
      const leaf=new f.T.CylinderGeometry(r*.30,r,.36,7).rotateZ(.27+x*.7)
        .translate(u+x,y,z+d);
      f.add(leaf,['#8b8b45','#a3a153','#778647','#898f45'][i]);
    }
    const seat=u+.80;
    f.block(seat,.73,.77,.073,.53,orange,z-.91,.010);
    for(const q of [-1,1]) {
      f.block(seat+q*.28,.098,.052,.654,.044,graphite,z-.756);
      f.block(seat+q*.29,.446,.09,.062,.28,orange,z-.306,.009);
    }
  }
}

function fir(f,x,z,height) {
  const browns='#6d5340', tones=['#465c4b','#57694c','#5a704e','#657251','#6c7955'];
  const scale=height/5.6;
  f.block(x,.105,.82,.16,.82,'#a69877',z-.41,.026);
  f.bar([x,.19,z],[x,height*.77,z],.179*scale,browns,8);
  for(let i=0;i<5;i++) {
    const bottom=(.59+i*.71)*scale,r=(1.03-i*.149)*scale;
    const h=(1.76-i*.032)*scale;
    const branches=new f.T.CylinderGeometry(r*.18,r,h,9,1).rotateY(i*.35)
      .translate(x,bottom+h/2,z);
    f.add(branches,tones[i]);
  }
}

function wallFace(f,side,compact) {
  const w=f.w,main=side==='front',span=w*(main?.845:.97);
  const a=main?0:w*.015;
  if(main) stoneBand(f,span,w,.053,16.347,.227,compact);
  else {
    stoneBand(f,0,a,.052,16.347,.226,true);
    stoneBand(f,span,w,.052,16.347,.226,true);
  }

  storefront(f,a,span,main,compact);
  let prev=4.198;
  for(const [i,[bottom,top]] of ribbons.entries()) {
    stoneBand(f,a,span,prev,bottom-prev,.219,compact);
    ribbon(f,a,span,bottom,top,i,compact);
    prev=top;
  }
  stoneBand(f,a,span,prev,16.4-prev,.225,compact);
  f.block(w/2,16.397,w+.055,.087,.27,edge,.03,.007,'metal');
  f.block(w/2,.045,w,.114,.212,'#88837b',.025,.008);
  if(main) {
    const brandCenter=span*.497;
    restaurantBadge(f,brandCenter-span*.105,3.696,.555,span*.025);
    addPetrovskyMark(f,'restaurant',brandCenter+.09,3.707,span*.185,.555,'#fff2dc',{bevel:.005,depth:.065,aspect:.088});
    const boardWidth=span*.148, u=span*.121;
    f.block(u,2.625,boardWidth,.659,.123,'#283958',.238,.012,'sign');
    addPetrovskyMark(f,'optics',u,2.740,boardWidth*.873,.369,'#ffefe0',{bevel:.004,depth:.051,aspect:.111});
    const houseW=w-span, wallCenter=span+houseW*.515;
    addPetrovskyMark(f,'fashionTitle',wallCenter,9.475,houseW*.565,.272,'#e7d9ca',{depth:.210,bevel:.013});
    addPetrovskyMark(f,'fashionScript',wallCenter,7.020,houseW*.818,.276,'#e7d6c6',{depth:.126,bevel:.008});
    if(!compact) {
      groundDetails(f,span);
      patio(f,span);
      fir(f,.77,2.36,5.60);
      fir(f,w-.87,2.06,5.18);
    }
  }
}

export function createFashionHouse(T,layout,materials,compact) {
  const f=new Facade(T,frame(layout.edge),'avenue-fashion-house',materials);
  wallFace(f,'front',compact);
  f.root.updateMatrixWorld(true);
  const inverse=f.root.matrixWorld.clone().invert();
  for(const [i,edge] of layout.sides.entries()) {
    const side=new Facade(T,frame(edge),'avenue-fashion-house-return-'+i,materials);
    wallFace(side,'side',compact);
    const group=side.finish();
    group.applyMatrix4(inverse);
    f.root.add(group);
  }
  return f.finish();
}
