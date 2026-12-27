import { Facade, aperture, frame } from './pilot.js';
import { awning, courses, doors, glazed, pocket, plinth } from './relief.js';
import { oval } from './signs.js';
import { mira46Lettering } from './mira46-lettering.js';

export const vitrinaEdge=[[-89.516,-978.966],[-85.881,-959.291]];
export const mira46Edge=[[-86.704,-958.902],[-82.825,-936.539]];
export const vitrinaSide=[[-56.795,-984.965],vitrinaEdge[0]];
export const mira46Side=[mira46Edge[1],[-14.278,-948.348]];
const height=9.30, belt=4.10;
const brick='#a64e32', accent='#b75c39', shade='#85402f', deep='#693d32';
const ivory='#e9cfaf', stone='#c6ac93', iron='#403632', roof='#403d41';
const cream='#f4ddbb', glazing='#526575', awningGreen='#28523e';

export function addMira46Mark(f,key,u,y,w,z,color,{aspect,depth=.038,bevel=.004}={}) {
  const shape=mira46Lettering[key];
  const raised=w*(aspect??shape.aspect)/shape.aspect;
  const place=ring=>ring.map(([x,v])=>[u+x*w,y+v*raised]);
  for(const [outer,...holes] of shape.paths) f.profile(place(outer),z,depth,color,holes.map(place),bevel,'sign');
}

function opening(u,w,y,h,arch=0,style='upper') {
  return {u,w,y,h,arch,style};
}

// Fit the whole outline inside the flat part of the valance, including its bevel.
function valanceMark(f,key,x,bottom,top,maxWidth,face,color) {
  const aspect=mira46Lettering[key].aspect;
  const width=Math.min(maxWidth,(top-bottom)*.70/aspect);
  const baseline=(top+bottom-width*aspect)/2;
  addMira46Mark(f,key,x,baseline,width,face+.002,color,{depth:.006,bevel:.001});
}

function masonry(f,openings,rich) {
  f.panel(0,f.w,0,height,brick,openings.map(o=>pocket(f,o)));
  plinth(f,openings,.75,stone);
  if(rich) {
    // Mortar lines stop at the masonry reveals. Low-relief brick is batched.
    courses(f,openings,.88,belt-.08,brick,true);
    courses(f,openings,belt+.18,height-.48,brick,true);
    for(let i=0;i<3;i++) {
      const row=.055+i*.227, t=i%2*.32;
      for(let x=.35-t;x<f.w;x+=.64) {
        const a=Math.max(0,x-.306), b=Math.min(f.w,x+.306);
        if(b>a+.09&&!openings.some(o=>o.y<row+.184&&b>o.u-o.w/2&&a<o.u+o.w/2)) {
          f.block((a+b)/2,row,b-a,.186,.035,['#bda28b','#c2a58a','#a9907c'][Math.floor((x+i*.41+1)*11)%3],.315);
        }
      }
    }
  }
  f.band(0,f.w,belt-.20,[[.068,.274,shade],[.098,.389,accent],[.081,.472,shade],[.075,.358,accent]]);
  f.band(0,f.w,height-.465,[[.085,.283,shade],[.105,.368,accent],[.184,.509,ivory],[.098,.548,roof]]);
  const count=Math.floor(f.w/(rich?.50:.90));
  for(let i=0;i<count;i++) {
    const x=(i+.5)*f.w/count;
    if(rich) {
      f.profile(aperture(x,height-.777,.238,.218,.106),.231,.015,shade,[],.003);
      f.profile(aperture(x,height-.786,.292,.273,.127),.246,.077,accent,
        [aperture(x,height-.779,.222,.212,.106)],.005);
    } else f.block(x,height-.74,.166,.23,.157,accent,.22);
  }
  f.band(0,f.w,height-.877,[[.055,.23,accent],[.065,.205,shade]]);
}

function pier(f,u,w=.46) {
  f.block(u,.762,w,3.54,.170,accent,.22);
  for(let y=.95;y<4.2;y+=.32) f.block(u,y,w+.078,.052,.23,shade,.235);
  f.block(u,4.14,w+.23,.135,.272,shade,.25);
  f.block(u,4.275,w+.13,.088,.327,accent,.25);
  f.block(u,4.36,w,4.00,.153,accent,.23);
  f.block(u,4.48,w*.52,3.81,.025,brick,.386);
  for(const y of [5.10,7.19,8.35]) f.block(u,y,w+.125,.080,.228,shade,.235);
}

function hood(f,u,y,w,h,triangle=false) {
  const arc=triangle?[[u-w/2,y],[u,y+h],[u+w/2,y]]:
    Array.from({length:13},(_,i)=>[u-w/2+w*i/12,y+h*Math.sin(Math.PI*i/12)]);
  f.profile([[u-w/2,y-.09],[u+w/2,y-.09],...arc.toReversed()],.244,.158,shade,[],.013);
  for(let i=1;i<arc.length;i++) f.bar([...arc[i-1],.435],[...arc[i],.435],.089,accent,7);
  f.block(u,y-.10,w+.10,.081,.271,brick,.215,.008);
  f.profile(oval(u,y+h*.38,.116,.094,16),.410,.057,accent,[],.008);
}

function lintel(f,o){
  const half=o.w/2, y=o.y+o.h;
  for(let i=0;i<9;i++){
    const a=2*i/9-1,b=2*(i+1)/9-1;
    const bottom=t=>[o.u+t*(half+.07),y+.033];
    const top=t=>[o.u+t*(half+.22),y+.285+.072*(1-t*t)];
    f.profile([bottom(a+.025),bottom(b-.025),top(b-.025),top(a+.025)],.236,.118,
      i===4?'#bd6442':accent,[],.005);
  }
}

function sash(f,o,trim,color,transom,split) {
  const {u,y,w,h,arch}=o;
  const outside=pocket(f,o);
  const glass=aperture(u,y+.085,w-.164,h-.170,arch?Math.max(.09,arch-.037):0);
  f.profile(outside,.071,.089,color,[glass],.006);
  f.profile(glass,.098,.023,glazing,[],0,'glass');
  if(transom) f.block(u,y+transom*h,w-.125,.054,.072,color,.113,.004);
  for(const t of split) f.block(u+t*w,y+.068,.057,(transom||1)*h-.050,.065,color,.117,.004);
  if(trim) {
    f.profile(aperture(u,y-.08,w+.245,h+.192,arch?arch+.10:0),.216,.143,trim,[outside],.009);
    f.block(u,y-.12,w+.316,.075,.293,trim,.224,.010);
  }
}

function fillWindow(f,o,rich) {
  if(o.style==='wood') {
    doors(f,o,'#574235','#40332c');
    if(rich) lintel(f,o);
    return;
  }
  if(o.style==='door') {
    sash(f,o,ivory,cream,.74,[0]);
    f.block(o.u,o.y+.41,o.w-.12,.067,.067,cream,.123);
    for(const d of [-.095,.095]) f.block(o.u+d,o.y+.83,.026,.26,.049,'#ad8b65',.162,.004,'metal');
    f.block(o.u,.03,o.w+.21,.13,.50,stone,.15,.008);
    if(rich) lintel(f,o);
    return;
  }
  if(o.style==='upper'||o.style==='upper-door') {
    glazed(f,o,{frame:cream,trim:accent,plain:true});
    const {u,y,w}=o;
    f.profile(aperture(u,y-.018,w+.114,o.h+.055,o.arch+.036),.214,.073,ivory,[pocket(f,o)],.008);
    if(o.style==='upper') {
      f.block(u,y-.442,w+.20,.307,.135,shade,.218);
      f.block(u,y-.394,w+.051,.207,.142,accent,.228);
      f.block(u,y-.126,w+.308,.075,.267,accent,.220,.008);
    }
    return;
  }
  const dark=o.style==='finch';
  const display=o.style==='display';
  sash(f,o,dark?null:ivory,dark?'#4d3e2e':cream,display?0:.72,display||dark||o.style==='transom'?[0]:[]);
  if(rich&&!dark) lintel(f,o);
}

function downpipe(f,x,lower=x) {
  const bend=lower===x?[]:[[lower,belt-.16,.39],[x,belt+.08,.39]];
  const path=[[lower,.093,.535],[lower,.25,.44],[lower,.39,.39],...bend,
    [x,8.61,.39],[x+.19,8.89,.51],[x+.19,9.12,.51]];
  for(let i=1;i<path.length;i++) f.bar(path[i-1],path[i],.105,'#783e3c',10);
  for(const y of [1.71,lower===x?4.00:3.75,6.54,8.49]) {
    const u=y<belt?lower:x;
    f.bar([u,y,.39],[u,y+.065,.39],.143,'#914a45',10);
  }
  f.block(x+.19,9.02,.246,.184,.198,'#8e4643',.408,.013,'metal');
}

function roofline(f,t,w,round=false) {
  const u=t*f.w;
  f.block(u,height-.03,w,.63,.79,brick,-.40,.018);
  f.band(u-w/2-.055,u+w/2+.055,height+.485,[[.096,.33,shade],[.083,.39,accent],[.061,.446,roof]]);
  f.block(u,height+.09,w*.75,.276,.058,shade,.39,.006);
  f.block(u,height+.125,w*.62,.206,.047,accent,.43,.005);
  if(round) {
    const h=.68,y=height+.62;
    const cap=aperture(u,y-.06,1.58,h+.06,.57);
    f.profile(cap,.004,.48,shade,[],.022);
    f.profile(aperture(u,y-.07,1.35,h-.018,.45),.487,.073,accent,[],.017);
    f.profile(oval(u,y+.218,.244,.234,24),.561,.069,accent,[oval(u,y+.218,.160,.154,24)],.013);
    f.profile(oval(u,y+.218,.151,.148,22),.58,.015,shade);
  }
}

function balcony(f,u,y,w,d,{cover=false,bow=0,compact=false}={}) {
  const a=u-w/2,b=u+w/2;
  const at=t=>.22+d+Math.sin(t*Math.PI)*bow;
  if(bow) {
    const points=[[a,.212],[b,.212],...Array.from({length:13},(_,i)=>[b-w*i/12,at(1-i/12)])];
    const shape=new f.T.Shape();
    shape.moveTo(points[0][0],-points[0][1]);
    for(const [x,z] of points.slice(1)) shape.lineTo(x,-z);
    shape.closePath();
    f.add(new f.T.ExtrudeGeometry(shape,{depth:.15,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,y-.15,0),iron);
  } else f.block(u,y-.172,w,.172,d,iron,.221,.012);
  const steps=Math.max(7,Math.round(w/(compact?.52:.233)));
  for(let i=0;i<=steps;i++) {
    const t=i/steps,x=a+t*w,z=at(t);
    f.bar([x,y,z],[x,y+.87,z],i===0||i===steps?.061:.027,iron,6);
    if(i===steps) continue;
    const next=(i+1)/steps;
    for(const [h,diameter] of [[.092,.044],[.865,.059]]) f.bar([x,y+h,z],[a+next*w,y+h,at(next)],diameter,iron,7);
  }
  for(const x of [a,b]) {
    f.bar([x,y+.866,.237],[x,y+.866,at(0)],.059,iron,7);
    f.bar([x,y+.092,.237],[x,y+.092,at(0)],.044,iron,7);
    if(cover) f.bar([x,y,.22+d-.07],[x,y+3.46,.22+d-.07],.082,iron,7);
  }
  for(const t of [-.34,-.16,.16,.34]) f.block(u+t*w,y-.375,.151,.212,d*.71,iron,.225,.012);
  if(!compact){
    const r=Math.min(w*.114,.43), z=at(.5)+.018;
    f.profile(oval(u,y+.473,r,.246,25),z,.024,iron,[oval(u,y+.473,r-.035,.213,25)],.002,'metal');
  }
  if(cover) {
    const base=y+3.45;
    f.profile([[a-.19,base],[b+.19,base],[u,base+.61]],.182,d+.26,iron,[],.011);
    f.bar([a-.22,base,.22+d+.24],[u,base+.64,.22+d+.24],.068,roof,7);
    f.bar([u,base+.64,.22+d+.24],[b+.22,base,.22+d+.24],.068,roof,7);
  }
}

function greenCanopy(f,x,w,key) {
  const y=2.74, d=1.04,c='#2d483b';
  const section=[[.225,.82],[.54,.803],[.79,.746],[.98,.624],[1.08,.46],[1.113,.30]];
  for(let i=1;i<section.length;i++) {
    const [a,low]=section[i-1],[b,high]=section[i];
    f.add(new f.T.BoxGeometry(w,.043,Math.hypot(b-a,high-low)).rotateX(Math.atan2(low-high,b-a))
      .translate(x,y+(low+high)/2,(a+b)/2),i%2?awningGreen:c);
  }
  const ends=Array.from({length:33},(_,i)=>[x-w/2+w*i/32,y-.020+.031*Math.cos(i*Math.PI/2)]);
  f.profile([...ends,[x+w/2,y+.313],[x-w/2,y+.313]],d,.077,awningGreen,[],.005);
  for(let i=1;i<ends.length;i++) f.bar([...ends[i-1],d+.078],[...ends[i],d+.078],.014,'#dfad4c',5);
  valanceMark(f,key,x,y+.015,y+.30,w*.74,d+.077,'#f1bd4c');
  f.block(x,.242,w-.18,.48,.167,awningGreen,.28,.009);
  f.block(x,.317,w-.34,.334,.023,'#274539',.444,.007);
}

function address(f,u,y) {
  const points=[[-.29,.17],[-.18,.21],[-.14,.257],[.14,.257],[.18,.21],[.29,.17],[.275,-.115],[.197,-.218],[0,-.294],[-.196,-.220],[-.275,-.116]];
  const ring=(scale)=>points.map(([x,t])=>[u+x*scale,y+t*scale]);
  f.profile(ring(1),.333,.089,'#643330',[],.015,'sign');
  f.profile(ring(.87),.43,.018,'#ad6a56',[ring(.818)],.003,'sign');
  addMira46Mark(f,'address46',u,y-.128,.337,.434,'#f5e2c7',{aspect:.73,depth:.021,bevel:.002});
}

function lantern(f,u,y) {
  f.bar([u,y-.28,.247],[u,y-.19,.49],.059,iron,8);
  f.profile([[u-.067,y-.18],[u+.067,y-.18],[u+.135,y+.16],[u-.135,y+.16]],.433,.185,'#f7cb80',[],.014,'sign');
  f.profile([[u-.157,y+.145],[u+.157,y+.145],[u,y+.281]],.403,.246,iron,[],.009);
  f.block(u,y-.219,.177,.052,.23,iron,.404,.008);
  for(const d of [-1,1]) f.bar([u+d*.064,y-.167,.631],[u+d*.127,y+.16,.631],.018,iron,6);
}

function parasol(f,u,z,w) {
  const shape=[[u-w/2,z-w*.36],[u+w/2,z-w*.36],[u+w/2,z+w*.36],[u-w/2,z+w*.36]];
  const rising=3.12, peak=3.73;
  for(let i=0;i<4;i++) {
    const [a,b]=shape[i], [c,d]=shape[(i+1)%4];
    const geo=new f.T.BufferGeometry();
    geo.setAttribute('position',new f.T.BufferAttribute(new Float32Array([a,rising,b,u,peak,z,c,rising,d,c,rising,d,u,peak,z,a,rising,b]),3));
    geo.computeVertexNormals();
    f.add(geo,['#e7c2a1','#d2a889','#efd0b2','#dfb494'][i]);
    f.bar([a,rising,b],[u,peak,z],.020,'#d7ad8a',6);
  }
  f.bar([u,.25,z],[u,peak+.027,z],.061,'#cebdab',8);
  const hem=rising-.28, face=z+w*.36+.018;
  f.block(u,hem,w,rising-hem,.039,'#e3bda2',face-.039,.006);
  valanceMark(f,'finch',u,hem,rising,w*.32,face,'#372820');
}

function terrace(f,compact) {
  const left=.18,right=f.w*.537, w=right-left, u=(left+right)/2;
  const back=.24,front=3.10,rail='#45362d';
  f.block(u,.014,w+.13,.195,front-back+.13,stone,back,.020);
  f.block(u,.210,w,.44,front-back,'#907059',back,.014);
  f.block(u,.65,w+.04,.046,front-back+.040,'#9b795c',back);
  f.block(u,.635,w,.052,.065,rail,front-.05);
  f.block(u,1.205,w,.053,.063,rail,front-.05,.010);
  for(let x=left+.045;x<right;x+=.192) f.block(x,.68,.024,.52,.028,rail,front-.034,0,'metal');
  for(const x of [left+.035,right-.035]) {
    f.block(x,1.205,.052,.052,front-back,rail,back,0,'metal');
    for(let z=back+.08;z<front;z+=.201) f.block(x,.678,.025,.53,.027,rail,z,0,'metal');
  }
  for(let i=0;i<3;i++) {
    const center=left+(i+.5)*w/3;
    parasol(f,center,1.67,w/3-.055);
    if(compact) continue;
    for(const x of [center-.63,center+.63]) {
      f.block(x,.699,.72,.105,.615,'#715347',2.30,.013);
      f.block(x,.805,.655,.141,.49,'#cfb097',2.348,.030);
      f.block(x,.92,.674,.40,.158,'#c7a185',2.80,.035);
      for(const d of [-.34,.34]) f.block(x+d,.916,.049,.112,.53,rail,2.34,.009);
    }
    f.block(center,1.026,.49,.055,.52,'#a27a55',1.72,.010);
    f.block(center,.699,.098,.323,.098,rail,1.916);
    const planter=left+.28+i*(w-.56)/2;
    f.add(new f.T.CylinderGeometry(.206,.159,.29,10).translate(planter,.838,2.67),'#975a40');
    for(let j=0;j<13;j++) {
      const t=j*2.39,c=Math.cos(t),s=Math.sin(t),spread=.18+(j%4)*.068,y=1.16+j%5*.113;
      f.bar([planter,.98,2.67],[planter+c*spread,y,2.67+s*spread],.024,'#7a7039',5);
      const leaf=new f.T.CylinderGeometry(.76,1,.6,6).scale(.077,.064,.183).rotateY(t+1.57)
        .translate(planter+c*spread,y,2.67+s*spread);
      f.add(leaf,['#879248','#a6a550','#737c39'][j%3]);
    }
  }
}

function vitrinaSign(f,balconyEnd) {
  const badge=balconyEnd+.62;
  const width=f.w*.164;
  const center=badge+.39+width/2;
  const y=belt-.125;
  // The cornice projects 0.175 + 0.472 m plus the bevel.
  const rail=.67, face=rail+.035;
  for(const x of [badge,center-width*.40,center+width*.40]) {
    f.block(x,y-.026,.055,.052,rail-.45,iron,.45,0,'metal');
  }
  f.block((badge+center+width/2)/2,y-.016,center+width/2-badge,.032,face-rail,deep,rail,0,'metal');
  f.profile(oval(badge,y,.234,.270,28),face,.052,'#765340',[],.012,'sign');
  f.profile(oval(badge,y,.197,.235,28),face+.065,.029,cream,[],.008,'sign');
  const markHeight=.153*1.55;
  addMira46Mark(f,'monogram',badge,y-markHeight/2,.153,face+.102,'#49362e',{aspect:1.55,depth:.020,bevel:.002});
  const baseline=y-width*mira46Lettering.vitrina.aspect/2;
  addMira46Mark(f,'vitrina',center,baseline,width,face,deep,{depth:.048,bevel:.009});
  addMira46Mark(f,'vitrina',center,baseline,width,face+.058,'#fff0d6',{depth:.022});
}

function vitrinaFront(f,compact) {
  const w=f.w, upper=[.125,.262,.395,.510,.618,.733,.844,.939].map((t,i)=>
    opening(t*w,1.65,i===3||i===4?4.30:4.83,i===3||i===4?3.13:2.60,.29,i===3||i===4?'upper-door':'upper'));
  const cafe=[.608,.755,.902].map(t=>opening(t*w,2.25,.78,2.52,0,'transom'));
  const shop=[.100,.269,.439].map(t=>opening(t*w,2.48,.77,2.72,0,'finch'));
  const openings=[...upper,...cafe,...shop];
  masonry(f,openings,!compact);
  for(const o of openings) fillWindow(f,o,!compact);
  for(const t of [.019,.991]) pier(f,t*w,.38);
  downpipe(f,(upper[1].u+upper[2].u)/2,(shop[1].u+shop[2].u)/2);
  downpipe(f,(upper[5].u+upper[6].u)/2,(cafe[1].u+cafe[2].u)/2);
  for(const t of [.19,.874]) roofline(f,t,w*.24,true);
  for(const t of [.024,.367,.729,.990]) roofline(f,t,.65);
  const balconyCenter=.564*w, balconyWidth=w*.238;
  balcony(f,balconyCenter,4.28,balconyWidth,1.25,{cover:true,compact});
  for(const [i,o] of cafe.entries()) greenCanopy(f,o.u,2.57,['coffee','kitchen','desserts'][i]);
  vitrinaSign(f,balconyCenter+balconyWidth/2);
  terrace(f,compact);
}

function mira46Front(f,compact) {
  const w=f.w, upper=[.113,.245,.345,.471,.566,.678,.773,.912].map((t,i)=>
    opening(t*w,i===0||i===7?1.52:1.66,i===3||i===4?4.34:4.83,i===3||i===4?3.06:2.57,.246,i===3||i===4?'upper-door':'upper'));
  const lower=[opening(w*.113,1.58,.16,2.94,0,'wood'),opening(w*.297,w*.167,.77,2.57,0,'transom'),
    opening(w*.518,w*.155,.77,2.51,0,'display'),opening(w*.732,w*.153,.77,2.51,0,'display'),
    opening(w*.914,w*.065,.77,2.51,0,'transom')];
  const openings=[...upper,...lower];
  masonry(f,openings,!compact);
  for(const o of openings) fillWindow(f,o,!compact);
  for(const t of [.046,.174,.412,.616,.829,.971]) pier(f,t*w,.53);
  if(!compact) for(const [i,o] of upper.entries()) hood(f,o.u,7.71,o.w+.53,i===0||i===7?.50:.42,i===0||i===7);
  for(const t of [.053,.176,.834,.955]) roofline(f,t,.96);
  for(const t of [.194,.824]) downpipe(f,t*w);
  for(const d of [-1.22,1.22]) lantern(f,lower[0].u+d,2.48);
  balcony(f,w*.517,4.32,w*.247,1.03,{bow:.29,compact});
  address(f,w*.971,2.92);
}

function sideFace(f,isFinch,compact) {
  const start=isFinch?f.w-2.85:2.78, direction=isFinch?-1:1;
  const count=Math.floor(f.w/2.95);
  const xs=Array.from({length:count},(_,i)=>start+i*2.95*direction).sort((a,b)=>a-b);
  const openings=xs.flatMap(x=>{
    const door=Math.abs(x-(isFinch?f.w-5.8:start))<.1;
    const focus=Math.abs(x-start)<.1||isFinch&&door;
    return [
      opening(x,1.44,focus?4.39:4.82,focus?3.11:2.66,.25,focus?'upper-door':'upper'),
      opening(x,door?1.57:1.79,door?.16:.78,door?3.15:2.61,0,door?'door':isFinch?'finch':'transom'),
    ];
  });
  masonry(f,openings,!compact&&isFinch);
  for(const o of openings) {
    const nearCorner=(isFinch?f.w-o.u:o.u)<13;
    if(nearCorner) fillWindow(f,o,!compact);
    else {
      f.profile(pocket(f,o),.06,.029,glazing,[],0,'glass');
      f.profile(aperture(o.u,o.y-.065,o.w+.13,o.h+.135,o.arch?o.arch+.05:0),
        .19,.094,ivory,[pocket(f,o)]);
      f.block(o.u,o.y-.093,o.w+.17,.072,.149,accent,.20);
      f.block(o.u,o.y+o.h*.685,o.w,.047,.067,cream,.10);
      f.block(o.u,o.y,.051,o.h*.687,.069,cream,.10);
    }
  }
  pier(f,isFinch?f.w-.26:.28,.45);
  downpipe(f,isFinch?f.w-.18:.17);
  if(isFinch){
    const x=f.w-5.80;
    const top=3.48, bottom=top-.30, face=1.135;
    awning(f,x,top-.04,2.21,'#62483e',undefined,'flat',.83);
    f.block(x,bottom,2.21,top-bottom,.048,'#62483e',face-.048,.005);
    valanceMark(f,'finch',x,bottom,top,.83,face,cream);
    balcony(f,f.w-8.75,4.30,1.85,.78,{cover:true,compact});
  } else {
    balcony(f,start,4.32,2.80,.95,{bow:.28,compact});
    hood(f,start,7.74,2.09,.49);
    addMira46Mark(f,'zolushka',start,3.51,2.14,.493,cream,{aspect:.206});
    addMira46Mark(f,'crown',start-.768,3.972,.335,.656,'#7a982d',{aspect:.67});
  }
}

export function createMira46(T,spec,layout,materials,compact) {
  const finch=spec.key==='vitrina';
  const front=finch?layout.edge:[vitrinaEdge[1],layout.edge[1]];
  const f=new Facade(T,frame(front),'avenue-'+spec.key,materials);
  const [side]=layout.sides;
  const frontAxis=frame(front), sideAxis=frame(side);
  // A masonry quoin closes the exterior seam between the wall and its return.
  const at=finch?0:frontAxis.width;
  const [cx,cz]=frontAxis.at(at,.035);
  const join=new T.CylinderGeometry(finch?.173:.239,finch?.173:.239,height-.041,12).translate(cx, height*.5, cz);
  f.root.updateMatrix();
  join.applyMatrix4(f.root.matrix.clone().invert());
  f.add(join,brick);
  if(finch) vitrinaFront(f,compact);
  else mira46Front(f,compact);
  const out=f.finish();
  const flank=new Facade(T,sideAxis,'avenue-'+spec.key+(finch?'-finch-return':'-alley-return'),materials);
  sideFace(flank,finch,compact);
  out.updateMatrixWorld(true);
  const wing=flank.finish();
  wing.applyMatrix4(out.matrixWorld.clone().invert());
  out.add(wing);
  return out;
}
