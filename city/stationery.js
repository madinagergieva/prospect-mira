import { aperture, Facade, frame, palette } from './pilot.js';
import { addAddress52, addPetrovskyMark, stationeryBadge } from './petrovsky-marks.js';
import { oval } from './signs.js';
import { addOculusGable } from './stationery-roof.js';

const wall='#b5b174', ground='#baad75', cream='#edcfa2', pale='#ffe1b1', iron='#453b32';
const sill='#a9957b', eaves=6.48, stringCourse=3.38;

function rubble(f,door,compact) {
  const tones=['#9d8269','#b79a83','#a98c75','#8c7765','#c1a58a','#b28e6d'];
  const sections=door?[[0,door.u-door.w/2],[door.u+door.w/2,f.w]]:[[0,f.w]];
  for(const [a,b] of sections) {
    if(b-a<.08) continue;
    f.block((a+b)/2,.035,b-a,.604,.102,'#887563',.21);
    for(let row=0;row<3;row++) {
      const pitch=(compact?.58:.47), stagger=row%2*.254;
      const count=Math.ceil((b-a+stagger)/pitch);
      const y=.039+row*.193;
      const joint=i=>Math.max(a,Math.min(b,a+i*pitch-stagger+.042*Math.sin(i*2.7+row)));
      for(let j=0;j<count;j++) {
        const x=joint(j)+.011,right=(j===count-1?b:joint(j+1))-.013;
        const w=right-x;
        if(w<.046) continue;
        const seed=(j*7+row*3)%11, dy=(seed%3)*.008;
        f.profile([[x,y+.055+dy],[x+w*(.19+seed*.009),y+.008],
          [right-w*.25,y+.011+dy],[right,y+.088],
          [right-w*(.15+seed*.009),y+.167],[x+w*.31,y+.177-dy],[x+w*.07,y+.125]],
          .309,.024+(j%3)*.008,tones[(j*5+row*3)%tones.length],[],compact?0:.008);
      }
    }
  }
}

function bowedBalcony(f,u) {
  const left=u-1.10,right=u+1.10,y=3.55;
  const front=x=>.95+.26*Math.cos((x-u)*Math.PI/2.28);
  const coords=Array.from({length:15},(_,i)=>left+(right-left)*i/14);
  const outline=[[left,.21],[right,.21],...coords.slice().reverse().map(x=>[x,front(x)])];
  const shape=new f.T.Shape();
  for(const [i,[x,z]] of outline.entries()) {
    if(i===0) shape.moveTo(x,-z);
    else shape.lineTo(x,-z);
  }
  shape.closePath();
  const deck=new f.T.ExtrudeGeometry(shape,{depth:.174,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,y-.174,0);
  f.add(deck,sill);
  for(const height of [y+.065,y+.72]) {
    for(let i=1;i<coords.length;i++) {
      const a=coords[i-1],b=coords[i];
      f.bar([a,height,front(a)-.028],[b,height,front(b)-.028],.041,iron,7);
    }
    for(const x of [left,right]) f.bar([x,height,.22],[x,height,front(x)-.02],.041,iron,7);
  }
  for(const x of coords) {
    const z=front(x)-.062;
    f.bar([x,y+.062,z],[x,y+.35,z+.065],.026,iron,7);
    f.bar([x,y+.35,z+.065],[x,y+.72,z],.026,iron,7);
  }
  for(const v of [-.61,0,.61]) {
    const x=u+v;
    f.profile(oval(x,y+.39,.079,.13,20),front(x)+.036,.022,iron,
      [oval(x,y+.39,.055,.103,20)],0,'metal');
  }
  for(const x of [left+.29,right-.29]) {
    f.block(x,y-.257,.26,.159,.59,cream,.21,.019);
  }
}

function quoinArch(f,o,compact) {
  const {u,y,w,h,arch}=o, spring=y+h-arch, inner=w*.5+.147, outer=inner+.104;
  for(let i=0;i<11;i++) {
    const a=i/11*Math.PI+.019,b=(i+1)/11*Math.PI-.019;
    const point=(theta,r)=>[u+Math.cos(theta)*r,spring+Math.sin(theta)*(arch+r-w/2)];
    f.profile([point(a,inner),point(a,outer),point(b,outer),point(b,inner)],.274,
      .071,i===5?pale:cream,[],compact?0:.006);
  }
  for(const x of [u-outer+.053,u+outer-.053]) {
    const count=Math.floor((spring-y)/.167);
    for(let i=0;i<count;i++) f.block(x,y+i*.167,.108,.142,.096,cream,.268,compact?0:.006);
  }
}

function pilaster(f,x){
  f.block(x,3.54,.174,2.38,.141,cream,.224,.011);
  f.block(x,3.53,.237,.115,.190,pale,.225,.009);
  f.block(x,5.866,.273,.114,.214,cream,.225,.011);
}

function face(f,kind,compact) {
  const corner=kind==='corner', front=kind==='front';
  const w=f.w,count=corner?1:front?4:Math.max(3,Math.round(w/2.56));
  const centers=Array.from({length:count},(_,i)=>((i+.5)/count)*w);
  const pane=Math.min(corner?1.27:front?1.42:1.28,w/count*.69);
  const door=front?{u:centers.at(-1),y:.16,w:pane*.81,h:2.36}:null;
  const lower=centers.map((u,i)=>door&&i===count-1?door:{u,y:.68,w:pane,h:1.858});
  const upper=centers.map(u=>({u,y:corner?3.54:3.98,w:pane,h:corner?2.36:1.92,arch:.55}));
  const holes=items=>items.map(o=>aperture(o.u,o.y,o.w,o.h,o.arch));

  f.panel(0,w,.026,stringCourse,ground,holes(lower));
  f.panel(0,w,stringCourse,eaves,wall,holes(upper));
  f.band(0,w-.016,stringCourse-.115,[[.065,.21,palette.darkCream],[.112,.38,cream],[.068,.43,pale]]);
  f.cornice(0,w-.012,eaves-.32,cream);
  rubble(f,door,compact);
  for(const o of lower) {
    if(o===door) {
      f.window(o,{trim:cream,ledge:false,ornament:false,inner:'#c8b7a0',transom:.72,glassColor:'#546376'});
      f.block(o.u,o.y+.53,o.w-.13,.053,.087,'#c8b7a0',.079,.007);
      f.bar([o.u-o.w*.33,.79,.193],[o.u-o.w*.33,1.04,.193],.030,'#836c55',8);
      f.block(o.u,.03,o.w+.39,.075,.79,sill,.11,.013);
      f.block(o.u,.103,o.w+.23,.057,.56,cream,.114,.012);
    } else {
      f.window(o,{trim:cream,inner:'#bda789',mullion:false,transom:.77,ornament:false});
    }
  }
  for(const [i,o] of upper.entries()) {
    const rustic=!corner&&i%3===0;
    f.window(o,{trim:pale,inner:'#c9ae8a',transom:corner?.63:.626,ledge:!corner,ornament:!rustic});
    if(rustic) quoinArch(f,o,compact);
    if(corner) continue;
    f.block(o.u,3.59,o.w+.12,.242,.11,cream,.225,.009);
    f.block(o.u,3.652,o.w-.08,.130,.021,wall,.34,.007);
    if(rustic&&!compact) {
      for(let j=-2;j<=2;j++) f.block(o.u+j*o.w*.153,3.666,.068,.11,.048,cream,.357,.009);
    }
    if(i+1<count) pilaster(f,(o.u+upper[i+1].u)/2);
  }

  if(front) {
    const word=w*.540, signY=2.772;
    f.block(w*.473,2.722,w*.623,.527,.112,'#8e8454',.278,.012,'sign');
    addPetrovskyMark(f,'stationery',w*.473,signY,word,.405,'#fff2dc',{bevel:.007,depth:.087});
    stationeryBadge(f,w*.148,signY+.178,.391,.300);
    f.block(w*.628,2.543,w*.17,.239,.067,'#51463d',.307,.012,'sign');
    addPetrovskyMark(f,'since',w*.628,2.587,w*.136,.383,'#fff6e8',{depth:.024,bevel:.0015});
    addAddress52(f,w*.943,2.657,.383,.632);
    f.pipe(.099,6.39);
    f.pipe(w-.168,6.39);
  }
  if(corner) {
    addOculusGable(f,w*.50,w+.025,eaves);
    bowedBalcony(f,w*.50);
    f.pipe(w-.164,6.39);
  }
}

export function createStationery(T,layout,materials,compact) {
  const name='avenue-stationery';
  const main=new Facade(T,frame(layout.edge),name,materials);
  face(main,'front',compact);
  main.root.updateMatrixWorld(true);
  const inverse=main.root.matrixWorld.clone().invert();
  for(const [i,edge] of layout.sides.entries()) {
    const part=new Facade(T,frame(edge),name+(i===0?'-corner':'-alley'),materials);
    face(part,i===0?'corner':'alley',compact);
    const group=part.finish();
    group.applyMatrix4(inverse);
    main.root.add(group);
  }
  return main.finish();
}
